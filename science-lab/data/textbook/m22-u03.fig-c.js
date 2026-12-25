// 2-2 3단원 그림: 개념·탐구·고등·융합·지도
import { C, svg, INK, RED, BLUE, GRN, CUR, ELE, FLD, FRC, T, TS, TE, halo, line, path, curve, rect, box, dot, circle, head, arrow, chev, P, arcArrow, lead, charge, charges, electron, wireSec, pole, compass, wire, cell, lampSym, res, sw, meter, meterDial, graph, fit, pic, panel, tagBox } from './m22-u03.kit.js';

export const FIGC = {};
const F = FIGC;
const atom = (x, y, r = 46) => circle(x, y, r, { fill: 'none', c: '#9a8f7a', sw: 1.2, dash: '4 4' });

F.l1Atom = () => { let o = atom(150, 65, 50) + circle(150, 65, 19, { fill: '#f6c9c4', c: RED, sw: 1.8 }) + T(150, 71, '+3', { size: 17, w: 800, fill: RED });
  for (const d of [90, 210, 330]) { const p = P(150, 65, 50, d); o += electron(p[0], p[1], 9); }
  o += lead(56, 34, 134, 58, '원자핵', { anchor: 'end' }) + lead(56, 104, 107, 90, '전자', { anchor: 'end' });
  o += box(258, 30, 196, 70, { fill: '#faf6ea', c: '#c9bda0' }) + T(356, 56, '(+) 3개 + (−) 3개', { size: 15 }) + T(356, 84, '전기적으로 중성', { size: 17, w: 800, fill: GRN });
  return svg(480, 130, o); };

// 털가죽(갈색 띠)과 플라스틱 막대(파랑) 속의 전하
F.l1Rub = () => { const bar = (x, y, fill, name) => rect(x, y, 150, 24, fill, 'rx="12" stroke="#2a241c" stroke-width="1.2"') + TE(x - 6, y + 17, name, { size: 13 });
  const row = (x, y, list) => list.map((s, i) => charge(x + 13 + i * 17.6, y + 12, s, 7)).join('');
  let o = T(150, 17, '문지르기 전', { size: 14, w: 800 }) + T(372, 17, '문지른 뒤', { size: 14, w: 800 });
  o += bar(72, 34, '#d9b48a', '털가죽') + row(72, 34, [1, -1, 1, -1, 1, -1, 1, -1]) + bar(72, 86, '#bcd8f0', '플라스틱') + row(72, 86, [1, -1, 1, -1, 1, -1, 1, -1]);
  o += rect(302, 34, 150, 24, '#d9b48a', 'rx="12" stroke="#2a241c"') + row(302, 34, [1, -1, 1, -1, 1, 1, 1]) + rect(302, 86, 150, 24, '#bcd8f0', 'rx="12" stroke="#2a241c"') + row(302, 86, [1, -1, 1, -1, 1, -1, -1, -1]);
  o += arrow(236, 72, 290, 72, { w: 2.4 }) + arrow(440, 61, 440, 83, { c: ELE, w: 2.6 }) + TE(432, 76, '전자 이동', { size: 13, fill: ELE });
  return svg(480, 130, o); };

F.l1Force = () => { let o = ''; [['pith-repel', 0, [1, 1], '밀어내는 힘', 1], ['pith-repel', 162, [-1, -1], '밀어내는 힘', 1], ['pith-attract', 324, [1, -1], '끌어당기는 힘', -1]].forEach(([n, x, s, label, dir]) => {
    const p = pic(n, x + 4, 2, 148, 106), a = p.at('a'), b = p.at('b'); o += p.g;
    o += T(a[0], a[1] + 5, s[0] > 0 ? '+' : '−', { size: 18, w: 800, fill: s[0] > 0 ? RED : BLUE }) + T(b[0], b[1] + 5, s[1] > 0 ? '+' : '−', { size: 18, w: 800, fill: s[1] > 0 ? RED : BLUE });
    const y = a[1] + 22; o += dir > 0 ? arrow(a[0], y, a[0] - 30, y, { c: FRC, w: 2.6 }) + arrow(b[0], y, b[0] + 30, y, { c: FRC, w: 2.6 }) : arrow(a[0] - 34, y, a[0] - 8, y, { c: FRC, w: 2.6 }) + arrow(b[0] + 34, y, b[0] + 8, y, { c: FRC, w: 2.6 });
    o += T(x + 78, 125, label, { size: 14 });
  }); return svg(480, 130, o); };

