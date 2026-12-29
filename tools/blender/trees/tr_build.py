# The trees of the circuits and of Free Roam: 14 species, two levels of detail each.
#
#   blender -b --factory-startup -P tools/blender/trees/tr_build.py -- all
#
# Needs assets-src/trees/foliage.png (tr_textures.py). Writes assets-src/trees/trees.blend and
# assets/trees/trees.glb (Draco, no textures: the game lays its own foliage sheet over them).
# Beyond the second level the game shows a picture that it takes of the first one.
#
# Everything here is in game space: x right, y up, z towards the viewer, metres. A leaf card
# starts at a shoot and grows outwards. Vertex colour: rgb = light that reaches this place in the
# crown, alpha = how far the wind moves it (m, times 4); wood has alpha 0. The movement stays small:
# the game's temporal smoothing smears leaves that flutter more than a few centimetres.
import math, os, random, sys
import bpy
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
SRC, OUT = os.path.join(ROOT, 'assets-src', 'trees'), os.path.join(ROOT, 'assets', 'trees')
CELLS = dict(leafA=0, leafB=1, needle=2, frond=3, bush=6, bark=8, birch=9, hedge=10, beech=24, plane=25, birchleaf=26, pine=27, cypress=28, barkPlane=29, barkPalm=30, barkPine=31)
V = lambda *a: np.array(a, float)
UP = V(0, 1, 0)
def unit(v): return v / (np.linalg.norm(v) or 1)
def mix(a, b, t): return a + (b - a) * t
def smooth(a, b, x): t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def rect(name):  # u0, v at the lower edge, u1, v at the upper edge; v = 0 is the top of the sheet
    i, n = CELLS[name], .0012; u, v = i % 8 / 8, i // 8 / 4; return u + n, v + .25 - 2 * n, u + .125 - n, v + 2 * n

class Tree:
    def __init__(s, seed): s.R = random.Random(seed); s.p, s.n, s.u, s.c, s.f = [], [], [], [], []
    def vert(s, p, n, u, v, k, sway=0): s.p.append(p); s.n.append(unit(n)); s.u.append((u, v)); k = min(1, max(0, k)); s.c.append((k, k, k, min(1, sway * 4))); return len(s.p) - 1

    # ---- wood: a tapered tube through points; its bark repeats along the way
    def limb(s, pts, r0, r1, sides, cell, k0=.62, k1=.95, flare=0.0):
        u0, v0, u1, v1 = rect(cell); n = len(pts) - 1; frame = None; rings = []
        for i, p in enumerate(pts):
            d = unit(pts[min(n, i + 1)] - pts[max(0, i - 1)]); ref = frame if frame is not None else (V(0, 0, 1) if abs(d[2]) < .9 else V(1, 0, 0)); a = unit(ref - d * np.dot(ref, d)); b = np.cross(d, a); frame = a
            f = i / n; r = mix(r0, r1, f ** .8) * (1 + (flare if i == 0 else 0)); rings.append((p, a, b, r, mix(k0, k1, f)))
        for i in range(n):  # every piece has the whole height of the bark cell
            for q in range(sides):
                ids = []
                for ring, vv in ((rings[i], v0), (rings[i + 1], v1)):
                    p, a, b, r, k = ring
                    for e in (q, q + 1):
                        t = e / sides * 2 * math.pi; o = a * math.cos(t) + b * math.sin(t); ids.append(s.vert(p + o * r, o, mix(u0, u1, e / sides), vv, k))
                s.f.append((ids[0], ids[1], ids[3], ids[2]))

    # ---- one leaf card from base along d; side: its width direction; shade(p) and normal(p) of the crown
    def card(s, base, d, side, length, width, cell, shade, normal, parts=1, bend=0.0, sway=.12, hang=False, fold=0.0):
        u0, v0, u1, v1 = rect(cell); 
        if hang: v0, v1 = v1, v0
        d = unit(d); side = unit(side - d * np.dot(side, d)); nrm = np.cross(side, d); p = base; rows = []
        for i in range(parts + 1):
            rows.append((p, side, nrm, i / parts)); 
            if i < parts: ang = bend / parts; d2 = unit(d * math.cos(ang) - nrm * math.sin(ang)); nrm = np.cross(side, d2); d = d2; p = p + d * length / parts
        cols = (-1, 0, 1) if fold else (-1, 1)
        for i in range(parts):
            for a, b in zip(cols, cols[1:]):
                ids = []
                for (p, sd, nm, f), e in ((rows[i], a), (rows[i], b), (rows[i + 1], b), (rows[i + 1], a)):
                    q = p + sd * e * width / 2 - nm * abs(e) * fold * width / 2; ids.append(s.vert(q, normal(q), mix(u0, u1, (e + 1) / 2), mix(v0, v1, f), shade(q), mix(.008, sway, f)))
                s.f.append(tuple(ids))

