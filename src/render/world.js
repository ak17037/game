// Circuit environment builder.
import * as THREE from 'three';
import { mergeByMaterial } from './merge.js';
import * as T from './textures.js';
import { SURF } from '../core/track.js';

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

// Async so the page can paint and respond between the heavy sections
// (procedural textures, terrain, stands): no single long main-thread task.
export async function buildWorld(scene, track, opts) {
  const { theme, night, wet, quality } = opts;
  const pause = opts.pause || (() => Promise.resolve());
  const hi = quality === 'high' || quality === 'ultra';
  const ultra = quality === 'ultra';
  const N = track.N, hw = track.halfW, ds = track.ds;
  const root = new THREE.Group();
  scene.add(root);
  const out = { root, marshals: [], lamps: [], startLights: null, update: null };
  const b = track.bounds;

  // ------------------------------------------------------------ terrain
  const coast = theme === 'coast', city = theme === 'city', forest = theme === 'forest';
  const seaX = b.minX - 140;
  const heightFn = (x, z) => {
    let h = track.terrainHeight(x, z);
    if (coast) h -= sm(seaX + 80, seaX - 160, x) * 14;
    if (city) { const g = track.globalNearest(x, z, 2); h = (g.i >= 0 ? track.py[g.i] : 0) - 0.08; if (z < b.minZ - 90) h -= sm(b.minZ - 90, b.minZ - 140, z) * 6; }
    return h;
  };
  const size = b.size + 1600;
  const seg = ultra ? 360 : hi ? 280 : 180;
  const tg = new THREE.PlaneGeometry(size, size, seg, seg);
  tg.rotateX(-Math.PI / 2);
  tg.translate(b.cx, 0, b.cz);
  const tp = tg.getAttribute('position');
  const tcol = new Float32Array(tp.count * 3);
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i), z = tp.getZ(i);
    const h = heightFn(x, z);
    tp.setY(i, h);
    const v = 0.82 + Math.sin(x * 0.013 + Math.cos(z * 0.011) * 2) * 0.1 + Math.sin(x * 0.051 - z * 0.043) * 0.05;
    let r = v, g = v, bb = v;
    if (coast && h < 0.6 && x < b.minX) { const s = sm(0.6, -1.2, h); r = v + s * 0.9; g = v + s * 0.55; bb = v + s * 0.2; }
    if (forest) { r *= 0.85; bb *= 0.9; }
    tcol[i * 3] = r; tcol[i * 3 + 1] = g; tcol[i * 3 + 2] = bb;
    if ((i & 1023) === 1023) await pause(); // the height lookup is the slow part
  }
  tg.setAttribute('color', new THREE.BufferAttribute(tcol, 3));
  tg.computeVertexNormals();
  await pause('terrain mesh');
  const grassTex = city ? T.concrete() : T.grass();
  const rep = size / (city ? 10 : 7);
  const tmat = new THREE.MeshStandardMaterial({
    map: grassTex.map.clone(), normalMap: grassTex.normalMap.clone(), roughnessMap: grassTex.roughnessMap.clone(),
    vertexColors: true, roughness: wet ? 0.7 : 1, color: city ? 0x6c7076 : 0xffffff, normalScale: new THREE.Vector2(0.8, 0.8),
  });
  for (const t of [tmat.map, tmat.normalMap, tmat.roughnessMap]) { t.repeat.set(rep, rep); t.needsUpdate = true; }
  const terrain = new THREE.Mesh(tg, tmat);
  terrain.receiveShadow = true;
  root.add(terrain);

  // water
  if (coast || city) {
    const wn = T.waterNormal();
    wn.repeat.set(60, 60);
    const wmat = new THREE.MeshPhysicalMaterial({ color: city ? 0x0b1a22 : 0x1d5763, roughness: 0.06, metalness: 0.1, normalMap: wn, normalScale: new THREE.Vector2(0.35, 0.35), envMapIntensity: 1.2, clearcoat: 0.5 });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(size * 2, size * 2), wmat);
    water.rotation.x = -Math.PI / 2; water.position.set(b.cx, coast ? -2.2 : -3.5, b.cz);
    root.add(water);
    out.water = wn;
  }

  await pause('terrain');
  // ------------------------------------------------------------ road surface
  const asp = T.asphalt();
  const roadMat = new THREE.MeshStandardMaterial({
    map: asp.map, normalMap: asp.normalMap, roughnessMap: asp.roughnessMap, vertexColors: true,
    // dry asphalt: little sky reflection, or the whole road turns pale blue at grazing angles
    roughness: wet ? 0.32 : 1, metalness: 0, envMapIntensity: wet ? 1.6 : 0.28, normalScale: new THREE.Vector2(0.45, 0.45),
    polygonOffset: true, polygonOffsetFactor: -1,
  });
  // the texture is darker than real asphalt (~4 % vs 8-12 % reflectance)
  roadMat.color.setScalar(wet ? 1.25 : 1.8);
  // braking zones are darker (rubber), the racing line is rubbered in
  const decel = new Float32Array(N);
  if (track.corners) for (const c of track.corners) for (let k = 0; k < 60; k++) decel[track.wrap(c.entry - k)] = Math.max(decel[track.wrap(c.entry - k)], 1 - k / 60);
  const COLS = 10;
  const roadGeo = flatStrip(track, 0, N, COLS, (i, f) => {
    const lat = -hw + f * 2 * hw;
    const d = lat - track.lineOff[i];
    const rubber = Math.exp(-(d * d) / 1.6) * (0.22 + decel[i] * 0.18) + Math.exp(-((Math.abs(lat) - hw) ** 2) / 0.3) * 0.08;
    return { lat, u: lat / 4, shade: 1 - rubber };
  });
  const road = new THREE.Mesh(roadGeo, roadMat);
  road.receiveShadow = true;
  root.add(road);

  // white edge lines
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xe9e9e4, roughness: wet ? 0.35 : 0.65, polygonOffset: true, polygonOffsetFactor: -3 });
  for (const side of [1, -1]) {
    const g = flatStrip(track, 0, N, 1, (i, f) => ({ lat: side * (hw - 0.05 - f * 0.22), dy: 0.003 }));
    const m = new THREE.Mesh(g, lineMat); m.receiveShadow = true; root.add(m);
  }

  await pause('road');
  // kerbs
  const kerbTex = T.kerb();
  const kerbMat = new THREE.MeshStandardMaterial({ map: kerbTex, roughness: wet ? 0.3 : 0.55, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const side of [1, -1]) {
    const arr = side > 0 ? track.kerbL : track.kerbR;
    for (const [i0, len] of runs(N, (i) => arr[i])) {
      const g = flatStrip(track, i0, len, 4, (i, f, r) => {
        const edge = Math.min(1, Math.min(r, len - r) / 2);
        return { lat: side * (hw + f * 1.3), dy: 0.004 + Math.sin(f * Math.PI * 0.9) * 0.05 * edge, u: f };
      }, { vScale: 4 });
      const m = new THREE.Mesh(g, kerbMat); m.receiveShadow = true; m.castShadow = false; root.add(m);
    }
  }
  // painted apron (asphalt) beyond the line where there is no kerb, plus street run-off
  const apronMat = new THREE.MeshStandardMaterial({ map: asp.map, normalMap: asp.normalMap, color: 0xb9b9b4, roughness: wet ? 0.4 : 0.95, envMapIntensity: wet ? 1 : 0.4, polygonOffset: true, polygonOffsetFactor: -1 });
  for (const side of [1, -1]) {
    const kerb = side > 0 ? track.kerbL : track.kerbR;
    const runArr = side > 0 ? track.runL : track.runR;
    const bar = side > 0 ? track.barL : track.barR;
    const g = flatStrip(track, 0, N, 2, (i, f) => {
      const inner = hw + (kerb[i] ? 1.3 : 0);
      const outer = runArr[i] === SURF.RUNOFF ? Math.max(inner + 0.4, bar[i] - 0.2) : hw + 1.8;
      return { lat: side * (inner + f * (outer - inner)), dy: -0.004, u: f * (outer - inner) / 4 };
    });
    const m = new THREE.Mesh(g, apronMat); m.receiveShadow = true; root.add(m);
  }
  await pause('kerbs');
  // gravel traps
  const grav = T.gravel();
  const gravelMat = new THREE.MeshStandardMaterial({ map: grav.map, normalMap: grav.normalMap, roughness: 1, color: 0xd9cdb6, polygonOffset: true, polygonOffsetFactor: -1 });
  for (const side of [1, -1]) {
    const runArr = side > 0 ? track.runL : track.runR;
    const bar = side > 0 ? track.barL : track.barR;
    for (const [i0, len] of runs(N, (i) => runArr[i] === SURF.GRAVEL)) {
      const g = flatStrip(track, i0, len, 3, (i, f) => {
        const inner = hw + 1.8, outer = Math.max(inner + 1, bar[i] - 1.2);
        return { lat: side * (inner + f * (outer - inner)), dy: -0.02, u: f * (outer - inner) / 4 };
      });
      const m = new THREE.Mesh(g, gravelMat); m.receiveShadow = true; root.add(m);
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
  for (let k = 0; k < 12; k++) {
    const s = -10 - k * 8, lat = (k % 2 === 0 ? 1 : -1) * hw * 0.38;
    const g = flatStrip(track, track.wrap(Math.round(track.wrapS(s + 2.5) / ds)), 1, 1, (i, f) => ({ lat: lat - 1.1 + f * 2.2, dy: 0.005 }));
    root.add(new THREE.Mesh(g, lineMat));
  }
  // pit lane asphalt
  const pit = track.pit;
  const pi0 = track.wrap(Math.round(track.wrapS(pit.entry) / ds));
  const plen = Math.round((pit.exit - pit.entry) / ds);
  const pitGeo = flatStrip(track, pi0, plen, 3, (i, f, r) => {
    const s = pit.entry + r * ds;
    const fade = Math.min(1, Math.min(s - pit.entry, pit.exit - s) / 70);
    const outer = hw + 1.8 + (Math.abs(pit.offset) + 3.5 - hw - 1.8) * fade;
    return { lat: -(hw + 1.8 + f * (outer - hw - 1.8)), dy: -0.003, u: f * 3 };
  });
  root.add(new THREE.Mesh(pitGeo, apronMat));
  // pit wall
  const wallMat = new THREE.MeshStandardMaterial({ map: T.concrete().map, color: 0xd7d9dc, roughness: 0.85 });
  const wi0 = track.wrap(Math.round(track.wrapS(pit.wallFrom) / ds));
  const wlen = Math.round((pit.wallTo - pit.wallFrom) / ds);
  const pitWall = strip(track, wi0, wlen, 3, (i, f) => {
    const pts = [[pit.wallLat, -0.1], [pit.wallLat, 1.05], [pit.wallLat - 0.45, 1.05], [pit.wallLat - 0.45, -0.1]];
    const q = pts[Math.round(f * 3)];
    return { lat: q[0], dy: q[1], u: f };
  });
  const pw = new THREE.Mesh(pitWall, wallMat); pw.castShadow = true; pw.receiveShadow = true; root.add(pw);
  // pit boxes
  const boxMat = new THREE.MeshStandardMaterial({ color: 0xffd23f, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -3 });
  for (let k = 0; k < 12; k++) {
    const s = pit.boxStart + k * pit.boxGap;
    const g = flatStrip(track, track.wrap(Math.round(track.wrapS(s - 2.5) / ds)), 3, 1, (i, f) => ({ lat: pit.offset - 1.4 + f * 0.15, dy: 0.004 }));
    root.add(new THREE.Mesh(g, boxMat));
  }
  await pause('pit lane');
  // garages
  buildPitBuilding(root, track, night);
  await pause('pit building');

  // ------------------------------------------------------------ barriers
  buildBarriers(root, track, theme, hi);
  await pause('barriers');
  // start gantry with lights
  out.startLights = buildGantry(root, track);
  // grandstands opposite the pits
  buildGrandstands(root, track);
  await pause('grandstands');
  // marshal posts
  out.marshals = buildMarshals(root, track);
  // braking boards
  buildBoards(root, track);
  await pause('boards');
  // vegetation / buildings
  if (city) buildCity(root, track, heightFn, hi, night);
  else buildTrees(root, track, heightFn, forest, quality);
  await pause('scenery');
  // floodlights or street lamps
  if (night || city) out.lamps = buildLamps(root, track, night);
  // distant ridge for depth
  if (!city) buildRidges(root, track, forest);
  await pause('ridges');

  out.update = (t) => { if (out.water) { out.water.offset.x = t * 0.004; out.water.offset.y = t * 0.0025; } };
  out.heightFn = heightFn;
  mergeByMaterial(root);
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

function buildPitBuilding(root, track, night) {
  const hw = track.halfW, pit = track.pit;
  const len = 300, depth = 16, h = 9;
  const g = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: 0xcfd2d6, roughness: 0.6, metalness: 0.1 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0f1a24, roughness: 0.05, metalness: 0.3, envMapIntensity: 1.5 });
  const door = new THREE.MeshStandardMaterial({ color: 0x1b1f24, emissive: 0xfff2dc, emissiveIntensity: night ? 0.9 : 0.25, roughness: 0.8 });
  const main = new THREE.Mesh(new THREE.BoxGeometry(depth, h, len), shell);
  main.position.set(-depth / 2, h / 2, 0); main.castShadow = true; main.receiveShadow = true; g.add(main);
  const upper = new THREE.Mesh(new THREE.BoxGeometry(depth * 0.9, 3, len), glass);
  upper.position.set(-depth * 0.45 + 0.3, h + 1.5, 0); g.add(upper);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(depth + 4, 0.4, len + 4), shell);
  roof.position.set(-depth / 2 + 1, h + 3.2, 0); roof.castShadow = true; g.add(roof);
  for (let k = 0; k < 16; k++) {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(14, 5.5), door);
    d.position.set(0.02, 2.75, -len / 2 + 10 + k * 18.5); d.rotation.y = Math.PI / 2; g.add(d);
  }
  // the building sits beyond the pit lane on the right-hand side of the straight
  place(g, track, (pit.entry + pit.exit) / 2 + 10, -(hw + 16.5), -0.05, 0);
  root.add(g);
}

