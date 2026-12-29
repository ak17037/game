# What the buildings and props of the city kit are put together from. Game space: +x runs along
# the street, +z faces it, y is up, metres. A face is given from outside: lower left, lower
# right, upper right, upper left.
#
# Every vertex says where its surface comes from (second texture coordinate, see TRIM in
# src/render/scenery/trimKit.js): u = tint + 2 * code, v = seed.
#   code 0      the cell of the trim sheet its first coordinate points at
#   code 1      a shop sign: the game moves it to another one for each building; seed tells apart
#               the signs of one building
#   code 2..9   a wall: scan layer code - 2, laid on by its place in the building
#   code 10..12 a glass facade: first coordinate = bays and floors / 64
#   tint        1 = takes the colour of the house
#   seed        >= 1: a window that is lit in some houses at night; 0.3 always lit; 0.4 a lamp
# Vertex colour: rgb paint, alpha the share of ambient light that gets there.
import math, random
from ck_textures import CELLS, SIZE

STUCCO, BRICK, PANEL, STEEL, PLANKS, TILES, SLATE, PAVING = range(2, 10); FACADE = {'glassA': 10, 'glassB': 11, 'ribbon': 12}
BASE = {STUCCO: 0xe4e2dd, BRICK: 0xc3a596, PANEL: 0xd3d3cf, STEEL: 0xcfd3d5, PLANKS: 0xa37d55, TILES: 0xc9c4c0, SLATE: 0xb4b7ba, PAVING: 0xd0ccc4}
ROOF = dict(red=0x9a4a30, brown=0x5e4334, dark=0x3b3f45, slate=0x59626b, sand=0xb98a5c, green=0x3f5a48, grey=0x8b8d8e, light=0xb9bbbb)
WHITE, STONE, IRON, ZINC = 0xffffff, 0xd9d6cf, 0x2b2f33, 0x8d9397
_lin = {}
def lin(h):
    if h not in _lin: _lin[h] = [((v / 255 + .055) / 1.055) ** 2.4 if v > 10 else v / 255 / 12.92 for v in ((h >> 16) & 255, (h >> 8) & 255, h & 255)]
    return _lin[h]
def cell(name, sub=(0, 0, 1, 1), inset=2.0):  # sub: x0, y0, x1, y1 as shares, y from below
    x, y, w, h = CELLS[name]; x, y, w, h = x + inset, y + inset, w - 2 * inset, h - 2 * inset; return ((x + w * sub[0]) / SIZE, (y + h * (1 - sub[1])) / SIZE, (x + w * sub[2]) / SIZE, (y + h * (1 - sub[3])) / SIZE)
def sub3(a, b): return (a[0] - b[0], a[1] - b[1], a[2] - b[2])
def cross(a, b): return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
def unit(v): l = math.sqrt(sum(c * c for c in v)) or 1; return tuple(c / l for c in v)

