// Race page: builds the circuit, cars and environment, runs the fixed-step
// simulation, and draws everything with interpolation between physics steps.
import * as THREE from 'three';
import { load, save, currentSetup, formatTime, recordKey } from '../core/store.js';
import { trackById, carById, POINTS, COMPOUNDS, WEATHER, TIMES, MODES } from '../core/data.js';
import { Track, SURF } from '../core/track.js';
import { Race } from '../core/race.js';
import { speedProfile } from '../core/ai.js';
import { Environment, QUALITY } from '../render/env.js';
import { buildWorld } from '../render/world.js';
import { buildCar, loadCarModels } from '../render/carModel.js';
import { SkidMarks, Rain } from '../render/effects.js';
import { CarPictures } from '../render/carPictures.js';
import { CarFleet } from '../render/fleet.js';
import { ParticlePool, pools } from '../render/pool.js';
import { Cockpit, loadCockpit } from '../render/cockpit.js';
import { Reflections, mirrorMaterial } from '../render/reflections.js';
import { Steam, Motes, HeatHaze, softUniforms } from '../render/atmosphere.js';
import { CarMotion } from '../render/motion.js';
import { CarLayer, CAR_LAYER } from '../render/post/carLayer.js';
import { ExhaustFlames } from '../render/flames.js';
import { Backfire } from '../game/backfire.js';
import { puddleAt } from '../render/surface/road.js';
import { fetchScans, useScans, scans } from '../render/surface/scans.js';
import { resolveQuality } from '../render/gpu.js';
import { lampLit } from '../render/surface/lampMap.js';
import { PhotoMode } from '../game/photo.js';
import { DevOverlay } from '../game/devOverlay.js';
import { Pacer } from '../render/pacer.js';
import { packed } from '../render/pack.js';
import { worldKit } from '../render/structures/kit.js';
import { loadBake } from '../render/scenery/bakedLight.js';
import { assetBase } from '../render/loader.js';
import { indoorLit, indoorAt } from '../render/structures/indoor.js';
import { cleanSeed, cityCharacter, cityName } from '../core/seed.js';
import { getWorldSeed, setWorldSeed } from '../core/data.js';
import { Input, driverAssist } from '../game/input.js';
import { CameraRig } from '../game/camera.js';
import { AudioEngine } from '../game/audio.js';
import { HUD } from '../game/hud.js';
import { page } from '../core/pages.js';
import { City } from '../core/roam/city.js';
import { RoamSession } from '../core/roam/session.js';
import { buildRoam, loadCityKit } from '../render/roam/world.js';
import { CityLife, loadLife } from '../render/life/index.js';
import { Places } from '../core/roam/places.js';
import { CityMap } from '../game/map/cityMap.js';

for (const a of document.querySelectorAll('a[data-page]')) a.setAttribute('href', page(a.dataset.page));

let ready = false, needsRender = false; // loading finished / redraw the pre-start scene
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
// hand the main thread back between loading chunks (input, paint) without waiting a frame
const yieldTask = (label) => { if (label) performance.mark(`world: ${label}`); return globalThis.scheduler?.yield ? scheduler.yield() : new Promise((r) => setTimeout(r, 0)); };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const loadingBar = document.getElementById('loadBar');
const loadingText = document.getElementById('loadText');
async function step(text, frac) { performance.mark(`load: ${text}`); loadingText.textContent = text; loadingBar.style.transform = `scaleX(${frac})`; await nextFrame(); }

// ------------------------------------------------------------------ config
const save0 = load();
const settings = save0.settings;
const ev = save0.event;
// roam.html is this page without a race: an open city in place of a circuit
const roam = document.body.dataset.mode === 'roam';
let mode = roam ? 'roam' : ev.mode;
let trackId = ev.trackId;
const champ = mode === 'championship' ? save0.championship : null;
if (mode === 'championship') {
  if (!champ || champ.round >= champ.tracks.length) { location.href = page('events'); throw new Error('no championship'); }
  trackId = champ.tracks[champ.round];
}
// race.html?seed=123 tries out a world without saving it
const asked = new URLSearchParams(location.search).get('seed');
if (asked) setWorldSeed(cleanSeed(asked));
const worldSeed = getWorldSeed();
const kitLoad = location.protocol === 'file:' ? Promise.resolve(null) : worldKit().catch((e) => { console.warn('world kit not loaded:', e?.message || e); return null; });
const bakeLoad = location.protocol === 'file:' ? Promise.resolve(null) : loadBake(assetBase()).catch(() => null);
const scanLoad = fetchScans(settings, QUALITY[resolveQuality(settings.quality, settings.gpu)].scans);
const cityKit = roam ? loadCityKit() : null, lifeLoad = roam ? loadLife(settings) : null;
let trackDef = roam ? { id: 'roam', name: 'Free Roam', theme: 'city', generated: true, defaultTime: 'golden', tunnels: [] } : trackById(trackId);
const car = carById(save0.garage.carId);
const colors = save0.garage.colors[car.id] || { body: car.color, accent: car.accent };
const setup = currentSetup();
const timeId = ev.time === 'auto' || !TIMES[ev.time] ? trackDef.defaultTime : ev.time;
const weatherId = WEATHER[ev.weather] ? ev.weather : 'dry';
let laps = ev.laps;
const rules = { ...ev.rules };
if (mode === 'sprint') laps = Math.min(laps, 3);
if (mode === 'endurance') { laps = Math.max(laps, 10); rules.tyreWear = true; rules.fuel = true; }
if (mode === 'championship') laps = trackDef.laps;
if (weatherId === 'rain' && setup.compound !== 'wet') setup.compound = 'wet';

const cfg = {
  mode: mode === 'championship' ? 'grandprix' : mode,
  laps, rules, weather: weatherId, time: timeId,
  assists: { abs: settings.abs, tc: settings.tc, esc: settings.stability !== false },
  profile: save0.profile, car, setup, colors,
  opponents: mode === 'timetrial' ? 0 : ev.opponents,
  difficulty: ev.difficulty, startPos: mode === 'championship' ? 'back' : ev.startPos,
  aiPace: ev.aiPace || 0, catchup: ev.catchup || 'off', handling: settings.handling || 'simulation', physics: settings.physics || 'simple',
  pitCompound: null,
};

// ------------------------------------------------------------------ globals
let track, race, env, world, rig, input, audio, hud;
const models = new Map();
let skids, smoke, sparks, spray, rain, ghost = null, lineMesh = null;
let paused = false, finished = false, started = false, finishScheduled = false;
let flash = 0;
let fxScene = null, steam = null, motes = null, haze = null, motion = null, flames = null, photo = null, drops = null, debris = null, carPics = null, fleet = null, fleetAt = [], life = null, pacer = null, dev = null, cityMap = null;
const assistState = {};

