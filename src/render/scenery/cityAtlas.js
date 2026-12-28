// Paints the building / street-furniture atlas (and its night-lights twin) on
// canvases at load time. Walls are painted near white so the per-instance
// colour can tint them. All shop and billboard names are invented.
import * as THREE from 'three';
import { C } from './atlasMap.js';
import { Rng } from '../../core/rng.js';

const S = 256; // one cell, in design units (the canvas is scaled to fit)

function canvas(size) { const c = document.createElement('canvas'); c.width = c.height = size; return c; }

// With scans (surface/scans.js) walls are painted plain here and a second small picture
// marks where bare wall is left between windows and doors: there the material puts the
// photographed brick, plaster or steel, four times finer than one cell of this atlas.
export function buildCityAtlas(size = 2048, night = false, scanned = false) {
  const base = canvas(size), ctx = base.getContext('2d', { willReadFrequently: scanned });
  const mask = scanned ? canvas(size / 2) : null, mx = mask ? mask.getContext('2d') : null; let bare = null;
  if (mx) { mx.fillStyle = '#000'; mx.fillRect(0, 0, size / 2, size / 2); }
  const glow = night ? canvas(size / 2) : null, ex = glow ? glow.getContext('2d') : null;
  if (ex) { ex.fillStyle = '#000'; ex.fillRect(0, 0, size / 2, size / 2); }
  const k = size / 2048, ke = k / 2;
  const R = new Rng(4711);

  // run fn with the cell's top-left corner at 0,0; g is null by day
  let cellBox = [0, 0];
  const at = (i, fn) => {
    const x = (i % 8) * S, y = Math.floor(i / 8) * S; cellBox = [x * k, y * k];
    for (const [c, s] of [[ctx, k], [ex, ke]]) if (c) { c.save(); c.setTransform(s, 0, 0, s, x * s, y * s); c.beginPath(); c.rect(0, 0, S, S); c.clip(); }
    bare = null; fn(ctx, ex);
    ctx.restore(); if (ex) ex.restore();
    if (bare) { // what the picture still shows of the wall it started from
      const n = S * k, now = ctx.getImageData(x * k, y * k, n, n).data, h = n / 2, m = mx.createImageData(h, h);
      for (let j = 0; j < h; j++) for (let q = 0; q < h; q++) { const a = (j * 2 * n + q * 2) * 4, same = Math.abs(now[a] - bare[a]) + Math.abs(now[a + 1] - bare[a + 1]) + Math.abs(now[a + 2] - bare[a + 2]) < 6 ? 255 : 0, o = (j * h + q) * 4; m.data[o] = m.data[o + 1] = m.data[o + 2] = same; m.data[o + 3] = 255; }
      mx.putImageData(m, x * ke, y * ke);
    }
  };
  const fill = (c, col, x = 0, y = 0, w = S, h = S) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const speckle = (c, n, a, max = 5) => { for (let i = 0; i < n; i++) { c.fillStyle = R.chance(0.5) ? `rgba(0,0,0,${a * R.next()})` : `rgba(255,255,255,${a * R.next()})`; c.fillRect(R.next() * S, R.next() * S, 1 + R.next() * max, 1 + R.next() * max); } };
  const streaks = (c, n, a) => { for (let i = 0; i < n; i++) { const x = R.next() * S, w = 2 + R.next() * 10, g = c.createLinearGradient(0, 0, 0, S); g.addColorStop(0, `rgba(60,55,45,${a * R.next()})`); g.addColorStop(1, 'rgba(60,55,45,0)'); c.fillStyle = g; c.fillRect(x, 0, w, S); } };

  // ---------------------------------------------------------------- walls
  const plain = (c, col) => { fill(c, col); bare = c.getImageData(...cellBox, S * k, S * k).data; };
  const wall = {
    stucco(c) { fill(c, '#e4e2dd'); speckle(c, 1500, 0.07, 6); streaks(c, 8, 0.07); },
    brick(c) {
      fill(c, '#b9b0a6');
      for (let y = 0; y < 16; y++) for (let x = -1; x < 8; x++) {
        const l = 58 + R.next() * 26;
        fill(c, `hsl(${12 + R.next() * 10},${22 + R.next() * 16}%,${l}%)`, x * 32 + (y % 2 ? 16 : 0) + 1.5, y * 16 + 1.5, 29, 13);
      }
      speckle(c, 700, 0.12, 3);
    },
    siding(c) {
      for (let y = 0; y < 12; y++) { const g = c.createLinearGradient(0, y * 21.34, 0, (y + 1) * 21.34); g.addColorStop(0, '#f1efe9'); g.addColorStop(0.82, '#d9d6cf'); g.addColorStop(1, '#8d8a84'); c.fillStyle = g; c.fillRect(0, y * 21.34, S, 21.5); }
      speckle(c, 500, 0.05, 8);
    },
    panel(c) {
      fill(c, '#d3d3cf'); speckle(c, 1500, 0.06, 4); streaks(c, 12, 0.12);
      c.strokeStyle = 'rgba(70,70,68,0.7)'; c.lineWidth = 3; c.strokeRect(0, 0, S, S); c.beginPath(); c.moveTo(0, 128); c.lineTo(S, 128); c.stroke();
    },
    corrugated(c) {
      for (let x = 0; x < 16; x++) { const g = c.createLinearGradient(x * 16, 0, x * 16 + 16, 0); g.addColorStop(0, '#a9adb0'); g.addColorStop(0.35, '#eceeef'); g.addColorStop(0.6, '#d3d6d8'); g.addColorStop(1, '#8f9396'); c.fillStyle = g; c.fillRect(x * 16, 0, 16.5, S); }
      streaks(c, 10, 0.16);
    },
    planks(c) {
      for (let y = 0; y < 10; y++) { fill(c, `hsl(${26 + R.next() * 6},${26 + R.next() * 12}%,${50 + R.next() * 14}%)`, 0, y * 25.6, S, 26); fill(c, 'rgba(20,10,0,0.55)', 0, y * 25.6 + 23, S, 2.6); }
      for (let i = 0; i < 260; i++) fill(c, `rgba(40,20,5,${R.next() * 0.16})`, R.next() * S, R.next() * S, 20 + R.next() * 60, 1);
    },
  };
  if (scanned) for (const [name, col] of [['stucco', '#e4e2dd'], ['brick', '#c3a596'], ['panel', '#d3d3cf'], ['corrugated', '#cfd3d5'], ['planks', '#a37d55']]) wall[name] = (c) => { fill(c, col); if (name !== 'planks') streaks(c, 10, 0.09); bare = c.getImageData(...cellBox, S * k, S * k).data; };
  at(C.stucco, wall.stucco); at(C.brick, wall.brick); at(C.siding, wall.siding); at(C.panel, wall.panel); at(C.corrugated, wall.corrugated); at(C.planks, wall.planks);
  at(C.tiles, (c) => {
    if (scanned) return plain(c, '#c9c4c0');
    fill(c, '#8a8784');
    for (let y = 0; y < 10; y++) for (let x = 0; x < 13; x++) {
      const l = 72 + R.next() * 22, X = x * 19.7 + (y % 2 ? 0 : 0), Y = y * 25.6;
      const g = c.createLinearGradient(X, 0, X + 19.7, 0); g.addColorStop(0, `hsl(20,6%,${l * 0.62}%)`); g.addColorStop(0.45, `hsl(20,6%,${l}%)`); g.addColorStop(1, `hsl(20,6%,${l * 0.6}%)`);
      c.fillStyle = g; c.fillRect(X, Y, 19.7, 25.6); fill(c, 'rgba(0,0,0,0.38)', X, Y + 22, 19.7, 3.6);
    }
  });
  at(C.shingle, (c) => {
    if (scanned) return plain(c, '#b4b7ba');
    for (let y = 0; y < 14; y++) for (let x = -1; x < 9; x++) { fill(c, `hsl(210,4%,${60 + R.next() * 28}%)`, x * 32 + (y % 2) * 16, y * 18.3, 31, 17); }
    for (let y = 0; y < 14; y++) fill(c, 'rgba(0,0,0,0.4)', 0, y * 18.3 + 16, S, 2.4);
  });
  at(C.flatroof, (c) => { fill(c, '#9b9a96'); speckle(c, 2600, 0.18, 4); c.strokeStyle = 'rgba(40,40,40,0.35)'; c.lineWidth = 2; for (let y = 32; y < S; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(S, y); c.stroke(); } });

  // ---------------------------------------------------------------- windows
  const glass = (c, x, y, w, h, dark = 0) => {
    const g = c.createLinearGradient(x, y, x + w * 0.4, y + h);
    g.addColorStop(0, dark ? '#4a5a68' : '#7d93a4'); g.addColorStop(0.45, '#2c3a46'); g.addColorStop(1, '#141c24');
    c.fillStyle = g; c.fillRect(x, y, w, h);
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = 'rgba(210,228,240,0.13)';
    c.beginPath(); c.moveTo(x + w * 0.15, y + h); c.lineTo(x + w * 0.55, y); c.lineTo(x + w * 0.8, y); c.lineTo(x + w * 0.4, y + h); c.fill(); c.restore();
  };
  const WARM = ['#ffd08a', '#ffe0b0', '#ffc774', '#fff0d2', '#d8e6ff'];
  const light = (e, x, y, w, h, col = R.pick(WARM)) => { if (!e) return; fill(e, col, x, y, w, h); const g = e.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.5)'); e.fillStyle = g; e.fillRect(x, y, w, h); };
  const curtains = (c, x, y, w, h) => { c.fillStyle = 'rgba(238,232,220,0.75)'; c.fillRect(x, y, w * 0.17, h); c.fillRect(x + w * 0.83, y, w * 0.17, h); };
  const win = (c, e, x, y, w, h, { frame = '#f4f3ef', cols = 2, rows = 1, sill = true, curtain = true, t = 7 } = {}) => {
    fill(c, 'rgba(0,0,0,0.28)', x - t - 3, y - t - 3, w + t * 2 + 6, h + t * 2 + 8);
    fill(c, frame, x - t, y - t, w + t * 2, h + t * 2);
    glass(c, x, y, w, h); if (curtain) curtains(c, x, y, w, h);
    light(e, x, y, w, h);
    c.fillStyle = frame;
    for (let i = 1; i < cols; i++) c.fillRect(x + w * i / cols - 3, y, 6, h);
    for (let i = 1; i < rows; i++) c.fillRect(x, y + h * i / rows - 2.5, w, 5);
    if (sill) { fill(c, '#d9d6cf', x - t - 8, y + h + t, w + t * 2 + 16, 10); fill(c, 'rgba(0,0,0,0.3)', x - t - 6, y + h + t + 10, w + t * 2 + 12, 5); }
  };
  const shutters = (c, x, y, w, h) => { for (const X of [x - 40, x + w + 8]) { fill(c, scanned ? '#56624c' : '#5b6d6a', X, y - 5, 32, h + 10); for (let q = y; q < y + h; q += 9) fill(c, 'rgba(0,0,0,0.25)', X + 4, q, 24, 3); } };
  at(C.winStucco, (c, e) => { wall.stucco(c); win(c, e, 80, 62, 96, 122, { rows: 2 }); shutters(c, 80, 62, 96, 122); });
  at(C.winBrick, (c, e) => { wall.brick(c); fill(c, '#cfc8bd', 60, 34, 136, 18); win(c, e, 74, 58, 108, 126, { rows: 2 }); });
  at(C.winWide, (c, e) => { wall.stucco(c); win(c, e, 34, 66, 188, 118, { cols: 3 }); });
  at(C.door, (c, e) => {
    wall.stucco(c); fill(c, '#efece5', 78, 52, 100, 204); fill(c, '#5a3a28', 88, 62, 80, 194);
    for (const Y of [120, 186]) { c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 3; c.strokeRect(98, Y, 26, 54); c.strokeRect(132, Y, 26, 54); }
    glass(c, 98, 72, 60, 36); light(e, 98, 72, 60, 36); fill(c, '#d8b25a', 156, 164, 6, 12);
    fill(c, '#3a3a38', 196, 88, 14, 26); if (e) fill(e, '#ffd9a0', 194, 86, 18, 28);
  });
  at(C.garage, (c) => { wall.stucco(c); fill(c, '#c6c4be', 14, 62, 228, 194); fill(c, '#efeeea', 24, 72, 208, 184); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 3; c.strokeRect(30 + x * 50, 78 + y * 45, 44, 36); } });
  at(C.balcony, (c, e) => { wall.stucco(c); win(c, e, 48, 40, 160, 196, { cols: 3, sill: false }); fill(c, 'rgba(0,0,0,0.32)', 0, 0, S, 20); });
  at(C.winApt, (c, e) => { wall.stucco(c); win(c, e, 60, 58, 136, 132, { cols: 2, t: 5 }); fill(c, '#8f9396', 206, 176, 34, 30); });
  at(C.winPanel, (c, e) => { wall.panel(c); win(c, e, 52, 54, 152, 136, { cols: 3, frame: '#7c8186', t: 5 }); });
  const curtainWall = (tone, mull) => (c, e) => {
    for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) {
      const g = c.createLinearGradient(0, y * 128, 60, y * 128 + 128); g.addColorStop(0, tone[0]); g.addColorStop(0.5, tone[1]); g.addColorStop(1, tone[2]);
      c.fillStyle = g; c.fillRect(x * 128, y * 128, 128, 128);
      if (y === 1) fill(c, tone[3], x * 128, 214, 128, 42);
      if (e && R.chance(0.6)) light(e, x * 128 + 6, y * 128 + 6, 116, y ? 80 : 116, R.pick(['#ffe7c0', '#e9f1ff', '#fff4dc']));
    }
    c.fillStyle = mull; for (const q of [0, 125, 253]) c.fillRect(q, 0, 5, S); for (const q of [0, 125, 210]) c.fillRect(0, q, S, 5);
  };
  at(C.glassA, curtainWall(['#8fb0c4', '#4b6b80', '#2c4354', '#3a4b58'], '#d6dadd'));
  at(C.glassB, curtainWall(['#9a9484', '#5b564a', '#322f29', '#4a443a'], '#2b2a28'));
  at(C.ribbon, (c, e) => { fill(c, '#dcdad4'); speckle(c, 900, 0.05, 5); glass(c, 0, 66, S, 118); for (let x = 0; x < S; x += 64) fill(c, '#5b6064', x, 66, 5, 118); fill(c, 'rgba(0,0,0,0.3)', 0, 60, S, 6); for (let x = 0; x < 4; x++) if (R.chance(0.65)) light(e, x * 64 + 5, 68, 59, 114, '#f3f1e4'); });
  // a lit shop behind glass. A: shelves and goods; B: a glass door beside dressed figures
  const shop = (accent, inside, door) => (c, e) => {
    const Q = new Rng(door ? 91 : 57);
    fill(c, accent); fill(c, 'rgba(255,255,255,0.08)', 0, 0, S, 20);
    const g = c.createLinearGradient(0, 40, 0, 256); g.addColorStop(0, inside[0]); g.addColorStop(1, inside[1]); c.fillStyle = g; c.fillRect(12, 34, 232, 196);
    for (let i = 0; i < 26; i++) { R.int(360); R.int(40); R.int(35); R.next(); R.next(); R.next(); R.next(); } // keeps the rest of the sheet as it was
    const goods = (x0, x1, y, tall) => { for (let x = x0; x < x1 - 6;) { const w = 6 + Q.next() * 9, h = tall * (0.55 + Q.next() * 0.45), hue = [8, 32, 48, 95, 200, 350][Q.int(6)]; fill(c, `hsl(${hue},${28 + Q.int(34)}%,${38 + Q.int(34)}%)`, x, y - h, w, h); fill(c, 'rgba(255,255,255,0.35)', x + 1.5, y - h * 0.62, w - 3, h * 0.24); fill(c, 'rgba(0,0,0,0.25)', x + w - 1.2, y - h, 1.2, h); x += w + 1 + Q.next() * 2; } };
    const shelf = (x0, x1, y) => { fill(c, '#b99a72', x0, y, x1 - x0, 4); fill(c, 'rgba(0,0,0,0.35)', x0, y + 4, x1 - x0, 5); };
    for (const x of door ? [150, 214] : [44, 90, 166, 212]) { const l = c.createRadialGradient(x, 92, 2, x, 104, 52); l.addColorStop(0, 'rgba(255,226,170,0.75)'); l.addColorStop(1, 'rgba(255,226,170,0)'); c.fillStyle = l; c.fillRect(x - 52, 90, 104, 90); }
    if (door) {
      for (const [x, col] of [[158, '#b8483c'], [190, '#33597c'], [222, '#d2b45c']]) { fill(c, '#d9c8b4', x - 4, 112, 8, 10); fill(c, col, x - 10, 122, 20, 44); fill(c, col, x - 14, 124, 5, 28); fill(c, col, x + 9, 124, 5, 28); fill(c, '#2c2f36', x - 8, 166, 7, 42); fill(c, '#2c2f36', x + 1, 166, 7, 42); } shelf(134, 244, 210); goods(136, 242, 228, 15);
    } else for (const [a, b] of [[14, 123], [133, 243]]) { for (const [y, t] of [[128, 26], [166, 28], [204, 28]]) { goods(a + 2, b, y, t); shelf(a, b, y); } goods(a + 2, b, 229, 14); }
    fill(c, 'rgba(190,215,230,0.16)', 12, 34, 232, 196); c.fillStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.moveTo(40, 230); c.lineTo(110, 34); c.lineTo(160, 34); c.lineTo(90, 230); c.fill();
    c.fillStyle = accent; c.fillRect(124, 34, 8, 196); c.fillRect(12, 84, 232, 6);
    if (door) { fill(c, accent, 12, 90, 10, 166); fill(c, accent, 114, 90, 10, 166); fill(c, accent, 12, 90, 112, 8); fill(c, 'rgba(20,24,28,0.55)', 22, 98, 92, 146); fill(c, 'rgba(200,222,235,0.22)', 22, 98, 40, 146); fill(c, accent, 22, 236, 92, 20); fill(c, '#d7dadb', 102, 150, 5, 40); fill(c, '#f3f1ea', 48, 132, 38, 16); fill(c, '#2c7a4b', 51, 135, 32, 10); }
    if (e) { light(e, 12, 34, 232, 196, '#ffe2b4'); fill(e, '#000', 124, 34, 8, 196); }
  };
  at(C.shopA, shop('#3c4146', ['#6d6353', '#352e26'])); at(C.shopB, shop('#6e4a33', ['#7a5c3a', '#33241a'], true));
  at(C.roller, (c) => { wall.corrugated(c); fill(c, '#5c6166', 18, 38, 220, 218); for (let y = 44; y < S; y += 14) { fill(c, '#a8adb1', 26, y, 204, 11); fill(c, 'rgba(255,255,255,0.25)', 26, y, 204, 3); } fill(c, '#e0b73a', 18, 226, 8, 30); fill(c, '#e0b73a', 230, 226, 8, 30); });
  at(C.winInd, (c, e) => { wall.corrugated(c); fill(c, '#6a6f73', 12, 74, 232, 100); for (let y = 0; y < 2; y++) for (let x = 0; x < 6; x++) { glass(c, 17 + x * 38, 79 + y * 47, 33, 42, 1); if (R.chance(0.5)) light(e, 17 + x * 38, 79 + y * 47, 33, 42, '#e8efda'); } });
  at(C.winChalet, (c, e) => { wall.planks(c); win(c, e, 80, 64, 96, 112, { rows: 2, frame: '#f1ece0' }); for (const X of [42, 184]) { fill(c, '#7c2f24', X, 58, 30, 124); fill(c, 'rgba(0,0,0,0.25)', X + 4, 116, 22, 4); } fill(c, '#5a3b22', 62, 184, 132, 18); for (let i = 0; i < 26; i++) fill(c, R.pick(['#d8433b', '#e9b93a', '#e77fa4', '#4f7a35', '#4f7a35']), 64 + R.next() * 124, 174 + R.next() * 14, 8, 8); });

  // ---------------------------------------------------------------- 4 x 4 sheets
  const sheetOf = (target, sources, lit) => {
    const px = (i) => [(i % 8) * S * k, Math.floor(i / 8) * S * k];
    const [dx, dy] = px(target), q = S * k / 4;
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const [sx, sy] = px(R.pick(sources));
      ctx.drawImage(base, sx, sy, S * k, S * k, dx + x * q, dy + y * q, q, q);
      if (mx) mx.drawImage(mask, sx / 2, sy / 2, S * ke, S * ke, (dx + x * q) / 2, (dy + y * q) / 2, q / 2, q / 2);
      if (ex && R.chance(lit)) ex.drawImage(glow, sx / 2, sy / 2, S * ke, S * ke, (dx + x * q) / 2, (dy + y * q) / 2, q / 2, q / 2);
    }
  };
  sheetOf(C.sheetStucco, [C.winStucco, C.winStucco, C.winWide], 0.45); sheetOf(C.sheetBrick, [C.winBrick], 0.45);
  sheetOf(C.sheetApt, [C.winApt, C.balcony], 0.5); sheetOf(C.sheetPanel, [C.winPanel], 0.45);
  sheetOf(C.sheetGlassA, [C.glassA], 0.55); sheetOf(C.sheetGlassB, [C.glassB], 0.55); sheetOf(C.sheetRibbon, [C.ribbon], 0.6); sheetOf(C.sheetChalet, [C.winChalet], 0.5);

  // ---------------------------------------------------------------- plain materials
  at(C.white, (c) => fill(c, '#ffffff'));
  at(C.asphalt, (c) => { fill(c, '#4b4c4e'); speckle(c, 3000, 0.16, 3); });
  at(C.paving, (c) => { if (scanned) return plain(c, '#a9a69f'); fill(c, '#a9a69f'); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) fill(c, `hsl(40,4%,${64 + R.next() * 10}%)`, x * 32 + 1, y * 32 + 1, 30, 30); speckle(c, 900, 0.08, 3); });
  at(C.darkglass, (c) => { const g = c.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#5f7282'); g.addColorStop(0.4, '#27323b'); g.addColorStop(1, '#10161b'); c.fillStyle = g; c.fillRect(0, 0, S, S); });
  at(C.container, (c) => { for (let x = 0; x < 20; x++) { const g = c.createLinearGradient(x * 12.8, 0, x * 12.8 + 12.8, 0); g.addColorStop(0, '#b9b9b9'); g.addColorStop(0.5, '#f0f0f0'); g.addColorStop(1, '#8a8a8a'); c.fillStyle = g; c.fillRect(x * 12.8, 0, 13, S); } fill(c, '#9a9a9a', 0, 0, S, 10); fill(c, '#7a7a7a', 0, 246, S, 10); streaks(c, 14, 0.25); });
  at(C.glow, (c, e) => { fill(c, '#fffaf0'); if (e) fill(e, '#ffe6bf'); });

  // ---------------------------------------------------------------- road signs
  at(C.signs, (c, e) => {
    const s = 64, plate = (i, fn) => { c.save(); c.translate((i % 4) * s, Math.floor(i / 4) * s); c.beginPath(); c.rect(0, 0, s, s); c.clip(); fn(); c.restore(); };
    const text = (t, col, px, y = 34) => { c.fillStyle = col; c.font = `900 ${px}px Arial Narrow, Arial, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 32, y, 56); };
    const round = (bg, rim) => { fill(c, rim, 0, 0, s, s); c.fillStyle = bg; c.beginPath(); c.arc(32, 32, 23, 0, 7); c.fill(); };
    plate(0, () => { round('#fff', '#c8202a'); text('50', '#111', 28); }); plate(1, () => { round('#fff', '#c8202a'); text('30', '#111', 28); });
    plate(2, () => { fill(c, '#c8202a', 0, 0, s, s); fill(c, '#fff', 10, 26, 44, 12); }); plate(3, () => { round('#1d5fb4', '#1d5fb4'); fill(c, '#fff', 28, 16, 8, 34); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(16, 28); c.lineTo(32, 10); c.lineTo(48, 28); c.fill(); });
    for (let i = 4; i < 8; i++) plate(i, () => { fill(c, '#c8202a', 0, 0, s, s); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(12, 54); c.lineTo(52, 54); c.lineTo(32, 16); c.fill(); text(['!', '↷', '⤳', '⇅'][i - 4], '#111', 24, 42); });
    plate(8, () => { fill(c, '#1d5fb4', 0, 0, s, s); text('P', '#fff', 46); }); plate(9, () => { fill(c, '#1d5fb4', 0, 0, s, s); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(6, 56); c.lineTo(58, 56); c.lineTo(32, 8); c.fill(); fill(c, '#111', 30, 24, 5, 20); fill(c, '#111', 24, 44, 16, 4); });
    plate(10, () => { fill(c, '#137a45', 0, 0, s, s); text('CENTRE', '#fff', 15, 22); text('2 km →', '#fff', 15, 44); }); plate(11, () => { fill(c, '#1f3f77', 0, 0, s, s); text('BUS', '#fff', 26); });
    plate(12, () => { fill(c, '#137a45', 0, 0, s, s); text('CIRCUIT', '#fff', 14, 22); text('← 500 m', '#fff', 14, 44); }); plate(13, () => { fill(c, '#f3c623', 0, 0, s, s); text('SLOW', '#111', 22); });
    plate(14, () => { fill(c, '#111', 0, 0, s, s); c.fillStyle = '#fff'; for (const x of [6, 26, 46]) { c.beginPath(); c.moveTo(x, 8); c.lineTo(x + 14, 32); c.lineTo(x, 56); c.lineTo(x - 2 + 8, 32); c.fill(); } }); plate(15, () => { fill(c, '#6b4527', 0, 0, s, s); text('VIEW', '#fff', 20, 22); text('POINT', '#fff', 18, 44); });
    if (e) { e.globalAlpha = 0.12; fill(e, '#fff'); e.globalAlpha = 1; }
  });

  // ---------------------------------------------------------------- billboards (512 x 256)
  const ADS = [
    ['VELOCE', 'MOTOR OILS', '#d92b1f', '#7d0f0a', '#fff'], ['ORBIT FUEL', 'FURTHER ON EVERY LITRE', '#ffd23f', '#f08a1c', '#15181c'],
    ['LUMEN', 'THE PHONE THAT SEES IN THE DARK', '#3a1a7a', '#0f0b2c', '#fff'], ['KESTREL AIR', 'ISLANDS FROM 49', '#2ba7c9', '#0d5a86', '#fff'],
    ['SOLARA', 'COLD-PRESSED SUNSHINE', '#ff9a3c', '#e8462e', '#fff'], ['HELIX', 'RUN LIKE YOU MEAN IT', '#12151a', '#2b3440', '#c9fb61'],
    ['NORDTYRE', 'GRIP IS A DECISION', '#f3f4f2', '#c3c9cd', '#15181c'], ['HARBOUR FM', '98.4 · ALL NIGHT', '#e5397d', '#5a1a78', '#fff'],
  ];
  ADS.forEach(([name, line, a, b, fg], i) => {
    const X = (i % 4) * 512, Y = (5 + Math.floor(i / 4)) * S;
    const draw = (c, s, dim) => {
      c.save(); c.setTransform(s, 0, 0, s, X * s, Y * s); c.beginPath(); c.rect(0, 0, 512, S); c.clip(); c.globalAlpha = dim;
      const g = c.createLinearGradient(0, 0, 512, 256); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, 512, S);
      c.fillStyle = 'rgba(255,255,255,0.16)';
      if (i % 4 === 0) { c.beginPath(); c.arc(430, 130, 120, 0, 7); c.fill(); c.beginPath(); c.arc(430, 130, 74, 0, 7); c.fill(); }
      else if (i % 4 === 1) for (let q = 0; q < 5; q++) { c.beginPath(); c.moveTo(300 + q * 50, 256); c.lineTo(390 + q * 50, 0); c.lineTo(410 + q * 50, 0); c.lineTo(320 + q * 50, 256); c.fill(); }
      else if (i % 4 === 2) for (let q = 0; q < 9; q++) { c.beginPath(); c.arc(360 + (q % 3) * 60, 50 + Math.floor(q / 3) * 70, 12 + q * 3, 0, 7); c.fill(); }
      else { c.beginPath(); c.moveTo(250, 256); c.lineTo(380, 90); c.lineTo(450, 180); c.lineTo(512, 110); c.lineTo(512, 256); c.fill(); }
      c.fillStyle = fg; c.textBaseline = 'middle'; c.font = '900 82px Bahnschrift, Arial Narrow, Arial, sans-serif'; c.fillText(name, 30, 108, 450);
      c.font = '700 28px Bahnschrift, Arial Narrow, Arial, sans-serif'; c.fillText(line, 32, 178, 440);
      c.restore();
    };
    draw(ctx, k, 1); if (ex) draw(ex, ke, 0.7);
  });

  // ---------------------------------------------------------------- shop signs (256 x 64)
  const NAMES = ['BAKERY', 'NOODLE BAR', 'PIZZERIA', 'FLORIST', 'BOOKS', 'PHARMACY', 'HAIR STUDIO', 'SUSHI KAI', 'SURF SHOP', 'CYCLES', 'MINI MART', 'OPTICIAN', 'TAVERNA', 'COFFEE', 'HARDWARE', 'TOY BOX',
    'LAUNDRY', 'RECORDS', 'GALLERY', 'TAILOR', 'DINER', 'GELATO', 'SEAFOOD', 'HOTEL', 'PET CORNER', 'SHOES', 'TRAVEL', 'CINEMA', 'GREEN PARK', 'PALM COURT', 'LAKE VIEW', 'SUNRISE']; // the last four name housing societies
  const COLS = [['#7a1f1f', '#ffe9c9'], ['#15324f', '#fff'], ['#205c3b', '#f7f3df'], ['#2b2b2e', '#ffd23f'], ['#f2ede0', '#a3282a'], ['#0f6d78', '#fff'], ['#5b2a6e', '#ffd9f0'], ['#d9642a', '#fff']];
  NAMES.forEach((name, i) => {
    const X = (i % 8) * S, Y = 7 * S + Math.floor(i / 8) * 64, [bg, fg] = COLS[(i * 5 + (i >> 3)) % COLS.length];
    const draw = (c, s, night2) => {
      c.save(); c.setTransform(s, 0, 0, s, X * s, Y * s); c.beginPath(); c.rect(0, 0, S, 64); c.clip();
      if (night2) c.globalAlpha = 0.28; c.fillStyle = bg; c.fillRect(0, 0, S, 64); c.globalAlpha = 1;
      c.fillStyle = fg; c.font = '900 42px Bahnschrift, Arial Narrow, Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(name, 128, 34, 226); c.restore();
    };
    draw(ctx, k, false); if (ex) draw(ex, ke, true);
  });

  const tex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };
  return { map: tex(base), glow: glow ? tex(glow) : null, bare: mask ? tex(mask) : null };
}

// Tiling strip for the service streets: u 0-0.5 carriageway with edge lines and
// a dashed centre, 0.5-0.75 pavement slabs, 0.75-1 plain concrete (kerbs).
export function buildStreetTexture(size = 512) {
  const c = canvas(size), x = c.getContext('2d'), R = new Rng(99), h = size / 2;
  x.fillStyle = '#4a4b4d'; x.fillRect(0, 0, h, size);
  for (let i = 0; i < 9000; i++) { const v = 40 + R.next() * 80; x.fillStyle = `rgba(${v},${v},${v + 3},0.35)`; x.fillRect(R.next() * h, R.next() * size, 1 + R.next() * 2, 1 + R.next() * 2); }
  x.fillStyle = 'rgba(20,20,22,0.18)'; for (const q of [0.12, 0.3, 0.6, 0.78]) x.fillRect(h * q, 0, h * 0.1, size);
  x.fillStyle = '#d9d8d0'; x.fillRect(h * 0.035, 0, h * 0.018, size); x.fillRect(h * 0.947, 0, h * 0.018, size); x.fillRect(h * 0.49, 0, h * 0.02, size * 0.45);
  const q = h / 2;
  x.fillStyle = '#8f8c86'; x.fillRect(h, 0, q, size);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 4; i++) { const l = 60 + R.next() * 10; x.fillStyle = `hsl(38,5%,${l}%)`; x.fillRect(h + i * q / 4 + 1, j * size / 16 + 1, q / 4 - 2, size / 16 - 2); }
  x.fillStyle = '#b4b2ab'; x.fillRect(h + q, 0, q, size);
  for (let j = 0; j < 8; j++) { x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(h + q, j * size / 8, q, 2); }
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(0,0,0,${R.next() * 0.12})`; x.fillRect(h + R.next() * h, R.next() * size, 2, 2); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