function buildBarriers(root, track, theme, hi) {
  const N = track.N, hw = track.halfW;
  const conc = T.concrete();
  // galvanised steel: dull and weathered, it should not mirror the low sun
  const armco = new THREE.MeshStandardMaterial({ color: 0xb4b9bf, metalness: 0.6, roughness: 0.55 });
  const wallMat = new THREE.MeshStandardMaterial({ map: conc.map, normalMap: conc.normalMap, color: theme === 'city' ? 0xe3e3e0 : 0xcfd2d4, roughness: 0.9 });
  const fenceTex = T.fenceTexture();
  fenceTex.repeat.set(1, 1);
  const fenceMat = new THREE.MeshStandardMaterial({ map: fenceTex, alphaTest: 0.4, transparent: false, side: THREE.DoubleSide, metalness: 0.6, roughness: 0.5 });
  for (const side of [1, -1]) {
    const bar = side > 0 ? track.barL : track.barR;
    const runArr = side > 0 ? track.runL : track.runR;
    // the face of every wall sits exactly on the line the physics collides with;
    // in gravel traps the tyre wall is the face and the armco stands behind it
    const face = (i) => track.barrierFace(i, side, true); // the pit wall is drawn on its own
    const latAt = (i) => face(i) + side * (theme !== 'city' && runArr[i] === SURF.GRAVEL ? 0.72 : 0.06);
    if (theme === 'city') {
      // concrete wall with a cap + catch fence
      const g = strip(track, 0, N, 3, (i, f) => {
        const L = face(i);
        const pts = [[L, -0.2], [L, 1.1], [L + side * 0.45, 1.1], [L + side * 0.45, -0.2]];
        const q = pts[Math.round(f * 3)];
        return { lat: q[0], dy: q[1], u: f };
      }, { vScale: 6 });
      const m = new THREE.Mesh(g, wallMat); m.castShadow = true; m.receiveShadow = true; root.add(m);
      const fg = strip(track, 0, N, 1, (i, f) => ({ lat: face(i) + side * 0.2, dy: 1.1 + f * 3.2, u: f * 3.2 / 1.2 }), { vScale: 1.2 });
      root.add(new THREE.Mesh(fg, fenceMat));
    } else {
      // armco: two steel rails + posts
      for (const hgt of [0.45, 0.75]) {
        const g = strip(track, 0, N, 1, (i, f) => ({ lat: latAt(i), dy: hgt - 0.15 + f * 0.3, u: f }), { vScale: 4 });
        const m = new THREE.Mesh(g, armco); m.castShadow = true; m.receiveShadow = true;
        m.material.side = THREE.DoubleSide; root.add(m);
      }
      const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 1.0, 0.12), armco, Math.ceil(N / 2));
      const M = new THREE.Matrix4();
      let n = 0;
      for (let i = 0; i < N; i += 2) {
        const L = latAt(i) + side * 0.15;
        M.makeTranslation(track.px[i] + track.nx[i] * L, track.py[i] + 0.4, track.pz[i] + track.nz[i] * L);
        posts.setMatrixAt(n++, M);
      }
      posts.count = n; posts.castShadow = hi; root.add(posts);
      // tyre walls ahead of the armco in gravel traps
      const tyreGeo = new THREE.CylinderGeometry(0.33, 0.33, 0.26, 12);
      const tyreMat = new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: 0.9 });
      const bandMat = new THREE.MeshStandardMaterial({ color: 0xf2f2f0, roughness: 0.6 });
      const cnt = N * 3;
      const tyres = new THREE.InstancedMesh(tyreGeo, tyreMat, cnt);
      let t = 0;
      for (let i = 0; i < N; i++) {
        if (runArr[i] !== SURF.GRAVEL || i % 1) continue;
        for (let row = 0; row < 3 && t < cnt; row++) {
          const L = face(i) + side * 0.34;
          M.makeTranslation(track.px[i] + track.nx[i] * L, track.py[i] + 0.13 + row * 0.26, track.pz[i] + track.nz[i] * L);
          tyres.setMatrixAt(t++, M);
        }
      }
      tyres.count = t; tyres.castShadow = hi; tyres.receiveShadow = true; root.add(tyres);
      // white band (conveyor belt facing) on top
      const belt = strip(track, 0, N, 1, (i, f) => ({ lat: face(i) + side * 0.015, dy: runArr[i] === SURF.GRAVEL ? 0.05 + f * 0.75 : 0.0 + f * 0.001, u: f }), { vScale: 4 });
      const bm = new THREE.Mesh(belt, bandMat); bm.material.side = THREE.DoubleSide; root.add(bm);
    }
    // advertising boards along the straights
    const adGeo = new THREE.PlaneGeometry(7.6, 0.95);
    for (const st of track.straights || []) {
      for (let s = st.from + 30; s < st.from + st.len - 30; s += 9) {
        const i = track.wrap(Math.round(track.wrapS(s) / track.ds));
        if (side < 0 && track.pitWall[i]) continue;
        const k = Math.floor(s / 9) % T.BRANDS.length;
        const m = new THREE.Mesh(adGeo, new THREE.MeshStandardMaterial({ map: T.adBoard(k), roughness: 0.55, emissive: 0xffffff, emissiveMap: T.adBoard(k), emissiveIntensity: 0.06 }));
        const L = face(i) + side * 0.03;
        place(m, track, s, L, theme === 'city' ? 0.55 : 0.6, side > 0 ? -Math.PI / 2 : Math.PI / 2);
        root.add(m);
      }
    }
  }
}

