# The people of the city: twelve original characters on one skeleton of 19 bones, three levels
# of detail each, and ten clips.
#
#   blender -b --factory-startup -P tools/blender/people/pp_build.py -- [--preview <folder>] [--only name,name]
#
# Writes assets/life/people_v2.glb and assets-src/people/people.blend. The skeleton and the walk,
# run and idle come from tools/life/people.py, but the foot that pushes off rolls over its ball
# (it sank into the ground there). Shoes stand still at the paces the game knows (PACE and LENGTH
# in src/core/roam/life/walkers.js). pp_check.py checks the result.
#
# Bodies and clothes are modelled as solids that flow into each other (signed distances), turned
# into a skin, thinned out, and get their normals and their soft shade from the solids again.
# What a vertex is made of: u = (part + 0.5) / 8: 0 skin, 1 hair, 2 upper clothes, 3 lower clothes:
# coloured per person by the game; 4 has the colour painted here; 5 the telephone, shown only in
# the clips that need it. No more than two bones move a vertex.
#
# Game space: x left, y up, z ahead, metres.
import bpy, math, os, sys
import numpy as np
from mathutils import Vector, Matrix, Quaternion

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
opt = lambda n: argv[argv.index(n) + 1] if n in argv else None
PREVIEW = os.path.abspath(opt('--preview')) if opt('--preview') else None; ONLY = opt('--only').split(',') if opt('--only') else None
SKIN, HAIR, TOP, LOW, OWN, PHONE = range(6)
B = lambda x, y, z: Vector((x, -z, y))
lin = lambda h: [((v / 255 + 0.055) / 1.055) ** 2.4 if v > 10 else v / 255 / 12.92 for v in ((h >> 16) & 255, (h >> 8) & 255, h & 255)]
lerp = lambda a, b, t: a + (b - a) * t
def smooth(a, b, x): t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def S(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

# ------------------------------------------------------------------ skeleton
BONES = {'hips': ((0, .95, 0), None), 'spine': ((0, 1.07, -.005), 'hips'), 'chest': ((0, 1.24, -.01), 'spine'), 'neck': ((0, 1.47, -.02), 'chest'), 'head': ((0, 1.555, 0), 'neck')}
for s, n in ((1, 'L'), (-1, 'R')):
    BONES[f'arm{n}'] = ((s * .178, 1.405, -.012), 'chest'); BONES[f'fore{n}'] = ((s * .238, 1.135, -.018), f'arm{n}'); BONES[f'hand{n}'] = ((s * .272, .895, .002), f'fore{n}')
    BONES[f'thigh{n}'] = ((s * .092, .92, 0), 'hips'); BONES[f'shin{n}'] = ((s * .098, .505, .012), f'thigh{n}'); BONES[f'foot{n}'] = ((s * .102, .085, -.012), f'shin{n}'); BONES[f'toe{n}'] = ((s * .108, .03, .118), f'foot{n}')
TIPS = {'head': (0, 1.75, 0), 'handL': (.285, .80, .012), 'handR': (-.285, .80, .012), 'toeL': (.11, .03, .185), 'toeR': (-.11, .03, .185)}
ORDER = list(BONES); P0 = {k: np.array(v[0], float) for k, v in BONES.items()}

# ------------------------------------------------------------------ solids. p: array (n, 3); negative inside
V = lambda *a: np.array(a, float)
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ball(p, c, r): q = (p - V(*c)) / V(*r); l = np.linalg.norm(q, axis=1); return (l - 1) * l / np.maximum(np.linalg.norm(q / V(*r), axis=1), 1e-9)
def cone(p, a, b, ra, rb, flat=1.0):  # rounded cone; flat: depth as a share of the width
    a, b = V(*a), V(*b); q = (p - a) * V(1, 1, 1 / flat); d = (b - a) * V(1, 1, 1 / flat); t = np.clip(q @ d / (d @ d), 0, 1); return np.linalg.norm(q - t[:, None] * d, axis=1) - (ra + (rb - ra) * t)
def column(p, prof, sq=2.3, axis=None):  # sections by height: (y, half width, half depth, middle in depth[, middle in width])
    P = np.array([list(r) + [0] * (5 - len(r)) for r in sorted(prof)], float); y = p[:, 1]; rx, rz, cz, cx = (np.interp(y, P[:, 0], P[:, i]) for i in (1, 2, 3, 4)); q = (np.abs((p[:, 0] - cx) / rx) ** sq + np.abs((p[:, 2] - cz) / rz) ** sq) ** (1 / sq); return (q - 1) * np.minimum(rx, rz)
def turned(p, c, ang, axis):  # p seen from a frame turned about c
    M = np.array(Matrix.Rotation(-ang, 3, {'x': 'X', 'y': 'Y', 'z': 'Z'}[axis])); return (p - V(*c)) @ M.T + V(*c)
def hum(p, f, s=0): return np.sin(p[:, 0] * f * 1.1 + 1.7 * np.sin(p[:, 1] * f * .7 + s)) * np.sin(p[:, 1] * f + 1.3 * np.sin(p[:, 2] * f * .8 + s * 2)) * np.cos(p[:, 2] * f * .9 + s)

def grad(f, p, e=.0015): return np.stack([(f(p + d) - f(p - d)) / (2 * e) for d in (V(e, 0, 0), V(0, e, 0), V(0, 0, e))], 1)
def skin_of(f, lo, hi, h, fit=2):
    """a closed skin on f = 0: one point in every cell that the surface crosses"""
    n = [int(math.ceil((b - a) / h)) + 1 for a, b in zip(lo, hi)]; ax = [lo[i] + np.arange(n[i]) * h for i in range(3)]; G = np.stack(np.meshgrid(*ax, indexing='ij'), -1).reshape(-1, 3); F = np.empty(len(G))
    for i in range(0, len(G), 200000): F[i:i + 200000] = f(G[i:i + 200000])
    F = F.reshape(n); I = F < 0; c = lambda a, o: a[tuple(slice(k, a.shape[i] - 1 + k) for i, k in enumerate(o))]; cor = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]; cnt = sum(c(I, o).astype(int) for o in cor); act = (cnt > 0) & (cnt < 8); idx = -np.ones(act.shape, int); idx[act] = np.arange(act.sum()); P = np.zeros((act.sum(), 3)); W = np.zeros(act.sum()); base = np.argwhere(act)
    for o in cor:
        for d in range(3):
            if o[d]: continue
            o2 = list(o); o2[d] = 1; a, b = c(F, o)[act], c(F, tuple(o2))[act]; m = (a < 0) != (b < 0); t = np.where(m, a / np.where(m, a - b, 1), 0); q = np.tile(np.array(o, float), (len(a), 1)); q[:, d] += t; P[m] += q[m]; W[m] += 1
    P = np.array(lo) + (base + P / W[:, None]) * h; Q = []
    for d in range(3):
        u, v = (d + 1) % 3, (d + 2) % 3; s = [slice(1, -1)] * 3; s[d] = slice(0, n[d] - 1); s2 = list(s); s2[d] = slice(1, n[d]); a, b = I[tuple(s)], I[tuple(s2)]; e = np.argwhere(a != b); off = np.ones(3, int); off[d] = 0; e = e + off; inside = a[a != b]
        def at(du, dv): k = e.copy(); k[:, u] -= du; k[:, v] -= dv; return idx[k[:, 0], k[:, 1], k[:, 2]]
        q = np.stack([at(1, 1), at(0, 1), at(0, 0), at(1, 0)], 1); Q.append(np.where(inside[:, None], q, q[:, ::-1]))
    for _ in range(fit): g = grad(f, P); P = P - (f(P) / np.maximum((g * g).sum(1), .05))[:, None] * g
    return P, np.concatenate(Q)

def thin(P, F, tris, weld=0):
    """as few triangles as asked for. Slivers can stop that: then points close together join first"""
    me = bpy.data.meshes.new('t'); me.from_pydata(P.tolist(), [], F.tolist()); o = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(o); t = o.modifiers.new('t', 'TRIANGULATE'); n = sum(len(f) - 2 for f in F.tolist())
    if weld: w = o.modifiers.new('w', 'WELD'); w.merge_threshold = weld; n = sum(len(p.vertices) - 2 for p in o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.polygons)
    if n > tris: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = tris / n
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); m = e.to_mesh(); q = np.empty(len(m.vertices) * 3); m.vertices.foreach_get('co', q); T = np.array([p.vertices[:] for p in m.polygons]); e.to_mesh_clear(); bpy.data.objects.remove(o); bpy.data.meshes.remove(me); q = q.reshape(-1, 3)
    return thin(P, F, tris, weld + .004) if len(T) > tris * 1.25 + 4 and weld < .02 else (q, T)