async function init() {
  document.getElementById('evTitle').textContent = roam ? cityName(worldSeed) : trackDef.name;
  document.getElementById('evSub').textContent = `${roam ? 'Free Roam' : `${MODES[mode].name}, ${laps} lap${laps > 1 ? 's' : ''}`} · ${car.name} · ${WEATHER[weatherId].name}, ${TIMES[timeId].name.toLowerCase()}${trackDef.generated ? ` · seed ${worldSeed}` : ''}`;
  await step('Surveying circuit…', 0.1);
  const kit = await kitLoad;
  if (!kit) trackDef = Object.assign(Object.create(trackDef), { tunnels: [] }); // without its model a tunnel must not exist for the physics either
  track = roam ? new City(worldSeed, { tunnel: !!kit }) : new Track(trackDef);
  await step('Gridding cars…', 0.22);
  race = roam ? new RoamSession(track, cfg) : new Race(track, cfg);
  for (const e of race.entries) { e.posHist = [e.position]; e._lapSeen = 0; }
  await step('Lighting the scene…', 0.35);
  const canvas = document.getElementById('scene');
  env = new Environment(canvas, { ...settings, time: timeId, weather: weatherId, theme: trackDef.theme });
  await useScans(env.renderer, await scanLoad, { level: env.q.scans, rooms: env.q.rooms && settings.interiors !== false });
  if (env.dyn.shed.includes('close-up surface detail')) scans.fine.value = 0;
  const night = env.night, wet = WEATHER[weatherId].wet > 0;
  // live reflections: a cube picture around the player's car and its two door mirrors
  const R = env.reflections = env.q.probe || env.q.mirror ? new Reflections(env.renderer, { probe: settings.reflections === false ? null : env.q.probe, mirror: settings.mirrors === false ? null : env.q.mirror, night }) : null;
  if (R && env.dyn.shed.includes('reflections')) R.reduce();
  await step('Building terrain, barriers and grandstands…', 0.5);
  const quality = env.qualityName;
  world = await (roam ? buildRoam : buildWorld)(env.scene, track, { cityKit, theme: trackDef.theme, night, wet, quality, pause: yieldTask, renderer: env.renderer, settings, features: env.q, kit, ao: await bakeLoad, seed: worldSeed, shadows: env.shadows, reflective: !!env.reflections, wind: WEATHER[weatherId].wet ? 1.1 : timeId === 'morning' ? 0.35 : 0.6 });
  env.attachScenery(world.scenery);
  const flash = settings.flames !== false && env.q.flames.flash ? ExhaustFlames.light() : null; if (flash) env.scene.add(flash);
  if (wet && R?.texture) env.reflect(world.road, R.texture, true); // the wet road mirrors what stands around the car
  // water, smoke and steam are drawn over the resolved picture and read its depth
  fxScene = new THREE.Scene();
  env.pipeline.late.push(world.water.scene, fxScene);
  await step('Preparing cars…', 0.7);
  const carMats = new Map(); // material -> the cars that wear it
  const [cabin] = await Promise.all([loadCockpit(car.id), loadCarModels(race.entries.map((e) => e.car.id))]);
  for (const e of race.entries) {
    const m = buildCar(e.car, { ...(e.isPlayer ? colors : null), body: e.color, accent: e.accent }, e.number, { rearWing: e.setup.rearWing, headlight: e.isPlayer && (night || wet), live: e.isPlayer, mirrors: e.isPlayer && R?.mirrors ? { targets: R.mirrors.map((k) => k.rt), materials: R.mirrors.map((k) => mirrorMaterial(k.rt)) } : null });
    m.root.rotation.order = 'YXZ';
    if (e.isPlayer && cabin) m.cockpit = new Cockpit(cabin, m, e.car, { suit: new THREE.Color(e.color).multiplyScalar(0.8), accent: e.accent, night, units: settings.units, track: roam ? { N: track.loopN, px: track.px, pz: track.pz } : track, mirror: R?.mirrors ? R.mirrors[0].rt : null, fill: night ? new THREE.Color(0.10, 0.11, 0.145) : env.fogColor.clone().multiplyScalar(0.62) });
    models.set(e, m);
  }
  { // the hypercars of the field are drawn together; one with a finish of its own stays apart
    const all = race.entries.filter((e) => models.get(e).supercar), look = (e) => { const { baseColor, pearlColor, ...p } = models.get(e).mats.paint.userData.paint; return JSON.stringify(Object.entries(p).filter(([, v]) => typeof v === 'number').sort()); };
    const common = all.length ? look(all[all[0].isPlayer && all.length > 1 ? 1 : 0]) : '', list = all.filter((e) => look(e) === common);
    if (list.length > 1) { fleet = env.fleet = new CarFleet(env.scene, list, models, { shadows: env.shadows, reflective: R ? (quality === 'low' || quality === 'medium' ? 2 : 1) : 0 }); fleetAt = race.entries.map((e) => list.indexOf(e)); }
  }
  for (const e of race.entries) {
    const m = models.get(e);
    if (R?.texture) env.reflect(m.root, R.texture);
    m.root.traverse((o) => { if (o.isMesh) for (const mt of [].concat(o.material)) { if (night) lampLit(mt); const users = carMats.get(mt) || carMats.set(mt, new Set()).get(mt); users.add(m); } });
    m.root.traverse((o) => { if (o.isMesh && !o.material.transparent) o.renderOrder = -3; }); // in front of nearly everything: draw first
    env.scene.add(m.root);
  }
  for (const m of models.values()) m.inLight = { value: new THREE.Vector4(1, 0, 0, 0) };
  for (const [mt, users] of carMats) indoorLit(mt, { probe: !!R?.texture && mt.envMap === R.texture, noSun: !night && (!wet || !env.shadows.castShadow), own: users.size === 1 ? [...users][0].inLight : null });
  if (fleet) {
    if (R?.texture) env.reflect(fleet.group, R.texture);
    if (night) for (const mt of fleet.materials) lampLit(mt);
    fleet.indoor((mt) => ({ probe: !!R?.texture && mt.envMap === R.texture, noSun: !night && (!wet || !env.shadows.castShadow) }));
  }
  { // cars move on their own: the temporal pass follows each inside its box
    const b = new THREE.Box3(), s = new THREE.Vector3(), I = new THREE.Matrix4(), M4 = new THREE.Matrix4();
    for (const m of models.values()) { m.root.updateMatrixWorld(true); I.copy(m.root.matrixWorld).invert(); b.makeEmpty(); m.root.traverse((o) => { if (!o.isMesh || (o.material.transparent && !o.castShadow)) return; o.geometry.boundingBox || o.geometry.computeBoundingBox(); b.union(o.geometry.boundingBox.clone().applyMatrix4(M4.multiplyMatrices(I, o.matrixWorld))); }); b.getSize(s); const half = new THREE.Vector3(Math.min(s.x / 2, 1.25) + 0.05, Math.min(b.max.y, 1.6) / 2 + 0.02, Math.min(s.z / 2, 3) + 0.05); env.pipeline.temporal.movers.push({ root: m.root, half, mid: new THREE.Vector3(0, half.y + 0.03, (b.max.z + b.min.z) / 2), on: m === models.get(race.player) ? () => !m.cockpit?.on && !env.pipeline.carLayer?.on : null }); }
    // where the scene is drawn smaller than the screen, the player's car gets a picture of its own
    if (env.pipeline.f.slim && env.pipeline.temporal) { const m = models.get(race.player), L = env.pipeline.carLayer = new CarLayer(env.pipeline, env.scene); L.adopt(m, env.pipeline.temporal.movers[[...models.values()].indexOf(m)], fxScene); for (const k of R?.mirrors || []) k.cam.layers.enable(CAR_LAYER); }
    // From the driver's seat a millimetre of suspension travel is more than a pixel, so the
    // cabin follows the sprung body and the steering wheel its own turn. The box starts well
    // above the ground: road beside the car that counted as car left two smeared lines.
    const mine = models.get(race.player), C = mine.cockpit, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    if (C) env.pipeline.temporal.movers.push({ root: C.face.root, first: 3, on: () => C.on, mid: C.face.mid, half: C.face.half, fresh: () => C.display.fresh }, { root: C.wheel, first: 2, on: () => C.on, mid: V3(0, 0, -0.03), half: V3(0.225, 0.225, 0.095) }, { root: C.shell, first: 1, on: () => C.on, mid: V3(0, 0.86, (mine.bounds.zF + mine.bounds.zR) / 2), half: V3(1.22, 0.60, (mine.bounds.zF - mine.bounds.zR) / 2 + 0.1) });
  }
  if (roam) { // traffic, people and the changing lights of the city
    life = new CityLife({ scene: env.scene, city: track, models: await lifeLoad, q: env.q.life, settings, night, wet, shadows: env.shadows, scenery: world.scenery, noSun: !night && (!wet || !env.shadows.castShadow) });
    race.life = life; env.attachLife(life); env.pipeline.temporal?.movers.push(...life.movers);
  }
  { // what throws the cars' shadows, kept apart from the standing world
    const S = env.shadows, list = [];
    race.entries.forEach((e, i) => { const m = models.get(e); if (fleetAt[i] >= 0 && fleet.casts) m.root.traverse((o) => { o.castShadow = false; }); else list.push(m.root); });
    if (fleet?.casts) list.push(...fleet.casts.map((c) => c.m));
    // one plain shadow material per kind of mesh: sharing three.js' single one makes it
    // look for another shader whenever the kind changes from one caster to the next
    const depth = () => new THREE.MeshDepthMaterial({ colorWrite: false }), plain = { I: depth(), B: depth(), M: depth() };
    env.scene.traverse((o) => { if (o.isMesh && o.castShadow && !o.customDepthMaterial && [].concat(o.material).every((m) => !(m.alphaTest > 0) && !m.alphaMap)) o.customDepthMaterial = plain[o.isInstancedMesh ? 'I' : o.isBatchedMesh ? 'B' : 'M']; });
    if (life) list.push(...life.casters);
    S.cars.children = list; S.hidden = [...models.values()].map((m) => m.root); if (fleet) S.hidden.push(fleet.group);
    const scenery = S.onCascade; S.onCascade = (i, v) => { scenery?.(i, v); fleet?.onCascade(i); };
  }
  if (race.entries.length > 1) carPics = new CarPictures(env.renderer, env.scene, race.entries, models, night);
  await step('Particles, skid marks and weather…', 0.82);
  const fx = settings.particles !== false;
  skids = new SkidMarks(env.scene, quality === 'low' ? 1500 : 4000, race.entries.length * 4);
  // every short-lived thing comes from a pool; limits follow the quality level
  const share = !fx ? 0.15 : quality === 'low' ? 0.5 : quality === 'medium' ? 0.8 : quality === 'ultra' ? 1.5 : 1.1, lim = (n) => Math.round(n * share);
  smoke = new ParticlePool(fxScene, { kind: 'puff', name: 'smoke', start: 96, limit: lim(800) });
  sparks = new ParticlePool(fxScene, { kind: 'streak', name: 'sparks', start: 64, limit: lim(480), gravity: -9.8, drag: 0.6, additive: true, bounce: 0.35 });
  debris = new ParticlePool(fxScene, { kind: 'shard', name: 'debris', start: 32, limit: lim(160), gravity: -9.8, drag: 0.35, bounce: 0.42 });
  spray = wet ? new ParticlePool(fxScene, { kind: 'puff', name: 'spray', start: 256, limit: lim(1300) }) : null;
  // droplets: thrown up by splashes, they fall back at once
  drops = new ParticlePool(fxScene, { kind: 'streak', name: 'drops', start: 48, limit: lim(260), gravity: -9.8, drag: 0.5 });
  const dropLum = night ? 0.16 : 0.8;
  world.water.onSplash = (x, y, z, k) => { for (let q = 0; q < 5 + k * 12; q++) { const a = Math.random() * 6.283, o = 0.3 + Math.random() * 1.1 * k; drops.emit(x + Math.cos(a) * 0.08, y + 0.05, z + Math.sin(a) * 0.08, Math.cos(a) * o, 1.4 + Math.random() * 2.4 * k, Math.sin(a) * o, 0.05 + Math.random() * 0.05, 0.45 + Math.random() * 0.35, 0.75, dropLum, dropLum, dropLum, 0); } };
  if (settings.flames !== false) { flames = new ExhaustFlames(fxScene, env.q.flames, race.entries.length * 2); flames.light = flash; }
  for (const e of race.entries) models.get(e).fire = new Backfire(e.car);
  buildAir(night, wet);
  rain = wet ? new Rain(env.scene, quality === 'low' ? 2500 : quality === 'medium' ? 4000 : 6000) : null;
  if (rain) rain.opacity0 = night ? 0.35 : rain.lines.material.opacity;
  if (rain && night) { rain.lines.material.color.setHex(0x4a5566); rain.lines.material.opacity = 0.35; }
  buildRacingLine();
  if (mode === 'timetrial' && rules.ghost) buildGhost();
  await step('Calibrating controls…', 0.94);
  rig = new CameraRig(track, settings);
  photo = new PhotoMode({
    env, camera: rig.camera, target: () => { const q = pose(race.player); return photoAt.set(q.x, q.y + 0.6, q.z); }, groundAt: world.groundAt, keepIn: keepInTunnel,
    onChange: () => tick(0), onExit: () => { document.body.classList.remove('photo-on'); rig.init = false; last = performance.now(); },
  });
  input = new Input(settings);
  audio = new AudioEngine(settings, { theme: trackDef.theme, night, wet, seed: worldSeed });
  if (roam) cityMap = new CityMap({ city: track, net: life.net, places: new Places(track), name: cityName(worldSeed), night, units: settings.units, car: () => race.player.vehicle, onClose: () => mapClosed() });
  hud = new HUD(document.getElementById('hud'), race, settings, cityMap);
  pacer = new Pacer({ enabled: settings.pacing !== false, slow: env.integrated }); dev = new DevOverlay(env, pacer);
  bindInput();
  resize();
  window.addEventListener('resize', resize);
  // pre-compile shaders on a first render so the opening frames are smooth
  rig.update(0.016, race.player.vehicle, pose(race.player), models.get(race.player), {});
  syncModels(0);
  const ps0 = pose(race.player);
  await world.scenery.prime(rig.camera, tmpV.set(ps0.x, ps0.y, ps0.z), yieldTask); life?.prime(rig.camera, race.player.vehicle);
  env.applyEnv();
  await yieldTask('controls');
  await precompile();
  window.__hr = {
    race, track, env, world, rig, models, life, pacer, dev, hud, audio, input, settings, fx: { skids, smoke, sparks, spray, steam, motes, haze, motion, flames, fxScene }, photo, buildCar, loadCarModels,
    tick: (sec, h = 1 / 60) => { for (let t = 0; t < sec; t += h) tick(h); },
    // simulation only (no rendering), for automated driving checks
    sim: (sec, h = 1 / 60, each) => { for (let t = 0; t < sec; t += h) { simulate(h); if (each) each(t); } },
  };
  await step('Ready', 1);
  document.getElementById('loading').classList.add('done');
  const btn = document.getElementById('btnStart');
  btn.disabled = false;
  btn.textContent = roam ? 'Start driving' : 'Go to the grid';
  ready = true; needsRender = true;
}

