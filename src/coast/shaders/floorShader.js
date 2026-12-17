import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    // Render as screen-aligned full-viewport background plane (zero overdraw, never clips)
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uGradientMap;
  varying vec2 vUv;

  // Lightweight screen-space hash to eliminate 8-bit color banding
  float dither(vec2 coord) {
    return fract(sin(dot(coord, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  }

  void main() {
    vec4 color = texture2D(uGradientMap, vUv);
    color.rgb += dither(gl_FragCoord.xy) / 255.0;
    gl_FragColor = color;
    #include <colorspace_fragment>
  }
`;

/**
 * Creates a 1-draw-call screen-space 4-corner gradient backdrop.
 * Works with any palette (light, dark, warm, pastel, cyber).
 */
export function createFloorGradientMesh({
  bottomLeft = '#1f2937',
  bottomRight = '#111827',
  topLeft = '#0f172a',
  topRight = '#020617',
} = {}) {
  const data = new Uint8Array(16);
  const texture = new THREE.DataTexture(data, 2, 2, THREE.RGBAFormat);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;

  const c = new THREE.Color();
  const srgb = { r: 0, g: 0, b: 0 };

  /** Re-palette in place (no allocations) — used for time-of-day transitions. */
  function setColors(bl, br, tl, tr) {
    const colors = [bl, br, tl, tr];
    for (let i = 0; i < 4; i++) {
      c.set(colors[i]);
      c.getRGB(srgb, THREE.SRGBColorSpace);
      data[i * 4 + 0] = Math.round(srgb.r * 255);
      data[i * 4 + 1] = Math.round(srgb.g * 255);
      data[i * 4 + 2] = Math.round(srgb.b * 255);
      data[i * 4 + 3] = 255;
    }
    texture.needsUpdate = true;
  }
  setColors(bottomLeft, bottomRight, topLeft, topRight);

  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uGradientMap: { value: texture },
    },
    depthWrite: false,
    depthTest: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;

  return { mesh, material, texture, setColors };
}
