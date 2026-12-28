// Homes of Free Roam's residential quarters: a modern house behind its own wall, and all
// that makes a housing society: towers, boundary wall, gate, playground, pool, pavilion.
// Same axes as the other buildings: +z is the front.
import { C, cell, shopRect } from './atlasMap.js';
import { walls, flatTop, balconySlab, proto, build } from './buildings.js';
import { PLAIN, PANE, GLOW, TRIM, DARK, ledge, doorSet, lamp, aircon, dish, potPlant, waterTank, railing, solar } from './details.js';

const WHITE = [1, 1, 1], W1 = cell(C.white);
const item = (id, kind, w, d, h, fn, extra = {}) => ({ id, kind, tags: [id], w, d, h, lods: build(fn), ...extra });
const post = (g, x, z, y0, h, s, col, tint = 0) => { g.paint(col, tint).shade(0.75, 1); g.box(x, y0, z, s, h, s, W1); g.shade(); };

// two storeys, the upper one set across the lower, a car port, a walled front garden
function bungalow() {
  const w = 12, d = 9.5, F = 4.6, z1 = d / 2, zw = z1 + F - 0.3;
  return proto('bungalow', ['bungalow'], w, d, 7.6, { shape: 'block', w, h: 6.6, d }, (g, lod) => {
    walls(g, lod, { w, d, floors: 1, fh: 3.2, bay: 4, style: 'stucco', hood: 0.55, pick: (n, f, b) => (n === 'front' ? (b === 1 ? C.stucco : b === 2 ? C.stucco : C.winWide) : n === 'back' ? C.winStucco : b % 2 ? C.stucco : C.winWide) });
    flatTop(g, lod, { w, d, y: 3.2, parapet: 0.25, plant: 0, col: 0xf1efe9, tint: 0.4 });
    walls(g, lod, { x: -1.4, z: 0.35, w: 9.2, d: d - 0.7, y: 3.2, floors: 1, fh: 3, bay: 3.1, style: 'stucco', skirt: false, hood: 0.55, pick: (n, f, b) => (n === 'front' ? (b === 1 ? C.balcony : C.winWide) : b % 2 ? C.stucco : C.winWide) });
    flatTop(g, lod, { x: -1.4, z: 0.35, w: 9.6, d: d - 0.3, y: 6.2, parapet: 0.55, plant: 0, col: 0xf1efe9, tint: 0.4 });
    // garden wall with its gate, seen from any distance
    g.paint(WHITE, 0.8).shade(0.7, 1); g.box(-2.6, -0.8, zw, 6.8, 1.9, 0.2, cell(C.stucco)); g.box(5.6, -0.8, zw, 0.7, 1.9, 0.2, cell(C.stucco)); for (const s of [1, -1]) g.box(s * (w / 2 - 0.1), -0.8, z1 + F / 2 - 0.15, 0.2, 1.9, F - 0.3, cell(C.stucco)); g.shade();
    g.paint(0xeae7df, 0.3).shade(0.8, 1); g.box(3.9, 2.75, z1 + 1.7, 4.2, 0.24, 3.4, W1, { bottom: true, skipBack: true }); g.shade(); // car port
    for (const x of [2.1, 5.7]) post(g, x, z1 + 3.1, 0, 2.75, 0.3, 0x8a5a3c);
    if (lod) return;
    g.paint(0x8a5a3c, 0).shade(0.85, 1); g.box(3.7, 3.2, z1 + 0.02, 1.2, 3, 0.16, cell(C.planks), { skipBack: true }); g.box(-0.2, 0, z1 + 0.05, 1.2, 3.1, 0.14, cell(C.planks), { skipBack: true }); g.shade(); // timber cladding
    doorSet(g, 1.35, z1, 0x5a3a24); potPlant(g, 0.55, 0, z1 + 0.45);
    balconySlab(g, -1.4, 3.05, z1, 3.2, 1.35); railing(g, 3.4, z1 - 0.3, 5.9, z1 - 0.3, 3.3, 0.95);
    g.paint(0xa9a49a, 0).shade(0.9, 1); g.box(3.9, -0.3, z1 + F / 2, 3.4, 0.34, F, cell(C.paving), { skipBack: true }); g.box(1.2, -0.3, z1 + 1.1, 1.5, 0.33, 2.2, cell(C.paving), { skipBack: true });
    g.paint(0x5f7f45, 0); g.box(-2.7, -0.3, z1 + F / 2, 6.2, 0.34, F - 0.4, W1, { skipBack: true }); g.paint(0x47703a, 0).shade(0.7, 1); g.box(-2.7, 0, zw - 0.45, 6, 0.75, 0.5, W1); g.shade();
    for (const x of [-4.8, -2.7, -0.6]) { g.paint([0xd2455a, 0xe9b93a, 0xe8e4f2][Math.round(x + 5) % 3], 0); g.blob(x, 0.35, z1 + 1.1, 0.5, 0.32, 0.4, PLAIN, 0, 0.3); }
    // gate: two leaves of bars between pillars, a lamp on each, the name plate
    for (const x of [0.95, 2.15, 5.3]) { post(g, x, zw, 0, 1.45, 0.36, 0xe6e2d8, 0.4); g.paint(TRIM, 0); g.box(x, 1.45, zw, 0.46, 0.08, 0.46, PLAIN); if (x > 1) { g.paint(0xffffff, 0); g.box(x, 1.53, zw, 0.16, 0.24, 0.16, GLOW); } }
    railing(g, 2.35, zw, 5.1, zw, 0.08, 1.25, 0x2c3236, 0.2); railing(g, 1.15, zw, 1.95, zw, 0.08, 1.15, 0x2c3236, 0.2); g.paint(DARK, 0); g.box(-0.1, 0.55, zw + 0.11, 0.7, 0.32, 0.03, PLAIN);
    g.paint(0xeae7df, 0.4).shade(0.85, 1); g.box(-4.2, 6.2, -2.6, 2.8, 2, 3, cell(C.stucco)); g.shade(); waterTank(g, -4.2, 8.2, -2.6, 0.7); railing(g, -5.9, z1 - 0.1, 3.1, z1 - 0.1, 6.75, 0.5, 0x8d9397, 0.9); // stair head and tank
    aircon(g, 5.05, 1.5, z1); aircon(g, -4.45, 3.05 - 0.55, z1); dish(g, 1.6, 6.8, z1 - 0.6); for (const x of [-2.6, 4.4]) lamp(g, x, 2.1, z1);
  }, { front: F });
}

