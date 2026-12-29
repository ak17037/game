// Circuit environment builder.
import * as THREE from 'three';
import { StaticBatches } from './batcher.js';
import { groundTiles, instancedTiles } from './tiles.js';
import { layered } from './surface/layers.js';
import * as T from './textures.js';
import { SURF } from '../core/track.js';
import { Scenery, GroundGrid } from './scenery/index.js';
import { roadMaterial, paintMaterial, stoneMaterial, groundMaterial, groundLayer } from './surface/road.js';
import { scans } from './surface/scans.js';
import { buildSplat } from './surface/splat.js';
import { roadDecals } from './surface/decals.js';
import { lampLit } from './surface/lampMap.js';
import { planWater } from './water/plan.js';
import { PIT, pitUnits, standUnits } from './venue.js';
import { WORLD_SEED, stream } from '../core/seed.js';
import { Districts } from './scenery/city.js';
import { Tunnels } from './structures/tunnels.js';
import { TunnelLand } from './structures/land.js';
import { indoorLit, indoorOn } from './structures/indoor.js';
import { trimMaterial, trimBands } from './structures/trimMaterial.js';
import { WaterSystem } from './water/water.js';
import { patch } from './surface/patch.js';
import { softCut } from './sharp.js';
import { buildSpectators, crowdSheets } from './spectators.js';
import { TrackKit, trackKit } from './trackKit.js';

const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function runs(N, pred) {
  const out = [];
  let start = -1;
  // find a starting index where pred is false so runs don't straddle the seam
  let origin = 0;
  while (origin < N && pred(origin)) origin++;
  if (origin === N) return [[0, N]];
  for (let k = 1; k <= N; k++) {
    const i = (origin + k) % N;
    const on = k < N && pred(i);
    if (on && start < 0) start = k;
    if (!on && start >= 0) { out.push([(origin + start) % N, k - start]); start = -1; }
  }
  return out;
}

// Generic strip along the track: rows follow samples, columns across.
function strip(track, i0, count, cols, fn, { vScale = 4, closed = false } = {}) {
  const N = track.N;
  const rows = count + 1;
  const pos = new Float32Array(rows * (cols + 1) * 3);
  const uv = new Float32Array(rows * (cols + 1) * 2);
  const col = new Float32Array(rows * (cols + 1) * 3);
  let k = 0;
  for (let r = 0; r < rows; r++) {
    const i = (i0 + r) % N;
    for (let c = 0; c <= cols; c++) {
      const o = fn(i, c / cols, r);
      pos[k * 3] = track.px[i] + track.nx[i] * o.lat;
      pos[k * 3 + 1] = track.py[i] + (o.dy || 0);
      pos[k * 3 + 2] = track.pz[i] + track.nz[i] * o.lat;
      uv[k * 2] = o.u ?? c / cols;
      uv[k * 2 + 1] = ((i0 + r) * track.ds) / vScale;
      const shade = o.shade ?? 1;
      col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = shade;
      k++;
    }
  }
  const idx = [];
  for (let r = 0; r < count; r++) for (let c = 0; c < cols; c++) {
    const a = r * (cols + 1) + c, b = a + 1, d = a + cols + 1, e = d + 1;
    idx.push(a, b, d, b, e, d);
  }
  // flat ground strips must face up whichever way their columns run
  if (fn.flat && idx.length) {
    const P = (v) => [pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]];
    let ny = 0;
    for (let t = 0; t < idx.length; t += 3 * Math.max(1, Math.floor(idx.length / 300))) {
      const A = P(idx[t]), B = P(idx[t + 1]), C = P(idx[t + 2]);
      const ux = B[0] - A[0], uz = B[2] - A[2], vx = C[0] - A[0], vz = C[2] - A[2];
      ny += uz * vx - ux * vz;
    }
    if (ny < 0) for (let t = 0; t < idx.length; t += 3) { const s = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = s; }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // force normals to face up/inwards consistently for flat strips
  const n = g.getAttribute('normal');
  if (fn.flat) for (let q = 0; q < n.count; q++) { if (n.getY(q) < 0) n.setXYZ(q, -n.getX(q), -n.getY(q), -n.getZ(q)); }
  return g;
}

function flatStrip(track, i0, count, cols, fn, opts) { fn.flat = true; return strip(track, i0, count, cols, fn, opts); }

// Long strips are built in sections of about 100 m, so each can be culled and thinned
// out on its own. make(i0, count, offset) returns the geometry of one section.
const PIECE = 48;
function sections(track, i0, count, make) { const out = []; for (let k = 0; k < count; k += PIECE) out.push(make(track.wrap(i0 + k), Math.min(PIECE, count - k), k)); return out; }
// everything except the inside of tunnels
const outdoors = (track) => runs(track.N, (i) => !track.tunnel[i]);

