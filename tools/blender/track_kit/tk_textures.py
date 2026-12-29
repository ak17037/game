# Texture sheets of the circuit kit (pit building, stands, gantry, kerbs), system Python:
#   python tools/blender/track_kit/tk_textures.py
# Reads CC0 scans from ambientCG in assets-src/scans/<name>/ (see assets-src/CREDITS.md).
#   kit_*    2048 x 2048  everything that is built, one cell per surface
#   kerb_*   512 x 1024   1.3 m across, 4 m along: two painted blocks, one repeat
#   marks    1024 x 512   tyre marks: launch, lock-up, long smear, pit-box scrub (alpha)
import glob
import json
import os
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.abspath(os.path.join(HERE, '..', '..', '..', 'assets-src'))
OUT = os.path.join(SRC, 'track', 'track_kit', 'textures')
os.makedirs(OUT, exist_ok=True)
sys.path.insert(0, os.path.join(HERE, '..', 'car_gt_v2'))
import gt_textures                                   # the same tools as for the car
from gt_textures import Sheet, noise, normal, scratches, font
gt_textures.OUT = OUT

F = lambda s, w=700: font('bahnschrift.ttf', s, w)
G = 8                       # gutter: a tiling cell carries a rim of its own repeat against bleeding
# name: x, y, w, h, metres covered by the tiling part (0: a picture, not a tile)
CELLS = {
    'concrete': (0, 0, 1024, 1024, 2.6), 'corrugated': (1024, 0, 512, 512, 1.5), 'panel': (1536, 0, 512, 512, 1.6), 'steel': (1024, 512, 512, 512, 1.2), 'floor': (1536, 512, 512, 512, 2.0),
    'seat': (0, 1024, 1024, 128, 0), 'grate': (0, 1152, 1024, 128, 0), 'numbers': (0, 1280, 1024, 256, 0), 'signs': (0, 1536, 1024, 512, 0),
    'shutter': (1024, 1024, 256, 256, 1.0), 'plastic': (1280, 1024, 256, 256, 1.0), 'rubber': (1536, 1024, 256, 256, 1.0), 'gloss': (1792, 1024, 256, 256, 2.0),
    'chest': (1024, 1280, 256, 256, 0), 'screens': (1280, 1280, 256, 256, 0), 'shelf': (1536, 1280, 256, 256, 0), 'white': (1792, 1280, 256, 256, 1.0),
    'room': (1024, 1536, 1024, 256, 0), 'tyres': (1024, 1792, 256, 256, 0), 'crate': (1280, 1792, 256, 256, 0), 'door': (1536, 1792, 256, 256, 0), 'lamp': (1792, 1792, 256, 256, 0),
}


def scan(name, kind, size, grey=False):
    hit = glob.glob(os.path.join(SRC, 'scans', name, f'*_{kind}.jpg'))
    if not hit:
        return None
    a = np.asarray(Image.open(hit[0]).convert('L' if grey else 'RGB').resize((size, size), Image.LANCZOS), float) / 255
    return a


def rim(a, w, h):
    """a tile of (w-2G) x (h-2G) wrapped into its cell"""
    return np.pad(a, ((G, G), (G, G)) + ((0, 0),) * (a.ndim - 2), mode='wrap')[:h, :w]


def even(a, keep=0.4):
    """takes out the large light and dark areas that would show the repeat"""
    n = a.shape[0]
    f = np.fft.fftfreq(n) * n
    k = np.exp(-(f[:, None] ** 2 + f[None] ** 2) / (2 * 2.0 ** 2))[..., None]
    low = np.fft.ifft2(np.fft.fft2(a, axes=(0, 1)) * k, axes=(0, 1)).real
    return np.clip(a - (low - a.mean((0, 1))) * (1 - keep), 0, 1)


def level(a, mean, colour=1.0):
    g = a.mean(-1, keepdims=True)
    a = g + (a - g) * colour
    return np.clip(a * mean / a.mean(), 0, 1)


