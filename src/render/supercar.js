// The Blender-built hypercar (tools/supercar -> assets/vehicles/horizon_supercar*.glb).
// It is a pure visual: position, suspension, steering and wheel speed all come from
// the vehicle physics each frame, and nothing here feeds back into it.
//
// The GLBs are loaded once. Their parts are merged per material into shared
// geometry; every car on the grid gets its own paint, lamps and brake glow.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createCarPaint, PAINT_FINISHES, PAINT_PRESETS } from './carPaint.js';
import { numberPlate, radial } from './textures.js';

export const SUPERCAR_ID = 'nightfall';
const FILES = ['horizon_supercar.glb', 'horizon_supercar_lod1.glb', 'horizon_supercar_lod2.glb'];
const CORNERS = ['FrontLeft', 'FrontRight', 'RearLeft', 'RearRight'];
// materials every car needs its own copy of
const OWN = new Set(['M_CarPaint', 'M_BrakeCaliper', 'M_Belt', 'M_Helmet', 'M_Suit', 'M_Headlight', 'M_Taillight', 'M_BrakeLight', 'M_Indicator', 'M_Number', 'M_Display']);
// panels that cast the car's shadow; small parts add cost but no visible shadow
const CASTERS = new Set(['M_CarPaint', 'M_CarbonFiber', 'M_GlossBlack', 'M_TyreRubber', 'M_InteriorPlastic']);
// on the simplified car these are drawn with a near neighbour: fewer draw calls
const FOLD = {
  M_InteriorLeather: 'M_InteriorPlastic', M_Alcantara: 'M_InteriorPlastic', M_Display: 'M_InteriorPlastic', M_Infotainment: 'M_InteriorPlastic', M_HeadlightHousing: 'M_InteriorPlastic',
  M_Glove: 'M_InteriorPlastic', M_Visor: 'M_InteriorPlastic', M_AlloyCut: 'M_Alloy', M_Chrome: 'M_Alloy', M_Exhaust: 'M_Alloy', M_Mirror: 'M_Alloy', M_Indicator: 'M_BrakeLight',
};
const NO_AO = new Set(['M_Glass', 'M_Number', 'M_Mirror', 'M_Headlight', 'M_Taillight', 'M_BrakeLight', 'M_Indicator', 'M_Display', 'M_Infotainment']);

// Own shadow material: three.js shares one between all casters, and that one holds on
// to the texture of the last textured caster (a disposed livery) for untextured panels.
const shadowMat = new THREE.MeshDepthMaterial();

// materials that carry a colour of the car's own, in the order fleet.js packs them
export const PAINTED = ['M_CarPaint', 'M_BrakeCaliper', 'M_Belt', 'M_Helmet', 'M_Suit'];

let kit = null; // { lods: [template x3], lib: Map(name -> material) }
let loading = null;

const cleanName = (n) => (n || '').replace(/\.\d+$/, '');

// ------------------------------------------------------------------ loading
export function loadSupercar(loader, base) {
  if (!loading) {
    loading = Promise.all(FILES.map((f) => loader.loadAsync(`${base}vehicles/${f}`))).then((g) => {
      const lib = library(g[0].scene);
      kit = { lib, lods: g.map((x, i) => template(x.scene, i)) };
      return true;
    }).catch((err) => { console.warn('supercar not loaded:', err?.message || err); kit = null; return false; });
  }
  return loading;
}
export const supercarReady = () => !!kit;
export const supercarParts = () => kit; // for fleet.js, which draws many cars at once

