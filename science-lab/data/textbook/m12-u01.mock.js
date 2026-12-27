// m12-u01 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 모눈 위의 힘
const mk1 = () => {
  const u = 24, ox = 164, oy = 52;
  let o = '';
  for (let i = -6; i <= 5; i++) o += line(ox + i * u, 8, ox + i * u, 96, { c: GRID, w: 0.9 });
  for (let j = -2; j <= 2; j++) o += line(ox - 6 * u, oy + j * 22, ox + 5 * u, oy + j * 22, { c: GRID, w: 0.9 });
  o += box(ox - 12, oy - 12, 24, 24, GRAY, 1.6, 2) + dot(ox, oy);
  o += arr(ox, oy - 8, ox + 3 * u, oy - 8, { w: 2.2 }) + L(ox + 3 * u + 12, oy - 4, 'F₁', { size: 13, w: 800 });
  o += arr(ox, oy, ox - 5 * u, oy, { w: 2.2 }) + L(ox - 5 * u - 14, oy + 4, 'F₂', { size: 13, w: 800 });
  o += arr(ox, oy + 8, ox + 2 * u, oy + 8, { w: 2.2 }) + L(ox + 2 * u + 12, oy + 18, 'F₃', { size: 13, w: 800 });
  o += line(ox - 6 * u + 0, 108, ox - 5 * u, 108, { w: 1.6 }) + line(ox - 6 * u, 103, ox - 6 * u, 113, { w: 1.4 }) + line(ox - 5 * u, 103, ox - 5 * u, 113, { w: 1.4 }) + LS(ox - 5 * u + 6, 112, '모눈 한 칸의 길이 = 2 N', { size: 11 });
  return svg(300, 118, o);
};
// 3. 일정한 시간 간격으로 찍은 물체의 위치
const mk3 = () => {
  const row = (y, name, xs) => LS(2, y + 4, name, { size: 12, w: 800 }) + line(30, y + 9, 290, y + 9, { c: SOFT, w: 1.1 }) + xs.map(x => circ(x, y, 7, INK)).join('');
  let o = row(16, '(가)', [42, 82, 122, 162, 202, 242, 282]) + row(52, '(나)', [42, 52, 72, 102, 142, 192, 252]) + arr(130, 34, 180, 34, { w: 1.3 }) + L(214, 38, '운동 방향', { size: 11 });
  const cx = 150, cy = 120, R = 40;
  o += LS(2, cy + 4, '(다)', { size: 12, w: 800 }) + ring(cx, cy, R, 'none', 1.1);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; o += circ(r1(cx + R * Math.cos(a)), r1(cy - R * Math.sin(a)), 7, INK); }
  o += dot(cx, cy, 2);
  return svg(300, 170, o);
};
// 4. 용수철의 길이
const mk4 = () => {
  const G = graph({ x0: 38, y0: 30, x1: 270, y1: 144, xa: 0, xb: 6, ya: 8, yb: 24, xt: [0, 1, 2, 3, 4, 5, 6], yt: [8, 10, 12, 14, 16, 18, 20, 22, 24], xname: '매단 추의 무게(N)', yname: '용수철 전체 길이(cm)' });
  return svg(300, 178, G.g + G.pl([[0, 10], [6, 22]], { w: 2.4 }) + G.pl([[0, 14], [6, 20]], { w: 2.2, dash: '6 3' }) + LS(G.X(6) + 8, G.Y(22) + 4, 'P', { size: 13, w: 800 }) + LS(G.X(6) + 8, G.Y(20) + 8, 'Q', { size: 13, w: 800 }));
};
// 5. 용수철저울에 매단 추를 물에 넣기
const mk5 = () => {
  let o = line(8, 8, 292, 8, { w: 2.4 });
  [['(가)', '5 N', 62], ['(나)', '4 N', 70], ['(다)', '3 N', 100], ['(라)', '3 N', 120]].forEach(([n, v, y], i) => {
    const cx = 40 + i * 73;
    o += line(cx, 8, cx, 14, { w: 1.2 }) + box(cx - 15, 14, 30, 26, '#fff', 1.5, 4) + L(cx, 31.5, v, { size: 11.5, w: 800 }) + line(cx, 40, cx, y, { w: 1.1 });
    if (i) o += rect(cx - 27, 82, 54, 66, '#ebe7dc') + line(cx - 27, 82, cx + 27, 82, { w: 1.2 });
    if (i) o += `<path d="M${cx - 28} 66V148H${cx + 28}V66" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
    o += box(cx - 11, y, 22, 24, GRAY, 1.5, 2) + L(cx, 164, n, { size: 12, w: 800 });
  });
  return svg(300, 170, o);
};
// 6. 바닥에 실로 묶은 공
const mk6 = () => {
  const tank = (x) => rect(x, 30, 110, 92, '#ebe7dc') + line(x, 30, x + 110, 30, { w: 1.2 }) + `<path d="M${x} 10V122H${x + 110}V10" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  let o = tank(24) + tank(166);
  o += line(79, 87, 79, 122, { w: 1.6 }) + ring(79, 70, 17, '#fff', 1.6) + LS(100, 108, '실', { size: 11 }) + line(98, 104, 81, 102, { w: 0.9 });
  // 부력 4 N = 완전히 잠겼을 때의 2/3 → 공 부피의 2/3가 잠기게 그린다(잠긴 깊이 ≒ 1.23r)
  o += ring(221, 34, 17, '#fff', 1.6) + `<path d="M204.5 30A17 17 0 1 0 237.5 30Z" fill="#ebe7dc" stroke="${INK}" stroke-width="1.6"/>`;
  o += L(79, 140, '(가) 실로 묶음', { size: 12, w: 800 }) + L(221, 140, '(나) 실을 끊은 뒤', { size: 12, w: 800 });
  return svg(300, 146, o);
};

export const FIG = { mk1, mk3, mk4, mk5, mk6 };

const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const T = (head, ...rows) => ({ head, rows });

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T03', 'figure', 3, 'core'], q: `그림은 마찰이 없는 수평면에 정지해 있는 물체에 작용하는 수평 방향의 세 힘 F₁~F₃을 모눈 위에 나타낸 것이다. 세 힘은 한 직선에 나란하며, 겹치지 않게 그렸다. ${Q}`,
      fig: 'mk1', cap: '물체에 작용하는 세 힘',
      bogi: ['F₂의 크기는 10 N이다.', '물체는 계속 정지해 있다.', 'F₃만 없애면 물체에 작용하는 합력의 방향은 왼쪽이고 크기는 4 N이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4, wide: true,
      why: 'F₁은 오른쪽 6 N, F₂는 왼쪽 10 N(ㄱ), F₃은 오른쪽 4 N이다. 합력이 0이므로 정지한 물체는 계속 정지해 있다(ㄴ). F₃을 없애면 왼쪽 10 N과 오른쪽 6 N이 남아 합력은 왼쪽 4 N이다(ㄷ).' },
    { ix: ['T10', 'table', 3, 'core'], q: `다음은 마찰력의 크기에 영향을 주는 조건을 알아보는 탐구이다. 같은 나무 도막을 판 위에 놓고 힘 센서로 수평하게 당겨, 도막이 움직이기 시작할 때의 힘을 재었다. ${Q}`,
      table: T(['실험', '판의 종류', '나무 도막의 수(개)', '움직이기 시작할 때 힘(N)'], ['A', '나무판', '1', '2.0'], ['B', '사포판', '1', '3.2'], ['C', '나무판', '2', '4.0'], ['D', '사포판', '2', '6.4']),
      bogi: ['접촉면이 거칠수록 마찰력이 크다는 것은 A와 B를 비교하여 알 수 있다.', '물체가 무거울수록 마찰력이 크다는 것은 A와 C를 비교하여 알 수 있다.', 'A에서 나무 도막을 1.5 N의 힘으로 당길 때 마찰력의 크기는 2.0 N이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: 'A와 B는 판의 종류만 다르고(ㄱ), A와 C는 도막의 수, 곧 무게만 다르다(ㄴ).',
      wrong: ['ㄷ. 1.5 N으로 당기면 도막은 움직이지 않는다. 정지해 있으므로 마찰력은 당기는 힘과 크기가 같은 1.5 N이다.'] },
    { ix: ['T14', 'figure', 3, 'core'], q: `그림은 세 물체 (가)~(다)의 위치를 일정한 시간 간격으로 나타낸 것이다. (가), (나)는 직선 위에서 오른쪽으로, (다)는 원을 따라 움직인다. ${Q}`,
      fig: 'mk3', cap: '일정한 시간 간격으로 본 운동',
      bogi: ['(가)에 작용하는 알짜힘은 0이다.', '(나)에 작용하는 알짜힘의 방향은 운동 방향과 같다.', '(다)는 빠르기가 일정하므로 작용하는 알짜힘이 0이다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1, wide: true,
      why: '(가)는 빠르기와 방향이 일정하므로 알짜힘이 0이고(ㄱ), (나)는 같은 시간 동안 간 거리가 점점 늘어 빨라지므로 운동 방향으로 알짜힘이 작용한다(ㄴ).',
      wrong: ['ㄷ. 원을 따라 움직이면 운동 방향이 계속 바뀐다. 운동 상태가 변하므로 알짜힘은 0이 아니다.'] },
    { ix: ['T08', 'graph', 4, 'core'], q: `그림은 용수철 P, Q에 추를 매달았을 때 추의 무게에 따른 용수철 전체 길이이다. (단, 용수철의 무게는 무시하고, 탄성 한계 안에서 실험한다.) ${Q}`,
      fig: 'mk4', cap: 'P(실선)와 Q(점선)의 길이',
      bogi: ['추를 매달지 않았을 때의 길이는 Q가 P보다 길다.', '같은 무게의 추를 매달 때 늘어난 길이는 P가 Q의 2배이다.', '무게가 8 N인 추를 매달면 전체 길이는 Q가 P보다 길다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '0 N일 때 P는 10 cm, Q는 14 cm이다(ㄱ). 1 N마다 P는 2 cm, Q는 1 cm씩 늘어난다(ㄴ).',
      wrong: ['ㄷ. 8 N일 때 P는 10 + 2 × 8 = 26 cm, Q는 14 + 1 × 8 = 22 cm로 P가 더 길다.'] },
    { ix: ['T11', 'figure', 4, 'core'], q: `그림은 용수철저울에 같은 추를 매달아 (가) 공기 중에서, (나) 절반쯤 물에 잠기게, (다) 완전히 잠기게, (라) 더 깊이 잠기게 하였을 때 저울의 눈금이다. (단, 추는 바닥에 닿지 않고, 실의 무게와 부피는 무시한다.) ${Q}`,
      fig: 'mk5', cap: '잠긴 정도와 저울의 눈금',
      bogi: ['(다)에서 추가 받는 부력의 크기는 (나)에서의 2배이다.', '(라)에서 추가 받는 부력은 (다)에서보다 크다.', '(다)에서 추에 작용하는 중력의 크기는 5 N이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '부력은 공기 중 눈금에서 물속 눈금을 뺀 값이다. (나)는 1 N, (다)는 2 N이다(ㄱ). 물에 잠겨도 추에 작용하는 중력은 5 N 그대로이다(ㄷ).',
      wrong: ['ㄴ. (다)와 (라)의 눈금이 3 N으로 같으므로 부력은 2 N으로 같다. 완전히 잠긴 뒤에는 깊이가 달라도 부력이 같다.'] },
    { ix: ['T15', 'figure', 5, 'core'], q: `그림 (가)는 무게가 4 N인 공을 수조 바닥에 실로 묶어 물에 완전히 잠기게 한 것이고, (나)는 실을 끊은 뒤 공이 물 위에 일부만 잠긴 채 정지한 것이다. (가)에서 공이 받는 부력은 6 N이다. ${Q}`,
      fig: 'mk6', cap: '실을 끊기 전과 끊은 뒤',
      bogi: ['(가)에서 실은 공을 위쪽으로 당긴다.', '실을 끊은 직후 공에 작용하는 알짜힘은 위쪽으로 2 N이다.', '(나)에서 공이 받는 부력의 크기는 4 N이다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 4, wide: true,
      why: '끊은 직후에는 위로 부력 6 N, 아래로 중력 4 N이 작용하여 알짜힘은 위로 2 N이다(ㄴ). (나)에서는 정지해 있으므로 부력이 중력과 같은 4 N이다(ㄷ).',
      wrong: ['ㄱ. (가)에서 위로 6 N, 아래로 4 N이 작용하는데 공이 정지해 있으므로 실은 아래쪽으로 2 N의 힘으로 당긴다.'] },
  ],
};
