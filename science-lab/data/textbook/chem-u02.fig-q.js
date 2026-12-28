// 화학 2단원 유형·문항 그림. 좁은 칸에서도 글자가 작아지지 않게 fitQ를 거친다.
import { C, svg, sub, sup, ball, bond, model, lewis, lewisAtom, shell, dip, fitQ, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, graph } from './chem-u02.fig-lib.js';

const tri = ['(가)', '(나)', '(다)', '(라)', '(마)'];

// ── 01 ──
const tyCond = () => {
  const rows = [['물질', '고체', '액체'], ['X', '흐르지 않음', '흐름'], ['Y', '흐르지 않음', '흐르지 않음']];
  let o = '';
  rows.forEach((r, i) => r.forEach((v, j) => { const x = 10 + [0, 70, 190][j], w = [70, 120, 120][j], y = 8 + i * 30; o += rect(x, y, w, 30, i ? '#fff' : '#ece7da') + box(x, y, w, 30, { fill: 'none', rx: 0, sw: 0.9 }) + T(x + w / 2, y + 20, v, { size: 12.5, halo: '' }); }));
  return svg(330, 106, o);
};
// 물의 전기 분해: 두 시험관
const twoTubes = () => {
  let o = path('M36 92V172q0 10 10 10H254q10 0 10 -10V92', { w: 1.8 }) + rect(37, 118, 226, 62, '#d8eef7');
  const tube = (x, gas, label) => path(`M${x - 17} 146V34q0 -17 17 -17t17 17V146`, { w: 1.6 }) + rect(x - 16, 26, 32, gas, '#fff') + rect(x - 16, 26 + gas, 32, 120 - gas, '#d8eef7') + line(x - 16, 26 + gas, x + 16, 26 + gas, { c: '#4a8fb0', w: 1.4 }) + rect(x - 3.5, 132, 7, 48, '#4a5058') + T(x, 12, label, { size: 13 });
  o += tube(104, 72, '(가)') + tube(196, 36, '(나)');
  o += path('M104 180V200H132', { w: 1.6 }) + path('M196 180V200H176', { w: 1.6 }) + box(132, 190, 44, 20, { fill: '#e4e8ee', rx: 3 }) + T(154, 204.5, '전원', { size: 11.5, halo: '' });
  return o;
};
const tyHof = () => svg(240, 214, `<g transform="translate(-30 0)">${twoTubes()}</g>`);
// 도가니 전기 분해
const crucible = (melt, label) => {
  let o = path('M70 96q0 80 60 80h60q60 0 60 -80', { w: 2 }) + path('M78 112q6 60 54 60h56q48 0 54 -60z', { c: 'none', fill: '#ffcf8f' });
  o += rect(118, 56, 10, 92, '#4a5058') + rect(192, 56, 10, 92, '#4a5058');
  o += path('M123 56V30H140', { w: 1.6 }) + path('M197 56V30H180', { w: 1.6 }) + box(140, 20, 40, 20, { fill: '#e4e8ee', rx: 3 }) + T(148, 35, '−', { size: 14, halo: '' }) + T(172, 35, '+', { size: 13, halo: '' });
  o += TE(112, 70, '(−)극', { fill: BLUE, size: 12.5 }) + TS(208, 70, '(+)극', { fill: RED, size: 12.5 });
  o += T(160, 196, label, { size: 12.5 });
  return o;
};
const tyMelt = () => svg(320, 204, crucible(true, '용융 염화 마그네슘'));
const tyCu = () => {
  let o = path('M70 70V166q0 10 10 10H240q10 0 10 -10V70', { w: 1.8 }) + rect(71, 98, 178, 76, '#c4ecef');
  o += rect(110, 56, 12, 102, '#4a5058') + rect(198, 56, 12, 102, '#4a5058') + rect(108, 98, 16, 60, '#b0603a', 'rx="3"');
  o += path('M116 56V30H140', { w: 1.6 }) + path('M204 56V30H180', { w: 1.6 }) + box(140, 20, 40, 20, { fill: '#e4e8ee', rx: 3 }) + T(148, 35, '−', { size: 14, halo: '' }) + T(172, 35, '+', { size: 13, halo: '' });
  o += TE(102, 80, '(−)극', { fill: BLUE, size: 12.5 }) + TS(218, 80, '(+)극', { fill: RED, size: 12.5 });
  o += T(160, 196, 'CuCl' + sub(2) + ' 수용액', { size: 12.5 });
  return svg(320, 204, o);
};
const tyShell = () => {
  let o = shell(80, 64, [2, 8, 2], { label: 'A', r0: 13, dr: 10, er: 2.8 }) + shell(220, 64, [2, 6], { label: 'B', r0: 13, dr: 10, er: 2.8 });
  o += T(80, 124, '원자 A', { size: 12.5 }) + T(220, 124, '원자 B', { size: 12.5 });
  return svg(300, 130, o);
};
const qNaCl = () => {
  let o = shell(80, 62, [2, 8, 1], { label: 'Na', r0: 13, dr: 10, er: 2.8 }) + shell(220, 62, [2, 8, 7], { label: 'Cl', r0: 13, dr: 10, er: 2.8 });
  return svg(300, 122, o);
};
const qGas = () => {
  const G = graph({ x0: 56, y0: 178, w: 220, h: 140, xm: 7, ym: 35, xticks: [2, 4, 6], yticks: [5, 10, 15, 20, 25, 30], xname: '시간(분)', yname: '기체 부피(mL)' });
  let o = G.g + line(G.X(0), G.Y(0), G.X(4), G.Y(20), { c: C.ink, w: 2.4 }) + line(G.X(0), G.Y(0), G.X(4), G.Y(10), { c: C.ink, w: 2.4 });
  o += dot(G.X(2), G.Y(10), 3.2) + dot(G.X(4), G.Y(20), 3.2) + dot(G.X(2), G.Y(5), 3.2) + dot(G.X(4), G.Y(10), 3.2);
  o += TS(G.X(4) + 8, G.Y(20) + 4, '(가)', { size: 12.5 }) + TS(G.X(4) + 8, G.Y(10) + 4, '(나)', { size: 12.5 });
  return svg(320, 214, o);
};
const qBTB = () => {
  let o = path('M56 60V130q0 30 30 30H234q30 0 30 -30V60', { w: 1.8 }) + rect(57, 86, 206, 46, '#bfe3a8') + path('M57 130q1 29 29 29H234q28 0 29 -29z', { c: 'none', fill: '#bfe3a8' });
  o += `<ellipse cx="100" cy="120" rx="38" ry="30" fill="#5c9fe0" opacity=".8"/><ellipse cx="220" cy="120" rx="38" ry="30" fill="#f2d341" opacity=".85"/>`;
  o += rect(96, 40, 8, 96, '#4a5058') + rect(216, 40, 8, 96, '#4a5058');
  o += path('M100 40V20H140', { w: 1.6 }) + path('M220 40V20H180', { w: 1.6 }) + box(140, 10, 40, 20, { fill: '#e4e8ee', rx: 3 }) + T(160, 24.5, '전원', { size: 11.5, halo: '' });
  o += TE(88, 52, '(가)', { size: 12.5 }) + TS(232, 52, '(나)', { size: 12.5 });
  o += T(100, 180, '파란색', { size: 12.5 }) + T(220, 180, '노란색', { size: 12.5 });
  return svg(320, 188, o);
};
const qField = () => {
  const hcl = (x, y, a) => { const c = Math.cos(a * Math.PI / 180), t = Math.sin(a * Math.PI / 180); return model([[x - c * 9, y - t * 9, 'H', 7, ''], [x + c * 9, y + t * 9, 'Cl', 11, '']], [[0, 1]]); };
  let o = T(115, 14, '(가)', { size: 13 }) + box(20, 22, 190, 112, { fill: '#f7f8fa', rx: 8 });
  [[52, 48, 40], [112, 46, 150], [178, 58, 250], [64, 92, -60], [130, 88, 10], [184, 112, 120], [52, 116, 200], [122, 116, -130]].forEach(([x, y, a]) => o += hcl(x, y, a));
  o += T(115, 156, '(나)', { size: 13 }) + box(20, 164, 190, 112, { fill: '#f7f8fa', rx: 8 }) + rect(24, 170, 8, 100, '#e59a5c') + rect(198, 170, 8, 100, '#7fa8d8') + T(40, 188, '+', { size: 18, fill: RED }) + T(189, 188, '−', { size: 20, fill: BLUE });
  for (const x of [70, 117, 164]) for (const y of [192, 220, 248]) o += hcl(x, y, 180);
  o += ball(40, 292, 'X', 6, '') + TS(50, 297, '작은 공: H', { size: 12.5 }) + ball(138, 292, 'X', 9.5, '') + TS(152, 297, '큰 공: Cl', { size: 12.5 });
  return svg(230, 306, o);
};
const ionCircle = (cx, cy, label, shells, sign) => shell(cx, cy, shells, { label, r0: 12, dr: 9, er: 2.6 }) + path(`M${cx - 30} ${cy - 30}h-6v60h6M${cx + 30} ${cy - 30}h6v60h-6`, { w: 1.2 }) + TS(cx + 38, cy - 24, sign, { size: 13 });
const qModel = () => {
  let o = T(98, 14, '(가)', { size: 13 }) + T(326, 14, '(나)', { size: 13 });
  o += ionCircle(50, 66, 'A', [2, 8], '2+') + ionCircle(146, 66, 'B', [2, 8], '2−');
  o += line(212, 8, 212, 124, { c: C.line, dash: '4 3' });
  const Bx = 326, By = 62;
  o += circ(Bx, By, 32, 'rgba(120,160,210,.14)', `stroke="#6b6150"`) + circ(Bx - 40, By + 26, 22, 'rgba(120,160,210,.14)', `stroke="#6b6150"`) + circ(Bx + 40, By + 26, 22, 'rgba(120,160,210,.14)', `stroke="#6b6150"`);
  const e = (x, y) => circ(x, y, 2.8, '#ffd23f', 'stroke="#5a4300" stroke-width=".9"');
  o += e(Bx - 25, By + 12) + e(Bx - 18, By + 21) + e(Bx + 25, By + 12) + e(Bx + 18, By + 21);
  o += e(Bx - 5, By - 32) + e(Bx + 5, By - 32) + e(Bx - 32, By - 4) + e(Bx - 30, By - 13);
  o += T(Bx, By + 5, 'B', { size: 13 }) + T(Bx - 46, By + 34, 'H', { size: 12.5 }) + T(Bx + 46, By + 34, 'H', { size: 12.5 });
  return svg(400, 128, o);
};

