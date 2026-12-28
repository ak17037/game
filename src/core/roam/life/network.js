// The ways through the city of Free Roam: lanes and turns for cars, pavements and
// crossings for people, and the traffic lights both of them obey. All of it follows from
// the city's own plan (roads.js, city.js). No three.js in here, so tools/city/life.mjs can
// run it without a browser.
import { KIND, KERB, ROUND } from '../roads.js';
import { hash } from '../../rng.js';

// Everybody keeps to the right. lane: how far from the middle of the road (m); on wide
// roads the strip along the kerb is for parking, as on narrow ones
const LANE = { street: 1.65, arterial: 1.9, ramp: 2.0, highway: 6.0 }, SPEED = { street: 10.5, arterial: 13.5, ramp: 15, highway: 24 };
const TURN = 2.5, MERGE = 15; // where a turn begins: metres before the crossing road's edge; before the ramp's axis on the highway
export const ZEBRA = ROUND + 2.1; // middle of a zebra crossing beyond the edge of the crossing road (chunk.js paints it)
export const GREEN = 14, AMBER = 2.6, CLEAR = 1.6, HALF = GREEN + AMBER + CLEAR, CYCLE = HALF * 2; // seconds of a traffic light
const N = 14; // pieces of a turn
const STEP = 1; // stations of a pavement (m)

