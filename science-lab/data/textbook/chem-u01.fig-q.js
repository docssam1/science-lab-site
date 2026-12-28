// 화학 1단원 문제 그림. viewBox 폭은 대략 3.8 × 그림 폭(%) 으로 잡아 지면에서 글자 크기가 같게 한다.
import { C, svg, fitQ, r1, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, graph, mol, vat, cylinder, flowBox } from './chem-u01.fig-lib.js';
import { ethylene, chain } from './chem-u01.fig-c.js';

const blue = '#2f5fb0', amber = '#a85d16', green = '#2e7d52', plum = '#7b4a9a';

// ── 01
function q1Haber() {
  let o = flowBox(46, 30, 84, 38, ['공기'], { fill: '#eef6fb' }) + flowBox(46, 108, 84, 38, ['천연가스', '+ 수증기'], { fill: '#f7f2e7' });
  o += A(90, 30, 140, 56, { w: 2 }) + A(90, 108, 140, 82, { w: 2 }) + T(124, 28, '(가)', { size: 13.5, fill: blue }) + T(124, 118, '(나)', { size: 13.5, fill: RED });
  o += flowBox(188, 69, 92, 54, ['합성탑', '촉매'], { fill: '#fbeedd', c: amber }) + A(236, 69, 274, 69, { w: 2.4 }) + flowBox(322, 69, 90, 38, ['암모니아'], { fill: '#e6f1ea', c: green });
  o += A(322, 90, 322, 112, { w: 2 }) + flowBox(322, 130, 90, 32, ['질소 비료'], { fill: '#fff' });
  return svg(380, 150, o);
}
function q1Polymer() {
  let o = ethylene(36, 24, 0.82) + ethylene(36, 62, 0.82) + ethylene(36, 100, 0.82) + A(74, 62, 122, 62, { w: 2.4 });
  o += chain(150, 62, 11, 0.82, 24) + T(36, 130, '에틸렌', { size: 12.5 }) + T(260, 112, '폴리에틸렌', { size: 12.5 });
  return svg(380, 136, o);
}
function q1Fuel() {
  let o = box(90, 46, 184, 70, { fill: '#e8eefb', c: blue }) + line(182, 46, 182, 116, { c: blue, w: 1.6, dash: '5 4' }) + T(136, 84, '(−)극', { size: 12.5 }) + T(228, 84, '(+)극', { size: 12.5 });
  o += A(20, 70, 90, 70, { w: 2.4, c: RED }) + T(48, 60, 'H₂', { size: 14, fill: RED }) + A(344, 70, 274, 70, { w: 2.4, c: blue }) + T(318, 60, 'O₂', { size: 14, fill: blue });
  o += line(130, 46, 130, 18) + line(230, 46, 230, 18) + line(130, 18, 164, 18) + line(196, 18, 230, 18) + circ(180, 18, 16, '#ffe08a', `stroke="${C.ink}" stroke-width="1.4"`) + line(170, 8, 190, 28) + line(190, 8, 170, 28);
  o += A(182, 116, 182, 140, { w: 2.4 }) + box(150, 142, 64, 24, { fill: '#fff', c: C.ink }) + T(182, 159, '(가)', { size: 13.5, halo: '' });
  return svg(364, 170, o);
}
function q1Cat() {
  let o = rect(0, 44, 100, 30, '#c7ccd2', `stroke="${C.ink}" stroke-width="1.2"`) + rect(264, 44, 100, 30, '#c7ccd2', `stroke="${C.ink}" stroke-width="1.2"`);
  o += box(100, 24, 164, 70, { fill: '#e9c58f', c: C.ink, rx: 16 });
  for (let y = 36; y < 92; y += 11) o += line(108, y, 256, y, { c: '#8a6a45', w: 0.9 });
  o += box(140, 46, 84, 26, { fill: '#fff', c: C.ink }) + T(182, 64, '촉매', { size: 13, halo: '' });
  o += T(46, 28, 'CO, NO', { size: 13.5, fill: RED }) + A(14, 59, 82, 59, { w: 2.2, c: RED }) + T(318, 28, 'CO₂, N₂', { size: 13.5, fill: green }) + A(280, 59, 350, 59, { w: 2.2, c: green });
  return svg(364, 104, o);
}
function q1Two() {
  const d = [[0, 2.0, 1], [50, 3.6, 2], [100, 4.8, 3], [150, 5.2, 6], [200, 4.9, 11]];
  const panel = (x0, ym, yt, name, i, c) => {
    const g = graph({ x0, y0: 150, w: 120, h: 110, xm: 210, ym, xticks: [0, 100, 200], yticks: yt, xname: '비료', yname: name, size: 12.2 });
    let o = g.g + poly(d.map(r => [g.X(r[0]), g.Y(r[i])]), { c, w: 2.4 });
    d.forEach(r => { o += dot(g.X(r[0]), g.Y(r[i]), 3, c); });
    [150, 200].forEach(x => { const r = d.find(q => q[0] === x); o += T(g.X(x) + (x === 200 ? 4 : -6), g.Y(r[i]) - 8, i === 1 ? r[i].toFixed(1) : r[i], { size: 12.2, fill: c }); });
    return o;
  };
  return svg(380, 192, panel(36, 6, [0, 2, 4, 6], '수확량(t/ha)', 1, GRN) + panel(230, 12, [0, 4, 8, 12], '질산 이온(mg/L)', 2, RED));
}

