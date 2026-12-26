# Cabin: dashboard, displays, steering wheel, seats, console, doors, pedals and
# belts, plus a helmeted driver as a separate object the game can show or hide.
from common import *
from panels import catmull, rounded, tube, belt_line
from details import quads, solid_loft, lathe, box, both, cast

DRIVER_X = 0.36
WHEEL_C = Vector((DRIVER_X, 0.735, 0.300))
WHEEL_TILT = math.radians(22)


def soft(name, rows, matname, levels=2, closed=False, thick=0.0):
    """subdivided cushion-like surface"""
    o = quads(name, rows, matname, closed=closed)
    if thick:
        m = o.modifiers.new('t', 'SOLIDIFY')
        m.thickness, m.offset = thick, 0
        apply_mods(o)
    subsurf(o, levels)
    return fix_normals(o)


def up_facing(o, d):
    if sum(G(p.normal).dot(Vector(d)) * p.area for p in o.data.polygons) < 0:
        o.data.flip_normals()
    return o


def dashboard(BS, CS):
    out = {}
    # main moulding, lofted across the car; the cowl drops towards the doors
    xs = np.linspace(-0.70, 0.70, 17)
    # the cowl reaches under the seal all round, so nothing below shows through the glass
    belt = [p for p in belt_line(BS, CS) if p[2] > 0.3]
    bx, by, bz = ([p[i] for p in belt] for i in range(3))
    rows = []
    for x in xs:
        e = abs(x) / 0.70
        hood = 0.035 * math.exp(-((x - DRIVER_X) / 0.17) ** 4)
        front = 1.13 - 0.36 * e ** 2.2
        ytop = 0.755 - 0.045 * e ** 2
        zl = 0.500 - 0.030 * math.exp(-((x - DRIVER_X) / 0.20) ** 4) + 0.05 * e ** 3
        z0 = max(front + 0.06, float(np.interp(abs(x), bx, bz)) + 0.015)
        rows.append([(x, float(np.interp(abs(x), bx, by)) - 0.030, z0), (x, ytop - 0.022, front), (x, ytop + 0.004, front - 0.16), (x, ytop + 0.018 + hood * 0.5, zl + 0.16), (x, ytop + 0.018 + hood, zl + 0.035), (x, ytop + 0.006 + hood, zl),
                     (x, ytop - 0.022 + hood * 0.8, zl + 0.012), (x, ytop - 0.050, zl + 0.055), (x, ytop - 0.120, zl + 0.050), (x, ytop - 0.165, zl + 0.030), (x, ytop - 0.215, zl + 0.085), (x, 0.40, zl + 0.22)])
    d = soft('Dash', rows, 'M_InteriorLeather', 2)
    up_facing(d, (0, 1, -0.6))
    parts = [d]
    # carbon trim spear with air vents
    for x0, x1 in ((-0.62, -0.20), (0.56, 0.665)):
        rr = [[(x, 0.665, 0.520), (x, 0.652, 0.512), (x, 0.634, 0.514), (x, 0.630, 0.540), (x, 0.665, 0.545)] for x in np.linspace(x0, x1, 6)]
        parts.append(solid_loft('spear', rr, 'M_CarbonFiber', 0.6))
    for x in (-0.60, -0.135, 0.135, 0.615):
        v = lathe('vent', [(0.030, 0.03), (0.036, 0.0), (0.033, -0.006), (0.028, -0.002), (0.027, 0.02)], 'M_Alloy', at=(x, 0.690, 0.505), segs=24)
        c = lathe('ventcore', [(0.027, 0.012), (0.010, 0.004), (0.0005, 0.002)], 'M_InteriorPlastic', at=(x, 0.690, 0.505), segs=16)
        parts += [v, c, box('bar', (0.052, 0.003, 0.004), (x, 0.690, 0.505), 'M_InteriorPlastic', 0)]
    out['Dashboard'] = join(parts, 'Dashboard')
    # instrument cluster: a curved display on a slim bezel, and the centre screen
    w, h = 0.255, 0.088
    c = Vector((DRIVER_X, 0.812, 0.462))
    tilt = math.radians(14)

    def panel(name, c, w, h, matname, tilt, bow=0.0, yaw=0.0, uvname=True, grow=0.0, back=0.0):
        n = 9
        vs, uv = [], []
        for v in (0, 1):
            for i in range(n):
                u = i / (n - 1)
                p = Vector((-(u - 0.5) * (w + grow), (v - 0.5) * (h + grow), -bow * (1 - (2 * u - 1) ** 2) * -1 + back))
                p = Matrix.Rotation(yaw, 3, 'Y') @ (Matrix.Rotation(tilt, 3, 'X') @ p)
                vs.append(tuple(c + p))
                uv.append((u, v))
        fs = [[i, i + 1, n + i + 1, n + i] for i in range(n - 1)]
        o = new_mesh(name, vs, fs, [matname])
        up_facing(o, (0, 0, -1))
        l = o.data.uv_layers.new(name='UVMap')
        for lp in o.data.loops:
            l.data[lp.index].uv = uv[lp.vertex_index]
        return o
    # facing the driver (towards -z): u runs from the driver's left (+x) to the right
    cl = [panel('cluster', c, w, h, 'M_Display', tilt, 0.012)]
    bz = panel('bezel', c, w, h, 'M_GlossBlack', tilt, 0.012, grow=0.016, back=0.003)
    bz.modifiers.new('t', 'SOLIDIFY').thickness = 0.012
    bz.modifiers['t'].offset = -1
    stalk = box('stalk', (0.09, 0.045, 0.05), (DRIVER_X, 0.775, 0.492), 'M_InteriorPlastic', 0.008)
    out['InstrumentCluster'] = join([apply_mods(bz), stalk] + cl, 'InstrumentCluster')
    c2 = Vector((0.0, 0.625, 0.440))
    s2 = panel('screen', c2, 0.150, 0.180, 'M_Infotainment', math.radians(24), 0.0)
    b2 = panel('sbezel', c2, 0.150, 0.180, 'M_GlossBlack', math.radians(24), 0.0, grow=0.012, back=0.002)
    b2.modifiers.new('t', 'SOLIDIFY').thickness = 0.012
    b2.modifiers['t'].offset = -1
    out['CentreScreen'] = join([apply_mods(b2), s2, box('smount', (0.10, 0.10, 0.06), (0, 0.62, 0.520), 'M_InteriorPlastic', 0.01)], 'CentreScreen')
    return out


