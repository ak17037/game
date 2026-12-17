import * as THREE from 'three';
import gsap from 'gsap';
import { CAR_SPECS, createCar } from '../vehicles/CarFactory.js';
import { centerX, roadYaw } from '../world/Track.js';
import { createTriggerFence } from '../shaders/triggerFenceShader.js';

/*
 * Game rules + simulation. Physics runs in Engine.onFixedUpdate at a locked
 * 60 Hz; all visuals are interpolated and updated in Engine.onRender.
 * No allocations inside either callback.
 */

const UP = new THREE.Vector3(0, 1, 0);
const LANE = 3.6;
const GEAR_SPLITS = [0.27, 0.42, 0.57, 0.71, 0.86, 1.0];
const RIVAL_PAINTS = ['#c4321f', '#1d5f8a', '#c9a23a'];

export const EVENTS = {
  'FREE DRIVE': { finish: 0, traffic: 10, rivals: 0, desc: 'OPEN COAST · NO FINISH LINE' },
  'COAST SPRINT': { finish: 2400, traffic: 12, rivals: 0, desc: '2.4 KM · TRAFFIC · BEAT YOUR TIME' },
  'TIME ATTACK': { finish: 1600, traffic: 5, rivals: 0, checkpoints: 400, desc: '1.6 KM · CHECKPOINT SPLITS' },
  'RIVAL RUN': { finish: 2400, traffic: 7, rivals: 3, desc: '2.4 KM · THREE AI DRIVERS' },
};

const SETTINGS_KEY = 'hr06-settings';
const RECORD_KEY = 'hr06-records';

function loadJSON(key, fallback) {
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(key) || '{}') };
  } catch (_) {
    return { ...fallback };
  }
}

export class Game {
  constructor({ engine, director, world, atmosphere, post, traffic, particles, rain, shadows, flames, audio, shared, ui }) {
    Object.assign(this, { engine, director, world, atmosphere, post, traffic, particles, rain, shadows, flames, audio, shared, ui });
    const scene = engine.scene;

    this.settings = loadJSON(SETTINGS_KEY, {
      manual: false, cameraMode: 'CHASE', weather: 'CLEAR', timeOfDay: 'GOLDEN HOUR', quality: 'HIGH',
      assist: true, muted: false, car: 0, paints: {},
    });
    this.records = loadJSON(RECORD_KEY, {});

    // --- Player cars (all four built up-front so swaps never hitch) -------------------
    this.heroes = CAR_SPECS.map((spec) => {
      const car = createCar(spec, shared);
      car.root.visible = false;
      scene.add(car.root);
      return car;
    });
    for (const [i, hex] of Object.entries(this.settings.paints)) {
      if (this.heroes[i]) this.heroes[i].mats.paint.color.set(hex);
    }
    this.selected = THREE.MathUtils.clamp(this.settings.car | 0, 0, this.heroes.length - 1);
    this.hero = this.heroes[this.selected];
    this.hero.root.visible = true;
    this.hero.body.add(flames.group);
    this._placeFlames();

    // Headlight spots (always present; intensity animates → no shader recompiles)
    this.headSpots = [];
    for (const side of [-1, 1]) {
      const spot = new THREE.SpotLight('#fff4e0', 0, 140, 0.48, 0.55, 1.35);
      spot.position.set(side * 0.62, 0.7, 2.0);
      spot.target.position.set(side * 0.8, 0, 26);
      this.headSpots.push(spot);
    }

    this.playerBody = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
    this.playerProxy = new THREE.Object3D();
    scene.add(this.playerProxy);
    for (const s of this.headSpots) {
      this.playerProxy.add(s, s.target);
    }
    engine.registerDynamic(this.playerProxy, this.playerBody);

    // --- Rivals (hero-quality AI cars) -----------------------------------------------
    this.rivals = [0, 1, 2].map((i) => {
      const spec = { ...CAR_SPECS[(i + 1) % CAR_SPECS.length], paint: RIVAL_PAINTS[i] };
      const car = createCar(spec, shared);
      car.root.visible = false;
      scene.add(car.root);
      const r = {
        car, active: false, s: 0, laneX: 0, targetLane: 0, v: 0, base: 0, hit: 0,
        body: { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() },
        proxy: car.root, spin: 0, name: ['VEGA', 'KOVA', 'RENN'][i],
      };
      engine.registerDynamic(r.proxy, r.body);
      return r;
    });
    for (const t of traffic.cars) engine.registerDynamic(t.proxy, t.body);
    scene.add(traffic.group);

    // --- Event gates (spec trigger fences) -------------------------------------------
    this.finishGate = createTriggerFence({ width: 15.4, depth: 2.2, maxHeight: 3.2, color: '#c9fb61', stripeCount: 40, stripeSpeed: 0.8 });
    this.checkGate = createTriggerFence({ width: 15.4, depth: 1.6, maxHeight: 2.2, color: '#7fe3ff', stripeCount: 34, stripeSpeed: 1.2 });
    scene.add(this.finishGate.mesh, this.checkGate.mesh);
    this.finishGate.mesh.visible = this.checkGate.mesh.visible = false;
    this._finishRaised = false;
    this._checkRaised = false;

    // --- Run state ---------------------------------------------------------------------
    this.state = 'intro'; // intro | drive | countdown | finished
    this.menuOpen = false;
    this.keys = new Set();
    this.mode = 'FREE DRIVE';
    this._resetRun();

    // Visual-only state
    this.roll = 0;
    this.rollV = 0;
    this.pitch = 0;
    this.pitchV = 0;
    this.wheelSpin = 0;
    this.displayRpm = 900;
    this.brake = 0;
    this._prevLatV = 0;
    this._prevSpeed = 0;
    this._emitTimer = 0;
    this._flash = 0;
    this._boostVis = 0;

    engine.onFixedUpdate((dt) => this.fixed(dt));
    engine.onRender((dt, elapsed) => this.render(dt, elapsed));
    this._bindInput();
    this._syncBody();
    engine.snapDynamic(this.playerBody);
    director.setTarget(this.playerProxy);
    director.mode = this.settings.cameraMode;
  }

