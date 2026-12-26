# Bodywork: one smooth subdivision surface for the lower body and one for the
# canopy, cut into real panels with shut lines, intakes, vents and wheel arches.
from common import *

# --------------------------------------------------------------- body cage
# Top surface: rows run nose -> tail, columns centre line -> shoulder.
# Each row: z at the shoulder, how far the centre bows ahead of it, and (x, y) for
# columns 1-4 (the centre only has a height).
ROWS = [
    # zEdge  bow    y0     c1 x,y         c2             c3             c4
    (2.120, 0.440, 0.405, (0.20, 0.412), (0.44, 0.422), (0.63, 0.440), (0.785, 0.462)),
    (2.010, 0.380, 0.492, (0.21, 0.508), (0.44, 0.492), (0.63, 0.520), (0.795, 0.560)),
    (1.870, 0.270, 0.572, (0.225, 0.594), (0.45, 0.556), (0.645, 0.600), (0.805, 0.672)),
    (1.700, 0.150, 0.630, (0.245, 0.653), (0.46, 0.596), (0.665, 0.690), (0.815, 0.762)),
    (1.520, 0.050, 0.675, (0.262, 0.696), (0.47, 0.630), (0.675, 0.735), (0.82, 0.806)),
    (1.300, 0.000, 0.717, (0.280, 0.732), (0.48, 0.664), (0.675, 0.722), (0.818, 0.788)),
    (1.050, 0.000, 0.765, (0.25, 0.750), (0.50, 0.705), (0.68, 0.700), (0.805, 0.738)),
    (0.750, 0.000, 0.785, (0.25, 0.770), (0.52, 0.730), (0.69, 0.708), (0.795, 0.712)),
    (0.420, 0.000, 0.790, (0.25, 0.778), (0.52, 0.740), (0.69, 0.716), (0.795, 0.710)),
    (0.120, 0.000, 0.790, (0.25, 0.780), (0.52, 0.750), (0.69, 0.732), (0.805, 0.727)),
    (-0.180, 0.00, 0.800, (0.25, 0.790), (0.52, 0.768), (0.69, 0.762), (0.82, 0.765)),
    (-0.390, 0.00, 0.810, (0.25, 0.800), (0.51, 0.784), (0.685, 0.788), (0.83, 0.802)),
    (-0.480, 0.00, 0.815, (0.25, 0.805), (0.51, 0.790), (0.68, 0.798), (0.832, 0.817)),
    (-0.720, 0.00, 0.822, (0.25, 0.812), (0.50, 0.802), (0.67, 0.822), (0.835, 0.856)),
    (-1.000, 0.00, 0.830, (0.25, 0.820), (0.49, 0.810), (0.665, 0.842), (0.835, 0.895)),
    (-1.280, 0.00, 0.835, (0.25, 0.825), (0.48, 0.815), (0.66, 0.852), (0.832, 0.908)),
    (-1.550, 0.00, 0.838, (0.25, 0.830), (0.48, 0.820), (0.655, 0.852), (0.822, 0.902)),
    (-1.780, -0.05, 0.850, (0.25, 0.844), (0.46, 0.836), (0.625, 0.848), (0.785, 0.876)),
    (-1.900, -0.17, 0.896, (0.23, 0.894), (0.44, 0.886), (0.59, 0.874), (0.725, 0.858)),
]
# Side of the body for every row: shoulder, then six levels down to the sill.
SIDE = [
    [(0.880, 0.480), (0.922, 0.425), (0.945, 0.350), (0.945, 0.270), (0.935, 0.200), (0.915, 0.145), (0.885, 0.118)],
    [(0.912, 0.562), (0.955, 0.490), (0.976, 0.395), (0.975, 0.290), (0.962, 0.210), (0.940, 0.145), (0.905, 0.118)],
    [(0.938, 0.652), (0.986, 0.572), (1.002, 0.460), (0.998, 0.335), (0.982, 0.230), (0.955, 0.148), (0.920, 0.118)],
    [(0.952, 0.716), (1.001, 0.645), (1.015, 0.530), (1.008, 0.390), (0.990, 0.260), (0.962, 0.152), (0.925, 0.120)],
    [(0.955, 0.748), (1.004, 0.678), (1.017, 0.560), (1.008, 0.410), (0.988, 0.270), (0.960, 0.156), (0.925, 0.122)],
    [(0.945, 0.735), (0.993, 0.664), (1.002, 0.546), (0.990, 0.400), (0.972, 0.265), (0.955, 0.160), (0.922, 0.124)],
    [(0.922, 0.697), (0.962, 0.634), (0.946, 0.545), (0.922, 0.395), (0.936, 0.260), (0.952, 0.165), (0.920, 0.126)],
    [(0.905, 0.668), (0.944, 0.612), (0.900, 0.545), (0.868, 0.400), (0.902, 0.255), (0.952, 0.168), (0.920, 0.128)],
    [(0.905, 0.664), (0.946, 0.610), (0.876, 0.548), (0.828, 0.405), (0.880, 0.255), (0.956, 0.168), (0.922, 0.128)],
    [(0.918, 0.680), (0.962, 0.628), (0.862, 0.568), (0.800, 0.415), (0.862, 0.258), (0.960, 0.168), (0.925, 0.128)],
    [(0.940, 0.712), (0.984, 0.662), (0.848, 0.600), (0.775, 0.430), (0.845, 0.262), (0.964, 0.168), (0.928, 0.128)],
    [(0.956, 0.744), (1.000, 0.696), (0.832, 0.632), (0.754, 0.445), (0.830, 0.265), (0.968, 0.168), (0.930, 0.128)],
    [(0.962, 0.757), (1.006, 0.706), (1.004, 0.590), (0.992, 0.435), (0.982, 0.280), (0.972, 0.170), (0.932, 0.130)],
    [(0.972, 0.795), (1.014, 0.732), (1.019, 0.612), (1.010, 0.452), (0.995, 0.298), (0.976, 0.176), (0.938, 0.135)],
    [(0.973, 0.838), (1.017, 0.770), (1.024, 0.650), (1.018, 0.480), (1.000, 0.310), (0.975, 0.182), (0.938, 0.140)],
    [(0.968, 0.856), (1.012, 0.790), (1.020, 0.670), (1.010, 0.492), (0.990, 0.322), (0.965, 0.192), (0.930, 0.150)],
    [(0.952, 0.858), (0.994, 0.794), (0.998, 0.676), (0.985, 0.505), (0.966, 0.340), (0.945, 0.215), (0.915, 0.180)],
    [(0.905, 0.842), (0.946, 0.782), (0.952, 0.675), (0.938, 0.520), (0.922, 0.375), (0.905, 0.265), (0.880, 0.232)],
    [(0.822, 0.834), (0.866, 0.775), (0.885, 0.672), (0.878, 0.535), (0.868, 0.415), (0.850, 0.325), (0.830, 0.300)],
]
# the lip of the side intake leans back towards the bottom
LIP_Z = [0.0, 0.050, 0.020, -0.020, -0.040, -0.045, -0.04]
# centre-line profile of the nose and the tail below the edge: (dz, y)
NOSE = [(0.0, 0.405), (-0.006, 0.372), (-0.052, 0.318), (-0.108, 0.255), (-0.122, 0.200), (-0.094, 0.150), (-0.135, 0.122)]
TAIL = [(0.0, 0.896), (0.034, 0.842), (0.075, 0.738), (0.096, 0.590), (0.108, 0.458), (0.125, 0.352), (0.165, 0.322)]
TAIL_CORNER = [0.0, 0.004, 0.020, 0.040, 0.058, 0.080, 0.11]
NR, NC, NL = len(ROWS), 5, 6


