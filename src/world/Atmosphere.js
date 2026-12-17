import * as THREE from 'three';
import { createSky, SKY_UNIFORMS } from '../shaders/skyShader.js';

/*
 * Time-of-day × weather lighting director.
 * Every look is a flat preset; switching blends all values over ~2.5 s so
 * changes happen live and seamlessly. When a blend settles, the image-based
 * lighting (PMREM sky probe) and the prop matcap are re-baked to match.
 */

const TIME = {
  'GOLDEN HOUR': {
    zenith: '#1f4f93', horizon: '#e9b98c', ground: '#4a4636', sunDir: [-0.42, 0.13, 1], sunColor: '#ffc994',
    sunI: 3.1, disc: 22, glow: 0.9, hemiSky: '#9cb4d2', hemiGround: '#5c4d36', hemiI: 0.5, fogColor: '#c9a988',
    fog: 0.0013, clouds: 0.42, cloudLit: '#ffe1bf', cloudShade: '#8d7f8c', stars: 0, exposure: 1.0, lamps: 0,
    deep: '#123a4a', shallow: '#3a9f96', rock: '#6c6866', bounce: '#6a5a34', tint: [1.03, 0.99, 0.94], env: 1,
  },
  NOON: {
    zenith: '#2766b8', horizon: '#bcd7ec', ground: '#5a6350', sunDir: [0.32, 0.9, 0.28], sunColor: '#fff5e6',
    sunI: 3.5, disc: 14, glow: 0.55, hemiSky: '#b6d0ee', hemiGround: '#6a6853', hemiI: 0.65, fogColor: '#b9cfdf',
    fog: 0.0012, clouds: 0.36, cloudLit: '#ffffff', cloudShade: '#a5b0c0', stars: 0, exposure: 0.92, lamps: 0,
    deep: '#0d4258', shallow: '#33b0a6', rock: '#7c8583', bounce: '#56642e', tint: [1, 1, 1], env: 1,
  },
  NIGHT: {
    zenith: '#02050c', horizon: '#141d33', ground: '#07090d', sunDir: [0.38, 0.42, 0.82], sunColor: '#9fb7ff',
    sunI: 0.42, disc: 5, glow: 0.35, hemiSky: '#27355a', hemiGround: '#0c1016', hemiI: 0.4, fogColor: '#0f1626',
    fog: 0.0021, clouds: 0.3, cloudLit: '#25314c', cloudShade: '#0b101d', stars: 1, exposure: 1.2, lamps: 1,
    deep: '#040b14', shallow: '#0a2630', rock: '#1b2330', bounce: '#2a2010', tint: [0.94, 0.98, 1.07], env: 0.6,
  },
};

const WEATHER = {
  CLEAR: { clouds: 0, sunMul: 1, discMul: 1, glowMul: 1, grey: 0, dark: 0, fogMul: 1, wet: 0, rain: 0 },
  OVERCAST: { clouds: 0.85, sunMul: 0.35, discMul: 0.08, glowMul: 0.35, grey: 0.55, dark: 0.12, fogMul: 1.5, wet: 0, rain: 0 },
  RAIN: { clouds: 1, sunMul: 0.2, discMul: 0, glowMul: 0.15, grey: 0.7, dark: 0.3, fogMul: 2.6, wet: 1, rain: 1 },
};

const GREY = new THREE.Color('#8b949b');
const COLOR_KEYS = ['zenith', 'horizon', 'ground', 'sunColor', 'hemiSky', 'hemiGround', 'fogColor', 'cloudLit', 'cloudShade', 'deep', 'shallow', 'rock', 'bounce'];
const NUM_KEYS = ['sunI', 'disc', 'glow', 'hemiI', 'fog', 'clouds', 'stars', 'exposure', 'lamps', 'wet', 'rain', 'env'];

function makeState() {
  const s = { sunDir: new THREE.Vector3(), tint: new THREE.Vector3() };
  for (const k of COLOR_KEYS) s[k] = new THREE.Color();
  for (const k of NUM_KEYS) s[k] = 0;
  return s;
}

