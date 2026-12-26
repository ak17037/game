# Material library. Blender shows the full look (layered paint with flakes); the
# glTF export carries names, factors and texture maps, and the game rebuilds the
# paint with its own shader (src/render/carPaint.js).
from common import *
import os

TEX = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'textures')
AO_SIZE = 2048

# name: base colour, metallic, roughness, then options
#   tex: texture set, tile: metres covered by one repeat, coat: clearcoat, emit: (colour, strength)
LIB = {
    'M_CarPaint': dict(c=(0.62, 0.115, 0.006), m=0.62, r=0.34, coat=1.0, coat_r=0.03),
    'M_CarbonFiber': dict(c=(1, 1, 1), m=0.0, r=0.42, coat=1.0, coat_r=0.08, tex='carbon', tile=0.075, orm=False),
    'M_GlossBlack': dict(c=(0.006, 0.006, 0.007), m=0.0, r=0.12, coat=1.0, coat_r=0.02),
    'M_Glass': dict(c=(0.018, 0.022, 0.026), m=0.0, r=0.02, alpha=0.42),
    'M_TyreRubber': dict(c=(1, 1, 1), m=0.0, r=0.9, tex='tyre'),
    'M_Alloy': dict(c=(0.070, 0.073, 0.080), m=1.0, r=0.34),
    'M_AlloyCut': dict(c=(0.62, 0.63, 0.65), m=1.0, r=0.20),
    'M_BrakeDisc': dict(c=(1, 1, 1), m=0.75, r=0.42, tex='disc'),
    'M_BrakeCaliper': dict(c=(0.62, 0.018, 0.008), m=0.1, r=0.32, coat=0.8, coat_r=0.06),
    'M_Chrome': dict(c=(0.78, 0.79, 0.81), m=1.0, r=0.10),
    'M_Exhaust': dict(c=(0.36, 0.30, 0.27), m=1.0, r=0.26),
    'M_Grille': dict(c=(1, 1, 1), m=0.6, r=0.5, tex='grille', tile=0.060),
    'M_Mirror': dict(c=(0.82, 0.83, 0.85), m=1.0, r=0.02),
    'M_HeadlightHousing': dict(c=(0.045, 0.047, 0.052), m=0.8, r=0.28),
    'M_Headlight': dict(c=(0.9, 0.92, 0.95), m=0.0, r=0.10, emit=((1.0, 0.97, 0.93), 6.0)),
    'M_Taillight': dict(c=(0.25, 0.0, 0.0), m=0.0, r=0.18, emit=((1.0, 0.018, 0.006), 5.0)),
    'M_BrakeLight': dict(c=(0.22, 0.0, 0.0), m=0.0, r=0.18, emit=((1.0, 0.018, 0.006), 1.0)),
    'M_Indicator': dict(c=(0.30, 0.10, 0.0), m=0.0, r=0.18, emit=((1.0, 0.30, 0.01), 0.6)),
    'M_InteriorLeather': dict(c=(0.020, 0.020, 0.022), m=0.0, r=0.52, tex='leather', tile=0.10, only='normal'),
    'M_Alcantara': dict(c=(0.030, 0.031, 0.034), m=0.0, r=0.96, tex='alcantara', tile=0.03, only='normal'),
    'M_InteriorPlastic': dict(c=(0.010, 0.010, 0.011), m=0.0, r=0.72),
    'M_Belt': dict(c=(0.48, 0.012, 0.010), m=0.0, r=0.78),
    'M_Display': dict(c=(0.01, 0.01, 0.01), m=0.0, r=0.10, screen='display_cluster'),
    'M_Infotainment': dict(c=(0.01, 0.01, 0.01), m=0.0, r=0.10, screen='display_centre'),
    'M_Number': dict(c=(0.95, 0.95, 0.94), m=0.0, r=0.35, coat=1.0),
    'M_Helmet': dict(c=(0.80, 0.80, 0.80), m=0.0, r=0.22, coat=1.0),
    'M_Visor': dict(c=(0.010, 0.011, 0.014), m=0.4, r=0.05),
    'M_Suit': dict(c=(0.10, 0.10, 0.11), m=0.0, r=0.85),
    'M_Glove': dict(c=(0.015, 0.015, 0.016), m=0.0, r=0.85),
}
OWN_UV = {'M_TyreRubber', 'M_BrakeDisc', 'M_Display', 'M_Infotainment', 'M_Number'}


