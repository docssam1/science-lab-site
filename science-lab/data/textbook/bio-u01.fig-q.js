// 생명과학 1단원 문제 그림(유형·내신·실력·평가). 문제에서 묻는 이름과 답은 그림에 적지 않는다.
import { C, svg, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, graph, fitQ, person, photo, put, card, RED, BLUE, GRN, BROWN, PURPLE } from './bio-u01.fig-lib.js';
import { circuit, integ, hrGraph, glu, eco, carbon, nitro, growth, paramecium, prey, bars } from './bio-u01.fig-c.js';

// ── 1. 생명의 특성과 구성 단계
const bacterium = (x, y, w, h) => box(x, y, w, h, { fill: '#e9f3cf', c: '#5f7f2a', sw: 3, rx: h / 2 }) + box(x + 6, y + 6, w - 12, h - 12, { fill: 'none', c: '#8aa84c', sw: 1.2, rx: (h - 12) / 2 })
  + path(`M${x + w * 0.62} ${y + h * 0.5}c10 -12 24 -6 18 4s-20 12 -12 -2 26 -10 30 2 -14 16 -24 10`, { c: PURPLE, w: 2 });
const t1Phage = () => {
  const s = put.fit('virus-phage', 120, 0, 120, 140);
  let o = bacterium(50, 120, 260, 76) + s.g;
  o += path('M180 132C178 148 190 156 182 172', { c: '#e0a100', w: 2.6 }) + A(183, 166, 180, 176, { c: '#e0a100', w: 2.6, head: 8 });
  o += TS(254, 40, '박테리오파지', { size: 13 }) + line(252, 36, 216, 40, { c: C.soft, w: 0.9 }) + TS(300, 102, '세균', { size: 13 }) + line(298, 100, 284, 126, { c: C.soft, w: 0.9 });
  return svg(360, 204, o);
};
const t1Stages = () => {
  const items = [['stomach', '(가)'], ['muscle-cell', '(나)'], ['human-body', '(다)'], ['digestive', '(라)'], ['muscle-tissue', '(마)']];
  const bw = 88, gap = 9;
  let o = '';
  items.forEach(([n, t], i) => {
    const x = i * (bw + gap) + 2;
    o += box(x, 2, bw, 158, { fill: '#fffdf8', c: C.line, sw: 1, rx: 9 }) + photo(n, x + 4, 8, bw - 8, 122) + T(x + bw / 2, 150, t, { size: 14 });
  });
  return svg(480, 164, o);
};
const d1VirusCut = () => {
  const s = put.fit('virus-cut', 50, 4, 190, 180);
  let o = s.g;
  const [sx, sy] = s.at('shell'), [gx, gy] = s.at('genome');
  o += line(sx, sy, 262, 38, { c: C.soft, w: 0.9 }) + dot(sx, sy, 2.4) + TS(266, 42, '㉠', { size: 15 });
  o += line(gx, gy, 262, 128, { c: C.soft, w: 0.9 }) + dot(gx, gy, 2.4) + TS(266, 132, '㉡', { size: 15 });
  return svg(300, 190, o);
};
const d1Plant = () => {
  const names = ['표피 세포', '표피 조직', '㉠', '잎', '해바라기'];
  const draws = ['epidermal-cell', 'epidermis', null, 'leaf', 'whole-plant'];
  const bw = 88, gap = 9;
  let o = '';
  names.forEach((n, i) => {
    const x = i * (bw + gap) + 2;
    o += box(x, 2, bw, 134, { fill: i === 2 ? '#fff9e8' : '#fffdf8', c: C.line, sw: 1, rx: 9 });
    if (draws[i]) o += photo(draws[i], x + 4, 10, bw - 8, 92);
    else {
      const cx = x + bw / 2, cy = 56, w = bw - 14, h = 74;
      o += path(`M${cx - w * 0.46} ${cy}C${cx - w * 0.2} ${cy - h * 0.46} ${cx + w * 0.22} ${cy - h * 0.44} ${cx + w * 0.48} ${cy}C${cx + w * 0.22} ${cy + h * 0.44} ${cx - w * 0.2} ${cy + h * 0.46} ${cx - w * 0.46} ${cy}z`, { fill: '#cfeab0', c: '#3d7a2f', w: 4 }) + line(cx - w * 0.46, cy, cx + w * 0.42, cy, { c: '#6a9d4a', w: 1.4 });
    }
    o += T(x + bw / 2, 124, n, { size: 13.5 });
    if (i < 4) o += A(x + bw + 0.5, 62, x + bw + gap - 0.5, 62, { c: C.soft, w: 2, head: 6 });
  });
  return svg(480, 140, o);
};
const e1Phage = () => {
  const G = graph({ x0: 58, y0: 150, w: 290, h: 118, xm: 60, ym: 110, xticks: [0, 10, 20, 30, 40, 50, 60], yticks: [], xname: '시간(분)', yname: '배양액 속 파지 수(상대값)' });
  const pts = [[0, 8], [10, 8], [20, 8], [23, 20], [26, 62], [30, 90], [40, 92], [60, 92]];
  return svg(400, 188, G.g + poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c: PURPLE, w: 2.8 }));
};
const e1Levels = () => {
  let o = '';
  const row = (y, label, items) => {
    o += TS(2, y + 5, label, { size: 13, fill: label === '식물' ? GRN : '#a85d16' });
    items.forEach((t, i) => { const x = 44 + i * 88; o += card(x, y - 16, 70, 32, t, { fill: t === '세포' ? '#f4efe2' : '#fff', size: 13.5 }); if (i < items.length - 1) o += A(x + 71, y, x + 87, y, { c: C.soft, w: 2, head: 7 }); });
  };
  row(26, '식물', ['세포', '(가)', '(나)', '(다)', '(마)']);
  row(76, '동물', ['세포', '(가)', '(다)', '(라)', '(마)']);
  return svg(480, 98, o);
};

