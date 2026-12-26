// Checks generated worlds without a browser:
//   node tools/world/check.mjs [track ...] [--seed n ...]
// Same seed twice gives the same world; nothing stands on the road, inside a tunnel,
// in the air or in the water; changing the vegetation density leaves the streets alone.
import * as esbuild from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const out = join(mkdtempSync(join(tmpdir(), 'world-')), 'world.mjs');
await esbuild.build({
  stdin: { resolveDir: process.cwd(), contents: `
    export { Track } from './src/core/track.js'; export { trackById, setWorldSeed } from './src/core/data.js'; export { cityCharacter } from './src/core/seed.js'; export { hash } from './src/core/rng.js';
    export { GroundGrid } from './src/render/scenery/ground.js'; export { Layout } from './src/render/scenery/layout.js'; export { Expander } from './src/render/scenery/expand.js'; export { planWater } from './src/render/water/plan.js'; export { TunnelLand } from './src/render/structures/land.js';
    export { sceneryBudget, CHUNK, GRASS_CHUNK } from './src/render/scenery/config.js'; export { buildingPrototypes } from './src/render/scenery/buildings.js'; export { treePrototypes, plantPrototypes } from './src/render/scenery/vegetation.js'; export { streetPrototypes } from './src/render/scenery/street.js'; export { naturePrototypes } from './src/render/scenery/nature.js';` },
  bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error',
});
const M = await import(pathToFileURL(out).href), args = process.argv.slice(2), at = args.indexOf('--seed');
const seeds = at < 0 ? [17037, 4242] : args.slice(at + 1).map(Number), tracks = (at < 0 ? args : args.slice(0, at)).length ? (at < 0 ? args : args.slice(0, at)) : ['suncoast', 'ironwood', 'harbour', 'seedline'];
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function world(id, seed, density = 'normal') {
  M.setWorldSeed(seed); const def = M.trackById(id), track = new M.Track(def), theme = def.theme, b = track.bounds, coast = theme === 'coast', city = theme === 'city', seaX = b.minX - 140, waterY = coast ? -2.2 : city ? -3.5 : -1e9;
  const land = (x, z) => { let h = track.terrainHeight(x, z); if (coast) h -= sm(seaX + 80, seaX - 160, x) * 14; if (city) { const g = track.globalNearest(x, z, 2), road = (g.i >= 0 ? track.py[g.i] : 0) - 0.08; h = def.elevation ? road + (def.elevation(x, z) - 0.08 - road) * sm(track.halfW + 26, track.halfW + 90, g.d) : road; if (z < b.minZ - 90) h -= sm(b.minZ - 90, b.minZ - 140, z) * 6; } return h; };
  const hill = new M.TunnelLand(track), water = M.planWater({ track, theme, height: land, waterY, seed, avoid: (x, z) => hill.find(x, z) !== null }), base = (x, z) => water.carve(land(x, z), x, z), size = b.size + 1600, seg = 180, n = seg + 1, H = new Float32Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = b.cx - size / 2 + i * size / seg, z = b.cz - size / 2 + j * size / seg; H[j * n + i] = base(x, z) + hill.add(x, z); }
  const ground = new M.GroundGrid({ size, seg, cx: b.cx, cz: b.cz, heights: H }), protos = [...M.buildingPrototypes(theme), ...M.treePrototypes(theme), ...M.plantPrototypes(theme), ...M.naturePrototypes(theme), ...M.streetPrototypes(theme)], t0 = performance.now();
  const layout = new M.Layout({ track, ground, theme, protos, waterY, lamps: [], water, seed, hill, base }), ms = performance.now() - t0, ex = new M.Expander(layout, M.sceneryBudget('high', { sceneryDensity: density }), protos.length), tiles = [];
  const one = (fill, x, z) => { const a = []; fill(x, z, { push: (...v) => a.push(v) }); return a; };
  for (let z = Math.floor((b.minZ - 400) / M.CHUNK); z < (b.maxZ + 400) / M.CHUNK; z++) for (let x = Math.floor((b.minX - 400) / M.CHUNK); x < (b.maxX + 400) / M.CHUNK; x++) tiles.push(one((cx, cz, o) => ex.chunk(cx, cz, o), x, z));
  for (let k = 0; k < 90; k++) { const i = Math.floor(k * track.N / 90), d = track.barL[i] + 20; tiles.push(one((cx, cz, o) => ex.grass(cx, cz, o, 1), Math.floor((track.px[i] + track.nx[i] * d) / M.GRASS_CHUNK), Math.floor((track.pz[i] + track.nz[i] * d) / M.GRASS_CHUNK))); }
  return { track, layout, protos, ground, water, tiles, ms };
}
const digest = (w) => { let h = 7; for (const t of w.tiles) for (const v of t) for (let k = 0; k < 12; k++) h = M.hash(h, Math.round(v[k] * 1000)); return h; };
const streets = (w) => { let h = 3; for (const r of w.layout.ribbons) for (const p of r.pts) h = M.hash(h, Math.round(p.x * 100), Math.round(p.z * 100)); for (const c of w.layout.chunks.values()) for (const l of c.lots) h = M.hash(h, Math.round(l.x * 100), l.p); return h; };

