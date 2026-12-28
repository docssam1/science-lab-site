// 생명과학 3단원 문항 그림. 답을 알려 주는 글자는 넣지 않고 기호로 나타낸다.
import { C, svg, put, imgW, leads, mk, chrom, vee, cell, spindle, karyoParts, tree, T, TS, TE, P, line, poly, path, rect, box, circ, dot, A, graph, fitQ, GREEN, ORANGE, RED, BLUE, r1 } from './bio-u03.fig-lib.js';
import { limb as limbC } from './bio-u03.fig-c.js';
import { book } from './bio-u03.js';

const SOFT = C.soft;
const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
const tag = (x, y, t, lx, ly, o = {}) => line(x, y, lx, ly, { c: SOFT, w: 1 }) + dot(x, y, 2.2) + T(lx, ly + (ly > y ? 12 : -4), t, { size: 13, ...o });

// ── 염색체 그림
const d1Chrom = () => {
  const g = img('chrom-x', 64, 26, 112, 196);
  let o = g.g + leads(g, [['left', 30, 66, 'Ⅰ'], ['right', 210, 66, 'Ⅱ'], ['centromere', 214, 122, '㉠']], { size: 14 });
  return svg(240, 228, o);
};
const t1Chrom = () => {
  const g = img('chrom-x', 30, 26, 100, 180), n = imgW('nucleosome', 196, 84, 252);
  let o = g.g + leads(g, [['left', 14, 60, 'Ⅰ'], ['right', 156, 60, 'Ⅱ'], ['centromere', 156, 112, '㉠']], { size: 14 });
  o += n.g + leads(n, [['histone', 330, 176, '㉡'], ['dna', 236, 178, '㉢']], { size: 14 });
  const [x, y] = g.at('lower');
  o += line(x - 4, y - 12, 196, 82, { c: SOFT, dash: '4 3' }) + line(x - 4, y + 4, 196, 160, { c: SOFT, dash: '4 3' });
  return svg(460, 212, o);
};
const x1Nucleo = () => {
  const g = imgW('nucleosome', 8, 40, 424);
  let o = g.g + leads(g, [['histone', 210, 16, '㉠'], ['dna', 116, 150, '㉡']], { size: 14 });
  return svg(440, 164, o);
};
// 상동 염색체에 표시
const X = (x, y, len, c) => chrom(x, y, len, { c, p: 0.42, w: 9 });
const d7Homolog = () => {
  let o = chrom(60, 80, 130, { c: GREEN, sis: false, w: 13 }) + chrom(140, 80, 130, { c: ORANGE, sis: false, w: 13 });
  const y = 80 + 130 * 0.6 * 0.45;
  o += line(52, y, 68, y, { c: '#f7d64b', w: 7 }) + line(132, y, 148, y, { c: '#f7d64b', w: 7 });
  o += line(52, y, 26, y, { c: SOFT }) + T(16, y + 5, 'A', { size: 15 }) + line(148, y, 174, y, { c: SOFT }) + T(184, y + 5, 'a', { size: 15 });
  return svg(200, 172, o);
};
const t3Homolog = () => {
  let o = cell(170, 114, 158, 104);
  o += X(112, 72, 66, GREEN) + X(214, 72, 66, ORANGE) + X(120, 156, 42, GREEN) + X(214, 156, 42, ORANGE);
  o += tag(100, 45, 'A', 84, 36) + tag(124, 45, 'A', 142, 36) + tag(202, 45, '㉠', 186, 36);
  o += tag(111, 180, 'B', 94, 190) + tag(129, 180, 'B', 146, 190) + tag(205, 180, 'b', 188, 190) + tag(223, 180, '㉡', 242, 190);
  return svg(340, 232, o);
};
const x3Cell = () => {
  let o = cell(170, 112, 158, 102);
  o += X(112, 72, 66, GREEN) + X(214, 72, 66, ORANGE) + X(122, 164, 42, GREEN) + X(206, 164, 42, ORANGE);
  o += tag(100, 46, 'A', 82, 38) + tag(124, 46, '㉠', 146, 36) + tag(202, 46, '㉡', 184, 36);
  o += T(62, 92, '(가)', { size: 13 }) + T(270, 92, '(나)', { size: 13 }) + T(70, 174, '(다)', { size: 13 });
  return svg(340, 226, o);
};
const x5Cell = () => {
  let o = cell(170, 116, 156, 100) + spindle(170, 116, 156, [80, 160], [122, 130]) + spindle(170, 116, 156, [80, 160], [216, 208]);
  o += X(146, 80, 64, GREEN) + X(194, 80, 64, ORANGE) + X(150, 160, 42, ORANGE) + X(190, 160, 42, GREEN);
  o += tag(132, 58, 'A', 96, 40) + tag(208, 58, 'a', 244, 40) + tag(138, 160, 'b', 104, 190) + tag(202, 160, 'B', 236, 190);
  return svg(340, 230, o);
};
// 분열 중인 세포(2n=4): kind
const scene = (cx, cy, rx, ry, kind) => {
  let o = cell(cx, cy, rx, ry);
  const L = 34, S = 22, W = 6;
  const Xc = (x, y, len, c) => chrom(x, y, len, { c, p: 0.42, w: W });
  if (kind === 'meta1') {
    o += spindle(cx, cy, rx, [cy - 26, cy + 26], [cx - 16, cx - 10]) + spindle(cx, cy, rx, [cy - 26, cy + 26], [cx + 16, cx + 10]);
    o += Xc(cx - 10, cy - 26, L, GREEN) + Xc(cx + 10, cy - 26, L, ORANGE) + Xc(cx - 8, cy + 26, S, ORANGE) + Xc(cx + 8, cy + 26, S, GREEN);
  } else if (kind === 'metaM') {
    const ys = [cy - 38, cy - 12, cy + 14, cy + 38];
    o += spindle(cx, cy, rx, ys);
    o += Xc(cx, ys[0], L * 0.8, GREEN) + Xc(cx, ys[1], L * 0.8, ORANGE) + Xc(cx, ys[2], S * 0.9, GREEN) + Xc(cx, ys[3], S * 0.9, ORANGE);
  } else if (kind === 'meta2') {
    o += spindle(cx, cy, rx, [cy - 22, cy + 22]) + Xc(cx, cy - 22, L, GREEN) + Xc(cx, cy + 22, S, ORANGE);
  } else if (kind === 'ana1') {
    o += spindle(cx, cy, rx, [cy - 24, cy + 24], [cx - 44, cx - 44]) + spindle(cx, cy, rx, [cy - 24, cy + 24], [cx + 44, cx + 44]);
    o += Xc(cx - 44, cy - 24, L, GREEN) + Xc(cx - 44, cy + 24, S, ORANGE) + Xc(cx + 44, cy - 24, L, ORANGE) + Xc(cx + 44, cy + 24, S, GREEN);
  } else if (kind === 'ana2') {
    for (const s of [-1, 1]) o += spindle(cx, cy, rx, [cy - 22, cy + 22], [cx + s * 30, cx + s * 30]) + vee(cx + s * 30, cy - 22, L, { c: GREEN, dir: s }) + vee(cx + s * 30, cy + 22, S, { c: ORANGE, dir: s });
  } else if (kind === 'anaM') {
    const ys = [cy - 36, cy - 12, cy + 12, cy + 36], ls = [L * 0.75, L * 0.75, S, S], cs = [GREEN, ORANGE, GREEN, ORANGE];
    for (const s of [-1, 1]) { o += spindle(cx, cy, rx, ys, ys.map(() => cx + s * 30)); ys.forEach((y, i) => o += vee(cx + s * 30, y, ls[i] * 0.8, { c: cs[i], dir: s, w: 5 })); }
  } else if (kind === 'n2') {
    o += Xc(cx - 18, cy - 8, L, ORANGE) + Xc(cx + 20, cy + 12, S, GREEN);
  }
  return o;
};
const single = kind => () => svg(230, 156, scene(115, 78, 108, 70, kind));
const t6Ana2 = single('ana2'), d4Cell = single('metaM'), d6Ana = single('ana1'), d7Cell = single('n2'), e8Cell = single('meta1');
const triple = kinds => () => svg(480, 176, kinds.map((k, i) => scene(80 + i * 160, 74, 74, 68, k) + T(80 + i * 160, 166, ['(가)', '(나)', '(다)'][i], { size: 13 })).join(''));
const t6Cells = triple(['meta1', 'metaM', 'meta2']), x2Cells = triple(['meta1', 'anaM', 'meta2']);
const x9Cell = () => {
  let o = cell(115, 80, 108, 72) + spindle(115, 80, 108, [40, 82, 122]);
  o += chrom(115, 40, 36, { c: GREEN, w: 6 }) + chrom(115, 82, 28, { c: ORANGE, w: 6 }) + chrom(115, 122, 18, { c: GREEN, w: 6 });
  return svg(230, 160, o);
};
const e3Chrom = () => {
  let o = chrom(70, 90, 140, { c: GREEN, p: 0.42, w: 13, spread: 0.3 }) + chrom(200, 90, 140, { c: ORANGE, p: 0.42, w: 13, spread: 0.3 });
  o += tag(48, 52, '㉠', 18, 30) + tag(92, 52, '㉡', 124, 30) + tag(178, 52, '㉢', 146, 56);
  return svg(260, 184, o);
};

