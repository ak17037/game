# What stands on the horizon: towers, housing blocks, a television tower, cranes, chimneys, wind
# turbines, a church, a lighthouse. Original designs, bare shapes of 60 to 700 triangles.
#
#   blender -b --factory-startup -P tools/blender/skyline/sk_build.py -- [--preview <folder>]
#
# Writes assets/city/skyline.glb and assets-src/city/skyline.blend. No textures: a wall's uv are
# metres along it and metres up, and the game (src/render/scenery/skyline.js) draws storeys and
# windows from that. The fourth colour value says what a face is: 1 plain, 0.8 wall with windows,
# 0.6 glass front, 0.4 red lamp, 0.2 white lamp.
#
# Game space: x left, y up, z ahead, metres.
import bpy, math, os, sys
from mathutils import Vector
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []; PREVIEW = os.path.abspath(argv[argv.index('--preview') + 1]) if '--preview' in argv else None
PLAIN, WALL, GLASS, RED, WHITE = 1.0, .8, .6, .4, .2
lin = lambda h: [((v / 255 + .055) / 1.055) ** 2.4 if v > 10 else v / 3294.6 for v in ((h >> 16) & 255, (h >> 8) & 255, h & 255)]
STONE, SAND, BRICK, WHITEWASH, DARK, STEEL, BLUE, TEAL, BRONZE = 0x9a948a, 0xb5a58a, 0x7d5a48, 0xcfcac0, 0x4a4d52, 0x8b9196, 0x54687a, 0x4d6a6a, 0x6a5a48

class Shape:
    def __init__(s): s.v = []; s.f = []; s.uv = []; s.c = []
    def face(s, P, uv, code, col): o = len(s.v); s.v += P; s.f.append(list(range(o, o + len(P)))); s.uv += uv; s.c += [(*lin(col), code)] * len(P)
    def rise(s, foot, y0, y1, code, col, top=1.0, at=(0, 0), turn=0.0, lid=True, roof=None):
        """walls over a footprint (counter-clockwise seen from above), narrowing to top, turning by turn"""
        c, k = math.cos(turn), math.sin(turn); up = [((x * c - z * k) * top + at[0], (x * k + z * c) * top + at[1]) for x, z in foot]; lo = [(x, z) for x, z in foot]; n = len(foot); along = 0
        for i in range(n):
            a, b, p, q = lo[i], lo[(i + 1) % n], up[(i + 1) % n], up[i]; w = math.dist(a, b); s.face([(a[0], y0, a[1]), (b[0], y0, b[1]), (p[0], y1, p[1]), (q[0], y1, q[1])], [(along, y0), (along + w, y0), (along + w, y1), (along, y1)], code, col); along += math.ceil(w / 3) * 3
        if lid: s.face([(x, y1, z) for x, z in up], [(0, 0)] * n, PLAIN, roof or DARK)
        return up
    def box(s, x, y, z, w, h, d, code, col, **k): return s.rise(rect(w, d, x, z), y, y + h, code, col, at=(x * (1 - k.get('top', 1)), z * (1 - k.get('top', 1))), **k)
    def beam(s, a, b, r, col, code=PLAIN):  # a square bar from a to b
        A, B_ = Vector(a), Vector(b); d = (B_ - A).normalized(); u = d.cross(Vector((0, 1, 0)) if abs(d.y) < .9 else Vector((1, 0, 0))).normalized() * r; w = d.cross(u); C = [u + w, u - w, -u - w, -u + w]
        for i in range(4): p, q = C[i], C[(i + 1) % 4]; s.face([tuple(A + q), tuple(A + p), tuple(B_ + p), tuple(B_ + q)], [(0, 0)] * 4, code, col)
    def lamp(s, x, y, z, r=2.2, code=RED): s.box(x, y, z, r, r, r, code, 0xffffff)
def rect(w, d, x=0, z=0): return [(x + w / 2, z + d / 2), (x + w / 2, z - d / 2), (x - w / 2, z - d / 2), (x - w / 2, z + d / 2)]
def ring(n, r, r2=None, t0=0): return [(r * math.cos(-2 * math.pi * k / n + t0), (r2 or r) * math.sin(-2 * math.pi * k / n + t0)) for k in range(n)]
def cut(w, d, c): return [(w / 2, d / 2 - c), (w / 2, -d / 2 + c), (w / 2 - c, -d / 2), (-w / 2 + c, -d / 2), (-w / 2, -d / 2 + c), (-w / 2, d / 2 - c), (-w / 2 + c, d / 2), (w / 2 - c, d / 2)]

