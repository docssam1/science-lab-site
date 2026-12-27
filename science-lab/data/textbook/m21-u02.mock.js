// m21-u02 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';

// 1. 깊이에 따른 지진파의 속력
const mk1 = () => {
  const G = graph({ x0: 30, y0: 32, x1: 278, y1: 162, xb: 6400, yb: 15, xt: [1000, 2000, 3000, 4000, 5000, 6000], yt: [2, 4, 6, 8, 10, 12, 14], xname: '깊이(km)', yname: '속력(km/s)' });
  let o = G.g;
  for (const d of [2900, 5100]) o += line(G.X(d), G.Y(0), G.X(d), G.Y(15), { c: INK, w: 1.1, dash: '2 3' });
  o += path(G.pts([[0, 6], [60, 8], [700, 10.8], [1500, 12.2], [2900, 13.7]]), { c: RED }) + path(G.pts([[2900, 8.1], [4000, 9.5], [5100, 10.3]]), { c: RED }) + path(G.pts([[5100, 11], [6400, 11.3]]), { c: RED });
  o += path(G.pts([[0, 3.5], [60, 4.5], [700, 6], [1500, 6.6], [2900, 7.3]]), { c: BLU, dash: '7 4' }) + path(G.pts([[5100, 3.5], [6400, 3.7]]), { c: BLU, dash: '7 4' });
  o += L(G.X(1500), G.Y(12.2) - 7, 'P파', { fill: RED }) + L(G.X(1500), G.Y(6.6) - 7, 'S파', { fill: BLU });
  o += L(G.X(1450), G.Y(1.3), 'A', { size: 14 }) + L(G.X(4000), G.Y(1.3), 'B', { size: 14 }) + L(G.X(5750), G.Y(1.3), 'C', { size: 14 });
  return svg(300, 195, o);
};

// 2. 광물을 가리는 순서
const mk2 = () => {
  const q = (cy, t) => box(84, cy, 150, 24, [t], { fill: '#f7f2e7' });
  let o = box(84, 14, 124, 22, ['석영, 방해석, 금, 황동석']) + arr(84, 25, 84, 37);
  o += q(49, '묽은 염산에 거품이 나는가?') + q(95, '겉보기 색이 노란색인가?') + box(84, 141, 150, 24, ['㉠'], { fill: '#f7f2e7', size: 13 });
  for (const [y, t, a, b] of [[49, '(가)', '예', '아니오'], [95, '(나)', '아니오', '예']]) o += arr(159, y, 220, y) + L(189, y - 5, a) + box(246, y, 48, 24, [t], { size: 12.5 }) + arr(84, y + 12, 84, y + 34) + LS(90, y + 27, b);
  o += path([[84, 153], [84, 168]], { w: 1.6 }) + path([[46, 168], [140, 168]], { w: 1.6 }) + arr(46, 168, 46, 186) + arr(140, 168, 140, 186) + L(32, 180, '예') + L(164, 180, '아니오') + box(46, 198, 48, 22, ['(다)'], { size: 12.5 }) + box(140, 198, 48, 22, ['(라)'], { size: 12.5 });
  return svg(300, 212, o);
};

// 3. 화성암의 알갱이 크기와 어두운색 광물의 비율
const mk3 = () => {
  const G = graph({ x0: 30, y0: 32, x1: 272, y1: 150, xb: 70, yb: 5, xt: [10, 20, 30, 40, 50, 60, 70], yt: [1, 2, 3, 4, 5], xname: '어두운색 광물의 비율(%)', yname: '알갱이의 평균 크기(mm)' });
  let o = G.g;
  for (const [x, y, k] of [[10, 3.5, 'A'], [55, 4, 'B'], [9, 0.3, 'C'], [52, 0.4, 'D']]) o += dot(G.X(x), G.Y(y), 4.5) + L(G.X(x) + 13, G.Y(y) + 4, k, { size: 13.5 });
  return svg(300, 184, o);
};

