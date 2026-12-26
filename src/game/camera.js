// Camera rig: chase, far chase, bonnet, cockpit and trackside TV cameras.
import * as THREE from 'three';

export const CAMERA_MODES = ['chase', 'far', 'bonnet', 'cockpit', 'tv'];
const NAMES = { chase: 'Chase', far: 'Far chase', bonnet: 'Bonnet', cockpit: 'Cockpit', tv: 'TV' };
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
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
    // trackside camera positions
    this.tv = [];
    for (let s = 0; s < track.length; s += 170) {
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

  update(dt, v, pose, model, opts = {}) {
    const cam = this.camera;
    const fwdX = Math.sin(pose.yaw), fwdZ = Math.cos(pose.yaw);
    const speed = v.speed;
    const back = opts.lookBack ? Math.PI : 0;
    const baseFov = this.settings.fov || 62;
    const shakeAmt = (this.settings.shake ?? 0.6) * (Math.min(1, speed / 80) * 0.02 + Math.abs(v.susp.bump) * 0.05);
    this.shakeT += dt * 30;
    const shake = (k) => Math.sin(this.shakeT * (1.3 + k) + k * 7) * shakeAmt;
    if (this.mode === 'chase' || this.mode === 'far') {
      const far = this.mode === 'far';
      const dist = far ? 9.5 : 6.2, h = far ? 3.0 : 2.0;
      // camera swings with the car's travel direction, lagging the yaw
      const travel = speed > 3 ? Math.atan2(v.vx, v.vz) : pose.yaw;
      const target = dampAngle(pose.yaw, travel, 1, 1) * 0.35 + pose.yaw * 0.65;
      if (!this.init) { this.yaw = pose.yaw; this.init = true; this.pos.set(pose.x - fwdX * dist, pose.y + h, pose.z - fwdZ * dist); }
      this.yaw = dampAngle(this.yaw, target + back, 7.5, dt);
      const d = dist + Math.min(1.2, speed * 0.012);
      const want = new THREE.Vector3(pose.x - Math.sin(this.yaw) * d, pose.y + h + v.susp.heave, pose.z - Math.cos(this.yaw) * d);
      this.pos.x = damp(this.pos.x, want.x, 18, dt); this.pos.z = damp(this.pos.z, want.z, 18, dt); this.pos.y = damp(this.pos.y, want.y, 6, dt);
      const ground = (opts.groundAt ? opts.groundAt(this.pos.x, this.pos.z, this.pos.y) : pose.y) + 0.6;
      if (this.pos.y < ground) this.pos.y = ground;
      // a car stuck against a barrier: stay on the circuit's side of it, looking down,
      // instead of ending up inside a grandstand
      const t = this.track, q = t.project(this.pos.x, this.pos.z, v.q.i ?? -1, this.q ??= {}), lim = (q.lat > 0 ? t.barL : t.barR)[q.i] - 0.4, over = Math.abs(q.lat) - lim;
      if (over > 0) { const k = Math.sign(q.lat) * over; this.pos.x -= t.nx[q.i] * k; this.pos.z -= t.nz[q.i] * k; this.pos.y = Math.max(this.pos.y, pose.y + h + Math.min(1.6, over * 0.5)); }
      // under a tunnel ceiling the camera stays below it, lamps and fans included
      const top = t.tunnel ? q.y + t.ceiling(q.i, q.lat) - 1.15 : Infinity; if (this.pos.y > top) this.pos.y = top;
      this.look.set(pose.x + Math.sin(this.yaw) * 4, pose.y + 0.9, pose.z + Math.cos(this.yaw) * 4);
      cam.position.copy(this.pos);
      cam.position.y += shake(1); cam.position.x += shake(2) * 0.5;
      cam.lookAt(this.look);
      cam.fov = damp(cam.fov, baseFov + Math.min(14, speed * 0.11), 3, dt);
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
      for (const c of this.tv) {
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
