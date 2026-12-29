// A drive without a race: the race controller's clock, physics steps and driver input,
// with no laps, rivals, flags, penalties or pit stops. The page and HUD treat it as a
// session that is always running.
import { Race } from '../race.js';

export class RoamSession extends Race {
  constructor(city, cfg) {
    super(city, { ...cfg, mode: 'timetrial', opponents: 0, laps: 1, rules: { ...cfg.rules, penalties: false, flags: false, drs: false, tyreWear: false, fuel: false, ghost: false } });
    this.roam = true; this.player.vehicle.opts.street = true; this.messages.length = 0; this.message('Free Roam: the whole city is open. R puts the car back on the road.', 'info');
  }
  buildGrid() {
    super.buildGrid(); const c = this.track, e = this.player, v = e.vehicle, at = c.spawn(), p = c.pointAt(at.s, at.lat); this.put(v, p.x, p.y, p.z, p.heading);
    e.nextLine = 1e12; e.driven = 0; e.lapStart = 0;
  }
  put(v, x, y, z, yaw) { v.place(x, z, yaw, y); v.steerAngle = 0; v.axF = v.ayL = 0; v.vx = v.vz = v.r = 0; for (const w of v.wheels) w.omega = 0; v.trackIdx = -1; if (!v.p.ev) v.gear = 1; }

  // distance and top speed are all there is to keep
  // A car in deep water, or past the end of the land, is brought back after a moment.
  score(e, dt) { const v = e.vehicle; this.under = this.track.drowned(v.x, v.z) ? (this.under || 0) + dt : 0; if (this.under > 1.1) { this.under = 0; this.recoverCar(e); return; } if (v.speed > 0.3) e.driven += v.speed * dt; e.dist = e.driven; e.topSpeed = Math.max(e.topSpeed, v.speed); e.maxG = Math.max(e.maxG, Math.hypot(v.gLat, v.gLong)); }
  aeroInteraction() { for (const e of this.entries) { e.vehicle.tow = 0; e.vehicle.drsOpen = e.vehicle.drsAvailable = false; } }
  // the city's traffic (life/traffic.js) meets the player at the pace of the physics
  collisions() { this.life?.traffic.physics(1 / 240, this.player.vehicle, this.events); }
  updateFlags() {}
  updatePositions() { this.order = this.entries; }
  pitLogic() {}

  // back on the nearest road, repaired
  recoverCar(e) {
    const v = e.vehicle, r = this.track.rescue(v.x, v.z, v.yaw); this.put(v, r.x, r.y, r.z, r.yaw); for (const k in v.damage) if (typeof v.damage[k] === 'number') v.damage[k] = 0; v.damagePull = 0; this.life?.traffic.makeRoom(r.x, r.z);
    this.message('Back on the road, car repaired', 'info');
  }
}
