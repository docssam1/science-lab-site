// 물리학 2단원 문항 그림 (유형·내신·실력·대단원·도전). 그림에 답이 드러나지 않게 그린다.
import { C, svg, put, r1, fitQ, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, F, dim, ground, ceil, pill, graph, tag,
  charge, wire, node, res, cell, capS, lamp, meterS, sw, magnet, coil, odot, ocross, compass, galvo, curve, fn, WIRE } from './phy-u02.fig-lib.js';

// ── 공통 조각
const txt = (x, y, s, o = {}) => T(x, y, s, { size: 13, ...o });
const dashed = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: C.line, w: 1.2, dash: '5 4' });
const arrowP = (x1, y1, x2, y2, c = C.ink) => A(x1, y1, x2, y2, { c, w: 2.4, head: 9 });
// 실에 매단 공들: [[천장 x, 공 x, 표시, 이름]]
const hangRow = (items, w = 320) => {
  let o = ceil(30, w - 30, 22);
  for (const [ax, bx, sign, name] of items) o += line(ax, 22, bx, 98, { c: '#5a4a38', w: 1.4 }) + charge(bx, 108, sign, { label: name, ly: 140 });
  return svg(w, 150, o);
};
const spheres = (l, r, after = true) => {
  const stand = x => line(x, 88, x, 120, { c: C.steelD, w: 4 }) + rect(x - 18, 118, 36, 6, C.steel);
  const ball = (x, s, name) => charge(x, 66, s, { r: 22 }) + txt(x, 40, name);
  let o = stand(50) + stand(110) + ball(50, '+', l[0]) + ball(110, '-', r[0]) + txt(80, 138, l[1], { size: 12 });
  if (after) {
    o += arrowP(150, 80, 184, 80, C.soft) + txt(167, 68, '접촉', { size: 12 });
    o += stand(222) + stand(290) + charge(222, 66, '?', { r: 22 }) + charge(290, 66, '?', { r: 22 }) + txt(222, 40, l[0]) + txt(290, 40, r[0]) + txt(256, 138, '떼어 놓은 뒤', { size: 12 });
  }
  return svg(320, 146, o);
};
// 두 점의 전위
const twoPoints = (va, vb, label, w = 320) => {
  let o = dot(60, 92, 5, C.ink) + dot(260, 40, 5, C.ink) + txt(60, 116, `A (${va})`) + txt(260, 26, `B (${vb})`);
  o += path('M70 86 C130 80 170 48 248 42', { c: C.soft, dash: '6 5' }) + arrowP(228, 45, 250, 41, C.soft) + charge(140, 66, '+', { r: 12 }) + txt(150, 100, label, { anchor: 'start' });
  return svg(w, 128, o);
};
// 평행한 두 판
const plates = (lt, rt, inside) => {
  let o = rect(34, 30, 12, 100, '#d9a860', `stroke="${C.ink}" stroke-width="1.3"`) + rect(274, 30, 12, 100, '#9aa6b4', `stroke="${C.ink}" stroke-width="1.3"`);
  o += txt(40, 20, lt) + txt(280, 20, rt) + inside;
  return svg(320, 140, o);
};
// 직렬 고리: 전원(아래 가운데) + 윗변의 저항들
const loop1 = (v, rs, extra = '') => {
  let o = wire([[40, 40], [280, 40], [280, 110], [40, 110], [40, 40]]) + cell(160, 110, v);
  const n = rs.length;
  rs.forEach((r, i) => { o += res(40 + 240 * (i + 1) / (n + 1), 40, r); });
  return svg(320, 150, o + extra);
};
// 병렬: 전원 + 두 갈래
const par2 = (v, r1l, r2l, extra = '') => {
  let o = wire([[60, 130], [60, 36], [260, 36], [260, 130], [60, 130]]) + wire([[60, 82], [260, 82]]) + node(60, 82) + node(260, 82) + cell(160, 130, v) + res(160, 36, r1l) + res(160, 82, r2l, { ly: 70 });
  return svg(320, 168, o + extra);
};
// 직렬 저항 + 병렬 두 갈래 (전원은 아래)
const mix = (v, rs, ra, rb, extra = '') => {
  let o = wire([[30, 130], [30, 60], [150, 60]]) + wire([[150, 60], [150, 28], [270, 28], [270, 60]]) + wire([[150, 60], [150, 92], [270, 92], [270, 60]]) + wire([[270, 60], [300, 60], [300, 130], [30, 130]]) + node(150, 60) + node(270, 60);
  o += res(90, 60, rs) + res(210, 28, ra) + res(210, 92, rb, { ly: 80 }) + cell(165, 130, v);
  return svg(320, 168, o + extra);
};
const chargeGraph = (label, f, { ym, yticks = [], xm = 5, xticks = [1, 2, 3, 4, 5], w = 320, yname = '', extra = () => '', xname = '시간(s)' } = {}) => {
  const g = graph({ x0: 56, y0: 138, w: w - 90, h: 104, xm, ym, xticks, yticks, xname, yname });
  let o = g.g + poly(fn(g, f, 0, xm), { c: RED, w: 2.6 }) + extra(g);
  return svg(w, 182, o);
};
const vx = (pts, { xm, ym, ylo = 0, xticks, yticks, yname = '전위(V)', xname = 'x(cm)', w = 340, extra = () => '' }) => {
  const g = graph({ x0: 52, y0: 138, w: w - 92, h: 104, xm, ym, ylo, xticks, yticks, xname: ylo < 0 ? '' : xname, yname });
  return svg(w, 186, g.g + curve(g, pts, { c: BLUE }) + (ylo < 0 ? TE(w - 8, 170, xname, { size: 12 }) : '') + extra(g));
};
// 자기 점: 가운데 ⊙/⊗ 도선과 점들
const wirePts = (kind, pts, w = 240, h = 150, extra = '') => {
  const cx = w / 2, cy = h / 2;
  let o = (kind === 'out' ? odot(cx, cy, 13) : ocross(cx, cy, 13)) + txt(cx, cy + 32, '도선', { size: 12 });
  for (const [dx, dy, name, ly = -9] of pts) o += dot(cx + dx, cy + dy, 4) + txt(cx + dx, cy + dy + ly, name);
  return svg(w, h, o + extra);
};
// 전동기 단면: N | ㉠ (회전축) ㉡ | S
const motorSec = (left, right, la = '㉠', lb = '㉡') => {
  const sym = (x, k) => k === 'out' ? odot(x, 80, 13) : ocross(x, 80, 13);
  let o = magnet(8, 52, 66, 56, 'S', { marks: false }) + txt(41, 86, 'N', { size: 20, fill: '#fff', halo: '' }) + magnet(286, 52, 66, 56, 'N', { marks: false }) + txt(319, 86, 'S', { size: 20, fill: '#fff', halo: '' });
  o += line(130, 80, 230, 80, { c: C.steelD, w: 3 }) + circ(180, 80, 6, C.steel, `stroke="${C.ink}" stroke-width="1"`) + txt(180, 104, '회전축', { size: 12 });
  o += sym(130, left) + sym(230, right) + txt(130, 56, la) + txt(230, 56, lb);
  return svg(360, 128, o);
};
const coilAndMagnet = ({ pole, dir, ask = false, title = '', meter = false, needle = 90 }) => {
  const mx = pole === 'N' ? 'S' : 'N';
  let o = magnet(20, 58, 80, 30, mx) + coil(160, 73, 92, 54, 6);
  o += dir === 'in' ? arrowP(30, 40, 92, 40, GRN) + txt(60, 30, '다가감', { fill: GRN, size: 12 }) : arrowP(92, 40, 30, 40, GRN) + txt(60, 30, '멀어짐', { fill: GRN, size: 12 });
  if (ask) o += pill(150, 30, '?', { size: 13 }) + line(154, 40, 162, 50, { c: C.soft });
  if (meter) o += wire([[162, 100], [162, 118], [284, 118], [284, 95]]) + wire([[252, 46], [284, 46], [284, 59]]) + galvo(284, 77, { needle });
  return svg(320, meter ? 132 : 112, o + (title ? txt(160, 14, title) : ''));
};
const twoCoils = () => {
  let o = coil(36, 62, 70, 46, 5) + coil(180, 62, 70, 46, 5);
  o += wire([[38, 85], [38, 122], [104, 122], [104, 39]]) + cell(62, 122, '') + sw(88, 122, true) + txt(88, 146, '스위치', { size: 12 }) + txt(60, 146, '전지', { size: 12 });
  o += wire([[182, 85], [182, 122], [286, 122], [286, 80]]) + wire([[250, 39], [286, 39], [286, 44]]) + galvo(286, 62, { needle: 90 });
  o += txt(70, 26, '코일 1') + txt(214, 26, '코일 2');
  return svg(320, 152, o);
};
const sigWave = (x0, y0, amp, cycles, c = RED, len = 120) => { const pts = []; for (let i = 0; i <= 120; i++) { const u = i / 120; pts.push([x0 + u * len, y0 - Math.sin(u * Math.PI * 2 * cycles) * amp]); } return poly(pts, { c, w: 2.2 }); };
const twoWaves = (a1, c1, a2, c2) => {
  const panel = (x, name, a, c) => txt(x + 70, 14, name) + line(x + 8, 62, x + 148, 62, { c: C.line }) + A(x + 8, 100, x + 8, 22, { w: 1.2, head: 7 }) + sigWave(x + 8, 62, a, c, RED, 134) + TS(x + 14, 26, '전류', { size: 12 }) + TE(x + 150, 80, '시간', { size: 12 });
  return svg(320, 106, panel(0, '(가)', a1, c1) + panel(164, '(나)', a2, c2));
};
const speakerFig = () => {
  const s = put.fit('speaker-cut', 10, 0, 180, 170), at = k => s.at(k);
  let o = s.g;
  [['cone', '진동판', 30], ['coil', '음성 코일', 86], ['magnet', '자석', 140]].forEach(([k, t, y]) => { const p = at(k); o += line(p[0], p[1], 214, y, { c: C.soft }) + TS(220, y + 4, t, { size: 13 }); });
  return svg(320, 176, o);
};
const flashFig = () => {
  let o = box(30, 40, 100, 70, { fill: '#3a4250', rx: 10 }) + circ(80, 78, 22, '#8fb3d9', `stroke="${C.ink}" stroke-width="2"`) + rect(100, 48, 22, 14, '#fff6c2', `stroke="${C.ink}" stroke-width="1"`);
  o += path('M134 46L176 30M134 56L180 56M134 66L176 82', { c: '#e0a21b', w: 2.4 }) + txt(240, 52, '저장 에너지 4 J') + txt(240, 78, '방출 시간 0.001 s');
  return svg(320, 126, o);
};
const applianceBox = (name, spec, w = 260) => svg(w, 96, box(w / 2 - 80, 16, 160, 64, { fill: '#f1ede2', rx: 12 }) + txt(w / 2, 42, name, { size: 14 }) + txt(w / 2, 66, spec, { fill: RED }));