# ------------------------------------------------------------------ the twelve
# hip, waist, chest: half widths; bust; k: thickness of limbs; tall is the game's business
def who(**o): return {**dict(hip=.170, waist=.150, chest=.180, bust=.0, belly=.0, k=1.0, face=1.0, jaw=.0, top='shirt', hem=.90, sleeve=1.0, low='trousers', cut=1.0, hair='short', shoes=0x2a2422, sole=0xd9d6cf, bag=None, inner=0xe2dfd6, nose=1.0, beard=0, lips=0xa85a50, glasses=False), **o}
W_ = dict(hip=.178, waist=.126, chest=.156, bust=.024, k=.90, face=.94, lips=0xa8453f)
PEOPLE = {
    'ana': who(nose=.95, **W_, top='shirt', hem=.92, hair='pony', shoes=0xd9d6cf, bag='tote'), 'bram': who(nose=1.12, waist=.158, chest=.190, k=1.05, jaw=.004, top='jacket', hem=.83, hair='short', shoes=0x3a2a20), 'cleo': who(**{**W_, 'waist': .124}, top='shirt', hem=.97, sleeve=.40, low='skirt', hair='bun', shoes=0x1a1a1d, sole=0x1a1a1d, bag='shoulder'),
    'dov': who(nose=1.2, face=1.08, waist=.168, chest=.192, belly=.014, k=1.08, top='hoodie', hem=.86, hair='cap', shoes=0xc8cacc, bag='pack'), 'enid': who(**{**W_, 'hip': .186, 'waist': .158, 'chest': .170, 'k': .98}, top='coat', hem=.56, hair='bob', shoes=0x2b211c, sole=0x2b211c, bag='shoulder', glasses=True), 'farid': who(waist=.154, chest=.184, top='shirt', hem=.88, sleeve=.40, low='shorts', hair='curly', beard=1, shoes=0xb23a2a),
    'gus': who(nose=1.3, face=1.12, hip=.176, waist=.186, chest=.196, belly=.040, k=1.10, jaw=.005, top='shirt', hem=.86, sleeve=.42, hair='bald', beard=1, shoes=0x4a4038, glasses=True), 'hana': who(**{**W_, 'waist': .120, 'hip': .168}, top='jacket', hem=.94, hair='long', shoes=0xe6e4de, bag=None), 'ivo': who(nose=1.05, face=.95, waist=.146, chest=.180, k=.95, top='hoodie', hem=.87, low='shorts', hair='side', shoes=0x20242a, bag='pack'),
    'jun': who(nose=.92, face=1.03, waist=.148, chest=.176, k=.96, top='coat', hem=.62, hair='side', shoes=0x17181a, sole=0x17181a, bag=None, inner=0x2a2d33), 'kira': who(**W_, top='shirt', hem=.92, sleeve=.40, hair='long', cut=.86, shoes=0xc9c3b8, bag='shoulder'), 'leo': who(nose=1.25, face=1.05, waist=.160, chest=.194, k=1.06, jaw=.005, top='shirt', hem=.88, hair='buzz', shoes=0xd0d2d4),
}
OPEN = math.radians(36)  # while they are modelled the arms are held away from the body
def arm_points(s): a, f, h = (P0[f'{n}{"L" if s > 0 else "R"}'] for n in ('arm', 'fore', 'hand')); return a, f, h
def lift(p, s, back=False): return turned(p, P0['armL' if s > 0 else 'armR'], (OPEN if not back else -OPEN) * -s, 'z')

