// All cars of the field in a handful of draw calls.
//
// Every hypercar on the grid is built from the same parts, so a part is drawn once
// for all cars that wear it (an instanced mesh) instead of once per car. What differs
// between cars travels with the instance: place, paint, driver's colours, lamp and
// brake glow, start number and the light inside a tunnel.
//
//   level 1, 2   the simplified models of supercar.js. The full model is only ever
//                seen on one or two cars close to the camera and stays a normal mesh
//   shadows      one merged shape per car for every shadow map
//   contact      the dark patch under the car
//
// Cars outside the view are left out. Mirrors and the reflection probe look the other
// way and have a list of their own, see round(): filling one list twice in a frame
// makes the driver wait for the GPU.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createCarPaint, PAINT_DEFAULTS } from './carPaint.js';
import { indoorLit } from './structures/indoor.js';
import { patch, after, swap } from './surface/patch.js';
import { PAINTED, supercarParts as oldParts } from './supercar.js';
import { gtParts } from './gtCar.js';
import { TURNS } from './rotating.js';

// floats per car: BODY buffer (matrices of body and wing, light, glow, colours, number)
const B = { body: 0, wing: 16, light: 32, glow: 36, color: 40, pearl: 55, cell: 58, size: 60 };
// and per wheel: WHEEL buffer (matrices of the turning and the fixed parts, light, glow, caliper)
const W = { spin: 0, fixed: 16, light: 32, glow: 36, color: 40, size: 43 };
// which lamp a material follows: a component of the glow attribute
const GLOW = { M_Taillight: 'x', M_BrakeLight: 'y', M_BrakeDisc: 'z' };
const RADIUS = 3.4; // a sphere around any car

// what the field is made of: the GT car, or its stand-in if that did not load. The GT car
// has four wheels of its own (four); the stand-in two, mirrored for the right-hand side
const supercarParts = () => gtParts() || oldParts();
const M = new THREE.Matrix4(), PV = new THREE.Matrix4(), F = new THREE.Frustum(), S = new THREE.Sphere(new THREE.Vector3(), RADIUS);

// Instance data of one kind, packed into one buffer that travels to the GPU in one
// piece, in copies used in turn (see rotating.js; here many meshes share a buffer).
function store(cars, size, blocks = 1) {
  const data = new Float32Array(cars * size * blocks), made = new Map(), copies = Array.from({ length: TURNS }, () => new THREE.InstancedInterleavedBuffer(data, size, 1).setUsage(THREE.DynamicDrawUsage));
  // the attribute in each of the copies
  const attr = (items, offset) => { const k = items * 4096 + offset; let a = made.get(k); if (!a) made.set(k, a = copies.map((b) => new THREE.InterleavedBufferAttribute(b, items, offset))); return a; };
  return { data, attr, turn: 0, meshes: [], send() { this.turn = (this.turn + 1) % TURNS; copies[this.turn].needsUpdate = true; for (const m of this.meshes) m.userData.turn(this.turn); } };
}

// the same shape seen in a mirror: the right-hand wheels
function mirrored(geo) {
  const g = geo.clone(), p = g.attributes.position, n = g.attributes.normal, i = g.index;
  for (let k = 0; k < p.count; k++) { p.setX(k, -p.getX(k)); n.setX(k, -n.getX(k)); }
  for (let k = 0; k < i.count; k += 3) { const a = i.getX(k); i.setX(k, i.getX(k + 2)); i.setX(k + 2, a); }
  return g;
}

// one shape out of several, with the attributes they all have
function join(list) {
  const keep = Object.keys(list[0].attributes).filter((k) => list.every((g) => g.attributes[k]));
  return mergeGeometries(list.map((g) => { const c = new THREE.BufferGeometry(); for (const k of keep) c.setAttribute(k, g.attributes[k]); c.setIndex(g.index); return c; }), false);
}

