// Street furniture, fences, vehicles, signs, wires and ground slabs.
// Same axes as the buildings: +z faces the street, +x runs along it.
import { Geo } from './builder.js';
import { C, cell, signRect } from './atlasMap.js';

const W1 = cell(C.white), WHITE = [1, 1, 1];
const lods = (fn) => [0, 1].map((lod) => { const g = new Geo(); fn(g, lod); return g.build(); });
const P = (id, kind, w, d, h, fn, extra = {}) => ({ id, kind, tags: [kind], w, d, h, lods: lods(fn), ...extra });

// ------------------------------------------------------------------ parked vehicles
// profile runs nose (+x) to tail along the kerb
function vehicle(id, o) {
  const { l, w = 1.8, body, cabin, van = false } = o;
  return P(id, 'car', l, w, o.h, (g, lod) => {
    const z = w / 2;
    g.paint(WHITE, 1).shade(0.8, 1); g.extrude(body, -z, z, W1); g.shade();
    if (cabin) { g.paint(0xffffff, 0); g.extrude(cabin, -z + 0.12, z - 0.12, cell(C.darkglass)); g.paint(WHITE, 1); const [a, b] = [cabin[2], cabin[3]]; g.flat(b[0] - 0.02, -z + 0.14, a[0] + 0.02, z - 0.14, a[1] + 0.015, W1); }
    if (van) { g.paint(0xffffff, 0); g.quad([l * 0.5 - 0.42, 1.1, z - 0.15], [l * 0.5 - 0.42, 1.1, -z + 0.15], [l * 0.5 - 0.98, 1.85, -z + 0.15], [l * 0.5 - 0.98, 1.85, z - 0.15], cell(C.darkglass)); for (const s of [1, -1]) g.wall(s > 0 ? l * 0.5 - 1.85 : l * 0.5 - 0.95, s * (z + 0.015), s > 0 ? l * 0.5 - 0.95 : l * 0.5 - 1.85, s * (z + 0.015), 1.15, 1.8, cell(C.darkglass)); }
    // wheels
    g.paint(0x17181a, 0);
    for (const x of [l * 0.31, -l * 0.31]) for (const s of [1, -1]) {
      if (lod) { g.wall(s > 0 ? x - 0.3 : x + 0.3, s * (z + 0.01), s > 0 ? x + 0.3 : x - 0.3, s * (z + 0.01), 0, 0.6, W1); continue; }
      const n = 9, r = 0.33, zz = s * (z + 0.02);
      for (let k = 0; k < n; k++) { const a0 = (k / n) * 6.2832 * s, a1 = ((k + 1) / n) * 6.2832 * s; g.tri([x + Math.cos(a0) * r, r + Math.sin(a0) * r, zz], [x + Math.cos(a1) * r, r + Math.sin(a1) * r, zz], [x, r, zz], W1); }
      g.paint(0xa8adb2, 0); for (let k = 0; k < 6; k++) { const a0 = (k / 6) * 6.2832 * s, a1 = ((k + 1) / 6) * 6.2832 * s, q = 0.19; g.tri([x + Math.cos(a0) * q, r + Math.sin(a0) * q, zz + s * 0.01], [x + Math.cos(a1) * q, r + Math.sin(a1) * q, zz + s * 0.01], [x, r, zz + s * 0.01], W1); } g.paint(0x17181a, 0);
    }
    // contact shadow on the road
    g.paint(0x0c0c0d, 0); g.flat(-l / 2 + 0.15, -z + 0.05, l / 2 - 0.15, z - 0.05, 0.16, W1);
    if (lod) return;
    for (const s of [1, -1]) { g.paint(0xf4f1e6, 0); g.quad([l / 2 + 0.01, 0.58, s * (z - 0.18) + 0.18], [l / 2 + 0.01, 0.58, s * (z - 0.18) - 0.18], [l / 2 - 0.03, 0.74, s * (z - 0.18) - 0.18], [l / 2 - 0.03, 0.74, s * (z - 0.18) + 0.18], W1); g.paint(0xa01818, 0); g.quad([-l / 2 - 0.01, 0.62, s * (z - 0.18) - 0.18], [-l / 2 - 0.01, 0.62, s * (z - 0.18) + 0.18], [-l / 2 + 0.02, 0.82, s * (z - 0.18) + 0.18], [-l / 2 + 0.02, 0.82, s * (z - 0.18) - 0.18], W1); }
    g.paint(0xe9e9e4, 0); g.quad([l / 2 + 0.015, 0.36, 0.26], [l / 2 + 0.015, 0.36, -0.26], [l / 2 + 0.01, 0.47, -0.26], [l / 2 + 0.01, 0.47, 0.26], W1);
  }, { car: true });
}