// ── 핵형
const karyo = count => () => { const k = karyoParts(0, count, { ls: 17 }); return svg(480, k.h + 6, k.g); };
const d9Karyo = karyo({}), x8Karyo = karyo({ X: 1 }), e4Karyo = karyo({ X: 2, Y: 1 });

// ── 세포 주기
const pie = (parts, cx, cy, R) => {
  let a = 0, o = '';
  const p = (rad, ang) => [cx + rad * Math.sin(ang), cy - rad * Math.cos(ang)];
  for (const [frac, fill, label, sub] of parts) {
    const a1 = a + frac * Math.PI * 2, [x0, y0] = p(R, a), [x1, y1] = p(R, a1), big = frac > 0.5 ? 1 : 0;
    o += `<path d="M${cx} ${cy}L${r1(x0)} ${r1(y0)}A${R} ${R} 0 ${big} 1 ${r1(x1)} ${r1(y1)}Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`;
    const [tx, ty] = p(R * (frac < 0.1 ? 1.18 : 0.62), (a + a1) / 2);
    o += T(tx, ty + (sub ? -2 : 4.5), label, { size: 13, halo: frac < 0.1 ? '#fff' : '' }) + (sub ? T(tx, ty + 14, sub, { size: 12, halo: '' }) : '');
    a = a1;
  }
  return o;
};
const t5Cycle = () => svg(240, 230, pie([[0.45, '#cfe5d6', 'G₁', '9시간'], [0.3, '#cbdcf5', 'S', '6시간'], [0.2, '#f6e2b8', 'G₂', '4시간'], [0.05, '#f0c4bc', 'M 1시간']], 120, 120, 92));
const e7Cycle = () => svg(230, 220, pie([[0.42, '#cfe5d6', '㉠'], [0.3, '#cbdcf5', '㉡'], [0.18, '#f6e2b8', '㉢'], [0.1, '#f0c4bc', 'M']], 115, 112, 92));
const t5Hist = () => {
  const G = graph({ x0: 52, y0: 170, w: 250, h: 130, xm: 5, ym: 10, xlo: 1, xticks: [2, 4], yticks: [], xname: 'DNA 상대량', yname: '세포 수', size: 12, grid: false });
  const h = [[1.8, 3], [2, 9], [2.2, 4], [2.5, 1.6], [3, 1.4], [3.5, 1.5], [3.8, 3], [4, 5], [4.2, 2]];
  let o = G.g + h.map(([x, v]) => rect(G.X(x) - 6, G.Y(v), 12, G.Y(0) - G.Y(v), '#7fa8d8', 'stroke="#3d6da8"')).join('');
  for (const [a, b, t] of [[1.7, 2.3, 'Ⅰ'], [2.35, 3.65, 'Ⅱ'], [3.7, 4.3, 'Ⅲ']]) o += line(G.X(a), 30, G.X(b), 30, { w: 1.4 }) + line(G.X(a), 30, G.X(a), 36) + line(G.X(b), 30, G.X(b), 36) + T((G.X(a) + G.X(b)) / 2, 24, t, { size: 13 });
  return svg(330, 208, o);
};
// ── DNA 상대량 그래프
const dnaGraph = (pts, marks, { yticks = [1, 2, 4] } = {}) => () => {
  const G = graph({ x0: 52, y0: 150, w: 360, h: 112, xm: 10, ym: 4.6, yticks, xticks: [], yname: 'DNA 상대량', size: 12 });
  let o = G.g + poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c: BLUE, w: 3 });
  for (const [x, y, t] of marks) o += dot(G.X(x), G.Y(y), 3.6, RED) + T(G.X(x), G.Y(y) - 9, t, { size: 13, fill: RED });
  o += TE(430, 176, '시간', { size: 12 });
  return svg(440, 184, o);
};
const MEI = [[0, 2], [1.4, 2], [3, 4], [5, 4], [5, 2], [7.4, 2], [7.4, 1], [9.4, 1]];
const t7Graph = dnaGraph(MEI, [[0.7, 2, '㉠'], [4, 4, '㉡'], [6.2, 2, '㉢'], [8.4, 1, '㉣']]);
const x3Graph = dnaGraph(MEI, [[0.7, 2, '㉠'], [4, 4, '㉡'], [6.2, 2, '㉢'], [8.4, 1, '㉣']]);
const d10Graph = dnaGraph([[0, 2], [2, 2], [4, 4], [6.6, 4], [6.6, 2], [9.4, 2]], [[1, 2, '㉠'], [5.4, 4, '㉡'], [8, 2, '㉢']]);
const e9Graph = () => {
  const base = dnaGraph(MEI, [])();
  const G = { X: v => 52 + v / 10 * 360, Y: v => 150 - v / 4.6 * 112 };
  let o = line(G.X(3), G.Y(4.45), G.X(5), G.Y(4.45), { w: 2 }) + T(G.X(4), G.Y(4.45) - 6, '㉠', { size: 13 }) + line(G.X(5), G.Y(2.5), G.X(7.4), G.Y(2.5), { w: 2 }) + T(G.X(6.2), G.Y(2.5) - 6, '㉡', { size: 13 });
  return base.replace('</svg>', o + '</svg>');
};

