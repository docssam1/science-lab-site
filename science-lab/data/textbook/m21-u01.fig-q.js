// 유형·내신·실력·평가·도전 문제 그림. 답에만 있는 이름·값은 넣지 않는다.
import { C, svg, txt, fit, r1, INK, GRN, RED, BLU, T, TS, TE, line, path, curve, rect, dot, arrow, lead, graph, ball, box16 } from './m21-u01.figkit.js';

const PUR = '#6a3d8f';
const STY = [{ c: RED, dash: '' }, { c: BLU, dash: '7 3' }, { c: PUR, dash: '2 3' }];
const L = (G, pts, i = 0, w = 2.8) => path(G.pts(pts), { c: STY[i].c, dash: STY[i].dash, w });
const guide = (G, x, y) => line(G.X(0), G.Y(y), G.X(x), G.Y(y), { c: C.soft, w: 0.9, dash: '3 3' });
const heat = (o = {}) => graph({ w: 300, h: 190, l: 36, t: 24, xm: 14, ym: 120, xs: 2, ys: 20, xv: [], grid: false, xname: '가열 시간', yname: '온도(°C)', ...o });

// ── 입자 그림
const models = list => {
  const n = list.length, W = 300, cw = n === 4 ? 70 : 88, gap = (W - n * cw) / n;
  return svg(W, 118, list.map(([k, name], i) => { const x = gap / 2 + i * (cw + gap); return box16(x, 4, cw, 92, k, n === 4 ? 6 : 6.8) + T(x + cw / 2, 113, name, { size: 12.5 }); }).join(''));
};
const q1Models = () => models([['AAAAAAAAAAAAAAAA', '(가)'], ['AABABAAAABAAABAA', '(나)'], ['BBBBBBBBBBBBBBBB', '(다)']]);
const exKinds = () => models([['AAAAAAAAAAAAAAAA', '(가)'], ['AABABAAAABAAABAA', '(나)'], ['BBBBBBBBBBBBBBBB', '(다)'], ['CBCCBCCBCCCBCBCC', '(라)']]);
// ── 유형
const t2Curve = () => { const G = heat({ h: 168, yv: [20, 78, 100] }); return svg(300, 168, G.g + guide(G, 13, 78) + L(G, [[0, 20], [4, 78], [12.5, 78]], 0) + L(G, [[0, 20], [4.6, 83], [8, 89], [12.5, 96]], 1) + T(G.X(11), G.Y(78) + 16, 'A', { size: 13, fill: RED }) + T(G.X(11.4), G.Y(94) - 8, 'B', { size: 13, fill: BLU })); };
const t2Melt = () => { const G = heat({ h: 168, ym: 100, yv: [20, 40, 60, 80] }); return svg(300, 168, G.g + guide(G, 4, 60) + L(G, [[0, 20], [4, 60], [9, 60], [13, 92]], 0) + T(G.X(10.6), G.Y(84), 'X', { size: 13, fill: RED, anchor: 'end' })); };
const t2Cool = () => { const G = graph({ w: 300, h: 168, l: 36, t: 24, xm: 14, ym: 100, xs: 2, ys: 20, xv: [], grid: false, yv: [20, 40, 60, 80], xname: '식힌 시간', yname: '온도(°C)' });
  return svg(300, 168, G.g + L(G, [[0, 95], [3, 70], [8, 70], [12.5, 58]], 0) + L(G, [[0, 82], [4, 45], [10, 45], [12.5, 35]], 1) + L(G, [[0, 66], [4, 28], [8, 19], [12.5, 8]], 2)
    + TS(G.X(12.7), G.Y(58) + 2, '(가)', { fill: RED }) + TS(G.X(12.7), G.Y(35) + 4, '(나)', { fill: BLU }) + TS(G.X(12.7), G.Y(8) + 4, '(다)', { fill: PUR })); };
