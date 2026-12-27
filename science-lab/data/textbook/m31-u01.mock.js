// m31-u01 수능형 문제(화학 반응의 규칙성). 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg } from '../../textbook/figures.js';

// ── 그림 도구(선 굵기·색은 단원 그림과 같게)
const INK = C.ink, SOFT = C.soft, GRID = '#ddd3bd', FILL = '#d9d4c8';
const r1 = v => +(+v).toFixed(1);
const L = (x, y, s, { size = 11.5, w = 700, fill = INK, anchor = 'middle' } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const LS = (x, y, s, o = {}) => L(x, y, s, { anchor: 'start', ...o });
const LE = (x, y, s, o = {}) => L(x, y, s, { anchor: 'end', ...o });
const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (pts, { c = INK, w = 2, dash = '', fill = 'none' } = {}) =>
  `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const shape = (d, fill = 'none', w = 1.6, c = INK) => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const box = (x, y, w, h, fill = 'none', sw = 1.4, rx = 0) => rect(x, y, w, h, fill, `stroke="${INK}" stroke-width="${sw}" rx="${rx}"`);
const circ = (x, y, r, fill = 'none', o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" ${o}/>`;
const ring = (x, y, r, fill = 'none', sw = 1.4) => circ(x, y, r, fill, `stroke="${INK}" stroke-width="${sw}"`);
const dot = (x, y, r = 2.8) => circ(x, y, r, INK);
const tri = (x, y, ux, uy, len = 7, half = 3.6) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${INK}"/>`;
const arr = (x1, y1, x2, y2, { w = 1.6, both = false, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(both ? x1 + ux * 5 : x1, both ? y1 + uy * 5 : y1, x2 - ux * 5, y2 - uy * 5, { w, dash }) + tri(x2, y2, ux, uy) + (both ? tri(x1, y1, -ux, -uy) : '');
};
// 그래프 틀
const graph = ({ x0, y0, x1, y1, xa, xb, ya, yb, xt = [], yt = [], xname = '', yname = '', nx = 2 }) => {
  const X = v => x0 + (v - xa) / (xb - xa) * (x1 - x0), Y = v => y1 - (v - ya) / (yb - ya) * (y1 - y0);
  let g = '';
  for (const [v, t] of xt) g += line(X(v), y1, X(v), y0, { c: GRID, w: 0.8 }) + line(X(v), y1, X(v), y1 + 3, { w: 1 }) + (t !== '' ? L(X(v), y1 + 15, t, { size: 11, w: 600 }) : '');
  for (const [v, t] of yt) g += line(x0, Y(v), x1, Y(v), { c: GRID, w: 0.8 }) + line(x0 - 3, Y(v), x0, Y(v), { w: 1 }) + (t !== '' ? LE(x0 - 6, Y(v) + 4, t, { size: 11, w: 600 }) : '');
  g += line(x0, y1, x1 + 6, y1, { w: 1.3 }) + line(x0, y1, x0, y0 - 6, { w: 1.3 });
  if (xname) g += LE(x1 + 8, y1 + 29, xname, { size: 11 });
  if (yname) g += LS(nx, y0 - 12, yname, { size: 11 });
  return { g, X, Y };
};
const nums = (list, f = v => String(v).replace('-', '−')) => list.map(v => [v, f(v)]);

const T = (head, ...rows) => ({ head, rows });
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const SET_A = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_B = ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_C = ['ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ'];

// 1. 반응 전후 입자
const mk1 = () => {
  const X = (x, y) => ring(x - 5.5, y, 6, '#fff', 1.3) + ring(x + 5.5, y, 6, '#fff', 1.3);
  const Y = (x, y) => ring(x - 7, y, 7.4, '#6b6150', 1.3) + ring(x + 7, y, 7.4, '#6b6150', 1.3);
  const Z = (x, y) => ring(x - 8.5, y + 4.5, 6, '#fff', 1.3) + ring(x + 8.5, y + 4.5, 6, '#fff', 1.3) + ring(x, y - 2, 7.4, '#6b6150', 1.3);
  let o = box(6, 24, 124, 100, '#fbf8f0', 1.4, 6) + box(170, 24, 124, 100, '#fbf8f0', 1.4, 6) + arr(136, 74, 164, 74, { w: 2.2 });
  o += L(68, 16, '반응 전', { size: 12 }) + L(232, 16, '반응 후', { size: 12 });
  o += X(34, 42) + Y(92, 46) + Y(42, 68) + X(100, 74) + X(32, 94) + Y(78, 92) + Y(46, 110) + X(104, 108);
  o += Z(200, 44) + Y(262, 46) + Z(248, 76) + Z(196, 90) + Y(264, 104) + Z(220, 108);
  o += ring(72, 140, 6, '#fff', 1.3) + LS(82, 144, 'X 원자', { size: 11 }) + ring(172, 140, 7.4, '#6b6150', 1.3) + LS(183, 144, 'Y 원자', { size: 11 });
  return svg(300, 150, o);
};

// 2. 두 용기의 질량 변화
const mk2 = () => {
  const G = graph({ x0: 44, y0: 26, x1: 282, y1: 124, xa: 0, xb: 6, ya: 147, yb: 150.6, xt: nums([0, 1, 2, 3, 4, 5, 6]), yt: [[147, '147'], [148, '148'], [149, '149'], [150, '150']], xname: '시간(분)', yname: '용기째 잰 질량(g)' });
  const b = [[0, 150], [1, 148.9], [2, 148.2], [3, 147.9], [4, 147.8], [5, 147.8], [6, 147.8]];
  let o = G.g + path([[G.X(0), G.Y(150)], [G.X(6), G.Y(150)]], { w: 2.4 }) + path(b.map(p => [G.X(p[0]), G.Y(p[1])]), { w: 2.4, dash: '6 4' });
  o += L(G.X(5), G.Y(150) - 7, 'A (150.0)', { size: 11.5 }) + L(G.X(5), G.Y(147.8) - 8, 'B (147.8)', { size: 11.5 });
  return svg(300, 158, o);
};

// 3. 질소의 부피에 따른 암모니아의 부피
const mk3 = () => {
  const G = graph({ x0: 34, y0: 26, x1: 280, y1: 134, xa: 0, xb: 80, ya: 0, yb: 44, xt: nums([0, 10, 20, 30, 40, 50, 60, 70, 80]), yt: nums([0, 10, 20, 30, 40]), xname: '질소의 부피(mL)', yname: '생긴 암모니아의 부피(mL)' });
  let o = G.g + path([[G.X(0), G.Y(0)], [G.X(20), G.Y(40)], [G.X(80), G.Y(0)]], { w: 2.4 }) + dot(G.X(20), G.Y(40), 3.2);
  return svg(300, 168, o);
};

// 4. 산화 칼슘의 질량에 따른 온도 변화
const mk4 = () => {
  const G = graph({ x0: 34, y0: 26, x1: 280, y1: 134, xa: 0, xb: 4.4, ya: 0, yb: 12, xt: nums([0, 1, 2, 3, 4]), yt: nums([0, 2.6, 5.2, 7.8, 10.4]), xname: '산화 칼슘의 질량(g)', yname: '온도 변화(℃)' });
  let o = G.g + path([[G.X(0), G.Y(0)], [G.X(4), G.Y(10.4)]], { w: 2.4 });
  for (let m = 1; m <= 4; m++) o += dot(G.X(m), G.Y(2.6 * m), 3.2);
  return svg(300, 168, o);
};

export const FIG = { mk1, mk2, mk3, mk4 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T02', 'figure', 3, 'core'],
      q: `그림은 X_{2}와 Y_{2}가 반응하기 전과 반응이 끝난 뒤에 용기 속에 있는 입자를 모두 모형으로 나타낸 것이다. ${Q}`,
      fig: 'mk1',
      bogi: ['반응 전과 후에 원자의 종류와 수는 각각 같다.', '반응 전과 후에 분자의 수는 같다.', '같은 조건에서 X_{2} 4개와 Y_{2} 2개만 넣고 반응시키면 남는 분자가 없다.'],
      choices: SET_B, a: 2, wide: true,
      why: 'X 원자 8개와 Y 원자 8개는 그대로이고 결합만 달라졌다. X_{2} 4개가 Y_{2} 2개와 반응해 X_{2}Y 4개가 되었으므로 X_{2} : Y_{2} = 2 : 1로 반응한다.',
      wrong: ['ㄴ. 분자는 반응 전 8개, 반응 후 6개(X_{2}Y 4개, 남은 Y_{2} 2개)이다.'] },

    { ix: ['T07', 'graph', 3, 'core'],
      q: `다음은 탄산 칼슘과 묽은 염산의 반응에서 질량을 알아보는 탐구이다. 탄산 칼슘 5.0 g과 묽은 염산을 합한 용기 전체의 질량이 150.0 g이 되게 한 뒤, 뚜껑을 닫은 용기와 뚜껑을 연 용기에서 각각 반응시키며 질량을 재었더니 그림의 A, B와 같았다. 탄산 칼슘은 모두 반응하였다. ${Q}`,
      fig: 'mk2',
      bogi: ['A는 뚜껑을 연 용기에서 잰 것이다.', 'B에서 용기 밖으로 빠져나간 기체의 질량은 2.2 g이다.', 'B에서도 빠져나간 기체의 질량까지 더하면 반응 전후의 질량은 같다.'],
      choices: SET_A, a: 3, wide: true,
      why: '이산화 탄소가 생기는 반응이므로 뚜껑을 열면 기체가 빠져나가 질량이 줄어든다(B). 줄어든 질량 150.0 − 147.8 = 2.2 g이 빠져나간 기체의 질량이다.',
      wrong: ['ㄱ. 질량이 변하지 않은 A가 뚜껑을 닫은 용기이다.'] },

    { ix: ['T09', 'table', 3, 'core'],
      q: `표는 철 가루와 황 가루를 섞어 가열해 황화 철을 만든 실험이다. 반응은 어느 한 물질이 모두 없어질 때까지 일어났고, 황화 철을 이루는 철과 황의 질량비는 일정하다. ${Q}`,
      table: T(['실험', '철(g)', '황(g)', '황화 철(g)', '남은 물질'], ['(가)', '7', '6', '11', '황 2 g'], ['(나)', '14', '8', '22', '없음'], ['(다)', '21', '10', '㉠', '㉡']),
      bogi: ['황화 철을 이루는 철과 황의 질량비는 7 : 4이다.', '㉠은 27.5이다.', '㉡은 철이다.'],
      choices: SET_A, a: 4, wide: true,
      why: '(나)에서 철 14 g과 황 8 g이 남김없이 반응하므로 철 : 황 = 7 : 4이다. (다)에서는 황 10 g이 모두 쓰이고 철은 17.5 g이 쓰여 황화 철 27.5 g이 생기며, 철 3.5 g이 남는다.',
      wrong: [] },

    { ix: ['T11', 'graph', 4, 'core'],
      q: `그림은 질소와 수소의 부피의 합이 80 mL가 되도록 질소의 양을 바꾸어 섞고 암모니아를 만들었을 때, 생긴 암모니아의 부피를 나타낸 것이다. 반응은 어느 한 기체가 모두 없어질 때까지 일어났고, 기체의 온도와 압력은 일정하다. ${Q}`,
      fig: 'mk3',
      bogi: ['질소와 수소는 1 : 3의 부피비로 반응한다.', '질소를 10 mL 넣은 실험에서 반응 후 남은 기체는 질소이다.', '질소를 50 mL 넣은 실험에서 반응 후 용기 속 기체의 전체 부피는 40 mL이다.'],
      choices: SET_A, a: 0, wide: true,
      why: '암모니아가 가장 많은 점(질소 20 mL, 수소 60 mL)에서 두 기체가 남김없이 반응하므로 질소 : 수소 = 1 : 3이고 암모니아 40 mL가 생긴다.',
      wrong: ['ㄴ. 질소 10 mL, 수소 70 mL이면 수소 30 mL만 쓰이므로 수소가 남는다.', 'ㄷ. 질소 50 mL, 수소 30 mL이면 암모니아 20 mL와 남은 질소 40 mL로 전체 부피는 60 mL이다.'] },

    { ix: ['T13', 'graph', 4, 'core'],
      q: `그림은 20 ℃의 물 100 g에 산화 칼슘을 질량을 달리하여 넣었을 때, 물의 가장 높은 온도와 처음 온도의 차를 나타낸 것이다. 그림의 관계는 산화 칼슘 5 g까지 그대로 이어지며, 열은 밖으로 빠져나가지 않는다. 같은 양의 열을 받을 때 물의 온도 변화는 물의 질량에 반비례한다. ${Q}`,
      fig: 'mk4',
      bogi: ['산화 칼슘과 물의 반응은 흡열 반응이다.', '물 100 g에 산화 칼슘 5 g을 넣으면 온도 변화는 13.0 ℃이다.', '20 ℃의 물 200 g에 산화 칼슘 4 g을 넣으면 가장 높은 온도는 30.4 ℃이다.'],
      choices: SET_B, a: 1, wide: true,
      why: '산화 칼슘 1 g마다 온도 변화가 2.6 ℃씩 커지므로 5 g이면 13.0 ℃이다.',
      wrong: ['ㄱ. 물의 온도가 올라갔으므로 열을 내보내는 발열 반응이다.', 'ㄷ. 물이 2배이면 온도 변화는 [[1/2]]인 5.2 ℃이므로 가장 높은 온도는 25.2 ℃이다.'] },

    { ix: ['T12', 'table', 5, 'core'],
      q: `표는 기체 X_{2}와 Y_{2}가 반응해 기체 Z가 생기는 실험이다. 온도와 압력은 일정하고, 반응은 어느 한 기체가 모두 없어질 때까지 일어났다. 같은 온도와 압력에서 같은 부피의 X_{2}와 Y_{2}의 질량비는 14 : 1이다. ${Q}`,
      table: T(['실험', 'X_{2}(mL)', 'Y_{2}(mL)', '남은 기체(mL)', 'Z(mL)'], ['1', '10', '45', 'Y_{2} 15', '20'], ['2', '30', '30', 'X_{2} 20', '20']),
      bogi: ['Z 분자 1개는 X 원자 1개와 Y 원자 3개로 이루어진다.', 'Z를 이루는 X와 Y의 질량비는 14 : 3이다.', '실험 2에서 반응한 X_{2}의 질량은 반응한 Y_{2}의 질량의 [[1/3]]이다.'],
      choices: SET_C, a: 2, wide: true,
      why: 'X_{2} : Y_{2} : Z = 10 : 30 : 20 = 1 : 3 : 2이므로 X_{2} + 3Y_{2} → 2Z이고 Z는 XY_{3}이다. 같은 부피의 질량이 X_{2} 14, Y_{2} 1이므로 X : Y = 14 : (1 × 3) = 14 : 3이다.',
      wrong: ['ㄷ. 부피비는 1 : 3이지만 질량비는 (1 × 14) : (3 × 1) = 14 : 3이므로 X_{2}의 질량이 더 크다.'] },
  ],
};
