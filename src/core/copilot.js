// The unseen co-driver of Simple physics. It looks where the road goes and lends a hand:
//   road     with the wheel let go, or turned the same way, the car follows the road's bend
//   edge     close to the edge of the asphalt it is nudged back
//   corner   on a circuit it slows for a bend that would be taken too fast
//   turn     in the city, with the wheel held over at speed, it lifts and brakes until the car can turn
//   junction in the city that also means: the next side street. It waits for the right place,
//            turns, and straightens up in the new street
//   stuck    against a wall or in sand, with the throttle down, it turns the nose to the road
//   wall     before a wall met at a flat angle it steers along it instead of into it
// The driver always wins: steering against it switches the help off, and nothing here works
// in Real physics, in reverse, while drifting with the handbrake, or off the road.
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// raw: what the driver does; returns what the car is told. s: its memory between steps
export function copilot(v, raw, track, dt, s) {
  const o = s.out ??= { throttle: 0, brake: 0, steer: 0, handbrake: 0 }; o.throttle = raw.throttle; o.brake = raw.brake; o.steer = raw.steer; o.handbrake = raw.handbrake; v.controls.slow = 0; const u = v.u, sp = v.speed, q = v.q, i = v.trackIdx;
  s.held = Math.abs(raw.steer) > 0.55 && Math.sign(raw.steer) === (s.side || 0) ? (s.held || 0) + dt : 0; s.side = Math.sign(raw.steer);
  if (v.opts.arcade && v.gear > 0 && i >= 0) unstick(v, raw, track, dt, s, i, sp);
  if (!v.opts.arcade || v.gear < 0 || u < 6 || i < 0 || v.arcadeDrift || raw.handbrake > 0.3 || v.inPit) { s.help = 0; return o; }
  const grip = v.arcadeGrip(sp), most = grip / Math.max(sp, 3), roam = !!track.roam; // the fastest the car can turn now, rad/s

  // ---- where the road goes: its heading a moment ahead, seen the way the car drives
  const course = Math.atan2(v.vx, v.vz), here = track.heading[i], fwd = Math.cos(course - here) >= 0 ? 1 : -1, look = Math.min(46, 5 + sp * 0.55), k = Math.max(1, Math.round(look / track.ds)), j = track.wrap(i + fwd * k), same = !roam || track.owner[j] === track.owner[i], ahead = track.heading[same ? j : i] + (fwd < 0 ? Math.PI : 0);
  const half = roam ? track.half[i] : track.halfW, lat = q.lat * fwd, onRoad = Math.abs(q.lat) < half + 0.5, off = wrap(ahead - course); let help = 0;
  if (onRoad && Math.abs(off) < 0.85) {
    const free = 1 - clamp(Math.abs(raw.steer) / 0.45, 0, 1), edge = clamp((Math.abs(lat) - (half - 2.2)) / 2, 0, 1) * -Math.sign(lat);
    const want = off * 2.3 + edge * 0.16 * (1 + sp / 40), share = clamp(want / most, -0.9, 0.9); // + is to the left, as in raw.steer
    // hands off: all of it; steering the same way: added; steering against it: nothing
    help = share * Math.max(free, Math.sign(share) === Math.sign(raw.steer) ? 0.55 : 0);
  }
  // ---- on a circuit a held key moves the car over, it does not turn it across the road:
  // the further the nose already points that way, the less of the key is left
  let own = raw.steer;
  if (!roam && onRoad && own) { const dev = own > 0 ? Math.max(-off, wrap(v.yaw - ahead)) : Math.max(off, -wrap(v.yaw - ahead)), room = 0.05 + 0.13 * clamp(1 - sp / 70, 0, 1); own *= 1 - clamp((dev - room * 0.4) / room, 0, 1); }
  s.help = (s.help || 0) + (help - (s.help || 0)) * Math.min(1, dt * 7); o.steer = clamp(own + s.help, -1, 1);

  // ---- a bend on a circuit that would be taken too fast
  if (!roam && Math.abs(q.lat) < half + 3) {
    const a = grip * 0.80, stop = 13; let over = 0; for (let d = 4; d < sp * sp / (2 * stop) + 14; d += track.ds * 3) { const c = Math.abs(track.curv[track.wrap(i + fwd * Math.round(d / track.ds))]); if (c < 0.003) continue; const vm = Math.sqrt(a / c), now = Math.sqrt(vm * vm + 2 * stop * d); if (sp - now > over) over = sp - now; }
    if (over > 0.8) { o.throttle = Math.min(o.throttle, 1 - clamp(over / 3, 0, 1)); o.brake = Math.max(o.brake, clamp((over - 0.8) / 7, 0, 0.75)); v.controls.slow = clamp((over - 0.8) / 5, 0, 1) * 9; }
  }
  // ---- wheel held over in the city and still not coming round: slow down until it does
  if (roam && !s.turn && s.held > 0.16 && Math.abs(raw.steer) > 0.6) {
    const ring = track.owner[i] === 0 && onRoad, aim = ring ? 34 : 14.5, over = sp - aim; if (over > 0) { const w = clamp((s.held - 0.16) / 0.35, 0, 1); v.controls.slow = w * clamp(over / 8, 0, 1) * (ring ? 4 : 9); o.throttle = Math.min(o.throttle, 1 - w * clamp(over / 5, 0, 1)); o.brake = Math.max(o.brake, w * clamp(over / 14, 0, 0.7)); }
  }
  // ---- into a side street
  if (roam) junction(v, raw, track, o, s, course, fwd, i, sp, most, dt);
  // ---- a wall ahead at a flat angle
  if (roam && track.solids && sp > 9 && !s.turn) {
    s.t = (s.t || 0) - dt; if (s.t <= 0) { s.t = 0.05; s.wall = feel(track.solids, v, course, sp); }
    if (s.wall && Math.sign(s.wall) !== -Math.sign(raw.steer) * (Math.abs(raw.steer) > 0.5 ? 1 : 0)) o.steer = clamp(o.steer + s.wall * 0.6, -1, 1);
  } else s.wall = 0;
  return o;
}

