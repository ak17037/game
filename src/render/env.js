// Renderer, sky, sun/ambient lighting, image-based reflections and the
// post-processing chain (MSAA, bloom, speed blur, grading, tone mapping).
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { TIMES, WEATHER } from '../core/data.js';
import { starsTexture } from './textures.js';

const QUALITY = {
  low:    { shadow: 0,    pr: 0.75, msaa: 0, bloom: false },
  medium: { shadow: 1024, pr: 1.0,  msaa: 2, bloom: true },
  high:   { shadow: 2048, pr: 1.25, msaa: 4, bloom: true },
  ultra:  { shadow: 4096, pr: 2.0,  msaa: 4, bloom: true },
};

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null }, uSpeed: { value: 0 }, uVignette: { value: 0.32 }, uTime: { value: 0 },
    uTint: { value: new THREE.Vector3(1, 1, 1) }, uBlur: { value: 1 }, uFlash: { value: 0 }, uFlashColor: { value: new THREE.Vector3(1, 0.2, 0.1) },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uSpeed; uniform float uVignette; uniform float uTime; uniform vec3 uTint; uniform float uBlur;
    uniform float uFlash; uniform vec3 uFlashColor;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vec2(0.5, 0.52);
      vec2 d = vUv - c;
      float r = length(d);
      vec4 col = texture2D(tDiffuse, vUv);
      // radial speed blur that grows toward the edges
      float amt = uSpeed * uBlur * smoothstep(0.18, 0.75, r) * 0.035;
      if (amt > 0.0005) {
        vec4 acc = col;
        for (int i = 1; i < 8; i++) { acc += texture2D(tDiffuse, vUv - d * amt * float(i)); }
        col = acc / 8.0;
      }
      col.rgb *= uTint;
      col.rgb = mix(col.rgb, uFlashColor, uFlash * smoothstep(0.25, 0.8, r));
      col.rgb *= 1.0 - uVignette * smoothstep(0.35, 0.95, r);
      col.rgb += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = col;
    }`,
};

const FireflyClampShader = {
  uniforms: { tDiffuse: { value: null }, uMax: { value: 12.0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uMax; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float m = max(max(c.r, c.g), c.b);
      if (!(m < 65000.0)) c.rgb = vec3(0.0); // NaN / inf guard
      else if (m > uMax) c.rgb *= uMax / m;
      gl_FragColor = c; }`,
};