export class CarFleet {
  // entries: those that drive the hypercar; models: entry -> model
  constructor(scene, entries, models, { shadows, reflective = 0 }) {
    this.group = new THREE.Group(); this.group.name = 'fleet'; this.group.matrixAutoUpdate = false; scene.add(this.group);
    this.cars = entries.map((e) => models.get(e)); this.n = this.cars.length; this.step = new Int8Array(this.n); this.owned = [];
    this.shadows = shadows?.castShadow ? shadows : null; 
    const { lods } = supercarParts(), n = this.n; this.four = !!lods[1].four; this.lamps = { uHead: { value: 0 }, uRain: { value: 0 } };
    this.mats = new Map(); this.levels = [null, this.level(lods[1]), this.level(lods[2])];
    this.about = reflective ? this.level(lods[reflective]) : null; // what mirrors and probe see
    this.wing = lods[1].parts.spoiler?.matrix || new THREE.Matrix4();
    this.plates();
    // dark patch under every car
    const first = this.cars[0].contact; this.patch = store(n, 16);
    this.ground = this.mesh(first.geometry, first.material, this.patch, this.patch.attr(16, 0)); this.ground.renderOrder = 1;
    this.materials = [...this.mats.values()];
    if (this.shadows) this.cast(lods);
    this.colours();
  }

  // the meshes and the instance data of one level of detail
  level(T) {
    const n = this.n, L = { body: store(n, B.size), wheel: store(n, W.size, 4), meshes: [], count: 0 }, by = new Map();
    // driver and numbers sit still on the body: they join its parts
    const put = (name, geo) => { if (!by.has(name)) by.set(name, []); by.get(name).push(geo); };
    for (const p of T.body) put(p.name, p.geo);
    for (const k of ['driver', 'numbers']) for (const p of T.parts[k]?.items || []) put(p.name, p.geo.clone().applyMatrix4(T.parts[k].matrix));
    for (const [name, list] of by) this.add(L, L.body, list.length > 1 ? join(list) : list[0], name, B, B.body, 0);
    for (const p of T.parts.spoiler?.items || []) this.add(L, L.body, p.geo, p.name, B, B.wing, 0);
    for (let k = 0; k < 4; k++) {
      const t = T.wheels[T.four ? k : k >> 1], side = !T.four && k & 1, at = k * n * W.size;
      for (const p of t.spin) this.add(L, L.wheel, side ? mirrored(p.geo) : p.geo, p.name, W, W.spin, at);
      for (const p of t.fixed) this.add(L, L.wheel, side ? mirrored(p.geo) : p.geo, p.name, W, W.fixed, at);
    }
    return L;
  }

  mesh(geo, mat, st, matrix, own = {}, color = null) {
    // own: instance attributes besides place and colour, { name: copies }
    const shapes = matrix.map((_, k) => { const g = new THREE.BufferGeometry(); for (const n in geo.attributes) g.setAttribute(n, geo.attributes[n]); g.setIndex(geo.index); for (const n in own) g.setAttribute(n, own[n][k]); this.owned.push(g); return g; });
    const m = new THREE.InstancedMesh(shapes[0], mat, 1); st.meshes.push(m); m.userData.turn = (k) => { m.geometry = shapes[k]; m.instanceMatrix = matrix[k]; if (color) m.instanceColor = color[k]; }; m.userData.turn(0); m.matrixAutoUpdate = false; m.frustumCulled = false; m.count = 0; m.visible = false; this.group.add(m); return m;
  }

  add(L, st, shape, name, R, matrix, at) {
    const own = { aLight: st.attr(4, at + R.light), aGlow: st.attr(4, at + R.glow) }, k = PAINTED.indexOf(name);
    if (name === 'M_CarPaint') own.aPearl = st.attr(3, B.pearl); if (name === 'M_Number') own.aCell = st.attr(2, B.cell);
    const color = R === W ? (name === 'M_BrakeCaliper' ? st.attr(3, at + W.color) : null) : k >= 0 ? st.attr(3, B.color + k * 3) : null;
    const m = this.mesh(shape, this.material(name), st, st.attr(16, at + matrix), own, color);
    m.name = `fleet-${name}`; m.receiveShadow = !!this.cars[0].receives(name); m.renderOrder = name === 'M_Glass' ? 2 : -3;
    L.meshes.push(m); return m;
  }

