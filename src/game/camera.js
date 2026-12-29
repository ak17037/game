// Camera rig: chase, far chase, bonnet, cockpit and trackside TV cameras.
import * as THREE from 'three';

export const CAMERA_MODES = ['chase', 'far', 'bonnet', 'cockpit', 'tv'];
const NAMES = { chase: 'Chase', far: 'Far chase', bonnet: 'Bonnet', cockpit: 'Cockpit', tv: 'TV' };
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
// Follows a target that moves from `from` to `to` during the frame. Damping towards the
// end point only would let the distance kept to a fast car depend on the length of each
// frame: at 300 km/h it jumped by 30 cm whenever a frame took twice as long.
const chase = (x, from, to, k, dt) => { if (!(dt > 0)) return x; const lag = (to - from) / (k * dt); return to - lag + (x - from + lag) * Math.exp(-k * dt); };
function dampAngle(a, b, k, dt) { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * (1 - Math.exp(-k * dt)); }

export class CameraRig {
  constructor(track, settings) {
    this.track = track;
    this.settings = settings;
    this.camera = new THREE.PerspectiveCamera(settings.fov || 62, 1, 0.08, 24000);
    this.mode = CAMERA_MODES.includes(settings.camera) ? settings.camera : 'chase';
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.yaw = 0;
    this.init = false;
    this.shakeT = 0;
    this.want = new THREE.Vector3(); this.was = new THREE.Vector3();
    // the driver's head: offset from the eye point and its speed (x left, y up, z ahead, roll)
    this.head = new Float64Array(4); this.headV = new Float64Array(4);
    this.qa = new THREE.Quaternion(); this.qb = new THREE.Quaternion(); this.euler = new THREE.Euler(0, 0, 0, 'YXZ');
    // trackside camera positions
    this.tv = [];
    if (track.tvSpots) for (const [x, y, z] of track.tvSpots()) this.tv.push({ s: 0, pos: new THREE.Vector3(x, y, z) });
    else for (let s = 0; s < track.length; s += 170) {
      const i = track.wrap(Math.round(s / track.ds));
      const side = track.curv[i] > 0 ? -1 : 1;
      const bar = side > 0 ? track.barL[i] : track.barR[i];
      // inside a tunnel the camera hangs over the walkway instead of standing outside
      const inside = track.tunnel?.[i], p = track.pointAt(s, side * (inside ? bar + 0.7 : bar + 6));
      this.tv.push({ s, pos: new THREE.Vector3(p.x, p.y + (inside ? 3 : 4.5 + Math.random() * 3), p.z) });
    }
  }

  get name() { return NAMES[this.mode]; }
  next() { this.mode = CAMERA_MODES[(CAMERA_MODES.indexOf(this.mode) + 1) % CAMERA_MODES.length]; this.init = false; return this.mode; }

  // Sprung and damped like a neck, moved by what the driver feels, never more than a few
  // centimetres. Small fixed steps keep it the same at every frame rate.
  sway(dt, v) {
    const { head: h, headV: u } = this, lim = (x, m) => Math.max(-m, Math.min(m, x));
    const to = [lim(-v.gLat * 0.016, 0.035), lim(-Math.abs(v.gLong) * 0.004 + v.susp.bump * 0.004, 0.012), lim(-v.gLong * 0.018, 0.035), lim(v.gLat * 0.007, 0.016)];
    const n = Math.min(12, Math.ceil(dt / 0.005)), t = dt / Math.max(1, n), w = 11;
    for (let k = 0; k < n; k++) for (let i = 0; i < 4; i++) { u[i] += ((to[i] - h[i]) * w * w - 2 * 0.85 * w * u[i]) * t; h[i] += u[i] * t; }
    for (let i = 0; i < 4; i++) { const m = i === 3 ? 0.02 : 0.04; if (Math.abs(h[i]) > m) { h[i] = Math.sign(h[i]) * m; u[i] = 0; } }
  }

