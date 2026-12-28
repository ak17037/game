// Photographed surfaces: asphalt, turf, earth, gravel, concrete, walls and roofs, from CC0
// scans (tools/textures/SOURCES.md). Each comes as two pictures: a = colour + height,
// b = slope, roughness and occlusion. They stay compressed on the graphics card, a
// quarter of the size of plain pictures, which makes reading them cheaper too.
//
// Without them (Low preset, switched off in Settings, a page opened from disk, a slow
// connection) every material falls back to its generated pattern.
import * as THREE from 'three';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { assetBase } from '../loader.js';
import { sharp } from '../sharp.js';

const FILES = ['road_a', 'road_b', 'ground_a', 'ground_b', 'wall_a', 'wall_b', 'decal_a', 'decal_b', 'rooms_a'], PATIENCE = 15000; // ms

// level 0 none, 1 one look-up per map, 2 + close-range detail, no visible repeat, 3 as 2.
// fine: 1, or 0 once the frame-rate guard has taken the close-range extras away
export const scans = { level: 0, rooms: false, tex: null, fine: { value: 1 } };

// the files start to load before the renderer exists
export function fetchScans(settings, level) {
  if (!level || settings.scans === false || location.protocol === 'file:') return Promise.resolve(null);
  const list = FILES.filter((f) => f !== 'rooms_a' || settings.interiors !== false), stop = new AbortController(), t = setTimeout(() => stop.abort(), PATIENCE);
  return Promise.all(list.map((f) => fetch(`${assetBase()}surfaces/${f}.ktx2`, { signal: stop.signal }).then((r) => { if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.arrayBuffer(); }).then((b) => [f, b])))
    .catch((e) => { stop.abort(); console.warn('surface scans not loaded:', e?.message || e); return null; }).finally(() => clearTimeout(t));
}

export async function useScans(renderer, files, { level, rooms }) {
  scans.level = 0; scans.rooms = false; scans.tex = null; scans.fine.value = 1; if (!files) return;
  const loader = new KTX2Loader().setTranscoderPath(`${assetBase()}basis/`).detectSupport(renderer), most = renderer.capabilities.getMaxAnisotropy(), tex = {};
  try {
    await Promise.all(files.map(([name, data]) => new Promise((ok, no) => loader.parse(data, (t) => {
      t.name = `scan-${name}`; t.wrapS = t.wrapT = name === 'decal_a' || name === 'decal_b' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      // the road is seen at the flattest angle of all: as many samples as the card can take (Medium: 4)
      t.anisotropy = Math.min(most, name.startsWith('road') ? (level > 1 ? most : sharp.aniso) : Math.max(2, sharp.aniso / 2)); tex[name] = t; ok();
    }, no))));
    scans.tex = tex; scans.level = level; scans.rooms = !!rooms && !!tex.rooms_a;
  } catch (e) { console.warn('surface scans not usable:', e?.message || e); for (const k in tex) tex[k].dispose(); } finally { loader.dispose(); }
}

// Reads a tile that never shows its repeat: every patch of ground takes the tile from
// another place, and neighbouring patches blend where the picture itself hides the seam.
export const VARIED = `
vec4 hrVaried( sampler2DArray t, vec2 p, float layer, vec2 gx, vec2 gy, float k, vec4 shift ) { // k: from hrPatch, shift: offsets of the two patches
  vec4 a = textureGrad( t, vec3( p + shift.xy, layer ), gx, gy ), b = textureGrad( t, vec3( p + shift.zw, layer ), gx, gy );
  return mix( a, b, k );
}
// which two places a spot takes the tile from, and the share of the second
vec4 hrPatch( float n, out float k ) { float i = floor( n ), f = fract( n ); k = smoothstep( 0.3, 0.7, f ); return vec4( sin( vec2( 3.0, 7.0 ) * i ), sin( vec2( 3.0, 7.0 ) * ( i + 1.0 ) ) ) * 0.5; }`;
