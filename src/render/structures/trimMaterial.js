// The material of everything cut from the trim sheet. Tunnel modules use it with the
// bend: two frames per instance (start and end of the module on the road), so straight
// geometry follows curves and climbs without gaps.
import * as THREE from 'three';
import { patch, after, before, swap } from '../surface/patch.js';
import { REFERENCE, trimRow } from './kit.js';

const BEND_PARS = `
attribute vec4 aFrom; attribute vec4 aTo; attribute vec2 aSky; uniform float uHalf; varying vec2 vSky; varying vec4 vGlow;
mat3 hrTurn; vec3 hrAt;
void hrBend( vec3 p ) {
  float t = p.z / 4.0, turn = aTo.w - aFrom.w; turn -= 6.2831853 * floor( turn / 6.2831853 + 0.5 ); float a = aFrom.w + turn * t, c = cos( a ), s = sin( a );
  // the part over the road stretches to the width of this circuit
  float x = abs( p.x ) > ${REFERENCE.toFixed(3)} ? sign( p.x ) * ( abs( p.x ) + uHalf - ${REFERENCE.toFixed(3)} ) : p.x * uHalf / ${REFERENCE.toFixed(3)};
  hrTurn = mat3( c, 0.0, - s, 0.0, 1.0, 0.0, s, 0.0, c ); hrAt = mix( aFrom.xyz, aTo.xyz, t ) + vec3( c, 0.0, - s ) * x + vec3( 0.0, p.y, 0.0 );
}`;

function bend(sh, uniforms, depth) {
  Object.assign(sh.uniforms, uniforms);
  let v = `${BEND_PARS}\n${sh.vertexShader}`;
  if (depth) { v = swap(v, '#include <begin_vertex>', 'hrBend( position ); vec3 transformed = hrAt; vSky = aSky; vGlow = vec4( 0.0 );'); sh.vertexShader = v; return; }
  v = swap(v, '#include <beginnormal_vertex>', 'hrBend( position ); vec3 objectNormal = hrTurn * vec3( normal );');
  v = swap(v, '#include <begin_vertex>', 'vec3 transformed = hrAt; vSky = vec2( mix( aSky.x, aSky.y, clamp( position.z / 4.0, 0.0, 1.0 ) ), position.z ); vGlow = color;');
  sh.vertexShader = v;
}

// kit: from worldKit(); half: road half width; gain: brightness of the lamps
export function tunnelMaterial(kit, { half, gain, night, wet, noSun }) {
  const uniforms = { uHalf: { value: half }, tLight: { value: kit.light }, uLamp: { value: new THREE.Vector3(gain * kit.peak, gain, night ? 1 : 0) } };
  const m = patch(new THREE.MeshStandardMaterial({ map: kit.map, normalMap: kit.normalMap, roughnessMap: kit.ormMap, metalnessMap: kit.ormMap, aoMap: kit.ormMap, metalness: 1, roughness: wet ? 0.8 : 1, normalScale: new THREE.Vector2(1.2, 1.2) }), `tunnel${noSun ? 's' : ''}`, (sh) => {
    bend(sh, uniforms, false);
    sh.vertexShader = `attribute vec4 color; attribute vec2 uv1; varying vec2 vLm;\n${after(sh.vertexShader, '#include <uv_vertex>', 'vLm = uv1;')}`;
    let f = `varying vec2 vSky; varying vec4 vGlow; varying vec2 vLm; uniform sampler2D tLight; uniform vec3 uLamp;\n${sh.fragmentShader}`;
    f = after(f, '#include <emissivemap_fragment>', '	totalEmissiveRadiance += vGlow.rgb * vGlow.rgb * uLamp.y * 34.0;');
    // baked: what the lamps give this spot. Daylight fades with the way in from the portal
    f = before(f, '#include <aomap_fragment>', `
	float hrIn = vGlow.a, hrSky = mix( 1.5, vSky.x, hrIn ); // outside: light thrown back by the road in front
	 vec3 hrL = texture2D( tLight, vLm ).rgb; hrL *= hrL;
	reflectedLight.indirectDiffuse = reflectedLight.indirectDiffuse * hrSky + material.diffuseColor * hrL * uLamp.x * hrIn; reflectedLight.indirectSpecular *= mix( 1.0, max( vSky.x, 0.02 ), hrIn );
	reflectedLight.indirectSpecular += hrL * uLamp.x * hrIn * ( 1.0 - material.roughness ) * 0.35;
	${noSun ? 'reflectedLight.directDiffuse *= hrSky; reflectedLight.directSpecular *= hrSky;' : ''}`);
    // distance haze is lit by the sky as well
    f = swap(f, '#include <fog_fragment>', '#ifdef USE_FOG\n	{ float g = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth ); gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor * mix( 1.0, 0.06 + 0.94 * vSky.x, vGlow.a ), g ); }\n#endif');
    sh.fragmentShader = f;
  });
  m.name = 'tunnel';
  const depth = patch(new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }), 'tunnel-depth', (sh) => bend(sh, uniforms, true));
  return { m, depth, uniforms };
}

// plain walls, kerbs and barriers with sheet coordinates in their uv
export function trimMaterial(kit, params = {}) {
  const m = new THREE.MeshStandardMaterial({ map: kit.map, normalMap: kit.normalMap, roughnessMap: kit.ormMap, metalnessMap: kit.ormMap, aoMap: kit.ormMap, metalness: 1, roughness: 1, ...params });
  m.name = 'trim'; return m;
}

// Bands of the trim sheet along the circuit. bands: [offset a, height a, offset b,
// height b, row], offsets outwards from the barrier face, listed from the road side
// over the top to the back.
export function trimBands(track, i0, count, side, face, bands) {
  const pos = [], nor = [], uv = [], idx = [], ds = track.ds;
  for (const [oa, ya, ob, yb, name] of bands) {
    const [v0, v1] = trimRow(name), l = Math.hypot(ob - oa, yb - ya) || 1, nl = -(yb - ya) / l, ny = (ob - oa) / l, k0 = pos.length / 3;
    for (let r = 0; r <= count; r++) {
      const i = track.wrap(i0 + r), f = face(i), u = (i0 + r) * ds / 4, X = track.nx[i] * side, Z = track.nz[i] * side;
      for (const [o, y, v] of [[oa, ya, v0], [ob, yb, v1]]) { const lat = f + side * o; pos.push(track.px[i] + track.nx[i] * lat, track.py[i] + y, track.pz[i] + track.nz[i] * lat); nor.push(X * nl, ny, Z * nl); uv.push(u, v); }
      if (r) { const a = k0 + r * 2 - 2, b = a + 1, c = a + 2, d = a + 3; if (side > 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
