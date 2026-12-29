# Race cabin of car_gt_v2: one seat, roll cage, switch panel, dash display, GT steering
# wheel, pedal box, and a driver whose arms the game can bend.
import gt_shape
from common import *
from panels import catmull, rounded, tube, belt_line
from details import quads, solid_loft, lathe, box, both, cast
import interior as old
from interior import soft, up_facing, DRIVER_X

HUB = Vector((DRIVER_X, 0.742, 0.300))
TILT = math.radians(20)
EYE = Vector((DRIVER_X, 0.992, -0.235))
ARM_U, ARM_F = 0.29, 0.255
SHOULDER = Vector((DRIVER_X + 0.195, 0.715, -0.300))
BTN = {'r': 'M_BtnRed', 'b': 'M_BtnBlue', 'y': 'M_BtnYellow', 'g': 'M_BtnGreen', 'w': 'M_BtnWhite', 'k': 'M_InteriorPlastic'}


def ball(at, radii, matname, segs=12, rings=7):
    vs, fs = [], []
    for i in range(rings + 1):
        th = math.pi * i / rings
        for k in range(segs):
            a = 2 * math.pi * k / segs
            vs.append((at[0] + math.cos(a) * math.sin(th) * radii[0], at[1] + math.cos(th) * radii[1], at[2] + math.sin(a) * math.sin(th) * radii[2]))
    for i in range(rings):
        for k in range(segs):
            fs.append([i * segs + k, i * segs + (k + 1) % segs, (i + 1) * segs + (k + 1) % segs, (i + 1) * segs + k])
    o = new_mesh('ball', vs, fs, [matname])
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(o.data)
    bm.free()
    return o


def rect(name, c, w, h, matname, tilt=0.0, yaw=0.0, thick=0.0):
    """flat picture facing the driver (towards -z); u runs from the driver's left to the right"""
    rot = Matrix.Rotation(yaw, 3, 'Y') @ Matrix.Rotation(tilt, 3, 'X')
    pts = [Vector((-(u - 0.5) * w, (v - 0.5) * h, 0)) for u, v in ((0, 0), (1, 0), (1, 1), (0, 1))]
    o = new_mesh(name, [tuple(Vector(c) + rot @ p) for p in pts], [[0, 1, 2, 3]], [matname], smooth=False)
    n = rot @ Vector((0, 0, -1))
    if G(o.data.polygons[0].normal).dot(n) < 0:
        o.data.flip_normals()
    l = o.data.uv_layers.new(name='UVMap')
    uv = ((0, 0), (1, 0), (1, 1), (0, 1))
    for lp in o.data.loops:
        l.data[lp.index].uv = uv[lp.vertex_index]
    return o, rot


