// 2-1 4단원 「물질의 구성」 유형·내신·실력·평가·도전 문항 그림. 원소 이름·이온식·답 숫자를 적지 않는다.
import { C, svg, L, LS, img, line, rect, circle, arrowTo, lead, chip, ball, mol, atom, electronAt, table, place } from './m21-u04.figkit.js';

const BLUE = '#2f6fd0', KA = ['(가)', '(나)', '(다)', '(라)', '(마)'];
const FIG = {};
const boxed = (x, y, w, h) => rect(x, y, w, h, '#fbfaf6', { s: C.line, sw: 1.2, rx: 8 });
const one = (w, h, o) => svg(w, h, atom(w / 2, h / 2, o));

// ── 원자 모형
FIG.t1AtomEx = () => one(200, 160, { q: '?', e: 7, r0: 36, dr: 30, rn: 17, er: 6.5, size: 18 });
FIG.t1AtomQ = () => svg(220, 170, atom(92, 85, { p: 9, e: 0, shells: [0, 0], nr: 7.5, r0: 46, dr: 26 }) +
  lead(109, 72, 180, 34) + L(192, 38, '㉠', { size: 16 }) + LS(150, 20, '원자핵의 전하', { size: 12 }) +
  lead(92 + 72 * 0.87, 85 + 72 * 0.5, 186, 136) + L(196, 144, '㉡', { size: 16 }) + L(172, 162, '전자의 수', { size: 12 }));
FIG.n1Parts = () => {
  const cx = 100, cy = 100, a = atom(cx, cy, { p: 3, n: 4, e: 3, nr: 8.5, r0: 52, dr: 30, er: 7, sign: true });
  const [ex, ey] = electronAt(cx, cy, 52, 30, 1, 0, 1);
  return svg(240, 200, a + lead(cx + 1, cy + 1, 200, 66) + L(214, 70, '㉠', { size: 16 }) + lead(cx - 3, cy + 16, 200, 140) + L(214, 146, '㉡', { size: 16 }) + lead(ex, ey, 40, 30) + L(28, 26, '㉢', { size: 16 }));
};
// 여러 개를 두 줄로 놓는다(두 단 지면에서도 글자가 작아지지 않게 폭 300)
const five = (list, o = {}) => svg(300, 236, list.map(([q, e], i) => { const row = i < 3 ? 0 : 1, x = row ? 100 + (i - 3) * 100 : 50 + i * 100, y = 50 + row * 118; return atom(x, y, { q, e, r0: 26, dr: 15, rn: 15, size: 14, ...o }) + L(x, y + 62, KA[i]); }).join(''));
FIG.n1Models = () => five([['+3', 3], ['+3', 2], ['+4', 4], ['+2', 3], ['+3', 4]]);
FIG.n1Ten = () => svg(220, 180, atom(100, 90, { q: '㉠', e: 10, r0: 38, dr: 30, rn: 17, er: 6, size: 17 }));
FIG.n1Charge = () => svg(240, 190, atom(120, 95, { p: 3, n: 4, e: 3, nr: 8.5, r0: 48, dr: 32, er: 7 }));
FIG.n4Twelve = () => svg(240, 190, atom(120, 95, { q: '+12', e: 10, r0: 44, dr: 32, rn: 21, er: 6.5, size: 17 }));
FIG.d1Three = () => svg(360, 162, [['A', 6, 6, 6], ['B', 6, 8, 6], ['C', 8, 8, 8]].map(([t, p, n, e], i) => { const x = 60 + i * 120; return atom(x, 70, { p, n, e, nr: 5.2, r0: 36, dr: 19, er: 5 }) + L(x, 154, t, { size: 15 }); }).join(''));
FIG.d1Five = () => svg(220, 180, atom(110, 90, { q: '+5', e: 5, r0: 38, dr: 30, rn: 19, er: 6, size: 17 }));
FIG.d1Change = () => svg(300, 140, atom(68, 62, { p: 4, n: 5, e: 4, nr: 5.6, r0: 36, dr: 19, er: 5 }) + L(68, 136, '(가) 원자 A', { size: 14 }) + arrowTo(130, 62, 170, 62) + atom(232, 62, { p: 5, n: 5, e: 4, nr: 5.6, r0: 36, dr: 19, er: 5 }) + L(232, 136, '(나)', { size: 14 }));
FIG.d4Four = () => svg(300, 270, [['+11', 11], ['+11', 10], ['+8', 8], ['+9', 10]].map(([q, e], i) => { const x = 75 + (i % 2) * 150, y = 60 + Math.floor(i / 2) * 136; return atom(x, y, { q, e, r0: 25, dr: 14, rn: 15, er: 4.6, size: 14 }) + L(x, y + 70, KA[i]); }).join(''));
FIG.d4Calcium = () => svg(220, 190, atom(110, 95, { q: '+20', e: 20, r0: 34, dr: 19, rn: 19, er: 4.6, size: 15 }));
FIG.exAtom = () => svg(220, 180, atom(110, 90, { p: 8, n: 8, e: 8, nr: 7, r0: 46, dr: 30, er: 6 }));
FIG.exModels = () => five([['+4', 4], ['+4', 3], ['+3', 4], ['−4', 4], ['+4', 5]]);
FIG.exLose = () => {
  const cx = 106, cy = 85; let o = atom(cx, cy, { q: '+13', e: 13, r0: 30, dr: 21, rn: 17, er: 5, size: 14 });
  for (let i = 0; i < 3; i++) { const [x, y] = electronAt(cx, cy, 30, 21, 2, i, 3), n = Math.hypot(x - cx, y - cy), ux = (x - cx) / n, uy = (y - cy) / n; o += arrowTo(x + ux * 7, y + uy * 7, x + ux * 40 + 16, y + uy * 16, { c: BLUE, head: 7 }); }
  return svg(300, 170, o + LS(218, 24, '전자가', { size: 15 }) + LS(218, 43, '떨어져 나감', { size: 15 }));
};
FIG.exXY = () => svg(300, 182, [['X', 9, 75], ['Y', 10, 225]].map(([t, e, x]) => atom(x, 78, { q: '?', e, r0: 30, dr: 24, rn: 15, er: 5, size: 16 }) + L(x, 176, `원자 ${t}`)).join(''));