  // =====================================================================================
  // Setup helpers
  // =====================================================================================
  _resetRun() {
    this.s = 0;
    this.lateral = -LANE * 0.0;
    this.latV = 0;
    this.speed = 0;
    this.steer = 0;
    this.nitro = 1;
    this.damage = 0;
    this.score = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.nearMisses = 0;
    this.collisions = 0;
    this.gear = 1;
    this.rpm = 900;
    this.time = 0;
    this.countdown = 0;
    this.nextCheckpoint = 0;
    this.splits = [];
    this.nextTrafficCheck = 0;
    this.boosting = false;
    this.throttle = 0;
    this.skid = 0;
  }

  _placeFlames() {
    const d = this.hero.geo.dims;
    const rideH = this.hero.spec.shape.rideH;
    this.flames.group.position.set(0, rideH + 0.12, -d.L / 2 - 0.05);
  }

  get spec() {
    return this.hero.spec;
  }

  saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
    } catch (_) { /* storage unavailable */ }
  }

  _bindInput() {
    const map = { arrowup: 'w', arrowdown: 's', arrowleft: 'a', arrowright: 'd' };
    addEventListener('keydown', (e) => {
      const k0 = e.key.toLowerCase();
      const k = map[k0] || k0;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k0) && !this.menuOpen) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(k);
      if (k === 'escape') this.ui.togglePause();
      if (this.menuOpen || this.state === 'intro') return;
      if (k === 'r') this.restart();
      if (k === 'c') {
        const modes = ['CHASE', 'FAR', 'HOOD'];
        this.settings.cameraMode = modes[(modes.indexOf(this.settings.cameraMode) + 1) % modes.length];
        this.director.mode = this.settings.cameraMode;
        this.ui.toast(`CAMERA · ${this.settings.cameraMode}`);
        this.saveSettings();
      }
      if (k === 'm') this.setMuted(!this.settings.muted);
      if (this.settings.manual && (k === 'e' || k === 'q')) {
        this.gear = THREE.MathUtils.clamp(this.gear + (k === 'e' ? 1 : -1), 1, 6);
      }
    });
    addEventListener('keyup', (e) => {
      const k0 = e.key.toLowerCase();
      this.keys.delete(map[k0] || k0);
    });
    addEventListener('blur', () => this.keys.clear());
  }

  setMuted(m) {
    this.settings.muted = m;
    this.audio.setMuted(m);
    this.saveSettings();
    this.ui.toast(m ? 'SOUND OFF' : 'SOUND ON');
  }

  // =====================================================================================
  // Flow: intro → drive, menus, events
  // =====================================================================================
  enterDrive() {
    this.audio.start();
    this.audio.setMuted(this.settings.muted);
    this.state = 'drive';
    this.setMenu(false);
  }

  /** Seamless menu transition: slow-mo the world, swing the camera into a showcase orbit. */
  setMenu(open, { shift = 1 } = {}) {
    this.menuOpen = open;
    this.keys.clear();
    gsap.to(this.engine, { timeScale: open ? 0 : 1, duration: open ? 0.7 : 0.9, ease: open ? 'power2.out' : 'power2.in', overwrite: true });
    gsap.to(this.director, { blend: open ? 0 : 1, duration: open ? 1.3 : 1.5, ease: 'power3.inOut', overwrite: true });
    gsap.to(this.director, { frameShift: open ? shift : 0, duration: 1.2, ease: 'power3.inOut' });
    gsap.to(this.post.uniforms.uSaturation, { value: open ? 1.0 : 1.14, duration: 1 });
  }

  selectCar(i) {
    if (i === this.selected) return;
    const old = this.hero;
    old.root.visible = false;
    old.body.remove(this.flames.group);
    this.selected = i;
    this.hero = this.heroes[i];
    this.hero.root.visible = true;
    this.hero.body.add(this.flames.group);
    this._placeFlames();
    this.settings.car = i;
    this.saveSettings();
    // Drop-in with a suspension settle
    this.hero.body.position.y = 0.55;
    gsap.to(this.hero.body.position, { y: 0, duration: 0.9, ease: 'bounce.out', overwrite: true });
    this.director.addShake(0.15);
  }

  setPaint(hex) {
    const c = new THREE.Color(hex);
    gsap.to(this.hero.mats.paint.color, { r: c.r, g: c.g, b: c.b, duration: 0.7, ease: 'power2.out' });
    this.settings.paints[this.selected] = hex;
    this.saveSettings();
  }

  repair() {
    this.damage = 0;
  }

  applySettings() {
    const s = this.settings;
    this.director.mode = s.cameraMode;
    this.atmosphere.transition(s.timeOfDay, s.weather);
    this.saveSettings();
  }

  startEvent(mode) {
    this.mode = mode;
    this.restart();
    this.state = 'countdown';
    this.countdown = 3.6;
    this._lastCount = 3;
    this.ui.countdown(3);
  }

  restart() {
    const ev = EVENTS[this.mode] || EVENTS['FREE DRIVE'];
    this._resetRun();
    this.world.reset(0);
    this.particles.clear();
    // Traffic
    for (const t of this.traffic.cars) t.active = false;
    this.maxTraffic = ev.traffic;
    for (let i = 0; i < ev.traffic; i++) this._spawnTraffic(this.traffic.cars[i], 60 + i * 55 + Math.random() * 30);
    // Rivals on the grid
    this.rivals.forEach((r, i) => {
      r.active = i < ev.rivals;
      r.car.root.visible = r.active;
      r.s = 14 + i * 12;
      r.targetLane = [-1, 1, 0][i];
      r.laneX = r.targetLane * LANE;
      r.v = 0;
      r.base = 71 + i * 2.2;
      r.hit = 0;
      this._syncRival(r);
      this.engine.snapDynamic(r.body);
    });
    // Gates
    this.finishAt = ev.finish;
    this.checkEvery = ev.checkpoints || 0;
    this.nextCheckpoint = this.checkEvery;
    this._placeGate(this.finishGate, this.finishAt, !!this.finishAt);
    this._placeGate(this.checkGate, this.nextCheckpoint, !!this.checkEvery);
    this._finishRaised = this._checkRaised = false;
    this.finishGate.material.uniforms.uProgress.value = 0;
    this.checkGate.material.uniforms.uProgress.value = 0;
    this._syncBody();
    this.engine.snapDynamic(this.playerBody);
    if (this.state !== 'intro') this.state = 'drive';
    this.ui.onRestart(this.mode);
  }

  _placeGate(gate, s, visible) {
    gate.mesh.visible = visible;
    if (!visible) return;
    gate.mesh.position.set(centerX(s), 0, s);
    gate.mesh.rotation.y = roadYaw(s);
    gate.zone = { x: centerX(s), z: s, hw: 8, hd: 1.4 };
  }

  _spawnTraffic(t, ahead) {
    t.active = true;
    t.s = this.s + ahead;
    t.targetLane = [-1, 0, 1][(Math.random() * 3) | 0];
    // Keep a gap from other cars in the lane
    for (const o of this.traffic.cars) {
      if (o !== t && o.active && Math.abs(o.s - t.s) < 22 && Math.abs(o.laneX - t.targetLane * LANE) < 1) t.s += 26;
    }
    t.laneX = t.targetLane * LANE;
    t.v = 19 + Math.random() * 12;
    t.cruise = t.v;
    t.hit = false;
    t.passed = false;
    this._syncTraffic(t);
    this.engine.snapDynamic(t.body);
  }

  // =====================================================================================
  // Fixed-step simulation (60 Hz)
  // =====================================================================================
  fixed(dt) {
    const car = this.spec;
    const k = this.keys;
    const driving = this.state === 'drive' && !this.menuOpen;
    const up = driving && k.has('w');
    const down = driving && k.has('s');
    const left = driving && k.has('a');
    const right = driving && k.has('d');
    const boostKey = driving && k.has('shift');
    const hand = driving && k.has(' ');
    const input = (left ? 1 : 0) - (right ? 1 : 0); // +X is screen-left

    if (this.state === 'countdown') {
      this.countdown -= dt;
      const n = Math.ceil(this.countdown - 0.6);
      if (n !== this._lastCount) {
        this._lastCount = n;
        if (n >= 1 && n <= 3) this.ui.countdown(n);
        if (n === 0) {
          this.ui.countdown(0);
          this.state = 'drive';
        }
      }
      this.rpm = 1800 + Math.sin(this.countdown * 9) * 900 + (k.has('w') ? 3000 : 0);
    }
    if (this.state === 'drive' && this.finishAt && !this.menuOpen) this.time += dt;

    // --- Longitudinal
    const rain = this.settings.weather === 'RAIN';
    let engineAccel = up ? Math.min(7.2 * car.accel, (car.power * (1 - this.damage * 0.0035)) / (car.mass * Math.max(this.speed, 12))) : 0;
    const drag = (0.5 * 1.225 * car.cdA * this.speed * this.speed) / car.mass;
    this.boosting = boostKey && this.nitro > 0.01 && this.speed > 8;
    if (this.boosting) {
      engineAccel += 3.6;
      this.nitro = Math.max(0, this.nitro - dt * 0.23);
    } else this.nitro = Math.min(1, this.nitro + dt * 0.055);
    const gearTop = (car.top * GEAR_SPLITS[this.gear - 1]) / 3.6;
    const vmax = (this.settings.manual ? gearTop : car.top / 3.6) + (this.boosting ? 6 : 0);
    this.speed = Math.max(0, this.speed + (engineAccel - drag - 0.16 - (down ? 10.5 : 0)) * dt);
    if (this.speed > vmax) this.speed = Math.max(vmax, this.speed - 6 * dt);
    this.throttle = up ? 1 : 0;

    // --- Gearbox + rpm
    const kmh = this.speed * 3.6;
    if (!this.settings.manual) {
      const top = car.top * GEAR_SPLITS[this.gear - 1];
      const prevTop = this.gear > 1 ? car.top * GEAR_SPLITS[this.gear - 2] : 0;
      if (kmh > top * 0.96 && this.gear < 6) this.gear++;
      else if (this.gear > 1 && kmh < prevTop * 0.78) this.gear--;
    }
    if (this.state !== 'countdown') {
      const top = car.top * GEAR_SPLITS[this.gear - 1];
      this.rpm = THREE.MathUtils.clamp(900 + (kmh / top) * 7300, 900, 8300);
    }

    // --- Lateral
    const grip = car.grip * (1 + Math.min(0.28, this.speed * 0.003)) * (rain ? 0.7 : 1) * (hand ? 0.37 : 1) * (this.settings.assist ? 1.08 : 1);
    this.latV += input * (2.6 + this.speed * 0.13) * grip * dt;
    this.latV *= Math.pow(hand ? 0.992 : this.settings.assist ? 0.962 : 0.972, dt * 60);
    this.latV = THREE.MathUtils.clamp(this.latV, -20, 20);
    this.lateral += this.latV * dt;
    this.steer += (input * (0.25 + Math.min(this.speed / 100, 1) * 0.45) - this.steer) * Math.min(1, dt * 5.5);

    const off = Math.abs(this.lateral);
    if (off > 6.4) {
      this.speed = Math.max(0, this.speed - (rain ? 20 : 15) * dt);
      this.damage = Math.min(100, this.damage + dt * (off - 6) * 0.5);
      this.latV *= 0.985;
      if (off > 10.5) {
        this.lateral = Math.sign(this.lateral) * 10.5;
        this.latV *= -0.3;
        this.speed *= 0.985;
      }
    }
    this.s += this.speed * dt;

    // --- Style score
    this.score += Math.max(0, this.speed * dt * 0.18);
    const drifting = hand && Math.abs(this.steer) > 0.45 && this.speed > 40;
    if (drifting) {
      this.comboTimer = 2.5;
      this.score += this.speed * dt * 2 * this.combo;
    } else this.comboTimer = Math.max(0, this.comboTimer - dt);
    this.combo = this.comboTimer > 0 ? Math.min(8, this.combo + dt * 0.3) : 1;
    this.skid = Math.min(1, (drifting ? 1 : 0) + (down && this.speed > 25 ? 0.5 : 0) + Math.max(0, Math.abs(this.latV) - 9) * 0.06);

    // --- Particles (tyre smoke, verge dust, damage smoke)
    this._emitTimer -= dt;
    if (this._emitTimer <= 0) {
      this._emitTimer = 1 / 40;
      const x0 = centerX(this.s) + this.lateral;
      const yaw = roadYaw(this.s);
      const L = this.hero.geo.dims.L;
      if (this.skid > 0.35) {
        for (const side of [-1, 1]) {
          const lx = side * 0.8;
          this.particles.emit(
            x0 + lx * Math.cos(yaw) - Math.sin(yaw) * L * 0.3, 0.25, this.s - L * 0.33 + lx * Math.sin(yaw) * 0,
            (Math.random() - 0.5) * 2, 0.6 + Math.random(), this.speed * 0.55,
            1.4 + Math.random() * 0.8, 0.82, 0.82, 0.84
          );
        }
      }
      if (off > 6.6 && this.speed > 6) {
        this.particles.emit(x0 + (Math.random() - 0.5) * 1.6, 0.2, this.s - L * 0.4, (Math.random() - 0.5) * 3, 1.2, this.speed * 0.6, 1.1, 0.62, 0.52, 0.38);
      }
      if (this.damage > 55 && Math.random() < 0.5) {
        this.particles.emit(x0, 1.1, this.s + L * 0.3, 0, 1.6, this.speed * 0.85, 1.6, 0.32, 0.33, 0.34);
      }
    }

    this._updateTraffic(dt);
    this._updateRivals(dt);
    this._updateEvent();
    this._syncBody();

    // --- Body dynamics (springs, visual only)
    const latAcc = (this.latV - this._prevLatV) / dt;
    const lonAcc = (this.speed - this._prevSpeed) / dt;
    this._prevLatV = this.latV;
    this._prevSpeed = this.speed;
    const rollT = THREE.MathUtils.clamp(latAcc * 0.0065 + this.steer * this.speed * 0.0009, -0.075, 0.075);
    const pitchT = THREE.MathUtils.clamp(-lonAcc * 0.0045, -0.045, 0.05);
    this.rollV += ((rollT - this.roll) * 90 - this.rollV * 11) * dt;
    this.roll += this.rollV * dt;
    this.pitchV += ((pitchT - this.pitch) * 80 - this.pitchV * 10) * dt;
    this.pitch += this.pitchV * dt;
    this.brake = down || (this.state === 'drive' && !up && this.speed > 2 && k.has('s')) ? 1 : 0;
  }

  _syncBody() {
    const s = this.s;
    this.playerBody.position.set(centerX(s) + this.lateral, 0, s);
    this.yaw = roadYaw(s) + Math.atan2(this.latV, Math.max(8, this.speed)) * 0.6 + this.steer * 0.12;
    this.playerBody.quaternion.setFromAxisAngle(UP, this.yaw);
  }

  _syncTraffic(t) {
    t.body.position.set(centerX(t.s) + t.laneX, 0, t.s);
    const laneYaw = (t.targetLane * LANE - t.laneX) * 0.04;
    t.body.quaternion.setFromAxisAngle(UP, roadYaw(t.s) + laneYaw);
  }

  _syncRival(r) {
    r.body.position.set(centerX(r.s) + r.laneX, 0, r.s);
    const laneYaw = (r.targetLane * LANE - r.laneX) * 0.03;
    r.body.quaternion.setFromAxisAngle(UP, roadYaw(r.s) + laneYaw);
  }

  _crash(pushDir) {
    this.collisions++;
    this.damage = Math.min(100, this.damage + 22);
    this.speed *= 0.5;
    this.latV += pushDir * 5;
    this.combo = 1;
    this.comboTimer = 0;
    this.director.addShake(1);
    this._flash = 1;
    this.audio.impact();
    this.ui.toast('CONTACT · SPEED LOST', 'bad');
    const x = centerX(this.s) + this.lateral;
    for (let i = 0; i < 10; i++) {
      this.particles.emit(x + (Math.random() - 0.5) * 2, 0.6, this.s + 2, (Math.random() - 0.5) * 6, 2 + Math.random() * 2, this.speed * 0.7, 1, 0.55, 0.55, 0.56);
    }
  }

  _updateTraffic(dt) {
    const cars = this.traffic.cars;
    for (let i = 0; i < cars.length; i++) {
      const t = cars[i];
      if (!t.active) {
        if (i < this.maxTraffic && this.state !== 'intro') this._spawnTraffic(t, 260 + Math.random() * 200);
        continue;
      }
      // Follow the car ahead in-lane; occasionally change lanes
      let ahead = Infinity;
      for (let j = 0; j < cars.length; j++) {
        const o = cars[j];
        if (o === t || !o.active) continue;
        const gap = o.s - t.s;
        if (gap > 0 && gap < ahead && Math.abs(o.laneX - t.laneX) < 2.4) ahead = gap;
      }
      const want = ahead < 20 ? Math.min(t.cruise, t.v - 4 * dt) : t.cruise;
      t.v += THREE.MathUtils.clamp(want - t.v, -6 * dt, 2.5 * dt);
      if (Math.random() < 0.0015 && Math.abs(t.laneX - t.targetLane * LANE) < 0.1) {
        const nl = THREE.MathUtils.clamp(t.targetLane + (Math.random() < 0.5 ? -1 : 1), -1, 1);
        let free = true;
        for (const o of cars) if (o !== t && o.active && Math.abs(o.s - t.s) < 16 && Math.abs(o.laneX - nl * LANE) < 2) free = false;
        if (free) t.targetLane = nl;
      }
      const tx = t.targetLane * LANE;
      t.laneX += THREE.MathUtils.clamp(tx - t.laneX, -1.4 * dt, 1.4 * dt);
      t.s += t.v * dt;

      // Collision with player
      if (!t.hit && Math.abs(t.s - this.s) < 4.5 && Math.abs(t.laneX - this.lateral) < 2.0 && this.state === 'drive') {
        t.hit = true;
        t.v = Math.max(t.v, this.speed + 6);
        this._crash(Math.sign(this.lateral - t.laneX) || 1);
      }
      if (t.hit && Math.abs(t.s - this.s) > 8) t.hit = false;
      // Clean pass
      if (!t.passed && t.s < this.s - 4.5) {
        t.passed = true;
        if (!t.hit && Math.abs(t.laneX - this.lateral) < 3.3 && this.speed > 25 && this.state === 'drive') {
          this.nearMisses++;
          this.score += 150 * Math.round(this.combo);
          this.ui.toast(`CLEAN PASS · +${150 * Math.round(this.combo)}`, 'good');
        }
      }
      // Recycle
      if (t.s < this.s - 60 || t.s > this.s + 700) {
        t.active = false;
        continue;
      }
      this._syncTraffic(t);
    }
  }

  _updateRivals(dt) {
    for (const r of this.rivals) {
      if (!r.active) continue;
      const racing = this.state === 'drive' && !(this.finishAt && r.s > this.finishAt + 400);
      const gap = r.s - this.s;
      let target = racing ? r.base + (gap < -60 ? 7 : 0) - (gap > 140 ? 6 : 0) : 0;
      // Dodge traffic
      for (const t of this.traffic.cars) {
        if (!t.active) continue;
        const d = t.s - r.s;
        if (d > 0 && d < 38 && Math.abs(t.laneX - r.laneX) < 2.4) {
          let best = r.targetLane;
          for (const lane of [-1, 0, 1]) {
            let free = true;
            for (const o of this.traffic.cars) if (o.active && Math.abs(o.s - r.s - 15) < 26 && Math.abs(o.laneX - lane * LANE) < 2.2) free = false;
            if (free) { best = lane; break; }
          }
          if (best === r.targetLane) target = Math.min(target, t.v);
          r.targetLane = best;
        }
      }
      const acc = target > r.v ? 6.5 : -11;
      r.v = Math.max(0, r.v + THREE.MathUtils.clamp(target - r.v, -Math.abs(acc) * dt, Math.abs(acc) * dt));
      r.laneX += THREE.MathUtils.clamp(r.targetLane * LANE - r.laneX, -3 * dt, 3 * dt);
      r.s += r.v * dt;
      r.hit = Math.max(0, r.hit - dt);
      if (!r.hit && Math.abs(r.s - this.s) < 4.4 && Math.abs(r.laneX - this.lateral) < 2.0 && this.state === 'drive') {
        r.hit = 1.2;
        r.v += 4;
        this._crash(Math.sign(this.lateral - r.laneX) || 1);
      }
      this._syncRival(r);
    }
  }

  _updateEvent() {
    if (!this.finishAt || this.state === 'intro') return;
    const px = this.playerBody.position.x;
    const pz = this.playerBody.position.z;
    // Raise gates as they come into view (one float tween each, spec style)
    if (!this._finishRaised && this.finishAt - this.s < 260) {
      this._finishRaised = true;
      gsap.to(this.finishGate.material.uniforms.uProgress, { value: 1, duration: 1.1, ease: 'power3.out' });
    }
    if (this.checkEvery && this.nextCheckpoint < this.finishAt) {
      if (!this._checkRaised && this.nextCheckpoint - this.s < 220) {
        this._checkRaised = true;
        gsap.to(this.checkGate.material.uniforms.uProgress, { value: 1, duration: 0.9, ease: 'power3.out' });
      }
      const z = this.checkGate.zone;
      if (z && Math.abs(px - z.x) < z.hw && Math.abs(pz - z.z) < z.hd && this.state === 'drive') {
        this.splits.push(this.time);
        this.ui.toast(`CHECKPOINT ${this.splits.length} · ${fmtTime(this.time)}`, 'good');
        this.nextCheckpoint += this.checkEvery;
        this._checkRaised = false;
        const u = this.checkGate.material.uniforms.uProgress;
        gsap.to(u, {
          value: 0, duration: 0.35, ease: 'power2.in',
          onComplete: () => this._placeGate(this.checkGate, this.nextCheckpoint, this.nextCheckpoint < this.finishAt),
        });
      }
    }
    if (this.state === 'drive' && this.s >= this.finishAt) {
      this.state = 'finished';
      const place = 1 + this.rivals.filter((r) => r.active && r.s > this.s).length;
      const key = this.mode;
      const prev = this.records[key];
      const best = !prev || this.time < prev;
      if (best) {
        this.records[key] = this.time;
        try { localStorage.setItem(RECORD_KEY, JSON.stringify(this.records)); } catch (_) { /* ignore */ }
      }
      gsap.to(this.finishGate.material.uniforms.uProgress, { value: 0, duration: 1.4, delay: 0.6 });
      this.ui.toast('FINISH', 'good');
      setTimeout(() => this.ui.showResults({
        mode: this.mode, time: this.time, best: this.records[key], isBest: best, place,
        rivals: this.rivals.filter((r) => r.active).length, score: this.score, nearMisses: this.nearMisses, collisions: this.collisions,
      }), 1100);
    }
  }

  // =====================================================================================
  // Per-frame visuals
  // =====================================================================================
  render(dt, elapsed) {
    const ts = this.engine.timeScale;
    const sdt = dt * ts;
    const hero = this.hero;
    const proxy = this.playerProxy;

    hero.root.position.copy(proxy.position);
    hero.root.quaternion.copy(proxy.quaternion);
    hero.body.rotation.set(this.pitch, 0, this.roll);

    // Wheels
    this.wheelSpin += (this.speed * sdt) / hero.geo.dims.wheelR;
    for (const w of hero.wheels) {
      w.spin.rotation.x = this.wheelSpin;
      w.pivot.rotation.y = w.front ? this.steer * 0.55 : 0;
    }
    // Lights
    const night = this.atmosphere.current.lamps;
    hero.mats.tail.emissiveIntensity = 1.2 + night * 1.6 + this.brake * 5;
    hero.mats.head.emissiveIntensity = 1.4 + night * 5;
    for (const s of this.headSpots) s.intensity = night * 170;
    this.traffic.mats.tail.emissiveIntensity = 1 + night * 2.2;
    this.traffic.mats.head.emissiveIntensity = 1.2 + night * 4;
    // Boost flames
    this._boostVis += ((this.boosting ? 1 : 0) - this._boostVis) * Math.min(1, dt * 12);
    this.flames.group.visible = this._boostVis > 0.02;
    if (this.flames.group.visible) {
      for (let i = 0; i < this.flames.cones.length; i++) {
        const c = this.flames.cones[i];
        const f = this._boostVis * (0.75 + Math.sin(elapsed * 60 + i * 2.1) * 0.15 + Math.random() * 0.2);
        c.scale.z = (i % 2 ? 0.6 : 1) * f;
      }
    }

    // Rivals: spin wheels
    for (const r of this.rivals) {
      if (!r.active) continue;
      r.spin += (r.v * sdt) / r.car.geo.dims.wheelR;
      for (const w of r.car.wheels) w.spin.rotation.x = r.spin;
      r.car.mats.tail.emissiveIntensity = 1.2 + night * 1.6;
      r.car.mats.head.emissiveIntensity = 1.4 + night * 5;
    }
    // Traffic instancing
    this.traffic.render(sdt);

    // Contact shadows
    let si = 0;
    this.shadows.set(si++, hero.root, hero.geo.dims.W, hero.geo.dims.L);
    for (const r of this.rivals) {
      if (r.active) this.shadows.set(si++, r.car.root, r.car.geo.dims.W, r.car.geo.dims.L);
    }
    for (const t of this.traffic.cars) {
      if (t.active && si < this.shadows.count) this.shadows.set(si++, t.proxy, this.traffic.geo.dims.W, this.traffic.geo.dims.L);
    }
    while (si < this.shadows.count) this.shadows.hide(si++);
    this.shadows.commit();

    this.particles.update(sdt);
    this.particles.material.uniforms.uLight.value.copy(this.atmosphere.lights.hemi.color).lerp(this.atmosphere.lights.sun.color, 0.5);

    // Rain
    const rainAmt = this.atmosphere.current.rain;
    this.rain.mesh.visible = rainAmt > 0.01;
    if (this.rain.mesh.visible) {
      const u = this.rain.material.uniforms;
      u.uTime.value = elapsed;
      u.uAmount.value = rainAmt;
      u.uCenter.value.copy(this.director.instance.position);
      u.uVel.value.set(Math.sin(this.yaw) * this.speed, 0, Math.cos(this.yaw) * this.speed);
    }

    // Camera, world streaming, sky
    const yaw = 2 * Math.atan2(proxy.quaternion.y, proxy.quaternion.w);
    this.director.update(dt, yaw, this.speed, this.boosting && !this.menuOpen);
    this.world.update(this.s);
    this.world.setTime(elapsed);
    this.atmosphere.update(dt, elapsed, this.director.instance.position);
    this.finishGate.material.uniforms.uTime.value = elapsed;
    this.checkGate.material.uniforms.uTime.value = elapsed;

    // Post FX driven by speed/boost/impacts
    const kmh = this.speed * 3.6;
    const fx = this.post.uniforms;
    const blurTarget = this.menuOpen ? 0 : Math.max(0, (kmh - 150) / 220) + this._boostVis * 0.45;
    fx.uSpeedBlur.value += (blurTarget - fx.uSpeedBlur.value) * Math.min(1, dt * 4);
    this._flash = Math.max(0, this._flash - dt * 3);
    fx.uFlash.value = this._flash;

    // Audio
    this.displayRpm += (this.rpm - this.displayRpm) * Math.min(1, dt * 10);
    this.audio.update({
      rpm: this.displayRpm, throttle: this.menuOpen ? 0 : this.throttle, speed: this.speed * ts,
      skid: this.menuOpen ? 0 : this.skid, boost: this.boosting && !this.menuOpen, active: this.state !== 'intro',
    });

    this.ui.hud(this, dt);
  }
}

export function fmtTime(t) {
  if (t == null || !isFinite(t)) return '--:--.--';
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${String(m).padStart(2, '0')}:${s.toFixed(2).padStart(5, '0')}`;
}