def dash(BS, CS):
    out = {}
    belt = [p for p in belt_line(BS, CS) if p[2] > 0.3]
    bx, by, bz = ([p[i] for p in belt] for i in range(3))
    rows = []
    for x in np.linspace(-0.72, 0.72, 15):
        e = abs(x) / 0.72
        front = 1.13 - 0.36 * e ** 2.2
        ytop = 0.752 - 0.040 * e ** 2
        zl = 0.520 + 0.05 * e ** 3
        z0 = max(front + 0.06, float(np.interp(abs(x), bx, bz)) + 0.015)
        rows.append([(x, float(np.interp(abs(x), bx, by)) - 0.030, z0), (x, ytop - 0.016, front), (x, ytop + 0.008, front - 0.20), (x, ytop + 0.016, zl + 0.05), (x, ytop + 0.006, zl), (x, ytop - 0.030, zl + 0.004), (x, ytop - 0.062, zl + 0.040), (x, ytop - 0.200, zl + 0.110), (x, 0.42, zl + 0.26)])
    d = soft('Dash', rows, 'M_Alcantara', 1)
    up_facing(d, (0, 1, -0.6))
    parts = [d]
    # carbon cross member with rivets, air outlets
    rr = [[(x, 0.668, 0.545), (x, 0.660, 0.532), (x, 0.618, 0.536), (x, 0.612, 0.560), (x, 0.668, 0.565)] for x in np.linspace(-0.66, 0.66, 9)]
    parts.append(solid_loft('beam', rr, 'M_CarbonFiber', 0.6))
    for x in np.linspace(-0.62, -0.20, 5):
        parts.append(lathe('rivet', [(0.0055, 0.0), (0.0045, -0.0025), (0.0005, -0.0032)], 'M_Alloy', at=(x, 0.640, 0.533), segs=8))
    for x in (-0.55, -0.34, 0.625):
        parts.append(lathe('vent', [(0.034, 0.04), (0.038, 0.0), (0.034, -0.007), (0.029, -0.002), (0.028, 0.03), (0.0005, 0.032)], None, at=(x, 0.700, 0.522), segs=20, mats=['M_Anodised', 'M_InteriorPlastic'], ids=[0, 0, 0, 1, 1]))
        for k in (-1, 0, 1):
            parts.append(box('fin', (0.050, 0.0022, 0.012), (x, 0.700 + k * 0.012, 0.526), 'M_InteriorPlastic', 0))
    out['Dashboard'] = join(parts, 'Dashboard')
    # display: housing with a hood and shift lamps under it
    c, w, h, tilt = Vector((DRIVER_X, 0.842, 0.470)), 0.222, 0.118, math.radians(13)
    scr, rot = rect('Display_Dash', c, w, h, 'M_Display', tilt)
    at = lambda x, y, z: tuple(c + rot @ Vector((x, y, z)))
    ho = rounded([(-w / 2 - 0.011, -h / 2 - 0.012), (w / 2 + 0.011, -h / 2 - 0.012), (w / 2 + 0.011, h / 2 + 0.013), (-w / 2 - 0.011, h / 2 + 0.013)], 0.012, 3)
    hi = rounded([(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)], 0.001, 3)
    frame = quads('frame', [[at(x, y, 0.028) for x, y in ho], [at(x, y, -0.004) for x, y in ho], [at(x * 0.99, y * 0.985, -0.0075) for x, y in ho], [at(x, y, -0.0065) for x, y in hi], [at(x, y, 0.0005) for x, y in hi]], 'M_CarbonFiber', closed=True)
    fix_normals(frame)
    if sum(p.normal.dot(p.center - B(*c)) for p in frame.data.polygons) < 0:
        frame.data.flip_normals()
    back = box('back', (w + 0.014, h + 0.016, 0.022), at(0, 0, 0.018), 'M_InteriorPlastic', 0.004, rot)
    stalk = box('stalk', (0.10, 0.075, 0.035), (DRIVER_X, 0.765, 0.515), 'M_CarbonFiber', 0.006)
    out['DisplayPod'] = join([smooth_angle(frame, 0.5), back, stalk], 'DisplayPod')
    out['Display_Dash'] = scr
    # switch panel, turned towards the driver
    c, w, h, tilt, yaw = Vector((0.040, 0.655, 0.440)), 0.250, 0.155, math.radians(30), math.radians(-14)
    pan, rot = rect('panel', c, w, h, 'M_Panel', tilt, yaw)
    at = lambda x, y, z: tuple(c + rot @ Vector((x, y, z)))
    parts = [pan, box('tray', (w + 0.012, h + 0.012, 0.030), at(0, 0, 0.0162), 'M_CarbonFiber', 0.004, rot), box('leg', (0.10, 0.10, 0.08), (0.02, 0.615, 0.525), 'M_InteriorPlastic', 0.006)]

    def place(o):
        for v in o.data.vertices:
            v.co = B(*(c + rot @ G(v.co)))
        return o
    cols, rowsv = (0.12, 0.31, 0.50, 0.69, 0.88), (0.76, 0.44)
    kinds = (('ry', 'g', 'b', 'w', 'y'), ('w', 'w', 'r', 'g', 'b'))
    for j, v in enumerate(rowsv):
        for i, u in enumerate(cols):
            x, y = -(u - 0.5) * w, (v - 0.5) * h
            k = kinds[j][i]
            if k == 'ry':      # guarded main switch
                parts.append(place(box('guard', (0.026, 0.030, 0.012), (x, y, -0.010), 'M_BtnRed', 0.003)))
                parts.append(place(tube('tog', [(x, y - 0.004, -0.012), (x, y - 0.012, -0.030)], 0.0032, 'M_Chrome', 6)))
            else:
                parts.append(place(lathe('ring', [(0.0130, 0.0), (0.0128, -0.006), (0.0105, -0.0075), (0.0100, -0.004)], 'M_Anodised', at=(x, y, 0), segs=14)))
                parts.append(place(lathe('btn', [(0.0098, -0.003), (0.0094, -0.010), (0.0005, -0.0115)], BTN[k], at=(x, y, 0), segs=12)))
    for i, u in enumerate((0.20, 0.50, 0.80)):       # rotary switches
        x, y = -(u - 0.5) * w, (0.145 - 0.5) * h
        parts.append(place(lathe('rot', [(0.0135, 0.0), (0.0130, -0.004), (0.0098, -0.006), (0.0090, -0.018), (0.0005, -0.0185)], 'M_Anodised', at=(x, y, 0), segs=14)))
        parts.append(place(box('mark', (0.0022, 0.0085, 0.0016), (x, y + 0.004, -0.0190), 'M_BtnWhite', 0)))
    out['SwitchPanel'] = join(parts, 'SwitchPanel')
    # rear-view mirror
    g, rot = rect('Mirror_C', (0.175, 1.062, 0.262), 0.250, 0.056, 'M_Mirror', math.radians(-8), math.radians(-13))
    c = Vector((0.175, 1.062, 0.262))
    out['Mirror_C'] = g
    out['MirrorMount'] = join([box('shell', (0.266, 0.070, 0.018), tuple(c + rot @ Vector((0, 0, 0.0105))), 'M_InteriorPlastic', 0.005, rot), tube('arm', [tuple(c + Vector((0, 0.01, 0.015))), (0.15, 1.120, 0.250)], 0.006, 'M_InteriorPlastic', 6)], 'MirrorMount')
    return out