export class Environment {
  constructor(canvas, cfg) {
    this.cfg = cfg;
    const q = this.q = QUALITY[cfg.quality] || QUALITY.high;
    const renderer = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: q.msaa === 0 && cfg.quality !== 'low', powerPreference: 'high-performance', stencil: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pr) * (cfg.resolution || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const time = TIMES[cfg.time] || TIMES.golden;
    const weather = WEATHER[cfg.weather] || WEATHER.dry;
    this.time = time; this.weather = weather;
    this.night = time.id === 'night';
    renderer.toneMappingExposure = time.exposure * (weather.cloud > 0.7 ? 1.15 : 1);
    renderer.shadowMap.enabled = q.shadow > 0 && cfg.shadows !== false;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = this.scene = new THREE.Scene();
    // ---------------------------------------------------------------- sky
    const sunDir = new THREE.Vector3();
    const phi = THREE.MathUtils.degToRad(90 - time.sunElevation), theta = THREE.MathUtils.degToRad(time.sunAzimuth);
    sunDir.setFromSphericalCoords(1, phi, theta);
    this.sunDir = sunDir;
    const cloud = weather.cloud;
    let fogColor;
    if (!this.night) {
      const sky = new Sky();
      sky.scale.setScalar(20000);
      const u = sky.material.uniforms;
      u.turbidity.value = 2 + cloud * 14;
      u.rayleigh.value = cloud > 0.7 ? 0.6 : time.id === 'golden' ? 2.4 : 1.4;
      u.mieCoefficient.value = 0.005 + cloud * 0.02;
      u.mieDirectionalG.value = 0.8;
      u.sunPosition.value.copy(sunDir);
      if (u.cloudCoverage) { u.cloudCoverage.value = 0.2 + cloud * 0.75; u.cloudDensity && (u.cloudDensity.value = 0.4 + cloud * 0.5); }
      // The visible dome is dimmed so a bright morning sky does not burn out to white
      // under ACES; image-based lighting still uses the full-strength sky (envScene).
      const skyMat = sky.material.clone();
      skyMat.uniforms = { ...u, uSkyGain: { value: time.id === 'golden' ? 0.6 : 0.38 } };
      skyMat.fragmentShader = 'uniform float uSkyGain;\n' + skyMat.fragmentShader.replace('gl_FragColor = vec4( texColor, 1.0 );', 'gl_FragColor = vec4( texColor * uSkyGain, 1.0 );');
      sky.material = skyMat;
      scene.add(sky);
      this.sky = sky;
      fogColor = cloud > 0.7 ? new THREE.Color(0x8c959c) : time.id === 'golden' ? new THREE.Color(0xd6b48f) : time.id === 'morning' ? new THREE.Color(0xc3cdd3) : new THREE.Color(0xb8cad8);
    } else {
      fogColor = new THREE.Color(0x0b1020);
      scene.background = new THREE.Color(0x050811);
      const stars = new THREE.Mesh(new THREE.SphereGeometry(9000, 32, 16), new THREE.MeshBasicMaterial({ map: starsTexture(), side: THREE.BackSide, fog: false, color: cloud > 0.7 ? 0x222222 : 0xffffff }));
      scene.add(stars);
      const moon = new THREE.Mesh(new THREE.SphereGeometry(120, 24, 16), new THREE.MeshBasicMaterial({ color: 0xe8ecf5, fog: false }));
      moon.position.set(-3000, 2600, 4200);
      scene.add(moon);
    }
    this.fogColor = fogColor;
    const fogDensity = cloud > 0.9 ? 0.0019 : cloud > 0.7 ? 0.0011 : this.night ? 0.0009 : 0.00045;
    scene.fog = new THREE.FogExp2(fogColor, fogDensity);

    // ---------------------------------------------------------------- lights
    const sunColor = time.id === 'golden' ? 0xffc48a : time.id === 'morning' ? 0xffe2c4 : 0xfff4e6;
    const sun = this.sun = new THREE.DirectionalLight(this.night ? 0x9fb4ff : sunColor, this.night ? 0.35 : (time.id === 'noon' ? 3.2 : 2.6) * (1 - cloud * 0.6));
    sun.position.copy(sunDir.y > 0.05 ? sunDir : new THREE.Vector3(-0.4, 0.8, 0.45)).multiplyScalar(400);
    sun.castShadow = renderer.shadowMap.enabled && !this.night;
    if (sun.castShadow) {
      sun.shadow.mapSize.set(q.shadow, q.shadow);
      const ext = q.shadow >= 4096 ? 110 : 85;
      Object.assign(sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 10, far: 900 });
      sun.shadow.bias = -0.00025;
      sun.shadow.normalBias = 0.035;
      sun.shadow.radius = 3;
    }
    scene.add(sun, sun.target);
    const hemi = this.hemi = new THREE.HemisphereLight(this.night ? 0x1a2440 : cloud > 0.7 ? 0xb8c2cc : 0xbcd6ff, this.night ? 0x0a0c10 : 0x3d4a32, this.night ? 0.35 : 0.65 + cloud * 0.5);
    scene.add(hemi);

