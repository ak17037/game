# Draws the source textures of car_gt_v2 with numpy and Pillow (system Python):
#   python tools/blender/car_gt_v2/gt_textures.py
# trim_*   2048 x 2048  one atlas for every opaque part that is not body paint or wheel
# wheel_*  2048 x 1024  tyre strip, brake disc, rim metals
# live_*   1024 x 512   dash display and number plate as they look without the game
# lights   8 lamp cells; decals.png holds the lettering that gt_pack.py puts on the paint
# Everything is generated here. No scans, no photographs, only invented names.
import json
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', '..', 'assets-src', 'vehicles', 'car_gt_v2', 'textures')
os.makedirs(OUT, exist_ok=True)
F = lambda s, w=700: font('bahnschrift.ttf', s, w)

# name: x, y, width, height in pixels from the top left, and the period of its pattern
CELLS = {
    'carbon': (0, 0, 1024, 1024, 64), 'leather': (1024, 0, 512, 512, 256), 'suede': (1536, 0, 512, 512, 128), 'plastic': (1024, 512, 512, 512, 128), 'grille': (1536, 512, 512, 512, 128),
    'metal': (0, 1024, 512, 512, 256), 'fabric': (512, 1024, 512, 512, 128), 'worn': (1024, 1024, 512, 512, 256), 'webbing': (1536, 1024, 256, 512, 32), 'gloss': (1792, 1024, 256, 256, 128), 'soot': (1792, 1280, 256, 256, 128),
    'panel': (0, 1536, 512, 320, 0), 'sunstrip': (512, 1536, 1024, 160, 0), 'extlabel': (512, 1712, 512, 216, 0), 'emblem': (1536, 1536, 256, 256, 0), 'pad': (1792, 1536, 256, 256, 32),
}
WHEEL = {'tyre': (0, 0, 2048, 512, 0), 'disc': (0, 512, 512, 512, 0), 'rim': (512, 512, 512, 512, 256), 'cut': (1024, 512, 256, 256, 64), 'nut': (1280, 512, 256, 256, 64), 'caliper': (1024, 768, 256, 256, 64), 'bell': (1280, 768, 256, 256, 64), 'bolt': (1536, 512, 256, 256, 64)}


def font(name, size, weight):
    f = ImageFont.truetype(name, size)
    try:
        f.set_variation_by_axes([weight, 100])
    except Exception:
        pass
    return f


def noise(h, w, cells, seed, gain=0.55):
    """tileable value noise, octaves given as cells per side"""
    r, out, amp, tot = np.random.default_rng(seed), np.zeros((h, w)), 1.0, 0.0
    for c in cells:
        cy, cx = max(1, round(c * h / max(h, w))), max(1, round(c * w / max(h, w)))
        g = r.random((cy, cx))
        y, x = np.arange(h) * cy / h, np.arange(w) * cx / w
        iy, ix = y.astype(int), x.astype(int)
        fy, fx = (y - iy)[:, None], (x - ix)[None]
        fy, fx = fy * fy * (3 - 2 * fy), fx * fx * (3 - 2 * fx)
        a, b = g[iy][:, ix], g[iy][:, (ix + 1) % cx]
        c_, d = g[(iy + 1) % cy][:, ix], g[(iy + 1) % cy][:, (ix + 1) % cx]
        out += amp * ((a * (1 - fx) + b * fx) * (1 - fy) + (c_ * (1 - fx) + d * fx) * fy)
        tot += amp
        amp *= gain
    return out / tot


def normal(h, k):
    dx, dy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k, (np.roll(h, 1, 0) - np.roll(h, -1, 0)) * k
    n = np.stack([-dx, -dy, np.ones_like(h)], -1)
    return n / np.linalg.norm(n, axis=-1, keepdims=True) * 0.5 + 0.5


def scratches(h, w, n, seed, length=(20, 120), slope=0.25):
    im, r = Image.new('L', (w, h), 0), np.random.default_rng(seed)
    d = ImageDraw.Draw(im)
    for _ in range(n):
        x, y, l, s = r.random() * w, r.random() * h, r.uniform(*length), r.normal(0, slope)
        for ox in (-w, 0, w):
            for oy in (-h, 0, h):
                d.line([(x + ox, y + oy), (x + ox + l, y + oy + l * s)], fill=int(r.uniform(60, 220)), width=1)
    return np.asarray(im) / 255


