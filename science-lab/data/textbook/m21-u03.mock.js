// m21-u03 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 입사각과 굴절각
const mk1 = () => {
  const G = graph({ x0: 30, y0: 32, x1: 252, y1: 156, xb: 70, yb: 50, xt: [10, 20, 30, 40, 50, 60, 70], yt: [10, 20, 30, 40, 50], xname: '입사각(°)', yname: '굴절각(°)' });
  const a = [[0, 0], [20, 14.9], [40, 28.9], [60, 40.6]], b = [[0, 0], [20, 13.2], [40, 25.4], [60, 35.3]];
  let o = G.g + path(G.pts(a), { c: RED, w: 2.4 }) + path(G.pts(b), { c: BLU, w: 2.4, dash: '7 4' }) + a.slice(1).map(([x, y]) => dot(G.X(x), G.Y(y), 3, RED)).join('') + b.slice(1).map(([x, y]) => rect(G.X(x) - 3, G.Y(y) - 3, 6, 6, BLU, '')).join('');
  o += LS(G.X(60) + 7, G.Y(40.6) - 2, '(가)', { fill: RED }) + LS(G.X(60) + 7, G.Y(35.3) + 10, '(나)', { fill: BLU });
  return svg(300, 188, o);
};

// 2. 상자 속 광학 도구
const mk2 = () => {
  let o = '';
  const seg = (x1, y1, x2, y2, dash = '', t = 0.62) => { const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n; return line(x1, y1, x2, y2, { w: 1.4, dash }) + tri(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, ux, uy, INK, 6, 3); };
  const bx = (x, y, name) => rect(x, y, 26, 64, '#d9d4c8') + L(x + 13, y + 37, '?', { size: 13 }) + L(x + 13, y + 80, name, { size: 12.5 });
  // (가) 통과한 뒤 모임, (나) 통과한 뒤 퍼짐
  for (const d of [-18, 0, 18]) {
    o += seg(6, 40 + d, 46, 40 + d) + seg(72, 40 + d, 132, 40 - d * 0.55, '', 0.45);
    o += seg(166, 40 + d, 206, 40 + d) + seg(232, 40 + d, 290, 40 + d * 1.9);
  }
  o += bx(46, 8, '(가)') + bx(206, 8, '(나)');
  // (다) 되돌아 나오며 한 점에 모임(들어간 빛은 실선, 되돌아 나온 빛은 점선)
  for (const d of [-22, 22]) o += seg(60, 140 + d, 206, 140 + d) + seg(206, 140 + d, 154, 140, '5 3') + line(154, 140, 128, 140 - d / 2, { w: 1.4, dash: '5 3' });
  o += bx(206, 108, '(다)');
  return svg(300, 194, o);
};

// 4. 소리의 파형
const mk4 = () => {
  const wave = (x0, y0, name, amp, cyc, rich) => {
    let o = rect(x0, y0, 134, 62, '#fff', `stroke="${INK}" stroke-width="1"`) + line(x0, y0 + 31, x0 + 134, y0 + 31, { c: GRID, w: 1 });
    for (let k = 1; k < 4; k++) o += line(x0 + k * 33.5, y0, x0 + k * 33.5, y0 + 62, { c: GRID, w: 1 });
    const pts = [];
    for (let i = 0; i <= 134; i++) { const t = i / 134 * cyc * 2 * Math.PI; const v = rich ? (Math.sin(t) + 0.45 * Math.sin(3 * t)) / 1.033 : Math.sin(t); pts.push([x0 + i, y0 + 31 - v * amp]); }
    return o + path(pts, { w: 1.8 }) + L(x0 + 67, y0 + 77, name, { size: 12.5 });
  };
  return svg(300, 168, wave(8, 4, 'A', 22, 2) + wave(156, 4, 'B', 11, 2) + wave(8, 86, 'C', 22, 4) + wave(156, 86, 'D', 22, 2, true));
};

// 5. 파동의 모습(위치)과 한 점의 진동(시간)
const mk5 = () => {
  const one = (top, xname, xt, xb, per, title) => {
    const G = graph({ x0: 30, y0: top + 30, x1: 262, y1: top + 110, xa: 0, xb, ya: -4, yb: 4, xt: [], yt: [-3, 3] });
    let o = G.g + line(G.X(0), G.Y(0), G.X(xb), G.Y(0), { c: INK, w: 0.9, dash: '3 3' });
    for (const v of xt) o += line(G.X(v), G.Y(-4), G.X(v), G.Y(4), { c: GRID, w: 0.9 }) + L(G.X(v), G.Y(-4) + 12, String(v), { size: 11, w: 600 });
    const pts = []; for (let i = 0; i <= 160; i++) { const x = xb * i / 160; pts.push([G.X(x), G.Y(3 * Math.sin(x / per * 2 * Math.PI))]); }
    return o + path(pts, { c: RED, w: 2.2 }) + LS(2, top + 14, title, { size: 11 }) + LE(298, top + 127, xname, { size: 11 });
  };
  return svg(300, 262, one(0, '위치(m)', [2, 4, 6, 8], 9, 4, '(가) 어느 순간 · 변위(cm)') + one(128, '시간(초)', [1, 2, 3, 4], 4.5, 2, '(나) 한 점의 진동 · 변위(cm)'));
};