def curve(a, b, up=0.0, wobble=0.0, n=4, R=None):
    """from a to b, leaving a more level and rising (up > 0), with a little unevenness"""
    out = []; L = np.linalg.norm(b - a)
    for i in range(n + 1):
        f = i / n; p = mix(a, b, f) + UP * up * L * (f * f - f)
        if R and 0 < i < n: p = p + V(R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1)) * wobble * L
        out.append(p)
    return out

# ------------------------------------------------------------------ crowns made of clumps
# blobs: [centre, radii]: the outline of the crown; clumps fill its outer part
def crown_tree(seed, lod, *, h, trunk_top, r0, blobs, clumps, clump_r, cards, size, cell, bark, limbs=7, lean=(0, 0), fork=.0, droop=0.0, sides=8, upright=0.0, inner=.48, dark=.40, taper=.32, flat=True):
    s = Tree(seed); R = s.R; blobs = [(V(*c), V(*r)) for c, r in blobs]; vol = [r[0] * r[1] * r[2] for _, r in blobs]
    centre = sum(c * v for (c, _), v in zip(blobs, vol)) / sum(vol); lo = min(c[1] - r[1] for c, r in blobs); hi = max(c[1] + r[1] for c, r in blobs)
    depth = lambda p: min(np.linalg.norm((p - c) / r) for c, r in blobs)  # 0 middle, 1 outline
    # the clumps: well apart from each other, near the outline
    spots = []; gap = clump_r * 1.25; tries = 0
    while len(spots) < clumps and tries < 9000:
        tries += 1
        if tries % 900 == 0: gap *= .9
        c, r = R.choices(blobs, vol)[0]; d = unit(V(R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1))); p = c + d * r * R.uniform(inner, .86) ; e = depth(p)
        if e < inner - .05 or p[1] < lo: continue
        if all(np.linalg.norm(p - q) > gap for q in spots): spots.append(p)
    # trunk, then limbs that each serve the clumps on their side
    top = V(lean[0], trunk_top, lean[1]); tr = curve(V(0, -.6, 0), top, 0, .012, 5 if not lod else 2, R)
    s.limb(tr, r0, r0 * (1 - fork) * .55 + .02, sides if not lod else 5, bark, .55, .8, .45)
    groups = {}
    for p in spots: groups.setdefault((int(((math.atan2(p[2], p[0]) / 2 / math.pi) % 1) * limbs), ), []).append(p)
    ends = []
    for g in groups.values():
        m = sum(g) / len(g); at = min(.97, max(.42, (m[1] - (hi - lo) * .38) / trunk_top)); a = tr[-1] * at + tr[0] * 0 ; a = V(lean[0] * at * at, trunk_top * at, lean[1] * at * at); b = mix(a, m, .72)
        L = curve(a, b, .28, .04, 3 if not lod else 1, R); rr = r0 * (.42 if len(g) > 2 else .3); s.limb(L, rr, rr * taper, 5 if not lod else 3, bark, .5, .6)
        if not lod:
            for p in g: s.limb(curve(L[-2] if R.random() < .5 else L[-1], p, .2, .04, 2, R), rr * .42, rr * .12, 3, bark, .45, .7)
    # leaves
    n = cards if not lod else max(3, round(cards * .36)); k0 = 1 if not lod else 1.5
    for q in spots:
        out = unit((q - centre) / V(1, .8, 1)); rc = clump_r * R.uniform(.85, 1.2)
        def shade(p): return (dark + (1.0 - dark) * smooth(.35, 1.02, depth(p))) * (.72 + .28 * smooth(-1, .7, (p - q)[1] / rc)) * (.86 + .14 * smooth(lo, hi, p[1]))
        def normal(p): return unit(p - centre) * .75 + (p - q) / rc * .55 + UP * .18
        for i in range(n):
            y = 1 - 2 * (i + .5) / n; w = math.sqrt(max(0, 1 - y * y)); t = i * 2.39996 + q[0] * 3; d = V(math.cos(t) * w, y, math.sin(t) * w)
            d = unit(d + out * .75 + UP * (upright - droop) + V(R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1)) * .22); L = size * k0 * R.uniform(.82, 1.18); side = np.cross(d, V(R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1)))
            if i % 3 and flat:  # two of three lie along the outline and show their face to whoever stands outside
                o = unit(d + out + V(0, -.25, 0)); d = unit(d - o * np.dot(d, o) * .75 + UP * .3 + V(R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1)) * .35); side = np.cross(o, d) + V(R.uniform(-1, 1), 0, R.uniform(-1, 1)) * .3
                s.card(q + o * rc * R.uniform(.25, .75) - d * L * .5, d, side, L, L, cell, shade, normal, 1 if lod or i % 2 else 2, .4, .035); continue
            s.card(q + d * rc * (.12 if not lod else -.1), d, side, L, L, cell, shade, normal, 1 if lod or i % 2 else 2, .55 * R.choice((-1, 1)), .035)
    return s

