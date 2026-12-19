// 자연관찰 공원 지도 — 자연관찰대회 폴더(#/contest/nature) 맨 위.
// 원장 2026-10-25: 「페이지에 들어오면 전체 지도가 줌인되면서 시작」 · 「두 친구의 아바타는? 돌아다니는 거 아니야?」.
// 전체 조감도 → 유빈·유준이 입구에서 광장으로 걸어 들어오고 지도는 광장 쪽으로 확대 → 지점마다 점 + 말꼬리 표.
// 표를 누르면 두 아이가 길을 따라 그 자리로 걸어가고(확대해 있으면 지도가 따라감), 도착하면 둘이 물음을 주고받고 그 자리의 관찰(연습 세트)이 열린다.
// 끌어서 둘러보기 · Ctrl+휠/두 손가락으로 확대 · 「전체 지도」로 다시 전체. 그림·좌표·길은 data/park-map.js. 표와 아이들은 그림을 확대해도 크기가 거의 그대로다.
import { PARK } from './data/park-map.js';
import { OBSERVE_SETS } from './data/observe-sets.js';
import { sampleFor } from './data/observe-samples.js';
import { createCast, NPC_CAST, NPC_LINES } from './park-chars3d.js?v=2';
import { drawNature } from './park-nature.js';
import { spotIcon } from './field-guide.js';
import { openSketch } from './sketch.js';
import { STORE, emptyReport, validReport, obsKey } from './report-model.js';
import { reportCfg } from './data/reports.js';

const CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩';
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 두 아이(탐구 짝)가 그 자리에서 떠올린 물음 — 관찰의 출발점. 답은 연습 세트에서 직접 확인한다.
const ASK = {
  gate: ['유빈', '오늘 과제는 어디서 받아?', '유준', '안내부터 읽자. 시간·내는 것·심사 기준!'],
  pond: ['유빈', '수련 잎은 왜 물에 안 가라앉지?', '유준', '잎자루를 잘라 보면 알 수 있을까?'],
  marsh: ['유준', '여기 풀은 물속에 잠긴 것도 있고 물 밖으로 쭉 선 것도 있어!', '유빈', '부들 잎은 내 키보다 커. 자로 재 보자.'],
  meadow: ['유준', '그늘엔 갈색 곤충, 햇빛엔 연두색 곤충?', '유빈', '두 곳을 같은 방법으로 재 보자.'],
  flowers: ['유빈', '국화랑 장미, 잎이 줄기에 붙는 차례가 달라!', '유준', '마디마다 몇 장인지 세어 보자.'],
  litter: ['유빈', '낙엽 아래 흙은 왜 이렇게 축축하지?', '유준', '맨땅이랑 같은 틀로 흙 속 동물을 세어 보자.'],
  sand: ['유빈', '파도 닿는 모래는 단단한데 위쪽 모래는 발이 푹 빠져!', '유준', '같은 틀로 두 곳의 모래와 껍데기를 세어 보자. 물가는 어른이랑!'],
  beach: ['유준', '이 껍데기는 두 장이 짝이고, 이건 한 장이 빙글빙글 감겼어!', '유빈', '골·귀·층·나선을 번호 붙여 그려 보자.'],
  leaves: ['유준', '이 두 잎, 눈으론 구분이 안 돼.', '유빈', '길이랑 폭을 재서 비율로 바꿔 보자.'],
};
const HELLO = ['유빈', '와, 대회장이다! 어디부터 가 볼까?', '유준', '말꼬리 표를 누르면 같이 걸어갈게.'];
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const key = (p) => `${p[0]},${p[1]}`;

