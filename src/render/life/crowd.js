// Draws the people of Free Roam. The nearest few are whole characters: a skeleton each,
// three.js' animation mixer blending walk, run and idle, a head that turns to the player's
// car. All others are instances whose movement comes from a texture: every frame of every
// clip is kept as the matrices of the bones, and the vertex shader looks its two up.
// Both read the same clips at the same place, so nobody jumps when they change over.
// Characters and clips: tools/blender/people (people.js); before that tools/life/people.py.
import * as THREE from 'three';
import { pack } from '../pack.js';
import { patch, after, swap } from '../surface/patch.js';
import { LiveBatch, plainGeometry } from './batch.js';
import { peopleKit, CAST, MOVES, PHONES, moveFor } from './people.js';

const len = (x, z) => Math.sqrt(x * x + z * z); // many times quicker than Math.hypot

const FIRST = ['ana', 'bram', 'cleo', 'dov', 'enid', 'farid'], THREE_CLIPS = ['idle', 'walk', 'run'], FPS = 30;
const hex = (h) => { const c = new THREE.Color(h); return new THREE.Vector3(c.r, c.g, c.b); };
// what people may look like: eight of each. Skin, hair, upper and lower clothes
const DRESS = [
  [0xf0c8a8, 0xe3b08a, 0xd09a70, 0xb87f55, 0x9a6540, 0x7a4c2e, 0x5c3822, 0x46291a], [0x17120f, 0x241812, 0x3a2519, 0x5a3b22, 0x7d5630, 0xa98652, 0x8f8a84, 0x4a4644],
  [0xc9d3da, 0x2f3d4f, 0x9c3b34, 0x5f7358, 0xd8c9a6, 0x4a4d52, 0x7a5673, 0xe6e6e2], [0x27344a, 0x1d1f23, 0x55503f, 0x3d4148, 0x6d675a, 0x463730, 0x31404a, 0x8a8375],
].map((l) => l.map(hex));
export const CHOICES = DRESS.map((l) => l.length);

// bone matrices of one instance, blended between two frames and two clips
const SKIN = /* glsl */`
attribute vec3 aBone; attribute vec4 aAnim; uniform highp sampler2D tMoves;
mat4 crRow( int b, int r ) { vec4 x = texelFetch( tMoves, ivec2( b, r ), 0 ), y = texelFetch( tMoves, ivec2( b + 1, r ), 0 ), z = texelFetch( tMoves, ivec2( b + 2, r ), 0 ); return mat4( x.x, y.x, z.x, 0.0, x.y, y.y, z.y, 0.0, x.z, y.z, z.z, 0.0, x.w, y.w, z.w, 1.0 ); }
mat4 crAt( float row ) {
  int r = int( row ), a = int( aBone.x ) * 3, b = int( aBone.y ) * 3; float t = fract( row ), u = aBone.z; mat4 m = crRow( a, r ), n = mat4( 0.0 ); if ( u > 0.0 ) n = crRow( b, r );
  if ( t > 0.001 ) { m = m * ( 1.0 - t ) + crRow( a, r + 1 ) * t; if ( u > 0.0 ) n = n * ( 1.0 - t ) + crRow( b, r + 1 ) * t; } // far away whole frames will do: half the look-ups
  return m * ( 1.0 - u ) + n * u; }
mat4 crowdPose() { mat4 m = crAt( aAnim.x ); if ( aAnim.z < 0.999 ) m = m * aAnim.z + crAt( aAnim.y ) * ( 1.0 - aAnim.z ); return m; }`;