def image(name, data=True):
    im = bpy.data.images.get(name)
    if not im:
        im = bpy.data.images.load(os.path.join(TEX, name + '.png'))
        im.name = name
        im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
        im.pack()
    return im


def gltf_output():
    """the exporter reads ambient occlusion from this group"""
    g = bpy.data.node_groups.get('glTF Material Output')
    if not g:
        g = bpy.data.node_groups.new('glTF Material Output', 'ShaderNodeTree')
        g.interface.new_socket('Occlusion', in_out='INPUT', socket_type='NodeSocketFloat')
        g.nodes.new('NodeGroupInput')
    return g


def build(ao=None):
    for name, d in LIB.items():
        m = mat(name)
        m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        out = nt.nodes.new('ShaderNodeOutputMaterial')
        b = nt.nodes.new('ShaderNodeBsdfPrincipled')
        nt.links.new(b.outputs[0], out.inputs[0])
        I = b.inputs
        I['Base Color'].default_value = (*d['c'], 1)
        I['Metallic'].default_value, I['Roughness'].default_value = d['m'], d['r']
        if d.get('coat'):
            I['Coat Weight'].default_value, I['Coat Roughness'].default_value = d['coat'], d.get('coat_r', 0.05)
        if d.get('emit'):
            I['Emission Color'].default_value, I['Emission Strength'].default_value = (*d['emit'][0], 1), d['emit'][1]
        if d.get('alpha'):
            I['Alpha'].default_value = d['alpha']
            m.surface_render_method = 'BLENDED'
        m.use_backface_culling = name != 'M_Glass'

        def tex(img, data):
            t = nt.nodes.new('ShaderNodeTexImage')
            t.image = image(img, data)
            uv = nt.nodes.new('ShaderNodeUVMap')
            uv.uv_map = 'UVMap'
            nt.links.new(uv.outputs[0], t.inputs[0])
            return t
        if d.get('screen'):
            t = tex(d['screen'], False)
            nt.links.new(t.outputs[0], I['Emission Color'])
            I['Emission Strength'].default_value = 1.0
        if d.get('tex'):
            s = d['tex']
            if d.get('only') != 'normal':
                nt.links.new(tex(s + '_basecolor', False).outputs[0], I['Base Color'])
            nm = nt.nodes.new('ShaderNodeNormalMap')
            nm.uv_map = 'UVMap'
            nt.links.new(tex(s + '_normal', True).outputs[0], nm.inputs['Color'])
            nt.links.new(nm.outputs[0], I['Normal'])
            if d.get('only') != 'normal' and d.get('orm', True):
                sep = nt.nodes.new('ShaderNodeSeparateColor')
                nt.links.new(tex(s + '_orm', True).outputs[0], sep.inputs[0])
                nt.links.new(sep.outputs[1], I['Roughness'])
                nt.links.new(sep.outputs[2], I['Metallic'])
        if ao is not None and not d.get('emit') and name not in ('M_Glass', 'M_Number', 'M_Mirror'):
            t = nt.nodes.new('ShaderNodeTexImage')
            t.image, t.name = ao, 'AO'
            uv = nt.nodes.new('ShaderNodeUVMap')
            uv.uv_map = 'AO'
            nt.links.new(uv.outputs[0], t.inputs[0])
            g = nt.nodes.new('ShaderNodeGroup')
            g.node_tree = gltf_output()
            nt.links.new(t.outputs[0], g.inputs['Occlusion'])
    m = bpy.data.materials.get('studio_floor')


