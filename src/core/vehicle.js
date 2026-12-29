// Vehicle dynamics. The chassis moves in the ground plane (x, z, yaw) and, on
// top of that, the sprung body heaves, pitches and rolls on four suspension
// corners. Each corner has a spring, a two-rate damper, an anti-roll bar link,
// a bump stop and a droop limit, and carries an unsprung wheel that rides on
// its own tyre spring over the road surface (kerbs, crests, compressions).
// Tyre loads therefore build up and settle over time, the way a real car's
// weight transfers. Roll centres and anti-dive/anti-squat send part of the
// transfer straight through the linkages; body roll changes camber.
// Also: combined-slip "magic formula" tyre, aerodynamic drag/downforce with
// ground effect, slipstream and DRS, engine + gearbox + limited-slip
// differentials, brakes with ABS and fade, tyre temperature/wear, fuel burn
// and barrier collisions against the real wall lines.
import { G, AIR_DENSITY, COMPOUNDS, SURFACES } from './data.js';
import { SURF, SURF_NAMES } from './track.js';

const MF_C = 1.45;
const MF_B = Math.tan(Math.PI / (2 * MF_C)); // puts the force peak at s = 1
const KAPPA_PEAK = 0.11;
const ALPHA_PEAK_F = Math.tan(0.12);  // front tyres: narrower, peak at a larger slip angle
const ALPHA_PEAK_R = Math.tan(0.095); // rear tyres: wider and stiffer
const FUEL_DENSITY = 0.74;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
// Simple mode corners with this much more grip than the tyre model gives
export const ARCADE_GRIP = 1.2;

export function magic(s) { return Math.sin(MF_C * Math.atan(MF_B * s)); }

function interpTorque(curve, rpm) {
  if (rpm <= curve[0][0]) return curve[0][1] * Math.max(0.3, rpm / curve[0][0]);
  for (let i = 1; i < curve.length; i++) {
    if (rpm <= curve[i][0]) {
      const a = curve[i - 1], b = curve[i];
      return a[1] + (b[1] - a[1]) * (rpm - a[0]) / (b[0] - a[0]);
    }
  }
  return curve[curve.length - 1][1];
}

// Ground effect: peak at the optimum ride height, gentle loss when high,
// sudden stall when the floor gets too close to the road.
export function groundEffect(h, hOpt) {
  if (h < hOpt * 0.45) return clamp(0.55 + (h / (hOpt * 0.45)) * 0.35, 0.45, 0.9);
  const x = (h - hOpt) / hOpt;
  return x < 0 ? 1 - x * x * 0.6 : Math.exp(-x * x * 0.55);
}

// Converts a car definition + setup sheet into simulation parameters.
export function buildParams(car, setup) {
  const p = {};
  p.car = car;
  p.massDry = car.mass;
  p.wb = car.wheelbase;
  p.fw = car.frontWeight;
  p.a = p.wb * (1 - p.fw); // CG -> front axle
  p.b = p.wb * p.fw;       // CG -> rear axle
  p.trackF = car.trackF; p.trackR = car.trackR;
  p.R = car.wheelRadius;
  p.Iw = car.wheelInertia;
  p.yawRadius = car.yawRadius;
  const avgRide = (setup.rideF + setup.rideR) / 2000;
  p.cgH = car.cgHeight + (avgRide - car.aero.hOpt) * 0.9;
  p.rideF = setup.rideF / 1000; p.rideR = setup.rideR / 1000;
  p.springF = setup.springF; p.springR = setup.springR;
  // Roll-stiffness distribution from anti-roll bars and springs.
  const rollF = (setup.arbF * 9 + setup.springF * 0.5) * car.trackF ** 2, rollR = (setup.arbR * 7.5 + setup.springR * 0.5) * car.trackR ** 2;
  p.rsdF = clamp(rollF / (rollF + rollR), 0.3, 0.75);
  // Aero
  const ae = car.aero;
  p.aero = ae;
  p.frontWing = setup.frontWing; p.rearWing = setup.rearWing;
  p.clF = ae.clF0 + ae.kF * setup.frontWing;
  p.clRwing = ae.kR * setup.rearWing;
  p.clR = ae.clR0 + p.clRwing;
  p.cdA = ae.cd0 + ae.kdF * setup.frontWing + ae.kdR * setup.rearWing;
  p.floor = ae.floor; p.hOpt = ae.hOpt;
  // Drivetrain
  p.engine = car.engine;
  p.ev = car.engine.type === 'ev';
  p.final = car.finalDrive * (1 + (setup.finalDrive || 0) / 100);
  p.gears = car.gears.slice();
  p.shiftTime = car.shiftTime;
  p.eff = car.efficiency;
  p.drive = car.drivetrain;
  p.frontSplit = car.drivetrain === 'AWD' ? car.awdFront : car.drivetrain === 'FWD' ? 1 : 0;
  p.diffPower = setup.diffPower / 100; p.diffCoast = setup.diffCoast / 100; p.preload = setup.preload;
  p.powerW = car.powerKw * 1000;
  // Brakes
  p.brakeTorque = car.brakeTorque * setup.brakePressure / 100;
  p.bias = setup.brakeBias / 100;
  // Tyres
  p.compound = COMPOUNDS[setup.compound] || COMPOUNDS.medium;
  p.gripScale = car.gripScale;
  const pres = (x) => clamp(1 - 0.011 * (x - 24.5) ** 2, 0.85, 1.0);
  p.pressF = pres(setup.pressureF); p.pressR = pres(setup.pressureR);
  p.pressHeatF = 1 + (24.5 - setup.pressureF) * 0.03; p.pressHeatR = 1 + (24.5 - setup.pressureR) * 0.03;
  const camLat = (c) => 0.965 + 0.022 * Math.min(Math.abs(c), 3.5) - 0.045 * Math.max(0, Math.abs(c) - 3.5);
  const camLong = (c) => 1.02 - 0.012 * Math.abs(c);
  p.camLatF = camLat(setup.camberF); p.camLatR = camLat(setup.camberR);
  p.camLongF = camLong(setup.camberF); p.camLongR = camLong(setup.camberR);
  p.camWearF = 1 + 0.07 * (Math.abs(setup.camberF) - 2); p.camWearR = 1 + 0.07 * (Math.abs(setup.camberR) - 2);
  p.camF = Math.abs(setup.camberF); p.camR = Math.abs(setup.camberR);
  // Suspension: wheel rates (N/m), anti-roll bars, dampers, tyre spring, geometry
  const sg = car.susp || {};
  p.mu = sg.unsprung ?? 42;
  p.kF = setup.springF * 1000; p.kR = setup.springR * 1000;
  p.karbF = setup.arbF * 9000; p.karbR = setup.arbR * 7500; // rear bars are thinner per click
  p.kt = 320000; p.ct = 400;
  p.rcF = sg.rcF ?? 0.05; p.rcR = sg.rcR ?? 0.08;
  p.antiDive = sg.antiDive ?? 0.25; p.antiSquat = sg.antiSquat ?? 0.3;
  p.camberGain = sg.camberGain ?? 0.55;
  p.bumpTravel = sg.bumpTravel ?? 0.045; p.droop = sg.droop ?? 0.07;
  // damper clicks -> damping ratio of the corner (bump ~0.055 per click, rebound ~0.09)
  const msC = (car.mass + (setup.fuel || 0) * FUEL_DENSITY - 4 * p.mu);
  const cornF = msC * p.fw / 2, cornR = msC * (1 - p.fw) / 2;
  const crit = (k, m) => 2 * Math.sqrt(k * m);
  p.cbF = crit(p.kF, cornF) * 0.055 * (setup.bumpF ?? 6); p.cbR = crit(p.kR, cornR) * 0.055 * (setup.bumpR ?? 6);
  p.crF = crit(p.kF, cornF) * 0.09 * (setup.reboundF ?? 7); p.crR = crit(p.kR, cornR) * 0.09 * (setup.reboundR ?? 7);
  p.fuel0 = (setup.fuel || 0) * FUEL_DENSITY;
  p.steerLock = 0.42;
  p.rearGrip = car.rearGrip || (car.drivetrain === 'AWD' && car.frontWeight > 0.5 ? 1.02 : 1.07); // wider rear rubber
  return p;
}

const WHEEL_NAMES = ['FL', 'FR', 'RL', 'RR'];
// Points on the car's outline tested against the walls, as (forward, left)
// fractions of the half-length and half-width: corners, sides and nose/tail.
const CAR_OUTLINE = [1, 1, 1, -1, -1, 1, -1, -1, 1, 0, -1, 0, 0.45, 1, 0.45, -1, -0.45, 1, -0.45, -1];

