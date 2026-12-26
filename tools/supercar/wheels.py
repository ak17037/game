# Wheels, tyres and brakes. A wheel is modelled at the origin, axle along x and
# outer face towards +x; the game spins it about x and mirrors it for the right side.
from common import *
from details import solid_loft, lathe, box, quads

RIM = 0.268


def tyre(width):
    """tread with four real grooves, rounded shoulders, sidewall and bead"""
    w = width / 2
    tread = []
    grooves = [(-0.62, 0.075), (-0.22, 0.085), (0.22, 0.085), (0.62, 0.075)]
    crown = lambda u: R - 0.0045 * abs(u) ** 3
    for c, g in grooves:
        a, b = c - g / 2, c + g / 2
        tread += [(crown(a), a), (crown(a) - 0.0065, a + 0.012), (crown(b) - 0.0065, b - 0.012), (crown(b), b)]
    prof = [(crown(-0.90), -0.90)] + tread + [(crown(0.90), 0.90)]
    prof = [(r, u * w) for r, u in prof]
    # shoulder -> sidewall -> rim protector -> bead (outer side); mirrored inside
    side = [(R - 0.0095, 0.965 * w), (R - 0.022, 1.000 * w), (R - 0.042, 1.016 * w), (R - 0.060, 1.004 * w), (RIM + 0.0085, 0.985 * w), (RIM + 0.005, 0.965 * w), (RIM - 0.004, 0.930 * w)]
    prof = [(r, -x) for r, x in reversed(side)] + prof + side
    segs = 72
    n = len(prof)
    # texture: u runs twice round the tyre, v across the section by arc length
    d = [0]
    for i in range(1, n):
        d.append(d[-1] + math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]))
    vs, uv, fs, fuv = [], [], [], []
    for k in range(segs):
        a = 2 * math.pi * k / segs
        vs += [(x, r * math.cos(a), r * math.sin(a)) for r, x in prof]
    # the map is laid out as inner sidewall 0-0.25, tread 0.25-0.75, outer sidewall 0.75-1
    s0, s1 = len(side) - 1, n - len(side)

    def v_of(i):
        if i <= s0:
            return 0.25 * d[i] / d[s0]
        if i >= s1:
            return 0.75 + 0.25 * (d[i] - d[s1]) / (d[-1] - d[s1])
        return 0.25 + 0.5 * (d[i] - d[s0]) / (d[s1] - d[s0])
    for k in range(segs):
        for i in range(n - 1):
            a, b = k * n + i, ((k + 1) % segs) * n + i
            fs.append([a, a + 1, b + 1, b])
            u0, u1 = 2 * k / segs, 2 * (k + 1) / segs
            fuv += [(u0, v_of(i)), (u0, v_of(i + 1)), (u1, v_of(i + 1)), (u1, v_of(i))]
    o = new_mesh('Tyre', vs, fs, ['M_TyreRubber'])
    layer = o.data.uv_layers.new(name='UVMap')
    layer.data.foreach_set('uv', [c for p in fuv for c in p])
    if sum(p.normal.dot(Vector((0, p.center.y, p.center.z))) for p in o.data.polygons) < 0:
        o.data.flip_normals()
    return smooth_angle(o, 0.75)


