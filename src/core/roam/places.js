// What the city's streets and districts are called, and the places worth driving to. All of it
// follows from the world seed and the plan, so signs, map and messages agree.
import { stream } from '../seed.js';

const FIRST = ['Alder', 'Amber', 'Anchor', 'Beacon', 'Birch', 'Canal', 'Cedar', 'Chapel', 'Copper', 'Dock', 'Elm', 'Falcon', 'Foundry', 'Garnet', 'Granite', 'Harbour', 'Hazel', 'Heron', 'Juniper', 'Kestrel', 'Lantern', 'Linden', 'Market', 'Meadow', 'Mill', 'Orchard', 'Pearl', 'Quarry', 'Rowan', 'Saffron', 'Signal', 'Station', 'Tanner', 'Tide', 'Union', 'Weaver', 'Willow', 'Wren'];
export const DISTRICT = { downtown: 'Downtown', offices: 'Business quarter', highstreet: 'High street', flats: 'Midtown flats', society: 'Garden towers', rows: 'Old town', works: 'Harbour works', retail: 'Retail park', plaza: 'Plaza', park: 'Park' };

export class Places {
  constructor(city) {
    this.city = city; const R = stream(city.seed, 'roam/names'), pool = FIRST.slice(), take = () => pool.splice(R.int(pool.length), 1)[0] || 'Long';
    // dir 0: streets along z, one per line of xs; dir 1: along x
    this.streets = [city.xs.map((_, i) => `${take()} ${city.wideX[i] ? 'Avenue' : 'Street'}`), city.zs.map((_, j) => `${take()} ${city.wideZ[j] ? 'Boulevard' : 'Road'}`)];
    this.ring = 'Ring Highway'; this.districts = this.clusters(); this.list = this.spots();
  }
  // the street with this sample of the road list
  street(i) { const e = this.city.roads[this.city.owner[i]]; return !e || e.loop ? (this.city.tunnel[i] ? 'Ring Highway tunnel' : this.ring) : this.streets[e.dir][e.line]; }
  // the part of town at a place
  district(x, z) { const c = this.city; if (!c.inGrid(x, z)) return z < c.ring.z0 + 60 ? 'Seafront' : 'Outskirts'; const b = c.blockAt(x, z) || c.blockAt(x + 20, z + 20) || c.blockAt(x - 20, z - 20) || c.blockAt(x - 20, z + 20) || c.blockAt(x + 20, z - 20); return b ? DISTRICT[b.zone] : 'Outskirts'; }

  // neighbouring blocks of one kind belong together
  clusters() {
    const { blocks, cols, rows } = this.city, seen = new Set(), out = [];
    blocks.forEach((b, n) => {
      if (seen.has(n)) return; const list = [], open = [n]; seen.add(n);
      while (open.length) { const k = open.pop(), q = blocks[k]; list.push(q); for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const i = q.i + a, j = q.j + c, m = j * cols + i; if (i < 0 || j < 0 || i >= cols || j >= rows || seen.has(m) || blocks[m].zone !== b.zone) continue; seen.add(m); open.push(m); } }
      const mid = (f) => list.reduce((s, q) => s + f(q), 0) / list.length, x = mid((q) => (q.x0 + q.x1) / 2), z = mid((q) => (q.z0 + q.z1) / 2);
      // the name stands on a block of the group, not in a hole in its middle
      const at = list.reduce((p, q) => { const d = ((q.x0 + q.x1) / 2 - x) ** 2 + ((q.z0 + q.z1) / 2 - z) ** 2; return d < p[0] ? [d, q] : p; }, [1e18, null])[1];
      out.push({ zone: b.zone, name: DISTRICT[b.zone], size: list.length, x: (at.x0 + at.x1) / 2, z: (at.z0 + at.z1) / 2 });
    });
    return out;
  }

  spots() {
    const c = this.city, out = [], add = (kind, name, x, z) => out.push({ kind, name, x, z }), fuel = [], used = new Set();
    for (const k of c.chunks.values()) for (let a = k.items, i = 0; i < a.length; i += 15) if (c.protos[a[i]].tags.includes('petrol')) { fuel.push([a[i + 1], a[i + 3]]); }
    // a handful of them, well apart, each named after its street
    for (const [x, z] of fuel.sort((p, q) => p[0] - q[0] || p[1] - q[1])) { const name = `${this.street(c.project(x, z, -1, {}).i).split(' ')[0]} fuel stop`; if (used.has(name) || out.some((o) => (o.x - x) ** 2 + (o.z - z) ** 2 < 420 ** 2)) continue; used.add(name); add('fuel', name, x, z); }
    add('lake', 'City park lake', c.lake.x + c.lake.r * 1.5, c.lake.z);
    const best = (zone) => this.districts.filter((d) => d.zone === zone).sort((p, q) => q.size - p.size)[0];
    for (const [zone, kind, name] of [['downtown', 'centre', 'Downtown towers'], ['works', 'harbour', 'Harbour works'], ['plaza', 'plaza', 'Plaza'], ['highstreet', 'shops', 'High street shops'], ['retail', 'shops', 'Retail park'], ['rows', 'homes', 'Old town']]) { const d = best(zone); if (d) add(kind, name, d.x, d.z); }
    if (c.tunnels.length) { const i = Math.round((c.tunnels[0].i0 + c.tunnels[0].i1) / 2); add('tunnel', 'Hill tunnel', c.px[i], c.pz[i]); }
    { let i = 0, m = 1e9; for (let k = 0; k < c.loopN; k += 4) if (Math.abs(c.px[k] - c.bounds.cx) + c.pz[k] - c.ring.z0 < m) { m = Math.abs(c.px[k] - c.bounds.cx) + c.pz[k] - c.ring.z0; i = k; } add('sea', 'Seafront highway', c.px[i], c.pz[i]); }
    return out;
  }
}
