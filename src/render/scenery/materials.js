// The two materials every scenery instance shares: one for solid things
// (buildings, rocks, furniture, vehicles) and one for cut-out foliage and fences.
// Shader additions, applied through three.js' own standard material:
//  - the instance colour tints only the parts marked for it (walls, not windows)
//  - a per-instance offset picks the sign, billboard or tree picture
//  - walls get relief from the painted atlas: brick joints and window reveals are
//    pushed in by parallax near the camera, glass is smooth and reflects the sky
//  - lit windows differ from building to building at night, and the light map of
//    the street lamps falls on everything
//  - leaves move with the wind (gusts travel over the land) and let the sun through
import * as THREE from 'three';
import { bake } from '../surface/bake.js';
import { scans } from '../surface/scans.js';
import { scanTable } from './atlasMap.js';
import { sharp, softCut, tick } from '../sharp.js';
import { patch, after, swap, worldPos, FRAME } from '../surface/patch.js';
import { LAMP_PARS, lampUniforms } from '../surface/lampMap.js';

// Heights, slopes and glass read off the painted building atlas.
// RG slope, B height (1 = wall face), A glass (1), bare wall (0.5) or neither (0)
function relief(renderer, map, size, bare) {
  return bake(renderer, `
    uniform sampler2D tMap${bare ? ', tBare' : ''}; vec3 at(vec2 uv){ return textureLod(tMap, uv, 0.0).rgb; }
    float h(vec2 uv){ vec3 c = sqrt(at(uv)); return smoothstep(0.10, 0.62, dot(c, vec3(0.3, 0.55, 0.15))); }
    void main(){ float e = 1.0 / ${size}.0; vec2 cell = floor(vUv * 8.0);
      // stay inside the cell: neighbours are other materials
      vec2 lo = cell / 8.0 + e, hi = (cell + 1.0) / 8.0 - e;
      float c = h(vUv), x = h(clamp(vUv + vec2(e, 0.0), lo, hi)) - h(clamp(vUv - vec2(e, 0.0), lo, hi)), y = h(clamp(vUv + vec2(0.0, e), lo, hi)) - h(clamp(vUv - vec2(0.0, e), lo, hi));
      vec3 p = at(vUv); float lum = dot(p, vec3(0.333)), glass = smoothstep(1.12, 1.5, p.b / max(p.r, 0.004)) * (1.0 - smoothstep(0.16, 0.30, lum));
      if (cell.y < 3.0) { x = y = 0.0; c = 1.0; glass = 0.0; } // printed boards and signs are flat
      ${bare ? 'if (glass < 0.5) glass = 0.5 * step(0.6, textureLod(tBare, vUv, 0.0).r); else glass = 1.0;' : ''}
      outColor = vec4(0.5 - x * 0.5, 0.5 - y * 0.5, c, glass); }`, size, { uniforms: { tMap: { value: map }, ...(bare && { tBare: { value: bare } }) }, name: 'city-relief', wrap: THREE.ClampToEdgeWrapping });
}

const WIND = `
uniform vec4 uWind; // direction x, z, strength, time
// gusts roll over the land; crowns lean with them, single leaves flutter
vec3 windMove( vec3 at, vec3 p, float flex, float tall ) {
  float t = uWind.w, g = sin( dot( at.xz, uWind.xy ) * 0.045 - t * 0.9 ) * 0.5 + sin( dot( at.xz, vec2( - uWind.y, uWind.x ) ) * 0.08 + t * 0.37 ) * 0.25 + 0.55;
  float push = uWind.z * g, ph = t * ( 2.1 + push ) + at.x * 0.31 + at.z * 0.27;
  float lean = push * tall * tall * 0.0011;
  vec2 f = vec2( sin( ph + p.y * 0.9 + p.x * 1.7 ), cos( ph * 1.31 + p.y * 0.7 + p.z * 1.9 ) ) * flex * ( 0.45 + push * 0.9 );
  return vec3( uWind.x * lean + f.x, - lean * 0.18 + sin( ph * 1.7 + p.x * 2.3 + p.z ) * flex * 0.35 * push, uWind.y * lean + f.y );
}`;

