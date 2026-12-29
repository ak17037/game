# Pictures of the circuit kit: a stretch of pit lane and grandstand as the game lays it out.
import math
import os
import bpy
import tk_build as K
from tk_build import B
from mathutils import Matrix


def scene():
    c = bpy.data.collections.get('Preview')
    if c:
        for o in list(c.objects):
            bpy.data.objects.remove(o, do_unlink=True)
    else:
        c = bpy.data.collections.new('Preview')
        bpy.context.scene.collection.children.link(c)

    def put(name, x, y, z, turn=0.0):
        o = bpy.data.objects.new('pv_' + name, bpy.data.objects[name].data)
        c.objects.link(o)
        o.location, o.rotation_euler = B((x, y, z)), (0, 0, turn)
        return o
    for i in range(4):
        z = (i - 1.5) * K.PIT_L
        put('pit_' + 'ab'[i % 2], -23.5, 0, z)
        put('pit_glass', -23.5, 0, z)
        put('stand', 28, 0, (i - 1.5) * K.STAND_L)
    for z in (-2, 2):
        put('pit_end', -23.5, 0, z * K.PIT_L)
        put('stand_end', 28, 0, z * K.STAND_L)
    for z in (-14, 0, 14):
        put('perch', -12.6, 0, z)
    put('gantry_post', 10, 0, 6)
    put('gantry_post', -10, 0, 6)
    for i in range(20):
        put('gantry_beam', -10 + i, 7.6, 6)
    put('marshal', 20, 0, -30, math.pi)
    me = bpy.data.meshes.new('pv_floor')
    me.from_pydata([B(p) for p in ((-80, -0.01, -90), (80, -0.01, -90), (80, -0.01, 90), (-80, -0.01, 90))], [], [[0, 3, 2, 1]])
    m = bpy.data.materials.get('pv_floor') or bpy.data.materials.new('pv_floor')
    m.use_nodes = True
    m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.07, 0.07, 0.072, 1)
    me.materials.append(m)
    c.objects.link(bpy.data.objects.new('pv_floor', me))
    for o in bpy.data.collections['TrackKit'].objects:
        o.hide_render = True


VIEWS = {'pit': ((-3, 1.7, -30), (-22, 5, 6), 26), 'garage': ((-14.5, 1.7, -1.5), (-27, 2.2, 5.0), 24), 'pitfront': ((8, 5, -6), (-24, 5.5, 4), 28), 'stand': ((3, 1.8, -26), (30, 6, 4), 26), 'standclose': ((21, 2.2, 14), (33, 4.4, 4), 24), 'standback': ((66, 9, -40), (40, 5, 0), 30), 'gantry': ((0, 1.6, -18), (0, 6, 6), 26), 'marshal': ((14, 1.8, -26), (20, 1.3, -30), 40), 'perch': ((-18.5, 1.8, -4.5), (-12.5, 1.5, 0.5), 28)}


def shoot(names, folder, w=1280, h=720, hdr=None):
    sc = bpy.context.scene
    cam = bpy.data.objects.get('pv_cam') or bpy.data.objects.new('pv_cam', bpy.data.cameras.new('pv_cam'))
    if cam.name not in sc.collection.objects:
        sc.collection.objects.link(cam)
    sc.camera = cam
    sun = bpy.data.objects.get('pv_sun') or bpy.data.objects.new('pv_sun', bpy.data.lights.new('pv_sun', 'SUN'))
    if sun.name not in sc.collection.objects:
        sc.collection.objects.link(sun)
    sun.data.energy, sun.data.angle, sun.rotation_euler = 3.2, 0.01, (0.75, 0.35, 0.4)
    wd = bpy.data.worlds.get('pv') or bpy.data.worlds.new('pv')
    sc.world = wd
    wd.use_nodes = True
    nt = wd.node_tree
    nt.nodes.clear()
    bg, out = nt.nodes.new('ShaderNodeBackground'), nt.nodes.new('ShaderNodeOutputWorld')
    nt.links.new(bg.outputs[0], out.inputs[0])
    bg.inputs[0].default_value, bg.inputs[1].default_value = (0.5, 0.6, 0.75, 1), 0.8
    if hdr:
        t = nt.nodes.new('ShaderNodeTexEnvironment')
        t.image = bpy.data.images.load(hdr, check_existing=True)
        nt.links.new(t.outputs[0], bg.inputs[0])
    sc.render.engine = 'BLENDER_EEVEE'
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
    sc.render.image_settings.file_format = 'JPEG'
    sc.view_settings.view_transform = 'AgX'
    os.makedirs(folder, exist_ok=True)
    for n in names:
        a, b, lens = VIEWS[n]
        cam.location, cam.data.lens, cam.data.clip_start = B(a), lens, 0.05
        cam.rotation_euler = (B(b) - B(a)).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(folder, n + '.jpg')
        bpy.ops.render.render(write_still=True)