M = {}
def model(f): s = Shape(); f(s); M[f.__name__] = s; return f
@model
def stepped(s):  # stone tower with setbacks and a needle
    y = 0
    for w, d, h in ((40, 34, 34), (32, 27, 62), (24, 21, 42), (15, 14, 20)): s.rise(rect(w, d), y, y + h, WALL, SAND); y += h
    s.rise(rect(11, 10), y, y + 14, PLAIN, BRONZE, top=.35); s.beam((0, y + 13, 0), (0, y + 44, 0), .7, STEEL); s.lamp(0, y + 44, 0)
    for x in (-1, 1): s.box(x * 17, 34, 0, 5, 7, 24, PLAIN, SAND)
@model
def crystal(s):  # glass shaft with cut corners and a slanting top
    f = cut(34, 30, 7); s.rise(cut(40, 36, 6), 0, 9, GLASS, DARK); u = s.rise(f, 9, 150, GLASS, BLUE, top=.86, lid=False); n = len(u); H = lambda p: 150 + 20 * (p[0] / 30 + .5)
    for i in range(n): a, b = u[i], u[(i + 1) % n]; w = math.dist(a, b); s.face([(a[0], 150, a[1]), (b[0], 150, b[1]), (b[0], H(b), b[1]), (a[0], H(a), a[1])], [(0, 150), (w, 150), (w, H(b)), (0, H(a))], GLASS, BLUE)
    s.face([(x, H((x, z)), z) for x, z in u], [(0, 0)] * n, PLAIN, STEEL); s.lamp(12, 170, 0)
@model
def turning(s):  # every storey group is turned a little further
    f = cut(30, 30, 4); y = 0; t = 0
    for k in range(9): c, q = math.cos(t), math.sin(t); s.rise([(x * c - z * q, x * q + z * c) for x, z in f], y, y + 15, GLASS, TEAL, turn=.13, top=.985, lid=k == 8); f = [(x * .985, z * .985) for x, z in f]; y += 15; t += .13
    s.rise(ring(8, 8), y, y + 7, PLAIN, STEEL); s.lamp(0, y + 7, 0)
@model
def drum(s):  # round tower with a crown of fins
    s.rise(ring(16, 21), 0, 7, GLASS, DARK); s.rise(ring(16, 17), 7, 112, GLASS, 0x6b7f8c); s.rise(ring(16, 18.4), 112, 114, PLAIN, WHITEWASH); s.rise(ring(16, 13), 114, 121, GLASS, DARK)
    for k in range(8): a = k * math.pi / 4; s.beam((17.6 * math.cos(a), 112, 17.6 * math.sin(a)), (15 * math.cos(a), 129, 15 * math.sin(a)), .5, WHITEWASH)
    s.beam((0, 121, 0), (0, 142, 0), .5, STEEL); s.lamp(0, 142, 0)
@model
def twins(s):  # two slabs and a bridge
    for x, h in ((-15, 118), (15, 104)): s.box(x, 0, 0, 18, h, 32, GLASS, 0x5c6a72); s.box(x, h, 0, 12, 5, 20, PLAIN, DARK)
    s.box(0, 62, 0, 14, 8, 12, GLASS, DARK); s.box(0, 0, 0, 58, 11, 42, WALL, STONE); s.lamp(-15, 123, 0)
@model
def lantern(s):  # brick shaft, copper pyramid
    s.box(0, 0, 0, 36, 22, 36, WALL, BRICK); s.box(0, 22, 0, 26, 78, 26, WALL, BRICK); s.box(0, 100, 0, 28, 3, 28, PLAIN, SAND); s.box(0, 103, 0, 20, 12, 20, WALL, SAND); s.rise(rect(21, 21), 115, 140, PLAIN, 0x5f8a78, top=.04); s.beam((0, 138, 0), (0, 150, 0), .35, STEEL)
@model
def wedge(s):  # office block whose back leans
    s.rise(rect(46, 24), 0, 86, GLASS, 0x64727a, top=.72, at=(0, -3)); s.box(0, 0, 9, 52, 8, 16, WALL, STONE); s.box(0, 86, -3, 16, 5, 9, PLAIN, DARK)
@model
def slab(s):  # housing: bands of balconies
    s.box(0, 0, 0, 52, 58, 14, WALL, WHITEWASH); [s.box(0, 3 + k * 6, 7.7, 48, 1.1, 1.6, PLAIN, 0xb9b4aa) for k in range(9)]; s.box(-14, 58, 0, 8, 5, 8, PLAIN, STONE); s.box(15, 58, 0, 6, 4, 6, PLAIN, STONE)
