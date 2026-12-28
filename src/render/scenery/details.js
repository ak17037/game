// What turns a painted box into a building when one stands in front of it: sills and
// lintels, gutters, dormers, doors, shopfronts, air conditioners, water tanks. All of it
// belongs to the nearest level of detail only; from further off the painting does.
import { C, cell } from './atlasMap.js';

const inner = ([a, b, c, d]) => [a + (c - a) * 0.3, b + (d - b) * 0.3, c - (c - a) * 0.3, d - (d - b) * 0.3];
export const PLAIN = inner(cell(C.white)), PANE = inner(cell(C.darkglass)), GLOW = inner(cell(C.glow));
export const TRIM = 0xd9d6cf, DARK = 0x2b2f33, METAL = 0x8d9397;
const WHITE = [1, 1, 1];

// a ledge on the wall a -> b (left to right from outside), from t0 to t1 of its length
export function ledge(g, ax, az, bx, bz, t0, t1, y0, y1, out, r = PLAIN, under = false) {
  const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz * out, nz = ux * out, p = (t, o, y) => [ax + (bx - ax) * t + nx * o, y, az + (bz - az) * t + nz * o];
  g.quad(p(t0, 1, y0), p(t1, 1, y0), p(t1, 1, y1), p(t0, 1, y1), r); g.quad(p(t0, 1, y1), p(t1, 1, y1), p(t1, 0, y1), p(t0, 0, y1), r);
  g.quad(p(t0, 0, y0), p(t0, 1, y0), p(t0, 1, y1), p(t0, 0, y1), r); g.quad(p(t1, 1, y0), p(t1, 0, y0), p(t1, 0, y1), p(t1, 1, y1), r);
  if (under) g.quad(p(t0, 0, y0), p(t1, 0, y0), p(t1, 1, y0), p(t0, 1, y0), r);
}

// where the window sits in its painted bay: left, right, foot, head (shares of the bay)
const BAYS = { [C.winStucco]: [0.27, 0.73, 0.24, 0.79], [C.winBrick]: [0.24, 0.76, 0.22, 0.82], [C.winWide]: [0.09, 0.91, 0.25, 0.79], [C.winApt]: [0.2, 0.8, 0.25, 0.8], [C.winPanel]: [0.17, 0.83, 0.25, 0.82], [C.winChalet]: [0.27, 0.73, 0.28, 0.78] };
// hood: how far the slab over the window stands out, 0 = a plain lintel
export function windowTrim(g, c, ax, az, bx, bz, y, h, hood = 0) {
  const W = BAYS[c]; if (!W) return; const [l, r, f, t] = W; g.shade(0.8, 1);
  g.paint(TRIM, 0); ledge(g, ax, az, bx, bz, l - 0.04, r + 0.04, y + h * f - 0.09, y + h * f, 0.15);
  if (hood) { g.paint(0xe6e3dc, 0.5); ledge(g, ax, az, bx, bz, l - 0.07, r + 0.07, y + h * t + 0.06, y + h * t + 0.16, hood, PLAIN, true); } else if (c !== C.winApt && c !== C.winPanel) ledge(g, ax, az, bx, bz, l - 0.03, r + 0.03, y + h * t, y + h * t + 0.14, 0.07);
  g.shade();
}