// Work space of Vehicle.step(), which runs 240 times a second for every car: arrays
// made anew each time would keep the garbage collector busy.
const DRIVE = new Float64Array(4), BRAKE = new Float64Array(4), NORMAL = new Float64Array(2);
// torque through a limited-slip differential to wheels a and b
function differential(p, w, T, a, b) {
  const cap = p.preload + (T >= 0 ? p.diffPower : p.diffCoast) * Math.abs(T);
  const lock = clamp(160 * (w[a].omega - w[b].omega), -cap, cap);
  DRIVE[a] += T / 2 - lock / 2; DRIVE[b] += T / 2 + lock / 2;
}
// direction away from piece k of a wall, towards the track
function wallNormal(pts, k, side) {
  const dx = pts.x[k + 1] - pts.x[k], dz = pts.z[k + 1] - pts.z[k], l = Math.hypot(dx, dz) || 1;
  if (side > 0) { NORMAL[0] = -dz / l; NORMAL[1] = dx / l; } else { NORMAL[0] = dz / l; NORMAL[1] = -dx / l; }
}

export class Vehicle {
  constructor(car, setup, opts = {}) {
    this.car = car;
    this.setup = setup;
    this.p = buildParams(car, setup);
    this.opts = { abs: true, tc: true, esc: false, wet: 0, ambient: 22, damage: true, tyreWear: true, fuel: true, ...opts };
    const p = this.p;
    this.x = 0; this.z = 0; this.y = 0; this.yaw = 0;
    this.vx = 0; this.vz = 0; this.r = 0;
    this.u = 0; this.v = 0; this.speed = 0;
    this.axF = 0; this.ayL = 0; this.gLong = 0; this.gLat = 0;
    this.controls = { throttle: 0, brake: 0, steer: 0, handbrake: 0 };
    this.steerAngle = 0;
    this.gear = 1; this.targetGear = 1; this.shiftTimer = 0; this.rpm = p.ev ? 0 : p.engine.idle; this.limiter = 0;
    this.engineTorque = 0; this.power = 0;
    this.powerBoost = 1; // AI catch-up: scales engine output
    this.fuel = this.opts.fuel ? p.fuel0 : p.fuel0;
    this.damage = { front: 0, rear: 0, engine: 0, susp: 0 };
    this.damagePull = 0; // bent steering pulls toward the side that was hit
    this.tow = 0; this.drsOpen = false; this.drsAvailable = false;
    this.downforceF = 0; this.downforceR = 0; this.drag = 0; this.cdA = p.cdA; this.clA = 0;
    this.rideHF = p.rideF; this.rideHR = p.rideR; this.bottoming = 0;
    this.brakeTemp = [this.opts.ambient + 200, this.opts.ambient + 200];
    this.absActive = false; this.tcActive = false; this.escActive = false;
    this.wheels = [0, 1, 2, 3].map((i) => ({
      name: WHEEL_NAMES[i],
      front: i < 2, left: i % 2 === 0,
      pF: i < 2 ? p.a : -p.b,
      pL: (i % 2 === 0 ? 1 : -1) * (i < 2 ? p.trackF : p.trackR) / 2,
      omega: 0, angle: 0, steer: 0, fz: 0, fx: 0, fy: 0, kappa: 0, alpha: 0, slip: 0, slipPower: 0,
      temp: 82, core: 82, wear: 0, surface: SURF.ASPHALT, absScale: 1, rot: 0, lat: 0, offTrack: false,
      zRel: 0, travel: 0, camber: 0, roadRate: 0,
    }));
    this.tcScale = 1;
    this.q = { i: -1, t: 0, s: 0, lat: 0, y: 0, grade: 0 };
    this.trackIdx = -1;
    this.susp = { pitch: 0, roll: 0, heave: 0, bump: 0 };
    // vertical state, in the frame of the road tangent plane under the car:
    // body heave h (m, up), pitch th (rad, nose up), roll ph (rad, left side up),
    // wheel-centre heights zw, plus their rates. Zero = static equilibrium.
    this.vs = { h: 0, vh: 0, th: 0, vth: 0, ph: 0, vph: 0, zw: [0, 0, 0, 0], vzw: [0, 0, 0, 0], road: [0, 0, 0, 0], curve: [0, 0, 0, 0], ft: [0, 0, 0, 0], fs: [0, 0, 0, 0], xs: [0, 0, 0, 0], init: false };
    this.plankDrag = 0;
    this.events = [];
    this.lastImpact = 0;
    this.time = 0;
    this.ghost = false;
    this.retired = false;
    this.reverseHold = 0;
  }

  get mass() { return this.p.massDry + this.fuel; }
  ratioOf(g) { const p = this.p; if (g === 0) return 0; if (g < 0) return -(p.ev ? 1 : 3.1) * p.final; return p.gears[g - 1] * p.final; }
  get gearRatio() { return this.ratioOf(this.gear); }

  place(x, z, yaw, y = 0) {
    this.x = x; this.z = z; this.yaw = yaw; this.y = y;
    this.vx = this.vz = this.r = 0;
    for (const w of this.wheels) w.omega = 0;
    this.trackIdx = -1;
    const vs = this.vs;
    vs.h = vs.vh = vs.th = vs.vth = vs.ph = vs.vph = 0;
    for (let i = 0; i < 4; i++) { vs.zw[i] = vs.vzw[i] = 0; vs.road[i] = 0; }
    vs.init = false;
    this.aySm = this.axSm = 0;
  }

  shift(dir) {
    const p = this.p;
    if (p.ev) { if (dir < 0 && this.speed < 1) this.gear = this.gear === 1 ? -1 : this.gear; else if (dir > 0 && this.gear === -1) this.gear = 1; return; }
    const g = this.shiftTimer > 0 ? this.targetGear : this.gear;
    let n = clamp(g + dir, -1, p.gears.length);
    if (n === g) return;
    if (n === -1 && this.u > 1) return; // no reverse while rolling forward
    // money-shift protection: refuse downshifts that would over-rev
    if (dir < 0 && n > 0) {
      const ratio = p.gears[n - 1] * p.final;
      const rpm = Math.abs(this.avgDrivenOmega()) * ratio * 60 / (2 * Math.PI);
      if (rpm > p.engine.limiter * 1.02) { this.events.push({ type: 'shiftDenied' }); return; }
    }
    this.targetGear = n;
    this.shiftTimer = n === 0 || g === 0 ? 0.02 : p.shiftTime;
    this.events.push({ type: 'shift', dir });
  }

  avgDrivenOmega() {
    const w = this.wheels, s = this.p.frontSplit;
    const front = (w[0].omega + w[1].omega) / 2, rear = (w[2].omega + w[3].omega) / 2;
    return s >= 1 ? front : s <= 0 ? rear : front * s + rear * (1 - s);
  }

  autoGearbox(dt) {
    const p = this.p, c = this.controls;
    if (p.ev) return;
    if (this.shiftTimer > 0) return;
    const red = p.engine.redline;
    if (this.gear > 0) {
      const driven = this.p.frontSplit > 0 ? 0.25 : 0.12;
      const spinning = this.wheels.some((w, i) => (p.frontSplit > 0 || i > 1) && w.kappa > driven * 2.4);
      if (this.rpm > red * 0.975 && this.gear < p.gears.length && !spinning) this.shift(1);
      else if (this.gear > 1) {
        // Judge downshifts on road speed, not just the driven wheels: a locked
        // rear (handbrake, brake lock-up) must not drop the box into first.
        const roadRpm = Math.abs(this.u) / p.R * p.gears[this.gear - 1] * p.final * 60 / (2 * Math.PI);
        const lowerRpm = Math.max(this.rpm, roadRpm) * p.gears[this.gear - 2] / p.gears[this.gear - 1];
        if ((lowerRpm < red * 0.82 && Math.max(this.rpm, roadRpm) < red * 0.5) || (c.brake > 0.2 && lowerRpm < red * 0.9)) this.shift(-1);
      }
    }
    if (this.gear === 0) this.shift(1);
  }