// Async so the page can paint and respond between the heavy sections
// (procedural textures, terrain, stands): no single long main-thread task.
export async function buildWorld(scene, track, opts) {
  const { theme, night, wet, quality, renderer, features: q, kit, seed } = opts;
  const pause = opts.pause || (() => Promise.resolve());
  const hi = quality === 'high' || quality === 'ultra';
  const ultra = quality === 'ultra';
  const N = track.N, hw = track.halfW, ds = track.ds;
  const root = new THREE.Group();
  scene.add(root);
  const out = { root, marshals: [], lamps: [], startLights: null, update: null };
  const venue = trackKit(renderer), fans = crowdSheets(); // loads while the ground is made
  const b = track.bounds;

  // ------------------------------------------------------------ terrain
  const coast = theme === 'coast', city = theme === 'city', forest = theme === 'forest';
  const seaX = b.minX - 140;
  const waterY = coast ? -2.2 : city ? -3.5 : -1e9;
  const landFn = (x, z) => {
    let h = track.terrainHeight(x, z);
    if (coast) h -= sm(seaX + 80, seaX - 160, x) * 14;
    if (city) {
      const g = track.globalNearest(x, z, 2), road = (g.i >= 0 ? track.py[g.i] : 0) - 0.08, land = track.def.elevation;
      // a generated town lies on its own rolling ground, level with the road beside it
      h = land ? road + (land(x, z) - 0.08 - road) * sm(track.halfW + 26, track.halfW + 90, g.d) : road;
      if (z < b.minZ - 90) h -= sm(b.minZ - 90, b.minZ - 140, z) * 6; }
    return h;
  };
  // ponds and streams are planned first: a pond needs its hollow in the terrain mesh
  track.hillPhase = seed === WORLD_SEED ? 0 : stream(seed, 'terrain').next() * 6.283;
  const hill = new TunnelLand(track);
  const wetland = planWater({ track, theme, height: landFn, waterY, seed, avoid: (x, z) => hill.find(x, z) !== null });
  const baseFn = (x, z) => wetland.carve(landFn(x, z), x, z), heightFn = (x, z) => baseFn(x, z) + hill.add(x, z);
  // tunnels first: their light map has to exist before any material asks for it
  const tunnels = out.tunnels = new Tunnels({ track, kit, seed, night, wet, noSun: !night && (!wet || !opts.shadows?.castShadow), detail: ultra ? 190 : hi ? 150 : 95 });
  scene.add(tunnels.group);
  const size = b.size + 1600;
  const seg = ultra ? 360 : hi ? 280 : 180;
  const tg = new THREE.PlaneGeometry(size, size, seg, seg);
  tg.rotateX(-Math.PI / 2);
  tg.translate(b.cx, 0, b.cz);
  const tp = tg.getAttribute('position');
  const quarters = city ? new Districts(track, seed) : null, CC = city ? 4 : 3, tcol = new Float32Array(tp.count * CC);
  const tint = (x, z) => {
    const v = 0.82 + Math.sin(x * 0.013 + Math.cos(z * 0.011) * 2) * 0.1 + Math.sin(x * 0.051 - z * 0.043) * 0.05;
    let r = v, g = v, bb = v;
        if (forest) { r *= 0.85; bb *= 0.9; }
    return quarters ? [r, g, bb, quarters.lawn(x, z)] : [r, g, bb]; // in town the fourth value is the share of lawn
  };
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i), z = tp.getZ(i); tp.setY(i, heightFn(x, z)); tcol.set(tint(x, z), i * CC);
    if ((i & 1023) === 1023) await pause(); // the height lookup is the slow part
  }
  tg.setAttribute('color', new THREE.BufferAttribute(tcol, CC));
  tg.computeVertexNormals(); hill.cut(tg);
  await pause('terrain mesh');
  const splat = scans.level ? buildSplat(track) : null, grassTex = city ? T.concrete() : T.grass();
  const rep = size / (city ? 10 : 7);
  const tmat = new THREE.MeshStandardMaterial({
    map: grassTex.map.clone(), normalMap: grassTex.normalMap.clone(),
    vertexColors: true, roughness: wet ? 0.7 : 1, color: city ? 0x6c7076 : 0xffffff, normalScale: new THREE.Vector2(0.16, 0.16),
  });
  for (const t of [tmat.map, tmat.normalMap]) { t.repeat.set(rep, rep); t.needsUpdate = true; }
  groundMaterial(tmat, renderer, { city, beach: coast ? waterY : null, dirt: coast ? 0x8a7350 : 0x5d4c38, rock: coast ? 0x8d8069 : 0x6b6963, splat });
  // in tiles, of which only those in view are drawn (batcher.js puts them in one call)
  out.fixed = new Set();
  for (const g of groundTiles(tg, 10)) { const m = new THREE.Mesh(g, tmat); m.receiveShadow = true; m.renderOrder = 10; root.add(m); } // last: most of it lies hidden under road and scenery
  const tx0 = b.cx - size / 2, tz0 = b.cz - size / 2;
  for (const g of hill.patches(baseFn, (x, z) => [(x - tx0) / size, 1 - (z - tz0) / size], tint)) { const m = new THREE.Mesh(g, tmat); m.receiveShadow = m.castShadow = true; m.renderOrder = 10; root.add(m); out.fixed.add(m); }

  // water: the sea or harbour, then ponds and streams
  const heights = new Float32Array(tp.count);
  for (let i = 0; i < tp.count; i++) heights[i] = tp.getY(i);
  const ground = new GroundGrid({ size, seg, cx: b.cx, cz: b.cz, heights });
  const water = out.water = new WaterSystem({ renderer, level: q.water, wet, night, theme });
  if (coast || city) water.sea(waterY, size);
  water.plan(wetland, ground);
  out.wetland = wetland;

  await pause('terrain');
  // ------------------------------------------------------------ road surface
  // layered asphalt (surface/road.js). Dry: little sky reflection, or the whole road
  // turns pale blue at grazing angles
  const age = city ? 0.75 : forest ? 0.6 : 0.5, common = { steps: q.road, wet, ripples: water.ripples };
  const roadMat = roadMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: wet ? 1 : 0.28, polygonOffset: true, polygonOffsetFactor: -1 }), renderer, { ...common, half: hw, age, racing: true });
  // braking zones are darker (rubber), the racing line is rubbered in
  const decel = new Float32Array(N);
  if (track.corners) for (const c of track.corners) for (let k = 0; k < 60; k++) decel[track.wrap(c.entry - k)] = Math.max(decel[track.wrap(c.entry - k)], 1 - k / 60);
  const roadCols = () => (i, f) => {
    const lat = -hw + f * 2 * hw;
    const d = lat - track.lineOff[i];
    const rubber = Math.exp(-(d * d) / 1.6) * (0.22 + decel[i] * 0.18) + Math.exp(-((Math.abs(lat) - hw) ** 2) / 0.3) * 0.08;
    return { lat, u: lat / 4, shade: 1 - rubber };
  };
  const film = [];
  for (const g of sections(track, 0, N, (i0, n) => { const a = flatStrip(track, i0, n, 10, roadCols()); a.userData.far = flatStrip(track, i0, n, 4, roadCols()); return a; })) {
    const m = new THREE.Mesh(g, roadMat); m.userData.far = g.userData.far; m.receiveShadow = true; m.renderOrder = -1; root.add(m); film.push(g);
  }
  water.wetRoad(film); out.road = new THREE.Mesh(film[0], roadMat);

  if (scans.level && q.decals) root.add(roadDecals(track, seed, { wet, gap: q.decals }));

  // white edge lines
  const lineMat = paintMaterial(new THREE.MeshStandardMaterial({ color: 0xe9e9e4, roughness: wet ? 0.35 : 0.65, polygonOffset: true, polygonOffsetFactor: -3 }), renderer, { wear: 0.35 });
  for (const side of [1, -1]) {
    for (const g of sections(track, 0, N, (i0, n) => flatStrip(track, i0, n, 1, (i, f) => ({ lat: side * (hw - 0.05 - f * 0.22), dy: 0.003 })))) { const m = new THREE.Mesh(g, lineMat); m.receiveShadow = true; root.add(m); }
  }

  await pause('road');
  const parts = await venue, KIT = parts && new TrackKit(parts, { track, night, wet, quality }), flat = { p: [], n: [], u: [], i: [] }, signs = { p: [], n: [], u: [], i: [] };
  if (KIT) root.add(KIT.group, KIT.tyreMarks(seed));
  // kerbs
  const kerbTex = KIT ? null : T.kerb();
  const kerbMat = KIT ? KIT.kerb : stoneMaterial(new THREE.MeshStandardMaterial({ map: kerbTex, roughness: wet ? 0.3 : 0.55, polygonOffset: true, polygonOffsetFactor: -2 }), renderer, { streaks: false, strength: 0.8 });
  for (const side of [1, -1]) {
    const arr = side > 0 ? track.kerbL : track.kerbR;
    for (const [i0, len] of runs(N, (i) => arr[i])) {
      // (the shape is the one the tyres feel, Track.surfaceHeight; the last column is the back edge)
      const cols = KIT ? 7 : 4, shape = (n) => (i, f, r, off) => {
        const q = KIT ? Math.min(1, f * n / (n - 1)) : f, back = KIT && f > 0.999, edge = Math.min(1, Math.min(r + off, len - r - off) / 2);
        return { lat: side * (hw + q * 1.3 + (back ? 0.03 : 0)), dy: (back ? -0.03 : 0.004) + (back ? 0 : Math.sin(q * Math.PI * 0.9) * 0.05 * edge), u: q };
      };
      for (const g of sections(track, i0, len, (a, n, off) => { const make = (c) => flatStrip(track, a, n, c, (i, f, r) => shape(c)(i, f, r, off), { vScale: 4 }), g = make(cols); if (KIT) g.userData.far = make(3); return g; })) { const m = new THREE.Mesh(g, kerbMat); m.userData.far = g.userData.far; m.receiveShadow = true; root.add(m); }
      if (KIT && !track.tunnel[i0]) KIT.drain(flat, i0 * ds, (i0 + len) * ds, hw + 1.33, side);
    }
  }
  // painted apron (asphalt) beyond the line where there is no kerb, plus street run-off
  const apronMat = roadMaterial(new THREE.MeshStandardMaterial({ envMapIntensity: wet ? 1 : 0.3, polygonOffset: true, polygonOffsetFactor: -1 }), renderer, { ...common, age: age + 0.15, tone: 1.12 });
  for (const side of [1, -1]) {
    const kerb = side > 0 ? track.kerbL : track.kerbR;
    const runArr = side > 0 ? track.runL : track.runR;
    const bar = side > 0 ? track.barL : track.barR;
    for (const g of sections(track, 0, N, (i0, n) => flatStrip(track, i0, n, 2, (i, f) => {
      const inner = hw + (kerb[i] ? 1.3 : 0);
      const outer = track.tunnel[i] ? bar[i] + 0.15 : runArr[i] === SURF.RUNOFF ? Math.max(inner + 0.4, bar[i] - 0.2) : hw + 1.8;
      return { lat: side * (inner + f * (outer - inner)), dy: -0.004, u: side * (inner + f * (outer - inner)) / 4 };
    }))) { const m = new THREE.Mesh(g, apronMat); m.receiveShadow = true; m.renderOrder = 6; root.add(m); }
  }
  // where there is no kerb the water runs off through single gullies
  if (KIT) for (const side of [1, -1]) for (let s = 12; s < track.length - 12; s += 26) { const i = track.wrap(Math.round(s / ds)), kerb = side > 0 ? track.kerbL : track.kerbR; if (!kerb[i] && !kerb[track.wrap(i + 1)] && !track.tunnel[i] && !(side < 0 && track.pitWall[i])) KIT.drain(flat, s, s + 1, hw + 0.95, side); }
  await pause('kerbs');
  // gravel traps
  const grav = T.gravel();
  const gravelMat = new THREE.MeshStandardMaterial({ map: grav.map, normalMap: grav.normalMap, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 1, color: 0xbfb096, polygonOffset: true, polygonOffsetFactor: -1 });
  if (!groundLayer(gravelMat, 2, { tone: [0.74, 0.62, 0.47] })) stoneMaterial(gravelMat, renderer, { streaks: false, strength: 0.7 });
  for (const side of [1, -1]) {
    const runArr = side > 0 ? track.runL : track.runR;
    const bar = side > 0 ? track.barL : track.barR;
    for (const [i0, len] of runs(N, (i) => runArr[i] === SURF.GRAVEL)) {
      const g = flatStrip(track, i0, len, 3, (i, f) => {
        const inner = hw + 1.8, outer = Math.max(inner + 1, bar[i] - 1.2);
        return { lat: side * (inner + f * (outer - inner)), dy: -0.02, u: f * (outer - inner) / 4 };
      });
      const m = new THREE.Mesh(g, gravelMat); m.receiveShadow = true; m.renderOrder = 6; root.add(m);
    }
  }

  await pause('gravel');
  // ------------------------------------------------------------ start line, grid, pit lane
  const chk = T.checker();
  const lineGeo = new THREE.PlaneGeometry(track.width, 1.2);
  lineGeo.rotateX(-Math.PI / 2);
  chk.repeat.set(1, 1);
  const startLine = new THREE.Mesh(lineGeo, new THREE.MeshStandardMaterial({ map: chk, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -4 }));
  const s0 = track.pointAt(0);
  startLine.position.set(s0.x, s0.y + 0.006, s0.z);
  startLine.rotation.y = s0.heading;
  startLine.receiveShadow = true;
  root.add(startLine);
  // grid boxes: a line across the front and two short ones back along the car
  const boxes = { p: [], i: [] };
  for (let k = 0; k < 12; k++) {
    const s = -10 - k * 8 + 2.7, lat = (k % 2 === 0 ? 1 : -1) * hw * 0.38;
    for (const [l0, l1, back] of [[-1.25, 1.25, 0.16], [-1.25, -1.13, 1.7], [1.13, 1.25, 1.7]]) {
      const n = boxes.p.length / 3; for (const [d, l] of [[s, l0], [s, l1], [s - back, l1], [s - back, l0]]) { const a = track.pointAt(track.wrapS(d), lat + l); boxes.p.push(a.x, a.y + 0.008, a.z); }
      boxes.i.push(n, n + 2, n + 1, n, n + 3, n + 2);
    }
  }
  const boxGeo = new THREE.BufferGeometry(); boxGeo.setAttribute('position', new THREE.Float32BufferAttribute(boxes.p, 3)); boxGeo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(boxes.p.length / 3 * 2), 2)); boxGeo.setIndex(boxes.i); boxGeo.computeVertexNormals();
  const boxUp = boxGeo.attributes.normal; if (boxUp.getY(0) < 0) { for (let k = 0; k < boxes.i.length; k += 3) [boxes.i[k], boxes.i[k + 1]] = [boxes.i[k + 1], boxes.i[k]]; boxGeo.setIndex(boxes.i); boxGeo.computeVertexNormals(); }
  root.add(new THREE.Mesh(boxGeo, lineMat));
  // pit lane asphalt
  const pit = track.pit;
  const pi0 = track.wrap(Math.round(track.wrapS(pit.entry) / ds));
  const plen = Math.round((pit.exit - pit.entry) / ds);
  const pitGeo = flatStrip(track, pi0, plen, 3, (i, f, r) => {
    const s = pit.entry + r * ds;
    const fade = Math.min(1, Math.min(s - pit.entry, pit.exit - s) / 70);
    const outer = hw + 1.8 + (Math.abs(pit.offset) + 3.5 - hw - 1.8) * fade;
    return { lat: -(hw + 1.8 + f * (outer - hw - 1.8)), dy: -0.003, u: -(hw + 1.8 + f * (outer - hw - 1.8)) / 4 };
  });
  root.add(new THREE.Mesh(pitGeo, apronMat));
  // pit wall
  const wallMat = stoneMaterial(new THREE.MeshStandardMaterial({ map: T.concrete().map, color: 0xd7d9dc, roughness: 0.85 }), renderer);
  const wi0 = track.wrap(Math.round(track.wrapS(pit.wallFrom) / ds));
  const wlen = Math.round((pit.wallTo - pit.wallFrom) / ds);
  const pitWall = strip(track, wi0, wlen, 3, (i, f) => {
    const pts = [[pit.wallLat, -0.1], [pit.wallLat, 1.05], [pit.wallLat - 0.45, 1.05], [pit.wallLat - 0.45, -0.1]];
    const q = pts[Math.round(f * 3)];
    return { lat: q[0], dy: q[1], u: f };
  });
  const pw = new THREE.Mesh(pitWall, wallMat); pw.castShadow = true; pw.receiveShadow = true; root.add(pw);
  if (KIT) {
    // a drain at the foot of the wall, the lines of the fast lane, the boxes and their numbers
    KIT.drain(flat, pit.wallFrom + 2, pit.wallTo - 2, -pit.wallLat + 0.52, -1);
    const yellow = paintMaterial(new THREE.MeshStandardMaterial({ color: 0xe8b21c, roughness: 0.65, polygonOffset: true, polygonOffsetFactor: -3 }), renderer, { wear: 0.42 });
    const line = (mat, s0, s1, l0, l1) => { const i0 = track.wrap(Math.round(track.wrapS(s0) / ds)), n = Math.round((s1 - s0) / ds); for (const g of sections(track, i0, n, (a, c) => flatStrip(track, a, c, 1, (i, f) => ({ lat: l0 + (l1 - l0) * f, dy: 0.004 })))) { const m = new THREE.Mesh(g, mat); m.receiveShadow = true; root.add(m); } };
    line(lineMat, pit.wallFrom, pit.wallTo, pit.offset + 1.85, pit.offset + 1.70); line(lineMat, pit.wallFrom, pit.wallTo, pit.offset - 1.85, pit.offset - 2.0);
    const bars = { p: [], i: [] }, bar = (s0, s1, l0, l1) => { const n = bars.p.length / 3; for (const [d, l] of [[s0, l0], [s0, l1], [s1, l1], [s1, l0]]) { const a = track.pointAt(track.wrapS(d), l); bars.p.push(a.x, a.y + 0.005, a.z); } bars.i.push(n, n + 1, n + 2, n, n + 2, n + 3); };
    for (let k = 0; k < 12; k++) { const s = pit.boxStart + k * pit.boxGap, a = pit.offset - 2.0, b = pit.offset - 5.6; for (const e of [-3.2, 3.2]) bar(s + e - 0.07, s + e + 0.07, a, b); bar(s - 3.2, s + 3.2, b, b - 0.14); KIT.number(signs, s, pit.offset - 3.8, k, 1.7); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(bars.p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(bars.p.length / 3 * 2), 2)); g.setIndex(bars.i); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { for (let k = 0; k < bars.i.length; k += 3) [bars.i[k], bars.i[k + 1]] = [bars.i[k + 1], bars.i[k]]; g.setIndex(bars.i); g.computeVertexNormals(); } const m = new THREE.Mesh(g, yellow); m.receiveShadow = true; root.add(m);
    const perches = []; for (let s = pit.boxStart; s < pit.wallTo - 8; s += 27) perches.push(s); KIT.perches(perches, pit.wallLat - 1.42);
    for (const m of [KIT.mesh(flat, KIT.flat), KIT.mesh(signs, KIT.paint)]) if (m) root.add(m);
  }
  // pit boxes
  const boxMat = new THREE.MeshStandardMaterial({ color: 0xffd23f, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -3 });
  if (!KIT) for (let k = 0; k < 12; k++) {
    const s = pit.boxStart + k * pit.boxGap;
    const g = flatStrip(track, track.wrap(Math.round(track.wrapS(s - 2.5) / ds)), 3, 1, (i, f) => ({ lat: pit.offset - 1.4 + f * 0.15, dy: 0.004 }));
    root.add(new THREE.Mesh(g, boxMat));
  }
  await pause('pit lane');
  // garages
  const garages = KIT ? pitUnits(track) : null;
  if (KIT) root.add(KIT.pit(garages)); else buildPitBuilding(root, track, night, renderer);
  await pause('pit building');

  // ------------------------------------------------------------ barriers
  buildBarriers(root, track, theme, hi, renderer, kit, wet, garages);
  await pause('barriers');
  // start gantry with lights
  out.startLights = buildGantry(root, track, KIT);
  // grandstands opposite the pits
  buildGrandstands(root, track, KIT, KIT && await fans, { night, wet, seed, quality });
  await pause('grandstands');
  // marshal posts
  out.marshals = buildMarshals(root, track, KIT);
  // braking boards
  buildBoards(root, track);
  await pause('boards');
  // floodlights or street lamps
  if (night || city) out.lamps = buildLamps(root, track, night);
  // streets, buildings, vegetation and the horizon: streamed in chunks and drawn
  // with GPU instancing. It stands on the terrain mesh built above.
  out.scenery = await Scenery.create({
    scene, renderer, track, theme, night, wet, quality, settings: opts.settings || {}, pause, lamps: out.lamps, ground, waterY, water: wetland,
    shadows: opts.shadows, relief: q.relief, wind: opts.wind, reflective: opts.reflective, seed, tunnels, hill, base: baseFn, ao: opts.ao,
  });
  layered(scene);
  // lamp light on everything that belongs to the circuit
  if (night) root.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) lampLit(m); });
  if (indoorOn()) { const noSun = !night && (!wet || !opts.shadows?.castShadow); for (const r of [root, out.scenery.roads]) r.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) indoorLit(m, { noSun }); }); indoorLit(roadMat, { noSun }); }

  out.heightFn = heightFn;
  // ground under a camera: the road while it is inside a tunnel, not the hill above
  out.groundAt = (x, z, y) => (hill.under(x, z, y) ? baseFn(x, z) : heightFn(x, z));
  out.batches = new StaticBatches(root, out.fixed);
  return out;
}

