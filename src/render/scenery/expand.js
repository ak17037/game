// Turns one chunk's plan into ready-to-draw instance data: matrices, colours
// and picture offsets in flat typed arrays. Called when a chunk comes into
// range; the arrays go back to a pool when it leaves.
import { CHUNK, GRASS_CHUNK } from './config.js';
import { Rng, hash, noise2 } from '../../core/rng.js';
import { FREE, CIRCUIT, OPEN } from './ground.js';
import { SURF } from '../../core/track.js';
import { CARS, CONTAINERS } from './districts.js';
import { impostorCell, shopCell, SHOP_SIGNS } from './atlasMap.js';
import { STRIDE } from './layout.js';

// Growable flat instance store. reset() keeps the memory, so a recycled buffer
// costs nothing to refill.
export class InstanceBuffer {
  constructor(cap = 256) { this.n = 0; this.alloc(cap); }
  alloc(cap) {
    const old = this.cap ? this : null, prev = old && { p: this.p, m: this.m, c: this.c, u: this.u, r: this.r };
    this.cap = cap;
    this.p = new Uint16Array(cap); this.m = new Float32Array(cap * 12); this.c = new Float32Array(cap * 3); this.u = new Float32Array(cap * 2); this.r = new Float32Array(cap);
    if (prev) { this.p.set(prev.p); this.m.set(prev.m); this.c.set(prev.c); this.u.set(prev.u); this.r.set(prev.r); }
  }
  reset() { this.n = 0; return this; }
  // matrix = translate * yaw * shear onto the slope * scale, stored as 3 columns + position
  push(p, x, y, z, yaw, sx, sy, sz, slopeX, slopeZ, r, g, b, cu, cv, radius) {
    if (this.n === this.cap) this.alloc(this.cap * 2);
    const k = this.n++, o = k * 12, m = this.m, c = Math.cos(yaw), s = Math.sin(yaw);
    this.p[k] = p;
    m[o] = c * sx; m[o + 1] = slopeX * sx; m[o + 2] = -s * sx;
    m[o + 3] = 0; m[o + 4] = sy; m[o + 5] = 0;
    m[o + 6] = s * sz; m[o + 7] = slopeZ * sz; m[o + 8] = c * sz;
    m[o + 9] = x; m[o + 10] = y; m[o + 11] = z;
    this.c[k * 3] = r; this.c[k * 3 + 1] = g; this.c[k * 3 + 2] = b;
    this.u[k * 2] = cu; this.u[k * 2 + 1] = cv;
    this.r[k] = radius;
  }
}

let NS = 0; // moves every noise pattern with the world seed
const R = new Rng(1), LR = new Rng(1), WHITE = [1, 1, 1];

export class Expander {
  constructor(layout, budget, groveId) {
    NS = layout.noise; this.L = layout; this.budget = budget; this.groveId = groveId;
    this.radius = layout.protos.map((p) => Math.hypot(p.w, p.d + (p.front || 0) * 2, p.h) / 2);
    this.trees = layout.protos.map((p, i) => [p, i]).filter(([p]) => p.kind === 'tree');
    this.wild = this.pool({ coast: ['wild', 'park'], forest: ['wild'], city: ['park', 'garden'] }[layout.theme] || ['park']);
    this.palms = this.pool(['palm']);
    this.bushes = this.pool(['bush'], 'bush');
    this.tufts = this.pool(['grass'], 'grass'); this.cover = this.pool(['turf'], 'grass').length ? { turf: this.pool(['turf'], 'grass'), bloom: this.pool(['bloom'], 'grass'), high: this.pool(['high'], 'grass'), fern: this.pool(['fern'], 'grass') } : null;
    const one = (id) => layout.index.get(id); this.meadow = one('tallGrass'); this.litter = { leaf: one('leafLitter'), cover: one('groundCover'), pebble: one('pebbles'), twig: one('twigs') };
    this.boulders = this.pool(['boulder'], 'rock'); this.rocks = this.pool(['rock'], 'rock'); this.logs = this.pool(['log'], 'rock');
    this.mix = [];
  }
  pool(tags, kind = 'tree') { return this.L.protos.map((p, i) => [p, i]).filter(([p]) => p.kind === kind && p.tags.some((t) => tags.includes(t))).map(([, i]) => i); }

