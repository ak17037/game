import * as THREE from 'three';

/*
 * Physically-flavoured sky dome: horizon→zenith gradient, sun disc + Mie glow,
 * animated FBM cloud deck lit from the sun, night star field, dithered output.
 * Rendered at the far plane (no depth writes), so it costs one full-screen pass.
 * Shares `SKY_GLSL` with the ocean shader so reflections match the sky exactly.
 */

export const SKY_UNIFORMS = () => ({
  uZenith: { value: new THREE.Color() },
  uHorizon: { value: new THREE.Color() },
  uGround: { value: new THREE.Color() },
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uSunColor: { value: new THREE.Color() },
  uSunDisc: { value: 20 },
  uGlow: { value: 1 },
  uCloudCover: { value: 0.4 },
  uCloudLit: { value: new THREE.Color() },
  uCloudShade: { value: new THREE.Color() },
  uStars: { value: 0 },
  uTime: { value: 0 },
});

export const SKY_GLSL = /* glsl */ `
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunDisc;
  uniform float uGlow;

  vec3 skyGradient(vec3 dir) {
    float h = dir.y;
    float up = pow(clamp(h, 0.0, 1.0), 0.36);
    vec3 col = mix(uHorizon, uZenith, up);
    // Thin bright band right at the horizon line
    col += uHorizon * 0.18 * exp(-abs(h) * 28.0);
    col = mix(col, uGround, smoothstep(0.0, -0.12, h));
    float sd = max(dot(dir, uSunDir), 0.0);
    col += uSunColor * (pow(sd, 8.0) * 0.3 + pow(sd, 64.0) * 0.9) * uGlow;
    return col;
  }

  vec3 sunDisc(vec3 dir, float size) {
    float sd = dot(dir, uSunDir);
    return uSunColor * smoothstep(cos(size * 1.25), cos(size), sd) * uSunDisc;
  }
`;

const vertexShader = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vDir = world.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * world;
    gl_Position.z = gl_Position.w; // pin to far plane
  }
`;

const fragmentShader = /* glsl */ `
  ${SKY_GLSL}
  uniform float uCloudCover;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudShade;
  uniform float uStars;
  uniform float uTime;
  varying vec3 vDir;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { s += noise(p) * a; p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
    return s;
  }

  void main() {
    vec3 dir = normalize(vDir);
    vec3 col = skyGradient(dir);
    float h = dir.y;

    // Stars (night)
    if (uStars > 0.001 && h > 0.0) {
      vec2 sp = vec2(atan(dir.z, dir.x) * 220.0, h * 360.0);
      vec2 cell = floor(sp);
      float rnd = hash(cell);
      if (rnd > 0.9965) {
        vec2 f = fract(sp) - 0.5;
        float tw = 0.6 + 0.4 * sin(uTime * (2.0 + rnd * 6.0) + rnd * 40.0);
        col += vec3(0.9, 0.95, 1.0) * smoothstep(0.35, 0.0, length(f)) * tw * uStars * 2.5 * smoothstep(0.0, 0.25, h);
      }
    }

    // Sun / moon disc (HDR → feeds bloom)
    col += sunDisc(dir, 0.012);

    // Cloud deck projected on a plane above the camera
    if (h > 0.0 && uCloudCover > 0.01) {
      vec2 uv = dir.xz / (h + 0.12) * 0.75 + vec2(uTime * 0.006, uTime * 0.002);
      float n = fbm(uv);
      float c = smoothstep(1.0 - uCloudCover, 1.0 - uCloudCover + 0.32, n);
      float thick = smoothstep(0.35, 0.9, n);
      float sd = max(dot(dir, uSunDir), 0.0);
      vec3 cloud = mix(uCloudLit, uCloudShade, thick * 0.8);
      cloud += uSunColor * pow(sd, 6.0) * (1.0 - thick) * 0.9; // silver lining
      c *= smoothstep(0.0, 0.16, h);
      col = mix(col, cloud, c * 0.92);
    }

    // Dither to kill banding in the gradient
    col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createSky(uniforms = SKY_UNIFORMS()) {
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -999;
  return { mesh, material, uniforms };
}
