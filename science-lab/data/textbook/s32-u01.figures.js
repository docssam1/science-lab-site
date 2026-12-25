// 3-2 1단원 「물체와 물질」 교재 그림. 장면은 3D로 뽑고, 글자와 선은 여기서 얹는다.
import { C, svg, txt, tag, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './s32-u01.shots.js';

const put = shots('s32-u01', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const row = (list, { w = 480, h = 118, gap = 10, size = 11.5, sub = 10.2 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? size + sub + 12 : 21; return panel(x, 0, cw, h) + put.fit(name, x + 7, 6, cw - 14, h - foot - 9).g + txt(x + cw / 2, h - (b ? sub + 9 : 7), a, { size, w: 700, fill: C.ink }) + (b ? txt(x + cw / 2, h - 6, b, { size: sub, w: 500, fill: C.soft }) : ''); }).join('')); };
const pair = (a, b, { w = 300, h = 120, ma = '(가)', mb = '(나)' } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + put.fit(n, x + 6, 20, cw - 12, h - 27).g + mark(x + 7, 15, m)).join('')); };
const quad = (list, { w = 300, h = 190, size = 11.5 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map(([n, t], i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + put.fit(n, x + 24, y + 5, cw - 34, ch - (t ? 26 : 10)).g + tag(x + 13, y + 13, '㉠㉡㉢㉣'[i]) + (t ? label(x + cw / 2, y + ch - 6, t, { size }) : ''); }).join('')); };
// 물건 다섯 개를 세 개, 두 개로 늘어놓는다.
const five = list => svg(300, 164, list.map(([n, t], i) => { const x = i < 3 ? i * 102 : 51 + (i - 3) * 102, y = i < 3 ? 0 : 84; return panel(x, y, 96, 80) + put.fit(n, x + 8, y + 4, 80, 56).g + label(x + 48, y + 74, t); }).join(''));
const gloveFig = size => svg(300, 126, [['glove-thin', '비닐장갑', 0], ['o-glove', '고무장갑', 154]].map(([n, t, x]) => panel(x, 0, 146, 126) + put.fit(n, x + 10, 6, 126, 92).g + label(x + 73, 118, t, { size })).join(''));
// 그림 하나에 이름표를 붙인다. list: [자리, 글자 x, 글자 y, 이름]
const named = (name, box, list, { w = 300, h = 170, size = 11.5 } = {}) => { const p = put.fit(name, ...box); return svg(w, h, p.g + list.map(([k, x, y, t]) => { const q = p.at(k), end = x < q[0]; return lead(q, end ? x + 4 : x - 4, y - 4) + txt(x, y, t, { size, w: 700, fill: C.ink, anchor: end ? 'end' : 'start' }); }).join('')); };
// 기호(㉠㉡…)만 붙인다. list: [자리, x, y, 기호]
const keyed = (name, box, list, { w = 300, h = 170 } = {}) => { const p = put.fit(name, ...box); return svg(w, h, p.g + list.map(([k, x, y, t]) => { const q = p.at(k); return lead(q, x + (x < q[0] ? 9 : -9), y) + tag(x, y, t); }).join('')); };
const eggFig = n => () => svg(150, 104, panel(0, 0, 150, 104) + put.fit(n, 8, 6, 134, 92).g);

