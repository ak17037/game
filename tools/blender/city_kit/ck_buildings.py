# The buildings of the city kit. Each has the outer size of the simple model it replaces
# (src/render/scenery/buildings.js), so streets and plots stay as they are.
from ck_core import *

STY = dict(stucco=(STUCCO, 'win'), brick=(BRICK, 'sash'), siding=(PLANKS, 'sash'), chalet=(PLANKS, 'chalet'), panel=(PANEL, 'blind'), apt=(STUCCO, 'win'))
SHUT = (0x3f5a44, 0x6e3f2d, 0x3f5d78, 0x4c5f45); DOORS = (0x7a2a22, 0x234a3a, 0x24405e, 0x4e3524)
SIDING = 0xe8e4da
def steps(M, x, z, w=2.0, n=2, d=1.3):
    if M.lod: return
    for i in range(n): M.box(x, -.3, z + (d - i * .36) / 2, w - i * .1, .3 + .15 * (i + 1) / n, d - i * .36, 'flrt', code=PAVING, col=0xb7b3aa)

def house(M, k, w, d, floors=2, fh=2.9, style='stucco', roof='red', slate=False, rise=2.4, shape='gable', garage=0, porch=False, balc=False, chim=True, over=.55):
    code, win = STY[style]; col = SIDING if style == 'siding' else None; x, h, tex = -garage / 2, floors * fh, SLATE if slate else TILES; nb = max(1, round(w / 3.1)); db = nb // 2; bw = w / nb; S = rect(M, x, 0, w, d); F = S[0][1]; dx = x - w / 2 + (db + .5) * bw; st = STONE if style != 'chalet' else 0x5e4028
    def pick(n, f, b, m):
        if n == 'front': return None if f == 0 and b == db else ('balcony' if balc and f == 1 and abs(b + .5 - nb / 2) < nb * .26 else 'wide' if f == 0 and style != 'chalet' and bw > 2.6 else win)
        if n == 'back': return win if (b + f) % 3 else 'wide'
        return win if (b + f) % 2 == 0 or m < 4 else None
    front = [q for q in S if q[0] == 'front']; storeys(M, S, 0, floors, fh, 3.1, code, pick, 1 if style != 'siding' else .8, col, head=.16 if style == 'brick' else 0, shutter=SHUT[k % 4] if style in ('stucco', 'chalet') else None, sill=st)
    t = (db + .5) * bw
    if not M.lod: # the door's hole: the bay was built whole, the frame stands before it
        F.block(t - .75, t + .75, 0, 2.62, .10, col=0xefece5, under=False); F.flat(t - .56, t + .56, .16, 2.44, .105, uv='door', seed=5); F.flat(t - .44, t + .43, .18, 1.97, .112, uv=cell('door', (.12, .01, .885, .795)), col=DOORS[k % 4]); wall_lamp(F, t + 1.05, 2.05); steps(M, dx, d / 2); F.block(t + .88, t + 1.0, 1.25, 1.5, .1, uv='metal', col=0xb9bdbf)
    else: door(M, F, t, .15, w=1.2, h=2.35)
    kw = dict(roof=roof, code=tex, wall=code)
    if shape == 'hip': hip(M, x, 0, w, d, h, rise, over, roof, tex)
    else: gable(M, x, 0, w, d, h, rise, over, axis='z' if shape == 'front' else 'x', **kw)
    if shape == 'front' and not M.lod: F.window(w / 2, h + .35, .9, .95, 'win', seed=3, deep=0.02)
    if garage:
        gx, gd = w / 2, d * .72; G = rect(M, gx, d / 2 - gd / 2 - .6, garage, gd); [f.flat(0, f.L, 0, 2.7, code=code, col=BASE[code], tint=1, ao=(.75, .75, 1, 1)) or f.flat(0, f.L, -2.6, 0, code=PANEL, col=0x8a867e, ao=.5) for n, f in G if n != 'left']; f = G[0][1]; f.block(.35, f.L - .35, 0, 2.35, .06, col=0xe9e6df, under=False); f.flat(.5, f.L - .5, .04, 2.22, .065, uv='garage'); flat_roof(M, gx, d / 2 - gd / 2 - .6, garage, gd, 2.7, .25, plant=0)
        if not M.lod: wall_lamp(f, f.L / 2, 2.52)
    if chim: chimney(M, x + w * .24, -d * .12, h + rise * .35, h + rise * 1.3, BRICK)
    if porch:
        z1, y0 = d / 2 + 2, 2.55; M.quad((x - w / 2, y0, z1), (x + w / 2, y0, z1), (x + w / 2, 3.15, d / 2), (x - w / 2, 3.15, d / 2), code=tex, col=ROOF[roof])
        if not M.lod:
            M.quad((x - w / 2, y0 - .02, d / 2), (x + w / 2, y0 - .02, d / 2), (x + w / 2, y0 - .02, z1), (x - w / 2, y0 - .02, z1), col=0xefece5, ao=.5); n = max(3, round(w / 2.7)); M.box(x, y0 - .2, z1 - .12, w, .2, .14, 'fbu', col=0xf0ede6); M.box(x, -.5, d / 2 + 1, w, .65, 2, 'flrt', code=PLANKS, col=0xa8a398, ao=(.5, .95))
            for i in range(n + 1): px = x - w / 2 + .14 + (w - .28) * i / n; M.pole(px, z1 - .12, .15, y0 - .2, .075, .06, 8, col=0xf0ede6); M.box(px, .15, z1 - .12, .22, .14, .22, col=0xf0ede6); M.box(px, y0 - .3, z1 - .12, .2, .1, .2, col=0xf0ede6); (i < n and abs(px + (w - .28) / n / 2 - dx) > .9) and rail(M, (px + .1, z1 - .12), (px + (w - .28) / n - .1, z1 - .12), .2, .85, .16, 0xf0ede6)
            for i in (1, -1): rail(M, *((((x + i * (w / 2 - .14), z1 - .2), (x + i * (w / 2 - .14), d / 2)))), .2, .85, .16, 0xf0ede6)
    elif not M.lod and not balc:  # small roof over the door
        a, b, y0, z1 = dx - 1.05, dx + 1.05, 2.72, d / 2 + 1.0
        for i in (1, -1): q = [(dx + i * 1.05, y0, z1), (dx + i * 1.05, y0, d / 2), (dx, y0 + .42, d / 2), (dx, y0 + .42, z1)]; M.quad(*(q if i > 0 else [q[1], q[0], q[3], q[2]]), code=tex, col=ROOF[roof]); M.box(dx + i * .95, y0 - .1, d / 2 + .5, .09, .1, 1.0, 'flru', col=0xe9e6df); M.tube([(dx + i * .95, y0 - .1, z1 - .15), (dx + i * .95, y0 - .75, d / 2 + .02)], [.04, .04], 5, col=0xe9e6df)
        M.tri((a, y0, z1 - .03), (b, y0, z1 - .03), (dx, y0 + .42, z1 - .03), col=0xe9e6df)
    if balc: bwid = w * (.96 if style == 'chalet' else .5); balcony(M, F, w / 2, fh, bwid, 1.4, 'bars', 0x6e4c30 if style == 'chalet' else 0xe5e3dd, 0 if style == 'chalet' else .5)
    if M.lod: return
    if shape == 'gable' and w > 6.5 and rise > 2.3:
        e = over * rise / (d / 2); n = 2 if w > 10 else 1; [dormer(M, x + ((q - .5) * w * .52 if n > 1 else -w * .14), 1.7, h - e, d / 2 + over, h + rise, 0, roof, tex, code) for q in range(n)]; n > 1 and solar(M, x, h - e, d / 2 + over, h + rise, 0, 2)
    if floors > 1: aircon(S[1][1], d * .22, (floors - 1) * fh + .1); dish(M, x - w * .3, h + rise * .5, -d * .2)
    if style == 'brick': [f.mould(q * fh - .1, [(0, 0), (.05, .02), (.05, .14), (0, .18)], col=STONE) for q in range(1, floors) for _, f in S]
    downpipe(F, .18, 0, h - .1); downpipe(S[2][1], .18, 0, h - .1); pot(M, dx - 1.25, d / 2 + .5, 1.0); pot(M, dx + 1.35, d / 2 + .5, .8)
    for b in range(nb):  # flower boxes upstairs
        if b != db and floors > 1 and not balc: tt = (b + .5) * bw; F.block(tt - .55, tt + .55, fh + .62, fh + .82, .3, .06, col=0x6a4a34); p = F.P(tt, fh + .92, .19); leaves(M, *p, .52, .17, .15, 7, 3)