// ── 02
const lines2 = (ys, yt, ym) => {
  const g = graph({ x0: 46, y0: 162, w: 210, h: 126, xm: 24, ym, xticks: [0, 11.2, 22.4], yticks: yt, xname: '부피(L)', yname: '질량(g)', size: 12.2 });
  let o = g.g;
  ys.forEach(([n, half, c]) => { o += line(g.X(0), g.Y(0), g.X(22.4), g.Y(half * 2), { c, w: 2.4 }) + dot(g.X(11.2), g.Y(half), 3.4, c) + line(g.X(11.2), g.Y(half), g.X(11.2), g.Y(0), { c: C.line, w: 1, dash: '3 3' }) + line(g.X(11.2), g.Y(half), g.X(0), g.Y(half), { c: C.line, w: 1, dash: '3 3' }) + TS(g.X(22.4) + 7, g.Y(half * 2) + 4, n, { size: 13, fill: c }); });
  return svg(312, 202, o);
};
const q2Lines = () => lines2([['X', 14, BLUE], ['Y', 22, RED]], [0, 14, 22], 48);
const q2Lines2 = () => lines2([['X', 8, BLUE], ['Y', 22, RED]], [0, 8, 22], 48);
function q2Boxes() {
  const list = kind => [[kind, 26, 22, 15], [kind, 76, 34, -30], [kind, 38, 62, 50], [kind, 84, 76, -10]];
  let o = '';
  [['H2', '(가) H₂', 0.95], ['CH4', '(나) CH₄', 0.82], ['CO2', '(다) CO₂', 0.7]].forEach(([kind, name, k], i) => {
    const x = 6 + i * 126;
    o += vat(x, 6, 112, 98, list(kind), { k }) + T(x + 56, 123, name, { size: 13 }) + T(x + 56, 140, '5.6 L', { size: 12.2, w: 600, fill: C.soft });
  });
  return svg(380, 146, o);
}
function q2Cyl() {
  let o = cylinder(40, 14, 92, 122, 46, { list: [['CH4', 26, 24], ['CH4', 66, 20, 30]], k: 0.66, label: '(가) CH₄', sub: '4 g, 5.6 L' });
  o += cylinder(214, 14, 92, 122, 92, { list: [['A2', 26, 22, 20], ['A2', 66, 36, -30], ['A2', 36, 64, 60], ['A2', 68, 76, 0]], k: 1, label: '(나) X₂', sub: '16 g, 11.2 L' });
  return svg(350, 174, o);
}

