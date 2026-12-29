# The street cars of Free Roam and the parked cars of the whole game: eight original designs,
# two for each of the four sizes in MODELS (src/core/roam/life/traffic.js), three levels of
# detail each.
#
#   blender -b --factory-startup -P tools/blender/traffic/tf_build.py -- [--preview <folder>]
#
# Writes assets/life/cars_v2.glb (meshes <size>_<design>_<level>, size as in MODELS, design a or
# b) and assets-src/traffic/traffic.blend. Grown out of tools/life/cars.py, which made the first
# four; the sizes, the axes and the way parts are marked are the same:
#   u  the part (part + 0.5) / 16: 0 plain, 1 paint, 2 glass, 3 headlamp, 4 rear lamp, 5 / 6
#      indicator left / right, 7 metal, 8 rubber, 9 black gloss
#   v  the wheel it turns with (wheel + 0.5) / 8: 0 none, 1 front left, 2 front right, 3 and 4 rear
# The colour of glass is no colour: r = place of the front seats along the car (z + 3) / 6,
# g = lower edge of the windows / 2, b = height of the roof / 3, or 1 for a closed load bay. The game draws the
# seats behind the glass from that (src/render/trafficSkin.js).
#
# Game space: x left, y up, z ahead, metres, road at y = 0, the middle between the axles at z = 0.
import bpy, math, os, sys
import numpy as np
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
PREVIEW = os.path.abspath(argv[argv.index('--preview') + 1]) if '--preview' in argv else None
PLAIN, PAINT, GLASS, HEAD, TAIL, LEFT, RIGHT, METAL, RUBBER, BLACK = range(10)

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
    def use(s, part, color=0xffffff): s.part = part; s.color = lin(color) if isinstance(color, int) else list(color); return s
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
                    s.use(*w); key = (w[0], str(w[1]))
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
# deck: height of bonnet, lower window edge and boot; plan: half the width; glass: foot of the tail glass, roof's
# rear and front edge, foot of the screen; face: grille (half width, from, to, slats), lamp (from, to, inner end, how far
# back it runs), tail alike. Heights of faces are shares of the nose or the tail.
SALOON = dict(length=4.62, width=1.82, height=1.45, base=2.76, wheel=0.325, sill=0.20, shift=0.05); HATCH = dict(length=3.96, width=1.76, height=1.50, base=2.50, wheel=0.305, sill=0.20, shift=0.03); CROSS = dict(length=4.52, width=1.88, height=1.68, base=2.70, wheel=0.355, sill=0.27, shift=0.0, rugged=True, rails=True); VAN = dict(length=5.30, width=1.98, height=2.32, base=3.30, wheel=0.340, sill=0.24, shift=-0.05, panel=True)
CARS = {
    'saloon_a': dict(SALOON, spokes=5, twin=True, chrome=True, rake=0.07, trim=0x0f1113, deck=[(-1, 0.90), (-0.95, 0.965), (-0.78, 0.985), (-0.4, 0.955), (0.1, 0.915), (0.40, 0.905), (0.70, 0.865), (0.90, 0.80), (1, 0.735)], plan=[(-1, 0.83), (-0.96, 0.90), (-0.86, 0.955), (-0.55, 0.99), (0, 1), (0.55, 0.99), (0.84, 0.945), (0.95, 0.875), (1, 0.79)], glass=(-0.74, -0.36, 0.05, 0.43), pillar=-0.13, rear=-0.50, top=0.66,
        face=dict(grille=(0.46, 0.40, 0.80, 5), waist=0.10, bright=True, lamp=(0.60, 0.86, 0.52, 0.30), plate=0.32), tail=dict(lamp=(0.60, 0.80, 0.50, 0.24), plate=0.52, bar=True)),
    'saloon_b': dict(SALOON, spokes=7, estate=True, rake=0.09, trim=0x101214, rim=0x5d6266, deck=[(-1, 0.89), (-0.95, 0.955), (-0.78, 0.965), (-0.4, 0.945), (0.1, 0.92), (0.40, 0.915), (0.70, 0.875), (0.90, 0.80), (1, 0.72)], plan=[(-1, 0.86), (-0.96, 0.925), (-0.86, 0.965), (-0.55, 0.995), (0, 1), (0.55, 0.985), (0.84, 0.935), (0.95, 0.86), (1, 0.77)], glass=(-0.965, -0.76, 0.05, 0.44), pillar=-0.13, rear=-0.66, top=0.68, rails=True,
        face=dict(grille=(0.40, 0.56, 0.72, 2), lamp=(0.60, 0.80, 0.42, 0.34), line='top', eyes=(0.42, 0.66), plate=0.36), tail=dict(lamp=(0.62, 0.92, 0.62, 0.20), plate=0.50, taper=0.6)),
    'hatch_a': dict(HATCH, spokes=5, rake=0.08, trim=0x121416, deck=[(-1, 0.87), (-0.95, 0.94), (-0.75, 0.985), (-0.3, 0.96), (0.2, 0.93), (0.46, 0.925), (0.74, 0.885), (0.92, 0.82), (1, 0.745)], plan=[(-1, 0.87), (-0.96, 0.93), (-0.85, 0.975), (-0.5, 1), (0, 0.995), (0.5, 0.99), (0.8, 0.95), (0.94, 0.88), (1, 0.79)], glass=(-0.955, -0.72, 0.08, 0.50), pillar=-0.15, rear=-0.60, top=0.69,
        face=dict(grille=(0.55, 0.52, 0.66, 1), lamp=(0.56, 0.86, 0.56, 0.34), nip=0.15, plate=0.34), tail=dict(lamp=(0.56, 0.84, 0.60, 0.22), plate=0.44)),
    'hatch_b': dict(HATCH, spokes=6, rake=0.05, trim=0x1a1d20, deck=[(-1, 0.88), (-0.95, 0.945), (-0.75, 0.965), (-0.3, 0.95), (0.2, 0.945), (0.50, 0.95), (0.76, 0.925), (0.93, 0.87), (1, 0.79)], plan=[(-1, 0.89), (-0.96, 0.945), (-0.85, 0.98), (-0.5, 1), (0, 1), (0.5, 0.995), (0.8, 0.965), (0.94, 0.90), (1, 0.82)], glass=(-0.965, -0.84, 0.12, 0.54), pillar=-0.11, rear=-0.70, top=0.735, rim=0xc4c8cb,
        face=dict(grille=(0.40, 0.30, 0.44, 2), lamp=(0.55, 0.86, 0.62, 0.16), nip=0.0, rise=0.0, eyes=(0.52,), line='top', plate=0.55, badge=0.42), tail=dict(lamp=(0.50, 0.88, 0.76, 0.12), plate=0.40, taper=0.0, pipes=0)),
    'crossover_a': dict(CROSS, spokes=5, twin=True, rake=0.05, trim=0x15171a, deck=[(-1, 1.0), (-0.95, 1.075), (-0.75, 1.105), (-0.3, 1.08), (0.15, 1.055), (0.45, 1.05), (0.74, 1.02), (0.92, 0.965), (1, 0.88)], plan=[(-1, 0.88), (-0.96, 0.935), (-0.85, 0.975), (-0.5, 1), (0, 0.99), (0.5, 1), (0.82, 0.965), (0.95, 0.90), (1, 0.82)], glass=(-0.955, -0.73, 0.04, 0.45), pillar=-0.14, rear=-0.60, top=0.70,
        face=dict(grille=(0.50, 0.38, 0.78, 4), waist=0.14, lamp=(0.72, 0.90, 0.54, 0.34), rise=0.2, plate=0.30), tail=dict(lamp=(0.62, 0.82, 0.52, 0.26), plate=0.50, bar=True)),
    'crossover_b': dict(CROSS, spokes=6, rake=0.02, trim=0x191b1d, rim=0x6a6f73, deck=[(-1, 1.03), (-0.96, 1.085), (-0.75, 1.10), (-0.3, 1.09), (0.15, 1.08), (0.48, 1.085), (0.78, 1.07), (0.95, 1.03), (1, 0.96)], plan=[(-1, 0.92), (-0.97, 0.96), (-0.85, 0.985), (-0.5, 1), (0, 1), (0.5, 1), (0.85, 0.98), (0.96, 0.94), (1, 0.88)], glass=(-0.975, -0.90, 0.12, 0.44), pillar=-0.10, rear=-0.66, top=0.785,
        face=dict(grille=(0.56, 0.56, 0.80, 1), lamp=(0.58, 0.82, 0.62, 0.12), nip=0.0, rise=0.0, eyes=(0.5,), plate=0.36), tail=dict(lamp=(0.42, 0.88, 0.80, 0.10), plate=0.42, taper=0.0, pipes=0)),
    'van_a': dict(VAN, spokes=0, closed=True, trim=0x1a1c1e, deck=[(-1, 1.10), (-0.95, 1.14), (-0.5, 1.15), (0.3, 1.15), (0.60, 1.14), (0.80, 1.09), (0.93, 1.01), (1, 0.90)], plan=[(-1, 0.93), (-0.98, 0.965), (-0.9, 0.99), (-0.5, 1), (0.4, 1), (0.75, 0.985), (0.92, 0.93), (1, 0.85)], glass=(-0.985, -0.965, 0.38, 0.70), pillar=0.33, rear=0.33, top=0.835,
        face=dict(grille=(0.50, 0.46, 0.72, 3), lamp=(0.54, 0.88, 0.58, 0.24), nip=0.1, plate=0.34), tail=dict(lamp=(0.50, 0.94, 0.86, 0.05), plate=0.36, taper=0.0, pipes=0)),
    'van_b': dict(VAN, spokes=6, bus=True, trim=0x1a1c1e, deck=[(-1, 1.10), (-0.95, 1.14), (-0.5, 1.15), (0.3, 1.15), (0.60, 1.14), (0.80, 1.09), (0.93, 1.01), (1, 0.90)], plan=[(-1, 0.93), (-0.98, 0.965), (-0.9, 0.99), (-0.5, 1), (0.4, 1), (0.75, 0.985), (0.92, 0.93), (1, 0.85)], glass=(-0.985, -0.945, 0.38, 0.70), pillar=0.33, rear=0.33, top=0.835,
        face=dict(grille=(0.52, 0.50, 0.66, 1), lamp=(0.56, 0.84, 0.56, 0.26), line='top', plate=0.36), tail=dict(lamp=(0.50, 0.94, 0.86, 0.05), plate=0.36, taper=0.0, pipes=0)),
}

