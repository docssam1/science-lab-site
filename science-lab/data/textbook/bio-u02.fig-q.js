// 생명과학 2단원 문제 그림(유형·내신·실력·평가·도전). 문제의 답은 그림에 적지 않는다.
import { C, svg, SHOTS, put, imgW, leads, r1, fitQ, RED, BLUE, GRN, T, TS, TE, P, line, poly, path, rect, box, circ, dot, A, Q, pill, smooth, node, inhibit, elbow, mk, neuron, AP } from './bio-u02.fig-lib.js';
import { apAxes, cordSection, rbc, well, yAb, skinPair } from './bio-u02.fig-c.js';

const SOFT = C.soft, PUR = '#7b4aa8', ORG = '#c9731e', NF = '#F0B45C', ND = '#b7792e';
const cell = (x, y, r = 9) => circ(x, y, r, NF, `stroke="${ND}" stroke-width="1.3"`) + circ(x, y, r * 0.4, PUR);
const term = (x, y, dx = 1) => [-6, 0, 6].map(d => line(x - 9 * dx, y, x, y + d, { c: NF, w: 3 }) + circ(x, y + d, 3, NF, `stroke="${ND}"`)).join('');
const axonLine = (d, w = 4) => path(d, { c: NF, w });
const stim = (x, y, label = '자극') => A(x, y - 34, x, y - 6, { c: RED, w: 2.6 }) + T(x, y - 40, label, { size: 12.5, fill: RED });
// 막전위(자극 도착 뒤 시간) 곡선
const apCurve = (G, t0, o = {}, cut = 4) => smooth([[G.X(0), G.Y(-70)], ...(t0 ? [[G.X(t0 * 0.5), G.Y(-70)]] : []), ...AP.map(([t, v]) => [G.X(t + t0), G.Y(v)]), [G.X(cut), G.Y(-70)]], o);
// 간단한 선 그래프 틀(세로: 상댓값)
const axes = ({ x0 = 46, y0 = 160, w = 260, h = 120, xm, ym = 100, xticks = [], yticks = [], xname, yname }) => {
  const X = v => x0 + v / xm * w, Y = v => y0 - v / ym * h;
  let o = A(x0, y0, x0 + w + 14, y0, { w: 1.4 }) + A(x0, y0, x0, y0 - h - 14, { w: 1.4 });
  for (const t of xticks) o += line(X(t), y0, X(t), y0 + 4) + T(X(t), y0 + 17, t, { size: 12.2, w: 600 });
  for (const v of yticks) o += line(x0 - 4, Y(v), x0, Y(v)) + TE(x0 - 7, Y(v) + 4, v, { size: 12.2, w: 600 });
  if (xname) o += TE(x0 + w + 14, y0 + 32, xname, { size: 12.2 });
  if (yname) o += TS(4, Math.max(14, y0 - h - 24), yname, { size: 12.2 });
  return { g: o, X, Y };
};
const curve = (G, pts, o) => smooth(pts.map(([x, y]) => [G.X(x), G.Y(y)]), o);
const key = (x, y, t, c, dash) => line(x, y, x + 24, y, { c, w: 3, dash }) + TS(x + 29, y + 4, t, { size: 12.2 });