F.l1Induce = () => { const p = pic('rod-induce', 4, 0, 472, 150), A = p.at('A'), B = p.at('B'), y = A[1], ch = p.at('charger');
  let o = p.g + charges([0, 1, 2].map(i => [ch[0] - 18 - i * 28, ch[1] - 4 - i * 5, -1]), 7);
  const L = B[0] - A[0];
  o += charges([[A[0] + 14, y, 1], [A[0] + 36, y, 1], [A[0] + 58, y, 1]]) + charges([[B[0] - 58, y, -1], [B[0] - 36, y, -1], [B[0] - 14, y, -1]]);
  o += arrow(A[0] + L * 0.35, y - 26, A[0] + L * 0.65, y - 26, { c: ELE, w: 2.6 }) + T(A[0] + L * 0.5, y - 34, '전자 이동', { size: 13, fill: ELE });
  o += T(ch[0] - 60, ch[1] + 40, '(−)대전체', { size: 13 }) + T(A[0] + 36, y + 30, '가까운 쪽 (+)', { size: 13, fill: RED }) + T(B[0] - 36, y + 30, '먼 쪽 (−)', { size: 13, fill: BLUE });
  return svg(480, 150, o); };

// 검전기 위에 전하 얹기: plate = 금속판 전하, leaf = 박 전하(0이면 없음)
const scope = (name, x, y, w, h, plate, leaf) => { const p = pic(name, x, y, w, h); let o = p.g; const pl = p.at('plate'), l = p.at('tipL'), r = p.at('tipR'), hl = p.at('leafL'), hr = p.at('leafR');
  const u = Math.abs(p.at('plateR')[0] - p.at('plateL')[0]);
  if (plate) o += charges([-0.32, 0, 0.32].map(k => [pl[0] + u * k, pl[1] - 7, plate]), 5.6);
  if (leaf) o += charges([[hl[0] - 11, hl[1], leaf], [l[0] - 11, l[1] - 2, leaf], [hr[0] + 11, hr[1], leaf], [r[0] + 11, r[1] - 2, leaf]], 5.6);
  return { g: o, p }; };

F.l1Scope = () => { let o = scope('scope-0', 30, 8, 130, 140, 0, 0).g + T(40, 22, '①', { size: 16, w: 800 }) + T(178, 140, '멀리 있을 때', { size: 13 });
  o += arrow(178, 80, 214, 80, { w: 2.6 });
  const s = scope('scope-rod-open', 232, 0, 150, 150, 1, -1), tip = s.p.at('rodTip'), rod = s.p.at('rod'); o += s.g;
  o += charges([0.12, 0.45, 0.78].map(k => [tip[0] + (rod[0] - tip[0]) * k, tip[1] + (rod[1] - tip[1]) * k, -1]), 5.6) + T(226, 22, '②', { size: 16, w: 800 }) + T(424, 118, '(−)대전체를', { size: 13 }) + T(424, 136, '가까이 할 때', { size: 13 });
  return svg(480, 150, o); };

F.l1ScopeSign = () => { let o = '';
  [[0, 'scope-rod-wide', -1, '(−)대전체 → 더 벌어짐'], [240, 'scope-rod-less', 1, '(+)대전체 → 오므라듦']].forEach(([x, n, q, label]) => {
    const s = scope(n, x + 34, 0, 150, 128, -1, -1), tip = s.p.at('rodTip'), rod = s.p.at('rod'); o += s.g + charges([0.12, 0.45, 0.78].map(k => [tip[0] + (rod[0] - tip[0]) * k, tip[1] + (rod[1] - tip[1]) * k, q]), 5.4) + T(x + 120, 145, label, { size: 13.5 });
  }); o += line(240, 12, 240, 146, { c: '#c9bda0' }); return svg(480, 150, o); };

F.l2Electrons = () => { let o = ''; const tube = y => rect(120, y, 300, 40, '#f6dcc0', 'rx="6" stroke="#a5683a" stroke-width="1.4"');
  o += tube(16) + tube(92) + TE(108, 41, '전지 연결 전', { size: 14 }) + TE(108, 117, '전지 연결 후', { size: 14 });
  const dirs = [30, 160, 270, 100, 215, 340, 75, 190];
  dirs.forEach((d, i) => { const x = 143 + i * 36, y = 36 + (i % 2 ? 7 : -7); const q = P(x, y, 19, d); o += arrow(x, y, q[0], q[1], { c: ELE, w: 1.6, hl: 6 }) + electron(x, y, 6); });
  for (let i = 0; i < 8; i++) { const x = 140 + i * 36, y = 112 + (i % 2 ? 7 : -7); o += arrow(x, y, x + 24, y, { c: ELE, w: 1.6, hl: 6 }) + electron(x, y, 6); }
  o += TS(424, 117, '(+)극 쪽', { size: 13, fill: RED }) + T(98, 143, '(−)극 쪽', { size: 13, fill: BLUE }) + arrow(150, 141, 390, 141, { c: ELE, w: 1.4, hl: 7 }) + rect(215, 133, 110, 16, '#fff') + T(270, 146, '전자의 이동', { size: 13, fill: ELE });
  return svg(480, 150, o); };