// ── 유형
const p1Three = () => hangRow([[70, 44, '+', 'A'], [160, 196, '?', 'B'], [260, 234, '?', 'C']]);
const p1Pair = () => svg(320, 90, charge(70, 46, '', { label: 'Y', ly: 80 }) + charge(250, 46, '', { label: 'X', ly: 80 }) + F(84, 46, 56, 0, '') + txt(112, 30, '0.2 N', { fill: RED }));
const p1Sphere = () => spheres(['A', '+6 μC, −2 μC'], ['B', '']);
const p2Point = () => svg(320, 90, dashed(70, 46, 300, 46) + charge(70, 46, '?', { r: 16, label: 'Q', ly: 82 }) + charge(230, 46, '+', { r: 11, label: 'P', ly: 82 }) + F(216, 46, -56, 0, '') + txt(180, 30, '힘', { fill: RED }));
const p2Uniform = () => { let o = ''; for (const y of [24, 56, 88]) o += arrowP(30, y, 290, y, GRN); o += charge(160, 56, '-', { r: 14 }) + txt(62, 14, '전기장', { fill: GRN }); return svg(320, 104, o); };
const p2Two = () => svg(320, 90, dashed(50, 44, 270, 44) + charge(50, 44, '+', { r: 14 }) + charge(270, 44, '+', { r: 14 }) + dot(160, 44, 4) + txt(160, 30, 'O') + dot(196, 44, 4) + txt(196, 30, 'P') + dim(50, 70, 160, 70, 'd', { below: true }) + dim(160, 70, 270, 70, 'd', { below: true }));
const p3Move = () => twoPoints('2 V', '8 V', '3 C');
const p3Batt = () => {
  let o = wire([[40, 30], [280, 30], [280, 100], [40, 100], [40, 30]]) + cell(160, 100, '12 V') + lamp(160, 30, '') + charge(80, 30, '+', { r: 9 }) + arrowP(92, 16, 128, 16, C.soft) + txt(70, 58, '0.5 C', { size: 13 });
  return svg(320, 140, o);
};
const p3Level = () => {
  let o = line(30, 104, 140, 104, { w: 2.4 }) + line(180, 44, 300, 44, { w: 2.4 }) + charge(80, 90, '+', { r: 12 }) + charge(240, 30, '+', { r: 12 });
  o += arrowP(110, 86, 206, 40, C.soft) + dim(160, 46, 160, 102, '10 V') + txt(120, 130, 'W = 0.05 J') + txt(80, 122, 'q = ?', { size: 12.5 });
  return svg(320, 140, o);
};
const p4Plates = () => plates('100 V', '0 V', charge(110, 80, '+', { r: 12, label: '(+)입자', ly: 116 }) + charge(210, 80, '-', { r: 9, label: '전자', ly: 116 }));
const p4Go = () => plates('100 V', '0 V', charge(60, 76, '+', { r: 12 }) + A(80, 76, 250, 76, { c: C.soft, w: 2, dash: '6 5' }) + txt(160, 106, '2×10^{−6} C'.replace('10^{−6}', '10⁻⁶')));
const p4Two = () => {
  const panel = (x, name, q) => txt(x + 70, 14, name) + rect(x + 16, 30, 8, 70, '#d9a860') + rect(x + 120, 30, 8, 70, '#9aa6b4') + charge(x + 38, 64, '+', { r: 11 }) + txt(x + 46, 90, q) + A(x + 54, 64, x + 112, 64, { c: C.soft, w: 1.8, dash: '5 4' });
  return svg(320, 108, panel(0, 'A', '+q') + panel(164, 'B', '+2q'));
};
const q1Mix = () => mix('24 V', '4 Ω', '6 Ω', '12 Ω');
const q1Ser = () => loop1('10 V', ['2 Ω', '3 Ω']);
const q1Par = () => par2('전원 ?', '3 Ω', '6 Ω', arrowP(70, 148, 112, 148, C.soft) + txt(84, 166, '3 A', { size: 12.5 }));
const q2Bulbs = () => {
  let o = txt(75, 16, '(가)') + wire([[14, 40], [140, 40], [140, 104], [14, 104], [14, 40]]) + cell(77, 104, 'V') + lamp(48, 40, '') + lamp(106, 40, '');
  o += txt(245, 16, '(나)') + wire([[184, 40], [310, 40], [310, 104], [184, 104], [184, 40]]) + wire([[184, 72], [310, 72]]) + node(184, 72) + node(310, 72) + cell(247, 104, 'V') + lamp(247, 40, '', { r: 10 }) + lamp(247, 72, '', { r: 10 });
  return svg(320, 140, o);
};
const q2Heater = () => applianceBox('전열기', '220 V − 1100 W');
const q2Ratio = () => {
  let o = txt(75, 16, '(가) 직렬') + wire([[14, 44], [140, 44], [140, 104], [14, 104], [14, 44]]) + cell(77, 104, '') + res(48, 44, '10 Ω', { w: 34 }) + res(106, 44, '30 Ω', { w: 34 });
  o += txt(245, 16, '(나) 병렬') + wire([[184, 44], [310, 44], [310, 104], [184, 104], [184, 44]]) + wire([[184, 74], [310, 74]]) + node(184, 74) + node(310, 74) + cell(247, 104, '') + res(247, 44, '10 Ω', { w: 34 }) + res(247, 74, '30 Ω', { w: 34, ly: 64 });
  return svg(320, 122, o);
};
const tapFig = (labels, foot) => {
  let o = box(30, 92, 260, 34, { fill: '#f4f2ee', rx: 17 });
  labels.forEach(([t, v], i) => { const x = 80 + i * 80 + (labels.length === 2 ? 40 : 0); o += circ(x, 109, 9, '#fff', `stroke="${C.ink}" stroke-width="1.2"`) + line(x, 100, x, 70, { w: 2 }) + box(x - 38, 20, 76, 50, { fill: '#e6eef8', rx: 8 }) + txt(x, 40, t, { size: 12 }) + txt(x, 60, v, { size: 12, fill: RED }); });
  return svg(320, 144, o + txt(160, 142, foot, { size: 12.5 }));
};
const q3Tap = () => tapFig([['주전자', '1100 W'], ['난방기', '1650 W'], ['건조기', '1320 W']], '220 V 멀티탭, 허용 16 A');
const q3Limit = () => svg(320, 100, box(110, 14, 100, 74, { fill: '#f4f2ee', rx: 12 }) + circ(140, 51, 6, C.ink) + circ(180, 51, 6, C.ink) + txt(160, 80, '콘센트', { size: 12 }) + txt(50, 40, '220 V') + txt(52, 66, '허용 10 A') + txt(268, 52, '? W', { fill: RED }));
const q3Heat = () => applianceBox('난방기', '1000 W, 하루 3시간 × 30일');
const rcCircuit = (v, r) => {
  let o = wire([[40, 30], [40, 110], [200, 110], [200, 30], [40, 30]]) + sw(96, 30, true) + res(160, 30, r) + capS(200, 70, { vert: true }) + cell(120, 110, v);
  return o;
};
const q4Charge = () => {
  const g = graph({ x0: 236, y0: 110, w: 100, h: 78, xm: 5, ym: 3.5, xticks: [], yticks: [], xname: '시간', yname: '전류' });
  return svg(360, 148, rcCircuit('9 V', 'R') + g.g + poly(fn(g, t => 3 * Math.exp(-t), 0, 5), { c: RED, w: 2.6 }));
};
const q4Plates = () => svg(320, 120, wire([[60, 60], [134, 60]]) + wire([[186, 60], [260, 60]]) + rect(134, 24, 10, 72, '#d9a860', `stroke="${C.ink}" stroke-width="1.2"`) + rect(176, 24, 10, 72, '#9aa6b4', `stroke="${C.ink}" stroke-width="1.2"`) + txt(100, 40, '+3×10⁻⁶ C', { fill: RED }) + txt(222, 40, '?', { size: 18 }) + txt(160, 112, '충전이 끝난 축전기', { size: 12 }));
const q4Flash = flashFig;
const hangSample = (x, dx, name) => line(x, 20, x + dx, 84, { c: '#5a4a38', w: 1.4 }) + box(x + dx - 12, 84, 24, 28, { fill: '#b9c1cc', rx: 3 }) + txt(x + dx, 130, name);
const r1Samples = () => {
  let o = ceil(10, 350, 20);
  const panel = (x, dx, name) => magnet(x + 4, 84, 52, 26, 'N', { marks: true }) + hangSample(x + 92, dx, name);
  o += panel(0, -22, 'A') + panel(118, -10, 'B') + panel(236, 10, 'C');
  return svg(360, 136, o);
};
const r1Push = () => svg(320, 136, ceil(60, 260, 20) + magnet(36, 84, 90, 30, 'S') + hangSample(170, 16, 'X') + arrowP(206, 98, 240, 98, RED) + txt(224, 88, '밀림', { fill: RED, size: 12 }));
const r1Disk = () => {
  let o = circ(96, 66, 58, '#c9d2dd', `stroke="${C.ink}" stroke-width="1.6"`) + circ(96, 66, 16, '#8d97a6', `stroke="${C.ink}" stroke-width="1.2"`);
  for (let i = 0; i < 6; i++) { const x = 180 + i * 22; o += box(x, 50, 20, 34, { fill: i % 3 ? '#fdeee6' : '#e8eefb', rx: 2 }) + A(x + (i % 3 ? 3 : 17), 67, x + (i % 3 ? 17 : 3), 67, { c: i % 3 ? RED : BLUE, w: 2, head: 6 }); }
  o += path('M150 62L178 58', { c: C.soft, dash: '4 3' }) + txt(246, 106, '저장 구역(자화 방향)', { size: 12 });
  return svg(320, 134, o);
};
const r2Wire = () => wirePts('out', [[64, 0, 'P', -9], [0, -36, 'Q', -9]], 240, 112);
const r2In = () => wirePts('in', [[64, 0, 'P', -9]], 240, 120);
const r2Two = () => svg(320, 110, odot(60, 54, 13) + ocross(260, 54, 13) + txt(60, 30, 'A') + txt(260, 30, 'B') + dot(160, 54, 4) + txt(160, 40, 'P') + dashed(76, 54, 244, 54) + dim(60, 84, 160, 84, 'd', { below: true }) + dim(160, 84, 260, 84, 'd', { below: true }));
const r3Sole = () => {
  let o = coil(72, 70, 150, 66, 9) + wire([[76, 103], [60, 128]]) + wire([[222, 37], [240, 20]]);
  o += arrowP(147, 46, 147, 96, RED) + TS(154, 34, '앞면 전류', { size: 12.5, fill: RED }) + circ(288, 70, 20, '#fffaf0', `stroke="${C.ink}" stroke-width="1.4"`) + txt(288, 76, '?', { size: 16 }) + txt(288, 108, '나침반', { size: 12 });
  return svg(320, 134, o);
};
const r3Loop = () => svg(240, 130, circ(120, 64, 50, 'none', `stroke="${C.ink}" stroke-width="3"`) + Q(170, 60, 168, 24, 130, 15, { c: RED, w: 2.6 }) + txt(196, 32, 'I', { fill: RED, size: 15 }) + dot(120, 64, 4) + txt(120, 88, '중심', { size: 12 }));
const r3Core = () => svg(320, 110, rect(60, 42, 200, 22, '#9aa6b4', `stroke="${C.ink}" stroke-width="1"`) + coil(90, 53, 140, 52, 9) + wire([[94, 79], [94, 100], [226, 100], [226, 27]]) + cell(160, 100, '') + txt(280, 57, '철심', { size: 12.5 }));
const r4Motor = () => motorSec('out', 'in');
const r4Flow = () => {
  const b = (x, t) => box(x, 24, 82, 44, { fill: '#f1ede2', rx: 8 }) + txt(x + 41, 51, t);
  return svg(320, 92, b(8, '전지') + b(119, '전동기') + b(230, '회전') + arrowP(92, 46, 116, 46) + arrowP(203, 46, 227, 46) + txt(48, 86, '전기 에너지', { size: 12 }) + txt(271, 86, '? 에너지', { size: 12 }));
};
const r4Freq = () => {
  let o = box(30, 40, 30, 40, { fill: '#555f6d', rx: 4 }) + poly([[60, 46], [96, 18], [96, 102], [60, 74]], { fill: '#9aa6b4', w: 1.5 });
  for (const r of [16, 30, 44]) o += path(`M${104 + r * 0.2} ${60 - r * 0.8}Q${104 + r} 60 ${104 + r * 0.2} ${60 + r * 0.8}`, { c: GRN, w: 1.8 });
  o += txt(220, 50, '440 Hz 음') + txt(220, 76, '전류 신호 ? Hz', { fill: RED });
  return svg(320, 112, o);
};
const s1Cases = () => {
  const panel = (x, y, name, m, c, am, ac) => {
    let o = txt(x + 14, y + 16, name) + coil(x + c, y + 48, 50, 40, 4) + magnet(x + m, y + 38, 44, 20, 'S', { marks: true });
    if (am) o += arrowP(x + m + 10, y + 26, x + m + 40, y + 26, GRN);
    if (ac) o += ac === 'left' ? arrowP(x + c + 40, y + 16, x + c + 10, y + 16, GRN) : arrowP(x + c + 10, y + 16, x + c + 40, y + 16, GRN);
    if (!am && !ac) o += txt(x + c + 25, y + 88, '정지', { size: 12 });
    return o;
  };
  let o = panel(0, 0, '㉠', 24, 108, true, false) + panel(180, 0, '㉡', 100, 92, false, false) + panel(0, 100, '㉢', 24, 116, false, 'left') + panel(180, 100, '㉣', 34, 108, true, 'right');
  o += line(180, 4, 180, 196, { c: C.line }) + line(4, 100, 356, 100, { c: C.line });
  return svg(360, 200, o);
};
const s1Meter = () => coilAndMagnet({ pole: 'N', dir: 'in', meter: true, needle: 70 });
const s1Coils = twoCoils;
const s2Lenz = () => coilAndMagnet({ pole: 'N', dir: 'in', ask: true });
const s2Away = () => coilAndMagnet({ pole: 'S', dir: 'out', ask: true });
const s2Ring = () => svg(240, 160, magnetV(108, 70, 24, 74, 'N') + path('M80 34a40 11 0 1 0 80 0a40 11 0 1 0 -80 0', { c: '#b96a2b', w: 6 }) + arrowP(184, 26, 184, 74, GRN) + TS(190, 54, '낙하', { size: 12, fill: GRN }) + TS(20, 38, '금속 고리', { size: 12 }) + TS(142, 120, '자석', { size: 12 }));
function magnetV(x, y, w, h, top) {
  const tc = top === 'N' ? '#d9453b' : '#2f6fc4', bc = top === 'N' ? '#2f6fc4' : '#d9453b';
  return rect(x, y, w, h / 2, tc) + rect(x, y + h / 2, w, h / 2, bc) + box(x, y, w, h, { fill: 'none', rx: 2 }) + txt(x + w / 2, y + h / 4 + 5, top, { fill: '#fff', halo: '' }) + txt(x + w / 2, y + 3 * h / 4 + 5, top === 'N' ? 'S' : 'N', { fill: '#fff', halo: '' });
}
const emfGraph = () => {
  const g = graph({ x0: 52, y0: 104, w: 270, h: 74, xm: 0.3, ym: 2.4, ylo: -2.4, xticks: [], yticks: [], yname: '유도 전압' });
  const tk = [0.1, 0.15, 0.2, 0.3].map(v => dashed(g.X(v), 32, g.X(v), 180) + T(g.X(v), 194, v, { size: 12 })).join('');
  return svg(360, 214, tk + g.g + TE(352, 210, '시간(s)', { size: 12 }) + poly(fn(g, t => 1.2 * Math.exp(-(((t - 0.1) / 0.025) ** 2)) - 2 * Math.exp(-(((t - 0.19) / 0.016) ** 2)), 0, 0.3, 160), { c: RED, w: 2.6 }));
};
const s3Graph = emfGraph, s3Mid = emfGraph;
const s3Drop = () => svg(240, 150, magnetV(108, 16, 22, 44, 'S') + arrowP(119, 66, 119, 88, GRN) + coil(86, 118, 66, 44, 4) + dim(64, 38, 64, 118, 'h', {}) + dashed(64, 38, 108, 38) + dashed(64, 118, 86, 118));
const distGraph = (pts, { xname = '코일 사이 거리(cm)', xm = 3, ym = 3.5, xticks = [0.5, 1, 1.5, 2, 3], yticks = [1, 2, 3] } = {}) => {
  const g = graph({ x0: 48, y0: 138, w: 260, h: 104, xm, ym, xticks, yticks, xname, yname: '전압(V)' });
  return svg(360, 186, g.g + curve(g, pts) + pts.map(([u, v]) => dot(g.X(u), g.Y(v), 3.6, RED)).join(''));
};
const s4Wireless = () => distGraph([[0.5, 3.0], [1, 2.5], [1.5, 2.0], [2, 1.5], [3, 0.8]]);
const cardFig = () => {
  let o = box(24, 44, 92, 58, { fill: '#2f6fc4', rx: 8 }) + rect(40, 62, 60, 26, 'none', 'stroke="#f2c14e" stroke-width="2" rx="6"') + txt(70, 122, '교통 카드', { size: 12 });
  o += box(206, 30, 90, 80, { fill: '#e8eefb', rx: 10 }) + txt(251, 76, '단말기');
  for (const r of [10, 20, 30]) o += path(`M${r1(200 - r * 0.4)} ${r1(70 - r)}Q${r1(200 - r * 1.4)} 70 ${r1(200 - r * 0.4)} ${r1(70 + r)}`, { c: GRN, w: 1.8 });
  return svg(320, 132, o);
};
const s4Card = cardFig;
const s4Induction = () => {
  let o = box(60, 92, 200, 22, { fill: '#2b3038', rx: 5 }) + box(96, 44, 128, 46, { fill: '#aeb8c4', rx: 6 }) + rect(224, 56, 36, 9, '#555f6d', 'rx="4"') + txt(160, 72, '냄비', { size: 13 });
  for (let i = 0; i < 5; i++) o += circ(108 + i * 26, 103, 7, 'none', 'stroke="#e08a3c" stroke-width="3"');
  o += path('M120 90C110 66 110 50 120 42M160 90V40M200 90C210 66 210 50 200 42', { c: GRN, w: 1.6, dash: '4 3' }) + txt(160, 134, '레인지 속 코일에 교류', { size: 12 }) + txt(276, 36, '자기장', { size: 12, fill: GRN });
  return svg(320, 140, o);
};