def villa(M, k, w, d, accent, m=1):
    z = -2.5; white = 0xf1efe9; S = rect(M, 0, z, w, d); big = ('wide', 2.9, 2.35, .12)
    storeys(M, S, 0, 1, 3.1, 3.9, STUCCO, lambda n, f, b, c: (big if n == 'front' else 'wide' if n == 'back' or b == 1 else None), sill=None, deep=.22); flat_roof(M, 0, z, w + .8, d + .8, 3.1, .3, white, .4, 0)
    ux, uw, ud = -w * .14 * m, w * .66, d * .74; U = rect(M, ux, z - .8, uw, ud); storeys(M, U, 3.4, 1, 3, 3.5, STUCCO, lambda n, f, b, c: (big if n == 'front' and b else 'wide' if n in ('right', 'back') else None), sill=None, foot=False, deep=.22); flat_roof(M, ux, z - .4, uw + 1.4, ud + 1.6, 6.4, .32, white, .4, 0)
    ax = w * .36 * m; M.box(ax, 0, z + d / 2 + .06, w * .17, 3.1, .24, 'flrt', code=PLANKS, col=accent)
    if M.lod: M.box(0, -.5, d / 2, w * .92, .62, 4.6, 'flrt', code=PAVING, col=0xd8d2c6); return
    F = S[0][1]; t = ax + w / 2; F.flat(t - .55, t + .55, .1, 2.35, .19, uv='entrance', seed=4); steps(M, ax, z + d / 2 + .1, 2.4, 1, 1.2)
    for i in range(int(w * .17 / .16)): xx = ax - w * .085 + .08 + i * .16; abs(xx - ax) > .62 and M.box(xx, .05, z + d / 2 + .21, .05, 3.0, .07, 'flr', col=0x5e4430 if accent != 0x8a8f91 else 0x6e7375)
    M.box(ux, 3.12, z - .8 + ud / 2 + .95, uw * .9, .26, 1.9, 'flrtu', col=white, tint=.3); zz = z - .8 + ud / 2 + 1.85; glass_rail(M, (ux - uw * .45, zz), (ux + uw * .45, zz), 3.38); [glass_rail(M, *(((ux + i * uw * .45, zz), (ux + i * uw * .45, zz - 1.8)) if i > 0 else ((ux + i * uw * .45, zz - 1.8), (ux + i * uw * .45, zz))), 3.38) for i in (1, -1)]
    M.box(0, -.5, d / 2, w * .92, .62, 4.6, 'flrt', code=PAVING, col=0xd8d2c6); X0, X1, Z0, Z1 = -w * .36 * m, w * .1 * m, d / 2 - .7, d / 2 + 1.7; X0, X1 = min(X0, X1), max(X0, X1)
    M.quad((X0, .14, Z1), (X1, .14, Z1), (X1, .14, Z0), (X0, .14, Z0), uv='glassA', col=0x9fe8ff); [M.box((X0 + X1) / 2, .1, q, X1 - X0 + .5, .1, .26, col=0xe6e2d8) for q in (Z0 - .1, Z1 + .1)]; [M.box(q, .1, (Z0 + Z1) / 2, .26, .1, Z1 - Z0, col=0xe6e2d8) for q in (X0 - .1, X1 + .1)]
    for q in (.24, .34):
        lx = w * q * m; lz = d / 2 + .6; M.box(lx, .32, lz, .66, .07, 1.9, 'fblrtu', uv='slats', col=0xffffff); M.quad((lx - .33, .42, lz - .45), (lx + .33, .42, lz - .45), (lx + .33, .85, lz - .95), (lx - .33, .85, lz - .95), col=0xf4f4f2); M.box(lx, .39, lz + .25, .6, .08, 1.35, 'fblrt', col=0xf4f4f2); [M.box(lx + i * .28, .12, lz + j * .8, .05, .22, .05, 'fblr', col=0x8a5f3a) for i in (1, -1) for j in (1, -1)]
    px, pz = -w * .43 * m, d / 2 + .3; M.pole(px, pz, .1, 2.5, .03, .03, 6, col=0xe4e4e0); M.tube([(px, 2.15, pz), (px, 2.65, pz)], [1.35, .04], 8, col=0xefe9da); pot(M, ax - 1.4, z + d / 2 + .6, 1.3); pot(M, ax + 1.4, z + d / 2 + .6, 1.3)
    [wall_lamp(F, q, 2.2) for q in (w * .32, w * .68)]; air_unit(M, ux + uw * .2, 6.45, z - 1.5, 1.6, .9, 1.1); solar(M, ux - uw * .15, 6.5, z + ud * .3, 7.3, z - ud * .6, 4)

