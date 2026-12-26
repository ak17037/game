// Circuit geometry: closed centripetal Catmull-Rom spline resampled at a fixed
// spacing, plus everything derived from it (kerbs, run-off, barriers, sectors,
// DRS zones, corner list, racing line and spatial queries).

export const SURF = { ASPHALT: 0, KERB: 1, GRASS: 2, GRAVEL: 3, RUNOFF: 4 };
export const SURF_NAMES = ['asphalt', 'kerb', 'grass', 'gravel', 'runoff'];

const STEP = 2; // metres between samples
export const PIT_WALL_FACE = 4.0; // pit wall face, metres beyond the track edge

function catmull(p0, p1, p2, p3, t, out) {
  // Centripetal parameterisation (alpha = 0.5) avoids cusps and loops.
  const d = (a, b) => Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1], (b[2] - a[2]) * 2) || 1e-4, 0.5);
  const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
  const tt = t1 + (t2 - t1) * t;
  for (let k = 0; k < 3; k++) {
    const a1 = (t1 - tt) / (t1 - t0) * p0[k] + (tt - t0) / (t1 - t0) * p1[k];
    const a2 = (t2 - tt) / (t2 - t1) * p1[k] + (tt - t1) / (t2 - t1) * p2[k];
    const a3 = (t3 - tt) / (t3 - t2) * p2[k] + (tt - t2) / (t3 - t2) * p3[k];
    const b1 = (t2 - tt) / (t2 - t0) * a1 + (tt - t0) / (t2 - t0) * a2;
    const b2 = (t3 - tt) / (t3 - t1) * a2 + (tt - t1) / (t3 - t1) * a3;
    out[k] = (t2 - tt) / (t2 - t1) * b1 + (tt - t1) / (t2 - t1) * b2;
  }
  return out;
}

// Cross-section of a tunnel in metres from the edge of the asphalt: barrier face,
// inner wall behind the walkway, thickness of the lining; taper: approach length.
export const TUNNEL = { face: 2.3, wall: 3.9, shell: 0.9, taper: 46 };
// spring: height where walls end and the ceiling begins; crown: highest point inside
export const TUNNEL_STYLE = {
  mountain:  { spring: 3.4, crown: 7.6, arch: true },
  highway:   { spring: 4.2, crown: 7.0, arch: true },
  short:     { spring: 3.0, crown: 6.6, arch: true },
  underpass: { spring: 5.7, crown: 5.7, arch: false },
};

export class Track {
  constructor(def) {
    this.def = def;
    this.width = def.width;
    this.halfW = def.width / 2;
    this.street = !!def.street;
    this.build();
  }

