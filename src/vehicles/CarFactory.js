import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/*
 * Procedural car builder. Bodies are lofted from smooth Catmull-Rom profiles
 * through superellipse cross-sections (so they shade like sculpted panels),
 * then merged per material: paint / glass / trim / chrome / head / tail.
 * Four original designs plus a traffic sedan. Local frame: nose → +Z, up → +Y.
 */

export const CAR_SPECS = [
  {
    name: 'APEX R', type: 'TRACK COUPE', desc: 'MID ENGINE · BALANCED CHASSIS',
    paint: '#d4ddd3', rim: [0.18, 0.19, 0.2], caliper: '#e2482c',
    top: 288, power: 550000, mass: 1450, cdA: 0.65, accel: 1, grip: 1,
    shape: { L: 4.45, W: 1.96, H: 1.14, c0: 0.34, c1: 0.72, nose: 0.56, tail: 0.84, belt: 0.9, rideH: 0.11, wb: 2.68, wheelR: 0.35, aero: 'wing', n: 3.4 },
  },
  {
    name: 'VOLT GT', type: 'ELECTRIC GT', desc: 'INSTANT TORQUE · GRAND TOURER',
    paint: '#1f8f8c', rim: [0.72, 0.74, 0.76], caliper: '#d9dde0',
    top: 305, power: 650000, mass: 1880, cdA: 0.62, accel: 1.25, grip: 0.94,
    shape: { L: 4.85, W: 1.95, H: 1.28, c0: 0.22, c1: 0.7, nose: 0.62, tail: 0.92, belt: 0.95, rideH: 0.13, wb: 2.95, wheelR: 0.37, aero: 'lip', n: 3.2 },
  },
  {
    name: 'RALLY XR', type: 'RALLY SPORT', desc: 'AWD · HIGH DOWNFORCE',
    paint: '#e0662e', rim: [0.92, 0.92, 0.9], caliper: '#f2c230',
    top: 265, power: 460000, mass: 1320, cdA: 0.78, accel: 1.08, grip: 1.23,
    shape: { L: 4.25, W: 1.9, H: 1.42, c0: 0.16, c1: 0.66, nose: 0.74, tail: 0.98, belt: 1.0, rideH: 0.2, wb: 2.6, wheelR: 0.36, aero: 'bigwing', n: 2.8 },
  },
  {
    name: 'NIGHTFALL V12', type: 'SUPERCAR', desc: 'V12 · LONG GEARING',
    paint: '#5b2d8c', rim: [0.08, 0.08, 0.09], caliper: '#c9fb61',
    top: 332, power: 600000, mass: 1510, cdA: 0.73, accel: 0.92, grip: 0.86,
    shape: { L: 4.75, W: 2.02, H: 1.12, c0: 0.3, c1: 0.6, nose: 0.55, tail: 0.86, belt: 0.88, rideH: 0.1, wb: 2.8, wheelR: 0.36, aero: 'duck', n: 3.6 },
  },
];

export const TRAFFIC_SHAPE = { L: 4.6, W: 1.82, H: 1.46, c0: 0.2, c1: 0.72, nose: 0.78, tail: 0.95, belt: 0.98, rideH: 0.16, wb: 2.75, wheelR: 0.33, aero: 'none', n: 2.6 };

// ---------------------------------------------------------------------------------
// Profile + loft helpers
// ---------------------------------------------------------------------------------
function curve(keys) {
  // Non-uniform Catmull-Rom (Hermite with finite-difference tangents)
  return (t) => {
    const n = keys.length;
    if (t <= keys[0][0]) return keys[0][1];
    if (t >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0;
    while (i < n - 2 && t > keys[i + 1][0]) i++;
    const [t1, p1] = keys[i];
    const [t2, p2] = keys[i + 1];
    const [t0, p0] = keys[Math.max(0, i - 1)];
    const [t3, p3] = keys[Math.min(n - 1, i + 2)];
    const h = t2 - t1;
    const m1 = ((p2 - p0) / Math.max(1e-4, t2 - t0)) * h;
    const m2 = ((p3 - p1) / Math.max(1e-4, t3 - t1)) * h;
    const u = (t - t1) / h;
    const u2 = u * u;
    const u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p1 + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2 + (u3 - u2) * m2;
  };
}

const spow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);