def steering():
    """open-topped GT wheel, built round the hub in the plane of the rim"""
    parts = []
    gx = 0.146
    for s in (1, -1):
        g = catmull([(s * 0.098, 0.082, 0.000), (s * 0.128, 0.086, -0.001), (s * gx, 0.062, 0.0), (s * (gx + 0.003), 0.010, 0.0), (s * (gx - 0.004), -0.045, 0.0), (s * 0.120, -0.082, 0.0), (s * 0.080, -0.094, 0.002)], 4)
        parts.append(tube('grip', g, 0.0158, 'M_Alcantara', 10))
        for y in (0.040, -0.030):
            parts.append(tube('band', [(s * (gx + 0.0015), y, 0), (s * (gx + 0.0015), y - 0.006, 0)], 0.0167, 'M_InteriorLeather', 10))
    hub = rounded([(-0.112, 0.078), (-0.050, 0.060), (0.050, 0.060), (0.112, 0.078), (0.138, 0.040), (0.134, -0.040), (0.092, -0.092), (-0.092, -0.092), (-0.134, -0.040), (-0.138, 0.040)], 0.016, 3)
    n = len(hub)
    pl = fix_normals(new_mesh('plate', [(x, y, 0.010) for x, y in hub] + [(x, y, -0.010) for x, y in hub], [list(range(n)), list(range(n, 2 * n))[::-1]] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)], ['M_CarbonFiber'], smooth=False))
    parts.append(smooth_angle(bevel(pl, 0.0025, 1, 0.6), 0.6))
    parts.append(lathe('boss', [(0.040, 0.05), (0.038, 0.008), (0.0005, 0.007)], 'M_Anodised', segs=20))
    parts.append(lathe('horn', [(0.026, -0.009), (0.0255, -0.0145), (0.0235, -0.0165), (0.0005, -0.0172)], 'M_InteriorPlastic', segs=22))
    parts.append(rect('emblem', (0, 0, -0.0176), 0.030, 0.030, 'M_Emblem')[0])
    pads = [(0.103, 0.055, 'r', 'RAD'), (0.074, 0.042, 'b', ''), (0.108, 0.026, 'w', ''), (0.080, 0.012, 'y', ''), (0.108, -0.006, 'g', ''), (0.080, -0.020, 'w', '')]
    alt = {'r': 'y', 'b': 'g', 'w': 'w', 'y': 'b', 'g': 'r'}
    for x, y, k, _ in pads:
        for s in (1, -1):
            kk = k if s > 0 else alt[k]
            parts.append(lathe('ring', [(0.0100, -0.009), (0.0098, -0.0145), (0.0082, -0.0155)], 'M_Anodised', at=(s * x, y, 0), segs=12))
            parts.append(lathe('btn', [(0.0078, -0.0115), (0.0074, -0.0180), (0.0005, -0.0192)], BTN[kk], at=(s * x, y, 0), segs=12))
    for x, y, k in ((0.050, -0.058, 'y'), (0.0, -0.066, 'w'), (-0.050, -0.058, 'b')):
        parts.append(lathe('dial', [(0.0165, -0.009), (0.0160, -0.013), (0.0120, -0.0145), (0.0110, -0.0250), (0.0005, -0.0258)], 'M_Anodised', at=(x, y, 0), segs=16))
        parts.append(box('mark', (0.0024, 0.0105, 0.0016), (x, y + 0.005, -0.0262), BTN[k], 0))
    for s in (1, -1):       # shift paddles above, clutch paddles below
        parts.append(box('shift', (0.060, 0.066, 0.0035), (s * 0.098, 0.030, 0.030), 'M_CarbonFiber', 0.0015, Matrix.Rotation(0.12 * s, 3, 'Z')))
        parts.append(box('clutch', (0.050, 0.036, 0.0035), (s * 0.092, -0.038, 0.034), 'M_Anodised', 0.0015, Matrix.Rotation(-0.12 * s, 3, 'Z')))
    w = join(parts, 'SteeringWheel')
    gl = join(hand(1, gx + 0.002, 0.004) + hand(-1, gx + 0.002, 0.004), 'Gloves')     # apart: an empty car has none
    col = join([lathe('Column', [(0.030, 0.05), (0.032, 0.075), (0.026, 0.08), (0.026, 0.30)], 'M_Anodised', segs=14), lathe('quick', [(0.040, 0.050), (0.040, 0.064), (0.030, 0.066)], 'M_BtnRed', segs=18)], 'Column')
    return w, col, gl


