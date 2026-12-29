// Renderer, sky, sun and ambient light, image-based reflections, the quality
// levels and the frame-rate guard. The picture itself is put together by
// post/pipeline.js; sun shadows by shadows.js.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { resolveQuality, detectGPU, slowCard, autoStep, PRESETS } from './gpu.js';
import { TIMES, WEATHER } from '../core/data.js';
import { starsTexture } from './textures.js';
import { overcastSky } from './overcast.js';
import { Pipeline } from './post/pipeline.js';
import { SunCascades, SHADOW_LEVELS } from './shadows.js';
import { lookFor } from './looks.js';
import { setSharp } from './sharp.js';
import { scans } from './surface/scans.js';

// What each preset switches on.
//   pr       maximum pixel ratio of the finished picture
//   scale    share of it that is drawn each frame, [first try, lowest]; temporal
//            upscaling (post/temporal.js) fills in the rest and smooths edges
//   draw     on integrated chips: pixels drawn each frame; on a small screen that is a
//            larger share of it. The picture itself is put together at the screen's size
//   samples  extra MSAA; bias: how much finer than usual textures are read;
//            aniso: texture samples along flat views
//   shadow   cascade set in shadows.js, null = no sun shadows
//   ao       occlusion samples; rays: buffer divisor of the sun shafts
//   velocity motion blur of cars and wheels (Settings can also force it on or off);
//            haze: heat shimmer; dof: gameplay depth of field
//   flames   exhaust flames: discs per flame, how far away they are drawn (m), and whether
//            they light up what is around them (one point light, which every lit pixel pays for)
//   probe    live reflections on the cars: [cube size, frames per face]
//   mirror   side mirrors: frames between two pictures (a quarter of the screen's width),
//            left and right in turn: 1 makes each new every second frame. Medium takes 4,
//            integrated graphics have no time for a picture every frame. null = plain glass
//   road     parallax steps on asphalt; relief: parallax on building walls
//   water    0 plain, 1 refraction, 2 + screen-space reflections and ripple waves
//   scans    photographed surfaces (surface/scans.js): 0 none, 1 plain, 2 + close-range detail
//            and no visible repeat; rooms: rooms behind windows; decals: metres of road per mark
//   steam    puffs per source; lights: real lamp lights at night
//   life     Free Roam's traffic and people (render/life/): how many cars there are at most and
//            within which distance (m), where they change to a simpler model; the same for
//            people, how many of them have a whole skeleton and how near; how far off they
//            throw shadows; cars whose motion the temporal pass knows; how far behind the
//            camera cars are drawn for the mirrors. Settings scale the numbers or switch them off
export const QUALITY = {
  low:    { pr: 1.25, scale: [0.75, 0.38], draw: 420e3, bias: -0.7, aniso: 2, samples: 0, shadow: null, bloomDiv: 0, bloomLevels: 4, ao: 0, mist: false, rays: 0, velocity: false, haze: false, dof: false, dofTaps: 16, flames: { discs: 4, range: 60, flash: false }, probe: null, mirror: null, road: 0, relief: 0, water: 0, scans: 0, rooms: false, decals: 0, steam: 0, lights: 2, life: { cars: 26, reach: 160, carLod: [10, 32], people: 34, walk: 70, lod: [6, 16], full: 0, near: 0, shade: 0, movers: 0, around: 0 } },
  medium: { pr: 1.5, scale: [0.80, 0.38], draw: 430e3, bias: -0.8, aniso: 4, samples: 0, shadow: 'medium', bloomDiv: 6, bloomLevels: 3, ao: 0, mist: true, rays: 8, velocity: false, haze: false, dof: false, dofTaps: 20, flames: { discs: 5, range: 110, flash: false }, probe: [128, 6], mirror: 4, road: 3, relief: 1, water: 1, scans: 1, rooms: false, decals: 20, steam: 10, lights: 4, life: { cars: 64, reach: 210, carLod: [17, 48], people: 90, walk: 95, lod: [9, 26], full: 3, near: 12, shade: 38, movers: 3, around: 45 } },
  high:   { pr: 1.5, scale: [1, 0.55], draw: 0, bias: -0.5, aniso: 8, samples: 0, shadow: 'high', bloomDiv: 2, bloomLevels: 5, ao: 8, mist: true, rays: 4, velocity: true, haze: true, dof: true, dofTaps: 24, flames: { discs: 7, range: 180, flash: true }, probe: [128, 1], mirror: 1, road: 12, relief: 4, water: 2, scans: 2, rooms: true, decals: 13, steam: 18, lights: 6, life: { cars: 92, reach: 270, carLod: [28, 85], people: 150, walk: 130, lod: [16, 45], full: 6, near: 18, shade: 60, movers: 5, around: 70 } },
  ultra:  { pr: 2, scale: [1, 0.55], draw: 0, bias: -0.5, aniso: 16, samples: 4, shadow: 'ultra', bloomDiv: 2, bloomLevels: 6, ao: 14, mist: true, rays: 3, velocity: true, haze: true, dof: true, dofTaps: 36, flames: { discs: 9, range: 260, flash: true }, probe: [256, 1], mirror: 1, road: 22, relief: 7, water: 2, scans: 2, rooms: true, decals: 10, steam: 28, lights: 8, life: { cars: 124, reach: 330, carLod: [40, 120], people: 220, walk: 170, lod: [24, 70], full: 10, near: 26, shade: 90, movers: 5, around: 90 } },
};