/**
 * Loft superellipse rings along Z.
 * @param {Array<{z:number,w:number,yb:number,yt:number}>} st stations
 * @param {Object} o { seg, n, taper, a0, a1, caps }
 */
function loft(st, { seg = 28, n = 3, taper = 0.9, a0 = 0, a1 = Math.PI * 2, caps = true, grow = 0 } = {}) {
  const pos = [];
  const uv = [];
  const idx = [];
  const ring = seg + 1;
  const e = 2 / n;
  for (let i = 0; i < st.length; i++) {
    const s = st[i];
    const hh = Math.max(0.0005, (s.yt - s.yb) / 2);
    const yc = (s.yb + s.yt) / 2;
    for (let j = 0; j <= seg; j++) {
      const a = a0 + ((a1 - a0) * j) / seg - Math.PI / 2;
      const yN = spow(Math.sin(a), e);
      const y = yc + yN * hh;
      const k = (y - s.yb) / (hh * 2);
      const x = spow(Math.cos(a), e) * (s.w + grow) * (1 + (taper - 1) * k);
      pos.push(x, y + grow * yN, s.z);
      uv.push(j / seg, i / (st.length - 1));
    }
  }
  for (let i = 0; i < st.length - 1; i++) {
    for (let j = 0; j < seg; j++) {
      const a = i * ring + j;
      const b = a + ring;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // Orientation sanity: lofts must face outward for back-face culling.
  // (Ring winding above is CCW seen from +Z, so faces point outward.)
  if (!caps) return g;

  const parts = [g];
  for (const end of [0, st.length - 1]) {
    const cp = [];
    const cu = [];
    const ci = [];
    const s = st[end];
    const cy = (s.yb + s.yt) / 2;
    cp.push(0, cy, s.z);
    cu.push(0.5, 0.5);
    for (let j = 0; j <= seg; j++) {
      const o = (end * ring + j) * 3;
      cp.push(pos[o], pos[o + 1], pos[o + 2]);
      cu.push(0.5 + pos[o] * 0.3, 0.5 + (pos[o + 1] - cy) * 0.3);
    }
    for (let j = 1; j <= seg; j++) {
      if (end === 0) ci.push(0, j + 1, j);
      else ci.push(0, j, j + 1);
    }
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
    cg.setAttribute('uv', new THREE.Float32BufferAttribute(cu, 2));
    cg.setIndex(ci);
    cg.computeVertexNormals();
    parts.push(cg);
  }
  return mergeGeometries(parts, false);
}

function box(w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d, 1, 1, 1);
  if (rx || ry || rz) g.rotateX(rx).rotateY(ry).rotateZ(rz);
  return g.translate(x, y, z);
}

function rounded(w, h, d, x, y, z, sx = 1, sy = 1, sz = 1) {
  const g = new THREE.SphereGeometry(0.5, 20, 12);
  g.scale(w * sx, h * sy, d * sz);
  return g.translate(x, y, z);
}

// ---------------------------------------------------------------------------------
// Geometry builder (shared by hero cars and instanced traffic)
// ---------------------------------------------------------------------------------
export function buildCarGeometry(shape, { rim = [0.7, 0.72, 0.74] } = {}) {
  const { L, W, H, c0, c1, nose, tail, belt, rideH, wb, wheelR, aero, n } = shape;
  const hw = W / 2;
  const zAt = (t) => -L / 2 + t * L;

  const yTop = curve([
    [0, tail - 0.16], [0.035, tail - 0.02], [0.12, tail + 0.02], [c0, belt], [(c0 + c1) / 2, belt - 0.02],
    [c1, belt - 0.07], [0.86, nose + 0.1], [0.96, nose - 0.02], [1, nose - 0.2],
  ]);
  const yBot = curve([[0, rideH + 0.2], [0.05, rideH + 0.05], [0.16, rideH], [0.86, rideH], [0.95, rideH + 0.04], [1, rideH + 0.14]]);
  const wid = curve([
    [0, hw * 0.84], [0.04, hw * 0.95], [0.2, hw], [0.38, hw * 0.975], [0.55, hw * 0.955], [0.78, hw * 0.99], [0.94, hw * 0.94], [1, hw * 0.8],
  ]);

  // --- Body
  const bodyStations = [];
  const N = 44;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    bodyStations.push({ z: zAt(t), w: wid(t), yb: yBot(t), yt: yTop(t) });
  }
  const body = loft(bodyStations, { seg: 36, n, taper: 0.9 });

  // --- Greenhouse (glass) + painted roof skin
  const roof = curve([[0, 0], [0.28, 1], [0.6, 1], [0.72, 0.93], [1, 0]]);
  const ghStations = [];
  const roofStations = [];
  const M = 28;
  for (let i = 0; i <= M; i++) {
    const tt = i / M;
    const t = c0 + (c1 - c0) * tt;
    const yb = yTop(t) - 0.035;
    const yt = yb + Math.max(0.002, (H - yb) * roof(tt));
    const w = wid(t) - 0.11;
    ghStations.push({ z: zAt(t), w, yb, yt });
    if (tt > 0.24 && tt < 0.7) roofStations.push({ z: zAt(t), w, yb, yt });
  }
  const glass = loft(ghStations, { seg: 32, n: 3, taper: 0.72, caps: false });
  const roofSkin = loft(roofStations, { seg: 16, n: 3, taper: 0.72, a0: Math.PI * 0.62, a1: Math.PI * 1.38, caps: false, grow: 0.006 });

  const paint = [body, roofSkin];
  const trim = [];
  const chrome = [];
  const head = [];
  const tail_ = [];

  // --- Wheel wells (dark arch) and fender lips
  const axles = [-wb / 2, wb / 2];
  const wheelPositions = [];
  const trackHalf = hw - 0.125;
  for (const az of axles) {
    const t = (az + L / 2) / L;
    const wAt = wid(t);
    for (const side of [-1, 1]) {
      const well = new THREE.CircleGeometry(wheelR + 0.075, 28, -0.25, Math.PI + 0.5);
      well.rotateY(side * Math.PI / 2).translate(side * (wAt * 0.985 + 0.004), wheelR + 0.02, az);
      trim.push(well);
      const lip = new THREE.TorusGeometry(wheelR + 0.075, 0.028, 8, 28, Math.PI);
      lip.rotateY(side * Math.PI / 2).translate(side * (wAt * 0.985 + 0.012), wheelR + 0.02, az);
      paint.push(lip);
      wheelPositions.push({ x: side * trackHalf, y: wheelR, z: az, front: az > 0, side });
    }
  }

  // --- Aero + trim
  const tTop = yTop(0);
  trim.push(box(W * 0.62, 0.11, 0.08, 0, rideH + 0.17, L / 2 - 0.04)); // grille
  trim.push(box(W * 0.9, 0.035, 0.22, 0, rideH + 0.03, L / 2 - 0.12)); // splitter
  trim.push(box(W * 0.7, 0.12, 0.2, 0, rideH + 0.1, -L / 2 + 0.08)); // diffuser
  for (const side of [-1, 1]) {
    trim.push(box(0.06, 0.08, wb - 0.95, side * (hw * 0.955), rideH + 0.05, 0)); // side skirts
    // Mirrors
    const tm = c1 - 0.05;
    paint.push(rounded(0.2, 0.09, 0.12, side * (wid(tm) + 0.07), yTop(tm) + 0.1, zAt(tm)));
    trim.push(box(0.1, 0.025, 0.05, side * (wid(tm) + 0.0), yTop(tm) + 0.07, zAt(tm)));
    // Side intakes (mid-engine look) / door blades
    trim.push(box(0.02, 0.1, 0.42, side * (wid(0.36) * 0.99 + 0.002), rideH + 0.3, zAt(0.36)));
    // Exhaust tips
    const ex = new THREE.CylinderGeometry(0.048, 0.052, 0.14, 18, 1, true);
    ex.rotateX(Math.PI / 2).translate(side * 0.36, rideH + 0.12, -L / 2 - 0.02);
    chrome.push(ex);
    const exIn = new THREE.CircleGeometry(0.044, 16);
    exIn.rotateY(Math.PI).translate(side * 0.36, rideH + 0.12, -L / 2 + 0.03);
    trim.push(exIn);
    // Headlights: slim slanted capsules on the nose shoulders
    const th = 0.925;
    const hl = rounded(0.36, 0.06, 0.2, side * (wid(th) - 0.3), yTop(th) - 0.005, zAt(th));
    head.push(hl);
    // DRL strip under the headlight
    head.push(box(0.3, 0.018, 0.04, side * (wid(0.97) - 0.32), yTop(0.97) - 0.07, zAt(0.985), 0, side * 0.12, 0));
  }
  // Full-width tail light bar + inner glow
  tail_.push(box(W * 0.78, 0.045, 0.05, 0, tTop - 0.07, -L / 2 + 0.005));
  for (const side of [-1, 1]) tail_.push(box(0.26, 0.07, 0.05, side * (hw * 0.66), tTop - 0.08, -L / 2 + 0.01));

  if (aero === 'wing' || aero === 'bigwing') {
    const big = aero === 'bigwing';
    const wy = tTop + (big ? 0.36 : 0.24);
    trim.push(box(W * (big ? 0.96 : 0.86), 0.035, big ? 0.36 : 0.28, 0, wy, -L / 2 + 0.3, -0.08, 0, 0));
    for (const side of [-1, 1]) {
      trim.push(box(0.035, wy - tTop + 0.04, 0.12, side * W * 0.3, (wy + tTop) / 2, -L / 2 + 0.3));
      trim.push(box(0.02, 0.14, big ? 0.42 : 0.32, side * W * (big ? 0.48 : 0.43), wy + 0.02, -L / 2 + 0.3)); // endplates
    }
  } else if (aero === 'duck') {
    paint.push(box(W * 0.84, 0.05, 0.24, 0, tTop + 0.035, -L / 2 + 0.13, 0.3, 0, 0));
  } else if (aero === 'lip') {
    trim.push(box(W * 0.8, 0.02, 0.12, 0, tTop + 0.03, -L / 2 + 0.07, 0.25, 0, 0));
  }

  // --- Wheel (tyre + rim + brake disc), built along +X axis, with aMetal attribute
  const wheel = buildWheel(wheelR, rim);
  const caliper = new THREE.BoxGeometry(0.06, 0.16, 0.12);

  const merged = {
    paint: mergeGeometries(paint, false),
    glass,
    trim: mergeGeometries(trim, false),
    chrome: mergeGeometries(chrome, false),
    head: mergeGeometries(head, false),
    tail: mergeGeometries(tail_, false),
    wheel,
    caliper,
    wheelPositions,
    dims: { L, W, H, wheelR },
  };
  for (const g of [...paint, ...trim, ...chrome, ...head, ...tail_]) g.dispose();
  return merged;
}

