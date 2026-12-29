# The trim sheet of the city kit: windows, doors, shopfronts, shutters, glass facades, metal
# and paint, shop signs, and a swatch of every wall.
#
#   python tools/blender/city_kit/ck_textures.py
#
# Writes assets-src/city/trim_{color,normal,orm}.png, 2048 x 2048. Colour carries in alpha how
# much light a place lets through (1 clear glass, 0.7 a drawn curtain, 0 wall). Close walls do
# not come from here: the game lays its scans over them (src/render/scenery/trimKit.js); the
# swatches stand in where the scans are not loaded. All names are invented.
import glob, math, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); SCANS, OUT = os.path.join(ROOT, 'assets-src', 'scans'), os.path.join(ROOT, 'assets-src', 'city')
SIZE = 2048
# x, y, width, height from the top left
CELLS = {'shopA': (0, 256, 512, 512), 'shopB': (512, 256, 512, 512), 'door': (1024, 256, 256, 512), 'entrance': (1280, 256, 256, 512), 'garage': (1536, 256, 512, 512),
    'win': (0, 768, 256, 384), 'winBlind': (256, 768, 256, 384), 'sash': (512, 768, 256, 384), 'balcony': (768, 768, 256, 384), 'office': (1024, 768, 256, 384), 'chalet': (1280, 768, 256, 384), 'wide': (1536, 768, 512, 384),
    'glassA': (0, 1152, 256, 384), 'glassB': (256, 1152, 256, 384), 'ribbon': (512, 1152, 512, 384), 'industrial': (1024, 1152, 512, 384), 'roller': (1536, 1152, 512, 384),
    'aircon': (0, 1536, 256, 192), 'vent': (256, 1536, 128, 128), 'glow': (384, 1536, 64, 64), 'dark': (448, 1536, 64, 64), 'paint': (512, 1536, 256, 256), 'metal': (768, 1536, 256, 256), 'slats': (1024, 1536, 256, 256), 'poster': (1280, 1536, 160, 256), 'timetable': (1440, 1536, 96, 192), 'solar': (1536, 1536, 256, 256), 'hedge': (1792, 1536, 256, 256), 'menu': (256, 1664, 128, 128), 'lens': (384, 1600, 128, 64), 'orbit': (0, 1728, 256, 64), 'shutter': (384, 1664, 128, 128)}
SWATCH = [('Plaster001', '#e4e2dd'), ('Bricks097', '#c3a596'), ('Concrete031', '#d3d3cf'), ('CorrugatedSteel005', '#cfd3d5'), ('Planks021', '#a37d55'), ('RoofingTiles006', '#c9c4c0'), ('RoofingTiles003', '#b4b7ba'), ('PavingStones070', '#d0ccc4')]
SIGNS = ['BAKERY', 'NOODLE BAR', 'PIZZERIA', 'FLORIST', 'BOOKS', 'PHARMACY', 'HAIR STUDIO', 'SUSHI KAI', 'SURF SHOP', 'CYCLES', 'MINI MART', 'OPTICIAN', 'TAVERNA', 'COFFEE', 'HARDWARE', 'TOY BOX', 'LAUNDRY', 'RECORDS', 'GALLERY', 'TAILOR', 'DINER', 'GELATO', 'SEAFOOD', 'HOTEL', 'PET CORNER', 'SHOES', 'TRAVEL', 'CINEMA', 'GREEN PARK', 'PALM COURT', 'LAKE VIEW', 'SUNRISE']
hexc = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)], np.float32)

