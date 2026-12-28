// Building prototypes: each is modelled once per level of detail and drawn
// many times through instancing.
//
// Local axes: +z is the street front, +x runs along the street, y = 0 is the
// ground at the front. Walls carry on below the ground so houses sit into
// sloping land instead of floating over it.
import { Geo } from './builder.js';
import { C, cell, sheet, billboardRect, shopRect } from './atlasMap.js';
import { PLAIN, DARK, METAL, ledge, windowTrim, doorSet, canopy, aircon, dish, flowerBox, potPlant, waterTank, railing, dormer, solar } from './details.js';

const SKIRT = 2.6;
const WHITE = [1, 1, 1];
const STYLE = {
  stucco: { wall: C.stucco, win: C.winStucco, wide: C.winWide, sheet: C.sheetStucco },
  brick: { wall: C.brick, win: C.winBrick, wide: C.winBrick, sheet: C.sheetBrick },
  siding: { wall: C.siding, win: C.winWide, wide: C.winWide, sheet: C.sheetStucco },
  chalet: { wall: C.planks, win: C.winChalet, wide: C.winChalet, sheet: C.sheetChalet },
  apt: { wall: C.stucco, win: C.winApt, wide: C.balcony, sheet: C.sheetApt },
  panel: { wall: C.panel, win: C.winPanel, wide: C.winPanel, sheet: C.sheetPanel },
  glassA: { wall: C.panel, win: C.glassA, wide: C.glassA, sheet: C.sheetGlassA },
  glassB: { wall: C.panel, win: C.glassB, wide: C.glassB, sheet: C.sheetGlassB },
  ribbon: { wall: C.panel, win: C.ribbon, wide: C.ribbon, sheet: C.sheetRibbon },
  metal: { wall: C.corrugated, win: C.winInd, wide: C.winInd, sheet: C.corrugated },
};
const TRIM_STONE = 0xcfcac0, DOORS = [0x7a2a22, 0x234a3a, 0x24405e, 0x4e3524];
export const ROOF = { red: 0x9a4a30, brown: 0x5e4334, dark: 0x3b3f45, slate: 0x59626b, sand: 0xb98a5c, green: 0x3f5a48, grey: 0x8b8d8e, light: 0xb9bbbb };

const sides = (x, z, w, d) => [
  ['front', x - w / 2, z + d / 2, x + w / 2, z + d / 2, w], ['right', x + w / 2, z + d / 2, x + w / 2, z - d / 2, d],
  ['back', x + w / 2, z - d / 2, x - w / 2, z - d / 2, w], ['left', x - w / 2, z - d / 2, x - w / 2, z + d / 2, d],
];

// Walls of one volume. Near: one quad per window bay and floor. Far: the same
// windows from a 4 x 4 sheet, 16 to a quad.
export function walls(g, lod, { x = 0, z = 0, w, d, y = 0, floors, fh = 3, bay = 3.1, style = 'stucco', pick = null, skip = '', skirt = true, tint = 1, base = 0x8a867e, trim = true, hood = 0 }) {
  const st = STYLE[style];
  g.paint(WHITE, tint);
  for (const [name, ax, az, bx, bz, len] of sides(x, z, w, d)) {
    if (skip.includes(name)) continue;
    const nb = Math.max(1, Math.round(len / bay));
    if (lod === 0) {
      for (let f = 0; f < floors; f++) for (let b = 0; b < nb; b++) {
        const c = (pick && pick(name, f, b, nb)) ?? st.win;
        if (c < 0) continue;
        const t0 = b / nb, t1 = (b + 1) / nb;
        g.shade(f === 0 ? 0.74 : 0.95, f === floors - 1 ? 0.88 : 1); // damp at the foot, shadow under the eaves
        g.seed = 1 + ((f * 7 + b * 13 + name.length * 5) % 23);
        g.wall(ax + (bx - ax) * t0, az + (bz - az) * t0, ax + (bx - ax) * t1, az + (bz - az) * t1, y + f * fh, y + (f + 1) * fh, cell(c));
        if (trim && name !== 'back' && (trim !== 'front' || name === 'front')) { g.seed = 0; windowTrim(g, c, ax + (bx - ax) * t0, az + (bz - az) * t0, ax + (bx - ax) * t1, az + (bz - az) * t1, y + f * fh, fh, hood); g.paint(WHITE, tint); }
      }
    } else {
      for (let f = 0; f < floors; f += 4) for (let b = 0; b < nb; b += 4) {
        const nf = Math.min(4, floors - f), n = Math.min(4, nb - b);
        g.shade(f === 0 ? 0.8 : 0.96, f + nf >= floors ? 0.9 : 1);
        g.wall(ax + (bx - ax) * b / nb, az + (bz - az) * b / nb, ax + (bx - ax) * (b + n) / nb, az + (bz - az) * (b + n) / nb, y + f * fh, y + (f + nf) * fh, sheet(st.sheet, n, nf));
      }
    }
    g.seed = 0;
    if (skirt) { g.paint(base, 0).shade(0.5, 0.8); g.wall(ax, az, bx, bz, y - SKIRT, y + (lod ? 0 : 0.02), cell(C.panel), lod ? 1 : Math.max(1, Math.round(len / 5))); g.paint(WHITE, tint); }
  }
  g.shade();
}

// pitched roof, ridge along x (axis 'x') or z
function gable(g, lod, { x = 0, z = 0, w, d, y, rise, over = 0.5, roof = 'red', tex = C.tiles, axis = 'x', gableTex = C.stucco, tint = 1 }) {
  const W = axis === 'x' ? w : d, D = axis === 'x' ? d : w;
  const save = [g.tx, g.tz, g.cs, g.sn];
  if (axis === 'z') { const { cs, sn } = g; g.tx += x * cs + z * sn; g.tz += -x * sn + z * cs; g.cs = -sn; g.sn = cs; x = 0; z = 0; }
  const e = over * rise / (D / 2), hx = W / 2 + over * 0.8, hz = D / 2 + over, yb = y - e, yt = y + rise;
  // gable walls
  g.paint(WHITE, tint).shade(0.92, 0.85);
  g.tri([x + W / 2, y, z + D / 2], [x + W / 2, y, z - D / 2], [x + W / 2, yt, z], cell(gableTex));
  g.tri([x - W / 2, y, z - D / 2], [x - W / 2, y, z + D / 2], [x - W / 2, yt, z], cell(gableTex));
  // slopes
  g.paint(ROOF[roof], 0);
  const nu = lod ? 1 : Math.max(1, Math.round(W / 3.4)), nv = lod ? 1 : Math.max(1, Math.round(Math.hypot(D / 2, rise) / 3));
  const r = cell(tex);
  for (const s of [1, -1]) for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const xa = x - s * hx + s * 2 * hx * i / nu, xb = x - s * hx + s * 2 * hx * (i + 1) / nu, f0 = j / nv, f1 = (j + 1) / nv;
    g.shade(0.86 + 0.14 * f0, 0.86 + 0.14 * f1);
    g.quad([xa, yb + (yt - yb) * f0, z + s * hz * (1 - f0)], [xb, yb + (yt - yb) * f0, z + s * hz * (1 - f0)], [xb, yb + (yt - yb) * f1, z + s * hz * (1 - f1)], [xa, yb + (yt - yb) * f1, z + s * hz * (1 - f1)], r);
  }
  if (!lod) {
    // bargeboards, fascia and soffit
    g.paint(0xe9e6df, 0).shade(0.8, 1);
    const w0 = cell(C.white), t = 0.2;
    for (const s of [1, -1]) {
      g.quad([x - s * hx, yb - t, z + s * hz], [x + s * hx, yb - t, z + s * hz], [x + s * hx, yb, z + s * hz], [x - s * hx, yb, z + s * hz], w0);
      g.quad([x + s * hx, yb - t, z + s * hz], [x + s * hx, yt - t, z], [x + s * hx, yt, z], [x + s * hx, yb, z + s * hz], w0);
      g.quad([x + s * hx, yt - t, z], [x + s * hx, yb - t, z - s * hz], [x + s * hx, yb, z - s * hz], [x + s * hx, yt, z], w0);
    }
    // gutters along the eaves, ridge tiles along the top
    g.paint(0x6d7376, 0).shade(0.8, 1); for (const s of [1, -1]) g.box(x, yb - 0.13, z + s * (hz + 0.06), hx * 2, 0.12, 0.12, PLAIN); g.paint(ROOF[roof], 0).shade(0.7, 0.85); g.box(x, yt - 0.06, z, hx * 2, 0.13, 0.26, PLAIN); g.paint(0xe9e6df, 0);
    g.shade(0.55, 0.55);
    for (const s of [1, -1]) g.quad([x + s * hx, yb - t, z + s * hz], [x - s * hx, yb - t, z + s * hz], [x - s * hx, y - t, z + s * D / 2], [x + s * hx, y - t, z + s * D / 2], w0);
  }
  [g.tx, g.tz, g.cs, g.sn] = save;
  g.shade();
}

