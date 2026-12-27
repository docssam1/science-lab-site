// m31-u04 수능형 문제(운동과 에너지). 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 시간-이동 거리
const mk1 = () => {
  const G = graph({ x0: 34, y0: 28, x1: 270, y1: 148, xa: 0, xb: 10, ya: 0, yb: 44, xt: nums([0, 2, 4, 6, 8, 10]), yt: nums([0, 8, 16, 24, 32, 40]), xname: '시간(초)', yname: '이동 거리(m)' });
  let o = G.g + line(G.X(0), G.Y(36), G.X(10), G.Y(36), { c: GRID, w: 0.8, dash: '3 3' }) + line(31, G.Y(36), 34, G.Y(36), { w: 1 }) + LE(28, G.Y(36) + 3, '36', { size: 11, w: 600 });
  o += path([[G.X(0), G.Y(0)], [G.X(10), G.Y(40)]], { w: 2.4 }) + path([[0, 0], [4, 24], [6, 24], [10, 36]].map(([x, y]) => [G.X(x), G.Y(y)]), { w: 2.4, dash: '7 4' });
  o += L(G.X(10) + 14, G.Y(40) + 2, 'A', { size: 13, w: 800 }) + L(G.X(10) + 14, G.Y(36) + 10, 'B', { size: 13, w: 800 });
  return svg(300, 182, o);
};

// 2. 자유 낙하 다중 섬광 사진
const mk2 = () => {
  const s = [0, 4.9, 19.6, 44.1, 78.4], Y = d => 14 + d * 2.25;
  let o = line(70, 8, 70, 198, { w: 1.4 });
  for (let d = 0; d <= 80; d += 10) o += line(64, Y(d), 70, Y(d), { w: 1 }) + LE(60, Y(d) + 4, String(d), { size: 10.5, w: 600 });
  o += LE(60, 209, '(cm)', { size: 10.5 });
  s.forEach((d, i) => { o += line(70, Y(d), 112, Y(d), { w: 0.8, dash: '3 2', c: SOFT }) + circ(120, Y(d), 4.8, '#6b6150', `stroke="${INK}" stroke-width="1.4"`) + LS(138, Y(d) + 4, `${(i / 10).toFixed(1)}초`, { size: 11.5 }) + LE(236, Y(d) + 4, `${d} cm`, { size: 11.5 }); });
  return svg(300, 214, o);
};

// 3. 상자를 들어 선반으로 옮기기
const mk3 = () => {
  let o = line(8, 132, 292, 132, { w: 1.8 });
  for (let x = 16; x < 292; x += 14) o += line(x, 132, x - 7, 140, { w: 0.8, c: SOFT });
  o += box(206, 62, 84, 8, FILL) + line(282, 70, 282, 132, { w: 2 });
  const bx = (x, y, t, dash = '') => rect(x, y, 34, 26, '#fff', `stroke="${INK}" stroke-width="1.6"${dash ? ' stroke-dasharray="4 3"' : ''}`) + L(x + 17, y + 18, t, { size: 13, w: 800 });
  o += bx(70, 106, 'A', 1) + bx(70, 36, 'B', 1) + bx(230, 36, 'C');
  o += arr(87, 104, 87, 66, { w: 2.2 }) + arr(108, 49, 226, 49, { w: 2.2 });
  o += arr(50, 132, 50, 62, { both: true, w: 1.1 }) + line(44, 62, 70, 62, { w: 0.9, dash: '3 2' }) + LE(46, 100, '1.5 m', { size: 11.5 });
  o += arr(87, 22, 247, 22, { both: true, w: 1.1 }) + L(167, 17, '2 m', { size: 11.5 });
  o += L(87, 156, '상자의 질량 5 kg', { size: 11.5 });
  return svg(300, 164, o);
};

// 4. 수레와 나무 도막
const mk4 = () => {
  let o = line(8, 62, 292, 62, { w: 1.8 });
  o += box(40, 32, 56, 20, '#fff', 1.6, 3) + ring(53, 55, 7, '#d9d4c8') + ring(83, 55, 7, '#d9d4c8') + arr(100, 42, 142, 42, { w: 2.2 }) + L(68, 22, '수레', { size: 11.5 });
  o += box(160, 38, 34, 24, '#d9d4c8') + rect(236, 38, 34, 24, 'none', `stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 3"`) + L(177, 30, '나무 도막', { size: 11.5 });
  o += arr(194, 78, 270, 78, { both: true, w: 1.1 }) + line(194, 64, 194, 84, { w: 0.8 }) + line(270, 64, 270, 84, { w: 0.8 }) + L(232, 94, '밀린 거리', { size: 11.5 });
  return svg(300, 100, o);
};