// ── 내신
const d1Rub = () => svg(320, 110, path('M30 70q40 -40 100 -30q30 8 20 30q-60 30 -120 0z', { fill: '#c99b6a', c: C.ink, w: 1.4 }) + txt(88, 66, '털가죽') + line(166, 70, 292, 40, { c: '#2f6fc4', w: 14 }) + txt(246, 86, '플라스틱 막대') + [0, 1, 2].map(i => txt(206 + i * 32, 60 - i * 8, '−', { fill: '#fff', size: 16, halo: '' })).join(''));
const d1Three = () => hangRow([[70, 44, '-', 'A'], [160, 196, '?', 'B'], [260, 234, '?', 'C']]);
const d1Spheres = () => spheres(['X', '+8 μC, −2 μC'], ['Y', '']);
const d1Pt4 = () => svg(240, 140, charge(120, 100, '+', { r: 15 }) + dot(120, 36, 5) + txt(140, 40, 'B', { anchor: 'start' }) + dashed(120, 82, 120, 42));
const d1FieldQ = () => svg(360, 90, dashed(40, 46, 330, 46) + charge(40, 46, '?', { r: 16, label: 'Q', ly: 84 }) + charge(148, 46, '+', { r: 11, label: 'P', ly: 84 }) + charge(290, 46, '+', { r: 11, label: 'R', ly: 84 }) + F(136, 46, -58, 0, '') + F(278, 46, -28, 0, ''));
const d1Move = () => twoPoints('3 V', '12 V', '2 C');
const d1Pump = () => svg(320, 120, line(60, 98, 140, 98, { w: 2.4 }) + line(180, 40, 280, 40, { w: 2.4 }) + txt(100, 116, '(−)극') + txt(230, 22, '(+)극') + charge(100, 84, '+', { r: 12 }) + arrowP(122, 82, 196, 46, C.soft) + txt(208, 90, '0.4 C씩 두 번, 1.5 V'));
const d1Plates = () => plates('(+)판', '(−)판', charge(160, 76, '-', { r: 11, label: '전자', ly: 110 }));
const d1Vx = () => vx([[0, 10], [2, 4], [4, 4]], { xm: 4, ym: 12, xticks: [1, 2, 3, 4], yticks: [4, 10] });
const d1Circuit = () => {
  let o = wire([[40, 40], [280, 40], [280, 110], [40, 110], [40, 40]]) + cell(160, 110, '6 V') + res(96, 40, 'R₁') + res(280, 74, 'R₂', { vert: true }) + node(40, 40) + node(200, 40) + node(280, 110);
  o += txt(40, 28, 'a (6 V)') + txt(200, 28, 'b (2 V)') + txt(282, 128, 'c (0 V)');
  return svg(330, 146, o);
};
const d1Bolt = () => svg(240, 140, path('M60 50q-20 -4 -16 -20q4 -14 22 -10q8 -18 34 -14q20 2 26 16q28 -4 30 16q0 16 -24 16h-60z', { fill: '#c3ccd8', c: C.ink, w: 1.4 }) + txt(90, 48, '− − −', { fill: BLUE, size: 16 }) + ground(20, 220, 118) + txt(120, 112, '+ + +', { fill: RED, size: 16 }) + txt(188, 32, '구름', { size: 12 }) + txt(194, 134, '땅', { size: 12 }) + path('M118 56L100 82h20l-14 24', { c: '#e0a21b', w: 3 }));
const d2Series = () => loop1('6 V', ['4 Ω', '8 Ω']);
const d2Par = () => par2('12 V', '6 Ω', '12 Ω');
const d2Iron = () => applianceBox('다리미', '220 V − 880 W');
const d2Bulbs = () => { let o = ''; for (let i = 0; i < 5; i++) o += lamp(50 + i * 56, 40, ''); return svg(320, 90, o + txt(160, 80, '60 W × 5개, 하루 4시간 × 30일')); };
const d2Abc = () => {
  let o = wire([[30, 120], [30, 60], [150, 60]]) + wire([[150, 60], [150, 30], [250, 30], [250, 60]]) + wire([[150, 60], [150, 90], [250, 90], [250, 60]]) + wire([[250, 60], [290, 60], [290, 120], [30, 120]]) + node(150, 60) + node(250, 60);
  o += lamp(90, 60, 'A') + lamp(200, 30, 'B') + lamp(200, 90, 'C', { ly: 116 }) + cell(150, 120, '');
  return svg(320, 140, o);
};
const d2CapSet = () => svg(240, 140, rcCircuit('6 V', ''));
const d2VtCap = () => chargeGraph('', t => 6 * (1 - Math.exp(-1.1 * t)), { ym: 7, yticks: [2, 4, 6], yname: '전압(V)' });
const d2TouchCut = () => {
  let o = rect(30, 74, 260, 18, '#cfe8f7', `stroke="${C.ink}" stroke-width="1.2"`) + rect(30, 92, 260, 8, '#8c98a8') + rect(30, 100, 260, 24, '#2b3038');
  o += path('M150 16q14 0 14 18v40h-28v-40q0 -18 14 -18z', { fill: C.skin, c: C.ink, w: 1.4 }) + txt(186, 30, '손가락', { anchor: 'start', size: 12.5 });
  o += TE(30, 70, '유리', { size: 12, anchor: 'start' }) + txt(96, 140, '아래: 투명 도체층', { size: 12 }) + line(96, 130, 96, 98, { c: C.soft });
  return svg(320, 146, o);
};
const d2Mic = () => {
  let o = rect(150, 24, 6, 90, '#d9a860', `stroke="${C.ink}" stroke-width="1"`) + rect(182, 24, 10, 90, '#9aa6b4', `stroke="${C.ink}" stroke-width="1"`);
  for (const r of [0, 14, 28]) o += path(`M${r1(90 + r)} 34q14 36 0 70`, { c: GRN, w: 2 });
  o += wire([[153, 114], [153, 132], [240, 132], [240, 70]]) + wire([[187, 24], [187, 14], [240, 14], [240, 46]]) + res(240, 58, '', { vert: true }) + txt(62, 70, '소리') + txt(128, 14, '진동판', { size: 12 }) + txt(214, 120, '고정판', { size: 12 });
  return svg(320, 140, o);
};
const atoms = (x, angs, name) => {
  let o = box(x, 22, 96, 90, { fill: '#faf6ea', c: C.line }) + txt(x + 48, 14, name);
  angs.forEach((a, k) => { const cx = x + 20 + (k % 3) * 28, cy = 42 + Math.floor(k / 3) * 28, r = a * Math.PI / 180; o += A(cx - Math.cos(r) * 10, cy + Math.sin(r) * 10, cx + Math.cos(r) * 10, cy - Math.sin(r) * 10, { c: RED, w: 2, head: 6 }); });
  return o;
};
const d3Align = () => svg(320, 134, atoms(4, [40, 190, 300, 110, 0, 240, 340, 80, 150], '(가) 걸기 전') + atoms(112, [6, -4, 3, -6, 0, 5, -3, 4, 0], '(나) 걸 때') + atoms(220, [10, -10, 5, -5, 12, -8, 6, 0, -12], '(다) 없앤 뒤') + A(130, 126, 190, 126, { c: GRN, w: 2.2 }) + TS(196, 130, '외부 자기장', { size: 12, fill: GRN }));
const d3Core = () => svg(320, 100, coil(80, 48, 150, 54, 10) + wire([[84, 75], [84, 92], [232, 92], [232, 21]]) + cell(160, 92, '') + A(46, 48, 72, 48, { c: C.soft, w: 1.6, dash: '4 3' }) + txt(36, 40, '?', { size: 16 }) + txt(262, 52, '솔레노이드', { size: 12 }));
const d3Wire = () => svg(240, 140, line(96, 6, 96, 136, { c: '#b96a2b', w: 5 }) + arrowP(96, 74, 96, 36, RED) + txt(78, 56, 'I', { fill: RED, size: 15 }) + dot(160, 74, 5) + txt(178, 79, 'P', { anchor: 'start' }) + dashed(102, 74, 154, 74));
const d3Oersted = () => svg(320, 160, compass(150, 90, 26, 90) + line(150, 8, 150, 152, { c: '#b96a2b', w: 4 }) + arrowP(150, 56, 150, 24, RED) + txt(132, 30, 'I', { fill: RED, size: 15 }) + txt(100, 94, '나침반', { size: 12 }) + txt(222, 130, '(나침반은 도선 아래)', { size: 12 }) + A(280, 76, 280, 36, { w: 1.6, head: 8 }) + txt(280, 28, '북', { size: 13 }));
const d3Abc = () => svg(280, 160, odot(140, 104, 13) + txt(140, 140, '도선', { size: 12 }) + dot(200, 104, 4) + txt(200, 92, 'A') + dot(80, 104, 4) + txt(80, 92, 'C') + dot(140, 20, 4) + txt(160, 24, 'B', { anchor: 'start' }) + dashed(154, 104, 196, 104) + dashed(84, 104, 126, 104) + dashed(140, 90, 140, 24));
const d3Comm = () => {
  let o = path('M128 34A44 44 0 0 0 128 116', { c: '#c58a3a', w: 14 }) + path('M172 34A44 44 0 0 1 172 116', { c: '#c58a3a', w: 14 });
  o += rect(72, 64, 24, 22, '#555f6d', 'rx="3"') + rect(204, 64, 24, 22, '#555f6d', 'rx="3"') + txt(52, 80, '브러시', { size: 12, anchor: 'middle' }) + txt(150, 140, '정류자(반쪽 고리 둘)', { size: 12 });
  o += wire([[84, 86], [84, 122]]) + wire([[216, 86], [216, 122]]) + txt(74, 134, '(+)', { size: 13 }) + txt(226, 134, '(−)', { size: 13 });
  return svg(300, 148, o);
};
const d3Rev = () => {
  let o = magnet(20, 40, 54, 46, 'S', { marks: false }) + txt(47, 69, 'N', { size: 18, fill: '#fff', halo: '' }) + magnet(246, 40, 54, 46, 'N', { marks: false }) + txt(273, 69, 'S', { size: 18, fill: '#fff', halo: '' });
  o += box(110, 42, 100, 42, { fill: 'none', c: '#b96a2b', sw: 4, rx: 3 }) + wire([[140, 84], [140, 122], [180, 122], [180, 84]]) + cell(160, 122, '');
  return svg(320, 148, o);
};
const d3Signal = () => twoWaves(16, 2, 32, 2);
const d3Speak = speakerFig;
const d4Speed = () => {
  const p = (x, name, n) => { let o = txt(x + 74, 14, name) + magnet(x + 10, 52, 56, 24, 'S') + coil(x + 92, 64, 56, 44, 4); for (let i = 0; i < n; i++) o += arrowP(x + 18 + i * 4, 36 - i * 9, x + 62 + i * 4, 36 - i * 9, GRN); return o; };
  return svg(330, 100, p(0, '(가) 천천히', 1) + p(172, '(나) 빠르게', 3));
};
const d4Lenz = () => coilAndMagnet({ pole: 'N', dir: 'in', meter: true, needle: 125, title: '' });
const d4Graph = () => {
  const g = graph({ x0: 52, y0: 92, w: 260, h: 72, xm: 5, ym: 3, ylo: -3, xticks: [], yticks: [], xname: '시간', yname: '전류' });
  return svg(340, 180, g.g + poly(fn(g, t => 1.4 * Math.exp(-((t - 1.5) ** 2) / 0.2) - 2.4 * Math.exp(-((t - 3.3) ** 2) / 0.08), 0, 5, 140), { c: RED, w: 2.6 }));
};
const d4Tube = () => {
  const p = (x, name, fill, mat) => txt(x + 24, 14, name) + rect(x, 24, 48, 120, fill, `stroke="${C.ink}" stroke-width="1.4" rx="3"`) + rect(x + 10, 24, 28, 120, '#fff', 'opacity=".55"') + magnetV(x + 14, 46, 20, 40, 'N') + arrowP(x + 24, 92, x + 24, 116, GRN) + txt(x + 24, 160, mat, { size: 12 });
  return svg(240, 166, p(30, '(가)', '#d69a5c', '구리관') + p(160, '(나)', '#c7ced8', '플라스틱관'));
};
const d4Wireless = () => {
  const s = put.fit('wireless', 0, 0, 300, 140), at = k => s.at(k);
  return svg(320, 146, s.g + pill(at('receiver')[0] - 60, at('receiver')[1], '수신 코일', { size: 12 }) + pill(at('sender')[0] - 70, at('sender')[1] + 4, '송신 코일', { size: 12 }));
};
const d4Two = twoCoils;
const d4Shift = () => distGraph([[0, 3.0], [1, 2.4], [2, 1.4], [3, 0.6]], { xname: '중심이 어긋난 거리(cm)', xticks: [1, 2, 3] });
const d4Bike = () => {
  let o = circ(100, 80, 54, 'none', `stroke="${C.ink}" stroke-width="5"`) + circ(100, 80, 6, C.ink);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; o += line(100, 80, 100 + 50 * Math.cos(a), 80 + 50 * Math.sin(a), { c: C.steelD, w: 1.4 }); }
  o += box(152, 56, 34, 34, { fill: '#555f6d', rx: 6 }) + circ(156, 73, 7, C.ink) + wire([[186, 73], [240, 73], [240, 56]]) + lamp(240, 44, '') + txt(186, 110, '발전기', { size: 12 }) + txt(272, 48, '전조등', { size: 12 });
  return svg(320, 144, o);
};

