// Vertex data as small as the eye allows. Positions become 16-bit floats (error
// under 2 mm within 4 m of a part's origin, 8 mm within 16 m), normals and colours
// bytes, texture coordinates 16-bit fractions. The GPU reads all of these natively,
// so shaders do not change. Car bodies are left alone: their panels are too smooth
// and too close to the camera.
import * as THREE from 'three';

const half = THREE.DataUtils.toHalfFloat;
export const packed = { before: 0, after: 0, meshes: 0 };

export function pack(g, { limit = 64 } = {}) {
  const A = g.attributes, n = A.position.count; let before = 0, after = 0;
  for (const k in A) before += A[k].array.byteLength; if (g.index) before += g.index.array.byteLength;
  const P = A.position; let far = 0; for (let i = 0; i < n; i++) far = Math.max(far, Math.abs(P.getX(i)), Math.abs(P.getY(i)), Math.abs(P.getZ(i)));
  g.boundingSphere || g.computeBoundingSphere();
  if (far < limit && P.array instanceof Float32Array) { const q = new Uint16Array(n * 4); for (let i = 0; i < n; i++) { q[i * 4] = half(P.getX(i)); q[i * 4 + 1] = half(P.getY(i)); q[i * 4 + 2] = half(P.getZ(i)); q[i * 4 + 3] = 0x3c00; } g.setAttribute('position', new THREE.Float16BufferAttribute(q, 4)); }
  if (A.normal && !(A.normal.array instanceof Int8Array && A.normal.itemSize === 4)) { const N = A.normal, q = new Int8Array(n * 4); for (let i = 0; i < n; i++) { q[i * 4] = Math.round(N.getX(i) * 127); q[i * 4 + 1] = Math.round(N.getY(i) * 127); q[i * 4 + 2] = Math.round(N.getZ(i) * 127); } g.setAttribute('normal', new THREE.BufferAttribute(q, 4, true)); }
  for (const k of ['uv', 'uv1']) { const U = A[k]; if (!U || !(U.array instanceof Float32Array)) continue; let ok = true; for (let i = 0; i < U.array.length && ok; i++) ok = U.array[i] >= 0 && U.array[i] <= 1; const q = new Uint16Array(n * 2); for (let i = 0; i < q.length; i++) q[i] = ok ? Math.round(U.array[i] * 65535) : half(U.array[i]); g.setAttribute(k, ok ? new THREE.BufferAttribute(q, 2, true) : new THREE.Float16BufferAttribute(q, 2)); }
  if (A.color && A.color.array instanceof Float32Array) { const C = A.color, s = C.itemSize, q = new Uint8Array(n * s); for (let i = 0; i < q.length; i++) q[i] = Math.round(Math.min(1, Math.max(0, C.array[i])) * 255); g.setAttribute('color', new THREE.BufferAttribute(q, s, true)); }
  const G = A.aFlag; if (G && G.array instanceof Float32Array) { const q = new Uint16Array(n * 4); for (let i = 0; i < n; i++) { q[i * 4] = half(G.getX(i)); q[i * 4 + 1] = half(G.getY(i)); q[i * 4 + 2] = half(G.getZ(i)); q[i * 4 + 3] = half(G.itemSize > 3 ? G.getW(i) : 1); } g.setAttribute('aFlag', new THREE.Float16BufferAttribute(q, 4)); }
  if (g.index && n < 65536 && g.index.array instanceof Uint32Array) g.setIndex(new THREE.BufferAttribute(new Uint16Array(g.index.array), 1));
  for (const k in g.attributes) after += g.attributes[k].array.byteLength; if (g.index) after += g.index.array.byteLength;
  packed.before += before; packed.after += after; packed.meshes++;
  return { before, after };
}