def hand(s, gx, gy):
    """gloved hand round the grip at quarter to three"""
    at = lambda x, y, z: (s * (gx + x), gy + y, z)
    P = [ball(at(0.017, 0.000, -0.021), (0.025, 0.044, 0.018), 'M_Glove'), ball(at(0.030, -0.014, -0.034), (0.020, 0.038, 0.024), 'M_Glove'), ball(at(0.034, -0.040, -0.054), (0.024, 0.026, 0.028), 'M_Glove')]
    for y, l in ((0.031, 0.95), (0.011, 1.0), (-0.009, 0.98), (-0.028, 0.88)):
        pts = []
        for i in range(7):
            a = math.radians(-62 + i / 6 * 232 * l)
            r = 0.0262 + 0.004 * math.sin(i / 6 * math.pi)
            pts.append(at(math.cos(a) * r, y, math.sin(a) * r))
        P.append(tube('finger', pts, 0.0092, 'M_Glove', 7))
        P.append(ball(pts[2], (0.0108, 0.0100, 0.0108), 'M_GlovePad', 8, 5))
    P.append(tube('thumb', catmull([at(0.012, -0.004, -0.032), at(-0.008, 0.016, -0.031), at(-0.014, 0.040, -0.024), at(-0.012, 0.056, -0.018)], 2), 0.0103, 'M_Glove', 7))
    P.append(tube('cuff', [at(0.034, -0.046, -0.058), at(0.037, -0.072, -0.088)], 0.030, 'M_Glove', 14))
    P.append(tube('strap', [at(0.0355, -0.058, -0.072), at(0.0365, -0.067, -0.082)], 0.0322, 'M_Webbing', 14))
    return P


WRIST = Vector((0.146 + 0.002 + 0.036, 0.004 - 0.066, -0.080))


def cage(CS, BS):
    """welded roll cage; follows the inside of the roof and pillars"""
    r = lambda x, z, d=0.040: CS.cast((x, 1.9, z), (0, -1, 0))[0].y - d
    P, C = [], lambda n, pts, rad=0.0195, k=5, s=8: P.append(tube(n, catmull(pts, k) if len(pts) > 2 else pts, rad, 'M_Cage', s))
    zb = -0.455

    def lie(x, y, z, d=0.046):
        """pull a point back until the tube lies inside the roof lining"""
        o = Vector((math.copysign(0.18, x), 0.78, z))
        v = Vector((x, y, z)) - o
        h = CS.cast(tuple(o), tuple(v.normalized()))
        return tuple(o + v.normalized() * min(v.length, (h[0] - o).length - d)) if h else (x, y, z)
    for s in (1, -1):
        C('main', [(s * 0.640, 0.130, zb), (s * 0.640, 0.66, zb), (s * 0.565, 0.930, zb), (s * 0.420, r(0.42, zb), zb), (0, r(0, zb), zb)])
        # front leg: up the windscreen pillar, then back along the roof
        C('front', [(s * 0.655, 0.140, 0.860), (s * 0.660, 0.560, 0.830), (s * 0.630, 0.735, 0.720), lie(s * 0.560, 0.925, 0.440), lie(s * 0.500, 1.080, 0.170), lie(s * 0.475, 1.110, -0.150), lie(s * 0.450, 1.100, -0.440)], k=4)
        C('door1', [(s * 0.652, 0.470, 0.835), (s * 0.690, 0.330, 0.200), (s * 0.640, 0.250, zb)], k=4)
        C('door2', [(s * 0.652, 0.250, 0.845), (s * 0.690, 0.330, 0.200), (s * 0.640, 0.560, zb)], k=4)
        C('stay', [(s * 0.050, r(0.05, zb) - 0.005, zb), (s * 0.600, 0.330, zb + 0.004)], 0.0165)
        C('knee', [(s * 0.655, 0.590, 0.815), (0, 0.590, 0.700)], 0.0165)
    C('roofbar', [lie(-0.500, 1.080, 0.170), (0, r(0, 0.17, 0.045), 0.170), lie(0.500, 1.080, 0.170)], 0.0175)
    C('roofx', [(0.44, r(0.44, 0.10, 0.046), 0.10), (0, r(0, -0.15, 0.046), -0.15), (-0.42, r(0.42, -0.42, 0.046), -0.42)], 0.0165)
    # padding next to the driver's head
    P.append(tube('pad', catmull([lie(0.600, 0.845, 0.575, 0.050), lie(0.560, 0.925, 0.440, 0.050), lie(0.515, 1.045, 0.250, 0.052)], 4), 0.031, 'M_Alcantara', 8))
    P.append(tube('pad', [lie(0.470, 1.105, -0.20, 0.048), lie(0.456, 1.103, -0.38, 0.048)], 0.027, 'M_Alcantara', 12))
    return join(P, 'RollCage')