  // one material per part for the whole field
  material(name) {
    if (this.mats.has(name)) return this.mats.get(name);
    const { lib } = supercarParts(); let m;
    if (name === 'M_CarPaint') {
      const p = this.cars[this.n - 1].mats.paint.userData.paint; m = createCarPaint({ ...PAINT_DEFAULTS, ...p, baseColor: '#ffffff' }, { aoMap: lib.ao, wear: lib.wear }); m.color.setRGB(1, 1, 1);
      patch(m, 'fleet-pearl', (sh) => {
        sh.vertexShader = 'attribute vec3 aPearl; varying vec3 vPearl;\n' + after(sh.vertexShader, '#include <begin_vertex>', 'vPearl = aPearl;');
        sh.fragmentShader = 'varying vec3 vPearl;\n' + swap(sh.fragmentShader, 'mix(diffuseColor.rgb, uPearlColor,', 'mix(diffuseColor.rgb, vPearl,');
      });
    } else {
      m = (this.cars[0].worn(name) || lib.get(name) || lib.get('M_InteriorPlastic')).clone();
      if (PAINTED.includes(name)) m.color.setRGB(1, 1, 1);
      if (name === 'M_BrakeDisc') m.emissive.setHex(0xff3300);
      if (GLOW[name]) {
        m.emissiveIntensity = 1;
        patch(m, `fleet-glow-${GLOW[name]}`, (sh) => {
          sh.vertexShader = 'attribute vec4 aGlow; varying float vGlow;\n' + after(sh.vertexShader, '#include <begin_vertex>', `vGlow = aGlow.${GLOW[name]};`);
          sh.fragmentShader = 'varying float vGlow;\n' + after(sh.fragmentShader, '#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vGlow;');
        });
      }
      if (name === 'GT_Wheel') { m.emissiveIntensity = 1; patch(m, 'fleet-heat', (sh) => { sh.vertexShader = 'attribute vec4 aGlow; varying float vGlow;\n' + after(sh.vertexShader, '#include <begin_vertex>', 'vGlow = aGlow.z;'); sh.fragmentShader = 'varying float vGlow;\n' + after(sh.fragmentShader, '#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vGlow;'); }); }
      // all lamps are one material: the cell of the map says which lamp it is
      if (name === 'GT_Lights') patch(m, 'fleet-lamps', (sh) => {
        Object.assign(sh.uniforms, this.lamps); sh.vertexShader = 'attribute vec4 aGlow; varying vec2 vGlow;\n' + after(sh.vertexShader, '#include <begin_vertex>', 'vGlow = aGlow.xy;');
        sh.fragmentShader = 'uniform float uHead, uRain; varying vec2 vGlow;\n' + after(sh.fragmentShader, '#include <emissivemap_fragment>', '{ float c = floor( vEmissiveMapUv.x * 8.0 ); totalEmissiveRadiance = c < 0.5 ? vec3( 1.0, 0.97, 0.93 ) * uHead : c < 1.5 ? vec3( 2.6, 2.7, 2.9 ) : c < 2.5 ? vec3( vGlow.x, 0.0, 0.0 ) : c < 3.5 ? vec3( vGlow.y, 0.0, 0.0 ) : c > 5.5 && c < 6.5 ? vec3( uRain, 0.0, 0.0 ) : vec3( 0.0 ); }');
      });
      if (name === 'M_Number') patch(m, 'fleet-number', (sh) => { sh.vertexShader = 'attribute vec2 aCell;\n' + after(sh.vertexShader, '#include <uv_vertex>', 'vMapUv = clamp( vMapUv, 0.0, 1.0 ) * 0.25 + aCell;'); });
    }
    m.name = name; this.mats.set(name, m); return m;
  }