class Person:
    """solids of one character, each with the part it belongs to"""
    def __init__(s, name, o):
        s.o = o; s.name = name; s.under = None; s.far = {};  # simpler solids for the simpler levels, by the piece's place in the list
        k, w = o['k'], o['bust'] > .01; s.sh = .176 if not w else .160
        bu, be = o['bust'], o['belly']; s.prof = [(.78, o['hip'] * .80, .100, -.002), (.86, o['hip'] * .985, .116, -.012), (.92, o['hip'], .119, -.014), (.98, o['hip'] * .95, .110 + be * .4, -.008 + be * .4), (1.04, lerp(o['hip'], o['waist'], .75), .100 + be * .8, be * .8), (1.10, o['waist'], .095 + be, .004 + be), (1.17, lerp(o['waist'], o['chest'], .40), .102 + be * .7, .004 + be * .7), (1.24, lerp(o['waist'], o['chest'], .80), .111, .004), (1.31, o['chest'], .114, .001), (1.37, o['chest'] * .985, .106, -.004), (1.42, o['chest'] * .80, .086, -.012), (1.455, o['chest'] * .50, .066, -.018), (1.50, .060, .056, -.018)]
        s.legs = [(.90, .086, .100, -.012), (.84, .090, .100, -.010), (.74, .083, .090, -.002), (.64, .072, .079, .004), (.56, .063, .070, .008), (.505, .058, .066, .012), (.45, .056, .063, .004), (.36, .057, .066, -.012), (.25, .047, .053, -.014), (.15, .038, .043, -.012), (.085, .036, .043, -.010), (.05, .036, .046, -.006)]
        s.ra = [(0, .050, .058), (.35, .046, .051), (.75, .040, .044), (1.0, .037, .041), (1.25, .039, .040), (1.6, .032, .033), (2.0, .024, .029)]
    # ---- bodies under the clothes
    def trunk(s, p, g=0):
        o = s.o; d = column(p, [(y, x + g, z + g, c) for y, x, z, c in s.prof], 2.35); q = p * V(1, 1, 1); q[:, 0] = np.abs(q[:, 0]); d = smin(d, cone(q, (.030, 1.462, -.022), (s.sh - .035, 1.404, -.012), .042 + g, .046 + g, 1.1), .035); return smin(d, np.minimum(ball(p, (.072, 1.285, .092), (.062 + g, .058 + g, .042 + o['bust'] + g)), ball(p, (-.072, 1.285, .092), (.062 + g, .058 + g, .042 + o['bust'] + g))), .05) if o['bust'] > .01 else smin(d, np.minimum(ball(p, (.075, 1.335, .070), (.072 + g, .050 + g, .040 + g)), ball(p, (-.075, 1.335, .070), (.072 + g, .050 + g, .040 + g))), .06)
    def arm(s, p, sd, g=0, to=2.0, cuff=0):  # in the open pose
        a, f, h = (lift(x[None], sd)[0] for x in arm_points(sd)); a = a + V(-sd * (.178 - s.sh), 0, 0); k = s.o['k']; d = None; R = lambda t: [np.interp(t, [r[0] for r in s.ra], [r[i] for r in s.ra]) * k + g + (cuff if t > 1.7 else 0) for i in (1, 2)]
        T = [t for t in (0, .35, .75, 1.0, 1.25, 1.6, 2.0) if t < to] + [to]; at = lambda t: a + (f - a) * t if t <= 1 else f + (h - f) * (t - 1)
        for t0, t1 in zip(T, T[1:]): (x0, z0), (x1, z1) = R(t0), R(t1); c = cone(p, at(t0), at(t1), x0, x1, (z0 / x0 + z1 / x1) / 2); d = c if d is None else smin(d, c, .012)
        return smin(d, ball(p, a + V(-sd * .006, -.014, 0), (.054 * k + g, .050 * k + g, .060 * k + g)), .03)
    def leg(s, p, sd, g=0, sag=0): k = s.o['k']; rows = [(y, x * k + g + sag * smooth(.40, .08, y), z * k + g + sag * smooth(.40, .08, y), c, sd * (.080 if y > .88 else lerp(.104, .090, smooth(.085, .9, y)))) for y, x, z, c in s.legs]; return column(p, rows, 2.1)
    def folds(s, p, big=1.0):  # creases where cloth bends: elbows, waist, knees; in the open pose
        y = p[:, 1]; x = np.abs(p[:, 0]); e = lift(P0['foreL'][None], 1)[0]; el = np.exp(-((x - e[0]) ** 2 + (y - e[1]) ** 2) / .009); wa = np.exp(-((y - 1.05) / .10) ** 2); kn = np.exp(-((y - .50) / .10) ** 2); an = np.exp(-((y - .12) / .07) ** 2); u = y * .8 + x * .6
        return big * (.0042 * el * np.sin((x * .8 - y * .6) * 150 + 2 * np.sin(p[:, 2] * 40)) + .0020 * wa * np.sin(y * 120 + 5 * np.sin(p[:, 0] * 14 + 1) + p[:, 2] * 18) + .0034 * kn * np.sin(y * 135 + 4 * np.sin(p[:, 0] * 30)) + .0034 * an * np.sin(y * 170 + 3 * np.sin(p[:, 0] * 40)) + .0022 * hum(p, 26, 1))
    # ---- what is worn. Each: (part, colour or function, solid, box, size of cell, triangles for three levels, weights)
    def pieces(s):
        o = s.o; out = []; t = o['top']; g = {'shirt': .009, 'jacket': .021, 'hoodie': .020, 'coat': .023}[t]; hem = o['hem']; long = o['sleeve'] >= 1; neck = 1.50
        def top(p):
            tr = s.trunk(p, g) - .008 * S(1.02, .90, p[:, 1]) if hem < .96 else s.trunk(p, g)
            if hem < .90: tr = smin(tr, smax(np.minimum(s.leg(p, 1, g + .004), s.leg(p, -1, g + .004)), p[:, 1] - .95, .03), .05)
            if hem < .80: tr = smin(tr, smax(column(p, [(y, lerp(o['hip'] + g, o['hip'] * 1.28 + g, S(.95, .5, V(y))[0]), lerp(.119 + g, .165, S(.95, .5, V(y))[0]), -.010) for y in np.linspace(.45, .98, 8)], 2.2), p[:, 1] - .99, .05), .03)
            return tr
        s.cloth = top
        body = top
        def top(p):
            d = body(p)
            for q in (1, -1): d = smin(d, s.arm(p, q, g * .62 + .003, 1.90 if long else o['sleeve'] * 2, .004 if long else .006), .036)
            d = d + s.folds(p, 1.25 if t != 'shirt' else 1); d = smax(d, hem - p[:, 1] + .003 * np.sin(p[:, 0] * 22), .006)
            # neck opening
            d = smax(d, p[:, 1] - (1.488 - .30 * p[:, 2]), .006)
            d = smax(d, -cone(p, (0, 1.60, .010), (0, 1.468 if t != 'shirt' or o['bust'] < .01 else 1.450, .012), .075, .058), .008)
            if t in ('jacket', 'coat'): w = .010 + .058 * S(1.10, 1.44, p[:, 1]); d = d - .0065 * S(.034, .026, np.abs(p[:, 0]) - w) * S(1.13, 1.17, p[:, 1]) * (p[:, 2] > 0); d = smax(d, -np.maximum(np.maximum(np.abs(p[:, 0]) - w, 1.12 - p[:, 1]), .02 - p[:, 2]), .008)  # stands open over what is worn below
            return d
        out.append((TOP, 0xffffff, top, ((-.62, hem - .03, -.24), (.62, 1.53, .26)), .0095, (1500, 400, 150), 'top'))
        if t in ('jacket', 'coat'):
            s.under = lambda p: smax(smax(s.trunk(p, .008) + s.folds(p, .5), -cone(p, (0, 1.60, .012), (0, 1.462, .014), .070, .052), .006), 1.02 - p[:, 1], .01); out.append((OWN, o['inner'], s.under, ((-.16, 1.0, .0), (.16, 1.52, .22)), .0095, (220, 60, 0), 'top'))
        if t == 'hoodie': out.append((TOP, 0xeaeaea, lambda p: smin(np.sqrt((np.sqrt((p[:, 0] / 1.12) ** 2 + (p[:, 2] + .030) ** 2) - .082) ** 2 + ((p[:, 1] - 1.468 + .25 * (p[:, 2] + .03)) * .85) ** 2) - .026, ball(p, (0, 1.415, -.125), (.095, .085, .034)), .03) + .002 * hum(p, 40), ((-.16, 1.31, -.19), (.16, 1.54, .11)), .009, (320, 80, 16), 'top'))
        elif t == 'shirt' and o['bust'] < .01: out.append((TOP, 0xf4f4f4, lambda p: np.sqrt((np.sqrt((p[:, 0] / 1.02) ** 2 + (p[:, 2] + .012) ** 2) - .062 * o['k']) ** 2 + ((p[:, 1] - 1.468 + .30 * (p[:, 2] + .012)) * .6) ** 2) - .0085, ((-.10, 1.42, -.10), (.10, 1.51, .08)), .0055, (160, 40, 0), 'top'))
        # legs
        if o['low'] == 'skirt':
            sk = lambda p: smax(smax(column(p, [(y, lerp(o['hip'] + .010, o['hip'] * 1.30, S(.95, .45, V(y))[0]), lerp(.128, .175, S(.95, .45, V(y))[0]), -.010) for y in np.linspace(.42, .92, 8)] + [(.98, o['hip'] * .95 + .008, .117, -.008), (1.04, o['hip'] * .86, .106, -.002)], 2.1) + .0045 * np.sin(np.arctan2(p[:, 0], p[:, 2]) * 17) * S(.95, .55, p[:, 1]), .52 - p[:, 1], .006), p[:, 1] - 1.03, .01); out.append((LOW, 0xffffff, sk, ((-.26, .49, -.22), (.26, 1.05, .20)), .0105, (620, 170, 44), 'skirt'))
        else:
            cut = {'trousers': .055, 'shorts': .50}[o['low']]; gl = .013 if o['low'] == 'trousers' else .022
            def low(p): d = np.minimum(s.leg(p, 1, gl, .012), s.leg(p, -1, gl, .012)); d = smin(d, smax(s.trunk(p, .006), .80 - p[:, 1], .05), .028); d = d + s.folds(p, 1.0) * S(1.0, .85, p[:, 1]) + .014 * S(hem, hem + .02, p[:, 1]); return smax(smax(d, cut - p[:, 1], .006), p[:, 1] - min(1.03, hem + .06), .01)
            out.append((LOW, 0xffffff, low, ((-.23, cut - .02, -.17), (.23, 1.05, .16)), .0095, (1150, 300, 110), 'leg'))
        if o['low'] != 'trousers' : bare = .62 if o['low'] == 'shorts' else .64; out.append((SKIN, 0xffffff, lambda p: smax(np.minimum(s.leg(p, 1), s.leg(p, -1)), p[:, 1] - bare, .01), ((-.17, .02, -.11), (.17, .66, .10)), .0085, (520, 150, 44), 'leg'))
        # shoes
        def shoe(p):
            d = None
            for q in (1, -1): c = P0['footL'] * V(q, 1, 1); u = p - V(c[0], 0, 0); u = u * V(1, 1, 1); w = u[:, 0] - q * .05 * np.maximum(0, u[:, 2]); b = np.stack([w, u[:, 1], u[:, 2]], 1); e = smin(smin(cone(b, (0, .036, -.052), (0, .032, .135), .036, .036), ball(b, (0, .046, .050), (.043, .046, .098)), .02), cone(b, (0, .055, -.030), (0, .105, -.026), .040, .042), .03); so = np.maximum(column(b[:, [0, 2, 1]], [(-.098, .024, .5, 0), (-.07, .037, .5, 0), (0, .037, .5, 0), (.07, .046, .5, 0), (.13, .043, .5, 0), (.172, .024, .5, 0)], 2.4), np.maximum(np.abs(b[:, 1] - .013) - .011, np.maximum(-.096 - b[:, 2], b[:, 2] - .176))); e = smin(e, so, .004); e = smax(e, .002 - b[:, 1], .003); e = smax(e, b[:, 1] - .112, .006); d = e if d is None else np.minimum(d, e)
            return d
        out.append((OWN, lambda P: np.where((P[:, 1] < .026)[:, None], lin(o['sole']), lin(o['shoes'])), shoe, ((-.18, -.01, -.13), (.18, .13, .21)), .0072, (520, 150, 40), 'foot'))
        # hands, and arms that are bare
        fing = [(-.026, .0083, .066), (-.009, .0088, .076), (.009, .0086, .072), (.025, .0074, .056)]
        def hands(p):
            d = None
            for q in (1, -1):
                a, f, h = (lift(x[None], q)[0] for x in arm_points(q)); X = (h - f) / np.linalg.norm(h - f); Z = V(0, 0, 1); Y = np.cross(Z, X) * q; Y /= np.linalg.norm(Y); Z = np.cross(X, Y) * q; L = np.stack([(p - h) @ X, (p - h) @ Y, (p - h) @ Z], 1)  # along the hand, out of its back, towards the thumb (ahead)
                e = smin(cone(L, (-.03, 0, 0), (.02, 0, .002), .0255, .027, 1.15), ball(L, (.052, 0, .002), (.050, .0145, .043)), .02)
                for z, r, l in fing: z = z if q > 0 else z; e = smin(e, smin(cone(L, (.085, 0, -z), (.085 + l * .55, -.010, -z * .92), r, r * .95), cone(L, (.085 + l * .55, -.010, -z * .92), (.085 + l * .98, -.026, -z * .86), r * .95, r * .78), .004), .006)
                e = smin(e, smin(cone(L, (.022, -.004, .026), (.062, -.012, .054), .0125, .0100), cone(L, (.062, -.012, .054), (.092, -.018, .060), .0100, .0080), .005), .010)
                if not long: e = smin(e, s.arm(p, q), .01); T0 = o['sleeve'] * 2 - .20; e = smax(e, (a + (f - a) * T0 - p) @ ((f - a) / np.linalg.norm(f - a)), .004)
                d = e if d is None else np.minimum(d, e)
            return d
        h = lift(P0['handL'][None], 1)[0]; b = (h[0] + .20, h[1] - .20); out.append((SKIN, 0xffffff, hands, ((-b[0], b[1], -.08), (b[0], 1.42 if not long else h[1] + .09, .10)), .0062, (1250 if long else 1500, 260 if long else 330, 52), 'hand'))
        # head
        fc, jw = o['face'], o['jaw']
        def head(p):
            q = p.copy(); q[:, 0] = np.abs(q[:, 0]); d = smin(ball(q, (0, 1.672, -.008), (.0745, .0985, .0945)), ball(q, (0, 1.606, .022), (.0545 * fc + jw, .062, .0640)), .035); d = smin(d, ball(q, (.034 * fc + jw, 1.585, .012), (.022, .024, .030)), .025)
            d = smin(d, ball(q, (0, 1.553, .066 + jw), (.019 + jw, .013, .015)), .022); d = smin(d, ball(q, (.043 * fc, 1.630, .055), (.021, .017, .024)), .022)  # chin, cheeks
            d = smin(d, cone(q, (.010, 1.674, .086), (.046, 1.672, .066), .009 if o['bust'] < .01 else .006, .008), .016); d = smax(d, -ball(q, (.0315, 1.6515, .1000), (.0185, .0125, .0185)), .012)
            ns = o['nose']; n = smin(cone(q, (0, 1.668, .0835), (0, 1.6215, .1000 + .0070 * ns), .0066 * ns, (.0088 if o['bust'] < .01 else .0076) * ns), ball(q, (.0105 * ns, 1.6165, .0960), (.0072, .0066, .0095)), .007); d = smin(d, n, .009)
            d = smin(d, ball(q, (0, 1.5915, .0835), (.0235, .0052, .0105)), .006); d = smin(d, ball(q, (0, 1.5815, .0820), (.0200, .0062, .0108)), .006); d = d + .0022 * np.exp(-((q[:, 1] - 1.5868) / .0014) ** 2) * (q[:, 0] < .023) * (q[:, 2] > .06)
            e = turned(q, (.0765, 1.645, -.008), .25, 'y'); ear = smax(ball(e, (.0785, 1.646, -.006), (.0075, .030, .0175)), -ball(e, (.0860, 1.647, -.003), (.0065, .019, .010)), .004); d = smin(d, ear, .006)
            return smin(d, smin(cone(p, (0, 1.40, -.026), (0, 1.575, -.012), .058 * o['k'] if o['bust'] < .01 else .050, .0545 if o['bust'] < .01 else .045), ball(p, (0, 1.425, -.012), (.115, .040, .055)), .03), .022)
        def face_colour(P):
            c = np.ones((len(P), 3)); x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]; lip = np.exp(-((x / .0215) ** 4)) * S(.0095, .0050, np.abs(y - 1.5868)) * (z > .070); rosy = .16 * np.exp(-((x - .045) / .020) ** 2 - ((y - 1.625) / .020) ** 2) * (z > .03) + .14 * np.exp(-(x / .013) ** 2 - ((y - 1.618) / .012) ** 2) * (z > .09); L = np.array(lin(o['lips'])) / np.array(lin(0xd09a70)); c = c * (1 - rosy[:, None] * V(0, .8, .8)); c = c * (1 - lip[:, None]) + np.clip(L, 0, 1.2) * lip[:, None]; sock = .25 * np.exp(-((x - .031) / .016) ** 2 - ((y - 1.655) / .008) ** 2) * (z > .06); c = c * (1 - sock)[:, None]
            if o['beard'] or o['hair'] == 'buzz': st = (.30 if not o['beard'] else .0) * S(1.612, 1.590, y + .55 * np.maximum(0, x - .03) - .02) * (z > -.01) * S(1.535, 1.55, y); c = c * (1 - st)[:, None]
            return np.minimum(c, 1)
        out.append((SKIN, face_colour, head, ((-.12, 1.395, -.12), (.12, 1.785, .13)), .0048, (1900, 420, 90), 'head'))
        s.head = head; s.hair(out); s.small(out); return out
    def hair(s, out):
        o = s.o; st = o['hair']; H = s.head
        def shell(th, front, side, back, noise=.0016, freq=46, part=1.0):  # over the skull, down to a line round the face
            def f(p):
                q = p.copy(); a = np.arctan2(np.abs(p[:, 0]), p[:, 2]); base = smin(ball(q, (0, 1.674, -.010), (.0765, .1000, .0965)), ball(q, (0, 1.622, -.034), (.060, .078, .062)), .03); up = S(1.62, 1.76, p[:, 1]); d = base; az = np.arctan2(p[:, 0], p[:, 2] + .02); d = d + noise * np.sin(az * freq + 9 * np.sin(p[:, 1] * 24)) + noise * .8 * hum(p, 70, 2)
                line = np.interp(a, [0, .50, .82, 1.02, 1.26, 1.42, 1.75, 2.0, 2.5, 3.15], [front + .010, front + .014, front + .002, front - .030, side - .010, side + .008, side + .010, side - .040, back, back]); return smax(d - th * (.55 + .45 * up * part) * (.25 + .75 * S(.0, .040, p[:, 1] - line)), line - p[:, 1], .006)
            return f
        box = ((-.13, 1.50, -.15), (.13, 1.81, .12)); add = lambda f, b=box, h=.0062, n=(900, 230, 56), c=0xffffff, part=HAIR, w='head': out.append((part, c, f, b, h, n, w))
        if st == 'short': add(shell(.015, 1.722, 1.668, 1.600, .0020, 38))
        elif st == 'side': g = shell(.019, 1.720, 1.666, 1.600, .0022, 30, 1.3); add(lambda p: smin(g(p), smax(ball(p, (-.018, 1.752, .036), (.060, .030, .058)), 1.722 - p[:, 1], .01), .02) + .0018 * np.sin((p[:, 0] * .8 + p[:, 2] * .5) * 190))
        elif st == 'buzz': add(shell(.0045, 1.722, 1.664, 1.585, .0004, 40), n=(500, 130, 40))
        elif st == 'bald': add(shell(.006, 1.90, 1.664, 1.588, .0005, 40), n=(300, 80, 0))
        elif st == 'curly': g = shell(.030, 1.728, 1.668, 1.585, .0, 1); add(lambda p: g(p) + .0062 * np.sin(p[:, 0] * 150 + 2 * np.sin(p[:, 1] * 60)) * np.sin(p[:, 1] * 150) * np.sin(p[:, 2] * 150 + 1), n=(1300, 280, 60))
        elif st in ('pony', 'bun'):
            g = shell(.0125, 1.728, 1.668, 1.590, .0016, 44)
            if st == 'pony': add(lambda p: smin(g(p), smin(cone(p, (0, 1.705, -.105), (0, 1.660, -.150), .018, .028), cone(p, (0, 1.660, -.150), (0, 1.480, -.150), .028, .010, 1.1), .02), .008) + .0016 * np.sin(p[:, 0] * 420) * (p[:, 2] < -.11), ((-.13, 1.45, -.20), (.13, 1.81, .12)), n=(1000, 250, 60), w='tail')
            else: add(lambda p: smin(g(p), ball(p, (0, 1.748, -.088), (.041, .038, .038)) + .0022 * np.sin(np.arctan2(p[:, 0], p[:, 1] - 1.748) * 9 + p[:, 2] * 120), .010), ((-.13, 1.50, -.15), (.13, 1.81, .12)), n=(1000, 250, 60))
        elif st == 'bob':
            g = shell(.021, 1.716, 1.600, 1.560, .0022, 40); add(lambda p: smax(smin(g(p), smax(column(p, [(1.53, .088, .078, -.028), (1.60, .094, .092, -.024), (1.68, .092, .098, -.016), (1.72, .070, .080, -.010)], 2.1), np.maximum(p[:, 2] - .030 - .35 * (p[:, 1] - 1.56), p[:, 1] - 1.712), .016), .02) + .0020 * np.sin(np.arctan2(p[:, 0], p[:, 2]) * 34), 1.555 - p[:, 1], .012), ((-.13, 1.52, -.15), (.13, 1.81, .12)), n=(1000, 250, 60))
        elif st == 'long':
            g = shell(.019, 1.722, 1.610, 1.560, .0022, 40); add(lambda p: smax(smin(g(p), smax(column(p, [(1.36, .070, .020, -.112), (1.44, .090, .032, -.092), (1.52, .092, .056, -.056), (1.60, .092, .080, -.036), (1.68, .092, .096, -.018), (1.72, .070, .080, -.010)], 2.1), np.maximum(p[:, 2] - .022 - .35 * (p[:, 1] - 1.56), p[:, 1] - 1.712), .016), .02) + .0024 * np.sin(p[:, 0] * 210 + 3 * np.sin(p[:, 1] * 22)), 1.375 + .01 * np.sin(p[:, 0] * 90) - p[:, 1], .010), ((-.13, 1.34, -.17), (.13, 1.81, .12)), n=(1200, 280, 64), w='tail')
        elif st == 'cap':
            add(shell(.008, 1.690, 1.664, 1.592, .0014, 40), n=(420, 110, 24)); c = lambda p: smax(ball(p, (0, 1.680, -.008), (.0915, .1130, .1110)), 1.704 + .10 * np.minimum(0, p[:, 2]) - p[:, 1], .006); add(lambda p: smin(c(p), smax(np.abs(p[:, 1] - 1.706 + 1.9 * (p[:, 0]) ** 2 + .16 * np.maximum(0, p[:, 2] - .09)) - .0035, np.maximum(np.sqrt((p[:, 0] / .078) ** 2 + ((p[:, 2] - .085) / .092) ** 2) - 1, .06 - p[:, 2]) * .05, .003), .006), ((-.13, 1.66, -.14), (.13, 1.81, .20)), .0062, (620, 150, 34), 0x27364e, OWN)
            s.far[len(out) - 1] = lambda p: smin(c(p), ball(p, (0, 1.704, .092), (.078, .010, .086)), .008)
        if o['beard']: add(lambda p: smax(smax(H(p) - .0045 + .0014 * hum(p, 130, 1), p[:, 1] - np.interp(np.abs(p[:, 0]), [0, .016, .028, .048, .064, .075], [1.572, 1.576, 1.600, 1.600, 1.618, 1.660]), .004), np.maximum(np.maximum(.002 - p[:, 2], np.abs(p[:, 0]) - .0725), 1.535 - p[:, 1]), .006), ((-.10, 1.525, -.02), (.10, 1.67, .12)), .0052, (520, 0, 0)); add(lambda p: smax(H(p) - .005, np.abs(p[:, 1] - 1.601 + .25 * np.abs(p[:, 0])) - .0052, .003) + 9 * np.maximum(0, np.abs(p[:, 0]) - .027) + (p[:, 2] < .06), ((-.05, 1.58, .06), (.05, 1.62, .13)), .0042, (160, 0, 0))
    def small(s, out):
        o = s.o; H = s.head
        # eyes: a ball with its iris, a lid over it, brows, glasses
        def ey(P): q = P.copy(); q[:, 0] = np.abs(q[:, 0]) - .0315; q[:, 1] -= 1.6508; r = np.hypot(q[:, 0], q[:, 1]); c = np.tile(lin(0xc9c0b4), (len(P), 1)); c[r < .0070] = lin(0x3a281b); c[r < .0034] = lin(0x060505); return c
        out.append((OWN, ey, lambda p: ball(np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1), (.0315, 1.6508, .0758), (.0135, .0125, .0135)), ((-.05, 1.632, .06), (.05, 1.668, .096)), .0028, (420, 64, 0), 'head'))
        out.append((SKIN, 0xd8c2b6, lambda p: smax(ball(np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1), (.0315, 1.6508, .0758), (.0150, .0139, .0145)), (1.6546 - .10 * (np.abs(p[:, 0]) - .0315) - p[:, 1]) * .9 * (p[:, 1] > 1.6500) + (p[:, 1] - 1.6455) * (p[:, 1] <= 1.6500), .0010), ((-.052, 1.632, .06), (.052, 1.670, .097)), .0026, (360, 0, 0), 'head'))
        if o['hair'] != 'none': out.append((HAIR, 0xffffff, lambda p: np.maximum(np.maximum(H(p) - .0022, np.abs(p[:, 1] - 1.6735 + .9 * np.maximum(0, np.abs(p[:, 0]) - .036) * .6) - (.0040 if o['bust'] < .01 else .0026)), np.maximum(.0135 - np.abs(p[:, 0]), np.abs(p[:, 0]) - .050)), ((-.056, 1.655, .045), (.056, 1.685, .105)), .0030, (200, 40, 0), 'head'))
        if o['glasses']: out.append((OWN, 0x1c1a19, lambda p: np.minimum(np.abs(np.sqrt(((np.abs(p[:, 0]) - .0325) / 1.18) ** 2 + (p[:, 1] - 1.649) ** 2) - .0175) + np.abs(p[:, 2] - .1000 + .10 * np.abs(p[:, 0])) * .8 - .0020, np.minimum(np.maximum(np.abs(p[:, 1] - 1.652) + np.abs(p[:, 2] - .1010) - .0022, np.abs(p[:, 0]) - .015), np.maximum(np.abs(np.abs(p[:, 0]) - .0735 - .03 * (.09 - p[:, 2])) + np.abs(p[:, 1] - 1.655) - .0024, np.maximum(p[:, 2] - .094, -.010 - p[:, 2])))), ((-.086, 1.625, -.015), (.086, 1.675, .108)), .0024, (620, 0, 0), 'head'))
        # telephone in the right hand
        h = lift(P0['handR'][None], -1)[0]; f = lift(P0['foreR'][None], -1)[0]; X = (h - f) / np.linalg.norm(h - f); Z = V(0, 0, 1); Y = np.cross(X, Z); Y /= np.linalg.norm(Y)
        def ph(p, h=h, X=X, Y=Y, Z=Z): L = np.stack([(p - h) @ X, (p - h) @ Y, (p - h) @ Z], 1); q = np.abs(L - V(.105, -.028, .012)) - V(.070, .0032, .034); return np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(1), 0) - .0025
        out.append((PHONE, 0x15171a, ph, (tuple(h + V(-.22, -.24, -.06)), tuple(h + V(.10, .06, .08))), .0050, (60, 20, 0), 'handR'))
        b = o['bag']; rb = lambda p, c, r, e: np.linalg.norm(np.maximum(np.abs(p - V(*c)) - V(*r) + e, 0), axis=1) - e
        if b == 'tote': s.far[len(out)] = lambda p: rb(L(p), (.36, 0, 0), (.15, .030, .15), .022); a_, f_, h_ = (lift(x[None], 1)[0] for x in arm_points(1)); h = h_; X = (h - f_) / np.linalg.norm(h - f_); Z = V(0, 0, 1); Y = np.cross(X, Z); L = lambda p: np.stack([(p - h) @ X, (p - h) @ Y, (p - h) @ Z], 1); out.append((OWN, 0x9c7b52, lambda p: smin(rb(L(p), (.36, 0, 0), (.15, .030, .15), .022) + .003 * hum(p, 30), np.abs(np.sqrt((L(p)[:, 0] - .215) ** 2 + L(p)[:, 2] ** 2) - .095) + np.abs(np.abs(L(p)[:, 1]) - .022) * .9 - .006 + 9 * np.maximum(0, L(p)[:, 0] - .24), .006), (tuple(h + V(-.06, -.46, -.18)), tuple(h + V(.50, .02, .18))), .0105, (420, 90, 20), 'handL'))
        elif b == 'pack': out.append((OWN, 0x3c4a3a, lambda p: smin(rb(p, (0, 1.235, -.195), (.150, .205, .078), .05), rb(p, (0, 1.145, -.268), (.110, .085, .030), .025), .012) + .003 * hum(p, 22), ((-.19, 1.00, -.32), (.19, 1.50, -.08)), .0105, (420, 110, 36), 'top')); out.append((OWN, 0x2c372b, lambda p: smax(np.maximum(s.cloth(p) - .007, -s.cloth(p) - .016), np.maximum(np.abs(np.abs(p[:, 0]) - .100) - .021, 1.10 - p[:, 1]), .004), ((-.15, 1.07, -.20), (.15, 1.52, .20)), .0095, (300, 90, 0), 'top'))
        elif b == 'shoulder': out.append((OWN, 0x5a2f24, lambda p: rb(p, (-(o['hip'] + (.070 if o['hem'] > .8 else .115)), .945, .015), (.038, .088, .125), .022), ((-.35, .84, -.13), (-.18, 1.05, .16)), .0090, (240, 60, 28), 'bagR')); out.append((OWN, 0x4c271e, lambda p: smax(np.maximum(s.cloth(p) - .006, -s.cloth(p) - .016), np.maximum(np.abs((p[:, 1] - 1.215) - (p[:, 0] + .03) * 1.55) / 1.85 - .013, .99 - p[:, 1]), .004), ((-.35, .84, -.20), (.18, 1.52, .24)), .0085, (340, 90, 0), 'bagR'))

    # ---- which bones move a place (open pose), at most two
    def weights(s, P, kind):
        n = len(P); w = {}; y = P[:, 1]; one = np.ones(n)
        def chain(rows):
            r = {};
            for lo, hi, a, b in rows: pass
            return r
        def torso():
            a, b, c = S(.93, 1.06, y), S(1.13, 1.27, y), S(1.46, 1.53, y); return {'hips': 1 - a, 'spine': a * (1 - b), 'chest': b * (1 - c), 'neck': c}
        if kind == 'head': c, d = S(1.42, 1.50, y), S(1.50, 1.565, y); w = {'chest': 1 - c, 'neck': c * (1 - d), 'head': d}
        elif kind == 'tail': d = S(1.44, 1.60, y); w = {'chest': 1 - d, 'head': d}
        elif kind in ('handR', 'handL'): w = {kind: one}
        elif kind == 'bagR': a = S(1.06, .98, y) * (P[:, 0] < -.10); t = torso(); w = {k: v * (1 - a) for k, v in t.items()}; w['hips'] = w['hips'] + a
        elif kind in ('leg', 'foot', 'skirt'):
            L = P[:, 0] > 0; m = S(.0, .045, np.abs(P[:, 0]))
            for q, k in ((L, 'L'), (~L, 'R')):
                if kind == 'foot': t = S(.085, .13, P[:, 2]); sh = S(.075, .125, y); w[f'toe{k}'] = q * t; w[f'foot{k}'] = q * (1 - t) * (1 - sh * .5); w[f'shin{k}'] = q * (1 - t) * sh * .5; continue
                if kind == 'skirt': t = .66 * S(.95, .60, y) * np.minimum(1, np.abs(P[:, 0]) / (s.o['hip'] * .45)); w[f'thigh{k}'] = q * t; w['hips'] = w.get('hips', 0) + q * (1 - t); continue
                hp = np.maximum(S(.78, .96, y), (1 - m) * S(.70, .84, y) * .5); kn = S(.585, .425, y); an = .55 * S(.16, .07, y); w['hips'] = w.get('hips', 0) + q * hp; w[f'thigh{k}'] = q * (1 - hp) * (1 - kn); w[f'shin{k}'] = q * (1 - hp) * kn * (1 - an); w[f'foot{k}'] = q * (1 - hp) * kn * an
        else:  # upper body and arms
            t = torso() if kind == 'top' else {'chest': one}; hem = s.o['hem'] < .80; arm = 0
            if kind == 'top' and hem: u = .60 * S(.95, .62, y) * np.minimum(1, np.abs(P[:, 0]) / (s.o['hip'] * .45)); w['thighL'], w['thighR'] = u * (P[:, 0] > 0), u * (P[:, 0] <= 0); t['hips'] = t['hips'] * (1 - u)
            for q, k in ((1, 'L'), (-1, 'R')):
                a, f, h = (lift(x[None], q)[0] for x in arm_points(q)); d1 = f - a; l1 = np.linalg.norm(d1); u = (P - a) @ d1 / l1; X = (h - f) / np.linalg.norm(h - f); v = (P - f) @ X; side = P[:, 0] * q > 0
                on = side * (S(-.045, .060, u) * S(-.030, .034, s.trunk(P, .010) - s.arm(P, q, .010)) if kind == 'top' else one); el = S(-.045, .045, v); wr = S(.215, .262, v) if kind != 'top' else .4 * S(.215, .262, v); w[f'arm{k}'] = on * (1 - el); w[f'fore{k}'] = on * el * (1 - wr); w[f'hand{k}'] = on * el * wr; arm = arm + on
            for k, v in t.items(): w[k] = w.get(k, 0) + v * (1 - arm)
        N = list(w); M = np.stack([np.broadcast_to(np.asarray(w[k], float), n) for k in N], 1); o_ = np.argsort(-M, 1)[:, :2]; r = np.arange(n); a, b = M[r, o_[:, 0]], M[r, o_[:, -1]] if M.shape[1] > 1 else 0 * M[r, 0]; return [(N[i], N[j], float(q / max(p + q, 1e-9)) if i != j else 0.0) for i, j, p, q in zip(o_[:, 0], o_[:, -1], a, b)]

