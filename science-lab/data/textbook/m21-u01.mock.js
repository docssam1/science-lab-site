// m21-u01 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg } from '../../textbook/figures.js';

// ── 그림 도구(선 굵기·색은 단원 그림과 같게, 흑백에서도 선 모양·무늬·글자로 구별)
const INK = C.ink, SOFT = C.soft, GRID = '#ddd3bd', RED = '#b4322a', BLU = '#1f55a0', PUR = '#6a3d8f';
const r1 = v => +(+v).toFixed(1);
const L = (x, y, s, { size = 11.5, w = 700, fill = INK, anchor = 'middle' } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const LS = (x, y, s, o = {}) => L(x, y, s, { anchor: 'start', ...o });
const LE = (x, y, s, o = {}) => L(x, y, s, { anchor: 'end', ...o });
const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (pts, { c = INK, w = 2.2, dash = '' } = {}) =>
  `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = `stroke="${INK}" stroke-width="1.3"`) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const circ = (x, y, r, fill = 'none', o = `stroke="${INK}" stroke-width="1.3"`) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" ${o}/>`;
const dot = (x, y, r = 2.8, c = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const tri = (x, y, ux, uy, c = INK, len = 7, half = 3.6) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
const arr = (x1, y1, x2, y2, { c = INK, w = 1.6, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(x1, y1, x2 - ux * 5, y2 - uy * 5, { c, w, dash }) + tri(x2, y2, ux, uy, c);
};
// 그래프 틀
const graph = ({ x0, y0, x1, y1, xa = 0, xb, ya = 0, yb, xt = [], yt = [], xname = '', yname = '', W = 300 }) => {
  const X = v => x0 + (v - xa) / (xb - xa) * (x1 - x0), Y = v => y1 - (v - ya) / (yb - ya) * (y1 - y0);
  const num = v => String(v).replace('-', '−');
  let g = '';
  for (const v of xt) g += line(X(v), y1, X(v), y0, { c: GRID, w: 0.8 }) + L(X(v), y1 + 14, num(v), { size: 11, w: 600 });
  for (const v of yt) g += line(x0, Y(v), x1, Y(v), { c: GRID, w: 0.8 }) + LE(x0 - 5, Y(v) + 4, num(v), { size: 11, w: 600 });
  g += arr(x0, y1, x1 + 10, y1, { w: 1.3 }) + arr(x0, y1, x0, y0 - 9, { w: 1.3 });
  if (xname) g += LE(W - 2, y1 + 29, xname, { size: 11 });
  if (yname) g += LS(2, y0 - 14, yname, { size: 11 });
  return { g, X, Y, pts: a => a.map(([u, v]) => [X(u), Y(v)]) };
};
// 순서도 칸
const box = (cx, cy, w, h, lines, { fill = '#fff', rx = 4, size = 11 } = {}) =>
  rect(cx - w / 2, cy - h / 2, w, h, fill, `rx="${rx}" stroke="${INK}" stroke-width="1.3"`)
  + lines.map((t, i) => L(cx, cy + 4 + (i - (lines.length - 1) / 2) * 13, t, { size })).join('');

const T = (head, ...rows) => ({ head, rows });
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';

// 1. 고체 X의 가열·냉각 곡선
const mk1 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 280, y1: 140, xb: 20, ya: 20, yb: 110, xt: [4, 8, 12, 16, 20], yt: [40, 60, 80, 100], xname: '시간(분)', yname: '온도(°C)' });
  let o = G.g + path(G.pts([[0, 25], [4, 80], [9, 80], [12, 101], [14.5, 80], [18.5, 80], [20, 68]]), { c: RED, w: 2.6 });
  o += L(G.X(6.5), G.Y(80) - 7, '(가)', { size: 12 }) + L(G.X(16.5), G.Y(80) - 7, '(나)', { size: 12 });
  o += line(G.X(12), G.Y(101), G.X(12), G.Y(20), { c: SOFT, w: 1, dash: '4 3' }) + LS(G.X(12) + 4, G.Y(36), '불을 끔', { size: 11 });
  return svg(300, 172, o);
};

