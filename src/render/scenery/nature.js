// Loose things on the ground: rocks and pebbles, fallen leaves, twigs and logs,
// ground cover, and the reeds that grow around ponds and streams.
import * as THREE from 'three';
import { Geo } from './builder.js';
import { C, cell, L, leaf } from './atlasMap.js';
import { treeKit, highGrass } from './vegetation.js';
import { Rng } from '../../core/rng.js';

const lods = (fn, n = 2) => Array.from({ length: n }, (_, k) => k).map((lod) => { const g = new Geo(); fn(g, lod); return g.build(); });
const ROCK = cell(C.stucco), WOOD = cell(C.planks), GREEN = [1, 1, 1];

// A broken stone: a ball cut by random planes, with flat facets, darker towards
// the ground where it is damp and shaded.
function stone(g, R, cx, cy, cz, rx, ry, rz, detail, base) {
  const ico = new THREE.IcosahedronGeometry(1, detail), P = ico.getAttribute('position'), cuts = [];
  for (let k = 0; k < 9; k++) { const y = R.range(-0.5, 1), a = R.next() * 6.283, q = Math.sqrt(Math.max(0, 1 - y * y)); cuts.push([Math.cos(a) * q, y, Math.sin(a) * q, R.range(0.62, 0.92)]); }
  const yaw = R.next() * 6.283, c = Math.cos(yaw), s = Math.sin(yaw);
  const at = (i) => {
    let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    for (const [a, b, d, m] of cuts) { const over = x * a + y * b + z * d - m; if (over > 0) { x -= a * over; y -= b * over; z -= d * over; } }
    return [cx + (x * c + z * s) * rx, cy + y * ry, cz + (-x * s + z * c) * rz];
  };
  for (let t = 0; t < P.count; t += 3) {
    const p = [at(t), at(t + 1), at(t + 2)], u = [p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]], v = [p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n); if (l < 1e-9) continue;
    const m = [n[0] / l, n[1] / l, n[2] / l], tone = 0.82 + R.next() * 0.3;
    const id = p.map((q) => { const h = (q[1] - cy) / ry, moss = Math.max(0, m[1] - 0.72) * 0.5; g.color = [base[0] * tone * (1 - moss * 0.5), base[1] * tone, base[2] * tone * (1 - moss)]; // half facet, half rounded: worn edges
      const w = [(q[0] - cx) / (rx * rx), (q[1] - cy) / (ry * ry), (q[2] - cz) / (rz * rz)], wl = Math.hypot(...w) || 1, o = [m[0] * 0.5 + w[0] / wl * 0.5, m[1] * 0.5 + w[1] / wl * 0.5, m[2] * 0.5 + w[2] / wl * 0.5], ol = Math.hypot(...o) || 1;
      return g.vert(q, [o[0] / ol, o[1] / ol, o[2] / ol], ROCK[0] + (ROCK[2] - ROCK[0]) * (0.5 + (q[0] - cx + (q[2] - cz) * 0.6) / rx * 0.24), ROCK[1] + (ROCK[3] - ROCK[1]) * (0.5 + (q[1] - cy + (q[2] - cz) * 0.4) / ry * 0.24), 0.52 + 0.48 * Math.min(1, Math.max(0, h + 0.75))); });
    g.i.push(...id);
  }
  ico.dispose();
}