class Sheet:
    def __init__(self, w, h):
        self.b, self.n, self.o = np.ones((h, w, 3)) * 0.5, np.ones((h, w, 3)) * [0.5, 0.5, 1.0], np.ones((h, w, 3)) * [1.0, 0.6, 0.0]

    def put(self, cell, base=None, height=None, rough=0.5, metal=0.0, ao=None, k=1.0, nrm=None):
        x, y, w, h, *_ = cell
        s = (slice(y, y + h), slice(x, x + w))
        if base is not None:
            base = np.asarray(base, float)
            self.b[s] = base[..., None] * np.ones(3) if base.ndim == 2 else base
        if height is not None:
            self.n[s] = normal(height, k)
        if nrm is not None:
            self.n[s] = nrm
        self.o[s] = np.stack([np.ones((h, w)) if ao is None else ao, np.ones((h, w)) * rough, np.ones((h, w)) * metal], -1)

    def save(self, name):
        for t, a in (('base', self.b), ('normal', self.n), ('orm', self.o)):
            Image.fromarray(np.clip(a * 255 + 0.5, 0, 255).astype('uint8')).save(os.path.join(OUT, f'{name}_{t}.png'))


def trim():
    S = Sheet(2048, 2048)
    # carbon: 2x2 twill, tows of 16 pixels, resin with fine swirl marks on top
    n, tow = 1024, 16
    y, x = np.mgrid[0:n, 0:n] / tow
    ix, iy = x.astype(int), y.astype(int)
    fx, fy = x - ix, y - iy
    warp = ((ix + iy) % 4) < 2
    across, run = np.where(warp, fx, fy), np.where(warp, (fy + (iy + ix) % 2) / 2, (fx + (iy + ix) % 2) / 2)
    h = (1 - (2 * across - 1) ** 4) * 0.6 + np.sin(np.pi * run) * 0.4
    fib = np.random.default_rng(1).random((n, n))
    big = noise(n, n, (4, 16, 64), 2)
    S.put(CELLS['carbon'], np.stack([np.where(warp, 0.262, 0.212) * (0.70 + 0.35 * h) * c + (fib - 0.5) * 0.02 + (big - 0.5) * 0.018 for c in (0.97, 0.99, 1.04)], -1), h, 0.42 + 0.16 * (big - 0.4) + 0.12 * scratches(n, n, 260, 3), 0.0, k=0.28)
    # leather: small cells with creases
    n = 512
    r = np.random.default_rng(4)
    pts = r.random((340, 2)) * 256
    Y, X = np.mgrid[0:256, 0:256]
    d1, d2 = np.full((256, 256), 1e9), np.full((256, 256), 1e9)
    for px, py in pts:
        dx, dy = np.abs(X - px), np.abs(Y - py)
        q = np.minimum(dx, 256 - dx) ** 2 + np.minimum(dy, 256 - dy) ** 2
        lo = q < d1
        d2, d1 = np.where(lo, d1, np.minimum(d2, q)), np.where(lo, q, d1)
    e = np.tile(np.clip((np.sqrt(d2) - np.sqrt(d1)) / 4.5, 0, 1) ** 0.6, (2, 2))
    S.put(CELLS['leather'], 0.80 + 0.14 * e + 0.08 * (noise(n, n, (8, 32), 5) - 0.5), e, 0.58 - 0.10 * e, 0.0, k=1.0)
    s = noise(n, n, (128, 256), 6)
    m = np.tile(noise(128, 128, (8, 16), 7), (4, 4))
    S.put(CELLS['suede'], 0.78 + 0.18 * m + 0.14 * (s - 0.5), s, 0.95, 0.0, k=1.0)
    g = np.tile(noise(128, 128, (32, 64), 8), (4, 4))
    S.put(CELLS['plastic'], 0.91 + 0.08 * (noise(n, n, (4, 16), 9) - 0.5), g, 0.60 + 0.14 * (g - 0.5) + 0.10 * scratches(n, n, 60, 10), 0.0, k=0.9)
    # grille: hexagon mesh over a dark void
    q = 4
    im = Image.new('L', (128 * q, 128 * q), 0)
    d = ImageDraw.Draw(im)
    c, cy = 64 * q, 64 * q
    for j in range(-1, 4):
        for i in range(-1, 4):
            x0, y0 = (i + (0.5 if j % 2 else 0)) * c, j * cy
            p = [(x0 + c * 0.5 * a, y0 + cy * b) for a, b in ((0, -0.667), (1, -0.333), (1, 0.333), (0, 0.667), (-1, 0.333), (-1, -0.333))]
            d.line(p + p[:2], fill=255, width=int(8 * q), joint='curve')
    a = np.tile(np.asarray(im.resize((128, 128), Image.LANCZOS)) / 255, (4, 4))
    S.put(CELLS['grille'], 0.020 + 0.230 * a, a, 0.45 * a + 0.95 * (1 - a), 0.5 * a, 0.1 + 0.9 * a, k=2.2)
    br = np.repeat(noise(512, 512, (256,), 11)[:, :1] * 0 + noise(512, 512, (256, 128), 12).mean(1, keepdims=True), 512, 1)
    br = br * 0.5 + np.asarray(Image.fromarray((np.random.default_rng(13).random((512, 512)) * 255).astype('uint8')).resize((512, 512))) / 255 * 0.0 + 0.5 * noise(512, 512, (8, 32), 14)
    sc = scratches(512, 512, 170, 15, (30, 200), 0.06)
    S.put(CELLS['metal'], 0.90 + 0.12 * (br - 0.5) + 0.08 * sc, sc * 0.4 + br * 0.3, 0.36 + 0.22 * (br - 0.5) + 0.16 * sc, 1.0, k=0.6)
    # driver suit: quilted aramid cloth
    y, x = np.mgrid[0:512, 0:512]
    weave = np.sin(x * np.pi / 2) * np.sin(y * np.pi / 2)
    quilt = np.minimum(np.abs(((x + y) % 128) - 64), np.abs(((x - y) % 128) - 64)) / 64
    qh = np.clip(quilt * 5, 0, 1) ** 0.6
    S.put(CELLS['fabric'], 0.92 - 0.14 * (1 - qh) + 0.03 * weave + 0.08 * (noise(512, 512, (8, 32), 16) - 0.5), qh + 0.06 * weave, 0.88, 0.0, k=1.8)
    # painted metal with chips down to the primer, dust and boot scuffs
    c = noise(512, 512, (24, 96, 256), 17, 0.75)
    chip = np.clip((c - 0.735) * 40, 0, 1)
    sc = scratches(512, 512, 110, 18, (20, 130), 0.5)
    dust = noise(512, 512, (2, 8, 32), 19)
    S.put(CELLS['worn'], np.stack([(0.92 - 0.12 * (dust - 0.45)) * (1 - chip) + chip * v - 0.10 * sc for v in (0.36, 0.34, 0.33)], -1), 1 - chip * 0.8 - sc * 0.15, 0.46 + 0.35 * chip + 0.25 * (dust - 0.45), 0.65 * chip, k=0.9)
    y, x = np.mgrid[0:512, 0:256]
    w = (np.sin((x + y) * np.pi / 8) * 0.5 + 0.5) * 0.6 + (np.sin(x * np.pi / 16) ** 2) * 0.4
    S.put(CELLS['webbing'], 0.74 + 0.24 * w, w, 0.82, 0.0, k=1.0)
    f = noise(256, 256, (4, 16), 20)
    S.put(CELLS['gloss'], 0.90 + 0.05 * (f - 0.5), f * 0.02, 0.14 + 0.10 * (f - 0.3), 0.0)
    S.put(CELLS['soot'], 0.05 + 0.05 * f, f, 0.95, 0.0)
    y, x = np.mgrid[0:256, 0:256]
    dots = np.clip(1.2 - np.hypot((x % 32) - 16, (y % 32) - 16) / 8, 0, 1)
    S.put(CELLS['pad'], 0.55 + 0.35 * dots, dots, 0.75, 0.0, k=1.5)

    def picture(cell, bg, draw, rough=0.45):
        x, y, w, h, *_ = CELLS[cell]
        im = Image.new('RGB', (w * 2, h * 2), bg)
        draw(ImageDraw.Draw(im), w * 2, h * 2)
        a = np.asarray(im.resize((w, h), Image.LANCZOS)) / 255
        S.put(CELLS[cell], a * (0.94 + 0.12 * (noise(h, w, (8, 32, 128), 21)[..., None] - 0.5)), None, rough, 0.0)
        S.n[y:y + h, x:x + w] = [0.5, 0.5, 1.0]

    def panel(d, w, h):
        d.rounded_rectangle([10, 10, w - 10, h - 10], 16, outline=(120, 124, 130), width=3)
        for j, (v, row) in enumerate(((0.76, ('MAIN', 'IGN', 'START', 'LIGHTS', 'WIPER')), (0.44, ('RADIO', 'DRINK', 'FIRE', 'PUMP', 'COOL')), (0.145, ('ABS', '', 'TC', '', 'MAP')))):
            us = (0.12, 0.31, 0.50, 0.69, 0.88) if j < 2 else (0.20, 0, 0.50, 0, 0.80)
            for u, t in zip(us, row):
                if not t:
                    continue
                cx, cy = u * w, (1 - v) * h
                d.text((cx, cy + 74 if j < 2 else cy - 66), t, font=F(27), fill=(232, 234, 236) if t != 'FIRE' else (255, 70, 50), anchor='mm')
                if j == 2:
                    for k in range(9):
                        a = np.radians(150 + k * 30)
                        d.line([(cx + 40 * np.cos(a), cy + 40 * np.sin(a)), (cx + 48 * np.cos(a), cy + 48 * np.sin(a))], fill=(225, 225, 225), width=4)
        d.line([(30, h * 0.41), (w - 30, h * 0.41)], fill=(90, 94, 100), width=2)
        d.line([(30, h * 0.695), (w - 30, h * 0.695)], fill=(90, 94, 100), width=2)
    picture('panel', (26, 28, 31), panel, 0.5)

    def strip(d, w, h):
        d.text((w / 2, h * 0.52), 'HORIZON', font=F(200), fill=(236, 238, 240), anchor='mm')
        for s in (0, 1):
            x = 90 if s == 0 else w - 390
            d.text((x + 150, h * 0.52), 'NORDTYRE' if s else 'HELIX', font=F(66), fill=(170, 174, 180), anchor='mm')
    picture('sunstrip', (9, 10, 12), strip, 0.3)

    def label(d, w, h):
        d.rectangle([0, 0, w, h], fill=(238, 236, 228))
        d.rectangle([0, 0, w, 96], fill=(190, 20, 16))
        d.text((w / 2, 50), 'EXTINGUISHER', font=F(80), fill=(255, 255, 255), anchor='mm')
        for i, t in enumerate(('PULL PIN', 'AIM LOW', 'FOAM 4 L')):
            d.text((60 + i * 330, 190), t, font=F(50), fill=(20, 20, 20), anchor='lm')
        d.rectangle([60, 270, w - 60, 280], fill=(190, 20, 16))
        d.text((60, 345), 'CHECK BEFORE EACH RACE', font=F(54), fill=(20, 20, 20), anchor='lm')
    picture('extlabel', (238, 236, 228), label, 0.4)

    def emblem(d, w, h):
        d.ellipse([20, 20, w - 20, h - 20], fill=(14, 15, 17), outline=(205, 208, 212), width=22)
        d.line([(120, 300), (256, 170), (392, 300)], fill=(226, 228, 232), width=44, joint='curve')
        d.line([(170, 360), (342, 360)], fill=(214, 60, 30), width=30)
    picture('emblem', (14, 15, 17), emblem, 0.3)
    S.save('trim')


