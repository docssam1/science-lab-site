// 화학 1단원 개념·탐구·융합 읽기·지도 그림
import { C, svg, put, imgW, r1, fitQ, fm, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, pill, tag, graph, mol, vat, flowBox } from './chem-u01.fig-lib.js';

const green = '#2e7d52', blue = '#2f5fb0', amber = '#a85d16', plum = '#7b4a9a';

// ── 지도
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['화학과 생활', '#e6f1ea', green, [['식량·비료', ['공기 속 질소로', '암모니아', '㉠']], '의약품·소재', '에너지·환경']],
    ['몰', '#e8eefb', blue, [['1 mol의 입자 수', ['6.02×10²³개', '아보가드로수', '㉡']], ['1 mol의 질량', ['화학식량 g/mol', '몰질량', '㉢']], '기체 22.4 L']],
    ['반응식과 양', '#fbeedd', amber, [['원자 수 보존', ['계수 맞추기', '반응식', '']], ['계수비의 뜻', ['반응 물질의', '몰수비', '㉣']], '한계 반응물']],
  ];
  const w = 150, gap = 25;
  let o = '';
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap) + 10, cx = x + w / 2;
    o += box(x, 2, w, 206, { fill, c, sw: 1.3, rx: 10 }) + rect(x, 2, w, 30, c, 'rx="10"') + rect(x, 18, w, 14, c) + T(cx, 22, head, { size: 14, fill: '#fff', halo: '' });
    let y = 40;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [title, [pre, word, mark]] = it;
        o += box(x + 7, y, w - 14, 61, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 16, title, { size: 12.5, halo: '' }) + T(cx, y + 33, pre, { size: 12.2, w: 600, halo: '', fill: C.soft });
        if (mark && blank) o += box(cx - 50, y + 38, 100, 19, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, y + 52, answer ? word : mark, { size: 12.5, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, y + 52, word, { size: 12.8, fill: c, halo: '' });
        y += 67;
      } else { o += box(x + 7, y, w - 14, 30, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 20, it, { size: 12.5, halo: '' }); y += 35; }
    }
    if (i < 2) o += A(x + w + 3, 110, x + w + gap - 3, 110, { c: C.soft, w: 2.4, head: 8 });
  });
  return svg(520, 212, o);
}

