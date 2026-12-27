// Vertex data that changes while driving, without waiting for the GPU.
//
// The GPU works a frame or two behind. Writing into a buffer that it still has to
// read makes the driver stop the whole browser until the GPU is done with it, and a
// few such stops cost more than drawing the scene. So everything that is rewritten
// often exists in three copies on the GPU, written in turn; by the time a copy comes
// round again nothing reads it any more. The data itself is kept once.
import * as THREE from 'three';

export const TURNS = 3;

// mesh: its geometry carries the changing attributes `names`; for an InstancedMesh
// also 'instanceMatrix' and 'instanceColor'. Attributes that share an interleaved
// buffer keep sharing it.
export class Rotating {
  constructor(mesh, names) {
    this.mesh = mesh; this.now = 0; const base = mesh.geometry;
    const all = { ...base.attributes }; for (const k of ['instanceMatrix', 'instanceColor']) if (names.includes(k) && mesh[k]) all[k] = mesh[k];
    this.turns = Array.from({ length: TURNS }, () => {
      const made = new Map(), copy = (a) => {
        if (!a.isInterleavedBufferAttribute) { const c = a.clone(); c.array = a.array; c.setUsage(THREE.DynamicDrawUsage); made.set(a, c); return c; }
        let b = made.get(a.data); if (!b) { b = a.data.isInstancedInterleavedBuffer ? new THREE.InstancedInterleavedBuffer(a.data.array, a.data.stride, a.data.meshPerAttribute) : new THREE.InterleavedBuffer(a.data.array, a.data.stride); b.setUsage(THREE.DynamicDrawUsage); made.set(a.data, b); }
        return new THREE.InterleavedBufferAttribute(b, a.itemSize, a.offset, a.normalized);
      };
      const g = new base.constructor(); g.setIndex(base.index); for (const k in all) g.setAttribute(k, names.includes(k) ? copy(all[k]) : all[k]);
      g.boundingSphere = base.boundingSphere; g.boundingBox = base.boundingBox;
      return { g, buffers: [...made.values()], ranges: [...made.values()].map(() => [{ start: 0, count: 0 }, { start: 0, count: 0 }]) };
    });
    this.use(0);
  }

  use(k) {
    const m = this.mesh, g = this.turns[k].g; this.now = k; m.geometry = g;
    if (m.isInstancedMesh) { if (g.attributes.instanceMatrix) m.instanceMatrix = g.attributes.instanceMatrix; if (g.attributes.instanceColor) m.instanceColor = g.attributes.instanceColor; }
  }

  // the first `n` vertices or instances have new values
  send(n) {
    const T = this.turns[(this.now + 1) % TURNS];
    T.buffers.forEach((b, i) => { const r = T.ranges[i][0]; r.start = 0; r.count = n * (b.stride || b.itemSize); b.updateRanges.length = 0; b.updateRanges.push(r); b.needsUpdate = true; });
    this.use((this.now + 1) % TURNS);
  }

  // Data written round and round (skid marks): `head` vertices were written since the
  // start, the buffer holds `size`. Each copy catches up on what it has missed.
  sendRing(head, size) {
    const T = this.turns[(this.now + 1) % TURNS], from = Math.max(T.head || 0, head - size), a = from % size, n = head - from; T.head = head;
    if (n > 0) T.buffers.forEach((b, i) => {
      const s = b.stride || b.itemSize, [r, q] = T.ranges[i], first = Math.min(n, size - a); b.updateRanges.length = 0;
      r.start = a * s; r.count = first * s; b.updateRanges.push(r); if (n > first) { q.start = 0; q.count = (n - first) * s; b.updateRanges.push(q); } b.needsUpdate = true;
    });
    this.use((this.now + 1) % TURNS);
  }

  dispose() { for (const t of this.turns) t.g.dispose(); }
}
