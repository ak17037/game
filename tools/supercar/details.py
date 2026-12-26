# Everything that is bolted to the body: lamps, grilles, ducts, aero, mirrors,
# exhausts, engine bay, wheel-arch liners and the floor.
from common import *
from panels import *


def quads(name, rows, matname, closed=False, flip=None):
    """surface through rows of points (game space)"""
    n = len(rows[0])
    vs = [tuple(p) for r in rows for p in r]
    fs = [[i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j] for i in range(len(rows) - 1) for j in range(n if closed else n - 1)]
    o = new_mesh(name, vs, fs, [matname])
    if flip:
        o.data.flip_normals()
    return o


def solid_loft(name, rings, matname, angle=0.7):
    n = len(rings[0])
    vs = [tuple(p) for r in rings for p in r]
    fs = [[i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j] for i in range(len(rings) - 1) for j in range(n)]
    fs += [list(range(n))[::-1], [len(vs) - n + k for k in range(n)]]
    return smooth_angle(fix_normals(new_mesh(name, vs, fs, [matname])), angle)


def box(name, size, at, matname, bev=0.004, rot=None):
    sx, sy, sz = (s / 2 for s in size)
    vs = [Vector((x * sx, y * sy, z * sz)) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]
    if rot is not None:
        vs = [rot @ v for v in vs]
    vs = [tuple(v + Vector(at)) for v in vs]
    fs = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]
    o = fix_normals(new_mesh(name, vs, fs, [matname]))
    if bev:
        bevel(o, bev, 2, 0.5)
    return smooth_angle(o, 0.7)


def lathe(name, prof, matname, axis='z', at=(0, 0, 0), segs=40, closed=False, mats=None, ids=None, angle=0.6):
    """prof: (radius, position along the axis)"""
    rows = []
    for k in range(segs):
        a = 2 * math.pi * k / segs
        c, s = math.cos(a), math.sin(a)
        rows.append([(at[0] + r * c, at[1] + r * s, at[2] + h) if axis == 'z' else (at[0] + h, at[1] + r * c, at[2] + r * s) if axis == 'x' else (at[0] + r * c, at[1] + h, at[2] + r * s) for r, h in prof])
    n = len(prof)
    vs = [p for r in rows for p in r]
    fs, fm = [], []
    for k in range(segs):
        for j in range(n if closed else n - 1):
            a, b = k * n + j, ((k + 1) % segs) * n + j
            a2, b2 = k * n + (j + 1) % n, ((k + 1) % segs) * n + (j + 1) % n
            fs.append([a, a2, b2, b])
            fm.append(ids[j] if ids else 0)
    o = new_mesh(name, vs, fs, mats or [matname], fm)
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(o.data)
    bm.free()
    return smooth_angle(o, angle)


def recess(name, master, surf, poly, frame, push, floor_mat, wall_mat, grow=0.004, w=(0.2, 0.95), scale=1.0, floor=True):
    """tunnel behind an opening: walls that start at the panel edge and a floor
    shaped like the panel that was cut out, moved inwards by push"""
    P = Vector(push)
    loop = [cast(surf, 'rear' if frame == 'front' and w[1] < 0 else frame, *p) for p in offset(poly, grow * 0.4)]
    loop = [h for h in loop if h]
    c = sum((h[0] for h in loop), Vector()) / len(loop)
    top = [h[0] - h[1] * 0.004 for h in loop]
    bot = [c + (h[0] - c) * scale + P for h in loop]
    walls = quads(name + '_walls', [top, bot], wall_mat, closed=True)
    # walls face the middle of the opening
    votes = sum(1 if p.normal.dot(B(*(c + P * 0.5)) - p.center) > 0 else -1 for p in walls.data.polygons)
    if votes < 0:
        walls.data.flip_normals()
    smooth_angle(walls, 0.8)
    out = [walls]
    if floor:
        f = boolean(half_shell(master, THICK, name), prism('c', offset(poly, grow), frame, *w), 'INTERSECT')
        finish(f, surf, mats=(floor_mat, floor_mat))
        bm = bmesh.new()
        bm.from_mesh(f.data)
        bmesh.ops.delete(bm, geom=[q for q in bm.faces if q.material_index], context='FACES')
        bm.to_mesh(f.data)
        bm.free()
        f.modifiers.new('d', 'DECIMATE').ratio = 0.3
        apply_mods(f)
        for v in f.data.vertices:
            g = G(v.co)
            v.co = B(*(c + (g - c) * scale + P))
        out.append(f)
    return out


