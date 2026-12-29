// What stands along the streets of Free Roam: districts, buildings, street furniture,
// parked cars and trees. Planned once from the world seed, the same on the page and in
// the worker (src/workers/roam.js); chunks are only a way of looking at the plan.
// Everything solid also goes into roads.solids, which is what cars collide with.
import { stream, streamSeed, cityCharacter } from '../seed.js';
import { noise2, hash, Rng } from '../rng.js';
import { Roads, KIND, KERB } from './roads.js';
import { TUNNEL } from '../track.js';
import { facades, CARS, CONTAINERS, FABRIC } from '../../render/scenery/districts.js';
import { shopCell, SHOP_SIGNS, HOME_SIGNS, billboardCell, BILLBOARDS, signCell } from '../../render/scenery/atlasMap.js';

export const CHUNK = 128, STRIDE = 15, WATER = -5.2; // edge of a chunk (m), numbers per item, height of the sea
export const chunkKey = (cx, cz) => (cx + 2048) * 4096 + cz + 2048;

// lots: [building tag or id, weight]; yard: what lies behind the houses
const ZONES = {
  downtown:   { lots: [['tower', 6], ['office', 3], ['mixed', 1]], gap: [2, 5], tree: 0.5, parked: 0.35, yard: 'paved', props: ['bench', 'planter', 'bin', 'kitBin', 'kitKiosk', 'kitPlant'] },
  offices:    { lots: [['office', 4], ['apartment', 2], ['mixed', 2], ['tower', 0.7]], gap: [1, 4], tree: 0.5, parked: 0.5, yard: 'parking', props: ['bench', 'bin', 'kitBin', 'kitPlant', 'hydrant', 'planter'] },
  highstreet: { lots: [['shop', 5], ['mixed', 4], ['restaurant', 1]], gap: [0.2, 1.4], tree: 0.4, parked: 0.6, yard: 'parking', props: ['kitKiosk', 'bin', 'kitBin', 'mailbox', 'hydrant', 'bench', 'kitCrate'] },
  flats:      { lots: [['apartment', 6], ['mixed', 1.5], ['shop', 0.8]], gap: [2, 7], tree: 0.7, parked: 0.6, yard: 'lawn', props: ['bin', 'kitBin', 'bench', 'hydrant', 'mailbox', 'kitCrate'] },
  society:    { lots: [], tree: 0.8, parked: 0.45, yard: 'society', props: ['bin', 'kitBin', 'bench', 'mailbox', 'hydrant'] },
  rows:       { lots: [['row', 4], ['bungalow', 3.4], ['house', 1.4], ['shop', 0.7]], gap: [0, 1.5], tree: 0.85, parked: 0.65, yard: 'lawn', props: ['bin', 'mailbox', 'hydrant', 'kitBin'] },
  works:      { lots: [['warehouse', 4], ['industrial', 1.6], ['petrol', 0.5]], gap: [5, 10], tree: 0.1, parked: 0.35, yard: 'works', props: ['bollard', 'kitCrate', 'bin'] },
  retail:     { lots: [['commercial', 3], ['petrol', 0.8], ['restaurant', 1]], gap: [5, 10], tree: 0.4, parked: 0.3, yard: 'parking', props: ['bin', 'bollard', 'hydrant'] },
  plaza:      { lots: [], tree: 0.8, parked: 0.3, yard: 'plaza', props: ['bench', 'planter', 'kitPlant'] },
  park:       { lots: [], tree: 1, parked: 0.35, yard: 'park', props: ['bench', 'bin'] },
};
// the kit's towers come from the smallest photographs: fewer of them
const COARSE = new Set(['towerD', 'aptC']); // seen less often than the others of their kind
const WHITE = [1, 1, 1], FLAT = { sx: 1, sy: 1, sz: 1 };
// size of what a car runs into, where it is not the whole shape
const POST = { lamp: 0.3, tree: 0.55, sign: 0.22, pole: 0.35 }, SOFT = new Set(['kitCrate', 'grass', 'litter']);

