// Procedural race car: a lofted body built from cross-section keyframes with
// real wheel-arch cut-outs, plus wheels, brakes, aero parts and lights.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { mergeByMaterial } from './merge.js';
import { livery, carbon, radial, numberPlate } from './textures.js';
import { SUPERCAR_ID, loadSupercar, supercarReady, buildSupercar } from './supercar.js';

// detail levels: parts hidden on distant cars, and the panels that still cast shadows
const FINE_PARTS = new Set(['interior', 'suit', 'glove', 'grille', 'chrome', 'caliper']);
const SHADOW_PARTS = new Set(['paint', 'carbon', 'black', 'dark']);

// [t (0 rear -> 1 front), halfWidth fraction, bottom, beltline, roof, cabin half-width fraction, glass, roof painted]
const STYLES = {
  gt: [
    [0.00, 0.86, 0.34, 0.74, 0.76, 0.80, 0, 0], [0.04, 0.95, 0.22, 0.84, 0.87, 0.85, 0, 0], [0.15, 1.0, 0.13, 0.90, 0.93, 0.86, 0, 0],
    [0.30, 0.99, 0.12, 0.90, 0.99, 0.62, 0, 0], [0.40, 0.97, 0.12, 0.85, 1.14, 0.55, 1, 0], [0.52, 0.96, 0.12, 0.80, 1.19, 0.55, 1, 1],
    [0.60, 0.96, 0.12, 0.78, 1.16, 0.56, 1, 1], [0.73, 0.97, 0.12, 0.74, 0.86, 0.66, 1, 0], [0.84, 0.98, 0.13, 0.70, 0.73, 0.80, 0, 0],
    [0.95, 0.93, 0.15, 0.58, 0.60, 0.80, 0, 0], [1.00, 0.78, 0.20, 0.44, 0.46, 0.70, 0, 0],
  ],
  proto: [
    [0.00, 0.90, 0.30, 0.80, 0.82, 0.85, 0, 0], [0.05, 0.98, 0.16, 0.84, 0.86, 0.9, 0, 0], [0.20, 1.0, 0.10, 0.80, 0.84, 0.72, 0, 0],
    [0.33, 0.88, 0.08, 0.66, 0.86, 0.34, 0, 0], [0.44, 0.84, 0.08, 0.62, 1.0, 0.30, 1, 0], [0.54, 0.84, 0.08, 0.60, 1.05, 0.32, 1, 1],
    [0.63, 0.88, 0.08, 0.60, 0.99, 0.33, 1, 0], [0.73, 0.96, 0.08, 0.62, 0.72, 0.36, 1, 0], [0.84, 1.0, 0.08, 0.64, 0.66, 0.82, 0, 0],
    [0.95, 0.95, 0.10, 0.42, 0.44, 0.85, 0, 0], [1.00, 0.85, 0.12, 0.26, 0.27, 0.8, 0, 0],
  ],
  super: [
    [0.00, 0.90, 0.30, 0.72, 0.74, 0.85, 0, 0], [0.08, 0.98, 0.18, 0.82, 0.86, 0.88, 0, 0], [0.22, 1.0, 0.12, 0.84, 0.88, 0.84, 0, 0],
    [0.35, 0.98, 0.12, 0.82, 1.0, 0.58, 1, 0], [0.47, 0.96, 0.12, 0.78, 1.13, 0.54, 1, 1], [0.58, 0.96, 0.12, 0.74, 1.12, 0.55, 1, 1],
    [0.70, 0.97, 0.12, 0.70, 0.82, 0.64, 1, 0], [0.82, 0.98, 0.12, 0.64, 0.66, 0.80, 0, 0], [0.93, 0.93, 0.13, 0.50, 0.52, 0.82, 0, 0],
    [1.00, 0.80, 0.16, 0.36, 0.37, 0.75, 0, 0],
  ],
  rally: [
    [0.00, 0.92, 0.30, 0.90, 0.94, 0.85, 0, 0], [0.04, 0.98, 0.22, 0.98, 1.20, 0.80, 1, 0], [0.12, 1.0, 0.16, 1.0, 1.38, 0.78, 1, 1],
    [0.50, 1.0, 0.16, 0.98, 1.40, 0.78, 1, 1], [0.62, 1.0, 0.16, 0.96, 1.32, 0.78, 1, 0], [0.73, 1.0, 0.16, 0.93, 0.98, 0.80, 1, 0],
    [0.86, 1.0, 0.18, 0.90, 0.92, 0.84, 0, 0], [0.96, 0.96, 0.20, 0.78, 0.80, 0.85, 0, 0], [1.00, 0.86, 0.24, 0.66, 0.68, 0.80, 0, 0],
  ],
  ev: [
    [0.00, 0.90, 0.30, 0.86, 0.88, 0.85, 0, 0], [0.06, 0.98, 0.20, 0.94, 0.98, 0.84, 0, 0], [0.18, 1.0, 0.16, 0.96, 1.06, 0.74, 1, 0],
    [0.38, 1.0, 0.16, 0.92, 1.25, 0.66, 1, 1], [0.55, 1.0, 0.16, 0.88, 1.27, 0.66, 1, 1], [0.66, 1.0, 0.16, 0.85, 1.18, 0.68, 1, 0],
    [0.77, 1.0, 0.16, 0.82, 0.86, 0.76, 1, 0], [0.88, 0.99, 0.17, 0.78, 0.80, 0.84, 0, 0], [1.00, 0.86, 0.22, 0.58, 0.60, 0.78, 0, 0],
  ],
};

function sampleStyle(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1][0] < t) i++;
  const a = keys[i], b = keys[i + 1];
  const f = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])));
  const s = f * f * (3 - 2 * f);
  const lerp = (k) => a[k] + (b[k] - a[k]) * s;
  return { w: lerp(1), ybC: lerp(2), belt: lerp(3), roof: lerp(4), cw: lerp(5), glass: a[6] && b[6] && f < 1 ? 1 : (f < 0.5 ? a[6] : b[6]), roofPaint: f < 0.5 ? a[7] : b[7] };
}

