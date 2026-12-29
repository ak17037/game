// Trees, bushes, hedges and grass. Crowns are clusters of leaf cards around a
// dark core, with normals that point away from the crown's centre so a cluster
// is lit like one soft volume instead of a pile of flat cards.
import { Geo } from './builder.js';
import { L, leaf, impostorCell } from './atlasMap.js';
import { Rng } from '../../core/rng.js';

const GREEN = [1, 1, 1];

// shapes and leaves made in Blender, once trees.js has loaded them
export const treeKit = { shapes: null, sheet: null, plants: null };

// places on the plant sheet (tools/blender/plants/pl_sheet.py): cell, left, top, right, bottom in
// its 512 pixels, then width and height in metres
const PLANT = {
  tall: [L.grass, 0, 0, 512, 229, 1, 0.45], turfA: [L.grass, 0, 231, 512, 370, 0.9, 0.25], turfB: [L.grass, 0, 372, 512, 511, 0.9, 0.25],
  yellow: [L.flowers, 1, 1, 255, 255, 0.40, 0.40], white: [L.flowers, 257, 1, 511, 255, 0.62, 0.62], pink: [L.flowers, 1, 257, 255, 511, 0.44, 0.44], orange: [L.flowers, 257, 257, 511, 511, 0.40, 0.40],
  frondA: [L.fern, 1, 1, 255, 511, 0.2, 0.8], frondB: [L.fern, 257, 1, 511, 511, 0.2, 0.8],
};
const spot = (k) => { const [id, x0, y0, x1, y1] = PLANT[k], [u0, v1, u1, v0] = leaf(id), w = u1 - u0, h = v1 - v0; return [u0 + w * x0 / 512, v0 + h * y1 / 512, u0 + w * x1 / 512, v0 + h * y0 / 512]; };

// A patch of ground cover: small cut-outs standing criss-cross within a circle, rooted a little
// deep so that they stay in the ground on a slope. what: [kind, how many, how large]
function patchOf(g, seed, r, what, lod) {
  const R = new Rng(seed), up = [0, 1, 0]; g.paint(GREEN, 1);
  for (const [kind, n, size] of what) {
    const [, , , , , w0, h0] = PLANT[kind], rect = spot(kind), m = lod ? Math.max(1, Math.round(n * 0.45)) : n, big = lod ? 1.45 : 1;
    for (let k = 0; k < m; k++) {
      const a = k * 2.39996 + seed, d = r * Math.sqrt((k + 0.4) / m), t = R.next() * 3.1416, s = size * R.range(0.72, 1.2), w = w0 * s * big / 2, h = h0 * s * (lod ? 1.08 : 1), x = Math.cos(a) * d, z = Math.sin(a) * d, dx = Math.cos(t) * w, dz = Math.sin(t) * w, tilt = R.range(-0.25, 0.25) * h, flower = PLANT[kind][0] === L.flowers, v = flower ? 0.95 : R.range(0.82, 1.1), y = -0.035, sway = h * 0.09;
      g.paint(GREEN, flower ? 0 : 1); // petals keep their own colour, grass takes that of the place
      const flip = R.chance(0.5) ? [rect[2], rect[1], rect[0], rect[3]] : rect;
      g.quad([x - dx, y, z - dz], [x + dx, y, z + dz], [x + dx - dz / w * tilt, y + h, z + dz + dx / w * tilt], [x - dx - dz / w * tilt, y + h, z - dz + dx / w * tilt], flip, [up, up, up, up], [0.74 * v, 0.74 * v, v, v], [0, 0, sway, sway]);
    }
  }
}