function resolve(time, weather, out) {
  const t = TIME[time] || TIME['GOLDEN HOUR'];
  const w = WEATHER[weather] || WEATHER.CLEAR;
  for (const k of COLOR_KEYS) out[k].set(t[k]);
  out.sunDir.set(...t.sunDir).normalize();
  out.tint.set(...t.tint);
  out.sunI = t.sunI * w.sunMul;
  out.disc = t.disc * w.discMul;
  out.glow = t.glow * w.glowMul;
  out.hemiI = t.hemiI * (1 + w.grey * 0.35);
  out.fog = t.fog * w.fogMul;
  out.clouds = Math.max(t.clouds, w.clouds);
  out.stars = t.stars * (1 - w.clouds);
  out.exposure = t.exposure;
  out.lamps = t.lamps;
  out.wet = w.wet;
  out.rain = w.rain;
  out.env = t.env;
  // Weather greys + darkens the palette, keeping night dark
  const greyAmt = w.grey * (time === 'NIGHT' ? 0.25 : 1);
  for (const k of ['zenith', 'horizon', 'fogColor', 'cloudLit', 'cloudShade', 'hemiSky', 'deep', 'shallow']) {
    out[k].lerp(GREY, greyAmt * (k === 'cloudShade' ? 0.4 : 0.75)).multiplyScalar(1 - w.dark);
  }
  out.sunColor.lerp(GREY, greyAmt * 0.5);
  return out;
}

