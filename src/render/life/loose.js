// Draws what has been knocked loose (src/core/roam/loose.js): the scenery's own shapes and
// materials, one draw call per kind, and takes the original out of the scenery.
import * as THREE from 'three';
import { chunkKey } from '../../core/roam/city.js';
import { LiveBatch } from './batch.js';

const LAYOUT = { instanceMatrix: 16, instanceColor: 3, aCell: 2 };

export class LooseView {
  constructor(loose, scenery, shadows) {
    this.loose = loose; this.scenery = scenery; this.group = new THREE.Group(); this.batches = new Map(); this.gone = new Map(); this.shadows = shadows; const T = scenery.tiles;
    loose.onWake = (chunk, k) => { const key = chunkKey(chunk.cx, chunk.cz); let g = this.gone.get(key); if (!g) this.gone.set(key, g = []); g.push(k); const c = T.byKey.get(key); if (c) this.hide(c, k); scenery.dirty = true; };
    // a chunk that comes back is as it was left
    const attach = T.attach.bind(T); T.attach = (c, quiet) => { attach(c, quiet); for (const k of this.gone.get(c.key) || []) this.hide(c, k); };
    if (shadows) { this.plain = new THREE.MeshDepthMaterial({ colorWrite: false }); }
  }
  hide(c, k) { const b = c.buf; if (k < b.n) { b.m.fill(0, k * 12, k * 12 + 9); b.m[k * 12 + 10] = -500; } }
  batch(p) {
    let b = this.batches.get(p); if (b) return b; const s = this.scenery.slots[p]; b = new LiveBatch(s.p.lods[0], s.m, 24, LAYOUT, `loose-${s.p.id}`); b.mesh.receiveShadow = true; this.group.add(b.mesh); this.batches.set(p, b);
    if (this.shadows) { b.mesh.castShadow = true; b.mesh.customDepthMaterial = this.plain; this.shadows.cars.children.push(b.mesh); this.shadows.hidden.push(b.mesh); }
    return b;
  }
  update(view, slopeOf) {
    for (const b of this.batches.values()) b.begin();
    for (const o of this.loose.bodies) {
      const d2 = (o.x - view.x) ** 2 + (o.z - view.z) ** 2; o.seen = d2 < 40000 && view.sees(o.x, o.z, 5, o.y + 4); if (!o.seen && d2 > 900) continue; const B = this.batch(o.proto), at = B.next(); if (at < 0) continue; const a = B.data, [sx, sy, sz] = o.scale;
      if (o.car) { // back to local +x as the nose, lying on the slope; between two physics steps
        const k0 = o.p0 && !o.asleep ? (this.loose.alpha ?? 1) - 1 : 0, X = o.x + (k0 && (o.x - o.p0[0]) * k0), Z = o.z + (k0 && (o.z - o.p0[1]) * k0), yaw = o.yaw + (k0 && (o.yaw - o.p0[2]) * k0), g = slopeOf(X, Z), s = Math.sin(yaw), c = Math.cos(yaw), fy = g[0] * s + g[1] * c, ly = g[0] * c - g[1] * s, m = [s, fy, c, -g[0], 1, -g[1], -c, -ly, s]; for (let k = 0; k < 3; k++) { a[at + k] = m[k] * sx; a[at + 4 + k] = m[3 + k] * sy; a[at + 8 + k] = m[6 + k] * sz; } a[at + 12] = X; a[at + 13] = o.y + 0.01; a[at + 14] = Z;
      } else { // the shape stands on its foot, the body turns about its middle
        const [x, y, z, w] = o.q, R = [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)], h = o.half[1]; for (let k = 0; k < 3; k++) { a[at + k] = R[k] * sx; a[at + 4 + k] = R[3 + k] * sy; a[at + 8 + k] = R[6 + k] * sz; } a[at + 12] = o.x - R[3] * h; a[at + 13] = o.y - R[4] * h; a[at + 14] = o.z - R[5] * h;
      }
      a[at + 3] = a[at + 7] = a[at + 11] = 0; a[at + 15] = 1; a[at + 16] = o.color[0]; a[at + 17] = o.color[1]; a[at + 18] = o.color[2]; a[at + 19] = o.cell[0]; a[at + 20] = o.cell[1];
    }
    for (const b of this.batches.values()) b.end();
  }
  dispose() { for (const b of this.batches.values()) b.dispose(); this.plain?.dispose(); }
}
