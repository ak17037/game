# Neutral studio used to judge the model while building it, and for the
# presentation renders of the finished car.
from common import *
import os


def engine(w, h, samples):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    pr = bpy.context.preferences.addons['cycles'].preferences
    for kind in ('OPTIX', 'CUDA', 'NONE'):
        try:
            pr.compute_device_type = kind
            pr.get_devices()
            break
        except Exception:
            continue
    for d in pr.devices:
        d.use = d.type != 'CPU'
    sc.cycles.device = 'GPU'
    sc.cycles.samples, sc.cycles.use_denoising = samples, True
    sc.cycles.max_bounces = 6
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'AgX - Medium High Contrast'
    return sc


def reuse(w, h, samples):
    """camera of a studio already in the file"""
    sc = engine(w, h, samples)
    return sc.camera


def setup(w=1280, h=720, samples=48):
    sc = engine(w, h, samples)
    wd = bpy.data.worlds.new('studio')
    sc.world = wd
    wd.use_nodes = True
    wd.node_tree.nodes['Background'].inputs[0].default_value = (0.055, 0.06, 0.07, 1)
    c = bpy.data.collections.new('Studio')
    sc.collection.children.link(c)

    def area(name, loc, target, sx, sy, power):
        l = bpy.data.lights.new(name, 'AREA')
        l.shape, l.size, l.size_y, l.energy = 'RECTANGLE', sx, sy, power
        o = link(bpy.data.objects.new(name, l), c)
        o.location = B(*loc)
        o.rotation_euler = (B(*target) - B(*loc)).to_track_quat('-Z', 'Y').to_euler()
    area('top', (0, 4.6, 0.2), (0, 0, 0), 2.4, 6.5, 420)
    area('left', (5.2, 2.4, 1.0), (0, 0.5, 0), 6.5, 1.0, 330)
    area('right', (-5.2, 2.4, 1.0), (0, 0.5, 0), 6.5, 1.0, 330)
    area('front', (1.0, 2.6, 6.2), (0, 0.4, 1), 4.0, 0.7, 170)
    area('back', (-1.0, 2.6, -6.2), (0, 0.4, -1), 4.0, 0.7, 170)
    f = new_mesh('studio_floor', [(-30, 0, -30), (30, 0, -30), (30, 0, 30), (-30, 0, 30)], [[0, 1, 2, 3]], ['studio_floor'])
    m = mat('studio_floor')
    m.use_nodes = True
    bs = m.node_tree.nodes['Principled BSDF']
    bs.inputs['Base Color'].default_value, bs.inputs['Roughness'].default_value = (0.05, 0.052, 0.056, 1), 0.38
    cam = bpy.data.cameras.new('cam')
    co = link(bpy.data.objects.new('cam', cam), c)
    sc.camera = co
    return co


VIEWS = {
    'front34': ((4.3, 1.35, 5.0), (0.10, 0.50, 0.30), 44),
    'rear34': ((-4.2, 1.55, -5.1), (0.0, 0.52, 0.10), 44),
    'side': ((8.5, 0.95, 0.2), (0, 0.52, 0.2), 60),
    'front': ((0, 0.95, 8.5), (0, 0.48, 0), 75),
    'rear': ((0, 1.05, -8.5), (0, 0.50, 0), 75),
    'top': ((0.01, 9.0, 0.2), (0, 0, 0.2), 58),
    'nose': ((1.9, 0.95, 4.1), (0.35, 0.42, 1.9), 55),
    'tail': ((-1.8, 1.05, -4.0), (-0.2, 0.55, -1.7), 50),
    'flank': ((3.6, 0.9, -0.6), (0.6, 0.5, -0.45), 50),
    'wheel': ((2.7, 0.6, 2.1), (0.9, 0.36, 1.56), 62),
    'cabin': ((1.5, 1.75, 1.0), (0.1, 0.65, 0.05), 40),
    'inside': ((-0.62, 0.98, -0.30), (0.35, 0.62, 0.45), 20),
    'driver': ((0.36, 0.97, -0.22), (0.30, 0.76, 1.2), 24),
}


def shoot(cam, name, path):
    loc, tgt, lens = VIEWS[name]
    cam.data.lens = lens
    cam.data.clip_start = 0.02
    cam.location = B(*loc)
    cam.rotation_euler = (B(*tgt) - B(*loc)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
