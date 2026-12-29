// The circuit's own buildings and furniture, made in Blender (tools/blender/track_kit ->
// assets/models/track_kit.glb): pit building, grandstand, pit-wall stands, start gantry,
// marshal posts, and the materials of kerbs, drains and tyre marks.
//
// Every module is a section of its own in the static batches (batcher.js): the full one near
// the camera, a plain one of 50 to 70 triangles beyond. Without the file world.js builds
// its simple boxes.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { assetBase } from './loader.js';
import { patch, after } from './surface/patch.js';
import { sharp } from './sharp.js';
import { stream } from '../core/seed.js';
import { load as saved } from '../core/store.js';
import { weakChip } from './gpu.js';

export const NEAR = { low: 30, medium: 40, high: 90, ultra: 120 }; // metres from the end of a module
const SHEET = 2048, PIT_L = 18.5, STAND_L = 17.5;
// cells of the sheet that strips along the road use (tk_textures.py)
const GRATE = [0, 1152, 1024, 128], NUMBERS = [0, 1280, 1024, 256];

let kit = null;
export function trackKit(renderer) {
  if (location.protocol === 'file:') return Promise.resolve(null);
  return kit ??= (async () => {
    const ktx = new KTX2Loader().setTranscoderPath(`${assetBase()}basis/`).detectSupport(renderer), loader = new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath(`${assetBase()}draco/`)).setKTX2Loader(ktx);
    const { scene } = await loader.loadAsync(`${assetBase()}models/track_kit.glb`), parts = {}, mats = {}; scene.updateMatrixWorld(true);
    for (const o of scene.children) { const list = []; o.traverse((m) => { if (m.isMesh) { const name = m.material.name; mats[name] = m.material; m.geometry.computeBoundingSphere(); list.push({ name, geo: m.geometry }); } }); parts[o.name] = list; }
    ktx.dispose(); return { parts, mats };
  })().catch((e) => { console.warn('track kit not loaded:', e?.message || e); return kit = null; });
}

// Light that lamps right beside a wall throw on it, by place in the module: garages, the
// ceiling of the canopy, the stand under its roof. It travels as the fourth colour value.
const LIT = {
  pit: ([a, b], x, y) => (x < 0 && y < 4.07 ? a : x >= 0 && x < 2.6 && y > 3.6 && y < 5 ? b : 0),
  stand: ([, , c], x, y) => (x > -1.4 && x < 12.95 && y < 12.4 ? c : 0),
};
const none = () => { const g = new THREE.BufferGeometry(); g.setIndex([0, 0, 0]); return g; }; // a part that is left out from afar

