import * as THREE from 'three';
import { Camera, damp } from './Camera.js';

const UP = new THREE.Vector3(0, 1, 0);

/**
 * Owns the render camera and blends between two rigs:
 *  - `showcase`: the spec's damped angled Camera, slowly orbiting the car (menus, garage, intro)
 *  - chase rig: speed-aware driving camera (CHASE / FAR / HOOD)
 *
 * `blend` 0 → showcase, 1 → chase. Tween it for seamless cinematic hand-offs.
 * Zero allocations per frame.
 */
export class CameraDirector {
  constructor() {
    this.instance = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 5000);

    this.showcase = new Camera({
      fov: 30,
      offset: new THREE.Vector3(5.8, 1.7, 7.6),
      followDamping: 5,
      zoomDamping: 6,
      panDamping: 5,
      minZoom: 0.7,
      maxZoom: 1.7,
      lookAheadStrength: 0,
    });
    this.showcaseFov = 30;
    this.orbitSpeed = 0.06;
    this.focusLift = 0.75;

    this.mode = 'CHASE';
    this.blend = 0;
    this.frameShift = 0; // 0..1 slides the subject right to make room for a menu column
    this._w = window.innerWidth;
    this._h = window.innerHeight;
    this.shake = 0;
    this.speedFov = 0;
    this.boostKick = 0;

    // Chase rig state
    this._chasePos = new THREE.Vector3();
    this._chaseLook = new THREE.Vector3();
    this._chaseQuat = new THREE.Quaternion();
    this._camYaw = 0;
    this._height = 2.3;
    this._dist = 7;
    this._fov = 60;

    // Scratch
    this._m = new THREE.Matrix4();
    this._focus = new THREE.Vector3();
    this._q = new THREE.Quaternion();
    this._p = new THREE.Vector3();
    this._t = 0;
  }

  attachControls(dom) {
    this.showcase.attachControls(dom);
  }

  /** Follow target: an Object3D whose position is the car's interpolated pose. */
  setTarget(object3D) {
    this._target = object3D;
    this._focus.copy(object3D.position);
    this._focus.y += this.focusLift;
    this.showcase.setTarget(this._focus, null, true);
    this._camYaw = object3D.rotation.y;
  }

  resize(width, height) {
    this._w = width;
    this._h = height;
    this.instance.aspect = width / height;
    this.instance.updateProjectionMatrix();
    this.showcase.resize(width, height);
  }

  addShake(amount) {
    this.shake = Math.min(1.2, this.shake + amount);
  }

  /**
   * @param {number} dt real frame delta
   * @param {number} yaw car heading (radians around Y)
   * @param {number} speed m/s
   * @param {boolean} boosting
   */
  update(dt, yaw, speed, boosting) {
    const target = this._target;
    if (!target) return;
    this._t += dt;

    // --- Showcase rig (spec Camera) -------------------------------------------------
    this._focus.copy(target.position);
    this._focus.y += this.focusLift;
    this.showcase.enabled = this.blend < 0.5;
    if (this.orbitSpeed !== 0) this.showcase.baseOffset.applyAxisAngle(UP, this.orbitSpeed * dt);
    this.showcase.update(dt);

    // --- Chase rig ------------------------------------------------------------------
    const hood = this.mode === 'HOOD';
    const far = this.mode === 'FAR';
    const kmh = speed * 3.6;
    this.boostKick = damp(this.boostKick, boosting ? 1 : 0, 3.2, dt);

    const desiredDist = hood ? 0 : (far ? 10.5 : 6.4) + Math.min(kmh / 300, 1) * (far ? 2.2 : 1.6) + this.boostKick * 0.9;
    const desiredHeight = hood ? 1.12 : far ? 3.6 : 2.05;
    this._dist = damp(this._dist, desiredDist, 4, dt);
    this._height = damp(this._height, desiredHeight, 4, dt);

    // Yaw lag gives the camera a natural swing into corners
    let dy = yaw - this._camYaw;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    this._camYaw += dy * (1 - Math.exp(-(hood ? 18 : 4.2) * dt));

    const sx = Math.sin(this._camYaw);
    const cz = Math.cos(this._camYaw);
    const p = target.position;
    this._chasePos.set(p.x - sx * this._dist, p.y + this._height, p.z - cz * this._dist);
    if (hood) {
      this._chasePos.x += sx * 0.35;
      this._chasePos.z += cz * 0.35;
    }
    const lookAhead = hood ? 40 : 9 + Math.min(kmh / 300, 1) * 4;
    this._chaseLook.set(p.x + sx * lookAhead, p.y + (hood ? 0.9 : 0.95), p.z + cz * lookAhead);

    // Camera shake (collision impulses + high-speed road buzz), deterministic noise
    this.shake = damp(this.shake, 0, 4.5, dt);
    const buzz = Math.min(kmh / 320, 1) * 0.012 + this.boostKick * 0.012;
    const amp = this.shake * 0.22 + buzz;
    if (amp > 0.0005) {
      const t = this._t;
      this._chasePos.x += (Math.sin(t * 41.3) + Math.sin(t * 23.7)) * amp * 0.5;
      this._chasePos.y += (Math.sin(t * 37.1 + 1.3) + Math.sin(t * 19.9)) * amp * 0.5;
    }

    this._m.lookAt(this._chasePos, this._chaseLook, UP);
    this._chaseQuat.setFromRotationMatrix(this._m);

    const chaseFov = (hood ? 68 : 56) + Math.min(kmh / 300, 1) * 9 + this.boostKick * 7;

    // --- Blend ----------------------------------------------------------------------
    const b = this.blend;
    const cam = this.instance;
    cam.position.lerpVectors(this.showcase.instance.position, this._chasePos, b);
    cam.quaternion.slerpQuaternions(this.showcase.instance.quaternion, this._chaseQuat, b);
    const fov = this.showcaseFov + (chaseFov - this.showcaseFov) * b;
    const fovChanged = Math.abs(fov - cam.fov) > 0.01;
    cam.fov = fov;
    const shift = this.frameShift * (this._w < 800 ? 0.25 : 1);
    if (shift > 0.001) {
      cam.setViewOffset(this._w, this._h, -this._w * 0.17 * shift, 0, this._w, this._h);
    } else if (cam.view && cam.view.enabled) {
      cam.clearViewOffset();
    } else if (fovChanged) {
      cam.updateProjectionMatrix();
    }
  }
}
