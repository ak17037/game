import * as THREE from 'three';

const vertexShader = /* glsl */ `
  uniform float uProgress;
  uniform float uMaxHeight;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Anchor bottom edge at y = 0; extrude upward cleanly via uProgress (0 -> 1)
    pos.y *= uProgress * uMaxHeight;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform vec3 uColor;
  uniform float uStripeCount;
  uniform float uStripeSpeed;

  varying vec2 vUv;

  void main() {
    if (uProgress <= 0.001) discard;

    // Soft translucent body fading toward the top
    float bodyAlpha = mix(0.28, 0.05, vUv.y);

    // Crisp bottom floor seam + top animated diagonal stripe band
    float bottomRim = 1.0 - smoothstep(0.0, 0.06, vUv.y);
    float topBand = smoothstep(0.84, 0.88, vUv.y);

    float stripePattern = step(
      0.5,
      fract((vUv.x * uStripeCount) + (vUv.y * 1.5) - (uTime * uStripeSpeed))
    );
    float topTrim = topBand * mix(0.35, 1.0, stripePattern);

    float alpha = max(bodyAlpha, max(bottomRim * 0.85, topTrim)) * smoothstep(0.0, 0.25, uProgress);

    gl_FragColor = vec4(uColor, alpha);
    #include <colorspace_fragment>
  }
`;

/**
 * Builds an open-ended rectangular perimeter mesh (base at y = 0, unit height = 1)
 * driven completely on the GPU via uProgress and uTime.
 */
export function createTriggerFence({
  width = 4,
  depth = 2.5,
  maxHeight = 1.1,
  color = '#ffffff',
  stripeCount = 24,
  stripeSpeed = 0.6,
} = {}) {
  const hw = width * 0.5;
  const hd = depth * 0.5;
  const perimeter = 2 * (width + depth);

  // 4 vertical quads forming a closed loop with continuous horizontal UVs (0..1)
  const corners = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
    [-hw, -hd],
  ];

  const positions = [];
  const uvs = [];
  const indices = [];
  let accDist = 0;

  for (let i = 0; i < 4; i++) {
    const [x0, z0] = corners[i];
    const [x1, z1] = corners[i + 1];
    const segLen = Math.hypot(x1 - x0, z1 - z0);
    const u0 = accDist / perimeter;
    const u1 = (accDist + segLen) / perimeter;
    accDist += segLen;

    const base = i * 4;
    positions.push(
      x0, 0, z0,
      x1, 0, z1,
      x1, 1, z1,
      x0, 1, z0
    );
    uvs.push(
      u0, 0,
      u1, 0,
      u1, 1,
      u0, 1
    );
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMaxHeight: { value: maxHeight },
      uColor: { value: new THREE.Color(color) },
      uStripeCount: { value: stripeCount },
      uStripeSpeed: { value: stripeSpeed },
    },
  });

  const mesh = new THREE.Mesh(geometry, material);
  return { mesh, material, geometry };
}
