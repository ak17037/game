// Procedural street scenery around the circuit.
//
//   layout.js     plans streets, plots and furniture along the real track (once)
//   expand.js     turns a chunk's plan into instance data (when it comes near)
//   chunks.js     loads and unloads chunks around the camera
//   batches.js    one InstancedMesh per prototype and level of detail
//   this file     picks what is visible, at which detail, and refills the batches
//
// It is scenery only: collisions still come from the track's own barrier lines,
// and nothing here is read by the physics.
import * as THREE from 'three';
import { sceneryBudget, KINDS, CHUNK, GRASS_CHUNK, EXPAND_BUDGET_MS } from './config.js';
import { buildCityAtlas, buildStreetTexture } from './cityAtlas.js';
import { buildFoliageAtlas, bakeImpostors } from './foliageAtlas.js';
import { buildingPrototypes, farShapes } from './buildings.js';
import { treePrototypes, plantPrototypes, impostorGeometry, groveGeometry, shadowTreeGeometry } from './vegetation.js';
import { streetPrototypes } from './street.js';
import { sceneryMaterials } from './materials.js';
import { Layout } from './layout.js';
import { Expander } from './expand.js';
import { TileLayer } from './chunks.js';
import { Batch } from './batches.js';
import { naturePrototypes } from './nature.js';
import { buildLampMap } from '../surface/lampMap.js';
import { buildRoads } from './roads.js';
import { buildDistant } from './distant.js';

export { GroundGrid } from './ground.js';

const FOV_REF = Math.tan(THREE.MathUtils.degToRad(31)); // LOD distances are tuned for a 62 degree view

export class Scenery {
  static async create(opts) { const s = new Scenery(opts); await s.build(opts.pause || (() => Promise.resolve())); return s; }

  constructor(o) {
    this.o = o; this.budget = sceneryBudget(o.quality, o.settings); this.reduction = 1;
    this.group = new THREE.Group(); this.group.name = 'scenery'; o.scene.add(this.group);
    this.batches = []; this.stats = { chunks: 0, visibleChunks: 0, loaded: 0, drawn: 0, batches: 0, triangles: 0, refillMs: 0 };
    this.frustum = new THREE.Frustum(); this.pv = new THREE.Matrix4(); this.view = new THREE.PerspectiveCamera();
    this.planes = new Float64Array(16);
    this.last = { x: 1e9, y: 0, z: 1e9, fx: 0, fy: 0, fz: 0, fov: 0, sx: 1e9, sz: 1e9 };
    this.dir = new THREE.Vector3(); this.vel = new THREE.Vector3(); this.time = 0; this.dirty = true;
  }

