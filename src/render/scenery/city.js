// The town around a street circuit, grown from the world seed: a warped street grid
// with avenues and lanes, junctions, blocks, and districts that decide what each block
// is made of. Uses the same grid the generated circuit was cut from, so the race runs
// on streets that carry on into the town.
import { stream, streamSeed, cityCharacter } from '../../core/seed.js';
import { noise2 } from '../../core/rng.js';
import { FREE, PAVED, OPEN, CIRCUIT } from './ground.js';
import { CARS } from './districts.js';
import { signCell } from './atlasMap.js';

// half width of the carriageway, outer edge of the pavement
export const STREET = { lane: { half: 3.1, walk: 4.8, edge: 5.0 }, avenue: { half: 5.6, walk: 8.4, edge: 8.6 } };
const REACH = 470, LAWN = { park: 1, gardens: 0.95, houses: 0.8, blocks: 0.35, plaza: 0.3, outskirts: 0.7, downtown: 0.05, highstreet: 0.1, retail: 0.15, docks: 0.05 };

// Which kind of quarter a place belongs to. Known before anything is built: the ground
// under it is painted accordingly.
export class Districts {
  constructor(track, seed) {
    const b = track.bounds, R = stream(seed, 'centre'), S = b.size / 2; this.ch = cityCharacter(seed);
    // where downtown lies, and from which side the works and docks come in
    const a = R.next() * 6.283; this.cx = b.cx + Math.cos(a) * S * R.range(0.15, 0.7); this.cz = b.cz + Math.sin(a) * S * R.range(0.15, 0.7); this.works = R.next() * 6.283; this.scale = S + 260; this.ns = streamSeed(seed, 'districts') & 1023;
  }
  at(x, z) {
    const c = this.ch, dx = x - this.cx, dz = z - this.cz, d = Math.hypot(dx, dz) / this.scale + (noise2(x / 170, z / 170, this.ns) - 0.5) * 0.34, sec = Math.cos(Math.atan2(dz, dx) - this.works), n = noise2(x / 120 + 90, z / 120, this.ns + 1);
    if (d > 0.4 && sec > 1.05 - c.industry * 1.1) return 'docks';
    if (d < 0.10 + 0.36 * c.core * c.height) return n > 0.86 - c.green * 0.12 ? 'plaza' : 'downtown';
    if (d < 0.24 + 0.36 * c.core) return n > 0.82 - c.green * 0.2 ? 'plaza' : n < 0.36 ? 'highstreet' : n < 0.48 ? 'retail' : 'blocks';
    if (n < 0.10 + c.green * 0.2) return 'park';
    if (d > 0.95 && n > 0.72) return 'outskirts';
    return c.green > 0.55 || n > 0.62 ? 'gardens' : d < 0.75 ? 'blocks' : 'houses';
  }
  // share of open lawn on the ground, 0..1
  lawn(x, z) { const k = LAWN[this.at(x, z)] ?? 0.1; return Math.min(1, k * (0.8 + 0.4 * noise2(x / 40, z / 40, this.ns + 2))); }
}

export class CityPlan {
  constructor(layout) {
    const L = this.L = layout, t = L.track, b = t.bounds, seed = L.worldSeed, R = stream(seed, 'town'); this.seed = seed; this.ch = cityCharacter(seed); this.map = new Districts(t, seed);
    const g = t.def.grid;
    if (g) { this.xs = this.extend(g.xs, b.minX, b.maxX, R); this.zs = this.extend(g.zs, b.minZ, b.maxZ, R); this.warp = g.warp; }
    else { const line = (lo, hi) => { const v = [lo - REACH + R.range(0, 40)]; while (v[v.length - 1] < hi + REACH) v.push(v[v.length - 1] + this.ch.spacing * R.range(0.8, 1.35)); return v; }; this.xs = line(b.minX, b.maxX); this.zs = line(b.minZ, b.maxZ); this.warp = (x, z) => [x, z]; }
    this.wideX = this.xs.map(() => R.chance(this.ch.wide * 0.5)); this.wideZ = this.zs.map(() => R.chance(this.ch.wide * 0.5));
    this.streets = []; this.junctions = 0;
  }
  // block lines of the circuit's grid are far apart: a street runs between them too
  extend(v, lo, hi, R) {
    const out = []; for (let k = 0; k + 1 < v.length; k++) { out.push(v[k]); if (v[k + 1] - v[k] > 128) out.push(v[k] + (v[k + 1] - v[k]) * R.range(0.42, 0.58)); } out.push(v[v.length - 1]);
    while (out[0] > lo - REACH) out.unshift(out[0] - this.ch.spacing * R.range(0.8, 1.35)); while (out[out.length - 1] < hi + REACH) out.push(out[out.length - 1] + this.ch.spacing * R.range(0.8, 1.35)); return out;
  }