function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return [0, 1].map((k) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3));
}

const SUB = 3;
function halfSection(sec, W) {
  const w = sec.w * W / 2, iw = w * 0.56;
  const ybO = Math.max(sec.ybO, sec.ybC + 0.005);
  const mid = Math.max(ybO + 0.08, sec.ybO + (sec.belt - sec.ybO) * 0.5);
  const lin = [[0, sec.ybC], [iw, sec.ybC], [iw, ybO], [w * 0.965, ybO]];
  const ctrl = [[w, ybO + 0.05], [w, mid], [w * 0.975, sec.belt - 0.04], [w * 0.9, sec.belt], [sec.cw * W / 2, sec.belt + (sec.roof - sec.belt) * 0.45], [sec.cw * W / 2 * 0.78, sec.roof - 0.015], [0, sec.roof]];
  const pts = lin.slice();
  for (let k = 0; k < ctrl.length - 1; k++) {
    const p0 = ctrl[Math.max(0, k - 1)], p1 = ctrl[k], p2 = ctrl[k + 1], p3 = ctrl[Math.min(ctrl.length - 1, k + 2)];
    for (let s = 0; s < SUB; s++) pts.push(catmull(p0, p1, p2, p3, s / SUB));
  }
  pts.push(ctrl[ctrl.length - 1]);
  return pts;
}

// material class for segment j of the half section
function segClass(j, sec, next) {
  if (j <= 2) return 2; // dark tub / arch liner
  if (j === 3) return 0;
  const k = Math.floor((j - 4) / SUB);
  const glass = sec.glass && next.glass;
  if (k >= 3 && glass) { if (k === 5 && sec.roofPaint && next.roofPaint) return 0; return 1; }
  return 0;
}

function buildBody(car, mats) {
  const keys = STYLES[car.style] || STYLES.gt;
  const L = car.dims.length, W = car.dims.width, H = car.dims.height;
  const maxRoof = Math.max(...keys.map((k) => k[4]));
  const ys = H / maxRoof;
  const a = car.wheelbase * (1 - car.frontWeight), b = car.wheelbase * car.frontWeight;
  const fo = (L - car.wheelbase) * 0.47;
  const zF = a + fo, zR = zF - L;
  const R = car.wheelRadius, archR = R + 0.075;
  const NS = 84;
  const sections = [];
  for (let i = 0; i <= NS; i++) {
    const t = i / NS;
    const s = sampleStyle(keys, t);
    s.ybC *= 1; s.belt *= ys; s.roof *= ys;
    s.z = zR + t * L;
    let arch = 0;
    for (const za of [a, -b]) {
      const dz = s.z - za;
      if (Math.abs(dz) < archR) arch = Math.max(arch, R + Math.sqrt(archR * archR - dz * dz));
    }
    s.ybO = Math.max(s.ybC, arch);
    if (s.belt < s.ybO + 0.12) s.belt = s.ybO + 0.12;
    if (s.roof < s.belt + 0.015) s.roof = s.belt + 0.015;
    s.t = t;
    sections.push(s);
  }
  const rings = sections.map((s) => halfSection(s, W));
  const half = rings[0].length; // includes bottom centre and top centre
  const ringSize = half * 2 - 1;
  const pos = [], uv = [];
  for (let i = 0; i <= NS; i++) {
    const hp = rings[i], z = sections[i].z;
    for (let m = 0; m < ringSize; m++) {
      const p = m < half ? hp[m] : hp[ringSize - 1 - m];
      const x = m < half ? p[0] : -p[0];
      pos.push(x, p[1], z);
      uv.push(sections[i].t, m / (ringSize - 1));
    }
  }
  const groups = [[], [], []];
  for (let i = 0; i < NS; i++) {
    for (let m = 0; m < ringSize - 1; m++) {
      const j = m < half - 1 ? m : ringSize - 2 - m;
      const cls = segClass(j, sections[i], sections[i + 1]);
      const A = i * ringSize + m, B = A + 1, C = A + ringSize, D = C + 1;
      // the ring runs anticlockwise seen from the nose, so this winding faces outwards
      groups[cls].push(A, B, C, B, D, C);
    }
  }
  // end caps
  const capCentre = (i) => { const s = sections[i]; pos.push(0, (s.ybC + s.roof) / 2, s.z); uv.push(s.t, 0.5); return pos.length / 3 - 1; };
  const cR = capCentre(0), cF = capCentre(NS);
  for (let m = 0; m < ringSize - 1; m++) {
    groups[0].push(cR, m + 1, m);
    const off = NS * ringSize;
    groups[0].push(cF, off + m, off + m + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  const index = [];
  let start = 0;
  groups.forEach((g, k) => { index.push(...g); geo.addGroup(start, g.length, k); start += g.length; });
  geo.setIndex(index);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, [mats.paint, mats.glass, mats.dark]);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return { mesh, sections, zF, zR, a, b, ys, sampleAt: (t) => sections[Math.round(Math.min(1, Math.max(0, t)) * NS)] };
}

function box(w, h, d, mat, x, y, z, parent, rx = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.rotation.x = rx;
  m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}

function airfoil(span, chord, thick, mat) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(chord * 0.1, thick * 1.2, chord * 0.45, thick * 1.1, chord, thick * 0.15);
  shape.lineTo(chord, 0);
  shape.bezierCurveTo(chord * 0.5, -thick * 0.15, chord * 0.15, -thick * 0.5, 0, 0);
  const g = new THREE.ExtrudeGeometry(shape, { depth: span, bevelEnabled: false, curveSegments: 10 });
  g.translate(-chord * 0.5, 0, -span / 2);
  g.rotateY(-Math.PI / 2); // span along x, chord along z (leading edge toward +z after flip)
  g.rotateY(Math.PI);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  return m;
}

