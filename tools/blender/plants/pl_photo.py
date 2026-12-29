# Photographs scanned plants side on, on nothing: strips of turf, tall grass and bunches of wild
# flowers. pl_sheet.py puts the pictures on the sheet that the game loads.
#
#   blender -b --factory-startup -P tools/blender/plants/pl_photo.py
#
# Reads the CC0 scans in assets-src/plants/scans (list in assets-src/CREDITS.md), writes
# assets-src/plants/photo/<name>.png. No light: the colour of the scan, darker towards the roots
# and at the back, because the game lights the cards itself.
import bpy, glob, math, os, random
from mathutils import Vector
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); SRC = os.path.join(ROOT, 'assets-src', 'plants'); OUT = os.path.join(SRC, 'photo'); os.makedirs(OUT, exist_ok=True)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); sc = bpy.context.scene; L = {}
for f in sorted(glob.glob(os.path.join(SRC, 'scans', '*', '*.gltf'))):
    name = os.path.basename(f)[:-5]; before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f); new = [o for o in bpy.data.objects if o not in before]
    for o in new:
        if o.type != 'MESH': continue
        m = o.matrix_world.copy(); o.parent = None; o.data.transform(m); o.matrix_world.identity(); v = [q.co for q in o.data.vertices]; c = Vector(((min(q.x for q in v) + max(q.x for q in v)) / 2, (min(q.y for q in v) + max(q.y for q in v)) / 2, min(q.z for q in v))); o.data.transform(__import__('mathutils').Matrix.Translation(-c)); L[o.name.replace('_LOD0', '')] = o; o.hide_render = True
    for m in {s.material for o in new if o.type == 'MESH' for s in o.material_slots if s.material}:
        t = m.node_tree; p = next((n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not p or not p.inputs['Base Color'].links: continue
        col = p.inputs['Base Color'].links[0].from_socket; a = glob.glob(os.path.join(SRC, 'scans', name, 'textures', '*_alpha_*')); im = t.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(a[0]); im.image.colorspace_settings.name = 'Non-Color'
        N = t.nodes.new; k = t.links.new; g = N('ShaderNodeNewGeometry'); s = N('ShaderNodeSeparateXYZ'); k(g.outputs['Position'], s.inputs[0]); r = N('ShaderNodeMapRange'); r.inputs[1].default_value = 0; r.inputs[2].default_value = .16; r.inputs[3].default_value = .42; r.inputs[4].default_value = 1; k(s.outputs['Z'], r.inputs[0])
        d = N('ShaderNodeMapRange'); d.inputs[1].default_value = .12; d.inputs[2].default_value = -.10; d.inputs[3].default_value = .62; d.inputs[4].default_value = 1; k(s.outputs['Y'], d.inputs[0]); x = N('ShaderNodeMath'); x.operation = 'MULTIPLY'; k(r.outputs[0], x.inputs[0]); k(d.outputs[0], x.inputs[1])
        e = N('ShaderNodeEmission'); k(col, e.inputs[0]); k(x.outputs[0], e.inputs[1]); u = N('ShaderNodeMixShader'); cut = N('ShaderNodeMath'); cut.operation = 'GREATER_THAN'; cut.inputs[1].default_value = .46 if name == 'flower_ursinia' else .4; k(im.outputs[0], cut.inputs[0]); k(cut.outputs[0], u.inputs[0]); k(N('ShaderNodeBsdfTransparent').outputs[0], u.inputs[1]); k(e.outputs[0], u.inputs[2]); k(u.outputs[0], next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL').inputs[0]); m.surface_render_method = 'DITHERED'
sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.cycles.use_denoising = False; sc.cycles.transparent_max_bounces = 24; sc.cycles.max_bounces = 1; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.rotation_euler = (math.radians(86), 0, 0)
A = [k for k in L if k.startswith('grass_medium_01')]; pick = lambda *keys: [L[k] for k in L if any(q in k for q in keys)]
# what stands in a strip: (plants, how many, size); wide and high in metres
FILL = (('grass_medium_01_small', 'grass_medium_01_tiny', 'grass_medium_02_a'), 10, 1.0)
SETS = {
    'turf_a': (.90, .25, [(('grass_medium_01_mid', 'grass_medium_01_small', 'grass_medium_02_b'), 8, 1.05), (('grass_medium_01_large',), 2, .95), FILL]), 'turf_b': (.90, .25, [(('grass_medium_01_small', 'grass_medium_02_c', 'grass_medium_01_mid'), 8, .95), (('weed_plant_02',), 3, .8)]),
    'tall': (1.0, .45, [(('grass_medium_02_e', 'grass_medium_02_d'), 7, 1.0), (('grass_medium_01_tall',), 12, 1.25), (('grass_medium_02_c',), 5, 1.0)]),
    'yellow': (.40, .40, [(('dandelion_01_a', 'dandelion_01_b', 'dandelion_01_c'), 4, 1.45), (('celandine_01_c', 'celandine_01_d'), 3, 1.3), (('grass_medium_01_small',), 4, .9)]),
    'white': (.62, .62, [(('heliophila_medium', 'heliophila_small'), 6, 1.0), (('grass_medium_02_c',), 3, .9)]),
    'pink': (.44, .44, [(('periwinkle_plant_01', 'periwinkle_plant_02', 'periwinkle_plant_03', 'periwinkle_plant_04'), 5, .95), (('grass_medium_01_mid', 'grass_medium_02_c'), 4, .9)]),
    'orange': (.40, .40, [(('ursinia_b', 'ursinia_c', 'ursinia_a'), 5, 1.35), (('grass_medium_01_mid', 'grass_medium_02_b'), 5, 1.0)]),
}
for name, (w, h, sets) in SETS.items():
    R = random.Random(f'17037 {name}'); used = []
    for keys, n, size in sets:
        P = pick(*keys)
        for k in range(n):
            o = P[R.randrange(len(P))]; q = o.copy(); s = size * R.uniform(.82, 1.12); half = max(abs(v[0]) for v in o.bound_box) * s; room = max(0, w / 2 - half * .92); q.scale = (s, s, s); q.rotation_euler = (0, 0, R.uniform(0, 6.283)); x = (k + R.uniform(.2, .8)) / n * 2 - 1; q.location = (x * room, R.uniform(-.09, .11), 0); q.hide_render = False; sc.collection.objects.link(q); used.append(q)
    sc.render.resolution_x = 1536 if w > .6 else 1024; sc.render.resolution_y = round(sc.render.resolution_x * h / w); cam.data.ortho_scale = max(w, h); cam.location = (0, -2, h / 2 + .125); sc.render.filepath = os.path.join(OUT, name + '.png'); bpy.ops.render.render(write_still=True); print('PHOTO', name, len(used))
    for q in used: bpy.data.objects.remove(q)
