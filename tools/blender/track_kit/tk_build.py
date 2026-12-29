# The circuit kit: pit building, grandstand, pit-wall stand, start gantry, marshal post.
# In an open Blender:  import tk_build; tk_build.run()
# Headless:            blender -b --factory-startup -P tools/blender/track_kit/tk_build.py -- all
#
# Coordinates are the game's: y up, x sideways, z along the road, metres. Every module
# stands with its foot at y = 0. The game sets the modules side by side and stretches
# them a little along z, so that they follow a bend without gaps.
#   pit_a, pit_b    front wall at x = 0, pit lane towards +x, 18.5 m long, 16 m deep
#   stand           first step at x = 0, rising towards +x, 17.5 m long
#   *_far           the same seen from more than about 120 m
#   *_end           side walls for the first and the last module of a row
import json
import math
import os
import random
import sys
import time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [p for p in (HERE, os.path.join(HERE, '..', '..', 'supercar')) if p not in sys.path]
import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
SRC = os.path.join(ROOT, 'assets-src', 'track', 'track_kit')
TEX = os.path.join(SRC, 'textures')
INFO = json.load(open(os.path.join(TEX, 'cells.json')))
CELL, GUT, SIZE = INFO['cells'], INFO['gutter'], INFO['size']
GLOW = {'lamp', 'room', 'screens'}           # these shine by themselves
PIT_L, STAND_L = 18.5, 17.5
STATE = {}


def B(p):
    return Vector((p[0], -p[2], p[1]))


def lin(h):
    f = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4))