  step(dt, track) {
    const p = this.p, c = this.controls, o = this.opts;
    this.time += dt;
    const q = track.project(this.x, this.z, this.trackIdx, this.q);
    this.trackIdx = q.i;
    const mass = this.mass;
    const Iz = mass * p.yawRadius * p.yawRadius;

    const sinY = Math.sin(this.yaw), cosY = Math.cos(this.yaw);
    const fx = sinY, fz = cosY, lx = cosY, lz = -sinY;
    const u = this.vx * fx + this.vz * fz;
    const v = this.vx * lx + this.vz * lz;
    const speed = Math.hypot(this.vx, this.vz);
    this.u = u; this.v = v; this.speed = speed;

    // ---------------------------------------------------------- steering
    const steerTarget = clamp(c.steer, -1, 1) * p.steerLock + this.damage.susp * 0.005 * this.damagePull;
    const rate = 3.2 * dt;
    this.steerAngle += clamp(steerTarget - this.steerAngle, -rate, rate);
    const d = this.steerAngle, ack = 0.1 * Math.abs(d);
    // Ackermann: the inside front wheel turns more than the outside one
    this.wheels[0].steer = d > 0 ? d + ack : d + ack * 0.6;
    this.wheels[1].steer = d < 0 ? d - ack : d - ack * 0.6;
    this.wheels[2].steer = 0; this.wheels[3].steer = 0;

    // ---------------------------------------------------------- aerodynamics
    const qd = 0.5 * AIR_DENSITY * speed * speed;
    const ae = p.aero;
    // Ride height comes from the suspension state (springs compressed by aero
    // load, pitch under braking and acceleration, crests and compressions).
    const hF = this.rideHF, hR = this.rideHR;
    const geF = groundEffect(hF, p.hOpt), geR = groundEffect(hR, p.hOpt);
    const rake = clamp((hR - hF) * 3.5, -0.08, 0.1);
    const floorShare = 0.42 + rake;
    let drsCut = this.drsOpen ? 1 : 0;
    let clF = p.clF + p.floor * floorShare * geF;
    let clR = p.clR - drsCut * (p.clRwing * 0.8) + p.floor * (1 - floorShare) * geR;
    let cdA = p.cdA - drsCut * (ae.kdR * p.rearWing * 0.75 + ae.drsDrag);
    // damage, slipstream (tow) and dirty air
    clF *= 1 - 0.45 * this.damage.front; clR *= 1 - 0.3 * this.damage.rear;
    cdA *= 1 + 0.12 * (this.damage.front + this.damage.rear);
    const tow = this.tow;
    cdA *= 1 - 0.3 * tow; clF *= 1 - 0.28 * tow; clR *= 1 - 0.12 * tow;
    if (speed > 1) cdA *= 1 + 1.4 * (v / speed) ** 2; // yawed car presents more area
    cdA *= 1 + this.bottoming * 0.05;
    this.cdA = cdA; this.clA = clF + clR;
    this.downforceF = lerp(this.downforceF, qd * clF, 0.5);
    this.downforceR = lerp(this.downforceR, qd * clR, 0.5);
    this.drag = qd * cdA;

    // ---------------------------------------------------------- road under each tyre
    const w = this.wheels;
    const vs = this.vs;
    const nxT = track.nx[q.i], nzT = track.nz[q.i], txT = track.tx[q.i], tzT = track.tz[q.i];
    const vc = track.vcurvAt(q.s);
    let rough = 0;
    for (let i = 0; i < 4; i++) {
      const wh = w[i];
      const ox = fx * wh.pF + lx * wh.pL, oz = fz * wh.pF + lz * wh.pL;
      const lat = q.lat + ox * nxT + oz * nzT;
      const along = ox * txT + oz * tzT;
      wh.lat = lat;
      wh.surface = track.surfaceAt(q.i, lat, this.x + ox, this.z + oz);
      wh.offTrack = Math.abs(lat) > track.halfW + 0.1; // beyond the white line
      // height of the ground under this tyre relative to the road's tangent plane
      const curve = 0.5 * vc * along * along;
      const r = curve + track.surfaceHeight(wh.surface, q.s + along, lat, this.x + ox, this.z + oz);
      wh.roadRate = vs.init ? clamp((r - vs.road[i]) / dt, -2.5, 2.5) : 0;
      vs.road[i] = r; vs.curve[i] = curve;
      if (wh.surface !== SURF.ASPHALT) rough += Math.abs(wh.roadRate);
    }
    vs.init = true;
    this.susp.bump = Math.min(1.5, rough * 0.25);
    // ---------------------------------------------------------- suspension and tyre loads
    const vAlong = this.vx * txT + this.vz * tzT;
    this.suspend(dt, mass, vAlong * vAlong * vc);
    const fzNom = mass * G / 4;

    // ---------------------------------------------------------- drivetrain
    if (this.shiftTimer > 0) {
      this.shiftTimer -= dt;
      if (this.shiftTimer <= 0) { this.gear = this.targetGear; this.shiftTimer = 0; }
    }
    const ratio = this.gearRatio;
    const wDriven = this.avgDrivenOmega();
    let throttle = clamp(c.throttle, 0, 1);
    if (this.retired || (o.fuel && p.fuel0 > 0 && this.fuel <= 0)) throttle = 0;
    // ---------------------------------------------------------- stability control
    // Compares the yaw rate with what the front wheels are pointing at (neutral
    // steer, capped by the grip available). Only when the car rotates clearly
    // faster than that *and* the rear is sliding does it brake the outside front
    // wheel and trim the throttle, the way road-car ESC catches a slide; normal
    // cornering at the limit is left alone.
    let escBrake = 0, escWheel = -1, rearBrakeScale = 1, escYaw = 0;
    this.escActive = false;
    if (o.esc && u > 6 && !this.arcadeDrift) {
      const gripLat = p.compound.mu * p.gripScale * G * (1 + this.clA * 0.5 * AIR_DENSITY * u * u / (mass * G));
      const rMax = gripLat / u;
      // cornering brake control: the more of the grip a turn is using, the less
      // brake the rear axle gets, so braking into a corner does not step the tail out
      rearBrakeScale = 1 - 0.45 * clamp((Math.abs(u * this.r) / gripLat - 0.25) / 0.6, 0, 1);
      const rRef = clamp(u * this.steerAngle / p.wb, -rMax * 1.1, rMax * 1.1);
      const err = this.r - rRef;
      const beta = Math.atan2(v, Math.abs(u));
      // how fast the slide is growing, and whether the rear tyres are past
      // their peak while the fronts still have grip (a slide about to start)
      const betaRate = (beta - (this._betaPrev ?? beta)) / dt;
      this._betaPrev = beta;
      this._betaRate = (this._betaRate ?? 0) + (betaRate - (this._betaRate ?? 0)) * clamp(dt / 0.05, 0, 1);
      const satF = (this.wheels[0].slip + this.wheels[1].slip) / 2, satR = (this.wheels[2].slip + this.wheels[3].slip) / 2;
      const rearGoing = satR > 1.02 && satR > satF + 0.06;
      const growing = Math.sign(this._betaRate) === Math.sign(beta) && Math.abs(this._betaRate) > 0.06;
      let sliding = Math.abs(beta) > 0.07 || Math.abs(this.r) > rMax * 1.25 || (rearGoing && growing && Math.abs(beta) > 0.03);
      if (o.escDrift) {
        // A driver who is counter-steering (front wheels pointing into the
        // slide) or who just pulled the handbrake means it: let the car hold a
        // drift and step in only when it is turning into a spin.
        this._hbRecent = c.handbrake > 0.3 ? 0.8 : Math.max(0, (this._hbRecent || 0) - dt);
        // A drift is something the driver starts on purpose, with a handbrake
        // pull. It then lasts while the driver holds it, counter-steering or on the
        // throttle, and ends once the car is straight again. A slide that just
        // happens (a lift or a brake stab mid-corner, an over-correction) is not
        // a drift: the stability control catches it, whatever the steering does,
        // which is what stops the swing from one side to the other.
        if (this._hbRecent > 0 && u > 8) this._drift = true;
        if (this._drift) {
          if (Math.abs(beta) < 0.05) this._driftEnd = (this._driftEnd || 0) + dt; else this._driftEnd = 0;
          if (this._driftEnd > 0.35 || u < 5 || (!c.counter && c.throttle < 0.2 && this._hbRecent <= 0 && Math.abs(beta) > 0.35)) this._drift = false;
        }
        const counter = this._drift;
        // Drift limiter: in a handbrake drift, once the angle passes ~23 degrees
        // and is still opening, a yaw moment (as torque-vectoring would give)
        // checks the rotation, so a drift that counter-steer alone could no
        // longer hold does not turn into a spin. Stability control off: no limiter.
        if (this._drift && Math.abs(beta) > 0.4 && (growing || Math.abs(beta) > 0.6)) {
          escYaw = -Math.sign(this.r) * Iz * 8 * clamp((Math.abs(beta) - 0.4) / 0.25, 0, 1);
          this.escActive = true;
        }
        // ...but not past the angle the steering lock can still catch
        if (counter || this._hbRecent > 0) sliding = Math.abs(beta) > p.steerLock * 0.9 || (Math.abs(beta) > p.steerLock * 0.62 && growing);
        // ordinary cornering at the limit carries 5-6 degrees of body slip; leave that alone.
        // A quick key flick spins the nose faster than steady cornering for a
        // moment without any slide; braking a wheel then felt like the steering
        // going numb, so yaw rate alone only counts once the slide is growing.
        else sliding = Math.abs(beta) > 0.07 || (Math.abs(this.r) > rMax * 1.35 && growing && Math.abs(beta) > 0.03) || (rearGoing && growing && Math.abs(beta) > 0.035);
      }
      if (sliding && Math.abs(err) > 0.04 && Math.sign(err) === Math.sign(this.r)) {
        const k = clamp((Math.abs(err) - 0.04) * 3 + Math.max(0, Math.abs(beta) - 0.04) * 4 + (rearGoing ? (satR - 1) * 1.2 : 0), 0, 1);
        escWheel = err > 0 ? 1 : 0; // rotating left (+) -> brake front right, and vice versa
        // a slide beyond what counter-steer can hold gets a firmer correction
        escBrake = k * p.brakeTorque * (o.escDrift && Math.abs(beta) > p.steerLock * 0.62 ? 0.5 : 0.35);
        rearBrakeScale *= 1 - 0.85 * k; // free the rear tyres to grip sideways again
        throttle *= 1 - 0.7 * k;
        this.escActive = k > 0.05;
      }
    }
    let driveTorque = 0;
    const eng = p.engine;
    if (p.ev) {
      const wm = Math.abs(wDriven * ratio);
      this.rpm = wm * 60 / (2 * Math.PI);
      const maxT = Math.min(eng.maxTorque, p.powerW / Math.max(wm, 1));
      let T = throttle * maxT * (1 - this.damage.engine * 0.4) * this.powerBoost;
      if (throttle < 0.05 && this.u > 3 && this.gear > 0) T = -Math.min(eng.maxTorque * 0.22, p.powerW * 0.18 / Math.max(wm, 1)); // regen
      if (this.rpm > eng.limiter) T = Math.min(T, 0);
      this.engineTorque = T;
      driveTorque = T * ratio * p.eff;
      this.power = Math.max(0, T * wm);
    } else {
      const fromWheels = Math.abs(wDriven * ratio) * 60 / (2 * Math.PI);
      let rpm;
      let clutchSlip = false;
      if (this.gear === 0 || this.shiftTimer > 0) {
        const free = eng.idle + throttle * (eng.redline - eng.idle);
        const tr = this.ratioOf(this.targetGear);
        const target = this.shiftTimer > 0 && tr > 0 ? Math.abs(wDriven * tr) * 60 / (2 * Math.PI) : free;
        rpm = lerp(this.rpm, target, clamp(dt * (this.shiftTimer > 0 ? 28 : 6), 0, 1));
      } else {
        const launch = eng.idle + 2600 + throttle * 1500;
        if (fromWheels < eng.idle * 1.15 + throttle * 2600) {
          clutchSlip = true;
          rpm = Math.max(fromWheels, lerp(this.rpm, eng.idle + throttle * (launch - eng.idle), clamp(dt * 8, 0, 1)));
        } else rpm = fromWheels;
      }
      if (rpm >= eng.limiter) this.limiter = 0.07;
      if (this.limiter > 0) this.limiter -= dt;
      this.rpm = clamp(rpm, eng.idle * 0.8, eng.limiter + 150);
      let T = interpTorque(eng.torque, this.rpm) * throttle * (1 - this.damage.engine * 0.45) * this.powerBoost;
      T -= (1 - throttle) * eng.brake * (this.rpm / eng.redline);
      if (this.limiter > 0) T = -eng.brake * 0.6;
      if (this.gear === 0 || this.shiftTimer > 0) T = 0;
      if (clutchSlip && throttle < 0.05) T = Math.max(T, 0) + (this.gear > 0 ? 18 : 0); // idle creep
      this.engineTorque = T;
      driveTorque = T * ratio * p.eff;
      this.power = Math.max(0, T * this.rpm * 2 * Math.PI / 60);
      if (o.fuel && p.fuel0 > 0) this.fuel = Math.max(0, this.fuel - eng.fuelRate * (0.08 + throttle * this.rpm / eng.redline) * dt);
    }
    // Traction control trims torque when a driven wheel spins up
    this.tcActive = false;
    if (o.tc && driveTorque > 0) {
      let maxK = 0;
      for (let i = 0; i < 4; i++) if (p.frontSplit > 0 || i > 1) maxK = Math.max(maxK, w[i].kappa);
      let maxS = 0;
      for (let i = 0; i < 4; i++) if ((p.frontSplit > 0 || i > 1) && w[i].kappa > 0.03) maxS = Math.max(maxS, w[i].slip);
      // The player's car reacts to wheelspin only (as road-car traction control
      // does); cutting power because the rear is sideways made a drift snap
      // back the moment the rear tyres gripped. The AI keeps the stricter rule.
      // In a drift the player started (handbrake) the rear may spin up to hold
      // it; otherwise the player's car gets the same traction control as the AI.
      const drifting = o.escDrift && this._drift;
      const spinLimit = drifting ? KAPPA_PEAK * (c.counter ? 2.2 : 1.5) : KAPPA_PEAK * 1.15;
      if (maxK > spinLimit || (!drifting && maxS > 1.12)) { this.tcScale = Math.max(0.15, this.tcScale - dt * 9); this.tcActive = true; }
      else this.tcScale = Math.min(1, this.tcScale + dt * 3);
      driveTorque *= this.tcScale;
    } else this.tcScale = 1;
    // pulling the handbrake dips the clutch on the driven rear axle, as a
    // driver does for a handbrake turn, so the engine is not fighting it
    if (c.handbrake > 0.3) driveTorque *= 1 - clamp(c.handbrake, 0, 1) * (1 - p.frontSplit);
    // engine-braking control: a downshift must not lock the driven wheels
    if (driveTorque < 0 && (o.tc || o.esc)) {
      let minK = 0;
      for (let i = 0; i < 4; i++) if (p.frontSplit > 0 || i > 1) minK = Math.min(minK, w[i].kappa);
      if (minK < -KAPPA_PEAK * 0.8) driveTorque *= clamp(1 - (-minK - KAPPA_PEAK * 0.8) / (KAPPA_PEAK * 0.6), 0, 1);
    }

    const Tw = DRIVE; Tw[0] = Tw[1] = Tw[2] = Tw[3] = 0;
    const split = p.frontSplit;
    if (split > 0) differential(p, w, driveTorque * split, 0, 1);
    if (split < 1) differential(p, w, driveTorque * (1 - split), 2, 3);
    // Engine rotating inertia reflected through the gearbox
    const engI = this.gear !== 0 && this.shiftTimer <= 0 ? (eng.inertia || 0.1) * ratio * ratio : 0;

    // ---------------------------------------------------------- brakes
    const brake = clamp(c.brake, 0, 1);
    const bt = this.brakeTemp;
    const fadeF = bt[0] > 780 ? Math.max(0.6, 1 - (bt[0] - 780) * 0.0011) : bt[0] < 120 ? 0.92 : 1;
    const fadeR = bt[1] > 780 ? Math.max(0.6, 1 - (bt[1] - 780) * 0.0011) : bt[1] < 120 ? 0.92 : 1;
    const Tb = BRAKE;
    Tb[0] = Tb[1] = brake * p.brakeTorque * p.bias / 2 * fadeF;
    Tb[2] = Tb[3] = brake * p.brakeTorque * (1 - p.bias) / 2 * fadeR * rearBrakeScale;
    // Handbrake acts on the rear wheels directly, outside the ABS, so it can
    // lock them and swing the tail round like a real fly-off handbrake.
    const hbT = clamp(c.handbrake, 0, 1) * 4200;
    if (escWheel >= 0) Tb[escWheel] += escBrake;

    // ---------------------------------------------------------- tyres
    const comp = p.compound;
    const wet = o.wet;
    const baseMu = lerp(comp.mu, comp.wetMu, wet) * p.gripScale;
    let sumF = 0, sumL = 0, torque = 0, slipEnergy = 0;
    this.absActive = false;
    for (let i = 0; i < 4; i++) {
      const wh = w[i];
      const cs = Math.cos(wh.steer), sn = Math.sin(wh.steer);
      const vF = u - this.r * wh.pL, vL = v + this.r * wh.pF;
      const vxw = vF * cs + vL * sn;
      const vyw = -vF * sn + vL * cs;
      const vden = Math.max(Math.abs(vxw), 3);
      const kappa = (wh.omega * p.R - vxw) / vden;
      const tanA = vyw / Math.max(Math.abs(vxw), 0.8);
      const surf = SURFACES[SURF_NAMES[wh.surface]];
      // grip modifiers
      const dT = Math.abs(wh.temp - comp.tOpt);
      let tempF = dT <= comp.window ? 1 : Math.max(0.74, 1 - (dT - comp.window) * 0.0055);
      if (wh.temp < 45) tempF *= 0.94;
      const wearF = 1 - 0.32 * Math.pow(wh.wear, 1.6);
      const loadF = clamp(1 - 0.11 * (wh.fz / fzNom - 1), 0.72, 1.12);
      const pressF = (wh.front ? p.pressF : p.pressR * p.rearGrip);
      const mu = baseMu * surf.mu * tempF * wearF * loadF * pressF * (wh.surface === SURF.KERB ? lerp(1, 0.8, wet) : 1) * (1 - wet * 0.04);
      const longScale = wh.front ? p.camLongF : p.camLongR;
      const sx = kappa / KAPPA_PEAK, sy = tanA / (wh.front ? ALPHA_PEAK_F : ALPHA_PEAK_R);
      // Dynamic camber: static negative camber, minus the body roll the linkage
      // does not cancel. A wheel leaning into its side force (~3 deg) grips best;
      // one leaning away (the inside wheel in a corner) grips less.
      const eps = (wh.left ? -1 : 1) * (wh.front ? p.camF : p.camR) - vs.ph * 57.2958 * (1 - p.camberGain);
      wh.camber = eps;
      const lean = eps * clamp(-sy * 3, -1, 1);
      const latScale = lean >= 0 ? Math.max(0.9, 1.04 - 0.0028 * (lean - 3.2) ** 2) : Math.max(0.9, 1.0113 + 0.006 * lean);
      const s = Math.hypot(sx, sy);
      let Fx = 0, Fy = 0;
      if (s > 1e-6 && wh.fz > 0) {
        const Fm = mu * wh.fz * magic(s);
        Fx = Fm * (sx / s) * longScale;
        Fy = -Fm * (sy / s) * latScale;
      }
      // never push the tyre past zero lateral slip within one step (low-speed stability)
      const maxFy = (mass / 4) * Math.abs(vyw) / dt * 0.9;
      if (Math.abs(Fy) > maxFy) Fy = Math.sign(Fy) * maxFy;
      // rolling resistance along wheel heading (acts on the body, not the wheel spin)
      let rr = 0;
      if (Math.abs(vxw) > 0.05) rr = Math.sign(vxw) * Math.min((surf.crr + surf.drag * Math.abs(vxw)) * Math.max(wh.fz, fzNom * 0.6), (mass / 4) * Math.abs(vxw) / dt * 0.5);
      wh.kappa = kappa; wh.alpha = Math.atan(tanA); wh.fx = Fx; wh.fy = Fy; wh.slip = s;

      // ----- wheel spin (semi-implicit so it stays stable at any slip)
      let K = Math.abs(kappa) > 1e-4 ? Math.abs((Fx) / kappa) : mu * wh.fz * MF_C * MF_B / KAPPA_PEAK;
      K = Math.min(K, mu * wh.fz * MF_C * MF_B / KAPPA_PEAK);
      const kEff = K * p.R / vden;
      const driven = (i < 2 && split > 0) || (i >= 2 && split < 1);
      const I = p.Iw + (driven ? engI * (i < 2 ? split : 1 - split) / 2 : 0);
      const denom = 1 + dt * kEff * p.R / I;
      wh.omega += dt * (Tw[i] - Fx * p.R) / I / denom;
      // ABS modulates brake torque per wheel
      let tb = Tb[i];
      const tbHand = i > 1 ? hbT : 0;
      if (o.abs && tb > 0 && speed > 3) {
        // releases on longitudinal lock-up or when braking would push the
        // combined (braking + cornering) slip past the tyre's peak
        if (kappa < -KAPPA_PEAK * 1.05 || (s > 1.08 && kappa < -0.025)) { wh.absScale = Math.max(wh.fz < fzNom * 0.25 ? 0 : 0.15, wh.absScale - dt * 16); this.absActive = true; }
        else wh.absScale = Math.min(1, wh.absScale + dt * 7);
        tb *= wh.absScale;
      } else wh.absScale = 1;
      tb += tbHand;
      const bd = tb * dt / (I * denom);
      if (Math.abs(wh.omega) <= bd) wh.omega = 0; else wh.omega -= Math.sign(wh.omega) * bd;
      wh.rot += wh.omega * dt;

      // ----- forces into the body frame
      const bF = (Fx - rr) * cs - Fy * sn, bL = (Fx - rr) * sn + Fy * cs;
      sumF += bF; sumL += bL;
      torque += wh.pF * bL - wh.pL * bF;

      // ----- thermal model and wear
      const slipV = Math.hypot(wh.omega * p.R - vxw, vyw);
      const slipPower = Math.abs(Fx) * Math.abs(wh.omega * p.R - vxw) + Math.abs(Fy) * Math.abs(vyw);
      wh.slipPower = slipPower; wh.slipV = slipV;
      slipEnergy += slipPower;
      const heatScale = comp.heat * (wh.front ? p.pressHeatF : p.pressHeatR);
      const heat = slipPower * 1e-4 * heatScale + wh.fz * Math.abs(vxw) * 2.3e-6 * heatScale;
      const cool = (wh.temp - o.ambient) * (0.006 + 0.00034 * speed) * (1 + wet * 1.8);
      wh.temp += (heat - cool) * dt;
      wh.temp += (bt[i < 2 ? 0 : 1] - wh.temp) * 0.0018 * dt; // conduction from the brakes
      if (o.tyreWear) wh.wear = Math.min(1, wh.wear + slipPower * 1e-7 * comp.wear * (wh.front ? p.camWearF : p.camWearR) * (wh.surface === SURF.GRAVEL ? 3 : 1) * dt);
    }
    this.slipEnergy = slipEnergy;

    // brake temperatures (front pair, rear pair)
    for (let k = 0; k < 2; k++) {
      const a = k * 2;
      const work = (Tb[a] * w[a].absScale * Math.abs(w[a].omega) + Tb[a + 1] * w[a + 1].absScale * Math.abs(w[a + 1].omega)) / 2;
      bt[k] += (work * 4.6e-4 * (k === 0 ? 1 : 1.25) - (bt[k] - o.ambient) * (0.01 + 0.0012 * speed)) * dt;
    }

    // ---------------------------------------------------------- integrate
    let Fwx = sumF * fx + sumL * lx, Fwz = sumF * fz + sumL * lz;
    if (speed > 0.01) { const resist = this.drag + this.plankDrag; Fwx -= resist * this.vx / speed; Fwz -= resist * this.vz / speed; }
    // gravity along the slope
    Fwx -= mass * G * q.grade * track.tx[q.i];
    Fwz -= mass * G * q.grade * track.tz[q.i];
    const axw = Fwx / mass, azw = Fwz / mass;
    this.vx += axw * dt; this.vz += azw * dt;
    this.r += ((torque + escYaw) / Iz) * dt;
    // standstill: hold the car when braking with no drive
    if (speed < 0.4 && brake > 0.2 && throttle < 0.05) { this.vx *= 0.8; this.vz *= 0.8; this.r *= 0.8; }
    if (o.arcade) this.arcade(dt, mass);
    this.x += this.vx * dt; this.z += this.vz * dt;
    this.yaw += this.r * dt;
    this.y = Math.max(lerp(this.y, q.y, clamp(dt * 20, 0, 1)), q.y - 0.06); // never into a rising slope

    // felt accelerations (body frame) feed next step's load transfer
    const ax = axw * fx + azw * fz, ay = axw * lx + azw * lz;
    // light filter only: the suspension itself now provides the lag
    const k = clamp(dt / 0.015, 0, 1);
    this.axF += (clamp(ax, -60, 60) - this.axF) * k;
    this.ayL += (clamp(ay, -60, 60) - this.ayL) * k;
    this.gLong = this.axF / G; this.gLat = this.ayL / G;

    // body pose for rendering (renderer: pitch + = nose down, roll + = left side down)
    const su = this.susp;
    su.pitch = -vs.th; su.roll = -vs.ph; su.heave = vs.h;
    for (let i = 0; i < 4; i++) { w[i].zRel = vs.zw[i]; w[i].travel = vs.xs[i]; }

    this.collideBarriers(track, q);
  }

