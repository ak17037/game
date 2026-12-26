// Service roads, promenades and side streets: ribbons draped over the terrain,
// with kerbs, pavements and lane markings. Merged into a few meshes per region
// so that three.js can frustum-cull them.
import * as THREE from 'three';
import { SERVICE, PROM, LANE } from './layout.js';
import { STREET } from './city.js';
import { stoneMaterial } from '../surface/road.js';
import { lampLit } from '../surface/lampMap.js';

const REGION = 192;
// strips: [offset a, height a, u a, offset b, height b, u b, facing] with
// facing 0 = up, +1 = away from the circuit, -1 = towards it
const K = 0.13, F = 0.035;
const profile = {
  service: [
    // drain between the barrier and the pavement: two lips and a dark channel
    [0.22, -0.3, 0.78, 0.22, 0.07, 0.84, -1], [0.22, 0.07, 0.8, 0.38, 0.07, 0.86, 0], [0.38, 0.07, 0.78, 0.38, -0.01, 0.84, 1], [0.38, -0.01, 0.02, 0.74, -0.01, 0.05, 0], [0.74, -0.01, 0.78, 0.74, 0.07, 0.84, -1], [0.74, 0.07, 0.8, 0.9, 0.07, 0.86, 0], [0.9, 0.07, 0.78, 0.9, -0.3, 0.84, 1],
    [SERVICE.walk0, -0.4, 0.78, SERVICE.walk0, K, 0.84, -1], [SERVICE.walk0, K, 0.51, SERVICE.road0 - 0.2, K, 0.74, 0], [SERVICE.road0 - 0.2, K, 0.8, SERVICE.road0, K, 0.86, 0], [SERVICE.road0, K, 0.78, SERVICE.road0, F, 0.84, 1],
    [SERVICE.road0, F, 0.005, SERVICE.road1, F, 0.495, 0],
    [SERVICE.road1, F, 0.78, SERVICE.road1, K, 0.84, -1], [SERVICE.road1, K, 0.8, SERVICE.road1 + 0.2, K, 0.86, 0], [SERVICE.road1 + 0.2, K, 0.51, SERVICE.walk1, K, 0.74, 0], [SERVICE.walk1, K, 0.78, SERVICE.walk1, -0.4, 0.84, 1],
  ],
  prom: [[PROM.walk0, -0.4, 0.78, PROM.walk0, K, 0.84, -1], [PROM.walk0, K, 0.8, PROM.walk0 + 0.25, K, 0.86, 0], [PROM.walk0 + 0.25, K, 0.51, PROM.walk1 - 0.2, K, 0.74, 0], [PROM.walk1 - 0.2, K, 0.8, PROM.walk1, K, 0.86, 0], [PROM.walk1, K, 0.78, PROM.walk1, -0.4, 0.84, 1]],
  lane: [
    [-LANE.walk, -0.4, 0.78, -LANE.walk, K, 0.84, -1], [-LANE.walk, K, 0.51, -LANE.half, K, 0.74, 0], [-LANE.half, K, 0.78, -LANE.half, F, 0.84, 1],
    [-LANE.half, F, 0.005, LANE.half, F, 0.495, 0],
    [LANE.half, F, 0.78, LANE.half, K, 0.84, -1], [LANE.half, K, 0.51, LANE.walk, K, 0.74, 0], [LANE.walk, K, 0.78, LANE.walk, -0.4, 0.84, 1],
  ],
};

profile.avenue = profile.lane.map((b) => { const w = (o) => Math.sign(o) * (Math.abs(o) <= LANE.half + 0.01 ? STREET.avenue.half : STREET.avenue.walk); const q = b.slice(); q[0] = w(b[0]); q[3] = w(b[3]); return q; });

export function buildRoads(layout, texture, { renderer, wet = false, night = false } = {}) {
  const regions = new Map(), g = layout.ground, ds = layout.track.ds;
  const region = (x, z) => { const k = `${Math.floor(x / REGION)},${Math.floor(z / REGION)}`; if (!regions.has(k)) regions.set(k, { p: [], n: [], u: [], i: [] }); return regions.get(k); };
  for (const r of layout.ribbons) {
    const lane = r.type === 'lane' || r.type === 'avenue', step = lane ? 1 : 2, unit = lane ? 4 : ds;
    // along the circuit the offsets start at the barrier, on the correct side of it
    const at = lane ? (p, o) => [p.x + p.nx * o, p.z + p.nz * o] : (p, o) => layout.out(p.i, r.side, o);
    const left = lane || r.side > 0;
    const pick = []; for (let k = 0; k < r.pts.length; k += step) pick.push(k); if (pick[pick.length - 1] !== r.pts.length - 1) pick.push(r.pts.length - 1);
    for (let q = 0; q + 1 < pick.length; q++) {
      const a = r.pts[pick[q]], b = r.pts[pick[q + 1]], va = pick[q] * unit / 8, vb = pick[q + 1] * unit / 8, R = region(a.x, a.z);
      for (const [oa, ha, ua, ob, hb, ub, face] of profile[r.type]) {
        const k = R.p.length / 3;
        for (const [pt, v] of [[a, va], [b, vb]]) for (const [o, h, u] of [[oa, ha, ua], [ob, hb, ub]]) {
          const [x, z] = at(pt, o); R.p.push(x, g.height(x, z) + h + 0.03, z); R.u.push(u, v);
          if (face) R.n.push(pt.nx * face, 0, pt.nz * face); else R.n.push(0, 1, 0);
        }
        // vertices: 0 = a/inner, 1 = a/outer, 2 = b/inner, 3 = b/outer
        const flip = left; // the outward and forward axes swap handedness between the two sides
        if (flip) R.i.push(k, k + 3, k + 1, k, k + 2, k + 3); else R.i.push(k, k + 1, k + 3, k, k + 3, k + 2);
      }
    }
  }
  const mat = new THREE.MeshStandardMaterial({ map: texture, roughness: wet ? 0.35 : 0.95, envMapIntensity: wet ? 1 : 0.45, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  mat.name = 'scenery-road';
  stoneMaterial(mat, renderer, { streaks: false, strength: 0.85 }); if (night) lampLit(mat);
  const group = new THREE.Group(); group.name = 'scenery-roads';
  for (const R of regions.values()) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(R.p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(R.n, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(R.u, 2)); geo.setIndex(R.i);
    geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; m.renderOrder = 7; m.matrixAutoUpdate = false; group.add(m);
  }
  return group;
}
