// 2-2 3단원 그림: 유형 예제·내신·실력·평가·도전
import { C, svg, INK, RED, BLUE, GRN, CUR, ELE, FLD, FRC, T, TS, TE, halo, line, path, curve, rect, box, dot, circle, head, arrow, chev, P, arcArrow, lead, charge, charges, electron, wireSec, pole, compass, wire, cell, lampSym, res, sw, meter, meterDial, graph, fit, pic, panel, tagBox } from './m22-u03.kit.js';
import { motorSec } from './m22-u03.fig-c.js';

export const FIGQ = {};
const F = FIGQ;

// ── 전기를 띤 물체
const counts = (x, y, plus, minus) => Array.from({ length: plus }, (_, i) => charge(x + i * 15, y, 1, 6.2)).join('') + Array.from({ length: minus }, (_, i) => charge(x + i * 15, y + 16, -1, 6.2)).join('');
F.t1Balloon = () => { let o = T(68, 13, '문지르기 전') + T(228, 13, '문지른 뒤') + line(148, 6, 148, 96, { c: '#c9bda0' });
  [[0, 3, 3, 3, 3], [156, 3, 5, 3, 1]].forEach(([x, bp, bm, hp, hm]) => { o += T(x + 40, 35, '풍선') + T(x + 114, 35, '머리카락') + counts(x + 14, 52, bp, bm) + counts(x + 90, 52, hp, hm); });
  return svg(300, 100, o); };
const scopeQ = (name, x, y, w, h) => pic(name, x, y, w, h);
F.t2Glass = () => { const p = scopeQ('scope-rod-glass', 70, 0, 160, 115), t = p.at('rodTip'), r = p.at('rod'); return svg(300, 115, p.g + charges([0.15, 0.5, 0.85].map(k => [t[0] + (r[0] - t[0]) * k, t[1] + (r[1] - t[1]) * k, 1]), 5.4) + TE(100, 24, '(+)유리 막대') + line(102, 20, t[0] - 4, t[1] - 2, { w: 0.9 })); };
F.t2Plus = () => { const p = scopeQ('scope-rod-open', 70, 0, 160, 115), t = p.at('rodTip'), r = p.at('rod'), pl = p.at('plate'), u = p.at('plateR')[0] - p.at('plateL')[0];
  let o = p.g + charges([0.15, 0.5, 0.85].map(k => [t[0] + (r[0] - t[0]) * k, t[1] + (r[1] - t[1]) * k, -1]), 5.4) + charges([-0.3, 0, 0.3].map(k => [pl[0] + u * k, pl[1] - 6, 1]), 5);
  for (const [a, s] of [['leafL', -1], ['tipL', -1], ['leafR', 1], ['tipR', 1]]) { const q = p.at(a); o += charge(q[0] + 9 * s, q[1], 1, 4.6); }
  return svg(300, 115, o + TE(92, 70, '(+)대전') + TE(92, 88, '검전기') + TS(226, 60, '(−)대전체')); };

F.n1AB = () => { let o = T(150, 16, '서로 문지른 뒤');
  [[20, 'A', 3, 1], [170, 'B', 3, 5]].forEach(([x, n, p, m]) => { o += box(x, 28, 110, 112, { fill: '#faf6ea', c: '#a89a7a', rx: 14 }) + T(x + 55, 50, n, { size: 17, w: 800 });
    for (let i = 0; i < p; i++) o += charge(x + 25 + i * 30, 72, 1, 9); for (let i = 0; i < m; i++) o += charge(x + 25 + (i % 3) * 30, 101 + Math.floor(i / 3) * 24, -1, 9); });
  return svg(300, 150, o); };

F.n1Balloons = () => fit(240, 120, 'balloon-repel');
F.n1Turn = () => fit(300, 150, 'rod-hang', s => { const a = s.at('hungR'), n = s.at('near'), f = s.at('far'), u = [f[0] - n[0], f[1] - n[1]], L = Math.hypot(...u), v = [u[0] / L, u[1] / L];
  const x = a[0] + 10, y = a[1] - 6, e = [x + v[0] * 30, y + v[1] * 30], g = [x - v[0] * 30, y - v[1] * 30]; return arrow(x, y, ...e, { c: FRC, w: 2.6 }) + arrow(x, y, ...g, { c: FRC, w: 2.6 }) + halo(e[0] + 18, e[1] - 2, '㉠', { size: 17 }) + halo(g[0] - 4, g[1] - 9, '㉡', { size: 17 }) + TS(4, 14, '실에 매단 막대', { size: 13 }) + line(70, 20, a[0] - 40, a[1] - 2, { w: 0.9 }) + TE(298, 144, '다가오는 막대', { size: 13 }) + line(252, 134, f[0] - 8, f[1] - 2, { w: 0.9 }); });

const rodBar = (vh, sign, { ends = true } = {}) => fit(300, vh, 'rod-induce', s => { const A = s.at('A'), B = s.at('B'), c = s.at('charger'), f = s.at('chargerFar');
  let o = ''; if (sign) o += charges([0.12, 0.34, 0.56].map(k => [c[0] + (f[0] - c[0]) * k, c[1] + (f[1] - c[1]) * k + 1, sign]), 5.6);
  if (ends) o += tagBox(A[0] + 8, A[1] + 26, 'A', { size: 15 }) + tagBox(B[0] - 8, B[1] + 26, 'B', { size: 15 });
  return o; });
F.n1Rod = () => rodBar(150, 0).replace('</svg>', TS(6, 100, '(−)대전체') + '</svg>');
F.d1RodPlus = () => rodBar(172, 1).replace('</svg>', TS(6, 115, '(+)대전체') + '</svg>');
F.e3Rod = () => fit(240, 148, 'rod-induce-glass', s => { const c = s.at('charger'), f = s.at('chargerFar'); return charges([0.12, 0.34, 0.56].map(k => [c[0] + (f[0] - c[0]) * k, c[1] + (f[1] - c[1]) * k + 1, 1]), 5.4) + TS(4, c[1] + 34, '(+)대전체', { size: 13 }) + TS(c[0] + 30, c[1] + 40, '금속 막대', { size: 13 }); });

F.n1Can = () => fit(240, 120, 'can-roll', s => { const c = s.at('charger'), r = s.at('rod'); return charges([0.15, 0.55, 0.95].map(k => [c[0] + (r[0] - c[0]) * k, c[1] + (r[1] - c[1]) * k, 1]), 5.4) + TS(4, 16, '금속 캔', { size: 13 }) + TE(236, 100, '(+)대전체', { size: 13 }); });

