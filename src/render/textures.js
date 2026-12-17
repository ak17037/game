// Procedural textures generated on canvases at load time: no image assets.
import * as THREE from 'three';

const cache = new Map();

function canvas(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

// Deterministic value noise
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function makeNoise(size, seed, octaves = 5) {
  const r = rng(seed);
  const grids = [];
  for (let o = 0; o < octaves; o++) {
    const n = 4 << o;
    const g = new Float32Array(n * n);
    for (let i = 0; i < g.length; i++) g[i] = r();
    grids.push({ n, g });
  }
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let v = 0, amp = 0.5, tot = 0;
    for (const { n, g } of grids) {
      const fx = (x / size) * n, fy = (y / size) * n;
      const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      const a = g[(y0 % n) * n + (x0 % n)], b = g[(y0 % n) * n + ((x0 + 1) % n)];
      const c = g[((y0 + 1) % n) * n + (x0 % n)], d = g[((y0 + 1) % n) * n + ((x0 + 1) % n)];
      v += amp * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
      tot += amp; amp *= 0.5;
    }
    out[y * size + x] = v / tot;
  }
  return out;
}

function toTexture(c, { repeat = 1, srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = aniso;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

// Normal map from a height field using a Sobel filter.
function normalFromHeight(h, size, strength) {
  const c = canvas(size), ctx = c.getContext('2d'), img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const at = (i, j) => h[((j + size) % size) * size + ((i + size) % size)];
    const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
    const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
    const l = Math.hypot(dx, dy, 1);
    const k = (y * size + x) * 4;
    img.data[k] = (-dx / l * 0.5 + 0.5) * 255;
    img.data[k + 1] = (dy / l * 0.5 + 0.5) * 255;
    img.data[k + 2] = (1 / l * 0.5 + 0.5) * 255;
    img.data[k + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function surface(key, size, seed, colorFn, { heightScale = 2, roughFn = null, grain = 0 } = {}) {
  if (cache.has(key)) return cache.get(key);
  const n1 = makeNoise(size, seed, 6), n2 = makeNoise(size, seed + 7, 3);
  const r = rng(seed + 99);
  const h = new Float32Array(size * size);
  const c = canvas(size), ctx = c.getContext('2d'), img = ctx.createImageData(size, size);
  const rc = canvas(size), rctx = rc.getContext('2d'), rimg = rctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const g = grain ? (r() - 0.5) * grain : 0;
    const [cr, cg, cb, height, rough] = colorFn(n1[i], n2[i], g, r);
    img.data[i * 4] = cr; img.data[i * 4 + 1] = cg; img.data[i * 4 + 2] = cb; img.data[i * 4 + 3] = 255;
    h[i] = height;
    const rv = roughFn ? roughFn(n1[i], n2[i], g) : rough ?? 0.8;
    rimg.data[i * 4] = rimg.data[i * 4 + 1] = rimg.data[i * 4 + 2] = rv * 255; rimg.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  rctx.putImageData(rimg, 0, 0);
  const res = { map: toTexture(c), normalMap: toTexture(normalFromHeight(h, size, heightScale), { srgb: false }), roughnessMap: toTexture(rc, { srgb: false }) };
  cache.set(key, res);
  return res;
}

export function asphalt() {
  return surface('asphalt', 512, 11, (a, b, g, r) => {
    const speck = r();
    let v = 58 + (a - 0.5) * 26 + (b - 0.5) * 18 + g;
    let hgt = a * 0.4 + g * 0.02;
    if (speck > 0.985) { v += 40; hgt += 0.6; } else if (speck < 0.02) { v -= 18; hgt -= 0.4; }
    return [v, v + 1, v + 3, hgt, 0.78 + (a - 0.5) * 0.25];
  }, { heightScale: 3, grain: 22 });
}

export function grass() {
  return surface('grass', 512, 23, (a, b, g, r) => {
    const blade = r();
    const k = 0.75 + (a - 0.5) * 0.5 + (blade - 0.5) * 0.25;
    const dry = Math.max(0, b - 0.55) * 1.4;
    return [(52 + dry * 70) * k, (92 + dry * 30) * k, (38 + dry * 10) * k, a + blade * 0.4, 0.95];
  }, { heightScale: 4 });
}

export function gravel() {
  return surface('gravel', 512, 37, (a, b, g, r) => {
    const s = r();
    const v = 150 + (a - 0.5) * 60 + (s - 0.5) * 70;
    return [v * 1.02, v * 0.95, v * 0.82, s * 0.9 + a * 0.3, 0.95];
  }, { heightScale: 6 });
}

export function concrete() {
  return surface('concrete', 256, 41, (a, b, g) => {
    const v = 150 + (a - 0.5) * 40 + g;
    return [v, v, v * 0.98, a * 0.3, 0.9];
  }, { heightScale: 1.5, grain: 14 });
}

export function sand() {
  return surface('sand', 256, 53, (a, b, g) => {
    const v = 205 + (a - 0.5) * 30 + g;
    return [v, v * 0.92, v * 0.74, a, 0.95];
  }, { heightScale: 1.5, grain: 10 });
}

export function kerb() {
  if (cache.has('kerb')) return cache.get('kerb');
  const c = canvas(64, 256), ctx = c.getContext('2d');
  for (let i = 0; i < 2; i++) {
    ctx.fillStyle = i ? '#f2f2f0' : '#d42a1f';
    ctx.fillRect(0, i * 128, 64, 128);
  }
  // ridges + grime
  for (let y = 0; y < 256; y += 8) { ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fillRect(0, y, 64, 2); }
  const g = ctx.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0, 'rgba(0,0,0,0.25)'); g.addColorStop(0.2, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.15)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 256);
  const t = toTexture(c);
  cache.set('kerb', t);
  return t;
}

export function checker() {
  const c = canvas(128, 32), ctx = c.getContext('2d');
  for (let x = 0; x < 16; x++) for (let y = 0; y < 4; y++) { ctx.fillStyle = (x + y) % 2 ? '#111' : '#f4f4f4'; ctx.fillRect(x * 8, y * 8, 8, 8); }
  const t = toTexture(c); t.magFilter = THREE.NearestFilter; return t;
}

export function radial(inner = 'rgba(0,0,0,0.75)', outer = 'rgba(0,0,0,0)', size = 128) {
  const key = 'radial' + inner + outer + size;
  if (cache.has(key)) return cache.get(key);
  const c = canvas(size), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner); g.addColorStop(1, outer);
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  const t = toTexture(c);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, t);
  return t;
}

