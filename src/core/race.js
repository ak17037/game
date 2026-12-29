// Race control: grid, start lights, timing & scoring, sectors, flags, track
// limits, penalties, DRS, slipstream, pit stops and final classification.
import { Vehicle } from './vehicle.js';
import { AIDriver } from './ai.js';
import { DRIVERS, LIVERY_COLORS, WEATHER, DIFFICULTY, COMPOUNDS, HANDLING } from './data.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const PHYS_DT = 1 / 240;
const HIST_STEP = 5;

export class Race {
  constructor(track, cfg) {
    this.track = track;
    this.cfg = cfg;
    this.mode = cfg.mode;
    this.timeTrial = cfg.mode === 'timetrial';
    this.laps = cfg.laps;
    this.rules = { ...cfg.rules };
    const weather = WEATHER[cfg.weather] || WEATHER.dry;
    this.weather = weather;
    this.wet = weather.wet;
    this.ambient = weather.ambient + (cfg.time === 'night' ? -6 : cfg.time === 'noon' ? 4 : 0);
    this.phase = 'grid';
    this.phaseTime = 0;
    this.time = 0;          // race clock (0 at lights out)
    this.wallTime = 0;
    this.lights = 0;
    this.lightsOutAt = 0;
    this.messages = [];
    this.events = [];
    this.sectorYellow = [0, 0, 0];
    this.bestLap = null;    // overall fastest {time, entry}
    this.bestSectors = [Infinity, Infinity, Infinity];
    this.drsEnabled = false;
    this.chequered = false;
    this.leaderFinished = false;
    this.finishOrder = [];
    this.acc = 0;
    this.entries = [];
    this.buildGrid();
  }

  buildGrid() {
    const tr = this.track, cfg = this.cfg;
    const opts = { abs: cfg.assists.abs, tc: cfg.assists.tc, esc: cfg.assists.esc, wet: this.wet, ambient: this.ambient, damage: this.rules.damage, tyreWear: this.rules.tyreWear, fuel: this.rules.fuel };
    const player = {
      id: 'player', isPlayer: true, name: cfg.profile.name, code: cfg.profile.code || 'YOU', number: cfg.profile.number,
      car: cfg.car, setup: cfg.setup, color: cfg.colors.body, accent: cfg.colors.accent,
    };
    const field = [];
    if (!this.timeTrial) {
      const pool = DRIVERS.slice().sort((a, b) => b.skill - a.skill).slice(0, cfg.opponents);
      pool.forEach((d, k) => {
        const color = LIVERY_COLORS[(k * 5 + 3) % LIVERY_COLORS.length];
        const accent = LIVERY_COLORS[(k * 7 + 8) % LIVERY_COLORS.length];
        field.push({ id: 'ai' + k, isPlayer: false, name: d.name, code: d.code, number: 2 + ((k * 7 + 3) % 90), driver: d, car: cfg.car, setup: { ...cfg.setup, compound: this.wet ? 'wet' : cfg.setup.compound === 'wet' ? 'medium' : cfg.setup.compound }, color: color === cfg.colors.body ? '#8a96a3' : color, accent: accent === color ? '#111418' : accent });
      });
    }
    let order = field.slice();
    const pos = cfg.startPos;
    let idx = pos === 'pole' ? 0 : pos === 'middle' ? Math.floor(order.length / 2) : pos === 'random' ? Math.floor(Math.random() * (order.length + 1)) : order.length;
    if (this.mode === 'sprint') order.reverse();
    order.splice(idx, 0, player);

    const hist = Math.ceil(((this.laps + 2) * tr.length + 600) / HIST_STEP);
    order.forEach((d, k) => {
      const v = new Vehicle(d.car, d.setup, { ...opts, abs: d.isPlayer ? opts.abs : true, tc: d.isPlayer ? opts.tc : true, esc: d.isPlayer ? opts.esc : true, escDrift: !!d.isPlayer, arcade: !!d.isPlayer && cfg.physics === 'simple' });
      const entry = {
        ...d, vehicle: v, grid: k, dist: 0, lastS: 0, lap: 0, nextLine: this.timeTrial ? 0 : tr.length,
        lapStart: 0, sectorStart: 0, sector: 0, sectorTimes: [null, null, null], lastLap: null, bestLap: null, laps: [],
        bestSectors: [Infinity, Infinity, Infinity], lapValid: true, warnings: 0, offExcursion: false, offTime: 0,
        penalties: 0, penaltyLog: [], finished: false, finishTime: null, retired: false,
        pitState: null, pitRequested: false, pitStops: 0, pitTimer: 0, compound: d.setup.compound,
        drsEligible: false, inDrs: false, hist: new Float32Array(hist).fill(-1), histBase: -600,
        position: k + 1, startPos: k + 1, topSpeed: 0, maxG: 0, ghostTimer: 0, blueTime: 0, yellowCheck: null,
        telemetry: [], bestTelemetry: null, currentTrace: [],
      };
      if (d.isPlayer) v.p.gripScale *= (HANDLING[cfg.handling] || HANDLING.simulation).grip;
      if (!d.isPlayer) entry.ai = new AIDriver(v, tr, d.driver, (DIFFICULTY[cfg.difficulty] || DIFFICULTY.club).pace, { paceBias: (cfg.aiPace || 0) / 100, catchup: cfg.catchup || 'off' });
      // grid slot: staggered two-by-two behind the line, pole on the racing-line side
      let s, lat;
      if (this.timeTrial) { s = -260; lat = tr.lineOff[tr.wrap(Math.round(tr.wrapS(-260) / tr.ds))]; }
      else { s = -10 - k * 8; lat = (k % 2 === 0 ? 1 : -1) * tr.halfW * 0.38; }
      v.recover(tr, s, lat);
      entry.dist = s; entry.lastS = tr.wrapS(s);
      entry.gridDist = s;
      if (this.timeTrial) { const pt = tr.pointAt(s); v.vx = Math.sin(pt.heading) * 32; v.vz = Math.cos(pt.heading) * 32; for (const w of v.wheels) w.omega = 32 / v.p.R; v.gear = Math.min(3, v.p.gears.length); }
      for (const w of v.wheels) w.temp = this.rules.tyreWear ? 75 : COMPOUNDS[d.setup.compound]?.tOpt || 90;
      this.entries.push(entry);
    });
    this.player = this.entries.find((e) => e.isPlayer);
    if (this.timeTrial) { this.phase = 'green'; this.time = 0; this.message('Time trial — flying lap starts at the line', 'info'); }
  }