function buildWheel(r, rimColor) {
  const parts = [];
  const metal = [];
  const colors = [];
  const push = (g, m, col) => {
    const count = g.attributes.position.count;
    parts.push(g);
    metal.push(new Float32Array(count).fill(m));
    const c = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) c.set(col, i * 3);
    colors.push(c);
  };
  const tw = 0.255;
  // Tyre: lathe of a rounded profile, revolved around Y then turned to the X axis
  const prof = [];
  const inner = r * 0.7;
  const pts = [
    [inner, -tw / 2], [r - 0.035, -tw / 2], [r - 0.008, -tw / 2 + 0.03], [r, -tw / 2 + 0.06],
    [r, tw / 2 - 0.06], [r - 0.008, tw / 2 - 0.03], [r - 0.035, tw / 2], [inner, tw / 2],
  ];
  for (const [x, y] of pts) prof.push(new THREE.Vector2(x, y));
  const tyre = new THREE.LatheGeometry(prof, 40);
  tyre.rotateZ(Math.PI / 2);
  push(tyre, 0, [0.03, 0.032, 0.035]);

  // Rim face + barrel
  const face = new THREE.CircleGeometry(inner * 0.98, 40);
  face.rotateY(Math.PI / 2).translate(tw / 2 - 0.035, 0, 0);
  push(face, 0.6, rimColor.map((v) => v * 0.35));
  const barrel = new THREE.CylinderGeometry(inner, inner, tw - 0.04, 40, 1, true);
  barrel.rotateZ(Math.PI / 2);
  push(barrel, 1, rimColor.map((v) => v * 0.7));
  // Spokes (twin five-spoke)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + (i % 2) * 0.12;
    const sp = new THREE.BoxGeometry(0.035, inner * 0.92, 0.045);
    sp.translate(0, inner * 0.46, 0).rotateX(a).translate(tw / 2 - 0.02, 0, 0);
    push(sp, 1, rimColor);
  }
  const hub = new THREE.CylinderGeometry(0.07, 0.08, 0.05, 20);
  hub.rotateZ(Math.PI / 2).translate(tw / 2 - 0.01, 0, 0);
  push(hub, 1, rimColor);
  // Brake disc behind the spokes
  const disc = new THREE.CylinderGeometry(inner * 0.82, inner * 0.82, 0.03, 32);
  disc.rotateZ(Math.PI / 2).translate(tw / 2 - 0.09, 0, 0);
  push(disc, 0.9, [0.32, 0.32, 0.33]);

  const g = mergeGeometries(parts, false);
  let total = 0;
  for (const m of metal) total += m.length;
  const am = new Float32Array(total);
  const col = new Float32Array(total * 3);
  let o = 0;
  for (let i = 0; i < metal.length; i++) {
    am.set(metal[i], o);
    col.set(colors[i], o * 3);
    o += metal[i].length;
  }
  g.setAttribute('aMetal', new THREE.BufferAttribute(am, 1));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  for (const p of parts) p.dispose();
  return g;
}