function hip(g, lod, { x = 0, z = 0, w, d, y, rise, over = 0.5, roof = 'red', tex = C.tiles }) {
  const hx = w / 2 + over, hz = d / 2 + over, rx = Math.max(0.01, w / 2 - d / 2), yt = y + rise, yb = y - 0.15;
  g.paint(ROOF[roof], 0).shade(0.86, 1);
  const r = cell(tex);
  g.quad([x - hx, yb, z + hz], [x + hx, yb, z + hz], [x + rx, yt, z], [x - rx, yt, z], r);
  if (!lod) { g.paint(0x6d7376, 0); for (const s of [1, -1]) { g.box(x, yb - 0.1, z + s * (hz + 0.06), hx * 2 + 0.24, 0.11, 0.12, PLAIN); g.box(x + s * (hx + 0.06), yb - 0.1, z, 0.12, 0.11, hz * 2, PLAIN); } g.paint(ROOF[roof], 0); }
  g.quad([x + hx, yb, z - hz], [x - hx, yb, z - hz], [x - rx, yt, z], [x + rx, yt, z], r);
  g.tri([x + hx, yb, z + hz], [x + hx, yb, z - hz], [x + rx, yt, z], r); g.tri([x - hx, yb, z - hz], [x - hx, yb, z + hz], [x - rx, yt, z], r);
  if (!lod) { g.paint(0xe9e6df, 0).shade(0.7, 0.95); g.wall(x - hx, z + hz, x + hx, z + hz, yb - 0.18, yb, cell(C.white)); g.wall(x + hx, z + hz, x + hx, z - hz, yb - 0.18, yb, cell(C.white)); g.wall(x + hx, z - hz, x - hx, z - hz, yb - 0.18, yb, cell(C.white)); g.wall(x - hx, z - hz, x - hx, z + hz, yb - 0.18, yb, cell(C.white)); }
  g.shade();
}

// flat roof with a parapet, plus lift housings and air-handling units up close
export function flatTop(g, lod, { x = 0, z = 0, w, d, y, parapet = 0.7, col = 0xdedbd4, tint = 0.6, plant = 1, roof = 'grey' }) {
  g.paint(ROOF[roof], 0).shade(0.95, 0.95); g.flat(x - w / 2, z - d / 2, x + w / 2, z + d / 2, y + 0.02, cell(C.flatroof), lod ? 1 : Math.max(1, Math.round(w / 9)), lod ? 1 : Math.max(1, Math.round(d / 9)));
  g.paint(col, tint).shade(0.9, 1);
  const r = cell(C.white), t = 0.12;
  for (const [, ax, az, bx, bz] of sides(x, z, w + t * 2, d + t * 2)) g.wall(ax, az, bx, bz, y - 0.25, y + parapet, r);
  if (lod) { if (plant) { g.paint(0xb5b7b8, 0); g.box(x - w * 0.2, y, z - d * 0.15, w * 0.22, 2.4, d * 0.28, cell(C.panel)); } return; }
  g.shade(0.6, 0.8);
  for (const [, ax, az, bx, bz] of sides(x, z, w - 0.2, d - 0.2)) g.wall(bx, bz, ax, az, y, y + parapet, r);
  // coping stones on the parapet
  g.paint(col, tint * 0.5).shade(0.9, 1); { const c = y + parapet, X = w / 2 + 0.03, Z = d / 2 + 0.03; for (const s of [1, -1]) { g.box(x, c, z + s * Z, w + 0.42, 0.08, 0.36, r); g.box(x + s * X, c, z, 0.36, 0.08, d - 0.3, r); } }
  if (plant) {
    g.paint(0xc6c7c6, 0).shade(0.8, 1); g.box(x - w * 0.2, y, z - d * 0.15, w * 0.22, 2.4, d * 0.28, cell(C.panel));
    g.paint(0x9da2a5, 0); g.box(x + w * 0.18, y, z - d * 0.2, 1.8, 1.1, 1.4, cell(C.corrugated)); g.box(x + w * 0.3, y, z + d * 0.12, 1.2, 0.9, 1.2, cell(C.corrugated));
    g.paint(0x55595c, 0); g.tube(x - w * 0.2, y + 2.4, z - d * 0.15, 0.04, 0.03, 3, 4, cell(C.white));
  }
  g.shade();
}

export const balconySlab = (g, x, y, z, w, d, glass = true) => {
  g.paint(0xe5e3dd, 0.5).shade(0.7, 1); g.box(x, y, z + d / 2, w, 0.16, d, cell(C.white), { bottom: true, skipBack: true });
  g.paint(glass ? 0xa9c0c9 : 0x3d4144, 0).shade(1, 1);
  const r = cell(glass ? C.darkglass : C.white), h = glass ? 0.95 : 0.09;
  for (const y0 of glass ? [y + 0.16] : [y + 0.5, y + 1]) { g.box(x, y0, z + d - 0.04, w, h, 0.05, r); for (const s of [1, -1]) g.box(x + s * (w / 2 - 0.03), y0, z + d / 2, 0.05, h, d - 0.06, r); }
  if (!glass) for (let k = 0; k <= 8; k++) g.wall(x - w / 2 + 0.02 + (w - 0.08) * k / 8, z + d - 0.02, x - w / 2 + 0.06 + (w - 0.08) * k / 8, z + d - 0.02, y + 0.16, y + 1.05, r); else { g.paint(METAL, 0); g.box(x, y + 1.11, z + d - 0.04, w + 0.04, 0.05, 0.08, PLAIN); }
  g.shade();
};
export const awning = (g, x, y, z, w, d, col) => { g.paint(col, 0).shade(0.75, 0.85); g.wall(x - w / 2, z + d, x + w / 2, z + d, y - 1, y - 0.75, cell(C.siding)); g.tri([x + w / 2, y - 0.75, z + d], [x + w / 2, y - 0.75, z], [x + w / 2, y, z], PLAIN); g.tri([x - w / 2, y - 0.75, z], [x - w / 2, y - 0.75, z + d], [x - w / 2, y, z], PLAIN); g.paint(col, 0).shade(1, 0.85); g.quad([x - w / 2, y - 0.75, z + d], [x + w / 2, y - 0.75, z + d], [x + w / 2, y, z], [x - w / 2, y, z], cell(C.siding)); g.shade(0.55, 0.55); g.quad([x + w / 2, y - 0.78, z + d], [x - w / 2, y - 0.78, z + d], [x - w / 2, y - 0.03, z], [x + w / 2, y - 0.03, z], cell(C.white)); g.shade(); };
export const signBoard = (g, x, y, z, w, h) => { g.paint(WHITE, 0).shade(0.95, 1); g.cell = 1; g.wall(x - w / 2, z, x + w / 2, z, y, y + h, shopRect()); g.cell = 0; g.paint(0x2c2e30, 0); g.box(x, y - 0.06, z - 0.12, w + 0.12, h + 0.12, 0.2, cell(C.white), { skipBack: true }); };

export function build(fn) { const out = []; for (const lod of [0, 1]) { const g = new Geo(); fn(g, lod); out.push(g.build()); } return out; }
// far: which shared low-poly shape stands in at long range, and its size
export const proto = (id, kinds, w, d, h, far, fn, extra = {}) => ({ id, kind: 'building', tags: kinds, w, d, h, far, lods: build(fn), ...extra });