// A surface seen edge-on far away now and then works out as "not a number". The wet road
// takes such a pixel from the reflection picture and hands it back, and it grows into black
// blocks. Every material therefore ends in a valid colour (max() drops the invalid one).
THREE.ShaderChunk.opaque_fragment += '\ngl_FragColor.rgb = min( max( gl_FragColor.rgb, vec3( 0.0 ) ), vec3( 6.0e4 ) );\n';

export class Environment {
  constructor(canvas, cfg) {
    this.cfg = cfg;
    this.qualityName = resolveQuality(cfg.quality, cfg.gpu);
    let q = QUALITY[this.qualityName]; const wide = window.innerWidth * window.innerHeight * Math.min(window.devicePixelRatio || 1, q.pr) ** 2 > 1.2e6;
    // Medium on an integrated chip and a full-HD screen: depth in the asphalt's cracks and extra
    // texture samples cost 1.6 ms of a frame's 16.7 and hardly show at the size it is drawn at
    if (this.qualityName === 'medium' && wide && slowCard(cfg.gpu)) q = { ...q, road: 0, aniso: 2, draw: 620e3 };
    this.q = q;
    // Sharpness (Settings): finer mip levels and stronger sharpening, 0.5 = as designed
    const crisp = this.crisp = Math.min(1, Math.max(0, cfg.sharpness ?? 0.5));
    setSharp(q.bias - (crisp - 0.5) * 0.6, q.aniso);
    const renderer = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    this.basePR = Math.min(window.devicePixelRatio || 1, q.pr) * (cfg.resolution || 1);
    // the best share of the picture this card may draw, and what adapt() has it at now
    this.top = q.scale[0]; this.scale = this.top;
    // Frame-rate guard (see adapt()). The floor is the lowest render scale it may use.
    this.integrated = slowCard(cfg.gpu);
    this.keep = 1; // see Pipeline.setSize
    this.dyn = { ema: 16.7, gpu: 0, slow: 0, fast: 0, cool: 1.5, floor: this.integrated ? q.scale[1] : 0.6, before: 0, check: 0, shed: [] };
    this.frameNo = 0;
    // what the frame-rate guard settled on last time with this preset and card:
    // starting there avoids a second of slow frames and resolution changes each race
    this.guardKey = `${this.qualityName}|${detectGPU().name}|${cfg.resolution || 1}|t4`;
    const memo = Environment.guardMemo()[this.guardKey];
    if (memo) {
      this.share = Math.min(1, memo.share || 1); // of the best scale, see fit()
      this.dyn.shed = (memo.shed || []).slice();
      this.dyn.cool = 2;
    }
    const was = (name) => this.dyn.shed.includes(name);
    renderer.setPixelRatio(this.basePR);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.info.autoReset = false; // totals cover every pass of a frame, see render()
    this.frameInfo = { calls: 0, triangles: 0, reflectCalls: 0, reflectMs: 0, cpuMs: 0 };
    renderer.toneMapping = THREE.NoToneMapping; // done by the pipeline's last step
    const time = TIMES[cfg.time] || TIMES.golden;
    const weather = WEATHER[cfg.weather] || WEATHER.dry;
    this.time = time; this.weather = weather;
    this.night = time.id === 'night';
    this.look = lookFor(time.id, weather);
    renderer.shadowMap.enabled = !!q.shadow && cfg.shadows !== false && !this.night;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = this.scene = new THREE.Scene();
    // ---------------------------------------------------------------- sky
    const sunDir = new THREE.Vector3();
    const phi = THREE.MathUtils.degToRad(90 - time.sunElevation), theta = THREE.MathUtils.degToRad(time.sunAzimuth);
    sunDir.setFromSphericalCoords(1, phi, theta);
    this.sunDir = sunDir;
    const cloud = weather.cloud;
    const overcast = cloud > 0.7;
    const deck = this.deck = overcast && !this.night ? overcastSky(time.id, cloud, sunDir) : null;
    let fogColor;
    if (deck) {
      // drawn once into a cube map, like the clear sky below
      deck.mesh.scale.setScalar(1000);
      const skyRT = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType });
      const skyScene = new THREE.Scene();
      skyScene.add(deck.mesh);
      new THREE.CubeCamera(1, 3000, skyRT).update(renderer, skyScene);
      scene.background = skyRT.texture;
      fogColor = deck.horizon.clone(); // distance fades into the same grey as the horizon
    } else if (!this.night) {
      const sky = new Sky();
      sky.scale.setScalar(20000);
      const u = sky.material.uniforms;
      // A clear-air sun: a tight, bright forward-scattering halo the way a broadcast
      // camera sees it, rather than a haze that whites out half the sky.
      u.turbidity.value = 2.2 + cloud * 12;
      u.rayleigh.value = time.id === 'golden' ? 2.4 : 1.4;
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
      fogColor = time.id === 'golden' ? new THREE.Color(0xd6b48f) : time.id === 'morning' ? new THREE.Color(0xc3cdd3) : new THREE.Color(0xb8cad8);
    } else {
      fogColor = new THREE.Color(0x0b1020);
      scene.background = new THREE.Color(0x050811);
      const stars = new THREE.Mesh(new THREE.SphereGeometry(9000, 32, 16), new THREE.MeshBasicMaterial({ map: starsTexture(), side: THREE.BackSide, fog: false, color: cloud > 0.7 ? 0x222222 : 0xffffff }));
      scene.add(stars);
      // town light scattered in the haze above the horizon
      const glow = cfg.theme === 'city' ? 1 : 0.45, dome = new THREE.Mesh(new THREE.SphereGeometry(8800, 24, 12, 0, 6.2832, 0, 1.75), new THREE.ShaderMaterial({
        side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { uG: { value: glow * (cloud > 0.7 ? 1.6 : 1) } },
        vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
        fragmentShader: 'varying vec3 vD; uniform float uG; void main(){ vec3 d = normalize( vD ); float h = max( d.y, 0.0 ), a = atan( d.z, d.x ), patchy = 0.8 + 0.2 * sin( a * 3.0 + 1.0 ) * sin( a * 5.0 ); vec3 c = vec3( 0.105, 0.075, 0.058 ) * exp( - h * 9.0 ) * patchy + vec3( 0.018, 0.026, 0.050 ) * exp( - h * 2.2 ) + vec3( 0.004, 0.006, 0.013 ); gl_FragColor = vec4( c * uG, 1.0 ); }',
      })); dome.frustumCulled = false; scene.add(dome);
      const moon = new THREE.Mesh(new THREE.SphereGeometry(120, 24, 16), new THREE.MeshBasicMaterial({ color: 0xe8ecf5, fog: false }));
      moon.position.set(-3000, 2600, 4200);
      scene.add(moon);
    }
    this.fogColor = fogColor;
    this.skyGain = this.sky ? (time.id === 'golden' ? 0.6 : 0.38) : 1;
    const fogDensity = cloud > 0.9 ? 0.0019 : cloud > 0.7 ? 0.0011 : this.night ? 0.0009 : 0.00045;
    scene.fog = new THREE.FogExp2(fogColor, fogDensity);

    // ---------------------------------------------------------------- lights
    const sunColor = time.id === 'golden' ? 0xffc48a : time.id === 'morning' ? 0xffe2c4 : 0xfff4e6;
    // The sky's image-based light is scaled down on rough surfaces (see applyEnv), so
    // the sun carries more of the light: real daylight is mostly direct sun, which is
    // what gives shapes their light and shade instead of a flat, blue-grey wash.
    // Low sun leaves most of the scene in shade, which is lit by the sky: more sky
    // fill at golden hour and in the morning, more direct sun at midday.
    const mix = { noon: { ibl: 0.17, hemi: 0.62, sun: 2.3 }, morning: { ibl: 0.6, hemi: 1.15, sun: 1.7 }, golden: { ibl: 0.65, hemi: 1.35, sun: 2.0 } }[time.id] || { ibl: 0.35, hemi: 0.35, sun: 1 };
    const lightDir = this.lightDir = (sunDir.y > 0.05 ? sunDir.clone() : new THREE.Vector3(-0.4, 0.8, 0.45)).normalize();
    this.shadows = new SunCascades(renderer, renderer.shadowMap.enabled ? SHADOW_LEVELS[q.shadow] : null, {
      color: this.night ? 0x9fb4ff : deck ? deck.sunColor : sunColor, direction: lightDir, quick: this.integrated,
      intensity: this.night ? 0.35 : deck ? deck.sun : (time.id === 'noon' ? 3.2 : 3.0) * (1 - cloud * 0.6) * mix.sun,
    });
    const sun = this.sun = this.shadows.light;
    if (was('shadow detail')) this.shadows.economy();
    scene.add(sun); this.shadows.install(scene);
    const hemi = this.hemi = new THREE.HemisphereLight(this.night ? 0x1a2440 : deck ? deck.hemiSky : time.id === 'golden' ? 0xc4cbe2 : 0xc6d6ea, this.night ? 0x0a0c10 : deck ? 0x62665f : time.id === 'golden' ? 0x80664c : 0x837a68, // light thrown back by sunlit ground
      this.night ? 0.62 : deck ? deck.hemi : mix.hemi + cloud * 0.6);
    scene.add(hemi);

    // image based lighting for reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    if (deck) {
      const s2 = new THREE.Mesh(deck.mesh.geometry, deck.mesh.material); s2.scale.setScalar(90); s2.renderOrder = -1; s2.frustumCulled = false; envScene.add(s2);
      const ground = new THREE.Mesh(new THREE.CircleGeometry(80, 32), new THREE.MeshBasicMaterial({ color: 0x2c302b }));
      ground.rotation.x = -Math.PI / 2; ground.position.y = -2; envScene.add(ground);
    } else if (this.sky) {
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
    this.iblRough = this.night ? 0.35 : deck ? 1 : mix.ibl;
    this.iblGloss = this.night ? 0.35 : 1;
    this.envSeen = new WeakSet();
    this.envSweep = 0;

    // dynamic point lights borrowed by the nearest lamps at night
    this.lampLights = [];
    if (this.night) {
      for (let k = 0; k < q.lights; k++) { const l = new THREE.PointLight(0xffd6a0, this.night ? 150 : 0, 40, 1.7); scene.add(l); this.lampLights.push(l); }
    }

    // ---------------------------------------------------------------- picture
    const blur = cfg.objectBlur === 'on' || (q.velocity && cfg.objectBlur !== 'off' && cfg.objectBlur !== false); // an older save has true or false
    const P = this.pipeline = new Pipeline(renderer, { samples: was('MSAA') ? 0 : q.samples, ao: cfg.ao === false ? 0 : q.ao, mist: q.mist, bloomDiv: cfg.bloom === false ? 0 : q.bloomDiv, bloomLevels: q.bloomLevels, rays: cfg.rays === false ? 0 : q.rays, velocity: blur, cameraBlur: !!cfg.motionBlur, haze: q.haze && cfg.haze !== false, dofTaps: q.dofTaps, temporal: true, slim: !blur && !q.haze });
    P.grade.uSharpen.value *= crisp * 2;
    P.setLook(this.look); P.sunDir.copy(lightDir); P.sunColor.set(sunColor);
    if (q.mist) {
      const M = P.mat.resolve.uniforms, wet = weather.wet > 0;
      M.uMist.value.set(this.look.mist * 0.0042, wet ? 0.10 : 0.30, 0, 0);
      M.uMistColor.value.copy(fogColor).multiplyScalar(this.night ? 1.6 : 0.92); M.uSunColor.value.set(sunColor).multiplyScalar(deck || this.night ? 0 : 0.5);
    }
    if (was('ambient occlusion')) P.on.ao = false; if (was('bloom')) P.on.bloom = false; if (was('sun shafts')) P.on.rays = false; if (was('lens effects')) P.on.velocity = P.on.haze = false;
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
    this.pipeline.setSize(this.w, this.h, this.basePR, scale, this.keep);
  }

  // Frame-rate guard, aiming at 60 fps. When frames run long it sheds cost in
  // the order that hurts the picture least: ambient occlusion, lens effects, MSAA, the
  // share of pixels drawn each frame (temporal upscaling fills in the rest), sun shafts,
  // reflections, shadow work, scenery detail ranges, bloom, and only then sharpness.
  // Render scale comes back up when the GPU timer shows spare time, and each effect once.
  // A new size means new buffers and a short hitch, so after every step down the way up
  // stays closed for a while, twice as long each time.
  adapt(frameMs, enabled = true) {
    const d = this.dyn;
    if (!enabled || !(frameMs > 0) || frameMs > 250) return;
    if (d.fresh) { d.ema = frameMs; d.fresh = false; } else d.ema += (frameMs - d.ema) * 0.08;
    d.saveT = (d.saveT || 0) + frameMs / 1000;
    if (d.saveT > 5) { d.saveT = 0; this.saveGuard(); }
    this.review(frameMs);
    d.cool -= frameMs / 1000; if (d.barred > 0) d.barred -= frameMs / 1000;
    if (d.cool > 0) return;
    const budget = this.budget || 1000 / 60;
    // Only frames that really come late count as overload. The GPU timer confirms how
    // far over budget a late frame is, but alone it proves nothing: a chip with time to
    // spare lowers its clock until the work just fits, and then reads as busy.
    const late = d.ema > budget + 0.8, load = late ? Math.max(d.ema, (d.gpu || 0) * 1.15) : d.ema;
    if (load > budget + 1.5) d.slow += frameMs / 1000; else d.slow = 0;
    // Late frames hide in an average, but not from the eye: when more than one in forty is
    // late for a while and the card is nearly full, the next effect goes as well.
    d.seen = (d.seen || 0) + 1; if (frameMs > budget * 1.25) d.late = (d.late || 0) + 1;
    if (d.seen >= 300) {
      d.rough = (d.late || 0) > d.seen / 40 && (d.gpu || 0) > budget * 0.76 ? (d.rough || 0) + 1 : 0; d.seen = d.late = 0;
      if (d.rough >= 2) { d.rough = 0; const step = this.nextShed(); if (step) { step(); d.check = 0; d.cool = 1.2; return; } }
    }
    // spare time: the GPU timer if there is one, else frames well inside the budget
    const spare = this.timer && d.gpu ? d.gpu < budget * 0.62 && d.ema < budget + 1 : d.ema < budget * 0.85;
    if (spare) d.fast += frameMs / 1000; else d.fast = 0;
    // a scale step that did not make frames faster means the CPU is the limit
    // (draw calls, physics): put the resolution back and stop dropping it
    if (d.check) {
      const prev = d.check; d.check = 0;
      // (with a GPU timer, only when it shows clear headroom: a GPU just inside the
      // budget still misses frames, and giving up here would lock full resolution in)
      const cpuBound = this.timer ? d.gpu > 0 && d.gpu < budget * 0.7 : true;
      if (d.ema > d.before * 0.95 && d.ema > budget + 1.5 && cpuBound) { d.floor = Math.max(d.floor, prev); this.setScale(prev); d.cool = 1.5; return; }
    }
    if (d.slow > (load > budget * 1.6 ? 0.25 : 0.5)) {
      d.slow = 0; d.cool = load > budget * 1.6 ? 0.5 : 1.2;
      // far over budget (an RTX preset on integrated graphics): take two steps at once
      const steps = load > budget * 2.2 ? 2 : 1;
      let did = false;
      for (let k = 0; k < steps; k++) { const step = this.nextShed(); if (!step) break; step(); did = true; if (d.check) break; }
      if (did) { d.gpu = 0; d.fresh = true; return; }
    }
    else if (d.fast > 2 && this.scale < this.top && !(d.barred > 0)) { this.setScale(Math.min(this.top, this.scale * 1.06)); d.fast = 0; d.cool = 1.5; }
    // still time to spare: give back an effect that a busy moment (a full grid) cost us.
    // Each comes back once; if it has to go again it stays off
    else if (d.fast > 4 && this.restore()) { d.fast = 0; d.cool = 3; d.gpu = 0; d.fresh = true; }
  }

  restore() {
    const d = this.dyn, P = this.pipeline, back = {
      'close-up surface detail': () => { scans.fine.value = 1; },
      bloom: () => { P.on.bloom = !!P.f.bloomDiv; }, 'city life': () => this.life?.reduce(1), 'scenery detail': () => this.scenery?.reduce(1), reflections: () => { if (this.reflections) this.reflections.level = 1; },
      'sun shafts': () => { P.on.rays = !!P.f.rays; }, 'lens effects': () => { P.on.velocity = !!P.f.velocity; P.on.haze = !!P.f.haze; }, 'ambient occlusion': () => { P.on.ao = !!P.f.ao; },
    };
    d.tried ??= new Set();
    for (let k = d.shed.length - 1; k >= 0; k--) { const n = d.shed[k]; if (!back[n] || d.tried.has(n)) continue; d.tried.add(n); d.shed.splice(k, 1); back[n](); return n; }
    return null;
  }

  // the automatic preset learns from the race: see autoStep()
  review(frameMs) {
    if (PRESETS.includes(this.cfg.quality) || (this.cfg.gpu && this.cfg.gpu !== 'auto')) return;
    const d = this.dyn, budget = this.budget || 1000 / 60, over = d.shed.length >= 5 && d.ema > budget + 1.5, room = !d.shed.length && this.scale >= this.top && this.timer && d.gpu > 0 && d.gpu < budget * 0.38 && d.ema < budget + 1;
    d.over = over ? (d.over || 0) + frameMs / 1000 : 0; d.room = room ? (d.room || 0) + frameMs / 1000 : 0;
    if (d.over > 15) { autoStep(-1); d.over = -1e9; } else if (d.room > 40 && !autoStep().tried) { autoStep(1); d.room = -1e9; }
  }

  static guardMemo() {
    try { return JSON.parse(localStorage.getItem('horizon-run-gfx-guard') || '{}') || {}; } catch (_) { return {}; }
  }

  saveGuard() {
    const all = Environment.guardMemo(), key = this.guardKey;
    const v = { share: Math.round(this.scale / this.top * 100) / 100, shed: this.dyn.shed };
    if (all[key] && all[key].share === v.share && all[key].shed.join() === v.shed.join()) return;
    all[key] = v;
    try { localStorage.setItem('horizon-run-gfx-guard', JSON.stringify(all)); } catch (_) { /* storage blocked */ }
  }

  // the next way to make frames cheaper, or null when there is nothing left
  nextShed() {
    const d = this.dyn;
    const shed = (name, fn) => () => { fn(); d.shed.push(name); this.downgraded = name; };
    const scaleTo = (lo) => () => { const prev = this.scale; d.hold = Math.min(160, (d.hold || 10) * 2); d.barred = d.hold; this.setScale(Math.max(lo, this.scale * (Math.max(d.ema, d.gpu || 0) > 28 ? 0.82 : 0.9))); d.before = d.ema; d.check = prev; };
    const P = this.pipeline, on = P.on;
    if (on.ao) return shed('ambient occlusion', () => { on.ao = false; P.drop('ao'); });
    if (on.velocity || on.haze) return shed('lens effects', () => { on.velocity = on.haze = false; P.drop('velocity'); P.drop('motion'); P.drop('haze'); P.drop('lens'); });
    if (P.scene.samples > 0) return shed('MSAA', () => P.setSamples(0));
    // temporal upscaling hides a somewhat lower scale well; below that, sharpness is
    // worth more than any effect and goes last
    // (an integrated chip draws few pixels as it is: there the effects go first)
    const mid = this.integrated ? this.top : Math.max(d.floor, 0.58);
    if (this.scale > mid + 0.01) return scaleTo(mid);
    if (on.rays) return shed('sun shafts', () => { on.rays = false; P.drop('raysA'); P.drop('raysB'); });
    if (this.reflections && this.reflections.level > 0.5 && !d.shed.includes('reflections')) return shed('reflections', () => this.reflections.reduce());
    if (this.shadows.castShadow && !this.shadows.cheap) return shed('shadow detail', () => this.shadows.economy());
    if (scans.level > 1 && scans.fine.value) return shed('close-up surface detail', () => { scans.fine.value = 0; });
    if (this.life && !d.shed.includes('city life')) return shed('city life', () => this.life.reduce(0.5));
    if (this.scenery && !d.shed.includes('scenery detail')) return shed('scenery detail', () => this.scenery.reduce(0.62));
    if (on.bloom) return shed('bloom', () => { on.bloom = false; });
    if (this.scale > d.floor + 0.01) return scaleTo(d.floor);
    return null;
  }

  // Procedural scenery joins the frame-rate guard: it can shorten its detail ranges.
  attachScenery(scenery) {
    this.scenery = scenery;
    if (scenery && this.dyn.shed.includes('scenery detail')) scenery.reduce(0.62);
  }

  // traffic and people of Free Roam: the guard can halve them
  attachLife(life) { this.life = life; if (life && this.dyn.shed.includes('city life')) life.reduce(0.5); }

  // An integrated chip has a number of pixels to spend, not a share of the screen
  fit(w, h) {
    const now = this.scale / this.top, all = w * h * this.basePR ** 2; this.keep = this.integrated ? Math.min(1, Math.sqrt(1.05e6 / all)) : 1; if (this.keep > 0.97) this.keep = 1;
    if (!this.integrated || !this.q.draw) { this.scale = Math.max(this.dyn.floor, this.top * (this.share ?? now)); this.share = undefined; return; }
    this.top = Math.min(this.q.scale[0], Math.max(this.q.scale[1], Math.sqrt(this.q.draw / all))); this.dyn.floor = Math.min(this.top, Math.max(this.q.scale[1], this.top * 0.85));
    this.scale = Math.max(this.dyn.floor, this.top * (this.share ?? now)); this.share = undefined;
  }

  resize(w, h, camera) {
    this.w = w; this.h = h; this.fit(w, h);
    this.renderer.setSize(w, h, false);
    this.pipeline.setSize(w, h, this.basePR, this.scale, this.keep);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  followShadow(target) { this.shadows.focus.copy(target); this.pipeline.ground = target.y; }

  placeLamps(lamps, pos) {
    if (!this.lampLights.length || !lamps || !lamps.length) return;
    const sorted = lamps.map((l) => [l.distanceToSquared(pos), l]).sort((a, b) => a[0] - b[0]);
    this.lampLights.forEach((L, k) => { if (sorted[k]) L.position.copy(sorted[k][1]); });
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

  // Live reflections for a car: every glossy material reads the probe around the player.
  reflect(root, texture, force = false) {
    root.traverse((o) => {
      if (!o.isMesh) return;
      for (const m of [].concat(o.material)) {
        if (!m?.isMeshStandardMaterial || this.envSeen.has(m)) continue;
        const gloss = m.clearcoat > 0.3 ? 1 : Math.min(1, Math.max(0, (0.65 - m.roughness) / 0.4)); if (gloss < 0.2 && !force) continue;
        this.envSeen.add(m); m.envMap = texture; m.envMapIntensity = (m.userData.envBase ??= m.envMapIntensity ?? 1) * (force ? 1 : this.iblRough + (1 - this.iblRough) * gloss); m.needsUpdate = true;
      }
    });
  }

  render(camera, fx = {}) {
    if (--this.envSweep <= 0) { this.applyEnv(); this.envSweep = 90; }
    this.frameNo++;
    this.renderer.info.reset();
    this.beginGpuTimer();
    const I = this.frameInfo, R = this.renderer.info.render, t0 = performance.now();
    // places of everything, once for all passes of this frame
    this.scene.matrixWorldAutoUpdate = true; this.scene.updateMatrixWorld(); this.scene.matrixWorldAutoUpdate = false;
    if (this.fleet) { camera.updateMatrixWorld(); this.fleet.view(camera); if (this.fleet.casts) this.fleet.fillShadows(); }
    if (this.reflections) this.reflections.update(this, camera, fx);
    I.reflectCalls = R.calls; I.reflectMs += (performance.now() - t0 - I.reflectMs) * 0.1;
    this.shadows.crowded = !!(this.reflections?.drew || this.scenery?.busy); this.shadows.arm();
    this.pipeline.render(this.scene, camera, fx);
    I.calls = R.calls; I.triangles = R.triangles; I.cpuMs += (performance.now() - t0 - I.cpuMs) * 0.1;
    this.endGpuTimer();
  }
}
