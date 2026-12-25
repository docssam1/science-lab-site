// 4-2 1단원 「밤하늘 관찰」 교재 그림.
// 달·행성·도구는 3D로 찍은 그림(tools/textbook-3d/s42-u01.scenes.js), 별자리는 별의 실제 적경·적위로 그린 SVG다. 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s42-u01.shots.js';

const put = shots('s42-u01', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', NIGHT = '#1d2440';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const sub = (x, y, t, o = {}) => txt(x, y, t, { size: 10.2, w: 500, fill: C.soft, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.9" fill="${color}" stroke="#fff" stroke-width=".7"/>`;
const side = (p, k, x, y, t, d) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a }) + (d ? txt(x, y + 14, d, { size: 10.2, w: 500, fill: C.soft, anchor: a }) : ''); };

// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 10, size = 11.5, fill } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21; return panel(x, 0, cw, h, fill) + put.fit(name, x + 6, 6, cw - 12, h - foot - 9).g + label(x + cw / 2, h - (b ? 19 : 7), a, { size }) + (b ? sub(x + cw / 2, h - 6, b) : ''); }).join('')); };
const quad = (list, { w = 300, h = 210 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map((n, i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + put.fit(n, x + 24, y + 6, cw - 34, ch - 12).g + tag(x + 13, y + 13, '㉠㉡㉢㉣'[i]); }).join('')); };
const PHASE = [['moon-crescent', '초승달', '음력 2~3일'], ['moon-first', '상현달', '음력 7~8일'], ['moon-full', '보름달', '음력 15일'], ['moon-last', '하현달', '음력 22~23일'], ['moon-wane', '그믐달', '음력 27~28일']];
const SKY = '#e9edf5';
const PL = { mercury: '수성', venus: '금성', earth: '지구', mars: '화성', jupiter: '목성', saturn: '토성', uranus: '천왕성', neptune: '해왕성' };
const SIZE = { mercury: 0.4, venus: 0.9, earth: 1, mars: 0.5, jupiter: 11.2, saturn: 9.4, uranus: 4.0, neptune: 3.9 };
// 지름의 비가 맞게 놓는다. 토성 그림은 고리까지라 행성 지름(2.8)에 맞춰 폭을 늘린다.
const disc = (n, cx, cy, d) => { if (n === 'saturn') { const k = d / 2.8; return put(`planet-${n}`, cx, cy, k).g; } return put(`planet-${n}`, cx, cy, d / 4).g; };
const wOf = (n, d) => n === 'saturn' ? d * SHOTS['planet-saturn'].w / 2.8 : d;
const sizeFig = (list, { k = 9, w = 480, h = 150, names = null, values = true } = {}) => { const gap = 6, ds = list.map(n => SIZE[n] * k), ws = list.map((n, i) => Math.max(wOf(n, ds[i]), names ? 22 : 34)); let x = (w - ws.reduce((a, b) => a + b, 0) - gap * (list.length - 1)) / 2; const base = h - (values ? 34 : 20); return svg(w, h, panel(0, 0, w, h) + list.map((n, i) => { const cx = x + ws[i] / 2; x += ws[i] + gap; return disc(n, cx, base - ds[i] / 2 - 4, ds[i]) + label(cx, base + 12, names ? names[i] : PL[n], { size: 11 }) + (values ? sub(cx, base + 26, String(SIZE[n] === 1 ? 1 : SIZE[n].toFixed(1))) : ''); }).join('')); };