// ── 분자 모형
// 칸은 폭 300 안에 놓는다. cols를 넘으면 다음 줄, 마지막 줄은 가운데로.
const panels = (w, h, list, draw, { cols = list.length, k = 1 } = {}) => {
  const n = list.length, pw = 100 * (3 / Math.max(cols, 2)) > 150 ? 150 : (w - 4) / cols, rows = Math.ceil(n / cols), rh = h;
  return svg(w, rows * rh, list.map((it, i) => { const r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols), x = (w - inRow * pw) / 2 + (i % cols) * pw, y = r * rh; return boxed(x + 2, y + 2, pw - 4, rh - 22) + draw(it, x + pw / 2, y + (rh - 20) / 2 + 1) + L(x + pw / 2, y + rh - 5, KA[i]); }).join(''));
};
FIG.n1Mix = () => panels(300, 112, [
  [['O2', -30, -20], ['O2', 24, -14], ['O2', -22, 20], ['O2', 30, 22]],
  [['H2O', -30, -20], ['H2O', 26, -16], ['H2O', -24, 22], ['H2O', 30, 20]],
  [['CO2', -12, -26], ['CO2', 12, 2], ['CO2', -10, 28]],
  [['H2', -32, -20], ['O2', 24, -18], ['H2', 28, 20], ['O2', -26, 18]],
], (list, cx, cy) => list.map(([m, dx, dy]) => mol(cx + dx, cy + dy, m, 0.95)).join(''), { cols: 2 });
FIG.n3Four = () => panels(300, 92, ['O2', 'H2O', 'H2', 'CO2'], (m, cx, cy) => mol(cx, cy, m, 1.5), { cols: 2 });
FIG.n3Carbon = () => panels(300, 80, ['CO', 'O2', 'CO2', 'CCO', 'OOC'], (m, cx, cy) => mol(cx, cy, m, 1.25), { cols: 3 });
FIG.n3TwoMethane = () => svg(300, 120, mol(84, 56, 'CH4', 1.6) + mol(216, 56, 'CH4', 1.6));
FIG.n3NO2 = () => svg(300, 70, [52, 150, 248].map(x => mol(x, 34, 'NO2', 1.3)).join(''));
FIG.n3Ammonia = () => svg(240, 190, mol(120, 90, 'NH3', 3.4));
FIG.t3Ex = () => svg(160, 120, mol(80, 56, 'NH3', 2.3));
FIG.t3Peroxide = () => svg(200, 120, mol(100, 60, 'H2O2', 2.3));
FIG.t3Methanol = () => svg(200, 130, mol(100, 54, 'CH3OH', 2.2) + L(100, 126, '(나)'));
FIG.d3Four = () => panels(300, 104, ['H2O', 'H2O2', 'CO2', 'CH4'], (m, cx, cy) => mol(cx, cy, m, 1.5), { cols: 2 });
FIG.d3Sets = () => panels(300, 120, [[['H2O', -32, -22], ['H2O', 32, 24]], [['H2O2', -26, -24], ['H2O', 36, 28]]], (list, cx, cy) => list.map(([m, dx, dy]) => mol(cx + dx, cy + dy, m, 1.2)).join(''), { cols: 2 });
FIG.d3Oxygen = () => svg(300, 90, boxed(4, 2, 142, 66) + boxed(154, 2, 142, 66) + ball(46, 35, 'O', 1.4) + ball(104, 35, 'O', 1.4) + mol(225, 35, 'O2', 1.4) + L(75, 85, '(가) 2O') + L(225, 85, `(나) O<tspan font-size="72%" dy="3">2</tspan>`));
FIG.d3Balls = () => svg(300, 90, boxed(2, 2, 296, 86) +
  [[34, 30], [62, 60]].map(([x, y]) => ball(x, y, 'C', 1)).join('') +
  [[98, 26], [126, 50], [104, 68], [152, 24], [150, 68], [176, 46]].map(([x, y]) => ball(x, y, 'H', 1.15)).join('') +
  [[212, 26], [244, 24], [276, 28], [204, 60], [232, 50], [252, 70], [278, 58]].map(([x, y]) => ball(x, y, 'O', 0.95)).join(''));