    // image based lighting for reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    if (this.sky) {
      const s2 = new Sky(); s2.scale.setScalar(1000); s2.material.uniforms = this.sky.material.uniforms; envScene.add(s2);
      const ground = new THREE.Mesh(new THREE.CircleGeometry(900, 32), new THREE.MeshBasicMaterial({ color: 0x3c4436 }));
      ground.rotation.x = -Math.PI / 2; ground.position.y = -5; envScene.add(ground);
    } else {
      envScene.background = new THREE.Color(0x0a0f1c);
      for (let k = 0; k < 10; k++) {
        const l = new THREE.Mesh(new THREE.PlaneGeometry(60, 12), new THREE.MeshBasicMaterial({ color: 0xffd9a0, side: THREE.DoubleSide }));
        const a = (k / 10) * Math.PI * 2; l.position.set(Math.cos(a) * 200, 60, Math.sin(a) * 200); l.lookAt(0, 0, 0); envScene.add(l);
      }
    }
    this.envMap = pmrem.fromScene(envScene, 0.02).texture;
    scene.environment = this.envMap;
    scene.environmentIntensity = this.night ? 0.35 : 1;
    pmrem.dispose();

    // dynamic point lights borrowed by the nearest lamps at night
    this.lampLights = [];
    if (this.night || cfg.theme === 'city') {
      for (let k = 0; k < 6; k++) { const l = new THREE.PointLight(0xffd6a0, this.night ? 320 : 0, 40, 1.7); scene.add(l); this.lampLights.push(l); }
    }

    // ---------------------------------------------------------------- post
    this.composer = null;
    if (cfg.post !== false) {
      const size = renderer.getDrawingBufferSize(new THREE.Vector2());
      const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: q.msaa });
      const composer = this.composer = new EffectComposer(renderer, rt);
      this.renderPass = new RenderPass(scene, null);
      composer.addPass(this.renderPass);
      if (q.bloom && cfg.bloom !== false) {
        // Sun glints on clearcoat reach values in the hundreds; tone mapping shows them as
        // plain white, but bloom would smear them across the frame. Clamp them first.
        composer.addPass(new ShaderPass(FireflyClampShader));
        this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), this.night ? 0.42 : 0.2, 0.45, this.night ? 0.82 : 1.6);
        composer.addPass(this.bloom);
      }
      this.grade = new ShaderPass(GradeShader);
      this.grade.uniforms.uBlur.value = cfg.motionBlur ? 1 : 0;
      const tint = time.id === 'golden' ? [1.05, 0.98, 0.9] : this.night ? [0.92, 0.96, 1.08] : cloud > 0.7 ? [0.96, 0.99, 1.02] : [1, 1, 1];
      this.grade.uniforms.uTint.value.set(...tint);
      composer.addPass(this.grade);
      composer.addPass(new OutputPass());
    }
  }

  resize(w, h, camera) {
    this.renderer.setSize(w, h, false);
    if (this.composer) this.composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  followShadow(target) {
    if (!this.sun.castShadow) return;
    const d = this.sunDir.y > 0.05 ? this.sunDir : new THREE.Vector3(-0.4, 0.8, 0.45);
    // snap to texel grid to avoid shimmering
    const ext = this.sun.shadow.camera.right * 2, texel = ext / this.sun.shadow.mapSize.x;
    const x = Math.round(target.x / texel) * texel, z = Math.round(target.z / texel) * texel;
    this.sun.target.position.set(x, target.y, z);
    this.sun.position.set(x + d.x * 400, target.y + d.y * 400, z + d.z * 400);
    this.sun.target.updateMatrixWorld();
  }

  placeLamps(lamps, pos) {
    if (!this.lampLights.length || !lamps || !lamps.length) return;
    const sorted = lamps.map((l) => [l.distanceToSquared(pos), l]).sort((a, b) => a[0] - b[0]);
    this.lampLights.forEach((L, k) => { if (sorted[k]) L.position.copy(sorted[k][1]); });
  }

  render(camera, fx = {}) {
    if (this.composer) {
      this.renderPass.camera = camera;
      const g = this.grade.uniforms;
      g.uSpeed.value = fx.speed || 0;
      g.uTime.value = (g.uTime.value + 0.37) % 100;
      g.uFlash.value = fx.flash || 0;
      this.composer.render();
    } else this.renderer.render(this.scene, camera);
  }
}
