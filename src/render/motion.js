// Per-object motion vectors: a car needs its previous position, and a wheel its spin.
// The blur itself is made from them in post/ (MOTION); the scenery's own, if wanted at
// all, follows from the depth buffer and the camera. The shapes are the light far-away
// models: a mask, not a picture.
import * as THREE from 'three';
import { softUniforms, SOFT } from './atmosphere.js';

const X = new THREE.Vector3(1, 0, 0), M = new THREE.Matrix4(), I = new THREE.Matrix4();

export class CarMotion {
  constructor(pipeline) {
    this.pipeline = pipeline; this.scene = new THREE.Scene(); this.items = []; this.time = 1 / 60;
    this.mat = new THREE.ShaderMaterial({
      name: 'velocity', depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false,
      uniforms: { ...softUniforms, uRes: { value: new THREE.Vector2(1, 1) }, uPrevVP: { value: pipeline.prevVP }, uPrev: { value: new THREE.Matrix4() }, uSpin: { value: new THREE.Matrix4() }, uGain: { value: 0 }, uWheel: { value: 0 } },
      vertexShader: 'uniform mat4 uPrevVP, uPrev, uSpin; varying vec4 vNow, vWas, vSpin; varying float vZ; void main() { vSpin = projectionMatrix * viewMatrix * uSpin * vec4( position, 1.0 ); vec4 mv = modelViewMatrix * vec4( position, 1.0 ); vZ = - mv.z; vNow = projectionMatrix * mv; vWas = uPrevVP * uPrev * vec4( position, 1.0 ); gl_Position = vNow; }',
      fragmentShader: `${SOFT}\nuniform float uGain, uWheel; varying vec4 vNow, vWas, vSpin; varying float vZ; void main() { if ( softEdge( vZ - ( uWheel > 0.5 ? 0.08 : 0.45 ), 0.1 ) <= 0.0 ) discard; /* a wheel must not draw through its wing */ vec2 n = vNow.xy / vNow.w; gl_FragColor = vec4( ( n - vWas.xy / vWas.w ) * 0.5 + ( n - vSpin.xy / vSpin.w ) * 0.5 * uGain, 1.0, uWheel ); }`,
    });
  }
  // model: a car from carModel.js or supercar.js
  add(model) {
    const list = model.motionShapes ? model.motionShapes() : shapesOf(model);
    const it = { model, meshes: [], near: false };
    for (const s of joined([...list, ...faces(list)])) {
      const m = new THREE.Mesh(s.geo, this.mat); m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; m.frustumCulled = false; m.visible = false; m.renderOrder = s.wheel ? 1 : 0;
      const prev = new THREE.Matrix4(), rec = { m, s, prev, spin: new THREE.Matrix4(), gain: 0, last: new THREE.Matrix4(), was: false }; m.onBeforeRender = () => { const U = this.mat.uniforms; U.uPrev.value.copy(prev); U.uSpin.value.copy(rec.spin); U.uGain.value = rec.gain; U.uWheel.value = s.wheel ? 1 : 0; this.mat.uniformsNeedUpdate = true; };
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
          const arc = Math.min(ARC, Math.max(-ARC, (w.omega || 0) / 120)), a = w.angle || 0; M.copy(r.s.node.matrixWorld);
          r.prev.copy(r.was ? r.last : M).multiply(I.makeRotationAxis(X, a)); r.last.copy(M); r.spin.multiplyMatrices(M, I.makeRotationAxis(X, a - 0.04)); r.gain = arc / 0.04 / Math.max(shutter, 0.05);
          r.m.matrixWorld.multiplyMatrices(M, I.makeRotationAxis(X, w.angle || 0));
        } else { M.copy(r.s.node.matrixWorld); r.prev.copy(r.was ? r.last : M); r.last.copy(M); r.m.matrixWorld.copy(M); }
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
const ARC = 1.1; // rad, nearly from one spoke to the next
const TMP = new THREE.Color();

// Everything that moves as one becomes one shape: five draw calls per car instead of
// fifteen. Cars of the same model share the result.
const merged = new WeakMap(), P = new THREE.Vector3();
function joined(list) {
  const groups = new Map(), out = [];
  for (const s of list) { const k = s.wheel || s.node; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(s); }
  for (const g of groups.values()) {
    const [first] = g; if (g.length === 1 && !first.bake) { out.push(first); continue; }
    const known = merged.get(first.geo); let geo = known && known.length === g.length && known.every((e, i) => e === g[i].geo) ? known.geo : null;
    if (!geo) {
      const pos = [], idx = []; for (const { geo: q, bake } of g) { const a = q.attributes.position, at = pos.length / 3; for (let i = 0; i < a.count; i++) { P.fromBufferAttribute(a, i); if (bake) P.applyMatrix4(bake); pos.push(P.x, P.y, P.z); } if (q.index) for (let i = 0; i < q.index.count; i++) idx.push(at + q.index.getX(i)); else for (let i = 0; i < a.count; i++) idx.push(at + i); }
      geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); const key = g.map((s) => s.geo); key.geo = geo; merged.set(first.geo, key);
    }
    out.push({ geo, node: first.node, wheel: first.wheel });
  }
  return out;
}

// A round plate over the outside of every wheel: what is seen between the spokes has to
// blur along with them, or the streaks would stop at the edge of each spoke.
const made = new Map();
function faces(list) {
  const wheels = new Map(), b = new THREE.Box3();
  for (const s of list) { if (!s.wheel) continue; s.geo.computeBoundingBox(); wheels.set(s.wheel, (wheels.get(s.wheel) || b.clone().makeEmpty()).union(s.geo.boundingBox)); }
  const out = [];
  for (const [wheel, box] of wheels) {
    const node = wheel.pivot; if (node.position.x < 0 && node.scale.x > 0) continue; // (shapes that are not mirrored have their face elsewhere)
    const r = box.max.y * 0.985, x = box.max.x - 0.015, key = `${r.toFixed(3)} ${x.toFixed(3)}`; if (!made.has(key)) made.set(key, new THREE.CircleGeometry(r, 32).rotateY(Math.PI / 2).translate(x, 0, 0));
    out.push({ geo: made.get(key), node, wheel });
  }
  return out;
}

// the simpler cars: their own panels and tyres serve as shapes
function shapesOf(model) {
  const out = []; model.root.updateMatrixWorld(true);
  const wheels = new Set(model.wheels.map((w) => w.tyre || w.spin));
  model.wheels.forEach((w) => { if (w.tyre?.geometry) out.push({ geo: w.tyre.geometry, node: w.pivot, wheel: w }); });
  I.copy(model.body.matrixWorld).invert(); // the panels hold still against each other
  model.body.traverse((o) => { if (o.isMesh && !wheels.has(o) && o.castShadow) out.push({ geo: o.geometry, node: model.body, bake: new THREE.Matrix4().multiplyMatrices(I, o.matrixWorld) }); });
  return out;
}
