// m32-u02 수능형 문제(생식과 유전). 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 한 변이 1, 2, 3 cm인 우무 조각
const mk1 = () => {
  const s = 30, d = s * 0.3;
  let o = '';
  [1, 2, 3].forEach((n, i) => {
    const x = [14, 84, 188][i], a = n * s, y = 100 - a;
    o += box(x, y, a, a, '#bdb19a', 1.6) + rect(x + d, y + d, a - 2 * d, a - 2 * d, '#fff', `stroke="${INK}" stroke-width="1"`);
    o += L(x + a / 2, 116, `${n} cm`, { size: 11.5 });
  });
  o += box(14, 128, 12, 12, '#bdb19a', 1) + LS(31, 138, '색이 든 부분', { size: 11 }) + box(128, 128, 12, 12, '#fff', 1) + LS(145, 138, '색이 안 든 부분', { size: 11 });
  return svg(300, 144, o);
};

// 2. 분열 중인 세포 (2n = 4)
const mk2 = () => {
  const chr = (x, y, len, fill, double = true) => {
    const one = dx => `<rect x="${x + dx}" y="${y - len / 2}" width="5" height="${len}" rx="2.5" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`;
    return double ? one(-5.5) + one(0.5) + circ(x, y, 2.2, INK) : one(-2.5) + circ(x, y, 2.2, INK);
  };
  // 옆으로 누운 염색체(적도판을 옆에서 본 모습)
  const lie = (x, y, len, fill) => `<rect x="${x - len / 2}" y="${y - 5.5}" width="${len}" height="5" rx="2.5" fill="${fill}" stroke="${INK}" stroke-width="1.2"/><rect x="${x - len / 2}" y="${y + 0.5}" width="${len}" height="5" rx="2.5" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>` + circ(x, y, 2.2, INK);
  const cell = cx => `<circle cx="${cx}" cy="66" r="46" fill="#fbf8f0" stroke="${INK}" stroke-width="1.8"/>` + dot(cx, 24, 3) + dot(cx, 108, 3);
  let o = cell(50) + cell(150) + cell(250);
  const D = '#6b6150', W = '#fff';
  // (가) 네 염색체가 한 줄
  for (const [x, len, f] of [[20, 26, D], [40, 26, W], [60, 14, D], [80, 14, W]]) { o += line(50, 24, x, 66, { w: 0.7, c: SOFT }) + line(50, 108, x, 66, { w: 0.7, c: SOFT }) + chr(x, 66, len, f); }
  // (나) 2가 염색체 2개가 적도에 배열
  for (const [x, len] of [[132, 22], [170, 14]]) { o += line(150, 24, x, 57, { w: 0.7, c: SOFT }) + line(150, 108, x, 75, { w: 0.7, c: SOFT }) + lie(x, 57, len, D) + lie(x, 75, len, W); }
  // (다) 염색체 2개가 한 줄
  for (const [x, len, f] of [[232, 26, W], [268, 14, D]]) { o += line(250, 24, x, 66, { w: 0.7, c: SOFT }) + line(250, 108, x, 66, { w: 0.7, c: SOFT }) + chr(x, 66, len, f); }
  o += L(50, 130, '(가)', { size: 12 }) + L(150, 130, '(나)', { size: 12 }) + L(250, 130, '(다)', { size: 12 });
  return svg(300, 136, o);
};

// 3. 세포 1개당 DNA 상대량
const mk3 = () => {
  const G = graph({ x0: 34, y0: 28, x1: 280, y1: 132, xa: 0, xb: 12, ya: 0, yb: 4.6, yt: nums([1, 2, 4]), yname: 'DNA 상대량', xname: '시간' });
  const P = [[0, 2], [2, 2], [4, 4], [7, 4], [7, 2], [10, 2], [10, 1], [12, 1]];
  let o = G.g + path(P.map(([x, y]) => [G.X(x), G.Y(y)]), { w: 2.6 });
  for (const x of [2, 4]) o += line(G.X(x), 132, G.X(x), G.Y(4.4), { w: 0.9, dash: '3 2' });
  o += L(G.X(3), G.Y(0.3), 'Ⅰ', { size: 12, w: 800 }) + L(G.X(5.5), G.Y(4) - 6, '(가)', { size: 12, w: 800 }) + L(G.X(8.5), G.Y(2) - 6, '(나)', { size: 12, w: 800 }) + L(G.X(11), G.Y(1) - 6, '(다)', { size: 12, w: 800 });
  return svg(300, 166, o);
};