class Module:
    """collects faces: surface, tint and, for pictures, their own coordinates"""
    def __init__(self, name):
        self.name, self.v, self.f, self.s, self.uv = name, [], [], [], []

    def quad(self, pts, surf, uv=None):
        if uv is None and CELL[surf.split(':')[0]][4] == 0:
            uv = [(0, 0), (1, 0), (1, 1), (0, 1)]
        k = len(self.v)
        self.v += [tuple(p) for p in pts]
        self.f.append(list(range(k, k + len(pts))))
        self.s.append(surf)
        self.uv.append(uv)

    def pic(self, pts, surf, sub=(0, 0, 1, 1)):
        """picture on four points: lower left, lower right, upper right, upper left as seen"""
        u0, v0, u1, v1 = sub
        self.quad(pts, surf, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])

    def box(self, x, y, z, surf, skip='', faces=None):
        """x, y, z: (from, to); skip: sides left out, of l(-x) r(+x) d(-y) u(+y) b(-z) f(+z)"""
        (x0, x1), (y0, y1), (z0, z1) = (sorted(a) for a in (x, y, z))
        S = {'l': [(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)], 'r': [(x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1)], 'd': [(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)],
             'u': [(x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0)], 'b': [(x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0)], 'f': [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]}
        for k, p in S.items():
            if k not in skip:
                s = (faces or {}).get(k, surf)
                (self.pic if CELL[s.split(':')[0]][4] == 0 else self.quad)(p, s)

    def beam(self, a, b, w, h, surf, up=(0, 1, 0), caps=True):
        """bar of rectangular section between two points"""
        a, b = Vector(a), Vector(b)
        t = (b - a).normalized()
        s = t.cross(Vector(up))
        s = (s if s.length > 1e-3 else t.cross(Vector((1, 0, 0)))).normalized() * w / 2
        n = s.cross(t).normalized() * h / 2
        A, C = [a - s - n, a + s - n, a + s + n, a - s + n], [b - s - n, b + s - n, b + s + n, b - s + n]
        for i in range(4):
            j = (i + 1) % 4
            self.quad([A[i], A[j], C[j], C[i]], surf)
        if caps:
            self.quad(A[::-1], surf)
            self.quad(C, surf)

    def pipe(self, a, b, r, surf, n=6):
        a, b = Vector(a), Vector(b)
        t = (b - a).normalized()
        s = t.orthogonal().normalized()
        q = t.cross(s)
        P = [[p + (s * math.cos(k * 2 * math.pi / n) + q * math.sin(k * 2 * math.pi / n)) * r for k in range(n)] for p in (a, b)]
        for k in range(n):
            j = (k + 1) % n
            self.quad([P[0][k], P[0][j], P[1][j], P[1][k]], surf)

    # ---- into Blender: split at the tiles, coordinates, tint, baked shade
    def build(self, coll, ground=True, shade=True, coarse=False):
        me = bpy.data.meshes.new(self.name)
        bm = bmesh.new()
        lay = bm.loops.layers.uv.new('UVMap')
        names = sorted(set(self.s))
        pic = bm.faces.layers.int.new('pic')
        for pts, s, uv in zip(self.f, self.s, self.uv):
            f = bm.faces.new([bm.verts.new(B(self.v[i])) for i in pts])
            f.material_index = names.index(s)
            if uv:
                f[pic] = 1
                for l, c in zip(f.loops, uv):
                    l[lay].uv = c
        bm.normal_update()
        # cut everything that is wider than its tile
        for i, s in enumerate(names):
            m = CELL[s.split(':')[0]][4]
            if not m or coarse:
                continue
            for ax in range(3):
                fs = [f for f in bm.faces if f.material_index == i and not f[pic]]
                if not fs:
                    break
                lo, hi = min(v.co[ax] for f in fs for v in f.verts), max(v.co[ax] for f in fs for v in f.verts)
                for k in range(math.floor(lo / m) + 1, math.ceil(hi / m)):
                    fs = [f for f in bm.faces if f.material_index == i and not f[pic] and abs(f.normal[ax]) < 0.8 and min(v.co[ax] for v in f.verts) < k * m - 0.02 and max(v.co[ax] for v in f.verts) > k * m + 0.02]
                    if fs:
                        no = Vector((0, 0, 0))
                        no[ax] = 1
                        bmesh.ops.bisect_plane(bm, geom=list({g for f in fs for g in (*f.verts, *f.edges)}) + fs, plane_co=no * (k * m), plane_no=no, dist=1e-5)
        bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])
        bm.normal_update()
        tree = None
        if shade:
            tv, tf = [v.co.copy() for v in bm.verts], []
            bm.verts.index_update()
            tf = [[v.index for v in f.verts] for f in bm.faces]
            if ground:
                k = len(tv)
                tv += [Vector((x, y, -0.02)) for x, y in ((-60, -60), (60, -60), (60, 60), (-60, 60))]
                tf.append([k, k + 1, k + 2, k + 3])
            tree = BVHTree.FromPolygons(tv, tf)
        col = bm.loops.layers.color.new('Tint')
        rnd = random.Random(5)
        dirs = []
        for k in range(28):
            u, a = (k + 0.5) / 28, k * 2.39996
            r = math.sqrt(u)
            dirs.append((r * math.cos(a), r * math.sin(a), math.sqrt(1 - u)))
        memo = {}

        def ao(p, n):
            key = (round(p.x, 2), round(p.y, 2), round(p.z, 2), round(n.x, 1), round(n.y, 1), round(n.z, 1))
            if key not in memo:
                t = n.orthogonal().normalized()
                b = n.cross(t)
                s = 0.0
                for x, y, z in dirs:
                    d = t * x + b * y + n * z
                    h = tree.ray_cast(p + n * 0.012, d, 6.0)
                    s += 1.0 if h[0] is None else min(1.0, h[3] / 6.0) ** 0.7
                memo[key] = s / len(dirs)
            return memo[key]
        final = []
        for f in bm.faces:
            s = names[f.material_index]
            cell, tint = (s.split(':') + ['ffffff'])[:2]
            x0, y0, w, h, m = CELL[cell]
            t = lin(tint)
            c = f.calc_center_median()
            if f[pic]:
                for l in f.loops:
                    u, v = l[lay].uv
                    l[lay].uv = ((x0 + 2 + u * (w - 4)) / SIZE, 1 - (y0 + 2 + (1 - v) * (h - 4)) / SIZE)
            else:
                a = max(range(3), key=lambda i: abs(f.normal[i]))
                ax = ((1, 2), (0, 2), (0, 1))[a]
                base = [math.floor(c[i] / m) * m for i in ax]
                if coarse:            # from afar the tile may be any size
                    base = [min(q.vert.co[i] for q in f.loops) for i in ax]
                    m = max(m, *(max(q.vert.co[i] for q in f.loops) - o for i, o in zip(ax, base)))
                for l in f.loops:
                    u, v = (min(1.0, max(0.0, (l.vert.co[i] - o) / m)) for i, o in zip(ax, base))
                    l[lay].uv = ((x0 + GUT + u * (w - 2 * GUT)) / SIZE, 1 - (y0 + GUT + (1 - v) * (h - 2 * GUT)) / SIZE)
            for l in f.loops:
                k = 1.0 if cell in GLOW or not tree else ao(l.vert.co * 0.985 + c * 0.015, f.normal)
                k = 0.42 + 0.58 * k if cell not in GLOW else 1.0
                g = [1.055 * (max(0.0, q * k)) ** (1 / 2.4) - 0.055 if q * k > 0.0031308 else q * k * 12.92 for q in t]
                l[col] = (*g, 1)
            final.append(1 if cell in GLOW else 0)
        for f, i in zip(bm.faces, final):
            f.material_index = i
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
        bm.to_mesh(me)
        bm.free()
        for n in ('kit_trim', 'kit_glow'):
            me.materials.append(bpy.data.materials.get(n) or bpy.data.materials.new(n))
        used = sorted({p.material_index for p in me.polygons})
        idx = [used.index(p.material_index) for p in me.polygons]
        ms = [me.materials[i] for i in used]
        me.materials.clear()
        for m in ms:
            me.materials.append(m)
        me.polygons.foreach_set('material_index', idx)
        me.polygons.foreach_set('use_smooth', [False] * len(me.polygons))
        o = bpy.data.objects.new(self.name, me)
        coll.objects.link(o)
        return o


def glass(name, quads, coll):
    """panes: a mesh of its own, drawn see-through"""
    me = bpy.data.meshes.new(name)
    vs = [B(p) for q in quads for p in q]
    me.from_pydata(vs, [], [list(range(i, i + 4)) for i in range(0, len(vs), 4)])
    me.materials.append(bpy.data.materials.get('kit_glass') or bpy.data.materials.new('kit_glass'))
    o = bpy.data.objects.new(name, me)
    coll.objects.link(o)
    return o


# ------------------------------------------------------------ pit building
WALL, GREY, DARK, STEEL, CONC = 'panel:e4e6e8', 'panel:8f969e', 'steel:3a4048', 'steel:aab0b6', 'concrete:b9b8b2'


