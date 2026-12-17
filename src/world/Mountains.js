import * as THREE from 'three';
import { fbm2 } from './Track.js';

/*
 * Far ranges: three concentric ridge rings that ride with the camera (true
 * "at infinity" parallax), shaded by sun rim light and graded into the sky
 * with per-layer aerial perspective. 1 draw call.
 */

const vertexShader = /* glsl */ `
  attribute float aLayer;
  varying float vLayer;
  varying float vHeight;
  varying vec3 vNormalW;
  varying vec3 vDir;
  void main() {
    vLayer = aLayer;
    vHeight = position.y;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vDir = normalize(world.xyz - cameraPosition);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uHorizon;
  uniform vec3 uZenith;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uRock;
  uniform float uHaze;
  varying float vLayer;
  varying float vHeight;
  varying vec3 vNormalW;
  varying vec3 vDir;
  void main() {
    vec3 n = normalize(vNormalW);
    float lit = max(dot(n, uSunDir), 0.0);
    vec3 base = uRock * (0.45 + 0.75 * lit) + uSunColor * pow(lit, 3.0) * 0.08;
    // snow / pale caps on the tallest peaks of the far ring
    base = mix(base, vec3(0.75, 0.78, 0.82) * (0.5 + 0.6 * lit), smoothstep(260.0, 340.0, vHeight) * step(1.5, vLayer));
    float haze = clamp(uHaze * (0.42 + vLayer * 0.22) + (1.0 - smoothstep(0.0, 120.0, vHeight)) * 0.18, 0.0, 0.95);
    vec3 col = mix(base, uHorizon, haze);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export function createMountains(skyUniforms) {
  const positions = [];
  const layers = [];
  const indices = [];
  const rings = [
    { r: 1700, h: 140, seg: 220, seed: 1 },
    { r: 2300, h: 230, seg: 220, seed: 7 },
    { r: 3100, h: 360, seg: 240, seed: 13 },
  ];
  let base = 0;
  rings.forEach((ring, li) => {
    for (let i = 0; i <= ring.seg; i++) {
      const a = (i / ring.seg) * Math.PI * 2;
      const x = Math.sin(a);
      const z = Math.cos(a);
      // Ocean is to -X: keep that arc low (distant headlands only)
      const seaward = Math.max(0, -x);
      const n = fbm2(Math.cos(a) * 3 + ring.seed, Math.sin(a) * 3 - ring.seed, 5);
      const peak = Math.pow(n, 1.6) * ring.h * 2.1 * (1 - seaward * 0.82) + 6;
      positions.push(x * ring.r, -30, z * ring.r);
      positions.push(x * ring.r * 0.985, peak, z * ring.r * 0.985);
      layers.push(li, li);
      if (i < ring.seg) {
        const k = base + i * 2;
        indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
      }
    }
    base += (ring.seg + 1) * 2;
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('aLayer', new THREE.Float32BufferAttribute(layers, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const uniforms = {
    uHorizon: skyUniforms.uHorizon,
    uZenith: skyUniforms.uZenith,
    uSunDir: skyUniforms.uSunDir,
    uSunColor: skyUniforms.uSunColor,
    uRock: { value: new THREE.Color('#5d6a66') },
    uHaze: { value: 0.8 },
  };
  const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms, side: THREE.DoubleSide, fog: false });
  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -900;
  return { mesh, material, uniforms };
}