export const FIG = { mk1, mk2, mk4, mk5 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T03', 'graph', 3, 'core'], q: '그림은 빛이 공기에서 투명한 물질 (가), (나)로 들어갈 때 입사각에 따른 굴절각이다. ' + Q, fig: 'mk1',
      bogi: ['입사각이 커지면 굴절각도 커진다.', '입사각이 같을 때 빛이 꺾이는 정도는 (가)가 (나)보다 크다.', '입사각이 40°일 때 (가)의 표면에서 반사각은 40°이다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: '두 그래프 모두 입사각이 커질수록 굴절각이 커진다. 반사각은 어느 물질의 표면에서나 입사각과 같다.',
      wrong: ['ㄴ. 입사각이 같을 때 굴절각은 (가)가 더 크다. 덜 꺾인 것이므로 꺾이는 정도는 (나)가 크다.'], wide: true },
    { ix: ['T06', 'figure', 3, 'core'], q: '그림은 거울이나 렌즈가 하나씩 든 상자 (가)~(다)에 나란한 빛을 비추었을 때의 결과이다. 실선은 들어가는 빛과 상자를 통과해 나온 빛, 점선은 되돌아 나온 빛이다. ' + Q, fig: 'mk2',
      bogi: ['(나)에 든 도구로 가까이 있는 글자를 보면 크게 보인다.', '(가)에 든 것은 볼록 렌즈이다.', '(다)에 든 도구는 자동차 전조등의 반사경으로 쓸 수 있다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3,
      why: '(가)는 빛이 통과한 뒤 모이므로 볼록 렌즈, (다)는 반사한 뒤 모이므로 오목 거울이다. 오목 거울은 전조등의 반사경으로 쓴다.',
      wrong: ['ㄱ. (나)는 빛이 통과한 뒤 퍼지므로 오목 렌즈이고, 오목 렌즈로 보면 작게 보인다.'], wide: true },
    { ix: ['T05', 'table', 4, 'core'], q: '표는 광학 도구 P~S에 빛이 어떻게 진행하는지와, 물체를 가까이 또는 멀리 두었을 때 보이는 상을 나타낸 것이다. P~S는 볼록 거울, 오목 거울, 볼록 렌즈, 오목 렌즈 가운데 하나씩이다. ' + Q,
      table: T(['도구', '빛', '가까이 둘 때', '멀리 둘 때'], ['P', '통과', '바로, 크게', '거꾸로'], ['Q', '반사', '바로, 작게', '바로, 작게'], ['R', '반사', '바로, 크게', '거꾸로'], ['S', '통과', '바로, 작게', '바로, 작게']),
      bogi: ['P에 나란한 빛을 비추면 빛이 한 점에 모인다.', 'Q는 넓은 범위를 비추는 굽은 길의 거울로 알맞다.', 'R와 S에 나란한 빛을 비추면 둘 다 빛이 퍼진다.'],
      choices: ['ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: 'P는 볼록 렌즈, Q는 볼록 거울, R는 오목 거울, S는 오목 렌즈이다. 볼록 렌즈는 빛을 모으고, 볼록 거울은 넓은 범위를 비춘다.',
      wrong: ['ㄷ. 오목 거울(R)은 나란한 빛을 모으고, 오목 렌즈(S)만 퍼지게 한다.'], wide: true },
    { ix: ['T13', 'graph', 3, 'core'], q: '그림은 같은 시간 눈금과 같은 세로 눈금으로 나타낸 소리 A~D의 파형이다. ' + Q, fig: 'mk4',
      bogi: ['B는 A와 높이가 같고 A보다 작은 소리이다.', 'C의 진동수는 A의 2배이다.', 'D는 A와 높이와 크기가 같지만 음색이 다르다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4,
      why: 'B는 A와 진동 횟수가 같고 진폭이 작다. C는 같은 시간에 A의 2배로 진동한다. D는 진동 횟수와 진폭이 A와 같고 파형의 모양만 다르다.',
      wrong: [], wide: true },
    { ix: ['T12', 'graph', 4, 'core'], q: '그림 (가)는 어느 파동의 한 순간의 모습이고, (나)는 이 파동이 지날 때 매질의 한 점이 진동하는 모습을 시간에 따라 나타낸 것이다. ' + Q, fig: 'mk5',
      bogi: ['진폭은 6 cm이다.', '파장은 4 m이다.', '진동수는 0.5 Hz이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 4,
      why: '(가)에서 마루와 다음 마루 사이의 거리(파장)는 4 m이다. (나)에서 주기는 2초이므로 진동수는 1 ÷ 2 = 0.5 Hz이다.',
      wrong: ['ㄱ. 진폭은 진동의 중심에서 마루까지의 거리이므로 3 cm이다.'], wide: true },
    { ix: ['T10', 'table', 5, 'core'], q: '표는 어느 화면의 ㉠~㉢ 부분에서 켜진 화소의 빛을 나타낸 것이다(○: 켜짐, ×: 꺼짐). 어두운 방에서 흰 빛 아래에서 노란색인 종이를 각 부분의 빛으로 비추었다. (단, 노란 종이는 빨간빛과 초록빛만 반사한다.) ' + Q,
      table: T(['부분', '빨간빛', '초록빛', '파란빛'], ['㉠', '○', '○', '×'], ['㉡', '×', '○', '○'], ['㉢', '×', '×', '○']),
      bogi: ['㉠은 노란색으로 보인다.', '㉡의 빛을 비추면 종이는 초록색으로 보인다.', '㉢의 빛을 비추면 종이는 파란색으로 보인다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: '빨간빛과 초록빛을 합성하면 노란색이다. ㉡의 초록빛과 파란빛 가운데 노란 종이가 반사하는 것은 초록빛뿐이다.',
      wrong: ['ㄷ. 노란 종이는 파란빛을 반사하지 않으므로 검게 보인다.'], wide: true },
  ],
};