// 4. 강에서 바다로 옮겨진 퇴적물
const mk4 = () => {
  let o = path([[8, 34], [52, 44], [96, 62], [150, 92], [220, 112], [292, 122]], { w: 2 });
  o += line(70, 50, 292, 50, { c: INK, w: 1.2, dash: '8 3' }) + LE(290, 44, '해수면', { size: 11 }) + LS(10, 28, '육지', { size: 11.5 }) + arr(30, 26 + 26, 66, 62, { w: 1.4 }) + LS(8, 66, '강물', { size: 11 });
  // 쌓인 알갱이: 굵은 동그라미, 작은 점, 짧은 선
  for (let i = 0; i < 7; i++) o += circ(96 + i * 7.5, 66 + i * 4.2 - 6, 3.4, '#cfc8b8');
  for (let i = 0; i < 18; i++) o += dot(158 + i * 4, 90 + i * 1.25 - 1.5 - (i % 2) * 4, 1.5);
  for (let i = 0; i < 9; i++) o += line(232 + i * 6.5, 112 - (i % 2) * 4 - 1 + i * 0.3, 236 + i * 6.5, 112 - (i % 2) * 4 - 1 + i * 0.3, { w: 1.2 });
  o += L(120, 112, 'A', { size: 14 }) + L(188, 128, 'B', { size: 14 }) + L(262, 140, 'C', { size: 14 });
  o += rect(14, 148, 272, 20, '#fff') + L(150, 162, '알갱이 지름: A 5 mm, B 0.5 mm, C 0.01 mm', { size: 11 });
  return svg(300, 172, o);
};

// 5. 얼었다 녹기를 되풀이한 암석 조각
const mk5 = () => {
  const G = graph({ x0: 30, y0: 32, x1: 250, y1: 140, xb: 10, yb: 7, xt: [2, 4, 6, 8, 10], yt: [1, 2, 3, 4, 5, 6], xname: '얼리고 녹인 횟수', yname: '조각의 수(개)' });
  const a = [[0, 1], [2, 1], [4, 2], [6, 3], [8, 5], [10, 6]], b = [[0, 1], [2, 1], [4, 1], [6, 1], [8, 1], [10, 1]];
  let o = G.g + path(G.pts(a), { c: RED, w: 2.6 }) + path(G.pts(b), { c: BLU, w: 2.6, dash: '7 4' }) + a.map(([x, y]) => dot(G.X(x), G.Y(y), 3, RED)).join('') + b.map(([x, y]) => rect(G.X(x) - 3, G.Y(y) - 3, 6, 6, BLU, '')).join('');
  o += LS(G.X(10) + 9, G.Y(6) + 4, '(가)', { fill: RED }) + LS(G.X(10) + 9, G.Y(1) + 4, '(나)', { fill: BLU });
  return svg(300, 172, o);
};

// 6. 세 관측 지점이 움직이는 방향
const mk6 = () => {
  let o = rect(10, 10, 280, 84, '#f7f2e7');
  const pt = (x, k, dir, v) => dot(x, 50, 4.5) + L(x, 32, k, { size: 13.5 }) + arr(x, 68, x + dir * 42, 68, { w: 2.4 }) + L(x + dir * 21, 86, v, { size: 11 });
  o += pt(70, 'P', -1, '3 cm/년') + pt(166, 'Q', 1, '4 cm/년') + pt(234, 'R', 1, '4 cm/년');
  o += arr(84, 50, 74, 50, { w: 1 }) + arr(152, 50, 162, 50, { w: 1 }) + line(84, 50, 152, 50, { w: 1 }) + L(118, 45, '200 km');
  o += arr(186, 50, 176, 50, { w: 1 }) + arr(214, 50, 224, 50, { w: 1 }) + line(186, 50, 214, 50, { w: 1 }) + L(200, 45, '100 km');
  return svg(300, 100, o);
};

