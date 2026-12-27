// m32-u03 수능형 문제(재해·재난과 안전). 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 모형 건물 흔들기
const mk1 = () => {
  let o = '';
  const bld = (x, kind) => {
    let g = '';
    const base = 112;
    g += rect(x - 6, base, 72, 8, FILL, `stroke="${INK}" stroke-width="1.3"`);
    let top = base;
    if (kind === 2) { for (const dx of [6, 44]) g += box(x + dx, base - 9, 12, 9, '#4a4336', 1); top = base - 9; g += box(x, top - 4, 62, 4, '#fff', 1.2); top -= 4; }
    for (let i = 0; i < 2; i++) {
      const y1 = top - i * 32, y0 = y1 - 32;
      g += line(x + 8, y1, x + 8, y0, { w: 2 }) + line(x + 54, y1, x + 54, y0, { w: 2 }) + box(x + 3, y0, 56, 5, '#d9d4c8', 1.2);
      if (kind === 1) g += line(x + 8, y1, x + 54, y0 + 5, { w: 1.3 }) + line(x + 54, y1, x + 8, y0 + 5, { w: 1.3 });
    }
    return g;
  };
  ['(가) 기둥만', '(나) 버팀대', '(다) 고무받침'].forEach((t, i) => {
    const x = 20 + i * 100;
    o += bld(x, i) + L(x + 30, 136, t, { size: 11 }) + arr(x + 8, 126 - 2, x + 52, 124, { both: true, w: 1 });
    o += L(x + 30, 12, `${['4.0', '1.5', '0.8'][i]} cm`, { size: 11.5, w: 800 });
  });
  o += L(150, 154, '바닥을 같은 세기로 좌우로 흔듦(위의 값은 꼭대기가 흔들린 폭)', { size: 10.5, w: 600 });
  return svg(300, 160, o);
};

// 2. 시간당 강우량
const mk2 = () => {
  const G = graph({ x0: 36, y0: 28, x1: 282, y1: 138, xa: 0, xb: 7, ya: 0, yb: 44, yt: nums([0, 10, 20, 30, 40]), yname: '1시간 강우량(mm)', xname: '시각(시)' });
  let o = G.g;
  [5, 12, 20, 35, 40, 18, 6].forEach((v, i) => { o += rect(G.X(i) + 4, G.Y(v), G.X(1) - G.X(0) - 8, G.Y(0) - G.Y(v), '#bdb19a', `stroke="${INK}" stroke-width="1.3"`) + L((G.X(i) + G.X(i + 1)) / 2, G.Y(v) - 4, String(v), { size: 11 }); });
  for (let i = 0; i <= 7; i++) o += line(G.X(i), 138, G.X(i), 141, { w: 1 }) + L(G.X(i), 153, String(i), { size: 11, w: 600 });
  return svg(300, 176, o);
};

// 3. 감염병 환자 수
const mk3 = () => {
  const G = graph({ x0: 40, y0: 28, x1: 278, y1: 130, xa: 0, xb: 140, ya: 0, yb: 1300, xt: nums([0, 20, 40, 60, 80, 100, 120, 140]), yt: nums([0, 500, 1000]), yname: '환자 수(명)', xname: '지난 날수(일)' });
  const curve = (peak, at, sd) => Array.from({ length: 57 }, (_, i) => { const d = i * 2.5; return [G.X(d), G.Y(peak * Math.exp(-((d - at) ** 2) / (2 * sd * sd)))]; });
  let o = G.g + line(40, G.Y(500), 278, G.Y(500), { w: 1.3, dash: '2 3' }) + LE(278, G.Y(500) - 5, '치료할 수 있는 환자 수', { size: 10.5 });
  o += path(curve(1200, 40, 13), { w: 2.4 }) + path(curve(400, 70, 28), { w: 2.4, dash: '7 4' });
  o += L(G.X(40) + 20, G.Y(1150), '(가)', { size: 12, w: 800 }) + L(G.X(108), G.Y(260), '(나)', { size: 12, w: 800 });
  return svg(300, 164, o);
};

// 4. 머리에 작용하는 힘
const mk4 = () => {
  const G = graph({ x0: 40, y0: 28, x1: 272, y1: 130, xa: 0, xb: 0.18, ya: 0, yb: 9000, xt: [[0, '0'], [0.04, '0.04'], [0.08, '0.08'], [0.12, '0.12'], [0.16, '0.16']], yt: nums([0, 2000, 4000, 6000, 8000]), yname: '머리에 작용하는 힘(N)', xname: '시간(초)' });
  let o = G.g + path([[G.X(0), G.Y(0)], [G.X(0.02), G.Y(8000)], [G.X(0.04), G.Y(0)]], { w: 2.4 }) + path([[G.X(0), G.Y(0)], [G.X(0.08), G.Y(2000)], [G.X(0.16), G.Y(0)]], { w: 2.4, dash: '7 4' });
  o += L(G.X(0.02) + 16, G.Y(7600), 'A', { size: 13, w: 800 }) + L(G.X(0.08), G.Y(2000) - 7, 'B', { size: 13, w: 800 });
  return svg(300, 164, o);
};

