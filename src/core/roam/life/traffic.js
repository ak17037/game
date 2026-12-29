// Other people's cars in Free Roam. Each follows a lane of the network, keeps its distance,
// stops at lights, junctions and zebra crossings, brakes and swerves for the player, and
// drives around whatever blocks its lane. Hit hard enough it stops being a driver and
// becomes a sliding body (240 steps a second, like the player's car) until it comes to rest;
// then it drives on or stands there with its hazard lights blinking.
//
// There is a fixed number of cars. One that is left behind is put on a road further on,
// where the player does not see it appear. Cars out of sight think less often.
import { stream } from '../../seed.js';
import { obb, resolve } from '../../race.js';
import { CYCLE, GREEN, AMBER } from './network.js';

const len = (x, z) => Math.sqrt(x * x + z * z); // many times quicker than Math.hypot

// What the models in assets/life/cars.glb measure (tools/life/cars.py): length, width,
// wheelbase, radius of a wheel, mass, share of the traffic
export const MODELS = [
  { id: 'saloon', length: 4.62, width: 1.82, height: 1.45, base: 2.76, wheel: 0.325, mass: 1450, share: 4 },
  { id: 'hatch', length: 3.96, width: 1.76, height: 1.50, base: 2.50, wheel: 0.305, mass: 1150, share: 4 },
  { id: 'crossover', length: 4.52, width: 1.88, height: 1.68, base: 2.70, wheel: 0.355, mass: 1700, share: 3.2 },
  { id: 'van', length: 5.30, width: 1.98, height: 2.32, base: 3.30, wheel: 0.340, mass: 2100, share: 1.4 },
];
const ACC = 1.9, BRAKE = 2.7, HARD = 8, GAP = 2.3, HEADWAY = 1.15; // m/s², m, s
const NEAR = 60; // the player matters to cars within this distance (m)
const TAU = Math.PI * 2, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), turn = (a) => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };

export class Traffic {
  // colours: how many paints there are to choose from
  constructor(net, { count, reach, colours = 1 }) {
    this.net = net; this.city = net.city; this.R = stream(this.city.seed, 'roam/traffic'); this.time = 40; this.reach = reach; this.cars = []; this.close = []; this.sliding = []; this.loose = null; this.obstacles = []; this.events = []; this.frame = 0;
    this.focus = { x: 1e9, z: 1e9 }; this.lanes = []; this.sum = 0; this.limit = count; this.scare = []; this.a = {}; this.b = {}; this.c = {}; this.contacts = [];
    const kinds = MODELS.map((m, i) => [i, m.share]);
    for (let i = 0; i < count; i++) { // every fourth car follows the shares strictly, so a small number of cars has all kinds too
      const k = i < MODELS.length ? i : this.R.weighted(kinds), M = MODELS[k];
      this.cars.push({ id: i, kind: k, M, paint: this.R.int(colours), on: false, seen: false, x: 0, y: 0, z: 0, yaw: 0, vx: 0, vz: 0, r: 0, v: 0, a: 0, seg: null, s: 0, prev: null, next: null, go: null, left: null, off: 0, offTo: 0, twist: 0, lean: 0, ex: 0, ez: 0, steer: 0, roll: 0, pitch: 0, spin: 0, state: 'drive', rest: 0, hurt: 0, brake: 0, blink: 0, hazard: false, wait: 0, stuck: 0, horn: 0, fear: 0, zeal: 0.9 + this.R.next() * 0.2, due: 0, late: 0, gone: 0, passing: null,
        mass: M.mass, p: { yawRadius: M.length * 0.29 }, car: { dims: { length: M.length, width: M.width } } }); // these three as in Vehicle: obb() and resolve() take either
    }
  }
  set count(n) { this.limit = Math.min(n, this.cars.length); for (const c of this.cars) if (c.id >= this.limit && c.on && !c.seen) this.drop(c); }
  get driving() { let n = 0; for (const c of this.cars) if (c.on) n++; return n; }