def top_point(i, k):
    ze, bow, y0, *cols = ROWS[i]
    xe, ye = SIDE[i][0]
    x, y = (0, y0) if k == 0 else (xe, ye) if k == NC else cols[k - 1]
    return (x, y, ze + bow * (1 - (x / xe) ** 2.2))


def body_cage():
    verts, index = [], {}

    def add(key, p):
        index[key] = len(verts)
        verts.append(p)
    for i in range(NR):
        for k in range(-NC, NC + 1):
            x, y, z = top_point(i, abs(k))
            add(('T', i, k), (x if k >= 0 else -x, y, z))
    # perimeter of the right half, from the nose centre round to the tail centre
    half = [('F', k) for k in range(NC)] + [('S', i) for i in range(NR)] + [('R', k) for k in range(NC - 1, -1, -1)]
    loop = [(s, 1) for s in half] + [(s, -1) for s in reversed(half) if s not in (('F', 0), ('R', 0))]

    def edge_key(st, sg):
        t, n = st
        return ('T', 0, n * sg) if t == 'F' else ('T', NR - 1, n * sg) if t == 'R' else ('T', n, NC * sg)

    def level(st, l):
        t, n = st
        if t == 'S':
            z = ROWS[n][0]
            if n == 12:
                z += LIP_Z[l]
            if n == NR - 1:
                z += TAIL_CORNER[l]
            return (*SIDE[n][l], z)
        row = 0 if t == 'F' else NR - 1
        x, y, z = top_point(row, n)
        f = n / NC
        prof = NOSE if t == 'F' else TAIL
        dz, yc = prof[l]
        cx, cy = SIDE[row][l]
        sx = SIDE[row][0][0]
        e = f ** 1.6
        ytop = yc + (cy - prof[0][1] - (SIDE[row][0][1] - prof[0][1])) * 0 + (cy - yc) * e
        return (x * (1 + (cx / sx - 1) * f ** 2), ytop, z + dz * (1 - e) + (TAIL_CORNER[l] * e if t == 'R' else 0))
    for st, sg in loop:
        for l in range(1, NL + 1):
            x, y, z = level(st, l)
            add(('L', st, sg, l), (x * sg, y, z))
    faces, tags = [], []
    for i in range(NR - 1):
        for k in range(-NC, NC):
            faces.append([index['T', i, k], index['T', i, k + 1], index['T', i + 1, k + 1], index['T', i + 1, k]])
            tags.append(('T', i, k))
    n = len(loop)

    def vid(j, l):
        st, sg = loop[j % n]
        return index[edge_key(st, sg)] if l == 0 else index['L', st, sg, l]
    for j in range(n):
        a, b = loop[j], loop[(j + 1) % n]
        for l in range(NL):
            pair = {a[0], b[0]}
            if pair == {('S', 11), ('S', 12)} and 1 <= l <= 4:
                continue  # mouth of the side intake
            faces.append([vid(j, l), vid(j, l + 1), vid(j + 1, l + 1), vid(j + 1, l)])
            tags.append(('L', a, l))
    o = new_mesh('body_master', verts, faces)
    fix_normals(o)
    # creases: nose edge, tail edge, shoulder blade over the door, sill
    cr = {}

    def crease(a, b, w):
        cr[tuple(sorted((a, b)))] = w
    for j in range(n):
        (ta, na), sa = loop[j]
        (tb, nb), sb = loop[(j + 1) % n]
        if ta != 'S' or tb != 'S':
            crease(vid(j, 0), vid(j + 1, 0), 0.62 if 'F' in (ta, tb) else 0.95)
        else:
            m = (na + nb) / 2
            crease(vid(j, 0), vid(j + 1, 0), 0.15)
            blade = max(0, min(1, (m - 4.5) / 3)) * (1 if m < 12 else max(0, 1 - (m - 11.5) / 3))
            crease(vid(j, 1), vid(j + 1, 1), 0.88 * blade)
            crease(vid(j, 5), vid(j + 1, 5), 0.6)
    for sg in (1, -1):
        for i in range(NR - 1):
            crease(index['T', i, 2 * sg], index['T', i + 1, 2 * sg], 0.25 if i < 6 else 0.0)
            crease(index['T', i, 1 * sg], index['T', i + 1, 1 * sg], 0.55 if i < 5 else 0.0)
            crease(index['T', i, 4 * sg], index['T', i + 1, 4 * sg], 0.35 if 1 <= i <= 6 or i >= 11 else 0.1)
        for l in range(1, 5):  # leading edge of the rear wing
            crease(index['L', ('S', 12), sg, l], index['L', ('S', 12), sg, l + 1], 0.7)
    at = o.data.attributes.new('crease_edge', 'FLOAT', 'EDGE')
    for e in o.data.edges:
        at.data[e.index].value = cr.get(tuple(sorted(e.vertices)), 0.0)
    return o


