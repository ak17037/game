import * as THREE from 'three';

/*
 * Zero-light Matcap + Ground Bounce material (from the spec).
 *
 * Extensions (all behind #ifdefs / defaults that keep spec behaviour):
 *  - vertex colours (USE_COLOR) and per-instance colours (USE_INSTANCING_COLOR) multiply the tint
 *  - scene fog (USE_FOG) so instanced props melt into the atmosphere
 *  - uWind: GPU foliage sway, weighted by local height (0 = off)
 * The matcap itself is baked at runtime from the real sun + sky (see world/matcapBaker.js),
 * so props match the PBR-lit cars and road without any real-time lights.
 */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWind;

  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;
  varying vec3 vTintColor;

  #include <fog_pars_vertex>

  void main() {
    vec4 localPos = vec4(position, 1.0);
    vec3 localNormal = normal;

    vTintColor = vec3(1.0);
    #ifdef USE_COLOR
      vTintColor *= color.rgb;
    #endif
    #ifdef USE_INSTANCING_COLOR
      vTintColor *= instanceColor;
    #endif

    if (uWind > 0.0) {
      float sway = max(position.y - 1.2, 0.0) * uWind;
      vec3 inst = vec3(0.0);
      #ifdef USE_INSTANCING
        inst = instanceMatrix[3].xyz;
      #endif
      float ph = uTime * 1.6 + inst.x * 0.37 + inst.z * 0.21;
      localPos.x += sin(ph) * sway * 0.06 + sin(ph * 2.7) * sway * 0.015;
      localPos.z += cos(ph * 0.8) * sway * 0.04;
    }

    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localNormal = mat3(instanceMatrix) * localNormal;
    #endif

    vec4 worldPos = modelMatrix * localPos;
    vec4 mvPos = viewMatrix * worldPos;

    vWorldPosition = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
    vViewPosition = -mvPos.xyz;
    vViewNormal = normalize(mat3(viewMatrix) * vWorldNormal);

    gl_Position = projectionMatrix * mvPos;

    vec4 mvPosition = mvPos;
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMatcap;
  uniform vec3 uTint;
  uniform vec3 uBounceColor;
  uniform float uBounceHeight;
  uniform float uBounceIntensity;
  uniform float uReveal; // 0..1 optional global pop-in uniform
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uTranslucency;

  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;
  varying vec3 vTintColor;

  #include <fog_pars_fragment>

  void main() {
    // Distortion-free view-aligned Matcap UV projection
    vec3 viewDir = normalize(vViewPosition);
    vec3 x = normalize(vec3(viewDir.z, 0.0, -viewDir.x) + vec3(0.0, 0.0, 0.0001));
    vec3 y = cross(viewDir, x);
    vec3 n = normalize(vViewNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec2 matcapUv = vec2(dot(x, n), dot(y, n)) * 0.495 + 0.5;

    vec3 baseColor = texture2D(uMatcap, matcapUv).rgb * uTint * vTintColor;

    // Ground bounce illumination (strongest near y = 0 on downward/side-facing surfaces)
    float heightMask = 1.0 - smoothstep(0.0, max(uBounceHeight, 0.001), vWorldPosition.y);
    float normalMask = smoothstep(0.45, -0.75, normalize(vWorldNormal).y);
    float bounce = heightMask * normalMask * uBounceIntensity;

    vec3 finalColor = mix(baseColor, uBounceColor * vTintColor, clamp(bounce, 0.0, 0.85));

    // Backlit leaves glow: light scattering through foliage when looking toward the sun
    if (uTranslucency > 0.0) {
      vec3 V = normalize(cameraPosition - vWorldPosition);
      float back = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 3.0);
      float edge = 0.55 + 0.45 * (1.0 - abs(n.z));
      finalColor += uTint * vTintColor * uSunColor * back * edge * uTranslucency;
    }

    gl_FragColor = vec4(finalColor, uReveal);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

/**
 * Reusable zero-light Matcap + Ground Bounce material.
 * Compatible with Mesh and InstancedMesh.
 */
export function createMatcapBounceMaterial({
  matcapTexture,
  tint = '#ffffff',
  bounceColor = '#ff5a36',
  bounceHeight = 2.5,
  bounceIntensity = 0.55,
  transparent = false,
  vertexColors = false,
  fog = false,
  wind = 0,
} = {}) {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent,
    vertexColors,
    fog,
    uniforms: THREE.UniformsUtils.merge([
      fog ? THREE.UniformsLib.fog : {},
      {
        uMatcap: { value: matcapTexture },
        uTint: { value: new THREE.Color(tint) },
        uBounceColor: { value: new THREE.Color(bounceColor) },
        uBounceHeight: { value: bounceHeight },
        uBounceIntensity: { value: bounceIntensity },
        uReveal: { value: 1.0 },
        uTime: { value: 0 },
        uWind: { value: wind },
        uSunDir: { value: new THREE.Vector3(0, 1, 0) },
        uSunColor: { value: new THREE.Color(1, 1, 1) },
        uTranslucency: { value: 0 },
      },
    ]),
  });
}