  // start numbers of all cars on one sheet, four by four
  plates() {
    const c = this.sheet = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d');
    this.cars.forEach((m, i) => { const img = m.worn('M_Number').map?.image; if (img && i < 16) g.drawImage(img, (i & 3) * 256, (i >> 2) * 256, 256, 256); });
    const t = this.sheetTex = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; const m = this.mats.get('M_Number'); if (m) m.map = t;
  }

  // the light a tunnel lets in, one value per car
  indoor(opts) { for (const m of this.materials) indoorLit(m, { ...opts(m), own: 'instance' }); }

  // what never changes during a race
  colours() {
    this.fixed = this.cars.map((m, i) => { const f = new Float32Array(20); PAINTED.forEach((name, k) => m.worn(name).color.toArray(f, k * 3)); m.mats.paint.userData.pearl.toArray(f, 15); f[18] = (i & 3) * 0.25; f[19] = (i >> 2) * 0.25; return f; });
  }

  // ---- shadows: one closed shape per car, the finer one for the sharp map
  cast(lods) {
    // The simplified shape lies a little above the detailed car in places and speckled it
    // with its own shadow: it is drawn 14 mm thinner.
    const slim = (geo) => { const P = geo.attributes.position, N = geo.attributes.normal, a = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { a[i * 3] = P.getX(i) - N.getX(i) * 0.014; a[i * 3 + 1] = P.getY(i) - N.getY(i) * 0.014; a[i * 3 + 2] = P.getZ(i) - N.getZ(i) * 0.014; } return new THREE.BufferAttribute(a, 3); };
    const shape = (T) => { const list = [], bare = (geo, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', slim(geo)); g.setIndex(geo.index.clone()); if (m) g.applyMatrix4(m); if (m && m.determinant() < 0) { const i = g.index; for (let k = 0; k < i.count; k += 3) { const a = i.getX(k); i.setX(k, i.getX(k + 2)); i.setX(k + 2, a); } } list.push(g); };
      for (const p of T.body) if (['M_CarPaint', 'M_CarbonFiber', 'M_GlossBlack', 'GT_Trim'].includes(p.name)) bare(p.geo);
      for (const p of T.parts.spoiler?.items || []) if (p.name === 'M_CarbonFiber' || p.name === 'GT_Trim') bare(p.geo, T.parts.spoiler.matrix);
      const c = this.cars[0]; c.wheels.forEach((w, k) => { for (const p of T.wheels[T.four ? k : k >> 1].spin) if (p.name === 'M_TyreRubber' || p.name === 'GT_Wheel') bare(p.geo, M.compose(w.pivot.position, w.pivot.quaternion, w.pivot.scale)); });
      const g = mergeGeometries(list, false); list.forEach((x) => x.dispose()); this.owned.push(g); return g; };
    const make = (T) => { const st = store(this.n, 16), m = this.mesh(shape(T), this.shade ??= new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), st, st.attr(16, 0)); m.castShadow = true; m.customDepthMaterial = this.depth ??= new THREE.MeshDepthMaterial({ colorWrite: false }); m.name = 'fleet-shadow'; return { st, m }; };
    // the finer shape only right beside the camera's car
    this.casts = [make(lods[1]), make(lods[2]), make(lods[2])];
  }
  // called before a shadow map is drawn (-1: done): 3 and 4 are the cars' own
  onCascade(i) { if (this.casts) this.casts.forEach(({ m }, k) => { m.visible = m.count > 0 && i === (k === 2 ? 4 : 3); }); }
  fillShadows() {
    const S0 = this.shadows, f = S0.focus, reach = S0.ext[3] * 1.4 + 4, inner = S0.ext[3] * 0.6, outer = S0.ext[4] * 1.4, C = this.casts; for (const c of C) c.m.count = 0;
    for (let i = 0; i < this.n; i++) {
      const c = this.cars[i]; if (!c.root.visible) continue; const p = c.root.position, d = Math.hypot(p.x - f.x, p.z - f.z), m = c.shell.matrixWorld;
      if (d < reach) { const N = C[d < 9 ? 0 : 1]; m.toArray(N.st.data, N.m.count++ * 16); }
      if (d > inner && d < outer) m.toArray(C[2].st.data, C[2].m.count++ * 16);
    }
    for (const c of C) if (c.m.count) c.st.send(); S0.wide = C[2].m.count > 0;
  }

