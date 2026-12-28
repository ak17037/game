# The cars of the city's traffic, made from code: four original designs, each at three
# levels of detail.
#
#   blender -b --factory-startup -P tools/life/cars.py -- [--preview <folder>]
#
# Writes assets/life/cars.glb with the meshes <id>_0 .. <id>_2. One level is one mesh and
# one draw call; what a vertex belongs to is written into its texture coordinate:
#   u  the part: 0 plain, 1 paint, 2 glass, 3 headlamp, 4 rear lamp, 5 / 6 indicator on the
#      left / right, 7 metal, 8 rubber    (as (part + 0.5) / 16)
#   v  the wheel it turns with: 0 none, 1 front left, 2 front right, 3 rear left, 4 rear right
#      (as (wheel + 0.5) / 8)
# The game's shader (src/render/life/cars.js) turns wheels, steers, and lights the lamps.
#
# Game space: x left, y up, z ahead, metres, the road at y = 0, the middle between the axles
# at z = 0. The measures below are also in MODELS in src/core/roam/life/traffic.js.
import bpy, math, os, sys
import numpy as np
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
PREVIEW = argv[argv.index('--preview') + 1] if '--preview' in argv else None
PLAIN, PAINT, GLASS, HEAD, TAIL, LEFT, RIGHT, METAL, RUBBER = range(9)

def lin(h):
    return [((v / 255 + 0.055) / 1.055) ** 2.4 if v > 10 else v / 255 / 12.92 for v in ((h >> 16) & 255, (h >> 8) & 255, h & 255)]
def curve(points, x):
    """smooth line through (x, y) points that never overshoots (monotone cubic)"""
    X = [p[0] for p in points]; Y = [p[1] for p in points]; n = len(X)
    if x <= X[0]: return Y[0]
    if x >= X[-1]: return Y[-1]
    d = [(Y[i + 1] - Y[i]) / (X[i + 1] - X[i]) for i in range(n - 1)]
    m = [d[0]] + [0 if d[i - 1] * d[i] <= 0 else 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]) for i in range(1, n - 1)] + [d[-1]]
    i = max(k for k in range(n - 1) if X[k] <= x); h = X[i + 1] - X[i]; t = (x - X[i]) / h
    return (2 * t ** 3 - 3 * t ** 2 + 1) * Y[i] + (t ** 3 - 2 * t ** 2 + t) * h * m[i] + (3 * t ** 2 - 2 * t ** 3) * Y[i + 1] + (t ** 3 - t ** 2) * h * m[i + 1]
lerp = lambda a, b, t: a + (b - a) * t

class Shape:
    """triangles with smooth or hard normals, a colour and a part code per vertex"""
    def __init__(s, reach=1.6): s.reach = reach; s.p = []; s.n = []; s.c = []; s.u = []; s.f = []; s.part = PLAIN; s.color = lin(0x808080); s.wheel = 0
    def use(s, part, color=0xffffff): s.part = part; s.color = lin(color); return s
    def vert(s, p, n, k=1.0):
        s.p.append(p); s.n.append(n); s.c.append([v * k for v in s.color]); s.u.append(((s.part + 0.5) / 16, (s.wheel + 0.5) / 8)); return len(s.p) - 1
    middle = None # what a skin faces away from: a wheel's hub, a mirror; else the car's long axis
    def grid(s, P, look=None, shade=None, flip=False, normals=None, inside=False):
        """rows of points; look(i, j) -> (part, colour) or None to leave a face out"""
        P = np.array(P, float); r, q = P.shape[:2]
        if normals is None:
            a = np.gradient(P, axis=0); b = np.gradient(P, axis=1); N = np.cross(b, a); l = np.linalg.norm(N, axis=2, keepdims=True); bad = l[..., 0] < 1e-9; N = N / np.maximum(l, 1e-9)
            for i, j in np.argwhere(bad): N[i, j] = N[i, max(0, j - 1)] if j else N[i, min(q - 1, 1)]
        else: N = np.array(normals, float)
        E = np.cross(P[:-1, 1:] - P[:-1, :-1], P[1:, 1:] - P[:-1, :-1]); M = (P[:-1, :-1] + P[1:, 1:]) / 2; c = np.zeros_like(M)
        if s.middle is not None: c[:] = s.middle
        else: c[..., 1] = .62; c[..., 2] = np.clip(M[..., 2], -s.reach, s.reach)
        flip = ((E * (M - c)).sum() < 0) != inside
        if flip: N = -N
        made = {}
        def at(i, j, key):
            k = (i, j, key)
            if k not in made: made[k] = s.vert(P[i, j], N[i, j], shade(P[i, j]) if shade else 1.0)
            return made[k]
        for i in range(r - 1):
            for j in range(q - 1):
                key = 0
                if look:
                    w = look(i, j)
                    if w is None: continue
                    s.use(*w); key = w
                v = [at(i, j, key), at(i, j + 1, key), at(i + 1, j + 1, key), at(i + 1, j, key)]
                s.tri(v[0], v[1], v[2], flip); s.tri(v[0], v[2], v[3], flip)
    def tri(s, a, b, c, flip=False):
        A, B, C = (np.array(s.p[k]) for k in (a, b, c))
        if np.linalg.norm(np.cross(B - A, C - A)) < 1e-9: return
        s.f.append((a, c, b) if flip else (a, b, c))
    def quad(s, a, b, c, d, k=1.0, out=False):
        A, B, C, D = (np.array(v, float) for v in (a, b, c, d)); n = np.cross(B - A, D - A); l = np.linalg.norm(n)
        if l < 1e-9: n = np.cross(C - A, D - A); l = max(np.linalg.norm(n), 1e-9)
        n /= l; m = (A + C) / 2; back = out and n @ (m - np.array((0, .62, min(s.reach, max(-s.reach, m[2]))))) < 0; n = -n if back else n; i = [s.vert(v, n, k) for v in (A, B, C, D)]; s.tri(i[0], i[1], i[2], back); s.tri(i[0], i[2], i[3], back)
    def box(s, x, y, z, w, h, d, k=1.0):
        x0, x1, y0, y1, z0, z1 = x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2
        s.quad((x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1), k); s.quad((x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0), k)
        s.quad((x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1), k); s.quad((x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0), k)
        s.quad((x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0), k); s.quad((x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1), k)
    def tris(s): return len(s.f)

