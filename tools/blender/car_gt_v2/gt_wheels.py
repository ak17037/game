# Centre-lock race wheels with slick tyres. Axle along x, outer face towards +x.
import gt_shape
from common import *
from details import solid_loft, lathe, box
import wheels as old

RIM = 0.262


def slick(width):
    """race slick: flat tread, square shoulder, bulged sidewall with raised lettering in the map"""
    w = width / 2
    half = [(R - 0.0000, 0.0), (R - 0.0006, 0.45), (R - 0.0020, 0.78), (R - 0.0060, 0.905), (R - 0.0150, 0.965), (R - 0.0300, 1.000), (R - 0.0480, 1.006), (RIM + 0.0140, 0.978), (RIM + 0.0050, 0.945), (RIM - 0.0030, 0.915)]
    prof = [(r, -x * w) for r, x in half[::-1]] + [(r, x * w) for r, x in half[1:]]
    n, segs = len(prof), 64
    d = [0]
    for i in range(1, n):
        d.append(d[-1] + math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]))
    s0, s1 = 5, n - 6      # shoulder rings: the map changes from sidewall to tread here

    def v_of(i):
        if i <= s0:
            return 0.25 * d[i] / d[s0]
        if i >= s1:
            return 0.75 + 0.25 * (d[i] - d[s1]) / (d[-1] - d[s1])
        return 0.25 + 0.5 * (d[i] - d[s0]) / (d[s1] - d[s0])
    vs, fs, uv = [], [], []
    for k in range(segs):
        a = 2 * math.pi * k / segs
        vs += [(x, r * math.cos(a), r * math.sin(a)) for r, x in prof]
    for k in range(segs):
        for i in range(n - 1):
            a, b = k * n + i, ((k + 1) % segs) * n + i
            fs.append([a, a + 1, b + 1, b])
            u0, u1 = 2 * k / segs, 2 * (k + 1) / segs
            uv += [(u0, v_of(i)), (u0, v_of(i + 1)), (u1, v_of(i + 1)), (u1, v_of(i))]
    o = new_mesh('Tyre', vs, fs, ['W_Tyre'])
    o.data.uv_layers.new(name='UVMap').data.foreach_set('uv', [c for p in uv for c in p])
    if sum(p.normal.dot(Vector((0, p.center.y, p.center.z))) for p in o.data.polygons) < 0:
        o.data.flip_normals()
    return smooth_angle(o, 0.9)


def rim(width):
    w = width / 2 - 0.006
    prof = [(RIM - 0.008, w - 0.002), (RIM + 0.003, w), (RIM + 0.005, w - 0.006), (RIM - 0.010, w - 0.022), (RIM - 0.026, w * 0.30), (RIM - 0.026, -w * 0.45), (RIM + 0.003, -w + 0.004), (RIM - 0.004, -w), (RIM - 0.033, -w * 0.45), (RIM - 0.033, w * 0.30), (RIM - 0.017, w - 0.026)]
    parts = [lathe('barrel', prof, 'W_Rim', axis='x', segs=56, closed=True, angle=0.6)]
    deep = 0.050 if width < 0.3 else 0.090
    face = lambda t: w - deep + (deep - 0.010) * t ** 1.55
    N = 6                                      # six spokes that split in two on the way out
    for p in range(N):
        a0 = 2 * math.pi * p / N
        for s in (1, -1):
            rings = []
            for t in np.linspace(0, 1, 7):
                r = 0.046 + (RIM - 0.016 - 0.046) * t
                ang = a0 + s * (math.radians(4.2) + math.radians(11.2) * max(0, t - 0.18) ** 0.9)
                hw, dep, x = 0.0165 - 0.0055 * t + 0.005 * max(0, t - 0.85) / 0.15, 0.040 - 0.016 * t, face(t)
                rad, tan = Vector((0, math.cos(ang), math.sin(ang))), Vector((0, -math.sin(ang), math.cos(ang)))
                rings.append([((x + dx), *(rad * r + tan * (hw * dw))[1:]) for dx, dw in ((0, -0.55), (0, 0.55), (-0.006, 1.0), (-dep, 0.6), (-dep, -0.6), (-0.006, -1.0))])
            b = solid_loft('spoke', rings, 'W_Rim', 0.55)
            b.data.materials.append(mat('W_RimCut'))
            for f in b.data.polygons:
                if len(f.vertices) == 4 and {v % 6 for v in f.vertices} == {0, 1}:
                    f.material_index = 1
            parts.append(b)
    x0 = face(0)
    parts.append(lathe('hubface', [(0.030, x0 + 0.002), (0.052, x0 - 0.002), (0.062, x0 - 0.012), (0.064, x0 - 0.036), (0.030, x0 - 0.036)], 'W_Rim', axis='x', segs=28, angle=0.5))
    # centre lock: anodised nut with castellations and the locking pin
    nut = [lathe('nut', [(0.0005, x0 + 0.010), (0.013, x0 + 0.010), (0.015, x0 + 0.026), (0.026, x0 + 0.026), (0.029, x0 + 0.021), (0.031, x0 - 0.004)], 'W_Nut', axis='x', segs=20, angle=0.5)]
    for k in range(6):
        a = 2 * math.pi * k / 6
        nut.append(box('lug', (0.016, 0.011, 0.010), (x0 + 0.012, 0.0325 * math.cos(a), 0.0325 * math.sin(a)), 'W_Nut', 0, Matrix.Rotation(a, 3, 'X')))
    nut.append(lathe('valve', [(0.0005, w - 0.006), (0.0035, w - 0.007), (0.004, w - 0.026)], 'W_Nut', axis='x', at=(0, (RIM - 0.022) * math.cos(0.52), (RIM - 0.022) * math.sin(0.52)), segs=6))
    return join(parts + nut, 'Rim')