function buildWheel(R, width, side, mats, front) {
  const pivot = new THREE.Group();
  const spin = new THREE.Group();
  pivot.add(spin);
  const rimR = R * 0.68, w2 = width / 2;
  // tyre profile (rounded rectangle), lathed around the axle
  const prof = [];
  const rc = 0.05;
  prof.push(new THREE.Vector2(rimR, -w2 * 0.92));
  for (let k = 0; k <= 6; k++) { const a = -Math.PI / 2 + (k / 6) * (Math.PI / 2); prof.push(new THREE.Vector2(R - rc + Math.cos(a) * rc, -w2 + rc + Math.sin(a) * rc)); }
  for (let k = 0; k <= 6; k++) { const a = (k / 6) * (Math.PI / 2); prof.push(new THREE.Vector2(R - rc + Math.cos(a) * rc, w2 - rc + Math.sin(a) * rc)); }
  prof.push(new THREE.Vector2(rimR, w2 * 0.92));
  const tyreGeo = new THREE.LatheGeometry(prof, 48);
  tyreGeo.rotateZ(Math.PI / 2);
  const tyre = new THREE.Mesh(tyreGeo, mats.tyre);
  tyre.castShadow = true; tyre.receiveShadow = true;
  spin.add(tyre);
  // rim barrel + face
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR, width * 0.88, 36, 1, true), mats.rimInner);
  barrel.rotation.z = Math.PI / 2;
  spin.add(barrel);
  const faceX = side * w2 * 0.62;
  const spokes = new THREE.Group();
  for (let k = 0; k < 10; k++) {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.03, rimR * 0.92, 0.045), mats.rim);
    const ang = (k / 10) * Math.PI * 2 + (k % 2 ? 0.12 : -0.12);
    sp.position.set(faceX, Math.cos(ang) * rimR * 0.48, Math.sin(ang) * rimR * 0.48);
    sp.rotation.x = -ang;
    sp.castShadow = true;
    spokes.add(sp);
  }
  spin.add(spokes);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(rimR * 0.97, 0.018, 8, 40), mats.rim);
  lip.rotation.y = Math.PI / 2; lip.position.x = faceX + side * 0.02;
  spin.add(lip);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.18, rimR * 0.2, 0.08, 6), mats.hub);
  hub.rotation.z = Math.PI / 2; hub.position.x = faceX + side * 0.02;
  spin.add(hub);
  // speed blur disc (fades in as the spokes blur out)
  const blurMat = new THREE.MeshStandardMaterial({ map: radial('rgba(120,124,130,0.9)', 'rgba(60,62,66,0.95)', 64), transparent: true, opacity: 0, roughness: 0.4, metalness: 0.8, depthWrite: false });
  const blur = new THREE.Mesh(new THREE.CircleGeometry(rimR * 0.97, 32), blurMat);
  blur.rotation.y = side * Math.PI / 2; blur.position.x = faceX + side * 0.035;
  pivot.add(blur);
  // brake disc (glows with temperature) and caliper (does not spin)
  const discMat = new THREE.MeshStandardMaterial({ color: 0x55585c, metalness: 0.9, roughness: 0.35, emissive: new THREE.Color(0xff3300), emissiveIntensity: 0 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.82, rimR * 0.82, 0.032, 32), discMat);
  disc.rotation.z = Math.PI / 2; disc.position.x = -side * 0.02;
  spin.add(disc);
  const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.12), mats.caliper);
  caliper.position.set(side * 0.03, rimR * 0.62, -rimR * 0.25);
  caliper.rotation.x = 0.4;
  pivot.add(caliper);
  return { pivot, spin, spokes, blur, discMat, tyre };
}