// ------------------------------------------------------------------ houses
function house(id, tags, o) {
  const { w, d, floors = 2, fh = 2.9, style = 'stucco', roof = 'red', tex = C.tiles, rise = 2.4, shape = 'gable', garage = 0, porch = false, balcony = false, chimney = true } = o;
  const W = w + garage, x = -garage / 2, h = floors * fh;
  return proto(id, tags, W, d, h + rise, { shape: roof === 'red' || roof === 'sand' ? 'houseRed' : roof === 'brown' ? 'houseBrown' : 'houseDark', w: W, h: h + rise * 0.9, d }, (g, lod) => {
    const nb = Math.max(1, Math.round(w / 3.1)), doorBay = Math.floor(nb / 2);
    walls(g, lod, { x, w, d, floors, fh, style, pick: (n, f, b) => (n === 'front' ? (f === 0 && b === doorBay ? (style === 'stucco' ? C.door : null) : f === 0 ? STYLE[style].wide : null) : (n === 'left' || n === 'right') && (b + f) % 2 ? STYLE[style].wall : null), hood: o.hood });
    if (shape === 'gable') gable(g, lod, { x, w, d, y: h, rise, roof, tex, gableTex: STYLE[style].wall, over: o.over ?? 0.55 });
    else if (shape === 'front') gable(g, lod, { x, w, d, y: h, rise, roof, tex, axis: 'z', gableTex: STYLE[style].wall, over: o.over ?? 0.55 });
    else hip(g, lod, { x, w, d, y: h, rise, roof, tex });
    if (garage) {
      const gx = w / 2, gd = d * 0.72;
      walls(g, lod, { x: gx, z: d / 2 - gd / 2 - 0.6, w: garage, d: gd, floors: 1, fh: 2.7, style, bay: garage, skip: 'left', pick: (n) => (n === 'front' ? C.garage : STYLE[style].wall) });
      flatTop(g, 1, { x: gx, z: d / 2 - gd / 2 - 0.6, w: garage, d: gd, y: 2.7, parapet: 0.25, plant: 0 });
      if (lod) { g.paint(0xe6e4de, 0.3); g.wall(gx - garage * 0.38, d / 2 - 0.58, gx + garage * 0.38, d / 2 - 0.58, 0, 2.2, cell(C.garage)); }
    }
    if (chimney) { g.paint(0x9b7a68, 0).shade(0.9, 0.8); g.box(x + w * 0.24, h + rise * 0.35, -d * 0.12, 0.8, rise * 0.95, 0.8, cell(C.brick)); if (!lod) { const t = h + rise * 1.3; g.paint(TRIM_STONE, 0); g.box(x + w * 0.24, t, -d * 0.12, 0.98, 0.12, 0.98, PLAIN, { bottom: true }); g.paint(0xa8593c, 0); for (const s of [-0.2, 0.2]) g.tube(x + w * 0.24 + s, t + 0.12, -d * 0.12, 0.13, 0.1, 0.36, 6, PLAIN, { cap: true }); } g.shade(); }
    if (lod) return;
    const dx = x - w / 2 + (doorBay + 0.5) * w / nb;
    g.paint(0xb7b3aa, 0).shade(0.7, 1); g.box(dx, -0.2, d / 2 + 0.7, 2, 0.35, 1.4, cell(C.paving), { skipBack: true }); // step
    doorSet(g, dx, d / 2, DOORS[(id.charCodeAt(id.length - 1) + floors) % DOORS.length], 0.15);
    if (!porch && !(balcony && style === 'chalet')) canopy(g, dx, 2.76, d / 2, 2.1, 1.05, ROOF[roof]);
    potPlant(g, dx - 1.25, 0, d / 2 + 0.4, 0.95); if (!porch) potPlant(g, dx + 1.3, 0, d / 2 + 0.4, 0.8);
    for (let b = 0; b < nb; b++) if (b !== doorBay && (b < nb - 1 || floors > 2) && !(balcony && Math.abs(b + 0.5 - nb / 2) < nb / 3)) flowerBox(g, x - w / 2 + (b + 0.5) * w / nb, fh + fh * 0.12, d / 2, w / nb * 0.46);
    if (shape === 'gable' && w > 6.5) { // the roof is lived in: dormers to the street, panels behind the chimney
      const e = (o.over ?? 0.55) * rise / (d / 2), y0 = h - e, z0 = d / 2 + (o.over ?? 0.55), n = w > 10 ? 2 : 1; if (rise > 2.3) for (let k = 0; k < n; k++) dormer(g, x + (n > 1 ? (k - 0.5) * w * 0.52 : -w * 0.12), 1.7, y0, z0, h + rise, 0, ROOF[roof], tex, STYLE[style].wall);
      if (n > 1 && rise > 2.3) solar(g, x, y0, z0, h + rise, 0, 2);
    }
    if (floors > 1) { aircon(g, x + w / 2 - w / nb / 2, (floors - 1) * fh - 0.42, d / 2); dish(g, x - w / 2 + 0.55, h - 0.75, d / 2); }
    if (porch) {
      g.paint(ROOF[roof], 0); g.quad([x - w / 2, 2.55, d / 2 + 2], [x + w / 2, 2.55, d / 2 + 2], [x + w / 2, 3.1, d / 2], [x - w / 2, 3.1, d / 2], cell(tex));
      g.paint(0xf0ede6, 0); for (let k = 0; k <= 4; k++) g.box(x - w / 2 + 0.15 + (w - 0.3) * k / 4, 0, d / 2 + 1.85, 0.16, 2.6, 0.16, cell(C.white), { top: null });
      g.box(x, 2.42, d / 2 + 1.85, w - 0.1, 0.2, 0.14, PLAIN, { bottom: true }); for (let k = 0; k < 4; k++) { const a = x - w / 2 + 0.23 + (w - 0.3) * k / 4, b = a + (w - 0.3) / 4 - 0.16; if (dx > a - 0.4 && dx < b + 0.4) continue; railing(g, a, d / 2 + 1.85, b, d / 2 + 1.85, 0.1, 0.8, 0xf0ede6, 0.3); }
      g.paint(0xa8a398, 0).shade(0.6, 1); g.box(x, -0.4, d / 2 + 1, w, 0.5, 2, cell(C.planks), { skipBack: true }); g.shade();
    }
    if (balcony) balconySlab(g, x, fh, d / 2, w * (style === 'chalet' ? 0.98 : 0.5), 1.5, style !== 'chalet');
    if (balcony && style === 'chalet') { g.paint(0x6e4c30, 0); for (let k = 0; k < 9; k++) g.box(x - w * 0.47 + w * 0.94 * k / 8, fh + 0.16, d / 2 + 1.42, 0.12, 0.95, 0.06, cell(C.planks), { top: null }); }
    g.paint(0x7f8588, 0); g.tube(x - w / 2 + 0.12, 0, d / 2 + 0.08, 0.06, 0.06, h - 0.2, 5, cell(C.white)); // downpipe
  });
}

function villa(id, o) {
  const { w = 16, d = 11, accent = 0x6b4a32, mirror = 1 } = o;
  return proto(id, ['villa'], w, d + 5, 6.8, { shape: 'block', w, h: 6.4, d }, (g, lod) => {
    const z = -2.5;
    walls(g, lod, { z, w, d, floors: 1, fh: 3.1, bay: 4, style: 'stucco', pick: (n, f, b) => (n === 'front' ? (b % 2 ? C.glassA : C.balcony) : n === 'back' ? C.winWide : C.stucco) });
    flatTop(g, lod, { z, w: w + 0.8, d: d + 0.8, y: 3.1, parapet: 0.3, plant: 0, col: 0xf1efe9, tint: 0.4 });
    const ux = -w * 0.14 * mirror, uw = w * 0.66;
    walls(g, lod, { x: ux, z: z - 0.8, w: uw, d: d * 0.74, y: 3.4, floors: 1, fh: 3, bay: 3.6, style: 'stucco', skirt: false, pick: (n, f, b) => (n === 'front' ? (b === 0 ? C.stucco : C.glassA) : n === 'right' ? C.winWide : C.stucco) });
    flatTop(g, lod, { x: ux, z: z - 0.4, w: uw + 1.4, d: d * 0.74 + 1.6, y: 6.4, parapet: 0.32, plant: 0, col: 0xf1efe9, tint: 0.4 });
    g.paint(accent, 0).shade(0.85, 1); g.box(w * 0.36 * mirror, 0, z + d / 2 + 0.06, w * 0.18, 3.1, 0.24, cell(C.planks), { skipBack: true });
    if (lod) return;
    balconySlab(g, ux, 3.25, z - 0.8 + d * 0.37, uw * 0.9, 1.9);
    g.paint(0xd8d2c6, 0).shade(0.7, 1); g.box(0, -0.5, d / 2, w * 0.92, 0.62, 4.6, cell(C.paving), { skipBack: true }); // terrace
    g.paint(0x3fb0c4, 0).shade(1, 1); g.flat(-w * 0.36, d / 2 - 0.7, w * 0.1, d / 2 + 1.7, 0.16, cell(C.white)); // pool
    g.paint(0xf4f4f2, 0); for (const X of [w * 0.2, w * 0.3]) { g.box(X, 0.12, d / 2 + 0.6, 0.7, 0.35, 1.9, cell(C.white)); }
  });
}

