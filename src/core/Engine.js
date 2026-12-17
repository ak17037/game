import * as THREE from 'three';

/**
 * Zero-lag engine core (from the Zero-Lag WebGL Engine spec).
 *
 * Locked fixed-timestep simulation, sub-frame visual interpolation, zero-GC
 * frame updates, DPR capping, tab-visibility pausing and GPU pre-warming.
 *
 * Extensions over the spec (all opt-in, spec behaviour is the default):
 *  - `toneMapping` / `toneMappingExposure` / `antialias` constructor options
 *  - `setComposer()` routes the final render through a post-processing chain
 *  - `timeScale` scales simulation time only (render callbacks keep real dt),
 *    which lets menus ease the world into slow motion instead of hard-pausing
 *  - `snapDynamic()` resets interpolation history after a teleport
 *  - `setMaxDpr()` for live graphics-quality changes
 */
export class Engine {
  /**
   * @param {Object} options
   * @param {HTMLCanvasElement} options.canvas
   * @param {number} [options.fixedStep=1/60]   Fixed physics step in seconds
   * @param {number} [options.maxDelta=0.05]    Clamp raw frame dt to prevent tab-switch spikes
   * @param {number} [options.maxDpr=2]         Hard cap on devicePixelRatio
   * @param {boolean} [options.antialias=true]  Default-framebuffer MSAA (turn off when a composer does MSAA)
   * @param {THREE.ToneMapping} [options.toneMapping=THREE.NoToneMapping]
   * @param {number} [options.toneMappingExposure=1]
   */
  constructor({
    canvas,
    fixedStep = 1 / 60,
    maxDelta = 0.05,
    maxDpr = 2,
    antialias = true,
    toneMapping = THREE.NoToneMapping,
    toneMappingExposure = 1,
  }) {
    this.canvas = canvas;
    this.fixedStep = fixedStep;
    this.maxDelta = maxDelta;
    this.maxDpr = maxDpr;

    // Scene & Renderer (stencil disabled, high-perf GPU hint, zero shadow map overhead)
    this.scene = new THREE.Scene();
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias,
      alpha: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = toneMapping;
    this.renderer.toneMappingExposure = toneMappingExposure;
    this.renderer.shadowMap.enabled = false;

    // Loop state
    this.camera = null;
    this.composer = null;
    this.timeScale = 1;
    this._rafId = null;
    this._running = false;
    this._lastTime = 0;
    this._accumulator = 0;
    this._elapsed = 0;
    this.simElapsed = 0;

    // Subsystem hooks (decoupled from any specific game/portfolio logic)
    this._fixedCallbacks = new Set();   // (fixedDt) => void
    this._renderCallbacks = new Set();  // (dt, elapsed, alpha) => void
    this._resizeCallbacks = new Set();  // (width, height) => void

    // Registry of dynamic objects interpolated between physics ticks
    // Each entry: { mesh, body, prevPos, currPos, prevQuat, currQuat }
    this._interpolated = [];

    // Bound handlers
    this._onTick = this._tick.bind(this);
    this._onResize = this.resize.bind(this);
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);