// ── 2. 물질대사와 기관계
const energyPanel = (x, up, title) => {
  const y0 = 140, hi = 48, lo = 104, a = up ? lo : hi, b = up ? hi : lo;
  let o = A(x + 22, y0, x + 22, 18, { w: 1.4, head: 8 }) + A(x + 22, y0, x + 210, y0, { w: 1.4, head: 8 }) + TS(x + 8, 13, '에너지', { size: 12 }) + TE(x + 212, y0 + 16, '반응의 진행', { size: 12 });
  o += path(`M${x + 30} ${a}H${x + 64}C${x + 100} ${a} ${x + 96} 26 ${x + 120} 26C${x + 146} 26 ${x + 140} ${b} ${x + 174} ${b}H${x + 208}`, { c: C.ink, w: 2.8 });
  o += T(x + 50, a + (up ? 20 : -8), '반응물', { size: 12 }) + T(x + 190, b + (up ? -8 : 20), '생성물', { size: 12 });
  return o + T(x + 120, 178, title, { size: 14 });
};
const energy2 = () => svg(480, 184, energyPanel(2, true, '(가)') + energyPanel(244, false, '(나)'));
const t2Energy = energy2, d2Energy = energy2, x6Energy = energy2;
const t2Atp = () => {
  let o = card(52, 60, 100, 46, '㉠', { fill: '#e6f1ea', c: GRN, size: 17 }) + card(326, 60, 100, 46, ['㉡', '+ 인산'], { fill: '#fff4dd', c: '#a85d16', size: 13.5 });
  o += Q(112, 56, 240, 0, 372, 56, { c: C.ink, w: 3 }) + T(242, 40, '(가)', { size: 14 }) + TE(478, 20, '생명 활동', { size: 13 }) + A(352, 30, 410, 24, { c: RED, w: 2, dash: '5 3' });
  o += Q(368, 110, 240, 168, 110, 110, { c: C.ink, w: 3 }) + T(240, 132, '(나)', { size: 14 }) + T(72, 166, '세포 호흡', { size: 13 }) + A(110, 160, 176, 148, { c: GRN, w: 2, dash: '5 3' });
  return svg(480, 176, o);
};
const t2Systems = () => svg(480, 270, integ({ names: false, marks: true }));
const x10Flow = () => {
  let o = integ({ names: true, marks: true });
  o += T(284, 52, '(가)', { size: 14, fill: RED }) + T(346, 92, '(나)', { size: 14, fill: RED }) + T(190, 58, '(다)', { size: 14, fill: RED }) + T(128, 170, '(라)', { size: 14, fill: RED });
  return svg(480, 270, o);
};
const d2Digest = () => {
  const s = put.fit('body-digest', 60, 2, 150, 300);
  let o = s.g;
  [['liver', '㉠', -1, 160], ['stomach', '㉡', 1, 168], ['pancreas', '㉢', 1, 212], ['small', '㉣', -1, 236]].forEach(([a, t, side, y]) => {
    const [x, py] = s.at(a), tx = side < 0 ? 44 : 230;
    o += line(x, py, tx + (side < 0 ? 6 : -6), y - 5, { c: C.soft, w: 0.9 }) + dot(x, py, 2.4) + T(tx, y, t, { size: 15, anchor: side < 0 ? 'end' : 'start' });
  });
  return svg(280, 306, o);
};
const d2Villus = () => {
  const s = put.fit('villus', 70, 4, 130, 240);
  let o = s.g;
  const [cx, cy] = s.at('capillary'), [lx, ly] = s.at('lacteal');
  o += line(cx, cy, 222, cy - 24, { c: C.soft, w: 0.9 }) + dot(cx, cy, 2.4) + TS(226, cy - 20, '㉠', { size: 15 });
  o += line(lx, ly, 52, ly + 14, { c: C.soft, w: 0.9 }) + dot(lx, ly, 2.4) + TE(46, ly + 20, '㉡', { size: 15 });
  return svg(270, 250, o);
};
const d2Circ = () => svg(400, 276, circuit({ colored: false, marks: ['㉠', '㉡', '㉢', '㉣'] }));
const d2Nephron = () => {
  const s = put.fit('nephron', 30, 4, 300, 230);
  let o = s.g;
  [['glomerulus', '㉠', 52, 14], ['capsule', '㉡', 66, 154], ['tubule', '㉢', 226, 14]].forEach(([a, t, tx, ty]) => {
    const [x, y] = s.at(a);
    o += line(x, y, tx, ty < y ? ty + 4 : ty - 12, { c: C.soft, w: 0.9 }) + dot(x, y, 2.4) + T(tx, ty, t, { size: 15 });
  });
  return svg(350, 240, o);
};
const d2Exercise = () => svg(440, 196, hrGraph([[0, 72], [5, 72], [8, 118], [11, 134], [15, 140], [20, 140], [22, 112], [25, 92], [30, 80], [35, 74]], { phases: true }));
const ball3 = (x, y, n) => Array.from({ length: n }, (_, i) => circ(x + i * 19, y, 9, '#F6C445', `stroke="${C.ink}" stroke-width="1"`) + T(x + i * 19, y + 4, 'P', { size: 11, halo: '' })).join('');
const e2Atp = () => {
  const mol = (x, n, tag_) => box(x, 40, 70, 30, { fill: '#e8eefb', c: BLUE, rx: 7 }) + T(x + 35, 59, '아데노신', { size: 11.5, halo: '' }) + line(x + 70, 55, x + 79, 55, { w: 1.5 }) + ball3(x + 88, 55, n) + T(x + 66, 92, tag_, { size: 16 });
  let o = mol(20, 3, '㉠') + mol(300, 2, '㉡') + circ(448, 55, 9, '#F6C445', `stroke="${C.ink}" stroke-width="1"`) + T(448, 59, 'P', { size: 11, halo: '' }) + T(432, 59, '+', { size: 14 });
  o += Q(120, 30, 230, -8, 334, 30, { c: C.ink, w: 3 }) + T(232, 28, '(가)', { size: 14 }) + Q(330, 104, 230, 150, 130, 104, { c: C.ink, w: 3 }) + T(232, 116, '(나)', { size: 14 });
  return svg(480, 138, o);
};
const e2Enzyme = () => {
  const G = graph({ x0: 52, y0: 160, w: 300, h: 130, xm: 20, ym: 110, xticks: [], yticks: [], xname: '시간', yname: '물질의 양(상대값)', grid: false });
  const pts = f => Array.from({ length: 81 }, (_, i) => i / 4).map(t => [G.X(t), G.Y(f(t))]);
  const k = t => 100 * Math.exp(-0.34 * t), t0 = 10;
  const m = t => 100 - k(t), mm = t => t < t0 ? m(t) : m(t0) * Math.exp(-0.45 * (t - t0)), g = t => t < t0 ? 0 : m(t0) - mm(t);
  let o = G.g + line(G.X(t0), G.Y(0), G.X(t0), G.Y(105), { c: C.soft, w: 1, dash: '4 3' }) + T(G.X(t0), G.Y(0) + 15, 't', { size: 13 });
  o += poly(pts(k), { c: BLUE, w: 2.6 }) + poly(pts(mm), { c: RED, w: 2.6 }) + poly(pts(g), { c: GRN, w: 2.6, dash: '7 3' });
  o += TS(G.X(1.4), G.Y(k(1.4)) - 8, '㉠', { size: 15, fill: BLUE }) + T(G.X(8), G.Y(m(8)) - 10, '㉡', { size: 15, fill: RED }) + T(G.X(18), G.Y(g(18)) - 10, '㉢', { size: 15, fill: GRN });
  return svg(390, 186, o);
};
const e2Circ = () => {
  let o = card(150, 6, 120, 34, '폐', { fill: '#eef4ff', c: BLUE, size: 14 }) + card(146, 98, 128, 44, '심장', { fill: '#fdf1ee', c: '#b0443c', size: 14 });
  o += card(150, 192, 100, 30, '간', { fill: '#fff4dd', c: '#a85d16' }) + card(300, 192, 100, 30, '소장', { fill: '#fff4dd', c: '#a85d16' }) + card(200, 262, 120, 30, '콩팥', { fill: '#eef6e8', c: GRN });
  o += path('M176 98V40', { w: 3 }) + A(176, 72, 176, 56, { w: 3 }) + TE(166, 74, '㉡', { size: 16 });
  o += path('M244 40V98', { w: 3 }) + A(244, 66, 244, 82, { w: 3 }) + TS(254, 74, '㉠', { size: 16 });
  o += path('M274 120H440V277H320', { w: 3 }) + A(440, 140, 440, 170, { w: 3 }) + A(440, 207, 404, 207, { w: 2.6 }) + A(352, 277, 322, 277, { w: 2.6 });
  o += line(300, 207, 252, 207, { w: 2.6 }) + A(285, 207, 260, 207, { w: 2.6 }) + A(440, 248, 440, 260, { w: 2.6 });
  o += path('M150 207H70V120H146', { w: 3 }) + A(70, 175, 70, 150, { w: 3 }) + path('M200 277H70V207', { w: 3 });
  return svg(480, 300, o);
};
const e3Sleep = () => bars(['5시간 미만', '5~6시간', '7~8시간', '9시간 이상'], [40, 33, 25, 27], { ymax: 45, yticks: [10, 20, 30, 40], yname: '비만 비율(%)', xname: '하루 평균 잠 시간' });
const x15Drink = () => bars(['0회', '1~2회', '3~4회', '5회 이상'], [79, 81, 84, 87], { ymax: 100, yticks: [20, 40, 60, 80, 100], yname: '평균 허리둘레(cm)', xname: '일주일에 마신 당류 음료 횟수' });