function apartment(id, tags, o) {
  const { w, d, floors, fh = 2.95, style = 'apt', balconies = true, top = 'flat', shops = false, roof = 'brown' } = o;
  const h = floors * fh + (shops ? 1 : 0), y0 = shops ? 3.95 : 0, up = shops ? floors - 1 : floors;
  return proto(id, tags, w, d, h + 1, { shape: 'block', w, h, d }, (g, lod) => {
    const nb = Math.round(w / 3.3);
    if (shops) { walls(g, lod, { w, d, floors: 1, fh: 3.95, bay: 4, style, pick: (n, f, b) => (n === 'front' ? (b % 2 ? C.shopA : C.shopB) : n === 'back' ? C.roller : STYLE[style].wall) }); if (lod) { g.paint(WHITE, 0); g.wall(-w / 2, d / 2 + 0.04, w / 2, d / 2 + 0.04, 0, 3.2, cell(C.shopA), Math.max(1, Math.round(w / 8))); } }
    walls(g, lod, { w, d, y: y0, floors: up, fh, bay: 3.3, style, skirt: !shops, pick: (n, f, b, m) => ((n === 'left' || n === 'right') ? (b === Math.floor(m / 2) ? null : STYLE[style].wall) : balconies && b % 2 === 0 ? STYLE[style].wide : null) });
    if (top === 'flat') flatTop(g, lod, { w, d, y: h }); else gable(g, lod, { w, d, y: h, rise: 3, roof, gableTex: STYLE[style].wall });
    if (balconies) {
      for (let b = 0; b < nb; b += 2) {
        const X = -w / 2 + (b + 0.5) * w / nb;
        if (lod === 0) for (let f = shops ? 0 : 1; f < up; f++) balconySlab(g, X, y0 + f * fh, d / 2, w / nb * 0.92, 1.35, b % 4 === 0);
        else { g.paint(0xd5d7d6, 0.4).shade(0.7, 0.95); for (let f = shops ? 0 : 1; f < up; f += 1) g.wall(X - w / nb * 0.46, d / 2 + 1, X + w / nb * 0.46, d / 2 + 1, y0 + f * fh, y0 + f * fh + 1, cell(C.white)); g.shade(); }
      }
    }
    if (shops && !lod) { for (let k = 0; k < Math.floor(w / 8); k++) { const X = -w / 2 + 4 + k * 8; signBoard(g, X, 3.15, d / 2 + 0.16, 5.6, 0.7); } g.paint(0xcfccc4, 0.5); g.box(0, 3.85, d / 2 + 0.1, w, 0.25, 0.5, cell(C.white), { skipBack: true }); }
    if (!shops && !lod) { g.paint(0xd9d6ce, 0); g.box(0, 2.6, d / 2 + 0.8, 4.2, 0.2, 1.6, cell(C.white), { bottom: true, skipBack: true }); }
    if (lod) return;
    // floor bands, air conditioners, stair tower, tanks and rails on the roof
    if (style === 'apt' || style === 'panel') { g.paint(WHITE, 0.75).shade(0.75, 1); for (let f = 1; f < up; f++) ledge(g, -w / 2, d / 2, w / 2, d / 2, 0, 1, y0 + f * fh - 0.08, y0 + f * fh + 0.08, 0.07); g.shade(); }
    if (style === 'apt') for (let f = 0; f < up; f++) for (let b = 1; b < nb; b += 2) if ((f * 5 + b * 3) % 4) aircon(g, -w / 2 + (b + 0.86) * w / nb, y0 + f * fh + 0.42, d / 2);
    if (top === 'flat') { waterTank(g, w * 0.3, h, -d * 0.28); waterTank(g, w * 0.4, h, -d * 0.28, 0.85); dish(g, -w * 0.38, h + 0.85, d / 2 - 0.5); }
    if (!shops) { doorSet(g, -0.62, d / 2 + 0.02, 0x3c4a52, 0.02); doorSet(g, 0.72, d / 2 + 0.02, 0x3c4a52, 0.02); g.paint(0xd9d6ce, 0); for (const s of [1, -1]) g.box(s * 1.85, 0, d / 2 + 1.45, 0.22, 2.6, 0.22, PLAIN, { top: null }); g.paint(0xb7b3aa, 0); g.box(0, -0.3, d / 2 + 0.9, 4.2, 0.36, 1.8, cell(C.paving), { skipBack: true }); potPlant(g, -2.5, 0, d / 2 + 0.6, 1.2); potPlant(g, 2.5, 0, d / 2 + 0.6, 1.2); }
  });
}

