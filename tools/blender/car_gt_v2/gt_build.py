# car_gt_v2, stage by stage. In an open Blender (MCP or the text editor):
#   import gt_build; gt_build.shell(); ...   or  gt_build.run()
# Headless:  blender -b --factory-startup -P tools/blender/car_gt_v2/gt_build.py -- all
import os
import sys
import time
HERE = os.path.dirname(os.path.abspath(__file__))
for p in (HERE, os.path.join(HERE, '..', '..', 'supercar')):
    if p not in sys.path:
        sys.path.insert(0, p)
import bpy
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
SRC = os.path.join(ROOT, 'assets-src', 'vehicles', 'car_gt_v2')
STATE = {}


def reload_all():
    for n in ('common', 'body', 'panels', 'details', 'wheels', 'interior', 'gt_shape', 'gt_parts', 'gt_wheels', 'gt_cabin', 'gt_pack', 'gt_lods', 'gt_preview'):
        sys.modules.pop(n, None)


def wipe():
    """empty scene without losing the context of the open window"""
    for kind in (bpy.data.objects, bpy.data.meshes, bpy.data.curves, bpy.data.materials, bpy.data.images, bpy.data.cameras, bpy.data.lights, bpy.data.node_groups):
        for d in list(kind):
            kind.remove(d)
    for c in list(bpy.data.collections):
        bpy.data.collections.remove(c)
    reload_all()
    STATE.clear()


def shell():
    wipe()
    import gt_shape
    gt_shape.prepare()
    import panels
    t = time.time()
    parts, BS, CS, bm, cm = panels.build()
    STATE.update(parts=parts, BS=BS, CS=CS, bm=bm, cm=cm)
    return {'seconds': round(time.time() - t, 1), 'parts': {k: sum(len(p.vertices) - 2 for o in v for p in o.data.polygons) for k, v in parts.items()}}


def tri(objs):
    return sum(len(p.vertices) - 2 for o in objs if o.type == 'MESH' for p in o.data.polygons)


def outside():
    import gt_parts
    import gt_wheels
    S, t = STATE, time.time()
    d = gt_parts.build(S['BS'], S['CS'], S['bm'], S['cm'])
    S['parts'].update({k: [v] for k, v in d.items()})
    car = bpy.data.collections.get('Car') or bpy.data.collections.new('Car')
    if car.name not in bpy.context.scene.collection.children:
        bpy.context.scene.collection.children.link(car)
    S['car'], S['hubs'] = car, gt_wheels.build(car)
    return {'seconds': round(time.time() - t, 1), 'parts': {k: tri(v) for k, v in S['parts'].items()}, 'wheels': tri(car.objects)}


def inside():
    import gt_cabin
    S, t = STATE, time.time()
    parts, piv = gt_cabin.build(S['BS'], S['CS'], S['car'])
    S['parts'].update(parts)
    S['column'] = piv
    return {'seconds': round(time.time() - t, 1), 'parts': {k: tri(v) for k, v in parts.items()}, 'cabin': sum(tri(v) for v in parts.values())}


# the hierarchy of the exported car: group > parts; pivots sit where things turn
GROUPS = {
    'Body': ['Hood', 'FrontBumper', 'RearFender', 'EngineClam', 'RearBumper', 'FuelFlap', 'SideSkirt', 'RoofPanel', 'CanopyFrame', 'EngineCover', 'Seals', 'Badges'],
    'Aero': ['Splitter', 'Canards', 'IntakeBlades', 'SkirtBlades', 'Diffuser', 'WingMain', 'EngineLouvres'],
    'Details': ['FrontGrilles', 'HoodVents', 'SideDucts', 'FenderVents', 'RearGrille', 'Exhausts', 'Engine', 'ArchLiners', 'Floor', 'Extras', 'SunStrip'],
    'Glass': ['Windshield'],
    'Lights': ['HeadlampLens', 'HeadlampHousing', 'HeadlampLED', 'IndicatorFront', 'TaillightHousing', 'Taillight', 'BrakeLight', 'IndicatorRear', 'RainLight'],
    'Mirrors': ['Mirrors'],
    'Interior': ['Dashboard', 'DisplayPod', 'SwitchPanel', 'MirrorMount', 'CabinTub', 'RollCage', 'DriverSeat', 'Pedals', 'Display_Dash', 'Mirror_C'],
    'Driver': ['Driver_Helmet', 'Driver_Body', 'Arms'],
}
SLIM = {'EngineCover': 0.55, 'Windshield': 0.42, 'SideWindow': 0.55, 'CanopyFrame': 0.62, 'RoofPanel': 0.6, 'Seals': 0.6, 'FrontBumper': 0.80, 'RearFender': 0.84, 'HeadlampLens': 0.5}


def empty(name, coll, parent=None, at=(0, 0, 0), size=0.1):
    from common import B
    e = bpy.data.objects.new(name, None)
    e.empty_display_size = size
    coll.objects.link(e)
    e.location, e.parent = B(*at), parent
    return e


