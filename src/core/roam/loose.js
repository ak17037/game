// Things in the city that give way. Parked cars, lamps, signs, benches, bins and the like
// stand still as part of the scenery until something hits them; then they become bodies of
// their own weight: cars slide and turn, everything else tumbles. A post breaks off only
// when hit hard enough, below that it stops a car. Grown trees and houses never move.
//
// No three.js in here. The page is told which piece of scenery to hide (onWake) and draws
// the bodies instead (src/render/life/loose.js).
import { obb, resolve } from '../race.js';
import { KERB } from './roads.js';
import { STRIDE } from './city.js';

// mass (kg) and the speed (m/s) from which it gives way
const CARS = { hatch: [1150, 0.2], sedan: [1400, 0.2], suv: [1800, 0.2], van: [2000, 0.2] };
const THINGS = {
  lampModern: [130, 5], lampTwin: [170, 6], lampClassic: [80, 3.5], trafficLight: [160, 5], signRound: [18, 1.5], signTri: [18, 1.5], signPlate: [20, 1.5], kitSign: [25, 1.5],
  bench: [55, 1], bin: [18, 0.3], kitBin: [22, 0.3], hydrant: [45, 3], mailbox: [22, 1], planter: [160, 1.2], bollard: [35, 2.5], kitPlant: [30, 0.4], kitKiosk: [320, 3], busStop: [350, 4], cafeSet: [30, 0.3], pallets: [60, 0.4], flag: [70, 4], utility: [260, 7], utilityBox: [300, 7],
};
const G = 9.81, MOST = 48, STEP = 1 / 120, TAU = Math.PI * 2, S = 8;
const len = (x, z) => Math.sqrt(x * x + z * z);

export class Loose {
  constructor(city) {
    this.city = city; this.bodies = []; this.onWake = null; this.acc = 0; this.K = []; this.events = []; this.first = 0;
    // which piece of scenery each solid box belongs to was noted when it was placed
    this.kind = city.protos.map((p) => (CARS[p.id] ? { car: true, mass: CARS[p.id][0], at: CARS[p.id][1] } : THINGS[p.id] ? { mass: THINGS[p.id][0], at: THINGS[p.id][1] } : p.kind === 'tree' ? { mass: 330, at: 6, slim: 0.92 } : null)); // slim: only young trees snap
    city.solids.gate = (i, v) => this.touched(i, v);
  }
  get cars() { return this.bodies.filter((b) => b.car); }

  // A vehicle's outline is inside solid i. True: it has given way, no wall there any more.
  touched(i, v) {
    const own = this.city.things?.get(i); if (!own) return false; const { chunk, k } = own, p = chunk.items[k * STRIDE], K = this.kind[p]; if (!K || (K.slim && chunk.items[k * STRIDE + 5] > K.slim)) return false;
    const A = this.city.solids.a, o = i * S, dx = A[o] - v.x, dz = A[o + 1] - v.z, d = len(dx, dz) || 1, speed = len(v.vx, v.vz), toward = (v.vx * dx + v.vz * dz) / d; if (toward < K.at * 0.6 || speed < K.at) return false;
    const b = this.wake(i, chunk, k, K); if (!b.car) this.shove(b, v, true); return true;
  }

