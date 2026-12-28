// Small geometry kit: appends textured quads, boxes, prisms and cylinders into
// one BufferGeometry, with baked shading in the vertex colours.
//
// Extra attribute aFlag (vec3):
//   x  how much the per-instance colour tints this vertex (0 = keep own colour)
//   y  1 = the per-instance UV offset applies (signs, billboards, tree pictures)
//   z  city: window seed, so each instance lights different windows at night
//      -1 = polished paint, -2 = window glass (cars)
//      foliage: how far the wind moves this vertex (m)
import * as THREE from 'three';

const tmp = new THREE.Color();
const cache = new Map();
// sRGB hex -> linear rgb triple
export function hex(h) {
  if (!cache.has(h)) { tmp.set(h); cache.set(h, [tmp.r, tmp.g, tmp.b]); }
  return cache.get(h);
}

export class Geo {
  constructor() {
    this.p = []; this.n = []; this.u = []; this.c = []; this.f = []; this.i = []; this.k = [];
    this.color = [1, 1, 1]; this.tint = 0; this.cell = 0; this.seed = 0;
    this.lo = 1; this.hi = 1; // shading at the bottom and top edge of a quad
    this.tx = 0; this.ty = 0; this.tz = 0; this.cs = 1; this.sn = 0;
  }

  // place what follows at (x, y, z), turned by yaw
  at(x = 0, y = 0, z = 0, yaw = 0) { this.tx = x; this.ty = y; this.tz = z; this.cs = Math.cos(yaw); this.sn = Math.sin(yaw); return this; }
  paint(color, tint = 0) { this.color = typeof color === 'number' || typeof color === 'string' ? hex(color) : color; this.tint = tint; return this; }
  shade(lo = 1, hi = 1) { this.lo = lo; this.hi = hi; return this; }

  vert(p, n, u, v, k, flagZ = this.seed) {
    const { cs, sn } = this;
    this.p.push(p[0] * cs + p[2] * sn + this.tx, p[1] + this.ty, -p[0] * sn + p[2] * cs + this.tz);
    this.n.push(n[0] * cs + n[2] * sn, n[1], -n[0] * sn + n[2] * cs);
    this.u.push(u, v);
    this.c.push(this.color[0] * k, this.color[1] * k, this.color[2] * k);
    this.f.push(this.tint, this.cell, flagZ); this.k.push(k);
    return this.p.length / 3 - 1;
  }

