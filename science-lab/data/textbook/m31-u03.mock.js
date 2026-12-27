// m31-u03 수능형 문제(수권과 해수의 순환). 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 수권의 분포
const mk1 = () => {
  let o = '';
  const hatch = (x, y, w, h) => { let g = ''; for (let k = 8; k < w + h; k += 9) g += line(x + Math.max(0, k - h), y + Math.min(h, k), x + Math.min(w, k), y + Math.max(0, k - w), { w: 0.9, c: SOFT }); return g; };
  o += LS(10, 14, '수권 전체', { size: 12, w: 800 }) + box(10, 20, 280, 26, '#eee8da') + rect(283, 20, 7, 26, INK);
  o += L(140, 38, '해수 97.47 %', { size: 12 }) + LE(292, 14, '담수 2.53 %', { size: 11.5 });
  o += line(283, 46, 10, 78, { w: 0.9, dash: '4 3' }) + line(290, 46, 290, 78, { w: 0.9, dash: '4 3' });
  o += LS(10, 72, '담수', { size: 12, w: 800 });
  o += box(10, 78, 194.9, 30, '#fff') + box(204.9, 78, 84, 30, '#eee8da') + hatch(204.9, 78, 84, 30) + rect(288.9, 78, 1.1, 30, INK);
  o += L(107, 98, 'A 69.6 %', { size: 12.5, w: 800 }) + L(247, 98, 'B 30.0 %', { size: 12.5, w: 800 });
  o += line(289.5, 108, 289.5, 120, { w: 0.9 }) + line(289.5, 120, 278, 120, { w: 0.9 }) + LE(274, 124, 'C 0.4 %', { size: 12.5, w: 800 });
  return svg(300, 132, o);
};

// 2. 세 해역의 연직 수온
const mk2 = () => {
  const G = graph({ x0: 46, y0: 36, x1: 284, y1: 170, xa: 0, xb: 30, ya: 1000, yb: 0, xt: [], yt: [], yname: '' });
  let o = '';
  for (const t of [0, 5, 10, 15, 20, 25, 30]) o += line(G.X(t), 36, G.X(t), 170, { c: GRID, w: 0.8 }) + line(G.X(t), 33, G.X(t), 36, { w: 1 }) + L(G.X(t), 29, String(t), { size: 11, w: 600 });
  for (const d of [0, 200, 400, 600, 800, 1000]) o += line(46, G.Y(d), 284, G.Y(d), { c: GRID, w: 0.8 }) + LE(40, G.Y(d) + 4, String(d), { size: 11, w: 600 });
  o += line(46, 36, 292, 36, { w: 1.3 }) + line(46, 36, 46, 176, { w: 1.3 }) + LE(292, 12, '수온(℃)', { size: 11 }) + LS(2, 14, '깊이(m)', { size: 11 });
  const P = a => a.map(([t, d]) => [G.X(t), G.Y(d)]);
  o += path(P([[27, 0], [27, 50], [20, 160], [12, 320], [8, 500], [6, 700], [5, 1000]]), { w: 2.4 });
  o += path(P([[17, 0], [17, 160], [12, 300], [8, 500], [6, 700], [5, 1000]]), { w: 2.4, dash: '7 4' });
  o += path(P([[3, 0], [2.6, 300], [2.2, 1000]]), { w: 2.4, dash: '2 3' });
  o += L(G.X(27) + 10, G.Y(40), 'A', { size: 13, w: 800 }) + L(G.X(17) + 11, G.Y(100), 'B', { size: 13, w: 800 }) + L(G.X(3) + 12, G.Y(120), 'C', { size: 13, w: 800 });
  return svg(300, 184, o);
};