export class City extends Roads {
  // tunnel: false where its model cannot be loaded, then it must not exist for the physics
  constructor(seed, { tunnel = true } = {}) {
    super(seed); const ch = this.character = cityCharacter(seed), R = stream(seed, 'roam/districts'); this.ns = streamSeed(seed, 'roam/noise') & 1023;
    const { xs, zs, cols, rows } = this, P = this.park, W = Math.max(xs[cols], zs[rows]), a = R.next() * 6.283, cx = Math.cos(a) * W * 0.22, cz = Math.sin(a) * W * 0.22, side = R.chance(0.5) ? 1 : -1;
    this.blocks = []; this.gates = []; // gates: where a housing society opens to the street
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const g = (dir, line, seg, wide) => { const k = KIND[wide ? 'arterial' : 'street']; return this.open(dir, line, seg) ? k.half + k.walk : 0; };
      const b = { i, j, x0: xs[i] + g(0, i, j, this.wideX[i]), x1: xs[i + 1] - g(0, i + 1, j, this.wideX[i + 1]), z0: zs[j] + g(1, j, i, this.wideZ[j]), z1: zs[j + 1] - g(1, j + 1, i, this.wideZ[j + 1]) }, mx = (xs[i] + xs[i + 1]) / 2, mz = (zs[j] + zs[j + 1]) / 2;
      const d = Math.hypot(mx - cx, mz - cz) / W + (noise2(i * 0.9 + 5, j * 0.9 + 5, this.ns) - 0.5) * 0.35, n = noise2(i * 1.7 + 40, j * 1.7, this.ns + 1);
      b.zone = (i === P.i || i === P.i + 1) && (j === P.j || j === P.j + 1) ? 'park' : j < 2 && mx * side > -W * 0.1 ? 'works' : d < 0.26 + 0.1 * ch.core ? (n > 0.86 ? 'plaza' : 'downtown') : n > 0.9 - ch.green * 0.08 ? 'park' : d < 0.5 ? (n < 0.42 ? 'highstreet' : 'offices') : n < 0.14 ? 'retail' : n < 0.32 ? 'highstreet' : d < 0.85 ? 'flats' : 'rows';
      if (b.zone === 'flats' && hash(i, j, this.ns + 2) % 5 < 2 && b.x1 - b.x0 > 86 && b.z1 - b.z0 > 86) b.zone = 'society';
      b.spec = ZONES[b.zone]; b.lawn = ['park', 'lawn', 'society'].includes(b.spec.yard); this.blocks.push(b);
    }
    // the park's lake lies where its four blocks meet
    const c = this.blocks[P.j * cols + P.i], e = this.blocks[(P.j + 1) * cols + P.i + 1], r = 34, x = xs[P.i + 1], z = zs[P.j + 1]; this.lake = { x, z, r, level: this.height(x, z) - 0.9, squash: 0.82, yaw: R.next() * 3.14 }; this.lawnRect = [c.x0, c.z0, e.x1, e.z1];
    if (tunnel) this.dig();
    this.water = { ponds: [this.lake], streams: [] };
  }
  lakeAt(x, z) { const p = this.lake, c = Math.cos(p.yaw), s = Math.sin(p.yaw), dx = x - p.x, dz = z - p.z; return Math.hypot(dx * c + dz * s, (-dx * s + dz * c) / p.squash) / p.r * (1 + 0.12 * Math.sin(Math.atan2(dz, dx) * 3 + p.x)); }

  // The land the roads lie on. Beyond the highway it falls to the sea on the -z side.
  land(x, z) {
    let h = this.height(x, z) - 0.14; const b = this.ring, sm = (a, c, v) => { const t = Math.max(0, Math.min(1, (v - a) / (c - a))); return t * t * (3 - 2 * t); };
    h -= sm(b.z0 - 22, b.z0 - 90, z) * 15;
    // open country between the last street and the highway: rolling fields, level beside the roads
    const { xs, zs, cols, rows } = this, out = Math.max(xs[0] - x, x - xs[cols], zs[0] - z, z - zs[rows]); if (out > 26) { let near = 1e9; for (const r of this.ramps) { const u = (x - r[0]) * r[2] + (z - r[1]) * r[3]; if (u > -20 && u < 400) near = Math.min(near, Math.abs((x - r[0]) * r[3] - (z - r[1]) * r[2])); } const in_ = Math.min(x - b.x0, b.x1 - x, z - b.z0, b.z1 - z), level = sm(26, 90, out) * sm(24, 95, near) * sm(26, 100, in_); h += level * (-1.5 + 15 * noise2(x / 130 + 3, z / 130 + 3, this.ns + 6) ** 2); }
    const far = Math.max(b.x0 - x, x - b.x1, z - b.z1, 0); if (far > 0) h += (sm(26, 260, far) * (6 + 16 * noise2(x / 210 + 9, z / 210 + 9, this.ns + 4)) + sm(160, 640, far) * 105 * noise2(x / 330 + 5, z / 330 + 5, this.ns + 5) ** 1.5) * sm(b.z0 - 60, b.z0 + 120, z);
    const d = this.lakeAt(x, z); if (d < 1.7) { const bank = this.lake.level + 0.62, bed = this.lake.level - 2.7 * (1 - sm(0, 1, d * 0.95)) - 0.35; h = d < 1 ? Math.min(h, bed + (bank - bed) * sm(0.72, 1, d)) : bank + (h - bank) * sm(1, 1.7, d); }
    return h;
  }

  // What a wheel stands on: the streets, and beyond them the land as it is drawn, which has
  // hills of its own. Under the hill of the tunnel it is the road.
  drive(x, z) {
    const h = this.height(x, z), g = this.ground; if (!g) return h;
    if (this.inGrid(x, z)) { const d = this.lakeAt(x, z); if (d > 2.2) return h; const t = Math.max(0, Math.min(1, (d - 1.7) / 0.5)), l = Math.min(h, g.height(x, z)); return l + (h - l) * t * t * (3 - 2 * t); }
    const near = this.ringAt(x, z), i = near.i; if (i >= 0 && this.tunnel[i] && near.d < 14) return h;
    const e = this.edge(x, z).d; if (e < 1.5) return h; const l = g.height(x, z), t = Math.min(1, (e - 1.5) / 6), k = t * t * (3 - 2 * t); return Math.max(h + (l - h) * k, Math.min(l, h + 0.02));
  }
  slope(x, z) { if (!this.ground || this.inGrid(x, z) && this.lakeAt(x, z) > 2.2) return super.slope(x, z); const e = 1.3, l = this.lie ??= [0, 0]; l[0] = (this.drive(x + e, z) - this.drive(x - e, z)) / (2 * e); l[1] = (this.drive(x, z + e) - this.drive(x, z - e)) / (2 * e); return l; }
  // in the lake or the sea so deep that the car would drown, or past the end of the land
  drowned(x, z) { const y = this.drive(x, z), b = this.bounds, m = b.size / 2 + 640; return y < WATER - 0.7 || (this.lakeAt(x, z) < 1.15 && y < this.lake.level - 0.75) || Math.abs(x - b.cx) > m || Math.abs(z - b.cz) > m; }

  // ------------------------------------------------------------ the plan
  // protos: [{ id, kind, tags, w, d, h, front, spread }], ground: GroundGrid of the drawn land
  furnish(protos, ground, budget) {
    this.protos = protos; this.ground = ground; this.density = budget.density; this.index = new Map(protos.map((p, i) => [p.id, i])); this.byTag = new Map(); this.chunks = new Map(); this.lamps = []; this.shops = [];
    protos.forEach((p, i) => { for (const t of new Set([...(p.tags || []), p.id])) { if (!this.byTag.has(t)) this.byTag.set(t, []); this.byTag.get(t).push(i); } });
    this.radius = protos.map((p) => Math.hypot(p.w, p.d + (p.front || 0) * 2, p.h) / 2); this.paint = facades('city', this.character.palette);
    this.lots(); this.kerbside = true; this.streets(); this.kerbside = false; this.junctions(); this.highway(); return this;
  }
  chunkAt(x, z) { const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK), k = chunkKey(cx, cz); let c = this.chunks.get(k); if (!c) this.chunks.set(k, c = { cx, cz, items: [] }); return c; }
  // y: height above the pavement or land under it
  add(id, x, z, yaw, { y = null, dy = 0, sx = 1, sy = 1, sz = 1, color = WHITE, cell = null, solid = true, slope = null } = FLAT) {
    const p = typeof id === 'number' ? id : this.index.get(id); if (p === undefined) return -1; const pr = this.protos[p]; if (this.kerbside && this.gates.some(([a, b]) => Math.abs(a - x) < 8 && Math.abs(b - z) < 14)) return -1; // nothing at the kerb blocks a gate
    const chunk = this.chunkAt(x, z); chunk.items.push(p, x, (y ?? this.height(x, z) + KERB) + dy, z, yaw, sx, sy, sz, slope ? slope[0] : 0, slope ? slope[1] : 0, color[0], color[1], color[2], cell ? cell[0] : 0, cell ? cell[1] : 0);
    if (solid && !SOFT.has(pr.id) && !SOFT.has(pr.kind) && dy < 1.5) { const post = POST[pr.kind] && pr.id !== 'busStop' ? POST[pr.kind] : 0, i = this.solids.add(x, z, yaw, post || pr.w * sx, post || pr.d * sz, pr.h * sy, 'concrete'); (this.things ??= new Map()).set(i, { chunk, k: chunk.items.length / STRIDE - 1 }); }
    if (pr.kind === 'lamp') this.lamps.push(x, z, yaw, p); return p;
  }
  pick(lots, R) { const l = this.byTag.get(R.weighted(lots)); if (!l) return -1; let p = R.pick(l); if (COARSE.has(this.protos[p].id) && R.chance(0.6)) p = R.pick(l); return p; }
  tilt(x, z, yaw, e = 3) { const c = Math.cos(yaw), s = Math.sin(yaw), g = (a, b) => this.height(a, b); return [(g(x + c * e, z - s * e) - g(x - c * e, z + s * e)) / (2 * e), (g(x + s * e, z + c * e) - g(x - s * e, z - c * e)) / (2 * e)]; }
  leaf(R, x, z) { const w = noise2(x / 60, z / 60, 5 + this.ns), v = 0.52 + R.next() * 0.2; return [v * (0.9 + w * 0.28), v * (0.97 + w * 0.06), v * (0.78 + R.next() * 0.2)]; }
  tree(tag, x, z, R, lo = 0.7, hi = 1.05) {
    const l = this.byTag.get(tag) || this.byTag.get('street'); if (!l) return; const s = R.range(lo, hi), p = l[hash(Math.floor(x / 90), Math.floor(z / 90), this.ns) % l.length]; this.add(p, x, z, R.next() * 6.28, { dy: -0.08, sx: s, sy: s * R.range(0.92, 1.1), sz: s, color: this.leaf(R, x, z) });
  }
  car(x, z, yaw, R) { this.add(R.weighted([['hatch', 4], ['sedan', 3], ['suv', 3], ['van', 1.2]]), x, z, yaw + (R.chance(0.3) ? Math.PI : 0) + R.range(-0.03, 0.03), { dy: -KERB + 0.01, color: R.pick(CARS), slope: this.tilt(x, z, yaw) }); }

  // ------------------------------------------------------------ blocks
  lots() {
    for (const b of this.blocks) {
      const R = stream(this.seed, 'roam/block', b.j * this.cols + b.i), S = b.spec, w = b.x1 - b.x0, d = b.z1 - b.z0, deep = Math.min(30, d * 0.42, w * 0.42); b.taken = [];
      if (S.lots.length) {
        this.row(b, R, b.x0, b.z0, 1, 0, 0, -1, w, deep); this.row(b, R, b.x1, b.z1, -1, 0, 0, 1, w, deep);
        this.row(b, R, b.x1, b.z0 + deep + 3, 0, 1, 1, 0, d - 2 * deep - 6, deep); this.row(b, R, b.x0, b.z1 - deep - 3, 0, -1, -1, 0, d - 2 * deep - 6, deep);
      }
      this.yard(b, R, deep);
    }
  }
  // buildings side by side from (x, z) along (ux, uz), facing (ox, oz)
  row(b, R, x, z, ux, uz, ox, oz, L, deep) {
    const S = b.spec, yaw = Math.atan2(ox, oz); let s = R.range(0, 1.5);
    while (s < L - 6) {
      let p = -1, pr = null;
      for (let k = 0; k < 7; k++) { const q = this.pick(k < 5 ? S.lots : [['row', 1], ['shop', 1]], R), c = q < 0 ? null : this.protos[q]; if (c && this.wide(c) <= L - s && c.d + (c.front || 0) + 0.8 <= deep) { p = q; pr = c; break; } }
      if (p < 0) { s += 3; continue; }
      const W = this.wide(pr), front = (pr.front || 0) + (pr.tags.includes('tower') ? 2 : 0.5) + (S.yard === 'lawn' ? R.range(0.5, 2) : 0), back = front + pr.d / 2, cx = x + ux * (s + W / 2) - ox * back, cz = z + uz * (s + W / 2) - oz * back;
      this.building(b, p, cx, cz, yaw, R); s += W + R.range(...S.gap);
    }
  }
  wide(p) { return p.w + (p.tags.includes('tower') && !p.kit ? 3.4 : 0); }
  building(b, p, x, z, yaw, R) {
    const pr = this.protos[p], c = Math.cos(yaw), s = Math.sin(yaw); let lo = 1e9; for (const i of [-0.5, 0.5]) for (const j of [-0.5, 0.5]) lo = Math.min(lo, this.height(x + i * pr.w * c + j * pr.d * s, z - i * pr.w * s + j * pr.d * c));
    const tint = R.pick(this.paint), v = 0.5 + R.next() * 0.14, tall = pr.kit ? 1 : pr.tags.some((t) => t === 'tower' || t === 'apartment' || t === 'office') ? 0.85 + R.next() * (0.2 + 0.4 * this.character.height) : 1, k = pr.kit ? 0.82 + R.next() * 0.3 : 0;
    // photographed walls keep their colours and vary in tone only
    this.add(p, x, z, yaw, { y: lo + (pr.kit ? 0.05 : KERB), sy: tall, color: k ? [k, k * R.range(0.95, 1.02), k * R.range(0.92, 1.02)] : [tint[0] * v, tint[1] * v, tint[2] * v], cell: pr.kit ? null : shopCell(R.int(SHOP_SIGNS)), solid: false });
    const petrol = pr.tags.includes('petrol'); // a canopy to drive under: only its kiosk and pumps are solid
    if (petrol) { const at = (lx, lz, w, d, h) => this.solids.add(x + lx * c + lz * s, z - lx * s + lz * c, yaw, w, d, h); at(3, -pr.d / 2 + 4, 15, 8, 4); for (const X of [-6, -1, 4]) at(X, 4.5, 1.3, 6, 2); at(pr.w / 2 - 2, pr.d / 2 - 1.5, 2.3, 0.5, 7); }
    else { const pod = this.wide(pr) - pr.w; this.solids.add(x, z, yaw, pr.w + (pod ? 3 : 0), pr.d + (pod ? 3 : 0), pr.h * tall); if (pr.front > 3) this.solids.add(x + s * (pr.d / 2 + pr.front / 2), z + c * (pr.d / 2 + pr.front / 2), yaw, pr.w * 0.6, pr.front - 0.6, 1.2); }
    b.taken.push([x, z, c, s, pr.w / 2 + 1, pr.d / 2 + (pr.front || 0) + 1]);
    if (pr.tags.some((t) => ['shop', 'mixed', 'commercial', 'restaurant', 'petrol'].includes(t))) { const d = pr.d / 2 + (pr.front || 0) + 2; this.shops.push(x + s * d, z + c * d); }
  }
  free(b, x, z, r) { for (const [cx, cz, c, s, hw, hd] of b.taken) { const dx = x - cx, dz = z - cz; if (Math.abs(dx * c - dz * s) < hw + r && Math.abs(dx * s + dz * c) < hd + r) return false; } return x - r > b.x0 && x + r < b.x1 && z - r > b.z0 && z + r < b.z1; }

  // what fills the inside of a block
  yard(b, R, deep) {
    if (b.zone === 'society') return this.society(b, R);
    const kind = b.spec.yard, D = Math.min(1.2, this.density), x0 = b.x0, x1 = b.x1, z0 = b.z0, z1 = b.z1, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    if (kind === 'park' || kind === 'plaza') {
      const city = b.zone === 'park' && b.x0 >= this.lawnRect[0] - 1 && b.x1 <= this.lawnRect[2] + 1 && b.z0 >= this.lawnRect[1] - 1 && b.z1 <= this.lawnRect[3] + 1, step = kind === 'park' ? 9.5 : 13;
      b.paths = kind === 'park';
      for (let z = z0 + 5; z < z1 - 4; z += step) for (let x = x0 + 5; x < x1 - 4; x += step) {
        const X = x + R.range(-2.6, 2.6), Z = z + R.range(-2.6, 2.6), roll = R.next(), path = Math.min(Math.abs(X - mx), Math.abs(Z - mz));
        if (city && this.lakeAt(X, Z) < 1.5) continue; if (kind === 'park' && path < 3.2) continue;
        if (roll < (kind === 'park' ? 0.6 : 0.5) * D) this.tree('park', X, Z, R, 0.62, 1); else if (roll < 0.8 && kind === 'park') this.add('bushA', X, Z, roll * 40, { color: this.leaf(R, X, Z), solid: false }); else if (kind === 'plaza' && roll < 0.85) this.add(R.pick(['planter', 'bench', 'kitPlant', 'cafeSet']), X, Z, Math.round(roll * 40) * 1.571, { color: R.pick(FABRIC) });
      }
      for (let k = -1; k <= 1; k += 2) for (let t = 12; t < Math.min(x1 - x0, z1 - z0) / 2 - 4; t += 17) { this.add('lampClassic', mx + k * t, mz + 2.4, 0); this.add('lampClassic', mx + 2.4, mz + k * t + 6, 0); this.add('bench', mx + k * (t + 6), mz - 2.3, 0); }
      if (kind === 'plaza') this.add('flag', mx, mz, 0.6, { color: R.pick(FABRIC) }); return;
    }
    const m = deep + 4; if (x1 - x0 < 2 * m + 12 || z1 - z0 < 2 * m + 12) return;
    if (kind === 'parking') {
      b.asphalt = [x0 + m, z0 + m, x1 - m, z1 - m];
      for (let z = z0 + m + 4; z < z1 - m - 3; z += 9.5) for (let x = x0 + m + 3; x < x1 - m - 2; x += 2.9) if (R.chance(0.42 * D) && this.free(b, x, z, 2.6)) this.car(x, z, Math.PI / 2, R);
      this.add('lampTwin', mx, mz, 0);
    } else if (kind === 'works') {
      b.asphalt = [x0 + m, z0 + m, x1 - m, z1 - m];
      for (let z = z0 + m + 3; z < z1 - m - 3; z += 6) for (let x = x0 + m + 7; x < x1 - m - 6; x += 14) if (R.chance(0.42) && this.free(b, x, z, 6.5)) { const n = 1 + R.int(3); for (let q = 0; q < n; q++) this.add('containers', x, z, 0, { dy: q * 2.6, color: R.pick(CONTAINERS) }); }
    } else for (let z = z0 + m; z < z1 - m; z += 8.5) for (let x = x0 + m; x < x1 - m; x += 8.5) { const X = x + R.range(-2.5, 2.5), Z = z + R.range(-2.5, 2.5), roll = R.next(); if (!this.free(b, X, Z, 1.6)) continue; if (roll < 0.5 * D) { if (kind === 'lawn') this.tree('garden', X, Z, R, 0.55, 0.9); else this.tree('street', X, Z, R, 0.6, 0.9); } else if (roll < 0.62) this.add(kind === 'lawn' ? 'bushB' : 'planter', X, Z, roll * 50, { color: kind === 'lawn' ? this.leaf(R, X, Z) : WHITE, solid: kind !== 'lawn' }); }
  }

  // A housing society: five towers round a garden, behind a wall with one gate. u and v
  // are metres from the middle of the block, v growing from the gate to the far side.
  society(b, R) {
    const mx = (b.x0 + b.x1) / 2, mz = (b.z0 + b.z1) / 2, k = hash(b.i, b.j, this.ns + 3) % 2 ? 1 : -1, hu = (b.x1 - b.x0) / 2, hv = (b.z1 - b.z0) / 2, turn = k > 0 ? 0 : Math.PI, D = Math.min(1.2, this.density);
    const at = (u, v) => [mx + k * u, mz + k * v], put = (id, u, v, yaw = 0, o) => { const [x, z] = at(u, v); return this.add(id, x, z, yaw + turn, o); }, block = (u, v, w, d, h, yaw = 0) => { const [x, z] = at(u, v); this.solids.add(x, z, yaw + turn, w, d, h); }, OUT = Math.PI; // yaw OUT: facing the gate
    const gu = 12, gv = 15, road = 6.5, ou = gu + road, ov = gv + road; // the garden, and the road round it
    b.drives = [[-4, -hv - 1, 4, -gv], [-ou, -ov, ou, -gv], [-ou, gv, ou, ov], [-ou, -gv, -gu, gv], [gu, -gv, ou, gv]].map(([u0, v0, u1, v1]) => { const [x0, z0] = at(u0, v0), [x1, z1] = at(u1, v1); return [Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1)]; });
    { const [x, z] = at(0, -hv); this.gates.push([x, z]); }
    // the wall, in panels stretched to fit
    const wall = (u0, v0, u1, v1) => { const L = Math.hypot(u1 - u0, v1 - v0), n = Math.max(1, Math.round(L / 6)), yaw = Math.atan2(-(v1 - v0), u1 - u0); for (let q = 0; q < n; q++) { const t = (q + 0.5) / n, u = u0 + (u1 - u0) * t, v = v0 + (v1 - v0) * t, [x, z] = at(u, v); put('societyWall', u, v, yaw, { sx: L / n / 6, slope: this.tilt(x, z, yaw + turn), solid: false }); block(u, v, L / n + 0.1, 0.7, 2.2, yaw); } };
    const e = 0.7; wall(-hu + e, -hv + e, -9, -hv + e); wall(9.5, -hv + e, hu - e, -hv + e); wall(hu - e, -hv + e, hu - e, hv - e); wall(hu - e, hv - e, -hu + e, hv - e); wall(-hu + e, hv - e, -hu + e, -hv + e); wall(-9, -hv + e, -5.8, -hv + e);
    const name = shopCell(SHOP_SIGNS + hash(b.i, b.j, 7) % HOME_SIGNS); put('societyGate', 0, -hv + 1.2, OUT, { cell: name, solid: false }); for (const s of [1, -1]) block(s * 5.2, -hv + 1.2, 1.4, 1.4, 5); block(-7.4, -hv + 1.8, 2.5, 2.5, 2.6);
    // towers face the garden: two on each side, one at the end
    const tint = R.pick(this.paint), side = Math.min(hu - 9.5, ou + 16.5), tower = (u, v, yaw) => { const p = this.index.get('societyTower'); if (p === undefined) return; const [x, z] = at(u, v), n = this.solids.n, t = tint, c = 0.6; this.building(b, p, x, z, yaw + turn, R); void n; const a = this.chunkAt(x, z).items; a[a.length - 5] = t[0] * c; a[a.length - 4] = t[1] * c; a[a.length - 3] = t[2] * c; };
    const far = Math.min(hv - 13.5, 27); for (const s of [1, -1]) for (const v of [-Math.min(14, far), Math.min(hv - 27, 14)]) tower(s * side, v, -s * Math.PI / 2); tower(0, hv - 10, OUT);
    // garden: paths cross at the pavilion; playground and pool in the front corners
    put('pavilion', 0, 0, 0, { solid: false }); block(0, 0, 4.4, 4.4, 3.4); for (const [u, v] of [[-7.5, -9.5], [7.5, -9.5], [-7.5, 9.5], [7.5, 9.5], [-8, 0], [8, 0]]) this.tree('garden', ...at(u, v), R, 0.5, 0.7);
    for (const s of [1, -1]) { put('bench', s * 4.6, -5, s > 0 ? -Math.PI / 2 : Math.PI / 2); put('bench', s * 4.6, 6, s > 0 ? -Math.PI / 2 : Math.PI / 2); put('lampClassic', s * (gu - 1), -gv + 1.2); put('lampClassic', s * (gu - 1), gv - 1.2); put('lampClassic', s * 5.4, -ov - 7); }
    const fu = Math.min(hu - 9, 25), fv = -hv + 9.5; if (hv > 47) { put('playground', fu, fv, 0, { solid: false }); block(fu - 3.7, fv - 2.3, 1.7, 1.7, 2.5); put('societyPool', -fu, fv, OUT, { solid: false }); }
    for (let u = -hu + 5; u < hu - 4; u += 7) { if (Math.abs(u) < 14) continue; this.tree('garden', ...at(u, hv - 3.4), R, 0.5, 0.75); } for (const s of [1, -1]) for (let v = -hv + 20; v < hv - 5; v += 8) if (R.chance(0.7 * D)) put('bushB', s * (hu - 2.4), v, R.next() * 6, { color: this.leaf(R, mx, mz + v), solid: false });
    // residents' cars, nose to the towers' side of the ring road
    for (const s of [1, -1]) for (let v = -gv + 1; v < gv; v += 3) if (R.chance(0.55 * D)) { const [x, z] = at(s * (ou - 1.4), v * 1.0); if (Math.abs(v) > 2) this.add(R.weighted([['hatch', 4], ['sedan', 3], ['suv', 3]]), x, z, turn + Math.PI / 2, { dy: 0.01, color: R.pick(CARS), slope: this.tilt(x, z, turn + Math.PI / 2) }); v += 2.4; }
  }

  // ------------------------------------------------------------ along the streets
  specAt(e, s, side) { const x = e.ax + e.tx * s + e.tz * side * (e.half + e.walk + 6), z = e.az + e.tz * s - e.tx * side * (e.half + e.walk + 6); return this.blockAt(x, z)?.spec || ZONES.rows; }
  streets() {
    this.edges.forEach((e, n) => {
      if (e.ramp) return this.ramp(e, n); const R = stream(this.seed, 'roam/edge', n), wide = e.kind === 'arterial', D = Math.min(1.25, this.density), cut = 13 + (wide ? 2 : 0), at = (s, l) => [e.ax + e.tx * s + e.tz * l, e.az + e.tz * s - e.tx * l];
      for (const side of [1, -1]) {
        const face = Math.atan2(-e.tz * side, e.tx * side), kerb = side * (e.half + 0.55), lane = side * (e.half - 1.15); // face: towards the road
        for (let s = cut + (side > 0 ? 0 : wide ? 0 : 15); s < e.len - cut; s += 30) { const [x, z] = at(s, kerb); this.add(wide ? 'lampModern' : this.specAt(e, s, side) === ZONES.rows ? 'lampClassic' : 'lampModern', x, z, face); }
        for (let s = cut + 7; s < e.len - cut; s += 10) { const S = this.specAt(e, s, side), [x, z] = at(s + R.range(-1, 1), side * (e.half + 1.15)), roll = R.next(); if (((s - cut) % 30) < 4) continue; if (roll < S.tree * 0.62 * D) this.tree('street', x, z, R, 0.55, wide ? 0.9 : 0.75); }
        for (let s = cut + 3; s < e.len - cut - 3; s += 6.3) if (R.chance(this.specAt(e, s, side).parked * (wide ? 0.55 : 0.9))) { const [x, z] = at(s, lane); this.car(x, z, Math.atan2(-e.tz * side, e.tx * side), R); }
        for (let s = R.range(cut, cut + 12); s < e.len - cut; s += R.range(13, 26) / D) {
          const S = this.specAt(e, s, side), id = R.pick(S.props), out = id === 'kitKiosk' || id === 'bench' || id === 'planter' || id === 'kitPlant', [x, z] = at(s, side * (e.half + (out ? e.walk - 0.9 : 0.75)));
          if (R.chance(0.13)) { const c = R.int(3), [a, b] = at(s, kerb); if (c === 2) this.add('kitSign', a, b, Math.atan2(-e.tx * side, -e.tz * side)); else this.add(['signRound', 'signPlate'][c], a, b, Math.atan2(-e.tx * side, -e.tz * side), { cell: signCell(c ? R.int(8) : R.int(4)) }); } else this.add(id, x, z, out ? face : face + Math.PI, { color: R.pick(CARS) });
        }
        if (wide && R.chance(0.5)) { const [x, z] = at(e.len * R.range(0.4, 0.6), side * (e.half + e.walk - 1.1)); this.add('busStop', x, z, face); }
      }
    });
  }
  ramp(e, n) {
    const R = stream(this.seed, 'roam/ramp', n), at = (s, l) => [e.ax + e.tx * s + e.tz * l, e.az + e.tz * s - e.tx * l];
    for (const side of [1, -1]) { for (let s = side > 0 ? 24 : 42; s < e.len - 20; s += 36) { const [x, z] = at(s, side * (e.half + 1.4)); this.add('lampModern', x, z, Math.atan2(-e.tz * side, e.tx * side), { y: this.ground.height(x, z) }); } }
    const [x, z] = at(e.len - 48, -(e.half + 9)); this.add(R.pick(['bbTwin', 'bbMono']), x, z, Math.atan2(-e.tx, -e.tz) + Math.PI, { y: this.ground.height(x, z), cell: billboardCell(R.int(BILLBOARDS)) });
  }
  junctions() {
    const { xs, zs, cols, rows } = this;
    for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) {
      if (i === this.park.i + 1 && j === this.park.j + 1) continue; const wx = KIND[this.wideX[i] ? 'arterial' : 'street'].half, wz = KIND[this.wideZ[j] ? 'arterial' : 'street'].half;
      const lights = this.wideX[i] || this.wideZ[j]; for (const [a, b] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { const x = xs[i] + a * (wx + 1.5), z = zs[j] + b * (wz + 1.5); if (lights) this.add('trafficLight', x, z, a === b ? (a > 0 ? Math.PI : 0) : a > 0 ? -Math.PI / 2 : Math.PI / 2); else if (a === b) this.add('signTri', x, z, a > 0 ? 0 : Math.PI, { cell: signCell(0) }); }
    }
  }
  // guard rails, lamps and boards of the loop; the tunnel's walls
  highway() {
    const R = stream(this.seed, 'roam/highway'), T = this.tunnels[0], hw = this.halfW, rail = hw + 1.7, mouth = (x, z) => this.ramps.some((r) => Math.abs((x - r[0]) * r[3] - (z - r[1]) * r[2]) < KIND.arterial.half + 6 && (x - r[0]) * r[2] + (z - r[1]) * r[3] > 0 && Math.hypot(x - r[0], z - r[1]) < 60), near = T ? T.i0 - 2 : -1e9, far = T ? T.i1 + 2 : -1e9;
    for (let i = 0; i + 2 <= this.loopN; i += 2) {
      const j = i + 1, inside = i >= near && i <= far, bend = Math.abs(this.curv[j]) > 0 ? 1 : 0, yaw = Math.atan2(-this.tz[j], this.tx[j]);
      for (const side of [1, -1]) {
        const l = side * (inside ? T.face : rail), x = this.px[j] + this.nx[j] * l, z = this.pz[j] + this.nz[j] * l, len = 4.05 * (1 + bend * (side > 0 ? 1 : -1) * rail / BEND_R); if (!inside && mouth(x, z)) continue;
        const thick = 1.6, o = l + side * thick / 2; this.solids.add(this.px[j] + this.nx[j] * o, this.pz[j] + this.nz[j] * o, yaw, len + 0.1, thick, inside ? 6 : 0.9, inside ? 'concrete' : 'armco');
        if (!inside) this.add('guardrail', x + this.nx[j] * side * 0.05, z + this.nz[j] * side * 0.05, yaw + (side > 0 ? Math.PI : 0), { y: this.height(x, z) - 0.05, sx: len / 4.0, solid: false, slope: [this.grade[j] * (side > 0 ? -1 : 1), 0] });
      }
      if (!inside && i % 20 === 0) for (const side of i % 40 ? [1] : [-1]) { const l = side * (rail + 0.9), x = this.px[j] + this.nx[j] * l, z = this.pz[j] + this.nz[j] * l; if (!mouth(x, z)) this.add('lampModern', x, z, Math.atan2(-this.nx[j] * side, -this.nz[j] * side), { y: this.height(x, z) - 0.1, solid: false }); }
      if (!inside && i % 170 === 60 && Math.abs(i - near) > 40 && Math.abs(i - far) > 40) { const side = -1, l = side * (rail + 9), x = this.px[j] + this.nx[j] * l, z = this.pz[j] + this.nz[j] * l, fx = -this.tx[j] * 0.86 - this.nx[j] * side * 0.5, fz = -this.tz[j] * 0.86 - this.nz[j] * side * 0.5; if (this.ground.height(x, z) > WATER + 1.5 && !mouth(x, z)) this.add(R.pick(['bbTwin', 'bbMono']), x, z, Math.atan2(fx, fz), { y: this.ground.height(x, z), cell: billboardCell(R.int(BILLBOARDS)) }); }
    }
    for (let x = this.ring.x0 - 200; x < this.ring.x1 + 200; x += R.range(30, 70)) this.add('yacht', x, this.ring.z0 - R.range(150, 330), R.range(-0.4, 0.4), { y: WATER, sx: R.range(0.9, 1.9), sy: R.range(0.9, 1.6), sz: R.range(0.9, 1.7), solid: false });
    void TUNNEL;
  }

  // ------------------------------------------------------------ for the scenery
  // every lamp and shop front, for the light map
  lights() {
    const out = [], L = this.lamps; for (let k = 0; k < L.length; k += 4) { const id = this.protos[L[k + 3]].id, small = id === 'lampClassic', o = small || id === 'flag' ? 0 : 1.9; if (id === 'flag') continue; for (const s of id === 'lampTwin' ? [1, -1] : [1]) out.push({ x: L[k] + Math.sin(L[k + 2]) * o * s, z: L[k + 1] + Math.cos(L[k + 2]) * o * s, r: small ? 14 : 24, c: small ? [1.5, 1.05, 0.58] : [2.3, 1.72, 1.08] }); }
    for (let k = 0; k < this.shops.length; k += 2) out.push({ x: this.shops[k], z: this.shops[k + 1], r: 13, c: [1.7, 1.25, 0.8] }); return out;
  }
  steam({ cold = false } = {}) { const R = stream(this.seed, 'roam/steam'), out = []; for (const e of this.edges) if (!e.ramp && R.chance(cold ? 0.5 : 0.2)) { const s = e.len * R.range(0.3, 0.7), x = e.ax + e.tx * s + e.tz * (e.half - 0.4), z = e.az + e.tz * s - e.tx * (e.half - 0.4); out.push({ x, y: this.height(x, z) + 0.06, z, kind: 'vent' }); } return out; }

  // roadside cameras: at the corners of junctions and along the highway
  tvSpots() {
    const out = [], T = this.tunnels[0]; for (let i = 0; i <= this.cols; i++) for (let j = 0; j <= this.rows; j++) { const a = KIND[this.wideX[i] ? 'arterial' : 'street'], b = KIND[this.wideZ[j] ? 'arterial' : 'street'], x = this.xs[i] + a.half + 1.2, z = this.zs[j] + b.half + 1.2; out.push([x, this.height(x, z) + 5.2, z]); }
    for (let i = 20; i < this.loopN - 10; i += 60) { const dark = this.tunnel[i], l = dark ? T.face - 0.6 : this.halfW + 3, x = this.px[i] + this.nx[i] * l, z = this.pz[i] + this.nz[i] * l; out.push([x, this.height(x, z) + (dark ? 3 : 4.6), z]); } return out;
  }

  // where a new session starts: on an arterial, in the right-hand lane, facing downtown
  spawn() {
    const list = this.edges.filter((e) => !e.ramp && e.kind === 'arterial' && Math.abs(e.ax) + Math.abs(e.az) < 900), R = stream(this.seed, 'roam/spawn'), e = R.pick(list), s = e.i0 * 2 + e.len * 0.35; return { s, lat: -2.4 };
  }
  // back onto the nearest road, along the way the car was facing
  rescue(x, z, yaw) {
    const q = this.project(x, z, -1, {}), e = this.roads[this.owner[q.i]]; const p = this.pointAt(q.s, 0), fwd = Math.cos(yaw - p.heading) >= 0, lat = (fwd ? -1 : 1) * Math.min(3, e.half * 0.4); const o = this.pointAt(q.s, lat); return { x: o.x, y: o.y, z: o.z, yaw: p.heading + (fwd ? 0 : Math.PI) };
  }
}
const BEND_R = 210;
export { Rng };