export class Atmosphere {
  constructor({ renderer, scene, lights, world, ocean, mountains, post, floor }) {
    this.renderer = renderer;
    this.scene = scene;
    this.lights = lights;
    this.world = world;
    this.ocean = ocean;
    this.mountains = mountains;
    this.post = post;
    this.floor = floor;

    this.skyUniforms = SKY_UNIFORMS();
    this.sky = createSky(this.skyUniforms);
    scene.add(this.sky.mesh);
    scene.fog = new THREE.FogExp2('#ffffff', 0.002);

    this.current = makeState();
    this.from = makeState();
    this.to = makeState();
    this.t = 1;
    this.duration = 2.6;
    this.listeners = new Set();

    // Probe scene for PMREM: same sky material + a ground disc for a believable horizon
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    this.envSky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), this.sky.material);
    this.envGroundMat = new THREE.MeshBasicMaterial({ color: '#333' });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(48, 32).rotateX(-Math.PI / 2), this.envGroundMat);
    disc.position.y = -2.5;
    this.envScene.add(this.envSky, disc);
    this.envRT = null;

    // Matcap bake rig (lit sphere seen from the typical chase angle)
    this.matcapRT = new THREE.WebGLRenderTarget(256, 256, { type: THREE.HalfFloatType });
    this.matcapScene = new THREE.Scene();
    this.matcapSun = new THREE.DirectionalLight('#fff', 1);
    this.matcapHemi = new THREE.HemisphereLight('#fff', '#000', 0.5);
    // Soft key from the viewer's side so backlit props keep their form (sky bounce)
    this.matcapFill = new THREE.DirectionalLight('#fff', 0.8);
    this.matcapFill.position.set(0.35, 0.6, -1);
    this.matcapScene.add(this.matcapFill);
    this.matcapScene.add(
      new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.82, metalness: 0 })),
      this.matcapSun, this.matcapHemi
    );
    const r = 1 / 0.99;
    this.matcapCam = new THREE.OrthographicCamera(-r, r, r, -r, 0.1, 20);
    const pitch = THREE.MathUtils.degToRad(9);
    this.matcapCam.position.set(0, Math.sin(pitch) * 6, -Math.cos(pitch) * 6);
    this.matcapCam.lookAt(0, 0, 0);
  }

  get matcap() {
    return this.matcapRT.texture;
  }

  onChange(fn) {
    this.listeners.add(fn);
  }

  /** Jump immediately (used on boot) */
  set(time, weather) {
    resolve(time, weather, this.to);
    this._copy(this.to, this.current);
    this.t = 1;
    this._apply();
    this.bake();
  }

  /** Blend to a new look */
  transition(time, weather, duration = 2.6) {
    this._copy(this.current, this.from);
    resolve(time, weather, this.to);
    this.duration = duration;
    this.t = 0;
  }

  _copy(a, b) {
    for (const k of COLOR_KEYS) b[k].copy(a[k]);
    for (const k of NUM_KEYS) b[k] = a[k];
    b.sunDir.copy(a.sunDir);
    b.tint.copy(a.tint);
  }

  update(dt, elapsed, focus) {
    this.skyUniforms.uTime.value = elapsed;
    this.ocean.uniforms.uTime.value = elapsed;
    // Sky/water/mountains ride with the camera
    if (focus) {
      this.sky.mesh.position.copy(focus);
      this.ocean.mesh.position.x = focus.x;
      this.ocean.mesh.position.z = focus.z;
      this.mountains.mesh.position.x = focus.x;
      this.mountains.mesh.position.z = focus.z;
    }
    if (this.t >= 1) return;
    this.t = Math.min(1, this.t + dt / this.duration);
    const e = this.t < 0.5 ? 4 * this.t ** 3 : 1 - (-2 * this.t + 2) ** 3 / 2;
    const c = this.current;
    for (const k of COLOR_KEYS) c[k].lerpColors(this.from[k], this.to[k], e);
    for (const k of NUM_KEYS) c[k] = this.from[k] + (this.to[k] - this.from[k]) * e;
    c.sunDir.lerpVectors(this.from.sunDir, this.to.sunDir, e).normalize();
    c.tint.lerpVectors(this.from.tint, this.to.tint, e);
    this._apply();
    if (this.t >= 1) this.bake();
  }

  _apply() {
    const c = this.current;
    const u = this.skyUniforms;
    u.uZenith.value.copy(c.zenith);
    u.uHorizon.value.copy(c.horizon);
    u.uGround.value.copy(c.ground);
    u.uSunDir.value.copy(c.sunDir);
    u.uSunColor.value.copy(c.sunColor);
    u.uSunDisc.value = c.disc;
    u.uGlow.value = c.glow;
    u.uCloudCover.value = c.clouds;
    u.uCloudLit.value.copy(c.cloudLit);
    u.uCloudShade.value.copy(c.cloudShade);
    u.uStars.value = c.stars;

    this.scene.fog.color.copy(c.fogColor);
    this.scene.fog.density = c.fog;

    const { sun, hemi } = this.lights;
    sun.position.copy(c.sunDir).multiplyScalar(100);
    sun.color.copy(c.sunColor);
    sun.intensity = c.sunI;
    hemi.color.copy(c.hemiSky);
    hemi.groundColor.copy(c.hemiGround);
    hemi.intensity = c.hemiI;
    this.scene.environmentIntensity = c.env;

    this.renderer.toneMappingExposure = c.exposure;
    this.ocean.uniforms.uDeep.value.copy(c.deep);
    this.ocean.uniforms.uShallow.value.copy(c.shallow);
    this.ocean.uniforms.uRough.value = c.rain * 0.8;
    this.mountains.uniforms.uRock.value.copy(c.rock);
    this.mountains.uniforms.uHaze.value = 0.75 + c.rain * 0.2;
    if (this.world) {
      this.world.setConditions({ lamps: c.lamps, wet: c.wet });
      const fu = this.world.foliageMat.uniforms;
      fu.uBounceColor.value.copy(c.bounce);
      fu.uSunDir.value.copy(c.sunDir);
      fu.uSunColor.value.copy(c.sunColor).multiplyScalar(c.sunI * 0.32);
      fu.uTranslucency.value = 1;
    }
    this.post.uniforms.uTint.value.set(c.tint.x, c.tint.y, c.tint.z);
    if (this.floor) {
      const h = '#' + c.horizon.getHexString();
      const z = '#' + c.zenith.getHexString();
      this.floor.setColors(h, h, z, z);
    }
    this.listeners.forEach((fn) => fn(c));
  }

  /** Re-bake image-based lighting and the prop matcap from the current sky. */
  bake() {
    const c = this.current;
    this.envGroundMat.color.copy(c.ground).lerp(c.hemiGround, 0.5);
    const old = this.envRT;
    this.envRT = this.pmrem.fromScene(this.envScene, 0.015, 0.1, 200);
    this.scene.environment = this.envRT.texture;
    if (old) old.dispose();

    this.matcapScene.environment = this.envRT.texture;
    this.matcapScene.environmentIntensity = c.env;
    this.matcapSun.position.copy(c.sunDir);
    this.matcapSun.color.copy(c.sunColor);
    this.matcapSun.intensity = c.sunI;
    this.matcapHemi.color.copy(c.hemiSky);
    this.matcapHemi.groundColor.copy(c.hemiGround);
    this.matcapHemi.intensity = c.hemiI * 1.4;
    this.matcapFill.color.copy(c.sunColor).lerp(c.hemiSky, 0.5);
    this.matcapFill.intensity = 0.35 + c.sunI * 0.28;
    const prev = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.matcapRT);
    this.renderer.clear();
    this.renderer.render(this.matcapScene, this.matcapCam);
    this.renderer.setRenderTarget(prev);
  }
}
