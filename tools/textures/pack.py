"""Packs CC0 scans from ambientCG.com into the few pictures the game reads.

  python tools/textures/pack.py <folder with the unpacked scans> <output folder>

Every surface becomes two pictures:
  a   colour (sRGB) + height
  b   normal x, y + roughness + ambient occlusion
encode.mjs then turns them into KTX2 files. SOURCES.md lists the scans.
"""
import glob
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)


def read(scan, kind, size, grey):
    hit = glob.glob(f'{SRC}/{scan}*/*_{kind}.jpg')
    if not hit:
        return None
    im = Image.open(hit[0]).convert('L' if grey else 'RGB').resize((size, size), Image.LANCZOS)
    return np.asarray(im, np.float32) / 255


to_linear = lambda c: np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
to_srgb = lambda c: np.where(c <= 0.0031308, c * 12.92, 1.055 * np.clip(c, 0, None) ** (1 / 2.4) - 0.055)


def flatten(lin, size):
    """Takes out light and dark areas as large as the tile: they are what shows a repeat."""
    f = np.fft.fftfreq(size) * size
    keep = np.exp(-(f[:, None] ** 2 + f[None, :] ** 2) / (2 * 2.2 ** 2))[..., None]
    small = np.fft.ifft2(np.fft.fft2(lin, axes=(0, 1)) * keep, axes=(0, 1)).real
    return lin * (lin.mean((0, 1)) / np.maximum(small, 1e-2)) ** 0.75


def surface(scan, size, mean=None, colour=1.0, even=True, contrast=1.0, rough=None, shade=0.0):
    """mean: average brightness (linear) of the result; colour: how much of the scan's own hue stays"""
    lin = to_linear(read(scan, 'Color', size, False))
    if even:
        lin = flatten(lin, size)
    grey = lin @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    lin = grey[..., None] + (lin - grey[..., None]) * colour
    if mean:
        avg = grey.mean()
        lin = avg * np.clip(lin / avg, 1e-3, None) ** contrast
        lin = lin * (mean / (lin @ np.array([0.2126, 0.7152, 0.0722], np.float32)).mean())
    if shade:
        relief = read(scan, 'Displacement', size, True)
        lin = lin * ((1 - shade) + shade * (relief / relief.mean()))[..., None]
    height = read(scan, 'Displacement', size, True)
    lo, hi = np.percentile(height, [0.5, 99.5])
    height = np.clip((height - lo) / max(hi - lo, 1e-3), 0, 1)
    n = read(scan, 'NormalGL', size, False)
    r = read(scan, 'Roughness', size, True)
    ao = read(scan, 'AmbientOcclusion', size, True)
    if ao is None:
        ao = np.ones_like(r)
    if rough:
        r = np.clip(rough + (r - r.mean()), 0.05, 1)
    a = np.dstack([to_srgb(np.clip(lin, 0, 1)), height])
    return a, np.dstack([n[..., 0], n[..., 1], r, ao])


def balanced(pair, mean=0.45):
    lin = to_linear(pair[0][..., :3])
    pair[0][..., :3] = to_srgb(np.clip(lin * mean / lin.mean((0, 1)), 0, 1))
    return pair


