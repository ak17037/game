# The people of the city, made from code: six original characters on one skeleton, each at
# three levels of detail, with a walk, an idle and a run.
#
#   blender -b --factory-startup -P tools/life/people.py -- [--preview <folder>]
#
# Writes assets/life/people.glb: an armature of 19 bones, the meshes <name>_0 .. <name>_2
# skinned to it, and the actions idle, walk and run. No more than two bones move a vertex.
# What a vertex is made of is written into its texture coordinate, u = (part + 0.5) / 8:
#   0 skin, 1 hair, 2 upper clothes, 3 lower clothes: coloured per person by the game,
#   4 has the colour painted here (shoes, bags, eyes)
#
# Game space: x left, y up, z ahead, metres. The feet stand still on the ground at
# 1.35 m/s in the walk and 4.2 m/s in the run (PACE in src/core/roam/life/walkers.js).
import bpy, math, os, sys
import numpy as np
from mathutils import Vector, Matrix, Quaternion

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
PREVIEW = argv[argv.index('--preview') + 1] if '--preview' in argv else None
SKIN, HAIR, TOP, LOW, OWN = range(5)
B = lambda x, y, z: Vector((x, -z, y))
lin = lambda h: [((v / 255 + 0.055) / 1.055) ** 2.4 if v > 10 else v / 255 / 12.92 for v in ((h >> 16) & 255, (h >> 8) & 255, h & 255)]
lerp = lambda a, b, t: a + (b - a) * t
def smooth(a, b, x): t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t)

# ------------------------------------------------------------------ skeleton
BONES = {'hips': ((0, .95, 0), None), 'spine': ((0, 1.07, -.005), 'hips'), 'chest': ((0, 1.24, -.01), 'spine'), 'neck': ((0, 1.47, -.02), 'chest'), 'head': ((0, 1.555, 0), 'neck')}
for s, n in ((1, 'L'), (-1, 'R')):
    BONES[f'arm{n}'] = ((s * .178, 1.405, -.012), 'chest'); BONES[f'fore{n}'] = ((s * .238, 1.135, -.018), f'arm{n}'); BONES[f'hand{n}'] = ((s * .272, .895, .002), f'fore{n}')
    BONES[f'thigh{n}'] = ((s * .092, .92, 0), 'hips'); BONES[f'shin{n}'] = ((s * .098, .505, .012), f'thigh{n}'); BONES[f'foot{n}'] = ((s * .102, .085, -.012), f'shin{n}'); BONES[f'toe{n}'] = ((s * .108, .03, .118), f'foot{n}')
TIPS = {'head': (0, 1.75, 0), 'handL': (.285, .80, .012), 'handR': (-.285, .80, .012), 'toeL': (.11, .03, .185), 'toeR': (-.11, .03, .185)}
ORDER = list(BONES); P0 = {k: np.array(v[0], float) for k, v in BONES.items()}

# ------------------------------------------------------------------ bodies
class Body:
    def __init__(s): s.p = []; s.n = []; s.c = []; s.u = []; s.w = []; s.f = []
    def grid(s, P, W, part, color=0xffffff, closed=False, flip=False, shade=None, inside=False):
        """rows of points with a (bone, bone, share of the second) each; closed: the last column
        meets the first. The skin faces away from the middle of its rows, or from the bone it hangs on"""
        P = np.array(P, float); r, q = P.shape[:2]; a = np.gradient(P, axis=0) if r > 1 else P * 0
        b = (np.roll(P, -1, 1) - np.roll(P, 1, 1)) if closed else np.gradient(P, axis=1); N = np.cross(b, a); l = np.linalg.norm(N, axis=2, keepdims=True)
        for i, j in np.argwhere(l[..., 0] < 1e-9):
            k = i + 1 if i + 1 < r and l[i + 1, j, 0] > 1e-9 else i - 1; N[i, j] = N[k].mean(0) if l[i].max() < 1e-9 else N[k, j]
        M = (P[:-1] + P[1:]) / 2; M = (M + np.roll(M, -1, 1)) / 2 if closed else (M[:, :-1] + M[:, 1:]) / 2; E = np.cross((np.roll(P, -1, 1) - P)[:-1] if closed else P[:-1, 1:] - P[:-1, :-1], (P[1:] - P[:-1]) if closed else (P[1:] - P[:-1])[:, :-1]); w0 = W[0][0] if isinstance(W[0], list) else W[0]
        ref = M.mean(1, keepdims=True) if closed else None; score = (E * (M - ref)).sum() if closed else 0; size = (np.linalg.norm(E, axis=2) * np.linalg.norm(M - (ref if closed else 0), axis=2)).sum()
        if not closed or abs(score) < .15 * size: c0 = np.array((0, 1.64, -.01)) if w0[0] == 'head' else np.array((0, M[..., 1].mean(), -.01)) if w0[0] in ('hips', 'spine', 'chest', 'neck') else P0[w0[0]]; score = (E * (M - c0)).sum()
        flip = (score < 0) != inside
        N = N / np.maximum(np.linalg.norm(N, axis=2, keepdims=True), 1e-9) * (-1 if flip else 1); c = lin(color); o = len(s.p)
        for i in range(r):
            for j in range(q): k = shade(P[i, j]) if shade else 1; s.p.append(P[i, j]); s.n.append(N[i, j]); s.c.append([v * k for v in c]); s.u.append((part + .5) / 8); w = W[i][j] if isinstance(W[i], list) else W[i]; s.w.append(w)
        for i in range(r - 1):
            for j in range(q if closed else q - 1):
                v = [o + i * q + j, o + i * q + (j + 1) % q, o + (i + 1) * q + (j + 1) % q, o + (i + 1) * q + j]
                for t in ((v[0], v[1], v[2]), (v[0], v[2], v[3])):
                    A, D, E = (s.p[k] for k in t)
                    if np.linalg.norm(np.cross(D - A, E - A)) > 1e-10: s.f.append(t[::-1] if flip else t)
    def ring(s, y, rx, rz, z=0, x=0, n=16, sq=2.3, back=1.0, tilt=0):
        """a level cross section, slightly squarer than an ellipse; back: depth behind the middle as a share"""
        o = []
        for k in range(n):
            a = 2 * math.pi * k / n; c, d = math.cos(a), math.sin(a); e = 2 / sq; X = math.copysign(abs(c) ** e, c) * rx; Z = math.copysign(abs(d) ** e, d) * rz * (back if d < 0 else 1); o.append((x + X, y + tilt * Z, z + Z))
        return o