F.n1Spheres = () => fit(300, 150, 'spheres-charger', s => { const a = s.at('A'), b = s.at('B'), c = s.at('charger'), f = s.at('chargerFar'); return charges([0.12, 0.36, 0.6].map(k => [c[0] + (f[0] - c[0]) * k, c[1] + (f[1] - c[1]) * k + 1, -1]), 5.6) + tagBox(a[0], a[1], 'A', { size: 15 }) + tagBox(b[0], b[1], 'B', { size: 15 }) + TS(6, 128, '(−)대전체'); });
F.n1ScopeSimple = () => fit(240, 120, 'scope-rod', s => { const t = s.at('rodTip'); return TE(46, 30, '대전체', { size: 13 }) + line(48, 27, t[0] - 4, t[1] - 4, { w: 0.9 }); });
F.n1ScopeMore = () => { let o = '';
  [['scope-1', 6, '① 처음', false], ['scope-rod-wide', 112, '② X를 가까이 함', true]].forEach(([n, x, label, X]) => { const p = pic(n, x, 9, X ? 122 : 96, 93); o += p.g; const pl = p.at('plate'), u = p.at('plateR')[0] - p.at('plateL')[0];
    if (!X) o += charges([-0.3, 0, 0.3].map(k => [pl[0] + u * k, pl[1] - 6, 1]), 4.8); for (const [a, d] of [['tipL', -1], ['tipR', 1], ['leafL', -1], ['leafR', 1]]) { const q = p.at(a); o += charge(q[0] + 8 * d, q[1], 1, 4.2); }
    if (X) { const t = p.at('rodTip'); o += tagBox(t[0] + 2, t[1] - 14, 'X', { size: 12.5 }); }
    o += T(X ? 178 : 54, 116, label, { size: 12.5 }); });
  return svg(240, 120, o); };
F.n1Ball = () => fit(240, 120, 'ball-rod-still', s => { const t = s.at('rodTip'), a = s.at('a'); return charges([[t[0] - 12, t[1] - 3, -1], [t[0] - 30, t[1] - 8, -1]], 5) + TS(6, 112, '(−)대전체', { size: 13 }) + TS(a[0] + 14, a[1] + 4, '금속 공', { size: 13 }); });

// 검전기 위 상태를 가린다(결과를 묻는 칸)
const mask = p => { const a = p.at('jar'), h = p.at('hinge'), t = p.at('tipL'); const w = (h[0] - a[0]) * 1.5, y = h[1] - 6; return box(h[0] - w / 2, y, w, t[1] - y + 14, { fill: '#fffdf6', c: '#8a7f6a', rx: 6 }) + T(h[0], (y + t[1] + 14) / 2 + 6, '?', { size: 17, w: 800 }); };
F.d1Touch = () => { let o = '';
  [['scope-rod', '① 가까이 함', 1, 1, 1, 122], ['scope-finger-rod', '② 손가락 댐', 1, 125, 1, 174], ['scope-0', '③ 떼고 치움', 0, 77, 157, 146]].forEach(([n, label, q, x, y, w]) => {
    o += panel(x, y, w, 153); const p = pic(n, x + 2, y + 5, w - 4, 126); o += p.g + mask(p); if (q) { const t = p.at('rodTip'); o += charge(t[0] + 10, t[1] - 12, q, 7); }
    o += T(x + w / 2, y + 146, label, { size: 12.5 }); });
  return svg(300, 311, o); };

F.d1Repel = () => fit(240, 138, 'ball-pushed', s => { const a = s.at('a'), b = s.at('b'); return charge(a[0], a[1], 1, 6) + T(a[0], a[1] + 30, 'P') + T(b[0] + 2, b[1] + 30, 'Q'); });
F.d1Foil = () => fit(240, 138, 'ruler-foil', s => { const f = s.at('foil'), r = s.at('ruler'); return TS(4, f[1] + 30, '알루미늄 조각', { size: 12.5 }) + T(r[0] + 10, r[1] + 34, '대전된 자', { size: 13 }); });
F.d1ScopeNeg = () => fit(300, 172, 'scope-2', s => { const pl = s.at('plate'), u = s.at('plateR')[0] - s.at('plateL')[0]; let o = charges([-0.33, 0, 0.33].map(k => [pl[0] + u * k, pl[1] - 7, -1]), 6);
  for (const [a, d] of [['tipL', -1], ['tipR', 1], ['leafL', -1], ['leafR', 1]]) { const q = s.at(a); o += charge(q[0] + 11 * d, q[1], -1, 5.6); } return o; }, { y: 14, h: 156 });
F.d1Water = () => fit(240, 150, 'tap-water', s => { const t = s.at('rodTip'), w = s.at('water'); return TS(4, t[1] - 24, '대전된 막대', { size: 13 }) + TS(w[0] + 10, w[1], '물줄기', { size: 13 }); });
F.d1Straw = () => { const a = pic('straw-rub', 0, 20, 160, 90), b = pic('straw-stick', 170, 4, 66, 112); return svg(240, 138, a.g + b.g + line(166, 8, 166, 130, { c: '#c9bda0' }) + T(78, 128, '① 서로 문지름', { size: 13 }) + T(204, 130, '② 가까이 함', { size: 13 })); };

