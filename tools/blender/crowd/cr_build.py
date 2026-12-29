# The spectators in the grandstands, photographed from the game's own characters.
#
#   blender -b --factory-startup -P tools/blender/crowd/cr_build.py
#   python tools/blender/crowd/cr_sheet.py
#
# Takes the twelve characters of assets/life/people_v2.glb (tools/blender/people), sits
# them down, lets them clap and cheer, and renders each from five sides. One picture holds all:
# a row per outfit; columns are 5 views of "sitting", 5 of "clapping", 5 of "standing and
# cheering". Passes: look (own colours, shirts white), shape (which way a surface faces), shirt
# (what the game may colour). cr_sheet.py joins them into the two textures of the game.
import math, os, random
import bpy
import numpy as np
from mathutils import Matrix, Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); SRC = os.path.join(ROOT, 'assets-src', 'crowd'); os.makedirs(SRC, exist_ok=True)
CW, CH, PX = 1.04, 16 * 1.04 / 12, 2048          # size of a cell (m) and of the picture
VIEWS = (-70, -35, 0, 35, 70)          # where the camera stands, seen from the person's nose
FRAME = ((-.03, .985), (-.03, .985), (-.03, 1.04 / 1.72))  # lower edge above the step (m), scale, per pose
lin = lambda h: np.array([((v / 255 + .055) / 1.055) ** 2.4 if v > 10 else v / 255 / 12.92 for v in ((h >> 16) & 255, (h >> 8) & 255, h & 255)])
SKIN = [0xf0c8a8, 0xe3b08a, 0xd09a70, 0xb87f55, 0x9a6540, 0x7a4c2e, 0x5c3822]; HAIR = [0x17120f, 0x241812, 0x3a2519, 0x5a3b22, 0x7d5630, 0xa98652, 0x8f8a84]; LOW = [0x27344a, 0x1d1f23, 0x55503f, 0x3d4148, 0x6d675a, 0x31404a, 0x8a8375]; CAP = [0xb52a20, 0x1b2e52, 0xe6e4de, 0x22252a, 0xd9a21c]
NAMES = ['ana', 'bram', 'cleo', 'dov', 'enid', 'farid', 'gus', 'hana', 'ivo', 'jun', 'kira', 'leo']; R = random.Random(17037)

for o in list(bpy.data.objects): bpy.data.objects.remove(o)
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'assets', 'life', 'people_v2.glb'))
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); arm.animation_data_clear(); P = arm.pose.bones; sc = bpy.context.scene; up = bpy.context.view_layer.update

def rest():
    for b in P: b.matrix_basis = Matrix()
    up()
def turn(bone, axis, deg):
    b = P[bone]; h = b.head.copy(); b.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg), 4, axis) @ Matrix.Translation(-h) @ b.matrix; up()
def pose(k, v):
    """k: 0 sits, 1 claps, 2 stands and cheers; v varies it from person to person"""
    rest(); q = random.Random(v * 7 + k); j = lambda a: q.uniform(-a, a)
    if k < 2:
        for s in 'LR':
            out = 1 if s == 'L' else -1; turn('thigh' + s, 'X', -84 + j(5)); turn('thigh' + s, 'Z', out * (7 + j(7))); turn('shin' + s, 'X', 80 + j(9))
        lean = (-10 if k == 0 else 4) + j(6); turn('spine', 'X', -lean * .5); turn('chest', 'X', -lean * .5 + (14 if v % 4 == 1 and k == 0 else 0)); turn('head', 'Z', j(22)); turn('head', 'X', j(8))
    if k == 0:
        for s in 'LR':
            i = -1 if s == 'L' else 1
            if v % 4 == 2 and s == 'R': turn('armR', 'X', -48); turn('foreR', 'X', -100); turn('foreR', 'Z', 24)          # looks at the phone or drinks
            elif v % 4 == 3: turn('arm' + s, 'X', -30); turn('fore' + s, 'X', -62); turn('fore' + s, 'Z', i * 62)             # arms folded
            else: turn('arm' + s, 'X', -26 + j(5)); turn('fore' + s, 'X', -42 + j(6)); turn('fore' + s, 'Z', i * 9)
    if k == 1:
        for s in 'LR': i = -1 if s == 'L' else 1; turn('arm' + s, 'X', -40 + j(6)); turn('fore' + s, 'X', -82 + j(8)); turn('fore' + s, 'Z', i * 34)
    if k == 2:
        turn('chest', 'X', 6 + j(5)); turn('head', 'X', 8 + j(6)); turn('thighL', 'Y', -4); turn('thighR', 'Y', 4)
        for s in 'LR':
            i = -1 if s == 'L' else 1
            if v % 3 == 1 and s == 'L': turn('armL', 'X', -20); turn('foreL', 'X', -80); continue                               # one fist in the air
            turn('arm' + s, 'Y', i * (142 + j(14))); turn('arm' + s, 'X', -10 + j(8)); turn('fore' + s, 'Y', i * (22 + j(16)))

