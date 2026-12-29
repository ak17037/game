# Packs the working materials of car_gt_v2 into six, unwraps, bakes and paints.
#   GT_Paint   body colour x livery and wear (unique 2K map), clearcoat
#   GT_Trim    everything opaque that is neither paint nor wheel: atlas x vertex colour
#   GT_Wheel   tyres, rims, brakes
#   GT_Glass   GT_Lights (8 lamp cells)   GT_Live (display, number plates, mirrors)
from common import *
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
TEX = os.path.abspath(os.path.join(HERE, '..', '..', '..', 'assets-src', 'vehicles', 'car_gt_v2', 'textures'))
CELL = json.load(open(os.path.join(TEX, 'cells.json')))
SIZE = 2048

# working material -> atlas cell, tint, metres per 1024 pixels (None: shrink to fit)
TRIM = {
    'M_CarbonFiber': ('carbon', (1, 1, 1), 0.32), 'M_GlossBlack': ('gloss', (0.010, 0.010, 0.011), None), 'M_InteriorPlastic': ('plastic', (0.030, 0.030, 0.033), 0.5), 'M_Grille': ('grille', (1, 1, 1), 0.40),
    'M_Chrome': ('metal', (0.95, 0.96, 0.98), 0.4), 'M_Alloy': ('metal', (0.62, 0.63, 0.66), 0.4), 'M_Anodised': ('metal', (0.050, 0.052, 0.060), 0.4), 'M_Exhaust': ('metal', (0.62, 0.45, 0.33), 0.4), 'M_Soot': ('soot', (0.35, 0.33, 0.32), None),
    'M_HeadlightHousing': ('gloss', (0.045, 0.047, 0.052), None), 'M_InteriorLeather': ('leather', (0.030, 0.030, 0.033), 0.4), 'M_Alcantara': ('suede', (0.045, 0.046, 0.051), 0.4), 'M_Belt': ('webbing', (0.62, 0.030, 0.020), 0.25),
    'M_Webbing': ('webbing', (0.62, 0.030, 0.020), 0.25), 'M_Suit': ('fabric', (0.075, 0.085, 0.110), 0.50), 'M_Glove': ('fabric', (0.060, 0.060, 0.066), 0.30), 'M_GlovePad': ('pad', (0.34, 0.05, 0.035), 0.10), 'M_Helmet': ('gloss', (0.84, 0.85, 0.86), None),
    'M_Visor': ('gloss', (0.012, 0.014, 0.020), None), 'M_Cage': ('worn', (0.72, 0.73, 0.74), 0.7), 'M_PaintedFloor': ('worn', (0.27, 0.28, 0.30), 0.9), 'M_BrakeCaliper': ('metal', (0.55, 0.04, 0.02), 0.4), 'M_TyreRubber': ('plastic', (0.030, 0.030, 0.031), 0.5),
    'M_TowRed': ('worn', (0.74, 0.030, 0.018), 0.5), 'M_ExtRed': ('worn', (0.70, 0.025, 0.016), 0.8), 'M_BtnRed': ('gloss', (0.72, 0.022, 0.015), None), 'M_BtnBlue': ('gloss', (0.018, 0.13, 0.62), None), 'M_BtnYellow': ('gloss', (0.88, 0.50, 0.018), None),
    'M_BtnGreen': ('gloss', (0.022, 0.42, 0.085), None), 'M_BtnWhite': ('gloss', (0.82, 0.83, 0.84), None), 'M_Panel': ('panel', (1, 1, 1), 0), 'M_SunStrip': ('sunstrip', (1, 1, 1), 0), 'M_ExtLabel': ('extlabel', (1, 1, 1), 0), 'M_Emblem': ('emblem', (1, 1, 1), 0),
}
WHEEL = {'W_Tyre': ('tyre', 0), 'W_Disc': ('disc', 0), 'W_Rim': ('rim', 0.4), 'W_RimCut': ('cut', None), 'W_Nut': ('nut', None), 'W_Caliper': ('caliper', None), 'W_Bell': ('bell', None), 'W_Bolt': ('bolt', None)}
LAMP = {'M_Headlight': 0, 'M_DRL': 1, 'M_Taillight': 2, 'M_BrakeLight': 3, 'M_Indicator': 4, 'M_RainLight': 6}
LIVE = {'M_Display': (0, 0, 512, 272), 'M_Number': (522, 8, 488, 332), 'M_Mirror': (100, 400, 8, 8)}
FINAL = ['GT_Paint', 'GT_Trim', 'GT_Wheel', 'GT_Glass', 'GT_Lights', 'GT_Live']


