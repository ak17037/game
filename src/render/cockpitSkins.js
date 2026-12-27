// Surfaces of the cockpit: leather grain, suede, twill carbon, race-suit cloth, and the
// picture on the centre screen. Drawn once while loading. The eye is half a metre away,
// so the finest feature is about 3 mm: smaller ones would only flicker.
import * as THREE from 'three';

const N = 256;
const rnd = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const wrap = (v, n) => ((v % n) + n) % n;
// tiling smooth noise with n cells per tile
function noise(u, v, n) { const x = u * n, y = v * n, i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), at = (p, q) => rnd(wrap(p, n) + n * 31, wrap(q, n)); return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b; }
// distance to the border between leather pores
function pores(u, v, n) { const x = u * n, y = v * n, i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const k = wrap(i + p, n), l = wrap(j + q, n), d = Math.hypot(i + p + 0.15 + 0.7 * rnd(k, l) - x, j + q + 0.15 + 0.7 * rnd(k + 97, l + 41) - y); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return Math.min(1, (b - a) * 2.6); }

function texture(data, srgb, repeat) { const t = new THREE.DataTexture(data, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.setScalar(repeat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }
// height(u, v) -> normal map; shade(u, v, height) -> brightness of the colour, 1 = as painted
function skin(height, depth, shade, repeat) {
  const h = new Float32Array(N * N), n = new Uint8Array(N * N * 4), c = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] = height(x / N, y / N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const at = (p, q) => h[wrap(q, N) * N + wrap(p, N)], dx = (at(x - 1, y) - at(x + 1, y)) * depth, dy = (at(x, y - 1) - at(x, y + 1)) * depth, l = 1 / Math.hypot(dx, dy, 1), o = (y * N + x) * 4;
    n[o] = (dx * l * 0.5 + 0.5) * 255; n[o + 1] = (dy * l * 0.5 + 0.5) * 255; n[o + 2] = (l * 0.5 + 0.5) * 255; n[o + 3] = 255;
    c[o] = c[o + 1] = c[o + 2] = Math.max(0, Math.min(255, shade(x / N, y / N, h[y * N + x]) * 255)); c[o + 3] = 255;
  }
  return { map: texture(c, true, repeat), normalMap: texture(n, false, repeat) };
}

let made = null;
export function cockpitSkins() {
  return made ??= {
    leather: skin((u, v) => pores(u, v, 22) * 0.8 + noise(u, v, 6) * 0.6, 2.2, (u, v, h) => 0.84 + 0.10 * h, 1.7),
    suede: skin((u, v) => noise(u, v, 64) * 0.6 + noise(u, v, 17) * 0.5, 1.3, (u, v) => 0.86 + 0.07 * noise(u, v, 9) + 0.06 * noise(u, v, 80), 1.3),
    cloth: skin((u, v) => Math.abs(Math.sin(u * Math.PI * 24)) * 0.5 + Math.abs(Math.sin(v * Math.PI * 24)) * 0.5 + noise(u, v, 5) * 1.6, 1.2, (u, v, h) => 0.82 + 0.08 * h, 1),
    // 2 x 2 twill: each strand passes over two and under two
    carbon: skin((u, v) => { const n = 16, i = Math.floor(u * n), j = Math.floor(v * n), over = wrap(i + j, 4) < 2, t = over ? u * n - i : v * n - j; return Math.sin(t * Math.PI) * 0.9; }, 1.6, (u, v, h) => { const over = wrap(Math.floor(u * 16) + Math.floor(v * 16), 4) < 2; return (over ? 0.17 : 0.08) + 0.05 * h; }, 1.5),
  };
}

// Centre screen: the circuit, tyres and a few readings. Still picture, sent once.
export function infoScreen(track, accent) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320; const g = c.getContext('2d', { alpha: false }), F = 'Bahnschrift, "Arial Narrow", Arial, sans-serif';
  g.fillStyle = '#070b10'; g.fillRect(0, 0, 512, 320); g.fillStyle = '#0f171f'; g.fillRect(0, 0, 512, 40); g.fillStyle = accent; g.fillRect(0, 40, 512, 3);
  const text = (s, x, y, size, color, align = 'left') => { g.fillStyle = color; g.font = `700 ${size}px ${F}`; g.textAlign = align; g.fillText(s, x, y); };
  text('CIRCUIT', 16, 29, 24, '#dfe7ee'); text('RACE', 496, 29, 24, accent, 'right');
  if (track) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < track.N; i++) { x0 = Math.min(x0, track.px[i]); x1 = Math.max(x1, track.px[i]); z0 = Math.min(z0, track.pz[i]); z1 = Math.max(z1, track.pz[i]); }
    const k = Math.min(230 / (x1 - x0), 210 / (z1 - z0)), X = (i) => 150 - (track.px[i] - (x0 + x1) / 2) * k, Y = (i) => 162 - (track.pz[i] - (z0 + z1) / 2) * k;
    for (const [w, s] of [[12, '#22303c'], [5, '#eef4f8']]) { g.beginPath(); for (let i = 0; i <= track.N; i += 6) g.lineTo(X(i % track.N), Y(i % track.N)); g.closePath(); g.lineWidth = w; g.strokeStyle = s; g.lineJoin = 'round'; g.stroke(); }
    g.fillStyle = accent; g.beginPath(); g.arc(X(0), Y(0), 9, 0, 7); g.fill();
  }
  text('TYRES', 312, 76, 20, '#7f93a6'); [['FL', 330, 92], ['FR', 420, 92], ['RL', 330, 176], ['RR', 420, 176]].forEach(([n, x, y]) => { g.fillStyle = '#1f7a4c'; g.beginPath(); g.roundRect(x, y, 62, 70, 10); g.fill(); text(n, x + 31, y + 46, 28, '#ffffff', 'center'); });
  g.fillStyle = '#0f171f'; g.fillRect(0, 272, 512, 48); ['MAP', 'CAR', 'AUDIO', 'SETUP'].forEach((s, i) => { if (!i) { g.fillStyle = accent; g.fillRect(0, 316, 128, 4); } text(s, 64 + i * 128, 304, 24, i ? '#8fa3b5' : '#ffffff', 'center'); });
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