// field = 자연관찰 탐험(field.js, 원장 2026-10-27 「전체 페이지 · 스토리 모드처럼 다음만 눌러도」): 지도가 화면을 다 덮고, 버튼·아래 패널 없이
// 땅을 누르거나 방향키로 두 아이를 걷게 한다(바다로는 안 들어감). 지점에 닿으면 onArrive(id) — 관찰은 탐험 화면이 연다. start = 그 지점에서 시작(관찰하고 돌아올 때).
export function mountPark($host, { field = false, onArrive = null, onDepart = null, start = '' } = {}) {
  const sets = Object.fromEntries(OBSERVE_SETS.map((s) => [s.id, s]));
  $host.innerHTML = `<div class="pm-view${field ? ' field' : ''}" tabindex="0" aria-label="${esc(PARK.title)} 지도 — 끌어서 둘러보고, 말꼬리 표를 누르면 두 친구가 그 자리로 걸어가 관찰을 열어요">
      <canvas class="pm-bg" aria-hidden="true"></canvas><div class="pm-map"><img class="pm-img" alt="" draggable="false">
        ${PARK.spots.map((p) => `<button type="button" class="pk-pin" data-spot="${p.id}" aria-label="${esc(p.name)}"><span class="pk-tag"><i>${field ? spotIcon(p.id) : p.icon}</i><b class="full">${esc(p.name)}</b><b class="short">${esc(p.short)}</b></span><span class="pk-dot"></span></button>`).join('')}
        ${Object.keys(PARK.npcs || {}).filter((id) => NPC_CAST[id]).map((id) => `<div class="pk-npc" data-npc="${id}"><canvas width="132" height="120" aria-hidden="true"></canvas><button type="button" class="pk-nhit" aria-label="${esc(NPC_LINES[id]?.who || '')}에게 말 걸기"></button><div class="pk-nsay${NPC_LINES[id]?.near ? ' safe' : ''}" hidden></div></div>`).join('')}
        <div class="pk-kids" aria-hidden="true"><div class="pk-say" hidden></div><div class="pk-kid3d"><canvas width="132" height="120"></canvas><b class="nr">유빈</b><b class="dy">유준</b></div></div></div>
      ${field ? '' : `<div class="pm-title"><b>${esc(PARK.title)}</b><span>지도를 끌어서 둘러보고, 말꼬리 표를 눌러요</span></div>`}
      ${field ? '<div class="pm-zoom"><button type="button" data-center aria-label="두 친구 위치로 이동" title="두 친구 위치로 이동"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/></svg></button><button type="button" data-zf="1" aria-label="확대">＋</button><button type="button" data-zf="-1" aria-label="축소">－</button></div>' : `<div class="pm-ctrl"><button type="button" data-z="1" aria-label="확대">＋</button><button type="button" data-z="-1" aria-label="축소">－</button><button type="button" data-z="0">전체 지도</button><button type="button" class="pm-big" data-big>⛶ 가로로 크게</button><button type="button" class="pm-close" data-close>✕ 닫기</button></div>`}
      ${PARK.placeholder ? '<span class="pm-temp">임시 그림 — 실사 조감도로 바뀔 자리</span>' : ''}
    </div>
    <div class="pk-panel" hidden aria-live="polite"></div>`;
  const $v = $host.querySelector('.pm-view'), $m = $host.querySelector('.pm-map'), $img = $host.querySelector('.pm-img'), $pins = [...$host.querySelectorAll('.pk-pin')], $panel = $host.querySelector('.pk-panel');
  const $kids = $host.querySelector('.pk-kids'), $say = $host.querySelector('.pk-say');
  let kind = '', I = null, s = 1, tx = 0, ty = 0, fit = 1, anim = 0, alive = true;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, KK = 0.42, introTimer = 0, queuedSpot = '';
  // 조작이 한 프레임에 여러 번 들어오면 마지막 위치에서 한 번만 그린다.
  let cameraFrame = 0, lastScale = 0;
  const apply = () => {
    if (cameraFrame) return;
    cameraFrame = requestAnimationFrame(() => {
      cameraFrame = 0;
      $m.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${s})`;
      if (s !== lastScale) {
        lastScale = s;
        KK = field ? Math.min(0.92, Math.max(0.48, 0.58 * Math.sqrt(s / fit)) * Math.min(1, Math.max(0.84, width / 900)))
                   : Math.min(0.85, 0.42 * Math.sqrt(s / fit)) * Math.min(1, width / 900);
        $m.style.setProperty('--s', s);
        $m.style.setProperty('--kk', KK);
        $v.classList.toggle('zoomed', s > fit * 2.3);
      }
      paint();
    });
  };
  // 그림이 화면을 벗어나 빈 곳이 보이지 않게(전체 지도일 때는 가운데)
  const clamp = () => { const W = width, H = height, w = I.w * s, h = I.h * s; tx = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, tx)); ty = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, ty)); };
  const view = (x, y, zs) => { const W = width, H = height; const ns = fit * zs; return { s: ns, tx: W / 2 - (x / 100) * I.w * ns, ty: H / 2 - (y / 100) * I.h * ns }; };
  const fly = (to, ms, done) => { cancelAnimationFrame(anim); const from = { s, tx, ty }, t0 = performance.now();
    const step = (now) => { if (!alive) return; const k = reduced ? 1 : Math.max(0, Math.min(1, (now - t0) / ms)), e = ease(k); s = from.s + (to.s - from.s) * e; tx = from.tx + (to.tx - from.tx) * e; ty = from.ty + (to.ty - from.ty) * e; clamp(); apply(); if (k < 1) anim = requestAnimationFrame(step); else done?.(); };
    anim = requestAnimationFrame(step); };
  const zoomAt = (f, cx, cy) => { if (!I) return; const ns = Math.max(fit, Math.min(fit * 4, s * f)); tx = cx - ((cx - tx) * ns) / s; ty = cy - ((cy - ty) * ns) / s; s = ns; clamp(); apply(); };
  const place = () => { $pins.forEach((b) => { const p = PARK.spots.find((x) => x.id === b.dataset.spot)[kind]; b.style.left = `${p[0]}%`; b.style.top = `${p[1]}%`; }); };
  const showPins = () => $pins.forEach((b, i) => {
    b.style.setProperty('--delay', `${reduced ? 0 : i * 45}ms`);
    b.classList.add('show');
  });
  const takeControl = () => {
    clearTimeout(introTimer); cancelAnimationFrame(anim); kid.follow = false;
    if (!$pins[0].classList.contains('show')) showPins();
  };

  // ── 두 아이: 길 그래프(입구·광장·지점마다 path의 이웃한 점끼리 이음) 위에서 가장 짧은 길로 걷는다
  const kid = { pos: [0, 0], spot: start || 'gate', walk: null, follow: false, raf: 0, sayT: 0 };
  const hub = () => PARK.walk.hub[kind];
  const stand = (id) => { const p = PARK.spots.find((x) => x.id === id)?.path?.[kind] || []; return p.length ? p[p.length - 1] : hub(); };
  const px = (a, b) => Math.hypot(((a[0] - b[0]) * I.w) / 100, ((a[1] - b[1]) * I.h) / 100);
  let G = null;
  const graph = () => { const N = new Map(), E = new Map();
    const link = (a, b) => { for (const p of [a, b]) { N.set(key(p), p); if (!E.has(key(p))) E.set(key(p), new Set()); } E.get(key(a)).add(key(b)); E.get(key(b)).add(key(a)); };
    const chain = (ps) => ps.forEach((p, i) => i && link(ps[i - 1], p));
    chain([...PARK.walk.entrance[kind], hub()]); PARK.spots.forEach((x) => chain([hub(), ...(x.path?.[kind] || [])]));
    return { N, E }; };
  // from(지금 자리)에서 이웃 점 links를 거쳐 to(점 key)까지 — 점이 수십 개라 단순 다익스트라
  const route = (from, links, to) => { const d = new Map([['@', 0]]), prev = new Map(), done = new Set(), nb = (k) => (k === '@' ? links : [...G.E.get(k)]), pt = (k) => (k === '@' ? from : G.N.get(k));
    for (;;) { let u = null; for (const [k, v] of d) if (!done.has(k) && (u === null || v < d.get(u))) u = k; if (u === null || u === to) break; done.add(u);
      for (const w of nb(u)) { const nd = d.get(u) + px(pt(u), pt(w)); if (nd < (d.get(w) ?? Infinity)) { d.set(w, nd); prev.set(w, u); } } }
    const out = []; for (let k = to; k !== undefined; k = prev.get(k)) out.unshift({ k, p: pt(k) }); return out[0]?.k === '@' ? out : [{ k: '@', p: from }, { k: to, p: G.N.get(to) }]; };
  const putKids = () => { $kids.style.left = `${(kid.pos[0] / 100) * I.w}px`; $kids.style.top = `${(kid.pos[1] / 100) * I.h}px`; };
  // 걷는 동안은 둘 다 가는 쪽을 보고, 서 있으면 서로 마주 본다
  const cast = createCast({ reduced });
  const K3 = cast.add($host.querySelector('.pk-kid3d canvas'), ['yubin', 'yujun']);
  // ── 공원 안의 다른 사람들: 길(점 둘 이상)이 있으면 그 길을 오가고, 자리(점 하나)면 그 둘레를 조금씩 거닌다.
  // 아이들이 가까이 오면 자기 자리를 알려 주고(지키는 사람은 안전 한마디와 번갈아), 그 밖에는 거닐다가 가끔 한 사람만 말한다. 누르면 바로 한마디. 매번 다른 말.
  const npcs = [...$host.querySelectorAll('.pk-npc')].map((el) => ({ id: el.dataset.npc, el, $say: el.querySelector('.pk-nsay'), L: NPC_LINES[el.dataset.npc] || { who: '', lines: [] }, A: cast.add(el.querySelector('canvas'), NPC_CAST[el.dataset.npc]), pts: [], i: 0, dir: 1, t: 0, wait: Math.random() * 2, pos: [0, 0], tgt: null, from: null, last: '', sayT: 0, nearT: 8 }));
  const putNpc = (n) => { n.el.style.left = `${(n.pos[0] / 100) * I.w}px`; n.el.style.top = `${(n.pos[1] / 100) * I.h}px`; };
  // 지도 화면 밖(여유 80px)이면 그 사람은 그리지 않는다 — 좌표만으로 판단(레이아웃을 읽지 않음)
  const npcVisible = (n) => { const x = tx + (n.pos[0] / 100) * I.w * s, y = ty + (n.pos[1] / 100) * I.h * s; return x > -80 && y > -80 && x < width + 80 && y < height + 160; };
  const npcReset = () => npcs.forEach((n) => { n.pts = PARK.npcs[n.id]?.[kind] || []; n.i = 0; n.dir = 1; n.t = 0; n.tgt = null; n.wait = 1 + Math.random() * 4; n.pos = n.pts[0] || [0, 0]; n.A.setWalking(false); n.A.face(0); putNpc(n); });
  // why: 'near' = 아이들이 묻고 나서 자리 설명(place), 'safe' = 지키는 사람의 안전 한마디, 'tap' = 눌림(아무 줄), 없으면 = 거닐다 가끔(lines + 「한번 가 봐」 go)
  const npcSay = (n, why) => {
    if (field) {
      if (why === 'tap') say(null);
      else if (!$say.hidden) return;
      for (const other of npcs) if (other !== n) {
        other.$say.hidden = true; other.el.classList.remove('talk'); clearTimeout(other.sayT);
      }
    }
    const L = n.L, ls = why === 'near' ? L.place || L.near || L.lines : why === 'safe' ? L.near : why === 'tap' ? [...(L.place || []), ...L.lines, ...(L.go || []), ...(L.near || [])] : [...L.lines, ...(L.go || [])];
    if (!ls?.length) return;
    let k = Math.floor(Math.random() * ls.length); if (ls.length > 1 && ls[k] === n.last) k = (k + 1 + Math.floor(Math.random() * (ls.length - 1))) % ls.length;
    n.last = ls[k]; n.$say.innerHTML = `<b>${esc(L.who)}</b>${esc(ls[k])}`; n.$say.hidden = false; n.el.classList.add('talk'); n.A.wave();
    clearTimeout(n.sayT); n.sayT = setTimeout(() => { n.$say.hidden = true; n.el.classList.remove('talk'); }, 4200);
  };
  // 아이들이 가까이 가면: 지키는 사람은 두 번에 한 번 안전 한마디부터, 그 밖에는 두 아이 중 하나가 묻고(어른께는 높임말) 그 사람이 자리를 알려 준다
  const ADULT = new Set(['doc', 'elder', 'ranger', 'lifeguard']);
  const meet = (n) => {
    if (n.L.near && (n.nc = (n.nc || 0) + 1) % 2) { npcSay(n, 'safe'); return; }
    if (!n.L.place) { npcSay(n, 'near'); return; }
    // 두 아이가 말하는 중이면 묻지 않고 대답도 하지 않는다 — 1초 뒤 아직 가까우면 그때 묻는다
    if (!$say.hidden || npcs.some((a) => !a.$say.hidden)) { n.nearT = 2; return; }
    const who = Math.random() < 0.5 ? '유빈' : '유준', qs = ADULT.has(n.id) ? ['여기는 어떤 곳이에요?', '여기서는 뭘 볼 수 있어요?'] : ['여기는 어떤 곳이야?', '여기서는 뭘 볼 수 있어?'];
    say([who, qs[Math.floor(Math.random() * qs.length)]]); setTimeout(() => { if (alive && px(kid.pos, n.pos) < 160) npcSay(n, 'near'); }, 2800);
  };
  npcs.forEach((n) => n.el.querySelector('.pk-nhit').addEventListener('click', (e) => { e.stopPropagation(); if (moved > 6) return; npcSay(n, 'tap'); }));
  // 지금 화면에 보이는 사람만 골라 말하게(안 보이는 곳에서 말하면 소용없다)
  const onScreen = (n) => { const r = n.el.getBoundingClientRect(), V = $v.getBoundingClientRect(); return r.left > V.left + 20 && r.right < V.right - 20 && r.top > V.top + 40 && r.top < V.bottom; };
  // ── 파도(원장 2026-10-27 「해변도 파도가 움직이는 모습 연출할 수 있어?」): 바다 쪽 선(out)에서 물가(edge)로 파도 줄 셋이 번갈아 밀려와,
  // 물가에서 넓은 흰 거품이 되어 모래로 살짝 올라왔다 빠진다. 선은 해안선을 따라 조금씩 일렁인다(Blender 공원에서 투영한 해안선이라 그림의 물가와 맞는다).
  // 원장 태블릿에서 지도 가운데가 비어 보였다(2026-10-27 화면) — 지도 크기(2560×1440)의 파도 SVG를 매 프레임 다시 그리느라 그래픽 메모리가 모자랐다.
  // 그래서 화면 크기의 투명 캔버스를 쓰고 보이는 물가만 갱신한다.
  const SH = PARK.shore?.wide, wcv = document.createElement('canvas'), wx = wcv.getContext('2d'), WN = 3, WT = 7.5;
  const $bg = $host.querySelector('.pm-bg'), bx = $bg.getContext('2d', { alpha: false });
  wcv.className = 'pm-bg'; wcv.setAttribute('aria-hidden', 'true');
  if (!reduced) $bg.after(wcv);
  // 물마루는 끊긴 조각들(긴 것·짧은 것)로 — 한 줄로 이어 그리면 그어 놓은 선처럼 보인다. 파도마다 조각 무늬를 다르게
  const crest = (seed) => { let r = seed * 9301 + 49297; const R = () => ((r = (r * 9301 + 49297) % 233280) / 233280), out = []; for (let i = 0; i < 18; i++) out.push(Math.round(16 + R() * R() * 280), Math.round(10 + R() * 110)); return out; };
  const dashes = Array.from({ length: WN }, (_, k) => [crest(k + 1), crest(k + 7)]);
  // 그림에서 파란 바다만 남기는 가림막 — 그림의 물가가 3D 배치와 조금 달라도 파도가 모래 위로 올라가지 않고, 물가의 흰 거품에 닿으면 그 속으로 사라진다
  let sea = null, seaCv = null;
  const seaAt = (p) => { if (!sea) return false; const x = Math.round((p[0] / 100) * sea.W), y = Math.round((p[1] / 100) * sea.H); return x >= 0 && y >= 0 && x < sea.W && y < sea.H && sea.a[(y * sea.W + x) * 4 + 3] > 128; };
  const seaMask = () => { try {
    const W = 640, H = Math.round((640 * PARK.images.wide.h) / PARK.images.wide.w), c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage($img, 0, 0, W, H); const d = x.getImageData(0, 0, W, H), a = d.data;
    for (let i = 0; i < a.length; i += 4) { const blue = a[i + 2] > a[i] + 30 && a[i + 1] > a[i] + 10; a[i] = a[i + 1] = a[i + 2] = 255; a[i + 3] = blue ? 255 : 0; }
    sea = { W, H, a }; x.putImageData(d, 0, 0); const m = document.createElement('canvas'); m.width = W; m.height = H; const y = m.getContext('2d'); y.filter = 'blur(1.5px)'; y.drawImage(c, 0, 0);
    seaCv = m;
  } catch { /* 가림막 없이 */ } };
  // 바탕은 카메라가 움직일 때만 갱신한다. 얇은 물결과 생물은 별도 투명 층에 그린다.
  let waveLast = -1;
  const sizeLayer = (canvas, limit) => {
    const ratio = Math.min(limit, devicePixelRatio || 1, Math.sqrt(5000000 / (width * height)));
    const cw = Math.max(1, Math.round(width * ratio)), ch = Math.max(1, Math.round(height * ratio));
    if (canvas.width !== cw || canvas.height !== ch || canvas.style.width !== `${width}px` || canvas.style.height !== `${height}px`) {
      canvas.width = cw; canvas.height = ch;
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
    }
    return ratio;
  };
  const paint = () => {
    if (!I || !$img.naturalWidth) return;
    const dpr = sizeLayer($bg, 2);
    bx.setTransform(1, 0, 0, 1, 0, 0);
    if (!field) { bx.fillStyle = '#dfeee0'; bx.fillRect(0, 0, $bg.width, $bg.height); }
    bx.setTransform(dpr * s, 0, 0, dpr * s, dpr * tx, dpr * ty);
    bx.imageSmoothingQuality = 'high'; bx.drawImage($img, 0, 0, I.w, I.h);
    if (!reduced) paintLife(performance.now() / 1000);
  };
  const paintLife = (T) => {
    waveLast = T;
    const dpr = sizeLayer(wcv, 1.25);
    wx.setTransform(1, 0, 0, 1, 0, 0); wx.clearRect(0, 0, wcv.width, wcv.height);
    wx.setTransform(dpr * s, 0, 0, dpr * s, dpr * tx, dpr * ty);
    const bounds = { x: -tx / s, y: -ty / s, w: width / s, h: height / s };
    if (SH && (bounds.y + bounds.h > I.h * 0.8 || bounds.x + bounds.w > I.w * 0.76)) waves(T);
    if (field) drawNature(wx, T, bounds);
  };
  const waves = (T) => {
    wx.lineCap = 'round'; wx.lineJoin = 'round'; wx.strokeStyle = '#fff';
    for (let k = 0; k < WN; k++) {
      const ph = (T / WT + k / WN) % 1, run = Math.min(1, ph / 0.72), back = ph > 0.72 ? (ph - 0.72) / 0.28 : 0;
      // s0: 0 = 바다 쪽 선, 1 = 물가. 밀려와(가속) 물가에서 넓은 거품이 되어 빠진다
      const s0 = ph <= 0.72 ? run * run * (3 - 2 * run) : 1 - 0.1 * back, a = Math.min(1, ph / 0.25) * (1 - back);
      wx.beginPath();
      // 긴 직선 대신 위상이 조금씩 다른 잔물결을 넣고 맨 왼쪽 해안까지 잇는다.
      const at = (i, j) => {
        const u = i + j, q = s0 + 0.05 * Math.sin(u * 0.9 + T * 0.7 + k * 2.1) + 0.026 * Math.sin(u * 3 - T * 1.1) + 0.011 * Math.sin(u * 13 + T * 1.6);
        const coord = (d) => {
          const v = (a) => a[i][d] + j * (a[i + 1][d] - a[i][d]);
          return (v(SH.out) * (1 - q) + v(SH.edge) * q) / 100;
        };
        wx.lineTo(coord(0) * I.w, coord(1) * I.h);
      };
      for (let i = 0; i < SH.edge.length - 1; i++) {
        const steps = Math.max(4, Math.ceil(px(SH.edge[i], SH.edge[i + 1]) / 12));
        for (let j = i ? 0 : -steps; j < steps; j++) at(i, j / steps);
      }
      wx.globalAlpha = 0.13 * a; wx.lineWidth = 9 + (22 * Math.max(0, run - 0.6)) / 0.4 + 12 * back; wx.setLineDash(dashes[k][1]); wx.lineDashOffset = -(T * 9 + k * 97); wx.stroke();
      wx.globalAlpha = 0.39 * a; wx.lineWidth = 2 + 2.5 * run; wx.setLineDash(dashes[k][0]); wx.stroke();
    }
    wx.globalAlpha = 1; wx.setLineDash([]);
    // 그림의 파란 바다에만 남긴다(그림의 물가가 3D 배치와 조금 달라도 모래 위로 올라가지 않게)
    if (seaCv) { wx.globalCompositeOperation = 'destination-in'; wx.drawImage(seaCv, 0, 0, I.w, I.h); wx.globalCompositeOperation = 'source-over'; }
  };
  const waveStep = (T) => { if (!cameraFrame && T - waveLast >= 1 / 24) paintLife(T); };
  let npcRaf = 0, npcLast = performance.now(), talkT = 8, lastTalker = null;
  const npcStep = (now) => { if (!alive) return; const dt = Math.min(0.05, (now - npcLast) / 1000); npcLast = now;
    if (I) { keyStep(dt); for (const n of npcs) n.A.setHidden(!npcVisible(n)); }
    if (I && !reduced) {
      waveStep(now / 1000);
      for (const n of npcs) {
        if (n.wait > 0) { n.wait -= dt; if (n.wait <= 0 && n.pts.length >= 2) n.A.setWalking(true); continue; }
        if (n.pts.length >= 2) {
          const a = n.pts[n.i], b = n.pts[n.i + n.dir], seg = px(a, b) || 1; n.t += (14 * dt) / seg;
          n.pos = [a[0] + (b[0] - a[0]) * Math.min(1, n.t), a[1] + (b[1] - a[1]) * Math.min(1, n.t)]; putNpc(n); n.A.face((b[0] - a[0]) * I.w, (b[1] - a[1]) * I.h);
          if (n.t >= 1) { n.t = 0; n.i += n.dir; if (n.i <= 0 || n.i >= n.pts.length - 1) { n.dir = -n.dir; n.wait = 2 + Math.random() * 3; n.A.setWalking(false); n.A.face(0); } }
          continue;
        }
        // 제자리 둘레 거닐기: 자리에서 조금 떨어진 곳으로 갔다가 쉬고, 가끔 제자리로 돌아온다
        const base = n.pts[0]; if (!base) continue;
        if (!n.tgt) { n.from = n.pos; n.tgt = Math.random() < 0.35 ? base : [base[0] + (Math.random() * 2 - 1) * 0.7, base[1] + (Math.random() * 2 - 1) * 0.9]; n.t = 0; n.A.setWalking(true); }
        const seg = px(n.from, n.tgt) || 1; n.t += (9 * dt) / seg;
        n.pos = [n.from[0] + (n.tgt[0] - n.from[0]) * Math.min(1, n.t), n.from[1] + (n.tgt[1] - n.from[1]) * Math.min(1, n.t)]; putNpc(n); n.A.face((n.tgt[0] - n.from[0]) * I.w, (n.tgt[1] - n.from[1]) * I.h);
        if (n.t >= 1) { n.tgt = null; n.wait = 4 + Math.random() * 6; n.A.setWalking(false); n.A.face(0); }
      }
      // 아이들이 가까이(그림 위 160px 안) 오면 그 사람이 한마디 — 자리 설명, 지키는 사람은 안전 한마디와 번갈아(같은 사람은 14초에 한 번)
      for (const n of npcs) { n.nearT -= dt; if (n.nearT <= 0 && px(kid.pos, n.pos) < 160) { n.nearT = 14; meet(n); } }
      talkT -= dt;
      // 그 밖에는 거닐다가 가끔 한 사람만(16~26초에 한 번, 화면에 보이고 걷고 있는 사람). 두 아이가 말하는 동안은 쉰다
      if (talkT < 0 && $say.hidden) { talkT = 16 + Math.random() * 10; const can = npcs.filter((n) => n !== lastTalker && n.$say.hidden && n.wait <= 0 && onScreen(n)); const n = can[Math.floor(Math.random() * can.length)]; if (n) { lastTalker = n; npcSay(n); } }
    }
    npcRaf = requestAnimationFrame(npcStep); };
  npcRaf = requestAnimationFrame(npcStep);
  // 지도가 화면 밖이면 그리기를 쉰다
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => cast.pause(!es[es.length - 1].isIntersecting)) : null; io?.observe($v);
  const face = (dx, dy = 0) => K3.face(dx, dy);
  const say = (q) => { clearTimeout(kid.sayT); if (!q) { $say.hidden = true; return; }
    const line = (i) => { $say.innerHTML = `<b>${esc(q[i])}</b>${esc(q[i + 1])}`; $say.hidden = false; $say.style.marginLeft = '0px'; $say.style.setProperty('--tail', '50%');
      // 지도 가장자리에서는 말풍선을 안쪽으로 밀고 꼬리만 아이들 쪽에 남긴다(말풍선은 화면에서 --kk배 크기)
      // 말풍선은 아이들 배율(--kk)을 되돌려 늘 같은 크기 → 옮길 거리는 부모(아이들) 단위로 sh/KK, 꼬리는 말풍선 단위(=화면)로 sh
      const r = $say.getBoundingClientRect(), V = $v.getBoundingClientRect();
      const sh = rot ? (r.bottom > V.bottom - 8 ? V.bottom - 8 - r.bottom : r.top < V.top + 8 ? V.top + 8 - r.top : 0) : (r.right > V.right - 8 ? V.right - 8 - r.right : r.left < V.left + 8 ? V.left + 8 - r.left : 0);
      if (sh) { $say.style.marginLeft = `${sh / KK}px`; $say.style.setProperty('--tail', `calc(50% - ${sh}px)`); } };
    line(0); kid.sayT = setTimeout(() => { if (q.length < 4) { $say.hidden = true; return; } line(2); kid.sayT = setTimeout(() => { $say.hidden = true; }, 2600); }, 2600); };
  // 지도 카메라: 아이들이 화면 가운데(가로·세로 30~70%)를 벗어날 때만, 지수로 부드럽게 따라간다
  const followKid = (dt) => {
    const sx = tx + (kid.pos[0] / 100) * I.w * s, sy = ty + (kid.pos[1] / 100) * I.h * s, W = width, H = height;
    let gx = tx, gy = ty; if (sx < W * 0.3) gx += W * 0.3 - sx; else if (sx > W * 0.7) gx -= sx - W * 0.7; if (sy < H * 0.3) gy += H * 0.3 - sy; else if (sy > H * 0.7) gy -= sy - H * 0.7;
    const a = 1 - Math.exp(-5 * dt), x = tx, y = ty;
    tx += (gx - tx) * a; ty += (gy - ty) * a; clamp();
    if (tx !== x || ty !== y) apply();
  };
  const nearestNode = (p) => { let best = null, bd = 1e9; for (const [k, q] of G.N) { const d = px(q, p); if (d < bd) { bd = d; best = k; } } return best; };
  const stopWalk = () => { cancelAnimationFrame(kid.raf); kid.walk = null; $kids.classList.remove('walk'); K3.setWalking(false); };
  const walkTo = (toKey, ms, done, tail) => {
    // 길 위가 아닌 곳(누른 자리·방향키로 간 자리)에 서 있으면 가장 가까운 길 점에서 출발한다 — 그 자리를 길 점으로 찾으면 길이 없어 멈췄다
    const w = kid.walk, here = G.N.has(key(kid.pos)) ? key(kid.pos) : nearestNode(kid.pos), links = w ? [w.pts[w.i].k, w.pts[w.i + 1].k].filter((k) => G.N.has(k)) : [here];
    const pts = route(kid.pos, links.length ? links : [here], toKey); if (tail && px(pts[pts.length - 1].p, tail) > 2) pts.push({ k: '@t', p: tail });
    walkPath(smooth(pts), ms, done);
  };
  // 꺾인 길을 둥글게(차이킨 두 번) — 길 모퉁이에서 휙 꺾이지 않고 돌아 걷는다. 처음·끝 점은 그대로
  const smooth = (pts) => { let q = pts; for (let r = 0; r < 2 && q.length > 2; r++) { const o = [q[0]]; for (let i = 0; i < q.length - 1; i++) { const a = q[i].p, b = q[i + 1].p; if (i > 0) o.push({ k: '@s', p: [a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25] }); if (i < q.length - 2) o.push({ k: '@s', p: [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75] }); } o.push(q[q.length - 1]); q = o; } return q; };
  // 실제 걷기: 점들을 따라. 원장 2026-10-27 「캐릭터 움직이는 게 너무 빨라」 → 초당 그림 220px(전에 460), 아주 먼 길만 조금 빨리(최대 12초)
  const walkPath = (pts, ms, done) => {
    stopWalk(); say(null);
    const segs = pts.slice(1).map((q, i) => px(pts[i].p, q.p)), len = segs.reduce((a, b) => a + b, 0);
    if (reduced || len < 1) {
      kid.pos = pts[pts.length - 1].p; putKids(); face(0);
      if (kid.follow) followKid(5);
      done?.(); return;
    }
    const v = ms ? len / (ms / 1000) : Math.max(220, len / 12);
    kid.walk = { pts, i: 0, d: 0, done: 0, vel: 0 }; $kids.classList.add('walk'); K3.setWalking(true);
    let last = performance.now();
    const step = (now) => { if (!alive || !kid.walk) return; const dt = Math.max(0, Math.min(0.12, (now - last) / 1000)); last = now; const W = kid.walk;
      // 속도는 서서히 붙고, 남은 거리가 줄면 서서히 멈춘다(실제 시간 기준이라 화면 Hz와 무관)
      const remain = len - W.done, want = Math.min(v, remain * 2.5 + 25); W.vel += (want - W.vel) * (1 - Math.exp(-5 * dt)); const st = Math.min(remain, W.vel * dt); W.d += st; W.done += st;
      while (W.i < segs.length - 1 && W.d > segs[W.i]) { W.d -= segs[W.i]; W.i++; }
      const a = pts[W.i].p, b = pts[W.i + 1].p, t = Math.min(1, W.d / (segs[W.i] || 1));
      kid.pos = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; putKids(); face((b[0] - a[0]) * I.w, (b[1] - a[1]) * I.h);
      // 확대해 둔 상태면 지도가 아이들을 따라간다(손으로 끌면 멈춤)
      if (kid.follow) followKid(dt);
      if (W.done >= len - 0.001) { kid.pos = pts.at(-1).p; putKids(); stopWalk(); face(0); done?.(); return; }
      kid.raf = requestAnimationFrame(step); };
    kid.raf = requestAnimationFrame(step); };

  // 넓은 화면은 숲과 모래사장까지 한눈에, 세로 화면은 두 친구와 가까운 표부터 보여 준다.
  const firstView = () => {
    if (!field) return view(...PARK.start[kind]);
    const z = Math.min(1.09, Math.max(1, width / (I.w * fit * 0.88)));
    return view(width < height ? 45.1 : 51, 54, z);
  };
  const load = (intro) => {
    kind = 'wide'; I = PARK.images[kind]; G = graph();
    width = $v.clientWidth; height = $v.clientHeight;
    $m.style.width = `${I.w}px`; $m.style.height = `${I.h}px`; place();
    fit = (field ? Math.max : Math.min)(width / I.w, height / I.h);
    const sp = start && PARK.spots.find((x) => x.id === start);
    const goal = sp ? view(...sp[kind], field ? 1.45 : 2) : firstView();
    stopWalk(); kid.pos = intro && !reduced ? PARK.walk.entrance[kind][0] : stand(kid.spot); putKids(); face(0); npcReset();
    $pins.forEach((b) => b.classList.toggle('here', b.dataset.spot === kid.spot));
    showPins();
    if (!intro || reduced) { s = goal.s; tx = goal.tx; ty = goal.ty; clamp(); apply(); return; }
    const initial = view(width < height ? 44 : 50, 50, 1);
    s = initial.s; tx = initial.tx; ty = initial.ty; clamp(); apply();
    introTimer = setTimeout(() => {
      if (!alive) return;
      fly(goal, field ? 1700 : 3600); kid.follow = false;
      walkTo(key(hub()), field ? 2200 : 3400, () => { if (!field) say(HELLO); });
    }, 250);
  };
  $img.onload = () => {
    if (!alive) return;
    seaMask(); load(!start && !queuedSpot);
    if (queuedSpot) go(queuedSpot);
  };
  $img.src = PARK.images.wide.src;
  // 끌기·두 손가락 확대
  // 세로로 든 폰에서 「가로로 크게」는 지도 상자를 90° 돌려 그린다 → 손가락 좌표를 상자 안 좌표로 바꿔 쓴다(돌린 상자: 안쪽 x = 화면 y, 안쪽 y = 화면 폭 − 화면 x)
  let rot = false;
  const loc = (e) => { if (rot) return [e.clientY, innerWidth - e.clientX]; const r = $v.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const pts = new Map(); let moved = 0, pinch = 0;
  $v.addEventListener('pointerdown', (e) => { if (!I || e.button !== 0 || e.target.closest('.pm-ctrl, .pm-zoom, .pk-panel')) return; pts.set(e.pointerId, loc(e)); moved = 0; takeControl(); if (pts.size === 2) { const [a, b] = [...pts.values()]; moved = 99; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  $v.addEventListener('pointermove', (e) => { const p = pts.get(e.pointerId); if (!p) return; const q = loc(e), dx = q[0] - p[0], dy = q[1] - p[1];
    if (pts.size === 1) { moved += Math.abs(dx) + Math.abs(dy); if (moved > 6) { $v.setPointerCapture?.(e.pointerId); tx += dx; ty += dy; clamp(); apply(); } }
    pts.set(e.pointerId, q);
    if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoomAt(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; moved = 99; } });
  const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch = 0; };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => $v.addEventListener(t, up));
  // 대회 폴더 안 지도는 Ctrl+휠(쪽 넘김과 겹치지 않게), 탐험(전체 화면)은 그냥 휠로 확대·축소
  $v.addEventListener('wheel', (e) => { if ((!e.ctrlKey && !field) || !I) return;
    e.preventDefault(); takeControl();
    const q = loc(e), delta = e.deltaY * (e.deltaMode ? 16 : 1);
    zoomAt(Math.exp(-Math.max(-150, Math.min(150, delta)) * (e.ctrlKey ? 0.004 : 0.0015)), q[0], q[1]); }, { passive: false });
  // 단추·키 확대는 0.35초 동안 부드럽게
  const zoomMid = (f) => { if (!I) return; takeControl(); const ns = Math.max(fit, Math.min(fit * 4, s * f)), cx = width / 2, cy = height / 2; fly({ s: ns, tx: cx - ((cx - tx) * ns) / s, ty: cy - ((cy - ty) * ns) / s }, 350); };
  $host.querySelectorAll('[data-zf]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); zoomMid(+b.dataset.zf > 0 ? 1.25 : 0.8); }));
  $host.querySelector('[data-center]')?.addEventListener('click', () => {
    if (!I) return;
    takeControl(); kid.follow = true;
    fly(view(...kid.pos, 1), 500);
  });
  const onZoomKey = (e) => { if (!field || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea')) return; if (e.key === '+' || e.key === '=') zoomMid(1.25); else if (e.key === '-' || e.key === '_') zoomMid(0.8); };
  if (field) addEventListener('keydown', onZoomKey);
  $host.querySelectorAll('[data-z]').forEach((b) => b.addEventListener('click', () => { const z = +b.dataset.z; kid.follow = false; if (!z) return fly({ s: fit, tx: 0, ty: 0 }, 700); zoomAt(z > 0 ? 1.4 : 1 / 1.4, width / 2, height / 2); }));
  // 표 → 그 자리의 관찰
  // ── 지점에서 바로 스케치: 그 세트의 대상 실사 사진(있으면)을 옆에 띄운 그리기판 → 내 보고서(연습 화면과 같은 저장소)의 관찰그림 칸에 넣는다
  const loadRep = (S) => { let R = null; try { R = JSON.parse(localStorage.getItem(STORE(S.unit.id)) || 'null'); } catch { /* 새로 */ } return validReport(R) && R.unit === S.unit.id ? R : emptyReport(S.unit, reportCfg(S.unit.id, S.level, 'nature'), S.level, 'nature'); };
  const drawnAt = (S, i) => { try { const R = JSON.parse(localStorage.getItem(STORE(S.unit.id)) || 'null'); return !!R?.photos?.some((p) => p.cell === obsKey('sheet', i)); } catch { return false; } };
  const imgOk = (src) => new Promise((res) => { const im = new Image(); im.onload = () => res(true); im.onerror = () => res(false); im.src = src; });
  const sketchHere = async (S, i, $b) => {
    const $msg = $panel.querySelector('.pk-sk-msg'); let spec = null;
    try { spec = S.mod.SPECIMENS[i](); } catch { /* 이름 없이 */ }
    const photo = spec?.id ? `./assets/observe/${spec.id}-1.jpg` : null, has = photo && await imgOk(photo);
    const R0 = loadRep(S), k = obsKey('sheet', i), old = R0.photos.find((p) => p.cell === k);
    const src = await openSketch({ title: `관찰그림 ${CIRCLED[i] || i + 1}`, src: old?.src || null, reference: has ? () => photo : null, guideLine: true });
    if (!src) return;
    const R = loadRep(S), at = R.photos.findIndex((p) => p.cell === k);
    if (at >= 0) R.photos[at] = { ...R.photos[at], src, drawn: true }; else R.photos.push({ src, cap: '', cell: k, drawn: true });
    R.updatedAt = Date.now();
    try { localStorage.setItem(STORE(S.unit.id), JSON.stringify(R)); } catch { $msg.textContent = '그림이 너무 커서 저장하지 못했어요. 보고서에서 다른 그림을 하나 지워 보세요.'; return; }
    $b.classList.add('done');
    $msg.innerHTML = `내 보고서 관찰그림 ${CIRCLED[i] || i + 1}에 넣었어요. ${has ? '' : '(이 대상은 실사 사진이 아직 없어 3D 모형은 연습 화면에서 봐요.) '}<a href="#/observe/${S.id}">보고서에서 보기 →</a>`;
  };
  const open = (id) => {
    const p = PARK.spots.find((x) => x.id === id), S = p.set ? sets[p.set] : null, q = ASK[id] || [];
    $panel.hidden = false;
    $panel.innerHTML = `<div class="pk-talk"><p><b>${esc(q[0])}</b>${esc(q[1])}</p><p><b>${esc(q[2])}</b>${esc(q[3])}</p></div>
      <h3><i>${field ? spotIcon(p.id) : p.icon}</i>${esc(p.name)}${S ? `<small>${S.level === 'mid' ? '중등' : '초등'} · ${esc(S.title)}</small>` : '<small>대회 안내</small>'}</h3>
      ${S ? `<p class="pk-lead">${esc(S.lead)}</p><ol class="pk-steps">${S.steps.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
        <div class="pk-sk"><b>✎ 여기서 바로 그리기</b><span class="pk-sk-btns">${S.mod.SPECIMENS.map((_, i) => `<button type="button" data-sk="${i}" class="${drawnAt(S, i) ? 'done' : ''}">${CIRCLED[i] || i + 1}</button>`).join('')}</span><small>관찰할 대상 번호를 골라 그려요. 그린 그림은 내 보고서 「관찰그림」 그 번호 칸에 바로 들어가요. 연필로 — 색칠·명암 없이 선으로.</small><p class="pk-sk-msg" aria-live="polite"></p></div>
        <div class="pk-go"><a class="pk-btn" href="#/observe/${S.id}">이 자리에서 관찰하기 →</a>${sampleFor(S.id) ? `<a class="pk-btn alt" href="#/observe/${S.id}/follow">📝 예시 보고서 따라 하기</a>` : ''}<span>표본 ${S.mod.SPECIMENS.length}종 · 3D 모형 · 실사 사진 · 예시 보고서</span></div>`
        : `<p class="pk-lead">대회 날은 주제와 장소를 그 자리에서 받아요. 아래 안내에서 누가 나가는지, 얼마나 걸리는지, 무엇을 내는지, 심사에서 무엇을 보는지 먼저 읽어요.</p>
        <div class="pk-go"><a class="pk-btn" href="#/contest/nature" data-guide>대회 안내 읽기 ↓</a></div>`}`;
    $panel.querySelector('[data-guide]')?.addEventListener('click', (e) => { e.preventDefault(); document.getElementById('ct-guide')?.scrollIntoView({ behavior: 'smooth' }); });
    $panel.querySelectorAll('[data-sk]').forEach((b) => b.addEventListener('click', () => sketchHere(S, +b.dataset.sk, b)));
    say(q);
    if (!big) $panel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' }); else $panel.scrollTop = 0;
  };
  const go = (id) => {
    if (!I) { queuedSpot = id; return; }
    takeControl(); held.clear(); onDepart?.(id);
    $pins.forEach((b) => b.classList.toggle('on', b.dataset.spot === id)); $pins.forEach((b) => b.classList.remove('here'));
    kid.spot = id; kid.follow = field || s > fit * 1.15;
    walkTo(key(stand(id)), 0, () => { if (kid.spot !== id) return; if (field) { $pins.forEach((b) => b.classList.toggle('here', b.dataset.spot === id)); onArrive?.(id, true); } else open(id); });
  };
  $pins.forEach((b) => b.addEventListener('click', (e) => { if (e.detail && moved > 6) { e.preventDefault(); return; } go(b.dataset.spot); }));
  // ── 탐험: 두 아이 조종(원장 「캐릭터 조정할 수도 있어야지」) — 땅을 누르면 그 자리로 걸어가고(길을 따라 가까운 곳까지 → 그 자리), 방향키·WASD로도 걷는다.
  // 바다는 그림의 파란 픽셀로 알아본다 — 바다를 누르면 가장 가까운 길에서 멈춘다. 걷다가 지점 가까이에서 서면 그 지점에 온 것으로 친다.
  const arrived = () => { if (!field) return; const near = PARK.spots.map((x) => ({ x, d: Math.min(px(kid.pos, stand(x.id)), px(kid.pos, x[kind])) })).sort((a, b) => a.d - b.d)[0];
    if (near && near.d < 120 && kid.spot !== near.x.id) { kid.spot = near.x.id; $pins.forEach((b) => { b.classList.toggle('here', b.dataset.spot === kid.spot); b.classList.remove('on'); }); onArrive?.(kid.spot); } else if (!near || near.d >= 120) { const was = kid.spot; kid.spot = ''; $pins.forEach((b) => b.classList.remove('here')); if (was) onArrive?.(''); } };
  const walkHere = (p) => {
    // 누른 곳까지 곧장 걷는다(수의 나라 지도처럼, 길이 아니어도). 가는 길에 물(바다·연못·개울 — 그림의 파란 픽셀)이 있으면 물가에서 멈춘다
    const a = kid.pos, n = Math.max(1, Math.ceil(px(a, p) / 10)); let end = p;
    for (let i = 1; i <= n; i++) { const q = [a[0] + ((p[0] - a[0]) * i) / n, a[1] + ((p[1] - a[1]) * i) / n]; if (seaAt(q)) { end = [a[0] + ((p[0] - a[0]) * (i - 1)) / n, a[1] + ((p[1] - a[1]) * (i - 1)) / n]; break; } }
    kid.follow = field || s > fit * 1.15; $pins.forEach((b) => b.classList.remove('on', 'here'));
    walkPath([{ k: '@', p: a }, { k: '@t', p: end }], 0, arrived);
  };
  if (field) $v.addEventListener('pointerup', (e) => {
    if (moved > 6 || !I || e.button !== 0 || e.target.closest('.pk-pin, .pk-nhit, .pm-ctrl, .pm-zoom, .pk-panel')) return;
    const q = loc(e), p = [((q[0] - tx) / s / I.w) * 100, ((q[1] - ty) / s / I.h) * 100];
    const $p = document.createElement('i'); $p.className = 'pk-ping'; $p.style.left = `${p[0]}%`; $p.style.top = `${p[1]}%`; $m.appendChild($p); setTimeout(() => $p.remove(), 800);
    held.clear(); onDepart?.(''); kid.spot = ''; walkHere(p);
  });
  let kv = 0;
  const held = new Set(), KEYS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] };
  const onKeyDown = (e) => { if (!field || !I || e.ctrlKey || e.metaKey || e.altKey || !KEYS[e.key] || e.target.closest?.('input, textarea')) return; e.preventDefault(); if (!held.size) { takeControl(); stopWalk(); say(null); onDepart?.(''); kid.spot = ''; $pins.forEach((b) => b.classList.remove('on', 'here')); } held.add(e.key); };
  const onKeyUp = (e) => { if (!held.delete(e.key) || held.size) return; K3.setWalking(false); $kids.classList.remove('walk'); arrived(); };
  const releaseKeys = () => { if (held.size) { held.clear(); stopWalk(); arrived(); } };
  if (field) { addEventListener('keydown', onKeyDown); addEventListener('keyup', onKeyUp); addEventListener('blur', releaseKeys); }
  const keyStep = (dt) => {
    if (!held.size || !I) { kv = 0; return; } let dx = 0, dy = 0; for (const k of held) { dx += KEYS[k][0]; dy += KEYS[k][1]; } if (!dx && !dy) return;
    kv += (320 - kv) * (1 - Math.exp(-8 * dt));
    const L = Math.hypot(dx, dy), v = kv * dt, nx = kid.pos[0] + ((dx / L) * v / I.w) * 100, ny = kid.pos[1] + ((dy / L) * v / I.h) * 100;
    $kids.classList.add('walk'); K3.setWalking(true); face(dx, dy);
    if (nx < 1 || nx > 99 || ny < 2 || ny > 99 || seaAt([nx, ny])) return;
    kid.pos = [nx, ny]; putKids();
    followKid(dt);
  };
  // 「가로로 크게」: 지도 상자가 화면을 다 덮는다. 안드로이드 등은 전체 화면 + 가로 고정, 안 되는 기기(아이폰)에서 세로로 들고 있으면 상자를 90° 돌려 그린다.
  // 관찰 패널도 그 안으로 옮겨 겹쳐 띄운다(닫으면 제자리).
  let big = false, fsOn = false;
  const portrait = () => innerHeight > innerWidth;
  const setRot = () => { rot = big && portrait(); $v.classList.toggle('rot', rot); };
  const enterBig = async () => {
    if (big) return; big = true; $v.classList.add('big'); document.documentElement.classList.add('pm-lock'); $v.appendChild($panel); $panel.classList.add('in-big');
    let fs = false;
    try { if ($v.requestFullscreen && portrait()) { await $v.requestFullscreen({ navigationUI: 'hide' }); await screen.orientation.lock('landscape'); fs = true; } } catch (_) { if (document.fullscreenElement) await document.exitFullscreen().catch(() => {}); }
    // 고정했다는데 화면이 실제로 안 돌아간 기기 — 전체 화면에서는 상자를 돌릴 수 없으니(브라우저가 막음) 전체 화면을 풀고 돌려 그린다
    if (fs) { await new Promise((r) => setTimeout(r, 700)); if (portrait()) { fs = false; try { screen.orientation.unlock?.(); } catch (_) {} await document.exitFullscreen?.().catch(() => {}); } }
    if (!fs && !portrait() && $v.requestFullscreen) { try { await $v.requestFullscreen({ navigationUI: 'hide' }); fs = true; } catch (_) {} }
    fsOn = fs; setRot(); load(false);
  };
  const exitBig = () => {
    if (!big) return; big = false; rot = false; fsOn = false; $v.classList.remove('big', 'rot'); document.documentElement.classList.remove('pm-lock'); $panel.classList.remove('in-big'); $v.after($panel);
    try { screen.orientation?.unlock?.(); } catch (_) {}
    if (document.fullscreenElement === $v) document.exitFullscreen?.().catch(() => {});
    load(false);
  };
  $host.querySelector('[data-big]')?.addEventListener('click', enterBig);
  $host.querySelector('[data-close]')?.addEventListener('click', exitBig);
  // 전체 화면이 밖에서 풀리면(뒤로 가기·쓸어내리기) 같이 닫는다 — 전체 화면을 못 써 돌려 그린 경우는 해당 없음
  const onFs = () => { if (big && fsOn && !document.fullscreenElement) exitBig(); };
  document.addEventListener('fullscreenchange', onFs);
  $v.addEventListener('keydown', (e) => { if (e.key === 'Escape') exitBig(); });
  // 회전하거나 안내 띠 높이가 바뀌어도 현재 위치·확대율·걷던 경로를 유지한다.
  const resize = () => {
    if (!I || !alive) return;
    setRot();
    const w = $v.clientWidth, h = $v.clientHeight;
    if (!w || !h || (width === w && height === h)) return;
    const follow = kid.follow; takeControl(); kid.follow = follow;
    const cx = (width / 2 - tx) / s, cy = (height / 2 - ty) / s, z = s / fit;
    width = w; height = h; lastScale = 0;
    fit = (field ? Math.max : Math.min)(width / I.w, height / I.h);
    s = z * fit; tx = width / 2 - cx * s; ty = height / 2 - cy * s; clamp(); apply();
  };
  const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  observer?.observe($v); addEventListener('resize', resize);
  return { go, spot: () => kid.spot, say, destroy() { alive = false; cancelAnimationFrame(anim); stopWalk(); clearTimeout(kid.sayT); clearTimeout(introTimer); cancelAnimationFrame(cameraFrame); observer?.disconnect(); removeEventListener('resize', resize); removeEventListener('blur', releaseKeys); removeEventListener('keydown', onKeyDown); removeEventListener('keydown', onZoomKey); removeEventListener('keyup', onKeyUp); document.removeEventListener('fullscreenchange', onFs); npcs.forEach((n) => clearTimeout(n.sayT)); document.documentElement.classList.remove('pm-lock'); cancelAnimationFrame(npcRaf); io?.disconnect(); cast.dispose(); } };
}