// ── 1과
const t1Chain = () => {
  let o = box(4, 52, 40, 56, { fill: '#f6c9b0', c: '#b36a4d' }) + T(24, 126, '피부', { size: 12.5 });
  o += `<ellipse cx="200" cy="80" rx="62" ry="56" fill="#f6ead2" stroke="#b79a68" stroke-width="1.5"/>` + T(200, 154, '척수', { size: 12.5 });
  o += axonLine('M40 80L168 72') + line(100, 76, 100, 46, { c: NF, w: 3 }) + cell(100, 40, 11) + term(178, 72);
  o += cell(188, 76) + axonLine('M196 78L214 94', 3) + term(224, 96);
  o += cell(236, 100, 10) + axonLine('M244 100C280 108 290 80 330 80') + term(340, 80);
  o += `<ellipse cx="358" cy="80" rx="18" ry="34" fill="#c95a52" stroke="#8e342e" stroke-width="1.3"/>` + T(356, 130, '근육', { size: 12.5 });
  o += T(100, 20, 'A', { size: 15 }) + T(192, 52, 'B', { size: 15 }) + T(290, 66, 'C', { size: 15 });
  return svg(380, 162, o);
};
const t2AP = () => {
  const G = apAxes(62, 156, 250, 110);
  let o = G.g + apCurve(G, 0.6);
  o += rect(G.X(1.05), 40, G.X(1.6) - G.X(1.05), 116, '#f2a93b', 'opacity=".18"') + rect(G.X(1.85), 40, G.X(2.55) - G.X(1.85), 116, '#5a8fd8', 'opacity=".16"');
  o += T((G.X(1.05) + G.X(1.6)) / 2, 36, 'Ⅰ', { size: 14 }) + T((G.X(1.85) + G.X(2.55)) / 2, 36, 'Ⅱ', { size: 14 });
  o += line(G.X(1.32), G.Y(-6), G.X(1.32), 156, { c: SOFT, w: 1, dash: '3 3' }) + dot(G.X(1.32), G.Y(-8), 3.2) + T(G.X(1.32), 150, 't₁', { size: 12.5 });
  return svg(346, 192, o);
};
const t3Axon = () => {
  let o = box(14, 36, 346, 22, { fill: '#fbeccb', c: '#b7955c', rx: 11 });
  o += A(24, 6, 24, 34, { c: RED, w: 2.6 }) + T(48, 18, '자극', { size: 12.5, fill: RED, anchor: 'start' });
  [[2, 'P₁'], [4, 'P₂'], [6, 'P₃']].forEach(([cm, n]) => { const x = 24 + cm * 52; o += dot(x, 47, 4.5) + T(x, 30, n, { size: 13.5 }) + T(x, 76, cm + ' cm', { size: 12.2 }) + line(x, 58, x, 63, { c: SOFT }); });
  const G = apAxes(62, 204, 250, 82, { yticks: [-80, -70, 30], xname: '도착 뒤 시간(ms)' });
  o += G.g + apCurve(G, 0);
  return svg(360, 240, o);
};
const t4Syn = () => {
  let o = box(4, 40, 112, 34, { fill: '#fbe0b0', c: '#c98a2f', rx: 17 }) + `<circle cx="152" cy="80" r="50" fill="#fbe0b0" stroke="#c98a2f" stroke-width="1.5"/>` + rect(106, 44, 16, 26, '#fbe0b0');
  for (const [x, y] of [[140, 62], [168, 76], [146, 98], [178, 56]]) o += circ(x, y, 10, '#fff', 'stroke="#c98a2f" stroke-width="1.4"') + dot(x - 3, y, 2.2, PUR) + dot(x + 3, y - 2, 2.2, PUR) + dot(x + 1, y + 3, 2.2, PUR);
  o += box(216, 34, 46, 94, { fill: '#cfe9dc', c: '#4e9a77', rx: 14 }) + box(252, 66, 112, 30, { fill: '#cfe9dc', c: '#4e9a77', rx: 15 });
  for (const y of [56, 80, 104]) o += path(`M222 ${y - 8}h-9v16h9`, { c: BLUE, w: 3 });
  for (let i = 0; i < 9; i++) o += dot(205 + (i % 2) * 5, 50 + i * 8, 2.4, PUR);
  o += line(168, 76, 196, 144, { c: SOFT, w: 1 }) + T(200, 156, '㉠', { size: 14 }) + line(216, 104, 250, 144, { c: SOFT, w: 1 }) + T(256, 156, '㉡', { size: 14 });
  o += T(60, 26, '뉴런 A', { size: 15 }) + T(312, 50, '뉴런 B', { size: 15 });
  return svg(370, 164, o);
};
const d1Neuron = () => {
  const g = imgW('neuron', 6, 34, 368);
  const o = g.g + leads(g, [['dendrite', 36, 20, '㉠'], ['soma', 46, 182, '㉡'], ['myelin', 252, 22, '㉢'], ['node', 190, 22, '㉣'], ['terminal', 360, 182, '㉤']], { size: 14 });
  return svg(380, 196, o);
};
const apGraphMarks = () => {
  const G = apAxes(62, 186, 260, 140);
  let o = G.g + apCurve(G, 0.6);
  const m = (t, v, x, y, s) => dot(G.X(t + 0.6), G.Y(v), 3.6) + T(x, y, s, { size: 14 });
  o += m(-0.3, -70, G.X(0.3), G.Y(-70) - 9, '㉠') + m(0.72, -8, G.X(1.32) - 16, G.Y(-8) - 2, '㉡') + m(1, 30, G.X(1.6), G.Y(30) - 10, '㉢') + m(1.45, -30, G.X(2.05) + 16, G.Y(-30), '㉣') + m(2, -80, G.X(2.6), G.Y(-80) + 17, '㉤');
  return svg(346, 222, o);
};
const d9Perm = () => {
  const G = axes({ x0: 46, y0: 160, w: 260, h: 120, xm: 4, xticks: [1, 2, 3, 4], xname: '시간(ms)', yname: '막 투과도(상댓값)' });
  let o = G.g + curve(G, [[0, 2], [0.5, 3], [0.8, 30], [1.05, 90], [1.3, 60], [1.6, 12], [2, 3], [3, 2], [4, 2]], { c: RED }) + curve(G, [[0, 4], [0.9, 5], [1.4, 25], [1.9, 48], [2.4, 34], [3, 12], [3.6, 5], [4, 4]], { c: BLUE, dash: '7 4' });
  o += T(G.X(0.75), G.Y(70), '㉠', { size: 14, fill: RED }) + T(G.X(2.45), G.Y(52), '㉡', { size: 14, fill: BLUE });
  for (const [t, n] of [[0.9, 't₁'], [2.1, 't₂']]) o += line(G.X(t), G.Y(0), G.X(t), G.Y(98), { c: SOFT, w: 1, dash: '4 3' }) + T(G.X(t), G.Y(104), n, { size: 13 });
  return svg(340, 196, o);
};
const d12Three = () => {
  let o = '';
  // (가) 운동: 세포체 왼쪽 끝, 긴 축삭, 근육
  o += T(16, 34, '(가)', { size: 13 }) + neuron(66, 30, 228) + `<ellipse cx="326" cy="30" rx="18" ry="24" fill="#c95a52" stroke="#8e342e" stroke-width="1.3"/>`;
  // (나) 감각: 세포체가 옆에
  o += T(16, 108, '(나)', { size: 13 }) + box(46, 90, 16, 34, { fill: '#f6c9b0', c: '#b36a4d', rx: 4 }) + axonLine('M62 108L300 108') + line(180, 108, 180, 82, { c: NF, w: 3 }) + cell(180, 76, 12) + term(314, 108);
  // (다) 연합: 짧음
  o += T(16, 172, '(다)', { size: 13 }) + neuron(110, 168, 96, { myelin: 0, r: 12 });
  return svg(360, 196, o);
};
const d13Mid = () => {
  let o = box(10, 44, 340, 22, { fill: '#fbeccb', c: '#b7955c', rx: 11 });
  const x = cm => 140 + cm * 46;
  o += A(x(0), 12, x(0), 42, { c: RED, w: 2.6 }) + T(x(0) + 10, 20, '자극', { size: 12.5, fill: RED, anchor: 'start' });
  for (const [cm, n] of [[-2, 'P'], [0, 'Q'], [4, 'R']]) o += dot(x(cm), 55, 4.5) + T(x(cm), 82, n, { size: 14 });
  o += line(x(-2), 98, x(0), 98, { c: SOFT }) + line(x(0), 98, x(4), 98, { c: SOFT }) + [x(-2), x(0), x(4)].map(v => line(v, 92, v, 104, { c: SOFT })).join('') + T((x(-2) + x(0)) / 2, 116, '2 cm', { size: 12.2 }) + T((x(0) + x(4)) / 2, 116, '4 cm', { size: 12.2 });
  const G = apAxes(62, 240, 250, 76, { yticks: [-80, -70, 30], xname: '도착 뒤 시간(ms)' });
  o += G.g + apCurve(G, 0);
  return svg(360, 276, o);
};
const chainXYZ = (names, at) => {
  let o = '';
  for (let i = 0; i < 3; i++) { const x = 34 + i * 116; o += neuron(x, 50, 78, { myelin: 0, r: 12 }) + T(x + 30, 88, names[i], { size: 14 }); }
  o += A(at, 14, at, 44, { c: RED, w: 2.6 }) + T(at + 10, 20, '자극', { size: 12.5, fill: RED, anchor: 'start' });
  return o;
};
const d7Chain = () => svg(370, 98, chainXYZ(['X', 'Y', 'Z'], 34 + 116 + 45));
const e7Net = () => {
  const n = (x, y, len) => neuron(x, y, len, { myelin: 0, r: 11 });
  let o = n(36, 78, 76);
  o += path('M121 78C140 60 150 34 160 30', { c: NF, w: 3 }) + path('M121 78C140 96 150 116 160 120', { c: NF, w: 3 });
  o += n(188, 30, 70) + n(188, 122, 58) + n(286, 122, 60);
  o += T(62, 106, 'X', { size: 14 }) + T(226, 62, 'Y', { size: 14 }) + T(214, 154, 'Z', { size: 14 }) + T(316, 154, 'W', { size: 14 });
  o += A(218, 82, 218, 116, { c: RED, w: 2.6 }) + T(228, 92, '자극', { size: 12.5, fill: RED, anchor: 'start' });
  return svg(370, 162, o);
};
const e5Drug = () => {
  const G = apAxes(62, 186, 250, 140, { xm: 6, xticks: [1, 2, 3, 4, 5, 6] });
  let o = G.g + curve({ X: G.X, Y: G.Y }, [[0, -70], [0.6, -70], [1.05, -55], [1.3, -10], [1.6, 30], [1.9, -5], [2.2, -55], [2.6, -80], [3.1, -74], [3.6, -70], [6, -70]], { c: BLUE });
  o += curve({ X: G.X, Y: G.Y }, [[0, -70], [0.6, -70], [1.05, -55], [1.3, -10], [1.6, 30], [2.2, 22], [3, 0], [3.8, -35], [4.6, -60], [5.3, -69], [6, -70]], { c: RED, dash: '7 4' });
  o += key(204, 40, '㉮ 처리 전', BLUE) + key(204, 58, '㉯ 처리 후', RED, '7 4');
  return svg(346, 222, o);
};
const e2Two = () => {
  let o = T(12, 20, '(가)', { size: 13 }) + neuron(52, 16, 110, { myelin: 3, r: 10 }) + T(200, 20, '(나)', { size: 13 }) + neuron(240, 16, 110, { myelin: 0, r: 10 });
  const G = apAxes(62, 228, 250, 130);
  o += G.g + apCurve(G, 0.4, { c: BLUE }) + apCurve(G, 1.2, { c: RED, dash: '7 4' });
  o += T(G.X(1.4) - 18, G.Y(18), 'X', { size: 14, fill: BLUE }) + T(G.X(2.2) + 18, G.Y(18), 'Y', { size: 14, fill: RED });
  return svg(360, 262, o);
};
const e4Curve = () => {
  const G = apAxes(62, 186, 260, 140, { xname: '도착 뒤 시간(ms)' });
  let o = G.g + apCurve(G, 0);
  for (const [t, v] of [[1, 30], [2, -80], [3, -70]]) o += line(G.X(t), G.Y(v), G.X(t), G.Y(-90), { c: SOFT, w: 1, dash: '3 3' }) + dot(G.X(t), G.Y(v), 3.4);
  return svg(346, 222, o);
};

