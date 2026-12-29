// People on foot in Free Roam. They stroll along the pavements, stop now and then, wait at
// the zebra crossings for the light or a gap. Some see a fast car coming and run; the others
// are hit: they are thrown, tumble, lie for a while, get up and walk on. No blood, nobody dies.
//
// Like the cars there is a fixed number of them; those left behind turn up again further on.
import { stream } from '../../seed.js';
import { KERB } from '../roads.js';

const len = (x, z) => Math.sqrt(x * x + z * z); // many times quicker than Math.hypot

export const PEOPLE = 6; // how many characters there are in assets/life/people.glb
export const CLIP = { idle: 0, walk: 1, run: 2 };
// speed at which a clip's feet stand still on the ground (m/s), and its length (s); tools/life/people.py
export const PACE = [0, 1.35, 4.2], LENGTH = [4, 1.0666667, 0.6666667];
const SIZE = 0.28, TAU = Math.PI * 2, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), turn = (a) => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };
const CROWD = { downtown: 3, highstreet: 3, plaza: 2.4, offices: 2, park: 1.6, society: 1, retail: 1.2, flats: 1, rows: 0.6, works: 0.35 };

export class Walkers {
  constructor(net, traffic, { count, reach, dress = [1, 1, 1, 1] }) {
    this.net = net; this.city = net.city; this.traffic = traffic; this.reach = reach; this.R = stream(this.city.seed, 'roam/people'); this.people = []; this.limit = count; this.frame = 0; this.focus = { x: 1e9, z: 1e9 }; this.ways = []; this.sum = 0; this.o = {}; this.hit = { x: 0, z: 0, f: 0, l: 0 }; this.probe = { x: 0, z: 0, r: 0, free: true };
    this.touch = (i) => { const A = this.city.solids.a, q = this.probe, o = i * 8, dx = q.x - A[o], dz = q.z - A[o + 1], u = Math.abs(dx * A[o + 4] - dz * A[o + 5]) - A[o + 2], w = Math.abs(dx * A[o + 5] + dz * A[o + 4]) - A[o + 3]; if (u < q.r && w < q.r) q.free = false; };
    for (let i = 0; i < count; i++) this.people.push({ id: i, kind: i % PEOPLE, dress: dress.map((n) => this.R.int(n)), tall: this.R.range(0.93, 1.06), pace: this.R.range(0.86, 1.18), side: this.R.range(0.05, 0.42), on: false, seen: false, x: 0, y: 0, z: 0, yaw: 0, v: 0, way: null, s: 0, dir: 1, state: 'walk', t: 0, vx: 0, vz: 0, clip: 0, phase: this.R.next(), was: 0, wasPhase: 0, mix: 1, look: 0, d: 1e9, late: 0 });
  }
  set count(n) { this.limit = Math.min(n, this.people.length); }
  get walking() { let n = 0; for (const p of this.people) if (p.on) n++; return n; }

