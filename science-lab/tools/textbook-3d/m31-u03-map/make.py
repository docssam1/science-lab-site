# m31-u03 지도 바탕(해안선·바다 깊이·낮은 부조)을 만든다. 정거원통도법이라 경도·위도가 그림 가로·세로에 비례한다.
# 자료(모두 저장소에 넣지 않는다): 빈 폴더에서
#   npm pack world-atlas@2.0.2 @freetiler/nasa-bluemarble@1.0.17 ; pip download --no-deps basemap-data==2.0.0
#   world-atlas → wa/ , bluemarble → bm/ 에 풀고, whl의 mpl_toolkits/basemap_data/shadedrelief.jpg 를 그대로 푼다.
# 해안선 = Natural Earth 1:10m, 땅 빛깔·부조 = Natural Earth shaded relief, 바다 깊이 = NASA Blue Marble(모두 퍼블릭 도메인).
# 실행: python3 -I make.py <자료 폴더>
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw
Image.MAX_IMAGE_PIXELS = None
SRC = sys.argv[1]
OUT = os.path.dirname(os.path.abspath(__file__))

MAPS = {
    # 이름: (서쪽, 동쪽, 남쪽, 북쪽, 가로 화소, 경도 1°/위도 1° 비, 블루마블 확대 단계)
    'mapPacific': (105, 260, -5, 65, 2600, 0.80, 5),
    'mapPacificTall': (118, 240, -45, 72, 1500, 0.80, 4),
    'mapKorea': (117, 144, 27, 50, 1700, 0.79, 7),
    'mapKoreaWide': (108, 156, 27, 50, 2200, 0.79, 6),
    'mapEastSea': (125.5, 143, 33, 46, 1500, 0.79, 7),
}

def topo_polys():
    t = json.load(open(os.path.join(SRC, 'wa/package/land-10m.json')))
    sx, sy = t['transform']['scale']; tx, ty = t['transform']['translate']
    arcs = []
    for a in t['arcs']:
        d = np.cumsum(np.array(a, float), axis=0); d[:, 0] = d[:, 0] * sx + tx; d[:, 1] = d[:, 1] * sy + ty; arcs.append(d)
    ring = lambda ids: np.concatenate([(arcs[i] if i >= 0 else arcs[~i][::-1])[(1 if k else 0):] for k, i in enumerate(ids)])
    polys = []
    def walk(g):
        if g['type'] == 'GeometryCollection':
            for h in g['geometries']: walk(h)
        elif g['type'] == 'Polygon': polys.append([ring(r) for r in g['arcs']])
        elif g['type'] == 'MultiPolygon':
            for p in g['arcs']: polys.append([ring(r) for r in p])
    walk(t['objects']['land'])
    return polys
POLYS = topo_polys()

def land_mask(box, W, H, ss=3):
    lo, hi, s, n = box
    im = Image.new('L', (W * ss, H * ss), 0); g = ImageDraw.Draw(im)
    for poly in POLYS:
        for k, r in enumerate(poly):
            lon = r[:, 0].copy()
            d = np.diff(lon); shift = np.zeros_like(lon); shift[1:] = np.cumsum(np.where(d > 180, -360, np.where(d < -180, 360, 0))); lon += shift
            for off in (-360, 0, 360, 720):
                x = lon + off
                if x.max() < lo or x.min() > hi or r[:, 1].max() < s or r[:, 1].min() > n: continue
                pts = list(zip((x - lo) / (hi - lo) * W * ss, (n - r[:, 1]) / (n - s) * H * ss))
                if len(pts) > 2: g.polygon(pts, fill=255 if k == 0 else 0)
    return np.asarray(im.resize((W, H), Image.LANCZOS), float) / 255