function shop(id, o) {
  const { w, d = 12, floors = 2, style = 'stucco', top = 'flat', awn = 0xb8342c, roof = 'red', kind = 'shop' } = o;
  const h = 3.7 + (floors - 1) * 2.95;
  return proto(id, [kind], w, d, h + 1, { shape: top === 'flat' ? 'block' : 'houseRed', w, h: h + (top === 'flat' ? 0 : 1.8), d }, (g, lod) => {
    const nb = Math.max(1, Math.round(w / 4));
    walls(g, lod, { w, d, floors: 1, fh: 3.7, bay: 4, style, pick: (n, f, b) => (n === 'front' ? (b % 2 ? C.shopB : C.shopA) : n === 'back' && b === 0 ? C.roller : STYLE[style].wall) });
    if (lod) { g.paint(WHITE, 0); g.wall(-w / 2 + 0.2, d / 2 + 0.04, w / 2 - 0.2, d / 2 + 0.04, 0, 3, cell(C.shopA), Math.max(1, Math.round(w / 6))); }
    if (floors > 1) walls(g, lod, { w, d, y: 3.7, floors: floors - 1, fh: 2.95, style, skirt: false, pick: (n, f, b) => (n === 'left' || n === 'right' ? STYLE[style].wall : null) });
    if (top === 'flat') flatTop(g, lod, { w, d, y: h, parapet: 0.9, plant: floors < 3 ? 0 : 1 }); else gable(g, lod, { w, d, y: h, rise: 2.4, roof, gableTex: STYLE[style].wall });
    signBoard(g, 0, 3.02, d / 2 + 0.42, Math.min(w * 0.72, 6.4), 0.78);
    if (lod) { g.paint(awn, 0); g.quad([-w * 0.46, 2.3, d / 2 + 1.2], [w * 0.46, 2.3, d / 2 + 1.2], [w * 0.46, 2.95, d / 2], [-w * 0.46, 2.95, d / 2], cell(C.siding)); return; }
    for (let b = 0; b < nb; b++) awning(g, -w / 2 + (b + 0.5) * w / nb, 2.98, d / 2 + 0.05, w / nb * 0.92, 1.25, awn);
    // the shopfront: piers between the bays, plinth, cornice, lamps over the sign, a blade sign
    const pier = 0xd8d3c8; g.paint(pier, 0.35).shade(0.75, 1); for (let b = 0; b <= nb; b++) { const X = -w / 2 + 0.16 + (w - 0.32) * b / nb; g.box(X, 0, d / 2 + 0.09, 0.32, 3.5, 0.2, PLAIN, { top: null, skipBack: true }); g.box(X, 0, d / 2 + 0.11, 0.42, 0.42, 0.26, PLAIN, { skipBack: true }); g.box(X, 3.28, d / 2 + 0.11, 0.42, 0.22, 0.26, PLAIN, { skipBack: true, bottom: true }); }
    ledge(g, -w / 2, d / 2, w / 2, d / 2, 0, 1, 3.5, 3.62, 0.24, PLAIN, true); ledge(g, -w / 2, d / 2, w / 2, d / 2, 0, 1, 3.62, 3.76, 0.36, PLAIN, true); g.shade();
    g.paint(0x3a3d40, 0); for (let b = 0; b < nb; b++) { const X = -w / 2 + (b + 0.5) * w / nb; g.box(X, 0, d / 2 + 0.05, w / nb - 0.36, 0.32, 0.1, PLAIN, { skipBack: true }); }
    const sw = Math.min(w * 0.72, 6.4); for (let k = 0; k < 3; k++) { const X = (k - 1) * sw * 0.34; g.paint(DARK, 0); g.box(X, 3.92, d / 2 + 0.38, 0.04, 0.04, 0.7, PLAIN); g.box(X, 3.84, d / 2 + 0.7, 0.2, 0.1, 0.16, PLAIN); g.paint(0xffffff, 0); g.flat(X - 0.08, d / 2 + 0.63, X + 0.08, d / 2 + 0.77, 3.835, cell(C.glow), 1, 1, false); }
    if (floors > 1) { const X = w / 2 - 0.5, y = 4.15; g.paint(DARK, 0); g.box(X, y + 0.38, d / 2 + 0.6, 0.05, 0.05, 1.2, PLAIN); g.box(X, y - 0.02, d / 2 + 0.72, 0.07, 0.36, 1.24, PLAIN, { bottom: true }); g.paint(WHITE, 0); g.cell = 1; g.wall(X + 0.04, d / 2 + 1.32, X + 0.04, d / 2 + 0.12, y, y + 0.32, shopRect()); g.wall(X - 0.04, d / 2 + 0.12, X - 0.04, d / 2 + 1.32, y, y + 0.32, shopRect()); g.cell = 0; }
    if (top === 'flat' && floors > 1) { g.paint(WHITE, 0.6).shade(0.7, 1); ledge(g, -w / 2 - 0.12, d / 2 + 0.12, w / 2 + 0.12, d / 2 + 0.12, 0, 1, h - 0.3, h - 0.12, 0.22, PLAIN, true); for (let k = 0; k <= nb * 3; k++) g.box(-w / 2 + w * k / (nb * 3), h - 0.52, d / 2 + 0.1, 0.14, 0.22, 0.2, PLAIN, { skipBack: true, top: null }); g.shade(); }
    if (top === 'gable') dormer(g, 0, 1.7, h - 0.5 * 2.4 / (d / 2), d / 2 + 0.5, h + 2.4, 0, ROOF[roof], C.tiles, STYLE[style].wall);
    potPlant(g, -w / 2 + 0.55, 0, d / 2 + 0.5, 1.1); if (kind !== 'restaurant') { potPlant(g, w / 2 - 0.55, 0, d / 2 + 0.5, 1.1); // a board on the pavement
      const X = w * 0.2, z = d / 2 + 0.75; for (const s of [1, -1]) { g.paint(0x5a3f2a, 0); const a = [X - 0.3, 0, z + s * 0.24], b = [X + 0.3, 0, z + s * 0.24], c = [X + 0.3, 0.95, z + s * 0.03], e = [X - 0.3, 0.95, z + s * 0.03]; s > 0 ? g.quad(a, b, c, e, PLAIN) : g.quad(b, a, e, c, PLAIN); g.paint(0x1d2a24, 0); const q = (p, m) => [X + (p[0] - X) * 0.82, 0.12 + p[1] * 0.78, p[2] + s * 0.012 + (m ? s * 0.024 : -s * 0.026)]; s > 0 ? g.quad(q(a, 0), q(b, 0), q(c, 1), q(e, 1), PLAIN) : g.quad(q(b, 0), q(a, 0), q(e, 1), q(c, 1), PLAIN); } }
    if (kind === 'restaurant') { // terrace deck with tables and parasols
      g.paint(0xa07d58, 0).shade(0.7, 1); g.box(0, -0.3, d / 2 + 2.6, w * 0.95, 0.4, 3.2, cell(C.planks), { skipBack: true }); g.shade();
      for (let k = 0; k < 3; k++) { const X = -w * 0.32 + w * 0.32 * k; g.paint(0xeceae3, 0); g.tube(X, 0.1, d / 2 + 2.7, 0.04, 0.04, 2.3, 4, cell(C.white)); g.box(X, 0.78, d / 2 + 2.7, 1.1, 0.06, 1.1, cell(C.white)); g.paint([0xd8462f, 0xf1ead8, 0x2d6f86][k], 0); g.tube(X, 2.1, d / 2 + 2.7, 1.5, 0.05, 0.6, 7, cell(C.siding)); g.paint(0x5a3f2a, 0); for (const s of [1, -1]) { g.box(X + s * 0.95, 0.5, d / 2 + 2.7, 0.42, 0.05, 0.42, PLAIN); g.box(X + s * 1.14, 0.5, d / 2 + 2.7, 0.05, 0.48, 0.42, PLAIN); g.box(X + s * 0.95, 0.1, d / 2 + 2.7, 0.06, 0.42, 0.06, PLAIN, { top: null }); } }
      railing(g, -w * 0.47, d / 2 + 4.1, -1.1, d / 2 + 4.1, 0.1, 0.85); railing(g, 1.1, d / 2 + 4.1, w * 0.47, d / 2 + 4.1, 0.1, 0.85);
    }
  }, kind === 'restaurant' ? { front: 4.4 } : {});
}

function warehouse(id, tags, o) {
  const { w, d, h = 7.5, rise = 1.8, sign = false, office = false, roof = 'grey' } = o;
  return proto(id, tags, w, d, h + rise, { shape: 'shed', w, h: h + rise * 0.8, d }, (g, lod) => {
    walls(g, lod === 0 ? 0 : 0, { w, d, floors: lod ? 1 : 2, fh: lod ? h : h / 2, bay: lod ? 14 : 5, style: 'metal', pick: (n, f, b) => (f === 0 && n === 'front' && !lod ? (b % 2 ? C.corrugated : C.roller) : f === 1 && !lod && (n === 'front' || n === 'back') ? C.winInd : C.corrugated) });
    if (lod) { g.paint(0x9aa0a4, 0); for (let k = 0; k < 3; k++) g.wall(-w * 0.36 + k * w * 0.3, d / 2 + 0.05, -w * 0.36 + k * w * 0.3 + 4, d / 2 + 0.05, 0, h * 0.5, cell(C.roller)); }
    gable(g, lod, { w, d, y: h, rise, roof, tex: C.corrugated, gableTex: C.corrugated, over: 0.3 });
    if (office) { walls(g, lod, { x: -w * 0.32, z: d / 2 + 2.4, w: w * 0.3, d: 5, floors: 2, fh: 3, style: 'ribbon', skip: 'back', tint: 0.2 }); flatTop(g, 1, { x: -w * 0.32, z: d / 2 + 2.4, w: w * 0.3, d: 5, y: 6, parapet: 0.4, plant: 0 }); }
    if (sign) signBoard(g, w * 0.12, h * 0.72, d / 2 + 0.2, w * 0.4, w * 0.05);
    if (lod) return;
    g.paint(0xe0b73a, 0); for (let k = 0; k < 4; k++) g.tube(-w * 0.4 + k * w * 0.26, 0, d / 2 + 0.9, 0.09, 0.09, 1, 5, cell(C.white), { cap: true });
    g.paint(0x8d9296, 0); for (let k = 0; k < 3; k++) g.tube(-w * 0.3 + k * w * 0.3, h + rise * 0.8, 0, 0.5, 0.42, 1.1, 7, cell(C.corrugated), { cap: true }); // roof vents
  }, office ? { front: 5 } : {});
}

