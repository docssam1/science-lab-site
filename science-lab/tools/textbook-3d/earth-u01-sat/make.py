# earth-u01 의 위성·레이더 영상 그림을 만든다(관측 자료가 아니라 교재용으로 새로 그린 그림).
# 바탕은 m31-u03 지도(mapPacific.webp, Natural Earth·NASA 퍼블릭 도메인)에서 땅·바다를 가려 어둡게 칠한다.
# 실행: python3 -I make.py <science-lab-assets 폴더>
import sys, os, math
import numpy as np
from PIL import Image, ImageFilter

ASSET = sys.argv[1]
OUT = os.path.join(ASSET, 'textbook', 'earth-u01')
BOX = (112, 142, 24, 46)          # 서·동·남·북 (fig-lib 의 SAT 와 같게)
W, H = 900, 825                   # 경도 1° = 30화소, 위도 1° = 37.5화소

base = Image.open(os.path.join(ASSET, 'textbook', 'm31-u03', 'mapPacific.webp')).convert('RGB')
BW, BH = base.size
x0, x1 = (BOX[0] - 105) / 155 * BW, (BOX[1] - 105) / 155 * BW
y0, y1 = (65 - BOX[3]) / 70 * BH, (65 - BOX[2]) / 70 * BH
crop = np.asarray(base.crop((int(x0), int(y0), int(x1), int(y1))).resize((W, H), Image.LANCZOS), float)
sea = (crop[..., 2] >= crop[..., 1] - 4).astype(float)
lum = crop.mean(axis=2)

X, Y = np.meshgrid(np.arange(W), np.arange(H))
LON = BOX[0] + (X + .5) / W * (BOX[1] - BOX[0])
LAT = BOX[3] - (Y + .5) / H * (BOX[3] - BOX[2])
K = math.cos(math.radians(35))    # 거리 계산용 경도 보정

def noise(seed, cell, sx=1.0, sy=1.0, ang=0.0):
    r = np.random.default_rng(seed)
    n = 256
    g = r.random((n, n))
    u = (X * math.cos(ang) + Y * math.sin(ang)) / (cell * sx)
    v = (-X * math.sin(ang) + Y * math.cos(ang)) / (cell * sy)
    iu, iv = np.floor(u).astype(int), np.floor(v).astype(int)
    fu, fv = u - iu, v - iv
    fu = fu * fu * (3 - 2 * fu); fv = fv * fv * (3 - 2 * fv)
    a = g[iv % n, iu % n]; b = g[iv % n, (iu + 1) % n]; c = g[(iv + 1) % n, iu % n]; d = g[(iv + 1) % n, (iu + 1) % n]
    return (a * (1 - fu) + b * fu) * (1 - fv) + (c * (1 - fu) + d * fu) * fv

def fbm(seed, cell, oct=5, **kw):
    s, amp, tot = 0, 1.0, 0
    for i in range(oct):
        s = s + amp * noise(seed + 17 * i, cell / 2 ** i, **kw); tot += amp; amp *= .55
    return s / tot

WARP = (fbm(91, 130, 4) - .5) * 2.2, (fbm(92, 130, 4) - .5) * 2.2
WLON, WLAT = LON + WARP[0], LAT + WARP[1]

def seg_dist(pts, lon=None, lat=None):
    lon = WLON if lon is None else lon; lat = WLAT if lat is None else lat
    best = np.full(lon.shape, 1e9); along = np.zeros(lon.shape); total = 0
    for (a, b), (c, d) in zip(pts, pts[1:]):
        vx, vy = (c - a) * K, d - b; L = math.hypot(vx, vy)
        px, py = (lon - a) * K, lat - b
        t = np.clip((px * vx + py * vy) / (L * L), 0, 1)
        dist = np.hypot(px - t * vx, py - t * vy)
        m = dist < best; best = np.where(m, dist, best); along = np.where(m, total + t * L, along); total += L
    return best, along / total

def blob(lon, lat, rx, ry, ang=0.0, warp=True):
    a = (WLON if warp else LON) - lon; b = (WLAT if warp else LAT) - lat
    a = a * K
    c, s = math.cos(ang), math.sin(ang)
    u, v = a * c + b * s, -a * s + b * c
    return np.sqrt((u / rx) ** 2 + (v / ry) ** 2)

def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