# ---- the designs. All lines run from tail (negative) to nose, z as a share of half the length.
# deck: height of boot, belt line and bonnet; plan: half width as a share of the full one
# glass: z of the tail glass's foot, the roof's back and front edge, the screen's foot
CARS = {
    'saloon': dict(length=4.62, width=1.82, height=1.45, base=2.76, wheel=0.325, sill=0.20, spokes=5, shift=-0.02,
        deck=[(-1, 0.90), (-0.93, 0.965), (-0.72, 0.975), (-0.4, 0.955), (0.1, 0.925), (0.44, 0.915), (0.7, 0.885), (0.9, 0.815), (1, 0.715)],
        plan=[(-1, 0.80), (-0.96, 0.885), (-0.86, 0.95), (-0.55, 0.99), (0, 1), (0.55, 0.985), (0.84, 0.93), (0.95, 0.84), (1, 0.73)], glass=(-0.76, -0.40, 0.09, 0.50), pillar=-0.10, rear=-0.485, top=0.665, trim=0x0f1113),
    'hatch': dict(length=3.96, width=1.76, height=1.50, base=2.50, wheel=0.305, sill=0.20, spokes=6, shift=0.03,
        deck=[(-1, 0.86), (-0.95, 0.93), (-0.75, 0.975), (-0.3, 0.955), (0.2, 0.93), (0.52, 0.93), (0.76, 0.885), (0.93, 0.81), (1, 0.715)],
        plan=[(-1, 0.84), (-0.96, 0.91), (-0.85, 0.965), (-0.5, 1), (0, 1), (0.5, 0.985), (0.8, 0.94), (0.94, 0.85), (1, 0.74)], glass=(-0.955, -0.74, 0.12, 0.60), pillar=-0.13, rear=-0.62, top=0.70, trim=0x121416),
    'crossover': dict(length=4.52, width=1.88, height=1.68, base=2.70, wheel=0.355, sill=0.27, spokes=5, shift=0.0, rugged=True, rails=True,
        deck=[(-1, 0.98), (-0.95, 1.07), (-0.75, 1.10), (-0.3, 1.075), (0.15, 1.05), (0.5, 1.04), (0.76, 1.01), (0.93, 0.95), (1, 0.845)],
        plan=[(-1, 0.85), (-0.96, 0.92), (-0.85, 0.97), (-0.5, 1), (0, 0.99), (0.5, 1), (0.82, 0.955), (0.95, 0.88), (1, 0.79)], glass=(-0.95, -0.76, 0.08, 0.52), pillar=-0.13, rear=-0.60, top=0.715, trim=0x15171a),
    'van': dict(length=5.30, width=1.98, height=2.32, base=3.30, wheel=0.340, sill=0.24, spokes=0, shift=-0.05, panel=True,
        deck=[(-1, 1.10), (-0.95, 1.14), (-0.5, 1.15), (0.3, 1.15), (0.62, 1.14), (0.8, 1.09), (0.93, 1.0), (1, 0.86)],
        plan=[(-1, 0.93), (-0.98, 0.965), (-0.9, 0.99), (-0.5, 1), (0.4, 1), (0.75, 0.98), (0.92, 0.92), (1, 0.82)], glass=(-0.985, -0.965, 0.40, 0.735), pillar=0.33, rear=0.33, top=0.835, trim=0x1a1c1e),
}

