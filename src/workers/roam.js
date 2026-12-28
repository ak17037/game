// Builds the chunks of Free Roam away from the page's own thread. It plans the same city
// from the same seed, then answers requests one at a time.
import { City } from '../core/roam/city.js';
import { ChunkBuilder } from '../core/roam/chunk.js';
import { GroundGrid } from '../render/scenery/ground.js';

let builder = null;
self.onmessage = ({ data: d }) => {
  if (d.init) { const g = new GroundGrid(d.ground), city = new City(d.seed, { tunnel: d.tunnel }); city.furnish(d.sizes, g, { density: d.density }); builder = new ChunkBuilder(city, g, d.density); self.postMessage({ ready: true }); return; }
  const c = builder.build(d.cx, d.cz), t = [c.buf.p.buffer, c.buf.m.buffer, c.buf.c.buffer, c.buf.u.buffer, c.buf.r.buffer]; for (const k in c.meshes) { const m = c.meshes[k]; t.push(m.p.buffer, m.n.buffer, m.u.buffer, m.c.buffer, m.i.buffer); }
  self.postMessage(c, t);
};