def fit(me, p, l, box_, W, H, dens, per):
    """box projection of one face into its atlas cell; whole periods are taken off, so
    the pattern runs on from face to face"""
    x0, y0, w, h = box_
    a = max(range(3), key=lambda i: abs(p.normal[i]))
    P = []
    for li in p.loop_indices:
        c = me.vertices[me.loops[li].vertex_index].co
        P.append(((c.y, c.z), (c.x, c.z), (c.x, c.y))[a])
    P = np.array(P, float)
    if dens:
        P = P / dens * 1024
    else:
        P = P * 900
    lo, hi = P.min(0), P.max(0)
    m = 6.0
    room = np.array([w, h]) - 2 * m
    ext = np.maximum(hi - lo, 1e-9)
    k = min(1.0, *(room / ext))
    if dens and per and k == 1.0:
        shift = np.floor((lo - m) / per) * per
        Q = P - shift
        if (Q.max(0) > np.array([w, h]) - m).any():     # does not fit on the pattern's grid: just move it in
            Q = P - lo + m
    else:
        Q = (P - lo) * k + m
    for li, (u, v) in zip(p.loop_indices, Q):
        l.data[li].uv = ((x0 + u) / W, 1 - (y0 + v) / H)
    return k < 1.0 and bool(dens)


def pack(objs):
    """six materials, atlas UVs, tints"""
    for n in FINAL:
        mat(n)
    squeezed = 0
    for me in {o.data for o in objs}:
        names = [m.name.split('.')[0] for m in me.materials] or ['M_InteriorPlastic']
        l = me.uv_layers.get('UVMap') or me.uv_layers.new(name='UVMap')
        col = me.color_attributes.get('Tint') or me.color_attributes.new('Tint', 'BYTE_COLOR', 'CORNER')
        tint = np.ones((len(me.loops), 4), np.float32)
        idx = np.zeros(len(me.polygons), int)
        for p in me.polygons:
            n = names[min(p.material_index, len(names) - 1)]
            loops = list(p.loop_indices)
            if n == 'M_CarPaint':
                pass
            elif n == 'M_Glass':
                idx[p.index] = 3
            elif n in LAMP:
                idx[p.index], c = 4, LAMP[n]
                if n == 'M_Indicator' and p.center.x < 0:
                    c = 5
                for li in loops:
                    l.data[li].uv = ((c + 0.5) / 8, 0.5)
            elif n in LIVE:
                idx[p.index] = 5
                x, y, w, h = LIVE[n]
                for li in loops:
                    u, v = l.data[li].uv if n != 'M_Mirror' else (0.5, 0.5)
                    l.data[li].uv = ((x + u * w) / 1024, 1 - (y + (1 - v) * h) / 512)
            elif n in WHEEL:
                idx[p.index] = 2
                cell, d = WHEEL[n]
                x, y, w, h, per = CELL['wheel'][cell]
                if cell == 'tyre':
                    for li in loops:
                        u, v = l.data[li].uv
                        l.data[li].uv = (u, 1 - (1 - v) * 0.4985 - 0.0008)
                elif cell == 'disc':
                    for li in loops:
                        u, v = l.data[li].uv
                        l.data[li].uv = ((x + 3 + u * (w - 6)) / 2048, 1 - (y + 3 + (1 - v) * (h - 6)) / 1024)
                else:
                    squeezed += fit(me, p, l, (x, y, w, h), 2048, 1024, d, per)
            else:
                idx[p.index] = 1
                cell, t, d = TRIM[n]
                x, y, w, h, per = CELL['trim'][cell]
                tint[loops, :3] = t
                if d == 0:
                    for li in loops:
                        u, v = l.data[li].uv
                        l.data[li].uv = ((x + 1 + u * (w - 2)) / 2048, 1 - (y + 1 + (1 - v) * (h - 2)) / 2048)
                else:
                    squeezed += fit(me, p, l, (x, y, w, h), 2048, 2048, d, per)
        col.data.foreach_set('color', tint.ravel())
        me.color_attributes.active_color = col
        me.color_attributes.render_color_index = me.color_attributes.find('Tint')
        used = sorted(set(idx.tolist()))
        me.materials.clear()
        for k in used:
            me.materials.append(mat(FINAL[k]))
        me.polygons.foreach_set('material_index', [used.index(i) for i in idx.tolist()])
        me.update()
    return squeezed