def rehang(o, coll):
    for c in list(o.users_collection):
        c.objects.unlink(o)
    coll.objects.link(o)


def pivot(o, at):
    """move an object's origin without moving the object"""
    from mathutils import Matrix, Vector
    from common import B
    p = B(*at)
    o.data.transform(Matrix.Translation(-p))
    o.location = p


def close_seam(o):
    """weld the two mirrored halves along the centre plane without gaps"""
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(o.data)
    mid = [v for v in bm.verts if abs(v.co.x) < 1.2e-3]
    for v in mid:
        v.co.x = 0
    bmesh.ops.remove_doubles(bm, verts=mid, dist=1.5e-3)
    walls = [f for f in bm.faces if all(abs(v.co.x) < 1e-6 for v in f.verts)]
    bmesh.ops.delete(bm, geom=walls, context='FACES')
    bm.to_mesh(o.data)
    bm.free()


def assemble():
    """names, parents, hinges, named empties"""
    import gt_shape, gt_parts, gt_cabin, panels
    from common import B, G, mirror, apply_mods
    from details import cast
    S, t = STATE, time.time()
    parts, car, BS, CS = S['parts'], S['car'], S['BS'], S['CS']
    canopy = ('EngineCover', 'Windshield', 'SideWindow', 'CanopyFrame', 'RoofPanel')
    for k, r in SLIM.items():
        for o in parts[k]:
            close_seam(o)
            m = o.modifiers.new('d', 'DECIMATE')
            m.ratio, m.use_collapse_triangulate = r, True
            apply_mods(o)
            if k != 'Seals':
                panels.shade_from(o, CS if k in canopy else BS)
    root = empty('car_gt_v2_LOD0', car, size=0.5)
    for g, names in GROUPS.items():
        e = empty(g, car, root)
        for n in names:
            objs = parts.pop(n)
            for i, o in enumerate(objs):
                if n != 'Arms':
                    o.name = o.data.name = n if len(objs) == 1 else f'{n}_{"LR"[i]}'
                    rehang(o, car)
                w = o.matrix_world.copy()
                o.parent = e
                o.matrix_world = w
    # doors turn about their front edge: skin, window, card and number go together
    for i, s in enumerate('LR'):
        sg = 1 if s == 'L' else -1
        hinge = (sg * 0.90, 0.45, 0.93)
        d = empty(f'door_{s}', car, root, hinge)
        for n in ('Door', 'SideWindow', 'DoorCard'):
            o = parts[n][i]
            o.name = o.data.name = {'Door': 'DoorSkin', 'SideWindow': 'SideWindow', 'DoorCard': 'DoorCard'}[n] + '_' + s
            rehang(o, car)
            o.data.transform(__import__('mathutils').Matrix.Translation(-B(*hinge)))
            o.parent, o.location = d, (0, 0, 0)
    for n in ('NumberPanels', 'DoorHandles'):
        o = parts[n][0]
        bpy.ops.object.select_all(action='DESELECT')
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.mesh.separate(type='LOOSE')
        bpy.ops.object.mode_set(mode='OBJECT')
        for p in list(bpy.context.selected_objects):
            s = 'L' if sum(v.co.x for v in p.data.vertices) > 0 else 'R'
            hinge = ((1 if s == 'L' else -1) * 0.90, 0.45, 0.93)
            p.name = p.data.name = f'{n}_{s}'
            rehang(p, car)
            p.data.transform(__import__('mathutils').Matrix.Translation(-B(*hinge)))
            p.parent, p.location = bpy.data.objects[f'door_{s}'], (0, 0, 0)
        parts.pop(n)
    for n in ('Door', 'SideWindow', 'DoorCard'):
        parts.pop(n)
    f = parts.pop('WingFlap')[0]
    rehang(f, car)
    pivot(f, gt_parts.FLAP)
    f.parent = root
    w = parts.pop('Wiper')[0]
    rehang(w, car)
    p, _ = cast(CS, 'top', -0.05, 1.215)
    pivot(w, p)
    w.parent = root
    col = S['column']
    col.parent = root
    for n in ('SteeringWheel', 'Column', 'Gloves'):
        o = parts.pop(n)[0]
        o.name = o.data.name = n
        rehang(o, car)
        o.parent = col
    if parts:
        raise RuntimeError('parts left over: ' + ', '.join(parts))
    for h in S['hubs'].values():
        h.parent = root
    # what the game reads
    ex = gt_shape.EXHAUST
    pts = {'exhaust_L': (ex[0], ex[1], ex[2]), 'exhaust_R': (-ex[0], ex[1], ex[2]), 'cam_cockpit': tuple(gt_cabin.EYE), 'cam_chase': (0, 1.95, -6.2), 'cam_bonnet': (0, 0.95, 1.15),
           'light_head_L': (0.700, 0.60, 2.20), 'light_head_R': (-0.700, 0.60, 2.20), 'light_tail_L': (0.70, 0.71, -2.02), 'light_tail_R': (-0.70, 0.71, -2.02), 'mirror_L': (1.012, 0.806, 0.62), 'mirror_R': (-1.012, 0.806, 0.62),
           'shoulder_L': tuple(gt_cabin.SHOULDER), 'shoulder_R': (2 * gt_cabin.DRIVER_X - gt_cabin.SHOULDER.x, gt_cabin.SHOULDER.y, gt_cabin.SHOULDER.z)}
    for n, at in pts.items():
        empty(n, car, root, at, 0.06)
    e = empty('wrist', car, bpy.data.objects['SteeringWheel'], tuple(gt_cabin.WRIST), 0.03)
    for c in (S['bm'], S['cm']):
        c.hide_render = c.hide_viewport = True
    return {'seconds': round(time.time() - t, 1), 'tris': tri(car.objects), 'objects': len(car.objects)}