function frameAt(track, s, lat, y = 0) {
  const p = track.pointAt(s, lat);
  return { x: p.x, y: p.y + y, z: p.z, heading: p.heading };
}

function place(obj, track, s, lat, y = 0, yawOffset = 0) {
  const f = frameAt(track, s, lat, y);
  obj.position.set(f.x, f.y, f.z);
  obj.rotation.y = f.heading + yawOffset;
  return obj;
}

// a pit garage seen from the lane: bright ceiling strips, tool walls, dark floor
let doorTex = null;
function garageDoor() {
  if (doorTex) return doorTex;
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 256); sky.addColorStop(0, '#8d9298'); sky.addColorStop(0.18, '#4a4f56'); sky.addColorStop(0.8, '#23272d'); sky.addColorStop(1, '#3a3d42'); g.fillStyle = sky; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#f4f1e6'; for (let k = 0; k < 5; k++) g.fillRect(36 + k * 94, 14, 62, 7); // ceiling lights
  g.fillStyle = '#343a42'; g.fillRect(0, 62, 90, 160); g.fillRect(422, 62, 90, 160); // side walls
  g.fillStyle = '#b32a22'; g.fillRect(104, 128, 74, 82); g.fillStyle = '#5b636d'; for (let k = 0; k < 6; k++) g.fillRect(108, 134 + k * 12, 66, 8); // tool chest
  g.fillStyle = '#15181c'; for (const x of [336, 366, 396]) for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x, 204 - k * 17, 15, 9, 0, 0, 7); g.fill(); } // tyre stacks
  g.fillStyle = '#1b6fa8'; g.fillRect(196, 78, 124, 36); g.fillStyle = '#0d1116'; g.fillRect(202, 84, 112, 24); // screens
  g.fillStyle = '#6d747c'; g.fillRect(0, 0, 512, 9); g.fillRect(0, 0, 9, 256); g.fillRect(503, 0, 9, 256);
  doorTex = new THREE.CanvasTexture(c); doorTex.colorSpace = THREE.SRGBColorSpace; doorTex.anisotropy = 4; return doorTex;
}

