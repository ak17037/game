# Everything bolted to the GT body: lamps, splitter, canards, vents, mirrors, wing,
# diffuser, exhausts, engine bay and small race equipment.
import gt_shape
from common import *
from panels import *
from details import *
import details
import panels

WING = Vector((0, 1.085, -1.985))     # leading edge of the main plane
FLAP = Vector((0, 1.118, -2.262))     # hinge of the second element (DRS, air brake)


def headlamps(BS, master):
    H = gt_shape.HEADLAMP
    out = {}
    tunnel = recess('lamp', master, BS, H, 'top', (-0.010, -0.060, -0.040), 'M_HeadlightHousing', 'M_GlossBlack', scale=0.92)
    drl = catmull([(0.478, 2.310), (0.680, 2.247), (0.812, 2.118), (0.852, 1.960), (0.858, 1.880)], 9)
    led = [ribbon('drl', BS, drl, 'top', 0.0095, -0.010, 'M_DRL')]
    guide = [ribbon('drlbase', BS, drl, 'top', 0.026, -0.0140, 'M_GlossBlack')]
    blink = [ribbon('ind', BS, catmull([(0.790, 2.085), (0.822, 1.990), (0.838, 1.915)], 6), 'top', 0.007, -0.017, 'M_Indicator')]
    mods = []
    for x, z, r in ((0.752, 2.115, 0.027), (0.668, 2.198, 0.027), (0.570, 2.250, 0.022)):
        p, n = cast(BS, 'top', x, z)
        c = p - n * 0.050 + Vector((0, -0.006, -0.012))
        rot = Vector((0.08, 0.02, 1)).normalized().to_track_quat('Z', 'Y').to_matrix()

        def put(o):
            for v in o.data.vertices:
                v.co = B(*(rot @ G(v.co) + c))
            return o
        mods.append(put(lathe('proj', [(r * 1.16, -0.03), (r * 1.22, 0.012), (r * 1.08, 0.017), (r * 1.0, 0.006)], 'M_Chrome', segs=20)))
        led.append(put(lathe('lens', [(r * 1.0, 0.006), (r * 0.84, 0.016), (r * 0.45, 0.0235), (0.0005, 0.0255)], 'M_Headlight', segs=20)))
    out['HeadlampHousing'] = both(tunnel + guide + mods, 'HeadlampHousing')
    out['HeadlampLED'] = both(led, 'HeadlampLED')
    out['IndicatorFront'] = both(blink, 'IndicatorFront')
    return out