def both(objs, name):
    """left-hand objects -> one object with the mirrored right-hand copies"""
    objs = [o for o in objs if o]
    return join(objs + [mirror(o) for o in objs], name)


def airfoil(chord, thick, camber, n=12):
    up, lo = [], []
    for i in range(n + 1):
        x = (1 - math.cos(math.pi * i / n)) / 2
        t = 5 * thick * chord * (0.2969 * math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4)
        c = -camber * chord * 4 * x * (1 - x)
        up.append((-x * chord, c + t))
        lo.append((-x * chord, c - t))
    return up + lo[-2:0:-1]


# ---------------------------------------------------------------------- front
def headlamps(BS, master):
    out = {}
    tunnel = recess('lamp', master, BS, HEADLAMP, 'top', (-0.012, -0.055, -0.045), 'M_HeadlightHousing', 'M_GlossBlack', scale=0.90)
    # daytime running light: a blade of light along the leading edge, hooked at the tip
    drl = catmull([(0.480, 2.330), (0.640, 2.283), (0.785, 2.158), (0.852, 1.985), (0.861, 1.875)], 9)
    led = [ribbon('drl', BS, drl, 'top', 0.0085, -0.010, 'M_Headlight')]
    guide = [ribbon('drlbase', BS, drl, 'top', 0.022, -0.0135, 'M_GlossBlack')]
    blink = [ribbon('ind', BS, catmull([(0.800, 2.052), (0.832, 1.965), (0.846, 1.885)], 6), 'top', 0.006, -0.016, 'M_Indicator')]
    # three projector modules
    mods = []
    for x, z, r in ((0.745, 2.118, 0.027), (0.663, 2.205, 0.025), (0.575, 2.262, 0.022)):
        p, n = cast(BS, 'top', x, z)
        c = p - n * 0.052 + Vector((0, -0.006, -0.012))
        d = Vector((0.10, 0.02, 1)).normalized()
        rot = d.to_track_quat('Z', 'Y').to_matrix()

        def put(o):
            for v in o.data.vertices:
                g = rot @ G(v.co) + c
                v.co = B(*g)
            return o
        mods.append(put(lathe('proj', [(r * 1.18, -0.03), (r * 1.24, 0.012), (r * 1.10, 0.018), (r * 1.0, 0.006)], 'M_Chrome', segs=28)))
        led.append(put(lathe('lens', [(r * 1.0, 0.006), (r * 0.90, 0.014), (r * 0.62, 0.021), (r * 0.30, 0.0245), (0.0005, 0.0255)], 'M_Headlight', segs=28)))
    out['HeadlampHousing'] = both(tunnel + guide + mods, 'HeadlampHousing')
    out['HeadlampLED'] = both(led, 'HeadlampLED')
    out['IndicatorFront'] = both(blink, 'IndicatorFront')
    return out


def plan_ring(BS, y, angles, centre=1.45):
    """points on the front of the body at height y, going round in plan"""
    pts = []
    for a in angles:
        d = Vector((math.sin(a), 0, math.cos(a)))
        o = Vector((0, y, centre)) + d * 3
        h = BS.cast(tuple(o), tuple(-d))
        pts.append((h[0], Vector((h[1].x, 0, h[1].z)).normalized()))
    return pts


