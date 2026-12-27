// Skid marks and rain. Smoke, dust, spray and sparks live in pool.js.
import * as THREE from 'three';
import { Rotating } from './rotating.js';

const V = 7; // floats per corner: position, colour and strength
const L = 7; // per wheel: where its mark ends (position, sideways, strength), in use

export class SkidMarks {
  // wheels: how many different wheels leave marks
  constructor(scene, max = 4000, wheels = 48) {
    this.max = max; this.data = new Float32Array(max * 4 * V); this.last = new Float32Array(wheels * L);
    const idx = new Uint32Array(max * 6);
    for (let q = 0; q < max; q++) { const v = q * 4; idx.set([v, v + 2, v + 1, v + 1, v + 2, v + 3], q * 6); }
    const g = new THREE.BufferGeometry(), b = new THREE.InterleavedBuffer(this.data, V);
    g.setAttribute('position', new THREE.InterleavedBufferAttribute(b, 3, 0)); g.setAttribute('color', new THREE.InterleavedBufferAttribute(b, 4, 3));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.turns = new Rotating(this.mesh, ['position', 'color']); // only new marks travel to the GPU
    scene.add(this.mesh);
    this.head = 0;
  }

  corner(v, x, y, z, color, a) { const d = this.data, o = v * V; d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = color[0]; d[o + 4] = color[1]; d[o + 5] = color[2]; d[o + 6] = a; }

  // key: number of the wheel
  add(key, x, y, z, dirX, dirZ, intensity, width = 0.3, color = RUBBER) {
    const p = this.last, k = key * L; if (intensity < 0.05) { p[k + 6] = 0; return; }
    const nx = -dirZ * width / 2, nz = dirX * width / 2, a = Math.min(0.85, intensity), had = p[k + 6] > 0, d2 = had ? (x - p[k]) ** 2 + (z - p[k + 2]) ** 2 : 0;
    if (had && d2 <= 0.16) return;
    y += 0.02;
    if (had && d2 < 9) {
      const v = (this.head % this.max) * 4;
      this.corner(v, p[k] - p[k + 3], p[k + 1], p[k + 2] - p[k + 4], color, p[k + 5]); this.corner(v + 1, p[k] + p[k + 3], p[k + 1], p[k + 2] + p[k + 4], color, p[k + 5]);
      this.corner(v + 2, x - nx, y, z - nz, color, a); this.corner(v + 3, x + nx, y, z + nz, color, a);
      this.head++; this.dirty = true;
    }
    p[k] = x; p[k + 1] = y; p[k + 2] = z; p[k + 3] = nx; p[k + 4] = nz; p[k + 5] = a; p[k + 6] = 1;
  }

  flush() { if (!this.dirty) return; this.dirty = false; this.turns.sendRing(this.head * 4, this.max * 4); }
}
const RUBBER = [0.03, 0.03, 0.035];

// Streaks in a box that follows the camera. Every drop's place follows from its seed,
// the time and the camera, so the graphics card works it out and nothing is uploaded.
export class Rain {
  constructor(scene, count = 6000) {
    const seed = new Float32Array(count * 6), end = new Float32Array(count * 2), span = 120;
    for (let i = 0; i < count; i++) {
      const a = Math.random(), h = Math.random(), b = Math.random();
      for (const k of [0, 3]) seed.set([a * span, h, b * span], i * 6 + k); end[i * 2 + 1] = 1;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(seed, 3)); g.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    const m = new THREE.LineBasicMaterial({ color: 0xaab7c4, transparent: true, opacity: 0.45, depthWrite: false }), U = this.uniforms = { uCam: { value: new THREE.Vector3() }, uFall: { value: 0 }, uSlant: { value: new THREE.Vector2() } };
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = 'attribute float aEnd; uniform vec3 uCam; uniform float uFall; uniform vec2 uSlant;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
	// a field that stands still in the world, repeated around the camera
	float speed = 22.0 + fract( position.z * 0.37 ) * 6.0; vec2 at = uCam.xz + mod( position.xz - uCam.xz, 120.0 ) - 60.0;
	vec3 transformed = vec3( at.x, uCam.y + 20.0 - mod( position.y * 40.0 + uFall * speed, 40.0 ), at.y ) + aEnd * vec3( uSlant.x, - 0.7, uSlant.y );`);
    };
    m.customProgramCacheKey = () => 'rain';
    this.lines = new THREE.LineSegments(g, m); this.lines.frustumCulled = false; scene.add(this.lines);
  }

  update(dt, cam, vx, vz) { const U = this.uniforms; U.uFall.value = (U.uFall.value + dt) % 2000; U.uCam.value.copy(cam); U.uSlant.value.set(-vx * 0.025, -vz * 0.025); }
}
