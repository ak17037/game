# Shared modelling helpers for the Horizon Run supercar (Blender 5.x).
# Coordinates are written in game space: x left, y up, z forward, metres, ground
# at y = 0, z = 0 at the centre of gravity. B() converts to Blender space.
import bpy, bmesh, math
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

# physics dimensions of the NIGHTFALL slot (src/core/data.js)
WHEELBASE, FRONT_WEIGHT = 2.70, 0.42
ZF, ZR = WHEELBASE * (1 - FRONT_WEIGHT), -WHEELBASE * FRONT_WEIGHT
TRACK_F, TRACK_R, R = 1.70, 1.66, 0.345
ARCH = R + 0.047


def B(x, y, z):
    return Vector((x, -z, y))


def G(v):
    return Vector((v.x, v.z, -v.y))


def link(o, coll=None):
    (coll or bpy.context.scene.collection).objects.link(o)
    return o


def mat(name):
    return bpy.data.materials.get(name) or bpy.data.materials.new(name)


def activate(o):
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    bpy.context.view_layer.objects.active = o


def apply_mods(o):
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    old = o.data
    o.modifiers.clear()
    o.data = me
    me.name = o.name
    if old.users == 0:
        bpy.data.meshes.remove(old)
    return o


def new_mesh(name, verts, faces, mats=(), fmat=None, smooth=True):
    """verts in game space"""
    me = bpy.data.meshes.new(name)
    me.from_pydata([B(*v) for v in verts], [], faces)
    for m in mats:
        me.materials.append(mat(m))
    if fmat:
        me.polygons.foreach_set('material_index', fmat)
    me.polygons.foreach_set('use_smooth', [smooth] * len(me.polygons))
    me.validate()
    return link(bpy.data.objects.new(name, me))


def from_bm(name, bm, mats=(), smooth=True):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for m in mats:
        me.materials.append(mat(m))
    me.polygons.foreach_set('use_smooth', [smooth] * len(me.polygons))
    return link(bpy.data.objects.new(name, me))


def join(objs, name):
    objs = [o for o in objs if o]
    if not objs:
        return None
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.name = o.data.name = name
    return o


def copy_obj(o, name=None):
    c = o.copy()
    c.data = o.data.copy()
    c.hide_viewport = c.hide_render = False
    if name:
        c.name = c.data.name = name
    return link(c)


def mirror(o, name=None):
    """mirrored copy across the car's centre plane, transform baked in"""
    c = copy_obj(o, name)
    c.data.transform(c.matrix_world)
    c.matrix_world = Matrix.Identity(4)
    c.data.transform(Matrix.Scale(-1, 4, Vector((1, 0, 0))))
    c.data.flip_normals()
    return c


def boolean(o, cutter, op='DIFFERENCE', keep=False):
    """MANIFOLD is fast and copes with fine detail; EXACT is the fallback for
    operands that are not watertight."""
    src, before = o.data.copy(), len(o.data.polygons)
    for solver in ('MANIFOLD', 'EXACT'):
        m = o.modifiers.new('b', 'BOOLEAN')
        m.operation, m.object, m.solver = op, cutter, solver
        apply_mods(o)
        if len(o.data.polygons) and not (op == 'DIFFERENCE' and len(o.data.polygons) < before * 0.3):
            break
        o.data = src.copy()
    else:
        raise RuntimeError(f'boolean failed: {o.name} {op} {cutter.name} ({before} faces before)')
    bpy.data.meshes.remove(src)
    if not keep:
        bpy.data.objects.remove(cutter, do_unlink=True)
    return o


def bevel(o, width, segments=2, angle=0.6, harden=False):
    m = o.modifiers.new('bev', 'BEVEL')
    m.width, m.segments, m.limit_method, m.angle_limit = width, segments, 'ANGLE', angle
    m.harden_normals = harden
    return apply_mods(o)


def smooth_angle(o, angle=0.6):
    activate(o)
    bpy.ops.object.shade_smooth_by_angle(angle=angle)
    return o


def subsurf(o, levels):
    m = o.modifiers.new('s', 'SUBSURF')
    m.levels = m.render_levels = levels
    m.quality = 4
    return apply_mods(o)