def front_aero(BS, master):
    out = {}
    # splitter: a carbon blade around the chin that turns up into a dive plane
    ang = [math.radians(a) for a in np.linspace(0, 57, 26)]
    ring = plan_ring(BS, 0.150, ang)
    rings = []
    for i, (p, n) in enumerate(ring):
        t = i / (len(ring) - 1)
        lift = 0.055 * max(0, (t - 0.72) / 0.28) ** 2
        reach = 0.052 * (1 - 0.35 * t ** 4)
        y = 0.098 + lift
        e, f, g = p + n * reach, p + n * (reach - 0.012), p - n * 0.16
        rings.append([(e.x, y + 0.006, e.z), (f.x, y + 0.0125, f.z), (g.x, y + 0.016, g.z), (g.x, y, g.z), (f.x, y, f.z)])
    out['Splitter'] = both([solid_loft('Splitter', rings, 'M_CarbonFiber')], 'Splitter')
    # intakes
    parts = recess('ci', master, BS, CENTRE_INTAKE, 'front', (0, 0.01, -0.20), 'M_Grille', 'M_InteriorPlastic', w=(1.9, 2.9), scale=0.97)
    parts2 = recess('si', master, BS, SIDE_INTAKE, 'front', (-0.03, 0.0, -0.13), 'M_Grille', 'M_InteriorPlastic', w=(1.98, 2.9), scale=0.94)
    ci = [parts[0]]
    half = parts[1]
    out['FrontGrilles'] = join(ci + [half, mirror(half)] + parts2 + [mirror(o) for o in parts2], 'FrontGrilles')
    # carbon blades in the side intakes, and a canard outside them
    blades = []
    for k, (x0, x1, y0, y1) in enumerate(((0.655, 0.655, 0.172, 0.350), (0.770, 0.790, 0.172, 0.402))):
        rr = []
        for t in np.linspace(0, 1, 7):
            x, y = x0 + (x1 - x0) * t ** 1.4, y0 + (y1 - y0) * t
            h = cast(BS, 'front', x, y)
            z = h[0].z - 0.004
            rr.append([(x + 0.0045, y, z - 0.012), (x, y, z), (x - 0.0045, y, z - 0.012), (x - 0.012, y, z - 0.10), (x + 0.0, y, z - 0.10)])
        blades.append(solid_loft('blade', rr, 'M_CarbonFiber'))
    # slim wing across the side intake
    rr = []
    for x in np.linspace(0.560, 0.893, 12):
        y = 0.238 + 0.060 * ((x - 0.560) / 0.333) ** 1.3
        h = cast(BS, 'front', x, y)
        z = h[0].z - 0.006
        rr.append([(x, y, z), (x, y + 0.006, z - 0.012), (x, y + 0.010, z - 0.060), (x, y + 0.004, z - 0.060), (x, y - 0.004, z - 0.012)])
    blades.append(solid_loft('blade', rr, 'M_CarPaint'))
    out['IntakeBlades'] = both(blades, 'IntakeBlades')
    # nostrils in the hood: a ramp that rises to the back edge
    hv = recess('hv', master, BS, HOOD_VENT, 'top', (0, -0.075, 0.015), 'M_Grille', 'M_CarbonFiber', w=(0.4, 0.95), scale=0.96)
    slats = []
    for t in (0.33, 0.66):
        a, b = (0.120 + 0.010 * t, 1.735 - 0.150 * t), (0.400 + 0.025 * t, 1.640 - 0.150 * t)
        rows = [[], [], []]
        for s in np.linspace(0.02, 0.98, 9):
            x, z = a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s
            p, n = cast(BS, 'top', x, z)
            rows[0].append(p - n * 0.004)
            rows[1].append(p - n * 0.014 + Vector((0, 0, 0.022)))
            rows[2].append(p - n * 0.034 + Vector((0, 0, 0.042)))
        sl = quads('slat', rows, 'M_CarbonFiber')
        sl.modifiers.new('t', 'SOLIDIFY').thickness = 0.004
        slats.append(apply_mods(sl))
    lv = []
    for l in LOUVRES:
        lv += recess('lv', master, BS, l, 'top', (0, -0.030, 0.012), 'M_InteriorPlastic', 'M_InteriorPlastic', w=(0.55, 0.95), floor=False)
    out['HoodVents'] = both(hv + slats + lv, 'HoodVents')
    return out