// ── 01
function c1Haber() {
  let o = flowBox(56, 36, 92, 44, ['공기', '(약 78% N₂)'], { fill: '#eef6fb' }) + flowBox(56, 128, 92, 44, ['천연가스', '+ 수증기'], { fill: '#f7f2e7' });
  o += A(104, 36, 178, 70, { w: 2 }) + A(104, 128, 178, 96, { w: 2 }) + T(150, 40, 'N₂', { size: 13.5, fill: blue }) + T(150, 134, 'H₂', { size: 13.5, fill: RED });
  o += flowBox(236, 82, 108, 70, ['합성탑', '촉매', '고온·고압'], { fill: '#fbeedd', c: amber });
  o += A(292, 82, 352, 82, { w: 2.4 }) + T(322, 72, 'NH₃', { size: 13.5, fill: green });
  o += flowBox(400, 82, 90, 50, ['암모니아', '식혀 액화'], { fill: '#e6f1ea', c: green });
  o += A(447, 82, 474, 82, { w: 2 }) + flowBox(497, 82, 44, 92, ['질', '소', '비', '료'], { fill: '#fff', size: 13 });
  o += path('M400 108 C400 150 240 150 236 120', { c: C.soft, w: 1.6, dash: '5 4' }) + A(238, 128, 236, 119, { c: C.soft, w: 1.6, head: 8 }) + T(320, 160, '반응하지 않은 기체는 다시 넣는다', { size: 12.2, w: 600, fill: C.soft });
  return svg(520, 168, o);
}
function c1Aspirin() {
  let o = '';
  // 버드나무 잎
  const leaf = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0C12 -12 34 -11 50 0C34 11 12 12 0 0Z" fill="#7fb06a" stroke="${green}" stroke-width="1.2"/><path d="M2 0H46" stroke="${green}" stroke-width="0.9"/></g>`;
  o += path('M20 100C40 76 54 50 56 14', { c: '#8a6a45', w: 3.4 }) + leaf(34, 80, -35) + leaf(46, 60, -150) + leaf(52, 46, -20) + leaf(54, 28, -160) + leaf(56, 16, -50);
  o += T(58, 124, '버드나무 껍질', { size: 12.5 });
  o += A(112, 62, 146, 62, { w: 2 });
  o += box(152, 34, 122, 58, { fill: '#fbeedd', c: amber, rx: 9 }) + T(213, 56, '살리실산', { size: 13, halo: '' }) + T(213, 76, fm('C7H6O3'), { size: 13.5, halo: '', fill: amber });
  o += T(213, 112, '위를 심하게 자극', { size: 12.2, w: 600, fill: RED });
  o += A(280, 62, 340, 62, { w: 2.4 }) + T(310, 52, '구조를 바꿈', { size: 12.2, w: 600 }) + T(310, 80, '(1897년)', { size: 12.2, w: 600, fill: C.soft });
  o += box(346, 34, 136, 58, { fill: '#e6f1ea', c: green, rx: 9 }) + T(414, 56, '아세틸살리실산', { size: 13, halo: '' }) + T(414, 76, fm('C9H8O4'), { size: 13.5, halo: '', fill: green });
  o += T(414, 112, '자극이 덜한 진통·해열제', { size: 12.2, w: 600, fill: green });
  o += `<g transform="rotate(-38 500 63)">` + box(486, 55, 28, 16, { fill: '#fff', c: C.ink, sw: 1.3, rx: 8 }) + path('M500 55H506A8 8 0 0 1 506 71H500Z', { fill: '#e58a8a', w: 1.3 }) + '</g>';
  return svg(520, 158, `<g transform="translate(2 28)">${o}</g>`);
}
// 에틸렌 단위체와 사슬
export const ethylene = (x, y, k = 1) => {
  const C1 = [x - 13 * k, y], C2 = [x + 13 * k, y], H = [[-24, -15], [-24, 15], [24, -15], [24, 15]].map(([a, b]) => [x + a * k, y + b * k]);
  let o = line(C1[0], C1[1] - 4 * k, C2[0], C2[1] - 4 * k, { w: 2.4 }) + line(C1[0], C1[1] + 4 * k, C2[0], C2[1] + 4 * k, { w: 2.4 });
  o += line(...C1, ...H[0], { w: 2 }) + line(...C1, ...H[1], { w: 2 }) + line(...C2, ...H[2], { w: 2 }) + line(...C2, ...H[3], { w: 2 });
  o += [C1, C2].map(p => circ(p[0], p[1], 9 * k, '#4a4f57', `stroke="${C.ink}" stroke-width="1"`)).join('') + H.map(p => circ(p[0], p[1], 6 * k, '#fff', `stroke="${C.ink}" stroke-width="1"`)).join('');
  return o;
};
export const chain = (x, y, n, k = 1, gap = 22) => {
  let o = line(x - gap * 0.8 * k, y, x + (n - 1) * gap * k + gap * 0.8 * k, y, { w: 2.4 });
  for (let i = 0; i < n; i++) {
    const cx = x + i * gap * k;
    o += line(cx, y, cx, y - 18 * k, { w: 2 }) + line(cx, y, cx, y + 18 * k, { w: 2 }) + circ(cx, y, 9 * k, '#4a4f57', `stroke="${C.ink}" stroke-width="1"`) + circ(cx, y - 18 * k, 6 * k, '#fff', `stroke="${C.ink}" stroke-width="1"`) + circ(cx, y + 18 * k, 6 * k, '#fff', `stroke="${C.ink}" stroke-width="1"`);
  }
  return o;
};
function c1Polymer() {
  let o = ethylene(44, 26) + ethylene(44, 66) + ethylene(44, 106) + T(44, 142, '에틸렌(단위체)', { size: 12.5 });
  o += A(96, 66, 168, 66, { w: 2.6 }) + T(132, 54, '수천 개가', { size: 12.2, w: 600 }) + T(132, 84, '이어짐', { size: 12.2, w: 600 });
  o += chain(206, 66, 13, 1, 23) + T(343, 122, '폴리에틸렌(고분자)', { size: 12.5 }) + T(343, 142, '비닐봉지·용기의 재료', { size: 12.2, w: 600, fill: C.soft });
  return svg(520, 150, o);
}
function c1Catalyst() {
  let o = rect(0, 62, 150, 34, '#c7ccd2') + line(0, 62, 150, 62, { w: 1.4 }) + line(0, 96, 150, 96, { w: 1.4 }) + rect(370, 62, 150, 34, '#c7ccd2') + line(370, 62, 520, 62, { w: 1.4 }) + line(370, 96, 520, 96, { w: 1.4 });
  o += path('M150 62 C170 62 170 40 196 40 H324 C350 40 350 62 370 62 V96 C350 96 350 118 324 118 H196 C170 118 170 96 150 96 Z', { fill: '#aab1b9', w: 1.6 });
  o += rect(196, 46, 128, 66, '#e9c58f', `stroke="${C.ink}" stroke-width="1.2"`);
  for (let y = 56; y < 112; y += 11) o += line(196, y, 324, y, { c: '#8a6a45', w: 1 });
  for (let x = 210; x < 324; x += 14) o += line(x, 46, x, 112, { c: '#8a6a45', w: 0.6 });
  o += T(260, 84, '촉매(백금 등)', { size: 13 });
  o += T(70, 28, '배기가스', { size: 12.5 }) + T(70, 50, 'CO, NO, 탄화수소', { size: 13, fill: RED }) + A(20, 79, 130, 79, { w: 2.2, c: RED });
  o += T(450, 28, '나가는 기체', { size: 12.5 }) + T(450, 50, 'CO₂, N₂, H₂O', { size: 13, fill: green }) + A(390, 79, 500, 79, { w: 2.2, c: green });
  o += T(260, 142, '촉매는 그대로 남고, 기체만 바뀐다', { size: 12.2, w: 600, fill: C.soft });
  return svg(520, 150, o);
}

