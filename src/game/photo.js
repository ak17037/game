// Photo mode: the race stands still, the camera flies free, and the lens is in the
// player's hands (focus, aperture, zoom, exposure). Saves the picture as a PNG.
import * as THREE from 'three';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const STOPS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 0]; // f-numbers, 0 = everything sharp

export class PhotoMode {
  // hooks: { env, camera, target(): Vector3 of the car, groundAt(x, z), onChange(), onExit() }
  constructor(hooks) {
    Object.assign(this, hooks); this.on = false; this.keys = new Set(); this.off = [];
    this.pos = new THREE.Vector3(); this.yaw = 0; this.pitch = 0; this.v = new THREE.Vector3();
    this.s = { fov: 40, stop: 3, focus: 8, auto: true, exposure: 0, roll: 0 };
  }

  enter() {
    if (this.on) return; this.on = true; const c = this.camera, d = new THREE.Vector3(); c.updateMatrixWorld(); c.getWorldDirection(d);
    this.before = { fov: c.fov, dof: { ...this.env.pipeline.dof }, onDof: this.env.pipeline.on.dof, exposure: this.env.pipeline.grade.uExposure.value };
    this.pos.copy(c.position); this.yaw = Math.atan2(-d.x, -d.z); this.pitch = Math.asin(clamp(d.y, -1, 1)); this.s.fov = Math.round(clamp(c.fov, 12, 90)); this.s.auto = true; this.s.roll = 0; this.s.exposure = 0;
    this.env.pipeline.exact = true; this.env.pipeline.setTaps(72); this.build(); this.dirty = true;
  }
  exit() {
    if (!this.on) return; this.on = false; for (const f of this.off.splice(0)) f(); this.el.remove(); this.keys.clear();
    const P = this.env.pipeline, b = this.before; Object.assign(P.dof, b.dof); P.on.dof = b.onDof; P.exact = false; P.setTaps(P.f.dofTaps); P.grade.uExposure.value = b.exposure; this.camera.fov = b.fov; this.camera.up.set(0, 1, 0); this.camera.updateProjectionMatrix();
    this.onExit();
  }