  message(text, type = 'info', entry = null) {
    if (entry && !entry.isPlayer && type !== 'flag' && type !== 'record') return;
    this.messages.push({ text, type, t: this.wallTime });
    if (this.messages.length > 30) this.messages.shift();
  }

  // ------------------------------------------------------------------ loop
  update(frameDt, playerDrive) {
    this.acc = Math.min(this.acc + frameDt, 0.1);
    let steps = 0;
    while (this.acc >= PHYS_DT) {
      this.acc -= PHYS_DT;
      this.fixedStep(PHYS_DT, playerDrive);
      steps++;
    }
    return steps;
  }

  get alpha() { return this.acc / PHYS_DT; }

  // Whatever goes wrong in a crash, the game goes on: a car whose place is no longer a number
  // goes back to where it last stood well.
  mend() {
    for (const e of this.entries) {
      const v = e.vehicle, ok = Number.isFinite(v.x + v.y + v.z + v.yaw + v.vx + v.vz + v.r), k = e.safe ??= {};
      if (ok) { k.x = v.x; k.y = v.y; k.z = v.z; k.yaw = v.yaw; continue; }
      if (!Number.isFinite(k.x)) continue; v.place(k.x, k.z, k.yaw, k.y); v.steerAngle = 0; v.axF = v.ayL = 0; v.speed = v.u = v.v = 0; for (const w of v.wheels) { w.slip = w.slipV = 0; if (!Number.isFinite(w.rot)) w.rot = 0; if (!Number.isFinite(w.temp)) w.temp = 85; }
    }
    this.life?.mend?.();
  }

