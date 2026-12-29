// The GT car of the NIGHTFALL slot (tools/blender/car_gt_v2 -> assets/models/car_gt_v2.glb).
// One file holds three levels of detail, the cabin seen from the driver's seat, the
// collision shapes and the named points. Six materials; lamps, display, plates and
// mirrors are driven from here. Purely visual, like supercar.js.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createCarPaint, PAINT_FINISHES, PAINT_PRESETS } from './carPaint.js';
import { Display } from './cockpit.js';
import { mirrorMaterial } from './reflections.js';
import { numberPlate, radial } from './textures.js';
import { patch, after } from './surface/patch.js';
import { assetBase } from './loader.js';
import { load as saved } from '../core/store.js';
import { weakChip } from './gpu.js';

export const GT_ID = 'nightfall';

let kit = null, loading = null;
export const gtReady = () => !!kit;
export const gtParts = () => kit && kit.fleet; // for fleet.js, which draws many cars at once
const CORNERS = ['FL', 'FR', 'RL', 'RR'], LAMPS = ['head', 'drl', 'tail', 'brake', 'indL', 'indR', 'rain', 'spare'];

export function loadGT() {
  if (loading) return loading;
  if (location.protocol === 'file:') return loading = Promise.resolve(false);
  const gl = document.createElement('canvas').getContext('webgl2'), has = (n) => !!gl.getExtension(n);
  const ktx = new KTX2Loader().setTranscoderPath(`${assetBase()}basis/`).detectSupport({ extensions: { has, get: (n) => gl.getExtension(n) } });
  const draco = new DRACOLoader().setDecoderPath(`${assetBase()}draco/`), loader = new GLTFLoader().setDRACOLoader(draco).setKTX2Loader(ktx);
  loading = loader.loadAsync(`${assetBase()}models/car_gt_v2.glb`).then((g) => { kit = prepare(g.scene); gl.getExtension('WEBGL_lose_context')?.loseContext(); return true; }).catch((e) => { console.warn('GT car not loaded:', e?.message || e); return false; });
  return loading;
}

const under = (o, names) => { for (let p = o; p; p = p.parent) if (names.includes(p.name)) return p.name; return null; };
function merged(meshes, inverse, tag) {
  const by = new Map();
  for (const o of meshes) {
    const g = o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, o.matrixWorld)), name = tag(o);
    const keep = ['position', 'normal', 'uv', 'uv1', ...(name.startsWith('GT_Trim') || name === 'GT_Cabin' || name === 'GT_Gloves' ? ['color'] : [])];
    for (const k of Object.keys(g.attributes)) if (!keep.includes(k)) g.deleteAttribute(k);
    if (!by.has(name)) by.set(name, []); by.get(name).push(g);
  }
  return [...by].map(([name, list]) => { const geo = list.length > 1 ? mergeGeometries(list, false) : list[0]; if (!geo) throw new Error(`could not merge ${name}`); geo.computeBoundingSphere(); geo.computeBoundingBox(); return { name, geo }; });
}
const mat = (o) => o.material.name.replace(/\.\d+$/, '');