  // ---------------------------------------------------------- simple physics
  // "Simple" handling for the player. Engine, gearbox, brakes, aero, tyres and
  // collisions all still run as above; on top of that the car is steered
  // kinematically: it turns where the front wheels point (up to a generous grip
  // limit that still drops on grass and gravel), sideways sliding is soaked up
  // within a fraction of a second, so it cannot spin or fishtail, and a
  // handbrake tap starts a held drift that is steered with the arrow keys:
  // into the corner tightens it, straightening the wheel (or counter-steer) ends it.
  arcadeGrip(speed) {
    const p = this.p, w = this.wheels;
    let surf = 0;
    for (let i = 0; i < 4; i++) surf += SURFACES[SURF_NAMES[w[i].surface]].mu;
    surf = Math.min(1, surf / 4);
    const aero = 1 + 0.5 * AIR_DENSITY * (p.clF + p.clR + p.floor * 0.6) * speed * speed / (this.mass * G);
    // slow corners get more: that is where a street has to be turned into
    return (this.opts.street ? 1.12 : 1.06) * (1 + 0.45 * clamp(1 - (speed - 12) / 22, 0, 1)) * ARCADE_GRIP * p.compound.mu * p.gripScale * G * aero * surf * (1 - this.opts.wet * 0.25);
  }

