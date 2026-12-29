# Lighter versions and the collision shapes of car_gt_v2. All levels share origin,
# scale, materials and textures with LOD0.
from common import *
import gt_shape
import gt_wheels
from details import lathe

DROP1 = ('Engine_', 'Pedals', 'Badges', 'DoorHandles', 'Wiper', 'Column', 'IndicatorFront', 'MirrorMount', 'Mirror_C')
RATIO1 = {'SteeringWheel': 0.16, 'Gloves': 0.16, 'SwitchPanel': 0.05, 'DriverSeat': 0.16, 'RollCage': 0.30, 'CabinTub': 0.14, 'Dashboard': 0.16, 'DisplayPod': 0.3, 'Driver_Helmet': 0.42, 'Driver_Body': 0.24, 'Arm_Upper': 0.4, 'Arm_Fore': 0.4,
          'DoorCard': 0.2, 'Extras': 0.25, 'HeadlampHousing': 0.4, 'HeadlampLED': 0.4, 'FrontGrilles': 0.5, 'HoodVents': 0.45, 'Exhausts': 0.35, 'Diffuser': 0.55, 'WingMain': 0.42, 'WingFlap': 0.55, 'EngineLouvres': 0.5, 'Splitter': 0.6, 'Canards': 0.6,
          'IntakeBlades': 0.6, 'SkirtBlades': 0.5, 'SideDucts': 0.5, 'RearGrille': 0.5, 'Mirrors': 0.45, 'ArchLiners': 0.5, 'Seals': 0.25, 'SunStrip': 0.5, 'NumberPanels': 0.25, 'Tyre': 0.40, 'Rim': 0.24, 'BrakeDisc': 0.24, 'Caliper': 0.16}
SKIN = ('Hood', 'FrontBumper', 'RearFender', 'EngineClam', 'RearBumper', 'FuelFlap', 'SideSkirt', 'DoorSkin')
CANOPY = ('EngineCover', 'Windshield', 'SideWindow', 'CanopyFrame', 'RoofPanel')


def count(objs):
    return sum(len(p.vertices) - 2 for o in objs if o.type == 'MESH' for p in o.data.polygons)


def shrink(o, ratio):
    m = o.modifiers.new('d', 'DECIMATE')
    m.ratio, m.use_collapse_triangulate = max(0.002, min(1, ratio)), True
    return apply_mods(o)


def flat_copy(o):
    """a copy with its place in the car baked into the mesh"""
    c = copy_obj(o)
    w = o.matrix_world.copy()
    c.parent = None
    c.matrix_world = Matrix.Identity(4)
    c.data.transform(w)
    return c


def home(o, coll, parent=None):
    for c in list(o.users_collection):
        c.objects.unlink(o)
    coll.objects.link(o)
    o.parent = parent
    return o


def node(name, coll, parent=None, at=None):
    e = bpy.data.objects.new(name, None)
    coll.objects.link(e)
    e.empty_display_size, e.parent = 0.08, parent
    if at is not None:
        e.location = at
    return e


def fresh(name):
    c = bpy.data.collections.get(name)
    if c:
        for o in list(c.objects):
            bpy.data.objects.remove(o, do_unlink=True)
    else:
        c = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(c)
    return c


def wheels_into(level, coll, root, spin_mesh, fixed_mesh):
    for key, z, tr in (('F', ZF, TRACK_F), ('R', ZR, TRACK_R)):
        for side in 'LR':
            sg = 1 if side == 'L' else -1
            hub = node(f'wheel_{key}{side}_LOD{level}', coll, root, B(sg * tr / 2, R, z))
            spin = node(f'spin_{key}{side}_LOD{level}', coll, hub)
            o = spin_mesh(key, side)
            o.name = o.data.name = f'Wheel_{key}{side}_LOD{level}'
            home(o, coll, spin)
            f = fixed_mesh(key, side) if fixed_mesh else None
            if f:
                f.name = f.data.name = f'Caliper_{key}{side}_LOD{level}'
                home(f, coll, hub)


