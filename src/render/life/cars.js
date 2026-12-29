// Draws the traffic of Free Roam: one draw call per model and level of detail, whatever
// the number of cars. Up close a car has everything: turning and steering wheels, lamps
// that brake and blink, mirrors, seams. Models: tools/life/cars.py.
import * as THREE from 'three';
import { pack } from '../pack.js';
import { patch, after, swap } from '../surface/patch.js';
import { MODELS } from '../../core/roam/life/traffic.js';
import { LiveBatch, plainGeometry } from './batch.js';
import { carKit, partOf, CABIN, surface } from '../trafficSkin.js';

const len = (x, z) => Math.sqrt(x * x + z * z); // many times quicker than Math.hypot

// original, muted street colours (linear rgb), the common ones several times over
const hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
export const PAINTS = [0xe9ebec, 0xe9ebec, 0xb4babf, 0x9aa1a7, 0x565b61, 0x2a2d31, 0x15171a, 0x15171a, 0x7d1b1a, 0x1d3a63, 0x35628f, 0x2b4d40, 0xbfa985, 0xb5561f, 0x7f8f96, 0xd8d3c4].map(hex);
const LAYOUT = { instanceMatrix: 16, instanceColor: 3, aCar: 2, aLamp: 4 }; // aCar: turn of the wheels, steering; aLamp: brake, left, right, headlamps

function material(wet) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0, envMapIntensity: 0.9 }); m.name = 'traffic';
  return patch(m, 'traffic', (sh) => {
    let v = `attribute vec4 aHub; attribute vec2 aCar; attribute vec4 aLamp; varying float vPart; varying float vGlow;
vec3 trWheel( vec3 p ) { float s = sin( aCar.x ), c = cos( aCar.x ); p.yz = vec2( p.y * c - p.z * s, p.y * s + p.z * c ); s = sin( aCar.y * aHub.w ); c = cos( aCar.y * aHub.w ); p.xz = vec2( p.x * c + p.z * s, - p.x * s + p.z * c ); return p; }\n${sh.vertexShader}`;
    v = swap(v, '#include <color_vertex>', `vPart = floor( uv.x * 16.0 ); vColor = vec4( vPart == 1.0 ? color * instanceColor : color, 1.0 );
	vGlow = vPart == 3.0 ? aLamp.w * 9.0 : vPart == 4.0 ? aLamp.w * 0.8 + aLamp.x * 3.2 : vPart == 5.0 ? aLamp.y * 3.0 : vPart == 6.0 ? aLamp.z * 3.0 : 0.0;`);
    v = after(v, '#include <beginnormal_vertex>', 'if ( aHub.y > 0.0 ) objectNormal = trWheel( objectNormal );');
    sh.vertexShader = after(v, '#include <begin_vertex>', 'if ( aHub.y > 0.0 ) transformed = trWheel( transformed - aHub.xyz ) + aHub.xyz;');
    let f = `varying float vPart; varying float vGlow;\n${sh.fragmentShader}`;
    f = after(f, '#include <roughnessmap_fragment>', `	roughnessFactor = vPart < 0.5 ? ${wet ? '0.5' : '0.75'} : vPart < 1.5 ? 0.26 : vPart < 2.5 ? 0.06 : vPart < 6.5 ? 0.16 : vPart < 7.5 ? 0.34 : 0.92;`);
    f = after(f, '#include <metalnessmap_fragment>', '	metalnessFactor = vPart > 6.5 && vPart < 7.5 ? 0.75 : vPart > 0.5 && vPart < 1.5 ? 0.18 : 0.0;');
    sh.fragmentShader = after(f, '#include <emissivemap_fragment>', '	totalEmissiveRadiance += ( diffuseColor.rgb + vec3( 0.02 ) ) * vGlow;');
  });
}

