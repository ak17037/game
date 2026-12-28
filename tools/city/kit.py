# The building kit of Free Roam, taken from "drone City" by John C. (CC-BY 3.0).
#
#   blender -b --factory-startup --disable-autoexec assets-src/drone-city.blend \
#           -P tools/city/kit.py -- <temporary folder>
#
# Every building and prop becomes a prototype of its own: modifiers applied, scaled to
# real size, front to the street, ambient light baked into the vertices. The second level
# of detail is a box that wears pictures of the first. All pictures go into one atlas (kit_atlas.png, alpha = window glass).
# Writes assets/city/kit.glb and kit.json; tools/textures/encode.mjs makes the KTX2.
#
# The source was modelled as a miniature and not to one scale: cars need x9, buildings
# x4 to x7. Each scale below is the one that makes a storey about 3.1 m high.
import bpy, bmesh, json, math, os, sys, random
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

TMP = sys.argv[-1]; os.makedirs(TMP, exist_ok=True)
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); OUT = os.path.join(ROOT, 'assets/city'); os.makedirs(OUT, exist_ok=True)
SIZE = 2048

# id: source object, scale, tags, material that faces the street
KIT = {
    'kitCorner':  ('ortoedificio-frontal-frontal.003', 4.1, ['apartment', 'mixed'], 'ortoedificio-frontal-frontal'),
    'kitClinic':  ('hospitalcompleto.005', 5.2, ['office'], 'hospitalladoventanas'),
    'kitSlab':    ('hospitalcompleto.003', 5.2, ['office'], 'hospitalladoventanas'),
    'kitRedRoof': ('ortoedificiocontechorojo-', 6.0, ['apartment'], 'ortoedificiocontechorojo-ladoventanas'),
    'kitBlock':   ('ortoedificiocontechorojo-.008', 6.0, ['apartment'], 'ortoedificiocontechorojo-ladoventanas'),
    'kitTowerA':  ('orto-edificio22-completo.033', 7.0, ['tower'], 'orto-edificio22-ladoventanas'),
    'kitTowerB':  ('orto-edificio22-completo.011', 7.0, ['tower'], 'orto-edificio22-ladoventanas'),
    'kitTowerC':  ('orto-edificio22-completo.002', 7.0, ['tower', 'apartment'], 'orto-edificio22-ladoventanas'),
    'kitFlats':   ('orto-edificio22-completo.018', 7.0, ['apartment'], 'orto-edificio22-ladoventanas'),
    'kitGlassA':  ('ortoedificiotechoceleste -COMPLETO.008', 6.0, ['tower', 'office'], 'ortoedificiotechoceleste -ladoventanas'),
    'kitGlassB':  ('ortoedificiotechoceleste -COMPLETO.001', 6.0, ['office'], 'ortoedificiotechoceleste -ladoventanas'),
    'kitOld':     ('ortotechocarcel-ladoventanas2.005', 6.0, ['apartment'], 'ortotechocarcel-ladoventanas'),
    'kitGables':  ('ortotechocarcel-cuartitoeneltecho.013', 5.5, ['apartment'], 'ortotechocarcel-ladoventanas2'),
    'kitRed':     ('ortoedificiorojo-frontal.006', 6.3, ['mixed', 'apartment'], 'ortoedificiorojo-frontal'),
    'kitGrey':    ('ortoedificioceleste-techo.005', 7.0, ['mixed', 'apartment'], 'ortoedificioceleste-frontal'),
    'kitShops':   ('otcholocalcomercial-completo.001', 3.7, ['shop'], 'vitrinalocalcomercialoxxo'),
    'kitStore':   ('techolocalcomercialoxxo.045', 3.9, ['shop'], 'vitrinalocalcomercialoxxo'),
}
PROPS = {
    'kitBin':   ('basurero', 8.0), 'kitCrate': ('basurero.001', 9.0),
    'kitKiosk': ('kiosko', 9.5), 'kitPlant': ('plantitas', 7.0), 'kitSign': ('esaweádeltransito', 7.5),
}
EXTRA = 'grey-roof'  # stands in for the aerial photo that the source stretches over some roofs

# ------------------------------------------------------------------ pictures
def pixels(im):
    w, h = im.size; a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); return a.reshape(h, w, 4)  # row 0 = bottom

