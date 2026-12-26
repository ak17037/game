# The tunnel kit. Every style is a set of 4 m modules that share one cross-section,
# so any order of them joins up:
#   plain, lamp, exit (door to the escape route), niche (SOS post, vent), fan
# plus a portal for the ends. The game bends the modules along the road, so one
# set serves straight, curved and climbing tunnels alike.
#
# Written in game space: x left, y up, z along the road; the road runs at y = 0.
# Reference road half width HW; the game stretches the part above the road to the
# real width. Texture coordinates address the shared trim sheet (4 m per repeat).
# Second coordinates address the light map baked here: what the lamps give each
# surface, directly and by bouncing around.
import json
import math
import os
import bmesh
import bpy
import numpy as np
from mathutils import Vector
from build import OUT, ROOT, cycles, log, rows

HW, FACE, WALL, SHELL, L = 6.25, 2.3, 3.9, 0.9, 4.0
STYLES = {
    'mountain': dict(spring=3.4, crown=7.6, arch=True, low='concrete', high='concrete', rib='rib', lamps='wall', color=(1.0, 0.74, 0.42), power=95, outside=False),
    'highway': dict(spring=4.2, crown=7.0, arch=True, low='tiles', high='concrete', rib='panel', lamps='ceiling', color=(1.0, 0.93, 0.82), power=120, outside=True),
    'short': dict(spring=3.0, crown=6.6, arch=True, low='stone', high='brick', rib='stone', lamps='wall', color=(1.0, 0.78, 0.48), power=80, outside=False),
    'underpass': dict(spring=5.7, crown=5.7, arch=False, low='tiles', high='concrete', rib='rib', lamps='centre', color=(0.86, 0.94, 1.0), power=110, outside=True),
}
KINDS = ('plain', 'lamp', 'exit', 'niche', 'fan')
ROW = rows()
LM = (64, 128)  # light map cell of one module: along the road, across the section
CELLS = [(s, k) for s in STYLES for k in KINDS]
LMW, LMH = 8 * LM[0], 3 * LM[1]


def B(v):
    return Vector((v[0], -v[2], v[1]))