FIG.xThree = () => panels(300, 172, ['NH3', 'CH4', 'H2O2'], (m, cx, cy) => mol(cx, cy, m, 1.65), { cols: 2 });
FIG.exMolecule = () => svg(200, 140, mol(100, 82, 'CH2O', 2.3));
FIG.exPure = () => panels(300, 112, [
  [['H2O', -16, -30], ['H2O', 14, -2], ['H2O', -12, 28]],
  [['CO', -14, -30], ['CO', 12, -2], ['CO', -8, 28]],
  [['O2', -14, -30], ['O2', 12, -2], ['O2', -10, 28]],
  [['NH3', -14, -28], ['NH3', 14, 4], ['NH3', -12, 30]],
  [['CH4', -14, -26], ['CH4', 14, 4], ['CH4', -12, 30]],
], (list, cx, cy) => list.map(([m, dx, dy]) => mol(cx + dx, cy + dy, m, 0.85)).join(''), { cols: 3 });

// ── 주기율표
const full = { x: 44, y: 22, cw: 30, ch: 25, gap: 8, size: 13 };
const numbers = heads => () => {
  const t = table({ ...full, periods: 3, groups: heads });
  let o = t.heads() + t.cells((p, g) => g === 1 && heads ? '#fde9d9' : g === 2 && heads ? '#e3edfa' : '#fff');
  for (let z = 1; z <= 18; z++) { const [p, g] = place(z); o += L(t.mid(p, g)[0], t.mid(p, g)[1] + 5, z, { size: 14 }); }
  return svg(296, 102, o);
};
FIG.t2TableEx = numbers(false);
FIG.t2TableQ = numbers(true);
FIG.n2Blank = () => { const t = table({ ...full, periods: 3 }); return svg(296, 102, t.heads() + t.cells(() => '#fff')); };
FIG.n2Table = () => { const t = table({ ...full, periods: 3 }); return svg(296, 102, t.heads() + t.cells((p, g) => p === 3 && g === 2 ? '#f2b14a' : '#fff')); };
FIG.n2Spots = () => {
  const t = table({ ...full, periods: 4 });
  let o = t.heads() + t.cells(() => '#fff');
  const mark = (p, g, s, size = 15) => { const [x, y] = t.mid(p, g); return L(x, y + size * 0.36, s, { size }); };
  o += rect(t.X(1), t.Y(3), 30, 25, '#ffe7a8', { s: C.ink, sw: 1.6 }) + mark(3, 1, 'Na', 14) + mark(2, 1, '㉠') + mark(2, 2, '㉡') + mark(4, 1, '㉢') + mark(3, 13, '㉣') + mark(2, 18, '㉤');
  return svg(296, 127, o);
};
FIG.d2Spots = () => {
  const t = table({ ...full, periods: 3 });
  let o = t.heads() + t.cells(() => '#fff');
  for (const [p, g, s] of [[2, 1, 'A'], [2, 17, 'B'], [3, 1, 'C'], [2, 16, 'D'], [3, 18, 'E']]) { const [x, y] = t.mid(p, g); o += rect(t.X(g), t.Y(p), 30, 25, '#ffe7a8', { s: C.ink, sw: 1.2 }) + L(x, y + 5, s, { size: 15 }); }
  return svg(296, 102, o);
};
// 18족 모두를 그리는 윤곽 주기율표
const has18 = (p, g) => p === 1 ? g === 1 || g === 18 : p < 4 ? g <= 2 || g >= 13 : true;
const outline = (fill, extra = '', x = 10, y = 14, cw = 20, ch = 24) => {
  let o = '';
  for (let p = 1; p <= 4; p++) for (let g = 1; g <= 18; g++) if (has18(p, g)) o += rect(x + (g - 1) * cw, y + (p - 1) * ch, cw, ch, fill(p, g), { s: C.ink, sw: 0.8 });
  return svg(380, 130, o + extra);
};
FIG.exColumn = () => outline((p, g) => g === 2 ? '#f2b14a' : '#fff');
FIG.exNobleCol = () => outline((p, g) => g === 18 ? '#f2b14a' : '#fff');
FIG.d2Area = () => {
  const metal = (p, g) => (p === 2 && g <= 2) || (p === 3 && (g <= 2 || g === 13)) || (p === 4 && g >= 1 && g <= 13);
  const non = (p, g) => (p === 1 && g === 18) || (p === 2 && g >= 14) || (p === 3 && g >= 15) || (p === 4 && g >= 16);
  const tag = (x, y, s) => circle(x, y, 11, '#fff', C.ink, 1.3) + L(x, y + 5, s, { size: 14 });
  return outline((p, g) => metal(p, g) ? '#f5cf9a' : non(p, g) ? '#bfd8f2' : '#fff', tag(130, 98, '㉠') + tag(320, 62, '㉡'));
};
FIG.d2Gap = () => {
  let o = L(190, 22, '3주기 원소의 일부', { size: 13 });
  [[11, 'Na'], [12, 'Mg'], [13, 'Al'], ['', '㉠'], [15, 'P'], [16, 'S'], [17, 'Cl'], [18, 'Ar']].forEach(([z, s], i) => { const x = 14 + i * 44; o += rect(x, 36, 44, 58, s === '㉠' ? '#ffe7a8' : '#fff', { s: C.ink, sw: 1 }) + L(x + 22, 54, z, { size: 12, fill: C.soft }) + L(x + 22, 80, s, { size: 18 }); });
  return svg(380, 130, o);
};