// what things are made of, by part: skin, hair, cloth, what is worn on it. Up close cloth has
// a weave and is never one even tone. aDress.x carries a half when the telephone is in the hand
const MADE = `varying float crPart; varying vec3 crRest;
float crHash( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
float crNoise( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( mix( crHash( i ), crHash( i + vec3( 1, 0, 0 ) ), f.x ), mix( crHash( i + vec3( 0, 1, 0 ) ), crHash( i + vec3( 1, 1, 0 ) ), f.x ), f.y ), mix( mix( crHash( i + vec3( 0, 0, 1 ) ), crHash( i + vec3( 1, 0, 1 ) ), f.x ), mix( crHash( i + vec3( 0, 1, 1 ) ), crHash( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }`;
const PUT_AWAY = (dress) => `	crPart = floor( uv.x * 8.0 ); crRest = position; if ( crPart > 4.5 && fract( ${dress}.x ) < 0.25 ) transformed = vec3( 0.0, 1.0, 0.0 );`;
function finish(sh, wet, close) {
  let f = `${MADE}\n${sh.fragmentShader}`;
  if (close) f = after(f, '#include <color_fragment>', `	if ( crPart > 1.5 && crPart < 3.5 ) { float thread = crPart < 2.5 ? 900.0 : 1300.0, fine = 1.0 - smoothstep( 0.4, 1.4, length( fwidth( crRest ) ) * thread ); diffuseColor.rgb *= 0.90 + 0.20 * crNoise( crRest * 34.0 ) + 0.14 * fine * ( sin( crRest.y * thread ) * sin( ( crRest.x + crRest.z ) * thread ) ); }
	else if ( crPart < 0.5 ) diffuseColor.rgb *= 0.95 + 0.10 * crNoise( crRest * 120.0 ); else if ( crPart < 1.5 ) diffuseColor.rgb *= 0.75 + 0.5 * crNoise( crRest * vec3( 420.0, 40.0, 420.0 ) );`);
  sh.fragmentShader = after(f, '#include <roughnessmap_fragment>', `	roughnessFactor = ( crPart < 0.5 ? 0.52 : crPart < 1.5 ? 0.58 : crPart < 3.5 ? 0.93 : crPart < 4.5 ? 0.62 : 0.15 )${wet ? ' * 0.72' : ''};`);
}

