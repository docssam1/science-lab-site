// m31-u02 수능형 문제(날씨와 기후변화). 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 높이에 따른 기온
const mk1 = () => {
  const G = graph({ x0: 40, y0: 24, x1: 250, y1: 164, xa: -100, xb: 20, ya: 0, yb: 110, xt: nums([-100, -80, -60, -40, -20, 0, 20]), yt: nums([0, 20, 40, 60, 80, 100]), xname: '기온(℃)', yname: '높이(km)' });
  let o = G.g;
  for (const h of [11, 50, 80]) o += line(40, G.Y(h), 250, G.Y(h), { w: 1, dash: '5 3' });
  o += path([[15, 0], [-56, 11], [-56, 20], [-2, 50], [-90, 80], [-87, 90], [-76, 100], [-35, 110]].map(([t, h]) => [G.X(t), G.Y(h)]), { w: 2.6 });
  for (const [t, h] of [['A', 5.5], ['B', 30.5], ['C', 65], ['D', 95]]) o += L(266, G.Y(h) + 4, t, { size: 13, w: 800 });
  for (const h of [11, 50, 80]) o += line(250, G.Y(h), 282, G.Y(h), { w: 1, dash: '5 3' });
  return svg(300, 196, o);
};

// 2. 포화 수증기량 곡선과 세 공기
const mk2 = () => {
  const G = graph({ x0: 36, y0: 28, x1: 280, y1: 172, xa: 0, xb: 32, ya: 0, yb: 33, xt: nums([0, 5, 10, 15, 20, 25, 30]), yt: nums([0, 5, 10, 15, 20, 25, 30]), xname: '기온(℃)', yname: '수증기량(g/m³)' });
  const d = [[0, 4.8], [5, 6.8], [10, 9.4], [15, 12.8], [20, 17.3], [25, 23.1], [30, 30.4]];
  let o = G.g + path(d.map(([t, v]) => [G.X(t), G.Y(v)]), { w: 2.4 });
  d.forEach(([t, v]) => { o += circ(G.X(t), G.Y(v), 2.2, INK) + (t ? LE(G.X(t) - 3, G.Y(v) - 5, v.toFixed(1), { size: 10.5, w: 600 }) : LS(G.X(t) + 4, G.Y(v) - 8, v.toFixed(1), { size: 10.5, w: 600 })); });
  for (const [n, t, v, dx, dy] of [['A', 30, 17.3, 8, 4], ['B', 20, 17.3, 8, 12], ['C', 30, 9.4, 8, 4]]) o += circ(G.X(t), G.Y(v), 4.4, '#fff', `stroke="${INK}" stroke-width="2"`) + LS(G.X(t) + dx, G.Y(v) + dy, n, { size: 13, w: 800 });
  return svg(300, 206, o);
};

// 3. 맑은 날 하루의 기온·상대 습도·이슬점
const mk3 = () => {
  const G = graph({ x0: 34, y0: 26, x1: 262, y1: 130, xa: 0, xb: 24, ya: 0, yb: 35, xt: nums([0, 3, 6, 9, 12, 15, 18, 21, 24]), yt: nums([0, 10, 20, 30]), xname: '시각(시)', yname: '기온·이슬점(℃)' });
  const R = v => G.Y(v * 0.35);
  let o = G.g + line(262, 130, 262, 20, { w: 1.3 }) + LE(298, 14, '상대 습도(%)', { size: 11 });
  for (const v of [0, 50, 100]) o += line(262, R(v), 265, R(v), { w: 1 }) + LS(268, R(v) + 4, String(v), { size: 11, w: 600 });
  const A = [[0, 17], [3, 15.5], [6, 15], [9, 20], [12, 25], [14.5, 27], [18, 23.5], [21, 20], [24, 18]];
  const B = [[0, 80], [3, 87], [6, 90], [9, 65], [12, 48], [14.5, 43], [18, 54], [21, 67], [24, 76]];
  const Cc = [[0, 13.6], [6, 13.4], [12, 13.3], [18, 13.6], [24, 13.6]];
  o += path(A.map(([x, v]) => [G.X(x), G.Y(v)]), { w: 2.4 }) + path(B.map(([x, v]) => [G.X(x), R(v)]), { w: 2.4, dash: '7 4' }) + path(Cc.map(([x, v]) => [G.X(x), G.Y(v)]), { w: 2.4, dash: '2 3' });
  o += L(G.X(14.5), G.Y(27) - 6, 'A', { size: 13, w: 800 }) + L(G.X(5.2), R(90) - 6, 'B', { size: 13, w: 800 }) + L(G.X(22), G.Y(13.6) + 13, 'C', { size: 13, w: 800 });
  return svg(300, 164, o);
};