function faults(w) {
  const { track, protos, ground, water } = w, bad = { road: 0, tunnel: 0, floating: 0, water: 0 }, eg = {}, C = 24, grid = new Map(); let n = 0;
  for (let i = 0; i < track.N; i++) { const k = `${Math.floor(track.px[i] / C)},${Math.floor(track.pz[i] / C)}`; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); }
  for (const t of w.tiles) for (const [id, x, y, z] of t) {
    const p = protos[id]; if (!p) continue; n++; let bi = -1, bd = 1e9; const gx = Math.floor(x / C), gz = Math.floor(z / C); for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) for (const i of grid.get(`${gx + a},${gz + c}`) || []) { const d = (track.px[i] - x) ** 2 + (track.pz[i] - z) ** 2; if (d < bd) { bd = d; bi = i; } }
    const d = Math.sqrt(bd), k = bi >= 0 ? track.tunnel[bi] : 0, over = k && y > track.py[bi] + track.tunnels[k - 1].crown;
    if (d < track.halfW + 1.8 && !over) { bad.road++; eg.road = p.id; } else if (k && !over && d < track.tunnels[k - 1].half - 0.2) { bad.tunnel++; eg.tunnel = p.id; }
    if (['tree', 'bush', 'grass', 'litter', 'rock', 'car', 'building'].includes(p.kind) && p.id !== 'containers' && bi < 0) { const g = ground.height(x, z); if (y - g > (p.kind === 'building' ? 2.7 : 0.45)) { bad.floating++; eg.floating = `${p.id} ${(y - g).toFixed(1)}`; } if (['tree', 'litter'].includes(p.kind) && water.ponds.some((q) => Math.hypot(q.x - x, q.z - z) < q.r * 1.5 && g < q.level - 0.3)) { bad.water++; eg.water = p.id; } }
  }
  return { n, bad, eg };
}
let failed = 0; const seen = new Map();
for (const id of tracks) for (const seed of seeds) {
  const a = world(id, seed), b = world(id, seed), dense = world(id, seed, 'high'), f = faults(a), same = digest(a) === digest(b), calm = streets(a) === streets(dense), L = a.layout, plots = [...L.chunks.values()].reduce((s, c) => s + c.lots.length, 0), sum = Object.values(f.bad).reduce((x, y) => x + y, 0);
  const other = seen.get(id); seen.set(id, streets(a)); const fresh = other === undefined || other !== streets(a); if (!same || !calm || sum || !fresh) failed++;
  console.log(`${id} seed ${seed}: ${f.n} objects, ${plots} buildings, ${L.city ? `${L.city.streets.length} town streets, ${L.city.junctions} junctions, ` : ''}${a.track.tunnels.length} tunnels, planned in ${Math.round(a.ms)} ms | ${same ? 'reproducible' : 'NOT REPRODUCIBLE'} | ${calm ? 'streets independent of density' : 'STREETS MOVED WITH DENSITY'} | ${fresh ? 'differs from other seed' : 'SAME AS OTHER SEED'} | faults ${JSON.stringify(f.bad)}${sum ? ` ${JSON.stringify(f.eg)}` : ''}`);
}
process.exitCode = failed ? 1 : 0;
