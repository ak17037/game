// Builds the world of Free Roam: land, sea and lake, the tunnel, the materials of the
// streets, and the streamed city. Answers with the same object as buildWorld() does for a
// circuit, so the race page can run either.
import * as THREE from 'three';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { groundTiles } from '../tiles.js';
import { layered } from '../surface/layers.js';
import * as T from '../textures.js';
import { GroundGrid } from '../scenery/index.js';
import { roadMaterial, paintMaterial, stoneMaterial, groundMaterial } from '../surface/road.js';
import { scans } from '../surface/scans.js';
import { lampLit } from '../surface/lampMap.js';
import { patch, after } from '../surface/patch.js';
import { sharp } from '../sharp.js';
import { Tunnels } from '../structures/tunnels.js';
import { TunnelLand } from '../structures/land.js';
import { indoorLit, indoorOn } from '../structures/indoor.js';
import { WaterSystem } from '../water/water.js';
import { modelLoader, assetBase } from '../loader.js';
import { WATER } from '../../core/roam/city.js';
import { KERB } from '../../core/roam/roads.js';
import { RoamScenery } from './scenery.js';

// buildings and props from Blender with their atlas; null when opened from disk
export async function loadCityKit() {
  if (location.protocol === 'file:') return null; const base = `${assetBase()}city/`;
  try { const [glb, atlas] = await Promise.all([modelLoader().loadAsync(`${base}kit.glb`), fetch(`${base}kit_atlas_a.ktx2`).then((r) => { if (!r.ok) throw new Error(`kit atlas: ${r.status}`); return r.arrayBuffer(); })]); return { glb, atlas }; } catch (e) { console.warn('city kit not loaded:', e?.message || e); return null; }
}
async function unpackKit(renderer, kit) {
  if (!kit) return null; const loader = new KTX2Loader().setTranscoderPath(`${assetBase()}basis/`).detectSupport(renderer);
  try {
    const map = await new Promise((ok, no) => loader.parse(kit.atlas, ok, no)); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = Math.max(4, sharp.aniso); map.name = 'city-kit'; const geo = {};
    kit.glb.scene.updateMatrixWorld(true); kit.glb.scene.traverse((o) => {
      if (!o.isMesh) return; const s = o.geometry, n = s.attributes.position.count, c = s.attributes.color, g = new THREE.BufferGeometry(), F = new Float32Array(n * 4), W = new Uint8Array(n * 3).fill(255);
      // the vertex colour is the ambient light baked in Blender; walls take the tone of their house
      for (let i = 0; i < n; i++) { F[i * 4] = 1; F[i * 4 + 3] = c ? Math.min(1, Math.max(0, c.getX(i)) ** (1 / 2.2)) : 1; }
      g.setAttribute('position', s.attributes.position); g.setAttribute('normal', s.attributes.normal); g.setAttribute('uv', s.attributes.uv); g.setAttribute('color', new THREE.BufferAttribute(W, 3, true)); g.setAttribute('aFlag', new THREE.BufferAttribute(F, 4)); g.setIndex(s.index); geo[o.name] = g;
    });
    return { map, geo };
  } catch (e) { console.warn('city kit not usable:', e?.message || e); return null; } finally { loader.dispose(); }
}

// pavement: slabs with joints, laid in world space so they run on around every corner
function pavement(renderer, wet) {
  const m = stoneMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, color: 0x9a9a9a, roughness: wet ? 0.42 : 0.92, envMapIntensity: wet ? 1 : 0.4 }), renderer, { streaks: false, strength: 0.8 }); m.name = 'roam-pavement';
  return patch(m, 'slabs', (sh) => {
    sh.fragmentShader = after(sh.fragmentShader, '#include <color_fragment>', `
	{ vec3 n = normalize( cross( dFdx( vHrWorld ), dFdy( vHrWorld ) ) ); if ( abs( n.y ) > 0.7 ) { vec2 g = vHrWorld.xz / 0.6, w = fwidth( g ), f = abs( fract( g ) - 0.5 ), id = floor( g ); float near = 1.0 - smoothstep( 0.12, 0.45, max( w.x, w.y ) );
	  float joint = max( smoothstep( 0.482 - w.x, 0.49 + w.x * 0.3, f.x ), smoothstep( 0.482 - w.y, 0.49 + w.y * 0.3, f.y ) ), tone = fract( sin( dot( id, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); diffuseColor.rgb *= mix( 1.0, ( 0.92 + 0.16 * tone ) * ( 1.0 - 0.42 * joint ), near ); } }`);
  });
}