// ------------------------------------------------------------------ helpers
// a free camera inside a tunnel stays inside
const inQ = {};
function keepInTunnel(p) {
  if (!world.tunnels.list.length) return; const q = track.project(p.x, p.z, -1, inQ), k = track.tunnel[q.i]; if (!k || p.y > q.y + track.tunnels[k - 1].crown + 2) return;
  const lim = track.tunnels[k - 1].wall - 0.35, over = Math.abs(q.lat) - lim; if (over > 0 && over < 3) { const m = Math.sign(q.lat) * over; p.x -= track.nx[q.i] * m; p.z -= track.nz[q.i] * m; }
  p.y = Math.min(p.y, q.y + track.ceiling(q.i, Math.min(lim, Math.abs(q.lat))) - 0.3);
}
// Eyes and cameras adapt: dark right after the portal, then the picture opens up; at
// the exit the daylight is dazzling for a moment.
let adapted = 1, skyNow = 1;
function tunnelLight(dt) {
  const here = world.tunnels.update(rig.camera);
  skyNow = here ? world.tunnels.skyAt(here.s) : 1;
  const want = 1 + (env.night ? 0.15 : timeId === 'noon' ? 1.9 : 1.35) * (1 - skyNow);
  adapted += (want - adapted) * (dt ? 1 - Math.exp(-dt / (want > adapted ? 0.85 : 0.38)) : needsAdapt ? 1 : 0); needsAdapt = false;
  env.pipeline.adapt = adapted; env.pipeline.sky = skyNow;
  if (rain) { rain.lines.material.opacity = rain.opacity0 * Math.min(1, skyNow * 1.6); rain.lines.visible = skyNow > 0.05; }
  if (motes) motes.points.visible = skyNow > 0.4;
  audio.setSpace(1 - world.tunnels.skyAt(race.player.vehicle.q.s || 0));
}
let needsAdapt = true;
// what the music listens to: speed, a rival close by, the last lap
const raceEnergy = (v, rival) => clamp(v.speed / 75 * 0.6 + Math.max(0, 1 - rival / 40) * 0.25 + (race.phase === 'green' && !race.timeTrial && race.player.lap >= race.laps - 1 ? 0.2 : 0), 0, 1);
const photoAt = new THREE.Vector3();
// steam, dust in the light, shimmer above hot exhausts, and motion vectors
function buildAir(night, wet) {
  const q = env.q, P = env.pipeline, sun = env.sun.color.clone().multiplyScalar(env.sun.intensity), sky = env.fogColor, k = night ? 0.12 : env.deck ? 0.3 : 0.16;
  const rich = settings.particles !== false;
  if (q.steam && rich) {
    steam = new Steam(world.scenery.layout.steam({ night, cold: timeId === 'morning' || night || wet, mist: env.look.mist > 0.3 }), { active: q.steam });
    const U = steam.mat.uniforms; U.uSunDir.value.copy(env.lightDir); U.uShade.value.copy(sky).multiplyScalar(night ? 3.2 : 0.75); U.uLight.value.copy(U.uShade.value).add(sun.multiplyScalar(k * 0.8)); if (night) U.uLight.value.add(new THREE.Color(0.16, 0.11, 0.06));
    fxScene.add(steam.mesh);
  }
  if (!night && !wet && !env.deck && q.rays && rich) { motes = new Motes(q.steam * 26); motes.mat.uniforms.uSunDir.value.copy(env.lightDir); motes.mat.uniforms.uColor.value.copy(env.sun.color).multiplyScalar(1.1); fxScene.add(motes.points); }
  if (P.f.haze) { haze = new HeatHaze(); P.hazePass = haze.pass; }
  if (P.f.velocity) { motion = new CarMotion(P); for (const e of race.entries) motion.add(models.get(e)); P.velocityPass = motion.pass; }
}
const hotV = new THREE.Vector3(), shutterFor = (dt) => clamp(0.30 / 60 / Math.max(dt, 1 / 240), 0.08, 0.9); // open for 1/200 s
function airEffects(dt, scale) {
  const P = env.pipeline, cam = rig.camera; P.track(cam);
  softUniforms.tDepth.value = P.scene.depthTexture; softUniforms.uCam.value.copy(P.cam); softUniforms.uRes.value.set(P.pw, P.ph);
  if (steam) steam.update(dt, cam.position);
  if (motes) motes.update(dt, cam, scale * env.pipeline.pr);
  if (motion && P.on.velocity && !inCabin()) motion.update(dt || 1 / 60, cam, shutterFor(dt));
  if (haze && P.on.haze) {
    haze.begin();
    for (const e of race.entries) {
      const v = e.vehicle, m = models.get(e); if (v.p.ev || camDist(v.x, v.z) > 34 || !m.exhaust?.length) continue;
      const load = clamp(0.35 + v.controls.throttle * 0.5 + m.fire.glow, 0, 1.2) * clamp(v.rpm / v.p.engine.redline, 0.25, 1), away = clamp(v.speed / 40, 0, 1);
      m.exhaust[0].updateWorldMatrix(true, false); hotV.setFromMatrixPosition(m.exhaust[0].matrixWorld); const s = Math.sin(v.yaw), c = Math.cos(v.yaw);
      haze.add(hotV.x - s * 0.25, hotV.y + 0.12, hotV.z - c * 0.25, load * (1 - away * 0.55), 1.1, 0.75);
      haze.add(hotV.x - s * (0.8 + away), hotV.y + 0.30, hotV.z - c * (0.8 + away), load * 0.7 * (1 - away * 0.6), 1.5, 1.1);
      if (m.fire.glow > 0.2) haze.add(hotV.x - s * 0.4, hotV.y + 0.1, hotV.z - c * 0.4, 1, 1.4, 1.0);
    }
  }
}
// Every shader variant the race can need is built behind the loading screen:
// hidden objects (exhaust flames, far LODs, brake glow) and the faded paint of
// a recovering car would otherwise compile mid-race and freeze a frame.
async function precompile() {
  const hidden = [], cool = world.scenery.warm?.(), still = life?.warm();
  // (smoke, sparks and the rest wait in a scene of their own)
  for (const s of [env.scene, fxScene]) s.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } });
  const other = [...models.values()].find((m) => m !== models.get(race.player));
  if (other) { other.mats.paint.transparent = true; other.mats.paint.opacity = 0.55; }
  // compileAsync lets the GPU driver build the programs in parallel
  // (KHR_parallel_shader_compile) instead of blocking the page while it links them
  // three keys programs on the target they draw into: with post-processing the scene
  // renders into the pipeline's HDR buffer, so compile against that, not the canvas
  const r = env.renderer, prevTarget = r.getRenderTarget();
  r.setRenderTarget(env.pipeline.scene);
  let compiling;
  try { compiling = r.compileAsync(env.scene, rig.camera); } catch { r.compile(env.scene, rig.camera); }
  r.setRenderTarget(prevTarget);
  try { await compiling; } catch { /* the first render compiles whatever is left */ }
  await yieldTask('shaders');
  // upload the generated textures one at a time rather than all inside the first frame
  const texs = new Set();
  env.scene.traverse((o) => {
    for (const m of [].concat(o.material || [])) for (const k of ['map', 'normalMap', 'roughnessMap', 'emissiveMap', 'alphaMap', 'metalnessMap']) if (m[k]?.isTexture) texs.add(m[k]);
  });
  let n = 0;
  for (const t of texs) { env.renderer.initTexture(t); if (++n % 3 === 0) await yieldTask(); }
  await yieldTask('textures');
  {
    // draw the bare scene into the pipeline's buffer in a few slices (each uploads its
    // own geometry and compiles any shadow variants), letting the page breathe between
    // them, before the post-processing passes run for the first time
    r.setRenderTarget(env.pipeline.scene);
    const all = [];
    env.scene.traverse((o) => { if ((o.isMesh || o.isPoints || o.isLine) && o.visible) all.push(o); });
    const cost = (o) => o.geometry?.attributes?.position?.count || 1;
    const total = all.reduce((a, o) => a + cost(o), 0), slices = 4;
    // an empty pass first: buffer allocation, shadow map and sky set-up are a fixed
    // cost of their own, separate from uploading the geometry below
    for (const o of all) o.visible = false;
    r.render(env.scene, rig.camera);
    r.setRenderTarget(prevTarget);
    await yieldTask('render set-up');
    r.setRenderTarget(env.pipeline.scene);
    for (let k = 0, start = 0; k < slices && start < all.length; k++) {
      let acc = 0, end = start;
      while (end < all.length && (acc < total / slices || k === slices - 1)) acc += cost(all[end++]);
      for (let i = 0; i < all.length; i++) all[i].visible = i >= start && i < end;
      r.render(env.scene, rig.camera);
      start = end;
      r.setRenderTarget(prevTarget);
      await yieldTask(`scene slice ${k}`);
      r.setRenderTarget(env.pipeline.scene);
    }
    for (const o of all) o.visible = true;
    r.setRenderTarget(prevTarget);
  }
  airEffects(0, 600); world.water.update(0, env, rig.camera, tmpV);
  if (cool && env.reflections) env.reflections.full = true; // reflections draw into another kind of picture
  env.pipeline.warm = true; env.render(rig.camera, { dt: 0, shutter: 0.4, car: cool ? models.get(race.player) : undefined }); if (cool && env.q.dof && settings.dof !== false) { const P = env.pipeline, a = P.dof.aperture; P.on.dof = true; P.dof.aperture = 0.5; env.render(rig.camera, { dt: 0, shutter: 0.4 }); P.on.dof = false; P.dof.aperture = a; } /* the TV camera's lens */ env.pipeline.warm = false; // also builds shadow-depth and post-processing programs
  if (other) { other.mats.paint.transparent = false; other.mats.paint.opacity = 1; }
  for (const o of hidden) o.visible = false;
  for (const m of models.values()) m.trim?.();
  cool?.(); still?.();
  world.scenery.dirty = true; // visibility was forced above: refill on the next frame
  if (env.reflections) env.reflections.full = true;
}

