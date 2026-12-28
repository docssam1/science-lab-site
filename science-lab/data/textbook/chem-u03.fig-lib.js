// 화학 3단원 「화학 평형」 그림 공용 도구: 3D 그림 놓기, 농도-시간 곡선, 위·아래 첨자.
import { C, svg, shots } from '../../textbook/figures.js';
import { T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, pill, tag, graph, fitQ, r1, RED, BLUE, GRN } from './phy-u01.fig-lib.js';
import { SHOTS } from './chem-u03.shots.js';

export { C, svg, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, pill, tag, graph, fitQ, r1, RED, BLUE, GRN, SHOTS };
export const put = shots('chem-u03', SHOTS);
// 문제 그림은 좁은 단에 들어가므로 작은 글자를 13.5까지 올린다
export const fitN = f => o => f(o).replace(/font-size="([\d.]+)"/g, (m, v) => `font-size="${Math.max(+v, 13.5)}"`);
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };
export const PUR = '#7a3fa8';

export const sub = v => `<tspan dy="3" font-size="72%">${v}</tspan><tspan dy="-3">&#8203;</tspan>`;
export const sup = v => `<tspan dy="-5" font-size="72%">${v}</tspan><tspan dy="5">&#8203;</tspan>`;
export const N2O4 = 'N' + sub(2) + 'O' + sub(4), NO2 = 'NO' + sub(2), H2 = 'H' + sub(2), I2 = 'I' + sub(2), O2 = 'O' + sub(2), NH3 = 'NH' + sub(3), N2 = 'N' + sub(2), CO2 = 'CO' + sub(2);
export const eq = '⇌';

// t0에서 T까지 c0 → cf로 매끄럽게 바뀌고 T 뒤로는 완전히 평평한 곡선(평형)
export const settle = (c0, cf, T0, p = 2.6) => t => t < T0 ? cf + (c0 - cf) * Math.pow(1 - t / T0, p) : cf;
export const curve = (G, f, a, b, { c = RED, w = 2.4, dash = '', n = 90 } = {}) =>
  poly(Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [G.X(t), G.Y(f(t))]; }), { c, w, dash });

// 농도-시간 그래프 한 장. series: [{f, c, name, dy, at}]
export function timeGraph({ x0 = 52, y0 = 160, w = 230, h = 120, tmax = 8, ymax = 1.0, xticks = [2, 4, 6, 8], yticks = [], series = [], xname = '시간(분)', yname = '농도(mol/L)', marks = [] }) {
  const G = graph({ x0, y0, w, h, xm: tmax, ym: ymax, xticks, yticks, xname, yname, grid: true });
  let o = G.g;
  for (const m of marks) o += line(G.X(m.t), y0, G.X(m.t), y0 - h, { c: C.soft, w: 1, dash: '4 3' }) + T(G.X(m.t), y0 + 17, m.label, { size: 12.5, halo: '' });
  for (const s of series) o += curve(G, s.f, 0, tmax * (s.end ?? 1), { c: s.c, w: s.w ?? 2.4, dash: s.dash });
  for (const s of series) if (s.name) o += TS(G.X(s.at ?? tmax * 0.98) + (s.dx ?? 6), G.Y(s.f(s.at ?? tmax * 0.98)) + (s.dy ?? 4), s.name, { size: 12.5, fill: s.c });
  return { o, G };
}
// 분자 점 하나
export const mol = (x, y, r = 4.6, fill = '#c9522a') => circ(x, y, r, fill, 'stroke="#3b2a20" stroke-width=".7"');
// 정해진 난수
export const seed = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
