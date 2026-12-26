// Tunnels: modules from the Blender kit strung along the road. A tunnel is cut into
// chunks of twelve modules; each chunk draws one instanced mesh per kind of module,
// in full detail near the camera and as a bare lining further away, and is switched
// off when no portal lets the camera see it.
import * as THREE from 'three';
import { MODULE } from './kit.js';
import { tunnelMaterial } from './trimMaterial.js';
import { buildIndoorMap, indoorUniforms } from './indoor.js';
import { stream } from '../../core/seed.js';

const PER_CHUNK = 12;
const LAMPS = {
  mountain: { warm: 1, xs: [9.2, -9.2], h: 5.5, base: 0.16, pool: 0.30 }, highway: { warm: 0.42, xs: [3, -3], h: 6.2, base: 0.22, pool: 0.30 },
  short: { warm: 0.9, xs: [9.2, -9.2], h: 5, base: 0.15, pool: 0.30 }, underpass: { warm: 0, xs: [2.1, -2.1], h: 5.4, base: 0.20, pool: 0.32 },
};

export class Tunnels {
  // detail: distance up to which modules show their fittings (m)
  constructor({ track, kit, seed, night, wet, noSun, detail = 120, gain = 1 }) {
    this.track = track; this.group = new THREE.Group(); this.group.name = 'tunnels'; this.chunks = []; this.detail = detail; this.list = track.tunnels; this.stats = { chunks: 0, seen: 0 };
    if (!this.list.length) return;
    // brighter lamps by day, as in real tunnels: eyes come from the sun
    const lamp = gain * (night ? 0.8 : 1.5), M = this.mat = tunnelMaterial(kit, { half: track.halfW, gain: lamp, night, wet, noSun });
    this.map = buildIndoorMap(track, (t) => ({ ...LAMPS[t.style], first: 2 + MODULE, every: MODULE * 2 }));
    indoorUniforms.uIndoorWarm.value.setRGB(1.0, 0.72, 0.42).multiplyScalar(lamp * 1.9); indoorUniforms.uIndoorCool.value.setRGB(0.92, 0.97, 1.0).multiplyScalar(lamp * 1.9);
    for (const t of this.list) this.build(t, kit, stream(seed, 'tunnel', t.index));
    void M;
  }

  frame(s, flip = 0) { const p = this.track.pointAt(s); return [p.x, p.y, p.z, p.heading + flip]; }
  skyAt(s) { const T = this.track, f = T.wrapS(s) / T.ds, i = Math.floor(f) % T.N, j = (i + 1) % T.N; return T.sky[i] + (T.sky[j] - T.sky[i]) * (f - Math.floor(f)); }

  build(t, kit, R) {
    const n = Math.max(3, Math.round((t.to - t.from) / MODULE)), L = (t.to - t.from) / n, kinds = [];
    // lamps in every second module; between them doors, SOS posts and fans at their
    // regulation distances
    const exit = 3 + R.int(3), niche = 2 + R.int(2), fans = t.style === 'mountain' || t.style === 'highway';
    for (let k = 0, q = 0; k < n; k++) { if (k % 2) { kinds.push('lamp'); continue; } q++; kinds.push(q > 1 && q % 9 === exit && k < n - 2 ? 'exit' : q % 6 === niche ? 'niche' : fans && q % 5 === 0 && k > 3 && k < n - 4 ? 'fan' : 'plain'); }
    for (let c = 0; c < n; c += PER_CHUNK) {
      const end = Math.min(n, c + PER_CHUNK), chunk = { t, near: [], far: null, s0: t.from + c * L, s1: t.from + end * L, sphere: new THREE.Sphere(), level: -1 }, rec = (k) => ({ a: this.frame(t.from + k * L), b: this.frame(t.from + (k + 1) * L), sky: [this.skyAt(t.from + k * L), this.skyAt(t.from + (k + 1) * L)] });
      const mid = this.track.pointAt((chunk.s0 + chunk.s1) / 2); chunk.sphere.set(new THREE.Vector3(mid.x, mid.y + 4, mid.z), (chunk.s1 - chunk.s0) / 2 + t.half + 3);
      const by = {}; for (let k = c; k < end; k++) (by[kinds[k]] ??= []).push(rec(k));
      for (const kind in by) chunk.near.push(this.mesh(kit.geo[`${t.style}_${kind}_0`], by[kind], chunk.sphere, `${t.style}-${kind}`));
      const all = Array.from({ length: end - c }, (_, k) => rec(c + k)); chunk.near.push(this.mesh(kit.geo[`${t.style}_back`], all, chunk.sphere, `${t.style}-back`));
      chunk.far = this.mesh(kit.geo[`${t.style}_plain_1`], all, chunk.sphere, `${t.style}-far`); chunk.far.visible = false;
      this.chunks.push(chunk);
    }
    // a portal at each end, the far one turned round
    for (const [s, d] of [[t.from, 1], [t.to, -1]]) {
      const a = this.frame(s, d < 0 ? Math.PI : 0), b = this.frame(s + d * MODULE, d < 0 ? Math.PI : 0), sp = new THREE.Sphere(new THREE.Vector3(a[0], a[1] + 4, a[2]), t.half + 18);
      const m = this.mesh(kit.geo[`${t.style}_portal`], [{ a, b, sky: [1, 1] }], sp, `${t.style}-portal`); m.userData.portal = true;
    }
  }

