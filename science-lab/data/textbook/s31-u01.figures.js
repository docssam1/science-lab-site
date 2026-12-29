// 3-1 1단원 「힘과 우리 생활」 교재 그림.
// 3D로 찍은 그림(tools/textbook-3d) 위에 이름표, 칸 번호, 눈금 숫자만 여기서 얹는다.
import { C, svg, txt, tag, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './s31-u01.shots.js';

const put = shots('s31-u01', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', RED = '#c8322b';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const side = (p, k, x, y, t, o = {}) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a, ...o }); };
const card = (n, x, y, w, h, t, foot = 20) => panel(x, y, w, h) + put.fit(n, x + 6, y + 6, w - 12, h - foot - 8).g + (t ? label(x + w / 2, y + h - 6, t) : '');
const row = (list, { w = 480, h = 118, gap = 8 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, t], i) => card(name, i * (cw + gap), 0, cw, h, t)).join('')); };
const quad = (list, { w = 300, h = 190 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map(([n, t], i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return card(n, x, y, cw, ch, t, t ? 20 : 4) + tag(x + 13, y + 13, '㉠㉡㉢㉣'[i]); }).join('')); };
const two = (a, b, { w = 300, h = 122, ma = '(가)', mb = '(나)', size = 11.5 } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + put.fit(n, x + 6, size + 7, cw - 12, h - size - 13).g + txt(x + 7, size + 4, m, { size, w: 800, fill: C.ink, anchor: 'start' })).join('')); };
// 칸 번호(받침점에서 1·2·3…)
const nums = p => [1, 2, 3, 4, 5].flatMap(i => [['ml' + i, i], ['m' + i, i]]).map(([k, i]) => txt(p.at(k)[0], p.at(k)[1] + 9, i, { size: 14, w: 700, fill: C.ink })).join('');
const beam = (n, x, y, w, h) => { const p = put.fit(n, x, y, w, h); return p.g + nums(p); };
// 용수철저울 눈금판: 0 ~ 500 g, 큰 눈금 100 g, 작은 눈금 20 g
const face = (v, x = 0, y = 0) => { const Y = g => y + 22 + g * 0.3; let s = `<rect x="${x}" y="${y}" width="78" height="196" rx="10" fill="#f0c24f" stroke="${C.ink}" stroke-width="1.2"/><rect x="${x + 9}" y="${y + 10}" width="60" height="176" rx="4" fill="#fffdf6"/>`; for (let g = 0; g <= 500; g += 20) { const big = g % 100 === 0; s += `<line x1="${x + 40}" y1="${Y(g)}" x2="${x + (big ? 56 : 49)}" y2="${Y(g)}" stroke="${C.ink}" stroke-width="${big ? 1.3 : 0.7}"/>`; if (big) s += txt(x + 34, Y(g) + 3.6, g, { size: 10, w: 700, anchor: 'end' }); } return s + `<path d="M${x + 67} ${Y(v)}H${x + 56}" stroke="${RED}" stroke-width="2.4"/><path d="M${x + 55} ${Y(v)}l7 -4.5v9z" fill="${RED}"/>` + txt(x + 63, y + 176, 'g', { size: 10.5, w: 700 }); };
const lcd = (p, t) => { const [x, y] = p.at('lcd'); return `<rect x="${x - 27}" y="${y - 9}" width="54" height="18" rx="2.5" fill="#dbe8cf" stroke="#8fa58a" stroke-width=".8"/>` + txt(x, y + 5, t, { size: 14, w: 800, fill: '#1d2b1d' }); };