// ── 3. 대사성 질환
const t3Glucose = () => svg(440, 200, glu([['B', RED, [[0, 140], [30, 215], [60, 250], [90, 232], [120, 210]]], ['A', BLUE, [[0, 92], [30, 142], [60, 125], [90, 104], [120, 94]]]], { w: 330 }));
const t3Card = () => {
  let o = box(8, 6, 216, 178, { fill: '#fffdf8', c: C.line, sw: 1.2, rx: 12 }) + T(116, 30, '대사증후군 확인 항목', { size: 13.5 });
  ['허리둘레', '혈압', '공복 혈당', '중성 지방', 'HDL 콜레스테롤'].forEach((t, i) => { const y = 46 + i * 26; o += box(24, y, 17, 17, { fill: '#fff', c: C.ink, sw: 1.2, rx: 3 }) + TS(52, y + 14, t, { size: 13.5 }); });
  return svg(232, 190, o);
};
const t3Survey = () => {
  let o = box(6, 6, 222, 150, { fill: '#fff4dd', c: '#a85d16', sw: 1.2, rx: 10 }) + box(252, 6, 222, 150, { fill: '#eef4ff', c: BLUE, sw: 1.2, rx: 10 });
  o += T(117, 30, '아침을 먹은 학생', { size: 13.5 }) + T(363, 30, '아침을 먹지 않은 학생', { size: 13.5 });
  [70, 165].forEach((x, i) => { o += person(x, 128, 62, i ? '#3D6FA5' : '#2f7d5c'); });
  [316, 411].forEach((x, i) => { o += person(x, 128, 62, i ? '#a85d16' : '#7b4a9a'); });
  o += T(117, 146, '오전 검사', { size: 12.5 }) + T(363, 146, '오전 검사', { size: 12.5 });
  o += A(230, 80, 250, 80, { c: C.soft, w: 2.4, head: 8 }) + A(250, 96, 230, 96, { c: C.soft, w: 2.4, head: 8 }) + T(240, 176, '같은 검사를 같은 시각에', { size: 12.5 });
  return svg(480, 184, o);
};
const d3Artery = () => {
  const s = put.fit('arteries', 4, 2, 472, 150);
  const [ax] = s.at('a'), [bx] = s.at('b');
  return svg(480, 176, s.g + T(ax, 170, '(가)', { size: 14 }) + T(bx, 170, '(나)', { size: 14 }));
};
const d3Glucose = () => svg(440, 200, glu([['(나)', RED, [[0, 150], [30, 220], [60, 258], [90, 248], [120, 230]]], ['(가)', BLUE, [[0, 88], [30, 138], [60, 124], [90, 102], [120, 90]]]], { w: 330 }));
const twoGlu = (gl, ins, { iy = 'ㅤ' } = {}) => {
  const left = graph({ x0: 44, y0: 156, w: 160, h: 124, xm: 120, ym: 300, xticks: [0, 60, 120], yticks: [100, 200, 300], xname: '분', yname: '혈당량(mg/dL)' });
  const right = graph({ x0: 284, y0: 156, w: 150, h: 124, xm: 120, ym: 110, xticks: [0, 60, 120], yticks: [], xname: '분', yname: '인슐린 농도(상대값)' });
  let o = left.g + right.g;
  gl.forEach(([n, c, pts, dash]) => { o += poly(pts.map(([x, y]) => [left.X(x), left.Y(y)]), { c, w: 2.4, dash }); const [x, y] = pts[pts.length - 1]; o += TS(left.X(x) + 5, left.Y(y) + 4, n, { size: 13, fill: c }); });
  ins.forEach(([n, c, pts, dash]) => { o += poly(pts.map(([x, y]) => [right.X(x), right.Y(y)]), { c, w: 2.4, dash }); const [x, y] = pts[pts.length - 1]; o += TS(right.X(x) + 5, right.Y(y) + 4, n, { size: 13, fill: c }); });
  return svg(480, 184, o);
};
const e3Insulin = () => twoGlu(
  [['A', BLUE, [[0, 90], [30, 160], [60, 130], [90, 100], [120, 90]]], ['B', RED, [[0, 180], [30, 250], [60, 275], [90, 270], [120, 260]], '7 3']],
  [['A', BLUE, [[0, 15], [30, 85], [60, 60], [90, 34], [120, 24]]], ['B', RED, [[0, 8], [30, 12], [60, 13], [90, 11], [120, 9]], '7 3']]);