def bm_sample(box, W, H, z):
    lo, hi, s, n = box; N = 256 * 2 ** z
    lon = lo + (np.arange(W) + .5) / W * (hi - lo); lat = n - (np.arange(H) + .5) / H * (n - s)
    px = (lon + 180) / 360 * N
    py = (1 - np.log(np.tan(np.radians(lat)) + 1 / np.cos(np.radians(lat))) / math.pi) / 2 * N
    x0, x1, y0, y1 = int(px.min()) - 2, int(px.max()) + 3, max(0, int(py.min()) - 2), min(N - 1, int(py.max()) + 3)
    big = np.zeros((y1 - y0, x1 - x0, 3), np.float32)
    for tx in range(x0 // 256, (x1 - 1) // 256 + 1):
        for ty in range(y0 // 256, (y1 - 1) // 256 + 1):
            t = np.asarray(Image.open(os.path.join(SRC, f'bm/package/tiles/{z}/{tx % 2 ** z}/{ty}.jpeg')).convert('RGB'), np.float32)
            ax, ay = tx * 256 - x0, ty * 256 - y0
            sx0, sy0 = max(0, -ax), max(0, -ay); sx1, sy1 = min(256, big.shape[1] - ax), min(256, big.shape[0] - ay)
            if sx1 > sx0 and sy1 > sy0: big[ay + sy0:ay + sy1, ax + sx0:ax + sx1] = t[sy0:sy1, sx0:sx1]
    return bilinear(big, px - x0 - .5, py - y0 - .5)

def bilinear(a, x, y):
    x = np.clip(x, 0, a.shape[1] - 1.001); y = np.clip(y, 0, a.shape[0] - 1.001)
    xi = x.astype(int); yi = y.astype(int); fx = (x - xi)[None, :, None]; fy = (y - yi)[:, None, None]
    top = a[yi][:, xi] * (1 - fx) + a[yi][:, xi + 1] * fx
    bot = a[yi + 1][:, xi] * (1 - fx) + a[yi + 1][:, xi + 1] * fx
    return top * (1 - fy) + bot * fy

RELIEF = None
def relief_sample(box, W, H):
    global RELIEF
    if RELIEF is None: RELIEF = Image.open(os.path.join(SRC, 'mpl_toolkits/basemap_data/shadedrelief.jpg')).convert('RGB')
    lo, hi, s, n = box; k = RELIEF.width / 360
    x0 = (lo + 180) * k; x1 = (hi + 180) * k; y0 = (90 - n) * k; y1 = (90 - s) * k
    X0, Y0, X1, Y1 = int(x0) - 4, int(y0) - 4, int(x1) + 5, int(y1) + 5
    crop = Image.new('RGB', (X1 - X0, Y1 - Y0))
    for off in (-RELIEF.width, 0, RELIEF.width):
        a, b = max(X0, off), min(X1, off + RELIEF.width)
        if b > a: crop.paste(RELIEF.crop((a - off, Y0, b - off, Y1)), (a - X0, 0))
    return np.asarray(crop.resize((W, H), Image.BICUBIC, box=(x0 - X0, y0 - Y0, x1 - X0, y1 - Y0)), np.float32)

def blur(a, r):
    if r < 1: return a
    for _ in range(3):
        for ax in (0, 1):
            pad = [(0, 0)] * a.ndim; pad[ax] = (r + 1, r)
            c = np.cumsum(np.pad(a, pad, mode='edge'), axis=ax, dtype=np.float64)
            n = a.shape[ax]
            a = ((np.take(c, range(2 * r + 1, 2 * r + 1 + n), axis=ax) - np.take(c, range(0, n), axis=ax)) / (2 * r + 1)).astype(np.float32)
    return a

def fill(a, ok, radii):
    out = a.copy(); done = ok.copy()
    w = ok.astype(np.float32)
    for r in radii:
        num = blur(a * (w[..., None] if a.ndim == 3 else w), r); den = blur(w, r)
        new = (~done) & (den > 0.02)
        out[new] = num[new] / (den[new][..., None] if a.ndim == 3 else den[new])
        done |= new
    return out

def ramp(v, stops):
    xs = [s[0] for s in stops]
    return np.stack([np.interp(v, xs, [int(s[1][i:i + 2], 16) for s in stops]) for i in (0, 2, 4)], -1).astype(np.float32)

for name, (lo, hi, s, n, W, asp, z) in MAPS.items():
    H = round(W * (n - s) / ((hi - lo) * asp)); box = (lo, hi, s, n); u = W / 1600
    m = land_mask(box, W, H)
    bm = bm_sample(box, W, H, z)
    lum = bm @ np.array([0.25, 0.55, 0.20], np.float32)
    brown = bm[..., 0] > bm[..., 2] * 0.8
    lum = np.where(brown, 70, lum)
    near = blur(m, max(1, round(2 * u))) > 0.04
    lum = fill(lum, ~near, [round(3 * u) + 1, round(8 * u), round(24 * u), round(70 * u)])
    lum = blur(lum, max(1, round(1.2 * u)))
    sea = ramp(lum, [(6, '8db6d6'), (16, '98c1dd'), (28, 'a8cee4'), (42, 'bddcea'), (56, 'cde6ee'), (66, 'dcf0f2'), (90, 'e4f4f3')])
    gy, gx = np.gradient(blur(lum, max(1, round(2 * u))))
    sea += np.clip((-gx - gy) * 2.6 * u, -13, 13)[..., None]

    rel = relief_sample(box, W, H)
    k = 30 * 360 / RELIEF.width
    m_in = blur(m, max(2, round(W / (hi - lo) / 30 * 1.6))) > 0.93
    rel_land = m_in & ~((rel[..., 2] > rel[..., 0] + 24) & (rel[..., 2] > rel[..., 1] + 8))
    r = max(2, round(W / (hi - lo) / 30 * 2))
    land = fill(rel, rel_land, [r, r * 3, r * 8])
    ylum = bm @ np.array([0.3, 0.5, 0.2], np.float32)
    ylum = fill(ylum, m > 0.95, [max(2, round(3 * u)), round(10 * u)])
    fine = np.clip(ylum - blur(ylum, max(2, round(5 * u))), -22, 22)
    land = land + (land - blur(land, max(2, round(4 * u)))) * 0.55 + fine[..., None] * 0.55
    mean = land @ np.array([0.3, 0.55, 0.15], np.float32)
    land = mean[..., None] + (land - mean[..., None]) * 1.12
    land = (land - 190) * 1.10 + 190 - 3
    land = land * 0.88 + np.array([238, 230, 205], np.float32) * 0.12

    off = max(2, round(4 * u))
    sh = np.zeros_like(m); sh[off:, off:] = m[:-off, :-off]; sh = blur(sh, max(1, round(2.5 * u)))
    sea *= (1 - 0.20 * np.clip(sh - m, 0, 1))[..., None]
    glow = np.clip(blur(m, round(7 * u)) * 2.2, 0, 1) * (1 - m)
    sea += (np.array([232, 246, 246], np.float32) - sea) * (0.35 * glow)[..., None]
    out = sea * (1 - m[..., None]) + land * m[..., None]
    edge = np.clip(4 * m * (1 - m) + 0.9 * np.clip(m - blur(m, max(1, round(1.0 * u))), 0, 1), 0, 1)
    out += (np.array([84, 112, 100], np.float32) - out) * (0.75 * edge)[..., None]
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(os.path.join(OUT, name + '.jpg'), quality=93)
    print(name, W, H)