def disc(rad, x):
    prof = [(0.112, x + 0.018), (rad - 0.002, x + 0.018), (rad, x + 0.016), (rad, x + 0.007), (rad - 0.010, x + 0.006), (rad - 0.010, x - 0.006), (rad, x - 0.007), (rad, x - 0.016), (rad - 0.002, x - 0.018), (0.112, x - 0.018), (0.112, x + 0.018)]
    d = lathe('BrakeDisc', prof, 'W_Disc', axis='x', segs=40, angle=0.5)
    uv = d.data.uv_layers.new(name='UVMap')
    for l in d.data.loops:
        v = d.data.vertices[l.vertex_index].co
        uv.data[l.index].uv = (0.5 + v.y / (2 * rad), 0.5 + v.z / (2 * rad))
    bell = lathe('bell', [(0.045, x + 0.036), (0.094, x + 0.036), (0.102, x + 0.028), (0.104, x + 0.012), (0.115, x + 0.010), (0.115, x + 0.0182)], 'W_Bell', axis='x', segs=28, angle=0.5)
    return join([d, bell], 'BrakeDisc')


def caliper(rad, x, angle):
    c = old.caliper(rad, x, angle)
    names = [m.name for m in c.data.materials]
    for i, n in enumerate(names):
        c.data.materials[i] = mat({'M_BrakeCaliper': 'W_Caliper', 'M_Chrome': 'W_Bolt'}.get(n, n))
    return c


def rot180(o, name):
    """a left wheel turned round for the right-hand side: no mirrored text, no negative scale"""
    c = copy_obj(o, name)
    c.data.transform(Matrix.Rotation(math.pi, 4, 'Z'))
    return c


def build(coll):
    """four corners: hub empty > spin empty > meshes; hubs sit at the true wheel centres"""
    nodes = {}
    for key, width, drad, dx, ang, z, tr in (('F', 0.300, 0.196, 0.004, -math.pi / 2 - 0.18, ZF, TRACK_F), ('R', 0.325, 0.190, -0.006, math.pi / 2 + 0.18, ZR, TRACK_R)):
        base = {'Tyre': slick(width), 'Rim': rim(width), 'BrakeDisc': disc(drad, dx)}
        cal = caliper(drad, dx, ang)
        for side in 'LR':
            sg = 1 if side == 'L' else -1
            hub = link(bpy.data.objects.new(f'wheel_{key}{side}', None), coll)
            hub.location, hub.empty_display_size = B(sg * tr / 2, R, z), 0.1
            spin = link(bpy.data.objects.new(f'spin_{key}{side}', None), coll)
            spin.parent, spin.empty_display_size = hub, 0.05
            for part, o in base.items():
                if side == 'R':
                    c = rot180(o, f'{part}_{key}R')
                else:
                    c = copy_obj(o, f'{part}_{key}L')
                for u in list(c.users_collection):
                    u.objects.unlink(c)
                coll.objects.link(c)
                c.parent = spin
            c = copy_obj(cal, f'Caliper_{key}{side}') if side == 'L' else mirror(cal, f'Caliper_{key}{side}')
            for u in list(c.users_collection):
                u.objects.unlink(c)
            coll.objects.link(c)
            c.parent = hub
            nodes[key + side] = hub
        for o in (*base.values(), cal):
            bpy.data.objects.remove(o, do_unlink=True)
    return nodes