export const FIG = {
  // ── 밀기와 당기기
  pushPull: () => svg(480, 176, [['push-cart', 0, '밀기'], ['pull-wagon', 244, '당기기']].map(([n, x, t]) => panel(x, 0, 236, 176) + put.fit(n, x + 6, 24, 224, 122).g + txt(x + 118, 18, t, { size: 13, w: 800, fill: GD }) + arrow(x + 52, 162, x + 136, 162, { color: RED, width: 3 }) + label(x + 146, 166, '움직이는 쪽', { size: 10.5, fill: C.soft, anchor: 'start' })).join('')),
  examples: () => quad([['ex-door', '문 열기'], ['ex-drawer', '서랍 열기'], ['ex-kick', '공 차기'], ['ex-sled', '썰매 끌기']], { w: 360, h: 226 }),
  // 화살표는 물체가 움직이는 방향(문·공은 몸에서 멀어지고, 서랍·썰매는 당기는 사람 쪽)
  exQ: () => quad([['ex-door', ''], ['ex-drawer', ''], ['ex-kick', ''], ['ex-sled', '']], { h: 200 }).replace('</svg>', [[119, 33, 93, 25], [214, 16, 243, 14], [103, 160, 132, 158], [187, 186, 229, 178]].map(([x1, y1, x2, y2]) => { const t = Math.atan2(y2 - y1, x2 - x1), h = (d, k) => `${(x2 - d * Math.cos(t) + k * Math.sin(t)).toFixed(1)} ${(y2 - d * Math.sin(t) - k * Math.cos(t)).toFixed(1)}`; return `<path d="M${x1} ${y1}L${h(6, 0)}" stroke="#b4512e" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M${x2} ${y2}L${h(9, 5)}L${h(9, -5)}Z" fill="#b4512e"/>`; }).join('') + '</svg>'),
  pushLab: () => two('push-light', 'push-heavy', { w: 480, h: 150, ma: '빈 수레', mb: '짐을 실은 수레' }),
  pushQ: () => two('push-light', 'push-heavy', { w: 300, h: 110, size: 14 }),
  carts3: () => { const p = put.fit('carts3', 2, 2, 476, 150); return svg(480, 204, `${p.g}${[['a', '(가)', '조금 힘들었어요'], ['b', '(나)', '거의 안 힘들었어요'], ['c', '(다)', '아주 힘들었어요']].map(([k, t, f]) => { const x = p.at(k)[0]; return label(x, 166, t, { size: 14 }) + panel(x - 68, 174, 136, 28) + label(x, 193, f, { size: 13 }); }).join('')}`); },
  hands: () => svg(150, 130, put.fit('hands-weigh', 2, 2, 146, 126).g),
  // ── 수평 잡기
  levelBasic: () => { const e = put.fit('lv-empty', 80, 138, 320, 50); return svg(480, 206, `${panel(0, 0, 234, 108)}${panel(246, 0, 234, 108)}${beam('lv-same', 4, 10, 226, 80)}${beam('lv-diff', 250, 6, 226, 88)}${label(117, 126, '무게가 같으면 수평', { size: 15 })}${label(363, 126, '무거운 쪽이 내려감', { size: 15 })}${e.g}${nums(e)}${lead(e.at('pivot'), 356, 196)}${label(360, 201, '받침점', { anchor: 'start', size: 15 })}`); },
  levelTwo: () => svg(480, 136, `${panel(0, 0, 234, 136)}${panel(246, 0, 234, 136)}${beam('lv-diff', 4, 6, 226, 92)}${beam('lv-near', 250, 14, 226, 84)}${label(117, 127, '둘 다 4칸: 왼쪽이 내려감', { size: 15 })}${label(363, 127, '2개를 2칸으로: 수평', { size: 15 })}`),
  seeRow: () => svg(480, 150, `${panel(0, 0, 234, 150)}${panel(246, 0, 234, 150)}${put.fit('see-tilt', 6, 6, 222, 110).g}${put.fit('see-near', 252, 6, 222, 110).g}${label(117, 140, '무거운 쪽이 내려감', { size: 15 })}${label(363, 140, '무거운 친구를 가까이', { size: 15 })}`),
  mobile: () => svg(190, 150, put.fit('mobile', 4, 2, 182, 146).g),
  lvSameQ: () => svg(300, 112, beam('lv-q-same', 2, 4, 296, 100)),
  lvTiltQ: () => { const p = put.fit('lv-q-tilt', 2, 16, 296, 100); return svg(300, 126, `${p.g}${nums(p)}${[['L', '(가)'], ['R', '(나)']].map(([k, t]) => label(p.at(k)[0], p.at(k)[1] - 6, t, { size: 15 })).join('')}`); },
  lvNearQ: () => svg(300, 108, beam('lv-q-near', 2, 4, 296, 96)),
  seeQ: () => { const p = put.fit('see-q', 2, 4, 296, 118); return svg(300, 144, `${p.g}${label(p.at('As')[0], 140, '(가)', { size: 15 })}${label(p.at('Bs')[0], 140, '(나)', { size: 15 })}`); },
  fixQ: () => { const p = put.fit('lv-diff', 40, 2, 300, 110); return svg(380, 118, `${p.g}${nums(p)}`); },
  sumLevel: () => svg(360, 92, beam('lv-near', 2, 2, 356, 88)),
  // ── 저울
  panParts: () => { const p = put.fit('bal-empty', 70, 2, 240, 156); return svg(380, 164, `${p.g}${side(p, 'pivot', 300, 16, '저울대의 받침점')}${side(p, 'leftLow', 62, 156, '접시')}${side(p, 'rightLow', 322, 156, '접시')}`); },
  panLab: () => svg(300, 176, put.fit('bal-level', 2, 2, 296, 172).g),
  balQ1: () => svg(300, 176, put.fit('bal-q1', 2, 2, 296, 172).g),
  balQ2: () => two('bal-q1', 'bal-q2', { w: 300, h: 120, size: 15 }),
  scales: () => svg(480, 160, [['bal-tilt', '양팔저울'], ['spring', '용수철저울'], ['escale', '전자저울']].map(([n, t], i) => card(n, i * 162, 0, 156, 160, t)).join('')),
  dial: () => svg(140, 200, face(160, 30, 2)),
  dialQ: () => svg(140, 200, face(240, 30, 2)),
  escale: () => { const p = put.fit('escale', 110, 2, 200, 146), o = { size: 16 }; return svg(420, 164, `${p.g}${lcd(p, '180 g')}${side(p, 'plate', 322, 64, '저울접시', o)}${side(p, 'btn', 322, 138, '0점 단추', o)}${lead([p.at('lcd')[0] - 14, p.at('lcd')[1] + 9], 150, 156)}${label(146, 161, '화면', { anchor: 'end', size: 16 })}`); },
  dishQ: () => { const p = put.fit('escale-dish', 50, 2, 200, 138); return svg(300, 146, `${p.g}${lcd(p, '0 g')}`); },
  // ── 지레
  leverLab: () => { const a = put.fit('lift-hand', 6, 14, 190, 104), b = put.fit('lever-stone', 208, 12, 266, 100); return svg(480, 142, `${panel(0, 0, 200, 142)}${panel(206, 0, 274, 142)}${a.g}${b.g}${label(100, 136, '손으로 들기')}${label(300, 136, '지레로 들기')}${side(b, 'pivot', 372, 128, '받침')}`); },
  leverTools: () => svg(480, 268, [['tool-opener', '병따개'], ['tool-hammer', '장도리로 못 뽑기'], ['tool-scissors', '가위'], ['tool-cans', '숟가락으로 뚜껑 열기']].map(([n, t], i) => { const x = (i % 2) * 244, y = Math.floor(i / 2) * 136; return panel(x, y, 236, 132) + put.fit(n, x + 8, y + 6, 220, 100).g + label(x + 118, y + 124, t, { size: 14 }); }).join('')),
  leverQ: () => { const p = put.fit('lever-q', 2, 24, 296, 86); return svg(300, 138, `${p.g}${[['load', '㉠', 0, 12], ['pivot', '㉡', 0, 126], ['push', '㉢', -8, 40]].map(([k, t, dx, ty]) => { const [x, y] = p.at(k), tx = x + dx; return lead([x, y], tx, ty + (ty < y ? 9 : -9)) + tag(tx, ty, t); }).join('')}`); },
  // ── 빗면
  rampLab: () => { const a = put.fit('pull-up', 8, 4, 172, 132), b = put.fit('pull-ramp', 200, 16, 270, 112); return svg(480, 158, `${panel(0, 0, 188, 158)}${panel(194, 0, 286, 158)}${a.g}${b.g}${label(94, 150, '똑바로 들어 올리기')}${label(337, 150, '빗면을 따라 끌어 올리기')}`); },
  rampLife: () => row([['ramp-truck', '짐 싣기'], ['ramp-wheel', '경사로'], ['ramp-slide', '미끄럼틀'], ['ramp-road', '산길']], { h: 116 }),
  // ── 융합 읽기
  geo: () => svg(480, 208, put.fit('hwaseong', 0, 0, 480, 208).g),
  daejeo: () => { const p = put.fit('daejeo', 80, 16, 320, 150); return svg(480, 178, `${p.g}${side(p, 'ring', 140, 24, '손잡이 끈')}${side(p, 'goods', 66, 130, '물건')}${side(p, 'weight', 414, 130, '추')}${side(p, 'beam', 318, 40, '눈금을 새긴 막대')}`); },
  sumPush: () => svg(200, 80, [['push-cart', 0], ['pull-wagon', 102]].map(([n, x]) => panel(x, 0, 98, 80) + put.fit(n, x + 3, 3, 92, 74).g).join('')),
  sumScales: () => svg(300, 90, [['bal-tilt', 0], ['spring', 102], ['escale', 204]].map(([n, x]) => panel(x, 0, 96, 90) + put.fit(n, x + 4, 4, 88, 82).g).join('')),
  sumTools: () => svg(200, 80, [['lever-stone', 0], ['pull-ramp', 102]].map(([n, x]) => panel(x, 0, 98, 80) + put.fit(n, x + 3, 3, 92, 74).g).join('')),
  // ── 만들기
  make1: () => svg(150, 108, put.fit('make1', 2, 2, 146, 104).g), make2: () => svg(150, 108, put.fit('make2', 2, 2, 146, 104).g), make3: () => svg(150, 108, put.fit('make3', 2, 2, 146, 104).g), make4: () => svg(150, 108, put.fit('make4', 2, 2, 146, 104).g),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? RED : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 150, `${link(206, 90, 168, 40)}${link(206, 90, 168, 132)}${link(274, 90, 306, 40)}${link(274, 90, 306, 132)}
      <circle cx="240" cy="90" r="36" fill="${G}"/>${txt(240, 87, '힘과', { size: 12, w: 700, fill: '#fff' })}${txt(240, 102, '우리 생활', { size: 12, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 힘과 무게', { fill: C.soft, size: 11 })}${label(393, 14, '02 저울과 도구', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '밀기와 당기기', { ...B, hide: true })}${node(0, 119, 168, '수평 잡기', { ...B, hide: true })}${node(306, 27, 174, '저울: g, kg')}${node(306, 119, 174, '지레와 빗면', { hide: true })}`);
  },
};