def torso_w(y):
    for lo, hi, a, b in ((.93, 1.05, 'hips', 'spine'), (1.13, 1.27, 'spine', 'chest'), (1.46, 1.52, 'chest', 'neck')):
        if y < lo: return (a, a, 0)
        if y <= hi: return (a, b, smooth(lo, hi, y))
    return ('neck', 'neck', 0)

# hip, waist, chest: half widths; build: thickness of limbs; coat: how far the upper clothes reach down
PEOPLE = {
    'ana':    dict(hip=.172, waist=.128, chest=.158, bust=.022, build=.90, top='shirt', low='trousers', hem=.93, sleeve=1.0, hair='pony', shoes=0xd9d6cf, bag='tote'),
    'bram':   dict(hip=.168, waist=.160, chest=.190, bust=.004, build=1.06, top='jacket', low='trousers', hem=.84, sleeve=1.0, hair='short', shoes=0x3a2a20, bag=None),
    'cleo':   dict(hip=.178, waist=.126, chest=.156, bust=.026, build=.88, top='shirt', low='skirt', hem=.98, sleeve=.42, hair='bun', shoes=0x1a1a1d, bag='shoulder', bare=True),
    'dov':    dict(hip=.170, waist=.166, chest=.192, bust=.004, build=1.08, top='hoodie', low='trousers', hem=.86, sleeve=1.0, hair='cap', shoes=0xc8cacc, bag='pack'),
    'enid':   dict(hip=.184, waist=.160, chest=.172, bust=.022, build=.98, top='coat', low='trousers', hem=.56, sleeve=1.0, hair='bob', shoes=0x2b211c, bag='shoulder'),
    'farid':  dict(hip=.166, waist=.156, chest=.184, bust=.004, build=1.00, top='shirt', low='shorts', hem=.88, sleeve=.40, hair='beard', shoes=0xb23a2a, bag=None, bare=True),
}