def tub(CS):
    P = []
    P.append(up_facing(quads('floor', [[(x, 0.128, z) for x in (-0.74, -0.30, 0.10, 0.74)] for z in (0.95, 0.45, 0.0, -0.55)], 'M_PaintedFloor'), (0, 1, 0)))
    P.append(up_facing(quads('foot', [[(-0.74, 0.128, 0.95), (0.74, 0.128, 0.95)], [(-0.74, 0.42, 1.10), (0.74, 0.42, 1.10)], [(-0.68, 0.70, 1.05), (0.68, 0.70, 1.05)]], 'M_PaintedFloor'), (0, 0, -1)))
    top = []
    for x in np.linspace(-0.70, 0.70, 15):
        h = CS.cast((x, 1.9, -0.53), (0, -1, 0))
        top.append((x, h[0].y - 0.022 if h else 0.76, -0.53))
    P.append(up_facing(quads('bulk', [[(x, 0.128, -0.52) for x, _, _ in top], [(x, 0.62, -0.535) for x, _, _ in top], top], 'M_CarbonFiber'), (0, 0, 1)))
    for s in (1, -1):       # sills and wheel-arch boxes
        P.append(box('sill', (0.10, 0.13, 1.42), (s * 0.735, 0.185, 0.20), 'M_PaintedFloor', 0.012))
        P.append(box('arch', (0.20, 0.34, 0.24), (s * 0.660, 0.30, 1.00), 'M_PaintedFloor', 0.02))
    # transmission tunnel with a bare carbon cover
    rows = [[(-w - 0.02, 0.13, z), (-w, y - 0.03, z), (-w * 0.75, y, z), (w * 0.75, y, z), (w, y - 0.03, z), (w + 0.02, 0.13, z)] for z, y, w in ((0.95, 0.36, 0.13), (0.60, 0.34, 0.115), (0.20, 0.295, 0.105), (-0.20, 0.285, 0.105), (-0.53, 0.30, 0.11))]
    P.append(smooth_angle(up_facing(quads('tunnel', rows, 'M_CarbonFiber'), (0, 1, 0)), 0.5))
    # fire extinguisher and its bracket on the passenger side
    P.append(lathe('bottle', [(0.0005, -0.215), (0.035, -0.210), (0.058, -0.185), (0.060, -0.17), (0.060, 0.15), (0.052, 0.180), (0.024, 0.205), (0.022, 0.235), (0.0005, 0.235)], 'M_ExtRed', axis='x', at=(-0.42, 0.205, 0.18), segs=18))
    P.append(rect('label', (-0.42, 0.206, 0.1192), 0.13, 0.055, 'M_ExtLabel')[0])
    for dx in (-0.11, 0.09):
        P.append(lathe('clamp', [(0.0625, -0.012), (0.0640, -0.010), (0.0640, 0.010), (0.0625, 0.012)], 'M_Alloy', axis='x', at=(-0.42 + dx, 0.205, 0.18), segs=18))
    P.append(lathe('valve', [(0.014, 0.23), (0.014, 0.262), (0.0005, 0.264)], 'M_Chrome', axis='x', at=(-0.42, 0.205, 0.18), segs=10))
    # control units, battery, looms
    P.append(box('ecu', (0.22, 0.050, 0.16), (-0.36, 0.158, 0.52), 'M_Anodised', 0.004))
    for k in range(6):
        P.append(box('fin', (0.200, 0.008, 0.004), (-0.36, 0.187, 0.46 + k * 0.024), 'M_Anodised', 0))
    P.append(box('battery', (0.19, 0.15, 0.13), (-0.46, 0.205, -0.32), 'M_InteriorPlastic', 0.006))
    P.append(box('strap', (0.200, 0.010, 0.03), (-0.46, 0.283, -0.32), 'M_Webbing', 0.002))
    for y, z, m in ((0.010, 0.0, 'M_InteriorPlastic'), (0.024, 0.012, 'M_BtnRed'), (0.008, 0.022, 'M_InteriorPlastic')):
        P.append(tube('loom', catmull([(-0.36, 0.150 + y, 0.42 + z), (-0.23, 0.150 + y, 0.30 + z), (-0.18, 0.165 + y, 0.05 + z), (-0.24, 0.160 + y, -0.20 + z), (-0.37, 0.220 + y, -0.27 + z)], 4), 0.0065, m, 6))
    P.append(tube('loomup', catmull([(-0.30, 0.17, 0.60), (-0.20, 0.36, 0.66), (-0.05, 0.56, 0.60), (0.02, 0.62, 0.55)], 4), 0.012, 'M_InteriorPlastic', 6))
    return join(P, 'CabinTub')


