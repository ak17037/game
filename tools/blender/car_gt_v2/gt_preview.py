# Quick looks while modelling and the final preview set.
from common import *
import os

VIEWS = {
    'front34': ((4.1, 1.45, 5.3), (0.05, 0.50, 0.25), 44), 'rear34': ((-4.3, 1.65, -5.9), (0.0, 0.60, -0.25), 42),
    'side': ((10.0, 1.00, 0.0), (0, 0.62, 0.0), 58), 'front': ((0, 0.95, 8.5), (0, 0.52, 0), 75), 'rear': ((0, 1.05, -8.5), (0, 0.55, 0), 75),
    'top': ((0.01, 10.0, 0.0), (0, 0, 0.0), 55), 'close_front': ((1.95, 0.95, 4.0), (0.45, 0.45, 1.9), 50), 'close_wheel': ((2.7, 0.65, 2.3), (0.9, 0.38, 1.50), 58),
    'close_rear': ((-1.9, 1.15, -4.0), (-0.3, 0.62, -1.7), 50), 'flank': ((3.6, 0.95, -0.6), (0.6, 0.5, -0.45), 50),
    'cockpit': ((0.36, 0.985, -0.215), (0.30, 0.80, 1.0), 20), 'cabin': ((-0.55, 1.02, -0.30), (0.35, 0.68, 0.45), 20), 'over': ((1.5, 2.0, 1.2), (0.1, 0.65, 0.05), 40),
}


def quick(names, folder, w=960, h=540, shading='SOLID', eevee=False):
    """viewport-style pictures without materials, or Eevee with them"""
    sc = bpy.context.scene
    cam = bpy.data.objects.get('pv_cam')
    if not cam:
        cam = link(bpy.data.objects.new('pv_cam', bpy.data.cameras.new('pv_cam')))
    sc.camera = cam
    sc.render.engine = 'BLENDER_EEVEE' if eevee else 'BLENDER_WORKBENCH'
    if not eevee:
        s = sc.display.shading
        s.light, s.color_type, s.show_cavity, s.show_shadows = 'STUDIO', 'MATERIAL', True, False
        s.show_backface_culling = False
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
    sc.render.image_settings.file_format = 'JPEG'
    os.makedirs(folder, exist_ok=True)
    out = []
    for n in names:
        at, to, lens = VIEWS[n]
        cam.data.lens, cam.data.clip_start = lens, 0.02
        cam.location = B(*at)
        cam.rotation_euler = (B(*to) - B(*at)).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(folder, n + '.jpg')
        bpy.ops.render.render(write_still=True)
        out.append(sc.render.filepath)
    return out


def studio(hdr=None, strength=0.9, sun=(2.6, (0.75, 0.25, 0.6))):
    """soft sky, one sun and a tarmac-grey floor for looks in Eevee"""
    sc = bpy.context.scene
    w = bpy.data.worlds.get('gt_sky') or bpy.data.worlds.new('gt_sky')
    sc.world = w
    w.use_nodes = True
    nt = w.node_tree
    nt.nodes.clear()
    bg, out = nt.nodes.new('ShaderNodeBackground'), nt.nodes.new('ShaderNodeOutputWorld')
    nt.links.new(bg.outputs[0], out.inputs[0])
    bg.inputs[1].default_value = strength
    if hdr:
        t = nt.nodes.new('ShaderNodeTexEnvironment')
        t.image = bpy.data.images.load(hdr, check_existing=True)
        nt.links.new(t.outputs[0], bg.inputs[0])
    else:
        bg.inputs[0].default_value = (0.45, 0.55, 0.70, 1)
    s = bpy.data.objects.get('gt_sun') or link(bpy.data.objects.new('gt_sun', bpy.data.lights.new('gt_sun', 'SUN')))
    s.data.energy, s.data.angle, s.rotation_euler = sun[0], 0.02, sun[1]
    if not bpy.data.objects.get('gt_floor'):
        f = new_mesh('gt_floor', [(-40, 0, -40), (40, 0, -40), (40, 0, 40), (-40, 0, 40)], [[0, 1, 2, 3]], ['gt_floor'])
        m = mat('gt_floor')
        m.use_nodes = True
        b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value = (0.09, 0.09, 0.095, 1), 0.75
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'AgX - Medium High Contrast'
    try:
        sc.eevee.use_raytracing = True
        sc.eevee.taa_render_samples = 32
    except Exception:
        pass


def only(level):
    """show one level: LOD0, LOD1, LOD2 or COL"""
    for name, lv in (('Car', 'LOD0'), ('LOD1', 'LOD1'), ('LOD2', 'LOD2'), ('COL', 'COL')):
        c = bpy.data.collections.get(name)
        for o in c.objects if c else ():
            o.hide_render = lv != level


