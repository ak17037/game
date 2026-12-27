# Horizon Run car builder for Blender (5.x).
#
# Builds every car from code: subdivided lofted bodies, aero parts, wheels,
# brakes, suspension and a driver, then exports one Draco-compressed GLB per
# car to assets/cars/<id>.glb for the game, and optionally renders previews.
#
#   blender -b --factory-startup --python tools/cars/build_cars.py -- \
#       [--only formula,apex] [--preview <dir>] [--no-export] [--cockpits-only]
#
# The interior seen by the cockpit camera is a model of its own, <id>_cockpit.glb,
# built by cockpit.py around the finished body.
#
# Coordinates are written in game space (x left, y up, z forward, metres,
# ground at y = 0, z = 0 at the centre of gravity) and converted to Blender
# space (x, -z, y) so the glTF exporter turns them back into game space.
#
# Every object is named for what the game does with it:
#   body            sprung bodywork, driver and everything fixed to the chassis
#   glass           transparent canopy / windows (closed cars)
#   flap            DRS / spoiler flap, origin on its hinge line
#   steer           steering wheel with gloves, origin at its hub
#   lights_head / lights_tail   emissive lamps
#   number          racing-number decals (UV 0..1 per decal)
#   wheel_F / wheel_R           one wheel at the origin, axle along x
#   caliper_F / caliper_R       brake caliper for the +x (left) wheel
# Materials are matched by name in the game (src/render/carModel.js).
import bpy, bmesh, json, math, os, sys
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from cockpit import Cockpit, shell_of
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
def arg(name, default=None):
    return argv[argv.index(name) + 1] if name in argv else default
ONLY = set(arg('--only').split(',')) if arg('--only') else None
PREVIEW = arg('--preview')
EXPORT = '--no-export' not in argv
COCKPITS_ONLY = '--cockpits-only' in argv
OUT = os.path.join(ROOT, 'assets', 'cars')

SPECS = json.load(open(os.path.join(HERE, 'specs.json')))

# ----------------------------------------------------------------- basics
def B(x, y, z):
    return Vector((x, -z, y))

def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()
    for coll in (bpy.data.meshes, bpy.data.curves, bpy.data.materials, bpy.data.lights, bpy.data.cameras):
        for d in list(coll):
            coll.remove(d)

def hex_rgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [((v + 0.055) / 1.055) ** 2.4 if v > 0.04045 else v / 12.92 for v in c] + [1]

MATS = {}
def mat(name, color=(0.5, 0.5, 0.5, 1), metal=0.0, rough=0.5, coat=0.0, emit=None, alpha=1.0):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = color
    bsdf.inputs['Metallic'].default_value = metal
    bsdf.inputs['Roughness'].default_value = rough
    if 'Coat Weight' in bsdf.inputs:
        bsdf.inputs['Coat Weight'].default_value = coat
    if emit is not None:
        bsdf.inputs['Emission Color'].default_value = emit
        bsdf.inputs['Emission Strength'].default_value = 4.0
    if alpha < 1:
        bsdf.inputs['Alpha'].default_value = alpha
        try:
            m.surface_render_method = 'BLENDED'
        except Exception:
            pass
    MATS[name] = m
    return m

def setup_materials(spec):
    MATS.clear()
    mat('paint', hex_rgb(spec['color']), 0.35, 0.28, coat=1.0)
    mat('accent', hex_rgb(spec['accent']), 0.35, 0.3, coat=1.0)
    mat('carbon', (0.02, 0.022, 0.025, 1), 0.3, 0.32, coat=0.8)
    mat('black', (0.012, 0.012, 0.014, 1), 0.0, 0.6)
    mat('dark', (0.006, 0.006, 0.007, 1), 0.0, 0.85)
    mat('interior', (0.01, 0.01, 0.011, 1), 0.0, 0.9)
    mat('chrome', (0.8, 0.8, 0.82, 1), 1.0, 0.12)
    mat('steel', (0.35, 0.36, 0.38, 1), 1.0, 0.35)
    mat('glass', (0.02, 0.025, 0.03, 1), 0.0, 0.03, alpha=0.45)
    mat('tyre', (0.018, 0.018, 0.019, 1), 0.0, 0.88)
    mat('tyreband', (0.9, 0.75, 0.08, 1), 0.0, 0.6)
    mat('rim', (0.05, 0.05, 0.055, 1), 0.9, 0.3)
    mat('disc', (0.18, 0.18, 0.19, 1), 0.8, 0.45)
    mat('caliper', hex_rgb(spec['accent']), 0.2, 0.35)
    mat('suit', hex_rgb(spec['color']), 0.0, 0.7)
    mat('helmet', hex_rgb(spec['accent']), 0.2, 0.2, coat=1.0)
    mat('visor', (0.01, 0.01, 0.012, 1), 0.6, 0.05)
    mat('glove', (0.02, 0.02, 0.022, 1), 0.0, 0.8)
    mat('grille', (0.01, 0.01, 0.012, 1), 0.4, 0.5)
    mat('head', (1, 1, 1, 1), 0.0, 0.1, emit=(1, 0.97, 0.92, 1))
    mat('tail', (0.5, 0.0, 0.0, 1), 0.0, 0.2, emit=(1, 0.05, 0.02, 1))
    mat('number', (1, 1, 1, 1), 0.0, 0.4)

def link(obj):
    bpy.context.scene.collection.objects.link(obj)
    return obj

def mesh_obj(name, bm, mats):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for m in mats:
        me.materials.append(MATS[m] if isinstance(m, str) else m)
    obj = link(bpy.data.objects.new(name, me))
    return obj

def activate(obj):
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj

def apply_mods(obj):
    activate(obj)
    for m in list(obj.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)

def smooth(obj, angle=None):
    activate(obj)
    if angle is None:
        bpy.ops.object.shade_smooth()
    else:
        try:
            bpy.ops.object.shade_smooth_by_angle(angle=angle)
        except Exception:
            bpy.ops.object.shade_smooth()

def subdivide(obj, levels=2):
    m = obj.modifiers.new('sub', 'SUBSURF')
    m.levels = levels
    m.render_levels = levels
    m.quality = 3
    apply_mods(obj)

def join(objs, name):
    objs = [o for o in objs if o is not None]
    if not objs:
        return None
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.name = name
    o.data.name = name
    return o

def boolean(obj, cutter, op='DIFFERENCE'):
    m = obj.modifiers.new('bool', 'BOOLEAN')
    m.operation = op
    m.object = cutter
    try:
        m.solver = 'EXACT'
    except Exception:
        pass
    apply_mods(obj)
    bpy.data.objects.remove(cutter, do_unlink=True)

# ----------------------------------------------------------------- primitives
def loft(name, rings, mats_list, face_mat=None, cap=(True, True), cap_mat=(0, 0), levels=2, closed=True):
    """rings: list of point lists (game space). Every ring has the same count and
    runs the same way round. face_mat(i, j) -> material index for the quad
    between ring i and i+1, starting at point j."""
    bm = bmesh.new()
    vs = [[bm.verts.new(B(*p)) for p in ring] for ring in rings]
    n = len(rings[0])
    for i in range(len(rings) - 1):
        for j in range(n if closed else n - 1):
            k = (j + 1) % n
            f = bm.faces.new((vs[i][j], vs[i][k], vs[i + 1][k], vs[i + 1][j]))
            f.material_index = face_mat(i, j) if face_mat else 0
    if cap[0]:
        f = bm.faces.new(list(reversed(vs[0])))
        f.material_index = cap_mat[0]
    if cap[1]:
        f = bm.faces.new(vs[-1])
        f.material_index = cap_mat[1]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = mesh_obj(name, bm, mats_list)
    if levels:
        subdivide(obj, levels)
    smooth(obj)
    return obj

def mirror_ring(half):
    """half profile from bottom centre (x=0) to top centre (x=0), at +x;
    returns the closed ring going +x side up, then -x side down."""
    right = half
    left = [(-x, y, z) for (x, y, z) in reversed(half[1:-1])]
    return right + left