function buildPitBuilding(root, track, night, renderer) {
  const hw = track.halfW;
  const depth = 16, h = 9, unit = PIT.unit;
  const shell = stoneMaterial(new THREE.MeshStandardMaterial({ color: 0xcfd2d6, roughness: 0.6, metalness: 0.1 }), renderer, { strength: 0.45 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0f1a24, roughness: 0.05, metalness: 0.3, envMapIntensity: 1.5 });
  const door = new THREE.MeshStandardMaterial({ map: garageDoor(), emissive: 0xffe9cc, emissiveIntensity: night ? 0.75 : 0.06, roughness: 0.8 }); door.emissiveMap = door.map;
  // one garage after another along the pit lane, so the building follows the track
  // instead of cutting across a bend. Neighbours overlap a little on the outside.
  for (const m of pitUnits(track)) {
    const g = new THREE.Group(), len = unit + m.extra;
    const main = new THREE.Mesh(new THREE.BoxGeometry(depth, h, len), shell); main.position.set(-depth / 2, h / 2, 0); main.castShadow = true; main.receiveShadow = true; g.add(main);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(depth * 0.9, 3, len), glass); upper.position.set(-depth * 0.45 + 0.3, h + 1.5, 0); g.add(upper);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(depth + 4, 0.4, len + 0.1), shell); roof.position.set(-depth / 2 + 1, h + 3.2, 0); roof.castShadow = true; g.add(roof);
    const d = new THREE.Mesh(new THREE.PlaneGeometry(14, 5.5), door); d.position.set(0.02, 2.75, 0); d.rotation.y = Math.PI / 2; g.add(d);
    place(g, track, m.s, -(hw + 16.5), -0.05, 0); root.add(g);
  }
}

