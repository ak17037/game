// Reusable particles. One pool = one draw call: a single quad (or shard) shared by
// all its particles, and flat arrays that are written once and recycled for good.
//
// Slots 0 .. n-1 are alive. A particle that dies hands its slot to the last living
// one, so nothing is searched, created or thrown away while driving. A pool starts
// small, doubles when it fills up, and at its limit gives up its oldest particles
// one by one: effects thin out instead of stopping.
import * as THREE from 'three';
import { smokeSprite } from './textures.js';
import { softUniforms, SOFT } from './atmosphere.js';
import { Rotating } from './rotating.js';

const F = 16; // floats per particle: position, age | velocity, life | size, grow, spin, angle | r g b, alpha
const VERT = `
attribute vec4 aAt, aMove, aForm, aTint; varying vec4 vTint; varying vec2 vU; varying float vZ; varying vec3 vN;
void main() {
  float t = aAt.w / aMove.w, k = 1.0 - t; vTint = aTint; vU = uv; vN = vec3( 0.0, 0.0, 1.0 );
#if KIND == 0
  // soft puffs: thin at first, turning, and never one sprite filling the lens
  vec4 mv = viewMatrix * vec4( aAt.xyz, 1.0 ); vZ = - mv.z; float c = cos( aForm.w ), s = sin( aForm.w ); mv.xy += mat2( c, s, - s, c ) * position.xy * min( aForm.x, vZ * 0.55 );
  vTint.a *= k * min( 1.0, t * 8.0 ) * smoothstep( 1.2, 5.0, vZ );
#elif KIND == 1
  // sparks and drops: streaks along their flight
  vec4 mv = viewMatrix * vec4( aAt.xyz, 1.0 ); vZ = - mv.z; vec3 v = ( viewMatrix * vec4( aMove.xyz, 0.0 ) ).xyz; float l = length( v.xy ); vec2 d = l > 0.05 ? v.xy / l : vec2( 0.0, 1.0 ); float w = max( aForm.x * 0.22 * ( 0.4 + 0.6 * k ), vZ * 0.0011 );
  mv.xy += d * position.y * ( w + min( l * 0.030, 0.9 ) ) + vec2( - d.y, d.x ) * position.x * w; vTint.a *= min( 1.0, k * 1.6 );
#else
  // debris: little shards that tumble
  float a = aForm.w, b = a * 1.7; mat3 r = mat3( cos( a ), sin( a ), 0.0, - sin( a ), cos( a ), 0.0, 0.0, 0.0, 1.0 ) * mat3( 1.0, 0.0, 0.0, 0.0, cos( b ), sin( b ), 0.0, - sin( b ), cos( b ) );
  vec4 mv = viewMatrix * vec4( aAt.xyz + r * position * aForm.x, 1.0 ); vZ = - mv.z; vN = r * normalize( position + 0.001 ); vTint.a = min( 1.0, k * 4.0 );
#endif
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = `${SOFT}
varying vec4 vTint; varying vec2 vU; varying float vZ; varying vec3 vN; uniform sampler2D uMap;
void main() {
#if KIND == 0
  float a = texture2D( uMap, vU ).a * vTint.a; if ( a < 0.01 ) discard; gl_FragColor = vec4( vTint.rgb * ( 0.82 + 0.3 * vU.y ), a * softEdge( vZ, 0.7 ) );
#elif KIND == 1
  if ( softEdge( vZ, 0.05 ) <= 0.0 ) discard; vec2 q = vU * 2.0 - 1.0; float a = max( 0.0, 1.0 - q.x * q.x ) * max( 0.0, 1.0 - q.y * q.y ); gl_FragColor = vec4( vTint.rgb * ( 0.7 + 1.5 * a ), a * vTint.a );
#else
  if ( softEdge( vZ, 0.05 ) <= 0.0 ) discard; gl_FragColor = vec4( vTint.rgb * ( 0.45 + 0.55 * max( vN.y, 0.0 ) ), vTint.a );
#endif
}`;
const KINDS = { puff: 0, streak: 1, shard: 2 };
let quad = null, shard = null;
const shape = (kind) => (kind === 'shard' ? shard ??= new THREE.TetrahedronGeometry(1) : quad ??= new THREE.PlaneGeometry(1, 1)); // shared by every pool

export const pools = []; // for the performance readout

export class ParticlePool {
  // limit: most particles at once; bounce: 0 = falls through, else share of speed kept
  constructor(scene, { kind = 'puff', start = 64, limit = 512, gravity = 0.6, drag = 1.6, additive = false, bounce = 0, order = 5, name = kind } = {}) {
    Object.assign(this, { gravity, drag, bounce, limit, name }); this.n = 0; this.oldest = 0; this.dropped = 0; this.grown = 0; this.peak = 0;
    this.shape = shape(kind);
    this.mat = new THREE.ShaderMaterial({ name: `pool-${name}`, defines: { KIND: KINDS[kind] }, uniforms: { ...softUniforms, uMap: { value: kind === 'puff' ? smokeSprite() : null } }, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.points = new THREE.Mesh(this.shape, this.mat); this.alloc(Math.min(start, limit)); this.points.frustumCulled = false; this.points.renderOrder = order; this.points.visible = false; scene.add(this.points); pools.push(this);
  }

  alloc(cap) {
    const old = this.data, base = this.shape, g = new THREE.InstancedBufferGeometry(); if (old) { this.turns.dispose(); this.grown++; }
    g.setIndex(base.index); g.setAttribute('position', base.attributes.position); g.setAttribute('uv', base.attributes.uv);
    this.cap = cap; this.data = new Float32Array(cap * F); if (old) this.data.set(old);
    const buffer = new THREE.InstancedInterleavedBuffer(this.data, F, 1);
    ['aAt', 'aMove', 'aForm', 'aTint'].forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(buffer, 4, i * 4)));
    this.points.geometry = g; this.turns = new Rotating(this.points, ['aAt', 'aMove', 'aForm', 'aTint']); this.points.geometry.instanceCount = this.n;
  }

  emit(x, y, z, vx, vy, vz, size, life, alpha, r, g, b, grow = 2, spin = (Math.random() - 0.5) * 1.6) {
    let i = this.n;
    if (i === this.cap) { if (this.cap < this.limit) this.alloc(Math.min(this.limit, this.cap * 2)); else { i = this.oldest = (this.oldest + 1) % this.cap; this.dropped++; } }
    if (i === this.n) { this.n++; if (this.n > this.peak) this.peak = this.n; }
    const d = this.data, o = i * F; d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = 0; d[o + 4] = vx; d[o + 5] = vy; d[o + 6] = vz; d[o + 7] = life; d[o + 8] = size; d[o + 9] = grow; d[o + 10] = spin; d[o + 11] = Math.random() * 6.283; d[o + 12] = r; d[o + 13] = g; d[o + 14] = b; d[o + 15] = alpha;
  }

  update(dt, floor = -1e9) {
    const d = this.data, k = Math.exp(-this.drag * dt), G = this.gravity * dt;
    for (let i = 0; i < this.n; i++) {
      const o = i * F; d[o + 3] += dt;
      if (d[o + 3] >= d[o + 7]) { const l = --this.n * F; if (l !== o) d.copyWithin(o, l, l + F); i--; continue; } // the slot goes back to the pool
      d[o + 4] *= k; d[o + 5] = d[o + 5] * k + G; d[o + 6] *= k; d[o] += d[o + 4] * dt; d[o + 1] += d[o + 5] * dt; d[o + 2] += d[o + 6] * dt; d[o + 8] += d[o + 9] * dt; d[o + 11] += d[o + 10] * dt;
      if (this.bounce && d[o + 1] < floor) { d[o + 1] = floor; if (d[o + 5] < 0) { d[o + 5] *= -this.bounce; d[o + 4] *= 0.6; d[o + 6] *= 0.6; d[o + 10] *= 0.6; } }
    }
    this.points.visible = this.n > 0; if (this.n) { this.turns.send(this.n); this.points.geometry.instanceCount = this.n; }
  }

  dispose() { this.turns.dispose(); this.mat.dispose(); this.points.removeFromParent(); pools.splice(pools.indexOf(this), 1); }
}