export function smokeSprite() {
  if (cache.has('smoke')) return cache.get('smoke');
  const s = 128, c = canvas(s), ctx = c.getContext('2d');
  const n = makeNoise(s, 77, 4);
  const img = ctx.createImageData(s, s);
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const d = Math.hypot(x - s / 2, y - s / 2) / (s / 2);
    const a = Math.max(0, 1 - d) ** 1.6 * (0.55 + n[y * s + x] * 0.9);
    const k = (y * s + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 255; img.data[k + 3] = Math.min(255, a * 255);
  }
  ctx.putImageData(img, 0, 0);
  const t = toTexture(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  cache.set('smoke', t);
  return t;
}

export function carbon() {
  if (cache.has('carbon')) return cache.get('carbon');
  const c = canvas(64), ctx = c.getContext('2d');
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const g = ctx.createLinearGradient(x * 8, y * 8, x * 8 + 8, y * 8 + 8);
    const on = (x + y) % 2;
    g.addColorStop(0, on ? '#2a2d31' : '#16181b'); g.addColorStop(1, on ? '#141619' : '#25282c');
    ctx.fillStyle = g; ctx.fillRect(x * 8, y * 8, 8, 8);
  }
  const t = toTexture(c, { repeat: 8 });
  cache.set('carbon', t);
  return t;
}