export const FIG = {
  // ── 물체와 물질
  objects: () => row([['o-block', '나무토막', '나무'], ['o-spoon', '숟가락', '금속'], ['o-glass', '컵', '유리'], ['o-glove', '장갑', '고무'], ['o-basket', '바구니', '플라스틱'], ['o-book', '책', '종이']], { h: 112, gap: 6 }),
  objectsQ: () => quad([['o-spoon'], ['o-block'], ['o-basket'], ['o-glove']], { h: 176 }),
  nailQ: () => svg(300, 118, panel(0, 0, 146, 118) + put.fit('o-nail', 10, 10, 126, 98).g + panel(154, 0, 146, 118) + put.fit('o-block', 164, 10, 126, 98).g + mark(7, 15, '(가)') + mark(161, 15, '(나)')),
  bike: () => named('bike', [92, 8, 282, 178], [['tire', 90, 178, '타이어(고무)'], ['grip', 190, 14, '손잡이(고무)'], ['basket', 366, 40, '바구니(플라스틱)'], ['frame', 112, 30, '몸체(금속)']], { w: 480, h: 190 }),
  bikeQ: () => keyed('bike', [34, 14, 232, 140], [['tire', 16, 136, '㉠'], ['frame', 118, 14, '㉡'], ['basket', 284, 20, '㉢']], { h: 160 }),
  objectsChoice: () => five([['o-desk', '책상'], ['o-nail', '못'], ['o-eraser', '지우개'], ['o-mirror', '거울'], ['o-basket', '바구니']]),
  tireQ: () => svg(150, 112, panel(0, 0, 150, 112) + put.fit('tire', 10, 6, 130, 100).g),
  flaskQ: () => svg(120, 130, panel(0, 0, 120, 130) + put.fit('o-flask', 8, 6, 104, 118).g),
  fiveQ: () => five([['o-milk', '우유'], ['o-eraser', '지우개'], ['sand-2', '모래'], ['balloon-round', '풍선 속 공기'], ['o-pencil', '연필']]),
  // ── 막대 네 개
  bars: () => named('bars', [56, 6, 232, 158], [['metal0', 298, 18, '금속(철)'], ['plastic1', 310, 52, '플라스틱'], ['wood2', 322, 86, '나무(소나무)'], ['rubber3', 334, 120, '고무']], { w: 420, h: 170 }),
  barsS: () => named('bars', [6, 4, 190, 134], [['metal0', 206, 16, '금속'], ['plastic1', 216, 48, '플라스틱'], ['wood2', 226, 80, '나무'], ['rubber3', 236, 112, '고무']], { w: 290, h: 144 }),
  press: () => row([['press-metal', '금속', '거의 안 들어가요'], ['press-plastic', '플라스틱', '아주 조금 들어가요'], ['press-wood', '나무', '조금 들어가요'], ['press-rubber', '고무', '쑥 들어갔다 나와요']], { h: 116, gap: 8 }),
  bend: () => row([['bend-metal', '금속', '거의 안 휘어요'], ['bend-plastic', '플라스틱', '아주 조금 휘어요'], ['bend-wood', '나무', '조금 휘어요'], ['bend-rubber', '고무', '많이 휘어요']], { h: 108, gap: 8 }),
  bendQ: () => svg(300, 92, [['bend-a', '(가)'], ['bend-b', '(나)'], ['bend-c', '(다)']].map(([n, m], i) => { const x = i * 101; return panel(x, 0, 98, 92) + put.fit(n, x + 5, 24, 88, 62).g + mark(x + 6, 15, m); }).join('')),
  float: () => named('float', [70, 4, 250, 172], [['b2', 340, 40, '나무(뜸)'], ['c0', 62, 96, '금속'], ['c1', 62, 122, '플라스틱'], ['c3', 62, 150, '고무']], { w: 420, h: 178 }),
  floatQ: () => keyed('float-q', [34, 4, 232, 168], [['b2', 284, 38, '㉠'], ['b0', 284, 70, '㉡'], ['b1', 284, 102, '㉢'], ['b3', 284, 134, '㉣']], { h: 174 }),
  see: () => named('see', [72, 4, 168, 122], [['a', 66, 108, '금속'], ['b', 70, 140, '플라스틱'], ['c', 232, 140, '나무'], ['d', 244, 108, '고무']], { w: 300, h: 148 }),
  // ── 쓰임
  uses: () => row([['o-nail', '못', '금속'], ['window', '창문의 판', '유리'], ['tire', '타이어', '고무'], ['o-basket', '바구니', '플라스틱']], { h: 118, gap: 8 }),
  pot: () => named('pot', [56, 16, 136, 98], [['body', 56, 112, '몸체: 금속'], ['handle', 190, 62, '손잡이:'], ['knob', 162, 14, '꼭지: 플라스틱']], { w: 250, h: 124 }).replace('</svg>', txt(190, 76, '플라스틱', { size: 11.5, w: 700, fill: C.ink, anchor: 'start' }) + '</svg>'),
  chair: () => named('chair', [62, 4, 100, 124], [['back', 166, 22, '등받이: 나무'], ['seat', 166, 66, '앉는 판: 나무'], ['leg', 60, 108, '다리: 금속']], { w: 260, h: 132 }),
  scissors: () => named('o-scissors', [30, 6, 240, 92], [['blade', 236, 110, '날: 금속'], ['handle', 80, 108, '손잡이: 플라스틱']], { h: 116 }),
  cups: () => row([['cup-glass', '유리컵'], ['cup-plastic', '플라스틱 컵'], ['cup-paper', '종이컵'], ['cup-metal', '금속 컵']], { h: 108, gap: 8 }),
  cupsS: () => svg(300, 190, [['cup-glass', '유리컵'], ['cup-plastic', '플라스틱 컵'], ['cup-paper', '종이컵'], ['cup-metal', '금속 컵']].map(([n, t], i) => { const x = (i % 2) * 153, y = Math.floor(i / 2) * 97; return panel(x, y, 147, 93) + put.fit(n, x + 10, y + 4, 127, 66).g + label(x + 73, y + 87, t, { size: 14.3 }); }).join('')),
  glovesE: () => gloveFig(11.5),
  gloves: () => gloveFig(14.5),
  designBox: () => named('box-design', [44, 2, 112, 104], [['lid', 160, 22, '뚜껑'], ['wall', 40, 62, '몸통'], ['base', 142, 116, '바닥 테두리']], { w: 230, h: 124, size: 16 }),
  // ── 고체
  solid3: () => row([['solid-1', '둥근 컵'], ['solid-2', '납작한 접시'], ['solid-3', '네모난 그릇']], { h: 128 }),
  solidQ: () => pair('solid-1', 'solid-3', { h: 140 }),
  sand: () => row([['sand-1', '둥근 컵에 담은 모래'], ['sand-2', '접시에 담은 모래']], { w: 440, h: 182, gap: 10 }),
  grains: () => svg(150, 108, panel(0, 0, 150, 108) + put.fit('grains', 10, 6, 130, 80).g + label(75, 101, '크게 본 설탕')),
  // ── 액체
  juice3: () => row([['juice-1', '긴 그릇'], ['juice-2', '둥근 컵'], ['juice-3', '넓적한 그릇']], { h: 130 }),
  juiceQ: () => svg(300, 140, [['juice-1', '(가)'], ['juice-2', '(나)'], ['juice-3', '(다)']].map(([n, m], i) => { const x = i * 101; return panel(x, 0, 98, 140) + put.fit(n, x + 5, 22, 88, 112).g + mark(x + 6, 15, m); }).join('')),
  back: () => { const L = [['measure', 0, '① 처음 높이'], ['juice-3', 172, '② 다른 그릇에'], ['measure', 344, '③ 다시 처음 컵에']]; return svg(480, 130, L.map(([n, x, t]) => panel(x, 0, 136, 130) + put.fit(n, x + 8, 6, 120, 100).g + label(x + 68, 123, t)).join('') + arrow(141, 62, 167, 62) + arrow(313, 62, 339, 62)); },
  backS: () => svg(300, 106, [['measure', 0, '① 처음'], ['juice-3', 108, '② 옮김'], ['measure', 216, '③ 다시']].map(([n, x, t]) => panel(x, 0, 84, 106) + put.fit(n, x + 4, 4, 76, 80).g + label(x + 42, 100, t)).join('') + arrow(87, 46, 105, 46) + arrow(195, 46, 213, 46)),
  // ── 기체
  tissue: () => named('cup-closed', [78, 4, 150, 150], [['tissue', 240, 32, '마른 휴지'], ['inner', 62, 108, '컵 속 공기'], ['water', 240, 80, '수조의 물']], { h: 158, size: 13.6 }),
  tissueQ: () => keyed('cup-closed', [72, 4, 156, 148], [['tissue', 250, 30, '㉠'], ['inner', 46, 104, '㉡'], ['water', 252, 78, '㉢']], { h: 156 }),
  hole: () => named('cup-hole', [78, 4, 144, 162], [['hole', 232, 36, '구멍'], ['tissue', 232, 72, '휴지'], ['water', 232, 126, '수조의 물'], ['inner', 68, 80, '올라온 물']], { h: 170, size: 14 }),
  cupQ: () => pair('cupq-a', 'cupq-b', { h: 140 }),
  capFloat: () => pair('float-up', 'float-down', { w: 270, h: 106, ma: '누르기 전', mb: '누른 뒤' }),
  capQ: () => svg(150, 108, panel(0, 0, 150, 108) + put.fit('float-up', 8, 6, 134, 96).g),
  bottle: () => pair('bottle-a', 'bottle-b', { h: 150, ma: '누르기 전', mb: '누른 뒤' }),
  syringe: () => svg(480, 150, [['syringe-a', 0, '밀기 전'], ['syringe-b', 76, '왼쪽을 민 뒤']].map(([n, y, t]) => panel(0, y, 480, 72) + put.fit(n, 76, y + 6, 396, 60).g + mark(9, y + 18, t)).join('')),
  syringeQ: () => { const p = put.fit('syringe-a', 8, 22, 284, 66); return svg(300, 100, panel(0, 0, 300, 100) + p.g + [['left', '㉠'], ['right', '㉡']].map(([k, t]) => { const q = p.at(k); return lead(q, q[0], 22) + tag(q[0], 13, t); }).join('')); },
  statesQ: () => quad([['stone', '돌'], ['juice-2', '주스'], ['balloon-round', '풍선 속 공기'], ['sand-2', '모래']], { h: 196 }),
  states: () => row([['stone', '고체', '돌'], ['juice-2', '액체', '주스'], ['balloon-round', '기체', '풍선 속 공기']], { h: 148, size: 14.5, sub: 13.6 }),
  // ── 융합 읽기
  hanok: () => named('hanok', [92, 6, 296, 184], [['tile', 400, 40, '기와(구운 흙)'], ['paper', 400, 100, '한지'], ['wall', 84, 96, '흙벽'], ['pillar', 84, 134, '나무 기둥'], ['stone', 84, 172, '돌 받침'], ['floor', 400, 150, '나무 마루']], { w: 480, h: 196 }),
  housePaper: () => svg(150, 110, panel(0, 0, 150, 110) + put.fit('house-paper', 14, 6, 122, 98).g),
  wheels: () => row([['wheel-wood', '나무 바퀴'], ['wheel-solid', '통고무 바퀴'], ['wheel-air', '공기 타이어']], { h: 134 }),
  // ── 창의 탐구
  egg1: eggFig('egg-1'), egg2: eggFig('egg-2'), egg3: eggFig('egg-3'), egg4: eggFig('egg-4'),
  // ── 단원 정리
  sum1: () => svg(150, 84, panel(0, 0, 150, 84) + put.fit('bars', 10, 5, 130, 74).g),
  sum2: () => svg(150, 84, panel(0, 0, 150, 84) + put.fit('pot', 10, 5, 130, 74).g),
  sum3: () => svg(150, 84, panel(0, 0, 150, 84) + put.fit('solid-3', 14, 5, 60, 74).g + put.fit('juice-2', 80, 5, 60, 74).g),
  sum4: () => svg(150, 84, panel(0, 0, 150, 84) + put.fit('bottle-b', 14, 4, 122, 76).g),
  // ── 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '물체와', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '물질', { size: 12, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 물질의 성질', { fill: C.soft, size: 11 })}${label(393, 14, '02 물질의 상태', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '물질: 금속, 나무, 고무', { ...B, hide: true })}${node(0, 83, 168, '성질: 단단함, 휘어짐', B)}${node(0, 139, 168, '성질에 맞게 물체 만들기', B)}
      ${node(306, 27, 174, '고체: 모양이 일정함')}${node(306, 83, 174, '액체: 모양이 그릇 따라', { hide: true })}${node(306, 139, 174, '기체: 공간을 차지함', { hide: true })}`);
  },
};