def kit():
    S = Sheet(2048, 2048)

    def tile(cell, name, mean, colour=1.0, metal=None, rough=None, k=1.0, contrast=1.0):
        x, y, w, h, _ = CELLS[cell]
        n = w - 2 * G
        c = level(even(scan(name, 'Color', n)), mean, colour)
        c = np.clip((c - mean) * contrast + mean, 0, 1)
        nr = scan(name, 'NormalGL', n)
        nr = np.clip((nr - 0.5) * [k, k, 1] + 0.5, 0, 1)
        r = scan(name, 'Roughness', n, True)
        r = r if rough is None else np.clip(rough + (r - r.mean()), 0.05, 1)
        m = scan(name, 'Metalness', n, True) if metal is None else np.full((n, n), metal)
        ao = scan(name, 'AmbientOcclusion', n, True)
        S.put(CELLS[cell], rim(c, w, h), None, rim(r, w, h), rim(m if m is not None else np.zeros((n, n)), w, h), rim(ao, w, h) if ao is not None else None, nrm=rim(nr, w, h))
    tile('concrete', 'Concrete034', 0.80, 0.6, 0.0, 0.86, 1.2, 1.15)
    tile('corrugated', 'CorrugatedSteel005', 0.80, 0.35, 0.0, 0.55, 1.0, 0.8)
    tile('steel', 'Metal032', 0.80, 0.4, 0.55, 0.50, 1.0)
    # cladding: a coated sheet with a shadow gap round it and four fixings, streaked by rain
    x, y, w, h, _ = CELLS['panel']
    n = w - 2 * G
    c = level(even(scan('PaintedMetal006', 'Color', n)).mean(-1, keepdims=True) * np.ones(3), 0.90)
    c = 0.90 + (c - 0.90) * 0.25
    yy, xx = np.mgrid[0:n, 0:n]
    gap = np.minimum(np.minimum(xx, n - 1 - xx), np.minimum(yy, n - 1 - yy))
    ht = np.clip((gap - 2) / 3, 0, 1)
    drip = np.clip(noise(1, n, (40, 120), 51) * 1.6 - 0.6, 0, 1) * np.linspace(0, 1, n)[:, None] ** 0.7
    c = c * (0.30 + 0.70 * ht[..., None]) * (1 - 0.14 * drip[..., None])
    for cx in (22, n - 22):
        for cy in (22, n - 22):
            d = np.hypot(xx - cx, yy - cy)
            ht = np.where(d < 5, 0.7 + 0.3 * (d < 3), ht)
            c = np.where((d < 5)[..., None], 0.55, c)
    S.put(CELLS['panel'], rim(c, w, h), rim(ht, w, h), rim(0.42 + 0.20 * drip + 0.3 * (1 - ht), w, h), 0.0, k=1.2)
    # epoxy floor: tyre scrub, drips, scratches
    x, y, w, h, _ = CELLS['floor']
    f = noise(n, n, (3, 12, 48), 52)
    im = Image.new('L', (n, n), 0)
    d = ImageDraw.Draw(im)
    r = np.random.default_rng(53)
    for _ in range(9):
        a, b, l = r.random() * n, r.random() * n, r.uniform(700, 1800)
        for ox in (-n, 0, n):
            d.arc([a + ox - l, b - l, a + ox + l, b + l], r.uniform(0, 300), r.uniform(8, 20) + 300 * r.random(), fill=int(r.uniform(40, 120)), width=int(r.uniform(9, 18)))
    scrub = np.asarray(im.filter(ImageFilter.GaussianBlur(1.6)), float) / 255
    sc = scratches(n, n, 90, 54, (20, 120), 0.6)
    b = (0.70 + 0.10 * (f - 0.5) + 0.05 * sc) * (1 - 0.30 * scrub)
    S.put(CELLS['floor'], rim(b, w, h), None, rim(0.30 + 0.25 * f + 0.3 * scrub, w, h), 0.0)
    # small tiling ones
    def small(cell, base, height, rough, metal=0.0, k=1.0):
        w, h = CELLS[cell][2:4]
        S.put(CELLS[cell], rim(base, w, h), rim(height, w, h), rim(rough, w, h) if isinstance(rough, np.ndarray) else rough, metal, k=k)
    m = 256 - 2 * G
    f = noise(m, m, (4, 16, 60), 55)
    yy, xx = np.mgrid[0:m, 0:m]
    slat = np.abs(((yy * 10 / m) % 1) - 0.5) * 2
    small('shutter', 0.82 - 0.30 * (slat > 0.90) + 0.06 * (f - 0.5), 1 - slat ** 6, 0.45 + 0.2 * (f - 0.5), 0.0, 3.0)
    small('plastic', 0.92 + 0.08 * (f - 0.5), f * 0.1, 0.48 + 0.2 * (f - 0.5))
    small('rubber', 0.16 + 0.06 * (f - 0.5), noise(m, m, (60, 120), 56), 0.9)
    small('gloss', 0.95 + 0.0 * f, f * 0, 0.05 + 0.03 * f)
    small('white', 0.96 + 0.0 * f, f * 0, 0.6)

    def picture(cell, bg, draw, rough=0.55, scale=2, dirt=0.10, metal=0.0, height=None, k=1.0):
        x, y, w, h, _ = CELLS[cell]
        im = Image.new('RGB', (w * scale, h * scale), bg)
        draw(ImageDraw.Draw(im), w * scale, h * scale)
        a = np.asarray(im.resize((w, h), Image.LANCZOS), float) / 255
        a = a * (1 - dirt + 2 * dirt * (noise(h, w, (4, 16, 64), 57)[..., None] - 0.2))
        S.put(CELLS[cell], a, height, rough, metal, k=k)
        if height is None:
            S.n[y:y + h, x:x + w] = [0.5, 0.5, 1]

    # eight stadium seats, 4 m; lower half the pans seen from above, upper half the backs
    def seats(d, w, h):
        s = w / 8
        for i in range(8):
            c = (236, 236, 234) if i not in (5,) else (222, 222, 220)
            x0 = i * s
            d.rounded_rectangle([x0 + 10, 14, x0 + s - 10, h * 0.5 - 8], 26, fill=c)
            d.rounded_rectangle([x0 + 34, h * 0.13, x0 + s - 34, h * 0.24], 12, fill=(70, 72, 76))
            d.rounded_rectangle([x0 + 12, h * 0.5 + 10, x0 + s - 12, h - 8], 22, fill=tuple(int(v * 0.93) for v in c))
            d.ellipse([x0 + s * 0.44, h * 0.74, x0 + s * 0.56, h * 0.80], fill=(60, 62, 66))
            d.text((x0 + s * 0.5, h * 0.36), str(i + 1), font=F(30), fill=(60, 62, 66), anchor='mm')
    picture('seat', (52, 54, 58), seats, 0.5)
    x, y, w, h, _ = CELLS['seat']
    lum = S.b[y:y + h, x:x + w].mean(-1)
    S.n[y:y + h, x:x + w] = normal(np.asarray(Image.fromarray((np.clip(lum, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(2))) / 255, 1.6)
    # drain: cast-iron grate, 4 m long and 0.5 m wide in the picture, eight 0.5 m frames
    yy, xx = np.mgrid[0:128, 0:1024]
    fr = (xx % 128)
    slot = (np.abs((fr % 16) - 8) < 3.6) & (np.abs(yy - 64) < 40) & (fr > 7) & (fr < 121)
    edge = (fr < 3) | (fr > 125) | (np.abs(yy - 64) > 52)
    conc = np.abs(yy - 64) > 54
    n0 = noise(128, 1024, (8, 32, 128), 58)
    b = np.where(slot, 0.05, 0.54 + 0.12 * (n0 - 0.5)) * np.where(edge & ~conc, 0.6, 1)
    rust = np.clip(n0 * 2.2 - 1.1, 0, 1)[..., None] * (~slot & ~conc)[..., None]
    col = np.where(conc[..., None], (0.60 + 0.14 * (n0 - 0.5))[..., None] * [1, 0.985, 0.95], b[..., None]) * (1 - rust * 0.5) + rust * 0.5 * np.array([0.34, 0.20, 0.11])
    S.put(CELLS['grate'], col, np.where(slot, 0.0, 1.0), np.where(conc, 0.88, 0.55), np.where(conc | slot, 0.0, 0.7), np.where(slot, 0.2, 1.0), k=2.0)

    def numbers(d, w, h):
        for i in range(16):
            x0, y0 = (i % 8) * w / 8, (i // 8) * h / 2
            d.rounded_rectangle([x0 + 10, y0 + 10, x0 + w / 8 - 10, y0 + h / 2 - 10], 18, fill=(18, 20, 23))
            d.text((x0 + w / 16, y0 + h / 4 + 4), f'{i + 1:02d}', font=F(150), fill=(240, 241, 240), anchor='mm')
    picture('numbers', (232, 233, 232), numbers, 0.45, dirt=0.05)

    rows = [('HORIZON RACEWAY', (16, 18, 22), (240, 241, 243), (214, 60, 30)), ('PIT LANE   80 KM/H', (238, 238, 234), (20, 22, 26), (200, 28, 22)), ('RACE CONTROL', (22, 52, 92), (240, 242, 245), (22, 52, 92)), ('GRANDSTAND A   ROW 1 - 10', (24, 92, 62), (242, 244, 240), (24, 92, 62))]

    def signs(d, w, h):
        for i, (t, bg, fg, bar) in enumerate(rows):
            y0 = i * h / 4
            d.rectangle([0, y0, w, y0 + h / 4], fill=bg)
            d.rectangle([0, y0 + h / 4 - 22, w, y0 + h / 4], fill=bar)
            s = 170
            while d.textlength(t, font=F(s)) > w - 160:
                s -= 4
            d.text((w / 2, y0 + h / 8 - 8), t, font=F(s), fill=fg, anchor='mm')
    picture('signs', (20, 20, 22), signs, 0.4, dirt=0.05)

    def chest(d, w, h):
        d.rectangle([0, 0, w, h], fill=(214, 216, 218))
        for i in range(6):
            y0 = 24 + i * 78
            d.rectangle([20, y0, w - 20, y0 + 66], fill=(196, 198, 200))
            d.rectangle([20, y0 + 52, w - 20, y0 + 66], fill=(120, 122, 126))
            d.rectangle([w * 0.3, y0 + 10, w * 0.7, y0 + 20], fill=(70, 72, 76))
    picture('chest', (214, 216, 218), chest, 0.35)

    def screens(d, w, h):
        for i in range(4):
            x0, y0 = (i % 2) * w / 2 + 10, (i // 2) * h / 2 + 10
            d.rectangle([x0, y0, x0 + w / 2 - 20, y0 + h / 2 - 20], fill=(10, 16, 24))
            if i == 0:
                for k in range(9):
                    d.rectangle([x0 + 14, y0 + 16 + k * 22, x0 + 60 + (k * 37) % 120, y0 + 28 + k * 22], fill=(70, 160, 220) if k else (240, 200, 60))
            elif i == 1:
                pts = [(x0 + 12 + k * 11, y0 + 120 + 60 * np.sin(k * 0.8) * np.cos(k * 0.31)) for k in range(20)]
                d.line(pts, fill=(90, 220, 120), width=5)
                d.line([(p[0], p[1] * 0.6 + 80) for p in pts], fill=(230, 90, 60), width=4)
            elif i == 2:
                d.line([(x0 + 60, y0 + 180), (x0 + 50, y0 + 70), (x0 + 130, y0 + 40), (x0 + 190, y0 + 90), (x0 + 170, y0 + 180), (x0 + 60, y0 + 180)], fill=(220, 224, 230), width=9, joint='curve')
            else:
                d.text((x0 + 108, y0 + 90), 'P4', font=F(110), fill=(240, 242, 245), anchor='mm')
                d.text((x0 + 108, y0 + 180), '1:42.6', font=F(50), fill=(120, 200, 240), anchor='mm')
    picture('screens', (24, 26, 30), screens, 0.2, dirt=0.0)

    r = np.random.default_rng(60)

    def shelf(d, w, h):
        for j in range(4):
            y0 = j * h / 4
            d.rectangle([0, y0 + h / 4 - 12, w, y0 + h / 4], fill=(120, 124, 130))
            x = 12
            while x < w - 60:
                ww, hh = r.uniform(30, 90), r.uniform(50, 104)
                col = [(196, 60, 40), (40, 90, 150), (210, 212, 214), (60, 64, 70), (230, 180, 50), (150, 152, 156)][int(r.integers(6))]
                d.rectangle([x, y0 + h / 4 - 12 - hh, x + ww, y0 + h / 4 - 12], fill=col)
                d.rectangle([x + 6, y0 + h / 4 - 4 - hh * 0.6, x + ww - 6, y0 + h / 4 - 12 - hh * 0.3], fill=tuple(min(255, int(v * 1.2)) for v in col))
                x += ww + r.uniform(4, 22)
    picture('shelf', (58, 61, 66), shelf, 0.6)

    # hospitality rooms behind the glass, seen from the track: back wall, lamps, people at rails
    def room(d, w, h):
        for i in range(4):
            x0 = i * w / 4
            wall = [(196, 188, 174), (178, 184, 190), (204, 198, 186), (168, 172, 178)][i]
            for yk in range(int(h)):
                t = yk / h
                d.line([(x0, yk), (x0 + w / 4, yk)], fill=tuple(int(v * (1.05 - 0.55 * t)) for v in wall))
            for k in range(4):
                d.ellipse([x0 + 40 + k * 125, 26, x0 + 84 + k * 125, 44], fill=(255, 246, 222))
            d.rectangle([x0 + 60, h * 0.34, x0 + 220, h * 0.62], fill=(16, 22, 30))
            d.rectangle([x0 + 68, h * 0.36, x0 + 212, h * 0.60], fill=(70, 130, 170))
            d.rectangle([x0 + 270, h * 0.72, x0 + 470, h], fill=(80, 62, 48))
            for k in range(5):
                px = x0 + r.uniform(30, 480)
                c = [(30, 32, 38), (196, 196, 192), (36, 60, 100), (150, 40, 34)][int(r.integers(4))]
                d.ellipse([px - 13, h * 0.50, px + 13, h * 0.50 + 34], fill=(196, 150, 120))
                d.rounded_rectangle([px - 27, h * 0.57 + 14, px + 27, h], 16, fill=c)
    picture('room', (180, 180, 180), room, 0.6, dirt=0.0)
    x, y, w, h, _ = CELLS['room']
    S.b[y:y + h, x:x + w] = np.asarray(Image.fromarray((np.clip(S.b[y:y + h, x:x + w], 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.3)), float) / 255

    def tyres(d, w, h):
        for j in range(5):
            y0 = h - (j + 1) * h / 5
            d.rounded_rectangle([14, y0 + 5, w - 14, y0 + h / 5 - 5], 24, fill=(38, 39, 41))
            d.rectangle([30, y0 + h / 10 - 8, w - 30, y0 + h / 10 + 8], fill=(26, 27, 28))
            d.rectangle([14, y0 + h / 10 - 3, w - 14, y0 + h / 10 + 3], fill=(196, 150, 30) if j % 2 else (190, 40, 34))
    picture('tyres', (10, 10, 11), tyres, 0.85)

    def crate(d, w, h):
        d.rectangle([0, 0, w, h], fill=(44, 47, 52))
        d.rectangle([0, 0, w, 24], fill=(150, 153, 158))
        d.rectangle([0, h - 24, w, h], fill=(150, 153, 158))
        for x0 in (0, w - 24):
            d.rectangle([x0, 0, x0 + 24, h], fill=(150, 153, 158))
        d.rectangle([w * 0.2, h * 0.3, w * 0.8, h * 0.55], fill=(226, 227, 226))
        d.text((w / 2, h * 0.425), 'APEX TIMING', font=F(50), fill=(20, 22, 26), anchor='mm')
        d.rectangle([w * 0.38, h * 0.68, w * 0.62, h * 0.78], fill=(20, 21, 23))
    picture('crate', (44, 47, 52), crate, 0.45)

    def door(d, w, h):
        d.rectangle([0, 0, w, h], fill=(150, 154, 160))
        d.rectangle([18, 12, w - 18, h], fill=(96, 101, 108))
        d.rectangle([w * 0.58, h * 0.14, w * 0.82, h * 0.46], fill=(26, 34, 42))
        d.rectangle([w * 0.10, h * 0.54, w * 0.24, h * 0.57], fill=(210, 212, 214))
        d.rectangle([w * 0.2, h * 0.14, w * 0.5, h * 0.24], fill=(20, 120, 74))
        d.text((w * 0.35, h * 0.19), 'EXIT', font=F(44), fill=(240, 244, 240), anchor='mm')
    picture('door', (150, 154, 160), door, 0.45)
    S.put(CELLS['lamp'], np.ones((256, 256, 3)) * [1.0, 0.97, 0.90], None, 0.5, 0.0)
    x, y, w, h, _ = CELLS['lamp']
    S.n[y:y + h, x:x + w] = [0.5, 0.5, 1]
    S.save('kit')


def kerb():
    """concrete blocks, painted red and white, ribbed; rubber where the tyres run, grass and
    grit at the back, chips down to the concrete"""
    w, h = 512, 1024
    S = Sheet(w, h)
    c = np.asarray(Image.fromarray((level(even(scan('Concrete034', 'Color', 512)), 0.62, 0.7) * 255).astype('uint8')), float) / 255
    conc = np.concatenate([c, c[:, ::-1]], 0)
    yy, xx = np.mgrid[0:h, 0:w]
    u, v = (xx + 0.5) / w, (yy + 0.5) / h
    red = v < 0.5
    f, g = noise(h, w, (10, 40, 140, 256), 71, 0.8), noise(h, w, (3, 9, 27), 72)
    rib = (np.abs(((v * 32) % 1) - 0.5) * 2)                  # 12.5 cm ribs across the way
    ht = 0.55 + 0.45 * np.clip((1 - rib) * 2.2, 0, 1)
    joint = np.minimum(np.abs(((v + 0.0) * 2 + 0.5) % 1 - 0.5) / 2, 1) * 4.0      # a joint at every colour change
    ht = np.where(joint < 0.012, 0.0, ht)
    wear = 0.34 * np.exp(-((u - 0.10) / 0.16) ** 2) + 0.18 * (1 - rib) + 0.10
    chip = np.clip((f + wear * 0.55 - 0.760) * 22, 0, 1)
    paint = np.where(red[..., None], np.array([0.80, 0.150, 0.085]), np.array([0.92, 0.915, 0.89])) * (0.94 + 0.16 * (g - 0.5))[..., None]
    b = paint * (1 - chip[..., None]) + conc * chip[..., None]
    streak = np.clip(noise(h, 64, (4, 16), 73)[:, :1] * 0 + noise(h, w, (2, 5, 40), 74) * 1.7 - 0.62, 0, 1)
    rub = np.clip(np.exp(-((u - 0.12) / 0.17) ** 2) * 0.85 + 0.45 * np.exp(-((u - 0.48) / 0.10) ** 2) * (g > 0.45), 0, 1) * (0.25 + 0.75 * streak)
    b = b * (1 - 0.72 * rub[..., None])
    grit = np.clip((u - 0.80) / 0.2 + (g - 0.5) * 0.9, 0, 1) * 0.6
    b = b * (1 - grit[..., None]) + grit[..., None] * np.array([0.33, 0.29, 0.21]) * (0.7 + 0.6 * f[..., None])
    b = b * np.where(joint < 0.012, 0.22, 1.0)[..., None]
    rough = 0.52 + 0.30 * chip + 0.10 * (f - 0.5) + 0.25 * grit
    S.put((0, 0, w, h), b, None, rough, 0.0, 0.6 + 0.4 * ht, nrm=normal(ht - chip * 0.10 + 0.04 * f, 2.4))
    S.save('kerb')


def marks():
    """black where alpha is on: 0 launch, 1 lock-up, 2 long smear, 3 pit box"""
    im = np.zeros((512, 1024, 4))
    im[..., :3] = 0.030
    for k in range(4):
        n, w = 512, 256
        yy, xx = np.mgrid[0:n, 0:w]
        v, u = yy / n, xx / w
        gr = noise(n, w, (16, 64, 128), 80 + k, 0.8)
        lines = noise(1, w, (24, 60, 120), 90 + k, 0.8)
        a = np.zeros((n, w))
        if k == 0:                      # two wide tyres spinning up: dark start, fading out
            for c in (0.27, 0.73):
                a += np.clip(1.3 - np.abs(u - c) / 0.115, 0, 1) ** 0.4 * np.clip((1 - v) * 1.6 - 0.1, 0, 1) * np.clip(v * 30, 0, 1)
            a *= 0.55 + 0.6 * lines
        elif k == 1:                    # one locked wheel, dashes of a tyre that skips
            a = np.clip(1.25 - np.abs(u - 0.5) / 0.20, 0, 1) ** 0.5 * np.clip(v * 3, 0, 1) * np.clip((1 - v) * 9, 0, 1) * (0.62 + 0.38 * np.sin(v * 95) ** 2) * (0.5 + 0.7 * lines)
        elif k == 2:
            for c in (0.30, 0.72):
                a += np.clip(1.2 - np.abs(u - c - 0.05 * np.sin(v * 3.1)) / 0.09, 0, 1) ** 0.6 * np.sin(np.pi * v) ** 0.7
            a *= 0.45 * (0.5 + 0.8 * lines)
        else:                           # a pit box: stops, wheel guns, drips
            for c in (0.2, 0.8):
                a += np.clip(1.2 - np.abs(u - c) / 0.10, 0, 1) ** 0.5 * (0.35 + 0.65 * (np.abs(v - 0.72) < 0.10) + 0.5 * (np.abs(v - 0.22) < 0.09))
            a *= 0.6 * np.clip(v * 8, 0, 1) * np.clip((1 - v) * 8, 0, 1) * (0.5 + 0.7 * lines)
        a = np.clip(a * (0.45 + 0.9 * gr), 0, 1)
        im[:, k * 256:(k + 1) * 256, 3] = a * np.clip(np.minimum(u, 1 - u) * 20, 0, 1)
    Image.fromarray((np.clip(im, 0, 1) * 255).astype('uint8'), 'RGBA').save(os.path.join(OUT, 'marks.png'))


if __name__ == '__main__':
    kit()
    kerb()
    marks()
    json.dump({'cells': CELLS, 'gutter': G, 'size': 2048}, open(os.path.join(OUT, 'cells.json'), 'w'))
    print(sorted(os.listdir(OUT)))
