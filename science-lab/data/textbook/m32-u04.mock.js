// m32-u04 수능형 문제(과학과 나의 미래). 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg } from '../../textbook/figures.js';

// ── 그림 도구(선 굵기·색은 단원 그림과 같게)
const INK = C.ink, SOFT = C.soft, GRID = '#ddd3bd', FILL = '#d9d4c8';
const r1 = v => +(+v).toFixed(1);
const L = (x, y, s, { size = 11.5, w = 700, fill = INK, anchor = 'middle' } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const LS = (x, y, s, o = {}) => L(x, y, s, { anchor: 'start', ...o });
const LE = (x, y, s, o = {}) => L(x, y, s, { anchor: 'end', ...o });
const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (pts, { c = INK, w = 2, dash = '', fill = 'none' } = {}) =>
  `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const shape = (d, fill = 'none', w = 1.6, c = INK) => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const box = (x, y, w, h, fill = 'none', sw = 1.4, rx = 0) => rect(x, y, w, h, fill, `stroke="${INK}" stroke-width="${sw}" rx="${rx}"`);
const circ = (x, y, r, fill = 'none', o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" ${o}/>`;
const ring = (x, y, r, fill = 'none', sw = 1.4) => circ(x, y, r, fill, `stroke="${INK}" stroke-width="${sw}"`);
const dot = (x, y, r = 2.8) => circ(x, y, r, INK);
const tri = (x, y, ux, uy, len = 7, half = 3.6) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${INK}"/>`;
const arr = (x1, y1, x2, y2, { w = 1.6, both = false, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(both ? x1 + ux * 5 : x1, both ? y1 + uy * 5 : y1, x2 - ux * 5, y2 - uy * 5, { w, dash }) + tri(x2, y2, ux, uy) + (both ? tri(x1, y1, -ux, -uy) : '');
};
// 그래프 틀
const graph = ({ x0, y0, x1, y1, xa, xb, ya, yb, xt = [], yt = [], xname = '', yname = '', nx = 2 }) => {
  const X = v => x0 + (v - xa) / (xb - xa) * (x1 - x0), Y = v => y1 - (v - ya) / (yb - ya) * (y1 - y0);
  let g = '';
  for (const [v, t] of xt) g += line(X(v), y1, X(v), y0, { c: GRID, w: 0.8 }) + line(X(v), y1, X(v), y1 + 3, { w: 1 }) + (t !== '' ? L(X(v), y1 + 15, t, { size: 11, w: 600 }) : '');
  for (const [v, t] of yt) g += line(x0, Y(v), x1, Y(v), { c: GRID, w: 0.8 }) + line(x0 - 3, Y(v), x0, Y(v), { w: 1 }) + (t !== '' ? LE(x0 - 6, Y(v) + 4, t, { size: 11, w: 600 }) : '');
  g += line(x0, y1, x1 + 6, y1, { w: 1.3 }) + line(x0, y1, x0, y0 - 6, { w: 1.3 });
  if (xname) g += LE(x1 + 8, y1 + 29, xname, { size: 11 });
  if (yname) g += LS(nx, y0 - 12, yname, { size: 11 });
  return { g, X, Y };
};
const nums = (list, f = v => String(v).replace('-', '−')) => list.map(v => [v, f(v)]);

const T = (head, ...rows) => ({ head, rows });
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const SET_A = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_B = ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_C = ['ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ'];

// 2. 학급 설문 결과
const mk1 = () => {
  const names = ['의료·보건', '음식·요리', '체육', '예술·디자인'], all = [9, 8, 7, 6], yes = [9, 2, 3, 1];
  const Y = v => 140 - v * 11;
  let o = LS(2, 13, '학생 수(명)', { size: 11 });
  for (const v of [0, 2, 4, 6, 8, 10]) o += line(36, Y(v), 292, Y(v), { c: GRID, w: 0.8 }) + LE(31, Y(v) + 4, String(v), { size: 11, w: 600 });
  o += line(36, 140, 292, 140, { w: 1.3 }) + line(36, 140, 36, 22, { w: 1.3 });
  names.forEach((n, i) => {
    const x = 50 + i * 62;
    o += rect(x, Y(all[i]), 19, 140 - Y(all[i]), '#fff', `stroke="${INK}" stroke-width="1.4"`) + rect(x + 19, Y(yes[i]), 19, 140 - Y(yes[i]), '#6b6150', `stroke="${INK}" stroke-width="1.4"`);
    o += L(x + 9.5, Y(all[i]) - 4, String(all[i]), { size: 11 }) + L(x + 28.5, Y(yes[i]) - 4, String(yes[i]), { size: 11 }) + L(x + 19, 155, n, { size: 10.5 });
  });
  o += box(46, 164, 12, 12, '#fff', 1.2) + LS(63, 174, '그 분야를 고른 학생', { size: 11 }) + box(182, 164, 12, 12, '#6b6150', 1.2) + LS(199, 174, '과학이 필요하다', { size: 11 });
  return svg(300, 180, o);
};

// 5. 스마트 온실
const mk2 = () => {
  const b = (x, y, w, t, f = '#fff') => box(x, y, w, 26, f, 1.5, 5) + L(x + w / 2, y + 17, t, { size: 11.5 });
  let o = box(4, 4, 292, 138, 'none', 1.2, 8) + LS(12, 20, '스마트 온실', { size: 12, w: 800 });
  o += b(14, 34, 72, '온도 센서') + b(114, 34, 72, '제어 장치', '#eee8da') + b(214, 34, 72, '창문·난방');
  o += arr(88, 47, 112, 47, { w: 1.8 }) + arr(188, 47, 212, 47, { w: 1.8 });
  o += b(14, 96, 72, '양액 탱크') + b(114, 96, 72, '작물', '#eee8da') + b(214, 96, 72, '햇빛·조명');
  o += arr(88, 109, 112, 109, { w: 1.8 }) + arr(212, 109, 188, 109, { w: 1.8 }) + arr(250, 62, 188, 94, { w: 1.3, dash: '4 3' });
  o += L(50, 135, '물·양분 공급', { size: 10.5, w: 600 });
  return svg(300, 146, o);
};

export const FIG = { mk1, mk2 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T01', 'table', 3, 'core'],
      q: `표는 직업을 가진 세 사람 A~C가 하는 일의 한 부분을 나타낸 것이다. ${Q}`,
      table: T(['사람', '하는 일'], ['A', '무대에서 객석까지 소리가 잘 전달되도록 소리의 크기와 높낮이를 조절한다.'], ['B', '강물을 떠서 녹아 있는 물질과 세균의 수를 조사한다.'], ['C', '지진계의 기록을 분석해 지진이 일어난 곳을 찾는다.']),
      bogi: ['A가 하는 일에는 파동의 성질에 대한 지식이 쓰인다.', 'B가 하는 일에는 화학과 생명 과학 지식이 함께 쓰인다.', 'C가 하는 일은 과학 지식이 필요 없는 직업이다.'],
      choices: SET_A, a: 2, wide: true,
      why: '소리는 파동이고, 물에 녹은 물질은 화학, 세균은 생명 과학의 대상이며, 지진 기록의 분석은 지구 과학 지식이 쓰인다.',
      wrong: ['ㄷ. 지진계 기록을 분석하려면 지진파에 대한 과학 지식이 필요하다.'] },

    { ix: ['T02', 'graph', 3, 'core'],
      q: `그림은 어느 학급 학생 30명에게 관심 있는 직업 분야를 하나씩 고르게 하고, 그 분야의 일을 하는 데 과학이 필요하다고 생각하는지 물어본 결과이다. ${Q}`,
      fig: 'mk1',
      bogi: ['과학이 필요하다고 답한 학생은 전체의 절반이다.', '음식·요리 분야를 고른 학생 가운데 과학이 필요하다고 답한 비율은 [[1/4]]이다.', '과학이 필요하다고 답한 비율이 가장 낮은 분야는 예술·디자인이다.'],
      choices: SET_A, a: 4, wide: true,
      why: '과학이 필요하다고 답한 학생은 9 + 2 + 3 + 1 = 15명이다. 분야별 비율은 의료·보건 1, 음식·요리 [[2/8]], 체육 [[3/7]], 예술·디자인 [[1/6]]이다.',
      wrong: [] },

    { ix: ['T03', 'table', 3, 'core'],
      q: `표는 세 학생이 진로를 탐색하려고 세운 계획이다. ${Q}`,
      table: T(['학생', '계획'], ['(가)', '과학 공부를 열심히 한다.'], ['(나)', '한 달 동안 토요일마다 하늘을 사진으로 찍고 구름의 종류를 기록장에 적는다.'], ['(다)', '기상 예보관에 대해 알아본다.']),
      bogi: ['(나)는 언제 무엇을 할지와 남기는 결과가 정해져 있다.', '(가)는 세 계획 가운데 실천했는지 확인하기가 가장 쉽다.', '(다)는 조사하는 기간과 방법이 정해져 있다.'],
      choices: SET_A, a: 0, wide: true,
      why: '(나)는 기간(한 달, 토요일), 할 일(사진 촬영), 남기는 것(기록장)이 분명하다.',
      wrong: ['ㄴ. (가)는 얼마나, 무엇을 할지 정해져 있지 않아 확인하기 어렵다.', 'ㄷ. (다)에는 기간도 방법도 없다.'] },

    { ix: ['T02', 'table', 4, 'core'],
      q: `표는 어느 농장에서 스마트 장치를 들이기 전과 들인 뒤에, 한 사람이 1주 동안 하는 일의 시간을 나타낸 것이다. ${Q}`,
      table: T(['하는 일', '도입 전(시간)', '도입 후(시간)'], ['물 주기', '14', '1'], ['온도·습도 확인', '7', '1'], ['기계 점검·수리', '0', '6'], ['작물 관찰·자료 분석', '4', '10'], ['수확', '20', '20']),
      bogi: ['일하는 시간은 1주에 7시간 줄었다.', '자료를 분석하고 기계를 다루는 일의 비중이 늘었다.', '사람이 하던 일이 모두 기계로 바뀌었다.'],
      choices: SET_A, a: 2, wide: true,
      why: '전체 시간은 45시간에서 38시간으로 줄었다. 자동화된 물 주기·확인 시간은 줄고 기계 점검·자료 분석 시간은 늘었다.',
      wrong: ['ㄷ. 수확처럼 그대로 사람이 하는 일이 있고, 새로 생긴 일도 있다.'] },

    { ix: ['T01', 'figure', 4, 'core'],
      q: `그림은 스마트 온실에서 작물을 기르는 과정을 간단히 나타낸 것이다. 양액은 식물에 필요한 양분을 알맞은 농도로 녹인 물이다. ${Q}`,
      fig: 'mk2',
      bogi: ['온도 센서와 제어 장치로 창문을 여닫는 데에는 전기·정보 기술이 쓰인다.', '양액의 농도를 알맞게 맞추는 일은 화학 지식과 관계가 없다.', '작물이 잘 자라는 조건을 정하려면 광합성과 같은 생명 활동의 지식이 필요하다.'],
      choices: SET_C, a: 3, wide: true,
      why: '센서가 잰 값을 제어 장치가 받아 창문을 움직이는 것은 전기·정보 기술이고, 빛·온도·양분 조건은 광합성 지식으로 정한다.',
      wrong: ['ㄴ. 농도는 용액과 관련된 화학 지식이다.'] },

    { ix: ['T03', 'table', 5, 'core'],
      q: `표는 지호가 세운 진로 탐색 계획 A~C이다. 지호는 1주에 2번 이상 하고, 1주에 쓰는 시간이 150분 이하이며, 결과물을 남기는 것을 좋은 계획의 조건으로 정하였다. ${Q}`,
      table: T(['계획', '1주 횟수(번)', '1번 시간(분)', '결과물'], ['A', '3', '60', '관찰 일지'], ['B', '2', '50', '없음'], ['C', '3', '40', '실험 기록지']),
      bogi: ['세 조건을 모두 만족하는 계획은 A와 C이다.', 'A의 1번 시간을 50분으로 줄이면 세 조건을 모두 만족한다.', 'B에 결과물을 더하고 1번 시간을 10분 늘려 1주에 3번 하면 세 조건을 모두 만족한다.'],
      choices: SET_B, a: 1, wide: true,
      why: '1주 시간은 A 180분, B 100분, C 120분이다. 지금 모두 만족하는 것은 C뿐이고, A를 50분씩 3번으로 줄이면 150분이 되어 만족한다.',
      wrong: ['ㄱ. A는 180분이어서 시간 조건을 넘는다.', 'ㄷ. 60분씩 3번이면 180분이 된다.'] },
  ],
};
