// m11-u01 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 렌즈 기술에서 감염병 예방까지
const mk1 = () => {
  const card = (x, y, n, a, b) => box(x, y, 90, 42, '#fff', 1.4, 6) + L(x + 45, y + (b ? 18 : 26), n + ' ' + a, { size: 11 }) + (b ? L(x + 45, y + 33, b, { size: 11 }) : '');
  let o = card(2, 8, '①', '렌즈를 만드는', '기술의 발달') + card(105, 8, '②', '현미경의', '발명') + card(208, 8, '③', '미생물의', '관찰');
  o += card(208, 72, '④', '감염병의 원인을', '알아냄') + card(105, 72, '⑤', '위생·예방', '방법의 발달');
  o += arr(92, 29, 105, 29) + arr(195, 29, 208, 29) + arr(253, 50, 253, 72) + arr(208, 93, 195, 93);
  return svg(300, 118, o);
};

// 2. 자동 급수 장치가 잰 흙의 수분
const mk2 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 270, y1: 140, xa: 0, xb: 5, ya: 0, yb: 70, xt: [0, 1, 2, 3, 4, 5], yt: [0, 10, 20, 30, 40, 50, 60, 70], xname: '시간(일)', yname: '흙의 수분(%)' });
  return svg(300, 174, G.g + G.pl([[0, 50], [1, 30], [1, 60], [3.5, 30], [3.5, 60], [5, 42]], { w: 2.4 }));
};

// 3. 곰팡이가 덮은 넓이
const mk3 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 284, y1: 140, xa: 0, xb: 4, ya: 0, yb: 80, yt: [0, 20, 40, 60, 80], yname: '곰팡이가 덮은 넓이(%)' });
  let o = '<defs><pattern id="m11u1h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><path d="M0 0V6" stroke="#2a241c" stroke-width="2.4"/></pattern></defs>' + G.g;
  [['(가)', 70, '25 ℃', 1], ['(나)', 12, '25 ℃', 0], ['(다)', 8, '5 ℃', 1], ['(라)', 0, '5 ℃', 0]].forEach(([n, v, t, wet], i) => {
    const x = G.X(i + 0.5) - 16;
    if (v) o += box(x, G.Y(v), 32, 140 - G.Y(v), wet ? 'url(#m11u1h)' : '#fff', 1.4);
    o += L(x + 16, G.Y(v) - 5, v + ' %', { size: 11 }) + L(x + 16, 155, n, { size: 11.5, w: 800 }) + L(x + 16, 168, t, { size: 11 });
  });
  o += box(166, 20, 14, 10, 'url(#m11u1h)', 1.2) + LS(184, 29, '물 뿌림', { size: 11 }) + box(232, 20, 14, 10, '#fff', 1.2) + LS(250, 29, '안 뿌림', { size: 11 });
  return svg(300, 172, o);
};

export const FIG = { mk1, mk2, mk3 };

