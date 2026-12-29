// Procedural street scenery around the circuit.
//
//   layout.js     plans streets, plots and furniture along the real track (once)
//   expand.js     turns a chunk's plan into instance data (when it comes near)
//   chunks.js     loads and unloads chunks around the camera
//   batches.js    one InstancedMesh per prototype and level of detail
//   horizon.js    occlusion: what the skyline around the camera hides
//   impostors.js  pictures of buildings and vehicles for the distance
//   bakedLight.js ambient light baked in Blender for buildings and furniture
//   this file     picks what is visible, at which detail, and refills the batches
//
// It is scenery only: collisions still come from the track's own barrier lines,
// and nothing here is read by the physics.
import * as THREE from 'three';
import { sceneryBudget, KINDS, CHUNK, GRASS_CHUNK, EXPAND_BUDGET_MS } from './config.js';
import { buildCityAtlas, buildStreetTexture } from './cityAtlas.js';
import { buildFoliageAtlas, bakeImpostors } from './foliageAtlas.js';
import { buildingPrototypes, farShapes } from './buildings.js';
import { treeKit, treePrototypes, plantPrototypes, impostorGeometry, groveGeometry, shadowTreeGeometry } from './vegetation.js';
import { streetPrototypes } from './street.js';
import { loadTrees } from './trees.js';
import { loadSkyline } from './skyline.js';
import { loadCars, parkCars, parkedMaterial } from '../trafficSkin.js';
import { loadTrimKit, applyTrimKit, trimMaterials } from './trimKit.js';
import { weakChip } from '../gpu.js';
import { load as saved } from '../../core/store.js';
import { sceneryMaterials } from './materials.js';
import { Layout } from './layout.js';
import { Expander } from './expand.js';
import { TileLayer } from './chunks.js';
import { Batch } from './batches.js';
import { naturePrototypes } from './nature.js';
import { scans } from '../surface/scans.js';
import { buildLampMap } from '../surface/lampMap.js';
import { PIT, pitUnits, standUnits } from '../venue.js';
import { buildRoads } from './roads.js';
import { buildDistant } from './distant.js';
import { Horizon, solidHeight } from './horizon.js';
import { Impostors } from './impostors.js';
import { InstanceBuffer } from './expand.js';
import { pack } from '../pack.js';
import { applyBake } from './bakedLight.js';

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
    this.city = buildCityAtlas(B.atlas, night, scans.level > 0 && (this.o.relief ?? 1) > 0); await pause('scenery: building textures');
    // small budgets take half the leaf sheet, and leave the full trees sooner
    await loadTrees(); const rich = this.rich = ['high', 'ultra'].includes(B.quality) && !weakChip(saved().settings.gpu); this.treeReach = rich || !treeKit.shapes ? [1, 1] : [0.2, 0.28];
    this.foliage = buildFoliageAtlas(rich ? 512 : 256); await pause('scenery: foliage textures');
    const mat = this.mat = sceneryMaterials({ renderer, city: this.city, foliage: this.foliage, night, wet, sway: B.sway, steps: this.o.relief ?? 1, wind: this.o.wind ?? 0.5, kit: this.o.kitMap });
    const [kit] = await Promise.all([loadTrimKit(renderer), loadCars(), loadSkyline()]), protos = this.protos = this.catalogue(theme), trees = protos.filter((p) => p.kind === 'tree');
    bakeImpostors(renderer, this.foliage, trees.map((t) => ({ geometry: t.lods[0], width: t.w, height: t.h }))); await pause('scenery: tree pictures');
    this.bakedShare = applyBake(protos, this.o.ao, theme); // before packing: it changes the vertex colours
    if (kit) { this.trimmed = applyTrimKit(protos, theme, kit, { live: this.liveSignals }); Object.assign(mat, trimMaterials(kit, { night, wet, rich: rich && (this.o.relief ?? 1) > 0, uniforms: mat.uniforms })); }
    if (parkCars(protos, theme, rich)) mat.parked = parkedMaterial({ night, wet });
    for (const p of protos) for (const g of p.lods) { pack(g); if (g.userData.smooth) g.setAttribute('normal', g.userData.smooth); } // (bytes show as bands on polished paint)
    await pause('scenery: prototypes');

    // ---- batches: two detail levels each, plus shapes shared at long range
    const far = this.far = farShapes(), batch = (geo, m, name, opt = {}) => { const b = new Batch(geo, m, { name, ...opt }); b.mesh.receiveShadow = opt.receive !== false; this.group.add(b.mesh); this.batches.push(b); return b; };
    // casters and the surroundings seen in reflections are kept apart from what the
    // camera draws: they are hidden except while a shadow or reflection is rendered
    const extra = (geo, m, name, opt) => { const b = batch(geo, m, name, opt); this.batches.pop(); b.mesh.castShadow = true; b.mesh.receiveShadow = false; b.hidden = true; if (m === mat.leafy) b.mesh.customDepthMaterial = mat.leafyDepth; return b; };
    const farB = {}; for (const k in far) farB[k] = batch(far[k], mat.solid, `far-${k}`, { receive: false });
    this.impostors = batch(impostorGeometry(), mat.leafy, 'far-tree', { cells: true, cap: 512, receive: false, lod: true });
    this.groves = batch(groveGeometry(), mat.leafy, 'far-grove', { cells: true, cap: 256, receive: false });
    this.slots = protos.map((p) => {
      const foliageMat = p.leafy !== undefined, m = foliageMat ? mat.leafy : p.trim ? mat.trim : p.parked ? mat.parked : p.kit ? mat.kit : mat.solid, cells = !p.kit && ['sign', 'billboard', 'building'].includes(p.kind);
      const mk = (g, l) => batch(g, m, `${p.id}-${l}`, { cells, cap: 16, lod: foliageMat, receive: p.kind !== 'grass' && p.kind !== 'litter' || B.quality !== 'medium' });
      return { p, near: mk(p.lods[0], 0), mid: mk(p.lods[1], 1), far: p.far && !p.kit && farB[p.far.shape] ? farB[p.far.shape] : null, m, cells, low: p.lods[2] ? batch(p.lods[2], m, `${p.id}-2`, { cap: 16 }) : null, fade: {} };
    });
    this.groveId = protos.length;
    // dissolving twins of solid batches, made when something first needs one
    this.fadeOf = (s, key, geo, cells) => s.fade[key] ??= batch(geo, s.p.trim && key !== 'far' ? mat.trimFade : s.p.kit ? mat.kitFade : mat.solidFade, `${s.p.id}-${key}-fade`, { cells, cap: 8, lod: true });
    // pictures for the distance
    const pictured = protos.map((p, i) => [p, i]).filter(([p]) => this.pictured(p));
    this.cards = new Impostors(renderer, pictured.map(([p]) => ({ geometry: p.lods[0], w: p.w, d: p.d, h: p.h, kit: p.trim ? kit.map : p.kit ? this.o.kitMap : null, trim: !!p.trim })), { map: this.city.map, glow: this.city.glow, night });
    this.cardOf = new Int16Array(protos.length).fill(-1); pictured.forEach(([, i], n) => { this.cardOf[i] = n; });
    this.cardBatch = new Batch(this.cards.geometry, this.cards.material, { cells: true, name: 'pictures', cap: 1024 }); this.cardBatch.mesh.receiveShadow = false; this.group.add(this.cardBatch.mesh); this.batches.push(this.cardBatch);
    await pause('scenery: pictures');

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
    await this.place(pause);
  }

  // Free Roam (render/roam/scenery.js) brings a catalogue and a plan of its own
  catalogue(theme) { return [...buildingPrototypes(theme), ...treePrototypes(theme), ...plantPrototypes(theme), ...naturePrototypes(theme), ...streetPrototypes(theme)]; }
  pictured(p) { return (p.kind === 'building' && !(p.tags || []).includes('port')) || p.kind === 'car'; }

  // the town plan, streets and horizon, and what streams them in
  async place(pause) {
    const { theme, night, wet, renderer, track, ground } = this.o, B = this.budget, protos = this.protos; this.size = CHUNK;
    this.layout = new Layout({ track, ground, theme, protos, waterY: this.o.waterY ?? -1e9, lamps: this.o.lamps, water: this.o.water, seed: this.o.seed, hill: this.o.hill, base: this.o.base }); await pause('scenery: layout');
    this.street = buildStreetTexture(); this.roads = buildRoads(this.layout, this.street, { renderer, wet, night }); this.group.add(this.roads); await pause('scenery: streets');
    if (night) {
      const b = track.bounds, lights = this.layout.lights();
      for (const l of this.o.lamps || []) lights.push({ x: l.x, z: l.z, r: 27, c: [3.1, 2.4, 1.6] });
      this.lampMap = buildLampMap(renderer, lights, { cx: b.cx, cz: b.cz, size: b.size + 900 }, B.quality === 'low' ? 512 : 1024); this.lampCount = lights.length;
    }
    const towers = protos.map((p, i) => [p, i]).filter(([p]) => (p.tags || []).some((t) => ['tower', 'office', 'apartment'].includes(t))).map(([, i]) => i);
    this.distant = buildDistant({ track, theme, ground, seed: this.o.seed, cards: { count: B.cards.skyline, towers }, night, wet, quality: B.quality, rich: this.rich, wind: this.mat.uniforms.uWind }); this.group.add(this.distant.group);

    // ---- the whole town as pictures, by chunk, for everything beyond the loaded area
    this.town = []; { const X = new Expander(this.layout, B, this.groveId);
      for (const c of this.layout.chunks.values()) { const list = c.lots.filter((l) => this.cardOf[l.p] >= 0); if (!list.length) continue; const src = new InstanceBuffer(list.length); let top = -1e9; for (const l of list) { const t = X.lotTint(l), h = protos[l.p].h * (l.tall || 1); src.push(l.p, l.x, l.y, l.z, l.yaw, 1, l.tall || 1, 1, 0, 0, t[0], t[1], t[2], 0, 0, 1); top = Math.max(top, l.y + h); } this.town.push({ key: TileLayer.key(c.cx, c.cz), x: (c.cx + 0.5) * CHUNK, z: (c.cz + 0.5) * CHUNK, top, src }); } }
    this.horizon = new Horizon(); this.occluders = this.solids();

    // ---- streaming
    const land = this.layout.land, ex = this.expander = new Expander(this.layout, B, this.groveId), gy = (x, z) => ground.height(x, z);
    this.tiles = new TileLayer({ size: CHUNK, radius: B.distance, fill: (x, z, out) => ex.chunk(x, z, out), groundY: gy, inside: (x, z) => land.inside(x, z, -CHUNK / 2) });
    this.lawn = new TileLayer({ size: GRASS_CHUNK, radius: B.grass, fill: (x, z, out) => ex.grass(x, z, out, B.density), groundY: gy, inside: (x, z) => land.inside(x, z) });
    this.lawnReach = B.grass;
    const H = protos.map((p) => p.h); this.tiles.measure = (b, y) => { let t = y; for (let i = 0; i < b.n; i++) if (b.p[i] !== this.groveId) t = Math.max(t, b.m[i * 12 + 10] + H[b.p[i]] * b.m[i * 12 + 4]); else t = Math.max(t, b.m[i * 12 + 10] + 24); return t; };
  }

  // solid blocks of the circuit itself: pit garages, stands, tunnels in the open
  solids() {
    const t = this.o.track, out = [], put = (s, lat, hw, hd, top) => { const p = t.pointAt(s, lat); out.push([p.x, p.z, hw, hd, Math.cos(p.heading), Math.sin(p.heading), p.y + top]); };
    for (const u of pitUnits(t)) put(u.s, -(t.halfW + 24.5), 7.8, PIT.unit / 2, 9);
    for (const u of standUnits(t)) put(u.s, u.lat + 13, 0.3, u.len / 2, 10.5);
    for (const n of t.tunnels) if (!['mountain', 'short'].includes(n.style)) for (let s = n.from + 8; s < n.to - 6; s += 16) { put(s, 0, n.half - 0.2, 8, n.crown + 0.9); out[out.length - 1][7] = n; }
    return out;
  }
  // A tunnel is no solid block for a camera inside it or in front of a portal: the
  // world shows at the other end.
  looksInto(n, c) {
    const t = this.o.track, q = t.project(c.x, c.z, -1, this.near0 ??= {}); if (t.tunnel[q.i] && t.tunnels[t.tunnel[q.i] - 1] === n) return true;
    for (const [s, m] of [[n.from, -1], [n.to, 1]]) { const p = t.pointAt(s), dx = c.x - p.x, dz = c.z - p.z, ahead = (dx * Math.sin(p.heading) + dz * Math.cos(p.heading)) * m; if (ahead > -2 && ahead * 1.8 > Math.hypot(dx, dz) - n.half * 1.8) return true; }
    return false;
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
    const B = this.budget, q = this.reduction, n = this.protos.length, T = this.table = { near: new Float64Array(n), mid: new Float64Array(n), far: new Float64Array(n), card: new Float64Array(n), solid: new Float32Array(n), big: new Uint8Array(n), thin: new Uint8Array(n), cast: new Uint8Array(n), kind: [] };
    this.protos.forEach((p, i) => {
      const k = KINDS[p.kind] || KINDS.prop, big = p.kind === 'building' || p.kind === 'tree' ? Math.max(p.w, p.h * 0.8) * 0.9 : 0;
      const [r0, r1] = p.kind === 'tree' ? this.treeReach : p.kind === 'grass' && treeKit.plants ? (this.rich ? [0.22, 1] : [0.12, 1]) : p.parked ? (this.rich ? [0.36, 0.6] : [0.45, 0.6]) : p.trim && !this.rich ? [0.6, 0.85] : [1, 1];
      T.near[i] = (B.lod0 * q * k.lod * r0 + big) ** 2; T.mid[i] = (B.lod1 * q * k.lod * r1 + big) ** 2;
      let far = p.kind === 'grass' ? B.grass : p.kind === 'litter' ? B.grass * 0.7 : Math.max(Math.min(k.min, B.distance), B.distance * k.far) * (k.far >= 0.9 ? 1 : q);
      if (p.h > 45) far *= 1.6; // towers stay on the skyline
      T.far[i] = far * far; T.kind[i] = p.kind; T.solid[i] = solidHeight(p); T.big[i] = ['building', 'tree', 'car', 'billboard'].includes(p.kind) ? 1 : 0; T.thin[i] = p.kind === 'grass' || p.kind === 'litter' ? 1 : 0;
      T.card[i] = this.cardOf[i] < 0 ? 1e12 : p.kind === 'car' ? Math.max(T.mid[i], 130 ** 2) : Math.max(T.mid[i] * 1.3, (B.distance * B.cards.from) ** 2);
      // 1: near and far, 2: near only, 0: never
      T.cast[i] = p.kind === 'building' || p.kind === 'tree' ? 1 : ['cable', 'slab', 'grass', 'litter'].includes(p.kind) ? 0 : 2;
    });
    T.grove = (B.distance * 1.15) ** 2;
  }

  // Used by the frame-rate guard: shorten the detail ranges (0.4 - 1).
  reduce(f) { this.reduction = f; this.lawnReach = this.budget.grass * (f < 0.7 ? 0.5 : f); this.compileTables(); this.tiles.setRadius(this.budget.distance * Math.max(0.7, f)); this.lawn.setRadius(this.lawnReach); this.tiles.cx = this.lawn.cx = NaN; this.dirty = true; }

  // tunnels: what is visible through their portals (structures/tunnels.js)
  update(camera, focus, dt, tunnels = null) {
    this.busy = false; // whether this frame refills the batches: others put off their extra work
    const inside = tunnels?.wedges ? 1 : 0; if (inside !== this.wasInside) { this.wasInside = inside; this.dirty = true; } this.tunnels = inside ? tunnels : null;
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
    this.refill(camera, focus); this.busy = true;
  }

  refill(camera, focus) {
    const t0 = performance.now(), S = this.stats, V = this.view, c = camera.position, H = this.horizon, ground = this.o.ground;
    // a slightly wider view than the camera's, so nothing is missing before the next refill
    V.fov = Math.min(150, camera.fov + 7); V.aspect = camera.aspect * 1.06; V.near = camera.near; V.far = camera.far; V.updateProjectionMatrix();
    this.pv.multiplyMatrices(V.projectionMatrix, camera.matrixWorldInverse.copy(camera.matrixWorld).invert());
    this.frustum.setFromProjectionMatrix(this.pv);
    const P = this.planes; for (let k = 0; k < 4; k++) { const p = this.frustum.planes[k]; P[k * 4] = p.normal.x; P[k * 4 + 1] = p.normal.y; P[k * 4 + 2] = p.normal.z; P[k * 4 + 3] = p.constant + 4; }
    for (const b of this.batches) b.begin();
    const zoom = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / FOV_REF, z2 = Math.min(1, zoom * zoom); this.mat.uniforms.uLodZoom.value = Math.sqrt(z2);
    // the skyline starts with the land and the circuit's own buildings
    H.begin(c.x, c.y, c.z); const through = this.o.track.tunnels.filter((n) => { const p = this.o.track.pointAt((n.from + n.to) / 2, 0, this.mid0 ??= {}); return Math.hypot(p.x - c.x, p.z - c.z) < n.to - n.from + 260 && this.looksInto(n, c); });
    if (this.o.theme !== 'city' && !through.length) H.land((x, z) => ground.height(x, z), 620); for (const o of this.occluders) if ((o[0] - c.x) ** 2 + (o[1] - c.z) ** 2 < 90000 && !through.includes(o[7])) H.box(...o);
    S.hiddenTiles = S.hidden = 0; S.regions = this.tiles.regions.size;
    S.visibleChunks = this.collect(this.tiles, c, z2);
    if (this.lawnReach) this.collect(this.lawn, c, 1);
    this.skyline(c);
    this.surround(camera, focus);
    let drawn = 0, tris = 0, used = 0;
    for (const b of this.batches) { b.end(); if (b.n) { drawn += b.n; tris += b.n * b.tris; used++; } }
    // streets are plain meshes: three.js culls them by view, this hides far ones and
    // those that are out of sight
    const far = this.budget.distance; for (const m of this.roads.children) { const s = m.geometry.boundingSphere, d = Math.hypot(s.center.x - c.x, s.center.z - c.z) - s.radius; m.visible = d < far && (!this.tunnels || this.tunnels.sees(s.center.x, s.center.z, s.radius)); }
    S.chunks = this.tiles.active.length; S.loaded = this.tiles.instances + this.lawn.instances; S.drawn = drawn; S.triangles = tris; S.batches = used; S.cards = this.cardBatch.n; S.refillMs += (performance.now() - t0 - S.refillMs) * 0.1;
  }

  // Region, then tile, then object: each step asks the view, the tunnel portals and
  // the skyline, nearest first, so near buildings hide what stands behind them.
  collect(layer, cam, zoom2) {
    const P = this.planes, T = this.table, slots = this.slots, grove = this.groveId, cx = cam.x, cy = cam.y, cz = cam.z, H = this.horizon, S = this.stats, tun = this.tunnels, order = this.order ??= [], fades = this.budget.quality !== 'low'; let seen = 0;
    const R = layer.half + 14, out = (x, y, z, r) => P[0] * x + P[1] * y + P[2] * z + P[3] < -r || P[4] * x + P[5] * y + P[6] * z + P[7] < -r || P[8] * x + P[9] * y + P[10] * z + P[11] < -r || P[12] * x + P[13] * y + P[14] * z + P[15] < -r;
    order.length = 0;
    for (const g of layer.regions.values()) { if (out(g.x, cy, g.z, g.r + 60)) continue; for (const t of g.tiles) { if (!t.buf.n) continue; t.d = (t.x - cx) ** 2 + (t.z - cz) ** 2; order.push(t); } }
    order.sort((a, b) => a.d - b.d);
    for (const t of order) {
      const b = t.buf; let vis = true, whole = true;
      for (let k = 0; k < 16; k += 4) { const d = P[k] * t.x + P[k + 1] * (t.y + 12) + P[k + 2] * t.z + P[k + 3]; if (d < -R - 30) { vis = false; break; } if (d < R + 30) whole = false; }
      if (!vis) continue;
      if ((tun && !tun.sees(t.x, t.z, R)) || H.hides(t.x, t.z, layer.half, t.top)) { S.hiddenTiles++; S.hidden += b.n; continue; }
      seen++;
      const m = b.m, id = b.p, rad = b.r, near = t.d < 110000;
      for (let i = 0; i < b.n; i++) {
        const o = i * 12, x = m[o + 9], y = m[o + 10], z = m[o + 11], p = id[i];
        const dx = x - cx, dy = y - cy, dz = z - cz, d2 = dx * dx + dz * dz + dy * dy;
        const far = p === grove ? T.grove : T.far[p]; if (d2 > far) continue;
        // turf gets thinner with distance and hands over to the painted ground
        if (T.thin[p] && d2 > far * 0.12 && (i * 0.61803) % 1 < 0.72 * Math.sqrt(d2 / far) - 0.2) continue;
        if (!whole && out(x, y, z, rad[i])) continue;
        // things rise out of the ground over the last stretch instead of popping up
        let grow = 1; const edge = far * 0.8; if (d2 > edge) { grow = 1 - (d2 - edge) / (far - edge); grow = 0.02 + 0.98 * grow; }
        if (p === grove) { if (H.hides(x, z, rad[i], y + 24)) { S.hidden++; continue; } cell(this.groves, this.groves.push(b, i, 1, grow, 1), b, i); continue; }
        const s = slots[p], pr = s.p, e = d2 * zoom2;
        if (T.big[p] && d2 > 900) { if (H.hides(x, z, pr.kind === 'building' ? Math.hypot(pr.w, pr.d) / 2 : rad[i], y + pr.h * m[o + 4]) || (tun && !tun.sees(x, z, rad[i]))) { S.hidden++; continue; } }
        if (near && T.solid[p]) { const l = Math.hypot(m[o], m[o + 2]); H.box(x, z, pr.w * 0.47, pr.d * 0.47, m[o] / l, -m[o + 2] / l, y + T.solid[p] * m[o + 4]); }
        const n0 = T.near[p], n1 = T.mid[p], leafy = s.m === this.mat.leafy, band = fades && (pr.kind === 'building' || pr.kind === 'tree');
        if (band && e > n0 * 0.80 && e < n0 * 1.23) { const at = Math.sqrt(n0); this.dissolve(leafy ? s.near : this.fadeOf(s, 'near', pr.lods[0], s.cells), b, i, 1, grow, 1, at, -1); this.dissolve(leafy ? s.mid : this.fadeOf(s, 'mid', pr.lods[1], s.cells), b, i, 1, grow, 1, at, 1); continue; }
        if (e < n0) { const q = s.near.push(b, i, 1, grow, 1); if (s.near.cells) cell(s.near, q, b, i); continue; }
        if (band && (leafy || s.far) && e > n1 * 0.80 && e < n1 * 1.23) {
          const at = Math.sqrt(n1); this.dissolve(leafy ? s.mid : this.fadeOf(s, 'mid', pr.lods[1], s.cells), b, i, 1, grow, 1, at, -1);
          if (leafy) { const I = this.impostors, q = this.dissolve(I, b, i, pr.w, pr.h * grow, pr.w, at, 1); I.picture(q, pr.cell[0], pr.cell[1]); }
          else if (s.far) this.dissolve(this.fadeOf(s, 'far', this.far[pr.far.shape], false), b, i, pr.far.w, pr.far.h * grow, pr.far.d, at, 1);
          continue;
        }
        if (e > T.card[p]) { this.card(b, i, p, grow); continue; }
        if (e < n1 || (!s.far && !s.low && pr.kind !== 'tree')) { const q = s.mid.push(b, i, 1, grow, 1); if (s.mid.cells) cell(s.mid, q, b, i); }
        else if (s.low) s.low.push(b, i, 1, grow, 1);
        else if (pr.kind === 'tree') { const I = this.impostors, q = I.push(b, i, pr.w, pr.h * grow, pr.w); I.picture(q, pr.cell[0], pr.cell[1]); }
        else s.far.push(b, i, pr.far.w, pr.far.h * grow, pr.far.d);
      }
    }
    return seen;
  }

  dissolve(batch, b, i, sx, sy, sz, at, dir) { const q = batch.push(b, i, sx, sy, sz); batch.fade(q, at, dir); if (batch.cells) cell(batch, q, b, i); return q; }
  card(b, i, p, grow = 1) { const n = this.cardOf[p], C = this.cardBatch, [w, h] = this.cards.size(n), [u, v] = this.cards.cell(n), q = C.push(b, i, w, h * grow, 1); C.picture(q, u, v); }

  // buildings of chunks that are not loaded, and the towers beyond the map
  skyline(cam) {
    const P = this.planes, H = this.horizon, tun = this.tunnels, reach = this.budget.cards.town, loaded = this.tiles.byKey, r = this.size * 0.75 + 20;
    const out = (x, y, z, q) => { for (let k = 0; k < 16; k += 4) if (P[k] * x + P[k + 1] * y + P[k + 2] * z + P[k + 3] < -q) return true; return false; };
    for (const c of this.town) { if (loaded.has(c.key) || (c.x - cam.x) ** 2 + (c.z - cam.z) ** 2 > reach * reach || out(c.x, c.top - 20, c.z, r + 20) || (tun && !tun.sees(c.x, c.z, r)) || H.hides(c.x, c.z, r, c.top)) continue; for (let i = 0; i < c.src.n; i++) this.card(c.src, i, c.src.p[i]); }
    const T = this.distant.towers; if (T) for (let i = 0; i < T.n; i++) { const o = i * 12, x = T.m[o + 9], y = T.m[o + 10], z = T.m[o + 11]; if (out(x, y + 30, z, 70) || (tun && !tun.sees(x, z, 30)) || H.hides(x, z, 24, y + this.protos[T.p[i]].h * T.m[o + 4])) continue; this.card(T, i, T.p[i]); }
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
          if (!close && all && d2 < RT * RT) { const I = this.roundTrees, k = I.push(b, i, pr.w, pr.h, pr.w); I.picture(k, pr.cell[0], pr.cell[1]); }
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
    for (const b of [...this.batches, ...this.casters.near, ...Object.values(this.standIn), this.roundTrees]) b.dispose();
    this.lampMap?.dispose();
    for (const p of this.protos) p.lods.forEach((g) => g.dispose()); for (const k in this.far) this.far[k].dispose();
    this.group.traverse((o) => { if (o.isMesh && !o.isInstancedMesh) { o.geometry.dispose(); o.material.dispose(); } });
    this.mat.trim?.dispose(); this.mat.trimFade?.dispose(); this.mat.parked?.dispose(); this.mat.dispose(); this.cards.dispose(); this.city.map.dispose(); this.city.glow?.dispose(); this.foliage.dispose(); this.street.dispose();
    this.group.removeFromParent();
  }
}

// carry a chunk instance's picture offset into a batch
function cell(batch, q, b, i) { batch.picture(q, b.u[i * 2], b.u[i * 2 + 1]); }