# ------------------------------------------------------------- unique UVs
def weight(o):
    """share of the unique map: paint in full, the rest only needs soft shading"""
    n = o.name
    if n.startswith(('Engine', 'ArchLiners', 'Floor', 'CabinTub', 'SideDucts', 'Driver_Body', 'Seals', 'FrontGrilles', 'RearGrille')):
        return 0.26
    if n.startswith(('Tyre', 'Rim', 'BrakeDisc', 'Caliper')):
        return 0.30
    if any(m.name == 'GT_Paint' for m in o.data.materials):
        return 1.0
    return 0.40


SKIP = ('Windshield', 'SideWindow', 'HeadlampLens', 'HeadlampLED', 'Indicator', 'Taillight_', 'BrakeLight', 'RainLight', 'Display_', 'Mirror_C', 'Badges', 'NumberPanels', 'DoorHandles', 'Wiper', 'SunStrip')


def unique_uv(objs):
    for o in objs:
        me = o.data
        l = me.uv_layers.get('Unique') or me.uv_layers.new(name='Unique')
        if o.name.startswith(SKIP) or o.name == 'Taillight':
            l.data.foreach_set('uv', [0.9985] * (2 * len(l.data)))
    objs = [o for o in objs if not (o.name.startswith(SKIP) or o.name == 'Taillight')]
    for o in objs:
        o.data.uv_layers.active = o.data.uv_layers['Unique']
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(64), island_margin=0.0, area_weight=0.6, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.average_islands_scale()
    bpy.ops.object.mode_set(mode='OBJECT')
    for o in objs:
        uv = np.empty(2 * len(o.data.loops))
        o.data.uv_layers['Unique'].data.foreach_get('uv', uv)
        o.data.uv_layers['Unique'].data.foreach_set('uv', uv * weight(o))
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True, rotate_method='CARDINAL', margin_method='FRACTION', margin=0.0009, shape_method='AABB')
    bpy.ops.object.mode_set(mode='OBJECT')
    for o in objs:
        uv = np.empty(2 * len(o.data.loops))
        o.data.uv_layers['Unique'].data.foreach_get('uv', uv)
        o.data.uv_layers['Unique'].data.foreach_set('uv', uv * 0.994)
    for o in objs:
        o.data.uv_layers.active = o.data.uv_layers['UVMap']
        o.data.uv_layers['UVMap'].active_render = True


def share_wheel_uv(car):
    """right-hand wheels use the baked space of the left ones: same faces, same vertices"""
    for key in 'FR':
        for part in ('Tyre', 'Rim', 'BrakeDisc', 'Caliper'):
            a, b = bpy.data.objects[f'{part}_{key}L'].data, bpy.data.objects[f'{part}_{key}R'].data
            la, lb = a.uv_layers['Unique'], b.uv_layers.get('Unique') or b.uv_layers.new(name='Unique')
            for p, q in zip(a.polygons, b.polygons):
                at = {a.loops[i].vertex_index: la.data[i].uv.copy() for i in p.loop_indices}
                for i in q.loop_indices:
                    lb.data[i].uv = at[b.loops[i].vertex_index]


