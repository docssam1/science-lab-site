// 화학 4단원 「역동적인 화학 반응」 그림 공용 도구: 3D 그림 놓기, 이온 공, 이름표, 막대 그래프, pH 띠.
import { C, svg, shots } from '../../textbook/figures.js';
import { T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, dim, graph, fitQ, r1, RED, BLUE, GRN } from './phy-u01.fig-lib.js';
import { SHOTS } from './chem-u04.shots.js';

export { C, svg, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, dim, graph, fitQ, r1, RED, BLUE, GRN, SHOTS };
export const put = shots('chem-u04', SHOTS);
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };
export const imgH = (name, x, y, h) => { const s = SHOTS[name]; return put.fit(name, x, y, s.w / s.h * h, h); };

// 위·아래 첨자는 유니코드 글자로 쓴다(작은 tspan은 지면에서 6.5pt보다 작아진다).
const UNI = (from, to) => v => [...String(v)].map(c => to[from.indexOf(c)] ?? c).join('');
export const sub = UNI('0123456789+−', '₀₁₂₃₄₅₆₇₈₉₊₋');
export const sup = UNI('0123456789+−', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻');
export const h3o = () => `H${sub('3')}O${sup('+')}`;
export const oh = () => `OH${sup('−')}`;
export const h2o = () => `H${sub('2')}O`;
export const pow = (a, n) => `${a}10${sup(n)}`;

// 이름표: 점 (x,y)에서 (tx,ty)로 선을 긋고 글을 쓴다.
export const lead = (p, tx, ty, s, { anchor = 'start', size = 12 } = {}) =>
  line(p[0], p[1], anchor === 'start' ? tx - 3 : anchor === 'end' ? tx + 3 : tx, ty - size * 0.35, { c: C.soft, w: 1 }) + circ(p[0], p[1], 2.2, C.soft) + (anchor === 'start' ? TS(tx, ty, s, { size }) : anchor === 'end' ? TE(tx, ty, s, { size }) : T(tx, ty, s, { size }));

// 이온 공: kind에 따라 색. 'H'(H⁺), 'OH', 'Na', 'Cl', 'W'(물)
export const ION = { H: ['#e8574a', '#9d2c22', '#fff', '+'], OH: ['#4a86d8', '#1f4f96', '#fff', '−'], Na: ['#e7b23c', '#94691a', C.ink, '+'], Cl: ['#58b46a', '#266e36', '#fff', '−'], W: ['#cfe8f7', '#5b93b8', C.ink, ''], X: ['#c6cdd6', '#6b7380', C.ink, ''] };
export const ion = (x, y, k, r = 11, label) => {
  const [fill, edge, tc] = ION[k];
  const s = label ?? { H: `H${sup('+')}`, OH: `OH${sup('−')}`, Na: `Na${sup('+')}`, Cl: `Cl${sup('−')}`, W: `H${sub('2')}O`, X: '' }[k];
  return circ(x, y, r, fill, `stroke="${edge}" stroke-width="1.1"`) + circ(x - r * 0.33, y - r * 0.38, r * 0.2, '#fff', 'opacity=".55"') + (s ? T(x, y + 3.6, s, { size: r >= 12 ? 11 : 10, fill: tc, halo: '' }) : '');
};
// 비커(2D): 왼쪽 위 (x,y), 폭 w, 높이 h, 액체 높이 비율 lv
export const beaker2 = (x, y, w, h, { fill = '#e3f2fb', lv = 0.8 } = {}) =>
  rect(x + 1, y + h * (1 - lv), w - 2, h * lv - 1, fill, 'rx="3"') + path(`M${x - 3} ${y - 2}L${x} ${y}V${y + h - 6}q0 6 6 6H${x + w - 6}q6 0 6 -6V${y}l3 -2`, { w: 1.5 })
  + line(x + 1, y + h * (1 - lv), x + w - 1, y + h * (1 - lv), { c: '#6fa9c9', w: 1.1 });

// pH 띠: 0~14 색 띠와 눈금
export const PHCOL = ['#c8202a', '#dd3c2a', '#ea5a2a', '#f07e29', '#f3a02b', '#f2c22e', '#d8cc30', '#8fbe38', '#43a56c', '#2a9a95', '#2a80b8', '#3a63b0', '#4a4aa4', '#56369a', '#5c2a86'];
export const phBand = (x, y, w, h, { labels = true } = {}) => {
  const d = w / 15; let o = '';
  PHCOL.forEach((c, i) => { o += rect(x + i * d, y, d + 0.6, h, c); if (labels) o += T(x + i * d + d / 2, y + h / 2 + 4.3, i, { size: 11.5, fill: '#fff', halo: '' }); });
  return o + rect(x, y, w, h, 'none', `stroke="${C.ink}" stroke-width="1"`);
};

// 막대 그래프(값이 작은 정수일 때): bars: [[이름, 값, 색]]
export function bars({ x0, y0, h, w, list, max, ticks = [], yname = '', size = 12 }) {
  const step = w / list.length, Y = v => y0 - v / max * h;
  let o = '';
  for (const v of ticks) o += line(x0, Y(v), x0 + w, Y(v), { c: '#e0d8c6', w: 0.9 }) + TE(x0 - 6, Y(v) + 4, v, { size: 11.5, w: 600 });
  list.forEach(([name, v, c], i) => { const cx = x0 + step * (i + 0.5), bw = step * 0.52; o += rect(cx - bw / 2, Y(v), bw, y0 - Y(v), c, `stroke="${C.ink}" stroke-width=".9"`) + T(cx, y0 + 16, name, { size }); });
  o += line(x0, y0, x0 + w + 4, y0, { w: 1.4 }) + line(x0, y0, x0, y0 - h - 8, { w: 1.4 });
  if (yname) o += TS(x0 - 14, y0 - h - 16, yname, { size });
  return o;
}
// 흐름 화살표가 있는 상자 차례
export const stepBox = (x, y, w, h, n, lines, { fill = '#fff', c = '#3E7C5C' } = {}) =>
  box(x, y, w, h, { fill, c, sw: 1.2, rx: 9 }) + circ(x + 12, y + 12, 8.5, c) + T(x + 12, y + 16, n, { size: 11.5, fill: '#fff', halo: '' })
  + lines.map((t, i) => T(x + w / 2, y + h - 8 - (lines.length - 1 - i) * 14, t, { size: 11, halo: '' })).join('');

// 뷰렛 눈금 확대: 가운데 x, 위 y, 높이 h, 읽는 값 v(mL). 눈금은 아래로 갈수록 크다.
export function buretteZoom(cx, y, h, v, { w = 56, span = 2.4, color = '#f6fbff', label = false } = {}) {
  const k = h / span, top = v - span * 0.5, Y = u => y + (u - top) * k, x = cx - w / 2;
  let o = rect(x, Y(v), w, y + h - Y(v), '#cfe6f6') + rect(x, y, w, Y(v) - y, color);
  o += path(`M${x + 1} ${r1(Y(v) - 7)}Q${cx} ${r1(Y(v) + 7)} ${x + w - 1} ${r1(Y(v) - 7)}V${r1(Y(v) + 1)}H${x + 1}z`, { fill: '#cfe6f6', c: 'none', w: 0 });
  o += path(`M${x + 1} ${r1(Y(v) - 7)}Q${cx} ${r1(Y(v) + 7)} ${x + w - 1} ${r1(Y(v) - 7)}`, { c: '#2f6f99', w: 1.8 });
  const start = Math.ceil(top * 10);
  for (let t = start; t <= (top + span) * 10 + 0.001; t++) {
    const u = t / 10, yy = Y(u);
    if (yy < y + 1 || yy > y + h - 1) continue;
    const major = t % 10 === 0, mid = t % 5 === 0;
    o += line(x, yy, x + (major ? w * 0.55 : mid ? w * 0.38 : w * 0.24), yy, { w: major ? 1.5 : 0.9 });
    if (major) o += TE(x - 6, yy + 4.5, t / 10, { size: 13 });
  }
  o += line(x, y, x, y + h, { w: 1.8 }) + line(x + w, y, x + w, y + h, { w: 1.8 });
  if (label) o += line(x + w + 2, Y(v), x + w + 16, Y(v), { c: RED, w: 1.6 }) + TS(x + w + 19, Y(v) + 4.5, label, { size: 12.5, fill: RED });
  return o;
}