function unstick(v, raw, track, dt, s, i, sp) {
  s.jam = raw.throttle > 0.5 && sp < (s.jam > 1.3 ? 5 : 2.6) && raw.brake < 0.1 ? (s.jam || 0) + dt : 0; if (s.jam < 1.3 || s.jam > 6) return;
  const h = track.heading[i], along = h + (Math.cos(v.yaw - h) >= 0 ? 0 : Math.PI), e = wrap(along - v.yaw), side = -Math.sign(v.q.lat) * Math.min(1, Math.abs(v.q.lat) / 3), k = Math.min(1, dt * 6);
  v.yaw += clamp(e + (Math.cos(v.yaw - h) >= 0 ? 1 : -1) * side * 0.35, -1, 1) * dt * 1.4; v.r *= 1 - k;
  // the way out: to the road and along it, but never into the wall that holds the car
  let x = track.nx[i] * side * 2.6 + Math.sin(along) * 1.6, z = track.nz[i] * side * 2.6 + Math.cos(along) * 1.6;
  for (const c of v._contacts || []) { const into = x * c.nx + z * c.nz; if (into < 1.2) { x += c.nx * (1.2 - into); z += c.nz * (1.2 - into); } }
  // (moved, not pushed: sand and the tyres' standstill grip would swallow a push)
  const go = clamp((s.jam - 1.3) / 0.6, 0, 1) * dt; v.x += x * go; v.z += z * go;
}