// ── 실력
const e1Series = () => loop1('12 V', ['R₁ (8 V)', 'R₂']);
const e1Line3 = () => svg(340, 90, dashed(30, 44, 310, 44) + charge(60, 44, '+', { r: 14, label: 'A', ly: 82 }) + charge(170, 44, '-', { r: 14, label: 'B', ly: 82 }) + charge(280, 44, '+', { r: 14, label: 'C', ly: 82 }) + dim(60, 14, 170, 14, 'd', {}) + dim(170, 14, 280, 14, 'd', {}));
const e1Dipole = () => svg(320, 90, charge(60, 44, '+', { r: 15 }) + charge(260, 44, '-', { r: 15 }) + dashed(76, 44, 244, 44) + dot(160, 44, 4) + txt(160, 32, 'P') + dim(60, 72, 160, 72, 'd', { below: true }) + dim(160, 72, 260, 72, 'd', { below: true }));
const e1Null = () => svg(340, 100, dashed(30, 40, 310, 40) + charge(50, 40, '+', { r: 14, label: 'A', ly: 72 }) + dot(130, 40, 4) + txt(130, 24, 'O (전기장 0)') + charge(290, 40, '?', { r: 14, label: 'B', ly: 72 }) + dim(50, 80, 130, 80, 'd', { below: true }) + dim(130, 80, 290, 80, '2d', { below: true }));
const e1Bird = () => {
  let o = line(10, 56, 330, 56, { w: 3 }) + line(10, 106, 330, 106, { w: 3 });
  const bird = x => path(`M${x} 46q16 -18 30 -2l10 2l-12 6q-6 10 -24 4z`, { fill: '#6f7b8c', c: C.ink, w: 1.2 }) + line(x + 12, 52, x + 12, 56, { w: 2 }) + line(x + 22, 52, x + 22, 56, { w: 2 });
  o += bird(90) + txt(105, 24, '한 가닥에 앉은 새', { size: 12 }) + bird(220) + line(232, 52, 232, 106, { c: RED, w: 2, dash: '4 3' }) + line(226, 56, 226, 106, { c: RED, w: 2, dash: '4 3' }) + txt(268, 90, '두 가닥에 닿음', { size: 12, fill: RED }) + txt(30, 128, '전압 차가 있는 두 전깃줄', { size: 12, anchor: 'start' });
  return svg(340, 134, o);
};
const e1Gun = () => plates('250 V', '0 V', charge(64, 76, '+', { r: 12 }) + A(84, 76, 250, 76, { c: C.soft, w: 2, dash: '6 5' }) + txt(160, 58, '정지에서 출발') + txt(160, 104, '2×10⁻⁶ C, 1×10⁻⁵ kg', { size: 12 }));
const e1Vx = () => vx([[0, 20], [2, 0], [4, 10]], { xm: 4, ym: 24, xticks: [2, 4], yticks: [10, 20] });
const e1Wq = () => { const g = graph({ x0: 52, y0: 138, w: 220, h: 104, xm: 3, ym: 18, xticks: [1, 2, 3], yticks: [6, 12], xname: 'q(C)', yname: 'W(J)' }); return svg(340, 182, g.g + curve(g, [[0, 0], [2.6, 15.6]], { c: RED }) + dot(g.X(2), g.Y(12), 4, RED)); };
const e1Hill = () => vx([[0, 0], [3, 30], [5, 10]], { xm: 5, ym: 36, xticks: [3, 5], yticks: [10, 30], w: 360, extra: g => dot(g.X(0), g.Y(0), 5, RED) + A(g.X(0) + 6, g.Y(0) - 6, g.X(0.9), g.Y(2.4) - 6, { c: RED, w: 2.4 }) });
const e2Mix = () => mix('12 V', '2 Ω', '3 Ω', '6 Ω');
const e2Switch = () => {
  let o = wire([[24, 134], [24, 56], [120, 56]]) + wire([[120, 56], [120, 26], [270, 26], [270, 56]]) + wire([[120, 56], [120, 92], [270, 92], [270, 56]]) + wire([[270, 56], [304, 56], [304, 134], [24, 134]]) + node(120, 56) + node(270, 56);
  o += res(72, 56, 'R₁') + res(195, 26, 'R₂') + sw(160, 92, true, 'S') + res(230, 92, 'R₃', { ly: 80 }) + cell(165, 134, '30 V');
  return svg(330, 166, o);
};
const e2Iv = () => { const g = graph({ x0: 52, y0: 138, w: 220, h: 104, xm: 12, ym: 2.4, xticks: [5, 10], yticks: [1, 2], xname: '전압(V)', yname: '전류(A)' }); return svg(340, 182, g.g + curve(g, [[0, 0], [10, 2]], { c: BLUE }) + curve(g, [[0, 0], [10, 1]], { c: RED }) + TS(g.X(10) + 6, g.Y(2) + 2, 'A', { size: 13, fill: BLUE }) + TS(g.X(10) + 6, g.Y(1) + 2, 'B', { size: 13, fill: RED })); };
const e2Rated = () => svg(320, 90, lamp(90, 36, '', { r: 18 }) + lamp(230, 36, '', { r: 18 }) + txt(90, 72, 'A: 220 V − 60 W') + txt(230, 72, 'B: 220 V − 100 W'));
const e2Tap = () => tapFig([['주전자', '1320 W'], ['다리미', '880 W']], '220 V 멀티탭, 허용 15 A');
const e2Disc = () => { const g = graph({ x0: 48, y0: 138, w: 240, h: 104, xm: 6, ym: 4.6, xticks: [], yticks: [], xname: '시간', yname: '전류' }); return svg(340, 180, g.g + poly(fn(g, t => 4 * Math.exp(-t), 0, 6), { c: BLUE, w: 2.6 }) + poly(fn(g, t => 2 * Math.exp(-t / 2), 0, 6), { c: RED, w: 2.6 }) + txt(g.X(0.6), g.Y(3.4), 'P', { fill: BLUE, anchor: 'start' }) + txt(g.X(3), g.Y(1) - 6, 'Q', { fill: RED })); };
const e2Q = () => chargeGraph('', t => 6 * (1 - Math.exp(-1.4 * t)), { ym: 7, yticks: [2, 4, 6], yname: '전하(mC)' });
const e2Lights = () => {
  let o = line(20, 40, 340, 40, { c: WIRE, w: 2 });
  for (let i = 0; i < 9; i++) if (i !== 4) o += lamp(34 + i * 36, 40, '', { r: 10 });
  o += rect(164, 30, 30, 20, '#fff') + txt(178, 46, '✕', { size: 18, fill: RED, halo: '' }) + wire([[20, 40], [20, 84], [340, 84], [340, 40]]) + cell(180, 84, '') + txt(180, 16, '30개를 직렬 연결(일부만 그림)', { size: 12 });
  return svg(360, 100, o);
};
const e2Var = () => {
  let o = wire([[24, 130], [24, 56], [120, 56]]) + wire([[120, 56], [120, 26], [264, 26], [264, 56]]) + wire([[120, 56], [120, 92], [264, 92], [264, 56]]) + wire([[264, 56], [300, 56], [300, 130], [24, 130]]) + node(120, 56) + node(264, 56);
  o += res(72, 56, 'R₁ = 3 Ω') + res(192, 26, 'R₂ = 12 Ω') + res(192, 92, 'R (가변)', { ly: 80 }) + A(170, 110, 214, 76, { c: C.ink, w: 1.6, head: 7 }) + cell(160, 130, '18 V');
  return svg(330, 160, o);
};
const graphiteFig = () => {
  const s = put.fit('graphite', 0, 0, 240, 130), p = s.at('plate'), m = s.at('magnets');
  return svg(320, 136, s.g + line(p[0], p[1] + 4, 250, 24, { c: C.soft }) + TS(254, 28, '흑연', { size: 13 }) + line(m[0], m[1] + 10, 250, 100, { c: C.soft }) + TS(254, 104, '센 자석', { size: 13 }));
};
const e3Graphite = graphiteFig;
const e3Two = () => svg(340, 100, odot(60, 44, 13) + odot(270, 44, 13) + txt(60, 20, 'A') + txt(270, 20, 'B') + txt(60, 76, 'I', { size: 14 }) + txt(270, 76, '2I', { size: 14 }) + dashed(76, 44, 254, 44) + dim(60, 90, 270, 90, '3d', {}));
const e3Hang = () => svg(330, 130, coil(30, 80, 110, 56, 8) + txt(158, 84, 'N', { size: 15, fill: RED }) + wire([[34, 108], [24, 124]]) + wire([[140, 52], [152, 36]]) + ceil(196, 310, 18) + line(252, 18, 252, 66, { c: '#5a4a38' }) + magnet(212, 66, 80, 28, 'N'));
const e3Crane = () => { const s = put.fit('crane', 0, 0, 260, 160); return svg(280, 164, s.g); };
const e3Bgraph = () => { const g = graph({ x0: 52, y0: 138, w: 230, h: 104, xm: 3, ym: 6.8, xticks: [1, 2, 3], yticks: [], xname: '전류(A)', yname: '자기장 세기' }); return svg(340, 182, g.g + curve(g, [[0, 0], [3, 3]], { c: BLUE }) + curve(g, [[0, 0], [3, 6]], { c: RED }) + TS(g.X(3) + 6, g.Y(3) + 4, 'A(100번)', { size: 12, fill: BLUE }) + TS(g.X(3) - 4, g.Y(6) - 8, 'B(200번)', { size: 12, fill: RED }) + [1, 2].map(v => dashed(g.X(v), g.Y(0), g.X(v), g.Y(2 * v))).join('')); };
const e3Pos = () => {
  let o = magnet(8, 40, 56, 60, 'S', { marks: false }) + txt(36, 76, 'N', { size: 18, fill: '#fff', halo: '' }) + magnet(276, 40, 56, 60, 'N', { marks: false }) + txt(304, 76, 'S', { size: 18, fill: '#fff', halo: '' });
  o += line(170, 14, 170, 98, { c: '#b96a2b', w: 6 }) + txt(196, 26, '코일 면', { size: 12, anchor: 'start' });
  o += path('M150 112A22 22 0 0 1 190 112', { c: '#c58a3a', w: 8 }) + path('M190 126A22 22 0 0 1 150 126', { c: '#c58a3a', w: 8 }) + rect(118, 111, 22, 16, '#555f6d', 'rx="3"') + rect(200, 111, 22, 16, '#555f6d', 'rx="3"') + txt(170, 152, '정류자 틈이 브러시에 닿음', { size: 12 });
  return svg(340, 158, o);
};
const e3Design = speakerFig;
const e3Compass = () => {
  const p = (x, name, ang) => txt(x + 60, 14, name) + compass(x + 60, 84, 28, ang) + line(x + 60, 28, x + 60, 140, { c: '#b96a2b', w: 4, dash: ang === 90 ? '' : '' });
  let o = p(0, '전류를 흘리기 전', 90) + p(164, '전류를 흘릴 때', 135);
  o += TS(226, 36, '45°', { size: 13 }) + path('M224 58A28 28 0 0 0 205 64', { c: C.soft }) + A(330, 80, 330, 44, { w: 1.6, head: 8 }) + txt(330, 36, '북');
  return svg(344, 144, o);
};
const fluxGraph = (pts, xm, xticks) => vx(pts, { xm, ym: 5, xticks, yticks: [2, 4], yname: '자기장', xname: '시간(s)' });
const e4Flux = () => fluxGraph([[0, 0], [2, 4], [4, 4], [5, 0]], 5, [1, 2, 3, 4, 5]);
const fieldLoop = () => {
  let o = box(110, 22, 140, 100, { fill: '#eef3fb', c: C.line });
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) o += txt(124 + i * 28, 42 + j * 24, '×', { size: 15, fill: BLUE, halo: '' });
  o += box(30, 50, 52, 46, { fill: 'none', c: '#b96a2b', sw: 4, rx: 2 }) + box(150, 50, 52, 46, { fill: 'none', c: '#b96a2b', sw: 4, rx: 2 }) + box(270, 50, 52, 46, { fill: 'none', c: '#b96a2b', sw: 4, rx: 2 });
  o += arrowP(90, 73, 104, 73, GRN) + arrowP(210, 73, 240, 73, GRN) + txt(56, 40, '①') + txt(176, 140, '②') + txt(296, 40, '③') + txt(180, 14, '지면 속으로 향하는 자기장', { size: 12 });
  return svg(340, 148, o);
};
const e4Loop = fieldLoop, e4Loop2 = fieldLoop;
const e4Charge = () => { const s = put.fit('wireless', 0, 0, 280, 130); return svg(300, 134, s.g); };
const e4Energy = () => {
  const b = (x, t, v) => box(x, 26, 86, 54, { fill: '#f1ede2', rx: 8 }) + txt(x + 43, 48, t, { size: 12.5 }) + txt(x + 43, 70, v, { size: 12.5, fill: RED });
  return svg(330, 116, b(6, '송신', '10 W') + b(122, '효율', '60%') + b(238, '빈 배터리', '12 Wh') + arrowP(94, 52, 118, 52) + arrowP(210, 52, 234, 52) + A(165, 82, 165, 100, { c: C.soft, w: 2 }) + txt(165, 114, '잃은 에너지 ?', { size: 12 }));
};
const e4Pendulum = () => svg(240, 160, ceil(40, 200, 14) + line(120, 14, 92, 80, { c: '#5a4a38' }) + magnetV(80, 80, 24, 36, 'S') + dashed(120, 14, 148, 80) + Q(100, 126, 122, 140, 144, 126, { c: GRN }) + coil(92, 142, 56, 30, 4) + wire([[96, 156], [70, 156], [70, 140]]) + wire([[144, 128], [172, 128], [172, 156], [160, 156]]) + txt(196, 150, '두 끝', { size: 12 }));
const e4Compare = () => {
  const p = (x, name, n, closed) => {
    let o = txt(x + 70, 14, name) + magnetV(x + 58, 24, 24, 40, 'N') + arrowP(x + 70, 68, x + 70, 88, GRN) + coil(x + 40, 112, 62, 44, n);
    if (closed) o += wire([[x + 44, 134], [x + 30, 134], [x + 30, 152], [x + 120, 152], [x + 120, 90], [x + 102, 90]]) + res(x + 76, 152, '', { w: 30, h: 12 });
    else o += wire([[x + 44, 134], [x + 30, 140]]) + wire([[x + 102, 90], [x + 118, 84]]);
    return o + txt(x + 70, 178, closed ? '감은 수 2배, 저항 연결' : '두 끝을 열어 둠', { size: 12 });
  };
  return svg(330, 184, p(0, '(가)', 4, false) + p(170, '(나)', 8, true));
};

