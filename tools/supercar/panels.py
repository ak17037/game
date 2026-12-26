# Cuts the master surfaces into panels. Everything is cut on the left half and
# mirrored, so the car is exactly symmetrical.
from common import *
import body as cage

THICK = 0.013
DEBUG = False
GAP = 0.0045


def cast(surf, frame, u, v):
    """project a drawn point onto the surface; returns (point, normal) or None"""
    if frame == 'side':
        return surf.cast((1.6, v, u), (-1, 0, 0))
    if frame == 'top':
        return surf.cast((u, 1.8, v), (0, -1, 0))
    if frame == 'front':
        return surf.cast((u, v, 4.0), (0, 0, -1))
    return surf.cast((u, v, -4.0), (0, 0, 1))  # rear


def ribbon(name, surf, line, frame, width, lift, matname, closed=False):
    """strip that follows a drawn line on the surface (seals, gap backing, LEDs)"""
    hits = [cast(surf, frame, *p) for p in line]
    # nothing hangs into the wheel arches
    hits = [None if h and abs(h[0].x) > 0.84 and any(math.hypot(h[0].z - z, h[0].y - R) < ARCH + 0.012 for z in (ZF, ZR)) else h for h in hits]
    runs, cur = [], []
    for h in hits:
        if h and (not cur or (h[0] - cur[-1][0]).length < 0.12):
            cur.append(h)
        else:
            if len(cur) > 1:
                runs.append(cur)
            cur = [h] if h else []
    if len(cur) > 1:
        runs.append(cur)
    if closed and len(runs) == 1 and all(hits):
        runs[0].append(runs[0][0])
    vs, fs = [], []
    for run in runs:
        b = len(vs)
        for i, (p, n) in enumerate(run):
            t = (run[min(i + 1, len(run) - 1)][0] - run[max(i - 1, 0)][0]).normalized()
            s = t.cross(n).normalized() * width / 2
            c = p + n * lift
            vs += [tuple(c - s), tuple(c + s)]
        for i in range(len(run) - 1):
            fs.append([b + 2 * i, b + 2 * i + 1, b + 2 * i + 3, b + 2 * i + 2])
    if not fs:
        return None
    o = new_mesh(name, vs, fs, [matname])
    # face outwards
    me = o.data
    flip = 0
    for p in me.polygons:
        _, n, _ = surf.nearest(p.center)
        flip += 1 if n.dot(p.normal) < 0 else -1
    if flip > 0:
        me.flip_normals()
    return o


def half_shell(master, thick, name):
    o = copy_obj(master, name)
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(1, 0, 0), clear_inner=True, dist=1e-5)
    bm.to_mesh(o.data)
    bm.free()
    m = o.modifiers.new('t', 'SOLIDIFY')
    m.thickness, m.offset, m.use_even_offset = thick, -1, True
    return apply_mods(o)


def islands(o):
    """split into connected pieces"""
    activate(o)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.separate(type='LOOSE')
    bpy.ops.object.mode_set(mode='OBJECT')
    out = [p for p in bpy.context.selected_objects]
    keep = []
    for p in out:
        if len(p.data.polygons) < 24 and max(p.dimensions) < 0.03:
            bpy.data.objects.remove(p, do_unlink=True)
        else:
            keep.append(p)
    return keep


def nearest_piece(pieces, point):
    best = None
    for p in pieces:
        ok, loc, n, i = p.closest_point_on_mesh(B(*point))
        d = (loc - B(*point)).length
        if best is None or d < best[0]:
            best = (d, p)
    return best[1]


def finish(o, surf, keep_inner=False, ratio=None, mats=('M_CarPaint',), edge='M_InteriorPlastic'):
    """drop faces nobody can see, thin the mesh out, restore perfect shading"""
    o.data.materials.clear()
    for m in (*mats, edge)[:2] if len(mats) == 1 else mats:
        o.data.materials.append(mat(m))
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-5)
    bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=2e-5)
    kill, outer = [], []
    for f in bm.faces:
        c = f.calc_center_median()
        loc, n, d = surf.nearest(c)
        dot = n.dot(f.normal)
        if abs(c.x) < 2e-5 and abs(f.normal.x) > 0.9:
            kill.append(f)  # the cut along the centre plane
        elif d > THICK * 0.55 and dot < -0.6 and not keep_inner:
            kill.append(f)
        elif d < 0.0012 and dot > 0.6:
            f.material_index = 0
        else:
            f.material_index = 1
        f.smooth = True
    bmesh.ops.delete(bm, geom=kill, context='FACES')
    bm.to_mesh(o.data)
    bm.free()
    if ratio:
        m = o.modifiers.new('d', 'DECIMATE')
        m.ratio, m.use_collapse_triangulate = ratio, True
        apply_mods(o)
    return o