function resize() {
  needsRender = true;
  const w = window.innerWidth, h = window.innerHeight;
  env.resize(w, h, rig.camera);
}

// The car as it stands between the last two physics steps: place, body, suspension,
// steering and wheel angle. One object per car, filled anew on every call.
function pose(e) {
  const v = e.vehicle, p = e.prev, o = e.view ||= { x: 0, y: 0, z: 0, yaw: 0, grade: 0, susp: { pitch: 0, roll: 0, heave: 0 }, wheels: [0, 1, 2, 3].map(() => ({ steer: 0, zRel: 0, rot: 0, omega: 0 })) };
  // a car that was put somewhere else (recovery, pit box) must not be drawn half way there
  const jump = !p || Math.abs(v.x - p.x) + Math.abs(v.z - p.z) > 3, a = jump ? 1 : race.alpha, q = jump ? v : p, mix = (from, to) => from + (to - from) * a;
  let dy = v.yaw - q.yaw;
  if (dy > Math.PI) dy -= Math.PI * 2; else if (dy < -Math.PI) dy += Math.PI * 2;
  o.x = mix(q.x, v.x); o.y = mix(q.y, v.y); o.z = mix(q.z, v.z); o.yaw = q.yaw + dy * a;
  const S = v.susp, W = v.wheels, k = jump ? null : p.wheels;
  o.susp.pitch = k ? mix(p.pitch, S.pitch) : S.pitch; o.susp.roll = k ? mix(p.roll, S.roll) : S.roll; o.susp.heave = k ? mix(p.heave, S.heave) : S.heave;
  for (let i = 0; i < 4; i++) {
    const w = W[i], to = o.wheels[i], j = i * 3;
    to.steer = k ? mix(k[j], w.steer) : w.steer; to.zRel = k ? mix(k[j + 1], w.zRel) : w.zRel; to.rot = k ? mix(k[j + 2], w.rot) : w.rot; to.omega = w.omega || 0;
  }
  // slope of the road between two of its sections: taken from the nearest one it would jump
  let s = v.q.s || 0; if (k && Math.abs(s - p.s) < 5) s = mix(p.s, s);
  const at = track.wrapS(s) / track.ds, i = Math.floor(at), f = at - i, g = track.grade; o.grade = g[track.wrap(i)] * (1 - f) + g[track.wrap(i + 1)] * f;
  return o;
}

function buildRacingLine() {
  if (settings.racingLine === 'off' || roam) return;
  const N = track.N, prof = speedProfile(track, race.player.vehicle, 0.97);
  const pos = [], col = [], idx = [];
  const w = 0.45;
  for (let i = 0; i <= N; i++) {
    const k = i % N, k2 = (k + 1) % N;
    const tx = track.lineX[k2] - track.lineX[k], tz = track.lineZ[k2] - track.lineZ[k];
    const l = Math.hypot(tx, tz) || 1;
    const nx = tz / l * w, nz = -tx / l * w;
    const y = track.py[k] + 0.045;
    // four points across: the outer ones are clear, which gives the band soft edges
    for (const f of [1.25, 0.75, -0.75, -1.25]) pos.push(track.lineX[k] + nx * f, y, track.lineZ[k] + nz * f);
    // look a few metres ahead so the colour change leads the braking point
    const ahead = prof[(k + 8) % N], here = prof[k];
    const braking = ahead < here - 0.4;
    const apex = settings.racingLine === 'full' && Math.abs(track.lineCurv[k]) > 0.012 && !braking;
    let c;
    if (braking) c = [1, 0.16, 0.12, 0.75];
    else if (apex) c = [1, 0.78, 0.15, 0.6];
    else c = settings.racingLine === 'full' ? [0.2, 0.9, 0.45, 0.45] : [0.2, 0.9, 0.45, 0];
    const clear = [c[0], c[1], c[2], 0]; col.push(...clear, ...c, ...c, ...clear);
    if (i < N) for (let q = 0; q < 3; q++) { const v = i * 4 + q; idx.push(v, v + 1, v + 4, v + 1, v + 5, v + 4); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  g.setIndex(idx);
  lineMesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, polygonOffset: true, polygonOffsetFactor: -4 }));
  lineMesh.renderOrder = 2;
  env.scene.add(lineMesh);
}

function buildGhost() {
  const g = save0.ghosts[recordKey(track.def.id, car.id)];
  if (!g || !g.trace || g.trace.length < 10) return;
  const m = buildCar(car, { body: '#9fe8ff', accent: '#ffffff' }, save0.profile.number, { rearWing: setup.rearWing });
  if (m.supercar) m.setDetail(1); // see-through anyway: the light model will do
  m.root.traverse((o) => {
    if (o.isMesh || o.isSprite) {
      o.castShadow = false;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      o.material = mats.map((mt) => { const c = mt.clone(); c.transparent = true; c.opacity = 0.28; c.depthWrite = false; return c; });
      if (o.material.length === 1) o.material = o.material[0];
    }
  });
  m.root.rotation.order = 'YXZ';
  env.scene.add(m.root);
  m.root.name = 'ghost';
  ghost = { model: m, trace: g.trace, time: g.time, k: 0 };
}

function updateGhost() {
  if (!ghost) return;
  const e = race.player;
  const t = race.time - e.lapStart;
  const tr = ghost.trace;
  if (e.lap === 0 && e.nextLine === 0) { ghost.model.root.visible = false; return; }
  if (t < ghost.k && ghost.k > 0) ghost.k = 0;
  let k = ghost.k;
  while (k < tr.length - 2 && tr[k + 1][0] <= t) k++;
  if (t < tr[0][0] || t > tr[tr.length - 1][0]) { ghost.model.root.visible = false; return; }
  ghost.k = k;
  const a = tr[k], b = tr[k + 1];
  const f = clamp((t - a[0]) / Math.max(1e-3, b[0] - a[0]), 0, 1);
  const x = a[1] + (b[1] - a[1]) * f, z = a[2] + (b[2] - a[2]) * f;
  let dy = b[3] - a[3]; if (dy > Math.PI) dy -= Math.PI * 2; if (dy < -Math.PI) dy += Math.PI * 2;
  const q = track.project(x, z, -1, {});
  const r = ghost.model.root;
  r.visible = true;
  r.position.set(x, q.y, z);
  r.rotation.y = a[3] + dy * f;
}

