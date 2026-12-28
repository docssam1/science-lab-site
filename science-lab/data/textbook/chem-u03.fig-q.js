// 화학 3단원 유형·내신·실력·평가 문항 그림
import { C, svg, put, fitN, RED, BLUE, GRN, PUR, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, graph, sub, sup, N2O4, NO2, H2, I2, O2, NH3, N2, CO2, settle, curve, timeGraph, mol, seed } from './chem-u03.fig-lib.js';

const conc2 = (A0, Af, B0, Bf, T0, { tmax = 8, ymax = 1.2, xticks = [2, 4, 6, 8], yticks = [0.2, 0.4, 0.6, 0.8, 1.0], an = 'A', bn = 'B', marks = [], xname = '시간(분)' } = {}) => {
  const { o } = timeGraph({ x0: 56, y0: 168, w: 230, h: 130, tmax, ymax, xticks, yticks, xname, marks, series: [{ f: settle(A0, Af, T0), c: BLUE, name: an, at: tmax * 0.97 }, { f: settle(B0, Bf, T0), c: RED, name: bn, at: tmax * 0.97 }] });
  return svg(330, 210, o);
};
const t1Graph = () => conc2(1.0, 0.4, 0, 0.6, 4);
const d1Graph = () => conc2(1.0, 0.2, 0, 0.8, 6, { tmax: 10, xticks: [2, 4, 6, 8, 10] });
const e1Coef = () => conc2(1.0, 0.4, 0, 1.2, 6, { tmax: 10, xticks: [], yticks: [0.4, 1.2], ymax: 1.4, marks: [{ t: 6, label: 't' }], xname: '시간' });
const e2AB = () => conc2(1.0, 0.5, 0, 1.0, 5, { tmax: 8, ymax: 1.2 });
const rateGraph = ({ marks, names = ['(가)', '(나)'], tEq = 6 }) => {
  const G = graph({ x0: 46, y0: 168, w: 250, h: 128, xm: 10, ym: 10, xticks: [], yticks: [], xname: '시간', yname: '반응 속도', grid: false });
  const f = settle(9, 4, tEq), r = settle(0, 4, tEq);
  let o = G.g + curve(G, f, 0, 10, { c: RED }) + curve(G, r, 0, 10, { c: BLUE });
  o += TS(G.X(1), G.Y(8.2), names[0], { fill: RED, size: 13 }) + TS(G.X(1.3), G.Y(0.9), names[1], { fill: BLUE, size: 13 });
  for (const m of marks) o += line(G.X(m.t), G.Y(0), G.X(m.t), G.Y(Math.max(f(m.t), r(m.t))), { c: C.soft, w: 1, dash: '4 3' }) + T(G.X(m.t), G.Y(0) + 17, m.label, { size: 13, halo: '' });
  return svg(330, 210, o);
};
const t2Rate = () => rateGraph({ marks: [{ t: 6, label: 't' + sub(1) }] });
const d1Rate = () => rateGraph({ marks: [{ t: 2.4, label: 't' + sub(1) }, { t: 7.4, label: 't' + sub(2) }] });
const x21Rate = () => rateGraph({ marks: [{ t: 2.6, label: 't' + sub(1) }, { t: 7.0, label: 't' + sub(2) }], tEq: 6, names: ['정반응', '역반응'] });

