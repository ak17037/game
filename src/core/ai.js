// AI drivers. Each one drives the same physics model as the player. A speed
// profile is computed along the racing line from local curvature, available
// grip (including aerodynamic downforce), engine power and drag, then a
// pure-pursuit steering controller and a speed controller follow it.
import { G, AIR_DENSITY } from './data.js';
import { magic } from './vehicle.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export function speedProfile(track, vehicle, pace = 1) {
  const p = vehicle.p, N = track.N;
  const m = vehicle.mass;
  const mu = p.compound.mu * p.gripScale * 0.9 * pace * (1 - vehicle.opts.wet * 0.3);
  const clA = p.clF + p.clR + p.floor * 0.85;
  const cdA = p.cdA;
  const k = 0.5 * AIR_DENSITY;
  // top speed: power-limited or gearing-limited
  const lastRatio = p.ev ? p.final : p.gears[p.gears.length - 1] * p.final;
  const vGear = (p.engine.limiter * 0.98 * 2 * Math.PI / 60) / lastRatio * p.R;
  const vPow = Math.cbrt(p.powerW * p.eff / (k * cdA));
  const vTop = Math.min(vGear, vPow);
  const v = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const c = Math.abs(track.lineCurv[i]);
    if (c < 1e-4) { v[i] = vTop; continue; }
    const den = m * c - mu * k * clA;
    v[i] = den <= 0 ? vTop : Math.min(vTop, Math.sqrt(mu * m * G / den));
  }
  const latMax = (vv) => mu * (G + k * clA * vv * vv / m);
  const avail = (vv, i) => {
    const aLat = vv * vv * Math.abs(track.lineCurv[i]);
    const r = Math.min(1, aLat / latMax(vv));
    return Math.sqrt(Math.max(0.05, 1 - r * r));
  };
  for (let pass = 0; pass < 2; pass++) {
    // forward: acceleration limited by power, traction and drag
    for (let n = 0; n < N; n++) {
      const i = n % N, j = (n + 1) % N;
      const vi = Math.max(v[i], 3);
      const traction = mu * G * (p.frontSplit > 0 ? 1 : (1 - p.fw) + 0.08);
      const aPow = p.powerW * p.eff * 0.92 / (m * vi);
      const a = Math.min(aPow, traction * avail(vi, i)) - k * cdA * vi * vi / m - 0.015 * G;
      const ds = track.lineDs[i];
      v[j] = Math.min(v[j], Math.sqrt(Math.max(0, v[i] * v[i] + 2 * a * ds)));
    }
    // backward: braking limited by grip (aero-assisted) plus drag
    for (let n = N * 2; n > 0; n--) {
      const i = n % N, j = (n + 1) % N;
      const vj = v[j];
      const a = latMax(vj) * 0.92 * avail(vj, j) + k * cdA * vj * vj / m;
      const ds = track.lineDs[i];
      v[i] = Math.min(v[i], Math.sqrt(vj * vj + 2 * a * ds));
    }
  }
  v.vTop = vTop;
  return v;
}

// Catch-up ("rubber band") strengths: how much extra engine power and corner
// speed a car far behind the player gets, and how much a car far ahead eases off.
export const CATCHUP = {
  off:    { power: 0,    corner: 0,     ease: 0,    easeCorner: 0 },
  light:  { power: 0.14, corner: 0.01,  ease: 0.04, easeCorner: 0.015 },
  strong: { power: 0.28, corner: 0.018, ease: 0.08, easeCorner: 0.03 },
};

export class AIDriver {
  constructor(vehicle, track, info, difficultyPace, opts = {}) {
    this.vehicle = vehicle;
    this.track = track;
    this.info = info;
    this.pace = info.skill * difficultyPace * (1 + (opts.paceBias || 0));
    this.catchup = CATCHUP[opts.catchup] || CATCHUP.off;
    this.band = 0; // smoothed catch-up amount: + behind the player, - ahead
    this.grip = 1; // tyre condition: hot or worn tyres grip less
    this.profile = speedProfile(track, vehicle, this.pace);
    this.offset = 0;         // lateral deviation from racing line (overtaking)
    this.offsetTarget = 0;
    this.mistake = 0;
    this.stuck = 0;
    this.wantPit = false;
  }