// the cars of cars_v2.glb: the same, with a cabin behind the glass
function newMaterial(wet, night) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 0.95 }); m.name = 'traffic';
  return patch(m, `traffic2-${night ? 1 : 0}`, (sh) => {
    let v = `attribute vec4 aHub; attribute vec2 aCar; attribute vec4 aLamp; varying float tfPart, tfOwn, vGlow; varying vec3 tfP, tfD, tfCode; varying float tfTurn;
vec3 trWheel( vec3 p ) { float s = sin( aCar.x ), c = cos( aCar.x ); p.yz = vec2( p.y * c - p.z * s, p.y * s + p.z * c ); s = sin( aCar.y * aHub.w ); c = cos( aCar.y * aHub.w ); p.xz = vec2( p.x * c + p.z * s, - p.x * s + p.z * c ); return p; }\n${sh.vertexShader}`;
    v = swap(v, '#include <color_vertex>', `tfPart = floor( uv.x * 16.0 ); vColor = vec4( tfPart == 1.0 ? color * instanceColor : color, 1.0 );
	vGlow = tfPart == 3.0 ? aLamp.w * 9.0 : tfPart == 4.0 ? aLamp.w * 0.8 + aLamp.x * 3.2 : tfPart == 5.0 ? aLamp.y * 3.0 : tfPart == 6.0 ? aLamp.z * 3.0 : 0.0;`);
    v = after(v, '#include <beginnormal_vertex>', 'if ( aHub.y > 0.0 ) objectNormal = trWheel( objectNormal );');
    sh.vertexShader = after(v, '#include <begin_vertex>', `if ( aHub.y > 0.0 ) transformed = trWheel( transformed - aHub.xyz ) + aHub.xyz;
	tfTurn = clamp( aCar.y * 2.2, - 1.0, 1.0 ); tfP = position; tfCode = aHub.xzw; tfOwn = fract( instanceColor.r * 7.31 + instanceColor.b * 13.7 ); { vec3 c = cameraPosition - instanceMatrix[ 3 ].xyz; tfD = tfP - vec3( dot( c, instanceMatrix[ 0 ].xyz ), dot( c, instanceMatrix[ 1 ].xyz ), dot( c, instanceMatrix[ 2 ].xyz ) ); }`);
    sh.fragmentShader = after(surface(`varying float tfPart, tfOwn, vGlow; varying vec3 tfP, tfD, tfCode; varying float tfTurn;\n${CABIN}\n${sh.fragmentShader}`, { wet, night, crew: 'vec2( 1.0, tfTurn )' }), '#include <emissivemap_fragment>', '	totalEmissiveRadiance += ( diffuseColor.rgb + vec3( 0.02 ) ) * vGlow;');
  });
}