# ------------------------------------------------------------------ spruce and fir
def spruce(seed, lod, *, h, r, skirt=.08, gap=.50, droop=.45, bark='bark', arms=6):
    s = Tree(seed); R = s.R; r0 = h * .016 + .07; s.limb([V(0, -.6, 0), V(0, h * .5, 0), V(0, h * .97, 0)][:: 1 if not lod else 2], r0, .03, 6 if not lod else 4, bark, .45, .6, .4)
    tiers = int(h * (1 - skirt) / gap); tiers = tiers if not lod else max(6, int(tiers * .5)); K = arms if not lod else 5
    # what is deep inside is nearly black: a dark cone, no leaves to draw
    lv = [mix(h * (skirt + .05), h * .93, q / 3) for q in range(4)]; u0, v0, u1, v1 = rect('hedge')
    for q in range(3):
        for e in range(6):
            c = []
            for yy, j, vv in ((lv[q], e, v0), (lv[q], e + 1, v0), (lv[q + 1], e + 1, v1), (lv[q + 1], e, v1)): a = -j / 6 * 2 * math.pi; w = r * .50 * (1 - (yy / h - skirt) / (1 - skirt)) ** .85; c.append(s.vert(V(math.cos(a) * w, yy, math.sin(a) * w), V(math.cos(a), .4, math.sin(a)), mix(u0, u1, j / 6), vv, .20 + .12 * yy / h, .01))
            s.f.append(tuple(c))
    normal = lambda p: V(p[0], 0, p[2]) / (np.linalg.norm(V(p[0], 0, p[2])) + .3) + UP * .62
    for t in range(tiers):
        f = (t + .3) / tiers; y = h * (skirt + (1 - skirt) * f); reach = r * (1 - f) ** .82 + .22; a0 = R.uniform(0, 6)
        for k in range(K):
            a = a0 + (k + R.uniform(-.22, .22)) / K * 2 * math.pi; L = reach * R.uniform(.80, 1.12) * (1.06 if not lod else 1.12); o = V(math.cos(a), 0, math.sin(a)); lift = mix(-.12, .85, f ** 1.6)
            shade = lambda p, reach=reach, f=f: mix(.34, 1.0, smooth(.12, .95, math.hypot(p[0], p[2]) / (reach + .1))) * mix(.78, 1, f)
            W = max(.6, min(2.0, L * .95)) * (1 if not lod else 1.5); s.card(V(0, y + R.uniform(-.12, .12), 0) + o * .04, o + UP * lift, V(-math.sin(a), 0, math.cos(a)), L, W, 'needle', shade, normal, 2 if not lod else 1, droop if f < .8 else 0, .03 * (1 - f) + .012, True, .85)
    for k in range(3): a = k * 1.05; s.card(V(0, h * .93, 0), UP, V(math.cos(a), 0, math.sin(a)), h * .07 + .25, .42, 'needle', lambda p: 1, normal, 1, 0, .02, True)
    return s