const VERT_PARS = `
attribute vec4 aFlag; // w: share of ambient light baked in Blender, 1 where nothing was
attribute vec2 aCell;
varying float vBake, vGloss;
varying float vLit;
varying float vRise;
varying float vRoom;
`;

// Two levels of detail swap by dissolving into each other over a stretch of road:
// aLod = (distance of the change, -1 for the finer model that leaves, +1 for the
// coarser one that comes, 0 = no change going on).
const FADE = '{ float h = fract( 52.9829189 * fract( dot( gl_FragCoord.xy + uTick * 5.588238, vec2( 0.06711056, 0.00583715 ) ) ) ); if ( vLod.y > 0.5 ? h >= vLod.x : vLod.y < - 0.5 && h < vLod.x ) discard; }';
export function fading(sh, uniforms) {
  sh.uniforms.uLodZoom = uniforms.uLodZoom; sh.uniforms.uTick = tick;
  sh.vertexShader = `attribute vec2 aLod; varying vec2 vLod; uniform float uLodZoom;\n${after(sh.vertexShader, '#include <begin_vertex>', '#ifdef USE_INSTANCING\n	vLod = vec2( smoothstep( aLod.x * 0.93, aLod.x * 1.07, distance( cameraPosition, instanceMatrix[ 3 ].xyz ) * uLodZoom ), aLod.y );\n#endif')}`;
  sh.fragmentShader = `varying vec2 vLod;${sh.fragmentShader.includes('uniform float uTick') ? '' : ' uniform float uTick;'}\n${after(sh.fragmentShader, '#include <clipping_planes_fragment>', FADE)}`;
}

export function vertex(sh, { leaf, sway, uniforms }) {
  if (leaf && sway) { sh.uniforms.uWind = uniforms.uWind; }
  let v = VERT_PARS + (leaf && sway ? `${WIND}\n` : '') + sh.vertexShader;
  v = after(v, '#include <uv_vertex>', `
#ifdef USE_MAP
  vMapUv += aCell * aFlag.y;
#endif
#ifdef USE_EMISSIVEMAP
  vEmissiveMapUv += aCell * aFlag.y;
#endif`);
  if (v.includes('#include <color_vertex>')) v = after(v, '#include <color_vertex>', `
#ifdef USE_INSTANCING_COLOR
  vColor.rgb = color * mix( vec3( 1.0 ), instanceColor.rgb, aFlag.x );
#endif`);
  v = after(v, '#include <begin_vertex>', `
  vLit = 1.0; vGloss = max( - aFlag.z, 0.0 ); vRise = 0.0; vRoom = 0.0; vBake = aFlag.w;
#ifdef USE_INSTANCING
  vRise = ( instanceMatrix * vec4( position, 0.0 ) ).y;
  if ( aFlag.z > 0.5 ) vLit = step( 0.52, fract( sin( aFlag.z * 12.9898 + dot( floor( instanceMatrix[ 3 ].xz ), vec2( 0.137, 0.311 ) ) ) * 43758.5453 ) );
${leaf ? '' : '  if ( aFlag.z > 0.5 ) vRoom = 0.02 + 0.96 * fract( sin( aFlag.z * 7.133 + dot( floor( instanceMatrix[ 3 ].xz ), vec2( 0.317, 0.173 ) ) ) * 24634.6345 );'}
${leaf && sway ? '  { vec3 at = instanceMatrix[ 3 ].xyz, m = windMove( at, position, aFlag.z, max( vRise, 0.0 ) ); mat3 r = mat3( instanceMatrix ); transformed += vec3( dot( m, r[ 0 ] ) / dot( r[ 0 ], r[ 0 ] ), dot( m, r[ 1 ] ) / dot( r[ 1 ], r[ 1 ] ), dot( m, r[ 2 ] ) / dot( r[ 2 ], r[ 2 ] ) ); }' : ''}
#endif`);
  sh.vertexShader = v;
}

