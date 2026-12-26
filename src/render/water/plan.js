// Where ponds and streams go. Runs before the terrain mesh is built, because a
// pond needs a hollow; the same plan later reserves the land and places the water.
import { noise2 } from '../../core/rng.js';
import { stream } from '../../core/seed.js';

const COUNT = { coast: { ponds: 3, streams: 2 }, forest: { ponds: 4, streams: 3 }, city: { ponds: 1, streams: 0 } };
const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

export function planWater({ track, theme, height, waterY = -1e9, seed = 17037, avoid = () => false }) {
  const R = stream(seed, 'water', track.N), n = COUNT[theme] || COUNT.coast, ponds = [], streams = [], N = track.N;
  // distance to the nearest barrier, over the whole circuit
  const clear = (x, z) => { let best = 1e9; for (let i = 0; i < N; i += 2) { const dx = x - track.px[i], dz = z - track.pz[i], d = Math.hypot(dx, dz), side = dx * track.nx[i] + dz * track.nz[i] > 0 ? track.barL[i] : track.barR[i]; best = Math.min(best, d - side); } return best; };
  for (let t = 0; t < 420 && ponds.length < n.ponds; t++) {
    const i = R.int(N), side = R.chance(0.5) ? 1 : -1, r = R.range(15, 27), off = (side > 0 ? track.barL[i] : track.barR[i]) + r * 1.55 + R.range(14, 60);
    // not behind the pits or the stands
    const s = i * track.ds, home = Math.min(s, track.length - s); if (home < 330) continue;
    const x = track.px[i] + track.nx[i] * side * off, z = track.pz[i] + track.nz[i] * side * off;
    if (clear(x, z) < r * 1.55 + 12 || ponds.some((p) => Math.hypot(p.x - x, p.z - z) < 170) || avoid(x, z)) continue;
    let lo = 1e9, hi = -1e9; for (let k = 0; k < 12; k++) { const h = height(x + Math.cos(k * 0.5236) * r * 1.3, z + Math.sin(k * 0.5236) * r * 1.3); lo = Math.min(lo, h); hi = Math.max(hi, h); }
    if (hi - lo > 5 || lo < waterY + 3) continue;
    ponds.push({ x, z, r, level: lo - 0.25, squash: R.range(0.7, 1), yaw: R.next() * 3.14 });
  }
  // streams leave a pond and follow the lie of the land
  for (const p of ponds) {
    if (streams.length >= n.streams) break;
    let best = null;
    for (let k = 0; k < 14; k++) {
      let a = k / 14 * 6.283, x = p.x + Math.cos(a) * p.r * 0.7, z = p.z + Math.sin(a) * p.r * 0.7, y = p.level; const pts = [];
      for (let l = 0; l < 300; l += 5) {
        // turn towards lower ground, with a meander
        const h0 = height(x + Math.cos(a - 0.5) * 9, z + Math.sin(a - 0.5) * 9), h1 = height(x + Math.cos(a + 0.5) * 9, z + Math.sin(a + 0.5) * 9); a += Math.max(-0.16, Math.min(0.16, (h0 - h1) * 0.12)) + (noise2(l * 0.03, k * 7.1, 5) - 0.5) * 0.24;
        x += Math.cos(a) * 5; z += Math.sin(a) * 5; const h = height(x, z);
        if (clear(x, z) < 11 || avoid(x, z) || h < waterY + 1.2 || h > y + 1.0 || ponds.some((q) => q !== p && Math.hypot(q.x - x, q.z - z) < q.r * 1.6)) break;
        y = Math.min(y - 0.012, h); pts.push({ x, z, dx: Math.cos(a), dz: Math.sin(a), w: 1.5 + 0.7 * noise2(l * 0.05, k, 9) });
      }
      if (!best || pts.length > best.length) best = pts;
    }
    if (best && best.length > 14) streams.push({ pts: best });
  }
  const local = (p, x, z) => { const c = Math.cos(p.yaw), s = Math.sin(p.yaw), dx = x - p.x, dz = z - p.z; return Math.hypot(dx * c + dz * s, (-dx * s + dz * c) / p.squash) / p.r * (1 + 0.12 * Math.sin(Math.atan2(dz, dx) * 3 + p.x)); };
  return {
    ponds, streams,
    // press the hollows into the land; everything beyond 1.7 radii is untouched
    carve(h, x, z) {
      for (const p of ponds) {
        if (Math.abs(x - p.x) > p.r * 2 || Math.abs(z - p.z) > p.r * 2) continue;
        const d = local(p, x, z); if (d > 1.7) continue;
        const bank = p.level + 0.55, bed = p.level - 2.4 * (1 - smooth(d * 0.95)) - 0.35;
        h = d < 1 ? Math.min(h, bed + (bank - bed) * smooth((d - 0.72) / 0.28)) : h + (Math.max(bank, h) - h) * (1 - smooth((d - 1) / 0.7));
      }
      return h;
    },
    inPond: (x, z, m = 1) => ponds.some((p) => local(p, x, z) < m),
  };
}
