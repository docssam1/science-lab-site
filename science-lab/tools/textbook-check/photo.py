# 공개(CC0) 실물 사진 고르기. 목록은 iNaturalist 공개 자료(전문가 확인을 거친 것만)를 거른 파일이고 저장소에는 없다: INAT=<폴더>
#  python3 photo.py list                                   쓸 수 있는 생물과 장 수
#  python3 photo.py sheet "<학명>" <저장.png> [장 수] [씨앗]     후보를 모아 본다(사진 아래 수가 사진 번호)
#  python3 photo.py get <사진 번호> <단원> <이름> "<우리말 이름>" [x0 y0 x1 y1] [최대 폭]   잘라서 assets/textbook/<단원>/ph-<이름>.jpg + 출처 기록
import sys, os, json, random, subprocess, hashlib, gzip, concurrent.futures as cf
from PIL import Image, ImageDraw, ImageOps
D = os.environ.get('INAT', '.'); LAB = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); B = 'https://inaturalist-open-data.s3.amazonaws.com/photos'
def rows():
    for l in open(f'{D}/photos.tsv'):
        k, n, date, pid, obs, who, ext, w, h = l.rstrip('\n').split('\t')[:9]; yield dict(key=k, taxon=n, date=date, id=pid, obs=obs, who=who, ext=ext, w=int(w or 0), h=int(h or 0))
def fetch(x, size, f):
    if not os.path.exists(f): subprocess.run(['curl', '-s', '-m', '60', '-o', f, f"{B}/{x['id']}/{size}.{x['ext']}"])
    return f
cmd = sys.argv[1]
if cmd == 'list': print(open(f'{D}/count.txt').read())
elif cmd == 'sheet':
    key, out = sys.argv[2], sys.argv[3]; n = int(sys.argv[4]) if len(sys.argv) > 4 else 30; seed = int(sys.argv[5]) if len(sys.argv) > 5 else 1
    r = [x for x in rows() if key in (x['key'], x['taxon']) and x['w'] >= 900]; random.seed(seed); random.shuffle(r); seen, q = set(), []
    for x in r:
        if x['obs'] in seen: continue
        seen.add(x['obs']); q.append(x)
        if len(q) == n: break
    os.makedirs(f'{D}/th', exist_ok=True); fs = list(cf.ThreadPoolExecutor(8).map(lambda x: fetch(x, 'small', f"{D}/th/{x['id']}.jpg"), q))
    s = Image.new('RGB', (2000, max(1, -(-len(q) // 10)) * 170), 'white'); d = ImageDraw.Draw(s)
    for i, (x, f) in enumerate(zip(q, fs)):
        try: im = Image.open(f).convert('RGB')
        except Exception: continue
        im.thumbnail((196, 150)); s.paste(im, ((i % 10) * 200, i // 10 * 170)); d.text(((i % 10) * 200 + 2, i // 10 * 170 + 152), f"{x['id']} {x['taxon'][:15]} {x['w']}", fill='black')
    s.save(out); print(out, len(r), '장 중', len(q))
elif cmd == 'get':
    pid, unit, name, ko = sys.argv[2:6]; a = [float(v) for v in sys.argv[6:]]; c = a[:4] if len(a) >= 4 else [0, 0, 1, 1]; mw = int(a[4]) if len(a) > 4 else 1200
    x = next(r for r in rows() if r['id'] == pid); os.makedirs(f'{D}/big', exist_ok=True); f = fetch(x, 'original', f'{D}/big/{pid}.jpg'); who = ''
    for l in gzip.open(f'{D}/../observers.csv.gz', 'rt'):
        if l.startswith(x['who'] + '\t'): who = l.split('\t')[1]; break
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB'); W, H = im.size; im = im.crop((int(c[0] * W), int(c[1] * H), int(c[2] * W), int(c[3] * H)))
    if im.width > mw: im = im.resize((mw, round(im.height * mw / im.width)), Image.LANCZOS)
    A = f"{os.environ.get('SCI_ASSETS') or LAB + '/../../science-lab-assets'}/textbook/{unit}/"; os.makedirs(A, exist_ok=True); p = A + f'ph-{name}.jpg'; im.save(p, quality=86, optimize=True)
    P = A + 'provenance.json'; r = json.load(open(P)) if os.path.exists(P) else {}
    r[f'ph-{name}'] = dict(file=f'ph-{name}.jpg', name=ko, taxon=x['taxon'], grade='research', observed_on=x['date'], photo_id=pid, license='CC0', author=who, observation='https://www.inaturalist.org/observations/' + x['obs'], source=f"{B}/{pid}/original.{x['ext']}", crop=c, size=im.size, sha256=hashlib.sha256(open(p, 'rb').read()).hexdigest())
    json.dump(r, open(P, 'w'), ensure_ascii=False, indent=1)
    o = ['# 교재 사진 출처', '', '모두 CC0(퍼블릭 도메인 제공) 사진이에요. iNaturalist 공개 자료의 원본을 받아 자르고 줄였어요. 원본 주소·자른 자리·지문은 `provenance.json`에 있어요. `.webp`는 `tools/textbook-3d`로 직접 만든 3D 그림이에요.', '', '| 파일 | 무엇 | 학명 | 찍은 날 | 올린 이 | 관찰 기록 |', '|---|---|---|---|---|---|']
    for v in r.values(): o.append(f"| {v['file']} | {v['name']} | {v.get('taxon', '')} | {v.get('observed_on', '')} | {v.get('author', '')} | {v.get('observation', v.get('copied_from', ''))} |")
    open(A + 'SOURCES.md', 'w').write('\n'.join(o) + '\n'); print(p, im.size, os.path.getsize(p) // 1024, 'KB', x['taxon'])