def build(o, lod):
    g = Shape(o['length'] / 2 - .55); H, W, R = o['length'] / 2, o['width'] / 2, o['wheel']; arch = R + (0.062 if o.get('rugged') else 0.050); axles = [(o['base'] / 2, 1), (-o['base'] / 2, 3)]; panel = o.get('panel'); sh = o['shift']
    deck = lambda z: curve([(a * H, b) for a, b in o['deck']], z - sh); half = lambda z: W * curve([(a * H, b) for a, b in o['plan']], z - sh); z0, z1 = -H + sh, H + sh
    sill = o['sill']; dark = lambda p: 0.52 + 0.48 * min(1, max(0, (p[1] - 0.12) / 0.62)) # less light near the road
    # both ends lean: the bumper stands forward of the bonnet's edge
    def lean(z, y):
        e = max(0, 1 - (z1 - z) / 0.75); b = max(0, 1 - (z - z0) / 0.5); y0 = 0.42
        return z - e ** 2 * (o.get('rake', 0.10) if not panel else 0.22) * max(0, (y - y0) / 0.45) ** 1.5 - e ** 2 * 0.06 * max(0, (y0 - y) / 0.25) + b ** 2 * (0.05 if panel else 0.10) * max(0, (y - 0.5) / 0.5) ** 1.6 + b ** 2 * 0.06 * max(0, (y0 - y) / 0.25)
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
        w, y, b = half(z), deck(z), low(z); mid = max(b + 0.02, lerp(sill, y, 0.46)); cr = max(mid + 0.012, y - (0.215 if not panel else 0.30)); s2 = max(cr + 0.030, y - 0.040); fl = max((max(0, 1 - max(0, abs(z - a) - arch * 0.75) / 0.16) for a, _ in axles), default=0); fl = 0.020 * fl * fl * (3 - 2 * fl); e = min(1, (H - abs(z - sh)) / 0.45); h = 0.022 * e
        full = [(w * 0.955 + fl, b), (w * 0.990 + fl, lerp(b, mid, 0.22)), (w * 0.985 - h * 0.6 + fl * 0.8, lerp(b, mid, 0.60)), (w * 0.985 - h + fl * 0.6, mid), (w * 0.988 - h * 0.55 + fl * 0.4, lerp(mid, cr, 0.6)), (w, cr - 0.007), (w * 0.997, cr + 0.007), (w * 0.975, lerp(cr, s2, 0.55)), (w * 0.950, s2), (w * 0.905, y - 0.008), (w * 0.84, y + crown * 0.25), (w * 0.55, y + crown * 0.75), (w * 0.27, y + crown * 0.96), (0, y + crown)]
        keep = {0: range(14), 1: (0, 2, 3, 5, 9, 11, 13), 2: (0, 3, 9, 13)}[lod]; return [full[k] for k in keep]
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
    zf = lerp(gf, gs, 0.0) - 0.42 if not panel else gf - 0.30; seats = [(zf + 3) / 6, belt(zf) / 2, 1.0 if o.get('closed') else top / 3]
    def glass(i, j):
        z = (Zg[i] + Zg[i + 1]) / 2; side = j < edge - (1 if lod == 0 else 0) or j >= gm - 1 - edge + (1 if lod == 0 else 0); rim = lod == 0 and (j == edge - 1 or j == gm - 1 - edge)
        if side: return (PAINT, 0xffffff) if z < cut and not (o.get('bus') and gt + 0.35 < z) else (GLASS, seats)
        if rim: return (PAINT, 0xffffff)
        return (GLASS, seats) if z > gf or (z < gr and (not panel or o.get('bus'))) else (PAINT, 0xffffff)
    g.grid(G, glass, None, flip=True)
    if lod < 2 and (not panel or o.get('bus')) or lod == 0: # pillars lie on the glass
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
            if o.get('bus'): g.use(PAINT, 0xffffff); [pillar([(cut - d, t, 1) for t in (0.0, 0.33, 0.68, 0.955, 1.0)], w_, s, 0.008) for d, w_ in ((0.0, 0.07), (1.30, 0.045), (2.45, 0.045))]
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
            n = o['spokes']; g.use(METAL, o.get('rim', 0xa4aaaf))
            if lod == 0:
                g.use(METAL, 0x54585b); g.grid([[at(t, r, d) for t in T] for r, d in ((R * 0.16, 0.070), (R * 0.52, 0.068))], flip=s > 0); g.use(METAL, o.get('rim', 0xa4aaaf)) # brake disc
                g.grid([[at(t, r, d) for t in T] for r, d in ((R * 0.62, 0.070), (R * 0.665, 0.012), (R * 0.70, 0.003), (R * 0.725, 0.008))], flip=s > 0)
                if n:
                    twin = o.get('twin'); w = (0.085 if twin else 0.13) * 5 / n * 1.15
                    for k in range(n):
                        t = 2 * math.pi * k / n + 0.3
                        for d in ((-0.17, 0.17) if twin else (0,)):
                            e = lambda r, u, dd: at(t + d * (0.35 + 0.65 * r / (R * 0.66)) + u * (R * 0.42 / r) ** 0.8, r, dd); P = [[e(R * q, -w * 1.25, z2 + 0.022), e(R * q, -w, z2), e(R * q, w, z2), e(R * q, w * 1.25, z2 + 0.022)] for q, z2 in ((0.15, 0.030), (0.34, 0.020), (0.52, 0.012), (0.67, 0.005))]; g.grid(P, flip=s > 0)
                    g.grid([[at(t, r, d) for t in T[::2]] for r, d in ((0.0, 0.012), (R * 0.10, 0.014), (R * 0.17, 0.028), (R * 0.20, 0.055))], flip=s > 0); g.use(PLAIN, 0x15181a); g.grid([[at(t, r, d) for t in T[::4]] for r, d in ((0.0, 0.009), (R * 0.07, 0.010))], flip=s > 0)
                else: # steel wheel with a cap
                    g.use(METAL, 0x6f757a); g.grid([[at(t, r, d) for t in T] for r, d in ((R * 0.16, 0.055), (R * 0.44, 0.040), (R * 0.52, 0.030), (R * 0.62, 0.050))], flip=s > 0); g.use(PLAIN, 0x24272a); g.grid([[at(t, r, d) for t in T[::2]] for r, d in ((0.0, 0.016), (R * 0.15, 0.022), (R * 0.2, 0.055))], flip=s > 0)
            else: g.grid([[at(t, r, d) for t in T] for r, d in ((R * 0.10, 0.02), (R * 0.44, 0.02))], flip=s > 0); g.grid([[at(t, r, d) for t in T] for r, d in ((R * 0.60, 0.01), (R * 0.70, 0.0))], flip=s > 0)
    g.wheel = 0; g.middle = None

    # ---------------------------------------------------------------- faces
    nose, tail = deck(z1), deck(z0); we, wt = section(z1)[0][0], section(z0)[0][0]; rug = o.get('rugged'); T_ = o['trim']; S1, S0 = section(z1), section(z0); ytop, ybot, rtop, rbot = S1[-2][1] - 0.012, low(z1), S0[-2][1] - 0.012, low(z0); f = o['face']; fine = lod == 0
    span = ytop - ybot; Y = lambda q: ybot + span * q; n9 = 9 if fine else 5; far = 0.0 if fine else 0.008
    def disc(end, x, y, r, out, k=10): g.grid([[on(end, x + math.cos(2 * math.pi * i / k) * r * q, y + math.sin(2 * math.pi * i / k) * r * q, out) for i in range(k + 1)] for q in (1.0, 0.0)]) # (rim first: which way it faces is read from the first row)
    if lod < 2:
        # ---- grille and what is under it
        gw, g0, g1, slats = f['grille']; gw *= we; gin = f.get('waist', 0.0); lowg = lambda x: Y(g0) + gin * span * (abs(x) / gw) ** 2; topg = lambda x: Y(g1) - 0.35 * gin * span * (abs(x) / gw) ** 3
        if fine: g.use(METAL, f.get('frame', 0x9ba1a5)); plate(1, (-gw - 0.014, gw + 0.014), lambda x: lowg(x) - 0.012, lambda x: topg(x) + 0.012, 0.007, n9, 3)
        g.use(BLACK, 0x08090a); plate(1, (-gw, gw), lowg, topg, 0.012 + far, n9, 3)
        if fine:
            for k in range(slats): q = (k + 1) / (slats + 1); g.use(METAL if f.get('bright') else BLACK, 0x8d9397 if f.get('bright') else 0x2a2d30); plate(1, (-gw * 0.985, gw * 0.985), lambda x: lerp(lowg(x), topg(x), q) - 0.0045, lambda x: lerp(lowg(x), topg(x), q) + 0.0045, 0.019, n9)
            g.use(METAL, 0xb9bec1); disc(1, 0, Y((g0 + g1) / 2 + f.get('badge', 0.0)), 0.036, 0.024) # a plain round badge
        g.use(BLACK, 0x0a0b0c); plate(1, (-we * 0.70, we * 0.70), lambda x: Y(0.09), lambda x: Y(0.25) - 0.10 * span * (abs(x) / we) ** 2, 0.010 + far, n9)
        g.use(PLAIN, T_); plate(1, (-we * 0.97, we * 0.97), Y(0.0) + 0.002, Y(0.085), 0.012 + far, n9)
        if rug: g.use(METAL, 0x9aa0a4); plate(1, (-we * 0.42, we * 0.42), Y(0.01), Y(0.10), 0.022 + far, 5); plate(-1, (-wt * 0.42, wt * 0.42), rbot + 0.02, rbot + 0.085, 0.022 + far, 5)
        for s in (1, -1): # corner intakes with a fog lamp
            a, c = sorted((s * we * 0.74, s * we * 0.96)); g.use(BLACK, 0x0a0b0c); plate(1, (a, c), Y(0.12), lambda x: Y(0.24) + 0.12 * span * (abs(x) / we - 0.74) / 0.22, 0.012 + far, 3)
            if fine: g.use(HEAD, 0xb9bdbd); disc(1, s * we * 0.85, Y(0.19), 0.022, 0.018, 8)
    # ---- headlamps: a dark case that runs round the corner, a light line, projectors
    l0, l1, inner, back_ = f['lamp']; lo, hi = Y(l0), Y(l1); rise = f.get('rise', 0.35) * (hi - lo)
    for s in (1, -1):
        x0, x1 = s * we * inner, s * we * 0.992; u = lambda x: (abs(x) / we - inner) / (0.992 - inner); ylo, yhi = (lambda x: lerp(lo + (hi - lo) * f.get('nip', 0.30), lo, min(1, u(x) * 2)) + rise * 0.3 * u(x)), (lambda x: hi + rise * 0.5 * (u(x) - 0.6)); yhi_ = lambda x: min(ytop - 0.002, yhi(x)); a, c = sorted((x0, x1))
        g.use(BLACK if lod < 2 else HEAD, 0x0b0d0f if lod < 2 else 0xd9dcdc); plate(1, (a, c), ylo, yhi_, 0.010 + far, n9 if fine else 3); e0, e1 = ylo(x1), yhi_(x1); w2 = lambda z: (z1 - 0.004 - z) / back_
        if lod < 2: strip(z1 - back_, z1 - 0.004, lambda z: lerp(e0, lerp(e0, e1, 0.72), w2(z)) + 0.03 * w2(z), lambda z: e1 + 0.045 * w2(z), 0.012 + far, 8 if fine else 3, 2, (s,))
        if lod == 2: continue
        g.use(HEAD, 0xf4f6f4); t = 0.0075 if fine else 0.013
        if f.get('line', 'low') == 'low': plate(1, (a, c), lambda x: ylo(x) + 0.006, lambda x: ylo(x) + 0.006 + 2 * t, 0.016 + far, n9 if fine else 3); fine and strip(z1 - back_ * 0.75, z1 - 0.004, lambda z: lerp(e0, lerp(e0, e1, 0.72), w2(z)) + 0.03 * w2(z) + 0.006, lambda z: lerp(e0, lerp(e0, e1, 0.72), w2(z)) + 0.03 * w2(z) + 0.019, 0.017, 6, 2, (s,))
        else: plate(1, (a, c), lambda x: yhi_(x) - 0.006 - 2 * t, lambda x: yhi_(x) - 0.006, 0.016 + far, n9 if fine else 3)
        if fine:
            for q in f.get('eyes', (0.38, 0.70)):
                x = lerp(x0, x1, q); y = (ylo(x) + yhi_(x)) / 2; r = min(0.036, (yhi_(x) - ylo(x)) * 0.30); g.use(METAL, 0x6e7478); disc(1, x, y, r * 1.25, 0.0145); g.use(HEAD, 0xdfe6ea); disc(1, x, y, r * 0.82, 0.0175)
            g.use(LEFT if s > 0 else RIGHT, 0xb8772a); strip(z1 - back_ * 0.62, z1 - back_ * 0.10, lambda z: e1 + 0.045 * w2(z) - 0.022, lambda z: e1 + 0.045 * w2(z) - 0.010, 0.017, 6, 2, (s,))
        else: y = (lo + hi) / 2; plate(1, sorted((lerp(x0, x1, 0.25), lerp(x0, x1, 0.85))), y - 0.018, y + 0.024, 0.024, 2); g.use(LEFT if s > 0 else RIGHT, 0xb8772a); plate(1, sorted((lerp(x0, x1, 0.86), lerp(x0, x1, 0.98))), y - 0.02, y + 0.03, 0.024, 2)
    # ---- the tail
    r = o['tail']; rs = rtop - rbot; RY = lambda q: rbot + rs * q; t0, t1, tin, tb = r['lamp']; lo, hi = RY(t0), RY(t1)
    if lod < 2:
        g.use(PLAIN, T_); plate(-1, (-wt * 0.93, wt * 0.93), rbot + 0.005, RY(0.17 if not rug else 0.24), 0.012 + far, n9)
        if fine:
            g.use(BLACK, 0x0b0c0d); plate(-1, (-0.31, 0.31), RY(r['plate']) - 0.085, RY(r['plate']) + 0.085, 0.006, 5); g.use(TAIL, 0x6d0b0b); [plate(-1, sorted((s * wt * 0.66, s * wt * 0.86)), RY(0.21 if not rug else 0.28), RY(0.21 if not rug else 0.28) + 0.018, 0.014, 3) for s in (1, -1)]
            if r.get('pipes', 1): g.use(METAL, 0x8a9094); [plate(-1, sorted((s * wt * 0.52, s * wt * 0.70)), RY(0.045), RY(0.115), 0.022, 3) for s in (1, -1)]; g.use(BLACK, 0x050505); [plate(-1, sorted((s * wt * 0.535, s * wt * 0.685)), RY(0.058), RY(0.102), 0.026, 3) for s in (1, -1)]
            g.use(METAL, 0xb9bec1); disc(-1, 0, RY(r['plate']) + 0.16, 0.034, 0.012)
        if r.get('bar'): g.use(BLACK, 0x1a0506); plate(-1, (-wt * tin, wt * tin), hi - 0.052, hi - 0.004, 0.009 + far, n9); g.use(TAIL, 0x8d0f0f); plate(-1, (-wt * tin, wt * tin), hi - 0.036, hi - 0.018, 0.015 + far, n9)
    for s in (1, -1):
        a, c = sorted((s * wt * tin, s * wt * 0.990)); g.use(BLACK if fine else TAIL, 0x260708 if fine else 0x7d0d0d); plate(-1, (a, c), lo, hi, 0.010 + far, 5 if fine else 2); w3 = lambda z: (z - z0 - 0.004) / tb
        if lod < 2: strip(z0 + 0.004, z0 + tb, lambda z: lo + (hi - lo) * r.get('taper', 0.35) * w3(z), lambda z: hi + 0.012 * w3(z), 0.012 + far, 7 if fine else 3, 4 if fine and (hi - lo) > 0.2 else 2, (s,))
        if not fine:
            if lod == 1: g.use(LEFT if s > 0 else RIGHT, 0xb0701f); plate(-1, sorted((s * wt * lerp(tin, 0.99, 0.35), s * wt * lerp(tin, 0.99, 0.75))), lerp(lo, hi, 0.12), lerp(lo, hi, 0.34), 0.026, 2)
            continue
        g.use(TAIL, 0xa01212) # lit parts: a frame of light inside the smoked case
        for y0_, y1_ in ((hi - 0.030, hi - 0.012), (lo + 0.012, lo + 0.028)): plate(-1, (a + 0.008, c - 0.004), y0_, y1_, 0.016, 5)
        plate(-1, sorted((s * wt * tin + s * 0.008, s * wt * tin + s * 0.024)), lo + 0.012, hi - 0.012, 0.016, 2); strip(z0 + 0.006, z0 + tb * 0.85, lambda z: hi - 0.030 + 0.012 * w3(z), lambda z: hi - 0.012 + 0.012 * w3(z), 0.018, 6, 2, (s,))
        g.use(LEFT if s > 0 else RIGHT, 0xa8691f); plate(-1, sorted((s * wt * lerp(tin, 0.99, 0.30), s * wt * lerp(tin, 0.99, 0.92))), lerp(lo, hi, 0.44), lerp(lo, hi, 0.60), 0.016, 3); g.use(PLAIN, 0xb9b7b2); plate(-1, sorted((s * wt * lerp(tin, 0.99, 0.30), s * wt * lerp(tin, 0.99, 0.60))), lerp(lo, hi, 0.24), lerp(lo, hi, 0.36), 0.016, 2)
    if lod < 2: g.use(PLAIN, 0xd9dad5); py = Y(f.get('plate', 0.31)); plate(1, (-0.255, 0.255), py - 0.052, py + 0.052, 0.022 + far, 3); py = RY(r['plate']); plate(-1, (-0.255, 0.255), py - 0.055, py + 0.055, 0.014 + far, 3)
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
    g.use(METAL if o.get('chrome') else PLAIN, 0xaab0b3 if o.get('chrome') else 0x0b0c0e); [strip(gs - 0.2 if not panel else gs - 0.25, cut + 0.03, lambda z: deck(z) - 0.028, lambda z: deck(z) - 0.012, 0.004, 12)] # seal under the windows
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
    else:
        g.use(PLAIN, line); P = []; plate(-1, (-0.006, 0.006), low(z0) + 0.16, tail, 0.005, 2, 6); S = [(-0.006, z0 - 0.004), (0.006, z0 - 0.004)]
        for s in (1, -1): # side door runner and a tail window in either door
            strip(cut - 1.75, cut - 0.05, 0.925, 0.950, 0.008, 6, 2, (s,)); y0, y1 = (1.32, 1.86) if not o.get('bus') else (0, 0); q = lambda y: ring_z(gt, gr, belt, top, y) - 0.012; g.use(GLASS, seats); y1 and g.grid([[(s * 0.10, y0, q(y0)), (s * 0.68, y0, q(y0))], [(s * 0.10, y1, q(y1)), (s * 0.64, y1, q(y1))]], flip=s < 0); g.use(PLAIN, line)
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
    os.makedirs(folder, exist_ok=True); sc = bpy.context.scene; sc.render.engine = 'BLENDER_EEVEE'; sc.render.resolution_x, sc.render.resolution_y = 1920, 760; sc.view_settings.view_transform = 'AgX'; sc.render.image_settings.file_format = 'JPEG'
    m = bpy.data.materials.new('car'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; c, u, x, i = N.new('ShaderNodeVertexColor'), N.new('ShaderNodeUVMap'), N.new('ShaderNodeSeparateXYZ'), N.new('ShaderNodeObjectInfo'); L.new(u.outputs[0], x.inputs[0])
    def is_(p): q = N.new('ShaderNodeMath'); q.operation = 'COMPARE'; q.inputs[1].default_value = (p + .5) / 16; q.inputs[2].default_value = .02; L.new(x.outputs[0], q.inputs[0]); return q.outputs[0]
    def mix_(f, a, d, data='RGBA'): q = N.new('ShaderNodeMix'); q.data_type = data; o = 6 if data == 'RGBA' else 2; L.new(f, q.inputs[0]); [L.new(v, q.inputs[o + k]) if hasattr(v, 'links') or hasattr(v, 'is_output') else setattr(q.inputs[o + k], 'default_value', v) for k, v in enumerate((a, d))]; return q.outputs[2 if data == 'RGBA' else 0]
    L.new(mix_(is_(GLASS), mix_(is_(PAINT), c.outputs[0], i.outputs['Color']), (.012, .016, .02, 1)), b.inputs['Base Color']); r = mix_(is_(GLASS), mix_(is_(PAINT), .5, .24, 'FLOAT'), .05, 'FLOAT'); L.new(r, b.inputs['Roughness']); L.new(is_(METAL), b.inputs['Metallic'])
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; hd = os.path.join(ROOT, 'assets-src', 'hdri', 'kloofendal_48d_partly_cloudy_puresky_1k.hdr'); bg = w.node_tree.nodes['Background']
    if os.path.exists(hd): e = w.node_tree.nodes.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(hd); w.node_tree.links.new(e.outputs[0], bg.inputs[0])
    s = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); s.data.energy = 3; s.rotation_euler = (.7, .3, .6); sc.collection.objects.link(s); bpy.ops.mesh.primitive_plane_add(size=300); f = bpy.data.materials.new('f'); f.use_nodes = True; f.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.10, .10, .105, 1); bpy.context.object.data.materials.append(f)
    tint = [(.55, .56, .57, 1), (.02, .05, .13, 1), (.45, .03, .02, 1), (.62, .58, .45, 1), (.05, .07, .07, 1), (.10, .20, .17, 1), (.78, .78, .76, 1), (.03, .10, .24, 1)]; cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam
    for o in objects.values(): o.data.materials.append(m); o.hide_render = True
    ids = list(CARS)
    def shoot(file, names, lod, eye, at, lens, clay=None):
        for k, n in enumerate(names): o = objects[f'{n}_{lod}']; o.hide_render = False; o.location = ((k - (len(names) - 1) / 2) * 2.75, 0, 0); o.color = tint[ids.index(n)]
        bpy.context.view_layer.material_override = clay; cam.location = eye; cam.data.lens = lens; cam.rotation_euler = (Vector(at) - Vector(eye)).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = os.path.join(folder, file); bpy.ops.render.render(write_still=True); bpy.context.view_layer.material_override = None
        for n in names: objects[f'{n}_{lod}'].hide_render = True
    A, B = ids[:4], ids[4:]; cl = bpy.data.materials.new('clay'); cl.use_nodes = True; cl.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (.42, .41, .39, 1)
    for n, S in (('a', A), ('b', B)): shoot(f'front_{n}.jpg', S, 0, (6.4, -11.5, 2.6), (.1, 0, .72), 40); shoot(f'back_{n}.jpg', S, 0, (-6.4, 11.5, 2.8), (-.1, 0, .72), 40)
    shoot('clay.jpg', A, 0, (6.4, -11.5, 2.6), (.1, 0, .72), 40, cl); shoot('lod1.jpg', A, 1, (6.4, -11.5, 2.6), (.1, 0, .72), 40); shoot('lod2.jpg', A, 2, (6.4, -11.5, 2.6), (.1, 0, .72), 40)

bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); objects = {}
for id, o in CARS.items():
    n = []
    for lod in range(3): s = build(o, lod); objects[f'{id}_{lod}'] = to_object(f'{id}_{lod}', s); lo, hi = np.min(s.p, 0), np.max(s.p, 0); n.append(s.tris()); lod or print('SIZE', id, np.round(hi - lo, 2), 'z', round(lo[2], 2), round(hi[2], 2))
    print('CAR', id, n)
out = os.path.join(ROOT, 'assets', 'life', 'cars_v2.glb'); os.makedirs(os.path.dirname(out), exist_ok=True); SRC = os.path.join(ROOT, 'assets-src', 'traffic'); os.makedirs(SRC, exist_ok=True); bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True, export_yup=True, export_draco_mesh_compression_enable=True, export_draco_position_quantization=13, export_draco_normal_quantization=10, export_draco_texcoord_quantization=12, export_draco_color_quantization=8, export_animations=False)
print('WROTE', os.path.getsize(out)); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SRC, 'traffic.blend'), compress=True)
if PREVIEW: preview(PREVIEW, objects)
