# Horizon Run supercar: models the car, bakes and exports it.
#
#   python tools/supercar/textures.py                                     (once)
#   blender -b --factory-startup --python tools/supercar/build.py -- model [nobake]
#   blender -b tools/supercar/horizon_supercar.blend --python tools/supercar/build.py -- export
#   blender -b tools/supercar/horizon_supercar.blend --python tools/supercar/build.py -- render <dir> [final] [view ...]
#
# model   builds every part, unwraps, bakes ambient occlusion, saves the .blend
# export  writes assets/vehicles/horizon_supercar{,_lod1,_lod2}.glb
# render  presentation renders
import os
import sys
import time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from common import *

HERE = os.path.dirname(os.path.abspath(__file__))
BLEND = os.path.join(HERE, 'horizon_supercar.blend')
OUT = os.path.join(HERE, '..', '..', 'assets', 'vehicles')
ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['model']
T0 = time.time()


def log(*a):
    print(f'[{time.time() - T0:6.1f}s]', *a, flush=True)


GROUPS = {
    'Body': ['Hood', 'FrontBumper', 'FrontFender', 'Door', 'SideSkirt', 'RearFender', 'EngineClam', 'RearBumper', 'FuelFlap', 'RoofPanel', 'CanopyFrame', 'EngineCover', 'Seals', 'Splitter', 'FrontGrilles',
             'IntakeBlades', 'HoodVents', 'SkirtBlades', 'SideDucts', 'FenderVents', 'RearGrille', 'Exhausts', 'Diffuser', 'SpoilerStruts', 'EngineLouvres', 'Engine', 'ArchLiners', 'Floor', 'Wiper', 'Badges', 'NumberPanels', 'DoorHandles'],
    'Glass': ['Windshield', 'SideWindow', 'EngineGlass', 'HeadlampLens'],
    'Headlights': ['HeadlampHousing', 'HeadlampLED', 'IndicatorFront'],
    'Taillights': ['TaillightHousing', 'Taillight', 'BrakeLight', 'IndicatorRear', 'RainLight'],
    'Mirrors': ['Mirrors'],
    'Spoiler': ['Spoiler'],
    'Interior': ['Dashboard', 'InstrumentCluster', 'CentreScreen', 'CabinTub', 'CentreConsole', 'GearSelector', 'DoorPanels', 'DriverSeat', 'PassengerSeat', 'Pedals', 'Driver', 'SteeringPivot'],
}
# parts whose triangles can be thinned out without anybody noticing
THIN = {'DriverSeat': 0.34, 'PassengerSeat': 0.34, 'DoorPanels': 0.40, 'Dashboard': 0.55, 'CentreConsole': 0.6, 'EngineGlass': 0.12, 'SteeringWheel': 0.7, 'Windshield': 0.5, 'SideWindow': 0.6, 'RoofPanel': 0.6, 'CanopyFrame': 0.6, 'EngineCover': 0.6}


def decimate(o, ratio):
    m = o.modifiers.new('d', 'DECIMATE')
    m.ratio, m.use_collapse_triangulate = ratio, True
    return apply_mods(o)


def tris(objs):
    return sum(len(p.vertices) - 2 for o in objs for p in o.data.polygons)


