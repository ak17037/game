# Draws the tiling and detail textures of the supercar (system Python with Pillow
# and numpy, not Blender):  python tools/supercar/textures.py
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'textures')
rng = np.random.default_rng(12)


def save(name, a):
    if isinstance(a, np.ndarray):
        a = Image.fromarray(np.clip(a * 255 + 0.5, 0, 255).astype('uint8'))
    a.save(os.path.join(OUT, name + '.png'))


def normal(h, strength, wrap_x=True, wrap_y=True):
    """OpenGL-style normal map from a height field"""
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * strength
    dy = (np.roll(h, 1, 0) - np.roll(h, -1, 0)) * strength
    if not wrap_x:
        dx[:, 0] = dx[:, -1] = 0
    if not wrap_y:
        dy[0] = dy[-1] = 0
    n = np.stack([-dx, -dy, np.ones_like(h)], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return n * 0.5 + 0.5


def grey(v):
    return np.repeat(v[..., None], 3, -1)


def orm(rough, metal, ao=None):
    return np.stack([ao if ao is not None else np.ones_like(rough), rough, metal * np.ones_like(rough)], -1)


def noise(n, octaves, seed=0):
    r = np.random.default_rng(seed)
    out, amp, tot = np.zeros((n, n)), 1.0, 0
    for o in octaves:
        g = r.random((o, o))
        im = np.array(Image.fromarray((np.pad(g, 2, mode='wrap') * 255).astype('uint8')).resize(((o + 4) * n // o, (o + 4) * n // o), Image.BICUBIC)) / 255
        k = 2 * n // o
        out += amp * im[k:k + n, k:k + n]
        tot += amp
        amp *= 0.6
    return out / tot


def carbon(n=512, tows=8):
    """2x2 twill: every tow passes over two and under two, shifted by one"""
    y, x = np.mgrid[0:n, 0:n] / n * tows
    ix, iy = x.astype(int), y.astype(int)
    fx, fy = x - ix, y - iy
    warp = ((ix + iy) % 4) < 2  # tow runs along y
    # each tow is a flat, slightly rounded ribbon that dives at its ends
    across = np.where(warp, fx, fy)
    run = np.where(warp, (fy + ((iy + ix) % 2)) / 2, (fx + ((iy + ix) % 2)) / 2)
    h = (1 - (2 * across - 1) ** 4) * 0.55 + np.sin(np.pi * np.clip(run, 0, 1)) * 0.45
    fibre = np.where(warp, np.sin(x * 2 * np.pi * 14), np.sin(y * 2 * np.pi * 14)) * 0.018
    base = np.where(warp, 0.150, 0.088) * (0.72 + 0.35 * h) + fibre * 0.35 + (noise(n, (64, 128), 3) - 0.5) * 0.02
    save('carbon_basecolor', grey(base) * [0.96, 0.99, 1.05])
    save('carbon_normal', normal(h + fibre, 3.2 * n / 512))


def tyre(w=2048, h=512):
    """u: half the circumference; v: inner sidewall, tread, outer sidewall"""
    ht = np.full((h, w), 0.5)
    v = (np.arange(h) + 0.5) / h
    u = np.arange(w) / w
    U, V = np.meshgrid(u, v)
    # tread pattern: swept lateral cuts in the ribs, sipes between them
    t = (V - 0.25) / 0.5  # 0..1 over the tread
    c = 2 * t - 1
    tread = (t > 0) & (t < 1)
    n = 30
    sweep = 0.55 * np.abs(c) ** 1.25 * np.sign(c) * 0 + 0.55 * np.abs(c) ** 1.2
    ph = (U * n + sweep) % 1
    ph2 = (U * n + sweep + 0.5) % 1
    big = (np.abs(ph - 0.5) < 0.085) & (np.abs(c) > 0.30) & (np.abs(c) < 0.955)
    sipe = (np.abs(ph2 - 0.5) < 0.028) & (np.abs(c) > 0.12) & (np.abs(c) < 0.9)
    ht[tread & big] = 0.0
    ht[tread & sipe] = 0.12
    img = Image.fromarray((ht * 255).astype('uint8'))
    d = ImageDraw.Draw(img)
    # raised lettering and rings on the sidewalls
    font = ImageFont.truetype('bahnschrift.ttf', 52)
    try:
        font.set_variation_by_axes([700, 100])
    except Exception:
        pass
    small = ImageFont.truetype('bahnschrift.ttf', 20)
    layer = Image.new('L', (w, 128), 128)
    dl = ImageDraw.Draw(layer)
    for y0, y1 in ((8, 11), (112, 116)):
        dl.rectangle([0, y0, w, y1], fill=200)
    for k in range(2):
        x = k * w // 2
        dl.text((x + 90, 62), 'NORDTYRE', font=font, fill=235, anchor='lm')
        dl.text((x + 455, 62), 'P-ZR', font=font, fill=235, anchor='lm')
        dl.text((x + 640, 50), '265/35 R21  103Y', font=small, fill=215, anchor='lm')
        dl.text((x + 640, 76), 'TUBELESS  RADIAL', font=small, fill=215, anchor='lm')
        for i in range(20):
            dl.line([(x + 850 + i * 8, 34), (x + 840 + i * 8, 92)], fill=175, width=3)
    # v grows upwards in uv space while image rows grow downwards: the last quarter of v is the top
    a = np.array(img)[::-1].copy()
    outer = np.array(layer)
    a[:128] = outer
    a[-128:] = np.array(layer.transpose(Image.ROTATE_180))
    hh = np.array(Image.fromarray(a).filter(ImageFilter.GaussianBlur(1.0))) / 255
    save('tyre_normal', normal(hh, 3.0, wrap_y=False))
    wear = noise(512, (8, 32, 128), 5)
    wear = np.array(Image.fromarray((wear * 255).astype('uint8')).resize((w, h))) / 255
    base = 0.105 + (wear - 0.5) * 0.03 + (hh - 0.5) * 0.05
    side = np.zeros((h, 1))
    side[:128] = side[-128:] = 1
    white = (outer > 225)
    base[:128][white] = 0.16
    save('tyre_basecolor', grey(base))
    rough = 0.90 - 0.12 * side * 1.0 + (wear - 0.5) * 0.10
    save('tyre_orm', orm(np.clip(rough, 0, 1) * np.ones((h, w)), 0.0))


def brake_disc(n=512):
    y, x = (np.mgrid[0:n, 0:n] + 0.5) / n * 2 - 1
    r, a = np.hypot(x, y), np.arctan2(y, x)
    hole = np.zeros((n, n))
    im = Image.new('L', (n * 2, n * 2), 0)
    d = ImageDraw.Draw(im)
    for k in range(18):
        for j in range(4):
            rr = 0.60 + j * 0.105
            aa = 2 * np.pi * (k / 18 + j * 0.0165)
            cx, cy = n + rr * n * np.cos(aa), n + rr * n * np.sin(aa)
            d.ellipse([cx - 13, cy - 13, cx + 13, cy + 13], fill=255)
    hole = np.array(im.resize((n, n), Image.LANCZOS)) / 255
    ring = np.sin(r * 420) * 0.5 + 0.5
    sw = noise(n, (16, 64), 8)
    base = 0.30 + 0.035 * (ring - 0.5) + 0.06 * (sw - 0.5)
    base = base * (1 - hole) + 0.012 * hole
    save('disc_basecolor', grey(base) * [1.0, 0.985, 0.96])
    save('disc_normal', normal((1 - hole) * 1.0 + ring * 0.03, 4.0, False, False))
    save('disc_orm', orm(0.40 + 0.10 * (sw - 0.5) + 0.5 * hole, 0.75 * (1 - hole)))


def leather(n=512):
    r = np.random.default_rng(4)
    pts = r.random((900, 2)) * n
    Y, X = np.mgrid[0:n, 0:n]
    d1, d2 = np.full((n, n), 1e9), np.full((n, n), 1e9)
    for px, py in pts:
        dx = np.abs(X - px)
        dy = np.abs(Y - py)
        q = np.minimum(dx, n - dx) ** 2 + np.minimum(dy, n - dy) ** 2
        lo = q < d1
        d2 = np.where(lo, d1, np.minimum(d2, q))
        d1 = np.where(lo, q, d1)
    edge = np.clip((np.sqrt(d2) - np.sqrt(d1)) / 5.0, 0, 1)
    h = edge ** 0.6 + 0.2 * noise(n, (64, 128), 6)
    save('leather_normal', normal(h, 1.1))


def alcantara(n=256):
    h = r = np.random.default_rng(9).random((n, n))
    im = Image.fromarray((np.pad(r, 8, mode='wrap') * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))
    h = np.array(im)[8:-8, 8:-8] / 255
    h = (h - h.min()) / (h.max() - h.min())
    save('alcantara_normal', normal(h, 1.6))


def grille(w=256):
    """hexagon mesh: thin ribs over a black void; tiles in both directions"""
    s = 4
    hh = int(round(w / np.sqrt(3) * 2 / 2)) * 1
    W, H = w * s, 256 * s
    im = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(im)
    # flat-top hexagons on a 2 x 2 brick grid stretched to a square tile
    nx, ny = 4, 4
    cx, cy = W / nx, H / ny
    for j in range(-1, ny + 2):
        for i in range(-1, nx + 2):
            x0, y0 = (i + (0.5 if j % 2 else 0)) * cx, j * cy
            p = [(x0 + cx * 0.5 * a, y0 + cy * b) for a, b in ((0, -0.667), (1, -0.333), (1, 0.333), (0, 0.667), (-1, 0.333), (-1, -0.333))]
            d.line(p + [p[0], p[1]], fill=255, width=int(13 * s / 4 * 1.6), joint='curve')
    a = np.array(im.resize((w, 256), Image.LANCZOS)) / 255
    soft = np.array(im.resize((w, 256), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.6))) / 255
    save('grille_basecolor', grey(0.004 + 0.075 * a))
    save('grille_normal', normal(soft, 3.0))
    save('grille_orm', orm(0.42 * a + 0.95 * (1 - a), 0.6 * a, 0.12 + 0.88 * a))


def displays():
    W, H = 1024, 352
    im = Image.new('RGB', (W, H), (3, 5, 9))
    d = ImageDraw.Draw(im)
    f = lambda s: ImageFont.truetype('bahnschrift.ttf', s)
    white, dim, acc, red = (235, 242, 250), (88, 104, 124), (60, 190, 255), (255, 66, 48)
    # rev band across the top
    n = 46
    for i in range(n):
        t = i / (n - 1)
        x = 40 + i * 20.6
        hh = 34 + 26 * t ** 2
        on = t < 0.30
        col = red if t > 0.86 else (255, 196, 60) if t > 0.74 else acc
        d.polygon([(x, 84), (x + 14, 84), (x + 18, 84 - hh), (x + 4, 84 - hh)], fill=col if on or t > 0.86 else tuple(c // 5 for c in col))
    for k in range(0, 10):
        d.text((40 + k * 104, 104), str(k), font=f(24), fill=dim if k < 8 else red, anchor='mm')
    d.text((512, 212), 'N', font=f(176), fill=white, anchor='mm')
    d.text((512, 320), 'SPORT', font=f(28), fill=acc, anchor='mm')
    d.text((210, 200), '0', font=f(112), fill=white, anchor='mm')
    d.text((210, 268), 'km/h', font=f(28), fill=dim, anchor='mm')
    for i, (a, b) in enumerate((('OIL', '96°'), ('WATER', '88°'), ('FUEL', '45 L'))):
        y = 156 + i * 58
        d.text((724, y), a, font=f(26), fill=dim, anchor='lm')
        d.text((972, y), b, font=f(38), fill=white, anchor='rm')
        d.line([(724, y + 28), (972, y + 28)], fill=(30, 40, 54), width=2)
    im.save(os.path.join(OUT, 'display_cluster.png'))
    W, H = 512, 614
    im = Image.new('RGB', (W, H), (4, 7, 12))
    d = ImageDraw.Draw(im)
    d.text((28, 40), '20:24', font=f(30), fill=white, anchor='lm')
    d.text((484, 40), '21°C', font=f(30), fill=dim, anchor='rm')
    # track map tile
    d.rounded_rectangle([20, 76, 492, 372], 22, fill=(11, 18, 28))
    pts = [(110, 330), (96, 200), (150, 118), (260, 112), (300, 168), (390, 150), (430, 220), (380, 300), (280, 282), (220, 340)]
    k = len(pts)
    sm = []
    for i in range(k):
        p = [np.array(pts[(i + j) % k], float) for j in (-1, 0, 1, 2)]
        for s in range(16):
            t = s / 16
            sm.append(tuple(0.5 * (2 * p[1] + (p[2] - p[0]) * t + (2 * p[0] - 5 * p[1] + 4 * p[2] - p[3]) * t * t + (3 * p[1] - p[0] - 3 * p[2] + p[3]) * t ** 3)))
    d.line(sm + sm[:2], fill=(70, 88, 110), width=14, joint='curve')
    d.line(sm[:70], fill=acc, width=14, joint='curve')
    d.ellipse([sm[70][0] - 13, sm[70][1] - 13, sm[70][0] + 13, sm[70][1] + 13], fill=white)
    for i, (t, on) in enumerate((('RACE', 1), ('AERO', 0), ('DIFF', 0), ('TYRE', 0))):
        x, y = 20 + (i % 2) * 242, 392 + (i // 2) * 104
        d.rounded_rectangle([x, y, x + 230, y + 90], 18, fill=(150, 26, 18) if on else (16, 25, 38))
        d.text((x + 115, y + 46), t, font=f(34), fill=white if on else (150, 168, 188), anchor='mm')
    im.save(os.path.join(OUT, 'display_centre.png'))


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for fn in (carbon, tyre, brake_disc, leather, alcantara, grille, displays):
        fn()
    print('textures:', ', '.join(sorted(os.listdir(OUT))))