def checks():
    """what a validator would ask: scales, normals, loose or needle geometry, height, budgets"""
    from mathutils import Vector as V
    out = {}
    for name in ('Car', 'LOD1', 'LOD2', 'COL'):
        obs = bpy.data.collections[name].objects
        ms = [o for o in obs if o.type == 'MESH']
        pts = [o.matrix_world @ V(c) for o in ms for c in o.bound_box]
        d = {'tris': sum(len(p.vertices) - 2 for o in ms for p in o.data.polygons), 'bad_scale': [o.name for o in obs if any(abs(s - 1) > 1e-5 for s in o.scale)],
             'size_xyz': [round(max(p[i] for p in pts) - min(p[i] for p in pts), 3) for i in (0, 2, 1)], 'lowest': round(min(p.z for p in pts), 4), 'materials': sorted({m.name for o in ms for m in o.data.materials if m}), 'draw_groups': sum(len(o.data.materials) for o in ms)}
        zero = sum(1 for o in ms for p in o.data.polygons if p.area < 1e-10)
        loose = 0
        for o in ms:
            used = set(v for p in o.data.polygons for v in p.vertices)
            loose += len(o.data.vertices) - len(used)
        d['zero_area'], d['loose_verts'] = zero, loose
        out[name] = d
    return out


def facing(names=('Hood', 'FrontBumper', 'RearFender', 'DoorSkin_L', 'DoorSkin_R', 'RearBumper', 'RoofPanel', 'WingMain', 'Tyre_FL', 'Tyre_FR', 'Tyre_RR', 'Dashboard', 'Splitter')):
    """share of the area that looks away from its own ray: back faces seen from outside"""
    from mathutils.bvhtree import BVHTree
    out = {}
    for n in names:
        o = bpy.data.objects[n]
        me, bad, tot = o.data, 0.0, 0.0
        for p in me.polygons:
            vis = me.corner_normals[p.loop_start].vector.dot(p.normal)
            tot += p.area
            bad += p.area if vis < 0 else 0
        out[n] = round(bad / tot, 4)
    return out


def clay(on=True, colour=(0.22, 0.215, 0.21)):
    """one plain material on everything, through the view layer"""
    m = mat('gt_clay')
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value = (*colour, 1), 0.55
    bpy.context.view_layer.material_override = m if on else None


def wires(names, folder):
    """edges of LOD0 drawn over clay, with thin tubes in place of lines"""
    m = mat('gt_wire')
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value = (0.01, 0.01, 0.012, 1), 1.0
    cl = mat('gt_clay')
    tmp = []
    for o in [o for o in bpy.data.collections['Car'].objects if o.type == 'MESH' and not o.hide_render]:
        c = copy_obj(o)
        c.parent, c.matrix_world = None, o.matrix_world.copy()
        c.data.materials.clear()
        c.data.materials.append(cl)
        c.data.materials.append(m)
        w = c.modifiers.new('w', 'WIREFRAME')
        w.thickness, w.use_replace, w.material_offset, w.use_even_offset = 0.0028, False, 1, False
        tmp.append(c)
        o.hide_render = True
    out = quick(names, folder, 1600, 900, eevee=True)
    for c in tmp:
        bpy.data.objects.remove(c, do_unlink=True)
    only('LOD0')
    return out


def final(folder, hdr=None):
    studio(hdr, 0.9, (2.4, (0.95, 0.15, 0.75)))
    only('LOD0')
    quick(['front34', 'rear34', 'side', 'top', 'close_front', 'close_wheel', 'close_rear', 'cabin'], folder, 1600, 900, eevee=True)
    bpy.data.objects['Driver_Helmet'].hide_render = True
    quick(['cockpit'], folder, 1600, 900, eevee=True)
    bpy.data.objects['Driver_Helmet'].hide_render = False
    print('figure', person())
    quick(['side'], os.path.join(folder, 'scale'), 1600, 900, eevee=True)
    person(False)
    clay()
    quick(['front34', 'rear34'], os.path.join(folder, 'clay'), 1600, 900, eevee=True)
    clay(False)
    wires(['front34', 'side'], os.path.join(folder, 'wire'))
    for lv in ('LOD1', 'LOD2'):
        only(lv)
        quick(['front34'], os.path.join(folder, lv), 1600, 900, eevee=True)
    only('LOD0')


def person(on=True, x=0.0, z=2.95):
    """a plain figure of 1.80 m next to the car, for scale"""
    old = bpy.data.objects.get('person_180')
    if old:
        bpy.data.objects.remove(old, do_unlink=True)
    if not on:
        return
    from gt_cabin import ball, limb
    P = [ball((x, 1.685, z), (0.078, 0.115, 0.095), 'gt_person', 16, 10), limb([(x, 1.60, z), (x, 1.46, z)], [0.055, 0.060], 'gt_person'), limb([(x, 1.48, z), (x, 1.38, z), (x, 1.12, z), (x, 0.92, z)], [(0.10, 0.12), (0.12, 0.19), (0.10, 0.15), (0.11, 0.17)], 'gt_person', 14)]
    for s in (1, -1):
        P += [limb([(x, 0.94, z + s * 0.09), (x, 0.50, z + s * 0.10), (x, 0.06, z + s * 0.10)], [0.085, 0.058, 0.042], 'gt_person'), limb([(x - 0.03, 0.035, z + s * 0.10), (x + 0.19, 0.03, z + s * 0.11)], [0.045, 0.030], 'gt_person'), limb([(x, 1.43, z + s * 0.20), (x, 1.13, z + s * 0.26), (x + 0.05, 0.84, z + s * 0.27)], [0.050, 0.040, 0.032], 'gt_person')]
    o = join(P, 'person_180')
    m = mat('gt_person')
    m.use_nodes = True
    m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.30, 0.31, 0.33, 1)
    return round(max(v.co.z for v in o.data.vertices), 3)