def make(o, lod):
    g = Body(); nT, nL, nA, nH = {0: (18, 11, 9, 18), 1: (10, 6, 5, 10), 2: (6, 4, 3, 6)}[lod]; k = o['build']; pick = lambda rows, keep: rows if lod == 0 else [rows[i] for i in keep]
    soft = lambda p: .74 + .26 * smooth(.05, 1.15, p[1])
    # ---- trunk: from the crotch up to the neck; clothes hang a little wider
    hip, waist, chest = o['hip'], o['waist'], o['chest']; loose = {'shirt': .006, 'jacket': .020, 'hoodie': .018, 'coat': .022}[o['top']]
    prof = [(.80, hip * .72, .092, .000), (.86, hip * .97, .112, -.008), (.92, hip, .118, -.012), (.98, hip * .955, .110, -.008), (1.04, lerp(hip, waist, .75), .100, 0), (1.10, waist, .096, .004), (1.17, lerp(waist, chest, .38), .103, .004), (1.24, lerp(waist, chest, .78), .112 + o['bust'] * .6, .004 + o['bust'] * .3), (1.30, chest, .116 + o['bust'], .002 + o['bust'] * .4), (1.36, chest * 1.00, .112 + o['bust'] * .3, -.004), (1.41, chest * .97, .098, -.012), (1.445, chest * .80, .078, -.018), (1.470, .098, .064, -.020), (1.485, .060, .056, -.018)]
    hem = o['hem']; low = [(y, x * 1.01, z * 1.01, c) for y, x, z, c in prof if y <= max(hem + .06, .98)]; up = [(y, x + loose, z + loose, c) for y, x, z, c in prof if y > hem + .02]
    def at(y): # the profile at any height
        for a, b in zip(prof, prof[1:]):
            if a[0] <= y <= b[0]: t = (y - a[0]) / (b[0] - a[0]); return [lerp(p, q, t) for p, q in zip(a, b)]
        return list(prof[0]) if y < prof[0][0] else list(prof[-1])
    def skirt(y0, y1, wide, n, part, thick, color=0xffffff): # cloth that hangs from the hips: the thighs push it
        R, W = [], []
        for i in range(n):
            t = i / (n - 1); y = lerp(y1, y0, t); a = at(max(y, .92)); f = 1 + wide * t; ring = g.ring(y, (a[1] + thick) * f, (a[2] + thick) * (f + .10 * t), a[3], n=nT); R.append(ring); s_ = .62 * smooth(.95, .62, y); W.append([('hips', 'thighL' if p[0] > 0 else 'thighR', s_ * min(1, abs(p[0]) / (hip * .45))) for p in ring])
        g.grid(R[::-1], W[::-1], part, color, closed=True, shade=soft, flip=True)
        if lod == 0: inner = [[(x * .97, y, z * .97) for x, y, z in r] for r in R[::-1]]; g.grid(inner[:2], W[::-1][:2], part, color, closed=True, shade=lambda p: .35, inside=True)
    trunk = lambda rows, part, color=0xffffff: g.grid([g.ring(y, x, z, c, n=nT, sq=2.5 if y > 1.2 else 2.25, back=.92) for y, x, z, c in rows], [torso_w(r[0]) for r in rows], part, color, closed=True, flip=True, shade=soft)
    if lod: low = [low[0], low[min(2, len(low) - 1)], low[-1]]
    trunk(low, LOW)
    if hem < .80: skirt(hem, .99, .16, {0: 7, 1: 4, 2: 3}[lod], TOP, loose)
    y0 = max(hem, .80); a = at(y0); up = [(y0, a[1] + loose + .004, a[2] + loose + .004, a[3])] + up
    if lod: need = {1: 7, 2: 4}[lod]; ix = sorted({round(i * (len(up) - 1) / (need - 1)) for i in range(need)}); up = [up[i] for i in ix]
    trunk(up, TOP)
    if lod == 0 and hem >= .80: g.grid([g.ring(y0, up[0][1], up[0][2], up[0][3], n=nT, sq=2.25, back=.92), g.ring(y0 + .01, up[0][1] - .02, up[0][2] - .02, up[0][3], n=nT, sq=2.25, back=.92)], [torso_w(y0)] * 2, TOP, 0x555555, closed=True)
    if o['low'] == 'skirt': skirt(.50, 1.03, .24, {0: 8, 1: 4, 2: 3}[lod], LOW, .010)
    # ---- legs
    for s, n in ((1, 'L'), (-1, 'R')):
        T, S, F = f'thigh{n}', f'shin{n}', f'foot{n}'; bare = o.get('bare'); cut = {'trousers': .07, 'shorts': .50, 'skirt': .60}[o['low']]; legs = [(.895, .086, .098, -.012), (.84, .086, .095, -.010), (.74, .080, .088, -.002), (.64, .071, .078, .004), (.56, .062, .069, .008), (.505, .058, .066, .012), (.45, .057, .064, .004), (.36, .058, .066, -.012), (.25, .049, .054, -.014), (.15, .040, .043, -.012), (.085, .038, .045, -.010)]
        def leg_w(y):
            if y > .80: return ('hips', T, smooth(.97, .80, y))
            if y > .585: return (T, T, 0)
            if y > .425: return (T, S, smooth(.585, .425, y))
            return (S, F, .55 * smooth(.16, .07, y))
        cx = lambda y: s * (.080 if y > .88 else lerp(.102, .088, smooth(.085, .9, y)))
        def tube(rows, part, grow, sag=0): g.grid([g.ring(y, x * k + grow, z * k + grow + (sag if y < .2 else 0), c, cx(y), nL, 2.1) for y, x, z, c in rows], [leg_w(r[0]) for r in rows], part, closed=True, flip=False, shade=soft)
        keep = {1: (0, 2, 5, 7, 10), 2: (0, 5, 10)}.get(lod); rows = pick(legs, keep)
        if o['low'] == 'trousers': tube(rows, LOW, .012, .012)
        else:
            shin = [r for r in legs if r[0] < cut + .10] if lod == 0 else [legs[i] for i in ((4, 7, 10) if lod == 1 else (4, 10))]; tube(shin, SKIN, 0)
            if o['low'] == 'shorts': tube([r for r in legs if r[0] >= .5] if lod == 0 else [legs[0], legs[5]] , LOW, .020)
        # shoes: rings from heel to toe
        x0 = s * .104; shoe = [(-.082, .020, .030, .012, .048), (-.070, .034, .062, .006, .068), (-.030, .039, .090, 0, .092), (.020, .040, .082, 0, .084), (.070, .044, .060, 0, .060), (.120, .046, .050, 0, .050), (.160, .038, .040, .004, .040), (.183, .018, .026, .010, .028), (.188, .003, .006, .018, .01)]
        shoe = pick(shoe, {1: (0, 2, 4, 6, 8), 2: (0, 2, 8)}.get(lod)); m = {0: 9, 1: 5, 2: 4}[lod]; R, W = [], []
        for z, w, h, b, _ in shoe:
            ring = [];
            for q in range(m): t = math.pi * q / (m - 1); ring.append((x0 + s * .06 * max(0, z) + math.cos(t) * w * (1.0 if q not in (0, m - 1) else 1.02), b + math.sin(t) ** .7 * h if 0 < q < m - 1 else b, z))
            R.append(ring); W.append((F, f'toe{n}', smooth(.085, .13, z)))
        g.grid(R, W, OWN, o['shoes'], flip=False)
        if lod == 0: g.grid([[(x, y - .0, z) for x, y, z in (r[0], r[-1])] for r in R], W, OWN, 0x222222, flip=True); g.grid([[(p[0] + (p[0] - x0) * .05, max(.0, p[1]) + e, p[2]) for p in (r[0],)] + [(r[0][0] + (r[0][0] - x0) * .05, .016, r[0][2])] for r in R for e in (0,)], W, OWN, 0xe6e4de if o['shoes'] != 0x1a1a1d else 0x111111, flip=False)
    # ---- arms
    for s, n in ((1, 'L'), (-1, 'R')):
        A, F, H = f'arm{n}', f'fore{n}', f'hand{n}'; pts = [P0[A] + (0, .012, 0), P0[F], P0[H], P0[H] + (s * .004, -.022, .002)]
        def along(t): # 0 shoulder, 1 elbow, 2 wrist
            i = min(1, int(t)); return pts[i] + (pts[i + 1] - pts[i]) * (t - i)
        ra = [(-.10, .010, .012), (-.055, .034, .043), (.02, .050, .060), (.16, .053, .061), (.40, .046, .053), (.70, .042, .047), (.92, .039, .043), (1.05, .039, .042), (1.25, .040, .042), (1.55, .033, .035), (1.85, .026, .029), (2.0, .024, .030)]
        def arm_w(t):
            if t < .22: return ('chest', A, .25 + .75 * smooth(-.10, .22, t))
            if t < .82: return (A, A, 0)
            if t < 1.18: return (A, F, smooth(.82, 1.18, t))
            return (F, H, .5 * smooth(1.85, 2.05, t))
        def tube(rows, part, grow, cuff=0, color=0xffffff):
            R = []
            for t, x, z in rows:
                inn = (.188 - chest) * max(0, 1 - max(0, t) * 1.1) + .006 * max(0, 1 - max(0, t) * 3) # narrow shoulders carry their arms further in
                c = along(max(0, t)) + np.array((-s * inn, -.004 * max(0, 1 - max(0, t) * 3), 0)) + (np.array((-s * .22, .26, 0)) * -t if t < 0 else 0); d = pts[1] - pts[0] if t < 1 else pts[2] - pts[1]; d = d / np.linalg.norm(d); u = np.cross((0, 0, 1), d); u /= np.linalg.norm(u); v = np.cross(d, u); e = grow + (cuff if t > 1.7 else 0); R.append([tuple(c + u * math.cos(q) * (x * k + e) + v * math.sin(q) * (z * k + e)) for q in (2 * math.pi * j / nA for j in range(nA))])
            g.grid(R, [arm_w(t) for t, _, _ in rows], part, color, closed=True, flip=True, shade=soft)
        sl = o['sleeve']; keep = {1: (0, 1, 3, 6, 8, 11), 2: (0, 2, 7, 11)}.get(lod)
        if sl >= 1: tube(pick(ra, keep), TOP, loose * .55 + .003, .004)
        else:
            tube([r for r in ra if r[0] <= sl * 2 + .02] if lod == 0 else [ra[0], ra[1], ra[3], ra[5]] if lod == 1 else [ra[0], ra[2], ra[5]], TOP, .012); tube([r for r in ra if r[0] > sl * 1.2] if lod == 0 else [ra[4], ra[7], ra[11]] if lod == 1 else [ra[4], ra[11]], SKIN, 0)
        # a relaxed hand: palm and fingers in one, the thumb apart
        w0 = P0[H]; hand = [(.0, .024, .015, 0), (-.03, .040, .015, .002), (-.062, .043, .014, .005), (-.095, .038, .013, .013), (-.130, .028, .011, .024), (-.150, .010, .006, .032)]; hand = pick(hand, {1: (0, 2, 5), 2: (0, 5)}.get(lod)); m = {0: 8, 1: 5, 2: 3}[lod]
        g.grid([[(w0[0] + s * (.10 * -y * .35) + math.sin(q) * d - s * z * .4, w0[1] + y, w0[2] + z + math.cos(q) * w * .92) for q in (2 * math.pi * j / m for j in range(m))] for y, w, d, z in hand], [(F, H, .5 + .5 * smooth(0, -.03, r[0])) for r in hand], SKIN, closed=True, flip=False)
        if lod == 0: g.grid([[(w0[0] + math.sin(q) * r_, y + w0[1], w0[2] + z + math.cos(q) * r_) for q in (2 * math.pi * j / 5 for j in range(5))] for y, z, r_ in ((-.018, .022, .011), (-.045, .044, .012), (-.072, .054, .010), (-.092, .058, .004))], [(H, H, 0)] * 4, SKIN, closed=True)
    # ---- neck and head: rings from the collar to the crown, the face pushed out of them
    slim = .94 if o['bust'] > .01 else 1.0
    head = [(1.455, .056 * k, .056, -.022, 0), (1.505, .050 * k, .052, -.012, 0), (1.530, .052, .062, .000, .1), (1.545, .046 * slim, .078, .012, .55), (1.562, .056 * slim, .086, .010, .9), (1.585, .064 * slim, .088, .006, 1), (1.610, .069, .090, .002, 1), (1.635, .073, .092, .000, 1), (1.660, .075, .094, -.002, 1), (1.690, .0755, .096, -.004, .9), (1.720, .072, .092, -.006, .5), (1.748, .058, .076, -.008, .2), (1.766, .034, .046, -.008, 0), (1.772, .004, .005, -.008, 0)]
    head = pick(head, {1: (0, 2, 4, 6, 8, 10, 12, 13), 2: (0, 3, 7, 10, 13)}.get(lod))
    def face(p, amount): # nose, eye sockets, mouth
        x, y, z = p
        if lod or z < .04 or not amount: return p
        z += .020 * math.exp(-(x / .013) ** 2) * smooth(1.655, 1.612, y) * smooth(1.592, 1.606, y) + .006 * math.exp(-(x / .012) ** 2) * smooth(1.60, 1.65, y) * smooth(1.68, 1.66, y); z -= .007 * math.exp(-((abs(x) - .030) / .014) ** 2) * math.exp(-((y - 1.648) / .013) ** 2); z += .004 * math.exp(-(x / .02) ** 2) * math.exp(-((y - 1.578) / .008) ** 2); return (x, y, z)
    W = [('chest', 'neck', smooth(1.44, 1.50, r[0])) if r[0] < 1.50 else ('neck', 'head', smooth(1.50, 1.55, r[0])) for r in head]
    if lod == 0: # finer round the nose
        A = [math.pi / 2 + a for a in (0, .14, .30, .55, .85, 1.2, 1.6, 2.1, 2.6)]; A = A + [math.pi - a for a in A[::-1]][:-1]; A = [math.pi / 2 + a for a in (0, .12, .26, .45, .75, 1.1, 1.5, 2.0, 2.55, math.pi)] ; A = A + [math.pi - a for a in A[1:-1][::-1]]
        R = [[face((math.cos(a) * x, y, c + math.sin(a) * z * (1 if math.sin(a) > 0 else .98)), f) for a in A] for y, x, z, c, f in head]
    else: R = [g.ring(y, x, z, c, n=nH, sq=2.05) for y, x, z, c, f in head]
    g.grid(R, W, SKIN, closed=True, flip=True, shade=lambda p: .72 + .28 * smooth(1.50, 1.58, p[1]))
    HW = ('head', 'head', 0)
    if lod == 0:
        for s in (1, -1):
            g.grid([[(s * (.030 + math.cos(a) * .0125 * r), 1.648 + math.sin(a) * .0046 * r, .0885 - .0035 * abs(math.cos(a)) * r) for a in (2 * math.pi * j / 8 for j in range(8))] for r in (1, .02)], [HW] * 2, OWN, 0xe9e6e0, closed=True, flip=True); g.grid([[(s * .030 + math.cos(a) * .0056 * r, 1.648 + math.sin(a) * .0047 * r, .0897) for a in (2 * math.pi * j / 8 for j in range(8))] for r in (1, .02)], [HW] * 2, OWN, 0x1d1410, closed=True, flip=True)
            g.grid([[(s * (.014 + .036 * t), 1.6665 + .004 * math.sin(math.pi * min(1, t * 1.3)) + h, .0935 - .013 * t * t) for t in (0, .33, .66, 1)] for h in (0, .0055)], [HW] * 2, HAIR, flip=s < 0) # brows
            g.grid([[(s * (.071 + .010 * math.sin(math.pi * v)), 1.650 + math.cos(a) * .024, -.004 + math.sin(a) * .013) for v in (0, 1)] for a in (math.pi * j / 4 for j in range(5))], [HW] * 5, SKIN, 0xe8c8c0, flip=s > 0)
            g.grid([[(s * (.074 + .006 * r), 1.648 + math.cos(a) * .027 * r, -.006 + math.sin(a) * .015 * r) for a in (2 * math.pi * j / 8 for j in range(8))] for r in (.1, 1)], [HW] * 2, SKIN, 0xe8c8c0, closed=True, flip=s > 0)
        g.grid([[(x, 1.577 + h, .1005 - x * x * 9) for x in (-.021, -.010, 0, .010, .021)] for h in (-.0045, .0035)], [HW] * 2, OWN, 0x8d4a42, flip=True)
    # ---- hair and hats: a shell over the skull, cut to a line round the face
    style = o['hair']; m = {0: 16, 1: 9, 2: 6}[lod]
    def shell(front, side, back, thick, rows, part=HAIR, color=0xffffff, puff=0): # heights of its lower edge in front, at the sides and behind
        R = []
        for i in range(rows):
            t = i / (rows - 1); ring = []
            for j in range(m):
                a = 2 * math.pi * j / m; c, d = math.cos(a), math.sin(a); e = front + (side - front) * smooth(.75, .1, d) if d > 0 else side + (back - side) * smooth(0, .8, -d); y = lerp(e, 1.772 + thick, t ** .8) ; q = max(0, min(1, (y - 1.52) / (1.772 + thick - 1.52))); r = math.sqrt(max(0, 1 - max(0, (y - 1.665) / (.107 + thick)) ** 2)); th = thick * (.55 + .45 * min(1, i / 1.5)) + puff * math.sin(math.pi * q); ring.append((c * (.0765 + th) * r, y, -.004 + d * (.098 + th) * r))
            R.append(ring)
        g.grid(R, [HW] * rows, part, color, closed=True, flip=True, shade=lambda p: .8 + .2 * smooth(1.55, 1.75, p[1]))
    rows = {0: 7, 1: 4, 2: 3}[lod]
    if style == 'short': shell(1.706, 1.660, 1.580, .019, rows, puff=.004)
    elif style == 'beard':
        shell(1.716, 1.662, 1.588, .015, rows, puff=.003)
        if lod < 2: g.grid([[(math.sin(a) * (.066 + e), y - .010 * math.cos(a), .006 + math.cos(a) * (.090 + e)) for a in np.linspace(-1.6, 1.6, 11 if lod == 0 else 5)] for y, e in ((1.602, .001), (1.584, .006), (1.562, .008), (1.543, .001))], [HW] * 4, HAIR, flip=False)
    elif style == 'pony':
        shell(1.708, 1.645, 1.578, .016, rows); q = 7 if lod == 0 else 4; tail = [(1.690, -.100, .016), (1.680, -.135, .026), (1.62, -.155, .030), (1.54, -.150, .027), (1.47, -.140, .018), (1.43, -.135, .004)]; tail = pick(tail, {1: (0, 2, 5), 2: (0, 2, 5)}.get(lod)); g.grid([[(math.cos(a) * r, y, z + math.sin(a) * r) for a in (2 * math.pi * j / q for j in range(q))] for y, z, r in tail], [('head', 'chest', .55 * smooth(1.62, 1.43, y)) for y, _, _ in tail], HAIR, closed=True)
    elif style == 'bun':
        shell(1.710, 1.648, 1.592, .015, rows); q = 9 if lod == 0 else 5; g.grid([[(math.cos(a) * math.sin(b) * .042, 1.735 + math.cos(b) * .038, -.098 + math.sin(a) * math.sin(b) * .040) for a in (2 * math.pi * j / q for j in range(q))] for b in np.linspace(.02, math.pi - .02, 6 if lod == 0 else 4)], [HW] * (6 if lod == 0 else 4), HAIR, closed=True)
    elif style == 'bob': shell(1.702, 1.545, 1.515, .021, rows + (1 if lod == 0 else 0), puff=.012)
    elif style == 'cap':
        shell(1.700, 1.650, 1.590, .006, rows); shell(1.692, 1.688, 1.682, .019, rows, OWN, 0x23324a); n_ = 7 if lod == 0 else 3; arc = np.linspace(-1.05, 1.05, n_); top = [[(math.sin(a) * .088, 1.700 - .004 * math.cos(a), math.cos(a) * .104) for a in arc], [(math.sin(a) * .084, 1.690 - .010 * (1 - math.cos(a)), math.cos(a) * .180 + .002) for a in arc]]
        if lod < 2: g.grid(top, [HW] * 2, OWN, 0x23324a, flip=True); g.grid([[(x, y - .004, z) for x, y, z in r] for r in top], [HW] * 2, OWN, 0x111820)
    # ---- what makes the clothes: hood, lapels, collar, bags
    C = ('chest', 'chest', 0)
    def box(x, y, z, w, h, d, W, color, r=.18, part=OWN):
        q = 12 if lod == 0 else 6; rows_ = ((0, .80), (.12, 1), (.88, 1), (1, .80)) if lod == 0 else ((0, 1), (1, 1)); R = [[(x + math.copysign(abs(math.cos(a)) ** .45, math.cos(a)) * w / 2 * e, y + h * t, z + math.copysign(abs(math.sin(a)) ** .45, math.sin(a)) * d / 2 * e) for a in (2 * math.pi * (j + .5) / q for j in range(q))] for t, e in rows_]; c = lambda t, i: [[(x, y + h * t, z)] * q]; g.grid(c(0, 0) + R + c(1, 1), [W] * (len(R) + 2), part, color, closed=True, flip=True)
    def front(x, y): a = at(y); q = 2.5 if y > 1.2 else 2.25; return a[3] + (a[2] + loose) * max(0, 1 - (abs(x) / (a[1] + loose)) ** q) ** (1 / q) + .007
    if lod < 2:
        if o['top'] == 'hoodie': g.grid([[(math.cos(a) * r * 1.15, y - .02 * math.sin(a), -.030 + math.sin(a) * r) for a in (2 * math.pi * j / nT for j in range(nT))] for y, r in ((1.425, .098), (1.455, .108), (1.485, .098), (1.500, .080), (1.480, .066))], [C] * 5, TOP, 0xe4e4e4, closed=True, flip=True)
        else: g.grid([[(math.cos(a) * r, y + .012 * -math.sin(a), -.016 + math.sin(a) * r * 1.02) for a in (2 * math.pi * j / nT for j in range(nT))] for y, r in ((1.452, .078 * k), (1.492, .066 * k), (1.488, .060 * k))], [C, ('chest', 'neck', .5), ('chest', 'neck', .5)], TOP, 0xf2f2f2, closed=True, flip=True)
        if o['top'] in ('jacket', 'coat') and lod == 0: # the front stands open over a shirt
            ys = np.linspace(1.02, 1.445, 11); g.grid([[(x * (y - .98) / .465 * .062, y, front(x * (y - .98) / .465 * .062, y)) for x in (-1, -.5, 0, .5, 1)] for y in ys], [torso_w(y) for y in ys], OWN, 0xe6e3dc if o['top'] == 'jacket' else 0x6c5a4c)
            g.grid([[(e, y, front(e, y) + .001) for e in (-.0025, .0025)] for y in (.86, .94, 1.02)], [torso_w(y) for y in (.86, .94, 1.02)], OWN, 0x15161a, flip=True)
    if o['bag'] == 'pack': box(0, 1.08, -.185, .29, .36, .145, C, 0x3c4a3a); [g.grid([[(s * (.098 + .012 * smooth(1.2, 1.4, y) * -1) + e, y, front(s * .098 + e, y) + .004) for e in (-.018, .018)] for y in np.linspace(1.08, 1.43, 9)], [torso_w(y) for y in np.linspace(1.08, 1.43, 9)], OWN, 0x2a3329) for s in (1, -1) if lod == 0]
    elif o['bag'] == 'tote': box(-.295, .56, .01, .055, .26, .27, ('handR', 'handR', 0), 0x9c7b52); [g.grid([[(-.283 + e, .80 + .05 * math.sin(math.pi * t), -.07 + .16 * t) for e in (-.006, .006)] for t in np.linspace(0, 1, 6)], [('handR', 'handR', 0)] * 6, OWN, 0x5c452c) for _ in (0,) if lod == 0]
    elif o['bag'] == 'shoulder':
        box(-(hip + .075), .86, .02, .085, .17, .235, ('hips', 'hips', 0), 0x5a2f24)
        if lod == 0:
            pts_ = [(-(hip + .07), 1.02, .10), (-.13, 1.15, .135 + o['bust']), (-.02, 1.28, .145 + o['bust'] * 1.3), (.075, 1.41, .085), (.095, 1.462, -.015), (.05, 1.38, -.115), (-.05, 1.24, -.130), (-.14, 1.10, -.115), (-(hip + .07), 1.02, -.07)]; g.grid([[(x - .010, y + .008, z), (x + .010, y - .008, z)] for x, y, z in [(p[0], p[1], p[2] + math.copysign(loose, p[2])) for p in pts_]], [torso_w(p[1]) for p in pts_], OWN, 0x3f2018, flip=True); g.grid([[(x + .010, y - .008, z), (x - .010, y + .008, z)] for x, y, z in [(p[0], p[1], p[2] + math.copysign(loose, p[2])) for p in pts_]], [torso_w(p[1]) for p in pts_], OWN, 0x3f2018, flip=True)
    return g

