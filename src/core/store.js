// Persistent save game in localStorage. Every page reads and writes through here.
import { CARS, TRACKS, TIMES, WEATHER, MODES, DIFFICULTY, carById, trackById, setWorldSeed, getWorldSeed } from './data.js';
import { WORLD_SEED, cleanSeed } from './seed.js';

const KEY = 'horizon-run-save-v2';

export function defaultSetup(car) {
  return {
    frontWing: 5, rearWing: 6,
    rideF: Math.round(car.aero.hOpt * 1000 + 5), rideR: Math.round(car.aero.hOpt * 1000 + 15),
    springF: car.springs[0], springR: car.springs[1],
    arbF: 6, arbR: 5,
    bumpF: 6, bumpR: 6, reboundF: 7, reboundR: 7, // damper clicks
    brakeBias: Math.round(car.brakeBias * 100), brakePressure: 100,
    diffPower: 55, diffCoast: 35, preload: 80,
    finalDrive: 0, // percent change from stock
    compound: 'medium', pressureF: 24.5, pressureR: 24.0,
    camberF: -3.0, camberR: -2.0,
    fuel: car.fuelDefault,
  };
}

function defaults() {
  const setups = {};
  for (const c of CARS) setups[c.id] = defaultSetup(c);
  const colors = {};
  for (const c of CARS) colors[c.id] = { body: c.color, accent: c.accent };
  return {
    version: 2,
    profile: { name: 'Driver', code: 'YOU', number: 17, created: Date.now(), races: 0, wins: 0, podiums: 0, poles: 0, fastestLaps: 0, distance: 0, penalties: 0, records: {}, history: [] },
    garage: { carId: 'nightfall', colors },
    setups,
    event: { mode: 'grandprix', trackId: 'suncoast', seed: WORLD_SEED, laps: 5, opponents: 7, difficulty: 'club', aiPace: 0, catchup: 'light', weather: 'dry', time: 'golden', startPos: 'back', rules: { damage: true, tyreWear: true, fuel: true, penalties: true, flags: true, drs: true, ghost: true } },
    championship: null,
    settings: {
      quality: 'auto', gpu: 'auto', ao: true, gfxRev: 2, dynamicRes: true, pacing: true, resolution: 1, shadows: true, bloom: true, motionBlur: false, particles: true,
      reflections: true, mirrors: true, rays: true, haze: true, objectBlur: 'auto', flames: true, dof: true, scans: true, interiors: true, sharpness: 0.5,
      camera: 'chase', fov: 62, cockpitFov: 75, shake: 0.6, units: 'kmh',
      physics: 'simple', handling: 'sport', abs: true, tc: true, stability: true, steeringAid: true, autoGears: true, racingLine: 'braking', autoDrs: false,
      volume: 0.8, engineVolume: 0.9, sfxVolume: 0.8, musicVolume: 0.45, showFps: false, showStats: false, telemetry: false, sceneryDensity: 'normal', sceneryDistance: 'normal', traffic: 'normal', people: 'normal', sensitivity: 1, deadzone: 0.08, steerCurve: 1.5, rumble: true, bindings: {},
    },
    lastResult: null,
    ghosts: {},
  };
}

function merge(base, extra) {
  if (!extra || typeof extra !== 'object' || Array.isArray(extra)) return extra === undefined ? base : extra;
  const out = { ...base };
  for (const k of Object.keys(extra)) {
    out[k] = base && typeof base[k] === 'object' && !Array.isArray(base[k]) && base[k] !== null ? merge(base[k], extra[k]) : extra[k];
  }
  return out;
}