// The room behind a window: the line of sight goes on into a box as wide and high as the
// bay, and what it meets there is drawn. No geometry, and only glass pays for it.
export const ROOM = `
uniform sampler2D uRooms; uniform float uFineR;
vec3 hrRoom( vec2 p, vec2 d, float id ) { // p: place in the bay 0..1, d: how far it moves per metre of depth
  const float DEEP = 3.4; d = mix( min( d, - 1e-4 ), max( d, 1e-4 ), step( 0.0, d ) ); vec2 to = ( step( 0.0, d ) - p ) / d; float t = min( DEEP, min( to.x, to.y ) ); vec2 h = p + d * t; float dim = 1.0 - 0.62 * t / DEEP;
  float kind = floor( id * 4.0 ), shade = 0.75 + 0.5 * fract( id * 37.0 ); vec3 wall = mix( vec3( 0.52, 0.47, 0.39 ), vec3( 0.36, 0.41, 0.45 ), fract( id * 13.0 ) );
  vec3 c = to.x < to.y ? wall * 0.8 : d.y < 0.0 ? vec3( 0.23, 0.15, 0.09 ) : vec3( 0.66, 0.65, 0.62 );
  if ( t >= DEEP - 1e-3 ) c = textureLod( uRooms, vec2( ( clamp( h.x, 0.01, 0.99 ) + kind ) * 0.25, 1.0 - h.y ), 0.0 ).rgb;
  return c * dim * shade;
}`;