export function naturePrototypes(theme) {
  const grey = theme === 'coast' ? [0.40, 0.34, 0.26] : theme === 'forest' ? [0.23, 0.235, 0.22] : [0.28, 0.275, 0.265];
  const P = (id, kind, w, h, tags, fn, extra = {}) => ({ id, kind, tags, w, d: w, h, lods: lods(fn, kind === 'rock' ? 3 : 2), ...extra }); // stones get a third, bare silhouette for the distance
  const boulder = (seed, w, h) => (g, lod) => { g.tint = 1; const R = new Rng(seed); stone(g, R, 0, h * 0.34, 0, w * 0.5, h * 0.66, w * 0.42, lod === 2 ? 0 : lod ? 1 : 3, grey); if (!lod) stone(g, R, w * 0.42, h * 0.10, w * 0.22, w * 0.2, h * 0.22, w * 0.17, 1, grey); };
  const list = [
    P('boulderA', 'rock', 2.6, 1.7, ['boulder'], boulder(3, 2.6, 1.7)), P('boulderB', 'rock', 3.4, 1.5, ['boulder'], boulder(11, 3.4, 1.5)), P('boulderC', 'rock', 1.9, 2.1, ['boulder'], boulder(23, 1.9, 2.1)),
    P('rockA', 'rock', 1.0, 0.6, ['rock'], (g, lod) => { g.tint = 1; const R = new Rng(5); stone(g, R, 0, 0.16, 0, 0.5, 0.34, 0.4, lod ? 0 : 1, grey); }),
    P('rockB', 'rock', 1.5, 0.5, ['rock'], (g, lod) => { g.tint = 1; const R = new Rng(9); for (let k = 0; k < (lod ? 2 : 4); k++) stone(g, R, R.range(-0.6, 0.6), 0.08, R.range(-0.5, 0.5), R.range(0.16, 0.34), R.range(0.14, 0.26), R.range(0.14, 0.3), lod ? 0 : 1, grey); }),
    // a palmful of pebbles on 1.4 m of ground
    P('pebbles', 'litter', 1.4, 0.08, ['pebble'], (g, lod) => { g.tint = 1; const R = new Rng(17); for (let k = 0; k < (lod ? 5 : 15); k++) { const a = R.next() * 6.283, d = Math.sqrt(R.next()) * 0.68, r = R.range(0.018, 0.062) * (lod ? 1.5 : 1); stone(g, R, Math.cos(a) * d, r * 0.25, Math.sin(a) * d, r, r * 0.7, r * 0.85, 0, [grey[0] * R.range(0.8, 1.5), grey[1] * R.range(0.8, 1.45), grey[2] * R.range(0.8, 1.4)]); } }),
    P('twigs', 'litter', 1.5, 0.07, ['twig'], (g, lod) => { const R = new Rng(29); g.paint(0x5a4634, 0); for (let k = 0; k < (lod ? 3 : 8); k++) { const a = R.next() * 6.283, l = R.range(0.18, 0.62), x = R.range(-0.5, 0.5), z = R.range(-0.5, 0.5), w = R.range(0.006, 0.016), dx = Math.cos(a) * l / 2, dz = Math.sin(a) * l / 2, y = R.range(0.012, 0.05), nx = -Math.sin(a) * w, nz = Math.cos(a) * w; g.quad([x - dx - nx, 0.004, z - dz - nz], [x + dx - nx, 0.004, z + dz - nz], [x + dx, y, z + dz], [x - dx, y, z - dz], WOOD); g.quad([x + dx + nx, 0.004, z + dz + nz], [x - dx + nx, 0.004, z - dz + nz], [x - dx, y, z - dz], [x + dx, y, z + dz], WOOD); } }),
    P('log', 'rock', 3.2, 0.5, ['log'], (g, lod) => { const n = lod ? 5 : 8, r = 0.2; g.paint(0x6d5740, 0); for (let k = 0; k < n; k++) { const a = k / n * 6.283, b = (k + 1) / n * 6.283, p = (t, x, q) => [x, r * 0.8 + Math.sin(t) * q, Math.cos(t) * q]; const na = [0, Math.sin(a), Math.cos(a)], nb = [0, Math.sin(b), Math.cos(b)]; g.quad(p(a, -1.55, r), p(b, -1.55, r), p(b, 1.5, r * 0.8), p(a, 1.5, r * 0.8), WOOD, [na, nb, nb, na], [0.6 + 0.4 * na[1], 0.6 + 0.4 * nb[1], 0.6 + 0.4 * nb[1], 0.6 + 0.4 * na[1]]); g.paint(0xc2a277, 0); g.tri(p(b, -1.55, r), p(a, -1.55, r), [-1.55, r * 0.8, 0], WOOD); g.tri(p(a, 1.5, r * 0.8), p(b, 1.5, r * 0.8), [1.5, r * 0.8, 0], WOOD); g.paint(0x6d5740, 0); } }),
    P('stump', 'rock', 0.8, 0.5, ['log'], (g, lod) => { g.paint(0x6a543e, 0).shade(0.6, 1); g.tube(0, -0.15, 0, 0.36, 0.25, 0.6, lod ? 6 : 10, WOOD); g.paint(0xc9aa80, 0).shade(); const n = lod ? 6 : 10; for (let k = 0; k < n; k++) { const a = -k / n * 6.283, b = -(k + 1) / n * 6.283; g.tri([Math.sin(a) * 0.25, 0.45, Math.cos(a) * 0.25], [0, 0.45, 0], [Math.sin(b) * 0.25, 0.45, Math.cos(b) * 0.25], WOOD); } }),
  ];
  // ---- cut-out plants, drawn with the foliage material
  const flat = (cellId, n, spread, size, y0) => (g, lod) => { const R = new Rng(41 + n), r = leaf(cellId); g.paint(GREEN, 1); for (let k = 0; k < (lod ? Math.ceil(n / 2) : n); k++) { const a = R.next() * 6.283, d = Math.sqrt(R.next()) * spread, x = Math.cos(a) * d, z = Math.sin(a) * d, s = size * R.range(0.7, 1.2) * (lod ? 1.3 : 1) / 2, t = R.next() * 6.283, c = Math.cos(t) * s, q = Math.sin(t) * s, up = [0, 1, 0], y = y0 + k * 0.004, w = R.range(0, 0.03); g.quad([x - c + q, y, z - q - c], [x - c - q, y + w, z - q + c], [x + c - q, y + w * 0.5, z + q + c], [x + c + q, y, z + q - c], r, [up, up, up, up], [0.9, 1, 1, 0.9], [0, 0, 0, 0]); } };
  const upright = (cellId, w, h, n, sway) => (g, lod) => { const r = leaf(cellId), N = [0, 1, 0]; g.paint(GREEN, 1); for (let k = 0; k < (lod ? 2 : n); k++) { const a = (k / n) * Math.PI + 0.3, x = Math.cos(a) * w / 2, z = Math.sin(a) * w / 2, o = (k % 2 ? 0.12 : -0.08); g.quad([-x + o, -0.05, -z], [x + o, -0.05, z], [x + o, h, z], [-x + o, h, -z], r, [N, N, N, N], [0.5, 0.5, 1.05, 1.05], [0, 0, sway, sway]); } };
  list.push(
    P('leafLitter', 'litter', 1.9, 0.05, ['leaflitter'], flat(L.leafA, 9, 0.75, 0.52, 0.012), { leafy: true }),
    P('groundCover', 'litter', 1.7, 0.09, ['cover'], flat(L.leafB, 6, 0.55, 0.62, 0.03), { leafy: true }),
    P('reeds', 'bush', 1.4, 1.7, ['reed'], treeKit.plants ? (g, lod) => highGrass(g, 1.4, 1.35, 6, lod) : upright(L.grass, 1.4, 1.7, 5, 0.16), { leafy: true }),
    P('tallGrass', 'bush', 1.8, 1.05, ['meadow'], treeKit.plants ? (g, lod) => highGrass(g, 2.2, 0.75, 7, lod) : upright(L.grass, 1.8, 1.05, 4, 0.12), { leafy: true }),
  );
  return list;
}