export class TrackKit {
  constructor({ parts, mats }, { track, night, wet, quality }) {
    this.parts = parts; this.track = track; this.near = NEAR[quality] ?? NEAR.high; this.group = new THREE.Group(); this.group.name = 'track-kit'; this.n = 0; this.wet = wet; this.shapes = new Map();
    // an integrated chip leaves out what hardly shows at the size it draws: relief, panes
    const slow = this.slow = weakChip(saved().settings.gpu); this.panes = !slow && quality !== 'low';
    const T = mats.kit_trim, aniso = Math.max(2, sharp.aniso || 4); for (const m of Object.values(mats)) for (const t of [m.map, m.normalMap, m.roughnessMap]) if (t) t.anisotropy = aniso;
    this.lit = night ? [0.62, 0.45, 0.13] : [0.26, 0.13, 0.055];
    const m = this.trim = T.clone(); m.name = 'kit-trim'; m.vertexColors = true; m.envMapIntensity = 0.95; m.color.setScalar(1.22); if (wet) m.roughness = 0.8; if (slow) { m.normalMap = m.metalnessMap = null; m.metalness = 0; }
    patch(m, 'kit-lit', (sh) => { sh.fragmentShader = after(sh.fragmentShader, '#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vColor.a;'); });
    const G = mats.kit_glow; this.glow = new THREE.MeshStandardMaterial({ name: 'kit-glow', map: G.map, emissive: 0xffffff, emissiveMap: G.map, emissiveIntensity: night ? 1.0 : 0.30, color: 0x9a9a9a, roughness: 0.6 });
    this.glass = new THREE.MeshStandardMaterial({ name: 'kit-glass', color: 0x0b1116, roughness: 0.04, transparent: true, opacity: 0.30, depthWrite: false, envMapIntensity: 1.4 });
    // kerbs, and the flat strips cut from the same sheet: drains and painted numbers
    this.kerb = mats.track_kerb.clone(); Object.assign(this.kerb, { name: 'kerb', envMapIntensity: wet ? 1 : 0.4, roughness: wet ? 0.45 : 1, polygonOffset: true, polygonOffsetFactor: -2, vertexColors: false }); for (const t of [this.kerb.map, this.kerb.normalMap, this.kerb.roughnessMap]) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    this.flat = T.clone(); Object.assign(this.flat, { name: 'kit-flat', vertexColors: false, envMapIntensity: wet ? 0.9 : 0.35, polygonOffset: true, polygonOffsetFactor: -2, ...(wet && { roughness: 0.5 }) });
    this.paint = T.clone(); Object.assign(this.paint, { name: 'kit-paint', vertexColors: false, envMapIntensity: 0.35, polygonOffset: true, polygonOffsetFactor: -4 });
    // (rubber is black in any light: no need to work the light out)
    this.marks = new THREE.MeshBasicMaterial({ name: 'tyre-marks', map: mats.track_marks.map, color: night ? 0x202020 : 0x8a8a8a, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, opacity: wet ? 0.40 : 0.85, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  }

  // ---- modules
  matrix(s, lat, y, turn = 0, stretch = 1) { const p = this.track.pointAt(s, lat); return new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y + y, p.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.heading + turn), new THREE.Vector3(1, 1, stretch)); }
  // one part of a module with its share of lamp light worked in
  shape(name, i, kind) {
    const key = `${name}|${i}|${kind}`; if (this.shapes.has(key)) return this.shapes.get(key);
    const { name: mat, geo } = this.parts[name][i], g = new THREE.BufferGeometry(), P = geo.attributes.position; g.setIndex(geo.index); for (const k of ['position', 'normal', 'uv']) if (geo.attributes[k]) g.setAttribute(k, geo.attributes[k]);
    if (mat === 'kit_trim') { const C = geo.attributes.color, a = new Float32Array(P.count * 4); for (let k = 0; k < P.count; k++) { a[k * 4] = C.getX(k); a[k * 4 + 1] = C.getY(k); a[k * 4 + 2] = C.getZ(k); a[k * 4 + 3] = LIT[kind] ? LIT[kind](this.lit, P.getX(k), P.getY(k)) : 0; } g.setAttribute('color', new THREE.BufferAttribute(a, 4)); }
    this.shapes.set(key, g); return g;
  }
  // name: module, also as name_far; at: matrices; hide: metres from which a module without a
  // far shape is left out
  add(name, at, { kind = 'plain', shadow = true, hide = 0 } = {}) {
    const list = this.parts[name]; if (!list) return; const far = this.parts[`${name}_far`], mats = { kit_trim: this.trim, kit_glow: this.glow, kit_glass: this.glass };
    for (const m of at) { const section = `kit${this.n++}`; list.forEach(({ name: n }, i) => {
      const o = new THREE.Mesh(this.shape(name, i, kind), mats[n]), k = far ? far.findIndex((f) => f.name === n) : -1; m.decompose(o.position, o.quaternion, o.scale); o.name = `kit-${name}`; o.castShadow = shadow && n === 'kit_trim'; o.receiveShadow = n === 'kit_trim'; if (n === 'kit_glass') o.renderOrder = 3;
      o.userData.section = section; if (far || hide) { o.userData.far = k >= 0 ? this.shape(`${name}_far`, k, kind) : this.gone(o.geometry); o.userData.farAt = far ? this.near : hide; } this.group.add(o);
    }); }
  }
  // the same attributes with a single, empty triangle
  gone(geo) { const g = none(); for (const [k, a] of Object.entries(geo.attributes)) g.setAttribute(k, new THREE.BufferAttribute(new a.array.constructor(a.itemSize), a.itemSize, a.normalized)); return g; }
  // units: [{ s, len }]; the first and last of every unbroken row get a side wall
  row(units, step, end) { const out = []; units.forEach((u, i) => { for (const e of [-1, 1]) { const o = units[i + e]; if (!o || Math.abs(o.s - u.s) > step * 1.3) out.push(end(u.s + e * u.len / 2)); } }); return out; }

