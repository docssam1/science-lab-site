// m22-u04 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 6개월 간격으로 찍은 두 사진
const mk1 = () => {
  let o = '';
  const sky = (x0, name, p, q) => {
    const W = 13, X = c => x0 + c * W, Y = r => 8 + r * W;
    let s = rect(x0, 8, 10 * W, 7 * W, '#fff');
    for (let c = 1; c < 10; c++) s += line(X(c), Y(0), X(c), Y(7), { c: GRID, w: 0.8 });
    for (let r = 1; r < 7; r++) s += line(x0, Y(r), X(10), Y(r), { c: GRID, w: 0.8 });
    for (const [c, r] of [[1, 6], [4, 1], [8, 2], [9, 6], [7, 4], [1, 4]]) s += dot(X(c), Y(r), 2);
    for (const [[c, r], k] of [[p, 'P'], [q, 'Q']]) s += circ(X(c), Y(r), 4.6, INK) + L(X(c), Y(r) - 8, k, { size: 12.5 });
    return s + L(X(5), 114, name, { size: 11.5 });
  };
  o += sky(10, '처음', [2, 2], [3, 5]) + sky(160, '6개월 뒤', [6, 2], [5, 5]);
  return svg(300, 120, o);
};

// 3. 거리에 따른 별의 밝기
const mk3 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 260, y1: 140, xb: 11, yb: 1.1, xt: [1, 2, 4, 6, 8, 10], yt: [0.25, 0.5, 0.75, 1], xname: '거리(상댓값)', yname: '밝기(상댓값)' });
  const c = []; for (let d = 1; d <= 10.5; d += 0.25) c.push([d, 1 / d / d]);
  let o = G.g + path(G.pts(c), { c: RED, w: 2.4 }) + [1, 2, 10].map(d => dot(G.X(d), G.Y(1 / d / d), 3.8)).join('');
  return svg(300, 172, o);
};

// 4. 별의 색과 절대 등급
const mk4 = () => {
  const x0 = 44, x1 = 286, y0 = 16, y1 = 142, X = i => x0 + 30 + i * 60, Y = m => y0 + (m + 8) / 20 * (y1 - y0);
  let o = '';
  for (const m of [-5, 0, 5, 10]) o += line(x0, Y(m), x1, Y(m), { c: GRID, w: 0.8 }) + LE(x0 - 6, Y(m) + 4, String(m).replace('-', '−'), { size: 11, w: 600 });
  o += line(x0, y0, x0, y1, { w: 1.3 }) + line(x0, y1, x1, y1, { w: 1.3 }) + LS(2, 11, '절대 등급', { size: 11 });
  ['파란색', '흰색', '노란색', '붉은색'].forEach((n, i) => { o += L(X(i), y1 + 15, n, { size: 11 }); });
  o += LE(x1, y1 + 30, '별의 색', { size: 11 });
  for (const [i, m, k] of [[0, -4, 'A'], [3, -5, 'B'], [3, 10, 'C'], [2, 5, 'D']]) o += dot(X(i), Y(m), 5) + LS(X(i) + 9, Y(m) + 4, k, { size: 13 });
  return svg(300, 176, o);
};

// 5. 은하까지의 거리와 멀어지는 속력
const mk5 = () => {
  const G = graph({ x0: 44, y0: 30, x1: 260, y1: 150, xb: 6, yb: 12000, xt: [1, 2, 3, 4, 5], yt: [2000, 4000, 6000, 8000, 10000], xname: '은하까지의 거리(억 광년)', yname: '멀어지는 속력(km/s)' });
  const p = [[1, 2200], [2, 4300], [3, 6500], [4, 8600], [5, 10800]];
  let o = G.g + line(G.X(0), G.Y(0), G.X(5.3), G.Y(5.3 * 2150), { c: RED, w: 2 }) + p.map(([x, y]) => dot(G.X(x), G.Y(y), 3.8)).join('');
  return svg(300, 182, o);
};

