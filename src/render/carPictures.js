// Race cars too far away to have a shape are drawn as pictures, all of them in one
// draw call. Every model is photographed once from eight sides with unpainted panels;
// the entry's own colour is put on when it is drawn. At night the lamps glow.
import * as THREE from 'three';
import { Impostors } from './scenery/impostors.js';
import { Rotating } from './rotating.js';

const box = new THREE.Box3(), size = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3();

export class CarPictures {
  constructor(renderer, scene, entries, models, night) {
    const kinds = new Map(), items = [];
    this.item = entries.map((e) => {
      const m = models.get(e), id = e.car.id; if (kinds.has(id)) return kinds.get(id);
      const lod = m.lod ?? 0; m.setDetail(2); m.root.updateMatrixWorld(true); const inverse = m.root.matrixWorld.clone().invert(); box.makeEmpty();
      m.root.traverse((o) => { if (o.isMesh && !o.material.transparent) { o.geometry.boundingBox || o.geometry.computeBoundingBox(); box.union(o.geometry.boundingBox.clone().applyMatrix4(M.multiplyMatrices(inverse, o.matrixWorld))); } }); box.getSize(size);
      items.push({ root: m.root, inverse, paint: m.mats.paint, w: Math.min(size.x, 2.6), d: Math.min(size.z, 6), h: Math.min(box.max.y, 2) }); kinds.set(id, items.length - 1); this.undo = [...(this.undo || []), () => m.setDetail(lod)]; return items.length - 1;
    });
    this.pics = new Impostors(renderer, items, { night, glow: true, gain: 7 }); this.undo.forEach((f) => f()); this.undo = null;
    const g = this.pics.geometry; this.cells = new THREE.InstancedBufferAttribute(new Float32Array(entries.length * 2), 2).setUsage(THREE.DynamicDrawUsage); g.setAttribute('aCell', this.cells);
    this.mesh = new THREE.InstancedMesh(g, this.pics.material, entries.length); this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.count = 0; this.mesh.visible = false; this.mesh.name = 'car-pictures';
    const white = new THREE.Color(1, 1, 1); entries.forEach((e, i) => this.mesh.setColorAt(i, white)); this.colors = entries.map((e) => models.get(e).mats.paint.color?.clone() || new THREE.Color(e.color)); this.turns = new Rotating(this.mesh, ['instanceMatrix', 'instanceColor', 'aCell']); scene.add(this.mesh); this.n = 0;
  }
  begin() { this.n = 0; }
  add(i, x, y, z, yaw) {
    const k = this.item[i], n = this.n++, [w, h] = this.pics.size(k), [u, v] = this.pics.cell(k);
    this.mesh.setMatrixAt(n, M.compose(P.set(x, y, z), Q.setFromAxisAngle(UP, yaw), S.set(w, h, w))); this.mesh.setColorAt(n, this.colors[i]); this.cells.setXY(n, u, v);
  }
  end() { const m = this.mesh; m.count = this.n; m.visible = this.n > 0; if (this.n) this.turns.send(this.n); }
}