function prepare(scene) {
  scene.updateMatrixWorld(true);
  const lib = new Map(), node = (n) => scene.getObjectByName(n), all = (root) => { const l = []; root.traverse((o) => { if (o.isMesh) l.push(o); }); return l; };
  scene.traverse((o) => { if (o.isMesh && o.material && !under(o, ['car_gt_v2_COL'])) { const m = o.material; if (!lib.has(mat(o))) lib.set(mat(o), m); for (const t of [m.map, m.normalMap, m.roughnessMap, m.aoMap]) if (t) t.anisotropy = weakChip(saved().settings.gpu) ? 2 : 8; } });
  const levels = [0, 1, 2].map((L) => {
    const root = node(`car_gt_v2_LOD${L}`), tail = L ? `_LOD${L}` : '', inv = root.matrixWorld.clone().invert(), own = L ? ['WingFlap' + tail] : ['WingFlap', 'steering_column', 'Driver_Helmet', 'Driver_Body', 'Arm_Upper_L', 'Arm_Upper_R', 'Arm_Fore_L', 'Arm_Fore_R', 'Display_Dash', 'Mirror_C', 'Mirrors'], hubs = CORNERS.map((c) => `wheel_${c}${tail}`);
    const inside = ['Interior', 'Driver', 'DoorCard_L', 'DoorCard_R', 'Cabin_LOD1'], seen = ['CanopyFrame', 'RoofPanel', 'Seals', 'SunStrip', 'HoodVents', 'Wiper'], // outer trim in the driver's view; the rest is left out from inside
      tag = (o) => mat(o) !== 'GT_Trim' ? mat(o) : under(o, ['Gloves']) ? 'GT_Gloves' : !L && under(o, inside) ? 'GT_Cabin' : !L && !own.some((n) => under(o, [n])) && !under(o, seen) ? 'GT_TrimOut' : 'GT_Trim';
    const T = { static: merged(all(root).filter((o) => !under(o, own) && !under(o, hubs)), inv, tag), parts: {}, wheels: [] };
    for (const n of own) { const p = node(n), pi = p.matrixWorld.clone().invert(); T.parts[n.replace(tail, '')] = { items: merged(all(p), pi, tag), matrix: new THREE.Matrix4().multiplyMatrices(inv, p.matrixWorld) }; }
    for (const c of CORNERS) { const h = node(`wheel_${c}${tail}`), s = node(`spin_${c}${tail}`), hi = h.matrixWorld.clone().invert(); T.wheels.push({ spin: merged(all(s), hi, mat), fixed: merged(all(h).filter((o) => !under(o, [s.name])), hi, mat) }); }
    T.tris = all(root).reduce((n, o) => n + o.geometry.index.count / 3, 0); return T;
  });
  const at = {}; for (const n of ['exhaust_L', 'exhaust_R', 'cam_cockpit', 'light_head_L', 'light_head_R', 'mirror_L', 'mirror_R', 'shoulder_L', 'shoulder_R']) at[n] = node(n).getWorldPosition(new THREE.Vector3());
  at.wrist = node('wrist').position.clone();
  const cut = (geo, x, y, w, h) => { const U = geo.attributes.uv, a = new Float32Array(U.count * 2); for (let i = 0; i < U.count; i++) { a[i * 2] = (U.getX(i) * 1024 - x) / w; a[i * 2 + 1] = (U.getY(i) * 512 - y) / h; } geo.setAttribute('uv', new THREE.BufferAttribute(a, 2)); };
  cut(levels[0].parts.Display_Dash.items[0].geo, 0, 0, 512, 272);
  for (const T of levels) for (const p of T.static) if (p.name === 'GT_Live') cut(p.geo, 522, 8, 488, 332);
  // on the simpler models the mirrors' glass (left of the plate in the map) becomes a dark, unlit lamp cell
  for (const T of levels.slice(1)) {
    const plate = T.static.find((p) => p.name === 'GT_Live'), lamps = T.static.find((p) => p.name === 'GT_Lights'); if (!plate || !lamps) continue;
    const I = plate.geo.index, U = plate.geo.attributes.uv, keep = [], glass = []; for (let t = 0; t < I.count; t += 3) (U.getX(I.getX(t)) < -0.05 ? glass : keep).push(I.getX(t), I.getX(t + 1), I.getX(t + 2));
    if (!glass.length) continue; const g = plate.geo.clone(); g.setIndex(glass); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U.count * 2).map((_, i) => i & 1 ? 0.5 : 7.5 / 8), 2)); plate.geo.setIndex(keep);
    const l = lamps.geo.clone(); for (const k of Object.keys(g.attributes)) if (!l.attributes[k]) g.deleteAttribute(k); for (const k of Object.keys(l.attributes)) if (!g.attributes[k]) l.deleteAttribute(k);
    const same = (a) => { for (const k of ['position', 'normal', 'uv', 'uv1']) if (a.attributes[k] && !(a.attributes[k].array instanceof Float32Array)) { const s = a.attributes[k], f = new Float32Array(s.count * s.itemSize); for (let i = 0; i < s.count; i++) for (let j = 0; j < s.itemSize; j++) f[i * s.itemSize + j] = s.getComponent(i, j); a.setAttribute(k, new THREE.BufferAttribute(f, s.itemSize)); } if (!(a.index.array instanceof Uint32Array)) a.setIndex(new THREE.BufferAttribute(new Uint32Array(a.index.array), 1)); return a; };
    lamps.geo = mergeGeometries([same(l), same(g)], false); lamps.geo.computeBoundingSphere(); lamps.geo.computeBoundingBox();
  }
  const box = new THREE.Box3(); for (const p of levels[0].static) box.union(p.geo.boundingBox);
  // the same, in the form and with the names that fleet.js knows
  const P = lib.get('GT_Paint'), known = { GT_Paint: 'M_CarPaint', GT_Glass: 'M_Glass', GT_Live: 'M_Number' }, name = (p) => ({ name: known[p.name] || p.name, geo: p.geo });
  lib.ao = P.aoMap; lib.wear = { map: P.map, roughnessMap: P.roughnessMap };
  const fleet = { lib, lods: levels.map((T) => ({ four: true, body: T.static.map(name), parts: { spoiler: { items: T.parts.WingFlap.items.map(name), matrix: T.parts.WingFlap.matrix } }, wheels: T.wheels })) };
  return { lib, levels, at, box, fleet };
}