let adMaterial = null;
const ads = () => adMaterial ??= new THREE.MeshStandardMaterial({ map: T.adBoards(), roughness: 0.55, emissive: 0xffffff, emissiveMap: T.adBoards(), emissiveIntensity: 0.06 });
const numberMats = new Map(); // braking boards share one material per number
const numberMat = (d) => { if (!numberMats.has(d)) numberMats.set(d, new THREE.MeshStandardMaterial({ map: T.boardNumber(d), roughness: 0.6 })); return numberMats.get(d); };

function buildBarriers(root, track, theme, hi, renderer, kit, wet, garages) {
  const N = track.N, hw = track.halfW;
  const conc = T.concrete();
  // galvanised steel: dull and weathered, it should not mirror the low sun
  const armco = stoneMaterial(new THREE.MeshStandardMaterial({ color: 0xb4b9bf, metalness: 0.5, roughness: 0.6 }), renderer, { cracks: false, strength: 0.6 });
  const wallMat = stoneMaterial(new THREE.MeshStandardMaterial({ map: conc.map, normalMap: conc.normalMap, color: theme === 'city' ? 0xc4c4c0 : 0xb8bbbd, roughness: 0.9 }), renderer);
  const concrete = kit ? trimMaterial(kit, wet ? { roughness: 0.75 } : {}) : null, shadowed = (m) => { m.castShadow = m.receiveShadow = true; return m; };
  const fenceTex = T.fenceTexture();
  fenceTex.repeat.set(1, 1);
  const fenceMat = new THREE.MeshStandardMaterial({ map: fenceTex, alphaTest: 0.4, transparent: false, side: THREE.DoubleSide, metalness: 0.6, roughness: 0.5, depthWrite: false }); patch(fenceMat, 'fence', (sh) => { sh.fragmentShader = softCut(sh, sh.fragmentShader, 0.4); });
  // no rail in front of open garages (their fronts stand where it would)
  const doors = new Uint8Array(N); if (garages) for (const u of garages) for (let s = u.s - PIT.unit / 2 - 1; s <= u.s + PIT.unit / 2 + 1; s += 1) doors[track.wrap(Math.round(track.wrapS(s) / track.ds))] = 1;
  for (const side of [1, -1]) {
    const open = (i) => track.tunnel[i] || side < 0 && doors[i], free = garages ? runs(N, (i) => !open(i)) : outdoors(track);
    const bar = side > 0 ? track.barL : track.barR;
    const runArr = side > 0 ? track.runL : track.runR;
    // the face of every wall sits exactly on the line the physics collides with;
    // in gravel traps the tyre wall is the face and the armco stands behind it
    const face = (i) => track.barrierFace(i, side, true); // the pit wall is drawn on its own
    const latAt = (i) => face(i) + side * (theme !== 'city' && runArr[i] === SURF.GRAVEL ? 0.72 : 0.06);
    if (theme === 'city') {
      // concrete wall with a cap + catch fence
      for (const [a, n] of free) for (const [i0, len] of sections(track, a, n, (p, q) => [p, q])) {
        if (concrete) root.add(shadowed(new THREE.Mesh(trimBands(track, i0, len, side, face, [[0, -0.2, 0, 0.36, 'concrete'], [0, 0.36, 0, 1.1, 'concrete'], [0, 1.1, 0.45, 1.1, 'curb'], [0.45, 1.1, 0.45, 0.36, 'concrete'], [0.45, 0.36, 0.45, -0.2, 'concrete']]), concrete)));
        else root.add(shadowed(new THREE.Mesh(strip(track, i0, len, 3, (i, f) => { const L = face(i), pts = [[L, -0.2], [L, 1.1], [L + side * 0.45, 1.1], [L + side * 0.45, -0.2]], q = pts[Math.round(f * 3)]; return { lat: q[0], dy: q[1], u: f }; }, { vScale: 6 }), wallMat)));
        // drawn after everything solid and without depth: what is seen through the wire
        // keeps its own motion in the temporal pass and stays sharp
        const wire = new THREE.Mesh(strip(track, i0, len, 1, (i, f) => ({ lat: face(i) + side * 0.2, dy: 1.1 + f * 3.2, u: f * 3.2 / 1.2 }), { vScale: 1.2 }), fenceMat); wire.renderOrder = 20; root.add(wire);
      }
    } else {
      // armco: two steel rails + posts
      // (the W shape of a crash barrier: out, in and out again; from afar a flat band)
      const W = [[0.085, -0.155], [0.0, -0.115], [0.0, -0.05], [0.085, 0], [0.0, 0.05], [0.0, 0.115], [0.085, 0.155]];
      for (const hgt of [0.45, 0.765]) {
        armco.side = THREE.DoubleSide;
        for (const [a, n] of free) for (const g of sections(track, a, n, (i0, len) => {
          const plain = strip(track, i0, len, 1, (i, f) => ({ lat: latAt(i), dy: hgt - 0.15 + f * 0.3, u: f }), { vScale: 4 }); if (!garages) return plain;
          const w = strip(track, i0, len, 6, (i, f) => { const q = W[Math.round(f * 6)]; return { lat: latAt(i) + side * q[0], dy: hgt + q[1], u: f }; }, { vScale: 4 }); w.userData.far = plain; return w;
        })) { const m = new THREE.Mesh(g, armco); m.userData.far = g.userData.far; root.add(shadowed(m)); }
      }
      // (a material of their own: one shared with the rails would switch shaders back and forth)
      const postMat = stoneMaterial(new THREE.MeshStandardMaterial({ color: 0xb4b9bf, metalness: 0.5, roughness: 0.6, side: armco.side }), renderer, { cracks: false, strength: 0.6 });
      const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 1.0, 0.12), postMat, Math.ceil(N / 2));
      const M = new THREE.Matrix4();
      let n = 0;
      for (let i = 0; i < N; i += 2) {
        if (open(i)) continue;
        const L = latAt(i) + side * 0.15;
        M.makeTranslation(track.px[i] + track.nx[i] * L, track.py[i] + 0.4, track.pz[i] + track.nz[i] * L);
        posts.setMatrixAt(n++, M);
      }
      posts.count = n; posts.castShadow = hi; root.add(instancedTiles(posts));
      // tyre walls ahead of the armco in gravel traps
      const tyreGeo = new THREE.CylinderGeometry(0.33, 0.33, 0.26, 12);
      const tyreMat = new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: 0.9 });
      const bandMat = stoneMaterial(new THREE.MeshStandardMaterial({ color: 0xb4b7b8, roughness: 0.6 }), renderer);
      const cnt = N * 3;
      const tyres = new THREE.InstancedMesh(tyreGeo, tyreMat, cnt);
      let t = 0;
      for (let i = 0; i < N; i++) {
        if (runArr[i] !== SURF.GRAVEL || track.tunnel[i]) continue;
        for (let row = 0; row < 3 && t < cnt; row++) {
          const L = face(i) + side * 0.34;
          M.makeTranslation(track.px[i] + track.nx[i] * L, track.py[i] + 0.13 + row * 0.26, track.pz[i] + track.nz[i] * L);
          tyres.setMatrixAt(t++, M);
        }
      }
      tyres.count = t; tyres.castShadow = hi; tyres.receiveShadow = true; root.add(instancedTiles(tyres));
      // white band (conveyor belt facing) on top
      bandMat.side = THREE.DoubleSide;
      for (const [a, n] of runs(N, (i) => runArr[i] === SURF.GRAVEL && !track.tunnel[i])) for (const g of sections(track, a, n, (i0, len) => strip(track, i0, len, 1, (i, f) => ({ lat: face(i) + side * 0.015, dy: 0.05 + f * 0.75, u: f }), { vScale: 4 }))) root.add(new THREE.Mesh(g, bandMat));
    }
    // advertising boards along the straights
    const adMat = ads();
    for (const st of track.straights || []) {
      for (let s = st.from + 30; s < st.from + st.len - 30; s += 9) {
        const i = track.wrap(Math.round(track.wrapS(s) / track.ds));
        if ((side < 0 && track.pitWall[i]) || track.tunnel[track.wrap(i - 5)] || track.tunnel[track.wrap(i + 5)]) continue;
        const k = Math.floor(s / 9) % T.BRANDS.length;
        const m = new THREE.Mesh(T.adPlane(7.6, 0.95, k), adMat);
        const L = face(i) + side * 0.03;
        place(m, track, s, L, theme === 'city' ? 0.55 : 0.6, side > 0 ? -Math.PI / 2 : Math.PI / 2);
        root.add(m);
      }
    }
  }
}