def whole(o, surf):
    """mirror a half panel; pieces that touch the centre plane are welded into one"""
    touches = min(v.co.x for v in o.data.vertices) < 1e-4
    m = mirror(o)
    if not touches:
        for ob in (o, m):
            shade_from(ob, surf)
        return [o, m]
    name = o.name
    j = join([o, m], name)
    bm = bmesh.new()
    bm.from_mesh(j.data)
    seam = [v for v in bm.verts if abs(v.co.x) < 1e-4]
    bmesh.ops.remove_doubles(bm, verts=seam, dist=1e-4)
    bm.to_mesh(j.data)
    bm.free()
    shade_from(j, surf)
    return [j]


# ----------------------------------------------------------------- drawings
def arch_poly(z, r=ARCH, n=72):
    return [(z + r * math.cos(2 * math.pi * i / n), R + r * math.sin(2 * math.pi * i / n)) for i in range(n)]


HEADLAMP = rounded([(0.455, 2.345), (0.640, 2.300), (0.800, 2.170), (0.872, 1.985), (0.868, 1.840), (0.822, 1.900), (0.752, 2.055), (0.610, 2.205), (0.450, 2.290)],
                   [0.012, 0.10, 0.10, 0.10, 0.008, 0.08, 0.10, 0.10, 0.012], 5)
HOOD_VENT = rounded([(0.120, 1.735), (0.400, 1.640), (0.425, 1.490), (0.130, 1.585)], [0.02, 0.03, 0.02, 0.02], 5)
LOUVRES = [rounded([(0.728, z + 0.016), (0.884, z - 0.014), (0.884, z - 0.044), (0.728, z - 0.016)], 0.010, 4) for z in (1.715, 1.640, 1.565, 1.490)]
CENTRE_INTAKE = rounded([(-0.40, 0.318), (0.0, 0.300), (0.40, 0.318), (0.505, 0.168), (-0.505, 0.168)], [0.03, 0.2, 0.03, 0.03, 0.03], 6)
SIDE_INTAKE = rounded([(0.498, 0.325), (0.690, 0.362), (0.862, 0.440), (0.908, 0.372), (0.895, 0.205), (0.858, 0.168), (0.592, 0.168)], [0.025, 0.06, 0.03, 0.05, 0.04, 0.03, 0.03], 5)
FENDER_VENT = rounded([(1.150, 0.622), (1.085, 0.640), (1.030, 0.450), (1.062, 0.262), (1.108, 0.262), (1.085, 0.450)], [0.012, 0.012, 0.09, 0.01, 0.01, 0.07], 5)
REAR_MESH = rounded([(0.0, 0.838), (0.760, 0.782), (0.830, 0.715), (0.800, 0.600), (0.680, 0.478), (-0.680, 0.478), (-0.800, 0.600), (-0.830, 0.715), (-0.760, 0.782)], [0.3, 0.03, 0.04, 0.10, 0.06, 0.06, 0.10, 0.04, 0.03], 5)
DIFFUSER_CUT = rounded([(-0.700, 0.405), (0.700, 0.405), (0.775, 0.25), (-0.775, 0.25)], [0.04, 0.04, 0, 0], 5)
HOOD = [(-0.02, 2.300)] + catmull([(0.0, 2.300), (0.25, 2.275), (0.42, 2.215), (0.535, 2.09), (0.585, 1.90), (0.600, 1.60), (0.612, 1.30), (0.600, 1.02), (0.50, 0.85), (0.25, 0.75), (0.0, 0.72)], 8) + [(-0.02, 0.72)]
DOOR = rounded([(0.985, 0.197), (-0.275, 0.197), (-0.330, 0.45), (-0.355, 0.66), (-0.300, 0.95), (0.55, 0.95), (0.800, 0.735), (0.935, 0.560)], [0.05, 0.04, 0.10, 0.10, 0.02, 0.02, 0.10, 0.14], 7)
CLAM = [(-0.02, -0.42)] + catmull([(0.0, -0.42), (0.40, -0.44), (0.56, -0.52), (0.615, -0.80), (0.635, -1.20), (0.620, -1.55), (0.560, -1.735), (0.30, -1.785), (0.0, -1.80)], 8) + [(-0.02, -1.80)]
FUEL = [(-0.655 + 0.062 * math.cos(2 * math.pi * i / 40), 0.735 + 0.062 * math.sin(2 * math.pi * i / 40)) for i in range(40)]