const mv = (o = {}) => graph({ w: 300, h: 210, l: 36, t: 24, xname: '부피(cm³)', yname: '질량(g)', ...o });
const t3Line = () => { const G = mv({ h: 152, xm: 40, ym: 32, xs: 5, ys: 4, xl: 10, yl: 8 }); return svg(300, 152, G.g + L(G, [[0, 0], [37.5, 30]], 0) + dot(G.X(20), G.Y(16), 3.4, RED) + line(G.X(20), G.Y(0), G.X(20), G.Y(16), { c: INK, w: 1, dash: '3 3' }) + guide(G, 20, 16) + TE(G.X(36) - 2, G.Y(30) - 3, 'P', { size: 13, fill: RED })); };
const t3Three = () => { const G = mv({ h: 152, xm: 10, ym: 50, xs: 2, ys: 10 }); return svg(300, 152, G.g + L(G, [[0, 0], [6, 48]], 0) + L(G, [[0, 0], [10, 45]], 1) + L(G, [[0, 0], [10, 18]], 2)
    + T(G.X(6) + 9, G.Y(48) + 4, 'A', { size: 13, fill: RED }) + T(G.X(9.4), G.Y(42) - 9, 'B', { size: 13, fill: BLU }) + T(G.X(9.4), G.Y(17) - 8, 'C', { size: 13, fill: PUR })); };
const solub = (o = {}) => graph({ w: 300, h: 210, l: 36, t: 24, xm: 90, xs: 10, ys: 20, xv: [20, 40, 60, 80], xname: '온도(°C)', yname: '용해도(g/물 100 g)', ...o });
const t3Curve = () => { const G = solub({ h: 156, ym: 140, yl: 40, yv: [40, 80, 120] }); const c = [[0, 18], [20, 30], [40, 47], [60, 75], [80, 118]];
  const P = (x, y, k) => dot(G.X(x), G.Y(y), 3.8) + TS(G.X(x) + 6, G.Y(y) + 4, k, { size: 13 });
  return svg(300, 156, G.g + curve(G.pts(c), { c: RED, w: 2.8 }) + P(62, 40, '㉠') + dot(G.X(40), G.Y(47), 3.8) + TE(G.X(40) - 5, G.Y(47) - 5, '㉡', { size: 13 }) + P(34, 95, '㉢')); };
const t5Funnel = () => { const a = fit('sep-funnel', 70, 0, 160, 212);
  return svg(300, 214, a.g + lead(214, 74, a.at('oil')) + TS(217, 78, 'X', { size: 14 }) + lead(214, 110, a.at('water')) + TS(217, 114, 'Y', { size: 14 }) + lead(214, 143, a.at('tap')) + TS(217, 147, '꼭지', { size: 12.5 })); };
// ── 내신
const q1Heat = () => { const G = heat({ yv: [20, 40, 60, 80, 100] }); return svg(300, 190, G.g + L(G, [[0, 20], [4, 80], [12.5, 80]], 0) + L(G, [[0, 20], [4.4, 88], [12.5, 104]], 1) + T(G.X(11), G.Y(80) + 16, '(가)', { fill: RED }) + T(G.X(9), G.Y(99) - 9, '(나)', { fill: BLU })); };
const q1Melt = () => { const G = heat({ ym: 110, ys: 10, yv: [30, 50, 80, 100] }); return svg(300, 190, G.g + guide(G, 2, 30) + guide(G, 7.5, 80) + L(G, [[0, 10], [2, 30], [5, 30], [7.5, 80], [10.5, 80], [12.5, 102]], 0) + T(G.X(11), G.Y(97), 'Y', { size: 13, fill: RED, anchor: 'end' })); };
const d1Boil = () => { const G = heat({ yv: [20, 78, 100] }); return svg(300, 190, G.g + guide(G, 13, 78) + L(G, [[0, 20], [3, 78], [12.8, 78]], 0) + L(G, [[0, 20], [6.5, 78], [12.8, 78]], 1) + L(G, [[0, 20], [4, 85], [8, 92], [12.8, 101]], 2)
    + T(G.X(2), G.Y(62), 'A', { size: 13, fill: RED, anchor: 'end' }) + T(G.X(4.9), G.Y(58), 'B', { size: 13, fill: BLU, anchor: 'start' }) + T(G.X(12), G.Y(101) - 8, 'C', { size: 13, fill: PUR })); };