  arcade(dt, mass) {
    const p = this.p, c = this.controls;
    const sinY = Math.sin(this.yaw), cosY = Math.cos(this.yaw);
    const u = this.vx * sinY + this.vz * cosY, v = this.vx * cosY - this.vz * sinY;
    const sp = Math.hypot(u, v);
    // nobody stays stuck: in sand, on grass or against a wall the car always creeps the way it is told to
    if (sp < 5 && c.throttle > 0.3 && this.gear !== 0) { const push = 3.4 * (1 - sp / 5) * c.throttle * (this.gear < 0 ? -1 : 1) * dt; this.vx += sinY * push; this.vz += cosY * push; }
    // turned front wheels drag; small left-right corrections at low speed must not eat the engine
    if (u > 1.5 && u < 28 && c.throttle > 0.3 && this.gear > 0) { const pull = 6 * (1 - u / 28) * Math.min(1, Math.abs(c.steerInput ?? c.steer) * 1.4) * c.throttle * dt; this.vx += sinY * pull; this.vz += cosY * pull; }
    if (sp < 1.5) { this.arcadeDrift = 0; this.lean = this.r; return; }
    const latCap = this.arcadeGrip(sp);
    // the driver's own input (the assisted c.steer is a fraction of full lock,
    // which at speed is only a small part of it)
    const steer = clamp(c.steerInput ?? c.steer, -1, 1);
    // ---- drift: begins with the handbrake at speed, held by steering into the turn
    if (!this.arcadeDrift && c.handbrake > 0.5 && u > 12 && (Math.abs(steer) > 0.15 || Math.abs(this.r) > 0.15)) {
      this.arcadeDrift = Math.sign(steer || this.r);
      this.arcadeHold = 0;
    }
    // while the handbrake is held the drift goes whichever way the driver steers
    // (the key may still be unwinding from the last turn when it is pulled)
    if (this.arcadeDrift && c.handbrake > 0.5 && Math.abs(steer) > 0.3) this.arcadeDrift = Math.sign(steer);
    // While drifting the keys steer the slide: no key holds a medium arc, the
    // key into the corner tightens it and the other key opens it out. Holding
    // that one for a while (counter-steer), lifting off for about a second,
    // braking or slowing right down ends the drift.
    if (this.arcadeDrift) {
      const dir = this.arcadeDrift;
      const into = clamp(steer * dir * 1.25, -1, 1); // 1 = steering hard into the corner
      this.arcadeHold = into < -0.45 && c.handbrake < 0.5 ? this.arcadeHold + dt : 0;
      this.arcadeLift = c.throttle < 0.15 && c.handbrake < 0.5 ? (this.arcadeLift || 0) + dt : 0;
      if (this.arcadeHold > 0.6 || this.arcadeLift > 1 || u < 8 || c.brake > 0.6) { this.arcadeDrift = 0; this.arcadeExit = 0.45; }
    }
    if (this.arcadeDrift) {
      const dir = this.arcadeDrift;
      const into = clamp(steer * dir * 1.25, -1, 1);
      const omega = dir * latCap / sp * (0.6 + (into > 0 ? 0.4 : 0.45) * into);
      const course = Math.atan2(this.vx, this.vz) + omega * dt;
      // throttle holds speed; lifting, the handbrake or the brake scrubs it off
      const scrub = 1.2 + 2.5 * (1 - c.throttle) + 6 * c.handbrake + 10 * c.brake;
      const nsp = Math.max(0, sp + (c.throttle * 1.5 - scrub) * dt);
      this.vx = Math.sin(course) * nsp; this.vz = Math.cos(course) * nsp;
      // the nose points into the turn by the drift angle
      const angle = 0.32 + 0.14 * into;
      let err = course + dir * angle - this.yaw;
      err = Math.atan2(Math.sin(err), Math.cos(err));
      this.r += (omega + err * 5 - this.r) * Math.min(1, dt * 12);
      return;
    }
    // ---- grip driving: yaw rate follows the front wheels, capped by the grip
    const rKin = u * Math.tan(this.steerAngle) / p.wb;
    const rCap = latCap / Math.max(sp, 3);
    let rT = clamp(rKin, -rCap, rCap);
    // coming out of a drift the wheels are still counter-steered: straighten the
    // nose onto the direction of travel first instead of turning toward the outside
    if (this.arcadeExit > 0) {
      this.arcadeExit -= dt;
      let e = Math.atan2(this.vx, this.vz) - this.yaw;
      e = Math.atan2(Math.sin(e), Math.cos(e));
      const w = clamp(this.arcadeExit / 0.45, 0, 1);
      rT = rT * (1 - w) + clamp(e * 6, -rCap * 1.5, rCap * 1.5) * w;
    }
    // street (Free Roam): the car has weight. It leans into a turn over a moment instead of
    // at once, and its tail drifts out a little before the tyres take hold
    const street = this.opts.street;
    if (street) { const gap = this.r - (this.lean ?? this.r), w = this.r - gap * (Math.abs(gap) > 0.5 ? Math.exp(-dt * 60) : 1), k = Math.abs(rT) > Math.abs(w) ? 10.5 - Math.min(2.5, sp * 0.05) : 10; this.lean = w + (rT - w) * Math.min(1, dt * k); this.r += (this.lean - this.r) * Math.min(1, dt * 22); } else this.r += (rT - this.r) * Math.min(1, dt * 10);
    // (eased: more braking than the tyres have, when the unseen co-driver asks for it)
    // sideways velocity decays quickly; the speed it carried is mostly kept
    const vNew = v * Math.exp(-dt * (Math.abs(u) > 3 ? (street ? 4.6 : 7) : 3));
    const eased = c.slow > 0 && u > 5 ? Math.max(0, 1 - c.slow * dt / sp) : 1, uNew = eased * Math.sign(u || 1) * Math.sqrt(u * u + 0.9 * (v * v - vNew * vNew));
    this.vx = uNew * sinY + vNew * cosY;
    this.vz = uNew * cosY - vNew * sinY;
  }