def layered_paint():
    """presentation look of the paint in Blender: metallic base, microflakes, pearl, clearcoat"""
    m = mat('M_CarPaint')
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    N, L = nt.nodes.new, nt.links.new
    geo = N('ShaderNodeTexCoord')
    vor = N('ShaderNodeTexVoronoi')
    vor.inputs['Scale'].default_value = 1500
    L(geo.outputs['Object'], vor.inputs['Vector'])
    # every cell is one flake with its own tilt
    sub = N('ShaderNodeVectorMath')
    sub.operation = 'SUBTRACT'
    sub.inputs[1].default_value = (0.5, 0.5, 0.5)
    L(vor.outputs['Color'], sub.inputs[0])
    sc = N('ShaderNodeVectorMath')
    sc.operation = 'SCALE'
    sc.inputs['Scale'].default_value = 0.22
    L(sub.outputs[0], sc.inputs[0])
    nrm = N('ShaderNodeNewGeometry')
    add = N('ShaderNodeVectorMath')
    add.operation = 'ADD'
    L(nrm.outputs['Normal'], add.inputs[0])
    L(sc.outputs[0], add.inputs[1])
    no = N('ShaderNodeVectorMath')
    no.operation = 'NORMALIZE'
    L(add.outputs[0], no.inputs[0])
    L(no.outputs[0], b.inputs['Normal'])
    # pearl: the colour drifts towards gold at grazing angles
    lw = N('ShaderNodeLayerWeight')
    lw.inputs['Blend'].default_value = 0.35
    mix = N('ShaderNodeMix')
    mix.data_type = 'RGBA'
    mix.inputs[6].default_value = b.inputs['Base Color'].default_value
    mix.inputs[7].default_value = (0.75, 0.27, 0.02, 1)
    L(lw.outputs['Facing'], mix.inputs[0])
    L(mix.outputs[2], b.inputs['Base Color'])


def detail_uv(o):
    """box projection in metres for tiling materials; hand-made UVs stay"""
    me = o.data
    l = me.uv_layers.get('UVMap') or me.uv_layers.new(name='UVMap')
    names = [s.name if s else '' for s in me.materials]
    M = o.matrix_world
    for p in me.polygons:
        n = names[p.material_index] if names else ''
        if n in OWN_UV:
            continue
        t = LIB.get(n, {}).get('tile', 0.25)
        a = max(range(3), key=lambda i: abs(p.normal[i]))
        for li in p.loop_indices:
            c = me.vertices[me.loops[li].vertex_index].co
            u, v = ((c.y, c.z), (c.x, c.z), (c.x, c.y))[a]
            l.data[li].uv = (u / t, v / t)
    return o


# parts that gain nothing from baked shade: they all point at one white texel
NO_AO = ('Windshield', 'SideWindow', 'HeadlampLens', 'EngineGlass', 'Seals', 'Badges', 'NumberPanels', 'DoorHandles', 'Wiper', 'Hub_', 'HeadlampLED', 'Indicator', 'Taillight', 'BrakeLight', 'RainLight', 'Floor', 'SpoilerStruts')
WHITE = 0.9985


def ao_uv(objs):
    """one shared atlas for every part"""
    for o in objs:
        l = o.data.uv_layers.get('AO') or o.data.uv_layers.new(name='AO')
        o.data.uv_layers.active = l
        if o.name.startswith(NO_AO):
            l.data.foreach_set('uv', [WHITE] * (2 * len(l.data)))
            o.data.uv_layers.active = o.data.uv_layers['UVMap']
            o.data.uv_layers['UVMap'].active_render = True
    objs = [o for o in objs if not o.name.startswith(NO_AO)]
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=0.0, area_weight=0.6, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.average_islands_scale()
    bpy.ops.uv.pack_islands(rotate=True, rotate_method='CARDINAL', margin_method='FRACTION', margin=0.0011, shape_method='AABB')
    bpy.ops.object.mode_set(mode='OBJECT')
    for o in objs:
        uv = np.empty(2 * len(o.data.loops))
        o.data.uv_layers['AO'].data.foreach_get('uv', uv)
        o.data.uv_layers['AO'].data.foreach_set('uv', uv * 0.994)  # keeps the white corner free
        o.data.uv_layers.active = o.data.uv_layers['UVMap']
        o.data.uv_layers['UVMap'].active_render = True