function buildGantry(root, track) {
  const hw = track.halfW;
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0x2a2f36, metalness: 0.7, roughness: 0.4 });
  const span = track.width + 6;
  for (const x of [span / 2, -span / 2]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.6, 8, 0.6), steel); p.position.set(x, 4, 0); p.castShadow = true; g.add(p);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(span, 1.4, 0.8), steel); beam.position.set(0, 7.6, 0); beam.castShadow = true; g.add(beam);
  const ad = new THREE.Mesh(new THREE.PlaneGeometry(span - 1, 1.1), new THREE.MeshStandardMaterial({ map: T.adBoard(4), roughness: 0.5 }));
  ad.position.set(0, 7.6, -0.42); ad.rotation.y = Math.PI; g.add(ad);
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

function buildGrandstands(root, track) {
  const crowd = T.crowdTexture();
  const seat = new THREE.MeshStandardMaterial({ map: crowd, roughness: 0.9 });
  const struct = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.4, roughness: 0.6 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xd3d5d8, roughness: 0.5, metalness: 0.2 });
  for (const s of [-130, -45, 40, 125]) {
    const i = track.wrap(Math.round(track.wrapS(s) / track.ds));
    const lat = track.barL[i] + 5;
    const g = new THREE.Group();
    const len = 70, rows = 10;
    for (let r = 0; r < rows; r++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, len), seat);
      step.position.set(r * 1.2 + 0.7, 0.35 + r * 0.7, 0);
      step.castShadow = true; step.receiveShadow = true;
      g.add(step);
    }
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.4, rows * 0.7 + 4, len), struct);
    back.position.set(rows * 1.2 + 1, (rows * 0.7 + 4) / 2, 0); back.castShadow = true; g.add(back);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(rows * 1.2 + 4, 0.25, len + 2), roofMat);
    roof.position.set(rows * 1.2 / 2, rows * 0.7 + 4, 0); roof.rotation.z = -0.08; roof.castShadow = true; g.add(roof);
    for (const z of [-len / 2, 0, len / 2]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.3, rows * 0.7 + 4, 0.3), struct); c.position.set(0.2, (rows * 0.7 + 4) / 2, z); g.add(c); }
    place(g, track, s, lat, 0, 0);
    root.add(g);
  }
}

