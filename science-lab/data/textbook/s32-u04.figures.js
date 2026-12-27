// 3-2 4단원 교재 그림. 3D로 찍은 그림(science-lab-assets 저장소의 textbook/s32-u04) 위에 이름표를 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s32-u04.shots.js';
const put = shots('s32-u04', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" fill="none" stroke="${color}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 800, fill: C.ink, anchor: 'start' });
const one = (name, w, h, inner = () => '') => { const p = put.fit(name, 2, 2, w - 4, h - 4); return svg(w, h, p.g + inner(p)); };
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5, sub = 10.2 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = a ? (b ? 34 : 21) : 6; return panel(x, 0, cw, h) + put.fit(name, x + 5, 5, cw - 10, h - foot - 7).g + (a ? txt(x + cw / 2, h - (b ? 19 : 7), a, { size, w: 700, fill: C.ink }) : '') + (b ? txt(x + cw / 2, h - 6, b, { size: sub, w: 500, fill: C.soft }) : ''); }).join('')); };
const pair = (a, b, { w = 300, h = 130, ma = '(가)', mb = '(나)' } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + put.fit(n, x + 6, 18, cw - 12, h - 24).g + mark(x + 7, 15, m)).join('')); };
const quad = (list, { w = 300, h = 200 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map((n, i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + put.fit(n, x + 20, y + 4, cw - 24, ch - 8).g + tag(x + 13, y + 13, '㉠㉡㉢㉣'[i]); }).join('')); };
// 문항 그림: 가로 300 안에 작게 놓는다(칸 폭까지 커지지 않게).
const small = (name, h = 112) => one(name, 300, h);
const caption = (x, y, t) => label(x, y, t, { size: 11.5 });
// 손 씻기 여섯 단계
const WASH = [['hw1', '① 손바닥'], ['hw2', '② 손등'], ['hw3', '③ 손깍지'], ['hw4', '④ 손가락 맞잡기'], ['hw5', '⑤ 엄지손가락'], ['hw6', '⑥ 손톱 밑']];
const washGrid = (names, { w = 480, ch = 92, size = 11.5 } = {}) => { const cw = (w - 16) / 3; return svg(w, ch * 2 + 8, WASH.map(([n, t], i) => { const x = (i % 3) * (cw + 8), y = Math.floor(i / 3) * (ch + 8); return panel(x, y, cw, ch) + put.fit(n, x + 6, y + 5, cw - 12, ch - (names ? 28 : 10)).g + (names ? label(x + cw / 2, y + ch - 8, t, { size }) : ''); }).join('')); };
// 존 스노가 그린 것처럼: 길, 펌프, 병이 난 집
const map54 = (w = 300, h = 186) => {
  const k = w / 300;
  const road = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`;
  const dots = [[136, 82], [146, 76], [158, 80], [166, 90], [160, 104], [148, 110], [134, 104], [128, 94], [142, 66], [152, 62], [176, 82], [180, 100], [170, 112], [120, 82], [112, 100], [138, 120], [156, 122], [186, 92], [98, 92], [206, 98], [150, 44], [150, 140], [124, 70], [172, 70], [84, 46], [236, 140]];
  const pumpIcon = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="${G}" stroke-width="2"/><path d="M${x - 2.5} ${y + 4}V${y - 4}H${x + 4}V${y - 1}" fill="none" stroke="${G}" stroke-width="2" stroke-linejoin="round"/>`;
  const body = panel(0, 0, 300, 186, '#eadfc8') + road('M10 93H290') + road('M150 10V176') + road('M10 34H290') + road('M10 152H290') + road('M66 10V176') + road('M234 10V176') + dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#8a3b2a"/>`).join('') + pumpIcon(150, 93) + pumpIcon(48, 152) + pumpIcon(258, 34)
    + `<rect x="8" y="166" width="108" height="14" rx="4" fill="#fffdf6"/><circle cx="18" cy="173" r="3" fill="#8a3b2a"/>${txt(24, 176, '병이 난 집', { size: 8.4, w: 700, fill: C.ink, anchor: 'start' })}<g transform="translate(80 173) scale(.6) translate(-80 -173)">${pumpIcon(80, 173)}</g>${txt(89, 176, '펌프', { size: 8.4, w: 700, fill: C.ink, anchor: 'start' })}`;
  return svg(w, h, `<g transform="scale(${k})">${body}</g>`);
};