def bake_ao(groups, samples=64):
    """groups: lists of objects that shade each other"""
    im = bpy.data.images.new('horizon_supercar_ao', AO_SIZE, AO_SIZE, alpha=True, float_buffer=False)
    im.colorspace_settings.name = 'Non-Color'
    im.generated_color = (1, 1, 1, 1)
    build(im)
    for m in bpy.data.materials:
        if not m.node_tree:
            continue
        t = m.node_tree.nodes.get('AO')
        if not t:  # emissive parts still need a target
            t = m.node_tree.nodes.new('ShaderNodeTexImage')
            t.image, t.name = im, 'bake'
        m.node_tree.nodes.active = t
        t.select = True
    sc = bpy.context.scene
    sc.cycles.samples = samples
    sc.world.light_settings.distance = 0.55
    everything = [o for o in sc.objects if o.type == 'MESH']
    was = {o: o.hide_render for o in everything}
    for o in everything:
        o.hide_render = True
    # one joined copy per group: a single bake instead of one per part
    for k, g in enumerate(groups):
        cp = []
        for o in g:
            if o.name.startswith(NO_AO):
                continue
            c = copy_obj(o)
            c.parent = None
            c.matrix_world = o.matrix_world.copy()
            c.data.uv_layers.active = c.data.uv_layers['AO']
            cp.append(c)
        j = join(cp, 'bake')
        j.data.uv_layers.active = j.data.uv_layers['AO']
        activate(j)
        bpy.ops.object.bake(type='AO', use_clear=k == 0, margin=3, use_selected_to_active=False)
        bpy.data.objects.remove(j, do_unlink=True)
    for o, h in was.items():
        o.hide_render = h
    for m in bpy.data.materials:
        t = m.node_tree and m.node_tree.nodes.get('bake')
        if t:
            m.node_tree.nodes.remove(t)
    fill_background(im)
    im.pack()
    return im


def fill_background(im):
    """spread the baked values over the empty parts of the atlas (pull-push), so
    mip levels never mix in black, and leave a white corner for unshaded parts"""
    n = AO_SIZE
    px = np.empty(n * n * 4, np.float32)
    im.pixels.foreach_get(px)
    px = px.reshape(n, n, 4)
    v, a = px[..., 0].copy(), (px[..., 3] > 0.5).astype(np.float32)
    k = int(n * 0.996)
    v[k:, k:], a[k:, k:] = 1.0, 1.0
    levels = [(v * a, a)]
    while levels[-1][0].shape[0] > 1:
        s, w = levels[-1]
        h = s.shape[0] // 2
        s2, w2 = s.reshape(h, 2, h, 2).sum((1, 3)), w.reshape(h, 2, h, 2).sum((1, 3))
        m = np.maximum(w2, 1e-6)
        levels.append((np.where(w2 > 0, s2 / m, 0), (w2 > 0).astype(np.float32)))
    out = levels[-1][0]
    for s, w in reversed(levels[:-1]):
        up = np.repeat(np.repeat(out, 2, 0), 2, 1)
        out = np.where(w > 0, s, up)
    px[..., 0] = px[..., 1] = px[..., 2] = out
    px[..., 3] = 1
    im.pixels.foreach_set(px.ravel())
    im.update()
    im.alpha_mode = 'NONE'
