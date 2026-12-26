// The hill over a tunnel. The terrain mesh is a height field and cannot have a hole
// in it, so near a hill tunnel its triangles are taken out and a finer patch laid in
// that passes over the lining, stands against the end walls and runs out into the
// normal ground.
import * as THREE from 'three';
import { noise2 } from '../../core/rng.js';

const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const HILL = { mountain: { h: 25, flat: 26, run: 74, ramp: 46 }, short: { h: 10.5, flat: 15, run: 40, ramp: 24 } };
const SIDE = 21, LEAD = 20;

export class TunnelLand {
  constructor(track) { this.track = track; this.hills = track.tunnels.filter((t) => HILL[t.style]); }

  // nearest hill tunnel to a point: { t, e: metres inside its nearer portal (negative = before it), lat, i }
  find(x, z) {
    if (!this.hills.length) return null; const T = this.track; let best = null, bd = 1e9;
    for (const t of this.hills) {
      const mid = T.wrap(t.i0 + (t.n >> 1)), reach = (t.to - t.from) / 2 + 150; if ((x - T.px[mid]) ** 2 + (z - T.pz[mid]) ** 2 > reach * reach) continue;
      for (let q = -60; q <= t.n + 60; q += 4) { const i = T.wrap(t.i0 + q), d = (x - T.px[i]) ** 2 + (z - T.pz[i]) ** 2; if (d < bd) { bd = d; best = { t, q, i }; } }
      if (best?.t === t) { const c = best.q; for (let q = c - 3; q <= c + 3; q++) { const i = T.wrap(t.i0 + q), d = (x - T.px[i]) ** 2 + (z - T.pz[i]) ** 2; if (d < bd) { bd = d; best.q = q; best.i = i; } } }
    }
    if (!best || bd > 110 * 110) return null;
    const { t, q, i } = best, dx = x - T.px[i], dz = z - T.pz[i], along = q * T.ds + dx * T.tx[i] + dz * T.tz[i];
    return { t, i, lat: dx * T.nx[i] + dz * T.nz[i], e: Math.min(along, (t.n * T.ds) - along), along };
  }

  // height of the hill above the road at e metres inside, lat metres sideways
  rise(t, e, lat, x, z) {
    const H = HILL[t.style], a = Math.abs(lat), lump = 0.82 + 0.36 * noise2(x / 34, z / 34, 71);
    let h = H.h * lump * sm(-8, H.ramp, e) * (1 - sm(H.flat, H.flat + H.run, a));
    if (e < 0) return h * sm(t.wall + 5, t.wall + 17, a);
    return Math.max(h, this.wallTop(t, a) - 0.35);
  }
  // land held back by the end walls follows their stepped top
  wallTop(t, a) { return t.crown + 2.1 - Math.max(0, a - t.wall - 1.4) * 0.62; }

  add(x, z) { const f = this.find(x, z); return f ? this.rise(f.t, f.e, f.lat, x, z) : 0; }
  inPatch(f, m = 0) { return f && f.e > -LEAD + m && Math.abs(f.lat) < f.t.wall + SIDE - m; }
  // is the camera's ground the road rather than the hill above it?
  under(x, z, y) { const f = this.find(x, z); return !!f && f.e > -1 && Math.abs(f.lat) < f.t.wall + 1 && y < this.track.py[f.i] + f.t.crown + 1; }

  // take out the terrain triangles the patches replace
  cut(geo) {
    if (!this.hills.length) return; const P = geo.attributes.position, I = geo.index.array, keep = [];
    for (let k = 0; k < I.length; k += 3) { const x = (P.getX(I[k]) + P.getX(I[k + 1]) + P.getX(I[k + 2])) / 3, z = (P.getZ(I[k]) + P.getZ(I[k + 1]) + P.getZ(I[k + 2])) / 3; if (this.inPatch(this.find(x, z), 5)) continue; keep.push(I[k], I[k + 1], I[k + 2]); }
    geo.setIndex(keep);
  }

  // base(x, z): ground without the hill; uv(x, z): the terrain's own mapping
  patches(base, uv, tint) {
    const T = this.track, out = [];
    for (const t of this.hills) {
      const W = t.wall + SIDE, cols = []; for (let l = -W; l < W + 0.1; l += W / 15) cols.push(l);
      const rows = []; const lead = Math.round(LEAD / T.ds); for (let q = -lead; q <= t.n + lead; q++) { rows.push([q, q <= 0 || q >= t.n ? -1 : 1]); if (q === 0 || q === t.n) rows.splice(q === 0 ? rows.length : rows.length - 1, 0, [q, 1]); }
      const pos = [], tex = [], col = [], idx = [], n = cols.length;
      rows.forEach(([q, side], r) => cols.forEach((l) => {
        const i = T.wrap(t.i0 + q), x = T.px[i] + T.nx[i] * l, z = T.pz[i] + T.nz[i] * l, e = Math.min(q, t.n - q) * T.ds, edge = Math.abs(l) > W - 0.5 || r === 0 || r === rows.length - 1;
        const y = base(x, z) + this.rise(t, side < 0 ? Math.min(e, 0) - 0.01 : Math.max(e, 0), l, x, z) - (edge ? 0.35 : 0);
        pos.push(x, y, z); tex.push(...uv(x, z)); col.push(...tint(x, z));
      }));
      for (let r = 0; r + 1 < rows.length; r++) { if (rows[r][0] === rows[r + 1][0]) continue; for (let c = 0; c + 1 < n; c++) { const a = r * n + c, b = a + 1, d = a + n, f = d + 1; idx.push(a, d, b, b, d, f); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(tex, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, col.length / (pos.length / 3))); g.setIndex(idx); g.computeVertexNormals();
      // whichever way the rows ran, the ground faces up
      const N = g.attributes.normal; let s = 0; for (let k = 0; k < N.count; k++) s += N.getY(k); if (s < 0) { for (let k = 0; k < idx.length; k += 3) { const v = idx[k]; idx[k] = idx[k + 1]; idx[k + 1] = v; } g.setIndex(idx); g.computeVertexNormals(); }
      out.push(g);
    }
    return out;
  }
}
