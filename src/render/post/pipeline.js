// The frame, step by step:
//
//   scene (HDR, MSAA, depth)
//     -> ambient occlusion          half size, from depth          (High, Ultra)
//     -> resolve                    copy + occlusion + ground mist
//     -> late scenes                water and soft particles, which read the scene's
//                                   colour and depth
//     -> temporal                   edge smoothing and upscaling to the screen's size
//     -> lens                       heat shimmer, depth of field, per-object blur
//     -> bloom, sun shafts          small buffers
//     -> develop                    sharpening (or FXAA), tone mapping, colour grading
//                                   and, if need be, enlarging to the screen
//
// Slim path (Low and Medium): the steps that work on the finished size cost an integrated
// chip more than the scene itself. Unless a lens effect needs real light values, the
// picture is graded while it is still small, and the full size is put together from
// plain 8-bit colours:  resolve -> bloom, shafts -> grade -> temporal -> finish
//
// Each step can be switched off by the quality level or by the frame-rate guard;
// a step that is off costs nothing, its buffer is not even allocated.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import * as S from './shaders.js';
import { GATHER, TEMPORAL, Temporal } from './temporal.js';
import { tick } from '../sharp.js';
import { whiteBalance } from '../looks.js';

const HDR = { format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type }; // half the memory traffic of RGBA16F
const HDRA = { format: THREE.RGBAFormat, type: THREE.HalfFloatType };
// a graded picture in half the memory of HDRA; what is left over holds how many samples a
// pixel has seen, finely enough to tell four from forty
const LDR = { format: THREE.RGBAFormat, type: THREE.UnsignedByteType };

