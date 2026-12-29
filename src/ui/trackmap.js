// 2D circuit drawings for the menus: plan view with sectors, DRS zones,
// corner numbers and pit lane, plus an elevation profile.
import { Track } from '../core/track.js';
import { trackById, getWorldSeed } from '../core/data.js';

const cache = new Map();
export function getTrack(id) {
  const def = trackById(id), key = def.generated ? `${id}:${getWorldSeed()}` : id;
  if (!cache.has(key)) cache.set(key, new Track(def));
  return cache.get(key);
}

const SECTOR_COLORS = ['#ee6a50', '#74b2dd', '#f5b81c'];

// options: { sectors, drs, corners, pit, start, line, mono, width }
export function drawTrackMap(g, track, W, H, o = {}) {
  const b = track.bounds, pad = o.pad ?? 24;
  const scale = Math.min((W - pad * 2) / (b.maxX - b.minX), (H - pad * 2) / (b.maxZ - b.minZ));
  // +x is the driver's left, so mirror x for a true top-down plan with +z up
  const X = (x) => W / 2 - (x - b.cx) * scale;
  const Z = (z) => H / 2 - (z - b.cz) * scale;
  const N = track.N;
  const path = (lat, from = 0, to = N, close = true) => {
    g.beginPath();
    for (let i = from; i <= to; i++) {
      const k = ((i % N) + N) % N;
      const x = X(track.px[k] + track.nx[k] * lat), z = Z(track.pz[k] + track.nz[k] * lat);
      i === from ? g.moveTo(x, z) : g.lineTo(x, z);
    }
    if (close) g.closePath();
  };
  g.lineJoin = 'round'; g.lineCap = 'round';
  const lw = o.width ?? Math.max(3, track.width * scale);
  // pit lane
  if (o.pit) {
    const p = track.pit, i0 = Math.round(track.wrapS(p.entry) / track.ds), n = Math.round((p.exit - p.entry) / track.ds);
    g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = Math.max(1.5, lw * 0.35);
    g.beginPath();
    for (let r = 0; r <= n; r++) {
      const k = (i0 + r) % N, s = p.entry + r * track.ds;
      const fade = Math.min(1, Math.min(s - p.entry, p.exit - s) / 70);
      const lat = -(track.halfW + (Math.abs(p.offset) - track.halfW) * fade);
      const x = X(track.px[k] + track.nx[k] * lat), z = Z(track.pz[k] + track.nz[k] * lat);
      r ? g.lineTo(x, z) : g.moveTo(x, z);
    }
    g.stroke();
  }
  g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = lw + 4; path(0); g.stroke();
  if (o.sectors) {
    for (let s = 0; s < 3; s++) {
      const a = Math.round(track.sectors[s] / track.ds), e = Math.round((s < 2 ? track.sectors[s + 1] : track.length) / track.ds);
      g.strokeStyle = SECTOR_COLORS[s]; g.lineWidth = lw; path(0, a, e, false); g.stroke();
    }
  } else {
    g.strokeStyle = o.mono || '#f3f0e7'; g.lineWidth = lw; path(0); g.stroke();
  }
  if (o.drs) {
    g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = Math.max(1.5, lw * 0.28); g.setLineDash([4, 4]);
    for (const z of track.drsZones) {
      const a = Math.round(z.start / track.ds), len = Math.round(((z.end - z.start + track.length) % track.length) / track.ds);
      path(0, a, a + len, false); g.stroke();
    }
    g.setLineDash([]);
  }
  if (o.line) {
    g.strokeStyle = 'rgba(177,77,255,0.9)'; g.lineWidth = 1.2; g.beginPath();
    for (let i = 0; i <= N; i++) { const k = i % N; const x = X(track.lineX[k]), z = Z(track.lineZ[k]); i ? g.lineTo(x, z) : g.moveTo(x, z); }
    g.stroke();
  }
  if (o.start) {
    const k = 0, L = track.halfW + 6;
    g.strokeStyle = '#fff'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(X(track.px[k] + track.nx[k] * L), Z(track.pz[k] + track.nz[k] * L)); g.lineTo(X(track.px[k] - track.nx[k] * L), Z(track.pz[k] - track.nz[k] * L)); g.stroke();
    // direction arrow
    const a = 8, x0 = X(track.px[a]), z0 = Z(track.pz[a]), x1 = X(track.px[a + 12]), z1 = Z(track.pz[a + 12]);
    const ang = Math.atan2(z1 - z0, x1 - x0);
    g.fillStyle = '#fff'; g.beginPath();
    g.moveTo(x1 + Math.cos(ang) * 6, z1 + Math.sin(ang) * 6);
    g.lineTo(x1 + Math.cos(ang + 2.5) * 6, z1 + Math.sin(ang + 2.5) * 6);
    g.lineTo(x1 + Math.cos(ang - 2.5) * 6, z1 + Math.sin(ang - 2.5) * 6);
    g.fill();
  }
  if (o.corners && track.corners) {
    g.font = '600 11px Bahnschrift, Segoe UI, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const c of track.corners) {
      const k = c.i, side = c.dir === 'L' ? -1 : 1; // label on the outside of the bend
      const off = track.halfW + 26 / scale * 0.9 + 14;
      const x = X(track.px[k] + track.nx[k] * side * off), z = Z(track.pz[k] + track.nz[k] * side * off);
      g.fillStyle = 'rgba(8,9,12,0.85)'; g.beginPath(); g.arc(x, z, 9, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 1; g.stroke();
      g.fillStyle = '#f3f0e7'; g.fillText(String(c.number), x, z + 0.5);
    }
  }
  return { X, Z, scale };
}