  async build(pause) {
    const { theme, night, wet, renderer, track, ground } = this.o, B = this.budget;
    this.city = buildCityAtlas(B.atlas, night); await pause('scenery: building textures');
    this.foliage = buildFoliageAtlas(); await pause('scenery: foliage textures');
    const mat = this.mat = sceneryMaterials({ renderer, city: this.city, foliage: this.foliage, night, wet, sway: B.sway, steps: this.o.relief ?? 1, wind: this.o.wind ?? 0.5 });
    const trees = treePrototypes(theme);
    bakeImpostors(renderer, this.foliage, trees.map((t) => ({ geometry: t.lods[0], width: t.w, height: t.h }))); await pause('scenery: tree pictures');
    const protos = this.protos = [...buildingPrototypes(theme), ...trees, ...plantPrototypes(theme), ...naturePrototypes(theme), ...streetPrototypes(theme)];
    await pause('scenery: prototypes');

    // ---- batches: two detail levels each, plus shapes shared at long range
    const far = this.far = farShapes(), batch = (geo, m, name, opt = {}) => { const b = new Batch(geo, m, { name, ...opt }); b.mesh.receiveShadow = opt.receive !== false; this.group.add(b.mesh); this.batches.push(b); return b; };
    // casters and the surroundings seen in reflections are kept apart from what the
    // camera draws: they are hidden except while a shadow or reflection is rendered
    const extra = (geo, m, name, opt) => { const b = batch(geo, m, name, opt); this.batches.pop(); b.mesh.castShadow = true; b.mesh.receiveShadow = false; b.hidden = true; if (m === mat.leafy) b.mesh.customDepthMaterial = mat.leafyDepth; return b; };
    const farB = {}; for (const k in far) farB[k] = batch(far[k], mat.solid, `far-${k}`, { receive: false });
    this.impostors = batch(impostorGeometry(), mat.leafy, 'far-tree', { cells: true, cap: 512, receive: false });
    this.groves = batch(groveGeometry(), mat.leafy, 'far-grove', { cells: true, cap: 256, receive: false });
    this.slots = protos.map((p) => {
      const foliageMat = p.leafy !== undefined, m = foliageMat ? mat.leafy : mat.solid, cells = ['sign', 'billboard', 'building'].includes(p.kind);
      const mk = (g, l) => batch(g, m, `${p.id}-${l}`, { cells, cap: 16, receive: p.kind !== 'grass' && p.kind !== 'litter' || B.quality !== 'medium' });
      return { p, near: mk(p.lods[0], 0), mid: mk(p.lods[1], 1), far: p.far && farB[p.far.shape] ? farB[p.far.shape] : null, m, cells };
    });
    this.groveId = protos.length;

    // ---- casters. Near the car things cast with their real, simplified shape
    // (leaves included); far away trees and houses are plain blocks and balls
    const S = this.shadows = this.o.shadows?.castShadow ? this.o.shadows : null;
    this.near = protos.map(() => null); this.extra = extra;
    this.standIn = {}; for (const k in far) this.standIn[k] = extra(far[k], mat.solid, `cast-${k}`, { cap: 32 });
    this.standIn.tree = extra(shadowTreeGeometry(false), mat.solid, 'cast-tree', { cap: 64 }); this.standIn.cone = extra(shadowTreeGeometry(true), mat.solid, 'cast-conifer', { cap: 64 });
    this.roundTrees = extra(impostorGeometry(), mat.leafy, 'around-tree', { cells: true, cap: 64 }); this.roundTrees.mesh.castShadow = false;
    this.casters = { near: [], far: Object.values(this.standIn) };
    if (S) S.onCascade = (i) => { for (const b of this.casters.near) b.mesh.visible = (i === 0 || i === 1) && b.n > 0; for (const b of this.casters.far) b.mesh.visible = i === 2 && b.n > 0; };
    this.c1 = { x: 0, y: 0 }; this.c2 = { x: 0, y: 0 };
    this.compileTables();
    await pause('scenery: batches');

    // ---- the town plan, streets and horizon
    this.layout = new Layout({ track, ground, theme, protos, waterY: this.o.waterY ?? -1e9, lamps: this.o.lamps, water: this.o.water }); await pause('scenery: layout');
    this.street = buildStreetTexture(); this.roads = buildRoads(this.layout, this.street, { renderer, wet, night }); this.group.add(this.roads); await pause('scenery: streets');
    if (night) {
      const b = track.bounds, lights = this.layout.lights();
      for (const l of this.o.lamps || []) lights.push({ x: l.x, z: l.z, r: 27, c: [3.1, 2.4, 1.6] });
      this.lampMap = buildLampMap(renderer, lights, { cx: b.cx, cz: b.cz, size: b.size + 900 }, B.quality === 'low' ? 512 : 1024); this.lampCount = lights.length;
    }
    this.distant = buildDistant({ track, theme, ground, solid: mat.solid, farShapes: far, night }); this.group.add(this.distant.group);

    // ---- streaming
    const land = this.layout.land, ex = this.expander = new Expander(this.layout, B, this.groveId), gy = (x, z) => ground.height(x, z);
    this.tiles = new TileLayer({ size: CHUNK, radius: B.distance, fill: (x, z, out) => ex.chunk(x, z, out), groundY: gy, inside: (x, z) => land.inside(x, z, -CHUNK / 2) });
    this.lawn = new TileLayer({ size: GRASS_CHUNK, radius: B.grass, fill: (x, z, out) => ex.grass(x, z, out, B.density), groundY: gy, inside: (x, z) => land.inside(x, z) });
    this.lawnReach = B.grass;
  }

  // Everything around the starting position is generated behind the loading screen.
  async prime(camera, focus, pause = () => Promise.resolve()) {
    camera.updateMatrixWorld();
    const { x, z } = camera.position;
    while (this.tiles.pending || this.tiles.cx !== Math.floor(x / CHUNK)) { this.tiles.update(x, z, 6); await pause(); }
    this.lawn.update(x, z, 50);
    this.dirty = true; this.update(camera, focus, 0);
  }