def noise(h, w, cell, seed):
    r = np.random.default_rng(seed); a = r.random((max(2, h // cell + 1), max(2, w // cell + 1))).astype(np.float32); return np.asarray(Image.fromarray(a).resize((w, h), Image.BICUBIC))

class Cell:
    """painted at twice its size"""
    def __init__(s, name, base='#cfccc5', rough=.85):
        s.x, s.y, s.w, s.h = CELLS[name]; W, H = s.w * 2, s.h * 2; s.c = np.ones((H, W, 3), np.float32) * hexc(base); s.a, s.m = np.zeros((H, W), np.float32), np.zeros((H, W), np.float32); s.z, s.r = np.full((H, W), .5, np.float32), np.full((H, W), rough, np.float32); s.R = np.random.default_rng(sum(map(ord, name))); s.seed = sum(map(ord, name))
    def box(s, x0, y0, x1, y1, col=None, z=None, r=None, m=None, a=None, k=1.0):  # in pixels of the sheet
        q = (slice(max(0, round(y0 * 2)), max(0, round(y1 * 2))), slice(max(0, round(x0 * 2)), max(0, round(x1 * 2))))
        if col is not None: s.c[q] = (hexc(col) if isinstance(col, str) else np.array(col, np.float32)) * k
        for t, v in ((s.z, z), (s.r, r), (s.m, m), (s.a, a)):
            if v is not None: t[q] = v
        return q
    def frame(s, x0, y0, x1, y1, t, col, z=.8, r=.5): s.box(x0, y0, x1, y0 + t, col, z, r, 0, 0); s.box(x0, y1 - t, x1, y1, col, z, r, 0, 0); s.box(x0, y0, x0 + t, y1, col, z, r, 0, 0); s.box(x1 - t, y0, x1, y1, col, z, r, 0, 0)
    # a pane with a dim room behind it; curtain: share of the width drawn on each side; blind: share of the height
    def pane(s, x0, y0, x1, y1, curtain=0, blind=0, tone=1.0, cloth='#cfc8b8', z=.2):
        q = s.box(x0, y0, x1, y1, None, z, .05, 0, 1.0); H, W = s.c[q].shape[:2]; y, x = np.mgrid[0:H, 0:W].astype(np.float32); y /= H; x /= W; n = noise(H, W, 44, s.seed + int(x0 * 7 + y0)); base = np.array([.125, .140, .152], np.float32) * tone
        c = base * (1.15 - .55 * y + .5 * (n - .5))[..., None]; c += np.array([.10, .082, .055]) * np.clip(1 - ((x - .72) ** 2 * 9 + (y - .35) ** 2 * 14), 0, 1)[..., None]  # a lamp far inside
        c[int(H * .80):] *= .62; s.c[q] = c
        if curtain:
            f = .5 + .5 * np.sin(x * W / 11 + 2.2 * np.sin(x * 31)); edge = curtain * (1 + .10 * np.sin(y * 5)); mk = (x < edge) | (x > 1 - edge); cc = hexc(cloth) * (.44 + .36 * f)[..., None] * (1 - .25 * y)[..., None]; s.c[q] = np.where(mk[..., None], cc, s.c[q]); s.a[q] = np.where(mk, .7, s.a[q])
        if blind:
            k = (y * H / 9) % 1; mk = y < blind; cc = hexc('#d6d3ca') * (.45 + .4 * k)[..., None]; s.c[q] = np.where(mk[..., None], cc, s.c[q]); s.a[q] = np.where(mk, .7, s.a[q])
    def dirt(s, amount=.10, streak=.10):
        H, W = s.a.shape; n = noise(H, W, 60, s.seed + 1) * .6 + noise(H, W, 14, s.seed + 2) * .4; st = np.repeat(noise(1 * 40, W, 5, s.seed + 3)[:1], H, 0) * np.linspace(1, .2, H, dtype=np.float32)[:, None]
        k = 1 - amount * (1 - n) * 1.4 - streak * np.clip(st - .45, 0, 1) * 1.8; s.c *= np.where(s.a > .5, 1, k)[..., None]; s.r = np.clip(s.r + np.where(s.a > .5, (n - .5) * .05, (n - .5) * .22), .03, 1)
    def shadow(s, k=.5, r=7):  # what stands out throws a soft shadow on what lies deeper
        b = np.asarray(Image.fromarray((np.clip(s.z, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255; b = np.roll(b, 6, 0); s.o = np.clip(1 - np.clip(b - s.z, 0, 1) * k * 2, .25, 1); s.c *= (.45 + .55 * s.o)[..., None]
    def text(s, t, x, y, size, col, font='bahnschrift.ttf', r=.5):
        im = Image.new('L', (s.w * 2, s.h * 2)); d = ImageDraw.Draw(im); f = ImageFont.truetype(font, size * 2); d.text((x * 2, y * 2), t, font=f, fill=255, anchor='mm'); k = np.asarray(im).astype(np.float32)[..., None] / 255; s.c = s.c * (1 - k) + hexc(col) * k

def windows(put):
    def casement(name, col, cols, bars, **p):
        c = Cell(name, col); w, h, t = c.w, c.h, 13; c.box(0, 0, w, h, col, .8, .5)
        n = cols; pw = (w - t * 2 - (n - 1) * 12) / n
        for i in range(n):
            x0 = t + i * (pw + 12); c.box(x0 - 2, t - 2, x0 + pw + 2, h - t + 2, col, .62, .5, k=.8); c.frame(x0, t, x0 + pw, h - t, 9, col, .74); pp = dict(p)
            if pp.get('curtain') and n == 3 and i == 1: pp['curtain'] = 0
            c.pane(x0 + 9, t + 9, x0 + pw - 9, h - t - 9, **pp)
            for b in range(1, bars): y = t + (h - 2 * t) * b / bars; c.box(x0 + 9, y - 3.5, x0 + pw - 9, y + 3.5, col, .7, .5, 0, 0)
            c.box(x0 + (pw - 12 if i % 2 == 0 else 5), h * .52, x0 + (pw - 5 if i % 2 == 0 else 12), h * .60, '#b9bcbd', .9, .3, 1)
        put(name, c)
    casement('win', '#ece9e0', 2, 3, curtain=.13); casement('winBlind', '#ece9e0', 2, 1, blind=.20); casement('wide', '#e8e6df', 3, 1, curtain=.16); casement('balcony', '#ece9e0', 2, 3, curtain=.12, cloth='#bdb6a6'); casement('chalet', '#6d4a30', 2, 3, curtain=.14, cloth='#d9cdb4')
    c = Cell('sash', '#e6e2d8'); c.box(0, 0, 256, 384, '#e6e2d8', .8, .5)
    for y0, y1, z in ((14, 198, .72), (190, 370, .6)):
        c.box(14, y0, 242, y1, '#e6e2d8', z, .5); c.pane(26, y0 + 12, 230, y1 - 12, curtain=.18, z=z - .45); c.box(125, y0 + 12, 131, y1 - 12, '#e6e2d8', z, .5, 0, 0)
    put('sash', c)
    c = Cell('office', '#8b9094', .4); c.box(0, 0, 256, 384, '#8b9094', .8, .35, .6); c.pane(12, 12, 122, 372, blind=.3); c.pane(134, 12, 244, 372, blind=.62); put('office', c)

def facades(put):
    for name, tone, col, sp in (('glassA', 1.25, '#7f8b93', .24), ('glassB', .9, '#4a443c', .20)):  # one bay of a curtain wall: glass above, spandrel below
        c = Cell(name, col, .35); c.box(0, 0, 256, 384, col, .8, .3, .7); y = 384 * (1 - sp)
        for x in (7, 131): c.pane(x, 7, x + 118, y - 5, tone=tone, z=.45)
        q = c.box(7, y + 5, 249, 377, '#2b3a45' if name == 'glassA' else '#3a2f25', .5, .08, 0, 0); c.box(127, y, 129, 384, col, .8, .3, .7); put(name, c)
    c = Cell('ribbon', '#d0cfca'); c.box(0, 92, 512, 300, '#5c6164', .3, .35, .6)
    for i in range(4): c.pane(4 + i * 127, 98, 125 + i * 127, 294, blind=(.0, .35, .15, .55)[i], z=.2)
    c.box(0, 300, 512, 310, '#b5b4af', .95, .6); c.box(0, 86, 512, 92, '#8c8c88', .3); put('ribbon', c)
    c = Cell('industrial', '#5a615f'); c.box(0, 0, 512, 384, '#5a615f', .8, .55, .3)
    for i in range(8):
        for j in range(4): c.pane(8 + i * 62.6, 8 + j * 93.5, 64 + i * 62.6, 95 + j * 93.5, tone=1.0 + .8 * c.R.random() + (1.4 if c.R.random() < .15 else 0), z=.35)
    put('industrial', c)

def doors(put):
    c = Cell('door', '#ece9e1'); c.box(0, 0, 256, 512, '#ece9e1', .85, .55); c.box(24, 20, 232, 512, '#d9d4c8', .5, .6); c.pane(36, 30, 220, 92, z=.3); c.box(30, 104, 226, 512, '#8a8a88', .6, .4)
    for x in (48, 136):
        for y0, y1 in ((126, 292), (322, 486)): c.box(x, y0, x + 72, y1, '#777775', .42, .4); c.box(x + 9, y0 + 9, x + 63, y1 - 9, '#8e8e8c', .62, .4)
    c.box(206, 300, 216, 338, '#c9b27a', .95, .25, 1); c.box(100, 304, 156, 312, '#c9b27a', .9, .3, 1); put('door', c)
    c = Cell('entrance', '#3b4145', .35); c.box(0, 0, 256, 512, '#3b4145', .8, .32, .7)
    for x in (10, 132): c.pane(x, 84, x + 114, 498, tone=1.7, z=.3); c.pane(x, 10, x + 114, 72, tone=1.5, z=.3)
    for x in (112, 138): c.box(x, 240, x + 6, 400, '#c7cacb', .98, .22, 1)
    put('entrance', c)
    c = Cell('garage', '#dcdad3'); 
    for j in range(5):
        y = j * 102.4; c.box(0, y, 512, y + 102.4, '#dcdad3', .7, .5); c.box(0, y + 98, 512, y + 102.4, '#8d8b86', .2)
        for i in range(4): c.box(14 + i * 125, y + 18, 122 + i * 125, y + 82, '#cfcdc6', .5, .5); c.box(20 + i * 125, y + 24, 116 + i * 125, y + 76, '#dfddd6', .66, .5)
    c.box(236, 440, 276, 452, '#55585a', .95, .4, .8); put('garage', c)
    c = Cell('roller', '#b4b8ba', .45); H, W = c.a.shape; y = np.arange(H) / 2; w = .5 + .5 * np.sin(y / 16 * 2 * np.pi); c.z[:] = (.35 + .45 * w)[:, None]; c.c *= (.72 + .30 * w)[:, None, None]; c.m[:] = .55; c.box(0, 366, 512, 384, '#6e7274', .9, .5, .6); put('roller', c)

def shops(put):
    for name, col, seed in (('shopA', '#2d3133', 5), ('shopB', '#5b4632', 9)):
        c = Cell(name, col, .4); R = np.random.default_rng(seed); c.box(0, 0, 512, 512, col, .8, .4, .2); c.box(0, 440, 512, 512, col, .6, .5, k=.8); c.box(12, 450, 500, 502, col, .75, .5)
        wide = ((14, 332), (346, 498)) if name == 'shopA' else ((14, 166), (180, 498))
        for k, (x0, x1) in enumerate(wide):
            door = (x1 - x0) < 200; y1 = 500 if door else 436; q = c.box(x0, 14, x1, y1, None, .3, .05, 0, 1); im = Image.new('RGB', (int((x1 - x0) * 2), int((y1 - 14) * 2)), (62, 54, 44)); d = ImageDraw.Draw(im); W, H = im.size
            d.rectangle([0, 0, W, H * .16], fill=(96, 88, 74)); [d.ellipse([W * f - 10, H * .10, W * f + 10, H * .10 + 14], fill=(255, 236, 200)) for f in np.linspace(.12, .88, 5 if not door else 2)]
            if not door:
                goods = [(120, 58, 46), (176, 160, 128), (74, 88, 102), (92, 100, 70), (186, 180, 168), (150, 108, 58), (58, 54, 54), (128, 118, 104)]
                for row in range(5):  # shelves with goods along the back
                    y = H * (.27 + .105 * row); x = W * .03; d.rectangle([0, y - 58, W, y], fill=(66 + row * 3, 56 + row * 2, 46))
                    while x < W * .97:
                        w = R.uniform(9, 24); h = R.uniform(18, 46); g = goods[R.integers(8)]; n = R.integers(1, 5)
                        for _ in range(n): d.rectangle([x, y - h, x + w - 2, y], fill=tuple(int(c * R.uniform(.8, 1.1)) for c in g)); x += w
                        x += R.uniform(4, 26)
                    d.rectangle([W * .01, y, W * .99, y + 5], fill=(40, 32, 26))
                d.rectangle([0, H * .78, W, H], fill=(96, 82, 64)); d.rectangle([0, H * .78, W, H * .80], fill=(70, 58, 46))
                for f in (.18, .52, .84):  # tables near the window
                    X = W * f; d.rectangle([X - 74, H * .80, X + 74, H], fill=(58, 44, 34)); d.ellipse([X - 84, H * .765, X + 84, H * .835], fill=(132, 104, 74))
                    for i in range(6): xx = X - 62 + i * 22; h = R.uniform(14, 44); d.rectangle([xx, H * .80 - h, xx + 16, H * .80], fill=goods[R.integers(8)])
                for f in (.3, .68): d.line([(W * f, 0), (W * f, H * .17)], fill=(30, 28, 26), width=3); d.ellipse([W * f - 26, H * .15, W * f + 26, H * .15 + 30], fill=(255, 226, 176))
            im = im.filter(ImageFilter.GaussianBlur(2.6)); a = np.asarray(im.resize((c.c[q].shape[1], c.c[q].shape[0]))).astype(np.float32) / 255; c.c[q] = a ** 1.1 * .9
            if door: c.frame(x0, 14, x1, 500, 12, col, .78, .4); c.box(x0 + 22, 220, x0 + 28, 360, '#c9ccce', .98, .2, 1); c.box(x0, 96, x1, 106, col, .78, .4, 0, 0)
        put(name, c)

def bits(put):
    c = Cell('aircon', '#d8d9d5', .5); c.box(0, 0, 256, 192, '#d8d9d5', .7, .5); y, x = np.mgrid[0:384, 0:512]; d = np.hypot(x - 180, y - 192); g = d < 158; c.c[g] = hexc('#3a3e40') * (.7 + .5 * ((d[g] / 12) % 1 > .5))[:, None]; c.z[g] = .3 + .3 * ((d[g] / 12) % 1 > .5); c.c[d < 34] = hexc('#8f9394')
    for k in range(8): c.box(182, 34 + k * 16, 244, 42 + k * 16, '#6e7274', .4)
    put('aircon', c)
    c = Cell('vent', '#9da2a4', .5)
    for k in range(9): c.box(8, 8 + k * 13, 120, 15 + k * 13, '#3c4042', .2); c.box(8, 15 + k * 13, 120, 21 + k * 13, '#aeb3b5', .9, .4, .5)
    put('vent', c)
    c = Cell('shutter', '#ecece8', .6); c.box(0, 0, 128, 128, '#ecece8', .8, .6)
    for y0, y1 in ((6, 60), (68, 122)):
        for k in range(9): y = y0 + (y1 - y0) * k / 9; c.box(12, y, 116, y + 6, '#d9d9d4', .75); c.box(12, y + 4.2, 116, y + 6, '#8f8f8a', .4)
    put('shutter', c, .05)
    c = Cell('glow', '#ffffff', .4); c.a[:] = 1; put('glow', c, 0); c = Cell('dark', '#17191b', .6); put('dark', c, 0); c = Cell('paint', '#f4f3f0', .6); put('paint', c, .06); c = Cell('metal', '#d3d6d8', .42); c.m[:] = .85; put('metal', c, .12)
    c = Cell('slats', '#a9825a', .7)
    for k in range(8): c.box(0, k * 32, 256, k * 32 + 28, '#a9825a', .8, .65, k=.84 + .3 * c.R.random()); c.box(0, k * 32 + 28, 256, k * 32 + 32, '#2a1d12', .1)
    n = np.repeat(noise(512, 40, 3, 4)[:, :1], 512, 1) * .3 + noise(512, 512, 9, 6) * .1; c.c *= (.82 + n)[..., None]; put('slats', c)
    c = Cell('poster', '#e8e3d6', .25); im = Image.new('RGB', (320, 512), (24, 58, 84)); d = ImageDraw.Draw(im); [d.line([(0, 512 - i * 5), (320, 330 - i * 7)], fill=(24 + i * 4, 58 + i * 3, 84 + i), width=6) for i in range(40)]; d.ellipse([190, 60, 280, 150], fill=(236, 190, 90)); f = ImageFont.truetype('bahnschrift.ttf', 50); d.text((160, 380), 'SUMMER', font=f, fill=(245, 240, 228), anchor='mm'); d.text((160, 436), 'BY THE SEA', font=ImageFont.truetype('bahnschrift.ttf', 32), fill=(245, 240, 228), anchor='mm'); c.c[:] = np.asarray(im).astype(np.float32) / 255; c.frame(0, 0, 160, 256, 5, '#3a3f43', .9); put('poster', c, .03)
    c = Cell('timetable', '#f1efe8', .3); c.box(0, 0, 96, 34, '#1f5d8c'); c.text('BUS 12', 48, 18, 17, '#ffffff'); [c.box(8, 44 + k * 11, 8 + 24 + c.R.random() * 50, 48 + k * 11, '#54585c') for k in range(12)]; put('timetable', c, .02)
    c = Cell('menu', '#1f2623', .7); c.frame(0, 0, 128, 128, 7, '#6b4a2f', .9); c.text('TODAY', 64, 26, 17, '#e9e4d2'); [c.box(24, 44 + k * 13, 24 + 40 + c.R.random() * 40, 47 + k * 13, '#cfcab8') for k in range(6)]; put('menu', c, .05)
    c = Cell('solar', '#16233a', .18); [c.box(k * 42.6, 0, k * 42.6 + 2, 256, '#9aa5b0', .6, .3) for k in range(7)]; [c.box(0, k * 42.6, 256, k * 42.6 + 1.5, '#5d6a7c', .6, .3) for k in range(7)]; c.frame(0, 0, 256, 256, 5, '#b9bec1', .9, .35); put('solar', c, .04)
    c = Cell('hedge'); a = Image.open(os.path.join(ROOT, 'assets-src', 'trees', 'foliage.png')).crop((1024, 512, 1536, 1024)).convert('RGB'); c.c[:] = np.asarray(a).astype(np.float32) / 255; c.c = np.clip(c.c * 1.75 + .02, 0, 1); c.z[:] = c.c.mean(2); put('hedge', c, 0)
    c = Cell('lens', '#2a2c2e', .3); y, x = np.mgrid[0:128, 0:256]; d = np.hypot((x % 128) - 64, y - 64); g = d < 58; c.c[g] = np.where((x[g] < 128)[:, None], hexc('#ff3a24'), hexc('#f7f4ea')); c.c *= (1 - .35 * np.clip(d / 58, 0, 1))[..., None]; put('lens', c, 0)

    c = Cell('orbit', '#f3c318', .45); c.box(3, 3, 253, 61, '#17181a'); c.box(5, 5, 251, 59, '#f3c318'); c.text('ORBIT FUEL', 128, 33, 34, '#17181a'); put('orbit', c, .03)

def main():
    os.makedirs(OUT, exist_ok=True); C = np.zeros((SIZE, SIZE, 4), np.float32); C[..., :3] = .5; Z = np.full((SIZE, SIZE), .5, np.float32); O = np.ones((SIZE, SIZE, 3), np.float32); O[..., 1] = .8; O[..., 2] = 0; N = np.zeros((SIZE, SIZE, 3), np.float32); N[:] = (.5, .5, 1)
    def put(name, c, dirt=.10):
        if dirt: c.dirt(dirt, dirt)
        c.shadow(); f = lambda a: a.reshape(c.h, 2, c.w, 2, -1).mean((1, 3)); q = (slice(c.y, c.y + c.h), slice(c.x, c.x + c.w)); C[q] = np.dstack([f(c.c), f(c.a)]); O[q] = np.dstack([f(c.o), f(c.r), f(c.m)])
        z = f(c.z)[..., 0]; dx = np.gradient(np.pad(z, 1, 'edge'), axis=1)[1:-1, 1:-1] * 3.2; dy = np.gradient(np.pad(z, 1, 'edge'), axis=0)[1:-1, 1:-1] * 3.2; n = np.dstack([-dx, dy, np.ones_like(z)]); N[q] = n / np.linalg.norm(n, axis=2, keepdims=True) * .5 + .5
    for i, (name, col) in enumerate(SWATCH):
        a = np.asarray(Image.open(glob.glob(os.path.join(SCANS, name, '*Color*'))[0]).convert('RGB').resize((256, 256), Image.LANCZOS)).astype(np.float32) / 255; a = (a / a.mean((0, 1))) ** .9 * hexc(col); C[0:256, i * 256:i * 256 + 256, :3] = np.clip(a, 0, 1)
    windows(put); facades(put); doors(put); shops(put); bits(put)
    pal = [('#1f3a34', '#efe9d8'), ('#7d2620', '#f4ecd9'), ('#22334f', '#eef0ee'), ('#d8cfb8', '#3a2c20'), ('#2b2c2e', '#e3b45a'), ('#5b6b3f', '#f3efdf'), ('#b98a2f', '#231c14'), ('#efece2', '#7d2620')]
    for k, t in enumerate(SIGNS):
        im = Image.new('RGB', (1024, 256), pal[k * 5 % 8][0]); d = ImageDraw.Draw(im); s = 150
        while ImageFont.truetype('bahnschrift.ttf', s).getlength(t) > 860: s -= 6
        d.rectangle([14, 14, 1009, 241], outline=pal[k * 5 % 8][1], width=5); d.text((512, 134), t, font=ImageFont.truetype(['bahnschrift.ttf', 'georgiab.ttf', 'gadugib.ttf'][k % 3], int(s * .92)), fill=pal[k * 5 % 8][1], anchor='mm'); a = np.asarray(im.resize((256, 64), Image.LANCZOS)).astype(np.float32) / 255; x, y = k % 8 * 256, 1792 + k // 8 * 64; C[y:y + 64, x:x + 256, :3] = a * (.94 + .1 * noise(64, 256, 20, k))[..., None]; O[y:y + 64, x:x + 256, 1] = .45
    save = lambda n, a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(os.path.join(OUT, n), compress_level=3)
    save('trim_color.png', C); save('trim_normal.png', N); save('trim_orm.png', O); print('trim sheet written')
if __name__ == '__main__': main()
