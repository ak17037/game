# Cockpit interiors for the in-car camera, one per car, built by build_cars.py.
#
# The cabin is fitted to the outside shape of the car: rays against the finished body
# find the windscreen, the roof and the sills, so nothing pokes through the bodywork.
# It is a separate model (assets/cars/<id>_cockpit.glb), loaded for the player's car
# only and drawn only while the camera sits inside.
#
# Nodes the game looks for (src/render/cockpit.js):
#   cabin       everything fixed to the chassis
#   wheel       steering wheel with gloves; turns about its own z axis, origin at the hub
#   upperarm    from the shoulder, along +z; forearm: from the elbow, along +z to the wrist.
#               The game bends both at the elbow, so an arm never stretches
#   eye, shoulder, wrist   empties: driver's eye, left shoulder, left wrist (child of wheel)
# Material names say how a surface is lit; its colour, with baked ambient occlusion, is
# in the vertices: ck_soft (leather), ck_suede, ck_plastic, ck_gloss, ck_metal, ck_carbon,
# ck_suit and ck_accent (team colours), ck_glove, ck_glow (light strips), ck_info (centre
# screen), ck_mirror (rear view), ck_screen (live display).
import bpy, bmesh, math, random
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

FINISH = ('ck_soft', 'ck_suede', 'ck_plastic', 'ck_gloss', 'ck_metal', 'ck_carbon', 'ck_suit', 'ck_accent', 'ck_glove', 'ck_glow', 'ck_info', 'ck_mirror', 'ck_screen')
LIT = ('ck_screen', 'ck_info', 'ck_glow', 'ck_mirror')  # shine by themselves: no baked shade
ARM_U, ARM_F = 0.29, 0.255

# x: driver's seat, head: front edge of the roof (z), dash: height of the dashboard,
# sill: lower edge of the side window, roof: half width of the roof panel,
# base: lower front corner of the windscreen, eye: height below the roof
CARS = {
    'apex':      dict(x=0.38, head=0.03, dash=0.800, sill=0.775, roof=0.47, base=(0.69, 0.80, 0.68), wheel='yoke', cage=True),
    'proto':     dict(x=0.00, head=0.22, dash=0.690, sill=0.665, roof=0.25, base=(0.35, 0.69, 0.90), wheel='yoke', cage=True),
    'nightfall': dict(x=0.36, head=0.13, dash=0.765, sill=0.735, roof=0.46, base=(0.60, 0.79, 0.86), wheel='round', cage=False),
    'rally':     dict(x=0.38, head=-0.53, dash=0.985, sill=0.965, roof=0.50, base=(0.68, 1.01, 0.18), wheel='round', cage=True),
    'volt':      dict(x=0.38, head=-0.05, dash=0.900, sill=0.835, roof=0.48, base=(0.69, 0.88, 0.68), wheel='square', cage=False),
}

def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [((v + 0.055) / 1.055) ** 2.4 if v > 0.04045 else v / 12.92 for v in c]

BLACK, DARK, GREY, LIGHT = '#3b3d41', '#222327', '#5c6066', '#d3d6da'