def steering_wheel():
    """squared-off racing wheel; built around the origin in the plane of the rim"""
    parts = []
    rx, ry = 0.158, 0.132
    pts = []
    for k in range(56):
        a = 2 * math.pi * k / 56
        e = 0.72
        pts.append((math.copysign(abs(math.cos(a)) ** e, math.cos(a)) * rx, math.copysign(abs(math.sin(a)) ** e, math.sin(a)) * ry * (1.0 if math.sin(a) < 0 else 0.94), 0))
    P = [Vector(p) for p in pts]
    vs, fs, fm = [], [], []
    for i, p in enumerate(P):
        t = (P[(i + 1) % 56] - P[i - 1]).normalized()
        s = t.cross(Vector((0, 0, 1)))
        grip = abs(p.x) > 0.085
        r1, r2 = (0.0155, 0.0185) if grip else (0.0125, 0.0145)
        for k in range(12):
            b = 2 * math.pi * k / 12
            vs.append(tuple(p + s * math.cos(b) * r1 + Vector((0, 0, 1)) * math.sin(b) * r2))
    for i in range(56):
        for k in range(12):
            fs.append([i * 12 + k, i * 12 + (k + 1) % 12, ((i + 1) % 56) * 12 + (k + 1) % 12, ((i + 1) % 56) * 12 + k])
            fm.append(1 if 11 <= i <= 16 else 0)
    parts.append(fix_normals(new_mesh('wrim', vs, fs, ['M_InteriorLeather', 'M_CarPaint'], fm)))
    # hub plate with spokes
    hub = rounded([(-0.135, 0.030), (-0.060, 0.058), (0.060, 0.058), (0.135, 0.030), (0.135, -0.022), (0.070, -0.040), (0.050, -0.105), (-0.050, -0.105), (-0.070, -0.040), (-0.135, -0.022)], 0.02, 4)
    n = len(hub)
    pl = fix_normals(new_mesh('plate', [(x, y, 0.004) for x, y in hub] + [(x, y, -0.010) for x, y in hub], [list(range(n)), list(range(n, 2 * n))[::-1]] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)], ['M_CarbonFiber'], smooth=False))
    parts.append(smooth_angle(bevel(pl, 0.003, 2, 0.6), 0.6))
    parts.append(lathe('boss', [(0.044, 0.05), (0.040, -0.012), (0.032, -0.020), (0.0005, -0.021)], 'M_InteriorPlastic', at=(0, 0.0, 0), segs=28))
    parts.append(lathe('emblem', [(0.017, -0.019), (0.0165, -0.0235), (0.0005, -0.0240)], 'M_Chrome', at=(0, 0.0, 0), segs=20))
    # buttons, rotary switches, shift paddles
    for x, y, m in ((0.075, 0.032, 'M_BrakeCaliper'), (0.103, 0.022, 'M_Alloy'), (0.092, -0.008, 'M_InteriorPlastic'), (-0.075, 0.032, 'M_Indicator'), (-0.103, 0.022, 'M_Alloy'), (-0.092, -0.008, 'M_InteriorPlastic')):
        parts.append(lathe('btn', [(0.0085, -0.008), (0.0082, -0.0155), (0.0005, -0.0165)], m, at=(x, y, 0), segs=14))
    for x in (-0.030, 0.030):
        parts.append(lathe('rot', [(0.0125, -0.008), (0.0115, -0.024), (0.0005, -0.025)], 'M_Alloy', at=(x, -0.078, 0), segs=16))
        parts.append(box('mark', (0.002, 0.010, 0.002), (x, -0.072, -0.0255), 'M_Headlight', 0))
    for s in (1, -1):
        parts.append(box('paddle', (0.050, 0.095, 0.004), (s * 0.105, 0.020, 0.030), 'M_CarbonFiber', 0.0015, Matrix.Rotation(0.18 * s, 3, 'Z')))
    w = join(parts, 'SteeringWheel')
    col = lathe('Column', [(0.034, 0.05), (0.038, 0.10), (0.045, 0.24)], 'M_InteriorPlastic', at=(0, 0, 0), segs=20)
    return w, col


