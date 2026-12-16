// Vehicle dynamics: planar rigid body with four independently simulated
// wheels. Includes a combined-slip "magic formula" tyre, quasi-static load
// transfer, aerodynamic drag/downforce with ground effect, slipstream and DRS,
// engine + gearbox + limited-slip differentials, brakes with ABS and fade,
// tyre temperature/wear, fuel burn and barrier collisions.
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
  const rollF = setup.arbF * 9 + setup.springF * 0.25, rollR = setup.arbR * 9 + setup.springR * 0.25;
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
  p.fuel0 = (setup.fuel || 0) * FUEL_DENSITY;
  p.steerLock = 0.42;
  p.rearGrip = car.rearGrip || (car.drivetrain === 'AWD' && car.frontWeight > 0.5 ? 1.02 : 1.07); // wider rear rubber
  return p;
}

const WHEEL_NAMES = ['FL', 'FR', 'RL', 'RR'];

export class Vehicle {
  constructor(car, setup, opts = {}) {
    this.car = car;
    this.setup = setup;
    this.p = buildParams(car, setup);
    this.opts = { abs: true, tc: true, wet: 0, ambient: 22, damage: true, tyreWear: true, fuel: true, ...opts };
    const p = this.p;
    this.x = 0; this.z = 0; this.y = 0; this.yaw = 0;
    this.vx = 0; this.vz = 0; this.r = 0;
    this.u = 0; this.v = 0; this.speed = 0;
    this.axF = 0; this.ayL = 0; this.gLong = 0; this.gLat = 0;
    this.controls = { throttle: 0, brake: 0, steer: 0, handbrake: 0 };
    this.steerAngle = 0;
    this.gear = 1; this.targetGear = 1; this.shiftTimer = 0; this.rpm = p.ev ? 0 : p.engine.idle; this.limiter = 0;
    this.engineTorque = 0; this.power = 0;
    this.fuel = this.opts.fuel ? p.fuel0 : p.fuel0;
    this.damage = { front: 0, rear: 0, engine: 0, susp: 0 };
    this.tow = 0; this.drsOpen = false; this.drsAvailable = false;
    this.downforceF = 0; this.downforceR = 0; this.drag = 0; this.cdA = p.cdA; this.clA = 0;
    this.rideHF = p.rideF; this.rideHR = p.rideR; this.bottoming = 0;
    this.brakeTemp = [this.opts.ambient + 200, this.opts.ambient + 200];
    this.absActive = false; this.tcActive = false;
    this.wheels = [0, 1, 2, 3].map((i) => ({
      name: WHEEL_NAMES[i],
      front: i < 2, left: i % 2 === 0,
      pF: i < 2 ? p.a : -p.b,
      pL: (i % 2 === 0 ? 1 : -1) * (i < 2 ? p.trackF : p.trackR) / 2,
      omega: 0, angle: 0, steer: 0, fz: 0, fx: 0, fy: 0, kappa: 0, alpha: 0, slip: 0, slipPower: 0,
      temp: 82, core: 82, wear: 0, surface: SURF.ASPHALT, absScale: 1, rot: 0, lat: 0, offTrack: false,
    }));
    this.tcScale = 1;
    this.q = { i: -1, t: 0, s: 0, lat: 0, y: 0, grade: 0 };
    this.trackIdx = -1;
    this.susp = { pitch: 0, pv: 0, roll: 0, rv: 0, heave: 0, hv: 0, bump: 0 };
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
        const lowerRpm = this.rpm * p.gears[this.gear - 2] / p.gears[this.gear - 1];
        if ((lowerRpm < red * 0.82 && this.rpm < red * 0.5) || (c.brake > 0.2 && lowerRpm < red * 0.9)) this.shift(-1);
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
    const steerTarget = clamp(c.steer, -1, 1) * p.steerLock + this.damage.susp * 0.02;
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
    // Dynamic ride height: aero load compresses the springs, pitch moves the nose.
    const pitch = this.susp.pitch;
    const hF = p.rideF - this.downforceF / (p.springF * 2000) - pitch * p.a * 0.6;
    const hR = p.rideR - this.downforceR / (p.springR * 2000) + pitch * p.b * 0.6;
    this.rideHF = hF; this.rideHR = hR;
    this.bottoming = Math.max(0, 0.012 - Math.min(hF, hR)) / 0.012;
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

    // ---------------------------------------------------------- vertical loads
    const W = mass * G;
    const cgH = p.cgH;
    const longT = mass * this.axF * cgH / p.wb;
    let Ff = W * p.fw - longT + this.downforceF;
    let Fr = W * (1 - p.fw) + longT + this.downforceR;
    const latM = mass * this.ayL * cgH;
    const dF = latM * p.rsdF / p.trackF, dR = latM * (1 - p.rsdF) / p.trackR;
    const w = this.wheels;
    w[0].fz = Ff / 2 - dF; w[1].fz = Ff / 2 + dF;
    w[2].fz = Fr / 2 - dR; w[3].fz = Fr / 2 + dR;
    const fzNom = W / 4;

    // per-wheel surface
    let bump = 0;
    const nxT = track.nx[q.i], nzT = track.nz[q.i];
    for (const wh of w) {
      const wx = this.x + fx * wh.pF + lx * wh.pL, wz = this.z + fz * wh.pF + lz * wh.pL;
      const lat = q.lat + (wx - this.x) * nxT + (wz - this.z) * nzT;
      wh.lat = lat;
      wh.surface = track.surfaceAt(q.i, lat);
      wh.offTrack = Math.abs(lat) > track.halfW + 0.1; // beyond the white line
      const surf = SURFACES[SURF_NAMES[wh.surface]];
      if (surf.bump && speed > 2) {
        const phase = Math.sin((q.s + wh.pF) * (wh.surface === SURF.KERB ? 3.2 : 1.7) + wh.pL * 7) * surf.bump;
        const softness = 120 / (wh.front ? p.springF : p.springR);
        wh.fz *= 1 + phase * 0.22 / Math.sqrt(softness);
        bump += phase * Math.min(1, speed / 25);
      }
      wh.fz = Math.max(0, wh.fz);
    }
    this.susp.bump = bump * 0.25;

    // ---------------------------------------------------------- drivetrain
    if (this.shiftTimer > 0) {
      this.shiftTimer -= dt;
      if (this.shiftTimer <= 0) { this.gear = this.targetGear; this.shiftTimer = 0; }
    }
    const ratio = this.gearRatio;
    const wDriven = this.avgDrivenOmega();
    let throttle = clamp(c.throttle, 0, 1);
    if (this.retired || (o.fuel && p.fuel0 > 0 && this.fuel <= 0)) throttle = 0;
    let driveTorque = 0;
    const eng = p.engine;
    if (p.ev) {
      const wm = Math.abs(wDriven * ratio);
      this.rpm = wm * 60 / (2 * Math.PI);
      const maxT = Math.min(eng.maxTorque, p.powerW / Math.max(wm, 1));
      let T = throttle * maxT * (1 - this.damage.engine * 0.4);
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
      let T = interpTorque(eng.torque, this.rpm) * throttle * (1 - this.damage.engine * 0.45);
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
      if (maxK > KAPPA_PEAK * 1.15 || maxS > 1.12) { this.tcScale = Math.max(0.15, this.tcScale - dt * 9); this.tcActive = true; }
      else this.tcScale = Math.min(1, this.tcScale + dt * 3);
      driveTorque *= this.tcScale;
    } else this.tcScale = 1;

    const Tw = [0, 0, 0, 0];
    const split = p.frontSplit;
    const lsd = (T, a, b) => {
      const cap = p.preload + (T >= 0 ? p.diffPower : p.diffCoast) * Math.abs(T);
      const lock = clamp(160 * (w[a].omega - w[b].omega), -cap, cap);
      Tw[a] += T / 2 - lock / 2; Tw[b] += T / 2 + lock / 2;
    };
    if (split > 0) lsd(driveTorque * split, 0, 1);
    if (split < 1) lsd(driveTorque * (1 - split), 2, 3);
    // Engine rotating inertia reflected through the gearbox
    const engI = this.gear !== 0 && this.shiftTimer <= 0 ? (eng.inertia || 0.1) * ratio * ratio : 0;

    // ---------------------------------------------------------- brakes
    const brake = clamp(c.brake, 0, 1);
    const bt = this.brakeTemp;
    const fadeF = bt[0] > 780 ? Math.max(0.6, 1 - (bt[0] - 780) * 0.0011) : bt[0] < 120 ? 0.92 : 1;
    const fadeR = bt[1] > 780 ? Math.max(0.6, 1 - (bt[1] - 780) * 0.0011) : bt[1] < 120 ? 0.92 : 1;
    const Tb = [
      brake * p.brakeTorque * p.bias / 2 * fadeF, brake * p.brakeTorque * p.bias / 2 * fadeF,
      brake * p.brakeTorque * (1 - p.bias) / 2 * fadeR, brake * p.brakeTorque * (1 - p.bias) / 2 * fadeR,
    ];
    if (c.handbrake > 0) { Tb[2] += c.handbrake * 3500; Tb[3] += c.handbrake * 3500; }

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
      const latScale = wh.front ? p.camLatF : p.camLatR;
      const longScale = wh.front ? p.camLongF : p.camLongR;
      const sx = kappa / KAPPA_PEAK, sy = tanA / (wh.front ? ALPHA_PEAK_F : ALPHA_PEAK_R);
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
      if (Math.abs(vxw) > 0.05) rr = Math.sign(vxw) * Math.min(surf.crr * wh.fz, (mass / 4) * Math.abs(vxw) / dt * 0.5);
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
      if (o.abs && tb > 0 && speed > 3) {
        // releases on longitudinal lock-up or when braking would push the
        // combined (braking + cornering) slip past the tyre's peak
        if (kappa < -KAPPA_PEAK * 1.05 || (s > 1.08 && kappa < -0.025)) { wh.absScale = Math.max(0.15, wh.absScale - dt * 16); this.absActive = true; }
        else wh.absScale = Math.min(1, wh.absScale + dt * 7);
        tb *= wh.absScale;
      } else wh.absScale = 1;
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
    if (speed > 0.01) { Fwx -= this.drag * this.vx / speed; Fwz -= this.drag * this.vz / speed; }
    // gravity along the slope
    Fwx -= mass * G * q.grade * track.tx[q.i];
    Fwz -= mass * G * q.grade * track.tz[q.i];
    const axw = Fwx / mass, azw = Fwz / mass;
    this.vx += axw * dt; this.vz += azw * dt;
    this.r += (torque / Iz) * dt;
    // standstill: hold the car when braking with no drive
    if (speed < 0.4 && brake > 0.2 && throttle < 0.05) { this.vx *= 0.8; this.vz *= 0.8; this.r *= 0.8; }
    this.x += this.vx * dt; this.z += this.vz * dt;
    this.yaw += this.r * dt;
    this.y = lerp(this.y, q.y, clamp(dt * 20, 0, 1));

    // felt accelerations (body frame) feed next step's load transfer
    const ax = axw * fx + azw * fz, ay = axw * lx + azw * lz;
    const k = clamp(dt / 0.05, 0, 1);
    this.axF += (clamp(ax, -60, 60) - this.axF) * k;
    this.ayL += (clamp(ay, -60, 60) - this.ayL) * k;
    this.gLong = this.axF / G; this.gLat = this.ayL / G;

    // suspension visual (spring-damper on pitch, roll, heave)
    const s = this.susp;
    const stiff = 120 / ((p.springF + p.springR) / 2);
    const pitchT = -this.axF * 0.0016 * stiff, rollT = -this.ayL * 0.0021 * stiff * (1.3 - (this.setup.arbF + this.setup.arbR) / 22);
    const heaveT = -(this.downforceF + this.downforceR) / ((p.springF + p.springR) * 2000) + s.bump * 0.02;
    s.pv += ((pitchT - s.pitch) * 170 - s.pv * 15) * dt; s.pitch += s.pv * dt;
    s.rv += ((rollT - s.roll) * 150 - s.rv * 13) * dt; s.roll += s.rv * dt;
    s.hv += ((heaveT - s.heave) * 260 - s.hv * 18) * dt; s.heave += s.hv * dt;

    this.collideBarriers(track, q);
  }