export class CrowdView {
  constructor(gltf, q, { night, wet, shadows }) {
    void night; const fresh = this.fresh = !!peopleKit.gltf, NAMES = fresh ? CAST : FIRST, CLIPS = fresh ? MOVES : THREE_CLIPS; if (fresh) gltf = peopleKit.gltf; this.q = q; this.group = new THREE.Group(); this.shadows = shadows?.castShadow ? shadows : null; const parts = {}; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse((o) => { if (o.isMesh) parts[o.name] = o; });
    const rig = this.rig = parts.ana_0.skeleton; this.clips = CLIPS.map((n) => gltf.animations.find((a) => a.name === n)); this.bake(gltf.scene, rig);
    const U = { tMoves: { value: this.moves }, uDress: { value: DRESS.flat() } }; this.uniforms = U;
    const base = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: wet ? 0.62 : 0.86, metalness: 0, envMapIntensity: 0.8 }), tint = (pick) => `{ float part = floor( uv.x * 8.0 ); vColor = vec4( part < 3.5 ? color * uDress[ int( part ) * 8 + int( ${pick}[ int( part ) ] ) ] : color, 1.0 ); }`, face = (sh, dress, close) => { if (!fresh) return; sh.vertexShader = after(`varying float crPart; varying vec3 crRest;\n${sh.vertexShader}`, '#include <begin_vertex>', PUT_AWAY(dress)); finish(sh, wet, close); };
    this.mat = patch(base(), `crowd${fresh ? 2 : ''}`, (sh) => { Object.assign(sh.uniforms, U); let v = `attribute vec4 aDress; uniform vec3 uDress[ 32 ];${SKIN}\n${sh.vertexShader}`; v = swap(v, '#include <color_vertex>', tint('aDress')); v = after(v, '#include <beginnormal_vertex>', 'mat4 crM = crowdPose(); objectNormal = mat3( crM ) * objectNormal;'); sh.vertexShader = after(v, '#include <begin_vertex>', 'transformed = ( crM * vec4( transformed, 1.0 ) ).xyz;'); face(sh, 'aDress', false); }); this.mat.name = 'crowd';
    const cap = Math.ceil(q.people * 1.6), LAYOUT = { instanceMatrix: 16, aDress: 4, aAnim: 3 }; this.geo = NAMES.map((n) => [0, 1, 2].map((l) => this.geometry(parts[`${n}_${l}`])));
    this.batches = this.geo.map((g, i) => g.map((x, l) => { const b = new LiveBatch(x, this.mat, l === 0 ? 16 : cap, LAYOUT, `crowd-${NAMES[i]}-${l}`); b.mesh.receiveShadow = true; b.mesh.renderOrder = -2; this.group.add(b.mesh); return b; }));
    if (this.shadows) { this.caster = new LiveBatch(this.geo.map((g) => g[2]).reduce((a, b) => (fresh && b.index.count < a.index.count ? b : a), this.geo[1][2]), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, shadowSide: THREE.DoubleSide }), cap, { instanceMatrix: 16, aAnim: 3 }, 'crowd-shadow'); const m = this.caster.mesh; m.castShadow = true; m.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ colorWrite: false }), 'crowd-depth', (sh) => { Object.assign(sh.uniforms, U); sh.vertexShader = after(`${SKIN}\n${sh.vertexShader}`, '#include <begin_vertex>', 'transformed = ( crowdPose() * vec4( transformed, 1.0 ) ).xyz;'); }); }
    // ---- the whole characters
    this.actors = []; for (let i = 0; i < q.full; i++) {
      const dress = { value: new THREE.Vector4() }, mat = patch(base(), `crowd-full${fresh ? 2 : ''}`, (sh) => { sh.uniforms.uDress = U.uDress; sh.uniforms.uWear = dress; sh.vertexShader = swap(`uniform vec4 uWear; uniform vec3 uDress[ 32 ];\n${sh.vertexShader}`, '#include <color_vertex>', tint('uWear')); face(sh, 'uWear', q.near > 12); }); mat.name = 'crowd-full';
      const top = rig.bones[0].clone(true), named = {}; top.traverse((o) => { named[o.name] = o; }); const sk = new THREE.Skeleton(rig.bones.map((b) => named[b.name]), rig.boneInverses), root = new THREE.Group(), mesh = new THREE.SkinnedMesh(this.full(parts.ana_0), mat); root.matrixAutoUpdate = false; root.add(top, mesh); mesh.bind(sk, new THREE.Matrix4()); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.castShadow = false; mesh.renderOrder = -2; mesh.name = 'person'; root.visible = false;
      const mixer = new THREE.AnimationMixer(root), actions = this.clips.map((c) => { const a = mixer.clipAction(c); a.play(); a.weight = 0; return a; }); this.group.add(root); this.actors.push({ root, mesh, mixer, actions, dress, head: named.head, neck: named.neck, who: null });
    }
    this.shapes = NAMES.map((n) => this.full(parts[`${n}_0`])); this.k = 1; // the new people have more triangles: the full ones begin closer, on simple levels much closer
    this.thrift = !fresh ? [1, 1, 1] : q.near > 12 ? [0.75, 0.85, 1] : [0.5, 0.75, 0.5]; this.level = new Int8Array(cap).fill(3); this.near = []; this.M = new Float32Array(16);
  }

  // every clip, frame by frame, as three rows of numbers per bone; the last frame of a clip
  // repeats its first, so the shader can always blend with the next row
  bake(scene, rig) {
    const mixer = new THREE.AnimationMixer(scene), n = rig.bones.length, frames = this.frames = this.clips.map((c) => Math.round(c.duration * FPS)), rows = frames.reduce((a, b) => a + b + 1, 0), data = new Float32Array(rows * n * 12), m = new THREE.Matrix4(); this.first = []; let r = 0;
    this.clips.forEach((c, i) => { this.first.push(r); const a = mixer.clipAction(c); a.play(); for (let f = 0; f <= frames[i]; f++, r++) { a.time = (f % frames[i]) / FPS; mixer.update(0); scene.updateMatrixWorld(true); rig.bones.forEach((b, k) => { m.multiplyMatrices(b.matrixWorld, rig.boneInverses[k]); const e = m.elements, o = (r * n + k) * 12; for (let q = 0; q < 3; q++) for (let w = 0; w < 4; w++) data[o + q * 4 + w] = e[w * 4 + q]; }); } a.stop(); }); mixer.uncacheRoot(scene);
    const t = this.moves = new THREE.DataTexture(data, n * 3, rows, THREE.RGBAFormat, THREE.FloatType); t.name = 'crowd-moves'; t.needsUpdate = true;
  }
  // the two bones that move a vertex most, and the share of the second
  geometry(mesh) {
    const g = plainGeometry(mesh), J = mesh.geometry.attributes.skinIndex, W = mesh.geometry.attributes.skinWeight, n = J.count, A = new Float32Array(n * 3); for (let i = 0; i < n; i++) { let a = 0, b = 0, wa = -1, wb = -1; for (let k = 0; k < 4; k++) { const w = W.getComponent(i, k), j = J.getComponent(i, k); if (w > wa) { b = a; wb = wa; a = j; wa = w; } else if (w > wb) { b = j; wb = w; } } A[i * 3] = a; A[i * 3 + 1] = b; A[i * 3 + 2] = wb > 0 ? wb / (wa + wb) : 0; } pack(g); g.setAttribute('aBone', new THREE.BufferAttribute(A, 3)); return g;
  }
  full(mesh) { const g = plainGeometry(mesh); pack(g); g.setAttribute('skinIndex', mesh.geometry.attributes.skinIndex); g.setAttribute('skinWeight', mesh.geometry.attributes.skinWeight); return g; }
  row(clip, phase) { return this.first[clip] + Math.min(phase, 0.99999) * this.frames[clip]; }

  update(walkers, view) {
    for (const m of this.batches) for (const b of m) b.begin(); this.caster?.begin(); const near = this.near, S = this.shadows, M = this.M, far = view.farPeople, l0 = this.q.lod[0] * this.k * this.thrift[0], l1 = this.q.lod[1] * this.k * this.thrift[1], t = performance.now(), dt = Math.min(0.1, (t - (this.time || t)) / 1000); this.time = t; near.length = 0; this.count = 0;
    for (const p of walkers.people) {
      if (!p.on) { this.level[p.id] = 3; continue; } const d = len(p.x - view.x, p.z - view.z); if (d > far) { this.level[p.id] = 3; p.casting = false; continue; } this.move(p, dt); const inside = view.sees(p.x, p.z, 0.9, p.y + 2), cast = S && this.casts(p, d, inside); p.away = d; p.casting = cast; p.show = inside || d < 14; if (!p.show && !cast) { this.level[p.id] = 3; continue; }
      if (inside && d < this.q.near * this.k * this.thrift[2] && this.actors.length) near.push(p);
    }
    // the nearest get a skeleton; one that has it keeps it until someone is clearly closer
    near.sort((a, b) => a.away - (a.actor ? 1.5 : 0) - b.away + (b.actor ? 1.5 : 0)); near.length = Math.min(near.length, this.actors.length); for (const a of this.actors) if (a.who && !near.includes(a.who)) { a.who.actor = null; a.who = null; a.root.visible = false; } for (const p of near) if (!p.actor) { const a = this.actors.find((x) => !x.who); if (a) { a.who = p; p.actor = a; a.mesh.geometry = this.shapes[this.kind(p)]; } }
    for (const p of walkers.people) {
      if (!p.on || p.away === undefined || len(p.x - view.x, p.z - view.z) > far) continue; const s = Math.sin(p.yaw), c = Math.cos(p.yaw), k = p.tall, ra = this.row(p.now, p.nowAt), rb = this.row(p.then, p.thenAt); M[0] = c * k; M[1] = 0; M[2] = -s * k; M[3] = 0; M[4] = 0; M[5] = k; M[6] = 0; M[7] = 0; M[8] = s * k; M[9] = 0; M[10] = c * k; M[11] = 0; M[12] = p.x; M[13] = p.y; M[14] = p.z; M[15] = 1; if (p.body) this.lean(p, M);
      if (p.casting) { const o = this.caster.next(); if (o >= 0) { const a = this.caster.data; a.set(M, o); a[o + 16] = Math.floor(ra); a[o + 17] = Math.floor(rb); a[o + 18] = p.share; } }
      if (!p.show) continue; this.count++; if (p.actor) { this.act(p, M); continue; }
      const e = p.away * view.zoom, was = this.level[p.id]; let l = e < l0 * (was > 0 ? 0.88 : 1) ? 0 : e < l1 * (was > 1 ? 0.88 : 1) ? 1 : 2; this.level[p.id] = l; const kind = this.kind(p); let b = this.batches[kind][l], o = b.next(); if (o < 0) { b = this.batches[kind][1]; o = b.next(); if (o < 0) continue; } const a = b.data; a.set(M, o); a[o + 16] = p.dress[0] + this.phone(p); a[o + 17] = p.dress[1]; a[o + 18] = p.dress[2]; a[o + 19] = p.dress[3]; a[o + 20] = l > 1 ? Math.floor(ra) : ra; a[o + 21] = l > 1 ? Math.floor(rb) : rb; a[o + 22] = p.share;
    }
    for (const m of this.batches) for (const b of m) b.end(); this.caster?.end();
  }
  // somebody a car has hit: turned about their middle, over the way they were thrown
  lean(p, M) {
    const b = p.body, c = Math.cos(b.tip), s = Math.sin(b.tip), ax = Math.cos(b.dir), az = -Math.sin(b.dir), k = 1 - c; // the axis lies level, across the throw
    for (let i = 0; i < 12; i += 4) { const x = M[i], y = M[i + 1], z = M[i + 2], d = (ax * x + az * z) * k; M[i] = x * c - az * y * s + ax * d; M[i + 1] = y * c + (az * x - ax * z) * s; M[i + 2] = z * c + ax * y * s + az * d; }
    M[12] = b.x - M[4] / p.tall * b.h; M[13] = b.y - M[5] / p.tall * b.h; M[14] = b.z - M[6] / p.tall * b.h;
  }
  kind(p) { return this.fresh ? p.id % 12 : p.kind; }
  phone(p) { return this.fresh && PHONES.has(p.share > 0.5 ? p.now : p.then) ? 0.5 : 0; }
  // from the simulation's three clips to the movements drawn: now, then (what it was before)
  // and the share of now. Someone who only changes the way of standing blends here
  move(p, dt) {
    if (!this.fresh) { p.now = p.clip; p.then = p.was; p.nowAt = p.phase; p.thenAt = p.wasPhase; p.share = p.mix; return; }
    const want = moveFor(p, p.clip); if (p.now === undefined || p.wasClip !== p.clip) { p.then = p.now === undefined ? moveFor(p, p.was) : p.now; p.now = want; p.wasClip = p.clip; p.own = 1; } else if (want !== p.now && p.mix >= 1 && p.own >= 1) { p.then = p.now; p.now = want; p.own = 0; }
    p.own = Math.min(1, p.own + dt * 2.5); p.nowAt = p.phase; const own = p.mix >= 1 && p.own < 1; p.thenAt = own ? p.phase : p.wasPhase; p.share = own ? p.own * p.own * (3 - 2 * p.own) : p.mix;
  }
  // whose shadow can be seen: people in the picture, and those just beside it
  casts(p, d, inside) { const S = this.shadows, x = p.x - S.focus.x, z = p.z - S.focus.z, r = Math.min(this.q.shade, S.ext[4] * 1.3); return x * x + z * z < r * r && (inside || d < 16); }
  act(p, M) {
    const a = p.actor; a.root.visible = true; a.root.matrix.fromArray(M); a.root.matrixWorldNeedsUpdate = true; a.dress.value.set(p.dress[0] + this.phone(p), p.dress[1], p.dress[2], p.dress[3]);
    a.actions.forEach((x, i) => { const w = (i === p.now ? p.share : 0) + (i === p.then && p.share < 1 ? 1 - p.share : 0); x.weight = w; x.enabled = w > 0; if (w > 0) x.time = (i === p.now ? p.nowAt : p.thenAt) * this.clips[i].duration; }); a.mixer.update(0);
    if (Math.abs(p.look) > 0.01) { a.neck.rotateY(p.look * 0.3); a.head.rotateY(p.look * 0.6); }
  }
  get drawn() { let n = 0; for (const m of this.batches) for (const b of m) n += b.n; for (const a of this.actors) if (a.who) n++; return n; }
  warm() { for (const m of this.batches) for (const b of m) b.warm(); this.caster?.warm(); for (const a of this.actors) { a.root.visible = true; a.root.matrix.makeScale(0, 0, 0); } }
  hide() { for (const m of this.batches) for (const b of m) { b.n = 0; b.end(); } this.caster?.begin(); this.caster?.end(); for (const a of this.actors) { if (a.who) a.who.actor = null; a.who = null; a.root.visible = false; } }
  dispose() { for (const m of this.batches) for (const b of m) b.dispose(); this.caster?.dispose(); this.mat.dispose(); this.moves.dispose(); for (const a of this.actors) { a.root.removeFromParent(); a.mesh.material.dispose(); a.mesh.skeleton.dispose(); } for (const g of this.shapes) g.dispose(); }
}