// ── 2과
const t5Lobes = () => {
  const g = imgW('lobes', 46, 4, 270);
  const o = g.g + leads(g, [['frontal', 24, 52, '㉠'], ['parietal', 330, 24, '㉡'], ['occipital', 348, 116, '㉢'], ['temporal', 30, 188, '㉣']], { size: 15 });
  return svg(370, 254, o);
};
const t6Brain = () => {
  const g = imgW('brain', 60, 0, 236);
  const o = g.g + leads(g, [['cerebrum', 40, 36, 'A'], ['hypothalamus', 34, 130, 'B'], ['midbrain', 326, 104, 'C'], ['medulla', 322, 178, 'D'], ['cerebellum', 342, 144, 'E']], { size: 15 });
  return svg(370, 266, o);
};
const t7Arc = () => {
  const cx = 228, cy = 86;
  let o = cordSection(cx, cy, 0.82) + T(cx, cy + 84, '척수', { size: 12.5 });
  o += path('M6 120Q30 96 62 100L84 108Q66 126 34 136Z', { fill: '#f3d0ae', c: C.woodD, w: 1.3 }) + path('M2 108l18 4', { c: '#5a7a44', w: 4 }) + T(32, 156, '손가락', { size: 12.5 });
  o += path(`M44 108C60 40 110 26 ${cx - 40} ${cy - 30}`, { c: '#4a76b8', w: 3 }) + circ(96, 46, 8, '#7fa4d8', 'stroke="#35598f"') + A(cx - 62, cy - 36, cx - 30, cy - 24, { c: '#4a76b8', w: 3 });
  o += line(cx - 26, cy - 22, cx - 22, cy + 20, { c: PUR, w: 3 }) + circ(cx - 27, cy - 24, 5, PUR);
  o += circ(cx - 22, cy + 22, 7, '#d9786a', 'stroke="#a03f32"') + path(`M${cx - 22} ${cy + 22}C150 170 80 176 60 152`, { c: '#c45c4c', w: 3 }) + A(66, 160, 56, 142, { c: '#c45c4c', w: 3 });
  o += `<ellipse cx="60" cy="136" rx="30" ry="9" fill="#c95a52" stroke="#8e342e" transform="rotate(-22 60 136)"/>` + T(108, 152, '근육', { size: 12.5 });
  o += T(126, 22, 'A', { size: 15 }) + T(cx - 2, cy + 6, 'B', { size: 15 }) + T(132, 182, 'C', { size: 15 });
  o += A(cx - 24, cy - 30, cx - 10, 10, { c: SOFT, w: 1.6, dash: '5 3' }) + TS(cx - 2, 12, '대뇌로', { size: 12.2, fill: SOFT });
  return svg(340, 190, o);
};
const heart = (x, y) => path(`M${x} ${y + 26}C${x - 34} ${y + 2} ${x - 32} ${y - 26} ${x - 14} ${y - 24}C${x - 6} ${y - 23} ${x} ${y - 14} ${x} ${y - 12}C${x} ${y - 14} ${x + 6} ${y - 23} ${x + 14} ${y - 24}C${x + 32} ${y - 26} ${x + 34} ${y + 2} ${x} ${y + 26}Z`, { fill: '#d9655c', c: '#8e342e', w: 1.5 });
const stomach = (x, y) => path(`M${x - 6} ${y - 30}C${x + 4} ${y - 16} ${x + 28} ${y - 26} ${x + 26} ${y + 2}C${x + 24} ${y + 28} ${x - 14} ${y + 32} ${x - 30} ${y + 16}L${x - 24} ${y + 6}C${x - 10} ${y + 12} ${x + 2} ${y + 6} ${x - 4} ${y - 6}C${x - 8} ${y - 14} ${x - 16} ${y - 18} ${x - 14} ${y - 30}Z`, { fill: '#e8a58c', c: '#9a5240', w: 1.5 });
// 자율 신경 두 갈래: [이름, y, 신경절 x]
const autoPaths = (rows, x0 = 66, x1 = 296) => rows.map(([n, y, gx]) => line(x0, y, gx - 8, y, { w: 2.8 }) + cell(x0 + 10, y, 7) + line(gx - 8, y - 6, gx - 8, y + 6, { w: 3 }) + circ(gx + 8, y, 12, NF, `stroke="${ND}" stroke-width="1.4"`) + line(gx + 20, y, x1 - 8, y, { w: 2.8 }) + A(x1 - 22, y, x1, y, { w: 2.8 }) + (n ? T(x0 + 34, y - 9, n, { size: 14 }) : '')).join('');
const autoFig = (organ, name, rows) => {
  let o = box(2, 14, 58, 122, { fill: '#fbe4df', c: '#d9503f' }) + T(31, 80, '중추', { size: 13, halo: '' });
  o += autoPaths(rows) + organ(330, 74) + T(330, 130, name, { size: 12.5 });
  o += T(rows[0][2] + 8, 18, '신경절', { size: 12.2, fill: SOFT }) + line(rows[0][2] + 8, 22, rows[0][2] + 8, rows[0][1] - 14, { c: SOFT, w: 1 });
  return svg(364, 142, o);
};
const t8Auto = () => autoFig(heart, '심장', [['(가)', 50, 126], ['(나)', 104, 246]]);
const x8Auto = () => autoFig(stomach, '위', [['(가)', 50, 246], ['(나)', 104, 126]]);
const d6Cord = () => {
  const cx = 240, cy = 108;
  let o = cordSection(cx, cy, 0.95);
  o += path(`M${cx - 38} ${cy - 38}C${cx - 86} ${cy - 60} ${cx - 124} ${cy - 38} ${cx - 152} ${cy - 6}`, { c: '#4a76b8', w: 7 }) + `<ellipse cx="${cx - 118}" cy="${cy - 36}" rx="16" ry="12" fill="#7fa4d8" stroke="#35598f"/>`;
  o += path(`M${cx - 34} ${cy + 38}C${cx - 86} ${cy + 56} ${cx - 124} ${cy + 34} ${cx - 152} ${cy - 6}`, { c: '#c45c4c', w: 7 }) + path(`M${cx - 152} ${cy - 6}h-42`, { c: '#8a7560', w: 10 });
  const lab = (x, y, tx, ty, t) => line(x, y, tx, ty - 5, { c: SOFT, w: 1 }) + dot(x, y, 2.4) + T(tx, ty, t, { size: 14 });
  o += lab(cx - 72, cy - 50, cx - 80, 22, '㉠') + lab(cx - 80, cy + 47, cx - 96, 200, '㉡') + lab(cx + 30, cy + 12, 356, cy + 42, '㉢') + lab(cx + 66, cy - 36, 356, cy - 46, '㉣') + lab(cx - 122, cy - 40, cx - 148, 22, '㉤');
  return svg(380, 206, o);
};
const d11Heart = () => {
  const G = axes({ x0: 60, y0: 156, w: 250, h: 114, xm: 60, ym: 120, yticks: [40, 70, 100], xname: '시간', yname: '심장 박동 수(회/분)' });
  let o = G.g + curve(G, [[0, 70], [8, 70], [13, 86], [20, 102], [25, 92], [31, 72], [36, 70], [42, 56], [50, 44], [55, 50], [60, 62]], { c: BLUE });
  for (const [a, b, n] of [[8, 20, 'X 자극'], [36, 50, 'Y 자극']]) o += rect(G.X(a), G.Y(120), G.X(b) - G.X(a), 114, '#f2a93b', 'opacity=".16"') + T((G.X(a) + G.X(b)) / 2, G.Y(120) + 14, n, { size: 12.5 });
  return svg(340, 192, o);
};
const d13Paths = () => {
  let o = box(2, 6, 50, 176, { fill: '#fbe4df', c: '#d9503f' }) + T(27, 98, '중추', { size: 13, halo: '' });
  const end = (x, y, s) => mk(x, y - 20, s, { size: 13 }) + line(x, y - 10, x, y - 3, { c: SOFT, w: 1 });
  o += TS(62, 24, '(가)', { size: 13 }) + line(52, 42, 302, 42, { w: 2.8 }) + cell(62, 42, 7) + A(290, 42, 312, 42, { w: 2.8 }) + end(302, 42, '㉠') + T(344, 46, '골격근', { size: 12.5 });
  o += TS(62, 82, '(나)', { size: 13 }) + line(52, 102, 108, 102, { w: 2.8 }) + cell(62, 102, 7) + line(108, 96, 108, 108, { w: 3 }) + circ(124, 102, 12, NF, `stroke="${ND}"`) + line(136, 102, 302, 102, { w: 2.8 }) + A(290, 102, 312, 102, { w: 2.8 }) + end(104, 102, '㉡') + end(302, 102, '㉢') + T(344, 106, '심장', { size: 12.5 });
  o += TS(62, 142, '(다)', { size: 13 }) + line(52, 164, 244, 164, { w: 2.8 }) + cell(62, 164, 7) + line(244, 158, 244, 170, { w: 3 }) + circ(260, 164, 12, NF, `stroke="${ND}"`) + line(272, 164, 302, 164, { w: 2.8 }) + A(290, 164, 312, 164, { w: 2.8 }) + end(240, 164, '㉣') + end(302, 164, '㉤') + T(344, 168, '심장', { size: 12.5 });
  return svg(376, 186, o);
};
const sideBrain = (x, y, spot) => {
  let o = path(`M${x + 8} ${y + 44}C${x} ${y + 14} ${x + 30} ${y} ${x + 58} ${y + 2}C${x + 92} ${y + 4} ${x + 108} ${y + 26} ${x + 102} ${y + 46}C${x + 98} ${y + 58} ${x + 78} ${y + 56} ${x + 68} ${y + 60}C${x + 50} ${y + 70} ${x + 26} ${y + 68} ${x + 24} ${y + 56}C${x + 14} ${y + 56} ${x + 9} ${y + 52} ${x + 8} ${y + 44}Z`, { fill: '#e9ddd2', c: '#8a7560', w: 1.5 });
  o += path(`M${x + 24} ${y + 50}Q${x + 50} ${y + 42} ${x + 80} ${y + 34}M${x + 56} ${y + 3}Q${x + 50} ${y + 20} ${x + 56} ${y + 40}`, { c: '#a89682', w: 1.1 });
  o += `<ellipse cx="${x + spot[0]}" cy="${y + spot[1]}" rx="${spot[2]}" ry="${spot[3]}" fill="#e5533d" opacity=".82" transform="rotate(${spot[4] || 0} ${x + spot[0]} ${y + spot[1]})"/>`;
  return o + path(`M${x + 72} ${y + 62}q18-6 24 6q-10 10-24 2z`, { fill: '#d8c4b6', c: '#8a7560', w: 1.2 });
};
const e1Pet = () => {
  const list = [['(가)', [88, 34, 11, 15]], ['(나)', [28, 40, 11, 9]], ['(다)', [68, 18, 10, 15, -10]], ['(라)', [55, 52, 18, 8, -14]], ['(마)', [46, 20, 7, 19, -8]]];
  let o = TS(8, 14, '← 앞(이마)', { size: 12.2, fill: SOFT });
  list.forEach(([n, s], i) => { const x = i < 3 ? 6 + i * 124 : 68 + (i - 3) * 124, y = i < 3 ? 20 : 118; o += sideBrain(x, y, s) + T(x + 56, y + 88, n, { size: 13 }); });
  return svg(380, 214, o);
};
const e9Cut = () => {
  const cx = 176, cy = 134;
  let o = `<ellipse cx="${cx}" cy="28" rx="52" ry="22" fill="#eeb1a4" stroke="#a85a50" stroke-width="1.4"/>` + T(cx, 33, '대뇌', { size: 12.5, halo: '' });
  o += cordSection(cx, cy, 0.64) + T(cx + 82, cy + 6, '척수(반사 중추)', { size: 12.2, anchor: 'start' });
  o += line(cx, 50, cx, cy - 22, { c: PUR, w: 3 }) + A(cx, cy - 34, cx, cy - 8, { c: PUR, w: 3 });
  o += path(`M40 ${cy - 6}C60 ${cy - 56} 110 ${cy - 44} ${cx - 18} ${cy - 14}`, { c: '#4a76b8', w: 3 }) + A(cx - 40, cy - 26, cx - 16, cy - 12, { c: '#4a76b8', w: 3 });
  o += path(`M${cx - 16} ${cy + 16}C110 ${cy + 46} 70 ${cy + 46} 42 ${cy + 16}`, { c: '#c45c4c', w: 3 }) + A(52, cy + 26, 40, cy + 12, { c: '#c45c4c', w: 3 });
  o += box(8, cy - 8, 40, 26, { fill: '#f3d0ae', c: C.woodD }) + T(28, cy + 34, '다리', { size: 12.5 });
  const cut = (x, y, s) => path(`M${x - 6} ${y - 8}l12 16M${x + 6} ${y - 8}l-12 16`, { c: C.ink, w: 2.4 }) + mk(x, y + (s === '②' ? 26 : -22), s, { size: 13 });
  o += cut(88, cy - 36, '①') + cut(88, cy + 39, '②') + `${path(`M${cx - 8} 72l16 10M${cx + 8} 72l-16 10`, { c: C.ink, w: 2.4 })}` + mk(cx + 30, 76, '③', { size: 13 }) + path(`M${cx + 44} 16l14 12M${cx + 58} 16l-14 12`, { c: C.ink, w: 2.4 }) + mk(cx + 74, 34, '④', { size: 13 }) + line(cx + 36, 26, cx + 46, 24, { c: SOFT });
  return svg(360, 204, o);
};
const e6Iris = () => {
  let o = box(2, 14, 58, 122, { fill: '#fbe4df', c: '#d9503f' }) + T(31, 80, '중추', { size: 13, halo: '' });
  o += autoPaths([['(가)', 48, 122], ['(나)', 106, 244]], 66, 298);
  o += circ(334, 77, 34, '#fbf7f2', `stroke="#8a7560" stroke-width="1.5"`) + circ(334, 77, 18, '#8a5a2c') + circ(334, 77, 8, '#171310') + circ(329, 71, 3, '#fff') + T(334, 128, '홍채·동공', { size: 12.5 });
  o += T(130, 18, '신경절', { size: 12.2, fill: SOFT });
  return svg(378, 142, o);
};

