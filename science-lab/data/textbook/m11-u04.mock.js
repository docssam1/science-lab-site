// m11-u04 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 아세톤의 질량 변화
const mk1 = () => {
  const G = graph({ x0: 38, y0: 30, x1: 270, y1: 134, xa: 0, xb: 7, ya: 0, yb: 0.7, xt: [0, 1, 2, 3, 4, 5, 6, 7], yt: [0, 0.2, 0.4, 0.6], xname: '시간(분)', yname: '남은 아세톤의 질량(g)' });
  return svg(300, 168, G.g + G.pl([[0, 0.6], [6, 0], [7, 0]], { w: 2.4 }) + G.pl([[0, 0.6], [3, 0], [6, 0]], { w: 2.2, dash: '6 3' }) + LS(G.X(3), G.Y(0.32), 'A', { size: 13, w: 800 }) + LS(G.X(0.6), G.Y(0.3), 'B', { size: 13, w: 800 }));
};
// 2. 세 상태의 입자 모형과 상태 변화
const mk2 = () => {
  const cell = (cx, cy, name, pts) => box(cx - 33, cy - 27, 66, 54, '#fff', 1.6, 5) + pts.map(([x, y]) => ring(cx + x, cy + y, 5, GRAY, 1.1)).join('') + name;
  const solid = [], liquid = [[-22, 17], [-11, 18], [1, 16], [13, 18], [22, 12], [-18, 7], [-6, 8], [7, 6], [17, 2], [-23, -2], [-9, -2], [3, -5]];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) solid.push([-16.5 + i * 11, -3 + j * 10.5]);
  let o = cell(150, 34, L(105, 30, 'A', { size: 13, w: 800 }), solid);
  o += cell(248, 132, L(248, 176, 'B', { size: 13, w: 800 }), liquid);
  o += cell(52, 132, L(52, 176, 'C', { size: 13, w: 800 }), [[-20, -14], [14, -18], [-6, 5], [22, 8], [-18, 17]]);
  o += arr(188, 46, 240, 101, { w: 1.8 }) + L(230, 66, '㉠', { size: 14, w: 800 });
  o += arr(211, 134, 89, 134, { w: 1.8 }) + L(150, 152, '㉡', { size: 14, w: 800 });
  o += arr(60, 101, 112, 46, { w: 1.8 }) + L(70, 66, '㉢', { size: 14, w: 800 });
  return svg(300, 182, o);
};
// 3. 아세톤이 든 비닐 주머니
const mk3 = () => {
  let o = `<path d="M28 58Q78 46 128 58Q78 66 28 58Z" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
    + `<ellipse cx="66" cy="59" rx="10" ry="2.8" fill="${SOFT}"/>` + line(128, 58, 140, 52, { w: 2.6 })
    + LS(20, 26, '액체 아세톤', { size: 11 }) + line(52, 31, 64, 55, { w: 0.9 }) + L(78, 98, '(가)', { size: 12.5, w: 800 });
  o += `<path d="M164 56H288V76Q288 84 280 84H172Q164 84 164 76Z" fill="${GRAY}" stroke="${INK}" stroke-width="1.6"/>`;
  o += `<path d="M192 56C170 4 282 4 260 56C248 64 204 64 192 56Z" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` + line(262, 46, 276, 40, { w: 2.6 });
  o += LS(226 + 38, 22, '아세톤', { size: 11 }) + LS(264, 34, '기체', { size: 11 }) + line(262, 26, 242, 30, { w: 0.9 });
  o += L(226, 75, '뜨거운 물', { size: 11 }) + L(226, 98, '(나)', { size: 12.5, w: 800 });
  return svg(300, 104, o);
};
// 4. 고체 X의 가열 곡선
const mk4 = () => {
  const G = graph({ x0: 38, y0: 30, x1: 276, y1: 146, xa: 0, xb: 16, ya: 0, yb: 100, xt: [0, 2, 4, 6, 8, 10, 12, 14, 16], yt: [0, 20, 40, 60, 80, 100], xname: '가열 시간(분)', yname: '온도(℃)' });
  let o = G.g + G.pl([[0, 10], [2, 40], [6, 40], [11, 90], [16, 90]], { w: 2.6 });
  [[1, 25, '(가)', 14, 6], [4, 40, '(나)', 0, -9], [8.5, 65, '(다)', -14, -2], [13.5, 90, '(라)', 0, -9]].forEach(([x, v, n, dx, dy]) => { o += L(G.X(x) + dx, G.Y(v) + dy, n, { size: 12, w: 800 }); });
  return svg(300, 180, o);
};
// 5. 두 액체의 냉각 곡선
const mk5 = () => {
  const G = graph({ x0: 38, y0: 30, x1: 276, y1: 140, xa: 0, xb: 16, ya: 20, yb: 90, xt: [0, 2, 4, 6, 8, 10, 12, 14, 16], yt: [20, 30, 40, 50, 60, 70, 80, 90], xname: '시간(분)', yname: '온도(℃)' });
  return svg(300, 174, G.g + G.pl([[0, 80], [3, 50], [6, 50], [10, 30]], { w: 2.4 }) + G.pl([[0, 80], [5, 50], [10, 50], [16, 32]], { w: 2.2, dash: '6 3' })
    + LS(G.X(10) + 4, G.Y(30) + 4, 'P', { size: 13, w: 800 }) + LE(G.X(16), G.Y(35) - 8, 'Q', { size: 13, w: 800 }));
};
// 6. 항아리 속 항아리와 온도
const mk6 = () => {
  const jar = (cx, y, w, h, fill) => `<path d="M${cx - w / 2} ${y}C${cx - w * 0.62} ${y + h * 0.55} ${cx - w * 0.4} ${y + h} ${cx - w * 0.25} ${y + h}H${cx + w * 0.25}C${cx + w * 0.4} ${y + h} ${cx + w * 0.62} ${y + h * 0.55} ${cx + w / 2} ${y}Z" fill="${fill}" stroke="${INK}" stroke-width="1.8"/>`;
  let o = jar(52, 56, 84, 92, '#fff');
  o += jar(52, 58, 76, 84, GRAY);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) { const x = 25 + i * 6.8 + (j % 2) * 3, y = 66 + j * 12; if (Math.abs(x - 52) > 22 || y > 118) if (Math.abs(x - 52) < 33 - j * 2) o += dot(x, y, 1); }
  o += jar(52, 50, 40, 68, '#fff') + L(52, 92, '음식', { size: 11 }) + LS(2, 20, '작은 항아리', { size: 11 }) + line(30, 24, 38, 52, { w: 0.9 }) + LS(64, 36, '모래', { size: 11 }) + line(74, 40, 80, 64, { w: 0.9 });
  const G = graph({ x0: 142, y0: 34, x1: 282, y1: 134, xa: 0, xb: 3, ya: 16, yb: 32, xt: [0, 1, 2, 3], yt: [16, 20, 24, 28, 32], xname: '시간(시간)' });
  o += G.g + LS(116, 20, '항아리 속 온도(℃)', { size: 11 }) + G.pl([[0, 30], [3, 30]], { w: 2.4 }) + G.pl([[0, 30], [0.5, 27], [1, 25], [2, 22.5], [3, 22]], { w: 2.2, dash: '6 3' });
  o += LE(G.X(3), G.Y(30) - 6, '(가) 마른 모래', { size: 11 }) + LE(G.X(3), G.Y(22) + 16, '(나) 젖은 모래', { size: 11 });
  return svg(300, 166, o);
};

export const FIG = { mk1, mk2, mk3, mk4, mk5, mk6 };

const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const T = (head, ...rows) => ({ head, rows });

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T02', 'graph', 3, 'core'], q: `같은 양의 아세톤을 크기가 같은 거름종이 두 장에 적셔, A는 실험실에, B는 실험실보다 따뜻한 곳에 두었다. 그림은 전자저울로 잰 거름종이에 남은 아세톤의 질량이다. ${Q}`,
      fig: 'mk1', cap: '남은 아세톤의 질량',
      bogi: ['아세톤의 질량이 줄어드는 것은 액체 표면의 입자가 기체가 되어 날아가기 때문이다.', 'B에서는 A에서보다 증발이 빠르게 일어났다.', '아세톤은 끓는점에 이르러야 증발이 일어난다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1, wide: true,
      why: '증발은 액체 표면의 입자가 스스로 운동하여 기체가 되는 현상이다(ㄱ). 0.6 g이 모두 없어지는 데 A는 6분, B는 3분이 걸렸다(ㄴ).',
      wrong: ['ㄷ. 증발은 끓는점보다 낮은 온도에서도 액체 표면에서 일어난다. 아세톤의 끓는점은 약 56 ℃이다.'] },
    { ix: ['T06', 'figure', 3, 'core'], q: `그림은 어떤 물질의 세 가지 상태 A~C를 입자 모형으로 나타낸 것이며, ㉠~㉢은 상태 변화이다. ${Q}`,
      fig: 'mk2', cap: '상태 변화와 입자 모형',
      bogi: ['겨울날 아침 창문에 성에가 생기는 변화는 ㉢에 해당한다.', '차가운 음료 컵의 겉에 물방울이 맺히는 변화는 ㉡에 해당한다.', '㉠이 일어날 때 물질은 열에너지를 흡수한다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: 'A는 고체, B는 액체, C는 기체이다. 성에는 수증기가 바로 얼음이 되는 승화(기체 → 고체)이고(ㄱ), ㉠은 고체가 녹는 융해이므로 열에너지를 흡수한다(ㄷ).',
      wrong: ['ㄴ. ㉡은 액체가 기체가 되는 기화이다. 물방울이 맺히는 것은 그 반대인 액화이다.'] },
    { ix: ['T07', 'figure', 3, 'core'], q: `다음은 아세톤의 상태 변화를 알아보는 탐구이다. 비닐 주머니에 액체 아세톤을 조금 넣고 공기를 뺀 뒤 입구를 막아 (가)처럼 만들고, 뜨거운 물에 띄웠더니 (나)처럼 되었다. 실험하는 동안 주머니 입구는 막혀 있었고, 주머니 밖으로 새어 나간 아세톤은 없었다. ${Q}`,
      fig: 'mk3', cap: '아세톤이 든 비닐 주머니',
      bogi: ['(나)의 주머니가 부푼 것은 아세톤 입자의 수가 늘었기 때문이다.', '아세톤 입자 사이의 거리는 (나)에서가 (가)에서보다 멀다.', '(나)의 주머니를 찬물에 담그면 액화가 일어나 주머니의 부피가 줄어든다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3, wide: true,
      why: '뜨거운 물에서 액체 아세톤이 기화하면 입자 사이의 거리가 멀어져 부피가 늘어난다(ㄴ). 찬물에 담그면 기체가 다시 액체가 되어 부피가 줄어든다(ㄷ).',
      wrong: ['ㄱ. 새어 나가거나 새로 들어온 아세톤이 없으므로 입자의 수는 그대로이다. 달라진 것은 입자의 배열과 거리이다.'] },
    { ix: ['T09', 'graph', 4, 'core'], q: `그림은 고체 X를 일정한 세기로 가열하면서 온도를 잰 결과이다. ${Q}`,
      fig: 'mk4', cap: '고체 X의 가열 곡선',
      bogi: ['(나) 구간에서 X는 고체와 액체가 함께 있다.', '(다) 구간에서 X는 액체이다.', 'X의 양을 2배로 하여 같은 세기로 가열하면 (라) 구간의 온도가 높아진다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '(나)는 녹는점 40 ℃에서 고체가 액체로 되는 구간이고(ㄱ), (다)는 녹기를 마친 액체의 온도가 올라가는 구간이다(ㄴ).',
      wrong: ['ㄷ. 끓는점은 물질의 양과 관계없이 90 ℃로 같다. 끓는 데 걸리는 시간이 길어질 뿐이다.'] },
    { ix: ['T10', 'graph', 5, 'core'], q: `그림은 같은 종류의 액체 P와 Q를 같은 모양의 시험관에 담아 같은 곳에서 식히면서 온도를 잰 결과이다. P와 Q의 양은 서로 다르다. ${Q}`,
      fig: 'mk5', cap: 'P(실선)와 Q(점선)의 냉각 곡선',
      bogi: ['질량은 Q가 P보다 크다.', '4분일 때 P에는 액체와 고체가 함께 있고, Q는 모두 액체이다.', '응고하는 동안 방출한 열에너지의 양은 Q가 P보다 많다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4, wide: true,
      why: '양이 많을수록 천천히 식고 응고에 걸리는 시간이 길므로 Q의 질량이 크다(ㄱ). 4분에 P는 어는점 50 ℃에서 응고하고 있고 Q는 아직 50 ℃보다 높다(ㄴ). 같은 물질은 질량이 클수록 응고하면서 방출하는 열에너지가 많다(ㄷ).' },
    { ix: ['T12', 'graph', 4, 'core'], q: `그림은 큰 항아리 안에 작은 항아리를 넣고 그 사이에 모래를 채운 장치와, 맑고 건조한 여름날 그늘에서 잰 작은 항아리 속 온도이다. (가)는 마른 모래, (나)는 물에 젖은 모래를 채운 경우이며, 바깥 기온은 30 ℃이다. ${Q}`,
      fig: 'mk6', cap: '장치와 항아리 속 온도',
      bogi: ['(나)에서는 모래의 물이 증발하면서 열에너지를 흡수한다.', '(나)의 장치를 뚜껑이 꼭 닫힌 작은 상자에 넣으면 온도가 더 낮아진다.', '(나)의 온도가 낮아지는 것은 수증기가 물로 될 때 열에너지를 흡수하기 때문이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 0, wide: true,
      why: '젖은 모래의 물이 큰 항아리를 거쳐 증발하면서 둘레에서 열에너지를 흡수하므로 속이 시원해진다(ㄱ).',
      wrong: ['ㄴ. 좁은 상자 안은 곧 수증기로 가득 차 증발이 잘 일어나지 않는다. 바람이 잘 통해야 한다.', 'ㄷ. 물이 수증기로 될 때 열에너지를 흡수한다. 수증기가 물로 될 때에는 열에너지를 방출한다.'] },
  ],
};