# ----------------------------------------------------------------------- side
def side_parts(BS, master):
    out = {}
    # skirt blade
    rings = []
    for z in np.linspace(1.165, -0.735, 24):
        t = (1.165 - z) / 1.9
        ox = 0.985 + 0.040 * t
        y = 0.088
        kick = 0.060 * max(0, (t - 0.86) / 0.14) ** 1.6
        rings.append([(ox, y + 0.006 + kick, z), (ox - 0.012, y + 0.014 + kick * 0.8, z), (0.86, y + 0.030, z), (0.80, y + 0.030, z), (0.80, y, z), (ox - 0.012, y + kick * 0.8, z)])
    out['SkirtBlades'] = both([solid_loft('SkirtBlades', rings, 'M_CarbonFiber')], 'SkirtBlades')
    # duct behind the side intake
    rows = []
    for t in np.linspace(0, 1, 6):
        z = -0.375 - 0.30 * t
        inner = 0.752 - 0.10 * t
        outer = 0.990 - 0.035 * t
        yt, yb = 0.700 - 0.03 * t, 0.262 + 0.05 * t
        ring = rounded([(outer, yt), (inner, yt - 0.03), (inner, yb + 0.02), (outer - 0.015, yb)], 0.03, 3)
        rows.append([(x, y, z - (0.05 if t == 0 and x > 0.9 else 0) - (0.02 * (0.7 - y) if t == 0 else 0)) for x, y in ring])
    duct = quads('duct', rows, 'M_InteriorPlastic', closed=True)
    c = Vector((0.86, 0.48, -0.5))
    if sum(1 if p.normal.dot(B(*c) - p.center) > 0 else -1 for p in duct.data.polygons) < 0:
        duct.data.flip_normals()
    last = rows[-1]
    rad = new_mesh('rad', last, [list(range(len(last)))], ['M_Grille'])
    if G(rad.data.polygons[0].normal).z < 0:
        rad.data.flip_normals()
    vane = []
    for y in (0.40, 0.545):
        rr = [[(x, y + 0.004, -0.462 - 0.02 * (0.7 - y)), (x, y + 0.009, -0.49), (x, y + 0.012, -0.60), (x, y + 0.002, -0.60), (x, y - 0.002, -0.49)] for x in np.linspace(0.765 if y > 0.5 else 0.745, 0.985, 5)]
        vane.append(solid_loft('vane', rr, 'M_CarbonFiber'))
    out['SideDucts'] = both([duct, rad] + vane, 'SideDucts')
    out['FenderVents'] = both(recess('fv', master, BS, FENDER_VENT, 'side', (-0.055, 0.0, 0.030), 'M_Grille', 'M_CarbonFiber', w=(0.80, 1.2)), 'FenderVents')
    # mirrors on a slim carbon arm
    rot = Matrix.Rotation(0.10, 3, 'Y')
    c = Vector((1.012, 0.806, 0.670))
    rings = []
    for dz, sx, sy in ((0.105, 0.012, 0.008), (0.098, 0.040, 0.017), (0.075, 0.068, 0.027), (0.035, 0.088, 0.034), (-0.015, 0.097, 0.037), (-0.045, 0.097, 0.0365)):
        ring = []
        for k in range(28):
            a = 2 * math.pi * k / 28
            ca, sa = math.cos(a), math.sin(a)
            e = 0.62
            p = Vector((abs(ca) ** e * math.copysign(sx, ca), abs(sa) ** e * math.copysign(sy, sa) * (1.0 if sa > 0 else 0.86), dz))
            ring.append(tuple(rot @ p + c))
        rings.append(ring)
    pod = quads('pod', rings, 'M_CarPaint', closed=True)
    capv = new_mesh('podcap', rings[0], [list(range(28))], ['M_CarPaint'])
    pod = fix_normals(join([pod, capv], 'pod'))
    if sum(p.normal.dot(p.center - B(*c)) for p in pod.data.polygons) < 0:
        pod.data.flip_normals()
    inner = [tuple((rot @ Vector((0, 0, 0.010))) + c + (Vector(p) - c) * 0.90) for p in rings[-1]]
    lip = quads('lip', [rings[-1], inner], 'M_GlossBlack', closed=True)
    glass = new_mesh('mirrorglass', inner, [list(range(28))], ['M_Mirror'], smooth=False)
    for o in (lip, glass):
        if sum(G(p.normal).z for p in o.data.polygons) > 0:
            o.data.flip_normals()
    foot, n = cast(BS, 'top', 0.845, 0.72)
    arm = [[(foot.x + (0.965 - foot.x) * t, foot.y - 0.01 + (0.790 - foot.y + 0.01) * t ** 0.8, 0.735 - 0.02 * t + dz) for dz, _ in ((0.030, 0), (0.0, 1), (-0.030, 0), (0.0, -1))] for t in np.linspace(0, 1, 7)]
    arm = [[(r[0][0], r[0][1], r[0][2]), (r[1][0] - 0.004, r[1][1] + 0.006, r[1][2]), (r[2][0], r[2][1], r[2][2]), (r[3][0] + 0.004, r[3][1] - 0.006, r[3][2])] for r in arm]
    out['Mirrors'] = both([pod, lip, glass, solid_loft('arm', arm, 'M_CarbonFiber', 1.2)], 'Mirrors')
    # flush door handle, wiper
    out['DoorHandles'] = both([ribbon('handle', BS, [(-0.055 - 0.019 * i, 0.655) for i in range(8)], 'side', 0.017, 0.0022, 'M_GlossBlack')], 'DoorHandles')
    return out