// ── 진화 그래프
const ratioGraph = () => {
  const G = graph({ x0: 52, y0: 160, w: 280, h: 120, xm: 6, ym: 100, xlo: 1, xticks: [1, 2, 3, 4, 5], yticks: [0, 50, 100], xname: '세대', yname: '색의 비율(%)', size: 12 });
  const br = [[1, 20], [2, 34], [3, 55], [4, 72], [5, 86]];
  let o = G.g + poly(br.map(([x, y]) => [G.X(x), G.Y(y)]), { c: '#8a5a2b', w: 3 }) + poly(br.map(([x, y]) => [G.X(x), G.Y(100 - y)]), { c: '#3f8f3a', w: 3, dash: '6 4' });
  br.forEach(([x, y]) => o += dot(G.X(x), G.Y(y), 3.4, '#8a5a2b') + dot(G.X(x), G.Y(100 - y), 3.4, '#3f8f3a'));
  o += T(G.X(5) + 6, G.Y(86) - 6, '갈색', { size: 12.5, anchor: 'start', fill: '#8a5a2b' }) + T(G.X(5) + 6, G.Y(14) + 4, '초록', { size: 12.5, anchor: 'start', fill: '#3f8f3a' });
  return svg(380, 196, o);
};
const t10Graph = ratioGraph, d9Graph = ratioGraph;
const bacteria = stop => () => {
  const panel = (y0, name, pts, c, unit) => {
    const G = graph({ x0: 52, y0, w: 320, h: 78, xm: 10, ym: 10, xticks: [], yticks: [], yname: name, size: 12, grid: false });
    return G.g + poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c, w: 3 }) + TE(46, y0 - 70, unit, { size: 12 });
  };
  const X_ = v => 52 + v * 32;
  let o = panel(112, '전체 세균 수', stop ? [[0, 8], [3, 8.3], [4, 3], [5, 1.4], [6, 1.6], [7, 2.8], [8, 5], [10, 7.6]] : [[0, 8], [3, 8.3], [4, 3], [5, 1.4], [6, 2], [7, 4], [8, 6], [10, 8]], '#3d4652', '많음')
    + panel(238, '내성 세균 비율', stop ? [[0, 0.6], [3, 0.6], [4, 4], [5, 8], [6, 8.6], [7, 7.6], [8, 6.6], [10, 5.4]] : [[0, 0.6], [3, 0.6], [4, 4], [5, 8], [6, 8.6], [10, 8.6]], ORANGE, '높음');
  o += line(X_(3), 24, X_(3), 238, { c: RED, w: 1.4, dash: '5 4' }) + A(X_(3), 252, X_(3), 241, { c: RED });
  if (stop) o += line(X_(6), 24, X_(6), 238, { c: BLUE, w: 1.4, dash: '5 4' }) + A(X_(6), 252, X_(6), 241, { c: BLUE }) + T(X_(3), 266, '㉠', { size: 13, fill: RED }) + T(X_(6), 266, '㉡', { size: 13, fill: BLUE });
  else o += T(X_(3), 266, '항생제 사용 시작', { size: 12, fill: RED });
  o += TE(400, 258, '시간', { size: 12 });
  return svg(420, 272, o);
};
const t11Resist = bacteria(false), x6Anti = bacteria(true);
const beak = labels => () => {
  const before = [2, 5, 9, 14, 9, 5, 2, 1], after = [0, 1, 3, 7, 12, 14, 8, 4];
  let o = '';
  [[before, labels[0], 0], [after, labels[1], 1]].forEach(([d, t, i]) => {
    const x0 = 40 + i * 220, y0 = 150;
    o += line(x0, y0, x0 + 180, y0, { w: 1.4 }) + line(x0, y0, x0, 28, { w: 1.4 });
    d.forEach((v, j) => o += rect(x0 + 8 + j * 21, y0 - v * 7.6, 17, v * 7.6, '#c7a46a', 'stroke="#7a5a2a"'));
    for (const [j, mm] of [[0, 8], [2, 9], [4, 10], [6, 11]]) o += T(x0 + 16 + j * 21, y0 + 16, mm, { size: 12, w: 600 });
    o += TE(x0 + 182, y0 + 32, '부리 깊이(mm)', { size: 12 }) + T(x0 + 96, 20, t, { size: 13 });
  });
  o += TS(2, 188, '세로: 새의 수', { size: 12 });
  return svg(440, 196, o);
};
const t11Beak = beak(['가뭄 전', '가뭄 뒤']), x1Beak = beak(['(가)', '(나)']);
const e15Moth = () => {
  const G = graph({ x0: 52, y0: 160, w: 300, h: 118, xm: 2000, ym: 100, xlo: 1800, xticks: [1850, 1900, 1950, 2000], yticks: [0, 50, 100], xname: '연도', yname: '검은 나방의 비율(%)', size: 12 });
  const pts = [[1848, 2], [1870, 40], [1895, 88], [1930, 92], [1955, 90], [1975, 60], [1990, 28], [2000, 12]];
  let o = G.g + poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c: '#3d3a36', w: 3 }) + pts.map(([x, y]) => dot(G.X(x), G.Y(y), 3, '#3d3a36')).join('');
  return svg(390, 194, o);
};
const d6Moth = () => {
  const g = imgW('moth-dark', 8, 4, 344);
  let o = g.g + mk(g.at('pale')[0], 226, '(가)', { r: 13 }) + mk(g.at('dark')[0], 226, '(나)', { r: 13 });
  return svg(360, 244, o);
};
const d13Limb = () => {
  let o = limbC(70, 6, 'human') + limbC(210, 6, 'bat') + T(70, 192, '(가) 사람', { size: 13 }) + T(210, 192, '(나) 박쥐', { size: 13 });
  return svg(300, 202, o);
};