def doors():
    """plain carbon door card with a pull strap: left one, the right one is mirrored"""
    rows = [[(xo - 0.004, 0.710, z), (xo - 0.018, 0.690, z), (xo - 0.016, 0.560, z), (xo - 0.040 * (1 - f), 0.500, z), (xo - 0.040 * (1 - f), 0.300, z), (xo - 0.010, 0.250, z)] for z in np.linspace(0.80, -0.34, 6) for f, xo in ((max(0.0, (z - 0.45) / 0.35), 0.772 - 0.03 * max(0.0, (z - 0.45) / 0.35) ** 2),)]
    card = smooth_angle(up_facing(quads('card', rows, 'M_CarbonFiber'), (-1, 0, 0)), 0.7)
    strap = tube('pull', catmull([(0.752, 0.605, 0.18), (0.722, 0.590, 0.08), (0.722, 0.590, 0.02), (0.752, 0.605, -0.08)], 4), 0.009, 'M_Webbing', 6)
    lever = [lathe('pivot', [(0.018, 0.0), (0.017, -0.010), (0.0005, -0.011)], 'M_Alloy', axis='x', at=(0.752, 0.625, 0.36), segs=12), tube('lever', [(0.742, 0.625, 0.36), (0.735, 0.612, 0.27)], 0.006, 'M_BtnRed', 6)]
    for z in (0.18, -0.08):
        lever.append(lathe('bolt', [(0.009, 0.0), (0.008, -0.005), (0.0005, -0.006)], 'M_Alloy', axis='x', at=(0.750, 0.605, z), segs=8))
    L = join([card, strap] + lever, 'DoorCard_L')
    return [L, mirror(L, 'DoorCard_R')]


def seat():
    """carbon shell with head restraint wings, six-point harness"""
    parts = old.seat(DRIVER_X)
    parts[0].name, parts[1].name = 'pad', 'shell'
    for o, r in ((parts[0], 0.30), (parts[1], 0.22)):
        o.modifiers.new('d', 'DECIMATE').ratio = r
        apply_mods(o)
        smooth_angle(o, 0.9)
    for s in (1, -1):
        w = [[(DRIVER_X + s * (0.125 + 0.028 * t), y0, z) for y0, z in ((0.860, -0.430 + 0.20 * t), (0.985, -0.450 + 0.18 * t))] for t in np.linspace(0, 1, 4)]
        o = quads('wing', w, 'M_CarbonFiber')
        o.modifiers.new('t', 'SOLIDIFY').thickness = 0.020
        parts.append(smooth_angle(bevel(fix_normals(apply_mods(o)), 0.006, 2, 0.6), 0.7))
        parts.append(box('pad', (0.016, 0.095, 0.120), (DRIVER_X + s * 0.128, 0.922, -0.330), 'M_Alcantara', 0.006, Matrix.Rotation(0.14 * s, 3, 'Y')))
    return join(parts, 'DriverSeat')


def limb(pts, radii, matname, segs=10, sub=0):
    P = [Vector(p) for p in pts]
    rows, up = [], None
    for i, p in enumerate(P):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
        up = (up - t * up.dot(t)).normalized() if up else t.orthogonal().normalized()
        s = t.cross(up)
        r = radii[i] if hasattr(radii[i], '__len__') else (radii[i], radii[i])
        rows.append([tuple(p + up * math.cos(a) * r[0] + s * math.sin(a) * r[1]) for a in (2 * math.pi * k / segs for k in range(segs))])
    o = solid_loft('limb', rows, matname, 1.4)
    return subsurf(o, sub) if sub else o


