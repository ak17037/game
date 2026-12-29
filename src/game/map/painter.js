// Paints the whole city from its plan, like a printed road map: land with its hills, the sea,
// parks, trees, every building at its real place and size, streets by rank, the ring highway and
// its tunnel. World metres go in; +x is the driver's left when facing +z, which is up.
const TAU = Math.PI * 2;
export const PAPER = { sea: [142, 180, 192], land: [226, 221, 205], hill: [196, 200, 168], block: '#ded8c8', walk: '#d2cbb9', yard: '#cdc6b5', lawn: '#c3d0a4', park: '#aec78d', water: '#8eb4c0', shore: '#7ba1ae', tree: '#8fae6d', path: '#dcd6be', shade: 'rgba(74, 62, 40, 0.30)', street: '#ffffff', wide: '#fff3c4', edge: '#b8ae97', ring: '#f0a33c', ringEdge: '#a5651a', text: '#3a3a33', soft: '#6b675a', halo: 'rgba(244, 240, 228, 0.9)', roof: { tower: '#a3a9ae', office: '#b4b8b8', shop: '#d8a988', home: '#d9bd9c', works: '#b2aca2', other: '#c5b9a3' } };
export const NIGHT = { sea: [17, 37, 48], land: [38, 43, 42], hill: [49, 58, 48], block: '#30363a', walk: '#3a4145', yard: '#2b3134', lawn: '#33432f', park: '#33492f', water: '#163846', shore: '#24505f', tree: '#456240', path: '#4b5047', shade: 'rgba(0, 0, 0, 0.35)', street: '#7d888e', wide: '#a9b0ad', edge: '#1c2124', ring: '#d9932f', ringEdge: '#3c2608', text: '#eeeae0', soft: '#a9aca6', halo: 'rgba(20, 24, 26, 0.85)', roof: { tower: '#6d777d', office: '#5f696e', shop: '#7c6251', home: '#6e6153', works: '#565957', other: '#5b5f5c' } };
const roofOf = (t) => (t.includes('tower') ? 'tower' : t.some((k) => k === 'office' || k === 'apartment') ? 'office' : t.some((k) => k === 'shop' || k === 'mixed' || k === 'restaurant' || k === 'commercial' || k === 'petrol') ? 'shop' : t.some((k) => k === 'house' || k === 'row' || k === 'bungalow' || k === 'villa') ? 'home' : t.some((k) => k === 'warehouse' || k === 'industrial') ? 'works' : 'other');
// outline round a set of points
function hull(p) { p.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const half = (l) => { const o = []; for (const q of l) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (q[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (q[0] - o.at(-2)[0]) <= 0) o.pop(); o.push(q); } o.pop(); return o; }; return [...half(p), ...half(p.slice().reverse())]; }

