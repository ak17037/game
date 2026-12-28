// Parked cars: four original designs, each a skin stretched over cross sections, so
// bonnets curve, shoulders round over and the wheels sit in real arches.
//
// Axes: +x is the nose, y = 0 the road. The outer sizes are what the town plan and the
// collisions use; changing a shape inside them changes neither.
import { Geo } from './builder.js';
import { C, cell } from './atlasMap.js';

// well inside their cells: skins this fine must not pick up the neighbours along their seams
const within = ([a, b, c, d], k) => [a + (c - a) * k, b + (d - b) * k, c - (c - a) * k, d - (d - b) * k];
const W1 = within(cell(C.white), 0.3), PAINT = [1, 1, 1];
const GLOSS = -1, PANE = -2, TINT = 0x10161b; // in the slot of the window seed: polished paint, and window glass (materials.js)
const lerp = (a, b, t) => a + (b - a) * t;
// value at x of a line through [x, value] points, x rising
function along(line, x) { let k = 1; while (k < line.length - 1 && line[k][0] < x) k++; const a = line[k - 1], b = line[k], t = Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); return lerp(a[1], b[1], t); }

// rows of points -> smooth skin. rows run tail to nose, the points of a row from the +z side
// over the top to the -z side; look(row, point) -> [colour, tint, cell, gloss] or null
function skin(g, rows, look) {
  const n = rows.length, m = rows[0].length, N = rows.map((r, i) => r.map((_, j) => {
    const a = rows[Math.max(0, i - 1)][j], b = rows[Math.min(n - 1, i + 1)][j], c = r[Math.max(0, j - 1)], d = r[Math.min(m - 1, j + 1)], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]];
    const q = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...q); return l > 1e-6 ? q.map((e) => e / l) : [0, 1, 0];
  }));
  for (let i = 0; i + 1 < n; i++) for (let j = 0; j + 1 < m; j++) {
    const s = look(i, j); if (!s) continue; g.paint(s[0], s[1]); g.seed = s[3];
    const k = (p) => 0.62 + 0.38 * Math.min(1, p[1] / 0.75); // darker towards the road
    g.quad(rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1], s[2], [N[i][j], N[i + 1][j], N[i + 1][j + 1], N[i][j + 1]], [k(rows[i][j]), k(rows[i + 1][j]), k(rows[i + 1][j + 1]), k(rows[i][j + 1])]);
  }
  g.seed = 0;
}
const mirrored = (half) => [...half, ...half.slice(0, -1).reverse().map((p) => [p[0], p[1], -p[2]])];

