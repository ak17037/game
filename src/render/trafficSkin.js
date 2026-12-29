// The street cars made in Blender (tools/blender/traffic -> assets/life/cars_v2.glb): eight
// designs, driving in Free Roam (life/cars.js) and parked everywhere (scenery). Without the
// file the first cars stay: assets/life/cars.glb and scenery/cars.js.
//
// The cabin is not modelled. Each pane knows where the seats are, and the line of sight goes on
// behind the glass until it meets a seat, the dashboard, a door, or leaves by another window.
import * as THREE from 'three';
import { assetBase, modelLoader } from './loader.js';
import { patch, after, worldPos } from './surface/patch.js';
import { LAMP_PARS, lampUniforms } from './surface/lampMap.js';
import { vertex } from './scenery/materials.js';
import { AGE } from './surface/ageing.js';

export const carKit = { meshes: null }; let loading = null;
export function loadCars() {
  if (location.protocol === 'file:') return Promise.resolve();
  return loading ??= modelLoader().loadAsync(`${assetBase()}life/cars_v2.glb`).then((gltf) => { const m = {}; gltf.scene.traverse((o) => { if (o.isMesh) m[o.name] = o; }); carKit.meshes = m; }).catch((e) => { loading = null; console.warn('street cars not loaded:', e?.message || e); });
}
export const PART = { plain: 0, paint: 1, glass: 2, metal: 7, rubber: 8, gloss: 9 };
export const partOf = (uv, i) => Math.floor(uv.getX(i) * 16);