  build() {
    const P = this.def.points;
    const n = P.length;
    // Dense polyline
    const dense = [];
    const tmp = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
      const steps = Math.max(8, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 1.0));
      for (let k = 0; k < steps; k++) {
        catmull(p0, p1, p2, p3, k / steps, tmp);
        dense.push([tmp[0], tmp[1], tmp[2]]);
      }
    }
    // Cumulative length
    const cum = [0];
    for (let i = 1; i <= dense.length; i++) {
      const a = dense[i - 1], b = dense[i % dense.length];
      cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
    }
    const total = cum[cum.length - 1];
    const N = Math.round(total / STEP);
    this.N = N;
    this.length = total;
    this.ds = total / N;
    const px = this.px = new Float32Array(N), pz = this.pz = new Float32Array(N), py = this.py = new Float32Array(N);
    let j = 0;
    for (let i = 0; i < N; i++) {
      const s = i * this.ds;
      while (cum[j + 1] < s) j++;
      const f = (s - cum[j]) / (cum[j + 1] - cum[j] || 1);
      const a = dense[j], b = dense[(j + 1) % dense.length];
      px[i] = a[0] + (b[0] - a[0]) * f;
      pz[i] = a[1] + (b[1] - a[1]) * f;
      py[i] = a[2] + (b[2] - a[2]) * f;
    }
    // Smooth elevation so crests are rounded
    for (let pass = 0; pass < 6; pass++) {
      const c = py.slice();
      for (let i = 0; i < N; i++) {
        let sum = 0;
        for (let k = -6; k <= 6; k++) sum += c[(i + k + N) % N];
        py[i] = sum / 13;
      }
    }
    // Tangents, left normals, heading
    const tx = this.tx = new Float32Array(N), tz = this.tz = new Float32Array(N);
    const nx = this.nx = new Float32Array(N), nz = this.nz = new Float32Array(N);
    const heading = this.heading = new Float32Array(N);
    const grade = this.grade = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = (i - 1 + N) % N, b = (i + 1) % N;
      let dx = px[b] - px[a], dz = pz[b] - pz[a];
      const l = Math.hypot(dx, dz) || 1;
      dx /= l; dz /= l;
      tx[i] = dx; tz[i] = dz;
      nx[i] = dz; nz[i] = -dx; // left of travel
      heading[i] = Math.atan2(dx, dz);
      grade[i] = (py[b] - py[a]) / (2 * this.ds);
    }
    // Signed curvature (positive = left-hander)
    const curv = this.curv = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = (i - 2 + N) % N, b = (i + 2) % N;
      let dh = heading[b] - heading[a];
      while (dh > Math.PI) dh -= 2 * Math.PI;
      while (dh < -Math.PI) dh += 2 * Math.PI;
      curv[i] = dh / (4 * this.ds);
    }
    smoothArray(curv, 4, 3);
    // Vertical curvature d2y/ds2 (positive = dip/compression, negative = crest).
    // A car following the road at speed u feels u^2 * vcurv of extra vertical
    // acceleration: crests unload the tyres, compressions load them up.
    const vcurv = this.vcurv = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = (i - 3 + N) % N, b = (i + 3) % N;
      vcurv[i] = (py[b] - 2 * py[i] + py[a]) / (9 * this.ds * this.ds);
    }
    smoothArray(vcurv, 4, 3);

    this.buildHash();
    this.buildSides();
    this.buildSectorsAndZones();
    this.buildRacingLine();
    this.buildCorners();
    this.buildPit();
    this.buildTunnels();
  }

  buildHash() {
    this.cell = 40;
    this.hash = new Map();
    for (let i = 0; i < this.N; i++) {
      const k = this.key(Math.floor(this.px[i] / this.cell), Math.floor(this.pz[i] / this.cell));
      let arr = this.hash.get(k);
      if (!arr) this.hash.set(k, (arr = []));
      arr.push(i);
    }
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < this.N; i++) {
      minX = Math.min(minX, this.px[i]); maxX = Math.max(maxX, this.px[i]);
      minZ = Math.min(minZ, this.pz[i]); maxZ = Math.max(maxZ, this.pz[i]);
    }
    this.bounds = { minX, maxX, minZ, maxZ, cx: (minX + maxX) / 2, cz: (minZ + maxZ) / 2, size: Math.max(maxX - minX, maxZ - minZ) };
  }

  key(cx, cz) { return cx * 73856093 ^ cz * 19349663; }

  // Closest centreline sample to a world point, searching hash cells within radius.
  globalNearest(x, z, radius = 1, exclude = null) {
    const cx = Math.floor(x / this.cell), cz = Math.floor(z / this.cell);
    let best = -1, bd = Infinity;
    for (let r = radius; r <= 40; r = r * 2 + 1) {
      for (let i = -r; i <= r; i++) for (let k = -r; k <= r; k++) {
        const arr = this.hash.get(this.key(cx + i, cz + k));
        if (!arr) continue;
        for (const idx of arr) {
          if (exclude && exclude(idx)) continue;
          const d = (this.px[idx] - x) ** 2 + (this.pz[idx] - z) ** 2;
          if (d < bd) { bd = d; best = idx; }
        }
      }
      if (best >= 0) break;
    }
    return { i: best, d: Math.sqrt(bd) };
  }

  buildSides() {
    const N = this.N, hw = this.halfW;
    this.kerbL = new Uint8Array(N); this.kerbR = new Uint8Array(N);
    this.runL = new Uint8Array(N); this.runR = new Uint8Array(N);
    this.barL = new Float32Array(N); this.barR = new Float32Array(N);
    const kerbIdx = [];
    for (let i = 0; i < N; i++) if (Math.abs(this.curv[i]) > 0.0075) kerbIdx.push(i);
    const span = Math.round(22 / this.ds);
    for (const i of kerbIdx) {
      for (let k = -span; k <= span; k++) {
        const j = (i + k + N) % N;
        this.kerbL[j] = 1; this.kerbR[j] = 1;
      }
    }
    // Run-off: gravel on the outside of medium/slow corners, grass elsewhere,
    // tarmac everywhere on street circuits.
    const runSpan = Math.round(70 / this.ds);
    for (let i = 0; i < N; i++) { this.runL[i] = this.street ? SURF.RUNOFF : SURF.GRASS; this.runR[i] = this.runL[i]; }
    if (!this.street) {
      for (let i = 0; i < N; i++) {
        const c = this.curv[i];
        if (Math.abs(c) < 0.011) continue;
        for (let k = -runSpan / 3; k <= runSpan; k++) {
          const j = (i + Math.round(k) + N) % N;
          if (c > 0) this.runR[j] = SURF.GRAVEL; else this.runL[j] = SURF.GRAVEL;
        }
      }
    }
    const base = this.def.barrier;
    for (let i = 0; i < N; i++) {
      let l = hw + base, r = hw + base;
      if (this.runL[i] === SURF.GRAVEL) l += 14;
      if (this.runR[i] === SURF.GRAVEL) r += 14;
      if (this.street && Math.abs(this.curv[i]) > 0.01) { if (this.curv[i] > 0) r += 7; else l += 7; }
      this.barL[i] = l; this.barR[i] = r;
    }
    // Never let a barrier cross into another part of the circuit.
    const near = Math.round(160 / this.ds);
    for (let i = 0; i < N; i++) {
      for (const side of [1, -1]) {
        const arr = side > 0 ? this.barL : this.barR;
        const want = arr[i];
        for (let d = hw + 2; d <= want + hw + 4; d += 3) {
          const x = this.px[i] + this.nx[i] * d * side, z = this.pz[i] + this.nz[i] * d * side;
          const g = this.globalNearest(x, z, 1, (idx) => { let dd = Math.abs(idx - i); dd = Math.min(dd, N - dd); return dd < near; });
          if (g.i >= 0 && g.d < hw + 3) { arr[i] = Math.max(hw + 2, Math.min(want, (d + (hw - g.d)) / 2 + hw * 0.5)); break; }
        }
      }
    }
    smoothArray(this.barL, 3, 2, Math.min);
    smoothArray(this.barR, 3, 2, Math.min);
    // On the inside of a hairpin a wall set further out than the corner radius
    // would loop back on itself. Pull it in until it always runs forwards.
    for (let pass = 0; pass < 40; pass++) {
      let changed = false;
      for (const side of [1, -1]) {
        const arr = side > 0 ? this.barL : this.barR;
        for (let i = 0; i < N; i++) {
          const j = (i + 1) % N, la = arr[i] * side, lb = arr[j] * side;
          const dx = (this.px[j] + this.nx[j] * lb) - (this.px[i] + this.nx[i] * la);
          const dz = (this.pz[j] + this.nz[j] * lb) - (this.pz[i] + this.nz[i] * la);
          if (dx * this.tx[i] + dz * this.tz[i] < 0.4 * this.ds) {
            for (const k of [i, j, (i - 1 + N) % N, (j + 1) % N]) if (arr[k] > hw + 1.6) { arr[k] = Math.max(hw + 1.6, arr[k] - 0.25); changed = true; }
          }
        }
      }
      if (!changed) break;
    }
  }

  buildSectorsAndZones() {
    const L = this.length;
    this.sectors = [0, L / 3, (2 * L) / 3];
    // Long, nearly straight runs become DRS zones.
    const N = this.N, straight = new Uint8Array(N);
    for (let i = 0; i < N; i++) straight[i] = Math.abs(this.curv[i]) < 0.0028 ? 1 : 0;
    let start = 0;
    while (straight[start] && start < N - 1) start++;
    const runs = [];
    let i = start, count = 0;
    for (let k = 0; k <= N; k++) {
      const idx = (start + k) % N;
      if (straight[idx] && k < N) { if (!count) i = idx; count++; }
      else if (count) { runs.push({ from: i, len: count }); count = 0; }
    }
    runs.sort((a, b) => b.len - a.len);
    this.drsZones = [];
    for (const r of runs.slice(0, 2)) {
      const lenM = r.len * this.ds;
      if (lenM < 380) continue;
      const startS = (r.from * this.ds + 70) % L;
      const endS = (r.from * this.ds + lenM - 110) % L;
      this.drsZones.push({ detect: (startS - 130 + L) % L, start: startS, end: endS, length: lenM - 180 });
    }
    this.straights = runs.filter((r) => r.len * this.ds > 160).map((r) => ({ from: r.from * this.ds, len: r.len * this.ds }));
  }

  buildRacingLine() {
    const N = this.N, lim = this.halfW - 1.3;
    const off = new Float32Array(N);
    const x = new Float32Array(N), z = new Float32Array(N);
    const place = () => { for (let i = 0; i < N; i++) { x[i] = this.px[i] + this.nx[i] * off[i]; z[i] = this.pz[i] + this.nz[i] * off[i]; } };
    place();
    for (const k of [24, 12, 6, 3]) {
      for (let it = 0; it < 70; it++) {
        for (let i = 0; i < N; i++) {
          const a = (i - k + N) % N, b = (i + k) % N;
          const mx = (x[a] + x[b]) / 2, mz = (z[a] + z[b]) / 2;
          let o = (mx - this.px[i]) * this.nx[i] + (mz - this.pz[i]) * this.nz[i];
          o = off[i] + (o - off[i]) * 0.6;
          off[i] = Math.max(-lim, Math.min(lim, o));
          x[i] = this.px[i] + this.nx[i] * off[i];
          z[i] = this.pz[i] + this.nz[i] * off[i];
        }
      }
    }
    this.lineOff = off;
    this.lineX = x; this.lineZ = z;
    // Racing line curvature from circumscribed circle of i-3,i,i+3
    const lc = this.lineCurv = new Float32Array(N);
    const lds = this.lineDs = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = (i - 3 + N) % N, b = (i + 3) % N;
      const ax = x[i] - x[a], az = z[i] - z[a], bx = x[b] - x[i], bz = z[b] - z[i];
      const cross = ax * bz - az * bx;
      const la = Math.hypot(ax, az), lb = Math.hypot(bx, bz), lc2 = Math.hypot(x[b] - x[a], z[b] - z[a]);
      lc[i] = -2 * cross / (la * lb * lc2 || 1); // sign matches centreline (left positive)
      const n2 = (i + 1) % N;
      lds[i] = Math.hypot(x[n2] - x[i], z[n2] - z[i]);
    }
    smoothArray(lc, 3, 2);
  }

  buildCorners() {
    const N = this.N, c = this.curv;
    const peaks = [];
    const win = Math.round(30 / this.ds);
    for (let i = 0; i < N; i++) {
      const a = Math.abs(c[i]);
      if (a < 0.009) continue;
      let isMax = true;
      for (let k = -win; k <= win && isMax; k++) if (Math.abs(c[(i + k + N) % N]) > a) isMax = false;
      if (isMax) peaks.push(i);
    }
    const merged = [];
    for (const p of peaks) {
      const last = merged[merged.length - 1];
      if (last && (p - last.i) * this.ds < 70 && Math.sign(c[p]) === Math.sign(c[last.i])) {
        if (Math.abs(c[p]) > Math.abs(c[last.i])) last.i = p;
        continue;
      }
      merged.push({ i: p });
    }
    this.corners = merged.map((m, n) => {
      // walk back to find where the corner starts (entry)
      let e = m.i;
      for (let k = 0; k < 120; k++) { const j = (m.i - k + N) % N; if (Math.abs(c[j]) < 0.003) { e = j; break; } }
      let pre = 0;
      for (let k = 1; k < 300; k++) { const j = (e - k + N) % N; if (Math.abs(c[j]) > 0.004) break; pre++; }
      return { number: n + 1, i: m.i, s: m.i * this.ds, entry: e, entryS: e * this.ds, dir: c[m.i] > 0 ? 'L' : 'R', radius: 1 / Math.abs(c[m.i]), straightBefore: pre * this.ds };
    });
  }

  buildPit() {
    const hw = this.halfW;
    const pit = this.pit = { entry: -170, exit: 230, offset: -(hw + 10), boxStart: 10, boxGap: 9, limit: 80 / 3.6, wallFrom: -100, wallTo: 160, wallLat: -(hw + PIT_WALL_FACE) };
    this.pitWall = new Uint8Array(this.N);
    for (let s = pit.entry - 20; s <= pit.exit + 20; s += this.ds) {
      const i = this.wrap(Math.round(this.wrapS(s) / this.ds));
      this.barR[i] = Math.max(this.barR[i], hw + 16);
      this.runR[i] = SURF.RUNOFF;
      this.kerbR[i] = 0;
      if (s >= pit.wallFrom && s <= pit.wallTo) this.pitWall[i] = 1;
    }
  }

  // Tunnels are part of the circuit: inside one the barrier line is the tunnel's own
  // concrete wall, so the physics that stops a car at any barrier also keeps it in.
  // The wall closes in gradually before each portal.
  buildTunnels() {
    const N = this.N, hw = this.halfW, face = hw + TUNNEL.face, inside = this.tunnel = new Uint8Array(N), sky = this.sky = new Float32Array(N).fill(1);
    this.tunnels = (this.def.tunnels || []).map((d, k) => {
      const i0 = Math.round(d.from / this.ds), n = Math.round((d.to - d.from) / this.ds / 2) * 2, taper = Math.round(TUNNEL.taper / this.ds);
      for (let q = -taper; q <= n + taper; q++) {
        const i = this.wrap(i0 + q), out = q < 0 ? -q : q > n ? q - n : 0, f = smoothstep(0, 1, out / taper);
        this.barL[i] = Math.min(this.barL[i], face + (this.barL[i] - face) * f); this.barR[i] = Math.min(this.barR[i], face + (this.barR[i] - face) * f);
        if (out < 8) this.runL[i] = this.runR[i] = SURF.RUNOFF;
        if (!out) inside[i] = k + 1;
        // how much of the sky lights the road: daylight reaches a few car lengths in
        const deep = Math.min(q, n - q) * this.ds; sky[i] = Math.min(sky[i], deep < 0 ? 1 - 0.45 * Math.exp(deep / 5) : 0.55 * Math.exp(-deep / 13));
      }
      return { ...d, index: k, i0, n, i1: i0 + n, from: i0 * this.ds, to: (i0 + n) * this.ds, face, wall: hw + TUNNEL.wall, half: hw + TUNNEL.wall + TUNNEL.shell, ...TUNNEL_STYLE[d.style] };
    });
  }

  // ---------------------------------------------------------------- queries
  wrap(i) { const N = this.N; return ((i % N) + N) % N; }
  wrapS(s) { const L = this.length; return ((s % L) + L) % L; }

  // Fast local projection onto the centreline starting from a hint index.
  project(x, z, hint, out) {
    const N = this.N;
    let best = hint, bd = Infinity;
    if (hint < 0) {
      best = this.globalNearest(x, z).i;
    } else {
      for (let k = -24; k <= 24; k++) {
        const i = (hint + k + N) % N;
        const d = (this.px[i] - x) ** 2 + (this.pz[i] - z) ** 2;
        if (d < bd) { bd = d; best = i; }
      }
      if (bd > 60 * 60) best = this.globalNearest(x, z).i;
    }
    // refine onto the segment best -> best+1 or best-1 -> best
    const i0 = best;
    let t = ((x - this.px[i0]) * this.tx[i0] + (z - this.pz[i0]) * this.tz[i0]) / this.ds;
    let i = i0;
    if (t < 0) { i = (best - 1 + N) % N; t = 1 + t; }
    t = Math.max(0, Math.min(1, t));
    const j = (i + 1) % N;
    const cx = this.px[i] + (this.px[j] - this.px[i]) * t, cz = this.pz[i] + (this.pz[j] - this.pz[i]) * t;
    const nxv = this.nx[i] + (this.nx[j] - this.nx[i]) * t, nzv = this.nz[i] + (this.nz[j] - this.nz[i]) * t;
    out.i = i; out.t = t;
    out.s = (i + t) * this.ds;
    out.lat = (x - cx) * nxv + (z - cz) * nzv;
    out.y = this.py[i] + (this.py[j] - this.py[i]) * t;
    out.grade = this.grade[i];
    return out;
  }

  pointAt(s, lat = 0, out = {}) {
    const f = this.wrapS(s) / this.ds;
    const i = Math.floor(f) % this.N, j = (i + 1) % this.N, t = f - Math.floor(f);
    const nxv = this.nx[i] + (this.nx[j] - this.nx[i]) * t, nzv = this.nz[i] + (this.nz[j] - this.nz[i]) * t;
    out.x = this.px[i] + (this.px[j] - this.px[i]) * t + nxv * lat;
    out.z = this.pz[i] + (this.pz[j] - this.pz[i]) * t + nzv * lat;
    out.y = this.py[i] + (this.py[j] - this.py[i]) * t;
    let dh = this.heading[j] - this.heading[i];
    if (dh > Math.PI) dh -= 2 * Math.PI; if (dh < -Math.PI) dh += 2 * Math.PI;
    out.heading = this.heading[i] + dh * t;
    out.i = i;
    return out;
  }

  surfaceAt(i, lat) {
    const hw = this.halfW, a = Math.abs(lat);
    if (a <= hw) return SURF.ASPHALT;
    const left = lat > 0;
    const kerb = left ? this.kerbL[i] : this.kerbR[i];
    if (kerb && a <= hw + 1.3) return SURF.KERB;
    if (a <= hw + 1.8) return this.street ? SURF.RUNOFF : SURF.RUNOFF; // painted apron
    return left ? this.runL[i] : this.runR[i];
  }

  barrierAt(i, lat, inPit = false) {
    if (lat > 0) return this.barL[i];
    if (this.pitWall[i] && !inPit) return Math.min(this.barR[i], this.halfW + PIT_WALL_FACE);
    return this.barR[i];
  }

  // Signed lateral offset of the barrier face on one side (+1 left, -1 right).
  // The renderer draws every wall, rail and tyre stack against this same line.
  barrierFace(i, side, inPit = false) {
    return side > 0 ? this.barL[i] : -this.barrierAt(i, -1, inPit);
  }

  // What the car hits at sample i on one side: restitution and friction come
  // from it (concrete, steel armco, or a tyre wall in front of a gravel trap).
  barrierKind(i, side) {
    if (this.tunnel[i] || (side < 0 && this.pitWall[i])) return 'concrete';
    if (this.street) return 'concrete';
    return (side > 0 ? this.runL[i] : this.runR[i]) === SURF.GRAVEL ? 'tyres' : 'armco';
  }

  // How far out the circuit's own structures reach at sample i: the barrier, or the
  // outside of a tunnel and the wing walls at its ends.
  outer(i, side) {
    let d = side > 0 ? this.barL[i] : this.barR[i];
    for (let q = -7; q <= 7; q += 7) { const k = this.tunnel[this.wrap(i + q)]; if (k) d = Math.max(d, this.tunnels[k - 1].half + 0.7); }
    return d;
  }

  // Clear height above the road at a lateral offset inside a tunnel (Infinity outside).
  ceiling(i, lat) {
    const k = this.tunnel[i]; if (!k) return Infinity;
    const t = this.tunnels[k - 1]; if (!t.arch) return t.crown;
    const f = Math.min(1, Math.abs(lat) / t.wall); return t.spring + (t.crown - t.spring) * Math.sqrt(1 - f * f);
  }

  // Vertical curvature of the road at distance s (linear interpolation).
  vcurvAt(s) {
    const f = this.wrapS(s) / this.ds, i = Math.floor(f) % this.N, j = (i + 1) % this.N, t = f - Math.floor(f);
    return this.vcurv[i] + (this.vcurv[j] - this.vcurv[i]) * t;
  }

  // Height of the surface under a tyre relative to the smooth road, in metres:
  // the raised kerb profile (same shape the renderer draws), gentle ripples in
  // the asphalt, uneven grass, and gravel the wheels sink into.
  surfaceHeight(surface, s, lat) {
    const a = Math.abs(lat);
    switch (surface) {
      case SURF.KERB: {
        const f = Math.min(1, Math.max(0, (a - this.halfW) / 1.3));
        return 0.004 + Math.sin(f * Math.PI * 0.9) * 0.05 + 0.005 * Math.sin(s * 3.2);
      }
      case SURF.ASPHALT:
        // racing asphalt: long, gentle undulations of a millimetre or two
        return 0.0007 * Math.sin(s * 0.83 + lat * 0.61) + 0.0002 * Math.sin(s * 2.1 + 1.3) + 0.0014 * Math.sin(s * 0.21 - lat * 0.5);
      // long, shallow waves: short sharp ones made the wheels hop off the
      // ground, so grip and speed came and went in jolts
      case SURF.GRASS:
        return -0.008 + 0.003 * Math.sin(s * 0.52 + lat * 0.9) + 0.0015 * Math.sin(s * 1.13 - lat * 0.6);
      case SURF.GRAVEL:
        return -0.03 + 0.004 * Math.sin(s * 0.71 + lat * 1.3) + 0.0025 * Math.sin(s * 1.6 - lat * 0.9);
      default:
        return 0;
    }
  }

  // Terrain height for world rendering: matches the circuit near the track and
  // rolls into gentle hills further away.
  terrainHeight(x, z) {
    const g = this.globalNearest(x, z, 2);
    const base = g.i >= 0 ? this.py[g.i] : 0;
    const d = g.i >= 0 ? g.d : 500;
    const far = smoothstep(this.halfW + 30, this.halfW + 180, d);
    // the world seed shifts the hills beyond the circuit; the road itself never moves
    const a = this.hillPhase || 0, hills = (Math.sin(x * 0.0061 + a) * Math.cos(z * 0.0047 + a * 1.7) * 18 + Math.sin(x * 0.017 + z * 0.011 + a * 2.3) * 5 + Math.sin(z * 0.0023 + 1 + a) * 10) * (this.def.hills ?? 1);
    const near = d < this.halfW + 2 ? -0.06 : -0.12;
    return base + near + far * hills;
  }
}

export function smoothstep(a, b, x) { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

function smoothArray(arr, radius, passes, reducer = null) {
  const N = arr.length;
  for (let p = 0; p < passes; p++) {
    const c = arr.slice();
    for (let i = 0; i < N; i++) {
      if (reducer) {
        let m = c[i];
        for (let k = -radius; k <= radius; k++) m = reducer(m, c[(i + k + N) % N]);
        arr[i] = m;
      } else {
        let s = 0;
        for (let k = -radius; k <= radius; k++) s += c[(i + k + N) % N];
        arr[i] = s / (2 * radius + 1);
      }
    }
  }
}