# ------------------------------------------------------------- 2D curves
def catmull(pts, n=8, closed=False):
    P = [np.array(p, float) for p in pts]
    m, out = len(P), []
    for i in range(m if closed else m - 1):
        g = (lambda k: P[k % m]) if closed else (lambda k: P[min(max(k, 0), m - 1)])
        p0, p1, p2, p3 = g(i - 1), g(i), g(i + 1), g(i + 2)
        for s in range(n):
            t = s / n
            out.append(0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    if not closed:
        out.append(P[-1])
    return [tuple(p) for p in out]


def rounded(poly, radii, seg=6):
    """closed polygon with every corner rounded; radii: one number or one per corner"""
    n, out = len(poly), []
    if not hasattr(radii, '__len__'):
        radii = [radii] * n
    for i in range(n):
        p, a, b = np.array(poly[i], float), np.array(poly[i - 1], float), np.array(poly[(i + 1) % n], float)
        da, db = a - p, b - p
        la, lb = np.linalg.norm(da), np.linalg.norm(db)
        r = min(radii[i], la * 0.49, lb * 0.49)
        if r <= 1e-5:
            out.append(tuple(p))
            continue
        s, e = p + da / la * r, p + db / lb * r
        for k in range(seg + 1):
            t = k / seg
            out.append(tuple((1 - t) ** 2 * s + 2 * t * (1 - t) * p + t * t * e))
    return out


def area(poly):
    return 0.5 * sum(poly[i - 1][0] * poly[i][1] - poly[i][0] * poly[i - 1][1] for i in range(len(poly)))


# ------------------------------------------------------------- cutters
# A frame maps (u, v, w) to game space: (u, v) is the drawing plane, w the cut depth.
FRAMES = {
    'side': lambda u, v, w: (w, v, u),    # drawn as (z, y), cuts along x
    'top': lambda u, v, w: (u, w, v),     # drawn as (x, z), cuts along y
    'front': lambda u, v, w: (u, v, w),   # drawn as (x, y), cuts along z
}


def fix_normals(o):
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(o.data)
    bm.free()
    return o


def prism(name, poly, frame, w0, w1, mats=()):
    f = FRAMES[frame] if isinstance(frame, str) else frame
    n = len(poly)
    vs = [f(u, v, w0) for u, v in poly] + [f(u, v, w1) for u, v in poly]
    fs = [list(range(n)), list(range(2 * n - 1, n - 1, -1))] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)]
    return fix_normals(new_mesh(name, vs, fs, mats, smooth=False))


def groove(name, line, frame, w0, w1, width=0.004, closed=False):
    """thin wall along a drawn line: subtracting it leaves a panel gap"""
    f = FRAMES[frame] if isinstance(frame, str) else frame
    P = [np.array(p, float) for p in line]
    n = len(P)
    L, Rr = [], []
    for i in range(n):
        a = P[i - 1] if (i or closed) else P[i]
        b = P[(i + 1) % n] if (i < n - 1 or closed) else P[i]
        t = b - a
        t = t / (np.linalg.norm(t) + 1e-12)
        nrm = np.array([-t[1], t[0]]) * width / 2
        L.append(P[i] + nrm)
        Rr.append(P[i] - nrm)
    vs = [f(*p, w0) for p in L] + [f(*p, w0) for p in Rr] + [f(*p, w1) for p in L] + [f(*p, w1) for p in Rr]
    fs = []
    for i in range(n if closed else n - 1):
        j = (i + 1) % n
        fs += [[i, j, n + j, n + i], [2 * n + i, 3 * n + i, 3 * n + j, 2 * n + j], [i, 2 * n + i, 2 * n + j, j], [n + i, n + j, 3 * n + j, 3 * n + i]]
    if not closed:
        fs += [[0, n, 3 * n, 2 * n], [n - 1, 3 * n - 1, 4 * n - 1, 2 * n - 1]]
    return fix_normals(new_mesh(name, vs, fs, smooth=False))


# ------------------------------------------------------------- surfaces
class Surface:
    """a finished smooth surface to project on and to take shading normals from"""
    def __init__(self, o):
        me = o.data
        me.calc_loop_triangles()
        self.co = np.empty(len(me.vertices) * 3)
        me.vertices.foreach_get('co', self.co)
        self.co = self.co.reshape(-1, 3)
        self.no = np.empty(len(me.vertices) * 3)
        me.vertices.foreach_get('normal', self.no)
        self.no = self.no.reshape(-1, 3)
        self.tris = [tuple(t.vertices) for t in me.loop_triangles]
        self.bvh = BVHTree.FromPolygons([Vector(c) for c in self.co], self.tris)

    def normal_at(self, idx, p):
        a, b, c = self.tris[idx]
        A, Bv, C = self.co[a], self.co[b], self.co[c]
        v0, v1, v2 = Bv - A, C - A, np.array(p) - A
        d00, d01, d11, d20, d21 = v0 @ v0, v0 @ v1, v1 @ v1, v2 @ v0, v2 @ v1
        den = d00 * d11 - d01 * d01
        if abs(den) < 1e-18:
            return Vector(self.no[a])
        v, w = (d11 * d20 - d01 * d21) / den, (d00 * d21 - d01 * d20) / den
        n = self.no[a] * (1 - v - w) + self.no[b] * v + self.no[c] * w
        return Vector(n).normalized()

    def nearest(self, p):
        loc, nrm, idx, dist = self.bvh.find_nearest(Vector(p))
        return loc, self.normal_at(idx, loc), dist

    def cast(self, origin, direction):
        """ray in game space -> (point, normal) in game space"""
        loc, nrm, idx, dist = self.bvh.ray_cast(B(*origin), B(*direction).normalized())
        if loc is None:
            return None
        return G(loc), G(self.normal_at(idx, loc))


def shade_from(o, surf, tol=0.0025, sharp=0.7):
    """Copy shading normals from the uncut surface, so booleans and decimation
    never show up in the reflections. Cut walls keep their own flat normals."""
    me = o.data
    nl = []
    vcache = {}
    for v in me.vertices:
        loc, n, d = surf.nearest(v.co)
        vcache[v.index] = (n, d)
    cn = [tuple(c.vector) for c in me.corner_normals]
    for p in me.polygons:
        for li in p.loop_indices:
            vi = me.loops[li].vertex_index
            n, d = vcache[vi]
            nl.append(tuple(n) if d < tol and n.dot(p.normal) > sharp else cn[li])
    me.normals_split_custom_set(nl)
    return o