def garage(M, z0, z1, team, k):
    """one open garage, 7 m deep"""
    D, H, c = -7.0, 4.05, (z0 + z1) / 2
    M.quad([(0, 0.02, z1), (0, 0.02, z0), (D, 0.02, z0), (D, 0.02, z1)], 'floor:9ba1a6')
    M.quad([(0, H, z0), (0, H, z1), (D, H, z1), (D, H, z0)], 'white:9a9da0')
    white, side = 'panel:eef0f1', f'white:{team}'
    for z, s in ((z0, 1), (z1, -1)):       # side walls: team colour below, white above
        q = lambda y0, y1, m: M.quad([(D, y0, z), (0, y0, z), (0, y1, z), (D, y1, z)] if s > 0 else [(0, y0, z), (D, y0, z), (D, y1, z), (0, y1, z)], m)
        q(0.02, 1.15, side)
        q(1.15, H, white)
    M.quad([(D, 0.02, z0), (D, 0.02, z1), (D, 1.15, z1), (D, 1.15, z0)][::-1], side)
    M.quad([(D, 1.15, z0), (D, 1.15, z1), (D, H, z1), (D, H, z0)][::-1], white)
    face = lambda x, y0, y1, a, b, s, sub=(0, 0, 1, 1): M.pic([(x, y0, b), (x, y0, a), (x, y1, a), (x, y1, b)], s, sub)
    face(D + 0.03, 0.02, 2.15, c + 1.6, c + 2.6, 'door')
    face(D + 0.05, 0.1, 2.3, c - 3.2, c - 1.0, 'shelf')
    face(D + 0.05, 1.7, 2.9, c - 0.7, c + 1.3, 'screens')
    # tool chests along one side, tyre racks along the other, flight cases, a rig of lamps
    for i in range(3):
        x = -1.9 - i * 1.35
        M.box((x - 0.55, x + 0.55), (0.10, 1.05), (z0 + 0.08, z0 + 0.68), f'plastic:{team}', 'd', {'f': f'chest:{team}'})
    for i in range(3):
        x = -1.7 - i * 1.5
        M.box((x - 0.36, x + 0.36), (0.02, 1.75), (z1 - 0.82, z1 - 0.10), 'rubber:ffffff', 'd', {'b': 'tyres'})
    for i, (x, z) in enumerate(((-5.9, c - 0.1), (-5.6, c + 0.95))):
        M.box((x - 0.42, x + 0.42), (0.05, 0.85 + 0.25 * i), (z - 0.45, z + 0.45), 'crate', 'd')
    for i in range(3):
        x = -1.2 - i * 2.1
        M.box((x - 0.09, x + 0.09), (H - 0.16, H - 0.07), (c - 2.7, c + 2.7), 'lamp')
    M.box((-3.4, -3.3), (H - 0.28, H - 0.2), (z0 + 0.3, z1 - 0.3), DARK)
    # what the crew leaves by the door: a barrier post pair and an air hose reel
    M.box((-0.55, -0.25), (2.2, 2.55), (z0 + 0.05, z0 + 0.25), f'plastic:{team}')


def pit(M, teams, sign):
    L = PIT_L / 2
    gar = ((-L + 0.70, -0.60), (0.60, L - 0.70))
    for k, (z0, z1) in enumerate(gar):
        garage(M, z0, z1, teams[k], k)
        M.box((-0.42, 0.05), (3.62, 4.05), (z0, z1), 'shutter:c9ccd0', 'u')            # rolled-up shutter
        for z in (z0, z1):                                                            # its guides
            M.box((-0.10, 0.07), (0.0, 3.62), (z - 0.05, z + 0.05), DARK, 'd')
        M.box((-0.30, 0.02), (0.0, 0.03), (z0, z1), 'steel:5a5f66', 'dl')
    for z0, z1 in ((-L, -L + 0.70), (-0.60, 0.60), (L - 0.70, L)):                      # piers
        M.box((-0.45, 0.12), (0.0, 4.9), (z0, z1), CONC, 'dl')
        M.box((0.12, 0.17), (0.0, 1.0), (z0 + 0.08, z1 - 0.08), 'plastic:d8a21c', 'dl')  # bump guard
    M.box((-0.45, 0.08), (4.05, 4.9), (-L, L), WALL, 'lbf')
    # lit canopy over the working lane
    M.box((0.08, 2.5), (4.90, 5.12), (-L, L), 'panel:5d646c', 'lbf', {'d': 'white:c9ccce'})
    M.box((2.44, 2.52), (4.82, 5.20), (-L, L), 'steel:c8331f', 'lbf')
    for z in (-6.9, -2.3, 2.3, 6.9):
        M.box((0.55, 0.75), (4.84, 4.90), (z - 1.5, z + 1.5), 'lamp', 'u')
        M.beam((0.1, 5.75, z), (2.3, 5.14, z), 0.06, 0.06, DARK)
    # first floor: rooms behind mullions, a balcony with a glass rail
    M.box((-0.5, 1.7), (5.55, 5.78), (-L, L), CONC, 'lbf')
    for i in range(2):
        z0 = -L + i * L
        M.pic([(-2.6, 5.78, z0 + L), (-2.6, 5.78, z0), (-2.6, 9.0, z0), (-2.6, 9.0, z0 + L)], 'room', (i * 0.5, 0, i * 0.5 + 0.5, 1))
    M.quad([(-0.5, 5.79, L), (-0.5, 5.79, -L), (-2.6, 5.79, -L), (-2.6, 5.79, L)], 'floor:5f5a54')
    M.quad([(-0.5, 9.0, -L), (-0.5, 9.0, L), (-2.6, 9.0, L), (-2.6, 9.0, -L)], 'white:d8d8d4')
    for i in range(11):
        z = -L + i * PIT_L / 10
        if i < 10:
            M.box((-0.52, -0.40), (5.78, 9.0), (z - 0.04, z + 0.04), DARK, 'du')
    M.box((-0.52, -0.40), (6.75, 6.82), (-L, L), DARK, 'lbf')
    for z in (-L + 0.02, -L / 2, 0, L / 2):
        M.box((1.58, 1.66), (5.78, 6.80), (z - 0.035, z + 0.035), STEEL, 'd')
    M.box((1.56, 1.68), (6.78, 6.85), (-L, L), STEEL, 'bf')
    M.box((-0.6, 0.35), (9.0, 9.35), (-L, L), WALL, 'lbf')
    # second floor, set back behind a terrace
    M.quad([(0.35, 9.36, L), (0.35, 9.36, -L), (-3.6, 9.36, -L), (-3.6, 9.36, L)], 'concrete:a5a39c')
    M.box((-3.75, -3.6), (9.36, 10.1), (-L, L), GREY, 'ldbf')
    M.box((-3.75, -3.6), (11.7, 12.1), (-L, L), GREY, 'ldbf')
    M.quad([(-3.62, 10.1, L), (-3.62, 10.1, -L), (-3.62, 11.7, -L), (-3.62, 11.7, L)], 'gloss:0c1218')
    for i in range(7):
        z = -L + (i + 0.5) * PIT_L / 7
        M.box((-3.66, -3.54), (10.1, 11.7), (z - 0.05, z + 0.05), DARK, 'dul')
    for z in (-L + 0.02, -L / 3, L / 3):
        M.box((0.16, 0.24), (9.36, 10.35), (z - 0.03, z + 0.03), STEEL, 'd')
    for y in (9.7, 10.02, 10.35):
        M.beam((0.2, y, -L), (0.2, y, L), 0.045, 0.045, STEEL)
    for z in (-L + 0.15, 0):
        M.pipe((-0.1, 9.36, z), (-0.1, 12.1, z), 0.08, STEEL, 6)
    M.box((-15.9, 1.6), (12.1, 12.45), (-L, L), 'panel:d5d8da', 'bf', {'d': 'panel:b9bdc1', 'u': 'concrete:77787a'})
    M.box((1.60, 1.66), (11.9, 12.62), (-L, L), 'panel:16191e', 'lbf')
    M.pic([(1.67, 11.95, 5.2), (1.67, 11.95, -5.2), (1.67, 12.58, -5.2), (1.67, 12.58, 5.2)], 'signs:ffffff', sign)
    # roof: air handling, duct, aerial
    M.box((-9.5, -6.8), (12.45, 13.9), (-6.6, -3.4), 'shutter:b9bdbf', 'd')
    M.box((-6.8, -4.6), (12.55, 13.1), (-5.6, -4.4), STEEL, 'd')
    M.box((-11.5, -10.1), (12.45, 13.4), (2.0, 5.2), 'shutter:a6aaad', 'd')
    M.pipe((-12.8, 12.45, 7.2), (-12.8, 16.2, 7.2), 0.05, STEEL, 5)
    # body behind the garages, and the paddock side
    M.quad([(-15.9, 0, -L), (-15.9, 0, L), (-15.9, 12.1, L), (-15.9, 12.1, -L)], 'panel:c2c6ca')
    for y0, y1 in ((6.4, 8.2), (9.9, 11.5)):
        for i in range(5):
            z = -L + (i + 0.5) * PIT_L / 5
            M.quad([(-15.93, y0, z - 1.3), (-15.93, y0, z + 1.3), (-15.93, y1, z + 1.3), (-15.93, y1, z - 1.3)], 'gloss:0c1218')
    for z in (-6.5, 2.75):
        M.pic([(-15.93, 0, z), (-15.93, 0, z + 1.1), (-15.93, 2.3, z + 1.1), (-15.93, 2.3, z)], 'door')
        M.box((-15.98, -15.9), (0, 3.4), (z + 1.6, z + 4.6), 'shutter:9ca1a6', 'dr')