def cap(col):
    """a baseball cap over the head at rest, facing -Y"""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=14, ring_count=8, radius=1); o = bpy.context.object; me = o.data; v = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', v); v = v.reshape(-1, 3); v[:, 2] = np.maximum(v[:, 2], -.05); v = v * (.104, .126, .118) + (0, .006, 1.668)
    n = len(v); F = [tuple(p.vertices) for p in me.polygons]; br = []
    for z in (1.668, 1.660):
        for i in range(7): a = (i / 6 - .5) * 2.3; br.append((math.sin(a) * .094, -.085 - math.cos(a) * .125 + (.03 if i in (0, 6) else 0), z - .012 * abs(i - 3)))
        br.append((0, -.06, z))
    F += [(n + i, n + i + 1, n + 7) for i in range(6)] + [(n + 8 + i + 1, n + 8 + i, n + 15) for i in range(6)]; bpy.data.objects.remove(o); return np.vstack([v, br]), F, col

grid = bpy.data.collections.new('grid'); sc.collection.children.link(grid); dg = bpy.context.evaluated_depsgraph_get
def attr(me, name, a): c = me.color_attributes.new(name, 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', a.astype(np.float32).ravel())

for row in range(12):
    who = NAMES[row]; ob = bpy.data.objects[f'{who}_0']; me0 = ob.data; skin, hair, low = (lin(l[(row * a + b) % 7]) for l, a, b in ((SKIN, 3, 1), (HAIR, 2, 0), (LOW, 5, 2)))
    n = len(me0.vertices); uv = np.zeros(n); loops = np.empty(len(me0.loops), int); me0.loops.foreach_get('vertex_index', loops); U = np.empty(len(me0.loops) * 2); me0.uv_layers[0].data.foreach_get('uv', U); uv[loops] = U[::2]; part = np.floor(uv * 8).astype(int)
    ca = me0.color_attributes[0]; own = np.empty(len(ca.data) * 4); ca.data.foreach_get('color', own); own = own.reshape(-1, 4)[:, :3]
    if ca.domain == 'CORNER': tmp = np.ones((n, 3)); tmp[loops] = own; own = tmp
    look = own.copy(); shirt = part == 2; left = ob.vertex_groups['handL'].index; held = np.array([v.co.z < .80 and any(g.group == left and g.weight > .9 for g in v.groups) for v in me0.vertices]) & (part == 4)  # a bag in the hand stays at home
    for p, c in ((0, skin), (1, hair), (2, np.array([.62, .62, .62])), (3, low)): look[part == p] *= c
    co = np.empty(n * 3); me0.vertices.foreach_get('co', co); co = co.reshape(-1, 3); rest_z = (np.array(ob.matrix_world.to_3x3()) @ co.T).T[:, 2]
    kind = row % 4  # plain shirt, striped, two-tone, with a print
    hat = cap(lin(CAP[row % 5])) if row in (1, 8, 11) else None; away = (part == 5) | held  # the telephone stays in the pocket
    for k in range(3):
        pose(k, row); ev = ob.evaluated_get(dg()); em = ev.to_mesh(); q = np.empty(len(em.vertices) * 3); em.vertices.foreach_get('co', q); q = (np.array(ob.matrix_world)[:3, :3] @ q.reshape(-1, 3).T).T + np.array(ob.matrix_world)[:3, 3]; F = [f for f in (tuple(p.vertices) for p in em.polygons) if not away[f[0]]]; ev.to_mesh_clear()
        L, S, Z = look, shirt.astype(float), rest_z
        if hat:
            M = np.array(arm.matrix_world @ P['head'].matrix @ arm.data.bones['head'].matrix_local.inverted() @ arm.matrix_world.inverted()); hv = (M[:3, :3] @ hat[0].T).T + M[:3, 3]; F = F + [tuple(i + n for i in f) for f in hat[1]]; q = np.vstack([q, hv]); m = len(hv); L = np.vstack([L, np.tile(hat[2], (m, 1))]); S = np.append(S, np.zeros(m)); Z = np.append(Z, np.zeros(m))
        hip = np.array(arm.matrix_world @ P['hips'].head); q = q - (hip[0], hip[1], 0 if k == 2 else hip[2] - .53); lo, scale = FRAME[k]
        me = bpy.data.meshes.new('p'); me.from_pydata(q.tolist(), [], F); me.shade_smooth(); one = np.ones((len(q), 1)); attr(me, 'Look', np.hstack([L, one])); attr(me, 'Shirt', np.hstack([S[:, None], Z[:, None], one * kind / 4, one]))
        for i, a in enumerate(VIEWS):
            o = bpy.data.objects.new('p', me); grid.objects.link(o); o.scale = (scale,) * 3; o.rotation_euler = (0, 0, -math.radians(a)); o.location = ((k * 5 + i + .5) * CW, 0, -(row + 1) * CH - lo * scale)
for o in list(bpy.data.objects):
    if o.name not in grid.objects: o.hide_render = True

# ---- one material, three passes
m = bpy.data.materials.new('crowd'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N, C = nt.nodes.new, nt.links.new
def math_(op, a, b=None, c=None):
    x = N('ShaderNodeMath'); x.operation = op
    for i, v in enumerate((a, b, c)):
        if v is None: continue
        if isinstance(v, (int, float)): x.inputs[i].default_value = v
        else: C(v, x.inputs[i])
    return x.outputs[0]
out, em = N('ShaderNodeOutputMaterial'), N('ShaderNodeEmission'); C(em.outputs[0], out.inputs[0])
lk, sh = N('ShaderNodeVertexColor'), N('ShaderNodeVertexColor'); lk.layer_name, sh.layer_name = 'Look', 'Shirt'; sp = N('ShaderNodeSeparateColor'); C(sh.outputs[0], sp.inputs[0]); top, z, kind = sp.outputs
ao = N('ShaderNodeAmbientOcclusion'); ao.samples = 12; ao.inputs['Distance'].default_value = .30; tc, no = N('ShaderNodeTexCoord'), N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 11; no.inputs['Detail'].default_value = 3; C(tc.outputs['Object'], no.inputs['Vector'])
folds = math_('MULTIPLY_ADD', no.outputs[0], .9, .55); shade = math_('MULTIPLY', math_('MULTIPLY_ADD', ao.outputs[1], .80, .20), folds)
stripes = math_('MULTIPLY', math_('GREATER_THAN', math_('SINE', math_('MULTIPLY', z, 78)), .25), math_('COMPARE', kind, .25, .05)); two = math_('MULTIPLY', math_('GREATER_THAN', z, 1.30), math_('COMPARE', kind, .5, .05)); dark = math_('SUBTRACT', 1, math_('MULTIPLY', math_('MULTIPLY', math_('ADD', stripes, two), top), .72))
mul = N('ShaderNodeVectorMath'); mul.operation = 'SCALE'; C(lk.outputs[0], mul.inputs[0]); C(math_('MULTIPLY', shade, dark), mul.inputs['Scale'])
ge = N('ShaderNodeNewGeometry'); xyz, cmb = N('ShaderNodeSeparateXYZ'), N('ShaderNodeCombineColor'); C(ge.outputs['Normal'], xyz.inputs[0]); C(math_('MULTIPLY_ADD', xyz.outputs[0], .5, .5), cmb.inputs[0]); C(math_('MULTIPLY_ADD', xyz.outputs[2], .5, .5), cmb.inputs[1]); C(math_('MULTIPLY_ADD', xyz.outputs[1], -.5, .5), cmb.inputs[2])
for o in grid.objects:
    if not o.data.materials: o.data.materials.append(m)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 16 * CW; cam.location = (8 * CW, -20, -8 * CW); cam.rotation_euler = (math.pi / 2, 0, 0)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = False; sc.cycles.max_bounces = 0; sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = PX; sc.render.resolution_percentage = 100; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.compression = 15
for name, src, view in (('look', mul.outputs[0], 'Standard'), ('shape', cmb.outputs[0], 'Raw'), ('shirt', top, 'Raw')):
    C(src, em.inputs[0]); sc.view_settings.view_transform = view; sc.render.filepath = os.path.join(SRC, f'{name}.png'); bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SRC, 'crowd.blend'), compress=True); print('CROWD done', len(grid.objects))
