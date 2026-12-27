// m12-u02 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg } from '../../textbook/figures.js';

// ── 그림 도구(선 굵기·색·글꼴은 단원 그림과 같게)
const INK = C.ink, SOFT = C.soft, GRID = '#ddd3bd', GRAY = '#d9d4c8';
const r1 = v => +(+v).toFixed(1);
const L = (x, y, s, { size = 11.5, w = 700, fill = INK, anchor = 'middle' } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const LS = (x, y, s, o = {}) => L(x, y, s, { anchor: 'start', ...o });
const LE = (x, y, s, o = {}) => L(x, y, s, { anchor: 'end', ...o });
const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (pts, { c = INK, w = 2, dash = '' } = {}) =>
  `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const box = (x, y, w, h, fill = '#fff', sw = 1.4, rx = 0) => rect(x, y, w, h, fill, `stroke="${INK}" stroke-width="${sw}" rx="${rx}"`);
const circ = (x, y, r, fill = 'none', o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" ${o}/>`;
const ring = (x, y, r, fill = '#fff', sw = 1.3) => circ(x, y, r, fill, `stroke="${INK}" stroke-width="${sw}"`);
const dot = (x, y, r = 2.8) => circ(x, y, r, INK);
const tri = (x, y, ux, uy, len = 7, half = 3.6) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${INK}"/>`;
const arr = (x1, y1, x2, y2, { w = 1.6, both = false, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(both ? x1 + ux * 5 : x1, both ? y1 + uy * 5 : y1, x2 - ux * 5, y2 - uy * 5, { w, dash }) + tri(x2, y2, ux, uy) + (both ? tri(x1, y1, -ux, -uy) : '');
};
// 그래프 틀
const graph = ({ x0, y0, x1, y1, xa, xb, ya, yb, xt = [], yt = [], xname = '', yname = '' }) => {
  const X = v => x0 + (v - xa) / (xb - xa) * (x1 - x0), Y = v => y1 - (v - ya) / (yb - ya) * (y1 - y0);
  let g = '';
  for (const v of xt) g += line(X(v), y1, X(v), y0, { c: GRID, w: 0.8 }) + line(X(v), y1, X(v), y1 + 3, { w: 1 }) + L(X(v), y1 + 15, String(v), { size: 11, w: 600 });
  for (const v of yt) g += line(x0, Y(v), x1, Y(v), { c: GRID, w: 0.8 }) + line(x0 - 3, Y(v), x0, Y(v), { w: 1 }) + LE(x0 - 6, Y(v) + 4, String(v), { size: 11, w: 600 });
  g += line(x0, y1, x1 + 6, y1, { w: 1.3 }) + line(x0, y1, x0, y0 - 6, { w: 1.3 });
  if (xname) g += LE(x1 + 6, y1 + 29, xname, { size: 11 });
  if (yname) g += LS(2, y0 - 12, yname, { size: 11 });
  const pl = (pts, o) => path(pts.map(([x, y]) => [X(x), Y(y)]), o);
  return { g, X, Y, pl };
};

// 1. 스펀지 위의 벽돌
const mk1 = () => {
  // 가로 30 cm, 세로 20 cm, 높이 10 cm (1 cm = 3.2)
  const P = (pts, fill) => `<path d="M${pts.map(p => p.join(' ')).join('L')}Z" fill="${fill}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  let o = P([[60, 46], [156, 46], [156, 78], [60, 78]], '#fff') + P([[60, 46], [92, 16], [188, 16], [156, 46]], GRAY) + P([[156, 46], [188, 16], [188, 48], [156, 78]], '#eee9dc');
  o += L(108, 93, '30 cm', { size: 11 }) + LS(178, 70, '20 cm', { size: 11 }) + LE(55, 66, '10 cm', { size: 11 });
  o += L(124, 35, 'A', { size: 14, w: 800 }) + L(108, 67, 'B', { size: 14, w: 800 }) + L(172, 51, 'C', { size: 14, w: 800 });
  o += L(248, 44, '벽돌의 무게', { size: 11.5 }) + L(248, 60, '12 N', { size: 13, w: 800 });
  return svg(300, 98, o);
};
// 2. 기체의 압력과 부피
const mk2 = () => {
  const G = graph({ x0: 38, y0: 30, x1: 276, y1: 126, xa: 0, xb: 5, ya: 0, yb: 70, xt: [0, 1, 2, 3, 4, 5], yt: [0, 15, 30, 45, 60], xname: '압력(기압)', yname: '부피(mL)' });
  const pts = [];
  for (let p = 1; p <= 4.001; p += 0.2) pts.push([p, 60 / p]);
  let o = G.g + G.pl(pts, { w: 2.4 });
  [[1, 60, 'A'], [2, 30, 'B'], [4, 15, 'C']].forEach(([p, v, n]) => { o += line(38, G.Y(v), G.X(p), G.Y(v), { c: SOFT, w: 0.9, dash: '3 3' }) + line(G.X(p), 126, G.X(p), G.Y(v), { c: SOFT, w: 0.9, dash: '3 3' }) + dot(G.X(p), G.Y(v), 3.2) + L(G.X(p) + 9, G.Y(v) - 5, n, { size: 13, w: 800 }); });
  return svg(300, 158, o);
};
// 3. 실린더 속 기체 입자 모형
const mk3 = () => {
  const cyl = (x, h, pts, name) => {
    const y = 108 - h;
    let o = `<path d="M${x} 14V108H${x + 68}V14" fill="none" stroke="${INK}" stroke-width="1.8"/>` + box(x + 2, y - 9, 64, 9, GRAY, 1.3) + line(x + 34, y - 9, x + 34, y - 22, { w: 3 });
    for (let k = 1; k <= 4; k++) o += line(x + 68, 108 - k * 20, x + 73, 108 - k * 20, { w: 1 });
    pts.forEach(([px, py]) => { o += ring(x + px, y + py, 4, SOFT, 1); });
    return o + L(x + 34, 126, name, { size: 12.5, w: 800 });
  };
  const six = [[12, 14], [46, 10], [28, 34], [56, 44], [14, 58], [42, 68]];
  const six2 = [[12, 9], [34, 23], [56, 10], [15, 31], [48, 32], [30, 8]];
  const twelve = six.concat([[30, 12], [58, 24], [10, 38], [40, 50], [58, 68], [24, 72]]);
  return svg(300, 130, cyl(18, 80, six, '(가)') + cyl(116, 40, six2, '(나)') + cyl(214, 80, twelve, '(다)'));
};
// 5. 피스톤의 세 상태
const mk5 = () => {
  const cyl = (x, h, n, w, name) => {
    const y = 126 - h;
    let o = `<path d="M${x} 30V126H${x + 64}V30" fill="none" stroke="${INK}" stroke-width="1.8"/>` + box(x + 2, y - 8, 60, 8, GRAY, 1.3);
    for (let i = 0; i < w; i++) o += box(x + 20, y - 8 - (i + 1) * 11, 24, 11, '#fff', 1.4, 1);
    for (let k = 1; k <= 6; k++) o += line(x + 64, 126 - k * 13, x + 69, 126 - k * 13, { w: 1 });
    return o + L(x + 32, 144, name, { size: 12.5, w: 800 });
  };
  let o = cyl(12, 78, 0, 1, '(가)') + cyl(118, 39, 0, 2, '(나)') + cyl(224, 78, 0, 2, '(다)');
  o += arr(84, 92, 110, 92) + L(98, 84, '추 추가', { size: 11 }) + arr(190, 92, 216, 92) + L(203, 84, '가열', { size: 11 });
  return svg(300, 150, o);
};
// 6. 잠수부가 내뿜은 공기 방울
const mk6 = () => {
  let o = rect(8, 16, 284, 140, '#ebe7dc') + line(8, 16, 292, 16, { w: 1.8 });
  [['0 m', '1기압', 16], ['10 m', '2기압', 57], ['20 m', '3기압', 98], ['30 m', '4기압', 139]].forEach(([d, p, y], i) => {
    if (i) o += line(8, y, 292, y, { c: SOFT, w: 0.9, dash: '4 4' });
    o += LS(14, y + (i ? -5 : 14), '깊이 ' + d, { size: 11 }) + LE(286, y + (i ? -5 : 14), p, { size: 11 });
  });
  o += ring(150, 139, 8) + ring(150, 98, 10) + ring(150, 57, 13) + arr(180, 134, 180, 44, { w: 1.4 }) + LS(186, 82, '방울이 올라감', { size: 11 }) + L(126, 143, '2 mL', { size: 11.5, w: 800 });
  return svg(300, 164, o);
};

export const FIG = { mk1, mk2, mk3, mk5, mk6 };

const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const T = (head, ...rows) => ({ head, rows });

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T02', 'figure', 3, 'core'], q: `그림과 같은 직육면체 벽돌을 넓은 스펀지 위에 면 A~C 가운데 하나가 아래로 가게 올려놓는다. ${Q}`,
      fig: 'mk1', cap: '직육면체 벽돌',
      bogi: ['A가 아래로 갈 때가 벽돌이 스펀지를 누르는 힘이 가장 크다.', '스펀지는 C가 아래로 갈 때 가장 깊이 눌린다.', 'B가 아래로 갈 때 벽돌 위에 6 N의 추를 올리면 압력은 C가 아래로 갈 때와 같아진다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 4, wide: true,
      why: '면의 넓이는 A 0.06 m², B 0.03 m², C 0.02 m²이다. 넓이가 가장 좁은 C에서 압력이 600 N/m²로 가장 크다(ㄴ). B에 6 N을 더하면 18 N ÷ 0.03 m² = 600 N/m²이다(ㄷ).',
      wrong: ['ㄱ. 어느 면이 아래로 가도 누르는 힘은 벽돌의 무게 12 N으로 같다. 달라지는 것은 압력이다.'] },
    { ix: ['T05', 'graph', 4, 'core'], q: `그림은 온도가 일정할 때 일정량의 기체의 압력에 따른 부피이다. ${Q}`,
      fig: 'mk2', cap: '압력에 따른 기체의 부피',
      bogi: ['압력과 부피를 곱한 값은 A, B, C에서 모두 같다.', '같은 시간 동안 같은 넓이의 벽에 입자가 충돌하는 횟수는 C에서가 A에서보다 많다.', 'C에서 B로 변할 때 입자 사이의 거리는 가까워진다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: '1 × 60 = 2 × 30 = 4 × 15 = 60으로 같다(ㄱ). C는 압력이 A의 4배이므로 벽에 충돌하는 횟수가 더 많다(ㄴ).',
      wrong: ['ㄷ. C에서 B로 가면 압력이 4기압에서 2기압으로 줄고 부피가 늘어나므로 입자 사이의 거리는 멀어진다.'] },
    { ix: ['T06', 'figure', 3, 'core'], q: `그림은 온도가 같은 기체가 든 실린더 (가)~(다)를 입자 모형으로 나타낸 것이다. 입자 수는 (가)와 (나)가 6개, (다)가 12개이고, 기체의 부피는 (가)와 (다)가 (나)의 2배이다. ${Q}`,
      fig: 'mk3', cap: '실린더 속 기체의 입자 모형',
      bogi: ['기체의 압력은 (나)가 (가)의 2배이다.', '(다)의 압력은 (나)의 압력과 같다.', '입자의 평균 빠르기는 (나)가 (가)보다 빠르다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1, wide: true,
      why: '(나)는 (가)와 입자 수가 같고 부피가 절반이므로 압력이 2배이다(ㄱ). (다)는 (가)와 부피가 같고 입자가 2배이므로 압력이 (가)의 2배, 곧 (나)와 같다(ㄴ).',
      wrong: ['ㄷ. 온도가 같으면 입자의 평균 빠르기는 같다. (나)에서 압력이 큰 것은 벽에 더 자주 충돌하기 때문이다.'] },
    { ix: ['T09', 'table', 4, 'core'], q: `다음은 기체의 온도와 부피의 관계를 알아보는 탐구이다. 일정량의 공기를 가둔 주사기를 물에 담그고, 압력을 일정하게 유지하면서 물의 온도를 바꾸어 부피를 재었다. ${Q}`,
      table: T(['온도(℃)', '10', '30', '50', '70'], ['부피(mL)', '56.6', '60.6', '64.6', '68.6']),
      bogi: ['온도가 일정하게 높아질 때마다 부피는 일정하게 늘어난다.', '같은 변화가 이어진다면 90 ℃일 때의 부피는 72.6 mL이다.', '온도가 높아질 때 부피가 늘어나는 것은 주사기 속 입자의 수가 많아지기 때문이다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '20 ℃ 높아질 때마다 4.0 mL씩 늘어난다(ㄱ). 90 ℃에서는 68.6 + 4.0 = 72.6 mL가 된다(ㄴ).',
      wrong: ['ㄷ. 갇힌 공기의 입자 수는 그대로이다. 입자의 운동이 활발해져 입자 사이의 거리가 멀어진다.'] },
    { ix: ['T12', 'figure', 5, 'core'], q: `그림 (가)의 실린더에 온도를 일정하게 하며 추를 더 올려 (나)가 되게 한 다음, 추를 그대로 두고 가열하여 (다)가 되게 하였다. 기체의 부피는 (가)와 (다)가 (나)의 2배이다. (단, 피스톤의 무게와 마찰, 대기압은 무시하고, 추의 무게는 모두 같다.) ${Q}`,
      fig: 'mk5', cap: '추를 올리고 가열하는 과정',
      bogi: ['기체의 압력은 (나)가 (가)의 2배이다.', '부피가 같으므로 기체의 압력은 (다)와 (가)가 같다.', '입자의 평균 빠르기는 (다)가 (나)보다 빠르다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: '압력은 추의 수로 정해지므로 (나)는 (가)의 2배이다(ㄱ). (나)에서 (다)로 갈 때 온도가 높아져 입자의 운동이 빨라진다(ㄷ).',
      wrong: ['ㄴ. (다)에는 추가 2개이므로 압력이 (나)와 같고 (가)의 2배이다.'] },
    { ix: ['T07', 'figure', 3, 'core'], q: `그림은 깊이 30 m에 있는 잠수부가 내뿜은 부피 2 mL의 공기 방울이 위로 올라가는 모습과 깊이에 따른 압력이다. (단, 물의 온도는 어디나 같고, 방울 속 기체는 물에 녹지 않는다.) ${Q}`,
      fig: 'mk6', cap: '깊이에 따른 압력과 공기 방울',
      bogi: ['방울이 올라갈수록 방울 속 기체의 압력은 커진다.', '깊이 10 m에서 방울의 부피는 4 mL이다.', '올라가는 동안 방울 속 기체 입자의 수는 변하지 않는다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3, wide: true,
      why: '깊이 10 m의 압력은 2기압으로 30 m의 절반이므로 부피는 2배인 4 mL이다(ㄴ). 방울이 커지는 것은 입자 사이의 거리가 멀어지기 때문이며 입자 수는 그대로이다(ㄷ).',
      wrong: ['ㄱ. 올라갈수록 둘레의 압력이 작아지므로 방울 속 기체의 압력도 작아진다.'] },
  ],
};