class Mesh:
    def __init__(s, lod=0): s.lod = lod; s.p, s.n, s.u, s.v, s.c, s.f = [], [], [], [], [], []; s.at(); s.R = random.Random(1); s.k = 0
    def at(s, x=0, y=0, z=0, yaw=0): s.o = (x, y, z); s.cs, s.sn = math.cos(yaw), math.sin(yaw); return s
    def vert(s, p, n, uv, col, tint, code, seed, ao):
        x, y, z = p; s.p.append((x * s.cs + z * s.sn + s.o[0], y + s.o[1], -x * s.sn + z * s.cs + s.o[2])); s.n.append((n[0] * s.cs + n[2] * s.sn, n[1], -n[0] * s.sn + n[2] * s.cs)); s.u.append(uv); s.v.append((tint + 2 * code, seed)); s.c.append((*lin(col), max(0, min(1, ao)))); return len(s.p) - 1
    # any flat piece; uv: rect of the sheet (u0, v0, u1, v1) or one pair for each corner
    def quad(s, a, b, c, d, uv='paint', col=WHITE, tint=0, code=0, seed=0, ao=1, nrm=None):
        n = nrm or unit(cross(sub3(b, a), sub3(d, a))); 
        if n == (0, 0, 0): n = unit(cross(sub3(c, b), sub3(d, b)))
        if isinstance(uv, str): uv = cell(uv, (.1, .1, .9, .9)) if uv in ('paint', 'metal', 'dark', 'glow') else cell(uv)
        if code >= 2 and code < 10: x = (code - 2) / 8; uv = [(x + .03, .02), (x + .095, .02), (x + .095, .1), (x + .03, .1)]
        elif len(uv) == 4 and not isinstance(uv[0], tuple): uv = [(uv[0], uv[1]), (uv[2], uv[1]), (uv[2], uv[3]), (uv[0], uv[3])]
        ao = ao if isinstance(ao, (tuple, list)) else (ao,) * 4; N = nrm if isinstance(nrm, list) else [n] * 4
        s.f.append(tuple(s.vert(p, m, t, col, tint, code, seed, k) for p, m, t, k in zip((a, b, c, d), N, uv, ao)))
    def tri(s, a, b, c, uv='paint', col=WHITE, tint=0, code=0, ao=1):
        n = unit(cross(sub3(b, a), sub3(c, a))); r = cell(uv, (.1, .1, .9, .9)) if code < 2 else ((code - 2) / 8 + .03, .02, (code - 2) / 8 + .095, .1); s.f.append(tuple(s.vert(p, n, t, col, tint, code, 0, ao) for p, t in zip((a, b, c), ((r[0], r[1]), (r[2], r[1]), (r[2], r[3])))))
    # box over y, centred on x, z; faces: any of f(ront) b(ack) l r t(op) u(nder)
    def box(s, x, y, z, w, h, d, faces='fblrt', uv='paint', col=WHITE, tint=0, code=0, ao=(.85, 1), seed=0):
        a, b, c, e, t = x - w / 2, x + w / 2, z - d / 2, z + d / 2, y + h; lo, hi = ao; k = dict(uv=uv, col=col, tint=tint, code=code, seed=seed); A = (lo, lo, hi, hi)
        if 'f' in faces: s.quad((a, y, e), (b, y, e), (b, t, e), (a, t, e), ao=A, **k)
        if 'b' in faces: s.quad((b, y, c), (a, y, c), (a, t, c), (b, t, c), ao=A, **k)
        if 'r' in faces: s.quad((b, y, e), (b, y, c), (b, t, c), (b, t, e), ao=A, **k)
        if 'l' in faces: s.quad((a, y, c), (a, y, e), (a, t, e), (a, t, c), ao=A, **k)
        if 't' in faces: s.quad((a, t, e), (b, t, e), (b, t, c), (a, t, c), ao=hi, **k)
        if 'u' in faces: s.quad((a, y, c), (b, y, c), (b, y, e), (a, y, e), ao=lo * .7, **k)
    # round bar or cone through points; radii one per point
    def tube(s, pts, radii, n=8, uv='paint', col=WHITE, tint=0, code=0, cap='', ao=1, seed=0):
        r = cell(uv, (.1, .1, .9, .9)) if uv in ('paint', 'metal', 'dark', 'glow') else cell(uv); rings = []; ref = None; ao = ao if isinstance(ao, (list, tuple)) else (ao,) * len(pts)
        for i, p in enumerate(pts):
            d = unit(sub3(pts[min(len(pts) - 1, i + 1)], pts[max(0, i - 1)])); ref = ref or ((1, 0, 0) if abs(d[0]) < .9 else (0, 0, 1)); k = sum(a * b for a, b in zip(ref, d)); a = unit(tuple(q - k * w for q, w in zip(ref, d))); ref = a; rings.append((p, a, cross(d, a), radii[i]))
        def pt(q, e): p, a, b, rad = rings[q]; t = e / n * 2 * math.pi; o = tuple(x * math.cos(t) + y * math.sin(t) for x, y in zip(a, b)); return tuple(c + w * rad for c, w in zip(p, o)), o
        for q in range(len(pts) - 1):
            for e in range(n):
                (A, na), (B, nb), (C, nc), (D, nd) = pt(q, e), pt(q, e + 1), pt(q + 1, e + 1), pt(q + 1, e); u0, u1 = r[0] + (r[2] - r[0]) * e / n, r[0] + (r[2] - r[0]) * (e + 1) / n
                s.f.append(tuple(s.vert(*z, col, tint, code, seed, k) for z, k in (((A, na, (u0, r[1])), ao[q]), ((B, nb, (u1, r[1])), ao[q]), ((C, nc, (u1, r[3])), ao[q + 1]), ((D, nd, (u0, r[3])), ao[q + 1]))))
        for q, on in ((0, 's'), (len(pts) - 1, 'e')):
            if on in cap:
                d = unit(sub3(pts[1], pts[0])) if q == 0 else unit(sub3(pts[-1], pts[-2])); d = tuple(-c for c in d) if q == 0 else d; um = ((r[0] + r[2]) / 2, (r[1] + r[3]) / 2); ring = [pt(q, e)[0] for e in range(n)]; ring = ring[::-1] if q == 0 else ring
                s.f.append(tuple(s.vert(p, d, um, col, tint, code, seed, ao[q]) for p in ring))
    def pole(s, x, z, y0, y1, r0, r1, n=8, **k): s.tube([(x, y0, z), (x, y1, z)], [r0, r1], n, **k)
    @property
    def tris(s): return sum(len(f) - 2 for f in s.f)