// 4. 지구의 에너지 출입
const mk4 = () => {
  let o = box(8, 74, 284, 34, '#eee8da', 1.2, 6) + LS(14, 95, '대기', { size: 12, w: 800 }) + rect(8, 156, 284, 14, FILL) + line(8, 156, 292, 156, { w: 1.6 }) + LS(14, 167, '지표', { size: 12, w: 800 });
  o += LE(292, 24, '우주', { size: 12, w: 800 }) + line(8, 30, 292, 30, { w: 1, dash: '6 4' });
  const v = (x, y1, y2, t, ty, dash = '') => arr(x, y1, x, y2, { w: 2.4, dash }) + L(x, ty, t, { size: 11.5 });
  o += v(48, 32, 154, '', 0) + L(48, 24, '태양 100', { size: 11.5 });
  o += path([[54, 60], [76, 50]], { w: 2.4 }) + arr(76, 50, 92, 30, { w: 2.4 }) + L(96, 24, '반사 30', { size: 11.5 });
  o += arr(54, 72, 76, 90, { w: 2.4 }) + L(92, 101, '흡수 20', { size: 11.5 });
  o += L(60, 140, '흡수 50', { size: 11.5, anchor: 'start' });
  o += v(140, 154, 110, '', 0) + L(140, 136, '㉠', { size: 13, w: 800 });
  o += v(170, 154, 32, '', 0) + L(170, 24, '4', { size: 11.5 });
  o += v(214, 72, 32, '', 0) + L(214, 24, '66', { size: 11.5 });
  o += v(254, 110, 154, '', 0) + L(254, 138, '94', { size: 11.5 });
  return svg(300, 176, o);
};

// 5. 온대 저기압
const mk5 = () => {
  let o = '';
  const lx = 118, ly = 48;
  // 온난 전선(반원): 저기압에서 남동쪽
  const warm = [[lx, ly], [158, 58], [194, 80], [222, 112]];
  o += shape(`M${lx} ${ly}Q188 62 222 118`, 'none', 2.2);
  for (const t of [0.22, 0.46, 0.7, 0.92]) {
    const x = (1 - t) ** 2 * lx + 2 * (1 - t) * t * 188 + t * t * 222, y = (1 - t) ** 2 * ly + 2 * (1 - t) * t * 62 + t * t * 118;
    const dx = 2 * (1 - t) * (188 - lx) + 2 * t * (222 - 188), dy = 2 * (1 - t) * (62 - ly) + 2 * t * (118 - 62), n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n;
    o += `<path d="M${r1(x - ux * 7)} ${r1(y - uy * 7)}A7 7 0 0 1 ${r1(x + ux * 7)} ${r1(y + uy * 7)}z" fill="${INK}"/>`;
  }
  // 한랭 전선(삼각형): 저기압에서 남서쪽
  o += shape(`M${lx} ${ly}Q108 100 62 134`, 'none', 2.2);
  for (const t of [0.22, 0.46, 0.7, 0.92]) {
    const x = (1 - t) ** 2 * lx + 2 * (1 - t) * t * 108 + t * t * 62, y = (1 - t) ** 2 * ly + 2 * (1 - t) * t * 100 + t * t * 134;
    const dx = 2 * (1 - t) * (108 - lx) + 2 * t * (62 - 108), dy = 2 * (1 - t) * (100 - ly) + 2 * t * (134 - 100), n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n;
    const ox = -uy, oy = ux; // 진행 방향(남동쪽)
    const sx = ox * 1 < 0 ? -ox : ox, sy = ox * 1 < 0 ? -oy : oy;
    o += `<path d="M${r1(x - ux * 7)} ${r1(y - uy * 7)}L${r1(x + sx * 9)} ${r1(y + sy * 9)}L${r1(x + ux * 7)} ${r1(y + uy * 7)}z" fill="${INK}"/>`;
  }
  o += ring(lx, ly - 2, 13, '#fff', 1.8) + L(lx, ly + 3, '저', { size: 13, w: 800 });
  for (const [n, x, y] of [['(가)', 76, 82], ['(나)', 156, 118], ['(다)', 232, 58]]) o += dot(x, y, 4) + L(x, y - 9, n, { size: 12, w: 800 });
  o += arr(262, 132, 292, 132, { w: 1.8 }) + LE(262, 136, '동쪽', { size: 11 }) + arr(280, 30, 280, 8, { w: 1.8 }) + LE(272, 16, '북', { size: 11 });
  return svg(300, 146, o);
};