  populate(x, z, seen, all) {
    if ((x - this.focus.x) ** 2 + (z - this.focus.z) ** 2 > 400) { this.focus.x = x; this.focus.z = z; this.ways.length = 0; this.sum = 0; for (const W of this.net.walks) if (W.sides) for (const k in W.sides) { const w = W.sides[k], mx = (w.a.x + w.b.x) / 2, mz = (w.a.z + w.b.z) / 2; if (len(mx - x, mz - z) > this.reach + w.len / 2) continue; const q = w.len * (w.weight ??= CROWD[this.zone(w)] || 1); this.sum += q; this.ways.push(w, q); } }
    if (!this.ways.length) return; let left = all ? 1e9 : 2;
    for (const p of this.people) {
      if (p.on) { const d = len(p.x - x, p.z - z); if (d > this.reach * 1.15 || (p.id >= this.limit && !p.seen)) this.leave(p); else continue; }
      if (p.id >= this.limit || left <= 0) continue; left--; for (let k = 0; k < (all ? 20 : 4); k++) if (this.put(p, x, z, seen, all)) break;
    }
  }
  zone(w) { const e = w.W.e, m = (w.a.s + w.b.s) / 2, l = w.side * (e.half + e.walk + 6); return this.city.blockAt(e.ax + e.tx * m + e.tz * l, e.az + e.tz * m - e.tx * l)?.zone; }
  put(p, x, z, seen, all) {
    const R = this.R; let r = R.next() * this.sum, w = null; for (let k = 0; k < this.ways.length; k += 2) { r -= this.ways[k + 1]; if (r <= 0) { w = this.ways[k]; break; } } if (!w) return false;
    const s = R.range(2, w.len - 2), o = this.net.step(w, s, this.o), d = len(o.x - x, o.z - z); if (d > this.reach || d < (all ? 6 : 25)) return false; if (!all && d < this.reach * 0.82 && seen(o.x, o.z, 1)) return false;
    p.on = true; p.way = w; p.s = s; p.dir = R.chance(0.5) ? 1 : -1; p.x = o.x; p.z = o.z; p.late = 0; p.vx = p.vz = 0; p.mix = 1; p.look = 0; p.fresh = true; if (R.chance(0.16)) { p.state = 'idle'; p.t = R.range(5, 25); p.v = 0; p.ox = p.oz = 0; p.bend = null; p.fresh = false; this.play(p, 0, true); p.yaw = R.next() * TAU; } else { p.state = 'walk'; p.v = PACE[1] * p.pace; this.play(p, 1, true); p.yaw = this.heading(p); } this.stand(p, o.up); return true;
  }
  leave(p) { p.body = null; if (p.way?.kind === 'cross' && p.state !== 'wait') p.way.on--; p.on = p.seen = false; p.way = null; }
  stand(p, up) { p.y = this.city.height(p.x, p.z) + up; }
  heading(p) { const a = this.net.step(p.way, p.s, this.o), x = a.x, z = a.z, b = this.net.step(p.way, p.s + p.dir * 0.8, this.o); return Math.abs(b.x - x) + Math.abs(b.z - z) < 1e-4 ? p.yaw : Math.atan2(b.x - x, b.z - z); }
  // change what the body does; the new movement blends in over the old one
  play(p, clip, now) { if (p.clip === clip) return; p.was = p.clip; p.wasPhase = p.phase; p.clip = clip; p.mix = now ? 1 : 0; if (p.was === 0 || clip === 0) p.phase = clip === 0 ? this.R.next() : 0.02; }

  // ------------------------------------------------------------ every frame
  update(dt, player, seen, scare) {
    const L = this.traffic.lying ??= []; L.length = 0; for (const p of this.people) if (p.on && p.body) L.push(p.lies ??= { p, car: { dims: { length: 1.9, width: 1.9 } }, yaw: 0, vx: 0, vz: 0, get x() { return this.p.x; }, get z() { return this.p.z; } });
    this.frame++; const P = player, fast = P ? len(P.vx, P.vz) : 0;
    for (const p of this.people) {
      if (!p.on) continue; p.d = P ? len(p.x - P.x, p.z - P.z) : 1e9; p.seen = seen(p.x, p.z, 1.2);
      for (const c of scare) { const d = len(p.x - c.x, p.z - c.z); if (p.body) break; if (d < 9 && p.state !== 'flee') this.flee(p, p.x - c.x, p.z - c.z, 1.4 + p.pace); else if (d < 28 && p.state === 'walk' && p.way.kind !== 'cross') { p.state = 'stare'; p.t = 3 + p.pace * 3; p.gx = c.x; p.gz = c.z; } }
      p.late += dt; if (!p.seen && p.d > 22 && (this.frame + p.id) % 6) continue; const t = Math.min(p.late, 0.25); p.late = 0;
      if (p.body) { this.fall(p, t); if (P && p.d < 9) this.trip(p, P); for (const c of this.traffic.close) if (c.state !== 'drive' && Math.abs(c.x - p.x) < 5 && Math.abs(c.z - p.z) < 5) this.trip(p, c); continue; }
      if (P && p.d < 48 && fast > 4) this.fear(p, P, fast, t); this.move(p, t); if (P && p.d < 7) this.meet(p, P); for (const c of this.traffic.close) if (c.state !== 'drive' && Math.abs(c.x - p.x) < 5 && Math.abs(c.z - p.z) < 5) this.meet(p, c); if (this.traffic.loose && P && p.d < 30) for (const b of this.traffic.loose.bodies) if (b.car && !b.asleep && Math.abs(b.x - p.x) < 5 && Math.abs(b.z - p.z) < 5) this.meet(p, b);
      const rate = p.clip ? p.v / (PACE[p.clip] * p.tall) : 1; p.phase = (p.phase + t * rate / LENGTH[p.clip]) % 1; if (p.mix < 1) { p.wasPhase = (p.wasPhase + t * 0.7 / LENGTH[p.was]) % 1; p.mix = Math.min(1, p.mix + t / 0.22); }
      if (P && p.d < 13 && fast > 1) { const a = turn(Math.atan2(P.x - p.x, P.z - p.z) - p.yaw); p.look += (clamp(a, -1.1, 1.1) * (Math.abs(a) < 2.2 ? 1 : 0) - p.look) * Math.min(1, t * 6); } else p.look *= Math.exp(-t * 4);
    }
  }

