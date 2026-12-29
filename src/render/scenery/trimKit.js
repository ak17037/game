// The city kit made in Blender (tools/blender/city_kit -> assets/city/trim_kit.glb): houses,
// flats, shops, offices, towers, sheds and street furniture that share one trim sheet and one
// material. They take the place of the simple models with the same id (buildings.js,
// street.js), which have the same size; without the file those stay.
//
// What a vertex is made of travels in aFlag:
//   x  share of the house's own colour
//   y  0 a cell of the sheet, 1 a shop sign (moved by aCell and z), 2..9 a wall: scan layer y - 2
//      laid on by its place in the building, 10..12 a glass facade (uv = bays, floors / 64)
//   z  >= 1 a window that is lit in some houses at night, 0.3 always lit, 0.4 a lamp
//   w  share of ambient light that gets there
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { assetBase } from '../loader.js';
import { sharp } from '../sharp.js';
import { scans } from '../surface/scans.js';
import { patch, after, swap, worldPos, FRAME } from '../surface/patch.js';
import { LAMP_PARS, lampUniforms } from '../surface/lampMap.js';
import { vertex, fading, ROOM } from './materials.js';

let kit = null;
export function loadTrimKit(renderer) {
  if (location.protocol === 'file:') return Promise.resolve(null);
  return kit ??= (async () => {
    const ktx = new KTX2Loader().setTranscoderPath(`${assetBase()}basis/`).detectSupport(renderer), loader = new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath(`${assetBase()}draco/`)).setKTX2Loader(ktx);
    const { scene } = await loader.loadAsync(`${assetBase()}city/trim_kit.glb`), shapes = {}; let m = null;
    scene.traverse((o) => { if (!o.isMesh) return; const [, id, lod] = o.name.match(/^(.+)_(\d)$/); (shapes[id] ??= [])[+lod] = o.geometry; m = o.material; }); ktx.dispose();
    for (const t of [m.map, m.normalMap, m.roughnessMap]) t.anisotropy = Math.max(2, sharp.aniso || 4);
    return { shapes, map: m.map, normal: m.normalMap, orm: m.roughnessMap };
  })().catch((e) => { console.warn('city trim kit not loaded:', e?.message || e); return kit = null; });
}

// puts the kit's shapes into the catalogue. live: the traffic lights change by themselves
export function applyTrimKit(protos, theme, { shapes }, { live = false } = {}) {
  let n = 0; for (const p of protos) { const s = shapes[`${p.id}__${live ? 'live' : theme}`] || shapes[p.id]; if (!s) continue; p.lods.forEach((g) => g.dispose()); p.lods = s.map(plain); p.trim = true; n++; } return n;
}
function plain(src) {
  const A = src.attributes, n = A.position.count, g = new THREE.BufferGeometry(), F = new Float32Array(n * 4), C = new Float32Array(n * 3), P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const k = Math.round(A.uv1.getX(i) * 20) / 20, code = Math.floor(k / 2 + 1e-3); F[i * 4] = Math.min(1, k - code * 2); F[i * 4 + 1] = code; F[i * 4 + 2] = Math.round(A.uv1.getY(i) * 20) / 20; F[i * 4 + 3] = A.color.getW(i);
    for (let j = 0; j < 3; j++) { C[i * 3 + j] = A.color.getComponent(i, j); P[i * 3 + j] = A.position.getComponent(i, j); N[i * 3 + j] = A.normal.getComponent(i, j); } U[i * 2] = Math.min(1, Math.max(0, A.uv.getX(i))); U[i * 2 + 1] = Math.min(1, Math.max(0, A.uv.getY(i)));
  }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('aFlag', new THREE.BufferAttribute(F, 4)); g.setIndex(src.index.clone()); return g;
}