  // per-prototype squared LOD and draw distances for the inner loop
  compileTables() {
    const B = this.budget, q = this.reduction, n = this.protos.length, T = this.table = { near: new Float64Array(n), mid: new Float64Array(n), far: new Float64Array(n), cast: new Uint8Array(n), kind: [] };
    this.protos.forEach((p, i) => {
      const k = KINDS[p.kind] || KINDS.prop, big = p.kind === 'building' || p.kind === 'tree' ? Math.max(p.w, p.h * 0.8) * 0.9 : 0;
      T.near[i] = (B.lod0 * q * k.lod + big) ** 2; T.mid[i] = (B.lod1 * q * k.lod + big) ** 2;
      let far = p.kind === 'grass' ? B.grass : p.kind === 'litter' ? B.grass * 0.7 : Math.max(Math.min(k.min, B.distance), B.distance * k.far) * (k.far >= 0.9 ? 1 : q);
      if (p.h > 45) far *= 1.6; // towers stay on the skyline
      T.far[i] = far * far; T.kind[i] = p.kind;
      // 1: near and far, 2: near only, 0: never
      T.cast[i] = p.kind === 'building' || p.kind === 'tree' ? 1 : ['cable', 'slab', 'grass', 'litter'].includes(p.kind) ? 0 : 2;
    });
    T.grove = (B.distance * 1.15) ** 2;
  }

  // Used by the frame-rate guard: shorten the detail ranges (0.4 - 1).
  reduce(f) { this.reduction = f; this.lawnReach = this.budget.grass * (f < 0.7 ? 0 : f); this.compileTables(); this.tiles.setRadius(this.budget.distance * Math.max(0.7, f)); this.lawn.setRadius(this.lawnReach); this.tiles.cx = this.lawn.cx = NaN; this.dirty = true; }

  update(camera, focus, dt) {
    const c = camera.position, L = this.last;
    this.time += dt; this.mat.uniforms.uWind.value.w = this.time % 3600;
    if (dt > 0) { this.vel.set((focus.x - L.sx) / dt, 0, (focus.z - L.sz) / dt); if (this.vel.lengthSq() > 14400) this.vel.set(0, 0, 0); }
    L.sx = focus.x; L.sz = focus.z;
    // load a little ahead of the car, so the horizon is ready before it is reached
    const ax = c.x + this.vel.x * 1.2, az = c.z + this.vel.z * 1.2;
    if (this.tiles.update(ax, az, EXPAND_BUDGET_MS)) this.dirty = true;
    if (this.lawnReach && this.lawn.update(c.x, c.z, 0.6)) this.dirty = true;
    camera.updateMatrixWorld(); camera.getWorldDirection(this.dir);
    const moved = (c.x - L.x) ** 2 + (c.y - L.y) ** 2 + (c.z - L.z) ** 2, turn = this.dir.x * L.fx + this.dir.y * L.fy + this.dir.z * L.fz;
    // refill only when the view has changed enough to matter
    if (!this.dirty && moved < 9 && turn > 0.9992 && Math.abs(camera.fov - L.fov) < 1.5) return;
    this.dirty = false; L.x = c.x; L.y = c.y; L.z = c.z; L.fx = this.dir.x; L.fy = this.dir.y; L.fz = this.dir.z; L.fov = camera.fov;
    this.refill(camera, focus);
  }

  refill(camera, focus) {
    const t0 = performance.now(), S = this.stats, V = this.view;
    // a slightly wider view than the camera's, so nothing is missing before the next refill
    V.fov = Math.min(150, camera.fov + 7); V.aspect = camera.aspect * 1.06; V.near = camera.near; V.far = camera.far; V.updateProjectionMatrix();
    this.pv.multiplyMatrices(V.projectionMatrix, camera.matrixWorldInverse.copy(camera.matrixWorld).invert());
    this.frustum.setFromProjectionMatrix(this.pv);
    const P = this.planes; for (let k = 0; k < 4; k++) { const p = this.frustum.planes[k]; P[k * 4] = p.normal.x; P[k * 4 + 1] = p.normal.y; P[k * 4 + 2] = p.normal.z; P[k * 4 + 3] = p.constant + 4; }
    for (const b of this.batches) b.begin();
    const zoom = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / FOV_REF, z2 = Math.min(1, zoom * zoom);
    S.visibleChunks = this.collect(this.tiles, camera.position, z2);
    if (this.lawnReach) this.collect(this.lawn, camera.position, 1);
    this.surround(camera, focus);
    let drawn = 0, tris = 0, used = 0;
    for (const b of this.batches) { b.end(); if (b.n) { drawn += b.n; tris += b.n * b.tris; used++; } }
    // streets are plain meshes: three.js culls them by view, this hides far ones
    const far = this.budget.distance; for (const m of this.roads.children) { const s = m.geometry.boundingSphere, d = Math.hypot(s.center.x - camera.position.x, s.center.z - camera.position.z) - s.radius; m.visible = d < far; }
    S.chunks = this.tiles.active.length; S.loaded = this.tiles.instances + this.lawn.instances; S.drawn = drawn; S.triangles = tris; S.batches = used; S.refillMs += (performance.now() - t0 - S.refillMs) * 0.1;
  }

