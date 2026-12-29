// People on foot in Free Roam. They stroll along the pavements, stop now and then, wait at
// the zebra crossings for the light or a gap, and jump clear of the player's car. No car
// ever touches them: whoever cannot get away in time is moved out of its path.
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
  leave(p) { if (p.way?.kind === 'cross' && p.state !== 'wait') p.way.on--; p.on = p.seen = false; p.way = null; }
  stand(p, up) { p.y = this.city.height(p.x, p.z) + up; }
  heading(p) { const a = this.net.step(p.way, p.s, this.o), x = a.x, z = a.z, b = this.net.step(p.way, p.s + p.dir * 0.8, this.o); return Math.abs(b.x - x) + Math.abs(b.z - z) < 1e-4 ? p.yaw : Math.atan2(b.x - x, b.z - z); }
  // change what the body does; the new movement blends in over the old one
  play(p, clip, now) { if (p.clip === clip) return; p.was = p.clip; p.wasPhase = p.phase; p.clip = clip; p.mix = now ? 1 : 0; if (p.was === 0 || clip === 0) p.phase = clip === 0 ? this.R.next() : 0.02; }

  // ------------------------------------------------------------ every frame
  update(dt, player, seen, scare) {
    this.frame++; const P = player, fast = P ? len(P.vx, P.vz) : 0;
    for (const p of this.people) {
      if (!p.on) continue; p.d = P ? len(p.x - P.x, p.z - P.z) : 1e9; p.seen = seen(p.x, p.z, 1.2);
      for (const c of scare) { const d = len(p.x - c.x, p.z - c.z); if (d < 9 && p.state !== 'flee') this.flee(p, p.x - c.x, p.z - c.z, 1.4 + p.pace); else if (d < 28 && p.state === 'walk' && p.way.kind !== 'cross') { p.state = 'stare'; p.t = 3 + p.pace * 3; p.gx = c.x; p.gz = c.z; } }
      p.late += dt; if (!p.seen && p.d > 22 && (this.frame + p.id) % 6) continue; const t = Math.min(p.late, 0.25); p.late = 0;
      if (P && p.d < 48 && fast > 2.2) this.fear(p, P, fast); this.move(p, t); if (P && p.d < 7) this.aside(p, P); for (const c of this.traffic.close) if (c.state !== 'drive' && Math.abs(c.x - p.x) < 5 && Math.abs(c.z - p.z) < 5) this.aside(p, c); if (this.traffic.loose && P && p.d < 30) for (const b of this.traffic.loose.bodies) if (b.car && !b.asleep && Math.abs(b.x - p.x) < 5 && Math.abs(b.z - p.z) < 5) this.aside(p, b);
      const rate = p.clip ? p.v / (PACE[p.clip] * p.tall) : 1; p.phase = (p.phase + t * rate / LENGTH[p.clip]) % 1; if (p.mix < 1) { p.wasPhase = (p.wasPhase + t * 0.7 / LENGTH[p.was]) % 1; p.mix = Math.min(1, p.mix + t / 0.22); }
      if (P && p.d < 13 && fast > 1) { const a = turn(Math.atan2(P.x - p.x, P.z - p.z) - p.yaw); p.look += (clamp(a, -1.1, 1.1) * (Math.abs(a) < 2.2 ? 1 : 0) - p.look) * Math.min(1, t * 6); } else p.look *= Math.exp(-t * 4);
    }
  }

  // Will the car pass too close in the next second and a half? Then off its line, to the
  // side this person is already on.
  fear(p, P, fast) {
    const dx = p.x - P.x, dz = p.z - P.z, ux = P.vx / fast, uz = P.vz / fast, f = dx * ux + dz * uz, l = dx * uz - dz * ux; if (f < -1 || f > 3 + fast * 1.5) return; // l: to the left of the car's line
    const hw = P.car.dims.width / 2 + 0.75 + Math.min(0.5, fast * 0.012); if (Math.abs(l) > hw) return; const s = l === 0 ? 1 : Math.sign(l), t = Math.max(0.12, (f - P.car.dims.length / 2) / fast), v = clamp((hw + 0.3 - Math.abs(l)) / t, 2.4, 6.2);
    // where a wall is in the way the other side has to do
    const side = this.open(p.x + uz * s * 1.6, p.z - ux * s * 1.6) || !this.open(p.x - uz * s * 1.6, p.z + ux * s * 1.6) ? s : -s; this.flee(p, uz * side, -ux * side, 0.55, v);
  }
  flee(p, x, z, sec, v = 3.6) { const l = len(x, z) || 1; if (p.state === 'wait') { p.state = 'walk'; p.way.on++; } p.state = 'flee'; p.vx = x / l * v; p.vz = z / l * v; p.v = v; p.t = Math.max(p.t > 3 ? 0 : p.t, sec); this.play(p, 2); }
  open(x, z) { const q = this.probe; q.x = x; q.z = z; q.r = SIZE; q.free = true; this.city.solids.each(x - 1, z - 1, x + 1, z + 1, this.touch); return q.free; }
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
  ground(p) { const e = this.city.edge(p.x, p.z), up = e.d > 0.05 && e.raised ? KERB : 0, y = this.city.height(p.x, p.z) + up; p.y += clamp(y - p.y, -0.04, 0.04); if (Math.abs(p.y - y) > 0.4) p.y = y; }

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
