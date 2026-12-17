import * as THREE from 'three';

/*
 * Procedural texture foundry. Everything is generated once during the loading
 * screen (no network fetches, no per-frame cost), then uploaded and pre-warmed.
 */

// ---------------------------------------------------------------------------------
// Deterministic RNG + tileable value noise
// ---------------------------------------------------------------------------------
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tileable 2D value noise with integer `period` lattice cells over the [0,1) domain. */
function lattice(period, rand) {
  const g = new Float32Array(period * period);
  for (let i = 0; i < g.length; i++) g[i] = rand();
  return function sample(u, v) {
    const x = u * period;
    const y = v * period;
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    let fx = x - xi;
    let fy = y - yi;
    fx = fx * fx * (3 - 2 * fx);
    fy = fy * fy * (3 - 2 * fy);
    const x0 = ((xi % period) + period) % period;
    const y0 = ((yi % period) + period) % period;
    const x1 = (x0 + 1) % period;
    const y1 = (y0 + 1) % period;
    const a = g[y0 * period + x0];
    const b = g[y0 * period + x1];
    const c = g[y1 * period + x0];
    const d = g[y1 * period + x1];
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
}

function fbmFactory(basePeriod, octaves, rand) {
  const layers = [];
  for (let o = 0; o < octaves; o++) layers.push(lattice(basePeriod << o, rand));
  return function fbm(u, v) {
    let sum = 0;
    let amp = 0.5;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      sum += layers[o](u, v) * amp;
      norm += amp;
      amp *= 0.5;
    }
    return sum / norm;
  };
}

/** Height field (Float32Array, wraps) → tangent-space normal map bytes. */
function heightToNormal(height, w, h, strength, out) {
  for (let y = 0; y < h; y++) {
    const ym = ((y - 1 + h) % h) * w;
    const yp = ((y + 1) % h) * w;
    const yc = y * w;
    for (let x = 0; x < w; x++) {
      const xm = (x - 1 + w) % w;
      const xp = (x + 1) % w;
      const dx = (height[yc + xp] - height[yc + xm]) * strength;
      const dy = (height[yp + x] - height[ym + x]) * strength;
      const inv = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      const i = (yc + x) * 4;
      out[i] = (-dx * inv * 0.5 + 0.5) * 255;
      out[i + 1] = (dy * inv * 0.5 + 0.5) * 255;
      out[i + 2] = (inv * 0.5 + 0.5) * 255;
      out[i + 3] = 255;
    }
  }
}

