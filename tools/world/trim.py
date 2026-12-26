# The trim sheet: 4 m x 4 m of building materials modelled as real geometry on a
# flat board and photographed from above, once for colour, once for the surface
# direction, once for occlusion / roughness / metalness. Every row repeats from
# left to right, so a strip of it can run along any wall.
import math
import random
import bmesh
import bpy
from mathutils import Matrix, Vector
from build import OUT, TRIM, cycles, log, rows

R = random.Random(17)
W = TRIM['metres']
MATS = {}


def srgb(h):
    f = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)) + (1,)


def material(name, col, rough=0.8, metal=0.0, vary=0.12, grain=0.10, stain=0.25, bump=0.15, scale=9.0, col2=None):
    """colour, dirt and grain from noise wrapped around a cylinder, so it tiles"""
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    N.clear()

    def n(kind, **kw):
        x = N.new(kind)
        for k, v in kw.items():
            if k in x.inputs:
                x.inputs[k].default_value = v
            else:
                setattr(x, k, v)
        return x

    def mth(op, a, b=None, c=None):
        x = n('ShaderNodeMath', operation=op)
        for i, v in enumerate((a, b, c)):
            if v is None:
                continue
            if isinstance(v, (int, float)):
                x.inputs[i].default_value = v
            else:
                L.new(v, x.inputs[i])
        return x.outputs[0]
    geo = n('ShaderNodeNewGeometry')
    sep = n('ShaderNodeSeparateXYZ')
    L.new(geo.outputs['Position'], sep.inputs[0])
    a = mth('MULTIPLY', sep.outputs[0], 2 * math.pi / W)
    r = W / (2 * math.pi)
    com = n('ShaderNodeCombineXYZ')
    L.new(mth('MULTIPLY', mth('COSINE', a), r), com.inputs[0])
    L.new(mth('MULTIPLY', mth('SINE', a), r), com.inputs[1])
    L.new(sep.outputs[1], com.inputs[2])

    def noise(s, d, rough_=0.6):
        x = n('ShaderNodeTexNoise', Scale=s, Detail=d, Roughness=rough_)
        L.new(com.outputs[0], x.inputs['Vector'])
        return x.outputs[0]
    fine, mid, big = noise(scale * 14, 3, 0.7), noise(scale, 5), noise(1.6, 4)
    # value = 1 + islands + grain - stains
    isl = mth('MULTIPLY', mth('SUBTRACT', geo.outputs['Random Per Island'], 0.5), 2 * vary)
    gr = mth('MULTIPLY', mth('SUBTRACT', fine, 0.5), 2 * grain)
    st = mth('MULTIPLY', mth('MAXIMUM', mth('SUBTRACT', mth('ADD', mth('MULTIPLY', mid, 0.5), mth('MULTIPLY', big, 0.5)), 0.47), 0.0), stain * 6)
    val = mth('SUBTRACT', mth('ADD', mth('ADD', 1.0, isl), gr), st)
    mixc = n('ShaderNodeMix', data_type='RGBA')
    mixc.inputs[6].default_value = srgb(col)
    mixc.inputs[7].default_value = srgb(col2 or col)
    L.new(geo.outputs['Random Per Island'], mixc.inputs[0])
    vec = n('ShaderNodeVectorMath', operation='SCALE')
    L.new(mixc.outputs[2], vec.inputs[0])
    L.new(val, vec.inputs['Scale'])
    bp = n('ShaderNodeBump', Strength=bump, Distance=0.004)
    L.new(mth('ADD', mth('MULTIPLY', fine, 0.6), mid), bp.inputs['Height'])
    nv = n('ShaderNodeVectorMath', operation='MULTIPLY_ADD')
    L.new(bp.outputs[0], nv.inputs[0])
    nv.inputs[1].default_value = (0.5, 0.5, 0.5)
    nv.inputs[2].default_value = (0.5, 0.5, 0.5)
    ao = n('ShaderNodeAmbientOcclusion', samples=8)
    ao.inputs['Distance'].default_value = 0.09
    L.new(bp.outputs[0], ao.inputs['Normal'])
    ru = mth('ADD', mth('ADD', rough, mth('MULTIPLY', mth('SUBTRACT', mid, 0.5), 0.35)), mth('MULTIPLY', st, 0.25))
    orm = n('ShaderNodeCombineColor')
    L.new(ao.outputs['AO'], orm.inputs[0])
    L.new(mth('MINIMUM', mth('MAXIMUM', ru, 0.08), 1.0), orm.inputs[1])
    orm.inputs[2].default_value = metal
    # cavities collect dirt
    dirty = n('ShaderNodeVectorMath', operation='SCALE')
    L.new(vec.outputs[0], dirty.inputs[0])
    L.new(mth('ADD', mth('MULTIPLY', ao.outputs['AO'], 0.45), 0.55), dirty.inputs['Scale'])
    em, out = n('ShaderNodeEmission'), n('ShaderNodeOutputMaterial')
    L.new(em.outputs[0], out.inputs[0])
    m['passes'] = 1
    MATS[name] = (m, {'base': dirty.outputs[0], 'normal': nv.outputs[0], 'orm': orm.outputs[0]}, em)
    return MATS[name]