  latCap(car) {
    const p = car.p, k = 0.5 * 1.225;
    return p.compound.mu * p.gripScale * 0.95 * (1 + k * (p.clF + p.clR + p.floor * 0.85) * car.speed * car.speed / (car.mass * 9.81));
  }

  refreshProfile() { this.profile = speedProfile(this.track, this.vehicle, this.pace); }

  drive(dt, entry, entries, race) {
    const car = this.vehicle, tr = this.track, c = car.controls;
    const N = tr.N, i = car.trackIdx < 0 ? 0 : car.trackIdx;
    const speed = car.speed;
    const hw = tr.halfW - 1.4;

    // ---- traffic awareness: overtake, defend, avoid
    let follow = Infinity;
    this.offsetTarget *= Math.pow(0.4, dt);
    for (const o of entries) {
      if (o === entry || o.finished && o.vehicle.speed < 1 || o.inPit) continue;
      let ds = o.dist - entry.dist;
      if (Math.abs(ds) > 40) continue;
      const myLat = car.q.lat, oLat = o.vehicle.q.lat;
      const dLat = oLat - myLat;
      if (ds > 0 && ds < 32 && Math.abs(dLat) < 2.6) {
        const closing = speed - o.vehicle.speed;
        if (closing > -1) {
          // pick the side with more room
          const roomLeft = hw - oLat, roomRight = oLat + hw;
          const side = roomLeft > roomRight ? 1 : -1;
          this.offsetTarget = clamp(oLat + side * 3.0 - tr.lineOff[i], -hw * 2, hw * 2);
        }
        if (ds < 14 && Math.abs(dLat) < 2.1) follow = Math.min(follow, o.vehicle.speed + (ds - 7) * 0.8);
      } else if (Math.abs(ds) < 6 && Math.abs(dLat) < 2.6) {
        // side by side: hold a car's width of space
        this.offsetTarget += -Math.sign(dLat || 1) * (2.6 - Math.abs(dLat)) * 1.5;
      }
      // blue flag: let faster lapping cars by
      if (ds < 0 && ds > -40 && o.lap > entry.lap && race.rules.flags) { this.offsetTarget = clamp(this.offsetTarget - 3 * Math.sign(tr.lineOff[i] || 1), -hw * 2, hw * 2); follow = Math.min(follow, speed - 1.5); }
    }
    this.offset += clamp(this.offsetTarget - this.offset, -2.6 * dt, 2.6 * dt);

    // ---- pit lane autopilot target
    let latOverride = null, speedCap = Infinity;
    if (entry.pitState) {
      const pit = race.pitTarget(entry);
      latOverride = pit.lat; speedCap = pit.speed;
    }

    // ---- steering: pure pursuit on the (offset) racing line
    const look = clamp(5 + speed * 0.42, 7, 38);
    const j = (i + Math.round(look / tr.ds)) % N;
    let lat = latOverride != null ? race.pitLatAt(entry, j * tr.ds) : clamp(tr.lineOff[j] + this.offset, -hw, hw);
    const tx = tr.px[j] + tr.nx[j] * lat, tz = tr.pz[j] + tr.nz[j] * lat;
    const sinY = Math.sin(car.yaw), cosY = Math.cos(car.yaw);
    const dx = tx - car.x, dz = tz - car.z;
    const f = dx * sinY + dz * cosY, l = dx * cosY - dz * sinY;
    const curv = (2 * l) / (f * f + l * l + 1e-3);
    let steerAngle = Math.atan(car.p.wb * curv);
    // counter-steer when the rear steps out
    const beta = speed > 5 ? Math.atan2(car.v, Math.abs(car.u)) : 0;
    steerAngle += beta * 0.6;
    c.steer = clamp(steerAngle / car.p.steerLock, -1, 1);

    // ---- catch-up: the further behind the player, the more power and corner
    // speed; well ahead, a little less. Smoothed so it never feels like a switch.
    const cu = this.catchup, pl = race.player;
    let band = 0;
    if (cu.power > 0 && pl && pl !== entry && race.phase === 'green' && !pl.finished && !entry.pitState) {
      const gap = pl.dist - entry.dist; // + : this car is behind the player
      band = gap > 0 ? clamp((gap - 25) / 200, 0, 1) : -clamp((-gap - 60) / 260, 0, 1);
    }
    this.band += (band - this.band) * Math.min(1, dt * 0.8);
    const b = this.band;
    car.powerBoost = b >= 0 ? 1 + b * cu.power : 1 + b * cu.ease;
    // Drive to the grip the tyres have left: overheated or worn tyres lose
    // grip, and corner speed goes with the square root of grip.
    const comp = car.p.compound;
    const tyreF = (w) => {
      const dT = Math.abs(w.temp - comp.tOpt);
      return (dT <= comp.window ? 1 : Math.max(0.74, 1 - (dT - comp.window) * 0.0055)) * (1 - 0.32 * Math.pow(w.wear, 1.6));
    };
    const ws = car.wheels;
    const axle = Math.min((tyreF(ws[0]) + tyreF(ws[1])) / 2, (tyreF(ws[2]) + tyreF(ws[3])) / 2); // the weaker axle sets the limit
    this.grip += (Math.min(1, axle / 0.97) - this.grip) * Math.min(1, dt * 0.5);
    const cornerMul = (b >= 0 ? 1 + b * cu.corner : 1 + b * cu.easeCorner) * Math.sqrt(this.grip);

    // ---- speed control along the profile
    const lead = Math.round((speed * 0.3 + 4) / tr.ds);
    const prof = this.profile, vTop = prof.vTop || 90;
    const pick = (k) => (prof[k] >= vTop * 0.985 ? vTop * 1.3 : prof[k] * cornerMul); // flat out on the straights
    let target = Math.min(pick((i + lead) % N), pick((i + lead * 2) % N) * 1.05);
    if (this.mistake > 0) { this.mistake -= dt; target *= 0.9; }
    else if (Math.random() < dt * 0.004 * (1.02 - this.pace)) this.mistake = 0.6 + Math.random();
    target = Math.min(target, follow, speedCap);
    if (Math.abs(this.offset) > 1.5) target *= 0.985;
    if (race.phase !== 'green') target = race.phase === 'grid' || race.phase === 'lights' ? 0 : target;
    const err = target - speed;
    // friction-circle awareness: how much of the grip is already used sideways
    const latUse = clamp(Math.abs(car.gLat) / (this.latCap(car) || 1.5), 0, 1);
    const longRoom = Math.sqrt(Math.max(0.08, 1 - latUse * latUse));
    if (err > 0) {
      c.throttle = clamp(0.55 + err * 0.6, 0, 1) * clamp(longRoom * 1.25, 0.25, 1) * (1 - Math.min(0.7, Math.abs(beta) * 5));
      // rear tyres past their peak: feed the throttle in gently (spinning them only adds heat)
      const satR = (car.wheels[2].slip + car.wheels[3].slip) / 2;
      if (satR > 0.95) c.throttle *= clamp(1 - (satR - 0.95) * 2.5, 0.3, 1);
      c.brake = 0;
    } else {
      c.throttle = err > -0.6 ? 0.2 : 0;
      // desired deceleration -> pedal (brake torque is shared by all four wheels)
      const decel = err < -0.6 ? Math.min(-err * 3.2, 45) * longRoom : 0;
      c.brake = clamp(decel * car.mass * car.p.R / car.p.brakeTorque, 0, 1);
      // the rear is stepping out: braking would make it worse, so ease off
      if (Math.abs(beta) > 0.06) c.brake *= clamp(1 - (Math.abs(beta) - 0.06) * 6, 0.2, 1);
    }
    if (race.phase === 'grid' || race.phase === 'lights') { c.throttle = 0; c.brake = 1; }
    if (entry.pitState === 'stopped' || entry.finishedStop) { c.throttle = 0; c.brake = 1; }
    c.handbrake = 0;
    car.autoGearbox(dt);

    // ---- stuck detection (off in the gravel, spun backwards...)
    const wrongWay = Math.cos(car.yaw - tr.heading[i]) < -0.2;
    if (race.phase === 'green' && !entry.pitState && !entry.finished && (speed < 2 || wrongWay)) this.stuck += dt; else this.stuck = Math.max(0, this.stuck - dt);
    if (this.stuck > 3.5) { this.stuck = 0; race.recoverCar(entry); }
  }
}

// Expected best lap estimate from the profile (used by Tracks/Tuning pages).
export function estimateLap(track, vehicle) {
  const v = speedProfile(track, vehicle, 1);
  let t = 0;
  for (let i = 0; i < track.N; i++) t += track.lineDs[i] / Math.max(3, (v[i] + v[(i + 1) % track.N]) / 2);
  return { time: t, profile: v };
}

export { magic };