// ── 대단원
const x1Two = () => svg(340, 90, dashed(40, 46, 300, 46) + charge(50, 46, '?', { r: 15, label: 'A', ly: 82 }) + charge(290, 46, '?', { r: 15, label: 'B', ly: 82 }) + charge(170, 46, '+', { r: 11, label: 'P', ly: 82 }) + F(182, 46, 52, 0, '') + txt(214, 30, '힘', { fill: RED }) + dim(50, 14, 170, 14, 'd', {}) + dim(170, 14, 290, 14, 'd', {}));
const x1Vx = () => vx([[0, 8], [2, 2], [3, 2], [4, 6]], { xm: 4, ym: 10, xticks: [1, 2, 3, 4], yticks: [2, 6, 8] });
const x2Mix = () => mix('8 V', '2 Ω', '6 Ω', '3 Ω');
const x2SerPar = () => {
  let o = txt(75, 16, '(가)') + wire([[14, 44], [140, 44], [140, 104], [14, 104], [14, 44]]) + cell(77, 104, '') + res(48, 44, 'R₁', { w: 30 }) + res(106, 44, 'R₂', { w: 42 });
  o += txt(245, 16, '(나)') + wire([[184, 44], [310, 44], [310, 104], [184, 104], [184, 44]]) + wire([[184, 74], [310, 74]]) + node(184, 74) + node(310, 74) + cell(247, 104, '') + res(247, 44, 'R₁', { w: 30 }) + res(247, 74, 'R₂', { w: 42, ly: 64 });
  return svg(320, 122, o);
};
const x2Lamp = () => svg(200, 90, lamp(100, 34, '', { r: 20 }) + txt(100, 78, '6 V − 3 W'));
const x2Charge = () => {
  const g = graph({ x0: 236, y0: 110, w: 100, h: 78, xm: 5, ym: 3.5, xticks: [], yticks: [], xname: '시간', yname: '전류' });
  return svg(360, 148, rcCircuit('', 'R') + g.g + poly(fn(g, t => 3 * Math.exp(-t), 0, 5), { c: RED, w: 2.6 }));
};
const x3Fluid = () => {
  let o = path('M60 56h200v30q0 20 -24 20h-152q-24 0 -24 -20z', { fill: '#e8eef5', c: C.ink, w: 1.4 }) + path('M66 80q40 6 66 -2l10 -34l8 34l10 -44l10 44l8 -34l10 34q30 8 66 2v8q0 14 -18 14h-152q-18 0 -18 -14z', { fill: '#2b3038', c: C.ink, w: 1 });
  o += magnet(120, 116, 80, 26, 'N') + txt(52, 34, '자성 유체', { size: 12.5 }) + line(70, 40, 100, 76, { c: C.soft }) + txt(236, 134, '자석', { size: 12.5 });
  return svg(320, 150, o);
};
const x3Loop = () => svg(260, 130, path('M40 66a90 34 0 1 0 180 0a90 34 0 1 0 -180 0', { c: '#b96a2b', w: 6 }) + arrowP(108, 33, 152, 32, RED) + arrowP(152, 100, 108, 101, RED) + dot(130, 66, 4) + txt(130, 84, '중심', { size: 12 }) + txt(130, 16, '위에서 볼 때 시계 방향', { size: 12 }));
const x3Motor = () => motorSec('in', 'out');
const x3Sound = () => twoWaves(26, 2, 26, 4);
const x3Fast = () => { const s = put.fit('motor', 0, 0, 260, 164); return svg(280, 168, s.g); };
const x4Pull = () => coilAndMagnet({ pole: 'N', dir: 'out' });
const x4S = () => coilAndMagnet({ pole: 'S', dir: 'in', ask: true });
const x4Loop = () => {
  let o = rect(10, 100, 320, 30, '#8d9299') + path('M110 112h120v12h-120z', { c: '#e08a3c', w: 3 });
  o += path('M70 92v-18l34 -8l26 -28h68l34 28l38 8v18z', { fill: '#4E9A77', c: C.ink, w: 1.4 }) + circ(110, 94, 14, '#3b4046') + circ(232, 94, 14, '#3b4046') + txt(170, 146, '도로 속 코일(교류)', { size: 12 });
  return svg(340, 150, o);
};
const x4Rings = () => {
  const p = (x, name, gap) => txt(x + 60, 14, name) + magnetV(x + 48, 24, 24, 40, 'N') + arrowP(x + 60, 70, x + 60, 90, GRN)
    + (gap ? path(`M${x + 66} 126a40 12 0 1 0 -14 -23`, { c: '#b96a2b', w: 7 }) : path(`M${x + 20} 114a40 12 0 1 0 80 0a40 12 0 1 0 -80 0`, { c: '#b96a2b', w: 7 })) + ground(x + 4, x + 116, 150) + txt(x + 60, 176, gap ? '한 곳이 끊긴 고리' : '닫힌 고리', { size: 12 });
  return svg(300, 182, p(10, '(가)', false) + p(160, '(나)', true));
};
const x1Loop = () => {
  const g = graph({ x0: 52, y0: 138, w: 260, h: 104, xm: 4, ym: 7.5, xticks: [], yticks: [2, 6], xname: '회로를 따라', yname: '전위(V)' });
  let o = g.g + curve(g, [[0, 6], [1, 6], [1.8, 2], [2.6, 2], [3.4, 0], [4, 0]], { c: BLUE }) + txt(g.X(1.4), 162, 'R₁') + txt(g.X(3), 162, 'R₂') + txt(g.X(2.6), g.Y(6), '전류 0.5 A', { size: 12 });
  o += [1, 1.8, 2.6, 3.4].map(u => dashed(g.X(u), g.Y(0), g.X(u), g.Y(6))).join('');
  return svg(360, 172, o);
};
const x2TwoLamp = () => {
  let o = wire([[40, 40], [280, 40], [280, 108], [40, 108], [40, 40]]) + lamp(110, 40, 'A') + lamp(210, 40, 'B') + cell(160, 108, '12 V');
  return svg(320, 158, o + txt(110, 68, '6 V − 3 W', { size: 12 }) + txt(210, 68, '6 V − 6 W', { size: 12 }));
};
const x2Rc = () => {
  const g = graph({ x0: 236, y0: 110, w: 100, h: 78, xm: 5, ym: 3.5, xticks: [], yticks: [], xname: '시간', yname: '전류' });
  return svg(360, 148, rcCircuit('9 V', '3 kΩ') + g.g + poly(fn(g, t => 3 * Math.exp(-t), 0, 5), { c: RED, w: 2.6 }));
};