# ------------------------------------------------------------------ palms
def palm(seed, lod, *, h, fronds=26, length=3.5, bend=.07, r0=.27):
    s = Tree(seed); R = s.R; a = seed * 1.7; top = V(math.cos(a) * h * bend, h, math.sin(a) * h * bend); pts = [V(top[0] * f * f, h * f, top[2] * f * f) for f in [i / (6 if not lod else 2) for i in range(7 if not lod else 3)]]; pts[0] = V(0, -.6, 0)
    s.limb(pts, r0, r0 * .68, 8 if not lod else 5, 'barkPalm', .7, .85, .5)
    if not lod: s.limb([top - UP * .55, top - UP * .1, top + UP * .35], r0 * 1.15, r0 * .5, 7, 'barkPalm', .55, .45)
    n = fronds if not lod else round(fronds * .5)
    for k in range(n):
        f = k / n; t = k * 2.39996; e = 1.35 - 1.85 * f + R.uniform(-.1, .1); o = V(math.cos(t), 0, math.sin(t)); L = length * R.uniform(.86, 1.08) * (.86 if f < .12 else 1); d = o * math.cos(e) + UP * math.sin(e)
        shade = lambda p, f=f: mix(.52, 1, smooth(.1, .6, np.linalg.norm(p - top) / length)) * mix(1, .74, f)
        s.card(top + UP * .15 + o * .08, d, V(-math.sin(t), 0, math.cos(t)), L, L * (.44 if not lod else .56), 'frond', shade, lambda p: V(p[0] - top[0], 0, p[2] - top[2]) / length * .7 + UP * .9, 4 if not lod else 2, 1.0 + .1 * f, .06, False, .34 if not lod else 0)
    return s

# ------------------------------------------------------------------ species: ids and sizes are the game's (vegetation.js)
def ell(x, y, z, rx, ry=None, rz=None): return (x, y, z), (rx, ry or rx, rz or rx)
SPECIES = {
    'oak': lambda l: crown_tree(3, l, h=9.4, trunk_top=5.6, r0=.29, blobs=[ell(0, 6.1, 0, 4.3, 3.1), ell(1.9, 5.3, 1.2, 2.9, 2.1), ell(-2.1, 5.2, -1, 2.8, 2.0)], clumps=36, clump_r=1.15, cards=13, size=1.45, cell='leafA', bark='bark', limbs=8),
    'lime': lambda l: crown_tree(8, l, h=11, trunk_top=7.4, r0=.19, blobs=[ell(0, 6.6, 0, 3.0, 4.2), ell(0, 4.8, 0, 3.2, 2.3)], clumps=38, clump_r=1.08, cards=13, size=1.3, cell='leafB', bark='bark', limbs=7, upright=.12),
    'ball': lambda l: crown_tree(5, l, h=6.2, trunk_top=4.0, r0=.10, blobs=[ell(0, 4.1, 0, 1.95, 1.9)], clumps=20, clump_r=.72, cards=11, size=.98, cell='leafB', bark='bark', limbs=5),
    'plane': lambda l: crown_tree(21, l, h=12, trunk_top=7.6, r0=.25, blobs=[ell(0, 7.6, 0, 3.7, 4.0), ell(1.2, 6.2, -.9, 3.1, 2.4)], clumps=35, clump_r=1.12, cards=12, size=1.5, cell='plane', bark='barkPlane', limbs=7),
    'beech': lambda l: crown_tree(17, l, h=13, trunk_top=8.4, r0=.29, blobs=[ell(0, 8.2, 0, 4.0, 4.5), ell(-1, 6.0, .8, 3.7, 2.7)], clumps=38, clump_r=1.2, cards=13, size=1.45, cell='beech', bark='bark', limbs=8),
    'birch': lambda l: crown_tree(14, l, h=12, trunk_top=10.2, r0=.12, blobs=[ell(0, 7.6, 0, 2.1, 4.1), ell(.4, 5.7, .3, 2.3, 2.3)], clumps=30, clump_r=.8, cards=11, size=1.15, cell='birchleaf', bark='birch', limbs=7, droop=.55, dark=.5, inner=.4),
    'pine': lambda l: crown_tree(12, l, h=16, trunk_top=14.0, r0=.19, blobs=[ell(0, 13.4, 0, 2.3, 2.4), ell(1.2, 11.2, .6, 1.9, 1.1), ell(-1.4, 10.2, -.7, 1.8, 1.0)], clumps=27, clump_r=.72, cards=12, size=.82, cell='pine', bark='barkPine', limbs=7, upright=.45, inner=.45, dark=.45),
    'stonepine': lambda l: crown_tree(6, l, h=11, trunk_top=7.9, r0=.27, blobs=[ell(.5, 8.7, .2, 4.6, 1.5), ell(.4, 9.2, .1, 3.4, 1.5)], clumps=36, clump_r=.9, cards=12, size=.92, cell='pine', bark='barkPine', limbs=9, lean=(.5, .2), upright=.55, inner=.4, dark=.42),
    'cypress': lambda l: crown_tree(9, l, h=11, trunk_top=9.4, r0=.17, blobs=[ell(0, 3.2, 0, .98, 2.5), ell(0, 6.0, 0, .92, 3.4), ell(0, 8.5, 0, .58, 2.4)], clumps=34, clump_r=.42, cards=7, size=1.15, cell='cypress', bark='bark', limbs=4, flat=False, upright=1.7, inner=.3, dark=.42, sides=6),
    'spruceA': lambda l: spruce(1, l, h=17, r=2.9), 'spruceB': lambda l: spruce(4, l, h=13, r=2.6, skirt=.05, gap=.46), 'fir': lambda l: spruce(7, l, h=21, r=2.7, skirt=.15, gap=.62, droop=.35),
    'palmA': lambda l: palm(2, l, h=8.2), 'palmB': lambda l: palm(5, l, h=11.4, fronds=24, length=3.3, bend=.09, r0=.24),
}