class Face:
    """the outside of a wall from (ax, az) to (bx, bz), seen left to right"""
    def __init__(s, M, ax, az, bx, bz): s.M, s.a = M, (ax, az); s.L = math.hypot(bx - ax, bz - az); s.ux, s.uz = (bx - ax) / s.L, (bz - az) / s.L
    def P(s, t, y, o=0): return (s.a[0] + s.ux * t - s.uz * o, y, s.a[1] + s.uz * t + s.ux * o)
    def flat(s, t0, t1, y0, y1, o=0, **k): s.M.quad(s.P(t0, y0, o), s.P(t1, y0, o), s.P(t1, y1, o), s.P(t0, y1, o), **k)
    # box standing out of the wall from o0 to o1
    def block(s, t0, t1, y0, y1, o1, o0=0, under=True, top=True, ends=True, ao=(.85, 1), **k):
        lo, hi = ao; A = (lo, lo, hi, hi); s.flat(t0, t1, y0, y1, o1, ao=A, **k); P, q = s.P, s.M.quad
        if ends: q(P(t0, y0, o0), P(t0, y0, o1), P(t0, y1, o1), P(t0, y1, o0), ao=A, **k); q(P(t1, y0, o1), P(t1, y0, o0), P(t1, y1, o0), P(t1, y1, o1), ao=A, **k)
        if top: q(P(t0, y1, o1), P(t1, y1, o1), P(t1, y1, o0), P(t0, y1, o0), ao=hi, **k)
        if under: q(P(t0, y0, o0), P(t1, y0, o0), P(t1, y0, o1), P(t0, y0, o1), ao=lo * .6, **k)
    # a moulding: steps of (out, height), from below; mitred at the corners when ext
    def mould(s, y, steps, ext=True, t0=0, t1=None, **k):
        t1 = s.L if t1 is None else t1; e = 1 if ext else 0
        for (o0, y0), (o1, y1) in zip(steps, steps[1:]): s.M.quad(s.P(t0 - o0 * e, y + y0, o0), s.P(t1 + o0 * e, y + y0, o0), s.P(t1 + o1 * e, y + y1, o1), s.P(t0 - o1 * e, y + y1, o1), ao=.72 if o1 > o0 and abs(y1 - y0) < .05 else 1, **k)
    # hole with what stands in it. t: middle; y: sill. trim: colour of sill and head, None for none
    def window(s, t, y, w, h, uv, seed=0, deep=.16, sill=STONE, head=0, shutter=None, frame=None, uvsub=(0, 0, 1, 1), col=WHITE, tint=0):
        M, t0, t1, y1 = s.M, t - w / 2, t + w / 2, y + h; r = cell(uv, uvsub)
        if M.lod:
            s.flat(t0, t1, y, y1, .035, uv=r, seed=seed, col=col, ao=.92)
            if shutter is not None: [s.flat(a, a + w * .42, y, y1, .035, uv='shutter', col=shutter) for a in (t0 - w * .42 - .04, t1 + .04)]
            if sill is not None: s.flat(t0 - .07, t1 + .07, y - .11, y, .05, col=sill)
            return
        P, q = s.P, M.quad; rk = dict(uv='paint', col=frame or 0xd8d5cd, tint=0 if frame else .7, ao=(.55, .8, .8, .55))
        q(P(t0, y, 0), P(t0, y, -deep), P(t0, y1, -deep), P(t0, y1, 0), **{**rk, 'ao': (.8, .5, .5, .8)}); q(P(t1, y, -deep), P(t1, y, 0), P(t1, y1, 0), P(t1, y1, -deep), **{**rk, 'ao': (.5, .8, .8, .5)}); q(P(t0, y1, -deep), P(t1, y1, -deep), P(t1, y1, 0), P(t0, y1, 0), **{**rk, 'ao': .45}); q(P(t0, y, 0), P(t1, y, 0), P(t1, y, -deep), P(t0, y, -deep), **{**rk, 'ao': .85})
        s.flat(t0, t1, y, y1, -deep, uv=r, seed=seed, col=col, tint=tint, ao=(.9, .9, .72, .72))
        if sill is not None: s.block(t0 - .07, t1 + .07, y - .09, y, .09, col=sill)
        if head: s.block(t0 - .10, t1 + .10, y1, y1 + head, .05, col=sill or STONE)
        if shutter is not None:
            for a in (t0 - w * .42 - .05, t1 + .05): s.block(a, a + w * .42, y - .02, y1 + .02, .05, uv='shutter', col=shutter, top=True, under=False)
    # wall of a bay with its opening cut out
    def around(s, t0, t1, y0, y1, hole, code, col, tint, ao=(1, 1)):
        k = dict(code=code, col=col, tint=tint); f = lambda y: ao[0] + (ao[1] - ao[0]) * (y - y0) / (y1 - y0)
        g = lambda a, b, c, d: b - a > .01 and d - c > .01 and s.flat(a, b, c, d, ao=(f(c), f(c), f(d), f(d)), **k)
        if hole is None or s.M.lod: g(t0, t1, y0, y1); return
        a, b, c, d = hole; g(t0, a, y0, y1); g(b, t1, y0, y1); g(a, b, y0, c); g(a, b, d, y1)

