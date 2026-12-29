# Street furniture of the city kit, at the places and sizes of the simple models in
# src/render/scenery/street.js (the lights of the lamps and the wires hang on those).
from ck_core import *

def base(M, x, z, r=.17, col=0x4a5056): M.tube([(x, -.4, z), (x, .04, z), (x, .05, z)], [r * 1.25, r * 1.25, r], 12, uv='metal', col=col, cap='e'); [M.pole(x + math.cos(a) * r * 1.05, z + math.sin(a) * r * 1.05, .04, .09, .02, .02, 6, col=0x9aa0a3, cap='e') for a in (.8, 2.4, 3.9, 5.5)]
def head(M, x, y, z, col, s=1):
    """flat lamp head, its glass below; z is its middle"""
    M.box(x, y + .02, z, .30, .08, .80, 'fblrt', uv='metal', col=col); M.box(x, y + .10, z - s * .1, .2, .05, .5, 'fblrt', uv='metal', col=col); M.box(x, y - .01, z, .26, .03, .74, 'fblr', col=0x26292b); M.quad((x - .115, y - .012, z - .34), (x + .115, y - .012, z - .34), (x + .115, y - .012, z + .34), (x - .115, y - .012, z + .34), uv='glow', seed=.4)
def lampModern(M):
    c, n = 0x5a6167, 5 if M.lod else 12; M.tube([(0, -.4, 0), (0, 1.25, 0), (0, 1.3, 0), (0, 8.0, 0), (0, 8.18, .12), (0, 8.24, .4), (0, 8.24, 1.55)], [.115, .115, .085, .06, .055, .05, .045], n, uv='metal', col=c); head(M, 0, 8.14, 1.9, c)
    if not M.lod: base(M, 0, 0, .13, c); M.box(0, .55, .118, .13, .5, .02, 'flrt', uv='metal', col=0x4a5056); M.box(0, 8.2, 1.62, .08, .07, .3, uv='metal', col=c)