// ── 02
function c2Dozen() {
  let o = box(4, 6, 224, 142, { fill: '#fbeedd', c: amber });
  for (let i = 0; i < 12; i++) {
    const x = 30 + i * 15;
    o += rect(x, 40, 10, 62, i % 2 ? '#f3bd3a' : '#4e9a77', `stroke="${C.ink}" stroke-width="0.9"`) + poly([[x, 102], [x + 5, 116], [x + 10, 102]], { fill: '#ecc894', w: 0.9 }) + rect(x, 33, 10, 7, '#e58a8a', `stroke="${C.ink}" stroke-width="0.9"`);
  }
  o += T(116, 26, '연필 12자루', { size: 13 }) + T(116, 138, '1다스', { size: 14, fill: amber });
  o += A(236, 77, 268, 77, { c: C.soft, w: 2.4 }) + box(276, 6, 240, 142, { fill: '#e8eefb', c: blue });
  o += T(396, 26, '분자 6.02×10²³개', { size: 13 });
  for (let i = 0; i < 90; i++) { const a = i * 2.39996, r = 44 * Math.sqrt((i + 0.5) / 90); o += mol(396 + 2.1 * r * Math.cos(a), 80 + r * Math.sin(a), 'H2O', 0.26, i * 37); }
  o += T(396, 138, '1 mol (물이면 18 g)', { size: 14, fill: blue });
  return svg(520, 154, o);
}
function c2Moles() {
  const s = imgW('moles', 0, 0, 520), h = 520 * 3.6 / 10.8;
  let o = s.g;
  const names = [['water', '물 H₂O', '18 g'], ['salt', '염화 나트륨', '58.5 g'], ['carbon', '탄소 C', '12 g'], ['al', '알루미늄 Al', '27 g'], ['glucose', '포도당', '180 g']];
  const base = Math.max(...names.map(n => s.at(n[0])[1])) + 6;
  names.forEach(([k, n, m]) => { const x = s.at(k)[0]; o += T(x, base + 10, n, { size: 12.5 }) + T(x, base + 27, m, { size: 13.5, fill: blue }); });
  return svg(520, r1(base + 34), o);
}
function c2Convert() {
  const y = 66;
  let o = flowBox(64, y, 104, 48, ['질량', '(g)'], { fill: '#fbeedd', c: amber, size: 13.5 }) + flowBox(260, y, 104, 48, ['몰수', '(mol)'], { fill: '#e8eefb', c: blue, size: 13.5 }) + flowBox(456, y, 112, 48, ['입자 수', '(개)'], { fill: '#e6f1ea', c: green, size: 13.5 });
  o += A(120, y - 14, 204, y - 14, { w: 2 }) + A(204, y + 14, 120, y + 14, { w: 2 }) + T(162, y - 22, '÷ 몰질량', { size: 12.5 }) + T(162, y + 34, '× 몰질량', { size: 12.5 });
  o += A(316, y - 14, 396, y - 14, { w: 2 }) + A(396, y + 14, 316, y + 14, { w: 2 }) + T(356, y - 22, '× 6.02×10²³', { size: 12.5 }) + T(356, y + 34, '÷ 6.02×10²³', { size: 12.5 });
  o += flowBox(260, 146, 176, 36, ['기체의 부피(L)'], { fill: '#f2e8f6', c: plum, size: 13 });
  o += A(246, 92, 246, 126, { w: 2 }) + A(274, 126, 274, 92, { w: 2 }) + TE(238, 114, '× 22.4', { size: 12.5 }) + TS(282, 114, '÷ 22.4', { size: 12.5 }) + T(440, 150, '0 ℃, 1기압 기체', { size: 12.2, w: 600, fill: C.soft });
  return svg(520, 172, o);
}
function c2Molecule() {
  let o = box(4, 6, 128, 100, { fill: '#e8eefb', c: blue }) + mol(68, 46, 'H2O', 2.1) + T(68, 92, '물 분자 1 mol', { size: 12.5 });
  o += A(142, 56, 190, 56, { w: 2.4 }) + T(166, 44, '원자로', { size: 12.2, w: 600 });
  o += box(200, 6, 150, 100, { fill: '#fff', c: C.ink }) + mol(248, 44, 'H2', 1.6) + mol(302, 44, 'H2', 1.6) + T(275, 78, 'H 원자 2 mol', { size: 12.8 }) + T(275, 96, '(수소 원자만 셈)', { size: 12.2, w: 600, fill: C.soft });
  o += T(366, 60, '+', { size: 20 }) + box(384, 6, 132, 100, { fill: '#fff', c: C.ink }) + circ(450, 44, 17, '#dd4b41', `stroke="${C.ink}" stroke-width="1"`) + T(450, 82, 'O 원자 1 mol', { size: 12.8 });
  o += T(260, 128, '원자는 모두 3 mol (H₂O 1 mol = H 2 mol + O 1 mol)', { size: 12.8, fill: blue });
  return svg(520, 136, o);
}
function c2Boxes() {
  const list = kind => [[kind, 28, 26, 10], [kind, 78, 20, -30], [kind, 122, 36, 45], [kind, 50, 62, 70], [kind, 100, 66, -10], [kind, 28, 96, -45], [kind, 76, 104, 20], [kind, 126, 98, 80]];
  let o = '';
  [['H2', 'H₂ 2 g', 0], ['O2', 'O₂ 32 g', 1], ['CO2', 'CO₂ 44 g', 2]].forEach(([kind, name, i]) => {
    const x = 14 + i * 172;
    o += vat(x, 6, 150, 124, list(kind), { k: kind === 'CO2' ? 0.66 : 0.95 }) + T(x + 75, 148, name, { size: 14 }) + T(x + 75, 165, '22.4 L · 분자 1 mol', { size: 12.2, w: 600, fill: C.soft });
  });
  return svg(520, 172, o);
}
function c2Density() {
  const g = graph({ x0: 62, y0: 170, w: 300, h: 134, xm: 24, ym: 48, xticks: [0, 5.6, 11.2, 22.4], yticks: [0, 16, 32, 44], xname: '부피(L)', yname: '질량(g)', size: 12.5 });
  let o = g.g;
  [['CO₂', 44, RED], ['O₂', 32, BLUE], ['CH₄', 16, GRN], ['H₂', 2, plum]].forEach(([n, m, c]) => { o += line(g.X(0), g.Y(0), g.X(22.4), g.Y(m), { c, w: 2.4 }) + dot(g.X(22.4), g.Y(m), 3.4, c) + TS(g.X(22.4) + 12, g.Y(m) + 4, `${n} (${m} g)`, { size: 12.5, fill: c }); });
  return svg(440, 210, o);
}