  // Sprung body on four suspension corners, two sub-steps per physics step.
  // aRoad is the vertical acceleration of the road under the car (u^2 * d2y/ds2):
  // positive in a compression (more load), negative over a crest (less).
  suspend(dt, mass, aRoad) {
    const p = this.p, vs = this.vs, w = this.wheels;
    const mu = p.mu, ms = mass - 4 * mu;
    const gEff = G + aRoad;
    // sprung-mass CG height (the car's CG height includes the low wheels)
    const hs = (mass * p.cgH - 4 * mu * p.R) / ms;
    const tAvg = (p.trackF + p.trackR) / 2;
    const Iroll = ms * (0.36 * tAvg) ** 2, Ipitch = ms * (0.5 * p.wb) ** 2;
    const ax = this.axF, ay = this.ayL;
    // the linkages react to the tyre forces, which build over the tyre's
    // relaxation length: use a smoothed lateral g for the geometric transfer
    this.aySm = (this.aySm ?? 0) + (ay - (this.aySm ?? 0)) * clamp(dt / 0.03, 0, 1);
    this.axSm = (this.axSm ?? 0) + (ax - (this.axSm ?? 0)) * clamp(dt / 0.03, 0, 1);
    const anti = ax < 0 ? p.antiDive : p.antiSquat;
    const hra = (p.rcF * p.b + p.rcR * p.a) / p.wb; // roll axis height under the CG
    // inertia of the body about its roll axis / pitch centre; the rest of the
    // transfer goes through the linkages instantly (added to the loads below)
    const Mroll = ms * ay * (hs - hra);
    const Mpitch = (1 - anti) * ms * ax * hs;
    const Fs0F = ms * G * p.fw / 2, Fs0R = ms * G * (1 - p.fw) / 2;
    const DFf = this.downforceF, DFr = this.downforceR;
    const fs = vs.fs, xs = vs.xs, ft = vs.ft;
    const tyreF = this._tyreF || (this._tyreF = [0, 0, 0, 0]);
    tyreF[0] = tyreF[1] = tyreF[2] = tyreF[3] = 0;
    let plank = 0;
    const n = 2, h = dt / n;
    for (let sub = 0; sub < n; sub++) {
      // ---- suspension forces at each corner (compression x > 0)
      for (let i = 0; i < 4; i++) {
        const wh = w[i], front = i < 2;
        const zb = vs.h + vs.th * wh.pF + vs.ph * wh.pL;
        const vzb = vs.vh + vs.vth * wh.pF + vs.vph * wh.pL;
        const x = vs.zw[i] - zb, xd = vs.vzw[i] - vzb;
        let F = Math.max(0, (front ? Fs0F : Fs0R) + (front ? p.kF : p.kR) * x);
        const over = x - p.bumpTravel;
        if (over > 0) F += 4e5 * over + 3e7 * over * over; // progressive bump stop
        if (x < -p.droop) F += 3e5 * (x + p.droop);         // droop limiter: wheel hangs from the car
        // two-rate damper: firm at low shaft speed (platform), softer over bumps
        const c = xd > 0 ? (front ? p.cbF : p.cbR) : (front ? p.crF : p.crR);
        const av = Math.abs(xd);
        F += Math.sign(xd) * (av < 0.1 ? c * av : c * 0.1 + c * 0.45 * (av - 0.1));
        fs[i] = F; xs[i] = x;
      }
      // anti-roll bars push the more compressed side up harder
      const aF = p.karbF * (xs[0] - xs[1]), aR = p.karbR * (xs[2] - xs[3]);
      fs[0] += aF; fs[1] -= aF; fs[2] += aR; fs[3] -= aR;
      // ---- tyres and unsprung wheels
      let Fb = 0, Mp = 0, Mr = 0;
      for (let i = 0; i < 4; i++) {
        const wh = w[i];
        const st0 = ((i < 2 ? Fs0F : Fs0R) + mu * G) / p.kt; // static tyre squash
        const defl = vs.road[i] - vs.zw[i] + st0;
        let Ft = 0;
        if (defl > 0) Ft = Math.max(0, p.kt * defl + p.ct * (wh.roadRate - vs.vzw[i]));
        ft[i] = Ft;
        tyreF[i] += Ft / n;
        vs.vzw[i] += ((Ft - fs[i]) / mu - gEff) * h;
        vs.zw[i] += vs.vzw[i] * h;
        Fb += fs[i]; Mp += fs[i] * wh.pF; Mr += fs[i] * wh.pL;
      }
      // ---- floor (plank) striking the road when the car bottoms out
      const clrF = p.rideF + vs.h + vs.th * p.a - (vs.curve[0] + vs.curve[1]) / 2;
      const clrR = p.rideR + vs.h - vs.th * p.b - (vs.curve[2] + vs.curve[3]) / 2;
      let pF = 0, pR = 0;
      if (clrF < 0.004) pF = 6e5 * (0.004 - clrF) + Math.max(0, -(vs.vh + vs.vth * p.a)) * 4000;
      if (clrR < 0.004) pR = 6e5 * (0.004 - clrR) + Math.max(0, -(vs.vh - vs.vth * p.b)) * 4000;
      Fb += pF + pR; Mp += pF * p.a - pR * p.b; plank += (pF + pR) / n;
      // ---- sprung body
      vs.vh += ((Fb - DFf - DFr) / ms - gEff) * h;
      vs.vth += (Mp - DFf * p.a + DFr * p.b + Mpitch) / Ipitch * h;
      vs.vph += (Mr + Mroll) / Iroll * h;
      vs.h += vs.vh * h; vs.th += vs.vth * h; vs.ph += vs.vph * h;
    }
    // keep things sane if a car is launched (crests, big kerb strikes)
    vs.h = clamp(vs.h, -0.2, 1.2); vs.th = clamp(vs.th, -0.35, 0.35); vs.ph = clamp(vs.ph, -0.35, 0.35);
    this.plankDrag = plank * 0.35; // skid blocks scraping the asphalt
    // ---- ride height seen by the floor and wings
    this.rideHF = p.rideF + vs.h + vs.th * p.a - (vs.curve[0] + vs.curve[1]) / 2;
    this.rideHR = p.rideR + vs.h - vs.th * p.b - (vs.curve[2] + vs.curve[3]) / 2;
    this.bottoming = Math.max(0, 0.012 - Math.min(this.rideHF, this.rideHR)) / 0.012;
    // ---- tyre loads: elastic (through the springs, above) + geometric (through
    // the roll centres and anti-dive/anti-squat links) + unsprung mass transfer
    const dLong = (anti * ms * hs + 4 * mu * p.R) * this.axSm / p.wb;
    const dLatF = (ms * p.fw * p.rcF + 2 * mu * p.R) * this.aySm / p.trackF;
    const dLatR = (ms * (1 - p.fw) * p.rcR + 2 * mu * p.R) * this.aySm / p.trackR;
    const geo0 = -dLong / 2 - dLatF, geo1 = -dLong / 2 + dLatF, geo2 = dLong / 2 - dLatR, geo3 = dLong / 2 + dLatR;
    w[0].fz = tyreF[0] > 0 ? Math.max(0, tyreF[0] + geo0) : 0;
    w[1].fz = tyreF[1] > 0 ? Math.max(0, tyreF[1] + geo1) : 0;
    w[2].fz = tyreF[2] > 0 ? Math.max(0, tyreF[2] + geo2) : 0;
    w[3].fz = tyreF[3] > 0 ? Math.max(0, tyreF[3] + geo3) : 0;
  }

