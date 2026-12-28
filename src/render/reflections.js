// Live reflections.
//
// Probe    a cube picture of the world around the player's car, one face (or part
//          of one) refreshed per frame, with mip levels for rough surfaces. three.js
//          reads it like any environment map, so paint, clearcoat, glass, chrome and
//          carbon on every car show the houses, trees and sky that are really there.
// Mirrors  each door mirror has its own rear-facing camera and a picture a quarter as
//          wide as the screen. From the cockpit they are redrawn in turn, one per frame,
//          so each is new every second frame (Medium: slower); from outside less often.
//          A mirror out of view is not drawn at all.
import * as THREE from 'three';

const FACES = [ // three.js cube camera: +x -x +y -y +z -z
  [[1, 0, 0], [0, -1, 0]], [[-1, 0, 0], [0, -1, 0]], [[0, 1, 0], [0, 0, 1]], [[0, -1, 0], [0, 0, -1]], [[0, 0, 1], [0, -1, 0]], [[0, 0, -1], [0, -1, 0]],
];

export class Reflections {
  constructor(renderer, { probe, mirror, night }) {
    this.renderer = renderer; this.cfg = { probe, mirror }; this.level = 1; this.night = night; this.frame = 0; this.face = 0; this.full = true; this.probed = this.turn = this.waited = 0; this.drew = false;
    this.hide = new Set(); // objects that must not appear in the probe (the car itself, overlays)
    if (probe) {
      const size = probe[0], rt = this.cube = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
      // tells three.js that the mip levels already hold the blurred versions
      // (set after the target exists: three.js would otherwise make a framebuffer per level)
      renderer.initRenderTarget(rt); const t = rt.texture; t.isPMREMTexture = true; t.name = 'car-reflections'; for (let s = size; s >= 4; s /= 2) t.mipmaps.push({ width: s, height: s });
      this.cam = new THREE.PerspectiveCamera(90, 1, 0.3, 3000); this.cam.matrixAutoUpdate = false; this.look = new THREE.Vector3(); this.up = new THREE.Vector3();
    }
    if (mirror) {
      const wide = Math.max(256, Math.min(640, Math.round(renderer.domElement.width / 4 / 16) * 16)), size = [wide, Math.round(wide * 7 / 16)];
      this.mirrors = [1, -1].map((side) => {
        const rt = new THREE.WebGLRenderTarget(size[0], size[1], { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
        const cam = new THREE.PerspectiveCamera(22, size[0] / size[1], 0.25, 1400); cam.rotation.order = 'YXZ';
        return { side, rt, cam, seen: false, drawn: -9 };
      });
    }
    this.p = new THREE.Vector3(); this.q = new THREE.Quaternion(); this.m = new THREE.Matrix4(); this.m2 = new THREE.Matrix4(); this.p4 = new THREE.Vector4(); this.cost = 0;
  }
  get texture() { return this.cube?.texture || null; }

  // the frame-rate guard: fewer, not worse, updates
  reduce() { this.level = 0.4; }

  // draw the scene without the camera-dependent scenery, shadows left as they are
  draw(env, cam, target, face = 0) {
    const r = this.renderer, s = env.scene; r.setRenderTarget(target, face);
    const auto = r.autoClear; r.autoClear = true; r.render(s, cam); r.autoClear = auto;
  }

  update(env, camera, fx) {
    const car = fx.car; if (!car || fx.dt === 0 && !this.full) return;
    this.frame++;
    this.drew = false; const every = this.cfg.probe ? Math.round(this.cfg.probe[1] / this.level) : 0; let probeDue = this.cube && (this.full || this.frame - this.probed >= every);
    // mirrors are worth drawing when they cover some pixels
    const eye = camera.position, d = eye.distanceTo(car.root.position), show = this.mirrors && car.mirrorSpots && d < 12, inside = fx.inside;
    const gap = this.cfg.mirror ? Math.max(1, Math.round(this.cfg.mirror * (inside ? 1 : 8) / this.level)) : 0, ready = show && (this.full || (this.inView(car, camera) && this.frame - this.turn >= gap));
    // one picture per frame: a probe side that is due together with a mirror waits a
    // frame, and where there is time between pictures both let a scenery refill go first
    let mirrorDue = ready && (this.full || this.next() !== null);
    if (!this.full && this.waited < 3 && env.scenery?.busy && (probeDue || mirrorDue)) { if (every > 1) probeDue = false; if (gap > 1) mirrorDue = false; this.waited++; }
    if (probeDue && mirrorDue && every > 1 && !this.full) { if (gap > 1) probeDue = false; else mirrorDue = false; }
    if (!probeDue && !mirrorDue) return;
    if (probeDue) this.probed = this.frame; if (mirrorDue) this.turn = this.frame; this.drew = true; this.waited = 0;
    const r = this.renderer, prev = r.getRenderTarget(), hidden = []; const off = (o) => { if (o && o.visible) { o.visible = false; hidden.push(o); } };
    if (env.scenery?.around) env.scenery.around(true, mirrorDue);
    env.fleet?.gather(car);
    for (const o of this.hide) off(o);
    const bgI = env.scene.backgroundIntensity;
    if (mirrorDue) {
      const list = this.full ? this.mirrors : [this.next()]; for (const M of list) M.drawn = this.frame; car.root.updateMatrixWorld();
      off(car.cockpit?.group);
      env.fleet?.round(true, true);
      for (const M of list) this.mirror(env, M, car, camera, inside);
    }
    if (probeDue) {
      if (mirrorDue && env.scenery?.around) env.scenery.around(true, false);
      for (const o of car.root.children) if (!o.isLight) off(o); // its headlight stays: with one light less three.js looks for other shaders for the whole world, twice a frame
      env.fleet?.round(true, false); env.scene.backgroundIntensity = 1 / env.skyGain; // the visible sky is dimmed, reflections want the real one
      const C = this.cam, at = car.root.position, n = this.full ? 6 : 1; C.position.set(at.x, at.y + 0.9, at.z);
      for (let k = 0; k < n; k++) {
        const f = this.face = (this.face + 1) % 6, [d2, u] = FACES[f]; this.look.fromArray(d2).add(C.position); this.up.fromArray(u);
        C.matrixWorld.lookAt(C.position, this.look, this.up).setPosition(C.position); C.matrixWorld.decompose(C.position, C.quaternion, C.scale); C.updateMatrix(); C.matrixWorldInverse.copy(C.matrixWorld).invert();
        this.draw(env, C, this.cube, f);
      }
      env.scene.backgroundIntensity = bgI;
    }
    this.full = false;
    for (const o of hidden) o.visible = true;
    if (env.scenery?.around) env.scenery.around(false);
    env.fleet?.round(false);
    r.setRenderTarget(prev);
  }

  // which mirrors are in the picture
  inView(car, camera) {
    let any = false; this.m.multiplyMatrices(camera.projectionMatrix, this.m2.copy(camera.matrixWorld).invert());
    for (const M of this.mirrors) {
      const e = this.p4.set(...car.mirrorSpots[M.side > 0 ? 0 : 1], 1).applyMatrix4(car.body.children[0].matrixWorld); e.applyMatrix4(this.m);
      const r = 0.2 / Math.max(0.2, e.w) * camera.projectionMatrix.elements[5]; M.seen = e.w > 0 && Math.abs(e.x) < e.w * (1 + r) && Math.abs(e.y) < e.w * (1 + r); any ||= M.seen;
    }
    return any;
  }
  // the mirror in view whose picture is older; none if it is from the last frame
  next() { let N = null; for (const M of this.mirrors) if (M.seen && this.frame - M.drawn >= 2 && (!N || M.drawn < N.drawn)) N = M; return N; }

  // Rear view of one mirror. The driver has set it: it looks back along the car and
  // a little outwards, and shifts slightly as the eye moves, like the real thing.
  mirror(env, M, car, camera, inside) {
    const spot = car.mirrorSpots[M.side > 0 ? 0 : 1], C = M.cam, body = car.body; body.updateWorldMatrix(true, false);
    this.p.copy(spot).applyMatrix4(body.children[0].matrixWorld); this.q.setFromRotationMatrix(this.m.extractRotation(body.children[0].matrixWorld));
    let shift = 0, nod = 0;
    if (inside) { const e = body.children[0].worldToLocal(camera.position.clone()); shift = THREE.MathUtils.clamp((e.x - (car.cockpit?.eye.x ?? 0.36)) * 0.35, -0.12, 0.12); nod = THREE.MathUtils.clamp((e.y - (car.cockpit?.eye.y ?? 0.97)) * 0.3, -0.06, 0.06); }
    // -z of a camera is its view direction; the car looks along +z, so no turn at all looks back
    C.position.copy(this.p); C.quaternion.setFromEuler(new THREE.Euler(-0.035 - nod, -M.side * 0.20 + shift, 0, 'YXZ')).premultiply(this.q); C.updateMatrixWorld();
    this.draw(env, C, M.rt);
  }

  dispose() { this.cube?.dispose(); if (this.mirrors) for (const M of this.mirrors) M.rt.dispose(); }
}

// Glass of a mirror: shows the picture from behind, reversed left to right.
export function mirrorMaterial(target) {
  const m = new THREE.MeshBasicMaterial({ map: target.texture, color: 0xe9eef2, fog: false, toneMapped: false }); m.name = 'M_MirrorView'; return m;
}