// a fern: scanned fronds that rise from one root and arch over
function fern(g, seed, n, len, parts) {
  const R = new Rng(seed); g.paint(GREEN, 1);
  for (let k = 0; k < n; k++) {
    const a = k * 2.39996 + R.range(-0.2, 0.2), l = len * R.range(0.78, 1.1) * (1 - 0.25 * k / n), ca = Math.cos(a), sa = Math.sin(a), rect = spot(k % 2 ? 'frondA' : 'frondB'), w = l * 0.155; let r = 0.015, y = -0.02, ang = 1.18 - 0.42 * k / n, roll = R.range(-0.25, 0.25);
    for (let p = 0; p < parts; p++) {
      const r1 = r + Math.cos(ang) * l / parts, y1 = Math.max(0.02, y + Math.sin(ang) * l / parts), f0 = p / parts, f1 = (p + 1) / parts, v0 = rect[1] + (rect[3] - rect[1]) * f0, v1 = rect[1] + (rect[3] - rect[1]) * f1, N = [ca * 0.35, 0.92, sa * 0.35], t = roll * w;
      g.quad([ca * r + sa * w, y + t, sa * r - ca * w], [ca * r - sa * w, y - t, sa * r + ca * w], [ca * r1 - sa * w, y1 - t, sa * r1 + ca * w], [ca * r1 + sa * w, y1 + t, sa * r1 - ca * w], [rect[0], v0, rect[2], v1], [N, N, N, N], [0.55 + 0.5 * f0, 0.55 + 0.5 * f0, 0.55 + 0.5 * f1, 0.55 + 0.5 * f1], [0.05 * f0, 0.05 * f0, 0.05 * f1, 0.05 * f1]);
      r = r1; y = y1; ang -= 1.75 / parts;
    }
  }
}

// One leaf card centred on (x, y, z) facing (nx, ny, nz), shaded by depth.
function card(g, R, x, y, z, size, dir, c, H, rect, sway = 0.02) {
  const [nx, ny, nz] = dir;
  let ux = nz, uz = -nx; const l = Math.hypot(ux, uz) || 1; ux /= l; uz /= l;
  // second axis = dir x u
  let vx = ny * uz, vy = nz * ux - nx * uz, vz = -ny * ux; const vl = Math.hypot(vx, vy, vz) || 1; vx /= vl; vy /= vl; vz /= vl;
  const a = R.range(-0.7, 0.7), ca = Math.cos(a) * size / 2, sa = Math.sin(a) * size / 2;
  const ax = [ux * ca + vx * sa, vy * sa, uz * ca + vz * sa], bx = [-ux * sa + vx * ca, vy * ca, -uz * sa + vz * ca];
  const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [x + ax[0] * i + bx[0] * j, y + ax[1] * i + bx[1] * j, z + ax[2] * i + bx[2] * j]);
  const ns = pts.map((p) => { const q = [p[0] - c[0], p[1] - c[1] + H * 0.12, p[2] - c[2]], m = Math.hypot(...q) || 1; return [q[0] / m, q[1] / m, q[2] / m]; });
  const sh = pts.map((p) => 0.62 + 0.42 * Math.max(0, Math.min(1, (p[1] - c[1]) / H + 0.5)));
  g.quad(...pts, rect, ns, sh, [sway, sway, sway, sway]);
}

// crown: list of ellipsoids [x, y, z, r, ry]; cards spread evenly over them
function crown(g, R, blobs, cards, size, cellId, lod, coreShade = 0.75) {
  const c = [0, 0, 0]; let lo = 1e9, hi = -1e9, w = 0;
  for (const b of blobs) { c[0] += b[0] * b[3]; c[1] += b[1] * b[3]; c[2] += b[2] * b[3]; w += b[3]; lo = Math.min(lo, b[1] - b[4]); hi = Math.max(hi, b[1] + b[4]); }
  for (let k = 0; k < 3; k++) c[k] /= w;
  g.paint(GREEN, 1); g.seed = 0.05;
  const core = lod ? 0.66 : 0.72;
  for (const b of blobs) { g.shade(0.5 * coreShade, 0.9 * coreShade); g.blob(b[0], b[1], b[2], b[3] * core, b[4] * core, b[3] * core, leaf(L.hedge), lod ? 0 : 1); }
  g.shade();
  const rect = leaf(cellId), total = blobs.reduce((a, b) => a + b[3] * b[3], 0);
  for (const b of blobs) {
    const n = Math.max(3, Math.round(cards * b[3] * b[3] / total));
    for (let k = 0; k < n; k++) {
      // golden-angle spread over the ball
      const y = 1 - (2 * (k + 0.5)) / n, q = Math.sqrt(1 - y * y), a = k * 2.39996 + b[0] * 3;
      const d = [Math.cos(a) * q, y * 0.9 + 0.12, Math.sin(a) * q];
      card(g, R, b[0] + d[0] * b[3] * 0.86, b[1] + d[1] * b[4] * 0.86, b[2] + d[2] * b[3] * 0.86, size * R.range(0.85, 1.2), d, c, hi - lo, rect);
    }
  }
  g.seed = 0;
}