def pack(samples=None):
    import gt_pack
    t = time.time()
    car = STATE['car']
    ms = [o for o in car.objects if o.type == 'MESH']
    sq = gt_pack.pack(ms)
    right = [o for o in ms if o.name in {f'{p}_{k}R' for p in ('Tyre', 'Rim', 'BrakeDisc', 'Caliper') for k in 'FR'}]
    seen, uniq = set(), []
    for o in ms:
        if o not in right and o.data not in seen:
            seen.add(o.data)
            uniq.append(o)
    gt_pack.unique_uv(uniq)
    gt_pack.share_wheel_uv(car)
    STATE['uniq'] = uniq
    return {'seconds': round(time.time() - t, 1), 'squeezed_faces': int(sq), 'materials': sorted({m.name for o in ms for m in o.data.materials})}


def bake():
    import gt_pack
    t = time.time()
    b = gt_pack.bake(STATE['uniq'])
    STATE['bake'] = b
    return {'seconds': round(time.time() - t, 1), 'filled': float((b['AO'][..., 3] > 0.5).mean()), 'paint_share': float((b['MASK'][..., 0] > 0.5).mean())}


def dress():
    import importlib, gt_pack
    t = time.time()
    base, orm = gt_pack.paint(STATE['bake'])
    gt_pack.store('unique_base', base, True)
    gt_pack.store('unique_orm', orm, False)
    gt_pack.materials()
    return {'seconds': round(time.time() - t, 1)}


def geometry():
    """everything up to the packed, unwrapped car"""
    return {'shell': shell()['seconds'], 'outside': outside()['seconds'], 'inside': inside()['cabin'], 'assemble': assemble(), 'pack': pack()}


def lods():
    import gt_lods
    t = time.time()
    r = gt_lods.build(STATE)
    r['seconds'] = round(time.time() - t, 1)
    return r


def save():
    """the editable source: working file with all levels, masters hidden"""
    os.makedirs(SRC, exist_ok=True)
    for m in [m for m in bpy.data.materials if m.users == 0]:
        bpy.data.materials.remove(m)
    bpy.context.preferences.filepaths.save_version = 0
    path = os.path.join(SRC, 'car_gt_v2.blend')
    bpy.ops.wm.save_as_mainfile(filepath=path, compress=True)
    return {'file': path, 'MB': round(os.path.getsize(path) / 1e6, 1)}


def export(path=None):
    """raw GLB with PNG textures; gt_ktx2.mjs turns those into KTX2 for the game"""
    path = path or os.path.join(SRC, 'export', 'car_gt_v2_raw.glb')
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    n = 0
    for c in ('Car', 'LOD1', 'LOD2', 'COL'):
        for o in bpy.data.collections[c].objects:
            o.hide_viewport = False
            o.hide_set(False)
            o.select_set(True)
            n += 1
    # roughness, metal and shade do well at half size; colour and slopes stay at 2K
    half = [bpy.data.images[n] for n in ('unique_orm', 'trim_orm', 'wheel_orm')]
    for im in half:
        im.scale(im.size[0] // 2, im.size[1] // 2)
    import contextlib, io, logging
    logging.disable(logging.WARNING)
    with contextlib.redirect_stdout(io.StringIO()):
        bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=False, export_texcoords=True, export_normals=True, export_tangents=False, export_materials='EXPORT', export_vertex_color='MATERIAL',
                              export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7, export_draco_position_quantization=14, export_draco_normal_quantization=10, export_draco_texcoord_quantization=14, export_draco_color_quantization=10,
                              export_image_format='AUTO', export_cameras=False, export_lights=False, export_animations=False, export_extras=False)
    for im in half:
        im.reload()
    return {'nodes': n, 'MB': round(os.path.getsize(path) / 1e6, 2)}


def run():
    return {'geometry': geometry(), 'bake': bake(), 'dress': dress(), 'lods': lods(), 'save': save(), 'export': export()}


if __name__ == '__main__' and '--' in sys.argv:
    print(run())