class Scene:
    def __init__(self):
        dark = np.where(sea > .5, 22, 0).astype(float)
        self.vis = np.where(sea > .5, 24, 62 + (lum - 170) * .45)
        self.ir = np.where(sea > .5, 46, 74 + (lum - 170) * .18)
        self.rain = np.zeros((H, W))
    def cloud(self, alpha, vis, ir, tex_vis=0.0, tex_ir=0.0, t=None):
        al = np.clip(alpha, 0, 1)
        t = fbm(5, 40) if t is None else t
        av = al if vis[1] is None else al * vis[1]
        ai = al if ir[1] is None else al * ir[1]
        self.vis = self.vis * (1 - av) + np.clip(vis[0] + (t - .5) * tex_vis, 0, 255) * av
        self.ir = self.ir * (1 - ai) + np.clip(ir[0] + (t - .5) * tex_ir, 0, 255) * ai
    def save(self, name, arr):
        Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), 'L').save(os.path.join(OUT, name), 'WEBP', quality=88)

LOW = (122, 36)
WARM = [LOW, (126, 35), (130, 33), (134, 32)]
COLD = [LOW, (119, 33), (116, 30), (113, 28)]

# ── 장면 1: 온대(중위도) 저기압
def cyclone():
    s = Scene()
    f1 = fbm(11, 90); f2 = fbm(23, 34); fine = fbm(31, 14)
    # 온난 전선 앞쪽의 넓은 층운형 구름(전선 북쪽)
    d, al = seg_dist([(121.2, 37.6), (125, 37.4), (129.5, 36.0), (134.5, 34.2)])
    shield = smooth(3.1, 1.1, d + (f1 - .5) * 2.6) * (.82 + .3 * f2)
    s.cloud(shield, (205, None), (188, None), 46, 36, t=f2 * .6 + fine * .4)
    # 저기압 중심의 쉼표 모양 구름
    comma = smooth(1.35, .55, blob(121.6, 37.6, 2.6, 1.9, .5) + (f1 - .5) * .9)
    s.cloud(comma, (212, None), (196, None), 50, 40, t=f2)
    # 한랭 전선의 좁고 두꺼운 적운·적란운 띠
    d, al = seg_dist([(121.6, 35.8), (119.6, 33.0), (116.6, 29.8), (113.4, 27.4)])
    cf = smooth(1.05, .28, d + (fbm(41, 34) - .5) * 1.25)
    s.cloud(cf, (236, None), (232, None), 34, 30, t=fbm(42, 20))
    # ㉢: 전선 띠에서 특히 두꺼운 적란운 덩이
    cb = smooth(1.2, .45, blob(119.2, 32.6, 1.55, 1.25, .8) + (fbm(43, 26) - .5) * .9)
    s.cloud(cb, (248, None), (250, None), 22, 14, t=fbm(44, 16))
    # ㉠: 높고 얇은 권운(결이 있다): 적외에서 밝고 가시에서 옅다
    st = fbm(51, 60, sx=3.4, sy=.45, ang=-.35)
    ci = smooth(1.25, .5, blob(136.2, 40.3, 3.4, 1.7, .35) + (f1 - .5) * .7) * np.clip((st - .34) * 3.4, 0, 1)
    s.cloud(ci, (150, .42), (212, .95), 30, 40, t=st)
    # ㉡: 낮은 층운·안개: 가시에서 밝고 적외에서 어둡다. 매끈하다
    fog = smooth(1.16, .80, blob(124.3, 29.4, 2.5, 1.9, .2) + (fbm(61, 46) - .5) * 1.15 + (fbm(63, 14) - .5) * .25) * sea
    s.cloud(fog * (.86 + .28 * fbm(64, 34)), (196, .93), (84, .9), 34, 14, t=fbm(62, 40))
    # 흩어진 작은 구름
    sc = np.clip((fbm(71, 30) - .63) * 5, 0, 1) * smooth(4.5, 2.0, blob(137, 27, 5, 3, 0))
    s.cloud(sc * .8, (170, None), (132, None), 30, 30, t=fine)
    s.save('satVis.webp', s.vis); s.save('satIR.webp', s.ir)

    # 레이더: 강수 세기(0~1) → 색
    r = np.zeros((H, W))
    d, al = seg_dist([(121.4, 37.4), (125, 37.2), (129, 35.9), (133, 34.4)])
    r = np.maximum(r, smooth(1.9, .5, d + (fbm(81, 50) - .5) * 2.4) * (.30 + .28 * fbm(82, 30)))
    d, al = seg_dist([(121.6, 35.6), (119.5, 32.9), (116.6, 29.8), (113.8, 27.6)])
    line = smooth(.75, .1, d + (fbm(83, 26) - .5) * 1.0)
    r = np.maximum(r, line * (.55 + .7 * fbm(84, 22)))
    r = np.maximum(r, smooth(1.0, .15, blob(119.3, 32.7, .9, .75, .8) + (fbm(85, 20) - .5) * .7) * (.78 + .4 * fbm(86, 14)))
    r = np.where(fbm(87, 9) < .30, r * .55, r)
    cols = [(0.12, (126, 214, 223)), (0.24, (74, 168, 226)), (0.36, (60, 180, 90)), (0.52, (250, 214, 40)), (0.70, (244, 138, 30)), (0.86, (220, 44, 40))]
    rgba = np.zeros((H, W, 4), np.uint8)
    for th, c in cols:
        m = r > th
        rgba[m] = (*c, 232)
    Image.fromarray(rgba, 'RGBA').save(os.path.join(OUT, 'radar.webp'), 'WEBP', quality=90)