export const FIG = {
  // ── 01 감염병과 퍼지는 길
  sickRow: () => { const L = [['p-cough', '기침'], ['p-eye', '눈병'], ['p-knee', '까진 무릎'], ['p-cast', '깁스한 팔']], w = 114; return svg(480, 172, [label(117, 14, '옮는 것', { size: 12, fill: GD }), label(363, 14, '옮지 않는 것', { size: 12, fill: '#6b4a08' }), ...L.map(([n, t], i) => { const x = i * w + i * 6 + (i > 1 ? 6 : 0); return panel(x, 22, w, 150, i > 1 ? '#f7eed3' : '#e8efe6') + put.fit(n, x + 8, 26, w - 16, 120).g + caption(x + w / 2, 165, t); })].join('')); },
  germHand: () => { const p = put.fit('germ-hand', 112, 2, 260, 150); const [zx, zy] = p.at('zoom'); return svg(480, 154, p.g + label(zx + 70, 24, '병원체', { anchor: 'start' }) + lead([zx + 26, zy - 16], zx + 66, 20)); },
  routeTouch: () => one('r-touch', 330, 150),
  routeCough: () => one('r-cough', 330, 140),
  routeMore: () => row([['r-air', '공기', '함께 숨 쉬는 방'], ['r-food', '물과 음식', ''], ['r-cup', '침', '함께 마신 컵'], ['mosquito', '모기', '']], { h: 134 }),
  glitterLab: () => { const a = put.fit('glit-circle', 0, 0, 262, 190), b = put.fit('shake2', 306, 14, 170, 150); return svg(480, 190, `${a.g}${b.g}${lead(a.at('hand'), 208, 30)}${label(212, 26, '가루가 묻은 손', { anchor: 'start' })}${caption(391, 180, '두 친구의 악수')}`); },
  routeQ: () => quad(['r-cough', 'r-touch', 'r-air', 'r-food']),
  friendsQ: () => small('friends3'),
  mosqQ: () => small('mosquito', 120),
  cupQ: () => small('share-cup', 124),
  snackQ: () => small('snack', 124),
  roomQ: () => small('classroom'),
  sinkQ: () => small('sink1'),
  meadowQ: () => small('meadow', 120),
  trayQ: () => small('tray', 100),
  greetQ: () => small('greet', 120),
  washPairQ: () => pair('r-cough', 'toys2'),
  towelQ: () => one('towel', 200, 150),
  basinS: () => one('doctor', 480, 256),
  twoBox: () => svg(480, 196, [['첫째 곳', 0], ['둘째 곳', 243]].map(([t, x]) => `<rect x="${x + 1}" y="1" width="235" height="194" rx="8" fill="#fff" stroke="${C.soft}" stroke-width="1" stroke-dasharray="4 3"/>` + label(x + 12, 19, t, { anchor: 'start', fill: C.soft })).join('')),
  snowMap: () => map54(),
  // ── 02 예방과 실천
  washSteps: () => washGrid(true),
  coughRow: () => row([['c-tissue', '휴지로 가리기', ''], ['c-elbow', '옷소매로 가리기', ''], ['c-mask', '마스크 쓰기', '']], { h: 150 }),
  ventFig: () => one('vent', 220, 190),
  foodFig: () => { const p = put.fit('r-food', 4, 2, 212, 148); return svg(220, 172, p.g + label(110, 167, '음식과 물', { size: 12 })); },
  cupsFig: () => { const p = put.fit('cups', 4, 2, 212, 148); return svg(220, 172, p.g + ['소윤', '준호', '지민'].map((t, i) => { const [x, y] = p.at('n' + i); return txt(x, y + 3.6, t, { size: 10, w: 700, fill: C.ink }); }).join('') + label(110, 167, '이름을 쓴 컵', { size: 12 })); },
  healthRow: () => row([['sleep', '푹 자기', ''], ['meal', '골고루 먹기', ''], ['move', '몸 움직이기', '']], { h: 132 }),
  handQ: () => quad(['hw5', 'hw2', 'hw6', 'hw3'], { h: 210 }),
  coughQ: () => svg(300, 130, ['c-hand', 'c-tissue', 'c-elbow'].map((n, i) => { const x = i * 102; return panel(x, 0, 96, 130) + put.fit(n, x + 8, 20, 80, 106).g + tag(x + 13, 13, '㉠㉡㉢'[i]); }).join('')),
  maskQ: () => small('c-mask', 124),
  ventQ: () => one('vent', 220, 180),
  twoCover: () => pair('c-hand', 'c-elbow', { h: 140 }),
  // ── 창의 탐구
  make1: () => one('make1', 150, 96), make2: () => one('make2', 150, 96), make3: () => one('make3', 150, 96), make4: () => one('make4', 150, 100),
  // ── 단원 정리의 작은 그림 (답 글자 없음)
  sumGerm: () => one('germ-hand', 220, 100),
  sumRoute: () => row([['toys2', '', ''], ['r-cough', '', ''], ['r-cup', '', ''], ['mosquito', '', '']], { h: 72, w: 420 }),
  sumWash: () => row([['hw1', '', ''], ['c-elbow', '', ''], ['vent', '', '']], { h: 74, w: 340 }),
  sumLife: () => row([['sleep', '', ''], ['cups', '', '']], { h: 68, w: 280 }),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    const Y = [46, 90, 134];
    return svg(480, 168, [
      label(84, 24, '퍼지는 길', { size: 12 }), label(396, 24, '지키는 방법', { size: 12 }),
      ...Y.map(y => link(168, y + 13, 190, 103) + link(290, 103, 312, y + 13)),
      `<rect x="190" y="82" width="100" height="42" rx="21" fill="${G}"/>`, txt(240, 100, '감염병', { size: 12, w: 800, fill: '#fff' }), txt(240, 116, '예방', { size: 12, w: 800, fill: '#fff' }),
      node(0, Y[0], 168, '손과 물건(접촉)'), node(0, Y[1], 168, '침방울', { hide: true }), node(0, Y[2], 168, '물과 음식'),
      node(312, Y[0], 168, '손 씻기', { ...B, hide: true }), node(312, Y[1], 168, '기침할 때 가리기', B), node(312, Y[2], 168, '익혀 먹기', { ...B, hide: true }),
    ].join(''));
  },
};