def seat(x):
    """one-piece carbon shell with leather pads"""
    path = [(0.215, 0.285, 0.225, 0.020), (0.13, 0.290, 0.245, 0.055), (0.0, 0.268, 0.250, 0.085), (-0.14, 0.255, 0.245, 0.085), (-0.245, 0.285, 0.232, 0.070), (-0.315, 0.390, 0.225, 0.085), (-0.365, 0.520, 0.232, 0.105),
            (-0.408, 0.650, 0.240, 0.090), (-0.440, 0.760, 0.215, 0.040), (-0.455, 0.830, 0.140, 0.022), (-0.462, 0.890, 0.128, 0.030), (-0.468, 0.950, 0.120, 0.020), (-0.480, 0.985, 0.095, 0.0)]
    us = (-1.0, -0.93, -0.72, -0.50, 0.0, 0.50, 0.72, 0.93, 1.0)
    bol = (0.80, 1.0, 0.42, 0.0, -0.05, 0.0, 0.42, 1.0, 0.80)
    P = [Vector((0, y, z)) for z, y, *_ in path]
    rows = []
    for i, (z, y, w, b) in enumerate(path):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
        n = Vector((0, -t.z, t.y))  # towards the occupant
        if n.y < 0 and i < 4:
            n = -n
        if i >= 4 and n.z < 0:
            n = -n
        rows.append([tuple(P[i] + Vector((x + u * w, 0, 0)) + n * (b * k)) for u, k in zip(us, bol)])
    pad = quads('pad', rows, 'M_InteriorLeather')
    pad.data.materials.append(mat('M_Alcantara'))
    for p in pad.data.polygons:
        p.material_index = 1 if p.index % 8 in (3, 4) else 0
    up_facing(pad, (0, 0.6, 1))
    subsurf(pad, 2)
    shell = [[tuple(Vector(q) - (Vector(rows[i][4]) - Vector(rows[i][4])) + Vector((0, 0, 0))) for q in r] for i, r in enumerate(rows)]
    sh = quads('shell', shell, 'M_CarbonFiber')
    up_facing(sh, (0, -0.6, -1))
    m = sh.modifiers.new('t', 'SOLIDIFY')
    m.thickness, m.offset = 0.022, 1
    apply_mods(sh)
    subsurf(sh, 2)
    parts = [pad, sh]
    for s in (1, -1):  # harness slots
        parts.append(box('slot', (0.050, 0.026, 0.012), (x + s * 0.085, 0.742, -0.424), 'M_BrakeCaliper', 0.005, Matrix.Rotation(0.32, 3, 'X')))
        parts.append(box('rail', (0.030, 0.10, 0.42), (x + s * 0.17, 0.185, -0.04), 'M_Alloy', 0.006))
    return parts


