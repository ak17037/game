// What the placement code needs to know about the land: exact height of the
// drawn terrain mesh, distance to the circuit, and which ground is taken.

// Height of the rendered terrain. The mesh is a coarse grid, so sampling its
// triangles (not the height function) is what keeps objects from floating.
export class GroundGrid {
  constructor({ size, seg, cx, cz, heights }) { Object.assign(this, { size, seg, cx, cz, h: heights, step: size / seg, x0: cx - size / 2, z0: cz - size / 2 }); }
  height(x, z) {
    const n = this.seg, gx = (x - this.x0) / this.step, gz = (z - this.z0) / this.step;
    const ix = gx < 0 ? 0 : gx >= n ? n - 1 : Math.floor(gx), iz = gz < 0 ? 0 : gz >= n ? n - 1 : Math.floor(gz);
    const fx = Math.min(1, Math.max(0, gx - ix)), fz = Math.min(1, Math.max(0, gz - iz)), w = n + 1, k = iz * w + ix, h = this.h;
    const a = h[k], b = h[k + w], c = h[k + w + 1], d = h[k + 1];
    // PlaneGeometry splits each square along b-d
    return fx + fz <= 1 ? a + (d - a) * fx + (b - a) * fz : c + (b - c) * (1 - fx) + (d - c) * (1 - fz);
  }
}

export const FREE = 0, CIRCUIT = 1, PAVED = 2, STRUCTURE = 3, LOT = 4, OPEN = 5, SPOT = 6; // SPOT: a small fixture that streets may run past but nothing may be built on

// 2 m bitmap of the whole map. Every section of the circuit is stamped in
// first, barrier to barrier, so nothing solid can ever be placed on it even
// where the track doubles back on itself.
export class LandMap {
  constructor(track, margin = 760) {
    const b = track.bounds;
    this.cell = 2; this.x0 = b.minX - margin; this.z0 = b.minZ - margin;
    this.w = Math.ceil((b.maxX - b.minX + margin * 2) / this.cell); this.hgt = Math.ceil((b.maxZ - b.minZ + margin * 2) / this.cell);
    this.use = new Uint8Array(this.w * this.hgt);
    this.track = track;
    this.stampCircuit(1.4);
    this.buildDistance();
  }

  inside(x, z, m = 0) { return x > this.x0 + m && z > this.z0 + m && x < this.x0 + this.w * this.cell - m && z < this.z0 + this.hgt * this.cell - m; }
  at(x, z) {
    const i = Math.floor((x - this.x0) / this.cell), j = Math.floor((z - this.z0) / this.cell);
    return i < 0 || j < 0 || i >= this.w || j >= this.hgt ? CIRCUIT : this.use[j * this.w + i];
  }
  set(x, z, v) {
    const i = Math.floor((x - this.x0) / this.cell), j = Math.floor((z - this.z0) / this.cell);
    if (i >= 0 && j >= 0 && i < this.w && j < this.hgt) this.use[j * this.w + i] = v;
  }

  stampCircuit(extra) {
    const t = this.track;
    for (let i = 0; i < t.N; i++) {
      const k = (i + 1) % t.N, steps = 2 + Math.ceil(Math.abs(t.curv[i]) * 80); // finer in tight bends, where the outside fans out
      const bl = Math.max(t.outer(i, 1), t.outer(k, 1)) + extra, br = Math.max(t.outer(i, -1), t.outer(k, -1)) + extra;
      for (let q = 0; q < steps; q++) {
        const f = q / steps, x = t.px[i] + (t.px[k] - t.px[i]) * f, z = t.pz[i] + (t.pz[k] - t.pz[i]) * f;
        const nx = t.nx[i] + (t.nx[k] - t.nx[i]) * f, nz = t.nz[i] + (t.nz[k] - t.nz[i]) * f;
        for (let l = -br; l <= bl; l += 1) this.set(x + nx * l, z + nz * l, CIRCUIT);
        this.set(x + nx * bl, z + nz * bl, CIRCUIT); this.set(x - nx * br, z - nz * br, CIRCUIT);
      }
    }
  }

  // chamfer distance to the centreline on an 8 m grid, with the nearest sample
  buildDistance() {
    const c = this.dc = 8, w = this.dw = Math.ceil(this.w * this.cell / c), h = this.dh = Math.ceil(this.hgt * this.cell / c), t = this.track;
    const d = this.dist = new Float32Array(w * h).fill(1e6), n = this.near = new Int16Array(w * h).fill(-1);
    for (let i = 0; i < t.N; i++) {
      const gx = Math.floor((t.px[i] - this.x0) / c), gz = Math.floor((t.pz[i] - this.z0) / c), k = gz * w + gx;
      const e = Math.hypot(this.x0 + (gx + 0.5) * c - t.px[i], this.z0 + (gz + 0.5) * c - t.pz[i]);
      if (e < d[k]) { d[k] = e; n[k] = i; }
    }
    // propagate nearest samples and measure the true distance to them
    const relax = (x, z, ox, oz) => {
      const a = x + ox, b = z + oz; if (a < 0 || b < 0 || a >= w || b >= h) return;
      const i = n[b * w + a]; if (i < 0) return;
      const e = Math.hypot(this.x0 + (x + 0.5) * c - t.px[i], this.z0 + (z + 0.5) * c - t.pz[i]), k = z * w + x;
      if (e < d[k]) { d[k] = e; n[k] = i; }
    };
    for (let pass = 0; pass < 2; pass++) {
      for (let z = 0; z < h; z++) for (let x = 0; x < w; x++) { relax(x, z, -1, 0); relax(x, z, 0, -1); relax(x, z, -1, -1); relax(x, z, 1, -1); }
      for (let z = h - 1; z >= 0; z--) for (let x = w - 1; x >= 0; x--) { relax(x, z, 1, 0); relax(x, z, 0, 1); relax(x, z, 1, 1); relax(x, z, -1, 1); }
    }
  }
  nearIndex(x, z) { const i = Math.floor((x - this.x0) / this.dc), j = Math.floor((z - this.z0) / this.dc); return i < 0 || j < 0 || i >= this.dw || j >= this.dh ? -1 : this.near[j * this.dw + i]; }
  distance(x, z) { const i = this.nearIndex(x, z); return i < 0 ? 1e6 : Math.hypot(x - this.track.px[i], z - this.track.pz[i]); }

  // visit points covering a turned rectangle (yaw: local +z direction)
  rect(x, z, yaw, w, d, fn) {
    const c = Math.cos(yaw), s = Math.sin(yaw), nx = Math.max(1, Math.ceil(w / 1.6)), nz = Math.max(1, Math.ceil(d / 1.6));
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const lx = (i / nx - 0.5) * w, lz = (j / nz - 0.5) * d;
      if (fn(x + lx * c + lz * s, z - lx * s + lz * c) === false) return false;
    }
    return true;
  }
  rectFree(x, z, yaw, w, d) { return this.rect(x, z, yaw, w, d, (a, b) => this.at(a, b) === FREE); }
  stampRect(x, z, yaw, w, d, v, over = false) { this.rect(x, z, yaw, w, d, (a, b) => { if (over || this.at(a, b) === FREE) this.set(a, b, v); }); }
  discFree(x, z, r) {
    if (this.at(x, z) !== FREE) return false;
    for (let k = 0; k < 6; k++) if (this.at(x + Math.cos(k * 1.047) * r, z + Math.sin(k * 1.047) * r) !== FREE) return false;
    return true;
  }
}