def wiper(CS):
    line = [(-0.05 + 0.40 * t, 1.215 - 0.31 * t - 0.03 * math.sin(math.pi * t)) for t in np.linspace(0, 1, 12)]
    hits = [cast(CS, 'top', *p) for p in line]
    arm = tube('arm', [tuple(p + n * 0.012) for p, n in hits], 0.0045, 'M_GlossBlack', 6)
    blade = tube('blade', [tuple(p + n * 0.004) for p, n in hits[3:]], 0.0035, 'M_TyreRubber', 5)
    return {'Wiper': join([arm, blade], 'Wiper')}


def lettering(name, text, size, place, matname, extrude=0.0012, spacing=1.0):
    """raised letters; place(x, y, h) maps the text plane to game space"""
    cu = bpy.data.curves.new(name, 'FONT')
    cu.body, cu.size, cu.extrude, cu.align_x, cu.align_y, cu.space_character = text, size, extrude, 'CENTER', 'CENTER', spacing
    cu.resolution_u = 2
    t = link(bpy.data.objects.new(name, cu))
    me = bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(t, do_unlink=True)
    o = link(bpy.data.objects.new(name, me))
    for v in me.vertices:
        v.co = B(*place(v.co.x, v.co.y, v.co.z))
    me.materials.clear()
    me.materials.append(mat(matname))
    return fix_normals(o)


def badges(BS):
    """model name on the tail, wing emblem on the nose, race number panels on the doors"""
    out = {}

    def tail(x, y, h):
        p, n = cast(BS, 'rear', -x, 0.868 + y - 0.0)
        return tuple(p + n * (0.0012 + h))
    parts = []
    try:
        parts.append(lettering('name', 'HORIZON', 0.034, tail, 'M_Chrome', 0.0010, 1.35))
    except TypeError:
        print('  tail lettering does not fit')
    c, n = cast(BS, 'top', 0.0, 2.43)
    side = Vector((1, 0, 0))
    fwd = side.cross(n).normalized() * -1
    if fwd.z < 0:
        fwd = -fwd
    # emblem: a rising chevron over a bar inside a slim oval
    ov = [(0.040 * math.cos(a), 0.024 * math.sin(a)) for a in (2 * math.pi * k / 40 for k in range(40))]

    def lay(poly, h, matname, name):
        k = len(poly)
        vs = [tuple(c + side * x + fwd * y + n * h) for x, y in poly] + [tuple(c + side * x + fwd * y - n * 0.004) for x, y in poly]
        o = fix_normals(new_mesh(name, vs, [list(range(k)), *[[i, i + k, (i + 1) % k + k, (i + 1) % k] for i in range(k)]], [matname], smooth=False))
        if G(o.data.polygons[0].normal).dot(n) < 0:
            o.data.flip_normals()
        return o
    parts += [lay(ov, 0.0026, 'M_Chrome', 'oval'), lay([(x * 0.88, y * 0.82) for x, y in ov], 0.0032, 'M_GlossBlack', 'ovalin'),
              lay([(-0.024, -0.003), (0.0, 0.0135), (0.024, -0.003), (0.024, -0.0075), (0.0, 0.0075), (-0.024, -0.0075)], 0.0040, 'M_Chrome', 'chev'), lay([(-0.017, -0.0105), (0.017, -0.0105), (0.015, -0.0135), (-0.015, -0.0135)], 0.0040, 'M_Chrome', 'bar')]
    out['Badges'] = join(parts, 'Badges')
    plates = []
    for sg in (1, -1):
        c0, h0 = (0.40, 0.445), 0.105
        vs, uv, fs = [], [], []
        N, M = 13, 10
        for j in range(M):
            for i in range(N):
                u, v = i / (N - 1), j / (M - 1)
                p, nn = cast(BS, 'side', c0[0] + (u - 0.5) * 0.30, c0[1] + (v - 0.5) * 2 * h0)
                q = p + nn * 0.0016
                vs.append((q.x * sg, q.y, q.z))
                uv.append(((1 - u) if sg > 0 else u, v))
        for j in range(M - 1):
            for i in range(N - 1):
                fs.append([j * N + i, j * N + i + 1, (j + 1) * N + i + 1, (j + 1) * N + i])
        o = new_mesh('plate', vs, fs, ['M_Number'])
        l = o.data.uv_layers.new(name='UVMap')
        for lp in o.data.loops:
            l.data[lp.index].uv = uv[lp.vertex_index]
        if sum(G(p.normal).x for p in o.data.polygons) * sg < 0:
            o.data.flip_normals()
        plates.append(o)
    out['NumberPanels'] = join(plates, 'NumberPanels')
    return out


