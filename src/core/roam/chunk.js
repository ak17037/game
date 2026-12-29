// One 128 m chunk of Free Roam as plain arrays: the things standing in it, ready to be
// drawn, and the meshes of its roads, pavements, lawns and paint. Runs in the worker; the
// page only hands the arrays to the graphics card. No three.js in here.
import { CHUNK, STRIDE, chunkKey, WATER } from './city.js';
import { KERB, KIND, ROUND } from './roads.js';
import { InstanceBuffer } from '../../render/scenery/expand.js';
import { noise2, hash, Rng } from '../rng.js';

const PAVE = [0.60, 0.585, 0.56], STONE = [0.74, 0.73, 0.70], YARD = [0.47, 0.465, 0.455], TILE = [0.70, 0.64, 0.57], LINE = [0.86, 0.86, 0.83], AMBER = [0.86, 0.62, 0.16], STEP = 8, SHOULDER = 10.9;

class Mesh {
  constructor(ox, oz) { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; this.ox = ox; this.oz = oz; }
  v(x, y, z, u, v, c, nx = 0, ny = 1, nz = 0) { this.p.push(x - this.ox, y, z - this.oz); this.n.push(nx, ny, nz); this.u.push(u, v); this.c.push(c[0], c[1], c[2]); return this.p.length / 3 - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  // a flat piece: its triangles face up whichever way its corners run
  up(a, b, c) { const p = this.p, k = (q) => [p[q * 3], p[q * 3 + 2]], A = k(a), B = k(b), C = k(c); if ((B[1] - A[1]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[1] - A[1]) >= 0) this.i.push(a, b, c); else this.i.push(a, c, b); }
  // corners in order around the piece: [x, y, z, u, v]
  quad(A, B, C, D, col) { const q = [A, B, C, D].map((e) => this.v(e[0], e[1], e[2], e[3], e[4], col)); this.up(q[0], q[1], q[2]); this.up(q[0], q[2], q[3]); }
  data() {
    const n = this.p.length / 3; if (!n) return null; const N = new Int8Array(n * 4), C = new Uint8Array(n * 4); let r = 0, y0 = 1e9, y1 = -1e9;
    for (let k = 0; k < n; k++) { for (let j = 0; j < 3; j++) { N[k * 4 + j] = Math.round(this.n[k * 3 + j] * 127); C[k * 4 + j] = Math.round(Math.min(1, this.c[k * 3 + j]) * 255); } C[k * 4 + 3] = 255; const y = this.p[k * 3 + 1]; y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const cy = (y0 + y1) / 2; for (let k = 0; k < n; k++) r = Math.max(r, Math.hypot(this.p[k * 3], this.p[k * 3 + 1] - cy, this.p[k * 3 + 2])); return { p: new Float32Array(this.p), n: N, u: new Float32Array(this.u), c: C, i: n < 65536 ? new Uint16Array(this.i) : new Uint32Array(this.i), cy, r };
  }
}

export class ChunkBuilder {
  constructor(city, ground, density) {
    this.city = city; this.ground = ground; this.density = density; const T = city.byTag, trees = city.protos.map((p, i) => [p, i]).filter(([p]) => p.kind === 'tree'), some = (tags) => trees.filter(([p]) => p.tags.some((t) => tags.includes(t))).map(([, i]) => i);
    this.wild = some(['park', 'garden', 'wild']); this.bushes = T.get('bush') || []; this.meadow = T.get('meadow')?.[0]; this.R = new Rng(1); this.byChunk = new Map(); this.sort();
  }

  // which roads and junctions touch which chunk
  sort() {
    const C = this.city, put = (x0, z0, x1, z1, what, id) => { for (let a = Math.floor(x0 / CHUNK); a <= Math.floor(x1 / CHUNK); a++) for (let b = Math.floor(z0 / CHUNK); b <= Math.floor(z1 / CHUNK); b++) { const k = chunkKey(a, b); let e = this.byChunk.get(k); if (!e) this.byChunk.set(k, e = { edges: [], nodes: [], blocks: [], ring: [] }); e[what].push(id); } };
    for (const e of C.edges) { const m = e.half + e.walk + 1; put(Math.min(e.ax, e.bx) - m, Math.min(e.az, e.bz) - m, Math.max(e.ax, e.bx) + m, Math.max(e.az, e.bz) + m, 'edges', e); }
    for (let i = 0; i <= C.cols; i++) for (let j = 0; j <= C.rows; j++) if (!(i === C.park.i + 1 && j === C.park.j + 1)) put(C.xs[i], C.zs[j], C.xs[i], C.zs[j], 'nodes', [i, j]);
    for (const b of C.blocks) put(b.x0, b.z0, b.x1, b.z1, 'blocks', b);
    for (let i = 0; i < C.loopN; i += 4) put(C.px[i + 2] ?? C.px[i], C.pz[i + 2] ?? C.pz[i], C.px[i + 2] ?? C.px[i], C.pz[i + 2] ?? C.pz[i], 'ring', i);
    // how far the arms of a junction are cut back: the crossing road's own half width
    const wideAt = (dir, line) => KIND[(dir ? C.wideZ : C.wideX)[line] ? 'arterial' : 'street'];
    for (const e of C.edges) { const cross = 1 - e.dir; if (e.ramp) { const line = e.dir ? (e.ax < 0 ? 0 : C.cols) : (e.az < 0 ? 0 : C.rows); e.trimA = wideAt(cross, line).half; e.trimB = SHOULDER; e.walkA = 0; } else { const a = wideAt(cross, e.seg), b = wideAt(cross, e.seg + 1); e.trimA = a.half; e.trimB = b.half; e.walkA = a.walk; e.walkB = b.walk; } }
  }

  build(cx, cz) {
    const C = this.city, x0 = cx * CHUNK, z0 = cz * CHUNK, ox = x0 + CHUNK / 2, oz = z0 + CHUNK / 2, k = chunkKey(cx, cz), own = this.byChunk.get(k), M = this.M = { road: new Mesh(ox, oz), walk: new Mesh(ox, oz), paint: new Mesh(ox, oz), lawn: new Mesh(ox, oz) };
    this.inside = (x, z) => x >= x0 && x < x0 + CHUNK && z >= z0 && z < z0 + CHUNK;
    if (own) { for (const e of own.edges) this.street(e); for (const [i, j] of own.nodes) this.junction(i, j); for (const b of own.blocks) this.pad(b); for (const i of own.ring) this.loop(i); }
    const out = new InstanceBuffer(320), plan = C.chunks.get(k), rad = C.radius, P = C.protos; let top = -1e9;
    if (plan) for (let a = plan.items, q = 0; q < a.length; q += STRIDE) { const p = a[q], pr = P[p], s = Math.max(a[q + 5], a[q + 7], pr.kind === 'fence' || pr.kind === 'cable' ? 0 : a[q + 6]); out.push(p, a[q + 1], a[q + 2], a[q + 3], a[q + 4], a[q + 5], a[q + 6], a[q + 7], a[q + 8], a[q + 9], a[q + 10], a[q + 11], a[q + 12], a[q + 13], a[q + 14], rad[p] * s); top = Math.max(top, a[q + 2] + pr.h * a[q + 6]); }
    this.bank(out); top = Math.max(top, this.woods(cx, cz, out)); const n = out.n, y = this.ground.height(ox, oz), meshes = {}; for (const m in M) { const d = M[m].data(); if (d) meshes[m] = d; }
    return { cx, cz, x: ox, z: oz, y, top: Math.max(top, y + 3), buf: { n, p: out.p.slice(0, n), m: out.m.slice(0, n * 12), c: out.c.slice(0, n * 3), u: out.u.slice(0, n * 2), r: out.r.slice(0, n) }, meshes };
  }

  y(x, z, up = 0) { return this.city.height(x, z) + up; }
  // a strip along a straight road, from lateral l0 to l1
  strip(mesh, e, s0, s1, l0, l1, up, col, { cols = 1, uv = 4, step = STEP } = {}) {
    if (s1 - s0 < 0.05) return; const n = Math.max(1, Math.ceil((s1 - s0) / step)), w = (s1 - s0) / n;
    for (let k = 0; k < n; k++) {
      const a = s0 + k * w, b = a + w, m = (a + b) / 2, lm = (l0 + l1) / 2; if (!this.inside(e.ax + e.tx * m + e.tz * lm, e.az + e.tz * m - e.tx * lm)) continue;
      for (let c = 0; c < cols; c++) { const la = l0 + (l1 - l0) * c / cols, lb = l0 + (l1 - l0) * (c + 1) / cols, at = (s, l) => { const x = e.ax + e.tx * s + e.tz * l, z = e.az + e.tz * s - e.tx * l; return [x, this.y(x, z, up), z, l / uv, s / uv]; }; mesh.quad(at(a, la), at(b, la), at(b, lb), at(a, lb), col); }
    }
  }
  // the upright face of a kerb; out: which way it looks, as (x, z)
  face(x0, z0, x1, z1, lo, hi, nx, nz, col) {
    const m = this.M.walk, a = m.v(x0, this.y(x0, z0, lo), z0, 0, 0, col, nx, 0, nz), b = m.v(x1, this.y(x1, z1, lo), z1, 1, 0, col, nx, 0, nz), c = m.v(x1, this.y(x1, z1, hi), z1, 1, 1, col, nx, 0, nz), d = m.v(x0, this.y(x0, z0, hi), z0, 0, 1, col, nx, 0, nz);
    if ((x1 - x0) * nz - (z1 - z0) * nx > 0) { m.tri(a, b, c); m.tri(a, c, d); } else { m.tri(a, c, b); m.tri(a, d, c); }
  }
  kerbLine(e, s0, s1, side) {
    const M = this.M, l = side * e.half, n = Math.max(1, Math.ceil((s1 - s0) / STEP)), w = (s1 - s0) / n, X = (s, q) => e.ax + e.tx * s + e.tz * q, Z = (s, q) => e.az + e.tz * s - e.tx * q;
    for (let k = 0; k < n; k++) { const a = s0 + k * w, b = a + w; if (this.inside(X((a + b) / 2, l), Z((a + b) / 2, l))) this.face(X(a, l), Z(a, l), X(b, l), Z(b, l), -0.03, KERB, -e.tz * side, e.tx * side, STONE); }
    this.strip(M.walk, e, s0, s1, l, l + side * 0.24, KERB, STONE);
  }

  street(e) {
    const M = this.M, H = e.half, s0 = e.trimA, s1 = e.len - e.trimB, wide = e.kind === 'arterial';
    this.strip(M.road, e, s0, s1, -H, H, 0, [1, 1, 1], { cols: 2 });
    if (!e.ramp) for (const side of [1, -1]) { const a = s0 + e.walkA, b = s1 - e.walkB; this.kerbLine(e, a, b, side); this.strip(M.walk, e, a, b, side * (H + 0.24), side * (H + e.walk), KERB, PAVE); }
    else for (const side of [1, -1]) this.strip(M.walk, e, s0 + 4.2, s1, side * H, side * (H + 0.9), 0.0, YARD);
    // ---- paint
    const a = s0 + (e.ramp ? 6 : ROUND + 4.6), b = s1 - (e.ramp ? 3 : ROUND + 4.6), P = M.paint, line = (l, w, col, on = 0, off = 0) => { if (!on) { this.strip(P, e, a, b, l - w / 2, l + w / 2, 0.012, col, { step: 16 }); return; } for (let s = a + 2; s + on < b; s += on + off) this.strip(P, e, s, s + on, l - w / 2, l + w / 2, 0.012, col); };
    if (wide) { line(0.16, 0.12, AMBER); line(-0.16, 0.12, AMBER); for (const l of [3.75, 7.7]) { line(l, 0.13, LINE, l < 5 ? 3 : 1.4, l < 5 ? 6 : 1.6); line(-l, 0.13, LINE, l < 5 ? 3 : 1.4, l < 5 ? 6 : 1.6); } if (e.ramp) { line(H - 0.35, 0.14, LINE); line(-H + 0.35, 0.14, LINE); } } else line(0, 0.12, LINE, 3, 5);
    for (const [s, d] of e.ramp ? [[s0 + ROUND + 1, 1], [s1 - 1.2, 0]] : [[s0 + ROUND + 0.7, 1], [s1 - ROUND - 0.7, -1]]) { // zebra, then the stop line of the lane that arrives
      if (d) for (let l = -H + 0.5; l < H - 0.4; l += 1.05) this.strip(P, e, Math.min(s, s + d * 2.8), Math.max(s, s + d * 2.8), l, l + 0.52, 0.012, LINE);
      const q = d ? s + d * 3.5 : s, half = d < 0 || !d ? [-H + 0.3, -0.3] : [0.3, H - 0.3]; this.strip(P, e, q - 0.18, q + 0.18, half[0], half[1], 0.012, LINE);
    }
  }

  // carriageway of a crossing and the pavement around its corners
  junction(i, j) {
    const C = this.city, M = this.M, x = C.xs[i], z = C.zs[j], kx = KIND[C.wideX[i] ? 'arterial' : 'street'], kz = KIND[C.wideZ[j] ? 'arterial' : 'street'], wx = kx.half, wz = kz.half, Wx = kx.walk, Wz = kz.walk;
    const has = { n: C.at[0][i][j] || (j === C.rows && C.wideX[i] && i > 0 && i < C.cols), s: C.at[0][i][j - 1] || (j === 0 && C.wideX[i] && i > 0 && i < C.cols), e: C.at[1][j][i] || (i === C.cols && C.wideZ[j] && j > 0 && j < C.rows), w: C.at[1][j][i - 1] || (i === 0 && C.wideZ[j] && j > 0 && j < C.rows) };
    const inn = this.inside; this.inside = () => true; const pt = (a, b, up) => { const X = x + a, Z = z + b; return [X, this.y(X, Z, up), Z, X / 4, Z / 4]; }, rect = (m, a0, b0, a1, b1, up, col) => m.quad(pt(a0, b0, up), pt(a1, b0, up), pt(a1, b1, up), pt(a0, b1, up), col);
    rect(M.road, -wx, -wz, 0, 0, 0, [1, 1, 1]); rect(M.road, 0, -wz, wx, 0, 0, [1, 1, 1]); rect(M.road, -wx, 0, 0, wz, 0, [1, 1, 1]); rect(M.road, 0, 0, wx, wz, 0, [1, 1, 1]);
    for (const a of [1, -1]) for (const b of [1, -1]) {
      const V = b > 0 ? has.n : has.s, H = a > 0 ? has.e : has.w;
      if (V && H) {
        rect(M.road, a * wx, b * wz, a * (wx + ROUND), b * (wz + ROUND), -0.004, [1, 1, 1]); const w = M.walk, far = w.v(...pt(a * (wx + Wx), b * (wz + Wz), KERB), PAVE), ring = [], arc = []; ring.push(pt(a * wx, b * (wz + Wz), KERB));
        for (let k = 0; k <= 6; k++) { const t = k / 6 * Math.PI / 2, u = wx + ROUND - ROUND * Math.cos(t), v = wz + ROUND - ROUND * Math.sin(t); arc.push([a * u, b * v]); ring.push(pt(a * u, b * v, KERB)); } ring.push(pt(a * (wx + Wx), b * wz, KERB));
        const id = ring.map((q) => w.v(...q, PAVE)); for (let k = 0; k + 1 < id.length; k++) w.up(far, id[k], id[k + 1]);
        for (let k = 0; k < 6; k++) { const [u0, v0] = arc[k], [u1, v1] = arc[k + 1], mu = (u0 + u1) / 2 - a * (wx + ROUND), mv = (v0 + v1) / 2 - b * (wz + ROUND), l = Math.hypot(mu, mv); this.face(x + u0, z + v0, x + u1, z + v1, -0.03, KERB, mu / l, mv / l, STONE); }
        // the kerb's last stretch on either side of the arc
        this.face(x + a * wx, z + b * (wz + ROUND), x + a * wx, z + b * (wz + Wz), -0.03, KERB, -a, 0, STONE); this.face(x + a * (wx + ROUND), z + b * wz, x + a * (wx + Wx), z + b * wz, -0.03, KERB, 0, -b, STONE);
      } else {
        if (!H) { rect(M.walk, a * wx, 0, a * (wx + Wx), b * (wz + (V || !V ? Wz : 0)), KERB, PAVE); this.face(x + a * wx, z, x + a * wx, z + b * (V ? wz + Wz : wz), -0.03, KERB, -a, 0, STONE); }
        if (!V) { rect(M.walk, 0, b * wz, a * (H ? wx + Wx : wx), b * (wz + Wz), KERB, PAVE); this.face(x, z + b * wz, x + a * (H ? wx + Wx : wx), z + b * wz, -0.03, KERB, 0, -b, STONE); }
      }
    }
    this.inside = inn;
  }

  // the ground of a block: paving, yard, lawn or car park, cut along the edges between them
  pad(b) {
    const C = this.city, M = this.M, P = C.lawnRect, big = b.x0 >= P[0] - 1 && b.x1 <= P[2] + 1 && b.z0 >= P[1] - 1 && b.z1 <= P[3] + 1, mx = (b.x0 + b.x1) / 2, mz = (b.z0 + b.z1) / 2, cuts = (lo, hi, more) => { const v = [lo, hi, ...more.filter((q) => q > lo && q < hi)].sort((p, q) => p - q), out = [v[0]], gap = big ? 5 : 13; for (let k = 1; k < v.length; k++) { const n = Math.ceil((v[k] - v[k - 1]) / gap); for (let q = 1; q <= n; q++) out.push(v[k - 1] + (v[k] - v[k - 1]) * q / n); } return out; };
    const A = b.asphalt, V = b.drives || (A ? [A] : []), cx = cuts(b.x0, b.x1, [...(b.paths ? [mx - 2, mx + 2] : []), ...(b.drives ? [mx - 1.2, mx + 1.2] : []), ...V.flatMap((r) => [r[0], r[2]])]), cz = cuts(b.z0, b.z1, [...(b.paths ? [mz - 2, mz + 2] : []), ...(b.drives ? [mz - 1.2, mz + 1.2] : []), ...V.flatMap((r) => [r[1], r[3]])]);
    const y = (x, z) => { const h = this.y(x, z, KERB); if (!big) return h; const d = C.lakeAt(x, z); if (d > 2.2) return h; const t = Math.max(0, Math.min(1, (d - 1.7) / 0.5)), g = Math.min(h, this.ground.height(x, z)); return g + (h - g) * t * t * (3 - 2 * t); };
    for (let k = 0; k + 1 < cx.length; k++) for (let q = 0; q + 1 < cz.length; q++) {
      const x0 = cx[k], x1 = cx[k + 1], z0 = cz[q], z1 = cz[q + 1], x = (x0 + x1) / 2, z = (z0 + z1) / 2; if (!this.inside(x, z)) continue; if (big && C.lakeAt(x, z) < 1.7) continue;
      const path = b.paths ? Math.abs(x - mx) < 2 || Math.abs(z - mz) < 2 : b.drives && (Math.abs(x - mx) < 1.2 || Math.abs(z - mz) < 1.2) && Math.abs(x - mx) < 12 && Math.abs(z - mz) < 15, park = V.some((r) => x > r[0] && x < r[2] && z > r[1] && z < r[3]), at = (X, Z) => [X, y(X, Z), Z, X / 4, Z / 4];
      (park ? M.road : b.lawn && !path ? M.lawn : M.walk).quad(at(x0, z0), at(x1, z0), at(x1, z1), at(x0, z1), park ? [0.93, 0.93, 0.93] : b.lawn && !path ? [1, 1, 1] : path || b.zone === 'plaza' ? TILE : YARD);
    }
    if (A) for (let z = A[1] + 4; z < A[3] - 3; z += 9.5) for (let x = A[0] + 1.55; x < A[2] - 1; x += 2.9) if (this.inside(x, z)) M.paint.quad([x - 0.05, this.y(x, z, KERB + 0.012), z - 2.4, 0, 0], [x + 0.05, this.y(x, z, KERB + 0.012), z - 2.4, 0, 0], [x + 0.05, this.y(x, z, KERB + 0.012), z + 2.4, 0, 0], [x - 0.05, this.y(x, z, KERB + 0.012), z + 2.4, 0, 0], LINE);
  }

  // four samples of the highway
  loop(i0) {
    const C = this.city, M = this.M, n = Math.min(4, C.loopN - i0), at = (i, l, up) => { const x = C.px[i] + C.nx[i] * l, z = C.pz[i] + C.nz[i] * l; return [x, this.y(x, z, up), z, l / 4, i * 2 / 4]; }, band = (m, a, b, l0, l1, up, col) => m.quad(at(a, l0, up), at(b, l0, up), at(b, l1, up), at(a, l1, up), col);
    for (let k = 0; k < n; k += 2) { const a = i0 + k, b = Math.min(C.loopN, a + 2); for (const [p, q] of [[-SHOULDER, -4.2], [-4.2, 0], [0, 4.2], [4.2, SHOULDER]]) band(M.road, a, b, p, q, 0, [1, 1, 1]); for (const l of [-0.18, 0.18]) band(M.paint, a, b, l - 0.07, l + 0.07, 0.012, AMBER); for (const l of [-7.95, 7.95]) band(M.paint, a, b, l - 0.09, l + 0.09, 0.012, LINE); }
    if (i0 % 8 === 0) for (const l of [-4.1, 4.1]) band(M.paint, i0, i0 + 2, l - 0.07, l + 0.07, 0.012, LINE);
  }

  // reeds along the shore of the park's lake, in clumps with gaps
  bank(out) {
    const C = this.city, L = C.lake, reed = C.byTag.get('reed')?.[0]; if (reed === undefined || !L || !this.inside) return; const c = Math.cos(L.yaw), s = Math.sin(L.yaw);
    for (let k = 0; k < 150; k++) {
      const a = k / 150 * Math.PI * 2, r = hash(k, 7, C.seed) % 1000 / 1000; if (noise2(Math.cos(a) * 3 + 9, Math.sin(a) * 3 + 9, C.ns + 31) < 0.47) continue;
      const at = (m) => { const u = Math.cos(a) * L.r * m, v = Math.sin(a) * L.r * L.squash * m; return [L.x + u * c - v * s, L.z + u * s + v * c]; }; let m = 1, [x, z] = at(1); for (let i = 0; i < 4; i++) { m *= (1.0 + r * 0.24) / C.lakeAt(x, z); [x, z] = at(m); }
      if (!this.inside(x, z)) continue; const y = this.ground.height(x, z), g = 0.75 + r * 0.5; if (y < L.level - 0.35) continue; out.push(reed, x, y - 0.05, z, r * 50, g, g, g, 0, 0, 0.62, 0.72, 0.46, 0, 0, C.radius[reed] * g);
    }
  }

  // trees and bushes on the open land outside the streets
  woods(cx, cz, out) {
    const C = this.city, g = this.ground, R = this.R.seed(hash(C.seed, cx + 500, cz + 500)), x0 = cx * CHUNK, z0 = cz * CHUNK, n = 14, q = CHUNK / n, T = C.tunnels[0], b = C.ring; let top = -1e9;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = x0 + (i + R.next()) * q, z = z0 + (j + R.next()) * q, roll = R.next(), kind = R.next(), size = R.next(); if (C.inGrid(x, z)) continue; const w = noise2(x / 95, z / 95, 11 + C.ns), far = Math.max(b.x0 - x, x - b.x1, z - b.z1); if (far > 420) continue;
      if (roll > (w > 0.55 ? 0.8 : w > 0.4 ? 0.42 : 0.20) * Math.min(1.15, this.density) || C.edge(x, z).d < 8) continue; const y = g.height(x, z); if (y < WATER + 1.8) continue;
      const u = T ? x - C.px[T.i0] : 0, v = Math.abs(z - b.z1); if (T && v < 34 && u < 22 && u > C.px[T.i1] - C.px[T.i0] - 22 && (u > -16 || u < C.px[T.i1] - C.px[T.i0] + 16 || v < 14)) continue;
      if (kind > 0.80 && w < 0.52 && this.meadow !== undefined) { const m = 0.8 + size * 0.6, v = 0.55 + roll * 0.5; out.push(this.meadow, x, y - 0.03, z, kind * 60, m, m, m, 0, 0, v * 0.95, v, v * 0.6, 0, 0, C.radius[this.meadow] * m); continue; }
      const bush = kind < 0.22 && this.bushes.length, list = bush ? this.bushes : this.wild, p = list[(hash(Math.floor(x / 40), Math.floor(z / 40), 3) + (kind > 0.75 ? 1 : 0)) % list.length], pr = C.protos[p], s = bush ? 0.6 + size * 0.7 : 0.62 + size * 0.5, t = C.leaf(R, x, z);
      out.push(p, x, y - 0.15, z, kind * 6.28, s, s * (0.9 + roll * 0.25), s, 0, 0, t[0], t[1], t[2], 0, 0, C.radius[p] * s); top = Math.max(top, y + pr.h * s * 1.1);
    }
    return top;
  }
}

// Ground plants around the camera: 24 m tiles, made on the page. kinds: lists of prototypes
// (turf, bloom, high, fern, and what lies about: leaves, cover, pebbles). Lawns in town are mown;
// outside, grass grows high, flowers stand in drifts and ferns under the trees.
export function tufts(city, ground, kinds, cx, cz, out, size, density, R) {
  R.seed(hash(city.seed ^ 77, cx, cz)); const n = 15, k = size / n, x0 = cx * size, z0 = cz * size;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = x0 + (i + R.next()) * k, z = z0 + (j + R.next()) * k, roll = R.next(), t = R.next(), w = noise2(x / 9, z / 9, 23 + city.ns), town = city.inGrid(x, z); if (roll > (town ? 0.5 : 0.62) * density * (0.45 + w * 1.1)) continue;
    let y, park = false; if (town) { const b = city.blockAt(x, z); if (!b || !b.lawn || x < b.x0 + 0.6 || x > b.x1 - 0.6 || z < b.z0 + 0.6 || z > b.z1 - 0.6 || !city.free(b, x, z, 0.6) || b.drives?.some((r) => x > r[0] - 0.6 && x < r[2] + 0.6 && z > r[1] - 0.6 && z < r[3] + 0.6)) continue; if (b.paths && (Math.abs(x - (b.x0 + b.x1) / 2) < 2.9 || Math.abs(z - (b.z0 + b.z1) / 2) < 2.9)) continue; park = b.zone === 'park'; if (park && city.lakeAt(x, z) < 2.25) continue; y = city.height(x, z) + KERB; }
    else { if (city.edge(x, z).d < 3.6) continue; y = ground.height(x, z); if (y < WATER + 1.6) continue; }
    const h = town ? (X, Z) => city.height(X, Z) + KERB : (X, Z) => ground.height(X, Z), sx = h(x + 1, z) - y, sz = h(x, z + 1) - y, a = t * 50, ca = Math.cos(a), sa = Math.sin(a), q = t * 7.31 % 1, lie = roll * 91.7 % 1, drift = noise2(x / 13, z / 13, 71 + city.ns), wood = noise2(x / 95, z / 95, 11 + city.ns);
    let kind = 'turf'; if (kinds.fern.length && !town && wood > 0.55 && q < 0.4) kind = 'fern'; else if (drift > (town ? 0.66 : 0.58) && q < (town ? 0.3 : 0.5)) kind = 'bloom'; else if (!town && q > 0.62) kind = 'high';
    const l = kinds[kind].length ? kinds[kind] : kinds.turf, s = (town ? 0.72 : 0.88) + (t * 3.7 % 1) * 0.35, v = 0.46 + roll * 0.2, dry = 0.72 * (0.92 + 0.16 * noise2(x / 31, z / 31, 5 + city.ns));
    out.push(l[Math.floor(t * 991) % l.length], x, y - 0.01, z, a, s, s * (town ? 0.85 : 1.1), s, sx * ca - sz * sa, sx * sa + sz * ca, v * dry, v, v * 0.66, 0, 0, 1.3 * s);
    // fallen leaves under trees, small plants and pebbles in the open
    const lying = (wood > 0.5 || park) && lie < 0.10 ? 'leaves' : !town && lie > 0.93 ? 'cover' : !town && lie > 0.88 && drift < 0.45 ? 'pebbles' : null, L = lying && kinds[lying]; if (!L?.length) continue;
    const c = lying === 'leaves' ? [0.95 + lie * 4, 0.62 + lie * 2, 0.34] : lying === 'cover' ? [0.32, 0.40, 0.22] : [0.9, 0.88, 0.84], X = x + ca * 0.9, Z = z + sa * 0.9; if (town && !city.free(city.blockAt(X, Z) || city.blocks[0], X, Z, 0.6)) continue; out.push(L[0], X, h(X, Z) + 0.012, Z, a, s, s, s, sx * ca - sz * sa, sx * sa + sz * ca, c[0], c[1], c[2], 0, 0, 1.3 * s);
  }
  return out;
}