def model():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    import panels
    import details
    import wheels
    import interior
    import materials
    import studio
    parts, BS, CS, bmaster, cmaster = panels.build()
    log('panels cut')
    d = details.build(BS, CS, bmaster, cmaster)
    hinge = d.pop('_hinge')
    parts.update({k: [v] for k, v in d.items()})
    log('details')
    parts.update({k: [v] for k, v in interior.build(BS, CS).items()})
    log('interior')
    for k, r in THIN.items():
        for o in parts.get(k, []):
            decimate(o, r)
            if k in ('Windshield', 'SideWindow', 'RoofPanel', 'CanopyFrame', 'EngineCover'):
                panels.shade_from(o, CS)
    car = bpy.data.collections.new('Car')
    bpy.context.scene.collection.children.link(car)

    def empty(name, parent=None, at=(0, 0, 0)):
        e = bpy.data.objects.new(name, None)
        e.empty_display_size = 0.12
        car.objects.link(e)
        e.location = B(*at)
        e.parent = parent
        return e
    root = empty('CarRoot')
    for g, names in GROUPS.items():
        e = empty(g, root, tuple(hinge) if g == 'Spoiler' else (0, 0, 0))
        for n in names:
            objs = parts.pop(n, None)
            if objs is None:
                raise RuntimeError('missing part ' + n)
            for i, o in enumerate(objs):
                o.name = n if len(objs) == 1 else f'{n}_{"LR"[i]}'
                if o.type == 'MESH':
                    o.data.name = o.name
                if g == 'Mirrors':
                    o.name = o.data.name = 'MirrorPair'
                if g == 'Spoiler':
                    o.data.transform(Matrix.Translation(-B(*hinge)))
                    o.location = (0, 0, 0)
                    o.name = o.data.name = 'SpoilerWing'
                o.parent = e
                for c in list(o.users_collection):
                    c.objects.unlink(o)
                car.objects.link(o)
        e.name = g  # free again now that the part of the same name is renamed
    for n in ('SteeringWheel', 'Column'):
        for o in parts.pop(n):
            for c in list(o.users_collection):
                c.objects.unlink(o)
            car.objects.link(o)
    if parts:
        raise RuntimeError('parts without a group: ' + ', '.join(parts))
    hubs = wheels.place(wheels.build(), car)
    for h in hubs.values():
        h.parent = root
    # masters stay in the file, hidden, for later edits
    src = bpy.data.collections.new('MasterSurfaces')
    bpy.context.scene.collection.children.link(src)
    for o in (bmaster, cmaster):
        for c in list(o.users_collection):
            c.objects.unlink(o)
        src.objects.link(o)
    for o in list(bpy.context.scene.collection.objects):
        print('  stray object', o.name)
        bpy.data.objects.remove(o, do_unlink=True)
    log('hierarchy')
    studio.setup(1600, 900, 96)
    materials.build()
    meshes = [o for o in car.objects if o.type == 'MESH']
    seen, uniq = set(), []
    for o in meshes:
        if o.data not in seen:
            seen.add(o.data)
            uniq.append(o)
    for o in uniq:
        bm = bmesh.new()
        bm.from_mesh(o.data)
        loose = [v for v in bm.verts if not v.link_faces]
        bmesh.ops.delete(bm, geom=loose, context='VERTS')
        bm.to_mesh(o.data) if loose else None
        bm.free()
        materials.detail_uv(o)
    materials.ao_uv(uniq)
    log('unwrapped', len(uniq), 'meshes')
    wheel = [o for o in uniq if o.name.split('_')[0] in ('Tyre', 'Rim', 'Hub', 'BrakeDisc', 'Caliper')]
    front = [o for o in wheel if o.name.endswith('F')]
    rear = [o for o in wheel if o.name.endswith('R')]
    body = [o for o in uniq if o not in wheel and o.name != 'Driver']
    driver = [o for o in uniq if o.name == 'Driver']
    if 'nobake' not in ARGS:
        materials.build(materials.bake_ao([body, driver, front, rear]))
        log('ambient occlusion baked')
    for o in uniq:
        n = [m.name for m in o.data.materials if m]
        used = {p.material_index for p in o.data.polygons}
        if len(used) < len(n):  # drop empty slots
            keep = sorted(used)
            remap = {k: i for i, k in enumerate(keep)}
            idx = [remap[p.material_index] for p in o.data.polygons]
            ms = [o.data.materials[k] for k in keep]
            o.data.materials.clear()
            for m in ms:
                o.data.materials.append(m)
            o.data.polygons.foreach_set('material_index', idx)
    for o in uniq:
        print(f'  {o.name:20s} {tris([o]):7d} tris  {[m.name for m in o.data.materials]}')
    log('triangles drawn', tris(meshes), 'stored', tris(uniq))
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=BLEND, compress=True)
    log('saved', BLEND, round(os.path.getsize(BLEND) / 1e6, 1), 'MB')


# ------------------------------------------------------------------- export
def strip_textures():
    """plain colours are enough far away"""
    for m in bpy.data.materials:
        if m.node_tree:
            for t in [n for n in m.node_tree.nodes if n.type in ('TEX_IMAGE', 'GROUP', 'NORMAL_MAP', 'UVMAP', 'SEPARATE_COLOR')]:
                m.node_tree.nodes.remove(t)


def gltf(path, objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.hide_set(False)
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=False, export_texcoords=True, export_normals=True, export_materials='EXPORT',
                              export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7, export_draco_position_quantization=15, export_draco_normal_quantization=11, export_draco_texcoord_quantization=13,
                              export_image_format='WEBP', export_image_quality=86, export_cameras=False, export_lights=False, export_animations=False, export_extras=False)
    log('exported', os.path.basename(path), round(os.path.getsize(path) / 1024), 'KB,', tris([o for o in objs if o.type == 'MESH']), 'triangles')


def surfaces():
    out = []
    for n in ('body_master', 'canopy_master'):
        o = bpy.data.objects[n]
        o.hide_viewport = False
        bpy.context.view_layer.update()
        out.append(Surface(o))
        o.hide_viewport = True
    return out