def resize(a, w, h):  # Catmull-Rom, one axis after the other
    def axis(a, n):
        m = a.shape[0]; x = (np.arange(n) + .5) * m / n - .5; i = np.floor(x).astype(int); f = (x - i)[:, None, None]
        p = [a[np.clip(i + k, 0, m - 1)] for k in (-1, 0, 1, 2)]
        return p[1] + .5 * f * (p[2] - p[0] + f * (2 * p[0] - 5 * p[1] + 4 * p[2] - p[3] + f * (3 * (p[1] - p[2]) + p[3] - p[0])))
    return axis(axis(a, h).transpose(1, 0, 2), w).transpose(1, 0, 2)

def blur(a, n=1):
    for _ in range(n): a = (np.roll(a, 1, 0) + np.roll(a, -1, 0) + np.roll(a, 1, 1) + np.roll(a, -1, 1) + 4 * a) / 8
    return a

def unbrand(name, a):
    """Shop signs in the photos show real companies: they are painted over."""
    h, w = a.shape[:2]
    if name.startswith('vitrina'):  # the band above the windows, two new plain fascias
        lo, hi = int(h * .60), int(h * .86); g = np.linspace(.85, 1.08, hi - lo)[:, None, None]
        a[lo:hi, :int(w * .605), :3] = np.array([.13, .27, .33]) * g; a[lo:hi, int(w * .605):, :3] = np.array([.62, .60, .55]) * g
        a[lo:hi, int(w * .60):int(w * .61), :3] = .2; a[lo - 1:lo, :, :3] = .12
    if name == 'ortoedificio-frontal-frontal.png':
        lo, hi = int(h * .125), int(h * .19); a[lo:hi, int(w * .755):, :3] = np.array([.20, .28, .25])
    return a

def glassy(a):
    """Window panes in a facade photo: dark, and bluer than the wall around them."""
    c = a[..., :3]; l = c.mean(2); cold = c[..., 2] - c[..., 0]
    m = np.clip((.30 - l) / .10, 0, 1) * np.clip((cold + .035) / .05, 0, 1); return np.clip(blur(m[..., None], 1)[..., 0] * 1.3, 0, 1)

def linked(mat):
    if mat and mat.node_tree:
        for n in mat.node_tree.nodes:
            if n.type == 'TEX_IMAGE' and n.image: return n.image
    return None