function dataTexture(bytes, w, h, { srgb = false, repeat = true, anisotropy = 8 } = {}) {
  const tex = new THREE.DataTexture(bytes, w, h, THREE.RGBAFormat);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = anisotropy;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// ---------------------------------------------------------------------------------
// Road surface: asphalt aggregate, tar seams, cracks, polished tyre lanes, worn paint
// Tile covers the full road width (u: -7.2 m → +7.2 m) and 12 m of length (v).
// ---------------------------------------------------------------------------------
export const ROAD_HALF_WIDTH = 7.2;
export const ROAD_TILE_LENGTH = 12;
export const LANE_WIDTH = 3.6;

export function makeAsphalt(size = 1024, anisotropy = 8) {
  const W = size;
  const H = size;
  const rand = mulberry32(1337);
  const stones = lattice(Math.max(64, size / 6) | 0, rand);
  const grit = lattice(Math.max(128, size / 3) | 0, rand);
  const patches = fbmFactory(3, 4, rand);
  const wear = fbmFactory(8, 3, rand);

  // Crack overlay drawn with canvas strokes
  const crackCanvas = document.createElement('canvas');
  crackCanvas.width = W;
  crackCanvas.height = H;
  const cc = crackCanvas.getContext('2d');
  cc.fillStyle = '#000';
  cc.fillRect(0, 0, W, H);
  cc.strokeStyle = '#fff';
  cc.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    let x = rand() * W;
    let y = rand() * H;
    let a = rand() * Math.PI * 2;
    cc.lineWidth = 0.6 + rand() * 1.3;
    cc.globalAlpha = 0.35 + rand() * 0.5;
    cc.beginPath();
    cc.moveTo(x, y);
    const n = 20 + rand() * 50;
    for (let k = 0; k < n; k++) {
      a += (rand() - 0.5) * 0.9;
      x += Math.cos(a) * 6;
      y += Math.sin(a) * 6;
      cc.lineTo(x, y);
      if (rand() < 0.08) {
        cc.stroke();
        cc.beginPath();
        cc.moveTo(x, y);
        cc.lineWidth *= 0.7;
      }
    }
    cc.stroke();
  }
  const crack = cc.getImageData(0, 0, W, H).data;

  const albedo = new Uint8Array(W * H * 4);
  const orm = new Uint8Array(W * H * 4);
  const normal = new Uint8Array(W * H * 4);
  const height = new Float32Array(W * H);

  const metersPerPx = (ROAD_HALF_WIDTH * 2) / W;
  for (let py = 0; py < H; py++) {
    const v = py / H;
    const ym = v * ROAD_TILE_LENGTH;
    for (let px = 0; px < W; px++) {
      const u = px / W;
      const xm = u * ROAD_HALF_WIDTH * 2 - ROAD_HALF_WIDTH;
      const ax = Math.abs(xm);
      const i = py * W + px;

      const s = stones(u, v);
      const g = grit(u, v);
      const white = rand();
      const p = patches(u, v);
      const crackV = crack[i * 4] / 255;

      // Tyre-polished lanes (two wheel paths per lane)
      let tracks = 0;
      for (let lane = -1; lane <= 1; lane++) {
        const c = lane * LANE_WIDTH;
        const d1 = (xm - (c - 0.82)) / 0.34;
        const d2 = (xm - (c + 0.82)) / 0.34;
        tracks += Math.exp(-d1 * d1) + Math.exp(-d2 * d2);
      }
      tracks = Math.min(1, tracks);
      // Oil drip line down the lane centres
      let oil = 0;
      for (let lane = -1; lane <= 1; lane++) {
        const d = (xm - lane * LANE_WIDTH) / 0.32;
        oil += Math.exp(-d * d);
      }
      oil *= smooth(0.45, 0.8, patches(u * 2 % 1, v * 3 % 1));

      const shoulder = smooth(5.45, 5.6, ax);
      const edge = smooth(6.6, 7.2, ax);

      // Height: aggregate stones + grit, sunk cracks, smoothed by tyre wear
      let h = s * 0.55 + g * 0.3 + white * 0.15;
      h *= 1 - tracks * 0.35;
      h -= crackV * 0.9;
      h += edge * (white * 0.5 + s * 0.4);

      // Base colour (sRGB bytes)
      let base = 58 + s * 20 + g * 10 + (white - 0.5) * 22;
      if (white > 0.985) base += 40; // bright quartz chips
      base -= (p - 0.5) * 26; // tar patches
      base -= tracks * 9 + oil * 10;
      base -= crackV * 30;
      base += shoulder * 10 + edge * (14 + white * 26);
      let r = base;
      let gg = base;
      let b = base + 2;
      // Sun-faded warm tint on shoulders
      r += shoulder * 4;
      gg += shoulder * 2;

      let rough = 0.92 - tracks * 0.18 - oil * 0.12 + edge * 0.05;
      let ao = 1 - crackV * 0.6 - (1 - s) * 0.12;

      // Paint: solid edge lines + dashed lane dividers (worn)
      const worn = wear(u, v);
      let paint = 0;
      if (ax > 5.32 && ax < 5.5) paint = 1;
      if (ax > 1.72 && ax < 1.88 && ym > 1 && ym < 5) paint = 1;
      if (paint) {
        // soft edge falloff
        const edgeSoft = Math.min(
          ax > 5 ? Math.min(ax - 5.32, 5.5 - ax) : Math.min(ax - 1.72, 1.88 - ax),
          ax > 5 ? 1 : Math.min(ym - 1, 5 - ym)
        ) / metersPerPx;
        paint *= Math.min(1, edgeSoft / 1.5);
        paint *= smooth(0.22, 0.42, worn + (white - 0.5) * 0.25);
        const pc = 218 + white * 18 - tracks * 30;
        r = r + (pc - r) * paint;
        gg = gg + (pc - 2 - gg) * paint;
        b = b + (pc - 12 - b) * paint;
        rough = rough + (0.55 - rough) * paint;
        h += paint * 0.35;
      }

      const o = i * 4;
      albedo[o] = Math.max(0, Math.min(255, r));
      albedo[o + 1] = Math.max(0, Math.min(255, gg));
      albedo[o + 2] = Math.max(0, Math.min(255, b));
      albedo[o + 3] = 255;
      orm[o] = Math.max(0, Math.min(255, ao * 255));
      orm[o + 1] = Math.max(0, Math.min(255, rough * 255));
      orm[o + 2] = 0;
      orm[o + 3] = 255;
      height[i] = h;
    }
  }
  heightToNormal(height, W, H, 2.2, normal);

  return {
    map: dataTexture(albedo, W, H, { srgb: true, anisotropy }),
    orm: dataTexture(orm, W, H, { anisotropy }),
    normal: dataTexture(normal, W, H, { anisotropy }),
  };
}