export function drawElevation(g, track, W, H) {
  const N = track.N;
  let min = Infinity, max = -Infinity;
  for (let i = 0; i < N; i++) { min = Math.min(min, track.py[i]); max = Math.max(max, track.py[i]); }
  const span = Math.max(4, max - min);
  const pad = { l: 36, r: 10, t: 10, b: 22 };
  const X = (i) => pad.l + (i / N) * (W - pad.l - pad.r);
  const Y = (y) => H - pad.b - ((y - min) / span) * (H - pad.t - pad.b);
  g.clearRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,255,255,0.07)'; g.fillStyle = '#b0b4ae'; g.font = '10px Bahnschrift, sans-serif'; g.lineWidth = 1;
  for (let k = 0; k <= 2; k++) {
    const y = min + (span * k) / 2;
    g.beginPath(); g.moveTo(pad.l, Y(y)); g.lineTo(W - pad.r, Y(y)); g.stroke();
    g.fillText(`${y.toFixed(0)} m`, 2, Y(y) + 3);
  }
  // sector separators
  for (let s = 1; s < 3; s++) { const x = X(track.sectors[s] / track.ds); g.strokeStyle = 'rgba(255,255,255,0.18)'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(x, pad.t); g.lineTo(x, H - pad.b); g.stroke(); g.setLineDash([]); }
  const grad = g.createLinearGradient(0, pad.t, 0, H - pad.b);
  grad.addColorStop(0, 'rgba(255,59,47,0.45)'); grad.addColorStop(1, 'rgba(255,59,47,0)');
  g.beginPath(); g.moveTo(X(0), Y(min));
  for (let i = 0; i < N; i += 2) g.lineTo(X(i), Y(track.py[i]));
  g.lineTo(X(N), Y(min)); g.closePath(); g.fillStyle = grad; g.fill();
  g.beginPath();
  for (let i = 0; i < N; i += 2) i ? g.lineTo(X(i), Y(track.py[i])) : g.moveTo(X(i), Y(track.py[i]));
  g.strokeStyle = '#ee6a50'; g.lineWidth = 2; g.stroke();
  g.fillStyle = '#b0b4ae';
  for (let km = 0; km <= track.length / 1000; km++) g.fillText(`${km} km`, X((km * 1000) / track.ds) - 8, H - 6);
}