# windows by name: cell, width, height, height of the sill
KIND = dict(win=('win', 1.42, 1.62, .74), blind=('winBlind', 1.62, 1.6, .78), sash=('sash', 1.40, 1.72, .72), wide=('wide', 2.35, 1.6, .74), chalet=('chalet', 1.36, 1.42, .82), office=('office', 1.7, 2.0, .75), balcony=('balcony', 1.72, 2.28, .06), slim=('win', 1.0, 1.35, 1.0))

def storeys(M, sides, y, floors, fh, bay, code, pick, tint=1, col=None, foot=True, eaves=True, sill=STONE, head=0, shutter=None, deep=.16, skirt=2.6, skirtcol=0x8a867e):
    """walls of a storeyed block. sides: [(name, Face)]; pick(name, floor, bay, bays) -> name in KIND, or None"""
    col = BASE[code] if col is None else col
    for name, F in sides:
        nb = max(1, round(F.L / bay)); bw = F.L / nb
        if M.lod: F.flat(0, F.L, y, y + floors * fh, code=code, col=col, tint=tint, ao=(.8, .8, .92, .92))
        for f in range(floors):
            for b in range(nb):
                w = pick(name, f, b, nb); y0 = y + f * fh; t0 = b * bw; hole = None
                if w:
                    uv, ww, hh, ys = KIND[w] if isinstance(w, str) else w; ww = min(ww, bw - .25); hh = min(hh, fh - ys - .2); M.k += 1; t = t0 + bw / 2; hole = (t - ww / 2, t + ww / 2, y0 + ys, y0 + ys + hh)
                    F.window(t, y0 + ys, ww, hh, uv, seed=1 + (M.k * 7) % 23, deep=deep, sill=None if ys < .2 else sill, head=head, shutter=shutter if w != 'wide' else None)
                if not M.lod: F.around(t0, t0 + bw, y0, y0 + fh, hole, code, col, tint, (.74 if f == 0 and foot else 1, .84 if f == floors - 1 and eaves else 1))
        if foot:
            F.flat(0, F.L, y - skirt, y, code=PANEL, col=skirtcol, ao=(.4, .4, .7, .7))
            if not M.lod: F.block(-.05, F.L + .05, y - .3, y + .32, .05, code=PANEL, col=skirtcol, under=False, ao=(.5, .85))

def rect(M, x, z, w, d): a, b, c, e = x - w / 2, x + w / 2, z - d / 2, z + d / 2; return [('front', Face(M, a, e, b, e)), ('right', Face(M, b, e, b, c)), ('back', Face(M, b, c, a, c)), ('left', Face(M, a, c, a, e))]
def only(sides, names): return [q for q in sides if q[0] in names]

def flat_roof(M, x, z, w, d, y, parapet=.7, col=0xdedbd4, tint=.6, plant=1, floor=0x8b8d8e):
    M.quad((x - w / 2, y + .02, z + d / 2), (x + w / 2, y + .02, z + d / 2), (x + w / 2, y + .02, z - d / 2), (x - w / 2, y + .02, z - d / 2), code=PANEL, col=floor, ao=.92)
    for _, F in rect(M, x, z, w, d): F.flat(0, F.L, y, y + parapet, code=STUCCO, col=col, tint=tint)
    if M.lod:
        if plant: M.box(x - w * .2, y, z - d * .15, w * .2, 2.3, d * .26, col=0xb5b7b8)
        return
    for _, F in rect(M, x, z, w, d): F.mould(y + parapet, [(0, -.16), (.09, -.12), (.09, .05), (-.30, .08), (-.30, -.05)], col=col, tint=tint * .5); 
    for _, F in rect(M, x, z, w - .6, d - .6): M.quad(F.P(F.L, y + .02), F.P(0, y + .02), F.P(0, y + parapet + .05), F.P(F.L, y + parapet + .05), col=col, tint=tint * .5, ao=(.55, .55, .8, .8))
    if plant:
        sx, sz, sw, sd = x - w * .2, z - d * .15, max(2.4, w * .17), max(2.6, d * .24)  # stair head with its door
        for n, F in rect(M, sx, sz, sw, sd): F.flat(0, F.L, y, y + 2.4, code=STUCCO, col=col, tint=tint, ao=(.7, .7, 1, 1)); F.mould(y + 2.4, [(0, -.1), (.12, -.1), (.12, .06), (-sd / 2, .06)], col=STONE); n == 'front' and F.flat(sw / 2 - .45, sw / 2 + .45, y + .05, y + 2.05, .02, uv='door', col=0x9aa3a6)
        air_unit(M, x + w * .18, y, z - d * .2, 1.9, 1.35, 1.3); air_unit(M, x + w * .30, y, z + d * .1, 1.3, 1.0, 1.0); a, b = x + w * .18 - .95, sx + sw / 2
        if a - b > .6: M.box((a + b) / 2, y + .35, z - d * .2, a - b, .42, .5, 'fbtu', 'metal', 0xb9bdbf)
        M.pole(x - w * .2, z - d * .15, y + 2.4, y + 5.2, .035, .02, 5, col=0x55595c); [M.box(x - w * .2, y + 4.1 + i * .35, z - d * .15, .9 - i * .2, .03, .03, 'fbtu', col=0x55595c) for i in range(1)]
        for i in range(3): px = x + w * (.05 + .12 * i); pz = z + d * .32; M.tube([(px, y, pz), (px, y + .6, pz), (px + .16, y + .72, pz)], [.06, .06, .06], 6, col=0x777c7e)