export async function buildRoam(scene, city, opts) {
  const { night, wet, quality, renderer, features: q, kit, seed } = opts, pause = opts.pause || (() => Promise.resolve()), hi = quality === 'high' || quality === 'ultra', root = new THREE.Group(); scene.add(root);
  const parts = await unpackKit(renderer, await opts.cityKit); await pause('city kit');
  // ------------------------------------------------------------ land
  const hill = new TunnelLand(city), b = city.bounds, size = b.size + 1500, seg = hi ? 360 : 280, base = (x, z) => city.land(x, z), sm = (a, c, v) => { const t = Math.max(0, Math.min(1, (v - a) / (c - a))); return t * t * (3 - 2 * t); };
  // under the streets the land is pressed down, out of the way of what lies on it
  const { xs, zs, cols, rows } = city, drawn = (x, z) => { const d = Math.min(x - xs[0], xs[cols] - x, z - zs[0], zs[rows] - z); return base(x, z) - 1.3 * sm(4, 26, d) * sm(1.75, 2.6, city.lakeAt(x, z)); };
  const g = new THREE.PlaneGeometry(size, size, seg, seg); g.rotateX(-Math.PI / 2); g.translate(b.cx, 0, b.cz); const P = g.getAttribute('position'), C = new Float32Array(P.count * 3), heights = new Float32Array(P.count);
  const tint = (x, z) => { const v = 0.82 + Math.sin(x * 0.013 + Math.cos(z * 0.011) * 2) * 0.1 + Math.sin(x * 0.051 - z * 0.043) * 0.05; return [v, v, v]; };
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), y = drawn(x, z) + hill.add(x, z); P.setY(i, y); heights[i] = y; C.set(tint(x, z), i * 3); if ((i & 8191) === 8191) await pause(); }
  g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.computeVertexNormals(); hill.cut(g); await pause('land');
  const ground = new GroundGrid({ size, seg, cx: b.cx, cz: b.cz, heights }), grass = T.grass(), rep = size / 7, none = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); none.needsUpdate = true;
  const land = (repeat) => { const m = new THREE.MeshStandardMaterial({ map: grass.map.clone(), normalMap: grass.normalMap.clone(), vertexColors: true, roughness: wet ? 0.7 : 1, normalScale: new THREE.Vector2(0.16, 0.16) }); for (const t of [m.map, m.normalMap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.needsUpdate = true; } return groundMaterial(m, renderer, { beach: WATER, dirt: 0x5d4c38, rock: 0x6b6963, splat: { map: none, rect: new THREE.Vector4(0, 0, 1, 0) } }) || m; };
  const earth = land(rep), lawn = land(4 / 7); earth.name = 'roam-land'; lawn.name = 'roam-lawn';
  for (const t of groundTiles(g, 10)) { const m = new THREE.Mesh(t, earth); m.receiveShadow = true; m.renderOrder = 10; root.add(m); }
  const x0 = b.cx - size / 2, z0 = b.cz - size / 2; for (const t of hill.patches(base, (x, z) => [(x - x0) / size, 1 - (z - z0) / size], tint)) { const m = new THREE.Mesh(t, earth); m.receiveShadow = m.castShadow = true; m.renderOrder = 10; root.add(m); }
  // ------------------------------------------------------------ tunnel, water
  const noSun = !night && (!wet || !opts.shadows?.castShadow), tunnels = new Tunnels({ track: city, kit, seed, night, wet, noSun, detail: quality === 'ultra' ? 190 : hi ? 150 : 95 }); scene.add(tunnels.group);
  const water = new WaterSystem({ renderer, level: q.water, wet, night, theme: 'city' }); water.sea(WATER, size); water.plan(city.water, ground); water.wetRoad([]); await pause('tunnel and water');
  // ------------------------------------------------------------ what streets are made of
  const materials = {
    road: roadMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: wet ? 1 : 0.28, polygonOffset: true, polygonOffsetFactor: -1 }), renderer, { steps: q.road, wet, ripples: water.ripples, age: 0.62, tone: 1.04 }),
    walk: pavement(renderer, wet), lawn,
    paint: paintMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: wet ? 0.35 : 0.65, polygonOffset: true, polygonOffsetFactor: -3 }), renderer, { wear: 0.42 }),
  };
  materials.road.name = 'roam-road'; materials.paint.name = 'roam-paint'; { const all = new THREE.Group(); for (const k in materials) all.add(new THREE.Mesh(new THREE.BufferGeometry(), materials[k])); layered(all); }
  if (night) for (const m of [earth, ...Object.values(materials)]) lampLit(m); if (indoorOn()) for (const m of [earth, ...Object.values(materials)]) indoorLit(m, { noSun });
  const film = water.film ? (m) => { const f = new THREE.Mesh(m.geometry, water.film); f.position.copy(m.position); f.renderOrder = -1; f.updateMatrixWorld(); water.scene.add(f); return f; } : null;
  const scenery = await RoamScenery.create({ scene, renderer, track: city, theme: 'city', night, wet, quality, settings: opts.settings || {}, pause, lamps: [], ground, waterY: WATER, shadows: opts.shadows, relief: q.relief, wind: opts.wind, reflective: opts.reflective, seed, ao: opts.ao, kitMap: parts?.map || null, kitGeo: parts?.geo || null, materials, onRoad: film });
  // the few real lights at night go to the lamps nearest to the camera
  const lamps = { list: [], x: 1e9, z: 1e9, near(p) { if (Math.hypot(p.x - this.x, p.z - this.z) < 12) return this.list; this.x = p.x; this.z = p.z; const L = city.lamps, out = this.list; out.length = 0; for (let k = 0; k < L.length; k += 4) if (Math.abs(L[k] - p.x) < 70 && Math.abs(L[k + 1] - p.z) < 70) out.push(new THREE.Vector3(L[k] + Math.sin(L[k + 2]) * 2, city.height(L[k], L[k + 1]) + 7.6, L[k + 1] + Math.cos(L[k + 2]) * 2)); return out; } };
  return {
    root, scenery, water, tunnels, road: new THREE.Mesh(new THREE.BufferGeometry(), materials.road), marshals: [], startLights: [], lampsNear: (p) => lamps.near(p), lamps: [],
    batches: { update() {}, stats: { seen: 0, sections: 0 } }, heightFn: (x, z) => ground.height(x, z),
    groundAt: (x, z, y) => (city.inGrid(x, z) ? city.height(x, z) + KERB : hill.under(x, z, y) ? city.height(x, z) : ground.height(x, z)),
  };
}
