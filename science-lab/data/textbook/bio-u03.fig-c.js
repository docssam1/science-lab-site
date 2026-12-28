// 생명과학 3단원 개념·탐구·정리·융합 그림
import { C, svg, put, imgW, leads, mk, node, chrom, vee, cell, spindle, karyoParts, tree, T, TS, TE, P, line, poly, path, rect, box, circ, dot, A, Q, graph, GREEN, ORANGE, RED, BLUE, GRN, r1 } from './bio-u03.fig-lib.js';

const SOFT = C.soft, PUR = '#7b4aa8';
const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);

// ── 개념 지도
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['유전 정보', '#e6f1ea', '#2e7d52', ['DNA와 유전자', ['DNA가 히스톤을', '뉴클레오솜', '㉠'], '상동 염색체', '핵형 분석']],
    ['생식세포', '#e8eefb', '#2f5fb0', ['세포 주기', ['상동 염색체가 붙은', '2가 염색체', '㉡'], '감수분열 2번', '수정과 다양성']],
    ['진화', '#fbeedd', '#a85d16', ['유전되는 변이', ['환경이 고른다', '자연선택', '㉢'], '사례와 증거', '종분화']],
    ['분류', '#f2e8f6', '#7b4a9a', ['분류 체계', ['갈라지는 점', '공통 조상', '㉣'], '3역 6계', '계통수']],
  ];
  const w = 108, gap = 16;
  let o = '';
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 198, { fill, c, sw: 1.3, rx: 10 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="10"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, head, { size: 13.5, fill: '#fff', halo: '' });
    let y = 39;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it;
        o += box(x + 6, y, w - 12, 40, { fill: '#fff', c, sw: 1, rx: 7 }) + P(cx, y + 15, pre, { size: 11.5, w: 600 });
        if (blank) o += box(cx - 40, y + 20, 80, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + P(cx, y + 33, answer ? word : mark, { size: 12, fill: answer ? RED : SOFT });
        else o += P(cx, y + 33, word, { size: 12.5, fill: c });
        y += 44;
      } else { o += box(x + 6, y, w - 12, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + P(cx, y + 22, it, { size: 11.5 }); y += 38; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: SOFT, w: 2.4, head: 7 });
  });
  return svg(480, 202, o);
}

// ── 1. 염색체·DNA
const l1Dna = () => {
  const g = imgW('chrom-dna', 6, 22, 468);
  let o = g.g + leads(g, [['chromosome', 34, 12, '염색체'], ['thread', 130, 188, '풀린 실(DNA와 단백질)'], ['dna', 340, 14, 'DNA 이중 나선'], ['gene1', 290, 188, '유전자 ㉮'], ['gene2', 410, 188, '유전자 ㉯']]);
  return svg(480, 200, o);
};
const l1Nucleo = () => {
  const g = imgW('nucleosome', 8, 26, 464);
  let o = g.g + leads(g, [['histone', 236, 14, '히스톤 단백질(8개)'], ['dna', 110, 140, 'DNA'], ['unit', 396, 14, '뉴클레오솜']]);
  return svg(480, 150, o);
};
const l1Chrom = () => {
  const g = img('chrom-x', 90, 8, 120, 214);
  let o = g.g + leads(g, [['left', 40, 46, '염색 분체', 'middle'], ['right', 262, 46, '염색 분체', 'middle'], ['centromere', 262, 118, '동원체', 'middle']]);
  o += T(150, 240, '분열기 염색체 1개', { size: 12.5, fill: SOFT });
  return svg(300, 250, o);
};
const l1Homolog = () => {
  const g = img('homolog-bands', 40, 20, 300, 180);
  let o = g.g;
  for (const [a, t] of [['longDadA', 'A'], ['longMomA', 'a'], ['longDadD', 'B'], ['longMomD', 'b']]) { const [x, y] = g.at(a); const left = a.includes('Dad'); o += line(x + (left ? -9 : 9), y, x + (left ? -26 : 26), y, { c: SOFT }) + T(x + (left ? -36 : 36), y + 4.5, t, { size: 14 }); }
  o += T(g.at('longDad')[0], 220, '아버지', { size: 12, fill: SOFT }) + T(g.at('longMom')[0], 220, '어머니', { size: 12, fill: SOFT });
  o += T((g.at('longDad')[0] + g.at('longMom')[0]) / 2, 236, '상동 염색체 (긴 것)', { size: 12.5 });
  o += T((g.at('shortDad')[0] + g.at('shortMom')[0]) / 2, 236, '상동 염색체 (짧은 것)', { size: 12.5 });
  return svg(380, 246, o);
};
const l1Karyo = () => { const k = karyoParts(0, {}); return svg(480, k.h + 6, k.g); };
const i1Karyo = () => { const k = karyoParts(0, { 21: 3, X: 1, Y: 1 }, { ls: 18 }); return svg(480, k.h + 6, k.g); };