def build(o, lod):
    g = Shape(o['length'] / 2 - .55); H, W, R = o['length'] / 2, o['width'] / 2, o['wheel']; arch = R + (0.062 if o.get('rugged') else 0.050); axles = [(o['base'] / 2, 1), (-o['base'] / 2, 3)]; panel = o.get('panel'); sh = o['shift']
    deck = lambda z: curve([(a * H, b) for a, b in o['deck']], z - sh); half = lambda z: W * curve([(a * H, b) for a, b in o['plan']], z - sh); z0, z1 = -H + sh, H + sh
    sill = o['sill']; dark = lambda p: 0.52 + 0.48 * min(1, max(0, (p[1] - 0.12) / 0.62)) # less light near the road
    # both ends lean: the bumper stands forward of the bonnet's edge
    def lean(z, y):
        e = max(0, 1 - (z1 - z) / 0.75); b = max(0, 1 - (z - z0) / 0.5); y0 = 0.42
        return z - e ** 2 * (0.16 if not panel else 0.24) * max(0, (y - y0) / 0.45) ** 1.5 - e ** 2 * 0.06 * max(0, (y0 - y) / 0.25) + b ** 2 * (0.05 if panel else 0.10) * max(0, (y - 0.5) / 0.5) ** 1.6 + b ** 2 * 0.06 * max(0, (y0 - y) / 0.25)
    def low(z):
        y = sill + 0.10 * max(0, 1 - (z1 - z) / 0.5) ** 2 + 0.13 * max(0, 1 - (z - z0) / 0.6) ** 2
        if lod < 2:
            for a, _ in axles:
                d = abs(z - a)
                if d < arch: y = max(y, R + math.sqrt(max(0, arch * arch - d * d)))
        return y
    crown = 0.028 if panel else 0.045
    # half a cross section, from the sill up to the middle of the bonnet
    def section(z):
        w, y, b = half(z), deck(z), low(z); mid = max(b + 0.02, lerp(sill, y, 0.60)); cr = max(mid + 0.012, y - 0.135); s2 = max(cr + 0.010, y - 0.040)
        full = [(w * 0.945, b), (w * 0.975, lerp(b, mid, 0.33)), (w * 0.995, lerp(b, mid, 0.7)), (w, mid), (w * 0.996, lerp(mid, cr, 0.7)), (w * 0.985, cr), (w * 0.968, lerp(cr, s2, 0.6)), (w * 0.945, s2), (w * 0.905, y - 0.008), (w * 0.84, y + crown * 0.25), (w * 0.55, y + crown * 0.75), (w * 0.27, y + crown * 0.96), (0, y + crown)]
        keep = {0: range(13), 1: (0, 1, 3, 5, 8, 10, 12), 2: (0, 3, 8, 12)}[lod]; return [full[k] for k in keep]
    ends = [0, 0.02, 0.06, 0.13, 0.24, 0.4]; Z = [z0 + e for e in ends] + [z1 - e for e in ends] if lod == 0 else [z0, z0 + 0.10, z0 + 0.4, z1 - 0.4, z1 - 0.12, z1] if lod == 1 else [z0, z0 + 0.25, z1 - 0.7, z1]
    if lod == 0: Z += list(np.linspace(z0 + 0.4, z1 - 0.4, 15))
    if lod < 2:
        for a, _ in axles: Z += [a + arch * t for t in ((-1.0, -0.985, -0.93, -0.8, -0.58, -0.3, 0, 0.3, 0.58, 0.8, 0.93, 0.985, 1.0) if lod == 0 else (-1.0, -0.95, -0.55, 0, 0.55, 0.95, 1.0))] + [a - arch - 0.004, a + arch + 0.004]
    else: Z += [0.45 * H + sh, -0.45 * H + sh]
    Z = sorted(Z); Z = [z for i, z in enumerate(Z) if i == 0 or z - Z[i - 1] > 0.0035]
    rows = []
    for z in Z:
        S = section(z); left = [(x, y, lean(z, y)) for x, y in S]; rows.append(left + [(-x, y, q) for x, y, q in left[-2::-1]])
    m = len(rows[0]); trim = (PLAIN, o['trim'])
    g.grid(rows, lambda i, j: trim if o.get('rugged') and (j == 0 or j == m - 2) else (PAINT, 0xffffff), dark, flip=True)
    bend = lambda y, top_: 0.055 * min(1, max(0, (top_ - y) / 0.09)) # flat where it meets the bonnet
    # nose and tail: a skin from side to side, bulging in the middle
    def face(end):
        z = z1 if end > 0 else z0; S = section(z); cols = {0: 9, 1: 7, 2: 3}[lod]
        out = []
        for x, y in S[:-1]:
            row = []
            for k in range(cols): t = -1 + 2 * k / (cols - 1); top = lerp(y, S[-1][1], 1 - abs(t)) if (x, y) == S[-2] else y; row.append((x * t, top, lean(z, y) + end * bend(y, S[-2][1]) * (1 - t * t)))
            out.append(row)
        return out
    front, back = face(1), face(-1); g.grid(front, lambda i, j: (PAINT, 0xffffff), dark, flip=True); g.grid(back, lambda i, j: (PAINT, 0xffffff), dark)
    # a point on the nose (end 1) or tail (-1) at (x, y), and on the flank at (z, y)
    def on(end, x, y, out=0.006):
        z = z1 if end > 0 else z0; S = section(z); w = S[0][0]
        for (xa, ya), (xb, yb) in zip(S, S[1:]):
            if ya <= y <= yb: w = lerp(xa, xb, (y - ya) / max(1e-6, yb - ya)); break
        t = max(-1, min(1, x / S[0][0])); x = t * w; return (x, y, lean(z, y) + end * (bend(y, S[-2][1]) * (1 - t * t) + out))
    def flank(z, y, side, out=0.006):
        S = section(z); w = S[0][0]
        for (xa, ya), (xb, yb) in zip(S, S[1:]):
            if ya <= y <= yb and yb > ya: w = lerp(xa, xb, (y - ya) / (yb - ya)); break
        return (side * (w + out), y, lean(z, y))
    def plate(end, xs, ylo, yhi, out=0.006, n=None, rows_=2): # ylo, yhi: numbers or functions of x
        n = n or (5 if lod == 0 else 3); f = lambda v, x: v(x) if callable(v) else v; X = np.linspace(xs[0], xs[1], n); P = [[on(end, x, lerp(f(ylo, x), f(yhi, x), t), out) for x in X] for t in np.linspace(0, 1, rows_)]; g.grid(P, flip=end > 0)
    def strip(za, zb, ylo, yhi, out=0.006, n=2, rows_=2, sides=(1, -1)):
        f = lambda v, z: v(z) if callable(v) else v
        for s in sides: P = [[flank(z, lerp(f(ylo, z), f(yhi, z), t), s, out) for z in np.linspace(za, zb, n)] for t in np.linspace(0, 1, rows_)]; g.grid(P, flip=s > 0)

    # ---------------------------------------------------------------- glasshouse
    gt, gr, gf, gs = (v * H + sh for v in o['glass']); top = o['height'] - 0.03; bw = W * (0.945 if panel else 0.875); tw = W * o['top']; belt = lambda z: deck(z) - 0.012
    def roof(z): # the outline from the side: tail glass, roof, screen
        k = 0.02 if panel else 0.05; pts = [(gt, belt(gt)), (lerp(gt, gr, 0.55), lerp(belt(gt), top, 0.60)), (gr, top - k), (lerp(gr, gf, 0.35), top - 0.003), (lerp(gr, gf, 0.65), top), (gf, top - k * 0.75), (lerp(gf, gs, 0.5), lerp(top, belt(gs), 0.44)), (gs, belt(gs))]; return curve(pts, z)
    def ring(z):
        b, t = belt(z), roof(z); k = max(0, min(1, (t - b) / (top - b))); wide = lerp(bw, tw, k); bulge = 0.018 * k
        # towards both feet the glass follows the car's round ends
        full = [(bw if k > 0.02 else bw, b), (lerp(bw, tw, k * 0.33) + bulge, lerp(b, t, 0.33)), (lerp(bw, tw, k * 0.68) + bulge, lerp(b, t, 0.68)), (wide + bulge * 0.4, lerp(b, t, 0.955)), (wide - 0.030 * k, t - 0.004), (wide * 0.66, t + 0.020 * k), (wide * 0.33, t + 0.032 * k), (0, t + 0.036 * k)]
        bow = lambda x: (0.10 if z > (gf + gs) / 2 else -0.07 if z < (gt + gr) / 2 else 0) * (1 - (x / bw) ** 2) # screens are bent
        f = max(0, 1 - k) if z > gf or z < gr else 0
        keep = {0: range(8), 1: (0, 2, 4, 5, 7), 2: (0, 4, 7)}[lod]; return [(x, y, z + bow(x) * f) for x, y in (full[q] for q in keep)]
    cut = o['rear'] * H + sh; Zg = {0: [*np.linspace(gt, gr, 5), *np.linspace(gr, gf, 9)[1:-1], *np.linspace(gf, gs, 6), cut], 1: [gt, lerp(gt, gr, 0.55), gr, cut, lerp(gr, gf, 0.6), gf, lerp(gf, gs, 0.5), gs], 2: [gt, gr, cut, gf, gs]}[lod]; Zg = sorted(Zg); Zg = [z for i, z in enumerate(Zg) if i == 0 or z - Zg[i - 1] > 0.02]
    G = []
    for z in Zg: S = ring(z); G.append(S + [(-x, y, q) for x, y, q in S[-2::-1]])
    gm = len(G[0]); edge = {0: 4, 1: 2, 2: 1}[lod]
    def glass(i, j):
        z = (Zg[i] + Zg[i + 1]) / 2; side = j < edge - (1 if lod == 0 else 0) or j >= gm - 1 - edge + (1 if lod == 0 else 0); rim = lod == 0 and (j == edge - 1 or j == gm - 1 - edge)
        if side: return (PAINT, 0xffffff) if z < cut else (GLASS, 0x0b0f12)
        if rim: return (PAINT, 0xffffff)
        return (GLASS, 0x0b0f12) if z > gf or (z < gr and not panel) else (PAINT, 0xffffff)
    g.grid(G, glass, None, flip=True)
    if lod < 2 and not panel or lod == 0: # pillars lie on the glass
        def pillar(path, wide, side, out=0.007):
            P = []
            for z, t, ww in path:
                S = ring(z)[:5 if lod == 0 else 3]; y = lerp(S[0][1], S[-1][1], t); x = S[-1][0]
                for (xa, ya, _), (xb, yb, _) in zip(S, S[1:]):
                    if ya <= y <= yb: x = lerp(xa, xb, (y - ya) / max(1e-6, yb - ya)); break
                x += out; P.append([(side * x, y, z - ww * wide), (side * x, y, z + ww * wide)])
            g.grid(P, flip=side < 0)
        for s in (1, -1):
            g.use(PLAIN, 0x0b0c0e); zb = o['pillar'] * H + sh
            if not panel: pillar([(zb, t, 1) for t in (0.0, 0.33, 0.68, 0.955, 1.0)], 0.045, s)
            if o.get('rails') or not panel: pillar([(cut + 0.012, t, 1) for t in (0.0, 0.33, 0.68, 0.955, 1.0)], 0.018, s, 0.009)

    # ---------------------------------------------------------------- underside and wheels
    g.use(PLAIN, 0x050506)
    if lod < 2: g.box(0, sill + 0.02, sh, o['width'] - 0.42, 0.42, o['length'] - 0.35)
    if lod == 0: # the inside of the arches
        for a, _ in axles:
            for s in (1, -1):
                P = []
                for k in range(9): t = math.pi * k / 8; P.append([(s * (half(a) * 0.965), R + math.sin(t) * (arch + 0.004), a + math.cos(t) * (arch + 0.004)), (s * (half(a) - 0.30), R + math.sin(t) * (arch + 0.004), a + math.cos(t) * (arch + 0.004))])
                g.middle = (0, R, a); g.grid(P, inside=True); g.middle = None
    seg = {0: 20, 1: 10, 2: 7}[lod]
    for a, first in axles:
        for q, s in enumerate((1, -1)):
            g.wheel = first + q if lod < 2 else 0; g.middle = (0, R, a); xo = s * (W - 0.045); wide = 0.205
            at = lambda t, r, d: (xo - s * d, R + math.sin(t) * r, a + math.cos(t) * r); T = [2 * math.pi * k / seg for k in range(seg + 1)]
            if lod == 2:
                g.use(RUBBER, 0x101112); P = [[at(t, 0, 0.0) for t in T], [at(t, R, 0.0) for t in T], [at(t, R, wide) for t in T]]; g.grid(P, flip=s > 0); g.use(METAL, 0x777c80); g.grid([[at(t, 0, -0.012) for t in T], [at(t, R * 0.62, -0.012) for t in T]], flip=s > 0); continue
            g.use(RUBBER, 0x111213); prof = [(R * 0.70, 0.012), (R * 0.80, 0.0), (R * 0.95, 0.008), (R, 0.035), (R, wide - 0.03), (R * 0.93, wide)] if lod == 0 else [(R * 0.70, 0.0), (R * 0.95, 0.0), (R, 0.03), (R, wide)]
            g.grid([[at(t, r, d) for t in T] for r, d in prof], flip=s > 0)
            g.use(PLAIN, 0x1b1d1f); g.grid([[at(t, r, d) for t in T] for r, d in ((0.0, 0.085), (R * 0.70, 0.075))], flip=s > 0) # the dark behind the spokes
            g.use(METAL, 0xa4aaaf); n = o['spokes']
            if lod == 0:
                g.grid([[at(t, r, d) for t in T] for r, d in ((R * 0.60, 0.060), (R * 0.66, 0.010), (R * 0.715, 0.006))], flip=s > 0)
                if n:
                    for k in range(n):
                        t = 2 * math.pi * k / n + 0.3
                        for d in (-0.13, 0.13) if n == 5 else (0,):
                            w0, w1 = (0.10, 0.055) if n == 5 else (0.24, 0.13); e = lambda r, u, dd: at(t + d * (0.55 + 0.45 * r / (R * 0.66)) + u, r, dd)
                            g.grid([[e(R * 0.12, -w0 * 2.4, 0.034), e(R * 0.12, w0 * 2.4, 0.034)], [e(R * 0.38, -w0 * 1.15, 0.022), e(R * 0.38, w0 * 1.15, 0.022)], [e(R * 0.655, -w1 * 1.4, 0.013), e(R * 0.655, w1 * 1.4, 0.013)]], flip=s > 0)
                    g.grid([[at(t, r, d) for t in T[::2]] for r, d in ((0.0, 0.020), (R * 0.13, 0.026), (R * 0.17, 0.05))], flip=s > 0)
                else: # steel wheel with a cap
                    g.use(METAL, 0x6f757a); g.grid([[at(t, r, d) for t in T] for r, d in ((R * 0.16, 0.055), (R * 0.44, 0.040), (R * 0.52, 0.030), (R * 0.62, 0.050))], flip=s > 0); g.use(PLAIN, 0x24272a); g.grid([[at(t, r, d) for t in T[::2]] for r, d in ((0.0, 0.016), (R * 0.15, 0.022), (R * 0.2, 0.055))], flip=s > 0)
            else: g.grid([[at(t, r, d) for t in T] for r, d in ((R * 0.10, 0.02), (R * 0.44, 0.02))], flip=s > 0); g.grid([[at(t, r, d) for t in T] for r, d in ((R * 0.60, 0.01), (R * 0.70, 0.0))], flip=s > 0)
    g.wheel = 0; g.middle = None

    # ---------------------------------------------------------------- faces
    nose, tail = deck(z1), deck(z0); we, wt = section(z1)[0][0], section(z0)[0][0]; rug = o.get('rugged'); T_ = o['trim']
    hi = nose - 0.055; lo = hi - (0.155 if not panel else 0.23); b0 = low(z1)
    if lod < 2:
        g.use(PLAIN, 0x0a0b0c); wideG = 0.44 if not rug else 0.47; plate(1, (-we * wideG, we * wideG), lo + 0.015, hi - 0.012, 0.006 if lod == 0 else 0.016, 7); low_ = lambda x: b0 + 0.055 + 0.02 * abs(x) / we; plate(1, (-we * 0.80, we * 0.80), low_, lambda x: lo - (0.125 if abs(x) < we * 0.42 else 0.10), 0.006 if lod == 0 else 0.016, 7) # grille and air intake
        g.use(PLAIN, T_); plate(1, (-we * 0.97, we * 0.97), b0 + 0.005, b0 + 0.045); plate(-1, (-wt * 0.90, wt * 0.90), low(z0) + 0.012, low(z0) + 0.12, 0.008 if lod == 0 else 0.016, 9)
        if lod == 0:
            g.use(METAL, 0x8d9397); [plate(1, (-we * 0.42, we * 0.42), lerp(lo + 0.015, hi - 0.012, k) - 0.005, lerp(lo + 0.015, hi - 0.012, k) + 0.005, 0.012) for k in ((0.34, 0.67) if not panel else (0.25, 0.5, 0.75))]
    # headlamps wrap round the corner; the bright part and the indicator sit inside
    slope = lambda x: hi - 0.012 + 0.022 * abs(x) / we
    zc = z1 - 0.006
    for s in (1, -1):
        g.use(PLAIN, 0x101315); a, b = sorted((s * we * 0.50, s * we * 0.985)); plate(1, (a, b), lambda x: lo + 0.04 * (1 - (abs(x) / we - 0.5) * 2) * 0.6, slope, 0.008)
        if lod == 0: strip(z1 - 0.26, zc, lambda z: lo + 0.10 * (zc - z) / 0.26, lambda z: hi + 0.02 + 0.03 * (zc - z) / 0.26, 0.011, 8, 2, (s,))
        g.use(HEAD, 0xf2f4f2); a, b = sorted((s * we * 0.56, s * we * 0.90)); y = (lo + hi) / 2
        if lod == 0:
            for c in (0.62, 0.82): a, b = sorted((s * we * (c - 0.075), s * we * (c + 0.075))); plate(1, (a, b), y - 0.026, y + 0.034, 0.014, 3)
            plate(1, sorted((s * we * 0.52, s * we * 0.97)), lambda x: slope(x) - 0.020, lambda x: slope(x) - 0.007, 0.013)
            g.use(LEFT if s > 0 else RIGHT, 0xd98a2a); strip(z1 - 0.20, z1 - 0.05, lambda z: lo + 0.055 + 0.07 * (zc - z) / 0.26, lambda z: lo + 0.088 + 0.07 * (zc - z) / 0.26, 0.016, 6, 2, (s,)); plate(1, sorted((s * we * 0.92, s * we * 0.975)), lo + 0.05, hi - 0.03, 0.014, 2)
        else: plate(1, (a, b), lo + 0.03, hi - 0.02, 0.020, 2); g.use(LEFT if s > 0 else RIGHT, 0xd98a2a); plate(1, sorted((s * we * 0.90, s * we * 0.985)), lo + 0.03, hi - 0.02, 0.016, 2)
        # rear lamps
        th, tb, i0 = (tail - 0.13, tail - 0.50, 0.86) if panel else (tail - 0.055, tail - 0.36, 0.76) if rug else (tail - 0.055, tail - 0.20, 0.52)
        g.use(TAIL, 0x7d0d0d); plate(-1, sorted((s * wt * i0, s * wt * 0.985)), tb, th, 0.010, 3 if lod == 0 else 2)
        if lod == 0: strip(z0 + 0.004, z0 + (0.05 if panel else 0.20), lambda z: tb + 0.05 * (z - z0) / 0.2, lambda z: th + 0.01, 0.013, 8, 5, (s,)); g.use(PLAIN, 0xc9c6c0); plate(-1, sorted((s * wt * (i0 + 0.03), s * wt * 0.93)), tb + 0.02, tb + 0.048, 0.014, 2)
        g.use(LEFT if s > 0 else RIGHT, 0xc07a24); plate(-1, sorted((s * wt * (i0 + 0.05), s * wt * 0.965)), lerp(tb, th, 0.40), lerp(tb, th, 0.62), 0.014, 2)
    if lod < 2:
        g.use(PLAIN, 0xd9dad5); py = lo - 0.055; plate(1, (-0.255 * we / 0.68, 0.255 * we / 0.68), py - 0.05, py + 0.05, 0.016 if lod == 0 else 0.026, 3); yt = 0.60 if not panel else 0.66; plate(-1, (-0.255, 0.255), yt - 0.055, yt + 0.055, 0.016 if lod == 0 else 0.026, 3)
    if lod: return finish(g, o)

    # ---------------------------------------------------------------- close up only
    a1, a2 = o['base'] / 2 - arch - 0.02, -o['base'] / 2 + arch + 0.02; zb = o['pillar'] * H + sh; line = 0x060708
    doors = [gs - 0.20, zb, *([] if panel else [max(a2 + 0.03, cut + 0.02)])]; g.use(PLAIN, line)
    def seam(z, y0, y1): strip(z - 0.0045, z + 0.0045, y0, y1, 0.004, 2, 7)
    for z in doors: seam(z, max(low(z) + 0.05, sill + 0.05), deck(z) - 0.02)
    strip(a2, a1, sill + 0.052, sill + 0.060, 0.004, 9) # lower edge of the doors
    g.use(PLAIN, T_); strip(a2 - 0.01, a1 + 0.01, sill + 0.004, sill + (0.10 if rug else 0.045), 0.010, 9)
    if rug: # dark cladding round the arches
        for a, _ in axles:
            for s in (1, -1):
                P = []
                for k in range(15): t = math.pi * k / 14; P.append([flank(a + math.cos(t) * r, max(low(a + math.cos(t) * min(r, arch * 0.999)) if abs(math.cos(t) * r) < arch else sill + 0.01, R + math.sin(t) * r), s, 0.012) for r in (arch, arch + 0.055)])
                g.grid(P, flip=s > 0)
    g.use(PLAIN, 0x0b0c0e); [strip(gs - 0.2 if not panel else gs - 0.25, cut + 0.03, lambda z: deck(z) - 0.028, lambda z: deck(z) - 0.012, 0.004, 12)] # seal under the windows
    g.use(PAINT if not panel else PLAIN, 0xffffff if not panel else T_)
    for z in [zb + 0.13, *([] if panel else [max(a2 + 0.03, cut + 0.02) + 0.13])]:
        for s in (1, -1):
            y = deck(z) - 0.155; P = []
            for t in (0, 0.25, 0.5, 0.75, 1): zz = z + 0.175 * t; k = math.sin(math.pi * t) * 0.022 + 0.004; P.append([flank(zz, y + v, s, k * e) for v, e in ((-0.014, 0.4), (-0.006, 1), (0.008, 1), (0.016, 0.4))])
            g.grid(P, flip=s < 0)
    for s in (1, -1): # mirrors
        z, y = gs - (0.52 if panel else 0.46), deck(gs - 0.5) + (0.03 if not panel else 0.02); x = s * (bw + 0.115); h = 0.24 if panel else 0.125; P = []
        for k in range(9):
            t = 2 * math.pi * k / 8; r = lambda e: (x + s * math.cos(t) * 0.095 * e, y + h / 2 + math.sin(t) * h / 2 * e, 0); P.append([(r(0)[0], r(0)[1], z + 0.075), (*r(0.75)[:2], z + 0.062), (*r(1)[:2], z + 0.01), (*r(0.96)[:2], z - 0.035)])
        g.middle = (x, y + h / 2, z); g.use(PLAIN if panel or rug else PAINT, T_ if panel or rug else 0xffffff); g.grid(P, flip=s < 0); g.use(METAL, 0x59646b); g.grid([[p[3] for p in P], [(x, y + h / 2, z - 0.033)] * 9], flip=s < 0); g.middle = None; g.use(PLAIN, 0x0b0c0e); g.box(s * (bw + 0.02), y + 0.01, z + 0.01, 0.09, 0.035, 0.05)
    # shut lines of bonnet and boot, wipers, roof rails, exhaust, a fuel flap
    g.use(PLAIN, line)
    def across(z, x0, x1, d=0.0045, lift=0.004):
        P = [];
        for x in np.linspace(x0, x1, 9): P.append([(x, over(x, z - d) + lift, lean(z - d, over(x, z - d))), (x, over(x, z + d) + lift, lean(z + d, over(x, z + d)))])
        g.grid(P)
    def over(x, z):
        S = section(z)
        for (xa, ya), (xb, yb) in zip(S, S[1:]):
            if xb <= abs(x) <= xa: return lerp(yb, ya, (abs(x) - xb) / max(1e-6, xa - xb))
        return S[-1][1]
    if not panel:
        w = we * 0.95; across(z1 - 0.13, -w, w)
        for s in (1, -1): # along the bonnet's sides
            P = [];
            for z in np.linspace(z1 - 0.13, gs - 0.05, 9): x = half(z) * 0.865; P.append([(s * (x + e), over(x + e, z) + 0.004, lean(z, over(x, z))) for e in (-0.004, 0.004)])
            g.grid(P, flip=s < 0)
        if o['glass'][0] > -0.9: across(gt - 0.05, -wt * 0.98, wt * 0.98)
        g.use(PLAIN, line); yb = low(z0) + 0.30; plate(-1, (-wt * 0.97, wt * 0.97), yb, yb + 0.008, 0.004, 9)
        g.use(METAL, 0x7f868b); [plate(-1, sorted((s * wt * 0.60, s * wt * 0.74)), low(z0) + 0.035, low(z0) + 0.075, 0.018, 3) for s in ((1,) if not rug else (1, -1))]
    else:
        g.use(PLAIN, line); P = []; plate(-1, (-0.006, 0.006), low(z0) + 0.16, tail, 0.005, 2, 6); S = [(-0.006, z0 - 0.004), (0.006, z0 - 0.004)]
        for s in (1, -1): # side door runner and a tail window in either door
            strip(cut - 1.75, cut - 0.05, 0.925, 0.950, 0.008, 6, 2, (s,)); y0, y1 = 1.32, 1.86; q = lambda y: ring_z(gt, gr, belt, top, y) - 0.012; g.use(GLASS, 0x0b0f12); g.grid([[(s * 0.10, y0, q(y0)), (s * 0.68, y0, q(y0))], [(s * 0.10, y1, q(y1)), (s * 0.64, y1, q(y1))]], flip=s < 0); g.use(PLAIN, line)
        g.quad((0.006, tail, z0 + 0.05), (-0.006, tail, z0 + 0.05), (-0.006, top - 0.05, gr - 0.05), (0.006, top - 0.05, gr - 0.05), out=True)
    g.use(PLAIN, 0x0b0c0e)
    for s in (0.42, -0.18): g.quad((s, roof(gs - 0.05) + 0.02, gs + 0.045), (s - 0.02, roof(gs - 0.05) + 0.02, gs + 0.02), (s - 0.50, roof(gs - 0.12) + 0.036, gs + 0.01), (s - 0.49, roof(gs - 0.12) + 0.05, gs + 0.0), out=True)
    if o.get('rails'):
        for s in (1, -1): g.use(METAL, 0x5c6266); g.box(s * (tw - 0.045), top + 0.022, lerp(gr, gf, 0.5), 0.032, 0.026, (gf - gr) * 0.86); [g.box(s * (tw - 0.045), top - 0.012, z, 0.03, 0.04, 0.07) for z in (gr + 0.17, gf - 0.17)]
    elif not panel: g.use(PLAIN, 0x0b0c0e); g.box(0, top + 0.02, gr + 0.14, 0.035, 0.045, 0.13) # aerial
    return finish(g, o)