// 5, 6. 가계도
const sq = (x, y, f) => box(x - 10, y - 10, 20, 20, f ? '#4a4336' : '#fff', 1.6);
const ci = (x, y, f) => ring(x, y, 10.5, f ? '#4a4336' : '#fff', 1.6);
const couple = (x1, x2, y) => line(x1 + 10, y, x2 - 10, y, { w: 1.4 });
const kids = (mx, y, xs, cy) => line(mx, y, mx, cy - 24, { w: 1.4 }) + line(Math.min(mx, ...xs), cy - 24, Math.max(mx, ...xs), cy - 24, { w: 1.4 }) + xs.map(x => line(x, cy - 24, x, cy - 10, { w: 1.4 })).join('');
const num = (x, y, t) => L(x, y + 25, t, { size: 11.5 });

const mk4 = () => {
  let o = '';
  o += couple(70, 140, 24) + kids(105, 24, [80, 150], 82) + sq(70, 24) + ci(140, 24) + num(70, 24, '1') + num(140, 24, '2');
  o += ci(80, 82, 1) + sq(150, 82) + ci(220, 82, 1) + couple(150, 220, 82) + num(80, 82, '3') + num(150, 82, '4') + num(220, 82, '5');
  o += kids(185, 82, [155, 215], 140) + sq(155, 140, 1) + ci(215, 140) + num(155, 140, '6') + num(215, 140, '7');
  o += sq(250, 16) + LS(264, 20, '정상', { size: 11 }) + sq(250, 40, 1) + LS(264, 44, '유전병', { size: 11 }) + L(264, 64, '□ 남 ○ 여', { size: 11 });
  return svg(300, 170, o);
};

const mk5 = () => {
  let o = '';
  const t = (x, y, n, type) => L(x, y + 25, type ? `${n} (${type})` : n, { size: 11.5 });
  o += couple(60, 130, 24) + kids(95, 24, [60, 130], 82) + sq(60, 24) + ci(130, 24) + t(60, 24, '1', 'A형') + t(130, 24, '2', 'B형');
  o += ci(60, 82) + sq(130, 82) + ci(210, 82) + couple(130, 210, 82) + t(60, 82, '3', 'O형') + t(130, 82, '4', 'AB형') + t(210, 82, '5', 'B형');
  o += kids(170, 82, [140, 205], 140) + sq(140, 140) + ci(205, 140) + t(140, 140, '6', 'A형') + t(205, 140, '7', 'B형');
  o += L(262, 24, '□ 남 ○ 여', { size: 11 });
  return svg(300, 170, o);
};