// ── 2. 생식세포
const l2Cycle = () => {
  const cx = 160, cy = 130, R = 104, r = 62;
  const arc = (a0, a1, fill) => { const p = (rad, a) => [cx + rad * Math.sin(a), cy - rad * Math.cos(a)]; const [x0, y0] = p(R, a0), [x1, y1] = p(R, a1), [x2, y2] = p(r, a1), [x3, y3] = p(r, a0), big = a1 - a0 > Math.PI ? 1 : 0; return `<path d="M${r1(x0)} ${r1(y0)}A${R} ${R} 0 ${big} 1 ${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}A${r} ${r} 0 ${big} 0 ${r1(x3)} ${r1(y3)}Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`; };
  const t = x => x * Math.PI * 2;
  let o = arc(0, t(0.4), '#cfe5d6') + arc(t(0.4), t(0.72), '#cbdcf5') + arc(t(0.72), t(0.92), '#f6e2b8') + arc(t(0.92), t(1), '#f0c4bc');
  const lab = (a, s, rr = 83, size = 13) => { const x = cx + rr * Math.sin(t(a)), y = cy - rr * Math.cos(t(a)); return T(x, y + 4.5, s, { size, halo: '' }); };
  o += lab(0.2, 'G₁') + lab(0.56, 'S') + lab(0.82, 'G₂') + lab(0.96, 'M');
  o += T(cx, cy - 4, '세포 주기', { size: 13 }) + T(cx, cy + 16, '간기 + M기', { size: 12, fill: SOFT });
  o += T(270, 52, 'M기(분열기)', { size: 12.5, anchor: 'start', fill: RED }) + T(270, 70, '핵분열 + 세포질 분열', { size: 12, anchor: 'start', fill: SOFT });
  o += T(270, 150, 'S기: DNA 복제', { size: 12.5, anchor: 'start', fill: BLUE });
  o += T(270, 210, '간기 = G₁ + S + G₂', { size: 12.5, anchor: 'start' });
  return svg(420, 262, o);
};
const l2Mitosis = () => {
  const names = [['mit-inter', '간기'], ['mit-pro', '전기'], ['mit-meta', '중기'], ['mit-ana', '후기'], ['mit-telo', '말기'], ['mit-daughter', '딸세포 2개']];
  let o = '';
  names.forEach(([n, t], i) => { const x = 8 + (i % 3) * 158, y = 4 + Math.floor(i / 3) * 122; o += img(n, x, y, 148, 98).g + T(x + 74, y + 114, t, { size: 12.5 }); });
  return svg(480, 252, o);
};
const l2Mei1 = () => {
  let o = '';
  [['mei-pro1', '전기 Ⅰ: 접합'], ['mei-meta1', '중기 Ⅰ'], ['mei-ana1', '후기 Ⅰ'], ['mei-telo1', '말기 Ⅰ(n)']].forEach(([n, t], i) => { const x = 6 + i * 118; o += img(n, x, 4, 112, 110).g + T(x + 56, 132, t, { size: 12.5 }); });
  return svg(480, 142, o);
};
const l2Mei2 = () => {
  let o = '';
  [['mei-meta2', '중기 Ⅱ'], ['mei-ana2', '후기 Ⅱ'], ['mei-gametes', '생식세포 4개(n)']].forEach(([n, t], i) => { const x = 8 + i * 158; o += img(n, x, 4, 148, 172).g + T(x + 74, 196, t, { size: 12.5 }); if (i < 2) o += A(x + 134, 92, x + 162, 92, { c: SOFT, w: 2 }); });
  return svg(480, 206, o);
};
const l2Graph = () => {
  const G = graph({ x0: 56, y0: 160, w: 390, h: 120, xm: 10, ym: 4.4, yticks: [1, 2, 4], xticks: [], yname: 'DNA 상대량', size: 12 });
  const line2 = (pts, c, dash = '') => poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c, w: 3, dash });
  let o = G.g;
  o += line2([[0, 2], [1, 2], [2.4, 4], [4, 4], [4, 2], [6.4, 2], [6.4, 1], [8.6, 1]], BLUE);
  o += line2([[2.4, 4], [3, 4]], BLUE);
  o += line2([[0, 2.06], [1, 2.06], [2.4, 4.08], [5.2, 4.08], [5.2, 2.08], [8.6, 2.08]], ORANGE, '6 4');
  o += T(G.X(1.6), G.Y(3.0) - 4, 'DNA 복제', { size: 12, anchor: 'end' });
  o += T(G.X(4.9), G.Y(1.45), '감수분열(실선)', { size: 12.5, fill: BLUE });
  o += T(G.X(7.2), G.Y(2.5), '체세포분열(점선)', { size: 12.5, fill: ORANGE });
  o += T(G.X(3.2), 184, 'Ⅰ', { size: 12.5 }) + T(G.X(5.2), 184, 'Ⅱ', { size: 12.5 }) + line(G.X(2.6), 170, G.X(3.95), 170, { c: SOFT }) + line(G.X(4.1), 170, G.X(6.3), 170, { c: SOFT });
  o += TE(462, 196, '시간 →', { size: 12 });
  return svg(480, 200, o);
};
const l2Assort = () => {
  let o = '';
  const panel = (x, flip, title) => {
    o += box(x + 2, 2, 232, 232, { fill: '#fbf9f2', c: '#cbc2aa', rx: 10 }) + T(x + 118, 22, title, { size: 12.5 });
    o += cell(x + 118, 84, 104, 52) + spindle(x + 118, 84, 104, [66, 104]);
    o += chrom(x + 96, 66, 34, { c: GREEN }) + chrom(x + 138, 66, 34, { c: ORANGE });
    o += chrom(x + (flip ? 138 : 96), 104, 20, { c: GREEN }) + chrom(x + (flip ? 96 : 138), 104, 20, { c: ORANGE });
    o += A(x + 118, 140, x + 118, 162, { c: SOFT });
    for (const [i, s] of [0, 1].entries()) {
      const cx = x + 66 + i * 104;
      o += cell(cx, 196, 42, 30) + chrom(cx - 12, 188, 32, { c: i ? ORANGE : GREEN, sis: false }) + chrom(cx + 12, 194, 18, { c: (i ? !flip : flip) ? ORANGE : GREEN, sis: false });
    }
  };
  panel(0, false, '배열 (가)');
  panel(244, true, '배열 (나)');
  return svg(480, 236, o);
};
const i2Kit = () => {
  const g = imgW('meiosis-kit', 6, 6, 468);
  let o = g.g + leads(g, [['longPair', 96, 292, '긴 염색체 쌍'], ['shortPair', 376, 292, '짧은 염색체 쌍'], ['bead', 232, 292, '단추']], { size: 18 });
  return svg(480, 304, o);
};

