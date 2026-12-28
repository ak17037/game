// Where each picture sits in the two texture atlases. Pure data, so geometry
// and placement can be built and tested without a canvas.

// ---- city atlas: 8 x 8 cells, v = 1 at the top (canvas texture)
export const C = {
  stucco: 0, brick: 1, siding: 2, panel: 3, corrugated: 4, tiles: 5, shingle: 6, flatroof: 7,
  winStucco: 8, winBrick: 9, winWide: 10, door: 11, garage: 12, balcony: 13, winApt: 14, winPanel: 15,
  glassA: 16, glassB: 17, ribbon: 18, shopA: 19, shopB: 20, roller: 21, winInd: 22, winChalet: 23,
  sheetStucco: 24, sheetBrick: 25, sheetApt: 26, sheetPanel: 27, sheetGlassA: 28, sheetGlassB: 29, sheetRibbon: 30, sheetChalet: 31,
  white: 32, asphalt: 33, paving: 34, planks: 35, darkglass: 36, container: 37, glow: 38, signs: 39,
};
// layer of the wall scans under each cell, times its tile fits into one: [cells, layer, times]
const SCANNED = [[[C.stucco, C.winStucco, C.winWide, C.door, C.garage, C.balcony, C.winApt, C.sheetStucco, C.sheetApt], 0, 2], [[C.brick, C.winBrick, C.sheetBrick], 1, 2], [[C.panel, C.winPanel, C.sheetPanel], 2, 1], [[C.corrugated, C.winInd, C.roller], 3, 2], [[C.planks, C.winChalet, C.sheetChalet], 4, 1], [[C.tiles], 5, 1], [[C.shingle], 6, 2], [[C.paving], 7, 2]];
// for the shader: layer + 1 (0 = no scan), repeats
export const scanTable = () => { const t = new Float32Array(128); for (const [cells, layer, times] of SCANNED) for (const c of cells) { t[c * 2] = layer + 1; t[c * 2 + 1] = times * (c >= C.sheetStucco && c <= C.sheetChalet ? 4 : 1); } return t; };
const INSET = 0.0016;
export function cell(i) {
  const u = (i % 8) / 8, v = 1 - Math.floor(i / 8) / 8;
  return [u + INSET, v - 0.125 + INSET, u + 0.125 - INSET, v - INSET];
}
// the lower-left part of a 4 x 4 window sheet
export function sheet(i, bays, floors) {
  const [u0, v0, u1, v1] = cell(i);
  return [u0, v0, u0 + (u1 - u0) * Math.min(1, bays / 4), v0 + (v1 - v0) * Math.min(1, floors / 4)];
}
// billboards: 4 x 2 pictures of 2 x 1 cells in rows 5 and 6; designs are chosen
// per instance by a UV offset from the first one
export const BILLBOARDS = 8;
export const billboardRect = () => [INSET, 1 - 6 / 8 + INSET, 0.25 - INSET, 1 - 5 / 8 - INSET];
export const billboardCell = (k) => [(k % 4) * 0.25, -Math.floor(k / 4) * 0.125];
// shop signs: 8 x 4 strips in row 7, the last four are names of housing societies
export const SHOP_SIGNS = 28, HOME_SIGNS = 4;
export const shopRect = () => [INSET, 1 - 7 / 8 - 0.03125 + INSET, 0.125 - INSET, 1 - 7 / 8 - INSET];
export const shopCell = (k) => [(k % 8) * 0.125, -Math.floor(k / 8) * 0.03125];
// road signs: 4 x 4 plates inside cell 39 (row 0 round, row 1 triangles, rows 2-3 square)
export function signRect(k) {
  const [u0, , , v1] = [7 / 8, 0, 0, 1 - 4 / 8];
  const s = 0.03125, i = 0.0012;
  const u = u0 + (k % 4) * s, v = v1 - Math.floor(k / 4) * s;
  return [u + i, v - s + i, u + s - i, v - i];
}
export const signCell = (k) => [(k % 4) * 0.03125, -Math.floor(k / 4) * 0.03125];

// ---- foliage atlas: 8 x 4 cells, v = 0 at the top (data texture)
export const L = {
  leafA: 0, leafB: 1, needle: 2, frond: 3, grass: 4, flowers: 5, bush: 6, fern: 7,
  bark: 8, birch: 9, hedge: 10, chain: 11, railing: 12, picket: 13, solid: 14, plain: 15,
  impostor: 16, // first of 16 baked tree pictures
};
export function leaf(i) {
  const u = (i % 8) / 8, v = Math.floor(i / 8) / 4, n = 0.0012;
  return [u + n, v + 0.25 - n * 2, u + 0.125 - n, v + n * 2];
}
export const impostorCell = (k) => [(k % 8) * 0.125, Math.floor(k / 8) * 0.25];
