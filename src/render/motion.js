// Per-object motion vectors for the cars. The world's own motion blur follows
// from the depth buffer and the camera; a car needs its previous position, and a
// wheel its spin. The shapes are the light far-away models: a mask, not a picture.
import * as THREE from 'three';
import { softUniforms, SOFT } from './atmosphere.js';

const X = new THREE.Vector3(1, 0, 0), M = new THREE.Matrix4(), I = new THREE.Matrix4();

export class CarMotion {
  constructor(pipeline) {
    this.pipeline = pipeline; this.scene = new THREE.Scene(); this.items = []; this.time = 1 / 60;
    this.mat = new THREE.ShaderMaterial({
      name: 'velocity', depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false,
      uniforms: { ...softUniforms, uRes: { value: new THREE.Vector2(1, 1) }, uPrevVP: { value: pipeline.prevVP }, uPrev: { value: new THREE.Matrix4() }, uSpin: { value: new THREE.Matrix4() }, uGain: { value: 0 } },
      vertexShader: 'uniform mat4 uPrevVP, uPrev, uSpin; varying vec4 vNow, vWas, vSpin; varying float vZ; void main() { vSpin = projectionMatrix * viewMatrix * uSpin * vec4( position, 1.0 ); vec4 mv = modelViewMatrix * vec4( position, 1.0 ); vZ = - mv.z; vNow = projectionMatrix * mv; vWas = uPrevVP * uPrev * vec4( position, 1.0 ); gl_Position = vNow; }',
      fragmentShader: `${SOFT}\nuniform float uGain; varying vec4 vNow, vWas, vSpin; varying float vZ; void main() { if ( softEdge( vZ - 0.45, 0.1 ) <= 0.0 ) discard; vec2 n = vNow.xy / vNow.w; gl_FragColor = vec4( ( n - vWas.xy / vWas.w ) * 0.5 + ( n - vSpin.xy / vSpin.w ) * 0.5 * uGain, 1.0, 1.0 ); }`,
    });
  }
  // model: a car from carModel.js or supercar.js
  add(model, car) {
    const list = model.motionShapes ? model.motionShapes() : shapesOf(model); void car;
    const it = { model, meshes: [], near: false };
    for (const s of list) {
      const m = new THREE.Mesh(s.geo, this.mat); m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; m.frustumCulled = false; m.visible = false;
      const prev = new THREE.Matrix4(), rec = { m, s, prev, spin: new THREE.Matrix4(), gain: 0, last: new THREE.Matrix4(), was: false }; m.onBeforeRender = () => { const U = this.mat.uniforms; U.uPrev.value.copy(prev); U.uSpin.value.copy(rec.spin); U.uGain.value = rec.gain; this.mat.uniformsNeedUpdate = true; };
      this.scene.add(m); it.meshes.push(rec);
    }
    this.items.push(it);
  }
  // after the cars have been placed for this frame
  // shutter: the share of a frame that the lens pass will turn into a streak
  update(dt, camera, shutter = 0.5, range = 45) {
    this.time = Math.max(dt, 1 / 240);
    for (const it of this.items) {
      const near = it.model.root.visible && it.model.root.position.distanceTo(camera.position) < range;
      if (near) it.model.root.updateMatrixWorld();
      for (const r of it.meshes) {
        r.m.visible = near; if (!near) { r.was = false; continue; }
        const w = r.s.wheel;
        if (w) {
          // a fast wheel turns further than the gap between its spokes in one frame:
          // measure the direction of the rim with a tiny turn, then stretch it to a limited arc
          const arc = Math.min(0.42, Math.max(-0.42, (w.omega || 0) / 120)), a = w.angle || 0;
          r.prev.copy(r.was ? r.last : M).multiply(I.makeRotationAxis(X, a)); r.last.copy(M); r.spin.multiplyMatrices(M, I.makeRotationAxis(X, a - 0.04)); r.gain = arc / 0.04 / Math.max(shutter, 0.05);
          r.m.matrixWorld.multiplyMatrices(M, I.makeRotationAxis(X, w.angle || 0));
        } else { M.copy(r.s.node.matrixWorld); if (r.s.local) M.multiply(r.s.local); r.prev.copy(r.was ? r.last : M); r.last.copy(M); r.m.matrixWorld.copy(M); }
        r.was = true;
      }
    }
  }
  pass = (r, target, camera) => {
    this.mat.uniforms.uRes.value.set(target.width, target.height);
    const c = r.getClearColor(TMP), a = r.getClearAlpha(); r.setRenderTarget(target); r.setClearColor(0x000000, 0); r.clear(); r.render(this.scene, camera); r.setClearColor(c, a);
  };
  dispose() { this.mat.dispose(); }
}
const TMP = new THREE.Color();

// the simpler cars: their own panels and tyres serve as shapes
function shapesOf(model) {
  const out = []; model.root.updateMatrixWorld(true);
  const wheels = new Set(model.wheels.map((w) => w.tyre || w.spin));
  model.wheels.forEach((w) => { if (w.tyre?.geometry) out.push({ geo: w.tyre.geometry, node: w.pivot, wheel: w }); });
  model.body.traverse((o) => { if (o.isMesh && !wheels.has(o) && o.castShadow && out.length < 14) out.push({ geo: o.geometry, node: o }); });
  return out;
}