const cool0 = (body, o = {}) => { const G = graph({ w: 300, h: 190, l: 36, t: 24, xm: 14, y0: -10, ym: 30, xs: 2, ys: 5, xv: [], grid: false, yv: [0, 10, 20], xname: '식힌 시간', yname: '온도(°C)', ...o }); return svg(300, 190, G.g + line(G.X(0), G.Y(0), G.X(13), G.Y(0), { c: C.soft, w: 0.9, dash: '3 3' }) + body(G)); };
const d1Cool = () => cool0(G => L(G, [[0, 24], [4, -5], [12.8, -9]], 0) + L(G, [[0, 24], [3.4, -2], [12.8, -4.6]], 1) + T(G.X(11), G.Y(-8.4) + 15, '(가)', { fill: RED }) + T(G.X(11), G.Y(-4.2) - 8, '(나)', { fill: BLU }));
const exCool = () => cool0(G => L(G, [[0, 24], [4, 0], [12.8, 0]], 0) + L(G, [[0, 24], [4.8, -4], [12.8, -8]], 1) + T(G.X(11), G.Y(0) - 8, '(가)', { fill: RED }) + T(G.X(11), G.Y(-7) - 9, '(나)', { fill: BLU }));
const exHeat = () => { const G = heat({ ym: 100, ys: 10, yv: [10, 30, 50, 70, 90] }); return svg(300, 190, G.g + guide(G, 3, 30) + L(G, [[0, 10], [3, 30], [7.5, 30], [10, 70], [12.8, 70]], 0)); };
// ── 눈금실린더: 3D 두 장 + 액면 부근을 키운 눈금
const zoom = (x, y, v) => {
  const lo = v - 5, Y = u => y + 66 - (u - lo) * 6.2;
  let o = rect(x, y - 4, 50, 80, '#fff', `rx="7" stroke="${INK}" stroke-width="1"`) + rect(x + 4, Y(v), 30, y + 72 - Y(v), '#cfe8f7');
  for (let u = lo; u <= v + 5; u++) o += line(x + 4, Y(u), x + 4 + (u % 5 ? 8 : 15), Y(u), { w: u % 5 ? 0.8 : 1.3 });
  for (let u = lo; u <= v + 5; u += 5) o += txt(x + 35, r1(Y(u) + 4), u, { size: 12.5, w: 700 });
  return o + `<path d="M${x + 4} ${r1(Y(v) - 3)}Q${x + 19} ${r1(Y(v) + 3)} ${x + 34} ${r1(Y(v) - 3)}" stroke="#1f6d92" stroke-width="1.8" fill="none"/>`;
};
const cylPair = (n1, n2, v1, v2) => {
  const a = fit(n1, 2, 6, 80, 178), b = fit(n2, 150, 0, 80, 184);
  const z = (p, x, v) => { const [lx, ly] = p.at('levelR'), zx = x, zy = r1(Math.max(8, ly - 36)); return line(lx + 1, ly, zx, zy + 36, { c: GRN, w: 1 }) + zoom(zx, zy, v); };
  return svg(300, 204, a.g + b.g + z(a, 88, v1) + z(b, 240, v2) + T(56, 198, '넣기 전', { size: 12.5 }) + T(210, 198, '넣은 뒤', { size: 12.5 }));
};
const q2Cylinder = () => cylPair('cyl-q30', 'cyl-q45', 30, 45);
const exCylinder = () => cylPair('cyl-ex40', 'cyl-ex50', 40, 50);
const q2Graph = () => { const G = mv({ xm: 20, ym: 60, xs: 5, ys: 10, yl: 20 }); return svg(300, 210, G.g + L(G, [[0, 0], [20, 40]], 1) + L(G, [[0, 0], [14, 56]], 0) + dot(G.X(10), G.Y(20), 3.4, BLU) + dot(G.X(10), G.Y(40), 3.4, RED) + line(G.X(10), G.Y(0), G.X(10), G.Y(40), { c: INK, w: 1, dash: '3 3' }) + guide(G, 10, 20) + guide(G, 10, 40)
    + T(G.X(19), G.Y(38) - 8, 'X', { size: 13, fill: BLU }) + T(G.X(14) + 9, G.Y(56) + 4, 'Y', { size: 13, fill: RED })); };
const q2Lines = () => { const G = mv({ xm: 10, ym: 30, xs: 2, ys: 5, yl: 10 }); const k = [['㉠', 27], ['㉡', 17], ['㉢', 6.5], ['㉣', 3]];
  return svg(300, 210, G.g + path(G.pts([[0, 0], [10, 10]]), { c: BLU, w: 2.8, dash: '7 3' }) + k.map(([n, m]) => path(G.pts([[0, 0], [9.4, m * 0.94]]), { c: INK, w: 2.2 }) + TS(G.X(9.4) + 4, G.Y(m * 0.94) + 4, n, { size: 13 })).join('') + TS(G.X(9.4) + 4, G.Y(9.4) + 4, '물', { fill: BLU, size: 13 })); };