  // ------------------------------------------------------------ appearing and leaving
  // seen(x, z, r): would the player see something there
  populate(x, z, seen, all) {
    if ((x - this.focus.x) ** 2 + (z - this.focus.z) ** 2 > 900) { this.focus.x = x; this.focus.z = z; this.lanes.length = 0; let sum = 0; for (const l of this.net.lanes) { const d = len(l.mx - x, l.mz - z); if (d < this.reach + l.len / 2) { const w = l.len * this.busy(l); sum += w; this.lanes.push([l, w]); } } this.sum = sum; }
    if (!this.lanes.length) return; let left = all ? 1e9 : 2;
    for (const c of this.cars) {
      if (c.on) { const d = len(c.x - x, c.z - z); if (d > this.reach * 1.15 || (c.gone > 0 && !c.seen && d > 40) || (c.id >= this.limit && !c.seen)) this.drop(c); else continue; }
      if (c.id >= this.limit || left <= 0) continue; left--;
      for (let k = 0; k < (all ? 24 : 5); k++) if (this.put(c, x, z, seen, all)) break;
    }
  }
  busy(l) { if (l.weight) return l.weight; const z = l.e.loop ? null : this.city.blockAt(l.mx + 40, l.mz + 40)?.zone, q = l.kind === 'highway' ? 0.55 : l.kind === 'ramp' ? 0.3 : { downtown: 1.8, offices: 1.4, highstreet: 1.5, plaza: 1.4, rows: 0.6, works: 0.6 }[z] || 0.9; return l.weight = q * (l.kind === 'arterial' ? 1.5 : 1); }
  put(c, x, z, seen, all) {
    const R = this.R; let r = R.next() * this.sum, l = null; for (const [q, w] of this.lanes) { r -= w; if (r <= 0) { l = q; break; } } if (!l || l.len < 30) return false;
    const s = R.range(6, l.len - Math.max(8, l.stop + 6)), p = this.net.place(l, s, this.a), d = len(p.x - x, p.z - z); if (d > this.reach || d < (all ? 14 : 45)) return false; if (!all && d < this.reach * 0.86 && seen(p.x, p.z, 4)) return false;
    for (const o of l.cars) if (Math.abs(o.s - s) < 9 + o.M.length) return false;
    for (const o of this.obstacles) if (len(o.x - p.x, o.z - p.z) < 9) return false;
    c.on = true; c.state = 'drive'; c.seg = l; c.s = s; c.prev = null; c.next = null; c.go = null; c.off = c.offTo = c.twist = c.lean = c.offRate = c.ex = c.ez = 0; c.v = l.speed * (all ? R.range(0.3, 0.9) : 0.85) * c.zeal; c.a = c.r = c.steer = c.roll = c.pitch = c.hurt = c.brake = c.blink = c.wait = c.stuck = c.horn = c.fear = c.rest = c.gone = c.late = 0; c.hazard = false; c.passing = null; c.fresh = true; l.cars.push(c); this.choose(c); this.pose(c, 0); return true;
  }
  // the player is put back on the road here
  makeRoom(x, z) { for (const c of this.cars) if (c.on && len(c.x - x, c.z - z) < 7) this.drop(c); }
  drop(c) { this.leave(c); c.on = c.seen = false; }
  leave(c) { if (c.seg) { const l = c.seg.cars, k = l.indexOf(c); if (k >= 0) l.splice(k, 1); } this.vacate(c); c.seg = c.prev = c.next = null; }
  // give up the place in a junction
  vacate(c) { for (const t of [c.go, c.left]) if (t) { const l = t.node.inside, k = l.indexOf(c); if (k >= 0) l.splice(k, 1); } c.go = c.left = null; }