def rim(width):
    """forged ten-blade wheel: five pairs that fork from the hub to the barrel"""
    w = width / 2 - 0.004
    parts = []
    # barrel with outer lip, drop centre and inner lip
    prof = [(RIM - 0.006, w - 0.001), (RIM + 0.002, w - 0.0005), (RIM + 0.004, w - 0.005), (RIM + 0.001, w - 0.012), (RIM - 0.012, w - 0.022), (RIM - 0.030, w * 0.35), (RIM - 0.030, -w * 0.4),
            (RIM - 0.012, -w + 0.02), (RIM + 0.003, -w + 0.004), (RIM - 0.004, -w), (RIM - 0.020, -w + 0.02), (RIM - 0.037, -w * 0.4), (RIM - 0.037, w * 0.35), (RIM - 0.020, w - 0.030), (RIM - 0.011, w - 0.010)]
    parts.append(lathe('barrel', prof, 'M_Alloy', axis='x', segs=80, closed=True, angle=0.55))
    # blades: x of the face, half width and depth along the radius (concave dish)
    face = lambda t: w - 0.055 + 0.043 * t ** 1.7 if width < 0.3 else w - 0.092 + 0.080 * t ** 1.7
    for p in range(5):
        for s in (1, -1):
            a0 = 2 * math.pi * p / 5
            rings = []
            for t in np.linspace(0, 1, 9):
                r = 0.050 + (RIM - 0.020 - 0.050) * t
                ang = a0 + s * (math.radians(9.5) + math.radians(9.0) * t ** 1.15)
                hw = 0.0125 - 0.0040 * math.sin(math.pi * min(1, t * 1.05)) + 0.004 * max(0, t - 0.85) / 0.15
                dep = 0.034 - 0.013 * t
                x = face(t)
                rad = Vector((0, math.cos(ang), math.sin(ang)))
                tan = Vector((0, -math.sin(ang), math.cos(ang)))
                c = rad * r
                ring = []
                for dx, dw in ((0.0, -0.45), (0.0, 0.45), (-0.0035, 0.88), (-0.009, 1.0), (-dep, 0.72), (-dep, -0.72), (-0.009, -1.0), (-0.0035, -0.88)):
                    q = c + tan * (hw * dw)
                    ring.append((x + dx, q.y, q.z))
                rings.append(ring)
            b = solid_loft('blade', rings, 'M_Alloy', 0.5)
            # diamond-cut face
            b.data.materials.append(mat('M_AlloyCut'))
            for f in b.data.polygons:
                if len(f.vertices) == 4 and {v % 8 for v in f.vertices} == {0, 1}:
                    f.material_index = 1
            parts.append(b)
        # small bridge between the two blades of a pair, where they leave the hub
        a0 = 2 * math.pi * p / 5
        rr = []
        for t in np.linspace(-1, 1, 5):
            ang = a0 + t * math.radians(11)
            ring = []
            for r, dx in ((0.050, -0.004), (0.094, -0.006), (0.098, -0.014), (0.094, -0.030), (0.050, -0.032)):
                x = face((r - 0.05) / (RIM - 0.07)) + dx
                ring.append((x, r * math.cos(ang), r * math.sin(ang)))
            rr.append(ring)
        parts.append(solid_loft('web', rr, 'M_Alloy', 0.6))
    # hub face, lug nuts, centre cap
    x0 = face(0)
    parts.append(lathe('hubface', [(0.0005, x0 - 0.002), (0.054, x0 - 0.002), (0.060, x0 - 0.008), (0.062, x0 - 0.034), (0.0005, x0 - 0.034)], 'M_Alloy', axis='x', segs=40, angle=0.5))
    r_ = join(parts, 'Rim')
    hub = [lathe('cap', [(0.0005, x0 + 0.012), (0.018, x0 + 0.0115), (0.0225, x0 + 0.008), (0.024, x0 - 0.002)], 'M_GlossBlack', axis='x', segs=28), lathe('capring', [(0.0225, x0 + 0.0085), (0.0255, x0 + 0.007), (0.027, x0 - 0.002)], 'M_Chrome', axis='x', segs=28)]
    for k in range(5):
        a = 2 * math.pi * (k + 0.5) / 5
        cy, cz = 0.0405 * math.cos(a), 0.0405 * math.sin(a)
        hub.append(lathe('nut', [(0.0005, x0 + 0.010), (0.0065, x0 + 0.010), (0.0085, x0 + 0.0075), (0.0085, x0 - 0.003)], 'M_Chrome', axis='x', at=(0, cy, cz), segs=6, angle=0.3))
    # tyre valve
    hub.append(lathe('valve', [(0.0005, w - 0.004), (0.003, w - 0.005), (0.0035, w - 0.026)], 'M_GlossBlack', axis='x', at=(0, (RIM - 0.026) * math.cos(0.63), (RIM - 0.026) * math.sin(0.63)), segs=8))
    return r_, join(hub, 'Hub')


def disc(rad, x):
    """vented, drilled carbon-ceramic disc on an alloy bell"""
    prof = [(0.108, x + 0.017), (rad - 0.002, x + 0.017), (rad, x + 0.015), (rad, x + 0.0065), (rad - 0.012, x + 0.006), (rad - 0.012, x - 0.006), (rad, x - 0.0065), (rad, x - 0.015), (rad - 0.002, x - 0.017), (0.108, x - 0.017), (0.108, x + 0.017)]
    d = lathe('BrakeDisc', prof, 'M_BrakeDisc', axis='x', segs=56, angle=0.5)
    uv = d.data.uv_layers.new(name='UVMap')
    for l in d.data.loops:
        v = d.data.vertices[l.vertex_index].co
        uv.data[l.index].uv = (0.5 + v.y / (2 * rad), 0.5 + v.z / (2 * rad))
    bell = lathe('bell', [(0.045, x + 0.034), (0.092, x + 0.034), (0.098, x + 0.028), (0.100, x + 0.012), (0.112, x + 0.010), (0.112, x + 0.0172), (0.108, x + 0.0172)], 'M_Alloy', axis='x', segs=40, angle=0.5)
    parts = [d, bell]
    for k in range(10):
        a = 2 * math.pi * k / 10
        parts.append(lathe('bolt', [(0.0005, x + 0.0205), (0.0045, x + 0.0205), (0.0055, x + 0.016)], 'M_Chrome', axis='x', at=(0, 0.106 * math.cos(a), 0.106 * math.sin(a)), segs=6, angle=0.3))
    return join(parts, 'BrakeDisc')