  fixedStep(dt, playerDrive) {
    // keep the previous pose so the renderer can interpolate between steps
    for (const e of this.entries) {
      const v = e.vehicle, p = e.prev || (e.prev = {});
      p.x = v.x; p.y = v.y; p.z = v.z; p.yaw = v.yaw; p.s = v.q.s;
      const su = v.susp, w = v.wheels, k = p.wheels || (p.wheels = new Float64Array(12));
      p.pitch = su.pitch; p.roll = su.roll; p.heave = su.heave;
      for (let i = 0; i < 4; i++) { k[i * 3] = w[i].steer; k[i * 3 + 1] = w[i].zRel; k[i * 3 + 2] = w[i].rot; }
    }
    this.wallTime += dt;
    this.phaseTime += dt;
    if (this.phase === 'grid' && this.phaseTime > 2.2) { this.phase = 'lights'; this.phaseTime = 0; this.lights = 0; this.lightsOutAt = 4.6 + 0.3 + Math.random() * 2.2; }
    if (this.phase === 'lights') {
      const n = Math.min(5, Math.floor(this.phaseTime / 0.9) + 1);
      if (n !== this.lights) { this.lights = n; this.events.push({ type: 'light', n }); }
      if (this.phaseTime >= this.lightsOutAt) {
        this.phase = 'green'; this.phaseTime = 0; this.lights = 0; this.time = 0;
        this.events.push({ type: 'go' });
        this.message('LIGHTS OUT — GO!', 'flag');
        const p = this.player;
        if (p && Math.abs(p.dist - p.gridDist) > 0.8 && this.rules.penalties) this.penalize(p, 5, 'Jump start');
      }
    }
    if (this.phase === 'green' || this.phase === 'chequered') this.time += dt;

    // ---- drive
    for (const e of this.entries) {
      const v = e.vehicle;
      if (e.ai) e.ai.drive(dt, e, this.entries, this);
      else if (e.pitState) this.autopilot(e, dt);
      else if (e.finished) { v.controls.throttle = 0; v.controls.brake = 0.35; v.controls.steer = 0; }
      else playerDrive(v, dt, this);
      if ((this.phase === 'grid') && !e.isPlayer) { v.controls.throttle = 0; v.controls.brake = 1; }
    }
    // ---- aero interaction: slipstream / dirty air, DRS
    this.aeroInteraction();
    // ---- physics
    for (const e of this.entries) e.vehicle.step(dt, this.track);
    this.collisions();
    // ---- timing and rules
    for (const e of this.entries) { this.score(e, dt); this.pitLogic(e, dt); e.vehicle.inPit = !!e.pitState; }
    this.updateFlags(dt);
    this.updatePositions();
  }

  aeroInteraction() {
    const tr = this.track, L = tr.length;
    for (const e of this.entries) {
      const v = e.vehicle;
      let tow = 0;
      for (const o of this.entries) {
        if (o === e || o.pitState) continue;
        let ds = o.dist - e.dist;
        if (ds <= 2 || ds > 55) continue;
        const dLat = Math.abs(o.vehicle.q.lat - v.q.lat);
        if (dLat > 2.4) continue;
        tow = Math.max(tow, Math.pow(1 - ds / 55, 1.15) * (1 - dLat / 2.4));
      }
      tow *= clamp((v.speed - 12) / 25, 0, 1); // the wake only matters at speed
      v.tow += (tow - v.tow) * 0.05;
      // DRS
      const s = tr.wrapS(e.dist);
      let inZone = false, detect = null;
      for (const z of tr.drsZones) {
        if (within(s, z.start, z.end, L)) inZone = true;
        if (within(s, z.detect, (z.detect + 6) % L, L)) detect = z;
      }
      const yellowHere = this.sectorYellow[this.sectorOf(s)] > 0;
      const allowed = this.rules.drs && !this.wet && !e.pitState && (this.timeTrial || (this.drsEnabled && this.phase === 'green'));
      if (detect && !this.timeTrial) {
        const ahead = this.carAhead(e);
        e.drsEligible = !!ahead && this.gapBetween(ahead, e) < 1.0;
      }
      if (this.timeTrial) e.drsEligible = true;
      v.drsAvailable = allowed && inZone && e.drsEligible && !yellowHere;
      if (!v.drsAvailable || v.controls.brake > 0.05) v.drsOpen = false;
      else if (e.ai && v.controls.brake === 0) v.drsOpen = true;
      if (!inZone && !this.timeTrial) { if (!detect) e._leftZone = true; }
      if (!inZone && e._wasInZone) e.drsEligible = this.timeTrial;
      e._wasInZone = inZone;
      e.inDrs = inZone;
    }
  }

  carAhead(e) {
    let best = null, bd = Infinity;
    for (const o of this.entries) {
      if (o === e || o.pitState || o.finished) continue;
      const d = o.dist - e.dist;
      if (d > 0 && d < bd) { bd = d; best = o; }
    }
    return best;
  }

  sectorOf(s) { return s < this.track.sectors[1] ? 0 : s < this.track.sectors[2] ? 1 : 2; }

  // Time gap between car `a` (ahead) and `b` (behind) using a's timing history.
  gapBetween(a, b) {
    const k = Math.floor((b.dist - a.histBase) / HIST_STEP);
    if (k < 0 || k >= a.hist.length || a.hist[k] < 0) return Math.max(0, (a.dist - b.dist) / Math.max(b.vehicle.speed, 10));
    return Math.max(0, this.time - a.hist[k]);
  }