def air_unit(M, x, y, z, w, h, d):
    for i in (-1, 1): M.box(x + i * w * .36, y, z, .1, .16, d, 'fblr', col=0x44494c)
    M.box(x, y + .16, z, w, h, d, 'fblrt', 'metal', 0xc3c7c9); y1 = y + .16
    M.quad((x - w * .42, y1 + h * .15, z + d / 2 + .012), (x + w * .42, y1 + h * .15, z + d / 2 + .012), (x + w * .42, y1 + h * .85, z + d / 2 + .012), (x - w * .42, y1 + h * .85, z + d / 2 + .012), uv='vent'); M.pole(x, z, y1 + h, y1 + h + .14, d * .36, d * .36, 10, uv='metal', col=0x9da2a4, cap='e'); M.pole(x, z, y1 + h + .13, y1 + h + .15, d * .3, d * .3, 10, uv='dark', cap='e')

def aircon(F, t, y):
    if F.M.lod: F.flat(t - .42, t + .42, y, y + .6, .3, uv='aircon'); return
    F.block(t - .43, t + .43, y, y + .60, .34, .08, col=0xdcddd9); F.flat(t - .41, t + .41, y + .02, y + .58, .345, uv='aircon')
    for i in (-.3, .3): F.block(t + i - .02, t + i + .02, y - .05, y, .36, col=ZINC); F.M.quad(F.P(t + i, y - .05, .3), F.P(t + i, y - .4, 0), F.P(t + i, y - .34, 0), F.P(t + i, y - .05, .36), col=ZINC)
def wall_lamp(F, t, y): F.block(t - .05, t + .05, y + .1, y + .16, .2, col=IRON); F.block(t - .08, t + .08, y - .14, y + .1, .24, .08, uv='glow', seed=.4, col=0xfff0d0); F.block(t - .1, t + .1, y + .1, y + .14, .27, .05, col=IRON)
def downpipe(F, t, y0, y1, col=0x7f8588): F.M.tube([F.P(t, y0, .1), F.P(t, y1 - .3, .1), F.P(t, y1, .32)], [.05, .05, .05], 6, col=col); [F.block(t - .08, t + .08, y0 + (y1 - y0) * k, y0 + (y1 - y0) * k + .05, .16, col=col) for k in (.2, .6)]

def rail(M, a, b, y, h=1.0, gap=.13, col=IRON, posts=1.4):
    """bars between two points (x, z) at one height"""
    F = Face(M, *a, *b); L = F.L
    if M.lod: 
        for y0, y1 in ((h - .07, h), (.08, .13)): F.flat(0, L, y + y0, y + y1, .02, col=col)
        return
    for y0, y1, o in ((h - .05, h, .028), (.08, .11, .015)): F.block(0, L, y + y0, y + y1, o, -o, col=col)
    n = max(1, round(L / gap)); m = max(1, round(posts / gap))
    for k in range(n + 1): r = .022 if k % m == 0 or k == n else .008; F.block(L * k / n - r, L * k / n + r, y, y + h - .05, r, -r, col=col, top=False, under=False); F.flat(L * k / n - r, L * k / n + r, y, y + h - .05, -r, col=col) if 0 else None
def glass_rail(M, a, b, y, h=1.05, col=0x9fb4bd):
    F = Face(M, *a, *b); F.flat(0, F.L, y + .06, y + h - .05, .02, uv='glassA', col=0xb8c8ce, ao=.95); G = Face(M, *b, *a); G.flat(0, F.L, y + .06, y + h - .05, .0, uv='glassA', col=0xb8c8ce, ao=.8)
    if not M.lod: F.block(0, F.L, y + h - .05, y + h, .035, -.035, uv='metal', col=0xb9bec0); n = max(1, round(F.L / 1.3)); [F.block(F.L * k / n - .02, F.L * k / n + .02, y, y + h - .05, .04, -.02, uv='metal', col=0xb9bec0, top=False) for k in range(n + 1)]

