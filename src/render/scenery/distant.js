// Everything past the last chunk: hills or mountains that rise from the edge of
// the terrain, open towards the sea where there is one, with a skyline on them (skyline.js).
import * as THREE from 'three';
import { noise2 } from '../../core/rng.js';
import { stream, streamSeed } from '../../core/seed.js';
import { InstanceBuffer } from './expand.js';
import { buildSkyline, hillMaterial, skylineKit } from './skyline.js';

const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const LOOK = {
  //        ring distances from the terrain's edge, crest height, colours low/mid/high, snow line
  coast:  { rings: [-140, -20, 130, 330, 620, 1000, 1500], height: 210, low: 0x5f6d3f, mid: 0x6e6a4b, high: 0x8c8572, snow: 1e9, sea: [-1, 0] },
  forest: { rings: [-140, -20, 120, 300, 560, 950, 1500, 2100], height: 620, low: 0x24391f, mid: 0x3a4a33, high: 0x6d6c69, snow: 330, sea: null },
  city:   { rings: [-140, -20, 160, 420, 800, 1300], height: 150, low: 0x3c4636, mid: 0x4a4f45, high: 0x5c5e59, snow: 1e9, sea: [0, -1] },
};

export function buildDistant({ track, theme, ground, seed, cards = null, night = false, wet = false, quality = 'high', rich = true, wind = { value: { w: 0 } } }) {
  const S = streamSeed(seed, 'mountains') & 1023;
  const o = LOOK[theme] || LOOK.coast, b = track.bounds, group = new THREE.Group(); group.name = 'scenery-distant';
  const R0 = ground.size / 2, fine = quality === 'low' ? 1 : 2, seg = 120 * fine, rings = fine === 1 ? o.rings : o.rings.flatMap((r, i) => (i > 1 && i + 1 < o.rings.length ? [r, (r + o.rings[i + 1]) / 2] : [r])), W = seg + 1, pos = [], col = [], idx = [];
  const low = new THREE.Color(o.low), mid = new THREE.Color(o.mid), high = new THREE.Color(o.high), snow = new THREE.Color(0xdfe6ea), c = new THREE.Color();
  const share = (off) => { let i = 0; while (i < o.rings.length - 2 && off > o.rings[i + 1]) i++; return (i + (off - o.rings[i]) / (o.rings[i + 1] - o.rings[i])) / (o.rings.length - 1); };
  const HGT = [];
  rings.forEach((off, j) => {
    const f = share(off), oj = f * (o.rings.length - 1);
    for (let k = 0; k <= seg; k++) {
      const a = (k % seg) / seg * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), r = R0 + off, x = b.cx + ca * r, z = b.cz + sa * r;
      // ridged noise gives crests; the profile climbs, peaks and drops away
      const n = noise2(ca * 5 + 50, sa * 5 + 50, 1 + S) * 0.6 + noise2(ca * 13 + 20 + oj * 0.7, sa * 13 + 20, 2 + S) * 0.28 + noise2(ca * 31 + oj * 3, sa * 31 + 9, 3 + S) * 0.16 + (fine > 1 ? (0.5 - Math.abs(noise2(ca * 47 + oj * 1.9, sa * 47 + 31, 7 + S) - 0.5) * 2) * 0.13 * f : 0);
      let h = j === 0 ? -24 : (0.1 + 0.9 * Math.sin(Math.min(1, f * 1.12) * Math.PI * 0.5)) * n * o.height * f ** 0.8 + ground.height(b.cx + ca * R0 * 0.98, b.cz + sa * R0 * 0.98) * (1 - f) - 4;
      if (o.sea) h = h * smooth(0.45, -0.15, ca * o.sea[0] + sa * o.sea[1]) - 30 * smooth(-0.05, 0.5, ca * o.sea[0] + sa * o.sea[1]);
      pos.push(x, h, z); HGT.push(h);
      const t = h / o.height + (noise2(x / 90, z / 90, 4) - 0.5) * 0.3;
      c.copy(low).lerp(mid, smooth(0.15, 0.4, t)).lerp(high, smooth(0.38, 0.62, t));
      if (h > o.snow) c.lerp(snow, smooth(o.snow, o.snow + 70, h + (noise2(x / 60, z / 60, 6) - 0.5) * 120));
      col.push(c.r, c.g, c.b);
      if (j && k < seg) { const p = (j - 1) * W + k, q = j * W + k; idx.push(p, q + 1, p + 1, p, q, q + 1); }
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const mat = hillMaterial(theme, { night, rich });
  group.add(new THREE.Mesh(geo, mat));
  // the ground out there: the hills, or the terrain where its corners reach further
  const height = (a, r) => {
    const off = r - R0, k = ((a / (Math.PI * 2)) % 1 + 1) % 1 * seg, k0 = Math.floor(k), t = k - k0; let j = 0; while (j < rings.length - 2 && off > rings[j + 1]) j++; const u = Math.max(0, Math.min(1, (off - rings[j]) / (rings[j + 1] - rings[j]))), at = (p, q) => HGT[p * W + (q % seg)];
    const hill = (at(j, k0) * (1 - t) + at(j, k0 + 1) * t) * (1 - u) + (at(j + 1, k0) * (1 - t) + at(j + 1, k0 + 1) * t) * u, x = Math.cos(a) * r, z = Math.sin(a) * r; return Math.abs(x) < R0 && Math.abs(z) < R0 ? Math.max(hill, ground.height(b.cx + x, b.cz + z)) : hill;
  };
  const skyline = buildSkyline({ theme, seed, height, seaward: o.sea ? (a) => Math.cos(a) * o.sea[0] + Math.sin(a) * o.sea[1] : null, mid: { x: b.cx, z: b.cz }, R0, quality, night, wet, wind }); if (skyline) group.add(skyline);

  // the rest of the metropolis: towers in ever thinner rings, as pictures
  if (theme === 'city' && cards && !skylineKit.shapes) { // (the skyline's own shapes stand on the hills; pictures of near towers floated there)
    const R = stream(seed, 'skyline'), src = new InstanceBuffer(cards.count), n = cards.count, list = cards.towers;
    for (let k = 0; k < n * 2 && src.n < n; k++) {
      const a = R.next() * Math.PI * 2, r = b.size / 2 + 480 + 330 * Math.sqrt(R.next()), x = b.cx + Math.cos(a) * r, z = b.cz + Math.sin(a) * r, y = ground.height(x, z); if (y < -2.5) continue;
      // clusters: business districts stand out from lower stretches
      const m = noise2(Math.cos(a) * 4 + 9, Math.sin(a) * 4 + 9, S + 5), t = list[R.int(list.length)], tall = m > 0.55 ? R.range(0.9, 1.9) : R.range(0.35, 0.8), w = R.range(0.8, 1.5), v = R.range(0.3, 0.62);
      src.push(t, x, y - 1, z, Math.round(a * 4) / 4 * 1.57, w, tall, w, 0, 0, v, v, v * 1.04, 0, 0, 1);
    }
    return { group, batches: [], towers: src };
  }
  return { group, batches: [], towers: null };
}