function buildMarshals(root, track) {
  const posts = [];
  const hut = new THREE.MeshStandardMaterial({ color: 0xd2d2ce, roughness: 0.8 });
  const L = track.length;
  for (let s = 140; s < L - 60; s += 260) {
    const i = track.wrap(Math.round(s / track.ds));
    const side = track.curv[i] > 0 ? -1 : 1; // outside of the bend
    const bar = side > 0 ? track.barL[i] : track.barR[i];
    const g = new THREE.Group();
    const h = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 1.6), hut); h.position.y = 1.1; h.castShadow = true; g.add(h);
    const mat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0x00ff66, emissiveIntensity: 0.0, roughness: 0.4 });
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.7), mat);
    panel.position.set(-side * 0.81, 1.6, 0); panel.rotation.y = -side * Math.PI / 2; g.add(panel);
    place(g, track, s, side * (bar + 2.2), 0, 0);
    root.add(g);
    posts.push({ s, mat });
  }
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
      const g = new THREE.Group();
      const board = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.1), new THREE.MeshStandardMaterial({ map: T.boardNumber(String(d)), roughness: 0.6 }));
      board.position.y = 1.25; board.rotation.y = Math.PI; g.add(board);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), legMat); leg.position.y = 0.35; g.add(leg);
      place(g, track, s, side * Math.min(bar - 0.6, track.halfW + 4), 0, 0);
      root.add(g);
    }
  }
}