def belts(x):
    """four-point harness lying over the pads"""
    out = []

    def strap(pts, w):
        rows = []
        P = [Vector(p) for p in catmull(pts, 6)]
        for i, p in enumerate(P):
            t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
            s = t.cross(Vector((0, 0.5, 1)).normalized()).normalized() * w / 2
            rows.append([tuple(p - s), tuple(p + s)])
        o = quads('strap', rows, 'M_Belt')
        m = o.modifiers.new('t', 'SOLIDIFY')
        m.thickness, m.offset = 0.003, 0
        return smooth_angle(fix_normals(apply_mods(o)), 0.8)
    for s in (1, -1):
        out.append(strap([(x + s * 0.080, 0.745, -0.412), (x + s * 0.078, 0.62, -0.372), (x + s * 0.066, 0.46, -0.312), (x + s * 0.030, 0.335, -0.225)], 0.046))
        out.append(strap([(x + s * 0.215, 0.330, -0.18), (x + s * 0.13, 0.318, -0.195), (x + s * 0.03, 0.325, -0.215)], 0.044))
        out.append(box('adj', (0.052, 0.018, 0.008), (x + s * 0.073, 0.545, -0.336), 'M_Alloy', 0.002, Matrix.Rotation(0.4, 3, 'X')))
    out.append(lathe('buckle', [(0.030, 0.0), (0.030, 0.012), (0.022, 0.018), (0.0005, 0.018)], 'M_Alloy', axis='y', at=(x, 0.322, -0.215), segs=20))
    return out


