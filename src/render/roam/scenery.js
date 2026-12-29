// The circuit scenery's renderer (levels of detail, pictures for the distance, occlusion,
// shadow casters) at work in Free Roam: another catalogue, the city's plan instead of a
// circuit's, and chunks that come from the worker.
import * as THREE from 'three';
import { Scenery } from '../scenery/index.js';
import { TileLayer } from '../scenery/chunks.js';
import { InstanceBuffer } from '../scenery/expand.js';
import { GRASS_CHUNK } from '../scenery/config.js';
import { buildDistant } from '../scenery/distant.js';
import { Horizon } from '../scenery/horizon.js';
import { buildLampMap } from '../surface/lampMap.js';
import { CHUNK, STRIDE, chunkKey } from '../../core/roam/city.js';
import { ChunkBuilder, tufts } from '../../core/roam/chunk.js';
import { Rng } from '../../core/rng.js';
import { loadPeople } from '../life/people.js';
import { catalogue, sizes } from './catalogue.js';
import { ChunkStream } from './stream.js';

export class RoamScenery extends Scenery {
  static async create(opts) { const s = new RoamScenery(opts); await s.build(opts.pause); return s; }
  // without the kit (opened from disk, or not loaded) the city is built from the rest
  catalogue() { const all = catalogue(this.o.kitGeo); return this.o.kitGeo ? all : all.filter((p) => !p.kit); }
  get liveSignals() { return true; } // the traffic lights change (render/life/)
  pictured(p) { return p.kind === 'building'; }
  solids() { return []; }

  async place(pause) {
    const { night, renderer, track: city, ground, seed, materials } = this.o, B = this.budget, protos = this.protos, dims = sizes(protos); this.size = CHUNK;
    const people = loadPeople(); city.furnish(dims, ground, B); this.layout = city; await people; await pause('scenery: layout');
    this.roads = new THREE.Group(); this.land = new THREE.Group(); this.land.name = 'roam-ground'; this.group.add(this.land);
    if (night) { const b = city.bounds, lights = city.lights(); this.lampMap = buildLampMap(renderer, lights, { cx: b.cx, cz: b.cz, size: b.size + 260 }, B.quality === 'low' ? 1024 : 2048); this.lampCount = lights.length; }
    const towers = protos.map((p, i) => [p, i]).filter(([p]) => p.kind === 'building' && p.tags.some((t) => ['tower', 'office', 'apartment'].includes(t))).map(([, i]) => i);
    this.distant = buildDistant({ track: city, theme: 'city', ground, seed, cards: { count: B.cards.skyline, towers }, night, wet: this.o.wet, quality: B.quality, rich: this.rich, wind: this.mat.uniforms.uWind }); this.group.add(this.distant.group);
    // every building as a picture, for the part of the city that is not loaded
    this.town = []; for (const c of city.chunks.values()) {
      const src = new InstanceBuffer(16), a = c.items; let top = -1e9; for (let k = 0; k < a.length; k += STRIDE) { const p = a[k]; if (this.cardOf[p] < 0) continue; src.push(p, a[k + 1], a[k + 2], a[k + 3], a[k + 4], a[k + 5], a[k + 6], a[k + 7], 0, 0, a[k + 10], a[k + 11], a[k + 12], 0, 0, 1); top = Math.max(top, a[k + 2] + protos[p].h * a[k + 6]); }
      if (src.n) this.town.push({ key: chunkKey(c.cx, c.cz), x: (c.cx + 0.5) * CHUNK, z: (c.cz + 0.5) * CHUNK, top, src });
    }
    this.horizon = new Horizon(); this.occluders = [];
    const b = city.bounds, inside = (x, z) => x > b.minX - 440 && x < b.maxX + 440 && z > b.minZ - 380 && z < b.maxZ + 440;
    this.tiles = new ChunkStream({ radius: B.distance, materials, group: this.land, seed, sizes: dims, ground, density: B.density, tunnel: city.tunnels.length > 0, inside, onRoad: this.o.onRoad, local: () => new ChunkBuilder(city, ground, B.density) });
    const R = new Rng(1), some = (tag, kind = 'grass') => protos.map((p, i) => [p, i]).filter(([p]) => p.kind === kind && p.tags.includes(tag)).map(([, i]) => i), turf = some('turf'), ids = { turf: turf.length ? turf : some('grass'), bloom: some('bloom'), high: some('high'), fern: some('fern'), leaves: some('leaflitter', 'litter'), cover: some('cover', 'litter'), pebbles: some('pebble', 'litter') };
    this.lawn = new TileLayer({ size: GRASS_CHUNK, radius: B.grass, fill: (x, z, out) => (ids.turf.length ? tufts(city, ground, ids, x, z, out, GRASS_CHUNK, B.density, R) : out), groundY: (x, z) => city.height(x, z), inside }); this.lawnReach = B.grass;
  }

  async prime(camera, focus, pause = () => Promise.resolve()) {
    camera.updateMatrixWorld(); const { x, z } = camera.position, t0 = performance.now();
    do { this.tiles.update(x, z, 6, true); await pause(); await new Promise((r) => setTimeout(r, 2)); if (!this.tiles.ready && performance.now() - t0 > 12000) this.tiles.fallback(); } while (this.tiles.pending);
    this.lawn.update(x, z, 50); this.dirty = true; this.update(camera, focus, 0);
  }
  // Makes every batch there can be, and gives each one instance without size, for the time
  // the loading screen draws everything once. Windows builds a shader when a kind of mesh
  // is first drawn, not when it is compiled: left to the drive, that froze single frames.
  // Returns the way back.
  warm() {
    const T = this.table, near = this.casters.near;
    this.slots.forEach((s, p) => {
      const pr = s.p; if (this.budget.quality !== 'low' && (pr.kind === 'building') && s.m !== this.mat.leafy) { this.fadeOf(s, 'near', pr.lods[0], s.cells); this.fadeOf(s, 'mid', pr.lods[1], s.cells); if (s.far) this.fadeOf(s, 'far', this.far[pr.far.shape], false); }
      if ((this.shadows || this.o.reflective) && T.cast[p] && !this.near[p]) { const n = this.near[p] = this.extra(pr.lods[1], s.m, `cast-${pr.id}`, { cells: s.cells, cap: 16 }); near.push(n); n.big = ['building', 'tree', 'billboard', 'lamp'].includes(pr.kind); n.begin(); }
    });
    const all = [...this.batches, ...near, ...Object.values(this.standIn), this.roundTrees], was = all.map((b) => { const m = b.mesh, w = [m.count, m.visible, b.n]; if (!m.count) { b.data.fill(0, 0, b.size); b.changed = true; b.n = 1; b.end(); } m.visible = true; return w; });
    return () => { all.forEach((b, i) => { b.mesh.count = was[i][0]; b.mesh.visible = was[i][1]; b.n = was[i][2]; if (!was[i][0]) b.sent = -1; b.changed = true; }); this.dirty = true; };
  }
  refill(camera, focus) { super.refill(camera, focus); this.tiles.show(camera.position, this.tunnels); }
  dispose() { super.dispose(); }
}