# ── 장면 2: 태풍(북반구: 지상 바람은 반시계 방향으로 감겨 들어간다)
def typhoon():
    s = Scene()
    cx, cy = 127.0, 30.5
    dx = (LON - cx) * K + (fbm(101, 70) - .5) * .7; dy = LAT - cy + (fbm(102, 70) - .5) * .7
    r = np.hypot(dx, dy) + 1e-6
    th = np.arctan2(dy, dx)                      # 동쪽에서 반시계 방향으로 잰 각
    phase = th + 2.35 * np.log(r)                # r이 줄수록 th가 커진다 = 반시계 방향으로 감겨 든다
    f = fbm(103, 36); g = fbm(104, 16)
    arms = np.clip(.5 + .5 * np.cos(2 * phase + (f - .5) * 3.0), 0, 1) ** 1.6
    band = arms * smooth(9.0, 3.0, r + (f - .5) * 3) * smooth(1.6, 2.6, r)
    streak = fbm(105, 30)
    s.cloud(band * (.62 + .7 * streak), (222, None), (205, None), 70, 70, t=g)
    core = smooth(3.4, 2.0, r + (f - .5) * 1.3 - .45 * np.cos(phase))
    swirl = .5 + .5 * np.cos(3 * th + 9.0 * np.log(r) + (g - .5) * 2)
    s.cloud(core, (236, None), (232, None), 14, 12, t=swirl * .6 + g * .4)
    wall = np.exp(-((r - .62) / .30) ** 2)
    s.cloud(wall, (252, None), (250, None), 8, 8, t=g)
    eye = smooth(.40, .24, r + (g - .5) * .10)
    s.cloud(eye, (58, None), (80, None), 20, 20, t=g)
    s.save('satTy.webp', s.ir)

# ── 장면 3: 겨울 찬 공기(북서풍): 바다 위의 줄 모양 구름
def winter():
    s = Scene()
    ang = math.radians(45)                       # 그림 좌표에서 오른쪽 아래(남동) 방향
    streets = noise(111, 1, sx=110, sy=10, ang=ang)
    streets2 = noise(112, 1, sx=44, sy=8, ang=ang)
    lines = np.clip((streets * .62 + streets2 * .38 - .47) * 4.6, 0, 1)
    cell = fbm(113, 11)
    lines = lines * np.clip((fbm(114, 8) - .25) * 2.6, 0, 1)
    # 바람이 지나온 바다 길이(북서쪽으로 거슬러 가며 센다)
    fetch = np.zeros((H, W)); run = sea.copy()
    for k in range(1, 90):
        sh = int(round(k * 4 * .7071))
        up = np.ones((H, W)); up[sh:, sh:] = sea[:H - sh, :W - sh]
        run = run * (up > .5); fetch += run
    fetch *= 4
    fetch = np.asarray(Image.fromarray(np.clip(fetch, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14)), float)
    grow = smooth(28, 170, fetch)
    s.cloud(lines * grow * (.55 + .75 * cell) * sea, (226, None), (168, None), 60, 50, t=cell)
    # 서해안과 호남, 일본 서해안에 걸친 눈구름
    coast = (1 - sea) * np.clip(lines * 1.2, 0, 1)
    near = np.maximum(smooth(1.6, .5, blob(126.9, 35.6, .9, 1.7, 0)), smooth(2.0, .7, blob(136.6, 36.2, 2.0, 1.0, .7)))
    s.cloud(coast * near * (.5 + .6 * cell), (220, None), (164, None), 50, 40, t=cell)
    s.save('satWinter.webp', s.vis)

cyclone(); typhoon(); winter()
print('ok')