const cells = (colours) => { const t = new THREE.DataTexture(new Uint8Array(colours.flat()), colours.length, 1); t.needsUpdate = true; return t; };

export function buildGT(car, colors, number, opts = {}) {
  const { lib, levels, at, box } = kit, owned = [], own = (m) => { owned.push(m); return m; }, M = {};
  const finish = PAINT_PRESETS[colors.preset] || PAINT_FINISHES[colors.finish] || PAINT_FINISHES.metallic, P = lib.get('GT_Paint');
  const paint = own(createCarPaint({ ...finish, baseColor: colors.body, ...(opts.paint || {}) }, { aoMap: P.aoMap, wear: lib.wear })); M.GT_Paint = paint;
  M.GT_Trim = own(lib.get('GT_Trim').clone()); M.GT_Trim.vertexColors = true; M.GT_TrimOut = M.GT_Trim; M.GT_Trim.envMapIntensity = 0.8;
  const fill = { value: new THREE.Color(0.02, 0.02, 0.02) };
  M.GT_Cabin = own(lib.get('GT_Trim').clone()); Object.assign(M.GT_Cabin, { vertexColors: true, envMapIntensity: 0.28, name: 'GT_Cabin' }); M.GT_Gloves = M.GT_Cabin;
  patch(M.GT_Cabin, 'gt-cabin', (sh) => { sh.uniforms.uCabinFill = fill; sh.fragmentShader = 'uniform vec3 uCabinFill;\n' + after(sh.fragmentShader, '#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * uCabinFill;'); });
  // from the driver's seat these two fill the screen: an integrated chip gets them without
  // the fine relief, which it could hardly show at the size it draws, and saves about 1 ms
  if (weakChip(saved().settings.gpu)) for (const m of [M.GT_Trim, M.GT_Cabin]) { m.normalMap = m.metalnessMap = null; m.metalness = 0; }
  M.GT_Glass = own(new THREE.MeshPhysicalMaterial({ name: 'M_Glass', color: 0x0a0e10, roughness: 0.02, clearcoat: 1, clearcoatRoughness: 0, transparent: true, opacity: 0.24, depthWrite: false, envMapIntensity: 1.3 }));
  // lamps: eight cells, one per function
  const lamp = cells(LAMPS.map(() => [0, 0, 0, 255])); M.GT_Lights = own(lib.get('GT_Lights').clone()); Object.assign(M.GT_Lights, { emissiveMap: lamp, emissiveIntensity: 6, vertexColors: false }); owned.push(lamp); let lit = '';
  const plate = numberPlate(number, colors.accent); plate.flipY = false; M.GT_Live = own(new THREE.MeshStandardMaterial({ name: 'M_Number', map: plate, alphaTest: 0.5, roughness: 0.4 }));
  const heat = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255, 255, 255, 255, 255, 0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255]), 4, 2); heat.needsUpdate = true; owned.push(heat);
  const wheelMat = [0, 1].map(() => { const m = own(lib.get('GT_Wheel').clone()); m.vertexColors = false; m.emissive = new THREE.Color(0xff3300); m.emissiveMap = heat; m.emissiveIntensity = 0; return m; });
  const display = opts.live ? new Display(car, { units: saved().settings.units, accent: '#ff9a1e', night: false }) : null; if (display) owned.push(display); const dark = own(new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.2 }));

  const root = new THREE.Group(), body = new THREE.Group(), shell = new THREE.Group(), cg = car.cgHeight, R = car.wheelRadius; root.add(body); body.add(shell); body.position.y = cg; shell.position.y = -cg;
  const a = car.wheelbase * (1 - car.frontWeight), b = car.wheelbase * car.frontWeight;
  const wheels = [[car.trackF / 2, a, 0], [-car.trackF / 2, a, 0], [car.trackR / 2, -b, 1], [-car.trackR / 2, -b, 1]].map(([x, z, axle]) => { const pivot = new THREE.Group(), spin = new THREE.Group(); pivot.position.set(x, R, z); pivot.add(spin); root.add(pivot); return { pivot, spin, axle, lods: [] }; });
  const mesh = (p, L, m = M[p.name]) => { const o = new THREE.Mesh(p.geo, m); o.name = p.name; o.castShadow = L < 2 && (p.name === 'GT_Paint' || p.name.startsWith('GT_Trim') || p.name === 'GT_Wheel'); o.receiveShadow = !['GT_Glass', 'GT_Lights', 'GT_Live'].includes(p.name); if (p.name === 'GT_Glass') o.renderOrder = 2; return o; };
  const spots = [], extra = [], glassPart = (geo, side, m, aspect) => { // a mirror's glass with the rear camera's picture
    const Q = geo.attributes.position, N = geo.attributes.normal, I = geo.index, pos = [], nor = [], uv = [], bx = new THREE.Box3(), v = new THREE.Vector3(), keep = [];
    for (let t = 0; t < I.count; t += 3) if (!side || Math.sign(Q.getX(I.getX(t))) === side) keep.push(I.getX(t), I.getX(t + 1), I.getX(t + 2));
    for (const i of keep) bx.expandByPoint(v.fromBufferAttribute(Q, i)); const c = bx.getCenter(new THREE.Vector3()), s = bx.getSize(new THREE.Vector3()), h = s.x / aspect;
    for (const i of keep) { pos.push(Q.getX(i), Q.getY(i), Q.getZ(i)); nor.push(N.getX(i), N.getY(i), N.getZ(i)); uv.push(0.5 + (Q.getX(i) - c.x) / s.x, 0.5 + (Q.getY(i) - c.y) / h); }
    const g = new THREE.BufferGeometry(); for (const [n, d, k] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2]]) g.setAttribute(n, new THREE.Float32BufferAttribute(d, k)); extra.push(g); const o = new THREE.Mesh(g, m); o.name = 'mirror-view'; o.userData.mid = c; return o; };
  const plain = own(new THREE.MeshStandardMaterial({ color: 0x9aa4ad, metalness: 1, roughness: 0.08 }));
  const N = {}, groups = levels.map((T, L) => {
    const g = new THREE.Group(); g.name = `LOD${L}`; g.visible = L === 0;
    for (const p of T.static) g.add(mesh(p, L));
    for (const [n, part] of Object.entries(T.parts)) {
      const h = new THREE.Group(); h.name = n; part.matrix.decompose(h.position, h.quaternion, h.scale); const turn = new THREE.Group(); h.add(turn); g.add(h); (N[n] ||= []).push(turn);
      for (const p of part.items) {
        if (n === 'Display_Dash') { const o = mesh(p, 2, display ? display.mat : dark); o.name = 'gt-display'; turn.add(o); N.face = o; continue; }
        if (p.name === 'GT_Live') { if (n === 'Mirrors') for (const [k, side] of [1, -1].entries()) { const o = glassPart(p.geo, side, opts.mirrors ? opts.mirrors.materials[k] : plain, 16 / 7); spots.push(o.userData.mid.clone().add(new THREE.Vector3(0, 0, -0.03))); turn.add(o); } else turn.add(glassPart(p.geo, 0, opts.mirrors ? own(mirrorMaterial(opts.mirrors.targets[0])) : plain, 16 / 7)); continue; }
        const cabin = n !== 'WingFlap' && n !== 'Mirrors'; const o = mesh(cabin && p.name === 'GT_Trim' ? { ...p, name: 'GT_Cabin' } : p, L); if (cabin) o.castShadow = false; turn.add(o);
      }
    }
    shell.add(g);
    wheels.forEach((w, i) => { const s = new THREE.Group(), f = new THREE.Group(); for (const p of T.wheels[i].spin) s.add(mesh(p, L, wheelMat[w.axle])); for (const p of T.wheels[i].fixed) f.add(mesh(p, L, wheelMat[w.axle])); s.visible = f.visible = L === 0; w.spin.add(s); w.pivot.add(f); w.lods.push([s, f]); });
    return g;
  });
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(car.dims.width * 1.3, (box.max.z - box.min.z) * 1.1), own(new THREE.MeshBasicMaterial({ map: radial('rgba(0,0,0,0.8)', 'rgba(0,0,0,0)', 128), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }))); contact.rotation.x = -Math.PI / 2; contact.position.set(0, 0.025, (box.max.z + box.min.z) / 2); contact.renderOrder = 1; root.add(contact);
  const exhaust = ['exhaust_L', 'exhaust_R'].map((n) => { const p = new THREE.Object3D(); p.position.copy(at[n]); shell.add(p); return p; });
  let headlight = null; if (opts.headlight) { headlight = new THREE.SpotLight(0xf4f6ff, 0, 140, 0.45, 0.55, 1.4); headlight.position.set(0, at.light_head_L.y, at.light_head_L.z); headlight.target.position.set(0, 0, box.max.z + 25); root.add(headlight, headlight.target); }
  const wingBase = ((opts.rearWing ?? 6) - 6) * 0.03, steer = N.steering_column[0], column = steer.parent, Z = new THREE.Vector3(0, 0, 1), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), v4 = new THREE.Vector3(), U = 0.29, F = 0.255;
  const show = { inside: false }, MAX = 1.45, glow = { head: { emissiveIntensity: 1 }, tail: { emissiveIntensity: 0.7 }, brake: { emissiveIntensity: 0.05 }, rain: { emissiveIntensity: 0 } };
  wheels.forEach((w) => { w.discMat = wheelMat[w.axle]; });
  function pose(st) { // hands stay on the wheel; the arms bend at the elbow
    steer.rotation.z = -MAX * Math.tanh(st * 4.4 / MAX); steer.updateMatrix(); column.updateMatrix();
    for (const [tag, side] of [['L', 1], ['R', -1]]) {
      const S = at[`shoulder_${tag}`], hand = v1.set(side * at.wrist.x, at.wrist.y, at.wrist.z).applyMatrix4(steer.matrix).applyMatrix4(column.matrix), dir = v2.subVectors(hand, S); let far = dir.length(); dir.divideScalar(far); const lean = Math.max(0, far - (U + F) * 0.985); far -= lean;
      const up = N[`Arm_Upper_${tag}`][0].parent, fo = N[`Arm_Fore_${tag}`][0].parent; up.position.copy(S).addScaledVector(dir, lean); const along = (U * U - F * F + far * far) / (2 * far), out = Math.sqrt(Math.max(0, U * U - along * along));
      const pole = v3.set(side * 0.55, -1, -0.15); pole.addScaledVector(dir, -pole.dot(dir)).normalize(); const el = v4.copy(up.position).addScaledVector(dir, along).addScaledVector(pole, out); fo.position.copy(el);
      up.quaternion.setFromUnitVectors(Z, pole.subVectors(el, up.position).normalize()); fo.quaternion.setFromUnitVectors(Z, pole.subVectors(hand, el).normalize());
    }
  }
  // the head looks into the corner, leans against it and nods under the brakes; it turns about the neck
  const head = N.Driver_Helmet[0], neck = new THREE.Vector3((at.shoulder_L.x + at.shoulder_R.x) / 2, 0.83, -0.33), tilt = new THREE.Euler(0, 0, 0, 'YXZ'); head.parent.updateMatrix(); neck.applyMatrix4(head.parent.matrix.clone().invert()); const held = { yaw: 0, roll: 0, nod: 0 };
  function look(st, gx, gz) { const go = (k, to, r) => { held[k] += (to - held[k]) * r; }, lim = (x, m) => m * Math.tanh(x / m); go('yaw', lim(st * 1.6, 0.34), 0.10); go('roll', lim(-gx * 0.055, 0.13), 0.12); go('nod', lim(-gz * 0.045, 0.10), 0.14); tilt.set(held.nod, held.yaw, held.roll); head.quaternion.setFromEuler(tilt); head.position.copy(neck).applyQuaternion(head.quaternion).negate().add(neck); }
  const api = {
    root, body, shell, contact, wheels, exhaust, headlight, wing: N.WingFlap[0], flap: N.WingFlap[0], steerNode: steer, gt: true, supercar: true, detailed: true, lod: 0, mats: { paint, tail: glow.tail, brake: glow.brake, head: glow.head, rain: glow.rain, caliper: wheelMat[0] }, worn: (n) => ({ M_CarPaint: paint, M_Number: M.GT_Live, M_Glass: M.GT_Glass, GT_Wheel: wheelMat[0] })[n] || M[n] || plain, receives: (n) => !['M_Glass', 'M_Number', 'GT_Lights'].includes(n), lights: { head: [], tail: [], rain: null },
    bounds: { zF: box.max.z, zR: box.min.z }, triangles: levels.map((T) => T.tris), mirrorSpots: spots.length && opts.mirrors ? spots : null, exhaustAt: [new THREE.Vector3(0, at.exhaust_L.y, at.exhaust_L.z - 0.15)], eye: at.cam_cockpit.clone(),
    motionShapes() { const T = levels[2], out = T.static.map((p) => ({ geo: p.geo, node: shell })); wheels.forEach((w, i) => { for (const p of T.wheels[i].spin) out.push({ geo: p.geo, node: w.pivot, wheel: w }); }); return out; },
    update(v, state = {}) {
      const V = state.view || v; body.rotation.x = V.susp.pitch; body.rotation.z = -V.susp.roll; body.position.y = cg + V.susp.heave;
      for (let i = 0; i < 4; i++) { const w = V.wheels[i], wl = wheels[i]; wl.pivot.rotation.y = w.steer; wl.pivot.position.y = R + (w.zRel || 0); wl.spin.rotation.x = w.rot; wl.angle = w.rot; wl.omega = w.omega || 0; }
      for (let k = 0; k < 2; k++) wheelMat[k].emissiveIntensity = Math.max(0, (v.brakeTemp[k] - 420) / 320) * 2.5;
      if (this.lod === 0) { const st = (V.wheels[0].steer + V.wheels[1].steer) / 2; pose(st); look(st, v.gLat || 0, v.gLong || 0); }
      const braking = v.controls.brake > 0.05, on = state.night || state.wet, key = `${braking}${!!on}${!!state.wet}${!!state.night}`;
      if (key !== lit) { lit = key; const d = lamp.image.data, set = (i, r, g, bl) => { d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = bl; }; const h = on ? 255 : 40; set(0, h, h * 0.97, h * 0.93); set(1, 110, 114, 122); const t = on ? 48 : 30; set(2, t, 0, 0); set(3, braking ? 74 : 2, 0, 0); set(6, state.wet ? 120 : 1, 0, 0); lamp.needsUpdate = true; for (const [n, i] of [['head', 0], ['tail', 2], ['brake', 3], ['rain', 6]]) glow[n].emissiveIntensity = d[i * 4] / 255 * 6; if (display) display.mat.color.setScalar(state.night ? 0.42 : 1.15); }
      if (display) this.night = !!state.night;
      if (headlight) headlight.intensity = state.night ? 260 : state.wet ? 60 : 0;
      const target = v.drsOpen ? wingBase + 0.36 : braking && v.speed > 30 ? wingBase - 0.30 : wingBase; for (const w of N.WingFlap) w.rotation.x += (target - w.rotation.x) * 0.2;
      if (display && this.lod === 0 && state.close && !show.inside) display.draw(v, this.info || { lap: 1, pos: 0, time: 0 });
    },
    setDetail(l) { if (l === this.lod) return; this.lod = l; groups.forEach((g, i) => { g.visible = i === l; }); for (const w of wheels) w.lods.forEach((p, i) => { p[0].visible = p[1].visible = i === l && !(show.inside && i === 0); }); contact.visible = l >= 0; if (this.lean) this.hang(); },
    // from here on only the level in use hangs in the scene
    trim() { this.lean = true; this.hang(); },
    hang() { groups.forEach((g, i) => { if (i === this.lod) { if (!g.parent) shell.add(g); } else g.removeFromParent(); }); for (const w of wheels) w.lods.forEach((p, i) => { if (i === this.lod) { if (!p[0].parent) { w.spin.add(p[0]); w.pivot.add(p[1]); } } else { p[0].removeFromParent(); p[1].removeFromParent(); } }); }, dispose() { for (const m of owned) m.dispose(); contact.geometry.dispose(); plate.dispose(); for (const g of extra) g.dispose(); },
  };
  if (opts.showroom) { // nobody aboard, no start number
    groups[0].traverse((o) => { if (o.name === 'GT_Gloves' || o.name === 'GT_Live') o.visible = false; }); for (const n of ['Driver_Helmet', 'Driver_Body', 'Arm_Upper_L', 'Arm_Upper_R', 'Arm_Fore_L', 'Arm_Fore_R']) N[n][0].visible = false;
  }
  if (opts.live) { // what the race page and the cameras expect from a cockpit
    N.face.geometry.computeBoundingBox(); const fb = N.face.geometry.boundingBox, glass = groups[0].children.filter((o) => ['GT_Glass', 'GT_TrimOut', 'GT_Lights', 'GT_Live'].includes(o.name)).concat(N.WingFlap[0], ...wheels.map((w) => w.lods[0]).flat()), helmet = N.Driver_Helmet[0], sky = new THREE.Color(), night = new THREE.Color(0.10, 0.11, 0.145), none = new THREE.Group();
    api.cockpit = { on: false, eye: at.cam_cockpit.clone(), shell, group: none, wheel: steer, display, face: { root: N.face, mid: fb.getCenter(new THREE.Vector3()), half: fb.getSize(new THREE.Vector3()).multiplyScalar(0.5).addScalar(0.004) },
      show(inside) { this.on = show.inside = inside; helmet.visible = !inside; for (const o of glass) o.visible = !inside; },
      update(view, v, info) { const L = api.inLight.value, fog = root.parent?.fog?.color; if (api.night) sky.copy(night); else if (fog) sky.copy(fog).multiplyScalar(0.62); else sky.setScalar(0.2); api.info = info; fill.value.copy(sky).multiplyScalar(L.x * 1.1); fill.value.r += L.y * 0.1; fill.value.g += L.z * 0.1; fill.value.b += L.w * 0.1; if (this.on) display.draw(v, info); }, dispose() {} };
  }
  return api;
}