def front_aero(BS, master):
    out = {}
    ang = [math.radians(a) for a in np.linspace(0, 60, 24)]
    ring = plan_ring(BS, 0.150, ang)
    rings = []
    for i, (p, n) in enumerate(ring):
        t = i / (len(ring) - 1)
        reach = 0.080 * (1 - 0.25 * t ** 4)
        y = 0.088
        e, f, g = p + n * reach, p + n * (reach - 0.012), p - n * 0.17
        rings.append([(e.x, y + 0.006, e.z), (f.x, y + 0.0120, f.z), (g.x, y + 0.016, g.z), (g.x, y, g.z), (f.x, y, f.z)])
    sp = [solid_loft('Splitter', rings, 'M_CarbonFiber')]
    # upright fence at the end of the splitter
    p, n = ring[-3]
    side = p + n * 0.066
    fwd = Vector((n.z, 0, -n.x)) * -1
    prof = [(-0.10, 0.10), (0.085, 0.10), (0.075, 0.150), (-0.06, 0.215), (-0.10, 0.215)]
    a, b = ([tuple(Vector((side.x, 0, side.z)) + fwd * u + n * w + Vector((0, y, 0))) for u, y in prof] for w in (0.0035, -0.0035))
    k = len(a)
    sp.append(fix_normals(new_mesh('fence', a + b, [list(range(k)), list(range(k, 2 * k))[::-1]] + [[i, i + k, (i + 1) % k + k, (i + 1) % k] for i in range(k)], ['M_CarbonFiber'], smooth=False)))
    # stays from the splitter to the bumper
    for a_ in (11, 21):
        p, n = plan_ring(BS, 0.150, [math.radians(a_)])[0]
        q, m = plan_ring(BS, 0.420, [math.radians(a_)])[0]
        sp.append(tube('stay', [tuple(p + n * 0.055 + Vector((0, -0.05, 0))), tuple(q + m * 0.002)], 0.0032, 'M_Anodised', 6))
    out['Splitter'] = both(sp, 'Splitter')
    # canards
    can = []
    for y0, y1, r0, a0, a1 in ((0.335, 0.425, 0.085, 41, 62), (0.215, 0.290, 0.070, 45, 63)):
        rr = []
        for i in range(9):
            t = i / 8
            y = y0 + (y1 - y0) * t ** 1.4
            p, n = plan_ring(BS, y, [math.radians(a0 + (a1 - a0) * t)])[0]
            r = r0 * min(1, 0.25 + 1.6 * t) * (1 - 0.18 * t)
            q, i_ = p + n * r, p - n * 0.012
            rr.append([(q.x, y + 0.0025, q.z), (i_.x, y + 0.003, i_.z), (i_.x, y - 0.003, i_.z), (q.x, y - 0.0020, q.z)])
        can.append(solid_loft('canard', rr, 'M_CarbonFiber', 0.5))
    out['Canards'] = both(can, 'Canards')
    parts = recess('ci', master, BS, gt_shape.CENTRE_INTAKE, 'front', (0, 0.01, -0.20), 'M_Grille', 'M_InteriorPlastic', w=(1.9, 2.9), scale=0.97)
    parts2 = recess('si', master, BS, gt_shape.SIDE_INTAKE, 'front', (-0.03, 0.0, -0.13), 'M_Grille', 'M_InteriorPlastic', w=(1.98, 2.9), scale=0.94)
    out['FrontGrilles'] = join([parts[0], parts[1], mirror(parts[1])] + parts2 + [mirror(o) for o in parts2], 'FrontGrilles')
    blades = []
    for x0, x1, y0, y1 in ((0.775, 0.795, 0.174, 0.420),):
        rr = []
        for t in np.linspace(0, 1, 6):
            x, y = x0 + (x1 - x0) * t ** 1.4, y0 + (y1 - y0) * t
            z = cast(BS, 'front', x, y)[0].z - 0.004
            rr.append([(x + 0.0045, y, z - 0.012), (x, y, z), (x - 0.0045, y, z - 0.012), (x - 0.012, y, z - 0.10), (x, y, z - 0.10)])
        blades.append(solid_loft('blade', rr, 'M_CarbonFiber'))
    for y in (0.245, 0.312):   # two slim bars across the main intake
        rr = []
        for x in np.linspace(0.0, 0.545 - (y - 0.17) * 0.42, 9):
            z = cast(BS, 'front', x, y)[0].z - 0.022
            rr.append([(x, y, z), (x, y + 0.006, z - 0.012), (x, y + 0.004, z - 0.045), (x, y - 0.004, z - 0.045), (x, y - 0.006, z - 0.012)])
        blades.append(solid_loft('bar', rr, 'M_CarbonFiber'))
    out['IntakeBlades'] = both(blades, 'IntakeBlades')
    V = [(0.095, 1.720), (0.430, 1.640), (0.462, 1.330), (0.115, 1.405)]
    hv = recess('hv', master, BS, gt_shape.HOOD_VENT, 'top', (0, -0.090, 0.020), 'M_Grille', 'M_CarbonFiber', w=(0.4, 0.95), scale=0.96)
    slats = []
    for t in (0.22, 0.46, 0.70):
        a = Vector(V[0]).lerp(Vector(V[3]), t)
        b = Vector(V[1]).lerp(Vector(V[2]), t)
        rows = [[], [], []]
        for s in np.linspace(0.015, 0.985, 8):
            x, z = a.lerp(b, s)
            p, n = cast(BS, 'top', x, z)
            rows[0].append(p + n * 0.004)
            rows[1].append(p - n * 0.010 + Vector((0, 0, 0.026)))
            rows[2].append(p - n * 0.034 + Vector((0, 0, 0.050)))
        sl = quads('slat', rows, 'M_CarbonFiber')
        sl.modifiers.new('t', 'SOLIDIFY').thickness = 0.004
        slats.append(apply_mods(sl))
    lv = []
    for l in gt_shape.LOUVRES:
        lv += recess('lv', master, BS, l, 'top', (0, -0.030, 0.012), 'M_InteriorPlastic', 'M_InteriorPlastic', w=(0.55, 0.95), floor=False)
    out['HoodVents'] = both(hv + slats + lv, 'HoodVents')
    return out