  pit(units) {
    const lat = -(this.track.halfW + 16.5), len = (u) => PIT_L + u.extra, list = units.map((u) => ({ s: u.s, len: len(u) })), at = units.map((u) => this.matrix(u.s, lat, -0.05, 0, len(u) / PIT_L));
    for (const k of [0, 1]) this.add(k ? 'pit_b' : 'pit_a', at.filter((_, i) => i % 2 === k), { kind: 'pit' });
    if (this.panes) this.add('pit_glass', at, { shadow: false, hide: 160 });
    this.add('pit_end', this.row(list, PIT_L, (s) => this.matrix(s, lat, -0.05)));
    // team numbers over the pier between a team's two garages
    const N = { p: [], u: [], n: [], i: [] }; at.forEach((m, k) => this.picture(N, [[0.13, 4.12, 0.42], [0.13, 4.12, -0.42], [0.13, 4.80, -0.42], [0.13, 4.80, 0.42]].map((p) => new THREE.Vector3(...p).applyMatrix4(m)), NUMBERS, k % 16));
    const g = this.geometry(N), nm = this.paint.clone(); nm.polygonOffset = false; nm.name = 'kit-numbers'; const mesh = new THREE.Mesh(g, nm); mesh.receiveShadow = true; return mesh;
  }
  stands(units) {
    const at = units.map((u) => this.matrix(u.s, u.lat, 0, 0, u.len / STAND_L)); this.add('stand', at, { kind: 'stand' });
    this.add('stand_end', this.row(units, STAND_L, (s) => { const u = units.reduce((a, b) => (Math.abs(b.s - s) < Math.abs(a.s - s) ? b : a)); return this.matrix(s, u.lat, 0); }), { kind: 'stand' });
  }
  perches(list, lat) { this.add('perch', list.map((s) => this.matrix(s, lat, 0)), { hide: 260 }); }
  gantry(span) { const s = 0; this.add('gantry_post', [span / 2, -span / 2].map((l) => this.matrix(s, l, 0))); const n = Math.round(span - 0.8), w = (span - 0.8) / n, at = []; for (let k = 0; k < n; k++) at.push(this.matrix(s, 0, 7.6).multiply(new THREE.Matrix4().makeTranslation(-(span - 0.8) / 2 + k * w, 0, 0)).multiply(new THREE.Matrix4().makeScale(w, 1, 1))); this.add('gantry_beam', at); }
  marshals(list) { this.add('marshal', list.map(({ s, lat, side }) => this.matrix(s, lat, 0, side > 0 ? Math.PI : 0)), { hide: 260 }); }

