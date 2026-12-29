// Paints leaves, fronds, grass and wire fences with transparency, and bakes a
// picture of every full-detail tree for use at long range (LOD2).
import * as THREE from 'three';
import { L } from './atlasMap.js';
import { treeKit } from './vegetation.js';
import { Rng } from '../../core/rng.js';

const S = 256; // a cell while it is drawn
const SCANNED = [L.leafA, L.leafB, L.needle, L.frond, L.bush, L.bark, L.birch, L.hedge, 24, 25, 26, 27, 28, 29, 30, 31]; // cells of the sheet from Blender

// size: pixels of a cell in the finished texture
export function buildFoliageAtlas(size = S) {
  const W = size * 8, H = size * 4;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d', { willReadFrequently: true }), R = new Rng(2026); c.scale(size / S, size / S);
  const at = (i, fn) => { c.save(); c.translate((i % 8) * S, Math.floor(i / 8) * S); c.beginPath(); c.rect(2, 2, S - 4, S - 4); c.clip(); fn(); c.restore(); };
  const leafShape = (x, y, l, w, a, col) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(-l / 2, 0); c.quadraticCurveTo(0, -w, l / 2, 0); c.quadraticCurveTo(0, w, -l / 2, 0); c.fill(); c.restore(); };
  // leaves darken towards the inside of the clump, which reads as depth
  const clump = (n, l, w, hue, sat, shape = () => true) => {
    for (let i = 0; i < n; i++) {
      // ragged lobes and a loose edge: a round clump would show as discs on the tree
      const f = i / n, a = R.next() * 6.283, lobe = 0.74 + 0.2 * Math.sin(a * 3 + hue) + 0.12 * Math.sin(a * 7 + 1.3), r = R.next() ** 0.62 * (124 - f * 30) * lobe, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r;
      if (!shape(x, y)) continue;
      leafShape(x, y, l * R.range(0.7, 1.25), w * R.range(0.7, 1.2), R.next() * 6.283, `hsl(${hue + R.range(-9, 9)},${sat + R.range(-8, 8)}%,${20 + f * 25 + R.range(-4, 7)}%)`);
    }
  };
  at(L.leafA, () => clump(560, 26, 9, 92, 38));
  at(L.leafB, () => clump(900, 17, 5, 84, 34));
  at(L.bush, () => clump(720, 20, 8, 98, 36, (x, y) => y > 40 + Math.abs(x - 128) * 0.35));
  at(L.needle, () => {
    // a drooping branch: trunk at the top, tip at the bottom
    c.strokeStyle = '#3a2c1e'; c.lineWidth = 5; c.beginPath(); c.moveTo(128, 0); c.lineTo(128, 244); c.stroke();
    for (let i = 0; i < 1500; i++) {
      const y = R.next() * 250, s = R.chance(0.5) ? 1 : -1, w = 104 * Math.min(1, (258 - y) / 130, 0.45 + y / 120) * R.next();
      if (w > 34 && Math.sin(y * 0.24 + s) > 0.35 - w * 0.004) continue; // gaps between the side twigs
      c.strokeStyle = `hsl(${128 + R.range(-14, 12)},${24 + R.next() * 14}%,${13 + R.next() * 19}%)`; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(128 + s * w, y); c.lineTo(128 + s * (w + R.range(8, 18)), y + R.range(12, 26)); c.stroke();
    }
  });
  at(L.frond, () => {
    // base at the bottom, tip at the top
    for (let y = 250; y > 8; y -= 5) { const f = 1 - y / 256, l = 112 * Math.sin(Math.min(1, f * 1.15 + 0.12) * Math.PI) ** 0.7; for (const s of [-1, 1]) { c.strokeStyle = `hsl(${88 + R.range(-8, 8)},${36 + R.next() * 10}%,${22 + R.next() * 17}%)`; c.lineWidth = 4.2; c.beginPath(); c.moveTo(128, y); c.quadraticCurveTo(128 + s * l * 0.6, y - 26, 128 + s * l, y - 8 + R.range(-6, 6)); c.stroke(); } }
    c.strokeStyle = '#7f8a45'; c.lineWidth = 6; c.beginPath(); c.moveTo(128, 256); c.lineTo(128, 10); c.stroke();
  });
  const blades = (n, hue, hMax) => { for (let i = 0; i < n; i++) { const x = R.range(16, 240), h = R.range(0.35, 1) * hMax * (1 - Math.abs(x - 128) / 230), b = R.range(-26, 26); c.fillStyle = `hsl(${hue + R.range(-14, 10)},${34 + R.next() * 14}%,${20 + R.next() * 22}%)`; c.beginPath(); c.moveTo(x - 4, 256); c.quadraticCurveTo(x + b * 0.3, 256 - h * 0.6, x + b, 256 - h); c.quadraticCurveTo(x + b * 0.3 + 5, 256 - h * 0.55, x + 4, 256); c.fill(); } };
  at(L.grass, () => blades(190, 84, 236));
  at(L.flowers, () => { blades(110, 92, 180); for (let i = 0; i < 46; i++) { c.fillStyle = R.pick(['#f3efe2', '#f0c93a', '#c65b8a', '#7a6bd0', '#e2573f']); c.beginPath(); c.arc(R.range(26, 230), R.range(60, 180), R.range(5, 9), 0, 7); c.fill(); } });
  at(L.fern, () => { for (let i = 0; i < 15; i++) { const a = -Math.PI * (0.12 + 0.76 * i / 14), l = R.range(130, 220); for (let q = 0; q < 24; q++) { const f = q / 24, x = 128 + Math.cos(a) * l * f, y = 250 + Math.sin(a) * l * f; leafShape(x, y, 34 * (1 - f) + 6, 5, a + 1.2, `hsl(100,34%,${20 + f * 20}%)`); leafShape(x, y, 34 * (1 - f) + 6, 5, a - 1.2, `hsl(96,34%,${18 + f * 20}%)`); } } });
  const solid = (i, col) => { c.fillStyle = col; c.fillRect((i % 8) * S, Math.floor(i / 8) * S, S, S); };
  solid(L.bark, '#a18d78'); solid(L.birch, '#d9d6cd'); solid(L.hedge, '#2f4a24'); solid(L.solid, '#22331b'); solid(L.plain, '#ffffff');
  at(L.bark, () => { for (let i = 0; i < 170; i++) { c.fillStyle = `rgba(${R.chance(0.5) ? '20,12,6' : '150,125,100'},${0.1 + R.next() * 0.25})`; c.fillRect(R.next() * S, R.next() * S, 3 + R.next() * 7, 30 + R.next() * 80); } });
  at(L.birch, () => { for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(30,28,26,${0.3 + R.next() * 0.6})`; c.fillRect(R.next() * S, R.next() * S, 12 + R.next() * 50, 3 + R.next() * 5); } });
  const leafy = (hue, l0) => () => { for (let i = 0; i < 1500; i++) leafShape(R.next() * S, R.next() * S, 18, 7, R.next() * 6.283, `hsl(${hue + R.range(-8, 8)},34%,${l0 + R.next() * 22}%)`); };
  at(L.hedge, leafy(100, 16)); at(L.solid, leafy(94, 11));
  at(L.chain, () => { c.strokeStyle = '#a9b0b5'; c.lineWidth = 5; c.beginPath(); for (let q = -S; q < S * 2; q += 32) { c.moveTo(q, 0); c.lineTo(q + S, S); c.moveTo(q + S, 0); c.lineTo(q, S); } c.stroke(); c.fillStyle = '#80878c'; c.fillRect(0, 0, S, 10); c.fillRect(0, 0, 10, S); c.fillRect(S - 10, 0, 10, S); });
  at(L.railing, () => { c.fillStyle = '#34383b'; c.fillRect(0, 14, S, 14); c.fillRect(0, 222, S, 12); for (let q = 8; q < S; q += 24) c.fillRect(q, 0, 9, S); });
  at(L.picket, () => { c.fillStyle = '#c9c6bd'; c.fillRect(0, 74, S, 24); c.fillRect(0, 176, S, 24); for (let q = 4; q < S; q += 36) { c.fillStyle = '#f0eee7'; c.beginPath(); c.moveTo(q, S); c.lineTo(q, 34); c.lineTo(q + 12, 14); c.lineTo(q + 24, 34); c.lineTo(q + 24, S); c.fill(); } });

  // scanned leaves and bark take the place of the drawn ones
  if (treeKit.sheet) { const im = treeKit.sheet, q = im.naturalWidth / 8; c.imageSmoothingQuality = 'high'; for (const i of SCANNED) { const x = i % 8, y = Math.floor(i / 8); c.clearRect(x * S, y * S, S, S); c.drawImage(im, x * q, y * q, q, q, x * S, y * S, S, S); } }

  if (treeKit.plants) { const im = treeKit.plants, q = im.naturalHeight; c.imageSmoothingQuality = 'high'; [L.grass, L.flowers, L.fern].forEach((i, k) => { const x = i % 8, y = Math.floor(i / 8); c.clearRect(x * S, y * S, S, S); c.drawImage(im, k * q, 0, q, q, x * S, y * S, S, S); }); }

  const data = c.getImageData(0, 0, W, H).data;
  // transparent pixels take their cell's average colour, or the mip chain
  // would pull black outlines around every leaf
  for (let i = 0; i < 32; i++) if (i < 16 || i > 23) bleed(data, (i % 8) * size, Math.floor(i / 8) * size, size);
  const t = new THREE.DataTexture(new Uint8Array(data.buffer.slice(0)), W, H, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

function bleed(d, x0, y0, S) {
  const W = S * 8;
  let r = 0, g = 0, b = 0, n = 0;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = ((y0 + y) * W + x0 + x) * 4; if (d[k + 3] > 200) { r += d[k]; g += d[k + 1]; b += d[k + 2]; n++; } }
  if (!n) return;
  r /= n; g /= n; b /= n;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = ((y0 + y) * W + x0 + x) * 4; if (d[k + 3] < 40) { d[k] = r; d[k + 1] = g; d[k + 2] = b; } }
}

// Draw each tree's full-detail model side on into the lower half of the atlas.
// list: [{ geometry, width, height }] in impostor order.
export function bakeImpostors(renderer, texture, list) {
  const W = texture.image.width, S = W / 8, px = S * 2, rt = new THREE.WebGLRenderTarget(px, px, { depthBuffer: true });
  const mat = new THREE.MeshBasicMaterial({ map: texture, alphaTest: 0.35, vertexColors: true, side: THREE.DoubleSide, toneMapped: false, fog: false });
  const scene = new THREE.Scene(), mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
  scene.add(mesh);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, 0, 0.1, 200);
  cam.position.set(0, 0, 60); cam.updateMatrixWorld();
  const prevT = renderer.getRenderTarget(), prevC = renderer.getClearColor(new THREE.Color()), prevA = renderer.getClearAlpha(), prevS = renderer.shadowMap.autoUpdate;
  renderer.shadowMap.autoUpdate = false; renderer.setClearColor(0x000000, 0);
  const buf = new Uint8Array(px * px * 4), out = texture.image.data;
  const lut = new Uint8Array(256);
  for (let i = 0; i < 256; i++) { const v = i / 255; lut[i] = Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)); }
  list.forEach((t, i) => {
    mesh.geometry = t.geometry;
    Object.assign(cam, { left: -t.width / 2, right: t.width / 2, top: t.height, bottom: 0 }); cam.updateProjectionMatrix();
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam);
    renderer.readRenderTargetPixels(rt, 0, 0, px, px, buf);
    const x0 = (i % 8) * S, y0 = (2 + Math.floor(i / 8)) * S;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let q = 0; q < 4; q++) { const s = ((px - 1 - y * 2 - (q >> 1)) * px + x * 2 + (q & 1)) * 4; const w = buf[s + 3]; if (w > 0) { r += buf[s]; g += buf[s + 1]; b += buf[s + 2]; a++; } }
      const o = ((y0 + y) * W + x0 + x) * 4;
      const edge = x < 2 || y < 2 || x > S - 3; // keep neighbours out of the mip chain
      if (a && !edge) { out[o] = lut[Math.round(r / a)]; out[o + 1] = lut[Math.round(g / a)]; out[o + 2] = lut[Math.round(b / a)]; out[o + 3] = Math.min(255, a * 70); } else out[o] = out[o + 1] = out[o + 2] = out[o + 3] = 0;
    }
    bleed(out, x0, y0, S);
  });
  renderer.setRenderTarget(prevT); renderer.setClearColor(prevC, prevA); renderer.shadowMap.autoUpdate = prevS;
  rt.dispose(); mat.dispose();
  texture.needsUpdate = true;
}
