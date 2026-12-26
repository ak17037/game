// One number decides the world. Change WORLD_SEED (or type another seed on the
// event page, or open race.html?seed=123) and every street, building, tree and
// hill is laid out anew; the same number always gives the same world.
import { hash, Rng } from './rng.js';

export const WORLD_SEED = 17037;

export const cleanSeed = (v) => { const n = Math.floor(Math.abs(Number(v))); return Number.isFinite(n) && n > 0 ? n % 4294967296 : WORLD_SEED; };

// Independent random streams, named after what they decide. Drawing more or fewer
// numbers from one never shifts another: denser trees leave the streets alone.
const nameHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h; };
export const streamSeed = (seed, name, salt = 0) => hash(seed, nameHash(name), salt);
export const stream = (seed, name, salt = 0) => new Rng(streamSeed(seed, name, salt));

// What kind of town a seed grows. All values 0..1 unless noted.
const KINDS = [
  { id: 'downtown', name: 'Dense downtown', core: 0.95, height: 1, green: 0.15, industry: 0.1, spacing: 86, density: 1 },
  { id: 'port', name: 'Industrial port', core: 0.45, height: 0.45, green: 0.12, industry: 0.75, spacing: 112, density: 0.85 },
  { id: 'garden', name: 'Garden city', core: 0.3, height: 0.3, green: 0.85, industry: 0.05, spacing: 104, density: 0.75 },
  { id: 'market', name: 'Market town', core: 0.55, height: 0.4, green: 0.4, industry: 0.15, spacing: 90, density: 0.95 },
  { id: 'suburb', name: 'Suburban sprawl', core: 0.25, height: 0.25, green: 0.55, industry: 0.2, spacing: 98, density: 0.8 },
  { id: 'metropolis', name: 'Mixed metropolis', core: 0.75, height: 0.8, green: 0.35, industry: 0.35, spacing: 96, density: 1 },
];
export function cityCharacter(seed) {
  const R = stream(seed, 'character'), k = KINDS[R.int(KINDS.length)], j = (v) => Math.min(1, Math.max(0, v + R.range(-0.12, 0.12)));
  return { ...k, core: j(k.core), height: j(k.height), green: j(k.green), industry: j(k.industry), spacing: k.spacing * R.range(0.92, 1.1), wide: R.range(0.2, 0.6), palette: R.int(4) };
}

const A = ['New', 'Port', 'Upper', 'Old', 'East', 'Lower', 'Saint', 'Grand', 'North', 'West'], B = ['Mar', 'Hol', 'Ash', 'Bren', 'Cald', 'Dun', 'Ell', 'Fair', 'Gar', 'Kes', 'Lin', 'Mor', 'Ren', 'Sel', 'Tor', 'Wes'], C = ['ford', 'haven', 'mere', 'port', 'wick', 'field', 'gate', 'bridge', 'stead', 'more'];
export function cityName(seed) { const R = stream(seed, 'name'); return `${R.chance(0.45) ? `${R.pick(A)} ` : ''}${R.pick(B)}${R.pick(C)}`; }
