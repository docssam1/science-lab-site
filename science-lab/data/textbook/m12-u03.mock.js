// m12-u03 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 2. 해마다 관측한 흑점 수
const mk2 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 276, y1: 142, xa: 2008, xb: 2019, ya: 0, yb: 130, xt: [2008, 2010, 2012, 2014, 2016, 2018], yt: [0, 20, 40, 60, 80, 100, 120], xname: '연도(년)', yname: '흑점 수(연평균 상댓값)' });
  const d = [4, 5, 25, 81, 85, 94, 113, 70, 40, 22, 7, 4].map((v, i) => [2008 + i, v]);
  return svg(300, 176, G.g + G.pl(d, { w: 2.4 }) + d.map(([x, v]) => dot(G.X(x), G.Y(v), 3)).join(''));
};
// 3. 북쪽 하늘의 별 일주 사진
const mk3 = () => {
  const cx = 150, cy = 92;
  const pt = (r, a) => [r1(cx + r * Math.cos(a * Math.PI / 180)), r1(cy - r * Math.sin(a * Math.PI / 180))];
  const arc = (r, a, w = 2) => { const p = pt(r, a), q = pt(r, a + 45); return `<path d="M${p[0]} ${p[1]}A${r} ${r} 0 0 0 ${q[0]} ${q[1]}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`; };
  let o = box(44, 6, 212, 138, '#fff', 1.4, 4) + dot(cx, cy, 4) + L(cx, cy + 19, '북극성', { size: 11 });
  [[24, 85], [34, 325], [45, 15], [62, 185], [50, 265], [76, 55], [80, 140]].forEach(([r, a]) => { if (!(r === 80)) o += arc(r, a, 1.5); });
  o += arc(68, 100, 2.6);
  const a = pt(68, 100), b = pt(68, 145);
  o += dot(a[0], a[1], 3.4) + dot(b[0], b[1], 3.4) + L(a[0] + 2, a[1] - 7, 'a', { size: 13, w: 800 }) + L(b[0] - 9, b[1] - 2, 'b', { size: 13, w: 800 });
  const m = pt(68, 122);
  o += L(m[0] - 7, m[1] - 8, 'S', { size: 13, w: 800 });
  o += line(44, 144, 256, 144, { w: 3 }) + L(150, 160, '북쪽 지평선', { size: 11 });
  return svg(300, 164, o);
};
// 4. 지구의 공전과 별자리
const mk4 = () => {
  const cx = 150, cy = 96, R = 50;
  let o = ring(cx, cy, R, 'none', 1.2) + circ(cx, cy, 13, GRAY, `stroke="${INK}" stroke-width="1.6"`) + L(cx, cy + 26, '태양', { size: 11 });
  o += circ(cx - R, cy, 7, INK) + L(cx - R - 15, cy + 4, 'A', { size: 13, w: 800 }) + circ(cx, cy + R, 7, INK) + L(cx + 16, cy + R + 4, 'B', { size: 13, w: 800 });
  const p = a => [r1(cx + R * Math.cos(a * Math.PI / 180)), r1(cy - R * Math.sin(a * Math.PI / 180))];
  const q = p(48);
  o += tri(q[0], q[1], -Math.sin(48 * Math.PI / 180), -Math.cos(48 * Math.PI / 180), 10, 5) + LS(q[0] + 8, q[1] - 6, '공전 방향', { size: 11 });
  o += L(cx, 16, '황소자리', { size: 12, w: 800 }) + L(36, cy + 4, '사자자리', { size: 12, w: 800 }) + L(cx, 188, '전갈자리', { size: 12, w: 800 }) + L(264, cy + 4, '물병자리', { size: 12, w: 800 });
  return svg(300, 194, o);
};
// 5. 해가 진 직후의 달 위치
const mk5 = () => {
  let o = `<path d="M20 104Q150 -38 280 104" fill="none" stroke="${SOFT}" stroke-width="1" stroke-dasharray="4 4"/>` + line(8, 104, 292, 104, { w: 2 });
  [[248, 70, '(가)'], [150, 33, '(나)'], [34, 89, '(다)']].forEach(([x, y, n]) => { o += ring(x, y, 9, '#fff', 1.6) + L(x, y + (y > 80 ? -14 : 23), n, { size: 12, w: 800 }); });
  o += L(30, 121, '동', { size: 12, w: 800 }) + L(150, 121, '남', { size: 12, w: 800 }) + L(270, 121, '서', { size: 12, w: 800 });
  return svg(300, 125, o);
};
// 6. 태양·지구·달의 위치
const mk6 = () => {
  const ex = 204, ey = 62;
  let o = `<path d="M8 12A64 64 0 0 1 8 112Z" fill="${GRAY}" stroke="${INK}" stroke-width="1.6"/>` + L(22, 66, '태양', { size: 11.5 });
  [30, 62, 94].forEach(y => { o += arr(58, y, 92, y, { w: 1.2 }); });
  o += ring(ex, ey, 50, 'none', 1.1) + circ(ex, ey, 14, GRAY, `stroke="${INK}" stroke-width="1.6"`) + L(ex, ey + 29, '지구', { size: 11 });
  o += ring(ex - 50, ey, 7, '#fff', 1.6) + L(ex - 62, ey + 4, 'A', { size: 13, w: 800 }) + ring(ex + 50, ey, 7, '#fff', 1.6) + L(ex + 62, ey + 4, 'B', { size: 13, w: 800 });
  return svg(300, 124, o);
};

