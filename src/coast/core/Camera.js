import * as THREE from 'three';

const damp = (current, target, lambda, dt) =>
  THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));

/**
 * Generic, frame-rate-independent damped angled camera rig (from the spec).
 * Works with any movable subject via setTarget(), with velocity look-ahead,
 * smooth scroll-zoom, and optional click-drag pan with spring return.
 * Zero allocations per frame.
 *
 * Extension: `enabled` gates the input listeners so the rig can sit idle
 * while another camera is driving the view.
 */
export class Camera {
  /**
   * @param {Object} [options]
   * @param {number} [options.fov=35]
   * @param {THREE.Vector3} [options.offset]         Camera angle offset relative to target
   * @param {number} [options.followDamping=6.0]     Higher = tighter follow, lower = silkier lag
   * @param {number} [options.zoomDamping=8.0]
   * @param {number} [options.panDamping=7.0]
   * @param {number} [options.minZoom=0.55]
   * @param {number} [options.maxZoom=1.8]
   * @param {number} [options.lookAheadStrength=0.25] Subtle lead in direction of target velocity
   */
  constructor({
    fov = 35,
    offset = new THREE.Vector3(14, 18, 16),
    followDamping = 6.0,
    zoomDamping = 8.0,
    panDamping = 7.0,
    minZoom = 0.55,
    maxZoom = 1.8,
    lookAheadStrength = 0.25,
  } = {}) {
    this.instance = new THREE.PerspectiveCamera(
      fov,
      window.innerWidth / window.innerHeight,
      0.5,
      250
    );

    this.baseOffset = offset.clone();
    this.followDamping = followDamping;
    this.zoomDamping = zoomDamping;
    this.panDamping = panDamping;
    this.minZoom = minZoom;
    this.maxZoom = maxZoom;
    this.lookAheadStrength = lookAheadStrength;
    this.enabled = true;

    // Follow target & optional velocity reference
    this._targetObject = null;
    this._targetVelocity = null;

    // Runtime state (pre-allocated — zero GC in update)
    this._currentFocus = new THREE.Vector3();
    this._desiredFocus = new THREE.Vector3();
    this._panOffset = new THREE.Vector3();
    this._desiredPan = new THREE.Vector3();
    this._scratchOffset = new THREE.Vector3();

    this._zoom = 1.0;
    this._desiredZoom = 1.0;

    // Drag-pan state
    this._isDragging = false;
    this._dragStartX = 0;
    this._dragStartY = 0;
    this._panSensitivity = 0.025;
  }

  /** Attach any Object3D or Vector3-like target to follow */
  setTarget(object3D, velocityRef = null, snapImmediately = false) {
    this._targetObject = object3D;
    this._targetVelocity = velocityRef;
    if (snapImmediately && object3D) {
      const p = object3D.position || object3D;
      this._currentFocus.copy(p);
      this._desiredFocus.copy(p);
      this._applyTransform();
    }
  }

  /** Attach lightweight wheel zoom + drag-pan listeners to a canvas/element */
  attachControls(domElement) {
    this._dom = domElement;

    this._onWheel = (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      const delta = Math.sign(e.deltaY) * 0.1;
      this._desiredZoom = THREE.MathUtils.clamp(
        this._desiredZoom + delta,
        this.minZoom,
        this.maxZoom
      );
    };

    this._onPointerDown = (e) => {
      if (!this.enabled || e.button !== 0) return;
      this._isDragging = true;
      this._dragStartX = e.clientX;
      this._dragStartY = e.clientY;
    };

    this._onPointerMove = (e) => {
      if (!this._isDragging) return;
      const dx = e.clientX - this._dragStartX;
      const dy = e.clientY - this._dragStartY;
      this._dragStartX = e.clientX;
      this._dragStartY = e.clientY;

      // Map screen drag to ground XZ plane aligned with camera yaw
      this._desiredPan.x -= (dx + dy) * this._panSensitivity * this._zoom;
      this._desiredPan.z -= (dy - dx) * this._panSensitivity * this._zoom;
    };

    this._onPointerUp = () => {
      this._isDragging = false;
      // Spring smoothly back to target when user releases drag
      this._desiredPan.set(0, 0, 0);
    };

    domElement.addEventListener('wheel', this._onWheel, { passive: false });
    domElement.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    window.addEventListener('pointerup', this._onPointerUp);
  }

  resize(width, height) {
    this.instance.aspect = width / height;
    this.instance.updateProjectionMatrix();
  }

  update(dt) {
    // 1. Compute desired focus point + optional velocity lead
    if (this._targetObject) {
      const p = this._targetObject.position || this._targetObject;
      this._desiredFocus.copy(p);
      if (this._targetVelocity) {
        this._desiredFocus.x += this._targetVelocity.x * this.lookAheadStrength;
        this._desiredFocus.z += this._targetVelocity.z * this.lookAheadStrength;
      }
    }

    // 2. Frame-rate-independent exponential damping
    this._currentFocus.x = damp(this._currentFocus.x, this._desiredFocus.x, this.followDamping, dt);
    this._currentFocus.y = damp(this._currentFocus.y, this._desiredFocus.y, this.followDamping, dt);
    this._currentFocus.z = damp(this._currentFocus.z, this._desiredFocus.z, this.followDamping, dt);

    this._panOffset.x = damp(this._panOffset.x, this._desiredPan.x, this.panDamping, dt);
    this._panOffset.z = damp(this._panOffset.z, this._desiredPan.z, this.panDamping, dt);

    this._zoom = damp(this._zoom, this._desiredZoom, this.zoomDamping, dt);

    this._applyTransform();
  }

  _applyTransform() {
    this._scratchOffset.copy(this.baseOffset).multiplyScalar(this._zoom);

    this.instance.position
      .copy(this._currentFocus)
      .add(this._panOffset)
      .add(this._scratchOffset);

    this.instance.lookAt(
      this._currentFocus.x + this._panOffset.x,
      this._currentFocus.y,
      this._currentFocus.z + this._panOffset.z
    );
  }

  dispose() {
    if (!this._dom) return;
    this._dom.removeEventListener('wheel', this._onWheel);
    this._dom.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
  }
}

export { damp };
