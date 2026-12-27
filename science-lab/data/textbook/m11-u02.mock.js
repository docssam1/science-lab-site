// m11-u02 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 2. 동물과 식물의 구성 단계
const mk2 = () => {
  const b = (x, y, t, mark) => box(x, y, 42, 26, mark ? GRAY : '#fff', 1.4, 5) + L(x + 21, y + 17.5, t, { size: 11.5, w: mark ? 800 : 700 });
  const row = (y, name, list) => LS(2, y + 17.5, name, { size: 11.5, w: 800 }) + list.map(([t, m], i) => {
    const x = 34 + i * 54;
    return b(x, y, t, m) + (i < list.length - 1 ? arr(x + 42, y + 13, x + 54, y + 13) : '');
  }).join('');
  return svg(300, 82, row(8, '동물', [['세포'], ['㉠', 1], ['기관'], ['㉡', 1], ['개체']]) + row(48, '식물', [['세포'], ['조직'], ['㉢', 1], ['기관'], ['개체']]));
};

// 3. 같은 표본을 대물렌즈만 바꾸어 본 모습
const mk3 = () => {
  const R = 70, cy = 78;
  const view = (cx, n, h, id, name) => {
    const w = 2 * R / n, rows = Math.ceil(R / h) + 1;
    let cells = '';
    for (let j = -rows; j <= rows; j++) {
      const off = (j % 2) ? w / 2 : 0;
      for (let i = -1; i <= n; i++) {
        const x = cx - R + i * w + off, y = cy - h / 2 + j * h;
        cells += box(x, y, w, h, j === 0 ? '#d3cab4' : '#fff', j === 0 ? 1.7 : 0.9) + (n < 4 ? ring(x + w * 0.55, y + h / 2, Math.min(w, h) * 0.17, GRAY, 0.9) : '');
      }
    }
    return `<clipPath id="${id}">${circ(cx, cy, R, '#000')}</clipPath><g clip-path="url(#${id})">${cells}</g>` + circ(cx, cy, R, 'none', `stroke="${INK}" stroke-width="3"`)
      + L(cx, cy + R + 17, name, { size: 12, w: 800 });
  };
  return svg(300, 170, view(74, 8, 14, 'm11u2va', '(가) 100배') + view(226, 2, 56, 'm11u2vb', '(나)'));
};

// 5. 호수의 물고기 수 변화
const mk5 = () => {
  const G = graph({ x0: 38, y0: 32, x1: 280, y1: 140, xa: 0, xb: 8, ya: 0, yb: 900, xt: [0, 2, 4, 6, 8], yt: [0, 200, 400, 600, 800], xname: '지난 시간(년)', yname: '잡힌 수(마리)' });
  const a = [[0, 800], [2, 760], [4, 520], [6, 300], [8, 220]], c = [[0, 10], [2, 60], [4, 180], [6, 280], [8, 300]];
  let o = G.g + G.pl(a, { w: 2.4 }) + G.pl(c, { w: 2.2, dash: '6 3' });
  a.forEach(([x, v]) => { o += dot(G.X(x), G.Y(v)); });
  c.forEach(([x, v]) => { o += ring(G.X(x), G.Y(v), 3); });
  o += line(150, 18, 172, 18, { w: 2.4 }) + dot(161, 18) + LS(177, 22, '토종', { size: 11 }) + line(214, 18, 236, 18, { w: 2.2, dash: '6 3' }) + ring(225, 18, 3) + LS(241, 22, '큰입배스', { size: 11 });
  return svg(300, 174, o);
};

export const FIG = { mk2, mk3, mk5 };