F.l2Direction = () => { let o = wire([[130, 38], [350, 38], [350, 116], [130, 116], [130, 38]]);
  o += cell(240, 38, -1) + lampSym(240, 116) + T(262, 26, '(−)', { size: 14, fill: BLUE }) + T(218, 26, '(+)', { size: 14, fill: RED });
  // 전류: (+)극(왼쪽) → 왼쪽 도선 아래로 → 전구 → 오른쪽 위로 → (−)극
  o += arrow(112, 56, 112, 98, { c: CUR, w: 2.8 }) + arrow(160, 132, 200, 132, { c: CUR, w: 2.8 }) + arrow(368, 98, 368, 56, { c: CUR, w: 2.8 }) + TE(102, 82, '전류', { size: 15, fill: CUR }) + TE(102, 100, '(+) → (−)', { size: 13, fill: CUR });
  o += arrow(150, 98, 150, 58, { c: ELE, w: 2.8, dash: '6 4' }) + arrow(330, 58, 330, 98, { c: ELE, w: 2.8, dash: '6 4' }) + TS(380, 82, '', {}) + TS(384, 82, '전자(점선)', { size: 15, fill: ELE }) + TS(384, 100, '(−) → (+)', { size: 13, fill: ELE });
  return svg(480, 150, o); };

F.l2Water = () => { const p = pic('water-model', 2, 6, 250, 134); let o = p.g;
  const lab = (a, t, dx, dy) => { const q = p.at(a); return line(q[0] + dx, q[1] + dy, q[0], q[1], { w: 0.9, c: C.soft }) + dot(q[0], q[1], 2) + halo(q[0] + dx, q[1] + dy + (dy > 0 ? 10 : -3), t, { size: 12.5 }); };
  o += lab('pump', '펌프', 6, 8) + lab('wheel', '물레방아', 34, -20) + lab('valve', '밸브', 30, -8) + lab('highLevel', '높이 차', -44, -2);
  o += wire([[316, 30], [440, 30], [440, 118], [316, 118], [316, 30]]) + cell(316, 74, -1, true) + sw(378, 30, true) + lampSym(440, 74) + chev(348, 30, 1, 0) + chev(408, 118, -1, 0);
  o += TE(304, 79, '전지', { size: 13 }) + T(378, 18, '스위치', { size: 13 }) + TS(454, 79, '전구', { size: 12.5 }) + T(378, 138, '전류', { size: 13, fill: CUR });
  o += arrow(246, 56, 274, 56, { both: true, w: 1.6 });
  o += T(240, 156, '펌프↔전지　물↔전류　수압↔전압　물레방아↔전구　밸브↔스위치', { size: 13 });
  return svg(480, 160, o); };

F.l2Connect = () => { let o = wire([[70, 40], [250, 40], [250, 112], [70, 112], [70, 40]]);
  o += cell(160, 40, -1) + meter(70, 76, 'A') + lampSym(186, 112, 12) + wire([[150, 112], [150, 146], [222, 146], [222, 112]]) + meter(186, 146, 'V') + dot(150, 112) + dot(222, 112);
  o += T(139, 28, '(+)', { size: 12.5, fill: RED }) + T(182, 28, '(−)', { size: 12.5, fill: BLUE }) + T(52, 62, '(+)', { size: 12.5, fill: RED }) + T(52, 100, '(−)', { size: 12.5, fill: BLUE }) + T(163, 136, '(+)', { size: 12.5, fill: RED }) + T(211, 136, '(−)', { size: 12.5, fill: BLUE });
  o += box(278, 30, 196, 46, { fill: '#faf6ea', c: '#c9bda0' }) + T(376, 49, '전류계 Ⓐ', { size: 15, w: 800 }) + T(376, 68, '회로에 직렬로', { size: 14 });
  o += box(278, 92, 196, 46, { fill: '#faf6ea', c: '#c9bda0' }) + T(376, 111, '전압계 Ⓥ', { size: 15, w: 800 }) + T(376, 130, '재려는 곳에 병렬로', { size: 14 });
  return svg(480, 160, o); };

F.l2Scale = () => { let o = meterDial('ammeter', 0, 0, 280, 140, { frac: 0.6, labels: ['0', '100', '200', '300', '400', '500'], unit: 'mA', size: 11.5 });
  o += box(292, 26, 184, 90, { fill: '#faf6ea', c: '#c9bda0' }) + T(384, 48, '(−)단자 500 mA', { size: 14 }) + T(384, 72, '작은 눈금 한 칸 10 mA', { size: 13.5 }) + T(384, 100, '바늘: 300 mA', { size: 16, w: 800, fill: RED });
  return svg(480, 140, o); };

