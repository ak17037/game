// The frame, step by step:
//
//   scene (HDR, MSAA, depth)
//     -> ambient occlusion          half size, from depth          (High, Ultra)
//     -> resolve                    copy + occlusion + ground mist
//     -> late scenes                water and soft particles, which read the scene's
//                                   colour and depth
//     -> lens                       heat shimmer, depth of field, per-object blur
//     -> bloom, sun shafts          small buffers
//     -> develop                    FXAA / sharpening, tone mapping, colour grading
//
// Each step can be switched off by the quality level or by the frame-rate guard;
// a step that is off costs nothing, its buffer is not even allocated.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import * as S from './shaders.js';
import { whiteBalance } from '../looks.js';

const HDR = { format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type }; // half the memory traffic of RGBA16F
const HDRA = { format: THREE.RGBAFormat, type: THREE.HalfFloatType };

export class Pipeline {
  // features: { samples, ao, mist, bloomDiv, rays, lens, dofTaps, velocity, haze }
  constructor(renderer, features) {
    this.renderer = renderer; this.f = { samples: 0, ao: 0, mist: true, bloomDiv: 2, bloomLevels: 5, rays: 0, dofTaps: 24, velocity: false, haze: false, ...features };
    this.w = this.h = 1; this.pr = 1; this.on = { ao: !!this.f.ao, bloom: !!this.f.bloomDiv, rays: !!this.f.rays, velocity: !!this.f.velocity, haze: !!this.f.haze, dof: false, mist: !!this.f.mist };
    this.adapt = 1; this.sky = 1; // exposure adaptation, and how much open sky is over the camera
    this.dof = { focus: 10, aperture: 0, near: 1, radius: 14 };
    this.quad = new FullScreenQuad(); this.late = []; this.rt = {}; this.mat = {}; this.look = null;
    this.cam = new THREE.Vector4(); this.view2world = new THREE.Matrix4(); this.prevVP = new THREE.Matrix4(); this.vp = new THREE.Matrix4(); this.first = true;
    this.sun = new THREE.Vector4(); this.sunDir = new THREE.Vector3(0, 1, 0); this.v = new THREE.Vector3(); this.time = 0; this.white = new THREE.Color(1, 1, 1);
    this.sunColor = new THREE.Color(1, 0.8, 0.6); this.ground = 0; this.velocityPass = null; this.hazePass = null;
    this.scene = this.target('scene', 1, 1, { ...HDR, samples: this.f.samples, depth: true });
    this.build();
  }