const three = (G, list) => list.map(([pts, i, name, x, y]) => curve(G.pts(pts), { c: STY[i].c, dash: STY[i].dash, w: 2.8 }) + T(G.X(x), G.Y(y), name, { size: 13, fill: STY[i].c })).join('');
const q2Curves = () => { const G = solub({ ym: 140, yl: 20 }); return svg(300, 210, G.g + guide(G, 0, 0) + line(G.X(40), G.Y(0), G.X(40), G.Y(120), { c: C.soft, w: 0.9, dash: '3 3' }) + three(G, [
  [[[0, 30], [20, 52], [40, 82], [60, 120]], 0, 'A', 62, 126], [[[0, 34], [20, 40], [40, 48], [60, 60], [80, 76]], 1, 'B', 84, 80], [[[0, 20], [20, 22], [40, 25], [60, 27], [80, 30]], 2, 'C', 84, 34]])); };
const q2Curves2 = () => { const G = solub({ ym: 100, ys: 10, yl: 20 }); return svg(300, 210, G.g + three(G, [
  [[[0, 33], [20, 35], [40, 37], [60, 39], [80, 41]], 1, 'A', 84, 44], [[[0, 9], [20, 20], [40, 37.5], [60, 60], [80, 92]], 0, 'B', 74, 90]])
  + [[20, 20], [60, 60]].map(([x, y]) => line(G.X(x), G.Y(0), G.X(x), G.Y(y), { c: C.soft, w: 0.9, dash: '3 3' }) + guide(G, x, y) + dot(G.X(x), G.Y(y), 3.2, RED)).join('')); };
const q2Tubes = () => { const a = fit('soda-blank', 0, 0, 300, 112);
  return svg(300, 150, a.g + [['A', '얼음물', '막음'], ['B', '얼음물', '열음'], ['C', '더운물', '막음'], ['D', '더운물', '열음']].map(([k, w, m], i) => { const x = a.at('b' + i)[0]; return T(x, 119, k, { size: 13, w: 800 }) + T(x, 133, w, { size: 11.5 }) + T(x, 147, m, { size: 11.5 }); }).join('')); };
const d2Layer = () => { const a = fit('layers-xy', 70, 0, 160, 200);
  const k = (x, y, t, key, anchor) => lead(anchor === 'end' ? x + 4 : x - 4, y - 4, a.at(key)) + (anchor === 'end' ? TE(x, y, t, { size: 14 }) : TS(x, y, t, { size: 14 }));
  return svg(300, 204, a.g + k(62, 46, '고체 X', 'x', 'end') + k(62, 130, '고체 Y', 'y', 'end') + k(238, 90, '액체 P', 'p', 'start') + k(238, 160, '액체 Q', 'q', 'start')); };
const d2Curve = () => { const G = solub({ ym: 140, yl: 20, yv: [30, 60, 80, 100, 120] }); return svg(300, 210, G.g + guide(G, 20, 30) + guide(G, 60, 100) + [20, 60].map(x => line(G.X(x), G.Y(0), G.X(x), G.Y(x === 20 ? 30 : 100), { c: C.soft, w: 0.9, dash: '3 3' })).join('')
  + three(G, [[[[0, 14], [20, 30], [40, 60], [60, 100], [70, 124]], 0, 'A', 74, 128], [[[0, 33], [20, 34], [40, 35], [60, 36], [80, 37]], 1, 'B', 84, 40]]) + dot(G.X(20), G.Y(30), 3.2, RED) + dot(G.X(60), G.Y(100), 3.2, RED)); };
const q3Dist = () => { const a = fit('distill-simple', 0, 6, 280, 206);
  return svg(300, 214, a.g + lead(276, 120, a.at('water')) + T(284, 116, '(가)', { size: 13.5 })); };
const q3Curve = () => { const G = heat({ yv: [20, 80, 100] }); return svg(300, 190, G.g + guide(G, 13, 80) + guide(G, 13, 100) + [3, 6.5, 10, 13].map(x => line(G.X(x), G.Y(0), G.X(x), G.Y(108), { c: C.soft, w: 0.9, dash: '3 3' })).join('')
  + L(G, [[0, 20], [3, 78], [6.5, 85], [8.5, 96], [10, 100], [13, 100]], 0) + T(G.X(4.7), G.Y(55), 'A 구간', { size: 12.5 }) + T(G.X(11.5), G.Y(55), 'B 구간', { size: 12.5 })); };
const q3Funnel = () => { const a = fit('sep-x', 60, 0, 170, 224);
  return svg(300, 228, a.g + lead(214, 78, a.at('top')) + TS(217, 82, '물', { size: 13 }) + lead(214, 120, a.at('bottom')) + TS(217, 124, '액체 X', { size: 13 }) + lead(214, 154, a.at('tap')) + TS(217, 158, '꼭지', { size: 12.5 })); };
