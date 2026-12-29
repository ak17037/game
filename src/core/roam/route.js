// The way from here to there: the quickest one along streets, ramps and the highway.
export class Router {
  constructor(city, net) {
    this.city = city; const L = this.links = [], id = new Map(net.nodes.map((n, i) => [n, i])); this.n = net.nodes.length; this.ways = Array.from({ length: this.n }, () => []);
    const add = (l) => { l.id = L.length; L.push(l); this.ways[l.a].push(l); if (l.b !== l.a) this.ways[l.b].push(l); return l; };
    this.byRoad = new Map(); for (const W of net.walks) this.byRoad.set(W.e, add({ a: id.get(W.nodes[0]), b: id.get(W.nodes[1]), len: W.e.len, w: W.kind === 'street' ? 1 / 11 : 1 / 15, e: W.e }));
    // the ring, cut where the ramps join; s counts metres from the first node of a piece
    const cuts = net.nodes.filter((n) => n.type === 'merge').sort((p, q) => p.i - q.i), N = city.loopN; this.ring = cuts.map((n, k) => { const m = cuts[(k + 1) % cuts.length]; return add({ a: id.get(n), b: id.get(m), len: ((m.i - n.i + N) % N || N) * 2, w: 1 / 26, from: n.i }); });
  }
  at(l, s) { if (l.e) return [l.e.ax + l.e.tx * s, l.e.az + l.e.tz * s]; const c = this.city, i = (l.from + Math.round(s / 2)) % c.loopN; return [c.px[i], c.pz[i]]; }
  locate(x, z) {
    const c = this.city, q = c.project(x, z, -1, {}), e = c.roads[c.owner[q.i]]; if (!e.loop) { const l = this.byRoad.get(e); return { l, s: Math.max(0, Math.min(l.len, (x - e.ax) * e.tx + (z - e.az) * e.tz)) }; }
    for (const l of this.ring) { const s = ((q.i - l.from + c.loopN) % c.loopN) * 2; if (s <= l.len) return { l, s }; } return { l: this.ring[0], s: 0 };
  }
  // points of the road between two places on one link
  line(l, s0, s1, out) { if (l.e) { out.push(this.at(l, s0), this.at(l, s1)); return; } const n = Math.max(1, Math.ceil(Math.abs(s1 - s0) / 16)); for (let k = 0; k <= n; k++) out.push(this.at(l, s0 + (s1 - s0) * k / n)); }

  // yaw: which way the car points; turning round first counts as a detour.
  // Returns { pts: [[x, z], ...], len } in metres
  find(x, z, yaw, tx, tz) {
    const A = this.locate(x, z), B = this.locate(tx, tz), [px, pz] = this.at(A.l, A.s), [qx, qz] = this.at(A.l, Math.min(A.l.len, A.s + 4)), [ox, oz] = this.at(A.l, Math.max(0, A.s - 4)), way = (qx - ox) * Math.sin(yaw) + (qz - oz) * Math.cos(yaw) >= 0 ? 1 : -1; void px; void pz;
    if (A.l === B.l && ((B.s - A.s) * way >= -25)) { const pts = []; this.line(A.l, A.s, B.s, pts); return { pts, len: Math.abs(B.s - A.s) }; }
    const cost = new Float64Array(this.n).fill(1e18), from = new Array(this.n).fill(null), done = new Uint8Array(this.n), start = (n, d, back) => { const c = d * A.l.w + (back ? 14 : 0); if (c < cost[n]) { cost[n] = c; from[n] = null; } };
    start(A.l.b, A.l.len - A.s, way < 0); start(A.l.a, A.s, way > 0);
    for (;;) { let n = -1; for (let i = 0; i < this.n; i++) if (!done[i] && cost[i] < 1e17 && (n < 0 || cost[i] < cost[n])) n = i; if (n < 0) break; done[n] = 1; for (const l of this.ways[n]) { const m = l.a === n ? l.b : l.a, c = cost[n] + l.len * l.w + 2.5; if (c < cost[m]) { cost[m] = c; from[m] = [n, l]; } } }
    const viaA = cost[B.l.a] + B.s * B.l.w, viaB = cost[B.l.b] + (B.l.len - B.s) * B.l.w; let n = viaA < viaB ? B.l.a : B.l.b; if (cost[n] > 1e17) return null; const steps = [[B.l, viaA < viaB ? 0 : B.l.len, B.s]];
    while (from[n]) { const [m, l] = from[n]; steps.push(l.a === m ? [l, 0, l.len] : [l, l.len, 0]); n = m; } steps.push([A.l, A.s, n === A.l.b && !(n === A.l.a && A.s < A.l.len / 2) ? A.l.len : 0]);
    const pts = []; let len = 0; for (const [l, a, b] of steps.reverse()) { this.line(l, a, b, pts); len += Math.abs(b - a); } return { pts, len };
  }
}
