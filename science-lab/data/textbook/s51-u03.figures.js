// 5-1 3단원 「용해와 용액」 교재 그림. 3D로 찍은 그림(tools/textbook-3d) 위에 이름표와 글자만 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s51-u03.shots.js';

const put = shots('s51-u03', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const sub = (x, y, t, o = {}) => txt(x, y, t, { size: 10.2, w: 500, fill: C.soft, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const arrowR = (x, y, w = 14) => `<path d="M${x} ${y}h${w}m-5 -4l5 4l-5 4" stroke="${G}" stroke-width="1.8" fill="none"/>`;
// 그림의 아래 끝(그림자 포함)이 bottom에 오게 놓는다. 이름표와 겹치지 않는다
const seat = (n, x, bottom, k) => put(n, x, bottom - (1 - SHOTS[n].at.c[1]) * SHOTS[n].h * k, k);
const lcd = (p, t) => { const [x, y] = p.at('lcd'); return txt(x, y + 3.5, t, { size: 10.5, w: 700, fill: '#1c3b28' }); };
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21; return panel(x, 0, cw, h) + put.fit(name, x + 4, 5, cw - 8, h - foot - 8).g + label(x + cw / 2, h - (b ? 19 : 7), a, { size }) + (b ? sub(x + cw / 2, h - 6, b) : ''); }).join('')); };
// 같은 크기(k)로 바닥을 맞춰 늘어놓는다. 뜨는 높이를 견주는 그림에 쓴다
const level = (list, { w = 480, h = 150, gap = 8, k = 40, keys = false, foot = 24 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, t, d], i) => { const x = i * (cw + gap); return panel(x, 0, cw, h) + (foot >= 18 ? seat(name, x + cw / 2, h - (d ? 32 : 22), k) : put(name, x + cw / 2, h - foot - 4, k)).g + (keys ? tag(x + 14, 14, '㉠㉡㉢㉣'[i]) : '') + (t ? label(x + cw / 2, h - (d ? 17 : 8), t) : '') + (d ? sub(x + cw / 2, h - 5, d) : ''); }).join('')); };
// (가)(나) 둘
const pair = (a, b, { w = 300, h = 140, ma = '(가)', mb = '(나)', k } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + (k ? put(n, x + cw / 2, h - 10, k).g : put.fit(n, x + 6, 20, cw - 12, h - 26).g) + mark(x + 7, 15, m)).join('')); };