def sleeve(L, radii, name):
    """arm along +z from the joint, with folds that bunch at the elbow"""
    pts, rr = [], []
    n = 13
    for i in range(n):
        t = i / (n - 1)
        f = t * (len(radii) - 1)
        k = min(int(f), len(radii) - 2)
        r = radii[k] + (radii[k + 1] - radii[k]) * (f - k)
        r *= 1 + (0.055 if i % 2 else -0.030) * (0.45 + 0.55 * abs(math.sin(5.1 * t + L * 9)))
        pts.append((0, 0, t * L))
        rr.append((r, r * 0.94))
    return limb(pts, rr, 'M_Suit', 12)


def driver():
    x, out = DRIVER_X, {}
    h = Vector((x, 0.940, -0.300))
    vs, fs, fm = [], [], []
    n, m = 28, 16
    for i in range(m + 1):
        th = math.pi * i / m
        for k in range(n):
            a = 2 * math.pi * k / n
            y, r = math.cos(th), math.sin(th)
            p = Vector((math.sin(a) * r * 0.127, y * 0.137, math.cos(a) * r * 0.154))
            if y < -0.35 and p.z > 0:
                p.z *= 1.07
            if y < -0.75:
                p.y = -0.75 * 0.137 + (p.y + 0.75 * 0.137) * 0.4
            vs.append(tuple(h + p))
    for i in range(m):
        for k in range(n):
            fs.append([i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k])
            a = 2 * math.pi * (k + 0.5) / n
            a = a - 2 * math.pi if a > math.pi else a
            y = math.cos(math.pi * (i + 0.5) / m)
            fm.append(1 if abs(a) < 1.25 and -0.15 < y < 0.40 else 0)
    P = [fix_normals(new_mesh('helmet', vs, fs, ['M_Helmet', 'M_Visor'], fm))]
    P.append(box('peak', (0.150, 0.010, 0.060), (x, 1.022, -0.178), 'M_InteriorPlastic', 0.003, Matrix.Rotation(0.30, 3, 'X')))
    # neck restraint: a carbon yoke over the shoulders with tethers
    for s in (1, -1):
        P.append(solid_loft('hans', [[(x + s * (0.062 + 0.018 * t), 0.792 - 0.045 * t ** 2, -0.345 + 0.21 * t + dz) if False else (x + s * (0.062 + 0.018 * t) + dx, 0.792 - 0.045 * t ** 2 + dy, -0.345 + 0.21 * t) for dx, dy in ((-0.024, 0.0), (-0.020, 0.012), (0.020, 0.012), (0.024, 0.0))] for t in np.linspace(0, 1, 5)], 'M_CarbonFiber', 0.7))
        P.append(tube('tether', [(x + s * 0.085, 0.800, -0.375), (x + s * 0.118, 0.895, -0.345)], 0.005, 'M_Webbing', 5))
    P.append(box('collar', (0.17, 0.085, 0.018), (x, 0.825, -0.400), 'M_CarbonFiber', 0.006))
    out['Driver_Helmet'] = join(P, 'Driver_Helmet')
    torso = [[(x + w * math.sin(a), y, z + d * math.cos(a)) for a in (2 * math.pi * k / 14 for k in range(14))] for y, z, w, d in ((0.31, -0.145, 0.165, 0.105), (0.42, -0.215, 0.165, 0.110), (0.55, -0.265, 0.185, 0.120), (0.66, -0.300, 0.205, 0.115), (0.735, -0.325, 0.165, 0.090), (0.785, -0.325, 0.075, 0.070), (0.83, -0.315, 0.066, 0.066))]
    P = [subsurf(fix_normals(quads('torso', torso, 'M_Suit', closed=True)), 1)]
    for s in (1, -1):
        P.append(ball((x + s * 0.190, 0.705, -0.312), (0.062, 0.060, 0.062), 'M_Suit', 10, 6))
        foot = (0.375, 0.20, 0.83) if s < 0 else (0.475, 0.20, 0.88)
        P.append(limb([(x + s * 0.075, 0.355, -0.13), (x + s * 0.100, 0.415, 0.08), (x + s * 0.110, 0.462, 0.28), (x + s * 0.108, 0.455, 0.40), (x + s * 0.09, 0.345, 0.60), (foot[0], foot[1] + 0.03, foot[2] - 0.08)], [0.085, 0.080, 0.066, 0.060, 0.054, 0.042], 'M_Suit', 10))
        P.append(limb([(foot[0], foot[1] + 0.03, foot[2] - 0.09), (foot[0], foot[1] - 0.01, foot[2] - 0.045), (foot[0], foot[1] + 0.025, foot[2] + 0.045), (foot[0], foot[1] + 0.085, foot[2] + 0.085)], [0.045, (0.044, 0.042), (0.034, 0.044), (0.018, 0.034)], 'M_InteriorPlastic', 8))
    out['Driver_Body'] = join(P + chest_belts(), 'Driver_Body')
    return out