  wake(i, chunk, k, K) {
    const it = chunk.items, o = k * STRIDE, p = it[o], pr = this.city.protos[p], sx = it[o + 5], sy = it[o + 6], sz = it[o + 7], yaw = it[o + 4]; this.city.solids.off(i); this.onWake?.(chunk, k);
    const b = { proto: p, car: false, mass: K.mass * sx * sy * sz, x: it[o + 1], y: it[o + 2], z: it[o + 3], scale: [sx, sy, sz], color: [it[o + 10], it[o + 11], it[o + 12]], cell: [it[o + 13], it[o + 14]], yaw0: yaw, asleep: false, still: 0, seen: true, age: 0, id: this.first++ };
    if (K.car) { // its nose is local +x; vehicles point along +z
      b.car = { dims: { length: pr.w, width: pr.d } }; b.yaw = yaw + Math.PI / 2; b.vx = b.vz = b.r = 0; b.p = { yawRadius: pr.w * 0.29 }; b.state = 'wreck'; b.on = true; b.M = { length: pr.w, width: pr.d, height: pr.h }; b.y = this.city.drive(b.x, b.z);
    } else {
      // a box round its middle: posts are as thin as they stand, not as wide as their arm
      const post = pr.kind === 'lamp' || pr.kind === 'sign' && pr.id !== 'busStop' || pr.kind === 'pole' || pr.kind === 'tree', h = pr.h * sy, w = post ? 0.16 : pr.w * sx / 2, d = post ? 0.16 : pr.d * sz / 2; b.half = [w, h / 2, d]; b.post = post; b.y += h / 2;
      b.q = [0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2)]; b.v = [0, 0, 0]; b.w = [0, 0, 0]; b.inv = [12 / (b.mass * 4 * (b.half[1] ** 2 + b.half[2] ** 2) + 0.4), 12 / (b.mass * 4 * (w * w + d * d) + 0.4), 12 / (b.mass * 4 * (w * w + b.half[1] ** 2) + 0.4)]; b.r2 = Math.hypot(w, d);
    }
    this.bodies.push(b); if (this.bodies.length > MOST) { let at = 0; for (let q = 0; q < this.bodies.length - 1; q++) if (!this.bodies[q].seen) { at = q; break; } this.bodies.splice(at, 1); } return b;
  }

  // a car pushes a thing: equal and opposite, so a bin costs it nothing and a kiosk a lot
  shove(b, v, first) {
    const s = Math.sin(v.yaw), c = Math.cos(v.yaw), hl = v.car.dims.length / 2, hw = v.car.dims.width / 2, dx = b.x - v.x, dz = b.z - v.z, f = Math.max(-hl, Math.min(hl, dx * s + dz * c)), l = Math.max(-hw, Math.min(hw, dx * c - dz * s)), px = v.x + s * f + c * l, pz = v.z + c * f - s * l;
    let nx = b.x - px, nz = b.z - pz, d = len(nx, nz); if (d > 0.02) { nx /= d; nz /= d; } else { const e = len(v.vx, v.vz) || 1; nx = v.vx / e; nz = v.vz / e; }
    const rx = px - v.x, rz = pz - v.z, cvx = v.vx + v.r * rz, cvz = v.vz - v.r * rx, vn = (cvx - b.v[0]) * nx + (cvz - b.v[2]) * nz; if (vn <= 0.05) return;
    const M = v.mass, e = first ? 0.25 : 0.05, J = (1 + e) * vn / (1 / M + 1 / b.mass), I = M * v.p.yawRadius ** 2 * 2.4, arm = rz * nx - rx * nz;
    v.vx -= J * nx / M; v.vz -= J * nz / M; v.r -= arm * J / I;
    // struck at bumper height: a tall thing is swept off its foot and falls towards the car
    const at = Math.max(-b.half[1], 0.45 - b.half[1]); b.v[0] += nx * J / b.mass * (b.post ? 0.55 : 1); b.v[2] += nz * J / b.mass * (b.post ? 0.55 : 1); b.v[1] += Math.min(4.5, vn * (b.post ? 0.05 : 0.17)); b.asleep = false; b.still = 0;
    // it rolls off to the side it was met on instead of riding in front of the bumper
    const side = Math.abs(l) > 0.15 ? Math.sign(l) : b.id % 2 ? 1 : -1, off = Math.min(5, vn * 0.32) + (first ? 0 : 0.6); b.v[0] += c * side * off; b.v[2] -= s * side * off;
    // the lever between that height and its middle, held to what looks right
    const spin = Math.min(9, vn * (b.post ? 0.55 : 0.5) * Math.min(1, -at / Math.max(0.35, b.half[1]) + 0.25) / Math.max(0.6, b.half[1])); b.w[0] -= nz * spin; b.w[2] += nx * spin; b.w[1] += ((b.id * 37 % 13) / 6 - 1) * Math.min(4, vn * 0.25);
    if (first || vn > 2.5) this.events.push({ type: 'knock', speed: vn, heavy: b.mass, x: px, z: pz, y: b.y, post: b.post });
    if (first) { v.events?.push({ type: 'prop', speed: vn }); if (v.applyDamage && b.mass > 60) v.applyDamage(vn * Math.min(0.75, b.mass / 260), f > 0, Math.sign(l) || 1); }
  }

  // after every physics step of the player (240 a second). others: sliding traffic cars
  physics(dt, player, others, out) {
    const near = [player, ...others]; for (const b of this.bodies) {
      if (b.car) {
        const o = b.p0 ??= [0, 0, 0]; o[0] = b.x; o[1] = b.z; o[2] = b.yaw;
        for (const v of near) { if ((v.x - b.x) ** 2 + (v.z - b.z) ** 2 > 45) continue; const h = obb(v, b); if (!h) continue; resolve(v, b, h); b.asleep = false; b.still = 0; if (v === player && player.collideBarriers) player.collideBarriers(this.city, player.q); if (h.impact > 0.8) { out.push({ type: 'contact', speed: h.impact, x: h.cx, z: h.cz, player: v === player }); if (h.impact > 2 && v.applyDamage) v.applyDamage(h.impact * 0.8, h.frontA); } }
        if (!b.asleep) this.roll(b, dt, out);
      } else for (const v of near) { const dx = b.x - v.x, dz = b.z - v.z; if (dx * dx + dz * dz > 30 || b.y - b.half[1] * (b.post && b.age < 1 ? 1 : 0.6) > v.y + 1.3) continue; const s = Math.sin(v.yaw), c = Math.cos(v.yaw), f = Math.abs(dx * s + dz * c) - v.car.dims.length / 2, l = Math.abs(dx * c - dz * s) - v.car.dims.width / 2, r = Math.min(b.r2, 0.7); if (f < r && l < r) this.shove(b, v, false); }
    }
    this.acc += dt; if (this.acc < STEP) return; const t = this.acc; this.acc = 0; for (const b of this.bodies) if (!b.car && !b.asleep) this.tumble(b, t);
  }

  // a parked car, in gear with the handbrake on: it slides and scrubs to a stop
  // (while it only turns on the spot its speed is 0: never divide by that)
  roll(b, dt, out) {
    const s = Math.sin(b.yaw), q = Math.cos(b.yaw); let f = b.vx * s + b.vz * q, l = b.vx * q - b.vz * s; const v = len(f, l), way = Math.max(v, 0.1); if (v < 0.1 && Math.abs(b.r) < 0.06) { b.vx = b.vz = b.r = 0; b.still += dt; if (b.still > 0.5) b.asleep = true; return; } b.still = 0;
    const lose = (x, a) => (Math.abs(x) <= a * dt ? 0 : x - Math.sign(x) * a * dt); f = lose(f, 4.6 * Math.max(0.35, Math.abs(f) / way)); l = lose(l, 7.2 * Math.max(0.35, Math.abs(l) / way)); b.r = lose(b.r, 3.2); b.vx = f * s + l * q; b.vz = f * q - l * s; b.x += b.vx * dt; b.z += b.vz * dt; b.yaw = (b.yaw + b.r * dt) % TAU; b.y = this.city.drive(b.x, b.z);
    if (v > 0.4) {
      const K = this.K; K.length = 0; this.city.solids.contacts(b, K); let fast = 0; for (const k of K) { b.x += k.nx * k.depth * 0.6; b.z += k.nz * k.depth * 0.6; const rx = k.x - b.x, rz = k.z - b.z, vn = (b.vx + b.r * rz) * k.nx + (b.vz - b.r * rx) * k.nz; if (vn < 0) { const rn = rz * k.nx - rx * k.nz, I = b.mass * b.p.yawRadius ** 2, j = -1.15 * vn / (1 / b.mass + rn * rn / I) / K.length; b.vx += k.nx * j / b.mass; b.vz += k.nz * j / b.mass; b.r += rn * j / I; fast = Math.max(fast, -vn); } } if (fast > 2) out.push({ type: 'contact', speed: fast, x: K[0].x, z: K[0].z, player: false });
      for (const o of this.bodies) if (o !== b && o.car && (o.x - b.x) ** 2 + (o.z - b.z) ** 2 < 40) { const h = obb(b, o); if (h) { resolve(b, o, h); o.asleep = false; o.still = 0; } }
    }
  }

  // a box in the air and on the ground: corners below the ground push back and rub
  tumble(b, dt) {
    const v = b.v, w = b.w, q = b.q, H = b.half; b.age += dt; v[1] -= G * dt; b.x += v[0] * dt; b.y += v[1] * dt; b.z += v[2] * dt; { const [x, y, z, s] = q, h = dt / 2; q[0] += h * (w[0] * s + w[1] * z - w[2] * y); q[1] += h * (w[1] * s + w[2] * x - w[0] * z); q[2] += h * (w[2] * s + w[0] * y - w[1] * x); q[3] += h * (-w[0] * x - w[1] * y - w[2] * z); const l = 1 / Math.hypot(q[0], q[1], q[2], q[3]); for (let i = 0; i < 4; i++) q[i] *= l; }
    const [x, y, z, s] = q, R = [1 - 2 * (y * y + z * z), 2 * (x * y - z * s), 2 * (x * z + y * s), 2 * (x * y + z * s), 1 - 2 * (x * x + z * z), 2 * (y * z - x * s), 2 * (x * z - y * s), 2 * (y * z + x * s), 1 - 2 * (x * x + y * y)], ground = this.city.drive(b.x, b.z) + this.up(b.x, b.z); let deep = 0, touch = 0;
    const I = (a) => { const lx = R[0] * a[0] + R[3] * a[1] + R[6] * a[2], ly = R[1] * a[0] + R[4] * a[1] + R[7] * a[2], lz = R[2] * a[0] + R[5] * a[1] + R[8] * a[2], X = lx * b.inv[0], Y = ly * b.inv[1], Z = lz * b.inv[2]; return [R[0] * X + R[1] * Y + R[2] * Z, R[3] * X + R[4] * Y + R[5] * Z, R[6] * X + R[7] * Y + R[8] * Z]; };
    const hit = (r, n) => { // one impulse at r along n, with friction
      const u = [v[0] + w[1] * r[2] - w[2] * r[1], v[1] + w[2] * r[0] - w[0] * r[2], v[2] + w[0] * r[1] - w[1] * r[0]], un = u[0] * n[0] + u[1] * n[1] + u[2] * n[2]; if (un >= 0) return; const push = (d, j) => { v[0] += d[0] * j / b.mass; v[1] += d[1] * j / b.mass; v[2] += d[2] * j / b.mass; const t = I([r[1] * d[2] - r[2] * d[1], r[2] * d[0] - r[0] * d[2], r[0] * d[1] - r[1] * d[0]]); w[0] += t[0] * j; w[1] += t[1] * j; w[2] += t[2] * j; }, k = (d) => { const c = [r[1] * d[2] - r[2] * d[1], r[2] * d[0] - r[0] * d[2], r[0] * d[1] - r[1] * d[0]], t = I(c); return 1 / b.mass + c[0] * t[0] + c[1] * t[1] + c[2] * t[2]; };
      const j = -(1 + (un < -1.2 ? 0.28 : 0)) * un / k(n); push(n, j); const tx = u[0] - un * n[0], ty = u[1] - un * n[1], tz = u[2] - un * n[2], tl = Math.hypot(tx, ty, tz); if (tl > 1e-3) { const d = [-tx / tl, -ty / tl, -tz / tl]; push(d, Math.min(1.05 * j, tl / k(d) * 0.5)); }
    };
    for (let i = 0; i < 8; i++) { const a = i & 1 ? H[0] : -H[0], c = i & 2 ? H[1] : -H[1], d = i & 4 ? H[2] : -H[2], r = [R[0] * a + R[1] * c + R[2] * d, R[3] * a + R[4] * c + R[5] * d, R[6] * a + R[7] * c + R[8] * d], below = ground - (b.y + r[1]); if (below > 0) { deep = Math.max(deep, below); touch++; hit(r, UP); } }
    b.y += deep * 0.5;
    // walls: its middle must not get into a house
    if (len(v[0], v[2]) > 1) { const A = this.city.solids.a; this.city.solids.each(b.x - 1, b.z - 1, b.x + 1, b.z + 1, (i) => { const o = i * S; if (Math.min(A[o + 2], A[o + 3]) < 0.5 || A[o + 6] < b.y - ground) return; const X = b.x - A[o], Z = b.z - A[o + 1], u = X * A[o + 4] - Z * A[o + 5], t = X * A[o + 5] + Z * A[o + 4], pu = A[o + 2] + 0.2 - Math.abs(u), pt = A[o + 3] + 0.2 - Math.abs(t); if (pu <= 0 || pt <= 0) return; const su = pu < pt ? Math.sign(u) : 0, st = pu < pt ? 0 : Math.sign(t), nx = su * A[o + 4] + st * A[o + 5], nz = -su * A[o + 5] + st * A[o + 4], m = Math.min(pu, pt); b.x += nx * m; b.z += nz * m; const vn = v[0] * nx + v[2] * nz; if (vn < 0) { v[0] -= 1.35 * vn * nx; v[2] -= 1.35 * vn * nz; } }); }
    const calm = touch ? Math.exp(-dt * 2.4) : 1; w[0] *= calm; w[1] *= calm; w[2] *= calm; const spin = Math.hypot(...w); if (spin > 14) for (let i = 0; i < 3; i++) w[i] *= 14 / spin;
    b.still = touch > 1 && Math.hypot(...v) < 0.35 && spin < 0.6 ? b.still + dt : 0; if (b.still > 0.4 || b.age > 14) { b.asleep = true; v.fill(0); w.fill(0); }
  }
  up(x, z) { const e = this.city.edge(x, z); return e.raised && e.d > 0 ? KERB : 0; }
}
const UP = [0, 1, 0];
