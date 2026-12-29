// Everything solid in the city, as upright boxes in a hash of 24 m cells.
const CELL = 24, KINDS = ['concrete', 'armco', 'tyres'];
// points of a car's outline as (forward, left) shares of half its length and width
const OUTLINE = [1, 1, 1, -1, -1, 1, -1, -1, 1, 0, -1, 0, 0.45, 1, 0.45, -1, -0.45, 1, -0.45, -1];
const S = 8; // numbers per box: x, z, half width, half depth, cos, sin, top above the road, kind

export class Solids {
  constructor() { this.n = 0; this.a = new Float64Array(S * 1024); this.cells = new Map(); this.stamp = new Uint32Array(1024); this.turn = 0; }
  key(x, z) { return (x + 512) * 1024 + z + 512; }
  // yaw as everywhere in the scenery: local +x runs along (cos, -sin), +z along (sin, cos)
  add(x, z, yaw, w, d, top = 3, kind = 'concrete') {
    if ((this.n + 1) * S > this.a.length) { const b = new Float64Array(this.a.length * 2); b.set(this.a); this.a = b; const t = new Uint32Array(this.a.length / S); this.stamp = t; }
    const i = this.n++, c = Math.cos(yaw), s = Math.sin(yaw), hw = w / 2, hd = d / 2, ex = Math.abs(c) * hw + Math.abs(s) * hd, ez = Math.abs(s) * hw + Math.abs(c) * hd; this.a.set([x, z, hw, hd, c, s, top, KINDS.indexOf(kind)], i * S);
    for (let a = Math.floor((x - ex) / CELL); a <= Math.floor((x + ex) / CELL); a++) for (let b = Math.floor((z - ez) / CELL); b <= Math.floor((z + ez) / CELL); b++) { const k = this.key(a, b); let l = this.cells.get(k); if (!l) this.cells.set(k, l = []); l.push(i); }
    return i;
  }
  // no longer there: it was knocked over (loose.js)
  off(i) { this.a[i * S + 6] = -99; }
  kind(i) { return KINDS[this.a[i * S + 7]] || 'concrete'; }

  each(x0, z0, x1, z1, fn) {
    const t = ++this.turn;
    for (let a = Math.floor(x0 / CELL); a <= Math.floor(x1 / CELL); a++) for (let b = Math.floor(z0 / CELL); b <= Math.floor(z1 / CELL); b++) { const l = this.cells.get(this.key(a, b)); if (l) for (const i of l) if (this.stamp[i] !== t && this.a[i * S + 6] > -90) { this.stamp[i] = t; fn(i); } }
  }

  // Contacts of a car, in the form Vehicle.collideBarriers() solves: point, direction away
  // from the wall, depth. First the car's outline inside a box, then a box's corners
  // inside the car (posts, trunks, the corner of a house).
  contacts(v, out) {
    const hl = v.car.dims.length / 2, hw = v.car.dims.width / 2, s = Math.sin(v.yaw), c = Math.cos(v.yaw), R = Math.hypot(hl, hw) + 0.1, A = this.a, X = v.x, Z = v.z;
    this.each(X - R, Z - R, X + R, Z + R, (i) => {
      const o = i * S, bx = A[o], bz = A[o + 1], bw = A[o + 2], bd = A[o + 3], bc = A[o + 4], bs = A[o + 5]; if (Math.hypot(X - bx, Z - bz) > R + Math.hypot(bw, bd)) return;
      // things that give way ask first, once the car really touches them (loose.js)
      if (this.gate && this.overlap(X, Z, s, c, hl, hw, bx, bz, bw, bd, bc, bs) && this.gate(i, v)) return;
      const cl = (X - bx) * bc - (Z - bz) * bs, cf = (X - bx) * bs + (Z - bz) * bc; // the car's centre in the box
      for (let k = 0; k < OUTLINE.length; k += 2) {
        const f = OUTLINE[k] * hl, l = OUTLINE[k + 1] * hw, px = X + s * f + c * l, pz = Z + c * f - s * l, u = (px - bx) * bc - (pz - bz) * bs, w = (px - bx) * bs + (pz - bz) * bc;
        if (Math.abs(u) >= bw || Math.abs(w) >= bd) continue;
        // out through the nearest face that the car's middle is in front of
        let best = 1e9, nu = 0, nw = 0; for (const [m, a, b, clear] of [[bw - u, 1, 0, cl - bw], [bw + u, -1, 0, -cl - bw], [bd - w, 0, 1, cf - bd], [bd + w, 0, -1, -cf - bd]]) { const q = m + (clear > 0 ? 0 : 4); if (q < best) { best = q; nu = a; nw = b; } }
        out.push({ x: px, z: pz, nx: nu * bc + nw * bs, nz: -nu * bs + nw * bc, depth: Math.min(best > 4 ? best - 4 : best, 1.5), i, side: 1 });
      }
      for (let k = 0; k < 4; k++) {
        const u = k & 1 ? bw : -bw, w = k & 2 ? bd : -bd, px = bx + u * bc + w * bs, pz = bz - u * bs + w * bc, f = (px - X) * s + (pz - Z) * c, l = (px - X) * c - (pz - Z) * s; if (Math.abs(f) >= hl || Math.abs(l) >= hw) continue;
        const a = hl - Math.abs(f), b = hw - Math.abs(l), F = f > 0 ? -1 : 1, L = l > 0 ? -1 : 1; out.push(a < b ? { x: px, z: pz, nx: s * F, nz: c * F, depth: a, i, side: 1 } : { x: px, z: pz, nx: c * L, nz: -s * L, depth: b, i, side: 1 });
      }
    });
  }

