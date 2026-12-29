// The people in the grandstands. Each is one card that turns to the camera and shows a
// photograph of a posed character (tools/blender/crowd): 12 outfits, sitting, clapping or
// cheering, from five sides. The pictures carry the direction of every surface, so the real
// sun, the lamps and the shadow of the roof light them. All people of a stretch are one draw call.
import * as THREE from 'three';
import { assetBase } from './loader.js';
import { patch, after, swap } from './surface/patch.js';
import { stream } from '../core/seed.js';
import { weakChip } from './gpu.js';
import { load as saved } from '../core/store.js';
import { sharp, softCut } from './sharp.js';

const ROWS = 10, RUN = 1.2, RISE = 0.7, AISLE = 0.62, SEAT = 0.52; // of the stand in tools/blender/track_kit
const SHIRTS = ['#b3271c', '#d9d6cd', '#1d437f', '#25282d', '#d2951c', '#2c6b40', '#6f7a83', '#55305f', '#c25a1a', '#93b3cc', '#e3e2de', '#3a3f46', '#8c1f2e', '#e6cf6a', '#4d7fa8', '#7d6a55'];
const CELL = [1 / 16, 1 / 12], CARD = [1.04, 16 * 1.04 / 12]; // a cell of the sheet, and metres it shows

let sheets = null;
export function crowdSheets() {
  if (location.protocol === 'file:') return Promise.resolve(null);
  return sheets ??= Promise.all(['look', 'shape'].map((n) => new THREE.TextureLoader().loadAsync(`${assetBase()}life/crowd_${n}.webp`))).then(([look, shape]) => {
    look.colorSpace = THREE.SRGBColorSpace; for (const t of [look, shape]) { t.flipY = false; t.anisotropy = Math.max(2, sharp.aniso || 4); t.needsUpdate = true; } return { look, shape };
  }).catch((e) => { console.warn('crowd not loaded:', e?.message || e); return sheets = null; });
}

const VERT = /* glsl */`
attribute vec4 aWho; attribute vec3 aShirt; // turn of the body, outfit, a number of one's own (0..1), size
uniform float uTime;
varying vec3 vShirt; varying vec3 vSide; varying vec3 vNear;
float crHash( float n ) { return fract( sin( n * 91.345 ) * 47453.5453 ); }`;
// who does what: everybody changes pose now and then, and more of them jump up when the camera
// (which rides with the car) goes by
const PLACE = /* glsl */`
	vec3 crP = ( modelMatrix * vec4( aPlace, 1.0 ) ).xyz, crD = cameraPosition - crP; float crFar = length( crD.xz ); crD = normalize( vec3( crD.x, 0.0, crD.z ) );
	float crAt = uTime / ( 3.0 + 5.0 * aWho.z ) + aWho.z * 40.0, crNow = crHash( floor( crAt ) + aWho.z * 311.0 ), crF = fract( crAt ) * ( 3.0 + 5.0 * aWho.z ); // seconds since the last change
	float crUp = mix( 0.22, 0.07, smoothstep( 25.0, 90.0, crFar ) ), crPose = crNow < crUp ? 2.0 : crNow < crUp + 0.24 ? 1.0 : 0.0;
	float crTurn = atan( crD.x, crD.z ) - aWho.x; crTurn = atan( sin( crTurn ), cos( crTurn ) ); float crView = clamp( floor( crTurn / 0.6109 + 0.5 ), - 2.0, 2.0 ) + 2.0;
	float crScale = crPose > 1.5 ? 1.6538 : 1.0152, crHop = crPose > 1.5 ? abs( sin( uTime * ( 5.0 + 3.0 * aWho.z ) + aWho.z * 60.0 ) ) * 0.11 * step( 0.4, crHash( aWho.z * 77.0 ) ) - 0.5 * ( 1.0 - smoothstep( 0.0, 0.3, crF ) ) : sin( uTime * 1.3 + aWho.z * 50.0 ) * 0.008;
	vSide = vec3( crD.z, 0.0, - crD.x ); vNear = crD; vShirt = aShirt;`;

