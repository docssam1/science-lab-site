// m11-u03 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 맞닿은 두 물의 온도
const mk1 = () => {
  const G = graph({ x0: 34, y0: 32, x1: 276, y1: 144, xa: 0, xb: 8, ya: 10, yb: 80, xt: [0, 1, 2, 3, 4, 5, 6, 7, 8], yt: [10, 20, 30, 40, 50, 60, 70, 80], xname: '시간(분)', yname: '온도(℃)' });
  const A = [[0, 70], [1, 60], [2, 52], [3, 47], [4, 44], [5, 41.5], [6, 40], [8, 40]], B = [[0, 20], [1, 26.7], [2, 32], [3, 35.3], [4, 37.3], [5, 39], [6, 40], [8, 40]];
  return svg(300, 178, G.g + G.pl(A, { w: 2.4 }) + G.pl(B, { w: 2.2, dash: '6 3' }) + LS(G.X(0.5), G.Y(68), 'A', { size: 13, w: 800 }) + LS(G.X(0.6), G.Y(19), 'B', { size: 13, w: 800 }));
};
// 2. 두 금속 토막의 입자 모형
const mk2 = () => {
  const block = (x0, len, name) => {
    let o = box(x0, 6, 112, 90, '#fff', 1.6, 4);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) {
      const x = x0 + 16 + i * 20, y = 19 + j * 21.5, a = (i * 2 + j * 3) % 8 * Math.PI / 4;
      o += line(x, y, x - Math.cos(a) * len, y - Math.sin(a) * len, { w: 1.8 }) + ring(x, y, 4.5, GRAY, 1.1);
    }
    return o + L(x0 + 56, 114, name, { size: 12.5, w: 800 });
  };
  return svg(300, 120, block(24, 13.5, '(가)') + block(164, 7, '(나)'));
};
// 3. 식는 물의 온도
const mk3 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 268, y1: 144, xa: 0, xb: 20, ya: 30, yb: 90, xt: [0, 5, 10, 15, 20], yt: [30, 40, 50, 60, 70, 80, 90], xname: '시간(분)', yname: '온도(℃)' });
  const d = [['A', [80, 66, 56, 48, 42], '6 3'], ['B', [80, 71, 64, 58, 53], '2 3'], ['C', [80, 76, 72, 69, 66], '']];
  let o = G.g;
  d.forEach(([n, v, dash]) => {
    const p = v.map((t, i) => [5 * i, t]);
    o += G.pl(p, { dash }) + p.map(([x, y]) => dot(G.X(x), G.Y(y), 2.4)).join('') + LS(G.X(20) + 8, G.Y(v[4]) + 4, n, { size: 13, w: 800 });
  });
  return svg(300, 178, o);
};
// 4. 가열한 두 액체
const mk4 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 270, y1: 140, xa: 0, xb: 6, ya: 0, yb: 80, xt: [0, 1, 2, 3, 4, 5, 6], yt: [0, 20, 40, 60, 80], xname: '가열 시간(분)', yname: '온도(℃)' });
  return svg(300, 174, G.g + G.pl([[0, 20], [6, 80]], { w: 2.4 }) + G.pl([[0, 20], [6, 50]], { w: 2.2, dash: '6 3' }) + LS(G.X(6) + 8, G.Y(80) + 5, 'A', { size: 13, w: 800 }) + LS(G.X(6) + 8, G.Y(50) + 4, 'B', { size: 13, w: 800 }));
};
// 5. 바닷가의 하루 온도
const mk5 = () => {
  const G = graph({ x0: 34, y0: 32, x1: 276, y1: 140, xa: 0, xb: 24, ya: 10, yb: 32, xt: [0, 3, 6, 9, 12, 15, 18, 21, 24], yt: [10, 14, 18, 22, 26, 30], xname: '시각(시)', yname: '온도(℃)' });
  const land = [[0, 17], [3, 15], [5, 14], [9, 21], [12, 27], [14, 29], [18, 25], [21, 20], [24, 17]], sea = [[0, 21], [6, 20], [12, 22], [14, 23], [18, 23], [21, 22], [24, 21]];
  let o = G.g + G.pl(land, { w: 2.4 }) + G.pl(sea, { w: 2.2, dash: '6 3' });
  o += line(170, 18, 192, 18, { w: 2.4 }) + LS(197, 22, '육지', { size: 11 }) + line(232, 18, 254, 18, { w: 2.2, dash: '6 3' }) + LS(259, 22, '바다', { size: 11 });
  return svg(300, 174, o);
};
// 6. 두 바이메탈
const mk6 = () => {
  const strip = (x, top, name) => {
    let o = rect(x, 14, 10, 56, INK);
    for (let i = 0; i < 6; i++) o += line(x - 8, 24 + i * 9, x, 16 + i * 9, { w: 0.9 });
    o += box(x + 10, 30, 100, 11, GRAY, 1.3) + box(x + 10, 41, 100, 11, '#fff', 1.3);
    for (let i = 0; i < 16; i++) o += line(x + 14 + i * 6, 52, x + 18 + i * 6, 41, { w: 0.8, c: SOFT });
    return o + L(x + 62, 23, top, { size: 11.5 }) + L(x + 62, 67, '철', { size: 11.5 }) + L(x + 62, 88, name, { size: 12.5, w: 800 });
  };
  return svg(300, 94, strip(12, '알루미늄', '(가)') + strip(172, '구리', '(나)'));
};