// ------------------------------------------------------------------ input
function bindInput() {
  const pv = () => race.player.vehicle;
  input.on('shiftUp', () => { if (!settings.autoGears || pv().p.ev) pv().shift(1); });
  input.on('shiftDown', () => { if (!settings.autoGears || pv().p.ev) pv().shift(-1); });
  input.on('camera', () => { rig.next(); settings.camera = rig.mode; persistSettings(); });
  input.on('pause', () => togglePause());
  input.on('pit', () => {
    const e = race.player;
    if (race.timeTrial || e.pitState) return;
    e.pitRequested = !e.pitRequested;
    race.message(e.pitRequested ? 'Pit this lap' : 'Pit stop cancelled', 'info');
  });
  input.on('reset', () => {
    const e = race.player;
    if (race.phase === 'green' && !e.pitState && !e.finished && (roam || e.vehicle.speed < 8)) race.recoverCar(e);
  });
  input.on('drs', () => { const v = pv(); if (v.drsAvailable) v.drsOpen = !v.drsOpen; });
  if (roam) { input.on('map', () => openMap()); hud.onMap = () => openMap(); document.getElementById('btnMap')?.addEventListener('click', () => openMap()); }
  input.on('mute', () => { const m = audio.toggleMute(); race.message(m ? 'Audio muted' : 'Audio on', 'info'); });
  input.on('music', () => { const on = (settings.musicVolume ?? 0.45) > 0; if (on) musicWas = settings.musicVolume; settings.musicVolume = on ? 0 : musicWas || 0.45; persistSettings(); race.message(on ? 'Music off' : 'Music on', 'info'); });
  input.on('stats', () => { settings.showStats = !settings.showStats; if (settings.showStats) statsText = sceneryStats(); persistSettings(); });
  input.on('photo', () => togglePhoto());
  input.on('tower', () => document.getElementById('hud').classList.toggle('compact'));
  document.getElementById('btnStart').addEventListener('click', begin);
  document.addEventListener('keydown', (e) => { if (!started && ready && (e.code === 'Enter' || e.code === 'Space') && document.getElementById('startCard').classList.contains('show')) begin(); });
  document.getElementById('btnResume').addEventListener('click', () => togglePause(false));
  document.getElementById('btnPhoto').addEventListener('click', () => togglePhoto());
  document.getElementById('btnRestart').addEventListener('click', () => location.reload());
  document.getElementById('btnRetire').addEventListener('click', () => { togglePause(false); retire(); });
  document.getElementById('btnQuit').addEventListener('click', () => { location.href = page('index'); });
  document.getElementById('btnResults').addEventListener('click', () => { location.href = page('results'); });
  const pitSel = document.getElementById('pitCompound');
  pitSel.innerHTML = Object.values(COMPOUNDS).map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  pitSel.value = weatherId === 'rain' ? 'wet' : setup.compound === 'soft' ? 'medium' : setup.compound;
  cfg.pitCompound = pitSel.value;
  pitSel.addEventListener('change', () => { race.cfg.pitCompound = pitSel.value; });
  // physics can be switched mid-race; it only changes how the player's car handles
  const physSel = document.getElementById('pausePhysics');
  physSel.value = settings.physics === 'real' ? 'real' : 'simple';
  physSel.addEventListener('change', () => {
    settings.physics = physSel.value;
    const pv = race.player.vehicle;
    pv.opts.arcade = physSel.value === 'simple'; pv.arcadeDrift = 0;
    persistSettings();
  });
  const camSel = document.getElementById('pauseCam');
  camSel.value = rig.mode;
  camSel.addEventListener('change', () => { rig.mode = camSel.value; rig.init = false; settings.camera = rig.mode; persistSettings(); });
  const lineSel = document.getElementById('pauseLine');
  lineSel.value = settings.racingLine;
  lineSel.addEventListener('change', () => { settings.racingLine = lineSel.value; persistSettings(); if (lineMesh) { env.scene.remove(lineMesh); lineMesh = null; } buildRacingLine(); });
  for (const id of ['abs', 'tc']) {
    const el = document.getElementById('pause_' + id);
    el.checked = settings[id];
    el.addEventListener('change', () => { settings[id] = el.checked; race.player.vehicle.opts[id] = el.checked; persistSettings(); });
  }
  const pitBtn = document.getElementById('btnPit');
  pitBtn.addEventListener('click', () => { const e = race.player; if (!race.timeTrial && !e.pitState) { e.pitRequested = true; race.message('Pit this lap', 'info'); } togglePause(false); });
}

// distance driven in the city counts for the career
let banked = 0;
function bank() { if (!roam || !race) return; const km = (race.player.driven - banked) / 1000; if (km < 0.01) return; banked = race.player.driven; const d = load(); d.profile.distance += km; save(d); }
if (roam) { window.addEventListener('pagehide', bank); document.addEventListener('visibilitychange', () => { if (document.hidden) bank(); }); }

function persistSettings() { const d = load(); d.settings = settings; save(d); }

function begin() {
  if (started || !ready) return;
  started = true;
  document.getElementById('hud').classList.add('live');
  document.getElementById('startCard').classList.remove('show');
  audio.start(car);
  last = performance.now();
  env.dyn.cool = 3; // the first frames with a full grid say little about the race
}

function togglePhoto() {
  if (photo.on) { photo.exit(); return; }
  if (!started || finished) return;
  if (!paused) togglePause(true); // the race waits behind the camera
  document.body.classList.add('photo-on'); photo.enter();
}

function togglePause(force) {
  if (photo?.on) { photo.exit(); return; }
  if (!started || finished) return;
  paused = force === undefined ? !paused : force;
  document.getElementById('pause').classList.toggle('show', paused);
  document.getElementById('pauseInfo').innerHTML = pauseInfo();
  if (paused) audio.suspend(); else { audio.resume(); last = performance.now(); }
}

// the map covers the whole picture: the world waits behind it and nothing is drawn
let mapFromPause = false;
function openMap() { if (!cityMap || !started || finished || cityMap.shown) return; if (photo.on) photo.exit(); mapFromPause = paused; paused = true; audio.suspend(); document.getElementById('pause').classList.remove('show'); cityMap.open(); }
function mapClosed() { input.keys.clear(); if (mapFromPause) { togglePause(true); return; } paused = false; audio.resume(); last = performance.now(); }

function pauseInfo() {
  const e = race.player, v = e.vehicle, mph = settings.units === 'mph';
  if (roam) return `<div><span>Driven</span><b>${(e.driven / (mph ? 1609.34 : 1000)).toFixed(1)} ${mph ? 'mi' : 'km'}</b></div><div><span>Top speed</span><b>${Math.round(e.topSpeed * (mph ? 2.23694 : 3.6))} ${mph ? 'mph' : 'km/h'}</b></div><div><span>City</span><b>${cityName(worldSeed)}</b></div><div><span>Damage</span><b>${Math.round(v.totalDamage() * 100)}%</b></div>`;
  return `<div><span>Position</span><b>${race.timeTrial ? '—' : 'P' + e.position}</b></div>
    <div><span>Lap</span><b>${Math.min(race.laps, e.lap + 1)} / ${race.laps}</b></div>
    <div><span>Best lap</span><b>${formatTime(e.bestLap)}</b></div>
    <div><span>Penalties</span><b>${e.penalties ? '+' + e.penalties + 's' : 'None'}</b></div>
    <div><span>Track limits</span><b>${e.warnings} / 3</b></div>
    <div><span>Tyres</span><b>${COMPOUNDS[e.compound].name} · ${Math.round((1 - Math.max(...v.wheels.map((w) => w.wear))) * 100)}%</b></div>`;
}

// ------------------------------------------------------------------ rendering per frame
const tmpV = new THREE.Vector3();
let lampTimer = 0;
// Distances at which a car changes to its next simpler form. The full hypercar model
// is only worth its cost close to the camera: the player's car keeps it (except on
// Low), rivals get it alongside on High and Ultra. The last step is a picture.
// Once taken, a step is only reversed 10 % closer in, so nothing flickers at an edge.
const PICTURE = 3;
function carDetail(m, mine, dist) {
  const q = env.qualityName, full = q === 'low' ? 0 : mine ? (q === 'medium' ? 4.6 : 26) : q === 'medium' ? 0 : 12, far = carPics && !m._ghost ? (q === 'low' ? 170 : q === 'medium' ? 230 : 320) : Infinity;
  const steps = m.supercar ? [full, q === 'low' ? 30 : q === 'medium' ? 45 : 80, far] : mine ? [Infinity, Infinity, far] : [35, 140, far], was = m.step ?? 0;
  let l = 0; while (l < PICTURE && dist >= steps[l] * (l < was ? 0.9 : 1)) l++; return m.step = l;
}
const inCabin = () => rig.mode === 'cockpit' && !photo.on;
const dash = { lap: 0, pos: 0, time: 0 };
function dashInfo(e) { dash.lap = Math.min(race.laps || 99, Math.max(1, e.lap + 1)); dash.pos = e.position; dash.time = race.phase === 'grid' || race.phase === 'lights' ? 0 : race.time - e.lapStart; return dash; }
function syncModels(dt) {
  const night = env.night, wet = WEATHER[weatherId].wet > 0;
  const zoom = Math.tan(rig.camera.fov * Math.PI / 360) / 0.6; carPics?.begin(); let at = -1;
  for (const e of race.entries) {
    at++; const m = models.get(e), v = e.vehicle;
    const ps = pose(e);
    m.root.position.set(ps.x, ps.y, ps.z); indoorAt(ps.x, ps.y + 0.5, ps.z, m.inLight.value);
    m.root.rotation.y = ps.yaw;
    // pitch the chassis with the road gradient along the car's heading
    const along = Math.cos(ps.yaw - track.heading[v.q.i >= 0 ? v.q.i : 0]);
    if (track.slope) { const g = track.slope(ps.x, ps.z), s = Math.sin(ps.yaw), c = Math.cos(ps.yaw); m.root.rotation.x = -Math.atan(g[0] * s + g[1] * c); m.root.rotation.z = Math.atan(g[0] * c - g[1] * s); } // open ground: the slope under the car, whichever street it is on
    else m.root.rotation.x = -Math.atan(ps.grade * along);
    m.root.visible = true;
    let upshift = false;
    for (const ev of v.events) {
      if (ev.type === 'shift' && ev.dir > 0) upshift = true;
      if (ev.type === 'wall' && ev.speed > 2.5) { onImpact(e, ev.speed, ev.x, ev.z); if (e.isPlayer) input.rumble(Math.min(1, ev.speed / 12), 0.6, 120 + Math.min(300, ev.speed * 25)); }
      else if (ev.type === 'wall' && ev.scrape > 5 && ev.kind !== 'tyres' && Math.random() < 0.6) {
        // bodywork grinding along steel or concrete
        if (e.isPlayer) { audio.drag(ev.scrape); if (Math.random() < 0.3) audio.oneShot('spark', 1); }
        const n = Math.min(6, 1 + Math.round(ev.scrape / 8));
        for (let k = 0; k < n; k++) sparks.emit(ev.x, v.y + 0.25, ev.z, v.vx * 0.7 + (Math.random() - 0.5) * 3, Math.random() * 2.5, v.vz * 0.7 + (Math.random() - 0.5) * 3, 0.14, 0.2 + Math.random() * 0.3, 1, 1, 0.6, 0.22, 0);
      }
      if (ev.type === 'shiftDenied' && e.isPlayer) race.message('Downshift refused — over-rev protection', 'warn');
    }
    v.events.length = 0;
    const pop = m.fire.update(started && !paused ? dt : 0, v, upshift); if (pop) popSound(e, pop);
    const inside = e.isPlayer && !!m.cockpit && inCabin();
    const detail = inside ? (m.step = 0) : carDetail(m, e.isPlayer, camDist(ps.x, ps.z) * zoom);
    const f = fleetAt[at] ?? -1, shared = f >= 0 && !(e.isPlayer && env.pipeline.carLayer) && detail > 0 && detail < PICTURE && !v.ghost;
    if (f >= 0) fleet.set(f, shared ? detail : -1);
    if (detail === PICTURE) { m.root.visible = false; carPics.add(at, ps.x, ps.y, ps.z, ps.yaw); } else { m.setDetail(shared ? -1 : detail); m.update(v, { night, wet, view: ps, close: !inside && camDist(ps.x, ps.z) * zoom < 4 }); }
    if (e.isPlayer) env.pipeline.temporal && (env.pipeline.temporal.cabin = inside ? 0.05 / 2.4 : 0); // nearer than 2.4 m, see temporal.js
    if (e.isPlayer && m.cockpit) { m.cockpit.show(inside, input.lookBack); m.cockpit.update(ps, v, dashInfo(e)); }
    // ghosting cars (recovered / pit lane) fade slightly
    if (e.vehicle.ghost !== m._ghost) {
      m._ghost = e.vehicle.ghost;
      m.mats.paint.transparent = m._ghost; m.mats.paint.opacity = m._ghost ? 0.55 : 1;
    }
  }
  carPics?.end();
}