F.l2Ohm = () => { let o = wire([[24, 30], [164, 30], [164, 106], [24, 106], [24, 30]]) + cell(94, 30, -1) + res(94, 106) + meter(24, 68, 'A') + wire([[60, 106], [60, 72], [128, 72], [128, 106]]) + meter(94, 72, 'V') + dot(60, 106) + dot(128, 106) + T(94, 128, '니크롬선', { size: 13 });
  const G = graph({ x: 190, y: 2, w: 160, h: 136, xm: 4.5, ym: 0.45, xs: 1, ys: 0.1, xname: '전압(V)', yname: '전류(A)', l: 34, b: 34, r: 16, t: 34, size: 11.5 });
  o += G.g + line(G.X(0), G.Y(0), G.X(4.2), G.Y(0.42), { c: RED, w: 2.4 }) + [1, 2, 3, 4].map(v => dot(G.X(v), G.Y(v / 10), 3, RED)).join('');
  o += box(362, 36, 114, 70, { fill: '#faf6ea', c: '#c9bda0' }) + T(419, 56, '전압 2배', { size: 14 }) + T(419, 76, '→ 전류 2배', { size: 14 }) + T(419, 98, 'I ∝ V', { size: 15, w: 800, fill: GRN });
  return svg(480, 140, o); };

F.l3Series = () => { let o = wire([[60, 36], [300, 36], [300, 118], [60, 118], [60, 36]]) + cell(180, 36, -1) + res(126, 118) + res(234, 118);
  o += T(126, 142, '저항 1　V₁', { size: 13.5 }) + T(234, 142, '저항 2　V₂', { size: 13.5 }) + T(180, 17, '전체 전압 V', { size: 13.5 });
  o += chev(60, 80, 0, 1) + chev(180, 118, 1, 0) + chev(300, 76, 0, -1) + TS(68, 84, 'I', { size: 15, fill: CUR }) + T(180, 108, 'I', { size: 15, fill: CUR }) + TE(292, 82, 'I', { size: 15, fill: CUR });
  o += box(324, 40, 150, 74, { fill: '#faf6ea', c: '#c9bda0' }) + T(399, 65, '전류: 어디서나 I', { size: 14 }) + T(399, 92, 'V = V₁ + V₂', { size: 16, w: 800, fill: GRN });
  return svg(480, 150, o); };

F.l3Parallel = () => { let o = wire([[60, 26], [300, 26], [300, 100], [60, 100], [60, 26]]) + wire([[100, 100], [100, 136], [260, 136], [260, 100]]) + cell(180, 26, -1) + res(180, 100) + res(180, 136) + dot(100, 100) + dot(260, 100);
  o += chev(60, 62, 0, 1) + TS(68, 66, 'I', { size: 15, fill: CUR }) + chev(130, 100, 1, 0) + T(130, 92, 'I₁', { size: 14, fill: CUR }) + chev(130, 136, 1, 0) + T(130, 128, 'I₂', { size: 14, fill: CUR }) + chev(300, 62, 0, -1);
  o += T(180, 12, '전체 전압 V', { size: 13 }) + T(222, 92, 'V', { size: 14 }) + T(222, 128, 'V', { size: 14 });
  o += box(324, 40, 150, 74, { fill: '#faf6ea', c: '#c9bda0' }) + T(399, 65, '전압: 갈래마다 V', { size: 14 }) + T(399, 92, 'I = I₁ + I₂', { size: 16, w: 800, fill: GRN });
  return svg(480, 150, o); };

F.l3Energy = () => { let o = ''; [['bulbs-home', '전구', '빛에너지'], ['heater', '전기난로', '열에너지'], ['fan', '선풍기', '운동 에너지'], ['speaker', '스피커', '소리 에너지'], ['phone-charge', '충전', '화학 에너지']].forEach(([n, a, b], i) => {
    const x = i * 96;
    if (n === 'bulbs-home') { const s = pic(n, x - 42, 4, 180, 84); o += `<svg x="${x + 8}" y="4" width="80" height="84" viewBox="${x + 8} 4 80 84">${pic(n, x + 8, 4, 160, 84).g}</svg>`; } else o += pic(n, x + 8, 4, 80, 84).g;
    o += T(x + 48, 103, a, { size: 13 }) + tagBox(x + 48, 123, b, { size: 12.5, c: GRN, fill: GRN });
  }); return svg(480, 140, o); };