// ── 그래프. 선 위의 점은 원고 수치 그대로
const gline = (G, x, y, c, dash = '') => line(G.X(0), G.Y(0), G.X(x), G.Y(y), { c, w: 2.3, dash });
F.t2Line = () => { const G = graph({ w: 300, h: 150, xm: 6, ym: 0.3, xs: 1, ys: 0.05, yl: 0.1, xname: '전압(V)', yname: '전류(A)' }); return svg(300, 150, G.g + gline(G, 6, 0.3, RED) + dot(G.X(4), G.Y(0.2), 4, RED)); };
F.t2Two = () => { const G = graph({ w: 300, h: 150, xm: 6, ym: 0.6, xs: 1, ys: 0.1, yl: 0.2, xname: '전압(V)', yname: '전류(A)', r: 40 }); return svg(300, 150, G.g + gline(G, 6, 0.6, RED) + gline(G, 6, 0.2, BLUE, '7 4') + dot(G.X(6), G.Y(0.6), 3.5, RED) + dot(G.X(6), G.Y(0.2), 3.5, BLUE) + TS(G.X(6) + 7, G.Y(0.6) + 5, 'P', { fill: RED }) + TS(G.X(6) + 7, G.Y(0.2) + 5, 'Q', { fill: BLUE })); };
F.t2Swap = () => { const G = graph({ w: 300, h: 150, xm: 0.6, ym: 12, xs: 0.1, ys: 2, yl: 4, xname: '전류(A)', yname: '전압(V)' }); return svg(300, 150, G.g + gline(G, 0.55, 11, RED) + dot(G.X(0.3), G.Y(6), 4, RED)); };
const three = (w, h, ym, list) => { const G = graph({ w, h, xm: 6, ym, xs: 1, ys: 1, yl: 99, xname: '전압(V)', yname: '전류', l: 30, r: 26 }); return svg(w, h, G.g + list.map(([n, k, c, dash]) => gline(G, 5.6, 5.6 * k, c, dash) + TS(G.X(5.6) + 5, G.Y(5.6 * k) + 5, n, { size: 15, fill: c })).join('')); };
F.n2Graph = () => three(300, 218, 6, [['A', 1, RED], ['B', 0.6, BLUE, '8 4'], ['C', 0.3, GRN, '2 4']]);
F.e8Graph = () => three(260, 210, 6, [['A', 1, RED], ['B', 0.55, BLUE, '8 4'], ['C', 0.28, GRN, '2 4']]);
F.d2Graph = () => { const G = graph({ w: 300, h: 228, xm: 6, ym: 0.6, xs: 1, ys: 0.1, xname: '전압(V)', yname: '전류(A)', r: 34 }); return svg(300, 228, G.g + gline(G, 6, 0.6, RED) + gline(G, 6, 0.2, BLUE, '8 4') + dot(G.X(3), G.Y(0.3), 4, RED) + dot(G.X(3), G.Y(0.1), 4, BLUE) + TS(G.X(6) + 6, G.Y(0.6) + 5, 'A', { fill: RED }) + TS(G.X(6) + 6, G.Y(0.2) + 5, 'B', { fill: BLUE })); };
F.x2Graph = () => { const G = graph({ w: 300, h: 160, xm: 6, ym: 0.6, xs: 1, ys: 0.1, yl: 0.1, xname: '전압(V)', yname: '전류(A)', r: 30, size: 13, b: 32, t: 20 }); return svg(300, 160, G.g + gline(G, 6, 0.6, RED) + gline(G, 6, 0.2, BLUE, '8 4') + dot(G.X(3), G.Y(0.3), 3.5, RED) + dot(G.X(3), G.Y(0.1), 3.5, BLUE) + TS(G.X(6) + 6, G.Y(0.6) + 5, 'A', { fill: RED }) + TS(G.X(6) + 6, G.Y(0.2) + 5, 'B', { fill: BLUE })); };

// ── 회로
const loop = (x1, y1, x2, y2) => wire([[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]]);
const sign = (x, y, p = true) => T(x, y, p ? '+' : '−', { size: 15, w: 800, fill: p ? RED : BLUE });
F.n2Circuits = () => { let o = '';
  const cases = [['(가)', 'p', 'p', false], ['(나)', 's', 's', false], ['(다)', 'p', 's', false], ['(라)', 's', 'p', false], ['(마)', 's', 'p', true]];
  cases.forEach(([name, a, v, rev], i) => { const x = (i % 3) * 100 + (i > 2 ? 50 : 0), y = i > 2 ? 104 : 0, X = k => x + k, Y = k => y + k;
    o += TS(X(3), Y(14), name, { size: 14 }) + loop(X(18), Y(28), X(88), Y(70)) + cell(X(53), Y(28), -1) + lampSym(X(56), Y(70), 9);
    o += sign(X(40), Y(18)) + sign(X(67), Y(18), false);
    if (a === 's') { o += meter(X(18), Y(49), 'A', 9.5) + sign(X(6), Y(40), !rev) + sign(X(6), Y(68), rev); }
    else { o += wire([[X(38), Y(70)], [X(38), Y(48)], [X(74), Y(48)], [X(74), Y(70)]]) + dot(X(38), Y(70), 2.6) + dot(X(74), Y(70), 2.6) + meter(X(56), Y(48), 'A', 9.5) + sign(X(40), Y(44)) + sign(X(72), Y(44), false); }
    if (v === 's') { o += meter(X(88), Y(49), 'V', 9.5) + sign(X(98), Y(66)) + sign(X(98), Y(38), false); }
    else { o += wire([[X(38), Y(70)], [X(38), Y(91)], [X(74), Y(91)], [X(74), Y(70)]]) + dot(X(38), Y(70), 2.6) + dot(X(74), Y(70), 2.6) + meter(X(56), Y(91), 'V', 9.5) + sign(X(30), Y(90)) + sign(X(83), Y(90), false); }
  });
  return svg(308, 210, o); };

F.n2Wire = () => { let o = rect(20, 62, 260, 46, '#f6dcc0', 'rx="6" stroke="#a5683a" stroke-width="1.4"'); for (let i = 0; i < 6; i++) { const x = 44 + i * 40; o += electron(x, 85 + (i % 2 ? 9 : -9), 8) + arrow(x + 10, 85 + (i % 2 ? 9 : -9), x + 30, 85 + (i % 2 ? 9 : -9), { c: ELE, w: 1.8, hl: 7 }); }
  o += arrow(110, 38, 190, 38, { w: 2.6 }) + T(202, 44, '㉠', { size: 17 }) + arrow(190, 134, 110, 134, { w: 2.6 }) + T(98, 140, '㉡', { size: 17 }) + T(150, 160, '⊖ : 전자', { size: 16 });
  return svg(300, 165, o); };
F.n2Pipe = () => fit(300, 165, 'water-model');
F.n2Amp = () => { let o = meterDial('ammeter', 0, 0, 240, 116, { frac: 32 / 50, labels: ['0', '10', '20', '30', '40', '50'], unit: 'mA' }); return svg(240, 132, o + T(120, 128, '(−)단자: 500 mA', { size: 13 })); };
F.n2Volt = () => { let o = meterDial('voltmeter', 0, 0, 240, 116, { frac: 0.6, labels: ['0', '3', '6', '9', '12', '15'], minor: 30, unit: 'V' }); return svg(240, 132, o + T(120, 128, '(−)단자: 15 V', { size: 13 })); };
F.e6Volt = () => svg(240, 164, meterDial('voltmeter', 0, 4, 240, 136, { frac: 0.6, labels: ['0', '0.5', '1', '1.5', '2', '2.5', '3'], minor: 30, unit: 'V' }) + T(120, 158, '(−)단자: 3 V', { size: 13 }));
F.n2Things = () => fit(300, 165, 'materials', s => [['copper', '구리선', -1], ['rubber', '고무', 1], ['aluminium', '알루미늄', -1], ['nail', '철못', 1], ['glass', '유리', -1], ['plastic', '플라스틱', 1], ['wood', '나무', -1]].map(([a, t, d]) => { const p = s.at(a); const y = d > 0 ? 40 : 136; return line(p[0], y + (d > 0 ? 6 : -16), p[0], p[1] + (d > 0 ? -12 : 14), { w: 0.9, c: C.soft }) + T(p[0], y, t, { size: 15 }); }).join(''));
F.n2Cable = () => fit(240, 132, 'cable-cut', s => { const c = s.at('copper'), r = s.at('rubber'); return lead(214, 20, c[0], c[1], '구리', { size: 14 }) + lead(70, 14, r[0], r[1] + 6, '고무', { anchor: 'end', size: 14 }); });
F.n2Fold = () => { const coil = (x1, x2, y) => { const n = Math.round((x2 - x1) / 8); return path(Array.from({ length: n + 1 }, (_, i) => [x1 + (x2 - x1) * i / n, y + (i === 0 || i === n ? 0 : i % 2 ? -5 : 5)]), { c: '#8a8f98', w: 2 }); };
  let o = TS(8, 22, '접기 전', { size: 15.5 }) + coil(30, 270, 48) + dot(30, 48, 4) + dot(270, 48, 4) + arrow(30, 68, 270, 68, { both: true, w: 1.2 }) + rect(130, 60, 40, 16, '#fff') + T(150, 73, 'L', { size: 16 });
  o += TS(8, 102, '반으로 접어 두 겹', { size: 15.5 }) + coil(30, 150, 122) + coil(30, 150, 136) + line(150, 122, 150, 136, { c: '#8a8f98', w: 2 }) + dot(30, 122, 4) + dot(30, 136, 4) + dot(150, 129, 4) + arrow(30, 154, 150, 154, { both: true, w: 1.2 }) + rect(70, 146, 40, 16, '#fff') + T(90, 160, 'L/2', { size: 16 });
  return svg(300, 165, o); };