  // the way it will take at the end of its lane
  choose(c) {
    const T = this.net.turnsOf(c.seg.to), mine = T.filter((t) => t.a === c.seg); if (!mine.length) { c.next = null; return; }
    c.next = this.R.weighted(mine.map((t) => [t, (t.way === 'S' ? 3 : t.way === 'R' ? 1.1 : 0.9) * (t.b.kind === 'ramp' ? 0.35 : t.b.kind === 'highway' ? 1.2 : 1)])); c.wait = 0; c.arrived = 0;
  }

  // ------------------------------------------------------------ where a car stands
  // a place d metres ahead of (or behind) its middle, along its way
  ahead(c, d, o) {
    let g = c.seg, s = c.s + d; if (s < 0 && c.prev) { g = c.prev; s += g.len; } else if (s > g.len) { const n = g.lane ? c.next : g.b; if (n) { s -= g.len; g = n; if (s > g.len && !g.lane) { s -= g.len; g = g.b; } } }
    return this.net.place(g, s, o);
  }
  pose(c, dt) {
    const h = c.M.base / 2, A = this.ahead(c, h, this.a), B = this.ahead(c, -h, this.b), yaw = Math.atan2(A.x - B.x, A.z - B.z), lx = Math.cos(yaw), lz = -Math.sin(yaw);
    if (c.ex || c.ez) { const k = Math.exp(-dt * Math.min(2.5, c.v * 0.45)); c.ex *= k; c.ez *= k; if (Math.abs(c.ex) + Math.abs(c.ez) < 0.004) c.ex = c.ez = 0; }
    c.x = (A.x + B.x) / 2 + lx * c.off + c.ex; c.z = (A.z + B.z) / 2 + lz * c.off + c.ez; c.y = this.city.height(c.x, c.z);
    const bend = turn(A.yaw - B.yaw), toLean = dt > 0 ? Math.atan(clamp(c.offRate / Math.max(c.v, 1.5), -0.35, 0.35)) * Math.min(1, c.v) : 0, lean = c.lean += (toLean - c.lean) * Math.min(1, dt * 7) /* the nose comes round, it does not jump */, was = c.yaw; c.yaw = yaw + lean + c.twist; c.steer += (clamp(bend * 1.1 + lean, -0.6, 0.6) - c.steer) * (dt ? Math.min(1, dt * 10) : 1);
    c.vx = Math.sin(c.yaw) * c.v; c.vz = Math.cos(c.yaw) * c.v; c.r = dt > 0 ? turn(c.yaw - was) / dt : 0;
  }

  // ------------------------------------------------------------ every frame
  // player: the vehicle, or null
  update(dt, player, seen) {
    this.time += dt; this.frame++; if (this.time > CYCLE * 1000) this.time -= CYCLE * 1000;
    const P = player, O = this.obstacles; O.length = 0; if (P) O.push(P); for (const c of this.cars) if (c.on && c.state !== 'drive') O.push(c); if (this.loose) for (const b of this.loose.bodies) if (b.car) O.push(b); for (const p of this.lying || []) O.push(p);
    this.close.length = 0;
    for (const c of this.cars) {
      if (!c.on) continue; const d = P ? len(c.x - P.x, c.z - P.z) : 1e9; c.d = d; if (d < 26) this.close.push(c); c.seen = seen(c.x, c.z, 3.4);
      if (c.state !== 'drive') { this.shaken(c, dt); continue; }
      // far away or out of sight: every fourth frame is enough, with the time saved up
      c.late += dt; if (!c.seen && d > 35 && (this.frame + c.id) % 4) continue; const t = Math.min(c.late, 0.2); c.late = 0; this.drive(c, t, P);
    }
  }

