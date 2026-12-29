// Static things that belong to the circuit (road strips, kerbs, barriers, stands,
// signs) are grouped by material and by place. Each group is one BatchedMesh: a
// single draw call that sends only the sections in view, so nothing has to be one
// huge mesh to be cheap. Road sections also carry a coarser version for the distance.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { pack } from './pack.js';

const CELL = 170, FAR = 230;

export class StaticBatches {
  constructor(root, exclude = new Set()) {
    this.list = []; this.stats = { batches: 0, sections: 0, meshes: 0, seen: 0 }; this.sphere = new THREE.Sphere(); this.last = new THREE.Vector3(1e9, 0, 0);
    root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), groups = new Map(), M = new THREE.Matrix4(), c = new THREE.Vector3();
    // (a mesh may ask for a section of its own and say from where on its far shape will do:
    // userData.section, userData.farAt)
    const visit = (o) => {
      if (exclude.has(o)) return;
      if (o !== root && o.isMesh && !o.isInstancedMesh && !o.isBatchedMesh && !Array.isArray(o.material) && o.visible && !o.geometry.isInstancedBufferGeometry) {
        const attrs = Object.entries(o.geometry.attributes).map(([k, a]) => `${k}${a.itemSize}${a.array.constructor.name}`).sort().join(), key = `${o.material.uuid}|${o.castShadow}|${o.receiveShadow}|${o.renderOrder}|${attrs}`;
        if (!groups.has(key)) groups.set(key, []); groups.get(key).push(o);
      }
      for (const k of o.children.slice()) visit(k);
    };
    visit(root);
    for (const list of groups.values()) {
      const cells = new Map(), first = list[0];
      for (const o of list) {
        M.multiplyMatrices(inv, o.matrixWorld); if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); c.copy(o.geometry.boundingSphere.center).applyMatrix4(M);
        const k = o.userData.section ?? `${Math.round(c.x / CELL)},${Math.round(c.z / CELL)}`; if (!cells.has(k)) cells.set(k, { near: [], far: [], coarse: false, at: o.userData.farAt || FAR });
        const e = cells.get(k), bake = (g) => { const q = g.clone(); if (!q.index) q.setIndex(Array.from({ length: q.attributes.position.count }, (_, i) => i)); q.applyMatrix4(M); return q; };
        e.near.push(bake(o.geometry)); if (o.userData.far) { e.far.push(bake(o.userData.far)); e.coarse = true; } else e.far.push(null);
      }
      const near = [], far = [], reach = []; let v = 0, n = 0, broken = false;
      for (const e of cells.values()) {
        const a = mergeGeometries(e.near, false); if (!a) { broken = true; break; } const b = e.coarse ? mergeGeometries(e.far.map((g, i) => g || e.near[i]), false) : null;
        for (const g of [a, b]) if (g) { v += g.attributes.position.count; n += g.index.count; } near.push(a); far.push(b); reach.push(e.at);
      }
      if (broken) continue;
      this.stats.meshes += list.length; let mesh;
      if (near.length === 1) { mesh = new THREE.Mesh(near[0], first.material); }
      else {
        mesh = new THREE.BatchedMesh(near.length, v, n, first.material); mesh.sortObjects = false;
        const ids = near.map((g, k) => [mesh.addGeometry(g), far[k] ? mesh.addGeometry(far[k]) : -1]), one = new THREE.Matrix4();
        const cellsOf = ids.map(([a], k) => { const i = mesh.addInstance(a); mesh.setMatrixAt(i, one); near[k].computeBoundingSphere(); return { i, near: ids[k][0], far: ids[k][1], s: near[k].boundingSphere.clone(), at: reach[k], coarse: false, on: true }; });
        // every section already stands in its place, so the table that says which matrix
        // belongs to which draw never matters: send it once, not in every pass of every frame
        const table = mesh._indirectTexture; table.needsUpdate = true; Object.defineProperty(table, 'needsUpdate', { set() { /* see above */ } });
        this.list.push({ mesh, cells: cellsOf }); this.stats.sections += cellsOf.length; for (const g of [...near, ...far]) g?.dispose();
      }
      mesh.castShadow = first.castShadow; mesh.receiveShadow = first.receiveShadow; mesh.renderOrder = first.renderOrder; mesh.name = `static-${first.material.name || 'batch'}`; mesh.matrixAutoUpdate = false; root.add(mesh); this.stats.batches++;
      for (const o of list) o.parent.remove(o);
    }
    const prune = (o) => { for (const k of o.children.slice()) { prune(k); if (k.type === 'Group' && !k.children.length && !exclude.has(k)) o.remove(k); } }; prune(root);
  }

  // Coarse road sections in the distance (with some play against switching back and
  // forth) and, inside a tunnel, only what its portals show.
  update(camera, tunnels, horizon = null) {
    const c = camera.position; if (this.last.distanceToSquared(c) < 9) return; this.last.copy(c); let seen = 0;
    for (const { mesh, cells } of this.list) for (const k of cells) {
      const d = Math.max(0, k.s.center.distanceTo(c) - k.s.radius);
      if (k.far >= 0) { const coarse = d > k.at * (k.coarse ? 0.9 : 1.05); if (coarse !== k.coarse) { k.coarse = coarse; mesh.setGeometryIdAt(k.i, coarse ? k.far : k.near); } }
      const on = !tunnels || !tunnels.wedges || tunnels.sees(k.s.center.x, k.s.center.z, k.s.radius + 4) || d < 12, shown = on && !(horizon && d > 40 && horizon.hides(k.s.center.x, k.s.center.z, k.s.radius, k.s.center.y + k.s.radius)); if (shown !== k.on) { k.on = shown; mesh.setVisibleAt(k.i, shown); } seen += shown;
    }
    this.stats.seen = seen;
  }
  dispose() { for (const { mesh } of this.list) mesh.dispose(); }
}
export { pack };
