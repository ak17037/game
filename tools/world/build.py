# Horizon Run world kit: shared trim sheet, tunnel kit with baked light, and
# ambient light baked into the procedural buildings and street furniture.
#
#   blender -b --factory-startup --python tools/world/build.py -- trim
#   blender -b --factory-startup --python tools/world/build.py -- tunnel
#   node tools/world/protos.mjs dump && blender ... build.py -- light && node tools/world/protos.mjs pack
#
# Outputs go to assets/world/. Everything here is modelled, painted and lit by
# script; there are no external sources.
import json
import os
import sys
import time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import bpy

ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'world')
TRIM = json.load(open(os.path.join(ROOT, 'src', 'render', 'structures', 'trim.json')))
T0 = time.time()


def log(*a):
    print(f'[{time.time() - T0:6.1f}s]', *a, flush=True)


def rows():
    """name -> (v0, v1) from the bottom of the sheet, and its height in metres"""
    out, y = {}, 0
    for name, px in TRIM['rows']:
        out[name] = (1 - (y + px) / TRIM['size'], 1 - y / TRIM['size'], px / TRIM['size'] * TRIM['metres'])
        y += px
    assert y == TRIM['size'], y
    return out


def cycles(samples, device_note=True):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = samples
    sc.cycles.use_adaptive_sampling = False
    sc.cycles.use_denoising = False
    sc.render.threads_mode = 'FIXED'
    sc.render.threads = max(2, (os.cpu_count() or 4) - 2)  # leave the computer usable
    return sc


if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['trim']
    sys.modules['build'] = sys.modules['__main__']
    os.makedirs(OUT, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    __import__(args[0]).run(args[1:])
    log('done')