  // ------------------------------------------------------------------ collisions
  collisions() {
    const E = this.entries;
    for (let i = 0; i < E.length; i++) {
      for (let j = i + 1; j < E.length; j++) {
        const A = E[i].vehicle, B = E[j].vehicle;
        if (A.ghost || B.ghost) continue;
        const dx = B.x - A.x, dz = B.z - A.z;
        if (dx * dx + dz * dz > 49) continue;
        const hit = obb(A, B);
        if (!hit) continue;
        resolve(A, B, hit);
        // being shoved by another car must not push either one through a wall
        A.collideBarriers(this.track, A.q); B.collideBarriers(this.track, B.q);
        const impact = hit.impact;
        if (impact > 0.8) {
          this.events.push({ type: 'contact', speed: impact, x: hit.cx, z: hit.cz, player: E[i].isPlayer || E[j].isPlayer });
          if (impact > 2) { A.applyDamage(impact * 0.8, hit.frontA); B.applyDamage(impact * 0.8, hit.frontB); }
          // Responsibility: a car whose nose hits another car's tail at speed caused it.
          for (const [me, other, front, otherFront] of [[E[i], E[j], hit.frontA, hit.frontB], [E[j], E[i], hit.frontB, hit.frontA]]) {
            if (me.isPlayer && front && !otherFront && impact > 6 && this.rules.penalties && this.phase === 'green' && this.wallTime - (me.lastCollisionPen || -99) > 8) {
              me.lastCollisionPen = this.wallTime;
              this.penalize(me, 5, `Causing a collision with #${other.number}`);
            }
          }
        }
      }
    }
  }

  // ------------------------------------------------------------------ timing
  score(e, dt) {
    const tr = this.track, L = tr.length, v = e.vehicle;
    let ds = v.q.s - e.lastS;
    if (ds > L / 2) ds -= L; else if (ds < -L / 2) ds += L;
    e.lastS = v.q.s;
    if (this.phase === 'grid' || this.phase === 'lights') { e.dist += ds; return; }
    e.dist += ds;
    // timing history for gaps
    const k = Math.floor((e.dist - e.histBase) / HIST_STEP);
    if (k >= 0 && k < e.hist.length && e.hist[k] < 0) e.hist[k] = this.time;
    e.topSpeed = Math.max(e.topSpeed, v.speed);
    e.maxG = Math.max(e.maxG, Math.hypot(v.gLat, v.gLong));
    if (e.finished) return;

    const lapPos = e.dist - (e.nextLine - L);
    // sectors
    if (e.nextLine > 0 || this.timeTrial) {
      const sec = clamp(Math.floor(lapPos / (L / 3)), 0, 2);
      if (sec > e.sector && lapPos >= 0) {
        const t = this.time - e.sectorStart;
        this.closeSector(e, e.sector, t);
        e.sector = sec; e.sectorStart = this.time;
      }
    }
    // telemetry trace for the player (every ~10 m)
    if (e.isPlayer && lapPos >= 0) {
      const tr2 = e.currentTrace;
      if (!tr2.length || lapPos - tr2[tr2.length - 1][0] >= 10) tr2.push([Math.round(lapPos), Math.round(v.speed * 36) / 10, Math.round(v.controls.throttle * 100), Math.round(v.controls.brake * 100), +(this.time - e.lapStart).toFixed(3), v.gear, Math.round(v.x * 10) / 10, Math.round(v.z * 10) / 10, +v.yaw.toFixed(3)]);
    }
    // track limits: all four wheels beyond the white line
    if (!e.pitState) {
      const off = v.wheels.every((w) => w.offTrack);
      if (off && v.speed > 4) { e.offTime += dt; if (e.offTime > 0.15 && !e.offExcursion) { e.offExcursion = true; e.lapValid = false; } }
      else if (!off) {
        if (e.offExcursion) {
          e.offExcursion = false;
          e.warnings++;
          if (this.rules.penalties && !this.timeTrial) {
            if (e.warnings === 3) { this.message('BLACK & WHITE FLAG — Track limits, final warning', 'warn', e); e.bwFlag = this.wallTime; }
            else if (e.warnings > 3) this.penalize(e, 5, 'Track limits');
            else this.message(`Track limits warning ${e.warnings}/3 — lap time deleted`, 'warn', e);
          } else if (e.isPlayer) this.message('Track limits — lap invalidated', 'warn', e);
        }
        e.offTime = 0;
      }
    }
    // pit entry trigger
    if (e.pitRequested && !e.pitState && this.phase === 'green') {
      const s = tr.wrapS(e.dist);
      if (within(s, tr.wrapS(tr.pit.entry - 25), tr.wrapS(tr.pit.entry), L)) { e.pitState = 'entering'; e.pitRequested = false; e.vehicle.ghost = false; e.pitLapBase = e.dist - tr.wrapS(e.dist - tr.pit.entry); this.message('Pit entry — limiter on, 80 km/h', 'info', e); }
    }
    // crossing the line
    if (e.dist >= e.nextLine) {
      if (this.timeTrial && e.nextLine === 0) { e.lapStart = this.time; e.sector = 0; e.sectorStart = this.time; e.lapValid = true; e.currentTrace = []; }
      else this.completeLap(e);
      e.nextLine += L;
    }
  }

