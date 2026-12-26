// Town planning. Runs once per race, along the real circuit geometry, and
// decides where streets, plots and street furniture go. It only records
// compact plans per chunk; chunks turn them into instances when they load
// (expand.js), so this stays small and the same for a given track every time.
import { PIT, pitUnits, standUnits } from '../venue.js';
import { CHUNK } from './config.js';
import { Rng, hash, noise2 } from '../../core/rng.js';
import { WORLD_SEED, stream, streamSeed, cityCharacter } from '../../core/seed.js';
import { LandMap, FREE, CIRCUIT, PAVED, STRUCTURE, LOT, OPEN, SPOT } from './ground.js';
import { DISTRICTS, MIX, CARS, CONTAINERS, FABRIC, facades } from './districts.js';
import { CityPlan } from './city.js';
import { billboardCell, BILLBOARDS, signCell } from './atlasMap.js';

export const STRIDE = 15; // p, x, y, z, yaw, sx, sy, sz, slopeX, slopeZ, r, g, b, cellU, cellV
const WHITE = [1, 1, 1], NOCELL = [0, 0];

// Cross-sections of the streets, metres outwards from the barrier line.
export const SERVICE = { walk0: 1.6, road0: 3.8, road1: 10.2, walk1: 12.4, edge: 12.7 };
export const PROM = { walk0: 1.6, walk1: 5.0, edge: 5.3 };
export const LANE = { half: 3.1, walk: 4.8, edge: 5.0 }; // side streets, from their centre

export class Layout {
  constructor({ track, ground, theme, protos, waterY = -1e9, seed = WORLD_SEED, lamps = [], water = null, hill = null, base = null }) {
    Object.assign(this, { track, ground, theme, waterY, protos, lamps, water, hill, base });
    // every subject draws from its own stream, so changing one leaves the others alone
    this.worldSeed = seed; const id = track.def.id; this.seed = streamSeed(seed, id);
    this.rs = Object.fromEntries(['streets', 'props', 'plots', 'trees', 'boards', 'open'].map((n) => [n, stream(seed, `${id}/${n}`)]));
    this.noise = streamSeed(seed, 'noise') & 4095; this.paint = facades(theme, cityCharacter(seed).palette); this.heights = theme === 'city' ? cityCharacter(seed).height : 0.4;
    this.index = new Map(protos.map((p, i) => [p.id, i]));
    this.byTag = new Map();
    protos.forEach((p, i) => { for (const t of p.tags || []) { if (!this.byTag.has(t)) this.byTag.set(t, []); this.byTag.get(t).push(i); } });
    this.land = new LandMap(track);
    this.chunks = new Map(); this.ribbons = []; this.lots = 0; this.items = 0;
    this.spec = DISTRICTS[theme] || DISTRICTS.coast;
    this.smoothBarriers();
    this.reserve();
    this.city = theme === 'city' ? new CityPlan(this) : null;
    this.zones = { 1: this.zoneList(1), [-1]: this.zoneList(-1) };
    if (!this.city) this.sideStreets(); else this.lanes = [];
    this.frontStreets();
    if (this.city) { this.city.streetsOut(); this.city.parks(); }
    this.billboards();
    this.openGround();
    this.rows();
    if (this.city) this.city.build();
    this.landmarks();
    this.outskirts();
  }