  drive(c, dt, P) {
    const net = this.net, g = c.seg, L = c.M.length / 2; let v0 = g.speed * c.zeal, acc = ACC;
    if (c.fear > 0) { c.fear -= dt; v0 *= 0.45; }
    // ---- slower for the turn ahead, and to the end of it
    const n = g.lane ? c.next : null, end = g.len - c.s; if (n) v0 = Math.min(v0, Math.sqrt(n.speed ** 2 + 2 * 1.7 * Math.max(0, end))); else if (!g.lane) v0 = Math.min(g.speed, v0);
    let a = acc * (1 - (c.v / Math.max(0.5, v0)) ** 4); if (c.v > v0) a = Math.max(-BRAKE, a);
    const follow = (gap, v) => { const want = GAP + Math.max(0, c.v * HEADWAY + c.v * (c.v - v) / (2 * Math.sqrt(ACC * BRAKE))), b = acc * (1 - (c.v / Math.max(0.5, v0)) ** 4 - (want / Math.max(0.3, gap)) ** 2); a = Math.min(a, gap < 0.6 ? -HARD : b); };
    // ---- the car in front, on this stretch and the next two
    let queue = false; { let q = g, base = -c.s, k = 0; const reach = 12 + c.v * 3.2; while (q && base < reach && k < 3) { let best = null, bs = 1e9; for (const o of q.cars) { const s = base + o.s; if (o !== c && s > 0 && s < bs && o !== c.passing) { bs = s; best = o; } } if (best) { if (!k && g.lane && !best.go) queue = true; if (best.state === 'drive') follow(bs - L - best.M.length / 2, best.v); break; } base += q.len; q = q.lane ? (q === g ? c.next : null) : q.b; k++; } }
    // one that has just turned off from the same lane still sticks out into this way
    { const t = g.lane ? n : g; if (t) for (const o of t.node.inside) if (o !== c && !o.seg.lane && o.seg !== t && o.seg.a === t.a) { const gap = (g.lane ? end : -c.s) + o.s - L - o.M.length / 2; if (o.s - o.M.length / 2 < 7.5 && gap > -2) follow(Math.max(0.05, gap), o.v); } }
    // ---- junction and zebra
    // (only the first in line asks: a place given to the second would block the first)
    if (n && c.go && n.node.type === 'light') { const line = end - g.stop - L; if (line > c.v * c.v / (2 * 3.4) + 0.5 && net.light(n.node, g.axis, this.time) === 2) this.vacate(c); }
    if (n && !c.go && !queue) {
      const line = end - g.stop - L; if (line < c.v * c.v / (2 * BRAKE) + 14) { if (line > -1.5) { if (this.may(c, n, line, dt)) { c.go = n; n.node.inside.push(c); } else follow(Math.max(0.05, line + GAP - 0.4), 0); } else { c.go = n; n.node.inside.push(c); } }
    }
    // ---- whatever stands or moves in the way: the player, cars that have been hit
    let stop = 1e9, block = null; if (this.obstacles.length) for (const o of this.obstacles) {
      if (o === c) continue; const d = o === P ? c.d : len(o.x - c.x, o.z - c.z); if (d > NEAR || d > 14 + c.v * 3) continue;
      const hit = this.inWay(c, o, Math.min(38, 7 + c.v * 2.6)); if (hit < stop) { stop = hit; block = o; }
    }
    if (block) { const e = this.ahead(c, stop, this.c), v = (block.vx || 0) * Math.sin(e.yaw) + (block.vz || 0) * Math.cos(e.yaw); follow(Math.max(0.05, stop - L - 0.6), Math.max(0, v)); if (stop - L < c.v * 0.55) a = -HARD; }
    if (P && c.d < NEAR) this.dodge(c, P, dt);
    // ---- standing behind something that will not move: go round it when the other side is free
    c.stuck = block && c.v < 0.6 && len(block.vx || 0, block.vz || 0) < 0.5 ? c.stuck + dt : Math.max(0, c.stuck - dt * 3);
    if (block && c.stuck > 1.6 && !c.honked && block === P) { c.honked = true; this.horn(c, 0.8); } if (c.stuck <= 0) c.honked = false;
    if (c.passing) {
      const o = c.passing, f = (o.x - c.x) * Math.sin(c.yaw) + (o.z - c.z) * Math.cos(c.yaw); c.offTo = c.seg.side > 4 ? 3.7 : 3.9; v0 = 5.5; if (c.v > v0) a = Math.min(a, -1.5);
      if (f < -(L + 4) || !o.on && o !== P || !g.lane) { c.passing = null; c.offTo = 0; }
    } else if (c.stuck > 3 && g.lane && g.twin && g.kind !== 'highway' && end > stop + 16 && this.clear(c, 46)) { c.passing = block; c.stuck = 0; c.blink = 1; }
    c.a += (a - c.a) * Math.min(1, dt * 9); if (a < -5) c.a = a; const v1 = Math.max(0, c.v + c.a * dt); if (v1 < 0.05 && a < 0.1) c.a = Math.min(c.a, 0);
    const step = (c.v + v1) / 2 * dt; c.v = v1; c.s += step; c.spin = (c.spin + step / c.M.wheel) % TAU;
    // ---- sideways: back to the lane, away from danger, around things
    const gap = c.offTo - c.off, rate = Math.min(Math.abs(gap) * 3, 0.25 + c.v * 0.34, 3.2) * Math.sign(gap); c.offRate = Math.abs(gap) < 0.004 ? 0 : rate; c.off += Math.abs(rate * dt) > Math.abs(gap) ? gap : rate * dt; c.twist *= Math.exp(-dt * Math.min(3, c.v * 0.5));
    // ---- on to the next stretch
    if (c.s > g.len) {
      const l = g.cars, k = l.indexOf(c); if (k >= 0) l.splice(k, 1); c.s -= g.len;
      if (g.lane) { if (!c.next) { c.gone = 1; c.s = g.len; l.push(c); c.v = 0; return; } if (!c.go) { c.go = c.next; c.next.node.inside.push(c); } c.prev = g; c.seg = c.next; c.seg.cars.push(c); c.passing = null; c.offTo = 0; }
      else { c.prev = g; c.seg = g.b; c.seg.cars.push(c); c.go = null; c.left = g; this.choose(c); }
    }
    if (c.left && c.seg.lane && c.s > L + 0.5) this.vacate(c);
    // ---- lamps
    const w = c.seg.lane ? (c.next && c.seg.len - c.s < 42 ? c.next.way : 'S') : c.seg.way; c.blink = c.passing ? 1 : w === 'L' ? 1 : w === 'R' ? -1 : 0; c.brake = c.a < -0.7 || (c.v < 0.3 && a < 0.3) ? 1 : 0;
    c.pitch += (clamp(-c.a * 0.006, -0.02, 0.045) - c.pitch) * Math.min(1, dt * 6); c.roll += (clamp(c.r * c.v * 0.006, -0.05, 0.05) - c.roll) * Math.min(1, dt * 5); c.horn = Math.max(0, c.horn - dt);
    this.pose(c, dt);
  }

