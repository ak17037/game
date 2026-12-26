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
import { sharp, softCut, tick } from '../sharp.js';
import { patch, after, swap, worldPos, FRAME } from '../surface/patch.js';
import { LAMP_PARS, lampUniforms } from '../surface/lampMap.js';

// Heights, slopes and glass read off the painted building atlas.
// RG slope, B height (1 = wall face), A glass
function relief(renderer, map, size) {
  return bake(renderer, `
    uniform sampler2D tMap; vec3 at(vec2 uv){ return textureLod(tMap, uv, 0.0).rgb; }
    float h(vec2 uv){ vec3 c = sqrt(at(uv)); return smoothstep(0.10, 0.62, dot(c, vec3(0.3, 0.55, 0.15))); }
    void main(){ float e = 1.0 / ${size}.0; vec2 cell = floor(vUv * 8.0);
      // stay inside the cell: neighbours are other materials
      vec2 lo = cell / 8.0 + e, hi = (cell + 1.0) / 8.0 - e;
      float c = h(vUv), x = h(clamp(vUv + vec2(e, 0.0), lo, hi)) - h(clamp(vUv - vec2(e, 0.0), lo, hi)), y = h(clamp(vUv + vec2(0.0, e), lo, hi)) - h(clamp(vUv - vec2(0.0, e), lo, hi));
      vec3 p = at(vUv); float lum = dot(p, vec3(0.333)), glass = smoothstep(1.12, 1.5, p.b / max(p.r, 0.004)) * (1.0 - smoothstep(0.16, 0.30, lum));
      if (cell.y < 3.0) { x = y = 0.0; c = 1.0; glass = 0.0; } // printed boards and signs are flat
      outColor = vec4(0.5 - x * 0.5, 0.5 - y * 0.5, c, glass); }`, size, { uniforms: { tMap: { value: map } }, name: 'city-relief', wrap: THREE.ClampToEdgeWrapping });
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
varying float vBake;
varying float vLit;
varying float vRise;
`;

// Two levels of detail swap by dissolving into each other over a stretch of road:
// aLod = (distance of the change, -1 for the finer model that leaves, +1 for the
// coarser one that comes, 0 = no change going on).
const FADE = '{ float h = fract( 52.9829189 * fract( dot( gl_FragCoord.xy + uTick * 5.588238, vec2( 0.06711056, 0.00583715 ) ) ) ); if ( vLod.y > 0.5 ? h >= vLod.x : vLod.y < - 0.5 && h < vLod.x ) discard; }';
function fading(sh, uniforms) {
  sh.uniforms.uLodZoom = uniforms.uLodZoom; sh.uniforms.uTick = tick;
  sh.vertexShader = `attribute vec2 aLod; varying vec2 vLod; uniform float uLodZoom;\n${after(sh.vertexShader, '#include <begin_vertex>', '#ifdef USE_INSTANCING\n	vLod = vec2( smoothstep( aLod.x * 0.93, aLod.x * 1.07, distance( cameraPosition, instanceMatrix[ 3 ].xyz ) * uLodZoom ), aLod.y );\n#endif')}`;
  sh.fragmentShader = `varying vec2 vLod;${sh.fragmentShader.includes('uniform float uTick') ? '' : ' uniform float uTick;'}\n${after(sh.fragmentShader, '#include <clipping_planes_fragment>', FADE)}`;
}

function vertex(sh, { leaf, sway, uniforms }) {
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
  vLit = 1.0; vRise = 0.0; vBake = aFlag.w;
#ifdef USE_INSTANCING
  vRise = ( instanceMatrix * vec4( position, 0.0 ) ).y;
  if ( aFlag.z > 0.5 ) vLit = step( 0.52, fract( sin( aFlag.z * 12.9898 + dot( floor( instanceMatrix[ 3 ].xz ), vec2( 0.137, 0.311 ) ) ) * 43758.5453 ) );
${leaf && sway ? '  { vec3 at = instanceMatrix[ 3 ].xyz, m = windMove( at, position, aFlag.z, max( vRise, 0.0 ) ); mat3 r = mat3( instanceMatrix ); transformed += vec3( dot( m, r[ 0 ] ) / dot( r[ 0 ], r[ 0 ] ), dot( m, r[ 1 ] ) / dot( r[ 1 ], r[ 1 ] ), dot( m, r[ 2 ] ) / dot( r[ 2 ], r[ 2 ] ) ); }' : ''}
#endif`);
  sh.vertexShader = v;
}