  mesh(geo, recs, sphere, name) {
    const g = new THREE.InstancedBufferGeometry(); for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.setIndex(geo.index); g.instanceCount = recs.length;
    g.setAttribute('aFrom', new THREE.InstancedBufferAttribute(new Float32Array(recs.flatMap((r) => r.a)), 4)); g.setAttribute('aTo', new THREE.InstancedBufferAttribute(new Float32Array(recs.flatMap((r) => r.b)), 4)); g.setAttribute('aSky', new THREE.InstancedBufferAttribute(new Float32Array(recs.flatMap((r) => r.sky)), 2));
    g.boundingSphere = sphere;
    const m = new THREE.Mesh(g, this.mat.m); m.name = name; m.customDepthMaterial = this.mat.depth; m.castShadow = true; m.receiveShadow = true; m.matrixAutoUpdate = false; this.group.add(m); return m;
  }

  // where a point stands relative to the tunnels: null outside
  inside(x, y, z) {
    const T = this.track; if (!this.list.length) return null; const q = T.project(x, z, -1, this.q ??= {}), k = T.tunnel[q.i]; if (!k) return null;
    const t = this.list[k - 1]; return Math.abs(q.lat) < t.wall && y < q.y + T.ceiling(q.i, q.lat) ? { t, s: q.s, lat: q.lat } : null;
  }

  // Which portals can be seen from inside, as wedges of directions; from outside,
  // whether the camera looks into a tunnel at all. Conservative: when in doubt a
  // portal counts as open.
  view(camera) {
    const T = this.track, c = camera.position, here = this.here = this.inside(c.x, c.y, c.z); this.wedges = null;
    if (here) {
      const t = here.t, out = []; let along = here.s - t.from; if (along < -5) along += T.length;
      for (const [end, d] of [[t.from, -1], [t.to, 1]]) {
        let lo = 9, hi = -9, open = false; const dist = d < 0 ? along : t.to - t.from - along;
        for (const side of [-1, -0.5, 0, 0.5, 1]) {
          const p = T.pointAt(end, side * t.wall), ax = p.x - c.x, az = p.z - c.z; let free = true;
          // walk along the sight line: it must stay between the walls
          for (let f = 0.12; f < 0.97 && free && dist > 10; f += Math.min(0.12, 4 / dist)) { const q = T.project(c.x + ax * f, c.z + az * f, T.wrap(Math.round(T.wrapS(here.s + d * dist * f) / T.ds)), this.r ??= {}); if (Math.abs(q.lat) > t.wall + 1.2) free = false; }
          if (!free) continue; open = true; const a = this.angle(ax, az, d, here); lo = Math.min(lo, a); hi = Math.max(hi, a);
        }
        if (open) { const m = 0.06 + 3 / Math.max(dist, 3); out.push({ mid: this.base, lo: lo - m, hi: hi + m, all: dist < 9 }); }
      }
      this.wedges = out;
    }
    return here;
  }
  angle(x, z, d, here) { const p = this.track.pointAt(here.s); const b = this.base = p.heading + (d < 0 ? Math.PI : 0); let a = Math.atan2(x, z) - b; while (a > Math.PI) a -= 6.2831853; while (a < -Math.PI) a += 6.2831853; return a; }

  // can a ball at (x, z) with radius r be seen through a portal from where the camera is?
  sees(x, z, r) {
    if (!this.wedges) return true; const c = this.eye;
    for (const w of this.wedges) { if (w.all) return true; const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz); if (d < r) return true; let a = Math.atan2(dx, dz) - w.mid; while (a > Math.PI) a -= 6.2831853; while (a < -Math.PI) a += 6.2831853; const m = Math.asin(Math.min(1, r / d)); if (a + m > w.lo && a - m < w.hi) return true; }
    return false;
  }

  update(camera) {
    if (!this.list.length) return null; this.eye = camera.position; const here = this.view(camera), c = camera.position; let seen = 0;
    for (const k of this.chunks) {
      const d = Math.max(0, k.sphere.center.distanceTo(c) - k.sphere.radius);
      // from inside one tunnel another is only visible through a portal
      let show = here ? here.t === k.t || this.sees(k.sphere.center.x, k.sphere.center.z, k.sphere.radius) : true;
      if (d > 700) show = false;
      // detail switches with some play, so standing at the limit does not flicker
      const level = !show ? 2 : d < this.detail * (k.level === 0 ? 1.12 : 1) ? 0 : 1; seen += show;
      if (level !== k.level) { k.level = level; for (const m of k.near) m.visible = level === 0; k.far.visible = level === 1; }
    }
    this.stats.chunks = this.chunks.length; this.stats.seen = seen; return here;
  }

  dispose() { this.group.traverse((o) => { if (o.isMesh) o.geometry.dispose(); }); this.mat?.m.dispose(); this.mat?.depth.dispose(); this.map?.dispose(); indoorUniforms.uIndoorMap.value = null; this.group.removeFromParent(); }
}