def build(name, o):
    """three levels: lists of points, normals, colours, parts, weights, faces"""
    P = Person(name, o); pc = P.pieces(); whole = [q for q in pc if q[0] != PHONE]; levels = [dict(p=[], n=[], c=[], u=[], w=[], f=[]) for _ in range(3)]
    for at, (part, col, f, box, h, tris, kind) in enumerate(pc):
        V0, F0 = skin_of(f, box[0], box[1], h)
        for l in range(3):
            if not tris[l]: continue
            if l and at in P.far: Vs, Fs = skin_of(P.far[at], box[0], box[1], h * 1.2)
            elif l and part == HAIR and h > .005: Vs, Fs = skin_of(f, box[0], box[1], h * (1.6, 2.2)[l - 1], 0)  # strands and slivers do not thin out well: start from a coarser skin
            else: Vs, Fs = V0, F0
            Q, T = thin(Vs, Fs, int(tris[l] * (1, .72, 1)[l])); g = grad(f, Q); N = g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9)
            # shade: how much room there is in front of a place
            occ = np.zeros(len(Q))
            for d, k in ((.025, .5), (.07, .5)): e = Q + N * d; near = np.full(len(Q), d); 
            for d, k in ((.022, .45), (.075, .55)):
                e = Q + N * d; r = np.full(len(Q), d)
                for q in whole:
                    lo, hi = np.array(q[3][0]) - .08, np.array(q[3][1]) + .08; m = ((e > lo) & (e < hi)).all(1)
                    if m.any(): r[m] = np.minimum(r[m], np.maximum(0, q[2](e[m])))
                occ += k * (1 - np.clip(r / d, 0, 1))
            shade = np.clip(1 - .72 * occ, .25, 1); base = col(Q) if callable(col) else np.tile(lin(col), (len(Q), 1)); c = base * shade[:, None]
            pt = [part] * len(Q)
            if l and part == SKIN and kind == 'head' and o['beard']: pt = [HAIR if z > .0 and y > 1.535 and y < np.interp(abs(x), [0, .016, .028, .048, .064, .075], [1.572, 1.576, 1.600, 1.600, 1.618, 1.660]) else part for x, y, z in Q]
            if l and part == OWN and kind == 'top' and f is P.under: Q = Q - N * .009
            if l and part == LOW: Q = Q - N * (.010 * S(o['hem'] - .03, o['hem'], Q[:, 1]))[:, None]
            if l == 0: full = (Q.copy(), c)
            else: D2 = ((Q[:, None] - full[0][None]) ** 2).sum(2); near = np.argsort(D2, 1)[:, :((8, 14) if kind != 'head' else (14, 60))[l - 1]]; c = full[1][near].mean(1)
            w = P.weights(Q, kind); L = levels[l]
            # arms back down to where the skeleton has them
            for sd, k in ((1, 'L'), (-1, 'R')):
                a = np.array([(x[0] in (f'arm{k}', f'fore{k}', f'hand{k}')) * (1 - x[2]) + (x[1] in (f'arm{k}', f'fore{k}', f'hand{k}')) * x[2] for x in w])[:, None]
                if a.any(): off = V(-sd * (.178 - P.sh), 0, 0); D = lift(Q, sd, True); NN = turned(N, (0, 0, 0), OPEN * sd, 'z'); Q = Q * (1 - a) + D * a; N = N * (1 - a) + NN * a
            N = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); o0 = len(L['p']); L['p'] += Q.tolist(); L['n'] += N.tolist(); L['c'] += np.clip(c, 0, 1).tolist(); L['u'] += pt; L['w'] += w; L['f'] += (T + o0).tolist()
    return levels