export const FIG = { mk2, mk3, mk4, mk5, mk6 };

const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const T = (head, ...rows) => ({ head, rows });

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T02', 'table', 3, 'core'], q: `표는 태양계 행성 A~D의 특징을 나타낸 것이다. ${Q}`,
      table: T(['행성', '반지름(지구=1)', '질량(지구=1)', '고리'], ['A', '11.2', '318', '있음'], ['B', '0.95', '0.82', '없음'], ['C', '0.53', '0.11', '없음'], ['D', '9.4', '95', '있음']),
      bogi: ['A와 D는 목성형 행성이다.', 'A~D 중에서는 반지름이 큰 행성일수록 질량이 크다.', 'D의 표면은 지구처럼 단단한 암석으로 이루어져 있다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: 'A와 D는 반지름과 질량이 크고 고리가 있는 목성형 행성이다(ㄱ). 반지름이 11.2, 9.4, 0.95, 0.53으로 작아질 때 질량도 318, 95, 0.82, 0.11로 작아진다(ㄴ).',
      wrong: ['ㄷ. 목성형 행성인 D는 주로 가벼운 기체로 이루어져 단단한 표면이 없다.'] },
    { ix: ['T06', 'graph', 3, 'core'], q: `그림은 2008년부터 2019년까지 해마다 관측한 태양의 흑점 수를 나타낸 것이다. ${Q}`,
      fig: 'mk2', cap: '흑점 수의 변화',
      bogi: ['태양 활동은 2014년이 2009년보다 활발하였다.', '지구에서 자기 폭풍은 2009년 무렵보다 2014년 무렵에 자주 일어났을 것이다.', '흑점 수가 가장 적은 때는 약 11년 간격으로 나타났다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4, wide: true,
      why: '흑점이 많을 때 태양 활동이 활발하므로 2014년이 2009년보다 활발하였고(ㄱ), 이때 지구에서는 자기 폭풍과 오로라가 자주 나타난다(ㄴ). 흑점 수는 2008년 무렵과 2019년 무렵에 가장 적었다(ㄷ).' },
    { ix: ['T08', 'figure', 3, 'core'], q: `그림은 우리나라에서 북쪽 하늘의 별을 일정한 시간 동안 촬영한 사진을 옮겨 그린 것이다. 별 S가 a와 b 사이에 남긴 호의 중심각은 45°이다. ${Q}`,
      fig: 'mk3', cap: '북쪽 하늘의 별이 남긴 자취',
      bogi: ['촬영한 시간은 3시간이다.', '촬영하는 동안 별 S는 a에서 b 쪽으로 움직였다.', '별이 이와 같이 움직여 보이는 것은 지구가 태양 둘레를 공전하기 때문이다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1, wide: true,
      why: '별은 1시간에 15°씩 돌므로 45°는 3시간이다(ㄱ). 북쪽 하늘의 별은 북극성을 중심으로 시계 반대 방향으로 돈다(ㄴ).',
      wrong: ['ㄷ. 하루 동안의 일주 운동은 지구가 자전하기 때문에 나타난다.'] },
    { ix: ['T09', 'figure', 4, 'core'], q: `그림은 태양 둘레를 공전하는 지구의 위치 A, B와 황도 부근의 별자리를 나타낸 것이다. ${Q}`,
      fig: 'mk4', cap: '지구의 공전과 별자리',
      bogi: ['지구가 A에 있을 때 태양은 물병자리 방향에 있다.', '지구가 B에 있을 때 한밤중에 남쪽 하늘에서 전갈자리를 볼 수 있다.', '지구가 A에서 B로 가는 동안 태양은 별자리 사이를 물병자리에서 사자자리 쪽으로 옮겨 간다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: 'A에서 태양을 바라보면 그 뒤에 물병자리가 있다(ㄱ). 한밤중에는 태양의 반대쪽을 보므로 B에서는 전갈자리가 남쪽 하늘에 보인다(ㄴ).',
      wrong: ['ㄷ. B에서 태양은 황소자리 방향에 있다. 태양은 물병자리에서 황소자리 쪽으로 옮겨 간다.'] },
    { ix: ['T12', 'figure', 5, 'core'], q: `그림의 (가)~(다)는 한 달 안의 서로 다른 날 해가 진 직후에 관측한 달의 위치이다. (단, 달의 모양은 나타내지 않았다.) ${Q}`,
      fig: 'mk5', cap: '해가 진 직후의 달의 위치',
      bogi: ['음력 날짜는 (가), (나), (다)의 순서로 늦다.', '(나)의 달은 왼쪽 절반이 밝게 보인다.', '(다)의 달은 한밤중에 남쪽 하늘에서 볼 수 있다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '해가 진 직후 달은 (가) 서쪽(초승달), (나) 남쪽(상현달), (다) 동쪽(보름달)에 보이므로 날짜는 (가)→(나)→(다) 순서이다(ㄱ). 동쪽에서 뜬 보름달은 한밤중에 남쪽 하늘에 온다(ㄷ).',
      wrong: ['ㄴ. (나)는 상현달이므로 오른쪽 절반이 밝게 보인다.'] },
    { ix: ['T13', 'figure', 4, 'core'], q: `그림은 태양, 지구, 달의 위치 관계를 지구의 북극 위에서 내려다본 것이다. (단, 크기와 거리의 비는 무시한다.) ${Q}`,
      fig: 'mk6', cap: '달의 위치 A와 B',
      bogi: ['달이 A에 있을 때 태양의 전체 또는 일부가 가려지는 현상이 일어날 수 있다.', '달이 B에 있을 때 일어나는 월식은 지구에서 밤인 지역이면 볼 수 있다.', '달이 A에 있을 때는 음력 15일 무렵이다.'],
      choices: ['ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1, wide: true,
      why: '달이 태양과 지구 사이에 있는 A에서는 일식이 일어날 수 있다(ㄱ). B에서 달이 지구의 그림자에 들어가면 월식이 일어나며, 밤인 지역 어디에서나 볼 수 있다(ㄴ).',
      wrong: ['ㄷ. A는 달이 태양과 같은 방향에 있는 음력 1일 무렵(삭)이다.'] },
  ],
};
