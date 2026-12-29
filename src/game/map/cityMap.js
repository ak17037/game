// The city map of Free Roam: a full-screen road map of everything there is (opened with M, from
// the pause menu or with a click on the small map), and the small map in the corner. Click a
// place to be shown the way there; the way is drawn on both maps.
import { CityPainter, PAPER, NIGHT, route, carMark, flagMark } from './painter.js';
import { Router } from '../../core/roam/route.js';
import { WATER } from '../../core/roam/city.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const KIND = { fuel: ['Fuel', '#1f6f54'], lake: ['Park', '#4f7d35'], centre: ['Downtown', '#3f5566'], harbour: ['Harbour', '#2b6a86'], plaza: ['Plaza', '#7a5a2c'], shops: ['Shops', '#a34d26'], homes: ['Homes', '#8a5a3b'], tunnel: ['Tunnel', '#5d5a53'], sea: ['Seafront', '#2b6a86'] };
// one small sign per kind of place, drawn in a box of 14 by 14
const SIGN = {
  fuel: 'M3 13V2h6v11M2 13h8M4.5 4.5h3M9 6h2.5v4.5a1 1 0 0 0 1.5 0V5L11 3', lake: 'M7 13V8M7 1 3 7h2l-2.500 3h9L9 7h2z', centre: 'M2 13V6h4v7M6 13V1h5v12M8 4h1M8 7h1M8 10h1M1 13h12', harbour: 'M7 4v9M4 6.500h6M2 9c0 3 3 4 5 4s5-1 5-4M7 4a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3', plaza: 'M7 1v3M3 13h8M4.500 13V8h5v5M2 8h10L7 4z', shops: 'M2 6v7h10V6M1 6l1.500-4h9L13 6zM6 13V9h3v4', homes: 'M2 7v6h10V7M1 7l6-5 6 5M6 13V9.500h2V13', tunnel: 'M1.500 13V8a5.500 5.500 0 0 1 11 0v5M5 13V8.500a2 2 0 0 1 4 0V13', sea: 'M1 5c2-2 4-2 6 0s4 2 6 0M1 9c2-2 4-2 6 0s4 2 6 0' };