// o: l, w, h; deck: height of bonnet, belt line and boot along x; glass: [tail, roof back, roof front, screen foot];
// sill, wheel (radius), belt, top (half widths of the glasshouse), panel (a van's closed sides), rugged (dark cladding), rails
function car(o, lod) {
  const g = new Geo(), { l, w, h, glass, sill = 0.2, wheel = 0.32, panel = false, rugged = false, rails = false } = o, H = l / 2, hw = w / 2, n0 = o.deck.length - 1, axle = l * 0.31, R = wheel + 0.055;
  // both ends round over: narrower, and lower at the very tip
  const plan = [[-H, hw * 0.8], [-H + 0.07, hw * 0.92], [-H + 0.4, hw], [H - 0.6, hw], [H - 0.28, hw * 0.95], [H - 0.08, hw * 0.86], [H, hw * 0.72]];
  const deck = [[-H, o.deck[0][1] - 0.04], [-H + 0.07, o.deck[0][1] + 0.02], ...o.deck.slice(1, n0), [H - 0.08, o.deck[n0][1]], [H, o.deck[n0][1] - 0.07]];
  const bottom = (x) => { const e = Math.min(H - Math.abs(x), 0.25), base = sill + (0.25 - e) * 0.35; for (const a of [axle, -axle]) { const d = Math.abs(x - a); if (!lod && d < R) return Math.max(base, wheel + Math.sqrt(Math.max(0, R * R - d * d))); } return base; };
  const section = (x) => { const W = along(plan, x), y = along(deck, x), b = bottom(x), mid = Math.max(b + 0.03, lerp(sill, y, 0.66)), sh = Math.max(mid + 0.02, y - 0.06);
    return mirrored(lod ? [[x, b, W * 0.96], [x, mid, W], [x, y - 0.01, W * 0.9], [x, y + 0.025, 0]] : [[x, b, W * 0.955], [x, lerp(b, mid, 0.45), W * 0.985], [x, mid, W], [x, sh, W * 0.975], [x, y, W * 0.89], [x, y + 0.022, W * 0.5], [x, y + 0.03, 0]]); };
  const xs = [...plan, ...deck].map((d) => d[0]);
  if (!lod) for (const a of [axle, -axle]) xs.push(a - R - 0.012, a - R, a - R * 0.88, a - R * 0.55, a, a + R * 0.55, a + R * 0.88, a + R, a + R + 0.012);
  const X = [...new Set(xs.map((x) => Math.round(x * 1000) / 1000))].sort((a, b) => a - b).filter((x, i, l2) => !i || x - l2[i - 1] > 0.008), rows = X.map(section), m = rows[0].length;
  const body = [PAINT, 1, W1, GLOSS], trim = [0x1c1e20, 0, W1, 0], dark = [TINT, 0, W1, PANE];
  skin(g, rows, (i, j) => (!lod && rugged && (j === 0 || j === m - 2) ? trim : body));
  // tail and nose close the skin
  for (const [r, s] of [[rows[0], -1], [rows[rows.length - 1], 1]]) { g.paint(PAINT, 1).shade(0.8, 1); g.seed = GLOSS; for (let j = 1; j + 1 < m; j++) s > 0 ? g.tri(r[0], r[j + 1], r[j], W1) : g.tri(r[0], r[j], r[j + 1], W1); g.seed = 0; g.shade(); }

  // the side of the body at a place, a little outside the skin
  const side = (x, y, s, out = 0.008) => { const r = section(x), n = (m - 1) / 2; let k = 1; while (k < n && r[k][1] < y) k++; const a = r[k - 1], b = r[k], t = Math.max(0, Math.min(1, (y - a[1]) / Math.max(1e-4, b[1] - a[1]))); return [x, y, s * (lerp(a[2], b[2], t) + out)]; };
  const patch = (x0, x1, y0, y1, out, cuts = 1) => { if (cuts > 1) { for (let k = 0; k < cuts; k++) patch(x0, x1, lerp(y0, y1, k / cuts), lerp(y0, y1, (k + 1) / cuts), out); return; } for (const s of [1, -1]) { const a = side(x0, y0, s, out), b = side(x1, y0, s, out), c = side(x1, y1, s, out), d = side(x0, y1, s, out); s > 0 ? g.quad(a, b, c, d, W1) : g.quad(b, a, d, c, W1); } };
  // a plate on the nose (s = 1) or the tail (s = -1)
  const plate = (s, z0, z1, y0, y1, out = 0.012, r = W1) => { const x = s * (H + out); s > 0 ? g.quad([x, y0, z1], [x, y0, z0], [x, y1, z0], [x, y1, z1], r) : g.quad([x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0], r); };

  // ---- glasshouse: a second skin of glass, with roof and pillars in the body's colour
  const [gt, gr, gf, gs] = glass, yb = (x) => along(deck, x) - 0.01, top = h - 0.035, bw = hw * (panel ? 0.93 : 0.86), tw = hw * (panel ? 0.84 : 0.665);
  const ring = (x, t, bulge = 0) => { const b = yb(x), y = lerp(b, top, t) + bulge, W = lerp(bw, tw, t); return mirrored([[x, b, lerp(W, bw, 1)], [x, Math.max(b, lerp(b, y - 0.05, 0.98)), W + 0.02 * t], [x, y - 0.004 * t, W * 0.72], [x, y + 0.03 * t, 0]]); };
  const G = [ring(gt, 0), ring(gr, 0.96), ...(lod ? [] : [ring((gr + gf) / 2, 1)]), ring(gf, 0.97), ring(gs, 0)], last = G.length - 2;
  skin(g, G, (i, j) => { const flank = j === 0 || j === 5; if (panel && i !== last) return body; if (i === 0 || i === last) return dark; return flank ? dark : body; });
  if (lod) {
    const disc = (x, s, z, q, n) => { for (let k = 1; k < n - 1; k++) { const P = (i) => { const a = (i + 0.5) / n * 6.2832; return [x + Math.cos(a) * q, wheel + Math.sin(a) * q, z]; }; s > 0 ? g.tri(P(0), P(k), P(k + 1), W1) : g.tri(P(0), P(k + 1), P(k), W1); } };
    for (const x of [axle, -axle]) for (const s of [1, -1]) { g.paint(0x141517, 0); disc(x, s, s * (hw + 0.006), wheel + 0.02, 8); g.paint(0x8f959a, 0); disc(x, s, s * (hw + 0.02), wheel * 0.6, 6); }
  } else {
    // ---- pillars: strips lying on the glass
    g.paint(PAINT, 1); g.seed = GLOSS;
    const strip = (a, b, wa, wb, s) => { const out = 0.012, p = (q, d) => [q[0] + d, q[1], s * (Math.abs(q[2]) + out)]; const A = p(a, -wa), B = p(a, wa), D = p(b, -wb), E = p(b, wb); s > 0 ? g.quad(A, B, E, D, W1) : g.quad(B, A, D, E, W1); };
    const at = (k, j) => G[k][j];
    if (!panel) for (const s of [1, -1]) {
      strip(at(4, 0), at(3, 1), 0.05, 0.035, s); strip(at(0, 0), at(1, 1), 0.10, 0.07, s); // screen and tail
      const xb = lerp(gr, gf, 0.42), f = (x, t) => { const b = yb(x), y = lerp(b, top - 0.05, t); return [x, y, lerp(bw, tw + 0.02, t)]; }; g.paint(0x101214, 0); g.seed = 0; strip(f(xb, 0), f(xb, 0.97), 0.045, 0.035, s); if (o.six) strip(f(gr + 0.16, 0), f(gr + 0.1, 0.96), 0.05, 0.05, s);
      g.paint(PAINT, 1); g.seed = GLOSS;
    }
    g.seed = 0;
    if (panel) for (const s of [1, -1]) { // a van's door windows and the lines of its load bay
      const f = (x, y) => [x, y, s * (lerp(bw, tw + 0.02, Math.max(0, (y - yb(x)) / (top - yb(x)))) + 0.014)], q = (a, b, c, d, r) => (s > 0 ? g.quad(a, b, c, d, r) : g.quad(b, a, d, c, r));
      g.paint(TINT, 0); g.seed = PANE; q(f(gf - 0.72, 1.16), f(gs - 0.24, 1.16), f(gf + 0.04, 1.86), f(gf - 0.72, 1.86), W1); g.seed = 0; g.paint(0x1c1e20, 0);
      q(f(-0.62, 1.52), f(gf - 0.86, 1.52), f(gf - 0.86, 1.56), f(-0.62, 1.56), W1); for (const x of [gf - 0.84, -0.62]) q(f(x - 0.012, 1.05), f(x + 0.012, 1.05), f(x + 0.012, 2.05), f(x - 0.012, 2.05), W1);
    }
    // ---- wheels: tyre, rim and spokes, set into the arches over a dark underside
    g.paint(0x0b0c0d, 0); g.box(0, sill, 0, l - 0.5, 0.52, w - 0.5, W1, { top: null });
    const n = 12; for (const x of [axle, -axle]) for (const s of [1, -1]) {
      const z = s * (hw - 0.035), zi = z - s * 0.2, r = wheel, P = (a, q, zz) => [x + Math.cos(a) * q, r + Math.sin(a) * q, zz], face = (a, b, c, d) => (s > 0 ? g.quad(a, b, c, d, W1) : g.quad(b, a, d, c, W1));
      for (let k = 0; k < n; k++) { const a = k / n * 6.2832, b = (k + 1) / n * 6.2832; g.paint(0x17181a, 0); face(P(a, r, zi), P(a, r, z), P(b, r, z), P(b, r, zi)); face(P(a, r * 0.68, z), P(a, r, z), P(b, r, z), P(b, r * 0.68, z)); g.paint(0x2a2d30, 0); s > 0 ? g.tri(P(a, r * 0.68, z - 0.03), P(b, r * 0.68, z - 0.03), [x, r, z - 0.05], W1) : g.tri(P(b, r * 0.68, z + 0.03), P(a, r * 0.68, z + 0.03), [x, r, z + 0.05], W1); }
      g.paint(0xb4b9bd, 0); const q = s * -0.008; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.2832 + 0.3; face(P(a - 0.7, r * 0.13, z + q), P(a - 0.17, r * 0.68, z + q), P(a + 0.17, r * 0.68, z + q), P(a + 0.7, r * 0.13, z + q)); }
      if (rugged) { g.paint(0x1c1e20, 0); for (let k = 0; k < 8; k++) { const a = k / 8 * 3.1416, b = (k + 1) / 8 * 3.1416, e = (t, q2) => { const X0 = x + Math.cos(t) * q2, Y = wheel + Math.sin(t) * q2; return side(X0, Math.max(Y, bottom(X0)), s, 0.016); }; face(e(a, R), e(a, R + 0.07), e(b, R + 0.07), e(b, R)); } }
    }
    // ---- doors, handles, mirrors
    const door = panel ? [gf - 0.84, gs - 0.05] : [lerp(gr, gf, 0.42), gs - 0.12], belt = yb(door[0]) - 0.03; g.paint(0x101214, 0);
    for (const x of panel ? [door[0]] : [door[0], door[1], Math.max(gr + 0.02, -axle + R + 0.06)]) patch(x - 0.009, x + 0.009, Math.max(sill + 0.1, bottom(x) + 0.06), belt, 0.012, 5);
    patch(-axle + R + 0.05, axle - R - 0.05, sill + 0.005, sill + 0.085, 0.012); // sill
    g.paint(panel || rugged ? 0x1c1e20 : 0xc3c7ca, 0); const hy = along(deck, 0) - 0.15; for (const x of panel ? [door[0] + 0.14] : [door[0] + 0.12, door[0] - 0.95 > -axle ? door[0] - 0.95 : -axle + R + 0.16]) patch(x, x + 0.17, hy, hy + 0.035, 0.022);
    for (const s of [1, -1]) { const x = gs - (panel ? 0.34 : 0.42), y = yb(x) + 0.03, z = s * (bw + 0.13), t = panel ? 0.26 : 0.13; g.paint(panel ? 0x1c1e20 : PAINT, panel ? 0 : 1); g.box(x, y, z, 0.1, t, 0.19, W1, { bottom: true }); g.paint(0x39444c, 0); g.wall(x - 0.052, z - 0.08, x - 0.052, z + 0.08, y + 0.02, y + t - 0.02, W1); }
    if (rails) for (const s of [1, -1]) { g.paint(0x2b2e31, 0); g.box((gr + gf) / 2, h - 0.045, s * (tw * 0.86), gf - gr - 0.1, 0.04, 0.04, W1); }
  }
  // ---- faces: lamps, grille, bumper, plates
  const nose = along(deck, H), tail = along(deck, -H), nw = along(plan, H), tl = along(plan, -H), hi = nose - 0.05, lo = hi - 0.14, th = tail - (panel ? 0.12 : 0.07), tb = th - (panel ? 0.42 : 0.17), tallTail = panel || rugged;
  g.paint(0x111315, 0); plate(1, -nw * 0.48, nw * 0.48, lo - 0.02, hi - 0.01); plate(1, -nw * 0.8, nw * 0.8, sill + 0.13, sill + 0.24);
  g.paint(0x1c1e20, 0); plate(-1, -tl * 0.86, tl * 0.86, sill + 0.09, sill + 0.24);
  for (const s of [1, -1]) {
    const zz = (a, b) => (s > 0 ? [a, b] : [-b, -a]); g.paint(lod ? 0xc9cdce : 0x15181a, 0); plate(1, ...zz(nw * 0.5, nw * 1.0), lo, hi, 0.014); g.paint(0xa81414, 0); plate(-1, ...zz(tl * (tallTail ? 0.8 : 0.56), tl * 0.99), tb, th, 0.014);
  }
  g.paint(0xe9e9e4, 0); plate(1, -0.25, 0.25, lo - 0.13, lo - 0.03, 0.02); plate(-1, -0.25, 0.25, tb - 0.04, tb + 0.07, 0.02);
  if (!lod) {
    const wrap = (a, b, y0, y1, out) => { patch(a, b, y0, y1, out); }; g.paint(0x15181a, 0); wrap(H - 0.08, H, lo, hi, 0.014); wrap(H - 0.27, H - 0.08, lo + 0.05, hi + 0.035, 0.014); g.paint(0xe9ecec, 0); wrap(H - 0.08, H - 0.01, hi - 0.04, hi - 0.018, 0.02); wrap(H - 0.23, H - 0.08, hi - 0.005, hi + 0.018, 0.02);
    g.paint(0xa81414, 0); wrap(-H, -H + 0.07, tb, th, 0.014); wrap(-H + 0.07, -H + 0.24, tb + 0.03, th, 0.014);
    for (const s of [1, -1]) { const c = s * nw * 0.78; g.paint(0x8b9398, 0); plate(1, c - 0.08, c + 0.08, lo + 0.02, hi - 0.045, 0.018); g.paint(0xffffff, 0); plate(1, c - 0.045, c + 0.045, lo + 0.035, hi - 0.058, 0.022); { const [a, b] = s > 0 ? [nw * 0.54, nw * 0.99] : [-nw * 0.99, -nw * 0.54]; g.paint(0xe9ecec, 0); plate(1, a, b, hi - 0.036, hi - 0.016, 0.02); } g.paint(0xe5dfd2, 0); const t = s * tl * 0.9; plate(-1, t - 0.05, t + 0.05, tb + 0.03, tb + 0.065, 0.02); }
    g.paint(0x9ba1a5, 0); for (const k of [0.3, 0.62]) { const y = lerp(lo - 0.02, hi - 0.01, k); plate(1, -nw * 0.46, nw * 0.46, y, y + 0.012, 0.018); }
    if (panel) { g.paint(0x1c1e20, 0); plate(-1, -0.01, 0.01, sill + 0.3, tail - 0.05, 0.013); g.paint(TINT, 0); for (const s of [1, -1]) { const y0 = 1.3, y1 = 1.85, X = (y) => gt + (gr - gt) * (y - yb(gt)) / (top - yb(gt)) - 0.02; g.quad([X(y0), y0, s * 0.42 - 0.3], [X(y0), y0, s * 0.42 + 0.3], [X(y1), y1, s * 0.42 + 0.3], [X(y1), y1, s * 0.42 - 0.3], W1); } }
    else if (!rugged) { g.paint(0x8c9195, 0); plate(-1, tl * 0.5, tl * 0.62, sill + 0.05, sill + 0.09, 0.02); }
  }
  g.paint(0x0c0c0d, 0); g.flat(-H + 0.15, -hw + 0.07, H - 0.15, hw - 0.07, 0.16, W1); // contact shadow on the road
  return g.build();
}