// p: place on the pane, d: line of sight, both with x to the left and z ahead; code: front
// seats along the car (z + 3) / 6, lower window edge / 2, roof / 3 (1: closed load bay behind)
export const CABIN = `${AGE}
// somebody on a seat: head with hair, trunk, and (hands on the wheel) two arms. s: which side of the car
float tfBall( vec3 p, vec3 d, vec3 c, vec3 r ) { vec3 o = ( p - c ) / r, e = d / r; float a = dot( e, e ), b = dot( o, e ), k = b * b - a * ( dot( o, o ) - 1.0 ); return k < 0.0 ? 1e3 : ( - b - sqrt( k ) ) / a; }
void tfSit( vec3 p, vec3 d, float s, float zs, float belt, float own, float turn, bool drives, inout float t, inout vec3 c, inout float sky ) {
  float tall = ( fract( own * 91.7 ) - 0.5 ) * 0.05; vec3 skin = mix( vec3( 0.10, 0.052, 0.030 ), vec3( 0.60, 0.40, 0.29 ), fract( own * 57.3 ) ), hair = mix( vec3( 0.012, 0.009, 0.007 ), vec3( 0.20, 0.13, 0.075 ), pow( fract( own * 23.9 ), 2.0 ) ), wear = 0.04 + 0.42 * pow( fract( own * vec3( 13.1, 17.9, 29.3 ) ), vec3( 1.7 ) );
  vec3 m = vec3( s + turn * 0.03, belt + 0.145 + tall, zs + 0.15 ); float q = tfBall( p, d, m, vec3( 0.078, 0.118, 0.098 ) );
  if ( q > 0.0 && q < t ) { vec3 n = ( p + d * q - m ) / vec3( 0.078, 0.118, 0.098 ), f = vec3( n.x + turn * 0.5 * n.z, n.y, n.z ); t = q; sky = 0.0; c = ( ( f.z < 0.12 && f.y > - 0.30 - 0.4 * f.z ) || f.y > 0.52 ? hair : skin * ( 1.0 - 0.55 * exp( - 40.0 * ( pow( abs( f.x ) - 0.40, 2.0 ) + 2.0 * pow( f.y - 0.08, 2.0 ) ) ) ) ) * ( 0.62 + 0.38 * n.y ); }
  q = tfBall( p, d, vec3( s, belt - 0.02 + tall, zs + 0.12 ), vec3( 0.050, 0.10, 0.055 ) ); if ( q > 0.0 && q < t ) { t = q; c = skin * 0.5; sky = 0.0; }
  vec3 r = vec3( 0.215, 0.33, 0.125 ); m = vec3( s, belt - 0.32 + tall, zs + 0.09 ); q = tfBall( p, d, m, r ); if ( q > 0.0 && q < t ) { vec3 h = p + d * q; t = q; sky = 0.0; c = wear * ( 0.6 + 0.4 * ( h.y - m.y ) / r.y ); if ( drives && h.z > zs + 0.05 && abs( ( h.x - s ) + ( h.y - belt + 0.16 ) * 0.75 ) < 0.026 ) c = vec3( 0.02 ); }
  if ( drives ) for ( float k = - 1.0; k < 2.0; k += 2.0 ) { // the arm as a segment from the shoulder to the rim, which turns
    float a = turn * 1.1; vec3 A = vec3( s + k * 0.185, belt - 0.12 + tall, zs + 0.13 ), Bq = vec3( s + k * 0.165 * cos( a ), belt - 0.01 - k * 0.15 * sin( a ), zs + 0.41 ), u = Bq - A, w = p - A; float uu = dot( u, u ), ud = dot( u, d ), dd = dot( d, d ), wu = dot( w, u ), wd = dot( w, d ), den = uu * dd - ud * ud, x = clamp( ( dd * wu - ud * wd ) / max( den, 1e-5 ), 0.0, 1.0 ), z = ( x * ud - wd ) / dd; vec3 g = p + d * z - A - u * x; float l = length( g );
    if ( z > 0.0 && z < t && l < 0.043 - 0.012 * x ) { t = z; sky = 0.0; c = ( x > 0.86 ? skin : wear ) * ( 0.55 + 0.45 * clamp( g.y / 0.043 + 0.5, 0.0, 1.0 ) ); } }
}
// crew: x 1 with somebody at the wheel, y how far that is turned (1: right round to the left)
vec3 tfCabin( vec3 p, vec3 d, vec3 code, float own, vec2 crew, out float sky ) {
  float zs = code.x * 6.0 - 3.0, belt = code.y * 2.0, roof = code.z > 0.97 ? belt + 1.0 : code.z * 3.0, t = 1e3, q; bool van = code.z > 0.97; sky = 0.0;
  d = mix( min( d, - 1e-4 ), max( d, 1e-4 ), step( 0.0, d ) ); vec3 c, h, cloth = own < 0.4 ? vec3( 0.045, 0.046, 0.050 ) : own < 0.7 ? vec3( 0.16, 0.13, 0.10 ) : vec3( 0.10, 0.105, 0.11 );
  // out by the sides, the roof, the floor or an end
  float ts = ( sign( d.x ) * 0.80 - p.x ) / d.x, tr = ( ( d.y > 0.0 ? roof : belt - 0.55 ) - p.y ) / d.y, te = ( zs + ( d.z > 0.0 ? 1.05 : van ? - 0.22 : - 1.75 ) - p.z ) / d.z; ts = max( ts, 0.02 ); tr = max( tr, 0.02 ); te = max( te, 0.02 ); t = min( ts, min( tr, te ) ); h = p + d * t;
  if ( t == tr ) c = d.y > 0.0 ? vec3( 0.20, 0.195, 0.185 ) : vec3( 0.015 ); else if ( h.y > belt + 0.03 && ! ( van && t == te && d.z < 0.0 ) ) { c = vec3( 0.0 ); sky = 1.0 - 0.45 * smoothstep( roof - 0.18, roof - 0.04, h.y ); } else c = cloth * 0.7;
  q = ( zs - p.z ) / d.z; if ( q > 0.0 && q < t ) { h = p + d * q; float x = abs( abs( h.x ) - 0.37 ); if ( ( x < 0.24 && length( max( vec2( x - 0.14, h.y - belt + 0.02 ), 0.0 ) ) < 0.10 ) || length( max( abs( vec2( x, h.y - belt - 0.165 ) ) - vec2( 0.075, 0.035 ), 0.0 ) ) < 0.045 || ( abs( x - 0.05 ) < 0.012 && h.y < belt + 0.12 ) ) { t = q; c = cloth * ( 0.75 + 0.5 * smoothstep( 0.24, 0.12, x ) ); sky = 0.0; } }
  if ( ! van ) { q = ( zs - 0.86 - p.z ) / d.z; if ( q > 0.0 && q < t ) { h = p + d * q; if ( ( abs( h.x ) < 0.62 && h.y < belt + 0.04 ) || length( max( abs( vec2( abs( h.x ) - 0.36, h.y - belt - 0.10 ) ) - vec2( 0.075, 0.035 ), 0.0 ) ) < 0.045 ) { t = q; c = cloth * 0.8; sky = 0.0; } } }
  q = ( zs + 0.62 - p.z ) / d.z; if ( q > 0.0 && q < t ) { h = p + d * q; if ( h.y < belt + 0.04 + 0.05 * smoothstep( 0.24, 0.16, abs( h.x - 0.37 ) ) ) { t = q; c = vec3( 0.028 ); sky = 0.0; } }
  q = ( zs + 0.42 - p.z ) / d.z; if ( q > 0.0 && q < t ) { h = p + d * q; float r = length( vec2( h.x - 0.37, ( h.y - belt + 0.01 ) * 1.1 ) ); if ( r < 0.185 && r > 0.155 ) { c = vec3( 0.012 ); sky = 0.0; t = q; } }
  if ( crew.x > 0.5 ) { tfSit( p, d, 0.37, zs, belt, own, crew.y, true, t, c, sky ); if ( fract( own * 41.3 ) > 0.62 ) tfSit( p, d, - 0.37, zs, belt, fract( own * 3.77 + 0.31 ), 0.25 * sin( own * 40.0 ), false, t, c, sky ); }
  return c;
}`;
// what the parts are like; needs tfPart, tfP, tfD, tfCode, tfOwn; crew: see tfCabin. day: how bright the far window is
export function surface(f, { wet, night, crew = 'vec2( 0.0 )' }) {
  f = after(f, '#include <color_fragment>', `	float tfSky = 0.0, tfAge = 0.0, tfRough = 0.3, tfCoat = 1.0; if ( tfPart > 1.5 && tfPart < 2.5 ) diffuseColor.rgb = tfCabin( tfP, normalize( tfD ), tfCode, tfOwn, ${crew}, tfSky ) * 0.8; else if ( tfPart > 0.5 && tfPart < 1.5 ) { tfAge = 0.15 + 0.85 * smoothstep( 0.25, 1.0, fract( tfOwn * 7.7 + 0.13 ) ); vec3 n = normalize( cross( dFdx( tfP ), dFdy( tfP ) ) ); n *= sign( dot( n, - tfD ) ); float m = 0.0; tfRough = 0.28; tfCoat = agePaint( tfP + vec3( 0.0, 0.0, tfOwn * 40.0 ), n, 0.0, tfAge, diffuseColor.rgb, tfRough, m ); } // no two alike: some nearly new, some tired`);
  f = after(f, '#include <roughnessmap_fragment>', `	roughnessFactor = tfPart < 0.5 ? ${wet ? '0.5' : '0.75'} : tfPart < 1.5 ? tfRough : tfPart < 2.5 ? 0.05 : tfPart < 6.5 ? 0.14 : tfPart < 7.5 ? 0.32 : tfPart < 8.5 ? 0.92 : 0.16;`);
  f = after(f, '#include <metalnessmap_fragment>', '	metalnessFactor = tfPart > 6.5 && tfPart < 7.5 ? 0.8 : tfPart > 0.5 && tfPart < 1.5 ? 0.15 * tfCoat : 0.0;');
  return after(f, '#include <emissivemap_fragment>', `	totalEmissiveRadiance += tfSky * vec3( 0.52, 0.60, 0.66 ) * ${night ? '0.012' : wet ? '0.22' : '0.38'};`);
}