def pit_glass():
    L = PIT_L / 2
    front = [[(-0.44, 5.78, L), (-0.44, 5.78, -L), (-0.44, 9.0, -L), (-0.44, 9.0, L)]]
    rail = [[(1.62, 5.80, L), (1.62, 5.80, -L), (1.62, 6.76, -L), (1.62, 6.76, L)]]
    return front + rail


def pit_far(M, teams, sign):
    L = PIT_L / 2
    for (z0, z1), t in zip(((-L + 0.70, -0.60), (0.60, L - 0.70)), teams):
        M.quad([(-0.3, 0, z1), (-0.3, 0, z0), (-0.3, 2.0, z0), (-0.3, 2.0, z1)], f'white:{t}')
        M.quad([(-0.3, 2.0, z1), (-0.3, 2.0, z0), (-0.3, 3.7, z0), (-0.3, 3.7, z1)], 'white:4c5054')
        M.quad([(-0.28, 3.45, z1 - 1), (-0.28, 3.45, z0 + 1), (-0.28, 3.65, z0 + 1), (-0.28, 3.65, z1 - 1)], 'lamp')
    for z0, z1 in ((-L, -L + 0.70), (-0.60, 0.60), (L - 0.70, L)):
        M.box((-0.35, 0.12), (0.0, 3.7), (z0, z1), CONC, 'dlu')
    M.quad([(0.08, 3.7, L), (0.08, 3.7, -L), (0.08, 4.9, -L), (0.08, 4.9, L)], WALL)
    M.box((0.08, 2.5), (4.90, 5.16), (-L, L), 'panel:5d646c', 'lbf')
    M.box((-0.5, 1.7), (5.55, 5.78), (-L, L), CONC, 'lbf')
    for i in range(2):
        z0 = -L + i * L
        M.pic([(-0.6, 5.78, z0 + L), (-0.6, 5.78, z0), (-0.6, 9.0, z0), (-0.6, 9.0, z0 + L)], 'room:8a8f94', (i * 0.5, 0, i * 0.5 + 0.5, 1))
    M.box((-0.6, 0.35), (9.0, 9.35), (-L, L), WALL, 'lbf')
    M.quad([(-3.62, 9.36, L), (-3.62, 9.36, -L), (-3.62, 12.1, -L), (-3.62, 12.1, L)], 'gloss:1c242c')
    M.quad([(0.35, 9.36, L), (0.35, 9.36, -L), (-3.6, 9.36, -L), (-3.6, 9.36, L)], 'concrete:a5a39c')
    M.box((-15.9, 1.6), (12.1, 12.55), (-L, L), 'panel:d5d8da', 'bf')
    M.pic([(1.63, 11.95, 5.2), (1.63, 11.95, -5.2), (1.63, 12.55, -5.2), (1.63, 12.55, 5.2)], 'signs:ffffff', sign)
    M.quad([(-15.9, 0, -L), (-15.9, 0, L), (-15.9, 12.1, L), (-15.9, 12.1, -L)], 'panel:c2c6ca')