F.d2Meters = () => { let o = meterDial('ammeter', 0, 0, 149, 108, { frac: 0.5, labels: ['0', '10', '20', '30', '40', '50'], unit: 'mA', size: 11.5 }) + meterDial('voltmeter', 151, 0, 149, 108, { frac: 1 / 3, labels: ['0', '3', '6', '9', '12', '15'], minor: 30, unit: 'V', size: 11.5 });
  o += T(74, 120, '(−)단자 500 mA', { size: 12 }) + T(226, 120, '(−)단자 15 V', { size: 12 });
  o += wire([[60, 134], [240, 134], [240, 152], [60, 152], [60, 134]]) + cell(100, 134, -1) + meter(196, 134, 'A', 9) + res(150, 152) + wire([[112, 152], [112, 166], [188, 166], [188, 152]]) + meter(150, 166, 'V', 8) + dot(112, 152, 2.4) + dot(188, 152, 2.4) + TE(106, 169, '니크롬선', { size: 11.5 });
  return svg(300, 176, o); };
F.d2TwoBulbs = () => { let o = loop(40, 34, 260, 126) + cell(100, 34, -1) + sw(196, 34, false) + lampSym(100, 126) + lampSym(200, 126);
  o += T(196, 16, '스위치') + T(100, 16, '전지') + T(100, 154, '전구 ㉠') + T(200, 154, '전구 ㉡'); return svg(300, 172, o); };
F.d2Long = () => { let o = ''; [[18, 140, '짧은 도선'], [96, 264, '긴 도선']].forEach(([y, w, name]) => { o += TS(18, y + 4, name) + rect(18, y + 12, w, 46, '#f6dcc0', 'rx="6" stroke="#a5683a" stroke-width="1.4"');
    for (let x = 38; x < 18 + w - 10; x += 34) for (const yy of [y + 24, y + 46]) o += circle(x, yy, 6.5, { fill: '#c9c4ba', c: '#6b6150', sw: 1 });
    for (let x = 48; x < 18 + w - 24; x += 68) o += electron(x, y + 35, 5.5) + arrow(x + 7, y + 35, x + 26, y + 35, { c: ELE, w: 1.6, hl: 6 }); });
  o += circle(196, 30, 6.5, { fill: '#c9c4ba', c: '#6b6150', sw: 1 }) + TS(208, 35, '원자', { size: 13 }) + electron(196, 52, 5.5) + TS(208, 57, '전자', { size: 13 });
  return svg(300, 172, o); };
F.d2Phone = () => fit(240, 138, 'phone-touch', s => { const a = s.at('phoneL'), b = s.at('phoneR'); return T(a[0], 124, '손가락', { size: 13 }) + T(b[0], 124, '마른 나무젓가락', { size: 13 }); });
F.d2Tester = () => fit(300, 140, 'tester', s => { const g = s.at('gap'); let o = tagBox(g[0], g[1] - 16, '㉮', { size: 14 });
  [['copper', '구리선'], ['aluminium', '알루미늄'], ['lead', '연필심'], ['rubber', '고무줄'], ['glass', '유리'], ['plastic', '플라스틱']].forEach(([a, t]) => { const p = s.at(a); o += halo(p[0], ['알루미늄', '고무줄', '플라스틱'].includes(t) ? 138 : 122, t, { size: 14 }); }); return o; }, { h: 128 });

F.t3Series = () => { let o = loop(50, 30, 250, 84) + cell(150, 30, -1) + res(105, 84) + res(195, 84) + chev(250, 58, 0, -1) + T(105, 108, '10 Ω') + T(195, 108, '20 Ω') + T(150, 13, '전압 ?') + TS(258, 62, '0.2 A', { fill: CUR }); return svg(300, 115, o); };
const para = (v, a, b, x1, x2, ys = [28, 60, 92]) => loop(x1, ys[0], x2, ys[1]) + wire([[x1 + 26, ys[1]], [x1 + 26, ys[2]], [x2 - 26, ys[2]], [x2 - 26, ys[1]]]) + dot(x1 + 26, ys[1]) + dot(x2 - 26, ys[1]) + cell(x1 + 34, ys[0], -1) + res((x1 + x2) / 2, ys[1]) + res((x1 + x2) / 2, ys[2]) + T(x1 + 34, ys[0] - 17, v) + T((x1 + x2) / 2, ys[1] - 12, a, { size: 13 }) + T((x1 + x2) / 2, ys[2] + 20, b, { size: 13 });
F.t3Para = () => svg(300, 115, para('6 V', '20 Ω', '30 Ω', 70, 230, [28, 58, 90]));
F.e11Para = () => svg(240, 146, para('12 V', '30 Ω', '60 Ω', 30, 210, [36, 76, 116]));
F.t3Amps = () => { let o = loop(40, 20, 260, 58) + wire([[100, 58], [100, 90], [220, 90], [220, 58]]) + dot(100, 58) + dot(220, 58) + cell(150, 20, -1) + meter(40, 39, 'A', 10) + lampSym(182, 58, 9) + lampSym(182, 90, 9) + meter(132, 58, 'A', 10) + meter(132, 90, 'A', 10);
  o += TS(32, 76, '㉠ 600 mA', { size: 13 }) + T(148, 43, '㉡ 200 mA', { size: 13 }) + T(132, 113, '㉢', { size: 15 }); return svg(300, 115, o); };
