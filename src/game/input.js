// Keyboard + gamepad input and the driver-assist layer that turns raw input
// into pedal/steering commands for the vehicle model.
import { G } from '../core/data.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const approach = (v, t, up, down, dt) => (t > v ? Math.min(t, v + up * dt) : Math.max(t, v - down * dt));

export class Input {
  constructor(settings) {
    this.settings = settings;
    this.keys = new Set();
    this.raw = { throttle: 0, brake: 0, steer: 0, handbrake: 0 };
    this.analog = false;
    this.handlers = {};
    this.padPrev = [];
    this.lookBack = false;
    this.pad = null;
    this.axisMoved = new Set(); // pedal axes report 0 until first touched
    this.rumbleUntil = 0;
    window.addEventListener('keydown', (e) => {
      const k = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(k)) e.preventDefault();
      if (!e.repeat) this.action(k);
      this.keys.add(k);
      this.analog = false;
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
  }

  on(name, fn) { this.handlers[name] = fn; }
  emit(name) { if (this.handlers[name]) this.handlers[name](); }

  action(code) {
    const map = {
      KeyE: 'shiftUp', ShiftRight: 'shiftUp', KeyQ: 'shiftDown', ControlRight: 'shiftDown', ShiftLeft: 'shiftUp', ControlLeft: 'shiftDown',
      KeyC: 'camera', Escape: 'pause', KeyP: 'pit', KeyR: 'reset', KeyF: 'drs', KeyM: this.handlers.map ? 'map' : 'mute', KeyK: 'mute', Tab: 'tower', KeyH: 'help', KeyV: 'camera', KeyI: 'stats', KeyO: 'photo', KeyN: 'music',
    };
    if (map[code]) this.emit(map[code]);
  }

  has(...codes) { return codes.some((c) => this.keys.has(c)); }

  // Pedal value 0..1 from a bound axis ({ kind:'axis', index, rest, full }) or a
  // button / trigger (default: the standard-layout trigger).
  pedal(pad, bind, defButton) {
    if (bind && bind.kind === 'axis') {
      const a = pad.axes[bind.index];
      if (a == null) return 0;
      if (a !== 0) this.axisMoved.add(bind.index);
      if (!this.axisMoved.has(bind.index)) return 0;
      const t = (a - bind.rest) / ((bind.full - bind.rest) || 1);
      return clamp((t - 0.03) / 0.95, 0, 1);
    }
    const i = bind && bind.kind === 'button' ? bind.index : defButton;
    return pad.buttons[i] ? pad.buttons[i].value : 0;
  }

  // Controller vibration: strong = low-frequency motor, weak = high-frequency.
  rumble(strong, weak, ms) {
    const act = this.pad && this.pad.vibrationActuator;
    if (!act || !act.playEffect || this.settings.rumble === false) return;
    const now = performance.now();
    if (now < this.rumbleUntil && strong < 0.6) return;
    this.rumbleUntil = now + ms * 0.8;
    act.playEffect('dual-rumble', { duration: ms, strongMagnitude: clamp(strong, 0, 1), weakMagnitude: clamp(weak, 0, 1) }).catch(() => {});
  }

  // easy: Simple physics, where the car cannot fishtail: full lock comes sooner, but at speed
  // the wheel still has weight, so a tap is a lane change and not a swerve
  update(dt, speed, easy = false) {
    const s = this.settings;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && Array.from(pads).find((p) => p && p.connected);
    let thr = 0, brk = 0, str = 0, hb = 0;
    this.pad = pad || null;
    if (pad) {
      const b = s.bindings || {};
      const dz = s.deadzone ?? 0.08;
      const st = b.steer || { index: 0, invert: false };
      let x = pad.axes[st.index] || 0;
      if (st.invert) x = -x;
      x = Math.abs(x) < dz ? 0 : Math.sign(x) * (Math.abs(x) - dz) / (1 - dz);
      const rt = this.pedal(pad, b.throttle, 7), lt = this.pedal(pad, b.brake, 6);
      if (Math.abs(x) > 0 || rt > 0.02 || lt > 0.02) this.analog = true;
      if (this.analog) {
        // steering curve: 1 = linear (wheels), higher = finer control near centre (sticks)
        str = -Math.sign(x) * Math.pow(Math.abs(x), s.steerCurve ?? 1.5) * (s.sensitivity || 1);
        thr = rt; brk = lt; hb = pad.buttons[1]?.pressed ? 1 : 0;
      }
      const btn = (i, name) => { const p = !!pad.buttons[i]?.pressed; if (p && !this.padPrev[i]) this.emit(name); this.padPrev[i] = p; };
      btn(5, 'shiftUp'); btn(4, 'shiftDown'); btn(3, 'camera'); btn(9, 'pause'); btn(8, 'reset'); btn(2, 'drs'); btn(0, 'pit');
      this.lookBack = !!pad.buttons[10]?.pressed;
    }
    if (!this.analog) {
      const up = this.has('KeyW', 'ArrowUp'), down = this.has('KeyS', 'ArrowDown');
      const left = this.has('KeyA', 'ArrowLeft'), right = this.has('KeyD', 'ArrowRight');
      const r = this.raw;
      // pedal ramps emulate a progressive foot
      thr = approach(r.throttle, up ? 1 : 0, 4.5, 9, dt);
      brk = approach(r.brake, down ? 1 : 0, 6, 10, dt);
      // A key is all-or-nothing, so the "hand" behind it is modelled here.
      // Holding a key always reaches full lock (the steering assist sizes full
      // lock to the grip available). At speed it gets there in two stages: a
      // quick move to about a third of lock (a tap is a small, immediate
      // correction), then a steady wind-on to full lock over most of a second
      // while the key is held. Reaching full grip within a typical 0.25 s press
      // is what made quick corrections at speed weave and then fishtail. When
      // slow, everything is quick. Letting go re-centres quickly.
      const target = (left ? 1 : 0) - (right ? 1 : 0);
      const vk = clamp((speed - 8) / 40, 0, 1);
      const sens = s.sensitivity || 1;
      const k = this.kbSteer || 0;
      const knee = 1 - (easy ? 0.45 : 0.68) * vk; // where the quick stage ends
      const quick = (easy ? 7 - 3 * vk : 7) * sens, slow = (7 - (easy ? 4 : 6.1) * vk) * sens;
      const centre = 10 - 3 * vk;
      if (target === 0) this.kbSteer = approach(k, 0, centre, centre, dt);
      else if (k !== 0 && Math.sign(target) !== Math.sign(k)) this.kbSteer = approach(k, 0, centre + quick, centre + quick, dt);
      else this.kbSteer = Math.sign(target) * approach(Math.abs(k), 1, Math.abs(k) < knee ? quick : slow, quick, dt);
      str = this.kbSteer;
      hb = this.has('Space') ? 1 : 0;
      this.lookBack = this.has('KeyB');
    }
    this.raw = { throttle: thr, brake: brk, steer: str, handbrake: hb };
    return this.raw;
  }
}

// Assist layer: speed-sensitive steering, counter-steer help, auto gearbox,
// reverse handling and auto-DRS. Writes vehicle.controls.
export function driverAssist(vehicle, raw, dt, settings, state) {
  const c = vehicle.controls, p = vehicle.p;
  const v = vehicle.speed;
  let steer = raw.steer;
  if (settings.steeringAid) {
    const lock = p.steerLock;
    // Direction the front axle is actually travelling, relative to the car's
    // nose (0 when driving straight, swings toward the outside in a slide).
    const u = Math.max(Math.abs(vehicle.u), 1);
    const thF = Math.atan2(vehicle.v + p.a * vehicle.r, u);
    state.thF = (state.thF ?? thF) + (thF - (state.thF ?? thF)) * Math.min(1, dt * 25);
    // Steering window. A full key press asks for the most grip the front tyres
    // have, whatever the pedals are doing: the geometric angle for the tightest
    // turn the grip allows plus most of the front tyres' peak slip angle. So
    // lifting or braking never takes lock away, and in a slide (or after a hit)
    // the window follows the car, so counter-steer is always available.
    const k = 0.5 * 1.225;
    // Simple physics turns on its own, more generous grip: size the lock to that
    const latMax = (vehicle.opts.arcade ? vehicle.arcadeGrip(v) : p.compound.mu * p.gripScale * G * (1 + k * vehicle.clA * v * v / (vehicle.mass * G)));
    // grip already spent braking or accelerating is not there for turning
    // (friction circle): sizing full lock to all of it made the rear let go
    // when braking hard with the wheel turned
    const longUse = clamp(Math.abs(vehicle.gLong) * G / latMax, 0, 0.8);
    const latLeft = latMax * Math.sqrt(1 - longUse * longUse);
    const ideal = Math.atan((p.wb * latLeft * 1.05) / Math.max(v * v, 1));
    const fixed = clamp(ideal + 0.069, 0.12 * lock, lock);
    // In a slide the window opens toward the counter-steer side, but only far
    // enough to point the front wheels just past where the car is going. That
    // holds and gently catches a drift; letting them go to full grip there
    // made the car snap back the other way once the rear tyres gripped again.
    const past = 0.05;
    const fade = clamp((v - 6) / 4, 0, 1); // full lock at parking speeds
    const hi = Math.min(lock, Math.max(fixed, state.thF + past)) * fade + lock * (1 - fade);
    const lo = Math.max(-lock, Math.min(-fixed, state.thF - past)) * fade - lock * (1 - fade);
    let ang = steer >= 0 ? steer * hi : -steer * lo;
    // Yaw damper. The input asks for a rate of turn (full lock = the fastest the
    // grip allows); when the car is already rotating faster than that, or still
    // rotating the other way after a quick correction, the wheels are trimmed by
    // the difference. That is what stops a quick left-right correction at speed
    // from growing into a weave and then a fishtail. It stays out of the way in a
    // deliberate slide (handbrake, or a big drift angle) so drifting still works.
    const betaNow = Math.atan2(vehicle.v, u);
    state.hb = raw.handbrake > 0.5 ? 1.2 : Math.max(0, (state.hb || 0) - dt);
    if (v > 8 && state.hb <= 0 && !vehicle._drift && !vehicle.opts.arcade) {
      const rMax = latLeft / Math.max(v, 1);
      const rDes = clamp(steer, -1, 1) * rMax;
      const gain = 1.0 * clamp(1 - (Math.abs(betaNow) - 0.12) / 0.15, 0, 1) * clamp((v - 8) / 8, 0, 1);
      ang += clamp(gain * (rDes - vehicle.r) * p.wb / u, -0.35 * lock, 0.35 * lock);
      ang = clamp(ang, lo, hi);
    }
    // Hands off: the wheels follow the car's travel like a real self-centring
    // rack, which also catches a small slide. This fades out completely as soon
    // as the driver steers, so it never fights the player's own input.
    const beta = Math.atan2(vehicle.v, u);
    const handsOff = 1 - clamp(Math.abs(raw.steer) / 0.3, 0, 1);
    const align = v > 6 && Math.abs(beta) > 0.05 ? clamp(state.thF * 0.75, -lock * 0.6, lock * 0.6) : 0;
    state.cs = (state.cs || 0) + (align * handsOff - (state.cs || 0)) * Math.min(1, dt * 12);
    ang += state.cs;
    steer = ang / lock;
    // tell the stability control when the *driver* is holding a slide with
    // counter-steer (self-centring alone does not count)
    c.counter = v > 6 && Math.abs(beta) > 0.05 && Math.abs(raw.steer) > 0.25 && Math.sign(raw.steer) === Math.sign(beta);
  } else {
    const beta = Math.atan2(vehicle.v, Math.max(Math.abs(vehicle.u), 1));
    c.counter = v > 6 && Math.abs(raw.steer) > 0.25 && Math.sign(raw.steer) === Math.sign(beta);
  }
  c.steer = clamp(steer, -1, 1);
  c.steerInput = raw.steer;
  // reverse: hold brake when stopped to engage, throttle to go forwards again
  const auto = settings.autoGears;
  if (vehicle.gear === -1) {
    c.throttle = raw.brake; c.brake = raw.throttle;
    if (raw.throttle > 0.3 && v < 1.5) vehicle.gear = 1;
  } else {
    c.throttle = raw.throttle; c.brake = raw.brake;
    if (auto && v < 0.8 && raw.brake > 0.6 && raw.throttle < 0.05) {
      state.reverseHold = (state.reverseHold || 0) + dt;
      if (state.reverseHold > 0.6) { vehicle.gear = -1; vehicle.shiftTimer = 0; state.reverseHold = 0; }
    } else state.reverseHold = 0;
  }
  c.handbrake = raw.handbrake;
  if (auto && vehicle.gear !== -1) vehicle.autoGearbox(dt);
  // DRS
  if (!vehicle.drsAvailable || c.brake > 0.05) vehicle.drsOpen = false;
  else if (settings.autoDrs && c.throttle > 0.8) vehicle.drsOpen = true;
}