// 5. 롤러코스터
const mk5 = () => {
  const Y = h => 140 - h * 11;
  let o = line(8, 140, 292, 140, { w: 1.2 });
  o += shape(`M24 ${Y(10)}C60 ${Y(10)} 62 ${Y(0)} 100 ${Y(0)}C134 ${Y(0)} 140 ${Y(6)} 168 ${Y(6)}C196 ${Y(6)} 204 ${Y(2)} 232 ${Y(2)}C252 ${Y(2)} 262 ${Y(3)} 284 ${Y(3)}`, 'none', 2.6);
  for (const [n, x, h] of [['A', 24, 10], ['B', 100, 0], ['C', 168, 6], ['D', 232, 2]]) {
    o += dot(x, Y(h), 3.6) + L(x, Y(h) - 8, n, { size: 13, w: 800 });
    if (h) o += line(x, Y(h), x, 140, { w: 0.8, dash: '3 2', c: SOFT }) + LS(x + 4, (Y(h) + 140) / 2 + 4, `${h} m`, { size: 11 });
  }
  return svg(300, 148, o);
};

// 6. 높이에 따른 운동 에너지
const mk6 = () => {
  const G = graph({ x0: 34, y0: 28, x1: 272, y1: 132, xa: 0, xb: 10.8, ya: 0, yb: 54, xt: nums([0, 2.5, 5, 7.5, 10]), yt: nums([0, 12.25, 24.5, 36.75, 49]), xname: '높이(m)', yname: '운동 에너지(J)', nx: 2 });
  const o = G.g + path([[G.X(0), G.Y(49)], [G.X(10), G.Y(0)]], { w: 2.4 }) + dot(G.X(0), G.Y(49), 3.2) + dot(G.X(10), G.Y(0), 3.2);
  return svg(300, 166, o);
};

