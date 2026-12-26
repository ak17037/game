// Occlusion culling. Everything here stands on the ground, so "what hides what" can
// be answered with a skyline: for each of 360 directions around the camera, how high
// the things already drawn reach, and how far away they are. Whatever is farther and
// lower in every direction it covers cannot be seen.
//
// It is conservative: buildings count with their solid core only, objects with their
// full size plus the distance the camera may move before the next look (SLACK), so
// something partly visible is never dropped and nothing blinks at an edge.
const BINS = 360, STEP = Math.PI * 2 / BINS;
export const SLACK = 3.4;

export class Horizon {
  constructor() { this.elev = new Float32Array(BINS); this.dist = new Float32Array(BINS); this.x = this.y = this.z = 0; this.on = true; this.boxes = 0; }

  begin(x, y, z) { this.x = x; this.y = y; this.z = z; this.elev.fill(-1e9); this.dist.fill(1e9); this.boxes = 0; }

  // a solid box: centre, half sizes along its own axes, turned by (c, s) = cos, sin of yaw
  box(cx, cz, hw, hd, c, s, top) {
    const rise = top - this.y - 0.4; if (rise < 1) return; const dx = cx - this.x, dz = cz - this.z, d0 = Math.hypot(dx, dz), R = Math.hypot(hw, hd); if (d0 < R + SLACK + 1) return;
    const mid = Math.atan2(dx, dz); let lo = 9, hi = -9, far = 0;
    for (let k = 0; k < 4; k++) { const a = k & 1 ? hw : -hw, b = k & 2 ? hd : -hd, X = dx + a * c + b * s, Z = dz - a * s + b * c, d = Math.hypot(X, Z); let t = Math.atan2(X, Z) - mid; if (t > Math.PI) t -= 6.2831853; else if (t < -Math.PI) t += 6.2831853; if (t < lo) lo = t; if (t > hi) hi = t; if (d > far) far = d; }
    const m = SLACK / (d0 - R); lo += m; hi -= m; if (hi - lo < STEP) return;
    const e = rise / (far + SLACK), i0 = Math.ceil((mid + lo) / STEP), i1 = Math.floor((mid + hi) / STEP) - 1; this.boxes++;
    for (let i = i0; i <= i1; i++) { const k = ((i % BINS) + BINS) % BINS; if (e > this.elev[k]) { this.elev[k] = e; this.dist[k] = far; } }
  }

  // hills: heights sampled along rays
  land(height, reach) {
    for (let k = 0; k < BINS; k += 3) { const a = (k + 1.5) * STEP, sx = Math.sin(a), sz = Math.cos(a); let best = -1e9, at = 0; for (let d = 45; d < reach; d *= 1.34) { const e = (height(this.x + sx * d, this.z + sz * d) - 3.5 - this.y) / d; if (e > best) { best = e; at = d; } } for (let q = 0; q < 3; q++) if (best > this.elev[k + q]) { this.elev[k + q] = best; this.dist[k + q] = at * 1.34; } }
  }

  // is a ball at (x, z), reaching up to top, completely hidden?
  hides(x, z, r, top) {
    if (!this.on) return false; const dx = x - this.x, dz = z - this.z, d = Math.hypot(dx, dz), near = d - r - SLACK; if (near < 14) return false;
    const e = (top - this.y + 0.5) / (top > this.y ? near : d + r), half = Math.asin(Math.min(1, (r + SLACK) / d)), a = Math.atan2(dx, dz), i0 = Math.floor((a - half) / STEP), i1 = Math.floor((a + half) / STEP);
    for (let i = i0; i <= i1; i++) { const k = ((i % BINS) + BINS) % BINS; if (this.elev[k] < e || this.dist[k] > near) return false; }
    return true;
  }
}

// how much of a building's height is a full block: gabled houses up to the eaves,
// towers up to their first setback
export function solidHeight(p) {
  if (p.kind !== 'building') return 0; const t = p.tags || [];
  if (t.includes('landmark') || t.includes('petrol') || t.includes('port')) return 0;
  return t.includes('house') || t.includes('row') || t.includes('villa') || t.includes('farm') ? p.h * 0.5 : t.includes('tower') ? p.h * 0.55 : t.includes('industrial') ? 7.5 : p.h * 0.82;
}