  // Will the car pass too close in the next second? About every second person notices, a
  // little late, and runs off its line, to the side they are already on.
  fear(p, P, fast, dt) {
    if (p.state === 'flee') return; if ((p.id * 7 + 3) % 5 > 1) return; if ((p.react = (p.react || 0) - dt) > 0) return;
    const dx = p.x - P.x, dz = p.z - P.z, ux = P.vx / fast, uz = P.vz / fast, f = dx * ux + dz * uz, l = dx * uz - dz * ux; if (f < -1 || f > 3 + fast * 1.1) return; // l: to the left of the car's line
    const hw = P.car.dims.width / 2 + 0.75 + Math.min(0.5, fast * 0.012); if (Math.abs(l) > hw) return; const s = l === 0 ? 1 : Math.sign(l), t = Math.max(0.12, (f - P.car.dims.length / 2) / fast), v = clamp((hw + 0.3 - Math.abs(l)) / t, 2.4, 4.4); if (!p.seenCar) { p.seenCar = true; p.react = 0.18 + (p.id % 4) * 0.09; return; } p.seenCar = false;
    // where a wall is in the way the other side has to do
    const side = this.open(p.x + uz * s * 1.6, p.z - ux * s * 1.6) || !this.open(p.x - uz * s * 1.6, p.z + ux * s * 1.6) ? s : -s; this.flee(p, uz * side, -ux * side, 0.55, v);
  }
  flee(p, x, z, sec, v = 3.6) { const l = len(x, z) || 1; if (p.state === 'wait') { p.state = 'walk'; p.way.on++; } p.state = 'flee'; p.vx = x / l * v; p.vz = z / l * v; p.v = v; p.t = Math.max(p.t > 3 ? 0 : p.t, sec); this.play(p, 2); }
  open(x, z) { const q = this.probe; q.x = x; q.z = z; q.r = SIZE; q.free = true; this.city.solids.each(x - 1, z - 1, x + 1, z + 1, this.touch); return q.free; }
  // A car and a person in the same place: a slow car pushes them aside, a faster one hits
  meet(p, c) {
    const s = Math.sin(c.yaw), q = Math.cos(c.yaw), dx = p.x - c.x, dz = p.z - c.z, f = dx * s + dz * q, l = dx * q - dz * s, hl = c.car.dims.length / 2 + 0.26, hw = c.car.dims.width / 2 + 0.24; if (Math.abs(f) >= hl || Math.abs(l) >= hw) return;
    // how fast the bodywork comes at them at that place
    const vx = (c.vx || 0) + (c.r || 0) * dz, vz = (c.vz || 0) - (c.r || 0) * dx, side = hw - Math.abs(l) < hl - Math.abs(f), nx = side ? q * Math.sign(l || 1) : s * Math.sign(f || 1), nz = side ? -s * Math.sign(l || 1) : q * Math.sign(f || 1), hit = vx * nx + vz * nz; if (hit > 2.4) this.strike(p, c, vx, vz, nx, nz, hit); else this.aside(p, c);
  }
  // Thrown by a car. body: middle of the person, how they fly and turn, and how far they lean
  strike(p, c, vx, vz, nx, nz, hit) {
    if (p.state === 'wait') p.way.on++; const v = len(vx, vz), k = 0.62 + (p.id % 5) * 0.05, h = 0.92 * p.tall, up = Math.min(5.2, 0.9 + hit * 0.17), a = Math.atan2(vx + nx * 2, vz + nz * 2);
    p.body = { x: p.x, y: p.y + h, z: p.z, vx: vx * k + nx * Math.min(3, hit * 0.2), vy: up, vz: vz * k + nz * Math.min(3, hit * 0.2), h, tip: 0, spin: Math.min(9, 2.2 + hit * 0.34), dir: a, turn: ((p.id % 7) - 3) * 0.5, t: 0, still: 0, hurt: hit, down: false };
    p.state = 'fall'; p.look = 0; p.v = 0; this.play(p, 0, true); this.falls ??= 0; this.falls++;
    // the car feels it: 75 kg against its own weight
    if (c.mass) { const j = 75 / (c.mass + 75) * 0.9; c.vx -= c.vx * j; c.vz -= c.vz * j; }
    this.traffic.loose?.events.push({ type: 'knock', speed: hit * 0.7, heavy: 30, x: p.x, z: p.z, y: p.y, post: false, soft: true }); this.traffic.scare.push({ x: p.x, z: p.z, k: hit });
  }
  // a car meets somebody who is already down: it pushes them along, or away from under it
  trip(p, c) {
    const b = p.body; if (!b || b.t < 0.25 && !b.down || b.y > this.floor(b.x, b.z) + 1.1) return; const s = Math.sin(c.yaw), q = Math.cos(c.yaw), dx = b.x - c.x, dz = b.z - c.z, f = dx * s + dz * q, l = dx * q - dz * s, hl = c.car.dims.length / 2 + 0.55, hw = c.car.dims.width / 2 + 0.55; if (Math.abs(f) >= hl || Math.abs(l) >= hw) return;
    const across = hw - Math.abs(l) < hl - Math.abs(f), m = across ? Math.sign(l || 1) * hw - l : Math.sign(f || 1) * hl - f, nx = across ? q * Math.sign(m) : s * Math.sign(m), nz = across ? -s * Math.sign(m) : q * Math.sign(m); b.x += nx * Math.abs(m); b.z += nz * Math.abs(m);
    const hit = (c.vx || 0) * nx + (c.vz || 0) * nz; if (len(c.vx || 0, c.vz || 0) > 2.4) { b.vx = nx * Math.max(1.5, hit * 0.7) + (c.vx || 0) * 0.25; b.vz = nz * Math.max(1.5, hit * 0.7) + (c.vz || 0) * 0.25; b.vy = 1.2; b.down = false; b.t = 0.3; b.spin = 0; b.tip = Math.PI / 2; } else if (b.down) b.t = Math.min(b.t, b.wait - 0.5); p.x = b.x; p.z = b.z;
  }
  // in the air, on the ground, and up again
  fall(p, dt) {
    const b = p.body, LIE = Math.PI / 2; b.t += dt;
    for (let left = Math.min(dt, 0.1); left > 1e-6 && !b.down; left -= 1 / 60) {
      const h = Math.min(left, 1 / 60), floor = this.floor(b.x, b.z) + 0.17 + (b.h - 0.17) * Math.max(0, Math.cos(b.tip)); b.vy -= 9.81 * h; const x = b.x + b.vx * h, z = b.z + b.vz * h; if (this.open(x, z)) { b.x = x; b.z = z; } else { b.vx *= -0.2; b.vz *= -0.2; } b.y += b.vy * h; b.tip += b.spin * h; p.yaw += b.turn * h;
      if (b.y <= floor) { b.y = floor; const v = len(b.vx, b.vz); if (b.vy < -2.2) b.vy *= -0.22; else b.vy = 0; const drag = Math.max(0, 1 - 7.5 * h / Math.max(v, 0.4)); b.vx *= drag; b.vz *= drag; b.turn *= 0.9; const rest = LIE + Math.PI * 2 * Math.round((b.tip - LIE) / (Math.PI * 2)); b.spin = (rest - b.tip) * 9; if (v < 0.35 && Math.abs(rest - b.tip) < 0.06 && b.vy === 0) { b.tip = LIE; b.spin = 0; b.down = true; b.t = 0; b.wait = 2.2 + (p.id % 5) * 0.6 + Math.min(4, b.hurt * 0.15); } }
      if (b.t > 7) { b.down = true; b.tip = LIE; b.t = 0; b.wait = 3; }
    }
    if (b.down) { // lies, then rises about the feet
      const y = this.floor(b.x, b.z); if (b.t > b.wait) b.tip = LIE * (1 - clamp((b.t - b.wait) / 1.5, 0, 1)); const u = Math.max(0, Math.cos(b.tip)); b.y = y + 0.17 * (1 - u) + b.h * u;
    }
    p.x = b.x; p.z = b.z; p.y = b.y - b.h;
    if (b.down && b.tip <= 0.001) { p.body = null; p.y = this.floor(p.x, p.z); p.state = 'back'; p.t = 0; p.v = PACE[1] * 0.75; this.play(p, 1); }
    else if (b.down && b.t > 0.5 && !p.seen && p.d > 60) { p.body = null; this.leave(p); }
  }
  floor(x, z) { const e = this.city.edge(x, z), up = e.d > 0.05 && e.raised ? KERB : 0; return this.city.drive(x, z) + up; }