const trunk = (g, h, r0, r1, seg, col = 0xffffff, id = L.bark, lean = [0, 0]) => { g.paint(col === 0xffffff && id === L.bark ? 0xb3a596 : col, 0).shade(0.7, 1); g.tube(0, -0.6, 0, r0, r1, h + 0.6, seg, leaf(id), { lean }); g.shade(); };

function broadleaf(seed, { h, r, trunkH, blobs, cards = 34, size = 2.6, cellId = L.leafA, bark = L.bark, r0 = 0.3 }) {
  return (g, lod) => {
    const R = new Rng(seed);
    trunk(g, trunkH + (h - trunkH) * 0.35, r0, r0 * 0.5, lod ? 4 : 7, 0xffffff, bark);
    if (!lod) for (let k = 0; k < 3; k++) { const a = k * 2.1 + seed; g.paint(bark === L.bark ? 0xb3a596 : 0xffffff, 0); g.tube(0, trunkH * 0.85, 0, r0 * 0.4, r0 * 0.2, h * 0.28, 4, leaf(bark), { lean: [Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5] }); }
    const list = [];
    for (let k = 0; k < blobs; k++) {
      const a = k * 2.4 + seed, f = blobs === 1 ? 0 : 0.5, br = r * (blobs === 1 ? 1 : R.range(0.55, 0.7));
      list.push([Math.cos(a) * r * f * (k ? 1 : 0.1), trunkH + (h - trunkH) * (k === 0 ? 0.62 : R.range(0.35, 0.6)), Math.sin(a) * r * f * (k ? 1 : 0.1), br, (h - trunkH) * (blobs === 1 ? 0.5 : R.range(0.32, 0.4))]);
    }
    crown(g, R, lod ? list.slice(0, Math.min(3, blobs)) : list, lod ? Math.round(cards * 0.62) : Math.round(cards * 1.7), lod ? size * 1.35 : size * 0.92, cellId, lod);
  };
}

function conifer(seed, { h, r, tiers = 8, skirt = 0.1, bark = L.bark }) {
  return (g, lod) => {
    const R = new Rng(seed), n = lod ? Math.ceil(tiers * 0.55) : tiers, K = lod ? 5 : 7;
    trunk(g, h * 0.8, h * 0.017 + 0.06, 0.04, lod ? 4 : 6, 0xffffff, bark);
    g.paint(GREEN, 1); g.shade(0.16, 0.3); g.seed = 0.03; g.tube(0, h * (skirt + 0.06), 0, r * 0.5, 0.02, h * (0.9 - skirt), 6, leaf(L.hedge)); g.shade();
    const rect = leaf(L.needle);
    for (let t = 0; t < n; t++) {
      const f = t / n, y = h * (skirt + (1 - skirt) * (f + 0.62 / n)), rr = r * (1 - f) ** 0.85 * R.range(0.92, 1.08) + 0.25, drop = rr * 0.55 + h * 0.025, a0 = R.next() * 6;
      for (let k = 0; k < K; k++) {
        const a = a0 + (k / K) * Math.PI * 2, w = rr * Math.tan(Math.PI / K) * 1.5;
        const ca = Math.cos(a), sa = Math.sin(a), px = -sa * w, pz = ca * w, s0 = 0.5 + f * 0.25, s1 = 0.86 + f * 0.24;
        const yi = y + h * 0.035, yo = y - drop;
        const out = [ca * 0.75, 0.6, sa * 0.75], side = [[out[0] + px / w * 0.4, 0.55, out[2] + pz / w * 0.4], [out[0] - px / w * 0.4, 0.55, out[2] - pz / w * 0.4]];
        // hangs from the trunk (texture top) out to the tip (texture bottom)
        g.quad([ca * rr + px, yo, sa * rr + pz], [ca * rr - px, yo, sa * rr - pz], [-px * 0.45, yi, -pz * 0.45], [px * 0.45, yi, pz * 0.45], rect, [side[0], side[1], out, out], [s1, s1, s0, s0], [0.12 * (1 - f) + 0.05, 0.12 * (1 - f) + 0.05, 0.02, 0.02]);
      }
    }
    g.seed = 0;
  };
}

