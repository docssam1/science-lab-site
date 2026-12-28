// 생명과학 1단원 개념·탐구·정리 그림
import { C, svg, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, fitQ, person, photo, put, card, RED, BLUE, GRN, BROWN, PURPLE } from './bio-u01.fig-lib.js';

// ── 지도
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['생명의 특성', '#e6f1ea', '#2e7d52', ['세포로 구성', ['모든 생물은', '물질대사', '㉠'], '바이러스: 경계', '세포 → 생태계']],
    ['물질대사·기관계', '#e8eefb', '#2f5fb0', ['동화와 이화', ['에너지를 담는', 'ATP', '㉡'], ['기관계를 잇는', '순환계', '㉢'], '소화·호흡·배설']],
    ['대사성 질환', '#fbeedd', '#a85d16', ['당뇨병', '고혈압·지질', '대사증후군', '에너지 균형']],
    ['생태계', '#f2e8f6', '#7b4a9a', ['물질은 순환', ['한 방향으로 흐름', '에너지', '㉣'], '개체군 상호작용', '군집 상호작용']],
  ];
  const w = 108, gap = 16;
  let o = '';
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 198, { fill, c, sw: 1.3, rx: 10 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="10"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, head, { size: 13, fill: '#fff', halo: '' });
    let y = 39;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it;
        o += box(x + 6, y, w - 12, 40, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 15, pre, { size: 11.5, w: 600, halo: '' });
        if (blank) o += box(cx - 36, y + 20, 72, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, y + 33, answer ? word : mark, { size: 12, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, y + 33, word, { size: 12.5, fill: c, halo: '' });
        y += 44;
      } else { o += box(x + 6, y, w - 12, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 22, it, { size: 11.5, halo: '' }); y += 38; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: C.soft, w: 2.4, head: 7 });
  });
  return svg(480, 202, o);
}

// ── 1. 생명의 특성과 구성 단계
const c1Fox = () => {
  let o = photo('fox-arctic', 6, 6, 222, 140) + photo('fox-fennec', 252, 6, 222, 140);
  o += T(117, 164, '추운 북극의 여우: 작은 귀', { size: 12.5 }) + T(363, 164, '더운 사막의 여우: 큰 귀', { size: 12.5 });
  o += line(240, 14, 240, 170, { c: C.line, w: 1 });
  return svg(480, 172, o);
};
const c1Virus = () => {
  let o = photo('virus-spike', 2, 8, 140, 126) + photo('virus-cut', 150, 8, 150, 138, []) + photo('virus-phage', 345, 4, 130, 142);
  const s = put.fit('virus-cut', 150, 8, 150, 138);
  const [sx, sy] = s.at('shell'), [gx, gy] = s.at('genome');
  o += line(sx, sy, 290, 22, { c: C.soft, w: 0.9 }) + dot(sx, sy, 2.2) + TS(292, 24, '껍질·막', { size: 12 });
  o += line(gx, gy, 305, 118, { c: C.soft, w: 0.9 }) + dot(gx, gy, 2.2) + TS(300, 130, '유전 물질', { size: 12 });
  o += T(72, 160, '겉모양', { size: 12.5 }) + T(225, 160, '속 구조', { size: 12.5 }) + T(410, 160, '세균을 감염시키는 것', { size: 12.5 });
  return svg(480, 168, o);
};
const c1Size = () => {
  const x0 = 60, x1 = 450, X = v => x0 + (Math.log10(v) - 1) / 4 * (x1 - x0); // v: nm, 10 nm ~ 100 µm
  let o = A(x0 - 8, 96, x1 + 14, 96, { w: 1.4, head: 8 });
  for (const [v, l] of [[10, '10 nm'], [100, '100 nm'], [1000, '1 μm'], [10000, '10 μm'], [100000, '100 μm']]) o += line(X(v), 92, X(v), 100, { w: 1.1 }) + T(X(v), 116, l, { size: 12 });
  const bar = (a, b, y, c, label) => box(X(a), y, X(b) - X(a), 18, { fill: c, c: C.ink, sw: 1, rx: 6 }) + T((X(a) + X(b)) / 2, y + 13, label, { size: 12, halo: '', fill: C.ink });
  o += bar(20, 300, 22, '#e7b7d9', '바이러스') + bar(1000, 10000, 46, '#bfe0c4', '세균') + bar(10000, 100000, 68, '#f6d2b8', '동물 세포');
  o += T(x0 - 18, 100, '크기', { size: 12, anchor: 'end' });
  return svg(480, 124, o);
};
const c1Fusion = () => {
  let o = '';
  const cols = [['화학', '신약·백신', '#e8eefb', BLUE], ['물리학·공학', '의료 영상 장치', '#fbeedd', '#a85d16'], ['정보 기술·수학', '유전체 자료 분석', '#f2e8f6', PURPLE]];
  o += box(150, 4, 180, 30, { fill: '#e6f1ea', c: '#2e7d52', sw: 1.4, rx: 10 }) + T(240, 24, '생명과학', { size: 14, fill: '#1f5b3b', halo: '' });
  cols.forEach(([field, out, fill, c], i) => {
    const cx = 80 + i * 160;
    o += A(240, 36, cx, 62, { c: C.soft, w: 1.6, head: 7 }) + card(cx - 70, 64, 140, 28, '+ ' + field, { fill, c, size: 12.5 }) + A(cx, 94, cx, 112, { c, w: 2, head: 7 }) + card(cx - 70, 114, 140, 28, out, { fill: '#fff', c, size: 12.5 });
  });
  return svg(480, 148, o);
};
// 구성 단계 사슬: [그림, 이름, 단계, 상자 폭]
const chain = (items, w = 480, h = 190) => {
  const n = items.length, gap = 14, bw = (w - gap * (n - 1)) / n;
  let o = '';
  items.forEach(([name, label, level, draw], i) => {
    const x = i * (bw + gap);
    o += box(x, 2, bw, h - 4, { fill: '#fffdf8', c: C.line, sw: 1, rx: 9 });
    o += draw ? draw(x + 4, 8, bw - 8, h - 62) : photo(name, x + 4, 8, bw - 8, h - 62);
    o += T(x + bw / 2, h - 34, label, { size: 12.5 }) + T(x + bw / 2, h - 14, level, { size: 12, fill: GRN });
    if (i < n - 1) o += A(x + bw + 1, h / 2 - 20, x + bw + gap - 1, h / 2 - 20, { c: C.soft, w: 2.2, head: 7 });
  });
  return svg(w, h, o);
};
const c1Animal = () => chain([['muscle-cell', '근육 세포', '세포'], ['muscle-tissue', '근육 조직', '조직'], ['stomach', '위', '기관'], ['digestive', '소화계', '기관계'], ['human-body', '사람', '개체']]);
const c1Plant = () => chain([['epidermal-cell', '표피 세포', '세포'], ['epidermis', '표피 조직', '조직'], [null, '표피 조직계', '조직계', (x, y, w, h) => {
  const cx = x + w / 2, cy = y + h / 2;
  let o = path(`M${cx - w * 0.42} ${cy}C${cx - w * 0.2} ${cy - h * 0.42} ${cx + w * 0.22} ${cy - h * 0.4} ${cx + w * 0.45} ${cy}C${cx + w * 0.22} ${cy + h * 0.4} ${cx - w * 0.2} ${cy + h * 0.42} ${cx - w * 0.42} ${cy}z`, { fill: '#cfeab0', c: '#3d7a2f', w: 4 });
  o += line(cx - w * 0.42, cy, cx + w * 0.4, cy, { c: '#6a9d4a', w: 1.4 });
  return o + T(cx, cy + h * 0.45 + 6, '겉 전체', { size: 12, fill: C.soft });
}], ['leaf', '잎', '기관'], ['whole-plant', '해바라기', '개체']]);
const c1Eco = () => {
  const n = 4, gap = 14, bw = (480 - gap * 3) / n;
  let o = '';
  const draws = [
    x => photo('org-frog', x + 8, 20, bw - 16, 90),
    x => photo('org-frog', x + 6, 12, 58, 52) + photo('org-frog', x + bw - 64, 40, 58, 52) + photo('org-frog', x + 14, 72, 58, 46),
    x => photo('eco-forest2', x + 3, 16, bw - 6, 100),
    x => photo('eco-forest', x + 3, 18, bw - 6, 92),
  ];
  [['개체', '개구리 한 마리'], ['개체군', '같은 종의 무리'], ['군집', '여러 종의 생물'], ['생태계', '생물 + 환경']].forEach(([a, b], i) => {
    const x = i * (bw + gap);
    o += box(x, 2, bw, 166, { fill: '#fffdf8', c: C.line, sw: 1, rx: 9 }) + draws[i](x) + T(x + bw / 2, 138, a, { size: 13.5, fill: GRN }) + T(x + bw / 2, 157, b, { size: 11.5, w: 600 });
    if (i < 3) o += A(x + bw + 1, 66, x + bw + gap - 1, 66, { c: C.soft, w: 2.2, head: 7 });
  });
  return svg(480, 170, o);
};
const i1Three = () => {
  let o = photo('cell-animal', 4, 14, 156, 116) + photo('virus-cut', 176, 6, 128, 128) + photo('humanoid', 340, 2, 120, 138);
  o += T(82, 154, '(가) 사람의 세포', { size: 13 }) + T(240, 154, '(나) 바이러스', { size: 13 }) + T(400, 154, '(다) 휴머노이드', { size: 13 });
  return svg(480, 164, o);
};