// ── 3과
const thyroidAxis = () => {
  let o = node(130, 24, 130, '시상 하부', { fill: '#efe4f7', c: PUR }) + node(130, 88, 130, '뇌하수체 전엽', { fill: '#fdeccb', c: ORG }) + node(130, 152, 130, '갑상샘', { fill: '#fbe0dc', c: '#c94a5e' });
  o += A(130, 41, 130, 70, { w: 2.4 }) + TS(138, 60, 'TRH', { size: 12.5 }) + A(130, 105, 130, 134, { w: 2.4 }) + TS(138, 124, 'TSH', { size: 12.5 });
  o += A(130, 169, 130, 196, { w: 2.4 }) + node(130, 212, 80, '티록신', { fill: '#fff6dd', c: ORG, h: 28 });
  o += inhibit([[172, 212], [268, 212], [268, 88], [198, 88]]) + inhibit([[268, 100], [296, 100], [296, 24], [198, 24]]) + T(326, 128, '억제', { size: 12.5, fill: RED });
  return svg(348, 232, o);
};
const t10Graph = () => {
  const G = axes({ x0: 46, y0: 160, w: 258, h: 118, xm: 4, xticks: [1, 2, 3, 4], xname: '마신 뒤 시간(시간)', yname: '상댓값' });
  let o = G.g + curve(G, [[0, 36], [0.5, 66], [1, 88], [1.6, 62], [2.2, 44], [3, 36], [4, 36]], { c: C.ink }) + curve(G, [[0, 18], [0.5, 52], [1, 78], [1.6, 60], [2.2, 34], [3, 20], [4, 18]], { c: BLUE, dash: '7 4' }) + curve(G, [[0, 56], [0.5, 40], [1, 24], [1.6, 28], [2.2, 42], [3, 54], [4, 56]], { c: RED, dash: '2 5' });
  o += key(104, 18, '혈당량', C.ink) + key(186, 18, 'X', BLUE, '7 4') + key(246, 18, 'Y', RED, '2 5');
  return svg(336, 196, o);
};
const t11Skin = () => {
  const a = imgW('skinCold', 4, 24, 184), b = imgW('skinHot', 196, 28, 184);
  return svg(384, 176, a.g + b.g + T(96, 16, '(가)', { size: 13.5 }) + T(288, 16, '(나)', { size: 13.5 }));
};
const t12Graph = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 120, xm: 10, xname: '혈장 삼투압', yname: '혈액의 ADH 농도' });
  let o = G.g + curve(G, [[1, 8], [3, 12], [5, 28], [7, 56], [9, 90]], { c: BLUE });
  for (const [x, y, n] of [[4, 19, 'p₁'], [7.6, 66, 'p₂']]) o += line(G.X(x), G.Y(0), G.X(x), G.Y(y), { c: SOFT, w: 1, dash: '4 3' }) + dot(G.X(x), G.Y(y), 4) + T(G.X(x), G.Y(0) + 17, n, { size: 13 });
  return svg(330, 196, o);
};
const d6Loop = () => {
  let o = node(66, 34, 104, '혈당량 증가', { fill: '#fff6dd', c: ORG }) + node(196, 34, 96, '이자', { fill: '#efe4f7', c: PUR }) + node(318, 34, 80, '㉠ 분비', { fill: '#fff', c: C.ink });
  o += A(119, 34, 147, 34) + A(245, 34, 277, 34);
  o += A(318, 51, 318, 84) + node(290, 104, 150, '세포의 포도당 흡수 ↑|간: 글리코젠 저장', { fill: '#e8eefb', c: BLUE, h: 42 });
  o += A(213, 104, 170, 104) + node(116, 104, 104, '혈당량 감소', { fill: '#e2f0e6', c: GRN });
  return svg(372, 132, o);
};
const d9Diab = () => {
  const panel = (y0, title, ser, ym) => {
    const G = axes({ x0: 40, y0, w: 222, h: 82, xm: 3, ym, xticks: [1, 2, 3] });
    let o = G.g + TS(48, y0 - 90, title, { size: 12.5 });
    for (const [pts, c, dash] of ser) o += curve(G, pts, { c, dash });
    return o;
  };
  let o = panel(114, '혈당량', [[[[0, 30], [0.6, 56], [1.2, 40], [2, 30], [3, 30]], C.ink], [[[0, 62], [0.7, 88], [1.4, 92], [2.2, 86], [3, 80]], RED, '7 4'], [[[0, 52], [0.7, 82], [1.4, 84], [2.2, 72], [3, 64]], BLUE, '2 5']], 100);
  o += panel(236, '혈액의 인슐린 농도', [[[[0, 18], [0.6, 64], [1.2, 44], [2, 22], [3, 18]], C.ink], [[[0, 4], [0.7, 6], [1.4, 6], [2.2, 5], [3, 4]], RED, '7 4'], [[[0, 34], [0.7, 82], [1.4, 74], [2.2, 58], [3, 48]], BLUE, '2 5']], 100);
  o += TE(274, 268, '포도당 섭취 뒤(시간)', { size: 12.2 }) + key(284, 80, '건강', C.ink) + key(284, 104, '(가)', RED, '7 4') + key(284, 128, '(나)', BLUE, '2 5');
  return svg(346, 274, o);
};
const d13Run = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 118, xm: 60, xticks: [20, 40, 60], xname: '달리기 시간(분)', yname: '상댓값' });
  let o = G.g + curve(G, [[0, 52], [15, 49], [30, 50], [45, 48], [60, 47]], { c: C.ink }) + curve(G, [[0, 34], [15, 24], [30, 18], [45, 15], [60, 13]], { c: BLUE, dash: '7 4' }) + curve(G, [[0, 62], [15, 70], [30, 80], [45, 86], [60, 90]], { c: RED, dash: '2 5' });
  o += key(70, 18, '혈당량', C.ink) + key(152, 18, '인슐린', BLUE, '7 4') + key(234, 18, '글루카곤', RED, '2 5');
  return svg(344, 196, o);
};
const d10Hypo = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 116, xm: 8, yname: '상댓값', xname: '시상 하부의 온도(℃)' });
  let o = G.g + [[2, '35'], [4, '37'], [6, '39']].map(([x, t]) => line(G.X(x), 160, G.X(x), 164) + T(G.X(x), 177, t, { size: 12.2 })).join('');
  o += curve(G, [[0.5, 88], [2, 68], [3, 46], [4, 24], [5, 21], [6, 20], [7.5, 20]], { c: RED }) + curve(G, [[0.5, 4], [2, 5], [3, 6], [4, 10], [5, 34], [6, 62], [7.5, 92]], { c: BLUE, dash: '7 4' });
  o += key(98, 24, '열 생산량', RED) + key(198, 24, '땀 분비량', BLUE, '7 4');
  return svg(340, 196, o);
};
const e4Fever = () => {
  const x0 = 50, y0 = 162, w = 260, h = 120, X = t => x0 + t / 10 * w, Y = v => y0 - (v - 36) / 4 * h;
  let o = A(x0, y0, x0 + w + 14, y0, { w: 1.4 }) + A(x0, y0, x0, y0 - h - 14, { w: 1.4 }) + TS(4, 16, '온도(℃)', { size: 12.2 }) + TE(x0 + w + 14, y0 + 32, '시간', { size: 12.2 });
  for (const v of [37, 38, 39]) o += line(x0 - 4, Y(v), x0, Y(v)) + TE(x0 - 7, Y(v) + 4, v, { size: 12.2 });
  o += poly([[X(0), Y(37)], [X(1.5), Y(37)], [X(1.5), Y(39)], [X(6), Y(39)], [X(6), Y(37)], [X(10), Y(37)]], { c: RED, w: 2.2, dash: '7 4' });
  o += smooth([[0, 37], [1.5, 37], [2.2, 37.5], [3, 38.4], [3.8, 38.95], [4.8, 39], [6, 39], [6.8, 38.5], [7.6, 37.6], [8.6, 37.05], [10, 37]].map(([t, v]) => [X(t), Y(v)]));
  for (const [a, b, n] of [[1.5, 3.8, 'Ⅰ'], [6, 8.6, 'Ⅱ']]) o += rect(X(a), Y(39.8), X(b) - X(a), y0 - Y(39.8), '#f2a93b', 'opacity=".14"') + T((X(a) + X(b)) / 2, Y(39.8) + 15, n, { size: 14 });
  o += key(92, 14, '체온', BLUE) + key(184, 14, '설정 온도', RED, '7 4');
  return svg(340, 198, o);
};
const e3Drink = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 118, xm: 120, xticks: [30, 60, 90, 120], xname: '마신 뒤 시간(분)', yname: '오줌의 양(상댓값)' });
  let o = G.g + curve(G, [[0, 16], [15, 20], [30, 56], [45, 86], [60, 66], [90, 28], [120, 18]], { c: BLUE }) + curve(G, [[0, 16], [15, 17], [30, 22], [45, 27], [60, 28], [90, 25], [120, 21]], { c: ORG, dash: '7 4' });
  o += T(G.X(55), G.Y(84), '(가)', { size: 13, fill: BLUE }) + T(G.X(88), G.Y(38), '(나)', { size: 13, fill: ORG });
  return svg(336, 196, o);
};