RX = lambda a: Matrix.Rotation(a, 3, 'X'); RY = lambda a: Matrix.Rotation(a, 3, 'Z'); RZ = lambda a: Matrix.Rotation(-a, 3, 'Y') # game axes in Blender's space
L1 = np.linalg.norm((P0['thighL'] - P0['shinL'])[1:]); L2 = np.linalg.norm((P0['shinL'] - P0['footL'])[1:]); ANK = .085; HEEL, BALL = -.062, .118
def leg(hip, ank): # hip and ankle as (y, z): angles of thigh and shin from the vertical, the knee ahead
    dy, dz = hip[0] - ank[0], ank[1] - hip[1]; d = min(math.hypot(dy, dz), (L1 + L2) * .9985); base = math.atan2(dz, dy); a = math.acos(max(-1, min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))); b = math.acos(max(-1, min(1, (L2 * L2 + d * d - L1 * L1) / (2 * L2 * d)))); return base + a, base - b
T1 = math.atan2(P0['shinL'][2] - P0['thighL'][2], P0['thighL'][1] - P0['shinL'][1]); T2 = math.atan2(P0['footL'][2] - P0['shinL'][2], P0['shinL'][1] - P0['footL'][1]) # the same angles at rest
def rolled(c, pitch): # place of the ankle when the foot, flat at z = c, tips over its heel (pitch > 0) or ball
    piv = HEEL if pitch > 0 else BALL; y, z = ANK, -piv; co, si = math.cos(pitch), math.sin(pitch); return y * co + z * si, c + piv + z * co - y * si