export function tyreSidewall() {
  if (cache.has('sidewall')) return cache.get('sidewall');
  const c = canvas(512, 64), ctx = c.getContext('2d');
  ctx.fillStyle = '#18191b'; ctx.fillRect(0, 0, 512, 64);
  ctx.fillStyle = '#d9d9d6';
  ctx.font = 'bold 30px Arial Narrow, Arial, sans-serif';
  ctx.textBaseline = 'middle';
  for (let k = 0; k < 2; k++) ctx.fillText('NORDTYRE  RACING SLICK', 20 + k * 256, 34, 220);
  const t = toTexture(c);
  cache.set('sidewall', t);
  return t;
}

// Sponsor boards for barriers and gantries (fictional brands).
export const BRANDS = [
  ['VELOCE', '#ff3b2f', '#ffffff'], ['ORBIT FUEL', '#ffd23f', '#111418'], ['NORDTYRE', '#111418', '#ffffff'],
  ['HELIX', '#2f6bff', '#ffffff'], ['APEX TIMING', '#ffffff', '#111418'], ['KESTREL', '#38e07b', '#0b1410'], ['LUMEN', '#6a2bd6', '#ffffff'],
];
export function adBoard(i) {
  const key = 'ad' + i;
  if (cache.has(key)) return cache.get(key);
  const [name, bg, fg] = BRANDS[i % BRANDS.length];
  const c = canvas(512, 64), ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 64);
  ctx.fillStyle = fg; ctx.font = '900 44px Bahnschrift, Arial Narrow, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(name, 128, 34, 230); ctx.fillText(name, 384, 34, 230);
  const t = toTexture(c);
  cache.set(key, t);
  return t;
}

export function windows(seed = 3) {
  const key = 'windows' + seed;
  if (cache.has(key)) return cache.get(key);
  const c = canvas(256, 512), ctx = c.getContext('2d'), r = rng(seed);
  ctx.fillStyle = '#0d1116'; ctx.fillRect(0, 0, 256, 512);
  for (let y = 8; y < 512; y += 20) for (let x = 8; x < 256; x += 16) {
    const lit = r();
    ctx.fillStyle = lit > 0.62 ? `hsl(${35 + r() * 20},${60 + r() * 30}%,${55 + r() * 25}%)` : lit > 0.5 ? '#2d3b4f' : '#161c24';
    ctx.fillRect(x, y, 10, 12);
  }
  const t = toTexture(c);
  cache.set(key, t);
  return t;
}

export function boardNumber(text) {
  const c = canvas(128, 160), ctx = c.getContext('2d');
  ctx.fillStyle = '#f4f4f0'; ctx.fillRect(0, 0, 128, 160);
  ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, 120, 152);
  ctx.fillStyle = '#111'; ctx.font = '900 64px Bahnschrift, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 64, 84, 110);
  return toTexture(c);
}

export function crowdTexture() {
  if (cache.has('crowd')) return cache.get('crowd');
  const c = canvas(512, 128), ctx = c.getContext('2d'), r = rng(5);
  ctx.fillStyle = '#1b1f26'; ctx.fillRect(0, 0, 512, 128);
  for (let y = 0; y < 128; y += 9) for (let x = 0; x < 512; x += 6) {
    ctx.fillStyle = `hsl(${Math.floor(r() * 360)},${30 + r() * 50}%,${35 + r() * 40}%)`;
    ctx.fillRect(x + r() * 2, y + r() * 2, 4, 5);
    ctx.fillStyle = `hsl(25,${30 + r() * 30}%,${55 + r() * 25}%)`;
    ctx.fillRect(x + 1 + r() * 2, y - 2 + r(), 2.5, 2.5);
  }
  const t = toTexture(c);
  cache.set('crowd', t);
  return t;
}