# ------------------------------------------------------------------ movement
RX = lambda a: Matrix.Rotation(a, 3, 'X'); RY = lambda a: Matrix.Rotation(a, 3, 'Z'); RZ = lambda a: Matrix.Rotation(-a, 3, 'Y') # game axes in Blender's space
L1 = np.linalg.norm((P0['thighL'] - P0['shinL'])[1:]); L2 = np.linalg.norm((P0['shinL'] - P0['footL'])[1:]); ANK = .085; HEEL, BALL = -.062, .118
def leg(hip, ank): # hip and ankle as (y, z): angles of thigh and shin from the vertical, the knee ahead
    dy, dz = hip[0] - ank[0], ank[1] - hip[1]; d = min(math.hypot(dy, dz), (L1 + L2) * .9985); base = math.atan2(dz, dy); a = math.acos(max(-1, min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))); b = math.acos(max(-1, min(1, (L2 * L2 + d * d - L1 * L1) / (2 * L2 * d)))); return base + a, base - b
T1 = math.atan2(P0['shinL'][2] - P0['thighL'][2], P0['thighL'][1] - P0['shinL'][1]); T2 = math.atan2(P0['footL'][2] - P0['shinL'][2], P0['shinL'][1] - P0['footL'][1]) # the same angles at rest
def rolled(c, pitch): # place of the ankle when the foot, flat at z = c, tips over its heel (pitch > 0) or ball
    piv = HEEL if pitch > 0 else BALL; y, z = ANK - .0, -piv; co, si = math.cos(pitch), math.sin(pitch); return (y * co - z * si if pitch > 0 else y * co - z * si, c + piv + z * co + y * si * -1 if False else c + piv + z * co - y * si)