F.t3Kettle = () => fit(300, 82, 'kettle');

F.n3Circuits = () => { let o = '';
  const at = [[2, 4], [102, 4], [202, 4], [52, 96], [152, 96]];
  at.forEach(([x, y], i) => { const X = k => x + k, Y = k => y + k; o += TS(X(2), Y(13), ['(가)', '(나)', '(다)', '(라)', '(마)'][i], { size: 14 });
    if (i === 0) o += loop(X(14), Y(24), X(84), Y(68)) + cell(X(49), Y(24), -1) + lampSym(X(33), Y(68), 9) + lampSym(X(65), Y(68), 9);
    if (i === 1) o += loop(X(14), Y(24), X(84), Y(68)) + cell(X(49), Y(24), -1) + lampSym(X(14), Y(47), 9) + lampSym(X(84), Y(47), 9);
    if (i === 2) o += loop(X(14), Y(24), X(84), Y(50)) + wire([[X(26), Y(50)], [X(26), Y(76)], [X(72), Y(76)], [X(72), Y(50)]]) + dot(X(26), Y(50), 2.6) + dot(X(72), Y(50), 2.6) + cell(X(49), Y(24), -1) + lampSym(X(49), Y(50), 9) + lampSym(X(49), Y(76), 9);
    if (i === 3) o += wire([[X(14), Y(24)], [X(84), Y(24)], [X(84), Y(50)], [X(52), Y(50)], [X(52), Y(72)], [X(14), Y(72)], [X(14), Y(24)]]) + cell(X(49), Y(24), -1) + lampSym(X(68), Y(50), 9) + lampSym(X(33), Y(72), 9);
    if (i === 4) o += loop(X(14), Y(24), X(84), Y(72)) + cell(X(14), Y(48), 1, true) + lampSym(X(49), Y(24), 9) + lampSym(X(84), Y(48), 9);
  });
  return svg(300, 186, o); };
F.n3Points = () => { let o = loop(40, 34, 260, 108) + cell(70, 34, -1) + lampSym(110, 108) + lampSym(206, 108) + dot(40, 76, 4.5) + dot(158, 108, 4.5) + dot(260, 76, 4.5);
  o += TS(48, 81, 'A') + T(158, 134, 'B') + TE(252, 81, 'C') + sign(56, 22) + sign(86, 22, false); return svg(300, 150, o); };
F.n3Switch = () => { let o = loop(50, 20, 200, 62) + wire([[82, 62], [82, 96], [170, 96], [170, 62]]) + dot(82, 62) + dot(170, 62) + cell(125, 20, -1) + lampSym(108, 62, 10) + sw(144, 62, true) + lampSym(126, 96, 10);
  o += T(108, 47, 'A', { size: 13 }) + T(144, 47, 'S', { size: 13 }) + T(126, 117, 'B', { size: 13 }); return svg(240, 120, o); };
F.n3Volts = () => { let o = loop(40, 30, 260, 78) + cell(150, 30, -1) + res(100, 78) + res(200, 78);
  for (const [x, n] of [[100, '㉠ 2 V'], [200, '㉡']]) o += wire([[x - 34, 78], [x - 34, 112], [x + 34, 112], [x + 34, 78]]) + dot(x - 34, 78) + dot(x + 34, 78) + meter(x, 112, 'V') + T(x, 142, n);
  return svg(300, 150, o + T(150, 13, '6 V')); };
F.n3Bright = () => { let o = '';
  [['(가)', 0], ['(나)', 100], ['(다)', 200]].forEach(([n, x], i) => { const X = k => x + k; o += T(X(50), 148, n) + loop(X(14), 28, X(86), i === 2 ? 74 : 92) + cell(X(50), 28, -1);
    if (i === 0) o += lampSym(X(50), 92); if (i === 1) o += lampSym(X(33), 92, 11) + lampSym(X(68), 92, 11);
    if (i === 2) o += wire([[X(26), 74], [X(26), 112], [X(74), 112], [X(74), 74]]) + dot(X(26), 74) + dot(X(74), 74) + lampSym(X(50), 74, 11) + lampSym(X(50), 112, 11); });
  return svg(300, 160, o); };
F.n3Tap = () => fit(240, 120, 'multitap');
F.n3Appl = () => { let o = ''; [['fan', '선풍기'], ['washer', '세탁기'], ['iron', '전기다리미'], ['bulbs-home', '전구'], ['speaker', '스피커'], ['heater', '전기난로']].forEach(([n, t], i) => { const x = (i % 3) * 100, y = Math.floor(i / 3) * 76;
  if (n === 'bulbs-home') o += `<svg x="${x + 18}" y="${y + 2}" width="64" height="56" viewBox="${x + 18} ${y + 2} 64 56">${pic(n, x + 18, y + 2, 128, 56).g}</svg>`; else o += pic(n, x + 12, y + 2, 76, 56).g;
  o += T(x + 50, y + 72, t, { size: 13 }); }); return svg(300, 152, o).replace('viewBox="0 0 300 152"', 'viewBox="0 0 300 152"'); };
F.n3Home = () => { let o = wire([[30, 24], [270, 24]]) + wire([[30, 126], [270, 126]]) + wire([[110, 24], [110, 126]]) + wire([[214, 24], [214, 126]]) + dot(110, 24) + dot(110, 126) + dot(214, 24) + dot(214, 126);
  o += sw(110, 54, true, true) + lampSym(110, 96, 13) + box(196, 56, 36, 40, { rx: 6, sw: 1.8 }) + circle(214, 68, 4, { fill: INK }) + circle(214, 84, 4, { fill: INK });
  o += TE(96, 59, '스위치') + TE(92, 101, '전등') + TS(238, 81, '콘센트') + TS(4, 80, '집으로', { size: 13 }) + TS(4, 96, '오는 전선', { size: 13 }) + line(30, 24, 30, 126, { dash: '4 4', w: 1 });
  return svg(300, 150, o); };
F.d3Para = () => { let o = wire([[40, 30], [260, 30], [260, 80], [40, 80], [40, 30]]) + wire([[40, 80], [40, 190], [260, 190], [260, 80]]) + wire([[40, 135], [260, 135]]) + dot(40, 80) + dot(260, 80) + dot(40, 135) + dot(260, 135) + cell(150, 30, -1);
  [['A', 80], ['B', 135], ['C', 190]].forEach(([n, y]) => { o += lampSym(150, y, 13) + T(178, y - 8, n, { size: 15 }); }); o += T(150, 12, '전지'); return svg(300, 222, o); };