// ── 03
function c3Balance() {
  let o = box(4, 8, 214, 92, { fill: '#f7f2e7', c: C.line }) + mol(48, 54, 'CH4', 1.35) + T(96, 60, '+', { size: 18 }) + mol(132, 38, 'O2', 1.15) + mol(132, 72, 'O2', 1.15) + T(184, 58, '2O₂', { size: 13 });
  o += A(228, 54, 280, 54, { w: 2.6 }) + T(254, 40, '연소', { size: 12.2, w: 600 });
  o += box(290, 8, 226, 92, { fill: '#f7f2e7', c: C.line }) + mol(336, 54, 'CO2', 1.25) + T(378, 60, '+', { size: 18 }) + mol(422, 38, 'H2O', 1.15) + mol(422, 72, 'H2O', 1.15) + T(476, 58, '2H₂O', { size: 13 });
  o += T(48, 118, 'CH₄', { size: 13.5 }) + T(336, 118, 'CO₂', { size: 13.5 });
  o += box(30, 128, 460, 30, { fill: '#e6f1ea', c: green }) + T(260, 148, '양쪽 모두  C 1개, H 4개, O 4개', { size: 13.5, halo: '' });
  return svg(520, 162, o);
}
function c3Coef() {
  const rows = [['① C 맞추기', ['', '3', ''], 'C 3개 → CO₂ 3개'], ['② H 맞추기', ['', '3', '4'], 'H 8개 → H₂O 4개'], ['③ O 맞추기', ['5', '3', '4'], 'O 6 + 4 = 10개 → O₂ 5개']];
  let o = '';
  rows.forEach(([head, [a, b, c], why], i) => {
    const y = 18 + i * 44;
    const sq = (x, v) => box(x - 11, y - 14, 22, 22, { fill: v ? '#fbeedd' : '#fff', c: v ? amber : C.line, sw: 1.2, rx: 4 }) + (v ? T(x, y + 2, v, { size: 14, fill: amber, halo: '' }) : '');
    o += TS(4, y + 2, head, { size: 12.8 }) + T(116, y + 2, 'C₃H₈ +', { size: 13.5 }) + sq(156, a) + TS(170, y + 2, 'O₂  →', { size: 13.5 }) + sq(226, b) + TS(240, y + 2, 'CO₂  +', { size: 13.5 }) + sq(302, c) + TS(316, y + 2, 'H₂O', { size: 13.5 }) + TS(358, y + 2, why, { size: 12.2, w: 600, fill: C.soft });
  });
  return svg(520, 130, o);
}
function c3Ratio() {
  const cube = (x, y, kind) => box(x, y, 40, 40, { fill: '#eef6fb', c: C.ink, rx: 5 }) + mol(x + 20, y + 20, kind, kind === 'NH3' ? 0.82 : 0.95);
  let o = cube(40, 10, 'N2') + T(112, 36, '+', { size: 20 });
  o += cube(140, 10, 'H2') + cube(186, 10, 'H2') + cube(232, 10, 'H2') + A(290, 30, 338, 30, { w: 2.6 });
  o += cube(352, 10, 'NH3') + cube(398, 10, 'NH3');
  o += T(60, 72, 'N₂ 1', { size: 13.5 }) + T(206, 72, '3H₂', { size: 13.5 }) + T(396, 72, '2NH₃', { size: 13.5 });
  o += box(20, 84, 480, 26, { fill: '#e8eefb', c: blue }) + T(260, 102, '같은 온도·압력: 부피 1 : 3 : 2 = 분자 수 1 : 3 : 2 = 몰수 1 : 3 : 2', { size: 12.8, halo: '' });
  return svg(520, 114, o);
}
function c3Flow() {
  const y = 42;
  let o = flowBox(60, y, 104, 54, ['알고 있는', '질량·부피'], { fill: '#fbeedd', c: amber }) + A(114, y, 148, y, { w: 2.2 }) + flowBox(196, y, 92, 54, ['알고 있는', '물질의 몰'], { fill: '#e8eefb', c: blue });
  o += A(244, y, 282, y, { w: 2.2 }) + flowBox(330, y, 92, 54, ['구하려는', '물질의 몰'], { fill: '#e8eefb', c: blue }) + A(378, y, 412, y, { w: 2.2 }) + flowBox(466, y, 104, 54, ['구하려는', '질량·부피'], { fill: '#e6f1ea', c: green });
  o += T(131, 88, '÷ 몰질량', { size: 12.2, w: 600 }) + T(131, 104, '또는 ÷ 22.4', { size: 12.2, w: 600 }) + T(263, 88, '계수비', { size: 13, fill: RED }) + T(395, 88, '× 몰질량', { size: 12.2, w: 600 }) + T(395, 104, '또는 × 22.4', { size: 12.2, w: 600 });
  return svg(520, 112, o);
}
function c3Limit() {
  let o = vat(6, 26, 214, 116, [['H2', 30, 26, 10], ['H2', 80, 34, -40], ['H2', 134, 24, 30], ['H2', 184, 38, -10], ['O2', 48, 80, 25], ['O2', 112, 90, -20], ['O2', 176, 84, 60]], { k: 1.05 });
  o += T(113, 18, '반응 전: H₂ 4개, O₂ 3개', { size: 12.8 }) + A(232, 84, 284, 84, { w: 2.6 });
  o += vat(298, 26, 214, 116, [['H2O', 36, 30, 0], ['H2O', 100, 40, 25], ['H2O', 168, 30, -20], ['H2O', 68, 84, -15], ['O2', 150, 86, 30]], { k: 1.05 });
  o += T(405, 18, '반응 후: H₂O 4개, O₂ 1개 남음', { size: 12.8 });
  o += T(260, 162, '수소가 먼저 다 쓰인다(한계 반응물). 산소는 남는다(과량).', { size: 12.5, fill: blue });
  return svg(520, 170, o);
}