function palm(seed, { h, fronds = 13, len = 3.4 }) {
  return (g, lod) => {
    const R = new Rng(seed), bend = [Math.cos(seed) * h * 0.07, Math.sin(seed) * h * 0.07], seg = lod ? 2 : 4;
    g.paint(0xc9b49a, 0);
    for (let k = 0; k < seg; k++) { const f0 = k / seg, f1 = (k + 1) / seg; g.shade(0.7 + f0 * 0.2, 0.8 + f1 * 0.2); const s = g.tx; g.tx = bend[0] * f0 * f0; g.tz = bend[1] * f0 * f0; g.tube(0, f0 * h - (k ? 0 : 0.6), 0, 0.3 - f0 * 0.1, 0.3 - f1 * 0.1, h / seg + (k ? 0 : 0.6), lod ? 4 : 7, leaf(L.bark), { lean: [bend[0] * (f1 * f1 - f0 * f0), bend[1] * (f1 * f1 - f0 * f0)] }); g.tx = s; }
    g.at(bend[0], h, bend[1]);
    const n = lod ? 8 : fronds, parts = lod ? 2 : 3, rect = leaf(L.frond);
    g.paint(GREEN, 1);
    for (let k = 0; k < n; k++) {
      const a = k * 2.39996, up = 0.95 - 1.5 * (k / n), l = len * R.range(0.85, 1.1), w = lod ? 1.05 : 0.72, ca = Math.cos(a), sa = Math.sin(a);
      let r = 0, y = 0.1, ang = up;
      for (let p = 0; p < parts; p++) {
        const r1 = r + Math.cos(ang) * l / parts, y1 = y + Math.sin(ang) * l / parts, f0 = p / parts, f1 = (p + 1) / parts;
        const N = [ca * 0.3, 0.92, sa * 0.3], v0 = rect[1] + (rect[3] - rect[1]) * f0, v1 = rect[1] + (rect[3] - rect[1]) * f1;
        g.quad([ca * r + sa * w, y, sa * r - ca * w], [ca * r - sa * w, y, sa * r + ca * w], [ca * r1 - sa * w, y1, sa * r1 + ca * w], [ca * r1 + sa * w, y1, sa * r1 - ca * w], [rect[0], v0, rect[2], v1], [N, N, N, N], [0.75 + f0 * 0.3, 0.75 + f0 * 0.3, 0.75 + f1 * 0.3, 0.75 + f1 * 0.3], [0.2 * f0, 0.2 * f0, 0.2 * f1, 0.2 * f1]);
        r = r1; y = y1; ang -= lod ? 0.95 : 0.62;
      }
    }
    g.at();
  };
}

const lods = (fn) => [0, 1].map((lod) => { const g = new Geo(); fn(g, lod); return g.build(); });

