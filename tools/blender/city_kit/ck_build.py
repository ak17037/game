# Buildings and street furniture of the city kit.
#
#   python tools/blender/city_kit/ck_textures.py
#   blender -b --factory-startup -P tools/blender/city_kit/ck_build.py -- all
#   node tools/blender/car_gt_v2/gt_ktx2.mjs assets-src/city/export/city_raw.glb assets/city/trim_kit.glb <Godot 4.7 console program>
#
# Writes assets-src/city/city_kit.blend and the raw GLB. An object is called <id>_<level> or
# <id>__<theme>_<level>, with the ids of src/render/scenery/{buildings,street}.js.
import math, os, sys
import bpy
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
# (Blender's Python has no Pillow; only the table of cells is needed from ck_textures)
import types; src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ck_textures.py'), encoding='utf8').read(); T = types.ModuleType('ck_textures'); exec(src[src.index('SIZE = '):src.index('SWATCH = ')], T.__dict__); sys.modules['ck_textures'] = T
import ck_core as C, ck_buildings as B, ck_props as P
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); SRC = os.path.join(ROOT, 'assets-src', 'city')

def material():
    m = bpy.data.materials.new('city_trim'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; N, L = nt.nodes.new, nt.links.new
    def tex(n, data): x = N('ShaderNodeTexImage'); x.image = bpy.data.images.load(os.path.join(SRC, n)); x.image.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; return x
    c, n, o = tex('trim_color.png', 0), tex('trim_normal.png', 1), tex('trim_orm.png', 1); c.image.alpha_mode = 'CHANNEL_PACKED'; s = N('ShaderNodeSeparateColor'); L(o.outputs[0], s.inputs[0]); L(s.outputs[1], b.inputs['Roughness']); L(s.outputs[2], b.inputs['Metallic']); nm = N('ShaderNodeNormalMap'); nm.uv_map = 'UVMap'; L(n.outputs[0], nm.inputs[1]); L(nm.outputs[0], b.inputs['Normal'])
    L(c.outputs[0], b.inputs['Base Color']); L(c.outputs[1], b.inputs['Alpha']); return m

def add(name, M, mat, coll):
    me = bpy.data.meshes.new(name); p = np.array(M.p); me.from_pydata(np.stack([p[:, 0], -p[:, 2], p[:, 1]], 1).tolist(), [], M.f); ids = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', ids)
    for lay, a in (('UVMap', M.u), ('Kind', M.v)): U = np.array(a, float)[ids]; U[:, 1] = 1 - U[:, 1]; me.uv_layers.new(name=lay).data.foreach_set('uv', U.ravel())
    c = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.array(M.c).ravel()); me.color_attributes.active_color = c; n = np.array(M.n); me.normals_split_custom_set_from_vertices(np.stack([n[:, 0], -n[:, 2], n[:, 1]], 1).tolist()); me.uv_layers.active_index = 0; me.materials.append(mat); o = bpy.data.objects.new(name, me); coll.objects.link(o)

def run():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    coll = bpy.data.collections.new('CityKit'); bpy.context.scene.collection.children.link(coll); mat = material(); tris = {}
    for name, fn in {**B.KIT, **P.PROPS}.items():
        for l in (0, 1): M = C.Mesh(l); fn(M); add(f'{name}_{l}', M, mat, coll); tris.setdefault(name, []).append(M.tris)
    os.makedirs(os.path.join(SRC, 'export'), exist_ok=True); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SRC, 'city_kit.blend'), compress=True)
    import contextlib, io; bpy.ops.object.select_all(action='SELECT'); p = os.path.join(SRC, 'export', 'city_raw.glb')
    with contextlib.redirect_stdout(io.StringIO()): bpy.ops.export_scene.gltf(filepath=p, export_format='GLB', use_selection=True, export_yup=True, export_texcoords=True, export_normals=True, export_materials='EXPORT', export_vertex_color='ACTIVE', export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7, export_draco_position_quantization=14, export_draco_normal_quantization=8, export_draco_texcoord_quantization=14, export_draco_color_quantization=8, export_image_format='AUTO', export_cameras=False, export_lights=False, export_animations=False, export_extras=False)
    print('KIT', tris, round(os.path.getsize(p) / 1e6, 2), 'MB')
if 'all' in sys.argv: run()