@model
def point(s):  # housing: square tower with balconies at the corners
    s.box(0, 0, 0, 22, 74, 22, WALL, 0xb8aea0); [s.box(x * 11, 4 + k * 7, z * 11, 5, 1.0, 5, PLAIN, 0xd0cbc2) for k in range(10) for x, z in ((1, 1), (-1, -1))]; s.box(0, 74, 0, 9, 5, 9, PLAIN, STONE)
@model
def court(s):  # older quarter: a block round a yard with roofs and a water tank
    for x, z, w, d, h in ((0, 15, 54, 12, 24), (-21, -4, 12, 26, 28), (21, -4, 12, 26, 21), (0, -20, 54, 9, 18)): s.box(x, 0, z, w, h, d, WALL, BRICK if w > 20 else SAND); s.rise(rect(w + 1, d + 1, x, z), h, h + 5, PLAIN, 0x5a3a30, top=.55, at=(x * .45, z * .45))
    s.rise([(x - 21, z - 4) for x, z in ring(8, 3)], 33, 39, PLAIN, BRONZE, at=(0, 0)); s.rise([(x - 21, z - 4) for x, z in ring(8, 3.4)], 39, 42, PLAIN, DARK, top=.1, at=(-18.9, -3.6))
@model
def mast(s):  # television tower: shaft, pod, antenna in two colours
    s.rise(ring(10, 9), 0, 26, PLAIN, WHITEWASH, top=.55, lid=False); s.rise(ring(10, 4.95), 26, 150, PLAIN, WHITEWASH, top=.72); s.rise(ring(14, 6), 150, 156, PLAIN, WHITEWASH, top=2.2, lid=False); s.rise(ring(14, 13.2), 156, 163, GLASS, DARK); s.rise(ring(14, 13.2), 163, 169, PLAIN, WHITEWASH, top=.45); y = 169
    for k in range(6): s.beam((0, y, 0), (0, y + 12, 0), 1.5 - .2 * k, 0xb03a2c if k % 2 else 0xd8d5ce); y += 12
    s.lamp(0, y, 0, 3.0); [s.lamp(13.6 * math.cos(a), 160, 13.6 * math.sin(a), 2.0) for a in (0, 2.1, 4.2)]
@model
def crane(s):  # tower crane
    Y = 0xc79a2a
    for x, z in ((1, 1), (1, -1), (-1, -1), (-1, 1)): s.beam((x, 0, z), (x, 62, z), .22, Y)
    for k in range(12): a = 1 if k % 2 else -1; s.beam((a, k * 5, 1), (-a, k * 5 + 5, 1), .13, Y); s.beam((1, k * 5, a), (1, k * 5 + 5, -a), .13, Y)
    s.box(0, 60, 0, 3, 4, 3, PLAIN, WHITEWASH); s.beam((0, 64, 0), (0, 74, 0), .4, Y); s.beam((-17, 65, 0), (48, 65, 0), .5, Y); s.beam((0, 74, 0), (44, 66, 0), .16, DARK); s.beam((0, 74, 0), (-16, 66, 0), .16, DARK); s.box(-14, 60.5, 0, 5, 4, 2, PLAIN, STONE); s.beam((30, 65, 0), (30, 38, 0), .1, DARK); s.lamp(0, 74, 0, 1.4); s.lamp(48, 65.5, 0, 1.4)
@model
def works(s):  # power station: hall and two striped chimneys
    s.box(0, 0, 0, 70, 26, 34, PLAIN, 0x77706a); s.box(0, 26, 0, 58, 5, 14, PLAIN, 0x8d9298); s.box(-48, 0, 4, 22, 15, 24, WALL, BRICK)
    for x in (-16, 18):
        y, r = 0, 5.2
        for k in range(8): s.rise([(p + x, q - 26) for p, q in ring(12, r)], y, y + 13, PLAIN, 0xa44436 if k in (5, 7) else 0xc6c1b8, top=.955, at=(x * .045, -26 * .045), lid=k == 7); y += 13; r *= .955
        s.lamp(x, y, -26, 2.4); s.lamp(x + 4, y * .6, -26, 1.8)
@model
def turbine(s):  # wind turbine without its rotor; the hub is at 0, 84, 4.6
    s.rise(ring(10, 2.3), 0, 83, PLAIN, 0xdcdedf, top=.55); s.box(0, 82.4, 0, 3.4, 3.4, 9, PLAIN, 0xd6d9db); s.lamp(0, 85.8, -3, 1.4)