SCREEN = catmull([(0.0, 0.135), (0.22, 0.142), (0.385, 0.172), (0.462, 0.260), (0.505, 0.55), (0.572, 0.90), (0.60, 1.08), (0.45, 1.6)], 8) + [(0.0, 1.6)]
SIDE_GLASS = rounded([(0.845, 0.700), (0.660, 0.885), (0.440, 0.992), (0.150, 1.046), (-0.120, 1.058), (-0.330, 1.038), (-0.455, 0.965), (-0.420, 0.70)], [0.01, 0.10, 0.14, 0.14, 0.14, 0.07, 0.05, 0.01], 7)
COVER_LINE = catmull([(-0.500, 0.55), (-0.515, 0.80), (-0.545, 0.98), (-0.575, 1.06), (-0.60, 1.30)], 8)
ROOF = [(-0.02, 0.098)] + catmull([(0.0, 0.098), (0.22, 0.104), (0.345, 0.126), (0.398, 0.060), (0.415, -0.08), (0.410, -0.25), (0.375, -0.43), (0.30, -0.500), (0.0, -0.515)], 8) + [(-0.02, -0.515)]
ENGINE_GLASS = rounded([(-0.262, -0.690), (0.262, -0.690), (0.170, -1.480), (-0.170, -1.480)], [0.05, 0.05, 0.05, 0.05], 6)