// ── 분류
const d6Plants = () => {
  let o = '';
  [['p-moss', '(가)'], ['p-fern', '(나)'], ['p-pine', '(다)'], ['p-flower', '(라)']].forEach(([n, t], i) => { const x = 4 + i * 119; o += img(n, x, 2, 112, 96).g + T(x + 56, 116, t, { size: 13 }); });
  return svg(480, 124, o);
};
const d7Star = () => svg(200, 170, img('a-starfish', 8, 6, 184, 158).g);
const t15Key = () => {
  const names = ['솔이끼', '고사리', '소나무', '벚나무'];
  const g = tree(['솔이끼', ['고사리', ['소나무', '벚나무']]], { x0: 60, x1: 340, y0: 26, gap: 40, label: v => v });
  const n = g.nodes.slice().sort((a, b) => a.x - b.x);
  let o = g.g;
  n.forEach((p, i) => o += circ(p.x, p.y, 4, RED) + mk(p.x - 12, p.y - 16, '㉠㉡㉢'[i], { size: 13 }));
  return svg(440, 172, o);
};
const t17Tree = () => svg(420, 190, tree([[['A', 'B'], 'C'], ['D', 'E']], { x0: 60, x1: 350, y0: 22, gap: 36, label: v => v }).g);
const t17Rot = () => {
  const a = tree([['P', 'Q'], 'R'], { x0: 40, x1: 170, y0: 26, gap: 36, label: v => v }), b = tree(['R', ['Q', 'P']], { x0: 260, x1: 390, y0: 26, gap: 36, label: v => v });
  return svg(430, 140, a.g + b.g + T(100, 134, '(가)', { size: 13 }) + T(320, 134, '(나)', { size: 13 }));
};
const d8Tree = () => svg(330, 150, tree([[['A', 'B'], 'C'], 'D'], { x0: 40, x1: 270, y0: 20, gap: 36, label: v => v }).g);
const markedTree = (x0, x1) => {
  const g = tree(['A', ['B', ['C', ['D', 'E']]]], { x0, x1, y0: 20, gap: 34, label: v => v });
  const n = g.nodes.slice().sort((a, b) => a.x - b.x);
  return { g, n };
};
const d12Tree = () => { const { g, n } = markedTree(40, 270); const x = (n[1].x + n[2].x) / 2; return svg(330, 182, g.g + rect(x - 3, n[2].y - 9, 6, 18, RED) + mk(x, n[2].y - 22, '㉠', { size: 13 })); };
const e23Tree = () => { const { g, n } = markedTree(40, 270); return svg(330, 182, g.g + circ(n[2].x, n[2].y, 4.6, RED) + mk(n[2].x - 14, n[2].y - 14, '㉠', { size: 13 })); };
const e20Domain = () => {
  const g = tree(['㉠', ['㉡', '㉢']], { x0: 40, x1: 260, y0: 24, gap: 42, label: v => v + ' 역', size: 14 });
  return svg(330, 140, g.g);
};
const x1Worms = () => {
  let o = '';
  [['a-planaria', '플라나리아'], ['a-earthworm', '지렁이'], ['a-roundworm', '회충']].forEach(([n, t], i) => { const x = 4 + i * 160; o += img(n, x, 4, 150, 64).g + T(x + 75, 88, t, { size: 13 }); });
  return svg(480, 96, o);
};
const x2Tree = () => {
  const g = tree(['해면', ['자포', [[['편형', ['연체', '환형']], ['선형', '절지']], ['극피', '척삭']]]], { x0: 40, x1: 300, y0: 16, gap: 24, label: v => v + '동물' });
  return svg(410, 232, g.g);
};

export const FIGQ = {
  d1Chrom, t1Chrom, x1Nucleo, d7Homolog, t3Homolog, x3Cell, x5Cell,
  t6Ana2, d4Cell, d6Ana, d7Cell, e8Cell, t6Cells, x2Cells, x9Cell, e3Chrom,
  d9Karyo, x8Karyo, e4Karyo,
  t5Cycle, e7Cycle, t5Hist, t7Graph, x3Graph, d10Graph, e9Graph,
  t10Graph, d9Graph, t11Resist, x6Anti, t11Beak, x1Beak, e15Moth, d6Moth, d13Limb,
  d6Plants, d7Star, t15Key, t17Tree, t17Rot, d8Tree, d12Tree, e23Tree, e20Domain, x1Worms, x2Tree,
};
// 문항에서 좁게 싣는 그림은 그 폭 비율만큼 글자를 키운다
const widths = {};
(function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.fig === 'string' && o.w) widths[o.fig] = parseFloat(o.w) / 100; Object.values(o).forEach(walk); })(book);
for (const k of Object.keys(FIGQ)) FIGQ[k] = fitQ(FIGQ[k], 380 * (widths[k] || 1));