// 막대자석과 자기장 선
const barMag = (cx, cy, w, h) => pole(cx - w / 2, cy - h / 2, w / 2, h, 'S') + pole(cx, cy - h / 2, w / 2, h, 'N');
const fieldLoop = (cx, cy, hw, dy, s) => curve(`M${cx + hw} ${cy + 6 * s}C${cx + hw + 66} ${cy + dy * s} ${cx - hw - 66} ${cy + dy * s} ${cx - hw} ${cy + 6 * s}`, { c: FLD, w: 1.7 }) + chev(cx, cy + (6 * 0.25 + dy * 0.75) * s, -1, 0, FLD, 10);
F.l4Magnet = () => { const cx = 240, cy = 80; let o = '';
  for (const s of [-1, 1]) o += fieldLoop(cx, cy, 72, 52, s) + fieldLoop(cx, cy, 70, 88, s);
  o += line(cx + 72, cy, cx + 152, cy, { c: FLD, w: 1.7 }) + chev(cx + 112, cy, 1, 0, FLD) + line(cx - 152, cy, cx - 72, cy, { c: FLD, w: 1.7 }) + chev(cx - 112, cy, 1, 0, FLD);
  o += barMag(cx, cy, 144, 30);
  // 나침반 N극은 그 자리의 자기장 방향: 오른쪽 바깥 → 오른쪽, 왼쪽 바깥 → 오른쪽, 위·아래 가운데 → 왼쪽
  o += compass(cx + 132, cy, 14, 90) + compass(cx - 132, cy, 14, 90) + compass(cx, cy - 40.5, 12, 270) + compass(cx, cy + 40.5, 12, 270);
  o += TS(408, 44, '자기장 선:', { size: 13.5 }) + TS(408, 62, 'N극 → S극', { size: 14, fill: FLD }) + TE(78, 52, '나침반 N극이', { size: 13 }) + TE(78, 69, '가리키는 쪽', { size: 13 });
  return svg(480, 160, o); };

F.l4Wire = () => { let o = '';
  // 비스듬히 본 판 위의 동심원. 위에서 볼 때 반시계
  o += `<path d="M62 62L338 62L386 132L14 132z" fill="#f4ecd8" stroke="#a89a7a" stroke-width="1.2"/>`;
  for (const [rx, ry] of [[48, 14], [92, 28]]) o += `<ellipse cx="200" cy="97" rx="${rx}" ry="${ry}" fill="none" stroke="${FLD}" stroke-width="1.8"/>` + chev(200, 97 + ry, 1, 0, FLD) + chev(200, 97 - ry, -1, 0, FLD);
  o += line(200, 8, 200, 97, { c: '#b9682f', w: 6 }) + line(200, 134, 200, 148, { c: '#b9682f', w: 6 }) + arrow(184, 48, 184, 10, { c: CUR, w: 2.8 }) + TE(176, 28, '전류', { size: 15, fill: CUR });
  o += compass(292, 97, 14, 0) + compass(108, 97, 14, 180);
  o += TS(330, 16, '자기장', { size: 15, fill: FLD }) + TS(330, 34, '위에서 볼 때', { size: 13 }) + TS(330, 51, '시계 반대 방향', { size: 13 });
  o += TS(394, 100, '오른손 엄지', { size: 12.5 }) + TS(394, 116, '=전류, 감는', { size: 12.5 }) + TS(394, 132, '손가락=자기장', { size: 12.5 });
  return svg(480, 150, o); };

F.l4Coil = () => { let o = ''; const x0 = 128, x1 = 272, cy = 76, h = 26;
  for (const s of [-1, 1]) o += curve(`M${x1} ${cy + 10 * s}C${x1 + 74} ${cy + 74 * s} ${x0 - 74} ${cy + 74 * s} ${x0} ${cy + 10 * s}`, { c: FLD }) + chev(200, cy + 58 * s, -1, 0, FLD);
  o += line(x0 - 70, cy, x1 + 70, cy, { c: FLD, w: 1.7 }) + chev(x1 + 46, cy, 1, 0, FLD) + chev(x0 - 46, cy, 1, 0, FLD);
  o += rect(x0, cy - h, x1 - x0, 2 * h, '#f4ecd8', 'stroke="#a89a7a"');
  // 앞면 도선: 위에서 아래로 흐른다
  for (let i = 0; i < 7; i++) { const x = x0 + 12 + i * 20; o += line(x - 4, cy - h - 3, x + 4, cy + h + 3, { c: '#b9682f', w: 4.5 }) + chev(x + 0.3, cy + 2, 0.14, 0.99, CUR, 11); }
  o += tagBox(x1 - 4, cy - h - 16, 'N', { size: 15, c: RED, fill: RED }) + tagBox(x0 + 4, cy - h - 16, 'S', { size: 15, c: BLUE, fill: BLUE });
  o += TS(352, 40, '앞면의 전류', { size: 14, fill: CUR }) + TS(352, 58, '위 → 아래', { size: 14, fill: CUR }) + TS(352, 100, '오른손 네 손가락=전류', { size: 12.5 }) + TS(352, 118, '엄지 = N극 쪽', { size: 13.5, fill: RED });
  return svg(480, 150, o); };