# ------------------------------------------------------------------ baking
def bake(objs, seconds=None):
    """ambient occlusion, position, normal and a paint mask, all in the unique space"""
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    pr = bpy.context.preferences.addons['cycles'].preferences
    for kind in ('OPTIX', 'CUDA'):
        try:
            pr.compute_device_type = kind
            pr.get_devices()
            break
        except Exception:
            continue
    for d in pr.devices:
        d.use = True
    sc.cycles.device = 'GPU'
    sc.world = sc.world or bpy.data.worlds.new('w')
    sc.world.light_settings.distance = 0.5
    cp = []
    for o in objs:
        if o.name.startswith(SKIP) or o.name == 'Taillight':
            continue
        c = copy_obj(o)
        c.parent = None
        c.matrix_world = o.matrix_world.copy()
        c.data.uv_layers.active = c.data.uv_layers['Unique']
        cp.append(c)
    j = join(cp, 'bake')
    j.data.uv_layers.active = j.data.uv_layers['Unique']
    was = {o: o.hide_render for o in sc.objects if o is not j}
    for o in sc.objects:
        o.hide_render = o is not j
    keep = [m for m in j.data.materials]
    out = {}
    for kind in ('AO', 'POS', 'NRM', 'MASK'):
        im = bpy.data.images.new('bake_' + kind, SIZE, SIZE, alpha=True, float_buffer=kind != 'AO')
        im.colorspace_settings.name = 'Non-Color'
        im.generated_color = (0, 0, 0, 0)
        for i, m0 in enumerate(keep):
            m = bpy.data.materials.new('bake')
            m.use_nodes = True
            nt = m.node_tree
            nt.nodes.clear()
            N = nt.nodes.new
            t = N('ShaderNodeTexImage')
            t.image = im
            nt.nodes.active = t
            res = N('ShaderNodeOutputMaterial')
            if kind == 'AO':
                nt.links.new(N('ShaderNodeBsdfDiffuse').outputs[0], res.inputs[0])
            else:
                e, g = N('ShaderNodeEmission'), N('ShaderNodeNewGeometry')
                if kind == 'POS':
                    nt.links.new(g.outputs['Position'], e.inputs[0])
                elif kind == 'NRM':
                    nt.links.new(g.outputs['Normal'], e.inputs[0])
                else:
                    v = 1.0 if m0.name == 'GT_Paint' else 0.0
                    e.inputs[0].default_value = (v, v, v, 1)
                nt.links.new(e.outputs[0], res.inputs[0])
            j.data.materials[i] = m
        activate(j)
        sc.cycles.samples = 96 if kind == 'AO' else 1
        bpy.ops.object.bake(type='AO' if kind == 'AO' else 'EMIT', margin=0 if kind == 'POS' else 4, use_clear=True)
        px = np.empty(SIZE * SIZE * 4, np.float32)
        im.pixels.foreach_get(px)
        out[kind] = px.reshape(SIZE, SIZE, 4).copy()
        bpy.data.images.remove(im)
    bpy.data.objects.remove(j, do_unlink=True)
    for m in [m for m in bpy.data.materials if m.name.startswith('bake')]:
        bpy.data.materials.remove(m)
    for o, h in was.items():
        o.hide_render = h
    return out


def spread(a, w):
    """pull-push: fills the empty parts of the map so mip levels stay clean"""
    lv = [(a * w[..., None], w)]
    while lv[-1][0].shape[0] > 1:
        s, k = lv[-1]
        h = s.shape[0] // 2
        s2, k2 = s.reshape(h, 2, h, 2, -1).sum((1, 3)), k.reshape(h, 2, h, 2).sum((1, 3))
        lv.append((np.where(k2[..., None] > 0, s2 / np.maximum(k2, 1e-6)[..., None], 0), (k2 > 0).astype(np.float32)))
    out = lv[-1][0]
    for s, k in reversed(lv[:-1]):
        out = np.where(k[..., None] > 0, s, np.repeat(np.repeat(out, 2, 0), 2, 1))
    return out