// ── 탐구
function q1Chart() {
  const g = graph({ x0: 52, y0: 170, w: 270, h: 134, xm: 210, ym: 6, xticks: [0, 50, 100, 150, 200], yticks: [0, 2, 4, 6], xname: '질소 비료(kg/ha)', yname: '수확량(t/ha)', size: 12.5 });
  const pts = [[0, 2.0], [50, 3.6], [100, 4.8], [150, 5.2], [200, 4.9]];
  let o = g.g + poly(pts.map(([x, y]) => [g.X(x), g.Y(y)]), { c: GRN, w: 2.6 });
  pts.forEach(([x, y]) => { o += dot(g.X(x), g.Y(y), 3.6, GRN) + T(g.X(x) + (x ? 0 : 16), g.Y(y) - (x ? 9 : -6), y.toFixed(1), { size: 12.2 }); });
  return svg(360, 210, o);
}
function q2Scale() {
  const s = put.fit('weigh', 0, 0, 380, 380 * 534 / 1221);
  const lcd = s.at('lcd'), pile = s.at('pile'), bot = s.at('bottle'), sp = s.at('spoon');
  let o = s.g + T(lcd[0], lcd[1] + 5, '29.25 g', { size: 13.5, halo: '', fill: '#233b2a' });
  o += T(pile[0] - 4, pile[1] - 42, '약접시의 NaCl', { size: 12.2 }) + A(pile[0] - 4, pile[1] - 36, pile[0] - 2, pile[1] - 10, { w: 1.3, head: 7 });
  o += T(bot[0], bot[1] + 5, 'NaCl', { size: 12.5, halo: '' }) + TE(378, sp[1] + 52, '약숟가락', { size: 12.2 }) + A(345, sp[1] + 40, sp[0] + 4, sp[1] + 6, { w: 1.3, head: 7 });
  return svg(380, r1(380 * 534 / 1221 + 4), o);
}
function q3Setup() {
  const s = put.fit('flask', 100, 14, 180, 180 * 865 / 733);
  const lcd = s.at('lcd'), ct = s.at('cotton'), ac = s.at('acid'), ch = s.at('chip');
  let o = s.g + T(lcd[0], lcd[1] + 5, '132.57 g', { size: 12.5, halo: '', fill: '#233b2a' });
  o += TE(96, ct[1] + 4, '솜마개', { size: 12.5 }) + A(98, ct[1], ct[0] - 22, ct[1] + 4, { w: 1.3, head: 7 });
  o += TS(300, ac[1] - 6, '묽은 염산', { size: 12.5 }) + A(298, ac[1] - 10, ac[0] + 6, ac[1], { w: 1.3, head: 7 });
  o += TE(80, ch[1] - 14, '탄산 칼슘', { size: 12.5 }) + A(82, ch[1] - 18, ch[0] - 4, ch[1], { w: 1.3, head: 7 });
  return svg(380, r1(14 + 180 * 865 / 733 + 4), o);
}
function q3Graph() {
  const g = graph({ x0: 52, y0: 170, w: 250, h: 134, xm: 3.4, ym: 1.6, xticks: [0, 1, 2, 3], yticks: [0, 0.4, 0.8, 1.2], xname: 'CaCO₃(g)', yname: 'CO₂(g)', size: 12.5, yfmt: v => v.toFixed(1) });
  let o = g.g + line(g.X(0), g.Y(0), g.X(3.2), g.Y(1.408), { c: C.soft, w: 1.6, dash: '5 4' });
  [[1, 0.43], [2, 0.87], [3, 1.31]].forEach(([x, y]) => { o += dot(g.X(x), g.Y(y), 4.2, RED) + TS(g.X(x) + 6, g.Y(y) + 15, y.toFixed(2), { size: 12.2 }); });
  o += TS(g.X(1.4), g.Y(1.35), '점선: 이론값', { size: 12.2, w: 600, fill: C.soft }) + TS(g.X(1.4), g.Y(1.18), '●: 측정값', { size: 12.2, w: 600, fill: RED });
  return svg(360, 210, o);
}