// 5. 기체 누출
const mk5 = () => {
  let o = box(6, 6, 288, 108, '#fbf8f0', 1.2, 4);
  o += box(52, 48, 34, 28, '#d9d4c8') + L(69, 66, '×', { size: 18, w: 800 }) + L(69, 92, '유출 지점', { size: 11 });
  for (const y of [28, 44]) o += arr(110, y, 170, y, { w: 1.8 });
  o += L(140, 20, '바람', { size: 11.5 });
  o += shape('M88 56C120 44 190 34 268 40L268 88C190 92 120 78 88 70', 'none', 1.2) + L(150, 68, '기체가 퍼지는 곳', { size: 10.5, w: 600, fill: SOFT });
  o += dot(228, 64, 5) + L(228, 57, 'P', { size: 13, w: 800 });
  o += arr(278, 106, 278, 90, { w: 1.6 }) + LE(272, 104, '북', { size: 11 });
  return svg(300, 120, o);
};

// 6. 지진 해일
const mk6 = () => {
  let o = shape('M196 20H294V112H196Q186 90 196 70Q204 46 196 20Z', '#d9d4c8', 1.4);
  o += L(24, 66, '×', { size: 18, w: 800 }) + L(30, 84, '지진 발생', { size: 11 });
  o += line(32, 44, 194, 44, { w: 1, dash: '4 3' }) + L(112, 38, '90 km', { size: 11.5 }) + line(32, 96, 194, 96, { w: 1, dash: '4 3' }) + L(112, 110, '180 km', { size: 11.5 });
  o += line(32, 60, 32, 44, { w: 1, dash: '4 3' }) + line(32, 90, 32, 96, { w: 1, dash: '4 3' });
  o += dot(194, 44, 4) + L(216, 48, '해안 A', { size: 11.5, anchor: 'start' }) + dot(194, 96, 4) + L(216, 100, '해안 B', { size: 11.5, anchor: 'start' });
  return svg(300, 118, o);
};