// ── 2. 물질대사와 기관계
const energyPanel = (x, up, title, words) => {
  const y0 = 150, hi = 52, lo = 112;
  const a = up ? lo : hi, b = up ? hi : lo;
  let o = A(x + 22, y0, x + 22, 18, { w: 1.4, head: 8 }) + A(x + 22, y0, x + 212, y0, { w: 1.4, head: 8 }) + TS(x + 8, 14, '에너지', { size: 12 }) + TE(x + 214, y0 + 17, '반응의 진행', { size: 12 });
  o += path(`M${x + 30} ${a}H${x + 64}C${x + 100} ${a} ${x + 96} ${28} ${x + 120} ${28}C${x + 146} ${28} ${x + 140} ${b} ${x + 174} ${b}H${x + 210}`, { c: up ? RED : BLUE, w: 2.8 });
  o += T(x + 50, a + (up ? 20 : -8), words[0], { size: 12 }) + T(x + 190, b + (up ? -8 : 20), words[1], { size: 12 });
  o += line(x + 176, a, x + 212, a, { c: C.soft, w: 1, dash: '4 3' }) + A(x + 204, a, x + 204, b, { c: up ? RED : BLUE, w: 2, head: 7 });
  if (title) o += T(x + 120, 190, title, { size: 13, fill: up ? RED : BLUE });
  return o;
};
const c2Meta = () => svg(480, 196, energyPanel(2, true, '동화 작용: 에너지 흡수', ['작은 분자', '큰 분자']) + energyPanel(246, false, '이화 작용: 에너지 방출', ['큰 분자', '작은 분자']));
const c2Resp = () => {
  let o = photo('mitochondrion', 150, 44, 180, 82) + T(240, 144, '미토콘드리아', { size: 12.5 });
  o += card(8, 36, 96, 30, '포도당', { fill: '#fff4dd', c: '#a85d16' }) + card(8, 90, 96, 30, '산소 O₂', { fill: '#e8eefb', c: BLUE });
  o += A(106, 51, 148, 70, { c: '#a85d16', w: 2.2 }) + A(106, 105, 148, 96, { c: BLUE, w: 2.2 });
  o += card(378, 30, 96, 30, '이산화 탄소', { c: C.soft, size: 12 }) + card(378, 74, 96, 30, '물', { c: BLUE, size: 12 }) + A(332, 68, 376, 47, { c: C.soft, w: 2.2 }) + A(332, 84, 376, 89, { c: BLUE, w: 2.2 });
  o += A(210, 40, 180, 14, { c: GRN, w: 3 }) + card(58, 2, 120, 24, 'ATP(일부)', { fill: '#e6f1ea', c: GRN, size: 12.5 });
  o += A(268, 40, 300, 14, { c: RED, w: 3 }) + card(302, 2, 92, 24, '열', { fill: '#fdeceb', c: RED });
  return svg(480, 150, o);
};
const c2Atp = () => {
  let o = card(52, 62, 110, 44, 'ATP', { fill: '#e6f1ea', c: GRN, size: 16 }) + card(318, 62, 120, 44, ['ADP', '+ 인산'], { fill: '#fff4dd', c: '#a85d16', size: 14 });
  o += Q(120, 58, 240, 2, 376, 58, { c: RED, w: 3 }) + T(245, 20, '분해: 에너지 방출', { size: 13, fill: RED }) + T(440, 18, '생명 활동에 사용', { size: 12.5, anchor: 'end' });
  o += Q(372, 110, 240, 172, 114, 110, { c: GRN, w: 3 }) + T(244, 160, '합성: 에너지 저장', { size: 13, fill: GRN }) + T(36, 164, '세포 호흡에서 나온 에너지', { size: 12.5, anchor: 'start' });
  return svg(480, 172, o);
};
const c2Digest = () => {
  const s = put.fit('body-digest', 70, 2, 160, 380);
  let o = s.g;
  const lab = (a, t, side, y) => { const [x, py] = s.at(a), tx = side < 0 ? 66 : 236; o += line(x, py, tx + (side < 0 ? 4 : -4), y - 4, { c: C.soft, w: 0.9 }) + dot(x, py, 2.2) + T(tx, y, t, { size: 13, anchor: side < 0 ? 'end' : 'start' }); };
  lab('mouth', '입', -1, 68); lab('saliva', '침샘', 1, 62); lab('esophagus', '식도', -1, 150); lab('liver', '간', -1, 220); lab('gallbladder', '쓸개', -1, 250); lab('stomach', '위', 1, 232); lab('pancreas', '이자', 1, 262); lab('small', '소장', 1, 310); lab('large', '대장', -1, 310); lab('anus', '항문', 1, 372);
  return svg(300, 386, o);
};
// 순환: 앞에서 본 심장(보는 사람의 왼쪽이 우심방·우심실)
export const circuit = ({ colored = true, marks = null, organs = false } = {}) => {
  const blue = colored ? BLUE : C.ink, red = colored ? RED : C.ink;
  let o = card(120, 4, 160, 40, '폐', { fill: '#eef4ff', c: BLUE, size: 14 }) + card(120, 232, 160, 40, '온몸', { fill: '#fff4dd', c: '#a85d16', size: 14 });
  o += box(130, 92, 140, 96, { fill: '#fdf1ee', c: '#b0443c', sw: 2, rx: 18 }) + line(200, 92, 200, 188, { c: '#b0443c', w: 3 }) + line(130, 134, 270, 134, { c: '#b0443c', w: 1.4, dash: '5 3' });
  o += T(165, 118, '우심방', { size: 12, halo: '' }) + T(165, 168, '우심실', { size: 12, halo: '' }) + T(235, 118, '좌심방', { size: 12, halo: '' }) + T(235, 168, '좌심실', { size: 12, halo: '' });
  // 온몸 → 우심방, 우심실 → 폐(두 혈관이 엇갈리는 곳은 폐동맥이 위), 폐 → 좌심방, 좌심실 → 온몸
  o += path('M120 252H84V112H130', { c: blue, w: 3.2 }) + A(84, 214, 84, 188, { c: blue, w: 3.2 }) + A(120, 112, 130, 112, { c: blue, w: 3.2 });
  o += path('M112 102V122', { c: '#fff', w: 9 }) + path('M130 166H112V24H116', { c: blue, w: 3.2 }) + A(112, 70, 112, 50, { c: blue, w: 3.2 }) + A(112, 24, 120, 24, { c: blue, w: 3.2 });
  o += path('M280 24H290V112H270', { c: red, w: 3.2 }) + A(290, 70, 290, 96, { c: red, w: 3.2 }) + A(284, 112, 270, 112, { c: red, w: 3.2 });
  o += path('M270 164H304V252H284', { c: red, w: 3.2 }) + A(304, 200, 304, 224, { c: red, w: 3.2 }) + A(296, 252, 282, 252, { c: red, w: 3.2 });
  const names = marks ?? ['폐동맥', '폐정맥', '대동맥', '대정맥'];
  o += TE(105, 72, names[0], { size: 13 }) + TS(298, 72, names[1], { size: 13 }) + TS(312, 210, names[2], { size: 13 }) + TE(78, 214, names[3], { size: 13 });
  return o;
};
const c2Circ = () => svg(400, 276, circuit({}));
const c2Alv = () => {
  let o = photo('alveoli', 2, 8, 210, 140) + T(108, 166, '폐포와 모세 혈관', { size: 12.5 });
  o += circ(330, 56, 46, '#fff4f1', `stroke="#b0443c" stroke-width="2"`) + T(330, 52, '폐포', { size: 13, halo: '' });
  o += path('M230 130H450', { c: '#c9564f', w: 26 }) + T(264, 134, '모세 혈관', { size: 12.5, fill: '#fff', halo: '' });
  o += A(304, 90, 304, 124, { c: BLUE, w: 3 }) + TE(298, 110, 'O₂', { size: 13, fill: BLUE });
  o += A(356, 124, 356, 90, { c: C.soft, w: 3 }) + TS(362, 110, 'CO₂', { size: 13 });
  o += A(236, 152, 440, 152, { c: C.soft, w: 1.6 }) + T(338, 170, '혈액이 흐르는 방향', { size: 12 });
  return svg(480, 176, o);
};
// 네 기관계와 조직 세포
export const integ = ({ names = true, marks = false } = {}) => {
  const N = names ? ['소화계', '호흡계', '순환계', '배설계'] : ['A', 'B', 'C', 'D'];
  let o = card(20, 8, 118, 40, N[0], { fill: '#fff4dd', c: '#a85d16', size: 14 }) + card(342, 8, 118, 40, N[1], { fill: '#e8eefb', c: BLUE, size: 14 });
  o += box(170, 90, 140, 66, { fill: '#fdeceb', c: '#b0443c', sw: 2, rx: 30 }) + T(240, 128, N[2], { size: 15, halo: '' });
  o += card(20, 202, 118, 40, N[3], { fill: '#eef6e8', c: GRN, size: 14 }) + card(342, 202, 118, 40, '조직 세포', { fill: '#f2e8f6', c: PURPLE, size: 14 });
  o += TS(86, 68, '음식물', { size: 12 }) + A(79, 74, 79, 50, { c: '#a85d16', w: 2 }) + A(140, 40, 180, 90, { c: '#a85d16', w: 3 });
  o += TS(418, 68, '공기', { size: 12 }) + A(392, 74, 392, 50, { c: BLUE, w: 2 }) + A(410, 50, 410, 74, { c: C.soft, w: 2 });
  o += A(342, 30, 290, 90, { c: BLUE, w: 3 }) + A(302, 100, 360, 50, { c: C.soft, w: 2.4, dash: '6 3' });
  o += A(300, 150, 350, 200, { c: PURPLE, w: 3 }) + A(336, 214, 286, 160, { c: C.soft, w: 2.4, dash: '6 3' });
  o += A(186, 156, 134, 200, { c: GRN, w: 3 }) + TS(86, 260, '오줌', { size: 12 }) + A(79, 244, 79, 252, { c: GRN, w: 2, head: 6 });
  if (!marks) {
    o += TS(166, 62, '영양소', { size: 12, fill: '#a85d16' }) + TE(318, 60, '산소', { size: 12, fill: BLUE }) + TS(336, 92, '이산화 탄소', { size: 11.5 });
    o += TS(336, 172, '영양소·산소', { size: 11.5, fill: PURPLE }) + TE(312, 196, 'CO₂·노폐물', { size: 11.5 }) + TE(150, 172, '요소·물', { size: 11.5, fill: GRN });
  }
  return o;
};
const c2Integ = () => svg(480, 270, integ({}));
const hr = (pts, { w = 440, h = 190, ymax = 170, xmax = 35, shade = true, phases = true } = {}) => {
  const G = graph({ x0: 48, y0: 150, w: w - 80, h: 122, xm: xmax, ym: ymax, ylo: 40, xticks: [0, 5, 10, 15, 20, 25, 30, 35].filter(v => v <= xmax), yticks: [60, 90, 120, 150], xname: '시간(분)', yname: '심장 박동 수(회/분)' });
  let o = '';
  if (shade) o += rect(G.X(5), G.Y(ymax), G.X(20) - G.X(5), G.Y(40) - G.Y(ymax), '#fbeedd', 'opacity=".75"');
  o += G.g + poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c: RED, w: 2.8 });
  if (phases) o += T(G.X(2.5), G.Y(ymax) + 12, '안정', { size: 12 }) + T(G.X(12.5), G.Y(ymax) + 12, '운동', { size: 12, fill: '#a85d16' }) + T(G.X(28), G.Y(ymax) + 12, '회복', { size: 12 });
  return o;
};
export const hrGraph = hr;
const c2Exercise = () => svg(440, 196, hr([[0, 70], [5, 70], [8, 122], [11, 142], [15, 150], [20, 150], [22, 118], [25, 96], [30, 80], [35, 75]]));
const i2Tubes = () => {
  const s = put.fit('tube-bath', 110, 2, 260, 214);
  let o = s.g;
  [['a', 'A'], ['b', 'B'], ['c', 'C']].forEach(([a, t]) => { const [x, y] = s.at(a); o += tag(x, y - 6, t, { r: 11, size: 13 }); });
  const [tx, ty] = s.at('thermo'), [bx, by] = s.at('bath');
  o += line(tx, ty + 40, 400, 70, { c: C.soft, w: 0.9 }) + TS(402, 72, '37 °C', { size: 13 }) + line(bx, by, 96, 128, { c: C.soft, w: 0.9 }) + TE(94, 130, '물 중탕', { size: 13 });
  return svg(480, 220, o);
};

