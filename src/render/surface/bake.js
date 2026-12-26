// Procedural textures drawn by the GPU at load time: large, seamless and with mip
// levels, in a millisecond or two each.
import * as THREE from 'three';
import { sharp } from '../sharp.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { VERT } from '../post/shaders.js';

export const NOISE = `
precision highp float;
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
// value noise and fbm that repeat every "per" cells
float vn(vec2 p, vec2 per){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(mod(i, per)), h21(mod(i + vec2(1, 0), per)), f.x), mix(h21(mod(i + vec2(0, 1), per)), h21(mod(i + vec2(1, 1), per)), f.x), f.y); }
float fbm(vec2 p, vec2 per){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p, per); p = p * 2.0 + 7.0; per *= 2.0; a *= 0.5; } return s / 0.97; }
// cells: x = distance to the nearest point, y = distance to the border, z = id
vec3 cells(vec2 p, vec2 per){ vec2 n = floor(p), f = fract(p), mg = vec2(0), mr = vec2(0); float md = 8.0, id = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(i, j), o = h22(mod(n + g, per)), r = g + o - f; float d = dot(r, r); if (d < md) { md = d; mr = r; mg = g; id = h21(mod(n + g, per) + 3.7); } }
  float e = 8.0;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 g = mg + vec2(i, j), o = h22(mod(n + g, per)), r = g + o - f; if (dot(mr - r, mr - r) > 1e-5) e = min(e, dot(0.5 * (mr + r), normalize(r - mr))); }
  return vec3(sqrt(md), e, id); }
`;

export function bake(renderer, body, size, { height = size, uniforms = {}, wrap = THREE.RepeatWrapping, aniso = sharp.aniso, type = THREE.UnsignedByteType, name = 'baked', mips = true } = {}) {
  const rt = new THREE.WebGLRenderTarget(size, height, { type, format: THREE.RGBAFormat, depthBuffer: false, generateMipmaps: mips, minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: wrap, wrapT: wrap, anisotropy: aniso });
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: `${NOISE}\nin vec2 vUv; out vec4 outColor;\n${body}`, uniforms, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending });
  const quad = new FullScreenQuad(mat), prev = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate;
  renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(rt); quad.render(renderer); renderer.setRenderTarget(prev); renderer.shadowMap.autoUpdate = auto;
  mat.dispose(); quad.dispose();
  rt.texture.name = name; rt.texture.userData.target = rt; // disposing the target frees both
  return rt.texture;
}