// ── 02 ──
const periodic = (marks, note = true) => {
  const cols = [1, 2, 13, 14, 15, 16, 17], cw = 36, ch = 30, x0 = 30, y0 = 22;
  let o = cols.map((g, j) => T(x0 + j * cw + cw / 2, 15, g, { size: 11.5 })).join('') + TE(26, 15, '족', { size: 11 });
  [2, 3].forEach((p, i) => {
    o += T(14, y0 + i * ch + 20, p, { size: 12 });
    cols.forEach((g, j) => { const m = marks.find(q => q[1] === p && q[2] === g); o += rect(x0 + j * cw + 1, y0 + i * ch + 1, cw - 2, ch - 2, m ? '#f7ddb4' : '#f3f1ea', `rx="3" stroke="#b8ae98" stroke-width=".8"`) + (m ? T(x0 + j * cw + cw / 2, y0 + i * ch + 21, m[0], { size: 14, halo: '' }) : ''); });
  });
  o += TS(4, 98, '주기', { size: 11 });
  return svg(x0 + 7 * cw + 8, 104, o);
};
const tyPer = () => periodic([['A', 2, 1], ['B', 2, 17], ['C', 3, 1], ['D', 2, 14]]);
const qPerTop = () => periodic([['A', 2, 2], ['B', 3, 1], ['C', 2, 16], ['D', 3, 17], ['E', 2, 17]]);
const tyNH3 = () => {
  const o = model([[110, 40, 'N', 19], [62, 78, 'H', 13], [104, 100, 'H', 13], [162, 76, 'H', 13]], [[0, 1], [0, 2], [0, 3]]);
  return svg(224, 120, o);
};
const cloud = (x, y, skew, label1, label2, tag) => {
  let o = skew ? `<ellipse cx="${x - 6}" cy="${y}" rx="30" ry="24" fill="#5b8fd6" opacity=".22"/><ellipse cx="${x + 20}" cy="${y}" rx="${skew}" ry="${skew * 0.88}" fill="#5b8fd6" opacity=".34"/>`
    : `<ellipse cx="${x}" cy="${y}" rx="52" ry="33" fill="#5b8fd6" opacity=".3"/>`;
  o += ball(x - 22, y, 'X', 11, label1) + ball(x + 22, y, 'X', 14, label2) + T(x, y + 56, tag, { size: 12.5 });
  return o;
};
const qCloud = () => svg(300, 124, cloud(70, 56, 0, 'H', 'F', '(가)') + cloud(214, 56, 40, 'H', 'F', '(나)'));
const qCloudXY = () => svg(300, 124, cloud(70, 56, 46, 'H', 'X', 'XH') + cloud(214, 56, 34, 'H', 'Y', 'YH'));
const tyHX = () => {
  let o = '';
  [['Cl', 16], ['Br', 19], ['I', 22]].forEach(([e, r], i) => { const x = 14 + i * 104; o += model([[x + 16, 40, 'H', 11], [x + 62, 40, i === 2 ? 'Y' : e, r, e]], [[0, 1]]) + T(x + 40, 82, 'H–' + e, { size: 12.5 }); });
  return svg(316, 90, o);
};
const tyCO = () => svg(220, 90, model([[62, 46, 'C', 19], [152, 46, 'O', 18]], [[0, 1, 2]]));
const qArrow = () => {
  const items = [['H', 'F', 'l'], ['C', 'H', 'r'], ['C', 'O', 'l'], ['H', 'Cl', 'l'], ['H', 'O', 'r']];
  let o = '';
  items.forEach(([a, b, d], i) => {
    const x = (i % 3) * 112 + 8 + (i > 2 ? 56 : 0), y = i > 2 ? 110 : 22;
    o += T(x + 12, y - 6, tri[i], { size: 12 }) + model([[x + 26, y + 34, a, a === 'H' ? 11 : 14], [x + 80, y + 34, b, b === 'H' ? 11 : 15]], [[0, 1]]) + (d === 'r' ? dip(x + 26, y + 9, x + 80, y + 9) : dip(x + 80, y + 9, x + 26, y + 9));
  });
  return svg(344, 164, o);
};
const qArrow2 = () => {
  const items = [['H', 'F', 'l'], ['C', 'O', 'r'], ['H', 'Cl', 'r'], ['H', 'N', 'r'], ['C', 'F', 'r']];
  let o = '';
  items.forEach(([a, b, d], i) => {
    const x = (i % 3) * 112 + 8 + (i > 2 ? 56 : 0), y = i > 2 ? 110 : 22;
    o += T(x + 12, y - 6, tri[i], { size: 12 }) + model([[x + 26, y + 34, a, a === 'H' ? 11 : 14], [x + 80, y + 34, b, 15]], [[0, 1]]) + (d === 'r' ? dip(x + 26, y + 9, x + 80, y + 9) : dip(x + 80, y + 9, x + 26, y + 9));
  });
  return svg(344, 164, o);
};
const qWaterCO2 = () => {
  let o = model([[80, 46, 'O', 17], [46, 82, 'H', 11], [114, 82, 'H', 11]], [[0, 1], [0, 2]]) + dip(36, 72, 62, 42) + dip(124, 72, 98, 42) + T(80, 116, 'H' + sub(2) + 'O', { size: 12.5 });
  o += model([[196, 62, 'O', 16], [250, 62, 'C', 16], [304, 62, 'O', 16]], [[0, 1, 2], [1, 2, 2]]) + dip(242, 34, 202, 34) + dip(258, 34, 298, 34) + T(250, 116, 'CO' + sub(2), { size: 12.5 });
  return svg(330, 122, o);
};
const qTrend = () => {
  const G = graph({ x0: 46, y0: 190, w: 290, h: 152, xm: 18, ym: 4.4, xlo: 2, xticks: [], yticks: [1, 2, 3, 4], xname: '원자 번호', yname: '전기 음성도' });
  const s1 = [[3, 1.0], [4, 1.5], [5, 2.0], [6, 2.5], [7, 3.0], [8, 3.5], [9, 4.0]], s2 = [[11, 0.9], [12, 1.2], [13, 1.5], [14, 1.8], [15, 2.1], [16, 2.5], [17, 3.0]];
  let o = G.g;
  for (const s of [s1, s2]) o += poly(s.map(([x, y]) => [G.X(x), G.Y(y)]), { c: C.soft, w: 1.6 }) + s.map(([x, y]) => dot(G.X(x), G.Y(y), 3)).join('');
  for (const [n, x, y, dx, dy] of [['A', 3, 1.0, -2, -10], ['B', 9, 4.0, 10, 4], ['C', 11, 0.9, 2, 19], ['D', 12, 1.2, 0, -10], ['E', 8, 3.5, -11, -4]]) o += circ(G.X(x), G.Y(y), 5.2, '#e5533f') + T(G.X(x) + dx, G.Y(y) + dy, n, { size: 13, fill: RED });
  return svg(360, 228, o);
};