function buildGantry(root, track, KIT) {
  const hw = track.halfW;
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0x2a2f36, metalness: 0.7, roughness: 0.4 });
  const span = track.width + 6;
  if (KIT) KIT.gantry(span);
  else for (const x of [span / 2, -span / 2]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.6, 8, 0.6), steel); p.position.set(x, 4, 0); p.castShadow = true; g.add(p);
  }
  if (!KIT) { const beam = new THREE.Mesh(new THREE.BoxGeometry(span, 1.4, 0.8), steel); beam.position.set(0, 7.6, 0); beam.castShadow = true; g.add(beam); }
  const ad = new THREE.Mesh(T.adPlane(span - 1, 1.1, 4), ads());
  ad.position.set(0, 7.6, KIT ? -0.58 : -0.42); ad.rotation.y = Math.PI; g.add(ad);
  const lights = [];
  const housing = new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.6 });
  for (let k = 0; k < 5; k++) {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.6, 0.4), housing);
    const x = (k - 2) * 1.0;
    pod.position.set(x, 6.1, -0.2); g.add(pod);
    const mat = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff1a0a, emissiveIntensity: 0, roughness: 0.3 });
    for (const y of [6.5, 5.8]) {
      const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.22, 20), mat);
      bulb.position.set(x, y, -0.41); bulb.rotation.y = Math.PI; g.add(bulb);
    }
    lights.push(mat);
  }
  place(g, track, 0, 0, 0, 0);
  root.add(g);
  return lights;
}

