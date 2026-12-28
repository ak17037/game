// Exhaust flames of all cars in one draw call, and the one light they share.
//
// A flame is a row of glowing discs along the pipe's axis that all face the camera: seen
// from the side they join into a tongue, from behind into a ball, which a flat picture
// can only do from one direction. Shape, flicker and colour are worked out in the shader;
// the processor only says where the burning pipes are.
import * as THREE from 'three';
import { softUniforms, SOFT, over } from './atmosphere.js';
import { Rotating } from './rotating.js';

const VERT = `
attribute float aDisc; attribute vec4 aAt, aAlong, aForm; varying vec2 vQ; varying float vDisc, vT, vA, vSeed, vZ;
void main() {
  // aAt: pipe, share of its life gone; aAlong: direction, length; aForm: radius, strength, seed
  float t = aAt.w, seed = aForm.z * 61.0, out1 = 1.0 - pow( 1.0 - t, 4.0 ), off = smoothstep( 0.35, 1.0, t ) * 0.55, s = mix( off, 0.25 + 0.75 * out1, aDisc );
  vec3 p = aAt.xyz + aAlong.xyz * aAlong.w * s; float wide = aForm.x * ( 0.55 + 1.5 * aDisc * ( 1.35 - aDisc ) ) * ( 0.75 + 0.5 * out1 );
  p += vec3( sin( seed + aDisc * 9.0 ), 0.6 * sin( seed * 1.7 + aDisc * 7.0 ) + t, cos( seed * 2.3 + aDisc * 8.0 ) ) * aForm.x * 0.45 * aDisc;
  vec4 mv = viewMatrix * vec4( p, 1.0 ); vZ = - mv.z; mv.xy += position.xy * 2.0 * wide; vQ = position.xy * 2.0; vDisc = aDisc; vT = t; vA = aForm.y * ( 1.0 - t ) * smoothstep( 0.25, 0.8, vZ ); vSeed = seed + aDisc * 13.0;
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = `${SOFT}
varying vec2 vQ; varying float vDisc, vT, vA, vSeed, vZ;
float hash( vec2 p ) { p = fract( p * vec2( 0.1031, 0.1137 ) + vSeed * 0.013 ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.13 ); }
float noise( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0 ) ), f.x ), f.y ); }
void main() {
  float d = length( vQ ), n = noise( vQ * 2.2 + 40.0 + vSeed ); float a = 1.0 - smoothstep( 0.12, 1.0, d + ( n - 0.45 ) * ( 0.45 + 0.75 * vDisc ) );
  a *= vA; if ( a < 0.004 ) discard; a *= softEdge( vZ - 0.12, 0.1 );
  // yellow-white where it is hottest, orange, red at the tips; blue at the pipe
  float heat = a * ( 1.0 - 0.75 * vDisc ) * ( 1.0 - 0.6 * vT ); vec3 c = mix( vec3( 1.0, 0.16, 0.025 ), vec3( 1.0, 0.50, 0.13 ), smoothstep( 0.05, 0.45, heat ) ); c = mix( c, vec3( 1.0, 0.86, 0.55 ), smoothstep( 0.4, 0.95, heat ) );
  c = mix( c, vec3( 0.22, 0.42, 1.0 ), ( 1.0 - smoothstep( 0.0, 0.16, vDisc ) ) * smoothstep( 0.25, 0.7, d ) * 0.8 );
  gl_FragColor = vec4( c * a * GAIN, 1.0 );
}`;

export class ExhaustFlames {
  // level: { discs, range (m), flash: the light, high and ultra }; max: burning pipes at once
  constructor(scene, level, max = 24) {
    this.level = level; this.max = max; this.n = 0;
    const g = new THREE.InstancedBufferGeometry(), k = level.discs, pos = new Float32Array(k * 12), disc = new Float32Array(k * 4), idx = [];
    for (let i = 0; i < k; i++) { pos.set([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], i * 12); disc.fill(i / (k - 1), i * 4, i * 4 + 4); idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aDisc', new THREE.BufferAttribute(disc, 1)); g.setIndex(idx);
    this.data = new Float32Array(max * 12); const b = new THREE.InstancedInterleavedBuffer(this.data, 12, 1); ['aAt', 'aAlong', 'aForm'].forEach((name, i) => g.setAttribute(name, new THREE.InterleavedBufferAttribute(b, 4, i * 4)));
    this.mat = new THREE.ShaderMaterial({ name: 'flames', defines: { GAIN: (26 / k).toFixed(3) }, uniforms: { ...softUniforms }, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, ...over(true) });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.name = 'flames'; this.mesh.userData.near = true; this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; this.mesh.visible = false; scene.add(this.mesh);
    this.turns = new Rotating(this.mesh, ['aAt', 'aAlong', 'aForm']); for (const t of this.turns.turns) t.g.instanceCount = 0;
    this.light = null; this.best = 0;
  }

  // One light for all flames: the pop that looks brightest from here gets it. It always
  // exists, dark between pops, because a light that comes and goes rebuilds every shader.
  static light() { const l = new THREE.PointLight(0xff8a3c, 0, 11, 1.8); l.name = 'flash'; return l; }

  begin() { this.n = 0; this.best = 0; }

  // pipes: Object3Ds at the mouths of a car's exhaust, their -z pointing out; fire: backfire.js
  add(pipes, fire, speed, camera) {
    let x = 0, y = 0, z = 0; const k = pipes.length;
    for (const p of pipes) { p.updateWorldMatrix(true, false); this.pipe(p, fire, speed); const e = p.matrixWorld.elements; x += (e[12] - e[8] * 0.45) / k; y += (e[13] + 0.12) / k; z += (e[14] - e[10] * 0.45) / k; }
    if (!this.light) return; const c = camera.position, near = fire.glow / (9 + (c.x - x) ** 2 + (c.y - y) ** 2 + (c.z - z) ** 2);
    if (near > this.best) { this.best = near; this.glow = fire.glow; this.light.position.set(x, y, z); }
  }
  pipe(pipe, fire, speed) {
    if (this.n >= this.max) return; const e = pipe.matrixWorld.elements, d = this.data, o = this.n++ * 12, t = fire.age / fire.life;
    d[o] = e[12]; d[o + 1] = e[13]; d[o + 2] = e[14]; d[o + 3] = t; d[o + 4] = -e[8]; d[o + 5] = -e[9]; d[o + 6] = -e[10];
    d[o + 7] = (0.28 + 0.5 * fire.power) * (1 + Math.min(0.5, speed / 120)); d[o + 8] = 0.075 + 0.06 * fire.power; d[o + 9] = fire.power; d[o + 10] = (fire.seed + this.n * 0.37) % 1; d[o + 11] = 0;
  }

  end() {
    if (this.light) this.light.intensity = this.best > 0 ? 11 * this.glow : 0;
    this.mesh.visible = this.n > 0; if (!this.n) return; this.turns.send(this.n); this.mesh.geometry.instanceCount = this.n;
  }

  dispose() { this.turns.dispose(); this.mat.dispose(); this.mesh.removeFromParent(); this.light?.removeFromParent(); }
}