def write(name, pair):
    for part, px in zip('ab', pair):
        Image.fromarray((np.clip(px, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA').save(f'{OUT}/{name}_{part}.png')
    print(name, 'mean', np.round(pair[0].mean((0, 1)), 3), 'rough', round(float(pair[1][..., 2].mean()), 2))


def slope(h, k):
    return 0.5 - (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k, 0.5 + (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k


def decals(size=512):
    """Four things that lie on a road: a worn-off top layer, oil, a sealed crack, a repair."""
    out = np.zeros((size * 2, size * 2, 4), np.float32), np.zeros((size * 2, size * 2, 4), np.float32)
    out[1][:] = 0.5, 0.5, 0.9, 1
    rng = np.random.default_rng(17037)

    def put(slot, col, alpha, nx, ny, rough):
        y, x = (slot // 2) * size, (slot % 2) * size
        edge = np.minimum.reduce([*np.meshgrid(*[np.minimum(np.arange(size), size - 1 - np.arange(size))] * 2)])
        out[0][y:y + size, x:x + size] = np.dstack([to_srgb(np.clip(col, 0, 1)), alpha * np.clip((edge - 3) / 6, 0, 1)])
        out[1][y:y + size, x:x + size] = np.dstack([nx, ny, rough, np.ones_like(rough)])

    c, n = to_linear(read('AsphaltDamage001', 'Color', size, False)), read('AsphaltDamage001', 'NormalGL', size, False)
    o = read('AsphaltDamage001', 'Opacity', size, True)
    put(0, c * 0.085 / max(1e-3, (c.mean(-1) * o).sum() / o.sum()), o, n[..., 0], n[..., 1], read('AsphaltDamage001', 'Roughness', size, True))
    # oil that has soaked in: drops and one larger spot, soft at the rim
    y, x = np.mgrid[0:size, 0:size] / size - 0.5
    oil = np.zeros((size, size))
    for k in range(34):
        r, a, w = (0.0, 0.0, 0.15) if k == 0 else (rng.random() ** 0.6 * 0.36, rng.random() * 6.28, 0.008 + rng.random() ** 3 * 0.07)
        dx, dy = x - np.cos(a) * r, y - np.sin(a) * r
        oil = np.maximum(oil, np.clip(1.6 - np.hypot(dx, dy * (0.7 + 0.5 * rng.random())) / w, 0, 1) * (0.5 + 0.4 * rng.random()))
    put(1, np.full((size, size, 3), 0.020), oil, np.full_like(oil, 0.5), np.full_like(oil, 0.5), np.full_like(oil, 0.45))
    # tar run along a crack that wanders the length of the tile
    im = Image.new('L', (size * 2, size * 2), 0)
    d = ImageDraw.Draw(im)
    for start, wide in ((0.5, 15), (0.5, 11)):
        x, pts = size * 2 * start, []
        for y in range(-20, size * 2 + 40, 26):
            pts.append((x, y))
            x = np.clip(x + rng.normal(0, 17), size * 0.5, size * 1.5)
        d.line(pts, fill=255, width=wide, joint='curve')
    tar = np.asarray(im.filter(ImageFilter.GaussianBlur(2.2)).resize((size, size), Image.LANCZOS), np.float32) / 255
    nx, ny = slope(tar, 0.7)
    put(2, np.full((size, size, 3), 0.013), np.clip(tar * 1.5, 0, 1), nx, ny, 0.42 + 0.25 * rng.random((size, size)))
    # newer asphalt laid into a cut, its joint closed with tar
    a, b = surface('Asphalt031', size, 0.050, 0.4)
    yy, xx = np.mgrid[0:size, 0:size] / size - 0.5
    wob = np.asarray(Image.fromarray(rng.random((24, 24)).astype(np.float32)).resize((size, size), Image.BICUBIC)) * 0.012
    box = np.maximum(np.abs(xx) - 0.44, np.abs(yy) - 0.45) + wob
    joint = np.exp(-((box + 0.010) / 0.008) ** 2)
    col = to_linear(a[..., :3]) * (1 - joint[..., None]) + 0.012 * joint[..., None]
    put(3, col, np.clip(-box / 0.006, 0, 1), b[..., 0], b[..., 1], b[..., 2] * (1 - joint) + 0.45 * joint)
    return out


def rooms(size=256):
    """Back walls of four rooms, seen from the window: soft shapes, no more than a glance shows."""
    s = size * 4
    out = Image.new('RGB', (s * 4, s))
    sets = [((196, 184, 165), 'sofa'), ((158, 171, 178), 'shelf'), ((205, 196, 178), 'table'), ((176, 160, 148), 'office')]
    for k, (wall, kind) in enumerate(sets):
        im = Image.new('RGB', (s, s), wall)
        d = ImageDraw.Draw(im)
        R = lambda x0, y0, x1, y1, c, r=8: d.rounded_rectangle([x0 * s, y0 * s, x1 * s, y1 * s], r, fill=c)
        R(0, 0.94, 1, 1, tuple(int(v * 0.8) for v in wall), 0)
        if kind == 'sofa':
            R(.12, .62, .80, .90, (88, 98, 110), 40); R(.10, .70, .20, .94, (76, 85, 96), 30); R(.74, .70, .84, .94, (76, 85, 96), 30)
            R(.24, .60, .40, .74, (190, 120, 70), 26); R(.30, .20, .62, .44, (60, 50, 44)); R(.32, .22, .60, .42, (150, 165, 160)); R(.89, .30, .91, .94, (50, 46, 42)); R(.84, .20, .96, .33, (250, 226, 180), 20)
        elif kind == 'shelf':
            R(.10, .14, .62, .96, (112, 84, 58))
            for r in range(4):
                R(.12, .17 + r * .195, .60, .345 + r * .195, (62, 46, 32), 2)
                x = .13
                rng = np.random.default_rng(r + 5)
                while x < .56:
                    w = .014 + rng.random() * .02
                    R(x, .345 + r * .195 - .08 - rng.random() * .07, x + w, .345 + r * .195, tuple(int(v) for v in 60 + rng.random(3) * 140), 2)
                    x += w + (.05 if rng.random() < .15 else .002)
            R(.70, .55, .92, .96, (90, 116, 82), 60); R(.76, .84, .87, .96, (150, 96, 70))
        elif kind == 'table':
            R(.18, .66, .82, .70, (120, 82, 50)); R(.22, .70, .25, .95, (100, 68, 42)); R(.75, .70, .78, .95, (100, 68, 42))
            for x in (.28, .60):
                R(x, .52, x + .13, .95, (74, 58, 46), 14)
            R(.49, 0, .505, .26, (50, 48, 46), 0); R(.42, .25, .58, .34, (250, 232, 190), 30); R(.66, .16, .86, .40, (70, 90, 110)); R(.44, .58, .54, .66, (180, 70, 60), 10)
        else:
            R(.10, .62, .90, .66, (196, 194, 188)); R(.14, .66, .18, .96, (110, 112, 114)); R(.82, .66, .86, .96, (110, 112, 114))
            for x in (.20, .56):
                R(x, .40, x + .24, .58, (26, 30, 36)); R(x + .015, .415, x + .225, .565, (96, 140, 176)); R(x + .10, .58, x + .14, .62, (40, 42, 46))
            R(.02, .10, .10, .96, (150, 152, 152)); R(.36, .56, .52, .96, (44, 48, 56), 30)
        soft = np.asarray(im.filter(ImageFilter.GaussianBlur(s / 260)), np.float32)
        y = np.linspace(1.05, 0.72, s)[:, None, None]
        out.paste(Image.fromarray(np.clip(soft * y, 0, 255).astype(np.uint8)), (k * s, 0))
    out.resize((size * 4, size), Image.LANCZOS).convert('RGBA').save(f'{OUT}/rooms_a.png')


write('road', surface('Asphalt031', 2048, 0.40, 0.5, contrast=1.25))
for k, (scan, *o) in enumerate([('Grass004', 0.30, 1.0), ('Ground103', 0.30, 0.9), ('Gravel023', 0.40, 0.9), ('Concrete034', 0.45, 0.7)]):
    write(f'ground{k}', surface(scan, 1024, *o))
# walls: the same grey on average, the colour of the house is multiplied in
for k, (scan, o) in enumerate([('Plaster001', {}), ('Bricks097', dict(colour=0.75, even=False, contrast=0.8)), ('Concrete031', dict(contrast=0.8)), ('CorrugatedSteel005', dict(colour=0.5, contrast=0.5, shade=0.45)),
                               ('Planks021', dict(colour=0.5)), ('RoofingTiles006', dict(colour=0.25, even=False, shade=0.7)), ('RoofingTiles003', dict(colour=0.4, even=False, contrast=0.85)), ('PavingStones070', dict(colour=0.6))]):
    write(f'wall{k}', balanced(surface(scan, 512, 0.45, **{'colour': 0.5, **o})))
write('decal', decals())
rooms()
