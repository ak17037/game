// Skid marks, tyre smoke / dust / spray particles, sparks and rain.
import * as THREE from 'three';
import { smokeSprite } from './textures.js';
import { softUniforms, SOFT } from './atmosphere.js';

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

const PVS = `
  attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
  varying float vAlpha, vZ; varying vec3 vColor; uniform float uScale;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position,1.0);
    float dist = -mv.z; vZ = dist;
    // fade puffs that drift into the lens instead of letting one sprite fill the screen
    vAlpha = aAlpha * smoothstep(1.2, 5.0, dist); vColor = aColor;
    gl_PointSize = min(aSize * uScale / max(0.1, dist), 420.0);
    gl_Position = projectionMatrix * mv;
    // a spent puff must not be rasterised at all: hundreds of invisible large sprites
    // cost more than the rest of the picture
    if (vAlpha < 0.01) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); } }`;
const PFS = `${SOFT}
  uniform sampler2D uMap; varying float vAlpha, vZ; varying vec3 vColor;
  void main(){ vec4 t = texture2D(uMap, gl_PointCoord); float a = t.a * vAlpha; if (a < 0.01) discard;
    // rounder than a flat sprite: a little darker underneath
    gl_FragColor = vec4(vColor * (0.82 + 0.3 * (1.0 - gl_PointCoord.y)), a * softEdge(vZ, 0.7)); }`;
const SFS = `${SOFT}
  varying float vAlpha, vZ; varying vec3 vColor;
  void main(){ if (softEdge(vZ, 0.05) <= 0.0) discard; float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vColor * (1.0 + a), a * vAlpha); }`;

export class Particles {
  constructor(scene, max, additive = false) {
    this.max = max;
    this.p = new Float32Array(max * 3);
    this.v = new Float32Array(max * 3);
    this.size = new Float32Array(max);
    this.alpha = new Float32Array(max);
    this.color = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    this.grow = new Float32Array(max);
    this.a0 = new Float32Array(max);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.color, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo = g;
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...softUniforms, uMap: { value: smokeSprite() }, uScale: { value: 600 } },
      vertexShader: PVS, fragmentShader: additive ? SFS : PFS,
      transparent: true, depthTest: false, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
    this.head = 0;
    this.drag = additive ? 0.6 : 1.6;
    this.gravity = additive ? -9.8 : 0.6;
  }

  emit(x, y, z, vx, vy, vz, size, life, alpha, r, g, b, grow = 2) {
    const i = this.head++ % this.max;
    this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3);
    this.size[i] = size; this.life[i] = life; this.maxLife[i] = life; this.alpha[i] = alpha; this.a0[i] = alpha; this.grow[i] = grow;
    this.color.set([r, g, b], i * 3);
  }

  update(dt, scale) {
    this.points.material.uniforms.uScale.value = scale;
    const k = Math.exp(-this.drag * dt); let live = false;
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) { this.alpha[i] = 0; continue; }
      this.life[i] -= dt; live = true;
      const f = Math.max(0, this.life[i] / this.maxLife[i]);
      this.v[i * 3] *= k; this.v[i * 3 + 1] = this.v[i * 3 + 1] * k + this.gravity * dt; this.v[i * 3 + 2] *= k;
      this.p[i * 3] += this.v[i * 3] * dt; this.p[i * 3 + 1] += this.v[i * 3 + 1] * dt; this.p[i * 3 + 2] += this.v[i * 3 + 2] * dt;
      this.size[i] += this.grow[i] * dt;
      this.alpha[i] = this.a0[i] * f * Math.min(1, (1 - f) * 8);
    }
    // nothing in the air: no draw call and no buffer uploads
    if (!live && !this.busy) { this.points.visible = false; return; }
    this.busy = live; this.points.visible = true;
    const a = this.geo.attributes;
    a.position.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = a.aColor.needsUpdate = true;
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