export const FIG = { mk1, mk2, mk3, mk4, mk5, mk6 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T02', 'graph', 3, 'core'], q: '그림은 지구 내부를 지나는 지진파 P파와 S파의 속력이다. S파는 액체를 통과하지 못한다. 속력이 크게 달라지는 깊이를 경계로 지구 내부를 A~C로 나누었다. ' + Q, fig: 'mk1',
      bogi: ['A는 지구 전체 부피의 절반보다 많은 부분을 차지한다.', 'B는 액체 상태이다.', 'P파의 속력은 깊이가 깊어질수록 계속 빨라진다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: 'A는 지표에서 약 2900 km까지로 지각과 맨틀이며 지구 부피의 대부분을 차지한다. B에서는 S파가 전달되지 않으므로 B는 액체 상태이다.',
      wrong: ['ㄷ. 약 2900 km 깊이에서 P파의 속력은 크게 느려진다.'], wide: true },
    { ix: ['T04', 'figure', 3, 'core'], q: '그림은 광물 석영, 방해석, 금, 황동석을 성질에 따라 (가)~(라)로 가리는 순서이다. ' + Q, fig: 'mk2',
      bogi: ['(가)는 방해석이다.', "㉠에는 '자석에 클립처럼 달라붙는가?'를 넣을 수 있다.", '(가)와 (나)를 서로 긁으면 (가)에 흠집이 생긴다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ'], a: 4,
      why: '묽은 염산에 거품이 나는 (가)는 방해석이고, 노란색이 아닌 (나)는 석영이다. 석영이 방해석보다 단단하므로 서로 긁으면 방해석에 흠집이 생긴다.',
      wrong: ['ㄴ. 금과 황동석은 둘 다 자석에 붙지 않으므로 가릴 수 없다. 조흔색을 비교해야 한다.'], wide: true },
    { ix: ['T06', 'graph', 4, 'core'], q: '그림은 화성암 A~D를 알갱이의 크기와 어두운색 광물의 비율에 따라 나타낸 것이다. A~D는 화강암, 반려암, 유문암, 현무암 가운데 하나씩이다. ' + Q, fig: 'mk3',
      bogi: ['A는 C보다 마그마가 천천히 식어 만들어졌다.', 'D는 현무암이다.', 'B와 D는 마그마가 식어 굳은 깊이가 같다.'],
      choices: ['ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: '알갱이가 큰 A는 땅속 깊은 곳에서 천천히, 알갱이가 작은 C는 지표 가까이에서 빨리 식었다. D는 알갱이가 작고 어두운색이므로 현무암이다.',
      wrong: ['ㄷ. B(반려암)는 땅속 깊은 곳에서, D(현무암)는 지표 가까이에서 굳었다.'], wide: true },
    { ix: ['T07', 'figure', 3, 'core'], q: '그림은 강물이 바다로 옮긴 퇴적물이 해안에서부터 A, B, C의 차례로 쌓인 모습이다. ' + Q, fig: 'mk4',
      bogi: ['해안에서 먼 곳일수록 알갱이가 큰 퇴적물이 쌓인다.', 'B의 퇴적물이 다져지고 굳으면 사암이 된다.', 'C의 퇴적물이 굳은 암석이 높은 열과 압력을 받으면 변성암이 된다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3,
      why: '모래(B)가 굳으면 사암이 된다. 진흙(C)이 굳은 이암·셰일은 열과 압력을 받으면 편암, 편마암 같은 변성암이 된다.',
      wrong: ['ㄱ. 알갱이가 큰 것이 해안 가까이에 먼저 가라앉고, 먼 곳에는 작은 것이 쌓인다.'], wide: true },
    { ix: ['T10', 'design', 4, 'core'], q: '다음은 같은 종류, 같은 크기의 암석 조각 두 개를 이용한 탐구이다. (가)는 물에 오래 담가 물이 스며든 조각을, (나)는 바싹 말린 조각을 넣고, 둘 다 얼렸다가 녹이기를 되풀이하였다. ' + Q, fig: 'mk5',
      bogi: ['(가)와 (나)에서 다르게 한 조건은 암석에 물이 스며 있는지이다.', '(가)의 결과는 물이 얼면서 부피가 늘어나 틈이 벌어지기 때문이다.', '조각이 여러 개로 나뉘면 전체 겉넓이가 줄어 풍화가 느려진다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: '물의 유무만 다르게 하였고, 물이 스민 조각만 쪼개졌다. 암석 틈의 물이 얼면 부피가 늘어 틈이 점점 벌어진다.',
      wrong: ['ㄷ. 조각이 나뉘면 겉으로 드러난 넓이가 늘어 풍화가 더 빨라진다.'], wide: true },
    { ix: ['T13', 'calc', 5, 'core'], q: '그림은 지표의 관측 지점 P, Q, R가 1년 동안 움직이는 방향과 거리, 지점 사이의 거리를 나타낸 것이다. 각 지점은 놓인 판과 함께 움직이고, 세 지점 사이에는 판의 경계가 하나 있으며, 이 빠르기는 계속 유지된다. ' + Q, fig: 'mk6',
      bogi: ['P와 Q 사이의 거리는 1년에 1 cm씩 늘어난다.', '100만 년 뒤 P와 Q 사이의 거리는 지금보다 70 km 길어진다.', '판의 경계는 P와 Q 사이에 있다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3,
      why: 'P와 Q는 반대 방향으로 움직이므로 1년에 3 + 4 = 7 cm씩 멀어진다. 100만 년이면 700만 cm = 70 km이다. Q와 R는 똑같이 움직이므로 경계는 P와 Q 사이에 있다.',
      wrong: ['ㄱ. 서로 반대 방향이므로 두 거리를 더해야 하며 1년에 7 cm씩 늘어난다.'], wide: true },
  ],
};
