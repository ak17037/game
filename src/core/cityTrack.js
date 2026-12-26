// A street circuit grown from the world seed. The town's street grid is made
// first; the circuit is the outline of a cluster of its blocks, so the race runs
// along real streets and the other streets continue into the town (scenery/city.js
// reads the same grid).
import { stream, cityCharacter, cityName, streamSeed } from './seed.js';
import { noise2 } from './rng.js';
import { Track } from './track.js';

const COLS = 7, ROWS = 8;

function grid(seed) {
  const R = stream(seed, 'streets'), ch = cityCharacter(seed), line = (n) => { const a = [0]; for (let k = 0; k < n; k++) a.push(a[k] + ch.spacing * R.range(1.38, 1.95)); const m = (a[0] + a[n]) / 2; return a.map((v) => v - m); };
  const xs = line(COLS), zs = line(ROWS), bend = R.range(8, 26), l1 = R.range(420, 760), l2 = R.range(420, 760), p1 = R.next() * 6.28, p2 = R.next() * 6.28;
  // the whole grid leans and bends a little: no town is a perfect chessboard
  const warp = (x, z) => [x + Math.sin(z / l1 * 6.283 + p1) * bend, z + Math.sin(x / l2 * 6.283 + p2) * bend * 0.8];
  const hill = R.range(2.5, 9), sh = streamSeed(seed, 'hills') & 4095;
  const elevation = (x, z) => hill * 2 * (noise2(x / 520 + 40, z / 520 + 40, sh) - 0.35);
  return { xs, zs, warp, elevation, ch };
}

// outline of a set of blocks as a list of grid corners, clockwise or not as it falls
function outline(on) {
  const next = new Map(), has = (i, j) => on.has(j * COLS + i), key = (i, j) => j * (COLS + 1) + i, add = (a, b) => { if (next.has(a)) return false; next.set(a, b); return true; };
  for (const c of on) {
    const i = c % COLS, j = (c - i) / COLS; let ok = true;
    if (!has(i, j - 1)) ok = add(key(i, j), key(i + 1, j)) && ok;
    if (!has(i + 1, j)) ok = add(key(i + 1, j), key(i + 1, j + 1)) && ok;
    if (!has(i, j + 1)) ok = add(key(i + 1, j + 1), key(i, j + 1)) && ok;
    if (!has(i - 1, j)) ok = add(key(i, j + 1), key(i, j)) && ok;
    if (!ok) return null; // two blocks touching only at a corner
  }
  const start = next.keys().next().value, loop = []; let k = start;
  do { loop.push(k); k = next.get(k); } while (k !== start && loop.length < 200);
  if (loop.length !== next.size) return null; // a hole
  const pt = (q) => [q % (COLS + 1), Math.floor(q / (COLS + 1))];
  // keep only the corners
  return loop.map(pt).filter((p, n, all) => { const a = all[(n - 1 + all.length) % all.length], b = all[(n + 1) % all.length]; return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]); });
}

function attempt(seed, salt) {
  const G = grid(seed), R = stream(seed, 'circuit', salt), on = new Set(), at = (i, j) => j * COLS + i;
  // a column of blocks gives the main straight, then blocks grow from its edges
  const c0 = 1 + R.int(COLS - 2), r0 = 1 + R.int(ROWS - 5); for (let j = 0; j < 4; j++) on.add(at(c0, r0 + j));
  const want = 8 + R.int(6);
  for (let g = 0; g < 400 && on.size < want; g++) {
    const all = [...on], q = all[R.int(all.length)], i = q % COLS, j = (q - i) / COLS, d = R.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), a = i + d[0], b = j + d[1];
    if (a < 0 || b < 0 || a >= COLS || b >= ROWS || on.has(at(a, b))) continue;
    on.add(at(a, b)); if (!outline(on)) on.delete(at(a, b));
  }
  let loop = outline(on); if (!loop || loop.length < 8) return null;
  if (R.chance(0.5)) loop.reverse();
  const P = loop.map(([i, j]) => [G.xs[i], G.zs[j]]), n = P.length, len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  // the longest side carries the start line and the pits
  let best = 0; for (let k = 0; k < n; k++) if (len(P[k], P[(k + 1) % n]) > len(P[best], P[(best + 1) % n])) best = k;
  const A = P[best], Z = P[(best + 1) % n], L = len(A, Z); if (L < 590) return null;
  const dir = [(Z[0] - A[0]) / L, (Z[1] - A[1]) / L], s0 = Math.max(255, L * 0.46), pts = [], push = (x, z) => { const [a, b] = G.warp(x, z); pts.push([a, b, G.elevation(a, b)]); };
  for (const d of [0, 110, 220]) if (s0 + d < L - 95) push(A[0] + dir[0] * (s0 + d), A[1] + dir[1] * (s0 + d));
  for (let q = 1; q <= n; q++) {
    const c = P[(best + q) % n], p = P[(best + q - 1) % n], m = P[(best + q + 1) % n], la = len(p, c), lb = len(c, m), r = Math.min(R.pick([24, 28, 34, 44, 62]), la * 0.42, lb * 0.42);
    const u = [(c[0] - p[0]) / la, (c[1] - p[1]) / la], v = [(m[0] - c[0]) / lb, (m[1] - c[1]) / lb];
    // a point every so often keeps long sides on the bent grid line
    if (q > 1) for (let d = 130; d < la - 120; d += 110) push(p[0] + u[0] * d, p[1] + u[1] * d);
    for (const t of [0, 0.5, 1]) { const w = 1 - t; push(w * w * (c[0] - u[0] * r) + 2 * w * t * c[0] + t * t * (c[0] + v[0] * r), w * w * (c[1] - u[1] * r) + 2 * w * t * c[1] + t * t * (c[1] + v[1] * r)); }
  }
  for (const d of [250, 125]) if (s0 - d > 90) push(A[0] + dir[0] * (s0 - d), A[1] + dir[1] * (s0 - d));
  return { G, pts };
}