F.d3Unknown = () => { let o = loop(40, 36, 260, 118) + wire([[40, 118], [40, 186], [260, 186], [260, 118]]) + dot(40, 118) + dot(260, 118) + cell(150, 36, -1) + meter(40, 76, 'A') + meter(100, 118, 'A') + res(190, 118) + res(150, 186);
  o += T(150, 18, '전지') + TS(56, 81, 'A₁ 450 mA') + T(108, 98, 'A₂ 300 mA') + T(190, 142, '10 Ω') + T(150, 210, 'R', { size: 16 }); return svg(300, 222, o); };
F.d3Lamps = () => fit(240, 178, 'bulbs-home', s => { const a = s.at('incandescent'), b = s.at('led'); return T(a[0], 170, '백열전구') + T(b[0], 170, 'LED 전구'); }, { h: 156 });
F.d3Deco = () => fit(300, 140, 'deco-string', s => { const b = s.at('broken'); return arrow(b[0], 120, b[0], b[1] + 14, { w: 1.6 }) + T(b[0], 135, '끊어진 전구', { size: 16 }); });
F.e5Circuit = () => svg(240, 178, loop(40, 36, 200, 134) + cell(120, 36, -1) + lampSym(120, 134) + sign(100, 22) + sign(140, 22, false) + T(120, 168, '전구', { size: 14 }) + TS(150, 22, '전지', { size: 13 }));
F.e10Series = () => svg(240, 146, loop(36, 30, 204, 100) + cell(120, 30, -1) + lampSym(86, 100) + lampSym(154, 100) + T(86, 128, 'A') + T(154, 128, 'B') + T(120, 12, '전지', { size: 13 }));
F.x3Switch = () => { let o = wire([[24, 26], [280, 26], [280, 58], [70, 58]]) + wire([[24, 26], [24, 140], [70, 140]]) + wire([[70, 58], [70, 140]]) + wire([[280, 58], [280, 140]]) + cell(150, 26, -1) + meter(24, 84, 'A', 11);
  [1, 2, 3].forEach((n, i) => { const y = 58 + i * 41; o += wire([[70, y], [280, y]]) + sw(126, y, false) + res(216, y) + T(126, y - 14, `S${'₁₂₃'[i]}`, { size: 13 }); if (i < 2) o += dot(70, y) + dot(280, y); });
  return svg(300, 160, o + T(150, 12, '6 V', { size: 13 })); };

// ── 전류와 자기
F.t4Compass = () => svg(300, 80, wireSec(106, 40, true, 13) + compass(196, 40, 22, 0).replace(/<path[^>]*\/>/g, '') + T(196, 47, '?', { size: 19, w: 800 }) + TE(84, 45, '도선') + TS(226, 45, '나침반'));
const nsRow = (l, r) => pole(58, 14, 44, 54, l) + pole(198, 14, 44, 54, r);
F.t4Force = () => svg(300, 82, nsRow('N', 'S') + wireSec(150, 41, true, 12));
F.t4Rev = () => svg(300, 82, nsRow('N', 'S') + wireSec(150, 41, false, 12));
F.n4Force1 = () => svg(300, 150, pole(30, 30, 56, 90, 'N') + pole(214, 30, 56, 90, 'S') + wireSec(150, 75, false, 14));
F.t4Vert = () => svg(300, 82, pole(110, 2, 80, 22, 'S') + pole(110, 58, 80, 22, 'N') + wireSec(150, 41, true, 11));
F.e16Force = () => svg(220, 134, pole(60, 6, 100, 32, 'N') + pole(60, 96, 100, 32, 'S') + wireSec(110, 67, true, 13));
F.e15Wire = () => svg(230, 178, circle(115, 89, 40, { fill: 'none', c: '#9a8f7a', dash: '4 4', sw: 1.2 }) + circle(115, 89, 80, { fill: 'none', c: '#9a8f7a', dash: '4 4', sw: 1.2 }) + wireSec(115, 89, true, 14) + T(115, 119, '도선', { size: 13 }) + dot(155, 89, 4.5) + TS(162, 94, 'P', { size: 16 }) + dot(35, 89, 4.5) + TE(27, 94, 'Q', { size: 16 }));
F.t4Coil = () => { let o = rect(96, 20, 108, 42, '#f4ecd8', 'stroke="#a89a7a"'); for (let i = 0; i < 5; i++) { const x = 108 + i * 21; o += line(x + 4, 16, x - 4, 66, { c: '#b9682f', w: 4.5 }) + chev(x - 0.3, 39, 0.16, -0.99, CUR, 11); } return svg(300, 82, o + T(76, 46, 'A', { size: 17 }) + T(224, 46, 'B', { size: 17 })); };
F.t4Under = () => svg(300, 82, line(150, 6, 150, 78, { c: '#b9682f', w: 5 }) + compass(150, 46, 17, 0).replace('', '') + line(150, 28, 150, 64, { c: '#b9682f', w: 3, dash: '5 4' }) + arrow(132, 40, 132, 8, { c: CUR, w: 2.6 }) + TE(124, 26, '전류', { fill: CUR }) + TS(178, 50, '나침반은 도선 아래', { size: 13.5 }) + T(36, 20, '↑ 북', { size: 14 }));
F.n4Bar = () => svg(300, 150, pole(74, 86, 76, 34, 'S') + pole(150, 86, 76, 34, 'N') + circle(150, 44, 15, { fill: '#fffdf6' }) + T(150, 50, 'P', { size: 16 }));
F.n4Round = () => { let o = wireSec(120, 84, false, 14) + circle(120, 84, 54, { fill: 'none', c: '#9a8f7a', dash: '4 4', sw: 1.2 });
  [['A', 120, 30, 120, 18], ['B', 174, 84, 190, 89], ['C', 120, 138, 120, 160], ['D', 66, 84, 50, 89]].forEach(([n, x, y, tx, ty]) => { o += dot(x, y, 4.5) + T(tx, ty, n, { size: 16 }); }); return svg(240, 168, o); };
F.n4Coil = () => { let o = rect(80, 40, 130, 46, '#f4ecd8', 'stroke="#a89a7a"'); for (let i = 0; i < 6; i++) { const x = 92 + i * 21; o += line(x - 4, 35, x + 4, 91, { c: '#b9682f', w: 4.5 }); }
  o += wire([[88, 91], [88, 122], [124, 122]]) + wire([[201, 91], [201, 122], [164, 122]]) + box(124, 108, 40, 28, { rx: 4 }) + T(144, 128, '전원', { size: 16 }) + sign(114, 116) + sign(175, 116, false) + tagBox(236, 63, 'N극', { size: 16, c: RED, fill: RED }); return svg(300, 150, o); };