function bigBox(id, o) {
  const { w, d, h = 8, style = 'glassA', col = 0xc33a2e } = o;
  return proto(id, ['commercial'], w, d, h + 1.5, { shape: 'block', w, h, d }, (g, lod) => {
    walls(g, lod, { w, d, floors: 2, fh: h / 2, bay: 5, style: lod ? 'panel' : style, pick: (n, f, b, m) => (n === 'front' && b > m * 0.12 && b < m * 0.88 ? (f === 0 ? C.shopA : STYLE[style].win) : n === 'back' && f === 0 && b % 3 === 0 ? C.roller : C.panel) });
    if (lod) { g.paint(WHITE, 0); g.wall(-w * 0.38, d / 2 + 0.05, w * 0.38, d / 2 + 0.05, 0, h * 0.95, sheet(STYLE[style].sheet, 4, 2), Math.round(w / 16)); }
    flatTop(g, lod, { w, d, y: h, parapet: 1.1 });
    g.paint(col, 0).shade(0.85, 1); g.box(0, h * 0.5 - 0.35, d / 2 + 1.5, w * 0.8, 0.7, 3, cell(C.white), { bottom: true, skipBack: true });
    g.box(w * 0.28, 0, d / 2 + 0.7, 4.5, h + 3, 1.4, cell(C.white), { skipBack: false }); g.shade();
    signBoard(g, w * 0.28, h + 0.8, d / 2 + 1.44, 4.2, 1.05);
    if (lod) return;
    signBoard(g, -w * 0.12, h * 0.5 - 0.2, d / 2 + 3.06, 5, 0.5);
    g.paint(0x9a9fa3, 0); for (const X of [-w * 0.36, 0, w * 0.36]) g.tube(X, 0, d / 2 + 2.7, 0.14, 0.14, h * 0.5 - 0.35, 6, cell(C.white));
  }, { front: 3 });
}

function tower(id, o) {
  const { w, d, floors, style = 'glassA', fins = true, crown = 0xc9ced2, step = 0 } = o;
  const fh = 3.6, h = floors * fh;
  return proto(id, ['tower'], w, d, h + 4, { shape: style === 'panel' || style === 'ribbon' ? 'block' : 'towerFar', w, h, d }, (g, lod) => {
    // podium with shops, then the shaft
    walls(g, lod, { w: w + 3, d: d + 3, floors: 1, fh: 5, bay: 5, style: 'panel', pick: (n) => (n === 'back' ? C.roller : C.shopA), tint: 0.4 });
    if (lod) { g.paint(WHITE, 0); g.wall(-w / 2 - 1.5, d / 2 + 1.55, w / 2 + 1.5, d / 2 + 1.55, 0, 4, cell(C.shopA), Math.round(w / 8)); }
    flatTop(g, 1, { w: w + 3, d: d + 3, y: 5, parapet: 0.5, plant: 0 });
    const lower = step ? Math.round(floors * step) : floors;
    walls(g, 1, { w, d, y: 5, floors: lower, fh, bay: 3.6, style, skirt: false, tint: 0.35 });
    flatTop(g, lod, { w, d, y: 5 + lower * fh, parapet: 1.2, col: crown, tint: 0.2, plant: step ? 0 : 1 });
    let top = 5 + lower * fh;
    if (step) { walls(g, 1, { w: w * 0.68, d: d * 0.68, y: top, floors: floors - lower, fh, bay: 3.6, style, skirt: false, tint: 0.35 }); top += (floors - lower) * fh; flatTop(g, lod, { w: w * 0.68, d: d * 0.68, y: top, parapet: 1.2, col: crown, tint: 0.2 }); }
    if (fins && !lod) { g.paint(crown, 0).shade(0.9, 1); const n = Math.round(w / 3.6); for (let k = 0; k <= n; k++) for (const z of [d / 2 + 0.12, -d / 2 - 0.12]) g.box(-w / 2 + w * k / n, 5, z, 0.22, lower * fh, 0.28, cell(C.white), { top: null }); g.shade(); }
    if (!lod) { signBoard(g, 0, 4.1, d / 2 + 1.7, 7, 0.9); g.paint(0x8a9094, 0); g.tube(w * 0.15, top, 0, 0.16, 0.05, 9, 5, cell(C.white)); }
  });
}

function petrolStation(id, accent, roofCol) {
  const w = 30, d = 24;
  return proto(id, ['petrol'], w, d, 6.5, { shape: 'canopy', w: 20, h: 5.6, d: 11 }, (g, lod) => {
    // kiosk at the back, canopy and pumps in front
    walls(g, lod, { x: 3, z: -d / 2 + 4, w: 15, d: 8, floors: 1, fh: 3.8, bay: 3.75, style: 'stucco', pick: (n, f, b) => (n === 'front' ? (b === 1 ? C.shopB : C.shopA) : C.stucco), tint: 0 });
    if (lod) { g.paint(WHITE, 0); g.wall(-4, -d / 2 + 8.05, 10, -d / 2 + 8.05, 0, 3, cell(C.shopA), 3); }
    flatTop(g, lod, { x: 3, z: -d / 2 + 4, w: 15.6, d: 8.6, y: 3.8, parapet: 0.9, plant: 0, col: accent, tint: 0 });
    signBoard(g, 3, 3.85, -d / 2 + 8.55, 5, 0.75);
    g.paint(0x55575a, 0); g.flat(-w / 2, -d / 2 + 0.2, w / 2, d / 2, 0.05, cell(C.asphalt), lod ? 2 : 5, lod ? 2 : 4);
    g.paint(0x77756f, 0).shade(0.5, 0.8); for (const [, ax, az, bx, bz] of sides(0, 0, w, d)) g.wall(ax, az, bx, bz, -SKIRT, 0.05, cell(C.panel)); g.shade();
    const cz = 4.5;
    g.paint(roofCol, 0).shade(1, 1); g.box(-1, 4.7, cz, 20, 0.95, 11, cell(C.white), { bottom: false });
    g.paint(0xffffff, 0); g.flat(-11, cz - 5.5, 9, cz + 5.5, 4.68, cell(C.glow), 1, 1, false);
    g.paint(accent, 0); g.box(-1, 4.95, cz, 20.2, 0.42, 11.2, cell(C.white), { top: null });
    g.paint(0xe9ebec, 0); for (const X of [-8, 6]) for (const Z of [cz - 3, cz + 3]) g.box(X, 0, Z, 0.45, 4.7, 0.45, cell(C.white), { top: null });
    for (const X of [-6, -1, 4]) {
      g.paint(0xc9c7c0, 0); g.box(X, 0, cz, 1.3, 0.18, 6, cell(C.paving));
      for (const Z of [cz - 1.7, cz + 1.7]) { g.paint(accent, 0); g.box(X, 0.18, Z, 0.65, 1.75, 0.95, cell(C.white)); if (!lod) { g.paint(0x1a1f24, 0); g.wall(X + 0.33, Z + 0.35, X + 0.33, Z - 0.35, 1.05, 1.7, cell(C.darkglass)); g.wall(X - 0.33, Z - 0.35, X - 0.33, Z + 0.35, 1.05, 1.7, cell(C.darkglass)); g.paint(0x222426, 0); g.box(X + 0.36, 0.75, Z, 0.08, 0.5, 0.2, cell(C.white)); } }
    }
    // price totem at the roadside
    g.paint(accent, 0); g.box(w / 2 - 2, 0, d / 2 - 1.5, 2.3, 7, 0.5, cell(C.white)); signBoard(g, w / 2 - 2, 5.6, d / 2 - 1.2, 2.1, 0.85);
    if (!lod) { g.paint(0x14171a, 0); for (let k = 0; k < 3; k++) g.wall(w / 2 - 2.95, d / 2 - 1.23, w / 2 - 1.05, d / 2 - 1.23, 2.2 + k * 0.95, 2.95 + k * 0.95, cell(C.darkglass)); }
  });
}