def build():
    parts = {}
    bmaster = subsurf(cage.body_cage(), 3)
    cmaster = subsurf(cage.canopy_cage(), 3)
    BS, CS = Surface(bmaster), Surface(cmaster)
    seams = []

    # ------------------------------------------------------- lower body
    b = half_shell(bmaster, THICK, 'lower')
    cut = lambda poly, frame, w0, w1: boolean(b, prism('c', poly, frame, w0, w1))
    line = lambda pts, frame, w0, w1, closed=False: boolean(b, groove('g', pts, frame, w0, w1, GAP, closed))
    # cabin opening: exactly where the canopy meets the body
    solid = copy_obj(cmaster, 'solid')
    bm = bmesh.new()
    bm.from_mesh(solid.data)
    bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=0)
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(solid.data)
    bm.free()
    boolean(b, solid, keep=True)
    for z in (ZF, ZR):
        cut(arch_poly(z), 'side', 0.86 if z > 0 else 0.84, 1.3)
    # lamps and openings
    lens = boolean(copy_obj(b, 'lens'), prism('c', offset(HEADLAMP, -0.0025), 'top', 0.2, 0.95), 'INTERSECT')
    cut(HEADLAMP, 'top', 0.2, 0.95)
    cut(HOOD_VENT, 'top', 0.4, 0.95)
    for l in LOUVRES:
        cut(l, 'top', 0.55, 0.95)
    cut(CENTRE_INTAKE, 'front', 1.9, 2.9)
    cut(SIDE_INTAKE, 'front', 1.98, 2.9)
    cut(REAR_MESH, 'front', -2.6, -1.84)
    cut(DIFFUSER_CUT, 'front', -2.6, -1.70)
    cut(FENDER_VENT, 'side', 0.80, 1.2)
    # shut lines
    for pts, frame, w0, w1, closed in (
        (HOOD, 'top', 0.42, 0.95, False),
        ([(0.452, 2.318), (0.440, 2.205)], 'top', 0.3, 0.95, False),
        ([(0.855, 1.868), (0.92, 1.845), (1.06, 1.795)], 'top', 0.50, 0.95, False),
        (DOOR, 'side', 0.55, 1.2, True),
        ([(1.35, 0.197), (0.5, 0.197), (-0.95, 0.197)], 'side', 0.70, 1.2, False),
        (CLAM, 'top', 0.70, 0.98, False),
        (FUEL, 'side', 0.85, 1.2, True),
        (catmull([(-1.44, 0.575), (-1.62, 0.600), (-1.80, 0.640), (-2.1, 0.735)], 6), 'side', 0.70, 1.2, False),
    ):
        line(pts, frame, w0, w1, closed)
        dense = catmull(pts, 6, closed) if len(pts) < 12 else pts
        seams.append(ribbon('seam', BS, dense, frame, 0.022, -0.012, 'M_InteriorPlastic', closed))
    pieces = islands(b)
    seeds = {
        'Hood': (0.10, 0.62, 2.0), 'FrontBumper': (0.0, 0.34, 2.56), 'FrontFender': (0.70, 0.70, 1.45), 'Door': (0.88, 0.50, 0.5),
        'SideSkirt': (0.95, 0.16, 0.2), 'RearFender': (1.01, 0.70, -0.9), 'EngineClam': (0.45, 0.82, -1.2), 'RearBumper': (0.93, 0.50, -1.75),
        'FuelFlap': (1.01, 0.735, -0.655),
    }
    if DEBUG:
        for o in pieces:
            print('  piece', [round(v, 2) for v in o.dimensions], len(o.data.polygons))
    named = {}
    for name, p in seeds.items():
        o = nearest_piece(pieces, p)
        named.setdefault(o, name)
    for o in pieces:
        if o not in named:
            c = G(sum((Vector(v) for v in o.bound_box), Vector()) / 8)
            print('  extra piece', [round(v, 3) for v in c], [round(v, 3) for v in o.dimensions], len(o.data.polygons))
            bpy.data.objects.remove(o, do_unlink=True)
    for o, name in named.items():
        o.name = o.data.name = name
        mats = ('M_CarbonFiber', 'M_InteriorPlastic') if name == 'SideSkirt' else ('M_CarPaint', 'M_CarPaint')
        finish(o, BS, ratio=0.42, mats=mats)
        parts[name] = whole(o, BS)
    lens.name = 'HeadlampLens'
    finish(lens, BS, mats=('M_Glass', 'M_Glass'))
    parts['HeadlampLens'] = whole(lens, BS)

    # ------------------------------------------------------- canopy
    c = half_shell(cmaster, 0.016, 'canopy')
    # nothing below the body surface is ever seen: trim it off just under the seal
    boolean(c, prism('c', [(-1, 2.0), (1, 2.0), (1, -2.4), (-1, -2.4)], 'top', 0.0, 0.685))
    glass_f = boolean(copy_obj(c, 'Windshield'), prism('c', offset(SCREEN + [(-x, z) for x, z in reversed(SCREEN[1:-1])], -0.002), 'top', 0.2, 1.4), 'INTERSECT')
    glass_s = boolean(copy_obj(c, 'SideWindow'), prism('c', offset(SIDE_GLASS, -0.002), 'side', 0.2, 1.2), 'INTERSECT')
    boolean(c, prism('c', SCREEN + [(-x, z) for x, z in reversed(SCREEN[1:-1])], 'top', 0.2, 1.4))
    boolean(c, prism('c', SIDE_GLASS, 'side', 0.2, 1.2))
    boolean(c, prism('c', ENGINE_GLASS, 'top', 0.7, 1.4))
    boolean(c, groove('g', COVER_LINE, 'side', -0.1, 1.2, GAP))
    boolean(c, groove('g', ROOF, 'top', 0.95, 1.4, GAP))
    for pts, frame in ((COVER_LINE, 'side'), (ROOF, 'top')):
        seams.append(ribbon('seam', CS, pts, frame, 0.022, -0.012, 'M_InteriorPlastic'))
    pieces = islands(c)
    named = {}
    for name, p in {'RoofPanel': (0, 1.135, 0.0), 'CanopyFrame': (0.46, 1.07, 0.1), 'EngineCover': (0.45, 0.95, -0.9)}.items():
        named.setdefault(nearest_piece(pieces, p), name)
    for o in pieces:
        if o not in named:
            print('  extra canopy piece', [round(v, 3) for v in o.dimensions], len(o.data.polygons))
            bpy.data.objects.remove(o, do_unlink=True)
    for o, name in named.items():
        o.name = o.data.name = name
        mats = {'RoofPanel': ('M_CarbonFiber', 'M_InteriorPlastic'), 'CanopyFrame': ('M_GlossBlack', 'M_InteriorPlastic'), 'EngineCover': ('M_CarPaint', 'M_CarPaint')}[name]
        finish(o, CS, keep_inner=name != 'EngineCover', ratio=0.5, mats=mats)
        parts[name] = whole(o, CS)
    for o in (glass_f, glass_s):
        finish(o, CS, ratio=0.5, mats=('M_Glass', 'M_Glass'))
        parts[o.name] = whole(o, CS)
    # rubber seal where the canopy meets the body
    seams.append(seal(BS, CS))
    bpy.data.objects.remove(solid, do_unlink=True)
    seams = [s for s in seams if s]
    seams += [mirror(s) for s in seams]
    parts['Seals'] = [join(seams, 'Seals')]
    for o in (bmaster, cmaster):
        o.hide_render = o.hide_viewport = True
    return parts, BS, CS, bmaster, cmaster