def shopfront(M, F, y=0, h=3.7, bay=4.0, awn=None, signs=1, frame=0xd8d3c8, tint=.35, name=None):
    """ground floor of glass between piers, cornice, sign band"""
    n = max(1, round(F.L / bay)); b = F.L / n
    if M.lod: F.flat(0, F.L, y, y + h, code=STUCCO, col=frame, tint=tint); [F.flat(b * i + .2, b * (i + 1) - .2, y + .05, y + h - .75, .04, uv='shopB' if (i % 2) else 'shopA', seed=.3) for i in range(n)]
    else:
        F.flat(0, F.L, y + h - .7, y + h, code=STUCCO, col=frame, tint=tint)
        for i in range(n):
            t0, t1, top = b * i + .2, b * (i + 1) - .2, y + h - .7; P, q = F.P, M.quad; F.flat(t0, t1, y, top, -.28, uv='shopB' if i % 2 else 'shopA', seed=.3, ao=.92); k = dict(col=0x55585a); q(P(t0, y, 0), P(t0, y, -.28), P(t0, top, -.28), P(t0, top, 0), ao=(.8, .5, .5, .8), **k); q(P(t1, y, -.28), P(t1, y, 0), P(t1, top, 0), P(t1, top, -.28), ao=(.5, .8, .8, .5), **k); q(P(t0, top, -.28), P(t1, top, -.28), P(t1, top, 0), P(t0, top, 0), ao=.4, **k); F.block(t0, t1, y, y + .1, .06, -.28, code=PAVING, col=0xb7b3aa)
            dx = t0 + (t1 - t0) * (.17 if i % 2 else .83); F.block(dx - .5, dx + .5, y + .1, y + .14, .5, .06, col=0x3a3d40)
        for i in range(n + 1): c = min(max(b * i, .21), F.L - .21); F.block(c - .2, c + .2, y, y + h - .5, .12, col=frame, tint=tint, under=False); F.block(c - .26, c + .26, y, y + .5, .17, col=frame, tint=tint, under=False); F.block(c - .25, c + .25, y + h - .74, y + h - .5, .18, col=frame, tint=tint)
        F.mould(y + h - .28, [(0, 0), (.12, .03), (.12, .12), (.26, .15), (.26, .25), (0, .28)], ext=False, col=frame, tint=tint)
    if awn is not None: [awning(M, F, b * (i + .5), y + h - .72, b * .92, 1.25, awn) for i in range(n)]
    for i in range(signs): t = F.L * (i + .5) / signs; w = min(F.L / signs * .72, 6.0); sign(M, F, t, y + h - .68, w, min(.62, w / 4.2), .30, i, name); M.lod or [F.block(t + j * w * .33 - .02, t + j * w * .33 + .02, y + h + .12, y + h + .16, .7, .1, col=IRON) or F.block(t + j * w * .33 - .1, t + j * w * .33 + .1, y + h + .02, y + h + .14, .82, .6, col=IRON) or M.quad(F.P(t + j * w * .33 - .08, y + h + .015, .62), F.P(t + j * w * .33 + .08, y + h + .015, .62), F.P(t + j * w * .33 + .08, y + h + .015, .8), F.P(t + j * w * .33 - .08, y + h + .015, .8), uv='glow', seed=.4) for j in (-1, 0, 1)]

def shop(M, k, w, d=12, floors=2, style='stucco', top='flat', awn=0xb8342c, roof='red', diner=False):
    code, win = STY[style]; h = 3.7 + (floors - 1) * 2.95; S = rect(M, 0, 0, w, d); F = S[0][1]; col = SIDING if style == 'siding' else BASE[code]; shopfront(M, F, awn=awn)
    storeys(M, S[1:], 0, 1, 3.7, 4, code, lambda n, f, b, c: None if n != 'back' or b != 0 else ('roller', 2.6, 2.6, .05), col=col, eaves=False); F.flat(0, F.L, -2.6, 0, code=PANEL, col=0x8a867e, ao=.5)
    if floors > 1: storeys(M, S, 3.7, floors - 1, 2.95, 3.0, code, lambda n, f, b, c: win if n in ('front', 'back') or (b + f) % 3 == 1 else None, col=col, foot=False, head=.16 if style == 'brick' else 0, shutter=SHUT[k % 4] if style == 'stucco' else None)
    if top == 'flat':
        flat_roof(M, 0, 0, w, d, h, .9, plant=0 if floors < 3 else 1)
        if not M.lod: [f.mould(h - .55, [(0, 0), (.10, .04), (.10, .2), (.24, .26), (.24, .38), (.32, .42), (.32, .5), (0, .55)], col=STONE, tint=.3) for n, f in S if n != 'back']; n = round(w / .55); floors > 1 and [F.block(w * (i + .5) / n - .06, w * (i + .5) / n + .06, h - .56, h - .3, .19, .02, col=STONE, tint=.3) for i in range(n)]
    else: gable(M, 0, 0, w, d, h, 2.4, .5, roof, TILES, wall=code)
    if diner:
        M.box(0, -.3, d / 2 + 2.6, w * .95, .4, 3.2, 'flrt', code=PLANKS, col=0xa07d58)
        for i in range(3):
            X, Z = -w * .32 + w * .32 * i, d / 2 + 2.8; c = (0xd8462f, 0xe9e2cf, 0x2d6f86)[i]; M.tube([(X, 2.05, Z), (X, 2.65, Z)], [1.5, .04], 8, col=c); M.pole(X, Z, .1, 2.7, .03, .03, 6, col=0xe4e4e0)
            if not M.lod: M.tube([(X, 2.04, Z), (X, 2.6, Z)][::-1], [.04, 1.48], 8, col=c, ao=.5); M.pole(X, Z, .8, .84, .5, .5, 12, uv='slats', cap='se'); [chair(M, X + math.cos(a) * .82, .1, Z + math.sin(a) * .82, -a - math.pi / 2) for a in (.4, 1.9, 3.5, 5.0)]
        if not M.lod: rail(M, (-w * .47, d / 2 + 4.1), (-1.1, d / 2 + 4.1), .1, .9); rail(M, (1.1, d / 2 + 4.1), (w * .47, d / 2 + 4.1), .1, .9); [M.box(q, .1, d / 2 + 3.9, 1.3, .4, .34, uv='slats', col=0xb79a78) or leaves(M, q, .66, d / 2 + 3.9, .62, .26, .2, 9, 3) for q in (-w * .38, w * .38)]
    if M.lod: return
    if top == 'gable': dormer(M, 0, 1.7, h - .5 * 2.4 / (d / 2), d / 2 + .5, h + 2.4, 0, roof, TILES, code)
    if floors > 1: aircon(S[1][1], d * .3, 4.3); aircon(S[3][1], d * .6, 4.3); downpipe(F, .15, 3.8, h - .5); X = w / 2 - .55; M.box(X, 4.5, d / 2 + .6, .05, .05, 1.2, col=IRON); M.box(X, 4.05, d / 2 + .72, .08, .42, 1.1, 'fblrtu', col=0x2c2e30); G = Face(M, X + .045, d / 2 + 1.25, X + .045, d / 2 + .2); G.flat(0, 1.05, 4.09, 4.35, uv=signcell(), code=1); G = Face(M, X - .045, d / 2 + .2, X - .045, d / 2 + 1.25); G.flat(0, 1.05, 4.09, 4.35, uv=signcell(), code=1)
    if not diner: pot(M, -w / 2 + .5, d / 2 + .62, 1.1); X, Z = w * .22, d / 2 + 1.0; [M.quad(*(q if s > 0 else [q[1], q[0], q[3], q[2]]), uv='menu') for s in (1, -1) for q in [[(X - .3, .02, Z + s * .24), (X + .3, .02, Z + s * .24), (X + .3, .95, Z + s * .03), (X - .3, .95, Z + s * .03)]]]

