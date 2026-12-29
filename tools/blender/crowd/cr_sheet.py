# Joins the passes of cr_build.py into the two textures of the crowd in assets/life:
#   crowd_look.webp   colour, and the outline in alpha
#   crowd_shape.webp  rg: surface direction in the picture's plane, b: share of shirt
import os, sys
import numpy as np
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')); sys.path.insert(0, os.path.join(ROOT, 'tools', 'blender', 'trees')); from tr_textures import bleed
SRC, OUT = os.path.join(ROOT, 'assets-src', 'crowd'), os.path.join(ROOT, 'assets', 'life')
P = {k: np.asarray(Image.open(os.path.join(SRC, k + '.png')).convert('RGBA')) for k in ('look', 'shape', 'shirt')}
look = np.asarray(bleed(Image.fromarray(P['look']))); full = lambda k: np.asarray(bleed(Image.fromarray(P[k])))
shape = full('shape')[..., :3].copy(); shape[..., 2] = full('shirt')[..., 0]
Image.fromarray(look, 'RGBA').save(os.path.join(OUT, 'crowd_look.webp'), quality=88, alpha_quality=90, method=4, exact=True); Image.fromarray(shape, 'RGB').save(os.path.join(OUT, 'crowd_shape.webp'), quality=88, method=4)
print({f: os.path.getsize(os.path.join(OUT, f)) // 1024 for f in ('crowd_look.webp', 'crowd_shape.webp')}, 'KB')