function buildTrees(root, track, heightFn, forest, quality) {
  const count = quality === 'ultra' ? (forest ? 4200 : 1600) : quality === 'high' ? (forest ? 2800 : 1100) : (forest ? 1300 : 500);
  const b = track.bounds;
  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.26, 1, 6); trunkGeo.translate(0, 0.5, 0);
  const crownGeo = forest ? new THREE.ConeGeometry(1, 1, 9, 3) : new THREE.IcosahedronGeometry(1, 1);
  if (forest) crownGeo.translate(0, 0.5, 0);
  // break up the crown silhouette
  const cp = crownGeo.getAttribute('position');
  for (let i = 0; i < cp.count; i++) { const k = 1 + Math.sin(i * 12.9898) * 0.12; cp.setXYZ(i, cp.getX(i) * k, cp.getY(i), cp.getZ(i) * k); }
  crownGeo.computeVertexNormals();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 0.95 });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: false });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const crowns = new THREE.InstancedMesh(crownGeo, crownMat, count);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), C = new THREE.Color();
  let n = 0, tries = 0;
  let seed = 1234;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const span = b.size + 900;
  while (n < count && tries < count * 8) {
    tries++;
    const x = b.cx + (rnd() - 0.5) * span, z = b.cz + (rnd() - 0.5) * span;
    const g = track.globalNearest(x, z, 2);
    const minD = track.halfW + Math.max(track.barL[g.i] || 20, track.barR[g.i] || 20) + 6;
    if (g.d < minD) continue;
    if (g.d < minD + 40 && rnd() < 0.3) continue;
    const y = heightFn(x, z);
    if (y < 0.3 && x < b.minX) continue; // beach / sea
    const h = forest ? 9 + rnd() * 12 : 5 + rnd() * 6;
    const r = forest ? h * (0.2 + rnd() * 0.07) : 2 + rnd() * 1.6;
    Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28);
    P.set(x, y - 0.2, z); S.set(1, forest ? h * 0.35 : h * 0.45, 1);
    M.compose(P, Q, S); trunks.setMatrixAt(n, M);
    if (forest) { P.set(x, y + h * 0.2, z); S.set(r, h * 0.85, r); }
    else { P.set(x, y + h * 0.45 + r * 0.5, z); S.set(r, r * 0.85, r); }
    M.compose(P, Q, S); crowns.setMatrixAt(n, M);
    C.setHSL(forest ? 0.3 + rnd() * 0.05 : 0.25 + rnd() * 0.07, forest ? 0.35 + rnd() * 0.2 : 0.38 + rnd() * 0.2, forest ? 0.12 + rnd() * 0.06 : 0.13 + rnd() * 0.07);
    crowns.setColorAt(n, C);
    n++;
  }
  trunks.count = crowns.count = n;
  trunks.castShadow = crowns.castShadow = quality !== 'low';
  crowns.receiveShadow = true;
  root.add(trunks, crowns);
}