const signs = {}; const sign = (k) => signs[k] ??= new Path2D(SIGN[k]);
export const signSvg = (k) => `<svg viewBox="0 0 14 14" width="16" height="16" aria-hidden="true"><path d="${SIGN[k]}" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const distance = (m, mph) => (mph ? (m < 160 ? `${Math.round(m * 3.28084 / 50) * 50} ft` : `${(m / 1609.34).toFixed(1)} mi`) : m < 950 ? `${Math.max(10, Math.round(m / 10) * 10)} m` : `${(m / 1000).toFixed(1)} km`);

export class CityMap {
  // o: { city, net, places, name, night, units, car(): vehicle, onChange(), onClose() }
  constructor(o) {
    Object.assign(this, o); this.painter = new CityPainter(o.city); this.router = new Router(o.city, o.net); this.goal = null; this.way = null; this.shown = false; this.mph = o.units === 'mph'; this.colours = o.night ? NIGHT : PAPER;
    // the small map's picture, painted once
    const b = o.city.bounds, k = this.k = 0.8, S = this.size = Math.ceil((b.size + 260) * k), c = this.sheet = document.createElement('canvas'); c.width = c.height = S; this.painter.paint(c.getContext('2d', { willReadFrequently: true }), S, S, { x: b.cx, z: b.cz, k }, this.colours);
    this.build();
  }

  // ------------------------------------------------------------ the way
  setGoal(p) { this.goal = p; this.way = null; this.again = 0; if (p) this.refind(); this.onChange?.(); if (this.shown) this.side(); }
  refind() { const v = this.car(); this.way = this.goal && this.router.find(v.x, v.z, v.yaw, this.goal.x, this.goal.z); }
  // while driving: the way is found anew every second; true on arrival
  drive(dt) {
    if (!this.goal) return false; const v = this.car(), end = this.way?.pts.at(-1), near = (x, z, r) => (v.x - x) ** 2 + (v.z - z) ** 2 < r * r; if (near(this.goal.x, this.goal.z, 30) || (end && near(end[0], end[1], 26))) { this.setGoal(null); return true; }
    this.again -= dt; if (this.again <= 0) { this.again = 1; this.refind(); } return false;
  }
  get left() { return this.way ? distance(this.way.len, this.mph) : ''; }

  // ------------------------------------------------------------ the small map
  // turned so that the way ahead is up; the car sits below the middle
  small(g, w, h, dpr) {
    const v = this.car(), b = this.city.bounds, zoom = clamp(1.05 - v.speed * 0.006, 0.62, 1.05) * dpr, view = { x: v.x + Math.sin(v.yaw) * h * 0.2 / zoom, z: v.z + Math.cos(v.yaw) * h * 0.2 / zoom, k: zoom, turn: v.yaw }, C = this.colours, s = zoom / this.k;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgb(${C.land})`; g.fillRect(0, 0, w, h); g.save(); g.translate(w / 2, h / 2); g.rotate(v.yaw); g.scale(s, s); g.drawImage(this.sheet, -this.size / 2 - (b.cx - view.x) * this.k, -this.size / 2 - (b.cz - view.z) * this.k); g.restore();
    route(g, view, w, h, this.way?.pts, 5 * dpr, '#c92f22', '#ffffff');
    if (this.goal) { let [X, Y] = CityPainter.to(view, w, h, this.goal.x, this.goal.z); const m = 12 * dpr; X = clamp(X, m, w - m); Y = clamp(Y, m + 14 * dpr, h - 4 * dpr); flagMark(g, X, Y); }
    const [X, Y] = CityPainter.to(view, w, h, v.x, v.z); carMark(g, X, Y, 0, 9 * dpr);
    // north
    const a = v.yaw, r = Math.min(w, h) / 2 - 11 * dpr, nx = w / 2 + clamp(Math.sin(a) * w, -w / 2 + 11 * dpr, w / 2 - 11 * dpr), ny = h / 2 - clamp(Math.cos(a) * r * 2, -h / 2 + 11 * dpr, h / 2 - 11 * dpr); g.fillStyle = C.text; g.beginPath(); g.arc(nx, ny, 8 * dpr, 0, 7); g.fill(); g.fillStyle = C.halo; g.font = `700 ${10 * dpr}px Bahnschrift, "Segoe UI", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('N', nx, ny + 0.5);
  }

  // ------------------------------------------------------------ the big map
  build() {
    const el = this.el = document.createElement('section'); el.id = 'cityMap'; el.className = 'citymap'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', `Map of ${this.name}`); el.hidden = true;
    el.innerHTML = `<canvas tabindex="0" aria-label="City map. Arrow keys move it, plus and minus zoom."></canvas>
      <aside class="map-side"><header><h1>${esc(this.name)}</h1><button type="button" class="btn small" data-a="close">Close <kbd>M</kbd></button></header>
        <div class="map-goal" aria-live="polite"></div><h2>Places</h2><ul class="map-list"></ul>
        <p class="map-help">Click anywhere to set a destination. Drag to move, scroll to zoom.</p></aside>
      <div class="map-tools"><button type="button" data-a="in" aria-label="Zoom in">+</button><button type="button" data-a="out" aria-label="Zoom out">−</button><button type="button" data-a="me">My car</button><button type="button" data-a="all">Whole city</button></div><div class="map-tip" hidden></div>`;
    document.body.append(el); this.cv = el.querySelector('canvas'); this.g = this.cv.getContext('2d'); this.tip = el.querySelector('.map-tip'); this.view = { x: 0, z: 0, k: 0.4 }; this.back = document.createElement('canvas');
    el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'close') this.close(); else if (a === 'in') this.zoom(1.5); else if (a === 'out') this.zoom(1 / 1.5); else if (a === 'me') { const v = this.car(); Object.assign(this.view, { x: v.x, z: v.z, k: Math.max(1.1, this.view.k) }); this.draw(); } else if (a === 'all') this.fit(); else if (a === 'clear') this.setGoal(null), this.draw(); else if (a === 'go') this.close(); const li = e.target.closest('[data-place]'); if (li) { const p = this.places.list[+li.dataset.place]; this.setGoal({ x: p.x, z: p.z, name: p.name }); this.show(p); } });
    const cv = this.cv, at = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; let held = null;
    cv.addEventListener('pointerdown', (e) => { if (e.button) return; cv.setPointerCapture(e.pointerId); held = { p: at(e), x: this.view.x, z: this.view.z, moved: false }; });
    cv.addEventListener('pointermove', (e) => { const p = at(e); if (held) { const dx = p[0] - held.p[0], dy = p[1] - held.p[1]; if (Math.hypot(dx, dy) > 4) held.moved = true; if (held.moved) { this.view.x = held.x + dx / this.view.k; this.view.z = held.z + dy / this.view.k; this.hint(null); this.draw(); } } else this.hint(p); });
    cv.addEventListener('pointerup', (e) => { if (held && !held.moved) this.pick(...at(e)); held = null; }); cv.addEventListener('pointercancel', () => { held = null; }); cv.addEventListener('pointerleave', () => this.hint(null));
    cv.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(Math.exp(-e.deltaY * 0.0015), at(e)); }, { passive: false });
    window.addEventListener('resize', () => { if (this.shown) this.draw(); });
    window.addEventListener('keydown', (e) => { if (!this.shown) return; const step = 90 / this.view.k, V = this.view, k = e.code; if (k === 'KeyM' || k === 'Escape') { if (!e.repeat) this.close(); } else if (k === 'ArrowLeft' || k === 'KeyA') V.x += step; else if (k === 'ArrowRight' || k === 'KeyD') V.x -= step; else if (k === 'ArrowUp' || k === 'KeyW') V.z += step; else if (k === 'ArrowDown' || k === 'KeyS') V.z -= step; else if (e.key === '+' || e.key === '=') return this.zoom(1.3); else if (e.key === '-') return this.zoom(1 / 1.3); else { if (k !== 'Tab' && k !== 'Enter' && k !== 'Space') e.stopImmediatePropagation(); return; } e.preventDefault(); e.stopImmediatePropagation(); if (this.shown) this.draw(); }, true);
  }
  open() { this.shown = true; this.el.hidden = false; this.goal && this.refind(); this.fit(); this.side(); this.cv.focus({ preventScroll: true }); }
  close() { if (!this.shown) return; this.shown = false; this.el.hidden = true; this.onClose?.(); }
  get w() { return this.cv.clientWidth; } get h() { return this.cv.clientHeight; }
  // the part of the picture the list does not cover
  get free() { const s = this.el.querySelector('.map-side').getBoundingClientRect(); return s.width < this.w * 0.6 ? s.right : 0; }
  fit() { const b = this.city.bounds, f = this.free, k = Math.min((this.w - f - 40) / (b.size + 120), (this.h - 40) / (b.size + 120)); Object.assign(this.view, { k, x: b.cx + f / 2 / k, z: b.cz }); this.least = k * 0.8; this.draw(); }
  show(p) { const v = this.car(), f = this.free, k = clamp(Math.min((this.w - f) / (Math.abs(p.x - v.x) + 260), this.h / (Math.abs(p.z - v.z) + 260)), this.least, 1.6); Object.assign(this.view, { k, x: (p.x + v.x) / 2 + f / 2 / k, z: (p.z + v.z) / 2 }); this.draw(); }
  zoom(f, at = [(this.w + this.free) / 2, this.h / 2]) { const V = this.view, k = clamp(V.k * f, this.least || 0.1, 4), x = V.x - (at[0] - this.w / 2) / V.k, z = V.z - (at[1] - this.h / 2) / V.k; V.k = k; V.x = x + (at[0] - this.w / 2) / k; V.z = z + (at[1] - this.h / 2) / k; this.draw(); }
  world(X, Y) { const V = this.view; return [V.x - (X - this.w / 2) / V.k, V.z - (Y - this.h / 2) / V.k]; }

  placeAt(X, Y) { let best = null, d = 16; for (const p of this.places.list) { const [a, b] = CityPainter.to(this.view, this.w, this.h, p.x, p.z), q = Math.hypot(a - X, b - Y); if (q < d) { d = q; best = p; } } return best; }
  nameOf(x, z) { const q = this.city.project(x, z, -1, {}); return `${this.places.street(q.i)}, ${this.places.district(x, z)}`; }
  pick(X, Y) { const p = this.placeAt(X, Y); if (this.goal) { const [a, b] = CityPainter.to(this.view, this.w, this.h, this.goal.x, this.goal.z); if (Math.hypot(a - X, b - 10 - Y) < 15) { this.setGoal(null); this.draw(); return; } } const [x, z] = p ? [p.x, p.z] : this.world(X, Y); if (this.city.land(x, z) < WATER + 0.4) { this.note = 'That is open water. Pick a place on land.'; this.side(); return; } this.setGoal({ x, z, name: p ? p.name : this.nameOf(x, z) }); this.draw(); }
  hint(p) {
    const T = this.tip; if (!p) { T.hidden = true; return; } const s = this.placeAt(...p), [x, z] = this.world(...p); let t = s?.name; if (!t) { const b = this.city.bounds; if (Math.abs(x - b.cx) < b.size / 2 + 200 && Math.abs(z - b.cz) < b.size / 2 + 200) { const q = this.city.project(x, z, -1, {}); if (Math.abs(q.lat) < this.city.half[q.i] + 6) t = this.places.street(q.i); else if (this.city.land(x, z) > WATER) t = this.places.district(x, z); } }
    T.hidden = !t; if (t) { T.textContent = t; T.style.transform = `translate(${Math.round(Math.min(p[0] + 14, this.w - 200))}px, ${Math.round(p[1] + 14)}px)`; }
  }
  side() {
    const v = this.car(), G = this.el.querySelector('.map-goal'); G.innerHTML = this.goal ? `<b>${esc(this.goal.name)}</b><span>${this.way ? `${this.left} by road` : 'No road leads there'}</span><div><button type="button" class="btn primary small" data-a="go">Drive there</button><button type="button" class="btn small" data-a="clear">Clear</button></div>` : `<span>${esc(this.note || `You are on ${this.nameOf(v.x, v.z)}.`)}</span>`; this.note = '';
    const L = this.places.list.map((p, i) => [Math.hypot(p.x - v.x, p.z - v.z), p, i]).sort((a, b) => a[0] - b[0]); this.el.querySelector('.map-list').innerHTML = L.map(([d, p, i]) => `<li><button type="button" data-place="${i}" class="${this.goal && this.goal.x === p.x && this.goal.z === p.z ? 'on' : ''}"><i style="background:${KIND[p.kind][1]}">${signSvg(p.kind)}</i><span>${esc(p.name)}</span><em>${distance(d, this.mph)}</em></button></li>`).join('');
  }

  // Painting every building takes some 45 ms. While the map moves, a picture of the whole city
  // painted beforehand is moved instead; the sharp one follows as soon as it rests.
  draw() { clearTimeout(this.rest); this.rest = setTimeout(() => { if (this.shown) this.render(); }, this.over ? 110 : 0); if (this.asked || !this.over) return; this.asked = true; requestAnimationFrame(() => { this.asked = false; if (this.shown) this.render(true); }); }
  render(moving = false) {
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = this.w, h = this.h, cv = this.cv, g = this.g, V = this.view, C = this.paper || PAPER, at = (x, z) => CityPainter.to(V, w, h, x, z); if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); const b = this.city.bounds, S = 1800, R = b.size + 700; if (!this.over) { this.over = document.createElement('canvas'); this.over.width = this.over.height = S; this.painter.paint(this.over.getContext('2d'), S, S, { x: b.cx, z: b.cz, k: S / R }, C); }
    if (moving) { const [X, Y] = at(b.cx + R / 2, b.cz + R / 2), L = R * V.k; g.fillStyle = `rgb(${C.land})`; g.fillRect(0, 0, w, h); g.drawImage(this.over, X, Y, L, L); } else this.painter.paint(g, w, h, V, C); route(g, V, w, h, this.way?.pts, 5, '#c92f22', '#ffffff'); this.labels(g, w, h, V, C, at);
    if (this.way && this.goal) { const a = at(...this.way.pts.at(-1)), b = at(this.goal.x, this.goal.z); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 6) { g.setLineDash([2, 6]); g.lineCap = 'round'; g.lineWidth = 4; g.strokeStyle = '#c92f22'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.setLineDash([]); } }
    for (const p of this.places.list) { const [X, Y] = at(p.x, p.z); if (X < -20 || Y < -20 || X > w + 20 || Y > h + 20) continue; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(X - 12, Y - 12, 24, 24, 4); g.fill(); g.fillStyle = KIND[p.kind][1]; g.beginPath(); g.roundRect(X - 10.5, Y - 10.5, 21, 21, 3); g.fill(); g.save(); g.translate(X - 7, Y - 7); g.strokeStyle = '#fff'; g.lineWidth = 1.4; g.lineCap = g.lineJoin = 'round'; g.stroke(sign(p.kind)); g.restore(); }
    if (this.goal) flagMark(g, ...at(this.goal.x, this.goal.z)); const v = this.car(); carMark(g, ...at(v.x, v.z), -v.yaw, 12);
    // a scale bar
    const m = [50, 100, 200, 500, 1000].find((q) => q * V.k > 70) || 1000, L = m * V.k, X = w - 24 - L, Y = h - 24; g.fillStyle = C.halo; g.fillRect(X - 10, Y - 22, L + 20, 32); g.strokeStyle = C.text; g.lineWidth = 2; g.lineCap = 'butt'; g.beginPath(); g.moveTo(X, Y - 5); g.lineTo(X, Y); g.lineTo(X + L, Y); g.lineTo(X + L, Y - 5); g.stroke(); g.fillStyle = C.text; g.font = '600 12px Bahnschrift, "Segoe UI", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(m < 1000 ? `${m} m` : '1 km', X + L / 2, Y - 8);
  }
  // names of streets and districts, none on top of another
  labels(g, w, h, V, C, at) {
    const used = [], fits = (X, Y, a, b) => { if (X + a < 0 || Y + b < 0 || X - a > w || Y - b > h) return false; for (const u of used) if (Math.abs(u[0] - X) < u[2] + a && Math.abs(u[1] - Y) < u[3] + b) return false; used.push([X, Y, a, b]); return true; }, F = 'Bahnschrift, "Segoe UI", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    for (const p of this.places.list) { const [X, Y] = at(p.x, p.z); used.push([X, Y, 14, 14]); }
    const write = (t, X, Y, turn, col) => { g.save(); g.translate(X, Y); if (turn) g.rotate(-Math.PI / 2); g.lineWidth = 4; g.strokeStyle = C.halo; g.strokeText(t, 0, 0); g.fillStyle = col; g.fillText(t, 0, 0); g.restore(); };
    const c = this.city, seen = {}, size = V.k > 0.9 ? 17 : 14; g.font = `700 ${size}px ${F}`; for (const d of this.places.districts.slice().sort((p, q) => q.size - p.size)) { if (V.k < 0.5 && (d.size < 2 || (seen[d.zone] = (seen[d.zone] || 0) + 1) > 2)) continue; const [X, Y] = at(d.x, d.z), a = g.measureText(d.name).width / 2 + 6; if (fits(X, Y, a, size)) write(d.name, X, Y, false, C.text); }
    g.font = `500 12px ${F}`; const every = 520, ends = [[c.zs[0], c.zs.at(-1)], [c.xs[0], c.xs.at(-1)]]; this.places.streets.forEach((names, dir) => names.forEach((name, i) => { const wide = (dir ? c.wideZ : c.wideX)[i]; if (V.k < (wide ? 0.32 : 0.62)) return; const along = (dir ? c.xs : c.zs), a = g.measureText(name).width / 2 + 5, n = Math.max(1, Math.round((ends[dir][1] - ends[dir][0]) * V.k / every)); for (let q = 0; q < n; q++) { const s = Math.min(along.length - 2, Math.round((q + 0.5) / n * (along.length - 1) + (i % 2) * 0.5)), t = (along[s] + along[s + 1]) / 2; if (!c.open(dir, i, s)) continue; const [X, Y] = dir ? at(t, c.zs[i]) : at(c.xs[i], t); if (dir ? fits(X, Y, a, 8) : fits(X, Y, 8, a)) write(name, X, Y, !dir, C.soft); } }));
    if (V.k > 0.2) for (const [x, z, turn] of [[c.bounds.cx - 500, c.ring.z1, 0], [c.ring.x1, c.bounds.cz + 200, 1], [c.ring.x0, c.bounds.cz - 200, 1], [c.bounds.cx + 480, c.ring.z0, 0]]) { const [X, Y] = at(x, z); if (turn ? fits(X, Y, 9, 48) : fits(X, Y, 48, 9)) write('Ring Highway', X, Y, turn, C.text); }
  }
}