export class Pipeline {
  // features: { samples, ao, mist, bloomDiv, rays, lens, dofTaps, velocity, cameraBlur, haze, temporal }
  constructor(renderer, features) {
    this.renderer = renderer; this.f = { samples: 0, ao: 0, mist: true, bloomDiv: 2, bloomLevels: 5, rays: 0, dofTaps: 24, velocity: false, haze: false, temporal: false, ...features };
    this.w = this.h = 1; this.pr = 1; this.scale = 1; this.temporal = this.f.temporal ? new Temporal() : null; this.on = { ao: !!this.f.ao, bloom: !!this.f.bloomDiv, rays: !!this.f.rays, velocity: !!this.f.velocity, haze: !!this.f.haze, dof: false, mist: !!this.f.mist };
    this.exact = false; // photo mode: always the full path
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
  // full: a share of the finished picture's size, not of the size the scene is drawn at
  need(name, div, opt, full = false) {
    const w = Math.max(1, Math.round((full ? this.ow : this.pw) / div)), h = Math.max(1, Math.round((full ? this.oh : this.ph) / div)), t = this.rt[name];
    if (!t) return this.target(name, w, h, opt);
    if (t.width !== w || t.height !== h) t.setSize(w, h);
    return t;
  }
  // small buffers of the temporal pass: mean and spread of the colours, motion and depth
  // (two sets by turns: the last frame's depth tells what has just been uncovered)
  ranges(slim) {
    const name = this.flip ? 'rangesA' : 'rangesB'; let t = this.rt[name]; if (t && t.textures.length !== (slim ? 2 : 3)) { this.drop(name); t = null; } if (!t) {
      t = this.rt[name] = new THREE.WebGLRenderTarget(this.pw, this.ph, { count: slim ? 2 : 3, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...HDR });
      const m = t.textures[1]; m.format = THREE.RGBAFormat; if (slim) { t.textures[0].format = THREE.RGBAFormat; t.textures[0].type = THREE.UnsignedByteType; } m.type = THREE.HalfFloatType; t.textures.forEach((x, i) => { x.name = `post-range${i}`; });
    }
    if (t.width !== this.pw || t.height !== this.ph) t.setSize(this.pw, this.ph); return t;
  }
  drop(name) { const t = this.rt[name]; if (t) { t.depthTexture?.dispose(); t.dispose(); delete this.rt[name]; } }

  shader(name, fragmentShader, uniforms, defines = {}) {
    const m = new THREE.ShaderMaterial({ name: `post-${name}`, glslVersion: THREE.GLSL3, vertexShader: S.VERT, fragmentShader, uniforms, defines, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending });
    return this.mat[name] = m;
  }
  build() {
    const cam = () => ({ tDepth: { value: this.scene.depthTexture }, uCam: { value: this.cam }, uView2World: { value: this.view2world } }), U = (v) => ({ value: v }), v2 = () => new THREE.Vector2();
    if (this.f.ao) this.shader('ao', S.AO, { ...cam(), uPx: U(v2()), uRadius: U(0.75), uTick: tick }, { SAMPLES: this.f.ao });
    const rd = {}; if (this.f.ao) rd.USE_AO = 1; if (this.f.mist) rd.USE_MIST = 1;
    this.shader('resolve', S.RESOLVE, { ...cam(), tColor: U(null), tAO: U(null), uAOPx: U(v2()), uAOAmount: U(0.85), uMist: U(new THREE.Vector4(0, 0.35, 0, 0)), uMistColor: U(new THREE.Color()), uSunColor: U(new THREE.Color()), uSunDir: U(this.sunDir), uCamPos: U(new THREE.Vector3()) }, rd);
    if (this.temporal) {
      const T = this.temporal, both = { tColor: U(null), uLow: U(new THREE.Vector4()), uJit: U(T.jit) };
      this.shader('gather', GATHER, { ...both, tDepth: { value: this.scene.depthTexture }, uReproj: U(T.reproj), tBefore: U(null), uJitBefore: U(T.jitBefore), uCars: U(0), uCarIn: U(T.in), uCarOut: U(T.out), uCarMid: U(T.mid), uCarHalf: U(T.half), uCarAt: U(T.at), uCarNew: U(T.fresh), uCabin: U(0) });
      this.shader('temporal', TEMPORAL, { ...both, tHist: U(null), tMean: U(null), tSpread: U(null), tMove: U(null), uOut: U(new THREE.Vector4()), uReset: U(1), uTight: U(1.7), uTick: tick });
      if (this.f.slim) { this.shader('gatherL', GATHER, this.mat.gather.uniforms, { LDR: 1 }); this.shader('temporalL', TEMPORAL, this.mat.temporal.uniforms, { LDR: 1 }); }
    }
    this.shader('bloomIn', S.BLOOM_IN, { tColor: U(null), uPx: U(v2()), uKnee: U(v2()) });
    this.shader('bloomDown', S.BLOOM_DOWN, { tColor: U(null), uPx: U(v2()) });
    this.shader('bloomUp', S.BLOOM_UP, { tColor: U(null), tHigh: U(null), uPx: U(v2()), uSpread: U(0.6) });
    if (this.f.rays) { this.shader('raysIn', S.RAYS_IN, { ...cam(), tColor: U(null), uSun: U(this.sun) }); this.shader('raysBlur', S.RAYS_BLUR, { tColor: U(null), uSun: U(this.sun), uLen: U(0.4), uJitter: U(0) }); }
    this.dofU = new THREE.Vector4(); const dof = () => ({ uDof: U(this.dofU) });
    this.shader('dofIn', S.DOF_IN, { ...cam(), ...dof(), tColor: U(null), uPx: U(v2()) });
    this.shader('dofBlur', S.DOF_BLUR, { ...dof(), tColor: U(null), uPx: U(v2()) }, { TAPS: this.f.dofTaps });
    this.lensU = { ...cam(), ...dof(), tColor: U(null), uPx: U(v2()), uTime: U(0), tHaze: U(null), uHot: U(new THREE.Vector3()), tDof: U(null), tMotion: U(null) };
    if (this.f.velocity) this.shader('motion', S.MOTION, { ...cam(), tColor: U(null), tVel: U(null), uPx: U(v2()), uShutter: U(new THREE.Vector2(0.45, 0.035)), uWorld2Prev: U(this.prevVP), uCamPos: U(new THREE.Vector3()) }, this.f.cameraBlur ? { CAMERA: 1 } : {});
    this.lens = new Map();
    this.shader('grade', S.GRADE, {
      tColor: U(null), tBloom: U(null), tRays: U(null), uPx: U(v2()), uSpeed: U(0), uVignette: U(0.22), uTime: U(0), uFlash: U(0), uExposure: U(1), uContrast: U(1.1), uSaturation: U(1.1), uSharpen: U(0.25), uAA: U(0), uBloom: U(0), uRays: U(0), uClear: U(0), uAdapt: U(1), uSize: U(new THREE.Vector4()),
      uFlashColor: U(new THREE.Color(1, 0.2, 0.1)), uBalance: U(new THREE.Vector3(1, 1, 1)), uShadowTint: U(new THREE.Vector3(1, 1, 1)), uHighTint: U(new THREE.Vector3(1, 1, 1)), uRayColor: U(this.sunColor),
    });
    // the same step for a picture that is still smaller than the screen
    if (this.temporal) this.shader('gradeUp', S.GRADE, this.mat.grade.uniforms, { UPSCALE: 1 });
    if (this.temporal && this.f.slim) { this.shader('gradeEarly', S.GRADE, this.mat.grade.uniforms, { EARLY: 1, UPSCALE: 1 }); this.shader('finish', S.FINISH, this.mat.grade.uniforms); this.shader('finishUp', S.FINISH, this.mat.grade.uniforms, { UPSCALE: 1 }); }
    this.grade.uAA.value = this.f.samples || this.temporal ? 0 : 1; if (this.temporal) this.grade.uSharpen.value = 0.55;
  }
  // more samples for a still picture
  setTaps(n) { const m = this.mat.dofBlur; if (m.defines.TAPS !== n) { m.defines.TAPS = n; m.needsUpdate = true; } }
  get grade() { return this.mat.grade.uniforms; }

  setLook(k) {
    this.look = k; const g = this.grade;
    g.uExposure.value = k.exposure; g.uContrast.value = k.contrast; g.uSaturation.value = k.saturation; g.uVignette.value = k.vignette;
    g.uBalance.value.fromArray(whiteBalance(k.temperature)); g.uShadowTint.value.fromArray(k.shadows); g.uHighTint.value.fromArray(k.highlights);
  }
  setSamples(n) { if (this.scene.samples === n) return; this.scene.samples = n; this.scene.dispose(); this.grade.uAA.value = n || this.temporal ? 0 : 1; }

  // pr: pixels per CSS pixel of the screen; scale: the share of them that is drawn;
  // keep: the share at which frames are put together (the last step fills the screen)
  setSize(w, h, pr, scale = 1, keep = 1) {
    this.w = w; this.h = h; this.pr = pr * scale; this.fullW = Math.max(1, Math.floor(w * pr)); this.fullH = Math.max(1, Math.floor(h * pr)); const W = Math.max(1, Math.floor(w * pr)), H = Math.max(1, Math.floor(h * pr)); if (!this.temporal) keep = scale;
    this.pw = Math.max(1, Math.round(W * scale)); this.ph = Math.max(1, Math.round(H * scale)); this.ow = Math.max(this.pw, Math.round(W * keep)); this.oh = Math.max(this.ph, Math.round(H * keep)); this.scale = this.pw / this.ow; this.small = this.ow < W - 1;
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
    const Y = this.carLayer, mine = !!Y && Y.prepare(camera, F.slim && !this.exact && !o.output && !o.inside && this.pw < this.fullW * 0.93 && !on.dof && !(on.velocity && this.velocityPass));
    const TA = this.temporal; tick.value = TA ? (tick.value + 1) % 64 : 0; if (TA) TA.before(camera, this.pw, this.ph, this.scale);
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
    r.shadowMap.autoUpdate = sm; if (TA) TA.after(camera);

    const D = this.dof, dof = on.dof && D.aperture > 0.001, vel = on.velocity && this.velocityPass && (o.shutter ?? 0) > 0, haze = on.haze && this.hazePass;
    const G = this.grade, slim = TA && F.slim && !this.exact && !dof && !vel && !haze && !o.output; G.uAdapt.value = this.adapt; G.uFlash.value = o.flash || 0; G.uTime.value = (this.time * 7) % 100;
    if (mine) Y.draw(camera);
    if (slim) {
      this.glow(lit, lit, camera, o); G.tColor.value = lit.texture; const small = this.need('dev', 1, LDR); this.px(G.uPx, lit); G.uSpeed.value = 0; this.pass('gradeEarly', small);
      const out = this.join(small, camera, true); G.tColor.value = out.texture; this.px(G.uPx, out); G.uSpeed.value = o.speedBlur || 0; G.uSize.value.set(out.width, out.height, 1 / out.width, 1 / out.height); this.pass(this.small ? 'finishUp' : 'finish', null); if (mine) Y.compose();
      r.autoClear = auto; this.prevVP.copy(this.vp); return;
    }

    // ---- temporal: this frame's samples join the full-size picture
    const done = TA ? this.join(lit, camera, false) : lit;

    // ---- lens
    let out = done;
    if (dof || vel || haze) {
      const L = this.lensU, key = `${dof ? 'd' : ''}${vel ? 'v' : ''}${haze ? 'h' : ''}`;
      this.dofU.set(D.focus, D.aperture, D.radius * this.oh / 1080, D.near);
      if (dof) {
        const a = this.need('dofA', 2, HDRA, true), b = this.need('dofB', 2, HDRA, true);
        M.dofIn.uniforms.tColor.value = done.texture; this.px(M.dofIn.uniforms.uPx, done); this.pass('dofIn', a);
        M.dofBlur.uniforms.tColor.value = a.texture; this.px(M.dofBlur.uniforms.uPx, a); this.pass('dofBlur', b); L.tDof.value = b.texture;
      }
      if (vel) { const t = this.need('velocity', 2, { ...HDRA, filter: THREE.NearestFilter }); const b = this.need('motion', 2, HDRA, true), V = M.motion.uniforms; this.velocityPass(r, t, camera); V.tVel.value = t.texture; V.tColor.value = done.texture; this.px(V.uPx, done); V.uShutter.value.x = o.shutter; V.uCamPos.value.copy(camera.position); this.pass('motion', b); L.tMotion.value = b.texture; }
      if (haze) { const t = this.need('haze', 4, HDRA); this.hazePass(r, t, camera); L.tHaze.value = t.texture; L.uHot.value.set(o.hotRoad || 0, this.ground, camera.position.y); }
      L.tColor.value = done.texture; this.px(L.uPx, done); L.uTime.value = this.time % 1000;
      if (!this.lens.has(key)) this.lens.set(key, this.shader(`lens-${key}`, S.LENS, L, { ...(dof && { USE_DOF: 1 }), ...(vel && { USE_VELOCITY: 1 }), ...(haze && { USE_HAZE: 1 }) }));
      out = this.need('lens', 1, HDR, true); this.pass(this.lens.get(key), out);
    }

    this.glow(out, lit, camera, o);

    // ---- develop
    G.tColor.value = out.texture; this.px(G.uPx, out); G.uSpeed.value = vel ? 0 : o.speedBlur || 0; // (with motion blur on, camera blur is part of it)
    G.uSize.value.set(out.width, out.height, 1 / out.width, 1 / out.height); this.pass(this.small && !o.output ? 'gradeUp' : 'grade', o.output || null);
    r.autoClear = auto; this.prevVP.copy(this.vp);
  }

  // the temporal step: `src` (small) and the memory make the new full-size picture
  join(src, camera, slim) {
    const M = this.mat, TA = this.temporal, T = M.temporal.uniforms, N = this.ranges(slim), kind = slim ? LDR : HDRA, A = slim ? 'histC' : 'histA', B = slim ? 'histD' : 'histB', a = this.need(A, 1, kind, true), b = this.need(B, 1, kind, true);
    if (this.slimNow !== slim) { this.slimNow = slim; TA.reset = true; for (const k of slim ? ['histA', 'histB'] : ['histC', 'histD', 'dev']) this.drop(k); }
    const to = this.flip ? a : b, from = this.flip ? b : a; this.flip = !this.flip; if (this.histW !== a.width || this.histH !== a.height) { TA.reset = true; this.histW = a.width; this.histH = a.height; }
    T.uReset.value = TA.motion(this.vp, this.prevVP, camera) ? 1 : 0; M.gather.uniforms.uCars.value = TA.cars; M.gather.uniforms.uCabin.value = TA.cabin; T.tMean.value = N.textures[0]; T.tMove.value = N.textures[1]; T.tSpread.value = N.textures[2] || null; T.tColor.value = src.texture; T.tHist.value = from.texture; T.uLow.value.set(this.pw, this.ph, 1 / this.pw, 1 / this.ph); T.uOut.value.set(this.ow, this.oh, 1 / this.ow, 1 / this.oh);
    const before = this.rt[N === this.rt.rangesA ? 'rangesB' : 'rangesA']; M.gather.uniforms.tBefore.value = before?.textures.length === N.textures.length ? before.textures[1] : src.texture; // (the very first frame has none and is reset anyway)
    this.pass(slim ? 'gatherL' : 'gather', N); this.pass(slim ? 'temporalL' : 'temporal', to); return to;
  }

  // bloom from `src` and sun shafts from the scene, ready for the grading step
  glow(src, lit, camera, o) {
    const F = this.f, on = this.on, M = this.mat, R = M.resolve.uniforms;
    // ---- bloom
    const G = this.grade, K = this.look?.bloom || [0.06, 2, 1, 0.6];
    if (on.bloom) {
      const n = F.bloomLevels, t = []; for (let i = 0; i < n; i++) t.push(this.need(`bloom${i}`, F.bloomDiv * 2 ** i, HDR, true));
      const I = M.bloomIn.uniforms; I.tColor.value = src.texture; this.px(I.uPx, src, F.bloomDiv > 2 ? 1.5 : 1); I.uKnee.value.set(K[1], K[2]); this.pass('bloomIn', t[0]); if (this.carLayer?.on) this.carLayer.shine(t[0]);
      for (let i = 1; i < n; i++) { M.bloomDown.uniforms.tColor.value = t[i - 1].texture; this.px(M.bloomDown.uniforms.uPx, t[i - 1]); this.pass('bloomDown', t[i]); }
      // back up: every level adds its own ring of glow
      let low = t[n - 1]; M.bloomUp.uniforms.uSpread.value = K[3];
      for (let i = n - 2; i >= 0; i--) { const u = this.need(`glow${i}`, F.bloomDiv * 2 ** i, HDR, true), U = M.bloomUp.uniforms; U.tColor.value = low.texture; U.tHigh.value = t[i].texture; this.px(U.uPx, low); this.pass('bloomUp', u); low = u; }
      G.tBloom.value = low.texture; G.uBloom.value = K[0] * n * 0.55 * (o.bloom ?? 1);
    } else { G.uBloom.value = 0; if (!G.tBloom.value) G.tBloom.value = lit.texture; }

    // ---- sun shafts, only while the sun is near the picture
    let rays = 0;
    if (on.rays && this.look?.rays > 0) {
      const v = this.v.copy(this.sunDir).multiplyScalar(5000).add(camera.position).project(camera), facing = camera.getWorldDirection(R.uCamPos.value).dot(this.sunDir); R.uCamPos.value.copy(camera.position);
      const x = v.x * 0.5 + 0.5, y = v.y * 0.5 + 0.5, edge = Math.max(0, 1 - Math.max(Math.abs(x - 0.5) - 0.5, Math.abs(y - 0.5) - 0.5, 0) * 2.2);
      rays = facing > 0 ? this.look.rays * edge * Math.min(1, facing * 1.6) : 0; if (this.warm) rays = 0.02; // build the shaders before the sun comes into view
      if (rays > 0.01) {
        this.sun.set(x, y, this.pw / this.ph, 1); const a = this.need('raysA', F.rays, HDR), b = this.need('raysB', F.rays, HDR), B = M.raysBlur.uniforms;
        M.raysIn.uniforms.tColor.value = this.scene.texture; this.pass('raysIn', a);
        // long steps first, short ones last: each pass fills the gaps of the one before
        B.tColor.value = a.texture; B.uLen.value = 0.9; B.uJitter.value = 0.6; this.pass('raysBlur', b); B.tColor.value = b.texture; B.uLen.value = 0.30; B.uJitter.value = 0; this.pass('raysBlur', a); B.tColor.value = a.texture; B.uLen.value = 0.09; this.pass('raysBlur', b);
        G.tRays.value = b.texture;
      } else rays = 0;
    }
    G.uRays.value = rays; if (!G.tRays.value) G.tRays.value = lit.texture;
  }

  dispose() { for (const k of Object.keys(this.rt)) this.drop(k); for (const k in this.mat) this.mat[k].dispose(); this.quad.dispose(); }
}