function solidFragment(sh, { night, reliefMap, steps }) {
  const X = reliefMap && scans.level ? scans.tex : null, rooms = X && scans.rooms;
  let f = `varying float vLit;\nvarying float vRise;\n${night ? LAMP_PARS : ''}\n` + sh.fragmentShader;
  if (night) Object.assign(sh.uniforms, lampUniforms);
  if (reliefMap) {
    sh.uniforms.uRelief = { value: reliefMap };
    if (X) Object.assign(sh.uniforms, { uWallA: { value: X.wall_a }, uWallB: { value: X.wall_b }, uWallOf: { value: scanTable() } });
    if (rooms) Object.assign(sh.uniforms, { uRooms: { value: X.rooms_a }, uFineR: scans.fine });
    f = `uniform sampler2D uRelief;\n${X ? 'uniform sampler2DArray uWallA, uWallB; uniform vec2 uWallOf[ 64 ];' : ''}${rooms ? `varying float vRoom;${ROOM}` : ''}\n${FRAME}\n` + f;
    f = swap(f, '#include <map_fragment>', `
	vec2 rlUv = vMapUv, rlX = dFdx( vMapUv ) * ${sharp.grad.toFixed(3)}, rlY = dFdy( vMapUv ) * ${sharp.grad.toFixed(3)}; float rlDist = length( vViewPosition ), rlFade = 1.0 - smoothstep( 32.0, 60.0, rlDist ); HrFrame rlF; ${rooms ? 'vec3 rlRoom = vec3( 0.0 ); float rlIn = 0.0; ' : ''}vec4 rl = vec4( 0.5, 0.5, 1.0, 0.0 );
	if ( rlDist < 260.0 ) {
	  rlF = hrFrame( - vViewPosition, vMapUv );
	  ${steps ? `if ( rlFade > 0.0 ) {
	    // slide the picture along the wall: dark joints and window reveals sit deeper
	    vec3 v = normalize( vViewPosition ), n = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) ); n = dot( n, v ) < 0.0 ? - n : n; float vz = max( dot( v, n ), 0.22 );
	    vec2 per = - vec2( dot( v, rlF.t ) / max( dot( rlF.t, rlF.t ), 1e-8 ), dot( v, rlF.b ) / max( dot( rlF.b, rlF.b ), 1e-8 ) ) / vz * rlFade;
	    vec2 cell = floor( vMapUv * 8.0 ) / 8.0, lo = cell + 0.0022, hi = cell + 0.125 - 0.0022; const float deep = 0.085;
	    ${steps > 1 ? `float layer = deep / float( ${steps} ), at = 0.0; for ( int i = 0; i < ${steps}; i ++ ) { float d = ( 1.0 - textureGrad( uRelief, rlUv, rlX, rlY ).b ) * deep; if ( at >= d ) break; at += layer; rlUv = clamp( vMapUv + per * at, lo, hi ); }`
      : 'rlUv = clamp( vMapUv + per * ( 1.0 - textureGrad( uRelief, rlUv, rlX, rlY ).b ) * deep * 0.6, lo, hi );'}
	  }` : ''}
	  rl = textureGrad( uRelief, rlUv, rlX, rlY );
	}
	diffuseColor *= textureGrad( map, rlUv, rlX, rlY );
	${X ? `float rlGlass = smoothstep( 0.72, 0.95, rl.a ), rlScan = 0.0; vec3 rlS = vec3( 0.5, 0.5, 0.8 );
	if ( rlDist < 170.0 ) {
	  vec2 at = vec2( vMapUv.x, 1.0 - vMapUv.y ) * 8.0; int c = int( at.x ) + 8 * int( at.y ); vec2 of = uWallOf[ clamp( c, 0, 63 ) ];
	  if ( of.x > 0.5 ) {
	    float bare = smoothstep( 0.25, 0.42, rl.a ) * ( 1.0 - smoothstep( 0.58, 0.75, rl.a ) );
	    if ( bare > 0.0 ) { // the scan lies in the cell's own coordinates, so it meets itself at every bay
	      vec3 q = vec3( fract( vec2( rlUv.x, 1.0 - rlUv.y ) * 8.0 ) * of.y, of.x - 1.0 ); vec2 qx = rlX * vec2( 8.0, - 8.0 ) * of.y, qy = rlY * vec2( 8.0, - 8.0 ) * of.y;
	      rlScan = bare * ( 1.0 - smoothstep( 110.0, 170.0, rlDist ) ); diffuseColor.rgb *= mix( vec3( 1.0 ), textureGrad( uWallA, q, qx, qy ).rgb / 0.45, rlScan );
	      if ( rlDist < 70.0 ) { rlS = textureGrad( uWallB, q, qx, qy ).rgb; } }
	  }
	  ${rooms ? `if ( rlGlass > 0.0 && vRoom > 0.0 && uFineR > 0.5 && rlDist < 75.0 ) {
	    vec3 v = normalize( vViewPosition ), n = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) ); n = dot( n, v ) < 0.0 ? - n : n; float vz = max( dot( v, n ), 0.18 );
	    vec2 d = - vec2( dot( v, rlF.t ) / max( dot( rlF.t, rlF.t ), 1e-8 ), dot( v, rlF.b ) / max( dot( rlF.b, rlF.b ), 1e-8 ) ) / vz * 8.0;
	    rlRoom = hrRoom( fract( vMapUv * 8.0 ), d, vRoom ); rlIn = rlGlass * ( 1.0 - smoothstep( 50.0, 75.0, rlDist ) ); diffuseColor.rgb = mix( diffuseColor.rgb, rlRoom * 0.95, rlIn );
	  }` : ''}
	}` : ''}`);
    f = after(f, '#include <roughnessmap_fragment>', X ? '	roughnessFactor = mix( mix( roughnessFactor, clamp( roughnessFactor * ( 0.55 + 0.6 * rlS.b ), 0.2, 1.0 ), rlScan ), 0.07, rlGlass );' : '	roughnessFactor = mix( roughnessFactor, 0.07, rl.a );');
    f = after(f, '#include <normal_fragment_maps>', '	if ( rlDist < 260.0 ) normal = normalize( normal + ( normalize( rlF.t ) * ( rl.r - 0.5 ) + normalize( rlF.b ) * ( rl.g - 0.5 ) ) * 1.7 * ( 1.0 - smoothstep( 60.0, 260.0, rlDist ) ) * ( 1.0 - 0.8 * ' + (X ? 'rlGlass' : 'rl.a') + ' ) );' + (X ? '\n	if ( rlScan > 0.0 && rlDist < 70.0 ) normal = normalize( normal + ( normalize( rlF.t ) * ( rlS.r - 0.5 ) + normalize( rlF.b ) * ( rlS.g - 0.5 ) ) * 1.5 * rlScan * ( 1.0 - smoothstep( 35.0, 70.0, rlDist ) ) );' : ''));
  }
  f = swap(f, '#include <emissivemap_fragment>', `
#ifdef USE_EMISSIVEMAP
	totalEmissiveRadiance *= texture2D( emissiveMap, ${reliefMap ? 'rlUv' : 'vEmissiveMapUv'} ).rgb;
#endif
${rooms ? '	totalEmissiveRadiance *= mix( vec3( 1.0 ), rlRoom * 2.6, rlIn );\n' : ''}	totalEmissiveRadiance *= vLit;`);
  if (night) f = after(f, '#include <lights_fragment_end>', '	reflectedLight.indirectDiffuse += material.diffuseColor * lampLight( vHrWorld, vRise );');
  f = after(f, '#include <lights_fragment_end>', '	reflectedLight.indirectDiffuse *= 0.06 + 0.94 * vBake; reflectedLight.indirectSpecular *= smoothstep( 0.0, 0.55, vBake );');
  f = after(f, '#include <roughnessmap_fragment>', '	if ( vGloss > 0.5 ) roughnessFactor = vGloss > 1.5 ? 0.08 : 0.24;'); // car windows and paint
  sh.fragmentShader = `varying float vBake; varying float vGloss;\n${f}`;
}