// 3. 위도에 따른 (증발량 − 강수량)과 표층 염분
const mk3 = () => {
  const G = graph({ x0: 38, y0: 36, x1: 258, y1: 156, xa: 0, xb: 60, ya: -80, yb: 80, xt: nums([0, 10, 20, 30, 40, 50, 60]), yt: nums([-80, -40, 0, 40, 80]), yname: '', xname: '위도(°N)' });
  const R = s => G.Y((s - 34) * 50);
  let o = G.g + line(38, G.Y(0), 258, G.Y(0), { w: 1.2 }) + line(258, 156, 258, 30, { w: 1.3 }) + LS(2, 12, '증발량 − 강수량(cm/년)', { size: 11 }) + LE(298, 28, '염분(psu)', { size: 11 });
  for (const s of [33, 34, 35]) o += line(258, R(s), 261, R(s), { w: 1 }) + LS(265, R(s) + 4, String(s), { size: 11, w: 600 });
  const E = [-60, 0, 60, 40, 0, -40, -30], S = [34.5, 35.0, 35.6, 35.4, 34.6, 33.6, 33.0];
  o += path(E.map((v, i) => [G.X(i * 10), G.Y(v)]), { w: 2.4, dash: '7 4' }) + E.map((v, i) => rect(G.X(i * 10) - 3, G.Y(v) - 3, 6, 6, '#fff', `stroke="${INK}" stroke-width="1.6"`)).join('');
  o += path(S.map((v, i) => [G.X(i * 10), R(v)]), { w: 2.4 }) + S.map((v, i) => dot(G.X(i * 10), R(v), 3.3)).join('');
  o += line(32, 206, 60, 206, { w: 2.4 }) + dot(46, 206, 3.3) + LS(66, 210, '표층 염분', { size: 11 }) + line(140, 206, 168, 206, { w: 2.4, dash: '7 4' }) + rect(151, 203, 6, 6, '#fff', `stroke="${INK}" stroke-width="1.6"`) + LS(174, 210, '증발량 − 강수량', { size: 11 });
  return svg(300, 216, o);
};

// 4. 북태평양에서 떠다닌 장난감
const mk4 = () => {
  let o = shape('M4 4H66Q74 26 56 40Q46 50 58 62Q50 76 36 80Q40 100 24 110L24 140H4Z', '#d9d4c8', 1.4);
  o += shape('M296 4H214Q236 24 244 46Q252 72 268 90Q274 114 296 122Z', '#d9d4c8', 1.4);
  o += L(24, 30, '아시아', { size: 11 }) + L(272, 24, '북아메리카', { size: 11 }) + L(150, 82, '북태평양', { size: 12, w: 800, fill: SOFT });
  for (const [y, t] of [[40, '45°N'], [116, '15°N']]) o += line(64, y, 232, y, { w: 0.7, dash: '3 4', c: SOFT }) + L(150, y - 4, t, { size: 10.5, w: 600, fill: SOFT });
  for (const [n, d, x, y, tx, ty] of [['P', '0일', 76, 52, 76, 72], ['Q', '600일', 232, 46, 214, 62], ['R', '850일', 236, 106, 214, 124], ['S', '1300일', 70, 116, 84, 136]])
    o += dot(x, y, 4.5) + L(tx, ty, `${n} (${d})`, { size: 11.5, w: 800 });
  return svg(300, 144, o);
};