OBJ = {}


def bm_of(mat):
    if mat not in OBJ:
        OBJ[mat] = bmesh.new()
    return OBJ[mat]


def box(mat, x0, y0, x1, y1, z1, bevel=0.0, z0=-0.03):
    """block seen from above; repeated one sheet width away when it crosses the seam"""
    for dx in ([0, W] if x0 < 0 else [0, -W] if x1 > W else [0]):
        bm = bm_of(mat)
        r = bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Translation(((x0 + x1) / 2 + dx, (y0 + y1) / 2, (z0 + z1) / 2)) @ Matrix.Diagonal((x1 - x0, y1 - y0, z1 - z0, 1)))
        if bevel:
            v = r['verts']
            e = [q for q in {e for x in v for e in x.link_edges} if all(p.co.z > (z0 + z1) / 2 for p in q.verts) or abs(q.verts[0].co.z - q.verts[1].co.z) > 1e-6]
            bmesh.ops.bevel(bm, geom=e, offset=min(bevel, (x1 - x0) * 0.45, (y1 - y0) * 0.45), segments=2, profile=0.6, affect='EDGES')


def disc(mat, x, y, r, z1, z0=-0.02, top=None, seg=20):
    bm = bm_of(mat)
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if top is None else top, depth=z1 - z0, matrix=Matrix.Translation((x, y, (z0 + z1) / 2)))


def text(mat, s, x, y, size, z=0.004):
    c = bpy.data.curves.new('t', 'FONT')
    c.body, c.size, c.align_x, c.align_y, c.extrude = s, size, 'CENTER', 'CENTER', 0.002
    o = bpy.data.objects.new('t', c)
    o.location = (x, y, z)
    bpy.context.scene.collection.objects.link(o)
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    me.transform(o.matrix_world)
    bm_of(mat).from_mesh(me)
    bpy.data.objects.remove(o)


def poly(mat, pts, z1=0.006, z0=0.0):
    bm = bm_of(mat)
    top = [bm.verts.new((x, y, z1)) for x, y in pts]
    if sum((pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1]) for i in range(len(pts))) < 0:
        top.reverse()
    bm.faces.new(top)


def bricks(mat, y0, y1, bw, bh, gap, z, bevel, jitter=0.0, courses=None):
    n = courses or round((y1 - y0) / bh)
    h, k = (y1 - y0) / n, round(W / bw)
    for j in range(n):
        for i in range(k):
            x = (i + (0.5 if j % 2 else 0)) * W / k
            zz = z + R.uniform(-jitter, jitter)
            box(mat, x + gap / 2, y0 + j * h + gap / 2, x + W / k - gap / 2, y0 + (j + 1) * h - gap / 2, zz, bevel)


