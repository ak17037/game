# Pictures of the trees, in rows. blender -b assets-src/trees/trees.blend -P tools/blender/trees/tr_preview.py -- <folder>
import math, os, sys
import bpy
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
OUT = sys.argv[sys.argv.index('--') + 1]; os.makedirs(OUT, exist_ok=True); W = sys.argv[sys.argv.index('--') + 2:] 
sc = bpy.context.scene; T = bpy.data.collections['Trees']; names = [o.name[:-2] for o in T.objects if o.name.endswith('_0')]
for o in T.objects: o.hide_render = True
pv = bpy.data.collections.new('pv'); sc.collection.children.link(pv)
def put(name, x, y, z=0): o = bpy.data.objects.new('pv', bpy.data.objects[name].data); o.location = (x, y, z); pv.objects.link(o); return o
def floor():
    me = bpy.data.meshes.new('floor'); me.from_pydata([(-200, -200, 0), (200, -200, 0), (200, 200, 0), (-200, 200, 0)], [], [(0, 1, 2, 3)]); m = bpy.data.materials.new('floor'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (.09, .11, .05, 1); me.materials.append(m); sc.collection.objects.link(bpy.data.objects.new('floor', me))
floor(); cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sc.collection.objects.link(sun); sun.data.energy = 4; sun.data.angle = .01; sun.rotation_euler = (.85, .15, .7)
wd = bpy.data.worlds.new('pv'); sc.world = wd; wd.use_nodes = True; nt = wd.node_tree; e = nt.nodes.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(os.path.join(ROOT, 'assets-src', 'hdri', 'kloofendal_48d_partly_cloudy_puresky_1k.hdr')); nt.links.new(e.outputs[0], nt.nodes['Background'].inputs[0]); nt.nodes['Background'].inputs[1].default_value = .8
sc.render.engine = 'BLENDER_EEVEE'; sc.eevee.taa_render_samples = 24; sc.render.image_settings.file_format = 'JPEG'; sc.view_settings.view_transform = 'AgX'
def shot(file, at, look, lens, w=1920, h=800):
    cam.location = at; cam.data.lens = lens; cam.rotation_euler = (Vector(look) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); sc.render.resolution_x, sc.render.resolution_y = w, h; sc.render.filepath = os.path.join(OUT, file); bpy.ops.render.render(write_still=True)
def row(ids, lod, gap=10.5):
    for o in list(pv.objects): bpy.data.objects.remove(o)
    for i, n in enumerate(ids): put(f'{n}_{lod}', (i - (len(ids) - 1) / 2) * gap, 0)
A, B = ['oak', 'lime', 'ball', 'plane', 'beech', 'birch', 'pine'], ['stonepine', 'cypress', 'spruceA', 'spruceB', 'fir', 'palmA', 'palmB']
if not W or 'rows' in W:
    for l in (0, 1):
        for k, ids in (('a', A), ('b', B)): row(ids, l); shot(f'row_{k}{l}.jpg', (0, -75, 5), (0, 0, 8.2), 34)
if not W or 'close' in W:
    row(A, 0); shot('close_oak.jpg', (-26, -11, 1.7), (-31.5, 0, 5.2), 26, 1280, 900); row(B, 0); shot('close_spruce.jpg', (-6, -11, 1.7), (-10.5, 0, 6), 24, 1280, 900); shot('close_palm.jpg', (16, -12, 1.7), (21, 0, 7), 28, 1280, 900)
if not W or 'wire' in W:
    m = bpy.data.materials.new('clay'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (.4, .4, .38, 1); bpy.context.view_layer.material_override = m; row(A, 0); shot('clay.jpg', (0, -75, 5), (0, 0, 8.2), 34); bpy.context.view_layer.material_override = None
