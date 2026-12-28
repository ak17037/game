// One instanced draw call whose instances change every frame. Layout: { name: floats }, in
// the order they lie in the buffer; instanceMatrix and instanceColor are three.js' own.
import * as THREE from 'three';
import { Rotating } from '../rotating.js';

export class LiveBatch {
  constructor(geometry, material, cap, layout, name) {
    let size = 0; for (const k in layout) size += layout[k]; this.size = size; this.cap = cap; this.n = 0; this.data = new Float32Array(cap * size); this.tris = (geometry.index ? geometry.index.count : geometry.attributes.position.count) / 3;
    const b = new THREE.InstancedInterleavedBuffer(this.data, size, 1), g = new THREE.BufferGeometry(); for (const k in geometry.attributes) g.setAttribute(k, geometry.attributes[k]); g.setIndex(geometry.index);
    const m = this.mesh = new THREE.InstancedMesh(g, material, 1); let at = 0; for (const k in layout) { const a = new THREE.InterleavedBufferAttribute(b, layout[k], at); at += layout[k]; if (k === 'instanceMatrix') m.instanceMatrix = a; else if (k === 'instanceColor') m.instanceColor = a; else g.setAttribute(k, a); }
    m.name = name; m.frustumCulled = false; m.matrixAutoUpdate = false; m.castShadow = false; m.count = 0; m.visible = false; this.turns = new Rotating(m, Object.keys(layout));
  }
  begin() { this.n = 0; }
  // where the next instance goes in data, or -1 when the batch is full
  next() { return this.n < this.cap ? this.n++ * this.size : -1; }
  end() { const m = this.mesh; m.count = this.n; m.visible = this.n > 0; if (this.n) this.turns.send(this.n); }
  // one instance without size, so that the loading screen builds the shader
  warm() { this.data.fill(0, 0, this.size); this.n = 1; this.end(); }
  dispose() { this.mesh.removeFromParent(); this.mesh.dispose(); this.turns.dispose(); }
}

// the parts of a loaded model as plain geometry: colours as three bytes, u as it was painted
export function plainGeometry(mesh) {
  const s = mesh.geometry, n = s.attributes.position.count, c = s.attributes.color, C = new Uint8Array(n * 3), g = new THREE.BufferGeometry();
  for (let i = 0; i < n; i++) { C[i * 3] = Math.round(c.getX(i) * 255); C[i * 3 + 1] = Math.round(c.getY(i) * 255); C[i * 3 + 2] = Math.round(c.getZ(i) * 255); }
  g.setAttribute('position', s.attributes.position); g.setAttribute('normal', s.attributes.normal); g.setAttribute('uv', s.attributes.uv); g.setAttribute('color', new THREE.BufferAttribute(C, 3, true)); g.setIndex(s.index); return g;
}