export const FIG = { mk1, mk2, mk3, mk4, mk5, mk6 };

const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const T = (head, ...rows) => ({ head, rows });

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T03', 'graph', 3, 'core'], q: `그림은 온도가 다른 물 A와 B를 맞닿게 하여 단열 용기에 넣고 온도를 잰 결과이다. (단, 열은 A와 B 사이에서만 이동한다.) ${Q}`,
      fig: 'mk1', cap: 'A와 B의 온도 변화',
      bogi: ['0분에서 6분까지 열은 A에서 B로 이동한다.', '6분 이후에는 A와 B를 이루는 입자가 움직이지 않는다.', '물의 질량은 B가 A보다 크다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: '열은 온도가 높은 A에서 낮은 B로 이동한다(ㄱ). A가 잃은 열과 B가 얻은 열이 같은데, 온도는 A가 30 ℃ 내려가고 B는 20 ℃만 올라갔으므로 B의 질량이 더 크다(ㄷ).',
      wrong: ['ㄴ. 열평형이 되어도 입자는 계속 움직인다. 온도가 같아져 열의 이동이 겉보기에 없을 뿐이다.'] },
    { ix: ['T01', 'figure', 3, 'core'], q: `그림은 같은 금속으로 된 크기가 같은 토막 (가), (나)를 이루는 입자의 움직임을 나타낸 것이다. 꼬리가 길수록 입자의 움직임이 활발하다. 두 토막을 맞닿게 할 때, ${Q}`,
      fig: 'mk2', cap: '맞닿게 하기 전의 입자 모형',
      bogi: ['맞닿게 하기 전의 온도는 (가)가 (나)보다 높다.', '맞닿게 한 뒤 (나)를 이루는 입자의 움직임은 점점 둔해진다.', '시간이 지나면 (가)를 이루는 입자가 (나)로 옮겨 가며 온도가 같아진다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 0, wide: true,
      why: '입자의 움직임이 활발한 (가)의 온도가 더 높다(ㄱ).',
      wrong: ['ㄴ. 열은 (가)에서 (나)로 이동하므로 (나)의 입자는 점점 활발해진다.', 'ㄷ. 열이 이동할 때 입자가 건너가는 것이 아니라 부딪치면서 움직임을 전달한다.'] },
    { ix: ['T07', 'graph', 4, 'core'], q: `다음은 컵을 감싸는 방법에 따라 물이 식는 정도를 알아보는 탐구이다. 같은 컵에 80 ℃의 물을 같은 양 담고, A는 그대로 두고, B는 뚜껑을 덮고, C는 뚜껑을 덮은 뒤 스타이로폼으로 감쌌다. 그림은 온도 변화이다. ${Q}`,
      fig: 'mk3', cap: '물의 온도 변화',
      bogi: ['20분 동안 물이 잃은 열의 양은 A가 C의 2배보다 많다.', 'A에서 처음 5분 동안 내려간 온도는 마지막 5분 동안 내려간 온도의 2배보다 크다.', 'C의 스타이로폼은 열을 잘 전도하여 물의 온도를 지킨다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '같은 양의 물이 잃은 열은 내려간 온도에 비례한다. A는 38 ℃, C는 14 ℃ 내려갔다(ㄱ). A는 처음 5분에 14 ℃, 마지막 5분에 6 ℃ 내려갔다(ㄴ).',
      wrong: ['ㄷ. 스타이로폼은 속에 공기가 많아 열을 잘 전도하지 않기 때문에 단열재로 쓴다.'] },
    { ix: ['T09', 'graph', 4, 'core'], q: `그림은 질량이 같고 처음 온도가 20 ℃인 액체 A와 B를 같은 가열 장치로 가열하면서 온도를 잰 결과이다. (단, 가열 장치가 준 열은 모두 액체가 받는다.) ${Q}`,
      fig: 'mk4', cap: '가열 시간과 온도',
      bogi: ['비열은 B가 A의 2배이다.', 'B를 같은 방법으로 계속 가열하면 60 ℃가 되는 때는 8분이다.', '같은 질량으로 찜질 주머니를 만들 때 따뜻함을 오래 유지하는 데에는 A가 B보다 알맞다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: '같은 시간(같은 열량)에 A는 40 ℃, B는 20 ℃ 올랐으므로 비열은 B가 A의 2배이다(ㄱ). B는 1분에 5 ℃씩 오르므로 40 ℃를 올리는 데 8분이 걸린다(ㄴ).',
      wrong: ['ㄷ. 비열이 큰 B가 천천히 식으므로 따뜻함을 오래 유지하는 데 알맞다.'] },
    { ix: ['T10', 'graph', 3, 'core'], q: `그림은 맑은 여름날 어느 바닷가의 육지와 바다의 온도를 하루 동안 잰 것이다. ${Q}`,
      fig: 'mk5', cap: '육지와 바다의 온도 변화',
      bogi: ['하루 동안 온도 변화의 폭은 육지가 바다보다 크다.', '바닷물은 육지의 흙보다 비열이 크다.', '14시 무렵 해안에서는 바다에서 육지 쪽으로 바람이 분다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4, wide: true,
      why: '육지는 14 ℃에서 29 ℃까지, 바다는 20 ℃에서 23 ℃까지 변했다(ㄱ). 같은 햇빛을 받아도 비열이 큰 바닷물의 온도는 조금만 변한다(ㄴ). 14시에는 더운 육지의 공기가 올라가고 그 자리로 바다의 공기가 들어온다(ㄷ).' },
    { ix: ['T11', 'figure', 5, 'core'], q: `표는 길이 1 m인 금속 막대를 0 ℃에서 100 ℃로 가열할 때 늘어난 길이이고, 그림은 크기가 같은 두 금속판을 붙여 왼쪽 끝을 고정한 바이메탈 (가), (나)이다. ${Q}`,
      table: T(['금속', '알루미늄', '구리', '철'], ['늘어난 길이(mm)', '2.4', '1.7', '1.2']), fig: 'mk6', cap: '실온에서 곧게 펴진 바이메탈',
      bogi: ['(가)를 가열하면 오른쪽 끝이 알루미늄 쪽(위)으로 휜다.', '같은 온도만큼 가열할 때 오른쪽 끝이 움직인 거리는 (가)가 (나)보다 크다.', '(가)를 처음 온도보다 낮게 식히면 오른쪽 끝이 위로 휜다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3, wide: true,
      why: '두 금속의 늘어나는 길이 차이는 (가)가 1.2 mm, (나)가 0.5 mm이므로 (가)가 더 많이 휜다(ㄴ). 식히면 더 많이 늘어나던 알루미늄이 더 많이 줄어들어 짧은 알루미늄 쪽(위)으로 휜다(ㄷ).',
      wrong: ['ㄱ. 가열하면 더 많이 늘어난 알루미늄이 바깥쪽이 되어, 덜 늘어난 철 쪽(아래)으로 휜다.'] },
  ],
};