function leafFragment(sh, { night, uniforms }) {
  let f = `varying float vLit;\nvarying float vRise;\nuniform vec2 uLeaf;\n${night ? LAMP_PARS : ''}\n` + sh.fragmentShader;
  sh.uniforms.uLeaf = uniforms.uLeaf; if (night) Object.assign(sh.uniforms, lampUniforms);
  // cards are lit by the crown's normals whichever side faces the camera
  f = swap(f, '#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', ''));
  f = softCut(sh, f, 0.5);
  // Sunlight that enters the far side of a leaf leaves it on the near side, warmer
  // and greener. It uses the shadowed sun, so leaves deep in the crown stay dark.
  const chunk = THREE.ShaderChunk.lights_fragment_begin, call = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
  const at = chunk.indexOf(call, chunk.indexOf('getSunLightInfo( sunLight, directLight )'));
  f = swap(f, '#include <lights_fragment_begin>', chunk.slice(0, at + call.length) + `
		{ float through = clamp( - dot( geometryNormal, directLight.direction ) * 0.65 + 0.35, 0.0, 1.0 ), toward = pow( clamp( - dot( geometryViewDir, directLight.direction ), 0.0, 1.0 ), 5.0 );
		  vec3 thin = min( material.diffuseColor, vec3( 0.16 ) ) * vec3( 1.12, 1.2, 0.5 ) * uLeaf.x;
		  reflectedLight.directDiffuse += directLight.color * thin * ( through * 0.20 + toward * 0.34 ) * ( 0.55 + 0.45 * vColor.g ); }` + chunk.slice(at + call.length));
  // thousands of small blades scatter a highlight that one flat card would throw at the camera
  f = after(f, '#include <lights_fragment_end>', `	reflectedLight.directSpecular *= 0.12; reflectedLight.indirectSpecular *= 0.35;${night ? '\n	reflectedLight.indirectDiffuse += material.diffuseColor * lampLight( vHrWorld, vRise );' : ''}`);
  sh.fragmentShader = f;
}

