// Hands the procedural buildings and street furniture to Blender for baking and
// packs the result:  node tools/world/protos.mjs dump | pack
// The exchange files live in the system's temp folder.
import * as esbuild from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = join(tmpdir(), 'horizon-run-bake'), mode = process.argv[2]; mkdirSync(dir, { recursive: true });
if (mode === 'dump') {
  const out = join(dir, 'protos.mjs');
  await esbuild.build({ stdin: { resolveDir: process.cwd(), contents: "export { buildingPrototypes } from './src/render/scenery/buildings.js'; export { streetPrototypes } from './src/render/scenery/street.js'; export { naturePrototypes } from './src/render/scenery/nature.js'; export { homePrototypes } from './src/render/scenery/homes.js';" }, bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
  const M = await import(`${pathToFileURL(out).href}?${Date.now()}`), index = [], parts = [], same = new Map(); let at = 0, verts = 0;
  for (const theme of ['coast', 'forest', 'city']) for (const p of [...M.buildingPrototypes(theme), ...M.streetPrototypes(theme), ...M.naturePrototypes(theme), ...(theme === 'city' ? M.homePrototypes() : [])]) {
    if (p.leafy !== undefined || ['slab', 'cable', 'litter'].includes(p.kind)) continue;
    p.lods.forEach((g, l) => {
      const P = new Float32Array(g.attributes.position.array), I = new Uint32Array(g.index.array), key = `${P.length}:${P.reduce((h, v) => (Math.imul(h, 31) + Math.round(v * 1000)) | 0, 7)}`, names = same.get(key);
      if (names) { names.push(`${theme}/${p.id}/${l}`); return; } // the same model in another town
      const n = [`${theme}/${p.id}/${l}`]; same.set(key, n); index.push({ names: n, verts: P.length / 3, tris: I.length / 3, at, solid: p.kind === 'building' }); parts.push(Buffer.from(P.buffer), Buffer.from(I.buffer)); at += P.byteLength + I.byteLength; verts += P.length / 3;
    });
  }
  writeFileSync(join(dir, 'protos.bin'), Buffer.concat(parts)); writeFileSync(join(dir, 'protos.json'), JSON.stringify(index)); console.log(index.length, 'models,', verts, 'vertices');
} else if (mode === 'pack') {
  const index = JSON.parse(readFileSync(join(dir, 'protos.json'))), light = readFileSync(join(dir, 'light.bin')), out = {}; let at = 0;
  for (const m of index) { for (const n of m.names) out[n] = [at, m.verts]; at += m.verts; }
  if (at !== light.length) throw new Error(`baked ${light.length} vertices, expected ${at}`);
  writeFileSync('assets/world/light.bin', light); writeFileSync('assets/world/light.json', JSON.stringify(out)); console.log('light.bin', light.length, 'bytes, mean', (light.reduce((a, b) => a + b, 0) / light.length / 255).toFixed(3));
}