function industrial(id, o) {
  const { w = 34, d = 24 } = o;
  return proto(id, ['industrial'], w, d, 20, { shape: 'shed', w, h: 9, d }, (g, lod) => {
    walls(g, 0, { x: -w * 0.12, w: w * 0.76, d, floors: lod ? 1 : 2, fh: lod ? 8 : 4, bay: lod ? 13 : 5, style: 'metal', pick: (n, f, b) => (f === 1 ? C.winInd : n === 'front' && b % 3 === 1 ? C.roller : C.corrugated) });
    // saw-tooth roof
    const n = 3, sw = w * 0.76 / n;
    for (let k = 0; k < n; k++) {
      const x0 = -w * 0.5 + k * sw, x1 = x0 + sw;
      g.paint(ROOF.grey, 0); g.quad([x0, 8, d / 2], [x1, 11, d / 2], [x1, 11, -d / 2], [x0, 8, -d / 2], cell(C.corrugated));
      g.paint(0xaeb6bb, 0); g.wall(x1, d / 2, x1, -d / 2, 8, 11, cell(C.winInd), lod ? 1 : 4);
      g.paint(WHITE, 1); g.tri([x0, 8, d / 2], [x1, 8, d / 2], [x1, 11, d / 2], cell(C.corrugated)); g.tri([x1, 8, -d / 2], [x0, 8, -d / 2], [x1, 11, -d / 2], cell(C.corrugated));
    }
    const seg = lod ? 7 : 12;
    g.paint(0xc9cccd, 0).shade(0.75, 1);
    for (const Z of [-d * 0.26, d * 0.14]) { g.tube(w * 0.37, -SKIRT, Z, 3, 3, 12 + SKIRT, seg, cell(C.corrugated)); g.tube(w * 0.37, 12, Z, 3.1, 0.3, 1.6, seg, cell(C.corrugated)); }
    g.paint(0xb7a698, 0); g.tube(w * 0.2, 6, -d * 0.36, 0.9, 0.65, 14, lod ? 6 : 10, cell(C.brick)); g.paint(0xc23b2c, 0); g.tube(w * 0.2, 18.4, -d * 0.36, 0.75, 0.72, 0.9, lod ? 6 : 10, cell(C.white));
    if (!lod) { g.paint(0x868d91, 0); g.box(w * 0.3, 7, -d * 0.05, 6, 0.4, 0.4, cell(C.white)); g.tube(w * 0.28, 0, d * 0.38, 0.12, 0.12, 9, 6, cell(C.white)); }
    g.shade();
  });
}

function barn(id, roof) {
  return proto(id, ['farm'], 15, 20, 9.5, { shape: 'houseDark', w: 15, h: 9, d: 20 }, (g, lod) => {
    walls(g, 0, { w: 15, d: 20, floors: 1, fh: 4.6, bay: lod ? 10 : 5, style: 'chalet', tint: 1, pick: (n, f, b) => (n === 'front' && b === 1 ? C.roller : C.planks) });
    gable(g, lod, { w: 15, d: 20, y: 4.6, rise: 4.8, roof, tex: C.corrugated, axis: 'z', gableTex: C.planks });
    if (!lod) { g.paint(0xf0ece2, 0); g.wall(-1.1, 10.05, 1.1, 10.05, 6, 7.8, cell(C.planks)); }
  });
}

function chapel() {
  return proto('chapel', ['landmark'], 10, 22, 22, { shape: 'houseDark', w: 9, h: 11, d: 18 }, (g, lod) => {
    walls(g, lod, { z: -2, w: 9, d: 17, floors: 1, fh: 6.5, bay: 4.2, style: 'stucco', pick: (n) => (n === 'front' || n === 'back' ? C.stucco : C.winBrick), tint: 0.3 });
    gable(g, lod, { z: -2, w: 9, d: 17, y: 6.5, rise: 4.6, roof: 'slate', tex: C.shingle, axis: 'z', tint: 0.3 });
    walls(g, lod, { z: 8, w: 4.4, d: 4.4, floors: 3, fh: 4.6, bay: 4.4, style: 'stucco', pick: (n, f) => (f === 0 && n === 'front' ? C.door : f === 2 ? C.balcony : C.stucco), tint: 0.3 });
    g.paint(ROOF.slate, 0); g.tube(0, 13.8, 8, 3.2, 0.05, 7.5, 4, cell(C.shingle));
  });
}

function waterTower() {
  return proto('watertower', ['landmark'], 9, 9, 23, { shape: 'shed', w: 6, h: 22, d: 6 }, (g, lod) => {
    const s = lod ? 7 : 14;
    g.paint(0xaeb4b7, 0); for (const [x, z] of [[-3, -3], [3, -3], [3, 3], [-3, 3]]) g.tube(x, -SKIRT, z, 0.24, 0.2, 16 + SKIRT, 5, cell(C.white), { lean: [-x * 0.25, -z * 0.25] });
    g.tube(0, -SKIRT, 0, 0.5, 0.5, 16 + SKIRT, 6, cell(C.white));
    g.paint(0xd9dcdc, 0).shade(0.7, 1); g.tube(0, 14.6, 0, 1, 4, 1.6, s, cell(C.white)); g.tube(0, 16.2, 0, 4, 4, 5, s, cell(C.siding)); g.tube(0, 21.2, 0, 4.1, 0.2, 1.8, s, cell(C.corrugated)); g.shade();
  });
}

function lighthouse() {
  return proto('lighthouse', ['landmark'], 10, 10, 25, { shape: 'block', w: 4, h: 22, d: 4 }, (g, lod) => {
    const s = lod ? 8 : 16;
    for (let k = 0; k < 5; k++) { g.paint(k % 2 ? 0xc53a2d : 0xf1efe8, 0).shade(0.9, 1); const r0 = 3 - k * 0.28, r1 = 3 - (k + 1) * 0.28; g.tube(0, k ? k * 3.8 : -SKIRT, 0, r0, r1, k ? 3.8 : 3.8 + SKIRT, s, cell(C.stucco)); }
    g.paint(0x2b2e31, 0); g.tube(0, 19, 0, 2.3, 2.3, 0.35, s, cell(C.white), { cap: true }); g.paint(0xffffff, 0); g.tube(0, 19.35, 0, 1.2, 1.2, 2.2, s, cell(C.glow)); g.paint(0xc53a2d, 0); g.tube(0, 21.5, 0, 1.6, 0.1, 1.4, s, cell(C.white));
  });
}

function crane() {
  return proto('crane', ['port'], 14, 40, 44, { shape: 'none', w: 1, h: 1, d: 1 }, (g, lod) => {
    g.paint(0xd2502c, 0).shade(0.85, 1); const r = cell(C.white);
    for (const x of [-6, 6]) { for (const z of [-7, 7]) g.box(x, -SKIRT, z, 1.1, 30 + SKIRT, 1.1, r); g.box(x, 13, 0, 0.8, 0.9, 14, r); }
    for (const z of [-7, 7]) g.box(0, 29, z, 13, 1.2, 1, r);
    for (const x of [-1.6, 1.6]) g.box(x, 31, 12, 0.7, 1.6, 62, r);
    g.box(0, 30, -5, 5, 4.5, 6, cell(C.corrugated)); g.paint(0x2c3338, 0); g.box(0, 27, 14, 2.4, 2.6, 2.6, cell(C.darkglass));
    g.paint(0xd2502c, 0); g.box(0, 31, -1, 0.8, 13, 0.8, r);
    if (!lod) { g.paint(0x3b4043, 0); for (const x of [-1, 1]) g.box(x, 14, 24, 0.08, 17, 0.08, r, { top: null }); g.box(0, 13, 24, 6, 0.6, 2.4, r); g.paint(0xd2502c, 0); for (let k = 0; k < 9; k++) g.box(0, 32.2, -14 + k * 6, 3.6, 0.3, 0.3, r); }
    g.shade();
  });
}

function billboardProto(id, mono) {
  return { id, kind: 'billboard', tags: ['billboard'], w: 11, d: 2, h: 9.5, far: null, lods: build((g, lod) => {
    const y = mono ? 6.5 : 3, W = 10.6, H = 5.3;
    g.paint(0x54595d, 0);
    if (mono) g.tube(0, -1.5, -0.3, 0.42, 0.36, y + 1.8, lod ? 5 : 9, cell(C.white)); else for (const x of [-3.6, 0, 3.6]) { g.box(x, -1.5, -0.35, 0.25, y + H + 1, 0.25, cell(C.white)); if (!lod) g.box(x, 0, -1.6, 0.16, 0.2, 2.4, cell(C.white)); }
    g.box(0, y - 0.12, -0.14, W + 0.3, H + 0.24, 0.24, cell(C.white)); if (!lod) { g.paint(0x7d8387, 0); g.box(0, y - 0.55, 0.55, W, 0.1, 0.8, cell(C.white)); for (const x of [-3.4, 0, 3.4]) { g.box(x, y - 0.4, 1.1, 0.35, 0.16, 0.22, cell(C.white)); } }
    g.paint(WHITE, 0).shade(0.96, 1); g.cell = 1; g.wall(-W / 2, 0.02, W / 2, 0.02, y, y + H, billboardRect()); g.cell = 0; g.shade();
  }) };
}