// ── 북쪽 하늘: 별의 적경·적위(도)와 밝기. 북극을 가운데 둔다.
const STAR = {
  dubhe: [165.93, 61.75, 1.8], merak: [165.46, 56.38, 2.4], phecda: [178.46, 53.69, 2.4], megrez: [183.86, 57.03, 3.3], alioth: [193.51, 55.96, 1.8], mizar: [200.98, 54.93, 2.2], alkaid: [206.89, 49.31, 1.9],
  caph: [2.29, 59.15, 2.3], schedar: [10.13, 56.54, 2.2], gamma: [14.18, 60.72, 2.2], ruchbah: [21.45, 60.24, 2.7], segin: [28.6, 63.67, 3.4],
  polaris: [37.95, 89.26, 2], umiD: [263.05, 86.59, 4.3], umiE: [251.49, 82.04, 4.2], umiZ: [236.01, 77.79, 4.3], kochab: [222.68, 74.16, 2.1], pherkad: [230.18, 71.83, 3], umiH: [244.38, 75.76, 4.9],
};
const DIPPER = ['dubhe', 'merak', 'phecda', 'megrez', 'dubhe', null, 'megrez', 'alioth', 'mizar', 'alkaid'];
const CAS = ['caph', 'schedar', 'gamma', 'ruchbah', 'segin'];
const UMI = ['polaris', 'umiD', 'umiE', 'umiZ', 'kochab', 'pherkad', 'umiH', 'umiZ'];
const sky = (cx, cy, k, off = 40) => { const at = n => { const [ra, de] = STAR[n], t = (off - ra) * Math.PI / 180, r = (90 - de) * k; return [+(cx + r * Math.cos(t)).toFixed(1), +(cy - r * Math.sin(t)).toFixed(1)]; };
  const star = (n, s = 1) => { const [x, y] = at(n), r = (5.4 - STAR[n][2]) * 1.05 * s; return `<circle cx="${x}" cy="${y}" r="${(r * 2).toFixed(1)}" fill="#fff6d0" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="#fff8e0"/>`; };
  const lines = list => { let d = '', pen = 'M'; for (const n of list) { if (!n) { pen = 'M'; continue; } d += pen + at(n).join(' '); pen = 'L'; } return `<path d="${d}" fill="none" stroke="#9fb0d8" stroke-width="1.1" stroke-dasharray="4 3"/>`; };
  return { at, star, lines }; };
const night = (w, h) => `<rect width="${w}" height="${h}" rx="6" fill="${NIGHT}"/>` + Array.from({ length: 40 }, (_, i) => `<circle cx="${((i * 137.5) % (w - 12) + 6).toFixed(1)}" cy="${((i * 71.3 + i * i * 3.1) % (h - 12) + 6).toFixed(1)}" r=".7" fill="#8e9bc4"/>`).join('');
const white = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: '#fff', ...o });
const gold = '#ffd36a';
const ray = (a, b, t0, t1, color = gold) => `<path d="M${(a[0] + (b[0] - a[0]) * t0).toFixed(1)} ${(a[1] + (b[1] - a[1]) * t0).toFixed(1)}L${(a[0] + (b[0] - a[0]) * t1).toFixed(1)} ${(a[1] + (b[1] - a[1]) * t1).toFixed(1)}" stroke="${color}" stroke-width="1.4" stroke-dasharray="3 3" fill="none"/>`;
// merak → dubhe 거리를 1로 셀 때 dubhe에서 i칸 간 자리
const step = (s, i) => { const a = s.at('merak'), b = s.at('dubhe'), p = s.at('polaris'), d = [p[0] - b[0], p[1] - b[1]]; return [+(b[0] + d[0] * i / 5).toFixed(1), +(b[1] + d[1] * i / 5).toFixed(1)]; };