# ----------------------------------------------------------------------- rear
def rear_parts(BS, CS, master, cmaster):
    out = {}
    m = recess('rm', master, BS, REAR_MESH, 'front', (0, 0, 0.055), 'M_Grille', 'M_GlossBlack', w=(-2.6, -1.84), scale=0.985)
    out['RearGrille'] = join([m[0], m[1], mirror(m[1])], 'RearGrille')
    # lamp: one line of light across the tail that drops at both ends
    line = catmull([(0.0, 0.800), (0.30, 0.787), (0.60, 0.755), (0.752, 0.728), (0.794, 0.700), (0.784, 0.640), (0.745, 0.585)], 9)
    line = [(-0.001, 0.800)] + line[1:]
    out['TaillightHousing'] = both([ribbon('th', BS, line, 'rear', 0.058, -0.028, 'M_GlossBlack')], 'TaillightHousing')
    out['Taillight'] = both([ribbon('tl', BS, line, 'rear', 0.017, -0.020, 'M_Taillight')], 'Taillight')
    up = [(x, y + 0.0185) for x, y in catmull([(0.17, 0.795), (0.40, 0.779), (0.60, 0.755)], 8)]
    low = [(x, y - 0.0185) for x, y in catmull([(0.17, 0.795), (0.40, 0.779), (0.60, 0.755)], 8)]
    out['BrakeLight'] = both([ribbon('bl', BS, up, 'rear', 0.012, -0.022, 'M_BrakeLight'), ribbon('bl', BS, low, 'rear', 0.012, -0.022, 'M_BrakeLight')], 'BrakeLight')
    out['IndicatorRear'] = both([ribbon('ir', BS, catmull([(0.765, 0.695), (0.757, 0.645), (0.722, 0.592)], 6), 'rear', 0.007, -0.023, 'M_Indicator')], 'IndicatorRear')
    # high, central exhausts
    z0 = cast(BS, 'rear', 0.105, 0.625)[0].z
    pipe = lathe('pipe', [(0.055, 0.16), (0.057, -0.018), (0.0545, -0.026), (0.0505, -0.022), (0.049, 0.10), (0.049, 0.16)], 'M_Exhaust', at=(0.105, 0.625, z0), segs=44)
    plug = lathe('plug', [(0.050, 0.095), (0.0005, 0.095)], 'M_InteriorPlastic', at=(0.105, 0.625, z0), segs=24)
    bez = lathe('bez', [(0.074, 0.050), (0.074, 0.010), (0.069, 0.004), (0.062, 0.010), (0.062, 0.050)], 'M_CarbonFiber', at=(0.105, 0.625, z0), segs=44)
    out['Exhausts'] = both([pipe, plug, bez], 'Exhausts')
    # diffuser: ramp, side walls and strakes
    zs = np.linspace(-1.46, -1.985, 10)
    ramp = lambda z: 0.108 + 0.262 * ((-1.46 - z) / 0.525) ** 1.3
    bow = lambda x: 0.055 * (1 - (x / 0.68) ** 2)
    rows = [[(x, ramp(z), z - bow(x) * (-1.46 - z) / 0.525) for x in np.linspace(-0.68, 0.68, 15)] for z in zs]
    top = quads('diff', rows, 'M_CarbonFiber')
    if sum(G(p.normal).y for p in top.data.polygons) > 0:
        top.data.flip_normals()
    top.modifiers.new('t', 'SOLIDIFY').thickness = 0.008
    diff = [apply_mods(top)]
    for x in (0.115, 0.285, 0.455, 0.625, 0.685):
        outer = x > 0.68
        e = -1.985 - bow(x)
        low = 0.150 + 0.05 * (x / 0.68)
        prof = [(z - bow(x) * (-1.46 - z) / 0.525, ramp(z) + 0.004) for z in zs] + [(e - 0.018, 0.345), (e - 0.004, 0.255), (e + 0.075, low), (e + 0.20, 0.112 if not outer else 0.106), (-1.52, 0.100)]
        t = 0.004
        for sg in (1, -1):
            a = [(sg * (x + t), y, z) for z, y in prof]
            b = [(sg * (x - t), y, z) for z, y in prof]
            n = len(a)
            o = fix_normals(new_mesh('strake', a + b, [list(range(n)), list(range(n, 2 * n))[::-1]] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)], ['M_CarbonFiber'], smooth=False))
            diff.append(smooth_angle(o, 0.5))
    dc = recess('dc', master, BS, DIFFUSER_CUT, 'front', (0, 0.0, 0.060), 'M_InteriorPlastic', 'M_InteriorPlastic', w=(-2.6, -1.70))
    diff += [dc[0], dc[1], mirror(dc[1])]
    rl = lathe('rain', [(0.0005, -0.012), (0.020, -0.010), (0.024, 0.0), (0.024, 0.03)], 'M_BrakeLight', at=(0, 0.262, -2.030), segs=6)
    diff.append(box('rainmount', (0.05, 0.12, 0.05), (0, 0.300, -1.995), 'M_CarbonFiber', 0.006))
    out['Diffuser'] = join(diff, 'Diffuser')
    out['RainLight'] = join([rl], 'RainLight')
    # wing
    hinge = Vector((0, 0.962, -1.705))
    rings = []
    for x in np.linspace(-0.79, 0.79, 27):
        u = abs(x) / 0.79
        ch = 0.265 - 0.055 * u ** 2.5
        sweep = -0.045 * u ** 2
        drop = -0.040 * max(0, (u - 0.80) / 0.20) ** 2
        aoa = 0.13
        ca, sa = math.cos(aoa), math.sin(aoa)
        rings.append([(x, hinge.y + (y * ca - z * sa) + drop, hinge.z + (z * ca + y * sa) + sweep) for z, y in airfoil(ch, 0.075, 0.040)])
    w = [solid_loft('wing', rings, 'M_CarbonFiber', 0.9)]
    gx = np.linspace(-0.74, 0.74, 21)
    gur = []
    for x in gx:
        u = abs(x) / 0.79
        ch = 0.265 - 0.055 * u ** 2.5
        z = hinge.z - ch * math.cos(0.13) - 0.045 * u ** 2
        y = hinge.y + ch * math.sin(0.13) - 0.040 * max(0, (u - 0.80) / 0.20) ** 2
        gur.append([(x, y - 0.002, z + 0.002), (x, y + 0.009, z + 0.0005), (x, y + 0.009, z - 0.0015), (x, y - 0.002, z - 0.002)])
    w.append(solid_loft('gurney', gur, 'M_CarbonFiber', 0.5))
    out['Spoiler'] = join(w, 'Spoiler')
    st = []
    for x in (0.36,):
        foot = cast(BS, 'top', x, -1.74)[0].y - 0.02
        prof = [(-1.680, foot), (-1.712, 0.925), (-1.738, 0.960), (-1.810, 0.966), (-1.800, 0.915), (-1.790, foot)]
        a, b = [(x + 0.006, y, z) for z, y in prof], [(x - 0.006, y, z) for z, y in prof]
        n = len(a)
        st.append(smooth_angle(fix_normals(new_mesh('strut', a + b, [list(range(n)), list(range(n, 2 * n))[::-1]] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)], ['M_GlossBlack'], smooth=False)), 0.5))
    out['SpoilerStruts'] = both(st, 'SpoilerStruts')
    out['_hinge'] = hinge
    # engine window: glass, louvres above it, the engine below
    eg = recess('eg', cmaster, CS, ENGINE_GLASS, 'top', (0, -0.030, 0), 'M_Glass', 'M_GlossBlack', w=(0.7, 1.4))
    out['EngineGlass'] = join([eg[1], mirror(eg[1])], 'EngineGlass')
    lou = [eg[0]]
    for z in np.linspace(-0.80, -1.38, 5):
        hw = 0.262 - (0.262 - 0.170) * (-0.69 - z) / 0.79 + 0.004
        xs = np.linspace(-hw, hw, 11)
        P = [cast(CS, 'top', x, z) for x in xs]
        rr = [[p + n * 0.010 + Vector((0, 0, 0.030)), p + n * 0.0135 + Vector((0, 0, 0.004)), p + n * 0.002 + Vector((0, 0, -0.050)), p - n * 0.003 + Vector((0, 0, -0.050)), p + n * 0.008 + Vector((0, 0, 0.004))] for p, n in P]
        lou.append(solid_loft('louvre', rr, 'M_GlossBlack', 0.8))
    out['EngineLouvres'] = join(lou, 'EngineLouvres')
    eng = [box('block', (0.50, 0.22, 0.74), (0, 0.66, -1.06), 'M_InteriorPlastic', 0.02)]
    for s in (1, -1):
        eng.append(box('plenum', (0.150, 0.085, 0.62), (s * 0.105, 0.835, -1.04), 'M_CarPaint', 0.022, Matrix.Rotation(-0.25 * s, 3, 'Z')))
        eng.append(box('cam', (0.10, 0.06, 0.66), (s * 0.235, 0.760, -1.05), 'M_BrakeCaliper', 0.014, Matrix.Rotation(-0.5 * s, 3, 'Z')))
        for k in range(6):
            z = -0.80 - k * 0.098
            eng.append(tube('runner', catmull([(s * 0.09, 0.86, z), (s * 0.17, 0.865, z), (s * 0.235, 0.80, z)], 5), 0.017, 'M_Alloy', 10))
        eng.append(tube('brace', [(s * 0.30, 0.84, -0.72), (s * 0.02, 0.885, -1.06), (s * 0.24, 0.80, -1.44)], 0.011, 'M_CarbonFiber', 8))
    out['Engine'] = join(eng, 'Engine')
    return out