// ── 3. 진화
const l3Var = () => { const g = imgW('ladybugs', 12, 4, 456); return svg(480, 224, g.g); };
const l3Sel = () => {
  let o = '';
  const bugs = [['g', 'g', 'g', 'g', 'g', 'b'], ['g', 'g', 'g', 'b', 'g', 'b'], ['g', 'b', 'g', 'b', 'b', 'b']];
  bugs.forEach((row, i) => {
    const x = i * 164;
    o += box(x + 2, 24, 150, 116, { fill: '#cfe2bd', c: '#7a9a63', rx: 12 }) + T(x + 77, 16, ['처음', '몇 세대 뒤', '더 뒤'][i], { size: 12.5 });
    row.forEach((k, j) => { o += img(k === 'g' ? 'bug-green' : 'bug-brown', x + 10 + (j % 3) * 46, 32 + Math.floor(j / 3) * 52, 40, 52).g; });
    if (i < 2) o += A(x + 154, 82, x + 166, 82, { c: SOFT, w: 2.4, head: 7 });
  });
  o += T(240, 158, '새의 눈에 띄는 색은 더 많이 잡아먹힌다', { size: 12.5, fill: SOFT });
  return svg(480, 166, o);
};
const l3Moth = () => {
  const a = imgW('moth-light', 4, 4, 232), b = imgW('moth-dark', 244, 4, 232);
  let o = a.g + b.g + T(120, 172, '밝은 나무껍질', { size: 12.5 }) + T(360, 172, '그을린 나무껍질', { size: 12.5 });
  return svg(480, 180, o);
};
const l3Resist = () => {
  let o = '';
  [['dish-before', '항생제를 쓰기 전'], ['dish-after', '항생제를 쓴 뒤'], ['dish-regrow', '남은 세균이 번식']].forEach(([n, t], i) => { const x = 6 + i * 160; o += img(n, x, 2, 148, 130).g + T(x + 74, 152, t, { size: 12.5 }); if (i < 2) o += A(x + 143, 66, x + 162, 66, { c: SOFT, w: 2 }); });
  o += circ(20, 172, 6, '#c9d2da') + T(32, 176, '내성 없는 세균', { size: 12, anchor: 'start' }) + circ(152, 172, 6, '#e58b2e') + T(164, 176, '내성 세균', { size: 12, anchor: 'start' });
  return svg(480, 186, o);
};
const l3Finch = () => {
  let o = '';
  [['finch-a', '크고 단단한 씨'], ['finch-b', '곤충'], ['finch-c', '작은 씨'], ['finch-d', '선인장 꽃·꿀']].forEach(([n, t], i) => { const x = 4 + i * 119; o += img(n, x, 2, 112, 106).g + T(x + 56, 126, t, { size: 12 }); });
  return svg(480, 134, o);
};
const l3Spec = () => {
  let o = img('lizard-anc', 2, 44, 148, 70).g + T(76, 30, '조상 집단', { size: 12.5 });
  o += A(152, 80, 192, 58, { c: SOFT, w: 2 }) + A(152, 80, 192, 122, { c: SOFT, w: 2 });
  o += T(160, 40, '바다로|나뉨'.split('|')[0], { size: 12, fill: BLUE, anchor: 'start' }) + T(158, 138, '산맥으로 나뉨', { size: 12, fill: BLUE, anchor: 'start' });
  o += img('lizard-mtn', 196, 4, 150, 74).g + img('lizard-beach', 196, 100, 150, 74).g;
  o += A(348, 42, 372, 42, { c: SOFT }) + A(348, 138, 372, 138, { c: SOFT });
  o += box(376, 14, 100, 56, { fill: '#e6f1ea', c: '#2e7d52' }) + P(426, 36, '산에 적응한', { size: 12 }) + P(426, 54, '새로운 종', { size: 12.5, fill: '#2e7d52' });
  o += box(376, 110, 100, 56, { fill: '#fbeedd', c: '#a85d16' }) + P(426, 132, '해안에 적응한', { size: 12 }) + P(426, 150, '새로운 종', { size: 12.5, fill: '#a85d16' });
  return svg(480, 178, o);
};
const BONE = ['#6f9bd8', '#e6a45a', '#8fc27a', '#d2719a', '#c9b24b'];
// 앞다리 뼈: 위팔뼈, 아래팔뼈 2개, 손목뼈, 손가락뼈(색이 같으면 같은 뼈)
export const limb = (x, y, kind) => {
  const bone = (x1, y1, x2, y2, c, w) => line(x1, y1, x2, y2, { c: '#554e3d', w: w + 2 }) + line(x1, y1, x2, y2, { c, w });
  let o = '';
  const k = { human: { h: 46, f: 38, w: 9, fg: [[-13, 20], [-7, 30], [0, 33], [7, 30], [14, 22]], fw: 4.6 },
    cat: { h: 38, f: 40, w: 8, fg: [[-8, 14], [-3, 18], [2, 18], [7, 15]], fw: 4.6 },
    whale: { h: 22, f: 20, w: 12, fg: [[-16, 30], [-8, 44], [1, 48], [10, 38], [17, 22]], fw: 5.4 },
    bat: { h: 36, f: 52, w: 5, fg: [[-30, 40], [-12, 58], [8, 62], [28, 52], [20, 10]], fw: 2.8 } }[kind];
  const s = x, t = y;
  o += bone(s, t, s + 4, t + k.h, BONE[0], k.w + 2);
  const ey = t + k.h + 4;
  o += bone(s + 0, ey, s - 4, ey + k.f, BONE[1], Math.max(4, k.w - 2)) + bone(s + 9, ey, s + 5, ey + k.f, BONE[1], Math.max(4, k.w - 3));
  const wy = ey + k.f + 6;
  for (const [dx, dy] of [[-8, 0], [0, 2], [8, 0]]) o += circ(s + dx, wy + dy, 4.4, BONE[2], 'stroke="#554e3d" stroke-width="1"');
  k.fg.forEach(([dx, dy], i) => { o += bone(s + dx * 0.55, wy + 7, s + dx, wy + 7 + dy * 0.55, BONE[3], k.fw) + bone(s + dx, wy + 9 + dy * 0.55, s + dx * 1.25, wy + 9 + dy, BONE[4], Math.max(2.4, k.fw - 1)); });
  return o;
};
const l3Homol = () => {
  let o = '';
  [['human', '사람', '물건 잡기'], ['cat', '고양이', '걷기'], ['whale', '고래', '헤엄'], ['bat', '박쥐', '날기']].forEach(([k, n, use], i) => { const x = 60 + i * 120; o += limb(x, 10, k) + T(x, 190, n, { size: 13 }) + T(x, 207, use, { size: 12, fill: SOFT }); });
  [['위팔뼈', 0], ['아래팔뼈', 1], ['손목뼈', 2], ['손바닥뼈', 3], ['손가락뼈', 4]].forEach(([n, i]) => { const x = 40 + i * 90; o += circ(x, 232, 6, BONE[i]) + T(x + 11, 236.5, n, { size: 12, anchor: 'start' }); });
  return svg(480, 244, o);
};
const i3Sim = () => {
  const g = imgW('sim-kit', 6, 6, 468);
  let o = g.g + leads(g, [['chip', 250, 262, '색 종이 조각'], ['tong', 82, 262, '집게(새)'], ['cup', 420, 262, '컵']], { size: 18 });
  return svg(480, 270, o);
};