// ── 3. 대사성 질환
export const glu = (series, { x0 = 52, w = 330, ymax = 280, marks = true, legend = true } = {}) => {
  const G = graph({ x0, y0: 162, w, h: 134, xm: 120, ym: ymax, ylo: 40, xticks: [0, 30, 60, 90, 120], yticks: [80, 140, 200, 260].filter(v => v <= ymax), xname: '시간(분)', yname: '혈당량(mg/dL)' });
  let o = G.g;
  series.forEach(([name, c, pts, dash]) => {
    o += poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c, w: 2.6, dash }) + pts.map(([x, y]) => dot(G.X(x), G.Y(y), 2.8, c)).join('');
    if (legend) { const [x, y] = pts[pts.length - 1]; o += TS(G.X(x) + 7, G.Y(y) + 4, name, { size: 13, fill: c }); }
  });
  return o;
};
const c3Glucose = () => svg(440, 200, glu([['당뇨병', RED, [[0, 150], [30, 215], [60, 255], [90, 245], [120, 225]]], ['건강', BLUE, [[0, 90], [30, 140], [60, 128], [90, 105], [120, 92]]]], { w: 300 }));
const c3Artery = () => {
  const s = put.fit('arteries', 4, 22, 472, 150);
  let o = s.g;
  const [ax] = s.at('a'), [bx] = s.at('b'), [px, py] = s.at('plaque'), [lx, ly] = s.at('lumen'), [wx, wy] = s.at('wall2');
  o += T(ax, 15, '(가) 건강한 동맥', { size: 13 }) + T(bx, 15, '(나) 지질이 쌓인 동맥', { size: 13 });
  o += line(px, py - 6, bx - 6, 186, { c: C.soft, w: 0.9 }) + dot(px, py - 6, 2.2) + T(bx, 196, '쌓인 지질', { size: 12.5, fill: '#8a6500' });
  o += line(lx, ly, ax - 30, 186, { c: C.soft, w: 0.9 }) + dot(lx, ly, 2.2) + T(ax - 34, 196, '적혈구', { size: 12.5 });
  return svg(480, 200, o);
};
const balance = (x, tilt, title, sub, c) => {
  const cx = x + 80, cy = 62, a = tilt * Math.PI / 180, L = 56;
  const l = [cx - L * Math.cos(a), cy - L * Math.sin(a)], r = [cx + L * Math.cos(a), cy + L * Math.sin(a)];
  const pan = ([px, py], text) => line(px, py, px - 24, py + 26, { c: C.soft, w: 1 }) + line(px, py, px + 24, py + 26, { c: C.soft, w: 1 }) + path(`M${px - 30} ${py + 26}Q${px} ${py + 42} ${px + 30} ${py + 26}z`, { fill: '#e8dcc2', c: C.ink, w: 1.2 }) + T(px, py + 54, text, { size: 12 });
  return poly([[cx, cy], [cx - 12, 118], [cx + 12, 118]], { fill: '#c9bda2', w: 1.2 }) + line(l[0], l[1], r[0], r[1], { w: 3 }) + dot(cx, cy, 3.5) + pan(l, '섭취') + pan(r, '소비') + T(cx, 140, title, { size: 13, fill: c }) + T(cx, 158, sub, { size: 12, w: 600 });
};
const c3Balance = () => svg(480, 164, balance(0, -14, '섭취 > 소비', '지방 저장, 체중 증가', RED) + balance(160, 0, '섭취 = 소비', '체중 유지', GRN) + balance(320, 14, '섭취 < 소비', '저장한 지방 사용', BLUE));
// 막대그래프
export const bars = (labels, values, { ymax, yticks, yname, xname, unit = '', c = '#4E9A77', show = true, w = 420, h = 196 }) => {
  const G = graph({ x0: 52, y0: 158, w: w - 84, h: 124, xm: labels.length, ym: ymax, xticks: [], yticks, yname, xname: '' });
  let o = G.g;
  labels.forEach((l, i) => {
    const bw = (w - 84) / labels.length * 0.52, x = G.X(i + 0.5) - bw / 2, v = values[i];
    o += rect(x, G.Y(v), bw, G.Y(0) - G.Y(v), Array.isArray(c) ? c[i] : c, `stroke="${C.ink}" stroke-width="1"`) + T(x + bw / 2, 174, l, { size: 12 });
    if (show) o += T(x + bw / 2, G.Y(v) - 6, v + unit, { size: 12 });
  });
  if (xname) o += T(52 + (w - 84) / 2, 192, xname, { size: 12, fill: C.soft });
  return svg(w, h, o);
};
const c3Survey = () => bars(['0회', '1~2회', '3~4회', '5회 이상'], [38, 32, 25, 21], { ymax: 45, yticks: [10, 20, 30, 40], yname: '비만 비율(%)', xname: '일주일 운동 횟수' });
const i3Walk = () => {
  let o = '';
  [['4000 미만', 1, '#8a96a8'], ['4000~6999', 2, '#3D6FA5'], ['7000~9999', 3, '#2f7d5c'], ['10 000 이상', 4, '#a85d16']].forEach(([l, n, c], i) => {
    const x = 60 + i * 120;
    o += box(x - 52, 4, 104, 108, { fill: '#fffdf8', c: C.line, sw: 1, rx: 9 }) + person(x - 6, 74, 56, c);
    for (let k = 0; k < n; k++) o += path(`M${x + 18 + (k % 2) * 8} ${66 - k * 12}c5-3 9 0 8 5-1 6-9 8-11 3-1-4 0-7 3-8z`, { fill: c, c, w: 1 });
    o += T(x, 98, l, { size: 12 }) + T(x, 128, '걸음/일', { size: 11.5, fill: C.soft, w: 600 });
  });
  return svg(480, 136, o);
};
const i3Graph = () => bars(['4000 미만', '4000~', '7000~', '10 000 이상'], [88, 84, 81, 79], { ymax: 100, yticks: [20, 40, 60, 80, 100], yname: '평균 허리둘레(cm)', xname: '하루 평균 걸음 수' });