def lampTwin(M):
    c, n = 0x454b50, 5 if M.lod else 12; M.tube([(0, -.4, 0), (0, 1.4, 0), (0, 1.45, 0), (0, 9.0, 0)], [.15, .15, .115, .08], n, uv='metal', col=c)
    for s in (1, -1): M.tube([(0, 8.7, 0), (0, 9.0, s * .35), (0, 9.05, s * 1.7)], [.055, .05, .045], n // 2 + 1, uv='metal', col=c); head(M, 0, 8.93, s * 2, c, s)
    if not M.lod: base(M, 0, 0, .17, c); M.tube([(0, 9, 0), (0, 9.08, 0), (0, 9.14, 0)], [.1, .1, .02], 12, uv='metal', col=c); M.box(0, .55, .15, .15, .55, .02, 'flrt', uv='metal', col=0x363b3f)
def lampClassic(M):
    c, n = 0x24302b, 6 if M.lod else 12; prof = [(-.3, .17), (.12, .17), (.16, .13), (.5, .11), (.62, .13), (.68, .07), (1.0, .055), (3.3, .045), (3.42, .08), (3.5, .06), (3.58, .13)]; prof = prof if not M.lod else [(-.3, .16), (.6, .1), (.7, .06), (3.5, .05)]; M.tube([(0, y, 0) for y, _ in prof], [r for _, r in prof], n, col=c); M.tube([(0, 3.58, 0), (0, 4.12, 0)], [.125, .205], 6, uv='glow', seed=.4, col=0xfff2d8); M.tube([(0, 4.12, 0), (0, 4.16, 0), (0, 4.36, 0), (0, 4.40, 0), (0, 4.49, 0)], [.25, .24, .07, .05, .015], 6 if M.lod else 12, col=c)
    if not M.lod: [M.tube([(math.cos(a) * .13, 3.58, math.sin(a) * .13), (math.cos(a) * .213, 4.12, math.sin(a) * .213)], [.01, .01], 4, col=c) for a in [i * math.pi / 3 for i in range(6)]]; M.box(0, 3.12, 0, .62, .03, .03, 'fblrtu', col=c); [M.pole(i * .31, 0, 3.10, 3.17, .03, .03, 8, col=c, cap='se') for i in (1, -1)]
def wood_pole(M, extra=False):
    n = 5 if M.lod else 10; c = 0x7a6450; M.tube([(0, -1, 0), (0, 4, 0), (0, 9.4, 0)], [.17, .15, .12], n, uv='slats', col=0xb09a86, cap='e'); M.box(0, 8.75, 0, .13, .14, 2.3, 'fblrtu', uv='slats', col=0xa08a76)
    if extra: M.tube([(0, 6.2, .42), (0, 7.3, .42), (0, 7.36, .42)], [.3, .3, .2], n + 2, uv='metal', col=0x9ca3a6, cap='e')
    if M.lod: return
    M.box(0, 7.9, 0, .12, .12, 1.5, 'fblrtu', uv='slats', col=0xa08a76)
    for z in (-1.05, 0, 1.05): M.tube([(0, 8.89, z), (0, 8.92, z), (0, 8.95, z), (0, 9.02, z), (0, 9.09, z)], [.02, .06, .035, .055, .03], 8, col=0xd9d9d2, cap='e')
    for s in (1, -1): M.tube([(.07, 8.75, s * .7), (.07, 8.2, 0)], [.018, .018], 4, uv='metal', col=ZINC)
    M.box(0, 1.7, .165, .2, .28, .015, 'flrt', col=0xe0b73a); [M.box(.17 if i % 2 else -.17, 2.6 + i * .42, 0, .14, .025, .025, 'fblrtu', uv='metal', col=ZINC) for i in range(8)]
    if extra: [M.tube([(i * .14, 7.36, .42), (i * .14, 7.52, .42)], [.045, .02], 7, col=0x8a4a32, cap='e') or M.tube([(i * .14, 7.5, .42), (i * .2, 8.1, .3), (0, 8.85, i * .9)], [.012] * 3, 4, uv='dark') for i in (1, -1)]; [M.box(0, y, .21, .16, .05, .42, 'fblrtu', uv='metal', col=ZINC) for y in (6.4, 7.0)]; M.box(0, 6.3, .73, .3, .8, .03, 'flrt', uv='vent', col=0x9ca3a6)
def bench(M):
    for y, z, h, t in ((.43, .17, .045, .11), (.43, .04, .045, .11), (.43, -.09, .045, .11), (.60, -.225, .11, .04), (.75, -.25, .11, .04)): M.box(0, y, z, 1.8, h, t, 'fblrtu', uv='slats', col=0xe0b890)
    for x in (-.7, .7):
        if M.lod: M.box(x, 0, 0, .07, .43, .44, 'fblr', col=IRON); continue
        c = 0x2f3336; M.tube([(x, 0, .24), (x, .22, .17), (x, .41, .22)], [.028, .022, .026], 7, col=c); M.tube([(x, 0, -.27), (x, .24, -.16), (x, .42, -.18), (x, .88, -.28)], [.028, .024, .024, .02], 7, col=c); M.box(x, .395, 0, .05, .035, .44, 'fblru', col=c); M.tube([(x, .43, .22), (x, .64, .2), (x, .66, .08), (x, .64, -.2)], [.02] * 4, 7, col=c); [M.pole(x, z, 0, .015, .05, .05, 8, col=c, cap='e') for z in (.24, -.27)]
def litter_bin(M):
    n = 7 if M.lod else 16; M.tube([(0, .06, 0), (0, .9, 0)], [.2, .25], n, uv='slats', col=0x9ec0a8, ao=(.7, 1)); M.tube([(0, 0, 0), (0, .07, 0)], [.23, .23], n, col=IRON); M.tube([(0, .88, 0), (0, .93, 0)], [.28, .28], n, col=IRON, cap='s'); M.tube([(0, .93, 0), (0, 1.0, 0), (0, 1.04, 0)], [.28, .2, .08], n, col=IRON, cap='e')
    if not M.lod: M.box(0, .62, .245, .2, .16, .02, 'flrt', col=0xe8e4da); [M.tube([(0, y, 0), (0, y + .025, 0)], [r, r], n, col=IRON) for y, r in ((.25, .222), (.72, .243))]
def hydrant(M):
    n, c = 6 if M.lod else 12, 0xc9341f; M.tube([(0, 0, 0), (0, .05, 0), (0, .06, 0), (0, .5, 0), (0, .52, 0), (0, .56, 0), (0, .57, 0), (0, .67, 0), (0, .73, 0), (0, .78, 0)], [.17, .17, .11, .11, .15, .15, .12, .10, .05, .03], n, col=c, cap='e')
    if not M.lod: [M.tube([(i * .1, .40, 0), (i * .17, .40, 0), (i * .175, .40, 0), (i * .21, .40, 0)], [.055, .055, .068, .06], 9, col=0xe0d6c2, cap='e') for i in (1, -1)]; M.tube([(0, .36, .1), (0, .36, .155), (0, .36, .16)], [.07, .07, .05], 9, col=0xe0d6c2, cap='e'); [M.pole(math.cos(a) * .145, math.sin(a) * .145, .05, .075, .015, .015, 6, col=0x5e1c12, cap='e') for a in [i * 1.047 for i in range(6)]]
def mailbox(M):
    M.box(0, -.2, 0, .09, 1.15, .09, 'fblr', uv='slats', col=0xa08a76); w, d, y = .24, .46, .95; pts = [(-w / 2, 0), (w / 2, 0), (w / 2, .15), (w * .38, .22), (0, .26), (-w * .38, .22), (-w / 2, .15)]; z0, z1 = -.21, .25; n = len(pts)
    for i in range(n): (a, b), (c, e) = pts[i], pts[(i + 1) % n]; M.quad((a, y + b, z1), (a, y + b, z0), (c, y + e, z0), (c, y + e, z1), uv='metal', tint=1)
    for i in range(1, n - 1): M.tri(*[(p[0], y + p[1], z1) for p in (pts[0], pts[i], pts[i + 1])], uv='metal', tint=1); M.tri(*[(p[0], y + p[1], z0) for p in (pts[0], pts[i + 1], pts[i])], uv='metal', tint=1)
    if not M.lod: M.box(0, 1.11, z1 + .012, .05, .02, .025, 'flrtu', col=IRON); M.box(w / 2 + .008, 1.06, .02, .012, .13, .02, 'fbrt', col=0xc9341f); M.box(w / 2 + .008, 1.16, .05, .012, .045, .08, 'fbrt', col=0xc9341f); M.box(0, .87, 0, .18, .07, .3, 'fblr', uv='slats', col=0xa08a76)
def planter(M):
    M.box(0, 0, 0, 1.4, .5, .6, 'fblr', code=PANEL, col=0xb9b4a8, ao=(.65, 1)); M.quad((-.62, .44, .22), (.62, .44, .22), (.62, .44, -.22), (-.62, .44, -.22), col=0x33271c)
    if M.lod: M.quad((-.7, .5, .3), (.7, .5, .3), (.7, .5, -.3), (-.7, .5, -.3), uv='hedge')
    else: [M.box(0, .44, s * .26, 1.4, .07, .1, 'fbtu', code=PANEL, col=0xc9c4b8) for s in (1, -1)]; [M.box(s * .66, .44, 0, .1, .07, .42, 'lrt', code=PANEL, col=0xc9c4b8) for s in (1, -1)]
    [leaves(M, x, .66, z, .30, .24, .24, 5 if M.lod else 7, 3) for x, z in ((-.38, .02), (.02, -.03), (.4, .02))]
    if not M.lod: q = random.Random(4); [M.box(q.uniform(-.6, .6), .82 + q.uniform(-.04, .06), q.uniform(-.16, .18), .05, .035, .05, 'fblrt', col=q.choice((0xd2455a, 0xe9b93a, 0xefe9f4))) for _ in range(16)]
def bollard(M):
    n = 6 if M.lod else 12; prof = [(-.1, .09), (.06, .09), (.08, .07), (.60, .062), (.61, .07), (.73, .07), (.74, .062), (.82, .062), (.84, .075), (.88, .07), (.9, .03)]; prof = prof if not M.lod else [(-.1, .08), (.6, .066), (.88, .066)]; M.tube([(0, y, 0) for y, _ in prof], [r for _, r in prof], n, col=0x33383c, cap='e'); M.tube([(0, .62, 0), (0, .72, 0)], [.073, .073], n, col=0xf2f0e6)
def busStop(M):
    c = 0x3f454a  # (the panes are clear glass: only the stripes printed on them show)
    for x in (-2, 2):
        for z in (-.7, .6): M.box(x, 0, z, .08, 2.42, .08, 'fblr', uv='metal', col=c)
    M.box(0, 2.4, 0, 4.3, .1, 1.7, 'fblrtu', uv='metal', col=c); M.box(0, 2.36, .8, 4.2, .1, .06, 'fbu', col=0x1f5d8c)
    for i in range(3): X = -1.95 + i * 1.3; F = Face(M, X + .02, -.7, X + 1.28, -.7); G = Face(M, X + 1.28, -.72, X + .02, -.72); [q.flat(0, 1.26, y, y + .05, col=0xdfe8ea, ao=.95) for q in (F, G) for y in (1.0, 1.12, 1.62)]; M.lod or [M.box(X + .65, y, -.7, 1.3, .04, .05, 'fbtu', uv='metal', col=c) for y in (.28, 2.25)]
    M.box(-.3, .45, -.4, 2.4, .05, .4, 'fblrtu', uv='slats', col=0xe0b890); [M.box(x, 0, -.4, .06, .45, .3, 'fblr', uv='metal', col=c) for x in (-1.3, .7)]
    M.box(2, .35, -.06, .12, 1.9, 1.2, 'fblrt', uv='metal', col=c); [Face(M, 2 + s * .062, -.06 + s * .54, 2 + s * .062, -.06 - s * .54).flat(0, 1.08, .42, 2.16, .004, uv='poster', seed=.3) for s in (1, -1)]
    if not M.lod: Face(M, -1.96, .45, -1.96, -.05).flat(.05, .45, 1.1, 1.9, .05, uv='timetable'); M.quad((-1.4, 2.395, -.2), (1.4, 2.395, -.2), (1.4, 2.395, .2), (-1.4, 2.395, .2), uv='glow', seed=.4, nrm=(0, -1, 0)); M.box(0, 2.5, -.2, 4.0, .05, 1.2, 'fblrt', uv='solar')
def cafeSet(M):
    n = 6 if M.lod else 16; M.pole(0, 0, 0, 2.6, .028, .025, 6, uv='metal', col=0xd3d6d6); M.tube([(0, .74, 0), (0, .775, 0)], [.55, .55], n, uv='slats', col=0xe8d8c0, cap='se'); M.tube([(0, 2.08, 0), (0, 2.45, 0), (0, 2.64, 0)], [1.45, .62, .04], 8, tint=1); M.tube([(0, 2.0, 0), (0, 2.08, 0)], [1.45, 1.45], 8, tint=1, ao=.9)
    if M.lod: return
    M.tube([(0, 2.62, 0), (0, 2.44, 0), (0, 2.06, 0)], [.03, .6, 1.42], 8, tint=1, ao=.45); [M.tube([(0, 2.42, 0), (math.cos(a) * 1.4, 2.06, math.sin(a) * 1.4)], [.012, .01], 4, uv='slats', col=0xb79a78) for a in [i * math.pi / 4 for i in range(8)]]; M.tube([(0, 0, 0), (0, .06, 0), (0, .08, 0)], [.3, .28, .05], 14, uv='metal', col=0x55595c)
    from ck_buildings import chair
    [chair(M, math.cos(a) * .95, 0, math.sin(a) * .95, math.atan2(-math.cos(a), -math.sin(a))) for a in (0.2, 1.75, 3.3, 4.9)]
    M.pole(.18, .1, .775, .87, .035, .035, 8, col=0xefece4, cap='e'); M.pole(-.2, -.12, .775, .9, .03, .035, 8, uv='glassA', cap='e'); M.box(.05, .775, -.22, .16, .1, .1, col=0x7a2a22)
def containers(M):
    L, H, D = 12.2, 2.59, 2.44; n = 12 if M.lod else 40; w = L / n
    if M.lod: M.box(0, 0, 0, L, H, D, 'fblrt', code=STEEL, tint=1, ao=(.8, 1)); return
    for s in (1, -1):  # pressed walls
        F = Face(M, -s * (L / 2 - .1), s * D / 2, s * (L / 2 - .1), s * D / 2); l = F.L; n = 38
        for i in range(n): a = l * i / n; b = l / n; o = [(-.045, -.045), (-.045, -.005), (-.005, -.005), (-.005, -.045)]; [M.quad(F.P(a + b * j / 4, .16, p), F.P(a + b * (j + 1) / 4, .16, q), F.P(a + b * (j + 1) / 4, H - .12, q), F.P(a + b * j / 4, H - .12, p), tint=1, ao=(.75, .75, 1, 1)) for j, (p, q) in enumerate(o)]
        [F.block(-.1, l + .1, y0, y1, .0, -.1, tint=1) for y0, y1 in ((0, .16), (H - .12, H))]
    M.quad((-L / 2, H, D / 2), (L / 2, H, D / 2), (L / 2, H, -D / 2), (-L / 2, H, -D / 2), code=STEEL, tint=1); [M.box(i * (L / 2 - .07), 0, j * (D / 2 - .07), .15, H + .01, .15, 'fblrt', tint=1) for i in (1, -1) for j in (1, -1)]
    F = Face(M, L / 2, D / 2, L / 2, -D / 2); G = Face(M, -L / 2, -D / 2, -L / 2, D / 2); G.flat(.1, D - .1, .1, H - .1, -.03, code=STEEL, tint=1); F.flat(.1, D - .1, .1, H - .1, -.05, tint=1); F.block(.1, D - .1, H - .14, H, 0, -.05, tint=1); F.block(.1, D - .1, 0, .16, 0, -.05, tint=1); F.block(D / 2 - .015, D / 2 + .015, .16, H - .14, -.03, -.05, uv='dark')
    for t in (.45, .95, 1.5, 2.0): p = [F.P(t, y, .02) for y in (.2, H - .2)]; M.tube(p, [.022, .022], 6, uv='metal', col=0xb9bec0); [F.block(t - .05, t + .05, y, y + .08, .04, -.05, uv='metal', col=0x8d9397) for y in (.3, 1.0, H - .4)]; F.block(t - .02, t + .24, 1.12, 1.16, .05, .02, uv='metal', col=0xb9bec0)
    F.flat(1.55, 2.2, 1.7, 2.2, -.03, uv=cell('timetable', (.05, 0, .95, .8)), col=0xffffff)
def pallets(M):
    q = random.Random(9)
    for i in range(5 if not M.lod else 1):
        if M.lod: M.box(0, 0, 0, 1.2, .93, 1.0, uv='slats', col=0xd2b48c); return
        y, o = i * .185, q.uniform(-.05, .06); [M.box(o - .555 + j * .185, y + .125, 0, .13, .022, 1.0, 'fblrtu', uv='slats', col=0xd8bc94) for j in range(7)]; [M.box(o, y + .022, s * .43, 1.2, .1, .1, 'fblr', uv='slats', col=0xb89a72) for s in (-1, 0, 1)]; [M.box(o, y, s * .43, 1.2, .022, .1, 'fblru', uv='slats', col=0xc8a980) for s in (-1, 0, 1)]
def trafficLight(M, live=False):
    n = 5 if M.lod else 12; c = 0x2f3438; M.tube([(0, -.4, 0), (0, 1.0, 0), (0, 1.04, 0), (0, 5.5, 0), (0, 5.6, 0)], [.12, .12, .095, .08, .03], n, uv='metal', col=c); M.tube([(0, 5.2, 0), (0, 5.5, .35), (0, 5.5, 3.2)], [.06, .055, .045], n, uv='metal', col=c, cap='e')
    for z, y in ((3, 4.45), (.24, 2.4)):
        M.box(0, y, z, .34, 1.05, .34, 'fblrtu', col=0x16181a)
        for (a, off), o in zip(((0xff3a2a, 0x2a0c09), (0x5a4210, 0x2a1f08), (0x12402a, 0x08210f)), (.72, .4, .08)): [Face(M, s * .172, z + s * .125, s * .172, z - s * .125).flat(0, .25, y + o - .005, y + o + .245, .003, uv='glow' if o == .72 and not live else 'paint', col=off if live else a, seed=0 if live or o != .72 else .4) for s in (1, -1)]; M.lod or [M.quad(*(q if s > 0 else [q[1], q[0], q[3], q[2]]), col=0x0f1112) for s in (1, -1) for q in [[(s * .17, y + o + .25, z + .14), (s * .17, y + o + .25, z - .14), (s * .34, y + o + .22, z - .14), (s * .34, y + o + .22, z + .14)][::-1]]]
        if not M.lod: [M.box(.0, y - .06 if s < 0 else y + 1.05, z, .4, .06, .4, 'fblrtu', col=0x16181a) for s in (1, -1)]; z > 1 and M.box(0, y + 1.1, z, .06, .12, .06, 'fblr', uv='metal', col=c)
PROPS = dict(lampModern=lampModern, lampTwin=lampTwin, lampClassic=lampClassic, utility=wood_pole, utilityBox=lambda M: wood_pole(M, True), bench=bench, bin=litter_bin, hydrant=hydrant, mailbox=mailbox, planter=planter, bollard=bollard, busStop=busStop, cafeSet=cafeSet, containers=containers, pallets=pallets, trafficLight=trafficLight, trafficLight__live=lambda M: trafficLight(M, True))