  // corners seen from outside: bottom-left, bottom-right, top-right, top-left
  quad(a, b, c, d, r, normals = null, shades = null, flags = null) {
    let n = normals;
    if (!n) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
      const q = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx], l = Math.hypot(...q) || 1;
      q[0] /= l; q[1] /= l; q[2] /= l; n = [q, q, q, q];
    }
    const s = shades || [this.lo, this.lo, this.hi, this.hi];
    const z = flags || [this.seed, this.seed, this.seed, this.seed];
    const i0 = this.vert(a, n[0], r[0], r[1], s[0], z[0]);
    this.vert(b, n[1], r[2], r[1], s[1], z[1]); this.vert(c, n[2], r[2], r[3], s[2], z[2]); this.vert(d, n[3], r[0], r[3], s[3], z[3]);
    this.i.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 3);
  }

  tri(a, b, c, r) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const q = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx], l = Math.hypot(...q) || 1;
    q[0] /= l; q[1] /= l; q[2] /= l;
    const i0 = this.vert(a, q, r[0], r[1], this.lo); this.vert(b, q, r[2], r[1], this.lo); this.vert(c, q, (r[0] + r[2]) / 2, r[3], this.hi);
    this.i.push(i0, i0 + 1, i0 + 2);
  }

  // vertical wall from (ax, az) to (bx, bz), left to right seen from outside
  wall(ax, az, bx, bz, y0, y1, r, nu = 1, nv = 1) {
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const f0 = i / nu, f1 = (i + 1) / nu, h0 = y0 + (y1 - y0) * j / nv, h1 = y0 + (y1 - y0) * (j + 1) / nv;
      this.quad([ax + (bx - ax) * f0, h0, az + (bz - az) * f0], [ax + (bx - ax) * f1, h0, az + (bz - az) * f1],
        [ax + (bx - ax) * f1, h1, az + (bz - az) * f1], [ax + (bx - ax) * f0, h1, az + (bz - az) * f0], r);
    }
  }

  // horizontal rectangle; up = false faces down
  flat(x0, z0, x1, z1, y, r, nu = 1, nv = 1, up = true) {
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const xa = x0 + (x1 - x0) * i / nu, xb = x0 + (x1 - x0) * (i + 1) / nu, za = z0 + (z1 - z0) * j / nv, zb = z0 + (z1 - z0) * (j + 1) / nv;
      if (up) this.quad([xa, y, zb], [xb, y, zb], [xb, y, za], [xa, y, za], r);
      else this.quad([xa, y, za], [xb, y, za], [xb, y, zb], [xa, y, zb], r);
    }
  }

  // box standing on y, centred on (x, z)
  box(x, y, z, w, h, d, r, { top = r, bottom = false, nu = 1, nv = 1, nd = nu, skipBack = false } = {}) {
    const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2;
    this.wall(a, e, b, e, y, y + h, r, nu, nv);
    this.wall(b, e, b, c, y, y + h, r, nd, nv);
    if (!skipBack) this.wall(b, c, a, c, y, y + h, r, nu, nv);
    this.wall(a, c, a, e, y, y + h, r, nd, nv);
    const lo = this.lo; this.lo = this.hi;
    if (top) this.flat(a, c, b, e, y + h, top);
    if (bottom) this.flat(a, c, b, e, y, r, 1, 1, false);
    this.lo = lo;
  }

  // vertical (tapered) cylinder
  tube(x, y, z, r0, r1, h, seg, r, { cap = false, lean = [0, 0] } = {}) {
    for (let k = 0; k < seg; k++) {
      const a0 = -(k / seg) * Math.PI * 2, a1 = -((k + 1) / seg) * Math.PI * 2;
      // walk so that left-to-right is seen from outside
      const c0 = Math.cos(a1), s0 = Math.sin(a1), c1 = Math.cos(a0), s1 = Math.sin(a0);
      const n0 = [s0, 0, c0], n1 = [s1, 0, c1];
      const u0 = r[0] + (r[2] - r[0]) * k / seg, u1 = r[0] + (r[2] - r[0]) * (k + 1) / seg;
      this.quad([x + s0 * r0, y, z + c0 * r0], [x + s1 * r0, y, z + c1 * r0], [x + s1 * r1 + lean[0], y + h, z + c1 * r1 + lean[1]], [x + s0 * r1 + lean[0], y + h, z + c0 * r1 + lean[1]],
        [u0, r[1], u1, r[3]], [n0, n1, n1, n0]);
      if (cap) this.tri([x + s0 * r1 + lean[0], y + h, z + c0 * r1 + lean[1]], [x + s1 * r1 + lean[0], y + h, z + c1 * r1 + lean[1]], [x + lean[0], y + h, z + lean[1]], r);
    }
  }

  // polygon in the (x, y) plane pushed out along z: vehicle bodies, wedges
  extrude(poly, z0, z1, r, { sides = true } = {}) {
    const n = poly.length;
    for (let k = 0; k < n; k++) {
      const a = poly[k], b = poly[(k + 1) % n];
      // poly runs counter-clockwise seen from +z
      this.quad([a[0], a[1], z1], [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], r);
    }
    if (!sides) return;
    for (let k = 1; k < n - 1; k++) {
      this.tri([poly[0][0], poly[0][1], z1], [poly[k][0], poly[k][1], z1], [poly[k + 1][0], poly[k + 1][1], z1], r);
      this.tri([poly[0][0], poly[0][1], z0], [poly[k + 1][0], poly[k + 1][1], z0], [poly[k][0], poly[k][1], z0], r);
    }
  }

  // lumpy ball, used for foliage cores and shadow blobs
  blob(cx, cy, cz, rx, ry, rz, r, detail = 1, lump = 0.12) {
    const g = new THREE.IcosahedronGeometry(1, detail), P = g.getAttribute('position');
    for (let t = 0; t < P.count; t += 3) {
      const id = [];
      for (let k = 0; k < 3; k++) {
        const x = P.getX(t + k), y = P.getY(t + k), z = P.getZ(t + k);
        const m = 1 + Math.sin(x * 7.1 + y * 3.3) * Math.cos(z * 6.3 + y * 2.1) * lump;
        id.push(this.vert([cx + x * rx * m, cy + y * ry * m, cz + z * rz * m], [x, y, z], r[0] + (r[2] - r[0]) * (0.5 + x * 0.48), r[1] + (r[3] - r[1]) * (0.5 + y * 0.48), this.lo + (this.hi - this.lo) * (y * 0.5 + 0.5)));
      }
      this.i.push(...id);
    }
    g.dispose();
  }

  get tris() { return this.i.length / 3; }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    const nrm = new Int8Array(this.n.length), col = new Uint8Array(this.c.length);
    for (let k = 0; k < nrm.length; k++) nrm[k] = Math.round(Math.max(-1, Math.min(1, this.n[k])) * 127);
    for (let k = 0; k < col.length; k++) col[k] = Math.round(Math.max(0, Math.min(1, this.c[k])) * 255);
    g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3, true));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3, true));
    g.setAttribute('aFlag', new THREE.Float32BufferAttribute(this.f, 3)); g.userData.shade = this.k;
    g.setIndex(this.i);
    return g;
  }
}