def lod1(car):
    """same hierarchy, about a fifth of the triangles, no parts below a few centimetres"""
    drop = ('Hub_', 'Engine', 'Pedals', 'GearSelector', 'Badges', 'Wiper', 'DoorHandles', 'Column', 'IndicatorFront', 'IndicatorRear', 'EngineGlass')
    keep = {'EngineLouvres', 'EngineCover', 'EngineClam'}
    for o in list(car.objects):
        if o.type == 'MESH' and o.name.startswith(drop) and not any(o.name.startswith(k) for k in keep):
            bpy.data.objects.remove(o, do_unlink=True)
    BS, CS = surfaces()
    canopy = ('RoofPanel', 'CanopyFrame', 'EngineCover', 'Windshield', 'SideWindow')
    skin = ('Hood', 'FrontBumper', 'FrontFender', 'Door_', 'SideSkirt', 'RearFender', 'EngineClam', 'RearBumper', 'FuelFlap')
    ratio = {'Tyre': 0.24, 'Rim': 0.22, 'BrakeDisc': 0.16, 'Caliper': 0.16, 'DriverSeat': 0.10, 'PassengerSeat': 0.10, 'DoorPanels': 0.10, 'Dashboard': 0.14, 'CentreConsole': 0.14, 'SteeringWheel': 0.22, 'Driver': 0.28, 'CabinTub': 0.3, 'Exhausts': 0.35}
    done = set()
    for o in car.objects:
        if o.type != 'MESH' or o.data in done:
            continue
        base = o.name.split('_')[0]
        if o.name.startswith(canopy + skin):
            decimate_shared(o, 0.20)
            shade_from(o, CS if o.name.startswith(canopy) else BS, tol=0.012)
        elif tris([o]) > 150:
            decimate_shared(o, ratio.get(base, 0.40))
        done.add(o.data)
    # the game puts the full version's materials on this one; tiny stand-in maps keep
    # both UV sets in the file
    for im in bpy.data.images:
        if im.size[0] > 4:
            im.scale(4, 4)
            im.pack()
    return list(car.objects)


def decimate_shared(o, ratio):
    """decimate a mesh that several objects may share"""
    users = [u for u in bpy.data.objects if u.data == o.data]
    old = o.data
    decimate(o, ratio)
    for u in users:
        u.data = o.data


