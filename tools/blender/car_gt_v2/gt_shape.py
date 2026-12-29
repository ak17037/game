# Body shape of car_gt_v2: a closed GT racer. The surface tools (subdivision cage, panel
# cutting, shading transfer) come from tools/supercar; this file holds the new cage and
# the new drawings, and puts them in place of the old car's.
import os
import sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..', 'supercar'))
from common import *
import body as cage
import panels
import details


def use(name, value):
    """replace a drawing everywhere it was imported"""
    for m in (cage, panels, details):
        if hasattr(m, name):
            setattr(m, name, value)
    globals()[name] = value


# --------------------------------------------------------------- cage
def lerp(a, b, t):
    return a + (b - a) * t


def reshape():
    rows, side = [], []
    nose = [0.062, 0.040, 0.022, 0.010, 0.0]           # a blunt, taller nose
    bow = [0.300, 0.255, 0.185, 0.105, 0.035]          # flatter in plan
    push = [0.075, 0.070, 0.050, 0.025, 0.010]         # corners further forward
    tail = {15: 0.010, 16: 0.026, 17: 0.040, 18: 0.030}  # high, cut-off tail
    for i, (z, b, y0, *cols) in enumerate(cage.ROWS):
        up = nose[i] if i < 5 else tail.get(i, 0.0)
        if i < 5:
            z, b = z + push[i], bow[i]
        # the hood is a shallow trough between two crisp fender ridges
        dip = [0.0, 0.004, 0.010, 0.012, 0.012, 0.010, 0.006][i] if i < 7 else 0.0
        c = [(x, y + up - dip * (1 if k < 2 else 0) + (0.012 if k == 2 and 1 <= i <= 6 else 0)) for k, (x, y) in enumerate(cols)]
        rows.append((z, b, y0 + up - dip, *c))
    for i, lv in enumerate(cage.SIDE):
        up = nose[i] if i < 5 else tail.get(i, 0.0)
        out = []
        for l, (x, y) in enumerate(lv):
            fade = max(0, 1 - l / 4)
            if 6 <= i <= 11 and 2 <= l <= 4:           # slab-sided doors instead of a wasp waist
                x = lerp(x, 0.930, 0.34)
            if i >= 12 and 1 <= l <= 4:                 # box flares over the rear wheels
                x += 0.006
            if 1 <= i <= 5 and 1 <= l <= 3:
                x += 0.004
            out.append((x, y + up * fade))
        side.append(out)
    cage.ROWS[:] = rows
    cage.SIDE[:] = side
    y = rows[0][2]
    cage.NOSE[:] = [(0.0, y), (0.004, y - 0.040), (-0.020, y - 0.105), (-0.052, 0.285), (-0.062, 0.215), (-0.060, 0.155), (-0.095, 0.122)]
    ty = rows[-1][2]
    cage.TAIL[:] = [(0.0, ty), (0.030, ty - 0.050), (0.066, 0.755), (0.084, 0.610), (0.096, 0.475), (0.110, 0.365), (0.150, 0.330)]
    # taller roof with more headroom, faster rear slope
    can = []
    for z, yc, wb, yb, xr, yr in cage.CANOPY:
        t = max(0.0, min(1.0, (yc - 0.80) / 0.33))
        can.append((z, yc + 0.034 * t, wb, yb, xr + 0.018 * t, yr + 0.034 * t))
    cage.CANOPY[:] = can


# --------------------------------------------------------------- drawings
def drawings():
    use('HEADLAMP', rounded([(0.455, 2.330), (0.690, 2.262), (0.835, 2.120), (0.872, 1.840), (0.815, 1.930), (0.735, 2.090), (0.462, 2.215)], [0.012, 0.05, 0.06, 0.008, 0.05, 0.06, 0.012], 5))
    use('HOOD_VENT', rounded([(0.095, 1.720), (0.430, 1.640), (0.462, 1.330), (0.115, 1.405)], [0.02, 0.03, 0.03, 0.02], 5))
    use('LOUVRES', [rounded([(0.722, z + 0.018), (0.880, z - 0.010), (0.880, z - 0.046), (0.722, z - 0.018)], 0.008, 3) for z in (1.735, 1.665, 1.595, 1.525, 1.455)])
    use('CENTRE_INTAKE', rounded([(-0.470, 0.372), (0.0, 0.390), (0.470, 0.372), (0.560, 0.170), (-0.560, 0.170)], [0.035, 0.3, 0.035, 0.03, 0.03], 6))
    use('SIDE_INTAKE', rounded([(0.600, 0.372), (0.760, 0.412), (0.880, 0.452), (0.915, 0.380), (0.900, 0.210), (0.862, 0.170), (0.690, 0.170)], [0.02, 0.05, 0.03, 0.04, 0.04, 0.03, 0.02], 5))
    use('REAR_MESH', rounded([(0.0, 0.845), (0.790, 0.812), (0.838, 0.745), (0.822, 0.610), (0.720, 0.492), (-0.720, 0.492), (-0.822, 0.610), (-0.838, 0.745), (-0.790, 0.812)], [0.3, 0.02, 0.03, 0.05, 0.04, 0.04, 0.05, 0.03, 0.02], 5))
    use('HOOD', [(-0.02, 2.300)] + catmull([(0.0, 2.300), (0.25, 2.275), (0.42, 2.215), (0.515, 2.080), (0.545, 1.88), (0.570, 1.60), (0.590, 1.30), (0.585, 1.02), (0.50, 0.85), (0.25, 0.75), (0.0, 0.72)], 8) + [(-0.02, 0.72)])
    use('CLAM', [(-0.02, -0.42)] + catmull([(0.0, -0.42), (0.40, -0.44), (0.56, -0.52), (0.625, -0.80), (0.650, -1.20), (0.640, -1.52), (0.585, -1.700), (0.30, -1.765), (0.0, -1.78)], 8) + [(-0.02, -1.78)])


def prepare():
    if not getattr(cage, 'GT_READY', False):
        reshape()
        drawings()
        cage.GT_READY = True