function buildProcedural(car, colors, number, opts = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();   // sprung mass (pitch/roll/heave)
  const shell = new THREE.Group();
  root.add(body); body.add(shell);
  const cgH = car.cgHeight;
  body.position.y = cgH; shell.position.y = -cgH;

  const tex = livery(colors.body, colors.accent, number, car.style);
  const mats = {
    paint: new THREE.MeshPhysicalMaterial({ map: tex, metalness: 0.45, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.25 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x0a0e12, metalness: 0.2, roughness: 0.03, clearcoat: 1, envMapIntensity: 1.8 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x0e1012, roughness: 0.75, metalness: 0.15 }),
    carbon: new THREE.MeshPhysicalMaterial({ map: carbon(), roughness: 0.35, metalness: 0.35, clearcoat: 0.9, clearcoatRoughness: 0.1 }),
    tyre: new THREE.MeshStandardMaterial({ color: 0x151617, roughness: 0.92, metalness: 0 }),
    rim: new THREE.MeshStandardMaterial({ color: car.style === 'rally' ? 0xe8e8e8 : 0x2a2c30, metalness: 1, roughness: 0.28 }),
    rimInner: new THREE.MeshStandardMaterial({ color: 0x1a1b1d, metalness: 0.8, roughness: 0.5, side: THREE.DoubleSide }),
    hub: new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 1, roughness: 0.3 }),
    caliper: new THREE.MeshStandardMaterial({ color: new THREE.Color(colors.accent).getHex() === 0x111418 ? 0xffd23f : colors.accent, metalness: 0.3, roughness: 0.4 }),
    head: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xeaf2ff, emissiveIntensity: 0.6, roughness: 0.1 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x400000, emissive: 0xff1a0d, emissiveIntensity: 1.2, roughness: 0.3 }),
    rain: new THREE.MeshStandardMaterial({ color: 0x300000, emissive: 0xff2a10, emissiveIntensity: 0, roughness: 0.3 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xbfc4c9, metalness: 1, roughness: 0.15 }),
  };
  const B = buildBody(car, mats);
  shell.add(B.mesh);
  const W = car.dims.width;
  const sec = (t) => B.sampleAt(t);

  // underfloor & splitter & diffuser
  box(W * 0.62, 0.02, car.dims.length * 0.86, mats.dark, 0, 0.09, (B.zF + B.zR) / 2, shell);
  const nose = sec(0.985);
  box(W * 0.86, 0.025, 0.32, mats.carbon, 0, 0.075, B.zF - 0.14, shell);
  for (const x of [-0.45, -0.15, 0.15, 0.45]) box(0.012, 0.16, 0.5, mats.carbon, x * W * 0.9, 0.16, B.zR + 0.26, shell, -0.25);
  // mirrors
  const mirrorSec = sec(0.7);
  for (const s of [1, -1]) {
    box(0.03, 0.03, 0.12, mats.dark, s * (mirrorSec.w * W / 2 + 0.02), mirrorSec.belt + 0.05, mirrorSec.z, shell);
    box(0.16, 0.07, 0.1, mats.paint, s * (mirrorSec.w * W / 2 + 0.11), mirrorSec.belt + 0.09, mirrorSec.z - 0.02, shell);
  }
  const mirrorSpots = opts.mirrors ? liveMirrors(shell, opts.mirrors, [mirrorSec.w * W / 2 + 0.11, mirrorSec.belt + 0.09, mirrorSec.z - 0.09, 0.074, 0.032], mats.dark) : null;
  // headlights + taillights
  const headSec = sec(car.style === 'proto' ? 0.94 : 0.92);
  const lights = { head: [], tail: [], rain: null };
  for (const s of [1, -1]) {
    const hl = box(car.style === 'proto' ? 0.2 : 0.32, car.style === 'proto' ? 0.045 : 0.06, 0.2, mats.head, s * headSec.w * W / 2 * 0.66, headSec.belt - 0.02, headSec.z, shell);
    hl.rotation.x = -0.35; hl.castShadow = false;
    lights.head.push(hl);
  }
  const tailSec = sec(0.02);
  const tl = box(tailSec.w * W * 0.92, 0.05, 0.04, mats.tail, 0, tailSec.belt - 0.06, B.zR + 0.035, shell);
  tl.castShadow = false;
  lights.tail.push(tl);
  if (car.style === 'ev') { const bar = box(headSec.w * W * 0.8, 0.025, 0.04, mats.head, 0, headSec.belt + 0.02, headSec.z + 0.08, shell); bar.castShadow = false; lights.head.push(bar); }
  if (car.style === 'gt' || car.style === 'proto') { lights.rain = box(0.08, 0.08, 0.03, mats.rain, 0, 0.32, B.zR + 0.02, shell); }

  // rear aero
  let wing = null, flap = null;
  const wingAngle = 0.05 + (opts.rearWing ?? 6) * 0.022;
  if (car.style === 'gt' || car.style === 'proto') {
    const span = car.style === 'proto' ? W * 0.96 : W * 0.86;
    const h = car.style === 'proto' ? 1.02 : 1.24;
    const zW = B.zR + (car.style === 'proto' ? 0.32 : 0.28);
    wing = new THREE.Group();
    wing.position.set(0, h, zW);
    const main = airfoil(span, 0.34, 0.05, mats.carbon);
    main.rotation.x = wingAngle;
    wing.add(main);
    flap = new THREE.Group();
    flap.position.set(0, 0.06, -0.16);
    const fl = airfoil(span, 0.16, 0.025, mats.carbon);
    flap.add(fl);
    flap.rotation.x = wingAngle + 0.35;
    wing.add(flap);
    for (const s of [1, -1]) {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.34, 0.5), mats.paint);
      ep.position.set(s * span / 2, -0.02, -0.02); ep.castShadow = true; wing.add(ep);
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.02, h - sec(0.08).belt, 0.12), mats.carbon);
      neck.position.set(s * span * 0.22, -(h - sec(0.08).belt) / 2, 0.06); neck.castShadow = true; wing.add(neck);
    }
    shell.add(wing);
    if (car.style === 'proto') {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.3, 1.5), mats.paint);
      fin.position.set(0, sec(0.25).roof + 0.1, B.zR + 1.15); fin.castShadow = true; shell.add(fin);
    }
  } else if (car.style === 'super') {
    wing = new THREE.Group();
    const s0 = sec(0.06);
    wing.position.set(0, s0.belt + 0.05, s0.z);
    const sp = airfoil(W * 0.78, 0.26, 0.03, mats.carbon);
    sp.rotation.x = wingAngle * 0.6;
    wing.add(sp); shell.add(wing);
    flap = wing;
  } else if (car.style === 'rally') {
    const s0 = sec(0.06);
    box(W * 0.8, 0.04, 0.34, mats.paint, 0, s0.roof + 0.05, s0.z + 0.08, shell, -0.15);
    for (const s of [1, -1]) for (const z of [B.a - 0.5, -B.b - 0.5]) box(0.3, 0.22, 0.01, mats.dark, s * (car.trackR / 2), 0.17, z, shell);
  } else if (car.style === 'ev') {
    const s0 = sec(0.03);
    box(W * 0.8, 0.02, 0.1, mats.carbon, 0, s0.belt + 0.03, s0.z + 0.06, shell, -0.2);
  }
  // exhausts
  const exhaust = [];
  if (car.engine.type !== 'ev') {
    for (const s of car.engine.cylinders > 6 ? [1, -1] : [0]) {
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.2, 14, 1, true), mats.chrome);
      ex.rotation.x = Math.PI / 2; ex.position.set(s * 0.24, 0.3, B.zR + 0.02); shell.add(ex);
      const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial('rgba(255,220,140,1)', 'rgba(255,80,0,0)', 64), color: 0xffb060, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
      flame.position.set(s * 0.24, 0.3, B.zR - 0.18); flame.scale.set(0.35, 0.35, 1); shell.add(flame);
      exhaust.push(flame);
    }
  }

  // wheels (unsprung, attached to root)
  const wheels = [];
  const a = B.a, b = B.b, R = car.wheelRadius;
  const positions = [[car.trackF / 2, a, true], [-car.trackF / 2, a, true], [car.trackR / 2, -b, false], [-car.trackR / 2, -b, false]];
  for (const [x, z, front] of positions) {
    const wd = front ? 0.29 : 0.33;
    const wl = buildWheel(R, wd, Math.sign(x), mats, front);
    wl.pivot.position.set(x, R, z);
    root.add(wl.pivot);
    wheels.push(wl);
  }
  // contact shadow (ambient occlusion under the car)
  const ao = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.35, car.dims.length * 1.18), new THREE.MeshBasicMaterial({ map: radial('rgba(0,0,0,0.78)', 'rgba(0,0,0,0)', 128), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  ao.rotation.x = -Math.PI / 2; ao.position.y = 0.025; ao.position.z = (B.zF + B.zR) / 2;
  ao.renderOrder = 1;
  root.add(ao);

  let headlight = null;
  if (opts.headlight) {
    headlight = new THREE.SpotLight(0xf4f6ff, 0, 140, 0.45, 0.55, 1.4);
    headlight.position.set(0, 0.7, B.zF - 0.3);
    headlight.target.position.set(0, 0, B.zF + 25);
    root.add(headlight, headlight.target);
  }

  // fewer draw calls: bake static parts together per material
  mergeByMaterial(shell, new Set([flap].filter(Boolean)));
  for (const wl of wheels) mergeByMaterial(wl.spokes);

  const api = {
    root, body, wheels, mats, lights, exhaust, wing, flap, headlight, bounds: { zF: B.zF, zR: B.zR },
    flame: 0, wingAngle, mirrorSpots,
    update(v, state = {}) {
      // body motion
      body.rotation.x = v.susp.pitch;
      body.rotation.z = -v.susp.roll;
      body.position.y = cgH + v.susp.heave;
      for (let i = 0; i < 4; i++) {
        const w = v.wheels[i], wl = wheels[i];
        wl.pivot.rotation.y = w.steer;
        wl.pivot.position.y = R + (w.zRel || 0); // each wheel follows its own suspension travel
        wl.spin.rotation.x = wl.angle = w.rot; wl.omega = w.omega || 0;
        const spinRate = Math.abs(w.omega);
        const blur = Math.min(1, Math.max(0, (spinRate - 25) / 40));
        wl.blur.material.opacity = blur * 0.85;
        wl.spokes.visible = this.lod === 0 && blur < 0.95;
        const t = v.brakeTemp[i < 2 ? 0 : 1];
        wl.discMat.emissiveIntensity = Math.max(0, (t - 420) / 320) * 2.5;
      }
      const braking = v.controls.brake > 0.05;
      mats.tail.emissiveIntensity = braking ? 7 : state.night ? 2.2 : 1.1;
      mats.head.emissiveIntensity = state.night || state.wet ? 5 : 0.5;
      if (lights.rain) mats.rain.emissiveIntensity = state.wet ? (Math.sin(performance.now() * 0.025) > 0 ? 8 : 0.2) : 0;
      if (headlight) headlight.intensity = state.night ? 260 : state.wet ? 60 : 0;
      // DRS flap
      if (flap && flap !== wing) flap.rotation.x += ((v.drsOpen ? wingAngle - 0.05 : wingAngle + 0.35) - flap.rotation.x) * 0.25;
      // exhaust flames on shifts / limiter / overrun
      if (state.flame) this.flame = Math.max(this.flame, state.flame);
      this.flame *= 0.86;
      for (const f of exhaust) { f.material.opacity = Math.min(1, this.flame); const s = 0.25 + this.flame * 0.45 + Math.random() * 0.08; f.scale.set(s, s, 1); }
    },
    // level of detail: 0 near, 1 mid (no wheel internals), 2 far (no shadows either)
    lod: 0,
    setDetail(level) {
      if (level === this.lod) return;
      this.lod = level;
      for (const wl of wheels) {
        for (const c of wl.spin.children) if (c !== wl.tyre) c.visible = level === 0;
        wl.blur.visible = level === 0;
        wl.pivot.traverse((o) => { if (o.isMesh) o.castShadow = level < 2 && (o === wl.tyre); });
      }
      shell.traverse((o) => { if (o.isMesh) o.castShadow = level < 2; });
    },
    dispose() { root.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); tex.dispose(); },
  };
  return api;
}