export const FIG = { mk1, mk2, mk3, mk4 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T01', 'figure', 3, 'core'],
      q: `그림은 수권을 해수와 담수로 나눈 비율과, 담수를 A~C로 나눈 비율을 나타낸 것이다. A~C는 빙하, 지하수, 강과 호수의 물 가운데 하나이다. ${Q}`,
      fig: 'mk1',
      bogi: ['A는 빙하이다.', 'B는 강과 호수의 물이 부족할 때 퍼 올려 쓸 수 있다.', 'C는 수권 전체의 1 %보다 많다.'],
      choices: SET_A, a: 2, wide: true,
      why: '담수는 빙하가 가장 많고(A), 다음이 지하수(B), 강과 호수의 물(C)이 가장 적다. 지하수는 땅속에 있어 필요할 때 퍼 올려 쓴다.',
      wrong: ['ㄷ. C는 담수 2.53 %의 0.4 %이므로 수권 전체의 약 0.01 %이다.'] },

    { ix: ['T03', 'graph', 3, 'core'],
      q: `그림은 위도가 서로 다른 세 해역 A~C의 깊이에 따른 수온을 나타낸 것이다. A~C는 저위도, 중위도, 고위도 해역 가운데 하나이다. ${Q}`,
      fig: 'mk2',
      bogi: ['A는 C보다 저위도에 있는 해역이다.', 'B 해역은 A 해역보다 바람이 세게 분다.', 'C 해역은 수온 약층이 뚜렷하지 않다.'],
      choices: SET_B, a: 4, wide: true,
      why: '표층 수온이 높은 A가 저위도, 낮은 C가 고위도, B가 중위도 해역이다. 바람이 셀수록 잘 섞여 혼합층이 두꺼운데 B의 혼합층이 A보다 두껍다. C는 표층과 깊은 곳의 수온 차가 거의 없다.',
      wrong: [] },

    { ix: ['T06', 'table', 3, 'core'],
      q: `표는 두 바다 (가), (나)의 해수를 떠서 모두 증발시켜 얻은 염류의 질량을 나타낸 것이다. 두 해수에 녹아 있는 염류의 비율은 같다. ${Q}`,
      table: T(['해수', '해수의 질량(g)', '전체 염류(g)', '염화 나트륨(g)'], ['(가)', '500', '17.5', '13.6'], ['(나)', '200', '6.4', '㉠']),
      bogi: ['(가)의 염분은 35 psu이다.', '(나)의 염분은 (가)보다 높다.', '㉠은 5.0보다 작다.'],
      choices: SET_B, a: 2, wide: true,
      why: '염분은 해수 1 kg에 녹은 염류의 g수이므로 (가)는 17.5 × 2 = 35 psu, (나)는 6.4 × 5 = 32 psu이다. 염류의 비율이 같으므로 ㉠ = 6.4 × [[13.6/17.5]] ≒ 4.97 g이다.',
      wrong: ['ㄴ. (나)는 32 psu로 (가)보다 낮다.'] },

    { ix: ['T07', 'graph', 4, 'core'],
      q: `그림은 어느 대양의 위도에 따른 (증발량 − 강수량)과 표층 염분을 나타낸 것이다. ${Q}`,
      fig: 'mk3',
      bogi: ['위도 20° 부근에서 염분이 가장 높은 것은 강수량이 증발량보다 많기 때문이다.', '적도 해역은 강수량이 증발량보다 많다.', '(증발량 − 강수량)이 같은 두 해역은 표층 염분도 같다.'],
      choices: SET_B, a: 1, wide: true,
      why: '적도 해역은 (증발량 − 강수량)이 음수이므로 강수량이 더 많고, 염분이 낮다.',
      wrong: ['ㄱ. 20° 부근은 (증발량 − 강수량)이 가장 크다. 증발량이 훨씬 많아 염분이 높다.', 'ㄷ. 위도 10°와 40°는 (증발량 − 강수량)이 0으로 같지만 염분은 35.0 psu와 34.6 psu로 다르다.'] },

    { ix: ['T09', 'figure', 4, 'core'],
      q: `그림은 P에서 바다에 빠진 장난감이 북태평양의 표층 해류를 따라 떠다니다가 Q, R, S에서 발견된 곳과, 빠진 날부터 걸린 시간을 나타낸 것이다. 장난감이 P에서 Q까지 움직인 거리는 9000 km이다. ${Q}`,
      fig: 'mk4',
      bogi: ['장난감은 북태평양에서 시계 반대 방향으로 돌았다.', 'P에서 Q까지의 평균 속력은 하루에 15 km이다.', 'Q에서 R까지 장난감을 옮긴 해류는 한류이다.'],
      choices: SET_A, a: 3, wide: true,
      why: 'P → Q(북태평양 해류) → R(캘리포니아 해류) → S(북적도 해류)의 순서이므로 시계 방향이다. 평균 속력은 9000 km ÷ 600일 = 15 km/일이고, 캘리포니아 해류는 고위도에서 저위도로 흐르는 한류이다.',
      wrong: ['ㄱ. 북반구의 아열대 순환은 시계 방향이다.'] },

    { ix: ['T08', 'table', 5, 'core'],
      q: `표는 황해와 동해에서 2월과 8월에 각각 뜬 표층 해수 (가)~(라)를 순서 없이 나타낸 것이다. 황해는 동해보다 수심이 얕아 계절에 따른 수온 차가 크고, 육지의 강물이 흘러들어 염분이 낮다. 네 해수에 녹아 있는 염류의 비율은 같다. ${Q}`,
      table: T(['해수', '수온(℃)', '염분(psu)'], ['(가)', '5.2', '32.4'], ['(나)', '10.5', '34.1'], ['(다)', '25.3', '30.6'], ['(라)', '23.8', '32.9']),
      bogi: ['(가)와 (다)는 황해의 해수이다.', '(다)의 염분이 (가)보다 낮은 까닭은 8월에 증발량이 강수량보다 많기 때문이다.', '(가)~(라)를 1 kg씩 모두 섞은 해수의 염분은 (라)보다 높다.'],
      choices: SET_A, a: 0, wide: true,
      why: '수온 차가 크고 염분이 낮은 (가)와 (다)가 황해(5.2 ℃는 2월, 25.3 ℃는 8월), (나)와 (라)가 동해이다. 네 해수를 1 kg씩 섞으면 염류는 (32.4 + 34.1 + 30.6 + 32.9) = 130.0 g이므로 염분은 32.5 psu이다.',
      wrong: ['ㄴ. 8월에는 비가 많이 와서 강물이 늘어 염분이 낮아진다.', 'ㄷ. 섞은 해수의 염분은 32.5 psu로 (라) 32.9 psu보다 낮다.'] },
  ],
};