def vnoise(P, scale, seed):
    """value noise at points P (metres)"""
    q = P * scale
    i = np.floor(q).astype(np.int64)
    f = (q - i).astype(np.float32)
    f = f * f * (3 - 2 * f)
    out = np.zeros(P.shape[:-1], np.float32)
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                h = (i[..., 0] + dx) * 73856093 ^ (i[..., 1] + dy) * 19349663 ^ (i[..., 2] + dz) * 83492791 ^ seed * 2654435761
                h = (h ^ (h >> 13)) * 1274126177 & 0x7fffffff
                r = ((h ^ (h >> 16)) & 0xffff).astype(np.float32) / 65535
                out += r * (f[..., 0] if dx else 1 - f[..., 0]) * (f[..., 1] if dy else 1 - f[..., 1]) * (f[..., 2] if dz else 1 - f[..., 2])
    return out


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def paint(B_):
    """livery, lettering, stone chips, dirt and rubber, painted in car space"""
    pos, nrm = B_['POS'], B_['NRM']
    have = (B_['AO'][..., 3] > 0.5).astype(np.float32)
    P = np.stack([pos[..., 0], pos[..., 2], -pos[..., 1]], -1)     # game space: x left, y up, z forward
    N = np.stack([nrm[..., 0], nrm[..., 2], -nrm[..., 1]], -1)
    x, y, z = P[..., 0], P[..., 1], P[..., 2]
    ao = np.clip(B_['AO'][..., 0], 0, 1)
    pm = B_['MASK'][..., 0] > 0.5
    soft = 0.0016
    band = lambda v, a, b: smooth(a - soft, a + soft, v) * (1 - smooth(b - soft, b + soft, v))
    up = smooth(0.25, 0.35, np.abs(N[..., 1])) * (y > 0.35)
    # stripes over the bonnet and tail, offset to the driver's side
    dark = band(x, 0.175, 0.330) * up + band(x, 0.130, 0.150) * up
    # rising wedge along the flank
    side = smooth(0.35, 0.45, np.abs(N[..., 0]))
    s = y - 0.150 - 0.36 * np.clip((0.95 - z) / 2.7, 0, 1) ** 1.25
    dark = np.maximum(dark, side * (1 - smooth(-soft, soft, s)) * (z < 1.15))
    dark = np.maximum(dark, side * band(s, 0.016, 0.028) * (z < 1.15))
    # lettering
    im = bpy.data.images.load(os.path.join(TEX, 'decals.png'), check_existing=True)
    im.colorspace_settings.name = 'Non-Color'
    w, h = im.size
    D = np.empty(w * h * 4, np.float32)
    im.pixels.foreach_get(D)
    D = D.reshape(h, w, 4)[..., 0]

    def text(row, cz, cy, height, u_axis='side', slope=0.0):
        """row of decals.png centred at (cz, cy); reads correctly on both flanks"""
        width = height * 8
        if u_axis == 'side':
            u = (cz - z) * np.sign(x) * 1.0 / width + 0.5
            v = (y - cy - slope * (z - cz)) / height + 0.5
            where = side > 0.5
        else:                                    # nose or tail, seen from outside
            sg = 1 if u_axis == 'front' else -1
            u, v = 0.5 + sg * (x - cz) / width * 1.0, (y - cy) / height + 0.5
            where = (N[..., 2] * sg) > 0.35
        ok = where & (u > 0) & (u < 1) & (v > 0.02) & (v < 0.98)
        px = np.clip((u * w).astype(int), 0, w - 1)
        py = np.clip(((5 - row + v) * 128).astype(int), 0, h - 1)
        return np.where(ok, D[py, px], 0)
    ink = np.maximum.reduce([text(4, -1.02, 0.800, 0.072), text(3, -1.70, 0.640, 0.060)])
    cut = text(0, -0.13, 0.208, 0.056)             # body colour showing through the dark wedge
    dark = np.where(cut > 0, dark * (1 - cut), dark)
    base = np.ones(P.shape, np.float32)
    base *= 1 - np.clip(dark, 0, 1)[..., None] * (1 - np.array([0.045, 0.047, 0.052]))
    base *= 1 - ink[..., None] * 0.94
    rough = np.full(x.shape, 0.42, np.float32) + 0.10 * np.clip(dark, 0, 1)
    # dirt: thrown up behind the wheels, along the sills, in the gaps
    n1, n2, n3 = vnoise(P, 5.0, 1), vnoise(P, 22.0, 2), vnoise(P * [1, 1, 0.25], 60.0, 3)
    low = 1 - smooth(0.16, 0.62, y)
    behind = np.maximum(np.exp(-((z - 0.98) / 0.22) ** 2) * (z < 1.35), np.exp(-((z + 1.62) / 0.24) ** 2)) * (1 - smooth(0.30, 0.78, y))
    film = np.clip((0.55 * low + 0.75 * behind) * (0.35 + 0.9 * n1) * (0.55 + 0.7 * n3) - 0.06, 0, 0.75)
    gap = np.clip((0.62 - ao) * 1.5, 0, 0.65) * (0.6 + 0.6 * n2)
    tail = smooth(-1.75, -2.02, z) * (0.20 + 0.45 * n1) * smooth(0.95, 0.5, y)        # soot round the exhausts
    base *= (1 - film)[..., None] + film[..., None] * np.array([0.50, 0.44, 0.37])
    base *= (1 - gap * 0.75)[..., None]
    base *= (1 - np.clip(tail, 0, 0.6))[..., None]
    rough = np.clip(rough + 0.55 * film + 0.35 * gap + 0.30 * tail + 0.06 * (n2 - 0.5), 0, 1)
    # stone chips: only where the air stream hits, in clusters
    rng = np.random.default_rng(17)
    hit = np.clip(N[..., 2], 0, 1) ** 1.3 * smooth(-0.6, 1.7, z) + 0.45 * behind + 0.25 * np.clip(N[..., 2], 0, 1)
    dens = np.clip(hit, 0, 1) * (0.25 + 1.5 * np.clip(n2 - 0.45, 0, 1)) * 0.0062
    seed = (rng.random(x.shape) < dens) & pm
    big = (rng.random(x.shape) < dens * 0.035) & pm
    for d in ((0, 1), (1, 0), (1, 1)):
        big = big | np.roll(big, d, (0, 1))
    chip = seed | big
    base[chip] = np.array([0.30, 0.29, 0.28])
    rough[chip] = 0.95
    # fine rubber streaks along the flanks
    st = np.clip(vnoise(P * [1, 9, 0.7], 24.0, 5) - 0.70, 0, 1) * 1.6 * side * low
    base *= (1 - np.clip(st, 0, 0.45))[..., None]
    base = np.where(pm[..., None], base, 1.0)
    orm = np.stack([ao, np.where(pm, rough, 1.0), np.ones_like(ao)], -1)
    k = int(SIZE * 0.9965)
    base[k:, k:], orm[k:, k:], have[k:, k:] = 1.0, 1.0, 1.0
    return spread(base.astype(np.float32), have), spread(orm.astype(np.float32), have)