const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const T = (head, ...rows) => ({ head, rows });

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T02', 'table', 3, 'core'], q: `표는 세포 (가)~(다)를 관찰한 결과이다. (가)~(다)는 사람의 입안 상피 세포, 검정말의 잎 세포, 양파의 표피 세포를 순서 없이 나타낸 것이다. (단, ○는 있음, ×는 없음이다.) ${Q}`,
      table: T(['세포', '핵', '세포벽', '엽록체'], ['(가)', '○', '×', '×'], ['(나)', '○', '○', '×'], ['(다)', '○', '○', '○']),
      bogi: ['(가)는 사람의 입안 상피 세포이다.', '(나)는 엽록체가 없으므로 동물 세포이다.', '(다)에는 마이토콘드리아가 있다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '세포벽이 없는 (가)가 동물 세포인 입안 상피 세포이다(ㄱ). (다)는 엽록체가 있는 검정말 잎 세포이며, 마이토콘드리아는 동물 세포와 식물 세포에 모두 있다(ㄷ).',
      wrong: ['ㄴ. (나)는 세포벽이 있으므로 식물 세포(양파 표피 세포)이다. 식물 세포에도 양파 표피 세포처럼 엽록체가 없는 것이 있다.'] },
    { ix: ['T05', 'figure', 3, 'core'], q: `그림은 동물과 식물의 몸이 이루어지는 단계를 나타낸 것이다. ${Q}`,
      fig: 'mk2', cap: '동물과 식물의 구성 단계',
      bogi: ['㉡은 관련된 일을 하는 기관들이 모인 단계이다.', '사람의 위는 ㉠에 해당한다.', '식물의 잎은 ㉢에 해당한다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 0, wide: true,
      why: '㉠은 조직, ㉡은 기관계, ㉢은 조직계이다. 기관계는 위·작은창자처럼 관련된 일을 하는 기관이 모인 단계로 동물에만 있다(ㄱ).',
      wrong: ['ㄴ. 위는 여러 조직이 모인 기관이다.', 'ㄷ. 잎은 조직계가 모여 이루어진 기관이다.'] },
    { ix: ['T04', 'figure', 4, 'core'], q: `그림의 (가)는 접안렌즈 10배, 대물렌즈 10배로 어떤 표본을 관찰한 모습이고, (나)는 대물렌즈만 바꾸어 같은 곳을 관찰한 모습이다. (단, 색칠한 줄의 세포 크기는 모두 같다.) ${Q}`,
      fig: 'mk3', cap: '현미경 시야',
      bogi: ['(나)에서 쓴 대물렌즈의 배율은 40배이다.', '(나)의 현미경 배율은 400배이다.', '(나)는 (가)보다 표본의 넓은 부분이 보이고 시야가 밝다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: '시야의 지름에 걸친 세포가 8개에서 2개로 줄었으므로 (나)는 (가)를 4배 확대한 것이다. 접안렌즈는 그대로이므로 대물렌즈는 40배(ㄱ)이고, 전체 배율은 10 × 40 = 400배이다(ㄴ).',
      wrong: ['ㄷ. 배율을 높이면 보이는 범위가 좁아지고 시야는 어두워진다.'] },
    { ix: ['T07', 'table', 4, 'core'], q: `표는 넓이가 같은 두 지역 (가), (나)에 사는 나무의 종류(A~E)와 수를 조사한 것이다. ${Q}`,
      table: T(['종', 'A', 'B', 'C', 'D', 'E'], ['(가)', '4', '4', '4', '4', '4'], ['(나)', '16', '2', '2', '0', '0']),
      bogi: ['조사한 나무의 전체 수는 (가)와 (나)가 같다.', '생물다양성은 (나)가 (가)보다 크다.', '종 A만 걸리는 병이 퍼질 때 죽을 수 있는 나무의 수는 (나)가 (가)보다 많다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: '두 지역 모두 나무는 20그루이다(ㄱ). 종 A는 (나)에 16그루, (가)에 4그루 있으므로 A만 걸리는 병의 피해는 (나)가 크다(ㄷ).',
      wrong: ['ㄴ. (가)는 5종이 고르게, (나)는 3종이 한 종에 치우쳐 있으므로 생물다양성은 (가)가 크다.'] },
    { ix: ['T13', 'graph', 3, 'core'], q: `어느 호수에 다른 나라에서 들여온 큰입배스를 풀어놓은 뒤, 해마다 같은 방법으로 물고기를 잡아 수를 세었다. 그림은 그 결과이다. ${Q}`,
      fig: 'mk5', cap: '풀어놓은 뒤의 물고기 수',
      bogi: ['2년에서 8년 사이에 큰입배스는 늘고 토종 물고기는 줄었다.', '토종 물고기의 종류가 줄면 호수의 먹고 먹히는 관계는 더 복잡해진다.', '다른 곳의 생물을 함부로 풀어놓지 않는 것은 생물다양성을 지키는 방법이다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 3, wide: true,
      why: '2년에서 8년 사이에 큰입배스는 60마리에서 300마리로 늘고 토종 물고기는 760마리에서 220마리로 줄었다(ㄱ). 천적이 적은 생물을 함부로 풀지 않으면 토종 생물을 지킬 수 있다(ㄷ).',
      wrong: ['ㄴ. 생물의 종류가 줄면 먹고 먹히는 관계는 더 단순해져, 한 생물이 사라질 때 받는 영향이 커진다.'] },
    { ix: ['T11', 'table', 5, 'core'], q: `표는 생물 (가)~(마)의 특징이다. (가)~(마)는 서로 다른 계에 속한다. ${Q}`,
      table: T(['생물', '핵', '세포벽', '광합성', '몸의 모양'], ['(가)', '없음', '있음', '한다', '세포 1개'], ['(나)', '있음', '있음', '안 한다', '실 모양의 균사'], ['(다)', '있음', '있음', '한다', '뿌리·줄기·잎이 있음'], ['(라)', '있음', '있음', '한다', '기관이 발달하지 않음'], ['(마)', '있음', '없음', '안 한다', '여러 기관이 있음']),
      bogi: ['(가)는 광합성을 하므로 식물계에 속한다.', '표고버섯은 (나)와 같은 계에 속한다.', '(다)와 (라)는 모두 광합성을 하지만 서로 다른 계에 속한다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 4, wide: true,
      why: '(가)는 원핵생물계, (나)는 균계, (다)는 식물계, (라)는 원생생물계, (마)는 동물계이다. 표고버섯은 균사로 이루어진 균계이고(ㄴ), 기관이 발달하지 않은 (라)는 식물계가 아니다(ㄷ).',
      wrong: ['ㄱ. (가)는 핵이 없으므로 광합성을 해도 원핵생물계이다.'] },
  ],
};