  // out of a car's body and a hand's width beyond it
  aside(p, c) {
    const s = Math.sin(c.yaw), q = Math.cos(c.yaw), dx = p.x - c.x, dz = p.z - c.z, f = dx * s + dz * q, l = dx * q - dz * s, hl = c.car.dims.length / 2 + 0.34, hw = c.car.dims.width / 2 + 0.34; if (Math.abs(f) >= hl || Math.abs(l) >= hw) return;
    if (hw - Math.abs(l) < hl - Math.abs(f)) { const m = (l < 0 ? -1 : 1) * hw - l; p.x += q * m; p.z -= s * m; } else { const m = (f < 0 ? -1 : 1) * hl - f; p.x += s * m; p.z += q * m; } if (p.state === 'walk' || p.state === 'idle' || p.state === 'stare') { p.state = 'back'; this.play(p, 1); p.v = PACE[1]; p.t = 0; }
  }

  move(p, dt) {
    const net = this.net, o = this.o; let want = p.yaw;
    if (p.state === 'flee') {
      p.t -= dt; const x = p.x + p.vx * dt, z = p.z + p.vz * dt; if (this.open(x, z)) { p.x = x; p.z = z; } else if (this.open(p.x, z)) p.z = z; else if (this.open(x, p.z)) p.x = x; want = Math.atan2(p.vx, p.vz); this.ground(p); if (p.t <= 0) { p.state = 'back'; p.t = 0; this.play(p, 1); p.v = PACE[1] * 1.15; }
    } else if (p.state === 'back') {
      // to the nearest place on the way it came from
      let best = 1e9, at = p.s; for (let s = Math.max(0, p.s - 8); s <= Math.min(p.way.len, p.s + 8); s += 1) { net.step(p.way, s, o); const d = (o.x - p.x) ** 2 + (o.z - p.z) ** 2; if (d < best) { best = d; at = s; } } p.s = at; net.step(p.way, at, o); const dx = o.x - p.x, dz = o.z - p.z, d = len(dx, dz), m = p.v * dt; p.t += dt;
      if (d <= Math.max(0.5, m) || p.t > 14) { p.state = 'walk'; p.bend = { x: p.x - o.x, z: p.z - o.z }; if (p.t > 14 && !p.seen) p.bend = null; } else { p.x += dx / d * m; p.z += dz / d * m; want = Math.atan2(dx, dz); this.ground(p); }
    } else if (p.state === 'wait') { this.play(p, 0); p.v = 0; p.t -= dt; want = this.heading(p); if (p.t <= 0) { if (this.free(p.way)) { p.state = 'walk'; p.way.on++; this.play(p, 1); p.v = PACE[1] * Math.max(1.05, p.pace); } else p.t = 0.25; } }
    else if (p.state === 'idle' || p.state === 'stare') { this.play(p, 0); p.v = 0; p.t -= dt; if (p.state === 'stare') want = Math.atan2(p.gx - p.x, p.gz - p.z); if (p.t <= 0) { p.state = 'walk'; this.play(p, 1); p.v = PACE[1] * p.pace; } }
    else {
      p.s += p.v * p.dir * dt; if (p.s < 0 || p.s > p.way.len) this.next(p); net.step(p.way, p.s, o); want = this.heading(p); net.step(p.way, p.s, o);
      // keep right, so people pass each other
      const k = p.way.kind === 'corner' ? 0.5 : 1, rx = -Math.cos(want) * p.side * k, rz = Math.sin(want) * p.side * k; p.ox = (p.ox ?? rx) + (rx - (p.ox ?? rx)) * Math.min(1, dt * 2); p.oz = (p.oz ?? rz) + (rz - (p.oz ?? rz)) * Math.min(1, dt * 2);
      if (p.fresh) { p.ox = rx; p.oz = rz; p.bend = null; p.fresh = false; } p.x = o.x + p.ox; p.z = o.z + p.oz; if (p.bend) { const e = Math.exp(-dt * 2.2); p.bend.x *= e; p.bend.z *= e; p.x += p.bend.x; p.z += p.bend.z; if (Math.abs(p.bend.x) + Math.abs(p.bend.z) < 0.01) p.bend = null; } this.stand(p, o.up);
      if (p.way.kind === 'walk' && this.R.chance(dt * 0.006)) { p.state = 'idle'; p.t = this.R.range(4, 14); }
    }
    p.yaw += clamp(turn(want - p.yaw), -dt * 7, dt * 7);
  }
  ground(p) { const e = this.city.edge(p.x, p.z), up = e.d > 0.05 && e.raised ? KERB : 0, y = this.city.drive(p.x, p.z) + up; p.y += clamp(y - p.y, -0.04, 0.04); if (Math.abs(p.y - y) > 0.4) p.y = y; }