// Shared materials, tuned for real-time light: the maps come from the GLB.
function library(scene) {
  const lib = new Map();
  let ao = null;
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material, name = cleanName(m.name);
    if (m.aoMap) ao = m.aoMap;
    if (!lib.has(name)) lib.set(name, m);
  });
  for (const [name, m] of lib) {
    m.name = name;
    m.side = THREE.FrontSide;
    for (const t of [m.map, m.normalMap, m.roughnessMap]) if (t) t.anisotropy = 8;
    if (m.aoMap) m.aoMapIntensity = 0.9;
  }
  const set = (name, fn) => { const m = lib.get(name); if (m) fn(m); };
  set('M_Glass', (m) => lib.set('M_Glass', new THREE.MeshPhysicalMaterial({ name: 'M_Glass', color: 0x0a0e12, metalness: 0, roughness: 0.02, clearcoat: 1, clearcoatRoughness: 0, transparent: true, opacity: 0.36, depthWrite: false, envMapIntensity: 1.7 })));
  set('M_CarbonFiber', (m) => { m.normalScale.set(0.55, 0.55); m.envMapIntensity = 0.5; m.clearcoat = 0.7; m.clearcoatRoughness = 0.12; });
  set('M_InteriorLeather', (m) => { m.normalScale.set(0.6, 0.6); m.envMapIntensity = 0.7; });
  set('M_TyreRubber', (m) => { m.normalScale.set(1.4, 1.4); m.envMapIntensity = 0.7; });
  set('M_Grille', (m) => { m.normalScale.set(1.2, 1.2); });
  set('M_InteriorPlastic', (m) => { m.envMapIntensity = 0.45; });
  set('M_Alloy', (m) => { m.envMapIntensity = 1.3; });
  set('M_Infotainment', (m) => { m.emissiveIntensity = 0.8; });
  lib.ao = ao;
  return lib;
}

// ------------------------------------------------------------------ templates
// Merges the meshes under a node into one geometry per material.
function mergePart(meshes, inverse, fold = false) {
  const by = new Map();
  for (const o of meshes) {
    const g = o.geometry.clone();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, o.matrixWorld));
    const raw = cleanName(o.material.name), name = (fold && FOLD[raw]) || raw;
    if (!by.has(name)) by.set(name, []);
    by.get(name).push(g);
  }
  const out = [];
  for (const [name, list] of by) {
    // parts without a second UV set must not stop the others from merging
    const attrs = ['position', 'normal', 'uv', 'uv1'].filter((a) => list.every((g) => g.attributes[a]));
    for (const g of list) for (const a of Object.keys(g.attributes)) if (!attrs.includes(a)) g.deleteAttribute(a);
    const geo = list.length > 1 ? mergeGeometries(list, false) : list[0];
    if (!geo) { console.warn('supercar: could not merge', name); continue; }
    if (list.length > 1) list.forEach((g) => g.dispose());
    geo.computeBoundingSphere(); geo.computeBoundingBox();
    geo.userData.shared = true;
    out.push({ name, geo });
  }
  return out;
}

function template(scene, level) {
  scene.updateMatrixWorld(true);
  const node = (n) => scene.getObjectByName(n);
  const meshes = (root, skip = []) => {
    const out = [];
    const walk = (o) => { if (skip.includes(o)) return; if (o.isMesh) out.push(o); o.children.forEach(walk); };
    if (root) walk(root);
    return out;
  };
  const inv = (o) => o.matrixWorld.clone().invert(), fold = level > 0;
  const root = node('CarRoot') || scene;
  // far away nothing but the wheels moves visibly
  const moving = level < 2 ? { driver: node('Driver'), spoiler: node('Spoiler'), numbers: node('NumberPanels') } : {};
  if (level === 0) moving.steering = node('SteeringWheel');
  const T = { parts: {}, wheels: [] };
  const wheelNodes = CORNERS.map((c) => node(c + 'Wheel'));
  T.body = mergePart(meshes(root, [...wheelNodes, ...Object.values(moving)].filter(Boolean)), inv(root), fold);
  for (const [k, n] of Object.entries(moving)) {
    if (!n) continue;
    T.parts[k] = { items: mergePart(meshes(n), inv(n), fold), matrix: new THREE.Matrix4().multiplyMatrices(inv(root), n.matrixWorld) };
  }
  // left-hand wheels only: the right-hand ones are mirrored copies
  for (const c of ['FrontLeft', 'RearLeft']) {
    const w = node(c + 'Wheel'), s = node(c + 'Spin');
    T.wheels.push({ spin: mergePart(meshes(s), inv(w), fold), fixed: mergePart(meshes(w, [s]), inv(w), fold) });
  }
  const box = new THREE.Box3();
  for (const p of T.body) box.union(p.geo.boundingBox);
  T.bounds = box;
  T.triangles = [...T.body, ...Object.values(T.parts).flatMap((p) => p.items), ...T.wheels.flatMap((w) => [...w.spin, ...w.spin, ...w.fixed, ...w.fixed])].reduce((n, p) => n + (p.geo.index ? p.geo.index.count : p.geo.attributes.position.count) / 3, 0);
  scene.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
  return T;
}