// units: see standUnits() in venue.js
export function buildSpectators(root, track, units, sheet, { night, wet, seed, quality }) {
  const U = { uTime: { value: 0 }, tShape: { value: sheet.shape } }, R = stream(seed, 'spectators'), r = (a, b) => a + (b - a) * R.next();
  // an integrated chip lights them more simply: cloth has no gloss to miss
  const slow = weakChip(saved().settings.gpu), look = { name: 'spectators', map: sheet.look, alphaTest: 0.5, emissive: night ? 0xffd9a8 : 0xffffff };
  const mat = patch(slow ? new THREE.MeshLambertMaterial(look) : new THREE.MeshStandardMaterial({ ...look, roughness: wet ? 0.7 : 0.9, metalness: 0, envMapIntensity: 0.9 }), `spectators-${night ? 1 : 0}`, (sh) => {
    Object.assign(sh.uniforms, U);
    let v = `attribute vec3 aPlace;${VERT}\n${sh.vertexShader}`;
    v = after(v, '#include <uv_vertex>', `${PLACE}\n	vMapUv = ( vec2( crPose * 5.0 + crView, aWho.y ) + vec2( 0.012 + 0.976 * uv.x, 0.995 - 0.99 * uv.y ) ) * vec2( ${CELL[0]}, ${CELL[1]} );`);
    v = after(v, '#include <beginnormal_vertex>', 'objectNormal = vec3( 0.0, 1.0, 0.0 );');
    v = after(v, '#include <begin_vertex>', '	transformed = aPlace + inverse( mat3( modelMatrix ) ) * ( vSide * position.x * crScale + vec3( 0.0, position.y * crScale - 0.03 + crHop, 0.0 ) ) * aWho.w;');
    sh.vertexShader = v;
    let f = `uniform sampler2D tShape; varying vec3 vShirt; varying vec3 vSide; varying vec3 vNear;\n${sh.fragmentShader}`;
    f = after(f, '#include <map_fragment>', '	vec3 crS = texture2D( tShape, vMapUv ).rgb; diffuseColor.rgb *= mix( vec3( 1.0 ), vShirt * 1.45, crS.b );');
    f = after(f, '#include <normal_fragment_begin>', '	{ vec2 q = crS.rg * 2.0 - 1.0; vec3 n = vSide * q.x + vec3( 0.0, q.y, 0.0 ) + vNear * sqrt( max( 0.05, 1.0 - dot( q, q ) ) ); normal = normalize( ( viewMatrix * vec4( n, 0.0 ) ).xyz ); nonPerturbedNormal = normal; }');
    // light from the lamps under the roof, and what concrete and road throw back
    f = swap(f, '#include <emissivemap_fragment>', `	totalEmissiveRadiance *= diffuseColor.rgb * ${night ? '0.16' : '0.055'};`);
    sh.fragmentShader = softCut(sh, f, 0.5);
  });
  const people = []; const c = new THREE.Color(), share = { low: 0.55, medium: 0.65 }[quality] ?? 0.9;
  for (const u of units) {
    const full = r(0.82, 1) * share, stretch = u.len / 17.5, turn = new THREE.Vector3(), list = [];
    for (let row = 0; row < ROWS; row++) for (const e of [-1, 1]) for (let z = AISLE + 0.3; z < 8.75 - 0.6; z += SEAT) {
      if (R.next() > full) continue;
      const at = track.pointAt(u.s, u.lat), cs = Math.cos(at.heading), sn = Math.sin(at.heading), x = row * RUN + 0.76, w = e * (z + r(-0.05, 0.05)) * stretch;
      turn.set(at.x + x * cs + w * sn, at.y + (row + 1) * RISE, at.z - x * sn + w * cs);
      // they face the road, and look a little to where the cars come from
      list.push([turn.x, turn.y, turn.z, Math.atan2(-cs, sn) + r(-0.3, 0.3) , Math.floor(R.next() * 12), R.next(), r(0.93, 1.07), SHIRTS[Math.floor(R.next() * SHIRTS.length)], r(0.75, 1.15)]);
    }
    people.push(list);
  }
  const g0 = new THREE.PlaneGeometry(CARD[0], CARD[1]).translate(0, CARD[1] / 2, 0), group = new THREE.Group(); group.name = 'spectators';
  for (let k = 0; k < people.length; k += 2) {
    const list = [...people[k], ...(people[k + 1] || [])]; if (!list.length) continue; const n = list.length, o = list[0], place = new Float32Array(n * 3), who = new Float32Array(n * 4), shirt = new Uint8Array(n * 3), box = new THREE.Box3(), p = new THREE.Vector3();
    list.forEach((q, i) => { p.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]); box.expandByPoint(p); p.toArray(place, i * 3); who.set([q[3], q[4], q[5], q[6]], i * 4); c.set(q[7]).multiplyScalar(q[8]); shirt.set([c.r, c.g, c.b].map((v) => Math.min(255, Math.round(v * 255))), i * 3); });
    const g = new THREE.InstancedBufferGeometry(); g.index = g0.index; g.setAttribute('position', g0.attributes.position); g.setAttribute('normal', g0.attributes.normal); g.setAttribute('uv', g0.attributes.uv); g.setAttribute('aPlace', new THREE.InstancedBufferAttribute(place, 3)); g.setAttribute('aWho', new THREE.InstancedBufferAttribute(who, 4)); g.setAttribute('aShirt', new THREE.InstancedBufferAttribute(shirt, 3, true)); g.instanceCount = n;
    g.boundingSphere = box.expandByScalar(2).getBoundingSphere(new THREE.Sphere());
    const m = new THREE.Mesh(g, mat); m.position.set(o[0], o[1], o[2]); m.name = 'spectators'; m.receiveShadow = true; m.onBeforeRender = () => { U.uTime.value = (performance.now() / 1000) % 3600; }; group.add(m);
  }
  root.add(group); group.userData.people = people.reduce((a, l) => a + l.length, 0); return group;
}