// ── 03 ──
const qThree = () => {
  let o = model([[58, 56, 'C', 17], [58, 14, 'H', 11], [20, 78, 'H', 11], [50, 100, 'H', 11], [98, 74, 'H', 11]], [[0, 1], [0, 2], [0, 3], [0, 4]]) + T(58, 134, '(가) CH' + sub(4), { size: 12.5 });
  o += model([[146, 56, 'O', 15], [194, 56, 'C', 15], [242, 56, 'O', 15]], [[0, 1, 2], [1, 2, 2]]) + T(194, 134, '(나) CO' + sub(2), { size: 12.5 });
  o += model([[326, 40, 'N', 17], [288, 76, 'H', 11], [318, 96, 'H', 11], [368, 74, 'H', 11]], [[0, 1], [0, 2], [0, 3]]) + T(326, 134, '(다) NH' + sub(3), { size: 12.5 });
  return svg(388, 140, o);
};
const tyAtom = () => svg(160, 80, lewisAtom(80, 40, 'X', 6, { size: 24, d: 22, r: 3.2 }));
const tryAtomN = () => svg(160, 80, lewisAtom(80, 40, 'Y', 5, { size: 24, d: 22, r: 3.2 }));
const tyHCN = () => svg(180, 66, lewis([{ s: 'H', x: 34, y: 33 }, { s: 'C', x: 82, y: 33 }, { s: 'N', x: 134, y: 33, lp: [0] }], [[0, 1, 1], [1, 2, 3]], { size: 20, d: 17, r: 2.8 }));
const tyAng = () => {
  let o = model([[56, 58, 'B', 16], [56, 16, 'F', 13], [20, 80, 'F', 13], [92, 80, 'F', 13]], [[0, 1], [0, 2], [0, 3]]) + T(56, 118, 'BF' + sub(3), { size: 12.5 });
  o += model([[170, 44, 'N', 17], [134, 76, 'H', 11], [164, 94, 'H', 11], [210, 74, 'H', 11]], [[0, 1], [0, 2], [0, 3]]) + T(170, 118, 'NH' + sub(3), { size: 12.5 });
  o += model([[284, 56, 'C', 17], [284, 16, 'H', 11], [248, 76, 'H', 11], [276, 96, 'H', 11], [324, 72, 'H', 11]], [[0, 1], [0, 2], [0, 3], [0, 4]]) + T(284, 118, 'CH' + sub(4), { size: 12.5 });
  return svg(336, 124, o);
};
const tyOF2 = () => svg(180, 92, lewis([{ s: 'F', x: 40, y: 56, lp: [180, -90, 90] }, { s: 'O', x: 90, y: 36, lp: [-60, -120] }, { s: 'F', x: 140, y: 56, lp: [0, -90, 90] }], [[0, 1, 1], [1, 2, 1]], { size: 20, d: 17, r: 2.8 }) + T(90, 87, '(가)', { size: 12.5 }));
// 원소를 드러내지 않는 분자 모형: (가) 평면 삼각형 (나) 삼각뿔형 (다) 굽은 형
const qModels3 = () => {
  let o = model([[62, 58, 'N2', 16, ''], [62, 14, 'H', 12, ''], [24, 80, 'H', 12, ''], [100, 80, 'H', 12, '']], [[0, 1], [0, 2], [0, 3]]) + T(62, 128, '(가)', { size: 13 });
  o += `<ellipse cx="180" cy="80" rx="46" ry="15" fill="none" stroke="#b8ae98" stroke-dasharray="3 3"/>`;
  o += model([[180, 34, 'N2', 16, ''], [136, 76, 'H', 12, ''], [172, 96, 'H', 13, ''], [224, 74, 'H', 11, '']], [[0, 1], [0, 2], [0, 3]]) + T(180, 128, '(나)', { size: 13 });
  o += model([[298, 40, 'N2', 16, ''], [262, 82, 'H', 12, ''], [334, 82, 'H', 12, '']], [[0, 1], [0, 2]]) + T(298, 128, '(다)', { size: 13 });
  return svg(360, 134, o);
};
const qLewisXY = () => {
  let o = lewis([{ s: 'X', x: 76, y: 40, lp: [-90] }, { s: 'H', x: 40, y: 52 }, { s: 'H', x: 112, y: 52 }, { s: 'H', x: 76, y: 80 }], [[0, 1, 1], [0, 2, 1], [0, 3, 1]], { size: 20, d: 17, r: 2.8 }) + T(76, 114, '(가)', { size: 12.5 });
  o += lewis([{ s: 'Y', x: 210, y: 50, lp: [180, -90] }, { s: 'Y', x: 260, y: 50, lp: [0, -90] }], [[0, 1, 2]], { size: 20, d: 17, r: 2.8 }) + T(235, 114, '(나)', { size: 12.5 });
  return svg(300, 120, o);
};
const qAtomXY = () => svg(220, 80, lewisAtom(64, 40, 'X', 5, { size: 24, d: 22, r: 3.2 }) + lewisAtom(160, 40, 'Y', 1, { size: 24, d: 22, r: 3.2 }));
const qLewisTwo = () => {
  let o = lewis([{ s: 'Z', x: 40, y: 48, lp: [-90, 90] }, { s: 'X', x: 92, y: 48 }, { s: 'Z', x: 144, y: 48, lp: [-90, 90] }], [[0, 1, 2], [1, 2, 2]], { size: 20, d: 17, r: 2.8 }) + T(92, 108, '(가)', { size: 12.5 });
  o += lewis([{ s: 'X', x: 252, y: 48 }, { s: 'Z', x: 302, y: 48, lp: [-60, 60] }, { s: 'H', x: 218, y: 20 }, { s: 'H', x: 218, y: 76 }], [[0, 1, 2], [0, 2, 1], [0, 3, 1]], { size: 20, d: 17, r: 2.8 }) + T(262, 108, '(나)', { size: 12.5 });
  return svg(340, 114, o);
};

