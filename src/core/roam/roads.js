// The roads of Free Roam, laid out from the world seed: a street grid with arterials,
// a highway loop around it, arterials that lead out to the loop and one tunnel.
//
// It answers the same questions as Track (project, pointAt, surfaceAt, ...), so the
// vehicle model, cameras and cockpit drive on it unchanged. All roads lie end to end
// in one list of samples, 2 m apart: the highway first, then every other road.
import { stream } from '../seed.js';
import { SURF, TUNNEL, TUNNEL_STYLE } from '../track.js';
import { Solids } from './solids.js';

const TAU = Math.PI * 2, COLS = 11, ROWS = 10, STEP = 2;
const even = (v) => Math.round(v / 2) * 2;
export const KERB = 0.10, ROUND = 3; // height of the pavement, radius of a street corner (m)
// half: carriageway, walk: pavement beside it
export const KIND = { highway: { half: 8.4, walk: 0 }, arterial: { half: 11.4, walk: 5.2 }, street: { half: 7.2, walk: 3.8 } };
const RING = 380, BEND = 210; // distance of the highway from the grid, radius of its corners

export class Roads {
  constructor(seed) {
    this.seed = seed; this.solids = new Solids(); this.halfW = KIND.highway.half; this.width = this.halfW * 2; this.ds = STEP; this.street = true; this.roam = true;
    const R = stream(seed, 'roam/streets');
    const lines = (n) => { const v = [0], wide = []; for (let k = 0; k < n; k++) v.push(v[k] + even(R.range(138, 196))); const m = even(v[n] / 2); for (let k = 0; k <= n; k++) wide.push(k === 0 || k === n || k % 3 === 1 + (n & 1)); return [v.map((x) => x - m), wide]; };
    [this.xs, this.wideX] = lines(COLS); [this.zs, this.wideZ] = lines(ROWS);
    // the ground: long, gentle swells, never steeper than 3 %
    this.waves = [[2.6, 1500], [1.5, 820], [0.8, 430]].map(([a, l]) => { const d = R.next() * TAU, k = TAU / l; return [a, Math.cos(d) * k, Math.sin(d) * k, R.next() * TAU]; });
    // the city park takes four blocks and swallows the streets between them
    this.park = { i: 3 + R.int(COLS - 7), j: 3 + R.int(ROWS - 7) };
    this.edges = []; this.build(R); this.sample(); this.map();
    this.def = { id: 'roam', name: 'Free Roam', generated: true, theme: 'city', street: true, hills: 0, defaultTime: 'golden', tunnels: [] };
    this.sectors = [0, this.length / 3, this.length * 2 / 3]; this.drsZones = []; this.straights = []; this.corners = [];
    this.pit = { entry: -1, exit: 0, offset: 0, boxStart: 0, boxGap: 0, limit: 22, wallFrom: 0, wallTo: 0, wallLat: 0 };
  }

  height(x, z) { let h = 3.2; for (const w of this.waves) h += w[0] * Math.sin(x * w[1] + z * w[2] + w[3]); return h; }

  // its slope towards +x and +z
  slope(x, z) { const g = this.g ??= [0, 0]; g[0] = g[1] = 0; for (const w of this.waves) { const k = w[0] * Math.cos(x * w[1] + z * w[2] + w[3]); g[0] += k * w[1]; g[1] += k * w[2]; } return g; }