const e1NH4 = () => {
  let o = path('M50 24L92 24L92 186q0 22-21 22t-21-22Z', { w: 1.8 }) + rect(52, 172, 38, 30, '#f7f7f2', 'rx="8" stroke="#8d9096"');
  for (let i = 0; i < 14; i++) o += circ(53 + 36 * seed(i + 2), 32 + 20 * seed(i + 8), 3.6, '#fff', 'stroke="#8d9096" stroke-width="1"');
  for (let i = 0; i < 9; i++) o += dot(58 + 26 * seed(i + 41), 70 + 80 * seed(i + 51), 2.6, '#7aa8c8');
  o += path('M71 252q-16-12-6-30q4 10 10 4q-2-14 8-24q0 14 8 24q10 18-20 26', { fill: '#f6a23c', c: '#d65a1c', w: 1.4 }) + A(120, 186, 96, 186, { c: C.soft, head: 7 }) + TS(122, 190, '가열', { size: 13 }) + A(120, 40, 96, 40, { c: C.soft, head: 7 }) + TS(122, 38, '찬 벽의', { size: 12.5 }) + TS(122, 54, '흰 고체', { size: 12.5 });
  return svg(176, 256, o);
};
const x3Graph = () => conc2(0.8, 0.4, 0, 0.8, 5, { tmax: 8, ymax: 1.0, xticks: [1, 2, 3, 5, 7], yticks: [0.2, 0.4, 0.6, 0.8] });
const x9Br = () => {
  let o = path('M60 20V74L18 160q-6 14 10 14h114q16 0 10-14L110 74V20', { w: 1.8, fill: '#f4e2cf' }) + rect(58, 8, 54, 14, '#6d6257', 'rx="3"');
  o += path('M34 144h102l8 16q6 12-10 12H36q-16 0-10-12Z', { fill: '#8e3514', c: '#6e2f17', w: 1 });
  for (let i = 0; i < 16; i++) o += mol(44 + 84 * seed(i + 3), 72 + 60 * seed(i + 12), 4, '#c4622f') ;
  o += A(176, 148, 148, 154, { head: 7 }) + TS(152, 130, '액체 Br' + sub(2), { size: 13 }) + A(176, 60, 118, 82, { head: 7 }) + TS(150, 46, '갈색 증기', { size: 13 });
  return svg(230, 184, o);
};
const stepped = (a0, a1, b, t1) => t => t < t1 ? a0 : settle(a1, b, 4.5)(t - t1);
const jumpGraph = (cfg, label) => {
  const t1 = 4;
  const G = graph({ x0: 52, y0: 176, w: 260, h: 138, xm: 10, ym: cfg.ym ?? 0.9, xticks: [], yticks: cfg.ticks ?? [0.2, 0.4, 0.6, 0.8], xname: '시간', yname: 'mol/L' });
  let o = G.g + line(G.X(t1), G.Y(0), G.X(t1), G.Y(cfg.ym ?? 0.9), { c: C.soft, w: 1, dash: '4 3' }) + T(G.X(t1), G.Y(0) + 17, 't' + sub(1), { size: 13, halo: '' });
  for (const s of cfg.series) {
    const [name, a0, a1, b, c] = s;
    o += curve(G, stepped(a0, a1, b, t1), 0, 10, { c, n: 200 });
    if (a1 !== a0) o += line(G.X(t1), G.Y(a0), G.X(t1), G.Y(a1), { c, w: 2.4 });
    o += TS(G.X(10) + 6, G.Y(b) + 5 + (cfg.shift?.[name] ?? 0), name, { fill: c, size: 13 });
  }
  return svg(350, 218, o);
};
// A + B ⇌ C. 처음 A 0.5, B 0.3, C 0.3, t1에 B 0.3 추가
const d4Conc = () => jumpGraph({ series: [['A', 0.5, 0.5, 0.4, BLUE], ['B', 0.3, 0.6, 0.5, RED], ['C', 0.3, 0.3, 0.4, GRN]], shift: { C: 6, A: -6 } });
// C를 빼냄: A 0.4, B 0.5, C 0.4 → C 0.2로, 새 평형 A 0.32, B 0.42, C 0.28
const x17Conc = () => jumpGraph({ series: [['A', 0.4, 0.4, 0.324, BLUE], ['B', 0.5, 0.5, 0.424, RED], ['C', 0.4, 0.2, 0.276, GRN]], ym: 0.7, ticks: [0.2, 0.4, 0.6], shift: { A: -2, C: 6 } });
// 부피를 절반으로: A 0.2, B 0.3, C 0.3 → 0.4, 0.6, 0.6 → 새 평형 0.29, 0.49, 0.71
const t4Conc = () => jumpGraph({ series: [['A', 0.2, 0.4, 0.29, BLUE], ['B', 0.3, 0.6, 0.49, RED], ['C', 0.3, 0.6, 0.71, GRN]], ym: 0.85, ticks: [0.2, 0.4, 0.6, 0.8] });
const e3Q = () => {
  const G = graph({ x0: 52, y0: 168, w: 240, h: 126, xm: 8, ym: 0.9, xticks: [], yticks: [0.2, 0.4, 0.6, 0.8], xname: '시간', yname: 'Q' });
  const f = settle(0.8, 0.2, 5);
  let o = G.g + curve(G, f, 0, 8, { c: RED }) + line(G.X(5), G.Y(0), G.X(5), G.Y(0.2), { c: C.soft, w: 1, dash: '4 3' }) + T(G.X(5), G.Y(0) + 17, 't' + sub(1), { size: 13, halo: '' });
  return svg(330, 210, o);
};
const yieldGraph = (names, { ym = 80 } = {}) => {
  const G = graph({ x0: 52, y0: 168, w: 220, h: 126, xm: 620, xlo: 280, ym, xticks: [300, 400, 500, 600], yticks: [20, 40, 60], xname: '온도(℃)', yname: '평형의 비율(%)' });
  const f = k => t => k * Math.exp(-(t - 300) / 200);
  let o = G.g + curve(G, f(68), 300, 600, { c: BLUE }) + curve(G, f(38), 300, 600, { c: RED });
  o += TS(G.X(600) + 4, G.Y(f(68)(600)) + 2, names[0], { fill: BLUE, size: 12.5 }) + TS(G.X(600) + 4, G.Y(f(38)(600)) + 8, names[1], { fill: RED, size: 12.5 });
  return svg(340, 210, o);
};
const e4Yield = () => yieldGraph(['300 atm', '100 atm']);
const x19Yield = () => yieldGraph(['P' + sub(1), 'P' + sub(2)]);
const t1Conc = () => {
  const { o } = timeGraph({ x0: 56, y0: 168, w: 230, h: 130, tmax: 8, ymax: 1.2, xticks: [2, 4, 6, 8], yticks: [0.2, 0.4, 0.6, 0.8, 1.0], series: [{ f: settle(1.0, 0.2, 5), c: BLUE, name: 'A', at: 7.8 }, { f: settle(0, 0.4, 5), c: RED, name: 'B, C', at: 7.8 }] });
  return svg(336, 210, o);
};
const molecules = (x, y, w, h, list, s = 0) => {
  let o = '';
  list.forEach(([kind, n], j) => { for (let i = 0; i < n; i++) { const k = s + j * 31 + i * 7, px = x + 10 + (w - 24) * seed(k), py = y + 10 + (h - 20) * seed(k + 4); o += kind === 'N' ? mol(px, py, 4.6, '#c9522a') : kind === 'D' ? mol(px, py, 4.6, '#e8e8e2') + mol(px + 8, py, 4.6, '#e8e8e2') : mol(px, py, 4.6, '#7a3fa8'); } });
  return o;
};
const t2Flask = () => {
  let o = box(8, 26, 130, 110, { fill: '#eef3fb', rx: 8 }) + box(232, 26, 130, 110, { fill: '#fbeadb', rx: 8 });
  o += molecules(8, 26, 130, 110, [['D', 6]], 3) + molecules(232, 26, 130, 110, [['D', 3], ['N', 6]], 40);
  o += T(73, 18, '처음', { size: 13, halo: '' }) + T(297, 18, '평형', { size: 13, halo: '' }) + A(150, 80, 220, 80, { c: C.soft, w: 2.4 });
  o += T(73, 156, N2O4 + ' 1.0 mol', { size: 12.5, halo: '' }) + T(297, 156, '전체 1.5 mol', { size: 12.5, halo: '' }) + T(185, 172, '각 2 L', { size: 12, halo: '' });
  return svg(370, 178, o);
};
const t3Valve = () => {
  let o = box(20, 40, 120, 90, { fill: '#fbeadb', rx: 12 }) + box(232, 40, 120, 90, { fill: '#fff', rx: 12 });
  o += molecules(20, 40, 120, 90, [['D', 2], ['N', 5]], 10);
  o += rect(140, 80, 92, 10, '#aab4c0', 'stroke="#2a241c" stroke-width="1"') + circ(186, 85, 11, '#f0c04a', 'stroke="#2a241c" stroke-width="1.3"') + T(186, 66, '꼭지', { size: 12.5 });
  o += T(80, 26, '(가) 1 L', { size: 13, halo: '' }) + T(292, 26, '(나) 1 L', { size: 13, halo: '' }) + T(292, 90, '진공', { size: 14, halo: '' });
  o += T(80, 150, N2O4 + ' 0.05 mol', { size: 12, halo: '' }) + T(80, 168, NO2 + ' 0.10 mol', { size: 12, halo: '' });
  return svg(372, 174, o);
};
const t5Temp = () => {
  const G = graph({ x0: 52, y0: 172, w: 250, h: 128, xm: 10, ym: 1.0, xticks: [], yticks: [0.2, 0.4, 0.6, 0.8], xname: '시간', yname: '[B] (mol/L)' });
  let o = G.g + curve(G, settle(0, 0.75, 7.5), 0, 10, { c: BLUE }) + curve(G, settle(0, 0.5, 3.5), 0, 10, { c: RED });
  o += TS(G.X(10) + 6, G.Y(0.75) + 5, 'T' + sub(1), { fill: BLUE, size: 13 }) + TS(G.X(10) + 6, G.Y(0.5) + 5, 'T' + sub(2), { fill: RED, size: 13 });
  return svg(348, 214, o);
};
const t6Piston = () => {
  let o = path('M40 20V170h180V20', { w: 2 }) + rect(44, 56, 172, 112, '#eef3fb') + rect(44, 40, 172, 18, '#8d969f', 'rx="3" stroke="#2a241c" stroke-width="1.2"') + rect(120, 8, 20, 32, '#aab4c0', 'stroke="#2a241c" stroke-width="1"');
  for (const [n, c, k] of [[5, '#8b5bd0', 0], [4, '#c9a23a', 40], [4, '#4fae5a', 80]]) for (let i = 0; i < n; i++) o += mol(56 + 148 * seed(k + i * 7), 70 + 84 * seed(k + i * 11 + 5), 7, c);
  o += TS(252, 70, 'PCl' + sub(5), { size: 13 }) + mol(240, 66, 6, '#8b5bd0') + TS(252, 96, 'PCl' + sub(3), { size: 13 }) + mol(240, 92, 6, '#c9a23a') + TS(252, 122, 'Cl' + sub(2), { size: 13 }) + mol(240, 118, 6, '#4fae5a');
  o += TS(252, 24, '움직이는', { size: 12.5 }) + TS(252, 40, '피스톤', { size: 12.5 }) + A(248, 30, 222, 48, { head: 7 });
  return svg(330, 176, o);
};
const t7Bar = () => {
  const G = graph({ x0: 52, y0: 156, w: 210, h: 120, xm: 4, ym: 1.2, xticks: [], yticks: [0.5, 1.0], xname: '', yname: '처음 농도(mol/L)' });
  let o = G.g;
  [['A', 1.0, BLUE], ['B', 0.5, RED], ['C', 0, GRN]].forEach(([n, v, c], i) => { const x = G.X(0.5 + i * 1.3); o += rect(x, G.Y(v), 36, G.Y(0) - G.Y(v), c, 'rx="2"') + T(x + 18, 174, n, { size: 13, halo: '' }) + T(x + 18, G.Y(v) - 7, v === 0 ? '0' : v.toFixed(1), { size: 12.5, fill: c }); });
  return svg(300, 182, o);
};
const t8Hb = () => {
  const hb = (x, y, lig, label) => circ(x, y, 30, '#c8463d', 'stroke="#6e1f18" stroke-width="1.4"') + T(x, y + 5, 'Hb', { size: 14, fill: '#fff', halo: '' }) + lig + T(x, y + 54, label, { size: 13, halo: '' });
  let o = hb(70, 66, mol(100, 42, 9, '#3f78c8') + T(100, 46, 'O' + sub(2), { size: 11.5, fill: '#fff', halo: '' }), 'HbO' + sub(2)) + hb(300, 66, mol(330, 42, 9, '#555b64') + T(330, 46, 'CO', { size: 11.5, fill: '#fff', halo: '' }), 'HbCO');
  o += A(122, 58, 248, 58, { w: 2.4 }) + A(248, 84, 122, 84, { w: 2.4 }) + T(185, 44, '+ CO', { size: 13 }) + T(185, 104, '+ O' + sub(2), { size: 13 });
  return svg(370, 134, o);
};

export const FIGQ = Object.fromEntries(Object.entries({ t1Graph, t2Rate, d1Graph, d1Rate, e1Coef, e1NH4, e2AB, d4Conc, e3Q, e4Yield, x3Graph, x9Br, x17Conc, x19Yield, x21Rate, t1Conc, t2Flask, t3Valve, t4Conc, t5Temp, t6Piston, t7Bar, t8Hb }).map(([k, f]) => [k, fitN(f)]));