def store(name, a, srgb):
    a = np.clip(a, 0, 1)
    if srgb:
        a = np.where(a <= 0.0031308, a * 12.92, 1.055 * np.power(np.maximum(a, 1e-9), 1 / 2.4) - 0.055)
    old = bpy.data.images.get(name)
    if old:
        bpy.data.images.remove(old)
    im = bpy.data.images.new(name, SIZE, SIZE, alpha=False)
    im.colorspace_settings.name = 'sRGB' if srgb else 'Non-Color'
    im.pixels.foreach_set(np.concatenate([a, np.ones(a.shape[:2] + (1,))], -1).astype(np.float32).ravel())
    im.filepath_raw, im.file_format = os.path.join(TEX, name + '.png'), 'PNG'
    im.save()
    return im


# --------------------------------------------------------------- materials
def image(name, data):
    im = bpy.data.images.get(name) or bpy.data.images.load(os.path.join(TEX, name + '.png'))
    im.name = name
    im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
    return im


def materials():
    g = bpy.data.node_groups.get('glTF Material Output')
    if not g:
        g = bpy.data.node_groups.new('glTF Material Output', 'ShaderNodeTree')
        g.interface.new_socket('Occlusion', in_out='INPUT', socket_type='NodeSocketFloat')
        g.nodes.new('NodeGroupInput')

    def make(name):
        m = mat(name)
        m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        b, o = nt.nodes.new('ShaderNodeBsdfPrincipled'), nt.nodes.new('ShaderNodeOutputMaterial')
        nt.links.new(b.outputs[0], o.inputs[0])
        m.use_backface_culling = True

        def tex(img, data, uv='UVMap'):
            t, u = nt.nodes.new('ShaderNodeTexImage'), nt.nodes.new('ShaderNodeUVMap')
            t.image, u.uv_map = image(img, data), uv
            nt.links.new(u.outputs[0], t.inputs[0])
            return t.outputs[0]

        def split(s):
            n = nt.nodes.new('ShaderNodeSeparateColor')
            nt.links.new(s, n.inputs[0])
            return n.outputs

        def mix(a, colour=None):
            n = nt.nodes.new('ShaderNodeMix')
            n.data_type, n.blend_type = 'RGBA', 'MULTIPLY'
            n.inputs[0].default_value = 1.0
            nt.links.new(a, n.inputs[6])
            if colour is None:
                c = nt.nodes.new('ShaderNodeVertexColor')
                c.layer_name = 'Tint'
                nt.links.new(c.outputs[0], n.inputs[7])
            else:
                n.inputs[7].default_value = (*colour, 1)
            return n.outputs[2]

        def occlusion():
            n = nt.nodes.new('ShaderNodeGroup')
            n.node_tree = g
            nt.links.new(split(tex('unique_orm', True, 'Unique'))[0], n.inputs[0])

        def normal_(img, k=1.0):
            n = nt.nodes.new('ShaderNodeNormalMap')
            n.uv_map, n.inputs['Strength'].default_value = 'UVMap', k
            nt.links.new(tex(img, True), n.inputs['Color'])
            nt.links.new(n.outputs[0], b.inputs['Normal'])
        return m, nt.links.new, b.inputs, tex, split, mix, occlusion, normal_
    m, L, I, tex, split, mix, occ, nrm = make('GT_Paint')
    L(mix(tex('unique_base', False, 'Unique'), (0.055, 0.16, 0.52)), I['Base Color'])
    s = split(tex('unique_orm', True, 'Unique'))
    L(s[1], I['Roughness'])
    I['Metallic'].default_value, I['Coat Weight'].default_value, I['Coat Roughness'].default_value = 0.55, 1.0, 0.04
    occ()
    for name, pre in (('GT_Trim', 'trim'), ('GT_Wheel', 'wheel')):
        m, L, I, tex, split, mix, occ, nrm = make(name)
        L(mix(tex(pre + '_base', False)) if pre == 'trim' else tex(pre + '_base', False), I['Base Color'])
        s = split(tex(pre + '_orm', True))
        L(s[1], I['Roughness'])
        L(s[2], I['Metallic'])
        nrm(pre + '_normal')
        occ()
    m, L, I, *_ = make('GT_Glass')
    I['Base Color'].default_value, I['Roughness'].default_value, I['Alpha'].default_value = (0.012, 0.016, 0.018, 1), 0.02, 0.26
    m.surface_render_method = 'BLENDED'
    m.use_backface_culling = False
    m, L, I, tex, *_ = make('GT_Lights')
    L(tex('lights_base', False), I['Base Color'])
    L(tex('lights_emit', False), I['Emission Color'])
    I['Emission Strength'].default_value, I['Roughness'].default_value = 3.0, 0.15
    m, L, I, tex, *_ = make('GT_Live')
    L(tex('live_base', False), I['Base Color'])
    L(tex('live_emit', False), I['Emission Color'])
    I['Emission Strength'].default_value, I['Roughness'].default_value = 1.0, 0.18