const q3Filter = () => { const a = fit('filter', 60, 0, 170, 214);
  return svg(300, 218, a.g + lead(62, 82, a.at('paper')) + TE(58, 86, '(가)', { size: 13.5 }) + lead(238, 176, a.at('filtrate')) + TS(242, 180, '(나)', { size: 13.5 })); };
const q3Sol = () => { const G = solub({ ym: 140, yl: 20 }); return svg(300, 210, G.g + three(G, [[[[0, 14], [20, 30], [40, 55], [60, 90], [80, 130]], 0, 'A', 84, 130], [[[0, 33], [20, 34], [40, 35], [60, 36], [80, 37]], 1, 'B', 84, 40]])); };
// ── 크로마토그래피
const chrom = (name, labels, h = 190) => {
  const a = fit(name, 60, 0, 180, h - 20);
  return svg(300, h, a.g + labels.map((t, i) => { const [x] = a.at('l' + i); return T(x, h - 4, t, { size: labels.length > 3 ? 11.5 : 13 }); }).join(''));
};
const q3Chrom = () => { const a = fit('chrom-x3', 60, 0, 180, 200); return svg(300, 202, a.g + T(a.at('l0')[0] + 34, a.at('l0')[1] - 4, 'X', { size: 14 })); };
const wide = (name, labels) => {
  const a = fit(name, 0, 0, 300, 190);
  const [x0, yl] = a.at('line'), [x1] = a.at('lineR'), n = labels.length;
  return svg(300, 212, a.g + labels.map((t, i) => { const x = x0 + (x1 - x0) * (i + 1) / (n + 1); return line(x, a.at('l' + i)[1] + 4, 150 + (i - (n - 1) / 2) * 60, 192, { c: INK, w: 0.9 }) + T(150 + (i - (n - 1) / 2) * 60, 206, t, { size: 13 }); }).join(''));
};
const q3Match = () => wide('chrom-match', ['㉠', '㉡', '㉢', 'X']);
const d3Chrom = () => wide('chrom-d3', ['(가)', '(나)', '(다)']);
const exChrom = () => wide('chrom-ex', ['(가)', '(나)', '(다)', '(라)']);
const d3Curve = () => { const G = heat({ ym: 140, ys: 20, yv: [20, 65, 100, 120] }); return svg(300, 190, G.g + guide(G, 13, 65) + guide(G, 13, 120) + [3, 6.5, 10, 13].map(x => line(G.X(x), G.Y(0), G.X(x), G.Y(128), { c: C.soft, w: 0.9, dash: '3 3' })).join('')
  + L(G, [[0, 20], [3, 66], [6.5, 76], [8.5, 108], [10, 118], [13, 120]], 0) + T(G.X(4.7), G.Y(40), 'A 구간', { size: 12.5 }) + T(G.X(11.5), G.Y(40), 'B 구간', { size: 12.5 })); };
const d3Sol = () => { const G = solub({ h: 236, ym: 140, yl: 20, yv: [30, 40, 80, 130] }); return svg(300, 236, G.g + [30, 40, 130].map(y => guide(G, 80, y)).join('') + line(G.X(20), G.Y(0), G.X(20), G.Y(36), { c: C.soft, w: 0.9, dash: '3 3' }) + line(G.X(80), G.Y(0), G.X(80), G.Y(130), { c: C.soft, w: 0.9, dash: '3 3' })
  + three(G, [[[[0, 14], [20, 30], [40, 55], [60, 88], [80, 130]], 0, 'A', 70, 122], [[[0, 35], [20, 36], [40, 37], [60, 38.5], [80, 40]], 1, 'B', 86, 46]]) + dot(G.X(20), G.Y(30), 3.2, RED) + dot(G.X(80), G.Y(130), 3.2, RED) + dot(G.X(20), G.Y(36), 3.2, BLU) + dot(G.X(80), G.Y(40), 3.2, BLU)); };
const exPoints = () => { const G = mv({ xm: 40, ym: 50, xs: 5, ys: 5, xl: 10, yl: 10 }); const P = [['A', 10, 20], ['B', 10, 35], ['C', 20, 40], ['D', 20, 15], ['E', 30, 35]];
  return svg(300, 210, G.g + P.map(([k, x, y]) => dot(G.X(x), G.Y(y), 4) + TS(G.X(x) + 6, G.Y(y) + 4, k, { size: 13 })).join('')); };