// ── 03
function q3Parts() {
  const o = vat(8, 6, 258, 120, [['CH4', 40, 36, 0], ['CH4', 68, 90, 30], ['O2', 112, 30, 20], ['O2', 150, 80, -30], ['O2', 196, 34, 60], ['O2', 224, 90, -10]], { k: 1 });
  return svg(274, 132, o);
}
function q3MgO() {
  const g = graph({ x0: 46, y0: 160, w: 210, h: 124, xm: 5.4, ym: 10, xticks: [0, 2.4, 4.8], yticks: [0, 4, 8], xname: 'Mg(g)', yname: 'MgO(g)', size: 12.2 });
  let o = g.g + line(g.X(0), g.Y(0), g.X(5.2), g.Y(8.667), { c: RED, w: 2.4 });
  [[2.4, 4], [4.8, 8]].forEach(([x, y]) => { o += dot(g.X(x), g.Y(y), 3.6, RED) + line(g.X(x), g.Y(y), g.X(x), g.Y(0), { c: C.line, w: 1, dash: '3 3' }) + line(g.X(x), g.Y(y), g.X(0), g.Y(y), { c: C.line, w: 1, dash: '3 3' }); });
  return svg(312, 200, o);
}
function q3Zn() {
  const g = graph({ x0: 46, y0: 160, w: 210, h: 124, xm: 15, ym: 5.4, xticks: [0, 6.5, 13], yticks: [0, 2.24, 4.48], xname: 'M(g)', yname: 'H₂(L)', size: 12.2 });
  let o = g.g + line(g.X(0), g.Y(0), g.X(14.3), g.Y(4.928), { c: BLUE, w: 2.4 });
  [[6.5, 2.24], [13, 4.48]].forEach(([x, y]) => { o += dot(g.X(x), g.Y(y), 3.6, BLUE) + line(g.X(x), g.Y(y), g.X(x), g.Y(0), { c: C.line, w: 1, dash: '3 3' }) + line(g.X(x), g.Y(y), g.X(0), g.Y(y), { c: C.line, w: 1, dash: '3 3' }); });
  return svg(312, 200, o);
}
function q3AB() {
  let o = vat(8, 6, 258, 128, [['A2', 32, 28, 10], ['A2', 100, 52, -40], ['A2', 62, 102, 30], ['A2', 208, 92, -15], ['B2', 72, 26, 50], ['B2', 148, 26, -10], ['B2', 222, 36, 35], ['B2', 34, 70, -55], ['B2', 148, 72, 75], ['B2', 148, 108, 5]], { k: 1.05 });
  o += mol(30, 158, 'A2') + TS(48, 163, 'A₂', { size: 13 }) + mol(110, 158, 'B2') + TS(128, 163, 'B₂', { size: 13 });
  return svg(274, 172, o);
}
function q3Plateau() {
  const g = graph({ x0: 48, y0: 164, w: 236, h: 128, xm: 3.3, ym: 2.1, xticks: [0, 0.6, 1.2, 1.8, 2.4, 3.0], yticks: [0, 0.56, 1.12, 1.68], xname: 'Mg(g)', yname: 'H₂(L)', size: 12.2, xfmt: v => v ? v.toFixed(1) : '0' });
  const pts = [[0, 0], [0.6, 0.56], [1.2, 1.12], [1.8, 1.68], [2.4, 1.68], [3.0, 1.68]];
  let o = g.g + poly(pts.map(([x, y]) => [g.X(x), g.Y(y)]), { c: BLUE, w: 2.4 });
  pts.slice(1).forEach(([x, y]) => { o += dot(g.X(x), g.Y(y), 3.4, BLUE); });
  return svg(334, 204, o);
}
function q3Piston() {
  let o = cylinder(40, 14, 92, 130, 96, { list: [['CO', 24, 22, 20], ['CO', 64, 30, -30], ['CO', 38, 58, 70], ['O2', 62, 72, -10]], k: 0.8, label: '반응 전', sub: '8 L' });
  o += A(156, 90, 208, 90, { w: 2.6 }) + T(182, 78, '점화', { size: 12.5 });
  o += cylinder(232, 14, 92, 130, 84, { list: [['CO', 24, 22, 10], ['CO2', 56, 42, 20], ['CO', 66, 66, -40], ['CO2', 36, 66, -15]], k: 0.72, label: '반응 후', sub: '7 L' });
  o += T(182, 122, '분자 모형은', { size: 12.2, w: 600, fill: C.soft }) + T(182, 138, '일부만 그림', { size: 12.2, w: 600, fill: C.soft });
  return svg(365, 182, o);
}

