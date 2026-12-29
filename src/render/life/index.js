// The life in the streets of Free Roam: traffic, people and traffic lights. The behaviour is
// in src/core/roam/life; this puts it on the screen and keeps it within its budget:
//
//   - fixed numbers of cars and people per quality level (QUALITY.life in env.js), scaled by
//     two settings, each with an off switch
//   - what is out of view, or hidden behind buildings, is not drawn and thinks less often
//   - when frames run long, the frame-rate guard halves both (reduce)
import * as THREE from 'three';
import { modelLoader, assetBase } from '../loader.js';
import { lampLit } from '../surface/lampMap.js';
import { indoorLit, indoorOn } from '../structures/indoor.js';
import { Network } from '../../core/roam/life/network.js';
import { Traffic } from '../../core/roam/life/traffic.js';
import { Walkers } from '../../core/roam/life/walkers.js';
import { STRIDE } from '../../core/roam/city.js';
import { Loose } from '../../core/roam/loose.js';
import { LooseView } from './loose.js';
import { TrafficView, PAINTS } from './cars.js';
import { CrowdView, CHOICES } from './crowd.js';
import { LiveBatch } from './batch.js';

export const AMOUNT = { off: 0, few: 0.5, normal: 1, many: 1.6 };
const amount = (v) => AMOUNT[v] ?? 1;

// the models; null when opened from disk
export async function loadLife(settings) {
  if (location.protocol === 'file:') return null; const base = `${assetBase()}life/`, get = (on, f) => (on ? modelLoader().loadAsync(base + f).catch((e) => { console.warn(`${f} not loaded:`, e?.message || e); return null; }) : null);
  const [cars, people] = await Promise.all([get(amount(settings.traffic) > 0, 'cars.glb'), get(amount(settings.people) > 0, 'people.glb')]); return { cars, people };
}

export class CityLife {
  constructor({ scene, city, models, q, settings, night, wet, shadows, scenery, noSun }) {
    this.city = city; this.q = q; this.night = night; this.scenery = scenery; this.shadows = shadows?.castShadow ? shadows : null; this.k = 1; this.net = new Network(city); this.time = 0;
    const cars = models?.cars ? Math.round(q.cars * amount(settings.traffic)) : 0, people = models?.people ? Math.round(q.people * amount(settings.people)) : 0; this.want = [cars, people];
    this.traffic = new Traffic(this.net, { count: cars, reach: q.reach, colours: PAINTS.length }); this.walkers = new Walkers(this.net, this.traffic, { count: people, reach: q.walk, dress: CHOICES });
    this.group = new THREE.Group(); this.group.name = 'life'; this.group.matrixAutoUpdate = false; scene.add(this.group); const o = { night, wet, shadows };
    this.cars = cars ? new TrafficView(models.cars, q, o) : null; this.crowd = people ? new CrowdView(models.people, q, o) : null; this.casters = [];
    for (const v of [this.cars, this.crowd]) if (v) { this.group.add(v.group); if (v.caster) this.casters.push(v.caster.mesh); }
    for (const m of [this.cars?.mat, this.crowd?.mat, ...(this.crowd?.actors.map((a) => a.mesh.material) || [])]) if (m) { if (night) lampLit(m); if (indoorOn()) indoorLit(m, { noSun }); }
    this.loose = new Loose(city); this.traffic.loose = this.loose; city.movers = this.traffic.cars; city.knocked = () => this.loose.cars; this.alpha = 1; this.debris = new LooseView(this.loose, scenery, this.shadows); this.group.add(this.debris.group);
    this.lights(); this.ground(); if (night && this.cars) this.beams();
    this.frustum = new THREE.Frustum(); this.pv = new THREE.Matrix4(); this.sphere = new THREE.Sphere(); this.view = { x: 0, z: 0, zoom: 1, far: q.reach * 1.1, farPeople: q.walk * 1.1, around: q.around, sees: (x, z, r, top) => this.sees(x, z, r, top) }; this.seen = (x, z, r) => this.sees(x, z, r, city.height(x, z) + 2.6);
    this.stats = { cars: 0, people: 0, carsDrawn: 0, peopleDrawn: 0, full: 0, ms: 0 };
  }
  get movers() { return this.cars?.movers || []; }