function solidFragment(sh, { night, reliefMap, steps }) {
  let f = `varying float vLit;\nvarying float vRise;\n${night ? LAMP_PARS : ''}\n` + sh.fragmentShader;
  if (night) Object.assign(sh.uniforms, lampUniforms);
  if (reliefMap) {
    sh.uniforms.uRelief = { value: reliefMap };
    f = `uniform sampler2D uRelief;\n${FRAME}\n` + f;
    f = swap(f, '#include <map_fragment>', `
	vec2 rlUv = vMapUv, rlX = dFdx( vMapUv ) * ${sharp.grad.toFixed(3)}, rlY = dFdy( vMapUv ) * ${sharp.grad.toFixed(3)}; float rlDist = length( vViewPosition ), rlFade = 1.0 - smoothstep( 32.0, 60.0, rlDist ); HrFrame rlF; vec4 rl = vec4( 0.5, 0.5, 1.0, 0.0 );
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
	diffuseColor *= textureGrad( map, rlUv, rlX, rlY );`);
    f = after(f, '#include <roughnessmap_fragment>', '	roughnessFactor = mix( roughnessFactor, 0.07, rl.a );');
    f = after(f, '#include <normal_fragment_maps>', '	if ( rlDist < 260.0 ) normal = normalize( normal + ( normalize( rlF.t ) * ( rl.r - 0.5 ) + normalize( rlF.b ) * ( rl.g - 0.5 ) ) * 1.7 * ( 1.0 - smoothstep( 60.0, 260.0, rlDist ) ) * ( 1.0 - 0.8 * rl.a ) );');
  }
  f = swap(f, '#include <emissivemap_fragment>', `
#ifdef USE_EMISSIVEMAP
	totalEmissiveRadiance *= texture2D( emissiveMap, ${reliefMap ? 'rlUv' : 'vEmissiveMapUv'} ).rgb;
#endif
	totalEmissiveRadiance *= vLit;`);
  if (night) f = after(f, '#include <lights_fragment_end>', '	reflectedLight.indirectDiffuse += material.diffuseColor * lampLight( vHrWorld, vRise );');
  f = after(f, '#include <lights_fragment_end>', '	reflectedLight.indirectDiffuse *= 0.06 + 0.94 * vBake; reflectedLight.indirectSpecular *= smoothstep( 0.0, 0.55, vBake );');
  sh.fragmentShader = `varying float vBake;\n${f}`;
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

export function sceneryMaterials({ renderer, city, foliage, night, wet, sway, steps = 1, wind = 0.5 }) {
  const uniforms = { uWind: { value: new THREE.Vector4(0.83, 0.56, wind, 0) }, uLeaf: { value: new THREE.Vector2(night ? 0 : 1, 0) }, uLodZoom: { value: 1 } };
  const reliefMap = steps > 0 ? relief(renderer, city.map, city.map.image.width) : null;
  const solidBase = () => new THREE.MeshStandardMaterial({
    map: city.map, vertexColors: true, roughness: wet ? 0.74 : 0.82, metalness: 0, envMapIntensity: 1,
    emissive: night && city.glow ? 0xffffff : 0x000000, emissiveMap: night ? city.glow : null, emissiveIntensity: night ? 1.15 : 1,
  });
  const solidKey = `solid-${night ? 1 : 0}-${reliefMap ? steps : 'n'}`, solidEdit = (sh) => { vertex(sh, {}); if (night) worldPos(sh); solidFragment(sh, { night, reliefMap, steps }); };
  // the dissolving twin is used only while something changes its level of detail:
  // discarding pixels costs the GPU its early depth test
  const solid = patch(solidBase(), solidKey, solidEdit), solidFade = patch(solidBase(), `${solidKey}-fade`, (sh) => { solidEdit(sh); fading(sh, uniforms); });
  const leafy = patch(new THREE.MeshStandardMaterial({
    map: foliage, vertexColors: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.86, metalness: 0, envMapIntensity: 0.9,
  }), `leaf-${sway ? 1 : 0}-${night ? 1 : 0}`, (sh) => { vertex(sh, { leaf: true, sway, uniforms }); if (night) worldPos(sh); leafFragment(sh, { night, uniforms }); fading(sh, uniforms); });
  leafy.shadowSide = THREE.DoubleSide;
  // shadows move with the leaves that cast them
  const leafyDepth = patch(new THREE.MeshDepthMaterial({ map: foliage, alphaTest: 0.5, side: THREE.DoubleSide }), `leaf-depth-${sway ? 1 : 0}`, (sh) => { vertex(sh, { leaf: true, sway, uniforms }); });
  // rain soaks in: wet walls and leaves are a little darker than dry ones
  if (wet) for (const m of [solid, solidFade, leafy]) m.color.setScalar(0.85);
  solid.name = 'scenery-solid'; solidFade.name = 'scenery-solid-fade'; leafy.name = 'scenery-foliage';
  return { solid, solidFade, leafy, leafyDepth, uniforms, dispose() { solid.dispose(); solidFade.dispose(); leafy.dispose(); leafyDepth.dispose(); reliefMap?.userData.target.dispose(); } };
}