def chair(M, x, y, z, yaw):
    o, c, s = M.o, M.cs, M.sn; M.at(x, y, z, yaw); [M.box(i * .19, 0, j * .19, .03, .44, .03, 'fblr', col=0x3b3e40) for i in (1, -1) for j in (1, -1)]; M.box(0, .44, 0, .44, .04, .44, 'fblrtu', uv='slats', col=0xd8c0a0); M.box(0, .62, -.21, .44, .24, .03, 'fblrt', uv='slats', col=0xd8c0a0); [M.box(i * .19, .44, -.21, .03, .42, .03, 'fblr', col=0x3b3e40) for i in (1, -1)]; M.o, M.cs, M.sn = o, c, s

def flats(M, k, w, d, floors, fh=2.95, style='apt', balc=True, pitched=False, shops=False, roof='brown'):
    code, win = STY[style]; h = floors * fh + (1 if shops else 0); y0 = 3.95 if shops else 0; up = floors - 1 if shops else floors; S = rect(M, 0, 0, w, d); F = S[0][1]; nb = round(w / 3.3); bw = w / nb
    if shops: shopfront(M, F, h=3.95, signs=max(1, int(w // 8))); storeys(M, S[1:], 0, 1, 3.95, 4, code, lambda n, f, b, c: ('roller', 2.6, 2.6, .05) if n == 'back' and b % 2 == 0 else None, eaves=False); F.flat(0, w, -2.6, 0, code=PANEL, col=0x8a867e, ao=.5)
    def pick(n, f, b, m):
        if n in ('left', 'right'): return win if b % 2 == 0 or style == 'panel' else None
        if n == 'front' and not shops and f == 0 and b in (nb // 2, (nb - 1) // 2): return None
        if balc and b % 2 == 0 and (f or shops): return 'balcony'
        return ('blind' if (f * 5 + b * 3) % 3 == 0 else win)
    storeys(M, S, y0, up, fh, 3.3, code, pick, foot=not shops)
    if pitched: gable(M, 0, 0, w, d, h, 3, .5, roof, TILES, wall=code)
    else: flat_roof(M, 0, 0, w, d, h)
    if balc:
        for b in range(0, nb, 2):
            for f in range(0 if shops else 1, up): balcony(M, F, (b + .5) * bw, y0 + f * fh, bw * .92, 1.35, 'glass' if b % 4 == 0 else 'bars')
    if not shops:
        t = w / 2
        if M.lod: F.flat(t - 1.3, t + 1.3, .1, 2.5, .05, uv='entrance', seed=.3); F.block(t - 2.1, t + 2.1, 2.62, 2.82, 1.7, col=0xd9d6ce)
        else:
            F.block(t - 1.6, t + 1.6, 0, 2.6, .14, col=0x6d7376, under=False); [F.flat(t + i * .74 - .68, t + i * .74 + .68, .12, 2.5, .15, uv='entrance', seed=.3) for i in (1, -1)]; F.block(t - 2.1, t + 2.1, 2.62, 2.84, 1.8, col=0xd9d6ce); F.block(t - 2.14, t + 2.14, 2.7, 2.78, 1.86, uv='metal', col=0x9da3a6); steps(M, 0, d / 2, 4.4, 2, 2.0)
            for i in (1, -1): M.pole(i * 1.95, d / 2 + 1.6, 0, 2.62, .07, .07, 8, uv='metal', col=0xb9bec0); pot(M, i * 2.5, d / 2 + 1.2, 1.4)
            F.flat(t - .3, t + .3, 2.605, 2.615, 1.0, uv='glow', seed=.4)
    if M.lod: return
    for f in range(1, up): [q.mould(y0 + f * fh - .1, [(0, 0), (.06, .02), (.06, .17), (0, .2)], col=WHITE, tint=.75) for n, q in S if style != 'chalet']
    if style == 'apt': [aircon(F, (b + .5) * bw + .98, y0 + f * fh + .25) for f in range(up) for b in range(1, nb, 2) if (f * 5 + b * 3) % 4 and (f or shops) and bw > 3]; downpipe(F, .2, 0 if not shops else 4, h - .2); downpipe(F, w - .2, 0 if not shops else 4, h - .2)
    if style == 'panel':  # prefabricated slabs: open joints between them
        for n, q in S: m = max(1, round(q.L / 3.3)); [q.flat(q.L * i / m - .025, q.L * i / m + .025, .3, h - .1, .012, uv='dark', ao=.7) for i in range(1, m)]
    if not pitched: tank(M, w * .3, h, -d * .28); tank(M, w * .41, h, -d * .28, .85); dish(M, -w * .38, h, d / 2 - .8)

def office(M, k, w, d, floors, fh):
    h = floors * fh; S = rect(M, 0, 0, w, d); F = S[0][1]
    for n, q in S:
        m = round(q.L / 7.2); q.flat(0, q.L, fh, h, code=FACADE['ribbon'], uv=[(0, 0), (m / 64, 0), (m / 64, (floors - 1) / 64), (0, (floors - 1) / 64)], tint=0); q.flat(0, q.L, -2.6, 0, code=PANEL, col=0x8a867e, ao=.5)
        if n == 'front': q.flat(0, q.L, 0, fh, code=FACADE['glassB'], uv=[(0, 0), (10 / 64, 0), (10 / 64, 1 / 64), (0, 1 / 64)], ao=.8)
        else: q.flat(0, q.L, 0, fh, code=PANEL, col=BASE[PANEL], ao=(.75, .75, 1, 1))
        if not M.lod:
            for f in range(1, floors): q.mould(f * fh - .12, [(0, 0), (.32, .02), (.32, .10), (0, .22)], uv='metal', col=0xc9cdcf)  # sun blades over every band of windows
            for i in range(m * 2 + 1): t = min(max(q.L * i / m / 2, .14), q.L - .14); q.block(t - .14, t + .14, 0, h, .16, code=PANEL, col=BASE[PANEL], under=False, tint=.4)
    flat_roof(M, 0, 0, w, d, h, .9); t = w / 2; F.block(t - 3, t + 3, 3.0, 3.3, 2.4, uv='metal', col=0x6d7376); F.flat(t - 1.35, t + 1.35, .05, 2.95, .2, uv='entrance', seed=.3)
    if M.lod: return
    [M.pole(i * 2.7, d / 2 + 2.2, 0, 3.0, .09, .09, 8, uv='metal', col=0xb9bec0) or M.box(i * 4.2, 0, d / 2 + 1.0, 2.0, .5, .8, code=PANEL, col=0xb0aca2) or leaves(M, i * 4.2, .72, d / 2 + 1.0, .95, .35, .38, 9, 3) for i in (1, -1)]; steps(M, 0, d / 2, 6, 1, 2.4); sign(M, F, t, 3.42, 4.2, .9, .4); [tank(M, w * .36, h, i * d * .26, .8) for i in (1, -1)]

def store(M, k, w, d, h, glass, col):
    S = rect(M, 0, 0, w, d); F = S[0][1]; n = round(w * .72 / 4); a, b = w * .14, w * .86
    for nme, q in S:
        q.flat(0, q.L, -2.6, 0, code=PANEL, col=0x8a867e, ao=.5); q.flat(0, q.L, 0, h, code=PANEL, col=BASE[PANEL], tint=.6, ao=(.75, .75, 1, 1))
        if not M.lod: m = round(q.L / 5); [q.block(q.L * i / m - .05, q.L * i / m + .05, 0, h, .06, uv='metal', col=0x9da3a6, under=False, top=False) for i in range(m + 1)]; q.block(0, q.L, 0, .5, .09, code=PANEL, col=0x7d7a74, under=False)
        if nme == 'back': [q.block(q.L * i - 2, q.L * i + 2, 0, 3.4, .05, uv='roller') for i in (.2, .5, .8)]
    F.block(a - .3, b + .3, 0, h * .95, .22, uv='metal', col=0x59626b, under=False); F.flat(a, b, h * .47, h * .93, .235, code=FACADE[glass], uv=[(0, 0), (n * 2 / 64, 0), (n * 2 / 64, 1 / 64), (0, 1 / 64)]); [F.flat(a + (b - a) * i / n + .06, a + (b - a) * (i + 1) / n - .06, .05, h * .44, .235, uv='shopA' if i % 2 else 'shopB', seed=.3) for i in range(n)]
    flat_roof(M, 0, 0, w, d, h, 1.1); M.box(0, h * .5 - .35, d / 2 + 1.5, w * .8, .7, 3, 'flrtu', col=col); M.box(w * .28, 0, d / 2 + .7, 4.5, h + 3, 1.4, 'fblrt', col=col); G = Face(M, w * .28 - 2.25, d / 2 + 1.4, w * .28 + 2.25, d / 2 + 1.4); sign(M, G, 2.25, h + .8, 4.1, 1.03, .06)
    if M.lod: return
    G = Face(M, -w * .4, d / 2 + 3, w * .4, d / 2 + 3); sign(M, G, w * .28, h * .5 - .24, 4.6, .5, .06); G.block(0, w * .8, h * .5 - .41, h * .5 - .33, .04, uv='metal', col=0xd3d6d8); G.block(0, w * .8, h * .5 + .3, h * .5 + .38, .04, uv='metal', col=0xd3d6d8)
    for i in range(6): X = -w * .36 + w * .72 * i / 5; M.pole(X, d / 2 + 2.7, 0, h * .5 - .35, .12, .12, 10, uv='metal', col=0xb9bec0); M.pole(X, d / 2 + 2.7, 0, .5, .17, .17, 10, col=0xd8a21c)
    [M.quad((X - .6, h * .5 - .36, d / 2 + 1.1), (X + .6, h * .5 - .36, d / 2 + 1.1), (X + .6, h * .5 - .36, d / 2 + 1.5), (X - .6, h * .5 - .36, d / 2 + 1.5), uv='glow', seed=.4, nrm=(0, -1, 0)) for X in [(-.36 + .12 * i) * w for i in range(7)]]
    for i in range(5): trolley(M, -w * .3 + i * .3, d / 2 + 2.0)
    [air_unit(M, w * q, h, -d * .3, 3.0, 1.7, 2.0) for q in (-.02, .1, .4)]

def trolley(M, x, z): [M.box(x, y, z, .5, .02, .85, 'fblrtu', uv='metal', col=0xc3c7c9) for y in (.28, .95)]; [M.box(x + i * .24, .28, z + j * .4, .025, .7, .025, 'fblr', uv='metal', col=0xc3c7c9) for i in (1, -1) for j in (1, -1)]; [M.box(x + i * .245, .5, z, .008, .3, .8, 'lr', uv='vent', col=0xd3d6d8) for i in (1, -1)]; M.box(x, .98, z - .46, .5, .05, .05, 'fblrtu', col=0xc33a2e)

def shed(M, k, w, d, h, rise, signb=False, off=False, roof='grey'):
    S = rect(M, 0, 0, w, d)
    for n, q in S:
        q.flat(0, q.L, -2.6, 0, code=PANEL, col=0x8a867e, ao=.5); q.flat(0, q.L, 0, h, code=STEEL, col=BASE[STEEL], tint=1, ao=(.72, .72, .95, .95))
        if n in ('front', 'back'): m = round(q.L / 5); [q.flat(q.L * (i + .5) / m - 2, q.L * (i + .5) / m + 2, h * .66, h * .90, .05, uv='industrial', seed=1 + (i * 7) % 23) for i in range(m)]; g = [i for i in range(m) if i % 2 == 0]; [q.block(q.L * (i + .5) / m - 1.9, q.L * (i + .5) / m + 1.9, 0, 4.1 if h > 7 else 3.6, .08, col=0xd8a21c, under=False, top=not M.lod) or q.flat(q.L * (i + .5) / m - 1.75, q.L * (i + .5) / m + 1.75, .02, 3.95 if h > 7 else 3.45, .09, uv='roller') for i in g]
        else: m = round(q.L / 5)
        if not M.lod: q.block(0, q.L, 0, .9, .10, code=PANEL, col=0x9a968c, under=False); m = round(q.L / 5); [q.block(t - .1, t + .1, 0, h, .12, uv='metal', col=0x7f868a, under=False) for t in [min(max(q.L * i / m, .1), q.L - .1) for i in range(m + 1)]]
    gable(M, 0, 0, w, d, h, rise, .3, roof, STEEL, wall=STEEL); F = S[0][1]
    if off: O = rect(M, -w * .32, d / 2 + 2.4, w * .3, 5); storeys(M, [q for q in O if q[0] != 'back'], 0, 2, 3, 3, STUCCO, lambda n, f, b, c: None if n == 'front' and f == 0 and b == 0 else 'office', tint=.2); flat_roof(M, -w * .32, d / 2 + 2.4, w * .3, 5, 6, .4, plant=0); door(M, O[0][1], w * .3 / round(w * .1) / 2, .1, uv='entrance', w=1.3, h=2.3, lamp=False) if M.lod else O[0][1].flat(.6, 2.0, .05, 2.4, .04, uv='entrance', seed=.3)
    if signb: sign(M, F, w * .62, h * .72 - .2, w * .3, w * .3 / 4.1, .2)
    if M.lod: return
    [M.pole(-w * .4 + i * w * .26, d / 2 + 1.0, 0, 1.0, .09, .09, 8, col=0xe0b73a, cap='e') or M.pole(-w * .4 + i * w * .26, d / 2 + 1.0, .62, .8, .093, .093, 8, uv='dark') for i in range(1, 4)]
    for i in range(3): X = -w * .3 + i * w * .3; M.tube([(X, h + rise * .8, 0), (X, h + rise + .35, 0), (X, h + rise + .4, 0), (X, h + rise + .7, 0)], [.42, .42, .62, .1], 10, uv='metal', col=0xaab0b3)
    [wall_lamp(F, w * q, h * .62) for q in (.2, .5, .8)]; [downpipe(S[2][1], w * q, 0, h - .1) for q in (.02, .5, .98)]; [downpipe(F, w * q, 0, h - .1) for q in (.01, .99)]
    for i in range(3): M.box(w * .30 + (i % 2) * .08, .0 + i * .16, d / 2 + 1.5, 1.2, .14, 1.0, 'fblrt', uv='slats', col=0xd2b48c)
    M.box(w * .42, 0, d / 2 + 1.0, 1.8, 1.25, 1.1, 'fblr', uv='metal', col=0x3f6b4a); M.box(w * .42, 1.25, d / 2 + 1.0, 1.86, .1, 1.16, 'fblrtu', uv='metal', col=0x2c3a30)

def factory(M, k, w=34, d=24):
    W = w * .76; X = -w * .12; S = rect(M, X, 0, W, d); sw = W / 3
    for n, q in S: q.flat(0, q.L, -2.6, 0, code=PANEL, col=0x8a867e, ao=.5); q.flat(0, q.L, 0, 3.4, code=BRICK, col=BASE[BRICK], tint=.6, ao=(.7, .7, 1, 1)); q.flat(0, q.L, 3.4, 8, code=STEEL, col=BASE[STEEL], tint=1); m = round(q.L / 5); [q.flat(q.L * (i + .5) / m - 2.1, q.L * (i + .5) / m + 2.1, 4.6, 7.4, .05, uv='industrial', seed=1 + i % 23) for i in range(m)]; n == 'front' and [q.block(q.L * (i + .5) / m - 1.8, q.L * (i + .5) / m + 1.8, 0, 3.3, .07, uv='roller', top=False, under=False) for i in (1, 4)]; M.lod or (q.mould(3.3, [(0, 0), (.1, .03), (.1, .15), (0, .2)], col=STONE), [q.block(t - .12, t + .12, 0, 8, .14, uv='metal', col=0x7f868a, under=False) for t in [min(max(q.L * i / m, .12), q.L - .12) for i in range(m + 1)]])
    for i in range(3):
        a, b = -w * .5 + i * sw, -w * .5 + (i + 1) * sw; M.quad((a, 8, d / 2), (b, 11, d / 2), (b, 11, -d / 2), (a, 8, -d / 2), code=STEEL, col=ROOF['grey']); q = Face(M, b, d / 2, b, -d / 2); q.flat(0, d, 8, 11, code=STEEL, col=ROOF['grey']); [q.flat(d * j / 5 + .1, d * (j + 1) / 5 - .1, 8.4, 10.7, .04, uv='industrial', seed=2 + j) for j in range(5)]; M.tri((a, 8, d / 2), (b, 8, d / 2), (b, 11, d / 2), code=STEEL, col=BASE[STEEL], tint=1); M.tri((b, 8, -d / 2), (a, 8, -d / 2), (b, 11, -d / 2), code=STEEL, col=BASE[STEEL], tint=1)
    n = 9 if M.lod else 20
    for Z in (-d * .26, d * .14):
        M.tube([(w * .37, -2.6, Z), (w * .37, 12, Z), (w * .37, 13.6, Z)], [3, 3, .3], n, uv='metal', col=0xc9cccd, ao=(.6, 1, 1))
        if not M.lod: [M.tube([(w * .37, y, Z), (w * .37, y + .14, Z)], [3.05, 3.05], n, uv='metal', col=0xaeb3b6) for y in (2.5, 5, 7.5, 10)]; [M.box(w * .37 + i * .25, .3, Z + 3.12, .05, 12, .05, 'flr', col=ZINC) for i in (1, -1)]; [M.box(w * .37, .5 + j * .5, Z + 3.12, .5, .04, .04, 'ftu', col=ZINC) for j in range(24)]
    M.tube([(w * .2, 6, -d * .36), (w * .2, 20, -d * .36)], [.95, .62], 7 if M.lod else 14, code=0, uv='paint', col=0xa8735c); M.tube([(w * .2, 18.3, -d * .36), (w * .2, 19.3, -d * .36)], [.74, .72], 7 if M.lod else 14, col=0xc23b2c)
    if M.lod: return
    M.tube([(w * .24, 9, d * .3), (w * .24, 12.5, d * .3), (w * .37, 13.3, d * .14)], [.3, .3, .3], 10, uv='metal', col=0xb9bec0); M.tube([(w * .16, 7.2, -d * .05), (w * .37 - 2.9, 7.2, -d * .05)], [.22, .22], 8, uv='metal', col=0xb9bec0); [air_unit(M, -w * .4 + i * sw, 8.9 + .2, d * .2 - i * 2, 1.4, 1.0, 1.2) for i in range(1, 3)]; rail(M, (w * .27, d / 2 - .3), (w * .48, d / 2 - .3), 0, 1.1, .4, 0xe0b73a); [M.pole(w * .28 + i * .7, d * .44, 0, .9, .28, .28, 12, col=(0x2f5f8a, 0xa03a2a, 0x2f5f8a)[i], cap='e') for i in range(3)]

def tower(M, k, w, d, floors, glass='glassA', fins=True, crown=0xc9ced2, step=0):
    fh = 3.6; P = rect(M, 0, 0, w + 3, d + 3); low = round(floors * step) if step else floors
    for n, q in P: q.flat(0, q.L, -2.6, 0, code=PANEL, col=0x8a867e, ao=.5); n == 'back' and q.flat(0, q.L, 0, 5, code=PANEL, col=BASE[PANEL]); n != 'back' and shopfront(M, q, h=5, bay=5, signs=0, frame=0xc9c6be, tint=.2)
    flat_roof(M, 0, 0, w + 3, d + 3, 5, .5, plant=0)
    def shaft(w, d, y, n, lod):
        for _, q in rect(M, 0, 0, w, d):
            m = max(1, round(q.L / 1.8 / 2)); q.flat(0, q.L, y, y + n * fh, code=FACADE[glass], uv=[(0, 0), (m / 64, 0), (m / 64, n / 64), (0, n / 64)], ao=(.85, .85, 1, 1), tint=0)
            for t in (0, q.L): q.block(max(t - .3, 0), min(t + .3, q.L), y, y + n * fh, .22, uv='metal', col=crown, top=False, under=False, ends=not lod)
            if lod: continue
            if fins: [q.block(q.L * i / m - .07, q.L * i / m + .07, y, y + n * fh, .30, uv='metal', col=crown, top=False, under=False) for i in range(1, m)]
            [q.mould(y + f * fh - .1, [(0, 0), (.14, .02), (.14, .16), (0, .2)], ext=False, uv='metal', col=crown) for f in range(1, n)] if glass == 'ribbon' or not fins else [q.mould(y + f * fh - .1, [(0, 0), (.36, .02), (.36, .3), (0, .34)], ext=False, uv='metal', col=crown) for f in range(5, n, 5)]
    shaft(w, d, 5, low, M.lod); top = 5 + low * fh; flat_roof(M, 0, 0, w, d, top, 1.2, crown, .2, 0 if step else 1)
    if step: shaft(w * .68, d * .68, top, floors - low, M.lod); top += (floors - low) * fh; flat_roof(M, 0, 0, w * .68, d * .68, top, 1.2, crown, .2)
    F = P[0][1]; t = F.L / 2; F.block(t - 4, t + 4, 3.7, 4.0, 2.6, uv='metal', col=0x59626b); sign(M, F, t, 4.05, 3.6, .85, .35)
    M.tube([(w * .12, top, 0), (w * .12, top + 5, 0), (w * .12, top + 9, 0)], [.16, .1, .04], 6, uv='metal', col=0x8a9094)
    if M.lod: return
    [F.block(t + i * 3.6 - .15, t + i * 3.6 + .15, 0, 3.7, 2.4, 2.1, uv='metal', col=0xb9bec0, under=False) for i in (1, -1)]; q = .68 if step else 1; rail(M, (-w * q / 2 + .4, d * q / 2 - .4), (w * q / 2 - .4, d * q / 2 - .4), top + 1.2, .9, .8, 0x8a9094)
    for i in range(3): air_unit(M, w * q * (-.05 + .16 * i), top, -d * q * .34, 2.6, 2.0, 1.8)
    [M.box(i * (w / 2 + .75), 5, j * (d / 2 + .75), 1.0, .5, 1.0, code=PANEL, col=0xb0aca2) or leaves(M, i * (w / 2 + .75), 5.75, j * (d / 2 + .75), .6, .5, .6) for i in (1, -1) for j in (1, -1)]

def fuel(M, k, accent, roofc):
    w, d = 30, 24; K = rect(M, 3, -d / 2 + 4, 15, 8); shopfront(M, K[0][1], h=3.8, bay=3.75, signs=1, frame=0xe8e6e0, tint=0, name='orbit'); storeys(M, K[1:], 0, 1, 3.8, 3.75, STUCCO, lambda n, f, b, c: 'slim' if n == 'right' else None, tint=0); flat_roof(M, 3, -d / 2 + 4, 15.2, 8.2, 3.8, .9, accent, 0, 0)
    M.quad((-w / 2, .05, d / 2), (w / 2, .05, d / 2), (w / 2, .05, -d / 2 + .2), (-w / 2, .05, -d / 2 + .2), code=PANEL, col=0x6a6b6c); [q.flat(0, q.L, -2.6, .05, code=PANEL, col=0x77756f, ao=.6) for _, q in rect(M, 0, 0, w, d)]
    cz = 4.5; M.box(-1, 4.7, cz, 20, .95, 11, 'fblrtu', col=roofc, ao=(1, 1)); M.box(-1, 4.95, cz, 20.2, .42, 11.2, 'fblr', col=accent, ao=(1, 1)); G = Face(M, -11.1, cz + 5.6, 9.1, cz + 5.6); sign(M, G, 10.1, 4.92, 1.9, .46, .05, name='orbit')
    for X in (-6, -1, 4):
        for Z in (cz - 3, cz, cz + 3): M.quad((X - .7, 4.69, Z - .7), (X + .7, 4.69, Z - .7), (X + .7, 4.69, Z + .7), (X - .7, 4.69, Z + .7), uv='glow', seed=.4)
        M.box(X, 0, cz, 1.3, .2, 6.4, code=PAVING, col=0xc9c7c0)
        for Z in (cz - 1.7, cz + 1.7):
            M.box(X, .2, Z, .55, 1.55, .95, uv='metal', col=0xe4e6e6); M.box(X, 1.75, Z, .6, .42, 1.0, 'fblrtu', col=accent)
            if M.lod: continue
            for i in (1, -1):
                q = Face(M, X + i * .275, Z + i * .4, X + i * .275, Z - i * .4); q.flat(.08, .72, 1.12, 1.66, .01, uv='dark'); q.flat(.14, .66, 1.36, 1.6, .014, uv='timetable', col=0xd8f0e0); q.block(.02, .14, .62, 1.0, .1, uv='dark'); q.block(.66, .78, .62, 1.0, .1, uv='dark')
                for e in (.08, .72): p = q.P(e, 1.0, .06); M.tube([p, q.P(e, .3, .28), q.P(e, .28, .16), q.P(e, 1.3, .02)], [.018] * 4, 5, uv='dark')
        if not M.lod: [M.pole(X + i * .55, cz + j * 3.05, .2, 1.0, .06, .06, 8, col=0xe0b73a, cap='e') for i in (1, -1) for j in (1, -1)]; M.box(X, .2, cz, .4, .8, .4, col=0x3f6b4a)
    [M.box(X, 0, Z, .4, 4.7, .4, 'fblr', uv='metal', col=0xe9ebec) or (M.lod or M.box(X, 0, Z, .56, 1.0, .56, 'fblrt', col=accent)) for X in (-8, 6) for Z in (cz - 3, cz + 3)]
    M.box(w / 2 - 2, 0, d / 2 - 1.5, 2.3, 7, .5, 'fblrt', col=accent); q = Face(M, w / 2 - 3.15, d / 2 - 1.25, w / 2 - .85, d / 2 - 1.25); sign(M, q, 1.15, 5.95, 2.0, .5, .05, name='orbit'); [q.flat(.2, 2.1, 2.2 + i * .95, 2.95 + i * .95, .02, uv='dark') or q.flat(1.2, 2.0, 2.35 + i * .95, 2.8 + i * .95, .03, uv='glow', col=(0xff5a30, 0xffc040, 0x70ff90)[i], seed=.3) for i in range(3)]
    if not M.lod: [M.box(-w / 2 + 3 + i * .9, .05, -d / 2 + 6, .7, 1.5, .6, uv='metal', col=c) for i, c in enumerate((0x3f6b8a, 0xb4b8ba))]; air_unit(M, 5, 3.85, -d / 2 + 3, 2.0, 1.1, 1.4); [M.box(-5.6 + i * .5, .05, -d / 2 + 8.6, .42, .9 + .2 * (i % 2), .42, uv='slats') for i in range(3)]

def barn(M, k, roof):
    S = rect(M, 0, 0, 15, 20); storeys(M, S, 0, 1, 4.6, 5, PLANKS, lambda n, f, b, c: ('chalet', 1.0, 1.1, 2.2) if n in ('left', 'right') and b % 2 else None, sill=0xefebe0); gable(M, 0, 0, 15, 20, 4.6, 4.8, .5, roof, STEEL, 'z', PLANKS); F = S[0][1]; F.block(5.2, 9.8, 0, 3.9, .08, uv='slats', col=0xc9a586 if roof == 'grey' else 0xb0604a, under=False); F.flat(6.4, 8.6, 6, 7.8, .05, uv='slats', col=0xf0ece2)
    if M.lod: return
    for a, b, c, e in ((5.2, 9.8, 0, .16), (5.2, 9.8, 3.76, 3.92), (5.2, 9.8, 1.9, 2.04), (5.2, 5.36, 0, 3.9), (7.42, 7.58, 0, 3.9), (9.64, 9.8, 0, 3.9)): F.block(a, b, c, e, .13, .08, col=0xefebe0)
    F.block(4.6, 10.4, 3.95, 4.05, .16, uv='metal', col=0x6d7376); [F.block(6.25 + i * 2.3, 6.4 + i * 2.3, 5.9, 7.9, .1, col=0xefebe0) for i in (0, 1)]; wall_lamp(F, 7.5, 5.1); [M.pole(9 - i * 1.3, 10.9, 0, 1.2, .6, .6, 14, uv='slats', col=0xe6cf86, cap='e') for i in range(2)] and None

H = 'house'
KIT = {
    'houseA': lambda M: house(M, 0, 9.4, 9, garage=3.8), 'houseB': lambda M: house(M, 1, 11, 9.5, style='brick', roof='dark', slate=True, rise=2.8, porch=True), 'houseC': lambda M: house(M, 2, 9.6, 10.4, shape='hip', roof='sand', balc=True), 'houseD': lambda M: house(M, 3, 13, 8.8, 1, style='siding', roof='slate', slate=True, rise=2.6, porch=True),
    'houseE': lambda M: house(M, 1, 8.4, 11, shape='front', roof='brown', rise=3.4), 'town1': lambda M: house(M, 2, 7, 11, 3, style='brick', roof='dark', slate=True, over=.2), 'town2': lambda M: house(M, 3, 7.4, 11, 3, shape='front', over=.2, chim=False, balc=True),
    'villaA': lambda M: villa(M, 0, 17, 11, 0x9a7050), 'villaB': lambda M: villa(M, 1, 20, 12, 0x8a8f91, -1), 'villaC': lambda M: villa(M, 2, 14.5, 10, 0xb98a58),
    'chaletA': lambda M: house(M, 0, 10.5, 10, style='chalet', roof='brown', rise=3.6, over=1.25, shape='front', balc=True), 'chaletB': lambda M: house(M, 1, 13, 10.5, style='chalet', roof='dark', slate=True, rise=3.4, over=1.1, balc=True), 'chaletC': lambda M: house(M, 2, 9, 9, 1, style='chalet', roof='green', slate=True, rise=3.2, over=.9, porch=True),
    'lodgeA': lambda M: house(M, 3, 12, 9.6, roof='brown', rise=3.8, over=1, balc=True, garage=4), 'lodgeB': lambda M: house(M, 0, 9, 11, shape='front', roof='dark', slate=True, rise=4, over=.9),
    'shopA': lambda M: shop(M, 0, 8), 'shopB': lambda M: shop(M, 1, 12, floors=3, style='brick', awn=0x2f5f4a), 'shopC': lambda M: shop(M, 2, 8, floors=1, style='siding', awn=0x2d5b86), 'shopD': lambda M: shop(M, 3, 10, top='gable', awn=0xd98e2b), 'shopD__forest': lambda M: shop(M, 3, 10, style='chalet', top='gable', awn=0xd98e2b),
    'dinerA': lambda M: shop(M, 4, 14, 11, 1, awn=0xc9b48a, diner=True), 'dinerB': lambda M: shop(M, 5, 12, 12, 2, 'brick', 'gable', 0x7a2430, diner=True), 'whA': lambda M: shed(M, 0, 30, 20, 7.5, 1.8, True, True), 'whB': lambda M: shed(M, 1, 22, 26, 6.5, 1.8, roof='slate'), 'factory': lambda M: factory(M, 0),
    'fuelA': lambda M: fuel(M, 0, 0xe0392b, 0xf2f3f3), 'fuelB': lambda M: fuel(M, 1, 0x1f8a5b, 0xf2f3f3), 'aptA': lambda M: flats(M, 0, 20, 13, 5), 'aptB': lambda M: flats(M, 1, 24, 14, 7, shops=True), 'aptA__forest': lambda M: flats(M, 0, 20, 13, 4, pitched=True), 'aptB__forest': lambda M: flats(M, 1, 24, 14, 4, shops=True, pitched=True), 'aptC': lambda M: flats(M, 2, 16.5, 16, 9, style='panel', balc=False),
    'officeA': lambda M: office(M, 0, 24, 16, 6, 3.5), 'storeA': lambda M: store(M, 0, 38, 24, 8, 'glassA', 0xc33a2e), 'storeB': lambda M: store(M, 1, 30, 22, 7, 'glassB', 0x1f5fa8), 'storeB__forest': lambda M: store(M, 1, 30, 22, 7, 'glassB', 0x2d6a45),
    'towerA': lambda M: tower(M, 0, 25, 25, 20), 'towerB': lambda M: tower(M, 1, 29, 22, 15, 'glassB', crown=0x6a655c, step=.7), 'towerC': lambda M: tower(M, 2, 21.6, 21.6, 27, step=.62), 'towerD': lambda M: tower(M, 3, 32, 18, 12, 'ribbon', False), 'barnA': lambda M: barn(M, 0, 'red'), 'barnB': lambda M: barn(M, 1, 'grey'),
}