// ---------------------------------------------------------------------------
// Blender-built models (tools/cars/build_cars.py -> assets/cars/<id>.glb).
// They are loaded once, then every car on the grid shares their geometry and
// gets its own livery materials. Without them (file://, failed download) the
// procedural body above is used instead.
// ---------------------------------------------------------------------------
const cache = new Map();
let loader = null;

function assetBase() {
  const s = document.currentScript?.src || [...document.scripts].map((x) => x.src).find((x) => /\/dist\/[^/]+\.js/.test(x)) || location.href;
  return new URL('../assets/', s.replace(/\/dist\/[^/]*$/, '/dist/x')).href;
}

export function loadCarModels(ids) {
  if (location.protocol === 'file:') return Promise.resolve(false);
  const base = assetBase();
  if (!loader) {
    const draco = new DRACOLoader();
    draco.setDecoderPath(base + 'draco/');
    draco.setDecoderConfig({ type: 'wasm' });
    loader = new GLTFLoader();
    loader.setDRACOLoader(draco);
  }
  const jobs = [...new Set(ids)].filter((id) => !cache.has(id)).map((id) => {
    // the hypercar has its own detailed model; the simple one below is its fallback
    const special = id === SUPERCAR_ID ? loadSupercar(loader, base) : Promise.resolve(false);
    const p = special.then((ok) => (ok ? null : loader.loadAsync(`${base}cars/${id}.glb`))).then((g) => {
      if (!g) { cache.set(id, { body: true }); return true; }
      const parts = {};
      g.scene.traverse((o) => { if (o.isMesh) o.geometry.userData.shared = true; });
      for (const c of g.scene.children) parts[c.name] = c;
      cache.set(id, parts);
      return true;
    }).catch((err) => { console.warn('car model', id, 'not loaded:', err?.message || err); cache.set(id, null); return false; });
    cache.set(id, p);
    return p;
  });
  return Promise.all([...jobs, ...[...new Set(ids)].map((id) => cache.get(id)).filter((v) => v && v.then)]).then(() => true);
}

