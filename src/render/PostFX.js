import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

/*
 * Cinematic finishing pass. Reads the linear HDR frame (after bloom) and does
 * ACES tone mapping + sRGB encode itself, so no separate OutputPass is needed:
 * that saves a full-screen pass and keeps the scene always in the MSAA buffer.
 * Then, in display space:
 * speed-driven radial blur, lens chromatic aberration, vignette, film grain,
 * filmic lift/contrast grade, impact flash and a fade veil for transitions.
 */
const FinishShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uSpeedBlur: { value: 0 },
    uAberration: { value: 0.0015 },
    uVignette: { value: 0.32 },
    uGrain: { value: 0.035 },
    uFlash: { value: 0 },
    uFade: { value: 0 },
    uSaturation: { value: 1.14 },
    uContrast: { value: 1.1 },
    uTint: { value: new THREE.Color(1, 1, 1) },
    uExposure: { value: 1 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime, uSpeedBlur, uAberration, uVignette, uGrain, uFlash, uFade, uSaturation, uContrast;
    uniform vec3 uTint;
    uniform float uExposure;
    varying vec2 vUv;

    vec3 hrRRTODT(vec3 v) {
      vec3 a = v * (v + 0.0245786) - 0.000090537;
      vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
      return a / b;
    }
    vec3 hrAces(vec3 color) {
      const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
      const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
      color *= uExposure / 0.6;
      color = outM * hrRRTODT(inM * color);
      return clamp(color, 0.0, 1.0);
    }
    vec3 hrToSRGB(vec3 v) {
      return mix(pow(v, vec3(0.41666)) * 1.055 - vec3(0.055), v * 12.92, vec3(lessThanEqual(v, vec3(0.0031308))));
    }

    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

    void main() {
      vec2 c = vec2(0.5, 0.56);
      vec2 d = vUv - c;
      float r = length(d);

      // Chromatic aberration grows toward the edges
      float ca = uAberration * (0.4 + r * 2.0) * (1.0 + uSpeedBlur * 3.0);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv - d * ca).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv + d * ca).b;

      // Radial (zoom) blur at speed — strongest at the periphery, centre stays crisp
      if (uSpeedBlur > 0.002) {
        float amt = uSpeedBlur * smoothstep(0.12, 0.6, r) * 0.085;
        vec3 acc = col;
        float jitter = hash(vUv * 917.0 + uTime) * 0.5;
        for (int i = 1; i <= 7; i++) {
          float k = (float(i) + jitter) / 7.0;
          acc += texture2D(tDiffuse, vUv - d * amt * k).rgb;
        }
        col = acc / 8.0;
      }

      col = hrToSRGB(hrAces(col));

      // Grade: saturation + gentle S-curve contrast around mid grey
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSaturation);
      col = (col - 0.5) * uContrast + 0.5;
      col *= uTint;

      // Vignette
      float vig = smoothstep(0.95, 0.25, r * (1.0 + uVignette * 0.6));
      col *= mix(1.0, vig, uVignette * 1.6);

      // Impact flash (warm red at edges)
      col = mix(col, vec3(1.0, 0.25, 0.18), uFlash * smoothstep(0.15, 0.75, r) * 0.55);

      // Film grain (luma-weighted so blacks stay clean)
      float g = hash(vUv * vec2(1931.0, 1117.0) + fract(uTime * 7.13)) - 0.5;
      col += g * uGrain * (0.35 + l);

      col = mix(col, vec3(0.0), uFade);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

export class PostFX {
  /**
   * @param {THREE.WebGLRenderer} renderer
   * @param {THREE.Scene} scene
   * @param {THREE.Camera} camera
   */
  constructor(renderer, scene, camera, { samples = 4 } = {}) {
    this.renderer = renderer;
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    this.target = new THREE.WebGLRenderTarget(size.x, size.y, {
      type: THREE.HalfFloatType,
      samples,
    });
    this.composer = new EffectComposer(renderer, this.target);
    this.renderPass = new RenderPass(scene, camera);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.42, 0.6, 1.0);
    this.finish = new ShaderPass(FinishShader);
    this.finish.needsSwap = false; // keep the scene in renderTarget1 every frame
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloom);
    this.composer.addPass(this.finish);
    this.uniforms = this.finish.uniforms;
  }

  setQuality(q) {
    this.bloom.enabled = q !== 'PERFORMANCE';
    const samples = q === 'PERFORMANCE' ? 0 : 4;
    // Only renderTarget1 ever receives the scene (no swapping passes before the finish pass)
    this.composer.renderTarget1.samples = samples;
    this.composer.renderTarget2.samples = 0;
    // Force reallocation with the new sample count
    this.composer.renderTarget1.dispose();
    this.composer.renderTarget2.dispose();
    this.uniforms.uGrain.value = q === 'PERFORMANCE' ? 0 : 0.035;
  }

  // EffectComposer-compatible surface for Engine.setComposer()
  render(dt) {
    this.uniforms.uTime.value += dt;
    this.uniforms.uExposure.value = this.renderer.toneMappingExposure;
    this.composer.render(dt);
  }
  setSize(w, h) { this.composer.setSize(w, h); }
  setPixelRatio(r) { this.composer.setPixelRatio(r); }
}