F.l4Swing = () => { let o = '';
  [['swing-off', 0, '전류가 흐르기 전'], ['swing-on', 240, '전류 ⊙가 흐를 때']].forEach(([n, x, t], k) => { const p = pic(n, x + 2, 0, 236, 140); o += p.g;
    const N = p.at('N'), S = p.at('S'); o += halo(N[0] - 8, N[1] + 2, 'N', { size: 15, fill: RED }) + halo(S[0] - 8, S[1] + 6, 'S', { size: 15, fill: BLUE });
    if (k) { const w = p.at('wireFront'); o += arrow(w[0] + 8, w[1], w[0] + 54, w[1], { c: FRC, w: 3.2 }) + halo(w[0] + 46, w[1] - 8, '힘', { size: 15, fill: FRC }) + wireSec(p.at('wireFront')[0], p.at('wireFront')[1] + 0, true, 7); }
    o += T(x + 120, 155, t, { size: 13.5 }); });
  return svg(480, 160, o); };

F.l4Hand = () => { const p = pic('hand-right', 176, 0, 130, 140), th = p.at('thumb'), fg = p.at('finger'), pm = p.at('palm');
  let o = p.g + arrow(th[0] + 2, th[1], th[0] + 62, th[1], { c: CUR, w: 3 }) + TS(th[0] + 68, th[1] + 5, '엄지 = 전류', { size: 15, fill: CUR });
  o += arrow(fg[0] - 34, 74, fg[0] - 34, 12, { c: FLD, w: 3 }) + TE(fg[0] - 42, 30, '네 손가락 =', { size: 15, fill: FLD }) + TE(fg[0] - 42, 49, '자기장(N → S)', { size: 15, fill: FLD });
  o += wireSec(pm[0], pm[1], true, 11) + line(pm[0] - 12, pm[1] + 2, 150, pm[1] + 30, { w: 1, c: C.soft }) + TE(146, pm[1] + 36, '손바닥에서 나가는 쪽 = 힘', { size: 14, fill: FRC });
  return svg(480, 140, o); };

// 전동기 단면. forces/rot를 끄면 문항용
export const motorSec = (vw, vh, { left = false, right = true, labels, forces = false, rot = false, names = true, comm = true, cx = vw / 2, cy = vh / 2, rx = 62 } = {}) => {
  let o = pole(cx - rx - 74, cy - 42, 46, 84, 'N') + pole(cx + rx + 28, cy - 42, 46, 84, 'S');
  o += line(cx - rx, cy, cx - 16, cy, { c: '#b9682f', w: 3 }) + line(cx + 16, cy, cx + rx, cy, { c: '#b9682f', w: 3 });
  if (comm) o += curve(`M${cx - 4} ${cy - 14}A14 14 0 0 0 ${cx - 4} ${cy + 14}`, { c: '#a8862f', w: 6 }) + curve(`M${cx + 4} ${cy - 14}A14 14 0 0 1 ${cx + 4} ${cy + 14}`, { c: '#a8862f', w: 6 }) + rect(cx - 26, cy - 7, 8, 14, INK) + rect(cx + 18, cy - 7, 8, 14, INK);
  o += wireSec(cx - rx, cy, left, 12) + wireSec(cx + rx, cy, right, 12);
  if (labels) o += T(cx - rx, cy - 19, labels[0], { size: 16, w: 800 }) + T(cx + rx, cy - 19, labels[1], { size: 16, w: 800 });
  if (forces) o += arrow(cx - rx, cy + 14, cx - rx, cy + 52, { c: FRC, w: 3 }) + arrow(cx + rx, cy - 14, cx + rx, cy - 52, { c: FRC, w: 3 }) + TS(cx - rx + 7, cy + 48, '힘', { size: 14, fill: FRC }) + TE(cx + rx - 7, cy - 42, '힘', { size: 14, fill: FRC });
  if (rot) o += arcArrow(cx, cy, 34, 55, 125, { w: 2.4 }) + arcArrow(cx, cy, 34, 235, 305, { w: 2.4 });
  return o; };