class Sheet:
    """Each picture as low as it fits, with a border of its own colours."""
    def __init__(self): self.px = np.zeros((SIZE, SIZE, 4), np.float32); self.place = {}; self.sky = np.zeros(SIZE // 8, int)
    def add(self, n, b, m=8):
        h, w = b.shape[:2]; c = -(-(w + 2 * m) // 8); sky = self.sky; y, i = min((sky[i:i + c].max(), i) for i in range(len(sky) - c + 1)); x = i * 8; sky[i:i + c] = y + h + 2 * m
        assert y + h + 2 * m <= SIZE, f'atlas full at {n}'
        self.px[y:y + h + 2 * m, x:x + w + 2 * m] = np.pad(b, ((m, m), (m, m), (0, 0)), 'edge'); self.place[n] = ((x + m + .5) / SIZE, (y + m + .5) / SIZE, (w - 1) / SIZE, (h - 1) / SIZE)
    def image(self):
        im = bpy.data.images.get('kit_atlas') or bpy.data.images.new('kit_atlas', SIZE, SIZE, alpha=True); im.alpha_mode = 'CHANNEL_PACKED'; im.pixels.foreach_set(self.px.ravel()); im.update(); return im

def photos(names):
    rng = np.random.default_rng(7); items = []
    for n in names:
        src = 'techolocalcomercialoxxo-Mod.png' if n == EXTRA else n; a = pixels(bpy.data.images[src]).copy()
        if n == EXTRA: a = a[:, 2:int(a.shape[1] * .45)]
        a = unbrand(n, a); h, w = a.shape[:2]; wall = any(k in n for k in ('ventana', 'frontal', 'lado', 'vitrina', 'adosolo'))
        k = 2.5 if wall else 1.2; W, H = int(w * k), int(h * k); g = glassy(a) if wall else np.zeros((h, w))
        b = np.clip(resize(a[..., :3], W, H), 0, 1); b = np.clip(b + (b - blur(b, 3)) * .9, 0, 1)  # crisper edges
        # grain in place of the detail such small photos never had
        nz = rng.normal(0, 1, (H, W, 1)); nz = (nz - blur(nz, 2)) * .022 + (blur(rng.normal(0, 1, (H, W, 1)), 6)) * .05; b = np.clip(b * (1 + nz), 0, 1)
        items.append((n, np.concatenate([b, np.clip(resize(g[..., None], W, H), 0, 1)], 2)))
    sheet = Sheet()
    for n, b in sorted(items, key=lambda t: -t[1].shape[0] * t[1].shape[1]): sheet.add(n, b)
    return sheet

# ------------------------------------------------------------------ shapes
def picture_of(mat):
    im = linked(mat)
    if im is None or im.name in ('ciudadortogonal-MOD.jpg',): return EXTRA
    return im.name

def fetch(name, scale, front):
    dg = bpy.context.evaluated_depsgraph_get(); o = bpy.data.objects[name]; e = o.evaluated_get(dg); me = bpy.data.meshes.new_from_object(e, depsgraph=dg)
    me.transform(o.matrix_world); mats = [m for m in me.materials]
    # turn the side with the most street-side picture towards -Y
    turn = 0
    if front:
        side = [0, 0, 0, 0]
        for p in me.polygons:
            n = p.normal
            if abs(n.z) < .4 and p.material_index < len(mats) and mats[p.material_index] and mats[p.material_index].name.startswith(front): side[int(round(math.atan2(n.x, -n.y) / (math.pi / 2))) % 4] += p.area
        turn = side.index(max(side))
    me.transform(Matrix.Rotation(-turn * math.pi / 2, 4, 'Z')); me.transform(Matrix.Scale(scale, 4))
    c = np.array([v.co[:] for v in me.vertices]); lo, hi = c.min(0), c.max(0); me.transform(Matrix.Translation((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, -lo[2])))
    return me, mats, hi - lo

def remap(me, mats, place):
    """uv of each face into its picture's place in the atlas"""
    uv = me.uv_layers.active.data; q = scaleless = 0
    for p in me.polygons:
        m = mats[p.material_index] if p.material_index < len(mats) else None; pic = picture_of(m); x, y, w, h = place[pic]
        if pic == EXTRA:  # laid on flat, 9 m to the picture
            n = p.normal; ax = (0, 1) if abs(n.z) > .6 else (0, 2) if abs(n.y) > abs(n.x) else (1, 2); P = [(me.vertices[me.loops[l].vertex_index].co[ax[0]] / 9, me.vertices[me.loops[l].vertex_index].co[ax[1]] / 16) for l in p.loop_indices]
        else: P = [tuple(uv[l].uv) for l in p.loop_indices]
        for k in (0, 1):
            v = [a[k] for a in P]; lo, hi = min(v), max(v)
            if lo < -.02 or hi > 1.02:
                if hi - lo > 1: v = [(a - lo) / (hi - lo) for a in v]
                else:
                    v = [a - math.floor(lo) for a in v]
                    if max(v) > 1: v = [a - (max(v) - 1) for a in v]
            P = [(v[i], a[1]) if k == 0 else (a[0], v[i]) for i, a in enumerate(P)]
        for l, a in zip(p.loop_indices, P): uv[l].uv = (x + min(1, max(0, a[0])) * w, y + min(1, max(0, a[1])) * h)

def outward(bm):
    """Some walls of the source face inwards, which only a renderer that draws both sides
    forgives. A face looks to the side from which more of the sky can be seen."""
    bm.normal_update(); tree = BVHTree.FromBMesh(bm); D = [Vector((math.cos(a) * math.sqrt(1 - z * z), math.sin(a) * math.sqrt(1 - z * z), z)) for k in range(28) for z in [1 - 2 * (k + .5) / 28] for a in [k * 2.399963]]; flip = []
    for f in bm.faces:
        c, n, out = f.calc_center_median(), f.normal, 0
        for d in D:
            q = d.dot(n)
            if abs(q) > .15 and not tree.ray_cast(c + n * math.copysign(.02, q), d, 300)[0]: out += math.copysign(1, q)
        if out < 0: flip.append(f)
    if flip: bmesh.ops.reverse_faces(bm, faces=flip)
    return len(flip)

def tidy(me, roof=None):
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.003)
    # what lies on the ground is never seen
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.normal.z < -.9 and f.calc_center_median().z < .12], context='FACES')
    turned = outward(bm); print('TURNED', turned, 'of', len(bm.faces))
    if roof:  # some blocks were left open at the top: a deck just below the edge of the walls closes them
        w, d, z, (x, y, W, H) = roof; uv = bm.loops.layers.uv.active; f = bm.faces.new([bm.verts.new((a * w * .485, b * d * .485, z)) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
        for l, (a, b) in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): l[uv].uv = (x + a * W, y + b * H)
    bmesh.ops.triangulate(bm, faces=bm.faces); m = bpy.data.meshes.new('t'); bm.to_mesh(m); bm.free(); return m

def solid(me):
    """The block without masts and aerials: what holds 97 % of the walls."""
    z = sorted((p.center.z, p.area) for p in me.polygons); total = sum(a for _, a in z); acc = 0
    for h, a in z:
        acc += a
        if acc > total * .985: return h
    return z[-1][0]

def portrait(o, box, ppm=5.2):
    """Front, side and top of an object, flat lit, as pictures."""
    sc = bpy.context.scene; out = {}; w, d, h = box
    for name, pos, up, a, b in (('front', (0, -400, h / 2), 0, w, h), ('side', (400, 0, h / 2), 0, d, h), ('top', (0, 0, 400), 1, w, d)):
        cam.ortho_scale = max(a, b); W, H = max(8, int(a * ppm)), max(8, int(b * ppm)); sc.render.resolution_x, sc.render.resolution_y = W, H; co.location = pos; co.rotation_euler = (0, 0, 0) if up else (Vector((0, 0, h / 2)) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
        f = os.path.join(TMP, 'p.png'); sc.render.filepath = f; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(f); im.colorspace_settings.name = 'sRGB'; A = pixels(im).copy(); bpy.data.images.remove(im)
        # gaps in the outline take the colour of the wall, a box has none
        m = A[..., 3] > .5; mean = A[m][:, :3].mean(0) if m.any() else np.array([.4, .4, .4]); A[~m, :3] = mean; A[..., 3] = glassy(A) if name != 'top' else 0; out[name] = A
    return out

def boxed(id, box, place):
    w, d, h = (v / 2 for v in box); h *= 2; m = bpy.data.meshes.new(id); v = [(-w, -d, 0), (w, -d, 0), (w, d, 0), (-w, d, 0), (-w, -d, h), (w, -d, h), (w, d, h), (-w, d, h)]
    # walls in three strips each: the shade at their foot needs vertices there
    V, F, U = [], [], []
    def quad(a, b, z0, z1, pic, H):
        x, y, W, HH = place[f'{id}/{pic}']; k = len(V); V.extend([(a[0], a[1], z0), (b[0], b[1], z0), (b[0], b[1], z1), (a[0], a[1], z1)]); F.append((k, k + 1, k + 2, k + 3)); U.extend([(x, y + HH * z0 / H), (x + W, y + HH * z0 / H), (x + W, y + HH * z1 / H), (x, y + HH * z1 / H)])
    for a, b, pic in ((0, 1, 'front'), (1, 2, 'side'), (2, 3, 'front'), (3, 0, 'side')):
        for z0, z1 in ((0, min(4, h * .3)), (min(4, h * .3), h)): quad(v[a], v[b], z0, z1, pic, h)
    x, y, W, H = place[f'{id}/top']; k = len(V); V.extend(v[4:]); F.append((k, k + 1, k + 2, k + 3)); U.extend([(x, y), (x + W, y), (x + W, y + H), (x, y + H)])
    m.from_pydata(V, [], F); uv = m.uv_layers.new(name='UVMap').data
    for i, q in enumerate(U): uv[i].uv = q
    m.update(); return m

def bake_ao(me, rays=40, reach=11):
    me.calc_loop_triangles(); V = [v.co.copy() for v in me.vertices]; T = [tuple(t.vertices) for t in me.loop_triangles]; g = 400; b = len(V)
    tree = BVHTree.FromPolygons(V + [Vector((-g, -g, 0)), Vector((g, -g, 0)), Vector((g, g, 0)), Vector((-g, g, 0))], T + [(b, b + 1, b + 2), (b, b + 2, b + 3)]); rnd = random.Random(5); D = []
    for k in range(rays): u = (k + .5) / rays; a = k * 2.399963; r = math.sqrt(u); D.append((r * math.cos(a), r * math.sin(a), math.sqrt(1 - u)))
    col = me.color_attributes.new('Color', 'BYTE_COLOR', 'CORNER').data
    seen = {}
    for p in me.polygons:
        n = p.normal; t = n.orthogonal().normalized(); s = n.cross(t)
        for l in p.loop_indices:
            vi = me.loops[l].vertex_index; key = (vi, round(n.x, 1), round(n.y, 1), round(n.z, 1))
            if key not in seen:
                c = V[vi].lerp(p.center, .06) + n * .05; free = 0
                for d in D: free += 0 if tree.ray_cast(c, t * d[0] + s * d[1] + n * d[2], reach)[0] else 1
                seen[key] = .12 + .88 * free / rays
            a = seen[key]; col[l].color_srgb = (a, a, a, 1)

# ------------------------------------------------------------------ all of it
used = set(); raw = {}
for id, spec in {**KIT, **PROPS}.items():
    me, mats, dim = fetch(spec[0], spec[1], spec[3] if id in KIT else None); raw[id] = (me, mats, dim)
    for p in me.polygons: used.add(picture_of(mats[p.material_index] if p.material_index < len(mats) else None))
sheet = photos(sorted(used)); im = sheet.image()

sc = bpy.context.scene
for c in list(sc.collection.all_objects): c.hide_render = True
keep = bpy.data.collections.new('kit'); sc.collection.children.link(keep); mat = bpy.data.materials.new('kit'); mat.use_nodes = True
tex = mat.node_tree.nodes.new('ShaderNodeTexImage'); tex.image = im; mat.node_tree.nodes.active = tex
sc.render.engine = 'BLENDER_WORKBENCH'; sh = sc.display.shading; sh.color_type = 'TEXTURE'; sh.light = 'FLAT'; sh.show_cavity = False; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.resolution_percentage = 100
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; cam.type = 'ORTHO'; cam.clip_end = 3000

def finish(m, id, l):
    m.materials.clear(); m.materials.append(mat)
    for p in m.polygons: p.material_index = 0; p.use_smooth = False
    for a in [c.name for c in m.color_attributes]: m.color_attributes.remove(m.color_attributes[a])
    while len(m.uv_layers) > 1: m.uv_layers.remove(next(u for u in m.uv_layers if not u.active))
    m.uv_layers[0].name = 'UVMap'; bake_ao(m); m.name = f'{id}_{l}'; o = bpy.data.objects.new(m.name, m); o.hide_render = True; keep.objects.link(o); made.append(o); m.calc_loop_triangles(); return len(m.loop_triangles)

info = {}; made = []; views = []
for id, (me, mats, dim) in raw.items():
    remap(me, mats, sheet.place); building = id in KIT; m = tidy(me, (dim[0], dim[1], solid(me) - .9, sheet.place[EXTRA]) if building else None); n = finish(m, id, 0); o = made[-1]; box = (float(dim[0]), float(dim[1]), float(dim[2]))
    info[id] = dict(kind='building' if building else 'sign' if id == 'kitSign' else 'prop', tags=KIT[id][2] if building else ['kit'], w=round(box[0], 2), d=round(box[1], 2), h=round(box[2], 2), tris=[n])
    if building:
        box = (box[0], box[1], solid(m)); info[id]['solid'] = round(box[2], 2); o.hide_render = False; views.append((id, box, portrait(o, box))); o.hide_render = True
for id, box, pics in sorted(views, key=lambda v: -v[1][2]):
    for k, a in pics.items(): sheet.add(f'{id}/{k}', a, 4)
im = sheet.image(); im.filepath_raw = os.path.join(TMP, 'kit_atlas_a.png'); im.file_format = 'PNG'; im.save(); print('ATLAS filled to', sheet.sky.max(), 'of', SIZE)
for id, box, _ in views: info[id]['tris'].append(finish(boxed(id, box, sheet.place), id, 1))
for id in info: print('PROTO', id, info[id])
json.dump(info, open(os.path.join(OUT, 'kit.json'), 'w'), separators=(',', ':'))
bpy.ops.object.select_all(action='DESELECT')
for o in made: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'kit.glb'), export_format='GLB', use_selection=True, export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_draco_mesh_compression_enable=True, export_draco_position_quantization=14, export_draco_texcoord_quantization=14, export_draco_color_quantization=8, export_yup=True)
print('GLB', os.path.getsize(os.path.join(OUT, 'kit.glb')) // 1024, 'KB')

# ---- a contact sheet to look at: both levels, one above the other
x = 0; sh.light = 'STUDIO'; sc.render.film_transparent = False; sc.render.resolution_x = 2300; sc.render.resolution_y = 1000
for id in info:
    w = info[id]['w']; x += w / 2
    for o in made:
        if o.name[:-2] == id: o.location = (x, 0, 100 if o.name.endswith('_0') else 0); o.hide_render = False
    x += w / 2 + 4
cam.ortho_scale = x + 6; co.location = (x / 2 - 90, -300, 210); co.rotation_euler = (Vector((x / 2, 0, 88)) - co.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = os.path.join(TMP, 'sheet.png'); bpy.ops.render.render(write_still=True)