const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const T = (head, ...rows) => ({ head, rows });

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T03', 'table', 3, 'core'], q: `다음은 고무 동력 자동차가 간 거리를 알아보는 탐구이다. 표는 조건을 바꾸어 가며 실험한 결과이다. ${Q}`,
      table: T(['실험', '고무줄 감은 횟수', '바퀴 지름(cm)', '차의 질량(g)', '간 거리(m)'], ['A', '10', '4', '100', '1.2'], ['B', '20', '4', '100', '2.5'], ['C', '20', '6', '100', '3.4'], ['D', '20', '6', '200', '2.1']),
      bogi: ['감은 횟수가 간 거리에 주는 영향을 알아보려면 A와 B를 비교한다.', 'B와 C를 비교할 때 조작 변인은 바퀴 지름이다.', 'A와 D를 비교하면 차의 질량이 클수록 멀리 간다는 결론을 내릴 수 있다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: 'A와 B는 감은 횟수만 다르고(ㄱ), B와 C는 바퀴 지름만 다르다(ㄴ). 알아보려는 조건 하나만 다른 두 실험을 견주어야 한다.',
      wrong: ['ㄷ. A와 D는 감은 횟수, 바퀴 지름, 질량이 모두 달라 질량의 영향이라고 말할 수 없다. 질량만 다른 C와 D를 견주면 질량이 클 때 덜 갔다.'] },
    { ix: ['T02', 'table', 3, 'core'], q: `민호는 「추가 무거울수록 10번 왕복하는 데 걸리는 시간이 짧아질 것이다」라는 가설을 세웠다. 표는 실에 추를 매달아 같은 높이에서 흔들며 잰 결과이다. ${Q}`,
      table: T(['실험', '실의 길이(cm)', '추의 질량(g)', '10번 왕복 시간(초)'], ['(가)', '25', '50', '10.0'], ['(나)', '25', '100', '10.0'], ['(다)', '100', '50', '20.1'], ['(라)', '100', '100', '20.1']),
      bogi: ['(가)와 (나)를 비교한 결과는 가설과 맞지 않는다.', '실의 길이를 4배로 하면 10번 왕복 시간은 4배가 된다.', '1번 왕복 시간을 바로 재는 것보다 10번 왕복 시간을 재어 10으로 나누면 오차를 줄일 수 있다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '실의 길이가 같은 (가)와 (나), (다)와 (라)는 추의 질량이 2배여도 시간이 같으므로 가설은 틀렸다(ㄱ). 시간을 재기 시작하고 멈출 때 생기는 차이를 10번에 나누어 가지므로 오차가 줄어든다(ㄷ).',
      wrong: ['ㄴ. 실의 길이가 25 cm에서 100 cm로 4배가 될 때 시간은 10.0초에서 20.1초로 약 2배가 되었다.'] },
    { ix: ['T05', 'figure', 3, 'core'], q: `그림은 렌즈를 만드는 기술에서 시작하여 일어난 일들을 차례로 나타낸 것이다. ${Q}`,
      fig: 'mk1', cap: '과학과 기술이 생활을 바꾼 과정',
      bogi: ['렌즈를 만드는 기술은 새로운 과학 지식을 얻는 데 도움을 주었다.', '새로 알게 된 과학 지식은 사람들의 생활을 바꾸는 데 쓰였다.', '이 과정에서 과학과 기술은 서로 영향을 주지 않고 따로 발전하였다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1, wide: true,
      why: '렌즈 기술로 현미경을 만들어 미생물을 보게 되었고(①→③, ㄱ), 감염병의 원인을 알게 된 지식이 위생과 예방 방법을 발달시켰다(④→⑤, ㄴ).',
      wrong: ['ㄷ. 기술이 발견을 돕고 발견이 다시 생활을 바꾸었으므로 과학과 기술은 서로 영향을 주며 발전하였다.'] },
    { ix: ['T06', 'graph', 4, 'core'], q: `어느 스마트 농장의 자동 급수 장치는 흙에 꽂은 감지기로 흙의 수분을 재어, 정해 둔 값까지 낮아지면 물을 준다. 그림은 5일 동안 잰 흙의 수분이다. ${Q}`,
      fig: 'mk2', cap: '흙의 수분 변화',
      bogi: ['이 장치는 흙의 수분이 30 %로 낮아지면 물을 주기 시작한다.', '5일 동안 장치가 물을 준 횟수는 3번이다.', '감지기가 고장 나 흙의 수분이 실제보다 높게 재어지면, 물을 주어야 할 때 주지 않을 수 있다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: '수분이 30 %까지 낮아진 1일과 3.5일에 곧바로 60 %로 올라갔다(ㄱ). 장치는 감지기의 값으로 판단하므로, 값이 실제보다 높게 나오면 흙이 말라도 물을 주지 않을 수 있다(ㄷ).',
      wrong: ['ㄴ. 수분이 갑자기 올라간 때는 1일과 3.5일의 2번이다. 처음 0일의 50 %는 물을 준 때가 아니다.'] },
    { ix: ['T07', 'table', 4, 'core'], q: `어느 학교에서 학교 밖에서 끌어다 쓰는 전기를 줄일 방안 A~C를 조사하였다. 학교가 쓸 수 있는 예산은 300만 원이고, 방안은 여러 개를 함께 고를 수 있다. ${Q}`,
      table: T(['방안', '내용', '드는 비용(만 원)', '한 해에 줄이는 전기(kWh)'], ['A', '전등을 LED 전등으로 바꾸기', '200', '2800'], ['B', '지붕에 태양광 발전기 설치', '1500', '5000'], ['C', '빈 교실의 전등 끄기 활동', '0', '900']),
      bogi: ['예산 안에서 고를 때 한 해에 줄일 수 있는 전기는 최대 3700 kWh이다.', '비용 100만 원마다 한 해에 줄이는 전기는 B가 A보다 많다.', 'C의 효과가 꾸준히 나타나려면 학교 구성원의 실천이 이어져야 한다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '300만 원으로는 B를 고를 수 없으므로 A와 C를 함께 골라 2800 + 900 = 3700 kWh를 줄인다(ㄱ). C는 기기가 아니라 사람의 행동에 달려 있다(ㄷ).',
      wrong: ['ㄴ. 100만 원마다 A는 2800 ÷ 2 = 1400 kWh, B는 5000 ÷ 15 ≒ 333 kWh를 줄인다.'] },
    { ix: ['T04', 'graph', 5, 'core'], q: `다음은 온도와 물기가 곰팡이의 자람에 주는 영향을 알아보는 탐구이다. 크기가 같은 식빵 조각 (가)~(라)를 그림의 온도와 조건으로 각각 밀폐 봉지에 넣어 어두운 곳에 두고, 7일 뒤 곰팡이가 덮은 넓이를 재었다. ${Q}`,
      fig: 'mk3', cap: '7일 뒤의 결과',
      bogi: ['온도의 영향만 알아보려면 (가)와 (라)를 비교해야 한다.', '두 온도에서 모두 물을 뿌린 식빵이 뿌리지 않은 식빵보다 곰팡이가 더 넓게 덮였다.', '온도를 25 ℃에서 5 ℃로 낮추었을 때 곰팡이가 덮은 넓이가 줄어든 정도는 물을 뿌린 쪽이 뿌리지 않은 쪽보다 크다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 4, wide: true,
      why: '25 ℃에서는 70 %와 12 %, 5 ℃에서는 8 %와 0 %로 물을 뿌린 쪽이 더 넓다(ㄴ). 온도를 낮출 때 줄어든 정도는 물을 뿌린 쪽이 70 − 8 = 62, 뿌리지 않은 쪽이 12 − 0 = 12이다(ㄷ).',
      wrong: ['ㄱ. (가)와 (라)는 온도와 물기가 모두 다르다. 온도만 다른 (가)와 (다), 또는 (나)와 (라)를 비교해야 한다.'] },
  ],
};