// ── 도전
const y1Tri = () => svg(240, 160, poly([[40, 130], [200, 130], [120, 20]], { c: C.line, w: 1.4, fill: 'none' }) + line(200, 130, 120, 20, { c: C.line, w: 1.4 }) + line(120, 20, 40, 130, { c: C.line, w: 1.4 }) + charge(40, 130, '+', { r: 13, label: 'A', ly: 158 }) + charge(200, 130, '+', { r: 13, label: 'B', ly: 158 }) + dot(120, 20, 5) + txt(142, 22, 'C', { anchor: 'start' }));
const y1Vx = () => vx([[0, 0], [2, 40], [4, -20]], { xm: 4, ym: 48, ylo: -24, xticks: [2, 4], yticks: [-20, 40], w: 360 });
const y2Four = () => {
  let o = wire([[24, 130], [24, 56], [110, 56]]) + wire([[110, 56], [110, 28], [220, 28], [220, 56]]) + wire([[110, 56], [110, 90], [220, 90], [220, 56]]) + wire([[220, 56], [304, 56], [304, 130], [24, 130]]) + node(110, 56) + node(220, 56);
  o += res(66, 56, '2 Ω') + res(165, 28, '4 Ω') + res(165, 90, '6 Ω', { ly: 78 }) + res(264, 56, '3 Ω') + cell(165, 130, '전원 ?');
  return svg(330, 168, o);
};
const y2Three = () => svg(330, 118, res(70, 36, '6 Ω', { w: 54 }) + res(165, 36, '6 Ω', { w: 54 }) + res(260, 36, '6 Ω', { w: 54 }) + cell(165, 76, '12 V'));
const y3Three = () => svg(260, 160, dashed(50, 120, 180, 120) + dashed(180, 120, 180, 30) + dashed(50, 120, 180, 30) + odot(50, 120, 13) + odot(180, 120, 13) + odot(180, 30, 13) + txt(50, 148, 'A') + txt(180, 148, 'B') + txt(204, 34, 'C', { anchor: 'start' }) + path('M180 106h-14v14', { c: C.soft }));
const y4Flux = () => fluxGraph([[0, 0], [1, 4], [3, 4], [5, 0]], 5, [1, 2, 3, 4, 5]);
const y4Line = () => svg(300, 140, line(70, 8, 70, 134, { c: '#b96a2b', w: 5 }) + arrowP(70, 90, 70, 40, RED) + txt(36, 60, 'I 증가', { fill: RED, size: 12.5 }) + box(140, 36, 90, 76, { fill: 'none', c: C.ink, sw: 3, rx: 2 }) + txt(185, 130, '고정된 고리', { size: 12 }));
const y4Eff = () => {
  const b = (x, t, v) => box(x, 26, 110, 58, { fill: '#f1ede2', rx: 8 }) + txt(x + 55, 50, t, { size: 12.5 }) + txt(x + 55, 72, v, { size: 12.5, fill: RED });
  return svg(330, 108, b(8, '송신 코일 입력', '9 V, 1.2 A') + b(212, '수신 코일 출력', '5 V, 1.5 A') + arrowP(122, 55, 208, 55, GRN) + txt(165, 44, '자기장', { size: 12, fill: GRN }) + txt(165, 104, '30분 충전', { size: 12 }));
};