def gait(t, run):
    """one leg at phase t: heel strikes at 0. Returns ankle (y, z), pitch of the foot, bend of the toes"""
    v, T, st, c0, off, lift = (4.2, 2 / 3, .32, .30, -.95, .30) if run else (1.35, 16 / 15, .60, .375, -.85, .055); t %= 1; c1 = c0 - v * T * st
    if t < st:
        q = t / st; c = c0 - v * T * t; p = (lerp(.10, 0, smooth(0, .18, q)) if run else lerp(.34, 0, smooth(0, .20, q))) + off * smooth(.42 if not run else .35, 1, q) ** 1.35; y, z = rolled(c, p); return y, z, p, -p * .96 if p < 0 else 0
    q = (t - st) / (1 - st); y0, z0 = rolled(c1, off); p1 = .10 if run else .34; y1, z1 = rolled(c0, p1); e = smooth(0, 1, q) * .75 + q * .25; z = lerp(z0, z1, e); y = lerp(y0, y1, q) + lift * math.sin(math.pi * q ** (.75 if run else .8)) * (1 - .35 * q); p = lerp(off, p1, smooth(0, .85, q)) - (.35 if run else 0) * math.sin(math.pi * min(1, q * 1.4)); return y, z, p, max(0, -p) * .96 * smooth(.35, .05, q)