const memo = new Map();
export function cityCircuit(seed) {
  if (memo.has(seed)) return memo.get(seed);
  const name = cityName(seed), ch = cityCharacter(seed), base = {
    id: 'seedline', country: ch.name, theme: 'city', generated: true, seed, width: 12.5, barrier: 3.4, hills: 0, defaultTime: ['golden', 'night', 'noon', 'morning'][stream(seed, 'time').int(4)], startIndex: 0, street: true,
    name: `${name} Street Circuit`, description: `Grown from world seed ${seed}: ${ch.name.toLowerCase()}, with its own streets, districts, tunnels and circuit. Another seed builds another city.`,
  };
  for (let salt = 0; salt < 80; salt++) {
    const a = attempt(seed, salt); if (!a) continue;
    const def = { ...base, points: a.pts, elevation: a.G.elevation, grid: { xs: a.G.xs, zs: a.G.zs, warp: a.G.warp } }, t = new Track(def);
    if (t.length < 2300 || t.length > 5200 || !sound(t)) continue;
    def.laps = Math.max(3, Math.round(15000 / t.length)); def.tunnels = tunnels(t, seed);
    memo.set(seed, def); return def;
  }
  // every number has to give a city: borrow the circuit of a neighbour
  const def = cityCircuit(streamSeed(seed, 'fallback')); return { ...def, ...base };
}

// drivable: no kink, no stretch closer to another than two barriers and a wall need
function sound(t) {
  for (let i = 0; i < t.N; i++) if (Math.abs(t.curv[i]) > 1 / 13) return false;
  for (let s = t.pit.entry - 10; s < t.pit.exit + 10; s += 4) if (Math.abs(t.curv[t.wrap(Math.round(t.wrapS(s) / t.ds))]) > 0.004) return false;
  for (let i = 0; i < t.N; i += 6) for (let j = i + 90; j < t.N - 90 + Math.min(i, 90); j += 6) if (j - i < t.N - 90 && (t.px[i] - t.px[j]) ** 2 + (t.pz[i] - t.pz[j]) ** 2 < 62 * 62) return false;
  return true;
}

function tunnels(t, seed) {
  const R = stream(seed, 'tunnels'), out = [], want = 2 + R.int(2), L = t.length;
  for (let k = 0; k < 160 && out.length < want; k++) {
    const len = out.length === 0 ? R.range(190, 330) : R.pick([R.range(62, 95), R.range(110, 170)]), from = R.range(330, L - 300 - len), to = from + len;
    if (out.some((o) => from < o.to + 190 && to > o.from - 190)) continue;
    let bend = 0, mouth = 0; for (let s = from - 40; s < to + 40; s += 4) { const c = Math.abs(t.curv[t.wrap(Math.round(s / t.ds))]); bend = Math.max(bend, c); if (s < from + 16 || s > to - 16) mouth = Math.max(mouth, c); }
    if (bend > 1 / 34 || mouth > 0.006) continue; // portals stand on a straight
    out.push({ from, to, style: len > 180 ? 'highway' : len < 100 ? 'underpass' : R.pick(['underpass', 'highway']) });
  }
  return out;
}