def balcony(M, F, t, y, w, out=1.35, kind='glass', col=0xe5e3dd, tint=.5):
    a, b = F.P(t - w / 2, 0, out - .06), F.P(t + w / 2, 0, out - .06); c, d = F.P(t - w / 2, 0, .02), F.P(t + w / 2, 0, .02); R = glass_rail if kind == 'glass' else rail
    if M.lod: F.block(t - w / 2, t + w / 2, y - .1, y + .08, out, ends=False, col=col, tint=tint, ao=(.6, .95)); R(M, (a[0], a[2]), (b[0], b[2]), y + .08); return
    F.block(t - w / 2 - .04, t + w / 2 + .04, y - .12, y + .08, out, col=col, tint=tint, ao=(.6, 1)); F.block(t - w / 2 - .06, t + w / 2 + .06, y + .03, y + .10, out + .03, out - .1, col=STONE)
    R(M, (a[0], a[2]), (b[0], b[2]), y + .08); R(M, (c[0], c[2]), (a[0], a[2]), y + .08); R(M, (b[0], b[2]), (d[0], d[2]), y + .08)

def gable(M, x, z, w, d, y, rise, over=.5, roof='red', code=TILES, axis='x', wall=STUCCO, tint=1, walls=True):
    """pitched roof; ridge along x or z"""
    keep = (M.o, M.cs, M.sn)
    if axis == 'z': M.at(x, 0, z, -math.pi / 2); w, d, x, z = d, w, 0, 0
    e = over * rise / (d / 2); hx, hz, yb, yt = w / 2 + over * .8, d / 2 + over, y - e, y + rise; c = ROOF[roof]
    if walls:
        for i in (1, -1): M.tri((x + i * w / 2, y, z + i * d / 2), (x + i * w / 2, y, z - i * d / 2), (x + i * w / 2, yt, z), code=wall, col=BASE[wall], tint=tint, ao=.88)
    for i in (1, -1): M.quad((x - i * hx, yb, z + i * hz), (x + i * hx, yb, z + i * hz), (x + i * hx, yt, z), (x - i * hx, yt, z), code=code, col=c, ao=(.9, .9, 1, 1))
    if not M.lod:
        t, W = .2, 0xe9e6df
        for i in (1, -1):
            M.quad((x - i * hx, yb - t, z + i * hz), (x + i * hx, yb - t, z + i * hz), (x + i * hx, yb, z + i * hz), (x - i * hx, yb, z + i * hz), col=W)
            for j in (1, -1): q = [(x + i * hx, yb - t, z + j * hz), (x + i * hx, yt - t, z), (x + i * hx, yt, z), (x + i * hx, yb, z + j * hz)]; q = q if i * j > 0 else [q[1], q[0], q[3], q[2]]; M.quad(*q, col=W, nrm=(i, 0, 0)); g = [(x + i * hx, yb - t, z + j * hz), (x + i * (w / 2), yb - t, z + j * hz), (x + i * (w / 2), yt - t, z), (x + i * hx, yt - t, z)]; M.quad(*(g if i * j > 0 else g[::-1]), col=W, ao=.95)
            M.quad((x + i * hx, yb - t, z + i * hz), (x - i * hx, yb - t, z + i * hz), (x - i * hx, y - t, z + i * d / 2), (x + i * hx, y - t, z + i * d / 2), col=W, ao=.9)
            F = Face(M, x - i * hx, z + i * hz, x + i * hx, z + i * hz); F.mould(yb - .15, [(0, 0), (.09, 0), (.13, .06), (.13, .12), (.10, .12)], ext=False, col=0xb4b8b9)  # gutter
        n = max(2, round(w / .9))
        for k in range(n): a = x - hx + 2 * hx * k / n; b = a + 2 * hx / n + .03; [M.quad((a if i > 0 else b, yt - .10 + .012 * (k % 2), z + i * .17), (b if i > 0 else a, yt - .10 + .012 * (k % 2), z + i * .17), (b if i > 0 else a, yt + .055 + .012 * (k % 2), z), (a if i > 0 else b, yt + .055 + .012 * (k % 2), z), col=c, ao=.8) for i in (1, -1)]
    M.o, M.cs, M.sn = keep