// ------------------------------------------------------------------ live dash
// Small canvas behind the instrument cluster: gear, speed and revs.
class ClusterScreen {
  constructor() {
    const c = this.canvas = document.createElement('canvas');
    c.width = 512; c.height = 176;
    this.ctx = c.getContext('2d');
    this.tex = new THREE.CanvasTexture(c);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.flipY = false;
    this.next = 0; this.key = '';
  }

  draw(v) {
    const now = performance.now();
    if (now < this.next) return;
    this.next = now + 90;
    const e = v.car?.engine || v.p?.engine || {}, red = e.redline || 8900, top = e.limiter || red;
    const rpm = v.rpm || 0, gear = v.gear < 0 ? 'R' : v.gear === 0 ? 'N' : String(v.gear), kmh = Math.round((v.speed || 0) * 3.6);
    const key = `${gear}|${kmh}|${Math.round(rpm / 150)}`;
    if (key === this.key) return;
    this.key = key;
    const g = this.ctx;
    g.fillStyle = '#030509'; g.fillRect(0, 0, 512, 176);
    const n = 40, lit = Math.round(rpm / top * n), redAt = Math.round(red / top * n) - 4;
    for (let i = 0; i < n; i++) {
      const hot = i >= redAt, amber = i >= redAt - 5;
      g.fillStyle = i < lit ? (hot ? '#ff4230' : amber ? '#ffc43c' : '#3cbeff') : (hot ? '#4a120c' : '#0d2230');
      const h = 14 + 14 * (i / n) ** 2;
      g.fillRect(18 + i * 12, 40 - h, 8, h);
    }
    g.textBaseline = 'middle'; g.textAlign = 'center';
    g.fillStyle = '#f0f5fa'; g.font = '700 96px Bahnschrift, Arial Narrow, Arial, sans-serif'; g.fillText(gear, 256, 108);
    g.font = '700 60px Bahnschrift, Arial Narrow, Arial, sans-serif'; g.fillText(String(kmh), 104, 100);
    g.fillStyle = '#6d8096'; g.font = '600 16px Bahnschrift, Arial, sans-serif'; g.fillText('km/h', 104, 142); g.fillText('rpm', 408, 142);
    g.fillStyle = '#f0f5fa'; g.font = '700 38px Bahnschrift, Arial Narrow, Arial, sans-serif'; g.fillText(String(Math.round(rpm / 10) * 10), 408, 100);
    this.tex.needsUpdate = true;
  }

  dispose() { this.tex.dispose(); }
}