def plate(name, prof, x, t, matname='M_CarbonFiber', bev=0.0):
    """flat sheet standing in the y-z plane; prof: (z, y)"""
    a, b = [(x + t, y, z) for z, y in prof], [(x - t, y, z) for z, y in prof]
    n = len(a)
    o = fix_normals(new_mesh(name, a + b, [list(range(n)), list(range(n, 2 * n))[::-1]] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)], [matname], smooth=False))
    if bev:
        bevel(o, bev, 1, 0.9)
    return smooth_angle(o, 0.5)


def wing():
    out = {}
    def element(at, chord, thick, camber, aoa, half, n, m=7, bow=0.0):
        rings = []
        for x in np.linspace(-half, half, n):
            u = abs(x) / half
            ca, sa = math.cos(aoa), math.sin(aoa)
            rings.append([(x, at.y + (y * ca - z * sa) - bow * u * u, at.z + (z * ca + y * sa)) for z, y in airfoil(chord, thick, camber, m)])
        return solid_loft('wing', rings, 'M_CarbonFiber', 0.9)
    main = [element(WING, 0.285, 0.085, 0.055, 0.10, 0.880, 15)]
    # end plates with a cut-out at the rear and a rolled foot
    ep = rounded([(-1.930, 1.150), (-2.330, 1.205), (-2.385, 1.150), (-2.365, 0.985), (-2.250, 0.945), (-1.960, 0.965)], [0.03, 0.03, 0.03, 0.04, 0.05, 0.05], 4)
    main += [plate('endplate', ep, s * 0.884, 0.0035) for s in (1, -1)]
    # swan necks: they hang the wing from above, so its lower side stays clean
    neck = rounded([(-1.560, 0.850), (-1.735, 0.850), (-1.800, 0.985), (-1.900, 1.115), (-2.010, 1.150), (-2.135, 1.135), (-2.140, 1.098), (-2.020, 1.098), (-2.000, 1.128), (-1.985, 1.180), (-1.880, 1.175), (-1.745, 1.080)], [0.02, 0.02, 0.10, 0.08, 0.02, 0.01, 0.004, 0.004, 0.004, 0.05, 0.08, 0.12], 4)
    main += [plate('neck', neck, s * 0.330, 0.0065, bev=0.002) for s in (1, -1)]
    for s in (1, -1):
        main.append(box('foot', (0.055, 0.012, 0.20), (s * 0.330, 0.872, -1.650), 'M_Alloy', 0.003, Matrix.Rotation(-0.02, 3, 'X')))
        for z in (-2.055, -2.110):
            main.append(lathe('bolt', [(0.0075, 0.009), (0.0060, 0.011), (0.0005, 0.011)], 'M_Chrome', axis='x', at=(s * 0.330, 1.118, z), segs=8))
    out['WingMain'] = join(main, 'WingMain')
    flap = element(FLAP, 0.118, 0.085, 0.050, 0.42, 0.874, 15, 6)
    g = [flap, box('gurney', (1.745, 0.012, 0.003), (0, FLAP.y + 0.058, FLAP.z - 0.108), 'M_CarbonFiber', 0)]
    out['WingFlap'] = join(g, 'WingFlap')
    return out


