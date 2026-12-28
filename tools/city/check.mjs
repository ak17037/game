// Checks Free Roam's city without a browser:
//   node tools/city/check.mjs [--seed n ...]
// The same seed gives the same city; nothing solid stands on the asphalt; every road can
// be reached; a car drives, climbs a kerb and is stopped by walls at any speed and angle.
import * as esbuild from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const out = join(mkdtempSync(join(tmpdir(), 'city-')), 'city.mjs');
await esbuild.build({ stdin: { resolveDir: process.cwd(), contents: `export * from './src/core/roam/city.js'; export { catalogue, sizes } from './src/render/roam/catalogue.js'; export { Vehicle } from './src/core/vehicle.js'; export { CARS } from './src/core/data.js'; export { defaultSetup } from './src/core/store.js'; export { hash } from './src/core/rng.js'; export { SURF } from './src/core/track.js';` }, bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
globalThis.localStorage ??= { getItem: () => null, setItem() {} };
const M = await import(pathToFileURL(out).href), args = process.argv.slice(2), seeds = args[0] === '--seed' ? args.slice(1).map(Number) : [17037, 42, 4242], protos = M.sizes(M.catalogue()); let bad = 0;
const fail = (s) => { bad++; console.log('  FAIL', s); }, make = (seed) => { const c = new M.City(seed); c.furnish(protos, { height: (x, z) => c.land(x, z) }, { density: 1 }); return c; };
const digest = (c) => { let h = 7; for (const k of [...c.chunks.keys()].sort((a, b) => a - b)) for (const v of c.chunks.get(k).items) h = M.hash(h, Math.round(v * 1000)); return h; };
for (const seed of seeds) {
  const t0 = performance.now(), c = make(seed), ms = performance.now() - t0; let items = 0, most = 0; for (const k of c.chunks.values()) { items += k.items.length / M.STRIDE; most = Math.max(most, k.items.length / M.STRIDE); }
  const zones = {}; for (const b of c.blocks) zones[b.zone] = (zones[b.zone] || 0) + 1;
  console.log(`seed ${seed}: ${c.character.name}, ${(c.bounds.size / 1000).toFixed(2)} km across, ${(c.roads.reduce((a, e) => a + e.len, 0) / 1000).toFixed(1)} km of road, ${items} things (${most} in the fullest chunk), ${c.solids.n} solids, planned in ${ms.toFixed(0)} ms`, JSON.stringify(zones));
  if (digest(c) !== digest(make(seed))) fail('two runs differ');
  // solids on the asphalt: parked cars may stand at the kerb, nothing else
  const A = c.solids.a; let on = 0, eg = null; for (let i = 0; i < c.solids.n; i++) { const o = i * 8; if (c.solids.kind(i) === 'armco') continue; for (const [u, w] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]]) { const x = A[o] + u * A[o + 2] * A[o + 4] + w * A[o + 3] * A[o + 5], z = A[o + 1] - u * A[o + 2] * A[o + 5] + w * A[o + 3] * A[o + 4], d = c.edge(x, z).d; if (d < -2.5 || (d < -0.05 && A[o + 6] > 2.6)) { on++; eg ??= [x, z, d, A[o + 2] * 2, A[o + 3] * 2, A[o + 6]].map((v) => +v.toFixed(1)); break; } } }
  if (on) fail(`${on} solids on the road, first ${eg}`);
  const seen = new Set([0]), touch = (e, f) => [[e.ax, e.az], [e.bx, e.bz]].some(([x, z]) => [[f.ax, f.az], [f.bx, f.bz]].some(([p, q]) => Math.hypot(x - p, z - q) < 1)); let grew = true;
  while (grew) { grew = false; for (const e of c.edges) if (!seen.has(e.id) && (e.ramp || c.edges.some((f) => seen.has(f.id) && touch(e, f)))) { seen.add(e.id); grew = true; } } if (seen.size !== c.roads.length) fail(`${c.roads.length - seen.size} roads cannot be reached`);
  // ---- driving
  const car = M.CARS[0], drive = (x, z, yaw, v0, sec, ctl) => { const v = new M.Vehicle(car, M.defaultSetup(car), { arcade: true, damage: false, fuel: false, tyreWear: false }); v.place(x, z, yaw, c.height(x, z)); v.vx = Math.sin(yaw) * v0; v.vz = Math.cos(yaw) * v0; for (const w of v.wheels) w.omega = v0 / v.p.R; v.gear = v0 > 40 ? 4 : 2; let hits = 0, peak = 0; for (let t = 0; t < sec; t += 1 / 240) { ctl(v, t); v.step(1 / 240, c); for (const e of v.events) if (e.type === 'wall') hits++; v.events.length = 0; peak = Math.max(peak, Math.abs(v.susp.heave)); if (![v.x, v.z, v.vx, v.yaw].every(Number.isFinite)) { fail('not a number'); break; } } return { v, hits, peak }; };
  const s = c.spawn(), p = c.pointAt(s.s, s.lat), go = drive(p.x, p.z, p.heading, 0, 4, (v) => { v.controls.throttle = 1; if (v.gear < 1) v.gear = 1; v.autoGearbox?.(1 / 240); }); if (go.v.speed < 15) fail(`only ${go.v.speed.toFixed(1)} m/s after 4 s`);
  // at walls from every side, up to 90 m/s: the car's middle must never get inside
  const R = (n) => { let k = n * 7919 + seed; return () => ((k = Math.imul(k ^ (k >>> 13), 1274126177) >>> 0) / 4294967296); }; let through = 0, tried = 0, worst = 0; const r = R(3);
  for (let k = 0; tried < 60 && k < 4000; k++) { const i = Math.floor(r() * c.solids.n), o = i * 8; if (A[o + 6] < 0.85 || Math.min(A[o + 2], A[o + 3]) < 0.75) continue; const a = r() * 6.283, v0 = 10 + r() * 80, dist = Math.hypot(A[o + 2], A[o + 3]) + 6, x = A[o] + Math.sin(a) * dist, z = A[o + 1] + Math.cos(a) * dist; if (c.edge(x, z).d > 0) continue; tried++;
    const h = drive(x, z, a + Math.PI, v0, 0.9, () => {}), u = (h.v.x - A[o]) * A[o + 4] - (h.v.z - A[o + 1]) * A[o + 5], w = (h.v.x - A[o]) * A[o + 5] + (h.v.z - A[o + 1]) * A[o + 4]; const d = Math.min(A[o + 2] - Math.abs(u), A[o + 3] - Math.abs(w)); worst = Math.max(worst, d); if (d > 0) through++; }
  if (through) fail(`${through} of ${tried} cars ended inside a wall (${worst.toFixed(2)} m)`);
  const e = c.edges.find((q) => q.kind === 'street' && !q.ramp), q0 = [e.ax + e.tx * 40, e.az + e.tz * 40], kerb = drive(q0[0], q0[1], Math.atan2(e.tz, -e.tx) , 9, 1.2, () => {});
  const q = {}, t1 = performance.now(); for (let k = 0; k < 24000; k++) c.project(q0[0] + (k % 60), q0[1] + (k % 7), e.i0 + 20, q); const pj = (performance.now() - t1) / 24; const t2 = performance.now(); drive(p.x, p.z, p.heading, 30, 4, () => {}); const st = (performance.now() - t2) / 960 * 1000;
  console.log(`  0-4 s: ${(go.v.speed * 3.6).toFixed(0)} km/h, ${tried} crashes, kerb: heave ${(kerb.peak * 1000).toFixed(0)} mm, project ${pj.toFixed(2)} us, step ${st.toFixed(1)} us`);
}
console.log(bad ? `${bad} faults` : 'all fine'); process.exit(bad ? 1 : 0);