function buildCity(root, track, heightFn, hi, night) {
  const b = track.bounds;
  const geo = new THREE.BoxGeometry(1, 1, 1); geo.translate(0, 0.5, 0);
  const mats = [0, 1, 2].map((k) => {
    const w = T.windows(k + 3);
    return new THREE.MeshStandardMaterial({ map: w, emissiveMap: w, emissive: 0xffffff, emissiveIntensity: night ? 1.3 : 0.15, roughness: 0.6, metalness: 0.2 });
  });
  const count = hi ? 420 : 220;
  const meshes = mats.map((m) => new THREE.InstancedMesh(geo, m, count));
  const counts = [0, 0, 0];
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
  let seed = 99;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let gx = b.minX - 500; gx < b.maxX + 500; gx += 46) {
    for (let gz = b.minZ - 400; gz < b.maxZ + 500; gz += 46) {
      if (gz < b.minZ - 110) continue; // waterfront
      const x = gx + (rnd() - 0.5) * 12, z = gz + (rnd() - 0.5) * 12;
      const g = track.globalNearest(x, z, 2);
      const minD = track.halfW + Math.max(track.barL[g.i], track.barR[g.i]) + 22;
      if (g.d < minD) continue;
      const k = Math.floor(rnd() * 3);
      if (counts[k] >= count) continue;
      const far = Math.min(1, g.d / 300);
      const h = 10 + rnd() * (20 + far * 70);
      const wd = 18 + rnd() * 16, dp = 18 + rnd() * 16;
      Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0);
      P.set(x, heightFn(x, z) - 0.5, z); S.set(wd, h, dp);
      M.compose(P, Q, S);
      meshes[k].setMatrixAt(counts[k]++, M);
    }
  }
  meshes.forEach((m, k) => { m.count = counts[k]; m.castShadow = true; m.receiveShadow = true; root.add(m); });
  // cranes on the waterfront
  const crane = new THREE.MeshStandardMaterial({ color: 0xd94a2a, metalness: 0.5, roughness: 0.5 });
  for (let x = b.minX; x < b.maxX; x += 160) {
    const g = new THREE.Group();
    for (const dx of [-5, 5]) for (const dz of [-4, 4]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.8, 30, 0.8), crane); l.position.set(dx, 15, dz); g.add(l); }
    const boom = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 60), crane); boom.position.set(0, 31, -14); g.add(boom);
    g.position.set(x, -0.5, b.minZ - 125);
    root.add(g);
  }
}