// 6. 별과 성운과 지구의 위치
const mk6 = () => {
  let o = '';
  const cloud = (x, y) => `<path d="M${x - 24} ${y + 6}C${x - 34} ${y - 8} ${x - 18} ${y - 22} ${x - 6} ${y - 15}C${x + 2} ${y - 28} ${x + 26} ${y - 20} ${x + 21} ${y - 6}C${x + 36} ${y} ${x + 26} ${y + 20} ${x + 9} ${y + 15}C${x} ${y + 26} ${x - 26} ${y + 20} ${x - 24} ${y + 6}Z" fill="#e4ded0" stroke="${INK}" stroke-width="1.2"/>`;
  const star = (x, y, r = 8) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * 0.42 : r; return r1(x + d * Math.cos(a)) + ' ' + r1(y + d * Math.sin(a)); }).join('L')}Z" fill="${INK}"/>`;
  const earth = (x, y) => circ(x, y, 9, '#fff') + L(x, y + 23, '지구', { size: 11 });
  // (가) 뒤의 별빛을 가림(암흑), (나) 성운 속의 뜨거운 별(방출), (다) 옆의 별빛을 반사
  o += cloud(52, 52) + star(52, 9, 8) + arr(52, 17, 52, 31, { w: 1.5 }) + earth(52, 118) + line(52, 76, 52, 106, { w: 1.3, dash: '4 3' });
  o += cloud(150, 46) + star(150, 46, 9) + arr(150, 74, 150, 106, { w: 1.5 }) + earth(150, 118);
  o += cloud(252, 46) + star(212, 30, 8) + arr(220, 33, 232, 39, { w: 1.5 }) + arr(250, 68, 248, 106, { w: 1.5 }) + earth(248, 118);
  o += L(52, 154, '(가)', { size: 12.5 }) + L(150, 154, '(나)', { size: 12.5 }) + L(248, 154, '(다)', { size: 12.5 });
  return svg(300, 160, o);
};

