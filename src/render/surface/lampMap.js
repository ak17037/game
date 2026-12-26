// Street lighting without hundreds of real lights: the glow of every lamp, shop
// front and sign is drawn once into a map of the area, seen from above. Any
// material can then look up how much lamp light falls on it. Only the few lamps
// nearest to the camera are also real lights (env.placeLamps), for highlights.
import * as THREE from 'three';
import { patch, after, worldPos } from './patch.js';

export const lampUniforms = { uLampMap: { value: null }, uLampRect: { value: new THREE.Vector4(0, 0, 0, 1) } }; // x0, z0, 1/size, strength

// lamps: [{ x, z, r (reach, m), c: [r, g, b] }]
export function buildLampMap(renderer, lamps, { cx, cz, size }, px = 1024) {
  const rt = new THREE.WebGLRenderTarget(px, px, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, generateMipmaps: false });
  const n = Math.max(1, lamps.length), geo = new THREE.PlaneGeometry(2, 2), at = new Float32Array(n * 4), col = new Float32Array(n * 3);
  lamps.forEach((l, i) => { at.set([l.x, l.z, l.r, 0], i * 4); col.set(l.c, i * 3); });
  geo.setAttribute('aAt', new THREE.InstancedBufferAttribute(at, 4)); geo.setAttribute('aCol', new THREE.InstancedBufferAttribute(col, 3));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uRect: { value: new THREE.Vector4(cx - size / 2, cz - size / 2, 1 / size, 0) } }, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, toneMapped: false,
    vertexShader: 'attribute vec4 aAt; attribute vec3 aCol; varying vec2 vP; varying vec3 vC; uniform vec4 uRect; void main(){ vP = position.xy; vC = aCol; vec2 w = ( aAt.xy + position.xy * aAt.z - uRect.xy ) * uRect.z; gl_Position = vec4( w * 2.0 - 1.0, 0.0, 1.0 ); }',
    // light of a lamp hanging above: cos^3 falloff, eased to nothing at its reach
    fragmentShader: 'varying vec2 vP; varying vec3 vC; void main(){ float d = length( vP ); if ( d > 1.0 ) discard; float f = pow( 1.0 / ( 1.0 + 7.0 * d * d ), 1.5 ) * ( 1.0 - d * d ); gl_FragColor = vec4( vC * f, 1.0 ); }',
  });
  const mesh = new THREE.InstancedMesh(geo, mat, n); mesh.frustumCulled = false; mesh.count = lamps.length;
  const scene = new THREE.Scene(); scene.add(mesh);
  const prev = renderer.getRenderTarget(), pc = renderer.getClearColor(new THREE.Color()), pa = renderer.getClearAlpha();
  renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, new THREE.Camera()); renderer.setRenderTarget(prev); renderer.setClearColor(pc, pa);
  geo.dispose(); mat.dispose(); mesh.dispose();
  lampUniforms.uLampMap.value = rt.texture; lampUniforms.uLampRect.value.set(cx - size / 2, cz - size / 2, 1 / size, 1);
  return rt;
}

// fragment code shared with the scenery materials: light arriving at a point
export const LAMP_PARS = `
uniform sampler2D uLampMap; uniform vec4 uLampRect;
vec3 lampLight( vec3 w, float rise ) { vec2 u = ( w.xz - uLampRect.xy ) * uLampRect.z; return texture2D( uLampMap, u ).rgb * uLampRect.w * exp( - max( rise, 0.0 ) * 0.16 ); }`;

export function lampLit(mat) {
  if (mat.userData.lampLit || !mat.isMeshStandardMaterial) return mat;
  mat.userData.lampLit = true;
  return patch(mat, 'lamp', (sh) => {
    Object.assign(sh.uniforms, lampUniforms); worldPos(sh);
    // height above the lit street: read from the surface's own slope, walls fade upwards
    sh.fragmentShader = LAMP_PARS + '\n' + after(sh.fragmentShader, '#include <lights_fragment_end>', `
	{ float up = clamp( transformNormalByInverseViewMatrix( normal, viewMatrix ).y * 0.5 + 0.5, 0.0, 1.0 ); reflectedLight.indirectDiffuse += material.diffuseColor * lampLight( vHrWorld, 0.0 ) * ( 0.35 + 0.65 * up ); }`);
  });
}