def caliper(rad, x, angle, span=0.92):
    """monobloc caliper wrapped round the disc; angle: where it sits (0 = up, + = forward)"""
    rings = []
    N = 11
    for i in range(N):
        t = i / (N - 1)
        a = angle + (t - 0.5) * span
        e = 1 - 0.32 * abs(2 * t - 1) ** 6
        ro, ri = rad + 0.028 * e, rad - 0.066 * e - 0.004
        xo, xi = x + 0.047 * e, x - 0.047 * e
        prof = [(ro, x + 0.020), (ro - 0.006, xo - 0.008), (ro - 0.018, xo), (ri + 0.012, xo), (ri, xo - 0.010), (ri + 0.002, x + 0.020), (rad + 0.007, x + 0.020), (rad + 0.007, x - 0.020), (ri + 0.002, x - 0.020), (ri, xi + 0.010), (ri + 0.012, xi), (ro - 0.018, xi), (ro - 0.006, xi + 0.008), (ro, x - 0.020)]
        rings.append([(px, r * math.cos(a), r * math.sin(a)) for r, px in prof])
    c = solid_loft('Caliper', rings, 'M_BrakeCaliper', 0.55)
    parts = [c]
    for k in (-1, 0, 1):  # piston bosses
        a = angle + k * span * 0.27
        parts.append(lathe('piston', [(0.0005, x + 0.0505), (0.0125, x + 0.0505), (0.0155, x + 0.047)], 'M_BrakeCaliper', axis='x', at=(0, (rad - 0.024) * math.cos(a), (rad - 0.024) * math.sin(a)), segs=18, angle=0.5))
    for k in (-1, 1):
        a = angle + k * span * 0.42
        parts.append(lathe('bolt', [(0.0005, x + 0.0510), (0.0055, x + 0.0510), (0.0065, x + 0.044)], 'M_Chrome', axis='x', at=(0, (rad - 0.018) * math.cos(a), (rad - 0.018) * math.sin(a)), segs=6, angle=0.3))
    a = angle
    cu = bpy.data.curves.new('logo', 'FONT')
    cu.body, cu.size, cu.extrude, cu.align_x, cu.align_y = 'HORIZON', 0.0135, 0.0006, 'CENTER', 'CENTER'
    cu.resolution_u = 2
    t = link(bpy.data.objects.new('logo', cu))
    me = bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(t, do_unlink=True)
    lo = link(bpy.data.objects.new('logo', me))
    r0 = rad + 0.008
    for v in me.vertices:  # text plane -> outer face of the caliper, reading along the arc
        th = angle - v.co.x / r0
        rr = r0 + v.co.y
        v.co = B(x + 0.0472 + v.co.z, rr * math.cos(th), rr * math.sin(th))
    me.materials.clear()
    me.materials.append(mat('M_Chrome'))
    fix_normals(lo)
    parts.append(lo)
    return join(parts, 'Caliper')


def build():
    out = {}
    for key, width, drad, dx, ang in (('F', 0.265, 0.200, -0.006, -math.pi / 2 - 0.18), ('R', 0.335, 0.192, -0.004, math.pi / 2 + 0.18)):
        r_, hub = rim(width)
        out[key] = {'Tyre': tyre(width), 'Rim': r_, 'Hub': hub, 'BrakeDisc': disc(drad, dx + (0.012 if key == 'F' else 0.0)), 'Caliper': caliper(drad, dx + (0.012 if key == 'F' else 0.0), ang)}
        for part, o in out[key].items():
            o.name = o.data.name = f'{part}_{key}'
    return out


def place(wheels, coll=None):
    """wheels on the car: one empty per corner at the true rotation centre"""
    nodes = {}
    for name, x, z, key in (('FrontLeftWheel', TRACK_F / 2, ZF, 'F'), ('FrontRightWheel', -TRACK_F / 2, ZF, 'F'), ('RearLeftWheel', TRACK_R / 2, ZR, 'R'), ('RearRightWheel', -TRACK_R / 2, ZR, 'R')):
        hub = link(bpy.data.objects.new(name, None), coll)
        hub.location = B(x, R, z)
        if x < 0:
            hub.scale = (-1, 1, 1)
        spin = link(bpy.data.objects.new(name.replace('Wheel', 'Spin'), None), coll)
        spin.parent = hub
        for part, o in wheels[key].items():
            c = bpy.data.objects.new(f'{part}_{name[0]}{"L" if "Left" in name else "R"}{key}', o.data)
            link(c, coll)
            c.parent = hub if part == 'Caliper' else spin
        nodes[name] = hub
    for key in wheels:
        for o in wheels[key].values():
            bpy.data.objects.remove(o, do_unlink=True)
    return nodes