export const hasCarModel = (id) => { const p = cache.get(id); return !!(p && !p.then && p.body); };

export function buildCar(car, colors, number, opts = {}) {
  const parts = cache.get(car.id);
  if (car.id === SUPERCAR_ID && supercarReady()) return buildSupercar(car, colors, number, opts);
  if (parts && !parts.then && parts.body) return buildFromModel(car, parts, colors, number, opts);
  return buildProcedural(car, colors, number, opts);
}

// Door mirrors with live pictures: a dark frame and an oval glass at the back of the
// mirror housing. at: [x, y, z of the rear face, half width, half height] of the left one.
function liveMirrors(shell, mirrors, [x, y, z, rx, ry], frame) {
  const spots = [];
  [1, -1].forEach((side, k) => {
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.96, 0.05, 28).rotateX(-Math.PI / 2), frame); rim.scale.set(rx, ry, 1); rim.position.set(side * x, y, z + 0.024); shell.add(rim);
    const geo = new THREE.CircleGeometry(1, 28).rotateY(Math.PI), P = geo.attributes.position, U = geo.attributes.uv, t = mirrors.targets[k], tall = ry / rx * t.width / t.height;
    for (let i = 0; i < P.count; i++) U.setXY(i, 0.5 + P.getX(i) * 0.5, 0.5 + P.getY(i) * 0.5 * tall); // +x of the car is on the left seen from behind
    const glass = new THREE.Mesh(geo, mirrors.materials[k]); glass.scale.set(rx * 0.88, ry * 0.86, 1); glass.position.set(side * x, y, z - 0.004); glass.name = 'mirror-view'; shell.add(glass);
    spots.push(new THREE.Vector3(side * x, y, z - 0.03));
  });
  return spots;
}

function meshesOf(node) {
  const out = [];
  node.traverse((o) => { if (o.isMesh) out.push(o); });
  return out;
}

