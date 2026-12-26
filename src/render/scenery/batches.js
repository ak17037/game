// One InstancedMesh per (prototype, level of detail), shared by every chunk.
// Chunks hold plain instance data; each refill copies the instances that are in
// view into these meshes. Draw calls therefore depend on how many different
// things are visible, never on how many there are.
import * as THREE from 'three';

export class Batch {
  constructor(geometry, material, { cells = false, lod = false, name = '', cap = 32 } = {}) {
    // a shallow copy shares the vertex buffers but can carry its own instance attribute
    this.cells = cells; this.fades = lod;
    if (cells || lod) { const g = new THREE.BufferGeometry(); for (const k in geometry.attributes) g.setAttribute(k, geometry.attributes[k]); g.setIndex(geometry.index); geometry = g; this.ownGeometry = g; }
    const mesh = this.mesh = new THREE.InstancedMesh(geometry, material, 1);
    mesh.name = name; mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.count = 0; mesh.visible = false;
    this.tris = (geometry.index ? geometry.index.count : geometry.attributes.position.count) / 3;
    this.n = 0; this.cap = 0; this.grow(cap);
  }

  // Doubling keeps the number of reallocations over a whole race in single figures.
  grow(cap) {
    const m = this.mesh, oldM = this.cap ? this.mat : null, oldC = this.col, oldU = this.uv, oldL = this.lod;
    m.dispose(); // frees the GPU copies of the old instance buffers
    this.cap = cap; this.mat = new Float32Array(cap * 16); this.col = new Float32Array(cap * 3);
    if (oldM) { this.mat.set(oldM); this.col.set(oldC); }
    m.instanceMatrix = new THREE.InstancedBufferAttribute(this.mat, 16).setUsage(THREE.DynamicDrawUsage);
    m.instanceColor = new THREE.InstancedBufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage);
    if (this.cells) {
      const g = m.geometry; if (g.attributes.aCell) g.dispose();
      this.uv = new Float32Array(cap * 2); if (oldU) this.uv.set(oldU);
      g.setAttribute('aCell', new THREE.InstancedBufferAttribute(this.uv, 2).setUsage(THREE.DynamicDrawUsage));
    }
    if (this.fades) {
      const g = m.geometry; if (g.attributes.aLod && !this.cells) g.dispose();
      this.lod = new Float32Array(cap * 2); if (oldL) this.lod.set(oldL);
      g.setAttribute('aLod', new THREE.InstancedBufferAttribute(this.lod, 2).setUsage(THREE.DynamicDrawUsage));
    }
  }

  begin() { this.n = 0; }

  // copy instance k of a chunk buffer, scaled by (sx, sy, sz) in its own axes
  push(src, k, sx, sy, sz, lift = 0) {
    if (this.n === this.cap) this.grow(this.cap * 2);
    const i = this.n++, a = this.mat, o = i * 16, m = src.m, q = k * 12;
    a[o] = m[q] * sx; a[o + 1] = m[q + 1] * sx; a[o + 2] = m[q + 2] * sx; a[o + 3] = 0;
    a[o + 4] = m[q + 3] * sy; a[o + 5] = m[q + 4] * sy; a[o + 6] = m[q + 5] * sy; a[o + 7] = 0;
    a[o + 8] = m[q + 6] * sz; a[o + 9] = m[q + 7] * sz; a[o + 10] = m[q + 8] * sz; a[o + 11] = 0;
    a[o + 12] = m[q + 9]; a[o + 13] = m[q + 10] + lift; a[o + 14] = m[q + 11]; a[o + 15] = 1;
    const c = this.col, s = src.c; c[i * 3] = s[k * 3]; c[i * 3 + 1] = s[k * 3 + 1]; c[i * 3 + 2] = s[k * 3 + 2];
    if (this.fades) this.lod[i * 2 + 1] = 0;
    return i;
  }

  end() {
    const m = this.mesh, n = this.n;
    this.shown = n; m.visible = n > 0; m.count = n;
    if (!n) return;
    upload(m.instanceMatrix, n * 16); upload(m.instanceColor, n * 3);
    if (this.cells) upload(m.geometry.attributes.aCell, n * 2);
    if (this.fades) upload(m.geometry.attributes.aLod, n * 2);
  }

  dispose() { this.mesh.removeFromParent(); this.mesh.dispose(); if (this.ownGeometry) this.ownGeometry.dispose(); }
}

const range = { start: 0, count: 0 };
function upload(attr, count) {
  // only the part in use travels to the GPU; the range object is reused
  attr.updateRanges.length = 1; attr.updateRanges[0] = attr._range || (attr._range = { ...range });
  attr._range.count = count; attr.needsUpdate = true;
}
