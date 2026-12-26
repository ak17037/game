// Skid marks and rain. Smoke, dust, spray and sparks live in pool.js.
import * as THREE from 'three';

export class SkidMarks {
  constructor(scene, max = 4000) {
    this.max = max;
    this.pos = new Float32Array(max * 4 * 3);
    this.col = new Float32Array(max * 4 * 4);
    const idx = new Uint32Array(max * 6);
    for (let q = 0; q < max; q++) { const v = q * 4; idx.set([v, v + 2, v + 1, v + 1, v + 2, v + 3], q * 6); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    this.geo = g;
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    scene.add(this.mesh);
    this.head = 0;
    this.last = new Map();
  }

  // key identifies a wheel; returns nothing
  add(key, x, y, z, dirX, dirZ, intensity, width = 0.3, color = [0.03, 0.03, 0.035]) {
    const prev = this.last.get(key);
    if (intensity < 0.05) { this.last.delete(key); return; }
    const nx = -dirZ * width / 2, nz = dirX * width / 2;
    const cur = { x, y: y + 0.02, z, nx, nz, a: Math.min(0.85, intensity) };
    if (prev && (x - prev.x) ** 2 + (z - prev.z) ** 2 > 0.16) {
      if ((x - prev.x) ** 2 + (z - prev.z) ** 2 < 9) {
        const q = this.head % this.max, v = q * 4;
        const P = this.pos, C = this.col;
        const put = (k, px, py, pz, a) => { P[(v + k) * 3] = px; P[(v + k) * 3 + 1] = py; P[(v + k) * 3 + 2] = pz; C.set([color[0], color[1], color[2], a], (v + k) * 4); };
        put(0, prev.x - prev.nx, prev.y, prev.z - prev.nz, prev.a);
        put(1, prev.x + prev.nx, prev.y, prev.z + prev.nz, prev.a);
        put(2, cur.x - nx, cur.y, cur.z - nz, cur.a);
        put(3, cur.x + nx, cur.y, cur.z + nz, cur.a);
        this.head++;
        this.dirty = true;
      }
      this.last.set(key, cur);
    } else if (!prev) this.last.set(key, cur);
  }

  flush() {
    if (!this.dirty) return;
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
    this.dirty = false;
  }
}

export class Rain {
  constructor(scene, count = 6000) {
    this.count = count;
    const pos = new Float32Array(count * 6);
    this.seed = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { this.seed[i * 3] = Math.random(); this.seed[i * 3 + 1] = Math.random(); this.seed[i * 3 + 2] = Math.random(); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo = g; this.pos = pos;
    this.lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xaab7c4, transparent: true, opacity: 0.45, depthWrite: false }));
    this.lines.frustumCulled = false;
    scene.add(this.lines);
    this.t = 0;
  }

  update(dt, cam, vel) {
    this.t += dt;
    const box = 60, H = 40, P = this.pos, S = this.seed;
    for (let i = 0; i < this.count; i++) {
      const fall = (S[i * 3 + 1] * H + this.t * (22 + S[i * 3 + 2] * 6)) % H;
      // keep the field stable in world space by wrapping around the camera
      const x = cam.x + ((((S[i * 3] * 997 + 0) * box * 2 - cam.x) % (box * 2)) + box * 2) % (box * 2) - box;
      const z = cam.z + ((((S[i * 3 + 2] * 991) * box * 2 - cam.z) % (box * 2)) + box * 2) % (box * 2) - box;
      const y = cam.y + H / 2 - fall;
      const sx = -vel.x * 0.025, sz = -vel.z * 0.025;
      P[i * 6] = x; P[i * 6 + 1] = y; P[i * 6 + 2] = z;
      P[i * 6 + 3] = x + sx; P[i * 6 + 4] = y - 0.7; P[i * 6 + 5] = z + sz;
    }
    this.geo.attributes.position.needsUpdate = true;
  }
}
