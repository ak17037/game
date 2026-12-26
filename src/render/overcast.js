// Cloud-deck sky and light levels for overcast and rain. The clear-air scattering
// model only knows a sun shining through haze: turned up to "cloudy" it puts a huge
// bright halo in the sky, and in every reflection. Under a closed deck the light is
// even and grey, comes from the whole sky, and the sun is only a paler patch.
import * as THREE from 'three';

// Linear radiance of the sky at the horizon and overhead, and the pale patch
// where the sun sits behind the deck.
const LOOK = {
  morning: { horizon: [0.42, 0.45, 0.49], zenith: [0.30, 0.33, 0.37], glow: [0.20, 0.18, 0.14] },
  noon:    { horizon: [0.50, 0.53, 0.56], zenith: [0.38, 0.41, 0.45], glow: [0.14, 0.14, 0.13] },
  golden:  { horizon: [0.40, 0.38, 0.38], zenith: [0.27, 0.28, 0.32], glow: [0.30, 0.19, 0.10] },
};

export function overcastSky(timeId, cloud, sunDir) {
  const look = LOOK[timeId] || LOOK.noon;
  const rain = cloud > 0.9;
  const dim = rain ? 0.8 : 1;
  const horizon = new THREE.Color().setRGB(...look.horizon.map((v) => v * dim));
  const zenith = new THREE.Color().setRGB(...look.zenith.map((v) => v * dim));
  const glow = new THREE.Color().setRGB(...look.glow.map((v) => v * (rain ? 0.5 : 1)));
  const material = new THREE.ShaderMaterial({
    name: 'OvercastSky', side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false,
    uniforms: {
      uHorizon: { value: horizon }, uZenith: { value: zenith }, uGlow: { value: glow },
      uSun: { value: sunDir.clone() }, uRelief: { value: rain ? 0.34 : 0.42 },
    },
    vertexShader: `varying vec3 vDir;
    void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vDir;
    uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uGlow; uniform vec3 uSun; uniform float uRelief;
    float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float a = 0.5, s = 0.0;
      for (int k = 0; k < 5; k++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
      return s;
    }
    void main() {
      vec3 d = normalize(vDir);
      float y = max(d.y, 0.0);
      vec3 c = mix(uHorizon, uZenith, pow(y, 0.55));
      c += uGlow * pow(max(dot(d, normalize(vec3(uSun.x, max(uSun.y, 0.12), uSun.z))), 0.0), 5.0);
      // the deck seen from below: rolls get thinner and fade into haze towards the horizon
      vec2 uv = d.xz / (y + 0.14) * 1.5;
      float n = fbm(uv + 0.8 * fbm(uv * 0.6 + 7.0));
      c *= 1.0 + uRelief * (n - 0.48) * 2.0 * smoothstep(0.02, 0.3, y);
      gl_FragColor = vec4(c, 1.0);
    }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), material);
  mesh.frustumCulled = false;
  return {
    mesh, horizon,
    exposure: 1.1,
    // what is left of the direct sun: enough for a soft hint of shadow, less in rain
    sun: rain ? 0.4 : 1.1,
    sunColor: timeId === 'golden' ? 0xffe2c8 : 0xf4f5f4,
    // fill from the whole deck; matt surfaces such as asphalt get nearly all their light here
    hemi: rain ? 2.2 : 4,
    hemiSky: timeId === 'golden' ? 0xc4c3c8 : 0xc0c8d0,
  };
}