def pit_end(M):
    """side of the building; both faces, for either end"""
    for s in (1, -1):
        z = 0.02 * s
        q = lambda x0, x1, y0, y1, m: M.quad([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)][::s], m)
        q(-15.9, 0.0, 0, 5.55, CONC)
        q(-15.9, -0.4, 5.55, 9.35, WALL)
        q(-15.9, -3.6, 9.35, 12.1, GREY)
        q(-15.9, 1.6, 12.1, 12.45, 'panel:d5d8da')


# ------------------------------------------------------------ grandstand
ROWS, RUN, RISE = 10, 1.2, 0.7
SEAT = 'seat:2c5f9e'
AISLE = 0.62


def stand(M):
    L = STAND_L / 2
    for r in range(ROWS):
        x, y = r * RUN, (r + 1) * RISE
        M.quad([(x, y - RISE, -L), (x, y - RISE, L), (x, y, L), (x, y, -L)], 'concrete:8f8e89')
        M.quad([(x, y, -L), (x, y, L), (x + RUN, y, L), (x + RUN, y, -L)], 'concrete:a9a7a0')
        for a, b in ((-L + 0.45, -AISLE), (AISLE, L - 0.45)):        # seats between the aisles
            z = a
            while z < b - 0.01:
                n = min(4.0, b - z)
                c = 'seat:c9ccd0' if (r in (4, 5) and a > 0) else SEAT
                M.pic([(x + 0.50, y + 0.40, z), (x + 0.50, y + 0.40, z + n), (x + 0.93, y + 0.42, z + n), (x + 0.93, y + 0.42, z)], c, (0, 0, n / 4, 0.5))
                M.pic([(x + 0.93, y + 0.42, z), (x + 0.93, y + 0.42, z + n), (x + 1.04, y + 0.84, z + n), (x + 1.04, y + 0.84, z)], c, (0, 0.5, n / 4, 1))
                z += n
            M.quad([(x + 0.50, y + 0.40, a), (x + 0.50, y + 0.34, a), (x + 0.50, y + 0.34, b), (x + 0.50, y + 0.40, b)][::-1], 'plastic:24507f')
        M.box((x + 0.62, x + RUN), (y, y + RISE / 2), (-0.50, 0.50), 'concrete:c2beb0', 'dr')      # steps of the aisle
        M.quad([(x + 0.60, y + RISE / 2 + 0.004, -0.5), (x + 0.60, y + RISE / 2 + 0.004, 0.5), (x + 0.68, y + RISE / 2 + 0.004, 0.5), (x + 0.68, y + RISE / 2 + 0.004, -0.5)], 'plastic:d8a21c')
    # front: parapet, rail, sign
    M.box((-1.55, -1.40), (0, 1.55), (-L, L), 'concrete:c4c2bb', 'dbf')
    M.quad([(-1.40, 0.66, -L), (-1.40, 0.66, L), (0, 0.66, L), (0, 0.66, -L)], 'concrete:a9a7a0')
    for i in range(6):
        z = -L + (i + 0.5) * STAND_L / 6
        M.box((-1.50, -1.44), (1.55, 2.15), (z - 0.03, z + 0.03), STEEL, 'd')
    for y in (1.85, 2.15):
        M.beam((-1.47, y, -L), (-1.47, y, L), 0.05, 0.05, STEEL)
    # back wall with an air gap under the roof
    top = ROWS * RISE
    X = ROWS * RUN + 0.9
    M.quad([(ROWS * RUN, top, -L), (ROWS * RUN, top, L), (X, top, L), (X, top, -L)], 'concrete:a9a7a0')
    M.quad([(X, top, -L), (X, top, L), (X, top + 3.1, L), (X, top + 3.1, -L)], 'corrugated:c3c9ce')
    M.quad([(X + 0.12, 2.6, L), (X + 0.12, 2.6, -L), (X + 0.12, top + 3.1, -L), (X + 0.12, top + 3.1, L)], 'corrugated:9aa3ab')
    M.quad([(X + 0.12, 0, L), (X + 0.12, 0, -L), (X + 0.12, 2.6, -L), (X + 0.12, 2.6, L)], 'concrete:a5a39c')
    M.pic([(X + 0.15, 0, 2.4), (X + 0.15, 0, 1.2), (X + 0.15, 2.3, 1.2), (X + 0.15, 2.3, 2.4)], 'door')
    M.pic([(X + 0.15, 4.4, 5.35), (X + 0.15, 4.4, 0.42), (X + 0.15, 5.02, 0.42), (X + 0.15, 5.02, 5.35)], 'signs', (0, 0, 1, 0.25))
    # masts, cantilevers, ties; purlins and the sheet of the roof
    yr = lambda x: 11.45 + (X - x) * 0.085
    for z in (-L * 0.66, 0, L * 0.66):
        M.box((X + 0.15, X + 0.55), (0, 14.3), (z - 0.16, z + 0.16), STEEL, 'd')
        a, b = [(X + 0.4, yr(X) - 0.95), (X + 0.4, yr(X) - 0.02), (-1.6, yr(-1.6) - 0.02), (-1.6, yr(-1.6) - 0.24)], 0.09
        for s in (1, -1):
            M.quad([(px, py, z + s * b) for px, py in (a if s < 0 else a[::-1])], STEEL)
        M.quad([(a[3][0], a[3][1], z - b), (a[3][0], a[3][1], z + b), (a[0][0], a[0][1], z + b), (a[0][0], a[0][1], z - b)][::-1], STEEL)
        M.pipe((X + 0.35, 14.2, z), (4.6, yr(4.6) + 0.1, z), 0.055, STEEL, 5)
        M.pipe((X + 0.35, 14.2, z), (9.2, yr(9.2) + 0.1, z), 0.055, STEEL, 5)
    for x in (-1.2, 1.7, 4.6, 7.5, 10.4):
        M.box((x - 0.06, x + 0.06), (yr(x) - 0.02, yr(x) + 0.14), (-L, L), 'steel:8d949b', 'ubf')
    r0, r1 = -1.9, X + 0.7
    M.quad([(r0, yr(r0) + 0.16, -L), (r1, yr(r1) + 0.16, -L), (r1, yr(r1) + 0.16, L), (r0, yr(r0) + 0.16, L)], 'corrugated:dfe2e4')
    M.quad([(r0, yr(r0) + 0.24, L), (r1, yr(r1) + 0.24, L), (r1, yr(r1) + 0.24, -L), (r0, yr(r0) + 0.24, -L)], 'corrugated:b9bfc4')
    M.box((r0 - 0.10, r0), (yr(r0) - 0.42, yr(r0) + 0.42), (-L, L), 'panel:16191e', 'bf')
    M.pic([(r0 - 0.11, yr(r0) - 0.36, -5.4), (r0 - 0.11, yr(r0) - 0.36, 5.4), (r0 - 0.11, yr(r0) + 0.36, 5.4), (r0 - 0.11, yr(r0) + 0.36, -5.4)], 'signs', (0, 0.75, 1, 1))
    for z in (-L / 2, L / 2):
        M.box((0.3, 0.62), (yr(0.5) - 0.24, yr(0.5) - 0.10), (z - 1.1, z + 1.1), 'lamp', 'u')
        M.box((3.0, 3.5), (yr(3) - 0.62, yr(3) - 0.05), (z - 0.32, z + 0.32), 'plastic:22252a')       # loudspeakers


