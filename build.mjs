// Bundles every page entry into dist/ as classic scripts so the game also
// runs when index.html is opened straight from disk (file://).
import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';

const pages = readdirSync('src/pages').filter((f) => f.endsWith('.js'));
const options = {
  entryPoints: Object.fromEntries([...pages.map((p) => [p.slice(0, -3), `src/pages/${p}`]), ['roam-worker', 'src/workers/roam.js']]),
  outdir: 'dist',
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: !process.argv.includes('--dev'),
  sourcemap: process.argv.includes('--dev') ? 'inline' : false,
  legalComments: 'none',
  // three's DRACOLoader reads import.meta.url at load time; classic scripts have none
  define: { 'import.meta.url': 'location.href' },
  logLevel: 'info',
};

// Draco decoder for the compressed car models (assets/cars/*.glb).
mkdirSync('assets/draco', { recursive: true });
for (const file of ['draco_decoder.wasm', 'draco_wasm_wrapper.js']) cpSync(`node_modules/three/examples/jsm/libs/draco/gltf/${file}`, `assets/draco/${file}`);

// Basis decoder for the compressed surface textures (assets/surfaces/*.ktx2).
mkdirSync('assets/basis', { recursive: true });
for (const file of ['basis_transcoder.js', 'basis_transcoder.wasm']) cpSync(`node_modules/three/examples/jsm/libs/basis/${file}`, `assets/basis/${file}`);

if (process.argv.includes('--watch') || process.argv.includes('--serve')) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  if (process.argv.includes('--serve')) {
    const { port } = await ctx.serve({ servedir: '.', port: 5173 });
    console.log(`Serving on http://localhost:${port}`);
  }
} else {
  await esbuild.build(options);

  // Stage only runtime assets into public/ for Vercel static deployments.
  rmSync('public', { recursive: true, force: true });
  mkdirSync('public', { recursive: true });
  for (const file of readdirSync('.')) {
    if (file.endsWith('.html')) cpSync(file, `public/${file}`);
  }
  cpSync('css', 'public/css', { recursive: true });
  cpSync('dist', 'public/dist', { recursive: true });
  cpSync('assets', 'public/assets', { recursive: true });
  for (const file of ['robots.txt', 'sitemap.xml', 'site.webmanifest']) cpSync(file, `public/${file}`);
}