const y4Ogtt = () => twoGlu(
  [['B', RED, [[0, 170], [30, 250], [60, 285], [90, 275], [120, 260]], '7 3'], ['C', GRN, [[0, 135], [30, 215], [60, 240], [90, 228], [120, 205]], '2 3'], ['A', BLUE, [[0, 90], [30, 140], [60, 120], [90, 100], [120, 90]]]],
  [['C', GRN, [[0, 45], [30, 95], [60, 100], [90, 88], [120, 70]], '2 3'], ['A', BLUE, [[0, 15], [30, 62], [60, 48], [90, 28], [120, 17]]], ['B', RED, [[0, 4], [30, 5], [60, 5], [90, 4], [120, 3]], '7 3']]);
const x12Glucose = () => svg(440, 200, glu([['A', RED, [[0, 118], [30, 205], [60, 250], [90, 240], [120, 220]]], ['B', '#a85d16', [[0, 108], [30, 180], [60, 205], [90, 188], [120, 170]], '7 3'], ['건강', BLUE, [[0, 88], [30, 140], [60, 122], [90, 102], [120, 92]]]], { w: 330 }));

// ── 4. 생태계
const t4Relations = () => svg(480, 248, eco({ marks: ['㉠', '㉡', '㉢'] }));
const d4Relations = t4Relations, x17Eco = t4Relations;
const t4Pyramid = () => {
  const s = put.fit('pyramid', 4, 4, 320, 170);
  let o = s.g;
  [['right1', '생산자 1000'], ['right2', '1차 소비자 100'], ['right3', '2차 소비자 15'], ['right4', '3차 소비자 3']].forEach(([a, t], i) => {
    const [x, y] = s.at(a), ty = 150 - i * 38;
    o += line(x, y, 334, ty - 4, { c: C.soft, w: 0.9 }) + dot(x, y, 2.2) + TS(336, ty, t, { size: 13 });
  });
  return svg(460, 178, o);
};
const t4Growth = () => svg(470, 188, growth({ names: ['㉠', '㉡'], cap: '', resist: '', regions: true }));
const d4Growth = () => svg(420, 188, growth({ names: ['(가)', '(나)'], cap: 'X', resist: '' }));
const d4Carbon = () => svg(480, 268, carbon({ labels: ['(가)', '', '', ''], extra: false }));
const x18Carbon = () => svg(480, 268, carbon({ labels: ['(가)', '(나)', '(다)', '(라)'], extra: false }));
const d4Nitro = () => svg(480, 268, nitro({ labels: ['㉠', '㉡', '㉢'] }));
const d4Paramecium = () => svg(480, 220, paramecium());
const e4Budget = () => {
  let o = card(8, 62, 136, 44, ['1차 소비자가', '먹은 것 100'], { fill: '#fde6b8', c: '#a85d16', size: 13 });
  o += A(146, 76, 226, 30, { c: C.ink, w: 3 }) + card(228, 8, 140, 36, '배설물 (가)', { fill: '#f4efe2', size: 13.5 }) + A(146, 84, 226, 84, { c: C.ink, w: 3 }) + card(228, 66, 140, 36, '호흡 30', { fill: '#fdeceb', c: RED, size: 13.5 });
  o += A(146, 92, 226, 138, { c: C.ink, w: 3 }) + card(228, 122, 140, 36, '(다) 저장 30', { fill: '#e6f1ea', c: GRN, size: 13.5 }) + A(370, 140, 404, 140, { c: GRN, w: 2.6 }) + TS(408, 138, '다음', { size: 12.5 }) + TS(408, 154, '단계', { size: 12.5 });
  return svg(460, 168, o);
};
const e4Growth = () => {
  const G = graph({ x0: 44, y0: 156, w: 320, h: 130, xm: 20, ym: 110, xticks: [], yticks: [], yname: '개체 수', xname: '시간', grid: false });
  const pts = f => Array.from({ length: 81 }, (_, i) => i / 4).map(t => [G.X(t), G.Y(f(t))]);
  const a = t => 46 / (1 + Math.exp(-1.0 * (t - 6))), b = t => 92 / (1 + Math.exp(-0.72 * (t - 8.5)));
  let o = G.g + poly(pts(a), { c: BLUE, w: 2.6 }) + poly(pts(b), { c: RED, w: 2.6 }) + line(G.X(14), G.Y(0), G.X(14), G.Y(100), { c: C.soft, w: 1, dash: '4 3' }) + T(G.X(14), G.Y(0) + 15, 't', { size: 13 });
  o += TS(G.X(20) + 4, G.Y(b(20)) + 4, '(나)', { size: 13, fill: RED }) + TS(G.X(20) + 4, G.Y(a(20)) + 4, '(가)', { size: 13, fill: BLUE });
  return svg(410, 180, o);
};
const e4Prey = () => svg(480, 184, prey());
const x19Pyramid = () => {
  let o = '';
  [['생산자 1000', 300, '#cfeab0'], ['1차 소비자 100', 220, '#fde6b8'], ['2차 소비자 12', 140, '#f9d0a8'], ['3차 소비자', 70, '#f5bcb4']].forEach(([t, w, f], i) => {
    const y = 118 - i * 36;
    o += box(180 - w / 2, y, w, 34, { fill: f, c: C.ink, sw: 1, rx: 4 });
    o += i < 2 ? T(180, y + 22, t, { size: 13, halo: '' }) : TS(180 + w / 2 + 10, y + 22, t, { size: 13 });
  });
  return svg(360, 156, o);
};
const x21Growth = () => {
  const G = graph({ x0: 58, y0: 156, w: 300, h: 128, xm: 20, ym: 1000, xticks: [], yticks: [200, 400, 600, 800], yname: '개체 수(마리)', xname: '시간' });
  const f = t => 800 / (1 + Math.exp(-0.62 * (t - 8)));
  let o = G.g + poly(Array.from({ length: 81 }, (_, i) => i / 4).map(t => [G.X(t), G.Y(f(t))]), { c: BLUE, w: 2.8 });
  for (const [t, n] of [[8, 't₁'], [17, 't₂']]) o += line(G.X(t), G.Y(0), G.X(t), G.Y(f(t)), { c: C.soft, w: 1, dash: '4 3' }) + line(G.X(0), G.Y(f(t)), G.X(t), G.Y(f(t)), { c: C.soft, w: 1, dash: '4 3' }) + dot(G.X(t), G.Y(f(t)), 3.4, RED) + T(G.X(t), G.Y(0) + 16, n, { size: 13 });
  return svg(390, 182, o);
};
const x24Portal = () => bars(['직후 간문맥', '직후 간정맥', '2시간 간문맥', '2시간 간정맥'], [170, 130, 85, 100], { ymax: 200, yticks: [50, 100, 150, 200], yname: '혈당량(mg/dL)', c: ['#e58a70', '#7FA6C9', '#e58a70', '#7FA6C9'] });
const x7Atp = () => {
  let o = box(8, 26, 140, 112, { fill: '#fdf1ee', c: '#b0443c', sw: 1.2, rx: 10 }) + photo('mitochondrion', 16, 46, 124, 62) + T(78, 130, '(가) 미토콘드리아', { size: 12.5 });
  o += box(352, 26, 120, 112, { fill: '#eef6e8', c: GRN, sw: 1.2, rx: 10 }) + photo('muscle-cell', 358, 62, 108, 40) + T(412, 130, '(나) 근육 수축', { size: 12.5 });
  o += card(214, 14, 76, 32, 'ATP', { fill: '#e6f1ea', c: GRN, size: 14 }) + card(202, 116, 100, 32, 'ADP + 인산', { fill: '#fff4dd', c: '#a85d16', size: 12.5 });
  o += Q(220, 114, 176, 80, 220, 48, { c: C.ink, w: 2.4 }) + Q(284, 48, 328, 80, 284, 114, { c: C.ink, w: 2.4 });
  o += A(150, 82, 192, 82, { c: '#a85d16', w: 4 }) + T(170, 72, '에너지', { size: 12 }) + A(308, 82, 350, 82, { c: '#a85d16', w: 4 }) + T(332, 72, '에너지', { size: 12 });
  return svg(480, 156, o);
};
const x8Temp = () => {
  const G = graph({ x0: 58, y0: 156, w: 300, h: 128, xm: 20, ym: 110, xticks: [0, 5, 10, 15, 20], yticks: [20, 40, 60, 80, 100], yname: '남은 녹말의 양(%)', xname: '시간(분)' });
  const pts = f => Array.from({ length: 81 }, (_, i) => i / 4).map(t => [G.X(t), G.Y(f(t))]);
  const a = t => 100 * Math.exp(-0.32 * t), b = t => 100 * Math.exp(-0.038 * t), c = t => 100 - 0.12 * t;
  let o = G.g + poly(pts(a), { c: RED, w: 2.6 }) + poly(pts(b), { c: BLUE, w: 2.6, dash: '7 3' }) + poly(pts(c), { c: GRN, w: 2.6, dash: '2 3' });
  o += TS(G.X(20) + 5, G.Y(a(20)) + 4, 'A', { size: 14, fill: RED }) + TS(G.X(20) + 5, G.Y(b(20)) + 4, 'B', { size: 14, fill: BLUE }) + TS(G.X(20) + 5, G.Y(c(20)) + 4, 'C', { size: 14, fill: GRN });
  return svg(390, 182, o);
};
const y1Lysis = () => {
  const G = graph({ x0: 44, y0: 156, w: 320, h: 128, xm: 60, ym: 110, xticks: [0, 10, 20, 30, 40, 50, 60], yticks: [], xname: '시간(분)', yname: '수(상대값)' });
  const poly_ = (pts, c, dash) => poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c, w: 2.6, dash });
  let o = G.g + poly_([[0, 70], [10, 72], [20, 74], [25, 62], [30, 30], [35, 14], [45, 10], [60, 10]], GRN, '') + poly_([[0, 6], [20, 6], [24, 14], [28, 45], [32, 82], [36, 92], [45, 94], [60, 94]], PURPLE, '7 3');
  o += TS(G.X(2), G.Y(70) - 10, '살아 있는 세균', { size: 12.5, fill: GRN }) + TS(G.X(38), G.Y(94) - 8, '바이러스', { size: 12.5, fill: PURPLE });
  return svg(420, 184, o);
};
const y2Oxygen = () => {
  const G = graph({ x0: 58, y0: 156, w: 290, h: 126, xm: 12, ym: 3, xticks: [0, 2, 4, 6, 8, 10, 12], yticks: [1, 2, 3], xname: '시간(분)', yname: '근육의 산소 소비량(L/분)' });
  const pts = [[0, 0.3], [2, 0.3], [3, 1.4], [4, 2.1], [6, 2.45], [9, 2.5], [12, 2.5]];
  let o = G.g + line(G.X(2), G.Y(0), G.X(2), G.Y(2.9), { c: C.soft, w: 1, dash: '4 3' }) + T(G.X(2), G.Y(2.9) - 2, '달리기 시작', { size: 12 });
  return svg(390, 182, o + poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c: RED, w: 2.8 }));
};
const pot = (x, big, nodules) => {
  let o = path(`M${x + 16} 128h108l-12 50h-84z`, { fill: '#c98a5a', c: C.ink, w: 1.4 }) + rect(x + 10, 120, 120, 12, '#b97a4a', `rx="3" stroke="${C.ink}" stroke-width="1.2"`) + rect(x + 18, 116, 104, 6, '#6b4a33');
  const cx = x + 70, top = big ? 24 : 74;
  o += line(cx, 118, cx, top, { c: '#3f7f34', w: big ? 4 : 2.6 });
  const leaf = (lx, ly, r, d) => `<ellipse cx="${lx}" cy="${ly}" rx="${r}" ry="${r * 0.55}" transform="rotate(${d} ${lx} ${ly})" fill="${big ? '#3f9a45' : '#b3c65a'}" stroke="#2f6e2a" stroke-width="1"/>`;
  if (big) for (const [dy, r] of [[88, 18], [68, 18], [48, 16], [28, 13]]) o += leaf(cx - 20, dy, r, 25) + leaf(cx + 20, dy, r, -25);
  else for (const [dy, r] of [[96, 11], [80, 9]]) o += leaf(cx - 12, dy, r, 25) + leaf(cx + 12, dy, r, -25);
  o += path(`M${cx} 132q-8 14 -22 24M${cx} 134q4 14 -4 34M${cx} 132q10 14 24 22M${cx - 8} 146q-14 4 -18 18M${cx + 8} 146q4 14 14 22`, { c: '#f2e4c4', w: 2.4 });
  if (nodules) o += [[52, 154], [62, 164], [96, 150], [82, 160], [58, 146], [74, 148]].map(([a, b]) => circ(x + a, b, 4.5, '#e7788a', `stroke="${C.ink}" stroke-width=".8"`)).join('');
  return o;
};
const y6Legume = () => {
  let o = pot(20, false, false) + pot(230, true, true);
  o += T(90, 196, '(가) 멸균한 흙', { size: 13 }) + T(300, 196, '(나) 뿌리혹박테리아를 넣은 흙', { size: 13 });
  o += T(90, 214, '건조 질량 2.1 g · 단백질 11 %', { size: 12 }) + T(300, 214, '건조 질량 5.6 g · 단백질 22 %', { size: 12 });
  return svg(410, 224, o);
};
const y7Mutual = () => {
  const G = graph({ x0: 52, y0: 156, w: 300, h: 126, xm: 2, ym: 220, xticks: [], yticks: [50, 100, 150, 200], yname: '최대 개체 수' });
  let o = G.g;
  [['종 A', [100, 180]], ['종 B', [80, 150]]].forEach(([n, v], i) => {
    const cx = G.X(i + 0.5);
    v.forEach((val, k) => { const x = cx - 46 + k * 48; o += rect(x, G.Y(val), 40, G.Y(0) - G.Y(val), k ? '#4E9A77' : '#c9bda2', `stroke="${C.ink}" stroke-width="1"`) + T(x + 20, G.Y(val) - 6, val, { size: 12 }); });
    o += T(cx, 174, n, { size: 13 });
  });
  o += rect(364, 46, 14, 14, '#c9bda2', `stroke="${C.ink}" stroke-width="1"`) + TS(384, 58, '따로', { size: 12.5 }) + rect(364, 68, 14, 14, '#4E9A77', `stroke="${C.ink}" stroke-width="1"`) + TS(384, 80, '함께', { size: 12.5 });
  return svg(430, 184, o);
};
const y8Barnacle = () => {
  const rock = x => path(`M${x + 10} 24L${x + 74} 24L${x + 146} 178L${x + 10} 178z`, { fill: '#b9b2a6', c: C.ink, w: 1.4 }) + rect(x + 10, 140, 200, 38, '#8cc3e6', 'opacity=".55"') + TS(x + 156, 138, '밀물 때', { size: 11.5 }) + TS(x + 156, 152, '물 높이', { size: 11.5 });
  const xs = (x, y0, y1) => Array.from({ length: Math.round((y1 - y0) / 14) + 1 }, (_, i) => y0 + i * 14).map((y, i) => { const edge = x + 74 + (y - 24) * 0.468; return path(`M${edge - 17 - (i % 2) * 12} ${y + 6}l7 -10 7 10z`, { fill: '#fff', c: C.ink, w: 1.1 }); }).join('');
  const ys = (x, y0, y1) => Array.from({ length: Math.round((y1 - y0) / 14) + 1 }, (_, i) => y0 + i * 14).map((y, i) => circ(x + 74 + (y - 24) * 0.468 - 13 - (i % 2) * 12, y + 2, 6.5, '#c56a4a', `stroke="${C.ink}" stroke-width="1.1"`)).join('');
  let o = rock(0) + xs(0, 40, 82) + ys(0, 108, 164) + rock(240) + xs(240, 40, 164);
  o += T(98, 198, '평소', { size: 13 }) + T(338, 198, 'Y를 모두 떼어 낸 뒤', { size: 13 });
  o += path('M306 4l7 12h-14z', { fill: '#fff', c: C.ink, w: 1.1 }) + TS(320, 14, '따개비 X', { size: 12.5 }) + circ(408, 10, 6.5, '#c56a4a', `stroke="${C.ink}" stroke-width="1.1"`) + TS(420, 14, '따개비 Y', { size: 12.5 });
  return svg(480, 206, o);
};

const RAW = {
  t1Phage, t1Stages, d1VirusCut, d1Plant, e1Phage, e1Levels,
  t2Energy, t2Atp, t2Systems, d2Energy, d2Digest, d2Villus, d2Circ, d2Nephron, d2Exercise, e2Atp, e2Enzyme, e2Circ,
  t3Glucose, t3Card, t3Survey, d3Artery, d3Glucose, e3Insulin, e3Sleep,
  t4Relations, t4Pyramid, t4Growth, d4Relations, d4Carbon, d4Nitro, d4Growth, d4Paramecium, e4Budget, e4Growth, e4Prey,
  x6Energy, x7Atp, x8Temp, x10Flow, x12Glucose, x15Drink, x17Eco, x18Carbon, x19Pyramid, x21Growth, x24Portal,
  y1Lysis, y2Oxygen, y4Ogtt, y6Legume, y7Mutual, y8Barnacle,
};
export const FIGQ = Object.fromEntries(Object.entries(RAW).map(([k, f]) => [k, fitQ(f)]));
