// One InstancedMesh per (prototype, level of detail), shared by every chunk.
// Chunks hold plain instance data; each refill copies the instances that are in
// view into these meshes. Draw calls therefore depend on how many different
// things are visible, never on how many there are.
import * as THREE from 'three';
import { Rotating } from '../rotating.js';

// floats per instance: matrix, colour, then the place in the picture sheet and the
// dissolve distance where a batch has them. One buffer, so one upload per batch.
const COLOR = 16, REST = 19;

export class Batch {
  constructor(geometry, material, { cells = false, lod = false, name = '', cap = 32 } = {}) {
    this.cells = cells; this.fades = lod; this.shape = geometry;
    this.uv = REST; this.lod = REST + (cells ? 2 : 0); this.size = this.lod + (lod ? 2 : 0);
    const mesh = this.mesh = new THREE.InstancedMesh(geometry, material, 1);
    mesh.name = name; mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.count = 0; mesh.visible = false;
    this.tris = (geometry.index ? geometry.index.count : geometry.attributes.position.count) / 3;
    this.n = 0; this.cap = 0; this.sent = -1; this.changed = true; this.grow(cap);
  }

  // Doubling keeps the number of reallocations over a whole race in single figures.
  grow(cap) {
    const m = this.mesh, old = this.data; this.turns?.dispose(); // frees the GPU copies of the old instance data
    this.cap = cap; this.data = new Float32Array(cap * this.size); if (old) this.data.set(old);
    const b = new THREE.InstancedInterleavedBuffer(this.data, this.size, 1), at = (items, offset) => new THREE.InterleavedBufferAttribute(b, items, offset), names = ['instanceMatrix', 'instanceColor'];
    // a shallow copy shares the vertex buffers
    const g = new THREE.BufferGeometry(); for (const k in this.shape.attributes) g.setAttribute(k, this.shape.attributes[k]); g.setIndex(this.shape.index);
    if (this.cells) { g.setAttribute('aCell', at(2, this.uv)); names.push('aCell'); } if (this.fades) { g.setAttribute('aLod', at(2, this.lod)); names.push('aLod'); }
    m.geometry = g; m.instanceMatrix = at(16, 0); m.instanceColor = at(3, COLOR);
    this.turns = new Rotating(m, names); this.changed = true;
  }

  begin() { this.n = 0; }

  // copy instance k of a chunk buffer, scaled by (sx, sy, sz) in its own axes
  push(src, k, sx, sy, sz, lift = 0) {
    if (this.n === this.cap) this.grow(this.cap * 2);
    const i = this.n++, a = this.data, o = i * this.size, m = src.m, q = k * 12, x = a[o + 12], z = a[o + 14], w = a[o], h = a[o + 5];
    a[o] = m[q] * sx; a[o + 1] = m[q + 1] * sx; a[o + 2] = m[q + 2] * sx; a[o + 3] = 0;
    a[o + 4] = m[q + 3] * sy; a[o + 5] = m[q + 4] * sy; a[o + 6] = m[q + 5] * sy; a[o + 7] = 0;
    a[o + 8] = m[q + 6] * sz; a[o + 9] = m[q + 7] * sz; a[o + 10] = m[q + 8] * sz; a[o + 11] = 0;
    a[o + 12] = m[q + 9]; a[o + 13] = m[q + 10] + lift; a[o + 14] = m[q + 11]; a[o + 15] = 1;
    // the same thing in the same place as before the refill needs no upload
    if (a[o + 12] !== x || a[o + 14] !== z || a[o] !== w || a[o + 5] !== h) this.changed = true;
    const s = src.c, c = o + COLOR, r = a[c]; a[c] = s[k * 3]; a[c + 1] = s[k * 3 + 1]; a[c + 2] = s[k * 3 + 2]; if (a[c] !== r) this.changed = true;
    if (this.fades) this.fade(i, a[o + this.lod], 0);
    return i;
  }
  // instance i: its picture's place in the sheet
  picture(i, u, v) { const a = this.data, o = i * this.size + this.uv, b = a[o], c = a[o + 1]; a[o] = u; a[o + 1] = v; if (a[o] !== b || a[o + 1] !== c) this.changed = true; }
  // and the distance at which it dissolves: out (-1), in (1), not at all (0)
  fade(i, at, dir) { const a = this.data, o = i * this.size + this.lod, b = a[o], c = a[o + 1]; a[o] = at; a[o + 1] = dir; if (a[o] !== b || a[o + 1] !== c) this.changed = true; }

  end() {
    const m = this.mesh, n = this.n;
    this.shown = n; m.visible = n > 0; m.count = n;
    if (!n || (!this.changed && n <= this.sent)) return;
    this.turns.send(n); this.sent = n; this.changed = false;
  }

  dispose() { this.mesh.removeFromParent(); this.mesh.dispose(); this.turns.dispose(); }
}