def hip(M, x, z, w, d, y, rise, over=.5, roof='red', code=TILES):
    hx, hz, rx, yt, yb, c = w / 2 + over, d / 2 + over, max(.01, w / 2 - d / 2), y + rise, y - .15, ROOF[roof]; k = dict(code=code, col=c, ao=(.9, .9, 1, 1))
    M.quad((x - hx, yb, z + hz), (x + hx, yb, z + hz), (x + rx, yt, z), (x - rx, yt, z), **k); M.quad((x + hx, yb, z - hz), (x - hx, yb, z - hz), (x - rx, yt, z), (x + rx, yt, z), **k); M.tri((x + hx, yb, z + hz), (x + hx, yb, z - hz), (x + rx, yt, z), code=code, col=c); M.tri((x - hx, yb, z - hz), (x - hx, yb, z + hz), (x - rx, yt, z), code=code, col=c)
    if M.lod: return
    for _, F in rect(M, x, z, hx * 2, hz * 2): F.flat(0, F.L, yb - .18, yb, col=0xe9e6df); F.mould(yb - .13, [(0, 0), (.09, 0), (.13, .06), (.13, .12), (.10, .12)], col=0xb4b8b9); M.quad(F.P(F.L, yb - .18), F.P(0, yb - .18), F.P(over, yb - .18, -over), F.P(F.L - over, yb - .18, -over), col=0xe9e6df, ao=.5)
    for a, b in (((x - hx, yb, z + hz), (x - rx, yt, z)), ((x + hx, yb, z + hz), (x + rx, yt, z)), ((x - hx, yb, z - hz), (x - rx, yt, z)), ((x + hx, yb, z - hz), (x + rx, yt, z)), ((x - rx, yt, z), (x + rx + .01, yt, z))): M.tube([a, b], [.11, .11], 6, col=c, ao=.8)

def chimney(M, x, z, y0, y1, code=BRICK):
    M.box(x, y0, z, .8, y1 - y0, .8, 'fblr', code=code, col=0x9b7a68 if code == BRICK else BASE[code])
    if M.lod: return
    M.box(x, y1 - .28, z, .92, .1, .92, 'fblrtu', col=0x8f7060); M.box(x, y1, z, .98, .11, .98, 'fblrtu', col=0xcfcac0); [M.pole(x + i, z, y1 + .11, y1 + .5, .12, .1, 8, col=0xa8593c) or M.pole(x + i, z, y1 + .44, y1 + .5, .13, .13, 8, col=0xa8593c, cap='e') for i in (-.2, .2)]

def dormer(M, x, w, y0, z0, y1, z1, roof, code, wall):
    zf = z0 - (z0 - z1) * .16; at = lambda z: y0 + (y1 - y0) * (z0 - z) / (z0 - z1); back = lambda y: z0 - (z0 - z1) * (y - y0) / (y1 - y0); yf = at(zf); H = 1.3; yt = yf + H; a, b = x - w / 2, x + w / 2; top = min(yt + .55, y1 - .05); c = ROOF[roof]; F = Face(M, a, zf, b, zf); k = dict(code=wall, col=BASE[wall], tint=1)
    F.around(0, w, yf - .1, yt, (w * .2, w * .8, yf + .18, yt - .1), **k); F.window(w / 2, yf + .18, w * .6, H - .28, 'win', seed=1 + M.k % 23, deep=.08, frame=0xf4f3ef); M.k += 1; M.tri((a, yt, zf), (b, yt, zf), (x, top, zf), **k); M.tri((b, yf, zf), (b, yt, back(yt)), (b, yt, zf), **k); M.tri((a, yt, back(yt)), (a, yf, zf), (a, yt, zf), **k); o, e = .2, .1
    for i in (1, -1): X = b + o if i > 0 else a - o; p, q, t, u = (X, yt - e, zf + o), (X, yt - e, back(yt - e)), (x, top + .04, back(top)), (x, top + .04, zf + o); M.quad(*((p, q, t, u) if i > 0 else (q, p, u, t)), code=code, col=c); q2 = [(X, yt - e - .13, zf + o), (x, top - .09, zf + o), (x, top + .04, zf + o), (X, yt - e, zf + o)]; M.quad(*(q2 if i < 0 else [q2[1], q2[0], q2[3], q2[2]]), col=0xe9e6df)

def door(M, F, t, y=.15, col=0x4e3524, w=1.1, h=2.2, uv='door', surround=0xefece5, lamp=True):
    """set in its hole (cut by the caller); steps in front belong to the caller"""
    if M.lod: F.flat(t - w / 2, t + w / 2, y, y + h, .04, uv=uv, col=WHITE); return
    P, d = F.P, .14; F.flat(t - w / 2, t + w / 2, y, y + h, -d, uv=uv, col=WHITE, seed=1.0, ao=.85); F.flat(t - w * .39, t + w * .38, y + .02, y + h * .795, -d + .006, uv=cell('door', (.12, .01, .885, .795)), col=col, ao=.9) if uv == 'door' else None
    for a, b in ((t - w / 2, -1), (t + w / 2, 1)): q = [P(a, y, 0), P(a, y, -d), P(a, y + h, -d), P(a, y + h, 0)]; M.quad(*(q if b < 0 else [q[1], q[0], q[3], q[2]]), col=surround, ao=.6); F.block(*sorted((a, a + b * .13)), y, y + h + .02, .06, col=surround, under=False)
    M.quad(P(t - w / 2, y + h, -d), P(t + w / 2, y + h, -d), P(t + w / 2, y + h, 0), P(t - w / 2, y + h, 0), col=surround, ao=.4); F.block(t - w / 2 - .18, t + w / 2 + .18, y + h, y + h + .2, .1, col=surround)
    if lamp: wall_lamp(F, t + w / 2 + .42, y + h - .3)