def box(name, size, center, mat_name, rot=(0, 0, 0), bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    sx, sy, sz = size
    for v in bm.verts:
        x, y, z = v.co.x * sx, v.co.z * sy, -v.co.y * sz  # game axes
        v.co = Vector((x, y, z))
    rx, ry, rz = rot
    R = Matrix.Rotation(rz, 3, 'Z') @ Matrix.Rotation(ry, 3, 'Y') @ Matrix.Rotation(rx, 3, 'X')
    for v in bm.verts:
        g = R @ v.co
        v.co = B(g.x + center[0], g.y + center[1], g.z + center[2])
    obj = mesh_obj(name, bm, [mat_name])
    if bevel > 0:
        m = obj.modifiers.new('bev', 'BEVEL')
        m.width = bevel
        m.segments = 2
        apply_mods(obj)
        smooth(obj, 0.6)
    return obj

def tube(name, pts, r, mat_name, sides=10):
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '3D'
    sp = cu.splines.new('POLY')
    sp.points.add(len(pts) - 1)
    for i, p in enumerate(pts):
        v = B(*p)
        sp.points[i].co = (v.x, v.y, v.z, 1)
    cu.bevel_depth = r
    cu.bevel_resolution = max(1, sides // 4)
    cu.use_fill_caps = True
    obj = link(bpy.data.objects.new(name, cu))
    activate(obj)
    bpy.ops.object.convert(target='MESH')
    obj = bpy.context.view_layer.objects.active
    obj.data.materials.clear()
    obj.data.materials.append(MATS[mat_name])
    smooth(obj, 0.8)
    return obj

def smooth_tube(name, ctrl, r, mat_name, samples=24, sides=10):
    """Catmull-Rom through control points, then a tube."""
    pts = []
    n = len(ctrl)
    for i in range(n - 1):
        p0, p1, p2, p3 = ctrl[max(0, i - 1)], ctrl[i], ctrl[i + 1], ctrl[min(n - 1, i + 2)]
        for s in range(samples // (n - 1)):
            t = s / (samples // (n - 1))
            t2, t3 = t * t, t * t * t
            pts.append(tuple(0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3) for k in range(3)))
    pts.append(ctrl[-1])
    return tube(name, pts, r, mat_name, sides)

def lathe(name, prof, segs, mat_ids, mats_list, center=(0, 0, 0)):
    """prof: list of (radius, x) around the x axis; mat_ids per profile segment."""
    bm = bmesh.new()
    rings = []
    for s in range(segs):
        a = 2 * math.pi * s / segs
        ring = []
        for (r, x) in prof:
            ring.append(bm.verts.new(B(center[0] + x, center[1] + r * math.cos(a), center[2] + r * math.sin(a))))
        rings.append(ring)
    for s in range(segs):
        a, b = rings[s], rings[(s + 1) % segs]
        for j in range(len(prof) - 1):
            f = bm.faces.new((a[j], a[j + 1], b[j + 1], b[j]))
            f.material_index = mat_ids[j]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = mesh_obj(name, bm, mats_list)
    smooth(obj, 0.7)
    return obj

def ellipsoid(name, center, radii, mat_name, segs=24, rings=14):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
    for v in bm.verts:
        g = Vector((v.co.x * radii[0], v.co.z * radii[1], -v.co.y * radii[2]))
        v.co = B(g.x + center[0], g.y + center[1], g.z + center[2])
    obj = mesh_obj(name, bm, [mat_name])
    smooth(obj)
    return obj

def airfoil_ring(chord, thick, n=14):
    """closed airfoil outline in (z, y), leading edge at z=+chord/2."""
    up, lo = [], []
    for i in range(n + 1):
        t = i / n
        x = (1 - math.cos(t * math.pi)) / 2  # 0 at LE -> 1 at TE
        yt = 5 * thick * (0.2969 * math.sqrt(max(x, 1e-6)) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4)
        camber = 0.06 * thick * 6 * x * (1 - x)
        up.append((chord / 2 - x * chord, camber + yt))
        lo.append((chord / 2 - x * chord, camber - yt * 0.6))
    return up + list(reversed(lo[1:-1]))

def wing(name, span_pts, mat_name, levels=0):
    """span_pts: list of (x, y, z, chord, thick, aoa) along the span (x increasing).
    aoa > 0 lifts the leading edge (more downforce on an inverted wing means TE up)."""
    rings = []
    for (x, y, z, chord, thick, aoa) in span_pts:
        ring = []
        for (zz, yy) in airfoil_ring(chord, thick):
            # rotate about the quarter chord: positive aoa raises the trailing edge
            ca, sa = math.cos(aoa), math.sin(aoa)
            z2 = zz * ca - yy * sa * -1
            y2 = yy * ca + (-zz) * sa
            ring.append((x, y + y2, z + z2))
        rings.append(ring)
    bm = bmesh.new()
    vs = [[bm.verts.new(B(*p)) for p in r] for r in rings]
    n = len(rings[0])
    for i in range(len(rings) - 1):
        for j in range(n):
            k = (j + 1) % n
            bm.faces.new((vs[i][j], vs[i + 1][j], vs[i + 1][k], vs[i][k]))
    bm.faces.new(vs[0])
    bm.faces.new(list(reversed(vs[-1])))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = mesh_obj(name, bm, [mat_name])
    if levels:
        subdivide(obj, levels)
    smooth(obj, 0.5)
    return obj

def plate(name, outline, thick, mat_name, x=None, axis='x'):
    """flat plate: outline is a list of (z, y) for an x-normal plate at x (endplates),
    or (x, z) for a y-normal plate at height x (floors) when axis == 'y'."""
    bm = bmesh.new()
    a, b = [], []
    for (u, v) in outline:
        if axis == 'x':
            a.append(bm.verts.new(B(x - thick / 2, v, u)))
            b.append(bm.verts.new(B(x + thick / 2, v, u)))
        else:
            a.append(bm.verts.new(B(u, x - thick / 2, v)))
            b.append(bm.verts.new(B(u, x + thick / 2, v)))
    n = len(outline)
    bm.faces.new(a)
    bm.faces.new(list(reversed(b)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((a[i], a[j], b[j], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = mesh_obj(name, bm, [mat_name])
    smooth(obj, 0.5)
    return obj

def mirror_x(obj):
    """add a mirrored copy across x = 0 (game x is Blender x)."""
    m = obj.modifiers.new('mir', 'MIRROR')
    m.use_axis[0] = True
    m.use_bisect_axis[0] = False
    apply_mods(obj)
    return obj

def raycast_surface(obj, origin, direction):
    """game-space ray against an object's surface; returns (point, normal) in game space."""
    o, d = B(*origin), B(*direction) - B(0, 0, 0)
    inv = obj.matrix_world.inverted()
    ok, loc, nor, _ = obj.ray_cast(inv @ o, (inv.to_3x3() @ d).normalized())
    if not ok:
        return None
    w = obj.matrix_world @ loc
    n = (obj.matrix_world.to_3x3() @ nor).normalized()
    return (w.x, w.z, -w.y), (n.x, n.z, -n.y)

def decal(name, body, origin, direction, w, h, mat_name, up=(0, 1, 0), lift=0.004):
    hit = raycast_surface(body, origin, direction)
    if not hit:
        return None
    (p, n) = hit
    n = Vector(n)
    u = Vector(up)
    right = u.cross(n).normalized()
    up2 = n.cross(right).normalized()
    c = Vector(p) + n * lift
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('UVMap')
    corners = [(-1, -1, 0, 0), (1, -1, 1, 0), (1, 1, 1, 1), (-1, 1, 0, 1)]
    vs = []
    for (sx, sy, _, _) in corners:
        g = c + right * (sx * w / 2) + up2 * (sy * h / 2)
        vs.append(bm.verts.new(B(g.x, g.y, g.z)))
    f = bm.faces.new(vs)
    for loop, (_, _, uu, vv) in zip(f.loops, corners):
        loop[uv].uv = (uu, vv)
    obj = mesh_obj(name, bm, [mat_name])
    # the face must look along the surface normal
    me = obj.data
    pn = me.polygons[0].normal
    if pn.dot(B(*n) - B(0, 0, 0)) < 0:
        me.flip_normals()
    return obj

def ribbon(name, body, pts, direction, h, mat_name, up=(0, 1, 0), lift=0.005, back=2.0):
    """a strip that hugs the body: rays are cast along direction from each
    point (moved back first); the strip is h tall along the surface."""
    d = Vector(direction).normalized()
    hits = []
    for p in pts:
        o = Vector(p) - d * back
        hit = raycast_surface(body, tuple(o), tuple(d))
        if hit:
            hits.append(hit)
    if len(hits) < 2:
        return None
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('UVMap')
    rows = []
    u = Vector(up)
    for (p, n) in hits:
        n = Vector(n)
        side = u.cross(n)
        if side.length < 1e-4:
            side = Vector((1, 0, 0))
        up2 = n.cross(side.normalized()).normalized()
        c = Vector(p) + n * lift
        a1, a2 = c - up2 * h / 2, c + up2 * h / 2
        rows.append((bm.verts.new(B(*a1)), bm.verts.new(B(*a2))))
    m = len(rows) - 1
    for i in range(m):
        f = bm.faces.new((rows[i][0], rows[i + 1][0], rows[i + 1][1], rows[i][1]))
        for loop, (uu, vv) in zip(f.loops, ((i / m, 0), ((i + 1) / m, 0), ((i + 1) / m, 1), (i / m, 1))):
            loop[uv].uv = (uu, vv)
    obj = mesh_obj(name, bm, [mat_name])
    me = obj.data
    nn = Vector(hits[len(hits) // 2][1])
    if me.polygons[len(me.polygons) // 2].normal.dot(B(*nn) - B(0, 0, 0)) < 0:
        me.flip_normals()
    smooth(obj)
    return obj

# ----------------------------------------------------------------- wheels
def build_wheel(spec, R, width, front, style):
    """tyre + rim + disc in one object at the origin, axle along x, outer face at +x."""
    parts = []
    rimR = R * (0.72 if style == 'formula' else 0.7)
    w2 = width / 2
    # tyre: rounded shoulders, slight sidewall bulge, coloured band on the sidewall
    prof = [(rimR * 1.0, -w2 * 0.86)]
    for k in range(7):
        a = -math.pi / 2 + k / 6 * (math.pi / 2)
        prof.append((R - 0.045 + math.cos(a) * 0.045 + 0.012 * math.cos(a) ** 2, -w2 + 0.045 + math.sin(a) * 0.045))
    for k in range(7):
        a = k / 6 * (math.pi / 2)
        prof.append((R - 0.045 + math.cos(a) * 0.045 + 0.012 * math.cos(a) ** 2, w2 - 0.045 + math.sin(a) * 0.045))
    prof.append((rimR + (R - rimR) * 0.62, w2 * 1.0))
    prof.append((rimR + (R - rimR) * 0.52, w2 * 1.0))
    prof.append((rimR * 1.0, w2 * 0.86))
    ids = [0] * (len(prof) - 1)
    ids[-2] = 1  # band on the outer sidewall
    parts.append(lathe('tyre', prof, 56, ids, ['tyre', 'tyreband']))
    # rim barrel (seen from inside) and the face
    parts.append(lathe('barrel', [(rimR, w2 * 0.86), (rimR * 0.97, w2 * 0.6), (rimR * 0.97, -w2 * 0.6), (rimR, -w2 * 0.86)], 40, [0, 0, 0], ['rim']))
    face_x = w2 * 0.55
    if style == 'formula':
        # aero wheel cover: a shallow dish over the spokes
        parts.append(lathe('cover', [(rimR * 0.985, face_x + 0.005), (rimR * 0.7, face_x + 0.03), (rimR * 0.25, face_x + 0.045), (0.001, face_x + 0.05)], 40, [0, 0, 0], ['rim']))
        parts.append(lathe('nut', [(0.05, face_x + 0.04), (0.05, face_x + 0.08), (0.001, face_x + 0.085)], 6, [0, 0], ['caliper']))
    else:
        nsp = 10 if style in ('gt', 'proto', 'super') else 6
        for k in range(nsp):
            a = 2 * math.pi * k / nsp
            sp = box('spoke', (0.045, rimR * 0.82, 0.03), (face_x, math.cos(a) * rimR * 0.5, math.sin(a) * rimR * 0.5), 'rim', rot=(a, 0, 0), bevel=0.008)
            parts.append(sp)
        parts.append(lathe('hub', [(rimR * 0.24, face_x - 0.02), (rimR * 0.22, face_x + 0.03), (0.04, face_x + 0.05), (0.001, face_x + 0.05)], 24, [0, 0, 0], ['rim']))
        parts.append(lathe('nut', [(0.04, face_x + 0.04), (0.04, face_x + 0.075), (0.001, face_x + 0.08)], 6, [0, 0], ['chrome']))
        parts.append(lathe('lip', [(rimR * 1.0, face_x), (rimR * 0.96, face_x + 0.012), (rimR * 0.9, face_x + 0.01)], 48, [0, 0], ['chrome' if style == 'rally' else 'rim']))
    # brake disc (vented look: two thin plates)
    dr = rimR * 0.8
    parts.append(lathe('disc', [(dr * 0.45, -0.02), (dr, -0.02), (dr, 0.02), (dr * 0.45, 0.02)], 40, [0, 0, 0], ['disc']))
    o = join(parts, 'wheel_F' if front else 'wheel_R')
    return o, rimR

def build_caliper(rimR, front):
    o = box('caliper_F' if front else 'caliper_R', (0.06, 0.16, 0.13), (0.035, rimR * 0.62, -rimR * 0.3), 'caliper', rot=(0.5, 0, 0), bevel=0.015)
    return o

# ----------------------------------------------------------------- driver
def build_driver(head, shoulder_w, wheel_c, wheel_r, column_tilt, parts, steer_parts, suit_visible=True):
    hx, hy, hz = head
    helm = ellipsoid('helmet', (hx, hy, hz), (0.13, 0.14, 0.15), 'helmet', 28, 16)
    # visor band: faces on the front, around eye height
    me = helm.data
    me.materials.append(MATS['visor'])
    for p in me.polygons:
        c = p.center
        gx, gy, gz = c.x, c.z, -c.y
        if gz - hz > 0.05 and -0.035 < gy - hy < 0.055:
            p.material_index = 1
    parts.append(helm)
    # chin and HANS collar
    parts.append(ellipsoid('collar', (hx, hy - 0.15, hz - 0.03), (0.17, 0.05, 0.14), 'black', 20, 10))
    if suit_visible:
        parts.append(ellipsoid('torso', (hx, hy - 0.3, hz - 0.08), (shoulder_w, 0.16, 0.13), 'suit', 24, 12))
        for s in (1, -1):
            sh = (hx + s * shoulder_w * 0.82, hy - 0.24, hz - 0.04)
            el = (hx + s * shoulder_w * 0.95, hy - 0.33, hz + 0.22)
            parts.append(smooth_tube('upperarm', [sh, el], 0.05, 'suit'))
            hand = (wheel_c[0] + s * wheel_r * 0.82, wheel_c[1], wheel_c[2] - 0.02)
            # the forearm stays with the body: turning with the wheel it would swing through the cabin
            parts.append(smooth_tube('forearm', [el, hand], 0.042, 'suit'))
            steer_parts.append(ellipsoid('glove', hand, (0.045, 0.05, 0.06), 'glove', 12, 8))

def build_steering(wheel_c, wheel_r, style, steer_parts):
    x, y, z = wheel_c
    if style == 'formula':
        rim = box('swheel', (wheel_r * 2, 0.13, 0.04), (x, y, z), 'carbon', bevel=0.02)
        disp = box('swdisplay', (0.08, 0.045, 0.01), (x, y + 0.01, z - 0.022), 'grille')
        steer_parts += [rim, disp]
        for s in (1, -1):
            steer_parts.append(box('grip', (0.04, 0.12, 0.05), (x + s * wheel_r * 0.85, y - 0.01, z), 'black', bevel=0.015))
    else:
        steer_parts.append(lathe('swrim', [(wheel_r * 0.86, -0.02), (wheel_r, -0.02), (wheel_r, 0.02), (wheel_r * 0.86, 0.02)], 28, [0, 0, 0], ['black'], center=(0, 0, 0)))
        # the lathe runs around x: turn it to face the driver (axis along z)
        o = steer_parts[-1]
        o.data.transform(Matrix.Rotation(math.pi / 2, 4, 'Z'))
        o.data.transform(Matrix.Translation(B(x, y, z) - B(0, 0, 0)))
        steer_parts.append(box('swhub', (0.12, 0.08, 0.05), (x, y, z), 'black', bevel=0.01))

# ----------------------------------------------------------------- geometry helpers
def axles(spec):
    a = spec['wheelbase'] * (1 - spec['frontWeight'])
    b = spec['wheelbase'] * spec['frontWeight']
    return a, b

def wheel_cutters(spec, R, extra=0.05):
    a, b = axles(spec)
    cs = []
    for (z, tr) in ((a, spec['trackF']), (-b, spec['trackR'])):
        for s in (1, -1):
            bm = bmesh.new()
            bmesh.ops.create_cone(bm, cap_ends=True, segments=48, radius1=R + extra, radius2=R + extra, depth=0.9)
            for v in bm.verts:
                g = Vector((v.co.z, v.co.x, v.co.y))  # axis along x
                v.co = B(s * (tr / 2 + 0.25) + g.x, R + g.y, z + g.z)
            cs.append(mesh_obj('cut', bm, ['dark']))
    return cs

def arch_liners(spec, R, body_w, extra=0.055):
    a, b = axles(spec)
    parts = []
    for (z, tr) in ((a, spec['trackF']), (-b, spec['trackR'])):
        for s in (1, -1):
            x0 = tr / 2 - 0.14
            x1 = body_w - 0.03
            prof = []
            bm = bmesh.new()
            segs = 28
            rows = []
            for k in range(segs + 1):
                ang = -0.35 + k / segs * (math.pi + 0.7)
                yy, zz = R + math.sin(ang) * (R + extra), z + math.cos(ang) * (R + extra)
                rows.append((bm.verts.new(B(s * x0, yy, zz)), bm.verts.new(B(s * x1, yy, zz))))
            for k in range(segs):
                bm.faces.new((rows[k][0], rows[k + 1][0], rows[k + 1][1], rows[k][1]))
            # inner wall
            ctr = bm.verts.new(B(s * x0, R, z))
            for k in range(segs):
                bm.faces.new((ctr, rows[k + 1][0], rows[k][0]))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            o = mesh_obj('liner', bm, ['dark'])
            parts.append(o)
    return parts

# ----------------------------------------------------------------- closed bodies
# section: (z, w half-width, yb bottom, belt, roof, cw cabin half-width, glass)
# glass: '' none, 'w' windscreen, 's' side windows, 'b' rear window
def closed_profile(z, w, yb, belt, roof, cw, glass):
    p = [
        (0, yb, z),
        (0.78 * w, yb, z),
        (w, yb + 0.11, z),
        (w, yb + (belt - yb) * 0.62, z),
        (0.985 * w, belt - 0.035, z),
        (0.94 * w, belt, z),
    ]
    if roof > belt + 0.06:  # cabin section
        p += [(cw, belt + 0.03, z), (cw * 0.8, roof - 0.025, z), (0, roof, z)]
    else:  # deck / hood: centre may sit below the fender tops
        p += [(0.8 * w, belt - 0.004, z), (0.42 * w, roof + (belt - roof) * 0.22, z), (0, roof, z)]
    return p

def taper(ring, k, dz):
    cx = sum(p[0] for p in ring) / len(ring)
    cy = sum(p[1] for p in ring) / len(ring)
    return [(cx + (x - cx) * k, cy + (y - cy) * k, z + dz) for (x, y, z) in ring]

def closed_body(name, secs):
    rings = [mirror_ring(closed_profile(*s)) for s in secs]
    # close nose and tail with shrinking rings so the subdivided ends stay smooth
    rings = [taper(rings[0], 0.25, 0.035), taper(rings[0], 0.7, 0.025)] + rings + [taper(rings[-1], 0.7, -0.025), taper(rings[-1], 0.25, -0.035)]
    secs = [secs[0], secs[0]] + list(secs) + [secs[-1], secs[-1]]
    half = 9  # points per half profile
    n = len(rings[0])
    def seg_of(j):
        # ring index j -> segment number along the half profile (0..7) and side
        return j if j < half - 1 else (n - 1 - j)
    def fm(i, j):
        g = secs[i][6]
        g2 = secs[i + 1][6]
        seg = seg_of(j)
        if seg <= 0:
            return 2  # underside
        if g and g2:
            if g == 'w' and seg >= 6:
                return 1
            if g == 's' and seg == 6:
                return 1
            if g == 'b' and seg >= 6:
                return 1
        return 0
    return loft(name, rings, ['paint', 'glass', 'black'], fm, cap=(True, True), cap_mat=(0, 0), levels=2)

def split_glass(body):
    """move the glass faces into their own object (transparent material)."""
    activate(body)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='DESELECT')
    body.active_material_index = 1
    bpy.ops.object.material_slot_select()
    bpy.ops.mesh.separate(type='SELECTED')
    bpy.ops.object.mode_set(mode='OBJECT')
    glass = [o for o in bpy.context.selected_objects if o is not body][0]
    glass.name = 'glass'
    glass.data.name = 'glass'
    # leave only the glass material on it
    while len(glass.data.materials) > 0:
        glass.data.materials.pop(index=0)
    glass.data.materials.append(MATS['glass'])
    return glass

def interior_shell(secs, scale=0.94):
    """an inward-facing dark copy of the cabin so the windows show an interior."""
    rings = []
    for (z, w, yb, belt, roof, cw, g) in secs:
        prof = closed_profile(z, w * scale, yb + 0.06, belt - 0.02, roof - 0.04, cw * scale, g)
        rings.append(mirror_ring(prof))
    o = loft('interior', rings, ['interior'], cap=(True, True), levels=1)
    o.data.flip_normals()
    return o

# ----------------------------------------------------------------- styles
def build_formula(spec, R):
    a, b = axles(spec)
    parts, steer_parts, flap_parts = [], [], []
    def mono(z, w, yb, yt):
        return [(0, yb, z), (w * 0.62, yb, z), (w, yb + (yt - yb) * 0.22, z), (w, yb + (yt - yb) * 0.62, z), (w * 0.72, yt - 0.012, z), (0, yt, z)]
    zn = a + 0.98
    secs = [
        (zn, 0.04, 0.17, 0.235), (zn - 0.2, 0.085, 0.15, 0.29), (a + 0.42, 0.12, 0.14, 0.37),
        (a, 0.15, 0.14, 0.45), (a - 0.55, 0.21, 0.1, 0.55), (a - 1.05, 0.28, 0.07, 0.62),
        (a - 1.65, 0.37, 0.06, 0.635), (a - 2.15, 0.4, 0.06, 0.69), (a - 2.55, 0.35, 0.07, 0.76),
        (-b + 0.55, 0.26, 0.09, 0.66), (-b, 0.17, 0.13, 0.53), (-b - 0.42, 0.1, 0.19, 0.43),
    ]
    rings = [mirror_ring(mono(*s)) for s in secs]
    body = loft('mono', rings, ['paint'], levels=2)
    # cockpit opening
    zc0, zc1 = a - 1.12, a - 2.12
    cut = box('cockpitcut', (0.5, 0.78, zc0 - zc1), (0, 0.70, (zc0 + zc1) / 2), 'dark', bevel=0.12)
    boolean(body, cut)
    parts.append(body)
    tub = box('tub', (0.46, 0.1, zc0 - zc1 - 0.05), (0, 0.5, (zc0 + zc1) / 2), 'interior')
    parts.append(tub)
    # cockpit rim padding
    parts.append(smooth_tube('rim', [(0.0, 0.645, zc0 + 0.02), (0.22, 0.645, zc0 - 0.12), (0.25, 0.66, (zc0 + zc1) / 2), (0.22, 0.69, zc1 + 0.08), (0.0, 0.70, zc1 + 0.02), (-0.22, 0.69, zc1 + 0.08), (-0.25, 0.66, (zc0 + zc1) / 2), (-0.22, 0.645, zc0 - 0.12), (0.0, 0.645, zc0 + 0.02)], 0.025, 'black', samples=48))
    # airbox / engine cover with the roll hoop intake
    def cover(z, w, yb, yt):
        return [(0, yb, z), (w, yb + 0.03, z), (w * 1.05, yb + (yt - yb) * 0.5, z), (w * 0.7, yt - 0.01, z), (0, yt, z)]
    csecs = [(zc1 + 0.02, 0.11, 0.62, 0.98), (zc1 - 0.2, 0.16, 0.56, 0.985), (zc1 - 0.75, 0.3, 0.42, 0.85), (-b + 0.3, 0.24, 0.34, 0.66), (-b - 0.3, 0.1, 0.32, 0.47)]
    parts.append(loft('cover', [mirror_ring(cover(*s)) for s in csecs], ['paint'], levels=2))
    parts.append(ellipsoid('intake', (0, 0.9, zc1 + 0.04), (0.085, 0.06, 0.02), 'dark', 20, 10))
    # shark fin
    parts.append(plate('fin', [(zc1 - 0.35, 0.95), (-b - 0.05, 0.7), (-b - 0.25, 0.62), (-b - 0.2, 0.5), (zc1 - 0.6, 0.6)], 0.008, 'paint', x=0))
    # sidepods (one side built, mirrored)
    def pod(z, xo, yb, yt):
        # inner edge buried inside the monocoque so the pod blends into it
        return [(0.16, yb, z), (xo - 0.12, yb + 0.02, z), (xo, yb + (yt - yb) * 0.5, z), (xo - 0.08, yt, z), (0.16, yt + 0.03, z)]
    psecs = [(a - 1.2, 0.66, 0.16, 0.46), (a - 1.45, 0.78, 0.1, 0.52), (a - 2.1, 0.78, 0.1, 0.51), (a - 2.7, 0.62, 0.14, 0.45), (-b + 0.3, 0.38, 0.2, 0.38), (-b - 0.05, 0.24, 0.24, 0.34)]
    side = loft('pod', [pod(*s) for s in psecs], ['paint', 'dark'], cap=(True, True), cap_mat=(1, 0), levels=2)
    parts.append(ellipsoid('podmouth', (0.47, 0.33, a - 1.2), (0.2, 0.13, 0.02), 'dark', 20, 8))
    parts.append(ellipsoid('podmouth', (-0.47, 0.33, a - 1.2), (0.2, 0.13, 0.02), 'dark', 20, 8))
    mirror_x(side)
    parts.append(side)
    # floor with an edge wing, and the diffuser
    fl = [(0.42, a - 0.35), (0.8, a - 0.8), (0.82, a - 1.2), (0.82, -b + 0.85), (0.6, -b + 0.35), (0.52, -b - 0.1), (0.5, -b - 0.45),
          (-0.5, -b - 0.45), (-0.52, -b - 0.1), (-0.6, -b + 0.35), (-0.82, -b + 0.85), (-0.82, a - 1.2), (-0.8, a - 0.8), (-0.42, a - 0.35)]
    parts.append(plate('floor', fl, 0.025, 'carbon', x=0.05, axis='y'))
    for s in (1, -1):
        parts.append(plate('edgewing', [(a - 1.0, 0.05), (a - 1.0, 0.12), (-b + 1.0, 0.1), (-b + 0.9, 0.05)], 0.006, 'carbon', x=s * 0.81))
    diff_pts = []
    parts.append(wing('diffuser', [(x, 0.17, -b - 0.6, 0.55, 0.04, -0.42) for x in (-0.5, 0.5)], 'carbon'))
    for x in (-0.36, -0.12, 0.12, 0.36):
        parts.append(plate('dfin', [(-b - 0.3, 0.05), (-b - 0.72, 0.27), (-b - 0.72, 0.16), (-b - 0.3, 0.04)], 0.006, 'carbon', x=x))
    # front wing: three elements, rising towards the tips, endplates
    def fw_elem(zc, yc, chord, aoa, lift):
        pts = []
        for x in (-0.98, -0.78, -0.5, -0.24, 0.0, 0.24, 0.5, 0.78, 0.98):
            ax = abs(x)
            rise = lift * max(0, (ax - 0.25) / 0.73) ** 1.6
            pts.append((x, yc + rise, zc - rise * 0.6, chord * (1 - 0.25 * max(0, ax - 0.6)), 0.06, aoa + 0.25 * max(0, (ax - 0.25) / 0.73)))
        return pts
    parts.append(wing('fw1', fw_elem(zn - 0.12, 0.09, 0.36, 0.08, 0.03), 'carbon'))
    parts.append(wing('fw2', fw_elem(zn - 0.36, 0.15, 0.2, 0.32, 0.09), 'paint'))
    parts.append(wing('fw3', fw_elem(zn - 0.5, 0.21, 0.15, 0.55, 0.13), 'paint'))
    for s in (1, -1):
        parts.append(plate('fep', [(zn + 0.05, 0.05), (zn + 0.02, 0.27), (zn - 0.62, 0.36), (zn - 0.66, 0.05)], 0.012, 'carbon', x=s * 0.985))
    for s in (1, -1):
        parts.append(plate('pylon', [(zn - 0.05, 0.09), (zn - 0.05, 0.2), (zn - 0.45, 0.2), (zn - 0.45, 0.09)], 0.01, 'carbon', x=s * 0.07))
    # rear wing: main plane, DRS flap, endplates, swan-neck pylon, beam wing
    zw = -b - 0.62
    parts.append(wing('rwmain', [(x, 0.8 - 0.04 * (1 - x * x * 3.7), zw, 0.42, 0.08, 0.14) for x in (-0.52, -0.3, 0.0, 0.3, 0.52)], 'carbon'))
    flap_parts.append(wing('flap', [(x, 0.93 + 0.02 * (x * x), zw + 0.2, 0.25, 0.06, 0.6) for x in (-0.52, -0.3, 0.0, 0.3, 0.52)], 'paint'))
    for s in (1, -1):
        parts.append(plate('rep', [(zw + 0.36, 0.5), (zw + 0.38, 0.98), (zw + 0.2, 1.04), (zw - 0.3, 1.04), (zw - 0.3, 0.62), (zw - 0.1, 0.42)], 0.014, 'paint', x=s * 0.535))
    parts.append(plate('swan', [(-b - 0.15, 0.4), (zw + 0.05, 0.92), (zw - 0.05, 0.92), (-b - 0.32, 0.4)], 0.02, 'carbon', x=0))
    parts.append(wing('beam', [(x, 0.38, -b - 0.66, 0.18, 0.05, 0.3) for x in (-0.46, 0.46)], 'carbon'))
    parts.append(box('rainlight', (0.08, 0.06, 0.02), (0, 0.33, -b - 0.6), 'tail'))
    # halo
    hz0, hy = zc0 + 0.25, 0.86
    parts.append(smooth_tube('halo', [(0.0, 0.62, zc0 + 0.32), (0.0, 0.82, zc0 + 0.18), (0.18, hy, zc0 + 0.02), (0.29, hy - 0.02, zc0 - 0.35), (0.31, hy - 0.06, zc1 + 0.25), (0.31, 0.68, zc1 + 0.02)], 0.032, 'carbon', samples=40))
    parts.append(smooth_tube('halo2', [(0.0, 0.82, zc0 + 0.18), (-0.18, hy, zc0 + 0.02), (-0.29, hy - 0.02, zc0 - 0.35), (-0.31, hy - 0.06, zc1 + 0.25), (-0.31, 0.68, zc1 + 0.02)], 0.032, 'carbon', samples=40))
    # mirrors
    for s in (1, -1):
        parts.append(ellipsoid('mirror', (s * 0.46, 0.67, a - 1.15), (0.08, 0.035, 0.05), 'paint', 16, 8))
        parts.append(tube('mstalk', [(s * 0.3, 0.55, a - 1.2), (s * 0.43, 0.66, a - 1.16)], 0.012, 'carbon'))
    # suspension: wishbones and push/pull rods to each upright
    for (z, tr, ch) in ((a, spec['trackF'], 0.14), (-b, spec['trackR'], 0.12)):
        for s in (1, -1):
            hub = s * (tr / 2 - 0.16)
            for (yy, dy) in ((R + 0.13, 0.04), (R - 0.12, -0.02)):
                parts.append(tube('wish', [(s * ch, yy + dy, z + 0.28), (hub, yy, z)], 0.016, 'carbon'))
                parts.append(tube('wish', [(s * ch, yy + dy, z - 0.28), (hub, yy, z)], 0.016, 'carbon'))
            parts.append(tube('rod', [(s * ch, R + 0.22, z + 0.05), (hub, R - 0.1, z)], 0.012, 'carbon'))
            parts.append(tube('track', [(s * ch, R + 0.0, z - 0.12 if z > 0 else z + 0.15), (hub, R + 0.02, z - 0.1)], 0.01, 'carbon'))
            parts.append(box('upright', (0.06, 0.32, 0.12), (s * (tr / 2 - 0.13), R, z), 'carbon', bevel=0.01))
    # driver: helmet just above the cockpit rim
    zh = zc1 + 0.33
    wheel_c = (0, 0.6, zc0 - 0.12)
    build_driver((0, 0.74, zh), 0.19, wheel_c, 0.15, 0.2, parts, steer_parts)
    build_steering(wheel_c, 0.15, 'formula', steer_parts)
    # lights: rain light only; tail mat used for it already
    head = []
    tail = []
    # numbers: nose top and both sides of the engine cover
    num_parts = []
    return dict(parts=parts, steer=steer_parts, flap=flap_parts, head=head, tail=tail, numbers=[
        ('nose', (0, 1.0, a + 0.4), (0, -1, 0), 0.16, 0.12, (0, 0, 1)),
        ('sideL', (1.0, 0.75, -b + 0.85), (-1, 0, 0), 0.22, 0.16, (0, 1, 0)),
        ('sideR', (-1.0, 0.75, -b + 0.85), (1, 0, 0), 0.22, 0.16, (0, 1, 0)),
    ], body_name='mono', wheel_c=wheel_c, wing_hinge=(0, 0.93, zw + 0.27))

CLOSED = {
    # z values are fractions: 1 = nose tip, 0 = tail; converted with the car's length
    'gt': [
        (1.00, 0.72, 0.17, 0.40, 0.41, 0.6, ''), (0.96, 0.9, 0.12, 0.52, 0.5, 0.8, ''), (0.9, 0.98, 0.1, 0.66, 0.6, 0.86, ''),
        ('aF', 1.01, 0.1, 0.77, 0.66, 0.88, ''), (0.7, 0.99, 0.1, 0.74, 0.7, 0.8, ''), (0.64, 0.97, 0.1, 0.73, 0.8, 0.7, 'w'),
        (0.56, 0.96, 0.1, 0.74, 1.1, 0.62, 'w'), (0.5, 0.96, 0.1, 0.75, 1.19, 0.58, 's'), (0.41, 0.98, 0.1, 0.78, 1.16, 0.58, 's'),
        (0.33, 1.0, 0.1, 0.82, 1.0, 0.62, 'b'), ('aR', 1.01, 0.1, 0.87, 0.9, 0.7, 'b'), (0.14, 0.99, 0.12, 0.88, 0.86, 0.8, ''),
        (0.05, 0.95, 0.15, 0.87, 0.86, 0.8, ''), (0.0, 0.86, 0.26, 0.8, 0.8, 0.74, ''),
    ],
    'proto': [
        (1.0, 0.8, 0.1, 0.3, 0.26, 0.5, ''), (0.96, 0.96, 0.08, 0.52, 0.34, 0.5, ''), ('aF', 0.99, 0.08, 0.78, 0.4, 0.5, ''),
        (0.74, 0.97, 0.08, 0.66, 0.5, 0.45, ''), (0.68, 0.9, 0.08, 0.6, 0.68, 0.36, 'w'), (0.6, 0.86, 0.08, 0.6, 0.97, 0.33, 'w'),
        (0.52, 0.86, 0.08, 0.6, 1.04, 0.32, 's'), (0.44, 0.88, 0.08, 0.62, 1.0, 0.3, 's'), (0.36, 0.95, 0.08, 0.66, 0.86, 0.26, ''),
        ('aR', 0.99, 0.08, 0.76, 0.72, 0.24, ''), (0.12, 0.99, 0.1, 0.72, 0.66, 0.22, ''), (0.0, 0.95, 0.14, 0.62, 0.6, 0.2, ''),
    ],
    'super': [
        (1.0, 0.76, 0.17, 0.36, 0.36, 0.6, ''), (0.95, 0.92, 0.13, 0.5, 0.46, 0.8, ''), ('aF', 1.0, 0.12, 0.7, 0.58, 0.86, ''),
        (0.72, 0.98, 0.12, 0.68, 0.64, 0.8, ''), (0.65, 0.96, 0.12, 0.68, 0.76, 0.72, 'w'), (0.56, 0.95, 0.12, 0.7, 1.06, 0.6, 'w'),
        (0.49, 0.95, 0.12, 0.72, 1.14, 0.56, 's'), (0.41, 0.97, 0.12, 0.76, 1.1, 0.56, 's'), (0.33, 1.0, 0.12, 0.8, 0.96, 0.6, 'b'),
        ('aR', 1.02, 0.12, 0.84, 0.86, 0.7, ''), (0.12, 1.0, 0.13, 0.82, 0.8, 0.8, ''), (0.0, 0.9, 0.22, 0.74, 0.72, 0.74, ''),
    ],
    'rally': [
        (1.0, 0.86, 0.22, 0.62, 0.63, 0.7, ''), (0.96, 0.95, 0.18, 0.74, 0.72, 0.8, ''), ('aF', 1.0, 0.17, 0.86, 0.82, 0.85, ''),
        (0.68, 0.98, 0.17, 0.9, 0.9, 0.82, ''), (0.62, 0.96, 0.17, 0.92, 1.06, 0.78, 'w'), (0.53, 0.95, 0.17, 0.94, 1.34, 0.72, 'w'),
        (0.46, 0.95, 0.17, 0.95, 1.4, 0.72, 's'), (0.26, 0.97, 0.17, 0.95, 1.39, 0.72, 's'), ('aR', 1.0, 0.17, 0.94, 1.36, 0.72, 's'),
        (0.06, 0.97, 0.18, 0.92, 1.3, 0.7, 'b'), (0.015, 0.93, 0.22, 0.88, 1.18, 0.68, 'b'), (0.0, 0.88, 0.3, 0.84, 1.1, 0.66, ''),
    ],
    'ev': [
        (1.0, 0.8, 0.2, 0.5, 0.5, 0.6, ''), (0.96, 0.95, 0.16, 0.62, 0.6, 0.8, ''), ('aF', 1.0, 0.15, 0.74, 0.7, 0.86, ''),
        (0.72, 0.99, 0.15, 0.76, 0.76, 0.84, ''), (0.66, 0.98, 0.15, 0.78, 0.86, 0.76, 'w'), (0.57, 0.97, 0.15, 0.8, 1.2, 0.64, 'w'),
        (0.5, 0.97, 0.15, 0.82, 1.28, 0.62, 's'), (0.38, 0.98, 0.15, 0.83, 1.24, 0.62, 's'), (0.27, 1.0, 0.15, 0.85, 1.1, 0.64, 'b'),
        ('aR', 1.01, 0.15, 0.86, 0.96, 0.7, 'b'), (0.08, 0.99, 0.16, 0.84, 0.86, 0.78, ''), (0.0, 0.92, 0.22, 0.78, 0.78, 0.74, ''),
    ],
}

def build_closed(spec, R):
    st = spec['style']
    a, b = axles(spec)
    L, W, H = spec['dims']['length'], spec['dims']['width'], spec['dims']['height']
    zF = a + (L - spec['wheelbase']) * 0.47
    zR = zF - L
    keys = CLOSED[st]
    maxroof = max(k[4] for k in keys)
    ys = H / maxroof
    secs = []
    for (t, w, yb, belt, roof, cw, g) in keys:
        z = a if t == 'aF' else -b if t == 'aR' else zR + t * L
        secs.append((z, w * W / 2, yb, belt * ys, roof * ys, cw * W / 2, g))
    # more sections around the axles so the arches stay round after cutting
    body = closed_body('shell', secs)
    for c in wheel_cutters(spec, R, 0.06):
        boolean(body, c)
    smooth(body)
    glass = split_glass(body)
    parts = [body]
    parts += arch_liners(spec, R, W / 2 - 0.02)
    parts.append(interior_shell(secs))
    steer_parts, flap_parts, head, tail = [], [], [], []
    # cabin: seat, driver (helmet visible through the glass), steering wheel
    cab = [s for s in secs if s[6] == 's']
    zcab = sum(s[0] for s in cab) / max(1, len(cab)) if cab else 0
    roof = max(s[4] for s in secs)
    seat_x = 0.38 if st != 'proto' else 0.0
    hy = roof - (0.22 if st != 'rally' else 0.32)
    wheel_c = (seat_x, hy - 0.24, zcab + 0.48)
    build_driver((seat_x, hy, zcab - 0.05), 0.2, wheel_c, 0.17, 0.3, parts, steer_parts)
    build_steering(wheel_c, 0.17, st, steer_parts)
    parts.append(box('seat', (0.5, 0.75, 0.12), (seat_x, hy - 0.35, zcab - 0.24), 'black', rot=(-0.25, 0, 0), bevel=0.03))
    parts.append(box('dash', (W * 0.8, 0.1, 0.3), (0, hy - 0.3, zcab + 0.65), 'interior'))
    # splitter and diffuser
    parts.append(plate('splitter', [(W * 0.44, zF - 0.02), (W * 0.47, zF - 0.3), (-W * 0.47, zF - 0.3), (-W * 0.44, zF - 0.02)], 0.022, 'carbon', x=0.08, axis='y'))
    for x in (-0.42, -0.14, 0.14, 0.42):
        parts.append(plate('dfin', [(zR + 0.55, 0.08), (zR + 0.02, 0.3), (zR + 0.02, 0.12), (zR + 0.55, 0.07)], 0.008, 'carbon', x=x * W / 2))
    parts.append(wing('diffuser', [(x, 0.17, zR + 0.25, 0.5, 0.04, -0.35) for x in (-W * 0.42, W * 0.42)], 'carbon'))
    # lamps: projected onto the body surface
    def lamp(origin, direction, w, h, m, up=(0, 1, 0)):
        x0, y0, z0 = origin
        pts = [(x0 + (t / 8 - 0.5) * w, y0, z0) for t in range(9)]
        return ribbon('lamp', body, pts, direction, h, m, up, lift=0.006, back=0.0)
    if st == 'gt':
        for s in (1, -1):
            head.append(lamp((s * W * 0.3, 0.58, zF + 1), (0, -0.1, -1), 0.32, 0.07, 'head'))
        tail.append(lamp((0, 0.74, zR - 1), (0, 0, 1), W * 0.82, 0.05, 'tail'))
    elif st == 'proto':
        for s in (1, -1):
            head.append(lamp((s * W * 0.33, 0.5, zF + 1), (0, -0.08, -1), 0.26, 0.05, 'head'))
        tail.append(lamp((0, 0.56, zR - 1), (0, 0, 1), W * 0.9, 0.035, 'tail'))
    elif st == 'super':
        for s in (1, -1):
            head.append(lamp((s * W * 0.27, 0.52, zF + 1), (0, -0.1, -1), 0.3, 0.05, 'head'))
            tail.append(lamp((s * W * 0.3, 0.68, zR - 1), (0, 0, 1), 0.4, 0.05, 'tail'))
    elif st == 'rally':
        for s in (1, -1):
            head.append(lamp((s * W * 0.3, 0.72, zF + 1), (0, -0.1, -1), 0.34, 0.12, 'head'))
            tail.append(lamp((s * W * 0.33, 0.76, zR - 1), (0, 0, 1), 0.22, 0.12, 'tail'))
    else:
        head.append(lamp((0, 0.56, zF + 1), (0, -0.08, -1), W * 0.7, 0.03, 'head'))
        tail.append(lamp((0, 0.76, zR - 1), (0, 0, 1), W * 0.86, 0.04, 'tail'))
    # air intakes in the nose and the dark rear diffuser panel
    if st != 'rally':
        parts.append(lamp((0, 0.3, zF + 1), (0, 0, -1), W * (0.6 if st != 'proto' else 0.7), 0.13, 'grille'))
        for s in (1, -1):
            parts.append(lamp((s * W * 0.36, 0.3, zF + 1), (0, 0, -1), W * 0.16, 0.09, 'grille'))
    parts.append(lamp((0, 0.32, zR - 1), (0, 0, 1), W * 0.72, 0.2, 'grille'))
    parts = [p for p in parts if p]
    head = [h for h in head if h]
    tail = [t for t in tail if t]
    # mirrors
    zm = secs[[s[6] for s in secs].index('w')][0] + 0.08 if 'w' in [s[6] for s in secs] else 0.5
    stalks = []
    for s in (1, -1):
        parts.append(ellipsoid('mirror', (s * (W / 2 + 0.06), 0.88 * ys, zm), (0.1, 0.05, 0.07), 'paint', 16, 8))
        stalks.append(((s * (W / 2 - 0.08), 0.8 * ys, zm + 0.04), (s * (W / 2 + 0.02), 0.88 * ys, zm)))
        parts.append(tube('mstalk', stalks[-1], 0.015, 'black'))
    # rear aero per style
    wing_hinge = None
    if st in ('gt', 'proto'):
        span = W * (0.92 if st == 'proto' else 0.84)
        hw = 1.24 * ys if st == 'gt' else 1.0 * ys
        zw = zR + (0.3 if st == 'gt' else 0.28)
        parts.append(wing('rwmain', [(x, hw - 0.02 * (x / span * 2) ** 2, zw, 0.32, 0.08, 0.1) for x in (-span / 2, -span / 4, 0, span / 4, span / 2)], 'carbon'))
        flap_parts.append(wing('flap', [(x, hw + 0.08, zw - 0.17, 0.17, 0.06, 0.5) for x in (-span / 2, 0, span / 2)], 'carbon'))
        wing_hinge = (0, hw + 0.08, zw - 0.09)
        for s in (1, -1):
            parts.append(plate('rep', [(zw + 0.22, hw - 0.12), (zw + 0.22, hw + 0.12), (zw - 0.28, hw + 0.16), (zw - 0.28, hw - 0.08)], 0.012, 'carbon', x=s * (span / 2 + 0.007)))
            # swan-neck mounts hanging from the top of the wing
            tz = zw + 0.12
            parts.append(plate('neck', [(tz, hw + 0.03), (tz - 0.12, hw + 0.03), (tz - 0.05, 0.78 * ys), (tz + 0.14, 0.78 * ys)], 0.018, 'carbon', x=s * span * 0.24))
        if st == 'proto':
            parts.append(plate('fin', [(-0.62, 1.0 * ys), (zw + 0.1, hw + 0.05), (zw + 0.1, 0.7 * ys), (-0.62, 0.85 * ys)], 0.008, 'paint', x=0))
    elif st == 'super':
        zw = zR + 0.18
        flap_parts.append(wing('flap', [(x, 0.86 * ys, zw, 0.26, 0.05, 0.2) for x in (-W * 0.4, 0, W * 0.4)], 'carbon'))
        wing_hinge = (0, 0.86 * ys, zw + 0.13)
        for s in (1, -1):
            parts.append(box('vent', (0.3, 0.06, 0.5), (s * W * 0.3, 0.76 * ys, -b + 0.1), 'grille'))
    elif st == 'rally':
        parts.append(wing('roofwing', [(x, 1.2 * ys, zR + 0.2, 0.3, 0.05, -0.15) for x in (-W * 0.42, W * 0.42)], 'carbon'))
        for s in (1, -1):
            parts.append(plate('mudflap', [(-b - 0.42, 0.05), (-b - 0.42, 0.35), (-b - 0.44, 0.35), (-b - 0.44, 0.05)], 0.3, 'black', x=s * (spec['trackR'] / 2)))
        parts.append(box('grilleF', (W * 0.5, 0.18, 0.05), (0, 0.42, zF - 0.02), 'grille'))
    else:
        parts.append(wing('lip', [(x, 0.8 * ys, zR + 0.06, 0.14, 0.03, -0.2) for x in (-W * 0.4, W * 0.4)], 'carbon'))
    # exhausts
    if spec['engine'] != 'ev':
        for s in ((-1, 1) if spec['cylinders'] > 6 else (0,)):
            parts.append(lathe('exhaust', [(0.05, -0.12), (0.055, 0.0), (0.045, 0.0), (0.04, -0.1)], 16, [0, 0, 0], ['chrome'], center=(0, 0, 0)))
            o = parts[-1]
            o.data.transform(Matrix.Rotation(math.pi / 2, 4, 'Z'))
            o.data.transform(Matrix.Translation(B(s * 0.24, 0.3, zR + 0.04) - B(0, 0, 0)))
    nums = [
        ('doorL', (2.0, 0.55 * ys, zcab + 0.1), (-1, 0, 0), 0.42, 0.34, (0, 1, 0)),
        ('doorR', (-2.0, 0.55 * ys, zcab + 0.1), (1, 0, 0), 0.42, 0.34, (0, 1, 0)),
        ('hood', (0, 2.0, a - 0.1), (0, -1, 0), 0.34, 0.3, (0, 0, 1)),
    ]
    return dict(parts=parts, steer=steer_parts, flap=flap_parts, head=head, tail=tail, numbers=nums, body_name='shell', glass=glass, wheel_c=wheel_c, wing_hinge=wing_hinge, stalks=stalks)

# ----------------------------------------------------------------- assembly
SHELL = {}  # car id -> (body panels, mirror arms), what the cockpit is fitted to
def build_car(spec):
    clear_scene()
    setup_materials(spec)
    R = spec['wheelRadius']
    if spec['style'] == 'formula':
        res = build_formula(spec, R)
    else:
        res = build_closed(spec, R)
    body_src = [p for p in res['parts'] if p.name.startswith(res['body_name'])][0]
    SHELL[spec['id']] = (shell_of(globals(), [body_src] + ([res['glass']] if res.get('glass') else [])), res.get('stalks', []))
    numbers = []
    for (_, o, d, w, h, up) in res['numbers']:
        if abs(d[0]) > 0.5:  # side: sweep along z
            pts = [(o[0], o[1], o[2] + (t / 4 - 0.5) * w) for t in range(5)]
        else:  # top: sweep along x
            pts = [(o[0] + (t / 4 - 0.5) * w, o[1], o[2]) for t in range(5)]
        numbers.append(ribbon('number', body_src, pts, d, h, 'number', up=(0, 1, 0) if abs(d[0]) > 0.5 else (0, 0, 1)))
    out = {}
    out['body'] = join(res['parts'], 'body')
    if res.get('glass'):
        out['glass'] = res['glass']
    if res['flap']:
        flap = join(res['flap'], 'flap')
        hx, hy, hz = res['wing_hinge']
        # put the origin on the hinge so the game can rotate it
        flap.data.transform(Matrix.Translation(-(B(hx, hy, hz) - B(0, 0, 0))))
        flap.location = B(hx, hy, hz)
        out['flap'] = flap
    steer = join(res['steer'], 'steer')
    if steer:
        wc = res['wheel_c']
        steer.data.transform(Matrix.Translation(-(B(*wc) - B(0, 0, 0))))
        steer.location = B(*wc)
        out['steer'] = steer
    if res['head']:
        out['lights_head'] = join(res['head'], 'lights_head')
    if res['tail']:
        out['lights_tail'] = join(res['tail'], 'lights_tail')
    nums = [n for n in numbers if n]
    if nums:
        out['number'] = join(nums, 'number')
    wf_w = 0.3 if spec['style'] == 'formula' else 0.29
    wr_w = 0.4 if spec['style'] == 'formula' else 0.33
    wF, rimR = build_wheel(spec, R, wf_w, True, spec['style'])
    wR, _ = build_wheel(spec, R, wr_w, False, spec['style'])
    out['wheel_F'], out['wheel_R'] = wF, wR
    out['caliper_F'] = build_caliper(rimR, True)
    out['caliper_R'] = build_caliper(rimR, False)
    return out

def tri_count(objs):
    n = 0
    for o in objs:
        if o and o.type == 'MESH':
            o.data.calc_loop_triangles()
            n += len(o.data.loop_triangles)
    return n

def export(spec, objs, suffix=''):
    os.makedirs(OUT, exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs.values():
        o.select_set(True)
    path = os.path.join(OUT, spec['id'] + suffix + '.glb')
    bpy.ops.export_scene.gltf(
        filepath=path, export_format='GLB', use_selection=True, export_apply=True,
        export_yup=True, export_texcoords=True, export_normals=True, export_materials='EXPORT',
        export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14, export_draco_normal_quantization=10,
        export_vertex_color='ACTIVE' if suffix else 'NONE',
        export_cameras=False, export_lights=False, export_animations=False,
    )
    return path

def preview(spec, objs):
    scene = bpy.context.scene
    a, b = axles(spec)
    R = spec['wheelRadius']
    # place temporary wheel copies
    temps = []
    for (z, tr, key) in ((a, spec['trackF'], 'F'), (-b, spec['trackR'], 'R')):
        for s in (1, -1):
            w = objs['wheel_' + key].copy()
            w.data = objs['wheel_' + key].data
            link(w)
            w.location = B(s * tr / 2, R, z)
            if s < 0:
                w.scale = (-1, 1, 1)
            temps.append(w)
            c = objs['caliper_' + key].copy()
            link(c)
            c.location = B(s * tr / 2, R, z)
            if s < 0:
                c.scale = (-1, 1, 1)
            temps.append(c)
    # ground, lights, camera
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0))
    ground = bpy.context.active_object
    gm = bpy.data.materials.new('ground')
    gm.use_nodes = True
    gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.08, 0.085, 0.09, 1)
    gm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.6
    ground.data.materials.append(gm)
    temps.append(ground)
    sun = bpy.data.lights.new('sun', 'SUN')
    sun.energy = 4.0
    sun.angle = 0.05
    so = link(bpy.data.objects.new('sun', sun))
    so.rotation_euler = (math.radians(50), math.radians(10), math.radians(140))
    temps.append(so)
    world = bpy.data.worlds.new('w') if not scene.world else scene.world
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get('Background')
    bg.inputs['Color'].default_value = (0.55, 0.62, 0.72, 1)
    bg.inputs['Strength'].default_value = 0.9
    cam_data = bpy.data.cameras.new('cam')
    cam_data.lens = 42
    cam = link(bpy.data.objects.new('cam', cam_data))
    scene.camera = cam
    temps.append(cam)
    scene.render.engine = 'BLENDER_EEVEE'
    scene.render.resolution_x, scene.render.resolution_y = 1280, 720
    scene.render.film_transparent = False
    try:
        scene.view_settings.view_transform = 'AgX'
    except Exception:
        pass
    L = spec['dims']['length']
    views = {
        'front34': (L * 0.95, 1.5, L * 0.9),
        'rear34': (-L * 0.85, 1.7, -L * 0.95),
        'side': (L * 1.6, 0.8, 0.0),
        'top': (0.01, L * 1.5, 0.0),
    }
    os.makedirs(PREVIEW, exist_ok=True)
    for name, (x, y, z) in views.items():
        cam.location = B(x, y, z)
        target = B(0, 0.45, 0)
        d = target - cam.location
        cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = os.path.join(PREVIEW, f"{spec['id']}_{name}.png")
        bpy.ops.render.render(write_still=True)
    for t in temps:
        bpy.data.objects.remove(t, do_unlink=True)

def build_cockpit(spec):
    body, stalks = SHELL[spec['id']]
    clear_scene()
    setup_materials(spec)
    if spec['id'] == 'nightfall':
        # this car's body comes from tools/supercar: fit the cabin to that one
        bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'assets', 'vehicles', 'horizon_supercar_lod1.glb'))
        def outside(o):
            while o:
                if 'Wheel' in o.name or 'Mirror' in o.name or o.name.startswith(('Driver', 'Spoiler', 'Interior', 'InstrumentCluster', 'CentreScreen', 'Passenger')):
                    return False
                o = o.parent
            return True
        body = shell_of(globals(), [o for o in bpy.context.scene.objects if o.type == 'MESH' and outside(o)], ('M_CarPaint', 'M_Glass', 'M_GlossBlack', 'M_CarbonFiber'))
        clear_scene()
        setup_materials(spec)
        stalks = [((s * 0.80, 0.735, 0.76), (s * 0.96, 0.805, 0.69)) for s in (1, -1)]
    c = Cockpit(globals(), spec, body)
    c.stalks = stalks
    return c.build()

def main():
    for spec in SPECS:
        if ONLY and spec['id'] not in ONLY:
            continue
        objs = build_car(spec)
        print('CAR', spec['id'], 'tris', tri_count(objs.values()), {k: tri_count([v]) for k, v in objs.items()})
        if EXPORT and not COCKPITS_ONLY:
            print('EXPORTED', export(spec, objs))
        if PREVIEW:
            preview(spec, objs)
        objs = build_cockpit(spec)
        print('COCKPIT', spec['id'], 'tris', tri_count(objs.values()))
        if EXPORT:
            print('EXPORTED', export(spec, objs, '_cockpit'))

main()