function buildLamps(root, track, night) {
  const lamps = [];
  const pole = new THREE.MeshStandardMaterial({ color: 0x3a3f46, metalness: 0.7, roughness: 0.4 });
  const head = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe2b0, emissiveIntensity: night ? 6 : 0.3 });
  const pool = new THREE.MeshBasicMaterial({ map: T.radial('rgba(255,214,150,0.55)', 'rgba(255,214,150,0)', 128), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 });
  const poleGeo = new THREE.CylinderGeometry(0.1, 0.14, 9, 8); poleGeo.translate(0, 4.5, 0);
  const armGeo = new THREE.BoxGeometry(2.6, 0.12, 0.12);
  const headGeo = new THREE.BoxGeometry(0.9, 0.12, 0.4);
  const poolGeo = new THREE.PlaneGeometry(16, 16); poolGeo.rotateX(-Math.PI / 2);
  const L = track.length;
  let k = 0;
  for (let s = 0; s < L; s += 42) {
    const side = k++ % 2 ? 1 : -1;
    const i = track.wrap(Math.round(s / track.ds));
    const bar = side > 0 ? track.barL[i] : track.barR[i];
    const lat = side * (Math.min(bar, track.halfW + 12) + 0.8);
    const g = new THREE.Group();
    g.add(new THREE.Mesh(poleGeo, pole));
    const arm = new THREE.Mesh(armGeo, pole); arm.position.set(-side * 1.2, 9, 0); g.add(arm);
    const h = new THREE.Mesh(headGeo, head); h.position.set(-side * 2.4, 8.9, 0); g.add(h);
    place(g, track, s, lat, 0, 0);
    root.add(g);
    const lp = track.pointAt(s, lat - side * 3.5);
    if (night) {
      const p = new THREE.Mesh(poolGeo, pool); p.position.set(lp.x, lp.y + 0.03, lp.z); p.renderOrder = 2; root.add(p);
    }
    lamps.push(new THREE.Vector3(lp.x, lp.y + 8.5, lp.z));
  }
  return lamps;
}