  // How far along its way something first stands in it; 1e9 if it does not. Looks along the
  // line the car is really going to drive, with the step to the side it is making.
  inWay(c, o, far) {
    const hl = o.car.dims.length / 2, hw = o.car.dims.width / 2, half = c.M.width / 2 + 0.22, e = this.c, v = len(o.vx || 0, o.vz || 0), off = c.offTo; let best = 1e9;
    for (let k = 0; k < (v > 3 ? 2 : 1); k++) { // where it is, and where it will be in a moment
      const t = k * 0.55, x = o.x + (o.vx || 0) * t, z = o.z + (o.vz || 0) * t, s = Math.sin(o.yaw), q = Math.cos(o.yaw);
      for (let d = c.M.length / 2 - 0.4; d < far && d < best; d += 1.6) {
        this.ahead(c, d, e); const m = d < 6 ? c.off + (off - c.off) * d / 6 : off, px = e.x + Math.cos(e.yaw) * m - x, pz = e.z - Math.sin(e.yaw) * m - z, f = Math.abs(px * s + pz * q), l = Math.abs(px * q - pz * s), df = Math.max(0, f - hl), dl = Math.max(0, l - hw); if (df * df + dl * dl < half * half) best = d;
      }
    }
    return best;
  }
  // is the other lane free for going round something
  clear(c, far) {
    const g = c.seg, t = g.twin; if (g.side < 4) for (const o of t.cars) { const s = g.len - o.s; if (s > c.s - 6 && s < c.s + far) return false; } if (g.len - c.s < far * 0.6) for (const o of g.to.inside) if (o.go?.b === t) return false;
    for (const o of this.obstacles) { const dx = o.x - c.x, dz = o.z - c.z, f = dx * Math.sin(c.yaw) + dz * Math.cos(c.yaw), l = dx * Math.cos(c.yaw) - dz * Math.sin(c.yaw); if (f > -4 && f < 30 && l > 1.9 && l < 5.4) return false; }
    return true;
  }
  // The player comes straight at it: pull over to the right, brake, sound the horn
  dodge(c, P, dt) {
    if (c.passing) return; const s = Math.sin(c.yaw), q = Math.cos(c.yaw), dx = P.x - c.x, dz = P.z - c.z, f = dx * s + dz * q, l = dx * q - dz * s, pf = P.vx * s + P.vz * q, pl = P.vx * q - P.vz * s, close = c.v - pf; void dt;
    let to = 0; if (f > 0 && close > 7 && f / close < 2.4) { const at = l + pl * f / close; if (Math.abs(at) < 2.3) { to = at > -0.4 ? -0.95 : 0.9; if (f / close < 1.5) c.fear = Math.max(c.fear, 0.8); if (!c.horn && f / close < 1.6) this.horn(c, 1); } }
    else if (f < 0 && close < -9 && f / close < 1.3 && Math.abs(l + pl * f / close) < 1.9) to = l > 0.2 ? -0.95 : 0.7; // from behind
    c.offTo = to;
  }
  horn(c, k) { if (c.horn > 0) return; c.horn = 5 + (c.id % 5); this.events.push({ type: 'horn', x: c.x, z: c.z, k, pitch: 0.86 + (c.id * 0.37 % 1) * 0.3 }); }