def stand_far(M):
    L = STAND_L / 2
    X, top = ROWS * RUN + 0.9, ROWS * RISE
    yr = lambda x: 11.45 + (X - x) * 0.085
    M.quad([(0, 0.7, -L), (0, 0.7, L), (12, 7.7, L), (12, 7.7, -L)], 'white:46586e')
    M.quad([(-1.5, 0, -L), (-1.5, 0, L), (-1.5, 1.6, L), (-1.5, 1.6, -L)], 'concrete:c4c2bb')
    M.quad([(-1.5, 0.9, -L), (-1.5, 0.9, L), (0, 0.9, L), (0, 0.9, -L)], 'concrete:a9a7a0')
    M.quad([(X, 7, -L), (X, 7, L), (X, 10.1, L), (X, 10.1, -L)], 'corrugated:c3c9ce')
    M.quad([(X + 0.12, 0, L), (X + 0.12, 0, -L), (X + 0.12, 10.1, -L), (X + 0.12, 10.1, L)], 'corrugated:9aa3ab')
    r0, r1 = -1.9, X + 0.7
    M.quad([(r0, yr(r0) + 0.1, -L), (r1, yr(r1) - 0.3, -L), (r1, yr(r1) - 0.3, L), (r0, yr(r0) + 0.1, L)], 'corrugated:c3c7ca')
    M.quad([(r0, yr(r0) + 0.24, L), (r1, yr(r1) + 0.24, L), (r1, yr(r1) + 0.24, -L), (r0, yr(r0) + 0.24, -L)], 'corrugated:b9bfc4')
    M.pic([(r0 - 0.05, yr(r0) - 0.40, -L), (r0 - 0.05, yr(r0) - 0.40, L), (r0 - 0.05, yr(r0) + 0.40, L), (r0 - 0.05, yr(r0) + 0.40, -L)], 'signs', (0, 0.75, 1, 1))
    for z in (-L * 0.66, 0, L * 0.66):
        M.box((X + 0.15, X + 0.55), (7, 14.3), (z - 0.16, z + 0.16), STEEL, 'd')


def stand_end(M):
    """stepped side wall; both faces"""
    for s in (1, -1):
        z = 0.03 * s
        for r in range(ROWS):
            q = [(r * RUN, 0, z), ((r + 1) * RUN, 0, z), ((r + 1) * RUN, (r + 1) * RISE + 1.0, z), (r * RUN, (r + 1) * RISE + 1.0, z)]
            M.quad(q[::s], 'concrete:b3b1aa')
        q = [(-1.55, 0, z), (0, 0, z), (0, 1.55, z), (-1.55, 1.55, z)]
        M.quad(q[::s], 'concrete:b3b1aa')
        q = [(ROWS * RUN, 0, z), (ROWS * RUN + 1.0, 0, z), (ROWS * RUN + 1.0, 10.1, z), (ROWS * RUN, 10.1, z)]
        M.quad(q[::s], 'corrugated:9aa3ab')
    for r in range(ROWS):
        M.quad([(r * RUN, (r + 1) * RISE + 1.0, -0.03), (r * RUN, (r + 1) * RISE + 1.0, 0.03), ((r + 1) * RUN, (r + 1) * RISE + 1.0, 0.03), ((r + 1) * RUN, (r + 1) * RISE + 1.0, -0.03)], 'concrete:c4c2bb')