// 2. 플라스틱 조각 분리 순서
const mk2 = () => {
  let o = box(150, 14, 96, 22, ['조각 P~S']) + box(150, 50, 120, 22, ['물에 넣는다'], { fill: '#f7f2e7' });
  o += arr(150, 25, 150, 39);
  o += path([[90, 50], [74, 50], [74, 77]], { w: 1.4 }) + arr(74, 68, 74, 79) + L(62, 64, '뜬다', { size: 11 });
  o += path([[210, 50], [226, 50], [226, 77]], { w: 1.4 }) + arr(226, 68, 226, 79) + L(248, 64, '가라앉는다', { size: 11 });
  o += box(74, 93, 138, 28, ['에탄올 수용액', '(0.93 g/cm³)에 넣는다'], { fill: '#f7f2e7' }) + box(226, 93, 138, 28, ['소금물', '(1.15 g/cm³)에 넣는다'], { fill: '#f7f2e7' });
  const end = (x, k1, k2) => arr(x - 34, 107, x - 34, 134) + arr(x + 34, 107, x + 34, 134) + LE(x - 39, 124, '뜬다', { size: 11 }) + LE(x + 29, 124, '가라앉는다', { size: 11 }) + box(x - 34, 144, 32, 20, [k1], { size: 12.5 }) + box(x + 34, 144, 32, 20, [k2], { size: 12.5 });
  o += end(74, '㉠', '㉡') + end(226, '㉢', '㉣');
  return svg(300, 156, o);
};

// 3. 고체 X의 용해도 곡선
const mk3 = () => {
  const G = graph({ x0: 36, y0: 32, x1: 278, y1: 162, xb: 70, yb: 130, xt: [10, 20, 30, 40, 50, 60, 70], yt: [20, 40, 60, 80, 100, 120], xname: '온도(°C)', yname: '용해도(g/물 100 g)' });
  const c = [[0, 15], [10, 21], [20, 30], [30, 43], [40, 60], [50, 78], [60, 100], [70, 124]];
  let o = G.g + path(G.pts(c), { c: RED, w: 2.6 });
  const P = (x, y, k, dx, dy) => dot(G.X(x), G.Y(y), 4) + L(G.X(x) + dx, G.Y(y) + dy, k, { size: 13 });
  o += P(60, 60, '㉠', 11, 5) + P(40, 60, '㉡', -10, -5) + P(20, 30, '㉢', -10, -5);
  return svg(300, 195, o);
};

// 5. 크로마토그래피 결과
const mk5 = () => {
  let o = rect(22, 8, 262, 132, '#fff');
  o += line(22, 118, 284, 118, { w: 1.2 }) + line(22, 22, 284, 22, { w: 1.2, dash: '6 3' });
  o += LS(30, 18, '용매가 올라간 높이', { size: 11 }) + LE(282, 132, '출발선', { size: 11 });
  const spot = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5.5" fill="#9a9184" stroke="${INK}" stroke-width="1.4"/>`;
  const col = { A: [62, [100]], B: [110, [66]], C: [158, [38]], D: [206, [82]], X: [254, [100, 38]] };
  for (const [k, [x, ys]] of Object.entries(col)) o += circ(x, 118, 2.2, INK) + ys.map(y => spot(x, y)).join('') + L(x, 156, k, { size: 12.5, w: 800 });
  o += line(232, 140, 232, 162, { c: SOFT, w: 1, dash: '3 3' });
  return svg(300, 164, o);
};