  build() {
    const el = this.el = document.createElement('aside'); el.className = 'photo'; el.setAttribute('aria-label', 'Photo mode');
    el.innerHTML = `<header><b>Photo mode</b><button type="button" data-a="hide" title="Hide this panel (Tab)">Hide</button></header>
      <label>Zoom <output data-o="fov"></output><input type="range" data-s="fov" min="12" max="90" step="1"></label>
      <label>Aperture <output data-o="stop"></output><input type="range" data-s="stop" min="0" max="${STOPS.length - 1}" step="1"></label>
      <label>Focus distance <output data-o="focus"></output><input type="range" data-s="focus" min="0" max="100" step="0.25"></label>
      <label class="check"><input type="checkbox" data-s="auto"> Keep the car in focus</label>
      <label>Exposure <output data-o="exposure"></output><input type="range" data-s="exposure" min="-2" max="2" step="0.1"></label>
      <label>Tilt <output data-o="roll"></output><input type="range" data-s="roll" min="-30" max="30" step="1"></label>
      <div class="photo-row"><button type="button" class="btn primary small" data-a="save">Save picture</button><button type="button" class="btn small" data-a="exit">Back to the race</button></div>
      <p>Drag to look, click the scene to focus there. <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move, <kbd>Q</kbd><kbd>E</kbd> down and up, <kbd>Shift</kbd> faster, wheel zooms.</p>`;
    document.body.append(el);
    const on = (t, n, f, o) => { t.addEventListener(n, f, o); this.off.push(() => t.removeEventListener(n, f, o)); };
    for (const i of el.querySelectorAll('[data-s]')) on(i, 'input', () => { const k = i.dataset.s; this.s[k] = i.type === 'checkbox' ? i.checked : k === 'focus' ? 0.5 * 400 ** (i.value / 100) : +i.value; if (k === 'focus') this.s.auto = false; this.sync(); });
    on(el, 'click', (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'save') this.save(); else if (a === 'exit') this.exit(); else if (a === 'hide') this.hide(); });
    const cv = this.env.renderer.domElement; let down = null, moved = 0;
    on(cv, 'pointerdown', (e) => { down = [e.clientX, e.clientY]; moved = 0; cv.setPointerCapture(e.pointerId); });
    on(cv, 'pointermove', (e) => { if (!down) return; const dx = e.clientX - down[0], dy = e.clientY - down[1]; down = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy); const k = this.s.fov / 62 * 0.0032; this.yaw += dx * k; this.pitch = clamp(this.pitch + dy * k, -1.5, 1.5); this.dirty = true; });
    on(cv, 'pointerup', (e) => { if (down && moved < 5) this.focusAt(e.clientX / innerWidth, 1 - e.clientY / innerHeight); down = null; });
    on(cv, 'wheel', (e) => { e.preventDefault(); this.s.fov = clamp(Math.round(this.s.fov * (1 + Math.sign(e.deltaY) * 0.06)), 12, 90); this.sync(); }, { passive: false });
    on(window, 'keydown', (e) => { this.keys.add(e.code); if (e.code === 'Tab') { e.preventDefault(); this.hide(); } });
    on(window, 'keyup', (e) => this.keys.delete(e.code)); on(window, 'blur', () => this.keys.clear());
    this.sync();
  }
  hide() { this.el.classList.toggle('away'); }

  // distance at a point of the picture, read from the depth buffer
  focusAt(u, v) {
    const P = this.env.pipeline, r = this.env.renderer;
    if (!this.probe) { this.probe = new THREE.WebGLRenderTarget(1, 1, { type: THREE.FloatType, depthBuffer: false }); this.at = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { t: { value: null }, p: { value: new THREE.Vector2() }, uCam: { value: P.cam } }, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'precision highp float; uniform highp sampler2D t; uniform vec2 p; uniform vec4 uCam; out vec4 c; void main(){ float d = textureLod(t, p, 0.0).r; c = vec4(uCam.x * uCam.y / (uCam.y - (uCam.y - uCam.x) * d)); }', depthTest: false, depthWrite: false, toneMapped: false }); }
    this.at.uniforms.t.value = P.scene.depthTexture; this.at.uniforms.p.value.set(u, v); P.pass(this.at, this.probe); const out = new Float32Array(4); r.readRenderTargetPixels(this.probe, 0, 0, 1, 1, out); r.setRenderTarget(null);
    this.s.focus = clamp(out[0], 0.5, 200); this.s.auto = false; this.sync();
  }

  sync() {
    const s = this.s, q = (k) => this.el.querySelector(k), put = (k, t) => { q(`[data-o="${k}"]`).textContent = t; };
    for (const i of this.el.querySelectorAll('[data-s]')) { const k = i.dataset.s; if (i.type === 'checkbox') i.checked = s[k]; else i.value = k === 'focus' ? Math.log(s.focus / 0.5) / Math.log(400) * 100 : s[k]; }
    put('fov', `${s.fov}°`); put('stop', STOPS[s.stop] ? `f/${STOPS[s.stop]}` : 'off'); put('focus', `${s.focus < 10 ? s.focus.toFixed(1) : Math.round(s.focus)} m`); put('exposure', `${s.exposure > 0 ? '+' : ''}${s.exposure.toFixed(1)}`); put('roll', `${s.roll}°`);
    this.dirty = true;
  }

  // called every frame while active
  update(dt) {
    const K = this.keys, s = this.s, c = this.camera, mv = this.v.set((K.has('KeyD') || K.has('ArrowRight') ? 1 : 0) - (K.has('KeyA') || K.has('ArrowLeft') ? 1 : 0), (K.has('KeyE') ? 1 : 0) - (K.has('KeyQ') ? 1 : 0), (K.has('KeyS') || K.has('ArrowDown') ? 1 : 0) - (K.has('KeyW') || K.has('ArrowUp') ? 1 : 0));
    c.rotation.order = 'YXZ'; c.rotation.set(this.pitch, this.yaw, s.roll * Math.PI / 180);
    if (mv.lengthSq()) {
      const y = mv.y; mv.y = 0; mv.applyEuler(c.rotation); mv.y += y; this.pos.addScaledVector(mv.normalize(), dt * (K.has('ShiftLeft') || K.has('ShiftRight') ? 16 : 4));
      // stay near the car and above the ground: only the area around it is loaded
      const t = this.target(), dx = this.pos.x - t.x, dz = this.pos.z - t.z, d = Math.hypot(dx, dz), R = 140; if (d > R) { this.pos.x = t.x + dx / d * R; this.pos.z = t.z + dz / d * R; }
      this.pos.y = clamp(this.pos.y, this.groundAt(this.pos.x, this.pos.z, this.pos.y) + 0.12, t.y + 70);
      this.keepIn?.(this.pos);
    }
    c.position.copy(this.pos); if (c.fov !== s.fov) { c.fov = s.fov; c.updateProjectionMatrix(); } c.updateMatrixWorld();
    if (s.auto) { const d = this.v.copy(this.target()).applyMatrix4(c.matrixWorldInverse.copy(c.matrixWorld).invert()), z = Math.max(0.5, -d.z - 0.7); if (Math.abs(z - s.focus) > 0.02) { s.focus = z; this.sync(); } }
    const P = this.env.pipeline, stop = STOPS[s.stop], f = 1 / Math.tan(s.fov * Math.PI / 360); P.on.dof = !!stop;
    // blur of a full-frame lens: focal length squared over f-number and distance
    if (stop) { P.dof.focus = s.focus; P.dof.aperture = clamp(f * f / stop * 0.55 / Math.max(s.focus, 0.8), 0, 5); P.dof.near = 1; P.dof.radius = 22; }
    P.grade.uExposure.value = this.before.exposure * 2 ** s.exposure;
  }

  save() {
    this.onChange(); // draw now: the canvas is read before the browser clears it
    this.env.renderer.domElement.toBlob((b) => { if (!b) return; const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `horizon-run-${Date.now()}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }, 'image/png');
  }
}