# --------------------------------------------------------------- canopy cage
#        z      yc     half base  base y  rail x  rail y
CANOPY = [
    (1.400, 0.690, 0.060, 0.62, 0.030, 0.685),
    (1.330, 0.735, 0.260, 0.63, 0.130, 0.722),
    (1.200, 0.797, 0.440, 0.64, 0.230, 0.775),
    (1.000, 0.879, 0.590, 0.65, 0.320, 0.846),
    (0.750, 0.973, 0.695, 0.66, 0.400, 0.930),
    (0.480, 1.058, 0.750, 0.67, 0.462, 1.010),
    (0.200, 1.115, 0.772, 0.68, 0.500, 1.066),
    (-0.080, 1.138, 0.775, 0.70, 0.508, 1.092),
    (-0.340, 1.132, 0.755, 0.72, 0.485, 1.086),
    (-0.620, 1.098, 0.700, 0.74, 0.430, 1.050),
    (-0.920, 1.040, 0.615, 0.75, 0.360, 0.990),
    (-1.220, 0.972, 0.520, 0.76, 0.290, 0.925),
    (-1.520, 0.906, 0.430, 0.76, 0.225, 0.868),
    (-1.780, 0.862, 0.340, 0.76, 0.170, 0.836),
    (-1.900, 0.820, 0.250, 0.75, 0.120, 0.810),
]


def canopy_cage():
    rings = []
    for z, yc, wb, yb, xr, yr in CANOPY:
        side = [(xr + (wb - xr) * t, yr + (yb - yr) * t, z) for t in (0.10, 0.42, 0.74, 1.0)]
        # slight belly in the glass, as real curved side windows have
        side[1] = (side[1][0] + 0.022, side[1][1] + 0.012, z)
        side[2] = (side[2][0] + 0.016, side[2][1] + 0.006, z)
        half = [(0, yc, z), (xr * 0.52, yc - (yc - yr) * 0.22, z), (xr * 0.90, yr + (yc - yr) * 0.18, z)] + side
        rings.append([(-x, y, zz) for x, y, zz in reversed(half[1:])] + half)
    n = len(rings[0])
    verts = [p for r in rings for p in r]
    faces = [[i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j] for i in range(len(rings) - 1) for j in range(n - 1)]
    o = new_mesh('canopy_master', verts, faces)
    fix_normals(o)
    # the roof rail is a soft edge from the A pillar back
    at = o.data.attributes.new('crease_edge', 'FLOAT', 'EDGE')
    for e in o.data.edges:
        a, b = e.vertices
        if a % n == b % n and a % n in (3, n - 4):
            at.data[e.index].value = 0.0
    if sum(p.normal.z for p in o.data.polygons) < 0:
        o.data.flip_normals()
    return o
