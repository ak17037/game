// Builds the game and packs it as a Windows program: desktop/out/Horizon Run-win32-x64
import { packager } from '@electron/packager';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url)), root = fileURLToPath(new URL('..', import.meta.url)), stage = `${here}stage`;
execFileSync(process.execPath, ['build.mjs'], { cwd: root, stdio: 'inherit' });
rmSync(stage, { recursive: true, force: true }); mkdirSync(stage);
for (const f of ['package.json', 'main.cjs', 'preload.cjs', 'icon.ico']) cpSync(here + f, `${stage}/${f}`);
cpSync(`${root}public`, `${stage}/site`, { recursive: true });
const [out] = await packager({ dir: stage, out: `${here}out`, name: 'Horizon Run', platform: 'win32', arch: 'x64', electronVersion: (await import('electron/package.json', { with: { type: 'json' } })).default.version, icon: `${here}icon.ico`, asar: true, overwrite: true, prune: false, win32metadata: { FileDescription: 'Horizon Run', ProductName: 'Horizon Run' } });
rmSync(stage, { recursive: true, force: true });
console.log('packed:', out);