def aim(z):
    """rotation (Blender space) that turns the game's +z onto direction z"""
    q = Vector((0, 0, 1)).rotation_difference(Vector(z).normalized()).to_matrix()
    C = Matrix(((1, 0, 0), (0, 0, -1), (0, 1, 0)))      # game -> Blender
    return (C @ q @ C.transposed()).to_4x4()


def arms(coll):
    """upper arm and forearm per side, bent at the elbow exactly as the game does it"""
    U, F = sleeve(ARM_U, [0.064, 0.058, 0.052, 0.047], 'u'), sleeve(ARM_F, [0.049, 0.047, 0.041, 0.034], 'f')
    out = []
    rot = Matrix.Rotation(TILT, 3, 'X')
    for s, tag in ((1, 'L'), (-1, 'R')):
        hand_ = HUB + rot @ Vector((s * WRIST.x, WRIST.y, WRIST.z))
        sh = Vector((DRIVER_X + s * (SHOULDER.x - DRIVER_X), SHOULDER.y, SHOULDER.z))
        d = hand_ - sh
        far = d.length
        d /= far
        lean = max(0, far - (ARM_U + ARM_F) * 0.985)
        sh, far = sh + d * lean, far - lean
        along = (ARM_U ** 2 - ARM_F ** 2 + far ** 2) / (2 * far)
        up = math.sqrt(max(0, ARM_U ** 2 - along ** 2))
        pole = Vector((s * 0.55, -1, -0.15))
        pole = (pole - d * pole.dot(d)).normalized()
        el = sh + d * along + pole * up
        for name, src, at, to in (('Arm_Upper_', U, sh, el), ('Arm_Fore_', F, el, hand_)):
            o = bpy.data.objects.new(name + tag, src.data)
            coll.objects.link(o)
            o.matrix_world = Matrix.Translation(B(*at)) @ aim(to - at)
            out.append(o)
    for o in (U, F):
        bpy.data.objects.remove(o, do_unlink=True)
    return out


def build(BS, CS, coll):
    out = {k: [v] for k, v in dash(BS, CS).items()}
    out['CabinTub'] = [tub(CS)]
    out['RollCage'] = [cage(CS, BS)]
    out['DoorCard'] = doors()
    out['DriverSeat'] = [seat()]
    out['Pedals'] = [old.pedals()]
    out.update({k: [v] for k, v in driver().items()})
    out['Arms'] = arms(coll)
    w, col, gl = steering()
    piv = link(bpy.data.objects.new('steering_column', None), coll)
    piv.location, piv.rotation_euler, piv.empty_display_size = B(*HUB), (TILT, 0, 0), 0.1
    for o in (w, col, gl):
        o.parent = piv
    out['SteeringWheel'], out['Column'], out['Gloves'] = [w], [col], [gl]
    return out, piv


def chest_belts():
    """the shoulder and lap straps as they lie over the suit"""
    x, P = DRIVER_X, []

    def strap(pts, w):
        Q = [Vector(p) for p in catmull(pts, 5)]
        rows = []
        for i, p in enumerate(Q):
            t = (Q[min(i + 1, len(Q) - 1)] - Q[max(i - 1, 0)]).normalized()
            s = t.cross(Vector((0, 0.35, 1)).normalized()).normalized() * w / 2
            rows.append([tuple(p - s), tuple(p + s)])
        o = quads('strap', rows, 'M_Webbing')
        m = o.modifiers.new('t', 'SOLIDIFY')
        m.thickness, m.offset = 0.004, 0
        P.append(smooth_angle(fix_normals(apply_mods(o)), 0.8))
    for s in (1, -1):
        strap([(x + s * 0.085, 0.775, -0.345), (x + s * 0.082, 0.755, -0.236), (x + s * 0.078, 0.680, -0.178), (x + s * 0.070, 0.560, -0.140), (x + s * 0.050, 0.440, -0.104), (x + s * 0.022, 0.365, -0.060)], 0.048)
        strap([(x + s * 0.175, 0.345, -0.150), (x + s * 0.110, 0.368, -0.070), (x + s * 0.030, 0.360, -0.052)], 0.046)
        P.append(box('adj', (0.056, 0.022, 0.009), (x + s * 0.069, 0.545, -0.131), 'M_Alloy', 0.002, Matrix.Rotation(-0.25, 3, 'X')))
    P.append(lathe('buckle', [(0.034, -0.004), (0.034, 0.010), (0.026, 0.016), (0.0005, 0.016)], 'M_Alloy', at=(x, 0.362, -0.052), segs=18))
    return P