  put(out, p, x, y, z, yaw, sx, sy, sz, slopeX, slopeZ, c, cu = 0, cv = 0) {
    const pr = this.L.protos[p], q = Math.max(sx, sz, pr.kind === 'fence' || pr.kind === 'cable' || pr.kind === 'slab' ? 0 : sy);
    out.push(p, x, y, z, yaw, sx, sy, sz, slopeX, slopeZ, c[0], c[1], c[2], cu, cv, this.radius[p] * q);
  }

  chunk(cx, cz, out) {
    const L = this.L, plan = L.chunks.get(cx * 4096 + cz), dens = this.budget.density;
    if (plan) {
      const a = plan.items, col = this.mix;
      for (let k = 0; k < a.length; k += STRIDE) { col[0] = a[k + 10]; col[1] = a[k + 11]; col[2] = a[k + 12]; this.put(out, a[k], a[k + 1], a[k + 2], a[k + 3], a[k + 4], a[k + 5], a[k + 6], a[k + 7], a[k + 8], a[k + 9], col, a[k + 13], a[k + 14]); }
      for (const lot of plan.lots) this.lot(lot, out, dens);
    }
    this.scatter(cx, cz, out, dens);
    return out;
  }

  // ------------------------------------------------------------ one plot
  lotTint(l, r = LR.seed(hash(this.L.seed, l.id))) { const v = 0.5 + r.next() * 0.14; return [l.tint[0] * v, l.tint[1] * v, l.tint[2] * v]; }
  lot(l, out, dens) {
    const L = this.L, pr = L.protos[l.p], r = LR.seed(hash(L.seed, l.id)), g = L.ground, c = Math.cos(l.yaw), s = Math.sin(l.yaw);
    const tint = this.lotTint(l, r);
    this.put(out, l.p, l.x, l.y, l.z, l.yaw, 1, l.tall || 1, 1, 0, 0, tint, ...shopCell(r.int(SHOP_SIGNS)));
    const spec = l.spec, yard = spec.yard; if (yard === 'none') return;
    const X = (lx, lz) => l.x + lx * c + lz * s, Z = (lx, lz) => l.z - lx * s + lz * c;
    const item = (id, lx, lz, yaw = 0, o = {}) => { const p = L.index.get(id); if (p === undefined) return; const x = X(lx, lz), z = Z(lx, lz); this.put(out, p, x, g.height(x, z) + (o.dy || 0), z, l.yaw + yaw, o.sx || 1, o.sy || 1, o.sz || 1, o.slopeX || 0, o.slopeZ || 0, o.color || [1, 1, 1], o.cu || 0, o.cv || 0); };
    const slab = (id, lx, lz, w, d, dy, color) => { if (d < 0.5 || w < 0.5) return; const x = X(lx, lz), z = Z(lx, lz); item(id, lx, lz, 0, { sx: w, sz: d, dy, color, ...L.tilt(x, z, l.yaw, Math.max(1.5, Math.min(w, d) / 2)) }); };
    const fence = (id, ax, az, bx, bz, color) => {
      const p = L.index.get(id), w = L.protos[p].w, len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / w));
      for (let k = 0; k < n; k++) {
        const x0 = X(ax + (bx - ax) * k / n, az + (bz - az) * k / n), z0 = Z(ax + (bx - ax) * k / n, az + (bz - az) * k / n), x1 = X(ax + (bx - ax) * (k + 1) / n, az + (bz - az) * (k + 1) / n), z1 = Z(ax + (bx - ax) * (k + 1) / n, az + (bz - az) * (k + 1) / n);
        const y0 = g.height(x0, z0), y1 = g.height(x1, z1), q = Math.hypot(x1 - x0, z1 - z0);
        this.put(out, p, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), q / w, 1, 1, (y1 - y0) / q, 0, color);
      }
    };
    const tree = (lx, lz) => { const list = L.byTag.get('garden') || this.wild, p = list[r.int(list.length)], x = X(lx, lz), z = Z(lx, lz), q = r.range(0.6, 0.95); this.put(out, p, x, g.height(x, z) - 0.05, z, r.range(0, 6.28), q, q * r.range(0.9, 1.1), q, 0, 0, L.leafTint(r, x, z)); };
    const front = pr.d / 2 + l.front, line = front + l.setback, W = l.w / 2 - 0.15;
    if (yard === 'far') { if (r.chance(0.5 * dens)) tree(W * (r.chance(0.5) ? 1 : -1), pr.d / 2 + 1); return; }
    if (yard === 'paved') { slab('slabPaving', 0, front + l.setback / 2 - 0.3, l.w + 0.3, l.setback + 0.9, 0.09); return; }
    if (yard === 'parking' || yard === 'works') {
      slab('slabAsphalt', 0, front + l.setback / 2, l.w - 0.4, l.setback + 0.6, 0.07);
      if (yard === 'parking' && l.setback > 5) {
        slab('bays', 0, front + l.setback / 2, Math.min(20, l.w - 1), 5, 0.09);
        for (let k = 0; k < 4; k++) if (r.chance(0.65)) { const w = Math.min(20, l.w - 1), x = -w / 2 + (k + 0.5) * w / 4.03; item(['hatch', 'sedan', 'suv'][r.int(3)], x, front + l.setback / 2, Math.PI / 2, { dy: 0.09, color: CARS[r.int(CARS.length)] }); }
      } else {
        if (r.chance(0.7)) item('containers', -W + 7, front + l.setback * 0.62, 0, { dy: 0.05, color: CONTAINERS[r.int(CONTAINERS.length)] });
        for (let k = 0; k < 3; k++) if (r.chance(0.6 * dens)) item('pallets', r.range(-W + 2, W - 2), front + 1.4, r.range(-0.3, 0.3), { dy: 0.06 });
        if (r.chance(0.5)) item('van', W - 5, front + l.setback * 0.5, Math.PI / 2, { dy: 0.08, color: CARS[r.int(CARS.length)] });
      }
      if (spec.fence) { fence(spec.fence[0], -W, line, -W * 0.25, line, tint); fence(spec.fence[0], W * 0.25, line, W, line, tint); }
      return;
    }
    // front garden: drive on the garage side, path to the door, fence between
    const drive = l.setback > 3.2, dx = W - 2.1;
    if (drive) slab(r.chance(0.5) ? 'slabPaving' : 'slabAsphalt', dx, front + l.setback / 2, 3, l.setback + 0.4, 0.075);
    slab('slabPaving', -W * 0.1, front + l.setback / 2, 1.3, l.setback, 0.07);
    if (drive && r.chance(0.5)) item(['hatch', 'sedan', 'suv'][r.int(3)], dx, front + l.setback / 2 + 0.2, r.chance(0.5) ? Math.PI / 2 : -Math.PI / 2, { dy: 0.09, color: CARS[r.int(CARS.length)] });
    if (spec.fence) {
      const id = spec.fence[hash(l.id >> 2, L.seed) % spec.fence.length], col = id === 'hedge' ? [0.58 + r.next() * 0.14, 0.7, 0.54] : id === 'picket' || id === 'railing' ? [1, 1, 1] : tint;
      if (r.chance(0.88)) { fence(id, -W, line - 0.1, -W * 0.1 - 0.9, line - 0.1, col); fence(id, -W * 0.1 + 0.9, line - 0.1, drive ? dx - 1.7 : W, line - 0.1, col); }
      if (r.chance(0.6 * dens)) fence(r.chance(0.5) ? 'boardFence' : id, -W, line - 0.1, -W, -pr.d / 2, r.chance(0.5) ? [0.9, 0.85, 0.75] : col);
    }
    if (r.chance(0.55)) item('mailbox', drive ? dx - 2 : W - 0.5, line + 0.25, 0, { color: CARS[r.int(CARS.length)] });
    const gx = r.range(-W + 1, -W * 0.25);
    if (l.setback > 3.6 && r.chance(0.6 * dens)) tree(gx, front + l.setback * 0.55);
    for (let k = 0; k < 4; k++) if (r.chance(0.55 * dens)) { const b = this.bushes[r.int(this.bushes.length)], lx = r.range(-W + 0.6, W - 4.2), lz = front + r.range(0.7, 1.1), x = X(lx, lz), z = Z(lx, lz), q = r.range(0.5, 0.85); this.put(out, b, x, g.height(x, z), z, r.next() * 6, q, q, q, 0, 0, L.leafTint(r, x, z)); }
    if (r.chance(0.4 * dens)) tree(r.range(-W + 1.5, W - 1.5), -pr.d / 2 - 0.4);
  }

  // ------------------------------------------------------------ open land
  scatter(cx, cz, out, dens) {
    const L = this.L, land = L.land, g = L.ground, theme = L.theme, x0 = cx * CHUNK, z0 = cz * CHUNK, r = R.seed(hash(L.seed, cx, cz)), sea = L.waterY + 1.7;
    const mid = land.distance(x0 + CHUNK / 2, z0 + CHUNK / 2);
    const forest = theme === 'forest', step = forest ? 7 : 8.4, n = Math.round(CHUNK / step), q = CHUNK / n;
    const FAR = 240;
    if (mid < FAR + CHUNK) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = x0 + (i + r.next()) * q, z = z0 + (j + r.next()) * q, roll = r.next(), kind = r.next(), size = r.next();
      if (land.at(x, z) !== FREE) continue;
      const d = land.distance(x, z); if (d > FAR) continue;
      const w = noise2(x / 115, z / 115, 11 + NS);
      let p = forest ? (w > 0.3 ? 0.92 : 0.42) : theme === 'city' ? 0.2 : w > 0.6 ? 0.88 : w > 0.44 ? 0.5 : 0.24;
      if (roll > p * Math.min(1, dens) * (d > 150 ? 0.7 : 1)) continue;
      const y = g.height(x, z); if (y < sea || L.nearCam(x, z, 13)) continue;
      // clumps share a species
      const list = theme === 'coast' && (d < 75 || y < 4) && kind < 0.4 && this.palms.length ? this.palms : this.wild;
      const t = list[(hash(Math.floor(x / 34), Math.floor(z / 34), 3) + (kind > 0.72 ? 1 : 0) + (kind > 0.9 ? 1 : 0)) % list.length], pr = L.protos[t];
      const s = 0.62 + size * 0.55;
      if (!land.discFree(x, z, 1 + pr.spread * 0.3 * s)) continue;
      this.put(out, t, x, y - 0.12, z, kind * 6.28, s, s * (0.9 + roll * 0.25), s, 0, 0, L.leafTint(r, x, z));
    }
    // understorey near the circuit
    if (mid < 170 + CHUNK) {
      const m = forest ? 19 : 17, k = CHUNK / m, share = (forest ? 0.32 : theme === 'city' ? 0.09 : 0.24) * dens;
      for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
        const x = x0 + (i + r.next()) * k, z = z0 + (j + r.next()) * k, roll = r.next(), s = 0.6 + r.next() * 0.75;
        if (roll > share || land.at(x, z) !== FREE || land.distance(x, z) > 170 || !land.discFree(x, z, 1.1)) continue;
        const y = g.height(x, z); if (y < sea - 0.4) continue;
        this.put(out, this.bushes[r.int(this.bushes.length)], x, y - 0.05, z, roll * 50, s, s, s, 0, 0, L.leafTint(r, x, z));
      }
    }
    // stones gather on slopes and in clusters; meadow grass fills the open patches
    if (mid < 200 + CHUNK) {
      const m = 13, k = CHUNK / m, wild = theme === 'city' ? 0.35 : 1;
      for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
        const x = x0 + (i + r.next()) * k, z = z0 + (j + r.next()) * k, roll = r.next(), pick = r.next(), q = r.next();
        if (land.at(x, z) !== FREE || land.distance(x, z) > 200) continue;
        const y = g.height(x, z); if (y < sea - 0.6) continue;
        const slope = Math.hypot(g.height(x + 3, z) - y, g.height(x, z + 3) - y) / 3, c = noise2(x / 26, z / 26, 41 + NS), stony = Math.max(0, c - 0.60) * 1.5 + Math.max(0, slope - 0.16) * 1.4;
        if (roll < stony * wild * Math.min(1.2, dens)) {
          const big = pick < 0.24 && land.discFree(x, z, 2.2), list = big ? this.boulders : this.rocks, s = big ? 0.45 + q * 0.95 : 0.55 + q * 0.9, v = 0.78 + r.next() * 0.42, warm = 0.94 + r.next() * 0.1;
          this.put(out, list[Math.floor(q * 7.3 * list.length) % list.length], x, y - (big ? 0.12 : 0.05) * s, z, pick * 40, s, s * (0.75 + roll), s * (0.8 + q * 0.4), 0, 0, [v, v * warm, v * warm * 0.97]);
        } else if (forest && roll > 0.975 && land.discFree(x, z, 2)) this.put(out, this.logs[pick < 0.6 ? 0 : 1], x, y, z, q * 6.283, 1, 1, 1, 0, 0, WHITE);
        else if (roll > 0.42 && theme !== 'city' && noise2(x / 38, z / 38, 53 + NS) > 0.52 && land.discFree(x, z, 1)) { const s = 0.7 + q * 0.6; this.put(out, this.meadow, x, y - 0.05, z, pick * 40, s, s * (0.7 + 0.5 * pick), s, 0, 0, L.leafTint(r, x, z)); }
      }
    }
    // far woodland: stands of trees rather than single ones
    if (mid > FAR - CHUNK) {
      const m = 4, k = CHUNK / m;
      for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
        const x = x0 + (i + 0.2 + r.next() * 0.6) * k, z = z0 + (j + 0.2 + r.next() * 0.6) * k, roll = r.next(), pick = r.next();
        if (land.distance(x, z) < FAR || !land.inside(x, z, 20)) continue;
        const w = noise2(x / 190, z / 190, 17 + NS), p = forest ? (w > 0.25 ? 0.95 : 0.5) : theme === 'city' ? 0.12 : w > 0.5 ? 0.85 : 0.22;
        if (roll > p || !land.discFree(x, z, 9)) continue;
        const y = Math.min(g.height(x - 9, z), g.height(x + 9, z), g.height(x, z - 9), g.height(x, z + 9)); if (y < sea) continue;
        const list = this.wild, t = L.protos[list[Math.floor(pick * list.length)]], cell = impostorCell(t.impostor), s = 22 + pick * 8;
        out.push(this.groveId, x, y, z, pick * 6.28, s, t.h * (0.8 + pick * 0.25), s, 0, 0, ...L.leafTint(r, x, z), cell[0], cell[1], s);
      }
    }
  }

  // Is this point on the grass between the track's edge and its barrier? Tufts
  // are allowed there (they are not solid), well clear of the white line.
  verge(x, z) {
    const t = this.L.track, i = this.L.land.nearIndex(x, z); if (i < 0) return false;
    const lat = (x - t.px[i]) * t.nx[i] + (z - t.pz[i]) * t.nz[i], left = lat > 0, a = Math.abs(lat);
    if (a < t.halfW + 4.5 || a > (left ? t.barL[i] : t.barR[i]) - 0.8 || (left ? t.runL[i] : t.runR[i]) !== SURF.GRASS) return false;
    let s = i * t.ds; if (s > t.length / 2) s -= t.length;
    return left || s < t.pit.entry - 10 || s > t.pit.exit + 10;
  }

  // Tufts, flowers and ferns, in small tiles that exist only around the camera.
  grass(cx, cz, out, dens) {
    const L = this.L, land = L.land, g = L.ground, r = R.seed(hash(L.seed ^ 77, cx, cz)), x0 = cx * GRASS_CHUNK, z0 = cz * GRASS_CHUNK, n = 15, k = GRASS_CHUNK / n;
    if (land.distance(x0 + 12, z0 + 12) > 130) return out;
    const P = this.cover, share = (L.theme === 'city' ? (P ? 0.24 : 0.16) : P ? (dens < 1 ? 0.56 : 0.72) : 0.5) * dens;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = x0 + (i + r.next()) * k, z = z0 + (j + r.next()) * k, roll = r.next(), t = r.next();
      const w = noise2(x / 9, z / 9, 23 + NS);
      if (roll > share * (0.45 + w * 1.1)) continue;
      const use = land.at(x, z); let low = 1;
      if (use !== FREE) { if (use !== CIRCUIT || !this.verge(x, z)) continue; low = 0.62; }
      const y = g.height(x, z); if (y < L.waterY + 1.6) continue;
      if (P) { // scanned plants: flowers in drifts, ferns under the trees, the verges mown
        const verge = low < 1, drift = noise2(x / 13, z / 13, 71 + NS), shade = noise2(x / 115, z / 115, 11 + NS), wild = verge ? 0.18 : 1, q = t * 7.31 % 1; let k = 'turf';
        if (P.fern.length && !verge && shade > 0.46 && q < 0.42) k = 'fern'; else if (drift > 0.6 && q < 0.55 * wild + 0.1) k = 'bloom'; else if (!verge && q > 0.80) k = 'high';
        const list = P[k], s = (verge ? 0.70 : 0.85) + (t * 3.7 % 1) * 0.35, h = s * (verge ? 0.95 : 1.1), v = 0.46 + roll * 0.18, dry = 0.92 + 0.16 * noise2(x / 31, z / 31, 5 + NS), a = t * 50, ca = Math.cos(a), sa = Math.sin(a), sx = g.height(x + 1, z) - y, sz = g.height(x, z + 1) - y;
        out.push(list[Math.floor(t * 991) % list.length], x, y, z, a, s, h, s, sx * ca - sz * sa, sx * sa + sz * ca, v * 0.72 * dry, v, v * 0.66, 0, 0, 1.3 * s); continue;
      }
      const s = (0.65 + t * 0.65) * low, p = this.tufts[t < 0.74 ? 0 : t < 0.86 ? 1 : 2];
      const v = 0.42 + roll * 0.3;
      out.push(p, x, y, z, t * 50, s, s * 0.85, s, 0, 0, v * 0.86, v, v * 0.72, 0, 0, 1.2 * s);
    }
    // what lies on the ground: leaves and twigs under trees, pebbles where it is bare
    const m = 9, q = GRASS_CHUNK / m, autumn = L.theme === 'forest';
    for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
      const x = x0 + (i + r.next()) * q, z = z0 + (j + r.next()) * q, roll = r.next(), t = r.next(), u = r.next(), use = land.at(x, z); if (use !== FREE && use !== OPEN) continue;
      const y = g.height(x, z); if (y < L.waterY + 1) continue;
      const wood = noise2(x / 115, z / 115, 11 + NS), bare = noise2(x / 14, z / 14, 61 + NS), sx = (g.height(x + 1, z) - y), sz = (g.height(x, z + 1) - y), D = Math.min(1.2, dens);
      let id = -1, c = WHITE, s = 0.7 + t * 0.7;
      if (roll < (wood > 0.42 ? 0.40 : 0.10) * D) { id = this.litter.leaf; const v = 0.55 + u * 0.5; c = autumn || u > 0.35 ? [v * 1.5, v * 0.92, v * 0.45] : [v * 1.15, v * 0.98, v * 0.5]; }
      else if (roll < 0.56 * D && bare > 0.55) { id = this.litter.pebble; const v = 0.75 + u * 0.5; c = [v, v * 0.98, v * 0.94]; }
      else if (roll < 0.70 * D && wood > 0.5) id = this.litter.twig;
      else if (roll < 0.92 * D && bare < 0.40) { id = this.litter.cover; const v = 0.26 + u * 0.2; c = [v * 0.85, v, v * 0.6]; }
      if (id < 0) continue;
      // lie flat on the slope: the matrix shears along the turned axes
      const a = t * 50, ca = Math.cos(a), sa = Math.sin(a);
      out.push(id, x, y + 0.012, z, a, s, s, s, sx * ca - sz * sa, sx * sa + sz * ca, c[0], c[1], c[2], 0, 0, 1.3 * s);
    }
    return out;
  }
}
