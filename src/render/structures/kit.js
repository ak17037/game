// The world kit made in Blender (tools/world): tunnel modules and portals, the trim
// sheet they and the roadside concrete share, and the baked light of the tunnel lamps.
import * as THREE from 'three';
import { modelLoader, assetBase } from '../loader.js';
import { pack } from '../pack.js';
import TRIM from './trim.json';
import LIGHT from './tunnel.json';

export const MODULE = LIGHT.module, REFERENCE = LIGHT.reference;

// v at the lower and upper edge of a row of the trim sheet (0 = top of the picture),
// with a small margin against bleeding, and the height of the row in metres
let rows = null;
export function trimRow(name) {
  if (!rows) { rows = {}; let y = 0; for (const [n, px] of TRIM.rows) { rows[n] = [(y + px) / TRIM.size - 0.0012, y / TRIM.size + 0.0012, px / TRIM.size * TRIM.metres]; y += px; } }
  return rows[name];
}

let kit = null;
export function worldKit() {
  return kit ??= (async () => {
    const base = `${assetBase()}world/`, tl = new THREE.TextureLoader();
    const tex = async (file, srgb, wrap) => {
      const t = await tl.loadAsync(base + file); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      if (wrap) { t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; } else { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
      t.flipY = false; t.name = file; return t;
    };
    const [map, normalMap, ormMap, light, glb] = await Promise.all([tex('trim_base.webp', true, true), tex('trim_normal.webp', false, true), tex('trim_orm.webp', false, true), tex('tunnel_light.webp', false, false), modelLoader().loadAsync(`${base}tunnel.glb`)]);
    const geo = {}; let before = 0, after = 0;
    glb.scene.traverse((o) => {
      if (!o.isMesh) return; const g = o.geometry, r = pack(g, { name: o.name }); before += r.before; after += r.after;
      geo[o.name] = g;
    });
    return { map, normalMap, ormMap, light, geo, peak: LIGHT.peak, bytes: { before, after } };
  })().catch((e) => { kit = null; throw e; });
}
