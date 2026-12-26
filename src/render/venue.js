// Sections of the buildings that belong to the circuit: where they stand and whether
// they fit. A section that would touch another part of the track is left out.
export const PIT = { unit: 18.5, count: 16 };
function fits(track, s, lat, x0, x1, half, margin) {
  const c = track.pointAt(s, lat), sn = Math.sin(c.heading), cs = Math.cos(c.heading), N = track.N, here = track.wrapS(s);
  for (const z of [-half, 0, half]) for (const x of [x0, (x0 + x1) / 2, x1]) {
    const X = c.x + x * cs + z * sn, Z = c.z - x * sn + z * cs;
    for (let i = 0; i < N; i++) {
      const dx = X - track.px[i], dz = Z - track.pz[i], d2 = dx * dx + dz * dz; if (d2 > 3600) continue;
      let away = Math.abs(i * track.ds - here); away = Math.min(away, track.length - away);
      // the stretch it stands beside may come as close as designed; anywhere else keeps the full width clear
      const lim = away < 40 ? track.halfW + margin : Math.max(track.barL[i], track.barR[i]) + 1;
      if (d2 < lim * lim) return false;
    }
  }
  return true;
}
export function pitUnits(track) {
  const pit = track.pit, mid = (pit.entry + pit.exit) / 2 + 10, out = [];
  for (let k = 0; k < PIT.count; k++) {
    const s = mid + (k - (PIT.count - 1) / 2) * PIT.unit, lat = -(track.halfW + 16.5), half = PIT.unit / 2;
    if (!fits(track, s, lat, 3, -19, half, 8)) continue;
    // length of the wall line between the two joints, plus the gap a bend opens
    const a = track.pointAt(s - half, lat - 16), b = track.pointAt(s + half, lat - 16), c = track.pointAt(s - half, lat), d = track.pointAt(s + half, lat);
    out.push({ s, extra: Math.max(0.05, Math.max(Math.hypot(a.x - b.x, a.z - b.z), Math.hypot(c.x - d.x, c.z - d.z)) - PIT.unit + 0.2) });
  }
  return out;
}
export function standUnits(track) {
  const out = [], len = 17.5;
  for (const s0 of [-130, -45, 40, 125]) for (let k = 0; k < 4; k++) {
    const s = s0 + (k - 1.5) * len, i = track.wrap(Math.round(track.wrapS(s) / track.ds)), lat = track.barL[i] + 5;
    if (!fits(track, s, lat, 0, 15, len / 2, 3)) continue;
    const a = track.pointAt(s - len / 2, lat), b = track.pointAt(s + len / 2, lat), c = track.pointAt(s - len / 2, lat + 13), d = track.pointAt(s + len / 2, lat + 13);
    out.push({ s, lat, k: out.length, len: Math.max(len, Math.hypot(a.x - b.x, a.z - b.z), Math.hypot(c.x - d.x, c.z - d.z)) + 0.1 });
  }
  return out;
}