// ── 융합 읽기
function st1Airbag() {
  const car = (x, y) => path(`M${x} ${y}h16l14-22h44l18 22h16q8 0 8 9v12h-116z`, { fill: '#4e9a77', w: 1.4 }) + circ(x + 24, y + 23, 10, '#3b4046') + circ(x + 24, y + 23, 4, '#d5dade') + circ(x + 92, y + 23, 10, '#3b4046') + circ(x + 92, y + 23, 4, '#d5dade');
  let o = box(2, 4, 166, 140, { fill: '#f7f2e7', c: C.line }) + rect(148, 40, 14, 76, '#8a6a45') + car(24, 80) + path('M140 68l8 8-10 2 9 8', { c: RED, w: 2.4 });
  o += T(85, 24, '① 충돌', { size: 13.5 }) + T(85, 136, '감지 장치가 알아챔', { size: 12.2, w: 600 });
  o += A(172, 74, 190, 74, { w: 2.4 });
  o += box(194, 4, 138, 140, { fill: '#fbeedd', c: amber }) + T(263, 24, '② 분해 반응', { size: 13.5 }) + flowBox(263, 58, 104, 30, ['2Na\u2060N₃'], { fill: '#fff', c: amber, size: 13.5 }) + A(263, 75, 263, 94, { w: 2 }) + T(263, 112, '2Na + 3N₂', { size: 14, fill: blue }) + T(263, 134, '전기 신호로 시작', { size: 12.2, w: 600 });
  o += A(336, 74, 354, 74, { w: 2.4 });
  o += box(358, 4, 160, 140, { fill: '#e8eefb', c: blue }) + T(438, 24, '③ 부풀기', { size: 13.5 });
  o += circ(446, 82, 40, '#fff', `stroke="${C.ink}" stroke-width="1.6"`) + path('M486 60l14-8v60l-14-8', { fill: '#aab1b9', w: 1.4 }) + circ(394, 70, 12, C.skin, `stroke="${C.ink}" stroke-width="1.2"`) + path('M394 82q-6 20 2 40', { c: '#3d6fa5', w: 9 });
  o += T(438, 136, 'N₂가 주머니를 채움', { size: 12.2, w: 600 });
  return svg(520, 150, o);
}

export const FIGC = {
  map, c1Haber, c1Aspirin, c1Polymer, c1Catalyst, c2Dozen, c2Moles, c2Convert, c2Molecule, c2Boxes, c2Density, c3Balance, c3Coef, c3Ratio, c3Flow, c3Limit,
  q1Chart: fitQ(q1Chart), q2Scale: fitQ(q2Scale), q3Setup: fitQ(q3Setup), q3Graph: fitQ(q3Graph), st1Airbag,
};