def rear(BS, CS, master, cmaster):
    out = {}
    m = recess('rm', master, BS, gt_shape.REAR_MESH, 'front', (0, 0, 0.060), 'M_Grille', 'M_GlossBlack', w=(-2.6, -1.84), scale=0.985)
    out['RearGrille'] = join([m[0], m[1], mirror(m[1])], 'RearGrille')
    # C-shaped lamps at the outer corners
    c = catmull([(0.500, 0.795), (0.700, 0.785), (0.790, 0.765), (0.812, 0.715), (0.800, 0.665), (0.735, 0.640), (0.560, 0.640)], 7)
    out['TaillightHousing'] = both([ribbon('th', BS, c, 'rear', 0.050, -0.028, 'M_GlossBlack')], 'TaillightHousing')
    out['Taillight'] = both([ribbon('tl', BS, c, 'rear', 0.016, -0.018, 'M_Taillight')], 'Taillight')
    bl = catmull([(0.530, 0.742), (0.640, 0.738), (0.755, 0.728)], 6)
    out['BrakeLight'] = both([ribbon('blh', BS, bl, 'rear', 0.036, -0.029, 'M_GlossBlack'), ribbon('bl', BS, bl, 'rear', 0.022, -0.020, 'M_BrakeLight')], 'BrakeLight')
    ir = catmull([(0.560, 0.690), (0.650, 0.690), (0.745, 0.692)], 6)
    out['IndicatorRear'] = both([ribbon('irh', BS, ir, 'rear', 0.026, -0.029, 'M_GlossBlack'), ribbon('ir', BS, ir, 'rear', 0.013, -0.021, 'M_Indicator')], 'IndicatorRear')
    ex = Vector((0.215, 0.600, 0))
    z0 = cast(BS, 'rear', ex.x, ex.y)[0].z
    gt_shape.EXHAUST = (ex.x, ex.y, z0 - 0.045)
    pipe = lathe('pipe', [(0.050, 0.14), (0.0515, -0.030), (0.0490, -0.040), (0.0455, -0.034), (0.0440, 0.08), (0.0005, 0.10)], None, at=(ex.x, ex.y, z0), segs=28, mats=['M_Exhaust', 'M_Soot'], ids=[0, 0, 0, 1, 1])
    bez = lathe('bez', [(0.070, 0.050), (0.070, 0.006), (0.064, 0.0), (0.058, 0.006), (0.058, 0.050)], 'M_CarbonFiber', at=(ex.x, ex.y, z0), segs=28)
    out['Exhausts'] = both([pipe, bez], 'Exhausts')
    # diffuser: the strakes stay close to the ramp, so from behind they read as fins, not as teeth
    z1, z2 = -1.40, -1.985
    zs = np.linspace(z1, z2, 9)
    f = lambda z: (z1 - z) / (z1 - z2)
    ramp = lambda z: 0.104 + 0.262 * f(z) ** 1.30
    bow = lambda x: 0.050 * (1 - (x / 0.72) ** 2)
    zz = lambda x, z: z - bow(x) * f(z)
    top = quads('diff', [[(x, ramp(z), zz(x, z)) for x in np.linspace(-0.735, 0.735, 13)] for z in zs], 'M_CarbonFiber')
    if sum(G(p.normal).y for p in top.data.polygons) > 0:
        top.data.flip_normals()
    top.modifiers.new('t', 'SOLIDIFY').thickness = 0.008
    diff = [apply_mods(top)]
    for x in (0.150, 0.340, 0.530, 0.735):
        outer = x > 0.7
        deep = lambda z: (0.105 if outer else 0.055) * f(z) ** 0.7
        prof = [(zz(x, z), ramp(z) + 0.003) for z in zs]
        if outer:
            prof += [(zz(x, z2) - 0.012, ramp(z2) + 0.028), (zz(x, z2) - 0.020, ramp(z2) - 0.010)]
        prof += [(zz(x, z) + (0.035 * f(z) if not outer else -0.02 * f(z)), max(0.098, ramp(z) - deep(z))) for z in zs[::-1][:-1]]
        diff += [plate('strake', prof, s * x, 0.0035) for s in (1, -1)]
    # trailing lip ties the ends together
    lip = [[(x, ramp(z2) + 0.004, zz(x, z2) + 0.004), (x, ramp(z2) + 0.026, zz(x, z2) - 0.012), (x, ramp(z2) + 0.022, zz(x, z2) - 0.016), (x, ramp(z2) - 0.004, zz(x, z2) - 0.004)] for x in np.linspace(-0.735, 0.735, 13)]
    diff.append(solid_loft('lip', lip, 'M_CarbonFiber', 0.5))
    dc = recess('dc', master, BS, DIFFUSER_CUT, 'front', (0, 0.0, 0.060), 'M_InteriorPlastic', 'M_InteriorPlastic', w=(-2.6, -1.70))
    diff += [dc[0], dc[1], mirror(dc[1])]
    zr = cast(BS, 'rear', 0.0, 0.445)[0].z
    diff.append(box('rainbox', (0.085, 0.125, 0.045), (0, 0.415, zr - 0.012), 'M_GlossBlack', 0.006))
    out['Diffuser'] = join(diff, 'Diffuser')
    out['RainLight'] = box('RainLight', (0.060, 0.100, 0.012), (0, 0.415, zr - 0.036), 'M_RainLight', 0.004)
    out.update(wing())
    # engine window, louvres and what can be seen of the engine
    eg = recess('eg', cmaster, CS, ENGINE_GLASS, 'top', (0, -0.030, 0), 'M_Glass', 'M_GlossBlack', w=(0.7, 1.4))
    bpy.data.objects.remove(eg[1], do_unlink=True)
    lou = [eg[0]]
    for z in np.linspace(-0.79, -1.40, 7):
        hw = 0.262 - (0.262 - 0.170) * (-0.69 - z) / 0.79 + 0.004
        P = [cast(CS, 'top', x, z) for x in np.linspace(-hw, hw, 9)]
        lou.append(solid_loft('louvre', [[p + n * 0.010 + Vector((0, 0, 0.030)), p + n * 0.0135 + Vector((0, 0, 0.004)), p + n * 0.002 + Vector((0, 0, -0.050)), p - n * 0.003 + Vector((0, 0, -0.050)), p + n * 0.008 + Vector((0, 0, 0.004))] for p, n in P], 'M_CarbonFiber', 0.8))
    out['EngineLouvres'] = join(lou, 'EngineLouvres')
    eng = [box('block', (0.50, 0.22, 0.74), (0, 0.66, -1.06), 'M_InteriorPlastic', 0)]
    for s in (1, -1):
        eng.append(box('plenum', (0.150, 0.085, 0.62), (s * 0.105, 0.835, -1.04), 'M_CarbonFiber', 0.015, Matrix.Rotation(-0.25 * s, 3, 'Z')))
        eng.append(box('cam', (0.10, 0.06, 0.66), (s * 0.235, 0.760, -1.05), 'M_BrakeCaliper', 0.010, Matrix.Rotation(-0.5 * s, 3, 'Z')))
        for k in range(6):
            z = -0.80 - k * 0.098
            eng.append(tube('runner', catmull([(s * 0.09, 0.86, z), (s * 0.17, 0.865, z), (s * 0.235, 0.80, z)], 3), 0.017, 'M_Alloy', 7))
    out['Engine'] = join(eng, 'Engine')
    return out