F.n4Clips = () => fit(300, 150, 'electromagnet');
F.n4Field = () => { let o = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { const x = 34 + j * 43, y = 24 + i * 40; if (j === 2) continue; o += line(x - 7, y - 7, x + 7, y + 7, { c: FLD, w: 1.8 }) + line(x - 7, y + 7, x + 7, y - 7, { c: FLD, w: 1.8 }); }
  o += line(120, 8, 120, 160, { c: '#b9682f', w: 6 }) + arrow(132, 112, 132, 66, { c: CUR, w: 2.8 }) + TS(138, 94, '전류', { size: 13.5, fill: CUR }); return svg(240, 168, o); };
F.n4Swing = () => fit(300, 150, 'swing-on', s => { const N = s.at('N'), S = s.at('S'), r = s.at('rest'), w = s.at('wireFront'), bp = s.at('batPlus'), bm = s.at('batMinus'); return halo(N[0] - 8, N[1] + 3, 'N', { size: 15, fill: RED }) + halo(S[0] - 8, S[1] + 6, 'S', { size: 15, fill: BLUE }) + halo(bp[0] - 4, bp[1] + 22, '(+)', { size: 15, fill: RED }) + halo(bm[0] + 6, bm[1] + 22, '(−)', { size: 15, fill: BLUE }) + arrow(w[0] + 12, w[1], w[0] + 48, w[1], { c: INK, w: 2.4 }) + TS(w[0] + 52, w[1] + 5, '밀려남', { size: 16 }); });
F.n4Angles = () => { let o = pole(24, 26, 40, 68, 'N') + pole(236, 26, 40, 68, 'S') + arrow(72, 16, 228, 16, { c: FLD, w: 1.8 }) + TS(232, 20, '자기장', { size: 15.5, fill: FLD });
  o += wireSec(100, 60, true, 10) + T(100, 112, '(가)', { size: 16 }) + line(128, 60, 170, 60, { c: '#b9682f', w: 5 }) + T(149, 112, '(나)', { size: 16 }) + line(198, 32, 198, 90, { c: '#b9682f', w: 5 }) + T(198, 112, '(다)', { size: 16 });
  return svg(300, 126, o); };
F.n4Fan = () => fit(300, 150, 'fan-motor', s => { const m = s.at('motor'); return lead(96, 34, m[0], m[1], '전동기', { anchor: 'end', size: 16 }); });
F.n4Motor = () => svg(300, 150, motorSec(300, 150, { left: false, right: true, labels: ['㉠', '㉡'] }));
const swingQ = (vh, extra) => fit(300, vh, 'swing-on', s => { const N = s.at('N'), S = s.at('S'), bp = s.at('batPlus'), bm = s.at('batMinus'); return halo(N[0] - 8, N[1] + 3, 'N', { size: 15, fill: RED }) + halo(S[0] - 8, S[1] + 6, 'S', { size: 15, fill: BLUE }) + halo(bp[0] - 4, bp[1] + 22, '(+)', { size: 15, fill: RED }) + halo(bm[0] + 6, bm[1] + 22, '(−)', { size: 15, fill: BLUE }) + extra(s); });
F.d4Swing = () => swingQ(165, s => { const w = s.at('wireFront'); return halo(w[0] + 30, w[1] + 4, '㉠', { size: 17 }) + halo(s.at('rest')[0] - 66, w[1] + 4, '㉡', { size: 17 }); });
F.d4Coils = () => { let o = ''; [[46, 'A', 1], [170, 'B', 0]].forEach(([x, n, left]) => { o += rect(x, 46, 84, 50, '#f4ecd8', 'stroke="#a89a7a"'); for (let i = 0; i < 4; i++) { const xx = x + 12 + i * 20; o += line(xx - 4, 40, xx + 4, 102, { c: '#b9682f', w: 4.5 }) + chev(xx + 0.3, 73, 0.13, 0.99, CUR, 11); } o += tagBox(left ? x + 82 : x + 2, 122, n, { size: 15 }) + line(left ? x + 82 : x + 2, 110, left ? x + 82 : x + 2, 98, { w: 0.9 }); });
  return svg(300, 180, o + TS(8, 24, '화살표: 코일 앞면의 전류', { size: 13, fill: CUR })); };
F.d4Setup = () => fit(300, 184, 'swing-off', s => { const N = s.at('N'), S = s.at('S'), w = s.at('wireFront'), b = s.at('battery'); return halo(N[0] - 8, N[1] + 3, 'N', { size: 15, fill: RED }) + halo(S[0] - 8, S[1] + 6, 'S', { size: 15, fill: BLUE }) + lead(226, 34, w[0] + 3, w[1], '도선', { anchor: 'start' }) + TE(296, 177, '가변 전원·전류계', { size: 13 }) + line(250, 164, b[0] + 10, b[1] + 12, { w: 0.9 }); });
F.d4MotorV = () => { let o = pole(28, 40, 46, 86, 'N') + pole(226, 40, 46, 86, 'S') + line(150, 45, 150, 68, { c: '#b9682f', w: 3 }) + line(150, 98, 150, 121, { c: '#b9682f', w: 3 }) + curve('M146 69A14 14 0 0 0 146 97', { c: '#a8862f', w: 6 }) + curve('M154 69A14 14 0 0 1 154 97', { c: '#a8862f', w: 6 });
  o += wireSec(150, 32, true, 13) + wireSec(150, 134, false, 13) + TS(170, 37, '위 변', { size: 13 }) + TS(170, 139, '아래 변', { size: 13 }) + lead(200, 88, 156, 84, '정류자', { anchor: 'start', size: 13 }); return svg(300, 165, o); };