  // Barrier collision against the real wall lines (the same polylines the
  // renderer draws): the car's outline is tested against each wall segment and
  // every wall vertex against the car's box, so the ends of run-off areas, the
  // pit wall and the inside of curved walls all stop the car instead of letting
  // it slip past or teleporting it sideways. Contacts are solved with
  // sequential impulses: restitution and friction depend on the wall type and
  // the impact speed, and the full yaw inertia is used so a corner hit turns
  // the car the way it would in reality.
  collideBarriers(track, q) {
    if (q.i < 0 || (!track.barrierFace && !track.contacts)) return; // test tracks without walls
    const p = this.p, car = this.car;
    const hl = car.dims.length / 2, hw = car.dims.width / 2;
    const sinY = Math.sin(this.yaw), cosY = Math.cos(this.yaw);
    const fX = sinY, fZ = cosY, lX = cosY, lZ = -sinY;
    const cx = this.x, cz = this.z;
    const N = track.N;
    const contacts = this._contacts || (this._contacts = []);
    contacts.length = 0;
    const pts = this._barPts || (this._barPts = { x: new Float64Array(12), z: new Float64Array(12), i: new Int32Array(12) });
    const outline = CAR_OUTLINE;
    if (track.contacts) track.contacts(this, contacts); // a city of solid boxes (roam/solids.js)
    else for (const side of [1, -1]) {
      // wall polyline around the car: samples q.i-5 .. q.i+6
      const K = 12;
      for (let k = 0; k < K; k++) {
        const i = (q.i - 5 + k + N) % N;
        const lat = track.barrierFace(i, side, this.inPit);
        pts.x[k] = track.px[i] + track.nx[i] * lat; pts.z[k] = track.pz[i] + track.nz[i] * lat; pts.i[k] = i;
      }
      // A wall far out on the inside of a tight curve can fold back on itself
      // (offset larger than the radius); those segments face the wrong way.
      const ok = this._segOk || (this._segOk = new Uint8Array(12));
      for (let k = 0; k < K - 1; k++) {
        const i = pts.i[k];
        ok[k] = (pts.x[k + 1] - pts.x[k]) * track.tx[i] + (pts.z[k + 1] - pts.z[k]) * track.tz[i] > 0.05 ? 1 : 0;
      }
      // (a) points of the car's outline that are beyond the wall
      for (let o = 0; o < outline.length; o += 2) {
        const ofx = outline[o] * hl, ofl = outline[o + 1] * hw;
        const Px = cx + fX * ofx + lX * ofl, Pz = cz + fZ * ofx + lZ * ofl;
        let best = Infinity, bk = -1, bt = 0, bQx = 0, bQz = 0;
        for (let k = 0; k < K - 1; k++) {
          if (!ok[k]) continue;
          const ax = pts.x[k], az = pts.z[k], dx = pts.x[k + 1] - ax, dz = pts.z[k + 1] - az;
          const L2 = dx * dx + dz * dz || 1e-9;
          let t = ((Px - ax) * dx + (Pz - az) * dz) / L2;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          const Qx = ax + dx * t, Qz = az + dz * t;
          const d2 = (Px - Qx) ** 2 + (Pz - Qz) ** 2;
          if (d2 < best) { best = d2; bk = k; bt = t; bQx = Qx; bQz = Qz; }
        }
        if (bk < 0) continue;
        // inward normal (towards the track); at a vertex use the mean of both segments
        let nX = 0, nZ = 0;
        const n = NORMAL; wallNormal(pts, bk, side);
        nX = n[0]; nZ = n[1];
        if (bt <= 0 && bk > 0 && ok[bk - 1]) { wallNormal(pts, bk - 1, side); nX += n[0]; nZ += n[1]; }
        else if (bt >= 1 && bk < K - 2 && ok[bk + 1]) { wallNormal(pts, bk + 1, side); nX += n[0]; nZ += n[1]; }
        const nl = Math.hypot(nX, nZ) || 1; nX /= nl; nZ /= nl;
        const sd = (Px - bQx) * nX + (Pz - bQz) * nZ;
        if (sd >= 0) continue;
        const d = Math.sqrt(best);
        // a car moves < 0.5 m per step: anything deeper is a different stretch of wall
        if (d > 2.5) continue;
        // push straight back onto the wall line
        let pnX = nX, pnZ = nZ;
        if (d > 1e-4) { pnX = (bQx - Px) / d; pnZ = (bQz - Pz) / d; }
        contacts.push({ x: Px, z: Pz, nx: pnX, nz: pnZ, depth: d, i: pts.i[bk], side });
      }
      // (b) wall corners poking into the side of the car (inside of curves,
      // ends of run-off areas)
      for (let k = 1; k < K - 1; k++) {
        if (!ok[k - 1] && !ok[k]) continue;
        const rx = pts.x[k] - cx, rz = pts.z[k] - cz;
        const lf = rx * fX + rz * fZ, ll = rx * lX + rz * lZ;
        if (Math.abs(lf) >= hl || Math.abs(ll) >= hw) continue;
        const pen = [hl - lf, hl + lf, hw - ll, hw + ll];
        let m = 0;
        for (let j = 1; j < 4; j++) if (pen[j] < pen[m]) m = j;
        // car must move away from the vertex: opposite to the face it is nearest
        const nrm = m === 0 ? [-fX, -fZ] : m === 1 ? [fX, fZ] : m === 2 ? [-lX, -lZ] : [lX, lZ];
        contacts.push({ x: pts.x[k], z: pts.z[k], nx: nrm[0], nz: nrm[1], depth: pen[m], i: pts.i[k], side });
      }
    }
    if (!contacts.length) return;
    // ---- separate (iterate so several contacts share the push)
    let sx = 0, sz = 0;
    for (let it = 0; it < 3; it++) {
      for (const c of contacts) {
        const cur = c.depth - (sx * c.nx + sz * c.nz);
        if (cur > 0) { sx += c.nx * cur; sz += c.nz * cur; }
      }
    }
    this.x += sx; this.z += sz;
    // ---- impulses
    const mass = this.mass, Iz = mass * p.yawRadius * p.yawRadius;
    let maxImpact = 0, maxScrape = 0, hitC = contacts[0], Jx = 0, Jz = 0;
    for (const c of contacts) {
      c.rx = c.x - cx; c.rz = c.z - cz;
      c.tx = -c.nz; c.tz = c.nx;
      const rn = c.rz * c.nx - c.rx * c.nz, rt = c.rz * c.tx - c.rx * c.tz;
      c.kn = 1 / mass + rn * rn / Iz; c.kt = 1 / mass + rt * rt / Iz;
      const vn = (this.vx + this.r * c.rz) * c.nx + (this.vz - this.r * c.rx) * c.nz;
      const kind = track.barrierKind(c.i, c.side);
      const a = Math.max(0, -vn);
      // crumpling bodywork: bouncy at parking speed, dead at crash speed
      c.e = kind === 'tyres' ? 0.06 + 0.2 * Math.exp(-a / 4) : kind === 'armco' ? 0.12 + 0.33 * Math.exp(-a / 6) : 0.1 + 0.3 * Math.exp(-a / 5);
      c.mu = kind === 'tyres' ? 0.7 : kind === 'armco' ? 0.35 : 0.5;
      c.target = a > 0.5 ? c.e * a : 0;
      c.jn = 0; c.jt = 0;
      if (a > maxImpact) { maxImpact = a; hitC = c; }
    }
    for (let it = 0; it < 6; it++) {
      for (const c of contacts) {
        const vn = (this.vx + this.r * c.rz) * c.nx + (this.vz - this.r * c.rx) * c.nz;
        let dj = (c.target - vn) / c.kn;
        const nj = Math.max(0, c.jn + dj); dj = nj - c.jn; c.jn = nj;
        this.applyImpulse(c, c.nx * dj, c.nz * dj, mass, Iz); Jx += c.nx * dj; Jz += c.nz * dj;
        const vt = (this.vx + this.r * c.rz) * c.tx + (this.vz - this.r * c.rx) * c.tz;
        let dt2 = -vt / c.kt;
        const tj = clamp(c.jt + dt2, -c.mu * c.jn, c.mu * c.jn); dt2 = tj - c.jt; c.jt = tj;
        this.applyImpulse(c, c.tx * dt2, c.tz * dt2, mass, Iz); Jx += c.tx * dt2; Jz += c.tz * dt2;
        if (it === 0) maxScrape = Math.max(maxScrape, Math.abs(vt));
      }
    }
    // the hit is low on the car (bumper/sill below the CG): it rocks the body
    const jF = Jx * fX + Jz * fZ, jL = Jx * lX + Jz * lZ, ms = mass - 4 * p.mu;
    this.vs.vph += jL * 0.06 / (ms * (0.36 * (p.trackF + p.trackR) / 2) ** 2);
    this.vs.vth += jF * 0.05 / (ms * (0.5 * p.wb) ** 2);
    if (maxImpact > 1.5) {
      const local = hitC.rx * lX + hitC.rz * lZ; // +left
      this.applyDamage(maxImpact, hitC.rx * fX + hitC.rz * fZ > 0, Math.sign(local) || 1);
    }
    this.events.push({ type: 'wall', speed: maxImpact, scrape: maxScrape, kind: track.barrierKind(hitC.i, hitC.side), x: hitC.x, z: hitC.z });
  }