const exCurve = () => { const G = solub({ ym: 140, yl: 20 }); const P = [['㉠', 20, 14], ['㉡', 60, 40], ['㉢', 40, 55], ['㉣', 20, 70], ['㉤', 60, 115]];
  return svg(300, 210, G.g + curve(G.pts([[0, 22], [20, 36], [40, 55], [60, 80], [80, 112]]), { c: RED, w: 2.8 }) + P.map(([k, x, y]) => dot(G.X(x), G.Y(y), 3.8) + TS(G.X(x) + 6, G.Y(y) + 4, k, { size: 13 })).join('')); };
const exTower = () => { const a = fit('oil-tower', 40, 6, 190, 222);
  return svg(300, 232, a.g + [['㉠', 'o0'], ['㉡', 'o2'], ['㉢', 'o3'], ['㉣', 'o5']].map(([n, k]) => { const [x, y] = a.at(k), yy = Math.max(12, y); return line(x - 8, y, 244, yy, { w: 0.9 }) + TS(248, yy + 4.5, n, { size: 14 }); }).join('')
    + T(a.at('crude')[0] + 20, a.at('crude')[1] - 14, '원유', { size: 12.5 })); };
const x2Sol = () => { const G = solub({ h: 200, ym: 180, yl: 40, yv: [32, 170] });
  return svg(300, 200, G.g + guide(G, 20, 32) + guide(G, 80, 170) + curve(G.pts([[0, 13], [20, 32], [40, 63], [60, 109], [80, 170]]), { c: RED, w: 2.8 }) + dot(G.X(20), G.Y(32), 3.4, RED) + dot(G.X(80), G.Y(170), 3.4, RED)); };
const exFlow = () => {
  const B = (x, y, w, t, fill = '#fff') => rect(x, y, w, 24, fill, `rx="6" stroke="${INK}" stroke-width="1.1"`) + txt(x + w / 2, y + 16.5, t, { size: 12, w: 700 });
  const go = (x1, x2) => arrow(x1, 15, x2, 15, { c: GRN, w: 2 });
  return svg(300, 66, B(0, 3, 86, '모래·에탄올·물', C.tint) + go(87, 101) + B(102, 3, 38, '(가)') + go(141, 186) + TS(143, 11, '남은 것', { size: 11 }) + B(187, 3, 38, '(나)') + go(226, 232) + B(233, 3, 67, '에탄올, 물', '#e6efe6')
    + arrow(121, 28, 121, 39, { c: GRN, w: 2 }) + B(98, 40, 46, '모래', '#e6efe6'));
};
const x3Flow = () => {
  const B = (x, y, w, t, fill = '#fff', s = 12.5) => rect(x, y, w, 26, fill, `rx="7" stroke="${INK}" stroke-width="1.1"`) + txt(x + w / 2, y + 17.5, t, { size: s, w: 700 });
  const down = (x, y1, y2) => arrow(x, y1, x, y2, { c: GRN, w: 2 });
  const out = (y, t) => arrow(170, y, 204, y, { c: GRN, w: 2 }) + B(208, y - 13, 88, t, '#e6efe6');
  return svg(300, 232, B(20, 2, 224, '모래·소금·식용유·물', C.tint) + down(95, 29, 44) + B(62, 46, 66, '(가)') + out(59, '모래')
    + down(95, 73, 100) + TS(101, 91, '남은 것', { size: 11 }) + B(62, 102, 66, '(나)') + out(115, '식용유')
    + down(95, 129, 156) + TS(101, 147, '남은 것', { size: 11 }) + B(62, 158, 66, '(다)') + out(171, '물') + line(95, 184, 95, 214, { c: GRN, w: 2 }) + arrow(95, 214, 204, 214, { c: GRN, w: 2 }) + B(208, 201, 88, '소금', '#e6efe6'));
};
export const FIGQ = { q1Models, exKinds, t2Curve, t2Melt, t2Cool, t3Line, t3Three, t3Curve, t5Funnel, q1Heat, q1Melt, d1Boil, d1Cool, exCool, exHeat, q2Cylinder, exCylinder, q2Graph, q2Lines, q2Curves, q2Curves2, q2Tubes, d2Layer, d2Curve,
  q3Dist, q3Curve, q3Funnel, q3Filter, q3Sol, q3Chrom, q3Match, d3Curve, d3Sol, d3Chrom, exPoints, exCurve, exTower, exChrom, exFlow, x2Sol, x3Flow };