def gait(t, run):
    """one leg at phase t: heel strikes at 0. Returns ankle (y, z), pitch of the foot, bend of the toes"""
    v, T, st, c0, off, lift = (4.2, 2 / 3, .32, .30, -.95, .30) if run else (1.35, 16 / 15, .60, .375, -.85, .055); t %= 1; c1 = c0 - v * T * st
    if t < st:
        q = t / st; c = c0 - v * T * t; p = (lerp(.10, 0, smooth(0, .18, q)) if run else lerp(.34, 0, smooth(0, .20, q))) + off * smooth(.42 if not run else .35, 1, q) ** 1.35; y, z = rolled(c, p); return y, z, p, -p * .75 if p < 0 else 0
    q = (t - st) / (1 - st); y0, z0 = rolled(c1, off); p1 = .10 if run else .34; y1, z1 = rolled(c0, p1); e = smooth(0, 1, q) * .75 + q * .25; z = lerp(z0, z1, e); y = lerp(y0, y1, q) + lift * math.sin(math.pi * q ** (.75 if run else .8)) * (1 - .35 * q); return y, z, lerp(off, p1, smooth(0, .85, q)) - (.35 if run else 0) * math.sin(math.pi * min(1, q * 1.4)), .0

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

def animate(arm):
    arm.animation_data_create(); rest = {b.name: b.matrix_local.to_3x3() for b in arm.data.bones}; made = []
    for name, frames, step in (('idle', 120, 4), ('walk', 32, 1), ('run', 20, 1)):
        act = bpy.data.actions.new(name); arm.animation_data.action = act; last = {}
        for f in range(0, frames + 1, step):
            R, shift = pose(name, f / frames)
            for b in ORDER:
                pb = arm.pose.bones[b]; pb.rotation_mode = 'QUATERNION'; q = (rest[b].inverted() @ R[b] @ rest[b]).to_quaternion()
                if b in last and last[b].dot(q) < 0: q.negate()
                last[b] = q; pb.rotation_quaternion = q; pb.keyframe_insert('rotation_quaternion', frame=f)
                if b == 'hips': pb.location = rest[b].inverted() @ shift; pb.keyframe_insert('location', frame=f)
        made.append(act)
    for act in made: tr = arm.animation_data.nla_tracks.new(); tr.name = act.name; tr.strips.new(act.name, 0, act)
    arm.animation_data.action = None; return made