def lod2(car):
    """silhouette only: one body, dark glass, lamps and plain wheels"""
    BS, CS = surfaces()
    by = lambda *n: [o for o in car.objects if o.type == 'MESH' and o.name.startswith(n)]
    dark = mat('M_InteriorPlastic')
    glass = mat('M_GlossBlack')
    root = car.objects['CarRoot']

    def merge(name, objs, count, surf=None, only=None):
        cp = [copy_obj(o) for o in objs]
        for c, o in zip(cp, objs):
            c.parent = None
            c.matrix_world = o.matrix_world.copy()
            c.data.transform(c.matrix_world)
            c.matrix_world = Matrix.Identity(4)
        j = join(cp, name)
        if only:
            j.data.materials.clear()
            j.data.materials.append(only)
            j.data.polygons.foreach_set('material_index', [0] * len(j.data.polygons))
        n = tris([j])
        if n > count:
            bm = bmesh.new()
            bm.from_mesh(j.data)
            bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.006)
            bm.to_mesh(j.data)
            bm.free()
            decimate(j, min(1, count / max(1, tris([j]))))
        if surf:
            shade_from(j, surf, tol=0.03, sharp=0.5)
        for u in list(j.data.uv_layers):
            j.data.uv_layers.remove(u)
        return j
    from panels import CENTRE_INTAKE, SIDE_INTAKE, REAR_MESH, ENGINE_GLASS, HEADLAMP

    def inside(poly, x, y):
        hit = False
        for i in range(len(poly)):
            (x1, y1), (x2, y2) = poly[i - 1], poly[i]
            if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
                hit = not hit
        return hit

    def skin(name, master, surf, count, mats, pick):
        """one closed, smooth surface straight from the master; pick(point) gives the
        material of a face, or None to leave a hole"""
        o = copy_obj(bpy.data.objects[master], name)
        o.data.materials.clear()
        for m in mats:
            o.data.materials.append(m)
        bm = bmesh.new()
        bm.from_mesh(o.data)
        kill = []
        for p in bm.faces:
            i = pick(G(p.calc_center_median()))
            if i is None:
                kill.append(p)
            else:
                p.material_index = i
        bmesh.ops.delete(bm, geom=kill, context='FACES')
        bm.to_mesh(o.data)
        bm.free()
        decimate(o, count / tris([o]))
        shade_from(o, surf, tol=0.05, sharp=0.3)
        for u in list(o.data.uv_layers):
            o.data.uv_layers.remove(u)
        return o

    def body_face(p):
        x = abs(p.x)
        if x > 0.86 and any(math.hypot(p.z - z, p.y - R) < ARCH for z in (ZF, ZR)):
            return None
        if p.z > 1.95 and p.y < 0.44 and (inside(CENTRE_INTAKE, x, p.y) or inside(SIDE_INTAKE, x, p.y)):
            return 1
        if p.z < -1.84 and inside(REAR_MESH, x, p.y) or p.z < -1.7 and p.y < 0.40 or p.y < 0.19:
            return 1
        return 1 if p.y > 0.35 and inside(HEADLAMP, x, p.z) else 0
    paint = mat('M_CarPaint')
    out = [
        skin('Body', 'body_master', BS, 3000, [paint, dark], body_face),
        skin('Greenhouse', 'canopy_master', CS, 620, [glass, paint], lambda p: 0 if p.z > -0.53 or inside(ENGINE_GLASS, p.x, p.z) else 1),
        merge('Aero', by('Splitter', 'SkirtBlades', 'Diffuser', 'SpoilerWing', 'SpoilerStruts'), 620, None, dark),
        merge('Cavities', by('SideDucts', 'ArchLiners', 'Floor'), 260, None, dark),
        merge('MirrorPods', by('MirrorPair'), 90, None, mat('M_CarPaint')),
        merge('HeadlampLED', by('HeadlampLED'), 60),
        merge('Taillight', by('Taillight', 'BrakeLight'), 70),
    ]
    keep = set(out)
    for h in ('FrontLeftWheel', 'FrontRightWheel', 'RearLeftWheel', 'RearRightWheel'):
        w = 0.265 if h.startswith('Front') else 0.335
        key = 'wheel_' + h[0]
        me = bpy.data.meshes.get(key)
        if not me:
            from details import lathe
            o = lathe(key, [(0.0005, w / 2 - 0.07), (0.10, w / 2 - 0.055), (0.262, w / 2 - 0.016), (0.285, w / 2), (R - 0.012, w / 2 - 0.002), (R, w / 2 - 0.02), (R, -w / 2 + 0.02), (R - 0.012, -w / 2), (0.20, -w / 2)], None,
                      axis='x', segs=18, mats=['M_Alloy', 'M_TyreRubber'], ids=[0, 0, 0, 1, 1, 1, 1, 1], angle=0.8)
            me = o.data
            bpy.data.objects.remove(o, do_unlink=True)
            me.name = key
        o = bpy.data.objects.new('Wheel_' + h.replace('Wheel', ''), me)
        car.objects.link(o)
        o.parent = car.objects[h.replace('Wheel', 'Spin')]
        keep.add(o)
    for o in out:
        for c in list(o.users_collection):
            c.objects.unlink(o)
        car.objects.link(o)
        o.parent = root
    names = [o.name.split('.')[0] for o in out]
    for o in list(car.objects):
        if o.type == 'MESH' and o not in keep:
            bpy.data.objects.remove(o, do_unlink=True)
    for g in ('Body', 'Glass', 'Headlights', 'Taillights', 'Mirrors', 'Spoiler', 'Interior', 'SteeringPivot'):
        o = car.objects.get(g)
        if o and o.type == 'EMPTY':
            bpy.data.objects.remove(o, do_unlink=True)
    for o, n in zip(out, names):
        o.name = o.data.name = n
    strip_textures()
    b = mat('M_TyreRubber').node_tree.nodes
    next(n for n in b if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'].default_value = (0.012, 0.012, 0.013, 1)
    return list(car.objects)


def export(which):
    os.makedirs(OUT, exist_ok=True)
    car = bpy.data.collections['Car']
    if which == '0':
        gltf(os.path.join(OUT, 'horizon_supercar.glb'), list(car.objects))
    elif which == '1':
        gltf(os.path.join(OUT, 'horizon_supercar_lod1.glb'), lod1(car))
    else:
        gltf(os.path.join(OUT, 'horizon_supercar_lod2.glb'), lod2(car))


if __name__ == '__main__':
    if ARGS[0] == 'model':
        model()
    elif ARGS[0] == 'export':
        export(ARGS[1] if len(ARGS) > 1 else '0')
    elif ARGS[0] == 'render':
        import studio
        import materials
        materials.layered_paint()
        cam = studio.reuse(1600, 900, 160) if 'final' in ARGS else studio.reuse(960, 540, 40)
        if 'nodriver' in ARGS or 'final' in ARGS:  # show car: nobody aboard, no race numbers
            for n in ('Driver', 'NumberPanels'):
                bpy.data.objects[n].hide_render = True
        for v in [a for a in ARGS[2:] if a in studio.VIEWS]:
            studio.shoot(cam, v, os.path.join(ARGS[1], f'r_{v}.png'))
        log('rendered')
