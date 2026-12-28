// 화학 1단원 「화학의 언어」 그림 공용 도구: 3D 그림 놓기, 화학식, 분자 모형(평면), 상자·실린더.
// 글자·선·그래프 도구는 물리학 1단원의 것을 함께 쓴다(phy-u01.fig-lib.js는 고치지 않는다).
import { shots } from '../../textbook/figures.js';
import { SHOTS } from './chem-u01.shots.js';
import { C, svg, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, pill, tag, graph, fitQ, r1, RED, BLUE, GRN } from './phy-u01.fig-lib.js';

export { C, svg, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, pill, tag, graph, fitQ, r1, RED, BLUE, GRN, SHOTS };
export const put = shots('chem-u01', SHOTS);
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };

// 화학식 아래 첨자(글자 뒤의 숫자만), 이온 전하는 그대로 적어 둔 위 첨자를 쓴다.
const SUB = '₀₁₂₃₄₅₆₇₈₉';
export const fm = s => String(s).replace(/([A-Za-z)])(\d+)/g, (m, a, d) => a + [...d].map(k => SUB[k]).join(''));

// 평면 분자 모형. 원자: H 흰색, C 진회색, N 파랑, O 빨강, A 초록, B 보라
export const EL = { H: [7.5, '#ffffff'], C: [11.5, '#4a4f57'], N: [11, '#3b78c9'], O: [11, '#dd4b41'], A: [9.5, '#3f9e6b'], B: [9.5, '#8a63b8'], Na: [12, '#c9a227'], Cl: [12, '#5cae4a'] };
const atom = (x, y, el, k = 1) => { const [r, f] = EL[el]; return circ(x, y, r * k, f, `stroke="${C.ink}" stroke-width="1"`) + circ(x - r * k * 0.34, y - r * k * 0.34, r * k * 0.24, '#fff', 'opacity=".55"'); };
const SHAPE = {
  H2: [['H', -6.5, 0], ['H', 6.5, 0]], O2: [['O', -8, 0], ['O', 8, 0]], N2: [['N', -8, 0], ['N', 8, 0]],
  A2: [['A', -7, 0], ['A', 7, 0]], B2: [['B', -7, 0], ['B', 7, 0]],
  H2O: [['H', -12, 7], ['H', 12, 7], ['O', 0, 0]], CO2: [['O', -17, 0], ['O', 17, 0], ['C', 0, 0]],
  CH4: [['H', -12, -9], ['H', 12, -9], ['H', -12, 9], ['H', 12, 9], ['C', 0, 0]],
  NH3: [['H', -12, 6], ['H', 12, 6], ['H', 0, 13], ['N', 0, -1]],
  A2B: [['A', -11, 6], ['A', 11, 6], ['B', 0, -2]],
  AB3: [['B', 0, -12], ['B', -11, 7], ['B', 11, 7], ['A', 0, 0]],
  CO: [['C', -7, 0], ['O', 8, 0]], NO: [['N', -7, 0], ['O', 8, 0]],
};
export const mol = (x, y, kind, k = 1, rot = 0) => {
  const a = rot * Math.PI / 180, co = Math.cos(a), si = Math.sin(a);
  return SHAPE[kind].map(([el, u, v]) => atom(x + (u * co - v * si) * k, y + (u * si + v * co) * k, el, k)).join('');
};
// 상자(용기) 안에 분자를 흩어 놓는다. list: [[종류, x, y, 회전], …] 좌표는 상자 왼쪽 위 기준
export const vat = (x, y, w, h, list, { k = 1, fill = '#f4f9fc', label = '' } = {}) =>
  box(x, y, w, h, { fill, c: C.ink, sw: 1.4, rx: 8 }) + list.map(([kind, u, v, r = 0]) => mol(x + u, y + v, kind, k, r)).join('') + (label ? T(x + w / 2, y + h + 16, label, { size: 12.5 }) : '');
// 피스톤이 있는 실린더. level: 기체 부분 높이
export const cylinder = (x, y, w, h, level, { list = [], k = 1, label = '', sub = '' } = {}) => {
  const top = y + h - level;
  let o = rect(x, top, w, level, '#eef6fb') + line(x, y, x, y + h, { w: 2 }) + line(x + w, y, x + w, y + h, { w: 2 }) + line(x, y + h, x + w, y + h, { w: 2.4 });
  o += box(x + 1.5, top - 11, w - 3, 11, { fill: '#b8c0c8', c: C.ink, sw: 1.2, rx: 2 }) + rect(x + w / 2 - 3, top - 26, 6, 15, '#9aa3ad', `stroke="${C.ink}" stroke-width="1"`);
  o += list.map(([kind, u, v, r = 0]) => mol(x + u, top + v, kind, k, r)).join('');
  if (label) o += T(x + w / 2, y + h + 17, label, { size: 12.5 });
  if (sub) o += T(x + w / 2, y + h + 33, sub, { size: 12.2, w: 600, fill: C.soft });
  return o;
};
// 흐름 상자: 가운데 (cx, cy), 여러 줄
export const flowBox = (cx, cy, w, h, lines, { fill = '#fff', c = C.ink, size = 12.5, tc = C.ink } = {}) =>
  box(cx - w / 2, cy - h / 2, w, h, { fill, c, sw: 1.3, rx: 8 }) + lines.map((t, i) => T(cx, cy + size * 0.36 + (i - (lines.length - 1) / 2) * (size + 3), t, { size, halo: '', fill: tc, w: i ? 600 : 700 })).join('');
