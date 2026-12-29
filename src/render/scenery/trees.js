// The trees made in Blender (tools/blender/trees -> assets/trees): shapes at two levels of
// detail and a sheet of leaves, needles and bark put together from scans; grass, wild flowers
// and ferns come from a second sheet (tools/blender/plants). Without the files
// vegetation.js grows its simple trees and foliageAtlas.js paints their leaves.
import * as THREE from 'three';
import { assetBase, modelLoader } from '../loader.js';
import { treeKit } from './vegetation.js';

let loading = null;
export function loadTrees() {
  if (location.protocol === 'file:') return Promise.resolve();
  return loading ??= (async () => {
    const picture = new Image(); picture.src = `${assetBase()}trees/foliage.webp`;
    const [{ scene }] = await Promise.all([modelLoader().loadAsync(`${assetBase()}trees/trees.glb`), picture.decode()]), shapes = {};
    scene.traverse((o) => { if (o.isMesh) { const [, id, lod] = o.name.match(/^(\w+)_(\d)$/); (shapes[id] ??= [])[+lod] = plain(o.geometry); } });
    const plants = new Image(); plants.src = `${assetBase()}trees/plants.webp`; await plants.decode().then(() => { treeKit.plants = plants; }, () => console.warn('plants not loaded'));
    treeKit.shapes = shapes; treeKit.sheet = picture;
  })().catch((e) => { loading = null; console.warn('trees not loaded:', e?.message || e); });
}

// The attributes the scenery's leaf material reads (see builder.js). In the file the fourth
// colour value is how far the wind moves a place, times 4; it is 0 on wood, which takes no tint.
function plain(src) {
  if (src.attributes.color?.itemSize !== 4) throw new Error('trees.glb has no wind in its vertex colours');
  const g = new THREE.BufferGeometry(), A = src.attributes, n = A.position.count, col = new Uint8Array(n * 3), flag = new Float32Array(n * 3), pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), nor = new Int8Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos.set([A.position.getX(i), A.position.getY(i), A.position.getZ(i)], i * 3); uv.set([A.uv.getX(i), A.uv.getY(i)], i * 2); nor.set([A.normal.getX(i) * 127, A.normal.getY(i) * 127, A.normal.getZ(i) * 127], i * 3);
    col.set([A.color.getX(i) * 255, A.color.getY(i) * 255, A.color.getZ(i) * 255], i * 3); const w = A.color.getW(i); flag.set([w > 0.02 ? 1 : 0, 0, w / 4], i * 3);
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3, true)); g.setAttribute('aFlag', new THREE.BufferAttribute(flag, 3)); g.setIndex(src.index);
  src.dispose(); return g;
}
