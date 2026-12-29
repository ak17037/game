# Clay and wireframe pictures of the kit. blender -b assets-src/city/city_kit.blend -P tools/blender/city_kit/ck_preview.py -- <folder>
import os, sys
import bpy
from mathutils import Vector
OUT = os.path.abspath(sys.argv[sys.argv.index('--') + 1]); os.makedirs(OUT, exist_ok=True); sc = bpy.context.scene; K = bpy.data.collections['CityKit']
for o in K.objects: o.hide_render = True
pv = bpy.data.collections.new('pv'); sc.collection.children.link(pv)
def mat(n, c): m = bpy.data.materials.new(n); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (*c, 1); return m
clay, line = mat('clay', (.45, .44, .42)), mat('line', (.02, .02, .02)); clay.use_backface_culling = True
def row(ids, lod, gap, wire):
    for o in list(pv.objects): bpy.data.objects.remove(o)
    x = 0
    for n in ids:
        me = bpy.data.objects[f'{n}_{lod}'].data.copy(); me.materials.clear(); me.materials.append(clay); me.materials.append(line); o = bpy.data.objects.new('pv', me); w = max(v.co.x for v in me.vertices) - min(v.co.x for v in me.vertices); x += w / 2; o.location = (x, 0, 0); x += w / 2 + gap; pv.objects.link(o)
        if wire: k = o.modifiers.new('w', 'WIREFRAME'); k.thickness = .03 * wire; k.use_replace = False; k.material_offset = 1; k.use_even_offset = False
    return x - gap
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sc.collection.objects.link(sun); sun.data.energy = 3.5; sun.rotation_euler = (.8, .25, .5); sc.world = bpy.data.worlds.new('w'); sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs[0].default_value = (.55, .62, .72, 1); sc.world.node_tree.nodes['Background'].inputs[1].default_value = .8
sc.render.engine = 'BLENDER_EEVEE'; sc.render.image_settings.file_format = 'JPEG'; sc.render.resolution_x, sc.render.resolution_y = 1920, 800; cam.data.lens = 40
def shot(f, ids, lod, gap, h, wire=0):
    w = row(ids, lod, gap, wire); d = max(w * 1.12, h * 2.6); at, to = (w * .30, -d * 1.02, h * .62), (w / 2, 0, h * .40); cam.location = at; cam.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); cam.data.clip_end = 900; sc.render.filepath = os.path.join(OUT, f); bpy.ops.render.render(write_still=True)
H, C, P = ['houseA', 'houseB', 'town1', 'villaA', 'chaletA'], ['shopB', 'aptB', 'officeA', 'fuelA', 'storeA'], ['bench', 'bin', 'hydrant', 'mailbox', 'planter', 'bollard', 'cafeSet', 'busStop', 'pallets']
shot('clay_houses.jpg', H, 0, 4, 12); shot('wire_houses.jpg', H, 0, 4, 12, 1); shot('clay_city.jpg', C, 0, 8, 26); shot('wire_city.jpg', C, 0, 8, 26, 1.6); shot('far_city.jpg', C, 1, 8, 26, 1.6); shot('clay_props.jpg', P, 0, .7, 2.6); shot('wire_props.jpg', P, 0, .7, 2.6, .12)