// ── 04 ──
const tyCH = () => {
  const mol = (x, subs, name) => model([[x, 56, 'C', 16], [x, 16, subs[0], 12], [x - 38, 76, subs[1], 12], [x - 8, 98, subs[2], 12], [x + 40, 72, subs[3], 12]], [[0, 1], [0, 2], [0, 3], [0, 4]]) + T(x, 130, name, { size: 12.5 });
  return svg(354, 136, mol(56, ['H', 'H', 'H', 'H'], 'CH' + sub(4)) + mol(176, ['Cl', 'H', 'H', 'H'], 'CH' + sub(3) + 'Cl') + mol(296, ['Cl', 'Cl', 'Cl', 'Cl'], 'CCl' + sub(4)));
};
const tube = (x, lower, upper, solid) => path(`M${x - 26} 14V150q0 26 26 26t26 -26V14`, { w: 1.8 }) + rect(x - 25, 56, 50, 56, upper) + path(`M${x - 25} 112H${x + 25}V150q0 25 -25 25t-25 -25z`, { c: 'none', fill: lower }) + line(x - 25, 56, x + 25, 56, { c: '#8a8f96' }) + line(x - 25, 112, x + 25, 112, { c: '#6b7380', w: 1.6 }) + (solid ? rect(x - 8, 164, 7, 5, '#3a5a8a') + rect(x + 1, 166, 6, 5, '#3a5a8a') : '');
const tyLayers = () => svg(240, 186, tube(80, '#d6ecf7', '#f7f2df') + TS(116, 88, '헥세인', { size: 13 }) + TS(116, 148, '물', { size: 13 }));
const qLayers = () => {
  let o = tube(70, '#e8eef2', '#eef1f4') + A(108, 96, 150, 96, { c: C.ink, w: 2 }) + T(129, 84, '흔듦', { size: 11.5 }) + tube(194, '#4a86c8', '#eef1f4') + T(70, 198, 'X를 넣기 전', { size: 12 }) + T(194, 198, 'X를 넣고 흔든 뒤', { size: 12 });
  return svg(270, 204, o);
};
const tyField = () => {
  let o = rect(20, 12, 10, 112, '#e59a5c') + rect(280, 12, 10, 112, '#7fa8d8') + T(48, 26, '+', { size: 19, fill: RED }) + T(262, 26, '−', { size: 21, fill: BLUE });
  for (const [x, y] of [[100, 46], [200, 46], [100, 98], [200, 98]]) o += `<ellipse cx="${x}" cy="${y}" rx="36" ry="19" fill="#d9e2ee" stroke="#6b7380" stroke-width="1.2"/>` + T(x - 18, y + 4.5, '㉠', { size: 13 }) + T(x + 18, y + 4.5, '㉡', { size: 13 });
  return svg(310, 130, o);
};
const bars = (data, { ylo, yhi, step, labels }) => {
  const x0 = 58, w = 260, y0 = 28, h = 140, Y = v => y0 + (yhi - v) / (yhi - ylo) * h, bw = w / data.length;
  let o = '';
  for (let v = ylo; v <= yhi; v += step) o += line(x0, Y(v), x0 + w, Y(v), { c: v === 0 ? C.ink : '#ddd5c2', w: v === 0 ? 1.4 : 0.9 }) + TE(x0 - 7, Y(v) + 4, v, { size: 11.5, w: 600 });
  o += line(x0, y0, x0, y0 + h, {}) + TS(8, 14, '끓는점(℃)', { size: 11.5 });
  data.forEach(([n, v], i) => { const x = x0 + i * bw + bw * 0.2; o += rect(x, Y(0), bw * 0.6, Y(v) - Y(0), '#7c9fd0', 'rx="2"') + T(x + bw * 0.3, Y(v) + 14, v, { size: 11.5 }) + T(x + bw * 0.3, Y(0) - 7, n, { size: 12.5 }); });
  return o;
};
const qBp = () => svg(326, 204, bars([['㉠', -196], ['㉡', -188], ['㉢', -152], ['㉣', -85], ['㉤', -19]], { ylo: -225, yhi: 0, step: 50 }).replace(/>(-\d+)</g, (m, v) => `>${v.replace('-', '−')}<`));
const qHX = () => svg(326, 204, bars([['HCl', -85], ['HBr', -67], ['HI', -35]], { ylo: -100, yhi: 0, step: 20 }).replace(/>(-\d+)</g, (m, v) => `>${v.replace('-', '−')}<`));
const qFive = () => {
  const cap = (x, y, t) => T(x, y, t, { size: 12.5 });
  let o = model([[22, 46, 'O', 13], [66, 46, 'C', 13], [110, 46, 'O', 13]], [[0, 1, 2], [1, 2, 2]]) + cap(66, 100, '(가)');
  o += model([[184, 34, 'O', 15], [154, 66, 'H', 10], [214, 66, 'H', 10]], [[0, 1], [0, 2]]) + cap(184, 100, '(나)');
  o += model([[300, 48, 'B', 14], [300, 13, 'F', 12], [270, 66, 'F', 12], [330, 66, 'F', 12]], [[0, 1], [0, 2], [0, 3]]) + cap(300, 100, '(다)');
  o += model([[112, 142, 'N', 15], [80, 170, 'H', 10], [106, 186, 'H', 10], [148, 168, 'H', 10]], [[0, 1], [0, 2], [0, 3]]) + cap(112, 214, '(라)');
  o += model([[244, 150, 'C', 15], [244, 116, 'H', 10], [212, 168, 'H', 10], [237, 188, 'H', 10], [280, 164, 'H', 10]], [[0, 1], [0, 2], [0, 3], [0, 4]]) + cap(244, 214, '(마)');
  return svg(346, 220, o);
};
const qCuCl = () => {
  let o = path('M70 70V166q0 10 10 10H240q10 0 10 -10V70', { w: 1.8 }) + rect(71, 98, 178, 76, '#c4ecef');
  o += rect(110, 56, 12, 102, '#4a5058') + rect(198, 56, 12, 102, '#4a5058');
  o += path('M116 56V30H140', { w: 1.6 }) + path('M204 56V30H180', { w: 1.6 }) + box(140, 20, 40, 20, { fill: '#e4e8ee', rx: 3 }) + T(148, 35, '−', { size: 14, halo: '' }) + T(172, 35, '+', { size: 13, halo: '' });
  o += TE(102, 80, 'A', { size: 14 }) + TS(218, 80, 'B', { size: 14 }) + T(160, 196, 'CuCl' + sub(2) + ' 수용액', { size: 12.5 }) + T(160, 12, '직류 전원', { size: 11.5 });
  return svg(320, 204, o);
};
const qDelta = () => {
  const items = [['H', 'Cl', '−', '+'], ['H', 'Cl', '+', '−'], ['H', 'C', '−', '+'], ['O', 'H', '+', '−'], ['C', 'F', '−', '+']];
  let o = '';
  items.forEach(([a, b, da, db], i) => {
    const x = (i % 3) * 112 + 8 + (i > 2 ? 56 : 0), y = i > 2 ? 108 : 20;
    o += T(x + 12, y - 4, tri[i], { size: 12 }) + model([[x + 28, y + 40, a, a === 'H' ? 11 : 15], [x + 80, y + 40, b, b === 'H' ? 11 : 15]], [[0, 1]]) + T(x + 28, y + 18, 'δ' + sup(da), { size: 13 }) + T(x + 80, y + 18, 'δ' + sup(db), { size: 13 });
  });
  return svg(344, 166, o);
};
const qDots = () => {
  let o = '';
  [4, 6, 5, 7, 3].forEach((n, i) => { const x = 38 + i * 68; o += lewisAtom(x, 36, 'X', n, { size: 20, d: 18, r: 2.8 }) + T(x, 76, tri[i], { size: 12.5 }); });
  return svg(348, 82, o);
};
const qIsomer = () => {
  const mol = (x, top, bot, name) => model([[x - 24, 56, 'C', 14], [x + 24, 56, 'C', 14], [x - 56, 24, top[0], 12], [x + 56, 24, top[1], 12], [x - 56, 88, bot[0], 12], [x + 56, 88, bot[1], 12]], [[0, 1, 2], [0, 2], [1, 3], [0, 4], [1, 5]]) + T(x, 124, name, { size: 12.5 });
  return svg(330, 130, mol(82, ['Cl', 'Cl'], ['H', 'H'], '(가)') + mol(248, ['Cl', 'H'], ['H', 'Cl'], '(나)'));
};
const qHydride = () => {
  const G = graph({ x0: 58, y0: 208, w: 230, h: 170, xm: 4.6, xlo: 1.2, ym: 125, ylo: -200, xticks: [], yticks: [-150, -100, -50, 0, 50, 100], yname: '끓는점(℃)', yfmt: v => String(v).replace('-', '−') });
  const series = [['14족', [-162, -112, -88], C.soft, 'CH' + sub(4)], ['15족', [-33, -88, -62], BLUE, 'NH' + sub(3)], ['16족', [100, -60, -41], RED, 'H' + sub(2) + 'O']];
  let o = G.g + [2, 3, 4].map(v => line(G.X(v), 208, G.X(v), 212, { w: 1.1 }) + T(G.X(v), 226, v, { size: 12, w: 600 })).join('') + TS(G.X(4) + 22, 226, '주기', { size: 12 });
  series.forEach(([name, vals, c, first], k) => {
    o += poly(vals.map((v, i) => [G.X(i + 2), G.Y(v)]), { c, w: 2 }) + vals.map((v, i) => dot(G.X(i + 2), G.Y(v), 3.4, c)).join('');
    o += TS(G.X(4) + 8, G.Y(vals[2]) + [6, 8, -1][k], name, { size: 12, fill: c }) + TE(G.X(2) - 8, G.Y(vals[0]) + 4, first, { size: 11.5, fill: c });
  });
  return svg(336, 246, o);
};

export const FIGQ = Object.fromEntries(Object.entries({
  tyCond, tyHof, tyMelt, tyCu, tyShell, qNaCl, qGas, qBTB, qModel,
  tyPer, qPerTop, tyNH3, qCloud, qCloudXY, tyHX, tyCO, qArrow, qArrow2, qWaterCO2, qTrend,
  qThree, tyAtom, tryAtomN, tyHCN, tyAng, tyOF2, qModels3, qLewisXY, qAtomXY, qLewisTwo,
  tyCH, tyLayers, qLayers, tyField, qField, qBp, qHX, qFive, qCuCl, qDelta, qDots, qIsomer, qHydride,
}).map(([k, f]) => [k, fitQ(f)]));