// An old or hand-edited save must never leave an id the pages cannot look up.
function sanitize(d) {
  const base = defaults();
  const ev = d.event;
  const ok = (v, table) => Object.prototype.hasOwnProperty.call(table, v);
  if (!ok(ev.mode, MODES)) ev.mode = base.event.mode;
  if (!TRACKS.some((t) => t.id === ev.trackId)) ev.trackId = base.event.trackId;
  ev.seed = setWorldSeed(cleanSeed(ev.seed));
  if (!ok(ev.weather, WEATHER)) ev.weather = base.event.weather;
  if (ev.time !== 'auto' && !ok(ev.time, TIMES)) ev.time = base.event.time;
  if (!ok(ev.difficulty, DIFFICULTY)) ev.difficulty = base.event.difficulty;
  if (!['pole', 'middle', 'back', 'random'].includes(ev.startPos)) ev.startPos = base.event.startPos;
  if (!['off', 'light', 'strong'].includes(ev.catchup)) ev.catchup = base.event.catchup;
  ev.aiPace = Math.min(10, Math.max(-10, Math.round(+ev.aiPace) || 0));
  ev.laps = Math.min(30, Math.max(1, Math.round(+ev.laps) || base.event.laps));
  ev.opponents = Math.min(9, Math.max(1, Math.round(+ev.opponents) || base.event.opponents));
  if (!CARS.some((c) => c.id === d.garage.carId)) d.garage.carId = base.garage.carId;
  for (const c of CARS) {
    if (!d.setups[c.id] || typeof d.setups[c.id] !== 'object') d.setups[c.id] = base.setups[c.id];
    if (!d.garage.colors[c.id]) d.garage.colors[c.id] = base.garage.colors[c.id];
  }
  const st = d.settings;
  // saves from before graphics revision 2 used a fixed High preset that is too
  // heavy for integrated graphics: move them onto automatic detection once
  if (!(st.gfxRev >= 2)) { st.quality = 'auto'; st.gfxRev = 2; }
  if (!['auto', 'low', 'medium', 'high', 'ultra'].includes(st.quality)) st.quality = 'auto';
  if (!['auto', 'integrated', 'dedicated'].includes(st.gpu)) st.gpu = 'auto';
  if (!['low', 'normal', 'high'].includes(st.sceneryDensity)) st.sceneryDensity = 'normal';
  if (!['near', 'normal', 'far'].includes(st.sceneryDistance)) st.sceneryDistance = 'normal';
  for (const k of ['traffic', 'people']) if (!['off', 'few', 'normal', 'many'].includes(st[k])) st[k] = 'normal';
  if (!['simulation', 'sport', 'arcade'].includes(st.handling)) st.handling = 'sport';
  if (!['simple', 'real'].includes(st.physics)) st.physics = 'simple';
  st.sharpness = Math.min(1, Math.max(0, Number.isFinite(+st.sharpness) ? +st.sharpness : 0.5));
  st.cockpitFov = Math.min(95, Math.max(55, +st.cockpitFov || 75));
  const ch = d.championship;
  if (ch && (!Array.isArray(ch.tracks) || !ch.tracks.every((id) => TRACKS.some((t) => t.id === id)) || typeof ch.standings !== 'object')) d.championship = null;
  return d;
}

let cache = null;
export function load() {
  if (cache) return cache;
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (_) { saved = null; }
  cache = sanitize(merge(defaults(), saved || {}));
  return cache;
}

export function save(data = cache) {
  cache = data;
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (_) { /* storage full or blocked */ }
}

export function update(fn) { const d = load(); fn(d); save(d); return d; }

export function resetAll() { cache = defaults(); save(cache); return cache; }

export const currentCar = () => carById(load().garage.carId);
export const currentSetup = () => { const d = load(); const car = currentCar(); return { ...defaultSetup(car), ...(d.setups[car.id] || {}) }; };

// a seeded circuit is a different circuit for every seed
export function recordKey(trackId, carId) { return `${trackId}${trackById(trackId).generated ? `:${getWorldSeed()}` : ''}|${carId}`; }

export function formatTime(t, plus = false) {
  if (t == null || !isFinite(t)) return '--:--.---';
  const sign = t < 0 ? '-' : plus ? '+' : '';
  t = Math.abs(t);
  const m = Math.floor(t / 60), s = t - m * 60;
  return m > 0 ? `${sign}${m}:${s.toFixed(3).padStart(6, '0')}` : `${sign}${s.toFixed(3)}`;
}

export function speedUnit(ms, units) { return units === 'mph' ? ms * 2.23694 : ms * 3.6; }