  // ---- every frame
  // level: 0 the car draws itself, 1 and 2 drawn here, -1 not at all
  set(i, level) { this.step[i] = level; }

  // the cars the camera sees
  view(camera) {
    PV.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); F.setFromProjectionMatrix(PV);
    const lamp = this.mats.get('M_Headlight'); if (lamp) lamp.emissiveIntensity = this.cars[0].mats.head.emissiveIntensity; this.lamps.uHead.value = this.cars[0].mats.head.emissiveIntensity; this.lamps.uRain.value = this.cars[0].mats.rain?.emissiveIntensity || 0;
    const [, L1, L2] = this.levels; L1.count = L2.count = 0; let g = 0;
    for (let i = 0; i < this.n; i++) {
      const c = this.cars[i], s = this.step[i]; if (s < 1) continue;
      S.center.copy(c.root.position); if (!F.intersectsSphere(S)) continue;
      this.put(this.levels[s], i); c.contact.matrixWorld.toArray(this.patch.data, g++ * 16);
    }
    this.show(L1); this.show(L2); this.ground.count = g; this.ground.visible = g > 0; if (g) this.patch.send();
  }

  // Everything around car `self`, whichever way the camera looks: on, for mirrors
  // (self = true) and probe (false: without the car that carries it), then off again
  gather(self) {
    const L = this.about; if (!L) return; L.count = 0; const own = this.cars.indexOf(self);
    for (let i = 0; i < this.n; i++) if (i !== own && this.cars[i].root.visible && this.step[i] !== 0) this.put(L, i);
    this.others = L.count; if (own >= 0 && this.step[own] > 0) this.put(L, own);
    this.show(L); for (const m of L.meshes) m.visible = false;
  }
  round(on, self = false) {
    const L = this.about; if (!L) return; const n = self ? L.count : this.others;
    for (const m of L.meshes) { m.count = n; m.visible = on && n > 0; }
    for (const k of [1, 2]) for (const m of this.levels[k].meshes) m.visible = !on && this.levels[k].count > 0;
    this.ground.visible = !on && this.ground.count > 0;
  }

  // one car's instance data at the end of a level's lists
  put(L, i) {
    const c = this.cars[i], k = L.count++, d = L.body.data, o = k * B.size, light = c.inLight.value;
    c.wing.updateMatrix(); c.shell.matrixWorld.toArray(d, o); M.multiplyMatrices(c.shell.matrixWorld, this.wing).multiply(c.wing.matrix).toArray(d, o + B.wing); light.toArray(d, o + B.light);
    d[o + B.glow] = c.mats.tail.emissiveIntensity; d[o + B.glow + 1] = c.mats.brake.emissiveIntensity; d.set(this.fixed[i], o + B.color);
    const w = L.wheel.data, F0 = this.fixed[i];
    for (let q = 0; q < 4; q++) {
      const p = (q * this.n + k) * W.size, wl = c.wheels[q]; wl.spin.matrixWorld.toArray(w, p); wl.pivot.matrixWorld.toArray(w, p + W.fixed);
      if (q & 1 && !this.four) for (let e = 0; e < 3; e++) { w[p + e] = -w[p + e]; w[p + W.fixed + e] = -w[p + W.fixed + e]; } // the mirroring is in the shape
      light.toArray(w, p + W.light); w[p + W.glow + 2] = wl.discMat.emissiveIntensity; w[p + W.color] = F0[3]; w[p + W.color + 1] = F0[4]; w[p + W.color + 2] = F0[5];
    }
  }
  show(L) { if (L.count) { L.body.send(); L.wheel.send(); } for (const m of L.meshes) { m.count = L.count; m.visible = L.count > 0; } }

  dispose() { this.group.removeFromParent(); for (const g of this.owned) g.dispose(); for (const m of this.materials) m.dispose(); this.sheetTex.dispose(); this.depth?.dispose(); this.shade?.dispose(); }
}