def extras(BS, CS):
    """tow eyes, bonnet pins, aerials"""
    parts = []
    for z, y, s in ((cast(BS, 'front', 0.60, 0.215)[0].z, 0.130, 1), (cast(BS, 'rear', 0.60, 0.455)[0].z - 0.012, 0.455, -1)):
        x = 0.60
        ring = [(x, y + 0.030 * math.sin(a), z + s * (0.026 + 0.030 * math.cos(a))) for a in np.linspace(0, 2 * math.pi, 17)]
        parts.append(tube('tow', ring, 0.0065, 'M_TowRed', 6, caps=False))
    for x, z in ((0.40, 2.150), (0.545, 1.780), (0.42, 0.900)):
        for sg in (1, -1):
            p, n = cast(BS, 'top', x, z)
            o = lathe('pin', [(0.017, -0.002), (0.0165, 0.0016), (0.006, 0.0020), (0.0055, 0.0060), (0.0005, 0.0065)], 'M_Alloy', segs=12)
            rot = n.to_track_quat('Z', 'Y').to_matrix()
            for v in o.data.vertices:
                q = rot @ G(v.co) + p
                v.co = B(q.x * sg, q.y, q.z)
            parts.append(fix_normals(o))
    for x, z, h in ((0.10, -0.34, 0.085), (-0.12, -0.38, 0.055)):
        p, n = cast(CS, 'top', x, z)
        parts.append(tube('aerial', [tuple(p - Vector((0, 0.004, 0))), tuple(p + Vector((0, h, -0.012)))], 0.0028, 'M_InteriorPlastic', 6))
        parts.append(lathe('base', [(0.014, -0.004), (0.012, 0.006), (0.0005, 0.008)], 'M_InteriorPlastic', axis='y', at=tuple(p), segs=12))
    return {'Extras': join(parts, 'Extras')}


def sunstrip(CS):
    """printed band across the top of the windscreen"""
    rows, uv = [], []
    N, M = 21, 5
    for j in range(M):
        v = j / (M - 1)
        r = []
        for i in range(N):
            u = i / (N - 1) * 2 - 1
            half = 0.405 + 0.050 * v
            z = 0.150 + 0.030 * abs(u) ** 3 + 0.115 * v
            p, n = cast(CS, 'top', u * half, z)
            r.append(p + n * 0.0018)
            uv.append(((u + 1) / 2, 1 - v))
        rows.append(r)
    o = quads('SunStrip', rows, 'M_SunStrip')
    if sum(G(p.normal).y for p in o.data.polygons) < 0:
        o.data.flip_normals()
    l = o.data.uv_layers.new(name='UVMap')
    for lp in o.data.loops:
        l.data[lp.index].uv = uv[lp.vertex_index]
    return {'SunStrip': o}


def build(BS, CS, bm, cm):
    out = {}
    for d in (headlamps(BS, bm), front_aero(BS, bm), side_parts(BS, bm), rear(BS, CS, bm, cm), underbody(BS), wiper(CS), badges(BS), extras(BS, CS), sunstrip(CS)):
        out.update(d)
    return out