export class TrafficView {
  // gltf: assets/life/cars.glb; q: the quality level's `life`
  constructor(gltf, q, { night, wet, shadows }) {
    this.q = q; this.night = night; this.group = new THREE.Group(); const kit = carKit.meshes; this.mat = kit ? newMaterial(wet, night) : material(wet); this.twins = !!kit; this.shadows = shadows?.castShadow ? shadows : null; const parts = {}; if (kit) Object.assign(parts, kit); else gltf.scene.traverse((o) => { if (o.isMesh) parts[o.name] = o; });
    const cap = Math.ceil(q.cars * 1.6);
    // two designs for each size, one after the other
    this.batches = (kit ? ['_a', '_b'] : ['']).flatMap((design) => MODELS.map((M) => [0, 1, 2].map((l) => {
      const g = plainGeometry(parts[`${M.id}${design}_${l}`]), n = g.attributes.position.count, U = g.attributes.uv, H = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) { const k = Math.floor((1 - U.getY(i)) * 8); /* glTF counts v from the top */ if (k) H.set([(k & 1 ? 1 : -1) * (M.width / 2 - 0.145), M.wheel, (k < 3 ? 1 : -1) * M.base / 2, k < 3 ? 1 : 0], i * 4); else if (kit && partOf(U, i) === 2) { const c = g.attributes.color; H.set([c.getX(i), 0, c.getY(i), c.getZ(i)], i * 4); } } // glass: where the seats are
      const smooth = g.attributes.normal; pack(g); if (!l) g.setAttribute('normal', smooth); /* bytes show as bands on a polished flank */ g.setAttribute('aHub', new THREE.BufferAttribute(H, 4)); const b = new LiveBatch(g, this.mat, l === 0 ? Math.min(cap, 24) : cap, LAYOUT, `traffic-${M.id}${design}-${l}`); b.mesh.receiveShadow = true; b.mesh.renderOrder = -2; this.group.add(b.mesh); return b;
    })));
    // one simple shape throws the shadows of all of them, stretched to each car's size
    if (this.shadows) { const g = plainGeometry(kit ? parts.crossover_a_2 : parts.crossover_2); g.deleteAttribute('uv'); g.deleteAttribute('color'); pack(g); g.computeBoundingBox(); const s = g.boundingBox.getSize(new THREE.Vector3()); this.shape = [1 / s.x, 1 / g.boundingBox.max.y, 1 / s.z]; this.caster = new LiveBatch(g, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, shadowSide: THREE.DoubleSide /* it has no floor */ }), cap, { instanceMatrix: 16 }, 'traffic-shadow'); this.caster.mesh.castShadow = true; this.caster.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ colorWrite: false }); }
    this.lod = [q.carLod[0], q.carLod[1]]; this.k = 1; this.count = 0; this.level = new Int8Array(cap); this.now = Array.from({ length: cap }, () => new Float32Array(16)); this.was = Array.from({ length: cap }, () => new Float32Array(16)); this.t = 0; this.slope = [0, 0];
    // boxes for the temporal pass (post/temporal.js): the nearest moving cars bring their own motion
    this.movers = Array.from({ length: q.movers }, () => ({ root: { visible: false, matrixWorld: new THREE.Matrix4() }, last: new THREE.Matrix4(), half: new THREE.Vector3(1, 0.8, 2.4), mid: new THREE.Vector3(0, 0.8, 0) })); this.near = [];
  }

  // where a car stands on the slope, leaning as it brakes and turns
  place(c, city, out, alpha) {
    // a sliding car moves with the physics, so like the player's it is shown between two steps
    const sway = c.state === 'hit' && c.p0 ? alpha - 1 : 0, X = c.x + (sway && (c.x - c.p0[0]) * sway), Z = c.z + (sway && (c.z - c.p0[1]) * sway), yaw = c.yaw + (sway && (c.yaw - c.p0[2]) * sway), g = city.slope(X, Z), s = Math.sin(yaw), q = Math.cos(yaw); let fy = g[0] * s + g[1] * q - c.pitch, ly = g[0] * q - g[1] * s + c.roll; const fl = 1 / len(1, fy), ll = 1 / len(1, ly), fx = s * fl, fz = q * fl, lx = q * ll, lz = -s * ll; fy *= fl; ly *= ll;
    out[0] = lx; out[1] = ly; out[2] = lz; out[3] = 0; out[4] = fy * lz - fz * ly; out[5] = fz * lx - fx * lz; out[6] = fx * ly - fy * lx; out[7] = 0; out[8] = fx; out[9] = fy; out[10] = fz; out[11] = 0; out[12] = X; out[13] = c.y; out[14] = Z; out[15] = 1;
  }

  // view: { x, z, zoom, sees(x, z, r, top) } of the camera
  update(traffic, view, dt) {
    this.t += dt; const wink = this.t % 0.72 < 0.38 ? 1 : 0, far = view.far, S = this.shadows, lamps = this.night ? 1 : 0; for (const m of this.batches) for (const b of m) b.begin(); this.caster?.begin(); this.near.length = 0; this.count = 0;
    for (const c of traffic.cars) {
      if (!c.on) { this.level[c.id] = 3; continue; } const M = this.now[c.id], d = len(c.x - view.x, c.z - view.z); if (!c.fresh) this.was[c.id].set(M); this.place(c, traffic.city, M, traffic.alpha ?? 1); if (c.fresh) { this.was[c.id].set(M); c.fresh = false; }
      if (S && d < 80 && (d < 22 || c.seen)) { const f = S.focus, r = len(c.x - f.x, c.z - f.z); if (r < S.ext[4] * 1.4 + 4) { const o = this.caster.next(); if (o >= 0) { const a = this.caster.data, sx = this.shape[0] * c.M.width * 0.91, sy = this.shape[1] * c.M.height * 0.95, sz = this.shape[2] * c.M.length * 0.95; // well inside the car: a shape in its skin would speckle it with shadow
        for (let k = 0; k < 3; k++) { a[o + k] = M[k] * sx; a[o + 4 + k] = M[4 + k] * sy; a[o + 8 + k] = M[8 + k] * sz; a[o + 12 + k] = M[12 + k]; } a[o + 3] = a[o + 7] = a[o + 11] = 0; a[o + 15] = 1; } } }
      const inside = view.sees(c.x, c.z, 3.2, c.y + 2.4); if (d > far || (!inside && d > view.around)) { this.level[c.id] = 3; continue; }
      // a step of detail is only taken back 12 % closer in; behind the camera, for the mirrors, less will do
      const e = d * view.zoom, was = this.level[c.id]; let l = e < this.lod[0] * this.k * (was > 0 ? 0.88 : 1) ? 0 : e < this.lod[1] * this.k * (was > 1 ? 0.88 : 1) ? 1 : 2; if (!inside && l === 0) l = 1; this.level[c.id] = l;
      const own = this.batches[c.kind + (this.twins && (c.id >> 2) & 1 ? MODELS.length : 0)]; let b = own[l], o = b.next(); if (o < 0) { b = own[1]; o = b.next(); if (o < 0) continue; }
      const a = b.data, p = PAINTS[c.paint % PAINTS.length], left = c.hazard || c.blink > 0 ? wink : 0, right = c.hazard || c.blink < 0 ? wink : 0; a.set(M, o); a[o + 16] = p[0]; a[o + 17] = p[1]; a[o + 18] = p[2]; a[o + 19] = c.spin; a[o + 20] = c.steer; a[o + 21] = c.brake; a[o + 22] = left; a[o + 23] = right; a[o + 24] = lamps; this.count++;
      if (inside && d < 75) { c.far = d; this.near.push(c); }
    }
    for (const m of this.batches) for (const b of m) b.end(); this.caster?.end();
    this.near.sort((a, b) => a.far - b.far); this.movers.forEach((m, i) => { const c = this.near[i]; m.root.visible = !!c; if (!c) return; m.root.matrixWorld.fromArray(this.now[c.id]); m.last.fromArray(this.was[c.id]); m.half.set(c.M.width / 2 + 0.12, c.M.height / 2 + 0.02, c.M.length / 2 + 0.12); m.mid.set(0, c.M.height / 2 + 0.05, 0); });
  }
  get drawn() { let n = 0; for (const m of this.batches) for (const b of m) n += b.n; return n; }
  warm() { for (const m of this.batches) for (const b of m) b.warm(); this.caster?.warm(); }
  hide() { for (const m of this.batches) for (const b of m) { b.n = 0; b.end(); } this.caster?.begin(); this.caster?.end(); for (const m of this.movers) m.root.visible = false; }
  dispose() { for (const m of this.batches) for (const b of m) b.dispose(); this.caster?.dispose(); this.mat.dispose(); }
}