def wheel():
    S = Sheet(2048, 1024)
    w, h = 2048, 512
    v = (np.arange(h) + 0.5)[:, None] / h
    tread = (v > 0.25) & (v < 0.75)
    # tread: torn, grained rubber with pick-up; sidewalls: rings and raised lettering
    grain = noise(h, w, (64, 256, 512), 31)
    gr2 = np.asarray(Image.fromarray((np.random.default_rng(32).random((h, 256)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC)) / 255
    marb = np.clip((noise(h, w, (48, 128), 33) - 0.66) * 9, 0, 1)
    ht = np.where(tread, 0.5 + 0.22 * (grain - 0.5) + 0.14 * (gr2 - 0.5) + 0.3 * marb, 0.5)
    lay = Image.new('L', (w, 128), 128)
    d = ImageDraw.Draw(lay)
    for y0, y1 in ((4, 8), (20, 22), (120, 123)):
        d.rectangle([0, y0, w, y1], fill=190)
    paint = Image.new('L', (w, 128), 0)
    p = ImageDraw.Draw(paint)
    for k in range(2):
        x = k * w // 2
        for c, val in ((d, 235), (p, 255)):
            c.text((x + 70, 76), 'NORDTYRE', font=F(72), fill=val, anchor='lm')
        d.text((x + 560, 64), 'RACE SLICK  M', font=F(34), fill=215, anchor='lm')
        d.text((x + 560, 98), '30/69-18  TUBELESS', font=F(24), fill=205, anchor='lm')
        for i in range(14):
            d.line([(x + 890 + i * 8, 48), (x + 880 + i * 8, 106)], fill=170, width=3)
    L, Pm = (np.asarray(q)[::-1, ::-1] / 255 for q in (lay, paint))     # letter tops point outwards
    ht[:128], ht[-128:] = L, L[::-1, ::-1]
    ht = np.asarray(Image.fromarray((np.clip(ht, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.8))) / 255
    base = np.repeat((np.where(tread, 0.150 + 0.060 * (grain - 0.5) - 0.04 * marb, 0.118) + 0.05 * (noise(h, w, (6, 24, 96), 34) - 0.5))[..., None], 3, -1)
    wear = np.clip(noise(128, w, (40, 160), 35) * 2.4 - 0.35, 0, 1)
    yel = (Pm * wear)[..., None]
    base[:128] = base[:128] * (1 - yel) + yel * [0.78, 0.60, 0.07]
    dust = np.clip((noise(h, w, (3, 12, 48), 36) - 0.42) * 1.6, 0, 1)[..., None] * np.where(tread, 0.25, 0.30)[..., None]
    base = base * (1 - dust * 0.35) + np.array([0.24, 0.20, 0.16]) * dust * 0.35
    S.put(WHEEL['tyre'], base, None, np.where(tread, 0.86, 0.72) + 0.12 * (grain - 0.5), 0.0, nrm=normal(ht, 2.4))
    # steel disc: drilled and slotted, blue heat tint near the edge
    n = 512
    y, x = (np.mgrid[0:n, 0:n] + 0.5) / n * 2 - 1
    r = np.hypot(x, y)
    im = Image.new('L', (n * 2, n * 2), 0)
    d = ImageDraw.Draw(im)
    for k in range(16):
        for t in np.linspace(0.64, 0.96, 40):
            a = 2 * np.pi * k / 16 + (t - 0.64) * 1.5
            cx, cy = n + t * n * np.cos(a), n + t * n * np.sin(a)
            d.ellipse([cx - 5, cy - 5, cx + 5, cy + 5], fill=170)
        for j in range(3):
            t, a = 0.68 + j * 0.115, 2 * np.pi * (k + 0.5) / 16 + (j * 0.115) * 1.5
            cx, cy = n + t * n * np.cos(a), n + t * n * np.sin(a)
            d.ellipse([cx - 12, cy - 12, cx + 12, cy + 12], fill=255)
    hole = np.asarray(im.resize((n, n), Image.LANCZOS)) / 255
    ring, sw = np.sin(r * 520) * 0.5 + 0.5, noise(n, n, (8, 32), 37)
    b = 0.66 + 0.05 * (ring - 0.5) + 0.08 * (sw - 0.5)
    hot = np.clip(1 - np.abs(r - 0.93) / 0.10, 0, 1)
    b3 = b[..., None] * (1 - hot[..., None] * [0.10, 0.10, -0.06])
    S.put(WHEEL['disc'], b3 * (1 - hole[..., None]) + 0.015 * hole[..., None], None, 0.34 + 0.10 * (sw - 0.5) + 0.12 * ring + 0.5 * hole, 1.0 * (1 - hole), nrm=normal((1 - hole) + ring * 0.03, 3.0))
    f = noise(512, 512, (4, 16, 64), 38)
    bd = np.clip((noise(512, 512, (3, 12, 96), 39) - 0.40) * 1.5, 0, 1)      # brake dust
    S.put(WHEEL['rim'], np.stack([(0.330 + 0.03 * (f - 0.5)) * (1 - 0.4 * bd) + c * 0.4 * bd for c in (0.300, 0.255, 0.215)], -1), None, 0.34 + 0.40 * bd, 0.85 * (1 - 0.7 * bd))
    f = noise(256, 256, (8, 64), 40)
    ln = np.sin(np.arange(256) * np.pi / 4)[:, None] * 0.5 + 0.5
    S.put(WHEEL['cut'], 0.84 + 0.06 * ln + 0.06 * (f - 0.5), None, 0.24 + 0.1 * f, 1.0)
    S.put(WHEEL['nut'], np.stack([(0.80 + 0.1 * (f - 0.5)) * c for c in (1.0, 0.24, 0.12)], -1), None, 0.30 + 0.1 * f, 1.0)
    S.put(WHEEL['caliper'], np.stack([(0.90 + 0.08 * (f - 0.5)) * c for c in (1.0, 0.68, 0.08)], -1), None, 0.34 + 0.2 * f, 0.0)
    S.put(WHEEL['bell'], 0.30 + 0.06 * f, None, 0.45, 0.8)
    S.put(WHEEL['bolt'], 0.88 + 0.06 * f, None, 0.25, 1.0)
    S.save('wheel')


def live():
    base, em = Image.new('RGB', (1024, 512), (4, 5, 7)), Image.new('RGB', (1024, 512), (0, 0, 0))
    d = ImageDraw.Draw(em)
    d.rectangle([0, 0, 511, 271], fill=(3, 5, 9))
    for i in range(24):
        c = (30, 190, 80) if i < 13 else (240, 160, 30) if i < 19 else (240, 40, 30)
        d.rectangle([14 + i * 20.4, 12, 28 + i * 20.4, 34], fill=c if i < 9 else tuple(v // 7 for v in c))
    d.text((256, 128), '3', font=F(150), fill=(245, 248, 252), anchor='mm')
    for x, a, b in ((92, '186', 'KM/H'), (420, '7200', 'RPM')):
        d.text((x, 108), a, font=F(66), fill=(245, 248, 252), anchor='mm')
        d.text((x, 156), b, font=F(24), fill=(120, 140, 160), anchor='mm')
    d.rectangle([14, 200, 498, 203], fill=(255, 140, 20))
    for x, t in ((70, 'L 2'), (256, '1:42.6'), (440, 'P 4')):
        d.text((x, 236), t, font=F(44), fill=(225, 232, 240), anchor='mm')
    d = ImageDraw.Draw(base)
    d.rounded_rectangle([522, 8, 1010, 340], 26, fill=(236, 237, 234))
    d.rectangle([522, 270, 1010, 340], fill=(14, 15, 17))
    d.text((766, 142), '17', font=F(270), fill=(12, 13, 15), anchor='mm')
    d.text((766, 306), 'HORIZON GT', font=F(46), fill=(236, 237, 234), anchor='mm')
    base.save(os.path.join(OUT, 'live_base.png'))
    em.save(os.path.join(OUT, 'live_emit.png'))
    lb, le = Image.new('RGB', (128, 16)), Image.new('RGB', (128, 16))
    cols = (((230, 235, 242), (255, 250, 240)), ((225, 230, 238), (240, 246, 255)), ((90, 6, 6), (255, 10, 4)), ((80, 5, 5), (70, 3, 1)), ((120, 60, 6), (40, 14, 0)), ((120, 60, 6), (40, 14, 0)), ((90, 6, 6), (60, 3, 1)), ((40, 40, 42), (0, 0, 0)))
    for i, (b, e) in enumerate(cols):
        ImageDraw.Draw(lb).rectangle([i * 16, 0, i * 16 + 15, 15], fill=b)
        ImageDraw.Draw(le).rectangle([i * 16, 0, i * 16 + 15, 15], fill=e)
    lb.save(os.path.join(OUT, 'lights_base.png'))
    le.save(os.path.join(OUT, 'lights_emit.png'))


def decals():
    """white on black: lettering for the paint, one line per 128 pixels"""
    im = Image.new('L', (1024, 768), 0)
    d = ImageDraw.Draw(im)
    for i, t in enumerate(('NORDTYRE', 'ORBIT FUEL', 'APEX TIMING', 'HELIX', 'KESTREL', 'HORIZON GT')):
        s = 118
        while d.textlength(t, font=F(s)) > 1000:
            s -= 2
        d.text((512, i * 128 + 66), t, font=F(s), fill=255, anchor='mm')
    im.save(os.path.join(OUT, 'decals.png'))


if __name__ == '__main__':
    for fn in (trim, wheel, live, decals):
        fn()
    json.dump({'trim': CELLS, 'wheel': WHEEL}, open(os.path.join(OUT, 'cells.json'), 'w'))
    print(sorted(os.listdir(OUT)))