  district(x, z) { return this.map.at(x, z); }

  // ------------------------------------------------------------ streets
  free(x, z) { const L = this.L; return L.land.at(x, z) === FREE && L.land.inside(x, z, 12) && L.ground.height(x, z) > L.waterY + 1.5; }

  // one street between two junctions, as the pieces that are clear on their whole width
  piece(p0, p1, kind, trim0, trim1) {
    const W = STREET[kind].edge + 0.8, u0 = p0, u1 = p1, len = Math.hypot(u1[0] - u0[0], u1[1] - u0[1]), n = Math.max(2, Math.ceil(len / 4)), all = [];
    for (let k = 0; k <= n; k++) { const [x, z] = this.warp(u0[0] + (u1[0] - u0[0]) * k / n, u0[1] + (u1[1] - u0[1]) * k / n); all.push({ x, z }); }
    for (let k = 0; k <= n; k++) { const a = all[Math.max(0, k - 1)], b = all[Math.min(n, k + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1; Object.assign(all[k], { tx: (b.x - a.x) / l, tz: (b.z - a.z) / l, nx: (b.z - a.z) / l, nz: -(b.x - a.x) / l }); }
    const out = []; let run = null, s = 0;
    all.forEach((p, k) => {
      if (k) s += Math.hypot(p.x - all[k - 1].x, p.z - all[k - 1].z);
      let ok = s > trim0 - 2 && s < len - trim1 + 2; for (const q of [-W, -W / 2, 0, W / 2, W]) if (ok && !this.free(p.x + p.nx * q, p.z + p.nz * q)) ok = false;
      const g = this.L.ground; if (ok && run && Math.abs(g.height(p.x, p.z) - g.height(run[run.length - 1].x, run[run.length - 1].z)) > 0.6) ok = false;
      if (!ok) { run = null; return; } if (!run) out.push(run = []); run.push(p);
    });
    return out.filter((r) => r.length > 5).map((r) => { let d = 0; r.forEach((p, k) => { p.s = d = k ? d + Math.hypot(p.x - r[k - 1].x, p.z - r[k - 1].z) : 0; p.i = 0; }); return r; });
  }

  streetsOut() {
    const { xs, zs, L } = this, b = L.track.bounds, near = (x, z) => x > b.minX - REACH && x < b.maxX + REACH && z > b.minZ - REACH && z < b.maxZ + REACH, node = (i, j) => { const [x, z] = this.warp(xs[i], zs[j]); return this.free(x, z) && this.free(x + 7, z) && this.free(x - 7, z) && this.free(x, z + 7) && this.free(x, z - 7); };
    const N = xs.map((_, i) => zs.map((__, j) => node(i, j))), found = [], w = (on) => STREET[on ? 'avenue' : 'lane'].walk;
    for (let i = 0; i < xs.length; i++) for (let j = 0; j < zs.length; j++) {
      const [mx, mz] = this.warp(xs[i], zs[j]); if (!near(mx, mz)) continue;
      for (const [di, dj] of [[1, 0], [0, 1]]) {
        const a = i + di, c = j + dj; if (a >= xs.length || c >= zs.length) continue; const kind = (di ? this.wideZ[j] : this.wideX[i]) ? 'avenue' : 'lane', cut = di ? (q) => w(this.wideX[q === 0 ? i : a]) : (q) => w(this.wideZ[q === 0 ? j : c]);
        for (const pts of this.piece([xs[i], zs[j]], [xs[a], zs[c]], kind, N[i][j] ? cut(0) + 0.5 : 0, N[a][c] ? cut(1) + 0.5 : 0)) found.push({ pts, kind });
      }
    }
    // everything was tested against the same empty land; now it is claimed
    for (const st of found) {
      const q = STREET[st.kind]; for (const p of st.pts) L.land.stampRect(p.x, p.z, Math.atan2(p.tx, p.tz), q.walk * 2, 4.4, PAVED);
      const m = st.pts[st.pts.length >> 1]; st.zone = this.district(m.x, m.z); L.ribbons.push({ type: st.kind, pts: st.pts }); this.streets.push(st);
    }
    for (let i = 0; i < xs.length; i++) for (let j = 0; j < zs.length; j++) if (N[i][j] && near(...this.warp(xs[i], zs[j]))) this.junction(i, j);
    this.streets.forEach((st, k) => this.dress(st, stream(this.seed, 'street-props', k)));
  }

  junction(i, j) {
    const L = this.L, [x, z] = this.warp(this.xs[i], this.zs[j]), wx = STREET[this.wideX[i] ? 'avenue' : 'lane'], wz = STREET[this.wideZ[j] ? 'avenue' : 'lane'], [x1, z1] = this.warp(this.xs[i], this.zs[j] + 5), yaw = Math.atan2(x1 - x, z1 - z), W = wx.walk * 2 + 1.4, D = wz.walk * 2 + 1.4, c = Math.cos(yaw), s = Math.sin(yaw), at = (a, b) => [x + a * c + b * s, z - a * s + b * c];
    L.land.stampRect(x, z, yaw, W, D, PAVED); this.junctions++;
    L.add('slabAsphalt', x, z, yaw, { dy: 0.075, sx: W, sz: D, ...L.tilt(x, z, yaw) });
    // pavement corners, signals or give-way signs
    const lights = this.wideX[i] || this.wideZ[j] || (i * 7 + j * 3) % 3 === 0;
    for (const [a, b] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) {
      const cw = wx.walk - wx.half, cd = wz.walk - wz.half, [px, pz] = at(a * (wx.half + cw / 2 + 0.35), b * (wz.half + cd / 2 + 0.35)); L.add('slabPaving', px, pz, yaw, { dy: 0.14, sx: cw + 0.7, sz: cd + 0.7, ...L.tilt(px, pz, yaw, 2) });
      if (a === b || lights) { const [lx, lz] = at(a * (wx.half + 0.5), b * (wz.half + 0.5)); if (lights) L.add('trafficLight', lx, lz, yaw + (a === b ? 0 : Math.PI / 2) + (b > 0 ? 0 : Math.PI), { dy: 0.1 }); else L.add('signTri', lx, lz, yaw + (b > 0 ? 0 : Math.PI), { dy: 0.1, cell: signCell(0) }); }
    }
    for (const [a, b, turn] of [[0, 1, 0], [0, -1, 0], [1, 0, 1], [-1, 0, 1]]) { const [px, pz] = at(a * (wx.half + 1.5), b * (wz.half + 1.5)), w = turn ? wz.half : wx.half; L.add('zebra', px, pz, yaw + (turn ? Math.PI / 2 : 0), { dy: 0.10, sx: w * 1.8, sz: 2.6, ...L.tilt(px, pz, yaw + (turn ? Math.PI / 2 : 0)) }); }
  }

  dress(st, R) {
    const L = this.L, q = STREET[st.kind], spec = L.spec[st.zone] || L.spec.blocks, len = st.pts[st.pts.length - 1].s, at = (s) => L.constructor.along(st.pts, s), wide = st.kind === 'avenue', k = (q.half + q.walk) / 2;
    for (let s = 9, n = 0; s < len - 3; s += wide ? 20 : 26, n++) for (const e of wide ? [1, -1] : [n % 2 ? 1 : -1]) { const p = at(s); L.add(spec.lamp || 'lampModern', p.x + p.nx * e * (q.half + 0.5), p.z + p.nz * e * (q.half + 0.5), Math.atan2(-p.nx * e, -p.nz * e), { dy: 0.1 }); }
    if (spec.tree) for (let s = R.range(4, 10); s < len - 4; s += (spec.treeEvery || 14) * R.range(0.85, 1.3)) for (const e of [1, -1]) if (R.chance(wide ? 0.95 : 0.35 + this.ch.green * 0.5)) { const p = at(s), x = p.x + p.nx * e * (k + 0.4), z = p.z + p.nz * e * (k + 0.4); if (!L.nearCam(x, z)) L.tree(spec.tree, x, z, R, 0.1, wide ? 0.72 : 0.55); }
    for (let s = 6; s < len - 6; s += 6.2) for (const e of [1, -1]) if (R.chance(spec.parked * (wide ? 0.9 : 0.55))) { const p = at(s); L.car(p.x + p.nx * e * (q.half - 1.05), p.z + p.nz * e * (q.half - 1.05), p.tx * e, p.tz * e, 0.06, R); }
    for (let s = R.range(6, 16); s < len - 5; s += R.range(13, 27)) { const p = at(s), e = R.chance(0.5) ? 1 : -1, id = R.pick(spec.props), x = p.x + p.nx * e * (q.walk - 0.6), z = p.z + p.nz * e * (q.walk - 0.6); L.add(id === 'bollard' || id === 'cafeSet' ? 'bin' : id, x, z, Math.atan2(-p.nx * e, -p.nz * e), { dy: 0.1, color: R.pick(CARS) }); }
    if (spec.poles) L.powerLine((s) => { const p = at(s); return [p.x + p.nx * (q.walk - 0.2), p.z + p.nz * (q.walk - 0.2), p.tx, p.tz]; }, 3, len, R);
  }

  // ------------------------------------------------------------ blocks
  parks() {
    const L = this.L, { xs, zs } = this;
    for (let i = 0; i + 1 < xs.length; i++) for (let j = 0; j + 1 < zs.length; j++) {
      const [x, z] = this.warp((xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2), kind = this.district(x, z); if ((kind !== 'park' && kind !== 'plaza') || L.land.at(x, z) !== FREE) continue;
      const R = stream(this.seed, 'park', i * 97 + j), a = xs[i] + 10, b = xs[i + 1] - 10, c = zs[j] + 10, d = zs[j + 1] - 10, spots = [];
      for (let v = c; v < d; v += 5.5) for (let u = a; u < b; u += 5.5) { const [px, pz] = this.warp(u + R.range(-2, 2), v + R.range(-2, 2)); if (L.land.at(px, pz) !== FREE) continue; const mu = Math.abs(u - (a + b) / 2), mv = Math.abs(v - (c + d) / 2); spots.push([px, pz, Math.min(mu, mv) < 2.8 ? 1 : 0]); }
      for (const [px, pz, path] of spots) {
        if (path || (kind === 'plaza' && R.chance(0.75))) { L.add('slabPaving', px, pz, 0, { dy: 0.05, sx: 5.7, sz: 5.7, ...L.tilt(px, pz, 0) }); if (R.chance(0.16)) L.add('bench', px + 2.2, pz, Math.PI / 2, { dy: 0.1 }); else if (R.chance(0.10)) L.add('lampClassic', px - 2.4, pz, 0, { dy: 0.1 }); else if (kind === 'plaza' && R.chance(0.14)) L.add('planter', px, pz, 0, { dy: 0.1 }); }
        else if (R.chance(0.62)) L.tree('park', px, pz, R, -0.05, 0.65); else if (R.chance(0.5)) L.add('bushA', px, pz, R.next() * 6, { color: L.leafTint(R, px, pz) });
      }
      for (const [px, pz] of spots) L.land.stampRect(px, pz, 0, 5.4, 5.4, OPEN);
    }
  }

  build() {
    const L = this.L;
    this.streets.forEach((st, k) => {
      const R = stream(this.seed, 'plots', k), q = STREET[st.kind];
      for (const e of [1, -1]) {
        const run = st.pts.map((p) => ({ ...p, x: p.x + p.nx * e * q.edge, z: p.z + p.nz * e * q.edge, nx: p.nx * e, nz: p.nz * e })); run.forEach((p, i) => { p.s = i ? run[i - 1].s + Math.hypot(p.x - run[i - 1].x, p.z - run[i - 1].z) : 0; });
        const m = run[run.length >> 1], spec = L.spec[this.district(m.x + m.nx * 25, m.z + m.nz * 25)] || L.spec.blocks; if (!spec.lots.length) continue;
        L.fillLine(run, spec, R);
      }
    });
    void CIRCUIT;
  }
}