  // ------------------------------------------------------------ junctions
  // May this car leave its stop line and take turn t?
  may(c, t, line, dt) {
    const n = t.node, net = this.net, time = this.time, axis = c.seg.axis; if (line < 2.5) c.wait += dt; if (line < 3 && !c.arrived) c.arrived = time;
    // room behind the last car over there: nobody stops in the middle
    for (const o of t.b.cars) if (o.s - o.M.length / 2 < c.M.length + 2.5 && o.v < 3.5) return false;
    // people on the crossings: the one in front, and the one across the road it turns into
    const W = c.seg.e.net, own = W?.zebra?.[W.nodes[0] === n ? 0 : 1], out = t.b.e.net?.zebra?.[t.b.e.net.nodes[0] === n ? 0 : 1]; if (own?.on > 0 || (out?.on > 0 && t.way !== 'S')) return false; if (out?.on > 0 && line > 0) return false;
    for (const o of n.inside) if (o !== c && o.go !== t && ((o.go && t.hits[o.go.id]) || (o.left && t.hits[o.left.id]))) return false;
    if (n.type === 'light') {
      // (who has waited to turn left may still clear the junction just after amber)
      const p = net.light(n, axis, time), last = t.way === 'L' && line < 3 && c.wait > 2; if (p === 2 && !(last && net.phase(n, axis, time) < GREEN + AMBER + 0.6)) return false; if (p === 1 && !(line < c.v * c.v / (2 * 3.4)) && !last) return false;
      // (and after a whole round of the lights a shorter gap will do)
      return t.way !== 'L' || p || !this.coming(c, t, c.wait > 40 ? 2.6 : 4.2, (o, u) => u.way !== 'L' && o.seg.axis === axis);
    }
    if (n.type === 'merge') return t.prior || !this.coming(c, t, 5.5, (o, u) => o.seg.kind === 'highway' && (u.prior || t.a.kind !== 'highway'));
    // a stop sign: halt, then in the order of arrival
    if (c.wait < 0.35 || c.v > 0.8) return false; for (const l of n.in) for (const o of l.cars) if (o !== c && !o.go && o.arrived && o.next && o.arrived < c.arrived && o.state === 'drive' && t.hits[o.next.id] && time - o.arrived < 25) return false; return true;
  }
  // does somebody with the right of way reach the junction within `sec` seconds
  coming(c, t, sec, who) { for (const l of t.node.in) if (l !== c.seg) for (const o of l.cars) { const u = o.next; if (!u || o.go || o.state !== 'drive' || !t.hits[u.id] || !who(o, u)) continue; const d = l.len - o.s; if (o.v > 1.2 && d < 8 + o.v * sec) return true; } return false; }