# ------------------------------------------------------------------ to Blender
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); sc = bpy.context.scene; sc.render.fps = 30
data = bpy.data.armatures.new('people'); arm = bpy.data.objects.new('people', data); sc.collection.objects.link(arm); bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT'); kids = {b: [k for k, v in BONES.items() if v[1] == b] for b in BONES}
for b, (p, par) in BONES.items():
    e = data.edit_bones.new(b); e.head = B(*p); nxt = {'hips': 'spine', 'spine': 'chest', 'chest': 'neck'}.get(b) or (kids[b][0] if kids[b] else None); e.tail = B(*(TIPS.get(b) or BONES[nxt][0])); e.roll = 0
    if par: e.parent = data.edit_bones[par]
bpy.ops.object.mode_set(mode='OBJECT'); objects = {}
for name, o in PEOPLE.items():
    for lod in range(3):
        g = make(o, lod); me = bpy.data.meshes.new(f'{name}_{lod}'); me.from_pydata([B(*p) for p in g.p], [], g.f); uv = me.uv_layers.new(name='UVMap'); col = me.color_attributes.new('Color', 'BYTE_COLOR', 'POINT')
        for l in me.loops: uv.data[l.index].uv = (g.u[l.vertex_index], .5)
        for i, c in enumerate(g.c): col.data[i].color = (*c, 1)
        me.shade_smooth(); me.normals_split_custom_set_from_vertices([B(*n).normalized() if np.linalg.norm(n) > 0 else Vector((0, 0, 1)) for n in g.n]); me.color_attributes.active_color = col
        ob = bpy.data.objects.new(f'{name}_{lod}', me); sc.collection.objects.link(ob); vg = {b: ob.vertex_groups.new(name=b) for b in ORDER}
        for i, (a, b, t) in enumerate(g.w):
            if t < .999: vg[a].add([i], 1 - t, 'ADD')
            if t > .001: vg[b].add([i], t, 'ADD')
        ob.parent = arm; ob.modifiers.new('rig', 'ARMATURE').object = arm; objects[ob.name] = ob; print('PERSON', name, lod, 'tris', len(g.f), 'verts', len(g.p))