def console():
    parts = []
    # tunnel
    rows = []
    for z, y, w in ((0.62, 0.52, 0.105), (0.46, 0.515, 0.105), (0.30, 0.47, 0.098), (0.10, 0.425, 0.092), (-0.12, 0.410, 0.092), (-0.34, 0.420, 0.096), (-0.52, 0.440, 0.10)):
        rows.append([(-w - 0.012, 0.13, z), (-w - 0.006, y - 0.06, z), (-w, y - 0.012, z), (-w * 0.82, y, z), (0, y + 0.002, z), (w * 0.82, y, z), (w, y - 0.012, z), (w + 0.006, y - 0.06, z), (w + 0.012, 0.13, z)])
    o = soft('tunnel', rows, 'M_InteriorLeather', 2)
    up_facing(o, (0, 1, 0))
    parts.append(o)
    rr = [[(-0.062, y + 0.004, z), (0.062, y + 0.004, z), (0.066, y - 0.006, z), (-0.066, y - 0.006, z)] for z, y in ((0.40, 0.503), (0.30, 0.472), (0.18, 0.445), (0.05, 0.422), (-0.10, 0.412), (-0.14, 0.412))]
    parts.append(solid_loft('plate', rr, 'M_CarbonFiber', 0.6))
    for k in range(4):  # switch bank
        for s in (1, -1):
            z = 0.355 - k * 0.043
            y = 0.4905 - k * 0.0105
            parts.append(box('sw', (0.026, 0.014, 0.026), (s * 0.028, y + 0.006, z), 'M_BrakeCaliper' if (k, s) == (0, 1) else 'M_Alloy', 0.003, Matrix.Rotation(0.27, 3, 'X')))
    parts.append(lathe('start', [(0.024, 0.0), (0.024, 0.010), (0.019, 0.013), (0.018, 0.009), (0.0005, 0.011)], 'M_BrakeCaliper', axis='y', at=(0, 0.446, 0.150), segs=24))
    tun = join(parts, 'CentreConsole')
    g = [lathe('gboot', [(0.034, 0.0), (0.030, 0.010), (0.016, 0.028), (0.010, 0.040)], 'M_InteriorLeather', axis='y', at=(0, 0.418, 0.035), segs=20),
         lathe('gstick', [(0.0065, 0.03), (0.0055, 0.095)], 'M_Alloy', axis='y', at=(0, 0.418, 0.035), segs=12),
         lathe('gknob', [(0.0055, 0.090), (0.0165, 0.098), (0.021, 0.114), (0.0185, 0.132), (0.010, 0.140), (0.0005, 0.141)], 'M_CarbonFiber', axis='y', at=(0, 0.418, 0.035), segs=22)]
    return {'CentreConsole': tun, 'GearSelector': join(g, 'GearSelector')}


def doors(BS):
    """door cards follow the inside of the door skin"""
    parts = []
    rows = []
    for z in np.linspace(0.80, -0.36, 9):
        f = max(0.0, (z - 0.45) / 0.35)
        xo = 0.722 - 0.03 * f ** 2
        rows.append([(xo + 0.005, 0.715, z), (xo - 0.005, 0.690, z), (xo - 0.030, 0.640, z), (xo - 0.012, 0.560, z), (xo - 0.010, 0.500, z), (xo - 0.070 * (1 - f), 0.470, z), (xo - 0.072 * (1 - f), 0.440, z), (xo - 0.025, 0.400, z), (xo - 0.020, 0.250, z), (xo - 0.045, 0.160, z)])
    card = soft('card', rows, 'M_InteriorLeather', 2)
    up_facing(card, (-1, 0, 0))
    parts.append(card)
    rr = [[(0.722 - 0.012, y, z), (0.722 - 0.020, y - 0.012, z), (0.722 - 0.016, y - 0.052, z), (0.722 + 0.004, y - 0.055, z), (0.722 + 0.004, y, z)] for z, y in ((0.42, 0.602), (0.20, 0.608), (0.0, 0.612), (-0.24, 0.616))]
    parts.append(solid_loft('trim', rr, 'M_CarbonFiber', 0.6))
    parts.append(lathe('speaker', [(0.066, 0.006), (0.070, 0.0), (0.066, -0.006), (0.055, -0.002), (0.0005, 0.004)], 'M_Alloy', axis='x', at=(0.694, 0.300, 0.40), segs=32))
    pull = [[(0.655 + 0.002, y, z), (0.655 - 0.006, y, z), (0.655 - 0.006, y - 0.028, z), (0.655 + 0.002, y - 0.028, z)] for z, y in ((0.16, 0.560), (0.08, 0.545), (0.0, 0.542), (-0.08, 0.558))]
    parts.append(solid_loft('pull', pull, 'M_Belt', 0.6))
    return both(parts, 'DoorPanels')