// ---------------------------------------------------------------------------------
// Materials
// ---------------------------------------------------------------------------------
export function createWheelMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aMetal;\nvarying float vMetal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMetal = aMetal;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vMetal;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(0.9, 0.24, vMetal);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vMetal;');
  };
  m.customProgramCacheKey = () => 'hr-wheel';
  return m;
}

export function createCarMaterials({ paint = '#ffffff', flakes = null, caliper = '#e2482c' } = {}) {
  const paintMat = new THREE.MeshPhysicalMaterial({
    color: paint,
    metalness: 0.55,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.045,
    envMapIntensity: 1.15,
  });
  if (flakes) {
    paintMat.normalMap = flakes;
    paintMat.normalScale.set(0.12, 0.12);
  }
  return {
    paint: paintMat,
    glass: new THREE.MeshPhysicalMaterial({
      color: '#070b0e', metalness: 0.1, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6,
    }),
    trim: new THREE.MeshStandardMaterial({ color: '#0d0f10', roughness: 0.5, metalness: 0.2 }),
    chrome: new THREE.MeshStandardMaterial({ color: '#e4e6e8', roughness: 0.16, metalness: 1 }),
    head: new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#f4f6ff', emissiveIntensity: 1.6, roughness: 0.2 }),
    tail: new THREE.MeshStandardMaterial({ color: '#400404', emissive: '#ff1a10', emissiveIntensity: 1.4, roughness: 0.3 }),
    wheel: createWheelMaterial(),
    caliper: new THREE.MeshStandardMaterial({ color: caliper, roughness: 0.4, metalness: 0.3 }),
  };
}

/**
 * Hero car: a Group with an inner `body` (for roll/pitch) and four steerable, spinning wheels.
 * ~10 draw calls.
 */
export function createCar(spec, shared) {
  const geo = buildCarGeometry(spec.shape, { rim: spec.rim });
  const mats = createCarMaterials({ paint: spec.paint, flakes: shared.flakes, caliper: spec.caliper });
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  for (const k of ['paint', 'glass', 'trim', 'chrome', 'head', 'tail']) {
    const m = new THREE.Mesh(geo[k], mats[k]);
    body.add(m);
  }
  const wheels = [];
  for (const wp of geo.wheelPositions) {
    const pivot = new THREE.Group();
    pivot.position.set(wp.x, wp.y, wp.z);
    const spin = new THREE.Mesh(geo.wheel, mats.wheel);
    if (wp.side < 0) spin.scale.x = -1; // mirror so the rim face points outward
    pivot.add(spin);
    const cal = new THREE.Mesh(geo.caliper, mats.caliper);
    cal.position.set(wp.side * 0.03, 0.1, wp.front ? -0.16 : 0.16);
    pivot.add(cal);
    root.add(pivot);
    wheels.push({ pivot, spin, front: wp.front });
  }
  return { root, body, wheels, mats, geo, spec };
}
