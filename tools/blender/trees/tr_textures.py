# Paints the foliage sheet of the trees: twigs put together from scanned leaves, bark, needles
# and palm fronds.
#
#   python tools/blender/trees/tr_textures.py
#
# Reads the CC0 scans in assets-src/scans (list in assets-src/CREDITS.md), writes
# assets-src/trees/foliage.png (4096 x 2048, 8 x 4 cells) and assets/trees/foliage.webp. The game
# (src/render/scenery/foliageAtlas.js) lays these cells over its own drawn ones; the third row
# stays empty, it takes the pictures of the trees that the game makes itself.
import glob, math, os, random, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
SCANS, SRC, OUT = (os.path.join(ROOT, *p) for p in (('assets-src', 'scans'), ('assets-src', 'trees'), ('assets', 'trees')))
CELL, Q = 512, 1024  # cells are painted at twice their size

# cell numbers, as in src/render/scenery/atlasMap.js
CELLS = dict(leafA=0, leafB=1, needle=2, frond=3, bush=6, bark=8, birch=9, hedge=10,
             beech=24, plane=25, birchleaf=26, pine=27, cypress=28, barkPlane=29, barkPalm=30, barkPine=31)

# ---------------------------------------------------------------- scanned leaves
def sprites(name, turn, least=6000):
    """the single leaves of a scan, stalk down"""
    f = lambda k: glob.glob(os.path.join(SCANS, name, f'*{k}*'))[0]
    rgb = np.asarray(Image.open(f('Color')).convert('RGB')); a = np.asarray(Image.open(f('Opacity')).convert('L'))
    # islands of the cut-out, found on a quarter of the pixels
    small = Image.fromarray(((a > 90) * 255).astype(np.uint8)).resize((a.shape[1] // 4, a.shape[0] // 4), Image.BOX).point(lambda v: 255 if v > 60 else 0); out = []
    while True:
        s = np.asarray(small); i = int(s.argmax())
        if s.flat[i] != 255: break
        ImageDraw.floodfill(small, (i % s.shape[1], i // s.shape[1]), 128); m = np.asarray(small) == 128; ys, xs = np.where(m); small = Image.fromarray(np.where(m, 0, np.asarray(small)).astype(np.uint8)).copy()  # (a view of an array cannot be drawn on)
        if len(ys) * 16 < least: continue
        y0, y1, x0, x1 = max(0, ys.min() - 1), ys.max() + 2, max(0, xs.min() - 1), xs.max() + 2; sl = (slice(y0 * 4, y1 * 4), slice(x0 * 4, x1 * 4))
        near = Image.fromarray((m[y0:y1, x0:x1] * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)); al = a[sl]; al = np.where(np.asarray(near.resize((al.shape[1], al.shape[0]))) > 60, al, 0).astype(np.uint8)
        im = Image.fromarray(np.dstack([rgb[sl], al]), 'RGBA')
        out.append(im.rotate(turn, expand=True) if turn else im)
    return out

def grade(im, target, spread=1.0):
    """moves the mean colour of what is opaque to target (sRGB 0-255), keeps the drawing"""
    d = np.asarray(im).astype(np.float32); m = d[..., 3] > 128
    mean = d[m][:, :3].mean(0); d[..., :3] = (d[..., :3] - mean) * spread + np.array(target, np.float32)
    return Image.fromarray(np.clip(d, 0, 255).astype(np.uint8), 'RGBA')

def tone(im, k, warm=0.0):
    d = np.asarray(im).astype(np.float32); d[..., 0] *= k * (1 + warm); d[..., 1] *= k; d[..., 2] *= k * (1 - warm)
    return Image.fromarray(np.clip(d, 0, 255).astype(np.uint8), 'RGBA')

def put(cv, im, x, y, ang, size, shadow=0.45):
    """a leaf whose stalk ends at (x, y), pointing along ang (0 = up, clockwise)"""
    s = size / im.height; im = im.resize((max(2, int(im.width * s)), max(2, int(size))), Image.LANCZOS)
    w, h = im.size; n = 2 * h + w + 24; box = Image.new('RGBA', (n, n)); c = n // 2
    box.paste(im, (c - w // 2, c - h)); box = box.rotate(-math.degrees(ang), Image.BICUBIC)
    x0, y0 = int(x) - c, int(y) - c; r = (max(0, x0), max(0, y0), min(cv.width, x0 + n), min(cv.height, y0 + n))
    if r[0] >= r[2] or r[1] >= r[3]: return
    part, box = cv.crop(r), box.crop((r[0] - x0, r[1] - y0, r[2] - x0, r[3] - y0))
    if shadow:  # darkens the leaves below, never the empty space around them
        sh = ImageChops.offset(box.getchannel('A').filter(ImageFilter.GaussianBlur(9)), 5, 9).point(lambda v: int(v * shadow)); a = part.getchannel('A')
        part = Image.composite(Image.new('RGBA', part.size, (14, 20, 8, 255)), part, sh); part.putalpha(a)
    part.alpha_composite(box); cv.paste(part, r[:2])

def stem(cv, pts, w0, w1, col=(72, 58, 40)):
    d = ImageDraw.Draw(cv); n = len(pts) - 1
    for k in range(n):
        w = w0 + (w1 - w0) * k / n; d.line([pts[k], pts[k + 1]], fill=col + (255,), width=max(2, int(w)))
        d.ellipse([pts[k + 1][0] - w / 2, pts[k + 1][1] - w / 2, pts[k + 1][0] + w / 2, pts[k + 1][1] + w / 2], fill=col + (255,))

def path(x, y, ang, length, bend, n=10):
    out = [(x, y)]
    for _ in range(n): x += math.sin(ang) * length / n; y -= math.cos(ang) * length / n; ang += bend / n; out.append((x, y))
    return out, ang

def twig(R, leaves, size, side, per, wide=0.95, spread=1.0, drop=0.0):
    """a small branch: stem from the middle of the lower edge up, side shoots, leaves in two layers"""
    cv = Image.new('RGBA', (Q, Q)); main, _ = path(Q / 2, Q - 4, R.uniform(-.06, .06), Q * 0.80, R.uniform(-.25, .25)); shoots = [(main, 1.0)]
    stem(cv, main, 15, 5)
    for k in range(side):
        f = 0.16 + 0.76 * k / side; p = main[int(f * (len(main) - 1))]; s = 1 if k % 2 else -1
        L = Q * 0.44 * wide * (1 - 0.45 * abs(f - 0.38) * 1.6); q, _ = path(p[0], p[1], s * R.uniform(.75, 1.15) * spread, L, -s * R.uniform(.1, .5), 7); stem(cv, q, 8, 3); shoots.append((q, 0.95))
    todo = []
    for q, k in shoots:
        n = len(q) - 1; many = per if q is not main else per + 2
        for j in range(many):
            f = (j + 0.6) / many; i = min(n - 1, int(f * n)); p = q[i]; a = math.atan2(q[i + 1][0] - q[i][0], q[i][1] - q[i + 1][1])
            todo.append((p, a + (1 if j % 2 else -1) * R.uniform(.55, 1.25) + drop * R.uniform(-1, 1), k * R.uniform(.75, 1.1)))
        p, a = q[-1], math.atan2(q[-1][0] - q[-2][0], q[-2][1] - q[-1][1]); todo.append((p, a + R.uniform(-.2, .2), k))
    R.shuffle(todo); n = len(todo)
    for j, (p, a, k) in enumerate(todo):
        f = j / n; im = tone(leaves[R.randrange(len(leaves))], (0.52 + 0.55 * f) * R.uniform(.88, 1.1), R.uniform(-.05, .07)); s = size * k
        # keep clear of the edges: what is cut off there shows as a straight line on the tree
        tx, ty = p[0] + math.sin(a) * s, p[1] - math.cos(a) * s
        if not (18 < tx < Q - 18 and 18 < ty < Q - 10): a = math.atan2(Q / 2 - p[0], p[1] - Q * .45) + R.uniform(-.5, .5)
        put(cv, im, p[0], p[1], a, s)
    return cv

def tufts(R, col, many, needle, fan):
    """long needles in brushes at the ends of the shoots (pines)"""
    cv = Image.new('RGBA', (Q, Q)); main, _ = path(Q / 2, Q - 4, 0, Q * .62, .1); stem(cv, main, 18, 9, (96, 66, 44)); ends = [(main[-1], 0.05)]
    for k in range(many):
        f = .22 + .7 * k / many; p = main[int(f * 10)]; s = 1 if k % 2 else -1; q, a = path(p[0], p[1], s * R.uniform(.6, 1.1), Q * R.uniform(.2, .3), -s * .35, 6); stem(cv, q, 9, 5, (96, 66, 44)); ends.append((q[-1], a)); ends.append((q[3], a))
    for layer in range(3):
        for (x, y), a in ends:
            d = ImageDraw.Draw(cv)
            for _ in range(95):
                b = a + R.gauss(0, fan); L = needle * R.uniform(.7, 1.05); k = (0.55 + 0.25 * layer) * R.uniform(.75, 1.2); x0, y0 = x - math.sin(a) * R.uniform(0, 60), y + math.cos(a) * R.uniform(0, 60)
                x1, y1 = x0 + math.sin(b) * L, y0 - math.cos(b) * L + L * .08
                d.line([(x0, y0), ((x0 + x1) / 2 + R.uniform(-5, 5), (y0 + y1) / 2), (x1, y1)], fill=tuple(int(min(255, c * k)) for c in col) + (255,), width=5)
    return cv

def needles(R, sp, turn_down=True):
    """a spruce branch: sprays hang left and right of the stem; stem at the upper edge, tip below"""
    cv = Image.new('RGBA', (Q, Q)); main, _ = path(Q / 2, Q - 2, 0, Q * .86, R.uniform(-.1, .1)); todo = []
    for layer in range(2):
        for k in range(13):
            f = k / 13; p = main[min(9, int(f * 10))]; s = 1 if (k + layer) % 2 else -1
            todo.append((layer, (Q / 2 + (p[0] - Q / 2), Q - 2 - Q * .84 * f), s * (1.12 - .55 * f) * R.uniform(.8, 1.1), Q * (.47 - .17 * f) * R.uniform(.9, 1.1)))
    todo.append((2, main[-3], 0, Q * .36)); stem(cv, main, 20, 6, (70, 50, 34))
    for layer, p, a, s in todo: put(cv, tone(sp[R.randrange(len(sp))], (.62, .92, 1.08)[layer] * R.uniform(.9, 1.08)), p[0], p[1], a, s, .4)
    return cv.transpose(Image.FLIP_TOP_BOTTOM) if turn_down else cv

def sprays(R, sp):
    """dense upright sprays (cypress)"""
    cv = Image.new('RGBA', (Q, Q)); todo = sorted((R.uniform(0, 1), k) for k in range(44))
    for f, k in todo:
        x = Q / 2 + (R.random() - .5) * Q * .52; y = Q * (.42 + .56 * (1 - (k % 13) / 13)); put(cv, tone(sp[k % len(sp)], (.55 + .5 * f) * R.uniform(.9, 1.1)), x, y, (x - Q / 2) / Q * 1.1 + R.uniform(-.2, .2), Q * R.uniform(.36, .46), .4)
    return cv

def frond(R):
    """palm leaf, base at the lower edge"""
    cv = Image.new('RGBA', (Q, Q)); d = ImageDraw.Draw(cv); main, _ = path(Q / 2, Q, 0, Q * .97, 0, 40)
    for layer in range(2):
        for k in range(74):
            f = .05 + .93 * k / 74; x, y = Q / 2, Q - Q * .97 * f
            for s in (-1, 1):
                L = Q * .485 * math.sin((f * .8 + .16) * math.pi) ** .55 * R.uniform(.88, 1.0); a = s * (1.12 - .72 * f + R.uniform(-.07, .07)); k0 = (.6 if layer == 0 else 1) * R.uniform(.78, 1.12)
                if R.random() < .05: continue
                x1, y1 = x + math.sin(a) * L, y - math.cos(a) * L + L * .10; xm, ym = (x + x1) / 2, (y + y1) / 2 - L * .05; w = 8.5 - 3 * f
                nx, ny = -math.cos(a) * w * s, -math.sin(a) * w * s
                for t, c in ((1, (74, 92, 44)), (-1, (92, 112, 55))): d.polygon([(x, y), (xm + nx * t, ym + ny * t), (x1, y1), (xm, ym)], fill=tuple(int(v * k0) for v in c) + (255,))
    stem(cv, main, 20, 5, (128, 126, 74)); return cv

def soft(h, r):
    """blur of a map that repeats"""
    im = Image.fromarray((np.pad(h, 96, mode='wrap') * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)); return np.asarray(im).astype(np.float32)[96:-96, 96:-96] / 255

def bark(name, target, turn=0, contrast=1.0, crop=1024):
    f = lambda k: Image.open(glob.glob(os.path.join(SCANS, name, f'*{k}*'))[0]); c = f('Color').convert('RGB').resize((1024, 1024)); h = np.asarray(f('Displacement').convert('L').resize((1024, 1024))).astype(np.float32) / 255
    d = np.asarray(c).astype(np.float32); occ = np.clip(1 + (h - soft(h, 24)) * 2.2, .45, 1.3)[..., None]
    d = (d - d.mean((0, 1))) * contrast + np.array(target); d *= occ; im = Image.fromarray(np.clip(d, 0, 255).astype(np.uint8)).convert('RGBA')
    return im.rotate(turn) if turn else im

def birch(R):
    im = bark('Bark010', (196, 192, 182), contrast=.8); d = ImageDraw.Draw(im)
    for _ in range(150):
        x, y, w, h = R.uniform(0, Q), R.uniform(0, Q), R.uniform(30, 190), R.uniform(3, 11); k = R.randint(28, 70)
        for ox in (0, -Q): d.ellipse([x + ox, y, x + ox + w, y + h], fill=(k + 6, k, k - 4, 255))
    for _ in range(7):
        x, y = R.uniform(100, 900), R.uniform(80, 940); d.polygon([(x - 90, y + 40), (x, y - 26), (x + 90, y + 40), (x, y + 14)], fill=(40, 36, 32, 255))
    return im.filter(ImageFilter.GaussianBlur(1.6))

def palmbark(R):
    im = bark('Bark003', (148, 128, 104), contrast=1.2); d = np.asarray(im).astype(np.float32); y = np.arange(1024)[:, None]; x = np.arange(1024)[None]
    w = (y + 7 * np.sin(x / 1024 * 4 * np.pi)) % 128 / 128; d[..., :3] *= (0.55 + 0.6 * np.clip(w * 5, 0, 1) - .28 * w)[..., None]
    return Image.fromarray(np.clip(d, 0, 255).astype(np.uint8), 'RGBA')

def hedge(R, leaves):
    cv = Image.new('RGBA', (Q, Q), (22, 32, 14, 255)); n = 620
    for k in range(n):
        x, y, a = R.uniform(0, Q), R.uniform(0, Q), R.uniform(-3.1, 3.1); im = tone(leaves[R.randrange(len(leaves))], (.38 + .55 * k / n) * R.uniform(.85, 1.1))
        for ox in (-Q, 0, Q):
            for oy in (-Q, 0, Q):
                if -120 < x + ox < Q + 120 and -120 < y + oy < Q + 120: put(cv, im, x + ox, y + oy, a, 92, .25)
    return cv

def bush(R, leaves):
    cv = Image.new('RGBA', (Q, Q)); todo = []
    for k in range(230):
        a = R.uniform(-1.45, 1.45); r = R.random() ** .55 * Q * .42; todo.append((Q / 2 + math.sin(a) * r * 1.02, Q * .97 - math.cos(a) * r * 1.35 * (.82 + .18 * math.sin(a * 5)), a + R.uniform(-.9, .9)))
    for k in range(7): q, _ = path(Q / 2 + R.uniform(-60, 60), Q - 2, (k - 3) * .33, Q * .6, 0); stem(cv, q, 9, 3)
    for j, (x, y, a) in enumerate(todo):
        s = R.uniform(74, 104); x = min(max(x, 20 + s * .8), Q - 20 - s * .8); y = max(y, s + 14); put(cv, tone(leaves[R.randrange(len(leaves))], (.5 + .55 * j / 230) * R.uniform(.88, 1.1)), x, y, a, s)
    return cv

def bleed(im):
    """empty pixels take the colour of the nearest leaf, so that no dark rim shows from afar"""
    d = np.asarray(im).copy(); m = d[..., 3] > 60
    if m.all() or not m.any(): return im
    c = d[..., :3].astype(np.float32) * m[..., None]; w = m.astype(np.float32)[..., None]; levels = [(c, w)]
    while levels[-1][0].shape[0] > 1: levels.append(tuple(v.reshape(v.shape[0] // 2, 2, v.shape[1] // 2, 2, -1).sum((1, 3)) for v in levels[-1]))
    f = levels[-1][0] / levels[-1][1]
    for c, w in levels[-2::-1]: f = np.where(w > 0, c / np.maximum(w, 1), f.repeat(2, 0).repeat(2, 1))
    d[..., :3] = np.where(m[..., None], d[..., :3], f)
    return Image.fromarray(d, 'RGBA')

G = lambda n, turn, target, least=6000: [grade(s, target) for s in sprites(n, turn, least)]
oak = lambda: G('LeafSet016', 0, (98, 114, 52))
beech = lambda: G('LeafSet024', 0, (76, 104, 48))
lime = lambda: G('LeafSet023', 90, (98, 124, 54))
birchl = lambda: G('LeafSet014', 0, (112, 130, 66))
plane = lambda: G('LeafSet010', 0, (94, 118, 52))
fir = lambda c=(58, 80, 52): G('LeafSet019', -90, c, 20000)
MAKE = dict(
    leafA=lambda R: twig(R, oak(), 215, 9, 6), leafB=lambda R: twig(R, lime(), 170, 10, 7), beech=lambda R: twig(R, beech(), 165, 10, 8), plane=lambda R: twig(R, plane(), 250, 8, 5), birchleaf=lambda R: twig(R, birchl(), 118, 11, 8, drop=.3),
    needle=lambda R: needles(R, fir()), cypress=lambda R: sprays(R, fir((56, 74, 42))), pine=lambda R: tufts(R, (84, 104, 58), 8, 205, .62), frond=frond, bush=lambda R: bush(R, beech()), hedge=lambda R: hedge(R, beech()),
    bark=lambda R: bark('Bark012', (112, 98, 82)), birch=birch, barkPlane=lambda R: bark('Bark009', (158, 152, 128), contrast=1.5), barkPalm=palmbark, barkPine=lambda R: bark('Bark012', (138, 102, 76), contrast=1.1))

def one(name): return name, bleed(MAKE[name](random.Random(f'17037 {name}')).resize((CELL, CELL), Image.LANCZOS))

def main():
    os.makedirs(SRC, exist_ok=True); os.makedirs(OUT, exist_ok=True); sheet = Image.new('RGBA', (CELL * 8, CELL * 4)); share = {}
    with ProcessPoolExecutor(4) as pool:
        for name, im in pool.map(one, MAKE):
            k = CELLS[name]; sheet.paste(im, (k % 8 * CELL, k // 8 * CELL)); share[name] = round(float((np.asarray(im)[..., 3] > 128).mean()), 2)
    sheet.save(os.path.join(SRC, 'foliage.png'), compress_level=1); sheet.save(os.path.join(OUT, 'foliage.webp'), quality=88, alpha_quality=92, method=4, exact=True)
    print('share of each cell that is filled:', share, 'webp', os.path.getsize(os.path.join(OUT, 'foliage.webp')) // 1024, 'KB')

if __name__ == '__main__': main()