// ── 평가
function x1Time() {
  const ev = [[1824, '시멘트 특허', 0], [1856, '합성염료', 1], [1897, '아스피린', 0], [1907, '합성 플라스틱', 1], [1913, '암모니아 공업 합성', 2], [1935, '나일론', 1]];
  const X = y => 26 + (y - 1815) / (1945 - 1815) * 330;
  let o = A(8, 70, 372, 70, { w: 2 });
  ev.forEach(([y, n, up]) => {
    const x = X(y), ty = up === 1 ? 24 : up === 2 ? 144 : 112;
    const tx = y === 1913 ? x + 4 : y === 1907 ? x - 14 : y === 1935 ? x - 2 : x;
    o += line(x, 70, x, up === 1 ? 40 : up === 2 ? 130 : 94, { c: C.soft, w: 1.2 }) + dot(x, 70, 4, up === 1 ? BLUE : GRN) + T(tx, ty, n, { size: 12.2 }) + T(tx, ty + 15, `${y}`, { size: 12.2, w: 600, fill: C.soft });
  });
  return svg(380, 164, o);
}
function x3Balloons() {
  const b = (x, y, c, name, gas) => `<ellipse cx="${x}" cy="${y}" rx="36" ry="43" fill="${c}" stroke="${C.ink}" stroke-width="1.4"/>` + poly([[x - 5, y + 48], [x, y + 41], [x + 5, y + 48]], { fill: c, w: 1.2 }) + T(x, y + 5, gas, { size: 15, halo: '' }) + T(x, 172, name, { size: 13 });
  let o = line(20, 156, 292, 156, { w: 2 });
  o += b(58, 54, '#ffe2a8', '(가)', 'He') + path('M58 102q10 24 -2 54', { w: 1 }) + A(108, 62, 108, 24, { c: RED, w: 2 });
  o += b(156, 110, '#cfe3f7', '(나)', 'N₂') + b(254, 110, '#dcd0ea', '(다)', 'CO₂');
  return svg(312, 180, o);
}
function x4Nh3() {
  const k = 0.82;
  let o = vat(6, 26, 164, 118, [['N2', 34, 28, 20], ['N2', 110, 66, -30], ['H2', 78, 22, 10], ['H2', 130, 28, -40], ['H2', 34, 64, 50], ['H2', 74, 56, -10], ['H2', 140, 92, 30], ['H2', 40, 98, 0], ['H2', 86, 94, 60], ['H2', 128, 58, -15]], { k });
  o += T(88, 18, '반응 전', { size: 13 }) + A(176, 86, 202, 86, { w: 2.6 });
  o += vat(208, 26, 164, 118, [['NH3', 34, 30, 0], ['NH3', 116, 34, 30], ['NH3', 48, 84, -20], ['NH3', 124, 86, 180], ['H2', 80, 56, 40], ['H2', 82, 104, -30]], { k }) + T(290, 18, '반응 후', { size: 13 });
  return svg(380, 150, o);
}
function x5CaCO3() {
  const g = graph({ x0: 52, y0: 162, w: 220, h: 126, xm: 4.4, ym: 0.62, xticks: [0, 1, 2, 3, 4], yticks: [0, 0.224, 0.448], xname: 'CaCO₃(g)', yname: 'CO₂(L)', size: 12.2 });
  const pts = [[0, 0], [1, 0.224], [2, 0.448], [3, 0.448], [4, 0.448]];
  let o = g.g + poly(pts.map(([x, y]) => [g.X(x), g.Y(y)]), { c: RED, w: 2.4 });
  pts.slice(1).forEach(([x, y]) => { o += dot(g.X(x), g.Y(y), 3.4, RED); });
  return svg(334, 202, o);
}
function x6N2H2() {
  const o = vat(8, 6, 258, 120, [['N2', 38, 30, 20], ['N2', 134, 86, -30], ['N2', 218, 32, 60], ['H2', 86, 26, 10], ['H2', 170, 34, -40], ['H2', 46, 78, 50], ['H2', 88, 96, -10], ['H2', 134, 48, 30], ['H2', 210, 90, 0]], { k: 1 });
  return svg(274, 132, o);
}
function x7Cyl() {
  let o = cylinder(36, 14, 84, 134, 46, { label: '(가) He', sub: '1 g' });
  o += [[58, 118], [90, 128]].map(([x, y]) => circ(x, y, 7, '#f6c445', `stroke="${C.ink}" stroke-width="1"`)).join('');
  o += cylinder(188, 14, 84, 134, 92, { list: [['O2', 24, 20, 20], ['O2', 58, 38, -30], ['O2', 30, 62, 60], ['O2', 60, 76, 0]], k: 0.9, label: '(나) O₂', sub: '16 g' });
  return svg(312, 186, o);
}
function x8Kink() {
  const g = graph({ x0: 46, y0: 160, w: 210, h: 122, xm: 9, ym: 5, xticks: [0, 2, 4, 6, 8], yticks: [0, 2, 4], xname: 'B(L)', yname: 'C(L)', size: 12.2 });
  let o = g.g + poly([[g.X(0), g.Y(0)], [g.X(6), g.Y(4)], [g.X(8.6), g.Y(4)]], { c: BLUE, w: 2.4 });
  o += dot(g.X(6), g.Y(4), 3.6, BLUE) + line(g.X(6), g.Y(4), g.X(6), g.Y(0), { c: C.line, w: 1, dash: '3 3' }) + line(g.X(6), g.Y(4), g.X(0), g.Y(4), { c: C.line, w: 1, dash: '3 3' });
  return svg(312, 200, o);
}
function y1Vol() {
  const g = graph({ x0: 46, y0: 160, w: 206, h: 122, xm: 4.6, ym: 7.4, xticks: [0, 1, 2, 3, 4], yticks: [0, 2, 4, 6], xname: 'B(L)', yname: '전체 부피(L)', size: 12.2 });
  let o = g.g + poly([[g.X(0), g.Y(6)], [g.X(2), g.Y(4)], [g.X(4), g.Y(6)]], { c: RED, w: 2.4 });
  [[0, 6], [2, 4], [4, 6]].forEach(([x, y]) => { o += dot(g.X(x), g.Y(y), 3.6, RED); });
  return svg(304, 200, o);
}

export const FIGQ = Object.fromEntries(Object.entries({
  q1Haber, q1Polymer, q1Fuel, q1Cat, q1Two, q2Lines, q2Lines2, q2Boxes, q2Cyl, q3Parts, q3MgO, q3Zn, q3AB, q3Plateau, q3Piston,
  x1Time, x3Balloons, x4Nh3, x5CaCO3, x6N2H2, x7Cyl, x8Kink, y1Vol,
}).map(([k, f]) => [k, fitQ(f)]));