def model():
    V = {k: (a * W, b * W) for k, (a, b, _) in rows().items()}
    material('mortar', '#8d877c', 0.95, stain=0.3)
    material('concrete', '#a9a8a3', 0.86, vary=0.05, stain=0.42, bump=0.22)
    material('concreteDark', '#7f807e', 0.88, vary=0.05, stain=0.4)
    material('hole', '#2b2b2a', 0.95)
    material('stone', '#9d9584', 0.9, vary=0.2, stain=0.35, bump=0.5, scale=7, col2='#837f78')
    material('tile', '#d9d6c9', 0.22, vary=0.07, stain=0.28, grain=0.02, bump=0.02, col2='#cfd0c8')
    material('grout', '#77746b', 0.9)
    material('brick', '#8f4a36', 0.86, vary=0.24, stain=0.3, bump=0.3, scale=12, col2='#a8664a')
    material('steel', '#8f959a', 0.42, 0.9, vary=0.06, stain=0.3, bump=0.05)
    material('steelDark', '#4a4f54', 0.5, 0.85, vary=0.05, stain=0.25, bump=0.05)
    material('painted', '#5f7480', 0.5, 0.15, vary=0.06, stain=0.35, bump=0.05)
    material('paving', '#8b8c88', 0.9, vary=0.10, stain=0.35, bump=0.3, col2='#9b988f')
    material('yellow', '#d8a213', 0.6, vary=0.03, stain=0.35)
    material('black', '#1b1c1e', 0.7, vary=0.03, stain=0.1)
    material('rubber', '#26282b', 0.75, vary=0.2, col2='#8a2d22')
    material('white', '#e7e7e2', 0.55, vary=0.0, stain=0.14, grain=0.03)
    material('green', '#0d7a4c', 0.5, vary=0.0, stain=0.1, grain=0.03)
    material('blue', '#1b4f9c', 0.5, vary=0.0, stain=0.1, grain=0.03)
    material('red', '#b3241b', 0.5, vary=0.0, stain=0.1, grain=0.03)
    material('orange', '#d9641a', 0.5, vary=0.0, stain=0.12, grain=0.03)

    # cast concrete: two panels, tie holes, board marks
    a, b = V['concrete']
    box('mortar', -0.01, a, W + 0.01, b, -0.012)
    for i in range(2):
        box('concrete', i * 2 + 0.008, a + 0.006, i * 2 + 1.992, b - 0.006, 0.0, 0.010)
        for x in (0.35, 1.0, 1.65):
            for y in (0.2, 0.55):
                disc('concreteDark', i * 2 + x, a + y, 0.030, 0.002, seg=24)
                disc('hole', i * 2 + x, a + y, 0.016, 0.003, seg=20)
    for k in range(1, 6):
        box('concreteDark', 0, a + k * 0.125 - 0.0015, W, a + k * 0.125 + 0.0015, 0.0012)
    # ashlar
    a, b = V['stone']
    box('mortar', 0, a, W, b, -0.014)
    for j, h in enumerate((0.20, 0.175)):
        x, y, w0 = R.uniform(-0.3, 0), a + (0 if j == 0 else 0.20), []
        while sum(w0) < W - 0.3:
            w0.append(R.uniform(0.28, 0.62))
        k = W / sum(w0)
        for w in w0:
            box('stone', x + 0.006, y + 0.006, x + w * k - 0.006, y + h - 0.006, R.uniform(-0.002, 0.010), 0.016)
            x += w * k
    # glazed tiles
    a, b = V['tiles']
    box('grout', 0, a, W, b, -0.004)
    bricks('tile', a, b, 0.25, 0.125, 0.005, 0.0, 0.003, courses=3)
    a, b = V['brick']
    box('mortar', 0, a, W, b, -0.008)
    bricks('brick', a, b, 0.25, 0.075, 0.011, 0.0, 0.005, 0.002, courses=5)
    # road barrier: slip-formed concrete with joints, scuffed by rubber
    a, b = V['barrier']
    box('hole', 0, a, W, b, -0.02)
    for i in range(2):
        box('concrete', i * 2 + 0.006, a, i * 2 + 1.994, b, 0.0, 0.008)
    box('concreteDark', 0, a + 0.02, W, a + 0.075, 0.002, 0.004)
    # ribs: a cast beam with two recessed grooves and bolts
    a, b = V['rib']
    box('concrete', 0, a, W, b, 0.0)
    box('concreteDark', 0, a + 0.055, W, a + 0.070, -0.008, z0=-0.05)
    box('concrete', 0, a + 0.005, W, a + 0.05, 0.010, 0.006)
    box('concrete', 0, b - 0.05, W, b - 0.005, 0.010, 0.006)
    for i in range(8):
        disc('steelDark', 0.25 + i * 0.5, (a + b) / 2, 0.018, 0.012, top=0.014, seg=6)
    # pressed metal panels
    a, b = V['panel']
    box('steelDark', 0, a, W, b, -0.012)
    for i in range(4):
        box('painted', i + 0.006, a + 0.006, i + 0.994, b - 0.006, 0.0, 0.006)
        for k in range(8):
            box('painted', i + 0.10 + k * 0.10, a + 0.05, i + 0.15 + k * 0.10, b - 0.05, 0.008, 0.010)
        for x in (0.03, 0.97):
            for y in (0.03, 0.22):
                disc('steel', i + x, a + y, 0.010, 0.008, top=0.006, seg=10)
    a, b = V['walkway']
    box('mortar', 0, a, W, b, -0.006)
    for i in range(8):
        box('paving', i * 0.5 + 0.004, a + 0.004, i * 0.5 + 0.496, b - 0.004, R.uniform(-0.002, 0.002), 0.006)
    # signs, half a metre each
    a, b = V['signs']
    c = (a + b) / 2
    face = ['green', 'green', 'orange', 'blue', 'red', 'yellow', 'yellow', 'white']
    for i, m in enumerate(face):
        x = i * 0.5
        box('white', x, a, x + 0.5, b, 0.0)
        box(m, x + 0.012, a + 0.012, x + 0.488, b - 0.012, 0.003)

    def man(x, y, s):
        disc('white', x + 0.022 * s, y + 0.072 * s, 0.017 * s, 0.006)
        for p, q, w in (((0.012, 0.05), (-0.012, -0.012), 0.030), ((-0.012, -0.010), (0.030, -0.036), 0.018), ((0.030, -0.036), (0.022, -0.078), 0.016), ((-0.012, -0.010), (-0.030, -0.045), 0.018), ((-0.030, -0.045), (-0.066, -0.040), 0.015), ((0.010, 0.045), (0.046, 0.022), 0.013), ((0.010, 0.045), (-0.030, 0.034), 0.013)):
            d = Vector((q[0] - p[0], q[1] - p[1]))
            e = Vector((-d.y, d.x)).normalized() * w / 2
            poly('white', [((x + (v[0] + o * e.x) * s), (y + (v[1] + o * e.y) * s)) for v, o in ((p, 1), (p, -1), (q, -1), (q, 1))])

    def arrow(x, y, s, d=1):
        poly('white', [(x - 0.06 * s * d, y - 0.016 * s), (x + 0.01 * s * d, y - 0.016 * s), (x + 0.01 * s * d, y - 0.045 * s), (x + 0.07 * s * d, y), (x + 0.01 * s * d, y + 0.045 * s), (x + 0.01 * s * d, y + 0.016 * s), (x - 0.06 * s * d, y + 0.016 * s)])
    man(0.15, c, 1.15)
    arrow(0.35, c, 1.2)
    arrow(0.62, c, 1.0, -1)
    text('white', '80 m', 0.84, c, 0.10)
    text('white', 'SOS', 1.25, c, 0.17)
    text('white', 'SOS', 1.67, c + 0.045, 0.085)
    text('white', '112', 1.67, c - 0.05, 0.10)
    box('white', 1.86, c - 0.075, 1.92, c + 0.075, 0.006, 0.01)
    text('white', 'FIRE', 2.25, c, 0.14)
    text('black', '4.8 m', 2.75, c, 0.13)
    poly('black', [(3.12, a + 0.03), (3.38, a + 0.03), (3.25, b - 0.03)], 0.006)
    text('yellow', '!', 3.25, c - 0.02, 0.15, 0.008)
    a, b = V['curb']
    box('hole', 0, a, W, b, -0.02)
    for i in range(4):
        box('concrete', i + 0.004, a, i + 0.996, b, 0.0, 0.010)
    a, b = V['rivet']
    box('steel', 0, a, W, b, 0.0)
    for i in range(32):
        disc('steel', 0.0625 + i * 0.125, (a + b) / 2, 0.014, 0.010, top=0.007, seg=14)
    a, b = V['grate']
    box('hole', 0, a, W, b, -0.03, z0=-0.06)
    for y in (a, b - 0.018):
        box('steelDark', 0, y, W, y + 0.018, 0.0, 0.003)
    for i in range(80):
        box('steelDark', i * 0.05 + 0.012, a + 0.012, i * 0.05 + 0.034, b - 0.012, -0.002, 0.003)
    a, b = V['cable']
    box('steelDark', 0, a, W, b, -0.02)
    for y, r_, m in ((0.022, 0.011, 'black'), (0.047, 0.014, 'rubber'), (0.075, 0.011, 'black'), (0.100, 0.013, 'black')):
        bm = bm_of(m)
        bmesh.ops.create_cone(bm, cap_ends=False, segments=12, radius1=r_, radius2=r_, depth=W, matrix=Matrix.Translation((W / 2, a + y, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Y'))
    for i in range(8):
        box('steel', 0.22 + i * 0.5, a, 0.25 + i * 0.5, b, 0.018, 0.003)
    a, b = V['hazard']
    box('yellow', 0, a, W, b, 0.0)
    for i in range(16):
        x = i * 0.25
        for dx in (0, W) if i == 0 else (0, -W) if i == 15 else (0,):
            poly('black', [(x + dx, a), (x + 0.125 + dx, a), (x + 0.125 + 0.125 + dx, b), (x + 0.125 + dx, b)], 0.001)
    a, b = V['moulding']
    box('white', 0, a, W, b, 0.0)
    for y0, y1, z in ((0.0, 0.03, 0.018), (0.045, 0.080, 0.012), (0.092, 0.125, 0.026)):
        box('white', 0, a + y0, W, a + y1, z, 0.010)


def run(args):
    model()
    for name, bm in OBJ.items():
        me = bpy.data.meshes.new(name)
        bm.normal_update()
        bm.to_mesh(me)
        o = bpy.data.objects.new(name, me)
        me.materials.append(MATS[name][0])
        bpy.context.scene.collection.objects.link(o)
    log('modelled', sum(len(o.data.polygons) for o in bpy.data.objects), 'faces')
    cam = bpy.data.cameras.new('c')
    cam.type, cam.ortho_scale = 'ORTHO', W
    co = bpy.data.objects.new('c', cam)
    co.location = (W / 2, W / 2, 2)
    bpy.context.scene.collection.objects.link(co)
    size = int(args[0]) if args else TRIM['size']
    for name, samples, view in (('base', 10, 'Standard'), ('normal', 10, 'Raw'), ('orm', 14, 'Raw')):
        sc = cycles(samples)
        sc.camera = co
        sc.render.resolution_x = sc.render.resolution_y = size
        sc.view_settings.view_transform = view
        sc.render.dither_intensity = 0
        for m, out, em in MATS.values():
            m.node_tree.links.new(out[name], em.inputs[0])
        f = sc.render.image_settings
        f.file_format, f.color_mode, f.quality = 'WEBP', 'RGB', {'base': 84, 'normal': 88, 'orm': 80}[name]
        sc.render.filepath = f'{OUT}/trim_{name}.webp'
        bpy.ops.render.render(write_still=True)
        log(name)