  // at the end of a pavement, a crossing or a corner
  next(p) {
    const w = p.way, h = p.s < 0 ? w.a : w.b, R = this.R; if (w.kind === 'cross') w.on--; const list = []; for (const q of h.ways) if (q !== w && !(q.kind === 'corner' && w.kind === 'corner') && !(q.kind === 'cross' && w.kind === 'cross')) list.push([q, q.kind === 'walk' ? 3 : q.kind === 'cross' ? 1.1 : 1.6]);
    const n = list.length ? R.weighted(list) : w; p.way = n; p.dir = n.a === h ? 1 : -1; if (n === w) p.dir = h === n.a ? 1 : -1; p.s = p.dir > 0 ? 0 : n.len; if (n.kind === 'cross') { p.state = 'wait'; p.t = 0; }
  }
  // may one step onto this crossing now
  free(w) {
    const T = this.traffic, n = w.node, need = w.len / PACE[1] * 0.92; if (n.type === 'light') { if (T.net.held(n, w.axis, T.time) < need) return false; }
    // nobody who has been let through the junction still has to come over it, and nobody
    // is too close to stop
    for (const c of n.inside) { const t = c.go || c.left; if (t && (t.a.e.net === w.W || t.b.e.net === w.W)) return false; }
    // at a stop sign people and cars take turns: one that has waited its share goes first
    if (n.type === 'stop') for (const l of n.in) for (const c of l.cars) if (!c.go && c.wait > 7 && c.state === 'drive') return false;
    const mx = (w.a.x + w.b.x) / 2, mz = (w.a.z + w.b.z) / 2; for (const c of T.cars) { if (!c.on) continue; const dx = mx - c.x, dz = mz - c.z, d = len(dx, dz); if (d > 45) continue; const f = dx * Math.sin(c.yaw) + dz * Math.cos(c.yaw), q = Math.abs(dx * Math.cos(c.yaw) - dz * Math.sin(c.yaw)); if (d < 5.5) return false; if (f > 0 && q < 6 && c.v > 1 && (c.go || n.type !== 'light') && f < c.v * 3.2 + 3) return false; }
    const P = T.player; if (P && len(P.vx, P.vz) > 2.5) { const v = len(P.vx, P.vz), dx = mx - P.x, dz = mz - P.z, f = (dx * P.vx + dz * P.vz) / v; if (f > -3 && f < v * 4 && Math.abs(dx * P.vz - dz * P.vx) / v < 7) return false; } return true;
  }
}
