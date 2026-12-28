// The player's own car, kept out of the small picture.
//
// On an integrated chip the scene is drawn at 40 to 70 % of the screen's resolution and put
// together over several frames. That suits a world that moves past evenly, but not the
// car: it fills the middle of the picture, stands still on the screen while the road
// rushes by behind it, and leans, steers and reflects something new in every frame. Its
// outline crumbled, its paint swam and old pieces of it trailed over the road.
//
// So the scene is drawn without it, and the car goes into a picture of its own: just the
// part of the screen it covers, near the screen's resolution, with real edge smoothing
// and no memory of earlier frames. That is laid over the finished frame, graded the same.
import * as THREE from 'three';
import * as S from './shaders.js';
import { softUniforms } from '../atmosphere.js';

export const CAR_LAYER = 3;
const DENSITY = 0.84, MOST = 240e3; // share of the screen's resolution, and most pixels it may take

const VERT = 'uniform vec4 uRect; out vec2 vUv, vL; uniform vec2 uUsed; void main() { vL = uv * uUsed; vec2 p = mix( uRect.xy, uRect.zw, uv ); vUv = p * 0.5 + 0.5; gl_Position = vec4( p, 0.0, 1.0 ); }';
const GLOW = `precision highp float; in vec2 vUv, vL; layout(location = 0) out highp vec4 outColor; uniform sampler2D tLayer; uniform vec2 uKnee;
void main(){ vec4 c = textureLod(tLayer, vL, 0.0); float m = max(max(c.r, c.g), c.b), s = clamp(m - uKnee.x + uKnee.y, 0.0, 2.0 * uKnee.y); s = s * s / (4.0 * uKnee.y + 1e-4); outColor = vec4(min(c.rgb, vec3(24.0)) * max(s, m - uKnee.x) / max(m, 1e-4), 1.0); }`;