// a tower of flats: two wings either side of a recessed stair core
function societyTower() {
  const w = 24, d = 15, floors = 11, fh = 3, y0 = 3.6, h = y0 + floors * fh, ww = 9.6, wx = (w - ww) / 2, ACC = 0x9c6248;
  return proto('societyTower', ['societyTower'], w, d, h + 3.4, { shape: 'block', w, h, d }, (g, lod) => {
    // stilted ground floor: parking behind pillars, the entrance hall in the middle
    walls(g, lod, { z: -1.2, w: w - 1.6, d: d - 3.4, floors: 1, fh: y0, bay: 5, style: 'stucco', pick: (n, f, b, m) => (n === 'front' && b !== (m >> 1) ? C.garage : C.stucco), tint: 0.4 });
    for (const s of [1, -1]) {
      walls(g, lod, { x: s * wx, w: ww, d, y: y0, floors, fh, bay: 3.2, style: 'apt', skirt: false, trim: 'front', pick: (n, f, b) => ((n === 'front' || n === 'back') ? (b === 1 ? C.balcony : C.winApt) : b === 2 ? C.winApt : C.stucco) });
      flatTop(g, lod, { x: s * wx, w: ww, d, y: h, parapet: 1, plant: 0 });
      g.paint(ACC, 0).shade(0.85, 1); g.box(s * (w / 2 - 0.5), y0, d / 2 + 0.12, 1, h - y0 + 1.6, 0.3, W1); g.box(s * (w / 2 - ww + 0.35), y0, d / 2 + 0.12, 0.7, h - y0 + 1.6, 0.3, W1); g.shade(); // coloured fins
      if (lod) { g.paint(0xd5d7d6, 0.4).shade(0.7, 0.95); for (let f = 0; f < floors; f++) g.wall(s * wx - 1.6, d / 2 + 1, s * wx + 1.6, d / 2 + 1, y0 + f * fh, y0 + f * fh + 1, W1); g.shade(); }
    }
    walls(g, lod, { z: -1, w: w - 2 * ww, d: d - 3, y: y0, floors, fh, bay: 5, style: 'glassB', skirt: false, skip: 'leftright', tint: 0, pick: () => C.ribbon });
    g.paint(ACC, 0).shade(0.85, 1); g.box(0, h, -1, w - 2 * ww + 0.4, 2.8, d - 4, W1); g.paint(0xf1efe9, 0); g.box(0, h + 2.8, -0.6, w - 2 * ww + 1.8, 0.3, d - 2.6, W1, { bottom: true }); g.shade();
    if (lod) return;
    for (const s of [1, -1]) {
      for (let f = 0; f < floors; f++) { balconySlab(g, s * wx, y0 + f * fh - 0.08, d / 2, 3.3, 1.4, f % 2 === 0); if ((f * 3 + s) % 4) aircon(g, s * wx + 2.55, y0 + f * fh + 0.35, d / 2); }
      g.paint(WHITE, 0.6).shade(0.75, 1); for (let f = 2; f < floors; f += 3) ledge(g, s * wx - ww / 2, d / 2, s * wx + ww / 2, d / 2, 0, 1, y0 + f * fh - 0.1, y0 + f * fh + 0.1, 0.09); g.shade();
      waterTank(g, s * (wx - 1.6), h, -d * 0.25); waterTank(g, s * (wx + 0.8), h, -d * 0.25); solar(g, s * wx, h + 0.2, d * 0.3, h + 1.6, -d * 0.1, 5);
      for (const x of [w / 2 - 0.6, wx, w / 2 - ww + 0.6]) post(g, s * x, d / 2 - 0.5, -0.2, y0 + 0.2, 0.55, 0xe6e2d8, 0.4);
    }
    // entrance: steps, glass doors, canopy with the lamps under it
    g.paint(0xb7b3aa, 0).shade(0.8, 1); g.box(0, -0.4, d / 2 - 0.6, 6, 0.55, 4.6, cell(C.paving), { skipBack: true }); g.box(0, -0.4, d / 2 + 1.9, 6.6, 0.4, 0.6, cell(C.paving), { skipBack: true }); g.shade();
    g.paint(0xffffff, 0); g.wall(-1.9, d / 2 - 2.86, 1.9, d / 2 - 2.86, 0.15, 2.8, PANE); g.paint(0xcfd3d5, 0); for (const x of [-1.9, -0.95, 0, 0.95, 1.9]) g.box(x, 0.15, d / 2 - 2.84, 0.07, 2.7, 0.08, PLAIN, { top: null }); g.box(0, 2.8, d / 2 - 2.84, 3.9, 0.1, 0.1, PLAIN);
    g.paint(ACC, 0).shade(0.85, 1); g.box(0, 3.1, d / 2 - 0.4, 6.4, 0.3, 4.8, W1, { bottom: true, skipBack: true }); g.shade(); for (const s of [1, -1]) { post(g, s * 2.8, d / 2 + 1.6, 0.1, 3, 0.26, 0xf1efe9); g.paint(0xffffff, 0); g.flat(s * 1.2 - 0.25, d / 2 - 0.6, s * 1.2 + 0.25, d / 2 - 0.1, 3.09, GLOW, 1, 1, false); potPlant(g, s * 2.3, 0.15, d / 2 - 2.3, 1.3); }
  });
}