// Buildings of the Blender kit (Free Roam): photographs, in which alpha marks the glass.
// They are small photographs, so near the camera the grain of a scanned wall is laid over
// them; at night the rooms behind some of them are lit.
function kitFragment(sh, { night, detail }) {
  const X = detail && scans.level ? scans.tex : null; if (X) sh.uniforms.uWallA = { value: X.wall_a }; if (night) Object.assign(sh.uniforms, lampUniforms);
  sh.vertexShader = `varying vec4 vKit; varying vec3 vKitN;\n${after(sh.vertexShader, '#include <begin_vertex>', 'vKit = vec4( position, 0.0 ); vKitN = normal;\n#ifdef USE_INSTANCING\n	vKit.w = fract( sin( dot( floor( instanceMatrix[ 3 ].xz ), vec2( 0.137, 0.311 ) ) ) * 43758.5453 );\n#endif')}`;
  let f = `varying float vBake; varying float vRise; varying vec4 vKit; varying vec3 vKitN;\n${X ? 'uniform sampler2DArray uWallA;' : ''}\n${night ? LAMP_PARS : ''}\n${sh.fragmentShader}`;
  f = after(f, '#include <map_fragment>', `	float ktGlass = smoothstep( 0.35, 0.75, sampledDiffuseColor.a ), ktAlong = abs( vKitN.x ) > abs( vKitN.z ) ? vKit.z : vKit.x;
	${X ? `{ float d = length( vViewPosition ), k = ( 1.0 - smoothstep( 26.0, 60.0, d ) ) * ( 1.0 - ktGlass ); vec2 q = abs( vKitN.y ) > 0.7 ? vKit.xz : vec2( ktAlong, vKit.y ); vec3 g = texture( uWallA, vec3( q / 2.3, 0.0 ) ).rgb; if ( k > 0.0 ) diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( dot( g, vec3( 0.333 ) ) ) / 0.45, k * 0.9 ); }` : ''}`);
  f = after(f, '#include <roughnessmap_fragment>', '	roughnessFactor = mix( roughnessFactor, 0.55, ktGlass ); // no mirror: the outline of a pane in so small a photo is only a guess');
  if (night) f = after(f, '#include <emissivemap_fragment>', `	{ vec2 room = floor( vec2( ktAlong / 2.7 + 40.0, vKit.y / 3.1 ) ); float h = fract( sin( dot( room, vec2( 12.9898, 78.233 ) ) + vKit.w * 91.7 + ( abs( vKitN.x ) > 0.5 ? 3.1 : 0.0 ) ) * 43758.5453 );
	  totalEmissiveRadiance += ktGlass * step( 0.58, h ) * mix( vec3( 1.0, 0.70, 0.38 ), vec3( 0.80, 0.88, 1.0 ), step( 0.93, h ) ) * ( 0.25 + 0.75 * fract( h * 17.0 ) ) * 0.8; }`);
  if (night) f = after(f, '#include <lights_fragment_end>', '	reflectedLight.indirectDiffuse += material.diffuseColor * lampLight( vHrWorld, vRise );');
  sh.fragmentShader = after(f, '#include <lights_fragment_end>', '	reflectedLight.indirectDiffuse *= 0.06 + 0.94 * vBake; reflectedLight.indirectSpecular *= smoothstep( 0.0, 0.55, vBake );');
}