class Kit:
    """collects quads with trim coordinates, a glow mask and a light map position"""

    def __init__(self, cell):
        self.v, self.f, self.uv, self.lm, self.col = [], [], [], [], []
        self.cell = cell
        self.inside = 1.0  # stored in the colour's alpha: 0 = open air, lit by the sky

    def lmuv(self, z, t):
        i = self.cell
        # half a texel of margin inside the cell
        u = (i % 8 * LM[0] + 0.5 + max(0, min(1, z / L)) * (LM[0] - 1)) / LMW
        v = (i // 8 * LM[1] + 0.5 + max(0, min(1, t)) * (LM[1] - 1)) / LMH
        return u, v

    def quad(self, pts, row, u, v=(0, 1), t=(0.5, 0.5, 0.5, 0.5), glow=(0, 0, 0)):
        """pts counter-clockwise seen from inside; u: 4 values in metres along the sheet;
        v: share of the row at the first and last edge; t: position across the section"""
        a, b, _ = ROW[row]
        e = 0.0012
        a, b = a + e, b - e
        i = len(self.v)
        self.v += [tuple(p) for p in pts]
        self.f.append(tuple(range(i, i + 4)))
        vs = (v[0], v[0], v[1], v[1]) if len(v) == 2 else v
        self.uv += [(q / 4.0, a + (b - a) * w) for q, w in zip(u, vs)]
        self.lm += [self.lmuv(p[2], w) for p, w in zip(pts, t)]
        self.col += [(*glow, self.inside)] * 4

    def strip(self, p, q, row, t0, t1, v=(0, 1), z0=0.0, z1=L, glow=(0, 0, 0), n=1):
        """band along the road between section points p and q; seen from the side where
        going from p to q turns right when looking along +z"""
        for k in range(n):
            a, b = z0 + (z1 - z0) * k / n, z0 + (z1 - z0) * (k + 1) / n
            self.quad([(p[0], p[1], b), (p[0], p[1], a), (q[0], q[1], a), (q[0], q[1], b)], row, (b, a, a, b), v, (t0, t0, t1, t1), glow)

    def box(self, c, s, row, t, v=(0, 1), glow=None, skip=()):
        """axis-aligned block; glow = (face, colour)"""
        x, y, z = c
        w, h, d = s[0] / 2, s[1] / 2, s[2] / 2
        F = {'+x': [(1, -1, -1), (1, 1, -1), (1, 1, 1), (1, -1, 1)], '-x': [(-1, -1, 1), (-1, 1, 1), (-1, 1, -1), (-1, -1, -1)], '+y': [(-1, 1, -1), (-1, 1, 1), (1, 1, 1), (1, 1, -1)],
             '-y': [(-1, -1, 1), (-1, -1, -1), (1, -1, -1), (1, -1, 1)], '+z': [(-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)], '-z': [(1, -1, -1), (-1, -1, -1), (-1, 1, -1), (1, 1, -1)]}
        for name, q in F.items():
            if name in skip:
                continue
            p = [(x + a * w, y + b * h, z + e * d) for a, b, e in q]
            k = 2 if name[1] != 'z' else 0
            us = [r[k] for r in p]
            hs = [r[1] if name[1] != 'y' else r[0] for r in p]
            lo, hi = min(hs), max(hs) + 1e-6
            g = glow[1] if glow and glow[0] == name else (0, 0, 0)
            a, b, _ = ROW[row]
            self.quad(p, row, us, [v[0] + (v[1] - v[0]) * (r - lo) / (hi - lo) for r in hs], (t,) * 4, g)

    def mesh(self, name):
        me = bpy.data.meshes.new(name)
        me.from_pydata([B(p) for p in self.v], [], self.f)
        for k, data in (('trim', self.uv), ('light', self.lm)):
            l = me.uv_layers.new(name=k)
            l.data.foreach_set('uv', np.array([data[i] for i in range(len(self.v))], np.float32)[[lp.vertex_index for lp in me.loops]].ravel())
        c = me.color_attributes.new('glow', 'FLOAT_COLOR', 'CORNER')
        c.data.foreach_set('color', np.array([self.col[lp.vertex_index] for lp in me.loops], np.float32).ravel())
        me.validate()
        return me


def lerp(a, b, t):
    return [a[i] + (b[i] - a[i]) * t for i in range(2)]


def section(st):
    """inner outline from the left springing over the crown to the right one"""
    xw = HW + WALL
    if not st['arch']:
        return [(xw, st['spring'] - 0.7), (xw - 0.7, st['spring']), (2.6, st['crown']), (0, st['crown']), (-2.6, st['crown']), (-xw + 0.7, st['spring']), (-xw, st['spring'] - 0.7)]
    n = 14
    return [(xw * math.cos(math.pi * k / n), st['spring'] + (st['crown'] - st['spring']) * math.sin(math.pi * k / n)) for k in range(n + 1)]


def tiled(k, p, q, row, t0, t1, up=1.0, z0=0.0, z1=L):
    """cover a flat band with as many courses of a row as fit its height"""
    h = math.hypot(q[0] - p[0], q[1] - p[1])
    n = max(1, round(h / (ROW[row][2] * up)))
    for i in range(n):
        k.strip(lerp(p, q, i / n), lerp(p, q, (i + 1) / n), row, t0 + (t1 - t0) * i / n, t0 + (t1 - t0) * (i + 1) / n, z0=z0, z1=z1)


GREEN, WHITE, AMBER, WARM = (0.10, 0.9, 0.42), (1, 1, 1), (1.0, 0.55, 0.12), (1.0, 0.8, 0.55)


def module(style, kind, cell, low=False):
    st, k, xw = STYLES[style], Kit(cell), HW + WALL
    sec = section(st)
    # positions across the section: 0 .. 1 from the left kerb over the top to the right one
    for s in (1, -1):
        T = (lambda t: t) if s > 0 else (lambda t: 1 - t)

        def st_(p, q, row, t0, t1, v=(0, 1), **kw):
            a, b = (s * (HW + p[0]), p[1]), (s * (HW + q[0]), q[1])
            if s > 0:
                k.strip(a, b, row, T(t0), T(t1), v, **kw)
            else:
                k.strip(b, a, row, T(t1), T(t0), (v[1], v[0]), **kw)
        if not low:
            st_((1.92, 0.012), (1.54, 0.012), 'grate', 0.01, 0.0)                                   # drain
        # crash barrier with its sloping foot, then the raised walkway
        st_((2.42, 0.28), (FACE, 0.0), 'barrier', 0.05, 0.02, (0.34, 0.0))
        st_((2.56, 0.92), (2.42, 0.28), 'barrier', 0.10, 0.05, (1.0, 0.34))
        st_((2.84, 0.92), (2.56, 0.92), 'curb', 0.12, 0.10)
        st_((2.86, 0.45), (2.84, 0.92), 'curb', 0.14, 0.12)
        st_((WALL, 0.45), (2.86, 0.45), 'walkway', 0.18, 0.14, (0, 2) if False else (0, 1))
        door = kind == 'exit' and s > 0
        top = sec[0][1]
        m = min(2.45, top - 0.2)

        def wall(p0, p1, row, t0, t1, z0=0.0, z1=L):
            h, r = p1 - p0, ROW[row][2]
            n = max(1, round(h / r))
            for i in range(n):
                st_((WALL, p0 + h * (i + 1) / n), (WALL, p0 + h * i / n), row, t0 + (t1 - t0) * (i + 1) / n, t0 + (t1 - t0) * i / n, (1, 0), z0=z0, z1=z1)
        tm = 0.18 + 0.12 * (m - 0.45) / max(0.1, top - 0.45)
        if door and not low:
            wall(0.45, m, st['low'], 0.18, tm, 0, 1.35)
            wall(0.45, m, st['low'], 0.18, tm, 2.65, L)
            X = s * (HW + WALL)
            k.box((X + 0.10, 1.48, 2.0), (0.06, 2.06, 1.06), 'panel', 0.22, (0.05, 0.95))
            for z in (1.41, 2.59):
                k.box((X, 1.48, z), (0.16, 2.06, 0.12), 'moulding', 0.22, glow=('-x', GREEN))
            k.box((X, 2.40, 2.0), (0.16, 0.12, 1.30), 'moulding', 0.24)
            if m > 2.46:
                pass
            k.box((X - 0.10, 1.30, 1.72), (0.06, 0.05, 0.34), 'steel' if 'steel' in ROW else 'rivet', 0.22)
            # lit sign above the door, readable from both directions
            x = X - 0.55
            for d in (1, -1):
                k.quad([(x + d * 0.42, 2.72, 2.0 - d * 0.03), (x - d * 0.42, 2.72, 2.0 - d * 0.03), (x - d * 0.42, 3.14, 2.0 - d * 0.03), (x + d * 0.42, 3.14, 2.0 - d * 0.03)], 'signs', (0.01, 0.49, 0.49, 0.01), (0.04, 0.96), (0.28,) * 4, (0.9, 0.9, 0.9))
            k.box((X - 0.05, 2.93, 2.0), (0.12, 0.05, 0.05), 'rivet', 0.28)
        else:
            wall(0.45, m, st['low'], 0.18, tm)
        if top - m > 0.12:
            wall(m, top, st['high'], tm, 0.30)
        if low:
            continue
        # handrail, cable tray, delineators
        st_((WALL - 0.10, 1.36), (WALL - 0.14, 1.36), 'rivet', 0.21, 0.21)
        st_((WALL - 0.14, 1.36), (WALL - 0.14, 1.30), 'rivet', 0.21, 0.21)
        y = top - (0.45 if st['arch'] else 0.25)
        st_((WALL - 0.02, y + 0.16), (WALL - 0.22, y + 0.16), 'cable', 0.29, 0.29)
        st_((WALL - 0.22, y + 0.16), (WALL - 0.22, y), 'cable', 0.29, 0.28)
        st_((WALL - 0.22, y), (WALL - 0.02, y), 'cable', 0.28, 0.28)
        xb = s * (HW + 2.55)
        for d in (1, -1):
            k.quad([(xb + d * 0.05, 0.93, 2 - d * 0.02), (xb - d * 0.05, 0.93, 2 - d * 0.02), (xb - d * 0.05, 1.10, 2 - d * 0.02), (xb + d * 0.05, 1.10, 2 - d * 0.02)], 'signs', (3.6, 3.7, 3.7, 3.6), (0.3, 0.5), (0.11,) * 4, AMBER if s > 0 else (0.75, 0.75, 0.75))
        if kind == 'niche' and s < 0:
            X = s * (HW + WALL)
            k.box((X + 0.16, 1.35, 1.2), (0.34, 1.5, 0.75), 'panel', 0.80, (0.1, 0.9))
            k.quad([(X + 0.335, 0.98, 0.90), (X + 0.335, 0.98, 1.50), (X + 0.335, 1.28, 1.50), (X + 0.335, 1.28, 0.90)][::-1][2:] + [(X + 0.335, 0.98, 0.90), (X + 0.335, 0.98, 1.50), (X + 0.335, 1.28, 1.50), (X + 0.335, 1.28, 0.90)][::-1][:2], 'signs', (1.51, 1.99, 1.99, 1.51), (0.05, 0.95), (0.80,) * 4)
            k.box((X + 0.14, 1.15, 2.05), (0.26, 0.62, 0.26), 'signs', 0.80, (0.3, 0.6))
            k.box((X + 0.08, 1.3, 3.05), (0.12, 1.1, 0.9), 'grate', 0.80, (0.05, 0.95))
            x = X + 0.55
            for d in (1, -1):
                k.quad([(x + d * 0.30, 2.55, 1.2 - d * 0.04), (x - d * 0.30, 2.55, 1.2 - d * 0.04), (x - d * 0.30, 2.95, 1.2 - d * 0.04), (x + d * 0.30, 2.95, 1.2 - d * 0.04)], 'signs', (1.01, 1.49, 1.49, 1.01), (0.04, 0.96), (0.78,) * 4, (0.8, 0.8, 0.8))
    # ceiling
    n = len(sec) - 1
    step = 2 if low and st['arch'] else 1
    for i in range(0, n, step):
        a, b = sec[i], sec[i + step]
        t0, t1 = 0.30 + 0.40 * i / n, 0.30 + 0.40 * (i + step) / n
        if step == 2 or math.hypot(b[0] - a[0], b[1] - a[1]) < 1.6 * ROW[st['high']][2]:
            k.strip(b, a, st['high'], t1, t0, (i % 2, 1 - i % 2) if st['high'] == 'concrete' else (1, 0))
        else:
            tiled(k, b, a, st['high'], t1, t0)
    if not low:
        # rib over the joint between two modules
        for z0, z1 in ((0.0, 0.22), (L - 0.22, L)):
            outer = [(xw, 0.45)] + sec + [(-xw, 0.45)]
            inn = [(x * (1 - 0.16 / xw), y - (0.16 if 0 < i < len(outer) - 1 and st['arch'] else 0.0 if i in (0, len(outer) - 1) else 0.34)) for i, (x, y) in enumerate(outer)]
            m_ = len(outer) - 1
            for i in range(m_):
                t0, t1 = 0.18 + 0.64 * i / m_, 0.18 + 0.64 * (i + 1) / m_
                k.strip(inn[i + 1], inn[i], st['rib'], t1, t0, (0.05, 0.95) if z0 == 0 else (0.95, 0.05), z0=z0, z1=z1)
                z, d = (z1, 1) if z0 == 0 else (z0, -1)
                p = [(*inn[i], z), (*outer[i], z), (*outer[i + 1], z), (*inn[i + 1], z)]
                k.quad(p if d < 0 else p[::-1], 'curb', (0, 0.2, 0.2, 0), (0.1, 0.9), (t0, t0, t1, t1))
        lamp = kind in ('lamp',)
        if lamp:
            c = tuple(v for v in st['color'])
            if st['lamps'] == 'wall':
                for s in (1, -1):
                    k.box((s * (HW + WALL - 0.45), st['spring'] + 0.55, 2.0), (0.34, 0.20, 1.5), 'rivet', 0.32 if s > 0 else 0.68, glow=('-y', c))
            elif st['lamps'] == 'ceiling':
                for x in (3.0, -3.0):
                    y = st['spring'] + (st['crown'] - st['spring']) * math.sqrt(1 - (x / xw) ** 2) - 0.30
                    k.box((x, y, 2.0), (0.46, 0.14, 2.6), 'rivet', 0.5, glow=('-y', c))
                    for z in (1.1, 2.9):
                        k.box((x, y + 0.2, z), (0.05, 0.3, 0.05), 'rivet', 0.5, skip=('+y', '-y'))
            else:
                for x in (2.1, -2.1):
                    k.box((x, st['crown'] - 0.12, 2.0), (0.30, 0.16, 2.9), 'rivet', 0.5, glow=('-y', c))
            # low emergency light on both walls
            for s in (1, -1):
                k.box((s * (HW + WALL - 0.03), 0.80, 3.0), (0.08, 0.10, 0.36), 'moulding', 0.19 if s > 0 else 0.81, glow=('-x' if s > 0 else '+x', GREEN))
        if kind == 'fan':
            for x in (2.9, -2.9):
                y = (st['spring'] + (st['crown'] - st['spring']) * math.sqrt(1 - (x / xw) ** 2) if st['arch'] else st['crown']) - 0.95
                N, r = 14, 0.52
                for i in range(N):
                    a, b = 2 * math.pi * i / N, 2 * math.pi * (i + 1) / N
                    p, q = (x + math.cos(a) * r, y + math.sin(a) * r), (x + math.cos(b) * r, y + math.sin(b) * r)
                    k.strip(p, q, 'rivet', 0.5, 0.5, (0.2, 0.8), z0=0.6, z1=3.4)
                    for z, d in ((0.6, -1), (3.4, 1)):
                        w = [(x, y, z), (*p, z), (*q, z), (x, y, z)]
                        k.quad(w if d > 0 else w[::-1], 'grate', (0, 0.1, 0.1, 0), (0.3, 0.7), (0.5,) * 4)
                for z in (1.2, 2.8):
                    k.box((x, y + 0.72, z), (0.10, 0.5, 0.10), 'rivet', 0.5, skip=('+y', '-y'))
        if kind == 'plain' and style == 'highway':
            for z in (1.0, 3.0):  # exhaust grilles in the crown
                k.box((0, st['crown'] - 0.05, z), (1.5, 0.1, 0.9), 'grate', 0.5, skip=('+y',))
    if st['outside']:
        outside(k, st, low)
    return k


def backing(style, cell):
    """a plain shell just behind the lining: hairline cracks between modules show this
    instead of the sky"""
    st, k = STYLES[style], Kit(cell)
    xw = HW + WALL
    o = [(xw + 0.14, -0.3), (xw + 0.14, 1.6)] + [(x * (1 + 0.14 / xw), y + 0.12) for x, y in section(st)] + [(-xw - 0.14, 1.6), (-xw - 0.14, -0.3)]
    for i in range(len(o) - 1):
        k.strip(o[i + 1], o[i], 'concrete', 0.18 + 0.64 * (i + 1) / (len(o) - 1), 0.18 + 0.64 * i / (len(o) - 1), z0=-0.05, z1=L + 0.05)
    return k


def outside(k, st, low):
    """the building around a tunnel that stands in the open: facade, deck, parapet"""
    xo, deck = HW + WALL + SHELL, st['crown'] + SHELL
    k.inside = 0.0
    for s in (1, -1):
        def so(p, q, row, v=(0, 1), **kw):
            a, b = (s * p[0], p[1]), (s * q[0], q[1])
            (k.strip(a, b, row, 0.5, 0.5, v, **kw) if s > 0 else k.strip(b, a, row, 0.5, 0.5, (v[1], v[0]), **kw))
        so((xo + 0.12, -1.2), (xo + 0.12, 0.62), 'stone', (0, 1))
        so((xo + 0.12, 0.62), (xo, 0.70), 'curb')
        y, n = 0.70, max(1, round((deck - 0.4 - 0.70) / 0.75))
        h = (deck - 0.4 - 0.70) / n
        for i in range(n):
            so((xo, y + i * h), (xo, y + (i + 1) * h), 'concrete' if i % 3 != 1 else 'tiles' if st['low'] == 'tiles' else 'brick')
        so((xo, deck - 0.4), (xo + 0.22, deck - 0.34), 'moulding')
        so((xo + 0.22, deck - 0.34), (xo + 0.22, deck + 0.10), 'moulding')
        so((xo + 0.22, deck + 0.10), (xo + 0.16, deck + 0.16), 'curb')
        so((xo + 0.16, deck + 0.16), (xo + 0.16, deck + 1.02), 'barrier')
        so((xo + 0.16, deck + 1.02), (xo - 0.12, deck + 1.02), 'curb')
        so((xo - 0.12, deck + 1.02), (xo - 0.12, deck), 'barrier', (1, 0))
        if not low:
            for z in (0.0, L - 0.16):  # pilasters
                k.box((s * (xo + 0.09), (deck - 0.4 + 0.7) / 2, z + 0.08), (0.26, deck - 1.1, 0.16), 'rib', 0.5, skip=('+y', '-y'))
    n = 4 if low else 20
    for i in range(n):
        a, b = xo - 0.12 - (2 * xo - 0.24) * i / n, xo - 0.12 - (2 * xo - 0.24) * (i + 1) / n
        k.strip((a, deck), (b, deck), 'walkway', 0.5, 0.5)


def portal(style):
    """end wall with the opening cut into it, seen when driving towards +z"""
    st, k, xw = STYLES[style], Kit(23), HW + WALL
    row = {'mountain': 'stone', 'short': 'brick', 'highway': 'concrete', 'underpass': 'concrete'}[style]
    k.inside = 0.0
    top = st['crown'] + (2.1 if not st['outside'] else SHELL + 1.02)
    half = xw + (15.0 if not st['outside'] else SHELL + 0.16)
    front = -0.55
    rise = lambda x: top - max(0.0, abs(x) - xw - 1.4) * (0.62 if not st['outside'] else 0.0)

    def edge(y):  # half width of the opening at height y
        if y <= st['spring'] if st['arch'] else y <= st['spring'] - 0.7:
            return xw
        if y >= st['crown']:
            return 0.0
        if st['arch']:
            return xw * math.sqrt(max(0, 1 - ((y - st['spring']) / (st['crown'] - st['spring'])) ** 2))
        return xw - 0.7 * (y - st['spring'] + 0.7) / 0.7
    h = ROW[row][2]
    n = math.ceil((top + 1.0) / h)
    for s in (1, -1):
        for i in range(n):
            y0, y1 = -1.0 + i * h, min(top, -1.0 + (i + 1) * h)
            if y1 <= y0:
                continue
            sub = 3 if st['arch'] and y1 > st['spring'] and y0 < st['crown'] else 1
            for q in range(sub):
                a, b = y0 + (y1 - y0) * q / sub, y0 + (y1 - y0) * (q + 1) / sub
                xa, xb = edge(a), edge(b)
                # the wall steps down with the land behind it
                out = half if st['outside'] else min(half, xw + 1.4 + (top - b) / 0.62)
                nx = max(1, round((out - max(xa, xb)) / 4))
                for j in range(nx):
                    p = [(xa + (out - xa) * j / nx, a), (xa + (out - xa) * (j + 1) / nx, a), (xb + (out - xb) * (j + 1) / nx, b), (xb + (out - xb) * j / nx, b)]
                    w = [(s * x, y, front) for x, y in p]
                    k.quad(w[::-1] if s > 0 else w, row, [abs(r[0]) for r in (w[::-1] if s > 0 else w)], [(r[1] - y0) / (y1 - y0) * (y1 - y0) / h for r in (w[::-1] if s > 0 else w)])
        # coping
        m = 6 if not st['outside'] else 3
        for j in range(m):
            a, b = half * j / m, half * (j + 1) / m
            ya, yb = max(rise(a), 0.4), max(rise(b), 0.4)
            f = [((s * a, ya + 0.28, front - 0.16), (s * b, yb + 0.28, front - 0.16)), ((s * a, ya - 0.10, front - 0.16), (s * b, yb - 0.10, front - 0.16)), ((s * a, ya + 0.28, 0.9), (s * b, yb + 0.28, 0.9))]
            q = [f[1][0], f[1][1], f[0][1], f[0][0]]
            k.quad(q[::-1] if s > 0 else q, 'moulding' if st['outside'] else 'curb', [p[0] for p in (q[::-1] if s > 0 else q)], (1, 0) if s > 0 else (0, 1))
            q = [f[0][0], f[0][1], f[2][1], f[2][0]]
            k.quad(q[::-1] if s > 0 else q, 'curb', [p[0] for p in (q[::-1] if s > 0 else q)], (1, 0) if s > 0 else (0, 1))
        k.box((s * (half + 0.05), max(rise(half), 0.4) / 2 - 0.4, 0.15), (0.12, max(rise(half), 0.4) + 1.3, 1.7), row, 0.5, skip=('+y', '-y'))
    # ring of stones / steel frame around the opening, returning into the tunnel
    out = [(xw, -0.1), (xw, 1.2), (xw, 2.3)] + section(st) + [(-xw, 2.3), (-xw, 1.2), (-xw, -0.1)]
    out = [p for i, p in enumerate(out) if i == 0 or p != out[i - 1]]
    grow = 0.62
    c = (0, st['spring'] * 0.6)
    ring = []
    for x, y in out:
        if y <= st['spring'] - (0 if st['arch'] else 0.7):
            ring.append((x + math.copysign(grow, x), y))
        else:
            d = math.hypot(x, y - st['spring'] + (0.7 if not st['arch'] else 0))
            ring.append((x * (1 + grow / d), y + (y - st['spring'] + (0.7 if not st['arch'] else 0)) * grow / d))
    zf = front - 0.22
    inner = [(x * (1 - 0.05 / xw), y - (0.05 if y > 2.4 else 0)) for x, y in out]
    rr = {'mountain': 'stone', 'short': 'stone', 'highway': 'panel', 'underpass': 'hazard'}[style]
    length = 0
    for i in range(len(out) - 1):
        d = math.hypot(out[i + 1][0] - out[i][0], out[i + 1][1] - out[i][1])
        q = [(*inner[i], zf), (*ring[i], zf), (*ring[i + 1], zf), (*inner[i + 1], zf)]
        k.quad(q[::-1], rr, (length + d, length + d, length, length), (0, 1, 1, 0))
        q = [(*ring[i], zf), (*ring[i], front), (*ring[i + 1], front), (*ring[i + 1], zf)]
        k.quad(q[::-1], 'curb', (length + d, length + d, length, length), (0, 1, 1, 0))
        q = [(*inner[i], 0.3), (*inner[i], zf), (*inner[i + 1], zf), (*inner[i + 1], 0.3)]
        k.quad(q[::-1], rr if rr != 'hazard' else 'rib', (length + d, length + d, length, length), (0, 1, 1, 0))
        length += d
    # signs over the entrance
    y = st['crown'] + 0.95 if st['outside'] else st['crown'] + 1.0
    for x, u in ((0, 5), (-1.5, 6), (1.5, 6)):
        w = 0.5 if x == 0 else 0.36
        k.quad([(x + w, y - w * 0.5, zf - 0.03), (x - w, y - w * 0.5, zf - 0.03), (x - w, y + w * 0.5, zf - 0.03), (x + w, y + w * 0.5, zf - 0.03)], 'signs', [(u + q) * 0.5 for q in (0.02, 0.98, 0.98, 0.02)], (0.03, 0.97), glow=(0.35, 0.35, 0.35))
    if style == 'highway':
        # louvres in front of the entrance: eyes get used to the dark in steps
        for i in range(6):
            z = front - 1.0 - i * 1.5
            k.box((0, st['crown'] + 0.35, z), (2 * xw + 0.8, 0.5, 0.16), 'rivet', 0.5)
        for s in (1, -1):
            k.box((s * (xw + 0.45), (st['crown'] + 0.6) / 2, front - 5.0), (0.22, st['crown'] + 0.6, 9.4), 'concrete', 0.5, skip=('-y',))
    return k


def flat(name, base, strength=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*base, 1)
    b.inputs['Roughness'].default_value = 0.8
    return m


def lit(name, st):
    """surfaces while baking: trim colours are approximated by one albedo, faces that
    glow send out light"""
    m = flat(name, (0.55, 0.54, 0.52))
    N, K = m.node_tree.nodes, m.node_tree.links
    a = N.new('ShaderNodeVertexColor')
    a.layer_name = 'glow'
    b = N['Principled BSDF']
    K.new(a.outputs[0], b.inputs['Emission Color'])
    b.inputs['Emission Strength'].default_value = 1.0
    t = N.new('ShaderNodeTexImage')
    t.name = 'bake'
    return m


def run(args):
    sc = cycles(int(args[0]) if args else 96)
    w = bpy.data.worlds.new('w')
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0, 0, 0, 1)
    img = bpy.data.images.new('light', LMW, LMH, alpha=False, float_buffer=True)
    img.colorspace_settings.name = 'Non-Color'
    kits, meshes = {}, {}
    for i, (s, kd) in enumerate(CELLS):
        kits[s, kd] = module(s, kd, i)
        meshes[s, kd] = kits[s, kd].mesh(f'{s}_{kd}')
    # ---- light: a run of nine modules, the middle one is recorded
    road = flat('road', (0.10, 0.10, 0.10))
    floor = {}
    for s, st in STYLES.items():
        mat = lit(s, st)
        mat.node_tree.nodes['bake'].image = img
        mat.node_tree.nodes.active = mat.node_tree.nodes['bake']
        mat.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 0.0
        for kd in KINDS:
            me = meshes[s, kd]
            me.materials.clear()
            me.materials.append(mat)
            obs = []

            def put(which, z, target=False):
                o = bpy.data.objects.new('m', me if target else meshes[s, which])
                o.location = (0, -z, 0)
                if not target and not o.data.materials:
                    o.data.materials.append(mat)
                sc.collection.objects.link(o)
                obs.append(o)
                return o
            tgt = put(kd, 0, True)
            for d in (1, 2, 3, 4):
                for e in (1, -1):
                    # lamps alternate with the other kinds
                    put('lamp' if (d % 2 == 1) != (kd == 'lamp') else 'plain', e * d * L)
            r = bpy.data.meshes.new('r')
            r.from_pydata([(-12, 20, 0), (12, 20, 0), (12, -24, 0), (-12, -24, 0)], [], [(0, 1, 2, 3)])
            r.materials.append(road)
            ro = bpy.data.objects.new('r', r)
            sc.collection.objects.link(ro)
            obs.append(ro)
            # area lights at the lamps: far less noise than glowing quads
            for z in [q * L for q in range(-4, 5) if (q % 2 == 0) == (kd == 'lamp')]:
                xs = {'wall': [(HW + WALL - 0.45, st['spring'] + 0.43), (-HW - WALL + 0.45, st['spring'] + 0.43)], 'ceiling': [(3, st['spring'] + (st['crown'] - st['spring']) * math.sqrt(1 - (3 / (HW + WALL)) ** 2) - 0.40), (-3, st['spring'] + (st['crown'] - st['spring']) * math.sqrt(1 - (3 / (HW + WALL)) ** 2) - 0.40)], 'centre': [(2.1, st['crown'] - 0.23), (-2.1, st['crown'] - 0.23)]}[st['lamps']]
                for x, y in xs:
                    la = bpy.data.lights.new('a', 'AREA')
                    la.shape, la.size, la.size_y, la.energy, la.color = 'RECTANGLE', 0.35, 1.8, st['power'], st['color']
                    lo = bpy.data.objects.new('a', la)
                    lo.location = (x, -z - 2.0, y)
                    if st['lamps'] == 'wall':  # turned towards the road
                        lo.rotation_euler = (0, math.radians(28) * (1 if x > 0 else -1), 0)
                    sc.collection.objects.link(lo)
                    obs.append(lo)
            me.uv_layers.active = me.uv_layers['light']
            bpy.ops.object.select_all(action='DESELECT')
            tgt.select_set(True)
            bpy.context.view_layer.objects.active = tgt
            b = sc.render.bake
            b.use_pass_direct, b.use_pass_indirect, b.use_pass_color = True, True, False
            bpy.ops.object.bake(type='DIFFUSE', use_clear=False, margin=2)
            for o in obs:
                bpy.data.objects.remove(o, do_unlink=True)
        log('light', s)
    px = np.empty(LMW * LMH * 4, np.float32)
    img.pixels.foreach_get(px)
    px = px.reshape(LMH, LMW, 4)[..., :3]
    # light noise is smoothed along the road inside each cell only
    for i in range(len(CELLS)):
        y, x = i // 8 * LM[1], i % 8 * LM[0]
        c = px[y:y + LM[1], x:x + LM[0]].copy()
        # single bright texels are sampling noise: a 3 x 3 median removes them
        q = np.pad(c, ((1, 1), (1, 1), (0, 0)), 'edge')
        c = np.median(np.stack([q[a:a + c.shape[0], b:b + c.shape[1]] for a in range(3) for b in range(3)]), axis=0)
        for ax, m in ((1, 'edge'), (1, 'edge'), (0, 'edge')):
            p = np.pad(c, [(1, 1) if a == ax else (0, 0) for a in range(3)], m)
            s0, s1, s2 = [np.take(p, range(q, q + c.shape[ax]), ax) for q in (0, 1, 2)]
            c = s0 * 0.25 + s1 * 0.5 + s2 * 0.25
        px[y:y + LM[1], x:x + LM[0]] = c
    peak = float(np.percentile(px, 99.7))
    log('light map peak', round(peak, 3), 'mean per style', [round(float(px[(i // 8) * LM[1]:(i // 8 + 1) * LM[1], (i % 8) * LM[0]:(i % 8 + 1) * LM[0]].mean()), 3) for i in range(0, 20, 5)])
    out = bpy.data.images.new('tunnel_light', LMW, LMH, alpha=False)
    out.colorspace_settings.name = 'Non-Color'
    enc = np.sqrt(np.clip(px / peak, 0, 1))  # square root coding keeps the dark end smooth
    out.pixels.foreach_set(np.dstack([enc, np.ones(enc.shape[:2], np.float32)]).astype(np.float32).ravel())
    out.file_format = 'WEBP'
    out.filepath_raw = os.path.join(OUT, 'tunnel_light.webp')
    out.save(quality=92)
    # ---- geometry
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    white = flat('trim', (1, 1, 1))
    names = []

    def ship(name, me):
        me.materials.clear()
        me.materials.append(white)
        o = bpy.data.objects.new(name, me)
        sc.collection.objects.link(o)
        names.append((name, len(me.polygons) * 2))
    for i, (s, kd) in enumerate(CELLS):
        ship(f'{s}_{kd}_0', meshes[s, kd])
    for s in STYLES:
        ship(f'{s}_plain_1', module(s, 'plain', list(STYLES).index(s) * 5, True).mesh(f'{s}_low'))
        ship(f'{s}_back', backing(s, list(STYLES).index(s) * 5).mesh(f'{s}_back'))
        ship(f'{s}_portal', portal(s).mesh(f'{s}_portal'))
    bpy.ops.object.select_all(action='SELECT')
    path = os.path.join(OUT, 'tunnel.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_texcoords=True, export_normals=True, export_materials='EXPORT', export_vertex_color='ACTIVE' if True else 'NONE', export_all_vertex_colors=True,
                              export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7, export_draco_position_quantization=14, export_draco_normal_quantization=8, export_draco_texcoord_quantization=14, export_draco_color_quantization=8,
                              export_cameras=False, export_lights=False, export_animations=False, export_extras=False)
    json.dump({'peak': round(peak, 4), 'module': L, 'reference': HW}, open(os.path.join(ROOT, 'src', 'render', 'structures', 'tunnel.json'), 'w'))
    log('exported', round(os.path.getsize(path) / 1024), 'KB', names)