export const FIG = { mk1, mk2, mk3, mk4, mk5, mk6 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T05', 'figure', 3, 'core'],
      q: `다음은 지진에 견디는 건물 구조를 알아보는 탐구이다. 크기와 재료가 같은 모형 건물 (가)~(다)를 만들고 바닥을 흔들어 꼭대기가 흔들린 폭을 재었다. ${Q}`,
      fig: 'mk1',
      bogi: ['대각선 버팀대는 건물의 흔들림을 줄인다.', '(다)의 고무받침은 땅의 진동이 건물에 전달되는 것을 줄인다.', '버팀대의 효과를 알아보려면 (가)와 (나)의 바닥을 서로 다른 세기로 흔들어야 한다.'],
      choices: SET_A, a: 2, wide: true,
      why: '흔들린 폭이 (가)보다 (나), (다)에서 작으므로 버팀대와 고무받침이 흔들림을 줄인다. 고무받침은 건물과 바닥 사이에서 진동을 흡수한다.',
      wrong: ['ㄷ. 버팀대 말고는 모두 같게 해야 하므로 같은 세기로 흔들어야 한다.'] },

    { ix: ['T03', 'graph', 3, 'core'],
      q: `그림은 어느 지역에 0시부터 7시까지 내린 1시간 강우량을 나타낸 것이다. 호우 주의보는 3시간 강우량이 60 mm 이상이거나 12시간 강우량이 110 mm 이상으로, 호우 경보는 3시간 강우량이 90 mm 이상이거나 12시간 강우량이 180 mm 이상으로 예상될 때 내린다. ${Q}`,
      fig: 'mk2',
      bogi: ['0시부터 3시까지의 강우량은 호우 주의보의 3시간 기준을 넘는다.', '2시부터 5시까지의 강우량은 호우 경보의 3시간 기준을 넘는다.', '5시 이후 비가 줄어도 하천의 물이 불어날 수 있으므로 하천 근처에 가지 않아야 한다.'],
      choices: SET_A, a: 3, wide: true,
      why: '0~3시의 강우량은 5 + 12 + 20 = 37 mm, 2~5시는 20 + 35 + 40 = 95 mm이다. 비가 줄어든 뒤에도 상류에 내린 빗물이 흘러들어 하천의 수위가 더 높아질 수 있다.',
      wrong: ['ㄱ. 37 mm이므로 3시간 기준인 60 mm에 못 미친다.'] },

    { ix: ['T04', 'graph', 3, 'core'],
      q: `그림은 어느 지역에서 감염병이 퍼질 때 (가)와 (나) 두 경우의 환자 수를 나타낸 것이다. (가)와 (나) 가운데 하나는 손 씻기, 마스크 쓰기 등의 방역을 실시한 경우이다. ${Q}`,
      fig: 'mk3',
      bogi: ['방역을 실시한 경우는 (나)이다.', '(가)는 환자 수가 치료할 수 있는 환자 수를 넘는 기간이 있다.', '방역을 실시하면 환자 수가 가장 많아지는 때가 늦어진다.'],
      choices: SET_A, a: 4, wide: true,
      why: '방역을 하면 감염이 천천히 퍼져 환자 수의 최댓값이 작아지고 늦게 나타나므로 (나)이다. (가)의 최댓값은 약 1200명으로 500명을 넘는다.',
      wrong: [] },

    { ix: ['T06', 'graph', 4, 'core'],
      q: `그림은 같은 속력으로 달리던 자동차가 충돌할 때, 운전자의 머리에 작용하는 힘을 A와 B 두 경우에 대해 나타낸 것이다. 두 경우 가운데 하나는 에어백이 작동하였고, 머리의 속력은 모두 같은 값에서 0이 되었다. ${Q}`,
      fig: 'mk4',
      bogi: ['B는 에어백이 작동한 경우이다.', '머리에 작용한 가장 큰 힘은 B가 A의 [[1/2]]이다.', '머리가 멈추는 데 걸린 시간이 짧을수록 머리에 작용하는 가장 큰 힘이 작다.'],
      choices: SET_A, a: 0, wide: true,
      why: '에어백은 머리가 멈추는 데 걸리는 시간을 길게 하여 힘을 작게 한다. B는 0.16초, A는 0.04초 동안 힘이 작용한다.',
      wrong: ['ㄴ. 가장 큰 힘은 A가 8000 N, B가 2000 N이므로 [[1/4]]이다.', 'ㄷ. 멈추는 시간이 짧을수록 힘이 크다.'] },

    { ix: ['T04', 'figure', 4, 'core'],
      q: `그림은 어느 공장에서 유독 기체 X가 새어 나온 상황을 나타낸 것이다. 같은 온도와 압력에서 1 L의 질량은 X가 2.9 g, 공기가 1.2 g이며, P는 유출 지점보다 바람이 불어 가는 쪽에 있는 사람이다. ${Q}`,
      fig: 'mk5',
      bogi: ['X는 낮은 곳에 쌓이기 쉬우므로 높은 곳으로 대피해야 한다.', 'P는 바람 방향에 직각인 방향(남쪽이나 북쪽)으로 대피해야 한다.', 'P는 바람이 불어 가는 동쪽으로 곧장 달아나는 것이 가장 안전하다.'],
      choices: SET_C, a: 2, wide: true,
      why: 'X는 같은 부피의 공기보다 무거워 낮은 곳에 쌓인다. 바람이 불어 가는 쪽에 있으면 기체가 퍼지는 곳에서 옆으로 벗어난 뒤 멀리 가야 한다.',
      wrong: ['ㄷ. 동쪽은 기체가 바람에 실려 오는 방향이므로 위험하다.'] },

    { ix: ['T05', 'figure', 5, 'core'],
      q: `그림은 바다 밑에서 지진이 일어난 곳과 해안 A, B까지의 거리를 나타낸 것이다. 지진 해일은 1시간에 360 km의 일정한 빠르기로 퍼지고, 지진이 일어나고 5분 뒤에 A와 B에 함께 경보가 내렸다. ${Q}`,
      fig: 'mk6',
      bogi: ['지진 해일은 지진이 일어나고 15분 뒤에 A에 도착한다.', '지진 해일은 경보가 내리고 30분 뒤에 B에 도착한다.', 'A에서 900 m 떨어진 대피 장소까지 1초에 1 m씩 걸으면, 경보 직후에 출발해도 지진 해일이 도착하기 전에 닿을 수 없다.'],
      choices: SET_C, a: 3, wide: true,
      why: '지진 해일은 1분에 6 km를 가므로 A에는 90 ÷ 6 = 15분, B에는 30분 뒤에 도착한다. A는 경보 뒤 10분이 남는데 900 m를 걷는 데 900초(15분)가 걸린다.',
      wrong: ['ㄴ. B에는 지진 30분 뒤, 곧 경보 25분 뒤에 도착한다.'] },
  ],
};