F.l4Motor = () => { let o = motorSec(480, 150, { forces: true, rot: true, cx: 190, cy: 75 });
  o += TS(350, 34, '왼쪽 변 ⊗ : 힘 아래', { size: 13.5 }) + TS(350, 58, '오른쪽 변 ⊙ : 힘 위', { size: 13.5 }) + TS(350, 82, '→ 시계 반대 방향 회전', { size: 13 }) + TS(350, 112, '가운데 금색 = 정류자', { size: 12.5 }) + TS(350, 130, '검은 칸 = 브러시', { size: 12.5 });
  return svg(480, 150, o); };

F.l4Uses = () => { let o = ''; [['fan', '선풍기'], ['washer', '세탁기'], ['bus', '전기 버스'], ['drill', '전동 드릴'], ['pc-fan', '냉각 팬']].forEach(([n, t], i) => {
    const x = i * 96;
    o += pic(n, x + 6, 6, 84, 100).g;
    o += T(x + 48, 130, t, { size: 14 }); });
  return svg(480, 140, o); };

F.stepRes = () => { const bar = (x, y, w, h) => rect(x, y, w, h, '#e8d7b0', 'stroke="#2a241c" stroke-width="1.4"'); let o = T(120, 17, '직렬: 길어지는 셈', { size: 15, w: 800 }) + T(360, 17, '병렬: 굵어지는 셈', { size: 15, w: 800 });
  o += bar(16, 34, 50, 18) + bar(66, 34, 50, 18) + T(41, 48, 'R₁', { size: 13 }) + T(91, 48, 'R₂', { size: 13 }) + arrow(124, 43, 146, 43) + bar(154, 34, 74, 18) + T(191, 48, 'R 큼', { size: 13 });
  o += T(120, 84, 'R = R₁ + R₂', { size: 16, w: 800, fill: GRN }) + T(120, 110, '저항이 커져요', { size: 13 });
  o += bar(266, 28, 64, 16) + bar(266, 50, 64, 16) + T(298, 41, 'R₁', { size: 13 }) + T(298, 63, 'R₂', { size: 13 }) + arrow(340, 47, 366, 47) + bar(376, 29, 64, 36) + T(408, 52, 'R 작음', { size: 13 });
  o += T(360, 90, '길이는 같고 굵기가 커짐', { size: 15, w: 800, fill: GRN }) + T(360, 116, '저항이 작아져요', { size: 13 }) + line(240, 10, 240, 128, { c: '#c9bda0' });
  return svg(480, 140, o); };

F.stepSeries = () => { let o = wire([[40, 34], [260, 34], [260, 100], [40, 100], [40, 34]]) + cell(150, 34, -1) + res(100, 100) + res(200, 100);
  o += T(150, 16, '12 V', { size: 15 }) + T(100, 124, '2 Ω', { size: 15 }) + T(200, 124, '4 Ω', { size: 15 }); return svg(300, 130, o); };

F.steamRot = () => { const a = pic('oersted-on', 2, 8, 212, 150), b = pic('faraday', 262, 0, 214, 170); let o = a.g + b.g + arrow(220, 90, 256, 90, { w: 3 });
  const f = b.at('orbitF'), s = f[0], y = b.at('orbitL')[1], rx = f[0] - b.at('orbitL')[0], ry = f[1] - y;
  o += curve(`M${s - rx} ${y}A${rx} ${ry} 0 0 0 ${s + rx * 0.55} ${y + ry * 0.84}`, { c: FRC, w: 3 }) + head(s + rx * 0.66, y + ry * 0.77, 0.9, -0.44, 10, 6, FRC);
  const t = b.at('tip'); o += TE(470, t[1] - 62, '도선이 돈다', { size: 13, fill: FRC });
  o += T(108, 180, '외르스테드: 전류가 나침반을 돌림', { size: 14 }) + T(370, 184, '패러데이: 도선이 자석 둘레를 회전', { size: 14 });
  return svg(480, 190, o); };

F.i1Scope = () => fit(220, 200, 'scope-rod', null);

F.i2Circuit = () => { let o = wire([[34, 40], [226, 40], [226, 122], [34, 122], [34, 40]]);
  o += box(92, 24, 76, 32, { rx: 4, sw: 1.8 }) + T(130, 45, '− 전원 +', { size: 13 });
  o += sw(196, 40, false) + meter(34, 80, 'A') + res(130, 122) + wire([[86, 122], [86, 164], [174, 164], [174, 122]]) + meter(130, 164, 'V') + dot(86, 122) + dot(174, 122);
  o += T(196, 16, '스위치', { size: 13 }) + TS(52, 85, '전류계', { size: 13 }) + T(130, 108, '니크롬선', { size: 13 }) + TS(148, 185, '전압계', { size: 13 });
  return svg(260, 190, o); };