  // ---- things that lie on the ground
  // four corners (lower left, lower right, upper right, upper left) and a cell of the sheet
  picture(G, pts, [x, y, w, h], k = null, part = null) {
    let u0 = 0, u1 = 1, v0 = 0, v1 = 1; if (k !== null) { u0 = (k % 8) / 8; u1 = u0 + 1 / 8; v0 = Math.floor(k / 8) / 2; v1 = v0 + 0.5; } if (part) [u0, u1] = part; const e = 2, U = (u) => (x + e + u * (w - 2 * e)) / SHEET, V = (v) => (y + e + v * (h - 2 * e)) / SHEET, n = G.p.length / 3, a = new THREE.Vector3().subVectors(pts[1], pts[0]).cross(new THREE.Vector3().subVectors(pts[3], pts[0])).normalize();
    pts.forEach((p) => { G.p.push(p.x, p.y, p.z); G.n.push(a.x, a.y, a.z); }); G.u.push(U(u0), V(v1), U(u1), V(v1), U(u1), V(v0), U(u0), V(v0)); G.i.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  geometry(G) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(G.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(G.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(G.u, 2)); g.setIndex(G.i); return g; }
  at(s, lat, y) { const p = this.track.pointAt(this.track.wrapS(s), lat); return new THREE.Vector3(p.x, p.y + y, p.z); }
  // half a metre of cast-iron grating in a concrete frame, from s0 to s1; inner: its edge nearer to the road's middle
  drain(G, s0, s1, inner, side, y = 0.003) {
    for (let s = s0, k = 0; s < s1 - 0.01; k++) { const t = Math.min(2, s1 - s), a = side * inner, b = side * (inner + 0.5), P = (d, l) => this.at(d, l, y), q = side > 0 ? [P(s, a), P(s + t, a), P(s + t, b), P(s, b)] : [P(s + t, a), P(s, a), P(s, b), P(s + t, b)]; const e = (k & 1) * 0.5; this.picture(G, q, GRATE, null, [e, e + t / 4]); s += t; }
    return G;
  }
  // a number painted on the ground, read by somebody driving along
  number(G, s, lat, k, size = 1.5) { const P = (d, l) => this.at(s + d, lat + l, 0.007), h = size / 2; this.picture(G, [P(-h, h), P(-h, -h), P(h, -h), P(h, h)], NUMBERS, k); }
  mesh(G, mat, order = 0) { if (!G.i.length) return null; const m = new THREE.Mesh(this.geometry(G), mat); m.receiveShadow = true; m.renderOrder = order; return m; }

  // Rubber left by wheels: at the grid, before corners, along them and in the pit boxes
  tyreMarks(seed) {
    const t = this.track, R = stream(seed, 'tyre-marks'), G = { p: [], n: [], u: [], i: [] }, r = (a, b) => a + (b - a) * R.next();
    const lay = (kind, s, len, lat, w, flip = false) => { // lat: number, or a function of the way along (0..1)
      const rows = Math.max(1, Math.ceil(len / 2)), n = G.p.length / 3; for (let k = 0; k <= rows; k++) { const f = k / rows, l = typeof lat === 'function' ? lat(f) : lat; for (const e of [0, 1]) { const p = this.at(s + f * len, l + (e - 0.5) * w, 0.0045); G.p.push(p.x, p.y, p.z); G.n.push(0, 1, 0); G.u.push((kind + 0.01 + (flip ? 1 - e : e) * 0.98) / 4, 0.004 + f * 0.992); } }
      for (let k = 0; k < rows; k++) { const a = n + k * 2; G.i.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } };
    const hw = t.halfW; for (let k = 0; k < 12; k++) for (let q = 0; q < 2; q++) lay(0, -10 - k * 8 - 1.6 + r(-0.4, 0.4), r(6, 12), (k % 2 ? -1 : 1) * hw * 0.38 + r(-0.12, 0.12), 2.05);
    const done = new Set(); for (const c of t.corners || []) {
      const e = Math.round(c.entryS); if (done.has(e)) continue; done.add(e); const line = (s) => t.lineOff[t.wrap(Math.round(t.wrapS(s) / t.ds))] || 0;
      if (c.straightBefore > 90) for (let k = 0; k < 7; k++) { const s = e - r(8, 105), len = r(8, 26), l0 = line(s) + r(-1.6, 1.6); lay(1, s, len, (f) => l0 + (line(s + f * len) - line(s)) * 0.8, r(0.34, 0.5), R.next() < 0.5); }
      for (let k = 0; k < 3; k++) { const s = e + r(0, 40), len = r(14, 30), o = r(-1.3, 1.3); lay(2, s, len, (f) => Math.max(1.1 - hw, Math.min(hw - 1.1, line(s + f * len) + o)), 2.0); }
    }
    const P = t.pit; for (let k = 0; k < 12; k++) lay(3, P.boxStart + k * P.boxGap - 2.6, 5.4, P.offset, 2.1);
    const m = new THREE.Mesh(this.geometry(G), this.marks); m.name = 'tyre-marks'; m.receiveShadow = true; m.renderOrder = -1; return m;
  }
}