  closeSector(e, idx, t) {
    e.sectorTimes[idx] = t;
    let color = 'yellow';
    if (e.lapValid && t < e.bestSectors[idx]) { e.bestSectors[idx] = t; color = 'green'; }
    if (e.lapValid && t < this.bestSectors[idx]) { this.bestSectors[idx] = t; color = 'purple'; }
    e.sectorColors = e.sectorColors || [];
    e.sectorColors[idx] = color;
  }

  completeLap(e) {
    const t = this.time - e.lapStart;
    this.closeSector(e, 2, this.time - e.sectorStart);
    e.lap++;
    const lap = { n: e.lap, time: t, sectors: e.sectorTimes.slice(), valid: e.lapValid, compound: e.compound, pit: !!e.pitLap };
    e.laps.push(lap);
    e.lastLap = t;
    if (e.lapValid && (!e.bestLap || t < e.bestLap)) {
      e.bestLap = t;
      if (e.isPlayer) { e.bestTelemetry = e.currentTrace.slice(); this.events.push({ type: 'bestLap', time: t }); }
      if (!this.bestLap || t < this.bestLap.time) {
        const first = !this.bestLap;
        this.bestLap = { time: t, entry: e };
        if (!first || this.timeTrial) this.message(`Fastest lap: #${e.number} ${e.code} ${fmt(t)}`, 'record', e);
      }
    }
    if (e.isPlayer) this.message(`Lap ${e.lap}: ${fmt(t)}${e.lapValid ? '' : ' (deleted)'}`, e.lapValid ? 'lap' : 'warn');
    e.lastTrace = e.currentTrace;
    e.currentTrace = [];
    e.lapStart = this.time;
    e.sectorStart = this.time;
    e.sector = 0;
    e.sectorTimes = [null, null, null];
    e.lapValid = true;
    e.pitLap = false;
    // DRS enabled after two laps
    if (!this.drsEnabled && e.position === 1 && e.lap >= 2 && this.rules.drs && !this.wet && this.mode !== 'timetrial') { this.drsEnabled = true; this.message('DRS ENABLED', 'flag'); }
    // finish
    if (!this.timeTrial) {
      if (!this.chequered && e.lap >= this.laps) { this.chequered = true; this.phase = 'chequered'; this.message('CHEQUERED FLAG', 'flag'); }
      if (this.chequered) this.finishEntry(e);
    } else if (e.lap >= this.laps) {
      this.finishEntry(e);
    }
    if (e.ai && this.rules.tyreWear) {
      const wear = Math.max(...e.vehicle.wheels.map((w) => w.wear));
      const mandatory = this.mode === 'endurance' && e.pitStops === 0 && e.lap >= Math.floor(this.laps / 2);
      if ((wear > 0.62 || mandatory) && e.lap < this.laps - 1) e.pitRequested = true;
    }
  }

  finishEntry(e) {
    if (e.finished) return;
    e.finished = true;
    e.finishTime = this.time;
    if (this.mode === 'endurance' && e.pitStops === 0 && this.rules.penalties && !e.retired) this.penalize(e, 30, 'Mandatory pit stop not served');
    this.finishOrder.push(e);
    if (e.isPlayer) { this.events.push({ type: 'finish' }); this.playerFinishedAt = this.wallTime; }
  }

  penalize(e, seconds, reason) {
    e.penalties += seconds;
    e.penaltyLog.push({ seconds, reason, lap: e.lap + 1, t: this.time });
    this.message(`${seconds}s TIME PENALTY — ${reason}`, 'penalty', e);
    if (e.isPlayer) this.events.push({ type: 'penalty' });
  }