// panelled door in its frame, with a light over it and a lamp beside it; on the face z
export function doorSet(g, x, z, col = 0x4e3524, y = 0.15) {
  const q = (x0, x1, y0, y1, o, r = PLAIN) => g.wall(x0, z + o, x1, z + o, y0, y1, r);
  g.paint(0xefece5, 0).shade(0.85, 1); g.box(x, y, z + 0.04, 1.34, 2.5, 0.12, PLAIN, { skipBack: true }); g.shade();
  g.paint(col, 0); q(x - 0.52, x + 0.52, y, y + 2, 0.11); g.paint(0xffffff, 0); q(x - 0.52, x + 0.52, y + 2.06, y + 2.38, 0.11, PANE);
  g.paint(col, 0).shade(0.6, 0.6); for (const X of [-0.25, 0.25]) for (const [a, b] of [[0.2, 0.85], [1, 1.8]]) q(x + X - 0.17, x + X + 0.17, y + a, y + b, 0.116); g.shade();
  g.paint(0xd8b25a, 0); g.box(x + 0.42, y + 0.98, z + 0.13, 0.05, 0.16, 0.06, PLAIN, { skipBack: true }); lamp(g, x + 0.95, y + 1.9, z);
}
export const lamp = (g, x, y, z) => { g.paint(DARK, 0); g.box(x, y + 0.24, z + 0.1, 0.18, 0.05, 0.2, PLAIN, { skipBack: true }); g.paint(0xffffff, 0); g.box(x, y, z + 0.1, 0.12, 0.24, 0.12, GLOW, { skipBack: true }); };
// little pitched roof on brackets over a door
export function canopy(g, x, y, z, w, d, col) {
  const h = 0.42; g.paint(col, 0).shade(0.9, 1); for (const s of [1, -1]) { const a = [x + s * w / 2, y, z + d], b = [x + s * w / 2, y, z], c = [x, y + h, z], e = [x, y + h, z + d]; s > 0 ? g.quad(a, b, c, e, cell(C.tiles)) : g.quad(b, a, e, c, cell(C.tiles)); }
  g.paint(0xe9e6df, 0); g.tri([x - w / 2, y, z + d - 0.02], [x + w / 2, y, z + d - 0.02], [x, y + h, z + d - 0.02], PLAIN); g.shade(0.6, 0.6); g.flat(x - w / 2, z, x + w / 2, z + d, y, PLAIN, 1, 1, false); g.shade();
  for (const s of [1, -1]) g.box(x + s * (w / 2 - 0.1), y - 0.55, z + 0.06, 0.08, 0.55, 0.12, PLAIN, { skipBack: true, top: null }), g.box(x + s * (w / 2 - 0.1), y - 0.1, z + d / 2, 0.08, 0.1, d * 0.9, PLAIN, { skipBack: true, top: null });
}
// outdoor unit of an air conditioner on brackets
export function aircon(g, x, y, z) {
  g.paint(0xe4e5e2, 0).shade(0.85, 1); g.box(x, y, z + 0.22, 0.86, 0.58, 0.32, PLAIN, { bottom: true, skipBack: true }); g.shade(); g.paint(0x34393d, 0);
  const n = 8, X = x - 0.14, Y = y + 0.29, zz = z + 0.386; for (let k = 1; k < n - 1; k++) { const p = (i) => [X + Math.cos(i / n * 6.2832) * 0.23, Y + Math.sin(i / n * 6.2832) * 0.23, zz]; g.tri(p(0), p(k), p(k + 1), PLAIN); }
  g.paint(0x9fa4a6, 0); g.wall(x + 0.17, zz, x + 0.38, zz, y + 0.08, y + 0.5, PLAIN);
}
export function dish(g, x, y, z) { g.paint(METAL, 0); g.box(x, y, z + 0.15, 0.05, 0.05, 0.3, PLAIN); g.paint(0xe9eaea, 0); const p = (a, r, o) => [x + Math.cos(a) * r, y + 0.1 + Math.sin(a) * r, z + 0.34 + o]; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.2832, b = (k + 1) / 8 * 6.2832; g.tri(p(a, 0.34, 0.12), p(b, 0.34, 0.12), p(0, 0, 0), PLAIN); g.tri(p(b, 0.34, 0.12), p(a, 0.34, 0.12), p(0, 0, 0), PLAIN); } }
export function flowerBox(g, x, y, z, w) { g.paint(0x6a4a34, 0).shade(0.8, 1); g.box(x, y, z + 0.14, w, 0.2, 0.24, PLAIN, { skipBack: true }); g.shade(); g.paint(0x4f7a35, 0); g.blob(x, y + 0.22, z + 0.15, w * 0.48, 0.15, 0.15, PLAIN, 0, 0.3); g.paint(0xd2455a, 0); for (const k of [-0.32, 0, 0.3]) g.box(x + k * w, y + 0.3, z + 0.22, 0.12, 0.09, 0.1, PLAIN); }
export function potPlant(g, x, y, z, s = 1) { g.paint(0xa35a3c, 0).shade(0.75, 1); g.tube(x, y, z, 0.17 * s, 0.24 * s, 0.42 * s, 7, PLAIN); g.shade(); g.paint(0x47703a, 0); g.blob(x, y + 0.78 * s, z, 0.34 * s, 0.46 * s, 0.34 * s, PLAIN, 0, 0.35); }
// black water tank on a stand, as on every flat roof
export function waterTank(g, x, y, z, s = 1) { g.paint(0x8f8c84, 0).shade(0.8, 1); g.box(x, y, z, 1.9 * s, 0.5, 1.9 * s, PLAIN); g.paint(0x24272a, 0); g.tube(x, y + 0.5, z, 0.82 * s, 0.82 * s, 1.35 * s, 9, PLAIN); g.tube(x, y + 0.5 + 1.35 * s, z, 0.82 * s, 0.25 * s, 0.28 * s, 9, PLAIN, { cap: true }); g.shade(); }
// railing with posts between two points at one height
export function railing(g, ax, az, bx, bz, y, h = 1, col = 0x3d4144, gap = 0.45) {
  const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / gap)), along = Math.abs(bx - ax) > Math.abs(bz - az), mx = (ax + bx) / 2, mz = (az + bz) / 2; g.paint(col, 0);
  for (const Y of [y + 0.1, y + h - 0.05]) g.box(mx, Y, mz, along ? L : 0.05, 0.05, along ? 0.05 : L, PLAIN);
  for (let k = 0; k <= n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n, w = k % 4 ? 0.022 : 0.045; g.box(x, y, z, w, h, w, PLAIN, { top: null }); }
}
// gabled window in the roof slope that faces +z. The slope runs from (y0, z0) at its foot to (y1, z1) at the ridge
export function dormer(g, x, w, y0, z0, y1, z1, col, tex, wall) {
  const zf = z0 - (z0 - z1) * 0.16, at = (z) => y0 + (y1 - y0) * (z0 - z) / (z0 - z1), yf = at(zf), H = 1.25, yt = yf + H, back = (y) => z0 - (z0 - z1) * (y - y0) / (y1 - y0), a = x - w / 2, b = x + w / 2, top = Math.min(yt + 0.5, y1 - 0.05), r = cell(wall);
  g.paint(WHITE, 1).shade(0.85, 0.95); g.wall(a, zf, b, zf, yf - 0.1, yt, r); g.tri([a, yt, zf], [b, yt, zf], [x, top, zf], r);
  g.tri([b, yf, zf], [b, yt, back(yt)], [b, yt, zf], r); g.tri([a, yt, back(yt)], [a, yf, zf], [a, yt, zf], r);
  g.paint(0xf4f3ef, 0); g.box(x, yf + 0.16, zf + 0.02, w * 0.72, H - 0.24, 0.1, PLAIN, { skipBack: true }); g.paint(0xffffff, 0); for (const s of [-1, 1]) g.wall(x + s * w * 0.165 - w * 0.14, zf + 0.08, x + s * w * 0.165 + w * 0.14, zf + 0.08, yf + 0.24, yt - 0.16, PANE);
  g.paint(col, 0).shade(0.9, 1); const o = 0.18, e = 0.1; for (const s of [1, -1]) { const X = s > 0 ? b + o : a - o, p = [X, yt - e, zf + o], q = [X, yt - e, back(yt - e)], t = [x, top + 0.04, back(top)], u = [x, top + 0.04, zf + o]; s > 0 ? g.quad(p, q, t, u, cell(tex)) : g.quad(q, p, u, t, cell(tex)); } g.shade();
}
// dark panels lying on the same slope
export function solar(g, x, y0, z0, y1, z1, cols = 4) {
  const p = (X, f) => [X, y0 + (y1 - y0) * f + 0.09, z0 + (z1 - z0) * f + 0.04], w = 1.02; g.paint(0xaeb4b8, 0); g.quad(p(x - cols * w / 2 - 0.05, 0.3), p(x + cols * w / 2 + 0.05, 0.3), p(x + cols * w / 2 + 0.05, 0.82), p(x - cols * w / 2 - 0.05, 0.82), PLAIN);
  g.paint(0x9db4d8, 0); for (let k = 0; k < cols; k++) for (const [a, b] of [[0.31, 0.555], [0.565, 0.81]]) { const X = x + (k - cols / 2) * w, u = (q) => { const c = [...q]; c[1] += 0.02; c[2] += 0.015; return c; }; g.quad(u(p(X + 0.025, a)), u(p(X + w - 0.025, a)), u(p(X + w - 0.025, b)), u(p(X + 0.025, b)), PANE); }
}
