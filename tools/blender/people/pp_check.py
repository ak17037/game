# Checks assets/life/people_v2.glb: names, triangles, bones per vertex, clips that loop, and
# shoes that stand still on the ground at the paces of src/core/roam/life/walkers.js.
#
#   blender -b --factory-startup -P tools/blender/people/pp_check.py
import bpy, os, numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); bad = []
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); sc = bpy.context.scene; sc.render.fps = 30; bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'assets', 'life', 'people_v2.glb'))
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); men = {o.name: o for o in bpy.data.objects if o.type == 'MESH' and o.name[-2:] in ('_0', '_1', '_2')}; say = lambda ok, t: (print('ok  ' if ok else 'BAD ', t), None if ok else bad.append(t))
say(len(men) == 36, f'{len(men)} meshes'); say(len(arm.data.bones) == 19, f'{len(arm.data.bones)} bones'); T = [[sum(len(p.vertices) - 2 for p in o.data.polygons) for n, o in sorted(men.items()) if n.endswith(f'_{l}')] for l in range(3)]
for l, cap in enumerate((11000, 2000, 1000)): say(max(T[l]) <= cap, f'level {l}: {min(T[l])} to {max(T[l])} triangles, {round(sum(T[l]) / 12)} on average')
n = max(sum(g.weight > .001 for g in v.groups) for o in men.values() for v in o.data.vertices); s = max(abs(sum(g.weight for g in v.groups) - 1) for o in men.values() for v in o.data.vertices); say(n <= 2, f'{n} bones per vertex at most'); say(s < .01, f'weights add up to 1 (off by {s:.4f})')
low = min((o.matrix_world @ v.co).z for o in men.values() for v in o.data.vertices); say(abs(low) < .012, f'soles at {low * 1000:.0f} mm')
acts = {a.name.split('_people')[0]: a for a in bpy.data.actions}; arm.animation_data_create(); [arm.animation_data.nla_tracks.remove(t) for t in list(arm.animation_data.nla_tracks)]; say(len(acts) == 10, f'clips: {", ".join(sorted(acts))}')
o = men['bram_0']; feet = np.array([v.index for v in o.data.vertices if v.co.z < .10])
def shot(f): sc.frame_set(int(f), subframe=f % 1); m = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); q = np.empty(len(m.vertices) * 3); m.vertices.foreach_get('co', q); return q.reshape(-1, 3)
for name, a in sorted(acts.items()):
    arm.animation_data.action = a
    if hasattr(a, 'slots') and a.slots: arm.animation_data.action_slot = a.slots[0]
    a0, a1 = a.frame_range; d = np.abs(shot(a0) - shot(a1)).max(); say(d < .002, f'{name}: {a1 - a0:.0f} frames, ends as it begins ({d * 1000:.1f} mm)'); pace = 1.35 if name.startswith('walk') else 4.2 if name.startswith('run') else 0; slip, deep = [], 0; last = shot(a0)
    for f in range(int(a0) + 1, int(a1) + 1):
        q = shot(f); deep = min(deep, q[feet, 2].min()); on = feet[(q[feet, 2] < .012) & (last[feet, 2] < .012)]
        if len(on): slip.append(np.median((last[on, 1] - q[on, 1]) * -30) - pace)  # ahead is -y here; the ground passes backwards
        last = q
    slip = np.array(slip or [0]); say(np.median(np.abs(slip)) < .15 * max(pace, 1), f'{name}: planted shoes slip {np.median(np.abs(slip)):.2f} m/s, sink {-deep * 1000:.0f} mm')
print('FAULTS', len(bad))