  // ------------------------------------------------------------ records
  chunkAt(x, z) {
    const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK), k = cx * 4096 + cz;
    let c = this.chunks.get(k);
    if (!c) this.chunks.set(k, c = { cx, cz, items: [], lots: [] });
    return c;
  }
  add(id, x, z, yaw, { y = null, dy = 0, sx = 1, sy = 1, sz = 1, slopeX = 0, slopeZ = 0, color = WHITE, cell = NOCELL } = {}) {
    const p = typeof id === 'number' ? id : this.index.get(id);
    if (p === undefined) return;
    this.chunkAt(x, z).items.push(p, x, (y ?? this.ground.height(x, z)) + dy, z, yaw, sx, sy, sz, slopeX, slopeZ, color[0], color[1], color[2], cell[0], cell[1]);
    this.items++;
  }
  has(id) { return this.index.has(id); }

  // fence, wall or cable from a to b: scaled to the span, sheared to the slope
  span(id, ax, az, bx, bz, { ya = null, yb = null, color = WHITE, sy = 1, dy = 0, nominal = null } = {}) {
    const p = this.protos[this.index.get(id)], l = Math.hypot(bx - ax, bz - az); if (!p || l < 0.3) return;
    const y0 = ya ?? this.ground.height(ax, az), y1 = yb ?? this.ground.height(bx, bz);
    this.add(id, (ax + bx) / 2, (az + bz) / 2, Math.atan2(-(bz - az), bx - ax), { y: (y0 + y1) / 2, dy, sx: l / (nominal ?? p.w), sy, slopeX: (y1 - y0) / l, color });
  }

  // ------------------------------------------------------------ circuit edge
  smoothBarriers() {
    const t = this.track, N = t.N, soft = (a) => {
      const m = new Float32Array(N), o = new Float32Array(N);
      for (let i = 0; i < N; i++) { let v = 0; for (let k = -8; k <= 8; k++) v = Math.max(v, a[(i + k + N) % N]); m[i] = v; }
      for (let i = 0; i < N; i++) { let s = 0; for (let k = -8; k <= 8; k++) s += m[(i + k + N) % N]; o[i] = Math.max(a[i], s / 17); }
      return o;
    };
    const outer = (side) => Float32Array.from({ length: N }, (_, i) => t.outer(i, side));
    this.edge = { 1: soft(outer(1)), [-1]: soft(outer(-1)) };
  }
  // point `off` metres outside the barrier at sample i
  out(i, side, off) {
    const t = this.track, l = side * (this.edge[side][i] + off);
    return [t.px[i] + t.nx[i] * l, t.pz[i] + t.nz[i] * l];
  }
  // Offset line along [i0, i0 + n) as runs of usable points. Points that land on
  // another part of the circuit, or where the offset folds back inside a tight
  // bend, end the run.
  line(side, off, i0, n, ok = (x, z) => this.land.at(x, z) === FREE) {
    const t = this.track, runs = []; let run = null, len = 0;
    for (let k = 0; k <= n; k++) {
      const i = (i0 + k) % t.N, j = (i + 1) % t.N, [x, z] = this.out(i, side, off), [x2, z2] = this.out(j, side, off);
      const step = (x2 - x) * t.tx[i] + (z2 - z) * t.tz[i];
      if (step < 0.3 * t.ds || !ok(x, z)) { run = null; continue; }
      if (!run) { runs.push(run = []); len = 0; }
      if (run.length) { const q = run[run.length - 1]; len += Math.hypot(x - q.x, z - q.z); }
      run.push({ x, z, nx: t.nx[i] * side, nz: t.nz[i] * side, tx: t.tx[i], tz: t.tz[i], s: len, i });
    }
    return runs.filter((r) => r.length > 4);
  }
  static along(run, s) {
    let lo = 0, hi = run.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (run[m].s <= s) lo = m; else hi = m; }
    const a = run[lo], b = run[hi], f = Math.max(0, Math.min(1, (s - a.s) / ((b.s - a.s) || 1)));
    return { x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f, nx: a.nx, nz: a.nz, tx: a.tx, tz: a.tz, i: a.i };
  }

  // ------------------------------------------------------------ things that already exist
  reserve() {
    this.wetland();
    this.tunnels();
    const t = this.track, L = this.land, idx = (s) => t.wrap(Math.round(t.wrapS(s) / t.ds));
    const rectAt = (s, lat, along, deep, v) => { const p = t.pointAt(s, lat); L.stampRect(p.x, p.z, p.heading, deep, along, v, true); };
    // grandstands on the left of the main straight, pit building and paddock on the right
    for (const u of standUnits(t)) rectAt(u.s, u.lat + 7, u.len + 2, 17, STRUCTURE);
    const pit = t.pit, mid = (pit.entry + pit.exit) / 2 + 10;
    const garages = pitUnits(t); for (const u of garages) rectAt(u.s, -(t.halfW + 24), PIT.unit + u.extra + 2, 22, STRUCTURE);
    for (let s = pit.entry; s <= pit.exit; s += 3) for (let l = t.halfW; l <= Math.abs(pit.offset) + 7; l += 1.5) { const p = t.pointAt(s, -l); L.set(p.x, p.z, CIRCUIT); }
    // marshal huts and trackside cameras need air around them
    this.cams = [];
    for (let s = 140; s < t.length - 60; s += 260) { const i = idx(s), side = t.curv[i] > 0 ? -1 : 1, b = side > 0 ? t.barL[i] : t.barR[i], p = t.pointAt(s, side * (b + 2.2)); L.stampRect(p.x, p.z, p.heading, 3.5, 3.5, SPOT, true); }
    for (let s = 0; s < t.length; s += 170) { const i = idx(s), side = t.curv[i] > 0 ? -1 : 1, b = side > 0 ? t.barL[i] : t.barR[i], p = t.pointAt(s, side * (b + 6)); L.stampRect(p.x, p.z, p.heading, 5, 5, SPOT, true); this.cams.push([p.x, p.z]); }
    // paddock: lorries and vans behind the garages
    for (let k = 0; k < 24; k++) {
      const s = mid - 138 + k * 12, p = t.pointAt(s, -(t.halfW + 44));
      if (L.at(p.x, p.z) !== FREE || !garages.some((u) => Math.abs(u.s - s) < PIT.unit) || this.ground.height(p.x, p.z) < this.waterY + 1.4) continue;
      this.add('slabAsphalt', p.x, p.z, p.heading, { dy: 0.05, sx: 17, sz: 12.1, ...this.tilt(p.x, p.z, p.heading) });
      const van = this.rs.props.chance(0.55);
      if (van) for (const o of [-3.2, 0, 3.2]) { const q = t.pointAt(s + o, -(t.halfW + 41)); this.add('van', q.x, q.z, p.heading, { dy: 0.06, color: this.rs.props.pick(CARS) }); }
      else { const q = t.pointAt(s, -(t.halfW + 45)); this.add('containers', q.x, q.z, p.heading, { dy: 0.08, color: this.rs.props.pick(CONTAINERS), sy: 1.25 }); }
    }
    for (const u of garages) { const p = t.pointAt(u.s, -(t.halfW + 43)); L.stampRect(p.x, p.z, p.heading, 20, PIT.unit + 1, OPEN); }
  }
  // Tunnels: nothing may stand in the hill's own patch of land except what is put there
  // here. Woods grow over hill tunnels, a garden deck lies on the ones in town.
  tunnels() {
    const t = this.track, L = this.land, H = this.hill;
    for (const n of t.tunnels || []) {
      const R = stream(this.seed, 'tunnel-top', n.index), open = !['mountain', 'short'].includes(n.style), W = open ? n.half + 1.2 : n.wall + 21, lead = open ? 11 : 20;
      for (let s = n.from - lead; s <= n.to + lead; s += 3) { const p = t.pointAt(s); L.stampRect(p.x, p.z, p.heading, W * 2, 4.6, CIRCUIT, true); }
      if (open) {
        const deck = n.crown + 0.9, X = n.half - 2.6;
        for (let s = n.from + 5; s < n.to - 4; s += R.range(4.5, 7)) for (const side of [1, -1]) {
          const p = t.pointAt(s, side * R.range(X - 1.6, X)), y = p.y + deck, roll = R.next(), yaw = p.heading + (side > 0 ? -Math.PI / 2 : Math.PI / 2);
          if (roll < 0.3) this.add('planter', p.x, p.z, yaw, { y }); else if (roll < 0.52) { const q = R.range(0.42, 0.6); this.add('planter', p.x, p.z, yaw, { y }); const list = this.byTag.get('street') || this.byTag.get('garden'); this.add(list[R.int(list.length)], p.x, p.z, R.next() * 6.28, { y: y + 0.3, sx: q, sy: q, sz: q, color: this.leafTint(R, p.x, p.z) }); }
          else if (roll < 0.72) this.add('bushA', p.x, p.z, R.next() * 6.28, { y: y - 0.05, color: this.leafTint(R, p.x, p.z) }); else if (roll < 0.86) this.add('bench', p.x, p.z, yaw + Math.PI, { y });
        }
        for (let s = n.from + 12; s < n.to - 8; s += 24) { const p = t.pointAt(s, 0); this.add('lampClassic', p.x, p.z, p.heading, { y: p.y + deck }); }
      } else if (H) {
        const wild = this.byTag.get(this.theme === 'forest' ? 'wild' : 'park') || this.byTag.get('street');
        for (let s = n.from + 2; s < n.to - 2; s += 3.4) for (let l = -W + 2; l < W - 1; l += 3.6) {
          const lat = l + R.range(-1.4, 1.4), at = s + R.range(-1.4, 1.4), p = t.pointAt(at, lat), e = Math.min(at - n.from, n.to - at), roll = R.next(); if (e < 1.5) continue;
          const y = this.base(p.x, p.z) + H.rise(n, e, lat, p.x, p.z) - 0.12, tint = this.leafTint(R, p.x, p.z), q = R.range(0.6, 1.1);
          if (roll < (this.theme === 'forest' ? 0.42 : 0.26) && e > 5) this.add(wild[R.int(wild.length)], p.x, p.z, R.next() * 6.28, { y, sx: q, sy: q * R.range(0.9, 1.15), sz: q, color: tint });
          else if (roll < 0.62) this.add('bushB', p.x, p.z, R.next() * 6.28, { y, sx: q, sy: q, sz: q, color: tint });
          else if (roll < 0.70) { const v = R.range(0.8, 1.15); this.add(R.pick(['boulderA', 'boulderB', 'boulderC', 'rockA', 'rockB']), p.x, p.z, R.next() * 6.28, { y: y - 0.1, sx: q, sy: q, sz: q, color: [v, v, v] }); }
          else if (roll < 0.86) this.add('tallGrass', p.x, p.z, R.next() * 6.28, { y, color: tint });
        }
      }
    }
  }
  // Ponds and streams keep their land; stones and reeds line the banks.
  wetland() {
    const W = this.water, L = this.land, R = new Rng(this.seed ^ 991); if (!W) return;
    const bank = (x, z, wild) => {
      const roll = R.next(), y = this.ground.height(x, z), tint = this.leafTint(R, x, z);
      if (roll < 0.42) { const s = R.range(0.7, 1.25); this.add('reeds', x, z, R.next() * 6.283, { sx: s, sy: s * R.range(0.8, 1.15), sz: s, dy: -0.06, color: tint }); }
      else if (roll < 0.60) { const s = R.range(0.5, 1.2), v = R.range(0.8, 1.15); this.add(R.chance(0.5) ? 'rockA' : 'rockB', x, z, R.next() * 6.283, { y, sx: s, sy: s, sz: s, color: [v, v, v] }); }
      else if (roll < 0.70) { const s = R.range(0.5, 0.95), v = R.range(0.75, 1.1); this.add(R.pick(['boulderA', 'boulderB', 'boulderC']), x, z, R.next() * 6.283, { y: y - 0.1, sx: s, sy: s, sz: s, color: [v, v, v] }); }
      else if (roll < 0.86) this.add('bushB', x, z, R.next() * 6.283, { dy: -0.05, color: tint });
      else if (wild && this.theme === 'forest' && roll < 0.89) this.add('log', x, z, R.next() * 6.283, {});
    };
    for (const p of W.ponds) {
      for (let z = -p.r * 1.75; z <= p.r * 1.75; z += 1.6) for (let x = -p.r * 1.75; x <= p.r * 1.75; x += 1.6) if (W.inPond(p.x + x, p.z + z, 1.5)) L.set(p.x + x, p.z + z, STRUCTURE);
      const n = Math.round(p.r * 5); for (let k = 0; k < n; k++) { const a = k / n * 6.283 + R.range(-0.05, 0.05); for (let d = 0.72; d < 1.5; d += 0.03) { const x = p.x + Math.cos(a) * p.r * d, z = p.z + Math.sin(a) * p.r * d; if (this.ground.height(x, z) > p.level - 0.12) { bank(x + R.range(-0.6, 0.6), z + R.range(-0.6, 0.6), true); break; } } }
    }
    for (const s of W.streams) for (const q of s.pts) {
      L.stampRect(q.x, q.z, Math.atan2(q.dx, q.dz), 8, 6, STRUCTURE);
      for (const e of [1, -1]) if (R.chance(0.75)) { const o = e * (q.w + R.range(0.5, 1.5)); bank(q.x - q.dz * o + R.range(-1.5, 1.5) * q.dx, q.z + q.dx * o + R.range(-1.5, 1.5) * q.dz, true); }
    }
  }
  // every lamp, shop front and lit board, for the light map: { x, z, r, c }
  lights() {
    const out = [], kind = this.protos.map((p) => p.id === 'flag' ? '' : p.kind);
    for (const c of this.chunks.values()) {
      const a = c.items;
      for (let k = 0; k < a.length; k += STRIDE) {
        const id = this.protos[a[k]].id, kd = kind[a[k]], x = a[k + 1], z = a[k + 3], yaw = a[k + 4];
        if (kd === 'lamp') { const cl = id === 'lampClassic', o = cl ? 0 : 1.9; for (const s of id === 'lampTwin' ? [1, -1] : [1]) out.push({ x: x + Math.sin(yaw) * o * s, z: z + Math.cos(yaw) * o * s, r: cl ? 14 : 24, c: cl ? [1.5, 1.05, 0.58] : [2.3, 1.72, 1.08] }); }
        else if (kd === 'billboard' && id.startsWith('bb')) out.push({ x: x + Math.sin(yaw) * 3, z: z + Math.cos(yaw) * 3, r: 16, c: [0.75, 0.8, 0.95] });
        else if (id === 'busStop') out.push({ x, z, r: 9, c: [0.8, 0.9, 1.0] });
      }
      for (const l of c.lots) {
        const p = this.protos[l.p], tags = p.tags || [], shop = tags.includes('commercial') || tags.includes('petrol') || tags.includes('mixed'), d = p.d / 2 + l.front + (shop ? 2.2 : 0.8);
        out.push({ x: l.x + Math.sin(l.yaw) * d, z: l.z + Math.cos(l.yaw) * d, r: shop ? 13 : 7, c: shop ? [1.7, 1.25, 0.8] : [0.42, 0.29, 0.16] });
      }
    }
    return out;
  }
  // chimneys, street vents and mist on the water: { x, y, z, kind }
  steam({ cold = false, mist = false }) {
    const out = [], R = new Rng(this.seed ^ 4242), g = this.ground;
    for (const c of this.chunks.values()) for (const l of c.lots) {
      const p = this.protos[l.p], tags = p.tags || [], s = Math.sin(l.yaw), k = Math.cos(l.yaw), at = (x, z, y, kind) => out.push({ x: l.x + x * k + z * s, y: l.y + y, z: l.z - x * s + z * k, kind });
      if (tags.includes('industrial') && R.chance(0.8)) at(p.w * 0.2, -p.d * 0.36, 19.4, 'stack'); // on top of the brick chimney
      else if (tags.includes('warehouse') && R.chance(0.35)) at(-p.w * 0.2, 0, p.h + 0.2, 'chimney');
      else if (cold && (tags.includes('house') || tags.includes('villa') || tags.includes('farm')) && R.chance(0.4)) at(p.w * 0.24, -p.d * 0.12, p.h + 0.1, 'chimney');
      if ((tags.includes('commercial') || tags.includes('mixed')) && R.chance(0.45)) at(p.w * R.range(-0.4, 0.4), p.d / 2 + l.front + 0.6, 0.12, 'vent');
    }
    // the drain along the service road breathes in cool weather, all day in the city
    if (cold || this.theme === 'city') for (const r of this.ribbons) if (r.type === 'service') for (let q = 6; q < r.pts.length; q += R.int(14) + 12) { const [x, z] = this.out(r.pts[q].i, r.side, 0.56); out.push({ x, y: g.height(x, z) + 0.06, z, kind: 'vent' }); }
    if (mist && this.water) for (const p of this.water.ponds) for (let q = 0; q < 3; q++) { const a = q * 2.1 + p.yaw, d = p.r * 0.45; out.push({ x: p.x + Math.cos(a) * d, y: p.level + 0.35, z: p.z + Math.sin(a) * d, kind: 'pond' }); }
    return out;
  }
  // slope of the ground along a turned slab's own axes
  tilt(x, z, yaw, e = 4) {
    const c = Math.cos(yaw), s = Math.sin(yaw), g = this.ground;
    return { slopeX: (g.height(x + c * e, z - s * e) - g.height(x - c * e, z + s * e)) / (2 * e), slopeZ: (g.height(x + s * e, z + c * e) - g.height(x - s * e, z - c * e)) / (2 * e) };
  }

  // ------------------------------------------------------------ districts along the track
  zoneList(side) {
    const t = this.track, R = this.rs.streets, out = []; let s = side > 0 ? 40 : 90, prev = '';
    const end = s + t.length;
    while (s < end - 40) {
      let type; const at = this.city && t.pointAt(s + 80, side * 45);
      if (at) { type = this.city.district(at.x, at.z); if (type === prev || R.chance(0.22)) type = R.weighted(MIX.city); if (!this.spec[type]) type = 'blocks'; }
      else do type = R.weighted(MIX[this.theme] || MIX.coast); while (type === prev);
      // one filling station and one car park per stretch, not a row of them
      if ((type === 'fuel' || type === 'carpark') && out.slice(-6).some((z) => z.type === type)) continue;
      const len = Math.min(end - s, type === 'fuel' || type === 'carpark' ? R.range(80, 110) : R.range(120, 230));
      out.push({ s0: s, s1: s + len, type, spec: this.spec[type], side }); s += len; prev = type;
    }
    return out;
  }
  each(fn) { for (const side of [1, -1]) this.zones[side].forEach((z, k) => fn(z, this.zones[side][(k + 1) % this.zones[side].length], side)); }
  span01(z) { const t = this.track; return [t.wrap(Math.round(t.wrapS(z.s0) / t.ds)), Math.max(2, Math.round((z.s1 - z.s0) / t.ds))]; }
  frontage(spec) { return spec.street === 'service' ? SERVICE.edge : spec.street === 'prom' ? PROM.edge : 3; }

  // Streets leading away from the circuit at the edges of districts.
  sideStreets() {
    const t = this.track, R = this.rs.streets, L = this.land, g = this.ground;
    this.lanes = [];
    this.each((z, next, side) => {
      if (z.spec.street === 'none' && next.spec.street === 'none') return;
      const i = t.wrap(Math.round(t.wrapS(z.s1) / t.ds)), off = Math.max(this.frontage(z.spec), this.frontage(next.spec));
      let [x, zz] = this.out(i, side, off + 1);
      let a = Math.atan2(t.nx[i] * side, t.nz[i] * side) + R.range(-0.12, 0.12);
      const bend = R.range(-0.012, 0.012), want = R.range(80, 190), pts = [];
      let y = g.height(x, zz);
      for (let l = 0; l < want; l += 4) {
        const dx = Math.sin(a), dz = Math.cos(a), nx = dz, nz = -dx;
        let free = true;
        for (const q of [-LANE.edge - 1, -2.5, 0, 2.5, LANE.edge + 1]) if (L.at(x + nx * q, zz + nz * q) !== FREE) free = false;
        const h = g.height(x, zz);
        if (!free || h < this.waterY + 1.5 || Math.abs(h - y) > 0.62) break;
        pts.push({ x, z: zz, nx, nz, tx: dx, tz: dz, s: l, i }); y = h;
        x += dx * 4; zz += dz * 4; a += bend * 4;
      }
      if (pts.length < 9) return;
      // stop short of whatever ended it
      if (pts.length * 4 < want - 4) pts.length -= 2;
      for (const p of pts) L.stampRect(p.x, p.z, Math.atan2(p.tx, p.tz), LANE.walk * 2, 4.4, PAVED);
      const e = pts[pts.length - 1];
      L.stampRect(e.x + e.tx * 3, e.z + e.tz * 3, 0, 13, 13, PAVED);
      this.ribbons.push({ type: 'lane', pts });
      this.lanes.push({ pts, zone: z.spec.lots.length ? z : next, side, mouth: { i, off } });
      this.dressLane(pts, z.spec.lots.length ? z.spec : next.spec);
    });
  }

  dressLane(pts, spec) {
    const R = this.rs.props, a = pts[0], end = pts[pts.length - 1];
    const yawIn = Math.atan2(-a.tx, -a.tz);
    // junction: crossing, signals or a give-way sign
    this.add('zebra', a.x + a.tx * 3, a.z + a.tz * 3, Math.atan2(a.nx, a.nz), { dy: 0.09, sx: 3, sz: 6, ...this.tilt(a.x + a.tx * 3, a.z + a.tz * 3, Math.atan2(a.nx, a.nz)) });
    const lights = this.theme === 'city' || R.chance(0.35);
    if (lights) this.add('trafficLight', a.x + a.nx * 4 + a.tx * 0.6, a.z + a.nz * 4 + a.tz * 0.6, Math.atan2(-a.nx, -a.nz));
    else this.add('signTri', a.x + a.nx * 3.9 + a.tx, a.z + a.nz * 3.9 + a.tz, yawIn + Math.PI, { cell: signCell(R.int(4)) });
    this.add('signPlate', a.x - a.nx * 3.9 + a.tx * 2, a.z - a.nz * 3.9 + a.tz * 2, yawIn, { cell: signCell(R.pick([0, 1, 2, 4])) });
    this.add('slabAsphalt', end.x + end.tx * 3, end.z + end.tz * 3, Math.atan2(end.tx, end.tz), { dy: 0.055, sx: 12, sz: 12, ...this.tilt(end.x + end.tx * 3, end.z + end.tz * 3, Math.atan2(end.tx, end.tz)) });
    const L = end.s;
    for (let s = 14, k = 0; s < L - 4; s += 28, k++) { const p = Layout.along(pts, s), q = k % 2 ? 1 : -1; this.add(spec.lamp || 'lampClassic', p.x + p.nx * q * 3.9, p.z + p.nz * q * 3.9, Math.atan2(-p.nx * q, -p.nz * q)); }
    for (let s = 12; s < L - 8; s += 6.1) for (const q of [1, -1]) if (R.chance(spec.parked * 0.75)) { const p = Layout.along(pts, s); this.car(p.x + p.nx * q * 2.05, p.z + p.nz * q * 2.05, p.tx * q, p.tz * q); }
    if (spec.poles) this.powerLine((s) => { const p = Layout.along(pts, s); return [p.x + p.nx * 4.6, p.z + p.nz * 4.6, p.tx, p.tz]; }, 6, L);
  }

  car(x, z, tx, tz, dy = 0.06, R = this.rs.props) {
    const yaw = Math.atan2(-tz, tx) + (R.chance(0.35) ? Math.PI : 0) + R.range(-0.03, 0.03);
    this.add(R.weighted([['hatch', 4], ['sedan', 3], ['suv', 3], ['van', 1.2]]), x, z, yaw, { dy, color: R.pick(CARS), slopeX: this.tilt(x, z, yaw, 2).slopeX });
  }

  powerLine(at, s0, s1, R = this.rs.props) {
    let prev = null;
    for (let s = s0; s <= s1; s += 34) {
      const [x, z, tx, tz] = at(s);
      if (this.land.at(x, z) === CIRCUIT || this.land.at(x, z) === STRUCTURE) { prev = null; continue; }
      const y = this.ground.height(x, z), yaw = Math.atan2(-tz, tx);
      this.add(R.chance(0.2) ? 'utilityBox' : 'utility', x, z, yaw, { y });
      if (prev) { const d = Math.hypot(x - prev[0], z - prev[1]); if (d < 48) this.span('cable', prev[0], prev[1], x, z, { ya: prev[2] + 9.02, yb: y + 9.02, sy: 0.6 + d * 0.016 }); }
      prev = [x, z, y];
    }
  }

  // Service roads and promenades that run along the circuit.
  frontStreets() {
    const t = this.track, R = this.rs.streets, L = this.land;
    const dry = (x, z) => { const u = L.at(x, z); return (u === FREE || u === SPOT) && this.ground.height(x, z) > this.waterY + 1.4; };
    for (const side of [1, -1]) {
      // neighbouring districts with the same kind of street share one road
      const zs = this.zones[side], groups = [];
      for (const z of zs) { const g = groups[groups.length - 1]; if (g && g.street === z.spec.street) { g.s1 = z.s1; g.zones.push(z); } else groups.push({ street: z.spec.street, s0: z.s0, s1: z.s1, zones: [z] }); }
      for (const g of groups) {
        if (g.street === 'none') { for (const z of g.zones) this.verge(z); continue; }
        const X = g.street === 'service' ? SERVICE : PROM, [i0, n] = this.span01(g);
        // every point across the street has to be clear
        const mids = g.street === 'service' ? [3.8, 5.6, 7.4, 9.2, 11, SERVICE.walk1] : [3.8, PROM.walk1];
        const runs = this.line(side, X.walk1, i0, n, (x, z) => dry(x, z)).map((r) => {
          const ok = r.map((p) => mids.every((m) => dry(...this.out(p.i, side, m))));
          const parts = []; let cur = null; r.forEach((p, k) => { if (ok[k]) { if (!cur) parts.push(cur = []); cur.push(p.i); } else cur = null; }); return parts;
        }).flat().filter((r) => r.length * t.ds > 26);
        for (const r of runs) {
          const pts = r.map((i) => { const [x, z] = this.out(i, side, 0); return { x, z, nx: t.nx[i] * side, nz: t.nz[i] * side, i }; });
          this.ribbons.push({ type: g.street, pts, side });
          for (let k = 0; k + 1 < r.length; k++) for (let q = X.walk0 - 0.5; q <= X.walk1 + 0.5; q += 0.9) {
            // three steps between samples: the outside of a bend is stretched
            const [xa, za] = this.out(r[k], side, q), [xb, zb] = this.out(r[k + 1], side, q);
            for (let f = 0; f < 1; f += 0.34) { const x = xa + (xb - xa) * f, z = za + (zb - za) * f; if (L.at(x, z) === FREE) L.set(x, z, PAVED); }
          }
          this.dressStreet(r, side, g);
        }
      }
    }
  }

  // room kept free of crowns: trackside cameras and the circuit's own floodlights
  nearCam(x, z, d = 15) { for (const l of this.lamps) if ((l.x - x) ** 2 + (l.z - z) ** 2 < 64) return true; for (const c of this.cams) if ((c[0] - x) ** 2 + (c[1] - z) ** 2 < d * d) return true; return false; }

  dressStreet(r, side, group) {
    const t = this.track, R = this.rs.props, service = group.street === 'service', ds = t.ds;
    const at = (d, off) => { const i = r[Math.min(r.length - 1, Math.max(0, Math.round(d / ds)))], [x, z] = this.out(i, side, off); return [x, z, t.nx[i] * side, t.nz[i] * side, t.tx[i], t.tz[i], i]; };
    const zoneAt = (i) => { const s = i * ds; for (const z of group.zones) { let d = s - t.wrapS(z.s0); if (d < 0) d += t.length; if (d < z.s1 - z.s0) return z.spec; } return group.zones[0].spec; };
    const len = r.length * ds, clear = (x, z) => { const u = this.land.at(x, z); return u !== STRUCTURE && u !== LOT && u !== SPOT; };
    // lamps keep a fixed rhythm on the whole circuit, not per stretch
    for (const i of r) {
      const k = Math.round(i * ds / 15);
      if (Math.round(k * 15 / ds) !== i || k % 2 !== (side > 0 ? 0 : 1)) continue;
      const spec = zoneAt(i), [x, z, ox, oz] = at((r.indexOf(i)) * ds, service ? SERVICE.walk1 - 1.9 : PROM.walk1 - 0.5);
      if (spec.lamp && clear(x, z)) this.add(spec.lamp, x, z, Math.atan2(-ox, -oz), { dy: 0.1 });
    }
    // street trees near the barrier, where the driver sees them
    let next = R.range(4, 9);
    while (next < len - 4) {
      const [x, z, , , , , i] = at(next, service ? 2.6 : 2.7), spec = zoneAt(i);
      const every = spec.treeEvery || 14;
      if (spec.tree && clear(x, z) && !this.nearCam(x, z)) this.tree(spec.tree, x, z, R, 0.1, 0.8);
      next += every * R.range(0.82, 1.2);
    }
    if (service) {
      for (let d = 5; d < len - 5; d += 6) for (const off of [SERVICE.road0 + 1.1, SERVICE.road1 - 1.1]) {
        const [x, z, , , tx, tz, i] = at(d, off);
        if (R.chance(zoneAt(i).parked) && clear(x, z)) this.car(x, z, off < 6 ? tx : -tx, off < 6 ? tz : -tz);
      }
    }
    // furniture
    for (let d = R.range(5, 12); d < len - 4; d += R.range(7, 15)) {
      const off = service ? (R.chance(0.45) ? 3.3 : SERVICE.walk1 - 0.7) : R.range(2.4, 4.4);
      const [x, z, ox, oz, tx, tz, i] = at(d, off), spec = zoneAt(i);
      if (!clear(x, z)) continue;
      const id = R.pick(spec.props), facing = Math.atan2(-ox, -oz);
      if (R.chance(0.16)) { const c = R.int(3); this.add(['signRound', 'signTri', 'signPlate'][c], x, z, Math.atan2(-tx * side, -tz * side), { dy: 0.1, cell: signCell(c === 2 ? R.int(8) : R.int(4)) }); continue; }
      if (R.chance(0.06) && service) { this.add('busStop', x, z, Math.atan2(off < 5 ? ox : -ox, off < 5 ? oz : -oz), { dy: 0.1 }); continue; }
      if (id === 'cafeSet') { this.add(id, x, z, R.range(0, 6), { dy: 0.1, color: R.pick(FABRIC) }); continue; }
      if (id === 'bollard') { for (let k = -2; k <= 2; k++) this.add(id, x + tx * k * 1.5, z + tz * k * 1.5, 0, { dy: 0.1 }); continue; }
      this.add(id, x, z, facing + (id === 'flag' ? R.range(-0.5, 0.5) : 0), { dy: 0.1, color: id === 'flag' ? R.pick(FABRIC) : R.pick(CARS) });
    }
    // wires follow the outer pavement
    for (const zn of group.zones) {
      if (!zn.spec.poles) continue;
      const inside = r.filter((i) => zoneAt(i) === zn.spec); if (inside.length < 20) continue;
      const a = r.indexOf(inside[0]) * ds;
      this.powerLine((s) => { const [x, z, , , tx, tz] = at(a + s, (service ? SERVICE.walk1 : PROM.walk1) + 0.15); return [x, z, tx, tz]; }, 2, inside.length * ds - 2);
    }
  }

  // Country stretches: a fence and nothing else between the barrier and the land.
  verge(z) {
    const [i0, n] = this.span01(z), R = this.rs.props, id = R.pick(z.spec.fence || ['logRail']), p = this.protos[this.index.get(id)];
    if (!p) return;
    for (const run of this.line(z.side, 2.6, i0, n)) {
      const L = run[run.length - 1].s, color = id === 'hedge' ? [0.62, 0.7, 0.56] : R.pick(this.paint);
      for (let s = 0; s + p.w < L; s += p.w) { const a = Layout.along(run, s), b = Layout.along(run, s + p.w); if (this.land.at((a.x + b.x) / 2, (a.z + b.z) / 2) !== FREE || R.chance(0.02)) continue; this.span(id, a.x, a.z, b.x, b.z, { color }); }
    }
    if (z.spec.poles) for (const run of this.line(z.side, 5, i0, n)) this.powerLine((s) => { const a = Layout.along(run, s); return [a.x, a.z, a.tx, a.tz]; }, 3, run[run.length - 1].s);
    for (const run of this.line(z.side, 2.6, i0, n)) for (const q of run) this.land.stampRect(q.x, q.z, 0, 1, 1, LOT);
  }

  tree(tag, x, z, _, dy = 0, smin = 0.75) {
    const R = this.rs.trees;
    const list = this.byTag.get(tag) || this.byTag.get('garden') || this.byTag.get('street'); if (!list) return;
    // one species per stretch of street reads as planted, a mix reads as wild
    const p = list[hash(Math.floor(x / 110), Math.floor(z / 110), this.seed) % list.length], s = R.range(smin, 1.12);
    this.add(p, x, z, R.range(0, 6.28), { dy, sx: s, sy: s * R.range(0.92, 1.1), sz: s, color: this.leafTint(R, x, z) });
  }
  leafTint(R, x, z) {
    const w = noise2(x / 60, z / 60, 5 + this.noise), v = 0.52 + R.next() * 0.2;
    if (this.theme === 'forest' && w > 0.62 && R.chance(0.3)) return [v * 1.75, v * 1.12, v * 0.42]; // a few turning leaves
    return [v * (0.9 + w * 0.28), v * (0.97 + w * 0.06), v * (0.78 + R.next() * 0.2)];
  }

  // Billboards stand behind the street and face the traffic coming towards them.
  billboards() {
    const t = this.track, R = this.rs.boards;
    for (let s = 95, k = 0; s < t.length - 60; s += R.range(105, 190), k++) {
      const side = R.chance(0.5) ? 1 : -1, i = t.wrap(Math.round(s / t.ds)), z = this.zones[side].find((q) => { let d = s - t.wrapS(q.s0); if (d < 0) d += t.length; return d < q.s1 - q.s0; });
      const [x, zz] = this.out(i, side, this.frontage((z || this.zones[side][0]).spec) + 2.6);
      // turn it part-way from square-on to the road towards the oncoming cars
      const fx = -t.tx[i] * 0.86 - t.nx[i] * side * 0.5, fz = -t.tz[i] * 0.86 - t.nz[i] * side * 0.5, yaw = Math.atan2(fx, fz);
      if (!this.land.rectFree(x, zz, yaw, 11.6, 3) || this.ground.height(x, zz) < this.waterY + 1.4) continue;
      this.land.stampRect(x, zz, yaw, 11.6, 3.6, STRUCTURE);
      this.add(R.pick(['bbTwin', 'bbMono']), x, zz, yaw, { cell: billboardCell((k * 3 + R.int(2)) % BILLBOARDS) });
    }
  }

  // Parks and car parks are laid out before buildings can claim the land.
  openGround() {
    this.each((z, next, side) => {
      const kind = z.spec.open; if (!kind || kind === 'wild') return;
      const [i0, n] = this.span01(z), R = this.rs.open, W = kind === 'carpark' ? 20 : 16, D = kind === 'carpark' ? 17 : 15;
      for (let row = 0; row < (kind === 'carpark' ? 2 : 3); row++) for (const run of this.line(side, this.frontage(z.spec) + 0.8 + row * D + D / 2, i0, n)) {
        for (let s = W / 2; s < run[run.length - 1].s - W / 2; s += W) {
          const p = Layout.along(run, s), yaw = Math.atan2(-p.nx, -p.nz);
          if (!this.land.rectFree(p.x, p.z, yaw, W - 0.6, D - 0.6) || this.ground.height(p.x, p.z) < this.waterY + 1.5) continue;
          this.land.stampRect(p.x, p.z, yaw, W, D, OPEN);
          const tilt = this.tilt(p.x, p.z, yaw, 7), local = (lx, lz) => [p.x + lx * Math.cos(yaw) + lz * Math.sin(yaw), p.z - lx * Math.sin(yaw) + lz * Math.cos(yaw)];
          if (kind === 'carpark') {
            this.add('slabAsphalt', p.x, p.z, yaw, { dy: 0.06, sx: W + 0.05, sz: D + 0.05, ...tilt });
            for (const q of [-1, 1]) { const [bx, bz] = local(0, q * 5.7); this.add('bays', bx, bz, yaw, { dy: 0.08, sx: W, sz: 5, ...tilt }); for (let k = 0; k < 4; k++) if (R.chance(0.72)) { const [cx, cz] = local(-W / 2 + (k + 0.5) * W / 4.03 + 0.1, q * 5.7); this.car(cx, cz, Math.sin(yaw), Math.cos(yaw), 0.08); } }
            if (R.chance(0.4)) { const [lx, lz] = local(-W / 2, 0); this.add('lampTwin', lx, lz, yaw + Math.PI / 2); }
          } else {
            if (row === 1) this.add('slabPaving', p.x, p.z, yaw, { dy: 0.05, sx: W + 0.05, sz: 3, ...tilt });
            for (let k = 0; k < 3; k++) { const [tx, tz] = local(R.range(-W / 2 + 2, W / 2 - 2), row === 1 ? (R.chance(0.5) ? 5 : -5) + R.range(-1.5, 1.5) : R.range(-D / 2 + 2, D / 2 - 2)); if (!this.nearCam(tx, tz)) this.tree('park', tx, tz, R, -0.05); }
            const [bx, bz] = local(R.range(-4, 4), row === 1 ? 2.2 : 0); this.add(row === 1 ? 'bench' : 'bushA', bx, bz, row === 1 ? yaw + Math.PI : R.next() * 6, { color: row === 1 ? WHITE : this.leafTint(R, bx, bz) });
            if (row === 1 && R.chance(0.6)) { const [lx, lz] = local(W / 2 - 1, -2); this.add('lampClassic', lx, lz, 0); }
          }
        }
      }
    });
  }

  // ------------------------------------------------------------ plots
  pickProto(spec, R) {
    const tag = R.weighted(spec.lots), list = this.byTag.get(tag);
    return list ? R.pick(list) : -1;
  }

  // Try to put prototype p on a plot whose front edge passes through (fx, fz),
  // looking against (ox, oz). Returns true when it fits.
  plot(p, fx, fz, ox, oz, spec, R, setback, gap) {
    const pr = this.protos[p], d = pr.d + (pr.front || 0), yaw = Math.atan2(-ox, -oz), back = 1.2, depth = setback + d + back;
    const cx = fx + ox * depth / 2, cz = fz + oz * depth / 2;
    // the 2 m map rounds the pavement outwards, so the first strip of the plot is not tested
    const lead = 2.2;
    if (!this.land.rectFree(cx + ox * lead / 2, cz + oz * lead / 2, yaw, pr.w + 0.6, depth - lead)) return false;
    const bx = fx + ox * (setback + (pr.front || 0) + pr.d / 2), bz = fz + oz * (setback + (pr.front || 0) + pr.d / 2);
    // seat it on the slope: walls reach 2.6 m below the floor
    const c = Math.cos(yaw), s = Math.sin(yaw); let lo = 1e9, hi = -1e9;
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 1], [0, 0]]) { const lx = i * pr.w / 2, lz = j * pr.d / 2, h = this.ground.height(bx + lx * c + lz * s, bz - lx * s + lz * c); lo = Math.min(lo, h); hi = Math.max(hi, h); }
    if (hi - lo > 3 || lo < this.waterY + 1.6) return false;
    const front = this.ground.height(fx + ox * setback, fz + oz * setback), y = Math.min(lo + 2.3, Math.max(hi - 0.7, front)) + 0.06;
    this.land.stampRect(cx, cz, yaw, pr.w + gap, depth, LOT);
    this.chunkAt(bx, bz).lots.push({ p, x: bx, y, z: bz, yaw, w: pr.w + gap, setback, front: pr.front || 0, spec, id: ++this.lots, tint: R.pick(this.paint), tall: ['tower', 'apartment', 'office'].some((q) => (pr.tags || []).includes(q)) ? 0.82 + R.next() * (0.2 + 0.32 * this.heights) : 1 });
    return true;
  }

  // fill one side of a line with plots, left to right
  fillLine(run, spec, R, first = null) {
    const L = run[run.length - 1].s; let s = 0.5, once = first;
    while (s < L - 6) {
      let p = once ? this.pickProto({ lots: [[once, 1]] }, R) : this.pickProto(spec, R); if (p < 0) return;
      let done = false;
      for (let tries = 0; tries < 3 && !done; tries++) {
        const w = this.protos[p].w, gap = R.range(...spec.gap);
        if (s + w <= L) {
          const a = Layout.along(run, s), b = Layout.along(run, s + w), m = Layout.along(run, s + w / 2), l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
          let ox = (b.z - a.z) / l, oz = -(b.x - a.x) / l; if (ox * m.nx + oz * m.nz < 0) { ox = -ox; oz = -oz; }
          // front edge clears the inside of a bend: take the outermost of the chord and the arc
          const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, bulge = Math.max(0, (m.x - mx) * ox + (m.z - mz) * oz);
          if (l > w * 0.8 && this.plot(p, mx + ox * (bulge + 0.3), mz + oz * (bulge + 0.3), ox, oz, spec, R, R.range(...spec.setback), gap)) { s += w + gap; done = true; break; }
        }
        // too big for the space: try something else, narrower on the last go
        p = this.pickProto(spec, R); if (tries === 1) { const n = (this.byTag.get('row') || this.byTag.get('house') || []); if (n.length && !['docks', 'industry'].some((q) => spec === this.spec[q])) p = R.pick(n); }
      }
      once = null;
      if (!done) s += 4;
    }
  }

  rows() {
    const R = this.rs.plots;
    // side streets first: their corners face two ways
    for (const lane of this.lanes) {
      const spec = lane.zone.spec; if (!spec.lots.length) continue;
      for (const q of [1, -1]) {
        const run = lane.pts.map((p) => ({ ...p, x: p.x + p.nx * q * LANE.edge, z: p.z + p.nz * q * LANE.edge, nx: p.nx * q, nz: p.nz * q }));
        run.forEach((p, k) => { p.s = k ? run[k - 1].s + Math.hypot(p.x - run[k - 1].x, p.z - run[k - 1].z) : 0; });
        lane[q] = run;
      }
    }
    this.each((z, next, side) => {
      if (!z.spec.lots.length) return;
      const [i0, n] = this.span01(z);
      for (const run of this.line(side, this.frontage(z.spec), i0, n, (x, zz) => this.land.at(x, zz) !== CIRCUIT)) this.fillLine(run, z.spec, R, z.spec.first);
    });
    for (const lane of this.lanes) for (const q of [1, -1]) if (lane[q]) this.fillLine(lane[q], lane.zone.spec.back ? this.spec[lane.zone.spec.back] : lane.zone.spec, R);
    // rows behind the first, out to where the land takes over
    for (let row = 1; row < 6; row++) this.each((z, next, side) => {
      const back = z.spec.back ? this.spec[z.spec.back] : z.spec;
      if (!back.lots.length || row >= Math.max(z.spec.rows, z.spec.back ? 1 + back.rows : 0) + 1) return;
      const [i0, n] = this.span01(z);
      for (const run of this.line(side, this.frontage(z.spec) + 7 + row * 21, i0, n, (x, zz) => this.land.at(x, zz) !== CIRCUIT)) this.fillLine(run, back, R);
    });
  }

  // Beyond the streets: town blocks in the city, clusters on the hills elsewhere.
  outskirts() {
    const L = this.land, R = this.rs.plots, city = this.theme === 'city', step = city ? 36 : 19, lim = city ? 520 : 560;
    const towns = city ? this.spec.blocks : this.theme === 'forest' ? this.spec.village : this.spec.residential, tall = this.spec.downtown;
    const b = this.track.bounds;
    for (let gx = b.minX - lim; gx < b.maxX + lim; gx += step) for (let gz = b.minZ - lim; gz < b.maxZ + lim; gz += step) {
      const d = L.distance(gx, gz); if (d < 40 || d > lim) continue;
      const m = noise2(gx / 210, gz / 210, this.noise), lean = city ? 1 : this.theme === 'forest' ? m - 0.68 - d * 0.0002 : m - 0.5 - d * 0.0003;
      if (lean <= 0 || !R.chance(city ? 0.86 : 0.9)) continue;
      // streets of a cluster share one direction
      const yaw = city ? (R.chance(0.5) ? 0 : Math.PI / 2) + (R.chance(0.5) ? Math.PI : 0) : Math.round(noise2(gx / 420, gz / 420, this.noise + 9) * 5) * 0.4 + (Math.round(gz / step) % 2 ? Math.PI : 0);
      const spec = city ? this.spec[this.city.district(gx, gz)] || towns : towns, p = spec.lots.length ? this.pickProto(spec, R) : -1; if (p < 0) continue;
      const j = city ? 2 : 2.4;
      this.plot(p, gx + R.range(-j, j), gz + R.range(-j, j), -Math.sin(yaw), -Math.cos(yaw), { ...spec, yard: city ? 'none' : 'far', fence: null }, R, 0.5, 1.5);
    }
  }

  landmarks() {
    const L = this.land, R = this.rs.boards, b = this.track.bounds, t = this.track;
    const seek = (id, dMin, dMax, tries = 220) => {
      const p = this.index.get(id); if (p === undefined) return;
      for (let k = 0; k < tries; k++) {
        const x = R.range(b.minX - dMax, b.maxX + dMax), z = R.range(b.minZ - dMax, b.maxZ + dMax), d = L.distance(x, z);
        if (d < dMin || d > dMax) continue;
        const i = L.nearIndex(x, z), ox = x - t.px[i], oz = z - t.pz[i], l = Math.hypot(ox, oz);
        if (this.plot(p, x, z, ox / l, oz / l, { yard: 'none', fence: null }, R, 0, 2)) return;
      }
    };
    seek('watertower', 60, 150); seek('chapel', 55, 130); seek('lighthouse', 60, 260);
    if (this.theme === 'city') {
      // the quay: cranes, stacks of containers, moored boats
      for (let x = b.minX - 60; x < b.maxX + 80; x += 95) { const z = b.minZ - 104, c = this.protos[this.index.get('crane')]; if (!L.rectFree(x, z, 0, c.w + 2, c.d + 2)) continue; this.add('crane', x, z, Math.PI, { y: -0.1 }); L.stampRect(x, z, 0, c.w + 2, c.d + 2, STRUCTURE); }
      for (let x = b.minX - 180; x < b.maxX + 180; x += 13.6) for (let z = b.minZ - 88; z > b.minZ - 100; z -= 3.1) { if (!L.rectFree(x, z, 0, 12.4, 2.6) || R.chance(0.3)) continue; const n = 1 + R.int(4); for (let q = 0; q < n; q++) this.add('containers', x + R.range(-0.2, 0.2), z, 0, { dy: q * 2.6, color: R.pick(CONTAINERS) }); L.stampRect(x, z, 0, 12.4, 2.6, STRUCTURE); }
      for (let x = b.minX - 300; x < b.maxX + 300; x += R.range(26, 60)) this.add('yacht', x, b.minZ - R.range(165, 330), R.range(-0.4, 0.4), { y: this.waterY, sx: R.range(0.9, 1.9), sy: R.range(0.9, 1.6), sz: R.range(0.9, 1.7) });
    } else if (this.theme === 'coast') {
      for (let z = b.minZ - 150; z < b.maxZ + 150; z += R.range(22, 48)) this.add('yacht', b.minX - R.range(300, 520), z, R.range(0, 6.28), { y: this.waterY, sx: R.range(0.8, 1.5), sy: R.range(0.8, 1.3), sz: R.range(0.8, 1.4) });
    }
  }
}