// ── 4. 분류
const l4System = () => {
  const names = ['진정세균계', '고세균계', '원생생물계', '식물계', '균계', '동물계'];
  const fills = ['#e6f1ea', '#f6e2b8', '#e8eefb', '#dcefd2', '#f4e4d8', '#f0d9e4'];
  const X = i => 95 + i * 70;
  let o = T(24, 24, '5계', { size: 13 }) + T(24, 101, '3역', { size: 13 }) + T(24, 118, '6계', { size: 13 });
  o += box(62, 6, 136, 28, { fill: '#e9e5da', c: '#8a8272', rx: 6, sw: 1 }) + P(130, 24.5, '원핵생물계', { size: 12.5 });
  o += A(112, 37, 96, 88, { c: RED, w: 2 }) + A(148, 37, 164, 88, { c: RED, w: 2 });
  names.forEach((n, i) => {
    const x = X(i);
    if (i > 1) o += box(x - 33, 6, 66, 28, { fill: fills[i], c: '#8a8272', rx: 6, sw: 1 }) + P(x, 24.5, n, { size: 12 }) + A(x, 37, x, 88, { c: SOFT });
    o += box(x - 33, 92, 66, 28, { fill: fills[i], c: '#8a8272', rx: 6, sw: 1 }) + P(x, 110.5, n, { size: 12 });
  });
  o += rect(X(0) - 33, 126, 66, 5, '#2e7d52', 'rx="2"') + rect(X(1) - 33, 126, 66, 5, '#a85d16', 'rx="2"') + rect(X(2) - 33, 126, X(5) - X(2) + 66, 5, '#2f5fb0', 'rx="2"');
  o += T(X(0), 148, '세균역', { size: 12.5 }) + T(X(1), 148, '고세균역', { size: 12.5 }) + T((X(2) + X(5)) / 2, 148, '진핵생물역', { size: 12.5 });
  return svg(480, 156, o);
};
const l4Domain = () => {
  const L = { '진정세균계': '#e6f1ea', '고세균계': '#f6e2b8', '원생생물계': '#e8eefb', '식물계': '#dcefd2', '균계': '#f4e4d8', '동물계': '#f0d9e4' };
  const g = tree(['진정세균계', ['고세균계', ['원생생물계', ['식물계', ['균계', '동물계']]]]], { x0: 56, x1: 268, y0: 18, gap: 32, label: () => '' });
  let o = g.g;
  Object.entries(L).forEach(([n, f], i) => { const y = 18 + i * 32; o += box(272, y - 13, 98, 26, { fill: f, c: '#8a8272', rx: 6, sw: 1 }) + P(321, y + 4.5, n, { size: 12.5 }); });
  const br = (i0, i1, name, fill) => { const y0 = 18 + i0 * 32 - 13, y1 = 18 + i1 * 32 + 13; return rect(380, y0, 5, y1 - y0, fill, 'rx="2"') + T(392, (y0 + y1) / 2 + 4.5, name, { size: 12.5, anchor: 'start' }); };
  o += br(0, 0, '세균역', '#2e7d52') + br(1, 1, '고세균역', '#a85d16') + br(2, 5, '진핵생물역', '#2f5fb0');
  o += T(20, 82, '공통', { size: 12, fill: SOFT }) + T(20, 98, '조상', { size: 12, fill: SOFT });
  return svg(480, 204, o);
};
const l4King = () => {
  const cells = [['ecoli-zoom', '대장균 · 세균'], ['amoeba-zoom', '아메바 · 원생생물'], ['paramecium-zoom', '짚신벌레 · 원생생물'], ['mushroom', '버섯 · 균'], ['mold-zoom', '곰팡이 · 균']];
  let o = '';
  cells.forEach(([n, t], i) => { const x = 4 + i * 95; o += img(n, x, 2, 90, 90).g + T(x + 45, 108, t.split(' · ')[0], { size: 12.5 }) + T(x + 45, 124, t.split(' · ')[1], { size: 12, fill: SOFT }); });
  return svg(480, 130, o);
};
const l4Plant = () => {
  const names = [['p-moss', '선태식물', '솔이끼'], ['p-fern', '양치식물', '고사리'], ['p-pine', '겉씨식물', '소나무'], ['p-flower', '속씨식물', '꽃과 열매']];
  let o = '';
  names.forEach(([n, a, b], i) => { const x = 4 + i * 119; o += img(n, x, 100, 112, 80).g + T(x + 56, 196, a, { size: 12.5 }) + T(x + 56, 212, b, { size: 12, fill: SOFT }); });
  const X = i => 60 + i * 119;
  // 분류 가지: (솔이끼, (고사리, (소나무, 속씨식물)))
  const m1 = (X(2) + X(3)) / 2, m2 = (X(1) + m1) / 2, m3 = (X(0) + m2) / 2;
  o += line(X(2), 94, X(2), 72) + line(X(3), 94, X(3), 72) + line(X(2), 72, X(3), 72) + line(m1, 72, m1, 46);
  o += line(X(1), 94, X(1), 46) + line(X(1), 46, m1, 46) + line(m2, 46, m2, 20);
  o += line(X(0), 94, X(0), 20) + line(X(0), 20, m2, 20) + line(m3, 20, m3, 6);
  const tag = (x, y, t) => box(x - 46, y - 11, 92, 22, { fill: '#fff9e8', c: C.ink, rx: 10, sw: 1 }) + P(x, y + 4.5, t, { size: 12 });
  o += tag(m2, 33, '관다발 생김') + tag(m1, 59, '씨 생김') + tag(X(3), 84, '씨방 생김');
  return svg(480, 220, o);
};
const l4Animal = () => {
  const list = [['a-sponge', '해면'], ['a-anemone', '자포'], ['a-planaria', '편형'], ['a-roundworm', '선형'], ['a-earthworm', '환형'], ['a-snail', '연체'], ['a-beetle', '절지'], ['a-starfish', '극피'], ['a-fish', '척삭']];
  let o = '';
  list.forEach(([n, t], i) => { const col = i % 5, row = Math.floor(i / 5), x = 4 + col * 95 + row * 47, y = 4 + row * 112; o += box(x, y, 90, 86, { fill: '#fbf9f2', c: '#cbc2aa', rx: 8, sw: 1 }) + img(n, x + 4, y + 6, 82, 74).g + T(x + 45, y + 102, t + '동물', { size: 12 }); });
  return svg(480, 226, o);
};
const l4Read = () => {
  const g = tree([['A', 'B'], ['C', ['D', 'E']]], { x0: 70, x1: 330, y0: 24, gap: 38, label: v => '종 ' + v });
  let o = g.g;
  const [root] = [g.root];
  o += circ(root.x, root.y, 5, RED) + T(root.x - 4, root.y + 22, '㉮', { size: 13, fill: RED });
  const ab = g.nodes[0];
  o += circ(ab.x, ab.y, 5, BLUE) + T(ab.x - 4, ab.y - 9, '㉯', { size: 13, fill: BLUE });
  o += T(392, 42, 'A·B의', { size: 12.5, anchor: 'start', fill: BLUE }) + T(392, 58, '공통 조상 ㉯', { size: 12.5, anchor: 'start', fill: BLUE });
  o += T(8, 218, '㉮: A~E 모두의 공통 조상', { size: 12.5, anchor: 'start', fill: RED });
  o += A(236, 214, 340, 214, { c: SOFT }) + T(350, 218, '시간', { size: 12, fill: SOFT, anchor: 'start' });
  return svg(480, 226, o);
};
// 동물 계통수(주요 문)
export const animalTree = ({ labels = v => v, marks = false } = {}) => tree(['해면', ['자포', [[['편형', ['연체', '환형']], ['선형', '절지']], ['극피', '척삭']]]], { x0: 60, x1: 300, y0: 16, gap: 24, label: v => labels(v + '동물') });
const l4Tree = () => {
  const g = animalTree();
  let o = g.g;
  const br = (i0, i1, t, c) => rect(398, 16 + i0 * 24 - 9, 4, (i1 - i0) * 24 + 18, c, 'rx="2"') + T(408, 16 + (i0 + i1) * 12 + 4.5, t, { size: 12, anchor: 'start' });
  o += br(2, 4, '촉수담륜', '#7b4a9a') + br(5, 6, '탈피', '#a85d16') + br(7, 8, '후구', '#2f5fb0');
  o += T(6, 232, '좌우대칭 동물: 편형 ~ 척삭', { size: 12, anchor: 'start', fill: SOFT });
  return svg(480, 240, o);
};
const i4Plants = () => {
  let o = '';
  [['p-moss', '(가) 솔이끼'], ['p-fern', '(나) 고사리'], ['p-pine', '(다) 솔방울'], ['p-flower', '(라) 꽃·열매']].forEach(([n, t], i) => { const x = 4 + i * 119; o += img(n, x, 2, 112, 96).g + T(x + 56, 120, t, { size: 18 }); });
  return svg(480, 128, o);
};
const i4Tree = () => {
  const g = tree(['칠성장어', ['상어', ['개구리', ['도마뱀', '고양이']]]], { x0: 60, x1: 330, y0: 26, gap: 40 });
  let o = g.g;
  const n = g.nodes.slice().sort((a, b) => a.x - b.x);
  // 가지 위에 특징이 생긴 자리 표시
  const at = [[(g.root.x + n[1].x) / 2, n[1].y], [(n[1].x + n[2].x) / 2, n[2].y], [(n[2].x + n[3].x) / 2, n[3].y], [(n[3].x + 330) / 2, 26 + 4 * 40]];
  at.forEach(([x, y], i) => { o += rect(x - 3, y - 9, 6, 18, RED) + mk(x, y - 20, '㉠㉡㉢㉣'[i], { size: 13 }); });
  return svg(440, 210, o);
};