  // ------------------------------------------------------------------ flags
  updateFlags(dt) {
    for (let k = 0; k < 3; k++) this.sectorYellow[k] = Math.max(0, this.sectorYellow[k] - dt);
    if (!this.rules.flags) return;
    const tr = this.track;
    for (const e of this.entries) {
      if (this.phase !== 'green' && this.phase !== 'chequered') break;
      if (e.pitState || e.finished || this.time < 5) continue;
      const v = e.vehicle;
      const off = Math.abs(v.q.lat) > tr.halfW + 3;
      if ((v.speed < 12 && off) || v.speed < 4) {
        const sec = this.sectorOf(tr.wrapS(e.dist));
        if (this.sectorYellow[sec] <= 0) this.message(`YELLOW FLAG — Sector ${sec + 1}`, 'flag');
        this.sectorYellow[sec] = 5;
      }
    }
    // player-specific flags
    const p = this.player;
    if (!p || p.finished) return;
    const pSec = this.sectorOf(tr.wrapS(p.dist));
    p.yellow = this.sectorYellow[pSec] > 0;
    // overtaking under yellow
    if (p.yellow && this.rules.penalties && this.phase === 'green') {
      if (!p.yellowCheck) p.yellowCheck = new Set(this.entries.filter((o) => o !== p && o.dist > p.dist && !o.pitState).map((o) => o.id));
      for (const o of this.entries) {
        if (p.yellowCheck.has(o.id) && o.dist < p.dist - 3 && o.vehicle.speed > 20) {
          p.yellowCheck.delete(o.id);
          this.penalize(p, 5, `Overtaking under yellow (#${o.number})`);
        }
      }
    } else p.yellowCheck = null;
    // blue flag: a car a lap ahead is right behind
    let blue = false;
    for (const o of this.entries) {
      if (o === p || o.pitState) continue;
      if (o.lap > p.lap && o.dist < p.dist && p.dist - o.dist < 50) blue = true;
    }
    if (blue && this.rules.flags) {
      if (!p.blue) this.message('BLUE FLAG — let the faster car through', 'flag');
      p.blueTime += dt;
      if (p.blueTime > 10 && this.rules.penalties) { p.blueTime = 0; this.penalize(p, 5, 'Ignoring blue flags'); }
    } else p.blueTime = Math.max(0, p.blueTime - dt);
    p.blue = blue;
  }

  updatePositions() {
    const sorted = this.entries.slice().sort((a, b) => {
      if (a.retired !== b.retired) return a.retired ? 1 : -1;
      if (a.finished && b.finished) return this.finishOrder.indexOf(a) - this.finishOrder.indexOf(b);
      if (a.finished !== b.finished) {
        const f = a.finished ? a : b, o = a.finished ? b : a;
        if (o.lap >= f.lap) return a.finished ? 1 : -1;
        return a.finished ? -1 : 1;
      }
      return b.dist - a.dist;
    });
    sorted.forEach((e, k) => { e.position = k + 1; });
    this.order = sorted;
  }

  // ------------------------------------------------------------------ pits
  pitBoxRel(e) { const tr = this.track; return (tr.pit.boxStart + e.grid * tr.pit.boxGap) - tr.pit.entry; }

  pitLatAt(e, s) {
    const tr = this.track, pit = tr.pit, L = tr.length;
    const rel = tr.wrapS(s - pit.entry);
    const len = pit.exit - pit.entry;
    const outer = -(tr.halfW - 1.2);
    const sm = (x) => x * x * (3 - 2 * x);
    if (rel > len + 80) return outer;
    if (rel < 70) return outer + (pit.offset - outer) * sm(clamp(rel / 70, 0, 1));
    if (rel < len - 70) return pit.offset;
    return pit.offset + (outer - pit.offset) * sm(clamp((rel - (len - 70)) / 70, 0, 1));
  }

  pitTarget(e) {
    const tr = this.track, pit = tr.pit;
    const rel = tr.wrapS(e.dist - pit.entry);
    const box = this.pitBoxRel(e);
    let speed = pit.limit;
    if (rel < 60) speed = Math.max(pit.limit, 60 - rel * 0.6);
    if (e.pitState === 'entering' || e.pitState === 'lane') speed = Math.min(speed, Math.sqrt(Math.max(0, 2 * 7 * (box - rel))) + 0.3);
    return { lat: this.pitLatAt(e, e.dist), speed };
  }

  autopilot(e, dt) {
    // player pit-lane autopilot reuses the AI controller logic
    if (!e._pilot) e._pilot = new AIDriver(e.vehicle, this.track, { skill: 0.95 }, 1);
    e._pilot.drive(dt, e, this.entries, this);
  }

  service(e) {
    const v = e.vehicle;
    let t = 2.4;
    const compound = e.isPlayer ? (this.cfg.pitCompound || (this.wet ? 'wet' : e.compound)) : (this.wet ? 'wet' : e.compound === 'soft' ? 'medium' : 'hard');
    v.p.compound = COMPOUNDS[compound];
    e.compound = compound;
    for (const w of v.wheels) { w.wear = 0; w.temp = 70; }
    if (this.rules.fuel && v.p.fuel0 > 0) { const add = Math.max(0, v.p.fuel0 - v.fuel); t += add * 0.2; v.fuel += add; }
    if (v.damage.front > 0.15 || v.damage.rear > 0.15) { t += 6; v.damage.front = 0; v.damage.rear = 0; }
    if (e.ai) e.ai.refreshProfile();
    return t;
  }