export const FIG = { mk1, mk2, mk3, mk5 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T04', 'graph', 3, 'core'], q: '그림은 고체 X를 가열하다가 12분에 불을 끄고 식히면서 잰 온도이다. ' + Q, fig: 'mk1',
      bogi: ['(가) 구간에서 X는 고체와 액체가 함께 있다.', '25 °C에서 X는 고체 상태이다.', 'X의 양을 2배로 하여 실험하면 (나) 구간의 온도가 높아진다.'],
      choices: ['ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: '(가)는 녹는 구간이므로 고체와 액체가 함께 있다. X의 녹는점은 80 °C이므로 25 °C에서는 고체이다.',
      wrong: ['ㄷ. 녹는점과 어는점은 물질의 특성이어서 양이 달라져도 같다. 구간의 길이만 길어진다.'], wide: true },
    { ix: ['T11', 'figure', 3, 'core'], q: '표는 플라스틱 조각 P~S의 밀도이고, 그림은 네 조각을 섞은 것을 하나씩 나누는 순서이다. (단, 조각은 어느 액체에도 녹지 않는다.) ' + Q, fig: 'mk2',
      table: T(['조각', 'P', 'Q', 'R', 'S'], ['밀도(g/cm^{3})', '0.91', '0.95', '1.05', '1.38']),
      bogi: ['㉠은 P이고, ㉡은 Q이다.', '㉢은 S이다.', '네 조각을 처음부터 모두 위의 소금물에 넣으면 S만 가라앉는다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: '물(1.00 g/cm³)에 뜨는 것은 P, Q이고, 이 가운데 0.93 g/cm³인 액체에는 P만 뜬다. 1.15 g/cm³인 소금물에는 P, Q, R가 뜨고 S만 가라앉는다.',
      wrong: ['ㄴ. ㉢은 소금물에 뜨는 조각이므로 R이다.'], wide: true },
    { ix: ['T07', 'graph', 4, 'core'], q: '그림은 고체 X의 용해도 곡선이다. 점 ㉠~㉢은 각각 물 100 g에 X를 넣어 모두 녹인 용액의 상태이다. ' + Q, fig: 'mk3',
      bogi: ['㉠의 용액을 40 °C로 식히면 결정이 생긴다.', '㉠의 용액에는 X를 40 g 더 녹일 수 있다.', '㉡의 용액을 20 °C로 식히면 결정 30 g이 생긴다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3,
      why: '60 °C의 용해도는 100 g이므로 ㉠에는 100 − 60 = 40 g을 더 녹일 수 있다. ㉡을 20 °C로 식히면 60 − 30 = 30 g이 결정으로 나온다.',
      wrong: ['ㄱ. 40 °C의 용해도가 60 g이므로 60 g이 녹은 ㉠은 40 °C에서 포화 상태가 될 뿐 결정은 생기지 않는다.'], wide: true },
    { ix: ['T10', 'table', 4, 'core'], q: '다음은 물과 에탄올의 혼합물을 가열하여 나오는 기체를 식혀 모은 탐구 결과이다. (단, 에탄올과 물의 끓는점은 각각 78 °C, 100 °C이고, 밀도는 각각 0.79 g/cm^{3}, 1.00 g/cm^{3}이다.) ' + Q,
      table: T(['시험관', '모은 온도(°C)', '밀도(g/cm^{3})'], ['㉠', '78~85', '0.83'], ['㉡', '86~94', '0.92'], ['㉢', '95~100', '0.99']),
      bogi: ['㉠에 모은 액체는 순수한 에탄올이다.', '에탄올이 차지하는 비율은 ㉠의 액체가 ㉢의 액체보다 크다.', '끓는점이 낮은 물질일수록 나중에 많이 모인다.'],
      choices: ['ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 0,
      why: '끓는점이 낮은 에탄올이 먼저 많이 끓어 나온다. ㉠의 밀도는 에탄올에 가깝고 ㉢의 밀도는 물에 가까우므로 에탄올의 비율은 ㉠이 크다.',
      wrong: ['ㄱ. ㉠의 밀도는 0.83 g/cm³로 순수한 에탄올(0.79 g/cm³)과 다르므로 물이 섞여 있다.', 'ㄷ. 끓는점이 낮은 에탄올은 먼저 많이 모인다.'], wide: true },
    { ix: ['T13', 'figure', 3, 'core'], q: '그림은 색소 A~D와 잉크 X를 같은 거름종이에 찍어 같은 용매로 크로마토그래피한 결과이다. (단, A~D는 한 가지 색소이다.) ' + Q, fig: 'mk5',
      bogi: ['X는 순물질이다.', 'X에는 A와 C가 들어 있다.', 'C는 A보다 용매를 따라 빠르게 이동한다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 4,
      why: 'X는 두 점으로 나뉘었고 그 높이가 A, C와 같다. 같은 시간에 C가 A보다 높이 올라갔으므로 C가 더 빠르게 이동한다.',
      wrong: ['ㄱ. 두 가지 색소로 나뉘므로 혼합물이다.'], wide: true },
    { ix: ['T12', 'table', 5, 'core'], q: '표는 고체 A, B의 물 100 g에 대한 용해도(g)이다. 80 °C의 물 50 g에 A 40 g과 B 10 g을 함께 넣어 녹인 뒤, 20 °C로 식혀 거름종이로 걸렀다. (단, A와 B는 서로의 용해도에 영향을 주지 않는다.) ' + Q,
      table: T(['물질', '20 °C', '80 °C'], ['A', '32', '169'], ['B', '36', '38']),
      bogi: ['80 °C에서 A와 B는 모두 녹는다.', '거름종이에 남은 A는 24 g이다.', 'B를 10 g 대신 19 g 넣어도 거름종이에는 A만 남는다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: '물 50 g에는 80 °C에서 A 84.5 g, B 19 g까지 녹는다. 20 °C에서는 A 16 g, B 18 g까지 녹으므로 A는 40 − 16 = 24 g이 나오고 B 10 g은 모두 녹아 있다.',
      wrong: ['ㄷ. 20 °C의 물 50 g에는 B가 18 g까지만 녹으므로 B 19 g을 넣으면 B 1 g도 결정으로 나와 거름종이에 섞인다.'], wide: true },
  ],
};