export function sceneryMaterials({ renderer, city, foliage, night, wet, sway, steps = 1, wind = 0.5, kit = null }) {
  const uniforms = { uWind: { value: new THREE.Vector4(0.83, 0.56, wind, 0) }, uLeaf: { value: new THREE.Vector2(night ? 0 : 1, 0) }, uLodZoom: { value: 1 } };
  const reliefMap = steps > 0 ? relief(renderer, city.map, city.map.image.width, city.bare) : null;
  const solidBase = () => new THREE.MeshStandardMaterial({
    map: city.map, vertexColors: true, roughness: wet ? 0.74 : 0.82, metalness: 0, envMapIntensity: 1,
    emissive: night && city.glow ? 0xffffff : 0x000000, emissiveMap: night ? city.glow : null, emissiveIntensity: night ? 1.15 : 1,
  });
  const solidKey = `${scans.level ? `scan${scans.rooms ? 'r' : ''}-` : ''}solid-${night ? 1 : 0}-${reliefMap ? steps : 'n'}`, solidEdit = (sh) => { vertex(sh, {}); if (night) worldPos(sh); solidFragment(sh, { night, reliefMap, steps }); };
  // the dissolving twin is used only while something changes its level of detail:
  // discarding pixels costs the GPU its early depth test
  const solid = patch(solidBase(), solidKey, solidEdit), solidFade = patch(solidBase(), `${solidKey}-fade`, (sh) => { solidEdit(sh); fading(sh, uniforms); });
  // a crown the camera drives through thins out instead of filling the picture
  const clearView = (sh) => { const at = '#include <opaque_fragment>'; if (!sh.fragmentShader.includes(at)) throw new Error('no place for the near fade'); sh.uniforms.uTick = tick; if (!sh.fragmentShader.includes('uniform float uTick')) sh.fragmentShader = `uniform float uTick;\n${sh.fragmentShader}`; sh.fragmentShader = sh.fragmentShader.replace(at, `{ float hrNear = length( vViewPosition ); if ( hrNear < 5.5 && ( hrNear - 2.2 ) / 3.3 < fract( 52.9829189 * fract( dot( gl_FragCoord.xy + uTick * 5.588238, vec2( 0.06711056, 0.00583715 ) ) ) ) ) discard; }\n${at}`); };
  const leafy = patch(new THREE.MeshStandardMaterial({
    map: foliage, vertexColors: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.86, metalness: 0, envMapIntensity: 0.9,
  }), `leaf-${sway ? 1 : 0}-${night ? 1 : 0}`, (sh) => { vertex(sh, { leaf: true, sway, uniforms }); if (night) worldPos(sh); leafFragment(sh, { night, uniforms }); fading(sh, uniforms); clearView(sh); });
  leafy.shadowSide = THREE.DoubleSide;
  // shadows move with the leaves that cast them
  const leafyDepth = patch(new THREE.MeshDepthMaterial({ map: foliage, alphaTest: 0.5, side: THREE.DoubleSide }), `leaf-depth-${sway ? 1 : 0}`, (sh) => { vertex(sh, { leaf: true, sway, uniforms }); });
  const kitBase = () => new THREE.MeshStandardMaterial({ map: kit, vertexColors: true, roughness: wet ? 0.74 : 0.86, metalness: 0, envMapIntensity: 1 }), kitEdit = (sh) => { vertex(sh, {}); if (night) worldPos(sh); kitFragment(sh, { night, detail: steps > 0 }); }, kitKey = `kit-${night ? 1 : 0}${steps > 0 && scans.level ? 'd' : ''}`;
  const kitMat = kit ? patch(kitBase(), kitKey, kitEdit) : null, kitFade = kit ? patch(kitBase(), `${kitKey}-fade`, (sh) => { kitEdit(sh); fading(sh, uniforms); }) : null; if (kit) { kitMat.name = 'scenery-kit'; kitFade.name = 'scenery-kit-fade'; }
  // rain soaks in: wet walls and leaves are a little darker than dry ones
  if (wet) for (const m of [solid, solidFade, leafy, kitMat, kitFade]) if (m) m.color.setScalar(0.85);
  solid.name = 'scenery-solid'; solidFade.name = 'scenery-solid-fade'; leafy.name = 'scenery-foliage';
  return { solid, solidFade, leafy, leafyDepth, uniforms, kit: kitMat, kitFade, dispose() { kitMat?.dispose(); kitFade?.dispose(); solid.dispose(); solidFade.dispose(); leafy.dispose(); leafyDepth.dispose(); reliefMap?.userData.target.dispose(); } };
}
