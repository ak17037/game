import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32 } from './textures.js';

/*
 * Prop geometry kit. Every prop is a single merged, vertex-coloured geometry so a
 * whole forest renders as one InstancedMesh draw call with the matcap material.
 */

const tmpColor = new THREE.Color();

function colorize(g, hex, { shadeBottom = 0, jitter = 0, rand = Math.random } = {}) {
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  tmpColor.set(hex);
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    minY = Math.min(minY, pos.getY(i));
    maxY = Math.max(maxY, pos.getY(i));
  }
  for (let i = 0; i < pos.count; i++) {
    const k = shadeBottom ? 1 - shadeBottom * (1 - (pos.getY(i) - minY) / Math.max(1e-3, maxY - minY)) : 1;
    const j = 1 + (rand() - 0.5) * jitter;
    col[i * 3] = tmpColor.r * k * j;
    col[i * 3 + 1] = tmpColor.g * k * j;
    col[i * 3 + 2] = tmpColor.b * k * j;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

function clean(g) {
  // Keep only position/normal/color so merges line up
  const out = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(out.attributes)) if (!['position', 'normal', 'color'].includes(k)) out.deleteAttribute(k);
  return out;
}

function jitterVerts(g, amount, rand, smooth = false) {
  const p = g.attributes.position;
  // Displace shared positions consistently (hash by rounded position)
  const map = new Map();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    let d = map.get(key);
    if (!d) {
      d = [(rand() - 0.5) * amount, (rand() - 0.5) * amount, (rand() - 0.5) * amount];
      map.set(key, d);
    }
    p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
  }
  if (smooth) {
    g.deleteAttribute('normal');
    g.deleteAttribute('uv');
    g = mergeVertices(g, 1e-3);
  }
  g.computeVertexNormals();
  return g;
}

function merge(list) {
  const g = mergeGeometries(list.map(clean), false);
  g.computeBoundingSphere();
  return g;
}

export function palmGeometry() {
  const rand = mulberry32(11);
  const parts = [];
  // Curved, segmented trunk
  let x = 0;
  let y = 0;
  const segs = 7;
  for (let i = 0; i < segs; i++) {
    const h = 1.05;
    const r0 = 0.2 - i * 0.012;
    const seg = new THREE.CylinderGeometry(r0 - 0.012, r0, h, 9, 1, false);
    const lean = 0.06 + i * 0.02;
    seg.rotateZ(-lean);
    seg.translate(x + Math.sin(lean) * h * 0.5, y + h * 0.5, 0);
    x += Math.sin(lean) * h;
    y += Math.cos(lean) * h * 0.98;
    parts.push(colorize(seg, i % 2 ? '#7a6248' : '#6a543d', { jitter: 0.1, rand }));
  }
  // Fronds: drooping tapered blades
  for (let f = 0; f < 9; f++) {
    const a = (f / 9) * Math.PI * 2 + rand() * 0.3;
    const len = 2.6 + rand() * 0.8;
    const pts = [];
    const n = 7;
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const w = Math.sin(t * Math.PI) * 0.42 + 0.02;
      const dx = t * len;
      const dy = Math.sin(t * Math.PI * 0.7) * 0.7 - t * t * 1.5;
      pts.push([dx, dy, w]);
    }
    const pos = [];
    for (let k = 0; k < n; k++) {
      const [x0, y0, w0] = pts[k];
      const [x1, y1, w1] = pts[k + 1];
      // two triangles per section with a centre crease
      pos.push(x0, y0 + 0.06, 0, x1, y1 + 0.06, 0, x0, y0, w0);
      pos.push(x0, y0, w0, x1, y1 + 0.06, 0, x1, y1, w1);
      pos.push(x0, y0 + 0.06, 0, x0, y0, -w0, x1, y1 + 0.06, 0);
      pos.push(x0, y0, -w0, x1, y1, -w1, x1, y1 + 0.06, 0);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    g.rotateY(a);
    g.translate(x, y, 0);
    parts.push(colorize(g, rand() > 0.5 ? '#4f7a2e' : '#5f8a35', { jitter: 0.15, rand }));
  }
  const nuts = new THREE.IcosahedronGeometry(0.28, 0);
  nuts.translate(x, y - 0.25, 0);
  parts.push(colorize(nuts, '#5b4a2a', { rand }));
  return merge(parts);
}

export function broadleafGeometry() {
  const rand = mulberry32(23);
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.16, 0.26, 2.6, 8);
  trunk.translate(0, 1.3, 0);
  parts.push(colorize(trunk, '#4d3b2b', { jitter: 0.1, rand }));
  for (let i = 0; i < 3; i++) {
    const br = new THREE.CylinderGeometry(0.05, 0.1, 1.5, 5);
    br.translate(0, 0.75, 0).rotateZ(0.7 - i * 0.7).rotateY(i * 2.1).translate(0, 2.2, 0);
    parts.push(colorize(br, '#4d3b2b', { rand }));
  }
  const greens = ['#3f6a2a', '#4d7a31', '#5a8636', '#36602a'];
  for (let i = 0; i < 7; i++) {
    const r = 1.0 + rand() * 0.7;
    const blob = jitterVerts(new THREE.IcosahedronGeometry(r, 1), 0.35, rand, true);
    const a = rand() * Math.PI * 2;
    const d = i === 0 ? 0 : 0.8 + rand() * 0.6;
    blob.translate(Math.cos(a) * d, 3.2 + rand() * 1.6 + (i === 0 ? 0.6 : 0), Math.sin(a) * d);
    parts.push(colorize(blob, greens[i % greens.length], { shadeBottom: 0.45, jitter: 0.12, rand }));
  }
  return merge(parts);
}