  // do a car and a box touch? (separating axes)
  overlap(X, Z, s, c, hl, hw, bx, bz, bw, bd, bc, bs) {
    const dx = bx - X, dz = bz - Z, a = Math.abs(s * bc - c * bs), b = Math.abs(s * bs + c * bc), e = Math.abs(c * bc + s * bs), f = Math.abs(c * bs - s * bc);
    return Math.abs(dx * s + dz * c) < hl + bw * a + bd * b && Math.abs(dx * c - dz * s) < hw + bw * e + bd * f && Math.abs(dx * bc - dz * bs) < bw + hl * a + hw * e && Math.abs(dx * bs + dz * bc) < bd + hl * b + hw * f;
  }

  // How high above the road a camera at pos has to be to look over the cars standing between it
  // and the player: what is too low for clearSight() would otherwise fill the picture.
  // movers: cars on the move. 0: nothing in the way
  overSight(x, z, pos, movers) {
    const dx = pos.x - x, dz = pos.z - z, A = this.a, m = 0.55, EYE = 0.5; let need = 0;
    const test = (bx, bz, hw, hd, c, s, top) => {
      const u = (x - bx) * c - (z - bz) * s, w = (x - bx) * s + (z - bz) * c, du = dx * c - dz * s, dw = dx * s + dz * c; let a = 0, b = 1.12; // a little past the camera: its picture starts at once
      for (const [p, d, h] of [[u, du, hw + m], [w, dw, hd + m]]) { if (Math.abs(d) < 1e-6) { if (Math.abs(p) > h) return; continue; } let q = (-h - p) / d, r = (h - p) / d; if (q > r) [q, r] = [r, q]; a = Math.max(a, q); b = Math.min(b, r); }
      if (a <= b) need = Math.max(need, EYE + (top + 0.3 - EYE) / Math.max(0.34, Math.min(1, a)));
    };
    this.each(Math.min(x, pos.x) - 1, Math.min(z, pos.z) - 1, Math.max(x, pos.x) + 1, Math.max(z, pos.z) + 1, (i) => { const o = i * S, top = A[o + 6]; if (top > 0.9 && top < 3 && A[o + 2] > 0.5 && A[o + 3] > 0.5) test(A[o], A[o + 1], A[o + 2], A[o + 3], A[o + 4], A[o + 5], top); });
    for (const v of movers || []) if (v.on !== false && (v.x - pos.x) ** 2 + (v.z - pos.z) ** 2 < 64) test(v.x, v.z, v.M.width / 2, v.M.length / 2, Math.cos(v.yaw), Math.sin(v.yaw), v.M.height);
    return Math.min(need, 5.2);
  }

  // first solid thing between (x, z) and a camera: the camera comes in front of it
  clearSight(x, y, z, pos) {
    const dx = pos.x - x, dz = pos.z - z, A = this.a, m = 0.35; let t = 1;
    this.each(Math.min(x, pos.x) - 1, Math.min(z, pos.z) - 1, Math.max(x, pos.x) + 1, Math.max(z, pos.z) + 1, (i) => {
      const o = i * S; if (A[o + 2] < 0.6 && A[o + 3] < 0.6) return; if (A[o + 6] < pos.y - y) return; // posts, and what the camera looks over
      const c = A[o + 4], s = A[o + 5], u = (x - A[o]) * c - (z - A[o + 1]) * s, w = (x - A[o]) * s + (z - A[o + 1]) * c, du = dx * c - dz * s, dw = dx * s + dz * c; let a = 0, b = 1;
      for (const [p, d, h] of [[u, du, A[o + 2] + m], [w, dw, A[o + 3] + m]]) { if (Math.abs(d) < 1e-6) { if (Math.abs(p) > h) return; continue; } let q = (-h - p) / d, r = (h - p) / d; if (q > r) [q, r] = [r, q]; a = Math.max(a, q); b = Math.min(b, r); }
      if (a <= b && a > 0 && a < t) t = a;
    });
    if (t < 1) { t = Math.max(0.25, t); pos.x = x + dx * t; pos.z = z + dz * t; pos.y += (1 - t) * 0.9; }
  }
}