def ring_z(gt, gr, belt, top, y): return lerp(gt, gr, min(1, max(0, (y - belt(gt)) / (top - belt(gt)))))

def finish(g, o):
    P = np.array(g.p); assert np.isfinite(P).all(); return g

def to_object(name, g):
    me = bpy.data.meshes.new(name); me.from_pydata([Vector((p[0], -p[2], p[1])) for p in g.p], [], g.f); me.validate(); uv = me.uv_layers.new(name='UVMap'); col = me.color_attributes.new('Color', 'BYTE_COLOR', 'POINT')
    for l in me.loops: uv.data[l.index].uv = g.u[l.vertex_index]
    for i, c in enumerate(g.c): col.data[i].color = (*c, 1)
    me.shade_smooth(); me.normals_split_custom_set_from_vertices([Vector((n[0], -n[2], n[1])).normalized() for n in g.n]); me.color_attributes.active_color = col
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); return ob

def preview(folder, objects):
    os.makedirs(folder, exist_ok=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 8; sc.cycles.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = 1100, 600; sc.view_settings.view_transform = 'AgX'
    m = bpy.data.materials.new('p'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; c = N.new('ShaderNodeVertexColor'); u = N.new('ShaderNodeUVMap'); x = N.new('ShaderNodeSeparateXYZ'); L.new(u.outputs[0], x.inputs[0]); L.new(c.outputs[0], b.inputs['Base Color'])
    r = N.new('ShaderNodeValToRGB'); r.color_ramp.interpolation = 'CONSTANT'; e = r.color_ramp.elements; e[0].color = (.8,) * 4; e[1].position = 1 / 16; e[1].color = (.25,) * 4; q = e.new(2 / 16); q.color = (.04,) * 4; q = e.new(3 / 16); q.color = (.12,) * 4; q = e.new(7 / 16); q.color = (.3,) * 4; q = e.new(8 / 16); q.color = (.85,) * 4; L.new(x.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Roughness'])
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .65, .8, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7; s = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); s.data.energy = 3.2; s.data.angle = .02; s.rotation_euler = (.8, .2, .9); sc.collection.objects.link(s)
    bpy.ops.mesh.primitive_plane_add(size=80); f = bpy.data.materials.new('f'); f.use_nodes = True; f.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.12, .12, .125, 1); bpy.context.object.data.materials.append(f)
    tint = [(.55, .03, .025), (.03, .10, .28), (.55, .56, .55), (.75, .75, .72)]; cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 50
    for i, id in enumerate(CARS):
        for l in range(3):
            ob = objects[f'{id}_{l}']; mm = m.copy(); ob.data.materials.append(mm); T = mm.node_tree; x2 = T.nodes.new('ShaderNodeMix'); x2.data_type = 'RGBA'; x2.blend_type = 'MULTIPLY'; bs = T.nodes['Principled BSDF']; src = bs.inputs['Base Color'].links[0].from_socket; x2.inputs[7].default_value = (*tint[i], 1); T.links.new(src, x2.inputs[6]); T.links.new(x2.outputs[2], bs.inputs['Base Color'])
            cmpn = T.nodes.new('ShaderNodeMath'); cmpn.operation = 'COMPARE'; cmpn.inputs[1].default_value = 1.5 / 16; cmpn.inputs[2].default_value = .02; sep = [n for n in T.nodes if n.type == 'SEPXYZ'][0]; T.links.new(sep.outputs[0], cmpn.inputs[0]); T.links.new(cmpn.outputs[0], x2.inputs[0])
    from mathutils import Matrix
    def shoot(file, eye, at):
        if file[:-4] not in SHOW: return
        cam.location = eye; cam.rotation_euler = (Vector(at) - Vector(eye)).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = os.path.join(folder, file); bpy.ops.render.render(write_still=True)
    for i, id in enumerate(CARS):
        for l in range(3): objects[f'{id}_{l}'].location = ((i - 1.5) * 2.9, l * 200, 0)
    shoot('front.png', (6.5, -9.5, 2.6), (0.2, 0, .55)); shoot('back.png', (-6.5, 9.5, 3.0), (0, 0, .55)); shoot('side.png', (13.5, 0.4, 1.3), (0, .0, .7))
    for l in (1, 2):
        for id in CARS: objects[f'{id}_0'].location.y = 400; objects[f'{id}_{l}'].location.y = 0
        shoot(f'lod{l}.png', (6.5, -9.5, 2.6), (0.2, 0, .55))
        for id in CARS: objects[f'{id}_{l}'].location.y = 200

bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); objects = {}
for id, o in CARS.items():
    for lod in range(3): s = build(o, lod); objects[f'{id}_{lod}'] = to_object(f'{id}_{lod}', s); lo, hi = np.min(s.p, 0), np.max(s.p, 0); print('CAR', id, lod, 'tris', s.tris(), 'verts', len(s.p), 'size', np.round(hi - lo, 2))
out = os.path.join(ROOT, 'assets', 'life'); os.makedirs(out, exist_ok=True)
bpy.ops.export_scene.gltf(filepath=os.path.join(out, 'cars.glb'), export_format='GLB', export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True, export_yup=True, export_apply=False, export_draco_mesh_compression_enable=True, export_draco_position_quantization=13, export_draco_texcoord_quantization=10, export_draco_normal_quantization=9)
print('WROTE', os.path.getsize(os.path.join(out, 'cars.glb')))
SHOW = set(argv[argv.index('--views') + 1].split(',')) if '--views' in argv else {'front', 'back', 'side', 'lod1', 'lod2'}
if PREVIEW: preview(PREVIEW, objects)