// tint: hue variety applied per instance (linear multipliers on the texture)
export function treePrototypes(theme) {
  // spread = room the tree needs; w and h are measured, so the long-range picture fits exactly
  const T = (id, h0, spread, fn, tags) => {
    // (copies: every scenery packs and frees its own)
    const kit = treeKit.shapes?.[id], l = kit ? kit.map((g) => g.clone()) : lods(fn), box = (l[0].computeBoundingBox(), l[0].boundingBox);
    const w = 2 * Math.max(box.max.x, -box.min.x, box.max.z, -box.min.z);
    return { id, kind: 'tree', tags, h: box.max.y, w, d: w, spread, lods: l, leafy: true };
  };
  const list = [];
  if (theme !== 'forest') list.push(
    T('oak', 9.4, 9.2, broadleaf(3, { h: 9.2, r: 4.1, trunkH: 2.5, blobs: 5, cards: 46, size: 3 }), ['park', 'garden']),
    T('lime', 11, 7, broadleaf(8, { h: 10.8, r: 3, trunkH: 2.8, blobs: 4, cards: 40, size: 2.6, cellId: L.leafB }), ['street', 'park']),
    T('ball', 6.2, 4.6, broadleaf(5, { h: 6, r: 1.95, trunkH: 2.1, blobs: 1, cards: 22, size: 2, cellId: L.leafB, r0: 0.16 }), ['street', 'garden']));
  if (theme === 'coast') list.push(
    T('palmA', 10.6, 7.6, palm(2, { h: 8.4 }), ['street', 'palm']), T('palmB', 13.6, 7.4, palm(5, { h: 11.4, fronds: 12, len: 3.3 }), ['street', 'palm']),
    T('stonepine', 11, 10.5, (g, lod) => { const R = new Rng(6); trunk(g, 7.6, 0.34, 0.2, lod ? 4 : 7, 0xc9947a, L.bark, [0.5, 0.2]); const b = [[0.4, 9.1, 0.2, 3, 1.25], [-2, 8.6, 1.2, 2.2, 1], [2.6, 8.7, -1, 2.2, 1], [0.8, 8.5, -2.4, 2, 0.95], [0.6, 8.6, 2.6, 2, 0.95]]; crown(g, R, lod ? b.slice(0, 4) : b, lod ? 16 : 44, lod ? 3.4 : 2.5, L.leafB, lod, 0.65); }, ['park', 'wild']),
    T('cypress', 11, 3, (g, lod) => { const R = new Rng(9); trunk(g, 3, 0.2, 0.15, 4); const b = []; const n = lod ? 3 : 5; for (let k = 0; k < n; k++) { const f = k / (n - 1); b.push([0, 1.8 + f * 7.6, 0, 1.02 * (1 - f * 0.62), lod ? 3.3 : 7.8 / n]); } crown(g, R, b, lod ? 20 : 34, lod ? 1.8 : 1.45, L.leafB, lod, 0.6); }, ['garden', 'wild']));
  if (theme === 'forest') list.push(
    T('spruceA', 17, 6.6, conifer(1, { h: 16.6, r: 3, tiers: 10 }), ['wild', 'conifer']), T('spruceB', 13, 6, conifer(4, { h: 12.6, r: 2.7, tiers: 8, skirt: 0.06 }), ['wild', 'conifer', 'garden']),
    T('fir', 21, 6, conifer(7, { h: 20.5, r: 2.7, tiers: 12, skirt: 0.16 }), ['wild', 'conifer']),
    T('pine', 16, 6.4, (g, lod) => { const R = new Rng(12); trunk(g, 12, 0.3, 0.14, lod ? 4 : 6, 0xd79a78); const b = [[0, 13.6, 0, 2.2, 1.9], [1.2, 11.4, 0.6, 1.7, 1.1], [-1.3, 10.4, -0.7, 1.6, 1]]; crown(g, R, b, lod ? 13 : 34, lod ? 3 : 2.1, L.leafB, lod, 0.55); }, ['wild']),
    T('birch', 12, 5, broadleaf(14, { h: 11.8, r: 2.1, trunkH: 3.6, blobs: 4, cards: 34, size: 1.9, cellId: L.leafB, bark: L.birch, r0: 0.17 }), ['wild', 'street', 'garden']),
    T('beech', 13, 9, broadleaf(17, { h: 12.6, r: 4, trunkH: 3.4, blobs: 5, cards: 46, size: 3 }), ['wild', 'park', 'street']));
  if (theme === 'city') list.push(T('plane', 12, 8, broadleaf(21, { h: 11.8, r: 3.4, trunkH: 3.4, blobs: 5, cards: 42, size: 2.7 }), ['street', 'park']));
  list.forEach((t, k) => { t.impostor = k; t.cell = impostorCell(k); });
  return list;
}