# ------------------------------------------------------------------ Blender
def material():
    m = bpy.data.materials.get('foliage') or bpy.data.materials.new('foliage'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; out, bs, tx, vc, mx = N('ShaderNodeOutputMaterial'), N('ShaderNodeBsdfPrincipled'), N('ShaderNodeTexImage'), N('ShaderNodeVertexColor'), N('ShaderNodeMix')
    im = bpy.data.images.load(os.path.join(SRC, 'foliage.png'), check_existing=True); im.reload(); tx.image = im; vc.layer_name = 'Color'; mx.data_type, mx.blend_type = 'RGBA', 'MULTIPLY'; mx.inputs[0].default_value = 1; L = nt.links.new
    L(tx.outputs[0], mx.inputs[6]); L(vc.outputs[0], mx.inputs[7]); L(mx.outputs[2], bs.inputs['Base Color']); L(tx.outputs[1], bs.inputs['Alpha']); L(bs.outputs[0], out.inputs[0]); bs.inputs['Roughness'].default_value = .8; m.surface_render_method = 'DITHERED'; return m

def mesh(name, t, mat, coll):
    me = bpy.data.meshes.new(name); P = np.array(t.p); me.from_pydata(np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1).tolist(), [], t.f)
    uv = me.uv_layers.new(name='UVMap'); ids = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', ids); U = np.array(t.u)[ids]; U[:, 1] = 1 - U[:, 1]; uv.data.foreach_set('uv', U.ravel())
    c = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = c; c.data.foreach_set('color', np.array(t.c).ravel()); N = np.array(t.n); me.normals_split_custom_set_from_vertices(np.stack([N[:, 0], -N[:, 2], N[:, 1]], 1).tolist())
    me.materials.append(mat); o = bpy.data.objects.new(name, me); coll.objects.link(o); return o

def model():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for me in list(bpy.data.meshes): bpy.data.meshes.remove(me)
    c = bpy.data.collections.get('Trees') or bpy.data.collections.new('Trees')
    if c.name not in bpy.context.scene.collection.children: bpy.context.scene.collection.children.link(c)
    mat = material(); tris = {}
    for name, fn in SPECIES.items():
        for l in (0, 1): t = fn(l); mesh(f'{name}_{l}', t, mat, c); tris[f'{name}_{l}'] = 2 * len(t.f)
    return tris

def export():
    import contextlib, io, logging
    os.makedirs(OUT, exist_ok=True); bpy.ops.object.select_all(action='DESELECT'); p = os.path.join(OUT, 'trees.glb'); logging.disable(logging.WARNING)
    for o in bpy.data.collections['Trees'].objects: o.select_set(True)
    with contextlib.redirect_stdout(io.StringIO()):
        bpy.ops.export_scene.gltf(filepath=p, export_format='GLB', use_selection=True, export_yup=True, export_texcoords=True, export_normals=True, export_materials='EXPORT', export_image_format='NONE', export_vertex_color='ACTIVE', export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7,
                                  export_draco_position_quantization=13, export_draco_normal_quantization=8, export_draco_texcoord_quantization=13, export_draco_color_quantization=8, export_cameras=False, export_lights=False, export_animations=False, export_extras=False)
    return round(os.path.getsize(p) / 1e6, 2)

def run():
    t = model(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(SRC, 'trees.blend'), compress=True); return {'tris': t, 'MB': export()}

if __name__ == '__main__' and 'all' in sys.argv: print(run())