// ---------------------------------------------------------------------------------
// Terrain detail: neutral-luminance grass/soil (hue comes from vertex colours)
// ---------------------------------------------------------------------------------
export function makeTerrainDetail(size = 512, anisotropy = 8) {
  const W = size;
  const H = size;
  const rand = mulberry32(4242);
  const clumps = fbmFactory(6, 4, rand);
  const fine = lattice(size / 2, rand);
  const albedo = new Uint8Array(W * H * 4);
  const normal = new Uint8Array(W * H * 4);
  const height = new Float32Array(W * H);

  // Blade strokes in a canvas, then sampled as a height contribution
  const bc = document.createElement('canvas');
  bc.width = W;
  bc.height = H;
  const ctx = bc.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);
  ctx.lineCap = 'round';
  for (let i = 0; i < size * 9; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const a = -Math.PI / 2 + (rand() - 0.5) * 1.1;
    const len = 3 + rand() * 9;
    ctx.strokeStyle = `rgba(255,255,255,${0.15 + rand() * 0.45})`;
    ctx.lineWidth = 0.6 + rand() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  const blades = ctx.getImageData(0, 0, W, H).data;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const v = y / H;
      const i = y * W + x;
      const c = clumps(u, v);
      const f = fine(u, v);
      const bl = blades[i * 4] / 255;
      const lum = 150 + c * 70 + f * 25 + bl * 30 - (rand() * 18);
      const o = i * 4;
      albedo[o] = lum;
      albedo[o + 1] = lum;
      albedo[o + 2] = lum * 0.96;
      albedo[o + 3] = 255;
      height[i] = c * 0.6 + bl * 0.8 + f * 0.3;
    }
  }
  heightToNormal(height, W, H, 3, normal);
  return {
    map: dataTexture(albedo, W, H, { srgb: true, anisotropy }),
    normal: dataTexture(normal, W, H, { anisotropy }),
  };
}

// ---------------------------------------------------------------------------------
// Car paint metallic flake normals (under a smooth clearcoat)
// ---------------------------------------------------------------------------------
export function makeFlakeNormal(size = 256) {
  const rand = mulberry32(99);
  const out = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const cx = x >> 1;
      const cy = y >> 1;
      const r1 = mulberry32((cx * 7919 + cy * 104729) >>> 0)();
      const r2 = mulberry32((cx * 3571 + cy * 15485863) >>> 0)();
      const nx = (r1 - 0.5) * 0.5;
      const ny = (r2 - 0.5) * 0.5;
      const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
      const o = (y * size + x) * 4;
      out[o] = (nx * 0.5 + 0.5) * 255;
      out[o + 1] = (ny * 0.5 + 0.5) * 255;
      out[o + 2] = (nz * 0.5 + 0.5) * 255;
      out[o + 3] = 255;
    }
  }
  void rand;
  return dataTexture(out, size, size, { anisotropy: 4 });
}

// ---------------------------------------------------------------------------------
// Sprites (soft blobs) via canvas radial gradients
// ---------------------------------------------------------------------------------
function radialTexture(size, stops) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) g.addColorStop(o, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

export function makeBlobShadow() {
  return radialTexture(128, [
    [0, 'rgba(255,255,255,1)'],
    [0.45, 'rgba(255,255,255,0.75)'],
    [0.75, 'rgba(255,255,255,0.25)'],
    [1, 'rgba(255,255,255,0)'],
  ]);
}

export function makeSoftSprite() {
  return radialTexture(64, [
    [0, 'rgba(255,255,255,1)'],
    [0.35, 'rgba(255,255,255,0.6)'],
    [1, 'rgba(255,255,255,0)'],
  ]);
}

export function makeLightPool() {
  return radialTexture(128, [
    [0, 'rgba(255,255,255,1)'],
    [0.3, 'rgba(255,255,255,0.55)'],
    [0.7, 'rgba(255,255,255,0.12)'],
    [1, 'rgba(255,255,255,0)'],
  ]);
}