F.i2Graph = () => { const G = graph({ w: 240, h: 175, xm: 6, ym: 400, xs: 1.5, ys: 100, xname: '전압(V)', yname: '전류(mA)', l: 36, r: 20 });
  let o = G.g; [['A', 400, RED, ''], ['B', 200, BLUE, '7 4']].forEach(([n, top, c, dash]) => { o += line(G.X(0), G.Y(0), G.X(6), G.Y(top), { c, w: 2.2, dash }) + [1, 2, 3, 4].map(i => dot(G.X(1.5 * i), G.Y(top / 4 * i), 3.2, c)).join('') + TS(G.X(6) + 5, G.Y(top) + 5, n, { size: 15, fill: c }); });
  return svg(240, 175, o); };

F.i3Boards = () => { let o = T(30, 10, '전원 6 V', { size: 12.5 });
  const row = (y, name, parts) => T(30, y + 34, name, { size: 13 }) + wire([[68, y + 12], [208, y + 12], [208, y + 42], [68, y + 42], [68, y + 12]]) + cell(108, y + 12, -1) + meter(168, y + 12, 'A', 9) + parts(y);
  const volt = (y, x1, x2) => dot(x1, y + 42, 2.4) + dot(x2, y + 42, 2.4) + wire([[x1, y + 42], [x1, y + 27], [x2, y + 27], [x2, y + 42]]) + meter(138, y + 27, 'V', 8);
  o += row(4, '① 1개', y => res(138, y + 42, false, 28) + volt(y, 112, 164));
  o += row(62, '② 직렬', y => res(110, y + 42, false, 28) + res(166, y + 42, false, 28) + volt(y, 88, 188));
  o += row(126, '③ 병렬', y => res(138, y + 42, false, 28) + wire([[94, y + 42], [94, y + 60], [182, y + 60], [182, y + 42]]) + res(138, y + 60, false, 28) + volt(y, 94, 182));
  return svg(220, 200, o); };

F.i4Coil = () => fit(220, 200, 'coil-off', s => { const l = s.at('compassL'), r = s.at('compassR'); return T(l[0], l[1] - 24, '㉮', { size: 15 }) + T(r[0], r[1] - 24, '㉯', { size: 15 }) + TS(4, 172, '← 서', { size: 14 }) + TE(216, 172, '동 →', { size: 14 }) + T(110, 24, '↑ 북', { size: 14 }) + T(110, 192, '전지·스위치', { size: 13 }); }, { y: 20, h: 140 });

const B4 = [['마찰 전기 · 정전기 유도', ['전하: (+), (−)', '{0} 이동으로 대전', '{1}: 같으면 밀어냄', '{2}']], ['전류 · 전압 · 저항', ['전류: (+)극 → (−)극', '전압: 전류를 흐르게 함', '저항: 전류를 방해', '{3}: V = IR']], ['저항의 연결 · 전기 에너지', ['직렬: 전류가 같음', '{4}: 전압이 같음', '전기 → 열·빛·운동', '집 안 배선은 병렬']], ['전류와 자기', ['전류 주위에 {5}', '코일: 오른손 법칙', '자석 속 도선은 힘', '{6}: 코일이 회전']]];
const ANS = ['전자', '전기력', '정전기 유도', '옴의 법칙', '병렬', '자기장', '전동기'], MARK = '㉠㉡㉢㉣㉤㉥㉦';
F.map = (opt = {}) => { let o = '';
  const pos = [[4, 6], [320, 6], [4, 90], [320, 90]];
  for (const [x, y] of pos) o += curve(`M240 85C${x < 200 ? 200 : 280} 85 ${x < 200 ? 200 : 280} ${y + 37} ${x < 200 ? x + 156 : x} ${y + 37}`, { c: '#b9ae97', w: 2 });
  B4.forEach(([title, rows], i) => { const [x, y] = pos[i]; o += box(x, y, 156, 76, { fill: '#fffdf6', c: '#b9ae97', rx: 8 }) + T(x + 78, y + 17, title, { size: 12.5, w: 800, fill: GRN });
    rows.forEach((r, j) => { const t = r.replace(/\{(\d)\}/g, (_, n) => !opt.blank ? ANS[n] : opt.answer ? `${MARK[n]} ${ANS[n]}` : `( ${MARK[n]} )`); o += T(x + 78, y + 33 + j * 13, t, { size: 11.5, w: 600, fill: /\{/.test(r) && opt.blank && opt.answer ? RED : INK }); }); });
  o += circle(240, 85, 42, { fill: '#2f6b4a', c: '#2f6b4a' }) + T(240, 82, '전기와', { size: 16, w: 800, fill: '#fff' }) + T(240, 101, '자기', { size: 16, w: 800, fill: '#fff' });
  return svg(480, 170, o); };