function buildRidges(root, track, forest) {
  const b = track.bounds;
  const mat = new THREE.MeshStandardMaterial({ color: forest ? 0x2f4434 : 0x5a6a5c, roughness: 1, flatShading: true });
  const R = b.size / 2 + 1300;
  const seg = 96;
  const pos = [];
  for (let k = 0; k < seg; k++) {
    const a0 = (k / seg) * Math.PI * 2, a1 = ((k + 1) / seg) * Math.PI * 2;
    const h0 = 60 + Math.sin(a0 * 5) * 40 + Math.sin(a0 * 13 + 1) * 25 + (forest ? 80 : 0);
    const h1 = 60 + Math.sin(a1 * 5) * 40 + Math.sin(a1 * 13 + 1) * 25 + (forest ? 80 : 0);
    const p0 = [b.cx + Math.cos(a0) * R, -20, b.cz + Math.sin(a0) * R], p1 = [b.cx + Math.cos(a1) * R, -20, b.cz + Math.sin(a1) * R];
    const q0 = [b.cx + Math.cos(a0) * (R + 300), h0, b.cz + Math.sin(a0) * (R + 300)], q1 = [b.cx + Math.cos(a1) * (R + 300), h1, b.cz + Math.sin(a1) * (R + 300)];
    pos.push(...p0, ...q0, ...p1, ...p1, ...q0, ...q1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat);
  m.material.side = THREE.DoubleSide;
  root.add(m);
}