// A row of spectators, seated and standing, on a transparent strip (23 m long, 1.15 m high).
let fansTex = null;
function fansTexture() {
  if (fansTex) return fansTex;
  const c = document.createElement('canvas'); c.width = 2048; c.height = 104; const g = c.getContext('2d'); let s = 77; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const shirt = ['#c8321f', '#e8e6df', '#1d4f91', '#23262b', '#e2a21b', '#2f7d4a', '#7c8790', '#5c2d6b', '#d96a1d', '#a9c4dd', '#f0f0ee', '#3a3f46'], skin = ['#e3b48f', '#c98f66', '#8a5a3c', '#f0cba9', '#5d3b28'], hair = ['#2a1d14', '#4d3420', '#8c6a3d', '#1a1a1c', '#b59a6a', '#9b9b9b'];
  for (let x = 20; x < 2036; x += 34 + r() * 16) {
    if (r() < 0.10) continue; // an empty seat
    const up = r() < 0.16 ? 14 : 0, y = 46 - up - r() * 6, w = 25 + r() * 7, col = shirt[Math.floor(r() * shirt.length)];
    g.fillStyle = col; g.beginPath(); g.roundRect(x - w / 2, y + 9, w, 104, 9); g.fill(); g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(x - w / 2, y + 46, w, 60);
    if (r() < 0.14) { g.strokeStyle = col; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - w / 2 + 4, y + 16); g.lineTo(x - w / 2 - 6, y - 14); g.moveTo(x + w / 2 - 4, y + 16); g.lineTo(x + w / 2 + 6, y - 14); g.stroke(); }
    g.fillStyle = skin[Math.floor(r() * skin.length)]; g.beginPath(); g.ellipse(x, y, 8, 10, 0, 0, 7); g.fill(); g.fillRect(x - 3.5, y + 6, 7, 7);
    g.fillStyle = r() < 0.3 ? shirt[Math.floor(r() * shirt.length)] : hair[Math.floor(r() * hair.length)]; g.beginPath(); g.ellipse(x, y - 4, 8.8, 7.5, 0, Math.PI, 0); g.fill();
    if (r() < 0.25) { g.fillStyle = '#17181a'; g.fillRect(x - 7, y - 2, 14, 3); }
  }
  fansTex = new THREE.CanvasTexture(c); fansTex.colorSpace = THREE.SRGBColorSpace; fansTex.wrapS = THREE.RepeatWrapping; fansTex.anisotropy = 8; return fansTex;
}