  collect(layer, cam, zoom2) {
    const P = this.planes, T = this.table, slots = this.slots, grove = this.groveId, cx = cam.x, cy = cam.y, cz = cam.z; let seen = 0;
    const R = layer.half + 14;
    for (const t of layer.active) {
      const b = t.buf; if (!b.n) continue;
      // whole-chunk test against the four side planes
      let vis = true, whole = true;
      for (let k = 0; k < 16; k += 4) { const d = P[k] * t.x + P[k + 1] * (t.y + 12) + P[k + 2] * t.z + P[k + 3]; if (d < -R - 30) { vis = false; break; } if (d < R + 30) whole = false; }
      if (!vis) continue; seen++;
      const m = b.m, id = b.p, rad = b.r;
      for (let i = 0; i < b.n; i++) {
        const o = i * 12, x = m[o + 9], y = m[o + 10], z = m[o + 11], p = id[i];
        const dx = x - cx, dy = y - cy, dz = z - cz, d2 = dx * dx + dz * dz + dy * dy;
        const far = p === grove ? T.grove : T.far[p]; if (d2 > far) continue;
        if (!whole) { const r = rad[i]; if (P[0] * x + P[1] * y + P[2] * z + P[3] < -r || P[4] * x + P[5] * y + P[6] * z + P[7] < -r || P[8] * x + P[9] * y + P[10] * z + P[11] < -r || P[12] * x + P[13] * y + P[14] * z + P[15] < -r) continue; }
        // things rise out of the ground over the last stretch instead of popping up
        let grow = 1; const edge = far * 0.8; if (d2 > edge) { grow = 1 - (d2 - edge) / (far - edge); grow = 0.02 + 0.98 * grow; }
        if (p === grove) { cell(this.groves, this.groves.push(b, i, 1, grow, 1), b, i); continue; }
        const s = slots[p], pr = s.p, e = d2 * zoom2;
        if (e < T.near[p]) { const q = s.near.push(b, i, 1, grow, 1); if (s.near.cells) cell(s.near, q, b, i); }
        else if (e < T.mid[p] || (!s.far && pr.kind !== 'tree')) { const q = s.mid.push(b, i, 1, grow, 1); if (s.mid.cells) cell(s.mid, q, b, i); }
        else if (pr.kind === 'tree') { const I = this.impostors, q = I.push(b, i, pr.w, pr.h * grow, pr.w); I.uv[q * 2] = pr.cell[0]; I.uv[q * 2 + 1] = pr.cell[1]; }
        else s.far.push(b, i, pr.far.w, pr.far.h * grow, pr.far.d);
      }
    }
    return seen;
  }

