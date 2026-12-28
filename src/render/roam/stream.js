// Chunks of Free Roam around the camera. The worker builds them, nearest first; at most
// one is taken over per frame, so its upload to the graphics card never piles up with
// another's. Stands in for the scenery's TileLayer (scenery/chunks.js).
import * as THREE from 'three';
import { CHUNK, chunkKey } from '../../core/roam/city.js';
import { assetBase } from '../loader.js';

const REGION = 4, FLIGHT = 3, PAINT = 300; // chunks per side of a region, requests under way, how far lane paint is drawn (m)

export class ChunkStream {
  // materials: { road, walk, paint, lawn }; film: draws the road's mirror image in the wet
  constructor({ radius, materials, group, seed, sizes, ground, density, tunnel, inside, onRoad = null, local }) {
    Object.assign(this, { materials, group, inside, onRoad }); this.active = []; this.byKey = new Map(); this.regions = new Map(); this.half = CHUNK * Math.SQRT1_2; this.cx = this.cz = NaN; this.instances = 0; this.loads = this.unloads = 0;
    this.want = []; this.flying = new Set(); this.landed = []; this.fresh = []; this.stats = { build: 0, attach: 0, worst: 0 }; this.setRadius(radius); this.ready = false;
    try {
      const w = this.worker = new Worker(new URL('../dist/roam-worker.js', assetBase()).href);
      w.onmessage = ({ data }) => { if (data.ready) { this.ready = true; return; } this.flying.delete(chunkKey(data.cx, data.cz)); this.landed.push(data); };
      w.onerror = (e) => { console.warn('chunk worker failed, building on the page:', e.message || e.type); e.preventDefault?.(); this.fallback(); };
      w.postMessage({ init: true, seed, sizes, density, tunnel, ground: { size: ground.size, seg: ground.seg, cx: ground.cx, cz: ground.cz, heights: ground.h } });
    } catch (e) { console.warn('no worker, chunks are built on the page:', e.message); this.worker = null; }
    this.local = local; if (!this.worker) this.fallback();
  }
  fallback() { this.worker?.terminate(); this.worker = null; this.ready = true; for (const k of this.flying) this.want.unshift([Math.floor(k / 4096) - 2048, k % 4096 - 2048]); this.flying.clear(); }

  setRadius(r) { this.radius = r; const n = Math.ceil(r / CHUNK) + 1, l = []; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const d = Math.hypot(i, j) * CHUNK; if (d <= r + this.half) l.push([d, i, j]); } this.offsets = l.sort((a, b) => a[0] - b[0]); }
  get pending() { return !this.ready || this.want.length > 0 || this.flying.size > 0 || this.landed.length > 0; }

  update(x, z, budget, all = false) {
    const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK); let changed = false;
    for (const m of this.fresh) m.frustumCulled = true; this.fresh.length = 0;
    if (cx !== this.cx || cz !== this.cz) {
      this.cx = cx; this.cz = cz; const lim = this.radius + this.half + CHUNK, far = (a, b) => Math.hypot(a - cx, b - cz) * CHUNK > lim;
      for (let k = this.active.length - 1; k >= 0; k--) if (far(this.active[k].cx, this.active[k].cz)) { this.release(k); changed = true; }
      this.landed = this.landed.filter((c) => !far(c.cx, c.cz)); this.want.length = 0; const here = new Set(this.landed.map((c) => chunkKey(c.cx, c.cz)));
      for (const [, i, j] of this.offsets) { const a = cx + i, b = cz + j, k = chunkKey(a, b); if (!this.byKey.has(k) && !this.flying.has(k) && !here.has(k) && this.inside((a + 0.5) * CHUNK, (b + 0.5) * CHUNK)) this.want.push([a, b]); }
    }
    if (this.worker && this.ready) while (this.flying.size < FLIGHT && this.want.length) { const [a, b] = this.want.shift(); this.flying.add(chunkKey(a, b)); this.worker.postMessage({ cx: a, cz: b }); }
    else if (!this.worker && this.want.length && (all || !this.landed.length)) { this.builder ??= this.local(); const [a, b] = this.want.shift(); this.landed.push(this.builder.build(a, b)); }
    const t0 = performance.now(); let n = 0; while (this.landed.length && (all || n < 1)) { const c = this.landed.shift(); if (this.byKey.has(chunkKey(c.cx, c.cz))) continue; this.attach(c, all); n++; changed = true; }
    if (n) { const ms = performance.now() - t0; this.stats.attach += (ms - this.stats.attach) * 0.1; this.stats.worst = Math.max(this.stats.worst, ms); }
    return changed;
  }

  attach(c, quiet) {
    const key = c.key = chunkKey(c.cx, c.cz); c.d = 0; c.drawn = [];
    for (const kind in c.meshes) {
      const d = c.meshes[kind], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(d.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(d.n, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(d.u, 2)); g.setAttribute('color', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(d.c, 4), 3, 0, true)); g.setIndex(new THREE.BufferAttribute(d.i, 1));
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, d.cy, 0), d.r);
      const m = new THREE.Mesh(g, this.materials[kind]); m.name = `roam-${kind}`; m.position.set(c.x, 0, c.z); m.updateMatrix(); m.matrixAutoUpdate = false; m.receiveShadow = true; m.renderOrder = kind === 'road' ? -1 : kind === 'paint' ? 0 : 7; m.userData.kind = kind; this.group.add(m); c.drawn.push(m);
      // drawn once whether in view or not: its data goes to the graphics card now, not when the camera turns to it
      if (!quiet) { m.frustumCulled = false; this.fresh.push(m); }
      if (kind === 'road' && this.onRoad) c.film = this.onRoad(m);
    }
    c.meshes = null; const rk = `${Math.floor(c.cx / REGION)},${Math.floor(c.cz / REGION)}`, s = REGION * CHUNK; let g = this.regions.get(rk); if (!g) this.regions.set(rk, g = { key: rk, x: (Math.floor(c.cx / REGION) + 0.5) * s, z: (Math.floor(c.cz / REGION) + 0.5) * s, r: s * Math.SQRT1_2 + 14, tiles: new Set() });
    g.tiles.add(c); c.region = g; this.byKey.set(key, c); this.active.push(c); this.instances += c.buf.n; this.loads++;
  }
  release(k) {
    const c = this.active[k]; this.active[k] = this.active[this.active.length - 1]; this.active.pop(); this.byKey.delete(c.key); this.instances -= c.buf.n; this.unloads++; for (const m of c.drawn) { m.removeFromParent(); m.geometry.dispose(); } c.film?.removeFromParent();
    c.region.tiles.delete(c); if (!c.region.tiles.size) this.regions.delete(c.region.key);
  }

  // which of the ground's meshes are worth drawing from here
  show(cam, tunnels) {
    for (const c of this.active) { const d = Math.max(0, Math.hypot(c.x - cam.x, c.z - cam.z) - this.half), on = !tunnels || d < 12 || tunnels.sees(c.x, c.z, this.half + 6); for (const m of c.drawn) m.visible = on && d < (m.userData.kind === 'paint' ? PAINT : this.radius + CHUNK); if (c.film) c.film.visible = on && d < 260; }
  }
  clear() { while (this.active.length) this.release(this.active.length - 1); this.worker?.terminate(); this.want.length = this.landed.length = 0; this.cx = NaN; }
}
