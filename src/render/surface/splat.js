// What the open ground beside the circuit is made of, seen from above, one spot per metre:
// R bare earth, G gravel, B concrete; turf is what is left. Drawn from the track itself:
// verges are worn where cars run wide, a gravel strip lies along the barriers, and
// marshals' and pit areas are paved. The material breaks the borders up with the height
// of the scans, so the coarse map never shows.
import * as THREE from 'three';
import { SURF } from '../../core/track.js';

export function buildSplat(track, px = 1024) {
  const b = track.bounds, size = Math.max(b.maxX - b.minX, b.maxZ - b.minZ) + 160, x0 = b.cx - size / 2, z0 = b.cz - size / 2, S = px / size, data = new Uint8Array(px * px * 4);
  const put = (x, z, c, v) => { const i = Math.floor((x - x0) * S), j = Math.floor((z - z0) * S); if (i < 0 || j < 0 || i >= px || j >= px) return; const k = (j * px + i) * 4 + c; if (data[k] < v) data[k] = v; };
  const hw = track.halfW, step = Math.min(0.8, 0.6 / S), pit = track.pit, N = track.N;
  for (let i = 0; i < N; i++) {
    if (track.tunnel[i]) continue;
    // cars run wide on the way out of a corner: look back along the lap
    let wide = 0; for (let q = 0; q < 24; q++) { const c = track.curv[track.wrap(i - q)]; if (Math.abs(c) > Math.abs(wide)) wide = c * (1 - q / 40); }
    const n = Math.max(1, Math.ceil(track.ds / step)), j = track.wrap(i + 1);
    for (const side of [1, -1]) {
      const bar = (side > 0 ? track.barL : track.barR)[i], run = (side > 0 ? track.runL : track.runR)[i]; if (run === SURF.RUNOFF) continue;
      const out = Math.min(1, Math.abs(wide) * 55) * (Math.sign(wide) === -side ? 1 : 0.35), worn = 1.2 + out * 3.2;
      for (let l = 1.2; l < bar - hw + 5; l += step) {
        const past = l - 1.6, atWall = bar - hw - l, dirt = Math.max(0, 1 - past / worn) * (0.45 + 0.5 * out), gravel = atWall < 2.2 ? Math.min(1, (2.2 - atWall) / 1.4) * (atWall < -3.4 ? 0.4 : 0.85) : 0;
        for (let q = 0; q < n; q++) { const f = q / n, lat = side * (hw + l), x = track.px[i] * (1 - f) + track.px[j] * f + track.nx[i] * lat, z = track.pz[i] * (1 - f) + track.pz[j] * f + track.nz[i] * lat; put(x, z, 0, dirt * 255); put(x, z, 1, gravel * 255); }
      }
    }
  }
  for (let s = pit.entry; s < pit.exit; s += step) for (let l = hw + 1.5; l < hw + 36; l += step) { const p = track.pointAt(track.wrapS(s), -l); put(p.x, p.z, 2, 255 * Math.min(1, Math.min(s - pit.entry, pit.exit - s) / 25)); }
  const t = new THREE.DataTexture(data, px, px, THREE.RGBAFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; t.name = 'ground-splat';
  return { map: t, rect: new THREE.Vector4(x0, z0, 1 / size, 0) };
}