  // ------------------------------------------------------------ the graph
  // does the street along line i (dir 0: along z, 1: along x) exist between j and j + 1?
  open(dir, i, j) { const p = this.park; return dir ? !(i === p.j + 1 && (j === p.i || j === p.i + 1)) : !(i === p.i + 1 && (j === p.j || j === p.j + 1)); }
  build(R) {
    const { xs, zs } = this, x0 = xs[0], x1 = xs[COLS], z0 = zs[0], z1 = zs[ROWS], b = this.ring = { x0: x0 - RING, x1: x1 + RING, z0: z0 - RING, z1: z1 + RING };
    const add = (kind, ax, az, bx, bz, o = {}) => { const l = Math.hypot(bx - ax, bz - az); this.edges.push({ kind, ...KIND[kind], ax, az, bx, bz, len: l, tx: (bx - ax) / l, tz: (bz - az) / l, trimA: 0, trimB: 0, ...o }); };
    for (let i = 0; i <= COLS; i++) for (let j = 0; j < ROWS; j++) if (this.open(0, i, j)) add(this.wideX[i] ? 'arterial' : 'street', xs[i], zs[j], xs[i], zs[j + 1], { dir: 0, line: i, seg: j });
    for (let j = 0; j <= ROWS; j++) for (let i = 0; i < COLS; i++) if (this.open(1, j, i)) add(this.wideZ[j] ? 'arterial' : 'street', xs[i], zs[j], xs[i + 1], zs[j], { dir: 1, line: j, seg: i });
    // arterials carry on to the highway
    this.ramps = [];
    for (let i = 1; i < COLS; i++) if (this.wideX[i]) { add('arterial', xs[i], z0, xs[i], b.z0, { dir: 0, line: i, ramp: 1 }); add('arterial', xs[i], z1, xs[i], b.z1, { dir: 0, line: i, ramp: 1 }); this.ramps.push([xs[i], b.z0, 0, 1], [xs[i], b.z1, 0, -1]); }
    for (let j = 1; j < ROWS; j++) if (this.wideZ[j]) { add('arterial', x0, zs[j], b.x0, zs[j], { dir: 1, line: j, ramp: 1 }); add('arterial', x1, zs[j], b.x1, zs[j], { dir: 1, line: j, ramp: 1 }); this.ramps.push([b.x0, zs[j], 1, 0], [b.x1, zs[j], -1, 0]); }
    void R;
  }

  // the loop, anticlockwise from the middle of its -z side
  loop(s) {
    const b = this.ring, r = BEND, w = b.x1 - b.x0 - 2 * r, h = b.z1 - b.z0 - 2 * r, q = Math.PI / 2 * r;
    for (const [len, x, z, a, c] of [[w / 2, 0, b.z0, 0], [q, b.x1 - r, b.z0, 0, 1], [h, b.x1, b.z0 + r, 1], [q, b.x1, b.z1 - r, 1, 1], [w, b.x1 - r, b.z1, 2], [q, b.x0 + r, b.z1, 2, 1], [h, b.x0, b.z1 - r, 3], [q, b.x0, b.z0 + r, 3, 1], [w / 2 + 1, b.x0 + r, b.z0, 0]]) {
      if (s > len) { s -= len; continue; }
      const dx = [1, 0, -1, 0][a], dz = [0, 1, 0, -1][a], sx = x === 0 && a === 0 ? (b.x0 + b.x1) / 2 : x; if (!c) return [sx + dx * s, z + dz * s, dx, dz, 0];
      const t = s / r, co = Math.cos(t), si = Math.sin(t), ex = [0, -1, 0, 1][a], ez = [1, 0, -1, 0][a]; // towards the centre of the bend
      return [x + ex * r * (1 - co) + dx * r * si, z + ez * r * (1 - co) + dz * r * si, dx * co + ex * si, dz * co + ez * si, 1 / r];
    }
    return this.loop(0);
  }

  sample() {
    const b = this.ring, L = 2 * (b.x1 - b.x0 + b.z1 - b.z0) - 8 * BEND + TAU * BEND, n = Math.round(L / STEP); this.loopN = n;
    const ring = { kind: 'highway', ...KIND.highway, i0: 0, n, len: n * STEP, loop: true }, list = [ring]; let at = n + 1;
    for (const e of this.edges) { e.i0 = at; e.n = Math.round(e.len / STEP); at += e.n + 1; list.push(e); }
    this.roads = list; const N = this.N = at; this.length = N * STEP;
    for (const k of ['px', 'py', 'pz', 'tx', 'tz', 'nx', 'nz', 'heading', 'grade', 'curv', 'vcurv', 'sky', 'lineOff', 'lineCurv']) this[k] = new Float32Array(N);
    this.barL = new Float32Array(N).fill(1e4); this.barR = new Float32Array(N).fill(1e4); this.half = new Float32Array(N); this.owner = new Uint16Array(N); this.tunnel = new Uint8Array(N); this.sky.fill(1);
    list.forEach((e, id) => {
      e.id = id;
      for (let k = 0; k <= e.n; k++) {
        const i = e.i0 + k, p = e.loop ? this.loop(k === n ? 0 : k * L / n) : [e.ax + e.tx * k * STEP, e.az + e.tz * k * STEP, e.tx, e.tz, 0];
        this.px[i] = p[0]; this.pz[i] = p[1]; this.tx[i] = p[2]; this.tz[i] = p[3]; this.nx[i] = p[3]; this.nz[i] = -p[2]; this.curv[i] = -p[4]; this.py[i] = this.height(p[0], p[1]); this.heading[i] = Math.atan2(p[2], p[3]); this.half[i] = e.half; this.owner[i] = id;
        // slope and vertical curvature straight from the shape of the ground
        let g = 0, c = 0; for (const w of this.waves) { const a = w[1] * p[2] + w[2] * p[3], f = p[0] * w[1] + p[1] * w[2] + w[3]; g += w[0] * a * Math.cos(f); c -= w[0] * a * a * Math.sin(f); } this.grade[i] = g; this.vcurv[i] = c;
      }
    });
    this.bounds = { minX: b.x0, maxX: b.x1, minZ: b.z0, maxZ: b.z1, cx: (b.x0 + b.x1) / 2, cz: (b.z0 + b.z1) / 2, size: Math.max(b.x1 - b.x0, b.z1 - b.z0) };
  }