// Reads the colour of a place (alpha: how much light comes through). tkAt: where on the sheet
// that was, tkX, tkY: how fast it changes, tkBay: which bay and floor of a glass facade,
// tkWall: the place on a wall in tiles, tkKind: 0 sheet, 1 wall, 2 facade
export const TRIM = `
vec2 tkAt, tkX, tkY, tkBay, tkWall; int tkKind; float tkLayer;
const float tkSize[ 8 ] = float[ 8 ]( 1.7, 1.55, 3.0, 1.5, 2.6, 3.0, 1.7, 1.6 ); // metres that a tile covers
const vec3 tkMean[ 8 ] = vec3[ 8 ]( vec3( 0.775, 0.761, 0.723 ), vec3( 0.546, 0.376, 0.305 ), vec3( 0.651, 0.651, 0.624 ), vec3( 0.624, 0.651, 0.665 ), vec3( 0.366, 0.205, 0.091 ), vec3( 0.584, 0.552, 0.527 ), vec3( 0.456, 0.473, 0.491 ), vec3( 0.631, 0.604, 0.552 ) );
const float tkTone[ 8 ] = float[ 8 ]( 1.0, 1.0, 1.0, 1.0, 1.0, 0.62, 0.55, 1.0 );
vec4 trimColor( sampler2D sheet, vec2 uv, float code, vec3 p, vec3 n, float grad ) {
  int k = int( code + 0.5 ); tkBay = vec2( 0.0 ); tkLayer = 0.0; vec3 a = abs( n ); float lean = sqrt( max( 0.0, 1.0 - n.y * n.y ) );
  vec2 w = a.y > 0.985 ? p.xz : vec2( a.x > a.z ? p.z : p.x, p.y / max( lean, 0.17 ) ); int l = clamp( k - 2, 0, 7 ); w /= tkSize[ l ]; vec2 wx = dFdx( w ) * grad, wy = dFdy( w ) * grad, ux = dFdx( uv ) * grad, uy = dFdy( uv ) * grad; tkWall = w;
  vec4 c;
  if ( k >= 2 && k < 10 ) { tkKind = 1; tkLayer = float( l ); tkAt = ( vec2( float( l ), 0.0 ) + 0.012 + fract( vec2( w.x, - w.y ) ) * 0.976 ) / 8.0; tkX = wx / 8.0; tkY = wy / 8.0; }
  else if ( k >= 10 ) { tkKind = 2; vec2 t = uv * 64.0, s = vec2( k == 12 ? 0.25 : 0.125, 0.1875 ), f = fract( t ); tkBay = floor( t ); tkX = ux * 64.0 * s; tkY = uy * 64.0 * s; tkAt = vec2( ( k == 10 ? 0.0 : k == 11 ? 0.125 : 0.25 ) + ( 0.004 + f.x * 0.992 ) * s.x, 0.5625 + ( 0.996 - f.y * 0.992 ) * s.y ); }
  else { tkKind = 0; tkAt = uv; tkX = ux; tkY = uy; }
  c = textureGrad( sheet, tkAt, tkX, tkY ); if ( tkKind == 1 ) c = vec4( c.rgb / tkMean[ l ] * tkTone[ l ], 0.0 ); return c;
}
float tkHash( vec2 p ) { return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }`;