def pose(kind, t):
    """rotations by bone in game axes, and how far the hips move"""
    R = {b: Matrix.Identity(3) for b in ORDER}; w = 2 * math.pi * t; sin, cos = math.sin, math.cos
    if kind == 'idle':
        s = sin(w); sway = .018 * s; move = (sway, -.012 - .002 * cos(2 * w), 0); br = sin(3 * w); R['hips'] = RZ(-.030 * s) @ RY(.03 * s); R['spine'] = RZ(.025 * s) @ RX(-.012 * br); R['chest'] = RZ(.014 * s) @ RX(-.010 * br + .02); R['neck'] = RX(.03); R['head'] = RY(.22 * sin(w + .7) * abs(sin(w + .7))) @ RX(.03 * sin(2 * w)); feet = {n: (ANK, z, 0, 0) for n, z in (('L', .035), ('R', -.025))}
        for q, n in ((1, 'L'), (-1, 'R')): R[f'arm{n}'] = RZ(-q * .10) @ RX(.03 + .02 * br); R[f'fore{n}'] = RX(-.20 - .02 * s * q); R[f'hand{n}'] = RX(-.08)
    else:
        run = kind == 'run'; A = .62 if run else .40; move = (.012 * sin(w + .4) if run else .020 * sin(w + .3), (-.050 - .036 * cos(2 * w - 1.35)) if run else (-.036 - .017 * cos(2 * w - .35)), 0); tilt = .15 if run else .035 # +: bent forward
        yaw = (.13 if run else .10) * cos(w); R['hips'] = RY(-yaw) @ RZ((.05 if run else .045) * sin(w + .2)) @ RX(tilt * .5); R['spine'] = RY(yaw * .9) @ RZ(-(.04 if run else .03) * sin(w + .2)) @ RX(tilt * .5); R['chest'] = RY(yaw * 1.1) @ RX(tilt * .3); R['neck'] = RY(-yaw * .5) @ RX(-tilt * .5); R['head'] = RY(-yaw * .5) @ RX(-tilt * .5 + .02 * cos(2 * w)); feet = {'L': gait(t, run), 'R': gait(t + .5, run)}
        for q, n, f in ((1, 'L', cos(w + .15)), (-1, 'R', cos(w + math.pi + .15))): # each arm goes with the other side's leg
            R[f'arm{n}'] = RZ(-q * (.06 if not run else .02)) @ RX(A * f + (.10 if run else .03)); R[f'fore{n}'] = RX((-1.45 - .25 * -f) if run else (-.26 + .20 * f)); R[f'hand{n}'] = RX(-.08)
    HR = R['hips']; hp = Vector(B(*P0['hips'])); shift = B(*move)
    for q, n in ((1, 'L'), (-1, 'R')):
        j = hp + shift + HR @ (B(*P0[f'thigh{n}']) - hp); y, z, p, toe = feet[n]; a, b = leg((j.z, -j.y), (y, z)); up = HR.inverted(); side = RZ(-.0 * q)
        G1 = side @ RX(-(a - T1)); G2 = side @ RX(-(b - T2)); G3 = side @ RX(-p); R[f'thigh{n}'] = up @ G1; R[f'shin{n}'] = G1.inverted() @ G2; R[f'foot{n}'] = G2.inverted() @ G3; R[f'toe{n}'] = RX(-toe)
    return R, shift


# ------------------------------------------------------------------ more movements, on top of the three
CLIPS = [('idle', 120, 4), ('idle_phone', 120, 4), ('idle_talk', 120, 2), ('idle_fold', 120, 4), ('idle_film', 120, 4), ('walk', 32, 1), ('walk_phone', 32, 1), ('walk_pocket', 32, 1), ('run', 20, 1), ('run_panic', 20, 1)]
def pose2(name, t):
    kind = name.split('_')[0]; R, shift = pose(kind, t); how = name.split('_')[1] if '_' in name else ''; w = 2 * math.pi * t; sin, cos = math.sin, math.cos
    # shoulders hang, elbows never lock
    if how in ('phone', 'film'):
        up = how == 'film'; b = .012 * sin(w * 2); R['armR'] = RZ(.10) @ RX(-1.02 + b if up else -.52 + b); R['foreR'] = RY(.34 if up else .30) @ RX(-1.15 if up else -1.62); R['handR'] = RX(.10 if up else -.05) @ RY(.25)
        if kind == 'idle': R['neck'] = RX(-.04 if up else .20); R['head'] = RY(.05 * sin(w)) @ RX(-.06 if up else .30 + .02 * sin(w * 3))
        else: R['neck'] = R['neck'] @ RX(.16); R['head'] = R['head'] @ RX(.26)
        if up: R['armL'] = RZ(-.12) @ RX(-.85 + b); R['foreL'] = RY(-.42) @ RX(-1.30); R['handL'] = RX(.1)
    elif how == 'talk':
        for q, n, f in ((1, 'L', .0), (-1, 'R', 1.9)): g = .5 + .5 * sin(w * 3 + f); h = max(0, sin(w * 1 + f)); R[f'arm{n}'] = RZ(-q * (.14 + .10 * g * h)) @ RX(-.16 - .22 * g * h); R[f'fore{n}'] = RY(-q * (.30 - .50 * g * h)) @ RX(-.95 - .45 * g * h); R[f'hand{n}'] = RX(-.25 + .4 * g * h)
        R['head'] = RY(.14 * sin(w * 1 + .5)) @ RX(.05 * sin(w * 4)); R['chest'] = R['chest'] @ RY(.05 * sin(w * 2))
    elif how == 'fold':
        for q, n, d in ((1, 'L', .0), (-1, 'R', .06)): R[f'arm{n}'] = RZ(-q * .16) @ RX(-.42 - d + .012 * sin(w * 3)); R[f'fore{n}'] = RY(-q * 1.18) @ RX(-1.42 - d); R[f'hand{n}'] = RX(0)
    elif how == 'pocket':
        for q, n, f in ((1, 'L', cos(w + .15)), (-1, 'R', cos(w + math.pi + .15))): R[f'arm{n}'] = RZ(-q * .24) @ RX(.20 + .05 * f); R[f'fore{n}'] = RY(-q * .50) @ RX(-.52 + .04 * f); R[f'hand{n}'] = RX(.05)
    elif how == 'panic':
        for q, n, f in ((1, 'L', cos(w + .15)), (-1, 'R', cos(w + math.pi + .15))): R[f'arm{n}'] = RZ(-q * .55) @ RX(-1.55 + .22 * f); R[f'fore{n}'] = RX(-1.05 - .25 * f); R[f'hand{n}'] = RX(-.2)
        R['head'] = R['head'] @ RY(.35 * sin(w))
    return R, shift