// ── 4과
const t14Flow = () => {
  let o = node(56, 26, 100, '대식 세포', { fill: '#efe4f7', c: PUR }) + node(196, 26, 110, '㉠ 림프구', { fill: '#fff', c: C.ink }) + node(324, 26, 88, 'B 림프구', { fill: '#e2f0e6', c: GRN });
  o += A(108, 26, 138, 26) + TE(148, 56, '(가)', { size: 13.5 }) + A(253, 26, 278, 26);
  o += A(180, 43, 108, 76) + node(86, 94, 130, '㉡ T 림프구', { fill: '#fff', c: C.ink }) + A(86, 111, 86, 140) + node(86, 158, 150, '감염된 세포 제거', { fill: '#e8eefb', c: BLUE });
  o += A(324, 43, 324, 76) + node(324, 94, 80, '㉢', { fill: '#fff', c: C.ink }) + A(324, 111, 324, 140) + node(324, 158, 80, '항체', { fill: '#e2f0e6', c: GRN }) + T(262, 128, '(나)', { size: 13.5 });
  return svg(376, 182, o);
};
const t15Slide = () => svg(260, 124, T(72, 18, '항 A 혈청', { size: 12.5 }) + T(190, 18, '항 B 혈청', { size: 12.5 }) + well(72, 72, 0, 36) + well(190, 72, 1, 36) + T(130, 120, '혈액을 섞은 결과', { size: 12.2, fill: SOFT }));
const x16Slide = () => svg(340, 124, [['항 A 혈청', 1], ['항 B 혈청', 1], ['항 Rh 혈청', 0]].map(([t, c], i) => T(60 + i * 110, 18, t, { size: 12.5 }) + well(60 + i * 110, 70, c, 34)).join('') + T(170, 120, '혈액을 섞은 결과', { size: 12.2, fill: SOFT }));
const t16Graph = () => {
  const G = axes({ x0: 46, y0: 162, w: 258, h: 122, xm: 8, xticks: [2, 4, 6, 8], xname: '시간(주)', yname: '항체 농도(상댓값)' });
  let o = G.g + curve(G, [[0, 0], [0.7, 4], [1.5, 24], [2.2, 28], [3, 18], [4, 12], [4.4, 40], [5, 88], [5.8, 92], [6.8, 82], [8, 74]], { c: BLUE }) + curve(G, [[4, 0], [4.7, 3], [5.5, 22], [6.2, 26], [7, 20], [8, 15]], { c: RED, dash: '7 4' });
  o += A(G.X(0) + 1, 196, G.X(0) + 1, 182, { c: C.ink }) + T(G.X(0) + 6, 208, 'A 주사', { size: 12.2, anchor: 'start' }) + A(G.X(4), 196, G.X(4), 182, { c: C.ink }) + T(G.X(4), 208, 'A·B 주사', { size: 12.2 });
  o += key(92, 16, 'A에 대한 항체', BLUE) + key(214, 16, 'B에 대한 항체', RED, '7 4');
  return svg(340, 216, o);
};
const d6Germs = () => {
  let o = box(20, 40, 150, 72, { fill: '#cfe6b4', c: '#4f8a34', sw: 4, rx: 36 }) + path('M55 78q10-22 28-6t26-6q18-6 18 10t-24 10q-14 14-28 4t-20-12z', { c: PUR, w: 2.4 });
  for (let i = 0; i < 16; i++) o += dot(44 + (i * 29) % 104, 58 + (i * 17) % 40, 2.4, '#4e6a9a');
  o += path('M170 76q14-18 24 0t22 0', { c: '#4f8a34', w: 2 }) + T(96, 136, '(가)', { size: 13.5 });
  const cx = 300, cy = 74, R = 36, pt = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  o += poly(Array.from({ length: 6 }, (_, i) => pt(i * Math.PI / 3, R)), { fill: '#e8d4ee', c: '#7a2e78', w: 2.4 });
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.26; const [x1, y1] = pt(a, R - 3), [x2, y2] = pt(a, R + 11); o += line(x1, y1, x2, y2, { c: '#7a2e78', w: 2 }) + dot(x2, y2, 3.4, '#c4557a'); }
  o += path(`M${cx - 18} ${cy}q8-16 16 0t16 0t6-8`, { c: PUR, w: 2.4 }) + T(cx, 136, '(나)', { size: 13.5 });
  o += TS(20, 20, '(크기 비율은 실제와 다르다)', { size: 12.2, fill: SOFT });
  return svg(360, 144, o);
};
const d10Inflam = () => {
  let o = rect(4, 36, 368, 124, '#f9d9c8') + rect(4, 36, 368, 14, '#dca184') + path('M178 36l10 22 6-22z', { fill: '#fff', c: '#8a4a38', w: 1.4 });
  o += path('M184 8l4 30', { c: '#777f88', w: 5 }) + T(208, 22, '상처', { size: 12.5, anchor: 'start' });
  o += path('M4 130C70 130 90 122 130 116S230 116 260 122S340 132 372 130L372 154C320 154 290 160 250 162S150 164 110 156S40 150 4 150Z', { fill: '#e06a5e', c: '#9a3a30', w: 1.4 }) + T(336, 147, '모세혈관', { size: 12.2, fill: '#fff', halo: '' });
  o += circ(70, 86, 22, '#c9b6e4', 'stroke="#6f55a0" stroke-width="1.5"') + circ(70, 86, 8, '#7a56a8') + [[-12, -8], [10, -10], [12, 9], [-9, 11]].map(([x, y]) => dot(70 + x, 86 + y, 3.4, '#e0902a')).join('') + T(34, 78, '㉠', { size: 14 });
  for (let i = 0; i < 8; i++) o += dot(96 + i * 7, 96 + (i % 3) * 8, 2.6, '#e0902a');
  o += T(126, 82, '히스타민', { size: 12.2 }) + A(104, 100, 130, 116, { c: ORG, w: 2 });
  const rod = (x, y, a) => `<rect x="${x - 8}" y="${y - 4}" width="16" height="8" rx="4" fill="#6fae3f" stroke="#4f8a34" transform="rotate(${a} ${x} ${y})"/>`;
  o += path('M250 60C290 52 316 72 306 92C318 112 282 122 262 112C240 122 222 102 232 90C218 72 232 60 250 60Z', { fill: '#d9eaf8', c: '#4a76b8', w: 1.6 }) + circ(276, 96, 10, '#5a78b8') + rod(250, 80, 30) + rod(204, 66, -30) + rod(196, 90, 50) + T(334, 80, '㉡', { size: 14 });
  o += A(246, 122, 244, 112, { c: BLUE, w: 2 }) + A(236, 140, 246, 118, { c: BLUE, w: 2 });
  return svg(376, 168, o);
};
const d9Two = () => {
  const G = axes({ x0: 46, y0: 160, w: 258, h: 120, xm: 8, xticks: [2, 4, 6, 8], xname: '시간(주)', yname: '항체 X의 농도' });
  let o = G.g + curve(G, [[0, 0], [0.7, 4], [1.5, 22], [2.2, 30], [3, 20], [4, 13], [4.4, 44], [5, 90], [5.8, 94], [6.8, 84], [8, 76]], { c: BLUE });
  for (const [a, b, n] of [[0.7, 2.2, 'Ⅰ'], [4, 5, 'Ⅱ']]) o += rect(G.X(a), G.Y(100), G.X(b) - G.X(a), 120, '#f2a93b', 'opacity=".16"') + T((G.X(a) + G.X(b)) / 2, G.Y(100) + 14, n, { size: 14 });
  for (const t of [0, 4]) o += A(G.X(t) + 1, 196, G.X(t) + 1, 182, {}) + T(G.X(t) + (t ? 0 : 4), 208, 'X 주사', { size: 12.2, anchor: t ? 'middle' : 'start' });
  return svg(340, 214, o);
};
const e8Virus = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 118, xm: 14, xticks: [2, 4, 6, 8, 10, 12], xname: '감염 뒤 시간(일)', yname: '상댓값' });
  let o = G.g + curve(G, [[0, 2], [2, 32], [4, 82], [5, 88], [7, 56], [9, 20], [11, 4], [14, 2]], { c: C.ink }) + curve(G, [[0, 2], [3, 6], [5, 38], [7, 70], [8, 68], [10, 38], [12, 20], [14, 16]], { c: RED, dash: '7 4' }) + curve(G, [[0, 2], [4, 3], [6, 12], [8, 40], [10, 72], [12, 80], [14, 78]], { c: BLUE, dash: '2 5' });
  o += rect(G.X(6), G.Y(100), G.X(8) - G.X(6), 118, '#f2a93b', 'opacity=".16"') + T(G.X(7), G.Y(100) + 14, '㉠', { size: 14 });
  o += key(96, 16, 'X', C.ink) + key(158, 16, 'Y', RED, '7 4') + key(220, 16, 'Z', BLUE, '2 5');
  return svg(336, 196, o);
};
const e3Mix = () => svg(300, 130, T(80, 18, 'B형의 혈장', { size: 12.5 }) + T(220, 18, 'A형의 혈장', { size: 12.5 }) + well(80, 68, 1, 36) + well(220, 68, 0, 36) + T(150, 124, 'P의 적혈구를 섞은 결과', { size: 12.2, fill: SOFT }));
const e1Serum = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 118, xm: 8, xticks: [2, 4, 6, 8], xname: '맞은 뒤 시간(주)', yname: '항체 농도' });
  let o = G.g + curve(G, [[0, 86], [1, 64], [2, 44], [3, 28], [4, 18], [6, 7], [8, 3]], { c: RED, dash: '7 4' }) + curve(G, [[0, 0], [0.7, 3], [1.5, 24], [2.5, 58], [3.5, 62], [5, 48], [8, 36]], { c: BLUE });
  o += T(G.X(0.8), G.Y(84), '(가)', { size: 13, fill: RED, anchor: 'start' }) + T(G.X(3.6), G.Y(72), '(나)', { size: 13, fill: BLUE });
  return svg(336, 196, o);
};
const e4Mice = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 118, xm: 14, xticks: [2, 4, 6, 8, 10, 12], xname: 'P 주사 뒤 시간(일)', yname: '항체 농도' });
  let o = G.g + curve(G, [[0, 62], [2, 50], [4, 40], [6, 32], [8, 30], [10, 38], [12, 47], [14, 48]], { c: RED, dash: '7 4' }) + curve(G, [[0, 0], [1.5, 4], [3, 28], [5, 74], [7, 92], [10, 86], [14, 74]], { c: BLUE });
  o += line(G.X(4), G.Y(0), G.X(4), G.Y(53), { c: SOFT, w: 1, dash: '4 3' }) + dot(G.X(4), G.Y(52), 4, BLUE) + T(G.X(4), G.Y(0) - 8, '㉠', { size: 14 });
  o += key(86, 16, '생쥐 2', RED, '7 4') + key(186, 16, '생쥐 3', BLUE);
  return svg(336, 196, o);
};

