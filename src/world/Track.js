/*
 * Analytic coast road. The road runs along +Z; its centre line sways in X.
 * Everything that needs to sit on the world (terrain, props, cars, shaders)
 * samples these pure functions, so chunks never disagree at their seams.
 */

export const SEA_LEVEL = -1.8;

export function centerX(s) {
  return Math.sin(s * 0.0032) * 17 + Math.sin(s * 0.00125 + 1.4) * 13 + Math.sin(s * 0.008) * 2.2;
}

/** dX/dS of the centre line (slope), for heading. */
export function centerSlope(s) {
  return (
    Math.cos(s * 0.0032) * 17 * 0.0032 +
    Math.cos(s * 0.00125 + 1.4) * 13 * 0.00125 +
    Math.cos(s * 0.008) * 2.2 * 0.008
  );
}

/** Heading (rotation about +Y) of the road at s. Three.js: yaw 0 faces +Z. */
export function roadYaw(s) {
  return Math.atan(centerSlope(s));
}

// Cheap hash-based value noise for CPU-side terrain (deterministic)
function hash2(x, z) {
  let h = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return h - Math.floor(h);
}
function vnoise(x, z) {
  const xi = Math.floor(x);
  const zi = Math.floor(z);
  let fx = x - xi;
  let fz = z - zi;
  fx = fx * fx * (3 - 2 * fx);
  fz = fz * fz * (3 - 2 * fz);
  const a = hash2(xi, zi);
  const b = hash2(xi + 1, zi);
  const c = hash2(xi, zi + 1);
  const d = hash2(xi + 1, zi + 1);
  return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz;
}
export function fbm2(x, z, oct = 4) {
  let sum = 0;
  let amp = 0.5;
  let f = 1;
  let norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += vnoise(x * f, z * f) * amp;
    norm += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return sum / norm;
}

const sm = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Ocean side (x < centre) profile: verge → dunes → beach → sea floor. Mirrored in waterShader. */
export function beachHeight(d) {
  return -sm(14, 72, d) * 7.5 - sm(6.8, 9, d) * 0.25;
}

/** World terrain height at (x, z). Road surface is y = 0 for |offset| < 7.2. */
export function terrainHeight(x, z) {
  const c = centerX(z);
  const off = x - c;
  const d = Math.abs(off);
  if (off < 0) {
    // Seaward
    const dunes = sm(9, 18, d) * (1 - sm(26, 50, d)) * (fbm2(x * 0.06, z * 0.06, 3) - 0.35) * 2.2;
    return beachHeight(d) + dunes;
  }
  // Inland: shallow ditch, rolling meadow, then hills and ridges
  const ditch = -sm(6.8, 8.2, d) * 0.35 * (1 - sm(9, 13, d));
  const meadow = sm(9, 40, d) * (fbm2(x * 0.018, z * 0.018, 3) - 0.2) * 6;
  const hills = sm(60, 260, d) * (fbm2(x * 0.004 + 3.1, z * 0.004, 4) * 120 - 20);
  const rise = sm(20, 900, d) * d * 0.05;
  // Inland never dips below sea level (no stray lakes)
  return ditch + meadow + Math.max(hills, 0) + rise;
}