// the bang belongs to the flame that starts in this frame; rivals are heard close by
const POP_RANGE = 55;
function popSound(e, power) {
  if (e.isPlayer) { audio.oneShot('pop', power); return; }
  const c = rig.camera, dx = e.vehicle.x - c.position.x, dz = e.vehicle.z - c.position.z, d = Math.hypot(dx, dz); if (d > POP_RANGE) return;
  const m = c.matrixWorld.elements; audio.oneShot('pop', power * 0.7 * (1 - d / POP_RANGE) ** 2, (dx * m[0] + dz * m[2]) / Math.max(d, 1));
}
// after the cars and the camera have their places for this frame
function drawFlames() {
  if (!flames) return; flames.begin(); const cam = rig.camera, range = env.q.flames.range;
  for (const e of race.entries) {
    const m = models.get(e), v = e.vehicle; if (!m.fire.burning || !m.root.visible || v.ghost || camDist(v.x, v.z) > range) continue;
    if (m.exhaust.length) flames.add(m.exhaust, m.fire, v.speed, cam);
  }
  flames.end();
}

function onImpact(e, speed, x, z) {
  const y = e.vehicle.y + 0.4;
  const n = Math.min(40, Math.round(speed * 2));
  for (let k = 0; k < n; k++) sparks.emit(x, y, z, (Math.random() - 0.5) * 10 + e.vehicle.vx * 0.4, Math.random() * 6, (Math.random() - 0.5) * 10 + e.vehicle.vz * 0.4, 0.22, 0.25 + Math.random() * 0.4, 1, 1, 0.55, 0.2, 0);
  for (let k = 0; k < 6; k++) smoke.emit(x, y, z, (Math.random() - 0.5) * 2, 1, (Math.random() - 0.5) * 2, 1.0, 1.2, roam ? 0.14 : 0.35, 0.5, 0.49, 0.47, 2.2);
  // bits of bodywork, or rubber from a tyre wall
  const paint = new THREE.Color(e.color); for (let k = 0; k < Math.min(14, speed * 0.7); k++) { const own = Math.random() < 0.5, c = own ? [paint.r * 0.8, paint.g * 0.8, paint.b * 0.8] : [0.05, 0.055, 0.06]; debris.emit(x, y, z, (Math.random() - 0.5) * 7 + e.vehicle.vx * 0.3, 1.5 + Math.random() * 4.5, (Math.random() - 0.5) * 7 + e.vehicle.vz * 0.3, 0.02 + Math.random() * 0.055, 1.6 + Math.random() * 1.6, 1, ...c, 0, (Math.random() - 0.5) * 24); }
  if (e.isPlayer || camDist(x, z) < 60) audio.oneShot('impact', speed);
  if (e.isPlayer) flash = Math.min(0.5, speed * 0.03);
}

// traffic and people, and the horns that are heard of them
function updateLife(dt) {
  life.alpha = race.alpha; life.update(dt, rig.camera, race.player.vehicle); const E = life.traffic.events, m = rig.camera.matrixWorld.elements;
  for (const e of E) { const d = camDist(e.x, e.z); if (e.type === 'horn' && d < 90) { audio.hornPitch = e.pitch; audio.oneShot('horn', e.k / (1 + (d / 14) ** 2) ** 0.7, ((e.x - rig.camera.position.x) * m[0] + (e.z - rig.camera.position.z) * m[2]) / Math.max(d, 1)); } } E.length = 0;
  for (const e of life.loose.events) if (camDist(e.x, e.z) < 80) { // something was knocked over: a clank, dust, chips
    audio.oneShot('impact', Math.min(9, e.speed * Math.min(1, e.heavy / 120) * 0.6 + 1)); const y = race.player.vehicle.y + 0.35; if (e.post) for (let k = 0; k < 8; k++) sparks.emit(e.x, y, e.z, (Math.random() - 0.5) * 6, Math.random() * 4, (Math.random() - 0.5) * 6, 0.14, 0.3, 1, 1, 0.6, 0.2, 0);
    for (let k = 0; k < 3; k++) smoke.emit(e.x, y, e.z, (Math.random() - 0.5) * 2, 0.8, (Math.random() - 0.5) * 2, 0.7, 0.9, 0.22, 0.5, 0.48, 0.45, 1.6); if (e.heavy > 40) flash = Math.max(flash, Math.min(0.2, e.speed * 0.008)); }
  life.loose.events.length = 0;
}

function camDist(x, z) { const c = rig.camera.position; return Math.hypot(c.x - x, c.z - z); }

const DIRT = { [SURF.GRASS]: [0.36, 0.34, 0.22], [SURF.GRAVEL]: [0.62, 0.56, 0.45], [SURF.RUNOFF]: [0.5, 0.5, 0.5] };
function wheelEffects(dt) {
  const wet = WEATHER[weatherId].wet > 0;
  // smoke and spray are unlit sprites: darken them to the scene's light level
  const lum = env.night ? 0.2 : WEATHER[weatherId].cloud > 0.7 ? 0.62 : 1;
  for (let n = 0; n < race.entries.length; n++) {
    const e = race.entries[n], v = e.vehicle;
    const d = camDist(v.x, v.z);
    if (d > 220) { for (let i = 0; i < 4; i++) skids.add(n * 4 + i, 0, 0, 0, 0, 0, 0); continue; }
    const sinY = Math.sin(v.yaw), cosY = Math.cos(v.yaw);
    const fzNom = v.mass * 9.81 / 4;
    for (let i = 0; i < 4; i++) {
      const w = v.wheels[i];
      const x = v.x + sinY * w.pF + cosY * w.pL, z = v.z + cosY * w.pF - sinY * w.pL;
      const dirX = Math.sin(v.yaw + w.steer), dirZ = Math.cos(v.yaw + w.steer);
      const loose = w.surface === SURF.GRASS || w.surface === SURF.GRAVEL;
      const slipI = clamp((w.slip - 0.92) * 1.6, 0, 1) * clamp(w.fz / fzNom, 0.3, 1.4);
      const lockI = w.omega === 0 && v.speed > 3 ? 1 : 0;
      let skidI = Math.max(slipI, lockI) * (v.speed > 2 ? 1 : 0);
      if (loose && v.speed > 2) skidI = Math.max(skidI, 0.35);
      const col = loose ? DIRT[w.surface] : [0.03, 0.03, 0.035];
      skids.add(n * 4 + i, x, v.y, z, dirX, dirZ, skidI * (wet && !loose ? 0.4 : 1), 0.3, col);
      // tyre smoke from sliding rubber
      if (!loose && !wet && w.slipV > 4 && w.slip > 1.15 && Math.random() < 0.55) {
        const a = clamp((w.slipV - 4) / 12, 0.1, 0.55);
        smoke.emit(x, v.y + 0.3, z, v.vx * 0.25 + (Math.random() - 0.5), 0.6 + Math.random() * 0.6, v.vz * 0.25 + (Math.random() - 0.5), 1.0, 1.6 + Math.random(), a, 0.86 * lum, 0.86 * lum, 0.88 * lum, 3.2);
      }
      // dust / gravel thrown up
      // (grass throws a little debris, gravel a proper cloud)
      const gravel = w.surface === SURF.GRAVEL;
      if (loose && v.speed > 6 && Math.random() < (gravel ? 0.45 : 0.12)) {
        const c = DIRT[w.surface];
        smoke.emit(x, v.y + 0.2, z, v.vx * 0.3 + (Math.random() - 0.5) * 2, 0.6 + Math.random() * 0.8, v.vz * 0.3 + (Math.random() - 0.5) * 2, 0.8, gravel ? 1.4 : 0.9, gravel ? 0.32 : 0.16, c[0] * lum, c[1] * lum, c[2] * lum, gravel ? 2.4 : 1.6);
      }
      // standing water: a splash to the side and rings on the surface
      if (wet && d < 60 && track.sky[v.q.i >= 0 ? v.q.i : 0] > 0.5 && Math.abs(w.lat) < track.halfW && v.speed > 1 && puddleAt(w.lat, v.q.s + w.pF * Math.cos(v.yaw - track.heading[v.q.i >= 0 ? v.q.i : 0]))) {
        if (e.isPlayer && v.speed > 8 && Math.random() < 0.06) audio.oneShot('splash', Math.min(1.4, v.speed / 30));
        world.water.ripples?.drop(x, z, 0.35, Math.min(0.9, 0.12 + v.speed * 0.02));
        if (spray && v.speed > 6) for (let k = 0; k < 2; k++) { const o = Math.sign(w.pL) * (1.5 + Math.random() * 2.5) * Math.min(1, v.speed / 25); spray.emit(x + cosY * o * 0.1, v.y + 0.06, z - sinY * o * 0.1, v.vx * 0.45 + cosY * o, 1.2 + Math.random() * 2.2, v.vz * 0.45 - sinY * o, 0.22, 0.45 + Math.random() * 0.25, 0.3, 0.86 * lum, 0.89 * lum, 0.94 * lum, 1.8); drops.emit(x + cosY * o * 0.1, v.y + 0.06, z - sinY * o * 0.1, v.vx * 0.5 + cosY * o * 1.3, 1.5 + Math.random() * 2.5, v.vz * 0.5 - sinY * o * 1.3, 0.05 + Math.random() * 0.05, 0.6, 0.7, 0.8 * lum, 0.83 * lum, 0.88 * lum, 0); }
      }
      // spray from the rear tyres in the wet
      if (spray && !w.front && track.sky[v.q.i >= 0 ? v.q.i : 0] > 0.3 && v.speed > 12 && d < 160) {
        const n = Math.min(3, Math.floor(v.speed / 18));
        for (let k = 0; k < n; k++) spray.emit(x - sinY * 0.4, v.y + 0.25, z - cosY * 0.4, v.vx * 0.55 + (Math.random() - 0.5) * 3, 0.6 + Math.random() * 1.6, v.vz * 0.55 + (Math.random() - 0.5) * 3, 0.9, 0.7 + Math.random() * 0.5, 0.1, 0.82 * lum, 0.85 * lum, 0.9 * lum, 3.2);
      }
    }
    // skid blocks striking the road when the floor bottoms out
    if (v.bottoming > 0.5 && v.speed > 40 && Math.random() < 0.5) {
      for (let k = 0; k < 4; k++) sparks.emit(v.x - sinY * 1.2, v.y + 0.05, v.z - cosY * 1.2, v.vx * 0.6 + (Math.random() - 0.5) * 4, Math.random() * 3, v.vz * 0.6 + (Math.random() - 0.5) * 4, 0.16, 0.2 + Math.random() * 0.25, 1, 1, 0.62, 0.25, 0);
    }
  }
  skids.flush();
}