export const FIG = { mk1, mk2, mk3, mk4, mk5 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T01', 'graph', 3, 'core'],
      q: `그림은 높이에 따른 기온의 변화를 나타내고, 대기권을 기온 변화에 따라 A~D의 네 층으로 구분한 것이다. ${Q}`,
      fig: 'mk1',
      bogi: ['A에서는 대류가 일어난다.', 'B에서 올라갈수록 기온이 높아지는 것은 오존층이 자외선을 흡수하기 때문이다.', 'C에서는 비나 눈이 내리는 기상 현상이 나타난다.'],
      choices: SET_A, a: 2, wide: true,
      why: 'A는 대류권, B는 성층권, C는 중간권, D는 열권이다. 대류권은 위로 갈수록 기온이 낮아 대류가 일어나고, 성층권은 오존층이 자외선을 흡수해 위로 갈수록 따뜻하다.',
      wrong: ['ㄷ. C(중간권)는 대류가 일어나지만 수증기가 거의 없어 비나 눈이 내리지 않는다.'] },

    { ix: ['T05', 'graph', 3, 'core'],
      q: `그림은 기온에 따른 포화 수증기량을 나타낸 것이다. 점 A, B, C는 세 공기의 기온과 1 m^{3}에 들어 있는 수증기량을 나타낸다. ${Q}`,
      fig: 'mk2',
      bogi: ['A와 B의 이슬점은 같다.', 'C의 이슬점은 10 ℃이다.', 'A를 10 ℃까지 냉각하면 공기 1 m^{3}마다 7.9 g의 물방울이 생긴다.'],
      choices: SET_C, a: 4, wide: true,
      why: 'A와 B는 1 m^{3}에 수증기 17.3 g이 있어 이슬점이 모두 20 ℃이다. C의 9.4 g은 10 ℃의 포화 수증기량이다. A를 10 ℃로 식히면 17.3 − 9.4 = 7.9 g이 응결한다.',
      wrong: [] },

    { ix: ['T07', 'graph', 3, 'core'],
      q: `그림은 맑은 날 어느 지역의 하루 동안의 기온, 상대 습도, 이슬점을 A~C로 순서 없이 나타낸 것이다. 상대 습도는 오른쪽 축, 기온과 이슬점은 왼쪽 축으로 읽는다. ${Q}`,
      fig: 'mk3',
      bogi: ['A는 상대 습도이다.', '14시경에 B가 낮아지는 까닭은 공기 중의 수증기량이 크게 줄었기 때문이다.', '14시경의 포화 수증기량은 6시경보다 많다.'],
      choices: SET_A, a: 1, wide: true,
      why: '낮에 높아지는 A가 기온, 기온과 반대로 변하는 B가 상대 습도, 거의 일정한 C가 이슬점이다. 14시경은 기온(A)이 높으므로 포화 수증기량이 많다.',
      wrong: ['ㄱ. A는 기온이다.', 'ㄴ. 이슬점(C)이 거의 일정하므로 수증기량은 거의 같다. 기온이 올라 포화 수증기량이 늘었기 때문이다.'] },

    { ix: ['T02', 'figure', 4, 'core'],
      q: `그림은 지구에 들어오는 태양 복사 에너지를 100으로 하여, 복사 평형을 이룬 지구에서 1년 동안의 평균 에너지 출입을 나타낸 것이다. 우주, 대기, 지표는 각각 받는 에너지의 양과 내보내는 에너지의 양이 같다. ${Q}`,
      fig: 'mk4',
      bogi: ['㉠은 140이다.', '지표가 흡수하는 태양 복사 에너지는 대기가 흡수하는 양의 3배이다.', '온실 기체가 늘면 대기에서 지표로 보내는 에너지가 늘어 지표의 온도가 높아진다.'],
      choices: SET_C, a: 3, wide: true,
      why: '지표는 태양에서 50, 대기에서 94를 받아 144를 흡수하고, 우주로 4를 내보내므로 ㉠은 140이다. 대기도 20 + 140 = 160을 받고 94 + 66 = 160을 내보낸다. 온실 기체가 늘면 지표로 되돌아오는 에너지가 늘어난다.',
      wrong: ['ㄴ. 지표는 50, 대기는 20을 흡수하므로 2.5배이다.'] },

    { ix: ['T13', 'figure', 4, 'core'],
      q: `그림은 어느 날 우리나라 부근의 온대 저기압을 나타낸 것이고, 표는 그림의 (가)~(다)에서 잰 날씨를 순서 없이 P, Q, R로 나타낸 것이다. ${Q}`,
      fig: 'mk5',
      table: T(['관측', '기온(℃)', '풍향', '날씨'], ['P', '8', '북서풍', '소나기'], ['Q', '12', '남동풍', '약한 비가 넓게'], ['R', '19', '남서풍', '구름 조금']),
      bogi: ['R는 (나)에서 잰 것이다.', 'Q를 잰 지역의 구름은 주로 위로 높이 솟은 적운형이다.', 'P를 잰 지역의 바람은 곧 남서풍으로 바뀐다.'],
      choices: SET_A, a: 0, wide: true,
      why: '(가)는 한랭 전선 뒤(기온 낮음, 북서풍, 소나기 = P), (나)는 두 전선 사이(따뜻함, 남서풍 = R), (다)는 온난 전선 앞(남동풍, 넓은 곳의 약한 비 = Q)이다.',
      wrong: ['ㄴ. 온난 전선 앞의 구름은 옆으로 퍼진 층운형이다.', 'ㄷ. 저기압이 동쪽으로 지나가므로 (가)는 계속 한랭 전선 뒤에 있어 남서풍으로 바뀌지 않는다.'] },

    { ix: ['T06', 'table', 5, 'core'],
      q: `표는 (가)~(다) 세 곳의 공기를 잰 것이다. 포화 수증기량은 5 ℃에서 6.8, 10 ℃에서 9.4, 15 ℃에서 12.8, 25 ℃에서 23.1, 30 ℃에서 30.4 g/m^{3}이고, 상대 습도는 소수 첫째 자리에서 반올림한 값이다. ${Q}`,
      table: T(['공기', '기온(℃)', '상대 습도(%)'], ['(가)', '15', '73'], ['(나)', '25', '55'], ['(다)', '30', '31']),
      bogi: ['(가)와 (다)의 이슬점은 같다.', '공기 1 m^{3}에 든 수증기량은 (나)가 가장 많다.', '세 공기를 1 m^{3}씩 5 ℃까지 냉각할 때 생기는 물방울의 양은 (다)가 가장 많다.'],
      choices: SET_A, a: 2, wide: true,
      why: '수증기량은 (가) 12.8 × 0.73 ≒ 9.4, (나) 23.1 × 0.55 ≒ 12.8, (다) 30.4 × 0.31 ≒ 9.4 g/m^{3}이다. 따라서 (가)와 (다)의 이슬점은 10 ℃, (나)는 15 ℃이다.',
      wrong: ['ㄷ. 5 ℃로 식히면 (가)와 (다)는 9.4 − 6.8 = 2.6 g, (나)는 12.8 − 6.8 = 6.0 g이 응결한다.'] },
  ],
};