def underbody(BS):
    out = {}
    liners = []
    for z, x0 in ((ZF, 0.70), (ZR, 0.60)):
        r = ARCH + 0.003
        prof = []
        a0, a1 = math.radians(-34), math.radians(214)
        rows = [[], [], []]
        for k in range(37):
            a = a0 + (a1 - a0) * k / 36
            y, zz = R + r * math.sin(a), z + r * math.cos(a)
            h = BS.cast((1.6, max(0.135, y), zz), (-1, 0, 0))
            xo = (h[0].x if h else 0.96) - 0.010
            rows[0].append((min(xo, 0.995), y, zz))
            rows[1].append((x0, y, zz))
            rows[2].append((x0, R, z))
        o = quads('liner', rows, 'M_InteriorPlastic')
        if sum(1 if p.normal.dot(B(0.95, R, z) - p.center) > 0 else -1 for p in o.data.polygons) < 0:
            o.data.flip_normals()
        liners.append(smooth_angle(o, 0.7))
    out['ArchLiners'] = both(liners, 'ArchLiners')
    fl = []
    y = 0.108
    for x0, x1, z0, z1 in ((-0.70, 0.70, 2.30, -1.52), (0.70, 0.87, 1.16, -0.735), (-0.87, -0.70, 1.16, -0.735)):
        fl.append(new_mesh('floor', [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], [[0, 1, 2, 3]], ['M_InteriorPlastic'], smooth=False))
    for o in fl:
        if G(o.data.polygons[0].normal).y > 0:
            o.data.flip_normals()
        o.modifiers.new('t', 'SOLIDIFY').thickness = 0.01
        apply_mods(o)
    out['Floor'] = join(fl, 'Floor')
    return out


def build(BS, CS, bmaster, cmaster):
    out = {}
    for d in (headlamps(BS, bmaster), front_aero(BS, bmaster), side_parts(BS, bmaster), rear_parts(BS, CS, bmaster, cmaster), underbody(BS), wiper(CS), badges(BS)):
        out.update(d)
    return out