  update(dt, v, pose, model, opts = {}) {
    const cam = this.camera, cabin = this.mode === 'cockpit' && model.cockpit;
    cam.near = this.mode === 'cockpit' ? 0.05 : 0.08;
    const fwdX = Math.sin(pose.yaw), fwdZ = Math.cos(pose.yaw);
    const speed = v.speed;
    const back = opts.lookBack ? Math.PI : 0;
    const baseFov = this.settings.fov || 62;
    const shakeAmt = (this.settings.shake ?? 0.6) * (Math.min(1, speed / 80) * 0.02 + Math.abs(v.susp.bump) * 0.05);
    this.shakeT += dt * 30;
    const shake = (k) => Math.sin(this.shakeT * (1.3 + k) + k * 7) * shakeAmt;
    if (this.mode === 'chase' || this.mode === 'far') {
      const far = this.mode === 'far';
      // Free Roam: further back and higher, slower to swing round, so the street is in view
      // and small corrections do not shake the picture
      const free = !!this.track.roam, dist = far ? (free ? 11 : 9.5) : free ? 7.2 : 6.2, h = far ? (free ? 3.7 : 3.0) : free ? 2.45 : 2.0;
      // camera swings with the car's travel direction, lagging the yaw
      const travel = speed > 3 ? Math.atan2(v.vx, v.vz) : pose.yaw;
      const target = dampAngle(pose.yaw, travel, 1, 1) * 0.35 + pose.yaw * 0.65;
      const fresh = !this.init; if (fresh) { this.yaw = pose.yaw; this.init = true; }
      this.yaw = dampAngle(this.yaw, target + back, back ? 12 : free ? 3.6 + Math.min(1.6, speed * 0.05) : 7.5, dt);
      const d = dist + Math.min(free ? 2 : 1.2, speed * (free ? 0.035 : 0.012));
      const want = this.want.set(pose.x - Math.sin(this.yaw) * d, pose.y + h + pose.susp.heave, pose.z - Math.cos(this.yaw) * d), was = this.was;
      if (fresh || was.distanceToSquared(want) > 400) { was.copy(want); this.pos.copy(want); }
      this.pos.x = chase(this.pos.x, was.x, want.x, 18, dt); this.pos.z = chase(this.pos.z, was.z, want.z, 18, dt); this.pos.y = chase(this.pos.y, was.y, want.y, 6, dt);
      was.copy(want);
      const ground = (opts.groundAt ? opts.groundAt(this.pos.x, this.pos.z, this.pos.y) : pose.y) + 0.6;
      if (this.pos.y < ground) this.pos.y = ground;
      // a car stuck against a barrier: stay on the circuit's side of it, looking down,
      // instead of ending up inside a grandstand
      const t = this.track, q = t.project(this.pos.x, this.pos.z, v.q.i ?? -1, this.q ??= {}), lim = (q.lat > 0 ? t.barL : t.barR)[q.i] - 0.4, over = Math.abs(q.lat) - lim;
      if (over > 0) { const k = Math.sign(q.lat) * over; this.pos.x -= t.nx[q.i] * k; this.pos.z -= t.nz[q.i] * k; this.pos.y = Math.max(this.pos.y, pose.y + h + Math.min(1.6, over * 0.5)); }
      t.clearSight?.(pose.x, pose.y, pose.z, this.pos); // in a city: in front of the wall behind the car
      // under a tunnel ceiling the camera stays below it, lamps and fans included
      const top = t.tunnel ? q.y + t.ceiling(q.i, q.lat) - 1.15 : Infinity; if (this.pos.y > top) this.pos.y = top;
      // the view leads into the bend
      this.lead = damp(this.lead || 0, free && !back ? Math.max(-0.2, Math.min(0.2, v.r * 0.16)) : 0, 2.6, dt); const at = this.yaw + this.lead;
      this.look.set(pose.x + Math.sin(at) * 4, pose.y + (free ? 1.05 : 0.9), pose.z + Math.cos(at) * 4);
      cam.position.copy(this.pos);
      // over the roofs of cars that stand between it and the player: up quickly, down slowly
      const roofs = t.overSight ? Math.max(0, pose.y + t.overSight(pose.x, pose.z, this.pos) - this.pos.y) : 0; this.over = fresh ? roofs : damp(this.over || 0, roofs, roofs > (this.over || 0) ? 9 : 2.4, dt);
      cam.position.y = Math.min(cam.position.y + this.over, Math.max(top, cam.position.y));
      cam.position.y += shake(1); cam.position.x += shake(2) * 0.5;
      cam.lookAt(this.look);
      cam.fov = damp(cam.fov, baseFov + Math.min(14, speed * 0.11), 3, dt);
    } else if (cabin) {
      this.sway(dt, v);
      const h = this.head, E = cabin.eye, k = this.settings.shake ?? 0.6; model.body.updateWorldMatrix(true, true);
      cam.position.set(E.x + h[0], E.y + h[1] + shake(3) * 0.1 * k, E.z + h[2]).applyMatrix4(cabin.shell.matrixWorld);
      // the eyes hold the horizon better than the car does: they take half of its lean
      this.qa.setFromEuler(this.euler.set(-pose.susp.pitch * 0.5, 0, pose.susp.roll * 0.5)).premultiply(this.qb.setFromRotationMatrix(cabin.shell.matrixWorld));
      cam.quaternion.setFromEuler(this.euler.set(back ? -0.03 : -0.085, back ? 0 : Math.PI, h[3])).premultiply(this.qa);
      cam.fov = Math.max(55, Math.min(95, this.settings.cockpitFov || 75));
    } else if (this.mode === 'bonnet' || this.mode === 'cockpit') {
      const ck = this.mode === 'cockpit';
      const local = ck && model.eye ? model.eye.clone() : ck ? new THREE.Vector3(0.36, 1.02 * (v.car.dims.height / 1.2), -0.25) : new THREE.Vector3(0, v.car.dims.height * 0.82, model.bounds.zF - 1.2);
      // head moves against the G forces
      if (ck) { local.x += -v.gLat * 0.035; local.z += -v.gLong * 0.03; local.y += -Math.abs(v.gLong) * 0.01; }
      // parents too: the car has already moved this frame, and a camera fixed to last
      // frame's position would trail further behind the driver the faster the car goes
      model.body.updateWorldMatrix(true, true);
      const world = local.clone().applyMatrix4(model.body.children[0].matrixWorld);
      cam.position.copy(world);
      const ahead = new THREE.Vector3(local.x * 0.2, local.y - (ck ? 0.25 : 0.4), local.z + 30 * (back ? -1 : 1)).applyMatrix4(model.body.children[0].matrixWorld);
      cam.lookAt(ahead);
      cam.position.y += shake(3) * 0.6;
      cam.fov = damp(cam.fov, (ck ? baseFov + 6 : baseFov) + Math.min(8, speed * 0.06), 3, dt);
    } else {
      // TV: nearest trackside camera ahead of or just behind the car
      const s = v.q.s;
      let best = this.tv[0], bd = Infinity;
      if (this.track.tvSpots) { // in a city: the nearest one, kept until another is clearly nearer
        for (const c of this.tv) { const d = Math.hypot(c.pos.x - pose.x, c.pos.z - pose.z) * (c === this.tvCam ? 0.7 : 1); if (d < bd) { bd = d; best = c; } }
      } else for (const c of this.tv) {
        let d = c.s - s; const L = this.track.length;
        if (d < -L / 2) d += L; if (d > L / 2) d -= L;
        const score = d > -60 && d < 120 ? Math.abs(d - 30) : 1e9;
        if (score < bd) { bd = score; best = c; }
      }
      if (this.tvCam !== best) { this.tvCam = best; cam.position.copy(best.pos); }
      this.look.set(damp(this.look.x, pose.x, 10, dt), damp(this.look.y, pose.y + 0.6, 10, dt), damp(this.look.z, pose.z, 10, dt));
      if (!this.init) { this.look.set(pose.x, pose.y, pose.z); this.init = true; }
      cam.lookAt(this.look);
      const dist = cam.position.distanceTo(this.look);
      cam.fov = damp(cam.fov, THREE.MathUtils.clamp(2 * Math.atan(7 / dist) * 180 / Math.PI, 8, 60), 4, dt);
    }
    cam.updateProjectionMatrix();
  }
}