const societyItems = () => [
  // 6 m of boundary wall: plinth, plaster panel, coping, railing above, a pillar at one end
  item('societyWall', 'fence', 6, 0.3, 2.2, (g, lod) => {
    g.paint(WHITE, 0.7).shade(0.65, 1); g.box(0, -0.9, 0, 6.02, 2.1, 0.18, cell(C.stucco), { nu: lod ? 1 : 2, nd: 1 }); g.shade(); g.paint(0x9c6248, 0); g.box(0, 1.2, 0, 6.04, 0.08, 0.28, PLAIN); post(g, -3, 0, -0.9, 3, 0.42, 0xe8e3d8, 0.4); g.paint(0x9c6248, 0); g.box(-3, 2.1, 0, 0.52, 0.09, 0.52, PLAIN);
    if (lod) { g.paint(0x3a4146, 0); g.box(0, 1.95, 0, 6, 0.07, 0.05, PLAIN); return; } railing(g, -2.8, 0, 2.95, 0, 1.28, 0.72, 0x3a4146, 0.32);
  }),
  // the gate, 9 m clear between its pillars: a beam with the name, a guard's cabin, a raised barrier
  item('societyGate', 'billboard', 16, 3.4, 6.6, (g, lod) => {
    for (const s of [1, -1]) { g.paint(0xe8e3d8, 0.4).shade(0.75, 1); g.box(s * 5.2, -0.6, 0, 1.3, 6.4, 1.3, cell(C.stucco)); g.paint(0x9c6248, 0); g.box(s * 5.2, -0.6, 0.68, 0.7, 6.4, 0.12, W1); g.shade(); }
    g.paint(0x9c6248, 0).shade(0.85, 1); g.box(0, 4.6, 0, 12.6, 0.9, 1, W1, { bottom: true }); g.paint(0xf1efe9, 0); g.box(0, 5.5, 0, 13.2, 0.22, 2.2, W1, { bottom: true }); g.shade();
    g.paint(0x1d2f2a, 0); g.box(0, 4.55, 0.56, 6.2, 1.02, 0.14, W1); g.paint(WHITE, 0); g.cell = 1; g.wall(-2.9, 0.64, 2.9, 0.64, 4.68, 5.44, shopRect()); g.cell = 0;
    const X = 7.4, Z = -0.6; g.paint(0xf1efe9, 0.3).shade(0.75, 1); g.box(X, -0.6, Z, 2.4, 3.1, 2.4, cell(C.stucco)); g.paint(0x9c6248, 0); g.box(X, 2.5, Z, 3.1, 0.18, 3.1, W1, { bottom: true }); g.shade(); // cabin
    g.paint(0xffffff, 0); g.wall(X - 0.85, Z + 1.215, X + 0.85, Z + 1.215, 1, 2.05, PANE); g.wall(X - 1.215, Z - 0.8, X - 1.215, Z + 0.8, 1, 2.05, PANE);
    if (lod) return;
    g.paint(TRIM, 0); g.box(X, 0.9, Z + 1.3, 2, 0.08, 0.24, PLAIN); lamp(g, X, 2.12, Z + 1.2); for (const s of [1, -1]) { g.paint(0xffffff, 0); g.flat(s * 3 - 0.3, -0.2, s * 3 + 0.3, 0.2, 4.59, GLOW, 1, 1, false); }
    g.paint(0x2c3236, 0); g.box(4.2, 0, 0.9, 0.35, 1.05, 0.35, W1); for (let k = 0; k < 7; k++) { g.paint(k % 2 ? 0xc23b2c : 0xf4f3ef, 0); g.box(4.2 - k * 0.07, 1.05 + k * 0.56, 0.9, 0.12, 0.56, 0.08, PLAIN); }
    for (const s of [1, -1]) { const x = s * 4.45; g.paint(0x2c3236, 0); for (const y of [0.15, 1, 1.9]) g.box(x, y, -2, 0.07, 0.07, 3.6, PLAIN); for (let k = 0; k <= 10; k++) g.box(x, 0.1, -0.25 - k * 0.35, 0.045, 1.95, 0.045, PLAIN, { top: null }); } // leaves of the gate, open
    potPlant(g, -6.6, 0, 0.7, 1.5); potPlant(g, 6, 0, 1.1, 1.2);
  }),
  // slide, swings, climbing dome and seesaw on a sand bed
  item('playground', 'prop', 13, 11, 3.2, (g, lod) => {
    g.paint(0xd9bd8a, 0); g.box(0, -0.4, 0, 13, 0.46, 11, W1); g.paint(0x9c6248, 0); for (const s of [1, -1]) { g.box(0, -0.3, s * 5.5, 13.2, 0.48, 0.2, W1); g.box(s * 6.5, -0.3, 0, 0.2, 0.48, 11, W1); }
    const bar = (x0, y0, z0, x1, y1, z1, t, col) => { g.paint(col, 0); g.quad([x0 - t, y0, z0], [x0 + t, y0, z0], [x1 + t, y1, z1], [x1 - t, y1, z1], PLAIN); g.quad([x0 + t, y0, z0], [x0 - t, y0, z0], [x1 - t, y1, z1], [x1 + t, y1, z1], PLAIN); g.quad([x0, y0, z0 + t], [x0, y0, z0 - t], [x1, y1, z1 - t], [x1, y1, z1 + t], PLAIN); g.quad([x0, y0, z0 - t], [x0, y0, z0 + t], [x1, y1, z1 + t], [x1, y1, z1 - t], PLAIN); };
    for (const a of [-4.4, -3]) for (const b of [-3, -1.6]) bar(a, 0, b, a, 3, b, 0.06, 0x2d6fb0); g.paint(0xf0b429, 0); g.box(-3.7, 1.5, -2.3, 1.5, 0.12, 1.5, W1, { bottom: true }); g.paint(0xd8412f, 0); g.tube(-3.7, 2.9, -2.3, 1.25, 0.05, 0.75, 4, W1); // tower and roof
    g.paint(0xf0b429, 0); g.quad([-4.05, 0.25, 2.2], [-3.35, 0.25, 2.2], [-3.35, 1.6, -1.55], [-4.05, 1.6, -1.55], W1); for (const s of [1, -1]) bar(-3.7 + s * 0.36, 0.35, 2.2, -3.7 + s * 0.36, 1.75, -1.55, 0.08, 0xd8412f);
    for (const x of [0.6, 4.8]) for (const s of [1, -1]) bar(x, 0, -2.5 + s * 0.9, x, 2.5, -2.5, 0.06, 0xd8412f); bar(0.6, 2.5, -2.5, 4.8, 2.52, -2.5, 0.06, 0xd8412f); g.paint(0xd8412f, 0); g.box(2.7, 2.44, -2.5, 4.2, 0.1, 0.1, PLAIN);
    for (const x of [1.9, 3.5]) { for (const s of [1, -1]) bar(x + s * 0.24, 0.6, -2.4, x + s * 0.24, 2.45, -2.5, 0.014, 0x55595c); g.paint(0x1f2427, 0); g.box(x, 0.55, -2.4, 0.55, 0.06, 0.26, PLAIN); }
    if (lod) return;
    for (let k = 0; k < 6; k++) { const a = k / 6 * 6.2832, b = (k + 1) / 6 * 6.2832, P = (t, r, y) => [3 + Math.cos(t) * r, y, 2.6 + Math.sin(t) * r]; bar(...P(a, 1.6, 0), ...P(a, 1.25, 1), 0.035, 0x2f9a6a); bar(...P(a, 1.25, 1), ...P(a, 0.4, 1.65), 0.035, 0x2f9a6a); bar(...P(a, 1.25, 1), ...P(b, 1.25, 1), 0.035, 0xf0b429); bar(...P(a, 0.4, 1.65), ...P(b, 0.4, 1.65), 0.035, 0xf0b429); }
    for (let k = 0; k < 4; k++) { g.paint(0x9aa0a4, 0); g.box(-3.7, 0.3 + k * 0.35, -3.1, 1.3, 0.05, 0.08, PLAIN); } bar(-1.4, 0.35, 3.9, 0.9, 0.95, 3.9, 0.09, 0x2d6fb0); g.paint(0x55595c, 0); g.tube(-0.25, 0, 3.9, 0.22, 0.08, 0.62, 6, PLAIN);
  }),
  // pool with its deck, loungers and parasols
  item('societyPool', 'prop', 15, 9, 2.6, (g, lod) => {
    g.paint(0xcbbfa9, 0); g.box(0, -0.4, 0, 15, 0.52, 9, cell(C.paving), { nu: 4, nd: 3, top: false }); for (const [a, b, c, e] of [[-7.5, -4.5, 7.5, -2.6], [-7.5, 2.2, 7.5, 4.5], [-7.5, -2.6, -5.8, 2.2], [5.8, -2.6, 7.5, 2.2]]) g.flat(a, b, c, e, 0.12, cell(C.paving), Math.max(1, Math.round((c - a) / 3)), 1);
    g.paint(0x3fb0c4, 0); g.flat(-5.8, -2.6, 5.8, 2.2, 0.05, PANE); g.paint(0x49bccd, 0); g.flat(-5.6, -2.4, 5.6, 2, 0.06, W1); g.paint(0xf4f3ef, 0); for (const s of [-2.6, 2.2]) g.box(0, 0.1, s, 11.8, 0.09, 0.3, W1); for (const s of [1, -1]) g.box(s * 5.8, 0.1, -0.2, 0.3, 0.09, 4.8, W1);
    for (let k = 0; k < 4; k++) { const x = -5 + k * 3.3; if (k % 2) { g.paint(0xe9e6df, 0); g.tube(x + 0.8, 0.1, 3.5, 0.035, 0.035, 2.3, 4, PLAIN); g.paint([0xd8462f, 0x2d6f86][k >> 1], 0); g.tube(x + 0.8, 2, 3.5, 1.25, 0.05, 0.5, lod ? 6 : 9, cell(C.siding)); } if (lod) continue; g.paint(0xf4f4f2, 0); g.box(x, 0.12, 3.5, 0.65, 0.3, 1.3, PLAIN); g.quad([x - 0.32, 0.42, 4.1], [x + 0.32, 0.42, 4.1], [x + 0.32, 0.95, 4.4], [x - 0.32, 0.95, 4.4], PLAIN); g.quad([x + 0.32, 0.42, 4.12], [x - 0.32, 0.42, 4.12], [x - 0.32, 0.95, 4.42], [x + 0.32, 0.95, 4.42], PLAIN); }
    if (!lod) railing(g, 5, -2.6, 5.4, -2.6, 0.12, 0.8, 0xc5cacd, 0.4);
  }),
  // garden pavilion
  item('pavilion', 'prop', 5, 5, 4.2, (g, lod) => {
    g.paint(0xb7b3aa, 0).shade(0.8, 1); g.tube(0, -0.4, 0, 2.7, 2.5, 0.7, 8, cell(C.paving), { cap: true }); g.shade(); for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * 6.2832; g.paint(0xf1efe9, 0); g.box(Math.cos(a) * 2.1, 0.3, Math.sin(a) * 2.1, 0.17, 2.5, 0.17, PLAIN, { top: null }); }
    g.paint(0x9c6248, 0).shade(0.8, 1); g.tube(0, 2.75, 0, 2.9, 0.15, 1.35, 8, cell(C.tiles)); g.shade(0.6, 0.6); g.paint(0xe9e6df, 0); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.2832, b = (k + 1) / 8 * 6.2832; g.tri([Math.cos(a) * 2.9, 2.75, Math.sin(a) * 2.9], [Math.cos(b) * 2.9, 2.75, Math.sin(b) * 2.9], [0, 2.9, 0], PLAIN); } g.shade();
    if (!lod) { g.paint(0x8a5f3a, 0); for (const s of [1, -1]) g.box(0, 0.3, s * 1.5, 2.4, 0.45, 0.45, cell(C.planks)); g.paint(0xffffff, 0); g.tube(0, 2.4, 0, 0.12, 0.16, 0.3, 6, GLOW); }
  }),
];

export const homePrototypes = () => [bungalow(), societyTower(), ...societyItems()];
