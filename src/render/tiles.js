// Large meshes cut into tiles, so that only what is in view is drawn.
import * as THREE from 'three';

// A mesh laid out over the ground, cut into n x n pieces. Vertices on a seam are
// copied unchanged (position and normal), so nothing shows between two pieces.
export function groundTiles(geo, n) {
  const P = geo.attributes.position, I = geo.index.array, lists = Array.from({ length: n * n }, () => []);
  geo.computeBoundingBox(); const { min, max } = geo.boundingBox, sx = n / (max.x - min.x), sz = n / (max.z - min.z), at = (v) => Math.min(n - 1, Math.max(0, Math.floor(v)));
  for (let k = 0; k < I.length; k += 3) {
    const x = (P.getX(I[k]) + P.getX(I[k + 1]) + P.getX(I[k + 2])) / 3, z = (P.getZ(I[k]) + P.getZ(I[k + 1]) + P.getZ(I[k + 2])) / 3;
    lists[at((z - min.z) * sz) * n + at((x - min.x) * sx)].push(I[k], I[k + 1], I[k + 2]);
  }
  const place = new Int32Array(P.count);
  return lists.filter((l) => l.length).map((l) => {
    place.fill(-1); const used = [], idx = l.map((v) => { if (place[v] < 0) { place[v] = used.length; used.push(v); } return place[v]; }), g = new THREE.BufferGeometry();
    for (const name in geo.attributes) {
      const a = geo.attributes[name], s = a.itemSize, out = new a.array.constructor(used.length * s);
      used.forEach((v, i) => { for (let c = 0; c < s; c++) out[i * s + c] = a.array[v * s + c]; });
      g.setAttribute(name, new THREE.BufferAttribute(out, s, a.normalized));
    }
    g.setIndex(idx); g.computeBoundingSphere(); return g;
  });
}

// An instanced mesh spread around the whole circuit, as one mesh per area.
export function instancedTiles(mesh, cell = 260) {
  const M = new THREE.Matrix4(), groups = new Map();
  for (let i = 0; i < mesh.count; i++) { mesh.getMatrixAt(i, M); const k = `${Math.floor(M.elements[12] / cell)},${Math.floor(M.elements[14] / cell)}`; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); }
  const out = new THREE.Group(); out.name = `${mesh.name || 'instanced'}-tiles`;
  for (const list of groups.values()) {
    const m = new THREE.InstancedMesh(mesh.geometry, mesh.material, list.length);
    list.forEach((i, k) => { mesh.getMatrixAt(i, M); m.setMatrixAt(k, M); }); m.computeBoundingSphere();
    m.castShadow = mesh.castShadow; m.receiveShadow = mesh.receiveShadow; m.renderOrder = mesh.renderOrder; m.name = mesh.name; out.add(m);
  }
  mesh.dispose(); return out;
}