// The first three are what Free Roam sows (core/roam/chunk.js); circuits use them all (expand.js)
const groundCover = (P, theme) => [
  P('tuft', 'grass', 2.1, 0.3, ['grass', 'turf'], (g, lod) => patchOf(g, 3, 0.85, [['turfA', 7, 0.8], ['turfB', 5, 0.85]], lod)),
  P('flowers', 'grass', 2, 0.45, ['grass', 'bloom'], (g, lod) => patchOf(g, 7, 0.8, [['turfA', 3, 1], ['turfB', 2, 1], ['yellow', 5, 0.8], ['white', 1, 0.5]], lod)),
  P('fern', 'grass', 2, 0.55, ['grass', 'high'], (g, lod) => patchOf(g, 11, 0.75, [['turfB', 4, 1.05], ['tall', 4, 1]], lod)),
  P('bloomB', 'grass', 2, 0.45, ['grass', 'bloom'], (g, lod) => patchOf(g, 19, 0.8, [['turfB', 4, 1], [theme === 'forest' ? 'white' : 'orange', 4, 0.8], ['pink', 3, 0.8]], lod)),
  ...(theme !== 'coast' ? [P('fernA', 'grass', 1.7, 0.75, ['grass', 'fern'], (g, lod) => fern(g, 5, lod ? 6 : 11, 0.95, lod ? 2 : 4)), P('fernB', 'grass', 1.2, 0.55, ['grass', 'fern'], (g, lod) => fern(g, 9, lod ? 5 : 8, 0.68, lod ? 2 : 4))] : []),
];

// tall grass for banks and meadows; reeds by the water
export const highGrass = (g, w, h, n, lod) => patchOf(g, 23, w * 0.3, [['tall', lod ? 2 : n, h / 0.45]], 0);

export function plantPrototypes(theme) {
  const cross = (g, w, h, cellId, n, sway, y = 0, shade = [0.55, 1.05]) => {
    g.paint(GREEN, 1); const r = leaf(cellId);
    for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI + 0.4, x = Math.cos(a) * w / 2, z = Math.sin(a) * w / 2, N = [0, 1, 0]; g.quad([-x, y, -z], [x, y, z], [x, y + h, z], [-x, y + h, -z], r, [N, N, N, N], [shade[0], shade[0], shade[1], shade[1]], [0, 0, sway, sway]); }
  };
  const P = (id, kind, w, h, tags, fn, extra = {}) => ({ id, kind, tags, w, d: w, h, leafy: true, lods: lods(fn), ...extra });
  const bush = (cellId, w, h, cards) => (g, lod) => { const R = new Rng(31 + cards); crown(g, R, [[0, h * 0.42, 0, w * 0.42, h * 0.5]], lod ? 5 : cards, lod ? w * 0.95 : w * 0.62, cellId, 1, 0.8); };
  const list = [
    P('bushA', 'bush', 2, 1.5, ['bush'], bush(L.leafA, 2, 1.5, 13)), P('bushB', 'bush', 1.4, 1, ['bush', 'shrub'], bush(L.leafB, 1.4, 1, 11)),
    P('hedge', 'fence', 3, 1.35, ['hedge'], (g, lod) => { g.paint(GREEN, 1).shade(0.55, 1); g.box(0, -0.4, 0, 3.02, 1.75, 0.8, leaf(L.hedge), { nu: lod ? 1 : 2, nd: 1 }); g.shade(); if (!lod) cross(g, 0, 0, L.bush, 0, 0); }),
    ...(treeKit.plants ? groundCover(P, theme) : [
    P('tuft', 'grass', 1.7, 0.62, ['grass'], (g, lod) => cross(g, 1.7, 0.62, L.grass, lod ? 2 : 3, 0.07, -0.04)),
    P('flowers', 'grass', 1.5, 0.6, ['grass'], (g, lod) => cross(g, 1.5, 0.6, L.flowers, lod ? 2 : 3, 0.06, -0.04)),
    P('fern', 'grass', 1.6, 0.85, ['grass'], (g, lod) => cross(g, 1.6, 0.85, theme === 'forest' ? L.fern : L.grass, lod ? 2 : 3, 0.05, -0.05))]),
    // wire, rail and picket fences share the foliage material: all are cut out
    P('chain', 'fence', 3, 2, ['fence'], (g, lod) => { const r = leaf(L.chain); g.paint(GREEN, 0); for (let k = 0; k < 2; k++) g.quad([-1.5 + k * 1.5, -0.3, 0], [k * 1.5, -0.3, 0], [k * 1.5, 2, 0], [-1.5 + k * 1.5, 2, 0], r); if (!lod) g.tube(-1.5, -0.5, 0, 0.05, 0.05, 2.6, 5, leaf(L.plain)); }, { leafy: false }),
    P('railing', 'fence', 3, 1.05, ['fence'], (g) => { const r = leaf(L.railing); g.paint(GREEN, 0); for (let k = 0; k < 2; k++) g.quad([-1.5 + k * 1.5, -0.12, 0], [k * 1.5, -0.12, 0], [k * 1.5, 1.05, 0], [-1.5 + k * 1.5, 1.05, 0], r); }, { leafy: false }),
    P('picket', 'fence', 3, 1.05, ['fence'], (g) => { const r = leaf(L.picket); g.paint(GREEN, 0); for (let k = 0; k < 2; k++) g.quad([-1.5 + k * 1.5, -0.2, 0], [k * 1.5, -0.2, 0], [k * 1.5, 1.05, 0], [-1.5 + k * 1.5, 1.05, 0], r); }, { leafy: false }),
  ];
  return list;
}