def lod1(S):
    from panels import shade_from
    coll, car = fresh('LOD1'), S['car']
    root = node('car_gt_v2_LOD1', coll)
    body, cabin = [], []
    for o in [o for o in car.objects if o.type == 'MESH']:
        n = o.name
        if n.startswith(DROP1) or n == 'Engine' or n.startswith(('Tyre', 'Rim', 'BrakeDisc', 'Caliper', 'WingFlap')):
            continue
        c = flat_copy(o)
        base = next((k for k in RATIO1 if n.startswith(k)), None)
        if n.startswith(SKIN + CANOPY):
            shrink(c, 0.27 if n.startswith(SKIN) else 0.24)
            shade_from(c, S['CS'] if n.startswith(CANOPY) else S['BS'], tol=0.012)
        elif count([c]) > 60:
            shrink(c, RATIO1.get(base, 0.5))
        inside = n.startswith(('Dash', 'Display', 'Switch', 'CabinTub', 'RollCage', 'DriverSeat', 'Driver_', 'Arm_', 'SteeringWheel', 'Gloves', 'DoorCard'))
        (cabin if inside else body).append(c)
    home(join(body, 'Body_LOD1'), coll, root)
    home(join(cabin, 'Cabin_LOD1'), coll, root)
    f0 = bpy.data.objects['WingFlap']
    f = copy_obj(f0, 'WingFlap_LOD1')
    shrink(f, 0.5)
    home(f, coll, root)
    f.location = f0.location

    def spin(key, side):
        cp = [shrink(copy_obj(bpy.data.objects[f'{p}_{key}{side}']), RATIO1[p]) for p in ('Tyre', 'Rim', 'BrakeDisc')]
        for c in cp:
            c.parent, c.matrix_world = None, Matrix.Identity(4)
        return join(cp, 'w')

    def fixed(key, side):
        c = shrink(copy_obj(bpy.data.objects[f'Caliper_{key}{side}']), RATIO1['Caliper'])
        c.parent, c.matrix_world = None, Matrix.Identity(4)
        return c
    wheels_into(1, coll, root, spin, fixed)
    return coll


def lod2(S):
    """silhouette: skin with its livery, dark glass, lamps, wing and plain wheels"""
    from panels import shade_from
    coll, car = fresh('LOD2'), S['car']
    root = node('car_gt_v2_LOD2', coll)

    def merged(names, target, surf, weld=0.0, tol=0.04):
        cp = [flat_copy(o) for o in car.objects if o.type == 'MESH' and o.name.startswith(names)]
        j = join(cp, 'm')
        if weld:
            bm = bmesh.new()
            bm.from_mesh(j.data)
            # the folded-in edges of the panels are invisible from here
            for _ in range(1):
                kill = []
                for f in bm.faces:
                    _, n, d = surf.nearest(f.calc_center_median())
                    if d > 0.0035 or n.dot(f.normal) < 0.3:
                        kill.append(f)
                bmesh.ops.delete(bm, geom=kill, context='FACES')
            bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=weld)
            bm.to_mesh(j.data)
            bm.free()
        n = count([j])
        if n > target:
            shrink(j, target / n)
        if surf:
            shade_from(j, surf, tol=tol, sharp=0.3)
        return j
    parts = [
        merged(('Hood', 'FrontBumper', 'RearFender', 'EngineClam', 'RearBumper', 'SideSkirt', 'DoorSkin', 'FuelFlap'), 2720, S['BS'], 0.0055),
        merged(('EngineCover', 'RoofPanel', 'CanopyFrame'), 620, S['CS'], 0.0055),
        merged(('Windshield', 'SideWindow'), 240, S['CS']),
        merged(('Splitter', 'SkirtBlades', 'Diffuser'), 520, None),
        merged(('WingMain',), 330, None),
        merged(('FrontGrilles', 'RearGrille', 'SideDucts', 'ArchLiners', 'Floor'), 520, None),
        merged(('EngineLouvres',), 130, None),
        merged(('Mirrors',), 100, None),
        merged(('HeadlampHousing', 'HeadlampLED'), 160, None),
        merged(('Taillight', 'BrakeLight', 'RainLight'), 150, None),
        merged(('Driver_Helmet', 'Dashboard', 'DriverSeat', 'CabinTub'), 480, None),
        merged(('NumberPanels',), 48, None),
    ]
    home(join(parts, 'Body_LOD2'), coll, root)
    f0 = bpy.data.objects['WingFlap']
    f = copy_obj(f0, 'WingFlap_LOD2')
    shrink(f, 0.2)
    home(f, coll, root)
    f.location = f0.location

    def spin(key, side):
        cp = [shrink(copy_obj(bpy.data.objects[f'{p}_{key}{side}']), r) for p, r in (('Tyre', 0.125), ('Rim', 0.062))]
        for c in cp:
            c.parent, c.matrix_world = None, Matrix.Identity(4)
        return join(cp, 'w')
    wheels_into(2, coll, root, spin, None)
    return coll