  // called each fixed step after physics for pitting cars
  pitLogic(e, dt) {
    if (!e.pitState) return;
    const tr = this.track, pit = tr.pit;
    const rel = tr.wrapS(e.dist - pit.entry);
    const len = pit.exit - pit.entry;
    const box = this.pitBoxRel(e);
    const v = e.vehicle;
    if (e.pitState === 'entering' && rel > 70) e.pitState = 'lane';
    if (e.pitState === 'lane' && rel >= box - 1.2 && v.speed < 1.2) {
      e.pitState = 'stopped'; e.pitTimer = this.service(e); e.pitLap = true;
      this.message(`Pit stop — ${COMPOUNDS[e.compound].name} tyres`, 'info', e);
    }
    if (e.pitState === 'lane' && rel > box + 4) { e.pitState = 'stopped'; e.pitTimer = this.service(e); } // overshoot safety
    if (e.pitState === 'stopped') { e.pitTimer -= dt; if (e.pitTimer <= 0) { e.pitState = 'exiting'; e.pitStops++; this.message('Released — go go go!', 'info', e); } }
    if (e.pitState === 'exiting' && rel > len + 60 && rel < len + 400) { e.pitState = null; if (e._pilot) e._pilot = null; }
  }

  recoverCar(e) {
    const tr = this.track, v = e.vehicle;
    const s = tr.wrapS(e.dist);
    let lat = clamp(v.q.lat, -tr.halfW + 2, tr.halfW - 2);
    v.recover(tr, s, lat);
    v.ghost = true;
    e.ghostTimer = 3;
    e.lapValid = false;
    if (e.isPlayer) this.message('Car recovered to the track — lap invalidated', 'warn', e);
  }

  // per-frame housekeeping not tied to the physics rate
  frame(dt) {
    for (const e of this.entries) {
      if (e.ghostTimer > 0) { e.ghostTimer -= dt; if (e.ghostTimer <= 0) e.vehicle.ghost = false; }
      if (e.pitState) e.vehicle.ghost = true;
      else if (e.ghostTimer <= 0) e.vehicle.ghost = false;
    }
    // finish timeout for the rest of the field
    if (this.playerFinishedAt != null && !this.done) {
      const waiting = this.entries.filter((e) => !e.finished && !e.retired);
      if (!waiting.length || this.wallTime - this.playerFinishedAt > 40) {
        for (const e of waiting) { e.finished = true; e.dnfTime = true; e.finishTime = null; this.finishOrder.push(e); }
        this.done = true;
      }
    }
  }

  classification() {
    const L = this.track.length;
    const list = this.entries.map((e) => {
      const total = e.finishTime != null ? e.finishTime + e.penalties : null;
      return { e, laps: e.lap, total, dist: e.dist };
    });
    list.sort((a, b) => {
      if (a.e.retired !== b.e.retired) return a.e.retired ? 1 : -1;
      if (a.laps !== b.laps) return b.laps - a.laps;
      if (a.total != null && b.total != null) return a.total - b.total;
      if (a.total != null) return -1;
      if (b.total != null) return 1;
      return b.dist - a.dist;
    });
    const leader = list[0];
    return list.map((r, k) => ({
      pos: k + 1, id: r.e.id, name: r.e.name, code: r.e.code, number: r.e.number, isPlayer: r.e.isPlayer, color: r.e.color,
      laps: r.laps, total: r.total, gap: k === 0 ? null : r.laps < leader.laps ? `+${leader.laps - r.laps} LAP${leader.laps - r.laps > 1 ? 'S' : ''}` : r.total != null && leader.total != null ? r.total - leader.total : null,
      bestLap: r.e.bestLap, penalties: r.e.penalties, penaltyLog: r.e.penaltyLog, pitStops: r.e.pitStops, startPos: r.e.startPos, retired: r.e.retired,
      fastest: this.bestLap && this.bestLap.entry === r.e,
    }));
  }
}

