// Ripples as a small height field on the GPU: the wave equation on a 256 x 256
// patch that follows the car. Waves spread, overlap and cancel by themselves;
// raindrops, wheels in puddles and splashes only have to push the surface.
//
// Texture: R height, G velocity, B and A slope along x and z.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { VERT } from '../post/shaders.js';

const MAX = 16;
export class Ripples {
  constructor(renderer, { size = 44, px = 256 } = {}) {
    this.renderer = renderer; this.size = size; this.px = px; this.acc = 0; this.cx = 0; this.cz = 0; this.queue = [];
    const opt = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, generateMipmaps: false };
    this.a = new THREE.WebGLRenderTarget(px, px, opt); this.b = new THREE.WebGLRenderTarget(px, px, opt);
    this.drops = Array.from({ length: MAX }, () => new THREE.Vector4());
    this.mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: VERT, depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false,
      uniforms: { tPrev: { value: null }, uPx: { value: 1 / px }, uShift: { value: new THREE.Vector2() }, uDrops: { value: this.drops }, uCount: { value: 0 }, uDamp: { value: 0.986 } },
      fragmentShader: `precision highp float; in vec2 vUv; out vec4 outColor; uniform sampler2D tPrev; uniform float uPx, uDamp; uniform vec2 uShift; uniform vec4 uDrops[${MAX}]; uniform int uCount;
        float H(vec2 u){ return textureLod(tPrev, u, 0.0).r; }
        void main(){ vec2 u = vUv + uShift; vec4 c = textureLod(tPrev, u, 0.0); vec2 e = vec2(uPx, 0.0);
          float l = H(u - e.xy), r = H(u + e.xy), d = H(u - e.yx), t = H(u + e.yx);
          float v = (c.g + (l + r + d + t - 4.0 * c.r) * 0.46) * uDamp, h = (c.r + v) * 0.9985;
          for (int i = 0; i < uCount; i++) { vec2 q = (vUv - uDrops[i].xy) / uDrops[i].z; float k = dot(q, q); if (k < 1.0) h += uDrops[i].w * (1.0 - k) * (1.0 - 3.0 * k); }
          vec2 edge = smoothstep(vec2(0.0), vec2(0.06), min(vUv, 1.0 - vUv)); float f = edge.x * edge.y;
          outColor = vec4(vec2(h, v) * f, vec2(r - l, t - d) * 2.2 * f); }`,
    });
    this.quad = new FullScreenQuad(this.mat); this.map = { value: this.a.texture }; this.rect = { value: new THREE.Vector4(0, 0, 1 / size, 1 / px) };
    const pc = renderer.getRenderTarget(); for (const t of [this.a, this.b]) { renderer.setRenderTarget(t); renderer.setClearColor(0x000000, 0); renderer.clear(); } renderer.setRenderTarget(pc);
  }

  // push the surface at a world position: radius (m), strength (height units)
  drop(x, z, radius, strength) { if (this.queue.length < 64) this.queue.push(x, z, radius, strength); }

  update(dt, x, z) {
    this.acc = Math.min(this.acc + dt, 0.05); let steps = 0;
    // move the patch by whole texels, carrying the waves along
    const texel = this.size / this.px, nx = Math.round(x / texel) * texel, nz = Math.round(z / texel) * texel; let sx = (nx - this.cx) / this.size, sz = (nz - this.cz) / this.size; this.cx = nx; this.cz = nz;
    this.rect.value.set(nx - this.size / 2, nz - this.size / 2, 1 / this.size, 1 / this.px);
    const r = this.renderer, prev = r.getRenderTarget(), sm = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    while (this.acc >= 1 / 60 || sx || sz) {
      this.acc = Math.max(0, this.acc - 1 / 60); let n = 0; const Q = this.queue, R = this.rect.value;
      while (Q.length && n < MAX) { const [px, pz, rad, k] = Q.splice(0, 4), u = (px - R.x) * R.z, v = (pz - R.y) * R.z; if (u > 0 && v > 0 && u < 1 && v < 1) this.drops[n++].set(u, v, Math.max(rad / this.size, 1.6 / this.px), k); }
      const U = this.mat.uniforms; U.uCount.value = n; U.uShift.value.set(sx, sz); U.tPrev.value = this.a.texture; sx = sz = 0;
      r.setRenderTarget(this.b); this.quad.render(r); [this.a, this.b] = [this.b, this.a];
      if (++steps >= 3) { this.acc = 0; break; }
    }
    r.setRenderTarget(prev); r.shadowMap.autoUpdate = sm; this.map.value = this.a.texture;
  }
  dispose() { this.a.dispose(); this.b.dispose(); this.mat.dispose(); this.quad.dispose(); }
}