def collision(S):
    """convex hulls: lower body, cabin, wing; a drum per wheel"""
    coll, car = fresh('COL'), S['car']
    root = node('car_gt_v2_COL', coll)

    def hull(name, names, target, keep=lambda v: True):
        pts = [o.matrix_world @ v.co for o in car.objects if o.type == 'MESH' and o.name.startswith(names) for v in o.data.vertices]
        pts = [p for p in pts if keep(p)]
        bm = bmesh.new()
        for p in pts[::max(1, len(pts) // 2500)] + [f(pts, key=lambda p: p[i]) for i in range(3) for f in (min, max)]:
            bm.verts.new(p)
        r = bmesh.ops.convex_hull(bm, input=bm.verts)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
        o = from_bm(name, bm, (), smooth=False)
        shrink(o, target / count([o]))
        bm = bmesh.new()              # thinning may dent it: make it convex again
        bm.from_mesh(o.data)
        r = bmesh.ops.convex_hull(bm, input=bm.verts)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(o.data)
        bm.free()
        o.data.materials.clear()
        for l in list(o.data.uv_layers):
            o.data.uv_layers.remove(l)
        home(o, coll, root)
    hull('body_COL', ('Hood', 'FrontBumper', 'RearFender', 'EngineClam', 'RearBumper', 'SideSkirt', 'DoorSkin', 'Splitter', 'SkirtBlades'), 90)
    hull('cabin_COL', ('RoofPanel', 'CanopyFrame', 'EngineCover', 'Windshield', 'SideWindow'), 60)
    hull('wing_COL', ('WingMain',), 24, lambda p: p.z > 0.94 and -p.y < -1.92)
    for key, z, tr, w in (('F', ZF, TRACK_F, 0.30), ('R', ZR, TRACK_R, 0.325)):
        for side in 'LR':
            o = lathe(f'wheel_{key}{side}_COL', [(0.0005, -w / 2), (R, -w / 2), (R, w / 2), (0.0005, w / 2)], 'GT_Wheel', axis='x', segs=12)
            o.data.materials.clear()
            home(o, coll, root)
            o.location = B((1 if side == 'L' else -1) * tr / 2, R, z)
    return coll


def build(S):
    out = {'LOD0': count(S['car'].objects)}
    for name, c in (('LOD1', lod1(S)), ('LOD2', lod2(S)), ('COL', collision(S))):
        out[name] = count(c.objects)
        for o in c.objects:
            o.hide_render = True
        lc = bpy.context.view_layer.layer_collection.children.get(name)
    for name in ('LOD1', 'LOD2'):       # collapsing leaves needles and stray points behind
        for o in bpy.data.collections[name].objects:
            if o.type == 'MESH':
                bm = bmesh.new()
                bm.from_mesh(o.data)
                bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.calc_area() < 1e-9], context='FACES_ONLY')
                bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
                bm.to_mesh(o.data)
                bm.free()
        out[name] = count(bpy.data.collections[name].objects)
    for m in bpy.data.meshes:
        m.validate(verbose=False)
    bpy.context.view_layer.update()
    return out