    window.addEventListener('resize', this._onResize, { passive: true });
    document.addEventListener('visibilitychange', this._onVisibilityChange);
    this.resize();
  }

  setCamera(cameraInstance) {
    this.camera = cameraInstance;
    this.resize();
  }

  /** Route the final frame through an EffectComposer (or anything with render(dt)/setSize/setPixelRatio). */
  setComposer(composer) {
    this.composer = composer;
    this.resize();
  }

  setMaxDpr(maxDpr) {
    this.maxDpr = maxDpr;
    this.resize();
  }

  /** Register a fixed-step callback (e.g., physics.step(fixedDt)) */
  onFixedUpdate(fn) {
    this._fixedCallbacks.add(fn);
    return () => this._fixedCallbacks.delete(fn);
  }

  /** Register a per-render-frame callback (e.g., camera damping, shader uTime) */
  onRender(fn) {
    this._renderCallbacks.add(fn);
    return () => this._renderCallbacks.delete(fn);
  }

  onResize(fn) {
    this._resizeCallbacks.add(fn);
    return () => this._resizeCallbacks.delete(fn);
  }

  /**
   * Bind any physics body (cannon-es, rapier, or custom object with .position & .quaternion)
   * to a Three.js Object3D for stutter-free sub-frame visual interpolation.
   */
  registerDynamic(mesh, body) {
    const entry = {
      mesh,
      body,
      prevPos: new THREE.Vector3().copy(body.position),
      currPos: new THREE.Vector3().copy(body.position),
      prevQuat: new THREE.Quaternion().copy(body.quaternion),
      currQuat: new THREE.Quaternion().copy(body.quaternion),
    };
    this._interpolated.push(entry);
    return () => {
      const idx = this._interpolated.indexOf(entry);
      if (idx !== -1) this._interpolated.splice(idx, 1);
    };
  }

  /** Discard interpolation history for a body that was teleported (prevents a one-frame smear). */
  snapDynamic(body) {
    for (let i = 0; i < this._interpolated.length; i++) {
      const item = this._interpolated[i];
      if (item.body !== body) continue;
      item.prevPos.copy(body.position);
      item.currPos.copy(body.position);
      item.prevQuat.copy(body.quaternion);
      item.currQuat.copy(body.quaternion);
      item.mesh.position.copy(body.position);
      item.mesh.quaternion.copy(body.quaternion);
    }
  }

  /**
   * Call during a loading screen or landing gate BEFORE revealing the canvas.
   * Eliminates first-frame shader compilation and texture upload freezes.
   */
  prewarm(textures = []) {
    for (let i = 0; i < textures.length; i++) {
      this.renderer.initTexture(textures[i]);
    }
    if (this.camera) {
      this.renderer.compile(this.scene, this.camera.instance);
    }
  }

  /** Non-blocking variant of prewarm(): uses KHR_parallel_shader_compile when available. */
  async prewarmAsync(textures = []) {
    for (let i = 0; i < textures.length; i++) {
      this.renderer.initTexture(textures[i]);
    }
    if (this.camera) {
      await this.renderer.compileAsync(this.scene, this.camera.instance);
    }
  }

  resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);

    if (this.composer) {
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(width, height);
    }
    if (this.camera?.resize) {
      this.camera.resize(width, height);
    }
    this._resizeCallbacks.forEach((fn) => fn(width, height, dpr));
  }

  start() {
    if (this._running) return;
    this._running = true;
    this._lastTime = performance.now();
    this._rafId = requestAnimationFrame(this._onTick);
  }

  stop() {
    this._running = false;
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  _handleVisibilityChange() {
    if (document.hidden) {
      this._accumulator = 0;
    } else {
      this._lastTime = performance.now();
    }
  }

  /** Snapshot previous physics states and capture updated states (zero allocations) */
  _capturePhysicsTransforms() {
    for (let i = 0; i < this._interpolated.length; i++) {
      const item = this._interpolated[i];
      item.prevPos.copy(item.currPos);
      item.prevQuat.copy(item.currQuat);
      item.currPos.set(item.body.position.x, item.body.position.y, item.body.position.z);
      item.currQuat.set(
        item.body.quaternion.x,
        item.body.quaternion.y,
        item.body.quaternion.z,
        item.body.quaternion.w
      );
    }
  }

  /** Interpolate meshes smoothly between last two fixed physics steps */
  _interpolateMeshes(alpha) {
    for (let i = 0; i < this._interpolated.length; i++) {
      const item = this._interpolated[i];
      item.mesh.position.lerpVectors(item.prevPos, item.currPos, alpha);
      item.mesh.quaternion.slerpQuaternions(item.prevQuat, item.currQuat, alpha);
    }
  }

  _tick(now) {
    if (!this._running) return;
    this._rafId = requestAnimationFrame(this._onTick);

    if (document.hidden) return;

    const rawDt = (now - this._lastTime) * 0.001;
    this._lastTime = now;
    const dt = Math.min(Math.max(rawDt, 0), this.maxDelta);

    this._elapsed += dt;
    this._accumulator += dt * this.timeScale;

    // 1. Fixed-timestep simulation ticks
    while (this._accumulator >= this.fixedStep) {
      this._fixedCallbacks.forEach((fn) => fn(this.fixedStep));
      this._capturePhysicsTransforms();
      this._accumulator -= this.fixedStep;
      this.simElapsed += this.fixedStep;
    }

    // 2. Interpolate dynamic visuals for native 60/120/144Hz fluidity
    const alpha = this._accumulator / this.fixedStep;
    this._interpolateMeshes(alpha);

    // 3. Per-frame visual systems (camera damping, shader uniforms, UI projections)
    this._renderCallbacks.forEach((fn) => fn(dt, this._elapsed, alpha));

    // 4. Render
    if (this.camera) {
      if (this.composer) this.composer.render(dt);
      else this.renderer.render(this.scene, this.camera.instance);
    }
  }

  dispose() {
    this.stop();
    window.removeEventListener('resize', this._onResize);
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    this.renderer.dispose();
  }
}