  applyImpulse(c, jx, jz, mass, Iz) {
    this.vx += jx / mass; this.vz += jz / mass;
    this.r += (c.rz * jx - c.rx * jz) / Iz;
  }

  // Damage grows with the square of the impact speed above a threshold, so
  // scrapes and nudges cost nothing and only real crashes hurt the car.
  applyDamage(impact, frontHit, side = 0) {
    if (!this.opts.damage) return;
    const x = Math.max(0, impact - 6);
    const amt = Math.min(0.35, x * x * 0.0012);
    if (amt <= 0) return;
    if (frontHit) this.damage.front = Math.min(1, this.damage.front + amt);
    else this.damage.rear = Math.min(1, this.damage.rear + amt);
    this.damage.susp = Math.min(1, this.damage.susp + amt * 0.35);
    if (side) this.damagePull = side;
    if (impact > 20) this.damage.engine = Math.min(0.6, this.damage.engine + amt * 0.4);
  }

  totalDamage() { const d = this.damage; return Math.min(1, (d.front + d.rear + d.engine + d.susp) / 2.2); }

  // Put the car back on the circuit at distance s (used for recovery and grid).
  recover(track, s, lat = 0) {
    const pt = track.pointAt(s, lat);
    this.place(pt.x, pt.z, pt.heading, pt.y);
    this.steerAngle = 0; this.axF = this.ayL = 0;
    if (!this.p.ev) this.gear = 1;
  }
}