function buildFromModel(car, parts, colors, number, opts) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  const shell = new THREE.Group();
  root.add(body); body.add(shell);
  const cgH = car.cgHeight;
  body.position.y = cgH; shell.position.y = -cgH;
  const formula = car.style === 'formula';

  // body extent along the car (bounds for the camera, flames, contact shadow)
  const box3 = new THREE.Box3().setFromObject(parts.body);
  const zF = box3.max.z, zR = box3.min.z, L = zF - zR;
  const yc = formula ? 0.38 : car.dims.height * 0.46;

  const tex = livery(colors.body, colors.accent, number, car.style, { roundels: false });
  const accentHex = new THREE.Color(colors.accent).getHex();
  const suitColor = new THREE.Color(colors.body).multiplyScalar(0.8);
  const mats = {
    paint: new THREE.MeshPhysicalMaterial({ map: tex, metalness: 0.4, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.35 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x0b1118, metalness: 0.1, roughness: 0.02, clearcoat: 1, envMapIntensity: 2.0, transparent: true, opacity: 0.55, depthWrite: false }),
    dark: new THREE.MeshStandardMaterial({ color: 0x0c0d0f, roughness: 0.8, metalness: 0.1 }),
    black: new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.5, metalness: 0.2 }),
    // one-sided: the cabin lining faces outwards, seen from the driver's seat it must not hide the windscreen
    interior: new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.9 }),
    grille: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.55, metalness: 0.5 }),
    carbon: new THREE.MeshPhysicalMaterial({ color: 0x141619, roughness: 0.5, metalness: 0.15, clearcoat: 0.45, clearcoatRoughness: 0.2, envMapIntensity: 0.55 }),
    tyre: new THREE.MeshStandardMaterial({ color: 0x18191a, roughness: 0.9, metalness: 0 }),
    tyreband: new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.55 }),
    rim: new THREE.MeshStandardMaterial({ color: car.style === 'rally' ? 0xd8dadd : 0x23262a, metalness: 1, roughness: 0.3 }),
    caliper: new THREE.MeshStandardMaterial({ color: accentHex === 0x111418 ? 0xffd23f : accentHex, metalness: 0.3, roughness: 0.4 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xc4c8cd, metalness: 1, roughness: 0.14 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x6d7177, metalness: 1, roughness: 0.35 }),
    suit: new THREE.MeshStandardMaterial({ color: suitColor, roughness: 0.75 }),
    helmet: new THREE.MeshPhysicalMaterial({ color: accentHex, metalness: 0.2, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.03 }),
    visor: new THREE.MeshStandardMaterial({ color: 0x0b0c10, metalness: 0.9, roughness: 0.06, envMapIntensity: 1.6 }),
    glove: new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.8 }),
    head: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xeaf2ff, emissiveIntensity: 0.6, roughness: 0.1 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x400000, emissive: 0xff1a0d, emissiveIntensity: 1.2, roughness: 0.3 }),
    rain: new THREE.MeshStandardMaterial({ color: 0x300000, emissive: 0xff2a10, emissiveIntensity: 0, roughness: 0.3 }),
    number: new THREE.MeshStandardMaterial({ map: numberPlate(number, colors.accent), roughness: 0.45, polygonOffset: true, polygonOffsetFactor: -2 }),
  };
  mats.accent = mats.paint;
  mats.disc = new THREE.MeshStandardMaterial({ color: 0x5a5d61, metalness: 0.85, roughness: 0.4, emissive: new THREE.Color(0xff3300), emissiveIntensity: 0 });
  const owned = [tex, mats.number.map];

  // livery coordinates for the paint: u along the car, v around the section
  const paintUV = (geo) => {
    if (geo.userData.paintUV) return geo.userData.paintUV;
    const g = geo.clone();
    const p = g.attributes.position, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      uv[i * 2] = (z - zR) / L;
      uv[i * 2 + 1] = 0.5 + Math.atan2(-x, y - yc) / (Math.PI * 2);
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.userData.shared = true;
    geo.userData.paintUV = g;
    return g;
  };
  // numbers read correctly from either side and from above
  const numberUV = (geo) => {
    if (geo.userData.fixedUV) return geo.userData.fixedUV;
    const g = geo.clone();
    const n = g.attributes.normal, uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      if (n.getX(i) > 0.5 || n.getY(i) > 0.5) uv.setX(i, 1 - uv.getX(i));
      uv.setY(i, 1 - uv.getY(i)); // glTF stores v from the top of the image
    }
    g.userData.shared = true;
    geo.userData.fixedUV = g;
    return g;
  };
  const dress = (src, parent, { shadow = true } = {}) => {
    const group = new THREE.Group();
    group.name = src.name;
    group.position.copy(src.position); group.quaternion.copy(src.quaternion); group.scale.copy(src.scale);
    for (const m of meshesOf(src)) {
      const name = (m.material.name || '').replace(/\.\d+$/, '');
      const mat = mats[name] || mats.black;
      const geo = name === 'paint' ? paintUV(m.geometry) : name === 'number' ? numberUV(m.geometry) : m.geometry;
      const mesh = new THREE.Mesh(geo, mat);
      // the part's own transform is on the group; only nested meshes keep theirs
      if (m !== src) { mesh.position.copy(m.position); mesh.quaternion.copy(m.quaternion); mesh.scale.copy(m.scale); }
      mesh.name = name;
      const glow = name === 'head' || name === 'tail' || name === 'number' || name === 'glass';
      mesh.castShadow = shadow && !glow; mesh.receiveShadow = !glow;
      if (name === 'glass') mesh.renderOrder = 2;
      group.add(mesh);
    }
    parent.add(group);
    return group;
  };

  dress(parts.body, shell);
  if (parts.glass) dress(parts.glass, shell);
  const lights = { head: [], tail: [], rain: null };
  if (parts.lights_head) lights.head.push(dress(parts.lights_head, shell, { shadow: false }));
  if (parts.lights_tail) lights.tail.push(dress(parts.lights_tail, shell, { shadow: false }));
  if (parts.number) dress(parts.number, shell, { shadow: false });
  // single-seaters: the driver sits in the middle, so the cockpit camera does too
  let eye = null;
  if (formula) { const b = new THREE.Box3(); parts.body.updateWorldMatrix(true, true); for (const m of meshesOf(parts.body)) if (/^helmet/.test(m.material.name || '')) b.expandByObject(m); if (!b.isEmpty()) eye = b.getCenter(new THREE.Vector3()).add(new THREE.Vector3(0, 0.06, (b.max.z - b.min.z) / 2 + 0.10)); }
  let mirrorSpots = null;
  if (opts.mirrors) {
    // the mirror housings are the only thing standing out beyond the body's width
    let at = formula ? [0.46, 0.67, car.wheelbase * (1 - car.frontWeight) - 1.15, 0.08, 0.035, 0.05] : null;
    if (!at) {
      let n = 0, y = 0, z = 0; const v = new THREE.Vector3(), lim = car.dims.width / 2 + 0.07; parts.body.updateWorldMatrix(true, true);
      for (const m of meshesOf(parts.body)) { const P = m.geometry.attributes.position; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); if (v.x > lim && v.y > 0.5) { n++; y += v.y; z += v.z; } } }
      if (n) at = [car.dims.width / 2 + 0.06, y / n, z / n, 0.1, 0.05, 0.07];
    }
    if (at) mirrorSpots = liveMirrors(shell, opts.mirrors, [at[0], at[1], at[2] - at[5] * 0.95, at[3] * 0.94, at[4] * 0.96], mats.black);
  }
  const steerNode = parts.steer ? dress(parts.steer, shell) : null;
  const flap = parts.flap ? dress(parts.flap, shell) : null;
  const wingAngle = 0.05 + (opts.rearWing ?? 6) * 0.022;
  const flapBase = ((opts.rearWing ?? 6) - 6) * 0.03;
  if (flap) flap.rotation.x = flapBase;

  // exhausts
  const exhaust = [];
  if (car.engine.type !== 'ev') {
    for (const s of car.engine.cylinders > 6 && !formula ? [1, -1] : [0]) {
      const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial('rgba(255,220,140,1)', 'rgba(255,80,0,0)', 64), color: 0xffb060, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
      flame.position.set(s * 0.24, formula ? 0.42 : 0.3, zR - 0.15); flame.scale.set(0.35, 0.35, 1); shell.add(flame);
      exhaust.push(flame);
    }
  }

  // wheels: the model wheel has its outer face at +x; right-hand wheels are mirrored
  const wheels = [];
  const a = car.wheelbase * (1 - car.frontWeight), b = car.wheelbase * car.frontWeight, R = car.wheelRadius;
  const positions = [[car.trackF / 2, a, true], [-car.trackF / 2, a, true], [car.trackR / 2, -b, false], [-car.trackR / 2, -b, false]];
  for (const [x, z, front] of positions) {
    const side = Math.sign(x);
    const pivot = new THREE.Group();
    const spin = new THREE.Group();
    pivot.add(spin);
    pivot.position.set(x, R, z);
    if (side < 0) pivot.scale.x = -1;
    const discMat = mats.disc.clone();
    owned.push(discMat);
    let tyre = null, spokes = new THREE.Group();
    for (const m of meshesOf(parts[front ? 'wheel_F' : 'wheel_R'])) {
      const name = (m.material.name || '').replace(/\.\d+$/, '');
      const mesh = new THREE.Mesh(m.geometry, name === 'disc' ? discMat : mats[name] || mats.rim);
      mesh.castShadow = name === 'tyre'; mesh.receiveShadow = true;
      if (name === 'tyre') tyre = mesh;
      if (name === 'rim') spokes = mesh;
      spin.add(mesh);
    }
    if (parts[front ? 'caliper_F' : 'caliper_R']) dress(parts[front ? 'caliper_F' : 'caliper_R'], pivot, { shadow: false });
    // speed blur disc over the wheel face
    const rimR = R * (formula ? 0.72 : 0.7);
    const blurMat = new THREE.MeshStandardMaterial({ map: radial('rgba(120,124,130,0.9)', 'rgba(50,52,56,0.95)', 64), transparent: true, opacity: 0, roughness: 0.4, metalness: 0.8, depthWrite: false });
    const blur = new THREE.Mesh(new THREE.CircleGeometry(rimR * 0.97, 32), blurMat);
    blur.rotation.y = Math.PI / 2; blur.position.x = (front ? 0.3 : formula ? 0.4 : 0.33) * 0.5 * 0.55 + 0.06;
    pivot.add(blur);
    root.add(pivot);
    wheels.push({ pivot, spin, spokes, blur, discMat, tyre: tyre || spin });
  }

  // contact shadow under the car
  const W = car.dims.width;
  const ao = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.3, L * 1.12), new THREE.MeshBasicMaterial({ map: radial('rgba(0,0,0,0.8)', 'rgba(0,0,0,0)', 128), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  ao.rotation.x = -Math.PI / 2; ao.position.y = 0.025; ao.position.z = (zF + zR) / 2;
  ao.renderOrder = 1;
  root.add(ao);

  let headlight = null;
  if (opts.headlight) {
    headlight = new THREE.SpotLight(0xf4f6ff, 0, 140, 0.45, 0.55, 1.4);
    headlight.position.set(0, 0.7, zF - 0.3);
    headlight.target.position.set(0, 0, zF + 25);
    root.add(headlight, headlight.target);
  }

  const steerRatio = formula ? 4.2 : 6;
  const api = {
    root, body, wheels, mats, lights, exhaust, wing: flap, flap, headlight, bounds: { zF, zR },
    flame: 0, wingAngle, steerNode, detailed: true, mirrorSpots, eye,
    update(v, state = {}) {
      body.rotation.x = v.susp.pitch;
      body.rotation.z = -v.susp.roll;
      body.position.y = cgH + v.susp.heave;
      for (let i = 0; i < 4; i++) {
        const w = v.wheels[i], wl = wheels[i];
        wl.pivot.rotation.y = w.steer;
        wl.pivot.position.y = R + (w.zRel || 0);
        wl.spin.rotation.x = wl.angle = w.rot; wl.omega = w.omega || 0;
        const blur = Math.min(1, Math.max(0, (Math.abs(w.omega || 0) - 25) / 40));
        wl.blur.material.opacity = blur * 0.85;
        wl.spokes.visible = this.lod === 0 && blur < 0.95;
        const t = v.brakeTemp[i < 2 ? 0 : 1];
        wl.discMat.emissiveIntensity = Math.max(0, (t - 420) / 320) * 2.5;
      }
      if (steerNode) {
        const st = (v.wheels[0].steer + v.wheels[1].steer) / 2;
        steerNode.rotation.z = -st * steerRatio;
      }
      const braking = v.controls.brake > 0.05;
      mats.tail.emissiveIntensity = braking ? 7 : state.night ? 2.2 : 1.1;
      mats.head.emissiveIntensity = state.night || state.wet ? 5 : 0.6;
      if (headlight) headlight.intensity = state.night ? 260 : state.wet ? 60 : 0;
      if (flap) flap.rotation.x += ((v.drsOpen ? flapBase - 0.5 : flapBase) - flap.rotation.x) * 0.25;
      if (state.flame) this.flame = Math.max(this.flame, state.flame);
      this.flame *= 0.86;
      for (const f of exhaust) { f.material.opacity = Math.min(1, this.flame); const s = 0.25 + this.flame * 0.45 + Math.random() * 0.08; f.scale.set(s, s, 1); }
    },
    lod: 0,
    setDetail(level) {
      if (level === this.lod) return;
      this.lod = level;
      for (const wl of wheels) {
        for (const c of wl.spin.children) if (c !== wl.tyre) c.visible = level === 0;
        wl.blur.visible = level === 0;
        wl.tyre.castShadow = level < 2;
      }
      if (steerNode) steerNode.visible = level < 2;
      // Small parts nobody can make out beyond ~35 m are not drawn there, and only
      // the big panels cast shadows: on a full grid this removes hundreds of draw calls.
      root.traverse((o) => {
        if (!o.isMesh) return;
        if (o.userData.cast0 === undefined) o.userData.cast0 = o.castShadow;
        if (FINE_PARTS.has(o.name)) o.visible = level === 0;
        else if (o.name === 'helmet' || o.name === 'visor') o.visible = level < 2;
        if (o.parent && o.parent.parent === root && wheels.some((wl) => wl.pivot === o.parent)) return; // wheel blur discs
        o.castShadow = o.userData.cast0 && (level === 0 || (level === 1 && SHADOW_PARTS.has(o.name)) || (level === 1 && wheels.some((wl) => wl.tyre === o)));
      });
    },
    dispose() {
      root.traverse((o) => { if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose(); });
      for (const t of owned) t.dispose();
      for (const m of Object.values(mats)) m.dispose();
    },
  };
  return api;
}