export class CityPainter {
  constructor(city) {
    this.city = city; const b = city.bounds, box = (P, x0, z0, x1, z1) => P.rect(x0, z0, x1 - x0, z1 - z0), poly = (P, l) => { l.forEach(([x, z], i) => (i ? P.lineTo(x, z) : P.moveTo(x, z))); P.closePath(); };
    this.reach = b.size / 2 + 1500;
    // ---- blocks and what fills them
    this.zone = { block: new Path2D(), lawn: new Path2D(), park: new Path2D(), yard: new Path2D(), path: new Path2D() };
    for (const q of city.blocks) {
      box(q.zone === 'park' ? this.zone.park : q.lawn ? this.zone.lawn : this.zone.block, q.x0, q.z0, q.x1, q.z1); if (q.asphalt) box(this.zone.yard, ...q.asphalt); for (const r of q.drives || []) box(this.zone.path, ...r);
      if (q.paths || q.zone === 'plaza') { const x = (q.x0 + q.x1) / 2, z = (q.z0 + q.z1) / 2; box(this.zone.path, q.x0, z - 2, q.x1, z + 2); box(this.zone.path, x - 2, q.z0, x + 2, q.z1); }
    }
    const [lx0, lz0, lx1, lz1] = city.lawnRect; box(this.zone.park, lx0, lz0, lx1, lz1);
    // ---- buildings with the shade they throw, trees
    this.roofs = {}; this.shade = new Path2D(); this.trees = new Path2D(); this.count = 0;
    for (const c of city.chunks.values()) for (let a = c.items, i = 0; i < a.length; i += 15) {
      const p = city.protos[a[i]], x = a[i + 1], z = a[i + 3];
      if (p.kind === 'tree') { const r = 2.6 * a[i + 5]; this.trees.moveTo(x + r, z); this.trees.arc(x, z, r, 0, TAU); continue; } if (p.kind !== 'building') continue;
      const s = Math.sin(a[i + 4]), k = Math.cos(a[i + 4]), hw = p.w * a[i + 5] / 2, hd = p.d * a[i + 7] / 2, q = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([u, v]) => [x + u * hw * k + v * hd * s, z - u * hw * s + v * hd * k]), h = Math.min(26, p.h * a[i + 6] * 0.3);
      poly(this.roofs[roofOf(p.tags)] ??= new Path2D(), q); poly(this.shade, hull([...q, ...q.map(([X, Z]) => [X - h * 0.75, Z - h * 0.6])])); this.count++;
    }
    this.lake = new Path2D(); for (let n = 0; n <= 72; n++) { const t = n / 72 * TAU, L = city.lake; let r = L.r; for (let j = 0; j < 6; j++) r /= city.lakeAt(L.x + Math.cos(t) * r, L.z + Math.sin(t) * r); const X = L.x + Math.cos(t) * r, Z = L.z + Math.sin(t) * r; if (n) this.lake.lineTo(X, Z); else this.lake.moveTo(X, Z); }
    // ---- roads
    this.road = { street: new Path2D(), arterial: new Path2D() }; for (const e of city.edges) { const P = this.road[e.kind]; P.moveTo(e.ax, e.az); P.lineTo(e.bx, e.bz); }
    this.ring = new Path2D(); this.under = new Path2D(); let was = 0; for (let i = 0; i <= city.loopN; i += 2) { const j = i % city.loopN, X = city.px[j], Z = city.pz[j]; if (i) this.ring.lineTo(X, Z); else this.ring.moveTo(X, Z); if (city.tunnel[j]) { if (was) this.under.lineTo(X, Z); else this.under.moveTo(X, Z); } was = city.tunnel[j]; }
    this.ground = new Map();
  }

  // the lie of the land as a small picture: sea, plain and hills, lit from the north-west
  relief(C) {
    let g = this.ground.get(C); if (g) return g; const n = 260, R = this.reach, b = this.city.bounds, H = this.heights ??= (() => { const h = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) h[j * n + i] = this.city.land(b.cx - R + (i + 0.5) * 2 * R / n, b.cz - R + (j + 0.5) * 2 * R / n); return h; })();
    g = document.createElement('canvas'); g.width = g.height = n; const x = g.getContext('2d'), D = x.createImageData(n, n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const h = H[j * n + i], e = H[j * n + Math.min(n - 1, i + 1)] - H[j * n + Math.max(0, i - 1)], u = H[Math.min(n - 1, j + 1) * n + i] - H[Math.max(0, j - 1) * n + i], wet = Math.max(0, Math.min(1, (-4.6 - h) / 1.2)), up = Math.max(0, Math.min(1, (h - 6) / 26)), lit = 1 + Math.max(-0.22, Math.min(0.16, (-e - u) * 0.012)), o = (j * n + i) * 4;
      for (let k = 0; k < 3; k++) { const l = (C.land[k] + (C.hill[k] - C.land[k]) * up) * lit; D.data[o + k] = l + (C.sea[k] - l) * wet; } D.data[o + 3] = 255;
    }
    x.putImageData(D, 0, 0); this.ground.set(C, g); return g;
  }

  // view: { x, z: the middle, k: pixels per metre, turn: radians the picture is turned by }
  paint(g, w, h, view, C, { trees = true } = {}) {
    const { k } = view, b = this.city.bounds, R = this.reach, line = (P, m, least, col) => { g.lineWidth = Math.max(m, least / k); g.strokeStyle = col; g.stroke(P); }, fill = (P, col) => { g.fillStyle = col; g.fill(P); };
    g.save(); g.fillStyle = `rgb(${C.sea})`; g.fillRect(0, 0, w, h); g.translate(w / 2, h / 2); if (view.turn) g.rotate(view.turn); g.scale(-k, -k); g.translate(-view.x, -view.z);
    g.imageSmoothingEnabled = true; g.drawImage(this.relief(C), b.cx - R, b.cz - R, 2 * R, 2 * R); g.lineCap = 'round'; g.lineJoin = 'round';
    // pavements are what shows between the streets and the blocks
    { const c = this.city, m = 16; g.fillStyle = C.walk; g.fillRect(c.xs[0] - m, c.zs[0] - m, c.xs.at(-1) - c.xs[0] + 2 * m, c.zs.at(-1) - c.zs[0] + 2 * m); }
    fill(this.zone.block, C.block); fill(this.zone.lawn, C.lawn);
    for (const t of ['street', 'arterial']) line(this.road[t], t === 'street' ? 14.4 : 22.8, t === 'street' ? 1.6 : 2.6, C.edge);
    for (const t of ['street', 'arterial']) line(this.road[t], (t === 'street' ? 14.4 : 22.8) - 1.6 / k, t === 'street' ? 1 : 1.8, t === 'street' ? C.street : C.wide);
    fill(this.zone.park, C.park); fill(this.zone.yard, C.yard); fill(this.zone.path, C.path); fill(this.lake, C.water); line(this.lake, 1, 1, C.shore);
    if (trees && k > 0.45) fill(this.trees, C.tree);
    fill(this.shade, C.shade); for (const t in this.roofs) fill(this.roofs[t], C.roof[t]); if (k > 0.9) for (const t in this.roofs) line(this.roofs[t], 0.5, 0.7, C.shade);
    line(this.ring, 19, 4.2, C.ringEdge); line(this.ring, 19 - 2.4 / k, 2.6, C.ring); g.setLineDash([9, 8]); line(this.under, 19 - 2.4 / k, 2.6, C.ringEdge); g.setLineDash([]);
    g.restore();
  }
  // where a place lies on the picture
  static to(view, w, h, x, z) { const X = (view.x - x) * view.k, Z = (view.z - z) * view.k, t = view.turn || 0, c = Math.cos(t), s = Math.sin(t); return [w / 2 + X * c - Z * s, h / 2 + X * s + Z * c]; }
}

export function route(g, view, w, h, pts, width, col, edge) {
  if (!pts || pts.length < 2) return; g.lineJoin = g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, z], i) => { const [X, Y] = CityPainter.to(view, w, h, x, z); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); });
  g.strokeStyle = edge; g.lineWidth = width + 3; g.stroke(); g.strokeStyle = col; g.lineWidth = width; g.stroke();
}
export function carMark(g, X, Y, yaw, r) { g.save(); g.translate(X, Y); g.rotate(yaw); g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.72, r * 0.8); g.lineTo(0, r * 0.42); g.lineTo(-r * 0.72, r * 0.8); g.closePath(); g.lineWidth = 3; g.strokeStyle = '#ffffff'; g.lineJoin = 'round'; g.stroke(); g.fillStyle = '#c92f22'; g.fill(); g.restore(); }
export function flagMark(g, X, Y) { g.save(); g.translate(X, Y); g.beginPath(); g.arc(0, -13, 8.5, Math.PI * 0.85, Math.PI * 0.15); g.lineTo(0, 0); g.closePath(); g.fillStyle = '#c92f22'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); g.beginPath(); g.arc(0, -13, 3.2, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore(); }