export const FIG = { mk1, mk2, mk3, mk4, mk5 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T01', 'figure', 3, 'core'],
      q: `다음은 세포의 크기와 물질 교환의 관계를 알아보는 탐구이다. 한 변이 1, 2, 3 cm인 정육면체 우무 조각을 색소 용액에 같은 시간 동안 담갔다가 가운데를 잘랐더니, 그림과 같이 겉에서부터 3 mm까지 색이 들었다. ${Q}`,
      fig: 'mk1',
      bogi: ['조각이 클수록 부피에 대한 표면적의 비가 작다.', '색이 안 든 부분이 차지하는 부피의 비율은 3 cm 조각이 1 cm 조각보다 크다.', '세포는 크기가 클수록 물질 교환에 유리하다.'],
      choices: SET_A, a: 2, wide: true,
      why: '표면적 ÷ 부피는 1 cm 6, 2 cm 3, 3 cm 2로 작아진다. 색이 안 든 부분은 한 변이 0.4 cm와 2.4 cm인 정육면체이므로 비율이 약 6 %와 51 %이다.',
      wrong: ['ㄷ. 세포가 클수록 부피에 대한 표면적의 비가 작아 가운데까지 물질이 전달되기 어렵다.'] },

    { ix: ['T06', 'figure', 3, 'core'],
      q: `그림은 염색체 수가 2n = 4인 어느 생물에서 분열 중인 세포 (가)~(다)를 나타낸 것이다. (가)~(다)는 체세포분열 중기, 감수 1분열 중기, 감수 2분열 중기의 세포 가운데 하나이다. ${Q}`,
      fig: 'mk2',
      bogi: ['(가)는 체세포분열 중기의 세포이다.', '(나)의 다음 단계에서 염색 분체가 갈라진다.', '(다)가 분열을 마치면 딸세포 1개의 염색체는 2개이다.'],
      choices: SET_C, a: 3, wide: true,
      why: '(가)는 염색체 4개가 한 줄로 늘어선 체세포분열 중기, (나)는 2가 염색체가 있는 감수 1분열 중기, (다)는 염색체 2개가 늘어선 감수 2분열 중기이다.',
      wrong: ['ㄴ. 감수 1분열에서는 상동 염색체가 갈라진다.'] },

    { ix: ['T05', 'graph', 4, 'core'],
      q: `그림은 어느 동물에서 생식세포가 만들어질 때, 세포 1개당 DNA 상대량의 변화를 나타낸 것이다. ${Q}`,
      fig: 'mk3',
      bogi: ['구간 Ⅰ에서 DNA가 복제된다.', '(가)에서 (나)로 될 때 상동 염색체가 분리된다.', '(나)에서 (다)로 될 때 세포 1개의 염색체 수는 변하지 않는다.'],
      choices: SET_A, a: 4, wide: true,
      why: 'DNA는 감수분열 전에 한 번 복제되고 두 번 나뉜다. 감수 1분열에서는 상동 염색체가 분리되어 염색체 수가 절반이 되고, 감수 2분열에서는 염색 분체가 분리되어 염색체 수가 그대로이다.',
      wrong: [] },

    { ix: ['T09', 'table', 3, 'core'],
      q: `표는 완두의 씨 색깔 유전을 알아보는 세 교배의 결과이다. (가)와 (나)는 씨가 황색인 서로 다른 완두이고, 씨 색깔은 한 쌍의 대립유전자 Y와 y로 결정된다. Y는 y에 대해 우성이다. ${Q}`,
      table: T(['교배', '어버이', '황색 씨(개)', '녹색 씨(개)'], ['1', '황색의 자가 수분', '301', '99'], ['2', '(가) × 녹색', '148', '152'], ['3', '(나) × 녹색', '200', '0']),
      bogi: ['교배 1의 어버이는 유전자형이 Yy이다.', '(가)의 유전자형은 Yy이다.', '(나)를 자가 수분하면 녹색 씨가 생긴다.'],
      choices: SET_C, a: 2, wide: true,
      why: '교배 1은 황색 : 녹색 = 3 : 1이므로 어버이가 Yy이다. 녹색(yy)과 교배하여 1 : 1로 나온 (가)는 Yy, 모두 황색인 (나)는 YY이다.',
      wrong: ['ㄷ. (나)는 YY이므로 자가 수분하면 황색 씨만 생긴다.'] },

    { ix: ['T13', 'figure', 4, 'core'],
      q: `그림은 어느 유전병에 대한 가계도이다. 이 유전병은 상염색체에 있는 한 쌍의 대립유전자로 결정된다. ${Q}`,
      fig: 'mk4',
      bogi: ['이 유전병은 우성으로 유전된다.', '1, 2, 4는 모두 유전병 대립유전자를 가지고 있다.', '7은 유전병 대립유전자를 가지고 있지 않다.'],
      choices: SET_B, a: 1, wide: true,
      why: '정상인 1, 2 사이에서 유전병인 딸 3이 태어났으므로 열성 유전병이고 1, 2는 잡종이다. 4의 아들 6이 유전병이므로 4도 대립유전자를 가진다.',
      wrong: ['ㄱ. 열성으로 유전된다.', 'ㄷ. 7은 어머니 5가 유전병이므로 유전병 대립유전자를 하나 가지고 있다.'] },

    { ix: ['T14', 'figure', 5, 'core'],
      q: `그림은 어느 집안의 ABO식 혈액형 가계도이다. ${Q}`,
      fig: 'mk5',
      bogi: ['1과 2는 모두 유전자형이 잡종이다.', '5는 유전자형이 BB이다.', '4와 5 사이에서 아이가 태어날 때, 이 아이가 B형일 확률은 [[3/4]]이다.'],
      choices: SET_A, a: 0, wide: true,
      why: '3이 O형(OO)이므로 1은 AO, 2는 BO이다. 4는 AB, 6이 A형이므로 5는 B유전자와 O유전자를 가진 BO이다. AB × BO의 자손은 AB, AO, BB, BO이므로 B형은 [[2/4]] = [[1/2]]이다.',
      wrong: ['ㄴ. 6은 4에게서 A를 받고 5에게서 O를 받았으므로 5는 BO이다.', 'ㄷ. B형일 확률은 [[1/2]]이다.'] },
  ],
};