  target(name, w, h, { samples = 0, depth = false, format, type, filter = THREE.LinearFilter }) {
    const rt = new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), { format, type, samples, depthBuffer: depth, minFilter: filter, magFilter: filter, generateMipmaps: false });
    if (depth) { rt.depthTexture = new THREE.DepthTexture(rt.width, rt.height, THREE.UnsignedIntType); rt.depthTexture.minFilter = rt.depthTexture.magFilter = THREE.NearestFilter; }
    rt.texture.name = `post-${name}`; this.rt[name] = rt; return rt;
  }
  // allocate on first use, resize when the window or the render scale changes
  need(name, div, opt) {
    const w = Math.max(1, Math.round(this.pw / div)), h = Math.max(1, Math.round(this.ph / div)), t = this.rt[name];
    if (!t) return this.target(name, w, h, opt);
    if (t.width !== w || t.height !== h) t.setSize(w, h);
    return t;
  }
  drop(name) { const t = this.rt[name]; if (t) { t.depthTexture?.dispose(); t.dispose(); delete this.rt[name]; } }

  shader(name, fragmentShader, uniforms, defines = {}) {
    const m = new THREE.ShaderMaterial({ name: `post-${name}`, glslVersion: THREE.GLSL3, vertexShader: S.VERT, fragmentShader, uniforms, defines, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending });
    return this.mat[name] = m;
  }
  build() {
    const cam = () => ({ tDepth: { value: this.scene.depthTexture }, uCam: { value: this.cam }, uView2World: { value: this.view2world } }), U = (v) => ({ value: v }), v2 = () => new THREE.Vector2();
    if (this.f.ao) this.shader('ao', S.AO, { ...cam(), uPx: U(v2()), uRadius: U(0.75) }, { SAMPLES: this.f.ao });
    const rd = {}; if (this.f.ao) rd.USE_AO = 1; if (this.f.mist) rd.USE_MIST = 1;
    this.shader('resolve', S.RESOLVE, { ...cam(), tColor: U(null), tAO: U(null), uAOPx: U(v2()), uAOAmount: U(0.85), uMist: U(new THREE.Vector4(0, 0.35, 0, 0)), uMistColor: U(new THREE.Color()), uSunColor: U(new THREE.Color()), uSunDir: U(this.sunDir), uCamPos: U(new THREE.Vector3()) }, rd);
    this.shader('bloomIn', S.BLOOM_IN, { tColor: U(null), uPx: U(v2()), uKnee: U(v2()) });
    this.shader('bloomDown', S.BLOOM_DOWN, { tColor: U(null), uPx: U(v2()) });
    this.shader('bloomUp', S.BLOOM_UP, { tColor: U(null), tHigh: U(null), uPx: U(v2()), uSpread: U(0.6) });
    if (this.f.rays) { this.shader('raysIn', S.RAYS_IN, { ...cam(), tColor: U(null), uSun: U(this.sun) }); this.shader('raysBlur', S.RAYS_BLUR, { tColor: U(null), uSun: U(this.sun), uLen: U(0.4), uJitter: U(0) }); }
    this.dofU = new THREE.Vector4(); const dof = () => ({ uDof: U(this.dofU) });
    this.shader('dofIn', S.DOF_IN, { ...cam(), ...dof(), tColor: U(null), uPx: U(v2()) });
    this.shader('dofBlur', S.DOF_BLUR, { ...dof(), tColor: U(null), uPx: U(v2()) }, { TAPS: this.f.dofTaps });
    this.lensU = { ...cam(), ...dof(), tColor: U(null), uPx: U(v2()), uTime: U(0), tHaze: U(null), uHot: U(new THREE.Vector3()), tDof: U(null), tVel: U(null), uWorld2Prev: U(this.prevVP), uCamPos: U(new THREE.Vector3()), uShutter: U(new THREE.Vector2(0.45, 0.035)) };
    this.lens = new Map();
    this.shader('grade', S.GRADE, {
      tColor: U(null), tBloom: U(null), tRays: U(null), uPx: U(v2()), uSpeed: U(0), uVignette: U(0.22), uTime: U(0), uFlash: U(0), uExposure: U(1), uContrast: U(1.1), uSaturation: U(1.1), uSharpen: U(0.25), uAA: U(0), uBloom: U(0), uRays: U(0), uClear: U(0), uAdapt: U(1),
      uFlashColor: U(new THREE.Color(1, 0.2, 0.1)), uBalance: U(new THREE.Vector3(1, 1, 1)), uShadowTint: U(new THREE.Vector3(1, 1, 1)), uHighTint: U(new THREE.Vector3(1, 1, 1)), uRayColor: U(this.sunColor),
    });
    this.grade.uAA.value = this.f.samples ? 0 : 1;
  }
  // more samples for a still picture
  setTaps(n) { const m = this.mat.dofBlur; if (m.defines.TAPS !== n) { m.defines.TAPS = n; m.needsUpdate = true; } }
  get grade() { return this.mat.grade.uniforms; }

  setLook(k) {
    this.look = k; const g = this.grade;
    g.uExposure.value = k.exposure; g.uContrast.value = k.contrast; g.uSaturation.value = k.saturation; g.uVignette.value = k.vignette;
    g.uBalance.value.fromArray(whiteBalance(k.temperature)); g.uShadowTint.value.fromArray(k.shadows); g.uHighTint.value.fromArray(k.highlights);
  }
  setSamples(n) { if (this.scene.samples === n) return; this.scene.samples = n; this.scene.dispose(); this.grade.uAA.value = n ? 0 : 1; }

  setSize(w, h, pr) {
    this.w = w; this.h = h; this.pr = pr; this.pw = Math.max(1, Math.floor(w * pr)); this.ph = Math.max(1, Math.floor(h * pr));
    if (this.scene.width !== this.pw || this.scene.height !== this.ph) this.scene.setSize(this.pw, this.ph);
  }

  pass(name, target) { this.quad.material = this.mat[name] || name; this.renderer.setRenderTarget(target); this.quad.render(this.renderer); }
  px(u, t, k = 1) { u.value.set(k / t.width, k / t.height); return u; }

  // camera numbers every depth-reading shader needs, also used by water and particles
  track(camera) {
    camera.updateMatrixWorld(); const t = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / (camera.zoom || 1);
    this.cam.set(camera.near, camera.far, t * camera.aspect, t); this.view2world.copy(camera.matrixWorld);
    this.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  }

  render(scene, camera, o = {}) {
    const r = this.renderer, F = this.f, on = this.on, M = this.mat, dt = o.dt ?? 0.016; this.time += dt;
    const auto = r.autoClear; this.track(camera); if (this.first) { this.prevVP.copy(this.vp); this.first = false; }
    r.setRenderTarget(this.scene); r.autoClear = true; r.render(scene, camera);

    // ---- resolve
    const lit = this.need('lit', 1, HDR), R = M.resolve.uniforms;
    if (F.ao) { if (on.ao) { const t = this.need('ao', 2, { format: THREE.RGFormat, type: THREE.HalfFloatType, filter: THREE.NearestFilter }); this.px(M.ao.uniforms.uPx, this.scene); this.pass('ao', t); R.tAO.value = t.texture; this.px(R.uAOPx, t); } R.uAOAmount.value = on.ao ? 0.85 : 0; if (!on.ao && !R.tAO.value) R.tAO.value = this.scene.texture; }
    R.tColor.value = this.scene.texture; R.uCamPos.value.copy(camera.position); R.uMist.value.z = this.ground; R.uMist.value.w = this.time; if (R.uMist.value.x !== this.mistNow) this.mist0 = R.uMist.value.x; R.uMist.value.x = this.mistNow = this.mist0 * this.sky;
    this.pass('resolve', lit);

    // ---- water, steam, smoke: drawn over the resolved picture without a depth
    // buffer of their own; their shaders compare with the scene's depth
    r.autoClear = false; const sm = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    r.setRenderTarget(lit);
    for (const s of this.late) if (s.visible) r.render(s, camera);
    r.shadowMap.autoUpdate = sm;

    // ---- lens
    let out = lit; const D = this.dof, dof = on.dof && D.aperture > 0.001, vel = on.velocity && this.velocityPass && (o.shutter ?? 0) > 0, haze = on.haze && this.hazePass;
    if (dof || vel || haze) {
      const L = this.lensU, key = `${dof ? 'd' : ''}${vel ? 'v' : ''}${haze ? 'h' : ''}`;
      this.dofU.set(D.focus, D.aperture, D.radius * this.ph / 1080, D.near);
      if (dof) {
        const a = this.need('dofA', 2, HDRA), b = this.need('dofB', 2, HDRA);
        M.dofIn.uniforms.tColor.value = lit.texture; this.px(M.dofIn.uniforms.uPx, lit); this.pass('dofIn', a);
        M.dofBlur.uniforms.tColor.value = a.texture; this.px(M.dofBlur.uniforms.uPx, a); this.pass('dofBlur', b); L.tDof.value = b.texture;
      }
      if (vel) { const t = this.need('velocity', 2, { ...HDRA, filter: THREE.NearestFilter }); this.velocityPass(r, t, camera); L.tVel.value = t.texture; L.uShutter.value.x = o.shutter; L.uCamPos.value.copy(camera.position); }
      if (haze) { const t = this.need('haze', 4, HDRA); this.hazePass(r, t, camera); L.tHaze.value = t.texture; L.uHot.value.set(o.hotRoad || 0, this.ground, camera.position.y); }
      L.tColor.value = lit.texture; this.px(L.uPx, lit); L.uTime.value = this.time % 1000;
      if (!this.lens.has(key)) this.lens.set(key, this.shader(`lens-${key}`, S.LENS, L, { ...(dof && { USE_DOF: 1 }), ...(vel && { USE_VELOCITY: 1 }), ...(haze && { USE_HAZE: 1 }) }));
      out = this.need('lens', 1, HDR); this.pass(this.lens.get(key), out);
    }

    // ---- bloom
    const G = this.grade, K = this.look?.bloom || [0.06, 2, 1, 0.6];
    if (on.bloom) {
      const n = F.bloomLevels, t = []; for (let i = 0; i < n; i++) t.push(this.need(`bloom${i}`, F.bloomDiv * 2 ** i, HDR));
      const I = M.bloomIn.uniforms; I.tColor.value = out.texture; this.px(I.uPx, out, F.bloomDiv > 2 ? 1.5 : 1); I.uKnee.value.set(K[1], K[2]); this.pass('bloomIn', t[0]);
      for (let i = 1; i < n; i++) { M.bloomDown.uniforms.tColor.value = t[i - 1].texture; this.px(M.bloomDown.uniforms.uPx, t[i - 1]); this.pass('bloomDown', t[i]); }
      // back up: every level adds its own ring of glow
      let low = t[n - 1]; M.bloomUp.uniforms.uSpread.value = K[3];
      for (let i = n - 2; i >= 0; i--) { const u = this.need(`glow${i}`, F.bloomDiv * 2 ** i, HDR), U = M.bloomUp.uniforms; U.tColor.value = low.texture; U.tHigh.value = t[i].texture; this.px(U.uPx, low); this.pass('bloomUp', u); low = u; }
      G.tBloom.value = low.texture; G.uBloom.value = K[0] * n * 0.55 * (o.bloom ?? 1);
    } else { G.uBloom.value = 0; if (!G.tBloom.value) G.tBloom.value = lit.texture; }

    // ---- sun shafts, only while the sun is near the picture
    let rays = 0;
    if (on.rays && this.look?.rays > 0) {
      const v = this.v.copy(this.sunDir).multiplyScalar(5000).add(camera.position).project(camera), facing = camera.getWorldDirection(R.uCamPos.value).dot(this.sunDir); R.uCamPos.value.copy(camera.position);
      const x = v.x * 0.5 + 0.5, y = v.y * 0.5 + 0.5, edge = Math.max(0, 1 - Math.max(Math.abs(x - 0.5) - 0.5, Math.abs(y - 0.5) - 0.5, 0) * 2.2);
      rays = facing > 0 ? this.look.rays * edge * Math.min(1, facing * 1.6) : 0;
      if (rays > 0.01) {
        this.sun.set(x, y, this.pw / this.ph, 1); const a = this.need('raysA', F.rays, HDR), b = this.need('raysB', F.rays, HDR), B = M.raysBlur.uniforms;
        M.raysIn.uniforms.tColor.value = this.scene.texture; this.pass('raysIn', a);
        // long steps first, short ones last: each pass fills the gaps of the one before
        B.tColor.value = a.texture; B.uLen.value = 0.9; B.uJitter.value = 0.6; this.pass('raysBlur', b); B.tColor.value = b.texture; B.uLen.value = 0.30; B.uJitter.value = 0; this.pass('raysBlur', a); B.tColor.value = a.texture; B.uLen.value = 0.09; this.pass('raysBlur', b);
        G.tRays.value = b.texture;
      } else rays = 0;
    }
    G.uRays.value = rays; if (!G.tRays.value) G.tRays.value = lit.texture;

    // ---- develop
    G.uAdapt.value = this.adapt; G.tColor.value = out.texture; this.px(G.uPx, out); G.uSpeed.value = vel ? 0 : o.speedBlur || 0; G.uFlash.value = o.flash || 0; G.uTime.value = (this.time * 7) % 100;
    this.pass('grade', o.output || null);
    r.autoClear = auto; this.prevVP.copy(this.vp);
  }

  dispose() { for (const k of Object.keys(this.rt)) this.drop(k); for (const k in this.mat) this.mat[k].dispose(); this.quad.dispose(); }
}