// ── 대단원 평가
const x1Neurons = () => {
  let o = T(16, 34, '(가)', { size: 13 }) + box(44, 12, 16, 34, { fill: '#f6c9b0', c: '#b36a4d', rx: 4 }) + axonLine('M60 30L290 30') + line(170, 30, 170, 14, { c: NF, w: 3 }) + cell(170, 12, 10) + term(304, 30);
  o += T(16, 96, '(나)', { size: 13 }) + neuron(66, 92, 228) + `<ellipse cx="326" cy="92" rx="18" ry="24" fill="#c95a52" stroke="#8e342e" stroke-width="1.3"/>`;
  o += T(16, 156, '(다)', { size: 13 }) + neuron(110, 152, 96, { myelin: 0, r: 12 });
  return svg(360, 180, o);
};
const x10Glu = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 118, xm: 240, xticks: [60, 120, 180, 240], xname: '혈당량(mg/dL)', yname: '혈액의 호르몬 농도' });
  let o = G.g + curve(G, [[50, 8], [90, 20], [130, 46], [180, 74], [230, 90]], { c: BLUE }) + curve(G, [[50, 86], [90, 54], [130, 30], [180, 18], [230, 14]], { c: RED, dash: '7 4' });
  o += T(G.X(212), G.Y(96), 'X', { size: 14, fill: BLUE }) + T(G.X(62), G.Y(94), 'Y', { size: 14, fill: RED });
  return svg(336, 196, o);
};
const x12Osm = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 118, xm: 10, xname: '시간', yname: '혈장 삼투압' });
  let o = G.g + curve(G, [[0, 40], [1.5, 40], [3, 56], [4.5, 76], [5.5, 82], [6.5, 66], [8, 46], [10, 40]], { c: BLUE });
  for (const [a, b, n] of [[1.5, 5, 'Ⅰ'], [6, 9, 'Ⅱ']]) o += rect(G.X(a), G.Y(100), G.X(b) - G.X(a), 118, '#f2a93b', 'opacity=".14"') + T((G.X(a) + G.X(b)) / 2, G.Y(100) + 15, n, { size: 14 });
  return svg(336, 196, o);
};
const x23Vac = () => {
  const G = axes({ x0: 46, y0: 160, w: 250, h: 118, xm: 14, xticks: [2, 4, 6, 8, 10, 12], xname: 'P를 넣은 뒤 시간(일)', yname: 'P에 대한 항체 농도' });
  let o = G.g + curve(G, [[0, 16], [1, 18], [3, 56], [5, 90], [8, 88], [14, 76]], { c: BLUE }) + curve(G, [[0, 0], [3, 2], [5, 8], [8, 28], [11, 38], [14, 34]], { c: RED, dash: '7 4' });
  o += T(G.X(6.5), G.Y(98), '(가)', { size: 13, fill: BLUE }) + T(G.X(12), G.Y(48), '(나)', { size: 13, fill: RED });
  return svg(336, 196, o);
};
const x24Nerve = () => {
  let o = axonLine('M30 56L286 56', 7) + `<ellipse cx="322" cy="56" rx="36" ry="22" fill="#c95a52" stroke="#8e342e" stroke-width="1.4"/>` + T(322, 100, '근육', { size: 12.5 }) + T(34, 80, '신경', { size: 12.5 });
  const nx = 286, at = cm => nx - cm * 36;
  for (const [cm, n] of [[6, '6 cm 지점'], [2, '2 cm 지점']]) o += A(at(cm), 18, at(cm), 48, { c: RED, w: 2.6 }) + T(at(cm), 12, n, { size: 12.2, fill: RED });
  o += line(at(6), 114, nx, 114, { c: SOFT }) + line(at(2), 134, nx, 134, { c: SOFT }) + [[at(6), 114], [at(2), 134], [nx, 114], [nx, 134]].map(([x, y]) => line(x, y - 6, x, y + 6, { c: SOFT })).join('') + T((at(6) + at(2)) / 2, 110, '6 cm', { size: 12.2 }) + T((at(2) + nx) / 2, 130, '2 cm', { size: 12.2 });
  return svg(366, 142, o);
};

const raw = { t1Chain, t2AP, t3Axon, t4Syn, d1Neuron, d4AP: apGraphMarks, d9Perm, d12Three, d13Mid, d7Chain, e7Net, e5Drug, e2Two, e4Curve, t5Lobes, t6Brain, t7Arc, t8Auto, d6Cord, d11Heart, d13Paths, e1Pet, e9Cut, e6Iris, t9Axis: thyroidAxis, t10Graph, t11Skin, t12Graph, d6Loop, d9Diab, d13Run, d10Hypo, e4Fever, e3Drink, t14Flow, t15Slide, t16Graph, d6Germs, d10Inflam, d9Two, e8Virus, e3Mix, e1Serum, e4Mice, x1Neurons, x8Auto, x10Glu, x12Osm, x16Slide, x23Vac, x24Nerve };
export const FIGQ = Object.fromEntries(Object.entries(raw).map(([k, f]) => [k, fitQ(f)]));
