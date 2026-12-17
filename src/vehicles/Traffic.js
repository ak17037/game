import * as THREE from 'three';
import { buildCarGeometry, createCarMaterials, TRAFFIC_SHAPE } from './CarFactory.js';

/*
 * Instanced traffic: every civilian car shares 7 draw calls in total
 * (paint with per-instance colour, glass, trim, chrome, head, tail, wheels).
 * Each car owns a lightweight body {position, quaternion} that the Engine
 * interpolates into a proxy Object3D; render() composes instance matrices.
 */

const PALETTE = ['#c9ccc8', '#2b2f33', '#8b1f1a', '#2c4a6b', '#d8d3c4', '#5a6a55', '#b8893a', '#40465a', '#f0f0ee', '#6b2f4f'];

export class Traffic {
  constructor({ count = 14, flakes }) {
    this.count = count;
    const geo = buildCarGeometry(TRAFFIC_SHAPE, { rim: [0.62, 0.64, 0.66] });
    this.geo = geo;
    const mats = createCarMaterials({ paint: '#ffffff', flakes });
    mats.paint.metalness = 0.35;
    mats.paint.roughness = 0.38;
    this.mats = mats;
    this.group = new THREE.Group();
    this.meshes = [];
    const _c = new THREE.Color();
    for (const k of ['paint', 'glass', 'trim', 'chrome', 'head', 'tail']) {
      const m = new THREE.InstancedMesh(geo[k], mats[k], count);
      m.frustumCulled = false;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      if (k === 'paint') for (let i = 0; i < count; i++) m.setColorAt(i, _c.set(PALETTE[i % PALETTE.length]));
      this.meshes.push(m);
      this.group.add(m);
    }
    this.paintMesh = this.meshes[0];
    this.wheels = new THREE.InstancedMesh(geo.wheel, mats.wheel, count * 4);
    this.wheels.frustumCulled = false;
    this.wheels.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.group.add(this.wheels);

    this.cars = [];
    for (let i = 0; i < count; i++) {
      this.cars.push({
        active: false,
        s: 0, laneX: 0, targetLane: 0, v: 0, hit: false, passed: false, spin: 0,
        body: { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() },
        proxy: new THREE.Object3D(),
      });
    }
    this._m = new THREE.Matrix4();
    this._w = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._p = new THREE.Vector3();
    this._one = new THREE.Vector3(1, 1, 1);
    this._mirror = new THREE.Vector3(-1, 1, 1);
    this._zero = new THREE.Matrix4().makeScale(0, 0, 0);
    this._ax = new THREE.Vector3(1, 0, 0);
  }

  setColor(i, hex) {
    const c = new THREE.Color(hex);
    this.paintMesh.setColorAt(i, c);
    this.paintMesh.instanceColor.needsUpdate = true;
  }

  render(dt) {
    const wp = this.geo.wheelPositions;
    for (let i = 0; i < this.count; i++) {
      const car = this.cars[i];
      if (!car.active) {
        for (const m of this.meshes) m.setMatrixAt(i, this._zero);
        for (let w = 0; w < 4; w++) this.wheels.setMatrixAt(i * 4 + w, this._zero);
        continue;
      }
      const o = car.proxy;
      this._m.compose(o.position, o.quaternion, this._one);
      for (const m of this.meshes) m.setMatrixAt(i, this._m);
      car.spin += (car.v * dt) / this.geo.dims.wheelR;
      for (let w = 0; w < 4; w++) {
        const p = wp[w];
        this._q.setFromAxisAngle(this._ax, car.spin);
        this._w.compose(this._p.set(p.x, p.y, p.z), this._q, p.side < 0 ? this._mirror : this._one);
        this._w.premultiply(this._m);
        this.wheels.setMatrixAt(i * 4 + w, this._w);
      }
    }
    for (const m of this.meshes) m.instanceMatrix.needsUpdate = true;
    this.wheels.instanceMatrix.needsUpdate = true;
  }
}