  collideBarriers(track, q) {
    const p = this.p, car = this.car;
    const hl = car.dims.length / 2, hw = car.dims.width / 2;
    const sinY = Math.sin(this.yaw), cosY = Math.cos(this.yaw);
    const nx = track.nx[q.i], nz = track.nz[q.i];
    let worst = null;
    for (const [cf, cl] of [[hl, hw], [hl, -hw], [-hl, hw], [-hl, -hw]]) {
      const ox = sinY * cf + cosY * cl, oz = cosY * cf - sinY * cl;
      const lat = q.lat + ox * nx + oz * nz;
      const bar = track.barrierAt(q.i, lat, this.inPit);
      const pen = Math.abs(lat) - bar;
      if (pen > 0 && (!worst || pen > worst.pen)) worst = { pen, ox, oz, side: Math.sign(lat) };
    }
    if (!worst) return;
    const mass = this.mass, Iz = mass * p.yawRadius * p.yawRadius;
    // contact normal points back towards the track
    const n = [-nx * worst.side, -nz * worst.side];
    this.x += n[0] * worst.pen; this.z += n[1] * worst.pen;
    const rx = worst.ox, rz = worst.oz;
    // velocity of contact point: v + r x p  (yaw rate about +y)
    const cvx = this.vx + this.r * rz, cvz = this.vz - this.r * rx;
    const vn = cvx * n[0] + cvz * n[1];
    if (vn >= 0) return;
    const rn = rx * n[1] - rz * n[0];
    const e = 0.18;
    const j = -(1 + e) * vn / (1 / mass + (rn * rn) / Iz);
    // tangential friction impulse
    const tx = -n[1], tz = n[0];
    const vt = cvx * tx + cvz * tz;
    const rt = rx * tz - rz * tx;
    let jt = -vt / (1 / mass + (rt * rt) / Iz);
    jt = clamp(jt, -0.35 * j, 0.35 * j);
    const ix = n[0] * j + tx * jt, iz = n[1] * j + tz * jt;
    this.vx += ix / mass; this.vz += iz / mass;
    this.r -= (rx * iz - rz * ix) / Iz;
    const impact = -vn;
    if (impact > 1.5) this.applyDamage(impact, worst.ox * Math.sin(this.yaw) + worst.oz * Math.cos(this.yaw) > 0);
    this.events.push({ type: 'wall', speed: impact, x: this.x + rx, z: this.z + rz });
  }

  applyDamage(impact, frontHit) {
    if (!this.opts.damage) return;
    const amt = Math.max(0, impact - 3) * 0.018;
    if (frontHit) this.damage.front = Math.min(1, this.damage.front + amt);
    else this.damage.rear = Math.min(1, this.damage.rear + amt);
    this.damage.susp = Math.min(1, this.damage.susp + amt * 0.4);
    if (impact > 14) this.damage.engine = Math.min(1, this.damage.engine + amt * 0.5);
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