// ── 융합 읽기
const st1Barcode = () => {
  const steps = [['생선살', '시료'], ['DNA|뽑기', ''], ['정한 부분|늘리기', ''], ['염기 서열|읽기', ''], ['자료와|견주기', '']];
  let o = '';
  steps.forEach(([t], i) => { const x = 46 + i * 97; o += node(x, 40, 84, t, { fill: '#eaf2ea', c: '#2e7d52', h: 52, size: 12.5 }); if (i < 4) o += A(x + 43, 40, x + 54, 40, { c: SOFT, w: 2.4, head: 7 }); });
  const seq = 'ATGCTTGGCAAT';
  [...seq].forEach((s, i) => { const x = 120 + i * 21; o += box(x, 90, 19, 24, { fill: { A: '#cfe5d6', T: '#f6e2b8', G: '#cbdcf5', C: '#f0d9e4' }[s], c: '#8a8272', sw: 0.8, rx: 3 }) + T(x + 9.5, 107, s, { size: 13, halo: '' }); });
  o += T(60, 107, '읽은 서열', { size: 12.5 });
  o += A(240, 120, 240, 140, { c: SOFT }) + node(240, 162, 260, '가장 비슷한 종의 서열 → 이 생선은 종 X', { fill: '#fff9e8', c: '#a85d16', size: 12.5, h: 32 });
  return svg(480, 186, o);
};

export const FIGC = {
  map, l1Dna, l1Nucleo, l1Chrom, l1Homolog, l1Karyo, i1Karyo,
  l2Cycle, l2Mitosis, l2Mei1, l2Mei2, l2Graph, l2Assort, i2Kit,
  l3Var, l3Sel, l3Moth, l3Resist, l3Finch, l3Spec, l3Homol, i3Sim,
  l4System, l4Domain, l4King, l4Plant, l4Animal, l4Read, l4Tree, i4Plants, i4Tree, st1Barcode,
};