  // ------------------------------------------------------------ crashes
  // 240 times a second, after the player's own physics step. Returns hits for the race
  // page's sparks and noise.
  physics(dt, player, out) {
    for (const c of this.cars) if (c.on && c.state === 'hit') { const o = c.p0 ??= [0, 0, 0]; o[0] = c.x; o[1] = c.z; o[2] = c.yaw; } else c.p0 = null;
    const track = this.city; for (const c of this.close) {
      if (!c.on || player.ghost) continue; const dx = c.x - player.x, dz = c.z - player.z; if (dx * dx + dz * dz > 49) continue; const hit = obb(player, c); if (!hit) continue;
      resolve(player, c, hit); player.collideBarriers(track, player.q); if (hit.impact > 0.8) { out.push({ type: 'contact', speed: hit.impact, x: hit.cx, z: hit.cz, player: true }); if (hit.impact > 2) player.applyDamage(hit.impact * 0.8, hit.frontA); }
      // bumpers that only rest against each other are no crash: the other one may drive off
      if (hit.impact < 0.4 && !(player.controls?.throttle > 0.2)) { if (c.state === 'wreck') c.vx = c.vz = c.r = 0; } else this.strike(c, hit.impact);
    }
    const sliding = this.sliding; sliding.length = 0; for (const c of this.cars) if (c.on && c.state === 'hit') { this.slide(c, dt, out); sliding.push(c); } this.loose?.physics(dt, player, sliding, out);
  }
  strike(c, impact) {
    if (c.state === 'drive' && c.passing) c.passing = null; if (c.state !== 'hit') { c.state = 'hit'; c.offTo = 0; } c.rest = 0; c.hurt = Math.max(c.hurt, impact); c.stuck = 0; if (c.d < 30 && !this.close.includes(c)) this.close.push(c);
    if (impact > 2.5) { for (const o of this.cars) if (o !== c && o.on && o.state === 'drive' && len(o.x - c.x, o.z - c.z) < 34) { o.fear = Math.max(o.fear, 1.6 + (o.id % 4) * 0.4); } this.scare.push({ x: c.x, z: c.z, k: impact }); }
  }
  // a car without a driver in control: tyres scrub, walls and other cars stop it
  slide(c, dt, out) {
    const s = Math.sin(c.yaw), q = Math.cos(c.yaw); let f = c.vx * s + c.vz * q, l = c.vx * q - c.vz * s; const v = len(f, l); if (v < 0.12 && Math.abs(c.r) < 0.08) { c.vx = c.vz = c.r = c.v = 0; return; }
    // brakes on: along the wheels a little less grip than across them
    const lose = (x, a) => (Math.abs(x) <= a * dt ? 0 : x - Math.sign(x) * a * dt); f = lose(f, 5.2 * Math.max(0.35, Math.abs(f) / Math.max(v, 0.1))); l = lose(l, 7.6 * Math.max(0.35, Math.abs(l) / Math.max(v, 0.1))); c.r = lose(c.r, 3.4);
    c.vx = f * s + l * q; c.vz = f * q - l * s; c.x += c.vx * dt; c.z += c.vz * dt; c.yaw += c.r * dt; c.v = f; c.spin = (c.spin + f * dt * 0.25 / c.M.wheel) % TAU;
    if (v > 0.5) {
      const K = this.contacts; K.length = 0; this.city.solids.contacts(c, K); let fast = 0;
      for (const k of K) { c.x += k.nx * k.depth * 0.6; c.z += k.nz * k.depth * 0.6; const rx = k.x - c.x, rz = k.z - c.z, vn = (c.vx + c.r * rz) * k.nx + (c.vz - c.r * rx) * k.nz; if (vn < 0) { const rn = rz * k.nx - rx * k.nz, I = c.mass * c.p.yawRadius ** 2, j = -1.2 * vn / (1 / c.mass + rn * rn / I) / K.length; c.vx += k.nx * j / c.mass; c.vz += k.nz * j / c.mass; c.r += rn * j / I; fast = Math.max(fast, -vn); } }
      if (fast > 2) { out.push({ type: 'contact', speed: fast, x: K[0].x, z: K[0].z, player: false }); c.hurt = Math.max(c.hurt, fast); }
      for (const o of this.cars) { if (o === c || !o.on || (o.x - c.x) ** 2 + (o.z - c.z) ** 2 > 40) continue; const hit = obb(c, o); if (!hit) continue; resolve(c, o, hit); if (hit.impact > 1.2) { out.push({ type: 'contact', speed: hit.impact, x: hit.cx, z: hit.cz, player: false }); this.strike(o, hit.impact); } else if (o.state === 'drive') this.strike(o, hit.impact); }
    }
  }
  // after the slide: get going again, or stay and blink
  shaken(c, dt) {
    c.y = this.city.drive(c.x, c.z); c.brake = 1; c.hazard = c.hurt > 1.5; c.pitch *= 0.95; c.roll *= 0.95; c.steer *= 0.96; const still = c.vx === 0 && c.vz === 0; if (!still) { c.rest = 0; return; } c.rest += dt;
    if (c.state === 'hit' && c.rest > 0.3) { c.state = 'wreck'; this.vacate(c); }
    if (c.rest > (c.hurt < 2 ? 0.8 : 2.6) && c.hurt < 9 && c.rest < 30) this.rejoin(c); if (c.rest > 25 || (c.rest > 6 && !c.seen)) c.gone = 1;
  }
  rejoin(c) {
    const g = c.seg; if (!g) return; let best = 1e9, at = 0; const p = this.c; for (let s = Math.max(0, c.s - 14); s <= Math.min(g.len, c.s + 22); s += 0.5) { this.net.place(g, s, p); const d = (p.x - c.x) ** 2 + (p.z - c.z) ** 2; if (d < best) { best = d; at = s; } }
    this.net.place(g, at, p); const off = (c.x - p.x) * Math.cos(p.yaw) - (c.z - p.z) * Math.sin(p.yaw), twist = turn(c.yaw - p.yaw); const slow = c.rest > 6 ? 1.9 : 1; // standing further out or more askew it takes its time first
    if (Math.abs(off) > 2.4 * slow || Math.abs(twist) > 0.8 * slow) return;
    c.state = 'drive'; c.s = at; if (!g.lane && !c.go) { c.go = g; g.node.inside.push(c); } c.off = off; c.twist = twist; c.offTo = 0; c.v = 0; c.a = 0; c.hazard = false; c.hurt = Math.min(c.hurt, 1); c.offRate = 0; c.fear = 1.5;
    // it drives off from exactly where it came to rest, and works its way back to the lane
    const x = c.x, z = c.z, yaw = c.yaw; c.ex = c.ez = c.lean = 0; this.pose(c, 0); c.ex = x - c.x; c.ez = z - c.z; c.twist += turn(yaw - c.yaw); this.pose(c, 0);
  }
}