export class CarLayer {
  constructor(pipeline, scene) {
    this.P = pipeline; this.scene = scene; this.on = false; this.car = null; this.parts = []; this.near = null;
    this.cam = new THREE.PerspectiveCamera(); this.cam.matrixAutoUpdate = false; this.cam.matrixWorldAutoUpdate = false; this.cam.layers.set(CAR_LAYER);
    this.rt = null; this.v = new THREE.Vector3(); this.m = new THREE.Matrix4(); this.clear = new THREE.Color();
    const own = this.u = { tLayer: { value: null }, tLayerDepth: { value: null }, tSceneDepth: { value: null }, uCamL: { value: pipeline.cam }, uNear: { value: 0 }, uRect: { value: new THREE.Vector4() }, uUsed: { value: new THREE.Vector2(1, 1) } };
    const mat = (name, fragmentShader, uniforms, extra) => new THREE.ShaderMaterial({ name, glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, transparent: true, side: THREE.DoubleSide, blending: THREE.CustomBlending, ...extra });
    this.lay = mat('post-car', S.GRADE, { ...pipeline.mat.grade.uniforms, ...own }, { defines: { LAYER: 1, UPSCALE: 1 }, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
    this.glow = mat('post-car-glow', GLOW, { ...own, uKnee: pipeline.mat.bloomIn.uniforms.uKnee }, { blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.lay); this.quad.frustumCulled = false; this.stage = new THREE.Scene(); this.stage.add(this.quad); this.eye = new THREE.Camera();
  }

  // model: the player's car. Called while all its levels of detail still hang in it.
  // near: scene of the particles, which also pass in front of the car
  adopt(model, box, near) {
    this.car = model; this.box = box; this.near = near; model.root.traverse((o) => { if (o.isMesh) this.parts.push(o); });
    // the same lights must shine in both pictures, or every shader would be looked up twice
    this.scene.traverse((o) => { if (o.isLight) o.layers.enable(CAR_LAYER); });
  }
  // decided once per frame, before anything is drawn
  prepare(camera, wanted) {
    const on = wanted && !!this.car && this.car.root.visible && !this.car.mats?.paint?.transparent && this.frame(camera);
    if (on !== this.on) { this.on = on; for (const o of this.parts) o.layers.mask = on ? 1 << CAR_LAYER : 1; }
    return on;
  }

  // the part of the screen the car covers; false if that is hardly any, or everything
  frame(camera) {
    const { mid, half } = this.box, v = this.v; camera.updateMatrixWorld(); let x0 = 1, x1 = -1, y0 = 1, y1 = -1; this.m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(this.car.root.matrixWorld); const e = this.m.elements;
    for (let k = 0; k < 8; k++) {
      v.set(mid.x + (k & 1 ? half.x + 0.18 : -half.x - 0.18), k & 2 ? mid.y + half.y + 0.35 : -0.12, mid.z + (k & 4 ? half.z + 0.3 : -half.z - 0.3)); if (e[3] * v.x + e[7] * v.y + e[11] * v.z + e[15] < 0.3) return false;
      v.applyMatrix4(this.m); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y);
    }
    x0 = Math.max(-1, x0); y0 = Math.max(-1, y0); x1 = Math.min(1, x1); y1 = Math.min(1, y1); const W = this.P.fullW, H = this.P.fullH; if (x1 - x0 < 0.02 || y1 - y0 < 0.02) return false;
    // whole pixels of the screen, so the picture does not shimmer against them
    const px = Math.floor((x0 + 1) / 2 * W), qx = Math.ceil((x1 + 1) / 2 * W), py = Math.floor((1 - y1) / 2 * H), qy = Math.ceil((1 - y0) / 2 * H), w = qx - px, h = qy - py, d = Math.min(DENSITY, Math.sqrt(MOST / (w * h)));
    this.at = { x: px, y: py, w, h, W, H, rw: Math.max(8, Math.round(w * d)), rh: Math.max(8, Math.round(h * d)) }; this.u.uRect.value.set(px / W * 2 - 1, 1 - qy / H * 2, qx / W * 2 - 1, 1 - py / H * 2);
    this.u.uNear.value = Math.max(0.1, camera.position.distanceTo(this.car.root.position) - half.z - 0.4); return true;
  }

  // the car on its own, with see-through surroundings
  draw(camera) {
    const r = this.P.renderer, A = this.at, C = this.cam; let T = this.rt;
    if (!T || T.width < A.rw || T.height < A.rh) { // grows in steps, never shrinks
      const w = Math.max(T?.width || 0, Math.ceil(A.rw * 1.12 / 64) * 64), h = Math.max(T?.height || 0, Math.ceil(A.rh * 1.12 / 64) * 64); T?.depthTexture.dispose(); T?.dispose();
      T = this.rt = new THREE.WebGLRenderTarget(w, h, { format: THREE.RGBAFormat, type: THREE.HalfFloatType, samples: 4, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }); T.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); T.depthTexture.minFilter = T.depthTexture.magFilter = THREE.NearestFilter; T.texture.name = 'post-car';
    }
    this.u.tLayer.value = T.texture; this.u.tLayerDepth.value = T.depthTexture; this.u.uUsed.value.set(A.rw / T.width, A.rh / T.height);
    C.fov = camera.fov; C.aspect = camera.aspect; C.near = camera.near; C.far = camera.far; C.zoom = camera.zoom; C.setViewOffset(A.W, A.H, A.x, A.y, A.w, A.h); C.matrixWorld.copy(camera.matrixWorld); C.matrixWorldInverse.copy(camera.matrixWorldInverse); C.position.copy(camera.position);
    const s = this.scene, bg = s.background, auto = r.autoClear, a = r.getClearAlpha(); r.getClearColor(this.clear); s.background = null; r.setClearColor(0x000000, 0);
    T.viewport.set(0, 0, A.rw, A.rh); T.scissor.copy(T.viewport); T.scissorTest = true; r.setRenderTarget(T); r.autoClear = true; r.render(s, C); r.autoClear = false;
    // smoke, spray, sparks and flames between the camera and the car
    const F = this.near; if (F?.children.some((o) => o.visible && o.userData.near)) {
      const U = softUniforms, off = []; for (const o of F.children) { if (!o.userData.near && o.visible) { o.visible = false; off.push(o); } else o.material.depthTest = true; }
      const kx = this.P.pw / A.W, ky = this.P.ph / A.H; U.uSub.value.set(A.x * kx, (A.H - A.y - A.h) * ky, A.w / A.rw * kx, A.h / A.rh * ky); C.layers.enable(0); r.render(F, C); C.layers.set(CAR_LAYER); U.uSub.value.set(0, 0, 1, 1);
      for (const o of F.children) o.material.depthTest = false; for (const o of off) o.visible = true;
    }
    s.background = bg; r.setClearColor(this.clear, a); r.autoClear = auto;
  }
  // its lamps shine into the bloom like everything bright
  shine(target) { const r = this.P.renderer; this.quad.material = this.glow; r.setRenderTarget(target); r.render(this.stage, this.eye); }
  // onto the finished frame, behind whatever stands nearer
  compose(target = null) { this.u.tSceneDepth.value = this.P.scene.depthTexture; const r = this.P.renderer; this.quad.material = this.lay; r.setRenderTarget(target); r.render(this.stage, this.eye); }
  dispose() { this.rt?.depthTexture.dispose(); this.rt?.dispose(); this.lay.dispose(); this.glow.dispose(); this.quad.geometry.dispose(); }
}