export function waterNormal() {
  if (cache.has('waterN')) return cache.get('waterN');
  const s = 256, n = makeNoise(s, 91, 5);
  const t = toTexture(normalFromHeight(n, s, 6), { srgb: false });
  cache.set('waterN', t);
  return t;
}

export function fenceTexture() {
  if (cache.has('fence')) return cache.get('fence');
  const c = canvas(64), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(200,205,210,0.9)'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let k = -64; k < 128; k += 16) { ctx.moveTo(k, 0); ctx.lineTo(k + 64, 64); ctx.moveTo(k + 64, 0); ctx.lineTo(k, 64); }
  ctx.stroke();
  const t = toTexture(c, { repeat: 1 });
  cache.set('fence', t);
  return t;
}

// Car livery: x axis = along the car (rear -> front), y axis = around the body section.
export function livery(base, accent, number, style, { roundels = true } = {}) {
  const W = 1024, H = 512;
  const c = canvas(W, H), ctx = c.getContext('2d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
  // twin centre stripes over the top (u = 0.5)
  ctx.fillStyle = accent;
  const mid = H * 0.5;
  ctx.fillRect(0, mid - 34, W, 22); ctx.fillRect(0, mid + 12, W, 22);
  // lower side blades (u ~ 0.12 and 0.88)
  const blade = (y, dir) => {
    ctx.beginPath();
    ctx.moveTo(W * 0.12, y); ctx.lineTo(W * 0.78, y); ctx.lineTo(W * 0.9, y + dir * 46); ctx.lineTo(W * 0.2, y + dir * 46); ctx.closePath(); ctx.fill();
  };
  blade(H * 0.86, -1); blade(H * 0.14, 1);
  // number roundels on both doors
  const roundel = (cy, flipX, flipY) => {
    ctx.save();
    ctx.translate(W * 0.47, cy);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    ctx.fillStyle = '#f7f7f4'; ctx.beginPath(); ctx.ellipse(0, 0, 70, 58, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = accent; ctx.stroke();
    ctx.fillStyle = '#111418'; ctx.font = '900 84px Bahnschrift, Arial Narrow, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(number), 0, 6, 120);
    ctx.restore();
    // sponsor strip
    ctx.save();
    ctx.translate(W * 0.25, cy);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    ctx.fillStyle = accent === '#ffffff' || accent === '#e8ecef' ? '#111418' : '#ffffff';
    ctx.font = '800 34px Bahnschrift, Arial Narrow, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = 0.9; ctx.fillText('ORBIT FUEL', 0, 0, 180);
    ctx.restore();
  };
  if (roundels) {
    roundel(H * 0.72, true, false);
    roundel(H * 0.28, false, true);
  }
  // grime toward the rear and bottom
  const g = ctx.createLinearGradient(0, 0, W * 0.25, 0);
  g.addColorStop(0, 'rgba(0,0,0,0.22)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W * 0.25, H);
  const t = toTexture(c, { repeat: 1 });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

// racing-number plate for decals (white panel, accent border, dark number)
export function numberPlate(number, accent) {
  const c = canvas(256, 256), ctx = c.getContext('2d');
  ctx.fillStyle = '#f6f6f2';
  ctx.beginPath(); ctx.roundRect(10, 22, 236, 212, 36); ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = accent; ctx.stroke();
  ctx.fillStyle = '#111418'; ctx.font = '900 150px Bahnschrift, Arial Narrow, Arial, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(number), 128, 136, 200);
  const t = toTexture(c, { repeat: 1 });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function starsTexture() {
  const c = canvas(1024, 512), ctx = c.getContext('2d'), r = rng(8);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 1600; i++) { const a = r() ** 3; ctx.fillStyle = `rgba(255,255,255,${0.2 + a * 0.8})`; ctx.fillRect(r() * 1024, r() * 512, 1 + (a > 0.9 ? 1 : 0), 1); }
  return toTexture(c);
}