def animate(arm):
    arm.animation_data_create(); rest = {b.name: b.matrix_local.to_3x3() for b in arm.data.bones}; made = []
    for name, frames, step in CLIPS:
        act = bpy.data.actions.new(name); arm.animation_data.action = act; last = {}
        for f in range(0, frames + 1, step):
            R, shift = pose2(name, f / frames)
            for b in ORDER:
                pb = arm.pose.bones[b]; pb.rotation_mode = 'QUATERNION'; q = (rest[b].inverted() @ R[b] @ rest[b]).to_quaternion()
                if b in last and last[b].dot(q) < 0: q.negate()
                last[b] = q; pb.rotation_quaternion = q; pb.keyframe_insert('rotation_quaternion', frame=f)
                if b == 'hips': pb.location = rest[b].inverted() @ shift; pb.keyframe_insert('location', frame=f)
        made.append(act)
    for act in made: tr = arm.animation_data.nla_tracks.new(); tr.name = act.name; tr.strips.new(act.name, 0, act)
    arm.animation_data.action = None

# ------------------------------------------------------------------ to Blender
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); sc = bpy.context.scene; sc.render.fps = 30
data = bpy.data.armatures.new('people'); arm = bpy.data.objects.new('people', data); sc.collection.objects.link(arm); bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT'); kids = {b: [k for k, v in BONES.items() if v[1] == b] for b in BONES}
for b, (p, par) in BONES.items():
    e = data.edit_bones.new(b); e.head = B(*p); nxt = {'hips': 'spine', 'spine': 'chest', 'chest': 'neck'}.get(b) or (kids[b][0] if kids[b] else None); e.tail = B(*(TIPS.get(b) or BONES[nxt][0])); e.roll = 0
    if par: e.parent = data.edit_bones[par]
bpy.ops.object.mode_set(mode='OBJECT'); objects = {}
for name, o in PEOPLE.items():
    if ONLY and name not in ONLY: continue
    n = []
    for lod, g in enumerate(build(name, o)):
        me = bpy.data.meshes.new(f'{name}_{lod}'); me.from_pydata([B(*p) for p in g['p']], [], g['f']); uv = me.uv_layers.new(name='UVMap'); col = me.color_attributes.new('Color', 'BYTE_COLOR', 'POINT'); ids = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', ids); U = np.full((len(ids), 2), .5); U[:, 0] = (np.array(g['u'])[ids] + .5) / 8; uv.data.foreach_set('uv', U.ravel()); col.data.foreach_set('color', np.hstack([np.array(g['c']), np.ones((len(g['c']), 1))]).ravel()); me.shade_smooth(); me.normals_split_custom_set_from_vertices([B(*q) for q in g['n']]); me.color_attributes.active_color = col
        ob = bpy.data.objects.new(f'{name}_{lod}', me); sc.collection.objects.link(ob); vg = {b: ob.vertex_groups.new(name=b) for b in ORDER}
        for i, (a, b, t) in enumerate(g['w']):
            if t < .996: vg[a].add([i], 1 - t, 'ADD')
            if t > .004: vg[b].add([i], t, 'ADD')
        ob.parent = arm; ob.modifiers.new('rig', 'ARMATURE').object = arm; objects[ob.name] = ob; n.append(len(g['f']))
    print('PERSON', name, n, flush=True)
if not ONLY:
    animate(arm); out = os.path.join(ROOT, 'assets', 'life', 'people_v2.glb'); os.makedirs(os.path.dirname(out), exist_ok=True); bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True, export_yup=True, export_animations=True, export_animation_mode='NLA_TRACKS', export_skins=True, export_def_bones=False, export_optimize_animation_size=False, export_draco_mesh_compression_enable=True, export_draco_position_quantization=13, export_draco_normal_quantization=9, export_draco_texcoord_quantization=10, export_draco_color_quantization=8)
    print('WROTE', os.path.getsize(out)); SRC = os.path.join(ROOT, 'assets-src', 'people'); os.makedirs(SRC, exist_ok=True); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SRC, 'people.blend'), compress=True)

def preview(folder):
    os.makedirs(folder, exist_ok=True); sc.render.engine = 'BLENDER_EEVEE'; sc.view_settings.view_transform = 'AgX'; sc.render.image_settings.file_format = 'JPEG'; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .65, .80, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .75
    s = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); s.data.energy = 3.2; s.data.angle = .03; s.rotation_euler = (.85, .1, .6); sc.collection.objects.link(s); bpy.ops.mesh.primitive_plane_add(size=80); f = bpy.data.materials.new('f'); f.use_nodes = True; f.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (.25, .25, .25, 1); bpy.context.object.data.materials.append(f); cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam
    D = {SKIN: [0xe8b48c, 0xc98d63, 0x8a5a3c, 0xf0c6a4, 0xe0b090, 0x9c6a48], HAIR: [0x3a2418, 0x1a1412, 0x120e0c, 0x5a3a20, 0x9a948c, 0x15100d], TOP: [0xc7d3dc, 0x3b4654, 0xb8433a, 0x6a7a5c, 0x8c6d4a, 0xe8e2d2], LOW: [0x2d3b52, 0x4a4238, 0x22242a, 0x2a2c30, 0x33302e, 0x7a7566]}; names = [n for n in PEOPLE if f'{n}_0' in objects]
    for i, nm in enumerate(names):
        for l in range(3):
            me = objects[f'{nm}_{l}'].data; k = len(me.vertices); C = np.empty(k * 4); me.color_attributes['Color'].data.foreach_get('color', C); C = C.reshape(-1, 4); U = np.empty(len(me.loops) * 2); me.uv_layers[0].data.foreach_get('uv', U); ids = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', ids); part = np.zeros(k, int); part[ids] = (U[::2] * 8).astype(int)
            for q, l_ in D.items(): C[part == q, :3] *= lin(l_[i % 6])
            cc = me.color_attributes.new('D', 'FLOAT_COLOR', 'POINT'); cc.data.foreach_set('color', C.ravel()); m = bpy.data.materials.new('m'); m.use_nodes = True; n = m.node_tree.nodes.new('ShaderNodeVertexColor'); n.layer_name = 'D'; m.node_tree.links.new(n.outputs[0], m.node_tree.nodes['Principled BSDF'].inputs[0]); m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = .75; me.materials.append(m)
    for ob in objects.values(): ob.hide_render = True
    def frozen(kind, t, nm, x, y, turn, lod=0):
        R, shift = pose2(kind, t); rest = {b.name: b.matrix_local.to_3x3() for b in arm.data.bones}
        for b in ORDER: pb = arm.pose.bones[b]; pb.rotation_mode = 'QUATERNION'; pb.rotation_quaternion = (rest[b].inverted() @ R[b] @ rest[b]).to_quaternion(); pb.location = (rest[b].inverted() @ shift) if b == 'hips' else (0, 0, 0)
        bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(objects[f'{nm}_{lod}'].evaluated_get(bpy.context.evaluated_depsgraph_get())); gone = [] if 'phone' in kind or 'film' in kind else [l.vertex_index for l in me.loops if int(me.uv_layers[0].data[l.index].uv[0] * 8) == PHONE]; [setattr(me.vertices[i], 'co', (0, 0, -1)) for i in gone]; q = bpy.data.objects.new('f', me); q.location = (x, y, 0); q.rotation_euler = (0, 0, turn); sc.collection.objects.link(q); return q
    def shoot(file, obs, eye, to, lens, wh=(1920, 900)): sc.render.resolution_x, sc.render.resolution_y = wh; cam.location = eye; cam.data.lens = lens; cam.rotation_euler = (Vector(to) - Vector(eye)).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = os.path.join(folder, file); bpy.ops.render.render(write_still=True); [bpy.data.objects.remove(q) for q in obs]
    N = names; m = len(N); arm.animation_data_clear() if arm.animation_data else None
    for part, L in enumerate([N[:6], N[6:]]):
        if not L: continue
        k = len(L); mid = (k - 1) / 2; shoot(f'front_{part}.jpg', [frozen('idle', .1, n, (i - mid) * .85, 0, .30) for i, n in enumerate(L)], (.6, -7.4, 1.45), (0, 0, .88), 50); shoot(f'back_{part}.jpg', [frozen('walk', .1, n, (i - mid) * .85, 0, 2.7) for i, n in enumerate(L)], (.6, -7.4, 1.45), (0, 0, .88), 50); shoot(f'faces_{part}.jpg', [frozen('idle', .1, n, (i - mid) * .46, 0, .35) for i, n in enumerate(L)], (.2, -3.0, 1.68), (0, 0, 1.56), 46, (1920, 640))
    C = [c[0] for c in CLIPS]; shoot('clips.jpg', [frozen(c, .2, N[i % m], (i - 4.5) * .92, 0, .45) for i, c in enumerate(C)], (.6, -9.4, 1.5), (0, 0, .92), 33); shoot('levels.jpg', [frozen('walk', .1, N[(i // 3) % m], (i - 2.5) * .85, 0, .3, i % 3) for i in range(6)], (.6, -7.4, 1.45), (0, 0, .88), 50)
if PREVIEW: preview(PREVIEW)
