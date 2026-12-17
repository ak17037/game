import * as THREE from 'three';
import { Engine } from './core/Engine.js';
import { CameraDirector } from './core/CameraDirector.js';
import { PostFX } from './render/PostFX.js';
import { Particles, createRain, CarShadows, createFlames } from './render/Effects.js';
import { createFloorGradientMesh } from './shaders/floorShader.js';
import { createOcean } from './shaders/waterShader.js';
import { createMountains } from './world/Mountains.js';
import { Atmosphere } from './world/Atmosphere.js';
import { World } from './world/World.js';
import { makeAsphalt, makeTerrainDetail, makeFlakeNormal, makeBlobShadow, makeSoftSprite, makeLightPool } from './world/textures.js';
import { Traffic } from './vehicles/Traffic.js';
import { Game } from './game/Game.js';
import { EngineAudio } from './audio/EngineAudio.js';
import { UI } from './ui/ui.js';

const QUALITY = {
  PERFORMANCE: { dpr: 1, tex: 512, samples: 0 },
  HIGH: { dpr: 1.5, tex: 1024, samples: 4 },
  ULTRA: { dpr: 2, tex: 2048, samples: 4 },
};

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

async function boot() {
  const ui = new UI();
  const canvas = document.querySelector('#view');
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('hr06-settings') || '{}'); } catch (_) { saved = {}; }
  const quality = QUALITY[saved.quality] ? saved.quality : 'HIGH';
  const q = QUALITY[quality];

  // --- Engine (spec): locked 60 Hz sim, interpolation, DPR cap, visibility pause
  let engine;
  try {
    engine = new Engine({
      canvas, fixedStep: 1 / 60, maxDelta: 0.05, maxDpr: q.dpr, antialias: false,
      toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1,
    });
  } catch (e) {
    ui.progress(0, 'WEBGL IS UNAVAILABLE IN THIS BROWSER');
    console.error(e);
    return;
  }
  const { renderer, scene } = engine;
  const director = new CameraDirector();
  director.attachControls(canvas);
  engine.setCamera(director);
  const post = new PostFX(renderer, scene, director.instance, { samples: q.samples });
  post.setQuality(quality);
  engine.setComposer(post);
  const aniso = Math.min(renderer.capabilities.getMaxAnisotropy(), quality === 'PERFORMANCE' ? 4 : 12);

  // --- Procedural textures (yield between steps so the loader animates)
  ui.progress(0.08, 'MIXING ASPHALT');
  await nextFrame();
  const asphalt = makeAsphalt(q.tex, aniso);
  ui.progress(0.28, 'GROWING GRASS');
  await nextFrame();
  const terrain = makeTerrainDetail(quality === 'PERFORMANCE' ? 256 : 512, aniso);
  const flakes = makeFlakeNormal(256);
  const blob = makeBlobShadow();
  const sprite = makeSoftSprite();
  const pool = makeLightPool();
  ui.progress(0.4, 'LIGHTING THE SKY');
  await nextFrame();

  // --- Lights (no shadow maps: contact shadows are baked blobs)
  const sun = new THREE.DirectionalLight('#ffffff', 3);
  const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 0.5);
  scene.add(sun, hemi);

  // --- Sky, sea, far ranges, atmosphere
  const floor = createFloorGradientMesh();
  const atmosphere = new Atmosphere({ renderer, scene, lights: { sun, hemi }, world: null, ocean: null, mountains: null, post, floor: floor.setColors ? floor : null });
  const ocean = createOcean(atmosphere.skyUniforms);
  const mountains = createMountains(atmosphere.skyUniforms);
  atmosphere.ocean = ocean;
  atmosphere.mountains = mountains;
  scene.add(ocean.mesh, mountains.mesh, floor.mesh);
  // PERFORMANCE swaps the per-pixel cloud sky for the spec's 1-draw-call gradient backdrop
  const applySkyQuality = (qual) => {
    floor.mesh.visible = qual === 'PERFORMANCE';
    atmosphere.sky.mesh.visible = qual !== 'PERFORMANCE';
  };
  applySkyQuality(quality);

  ui.progress(0.5, 'BUILDING THE COAST ROAD');
  await nextFrame();
  const world = new World({ scene, textures: { asphalt, terrain, blob, pool }, matcap: atmosphere.matcap });
  atmosphere.world = world;

  ui.progress(0.66, 'ROLLING CARS OUT');
  await nextFrame();
  const traffic = new Traffic({ count: 14, flakes });
  const particles = new Particles(sprite, 180);
  const rain = createRain(3200);
  const shadows = new CarShadows(blob, 24);
  const flames = createFlames();
  scene.add(particles.points, rain.mesh, shadows.mesh);

  const audio = new EngineAudio();
  const game = new Game({
    engine, director, world, atmosphere, post, traffic, particles, rain, shadows, flames, audio, ui, shared: { flakes },
  });
  ui.bind(game);
  audio.muted = game.settings.muted;
  atmosphere.set(game.settings.timeOfDay, game.settings.weather);
  game.restart();
  game.onQuality = (qual) => {
    const qq = QUALITY[qual];
    engine.setMaxDpr(qq.dpr);
    post.setQuality(qual);
    applySkyQuality(qual);
  };

  // Showcase framing for the title screen
  director.blend = 0;
  director.frameShift = 1;
  director.update(0.016, game.yaw, 0, false);

  // --- Pre-warm: upload every texture + compile every program before reveal (spec)
  ui.progress(0.8, 'COMPILING SHADERS');
  await nextFrame();
  const hidden = [];
  scene.traverse((o) => {
    if (!o.visible) {
      hidden.push(o);
      o.visible = true;
    }
  });
  rain.material.uniforms.uAmount.value = 0;
  try {
    await engine.prewarmAsync([asphalt.map, asphalt.orm, asphalt.normal, terrain.map, terrain.normal, flakes, blob, sprite, pool]);
  } catch (_) {
    engine.prewarm([]);
  }
  // One full composer frame so post-processing programs are compiled too
  post.render(0);
  for (const o of hidden) o.visible = false;
  game.finishGate.mesh.visible = !!game.finishAt;
  game.checkGate.mesh.visible = !!game.checkEvery;
  applySkyQuality(quality);

  ui.progress(1, 'READY');
  engine.start();
  await nextFrame();
  setTimeout(() => ui.reveal(), 250);

  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__hr = { engine, game, renderer, scene };
}

boot();