// ── 4. 생태계
export const eco = ({ marks = null } = {}) => {
  let o = box(4, 40, 150, 170, { fill: '#eef4ff', c: BLUE, sw: 1.4, rx: 12 }) + T(79, 62, '비생물적 요인', { size: 13.5, fill: BLUE, halo: '' });
  ['빛', '온도', '물', '공기', '토양'].forEach((t, i) => { o += card(30, 72 + i * 26, 98, 22, t, { c: BLUE, size: 12.5, rx: 6 }); });
  o += box(236, 8, 240, 234, { fill: '#eef6e8', c: GRN, sw: 1.4, rx: 14 }) + T(356, 30, '생물적 요인(군집)', { size: 13.5, fill: GRN, halo: '' });
  o += card(300, 46, 112, 34, '생산자', { c: GRN }) + card(358, 122, 108, 34, '소비자', { c: '#a85d16' }) + card(246, 188, 112, 34, '분해자', { c: PURPLE });
  o += A(392, 82, 414, 120, { c: C.soft, w: 1.8 }) + A(398, 158, 352, 188, { c: C.soft, w: 1.8 }) + A(330, 82, 300, 186, { c: C.soft, w: 1.8 });
  const m = marks ?? ['작용', '반작용', '상호작용'];
  o += A(158, 92, 232, 92, { c: BLUE, w: 3.4 }) + T(195, 82, m[0], { size: 14, fill: BLUE });
  o += A(232, 150, 158, 150, { c: '#a85d16', w: 3.4 }) + T(195, 172, m[1], { size: 14, fill: '#a85d16' });
  o += Q(378, 172, 420, 200, 432, 160, { c: RED, w: 2.6 }) + Q(432, 160, 440, 190, 378, 172, { c: RED, w: 2.6, head: 0 }) + T(424, 210, m[2], { size: 13.5, fill: RED });
  return o;
};
const c4Eco = () => svg(480, 248, eco({}));
export const carbon = ({ labels = null, extra = true } = {}) => {
  let o = card(170, 6, 140, 34, '대기의 CO₂', { fill: '#e8eefb', c: BLUE, size: 14 });
  o += card(40, 100, 126, 46, ['생산자', '(식물)'], { fill: '#eef6e8', c: GRN, size: 13 }) + card(218, 100, 116, 46, ['소비자', '(동물)'], { fill: '#fff4dd', c: '#a85d16', size: 13 });
  o += card(150, 198, 140, 46, ['분해자', '(세균·곰팡이)'], { fill: '#f2e8f6', c: PURPLE, size: 12.5 }) + card(368, 100, 106, 46, ['화석 연료', '(석탄·석유)'], { fill: '#e9e4dc', c: BROWN, size: 12.5 });
  const [a, b, c, d] = labels ?? ['광합성', '호흡', '분해', '연소'];
  o += A(176, 36, 92, 98, { c: GRN, w: 3 }) + TE(124, 60, a, { size: 13, fill: GRN });
  o += A(128, 98, 198, 44, { c: C.soft, w: 2.4 }) + TS(170, 84, b, { size: 13 });
  o += A(168, 123, 216, 123, { c: '#a85d16', w: 2.6 }) + (extra ? T(192, 115, '먹이', { size: 12, fill: '#a85d16' }) : '');
  o += A(268, 98, 252, 44, { c: C.soft, w: 2.4 }) + (extra ? TS(268, 76, '호흡', { size: 12 }) : '');
  o += A(112, 148, 172, 196, { c: PURPLE, w: 2.2 }) + A(276, 148, 256, 196, { c: PURPLE, w: 2.2 }) + (extra ? T(214, 176, '사체·배설물', { size: 11.5, fill: PURPLE }) : '');
  o += path('M148 222H32Q18 222 18 208V36Q18 22 32 22H156', { c: C.soft, w: 2.4 }) + A(150, 22, 168, 22, { c: C.soft, w: 2.4 }) + TS(24, 188, c, { size: 13 });
  o += A(420, 98, 312, 28, { c: RED, w: 3 }) + TS(376, 58, d, { size: 13, fill: RED });
  o += path('M294 234C380 244 420 210 420 150', { c: C.soft, w: 1.6, dash: '5 4' }) + A(420, 164, 420, 148, { c: C.soft, w: 1.6 }) + (extra ? T(384, 262, '오랜 시간이 지나', { size: 11.5, fill: C.soft }) : '');
  return o;
};
const c4Carbon = () => svg(480, 268, carbon({}));
export const nitro = ({ labels = null } = {}) => {
  let o = card(150, 4, 180, 34, '대기의 질소 N₂', { fill: '#e8eefb', c: BLUE, size: 14 });
  o += card(20, 104, 130, 40, '암모늄 이온 NH₄⁺', { fill: '#fff4dd', c: '#a85d16', size: 12.5 }) + card(330, 104, 130, 40, '질산 이온 NO₃⁻', { fill: '#fff4dd', c: '#a85d16', size: 12.5 });
  o += card(166, 172, 148, 34, '식물(단백질)', { fill: '#eef6e8', c: GRN, size: 13 }) + card(166, 226, 148, 34, '동물·분해자', { fill: '#f2e8f6', c: PURPLE, size: 13 });
  const [a, b, c] = labels ?? ['질소 고정', '질산화', '탈질산화'];
  o += A(172, 40, 96, 102, { c: GRN, w: 3 }) + TE(124, 62, a, { size: 13.5, fill: GRN });
  o += A(152, 124, 326, 124, { c: '#a85d16', w: 3 }) + T(240, 114, b, { size: 13.5, fill: '#a85d16' });
  o += A(394, 102, 316, 42, { c: RED, w: 3 }) + TS(362, 62, c, { size: 13.5, fill: RED });
  o += A(110, 146, 164, 186, { c: C.soft, w: 2.4 }) + A(356, 146, 316, 186, { c: C.soft, w: 2.4 }) + (labels ? '' : T(240, 154, '질소 동화', { size: 12 }));
  o += A(240, 208, 240, 224, { c: C.soft, w: 2.4 }) + path('M166 244C60 240 40 192 60 152', { c: PURPLE, w: 2.2 }) + A(54, 168, 62, 147, { c: PURPLE, w: 2.2 }) + (labels ? '' : TS(30, 224, '분해', { size: 12, fill: PURPLE }));
  return o;
};
const c4Nitro = () => svg(480, 268, nitro({}));
const c4Flow = () => {
  let o = T(30, 36, '태양', { size: 13, fill: '#a85d16' }) + circ(30, 62, 18, '#F6C445', `stroke="#c9952a" stroke-width="2"`);
  const lv = [[78, '생산자', '1000', '#cfeab0', GRN], [184, '1차 소비자', '100', '#fde6b8', '#a85d16'], [290, '2차 소비자', '15', '#f9d0a8', '#c2602a'], [396, '3차 소비자', '3', '#f5bcb4', RED]];
  o += A(50, 66, 76, 72, { c: '#c9952a', w: 7, head: 12 });
  lv.forEach(([x, name, v, fill, c], i) => {
    o += card(x, 46, 78, 54, [name, v], { fill, c, size: 12.5 });
    if (i < 3) o += A(x + 80, 72, x + 104, 72, { c: C.ink, w: 5 - i * 1.2, head: 9 });
    o += A(x + 24, 44, x + 24, 14, { c: RED, w: 2, dash: '4 3' }) + A(x + 50, 102, x + 50, 138, { c: PURPLE, w: 2 });
  });
  o += TS(108, 16, '호흡(열)', { size: 12, fill: RED }) + card(110, 140, 290, 30, '분해자 → 결국 열', { fill: '#f2e8f6', c: PURPLE, size: 12.5 });
  return svg(480, 176, o);
};
const c4Pyramid = () => {
  const s = put.fit('pyramid', 4, 4, 320, 170);
  let o = s.g;
  [['right1', '생산자 1000'], ['right2', '1차 소비자 100'], ['right3', '2차 소비자 15'], ['right4', '3차 소비자 3']].forEach(([a, t], i) => {
    const [x, y] = s.at(a), ty = 150 - i * 38;
    o += line(x, y, 334, ty - 4, { c: C.soft, w: 0.9 }) + dot(x, y, 2.2) + TS(336, ty, t, { size: 13 });
  });
  return svg(460, 178, o);
};
export const growth = ({ names = ['이론적 생장 곡선(J)', '실제 생장 곡선(S)'], cap = '환경 수용력', resist = '환경 저항', regions = false, extra = '' } = {}) => {
  const G = graph({ x0: 44, y0: 164, w: 300, h: 140, xm: 10, ym: 110, xticks: [], yticks: [], yname: '개체 수', xname: '시간', grid: false });
  const S = t => 80 / (1 + Math.exp(-1.15 * (t - 4.4))), J = t => 2.2 * Math.exp(0.62 * t);
  const pts = (f, a, b) => Array.from({ length: 41 }, (_, i) => a + (b - a) * i / 40).map(t => [G.X(t), G.Y(f(t))]);
  let o = G.g;
  if (resist) o += poly([...pts(S, 1.5, 6.1), ...pts(J, 1.5, 6.1).reverse()], { fill: '#fbeedd', c: 'none', w: 0 });
  o += line(G.X(0), G.Y(80), G.X(10), G.Y(80), { c: C.soft, w: 1.2, dash: '6 4' });
  o += poly(pts(J, 0, 6.1), { c: RED, w: 2.6 }) + poly(pts(S, 0, 10), { c: BLUE, w: 2.8 });
  o += TS(G.X(6.3), G.Y(102), names[0], { size: 12.5, fill: RED }) + TS(G.X(7.3), G.Y(64), names[1], { size: 12.5, fill: BLUE });
  if (cap) o += TS(G.X(10) + 4, G.Y(80) + 4, cap, { size: 12 });
  if (resist) o += T(G.X(4.7), G.Y(75) + 2, resist, { size: 12, fill: '#a85d16' });
  if (regions) [['A', 0, 3], ['B', 3, 6], ['C', 6, 10]].forEach(([n, a, b]) => { o += line(G.X(b), G.Y(0), G.X(b), G.Y(100), { c: C.line, w: 1, dash: '3 3' }) + T(G.X((a + b) / 2), G.Y(0) + 16, n, { size: 13 }); });
  return o + extra;
};
const c4Growth = () => svg(470, 188, growth({}));
// 방형구와 식물 기호
export const clover = (x, y, r = 5) => [0, 1, 2].map(i => { const a = -Math.PI / 2 + i * 2.094; return circ(x + r * 0.75 * Math.cos(a), y + r * 0.75 * Math.sin(a), r * 0.72, '#5fae4a', `stroke="#2f6e2a" stroke-width=".9"`); }).join('') + dot(x, y, 1.3, '#dff0c8');
export const plantain = (x, y, r = 8) => [0, 1, 2, 3, 4].map(i => { const a = i * 1.2566 + 0.3, px = x + r * 0.62 * Math.cos(a), py = y + r * 0.62 * Math.sin(a); return `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${r * 0.7}" ry="${r * 0.4}" transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="#2f7d4a" stroke="#184f2b" stroke-width=".9"/>`; }).join('') + line(x - r * 0.7, y, x + r * 0.7, y, { c: '#bfe0b0', w: 0.8 });
export const dandelion = (x, y, r = 7) => Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return line(x, y, x + r * Math.cos(a), y + r * Math.sin(a), { c: '#e0a100', w: 2.2 }); }).join('') + circ(x, y, r * 0.42, '#F6C445', `stroke="#b57f00" stroke-width=".9"`);
const c4Quad = () => {
  let o = box(4, 4, 312, 200, { fill: '#e8f0d8', c: '#a9bd8a', sw: 1, rx: 10 });
  for (let i = 0; i < 80; i++) { const x = 12 + (i * 53.7) % 294, y = 14 + (i * 31.3) % 182; o += line(x, y + 7, x - 2, y, { c: '#8cb060', w: 1 }) + line(x, y + 7, x + 3, y + 1, { c: '#8cb060', w: 1 }); }
  o += rect(70, 22, 165, 165, 'none', `stroke="#b97f45" stroke-width="6"`);
  for (let i = 1; i < 5; i++) o += line(70 + i * 33, 22, 70 + i * 33, 187, { c: '#8a6a3a', w: 1 }) + line(70, 22 + i * 33, 235, 22 + i * 33, { c: '#8a6a3a', w: 1 });
  [[86, 40], [95, 108], [152, 72], [218, 140], [120, 170], [188, 38]].forEach(([x, y]) => { o += clover(x, y, 7); });
  [[120, 72], [188, 106], [154, 140], [216, 70]].forEach(([x, y]) => { o += plantain(x, y, 11); });
  [[154, 38], [88, 172], [190, 168]].forEach(([x, y]) => { o += dandelion(x, y, 8); });
  o += clover(342, 60, 7) + TS(356, 65, '토끼풀', { size: 13 }) + plantain(342, 96, 10) + TS(356, 101, '질경이', { size: 13 }) + dandelion(342, 132, 8) + TS(356, 137, '민들레', { size: 13 });
  o += line(70, 196, 235, 196, { c: C.soft, w: 1 }) + T(152, 214, '1 m', { size: 12 });
  return svg(440, 218, o);
};
const i4Quad = () => {
  const cell = 40, x0 = 24, y0 = 6;
  let o = rect(x0, y0, cell * 5, cell * 5, '#eef3df', `stroke="#b97f45" stroke-width="5"`);
  for (let i = 1; i < 5; i++) o += line(x0 + i * cell, y0, x0 + i * cell, y0 + 5 * cell, { c: '#8a6a3a', w: 1 }) + line(x0, y0 + i * cell, x0 + 5 * cell, y0 + i * cell, { c: '#8a6a3a', w: 1 });
  const cells = {};
  const put1 = (map, kind) => Object.entries(map).forEach(([k, n]) => { for (let i = 0; i < n; i++) (cells[k] ||= []).push(kind); });
  put1({ 0: 2, 1: 1, 3: 1, 6: 2, 8: 1, 12: 2, 15: 1, 18: 1, 21: 1 }, clover);      // 12개체, 9칸
  put1({ 2: 1, 5: 1, 9: 2, 11: 1, 16: 1, 19: 1, 23: 1 }, plantain);                  // 8개체, 7칸
  put1({ 4: 1, 10: 2, 14: 1, 22: 1 }, dandelion);                                    // 5개체, 4칸
  const spots = { 1: [[20, 20]], 2: [[12, 13], [28, 28]], 3: [[12, 12], [28, 16], [18, 29]] };
  for (const [k, list] of Object.entries(cells)) {
    const cx = x0 + (k % 5) * cell, cy = y0 + Math.floor(k / 5) * cell, pos = spots[Math.min(3, list.length)];
    list.forEach((draw, i) => { const [dx, dy] = pos[i]; o += draw(cx + dx, cy + dy, draw === plantain ? 9 : draw === clover ? 6 : 7); });
  }
  o += clover(260, 60, 7) + TS(276, 65, '토끼풀', { size: 13 }) + plantain(260, 100, 10) + TS(276, 105, '질경이', { size: 13 }) + dandelion(260, 140, 8) + TS(276, 145, '민들레', { size: 13 });
  return svg(360, 212, o);
};
export const paramecium = () => {
  let o = '';
  const panel = (x, title, a, b) => {
    const G = graph({ x0: x + 36, y0: 148, w: 168, h: 112, xm: 16, ym: 110, xticks: [0, 4, 8, 12, 16], yticks: [], yname: '개체 수', xname: '시간(일)', grid: false });
    const pts = f => Array.from({ length: 33 }, (_, i) => i / 2).map(t => [G.X(t), G.Y(f(t))]);
    return G.g + poly(pts(a), { c: RED, w: 2.6 }) + poly(pts(b), { c: BLUE, w: 2.6 }) + T(x + 120, 196, title, { size: 13 });
  };
  o += panel(0, '따로 배양', t => 92 / (1 + Math.exp(-0.85 * (t - 6))), t => 68 / (1 + Math.exp(-0.75 * (t - 7))));
  o += panel(240, '함께 배양', t => 88 / (1 + Math.exp(-0.8 * (t - 6.4))), t => 46 / (1 + Math.exp(-0.9 * (t - 4))) * (t < 7 ? 1 : Math.exp(-0.34 * (t - 7))));
  o += line(150, 210, 170, 210, { c: RED, w: 3 }) + TS(176, 214, '종 A', { size: 12.5 }) + line(258, 210, 278, 210, { c: BLUE, w: 3 }) + TS(284, 214, '종 B', { size: 12.5 });
  return o;
};
const c4Paramecium = () => svg(480, 220, paramecium());
const c4Warbler = () => {
  const bird = (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7.5" fill="${c}" stroke="${C.ink}" stroke-width="1"/>` + circ(x + 10, y - 5, 5, c, `stroke="${C.ink}" stroke-width="1"`) + poly([[x + 14, y - 6], [x + 20, y - 4], [x + 14, y - 3]], { fill: '#e6a100', w: 0.8 }) + dot(x + 11, y - 6, 1.1) + poly([[x - 10, y], [x - 20, y - 5], [x - 17, y + 3]], { fill: c, w: 0.8 });
  let o = rect(92, 180, 16, 34, '#8a5a2b');
  o += poly([[100, 6], [58, 76], [142, 76]], { fill: '#8cc08a', w: 1.2 }) + poly([[100, 52], [40, 132], [160, 132]], { fill: '#6fae70', w: 1.2 }) + poly([[100, 104], [22, 188], [178, 188]], { fill: '#579a5c', w: 1.2 });
  o += bird(108, 38, '#f2c94c') + bird(128, 114, '#7FA6C9') + bird(62, 176, '#e58a70');
  o += A(198, 38, 128, 38, { c: C.soft, w: 1.4, head: 7 }) + A(198, 112, 150, 112, { c: C.soft, w: 1.4, head: 7 }) + A(198, 174, 86, 174, { c: C.soft, w: 1.4, head: 7, dash: '5 4' });
  o += TS(204, 43, '위쪽: 솔새 ㉮', { size: 13 }) + TS(204, 117, '가운데: 솔새 ㉯', { size: 13 }) + TS(204, 179, '아래쪽: 솔새 ㉰', { size: 13 });
  return svg(320, 218, o);
};
export const prey = ({ unit = false, names = ['눈신토끼', '스라소니'] } = {}) => {
  const G = graph({ x0: 46, y0: 150, w: 330, h: 116, xm: 30, ym: 110, xticks: [0, 5, 10, 15, 20, 25, 30], yticks: [], yname: '개체 수(상대값)', xname: '시간(년)', grid: true });
  const pts = (f) => Array.from({ length: 121 }, (_, i) => i / 4).map(t => [G.X(t), G.Y(f(t))]);
  let o = G.g + poly(pts(t => 56 + 40 * Math.cos((t - 5) / 10 * 2 * Math.PI)), { c: BLUE, w: 2.6 }) + poly(pts(t => 36 + 24 * Math.cos((t - 7) / 10 * 2 * Math.PI)), { c: RED, w: 2.6 });
  o += line(398, 56, 418, 56, { c: BLUE, w: 3 }) + TS(422, 60, names[0], { size: 12.5 }) + line(398, 80, 418, 80, { c: RED, w: 3 }) + TS(422, 84, names[1], { size: 12.5 });
  return o;
};
const c4Prey = () => svg(480, 184, prey());

// ── 마무리: 바이오스피어 2
const st1Bio2 = () => {
  let o = path('M14 196V92C14 40 90 12 240 12S466 40 466 92V196z', { fill: '#eef7fb', c: '#7fa9bd', w: 3 });
  o += line(14, 92, 466, 92, { c: '#bcd5e0', w: 1 }) + line(126, 26, 126, 196, { c: '#bcd5e0', w: 1 }) + line(354, 26, 354, 196, { c: '#bcd5e0', w: 1 });
  o += rect(14, 164, 452, 32, '#a67c52') + rect(14, 196, 452, 18, '#c9c4bb', `stroke="${C.ink}" stroke-width="1"`) + T(440, 209, '콘크리트', { size: 12, halo: '', anchor: 'end' });
  o += photo('whole-plant', 36, 72, 100, 94) + T(88, 182, '식물(광합성)', { size: 12.5, fill: '#fff', halo: '' });
  o += person(240, 162, 62, '#3D6FA5') + T(240, 84, '사람(호흡)', { size: 12.5 });
  o += T(380, 182, '흙 속 미생물', { size: 12.5, fill: '#fff', halo: '' }) + [[340, 150], [372, 156], [404, 148], [430, 158], [356, 162]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#d9b3e6" stroke="${PURPLE}" stroke-width="1"/>`).join('');
  o += A(130, 106, 212, 106, { c: GRN, w: 2.6 }) + T(171, 98, 'O₂', { size: 13, fill: GRN }) + A(212, 134, 134, 134, { c: C.soft, w: 2.6 }) + T(173, 150, 'CO₂', { size: 13 });
  o += A(374, 138, 300, 108, { c: C.soft, w: 2.6 }) + T(344, 108, 'CO₂', { size: 13 }) + A(404, 80, 404, 136, { c: GRN, w: 2.6 }) + TS(410, 108, 'O₂ 소비', { size: 12.5, fill: GRN });
  o += A(290, 164, 290, 196, { c: RED, w: 3 }) + TS(298, 194, 'CO₂ 흡수', { size: 12.5, fill: RED });
  return svg(480, 218, o);
};

export const FIGC = {
  map, c1Fox: fitQ(c1Fox), c1Virus, c1Size, c1Fusion, c1Animal, c1Plant, c1Eco, i1Three: fitQ(i1Three, 420),
  c2Meta, c2Resp, c2Atp, c2Digest, c2Circ, c2Alv, c2Integ, c2Exercise, i2Tubes: fitQ(i2Tubes, 420),
  c3Glucose, c3Artery, c3Balance, c3Survey: fitQ(c3Survey), i3Walk: fitQ(i3Walk, 400), i3Graph: fitQ(i3Graph),
  c4Eco, c4Carbon, c4Nitro, c4Flow, c4Pyramid, c4Growth, c4Quad, c4Paramecium, c4Warbler, c4Prey, i4Quad: fitQ(i4Quad), st1Bio2,
};