// ------------------------------------------------------------------ race events
function raceEvents() {
  for (const ev of race.events) {
    if (ev.type === 'light') audio.oneShot('beep');
    else if (ev.type === 'go') { audio.oneShot('go'); hud.showBanner('Go!', 'go', 1.4); }
    else if (ev.type === 'contact' && ev.speed > 1.5) {
      if (ev.player || camDist(ev.x, ev.z) < 80) audio.oneShot('impact', ev.speed);
      for (let k = 0; k < Math.min(20, ev.speed * 2); k++) sparks.emit(ev.x, 0.4 + track.py[track.project(ev.x, ev.z, -1, {}).i], ev.z, (Math.random() - 0.5) * 8, Math.random() * 4, (Math.random() - 0.5) * 8, 0.2, 0.3, 1, 1, 0.6, 0.2, 0);
      if (ev.player) flash = Math.min(0.45, ev.speed * 0.03);
    } else if (ev.type === 'penalty') { flash = 0.5; const p = race.player.penaltyLog.at(-1); hud.showBanner(`+${p.seconds} s penalty<small>${p.reason}</small>`, 'penalty', 3); }
    else if (ev.type === 'bestLap') hud.showBanner(`Personal best<small>${formatTime(ev.time)}</small>`, 'best', 2.5);
    else if (ev.type === 'finish') onPlayerFinish();
  }
  race.events.length = 0;
  for (const e of race.entries) if (e.lap !== e._lapSeen) { e._lapSeen = e.lap; e.posHist.push(e.position); }
}

function onPlayerFinish() {
  const e = race.player;
  hud.showBanner(race.timeTrial ? `Session complete<small>Best ${formatTime(e.bestLap)}</small>` : `P${e.position}<small>Finished</small>`, 'finish', 6);
  if (race.timeTrial) race.done = true;
}

function retire() {
  const e = race.player;
  e.retired = true; e.vehicle.retired = true;
  race.message('Retired from the session', 'warn');
  for (const o of race.entries) if (!o.finished) { o.finished = true; o.finishTime = null; o.dnfTime = true; race.finishOrder.push(o); }
  race.done = true;
}

// ------------------------------------------------------------------ results & save game
function finishRace() {
  if (finished) return;
  finished = true;
  const e = race.player;
  const cls = race.classification();
  const me = cls.find((r) => r.isPlayer);
  const result = {
    date: Date.now(), mode, trackId: track.def.id, carId: car.id, laps: race.laps, weather: weatherId, time: timeId,
    difficulty: ev.difficulty, trackLength: track.length,
    classification: cls.map((r) => ({ ...r, penaltyLog: r.penaltyLog })),
    player: {
      pos: me.pos, startPos: e.startPos, laps: e.laps, bestLap: e.bestLap, topSpeed: e.topSpeed, maxG: e.maxG,
      penalties: e.penalties, penaltyLog: e.penaltyLog, warnings: e.warnings, pitStops: e.pitStops, retired: !!e.retired,
      telemetry: e.bestTelemetry || e.lastTrace || [], damage: e.vehicle.totalDamage(),
      tyreWear: e.vehicle.wheels.map((w) => w.wear), fuelLeft: e.vehicle.fuel / 0.74,
    },
    lapChart: race.entries.map((o) => ({ code: o.code, color: o.color, isPlayer: o.isPlayer, positions: o.posHist })),
    fastest: race.bestLap ? { code: race.bestLap.entry.code, name: race.bestLap.entry.name, time: race.bestLap.time, isPlayer: race.bestLap.entry.isPlayer } : null,
  };
  const d = load();
  const prof = d.profile;
  if (!race.timeTrial) {
    prof.races++;
    if (me.pos === 1 && !e.retired) prof.wins++;
    if (me.pos <= 3 && !e.retired) prof.podiums++;
    if (e.startPos === 1) prof.poles++;
    if (result.fastest && result.fastest.isPlayer) prof.fastestLaps++;
  }
  prof.distance += Math.max(0, e.dist) / 1000;
  prof.penalties += e.penaltyLog.length;
  const key = recordKey(track.def.id, car.id);
  if (e.bestLap && (!prof.records[key] || e.bestLap < prof.records[key].time)) {
    prof.records[key] = { time: e.bestLap, date: Date.now(), weather: weatherId };
    result.newRecord = true;
  }
  if (race.timeTrial && e.bestTelemetry && e.bestLap && (!d.ghosts[key] || e.bestLap < d.ghosts[key].time)) {
    d.ghosts[key] = { time: e.bestLap, trace: e.bestTelemetry.map((s) => [s[4], s[6], s[7], s[8]]) };
  }
  prof.history.unshift({ date: Date.now(), mode, trackId: track.def.id, carId: car.id, pos: me.pos, field: cls.length, bestLap: e.bestLap, penalties: e.penalties, retired: !!e.retired });
  prof.history = prof.history.slice(0, 40);
  if (mode === 'championship' && d.championship) {
    const c = d.championship;
    const awarded = [];
    cls.forEach((r, k) => {
      let pts = r.retired || r.total == null ? 0 : POINTS[k] || 0;
      if (r.fastest && k < 10 && pts > 0) pts += 1;
      const s = c.standings[r.code] || (c.standings[r.code] = { name: r.name, code: r.code, color: r.color, isPlayer: r.isPlayer, points: 0, wins: 0, podiums: 0 });
      s.points += pts; if (k === 0) s.wins++; if (k < 3) s.podiums++;
      awarded.push({ code: r.code, pts });
    });
    c.results.push({ trackId: track.def.id, awarded, pos: me.pos });
    c.round++;
    result.championship = { round: c.round, of: c.tracks.length, awarded };
  }
  d.lastResult = result;
  save(d);
  // finish overlay
  const fin = document.getElementById('finish');
  const rows = cls.slice(0, 10).map((r) => `<tr class="${r.isPlayer ? 'me' : ''}"><td>${r.pos}</td><td><i style="background:${r.color}"></i>${r.code}</td><td>${r.retired ? 'DNF' : r.pos === 1 ? formatTime(r.total) : typeof r.gap === 'number' ? '+' + r.gap.toFixed(3) : r.gap || 'DNF'}</td><td>${formatTime(r.bestLap)}</td><td>${r.penalties ? '+' + r.penalties + 's' : ''}</td></tr>`).join('');
  document.getElementById('finishTitle').textContent = e.retired ? 'Retired' : race.timeTrial ? 'Session complete' : `P${me.pos}`;
  document.getElementById('finishSub').textContent = race.timeTrial ? `Best lap ${formatTime(e.bestLap)}${result.newRecord ? ' · new record' : ''}` : `${track.def.name} · ${race.laps} lap${race.laps > 1 ? "s" : ""}${result.newRecord ? ' · new lap record' : ''}`;
  document.getElementById('finishTable').innerHTML = race.timeTrial ? e.laps.map((l) => `<tr><td>${l.n}</td><td>Lap</td><td>${formatTime(l.time)}</td><td>${l.valid ? '' : 'DELETED'}</td><td></td></tr>`).join('') : rows;
  fin.classList.add('show');
}