// ── 금속·이온 실험
FIG.n2Metal = () => {
  const cols = [['metalOn', 'hammerCu', '전구 켜짐', '납작해짐'], ['metalOff', 'hammerS', '전구 꺼짐', '부서짐'], ['metalOnAl', 'hammerAl', '전구 켜짐', '납작해짐']];
  return svg(330, 150, cols.map(([a, b, s, t], i) => { const x = 1 + i * 110; return boxed(x, 2, 108, 128) + img(a, x + 2, 5, 104, 46).g + L(x + 54, 65, s, { size: 13 }) + img(b, x + 2, 70, 104, 40).g + L(x + 54, 124, t, { size: 13 }) + L(x + 54, 146, KA[i]); }).join(''));
};
const strip = (y, h) => rect(24, y, 332, h, '#fbf7ea', { s: '#b7a983', sw: 1.2, rx: 3 }) + line(190, y + 4, 190, y + h - 4, { c: '#8a7f66', dash: '4 3' });
const smear = (x, y, rx, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="10" fill="${c}" opacity="0.35"/><ellipse cx="${x}" cy="${y}" rx="${rx * 0.55}" ry="7" fill="${c}" opacity="0.85"/>`;
FIG.n4Strip = () => svg(380, 130, strip(36, 54) + smear(122, 52, 34, BLUE) + smear(250, 74, 34, '#8e2fa0') + circle(190, 52, 4, '#9fb8dd') + circle(190, 74, 4, '#c9a3d1') +
  arrowTo(168, 24, 88, 24, { c: BLUE, w: 2.4 }) + LS(174, 29, '파란 얼룩이 움직임', { size: 13 }) + L(40, 115, '(가) 쪽', { size: 14 }) + L(340, 115, '(나) 쪽', { size: 14 }) + L(122, 108, '파란색', { size: 12 }) + L(250, 108, '보라색', { size: 12 }));
FIG.exStrip = () => svg(380, 130, strip(36, 54) + smear(118, 63, 38, '#8e2fa0') + circle(190, 63, 5, '#c9a3d1') + arrowTo(172, 22, 92, 22, { c: '#8e2fa0', w: 2.4 }) + LS(180, 27, '보라색 얼룩이 움직임', { size: 13 }) +
  L(190, 108, '처음 떨어뜨린 곳', { size: 14 }) + L(40, 115, '(가) 쪽', { size: 14 }) + L(340, 115, '(나) 쪽', { size: 14 }));
FIG.d4Mix = () => {
  const clip = (x, c) => rect(x, 56, 20, 44, '#9aa3ae', { s: C.ink, rx: 3 }) + line(x + 10, 56, x + 10, 24, { c, w: 3 });
  return svg(380, 140, rect(36, 62, 308, 32, '#fbf7ea', { s: '#b7a983', sw: 1.2 }) + circle(190, 78, 9, '#4a3f9e') + circle(190, 78, 14, 'none', '#4a3f9e', 1, '2 3') +
    clip(30, '#23282e') + clip(330, '#d23b34') + line(40, 24, 340, 24, { c: C.soft, w: 1.6 }) + rect(152, 12, 76, 24, '#fff', { s: C.ink, rx: 5 }) + L(190, 29, '전원', { size: 13 }) +
    L(40, 122, '(−)극', { size: 14 }) + L(340, 122, '(+)극', { size: 14 }) + lead(190, 92, 190, 116) + L(190, 133, '(가)와 (나)를 섞은 용액', { size: 12.5 }));
};
FIG.d4Lamp = () => {
  const s = img('conductPair', 0, 8, 380, 108), a = s.at('a'), b = s.at('b');
  return svg(380, 140, s.g + chip(a[0], 130, '(가) 설탕물') + chip(b[0], 130, '(나) 소금물'));
};
FIG.n4Gain = () => svg(300, 130, atom(62, 62, { q: '+9', e: 9, r0: 27, dr: 15, rn: 14 }) + L(62, 126, '처음') + circle(150, 18, 5, BLUE) + L(150, 38, '전자 1개', { size: 13 }) + arrowTo(142, 17, 108, 32, { c: BLUE, w: 1.8 }) + arrowTo(126, 66, 180, 66, { w: 2.4 }) + atom(238, 62, { q: '+9', e: 10, r0: 27, dr: 15, rn: 14 }) + L(238, 126, '나중'));
FIG.n4Kinds = () => svg(300, 132, boxed(1, 2, 98, 108) + boxed(101, 2, 98, 108) + boxed(201, 2, 98, 108) + atom(50, 56, { q: '+2', e: 2, r0: 27, dr: 15, rn: 15 }) + atom(150, 56, { q: '+11', e: 10, r0: 22, dr: 12, rn: 14, er: 4, size: 14 }) + mol(250, 58, 'H2O', 1.6) + L(50, 127, KA[0]) + L(150, 127, KA[1]) + L(250, 127, KA[2]));
FIG.exMetalA = () => {
  const s = img('metalA', 0, 8, 300, 132), a = s.at('a'), k = s.at('knife'), w = s.at('water');
  return svg(300, 170, s.g + chip(a[0], 152, '금속 A', { size: 16 }) + chip(k[0], 152, '칼', { size: 16 }) + chip(w[0] + 4, 152, '물', { size: 16 }));
};
FIG.d1Tree = () => {
  const node = (x, y, w, s) => rect(x - w / 2, y - 16, w, 32, '#fff', { s: C.ink, sw: 1.3, rx: 7 }) + L(x, y + 5, s, { size: 14 });
  return svg(330, 234, node(82, 24, 104, '(가) 액체') + line(82, 40, 82, 70) + L(128, 62, '전류를 흘림', { size: 13 }) + line(44, 70, 120, 70) + arrowTo(44, 70, 44, 104) + arrowTo(120, 70, 120, 104) +
    node(44, 122, 50, '㉠') + node(120, 122, 50, '㉡') + arrowTo(44, 138, 44, 196) + L(62, 220, '분해되지 않음', { size: 13 }) +
    line(194, 8, 194, 224, { c: C.line, dash: '4 3' }) + node(262, 24, 104, '(다) 소금물') + arrowTo(262, 42, 262, 104) + LS(270, 78, '끓임', { size: 13 }) + node(236, 122, 46, '물') + node(292, 122, 50, '소금'));
};
FIG.n2Airship = () => svg(300, 170, img('airship', 0, 0, 300, 170).g);

FIG.stepQ = () => one(140, 130, { q: '+9', e: 9, shells: [2, 7], r0: 30, dr: 20, rn: 15, er: 5, size: 15 });
FIG.xAtoms = () => svg(300, 166, [['X', 3, 4, 3], ['Y', 3, 4, 2], ['Z', 4, 5, 4]].map(([t, p, n, e], i) => { const x = 50 + i * 100; return atom(x, 70, { p, n, e, nr: 5.4, r0: 33, dr: 15, er: 4.6 }) + L(x, 156, t, { size: 15 }); }).join(''));
FIG.xMols = () => panels(300, 130, ['CO2', 'H2O2', 'CH4'], (m, cx, cy) => mol(cx, cy, m, 1.55), { cols: 2 });

FIG.n4Lose = () => svg(300, 140, atom(58, 62, { q: '+11', e: 11, r0: 22, dr: 14, rn: 14 }) + L(58, 134, '처음') + arrowTo(122, 62, 178, 62, { w: 2.4 }) + circle(150, 20, 5, BLUE) + L(150, 40, '전자 1개', { size: 13 }) + arrowTo(96, 36, 141, 22, { c: BLUE, w: 1.8 }) + atom(242, 62, { q: '+11', e: 10, r0: 22, dr: 14, rn: 14 }) + L(242, 134, '나중'));
FIG.exAmmonia2 = () => svg(220, 90, mol(60, 40, 'NH3', 1.7) + mol(160, 40, 'NH3', 1.7));
FIG.t4Ion = () => svg(200, 160, atom(100, 80, { q: '+13', e: 10, r0: 40, dr: 27, rn: 19, er: 6, size: 16 }));
FIG.t4Read = () => svg(300, 122,
  `<text x="118" y="82" font-size="58" font-weight="800" fill="${C.ink}" text-anchor="start">O<tspan font-size="30" dy="-28" fill="#d23b34">2−</tspan></text>` +
  lead(128, 66, 92, 66) + L(50, 63, '원소 기호', { size: 14 }) + L(50, 81, '(산소)', { size: 12 }) +
  lead(172, 33, 200, 18) + LS(204, 20, '전하의 크기 2', { size: 14 }) +
  lead(192, 50, 210, 70) + LS(214, 78, '전하의 종류 (−)', { size: 14 }) + L(150, 114, '산화 이온', { size: 14 }));

export { FIG as FIGQ };