function within(s, a, b, L) { return a <= b ? s >= a && s <= b : s >= a || s <= b; }
function fmt(t) { const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s.toFixed(3).padStart(6, '0')}`; }

// 2D oriented-box overlap (separating axis test) between two vehicles.
export function obb(A, B) {
  const boxes = [A, B].map((v) => {
    const s = Math.sin(v.yaw), c = Math.cos(v.yaw);
    return { x: v.x, z: v.z, f: [s, c], l: [c, -s], hl: v.car.dims.length / 2 - 0.05, hw: v.car.dims.width / 2 - 0.08 };
  });
  const [a, b] = boxes;
  const axes = [a.f, a.l, b.f, b.l];
  const d = [b.x - a.x, b.z - a.z];
  let minPen = Infinity, nrm = null;
  for (const ax of axes) {
    const ra = a.hl * Math.abs(a.f[0] * ax[0] + a.f[1] * ax[1]) + a.hw * Math.abs(a.l[0] * ax[0] + a.l[1] * ax[1]);
    const rb = b.hl * Math.abs(b.f[0] * ax[0] + b.f[1] * ax[1]) + b.hw * Math.abs(b.l[0] * ax[0] + b.l[1] * ax[1]);
    const dist = d[0] * ax[0] + d[1] * ax[1];
    const pen = ra + rb - Math.abs(dist);
    if (!(pen > 0)) return null; // (also when a place is not a number)
    if (pen < minPen) { minPen = pen; nrm = dist < 0 ? [-ax[0], -ax[1]] : [ax[0], ax[1]]; }
  }
  // contact point: deepest corner of B into A (or vice versa)
  const corners = (bx) => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, j]) => [bx.x + bx.f[0] * bx.hl * i + bx.l[0] * bx.hw * j, bx.z + bx.f[1] * bx.hl * i + bx.l[1] * bx.hw * j]);
  let cp = null, best = Infinity;
  for (const p of corners(b)) { const pr = (p[0] - a.x) * nrm[0] + (p[1] - a.z) * nrm[1]; if (pr < best) { best = pr; cp = p; } }
  // two flat sides meet along a line, not at a corner: the push goes through the middle of
  // what touches, so a square hit from behind does not spin anybody
  const inside = (p, bx) => Math.abs((p[0] - bx.x) * bx.f[0] + (p[1] - bx.z) * bx.f[1]) < bx.hl + 0.06 && Math.abs((p[0] - bx.x) * bx.l[0] + (p[1] - bx.z) * bx.l[1]) < bx.hw + 0.06;
  let sx = 0, sz = 0, sn = 0; for (const p of corners(b)) if (inside(p, a)) { sx += p[0]; sz += p[1]; sn++; } for (const p of corners(a)) if (inside(p, b)) { sx += p[0]; sz += p[1]; sn++; } if (sn > 1) cp = [sx / sn, sz / sn];
  const frontA = ((cp[0] - a.x) * a.f[0] + (cp[1] - a.z) * a.f[1]) > a.hl * 0.45;
  const frontB = ((cp[0] - b.x) * b.f[0] + (cp[1] - b.z) * b.f[1]) > b.hl * 0.45;
  return { n: nrm, pen: minPen, cx: cp[0], cz: cp[1], frontA, frontB, impact: 0 };
}

export function resolve(A, B, h) {
  const n = h.n;
  const mA = A.mass, mB = B.mass;
  const IA = mA * A.p.yawRadius ** 2, IB = mB * B.p.yawRadius ** 2;
  // separate
  const tot = mA + mB;
  A.x -= n[0] * h.pen * (mB / tot); A.z -= n[1] * h.pen * (mB / tot);
  B.x += n[0] * h.pen * (mA / tot); B.z += n[1] * h.pen * (mA / tot);
  const rA = [h.cx - A.x, h.cz - A.z], rB = [h.cx - B.x, h.cz - B.z];
  const vA = [A.vx + A.r * rA[1], A.vz - A.r * rA[0]];
  const vB = [B.vx + B.r * rB[1], B.vz - B.r * rB[0]];
  const vrel = [vB[0] - vA[0], vB[1] - vA[1]];
  const vn = vrel[0] * n[0] + vrel[1] * n[1];
  if (vn >= 0) return;
  const crA = rA[1] * n[0] - rA[0] * n[1], crB = rB[1] * n[0] - rB[0] * n[1];
  // Bodywork crumples and tyres scrub, so contacts transfer less spin than a
  // rigid-body bounce would: soften the rotational response.
  const e = 0.15, spinK = 0.5;
  const IA2 = IA / spinK, IB2 = IB / spinK;
  const j = -(1 + e) * vn / (1 / mA + 1 / mB + crA * crA / IA2 + crB * crB / IB2);
  // friction
  const t = [-n[1], n[0]];
  const vt = vrel[0] * t[0] + vrel[1] * t[1];
  const ctA = rA[1] * t[0] - rA[0] * t[1], ctB = rB[1] * t[0] - rB[0] * t[1];
  let jt = -vt / (1 / mA + 1 / mB + ctA * ctA / IA2 + ctB * ctB / IB2);
  jt = clamp(jt, -0.2 * j, 0.2 * j);
  const ix = n[0] * j + t[0] * jt, iz = n[1] * j + t[1] * jt;
  A.vx -= ix / mA; A.vz -= iz / mA; A.r -= (rA[1] * ix - rA[0] * iz) / IA2;
  B.vx += ix / mB; B.vz += iz / mB; B.r += (rB[1] * ix - rB[0] * iz) / IB2;
  h.impact = -vn;
}