def offset(poly, d):
    """grow (d > 0) or shrink a closed polygon"""
    s = 1 if area(poly) > 0 else -1
    out, n = [], len(poly)
    for i in range(n):
        a, p, b = np.array(poly[i - 1]), np.array(poly[i]), np.array(poly[(i + 1) % n])
        t1, t2 = p - a, b - p
        t1, t2 = t1 / (np.linalg.norm(t1) + 1e-12), t2 / (np.linalg.norm(t2) + 1e-12)
        n1, n2 = np.array([t1[1], -t1[0]]), np.array([t2[1], -t2[0]])
        m = n1 + n2
        m = m / (np.linalg.norm(m) + 1e-12)
        out.append(tuple(p + m * d * s / max(0.4, m @ n1)))
    return out


def belt_line(BS, CS):
    """where the canopy enters the body: left half, nose to tail"""
    def above(x, z):
        c, b = cast(CS, 'top', x, z), cast(BS, 'top', x, z)
        return bool(c and b and c[0].y > b[0].y)

    def solve(f, inside, outside):
        for _ in range(26):
            m = (inside + outside) / 2
            inside, outside = (m, outside) if f(m) else (inside, m)
        return inside
    pts = [(x, solve(lambda z: above(x, z), 0.6, 1.5)) for x in np.linspace(0, 0.30, 14)]
    zs = np.linspace(pts[-1][1], -1.70, 70)[1:]
    pts += [(solve(lambda x: above(x, z), 0.05, 0.86), z) for z in zs]
    last = pts[-1][0]
    pts += [(x, solve(lambda z: above(x, z), -1.4, -1.95)) for x in np.linspace(last, 0, 12)[1:]]
    out = []
    for x, z in pts:
        h = cast(BS, 'top', x, z)
        out.append((x, h[0].y, z))
    return out


def seal(BS, CS):
    """rubber along the belt line"""
    line = belt_line(BS, CS)
    return tube('seal', [(x, y + 0.001, z) for x, y, z in line], 0.0065, 'M_TyreRubber', 5)


def tube(name, pts, r, matname, sides=8, caps=True):
    """constant-radius pipe through points in game space"""
    P = [Vector(p) for p in pts]
    vs, fs = [], []
    up = None
    for i, p in enumerate(P):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
        if up is None:
            up = t.orthogonal().normalized()
        up = (up - t * up.dot(t)).normalized()
        s = t.cross(up)
        vs += [tuple(p + (up * math.cos(a) + s * math.sin(a)) * r) for a in (2 * math.pi * k / sides for k in range(sides))]
    for i in range(len(P) - 1):
        for k in range(sides):
            a, b = i * sides + k, i * sides + (k + 1) % sides
            fs.append([a, b, b + sides, a + sides])
    if caps:
        fs += [list(range(sides))[::-1], [len(vs) - sides + k for k in range(sides)]]
    return fix_normals(new_mesh(name, vs, fs, [matname]))