export class Network {
  constructor(city) {
    this.city = city; this.lanes = []; this.nodes = []; this.at = new Map(); this.edges = city.edges;
    const { cols, rows, xs, zs } = city, half = (dir, line) => KIND[(dir ? city.wideZ : city.wideX)[line] ? 'arterial' : 'street'].half;
    for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) { if (i === city.park.i + 1 && j === city.park.j + 1) continue; this.node(`${i},${j}`, xs[i], zs[j], city.wideX[i] || city.wideZ[j] ? 'light' : 'stop'); }
    // ---- streets: one lane each way
    this.walks = [];
    for (const e of city.edges) {
      const cross = 1 - e.dir; let a, b, t0, t1;
      if (e.ramp) {
        const line = e.dir ? (e.ax < 0 ? 0 : cols) : (e.az < 0 ? 0 : rows); a = e.dir ? this.at.get(`${line},${e.line}`) : this.at.get(`${e.line},${line}`);
        b = this.node(`r${this.nodes.length}`, e.bx, e.bz, 'merge'); t0 = half(cross, line); t1 = city.halfW + 7.5;
      } else { a = this.at.get(e.dir ? `${e.seg},${e.line}` : `${e.line},${e.seg}`); b = this.at.get(e.dir ? `${e.seg + 1},${e.line}` : `${e.line},${e.seg + 1}`); t0 = half(cross, e.seg); t1 = half(cross, e.seg + 1); }
      const kind = e.ramp ? 'ramp' : e.kind, W = { e, trim: [t0, t1], nodes: [a, b], kind }; this.walks.push(W); e.net = W;
      // stop: from the end of the lane back to where a bumper halts, short of the painted line
      const zebra = ROUND + 0.7 + 3.5 + 0.55 - TURN;
      this.lane(kind, e, 1, a, b, t0 + TURN, e.len - t1 - (e.ramp ? 0 : TURN), e.ramp ? -3 : zebra); this.lane(kind, e, -1, b, a, t1 + (e.ramp ? 0 : TURN), e.len - t0 - TURN, zebra);
    }
    // ---- the highway, cut where the ramps meet it
    const L = city.loopN, cuts = this.nodes.filter((n) => n.type === 'merge').map((n) => { let best = 1e9; for (let i = 0; i < L; i++) { const d = (city.px[i] - n.x) ** 2 + (city.pz[i] - n.z) ** 2; if (d < best) { best = d; n.i = i; } } return n; }).sort((p, q) => p.i - q.i);
    cuts.forEach((n, k) => { const m = cuts[(k + 1) % cuts.length], from = n.i * 2 + MERGE, len = ((m.i - n.i + L) % L) * 2 - 2 * MERGE; this.lane('highway', { loop: true, from, len }, 1, n, m, 0, len, 1); this.lane('highway', { loop: true, from, len }, -1, m, n, 0, len, 1); });
    for (const n of this.nodes) n.offset = hash(Math.round(n.x), Math.round(n.z), 77) % 1000 / 1000 * CYCLE;
    this.heads(); this.o = {}; this.tmp = [];
  }
  node(key, x, z, type) { const n = { id: this.nodes.length, x, z, type, in: [], out: [], inside: [], turns: null, arms: [null, null, null, null] }; this.nodes.push(n); this.at.set(key, n); return n; }
  lane(kind, e, dir, from, to, s0, s1, stop) {
    const l = { id: this.lanes.length, lane: true, kind, e, dir, from, to, s0, len: s1 - s0, stop, speed: SPEED[kind], side: LANE[kind], cars: [], axis: e.dir ?? -1, twin: null };
    this.lanes.push(l); from.out.push(l); to.in.push(l); const t = this.lanes[l.id - 1]; if (t && t.e === e || t && e.loop && t.e.from === e.from) { l.twin = t; t.twin = l; }
    // a point in the middle, for looking lanes up by distance
    const p = this.place(l, l.len / 2, {}); l.mx = p.x; l.mz = p.z; return l;
  }

  // a place on a lane or a turn, s metres from its start
  place(g, s, o) {
    if (!g.lane) {
      const f = Math.max(0, Math.min(N, s / g.len * N)), k = Math.min(N - 1, Math.floor(f)), t = f - k, P = g.p, a = k * 4, b = a + 4; let d = P[b + 2] - P[a + 2]; if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI;
      o.x = P[a] + (P[b] - P[a]) * t; o.z = P[a + 1] + (P[b + 1] - P[a + 1]) * t; o.yaw = P[a + 2] + d * t; const over = s < 0 ? s : s > g.len ? s - g.len : 0; if (over) { o.x += Math.sin(o.yaw) * over; o.z += Math.cos(o.yaw) * over; } return o;
    }
    const e = g.e;
    if (e.loop) {
      const C = this.city, along = e.from + (g.dir > 0 ? s : e.len - s), M = C.loopN * 2, w = ((along % M) + M) % M, i = Math.min(C.loopN - 1, Math.floor(w / 2)), t = w / 2 - i, l = -g.side * g.dir, nx = C.nx[i] + (C.nx[i + 1] - C.nx[i]) * t, nz = C.nz[i] + (C.nz[i + 1] - C.nz[i]) * t;
      o.x = C.px[i] + (C.px[i + 1] - C.px[i]) * t + nx * l; o.z = C.pz[i] + (C.pz[i + 1] - C.pz[i]) * t + nz * l; o.yaw = Math.atan2(-nz * g.dir, nx * g.dir); return o;
    }
    const q = g.s0 + s, r = g.dir > 0 ? q : e.len - q, l = -g.side * g.dir; o.x = e.ax + e.tx * r + e.tz * l; o.z = e.az + e.tz * r - e.tx * l; o.yaw = Math.atan2(e.tx * g.dir, e.tz * g.dir); return o;
  }

  // ------------------------------------------------------------ turns
  // Every way through a junction, made when a car first comes near it, and which of them
  // get in each other's way.
  turnsOf(n) {
    if (n.turns) return n.turns; const T = n.turns = [], A = {}, B = {};
    for (const a of n.in) for (const b of n.out) {
      if (b === a.twin && n.out.length > 1) continue; this.place(a, a.len, A); this.place(b, 0, B);
      const fx = Math.sin(A.yaw), fz = Math.cos(A.yaw), gx = Math.sin(B.yaw), gz = Math.cos(B.yaw), cross = fz * gx - fx * gz, dot = fx * gx + fz * gz, P = new Float32Array((N + 1) * 4); // cross > 0: to the left
      let cx = (A.x + B.x) / 2, cz = (A.z + B.z) / 2; if (Math.abs(cross) > 0.3) { const t = ((B.x - A.x) * gz - (B.z - A.z) * gx) / (fx * gz - fz * gx); cx = A.x + fx * t; cz = A.z + fz * t; }
      let len = 0; for (let k = 0; k <= N; k++) { const t = k / N, u = 1 - t, x = u * u * A.x + 2 * u * t * cx + t * t * B.x, z = u * u * A.z + 2 * u * t * cz + t * t * B.z, dx = u * (cx - A.x) + t * (B.x - cx), dz = u * (cz - A.z) + t * (B.z - cz); if (k) len += Math.hypot(x - P[k * 4 - 4], z - P[k * 4 - 3]); P[k * 4] = x; P[k * 4 + 1] = z; P[k * 4 + 2] = Math.atan2(dx, dz); P[k * 4 + 3] = len; }
      const way = dot > 0.7 ? 'S' : cross > 0 ? 'L' : 'R', bend = Math.min(Math.hypot(cx - A.x, cz - A.z), Math.hypot(B.x - cx, B.z - cz)) * 0.71;
      T.push({ id: T.length, lane: false, node: n, a, b, from: a, to: b, way, p: P, len, cars: [], speed: way === 'S' ? Math.min(a.speed, b.speed) : Math.max(3.6, Math.sqrt(2.7 * bend)), prior: n.type === 'merge' && a.kind === 'highway' && way !== 'L', hits: null });
    }
    for (const t of T) t.hits = T.map((u) => u !== t && u.a !== t.a && (u.b === t.b || this.meet(t, u)));
    return T;
  }
  meet(t, u) { for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) if ((t.p[i * 4] - u.p[j * 4]) ** 2 + (t.p[i * 4 + 1] - u.p[j * 4 + 1]) ** 2 < 5.8) return true; return false; }

  // ------------------------------------------------------------ lights
  // axis 0: traffic along z, 1: along x. 0 green, 1 amber, 2 red
  light(n, axis, time) { const t = this.phase(n, axis, time); return t < GREEN ? 0 : t < GREEN + AMBER ? 1 : 2; }
  phase(n, axis, time) { return (time + n.offset + (axis ? HALF : 0)) % CYCLE; }
  // seconds for which traffic along this axis is still held; 0 while it may drive
  held(n, axis, time) { const t = this.phase(n, axis, time); return t < GREEN + AMBER ? 0 : CYCLE - t; }

  // ------------------------------------------------------------ on foot
  // A head is where a pavement meets a zebra crossing: two at either end of every street.
  // From there one can walk along the street, cross it, or go round the corner.
  heads() {
    this.feet = []; const put = (W, end, side) => {
      const e = W.e, lat = side * (e.half + 1.1), s = end ? e.len - W.trim[1] - ZEBRA : W.trim[0] + ZEBRA, h = { id: this.feet.length, W, end, side, s, lat, node: W.nodes[end], x: e.ax + e.tx * s + e.tz * lat, z: e.az + e.tz * s - e.tx * lat, ways: [] }; this.feet.push(h); (W.heads ??= {})[`${end}${side}`] = h;
      // which arm of the junction: 0 +z, 1 +x, 2 -z, 3 -x
      const ox = e.tx * (end ? -1 : 1), oz = e.tz * (end ? -1 : 1), arm = Math.abs(oz) > 0.5 ? (oz > 0 ? 0 : 2) : ox > 0 ? 1 : 3; h.arm = arm; (h.node.arms[arm] ??= {})[side * (end ? -1 : 1)] = h;
    };
    for (const W of this.walks) for (const end of W.kind === 'ramp' ? [0] : [0, 1]) for (const side of [1, -1]) put(W, end, side);
    for (const W of this.walks) {
      const H = W.heads, X = W.zebra = [null, null];
      for (const end of W.kind === 'ramp' ? [0] : [0, 1]) { const a = H[`${end}1`], b = H[`${end}-1`], x = X[end] = { kind: 'cross', a, b, W, end, len: Math.hypot(a.x - b.x, a.z - b.z), node: W.nodes[end], axis: W.e.dir, on: 0 }; a.ways.push(x); b.ways.push(x); }
      if (W.kind !== 'ramp') for (const side of [1, -1]) { const a = H[`0${side}`], b = H[`1${side}`], w = { kind: 'walk', a, b, W, side, len: b.s - a.s, lats: null }; a.ways.push(w); b.ways.push(w); (W.sides ??= {})[side] = w; }
    }
    // Round the corner. side 1 of an arm, seen from the junction, is the one turned to the
    // next arm of the list; where that street is missing the pavement runs straight on.
    for (const n of this.nodes) for (let k = 0; k < 4; k++) {
      const a = n.arms[k]?.[1]; if (!a) continue; const next = n.arms[(k + 1) & 3], b = next ? next[-1] : n.arms[(k + 2) & 3]?.[-1]; if (!b) continue;
      const ux = Math.sign(a.x - n.x + b.x - n.x), uz = Math.sign(a.z - n.z + b.z - n.z), cx = next ? n.x + ux * (Math.min(Math.abs(a.x - n.x), Math.abs(b.x - n.x)) + 1.3) : (a.x + b.x) / 2, cz = next ? n.z + uz * (Math.min(Math.abs(a.z - n.z), Math.abs(b.z - n.z)) + 1.3) : (a.z + b.z) / 2;
      const c = { kind: 'corner', a, b, cx, cz, len: 0 }; let x = a.x, z = a.z; for (let i = 1; i <= 8; i++) { const t = i / 8, u = 1 - t, X = u * u * a.x + 2 * u * t * cx + t * t * b.x, Z = u * u * a.z + 2 * u * t * cz + t * t * b.z; c.len += Math.hypot(X - x, Z - z); x = X; z = Z; } a.ways.push(c); b.ways.push(c);
    }
  }

  // Where one can walk between lamps, trees, benches and walls: the clearest line along a
  // pavement, found once per side of a street (dynamic programming over a 1 m by 20 cm grid).
  clear(w) {
    if (w.lats) return w.lats; const { e } = w.W, C = this.city, n = Math.max(2, Math.ceil(w.len / STEP) + 1), lo = e.half + 0.45, K = Math.max(4, Math.round((e.walk + 0.1 - 0.45) / 0.2) + 1), like = e.half + (e.kind === 'arterial' ? 2.45 : 1.85), cost = new Float32Array(n * K), from = new Int8Array(n * K), A = C.solids.a, list = [];
    const s0 = w.a.s, ax = e.ax + e.tx * s0, az = e.az + e.tz * s0, bx = e.ax + e.tx * w.b.s, bz = e.az + e.tz * w.b.s, m = e.half + e.walk + 2; C.solids.each(Math.min(ax, bx) - m, Math.min(az, bz) - m, Math.max(ax, bx) + m, Math.max(az, bz) + m, (i) => list.push(i));
    // solids as boxes along and across the street
    const box = []; for (const i of list) { const o = i * 8, dx = A[o] - e.ax, dz = A[o + 1] - e.az, s = dx * e.tx + dz * e.tz - s0, l = (dx * e.tz - dz * e.tx) * w.side, c = Math.abs(A[o + 4] * e.tx - A[o + 5] * e.tz), q = Math.sqrt(Math.max(0, 1 - c * c)), hs = A[o + 2] * c + A[o + 3] * q, hl = A[o + 2] * q + A[o + 3] * c; if (l + hl > lo - 0.4 && l - hl < lo + K * 0.2 + 0.4 && s + hs > -2 && s - hs < w.len + 2) box.push(s, l, hs + 0.42, hl + 0.3); }
    for (let i = 0; i < n; i++) { const s = i * w.len / (n - 1); for (let k = 0; k < K; k++) {
      const l = lo + k * 0.2; let c = ((l - like) * 0.6) ** 2; for (let b = 0; b < box.length; b += 4) { const u = box[b + 2] - Math.abs(s - box[b]), v = box[b + 3] - Math.abs(l - box[b + 1]); if (u > 0 && v > 0) c += 60 + v * 20; }
      if (i) { let best = 1e9; for (let d = -2; d <= 2; d++) { const q = k + d; if (q < 0 || q >= K) continue; const v = cost[(i - 1) * K + q] + d * d * 0.35; if (v < best) { best = v; from[i * K + k] = d; } } c += best; } else c += Math.abs(l - Math.abs(w.a.lat)) * 6; if (i === n - 1) c += Math.abs(l - Math.abs(w.b.lat)) * 6; cost[i * K + k] = c;
    } }
    let k = 0; for (let q = 1; q < K; q++) if (cost[(n - 1) * K + q] < cost[(n - 1) * K + k]) k = q; const out = new Float32Array(n); for (let i = n - 1; i >= 0; i--) { out[i] = lo + k * 0.2; k += from[i * K + k]; }
    out[0] = Math.abs(w.a.lat); out[n - 1] = Math.abs(w.b.lat); for (let r = 0; r < 2; r++) for (let i = 1; i + 1 < n; i++) out[i] = (out[i - 1] + 2 * out[i] + out[i + 1]) / 4; return w.lats = out;
  }

  // a place on a way for people, s metres from head a; up: height above the road
  step(w, s, o) {
    if (w.kind === 'corner') { const t = Math.max(0, Math.min(1, s / w.len)), u = 1 - t; o.x = u * u * w.a.x + 2 * u * t * w.cx + t * t * w.b.x; o.z = u * u * w.a.z + 2 * u * t * w.cz + t * t * w.b.z; o.up = KERB; return o; }
    if (w.kind === 'cross') { const t = s / w.len, d = Math.min(s, w.len - s); o.x = w.a.x + (w.b.x - w.a.x) * t; o.z = w.a.z + (w.b.z - w.a.z) * t; o.up = KERB * Math.max(0, Math.min(1, (1.35 - d) / 0.5)); return o; }
    const L = this.clear(w), e = w.W.e, f = Math.max(0, Math.min(L.length - 1.001, s / w.len * (L.length - 1))), i = Math.floor(f), l = (L[i] + (L[i + 1] - L[i]) * (f - i)) * w.side, q = w.a.s + s; o.x = e.ax + e.tx * q + e.tz * l; o.z = e.az + e.tz * q - e.tx * l; o.up = KERB; return o;
  }
}