export const FIG = { mk1, mk3, mk4, mk5, mk6 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T01', 'figure', 3, 'core'], q: '그림은 지구에서 6개월 간격으로 같은 밤하늘을 찍은 것이다. 별 P, Q는 위치가 달라졌고, 아주 먼 배경 별은 그대로이다. 모눈 한 칸은 0.1″이다. ' + Q, fig: 'mk1',
      bogi: ['P의 연주 시차는 Q의 2배이다.', 'P의 연주 시차는 0.2″이다.', '지구에서의 거리는 P가 Q보다 멀다.'],
      choices: ['ㄱ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: '6개월 동안 P는 4칸(0.4″), Q는 2칸(0.2″) 움직였다. 연주 시차는 그 절반이므로 P는 0.2″, Q는 0.1″이다.',
      wrong: ['ㄷ. 연주 시차가 클수록 가까운 별이므로 P가 Q보다 가깝다.'], wide: true },
    { ix: ['T03', 'table', 3, 'core'], q: '표는 별 A~D의 겉보기 등급과 절대 등급이다. ' + Q,
      table: T(['별', 'A', 'B', 'C', 'D'], ['겉보기 등급', '−1.5', '2.0', '0.0', '3.0'], ['절대 등급', '1.4', '−3.6', '0.6', '3.0']),
      bogi: ['맨눈으로 볼 때 가장 밝게 보이는 별은 A이다.', '같은 거리에 두었을 때 가장 밝게 보이는 별은 B이다.', '지구로부터의 거리가 10 pc(32.6광년)보다 가까운 별은 A와 C이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4,
      why: '겉보기 등급이 가장 작은 A가 가장 밝게 보이고, 절대 등급이 가장 작은 B가 실제로 가장 밝다. 겉보기 등급이 절대 등급보다 작은 A, C는 10 pc보다 가깝다.',
      wrong: [], wide: true },
    { ix: ['T04', 'graph', 5, 'core'], q: '그림은 어떤 별의 밝기를 거리에 따라 나타낸 것이다. 표의 두 별 X, Y는 절대 등급이 같고, X는 지구에서 10 pc(32.6광년) 떨어져 있다. (단, 5등급 차이는 밝기 100배 차이이다.) ' + Q, fig: 'mk3',
      table: T(['별', 'X', 'Y'], ['겉보기 등급', '2.0', '7.0']),
      bogi: ['지구에서 본 Y의 밝기는 X의 [[1/100]]이다.', '지구에서 Y까지의 거리는 100 pc이다.', 'Y를 10 pc의 거리로 옮기면 겉보기 등급은 12.0이 된다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 3,
      why: 'Y는 X보다 5등급 크므로 밝기가 [[1/100]]이다. 밝기는 거리의 제곱에 반비례하므로 Y는 X보다 10배 먼 100 pc에 있다.',
      wrong: ['ㄷ. X는 10 pc에 있으므로 절대 등급이 2.0이고, Y의 절대 등급도 2.0이다. 10 pc로 옮기면 겉보기 등급은 2.0이 된다.'], wide: true },
    { ix: ['T05', 'figure', 4, 'core'], q: '그림은 별 A~D의 색과 절대 등급을 나타낸 것이다. ' + Q, fig: 'mk4',
      bogi: ['표면 온도는 A가 B보다 높다.', 'B와 C는 절대 등급이 다르므로 표면 온도도 크게 다르다.', 'B와 C를 같은 거리에 두면 B가 C보다 밝게 보인다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: '파란색 별이 붉은색 별보다 표면 온도가 높다. 절대 등급이 작은 B가 C보다 실제로 밝다.',
      wrong: ['ㄴ. B와 C는 색이 같으므로 표면 온도가 비슷하다. 절대 등급은 별의 실제 밝기를 나타낸다.'], wide: true },
    { ix: ['T09', 'graph', 3, 'core'], q: '그림은 우리은하에서 관측한 외부 은하까지의 거리와 그 은하가 멀어지는 속력이다. ' + Q, fig: 'mk5',
      bogi: ['멀리 있는 은하일수록 더 빠르게 멀어진다.', '모든 은하가 우리은하에서 멀어지므로 우리은하는 우주의 중심이다.', '과거에는 은하들 사이의 거리가 지금보다 가까웠다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ'], a: 4,
      why: '그래프에서 거리가 멀수록 속력이 크다. 우주가 팽창하고 있으므로 과거에는 은하들이 더 가까이 있었다.',
      wrong: ['ㄴ. 팽창하는 우주에서는 어느 은하에서 보아도 다른 은하들이 멀어지므로 특정한 중심은 없다.'], wide: true },
    { ix: ['T08', 'figure', 4, 'core'], q: '그림은 성운 (가)~(다)와 별, 지구가 놓인 모습이다. (가)~(다)는 방출 성운, 반사 성운, 암흑 성운을 순서 없이 나타낸 것이며, (나)의 성운 속 별은 매우 뜨겁다. ' + Q, fig: 'mk6',
      bogi: ['(나)는 방출 성운이다.', '(다)는 성간 물질이 뒤에서 오는 별빛을 가려 어둡게 보인다.', '(가)는 성간 물질이 주위의 별빛을 반사하여 밝게 보인다.'],
      choices: ['ㄱ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 0,
      why: '(나)처럼 뜨거운 별에서 에너지를 받은 기체가 스스로 빛을 내는 것은 방출 성운이다. 별빛이 뒤에서 가려지는 (가)는 암흑 성운, 옆의 별빛이 반사되는 (다)는 반사 성운이다.',
      wrong: ['ㄴ. (다)는 성간 물질이 주위의 별빛을 반사하여 밝게 보인다.', 'ㄷ. (가)는 성간 물질이 뒤에서 오는 별빛을 가려 어둡게 보인다.'], wide: true },
  ],
};