// The player holds the wheel over in a street: they mean the next street on that side.
function junction(v, raw, track, o, s, course, fwd, i, sp, most, dt) {
  const side = Math.sign(raw.steer), T = s.turn;
  if (T) { // under way: round until the nose points down the new street, then along it
    T.t += dt; const e = wrap(T.heading - course); if (side === -T.side || T.t > 5 || (side === 0 && T.go && Math.abs(e) > 1.2)) { s.turn = null; return; }
    if (!T.go) { const d = (T.x - v.x) * Math.sin(T.from) + (T.z - v.z) * Math.cos(T.from); if (side === 0 || d < -8) { s.turn = null; return; } const r = T.side < 0 ? 11 : 14; if (d > r + T.lane) { hold(v, o, sp, 14, d - r - T.lane); o.steer = clamp(wrap(T.from - course) * 2.4 / most * 0.6, -0.6, 0.6); return; } T.go = true; T.r = Math.max(7.5, d - T.lane); }
    if (Math.abs(e) < 0.42 || Math.sign(e) !== T.side) { T.end = (T.end || 0) + dt; o.steer = clamp(e * 2.2 / most, -1, 1); if (T.end > 0.75 || (side === 0 && Math.abs(e) < 0.08)) s.turn = null; return; }
    // round an arc that ends in the lane of the new street, at the speed the tyres hold on it
    o.steer = T.side * clamp(sp / T.r / most * 1.05, 0, 1); hold(v, o, sp, Math.sqrt(most * sp * T.r) * 0.93, 0); return;
  }
  if (Math.abs(raw.steer) < 0.6 || s.held < 0.1 || s.held > 0.6 || sp < 8) return; const e = track.roads[track.owner[i]]; if (!e || e.loop || e.ramp || Math.abs(v.q.lat) > e.half + 3) return;
  const at = (v.x - e.ax) * e.tx + (v.z - e.az) * e.tz, d = fwd > 0 ? e.len - at : at, from = track.heading[i] + (fwd < 0 ? Math.PI : 0); if (Math.abs(wrap(from - course)) > 0.45 || d > 16 + sp * 1.7 + sp * sp / 34) return;
  // which street leaves the end of this one on that side
  const seg = e.seg + (fwd > 0 ? 1 : 0), h = from + side * Math.PI / 2, up = e.dir ? Math.cos(h) > 0 : Math.sin(h) > 0, cross = track.at[1 - e.dir][seg]?.[up ? e.line : e.line - 1]; if (!cross) return;
  const lane = cross.half > 8 ? 3.6 : 2.2; s.turn = { side, heading: h, from, x: fwd > 0 ? e.bx : e.ax, z: fwd > 0 ? e.bz : e.az, lane: side < 0 ? lane : -lane, go: false, t: 0 };
}
// slow down so that the car does `to` in `d` metres
function hold(v, o, sp, to, d) { const over = sp - Math.sqrt(to * to + 2 * 20 * Math.max(0, d) * 0.85); if (over > 0) { o.throttle = Math.min(o.throttle, 1 - clamp(over / 1.5, 0, 1)); o.brake = Math.max(o.brake, clamp(over / 6, 0, 0.8)); v.controls.slow = clamp(over / 2.5, 0, 1) * 16; } }

// Feelers to both front corners: + when there is room on the left only, - on the right only
function feel(solids, v, course, sp) {
  const reach = Math.min(26, 4 + sp * 0.42), hw = v.car.dims.width / 2 + 0.25, S = Math.sin(course), C = Math.cos(course), A = solids.a, near = [reach, reach];
  for (const side of [0, 1]) {
    const e = side ? -1 : 1, a = course + e * 0.05, x = v.x + C * hw * e, z = v.z - S * hw * e, dx = Math.sin(a) * reach, dz = Math.cos(a) * reach;
    solids.each(Math.min(x, x + dx), Math.min(z, z + dz), Math.max(x, x + dx), Math.max(z, z + dz), (i) => {
      const o = i * 8; if (Math.max(A[o + 2], A[o + 3]) < 1.2) return; const c = A[o + 4], s = A[o + 5], p = (x - A[o]) * c - (z - A[o + 1]) * s, w = (x - A[o]) * s + (z - A[o + 1]) * c, dp = dx * c - dz * s, dw = dx * s + dz * c; let t0 = 0, t1 = 1;
      for (const [q, d, h] of [[p, dp, A[o + 2]], [w, dw, A[o + 3]]]) { if (Math.abs(d) < 1e-6) { if (Math.abs(q) > h) return; continue; } let m = (-h - q) / d, n = (h - q) / d; if (m > n) [m, n] = [n, m]; t0 = Math.max(t0, m); t1 = Math.min(t1, n); } if (t0 <= t1) near[side] = Math.min(near[side], t0 * reach);
    });
  }
  const gap = near[0] - near[1]; return Math.abs(gap) < 1.5 ? 0 : clamp(gap / 12, -1, 1) * clamp(1.2 - Math.min(near[0], near[1]) / reach, 0, 1);
}