function buildGrandstands(root, track, KIT, crowd, look) {
  if (KIT && crowd) { const units = standUnits(track); KIT.stands(units); buildSpectators(root, track, units, crowd, look); return; }
  const seat = new THREE.MeshStandardMaterial({ color: 0x39434f, roughness: 0.85 });
  const fans = new THREE.MeshStandardMaterial({ map: fansTexture(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.95 });
  const struct = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.4, roughness: 0.6 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xd3d5d8, roughness: 0.5, metalness: 0.2 });
  if (KIT) {
    const units = standUnits(track); KIT.stands(units);
    // the crowd: two blocks per row, the aisle between them stays free
    for (const { s, lat, len, k } of units) {
      const g = new THREE.Group(), w = (len / 2 - 0.62 - 0.45 * len / 17.5);
      for (let r = 0; r < 10; r++) for (const e of [-1, 1]) {
        const row = new THREE.PlaneGeometry(w, 1.15), uv = row.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setX(q, uv.getX(q) * w / 23 + r * 0.37 + k * 0.29 + (e > 0 ? 0.51 : 0));
        const people = new THREE.Mesh(row, fans); people.position.set(r * 1.2 + 0.72, 0.7 + r * 0.7 + 0.66, e * (0.62 + w / 2)); people.rotation.y = -Math.PI / 2; people.receiveShadow = true; g.add(people);
      }
      place(g, track, s, lat, 0, 0); root.add(g);
    }
    return;
  }
  for (const { s, lat, len, k } of standUnits(track)) {
    const g = new THREE.Group();
    const rows = 10;
    for (let r = 0; r < rows; r++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, len), seat);
      step.position.set(r * 1.2 + 0.7, 0.35 + r * 0.7, 0);
      step.castShadow = true; step.receiveShadow = true;
      g.add(step);
      const row = new THREE.PlaneGeometry(len, 1.15), uv = row.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setX(q, uv.getX(q) * len / 23 + r * 0.37 + k * 0.29);
      const people = new THREE.Mesh(row, fans); people.position.set(r * 1.2 + 0.75, 0.7 + r * 0.7 + 0.53, 0); people.rotation.y = -Math.PI / 2; people.receiveShadow = true; g.add(people);
    }
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.4, rows * 0.7 + 4, len), struct);
    back.position.set(rows * 1.2 + 1, (rows * 0.7 + 4) / 2, 0); back.castShadow = true; g.add(back);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(rows * 1.2 + 4, 0.25, len), roofMat);
    roof.position.set(rows * 1.2 / 2, rows * 0.7 + 4, 0); roof.rotation.z = -0.08; roof.castShadow = true; g.add(roof);
    for (const z of [-len / 2]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.3, rows * 0.7 + 4, 0.3), struct); c.position.set(0.2, (rows * 0.7 + 4) / 2, z); g.add(c); }
    place(g, track, s, lat, 0, 0);
    root.add(g);
  }
}

function buildMarshals(root, track, KIT) {
  const posts = [], huts = [];
  const hut = new THREE.MeshStandardMaterial({ color: 0xd2d2ce, roughness: 0.8 });
  const L = track.length;
  for (let s = 140; s < L - 60; s += 260) {
    const i = track.wrap(Math.round(s / track.ds));
    const side = track.curv[i] > 0 ? -1 : 1; // outside of the bend
    if (track.tunnel[i]) continue;
    const bar = side > 0 ? track.barL[i] : track.barR[i];
    const g = new THREE.Group();
    if (KIT) huts.push({ s, lat: side * (bar + 2.2), side });
    else { const h = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 1.6), hut); h.position.y = 1.1; h.castShadow = true; g.add(h); }
    const mat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0x00ff66, emissiveIntensity: 0.0, roughness: 0.4 });
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.7), mat);
    panel.position.set(-side * (KIT ? 1.37 : 0.81), KIT ? 2.12 : 1.6, 0); panel.rotation.y = -side * Math.PI / 2; g.add(panel);
    place(g, track, s, side * (bar + 2.2), 0, 0);
    root.add(g);
    posts.push({ s, mat });
  }
  if (KIT) KIT.marshals(huts);
  return posts;
}

function buildBoards(root, track) {
  const legMat = new THREE.MeshStandardMaterial({ color: 0x777b80, metalness: 0.6, roughness: 0.5 });
  for (const c of track.corners || []) {
    if (c.straightBefore < 200) continue;
    const side = c.dir === 'L' ? -1 : 1;
    for (const d of [150, 100, 50]) {
      const s = c.entryS - d;
      const i = track.wrap(Math.round(track.wrapS(s) / track.ds));
      const bar = side > 0 ? track.barL[i] : track.barR[i];
      if (track.tunnel[i]) continue;
      const g = new THREE.Group();
      const board = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.1), numberMat(String(d)));
      board.position.y = 1.25; board.rotation.y = Math.PI; g.add(board);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), legMat); leg.position.y = 0.35; g.add(leg);
      place(g, track, s, side * Math.min(bar - 0.6, track.halfW + 4), 0, 0);
      root.add(g);
    }
  }
}

function buildLamps(root, track, night) {
  const lamps = [];
  const pole = new THREE.MeshStandardMaterial({ color: 0x3a3f46, metalness: 0.7, roughness: 0.4 });
  const head = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe2b0, emissiveIntensity: night ? 6 : 0.3 });
  const poleGeo = new THREE.CylinderGeometry(0.1, 0.14, 9, 8); poleGeo.translate(0, 4.5, 0);
  const armGeo = new THREE.BoxGeometry(2.6, 0.12, 0.12);
  const headGeo = new THREE.BoxGeometry(0.9, 0.12, 0.4);
  const L = track.length;
  let k = 0;
  for (let s = 0; s < L; s += 42) {
    const side = k++ % 2 ? 1 : -1;
    const i = track.wrap(Math.round(s / track.ds));
    if (track.tunnel[track.wrap(i - 4)] || track.tunnel[track.wrap(i + 4)]) continue;
    const bar = side > 0 ? track.barL[i] : track.barR[i];
    const lat = side * (Math.min(bar, track.halfW + 12) + 0.8);
    const g = new THREE.Group();
    g.add(new THREE.Mesh(poleGeo, pole));
    const arm = new THREE.Mesh(armGeo, pole); arm.position.set(-side * 1.2, 9, 0); g.add(arm);
    const h = new THREE.Mesh(headGeo, head); h.position.set(-side * 2.4, 8.9, 0); g.add(h);
    place(g, track, s, lat, 0, 0);
    root.add(g);
    const lp = track.pointAt(s, lat - side * 3.5);
    lamps.push(new THREE.Vector3(lp.x, lp.y + 8.5, lp.z));
  }
  return lamps;
}
