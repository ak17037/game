// Light inside tunnels for everything that is not a tunnel wall: road, cars, kerbs,
// skid-free things in general. A map of the circuit seen from above says for every
// point how much sky reaches it, up to which height it is indoors, and how much light
// the tunnel lamps give there. Any material can look itself up in it.
import * as THREE from 'three';
import { patch, after, worldPos } from '../surface/patch.js';

const PX = 2048;
export const indoorUniforms = {
  uIndoorMap: { value: null }, uIndoorRect: { value: new THREE.Vector4() }, // x0, z0, 1/size
  uIndoorY: { value: new THREE.Vector2(0, 1) }, uIndoorWarm: { value: new THREE.Color() }, uIndoorCool: { value: new THREE.Color() },
};
export const indoorOn = () => !!indoorUniforms.uIndoorMap.value;

// x: sky 0..1, yzw: lamp light
export const INDOOR_PARS = `
uniform sampler2D uIndoorMap; uniform vec4 uIndoorRect; uniform vec2 uIndoorY; uniform vec3 uIndoorWarm, uIndoorCool;
vec4 indoor( vec3 w ) { vec4 m = texture2D( uIndoorMap, ( w.xz - uIndoorRect.xy ) * uIndoorRect.z ); float k = 1.0 - smoothstep( - 0.5, 0.3, w.y - ( uIndoorY.x + m.g * uIndoorY.y ) ); k *= step( 0.004, m.g );
  return vec4( mix( 1.0, m.r, k ), mix( uIndoorCool, uIndoorWarm, m.a ) * m.b * k ); }`;

// lamps: per tunnel { warm: 0..1, strength, spacing: [offsets along], xs: [lateral positions] }
export function buildIndoorMap(track, lampsOf) {
  indoorUniforms.uIndoorMap.value?.dispose(); indoorUniforms.uIndoorMap.value = null;
  if (!track.tunnels.length) return null;
  const b = track.bounds, size = b.size + 60, x0 = b.cx - size / 2, z0 = b.cz - size / 2, data = new Uint8Array(PX * PX * 4), k = PX / size, q = {};
  let lo = 1e9, hi = -1e9; for (let i = 0; i < track.N; i++) { lo = Math.min(lo, track.py[i]); hi = Math.max(hi, track.py[i]); } lo -= 2; const range = hi + 9 - lo;
  for (const t of track.tunnels) {
    const lamp = lampsOf(t), W = t.wall + 1.0, step = 0.38;
    for (let s = t.from - 0.4; s <= t.to + 0.4; s += step) {
      const f = track.wrapS(s) / track.ds, i = Math.floor(f) % track.N, j = (i + 1) % track.N, sky = track.sky[i] + (track.sky[j] - track.sky[i]) * (f - Math.floor(f)), deep = s - t.from;
      for (let l = -W; l <= W; l += step) {
        track.pointAt(s, l, q); const u = Math.floor((q.x - x0) * k), v = Math.floor((q.z - z0) * k); if (u < 0 || v < 0 || u >= PX || v >= PX) continue;
        let e = lamp.base; for (const m of [Math.floor((deep - lamp.first) / lamp.every), Math.ceil((deep - lamp.first) / lamp.every)]) { const dz = deep - (lamp.first + m * lamp.every); for (const x of lamp.xs) { const d2 = (dz * dz + (l - x) ** 2) / (lamp.h * lamp.h); e += lamp.pool / (1 + d2) ** 2; } }
        const o = (v * PX + u) * 4; data[o] = Math.round(sky * 255); data[o + 1] = Math.max(2, Math.round((q.y + track.ceiling(i, 0) + 0.5 - lo) / range * 255)); data[o + 2] = Math.min(255, Math.round(e * 255)); data[o + 3] = Math.round(lamp.warm * 255);
      }
    }
  }
  const tex = new THREE.DataTexture(data, PX, PX, THREE.RGBAFormat); tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true; tex.name = 'indoor';
  indoorUniforms.uIndoorMap.value = tex; indoorUniforms.uIndoorRect.value.set(x0, z0, 1 / size, 0); indoorUniforms.uIndoorY.value.set(lo, range);
  return tex;
}

// the same look-up on the processor, for one point: x sky, yzw lamp light
const mix = (a, b, t) => a + (b - a) * t;
export function indoorAt(x, y, z, out) {
  const tex = indoorUniforms.uIndoorMap.value; if (!tex) return out.set(1, 0, 0, 0);
  const R = indoorUniforms.uIndoorRect.value, Y = indoorUniforms.uIndoorY.value, d = tex.image.data, u = (x - R.x) * R.z * PX - 0.5, v = (z - R.y) * R.z * PX - 0.5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j; if (i < 0 || j < 0 || i >= PX - 1 || j >= PX - 1) return out.set(1, 0, 0, 0);
  const at = (c) => { const o = (j * PX + i) * 4 + c, p = o + PX * 4; return mix(mix(d[o], d[o + 4], a), mix(d[p], d[p + 4], a), b) / 255; }, g = at(1); if (g < 0.004 || y > Y.x + g * Y.y) return out.set(1, 0, 0, 0);
  const l = at(2), w = at(3), C = indoorUniforms.uIndoorCool.value, W = indoorUniforms.uIndoorWarm.value; return out.set(at(0), mix(C.r, W.r, w) * l, mix(C.g, W.g, w) * l, mix(C.b, W.b, w) * l);
}

// probe: the material mirrors the live reflection probe, which has seen the tunnel
// itself. noSun: there are no sun shadows to keep the sun out (Low). own: a small
// moving thing brings one value for all of itself (indoorAt) instead of a look-up per pixel;
// 'instance': each instance brings its own in the attribute aLight.
export function indoorLit(mat, { probe = false, noSun = false, own = null } = {}) {
  if (!indoorOn() || mat.userData.indoor || !mat.isMeshStandardMaterial) return mat;
  mat.userData.indoor = true;
  return patch(mat, `indoor${probe ? 'p' : ''}${noSun ? 's' : ''}${own === 'instance' ? 'i' : own ? 'o' : ''}`, (sh) => {
    if (own === 'instance') sh.vertexShader = 'attribute vec4 aLight; varying vec4 uInLight;\n' + after(sh.vertexShader, '#include <begin_vertex>', 'uInLight = aLight;');
    else if (own) sh.uniforms.uInLight = own; else { Object.assign(sh.uniforms, indoorUniforms); worldPos(sh); }
    let f = own ? `${own === 'instance' ? 'varying' : 'uniform'} vec4 uInLight;\n${sh.fragmentShader}` : sh.fragmentShader.includes('vec4 indoor(') ? sh.fragmentShader : `${INDOOR_PARS}\n${sh.fragmentShader}`;
    f = after(f, '#include <lights_fragment_end>', `
	vec4 inD = ${own ? 'uInLight' : 'indoor( vHrWorld )'}; reflectedLight.indirectDiffuse = reflectedLight.indirectDiffuse * inD.x + material.diffuseColor * inD.yzw${probe ? ' * 0.55' : ''};
	${probe ? '' : 'reflectedLight.indirectSpecular *= inD.x;'} ${noSun ? 'reflectedLight.directDiffuse *= inD.x; reflectedLight.directSpecular *= inD.x;' : ''}`);
    sh.fragmentShader = f;
  });
}
