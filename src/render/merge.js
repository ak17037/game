// Draw-call reduction: merges static meshes under a node into one mesh per
// material (geometry baked into the node's local space).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function mergeByMaterial(root, exclude = new Set(), { minCount = 2 } = {}) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const groups = new Map();
  const visit = (o) => {
    if (exclude.has(o)) return;
    if (o !== root && o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !Array.isArray(o.material) && o.visible && o.geometry && !o.morphTargetInfluences) {
      const g = o.geometry;
      const attrs = Object.keys(g.attributes).sort().join(',');
      const key = `${o.material.uuid}|${o.castShadow}|${o.receiveShadow}|${o.renderOrder}|${attrs}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(o);
    }
    for (const c of o.children.slice()) visit(c);
  };
  visit(root);
  let merged = 0;
  for (const list of groups.values()) {
    if (list.length < minCount) continue;
    const geos = list.map((m) => {
      let g = m.geometry.clone();
      if (!g.index) { const n = g.attributes.position.count; g.setIndex(Array.from({ length: n }, (_, i) => i)); }
      for (const name of Object.keys(g.attributes)) if (g.attributes[name].isInterleavedBufferAttribute) g.setAttribute(name, g.attributes[name].clone());
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      g.morphAttributes = {};
      return g;
    });
    const geo = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!geo) continue;
    const first = list[0];
    const mesh = new THREE.Mesh(geo, first.material);
    mesh.castShadow = first.castShadow; mesh.receiveShadow = first.receiveShadow; mesh.renderOrder = first.renderOrder;
    mesh.name = 'merged';
    root.add(mesh);
    for (const m of list) m.parent.remove(m); // geometries may be shared, so they are not disposed here
    merged += list.length;
  }
  // drop groups left empty
  const prune = (o) => { for (const c of o.children.slice()) { prune(c); if (c.type === 'Group' && c.children.length === 0 && !exclude.has(c)) o.remove(c); } };
  prune(root);
  return merged;
}
