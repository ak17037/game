// Renderer, sky, sun/ambient lighting, image-based reflections and the
// post-processing chain (MSAA, bloom, speed blur, grading, tone mapping).
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { resolveQuality, detectGPU } from './gpu.js';
import { TIMES, WEATHER } from '../core/data.js';
import { starsTexture } from './textures.js';

// pr: maximum pixel ratio. bloomDiv: bloom works at 1/bloomDiv of the frame size.
// ao: screen-space ambient occlusion (contact darkening in corners and crevices).
// fxaa: edge smoothing done inside the final grade pass (used where there is no MSAA).
export const QUALITY = {
  low:    { shadow: 0,    pr: 0.85, msaa: 0, bloom: false, bloomDiv: 4, fxaa: true,  ao: false, soft: false },
  medium: { shadow: 1024, pr: 1.0,  msaa: 0, bloom: true,  bloomDiv: 4, fxaa: true,  ao: false, soft: false },
  high:   { shadow: 2048, pr: 1.0,  msaa: 4, bloom: true,  bloomDiv: 2, fxaa: false, ao: false, soft: false },
  ultra:  { shadow: 4096, pr: 1.5,  msaa: 4, bloom: true,  bloomDiv: 2, fxaa: false, ao: true,  soft: true },
};

// Final pass: speed blur, grading, ACES tone mapping and sRGB output in one go.
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null }, uSpeed: { value: 0 }, uVignette: { value: 0.22 }, uTime: { value: 0 },
    uTint: { value: new THREE.Vector3(1, 1, 1) }, uBlur: { value: 1 }, uFlash: { value: 0 }, uFlashColor: { value: new THREE.Vector3(1, 0.2, 0.1) },
    uExposure: { value: 1 }, uContrast: { value: 1.1 }, uSaturation: { value: 1.17 }, uSharpen: { value: 0.25 }, uAA: { value: 0 },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uSpeed; uniform float uVignette; uniform float uTime; uniform vec3 uTint; uniform float uBlur;
    uniform float uFlash; uniform vec3 uFlashColor; uniform float uExposure; uniform float uContrast; uniform float uSaturation; uniform float uSharpen; uniform float uAA;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    // ACES fitted (Stephen Hill), as used by three.js
    vec3 RRTAndODTFit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
    vec3 aces(vec3 color){
      const mat3 i = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
      const mat3 o = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
      color *= uExposure / 0.6;
      color = i * color; color = RRTAndODTFit(color); color = o * color;
      return clamp(color, 0.0, 1.0);
    }
    // luma of an HDR colour squeezed into 0..1, so edge tests behave on highlights too
    float lumaOf(vec3 c){ float l = dot(c, vec3(0.299, 0.587, 0.114)); return l / (1.0 + l); }
    // FXAA (console variant): 4 diagonal taps find the edge, 4 more blend along it.
    // Done here rather than in a pass of its own, which saves a full-screen
    // write and read: on integrated graphics that pass cost as much as bloom.
    vec3 fxaa(vec3 rgbM, vec2 px){
      float lM = lumaOf(rgbM);
      float lNW = lumaOf(texture2D(tDiffuse, vUv + vec2(-0.5, -0.5) * px).rgb);
      float lNE = lumaOf(texture2D(tDiffuse, vUv + vec2(0.5, -0.5) * px).rgb);
      float lSW = lumaOf(texture2D(tDiffuse, vUv + vec2(-0.5, 0.5) * px).rgb);
      float lSE = lumaOf(texture2D(tDiffuse, vUv + vec2(0.5, 0.5) * px).rgb);
      float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
      float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
      if (lMax - lMin < max(0.0312, lMax * 0.125)) return rgbM;
      vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
      float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
      float rcpMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
      dir = clamp(dir * rcpMin, -8.0, 8.0) * px;
      vec3 a = 0.5 * (texture2D(tDiffuse, vUv - dir * (1.0 / 6.0)).rgb + texture2D(tDiffuse, vUv + dir * (1.0 / 6.0)).rgb);
      vec3 b = a * 0.5 + 0.25 * (texture2D(tDiffuse, vUv - dir * 0.5).rgb + texture2D(tDiffuse, vUv + dir * 0.5).rgb);
      float lB = lumaOf(b);
      return (lB < lMin || lB > lMax) ? a : b;
    }
    vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
    void main(){
      vec2 c = vec2(0.5, 0.52);
      vec2 d = vUv - c;
      float r = length(d);
      vec4 col = texture2D(tDiffuse, vUv);
      float amt = uSpeed * uBlur * smoothstep(0.18, 0.75, r) * 0.035;
      if (amt > 0.0005) {
        vec4 acc = col;
        for (int i = 1; i < 6; i++) { acc += texture2D(tDiffuse, vUv - d * amt * float(i)); }
        col = acc / 6.0;
      } else if (uAA > 0.5) {
        col.rgb = fxaa(col.rgb, 1.0 / vec2(textureSize(tDiffuse, 0)));
      } else if (uSharpen > 0.0) {
        // light sharpening (contrast-adaptive) to win back detail lost to FXAA / lower render scale
        vec2 px = 1.0 / vec2(textureSize(tDiffuse, 0));
        vec3 n = texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb, s = texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
        vec3 e = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb, w = texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb;
        vec3 mn = min(min(min(n, s), min(e, w)), col.rgb), mx = max(max(max(n, s), max(e, w)), col.rgb);
        float k = uSharpen * clamp(1.0 - max(max(mx.r, mx.g), mx.b) / 4.0, 0.0, 1.0); // leave HDR highlights alone
        col.rgb = clamp(col.rgb + (col.rgb * 4.0 - n - s - e - w) * k * 0.25, mn, mx);
      }
      vec3 rgb = col.rgb * uTint;
      rgb = mix(rgb, uFlashColor, uFlash * smoothstep(0.25, 0.8, r));
      rgb = aces(rgb);
      float l = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
      rgb = max(mix(vec3(l), rgb, uSaturation), 0.0);
      // contrast is applied in display space, where mid grey sits at 0.5
      rgb = toSRGB(rgb);
      rgb = clamp((rgb - 0.5) * uContrast + 0.5, 0.0, 1.0);
      rgb *= 1.0 - uVignette * smoothstep(0.45, 1.0, r);
      rgb += (hash(vUv * 1000.0 + uTime) - 0.5) * (1.5 / 255.0);
      gl_FragColor = vec4(rgb, 1.0);
    }`,
};

export class Environment {
  constructor(canvas, cfg) {
    this.cfg = cfg;
    this.qualityName = resolveQuality(cfg.quality, cfg.gpu);
    const q = this.q = QUALITY[this.qualityName];
    const renderer = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    this.basePR = Math.min(window.devicePixelRatio || 1, q.pr) * (cfg.resolution || 1);
    this.scale = 1; // dynamic-resolution factor, adjusted by adapt()
    // Frame-rate guard (see adapt()). The floor is the lowest render scale it may use.
    this.integrated = cfg.gpu === 'integrated' || (cfg.gpu !== 'dedicated' && detectGPU().kind !== 'dedicated');
    this.dyn = { ema: 16.7, gpu: 0, slow: 0, fast: 0, cool: 1.5, floor: this.integrated ? 0.6 : 0.7, before: 0, check: 0, shed: [] };
    this.shadowSkip = 0; this.frameNo = 0;
    // what the frame-rate guard settled on last time with this preset and card:
    // starting there avoids a second of slow frames and resolution changes each race
    this.guardKey = `${this.qualityName}|${detectGPU().name}|${cfg.resolution || 1}`;
    const memo = Environment.guardMemo()[this.guardKey];
    if (memo) {
      this.scale = Math.min(1, Math.max(this.dyn.floor, memo.scale || 1));
      this.dyn.shed = (memo.shed || []).slice();
      this.dyn.cool = 2;
    }
    const was = (name) => this.dyn.shed.includes(name);
    renderer.setPixelRatio(this.basePR * this.scale);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const time = TIMES[cfg.time] || TIMES.golden;
    const weather = WEATHER[cfg.weather] || WEATHER.dry;
    this.time = time; this.weather = weather;
    this.night = time.id === 'night';
    this.exposure = time.exposure * (weather.cloud > 0.7 ? 1.15 : 1);
    renderer.toneMappingExposure = this.exposure;
    renderer.shadowMap.enabled = q.shadow > 0 && cfg.shadows !== false;
    renderer.shadowMap.type = q.soft ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;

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
      // A clear-air sun: a tight, bright forward-scattering halo the way a broadcast
      // camera sees it, rather than a haze that whites out half the sky.
      u.turbidity.value = 2.2 + cloud * 12;
      u.rayleigh.value = cloud > 0.7 ? 0.6 : time.id === 'golden' ? 2.4 : 1.4;
      u.mieCoefficient.value = 0.0022 + cloud * 0.02;
      u.mieDirectionalG.value = 0.93 - cloud * 0.15;
      u.sunPosition.value.copy(sunDir);
      if (u.cloudCoverage) { u.cloudCoverage.value = 0.2 + cloud * 0.75; u.cloudDensity && (u.cloudDensity.value = 0.4 + cloud * 0.5); }
      // The visible dome is dimmed so a bright morning sky does not burn out to white
      // under ACES; image-based lighting still uses the full-strength sky (envScene).
      const skyMat = sky.material.clone();
      skyMat.uniforms = { ...u, uSkyGain: { value: time.id === 'golden' ? 0.6 : 0.38 } };
      skyMat.fragmentShader = 'uniform float uSkyGain;\n' + skyMat.fragmentShader.replace('gl_FragColor = vec4( texColor, 1.0 );', 'gl_FragColor = vec4( texColor * uSkyGain, 1.0 );');
      sky.material = skyMat;
      this.sky = sky;
      // The sky never changes during a session, so it is drawn once into a cube
      // map: the scattering shader would otherwise run on every sky pixel, every frame.
      const skyRT = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType });
      const skyScene = new THREE.Scene();
      skyScene.add(sky);
      const skyCam = new THREE.CubeCamera(1, 30000, skyRT);
      this.bakeSky = () => skyCam.update(renderer, skyScene);
      this.bakeSky();
      scene.background = skyRT.texture;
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
    // The sky's image-based light is scaled down on rough surfaces (see applyEnv), so
    // the sun carries more of the light: real daylight is mostly direct sun, which is
    // what gives shapes their light and shade instead of a flat, blue-grey wash.
    // Low sun leaves most of the scene in shade, which is lit by the sky: more sky
    // fill at golden hour and in the morning, more direct sun at midday.
    const mix = { noon: { ibl: 0.45, hemi: 0.45, sun: 1.85 }, morning: { ibl: 1.0, hemi: 1.0, sun: 1.15 }, golden: { ibl: 1.0, hemi: 1.0, sun: 1.4 } }[time.id] || { ibl: 0.35, hemi: 0.35, sun: 1 };
    const overcast = cloud > 0.7;
    const sunBoost = overcast ? 1.25 : mix.sun;
    const sun = this.sun = new THREE.DirectionalLight(this.night ? 0x9fb4ff : sunColor, this.night ? 0.35 : (time.id === 'noon' ? 3.2 : 3.0) * (1 - cloud * 0.6) * sunBoost);
    sun.position.copy(sunDir.y > 0.05 ? sunDir : new THREE.Vector3(-0.4, 0.8, 0.45)).multiplyScalar(400);
    sun.castShadow = renderer.shadowMap.enabled && !this.night;
    if (sun.castShadow) {
      sun.shadow.mapSize.set(q.shadow, q.shadow);
      if (was('shadow detail')) { this.shadowSkip = 1; renderer.shadowMap.autoUpdate = false; sun.shadow.mapSize.set(Math.min(q.shadow, 1024), Math.min(q.shadow, 1024)); }
      const ext = q.shadow >= 4096 ? 110 : 85;
      Object.assign(sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 10, far: 900 });
      sun.shadow.bias = -0.00025;
      sun.shadow.normalBias = 0.035;
      sun.shadow.radius = 3;
    }
    scene.add(sun, sun.target);
    const hemi = this.hemi = new THREE.HemisphereLight(this.night ? 0x1a2440 : cloud > 0.7 ? 0xb8c2cc : time.id === 'golden' ? 0xc9d4f0 : 0xbcd6ff, this.night ? 0x0a0c10 : 0x4a5438, this.night ? 0.35 : mix.hemi + cloud * 0.6);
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
    pmrem.dispose();
    // Not scene.environment: with it three.js ignores every material's own
    // envMapIntensity. applyEnv() hands the map to each material instead, with
    // less sky light on rough surfaces (asphalt, grass) than on gloss (paint, glass).
    this.iblRough = this.night ? 0.35 : overcast ? Math.max(0.85, mix.ibl) : mix.ibl;
    this.iblGloss = this.night ? 0.35 : 1;
    this.envSeen = new WeakSet();
    this.envSweep = 0;

    // dynamic point lights borrowed by the nearest lamps at night
    this.lampLights = [];
    if (this.night) {
      for (let k = 0; k < (q.shadow >= 2048 ? 6 : 4); k++) { const l = new THREE.PointLight(0xffd6a0, this.night ? 320 : 0, 40, 1.7); scene.add(l); this.lampLights.push(l); }
    }

    // ---------------------------------------------------------------- post
    // Scene (HDR) -> bloom (reduced resolution, bright pixels clamped first) ->
    // final grade (edge smoothing, tone map, sRGB).
    this.composer = null;
    if (cfg.post !== false) {
      const size = renderer.getDrawingBufferSize(new THREE.Vector2());
      const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: was('MSAA') ? 0 : q.msaa });
      const composer = this.composer = new EffectComposer(renderer, rt);
      this.renderPass = new RenderPass(scene, null);
      composer.addPass(this.renderPass);
      // the final pass does tone mapping, so the scene renders linear HDR
      renderer.toneMapping = THREE.NoToneMapping;
      if (q.bloom && cfg.bloom !== false) {
        const bloom = this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / q.bloomDiv, size.y / q.bloomDiv), this.night ? 0.42 : 0.1, this.night ? 0.45 : 0.3, this.night ? 0.82 : 5);
        // Sun glints on clearcoat reach values in the hundreds: clamp before the blur
        // so a single glint cannot wash out the frame.
        const hp = bloom.materialHighPassFilter;
        hp.fragmentShader = hp.fragmentShader.replace('vec4 texel = texture2D( tDiffuse, vUv );',
          'vec4 texel = texture2D( tDiffuse, vUv ); float mx = max(max(texel.r, texel.g), texel.b); if (!(mx < 65000.0)) texel.rgb = vec3(0.0); else if (mx > 12.0) texel.rgb *= 12.0 / mx;');
        hp.needsUpdate = true;
        const div = q.bloomDiv / 2; // UnrealBloomPass already halves
        const setSize = bloom.setSize.bind(bloom);
        bloom.setSize = (w, h) => setSize(Math.max(64, Math.round(w / div)), Math.max(64, Math.round(h / div)));
        composer.addPass(bloom);
        if (was('bloom')) bloom.enabled = false;
      }
      this.grade = new ShaderPass(GradeShader);
      this.grade.uniforms.uBlur.value = cfg.motionBlur ? 1 : 0;
      this.grade.uniforms.uExposure.value = this.exposure;
      const tint = time.id === 'golden' ? [1.05, 0.98, 0.9] : this.night ? [0.92, 0.96, 1.08] : cloud > 0.7 ? [0.96, 0.99, 1.02] : [1, 1, 1];
      this.grade.uniforms.uTint.value.set(...tint);
      this.grade.uniforms.uAA.value = q.fxaa || !q.msaa || was('MSAA') ? 1 : 0;
      composer.addPass(this.grade);
      // the composer's last pass writes straight to the canvas (sRGB already applied)
      renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    }
    // GPU timer: how long the GPU really spends on a frame. Frame times alone
    // cannot show spare capacity on a 60 Hz screen, where vsync holds them at 16.7 ms.
    const gl = renderer.getContext();
    this.timer = gl.getExtension('EXT_disjoint_timer_query_webgl2') ? { gl, ext: gl.getExtension('EXT_disjoint_timer_query_webgl2'), pending: [], free: [] } : null;
  }

  beginGpuTimer() {
    const T = this.timer; if (!T || T.active) return;
    const q = T.free.pop() || T.gl.createQuery();
    T.gl.beginQuery(T.ext.TIME_ELAPSED_EXT, q); T.active = q;
  }

  endGpuTimer() {
    const T = this.timer; if (!T || !T.active) return;
    const gl = T.gl;
    gl.endQuery(T.ext.TIME_ELAPSED_EXT); T.pending.push(T.active); T.active = null;
    // results arrive a frame or two later; never wait for them
    while (T.pending.length) {
      const q = T.pending[0];
      if (!gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) break;
      T.pending.shift();
      if (!gl.getParameter(T.ext.GPU_DISJOINT_EXT)) {
        const ms = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6;
        this.dyn.gpu = this.dyn.gpu ? this.dyn.gpu + (ms - this.dyn.gpu) * 0.1 : ms;
      }
      T.free.push(q);
    }
    if (T.pending.length > 4) T.free.push(T.pending.shift());
  }

  setScale(scale) {
    this.scale = scale;
    const pr = this.basePR * scale;
    this.renderer.setPixelRatio(pr);
    if (this.composer) { this.composer.setPixelRatio(pr); this.composer.setSize(this.w, this.h); }
    else this.renderer.setSize(this.w, this.h, false);
  }

  // Frame-rate guard, aiming at 60 fps. When frames run long it sheds cost in
  // the order that hurts the picture least: ambient occlusion, then MSAA (edge
  // smoothing moves into the grade pass), then render scale, then shadow work,
  // then the lowest render scale, then bloom. Render scale comes back up when
  // the GPU timer shows spare time; shed effects stay off for the session.
  adapt(frameMs, enabled = true) {
    const d = this.dyn;
    if (!enabled || !(frameMs > 0) || frameMs > 250) return;
    if (d.fresh) { d.ema = frameMs; d.fresh = false; } else d.ema += (frameMs - d.ema) * 0.08;
    d.saveT = (d.saveT || 0) + frameMs / 1000;
    if (d.saveT > 5) { d.saveT = 0; this.saveGuard(); }
    d.cool -= frameMs / 1000;
    if (d.cool > 0) return;
    const budget = 1000 / 60;
    // the GPU timer sees an overload at once; frame times need a while to show it
    // (GPU time gets less slack: the browser still has to composite the page after it)
    const load = Math.max(d.ema, (d.gpu || 0) * 1.15);
    if (load > budget + 1.5) d.slow += frameMs / 1000; else d.slow = 0;
    // spare time: the GPU timer if there is one, else frames well inside the budget
    const spare = this.timer && d.gpu ? d.gpu < budget * 0.62 && d.ema < budget + 1 : d.ema < budget * 0.85;
    if (spare) d.fast += frameMs / 1000; else d.fast = 0;
    // a scale step that did not make frames faster means the CPU is the limit
    // (draw calls, physics): put the resolution back and stop dropping it
    if (d.check) {
      const prev = d.check; d.check = 0;
      if (d.ema > d.before * 0.95 && d.ema > budget + 1.5 && !(d.gpu > budget)) { d.floor = Math.max(d.floor, prev); this.setScale(prev); d.cool = 1.5; return; }
    }
    if (d.slow > (load > budget * 1.6 ? 0.25 : 0.5)) {
      d.slow = 0; d.cool = load > budget * 1.6 ? 0.5 : 1.2;
      // far over budget (an RTX preset on integrated graphics): take two steps at once
      const steps = load > budget * 2.2 ? 2 : 1;
      let did = false;
      for (let k = 0; k < steps; k++) { const step = this.nextShed(); if (!step) break; step(); did = true; if (d.check) break; }
      if (did) { d.gpu = 0; d.fresh = true; return; }
    }
    else if (d.fast > 2.5 && this.scale < 1) { this.setScale(Math.min(1, this.scale * 1.06)); d.fast = 0; d.cool = 1.5; }
  }

  static guardMemo() {
    try { return JSON.parse(localStorage.getItem('horizon-run-gfx-guard') || '{}') || {}; } catch (_) { return {}; }
  }

  saveGuard() {
    const all = Environment.guardMemo(), key = this.guardKey;
    const v = { scale: Math.round(this.scale * 100) / 100, shed: this.dyn.shed };
    if (all[key] && all[key].scale === v.scale && all[key].shed.join() === v.shed.join()) return;
    all[key] = v;
    try { localStorage.setItem('horizon-run-gfx-guard', JSON.stringify(all)); } catch (_) { /* storage blocked */ }
  }

  // the next way to make frames cheaper, or null when there is nothing left
  nextShed() {
    const d = this.dyn;
    const shed = (name, fn) => () => { fn(); d.shed.push(name); this.downgraded = name; };
    const scaleTo = (lo) => () => { const prev = this.scale; this.setScale(Math.max(lo, this.scale * (Math.max(d.ema, d.gpu || 0) > 28 ? 0.82 : 0.9))); d.before = d.ema; d.check = prev; };
    if (this.ao && this.ao.enabled) return shed('ambient occlusion', () => { this.ao.enabled = false; });
    if (this.composer && this.composer.renderTarget1.samples > 0) return shed('MSAA', () => {
      for (const rt of [this.composer.renderTarget1, this.composer.renderTarget2]) { rt.samples = 0; rt.dispose(); }
      this.grade.uniforms.uAA.value = 1;
    });
    const mid = Math.max(d.floor, 0.8);
    if (this.scale > mid + 0.01) return scaleTo(mid);
    if (this.sun.castShadow && !this.shadowSkip) return shed('shadow detail', () => {
      // redraw the shadow map every other frame, at no more than 1024 px
      this.shadowSkip = 1;
      this.renderer.shadowMap.autoUpdate = false;
      if (this.sun.shadow.mapSize.x > 1024) { this.sun.shadow.mapSize.set(1024, 1024); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
    });
    if (this.scale > d.floor + 0.01) return scaleTo(d.floor);
    if (this.bloom && this.bloom.enabled) return shed('bloom', () => { this.bloom.enabled = false; });
    return null;
  }

  resize(w, h, camera) {
    this.w = w; this.h = h;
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

  // ambient occlusion needs the camera, so it joins the chain on the first frame
  ensureAO(camera) {
    if (!this.q.ao || this.ao || !this.composer || this.cfg.ao === false || this.dyn.shed.includes('ambient occlusion')) return;
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const ao = this.ao = new GTAOPass(this.scene, camera, size.x, size.y,
      undefined,
      { radius: 0.6, distanceExponent: 1.4, thickness: 1.2, scale: 1, samples: 12, distanceFallOff: 1 },
      { lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
    ao.blendIntensity = 0.85;
    this.composer.insertPass(ao, 1);
    this.composer.setSize(this.w, this.h);
  }

  // Give every lit material the sky reflection map, weighted by how glossy it is.
  // Runs on new materials only, so it is cheap to call again as things are added.
  applyEnv(root = this.scene) {
    root.traverse((o) => {
      if (!o.isMesh && !o.isInstancedMesh) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        if (!m || this.envSeen.has(m) || !(m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial)) continue;
        this.envSeen.add(m);
        if (m.envMap && m.envMap !== this.envMap) continue; // has its own reflections
        const base = m.userData.envBase ?? (m.userData.envBase = m.envMapIntensity ?? 1);
        const rough = m.roughness ?? 1;
        const gloss = Math.max(m.clearcoat > 0.3 ? 1 : 0, Math.min(1, Math.max(0, (0.65 - rough) / 0.4)));
        m.envMap = this.envMap;
        m.envMapIntensity = base * (this.iblRough + (this.iblGloss - this.iblRough) * gloss);
        m.needsUpdate = true;
      }
    });
  }

  render(camera, fx = {}) {
    if (--this.envSweep <= 0) { this.applyEnv(); this.envSweep = 90; }
    this.frameNo++;
    if (this.shadowSkip) this.renderer.shadowMap.needsUpdate = this.frameNo % 2 === 0;
    this.beginGpuTimer();
    if (this.composer) {
      this.ensureAO(camera);
      this.renderPass.camera = camera;
      if (this.ao) this.ao.camera = camera;
      const g = this.grade.uniforms;
      g.uSpeed.value = fx.speed || 0;
      g.uTime.value = (g.uTime.value + 0.37) % 100;
      g.uFlash.value = fx.flash || 0;
      this.composer.render();
    } else this.renderer.render(this.scene, camera);
    this.endGpuTimer();
  }
}