// ---- parked: the scenery's own instances. Nose along +x there
const SETS = { coast: ['hatch_a', 'saloon_a', 'crossover_b', 'van_a'], forest: ['hatch_b', 'saloon_b', 'crossover_a', 'van_b'], city: ['hatch_b', 'saloon_a', 'crossover_a', 'van_b'] };
export function parkCars(protos, theme, rich) {
  if (!carKit.meshes) return 0; const set = SETS[theme] || SETS.city; let n = 0;
  ['hatch', 'sedan', 'suv', 'van'].forEach((id, k) => { const p = protos.find((q) => q.id === id); if (!p) return; p.lods.forEach((g) => g.dispose()); p.lods = (rich ? [0, 1, 2] : [1, 2, 2]).map((l) => parked(carKit.meshes[`${set[k]}_${l}`].geometry, p)); p.parked = true; n++; }); return n;
}
function parked(src, p) {
  src.computeBoundingBox(); const B = src.boundingBox, A = src.attributes, n = A.position.count, mid = (B.min.z + B.max.z) / 2, sl = Math.min(1.06, (p.w + 0.08) / (B.max.z - B.min.z)), sw = p.d / (p.d < 1.9 ? 1.79 : p.d < 1.99 ? 1.88 : 1.98), sh = p.h / B.max.y > 1.05 ? 1.05 : p.h / B.max.y, g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), M = new Int16Array(n * 3), C = new Float32Array(n * 3), F = new Float32Array(n * 4), U = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const part = partOf(A.uv, i), glass = part === PART.glass; P.set([(A.position.getZ(i) - mid) * sl, A.position.getY(i) * sh, -A.position.getX(i) * sw], i * 3); M.set([A.normal.getZ(i) * 32767, A.normal.getY(i) * 32767, -A.normal.getX(i) * 32767], i * 3);
    if (glass) { C.set([0.012, 0.016, 0.02], i * 3); U.set([((A.color.getX(i) * 6 - 3 - mid) * sl + 3) / 6, A.color.getY(i) * sh], i * 2); } else { C.set([A.color.getX(i), A.color.getY(i), A.color.getZ(i)], i * 3); U.set([0.0625, 0.4375], i * 2); } // (a white place of the wall atlas, for the pictures of the distance)
    F.set([part === PART.paint ? 1 : 0, 0, -part, glass ? A.color.getZ(i) : 1], i * 4);
  }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(M, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('aFlag', new THREE.BufferAttribute(F, 4)); g.setIndex(src.index.clone()); g.userData.smooth = g.attributes.normal; return g;
}
export function parkedMaterial({ night, wet }) {
  const m = patch(new THREE.MeshStandardMaterial({ name: 'scenery-cars', vertexColors: true, envMapIntensity: 0.95 }), `parked-${night ? 1 : 0}${wet ? 'w' : ''}`, (sh) => {
    if (night) Object.assign(sh.uniforms, lampUniforms); vertex(sh, {}); if (night) worldPos(sh);
    sh.vertexShader = `varying vec3 tfP, tfD, tfCode; varying float tfPart, tfOwn;\n${after(sh.vertexShader, '#include <begin_vertex>', `	tfPart = - aFlag.z; tfP = vec3( - position.z, position.y, position.x ); tfCode = vec3( uv, aFlag.w ); tfOwn = 0.0; tfD = tfP;
#ifdef USE_INSTANCING
	{ vec3 c = cameraPosition - instanceMatrix[ 3 ].xyz, x = instanceMatrix[ 0 ].xyz, y = instanceMatrix[ 1 ].xyz, z = instanceMatrix[ 2 ].xyz; c = vec3( - dot( c, z ) / dot( z, z ), dot( c, y ) / dot( y, y ), dot( c, x ) / dot( x, x ) ); tfD = tfP - c; tfOwn = fract( sin( dot( floor( instanceMatrix[ 3 ].xz ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
#endif`)}`;
    let f = `varying vec3 tfP, tfD, tfCode; varying float tfPart, tfOwn, vRise;\n${night ? LAMP_PARS : ''}\n${CABIN}\n${sh.fragmentShader}`; f = surface(f, { wet, night });
    if (night) f = after(f, '#include <lights_fragment_end>', '	reflectedLight.indirectDiffuse += material.diffuseColor * lampLight( vHrWorld, vRise );'); sh.fragmentShader = f;
  }); return m;
}
