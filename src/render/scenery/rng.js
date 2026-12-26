// Seeded randomness. A chunk's contents depend only on (world seed, chunk
// coordinates), never on the order chunks load in, so the world is identical
// after every reload and every unload/reload of a chunk.
export function hash(a, b = 0, c = 0) {
  let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647 ^ 0x5bd1e995);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return Math.imul(h, 2246822519) >>> 0;
}

export class Rng {
  constructor(seed = 1) { this.seed(seed); }
  seed(s) { this.s = s >>> 0; return this; }
  // mulberry32
  next() {
    this.s = (this.s + 0x6d2b79f5) | 0;
    let t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(a, b) { return a + (b - a) * this.next(); }
  int(n) { return Math.floor(this.next() * n); }
  chance(p) { return this.next() < p; }
  pick(list) { return list[Math.floor(this.next() * list.length)]; }
  // list of [value, weight]
  weighted(list) {
    let t = 0;
    for (const e of list) t += e[1];
    let r = this.next() * t;
    for (const e of list) { r -= e[1]; if (r <= 0) return e[0]; }
    return list[list.length - 1][0];
  }
}

// Smooth value noise in 0..1, period-free, for woodland and district masks.
export function noise2(x, z, seed = 0) {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi;
  const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  const h = (i, j) => hash(i, j, seed) / 4294967296;
  const a = h(xi, zi), b = h(xi + 1, zi), c = h(xi, zi + 1), d = h(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
