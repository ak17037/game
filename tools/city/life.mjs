// Checks the traffic and the people of Free Roam without a browser:
//   node tools/city/life.mjs [--seed n ...]
// Lets a busy city run for some minutes and looks for what must not happen: cars driving
// into each other or standing for ever, cars that jump the lights, people walking through
// walls or under cars, a player's car that passes through people instead of hitting them.
import * as esbuild from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const out = join(mkdtempSync(join(tmpdir(), 'life-')), 'life.mjs');
await esbuild.build({ stdin: { resolveDir: process.cwd(), contents: `export * from './src/core/roam/city.js'; export { catalogue, sizes } from './src/render/roam/catalogue.js'; export { Vehicle } from './src/core/vehicle.js'; export { obb } from './src/core/race.js'; export { CARS } from './src/core/data.js'; export { defaultSetup } from './src/core/store.js'; export { Network } from './src/core/roam/life/network.js'; export { Traffic } from './src/core/roam/life/traffic.js'; export { Walkers } from './src/core/roam/life/walkers.js';` }, bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
globalThis.localStorage ??= { getItem: () => null, setItem() {} };
const M = await import(pathToFileURL(out).href), args = process.argv.slice(2), seeds = args[0] === '--seed' ? args.slice(1).map(Number) : [17037, 42], protos = M.sizes(M.catalogue()); let bad = 0; const fail = (s) => { bad++; console.log('  FAIL', s); };
const DT = 1 / 60, blind = () => false;
for (const seed of seeds) {
  const c = new M.City(seed); c.furnish(protos, { height: (x, z) => c.land(x, z) }, { density: 1 }); let t0 = performance.now(); const net = new M.Network(c); console.log(`seed ${seed}: ${net.nodes.length} junctions, ${net.lanes.length} lanes, ${net.feet.length} crossing heads, network in ${(performance.now() - t0).toFixed(0)} ms`);
  const core = c.blocks.filter((b) => b.zone === 'downtown'), cx = core.reduce((a, b) => a + b.x0, 0) / core.length, cz = core.reduce((a, b) => a + b.z0, 0) / core.length;
  // ---- pavements lead round what stands on them
  let tight = 0, len = 0; const o = {}; t0 = performance.now(); let ways = 0; for (const W of net.walks) for (const k in W.sides || {}) { const w = W.sides[k]; ways++; len += w.len; } const probe = new M.Walkers(net, { cars: [], close: [], net }, { count: 0, reach: 1 }); for (const W of net.walks) for (const k in W.sides || {}) { const w = W.sides[k]; for (let s = 0; s <= w.len; s += 1) { net.step(w, s, o); if (!probe.open(o.x, o.z)) tight++; } } console.log(`  ${(len / 1000).toFixed(1)} km of pavement, ${tight} m of it blocked (${((performance.now() - t0) / ways).toFixed(2)} ms per side)`); if (tight > len * 0.006) fail('people walk into things');
  // ---- five minutes downtown, nobody watching, the player's car parked out of the way
  const T = new M.Traffic(net, { count: 48, reach: 200 }), P = new M.Walkers(net, T, { count: 60, reach: 110 }); T.populate(cx, cz, blind, true); P.populate(cx, cz, blind, true); const n0 = T.driving, far = { x: cx, z: cz + 4000, vx: 0, vz: 0, yaw: 0, car: { dims: { length: 4.5, width: 2 } } };
  let hits = new Set(), red = 0, stood = 0, most = 0, spent = 0, worst = 0, under = 0, moved = 0, turns = 0, walked = 0, crossed = 0; const past = new Set(), idle = new Map(), where = new Map(), wx = new Map(); T.player = null;
  for (let t = 0; t < 300; t += DT) {
    const a = performance.now(); T.populate(cx, cz, blind, false); P.populate(cx, cz, blind, false); T.update(DT, null, () => true); P.update(DT, null, () => true, T.scare); T.scare.length = 0; const ms = performance.now() - a; spent += ms; if (t > 5) worst = Math.max(worst, ms);
    const on = T.cars.filter((k) => k.on); for (const k of on) { const w = where.get(k); if (w !== k.seg) { if (w?.lane && !k.seg.lane) turns++; where.set(k, k.seg); } { const g = k.seg, over = g.lane && k.s + k.M.length / 2 > g.len - g.stop + 1; if (over && !past.has(k) && g.to.type === 'light' && net.phase(g.to, g.axis, T.time) > 19 + 2.6 + 1.6) red++; if (over) past.add(k); else past.delete(k); } moved += k.v * DT; const q = k.v < 0.1 ? (idle.get(k) || 0) + DT : 0; idle.set(k, q); if (q > 128) stood++; most = Math.max(most, q); }
    if (Math.round(t / DT) % 6 === 0) for (let i = 0; i < on.length; i++) for (let j = i + 1; j < on.length; j++) if ((on[i].x - on[j].x) ** 2 + (on[i].z - on[j].z) ** 2 < 49 && M.obb(on[i], on[j])) hits.add(`${on[i].id}-${on[j].id}@${Math.round(on[i].x)},${Math.round(on[i].z)} ${on[i].seg.lane ? on[i].seg.kind : on[i].seg.way}/${on[j].seg.lane ? on[j].seg.kind : on[j].seg.way} ${on[i].seg.to?.type} ${on[i].seg.node?.type || ''}`);
    for (const p of P.people) if (p.on) { walked += p.v * DT; const w = wx.get(p); if (w !== p.way) { if (p.way.kind === 'cross') crossed++; wx.set(p, p.way); } if (p.way.kind === 'cross' && p.state === 'walk') for (const k of on) { const dx = p.x - k.x, dz = p.z - k.z; if (dx * dx + dz * dz > 16) continue; const f = Math.abs(dx * Math.sin(k.yaw) + dz * Math.cos(k.yaw)), l = Math.abs(dx * Math.cos(k.yaw) - dz * Math.sin(k.yaw)); if (f < k.M.length / 2 && l < k.M.width / 2) under++; } }
  }
  console.log(`  5 min: ${n0} cars, mean ${(moved / 300 / n0 * 3.6).toFixed(0)} km/h, ${turns} junctions crossed, longest halt ${most.toFixed(0)} s; ${P.walking} people, ${crossed} went over a crossing, ${(walked / 1000).toFixed(1)} km walked; ${(spent / 18000).toFixed(3)} ms a frame, worst ${worst.toFixed(1)}`);
  if (hits.size) { console.log('   ', [...hits].slice(0, 12).join(' | ')); if (hits.size > 2) fail(`${hits.size} pairs of cars touched`); } if (red > 2) fail(`${red} went through a red light`); if (stood) fail('cars stand for ever'); if (under > 3) fail(`${under} frames with a car over a pedestrian`);
  // ---- the player parks in a lane, crawls, or drives with the others, by the rules: nobody may run into it
  for (const [name, speed] of [['parked in a lane', 0], ['crawling at 15 km/h', 4.2], ['driving at 40 km/h', 11]]) {
    const T2 = new M.Traffic(new M.Network(c), { count: 60, reach: 170 }), ghost = T2.cars[0], car = { length: 4.5, width: 2 }, me = { x: 0, z: 0, yaw: 0, vx: 0, vz: 0, car: { dims: car } }; T2.populate(cx, cz, blind, true); let hit = 0, on = new Set(), passed = 0, eg = '';
    // it borrows the path of one of the cars, so that it goes where cars go
    ghost.M = { ...ghost.M, ...car }; for (let t = 0; t < 120; t += DT) {
      ghost.zeal = speed / 11; if (!speed) { if (ghost.seg) T2.drop(ghost); if (!t) { const l = T2.net.lanes.filter((q) => q.kind === 'arterial').sort((a, b) => Math.hypot(a.mx - cx, a.mz - cz) - Math.hypot(b.mx - cx, b.mz - cz))[0], p = T2.net.place(l, l.len * 0.55, {}); Object.assign(ghost, p, { vx: 0, vz: 0 }); T2.makeRoom(p.x, p.z); } }
      me.x = ghost.x; me.z = ghost.z; me.yaw = ghost.yaw; me.vx = ghost.vx; me.vz = ghost.vz; T2.populate(me.x, me.z, blind, false); if (!speed) { const { x, z, yaw } = me; if (ghost.seg) T2.drop(ghost); Object.assign(ghost, { x, z, yaw }); } T2.update(DT, t > 6 ? me : null, () => true); if (!speed) { ghost.vx = ghost.vz = 0; }
      if (t > 8) for (const k of T2.cars) if (k !== ghost && k.on && !on.has(k) && (k.x - me.x) ** 2 + (k.z - me.z) ** 2 < 40 && M.obb(me, k)) { on.add(k); hit++; eg ||= `${k.seg.lane ? k.seg.kind : k.seg.way} v ${k.v.toFixed(1)} off ${k.off.toFixed(1)}`; } if (T2.cars.some((k) => k.passing === me)) passed++;
    }
    console.log(`  player ${name}: ${hit} cars ran into it ${eg}${speed ? '' : `, going round it for ${(passed * DT).toFixed(0)} s`}`); if (hit > 1) fail('traffic hits the player'); if (!speed && !passed) fail('nobody drives round a parked player');
  }
  { // ---- a nudge at the lights, and the player stays bumper to bumper: the other one must still get away
    const T3 = new M.Traffic(new M.Network(c), { count: 40, reach: 170 }), car = M.CARS[0], v = new M.Vehicle(car, M.defaultSetup(car), { arcade: true, damage: false, fuel: false, tyreWear: false }), ev = []; T3.populate(cx, cz, blind, true); for (let t = 0; t < 6; t += DT) T3.update(DT, null, () => true);
    const k = T3.cars.find((q) => q.on && q.seg.lane && q.seg.kind !== 'highway' && q.s > 25 && q.seg.len - q.s > 40), d = (k.M.length + car.dims.length) / 2 + 0.4, x = k.x - Math.sin(k.yaw) * d, z = k.z - Math.cos(k.yaw) * d; k.v = 0; k.vx = k.vz = 0; v.place(x, z, k.yaw, c.height(x, z)); v.vx = Math.sin(k.yaw) * 3; v.vz = Math.cos(k.yaw) * 3; k.zeal = 0; let away = 0;
    for (let t = 0; t < 60 && !away; t += DT) { if (t > 1) k.zeal = 1; T3.update(DT, v, () => true); for (let q = 0; q < 4; q++) { v.controls.throttle = 0; v.controls.brake = ev.length ? 1 : 0; v.step(1 / 240, c); T3.physics(1 / 240, v, ev); v.events.length = 0; } if (Math.hypot(k.x - v.x, k.z - v.z) > 14) away = t; }
    console.log(`  nudged from behind (${ev.length} contacts): ${away ? `drove off after ${away.toFixed(0)} s` : 'never drove off'}`); if (!away || !ev.length) fail("a nudged car stays for ever, or was never touched");
  }
  // ---- the player ploughs through at speed, along streets and pavements
  { const car = M.CARS[0], v = new M.Vehicle(car, M.defaultSetup(car), { arcade: true, damage: false, fuel: false, tyreWear: false }); let ran = 0, crash = 0, wrecks = 0, back = 0; const near = { x: 0, z: 0 }, ev = []; const roads = c.edges.filter((e) => !e.ramp && Math.hypot((e.ax + e.bx) / 2 - cx, (e.az + e.bz) / 2 - cz) < 150);
    for (let k = 0; k < 24; k++) { const e = roads[(k * 7) % roads.length], lat = [-2, 2, -(e.half + 1.9), e.half + 1.9][k % 4], x = e.ax + e.tx * 14 + e.tz * lat, z = e.az + e.tz * 14 - e.tx * lat, yaw = Math.atan2(e.tx, e.tz), v0 = 10 + (k % 5) * 8; v.place(x, z, yaw, c.height(x, z)); v.vx = Math.sin(yaw) * v0; v.vz = Math.cos(yaw) * v0; for (const w of v.wheels) w.omega = v0 / v.p.R; T.player = v;
      for (let t = 0; t < 3.5; t += DT) { T.populate(v.x, v.z, () => false, false); T.update(DT, v, () => true); P.update(DT, v, () => true, T.scare); T.scare.length = 0; for (let q = 0; q < 4; q++) { v.step(1 / 240, c); T.physics(1 / 240, v, ev); v.events.length = 0; } for (const p of P.people) if (p.on && !p.body) { const dx = p.x - v.x, dz = p.z - v.z, f = Math.abs(dx * Math.sin(v.yaw) + dz * Math.cos(v.yaw)), l = Math.abs(dx * Math.cos(v.yaw) - dz * Math.sin(v.yaw)); if (f < car.dims.length / 2 - 0.35 - Math.hypot(v.vx, v.vz) * DT && l < car.dims.width / 2 - 0.1) ran++; } if (![v.x, v.z, v.vx].every(Number.isFinite)) { fail('not a number'); break; } } crash += ev.length; ev.length = 0; }
    wrecks = T.cars.filter((k) => k.on && k.state !== 'drive').length; T.player = null; for (let t = 0; t < 40; t += DT) T.update(DT, null, () => true); back = T.cars.filter((k) => k.on && k.state !== 'drive').length; for (const k of T.cars) if (![k.x, k.z, k.yaw, k.v].every(Number.isFinite)) fail('a car is nowhere'); for (const p of P.people) if (p.on && ![p.x, p.z, p.y, p.yaw].every(Number.isFinite)) fail('a person is nowhere');
    console.log(`  24 runs by the player: ${crash} contacts, ${wrecks} cars knocked out, ${back} still standing 40 s later, ${P.falls || 0} people knocked over, ${ran} frames inside somebody standing`); if (ran > 12) fail('the car goes through people'); if (!P.falls) fail('nobody is ever hit'); }

}

console.log(bad ? `${bad} faults` : 'all fine'); process.exit(bad ? 1 : 0);