// ------------------------------------------------------------------ shapes shared at long range
// unit size (1 x 1 x 1, standing on y = 0, sunk a little), scaled per instance
export function farShapes() {
  const make = (fn) => { const g = new Geo(); fn(g); return g.build(); };
  const box4 = (g, st, nb, nf, y1 = 1) => { g.paint(WHITE, 1).shade(0.82, 0.95); for (const [, ax, az, bx, bz] of sides(0, 0, 1, 1)) g.wall(ax, az, bx, bz, 0, y1, sheet(st, nb, nf)); g.paint(0x77736b, 0).shade(0.6, 0.8); for (const [, ax, az, bx, bz] of sides(0, 0, 1, 1)) g.wall(ax, az, bx, bz, -0.25, 0, cell(C.panel)); g.shade(); };
  const roofed = (col) => make((g) => {
    box4(g, C.sheetStucco, 3, 2, 0.66);
    g.paint(WHITE, 1).shade(0.9, 0.85); g.tri([0.5, 0.66, 0.5], [0.5, 0.66, -0.5], [0.5, 1, 0], cell(C.stucco)); g.tri([-0.5, 0.66, -0.5], [-0.5, 0.66, 0.5], [-0.5, 1, 0], cell(C.stucco));
    g.paint(ROOF[col], 0).shade(0.86, 1); for (const s of [1, -1]) g.quad([-s * 0.54, 0.62, s * 0.55], [s * 0.54, 0.62, s * 0.55], [s * 0.54, 1.01, 0], [-s * 0.54, 1.01, 0], cell(C.tiles)); g.shade();
  });
  const flat = (st) => make((g) => { box4(g, st, 4, 4); g.paint(ROOF.light, 0); g.flat(-0.5, -0.5, 0.5, 0.5, 1, cell(C.flatroof)); });
  return {
    houseRed: roofed('red'), houseBrown: roofed('brown'), houseDark: roofed('dark'),
    block: flat(C.sheetApt), towerFar: flat(C.sheetGlassA),
    shed: make((g) => { g.paint(WHITE, 1).shade(0.85, 1); for (const [, ax, az, bx, bz] of sides(0, 0, 1, 1)) g.wall(ax, az, bx, bz, -0.25, 0.84, cell(C.corrugated), 2); g.paint(ROOF.grey, 0); for (const s of [1, -1]) g.quad([-s * 0.5, 0.84, s * 0.5], [s * 0.5, 0.84, s * 0.5], [s * 0.5, 1, 0], [-s * 0.5, 1, 0], cell(C.corrugated)); }),
    canopy: make((g) => { g.paint(0xe8eaeb, 0); g.box(0, 0.82, 0.2, 1, 0.18, 0.6, cell(C.white)); for (const x of [-0.35, 0.35]) g.box(x, 0, 0.2, 0.03, 0.82, 0.05, cell(C.white), { top: null }); g.box(0.1, 0, -0.55, 0.75, 0.68, 0.4, cell(C.shopA)); }),
  };
}

// ------------------------------------------------------------------ the catalogue
export function buildingPrototypes(theme) {
  const all = [
    ...(theme !== 'forest' ? [
      house('houseA', ['house'], { w: 9.4, d: 9, roof: 'red', garage: 3.8 }),
      house('houseB', ['house'], { w: 11, d: 9.5, style: 'brick', roof: 'dark', tex: C.shingle, rise: 2.8, porch: true }),
      house('houseC', ['house'], { w: 9.6, d: 10.4, shape: 'hip', roof: 'sand', balcony: true }),
      house('houseD', ['house'], { w: 13, d: 8.8, floors: 1, style: 'siding', roof: 'slate', tex: C.shingle, rise: 2.6, porch: true }),
      house('houseE', ['house'], { w: 8.4, d: 11, shape: 'front', roof: 'brown', rise: 3.4, floors: 2 }),
      house('town1', ['row'], { w: 7, d: 11, floors: 3, style: 'brick', roof: 'dark', tex: C.shingle, over: 0.2 }),
      house('town2', ['row'], { w: 7.4, d: 11, floors: 3, shape: 'front', roof: 'red', over: 0.2, chimney: false, balcony: true }),
      villa('villaA', { w: 17, d: 11 }), villa('villaB', { w: 20, d: 12, accent: 0x8a8f91, mirror: -1 }), villa('villaC', { w: 14.5, d: 10, accent: 0x9b6b3f }),
    ] : [
      house('chaletA', ['house', 'row'], { w: 10.5, d: 10, style: 'chalet', roof: 'brown', rise: 3.6, over: 1.25, shape: 'front', balcony: true }),
      house('chaletB', ['house', 'villa'], { w: 13, d: 10.5, style: 'chalet', roof: 'dark', tex: C.shingle, rise: 3.4, over: 1.1, balcony: true }),
      house('chaletC', ['house'], { w: 9, d: 9, floors: 1, style: 'chalet', roof: 'green', tex: C.shingle, rise: 3.2, over: 0.9, porch: true }),
      house('lodgeA', ['house', 'villa'], { w: 12, d: 9.6, roof: 'brown', rise: 3.8, over: 1, balcony: true, garage: 4 }),
      house('lodgeB', ['house', 'row'], { w: 9, d: 11, shape: 'front', roof: 'dark', tex: C.shingle, rise: 4, over: 0.9, floors: 2 }),
    ]),
    shop('shopA', { w: 8, floors: 2, awn: 0xb8342c }), shop('shopB', { w: 12, floors: 3, style: 'brick', awn: 0x2f5f4a }), shop('shopC', { w: 8, floors: 1, style: 'siding', awn: 0x2d5b86 }),
    shop('shopD', { w: 10, floors: 2, style: theme === 'forest' ? 'chalet' : 'stucco', top: 'gable', awn: 0xd98e2b, roof: 'red' }),
    shop('dinerA', { w: 14, d: 11, floors: 1, awn: 0xe2dccb, kind: 'restaurant' }), shop('dinerB', { w: 12, d: 12, floors: 2, style: 'brick', top: 'gable', awn: 0x7a2430, kind: 'restaurant' }),
    warehouse('whA', ['warehouse'], { w: 30, d: 20, sign: true, office: true }), warehouse('whB', ['warehouse'], { w: 22, d: 26, h: 6.5, roof: 'slate' }),
    industrial('factory', {}),
    petrolStation('fuelA', 0xe0392b, 0xf2f3f3), 
    apartment('aptA', ['apartment'], { w: 20, d: 13, floors: theme === 'forest' ? 4 : 5, top: theme === 'forest' ? 'gable' : 'flat' }),
    apartment('aptB', ['apartment', 'mixed'], { w: 24, d: 14, floors: theme === 'forest' ? 4 : 7, shops: true, top: theme === 'forest' ? 'gable' : 'flat' }),
    billboardProto('bbTwin', false), billboardProto('bbMono', true),
  ];
  if (theme !== 'forest') all.push(
    apartment('aptC', ['apartment'], { w: 16.5, d: 16, floors: 9, style: 'panel', balconies: false }),
    bigBox('storeA', { w: 38, d: 24, style: 'glassA', col: 0xc33a2e }), bigBox('storeB', { w: 30, d: 22, h: 7, style: 'glassB', col: 0x1f5fa8 }),
    apartment('officeA', ['office'], { w: 24, d: 16, floors: 6, fh: 3.5, style: 'ribbon', balconies: false }));
  if (theme === 'forest') all.push(barn('barnA', 'red'), barn('barnB', 'grey'), chapel(), bigBox('storeB', { w: 30, d: 22, h: 7, style: 'glassB', col: 0x2d6a45 }));
  if (theme === 'coast') all.push(lighthouse(), waterTower(), chapel());
  if (theme === 'city') all.push(
    tower('towerA', { w: 25, d: 25, floors: 20 }), tower('towerB', { w: 29, d: 22, floors: 15, style: 'glassB', crown: 0x55524b, step: 0.7 }), tower('towerC', { w: 21.6, d: 21.6, floors: 27, step: 0.62 }), tower('towerD', { w: 32, d: 18, floors: 12, style: 'ribbon', fins: false }),
    petrolStation('fuelB', 0x1f8a5b, 0xf2f3f3), waterTower(), crane());
  return all;
}