export const FIG = {
  // ── 달 표면
  moonSurface: () => { const p = put.fit('moon-full', 130, 3, 200, 200); return svg(480, 208, `${p.g}${side(p, 'sea', 104, 34, '어두운 곳', '달의 바다')}${side(p, 'pit', 356, 188, '충돌 구덩이', '둥글게 팬 곳')}${side(p, 'land', 356, 118, '밝은 곳', '높고 울퉁불퉁한 곳')}`); },
  moonSeaQ: () => { const p = put.fit('moon-full', 60, 3, 184, 184); return svg(300, 190, `${p.g}${lead(p.at('sea'), 46, 30)}${tag(36, 30, '㉠')}`); },
  moonSurfaceQ: () => { const p = put.fit('moon-full', 50, 3, 184, 184); return svg(300, 190, `${p.g}${[['sea', 36, 30, '㉠'], ['pit', 264, 164, '㉡']].map(([k, x, y, t]) => lead(p.at(k), x + (x < 150 ? 10 : -10), y) + tag(x, y, t)).join('')}`); },
  moonOld: () => svg(120, 96, put.fit('boot', 0, 0, 120, 96).g),
  craterLab: () => row([['crater-drop', '① 구슬 떨어뜨리기'], ['crater-hit', '② 가루가 튐'], ['crater-two', '③ 크고 작은 구덩이']], { h: 118, size: 11 }),
  craterQ: () => { const p = put.fit('crater-two', 14, 4, 272, 172); return svg(300, 180, `${p.g}${[['big', 40, 26, '㉠'], ['small', 262, 26, '㉡']].map(([k, x, y, t]) => lead(p.at(k), x, y + 10) + tag(x, y, t)).join('')}`); },
  balls: () => { const p = put.fit('balls', 20, 4, 160, 92); return svg(200, 112, `${p.g}${label(p.at('big')[0], 108, '큰 구슬')}${label(p.at('small')[0], 108, '작은 구슬')}`); },
  // ── 달 관찰
  observeLab: () => { const p = put.fit('observe', 90, 0, 300, 160); return svg(480, 164, `${p.g}${side(p, 'sheet', 80, 52, '관찰 기록판', '날짜와 모양 그리기')}${side(p, 'compass', 92, 128, '나침반', '바라본 쪽 확인')}${side(p, 'adult', 392, 36, '보호자와 함께', '')}`); },
  moonCycle: () => row(PHASE, { h: 128, gap: 8, fill: SKY }),
  moonCycleQ: () => row([['moon-full', '㉠'], ['moon-crescent', '㉡'], ['moon-last', '㉢'], ['moon-first', '㉣']], { w: 300, h: 100, gap: 6, fill: SKY }),
  moonPairQ: () => row([['moon-first', '(가)'], ['moon-last', '(나)']], { w: 300, h: 130, fill: SKY }),
  moonOneQ: () => svg(300, 118, panel(94, 0, 112, 118, SKY) + put.fit('moon-crescent', 100, 8, 100, 100).g),
  moonLogQ: () => row([['moon-crescent', '3일'], ['moon-first', '8일'], ['moon-full', '15일'], ['moon-last', '22일']], { w: 300, h: 100, gap: 6, fill: SKY }),
  // ── 태양계
  solar: () => { const L = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']; const s = put.fit('sun', 0, 18, 96, 96); return svg(480, 150, panel(0, 0, 480, 150, '#eef0f6') + s.g + label(48, 137, '태양') + L.map((n, i) => { const x = 116 + i * 46.5 + (i > 5 ? 3 : 0); return put.fit(`planet-${n}`, x - (n === 'saturn' ? 30 : 18), 46, n === 'saturn' ? 60 : 36, 36).g + label(x, i % 2 ? 110 : 30, PL[n], { size: 11 }) + `<path d="M${x} ${i % 2 ? 84 : 44}L${x} ${i % 2 ? 98 : 34}" stroke="${C.soft}" stroke-width=".8"/>`; }).join('') + sub(292, 140, '태양에서 가까운 차례')); },
  others: () => row([['moon-full', '위성', '행성 둘레를 도는 천체'], ['asteroid', '소행성', '돌 모양의 작은 천체'], ['comet', '혜성', '긴 꼬리가 생기기도 해요']], { h: 118 }),
  sunS: () => { const p = put.fit('sun', 25, 0, 120, 120); return svg(170, 122, p.g); },
  planets8: () => { const L = Object.keys(PL); return svg(480, 228, L.map((n, i) => { const x = (i % 4) * 121.5, y = Math.floor(i / 4) * 117; return panel(x, y, 115.5, 111) + put.fit(`planet-${n}`, x + 8, y + 5, 99.5, 84).g + label(x + 57.7, y + 104, PL[n]); }).join('')); },
  planetQ: () => quad(['planet-saturn', 'planet-mars', 'planet-jupiter', 'planet-earth']),
  jupiterS: () => { const p = put.fit('planet-jupiter', 6, 4, 120, 120); return svg(220, 128, `${p.g}${side(p, 'band', 136, 34, '줄무늬', '')}${side(p, 'spot', 136, 106, '큰 붉은 점', '')}`); },
  sizes: () => sizeFig(Object.keys(PL), { k: 6.6, h: 126 }),
  sizesQ: () => sizeFig(['earth', 'jupiter', 'mars'], { k: 11.4, w: 300, h: 160, names: ['㉠', '㉡', '㉢'], values: false }),
  clayMake: () => row([['clay-tools', '① 재료 고르기'], ['clay-make', '② 색과 무늬 나타내기']], { h: 126 }),
  clayRow: () => svg(480, 118, panel(0, 0, 480, 118) + put.fit('clay-row', 6, 4, 468, 92).g + sub(240, 110, '왼쪽부터 수성, 금성, 지구, 화성, 목성, 토성, 천왕성, 해왕성')),
  // ── 별과 별자리
  polaris: () => { const s = sky(236, 140, 3.6), p = s.at('polaris'), c = CAS.map(s.at);
    const nums = [1, 2, 3, 4].map(i => { const [x, y] = step(s, i); return `<circle cx="${x}" cy="${y}" r="2" fill="${gold}"/>`; }).join('');
    return svg(480, 280, `${night(480, 280)}${s.lines(DIPPER)}${s.lines(CAS)}${s.lines(UMI)}${ray(s.at('merak'), s.at('dubhe'), 0, 1)}${ray(s.at('dubhe'), p, 0, 0.93)}${nums}${Object.keys(STAR).map(n => s.star(n)).join('')}${white(p[0] + 10, p[1] - 6, '북극성', { anchor: 'start', size: 13 })}${white(s.at('alkaid')[0] + 6, 262, '북두칠성')}${white(c[2][0], 26, '카시오페이아자리')}${white(s.at('kochab')[0] - 4, s.at('kochab')[1] + 26, '작은곰자리', { fill: '#c8d4f4' })}${white(s.at('dubhe')[0] + 9, s.at('dubhe')[1] + 5, '①', { anchor: 'start' })}${white(s.at('merak')[0] + 5, s.at('merak')[1] + 16, '②', { anchor: 'start' })}${txt(step(s, 3)[0] + 8, step(s, 3)[1] + 16, '①②거리의 5배', { size: 11.5, w: 700, fill: gold, anchor: 'start' })}`); },
  cas: () => { const s = sky(112, 24, 4.1, -76), c = CAS.map(s.at), p = s.at('polaris'), m = s.at('gamma');
    const cross = (a, b, d, e) => { const t = ((d[0] - a[0]) * (e[1] - d[1]) - (d[1] - a[1]) * (e[0] - d[0])) / ((b[0] - a[0]) * (e[1] - d[1]) - (b[1] - a[1]) * (e[0] - d[0])); return [+(a[0] + (b[0] - a[0]) * t).toFixed(1), +(a[1] + (b[1] - a[1]) * t).toFixed(1)]; };
    const X = cross(c[0], c[1], c[4], c[3]);
    return svg(224, 212, `${night(224, 212)}${s.lines(CAS)}${ray(c[1], X, 0, 1, '#8fd3b0')}${ray(c[3], X, 0, 1, '#8fd3b0')}${ray(X, p, 0, 0.93)}${CAS.concat('polaris').map(n => s.star(n)).join('')}<circle cx="${X[0]}" cy="${X[1]}" r="2.8" fill="${gold}"/>${white(X[0], X[1] + 16, '㉮', { size: 13 })}${white(m[0] + 8, m[1] - 4, '㉯', { anchor: 'start', size: 13 })}${white(p[0] + 12, p[1] + 4, '북극성', { anchor: 'start' })}`); },
  casQ: () => { const s = sky(120, -96, 5.6, -76); return svg(240, 110, `${night(240, 110)}${s.lines(CAS)}${CAS.map(n => s.star(n)).join('')}`); },
  dipperQ: () => { const s = sky(176, 66, 3.5, 10), a = s.at('merak'), b = s.at('dubhe'), p = s.at('polaris'), u = [(p[0] - b[0]) / 5, (p[1] - b[1]) / 5];
    const P = (i, side = 0) => [b[0] + u[0] * i - u[1] * side, b[1] + u[1] * i + u[0] * side];
    const cand = [[P(2), '㉠'], [P(5), '㉡'], [P(8), '㉢'], [P(4, 3), '㉣']];
    const ys = cand.map(c => c[0][1]).concat(DIPPER.filter(Boolean).map(n => s.at(n)[1])), xs = cand.map(c => c[0][0]).concat(DIPPER.filter(Boolean).map(n => s.at(n)[0]));
    const x0 = Math.min(...xs) - 24, x1 = Math.max(...xs) + 24, y0 = Math.min(...ys) - 22, y1 = Math.max(...ys) + 22, W = 300, H = 220, k = Math.min(W / (x1 - x0), H / (y1 - y0));
    const body = `${s.lines(DIPPER)}${DIPPER.filter(Boolean).map(n => s.star(n)).join('')}${cand.map(([[x, y], t]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="#fff8e0"/>${white(x + 12, y + 4, t, { size: 13 })}`).join('')}`;
    return svg(W, H, `${night(W, H)}<g transform="translate(${((W - (x1 - x0) * k) / 2 - x0 * k).toFixed(1)} ${((H - (y1 - y0) * k) / 2 - y0 * k).toFixed(1)}) scale(${k.toFixed(3)})">${body}</g>`); },
  northSky: () => { const s = sky(160, 100, 2.5); return svg(300, 200, `${night(300, 200)}${s.lines(DIPPER)}${s.lines(CAS)}${Object.keys(STAR).filter(n => !/umi|kochab|pherkad/.test(n)).map(n => s.star(n)).join('')}${white(s.at('alkaid')[0] + 2, 188, '(가)')}${white(s.at('gamma')[0], 22, '(나)')}${white(s.at('polaris')[0] + 16, s.at('polaris')[1] + 4, '(다)')}`); },
  // ── 융합 읽기
  galileo: () => { const p = put.fit('galileo', 110, 2, 260, 186); return svg(480, 192, `${p.g}${side(p, 'front', 392, 28, '앞쪽 렌즈', '빛이 들어오는 곳')}${side(p, 'eye', 96, 108, '뒤쪽 렌즈', '눈을 대는 곳')}${side(p, 'body', 196, 26, '긴 통', '')}`); },
  stele: () => { const p = put.fit('stele', 150, 2, 180, 232); return svg(480, 236, `${p.g}${side(p, 'sky', 130, 112, '둥근 천문도', '별을 새긴 원')}${side(p, 'star', 350, 76, '별', '크기를 다르게 새김')}${side(p, 'text', 130, 196, '설명하는 글', '')}`); },
  // ── 창의 탐구
  make1: () => svg(150, 92, put.fit('can-1', 8, 2, 134, 88).g), make2: () => svg(150, 92, put.fit('can-2', 8, 2, 134, 88).g), make3: () => svg(150, 92, put.fit('can-3', 8, 2, 134, 88).g), make4: () => svg(150, 92, put.fit('can-4', 8, 2, 134, 88).g),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '밤하늘', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '관찰', { size: 12, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 달', { fill: C.soft, size: 11 })}${label(393, 14, '02 태양계와 별자리', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '표면: 바다, 충돌 구덩이', { ...B, hide: true })}${node(0, 83, 168, '모양: 초승달에서 그믐달', B)}${node(0, 139, 168, '약 30일마다 되풀이', { ...B, hide: true })}
      ${node(306, 27, 174, '태양: 스스로 빛나는 별')}${node(306, 83, 174, '행성: 수성에서 해왕성')}${node(306, 139, 174, '북극성: 북쪽 하늘', { hide: true })}`);
  },
};