const MODELS = {
  hatch: { l: 4, w: 1.8, h: 1.5, deck: [[-2, 0.86], [-1.85, 0.95], [0.95, 0.9], [1.6, 0.8], [2, 0.66]], glass: [-1.93, -1.5, 0.12, 0.98] },
  sedan: { l: 4.6, w: 1.8, h: 1.45, six: true, deck: [[-2.3, 0.86], [-2.15, 0.94], [1.1, 0.88], [1.9, 0.78], [2.3, 0.64]], glass: [-1.72, -0.92, 0.18, 1.12] },
  suv: { l: 4.7, w: 1.95, h: 1.75, wheel: 0.37, sill: 0.28, rugged: true, rails: true, six: true, deck: [[-2.35, 1.0], [-2.2, 1.08], [1.2, 1.05], [2.0, 0.98], [2.35, 0.84]], glass: [-2.27, -1.92, 0.35, 1.22] },
  van: { l: 5.4, w: 2, h: 2.3, wheel: 0.34, sill: 0.26, panel: true, deck: [[-2.7, 1.02], [-2.6, 1.05], [1.95, 1.08], [2.4, 0.98], [2.7, 0.78]], glass: [-2.67, -2.62, 1.12, 2.0] },
};
export const vehicles = () => Object.entries(MODELS).map(([id, o]) => ({ id, kind: 'car', tags: ['car'], w: o.l, d: o.w, h: o.h, lods: [car(o, 0), car(o, 1)], car: true }));