def tub(CS):
    parts = []
    # floor, footwell, sills
    fl = quads('floor', [[(-0.70, 0.128, z), (-0.10, 0.128, z), (0.10, 0.128, z), (0.70, 0.128, z)] for z in (0.95, -0.55)], 'M_Alcantara')
    parts.append(up_facing(fl, (0, 1, 0)))
    ft = quads('foot', [[(-0.70, 0.128, 0.95), (0.70, 0.128, 0.95)], [(-0.70, 0.40, 1.10), (0.70, 0.40, 1.10)], [(-0.66, 0.70, 1.05), (0.66, 0.70, 1.05)]], 'M_InteriorPlastic')
    parts.append(up_facing(ft, (0, 0, -1)))
    # bulkhead behind the seats, following the roof
    top = []
    for x in np.linspace(-0.66, 0.66, 15):
        h = CS.cast((x, 1.8, -0.53), (0, -1, 0))
        top.append((x, h[0].y - 0.024 if h else 0.75, -0.53))
    rows = [[(x, 0.128, -0.52) for x, _, _ in top], [(x, 0.62, -0.535) for x, _, _ in top], top]
    parts.append(up_facing(quads('bulk', rows, 'M_Alcantara'), (0, 0, 1)))
    # half cage
    for s in (1, -1):
        parts.append(tube('hoop', catmull([(s * 0.60, 0.13, -0.475), (s * 0.60, 0.70, -0.48), (s * 0.50, 0.985, -0.485), (s * 0.30, 1.070, -0.49), (0, 1.088, -0.49)], 7), 0.0165, 'M_Alloy', 10))
        parts.append(tube('diag', [(s * 0.05, 0.60, -0.50), (s * 0.56, 0.86, -0.485)], 0.0145, 'M_Alloy', 8))
    return join(parts, 'CabinTub')


def pedals():
    parts = []
    for x, w, h in ((0.255, 0.065, 0.085), (0.375, 0.048, 0.13), (0.475, 0.10, 0.17)):
        c = (x, 0.235, 0.86) if x < 0.45 else (x, 0.23, 0.93)
        rot = Matrix.Rotation(-0.55, 3, 'X')
        parts.append(box('pedal', (w, h, 0.007), c, 'M_Alloy', 0.002, rot))
        for k in range(3):
            parts.append(box('rib', (w * 0.8, 0.005, 0.004), Vector(c) + rot @ Vector((0, (k - 1) * h * 0.26, -0.005)), 'M_TyreRubber', 0, rot))
        if x < 0.45:
            parts.append(tube('arm', [tuple(Vector(c) + Vector((0, 0.02, 0.01))), (x, 0.36, 0.98), (x, 0.47, 1.02)], 0.007, 'M_Alloy', 8))
    return join(parts, 'Pedals')