  // One tunnel, on the +z side of the loop between two ramps, under a hill.
  dig() {
    const b = this.ring, stops = this.ramps.filter((r) => r[1] === b.z1).map((r) => r[0]).sort((p, q) => p - q), ends = [b.x0 + BEND + 10, ...stops, b.x1 - BEND - 10]; let best = [0, 0];
    for (let k = 0; k + 1 < ends.length; k++) if (ends[k + 1] - ends[k] > best[1] - best[0]) best = [ends[k], ends[k + 1]];
    const mid = (best[0] + best[1]) / 2, len = Math.min(280, best[1] - best[0] - 90), n = Math.round(len / STEP / 2) * 2; let i0 = 0;
    for (let i = 0; i < this.loopN; i++) if (Math.abs(this.pz[i] - b.z1) < 0.01 && Math.abs(this.px[i] - (mid + len / 2)) < 1.01) { i0 = i; break; } // the loop runs towards -x here
    const style = 'mountain', t = { index: 0, style, i0, n, i1: i0 + n, from: i0 * STEP, to: (i0 + n) * STEP, face: this.halfW + TUNNEL.face, wall: this.halfW + TUNNEL.wall, half: this.halfW + TUNNEL.wall + TUNNEL.shell, ...TUNNEL_STYLE[style] };
    for (let q = -24; q <= n + 24; q++) { const i = i0 + q, deep = Math.min(q, n - q) * STEP; if (q >= 0 && q <= n) this.tunnel[i] = 1; this.sky[i] = deep < 0 ? 1 - 0.45 * Math.exp(deep / 5) : 0.55 * Math.exp(-deep / 13); }
    return this.tunnels = [t];
  }