  // Everything around the car, whichever way the camera looks: shadow casters by
  // where they stand in the sun's view, and the same things for reflections.
  surround(camera, focus) {
    const S = this.shadows, T = this.table, slots = this.slots, grove = this.groveId, near = this.casters.near, si = this.standIn, all = this.o.reflective;
    if (!S && !all) return;
    for (const b of near) b.begin(); for (const k in si) si[k].begin(); this.roundTrees.begin();
    const R0 = 78, RT = 210, m = 9; let e1 = R0, e2 = 0, a = null, b2 = null, c1 = this.c1, c2 = this.c2;
    if (S) { a = S.ax; b2 = S.ay; e1 = S.views[1].ext + m; e2 = S.views[2].ext + m; S.centre(1, camera, c1); S.centre(2, camera, c2); }
    const reach = Math.max(S ? e2 * 1.6 : 0, RT) + 140, fx = focus.x, fz = focus.z;
    for (const t of this.tiles.active) {
      const b = t.buf; if (!b.n || Math.abs(t.x - fx) > reach || Math.abs(t.z - fz) > reach) continue;
      let nearChunk = true;
      if (S) { // whole chunk against the big map first
        const r = 100, u = t.x * a.x + t.y * a.y + t.z * a.z, v = t.x * b2.x + t.y * b2.y + t.z * b2.z;
        nearChunk = Math.abs(u - c1.x) < e1 + r && Math.abs(v - c1.y) < e1 + r;
        if (!nearChunk && !(Math.abs(u - c2.x) < e2 + r && Math.abs(v - c2.y) < e2 + r) && Math.hypot(t.x - fx, t.z - fz) > RT + 70) continue;
      }
      const q = b.m, id = b.p, rad = b.r;
      for (let i = 0; i < b.n; i++) {
        const p = id[i]; if (p === grove || !T.cast[p]) continue;
        const o = i * 12, x = q[o + 9], y = q[o + 10], z = q[o + 11], r = rad[i], d2 = (x - fx) ** 2 + (z - fz) ** 2, s = slots[p], pr = s.p;
        let close = d2 < R0 * R0, wide = false;
        if (S) { const u = x * a.x + y * a.y + z * a.z, v = x * b2.x + y * b2.y + z * b2.z; if (nearChunk && Math.abs(u - c1.x) < e1 + r && Math.abs(v - c1.y) < e1 + r) close = true; wide = T.cast[p] === 1 && Math.abs(u - c2.x) < e2 + r && Math.abs(v - c2.y) < e2 + r; }
        if (close) {
          let n = this.near[p]; if (!n) { n = this.near[p] = this.extra(pr.lods[1], s.m, `cast-${pr.id}`, { cells: s.cells, cap: 16 }); near.push(n); n.big = pr.kind === 'building' || pr.kind === 'tree' || pr.kind === 'billboard' || pr.kind === 'lamp'; n.begin(); }
          const k = n.push(b, i, 1, 1, 1); if (n.cells) cell(n, k, b, i);
        }
        if (pr.kind === 'tree') {
          if (wide) si[pr.tags.includes('conifer') || pr.id === 'cypress' ? 'cone' : 'tree'].push(b, i, pr.w, pr.h, pr.w);
          if (!close && all && d2 < RT * RT) { const I = this.roundTrees, k = I.push(b, i, pr.w, pr.h, pr.w); I.uv[k * 2] = pr.cell[0]; I.uv[k * 2 + 1] = pr.cell[1]; }
        } else if (pr.kind === 'building' && pr.far && si[pr.far.shape] && (wide || (all && !close && d2 < RT * RT))) si[pr.far.shape].push(b, i, pr.far.w, pr.far.h, pr.far.d);
      }
    }
    for (const b of near) { b.end(); b.mesh.visible = false; } for (const k in si) { si[k].end(); si[k].mesh.visible = false; } this.roundTrees.end(); this.roundTrees.mesh.visible = false;
  }

  // Swap what the camera sees for what stands all around (reflections, mirrors).
  // whole: with fences, signs and parked cars; the small reflection probe goes without
  around(on, whole = true) {
    for (const b of this.batches) b.mesh.visible = !on && b.n > 0;
    for (const b of this.casters.near) b.mesh.visible = on && b.n > 0 && (whole || b.big);
    for (const k in this.standIn) if (k !== 'tree' && k !== 'cone') this.standIn[k].mesh.visible = on && this.standIn[k].n > 0;
    this.roundTrees.mesh.visible = on && this.roundTrees.n > 0;
  }

  // free every GPU resource (leaving the race)
  dispose() {
    this.tiles.clear(); this.lawn.clear();
    for (const b of [...this.batches, ...this.distant.batches, ...this.casters.near, ...Object.values(this.standIn), this.roundTrees]) b.dispose();
    this.lampMap?.dispose();
    for (const p of this.protos) p.lods.forEach((g) => g.dispose()); for (const k in this.far) this.far[k].dispose();
    this.group.traverse((o) => { if (o.isMesh && !o.isInstancedMesh) { o.geometry.dispose(); o.material.dispose(); } });
    this.mat.dispose(); this.city.map.dispose(); this.city.glow?.dispose(); this.foliage.dispose(); this.street.dispose();
    this.group.removeFromParent();
  }
}

// carry a chunk instance's picture offset into a batch
function cell(batch, q, b, i) { batch.uv[q * 2] = b.u[i * 2]; batch.uv[q * 2 + 1] = b.u[i * 2 + 1]; }
