// The people made in Blender (tools/blender/people -> assets/life/people_v2.glb): twelve
// characters and ten movements. Without the file the first six stay: assets/life/people.glb.
import { assetBase, modelLoader } from '../loader.js';

export const peopleKit = { gltf: null }; let loading = null;
export function loadPeople() {
  if (location.protocol === 'file:') return Promise.resolve();
  return loading ??= modelLoader().loadAsync(`${assetBase()}life/people_v2.glb`).then((gltf) => { peopleKit.gltf = gltf; }).catch((e) => { loading = null; console.warn('people not loaded:', e?.message || e); });
}

export const CAST = ['ana', 'bram', 'cleo', 'dov', 'enid', 'farid', 'gus', 'hana', 'ivo', 'jun', 'kira', 'leo'];
export const MOVES = ['idle', 'walk', 'run', 'idle_phone', 'idle_talk', 'idle_fold', 'idle_film', 'walk_phone', 'walk_pocket', 'run_panic'];
const M = Object.fromEntries(MOVES.map((n, i) => [n, i])), IDLE = [M.idle, M.idle_phone, M.idle_talk, M.idle_fold, M.idle_phone, M.idle], WALK = [M.walk, M.walk, M.walk_phone, M.walk, M.walk_pocket, M.walk, M.walk];
export const PHONES = new Set([M.idle_phone, M.idle_film, M.walk_phone]);

// how someone does what the simulation asks for (clip 0 idle, 1 walk, 2 run). The same person
// always answers alike; ana carries a bag in the left hand and keeps to one-handed movements
export function moveFor(p, clip) {
  if (p.body) return p.body.down ? M.idle : M.run_panic; const h = (p.id * 7 + 3) % 42, bag = p.id % 12 === 0;
  if (clip === 2) return p.state === 'flee' && h % 3 && !bag ? M.run_panic : M.run;
  if (clip === 1) { const w = WALK[h % 7]; return bag && w === M.walk_pocket ? M.walk : w; }
  if (p.state === 'stare' && h % 2 && !bag) return M.idle_film; const i = IDLE[h % 6]; return bag && i !== M.idle_phone ? M.idle : i;
}