if PREVIEW is None: animate(arm)
out = os.path.join(ROOT, 'assets', 'life'); os.makedirs(out, exist_ok=True)
if PREVIEW is None: bpy.ops.export_scene.gltf(filepath=os.path.join(out, 'people.glb'), export_format='GLB', export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True, export_yup=True, export_animations=True, export_animation_mode='NLA_TRACKS', export_skins=True, export_def_bones=False, export_optimize_animation_size=False, export_draco_mesh_compression_enable=True, export_draco_position_quantization=13, export_draco_texcoord_quantization=8, export_draco_normal_quantization=9)
if PREVIEW is None: print('WROTE', os.path.getsize(os.path.join(out, 'people.glb')))

def preview(folder):
    os.makedirs(folder, exist_ok=True); sc.render.engine = 'CYCLES'; sc.cycles.samples = 8; sc.cycles.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = 1000, 520; sc.view_settings.view_transform = 'AgX'; show = set(argv[argv.index('--views') + 1].split(',')) if '--views' in argv else {'front', 'faces', 'walk', 'run'}
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.6, .7, .85, 1); s = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); s.data.energy = 3; s.rotation_euler = (.8, .2, .7); sc.collection.objects.link(s); bpy.ops.mesh.primitive_plane_add(size=60); cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 55
    DRESS = {SKIN: [0xe8b48c, 0xc98d63, 0x8a5a3c, 0xf0c6a4, 0xe0b090, 0x9c6a48], HAIR: [0x3a2418, 0x1a1412, 0x120e0c, 0x5a3a20, 0x9a948c, 0x15100d], TOP: [0xc7d3dc, 0x3b4654, 0xb8433a, 0x6a7a5c, 0x8c6d4a, 0xe8e2d2], LOW: [0x2d3b52, 0x4a4238, 0x22242a, 0x2a2c30, 0x33302e, 0x7a7566]}
    for ob in objects.values(): ob.hide_render = True
    def dress(ob, i):
        me = ob.data; c = me.color_attributes['Color']; uv = me.uv_layers[0].data; part = {}
        for l in me.loops: part[l.vertex_index] = int(uv[l.index].uv[0] * 8)
        cc = me.color_attributes.new('D', 'FLOAT_COLOR', 'POINT')
        for v in range(len(me.vertices)): b = c.data[v].color; t = lin(DRESS[part[v]][i]) if part.get(v, 4) in DRESS else (1, 1, 1); cc.data[v].color = (b[0] * t[0], b[1] * t[1], b[2] * t[2], 1)
        m = bpy.data.materials.new('m'); m.use_nodes = True; n = m.node_tree.nodes.new('ShaderNodeVertexColor'); n.layer_name = 'D'; m.node_tree.links.new(n.outputs[0], m.node_tree.nodes['Principled BSDF'].inputs[0]); m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = .75; me.materials.append(m)
    def frozen(kind, t, names, at): # copies of people in one pose
        R, shift = pose(kind, t); rest = {b.name: b.matrix_local.to_3x3() for b in arm.data.bones}
        for b in ORDER: pb = arm.pose.bones[b]; pb.rotation_quaternion = (rest[b].inverted() @ R[b] @ rest[b]).to_quaternion(); pb.location = (rest[b].inverted() @ shift) if b == 'hips' else (0, 0, 0)
        bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); res = []
        for nm, x, turn in zip(names, at, [0] * 9): e = objects[nm].evaluated_get(dg); me = bpy.data.meshes.new_from_object(e); q = bpy.data.objects.new('f', me); q.location = (x[0], x[1], 0); q.rotation_euler = (0, 0, x[2]); sc.collection.objects.link(q); res.append(q)
        return res
    for i, nm in enumerate(PEOPLE):
        for l in range(3): dress(objects[f'{nm}_{l}'], i)
    def shoot(file, eye, to, obs):
        if file in show: cam.location = eye; cam.rotation_euler = (Vector(to) - Vector(eye)).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = os.path.join(folder, file + '.png'); bpy.ops.render.render(write_still=True)
        for q in obs: bpy.data.objects.remove(q)
    N = list(PEOPLE); shoot('front', (1.2, -6.2, 1.5), (0, 0, .88), frozen('idle', .1, [f'{n}_0' for n in N], [((i - 2.5) * .8, 0, .35) for i in range(6)])); shoot('back', (1.2, -6.2, 1.5), (0, 0, .88), frozen('walk', .1, [f'{n}_0' for n in N], [((i - 2.5) * .8, 0, 2.6) for i in range(6)])); shoot('faces', (.3, -2.6, 1.66), (0, 0, 1.52), frozen('idle', .1, [f'{n}_0' for n in N], [((i - 2.5) * .42, 0, .3) for i in range(6)])); shoot('lods', (1.2, -6.2, 1.5), (0, 0, .88), frozen('walk', .1, [f'{n}_{l}' for n in N[:4] for l in (1, 2)], [((i - 3.5) * .62, 0, .5) for i in range(8)]))
    for kind in ('walk', 'run'): obs = []; [obs.extend(frozen(kind, i / 8, ['bram_0' if i % 2 else 'farid_0'], [((i - 3.5) * .72, 0, math.pi / 2)])) for i in range(8)]; shoot(kind, (0, -7.4, 1.0), (0, 0, .82), obs)
if PREVIEW: preview(PREVIEW)