export const FIGQ = Object.fromEntries(Object.entries({
  p1Three, p1Pair, p1Sphere, p2Point, p2Uniform, p2Two, p3Move, p3Batt, p3Level, p4Plates, p4Go, p4Two,
  q1Mix, q1Ser, q1Par, q2Bulbs, q2Heater, q2Ratio, q3Tap, q3Limit, q3Heat, q4Charge, q4Plates, q4Flash,
  r1Samples, r1Push, r1Disk, r2Wire, r2In, r2Two, r3Sole, r3Loop, r3Core, r4Motor, r4Flow, r4Freq,
  s1Cases, s1Meter, s1Coils, s2Lenz, s2Away, s2Ring, s3Graph, s3Mid, s3Drop, s4Wireless, s4Card, s4Induction,
  d1Rub, d1Three, d1Spheres, d1Pt4, d1FieldQ, d1Move, d1Pump, d1Plates, d1Vx, d1Circuit, d1Bolt,
  d2Series, d2Par, d2Iron, d2Bulbs, d2Abc, d2CapSet, d2VtCap, d2TouchCut, d2Mic,
  d3Align, d3Core, d3Wire, d3Oersted, d3Abc, d3Comm, d3Rev, d3Signal, d3Speak,
  d4Speed, d4Lenz, d4Graph, d4Tube, d4Wireless, d4Two, d4Shift, d4Bike,
  e1Series, e1Line3, e1Dipole, e1Null, e1Bird, e1Gun, e1Vx, e1Wq, e1Hill,
  e2Mix, e2Switch, e2Iv, e2Rated, e2Tap, e2Disc, e2Q, e2Lights, e2Var,
  e3Graphite, e3Two, e3Hang, e3Crane, e3Bgraph, e3Pos, e3Design, e3Compass,
  e4Flux, e4Loop, e4Loop2, e4Charge, e4Energy, e4Pendulum, e4Compare,
  x1Two, x1Vx, x2Mix, x2SerPar, x2Lamp, x2Charge, x3Fluid, x3Loop, x3Motor, x3Sound, x3Fast, x4Pull, x4S, x4Loop, x4Rings, x1Loop, x2TwoLamp, x2Rc,
  y1Tri, y1Vx, y2Four, y2Three, y3Three, y4Flux, y4Line, y4Eff,
}).map(([k, f]) => [k, fitQ(f)]));