// rich: slopes, roughness and scans; otherwise the sheet's colours alone
export function trimMaterials(tk, { night, wet, rich, uniforms }) {
  const X = rich && scans.level ? scans.tex : null, rooms = X && scans.rooms;
  const edit = (sh) => {
    Object.assign(sh.uniforms, { tNor: { value: tk.normal }, tOrm: { value: tk.orm } }); if (X) Object.assign(sh.uniforms, { uWallA: { value: X.wall_a }, uWallB: { value: X.wall_b } }); if (rooms) Object.assign(sh.uniforms, { uRooms: { value: X.rooms_a }, uFineR: scans.fine }); if (night) Object.assign(sh.uniforms, lampUniforms);
    vertex(sh, {}); if (night) worldPos(sh);
    // signs move on this sheet, whose upper edge is v = 0; nothing else does
    let v = `varying vec4 vTk; varying vec3 vTkP, vTkN;\n${swap(sh.vertexShader, 'vMapUv += aCell * aFlag.y;', 'if ( abs( aFlag.y - 1.0 ) < 0.5 ) { float i = mod( floor( aCell.x * 8.0 + 0.5 ) + floor( 0.5 - aCell.y * 32.0 ) * 8.0 + floor( aFlag.z + 0.5 ) * 5.0, 28.0 ); vMapUv += vec2( mod( i, 8.0 ) * 0.125, floor( i / 8.0 ) * 0.03125 ); }')}`;
    sh.vertexShader = after(v, '#include <begin_vertex>', 'vTk = vec4( aFlag.y, aFlag.z, 0.0, 0.0 ); vTkP = position; vTkN = normal;\n#ifdef USE_INSTANCING\n	vTk.z = fract( sin( dot( floor( instanceMatrix[ 3 ].xz ), vec2( 0.137, 0.311 ) ) ) * 43758.5453 );\n#endif');
    let f = `varying vec4 vTk; varying vec3 vTkP, vTkN; varying float vBake, vLit, vRise, vGloss;${rooms ? ` varying float vRoom;${ROOM}` : ''}\n${X ? 'uniform sampler2DArray uWallA, uWallB;' : ''}\nuniform sampler2D tNor, tOrm;\n${night ? LAMP_PARS : ''}\n${FRAME}\n${TRIM}\n${sh.fragmentShader}`;
    f = swap(f, '#include <map_fragment>', `
	float tkDist = length( vViewPosition ); vec4 tkC = trimColor( map, vMapUv, vTk.x, vTkP, vTkN, ${sharp.grad.toFixed(3)} ); float tkGlass = tkC.a, tkIn = 0.0; vec3 tkRoom = vec3( 0.0 ); HrFrame tkF; vec3 tkS = vec3( 0.5, 0.5, 0.8 ), tkO = vec3( 1.0, 0.85, 0.0 );
	vec2 tkU = tkKind == 1 ? tkWall : tkKind == 2 ? vMapUv * 64.0 : vMapUv; tkF = hrFrame( - vViewPosition, tkU );
	${X ? `if ( tkKind == 1 && tkDist < 190.0 ) { vec3 q = vec3( tkWall.x, - tkWall.y, tkLayer ); vec2 gx = tkX * vec2( 8.0, - 8.0 ), gy = tkY * vec2( 8.0, - 8.0 ); float far = smoothstep( 120.0, 190.0, tkDist ); tkC.rgb = mix( textureGrad( uWallA, q, gx, gy ).rgb / 0.45 * tkTone[ int( tkLayer ) ], tkC.rgb, far ); if ( tkDist < 80.0 ) tkS = textureGrad( uWallB, q, gx, gy ).rgb; }` : ''}
	// coated facade glass: half a mirror
	if ( tkKind == 2 ) tkC.rgb = mix( tkC.rgb, vec3( 0.30, 0.37, 0.43 ), tkGlass * ${rich ? '0.55' : '0.25'} );
	// weather: a little uneven everywhere, darker where rain runs off
	if ( tkKind == 1 ) { float n = sin( vTkP.x * 0.9 + vTk.z * 40.0 ) * sin( vTkP.y * 0.7 + vTkP.z * 0.8 + vTk.z * 17.0 ) * 0.045; float c = vTkP.x * 1.9 + vTkP.z * 2.3, i = floor( c ), g = fract( c ), run = mix( tkHash( vec2( i, vTk.z * 5.0 ) ), tkHash( vec2( i + 1.0, vTk.z * 5.0 ) ), g * g * ( 3.0 - 2.0 * g ) ); // rain has run down here, more at some places
	  tkC.rgb *= ( 0.98 + n ) * ( 1.0 - 0.26 * smoothstep( 0.52, 1.0, run ) * step( abs( vTkN.y ), 0.3 ) ) * mix( vec3( 1.0 ), vec3( 0.80, 0.77, 0.70 ), ( 1.0 - smoothstep( 0.0, 1.5, vTkP.y ) ) * step( abs( vTkN.y ), 0.3 ) ); }
	${rooms ? `if ( tkKind == 0 && tkGlass > 0.85 && vRoom > 0.0 && uFineR > 0.5 && tkDist < 95.0 && vMapUv.y > 0.375 && vMapUv.y < 0.5625 ) {
	  vec2 lp = vec2( fract( vMapUv.x * 8.0 ), 1.0 - ( vMapUv.y - 0.375 ) / 0.1875 ); vec3 b = - tkF.b * 0.1875, t = tkF.t * 0.125, v = normalize( vViewPosition ), n = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) ); n = dot( n, v ) < 0.0 ? - n : n; float vz = max( dot( v, n ), 0.18 ); const vec2 part = vec2( 0.38, 0.5 );
	  vec2 d = - vec2( dot( v, t ) / max( dot( t, t ), 1e-8 ), dot( v, b ) / max( dot( b, b ), 1e-8 ) ) / vz * part; tkRoom = hrRoom( 0.5 + ( lp - 0.5 ) * part, d, vRoom ); tkIn = 1.0 - smoothstep( 60.0, 95.0, tkDist ); tkC.rgb = mix( tkC.rgb, tkRoom * 1.12, tkIn ); }` : ''}
	diffuseColor.rgb *= tkC.rgb;`);
    f = after(f, '#include <roughnessmap_fragment>', rich ? `	if ( tkKind != 1 ) { tkO = textureGrad( tOrm, tkAt, tkX, tkY ).rgb; roughnessFactor = clamp( tkO.g${wet ? ' * 0.8' : ''}, 0.05, 1.0 ); } else roughnessFactor = clamp( roughnessFactor * ( 0.55 + 0.6 * tkS.b ), 0.2, 1.0 );` : '	roughnessFactor = mix( roughnessFactor, 0.10, step( 0.5, tkGlass ) );');
    if (rich) {
      f = after(f, '#include <metalnessmap_fragment>', '	metalnessFactor = tkKind == 1 ? 0.0 : tkKind == 2 ? max( tkO.b, tkGlass * 0.6 ) : tkO.b;');
      f = after(f, '#include <normal_fragment_maps>', `	if ( tkDist < 110.0 ) { float k = 1.0 - smoothstep( 50.0, 110.0, tkDist ); if ( tkKind == 1 ) normal = normalize( normal + ( normalize( tkF.t ) * ( tkS.r - 0.5 ) + normalize( tkF.b ) * ( tkS.g - 0.5 ) ) * 1.5 * k ); else { vec2 q = ( textureGrad( tNor, tkAt, tkX, tkY ).rg * 2.0 - 1.0 ) * k; normal = normalize( normal + normalize( tkF.t ) * q.x + normalize( tkF.b ) * ( tkKind == 2 ? q.y : - q.y ) ); } }`);
    }
    // shops leave their lights on by day
    if (!night) f = after(f, '#include <emissivemap_fragment>', '	if ( vTk.y > 0.2 && vTk.y < 0.35 ) totalEmissiveRadiance += tkC.rgb * tkGlass * 0.5;');
    else f = after(f, '#include <emissivemap_fragment>', `	{ float s = vTk.y, h = tkKind == 2 ? tkHash( tkBay + floor( vTk.z * 997.0 + 0.5 ) ) : fract( floor( s + 0.5 ) * 0.377 + floor( vTk.z * 997.0 + 0.5 ) * 0.073 ); vec3 warm = mix( vec3( 1.0, 0.70, 0.38 ), vec3( 0.80, 0.88, 1.0 ), step( 0.82, fract( h * 13.0 ) ) );
	  if ( abs( vTk.x - 1.0 ) < 0.1 ) totalEmissiveRadiance += diffuseColor.rgb * 0.9; else if ( s > 0.35 && s < 0.45 ) totalEmissiveRadiance += diffuseColor.rgb * vec3( 1.0, 0.86, 0.64 ) * 2.4; else if ( s > 0.2 && s < 0.35 ) totalEmissiveRadiance += diffuseColor.rgb * max( tkGlass, 0.35 ) * vec3( 1.0, 0.90, 0.74 ) * 1.25;
	  else if ( tkKind == 2 ) totalEmissiveRadiance += warm * tkGlass * step( 0.66, h ) * ( 0.12 + 0.30 * fract( h * 37.0 ) + 0.5 * tkC.r );
	  else if ( s > 0.5 ) totalEmissiveRadiance += vLit * tkGlass * mix( warm * ( 0.16 + 1.1 * tkC.rgb ), tkRoom * warm * 2.0, tkIn ); }`);
    if (night) f = after(f, '#include <lights_fragment_end>', '	reflectedLight.indirectDiffuse += material.diffuseColor * lampLight( vHrWorld, vRise );');
    sh.fragmentShader = after(f, '#include <lights_fragment_end>', '	reflectedLight.indirectDiffuse *= 0.06 + 0.94 * vBake; reflectedLight.indirectSpecular *= smoothstep( 0.0, 0.55, vBake );');
  };
  const base = () => { const m = new THREE.MeshStandardMaterial({ map: tk.map, vertexColors: true, roughness: wet ? 0.74 : 0.85, metalness: 0, envMapIntensity: 1 }); if (wet) m.color.setScalar(0.85); return m; };
  const key = `trim-${night ? 1 : 0}${wet ? 'w' : ''}${rich ? 'r' : ''}${X ? 's' : ''}${rooms ? 'i' : ''}`, trim = patch(base(), key, edit), trimFade = patch(base(), `${key}-fade`, (sh) => { edit(sh); fading(sh, uniforms); }); trim.name = 'scenery-trim'; trimFade.name = 'scenery-trim-fade';
  return { trim, trimFade };
}