def pot(M, x, z, s=1.0, y=0): M.tube([(x, y, z), (x, y + .36 * s, z), (x, y + .42 * s, z)], [.15 * s, .22 * s, .25 * s], 9, col=0xa35a3c, ao=(.7, 1, 1)); M.pole(x, z, y + .37 * s, y + .39 * s, .2 * s, .2 * s, 9, col=0x33271c, cap='e'); leaves(M, x, y + .75 * s, z, .34 * s, .42 * s, .34 * s)
def leaves(M, x, y, z, rx, ry, rz, n=7, rings=4):
    """a lumpy shrub on the hedge cell"""
    r = cell('hedge', (.05, .05, .95, .95)); g = []; q = random.Random(int(abs(x) * 100) + int(abs(z) * 10))
    for i in range(rings + 1):
        a = math.pi * i / rings - math.pi / 2; row = []
        for j in range(n + 1): b = 2 * math.pi * j / n; m = 1 + .16 * math.sin(j % n * 2.3 + i * 1.9); d = (math.cos(a) * math.cos(b), math.sin(a), math.cos(a) * math.sin(b)); row.append(((x + d[0] * rx * m, y + d[1] * ry * m, z + d[2] * rz * m), unit(d), (r[0] + (r[2] - r[0]) * j / n, r[1] + (r[3] - r[1]) * i / rings), .55 + .45 * i / rings))
        g.append(row)
    for i in range(rings):
        for j in range(n): M.f.append(tuple(M.vert(p, d, t, WHITE, 0, 0, 0, k) for p, d, t, k in (g[i][j + 1], g[i][j], g[i + 1][j], g[i + 1][j + 1])))
def tank(M, x, y, z, s=1.0): M.box(x, y, z, 1.9 * s, .5, 1.9 * s, col=0x8f8c84); M.tube([(x, y + .5, z), (x, y + .5 + .45 * s, z), (x, y + .5 + .48 * s, z), (x, y + .5 + .9 * s, z), (x, y + .5 + .93 * s, z), (x, y + .5 + 1.35 * s, z), (x, y + .5 + 1.6 * s, z), (x, y + .5 + 1.7 * s, z)], [.82 * s, .82 * s, .86 * s, .86 * s, .82 * s, .82 * s, .35 * s, .3 * s], 12, col=0x24272a, cap='e')
def dish(M, x, y, z): M.pole(x, z, y, y + .5, .025, .025, 5, col=ZINC); M.tube([(x, y + .5, z + .04), (x, y + .53, z + .14), (x, y + .58, z + .24)], [.05, .28, .38], 10, col=0xe4e5e5, cap='s')
def solar(M, x, y0, z0, y1, z1, cols=4):
    P = lambda X, f, o: (X, y0 + (y1 - y0) * f + .10 + o, z0 + (z1 - z0) * f + .05 + o * .7)
    for k in range(cols):
        for a, b in ((.31, .555), (.565, .81)): X = x + (k - cols / 2) * 1.04; M.quad(P(X, a, 0), P(X + 1.0, a, 0), P(X + 1.0, b, 0), P(X, b, 0), uv='solar')
def awning(M, F, t, y, w, out, col):
    a, b = t - w / 2, t + w / 2; P, h = F.P, .72
    if M.lod: M.quad(P(a, y - h, out), P(b, y - h, out), P(b, y, 0), P(a, y, 0), col=col); return
    n = max(4, round(w / .42))
    for k in range(n): u, v = a + w * k / n, a + w * (k + 1) / n; c = col if k % 2 else 0xe8e2d2; M.quad(P(u, y - h, out), P(v, y - h, out), P(v, y, 0), P(u, y, 0), col=c); M.quad(P(v, y - h, out), P(u, y - h, out), P(u, y, 0), P(v, y, 0), col=c, ao=.45); m = (u + v) / 2; M.quad(P(u + .02, y - h - .17, out), P(v - .02, y - h - .17, out), P(v, y - h, out), P(u, y - h, out), col=c, ao=.9)
    for e in (a, b): M.tube([P(e, y - h, out - .02), P(e, y - h, .05)], [.02, .02], 5, uv='metal', col=0xaeb2b4)
def sign(M, F, t, y, w, h, o=.16, k=0, name=None):  # k: signs of one building with another k show another name
    q = dict(uv=signcell(), code=1, seed=k) if name is None else dict(uv=name, seed=.3)
    if M.lod: F.flat(t - w / 2, t + w / 2, y, y + h, o, **q); return
    F.block(t - w / 2 - .07, t + w / 2 + .07, y - .07, y + h + .07, o - .02, col=0x2c2e30); F.flat(t - w / 2, t + w / 2, y, y + h, o, **q)
def signcell(): return (2 / SIZE, (1792 + 62) / SIZE, 254 / SIZE, (1792 + 2) / SIZE)