  // ------------------------------------------------------------ look-ups
  map() {
    this.tunnels = []; this.cell = 40; this.hash = new Map();
    for (let i = 0; i < this.loopN; i++) { const k = this.key(Math.floor(this.px[i] / 40), Math.floor(this.pz[i] / 40)); let a = this.hash.get(k); if (!a) this.hash.set(k, a = []); a.push(i); }
    // edges by line and stretch, for the grid
    this.at = [Array.from({ length: COLS + 1 }, () => []), Array.from({ length: ROWS + 1 }, () => [])]; this.out = [[], []];
    for (const e of this.edges) if (e.ramp) this.out[e.dir].push(e); else this.at[e.dir][e.line][e.seg] = e;
  }
  key(a, b) { return (a + 512) * 1024 + b + 512; }
  static slot(v, x) { let lo = 0, hi = v.length - 1; if (x < v[0]) return -1; if (x >= v[hi]) return hi; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (v[m] <= x) lo = m; else hi = m; } return lo; }

  // distance to the highway's centre line, with the nearest sample
  ringAt(x, z) {
    const b = this.ring, near = this.near ??= { i: -1, d: 1e9 }; near.i = -1; near.d = 1e9;
    if (x > b.x0 + 60 && x < b.x1 - 60 && z > b.z0 + 60 && z < b.z1 - 60 && Math.max(Math.abs(x - this.bounds.cx) - (b.x1 - b.x0) / 2, Math.abs(z - this.bounds.cz) - (b.z1 - b.z0) / 2) < -BEND) { near.d = 1e4; return near; }
    const a = Math.floor(x / 40), c = Math.floor(z / 40);
    for (let r = 1; r < 24 && near.i < 0; r = r * 2 + 1) for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const l = this.hash.get(this.key(a + i, c + j)); if (l) for (const k of l) { const d = (this.px[k] - x) ** 2 + (this.pz[k] - z) ** 2; if (d < near.d) { near.d = d; near.i = k; } } }
    near.d = Math.sqrt(near.d); return near;
  }

  // calls fn(edge, distance across) for the straight roads around a point
  around(x, z, fn) {
    const { xs, zs } = this, i = Roads.slot(xs, x), j = Roads.slot(zs, z), inX = i >= 0 && i < COLS, inZ = j >= 0 && j < ROWS;
    if (inZ) for (let k = Math.max(0, i); k <= Math.min(COLS, i + 1); k++) { const e = this.at[0][k][j]; if (e) fn(e, Math.abs(x - xs[k])); }
    if (inX) for (let k = Math.max(0, j); k <= Math.min(ROWS, j + 1); k++) { const e = this.at[1][k][i]; if (e) fn(e, Math.abs(z - zs[k])); }
    if (!inZ) for (const e of this.out[0]) if ((z - e.az) * e.tz >= 0 && (z - e.az) * e.tz <= e.len) fn(e, Math.abs(x - e.ax));
    if (!inX) for (const e of this.out[1]) if ((x - e.ax) * e.tx >= 0 && (x - e.ax) * e.tx <= e.len) fn(e, Math.abs(z - e.az));
  }

  // Which road a point belongs to. The road of the last answer is kept while the point is
  // still on it, so nothing flips to and fro in the middle of a junction.
  project(x, z, hint, out) {
    const was = hint >= 0 ? this.owner[hint] : -1; let best = null, score = 1e9;
    this.around(x, z, (e, d) => { const s = d / e.half - (e.id === was ? 0.6 : 0); if (s < score) { score = s; best = e; } });
    const r = this.ringAt(x, z); if (r.i >= 0) { const s = r.d / this.halfW - (was === 0 ? 0.6 : 0); if (s < score) { score = s; best = this.roads[0]; } }
    if (!best) { // past the end of everything: the nearest street
      let d2 = 1e18; for (const e of this.edges) { const a = Math.max(0, Math.min(e.len, (x - e.ax) * e.tx + (z - e.az) * e.tz)), d = (x - e.ax - e.tx * a) ** 2 + (z - e.az - e.tz * a) ** 2; if (d < d2) { d2 = d; best = e; } }
    }
    let i, t;
    if (best.loop) { i = r.i; t = ((x - this.px[i]) * this.tx[i] + (z - this.pz[i]) * this.tz[i]) / STEP; if (t < 0) { i = i ? i - 1 : this.loopN - 1; t += 1; } t = Math.max(0, Math.min(1, t)); }
    else { const a = Math.max(0, Math.min(best.len, (x - best.ax) * best.tx + (z - best.az) * best.tz)) / STEP, k = Math.min(best.n - 1, Math.floor(a)); i = best.i0 + k; t = a - k; }
    const j = i + 1, cx = this.px[i] + (this.px[j] - this.px[i]) * t, cz = this.pz[i] + (this.pz[j] - this.pz[i]) * t;
    out.i = i; out.t = t; out.s = (i + t) * STEP; out.y = this.drive ? this.drive(x, z) : this.height(x, z); out.grade = this.grade[i];
    out.lat = (x - cx) * (this.nx[i] + (this.nx[j] - this.nx[i]) * t) + (z - cz) * (this.nz[i] + (this.nz[j] - this.nz[i]) * t); return out;
  }
  globalNearest(x, z) { const q = this.project(x, z, -1, {}); return { i: q.i, d: Math.abs(q.lat) }; }
  wrap(i) { return i < 0 ? 0 : i >= this.N ? this.N - 1 : i; }
  wrapS(s) { return Math.max(0, Math.min(this.length - STEP * 1.001, s)); }
  pointAt(s, lat = 0, out = {}) {
    const f = this.wrapS(s) / STEP, i = Math.min(this.N - 2, Math.floor(f)), t = f - i, j = this.owner[i + 1] === this.owner[i] ? i + 1 : i;
    out.x = this.px[i] + (this.px[j] - this.px[i]) * t + this.nx[i] * lat; out.z = this.pz[i] + (this.pz[j] - this.pz[i]) * t + this.nz[i] * lat; out.y = this.height(out.x, out.z);
    let dh = this.heading[j] - this.heading[i]; if (dh > Math.PI) dh -= TAU; if (dh < -Math.PI) dh += TAU; out.heading = this.heading[i] + dh * t; out.i = i; return out;
  }

  // Distance from the edge of the asphalt: negative on the road, positive on the pavement
  // or grass beside it. Street corners are rounded. raised: beside a kerb.
  edge(x, z) {
    const E = this.E ??= { d: 0, raised: false }, ring = this.ringAt(x, z).d - this.halfW; let a = 1e4, b = 1e4, grid = false;
    this.around(x, z, (e, d) => { const v = d - e.half; if (!e.ramp) grid = true; if (e.dir) b = Math.min(b, v); else a = Math.min(a, v); });
    let d = Math.min(a, b); if (a > 0 && b > 0 && a < ROUND && b < ROUND) d = ROUND - Math.hypot(ROUND - a, ROUND - b);
    E.raised = this.inGrid(x, z) && ring > 0; E.d = Math.min(d, ring); void grid; return E;
  }
  inGrid(x, z) { const { xs, zs } = this, w = KIND.arterial.half + KIND.arterial.walk; return x > xs[0] - w && x < xs[COLS] + w && z > zs[0] - w && z < zs[ROWS] + w; }
  // the block a point lies in, or null
  blockAt(x, z) { const i = Roads.slot(this.xs, x), j = Roads.slot(this.zs, z); return i < 0 || j < 0 || i >= COLS || j >= ROWS ? null : this.blocks?.[j * COLS + i] || null; }
  get cols() { return COLS; }
  get rows() { return ROWS; }

  // ------------------------------------------------------------ what the wheels feel
  surfaceAt(i, lat, x, z) {
    if (x === undefined) return Math.abs(lat) <= this.half[i] ? SURF.ASPHALT : SURF.RUNOFF;
    const e = this.edge(x, z); if (e.d <= 0) return SURF.ASPHALT; if (!e.raised) return e.d < 1.4 || this.tunnel[i] ? SURF.RUNOFF : SURF.GRASS;
    const b = this.blockAt(x, z); if (b?.drives?.some((r) => x > r[0] && x < r[2] && z > r[1] && z < r[3])) return SURF.RUNOFF; return b && b.lawn && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 ? SURF.GRASS : SURF.RUNOFF;
  }
  surfaceHeight(surface, s, lat, x, z) {
    // by place, not by distance along a street: that jumps where the car changes streets
    if (surface === SURF.ASPHALT || x === undefined) return x === undefined ? 0 : 0.0007 * Math.sin(x * 0.61 + z * 0.55) + 0.0014 * Math.sin(x * 0.16 - z * 0.14);
    const e = this.edge(x, z), k = Math.min(1, e.d / 0.45), up = e.raised ? KERB * k * k * (3 - 2 * k) : -0.03 * k;
    return up + (surface === SURF.GRASS ? 0.003 * Math.sin(x * 0.52 + z * 0.9) + 0.0015 * Math.sin(z * 1.13 - x * 0.6) : 0);
  }
  vcurvAt(s) { return this.vcurv[this.wrap(Math.floor(s / STEP))]; }
  ceiling(i, lat) { if (!this.tunnel[i]) return Infinity; const t = this.tunnels[0], f = Math.min(1, Math.abs(lat) / t.wall); return t.spring + (t.crown - t.spring) * Math.sqrt(1 - f * f); }
  outer(i, side) { return this.tunnel[i] ? this.tunnels[0].half + 0.7 : this.halfW + 2; void side; }

  // solid things instead of barrier lines (vehicle.js)
  contacts(v, list) { this.solids.contacts(v, list); }
  barrierKind(i) { return this.solids.kind(i); }
  // the camera is pulled in front of whatever stands between it and the car
  clearSight(x, y, z, pos) { this.solids.clearSight(x, y, z, pos); }
  // and lifted over parked and moving cars (movers: set by render/life)
  overSight(x, z, pos) { let h = this.solids.overSight(x, z, pos, this.movers); if (this.knocked) h = Math.max(h, this.solids.overSight(x, z, pos, this.knocked())); return h; }
}