// ------------------------------------------------------------------ main loop
let cpuMs = 0; // the game's own time per frame, smoothed
let last = performance.now(), fpsAcc = 0, fpsN = 0, fps = 0, wallT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (!race) return;
  if (started && !pacer.due(now)) return;
  let dt = (now - last) / 1000; last = now;
  if (cityMap?.shown) { last = now; return; }
  // before the start the scene sits still behind the blurred briefing card:
  // draw it only when something changes instead of 60 times a second
  if (!started) { if (!needsRender) return; needsRender = false; dt = 0; }
  if (started && !paused && document.visibilityState === 'visible') {
    pacer.note(dt * 1000, Math.max(env.dyn.gpu * 1.15, cpuMs)); env.budget = pacer.budget;
    env.adapt(dt * 1000, settings.dynamicRes !== false);
    if (env.downgraded && !env._told && race.time > 8 && env.dyn.shed.length >= 2) {
      // tell the driver once the guard has had to give up more than the first effect
      env._told = true;
      race.message(`Holding 60 fps: ${env.dyn.shed.join(', ')} reduced. A lower preset in Settings runs smoother on this graphics card.`, 'info');
    }
  }
  const t0 = performance.now(); try { tick(clamp(dt, 0, 0.05), now); } catch (err) { stumble(err); }
  const cpu = performance.now() - t0; cpuMs += (cpu - cpuMs) * 0.08; dev.frame(dt * 1000, cpu, now);
}

// One frame that fails must not stop the game: say it once in the console, put right what is
// not a number any more and go on with the next.
let stumbles = 0;
function stumble(err) { if (stumbles++ < 5) console.error(err); race.mend(); race.events.length = 0; race.acc = 0; }

function simulate(dt) {
  const pv = race.player.vehicle;
  input.update(dt, pv.speed, !!pv.opts.arcade);
  // controller rumble: kerbs, grass and gravel, and locking or spinning tyres
  if (input.analog && input.pad) {
    let kerb = 0, rough = 0, slip = 0;
    for (const w of pv.wheels) { if (w.surface === 1) kerb++; else if (w.surface >= 2 && w.surface <= 3) rough++; slip = Math.max(slip, w.slip || 0); }
    const sp = Math.min(1, pv.speed / 30);
    if (kerb) input.rumble(0.25 * sp, 0.55 * sp, 90);
    else if (rough) input.rumble(0.35 * sp, 0.2 * sp, 90);
    else if (slip > 1.25 && pv.speed > 4) input.rumble(0, Math.min(0.5, (slip - 1.25) * 0.8), 70);
  }
  const raw = input.raw;
  race.update(dt, (v, sdt, r) => {
    driverAssist(v, raw, sdt, settings, assistState); // the car does what the driver says, nothing more
    // on the grid the car is held on the clutch unless the driver lets it creep forward
    if ((r.phase === 'grid' || r.phase === 'lights') && raw.throttle < 0.05) v.controls.brake = Math.max(v.controls.brake, 1);
  });
  race.mend(); race.frame(dt); if (cityMap?.drive(dt)) race.message('You have arrived', 'lap');
  raceEvents();
  wallT += dt;
  if (race.done && !finishScheduled) { finishScheduled = true; setTimeout(finishRace, race.timeTrial ? 2500 : 1500); }
}

// Performance readout (I key), refreshed twice a second
let musicWas = 0.45;
let statsText = '', photoT = 0;
const kilo = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}k` : String(n));
function sceneryStats() {
  const s = world.scenery.stats, f = env.frameInfo, sh = env.shadows.cost, mem = env.renderer.info.memory, heap = performance.memory ? ` · ${Math.round(performance.memory.usedJSHeapSize / 1048576)} MB heap` : '', live = pools.reduce((n, p) => n + p.n, 0), room = pools.reduce((n, p) => n + p.cap, 0);
  return [
    `${(1000 / Math.max(1, fps)).toFixed(1)} ms frame · ${env.dyn?.gpu ? `${env.dyn.gpu.toFixed(1)} ms GPU · ` : ''}${f.cpuMs.toFixed(1)} ms submit · ${f.calls} draw calls · ${kilo(f.triangles)} triangles`,
    `chunks ${s.visibleChunks}/${s.chunks} · ${kilo(s.drawn)} of ${kilo(s.loaded)} instances · ${kilo(s.hidden + s.hiddenTiles)} hidden behind others · ${kilo(s.cards)} pictures · road pieces ${world.batches.stats.seen}/${world.batches.stats.sections}`,
    `shadows ${sh.calls} calls ${sh.ms.toFixed(1)} ms · reflections ${f.reflectCalls} calls ${f.reflectMs.toFixed(1)} ms · particles ${live}/${room} slots`,
    ...(life ? [`traffic ${life.stats.carsDrawn}/${life.stats.cars} · people ${life.stats.peopleDrawn}/${life.stats.people} (${life.stats.full} with a skeleton) · ${life.stats.ms.toFixed(2)} ms`] : []),
    `${mem.geometries} geometries (packed ${(packed.before / 1048576).toFixed(1)} → ${(packed.after / 1048576).toFixed(1)} MB) · ${mem.textures} textures${heap}`,
  ].join('\n');
}

function tick(dt, now = performance.now()) {
  fpsAcc += dt; fpsN++; if (fpsAcc > 0.5) { fps = Math.round(fpsN / fpsAcc); fpsAcc = 0; fpsN = 0; if (settings.showStats) statsText = sceneryStats(); }
  const pv = race.player.vehicle;
  if (started && !paused) simulate(dt);
  const playerE = race.player;
  syncModels(dt);
  updateGhost();
  if (started && !paused) wheelEffects(dt);
  // camera
  const ps = pose(playerE);
  if (photo.on) photo.update(Math.min(0.05, (now - photoT) / 1000 || 0)); else rig.update(dt, pv, ps, models.get(playerE), { lookBack: input.lookBack, groundAt: world.groundAt });
  photoT = now;
  // particles
  const scale = window.innerHeight / (2 * Math.tan(THREE.MathUtils.degToRad(rig.camera.fov) / 2));
  if (!paused) { const floor = pv.y + 0.03; smoke.update(dt); sparks.update(dt, floor); debris.update(dt, floor); drops.update(dt); if (spray) spray.update(dt); }
  if (rain && !paused) rain.update(dt, rig.camera.position, pv.vx, pv.vz);
  // world animation, lights and flags
  tmpV.set(ps.x, ps.y, ps.z);
  env.followShadow(tmpV);
  tunnelLight(paused ? 0 : dt);
  world.scenery.update(rig.camera, tmpV, paused ? 0 : dt, world.tunnels); if (life) updateLife(paused || !started ? 0 : dt);
  world.water.update(paused ? 0 : dt, env, rig.camera, tmpV);
  world.batches.update(rig.camera, world.tunnels, world.scenery.horizon);
  airEffects(paused ? 0 : dt, scale); drawFlames();
  lampTimer -= dt; if (lampTimer <= 0) { lampTimer = 0.4; env.placeLamps(world.lampsNear ? world.lampsNear(rig.camera.position) : world.lamps, rig.camera.position); }
  const lightsOn = race.phase === 'lights' ? race.lights : 0;
  world.startLights.forEach((m, k) => { m.emissiveIntensity = k < lightsOn ? 6 : 0; });
  for (const mp of world.marshals) {
    const sec = race.sectorOf(mp.s);
    const yellow = race.sectorYellow[sec] > 0;
    const green = race.phase === 'green' && race.time < 12;
    const target = yellow ? 0xffd23f : race.phase === 'chequered' ? 0xffffff : green ? 0x38e07b : 0;
    if (mp._c !== target) { mp._c = target; mp.mat.emissive.setHex(target || 0x000000); mp.mat.emissiveIntensity = target ? (Math.sin(now * 0.012) > 0 ? 2.5 : 1.2) : 0; }
    else if (target) mp.mat.emissiveIntensity = Math.sin(now * 0.012) > 0 ? 2.5 : 1.2;
  }
  // audio
  if (started && !paused) {
    let rival = null, rd = Infinity;
    for (const e of race.entries) { if (e.isPlayer) continue; const dd = camDist(e.vehicle.x, e.vehicle.z); if (dd < rd) { rd = dd; rival = e.vehicle; } }
    const cam = rig.camera;
    const yaw = Math.atan2(cam.getWorldDirection(tmpV).x, tmpV.z);
    audio.update(dt, pv, rival, { x: cam.position.x, z: cam.position.z, yaw }, raceEnergy(pv, rd));
  }
  // hud + post
  if (started) hud.update(paused ? 0 : dt, { camera: rig.name, fps, res: Math.round(env.scale * 100), quality: env.qualityName, stats: settings.showStats ? statsText : '' });
  flash = Math.max(0, flash - dt * 1.6);
  const chase = rig.mode === 'chase' || rig.mode === 'far' || rig.mode === 'bonnet' || rig.mode === 'cockpit', still = paused || photo.on || !started, P = env.pipeline;
  if (!photo.on && env.q.dof && settings.dof !== false && !env.dyn.shed.includes('lens effects')) {
    // while driving everything is sharp; a TV camera behaves like a long lens
    const cam = rig.camera, d = camDist(ps.x, ps.z), tv = rig.mode === 'tv'; P.on.dof = tv;
    P.dof.focus = Math.max(3, d); P.dof.near = tv ? 1 : 0.3; P.dof.radius = tv ? 9 : 5; P.dof.aperture = tv ? clamp(12 / cam.fov, 0.3, 1.1) : 0.22;
  }
  env.render(rig.camera, {
    dt: paused ? 0 : dt, car: models.get(playerE), inside: inCabin(), flash,
    speedBlur: settings.motionBlur && chase && !still ? clamp((pv.speed - 45) / 45, 0, 1) : 0,
    // a short shutter, the same at any frame rate: a hint of speed on what moves by itself
    // (none in the cockpit: the cabin moves with the eye and has to stay sharp)
    shutter: still || inCabin() ? 0 : shutterFor(dt),
    hotRoad: env.look.haze,
  });
}

init().then(() => requestAnimationFrame(frame)).catch((err) => {
  console.error(err);
  loadingText.textContent = 'Could not start the race: ' + err.message;
  document.getElementById('startCard').classList.add('error');
});