  sees(x, z, r, top) { const S = this.sphere; S.center.set(x, top - 1.3, z); S.radius = r + 1; if (!this.frustum.intersectsSphere(S)) return false; const H = this.scenery?.horizon; return !(H && H.hides(x, z, r + 1.5, top)); }
  look(camera) { camera.updateMatrixWorld(); this.pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse.copy(camera.matrixWorld).invert()); this.frustum.setFromProjectionMatrix(this.pv); const V = this.view; V.x = camera.position.x; V.z = camera.position.z; V.zoom = Math.tan(camera.fov * Math.PI / 360) / 0.6; }

  // what a crash left without a place is taken away
  mend() { const lost = (o) => !Number.isFinite(o.x + o.z + (o.yaw ?? 0)); for (const c of this.traffic.cars) if (c.on && lost(c)) this.traffic.drop(c); this.loose.bodies = this.loose.bodies.filter((b) => !lost(b)); for (const p of this.walkers.people) if (p.on && lost(p)) this.walkers.leave(p); }

  // everybody in place before the first picture
  prime(camera, player) { this.look(camera); this.traffic.player = player; const none = () => false; this.traffic.populate(player.x, player.z, none, true); this.walkers.populate(player.x, player.z, none, true); for (let k = 0; k < 90; k++) this.think(1 / 30, player); this.draw(0); }
  think(dt, player) {
    const T = this.traffic, W = this.walkers; T.player = player; T.populate(player.x, player.z, this.seen, false); W.populate(player.x, player.z, this.seen, false); T.update(dt, player, this.seen); W.update(dt, player, this.seen, T.scare); T.scare.length = 0;
  }
  update(dt, camera, player) {
    const t0 = performance.now(); this.look(camera); if (dt > 0) this.think(dt, player); this.draw(dt); const s = this.stats; s.ms += (performance.now() - t0 - s.ms) * 0.08; s.cars = this.traffic.driving; s.people = this.walkers.walking; s.carsDrawn = this.cars?.drawn || 0; s.peopleDrawn = this.crowd?.drawn || 0; s.full = this.crowd ? this.crowd.near.length : 0;
  }
  draw(dt) { this.traffic.alpha = this.loose.alpha = this.alpha; this.cars?.update(this.traffic, this.view, dt); this.crowd?.update(this.walkers, this.view); this.debris.update(this.view, (x, z) => this.city.slope(x, z)); this.showLights(); this.showGround(); if (this.beam) this.showBeams(); }

  // the frame-rate guard: 1 all, less: a share of the cars and people, and shorter ranges
  reduce(k) { this.k = k; this.traffic.count = Math.round(this.want[0] * k); this.walkers.count = Math.round(this.want[1] * k); if (this.cars) this.cars.k = Math.sqrt(k); if (this.crowd) this.crowd.k = Math.sqrt(k); }

  // ------------------------------------------------------------ traffic lights
  // The posts belong to the scenery (their lamps are dark there); the one lamp that is lit
  // on each of their four faces is drawn here.
  lights() {
    const city = this.city, p = city.index.get('trafficLight'), list = this.posts = []; if (p === undefined) return; const nodes = this.net.nodes.filter((n) => n.type === 'light');
    for (const c of city.chunks.values()) for (let a = c.items, k = 0; k < a.length; k += STRIDE) if (a[k] === p) { const x = a[k + 1], z = a[k + 3]; let n = null, best = 400; for (const q of nodes) { const d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < best) { best = d; n = q; } } if (n) list.push({ x, y: a[k + 2], z, c: Math.cos(a[k + 4]), s: Math.sin(a[k + 4]), n, axis: Math.abs(Math.sin(a[k + 4])) > 0.5 ? 0 : 1, chunk: c, k: k / STRIDE, solid: -1, off: false }); }
    for (const [i, t] of city.things || []) for (const q of t.chunk.items[t.k * STRIDE] === p ? list : []) if (q.chunk === t.chunk && q.k === t.k) q.solid = i; // a post that has been felled is dark
    const P = [], N = [], I = []; for (const [z, y] of [[3, 4.45], [0.24, 2.4]]) for (const s of [1, -1]) { const o = P.length / 3, h = 0.125; for (const [u, v] of [[1, -1], [-1, -1], [-1, 1], [1, 1]]) { P.push(s * 0.182, y + 0.12 + v * h, z + s * u * h); N.push(s, 0, 0); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); this.lamp = new LiveBatch(g, new THREE.MeshBasicMaterial({ name: 'signal-lamps' }), 160, { instanceMatrix: 16, instanceColor: 3 }, 'signal-lamps'); this.group.add(this.lamp.mesh);
  }
  showLights() {
    const B = this.lamp; if (!B) return; B.begin(); const V = this.view, k = this.night ? 1.5 : 1.9;
    for (const q of this.posts) { if (q.off || (q.off = this.city.solids.a[q.solid * 8 + 6] < -90)) continue; const dx = q.x - V.x, dz = q.z - V.z; if (dx * dx + dz * dz > 48400 || !this.sees(q.x, q.z, 3.4, q.y + 5.6)) continue; const l = this.net.light(q.n, q.axis, this.traffic.time), o = B.next(); if (o < 0) break; const a = B.data; a.fill(0, o, o + 16); a[o] = q.c; a[o + 2] = -q.s; a[o + 5] = 1; a[o + 8] = q.s; a[o + 10] = q.c; a[o + 12] = q.x; a[o + 13] = q.y + [0.08, 0.4, 0.72][l]; a[o + 14] = q.z; a[o + 15] = 1; const c = [[0.01, 0.85, 0.30], [1, 0.42, 0.02], [1, 0.04, 0.02]][l]; a[o + 16] = c[0] * k; a[o + 17] = c[1] * k; a[o + 18] = c[2] * k; }
    B.end();
  }

  // ------------------------------------------------------------ dark patches underneath
  ground() {
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), m = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, name: 'life-contact' });
    m.onBeforeCompile = (sh) => { sh.vertexShader = `varying vec2 vAt; varying float vK; attribute float aDark;\n${sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position.xz * 2.0; vK = aDark;')}`; sh.fragmentShader = `varying vec2 vAt; varying float vK;\n${sh.fragmentShader.replace('#include <map_fragment>', 'vec2 q = max( abs( vAt ) - 0.3, 0.0 ) / 0.7; float k = max( 1.0 - dot( q, q ), 0.0 ); diffuseColor.a = vK * k * k * k;')}`; };
    this.patch = new LiveBatch(g, m, 96, { instanceMatrix: 16, aDark: 1 }, 'life-contact'); this.patch.mesh.renderOrder = 1; this.group.add(this.patch.mesh);
  }
  showGround() {
    const B = this.patch, V = this.view, a = B.data; B.begin(); const put = (M, w, d, dark) => { const o = B.next(); if (o < 0) return; for (let k = 0; k < 3; k++) { a[o + k] = M[k] * w; a[o + 4 + k] = M[4 + k]; a[o + 8 + k] = M[8 + k] * d; a[o + 12 + k] = M[12 + k]; } a[o + 3] = a[o + 7] = a[o + 11] = 0; a[o + 15] = 1; a[o + 13] += 0.02; a[o + 16] = dark; };
    if (this.cars) for (const c of this.traffic.cars) if (c.on && this.cars.level[c.id] < 2 && c.seen) put(this.cars.now[c.id], c.M.width * 1.45, c.M.length * 1.2, 0.72);
    if (this.crowd) { const M = this.flat ??= new Float32Array(16); for (const p of this.walkers.people) if (p.on && p.seen && p.away < 34) { M.fill(0); M[0] = M[5] = M[10] = M[15] = 1; M[12] = p.x; M[13] = p.y; M[14] = p.z; put(M, 0.72, 0.72, 0.34 * (1 - Math.max(0, p.away - 24) / 10)); } } void V;
    B.end();
  }

  // ------------------------------------------------------------ headlamps on the road at night
  beams() {
    const g = new THREE.PlaneGeometry(1, 1, 1, 3).rotateX(-Math.PI / 2).translate(0, 0, 0.5), m = new THREE.MeshBasicMaterial({ color: 0xfff0d6, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5, name: 'traffic-beams' });
    m.onBeforeCompile = (sh) => { sh.vertexShader = `varying vec2 vAt;\n${sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = vec2( position.x * 2.0, position.z );')}`; sh.fragmentShader = `varying vec2 vAt;\n${sh.fragmentShader.replace('#include <map_fragment>', 'float w = 0.34 + 0.66 * vAt.y, x = vAt.x / w, two = exp( - pow( ( abs( x ) - 0.32 ) * 2.6, 2.0 ) ); diffuseColor.a = 0.20 * two * smoothstep( 0.0, 0.14, vAt.y ) * pow( 1.0 - vAt.y, 1.4 ) * smoothstep( 1.0, 0.7, abs( vAt.x ) );')}`; };
    this.beam = new LiveBatch(g, m, 14, { instanceMatrix: 16 }, 'traffic-beams'); this.beam.mesh.renderOrder = 2; this.group.add(this.beam.mesh);
  }
  showBeams() { const B = this.beam, a = B.data; B.begin(); for (const c of this.cars.near) { if (c.far > 60) break; const o = B.next(); if (o < 0) break; const M = this.cars.now[c.id], f = c.M.length / 2 - 0.1; for (let k = 0; k < 3; k++) { a[o + k] = M[k] * 5.5; a[o + 4 + k] = M[4 + k]; a[o + 8 + k] = M[8 + k] * 13; a[o + 12 + k] = M[12 + k] + M[8 + k] * f; } a[o + 3] = a[o + 7] = a[o + 11] = 0; a[o + 13] += 0.03; a[o + 15] = 1; } B.end(); }

  // Everything drawn once behind the loading screen (see RoamScenery.warm). Returns the way back.
  warm() { this.cars?.warm(); this.crowd?.warm(); this.lamp?.warm(); this.patch.warm(); this.beam?.warm(); return () => { this.cars?.hide(); this.crowd?.hide(); this.draw(0); }; }
  dispose() { this.debris.dispose(); this.cars?.dispose(); this.crowd?.dispose(); this.lamp?.dispose(); this.patch.dispose(); this.beam?.dispose(); this.group.removeFromParent(); }
}