export const FIG = {
  // ── 01 용해
  mixLab: () => { const L = [['sub-salt', 'melted', '소금'], ['sub-sugar', 'many-sugar', '설탕'], ['sub-flour', 'mix-flour', '밀가루'], ['sub-anchovy', 'mix-anchovy', '멸치 가루']]; const cw = 114; return svg(480, 156, L.map(([a, b, t], i) => { const x = i * (cw + 8); return panel(x, 0, cw, 156) + put.fit(a, x + 22, 4, 70, 34).g + put.fit(b, x + 8, 40, cw - 16, 96).g + label(x + cw / 2, 150, t); }).join('')); },
  terms: () => svg(480, 156, [['add-salt', '소금(용질)을 넣어요', 0], ['melting', '물(용매)에 녹아요', 166], ['melted', '소금물(용액)', 332]].map(([n, t, x]) => panel(x, 0, 148, 156) + seat(n, x + (n === 'add-salt' ? 62 : 74), 135, 31).g + label(x + 74, 149, t)).join('') + arrowR(150, 70) + arrowR(316, 70)),
  mixQ: () => svg(300, 208, [['melted'], ['mix-flour'], ['sweet-1'], ['mix-anchovy']].map(([n], i) => { const x = (i % 2) * 154, y = Math.floor(i / 2) * 106; return panel(x, y, 146, 102) + put(n, x + 80, y + 92, 33).g + tag(x + 14, y + 14, '㉠㉡㉢㉣'[i]); }).join('')),
  termsQ: () => svg(300, 118, [['add-salt', '(가)', 0], ['melting', '(나)', 103], ['melted', '(다)', 206]].map(([n, t, x]) => panel(x, 0, 94, 118) + put(n, x + (n === 'add-salt' ? 36 : 45), 108, 22).g + mark(x + 6, 15, t)).join('') + arrowR(93, 60, 10) + arrowR(196, 60, 10)),
  weighLab: () => { const a = put.fit('weigh-before', 20, 4, 200, 150), b = put.fit('weigh-after', 260, 4, 200, 150); return svg(480, 176, `${panel(0, 0, 234, 176)}${panel(246, 0, 234, 176)}${a.g}${b.g}${lcd(a, '183.0 g')}${lcd(b, '183.0 g')}${label(117, 169, '녹이기 전')}${label(363, 169, '녹인 뒤')}`); },
  weighQ: () => { const a = put.fit('weigh-before', 6, 18, 138, 118), b = put.fit('weigh-after', 156, 18, 138, 118); return svg(300, 140, `${panel(0, 0, 146, 140)}${panel(154, 0, 146, 140)}${a.g}${b.g}${lcd(a, '175.0 g')}${lcd(b, '?')}${mark(7, 15, '(가) 녹이기 전')}${mark(161, 15, '(나) 녹인 뒤')}`); },
  typeLab: () => row([['many-salt', '소금', '10숟가락 뒤'], ['many-sugar', '설탕', '10숟가락 뒤'], ['many-soda', '베이킹 소다', '10숟가락 뒤']], { h: 146 }),
  typeResult: () => { const L = [['설탕', 10, '모두 녹음'], ['소금', 8, '8숟가락까지 녹음'], ['베이킹 소다', 2, '2숟가락까지 녹음']]; return svg(400, 118, L.map(([n, v, t], i) => { const y = 8 + i * 36, len = v * 22; return txt(82, y + 16, n, { size: 11.5, w: 700, anchor: 'end' }) + panel(90, y, 230, 24, '#f2ecdd') + `<rect x="90" y="${y}" width="${len}" height="24" rx="4" fill="${['#2f6b4a', '#4d8a68', '#86ad93'][i]}"/>` + txt(326, y + 16, t, { size: 10.2, w: 600, fill: C.soft, anchor: 'start' }); }).join('')); },
  alumLab: () => svg(480, 158, [['alum-cold', '차가운 물(10 ℃)', 0], ['alum-warm', '따뜻한 물(40 ℃)', 246]].map(([n, t, x]) => panel(x, 0, 234, 158) + seat(n, x + 110, 137, 38).g + label(x + 117, 151, t)).join('')),
  alumCool: () => svg(400, 148, [['alum-warm', '따뜻할 때: 다 녹음', 0], ['alum-cooled', '식힌 뒤: 알갱이', 216]].map(([n, t, x]) => panel(x, 0, 184, 148) + seat(n, x + 88, 126, 34).g + label(x + 92, 141, t)).join('') + arrowR(190, 72, 20)),
  alumQ: () => level([['alum-res'], ['melted']], { w: 300, h: 138, k: 38, foot: 6 }).replace('</svg>', `${mark(7, 15, '(가)')}${mark(161, 15, '(나)')}</svg>`),
  typeQ: () => level([['many-salt'], ['many-soda'], ['many-sugar']], { w: 300, h: 130, k: 37, keys: true, foot: 4 }),
  alumGraph: () => { const X = t => 44 + t * 4.3, Y = v => 160 - v * 2.3, pts = [[10, 8], [20, 11], [40, 24], [60, 57]]; let s = ''; for (let v = 0; v <= 60; v += 10) s += `<path d="M44 ${Y(v)}H310" stroke="#ded5bf" stroke-width=".8"/>${txt(38, Y(v) + 4, v, { size: 10.5, fill: C.soft, anchor: 'end' })}`; s += `<path d="M44 16V160H310" stroke="${C.ink}" stroke-width="1.2" fill="none"/>`; for (const [t] of pts) s += txt(X(t), 175, t, { size: 10.5, fill: C.soft }); s += `<polyline points="${pts.map(([t, v]) => `${X(t)},${Y(v)}`).join(' ')}" fill="none" stroke="${G}" stroke-width="2.4"/>`; for (const [t, v] of pts) s += `<circle cx="${X(t)}" cy="${Y(v)}" r="3.4" fill="${G}"/>${label(X(t) - 6, Y(v) - 7, `${v} g`, { anchor: 'end' })}`; return svg(320, 192, s + txt(48, 12, '녹는 양(g)', { size: 10.5, fill: C.soft, anchor: 'start' }) + txt(312, 189, '물의 온도(℃)', { size: 10.5, fill: C.soft, anchor: 'end' })); },
  sumWeight: () => svg(400, 112, [['empty-water', '물 100 g', 0], ['sub-sugar', '설탕 20 g', 144], ['many-sugar', '설탕물 120 g', 288]].map(([n, t, x]) => panel(x, 0, 112, 112) + put.fit(n, x + 8, 6, 96, 82).g + label(x + 56, 103, t)).join('') + txt(128, 62, '+', { size: 22, w: 700, fill: G }) + txt(272, 62, '=', { size: 22, w: 700, fill: G })),
  poster: () => svg(400, 128, `<rect x="1" y="1" width="398" height="126" rx="8" fill="#fff" stroke="${G}" stroke-width="1.4"/>${put.fit('life-ringer', 10, 8, 78, 112).g}${txt(104, 30, '링거액은 왜 필요할까요?', { size: 14, w: 700, fill: GD, anchor: 'start' })}${txt(104, 56, '녹아 있는 것: 소금', { size: 11.5, anchor: 'start' })}${txt(104, 76, '쓰이는 곳: 병원에서 몸에 수분을 넣을 때', { size: 11.5, anchor: 'start' })}${txt(104, 96, '용액이라 좋은 점: 어느 부분이나 진하기가 같아요', { size: 11.5, anchor: 'start' })}${txt(104, 116, '조사한 곳과 날짜를 함께 적어요', { size: 10.2, w: 500, fill: C.soft, anchor: 'start' })}`),
  // ── 융합
  saltfarm: () => { const p = put.fit('saltfarm', 0, 0, 480, 240); const item = (k, x, y, t) => lead(p.at(k), x, y + 3) + `<rect x="${x - t.length * 6 - 6}" y="${y - 11}" width="${t.length * 12 + 12}" height="18" rx="9" fill="#fff" stroke="${G}" stroke-width="1"/>` + label(x, y + 2, t); return svg(480, 262, `<g transform="translate(0 16)">${p.g}${item('res', 68, 18, '① 저수지')}${item('evap', 190, 234, '② 증발지')}${item('cryst', 412, 218, '③ 결정지')}${item('shed', 438, 0, '소금 창고')}</g>`); },
  deadseaFig: () => { const p = put.fit('deadsea', 0, 0, 480, 198); return svg(480, 198, `${p.g}${lead(p.at('paper'), 122, 14)}${label(118, 17, '누운 채 신문 읽기', { anchor: 'end' })}${lead(p.at('shore'), 392, 172)}${label(388, 180, '소금 덩어리', { anchor: 'end' })}`); },
  // ── 02 진하기
  sweetRow: () => level([['sweet-1', '1숟가락'], ['sweet-2', '5숟가락'], ['sweet-3', '10숟가락']], { w: 460, h: 140, k: 36 }),
  weighConc: () => { const a = put.fit('weigh-only', 8, 4, 112, 100), b = put.fit('weigh-only', 138, 4, 112, 100); return svg(260, 128, `${panel(0, 0, 126, 128)}${panel(134, 0, 126, 128)}${a.g}${b.g}${lcd(a, '162 g')}${lcd(b, '178 g')}${label(63, 120, '연한 설탕물')}${label(197, 120, '진한 설탕물')}`); },
  weighPairQ: () => { const a = put.fit('weigh-only', 8, 18, 130, 90), b = put.fit('weigh-only', 162, 18, 130, 90); return svg(300, 114, `${panel(0, 0, 146, 114)}${panel(154, 0, 146, 114)}${a.g}${b.g}${lcd(a, '178 g')}${lcd(b, '162 g')}${mark(7, 15, '(가)')}${mark(161, 15, '(나)')}`); },
  eggs: () => level([['egg-water', '물'], ['egg-mid', '연한 소금물'], ['egg-high', '진한 소금물']], { w: 460, h: 150, k: 40 }),
  tomatoes: () => level([['tom-water', '물'], ['tom-mid', '연한 소금물'], ['tom-high', '진한 소금물']], { w: 460, h: 140, k: 36 }),
  tomQ: () => level([['tom-mid'], ['tom-water'], ['tom-high']], { w: 300, h: 130, k: 37, keys: true, foot: 4 }),
  sweetQ: () => level([['sweet-1'], ['sweet-3'], ['sweet-2']], { w: 300, h: 130, k: 37, keys: true, foot: 4 }),
  change: () => svg(440, 168, [['more-solute', '설탕을 더 넣으면', '진해져요', 0, 72], ['more-water', '물을 더 넣으면', '연해져요', 226, 96]].map(([n, t, d, x, cx]) => panel(x, 0, 214, 168) + seat(n, x + cx, 134, 29).g + label(x + 107, 149, t) + sub(x + 107, 162, d)).join('')),
  changeQ: () => svg(300, 140, [['more-solute', '(가)', 0, 56], ['more-water', '(나)', 154, 80]].map(([n, m, x, cx]) => panel(x, 0, 146, 140) + put(n, x + cx, 132, 26).g + mark(x + 7, 15, m)).join('')),
  hydros: () => level([['hydro-1', '물'], ['hydro-2', '연한 소금물'], ['hydro-3', '진한 소금물']], { w: 460, h: 178, k: 36 }),
  hydroQ: () => level([['hydro-2'], ['hydro-1'], ['hydro-3']], { w: 300, h: 160, k: 36, keys: true, foot: 4 }),
  hydroEss: () => level([['hydro-3'], ['hydro-1'], ['hydro-2']], { w: 360, h: 156, k: 34, keys: true, foot: 4 }),
  // ── 생활
  lifeSols: () => row([['life-ion', '이온 음료'], ['life-hand', '손 소독제'], ['life-ringer', '링거액'], ['life-wash', '세탁 세제'], ['life-sea', '바닷물'], ['life-vinegar', '식초']], { h: 124, gap: 6, size: 11 }),
  lifeQ: () => level([['life-ion', '이온 음료'], ['life-hand', '손 소독제'], ['life-ringer', '링거액'], ['life-wash', '세탁 세제']], { w: 300, h: 128, k: 19, keys: true }),
  // ── 단원 정리: 답이 되는 글자를 넣지 않는다
  sumScale: () => svg(300, 104, [['weigh-before', 0], ['weigh-after', 154]].map(([n, x]) => panel(x, 0, 146, 104) + put.fit(n, x + 8, 5, 130, 94).g).join('') ),
  sumLife: () => svg(300, 92, ['life-ion', 'life-hand', 'life-ringer', 'life-wash'].map((n, i) => panel(i * 76, 0, 72, 92) + put.fit(n, i * 76 + 6, 6, 60, 80).g).join('')),
  // ── 만들기
  make1: () => svg(150, 92, put.fit('make1', 6, 20, 138, 52).g), make2: () => svg(150, 92, put.fit('make2', 20, 2, 110, 88).g), make3: () => svg(150, 92, put.fit('make3', 8, 2, 134, 88).g), make4: () => svg(150, 92, put.fit('make4', 2, 2, 146, 88).g),
  sumEgg: () => level([['egg-water', '연해요'], ['egg-mid', ''], ['egg-high', '진해요']], { w: 340, h: 126, k: 28, foot: 26 }),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 172, 40)}${link(206, 96, 172, 96)}${link(206, 96, 172, 152)}${link(274, 96, 308, 40)}${link(274, 96, 308, 96)}${link(274, 96, 308, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '용해와', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '용액', { size: 12, w: 700, fill: '#fff' })}
      ${label(86, 14, '01 용해와 녹는 양', { fill: C.soft, size: 11 })}${label(394, 14, '02 진하기와 이용', { fill: C.soft, size: 11 })}
      ${node(0, 27, 172, '용질: 녹는 물질', { ...B, hide: true })}${node(0, 83, 172, '용질 종류, 물의 온도', { ...B, hide: true })}${node(0, 139, 172, '녹여도 무게는 그대로', B)}
      ${node(308, 27, 172, '색, 무게, 뜨는 정도', { hide: true })}${node(308, 83, 172, '용질을 늘리면 진해짐')}${node(308, 139, 172, '생활 속 용액의 필요성')}`);
  },
};
