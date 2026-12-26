# Ambient light for the procedural buildings and street furniture. Each model stands
# on its own patch of ground under an even sky; Cycles works out how much light,
# direct from the sky and bounced off ground and walls, reaches every vertex. What is
# stored is the share of what the same surface would get in the open, so the game's
# own sky light, which already knows the direction of a surface, is not counted twice.
# Light is not measured at the corners themselves, which often sit inside a neighbour
# or on the ground and would darken a whole wall, but at probes set a little way into
# the faces: tiny triangles that catch light and are invisible to everything else.
# The sun is left out on purpose: it moves with the time of day and has real shadows.
import json
import math
import os
import tempfile
import bpy
import numpy as np
from build import cycles, log

DIR = os.path.join(tempfile.gettempdir(), 'horizon-run-bake')
GROUND = 0.28


def run(args):
    index = json.load(open(os.path.join(DIR, 'protos.json')))
    raw = open(os.path.join(DIR, 'protos.bin'), 'rb').read()
    sc = cycles(int(args[0]) if args else 128)
    sc.cycles.max_bounces, sc.cycles.diffuse_bounces = 3, 3
    w = bpy.data.worlds.new('sky')
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1)

    def grey(name, v):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        N = m.node_tree
        N.nodes.clear()
        d, o = N.nodes.new('ShaderNodeBsdfDiffuse'), N.nodes.new('ShaderNodeOutputMaterial')
        d.inputs[0].default_value = (v, v, v, 1)
        N.links.new(d.outputs[0], o.inputs[0])
        return m
    wall, soil = grey('wall', 0.45), grey('soil', GROUND)
    side, step, objs = math.ceil(math.sqrt(len(index))), 170.0, []
    for k, m in enumerate(index):
        p = np.frombuffer(raw, np.float32, m['verts'] * 3, m['at']).reshape(-1, 3)
        i = np.frombuffer(raw, np.uint32, m['tris'] * 3, m['at'] + m['verts'] * 12).astype(np.int32)
        me = bpy.data.meshes.new(f'm{k}')
        me.vertices.add(len(p))
        me.vertices.foreach_set('co', np.column_stack([p[:, 0], -p[:, 2], p[:, 1]]).astype(np.float32).ravel())
        me.loops.add(len(i))
        me.loops.foreach_set('vertex_index', i)
        me.polygons.add(m['tris'])
        me.polygons.foreach_set('loop_start', np.arange(0, len(i), 3, dtype=np.int32))
        me.update(calc_edges=True)
        me.materials.append(wall)
        o = bpy.data.objects.new(f'm{k}', me)
        o.location = (k % side * step, k // side * step, 0)
        sc.collection.objects.link(o)
        co = np.column_stack([p[:, 0], -p[:, 2], p[:, 1]]).astype(np.float64)
        t = i.reshape(-1, 3)
        fn = np.cross(co[t[:, 1]] - co[t[:, 0]], co[t[:, 2]] - co[t[:, 0]])
        mid, nor, cnt = np.zeros_like(co), np.zeros_like(co), np.zeros(len(co))
        for c in range(3):  # the middle of the faces around each vertex, and their direction
            np.add.at(mid, t[:, c], co[t].mean(1))
            np.add.at(nor, t[:, c], fn)
            np.add.at(cnt, t[:, c], 1)
        used = cnt > 0
        mid[used] /= cnt[used][:, None]
        mid[~used] = co[~used]
        nor /= np.maximum(np.linalg.norm(nor, axis=1), 1e-9)[:, None]
        way = mid - co
        far = np.linalg.norm(way, axis=1)
        at = co + way * np.minimum(0.45, 1.1 / np.maximum(far, 1e-6))[:, None] + nor * 0.03
        at[:, 2] = np.maximum(at[:, 2], 0.12)
        ax = np.cross(nor, np.where(np.abs(nor[:, 2:3]) < 0.9, [[0, 0, 1.0]], [[1.0, 0, 0]]))
        ax /= np.maximum(np.linalg.norm(ax, axis=1), 1e-9)[:, None]
        ay = np.cross(nor, ax)
        q = np.stack([at + ax * 0.02, at - ax * 0.01 + ay * 0.017, at - ax * 0.01 - ay * 0.017], 1).reshape(-1, 3)
        pm = bpy.data.meshes.new(f'p{k}')
        pm.from_pydata(q.tolist(), [], np.arange(len(q)).reshape(-1, 3).tolist())
        pm.color_attributes.active_color = pm.color_attributes.new('light', 'FLOAT_COLOR', 'POINT')
        pm.materials.append(wall)
        po = bpy.data.objects.new(f'p{k}', pm)
        po.location = o.location
        for v in ('diffuse', 'glossy', 'transmission', 'volume_scatter', 'shadow', 'camera'):
            setattr(po, f'visible_{v}', False)
        sc.collection.objects.link(po)
        objs.append((po, nor[:, 2]))
    size = side * step
    g = bpy.data.meshes.new('ground')
    g.from_pydata([(-step, -step, 0), (size, -step, 0), (size, size, 0), (-step, size, 0)], [], [(0, 1, 2, 3)])
    g.materials.append(soil)
    sc.collection.objects.link(bpy.data.objects.new('ground', g))
    log(len(index), 'models placed')
    b = sc.render.bake
    b.target, b.use_pass_direct, b.use_pass_indirect, b.use_pass_color = 'VERTEX_COLORS', True, True, False
    for q in range(0, len(objs), 40):
        bpy.ops.object.select_all(action='DESELECT')
        for o, _ in objs[q:q + 40]:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[q][0]
        bpy.ops.object.bake(type='DIFFUSE')
    log('baked')
    out = []
    for o, up in objs:
        n = len(o.data.vertices)
        c = np.empty(n * 4, np.float32)
        o.data.color_attributes['light'].data.foreach_get('color', c)
        c = c.reshape(-1, 3, 4)[:, :, :3].mean((1, 2))
        open_ = 0.5 * (1 + up) + 0.5 * (1 - up) * GROUND
        v = np.clip(c / np.maximum(open_, 0.12), 0.12, 1)
        out.append((v * 255 + 0.5).astype(np.uint8))
    np.concatenate(out).tofile(os.path.join(DIR, 'light.bin'))
    log('written')