# ------------------------------------------------------------ small things
def perch(M):
    """the crew's stand at the pit wall; track towards +x"""
    M.box((-0.95, 0.55), (0.0, 0.22), (-2.1, 2.1), 'steel:6a7077', 'd', {'u': 'steel:8d949b'})
    M.box((0.30, 0.55), (0.22, 1.20), (-2.1, 2.1), 'panel:22262c', 'd')
    M.box((-0.12, 0.58), (1.20, 1.27), (-2.15, 2.15), 'plastic:d9dcde')
    for i in range(4):
        z = -1.5 + i
        M.pic([(0.22, 1.42, z - 0.42), (0.22, 1.42, z + 0.42), (0.36, 1.98, z + 0.42), (0.36, 1.98, z - 0.42)], 'screens', ((i % 2) * 0.5, (i // 2) * 0.5, (i % 2) * 0.5 + 0.5, (i // 2) * 0.5 + 0.5))
        M.box((0.27, 0.42), (1.38, 2.02), (z - 0.46, z + 0.46), 'plastic:1b1e22', 'l')
        M.pipe((-0.55, 0.22, z), (-0.55, 0.92, z), 0.035, STEEL, 5)
        M.box((-0.74, -0.36), (0.92, 1.0), (z - 0.19, z + 0.19), 'plastic:b3271c')
        M.box((-0.76, -0.71), (1.0, 1.32), (z - 0.18, z + 0.18), 'plastic:b3271c')
    for z in (-2.05, 2.05):
        for x in (-0.85, 0.48):
            M.box((x - 0.04, x + 0.04), (0.22, 2.75), (z - 0.04, z + 0.04), STEEL, 'd')
    M.box((-1.25, 0.95), (2.75, 2.93), (-2.35, 2.35), 'panel:d5d8da', '', {'d': 'white:b9bdc0'})
    M.box((-0.3, -0.1), (2.68, 2.75), (-1.8, 1.8), 'lamp', 'u')
    M.pic([(0.96, 2.76, 1.6), (0.96, 2.76, -1.6), (0.96, 2.92, -1.6), (0.96, 2.92, 1.6)], 'signs', (0, 0.75, 1, 1))
    for z in (-1.0, 1.0):
        M.pipe((-0.2, 2.93, z), (-0.2, 3.9, z), 0.018, 'steel:8d949b', 4)


def truss(M, along, n, size, surf='steel:59616a'):
    """four chords with braces; along: 'x' or 'y', n bays of one metre"""
    h = size / 2
    P = (lambda t, a, b: (t, a, b)) if along == 'x' else (lambda t, a, b: (a, t, b))
    C = [(-h, -h), (h, -h), (h, h), (-h, h)]
    for a, b in C:
        M.beam(P(0, a, b), P(n, a, b), 0.09, 0.09, surf, (0, 0, 1), False)
    for k in range(n):
        for i in range(4):
            (a, b), (c, d) = C[i], C[(i + 1) % 4]
            M.beam(P(k, a, b), P(k, c, d), 0.05, 0.05, surf, (1, 0.3, 0.2), False)
            p, q = (P(k, a, b), P(k + 1, c, d)) if (k + i) % 2 else (P(k, c, d), P(k + 1, a, b))
            M.beam(p, q, 0.045, 0.045, surf, (0.2, 0.3, 1), False)


def post(M):
    truss(M, 'y', 8, 0.8)
    M.box((-0.75, 0.75), (0, 0.55), (-0.75, 0.75), 'concrete:b9b8b2', 'd')
    M.box((-0.76, 0.76), (0.30, 0.42), (-0.76, 0.76), 'plastic:d8a21c', 'du')


def marshal(M):
    """hut with an open front (towards +x), a step and a rail"""
    M.box((-0.95, 0.95), (0.0, 0.35), (-0.95, 0.95), 'concrete:b9b8b2', 'd')
    M.box((-0.95, 0.95), (0.35, 1.35), (-0.95, -0.87), 'panel:e4672a')
    M.box((-0.95, 0.95), (0.35, 1.35), (0.87, 0.95), 'panel:e4672a')
    M.box((-0.95, -0.87), (0.35, 2.45), (-0.95, 0.95), 'panel:eef0f1')
    M.box((0.87, 0.95), (0.35, 1.35), (-0.95, 0.95), 'panel:e4672a')
    for x in (-0.9, 0.9):
        for z in (-0.9, 0.9):
            M.box((x - 0.05, x + 0.05), (1.35, 2.45), (z - 0.05, z + 0.05), STEEL, 'du')
    M.box((-1.2, 1.35), (2.45, 2.60), (-1.2, 1.2), 'panel:d5d8da', '', {'d': 'white:a9adb0'})
    M.box((-0.8, -0.3), (0.35, 0.80), (-0.7, 0.7), 'plastic:4a4f55', 'd')
    M.pipe((0.4, 0.35, -0.6), (0.4, 1.5, -0.6), 0.11, 'plastic:c02318', 8)
    M.pipe((-1.0, 2.6, 0.9), (-1.0, 4.3, 0.9), 0.03, STEEL, 5)


# ------------------------------------------------------------ driver
def wipe():
    for kind in (bpy.data.objects, bpy.data.meshes, bpy.data.curves, bpy.data.materials, bpy.data.images, bpy.data.cameras, bpy.data.lights, bpy.data.node_groups):
        for d in list(kind):
            kind.remove(d)
    for c in list(bpy.data.collections):
        bpy.data.collections.remove(c)


def tri(o):
    return sum(len(p.vertices) - 2 for p in o.data.polygons)


def materials():
    im = lambda n, data: _image(n, data)

    def _image(n, data):
        i = bpy.data.images.get(n) or bpy.data.images.load(os.path.join(TEX, n + '.png'))
        i.name = n
        i.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
        return i
    for name in ('kit_trim', 'kit_glow', 'kit_glass', 'track_kerb', 'track_marks'):
        m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
        m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        b, o = nt.nodes.new('ShaderNodeBsdfPrincipled'), nt.nodes.new('ShaderNodeOutputMaterial')
        nt.links.new(b.outputs[0], o.inputs[0])
        I, L, N = b.inputs, nt.links.new, nt.nodes.new
        if name == 'kit_glass':
            I['Base Color'].default_value, I['Roughness'].default_value, I['Alpha'].default_value = (0.05, 0.07, 0.08, 1), 0.03, 0.30
            m.surface_render_method = 'BLENDED'
            continue
        m.use_backface_culling = True
        pre = 'kit' if name.startswith('kit') else 'kerb'
        if name == 'track_marks':
            a = N('ShaderNodeTexImage')
            a.image = im('marks', False)
            L(a.outputs[0], I['Base Color'])
            L(a.outputs[1], I['Alpha'])
            m.surface_render_method = 'BLENDED'
            continue
        t, c, x = N('ShaderNodeTexImage'), N('ShaderNodeVertexColor'), N('ShaderNodeMix')
        t.image, c.layer_name, x.data_type, x.blend_type = im(pre + '_base', False), 'Tint', 'RGBA', 'MULTIPLY'
        x.inputs[0].default_value = 1
        L(t.outputs[0], x.inputs[6])
        L(c.outputs[0], x.inputs[7])
        L(x.outputs[2] if pre == 'kit' else t.outputs[0], I['Base Color'])
        if name == 'kit_glow':
            L(t.outputs[0], I['Emission Color'])
            I['Emission Strength'].default_value, I['Roughness'].default_value = 1.0, 0.6
            continue
        r, s = N('ShaderNodeTexImage'), N('ShaderNodeSeparateColor')
        r.image = im(pre + '_orm', True)
        L(r.outputs[0], s.inputs[0])
        L(s.outputs[1], I['Roughness'])
        L(s.outputs[2], I['Metallic'])
        n, q = N('ShaderNodeTexImage'), N('ShaderNodeNormalMap')
        n.image = im(pre + '_normal', True)
        L(n.outputs[0], q.inputs['Color'])
        L(q.outputs[0], I['Normal'])


TEAMS = (('b3271c', '1f4e8c'), ('d9a01e', '1d6b4a'))
SIGN = ((0, 0.75, 1, 1), (0, 0.25, 1, 0.5))


def model():
    t0 = time.time()
    wipe()
    c = bpy.data.collections.new('TrackKit')
    bpy.context.scene.collection.children.link(c)
    out = {}

    def make(name, fn, *a, **k):
        M = Module(name)
        fn(M, *a)
        o = M.build(c, **k)
        out[name] = tri(o)
        return o
    for i, n in enumerate('ab'):
        make(f'pit_{n}', pit, TEAMS[i], SIGN[i])
        make(f'pit_{n}_far', pit_far, TEAMS[i], SIGN[i], shade=False, coarse=True)
    make('pit_end', pit_end, shade=False)
    out['pit_glass'] = tri(glass('pit_glass', pit_glass(), c))
    make('stand', stand)
    make('stand_far', stand_far, coarse=True)
    make('stand_end', stand_end)
    make('perch', perch)
    make('gantry_post', post)
    make('gantry_beam', lambda M: truss(M, 'x', 1, 1.0), ground=False)
    make('marshal', marshal)
    # carriers of two more materials, for strips that the game lays along the road
    for n in ('kerb', 'marks'):
        me = bpy.data.meshes.new(n)
        me.from_pydata([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)], [], [[0, 1, 2, 3]])
        me.uv_layers.new(name='UVMap').data.foreach_set('uv', [0, 0, 1, 0, 1, 1, 0, 1])
        me.materials.append(bpy.data.materials.new('track_' + n))
        c.objects.link(bpy.data.objects.new(n, me))
    materials()
    out['seconds'] = round(time.time() - t0, 1)
    return out


def save():
    os.makedirs(SRC, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    p = os.path.join(SRC, 'track_kit.blend')
    bpy.ops.wm.save_as_mainfile(filepath=p, compress=True)
    return p


def export():
    p = os.path.join(SRC, 'export', 'track_kit_raw.glb')
    os.makedirs(os.path.dirname(p), exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    for o in bpy.data.collections['TrackKit'].objects:
        o.hide_set(False)
        o.select_set(True)
    o.select_set(True)
    # surface response does well at half size; colour and slopes stay full
    half = [bpy.data.images[n] for n in ('kit_orm', 'kerb_orm')]
    for im in half:
        im.scale(im.size[0] // 2, im.size[1] // 2)
    import contextlib
    import io
    import logging
    logging.disable(logging.WARNING)
    with contextlib.redirect_stdout(io.StringIO()):
        bpy.ops.export_scene.gltf(filepath=p, export_format='GLB', use_selection=True, export_yup=True, export_texcoords=True, export_normals=True, export_materials='EXPORT', export_vertex_color='MATERIAL', export_draco_mesh_compression_enable=True,
                                  export_draco_mesh_compression_level=7, export_draco_position_quantization=14, export_draco_normal_quantization=9, export_draco_texcoord_quantization=13, export_draco_color_quantization=8, export_image_format='AUTO',
                                  export_cameras=False, export_lights=False, export_animations=False, export_extras=False)
    for im in half:
        im.reload()
    return round(os.path.getsize(p) / 1e6, 2)


def run():
    return {'model': model(), 'save': save(), 'export_MB': export()}


if __name__ == '__main__' and '--' in sys.argv:
    print(run())
