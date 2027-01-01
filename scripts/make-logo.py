"""Draws the ZH Metal sign: brushed steel letters with deep indigo sides, in our own ZH Slab type.
Usage: python scripts/make-logo.py   (writes src/assets/logo.png; needs numpy, opencv, pillow)"""
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
W, H, SIZE, TOP, DEPTH = 3000, 860, 640, 70, 84
rng = np.random.default_rng(11)
font = ImageFont.truetype('scripts/zhslab.ttf', SIZE)
im = Image.new('L', (W, H)); d = ImageDraw.Draw(im)
gap, x0 = 14, 0
glyphs = [(c, font.getlength(c)) for c in 'ZH METAL']
total = sum((w * .62 if c == ' ' else w + gap) for c, w in glyphs) - gap
l, t, r, b = d.textbbox((0, 0), 'ZHMETAL', font=font)
x = (W - total) / 2
for c, w in glyphs:
    if c != ' ': d.text((x, TOP - t), c, font=font, fill=255)
    x += w * .62 if c == ' ' else w + gap
face = np.asarray(im, np.float32) / 255
ys = np.where(face.max(1) > .5)[0]; y0, y1 = ys[0], ys[-1]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); v = np.clip((yy - y0) / (y1 - y0), 0, 1)
rgb = np.zeros((H, W, 3), np.float32); a = np.zeros((H, W), np.float32)
def over(col, m):
    global rgb, a
    rgb = col * m[..., None] + rgb * (1 - m[..., None]); a = m + a * (1 - m)
def col(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def moved(t):  # the sides narrow as they go down
    s = 1 - .045 * t
    return cv2.warpAffine(face, np.float32([[s, 0, W / 2 * (1 - s)], [0, s, y1 * (1 - s) + DEPTH * t]]), (W, H), flags=cv2.INTER_AREA)
# sides, back to front, with a lit lower rim
for i in range(DEPTH, 0, -1):
    t = i / DEPTH
    c = col('#8fb0ff') if i > DEPTH - 7 else col('#10123c') * (1 - t) ** .7 + col('#3a4bb0') * (1 - (1 - t) ** .7)
    shade = .82 + .18 * np.sin(xx / 61 + 1.3)
    over(c * shade[..., None], moved(t))
# brushed steel: hard horizon, two bright bands, long horizontal strokes
stops = [(0, 236), (.16, 250), (.34, 196), (.47, 150), (.52, 96), (.56, 226), (.66, 244), (.84, 168), (1, 122)]
g = np.interp(v, [s[0] for s in stops], [s[1] for s in stops]).astype(np.float32)
def noise(sx, sy):
    n = cv2.GaussianBlur(rng.normal(size=(H, W)).astype(np.float32), (0, 0), sigmaX=sx, sigmaY=sy); return n / n.std()
g += noise(150, .9) * 9 + noise(46, .6) * 8 + noise(260, 9) * 7
u = (xx + yy * .55) / W
for at, width, power in [(.17, .020, 70), (.205, .006, 46), (.49, .028, 62), (.77, .016, 66), (.80, .005, 44)]:
    g += power * np.exp(-((u - at) / width) ** 2)
# bevel: light from above left
bin_ = (face > .5).astype(np.uint8); dist = cv2.distanceTransform(bin_, cv2.DIST_L2, 5)
BEV = 13; h = cv2.GaussianBlur(np.minimum(dist, BEV), (0, 0), 1.6)
gx, gy = cv2.Sobel(h, cv2.CV_32F, 1, 0) / 8, cv2.Sobel(h, cv2.CV_32F, 0, 1) / 8
g += np.clip(gx * .45 + gy * .9, -1, 1) * 105
steel = np.clip(g, 18, 255)[..., None] * np.array([.955, .975, 1.0], np.float32)
over(np.clip(steel, 0, 255), face)
glow = cv2.GaussianBlur(a, (0, 0), 16) * .6   # soft dark edge, so the sign reads on bright pictures
out_a = a + glow * (1 - a)
out = np.where(a[..., None] > 0, rgb / np.maximum(a, 1e-4)[..., None], 0) * (a / np.maximum(out_a, 1e-4))[..., None]
px = np.dstack([out, out_a * 255]).clip(0, 255).astype(np.uint8)
ys, xs = np.where(out_a > .02)
Image.fromarray(px[ys.min():ys.max() + 1, xs.min():xs.max() + 1]).resize((1800, round(1800 * (np.ptp(ys) + 1) / (np.ptp(xs) + 1))), Image.LANCZOS).save('src/assets/logo.png', optimize=True)
