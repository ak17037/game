# Puts the photographs of pl_photo.py and two scanned fern fronds on one sheet.
#
#   python tools/blender/plants/pl_sheet.py
#
# Writes assets-src/plants/plants.png (1536 x 512, three cells) and assets/trees/plants.webp. The
# game lays the cells over its own drawn ones (src/render/scenery/foliageAtlas.js: L.grass,
# L.flowers, L.fern). The places inside a cell are PLANT in src/render/scenery/vegetation.js.
import os
import numpy as np
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); SRC = os.path.join(ROOT, 'assets-src', 'plants'); C = 512

def shrink(im, w, h, gain):
    """smaller, with colour from opaque pixels only; gain keeps thin blades from fading away"""
    d = np.asarray(im.convert('RGBA')).astype(np.float32) / 255; a = d[..., 3:]; pre = Image.fromarray((np.dstack([d[..., :3] * a, a]) * 255).astype(np.uint8), 'RGBA').resize((w, h), Image.BOX if im.width > w * 2 else Image.LANCZOS)
    q = np.asarray(pre).astype(np.float32) / 255; al = q[..., 3:]; return np.dstack([np.clip(q[..., :3] / np.maximum(al, .02), 0, 1), np.clip(al * gain, 0, 1)])
def lift(d, target, share, spread=1.0):
    """moves the green parts towards a mean colour (sRGB); petals only get brighter"""
    c = d[..., :3]; green = (c[..., 1] > c[..., 0] * .94) & (c[..., 1] > c[..., 2] * 1.05); m = green & (d[..., 3] > .5); mean = c[m].mean(0); k = green[..., None].astype(np.float32) * share; want = (c - mean) * spread + np.array(target) / 255; bright = np.clip(c * 1.55, 0, 1); d[..., :3] = np.clip(want * k + (c * (1 - share) + bright * share) * (1 - green[..., None]) + c * (green[..., None] - k), 0, 1); return d
def fill(d):
    """empty pixels take the mean of what stands near, so that no dark rim shows from afar"""
    c, a = d[..., :3], (d[..., 3:] > .3).astype(np.float32); p, w = c * a, a; out, have = p.copy(), a.copy(); r = 1
    while r < 256:
        s = sum(np.roll(np.roll(p, x, 1), y, 0) for x, y in ((r, 0), (-r, 0), (0, r), (0, -r))); t = sum(np.roll(np.roll(w, x, 1), y, 0) for x, y in ((r, 0), (-r, 0), (0, r), (0, -r))); p, w = p + s, w + t; new = np.where(w > 0, p / np.maximum(w, 1e-6), 0); out = np.where(have > 0, out, new); have = np.maximum(have, (w > 0).astype(np.float32)); r *= 2
    return np.dstack([np.where(a > 0, c, out), d[..., 3:]])

photo = lambda n: Image.open(os.path.join(SRC, 'photo', n + '.png')); G = (118, 148, 62); sheet = np.zeros((C, C * 3, 4), np.float32); put = lambda d, x, y: sheet.__setitem__((slice(y, y + d.shape[0]), slice(x, x + d.shape[1])), d)
for n, y, h, target in (('tall', 0, 230, (122, 138, 70)), ('turf_a', 231, 140, G), ('turf_b', 372, 140, (122, 146, 66))): put(lift(shrink(photo(n), C, h, 1.7), target, .9), 0, y)
for k, n in enumerate(('yellow', 'white', 'pink', 'orange')):
    d = shrink(photo(n), 254, 254, 1.6)
    if n == 'pink': c = d[..., :3]; dry = ((c[..., 0] > c[..., 1] * 1.12) & (c[..., 2] < c[..., 1] * .75))[..., None]; d[..., :3] = np.where(dry, c[..., 1:2] * np.array((.62, .92, .34)), c)  # the scan's leaves are orange below
    put(lift(d, (84, 108, 46), .9), C + k % 2 * 256 + 1, k // 2 * 256 + 1)
fern = Image.open(os.path.join(SRC, 'scans', 'fern_02', 'textures', 'fern_02_diff_1k.jpg')).convert('RGB'); a = Image.open(os.path.join(SRC, 'scans', 'fern_02', 'textures', 'fern_02_alpha_1k.png')); a = Image.fromarray((np.asarray(a).astype(np.float32) / (65535 if a.mode.startswith('I') else 255) * 255).astype(np.uint8)); fern.putalpha(a)
for k, (box, turn) in enumerate((((80, 90, 250, 985), -2.5), ((315, 10, 475, 790), 0))): im = fern.crop(box).rotate(turn, Image.BICUBIC); put(lift(shrink(im, 254, 510, 1.3), (112, 146, 58), .8), C * 2 + k * 256 + 1, 1)
for k in range(3): sheet[:, k * C:(k + 1) * C] = fill(sheet[:, k * C:(k + 1) * C])
im = Image.fromarray((np.clip(sheet, 0, 1) * 255).astype(np.uint8), 'RGBA'); im.save(os.path.join(SRC, 'plants.png')); out = os.path.join(ROOT, 'assets', 'trees', 'plants.webp'); im.save(out, quality=90, alpha_quality=95, method=4, exact=True); print('WROTE', os.path.getsize(out) // 1024, 'KB')