@model
def turbine_rotor(s):  # lies in the plane z = 0 round its hub; the game turns it
    for k in range(3):
        a = k * 2 * math.pi / 3; c, q = math.cos(a), math.sin(a); at = lambda x, y: (x * c - y * q, x * q + y * c, 0)
        s.face([at(-.8, 1), at(1.4, 5), at(2.3, 9), at(.35, 40), at(-.35, 40), at(-.9, 9)], [(0, 0)] * 6, PLAIN, 0xe4e6e7)
    s.face([(1.7 * math.cos(t), 1.7 * math.sin(t), 0) for t in (k * math.pi / 4 for k in range(8))], [(0, 0)] * 8, PLAIN, 0xd0d3d5)
@model
def church(s):
    s.box(0, 0, -11, 11, 9, 24, WALL, WHITEWASH); P = [(-6, 9, 1.4), (6, 9, 1.4), (0, 15.5, 1.4)]; Q = [(x, y, -23.6) for x, y, _ in P]; R = 0x6b4438
    s.face([P[1], Q[1], Q[2], P[2]], [(0, 0)] * 4, PLAIN, R); s.face([Q[0], P[0], P[2], Q[2]], [(0, 0)] * 4, PLAIN, R); s.face([P[0], P[1], P[2]], [(0, 0)] * 3, PLAIN, WHITEWASH); s.face([Q[1], Q[0], Q[2]], [(0, 0)] * 3, PLAIN, WHITEWASH)
    s.box(0, 0, 4, 6.4, 21, 6.4, PLAIN, WHITEWASH); s.box(0, 21, 4, 7, 1, 7, PLAIN, STONE); s.rise(rect(6.6, 6.6, 0, 4), 22, 41, PLAIN, 0x4c5a54, top=.02, at=(0, 3.92))
@model
def lighthouse(s):
    y, r = 0, 4.4
    for k in range(5): s.rise(ring(12, r), y, y + 6.5, PLAIN, 0xb8382c if k % 2 else 0xe6e2da, top=.92, lid=k == 4); y += 6.5; r *= .92
    s.rise(ring(12, 3.9), y, y + .8, PLAIN, DARK); s.rise(ring(8, 1.9), y + .8, y + 4, WHITE, 0xffffff); s.rise(ring(8, 2.3), y + 4, y + 6.2, PLAIN, 0x8a2f26, top=.1); s.box(9, 0, 0, 9, 5, 7, WALL, WHITEWASH); s.rise(rect(10, 8, 9, 0), 5, 8.4, PLAIN, 0x7a4434, top=.3, at=(6.3, 0))

bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); sc = bpy.context.scene; obs = []
for k, (name, s) in enumerate(M.items()):
    me = bpy.data.meshes.new(name); me.from_pydata([(x, -z, y) for x, y, z in s.v], [], s.f); uv = me.uv_layers.new(name='UVMap'); col = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
    for l in me.loops: uv.data[l.index].uv = (s.uv[l.vertex_index][0], 1 - s.uv[l.vertex_index][1])  # (the exporter turns v over)
    for i, c in enumerate(s.c): col.data[i].color = c
    me.color_attributes.active_color = col; o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); obs.append(o); print('SHAPE', name, sum(len(f) - 2 for f in s.f), 'triangles', round(max(v[1] for v in s.v)), 'm')
out = os.path.join(ROOT, 'assets', 'city', 'skyline.glb'); os.makedirs(os.path.dirname(out), exist_ok=True); bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True, export_yup=True, export_animations=False, export_draco_mesh_compression_enable=True, export_draco_position_quantization=14, export_draco_normal_quantization=9, export_draco_texcoord_quantization=14, export_draco_color_quantization=8); print('WROTE', os.path.getsize(out))
os.makedirs(os.path.join(ROOT, 'assets-src', 'city'), exist_ok=True); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, 'assets-src', 'city', 'skyline.blend'), compress=True)
if PREVIEW:
    os.makedirs(PREVIEW, exist_ok=True); x = 0
    for o in obs: w = max(abs(c[0]) for c in o.bound_box); x += w + 6; o.location.x = x; x += w + 6; o.rotation_euler.z = .5 if o.name != 'turbine_rotor' else 0
    r = bpy.data.objects['turbine_rotor']; r.location = (bpy.data.objects['turbine'].location.x, -5, 84)
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = x; cam.data.clip_end = 3000; cam.location = (x / 2, -900, 160); cam.rotation_euler = (math.radians(86), 0, 0); sc.render.engine = 'BLENDER_WORKBENCH'; sc.display.shading.color_type = 'VERTEX'; sc.display.shading.light = 'STUDIO'; sc.display.shading.show_cavity = True; sc.render.resolution_x = 2400; sc.render.resolution_y = 620; sc.render.image_settings.file_format = 'JPEG'; sc.render.filepath = os.path.join(PREVIEW, 'skyline.jpg'); bpy.ops.render.render(write_still=True)