export function pineGeometry() {
  const rand = mulberry32(37);
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.12, 0.28, 3, 7);
  trunk.translate(0, 1.5, 0);
  parts.push(colorize(trunk, '#46352a', { rand }));
  const tiers = 5;
  for (let i = 0; i < tiers; i++) {
    const r = 2.1 - i * 0.36;
    const h = 2.2 - i * 0.18;
    const cone = jitterVerts(new THREE.ConeGeometry(r, h, 9, 2), 0.18, rand);
    cone.translate(0, 2.2 + i * 1.15 + h / 2, 0);
    parts.push(colorize(cone, i % 2 ? '#2e5232' : '#2a4a2e', { shadeBottom: 0.5, jitter: 0.1, rand }));
  }
  return merge(parts);
}

export function rockGeometry() {
  const rand = mulberry32(51);
  const g = jitterVerts(new THREE.IcosahedronGeometry(1, 1), 0.55, rand);
  g.scale(1, 0.62, 0.85);
  return merge([colorize(g, '#8a8478', { shadeBottom: 0.35, jitter: 0.12, rand })]);
}

export function tuftGeometry() {
  const rand = mulberry32(67);
  const pos = [];
  for (let b = 0; b < 9; b++) {
    const a = rand() * Math.PI * 2;
    const h = 0.35 + rand() * 0.45;
    const w = 0.05 + rand() * 0.03;
    const lean = 0.15 + rand() * 0.35;
    const ox = (rand() - 0.5) * 0.25;
    const oz = (rand() - 0.5) * 0.25;
    const tx = Math.cos(a) * lean * h;
    const tz = Math.sin(a) * lean * h;
    const px = -Math.sin(a) * w;
    const pz = Math.cos(a) * w;
    pos.push(ox - px, 0, oz - pz, ox + px, 0, oz + pz, ox + tx, h, oz + tz);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  // Normals up-biased so blades read as a soft clump, not flat cards
  const n = g.attributes.normal;
  for (let i = 0; i < n.count; i++) {
    const nx = n.getX(i) * 0.4;
    const nz = n.getZ(i) * 0.4;
    const ny = 0.9;
    const l = Math.hypot(nx, ny, nz);
    n.setXYZ(i, nx / l, ny / l, nz / l);
  }
  colorize(g, '#7d8f3e', { shadeBottom: 0.65, jitter: 0.25, rand });
  return merge([g]);
}

export function reflectorPostGeometry() {
  const post = new THREE.BoxGeometry(0.11, 1.0, 0.11);
  post.translate(0, 0.5, 0);
  const band = new THREE.BoxGeometry(0.12, 0.1, 0.12);
  band.translate(0, 0.86, 0);
  const cap = new THREE.BoxGeometry(0.115, 0.06, 0.115);
  cap.translate(0, 1.0, 0);
  return merge([colorize(post, '#e8e6dc'), colorize(band, '#d63a22'), colorize(cap, '#2a2a2a')]);
}

export function guardrailGeometry(len = 4) {
  const rail = new THREE.BoxGeometry(0.07, 0.34, len + 0.02);
  rail.translate(0, 0.62, 0);
  const lip1 = new THREE.BoxGeometry(0.14, 0.05, len + 0.02);
  lip1.translate(0.03, 0.78, 0);
  const lip2 = new THREE.BoxGeometry(0.14, 0.05, len + 0.02);
  lip2.translate(0.03, 0.46, 0);
  const post = new THREE.BoxGeometry(0.1, 0.8, 0.14);
  post.translate(-0.09, 0.4, -len / 2);
  return merge([colorize(rail, '#b9bfc2'), colorize(lip1, '#c9cfd2'), colorize(lip2, '#a4abae'), colorize(post, '#7d8487')]);
}

export function lampGeometry() {
  const pole = new THREE.CylinderGeometry(0.07, 0.12, 7.2, 10);
  pole.translate(0, 3.6, 0);
  const arm = new THREE.CylinderGeometry(0.05, 0.05, 2.2, 8);
  arm.rotateZ(Math.PI / 2).translate(-1.05, 7.05, 0);
  const head = new THREE.BoxGeometry(0.8, 0.14, 0.34);
  head.translate(-2.05, 6.98, 0);
  const base = new THREE.CylinderGeometry(0.22, 0.26, 0.4, 10);
  base.translate(0, 0.2, 0);
  return merge([colorize(pole, '#5d6266'), colorize(arm, '#5d6266'), colorize(head, '#3a3d40'), colorize(base, '#6c7074')]);
}