export const FIG = { mk1, mk2, mk3, mk4, mk5, mk6 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T02', 'graph', 3, 'core'],
      q: `그림은 직선 운동을 하는 물체 A, B의 시간에 따른 이동 거리를 나타낸 것이다. ${Q}`,
      fig: 'mk1',
      bogi: ['A는 속력이 4 m/s인 등속 운동을 한다.', '0초부터 10초까지의 평균 속력은 B가 A보다 작다.', '8초일 때 B는 A보다 앞서 있다.'],
      choices: SET_A, a: 2, wide: true,
      why: 'A는 1초마다 4 m씩 움직인다. 10초 동안의 평균 속력은 A가 40 ÷ 10 = 4 m/s, B가 36 ÷ 10 = 3.6 m/s이다.',
      wrong: ['ㄷ. 8초일 때 A는 32 m, B는 30 m를 이동하였으므로 A가 앞서 있다.'] },

    { ix: ['T05', 'figure', 3, 'core'],
      q: `그림은 공을 가만히 놓아 떨어뜨리면서 0.1초 간격으로 사진을 찍었을 때 공의 위치를 나타낸 것이다. 공기 저항은 무시한다. ${Q}`,
      fig: 'mk2',
      bogi: ['0.3초부터 0.4초까지의 평균 속력은 3.43 m/s이다.', '공의 속력은 1초마다 9.8 m/s씩 커진다.', '질량이 2배인 공을 떨어뜨리면 0.4초 동안 156.8 cm를 떨어진다.'],
      choices: SET_C, a: 2, wide: true,
      why: '0.3~0.4초에 (78.4 − 44.1) = 34.3 cm를 움직였으므로 3.43 m/s이다. 구간 평균 속력이 0.49, 1.47, 2.45, 3.43 m/s로 0.1초마다 0.98 m/s씩 커진다.',
      wrong: ['ㄷ. 자유 낙하는 질량과 관계없이 같이 떨어지므로 0.4초 동안 78.4 cm를 떨어진다.'] },

    { ix: ['T07', 'figure', 3, 'core'],
      q: `그림은 바닥의 A에 있던 상자를 B까지 일정한 속력으로 천천히 들어 올린 뒤, 높이를 바꾸지 않고 C까지 수평으로 옮겨 선반에 놓는 모습을 나타낸 것이다. 중력에 의한 위치 에너지의 기준면은 바닥이고, 상자의 크기는 무시한다. ${Q}`,
      fig: 'mk3',
      bogi: ['A에서 B까지 사람이 상자에 한 일은 73.5 J이다.', 'B에서 C까지 사람이 상자에 한 일은 98 J이다.', 'C에서 상자의 위치 에너지는 73.5 J이다.'],
      choices: SET_C, a: 3, wide: true,
      why: '상자의 무게는 9.8 × 5 = 49 N이다. A → B에서 한 일은 49 × 1.5 = 73.5 J이고, 이 일만큼 위치 에너지가 늘어 C에서도 73.5 J이다.',
      wrong: ['ㄴ. 수평으로 옮길 때는 드는 힘의 방향과 이동 방향이 수직이므로 한 일은 0이다.'] },

    { ix: ['T09', 'table', 4, 'core'],
      q: `그림과 같이 수레를 나무 도막에 충돌시켜 도막이 밀린 거리를 재었고, 표는 그 결과이다. 도막이 밀린 거리는 수레가 도막에 한 일에 비례한다. ${Q}`,
      fig: 'mk4',
      table: T(['실험', '수레의 질량(kg)', '충돌 직전 속력(m/s)', '밀린 거리(cm)'], ['1', '1', '1.0', '2'], ['2', '1', '2.0', '8'], ['3', '2', '1.0', '4'], ['4', '2', '3.0', '㉠']),
      bogi: ['㉠은 36이다.', '질량 1 kg인 수레가 4 m/s로 부딪치면 도막은 16 cm 밀린다.', '수레의 운동 에너지는 속력에 비례한다.'],
      choices: SET_A, a: 0, wide: true,
      why: '실험 1, 3에서 밀린 거리는 질량에 비례하고, 1, 2에서 속력의 제곱에 비례한다. 따라서 ㉠ = 2 × 2 × 3^{2} = 36이다.',
      wrong: ['ㄴ. 2 × 4^{2} = 32 cm이다.', 'ㄷ. 속력이 2배가 되면 밀린 거리가 4배이므로 운동 에너지는 속력의 제곱에 비례한다.'] },

    { ix: ['T13', 'figure', 4, 'core'],
      q: `그림은 A에 가만히 놓은 수레가 레일을 따라 B, C, D를 지나는 모습을 나타낸 것이다. B의 높이를 기준면으로 하며, 마찰과 공기 저항은 무시한다. ${Q}`,
      fig: 'mk5',
      bogi: ['B에서의 속력은 C에서의 2배이다.', 'C에서 위치 에너지와 운동 에너지의 비는 2 : 3이다.', 'D에서의 운동 에너지는 C에서의 2배이다.'],
      choices: SET_A, a: 1, wide: true,
      why: '역학적 에너지가 보존되므로 운동 에너지는 A에서 내려온 높이에 비례한다. B, C, D에서 내려온 높이는 10 m, 4 m, 8 m이므로 D의 운동 에너지는 C의 2배이다.',
      wrong: ['ㄱ. B와 C의 운동 에너지의 비는 10 : 4이다. 속력이 2배라면 4 : 1이어야 한다.', 'ㄴ. C에서 위치 에너지 : 운동 에너지 = 6 : 4 = 3 : 2이다.'] },

    { ix: ['T12', 'graph', 5, 'core'],
      q: `그림은 바닥에서 연직 위로 던진 공의 높이에 따른 운동 에너지를 나타낸 것이다. 바닥을 위치 에너지의 기준면으로 하며, 공기 저항은 무시한다. ${Q}`,
      fig: 'mk6',
      bogi: ['공의 질량은 0.5 kg이다.', '공을 던진 직후의 속력은 14 m/s이다.', '높이 7.5 m에서 공의 속력은 7 m/s이다.'],
      choices: SET_A, a: 4, wide: true,
      why: '던진 직후 운동 에너지 49 J이 높이 10 m에서 모두 위치 에너지가 되므로 9.8 × 질량 × 10 = 49에서 질량은 0.5 kg이다. [[1/2]] × 0.5 × 속력^{2} = 49에서 속력은 14 m/s, 7.5 m에서는 운동 에너지가 12.25 J이므로 7 m/s이다.',
      wrong: [] },
  ],
};
