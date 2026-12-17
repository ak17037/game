import * as THREE from 'three';
import { SKY_GLSL } from './skyShader.js';
import { SEA_LEVEL } from '../world/Track.js';

/*
 * Ocean: multi-octave analytic wave normals, Fresnel sky reflection (same sky
 * function as the dome), HDR sun glitter for bloom, depth-tinted colour and a
 * shoreline foam band computed from the analytic beach profile.
 */

const vertexShader = /* glsl */ `
  varying vec3 vWorld;
  #include <fog_pars_vertex>
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */ `
  ${SKY_GLSL}
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform float uRough;
  varying vec3 vWorld;
  #include <fog_pars_fragment>

  float centerX(float s) {
    return sin(s * 0.0032) * 17.0 + sin(s * 0.00125 + 1.4) * 13.0 + sin(s * 0.008) * 2.2;
  }
  float beach(float d) {
    return -smoothstep(14.0, 72.0, d) * 7.5 - smoothstep(6.8, 9.0, d) * 0.25;
  }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  // Sum of directional waves → analytic gradient
  vec2 waveGrad(vec2 p, float t) {
    vec2 g = vec2(0.0);
    vec2 d1 = normalize(vec2(0.8, 0.6));  g += d1 * cos(dot(p, d1) * 0.21 + t * 1.10) * 0.21 * 0.30;
    vec2 d2 = normalize(vec2(-0.4, 1.0)); g += d2 * cos(dot(p, d2) * 0.37 + t * 1.45) * 0.37 * 0.16;
    vec2 d3 = normalize(vec2(1.0, -0.2)); g += d3 * cos(dot(p, d3) * 0.83 + t * 2.10) * 0.83 * 0.06;
    vec2 d4 = normalize(vec2(-0.7, -0.6));g += d4 * cos(dot(p, d4) * 1.70 + t * 2.90) * 1.70 * 0.025;
    vec2 d5 = normalize(vec2(0.2, 0.9));  g += d5 * cos(dot(p, d5) * 3.10 + t * 3.70) * 3.10 * 0.010;
    return g;
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorld);
    float dist = length(cameraPosition - vWorld);
    vec2 g = waveGrad(vWorld.xz, uTime);
    // micro ripples fade with distance to avoid shimmer
    float micro = 1.0 - smoothstep(30.0, 220.0, dist);
    g += (vec2(noise(vWorld.xz * 1.7 + uTime * 0.9), noise(vWorld.zx * 1.9 - uTime * 0.8)) - 0.5) * 0.35 * micro;
    g *= mix(1.0, 0.35, smoothstep(80.0, 900.0, dist));
    vec3 N = normalize(vec3(-g.x, 1.0, -g.y));

    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    vec3 refl = skyGradient(R);
    // Sun glitter (HDR)
    float sd = max(dot(R, uSunDir), 0.0);
    vec3 glitter = uSunColor * (pow(sd, 900.0) * 60.0 + pow(sd, 120.0) * 1.2) * uSunDisc / 20.0;

    // Depth from analytic beach profile → shallow turquoise near shore, foam band
    float d = max(centerX(vWorld.z) - vWorld.x, 0.0);
    float depth = ${SEA_LEVEL.toFixed(2)} - beach(d);
    float shallow = 1.0 - smoothstep(0.0, 4.5, depth);
    vec3 body = mix(uDeep, uShallow, shallow * 0.85);
    body *= 0.75 + 0.25 * max(dot(N, uSunDir), 0.0);

    vec3 col = mix(body, refl, fres) + glitter * (1.0 - uRough);
    float foamN = noise(vWorld.xz * 0.9 + vec2(uTime * 0.4, 0.0)) * 0.6 + noise(vWorld.xz * 3.1 - uTime * 0.3) * 0.4;
    float surge = 0.5 + 0.5 * sin(uTime * 0.9 + vWorld.z * 0.05);
    float foam = (1.0 - smoothstep(0.0, 0.35 + surge * 0.35, depth)) * smoothstep(0.35, 0.65, foamN);
    col = mix(col, vec3(0.85, 0.9, 0.92) * (uHorizon * 0.6 + 0.4), foam * 0.8);

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

export function createOcean(skyUniforms) {
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color('#0b3a4a') },
    uShallow: { value: new THREE.Color('#2aa39c') },
    uRough: { value: 0 },
  }]);
  // Share sky uniforms by reference so reflections always match the dome
  for (const k of ['uZenith', 'uHorizon', 'uGround', 'uSunDir', 'uSunColor', 'uSunDisc', 'uGlow']) {
    uniforms[k] = skyUniforms[k];
  }
  const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms, fog: true });
  const geo = new THREE.PlaneGeometry(9000, 9000, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.y = SEA_LEVEL;
  mesh.frustumCulled = false;
  return { mesh, material, uniforms };
}