export function streetPrototypes(theme) {
  const col = (g, c, t = 0) => g.paint(c, t);
  const list = [
    // ---------------------------------------------------------------- lamps
    P('lampModern', 'lamp', 0.4, 3, 8.6, (g, lod) => { col(g, 0x4a5056); g.tube(0, -0.4, 0, 0.11, 0.06, 8.7, lod ? 4 : 7, W1); g.box(0, 8.2, 0.95, 0.07, 0.08, 1.9, W1); g.box(0, 8.14, 1.9, 0.3, 0.1, 0.8, W1); col(g, 0xffffff); g.flat(-0.12, 1.55, 0.12, 2.25, 8.13, cell(C.glow), 1, 1, false); }),
    P('lampTwin', 'lamp', 0.4, 5, 9.4, (g, lod) => { col(g, 0x3b4045); g.tube(0, -0.4, 0, 0.14, 0.08, 9.4, lod ? 4 : 7, W1); g.box(0, 9, 0, 0.08, 0.08, 4, W1); for (const s of [1, -1]) { col(g, 0x3b4045); g.box(0, 8.93, s * 2, 0.32, 0.12, 0.9, W1); col(g, 0xffffff); g.flat(-0.13, s * 2 - 0.4, 0.13, s * 2 + 0.4, 8.92, cell(C.glow), 1, 1, false); } }),
    P('lampClassic', 'lamp', 0.5, 0.5, 4.6, (g, lod) => { const s = lod ? 4 : 7; col(g, 0x24302b); g.tube(0, -0.3, 0, 0.16, 0.1, 0.9, s, W1); g.tube(0, 0.6, 0, 0.065, 0.05, 3, s, W1); col(g, 0xffffff); g.tube(0, 3.6, 0, 0.13, 0.21, 0.55, s, cell(C.glow)); col(g, 0x24302b); g.tube(0, 4.15, 0, 0.3, 0.02, 0.34, s, W1); }),
    // ---------------------------------------------------------------- power lines
    P('utility', 'pole', 0.4, 2.2, 9.6, (g, lod) => { col(g, 0x7a6450); g.tube(0, -1, 0, 0.17, 0.12, 10.4, lod ? 4 : 7, cell(C.planks)); g.box(0, 8.75, 0, 0.13, 0.14, 2.3, cell(C.planks)); if (!lod) { g.box(0, 7.9, 0, 0.12, 0.12, 1.5, cell(C.planks)); col(g, 0xd9d9d2); for (const z of [-1.05, 0, 1.05]) g.tube(0, 8.89, z, 0.055, 0.04, 0.2, 5, W1); } }),
    P('utilityBox', 'pole', 0.9, 2.2, 9.6, (g, lod) => { col(g, 0x7a6450); g.tube(0, -1, 0, 0.17, 0.12, 10.4, lod ? 4 : 7, cell(C.planks)); g.box(0, 8.75, 0, 0.13, 0.14, 2.3, cell(C.planks)); col(g, 0x8c9396); g.tube(0, 6.2, 0.42, 0.3, 0.3, 1.1, lod ? 5 : 8, cell(C.corrugated), { cap: true }); if (!lod) { col(g, 0xd9d9d2); for (const z of [-1.05, 0, 1.05]) g.tube(0, 8.89, z, 0.055, 0.04, 0.2, 5, W1); } }),
    // three sagging wires, 1 m of span along x; scaled and sheared to fit two poles
    P('cable', 'cable', 1, 2.2, 0.4, (g, lod) => { col(g, 0x1b1c1e); const n = lod ? 5 : 9, t = 0.022; for (const z of lod ? [0] : [-1.05, 0, 1.05]) for (let k = 0; k < n; k++) { const a = -0.5 + k / n, b = -0.5 + (k + 1) / n, y = (x) => -(1 - 4 * x * x); g.quad([a, y(a) - t, z], [b, y(b) - t, z], [b, y(b) + t, z], [a, y(a) + t, z], W1); g.quad([b, y(b) - t, z], [a, y(a) - t, z], [a, y(a) + t, z], [b, y(b) + t, z], W1); } }),
    // ---------------------------------------------------------------- signs
    P('signRound', 'sign', 0.7, 0.1, 2.8, (g, lod) => { col(g, 0x8b9094); g.tube(0, -0.4, 0, 0.035, 0.035, 3, 4, W1); const r = signRect(0), n = lod ? 8 : 14, um = (r[0] + r[2]) / 2, vm = (r[1] + r[3]) / 2, h = (r[2] - r[0]) / 2; col(g, 0xffffff); g.cell = 1; for (let k = 0; k < n; k++) { const a = (k / n) * 6.2832, b = ((k + 1) / n) * 6.2832, i0 = g.vert([Math.cos(a) * 0.36, 2.45 + Math.sin(a) * 0.36, 0.05], [0, 0, 1], um + Math.cos(a) * h * 0.95, vm + Math.sin(a) * h * 0.95, 1); g.vert([Math.cos(b) * 0.36, 2.45 + Math.sin(b) * 0.36, 0.05], [0, 0, 1], um + Math.cos(b) * h * 0.95, vm + Math.sin(b) * h * 0.95, 1); g.vert([0, 2.45, 0.05], [0, 0, 1], um, vm, 1); g.i.push(i0, i0 + 1, i0 + 2); } g.cell = 0; }),
    P('signTri', 'sign', 0.8, 0.1, 2.8, (g) => { col(g, 0x8b9094); g.tube(0, -0.4, 0, 0.035, 0.035, 3, 4, W1); col(g, 0xffffff); g.cell = 1; g.tri([-0.45, 2.05, 0.05], [0.45, 2.05, 0.05], [0, 2.85, 0.05], signRect(4)); g.cell = 0; }),
    P('signPlate', 'sign', 0.7, 0.1, 2.8, (g) => { col(g, 0x8b9094); g.tube(0, -0.4, 0, 0.035, 0.035, 3, 4, W1); g.box(0, 2.08, 0, 0.72, 0.72, 0.03, W1); col(g, 0xffffff); g.cell = 1; g.wall(-0.35, 0.04, 0.35, 0.04, 2.1, 2.78, signRect(8)); g.cell = 0; }),
    P('trafficLight', 'sign', 0.4, 3.4, 5.6, (g, lod) => { col(g, 0x2b2f33); g.tube(0, -0.4, 0, 0.1, 0.08, 6, lod ? 4 : 6, W1); g.box(0, 5.45, 1.6, 0.1, 0.12, 3.2, W1); for (const [z, y] of [[3, 4.45], [0.24, 2.4]]) { col(g, 0x16181a); g.box(0, y, z, 0.34, 1.05, 0.34, W1); [[0xff3a2a, 0.72], [0x5a4210, 0.4], [0x12402a, 0.08]].forEach(([c, o]) => { col(g, c); for (const s of [1, -1]) g.wall(s * 0.175, z + s * 0.11, s * 0.175, z - s * 0.11, y + o, y + o + 0.24, o > 0.7 ? cell(C.glow) : W1); }); } }),
    // ---------------------------------------------------------------- furniture
    P('bench', 'prop', 1.8, 0.7, 0.9, (g) => { col(g, 0x8a5f3a); g.box(0, 0.42, 0, 1.8, 0.07, 0.5, cell(C.planks)); g.box(0, 0.62, -0.24, 1.8, 0.32, 0.06, cell(C.planks)); col(g, 0x2f3336); for (const x of [-0.7, 0.7]) g.box(x, 0, 0, 0.08, 0.44, 0.46, W1, { top: null }); }),
    P('bin', 'prop', 0.5, 0.5, 1, (g, lod) => { col(g, 0x2e4a3c); g.tube(0, 0, 0, 0.22, 0.27, 0.9, lod ? 5 : 8, W1); col(g, 0x1c1f21); g.tube(0, 0.9, 0, 0.29, 0.12, 0.14, lod ? 5 : 8, W1, { cap: true }); }),
    P('hydrant', 'prop', 0.4, 0.4, 0.8, (g, lod) => { col(g, 0xc9341f); g.tube(0, 0, 0, 0.14, 0.12, 0.6, lod ? 4 : 7, W1); g.tube(0, 0.6, 0, 0.16, 0.03, 0.18, lod ? 4 : 7, W1); if (!lod) g.box(0, 0.36, 0, 0.42, 0.12, 0.12, W1); }),
    P('mailbox', 'prop', 0.4, 0.5, 1.2, (g) => { col(g, 0x5c4a3a); g.box(0, -0.2, 0, 0.09, 1.2, 0.09, W1); col(g, 0xffffff, 1); g.box(0, 0.95, 0.02, 0.24, 0.26, 0.46, W1); }),
    P('planter', 'prop', 1.4, 0.7, 0.9, (g) => { col(g, 0xa9a59b); g.box(0, 0, 0, 1.4, 0.5, 0.6, cell(C.panel)); col(g, 0x4f7a3a); g.blob(0, 0.6, 0, 0.62, 0.3, 0.26, W1, 0, 0.3); }),
    P('bollard', 'prop', 0.2, 0.2, 0.95, (g, lod) => { col(g, 0x33383c); g.tube(0, 0, 0, 0.08, 0.07, 0.9, lod ? 4 : 6, W1, { cap: true }); col(g, 0xf2f0e6); g.tube(0, 0.62, 0, 0.082, 0.08, 0.12, lod ? 4 : 6, W1); }),
    P('busStop', 'sign', 4.2, 1.7, 2.6, (g) => { col(g, 0x3a3f44); for (const x of [-2, 2]) for (const z of [-0.7, 0.6]) g.box(x, 0, z, 0.08, 2.4, 0.08, W1, { top: null }); g.box(0, 2.4, 0, 4.3, 0.1, 1.7, W1, { bottom: true }); col(g, 0x9fb6c2); g.box(0, 0.35, -0.7, 3.9, 1.9, 0.04, cell(C.darkglass)); col(g, 0x8a5f3a); g.box(-0.3, 0.45, -0.4, 2.4, 0.06, 0.4, cell(C.planks)); col(g, 0xffffff); g.box(2, 0.35, -0.1, 0.12, 1.9, 1.1, cell(C.glow)); }),
    P('cafeSet', 'prop', 2.6, 2.6, 2.6, (g, lod) => { col(g, 0xeceae3); g.tube(0, 0, 0, 0.04, 0.04, 2.4, 4, W1); g.tube(0, 0.72, 0, 0.55, 0.55, 0.05, lod ? 5 : 9, W1, { cap: true }); col(g, 0xffffff, 1); g.tube(0, 2.1, 0, 1.45, 0.05, 0.55, lod ? 6 : 9, cell(C.siding)); if (!lod) { col(g, 0x5a3f2a); for (let k = 0; k < 4; k++) { const a = k * 1.571, x = Math.cos(a), z = Math.sin(a); g.box(x, 0.4, z, 0.42, 0.05, 0.42, W1); g.box(x * 1.2, 0.4, z * 1.2, Math.abs(z) > 0.5 ? 0.42 : 0.05, 0.5, Math.abs(z) > 0.5 ? 0.05 : 0.42, W1); g.box(x, 0, z, 0.05, 0.4, 0.05, W1, { top: null }); } } }),
    P('flag', 'lamp', 0.3, 0.3, 9, (g) => { col(g, 0xd8dbdc); g.tube(0, -0.4, 0, 0.07, 0.04, 9.2, 5, W1); col(g, 0xffffff, 1); for (let k = 0; k < 3; k++) { const x0 = 0.05 + k * 0.6, x1 = x0 + 0.6, z = [0, 0.16, -0.06, 0.12]; g.quad([x0, 7.2, z[k]], [x1, 7.2, z[k + 1]], [x1, 8.6, z[k + 1]], [x0, 8.6, z[k]], W1); g.quad([x1, 7.2, z[k + 1]], [x0, 7.2, z[k]], [x0, 8.6, z[k]], [x1, 8.6, z[k + 1]], W1); } }),
    P('containers', 'prop', 12.2, 2.5, 2.6, (g) => { col(g, 0xffffff, 1); g.shade(0.85, 1); g.box(0, 0, 0, 12.2, 2.59, 2.44, cell(C.container), { nu: 3, nd: 1 }); }, { kind: 'car', tags: ['container'] }),
    P('pallets', 'prop', 1.3, 1.1, 1.2, (g) => { col(g, 0xb08a5a); for (let k = 0; k < 5; k++) g.box((k % 2) * 0.06, k * 0.2, 0, 1.2, 0.13, 1, cell(C.planks)); }),
    // ---------------------------------------------------------------- walls and barriers (3 m bays)
    P('stoneWall', 'fence', 3, 0.4, 1.1, (g, lod) => { col(g, 0xffffff, 1); g.shade(0.65, 1); g.box(0, -0.8, 0, 3.02, 1.8, 0.34, cell(C.brick), { nu: lod ? 1 : 2, nd: 1 }); g.shade(); col(g, 0xd6d1c6); g.box(0, 1, 0, 3.04, 0.1, 0.46, cell(C.panel)); }),
    P('plasterWall', 'fence', 3, 0.3, 1.7, (g) => { col(g, 0xffffff, 1); g.shade(0.65, 1); g.box(0, -0.8, 0, 3.02, 2.4, 0.26, cell(C.stucco)); g.shade(); col(g, 0xa7583a); g.box(0, 1.6, 0, 3.04, 0.12, 0.42, cell(C.tiles)); }),
    P('boardFence', 'fence', 3, 0.15, 1.8, (g) => { col(g, 0xffffff, 1); g.shade(0.6, 1); g.box(0, -0.3, 0, 3.02, 2.1, 0.08, cell(C.planks)); g.shade(); }),
    P('guardrail', 'fence', 4, 0.3, 0.8, (g) => { col(g, 0xaeb3b7); g.box(0, 0.45, 0, 4.02, 0.3, 0.07, W1); for (const x of [-1, 1]) g.box(x, -0.4, -0.1, 0.1, 1.1, 0.12, W1); }),
    P('logRail', 'fence', 3, 0.2, 1, (g) => { col(g, 0x7d6148); for (const y of [0.42, 0.85]) g.box(0, y, 0, 3.02, 0.12, 0.1, cell(C.planks)); g.box(-1.5, -0.4, 0, 0.16, 1.5, 0.16, cell(C.planks)); }),
    // ---------------------------------------------------------------- ground slabs: 1 x 1 m, scaled and sheared onto the slope
    P('slabAsphalt', 'slab', 1, 1, 0, (g) => { col(g, 0xffffff, 1); g.flat(-0.5, -0.5, 0.5, 0.5, 0, cell(C.asphalt), 2, 2); }),
    P('slabPaving', 'slab', 1, 1, 0, (g) => { col(g, 0xffffff, 1); g.flat(-0.5, -0.5, 0.5, 0.5, 0, cell(C.paving), 3, 3); }),
    P('zebra', 'slab', 1, 1, 0, (g) => { col(g, 0xe2e1da); for (let k = 0; k < 7; k++) g.flat(-0.5, -0.5 + (k + 0.2) / 7, 0.5, -0.5 + (k + 0.75) / 7, 0, W1); }),
    P('bays', 'slab', 1, 1, 0, (g) => { col(g, 0xe2e1da); for (let k = 0; k <= 4; k++) g.flat(-0.5 + k * 0.248, -0.5, -0.5 + k * 0.248 + 0.008, 0.5, 0, W1); }),
    // ---------------------------------------------------------------- vehicles
    vehicle('hatch', { l: 4, h: 1.5, body: [[-2, 0.3], [2, 0.3], [2, 0.66], [1.1, 0.92], [-1.95, 0.95]], cabin: [[-1.85, 0.93], [1, 0.91], [0.35, 1.47], [-1.5, 1.47]] }),
    vehicle('sedan', { l: 4.6, h: 1.45, body: [[-2.3, 0.3], [2.3, 0.3], [2.3, 0.66], [1.25, 0.88], [-2.25, 0.96]], cabin: [[-1.75, 0.92], [1.15, 0.88], [0.4, 1.42], [-1.05, 1.42]] }),
    vehicle('suv', { l: 4.7, w: 1.95, h: 1.75, body: [[-2.35, 0.36], [2.35, 0.36], [2.35, 0.88], [1.4, 1.08], [-2.3, 1.12]], cabin: [[-2.2, 1.1], [1.25, 1.07], [0.65, 1.72], [-2, 1.72]] }),
    vehicle('van', { l: 5.4, w: 2, h: 2.3, van: true, body: [[-2.7, 0.35], [2.7, 0.35], [2.7, 0.9], [2.3, 1.08], [1.7, 1.95], [1.4, 2.25], [-2.7, 2.25]] }),
  ];
  if (theme === 'coast' || theme === 'city') list.push(P('yacht', 'billboard', 11, 3.4, 13, (g, lod) => {
    // moored on the water: hull, cabin, mast and furled sail
    const hull = [[-5, -0.4], [4.2, -0.4], [5.6, 1.1], [-5.2, 1.1]]; g.paint(WHITE, 1).shade(0.85, 1); g.extrude(hull, -1.5, 1.5, W1); g.shade(); col(g, 0xb58a5a); g.flat(-5.1, -1.45, 5.2, 1.45, 1.12, cell(C.planks), 3, 1);
    col(g, 0xf4f4f0); g.box(-0.6, 1.1, 0, 4, 0.8, 2, W1); col(g, 0x1d2a35); g.box(-0.6, 1.35, 0, 4.03, 0.32, 2.03, cell(C.darkglass)); col(g, 0xe4e6e6); g.tube(0.8, 1.1, 0, 0.09, 0.06, 11.4, 4, W1); g.box(-1.6, 2.6, 0, 4.6, 0.28, 0.24, W1);
    if (!lod) for (const x of [-5, 5.4]) { g.quad([0.8, 12.4, 0.02], [x, 1.2, 0.02], [x + 0.05, 1.2, 0.02], [0.85, 12.4, 0.02], W1); g.quad([0.85, 12.4, -0.02], [x + 0.05, 1.2, -0.02], [x, 1.2, -0.02], [0.8, 12.4, -0.02], W1); }
  }));
  return list;
}
