// Everything past the last chunk: hills or mountains that rise from the edge of
// the terrain, open towards the sea where there is one, and a city skyline.
import * as THREE from 'three';
import { noise2, Rng } from './rng.js';
import { Batch } from './batches.js';
import { InstanceBuffer } from './expand.js';

const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const LOOK = {
  //        ring distances from the terrain's edge, crest height, colours low/mid/high, snow line
  coast:  { rings: [-140, -20, 130, 330, 620, 1000, 1500], height: 210, low: 0x5f6d3f, mid: 0x6e6a4b, high: 0x8c8572, snow: 1e9, sea: [-1, 0] },
  forest: { rings: [-140, -20, 120, 300, 560, 950, 1500, 2100], height: 620, low: 0x24391f, mid: 0x3a4a33, high: 0x6d6c69, snow: 330, sea: null },
  city:   { rings: [-140, -20, 160, 420, 800, 1300], height: 150, low: 0x3c4636, mid: 0x4a4f45, high: 0x5c5e59, snow: 1e9, sea: [0, -1] },
};

export function buildDistant({ track, theme, ground, solid, farShapes, night }) {
  const o = LOOK[theme] || LOOK.coast, b = track.bounds, group = new THREE.Group(); group.name = 'scenery-distant';
  const R0 = ground.size / 2, seg = 120, rings = o.rings, W = seg + 1, pos = [], col = [], idx = [];
  const low = new THREE.Color(o.low), mid = new THREE.Color(o.mid), high = new THREE.Color(o.high), snow = new THREE.Color(0xdfe6ea), c = new THREE.Color();
  rings.forEach((off, j) => {
    const f = j / (rings.length - 1);
    for (let k = 0; k <= seg; k++) {
      const a = (k % seg) / seg * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), r = R0 + off, x = b.cx + ca * r, z = b.cz + sa * r;
      // ridged noise gives crests; the profile climbs, peaks and drops away
      const n = noise2(ca * 5 + 50, sa * 5 + 50, 1) * 0.6 + noise2(ca * 13 + 20 + j * 0.7, sa * 13 + 20, 2) * 0.28 + noise2(ca * 31 + j * 3, sa * 31 + 9, 3) * 0.16;
      let h = j === 0 ? -24 : (0.1 + 0.9 * Math.sin(Math.min(1, f * 1.12) * Math.PI * 0.5)) * n * o.height * f ** 0.8 + ground.height(b.cx + ca * R0 * 0.98, b.cz + sa * R0 * 0.98) * (1 - f) - 4;
      if (o.sea) h = h * smooth(0.45, -0.15, ca * o.sea[0] + sa * o.sea[1]) - 30 * smooth(-0.05, 0.5, ca * o.sea[0] + sa * o.sea[1]);
      pos.push(x, h, z);
      const t = h / o.height + (noise2(x / 90, z / 90, 4) - 0.5) * 0.3;
      c.copy(low).lerp(mid, smooth(0.15, 0.4, t)).lerp(high, smooth(0.38, 0.62, t));
      if (h > o.snow) c.lerp(snow, smooth(o.snow, o.snow + 70, h + (noise2(x / 60, z / 60, 6) - 0.5) * 120));
      col.push(c.r, c.g, c.b);
      if (j && k < seg) { const p = (j - 1) * W + k, q = j * W + k; idx.push(p, q + 1, p + 1, p, q, q + 1); }
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }); mat.name = 'scenery-hills';
  group.add(new THREE.Mesh(geo, mat));

  const batches = [];
  if (theme === 'city') {
    // the rest of the metropolis: a static ring of tower silhouettes, one draw call each
    const R = new Rng(5), src = new InstanceBuffer(8);
    for (const [shape, n, hMin, hMax] of [['towerFar', 150, 45, 170], ['block', 230, 18, 55]]) {
      const batch = new Batch(farShapes[shape], solid, { name: `skyline-${shape}`, cap: n }); batch.begin();
      for (let k = 0; k < n; k++) {
        const a = R.next() * Math.PI * 2, r = b.size / 2 + R.range(560, 1250); if (Math.sin(a) < -0.55) continue; // open water to the north
        const h = hMin + (hMax - hMin) * R.next() ** 2.2, w = R.range(18, 42), v = R.range(0.35, 0.7);
        src.reset().push(0, b.cx + Math.cos(a) * r, -1, b.cz + Math.sin(a) * r, R.range(0, 1.57), 1, 1, 1, 0, 0, v, v, v * 1.05, 0, 0, 1);
        batch.push(src, 0, w, h, w * R.range(0.7, 1.2));
      }
      batch.end(); group.add(batch.mesh); batches.push(batch);
    }
  }
  return { group, batches };
}
