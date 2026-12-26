// Streams square tiles of instance data around the camera. Tiles are generated
// nearest-first within a per-frame time budget, slightly ahead of travel, and
// their buffers are recycled when they fall behind.
import { InstanceBuffer } from './expand.js';

class Tile { constructor() { this.buf = new InstanceBuffer(); this.key = 0; this.x = 0; this.y = 0; this.z = 0; this.top = 0; this.d = 0; } }
const REGION = 4; // tiles per side of a region, the level above: one test for sixteen tiles

export class TileLayer {
  // fill(cx, cz, buffer) writes one tile's instances; groundY(x, z) its height
  constructor({ size, radius, fill, groundY, inside }) {
    Object.assign(this, { size, fill, groundY, inside });
    this.active = []; this.byKey = new Map(); this.pool = []; this.regions = new Map(); this.measure = null;
    this.half = size * Math.SQRT1_2;
    this.cx = NaN; this.cz = NaN; this.next = 0;
    this.instances = 0; this.loads = 0; this.unloads = 0; this.created = 0;
    this.setRadius(radius);
  }

  // tile offsets by distance: the loading order, worked out once per radius
  setRadius(radius) {
    this.radius = radius; const n = Math.ceil(radius / this.size) + 1, list = [];
    if (radius > 0) for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const d = Math.hypot(i, j) * this.size; if (d <= radius + this.half) list.push([d, i, j]); }
    list.sort((a, b) => a[0] - b[0]);
    this.offsets = new Int16Array(list.length * 2); list.forEach((e, k) => { this.offsets[k * 2] = e[1]; this.offsets[k * 2 + 1] = e[2]; });
    this.next = 0;
  }
  static key(cx, cz) { return (cx + 2048) * 4096 + (cz + 2048); }
  get pending() { return this.next < this.offsets.length; }

  // Returns true when the set of loaded tiles changed.
  update(x, z, budgetMs) {
    const s = this.size, cx = Math.floor(x / s), cz = Math.floor(z / s); let changed = false;
    if (cx !== this.cx || cz !== this.cz) {
      this.cx = cx; this.cz = cz; this.next = 0;
      // drop tiles a full tile beyond the loading radius, so driving along a
      // border does not load and unload the same tile over and over
      const lim = this.radius + this.half + s;
      for (let k = this.active.length - 1; k >= 0; k--) {
        const t = this.active[k];
        if (Math.hypot(t.x - (cx + 0.5) * s, t.z - (cz + 0.5) * s) > lim) { this.release(k); changed = true; }
      }
    }
    const t0 = performance.now(), n = this.offsets.length / 2;
    while (this.next < n) {
      const ix = cx + this.offsets[this.next * 2], iz = cz + this.offsets[this.next * 2 + 1], key = TileLayer.key(ix, iz);
      this.next++;
      if (this.byKey.has(key)) continue;
      const mx = (ix + 0.5) * s, mz = (iz + 0.5) * s;
      if (!this.inside(mx, mz)) continue;
      let t = this.pool.pop(); if (!t) { t = new Tile(); this.created++; }
      t.key = key; t.x = mx; t.z = mz; t.y = this.groundY(mx, mz);
      this.fill(ix, iz, t.buf.reset());
      t.top = this.measure ? this.measure(t.buf, t.y) : t.y + 3;
      const rk = `${Math.floor(ix / REGION)},${Math.floor(iz / REGION)}`; let g = this.regions.get(rk); if (!g) this.regions.set(rk, g = { key: rk, x: (Math.floor(ix / REGION) + 0.5) * REGION * s, z: (Math.floor(iz / REGION) + 0.5) * REGION * s, r: REGION * s * Math.SQRT1_2 + 14, tiles: new Set() });
      g.tiles.add(t); t.region = g;
      this.byKey.set(key, t); this.active.push(t); this.instances += t.buf.n; this.loads++;
      if (t.buf.n) changed = true;
      if (performance.now() - t0 > budgetMs) break;
    }
    if (this.next >= n) this.next = this.offsets.length;
    return changed;
  }

  release(k) {
    const t = this.active[k]; this.active[k] = this.active[this.active.length - 1]; this.active.pop();
    this.byKey.delete(t.key); this.instances -= t.buf.n; this.pool.push(t); this.unloads++;
    t.region.tiles.delete(t); if (!t.region.tiles.size) this.regions.delete(t.region.key);
  }
  clear() { while (this.active.length) this.release(this.active.length - 1); this.pool.length = 0; this.cx = NaN; }
}