class Cockpit:
    def __init__(self, H, spec, shell):
        # H: the helpers of build_cars.py; shell: (points, faces, is_glass) of the body, game space
        self.H, self.spec, self.B = H, spec, H['B']
        self.P, self.F, self.glass = shell
        self.tree = BVHTree.FromPolygons(self.P, self.F)
        self.parts = {'cabin': [], 'wheel': [], 'upperarm': [], 'forearm': []}
        for n in FINISH:
            H['mat'](n)

    # ------------------------------------------------------------ measuring the body
    def top(self, x, z):
        def drop(x, z):
            h = self.tree.ray_cast(Vector((x, 3, z)), Vector((0, -1, 0)))
            return h[0].y if h[0] else 0
        y = drop(x, z)
        # fell through a gap between two panels: the highest point close by is the body
        return y if y > 0.6 else max(drop(x + dx, z + dz) for dx in (-0.03, 0, 0.03) for dz in (-0.04, 0, 0.04))

    def side(self, y, z):
        h = self.tree.ray_cast(Vector((0.0, y, z)), Vector((1, 0, 0)))
        return h[0].x if h[0] else 0.6

    def fit(self, p, inset=0.02):
        """the point on the body in the direction of p, moved inwards"""
        c = Vector((0, self.eye.y - 0.12, self.eye.z + 0.1))
        d = (Vector(p) - c).normalized()
        h = self.tree.ray_cast(c, d, 3)
        q = h[0] if h[0] else Vector(p)
        return tuple(q - d * inset)

    # ------------------------------------------------------------ making parts
    def add(self, o, finish='ck_soft', color=BLACK, node='cabin'):
        """give an object its finish and colour and file it under a node"""
        o.data.materials.clear()
        o.data.materials.append(self.H['MATS'][finish])
        for p in o.data.polygons:
            p.material_index = 0
        a = o.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
        c = (*lin(color), 1)
        for e in a.data:
            e.color = c
        if not o.data.uv_layers:
            uv = o.data.uv_layers.new(name='UVMap')
            for p in o.data.polygons:  # box projection, one weave repeat per 10 cm
                n = [abs(v) for v in p.normal]
                k = n.index(max(n))
                for li in p.loop_indices:
                    v = o.data.vertices[o.data.loops[li].vertex_index].co
                    uv.data[li].uv = [(v[i]) * 10 for i in range(3) if i != k]
        self.parts[node].append(o)
        return o

    def grid(self, rows, finish='ck_soft', color=BLACK, node='cabin', see=None, levels=0):
        """a surface through rows of points, facing the point `see` (the eye)"""
        bm = bmesh.new()
        vs = [[bm.verts.new(self.B(*p)) for p in r] for r in rows]
        for i in range(len(rows) - 1):
            for j in range(len(rows[0]) - 1):
                bm.faces.new((vs[i][j], vs[i + 1][j], vs[i + 1][j + 1], vs[i][j + 1]))
        bm.normal_update()
        e = self.B(*(see or self.eye))
        s = sum((e - f.calc_center_median()).normalized().dot(f.normal) * f.calc_area() for f in bm.faces)
        if s < 0:
            bmesh.ops.reverse_faces(bm, faces=bm.faces)
        o = self.H['mesh_obj']('grid', bm, ['ck_soft'])
        if levels:
            self.H['subdivide'](o, levels)
        self.H['smooth'](o, 0.7)
        return self.add(o, finish, color, node)

    def box(self, size, at, finish='ck_soft', color=BLACK, rot=(0, 0, 0), bevel=0.004, node='cabin'):
        return self.add(self.H['box']('box', size, at, 'ck_soft', rot=rot, bevel=bevel), finish, color, node)

    def tube(self, pts, r, finish='ck_metal', color=LIGHT, node='cabin', curve=True, samples=18, sides=10):
        H = self.H
        sides = max(sides, 16 if r > 0.011 else 10)
        o = H['smooth_tube']('t', pts, r, 'ck_soft', samples=samples, sides=sides) if curve and len(pts) > 2 else H['tube']('t', pts, r, 'ck_soft', sides)
        return self.add(o, finish, color, node)

    def ball(self, at, radii, finish='ck_soft', color=BLACK, node='cabin', segs=16, rings=10):
        return self.add(self.H['ellipsoid']('e', at, radii, 'ck_soft', segs, rings), finish, color, node)

    def disc(self, at, r, depth, finish='ck_soft', color=BLACK, node='cabin', segs=20):
        """a knob or button facing the driver"""
        o = self.H['lathe']('d', [(r, 0.0), (r, -depth), (r * 0.8, -depth * 1.15), (0.0004, -depth * 1.15)], segs, [0, 0, 0], ['ck_soft'])
        o.data.transform(Matrix.Rotation(math.pi / 2, 4, 'Z'))  # the lathe turns around x: point it backwards (-z)
        zs = [-v.co.y for v in o.data.vertices]
        if abs(min(zs)) < abs(max(zs)):
            o.data.transform(Matrix.Rotation(math.pi, 4, 'Z'))
        o.data.transform(Matrix.Translation(self.B(*at)))
        return self.add(o, finish, color, node)

    def screen(self, at, w, h, tilt, node='cabin', finish='ck_screen', crop=(0, 1)):
        """live display; u runs from the driver's left to the right, v downwards in glTF"""
        c, s = math.cos(tilt), math.sin(tilt)
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new('UVMap')
        vs, tx = [], [(0, 0), (1, 0), (1, 1), (0, 1)]
        for (u, v) in tx:
            x, y = (0.5 - u) * w, (v - 0.5) * h
            vs.append(bm.verts.new(self.B(at[0] + x, at[1] + y * c, at[2] + y * s)))
        f = bm.faces.new(vs)
        f.normal_update()
        if -f.normal.y > 0:  # must look towards -z in game space
            f.normal_flip()
        for l in f.loops:
            u, v = tx[vs.index(l.vert)]
            l[uv].uv = (crop[0] + u * (crop[1] - crop[0]), 1 - v if finish == 'ck_mirror' else v)  # a drawn picture starts at its lower edge
        o = self.H['mesh_obj']('screen', bm, ['ck_soft'])
        self.box((w + 0.016, h + 0.016, 0.018), (at[0], at[1] - 0.010 * s, at[2] + 0.0115), 'ck_gloss', DARK, rot=(tilt, 0, 0), bevel=0.004, node=node)
        return self.add(o, finish, '#ffffff', node)

    def stitches(self, pts, color='#d9d2c4', node='cabin', step=0.011, r=0.0014):
        """a seam: short thread segments along a line of points"""
        P = [Vector(p) for p in pts]
        bm = bmesh.new()
        left = 0.0
        for a, b in zip(P, P[1:]):
            d, L = (b - a).normalized(), (b - a).length
            t = left
            while t + step * 0.62 < L:
                p, q = a + d * t, a + d * (t + step * 0.62)
                side = d.orthogonal().normalized() * r
                up = d.cross(side).normalized() * r
                ring = [[bm.verts.new(self.B(*(c + side * x + up * y))) for x, y in ((1, 0), (0, 1), (-1, 0), (0, -1))] for c in (p, q)]
                for k in range(4):
                    bm.faces.new((ring[0][k], ring[0][(k + 1) % 4], ring[1][(k + 1) % 4], ring[1][k]))
                t += step
            left = t - L
        if not bm.verts:
            bm.free()
            return
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        o = self.H['mesh_obj']('seam', bm, ['ck_soft'])
        self.H['smooth'](o)
        self.add(o, 'ck_plastic', color, node)

    def ring(self, at, r, t, axis='z', finish='ck_metal', color=LIGHT, node='cabin', n=24):
        q = [(r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n)) for k in range(n + 1)]
        P = {'z': lambda u, v: (at[0] + u, at[1] + v, at[2]), 'y': lambda u, v: (at[0] + u, at[1], at[2] + v), 'x': lambda u, v: (at[0], at[1] + u, at[2] + v)}[axis]
        return self.add(self.H['tube']('ring', [P(u, v) for u, v in q], t, 'ck_soft', 8), finish, color, node)

    def vent(self, x, y, z, w=0.105, h=0.048):
        self.box((w + 0.012, h + 0.012, 0.012), (x, y, z + 0.006), 'ck_metal', '#8f9499', bevel=0.004)
        self.box((w, h, 0.010), (x, y, z - 0.0005), 'ck_plastic', '#08090a', bevel=0.002)
        for k in range(5):
            self.box((w - 0.006, 0.0032, 0.014), (x, y + (k - 2) * h / 5.4, z - 0.007), 'ck_plastic', '#5a5d62', rot=(0.45, 0, 0), bevel=0)
        self.box((0.007, 0.013, 0.010), (x, y, z - 0.015), 'ck_accent', '#ffffff', bevel=0.002)

    # ------------------------------------------------------------ steering wheel and hands
    def steering(self, kind):
        """built around the hub in the plane of the rim; the driver looks along +z"""
        W = 'wheel'
        rx, ry = {'round': (0.165, 0.160), 'square': (0.165, 0.128), 'yoke': (0.145, 0.105), 'formula': (0.140, 0.070)}[kind]
        e = {'round': 1.0, 'square': 0.62, 'yoke': 0.5, 'formula': 0.45}[kind]
        open_top = kind in ('yoke', 'formula')
        a0, a1 = (math.radians(128), math.radians(412)) if open_top else (0, 2 * math.pi)
        rim = []
        n = 44
        for k in range(n + 1):
            a = a0 + (a1 - a0) * k / n
            c, s = math.cos(a), math.sin(a)
            y = math.copysign(abs(s) ** e, s) * ry
            if kind == 'round' and y < -0.125:
                y = -0.125 - (abs(y) - 0.125) * 0.2  # flat bottom
            rim.append((math.copysign(abs(c) ** e, c) * rx, y, 0))
        self.tube(rim, 0.0155 if kind != 'round' else 0.0145, 'ck_plastic', '#2f3135', W, curve=False)
        if not open_top:
            self.tube([(x * 1.0, y, 0) for x, y, _ in rim[n // 4 - 2:n // 4 + 3]], 0.0165, 'ck_soft', '#c9a227' if kind == 'round' else '#8c9196', W, curve=False)
        gx = rx
        # hub and spokes
        hub = [(-gx + 0.01, 0.022), (-0.07, 0.046), (0.07, 0.046), (gx - 0.01, 0.022), (gx - 0.01, -0.022), (0.06, -0.05), (0.045, -ry + 0.004), (-0.045, -ry + 0.004), (-0.06, -0.05), (-gx + 0.01, -0.022)]
        if open_top:
            hy = 0.060 if kind == 'yoke' else 0.056
            hub = [(-gx + 0.012, 0.045), (-0.10, hy), (0.10, hy), (gx - 0.012, 0.045), (gx - 0.012, -0.035), (0.085, -ry + 0.006), (-0.085, -ry + 0.006), (-gx + 0.012, -0.035)]
        if kind == 'round':
            # three spokes of two rails each around a hub
            for sg in (1, -1):
                self.tube([(sg * 0.030, 0.026, 0), (sg * 0.095, 0.030, -0.004), (sg * (rx - 0.004), 0.034, 0)], 0.0085, 'ck_metal', '#74797f', W)
                self.tube([(sg * 0.030, -0.020, 0), (sg * 0.095, -0.022, -0.004), (sg * (rx - 0.004), -0.030, 0)], 0.0085, 'ck_metal', '#74797f', W)
                self.tube([(sg * 0.020, -0.030, 0), (sg * 0.026, -0.085, -0.002), (sg * 0.034, -ry + 0.034, 0)], 0.0085, 'ck_metal', '#74797f', W)
                self.box((0.066, 0.062, 0.022), (sg * 0.080, 0.005, -0.004), 'ck_carbon', '#ffffff', bevel=0.006, node=W)
            self.disc((0, 0, 0.004), 0.052, 0.012, 'ck_carbon', '#ffffff', W, 32)
        else:
            bm = bmesh.new()
            a = [bm.verts.new(self.B(x, y, -0.007)) for x, y in hub]
            b = [bm.verts.new(self.B(x, y, 0.010)) for x, y in hub]
            bm.faces.new(a)
            bm.faces.new(b[::-1])
            for i in range(len(hub)):
                j = (i + 1) % len(hub)
                bm.faces.new((a[j], a[i], b[i], b[j]))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            o = self.H['mesh_obj']('hub', bm, ['ck_soft'])
            self.H['smooth'](o, 0.5)
            self.add(o, 'ck_carbon', '#ffffff', W)
            for a_, b_ in zip(hub, hub[1:] + hub[:1]):  # raised edge
                self.tube([(*a_, -0.008), (*b_, -0.008)], 0.0024, 'ck_plastic', '#4a4d52', W, curve=False)
        if kind != 'formula':
            self.disc((0, 0, -0.006), 0.036, 0.014, 'ck_soft', '#4a4d52', W, 32)
            self.ring((0, 0, -0.0215), 0.030, 0.0016, 'z', 'ck_metal', LIGHT, W, 32)
            for k in range(3):  # badge: three rising bars
                self.box((0.006, 0.010 + k * 0.007, 0.002), ((1 - k) * 0.010, -0.007 + k * 0.0035, -0.0235), 'ck_accent', '#ffffff', bevel=0.0006, node=W)
            for k in range(6):
                a_ = math.pi * k / 3 + 0.5
                self.disc((0.044 * math.cos(a_), 0.044 * math.sin(a_), -0.007), 0.0036, 0.003, 'ck_metal', LIGHT, W, 10)
        # seam along the inside of the grips, light row above the hub
        for sg in (1, -1):
            seam = [(x * 0.955, y * 0.985, -0.0150) for x, y, _ in rim if x * sg > 0.045]
            self.stitches(sorted(seam, key=lambda p: p[1]), node=W)
        if kind == 'yoke':
            for k in range(11):
                self.disc(((5 - k) * 0.0135, 0.0535, -0.010), 0.0042, 0.003, 'ck_gloss', '#37d07a' if k < 5 else '#e0a020' if k < 8 else '#d2302a', W, 10)
        # buttons and rotary switches
        if kind == 'formula':
            self.screen((0, 0.012, -0.0245), 0.116, 0.058, 0, W)
            pads = [(0.092, 0.040, '#d2302a'), (0.108, 0.018, '#2f6fd6'), (0.092, -0.004, '#e0a020'), (0.108, -0.024, '#37a34a'), (0.078, -0.036, LIGHT)]
            dials = [(0.032, -0.044, '#e0a020'), (0.0, -0.047, LIGHT), (-0.032, -0.044, '#2f6fd6')]
        else:
            pads = [(0.066, 0.030, '#d2302a'), (0.096, 0.020, '#e8e8e8'), (0.066, 0.002, '#2f6fd6'), (0.096, -0.006, '#e0a020')]
            if kind == 'yoke':
                pads += [(0.040, 0.044, '#37a34a'), (0.108, 0.036, '#d2302a')]
            dials = [(0.040, -0.062, '#e0a020'), (-0.040, -0.062, LIGHT)] if kind != 'round' else [(0.0, -0.085, LIGHT)]
        for x, y, c in pads:
            for s in (1, -1):
                self.disc((s * x, y, -0.010), 0.0094, 0.004, 'ck_metal', '#8f9499', W, 18)
                self.disc((s * x, y, -0.0135), 0.0070, 0.005, 'ck_gloss', c, W, 18)
                self.box((0.011, 0.0022, 0.001), (s * x, y - 0.0125, -0.0165 if kind == 'round' else -0.0085), 'ck_plastic', '#e8e8e8', bevel=0, node=W)
        for x, y, c in dials:
            self.disc((x, y, -0.007), 0.0125, 0.012, 'ck_metal', GREY, W, 18)
            self.box((0.0026, 0.012, 0.002), (x, y + 0.004, -0.0215), 'ck_gloss', c, bevel=0, node=W)
            for k in range(9):
                a_ = math.radians(-30 + k * 30)
                self.box((0.0018, 0.0040, 0.001), (x + 0.0175 * math.cos(a_), y + 0.0175 * math.sin(a_), -0.0085), 'ck_plastic', '#e8e8e8', rot=(0, 0, a_ - math.pi / 2), bevel=0, node=W)
        for s in (1, -1):  # shift paddles
            self.box((0.055, 0.085, 0.004), (s * (gx - 0.045), 0.018, 0.028), 'ck_carbon', '#ffffff', bevel=0.0015, node=W)
        self.add(self.H['tube']('col', [(0, 0, 0.012), (0, 0, 0.22)], 0.030, 'ck_soft', 12), 'ck_soft', DARK, W)
        for s in (1, -1):
            self.hand(s, gx, 0.012 if kind != 'formula' else 0.004)
        self.wrist = Vector((gx + 0.036, -0.052, -0.074))

    def hand(self, s, gx, gy):
        """a gloved hand around the rim at quarter to three"""
        G, W = 'ck_glove', 'wheel'
        def at(x, y, z):
            return (s * (gx + x), gy + y, z)
        # palm behind and outside of the rim, back of the hand, heel
        self.ball(at(0.017, 0.000, -0.021), (0.025, 0.044, 0.018), G, '#44474d', W)
        self.ball(at(0.030, -0.014, -0.034), (0.020, 0.038, 0.024), G, '#44474d', W)
        self.ball(at(0.034, -0.040, -0.054), (0.024, 0.026, 0.028), G, '#44474d', W)
        # fingers curl around the outside to the front of the rim and back in
        for k, (y, l) in enumerate(((0.031, 0.95), (0.011, 1.0), (-0.009, 0.98), (-0.028, 0.88))):
            pts = []
            for i in range(7):
                a = math.radians(-62 + i / 6 * 232 * l)  # 0 = outwards, 90 = front of the rim
                r = 0.0258 + 0.004 * math.sin(i / 6 * math.pi)
                pts.append(at(math.cos(a) * r, y + 0.002 * math.sin(i), math.sin(a) * r))
            self.tube(pts, 0.0094, G, '#44474d', W, samples=12)
            c = pts[2]
            self.ball(c, (0.0112, 0.0102, 0.0112), G, '#5a5e65', W, 10, 6)
        # thumb lies along the rim
        self.tube([at(0.012, -0.004, -0.032), at(-0.008, 0.016, -0.031), at(-0.014, 0.040, -0.024), at(-0.012, 0.056, -0.018)], 0.0105, G, '#44474d', W, samples=12)
        # cuff
        self.tube([at(0.034, -0.046, -0.058), at(0.037, -0.072, -0.088)], 0.030, G, '#54585f', W, curve=False, sides=20)
        self.tube([at(0.0355, -0.058, -0.072), at(0.0365, -0.067, -0.082)], 0.0325, 'ck_accent', '#ffffff', W, curve=False, sides=20)

    def arm(self, node, L, radii):
        rings = []
        for i, r in enumerate(radii):
            t = i / (len(radii) - 1)
            rings.append([(math.cos(a) * r, math.sin(a) * r * 0.94, t * L) for a in (2 * math.pi * k / 12 for k in range(12))])
        o = self.H['loft']('arm', rings, ['ck_soft'], cap=(True, True), levels=1)
        self.add(o, 'ck_suit', '#ffffff', node)
        if node == 'forearm':  # stripes on the sleeve
            for t0, t1 in ((0.60, 0.68), (0.72, 0.75)):
                ra, rb = (self.lerp_r(radii, t) * 1.035 for t in (t0, t1))
                o = self.H['loft']('stripe', [[(math.cos(a) * q, math.sin(a) * q * 0.94, t * L) for a in (2 * math.pi * k / 20 for k in range(20))] for t, q in ((t0, ra), (t1, rb))], ['ck_soft'], cap=(False, False), levels=0)
                self.add(o, 'ck_accent', '#ffffff', node)

    @staticmethod
    def lerp_r(radii, t):
        f = t * (len(radii) - 1)
        i = min(int(f), len(radii) - 2)
        return radii[i] + (radii[i + 1] - radii[i]) * (f - i)

    # ------------------------------------------------------------ closed cars
    def closed(self, C):
        rnd = random.Random(self.spec['id'])
        sx, head, yd, sill = C['x'], C['head'], C['dash'], C['sill']
        ez = head - 0.33
        roof = min(self.top(sx, ez), self.top(sx, head - 0.02))
        self.eye = Vector((sx, 0, ez))
        self.eye.y = max(yd + 0.17, roof - 0.115)
        eye = self.eye
        zd, zb = ez + 0.70, ez - 0.46  # face of the dashboard, back wall
        wheel_c = (sx, yd - 0.128 if C['wheel'] != 'round' else yd - 0.158, ez + 0.47)
        cage = C['cage']
        steps = lambda a, b, n: [a + (b - a) * i / (n - 1) for i in range(n)]

        # dashboard: its top runs forward until it meets the windscreen
        half = self.side(yd + 0.012, zd + 0.02) - 0.02
        rows = []
        for x in steps(-half, half, 29):
            e = abs(x) / half
            hood = 0.074 * math.exp(-((x - sx) / 0.178) ** 6)
            z0 = zd + 0.10
            while z0 < zd + 1.1 and self.top(x, z0 + 0.02) > yd + 0.004:
                z0 += 0.02
            z0 += 0.035
            y = yd - 0.012 * e ** 3
            lip = zd - 0.030 * math.exp(-((x - sx) / 0.18) ** 4) + 0.045 * e ** 4
            low = 0.16
            rows.append([(x, y - 0.030, z0), (x, y - 0.012, z0 - (z0 - lip) * 0.3), (x, y + hood * 0.25, z0 - (z0 - lip) * 0.62), (x, y + hood, lip + 0.05), (x, y + hood, lip + 0.008), (x, y + hood - 0.007, lip),
                         (x, y + hood - 0.018, lip + 0.006), (x, y - 0.055 + hood * 0.2, lip + 0.075), (x, y - 0.095, lip + 0.070), (x, y - 0.115, lip + 0.030), (x, y - 0.20, lip + 0.040), (x, y - 0.25, lip + 0.12), (x, low + 0.16, lip + 0.36), (x, low, lip + 0.40)])
        dash = self.grid(rows, 'ck_soft', '#4b4d52', see=(sx, yd + 0.5, ez))
        on = BVHTree.FromPolygons([v.co.copy() for v in dash.data.vertices], [list(p.vertices) for p in dash.data.polygons])
        # carbon trim along the face, with air vents
        for x0, x1 in ((-half + 0.05, sx - 0.17), (sx + 0.17, half - 0.03)):
            if x1 - x0 > 0.08:
                self.box((x1 - x0, 0.030, 0.012), ((x0 + x1) / 2, yd - 0.106, zd + 0.030), 'ck_carbon', '#ffffff', bevel=0.004)
                self.box((x1 - x0 - 0.01, 0.0032, 0.003), ((x0 + x1) / 2, yd - 0.123, zd + 0.024), 'ck_glow', '#ffffff', bevel=0)
        self.details(C, zd, yd, half, on)
        # instrument display under the hood
        w = 0.232
        self.screen((sx, yd - 0.008, zd - 0.008), w, w / 2.2, 0.14)
        self.centre(C, zd, yd)

        # door cards, sills and floor
        for s in (1, -1):
            rr = []
            for z in steps(zd + 0.34, zb, 14):
                xt = self.side(sill + 0.018, z) - 0.018
                rr.append([(s * xt, sill + 0.016, z), (s * (xt - 0.022), sill + 0.012, z), (s * (xt - 0.040), sill - 0.012, z), (s * (xt - 0.036), sill - 0.070, z), (s * (xt - 0.028), sill - 0.115, z),
                           (s * (xt - 0.062), sill - 0.160, z), (s * (xt - 0.062), sill - 0.190, z), (s * (xt - 0.030), sill - 0.215, z), (s * (xt - 0.040), 0.30, z), (s * (xt - 0.075), 0.17, z)])
            self.grid(rr, 'ck_soft', '#4a4c51', see=(0, 0.5, ez + 0.2))
            # insert, seams, light strip, speaker and switches of the door
            inset = lambda q, d: (q[0] - s * d, q[1], q[2])
            self.grid([[inset(q[3], 0.004), inset(q[4], 0.005)] for q in rr], 'ck_suede', '#7d3b38' if cage else '#8a7f73', see=(0, 0.5, ez + 0.2))
            self.stitches([inset(q[2], 0.0015) for q in rr])
            self.stitches([inset(q[5], 0.0015) for q in rr])
            self.tube([inset(q[4], 0.007) for q in rr], 0.0018, 'ck_glow', '#ffffff', curve=False)
            sp = rr[4]
            self.ball((sp[7][0] - s * 0.012, sill - 0.32, sp[7][2]), (0.010, 0.062, 0.062), 'ck_plastic', '#17181a', segs=24)
            for q_ in (0.064, 0.044, 0.024):
                self.ring((sp[7][0] - s * 0.024, sill - 0.32, sp[7][2]), q_, 0.0018, 'x')
            for k in range(3):
                self.box((0.022, 0.006, 0.026), (rr[6][5][0] + s * 0.016, sill - 0.150, rr[6][5][2] - k * 0.036), 'ck_gloss', '#2a2c30', rot=(0.15, 0, 0), bevel=0.002)
            xt = self.side(sill + 0.018, ez + 0.3) - 0.018
            self.box((0.010, 0.030, 0.55), (s * (xt - 0.036), sill - 0.085, ez + 0.30), 'ck_carbon', '#ffffff', bevel=0.003)
            self.box((0.016, 0.018, 0.13), (s * (xt - 0.058), sill - 0.150, ez + 0.34), 'ck_metal', '#c2342c' if cage else LIGHT, bevel=0.005)
        self.grid([[(-half - 0.1, 0.165, z), (0, 0.165, z), (half + 0.1, 0.165, z)] for z in (zd + 0.45, ez, zb)], 'ck_soft', DARK, see=(0, 1, ez))
        self.grid([[(x, y, zb) for x in (-half - 0.05, 0, half + 0.05)] for y in (0.16, 0.45, sill)], 'ck_soft', DARK, see=(0, 0.6, ez))

        # roof lining, header and side rails
        xr = C['roof']
        self.grid([[(x, self.top(x, z) - 0.020, z) for x in steps(-xr, xr, 15)] for z in steps(head - 0.005, ez - 0.75, 9)], 'ck_suede', '#8b8d92' if not cage else '#a6a9ad', see=(0, 0.6, ez))
        self.tube([(x, self.top(x, head) - 0.018, head) for x in steps(-xr, xr, 11)], 0.013, 'ck_plastic', '#4a4c50', samples=30)
        for s in (1, -1):
            self.tube([(s * xr, self.top(xr, z) - 0.018, z) for z in steps(head + 0.01, ez - 0.75, 7)], 0.017, 'ck_plastic', '#4a4c50', samples=18)
        # windscreen pillars follow the glass from the dashboard to the roof
        base, tip = Vector(C['base']), Vector((xr, self.top(xr, head) - 0.01, head + 0.01))
        for s in (1, -1):
            pts = []
            for t in (0, 0.5, 1):
                q = tip - Vector((0, 0.014, 0)) if t == 1 else Vector(self.fit(base.lerp(tip, t) + Vector((0, 0.05 * math.sin(math.pi * t), 0)), 0.024))
                pts.append((s * q.x, q.y, q.z))
            low = (pts[0][0], pts[0][1] - 0.10, pts[0][2] + 0.10)
            self.tube([low] + pts, 0.019 if not cage else 0.014, 'ck_plastic', '#4a4c50', samples=36)
            self.ball(pts[-1], (0.021, 0.021, 0.021), 'ck_plastic', '#4a4c50')
            if cage:
                self.tube([(q[0] - s * 0.020, q[1] - 0.010, q[2] - 0.012) for q in [low] + pts[:-1]] + [(s * (xr - 0.002), self.top(xr - 0.002, head) - 0.024, head - 0.012)], 0.0135, 'ck_metal', LIGHT, samples=36)
                self.ball((s * (xr - 0.002), self.top(xr - 0.002, head) - 0.024, head - 0.012), (0.0175, 0.0175, 0.0175), 'ck_metal', LIGHT)
        # sun strip at the top of the windscreen
        if cage:
            self.grid([[(x, self.top(x, z) - 0.012, z) for x in steps(-xr + 0.01, xr - 0.01, 13)] for z in steps(head, head + 0.055, 4)], 'ck_soft', DARK, see=(0, 0.6, ez))
        else:
            for s in ((1, -1) if sx else (1,)):  # sun visors, folded up
                y = self.top(0.24, head - 0.07) - 0.029
                self.box((0.25, 0.008, 0.085), (s * 0.24, y, head - 0.075), 'ck_suede', '#606267', rot=(-0.10, 0, 0), bevel=0.0035)
                self.box((0.10, 0.002, 0.045), (s * 0.24, y - 0.0055, head - 0.078), 'ck_plastic', '#2a2c30', rot=(-0.10, 0, 0), bevel=0)
                self.stitches([(s * 0.24 + x, y - 0.0045, head - 0.116) for x in steps(-0.115, 0.115, 5)])
        if cage:
            self.cage(C, zd, yd, half, zb, xr)
            if self.spec['id'] == 'rally':
                self.seat(-sx, 0.0, ez)  # the co-driver's
        else:
            self.seat(-sx, 0.0, ez)
        self.legs(sx, ez, zd)
        # mirror arms outside (the housings belong to the body)
        for a, b in self.stalks:
            self.tube([a, b], 0.014, 'ck_soft', BLACK, curve=False)
        if self.spec['id'] == 'nightfall':  # its mirror housings share a material with the seats
            for s in (1, -1):
                self.ball((s * 1.000, 0.812, 0.722), (0.135, 0.054, 0.055), 'ck_gloss', BLACK)
        self.steering(C['wheel'])
        self.arm('upperarm', ARM_U, [0.046, 0.050, 0.048, 0.044, 0.041])
        self.arm('forearm', ARM_F, [0.041, 0.043, 0.039, 0.033, 0.030])
        tilt = {'round': 0.34, 'square': 0.30, 'yoke': 0.24}[C['wheel']]
        self.points = dict(eye=tuple(eye), shoulder=(sx + 0.185, eye.y - 0.215, ez - 0.03), wheel=wheel_c, tilt=tilt)

    def details(self, C, zd, yd, half, on):
        """everything small on and around the dashboard"""
        sx, cage, head, ez = C['x'], C['cage'], C['head'], self.eye.z
        steps = lambda a, b, n: [a + (b - a) * i / (n - 1) for i in range(n)]

        def lay(x, z, up=0.0015):
            h = on.ray_cast(self.B(x, yd + 0.6, z), Vector((0, 0, -1)))
            return (x, (h[0].z if h[0] else yd) + up, z)
        # seams across the top, a line of defroster slots under the windscreen
        for dz in (0.060, 0.071):
            self.stitches([lay(x, zd + dz + 0.03 * (abs(x) / half) ** 4) for x in steps(-half + 0.03, half - 0.03, 60)], '#c9342c' if cage else '#d9d2c4')
        for x in steps(-half + 0.10, half - 0.10, 26):
            p = lay(x, zd + 0.27)
            self.box((0.017, 0.003, 0.040), p, 'ck_plastic', '#060708', rot=(0.03, 0, 0), bevel=0)
        # air vents
        if sx:
            for x in (sx + 0.215, sx - 0.215, -half + 0.085):
                self.vent(x, yd - 0.062, zd + 0.040, 0.085 if x != -half + 0.085 else 0.10)
            # gauge pod or clock on top of the dashboard
            p = lay(0.0, zd + 0.095, 0.020)
            self.ball(p, (0.036, 0.030, 0.034), 'ck_soft', '#4b4d52', segs=24)
            self.disc((p[0], p[1], p[2] - 0.026), 0.027, 0.006, 'ck_plastic', '#0b0c0e', segs=28)
            self.ring((p[0], p[1], p[2] - 0.0335), 0.0265, 0.0022, n=28)
            for k in range(9):
                a = math.radians(-40 + k * 32.5)
                self.box((0.0018, 0.0058, 0.001), (p[0] + 0.020 * math.cos(a), p[1] + 0.020 * math.sin(a), p[2] - 0.0335), 'ck_plastic', '#f0f0f0', rot=(0, 0, a - math.pi / 2), bevel=0)
            self.box((0.0022, 0.018, 0.001), (p[0] + 0.005, p[1] + 0.006, p[2] - 0.0345), 'ck_accent', '#ffffff', rot=(0, 0, -0.7), bevel=0)
            # panel in front of the passenger: suede with a seam, name plate, drawer
            x0, x1 = -half + 0.05, -0.17
            m, w = (x0 + x1) / 2, x1 - x0
            self.box((w, 0.062, 0.010), (m, yd - 0.158, zd + 0.034), 'ck_suede', '#7d3b38' if cage else '#8a7f73', rot=(0.10, 0, 0), bevel=0.004)
            self.stitches([(x, yd - 0.133, zd + 0.0265) for x in steps(x0 + 0.01, x1 - 0.01, 12)])
            self.stitches([(x, yd - 0.183, zd + 0.031) for x in steps(x0 + 0.01, x1 - 0.01, 12)])
            self.box((0.080, 0.014, 0.003), (m, yd - 0.158, zd + 0.027), 'ck_metal', LIGHT, rot=(0.10, 0, 0), bevel=0.001)
            # rear-view mirror on the header
            y = self.top(0, head) - 0.074
            self.tube([(0, y + 0.055, head + 0.015), (0, y + 0.012, head + 0.022)], 0.006, 'ck_plastic', '#2a2c30', curve=False)
            self.screen((0.0, y, head + 0.012), 0.205, 0.050, -0.06, finish='ck_mirror', crop=(0.34, 1.0))
        # roof console: two lamps, three switches
        y = self.top(0, head - 0.10) - 0.027
        self.box((0.115, 0.014, 0.075), (0, y, head - 0.115), 'ck_plastic', '#3a3c40', bevel=0.005)
        for s in (1, -1):
            self.box((0.030, 0.004, 0.030), (s * 0.036, y - 0.008, head - 0.110), 'ck_gloss', '#f2efe4', bevel=0.002)
        for k in (-1, 0, 1):
            self.box((0.009, 0.006, 0.016), (k * 0.014, y - 0.009, head - 0.120), 'ck_metal', '#c2342c' if k == 0 else LIGHT, bevel=0.0015)
        if cage:
            # what a race car carries: logger with cables, hose to the helmet, pull handles
            bx = -sx if sx else -0.20
            if sx:
                self.box((0.17, 0.075, 0.12), (bx, 0.33, zd + 0.06), 'ck_metal', '#2f6fd6', bevel=0.006)
                self.box((0.11, 0.002, 0.05), (bx, 0.369, zd + 0.05), 'ck_plastic', '#f0f0f0', bevel=0)
                for k, col in enumerate(('#c2342c', '#e0a020', '#17181a', '#37a34a')):
                    x = bx - 0.05 + k * 0.034
                    self.tube([(x, 0.35, zd - 0.002), (x + 0.01, 0.36, zd - 0.06 - k * 0.01), (x + 0.05, 0.45, zd - 0.02), (x + 0.09, yd - 0.24, zd + 0.06)], 0.0055, 'ck_plastic', col, samples=18)
                self.tube([(-0.02, yd - 0.24, zd + 0.02), (-0.05, yd - 0.33, zd - 0.05), (-0.03, 0.46, zd - 0.16), (0.02, 0.43, zd - 0.40)], 0.015, 'ck_plastic', '#2a2c30', samples=24)
            for k, col in enumerate(('#d2302a', '#e8c020')):
                x = (0.150 if sx else 0.245) * (1 if sx else -1) - k * 0.0
                q = (x - (0 if sx else 0), yd - 0.215 - k * 0.045, zd + 0.020)
                self.ring(q, 0.015, 0.0036, 'z', 'ck_gloss', col)
                self.box((0.030, 0.012, 0.004), (q[0], q[1] - 0.024, q[2] + 0.006), 'ck_plastic', col, bevel=0.001)

    def centre(self, C, zd, yd):
        sx, cage = C['x'], C['cage']
        x0 = 0.0 if sx else -0.245
        if cage:
            # switch panel with guarded toggles, breakers and a red master switch
            self.box((0.215 if sx else 0.115, 0.125, 0.014), (x0, yd - 0.165, zd + 0.004), 'ck_carbon', '#ffffff', rot=(0.22, 0, 0), bevel=0.004)
            cols = [-0.078, -0.047, -0.016, 0.016, 0.047, 0.078] if sx else [-0.036, 0.0, 0.036]
            tone = ['#d2302a', '#e0a020', '#2f6fd6', '#37a34a', LIGHT, '#e8e8e8']
            for r in range(3):
                for k, cx in enumerate(cols):
                    y = yd - 0.128 - r * 0.036
                    z = zd - 0.004 - (y - (yd - 0.165)) * -0.22
                    if r == 1:
                        self.disc((x0 + cx, y, z), 0.0075, 0.005, 'ck_metal', GREY, segs=12)
                        self.tube([(x0 + cx, y, z - 0.004), (x0 + cx, y + 0.012, z - 0.022)], 0.0030, 'ck_metal', LIGHT, curve=False)
                    else:
                        self.disc((x0 + cx, y, z), 0.0095, 0.008, 'ck_gloss', tone[(k + r) % len(tone)], segs=14)
        else:
            # touch screen, a row of keys below it
            self.screen((x0, yd - 0.082, zd + 0.004), 0.205, 0.128, 0.20, finish='ck_info')
            for k in range(6):
                self.box((0.027, 0.012, 0.010), (x0 + (k - 2.5) * 0.033, yd - 0.166, zd + 0.030), 'ck_metal', '#c2342c' if k == 0 else '#9da1a6', rot=(0.2, 0, 0), bevel=0.002)
        if sx:
            t = [(0.0, zd + 0.10, 0.46), (0.0, zd - 0.05, 0.44), (0.0, zd - 0.30, 0.40), (0.0, zd - 0.75, 0.38), (0.0, zd - 1.15, 0.40)]
            dy = yd - 0.80
            self.grid([[(-0.115, 0.16, z), (-0.108, y + dy - 0.03, z), (-0.090, y + dy, z), (0, y + dy + 0.004, z), (0.090, y + dy, z), (0.108, y + dy - 0.03, z), (0.115, 0.16, z)] for _, z, y in t], 'ck_soft', '#47494e', see=(0, 1.5, zd - 0.4), levels=1)
            top = lambda z: next((y0 + (y1 - y0) * (z0 - z) / (z0 - z1) for (_, z0, y0), (_, z1, y1) in zip(t, t[1:]) if z1 <= z <= z0), 0.4) + dy
            line = lambda x, up: [(x, top(z) + up, z) for z in (zd + 0.02, zd - 0.05, zd - 0.17, zd - 0.30, zd - 0.45, zd - 0.60)]
            self.grid([[(x, y, z) for x in (-0.060, 0, 0.060)] for _, y, z in line(0, 0.0055)], 'ck_carbon', '#ffffff', see=(0, 1.5, zd - 0.4))
            for q in (1, -1):
                self.stitches(line(q * 0.079, 0.003))
                self.tube(line(q * 0.063, 0.005), 0.0022, 'ck_metal', LIGHT, curve=False)
            z = zd - 0.10
            self.ball((0, top(z) + 0.008, z), (0.019, 0.009, 0.019), 'ck_gloss', '#c2261e', segs=24)  # start button
            self.ring((0, top(z) + 0.008, z), 0.022, 0.0028, 'y')
            for k in range(3):
                for q in (1, -1):
                    z = zd - 0.165 - k * 0.030
                    self.box((0.026, 0.008, 0.019), (q * 0.026, top(z) + 0.009, z), 'ck_metal', '#8f9499', bevel=0.002)
            if self.spec['id'] != 'rally':
                z = zd - 0.31
                self.ball((0, top(z) + 0.006, z), (0.034, 0.016, 0.034), 'ck_soft', '#3a3c40', segs=20)
                self.tube([(0, top(z) + 0.01, z), (0.002, top(z) + 0.075, z - 0.008)], 0.006, 'ck_metal', LIGHT, curve=False)
                self.ball((0.002, top(z) + 0.088, z - 0.009), (0.017, 0.024, 0.017), 'ck_carbon', '#ffffff', segs=20)
        if self.spec['id'] == 'rally':
            # tall sequential lever and hydraulic handbrake beside the wheel
            for x, c, l in ((0.135, '#e8e8e8', 0.30), (0.065, '#d2302a', 0.26)):
                self.tube([(x, 0.60, zd - 0.16), (x + 0.012, 0.60 + l, zd - 0.20)], 0.010, 'ck_metal', LIGHT, curve=False)
                self.ball((x + 0.012, 0.60 + l + 0.010, zd - 0.20), (0.019, 0.026, 0.019), 'ck_gloss', c)

    def cage(self, C, zd, yd, half, zb, xr):
        ez, sill, head, sx = self.eye.z, C['sill'], C['head'], C['x']
        T = lambda *p: self.tube(list(p), 0.0155, 'ck_metal', LIGHT, curve=len(p) > 2, samples=24)
        zh = ez - 0.30
        xo = self.side(sill + 0.03, zh) - 0.055
        for s in (1, -1):
            # main hoop behind the seat, roof rail beside the lining, door bars
            T((s * xo, 0.18, zh), (s * xo, sill, zh), (s * (xr - 0.02), self.top(xr - 0.02, zh) - 0.050, zh), (0, self.top(0, zh) - 0.050, zh))
            if sx and s < 0:  # beside the driver's head it would only block the side window
                T(*[(s * (xr - 0.030), self.top(xr - 0.030, z) - 0.034, z) for z in (head + 0.005, (head + zh) / 2, zh)])
            if not (sx and s > 0) and sx:
                xd = self.side(sill, ez + 0.3) - 0.10
                T((s * xd, 0.26, zd + 0.20), (s * xd, sill - 0.13, zh))
                T((s * xd, sill - 0.10, zd + 0.16), (s * xd, 0.28, zh))
        T(*[(x, self.top(x, head) - 0.024, head - 0.012) for x in (-xr + 0.002, 0, xr - 0.002)])
        if sx:
            T((xr - 0.05, self.top(xr - 0.05, zh) - 0.052, zh), (0, self.top(0, (head + zh) / 2) - 0.050, (head + zh) / 2), (-xr + 0.05, self.top(xr - 0.05, head) - 0.052, head - 0.01))
            # extinguisher on the passenger's floor
            self.tube([(-sx - 0.16, 0.24, zd - 0.08), (-sx + 0.16, 0.24, zd - 0.08)], 0.055, 'ck_gloss', '#b3201a', curve=False)

    def seat(self, x, dz, ez):
        """passenger seat of the road cars"""
        rows = []
        for z, y, w, b in ((0.34, 0.300, 0.20, 0.03), (0.22, 0.315, 0.22, 0.06), (0.0, 0.290, 0.22, 0.07), (-0.12, 0.300, 0.22, 0.07), (-0.19, 0.42, 0.22, 0.09), (-0.25, 0.58, 0.22, 0.10), (-0.29, 0.74, 0.18, 0.05), (-0.31, 0.84, 0.12, 0.02), (-0.32, 0.90, 0.10, 0.01)):
            back = y > 0.4
            rows.append([(x + u * w, y + (0 if back else k * b), ez + 0.02 + z + (k * b if back else 0)) for u, k in ((-1, 0.7), (-0.85, 1), (-0.6, 0.25), (0, 0), (0.6, 0.25), (0.85, 1), (1, 0.7))])
        self.grid(rows, 'ck_soft', '#5b5d62', see=(x, 0.9, ez + 0.6), levels=1)
        for u in (-0.60, 0.60):
            self.stitches([(x + u * w, y + 0.012, ez + 0.022 + z) for z, y, w, b in ((0.30, 0.304, 0.20, 0), (0.22, 0.330, 0.22, 0), (0.0, 0.306, 0.22, 0))])

    def legs(self, sx, ez, zd):
        for s in (1, -1):
            hip, knee, foot = (sx + s * 0.09, 0.36, ez + 0.02), (sx + s * 0.14, 0.44, ez + 0.44), (sx + s * 0.09, 0.24, ez + 0.86)
            self.tube([hip, knee], 0.074, 'ck_suit', '#ffffff', curve=False)
            self.ball(knee, (0.072, 0.072, 0.080), 'ck_suit', '#ffffff')
            self.tube([knee, foot], 0.055, 'ck_suit', '#ffffff', curve=False)

    # ------------------------------------------------------------ single-seater
    def formula(self):
        spec = self.spec
        a = spec['wheelbase'] * (1 - spec['frontWeight'])
        zc0, zc1 = a - 1.12, a - 2.12
        self.eye = Vector((0, 0.815, zc1 + 0.40))
        steps = lambda a, b, n: [a + (b - a) * i / (n - 1) for i in range(n)]
        # inside of the tub, from the padded rim down
        for s in (1, -1):
            self.grid([[(s * x, y + 0.03 * (zc0 - z), z) for x, y in ((0.262, 0.640), (0.238, 0.632), (0.222, 0.600), (0.214, 0.52), (0.180, 0.43), (0.10, 0.375), (0, 0.370))] for z in steps(zc0 + 0.02, zc1, 9)], 'ck_carbon', '#ffffff', see=(0, 0.6, zc1 + 0.4))
        self.grid([[(x, y, zc0 - 0.045 + max(0, y - 0.60) * 1.4) for x in steps(-0.25, 0.25, 7)] for y in (0.640, 0.60, 0.50, 0.36)], 'ck_soft', DARK, see=tuple(self.eye))
        self.legs(0, zc1 + 0.40, 0)
        self.steering('formula')
        self.arm('upperarm', ARM_U, [0.046, 0.052, 0.050, 0.046, 0.043])
        self.arm('forearm', ARM_F, [0.043, 0.046, 0.043, 0.037, 0.034])
        self.points = dict(eye=tuple(self.eye), shoulder=(0.165, 0.585, zc1 + 0.33), wheel=(0, 0.625, zc0 - 0.13), tilt=0.30)

    # ------------------------------------------------------------ finishing
    def shade(self, obj, tree, reach=0.45, rays=36):
        """bakes ambient occlusion into the vertex colours"""
        dirs = []
        for i in range(rays):  # cosine-weighted, evenly spread
            r, t = math.sqrt((i + 0.5) / rays), i * 2.399963
            dirs.append(Vector((r * math.cos(t), r * math.sin(t), math.sqrt(1 - r * r))))
        col = obj.data.color_attributes['Color'].data
        bright = {i for i, m in enumerate(obj.data.materials) if m.name.split('.')[0] in LIT}
        skip = {v for p in obj.data.polygons if p.material_index in bright for v in p.vertices}
        for v in obj.data.vertices:
            if v.index in skip:
                continue
            q = v.normal.to_track_quat('Z', 'Y')
            o, open_ = v.co + v.normal * 0.004, 0.0
            for d in dirs:
                h = tree.ray_cast(o, q @ d, reach)
                open_ += 1 if h[0] is None else (h[3] / reach) ** 1.5
            k = 0.30 + 0.70 * open_ / rays
            c = col[v.index].color
            col[v.index].color = (c[0] * k, c[1] * k, c[2] * k, 1)

    def build(self):
        H, out = self.H, {}
        if self.spec['style'] == 'formula':
            self.formula()
        else:
            self.closed(CARS[self.spec['id']])
        for n, list_ in self.parts.items():
            o = H['join'](list_, n)
            # joining keeps one slot per part: fold them into one per finish
            names = [m.name for m in o.data.materials]
            use = sorted(set(names), key=FINISH.index)
            idx = [use.index(names[p.material_index]) for p in o.data.polygons]
            o.data.materials.clear()
            for m in use:
                o.data.materials.append(H['MATS'][m])
            for p, i in zip(o.data.polygons, idx):
                p.material_index = i
            o.data.color_attributes.active_color = o.data.color_attributes['Color']
            out[n] = o
        P = self.points
        # the cabin is shaded by itself and by the painted body, each moving part by itself
        me = out['cabin'].data
        off = len(me.vertices)
        solid = [f for f, g in zip(self.F, self.glass) if not g]
        self.shade(out['cabin'], BVHTree.FromPolygons([v.co.copy() for v in me.vertices] + [self.B(*p) for p in self.P], [list(p.vertices) for p in me.polygons] + [[i + off for i in f] for f in solid]))
        for n in ('wheel', 'upperarm', 'forearm'):
            me = out[n].data
            self.shade(out[n], BVHTree.FromPolygons([v.co.copy() for v in me.vertices], [list(p.vertices) for p in me.polygons]), 0.12)
        out['wheel'].location = self.B(*P['wheel'])
        out['wheel'].rotation_euler = (P['tilt'], 0, 0)  # the top of the rim leans away from the driver
        for n in ('eye', 'shoulder', 'wrist'):
            e = H['link'](bpy.data.objects.new(n, None))
            e.location = self.B(*(self.wrist if n == 'wrist' else P[n]))
            if n == 'wrist':
                e.parent = out['wheel']
            out[n] = e
        return out


def shell_of(H, objects, keep=None):
    """body panels as (points, faces, is_glass) in game space"""
    P, F, G = [], [], []
    for o in objects:
        b = len(P)
        for v in o.data.vertices:
            w = o.matrix_world @ v.co
            P.append(Vector((w.x, w.z, -w.y)))
        for q in o.data.polygons:
            m = o.data.materials[q.material_index].name.split('.')[0] if o.data.materials else ''
            if keep and m not in keep:
                continue
            F.append([b + i for i in q.vertices])
            G.append(m in ('glass', 'M_Glass'))
    return P, F, G