def driver():
    """simple race driver: helmet, suit, arms to the wheel, legs to the pedals"""
    x = DRIVER_X
    parts = []
    h = Vector((x, 0.925, -0.300))
    vs, fs, fm = [], [], []
    n, m = 32, 18
    for i in range(m + 1):
        th = math.pi * i / m
        for k in range(n):
            a = 2 * math.pi * k / n
            y, r = math.cos(th), math.sin(th)
            p = Vector((math.sin(a) * r * 0.128, y * 0.137, math.cos(a) * r * 0.156))
            if y < -0.35 and p.z > 0:
                p.z *= 1.06  # chin bar
            if y < -0.75:
                p.y = -0.75 * 0.137 + (p.y + 0.75 * 0.137) * 0.4
            vs.append(tuple(h + p))
    for i in range(m):
        for k in range(n):
            fs.append([i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k])
            a = 2 * math.pi * (k + 0.5) / n
            a = a - 2 * math.pi if a > math.pi else a
            y = math.cos(math.pi * (i + 0.5) / m)
            fm.append(1 if abs(a) < 1.25 and -0.18 < y < 0.40 else 0)
    parts.append(fix_normals(new_mesh('helmet', vs, fs, ['M_Helmet', 'M_Visor'], fm)))

    def limb(pts, radii, matname):
        P = [Vector(p) for p in pts]
        rows, up = [], None
        for i, p in enumerate(P):
            t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
            up = (up - t * up.dot(t)).normalized() if up else t.orthogonal().normalized()
            s = t.cross(up)
            r = radii[i] if hasattr(radii[i], '__len__') else (radii[i], radii[i])
            rows.append([tuple(p + up * math.cos(a) * r[0] + s * math.sin(a) * r[1]) for a in (2 * math.pi * k / 10 for k in range(10))])
        o = quads('limb', rows, matname, closed=True)
        cap = new_mesh('cap', rows[0] + rows[-1], [list(range(10)), list(range(10, 20))], [matname])
        o = join([o, cap], 'limb')
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
        bm.to_mesh(o.data)
        bm.free()
        fix_normals(o)
        return subsurf(o, 1)
    torso = [[(x + w * math.sin(a), y + 0.0, z + d * math.cos(a)) for a in (2 * math.pi * k / 14 for k in range(14))] for y, z, w, d in ((0.31, -0.145, 0.165, 0.105), (0.42, -0.215, 0.165, 0.110), (0.55, -0.265, 0.185, 0.120), (0.66, -0.300, 0.205, 0.115), (0.735, -0.325, 0.165, 0.090), (0.785, -0.325, 0.075, 0.070), (0.83, -0.315, 0.066, 0.066))]
    t = quads('torso', torso, 'M_Suit', closed=True)
    fix_normals(t)
    parts.append(subsurf(t, 1))
    for s in (1, -1):
        g = WHEEL_C + Vector((s * 0.150, 0.010, -0.012))
        parts.append(limb([(x + s * 0.165, 0.715, -0.315), (x + s * 0.215, 0.640, -0.225), (x + s * 0.235, 0.575, -0.090), (x + s * 0.200, 0.640, 0.080), (g.x + s * 0.006, g.y - 0.012, g.z - 0.055)], [0.062, 0.056, 0.047, 0.041, 0.034], 'M_Suit'))
        parts.append(limb([(g.x + s * 0.006, g.y - 0.012, g.z - 0.055), (g.x + s * 0.004, g.y, g.z - 0.018), (g.x, g.y + 0.012, g.z + 0.018)], [0.034, (0.047, 0.040), 0.026], 'M_Glove'))
        foot = (0.375, 0.20, 0.83) if s < 0 else (0.475, 0.20, 0.88)
        parts.append(limb([(x + s * 0.075, 0.355, -0.13), (x + s * 0.105, 0.420, 0.10), (x + s * 0.110, 0.470, 0.34), (x + s * 0.09, 0.355, 0.58), (foot[0], foot[1] + 0.02, foot[2] - 0.06)], [0.085, 0.080, 0.062, 0.055, 0.040], 'M_Suit'))
    return join(parts, 'Driver')


def build(BS, CS):
    out = {}
    out.update(dashboard(BS, CS))
    out['CabinTub'] = tub(CS)
    out.update(console())
    out['DoorPanels'] = doors(BS)
    out['DriverSeat'] = join(seat(DRIVER_X) + belts(DRIVER_X), 'DriverSeat')
    out['PassengerSeat'] = join(seat(-DRIVER_X) + belts(-DRIVER_X), 'PassengerSeat')
    out['Pedals'] = pedals()
    out['Driver'] = driver()
    w, col = steering_wheel()
    # the wheel turns about its local z axis; tilt lives on the pivot above it
    piv = link(bpy.data.objects.new('SteeringPivot', None))
    piv.location = B(*WHEEL_C)
    piv.rotation_euler = (WHEEL_TILT, 0, 0)
    for o in (w, col):
        o.parent = piv
    out['SteeringWheel'], out['Column'], out['SteeringPivot'] = w, col, piv
    return out