F.e17Comm = () => svg(300, 165, motorSec(300, 165, { left: false, right: true }) + lead(188, 140, 160, 92, '정류자', { size: 15 }));
F.e18Wire = () => svg(300, 132, wire([[60, 34], [240, 34], [240, 100], [60, 100], [60, 34]]) + cell(150, 34, -1) + meter(60, 67, 'A', 12) + res(150, 100) + T(150, 16, '6 V', { size: 15 }) + T(150, 122, '니크롬선', { size: 15 }) + TS(80, 72, '150 mA', { size: 17 }));
F.d4Comm = () => { const a = pic('motor', 0, 4, 146, 120), b = pic('motor-rings', 154, 4, 146, 120); return svg(300, 165, a.g + b.g + T(74, 146, '정류자 있음') + T(226, 146, '정류자 없음') + line(150, 14, 150, 156, { c: '#c9bda0' })); };
F.d4Rot = () => svg(300, 165, motorSec(300, 165, { left: false, right: true, rot: true }) + T(150, 156, '→ 시계 반대 방향으로 돈다', { size: 13 }));
F.d4Crane = () => fit(300, 165, 'crane');
F.x4Motor = () => { let o = ''; [[0, '(가)', ['㉠', '㉡'], false, true], [152, '(나) 반 바퀴 돈 뒤', ['㉡', '㉠'], null, null]].forEach(([x, t, labels, l, r]) => {
    const cx = x + 74, cy = 66; o += pole(x + 4, 40, 28, 52, 'N') + pole(x + 116, 40, 28, 52, 'S') + line(cx - 24, cy, cx + 24, cy, { c: '#b9682f', w: 3 }) + circle(cx, cy, 8, { fill: '#e8c465' });
    if (l === null) o += circle(cx - 30, cy, 11, { dash: '4 3' }) + T(cx - 30, cy + 5, '?', { size: 14 }) + circle(cx + 30, cy, 11, { dash: '4 3' }) + T(cx + 30, cy + 5, '?', { size: 14 });
    else o += wireSec(cx - 30, cy, l, 11) + wireSec(cx + 30, cy, r, 11);
    o += T(cx - 30, cy - 18, labels[0], { size: 15 }) + T(cx + 30, cy - 18, labels[1], { size: 15 }) + T(cx, 130, t, { size: 13.5 }); });
  return svg(300, 160, o + line(150, 14, 150, 140, { c: '#c9bda0' })); };

// ── 평가·도전
F.e2Balls = () => { const p = pic('pith-repel', 2, 24, 144, 93), q = pic('pith-attract', 154, 24, 144, 93);
  const a = p.at('a'), b = p.at('b'), c = q.at('a'), d = q.at('b');
  return svg(300, 140, panel(1, 1, 147, 137) + panel(152, 1, 147, 137) + p.g + q.g + charge(a[0], a[1], -1, 6) + T(a[0], 129, 'A') + T(b[0], 129, 'B') + T(c[0], 129, 'B') + T(d[0], 129, 'C') + T(74, 18, '① A와 B', { size: 12.5 }) + T(225, 18, '② B와 C', { size: 12.5 })); };
F.e4Scope = () => fit(240, 164, 'scope-finger-open', s => { const pl = s.at('plate'), u = s.at('plateR')[0] - s.at('plateL')[0]; let o = charges([-0.1, 0.15, 0.4].map(k => [pl[0] + u * k, pl[1] - 7, -1]), 5.4);
  for (const [a, d] of [['tipL', -1], ['tipR', 1], ['leafL', -1], ['leafR', 1]]) { const q = s.at(a); o += charge(q[0] + 10 * d, q[1], -1, 5); } return o; });
F.e9Tools = () => fit(240, 146, 'tools', s => { const g = s.at('gloves'), p = s.at('pliers'), w = s.at('wire'); return T(g[0], 134, '고무장갑', { size: 13 }) + T(p[0], 134, '절연 펜치', { size: 13 }) + T(w[0], 134, '전선', { size: 13 }); });
F.e13Plug = () => fit(240, 146, 'unplug');
F.e14Coil = () => fit(240, 146, 'coil-closed', s => { const a = s.at('frontTop'), b = s.at('frontBottom'); let o = ''; for (const dx of [-24, 0, 24]) o += arrow(a[0] + dx, a[1] + 3, a[0] + dx, b[1] - 3, { c: CUR, w: 2.6 });
  return o + TS(2, 138, '← 서', { size: 13 }) + TE(238, 138, '동 →', { size: 13 }) + T(120, 144, '빨간 화살표: 앞면의 전류', { size: 11.5, fill: CUR }); }, { h: 130 });
F.e19Comb = () => fit(240, 146, 'comb-hair', s => { const c = s.at('comb'), h = s.at('hair'); return TS(c[0] + 52, c[1] + 6, '플라스틱 빗', { size: 13 }) + TE(h[0] - 36, h[1], '머리카락', { size: 13 }); });
F.e20Setup = () => fit(240, 164, 'swing-off', s => { const w = s.at('wireFront'); return lead(186, 26, w[0] + 3, w[1], '도선 그네', { anchor: 'start', size: 13 }) + TE(236, 158, '전원·전류계', { size: 13 }); });
F.x1Scope = () => fit(300, 160, 'scope-rod-open', s => { const pl = s.at('plate'), u = s.at('plateR')[0] - s.at('plateL')[0], t = s.at('rodTip'); let o = charges([-0.3, 0, 0.3].map(k => [pl[0] + u * k, pl[1] - 6, -1]), 5.4);
  for (const [a, d] of [['tipL', -1], ['tipR', 1], ['leafL', -1], ['leafR', 1]]) { const q = s.at(a); o += charge(q[0] + 9 * d, q[1], -1, 4.6); }
  const lx = s.at('plateL')[0] - 18; return o + TE(lx, pl[1] + 6, 'A, B, C를', { size: 14 }) + TE(lx, pl[1] + 24, '차례로 가까이', { size: 14 }); });
F.x5Pingpong = () => fit(300, 190, 'plates-ball', s => { const b = s.at('ball'), h = s.at('hook'), l = s.at('leftTop'), r = s.at('rightTop'), lm = s.at('left'), rm = s.at('right');
  let o = tagBox(l[0] - 22, l[1] + 6, '(+)', { size: 14, c: RED, fill: RED }) + tagBox(r[0] + 22, r[1] + 6, '(−)', { size: 14, c: BLUE, fill: BLUE }); const dx = (rm[0] - lm[0]) * 0.3;
  for (const d of [-1, 1]) o += circle(b[0] + d * dx, b[1] - 6, 9, { fill: 'none', c: '#6b6150', dash: '3 3' }) + line(h[0], h[1], b[0] + d * dx, b[1] - 15, { c: '#8a7f6a', w: 1, dash: '4 3' });
  return o; });
F.x6Oersted = () => { let o = line(150, 14, 150, 146, { c: '#b9682f', w: 6 }) + compass(150, 80, 30, 62) + arrow(128, 58, 128, 16, { c: CUR, w: 2.8 }) + TE(120, 36, '전류', { fill: CUR }) + TS(194, 84, '나침반', { size: 13.5 }) + TS(194, 102, '(도선 위)', { size: 13.5 }) + T(46, 30, '↑ 북', { size: 15 }) + T(46, 52, '동 →', { size: 14 }); return svg(300, 160, o); };
F.x8Speaker = () => fit(300, 222, 'speaker-cut', s => { const m = s.at('magnet'), c = s.at('coil'), k = s.at('cone'); return lead(70, 34, m[0], m[1], '자석', { anchor: 'end', size: 16 }) + lead(70, 118, c[0] - 2, c[1] + 4, '코일', { anchor: 'end', size: 16 }) + lead(232, 34, k[0], k[1], '진동판', { anchor: 'start', size: 16 }); });