// ------------------------------------------------------------------ one car
export function buildSupercar(car, colors, number, opts = {}) {
  const { lib, lods } = kit;
  const owned = [], own = new Map();
  const mine = (name, m) => { own.set(name, m); owned.push(m); return m; };
  const finish = PAINT_PRESETS[colors.preset] || PAINT_FINISHES[colors.finish] || PAINT_FINISHES.metallic;
  const accent = new THREE.Color(colors.accent), dark = accent.getHSL({}).l < 0.12;

  const paint = mine('M_CarPaint', createCarPaint({ ...finish, baseColor: colors.body, ...(opts.paint || {}) }, { aoMap: lib.ao }));
  for (const name of OWN) if (name !== 'M_CarPaint' && lib.has(name)) mine(name, lib.get(name).clone());
  const M = (name) => own.get(name) || lib.get(name);
  M('M_BrakeCaliper').color.copy(dark ? new THREE.Color('#d81e12') : accent);
  M('M_Belt').color.copy(dark ? new THREE.Color('#a3120e') : accent.clone().multiplyScalar(0.8));
  M('M_Helmet').color.copy(dark ? new THREE.Color('#e8ecef') : accent);
  M('M_Suit').color.copy(new THREE.Color(colors.body).lerp(new THREE.Color('#15171a'), 0.6));
  for (const [n, c] of [['M_Headlight', 0xeef4ff], ['M_Taillight', 0xff0000], ['M_BrakeLight', 0xff0000], ['M_Indicator', 0xff8a10]]) M(n).emissive.setHex(c);
  M('M_Indicator').emissiveIntensity = 0.05;
  const plate = numberPlate(number, colors.accent);
  plate.flipY = false; // the panel's UVs follow the glTF convention
  Object.assign(M('M_Number'), { map: plate, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2 });
  // brake discs glow per axle
  const discs = [0, 1].map(() => { const m = lib.get('M_BrakeDisc').clone(); m.emissive = new THREE.Color(0xff3300); m.emissiveIntensity = 0; owned.push(m); return m; });
  let screen = null;
  if (opts.live) {
    screen = new ClusterScreen();
    const m = M('M_Display');
    m.emissiveMap = screen.tex; m.emissiveIntensity = 1.1; m.emissive.setHex(0xffffff);
  }

  // ---- nodes shared by all detail levels
  const root = new THREE.Group(), body = new THREE.Group(), shell = new THREE.Group();
  root.add(body); body.add(shell);
  const cgH = car.cgHeight;
  body.position.y = cgH; shell.position.y = -cgH;
  const wingGroups = [], steerNodes = [], numbers = [], drivers = [];
  const a = car.wheelbase * (1 - car.frontWeight), b = car.wheelbase * car.frontWeight, R = car.wheelRadius;
  const wheels = [[car.trackF / 2, a, 0], [-car.trackF / 2, a, 0], [car.trackR / 2, -b, 1], [-car.trackR / 2, -b, 1]].map(([x, z, axle]) => {
    const pivot = new THREE.Group(), spin = new THREE.Group();
    pivot.position.set(x, R, z);
    if (x < 0) pivot.scale.x = -1;
    pivot.add(spin); root.add(pivot);
    return { pivot, spin, axle, discMat: discs[axle], lods: [] };
  });

  const mesh = ({ name, geo }, level, axle = 0) => {
    const o = new THREE.Mesh(geo, name === 'M_BrakeDisc' ? discs[axle] : M(name) || M('M_InteriorPlastic'));
    o.name = name;
    o.castShadow = level < 2 && CASTERS.has(name); // the cabin too: sun through the glass roof would leave a hole
    if (o.castShadow) o.customDepthMaterial = shadowMat;
    o.receiveShadow = !NO_AO.has(name);
    if (name === 'M_Glass') o.renderOrder = 2;
    return o;
  };
  // door mirrors of the player's car show live pictures from behind
  const mirrorView = (geo, targets) => [1, -1].map((side, k) => {
    const P = geo.attributes.position, N = geo.attributes.normal, idx = geo.index, keep = [], pos = [], nor = [], uv = []; const box = new THREE.Box3(), v = new THREE.Vector3();
    for (let t = 0; t < idx.count; t += 3) if (Math.sign(P.getX(idx.getX(t))) === side) keep.push(idx.getX(t), idx.getX(t + 1), idx.getX(t + 2));
    for (const i of keep) box.expandByPoint(v.fromBufferAttribute(P, i)); const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()), aspect = targets[k].width / targets[k].height, h = s.x / aspect;
    // seen from behind the car +x is on the left, as it is in the rear camera's picture
    for (const i of keep) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(N.getX(i), N.getY(i), N.getZ(i)); uv.push(0.5 + (P.getX(i) - c.x) / s.x, 0.5 + (P.getY(i) - c.y) / h); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); mirrorGeos.push(g);
    const o = new THREE.Mesh(g, opts.mirrors.materials[k]); o.name = 'mirror-view'; spots.push(c.clone().add(new THREE.Vector3(0, 0, -0.03))); return o;
  });
  const mirrorGeos = [], spots = [];
  const levels = lods.map((T, level) => {
    const g = new THREE.Group();
    g.name = `LOD${level}`; g.visible = level === 0;
    for (const p of T.body) {
      if (level === 0 && p.name === 'M_Mirror' && opts.mirrors) { for (const o of mirrorView(p.geo, opts.mirrors.targets)) g.add(o); continue; }
      const o = mesh(p, level);
      // the cabin and the wheel wells sit inside the shadow of the body already
      if (p.name === 'M_InteriorPlastic') o.castShadow = false;
      g.add(o);
    }
    for (const [k, part] of Object.entries(T.parts)) {
      const n = new THREE.Group();
      part.matrix.decompose(n.position, n.quaternion, n.scale);
      let holder = n;
      if (k === 'steering') { holder = new THREE.Group(); n.add(holder); steerNodes.push(holder); }
      if (k === 'spoiler') { holder = new THREE.Group(); n.add(holder); wingGroups.push(holder); }
      for (const p of part.items) { const o = mesh(p, level); if (k === 'steering' || k === 'driver') o.castShadow = false; holder.add(o); }
      if (k === 'numbers') numbers.push(n);
      if (k === 'driver') drivers.push(n);
      g.add(n);
    }
    shell.add(g);
    wheels.forEach((w) => {
      const t = T.wheels[w.axle], turning = new THREE.Group(), fixed = new THREE.Group();
      for (const p of t.spin) turning.add(mesh(p, level, w.axle));
      for (const p of t.fixed) { const o = mesh(p, level, w.axle); o.castShadow = false; fixed.add(o); }
      turning.visible = fixed.visible = level === 0;
      w.spin.add(turning); w.pivot.add(fixed);
      w.lods.push([turning, fixed]);
    });
    return g;
  });

  const { min, max } = lods[0].bounds;
  const zF = max.z, zR = min.z, L = zF - zR;
  const wingBase = ((opts.rearWing ?? 6) - 6) * 0.03;
  for (const w of wingGroups) w.rotation.x = wingBase;
  for (const n of numbers) n.visible = !opts.showroom;
  for (const n of drivers) n.visible = !opts.showroom;

  // exhaust flames
  const exhaust = [1, -1].map((s) => {
    const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial('rgba(255,220,140,1)', 'rgba(255,80,0,0)', 64), color: 0xffb060, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
    f.position.set(s * 0.105, 0.625, zR - 0.02); f.scale.set(0.3, 0.3, 1); f.visible = false;
    owned.push(f.material); shell.add(f);
    return f;
  });
  // contact shadow
  const aoGeo = new THREE.PlaneGeometry(car.dims.width * 1.3, L * 1.12);
  const contact = new THREE.Mesh(aoGeo, new THREE.MeshBasicMaterial({ map: radial('rgba(0,0,0,0.8)', 'rgba(0,0,0,0)', 128), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  contact.rotation.x = -Math.PI / 2; contact.position.set(0, 0.025, (zF + zR) / 2); contact.renderOrder = 1;
  owned.push(contact.material); root.add(contact);
  let headlight = null;
  if (opts.headlight) {
    headlight = new THREE.SpotLight(0xf4f6ff, 0, 140, 0.45, 0.55, 1.4);
    headlight.position.set(0, 0.62, zF - 0.3);
    headlight.target.position.set(0, 0, zF + 25);
    root.add(headlight, headlight.target);
  }

  const tail = M('M_Taillight'), brake = M('M_BrakeLight'), head = M('M_Headlight');
  return {
    root, body, shell, contact, wheels, exhaust, headlight, screen, wing: wingGroups[0], flap: wingGroups[0], steerNode: steerNodes[0],
    mats: { paint, tail, brake, head, caliper: M('M_BrakeCaliper') },
    lights: { head: [], tail: [], rain: null },
    bounds: { zF, zR }, flame: 0, detailed: true, supercar: true,
    triangles: lods.map((t) => Math.round(t.triangles)),
    lod: 0,
    worn: M, receives: (name) => !NO_AO.has(name),
    mirrorSpots: spots.length ? spots : null,
    exhaustAt: [new THREE.Vector3(0, 0.66, zR - 0.18)],
    // light shapes for the motion-vector pass
    motionShapes() {
      const T = lods[2], out = T.body.map((p) => ({ geo: p.geo, node: shell }));
      wheels.forEach((w) => { for (const p of T.wheels[w.axle].spin) out.push({ geo: p.geo, node: w.pivot, wheel: w }); });
      return out;
    },

    // follows the physics vehicle; called once per rendered frame
    update(v, state = {}) {
      const P = state.view || v; // between two physics steps
      body.rotation.x = P.susp.pitch;
      body.rotation.z = -P.susp.roll;
      body.position.y = cgH + P.susp.heave;
      for (let i = 0; i < 4; i++) {
        const w = P.wheels[i], wl = wheels[i];
        wl.pivot.rotation.y = w.steer;
        wl.pivot.position.y = R + (w.zRel || 0);
        wl.spin.rotation.x = w.rot; wl.angle = w.rot; wl.omega = w.omega || 0;
      }
      for (let k = 0; k < 2; k++) discs[k].emissiveIntensity = Math.max(0, (v.brakeTemp[k] - 420) / 320) * 2.5;
      const st = (P.wheels[0].steer + P.wheels[1].steer) / 2;
      for (const n of steerNodes) n.rotation.z = -st * 6;
      const braking = v.controls.brake > 0.05;
      // (much brighter than this and tone mapping turns the red lamps orange)
      tail.emissiveIntensity = braking ? 1.9 : state.night ? 1.0 : 0.7;
      brake.emissiveIntensity = braking ? 2.3 : 0.03;
      head.emissiveIntensity = state.night || state.wet ? 6 : 1.6;
      if (headlight) headlight.intensity = state.night ? 260 : state.wet ? 60 : 0;
      const target = v.drsOpen ? wingBase - 0.32 : braking && v.speed > 30 ? wingBase + 0.30 : wingBase; // DRS / airbrake
      for (const w of wingGroups) w.rotation.x += (target - w.rotation.x) * 0.2;
      if (state.flame) this.flame = Math.max(this.flame, state.flame);
      this.flame *= 0.86;
      for (const f of exhaust) {
        f.visible = this.flame > 0.02;
        if (!f.visible) continue;
        f.material.opacity = Math.min(1, this.flame);
        const s = 0.22 + this.flame * 0.42 + Math.random() * 0.08; f.scale.set(s, s, 1);
      }
      // every redraw is sent to the graphics card, which is slow: only where it can be read
      if (screen && this.lod === 0 && state.close) screen.draw(v);
    },

    // 0 full model, 1 simplified, 2 silhouette, -1 nothing (fleet.js draws the car)
    setDetail(level) {
      if (level === this.lod) return;
      this.lod = level;
      levels.forEach((g, i) => { g.visible = i === level; });
      for (const w of wheels) w.lods.forEach((pair, i) => { for (const o of pair) o.visible = i === level; });
      contact.visible = level >= 0;
      if (this.lean) this.hang();
    },
    // From here on only the parts in use hang in the scene: walking over the hidden
    // models of a full grid costs time in every pass of every frame.
    trim() { this.lean = true; this.hang(); },
    hang() {
      levels.forEach((g, i) => { if (i === this.lod) { if (!g.parent) shell.add(g); } else g.removeFromParent(); });
      for (const w of wheels) w.lods.forEach((pair, i) => { if (i === this.lod) { if (!pair[0].parent) { w.spin.add(pair[0]); w.pivot.add(pair[1]); } } else { pair[0].removeFromParent(); pair[1].removeFromParent(); } });
    },

    dispose() {
      for (const m of owned) m.dispose();
      aoGeo.dispose(); plate.dispose(); for (const g of mirrorGeos) g.dispose();
      if (screen) screen.dispose();
    },
  };
}