// Long-range tree: two crossed planes showing the baked picture. The picture is
// chosen per instance, so every distant tree of every species is one draw call.
export function impostorGeometry() {
  const g = new Geo(), r = leaf(L.impostor); g.cell = 1; g.paint(GREEN, 1); g.seed = 0;
  for (const a of [0.3, 0.3 + Math.PI / 2]) { const x = Math.cos(a) / 2, z = Math.sin(a) / 2; g.quad([-x, 0, -z], [x, 0, z], [x, 1, z], [-x, 1, -z], r, [[-x, 0.75, -z], [x, 0.75, z], [x, 0.9, z], [-x, 0.9, -z]].map((n) => { const l = Math.hypot(...n); return n.map((v) => v / l); }), [0.85, 0.85, 1.05, 1.05]); }
  return g.build();
}

// Distant woodland: one instance is a stand of a dozen trees.
export function groveGeometry() {
  const g = new Geo(), r = leaf(L.impostor), R = new Rng(77); g.cell = 1; g.paint(GREEN, 1);
  for (let k = 0; k < 11; k++) {
    const x = R.range(-0.5, 0.5), z = R.range(-0.5, 0.5), h = R.range(0.7, 1.15), w = R.range(0.32, 0.44) / 2, a = R.next() * Math.PI, c = Math.cos(a) * w, s = Math.sin(a) * w, m = R.range(0.75, 1), N = [0, 1, 0];
    g.quad([x - c, -0.04, z - s], [x + c, -0.04, z + s], [x + c, h, z + s], [x - c, h, z - s], r, [N, N, N, N], [0.7 * m, 0.7 * m, m, m], [0, 0, 0, 0]);
  }
  return g.build();
}

// what trees look like to the sun: a cheap solid for the shadow pass
export function shadowTreeGeometry(cone) {
  const g = new Geo();
  if (cone) g.tube(0, 0.1, 0, 0.46, 0.02, 0.9, 6, leaf(L.hedge)); else g.blob(0, 0.64, 0, 0.44, 0.36, 0.44, leaf(L.hedge), 0);
  g.tube(0, -0.05, 0, 0.035, 0.03, 0.5, 4, leaf(L.hedge));
  return g.build();
}
