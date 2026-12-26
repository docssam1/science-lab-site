// 중3-2 2단원 「생식과 유전」 탐구·문제·융합 그림.
import { svg, SHOTS, T, P, path, line, rect, circle, arrow, lab, lead, badge, mark, img, crop, box, card, pedigree, dnaGraph, plot, INK, SOFT, DAD, MOM, RED, PED_ON, r1 } from './m32-u02.kit.js';
import { chrom } from './m32-u02.fig-c.js';

const W3 = ['(가)', '(나)', '(다)', '(라)'];
// 3D 장면을 장면 단위 1 = k 화소로 놓는다(한 그림 안에서 염색체 크기가 같게).
const U = (name, cx, cy, k) => { const s = SHOTS[name]; return img(name, cx - s.w * k / 2, cy - s.h * k / 2, s.w * k, s.h * k); };
const rot = (deg, x, y, g) => `<g transform="rotate(${deg} ${x} ${y})">${g}</g>`;
// 염색체의 유전자 자리: 가로 띠와 옆 글자
const locus = (cx, y, w, s, side, size) => {
  const tx = cx + side * (w / 2 + 24);
  return line(cx - w / 2 + 1, y, cx + w / 2 - 1, y, { stroke: '#f6e7a8', width: 6 }) + line(cx + side * (w / 2 + 2), y, tx - side * 8, y, { width: 1.4 }) + T(tx + side * 4, y + size * 0.36, s, { size });
};
const wide = (kind, h) => { const s = SHOTS['homolog-plain']; return (kind[0] === 'L' ? h : h * 0.575) * (0.116 * s.w) / ((kind[0] === 'L' ? 1 : 0.575) * s.h); };

export const FIGQ = {
  // ── 탐구
  i1Agar: () => {
    const p = img('agar-beaker', 128, 6, 330, 290);
    let g = p.g;
    g += lab(p.at('c1'), 126, 284, '한 변 1 cm', { size: 19, anchor: 'end' });
    g += lab(p.at('c2'), 126, 180, '2 cm', { size: 19, anchor: 'end' });
    g += lab(p.at('c3'), 466, 130, '3 cm', { size: 19 });
    g += lab(p.at('liquid'), 122, 66, '수산화 나트륨', { size: 18, anchor: 'end' }) + T(122, 88, '수용액', { size: 18, anchor: 'end' });
    return svg(520, 300, g);
  },
  i1Cut: () => {
    const p = img('agar-cut', 10, 0, 620, 196);
    let g = p.g;
    [['c1', '한 변 1 cm'], ['c2', '한 변 2 cm'], ['c3', '한 변 3 cm']].forEach(([a, s]) => { g += T(p.at(a)[0], 220, s, { size: 22 }); });
    return svg(640, 230, g);
  },
  i2Onion: () => {
    let g = img('onion-cup', 8, 2, 140, 190).g;
    g += crop('root-tip', [0.36, 0.44, 0.64, 1], 186, 6, 120, 186).g;
    const s = SHOTS['root-tip'], k = Math.min(120 / (0.28 * s.w), 186 / (0.56 * s.h)), x0 = 186 + (120 - 0.28 * s.w * k) / 2, y0 = 6 + (186 - 0.56 * s.h * k) / 2;
    const yc = y0 + (0.785 - 0.44) * s.h * k, yt = y0 + (0.998 - 0.44) * s.h * k;
    g += path(`M${x0 + 4} ${yc}h-10V${yt}h10`, { width: 2 }) + T(x0 - 10, (yc + yt) / 2 + 7, '1 cm', { size: 23, anchor: 'end' });
    g += img('prep-stain', 334, 50, 132, 120).g + img('prep-press', 494, 30, 144, 150).g;
    g += arrow(146, 110, 176, 110, { color: SOFT, width: 4 }) + arrow(300, 110, 330, 110, { color: SOFT, width: 4 }) + arrow(466, 110, 492, 110, { color: SOFT, width: 4 });
    [[78, '뿌리 내리기'], [246, '끝 자르기'], [397, '염색하기'], [563, '눌러 펴기']].forEach(([x, t]) => { g += T(x, 226, t, { size: 22 }); });
    return svg(640, 240, g);
  },
  i3Clay: () => {
    let g = '';
    [[1, '난할 전'], [2, '1번 난할'], [4, '2번 난할'], [8, '3번 난할']].forEach(([n, s], i) => {
      const x = 2 + i * 124;
      g += img('clay-' + n, x, 36, 106, 120).g + T(x + 53, 200, s, { size: 21 });
      if (i) g += arrow(x - 17, 104, x - 1, 104, { color: SOFT, width: 3, h: 10 });
    });
    g += line(496, 30, 496, 210, { stroke: '#d8cfba', width: 1.6 }) + img('clay-scale', 504, 34, 132, 130).g + T(570, 200, '저울', { size: 21 });
    return svg(640, 240, g);
  },
  i4Beads: () => {
    const p = img('beads', 10, 34, 500, 200);
    let g = p.g;
    g += T(p.at('bag1')[0], 26, '주머니 1', { size: 20 }) + T(p.at('bag2')[0], 26, '주머니 2', { size: 20 });
    g += circle(130, 258, 10, '#222', INK, 1.5) + T(146, 265, '검은 알 = R', { size: 19, anchor: 'start' });
    g += circle(310, 258, 10, '#fbfaf4', INK, 1.8) + T(326, 265, '흰 알 = r', { size: 19, anchor: 'start' });
    return svg(520, 280, g);
  },
  i5Ped: () => svg(640, 260, pedigree([
    { n: 1, s: 'm', x: 300, y: 34 }, { n: 2, s: 'f', x: 400, y: 34 },
    { n: 5, s: 'm', x: 150, y: 128 }, { n: 3, s: 'f', x: 260, y: 128, on: true }, { n: 4, s: 'm', x: 440, y: 128 },
    { n: 6, s: 'm', x: 150, y: 224, on: true }, { n: 7, s: 'f', x: 260, y: 224 },
  ], [[1, 2, [3, 4]], [5, 3, [6, 7]]], { S: 40, fs: 21 })),

  // ── 01 유형
  t1Meta: () => svg(420, 218, U('mit-meta', 210, 109, 35).g),
  t2Sister: () => {
    const s = SHOTS['chrom-x'], k = 186 / s.h, x0 = 190 - s.w * k / 2;
    let g = img('chrom-x', x0, 6, s.w * k, 186).g;
    g += mark([x0 + 14, 34], 84, 34, '㉠', 24) + mark([x0 + s.w * k - 14, 34], 296, 34, '㉡', 24);
    return svg(380, 198, g);
  },
  t3Order: () => {
    let g = '';
    ['mit-meta', 'mit-pro', 'mit-ana'].forEach((n, i) => { g += U(n, 108 + i * 212, 78, 26.6).g + T(108 + i * 212, 180, W3[i], { size: 23 }); });
    return svg(640, 186, g);
  },
  t4Ana: () => svg(420, 189, U('mit-ana', 210, 95, 31).g + T(52, 42, '(가)', { size: 21 })),
  t5Four: () => {
    let g = '';
    [['mit-pro', '㉠'], ['mit-inter', '㉡'], ['mit-meta', '㉢'], ['mit-telo', '㉣']].forEach(([n, s], i) => { g += U(n, 80 + i * 160, 72, 17.6).g + T(80 + i * 160, 170, s, { size: 27 }); });
    return svg(640, 186, g);
  },

  // ── 01 내신·실력
  n1Graph: () => {
    const G = plot({ x: 58, y: 24, w: 390, h: 130, xr: [0.8, 4.2], yr: [0, 100], xt: [1, 2, 3, 4], yt: [0, 20, 40, 60, 80, 100], size: 18 });
    const curve = f => path(P(Array.from({ length: 31 }, (_, i) => 1 + i * 0.1).map(v => [G.X(v), G.Y(f(v))])), { width: 3 });
    let g = G.g + curve(v => 6 * v * v) + curve(v => v * v * v);
    for (const v of [1, 2, 3, 4]) g += circle(G.X(v), G.Y(6 * v * v), 4.5, INK, '#fff', 1) + rect(G.X(v) - 4, G.Y(v * v * v) - 4, 8, 8, '#fff', INK, 2);
    g += T(G.X(4) + 10, G.Y(96) + 6, '(가)', { size: 18, anchor: 'start' }) + T(G.X(4) + 10, G.Y(64) + 6, '(나)', { size: 18, anchor: 'start' });
    g += T(58, 17, '값', { size: 18 }) + T(448, 197, '한 변의 길이(cm)', { size: 18, anchor: 'end' });
    return svg(520, 200, g);
  },
  n2Chr: () => {
    const s = SHOTS['chrom-x'], k = 107 / s.h, x0 = 190 - s.w * k / 2;
    let g = img('chrom-x', x0, 2, s.w * k, 107).g;
    g += mark([x0 + 8, 20], 110, 28, '㉠', 20) + mark([x0 + s.w * k - 8, 20], 270, 28, '㉡', 20);
    return svg(380, 111, g);
  },
  n3Meta: () => svg(420, 123, U('mit-meta', 210, 61.5, 20.4).g),
  n4Order: () => {
    let g = '';
    ['mit-ana', 'mit-pro', 'mit-telo', 'mit-meta'].forEach((n, i) => { g += U(n, 80 + i * 160, 52, 17).g + T(80 + i * 160, 128, W3[i], { size: 23 }); });
    return svg(640, 133, g);
  },
  n5Plant: () => {
    const p = U('plant-telo', 200, 61.5, 19.2);
    return svg(420, 123, p.g + mark(p.uv(0.5, 0.66), 328, 92, '㉠', 20));
  },
  d2Three: () => {
    let g = '';
    [['mit-pro', 164, 80], ['mit-meta', 476, 80], ['mit-ana', 320, 266]].forEach(([n, x, y], i) => { g += U(n, x, y, 22).g; g += T(x - 108, y - 44, W3[i], { size: 24 }); });
    return svg(640, 350, g);
  },
  d3Dna: () => {
    const G = dnaGraph({ x: 58, y: 34, w: 444, h: 220, xr: [0, 7.6], pts: [[0, 2], [1.2, 2], [3, 4], [5.2, 4], [5.6, 2], [7.6, 2]], size: 19 });
    let g = G.g;
    for (const [a, b, s] of [[1.2, 3, 'A'], [3, 5.2, 'B']]) g += path(`M${G.X(a) + 2} 268v9H${G.X(b) - 2}v-9`, { width: 1.8 }) + T((G.X(a) + G.X(b)) / 2, 304, `구간 ${s}`, { size: 20 });
    for (const t of [1.2, 3, 5.2]) g += line(G.X(t), 34, G.X(t), 254, { stroke: SOFT, width: 1.3, dash: '5 4' });
    return svg(520, 328, g);
  },
  d4Ana: () => svg(460, 290, U('mit-ana-pinch', 230, 145, 49).g),

  // ── 02 유형
  t6Pairs: () => {
    let g = '';
    [['LD', 60, -24, '㉠'], ['SM', 160, 34, '㉡'], ['LM', 260, 22, '㉢'], ['SD', 362, -38, '㉣']].forEach(([kind, x, a, s]) => {
      const h = 96, top = kind[0] === 'L' ? 4 : 24, mid = top + (kind[0] === 'L' ? h : h * 0.575) / 2;
      g += rot(a, x, mid, chrom(kind, x, top, h)) + T(x, 124, s, { size: 21 });
    });
    return svg(420, 130, g);
  },
  t7Locus: () => {
    const h = 124, top = 3, L = 176, R = 244, w = wide('LD', h), y = f => top + h * f;
    let g = chrom('LD', L, top, h) + chrom('LM', R, top, h);
    const dot = (x, f, tx, ty, s) => mark([x, y(f)], tx, ty, s, 17);
    g += dot(L, 1 / 3, 100, y(1 / 3), '㉠') + dot(R, 1 / 8, 322, 16, '㉡') + dot(R, 1 / 3, 322, y(1 / 3) + 6, '㉢') + dot(R, 3 / 4, 322, y(3 / 4), '㉣');
    return svg(420, 130, g);
  },
  t8Two: () => {
    return svg(640, 135, U('mei-meta1', 180, 56.5, 18.4).g + U('mei-ana2-one', 462, 56.5, 18.4).g + T(180, 131, '(가)', { size: 22 }) + T(462, 131, '(나)', { size: 22 }));
  },
  t9Ana1: () => svg(420, 135, U('mei-ana1', 210, 67.5, 22.4).g),
  t10Meta2: () => svg(420, 135, U('mei-meta2-one', 210, 67.5, 30).g),
  t11Lines: () => {
    const G = plot({ x: 58, y: 28, w: 350, h: 140, xr: [0, 4.15], yr: [0, 17], xt: [0, 1, 2, 3, 4], yt: [0, 4, 8, 12, 16], size: 20 });
    const q = v => path(P(v.map((n, i) => [G.X(i), G.Y(n)])), { width: 3 });
    let g = G.g + q([1, 2, 4, 8, 16]) + q([16, 8, 4, 2, 1]);
    [1, 2, 4, 8, 16].forEach((n, i) => { g += circle(G.X(i), G.Y(n), 4.6, INK, '#fff', 1); });
    [16, 8, 4, 2, 1].forEach((n, i) => { g += rect(G.X(i) - 4, G.Y(n) - 4, 8, 8, '#fff', INK, 2.2); });
    g += T(G.X(4) + 12, G.Y(16) + 6, '(가)', { size: 20, anchor: 'start' }) + T(G.X(4) + 12, G.Y(1) + 4, '(나)', { size: 20, anchor: 'start' });
    g += T(10, 19, '상대값', { size: 20, anchor: 'start' }) + T(404, 211, '난할 횟수(회)', { size: 20, anchor: 'end' });
    return svg(480, 216, g);
  },

  // ── 02 내신·실력
  n6Set: () => {
    let g = '';
    [['LD', 62, -18, '㉠'], ['SD', 160, 32, '㉡'], ['LM', 262, 20, '㉢'], ['SM', 362, -28, '㉣']].forEach(([kind, x, a, s]) => {
      const h = 184, top = kind[0] === 'L' ? 10 : 49, mid = top + (kind[0] === 'L' ? h : h * 0.575) / 2;
      g += rot(a, x, mid, chrom(kind, x, top, h)) + T(x, 228, s, { size: 24 });
    });
    return svg(420, 240, g);
  },
  n7Tetrad: () => svg(420, 189, U('mei-pro1', 210, 94.5, 31).g),
  n8Three: () => {
    const k = 27;
    return svg(640, 218, U('mei-meta2-one', 80, 92, k).g + U('mei-meta1', 265, 92, k).g + U('mei-ana1', 530, 92, k).g + T(80, 204, '(가)', { size: 24 }) + T(265, 204, '(나)', { size: 24 }) + T(530, 204, '(다)', { size: 24 }));
  },
  n9Dna: () => {
    const G = dnaGraph({ x: 52, y: 30, w: 450, h: 160, xr: [0, 8], pts: [[0, 2], [1, 2], [2.2, 4], [4, 4], [4.4, 2], [5.9, 2], [6.7, 1], [8, 1]], size: 18 });
    let g = G.g;
    for (const [a, b, s] of [[1, 2.2, 'A'], [2.2, 4.4, 'B'], [4.4, 5.9, 'C'], [5.9, 6.7, 'D'], [6.7, 8, 'E']]) g += path(`M${G.X(a) + 2} 198v8H${G.X(b) - 2}v-8`, { width: 1.8 }) + T((G.X(a) + G.X(b)) / 2, 228, s, { size: 19 });
    for (const t of [1, 2.2, 4.4, 5.9, 6.7]) g += line(G.X(t), 30, G.X(t), 190, { stroke: SOFT, width: 1.2, dash: '5 4' });
    return svg(520, 234, g);
  },
  n10Two: () => svg(640, 243, U('mei-ana1', 164, 105, 34).g + U('mit-ana', 476, 105, 34).g + T(164, 236, '(가)', { size: 24 }) + T(476, 236, '(나)', { size: 24 })),
  n11Stages: () => {
    let g = '';
    [4, 2, 8, 1].forEach((n, i) => { const x = 58 + (i % 2) * 196, y = 4 + Math.floor(i / 2) * 210; g += img('cleave-' + n, x, y, 170, 170).g + T(x + 85, y + 190, W3[i], { size: 23 }); });
    return svg(480, 410, g);
  },
  d5Alleles: () => {
    let g = circle(220, 173, 168, '#f6e7d8', '#8a4c66', 7);
    const h = 220, st = 116, sh = h * 0.575, wl = wide('LD', h), ws = wide('SD', h);
    g += chrom('LD', 138, 62, h) + chrom('LM', 188, 62, h) + chrom('SD', 262, st, h) + chrom('SM', 310, st, h);
    const yA = 62 + h * 0.2, yB = st + sh * 0.68;
    g += locus(138, yA, wl, 'A', -1, 24) + locus(188, yA, wl, 'a', 1, 24) + locus(262, yB, ws, 'B', -1, 24) + locus(310, yB, ws, 'b', 1, 24);
    return svg(440, 346, g);
  },
  d6Gam: () => {
    const at = SHOTS['gametes-five'].at;
    const cellAt = (i, x, y, w) => { const [u] = at['g' + (i + 1)]; return crop('gametes-five', [Math.max(0, u - 0.1), 0.55, Math.min(1, u + 0.1), 1], x - w / 2, y, w, w).g; };
    let g = crop('gametes-five', [0.37, 0, 0.63, 0.49], 214, 2, 212, 184).g + T(206, 104, '(가)', { size: 27, anchor: 'end' });
    g += arrow(320, 188, 320, 214, { color: SOFT, width: 5, h: 15 });
    ['㉠', '㉡', '㉢'].forEach((s, i) => { g += cellAt(i, 108 + i * 212, 218, 182) + T(108 + i * 212, 426, s, { size: 30 }); });
    ['㉣', '㉤'].forEach((s, i) => { g += cellAt(3 + i, 214 + i * 212, 434, 182) + T(214 + i * 212, 642, s, { size: 30 }); });
    return svg(640, 652, g);
  },
  d7Both: () => {
    const G = dnaGraph({ x: 60, y: 36, w: 560, h: 186, xr: [0, 7.6], pts: [[0, 2], [0.8, 2], [2.2, 4], [4, 4], [4.4, 2], [5.8, 2], [6.2, 1], [7.6, 1]], size: 23 });
    let g = G.g;
    for (const [a, b, s] of [[0.8, 2.2, 'A'], [2.2, 4.4, 'B'], [4.4, 5.8, 'C'], [6.2, 7.6, 'D']]) g += path(`M${G.X(a) + 3} 232v9H${G.X(b) - 3}v-9`, { width: 2 }) + T((G.X(a) + G.X(b)) / 2, 268, s, { size: 25 });
    for (const t of [0.8, 2.2, 4.4, 5.8, 6.2]) g += line(G.X(t), 36, G.X(t), 222, { stroke: SOFT, width: 1.3, dash: '5 4' });
    g += line(0, 284, 640, 284, { stroke: '#d8cfba', width: 1.6 });
    g += U('mei-ana1', 188, 380, 31).g + U('mei-meta2-one', 494, 380, 31).g + T(188, 500, '㉠', { size: 28 }) + T(494, 500, '㉡', { size: 28 });
    return svg(640, 504, g);
  },
  d8Two: () => {
    const k = 18;
    let g = T(10, 34, '(가)', { size: 26, anchor: 'start' });
    const a = U('mit-meta', 300, 122, k);
    g += U('cell-2n', 100, 122, k).g + a.g + U('mit-daughter', 508, 122, k).g;
    g += arrow(175, 122, 222, 122, { color: SOFT, width: 4, h: 13 }) + arrow(376, 122, 412, 122, { color: SOFT, width: 4, h: 13 });
    g += mark(a.uv(0.458, 0.14), 222, 34, '㉠', 24);
    g += line(0, 252, 640, 252, { stroke: '#d8cfba', width: 1.6 }) + T(10, 290, '(나)', { size: 26, anchor: 'start' });
    g += U('cell-2n', 74, 440, k).g + U('mei-meta1', 250, 440, k).g + U('mei-telo1', 409, 440, k).g + U('mei-gametes', 564, 440, k).g;
    g += arrow(144, 440, 178, 440, { color: SOFT, width: 4, h: 13 }) + arrow(321, 440, 355, 440, { color: SOFT, width: 4, h: 13 }) + arrow(462, 440, 498, 440, { color: SOFT, width: 4, h: 13 });
    return svg(640, 540, g);
  },

  // ── 03
  n12Cross: () => {
    const fl = (u, x, y, w, h) => crop('trait-flower-color', u ? [0.55, 0, 1, 1] : [0, 0, 0.45, 1], x, y, w, h).g;
    let g = fl(0, 126, 2, 84, 84) + fl(1, 310, 2, 84, 84) + T(260, 54, '×', { size: 34, halo: 0 });
    g += T(122, 40, '순종', { size: 19, anchor: 'end' }) + T(122, 62, '보라 꽃', { size: 19, anchor: 'end' });
    g += T(398, 40, '순종', { size: 19, anchor: 'start' }) + T(398, 62, '흰 꽃', { size: 19, anchor: 'start' });
    g += arrow(260, 82, 260, 128, { color: INK, width: 3.4, h: 13 });
    [0, 1, 2, 3].forEach(i => { g += fl(0, 106 + i * 80, 134, 72, 72); });
    g += T(260, 228, '자손: 모두 보라 꽃', { size: 19 });
    return svg(520, 234, g);
  },
  n13Punnett: () => {
    const X = 130, Y = 44, W = 100, H = 68;
    let g = rect(X, Y, W * 2, H * 2, '#fff', INK, 2.2) + line(X + W, Y, X + W, Y + H * 2, { width: 1.6 }) + line(X, Y + H, X + W * 2, Y + H, { width: 1.6 });
    ['R', 'r'].forEach((s, i) => { g += badge(X + W * (i + 0.5), 22, s, 22) + badge(X - 30, Y + H * (i + 0.5), s, 22); });
    g += T(X + W * 0.5, Y + 44, 'RR', { size: 26 }) + T(X + W * 1.5, Y + 44, 'Rr', { size: 26 }) + T(X + W * 0.5, Y + H + 44, 'Rr', { size: 26 }) + T(X + W * 1.5, Y + H + 44, '㉠', { size: 30 });
    return svg(420, 189, g);
  },
  n14Cell: () => {
    let g = `<ellipse cx="210" cy="94.5" rx="150" ry="90" fill="#f6e7d8" stroke="#8a4c66" stroke-width="6"/>`;
    const h = 130, w = wide('LD', h), ws = wide('SD', h);
    g += chrom('LD', 130, 30, h) + chrom('LM', 170, 30, h) + chrom('SD', 244, 56, h) + chrom('SM', 282, 56, h);
    g += locus(130, 62, w, 'R', -1, 22) + locus(170, 62, w, 'r', 1, 22) + locus(244, 98, ws, 'Y', -1, 22) + locus(282, 98, ws, 'y', 1, 22);
    return svg(420, 189, g);
  },
  d9Gens: () => {
    let g = img('seed-ry', 26, 18, 80, 80).g + img('seed-wy', 26, 160, 80, 80).g + T(66, 122, '(가) × (나)', { size: 23 });
    g += path('M112 58h30v142h-30', { width: 2.6 }) + arrow(142, 129, 204, 129, { width: 3 });
    g += img('seed-ry', 212, 84, 90, 90).g + T(257, 204, '(다)', { size: 24 });
    g += arrow(316, 129, 398, 129, { width: 3 }) + T(357, 110, '자가', { size: 23 }) + T(357, 160, '수분', { size: 23 });
    g += img('pea-bowl-shape', 406, 40, 228, 170).g + T(520, 240, '(라)', { size: 24 });
    return svg(640, 288, g);
  },
  d10Bars: () => {
    const G = plot({ x: 62, y: 28, w: 444, h: 166, xr: [0, 4], yr: [0, 350], yt: [0, 50, 100, 150, 200, 250, 300, 350], size: 18 });
    let g = G.g;
    [['둥글·황색', 302, '#e6b83c'], ['둥글·녹색', 298, '#6f9a3a'], ['주름·황색', 99, '#e6b83c'], ['주름·녹색', 101, '#6f9a3a']].forEach(([s, v, c], i) => {
      const x = G.X(i + 0.5);
      g += rect(x - 30, G.Y(v), 60, G.Y(0) - G.Y(v), c, INK, 1.6) + T(x, G.Y(v) - 6, v, { size: 18 }) + T(x, 218, s, { size: 18 });
    });
    g += T(8, 17, '자손 수', { size: 18, anchor: 'start' });
    return svg(520, 234, g);
  },
  d11Cell: () => {
    let g = `<ellipse cx="220" cy="99" rx="156" ry="94" fill="#f6e7d8" stroke="#8a4c66" stroke-width="6"/>`;
    const h = 136, w = wide('LD', h), ws = wide('SD', h);
    g += chrom('LD', 138, 31, h) + chrom('LM', 180, 31, h) + chrom('SD', 256, 58, h) + chrom('SM', 296, 58, h);
    g += locus(138, 66, w, 'R', -1, 23) + locus(180, 66, w, 'R', 1, 23) + locus(256, 102, ws, 'Y', -1, 23) + locus(296, 102, ws, 'y', 1, 23);
    return svg(440, 198, g);
  },

  // ── 04 유형·내신
  t12Ped: () => svg(340, 108, pedigree([{ n: 1, s: 'm', x: 130, y: 22 }, { n: 2, s: 'f', x: 220, y: 22 }, { n: 3, s: 'm', x: 130, y: 85, on: true }, { n: 4, s: 'f', x: 220, y: 85 }], [[1, 2, [3, 4]]], { S: 31, fs: 15 })),
  t13Ped: () => svg(340, 108, pedigree([{ n: 1, s: 'm', x: 130, y: 22, on: true }, { n: 2, s: 'f', x: 220, y: 22, on: true }, { n: 3, s: 'm', x: 130, y: 85 }, { n: 4, s: 'f', x: 220, y: 85, on: true }], [[1, 2, [3, 4]]], { S: 31, fs: 15 })),
  t14Ped: () => svg(340, 108, pedigree([{ n: 1, s: 'm', x: 130, y: 22, on: true }, { n: 2, s: 'f', x: 220, y: 22 }, { n: 3, s: 'f', x: 130, y: 85 }, { n: 4, s: 'm', x: 220, y: 85, on: true }], [[1, 2, [3, 4]]], { S: 31, fs: 15 })),
  n15Twins: () => {
    const egg = (cx, y) => crop('sperm-egg', [0, 0, 0.505, 1], cx - 21, y, 42, 42).g, sperm = (cx, y) => crop('sperm-egg', [0.715, 0.3, 1, 0.72], cx - 19, y, 38, 28).g;
    const zy = (cx, y, s) => img('cleave-1', cx - s / 2, y, s, s).g, kid = cx => card(cx - 38, 148, 76, 30, ['아이'], { size: 18, fill: '#fff' });
    let g = T(130, 204, '(가)', { size: 20 }) + T(390, 204, '(나)', { size: 20 }) + line(260, 8, 260, 200, { stroke: '#d8cfba', width: 1.6 });
    g += egg(116, 2) + sperm(158, 8) + arrow(130, 44, 130, 54, { color: SOFT, h: 8 }) + zy(130, 55, 40);
    g += arrow(114, 96, 90, 106, { color: SOFT, h: 8 }) + arrow(146, 96, 170, 106, { color: SOFT, h: 8 }) + zy(80, 100, 38) + zy(180, 100, 38);
    g += arrow(80, 137, 80, 147, { color: SOFT, h: 8 }) + arrow(180, 137, 180, 147, { color: SOFT, h: 8 }) + kid(80) + kid(180);
    g += egg(326, 2) + sperm(368, 8) + egg(432, 2) + sperm(474, 8);
    g += arrow(346, 46, 342, 68, { color: SOFT, h: 9 }) + arrow(452, 46, 448, 68, { color: SOFT, h: 9 }) + zy(340, 70, 42) + zy(446, 70, 42);
    g += arrow(340, 114, 340, 147, { color: SOFT, h: 9 }) + arrow(446, 114, 446, 147, { color: SOFT, h: 9 }) + kid(340) + kid(446);
    return svg(520, 211, g);
  },
  n16Ped: () => svg(640, 259, pedigree([
    { n: 1, s: 'm', x: 310, y: 32 }, { n: 2, s: 'f', x: 410, y: 32 },
    { n: 5, s: 'm', x: 160, y: 128 }, { n: 3, s: 'f', x: 270, y: 128 }, { n: 4, s: 'm', x: 450, y: 128, on: true },
    { n: 6, s: 'm', x: 160, y: 224, on: true }, { n: 7, s: 'f', x: 270, y: 224 },
  ], [[1, 2, [3, 4]], [5, 3, [6, 7]]], { S: 46, fs: 23 })),
  n17Ped: () => svg(520, 211, pedigree([
    { n: 1, s: 'm', x: 160, y: 46, on: true }, { n: 2, s: 'f', x: 270, y: 46 },
    { n: 3, s: 'm', x: 215, y: 164 }, { n: 4, s: 'f', x: 360, y: 164, on: true },
  ], [[1, 2, [3]], [3, 4]], { S: 44, fs: 20 })),
  n18Ped: () => svg(480, 194, pedigree([
    { n: 1, s: 'm', x: 190, y: 40, on: true }, { n: 2, s: 'f', x: 290, y: 40, on: true },
    { n: 3, s: 'f', x: 190, y: 152 }, { n: 4, s: 'm', x: 290, y: 152, on: true },
  ], [[1, 2, [3, 4]]], { S: 42, fs: 19 })),
  n19Blood: () => svg(480, 194, pedigree([
    { n: 1, s: 'm', x: 180, y: 30, sub: 'A형' }, { n: 2, s: 'f', x: 300, y: 30, sub: 'B형' },
    { n: 3, s: 'f', x: 180, y: 138, sub: 'O형' }, { n: 4, s: 'm', x: 300, y: 138, sub: 'A형' },
  ], [[1, 2, [3, 4]]], { S: 38, fs: 18 })),
  n20Chrom: () => {
    let g = '';
    [[0, 'A', 'B', '남편'], [260, 'A', 'O', '아내']].forEach(([x, a, b, who]) => {
      const h = 160, w = wide('LD', h);
      g += chrom('LD', x + 106, 8, h) + chrom('LM', x + 154, 8, h) + locus(x + 106, 40, w, a, -1, 22) + locus(x + 154, 40, w, b, 1, 22);
      g += T(x + 130, 202, who, { size: 20 });
    });
    g += line(260, 10, 260, 196, { stroke: '#d8cfba', width: 1.6 });
    return svg(520, 211, g);
  },
  d1Grow: () => {
    const G = plot({ x: 60, y: 30, w: 420, h: 160, xr: [0, 28], yr: [0, 9], xt: [0, 8, 16, 24], yt: [0, 2, 4, 6, 8], size: 19 });
    let g = G.g + path(`M${G.X(0)} ${G.Y(1)}H${G.X(8)}V${G.Y(2)}H${G.X(16)}V${G.Y(4)}H${G.X(24)}V${G.Y(8)}H${G.X(27)}`, { width: 3.4 });
    [[0, 1], [8, 2], [16, 4], [24, 8]].forEach(([t, n]) => { g += circle(G.X(t), G.Y(n), 5, INK, '#fff', 1.2); });
    g += T(8, 20, '세포 수(개)', { size: 19, anchor: 'start' }) + T(480, 238, '지난 시간(시간)', { size: 19, anchor: 'end' });
    return svg(520, 244, g);
  },
  d16Twin: () => {
    const G = plot({ x: 62, y: 62, w: 440, h: 170, xr: [0, 3], yr: [0, 100], yt: [0, 20, 40, 60, 80, 100], size: 19 });
    let g = G.g;
    const bar = (x, v, fill) => rect(x, G.Y(v), 44, G.Y(0) - G.Y(v), fill, INK, 1.8) + T(x + 22, G.Y(v) - 6, v, { size: 19 });
    [['(가)', 96, 46], ['(나)', 54, 50], ['(다)', 88, 56]].forEach(([s, a, b], i) => {
      const x = G.X(i + 0.5);
      g += bar(x - 48, a, '#4a4034') + bar(x + 4, b, '#e9e2d1') + T(x, 260, s, { size: 20 });
    });
    g += T(8, 24, '일치율(%)', { size: 19, anchor: 'start' });
    g += rect(232, 8, 20, 20, '#4a4034', INK, 1.6) + T(258, 25, '1란성', { size: 19, anchor: 'start' }) + rect(350, 8, 20, 20, '#e9e2d1', INK, 1.6) + T(376, 25, '2란성', { size: 19, anchor: 'start' });
    return svg(520, 270, g);
  },
  t7Two: () => {
    const fam = (y, on) => pedigree([
      { n: 1, s: 'm', x: 168, y, on: on[0] }, { n: 2, s: 'f', x: 306, y, on: on[1] },
      { n: 3, s: 'f', x: 168, y: y + 140, on: on[2] }, { n: 4, s: 'm', x: 306, y: y + 140, on: on[3] },
    ], [[1, 2, [3, 4]]], { S: 52, fs: 24 });
    let g = fam(72, [false, false, true, false]) + fam(346, [false, false, false, true]);
    g += T(12, 32, '(가) 귓불', { size: 23, anchor: 'start' }) + T(12, 306, '(나) 혀 말기', { size: 23, anchor: 'start' });
    g += line(0, 264, 460, 264, { stroke: '#d8cfba', width: 1.6 });
    return svg(460, 540, g);
  },
  n21Meio: () => {
    const k = 18;
    let g = U('cell-2n', 74, 76, k).g + U('mei-meta1', 250, 76, k).g + U('mei-telo1', 409, 76, k).g + U('mei-gametes', 564, 76, k).g;
    g += arrow(144, 76, 178, 76, { color: SOFT, width: 4, h: 13 }) + arrow(321, 76, 355, 76, { color: SOFT, width: 4, h: 13 }) + arrow(462, 76, 498, 76, { color: SOFT, width: 4, h: 13 });
    return svg(640, 156, g);
  },
  e10Rr: () => {
    const h = 176, top = 6, L = 176, R = 250, w = wide('LD', h);
    let g = chrom('LD', L, top, h) + chrom('LM', R, top, h);
    g += locus(L, top + h * 0.22, w, 'R', -1, 27) + locus(R, top + h * 0.22, w, 'r', 1, 27);
    return svg(420, 188, g);
  },
  // ── 04 실력
  d12Ped: () => svg(640, 480, pedigree([
    { n: 1, s: 'm', x: 100, y: 62 }, { n: 2, s: 'f', x: 230, y: 62 }, { n: 3, s: 'm', x: 410, y: 62 }, { n: 4, s: 'f', x: 540, y: 62, on: true },
    { n: 5, s: 'f', x: 90, y: 240, on: true }, { n: 6, s: 'm', x: 240, y: 240 }, { n: 7, s: 'f', x: 475, y: 240 },
    { n: 8, s: 'm', x: 358, y: 414, on: true },
  ], [[1, 2, [5, 6]], [3, 4, [7]], [6, 7, [8]]], { S: 56, fs: 25 })),
  d13Ped: () => svg(640, 432, pedigree([
    { n: 1, s: 'm', x: 80, y: 62, on: true }, { n: 2, s: 'f', x: 210, y: 62 }, { n: 3, s: 'm', x: 420, y: 62, on: true }, { n: 4, s: 'f', x: 550, y: 62, on: true },
    { n: 5, s: 'f', x: 145, y: 214 }, { n: 6, s: 'm', x: 410, y: 214, on: true }, { n: 7, s: 'f', x: 560, y: 214 },
    { n: 8, s: 'f', x: 278, y: 368, on: true },
  ], [[1, 2, [5]], [3, 4, [6, 7]], [5, 6, [8]]], { S: 56, fs: 25 })),
  d14Blood: () => svg(560, 460, pedigree([
    { n: 1, s: 'm', x: 160, y: 92, sub: 'A형' }, { n: 2, s: 'f', x: 310, y: 92, sub: 'B형' },
    { n: 3, s: 'f', x: 120, y: 336, sub: 'O형' }, { n: 4, s: 'm', x: 300, y: 336, sub: 'AB형' }, { n: 5, s: 'f', x: 450, y: 336, sub: 'O형' },
  ], [[1, 2, [3, 4]], [4, 5]], { S: 50, fs: 23 })),
  d15Sex: () => {
    const X = 130, Y = 84, W = 120, H = 84;
    let g = T(X + W, 26, '아버지 XY', { size: 22 }) + T(48, Y + H - 12, '어머니', { size: 21 }) + T(48, Y + H + 20, 'X′X', { size: 23 });
    g += rect(X, Y, W * 2, H * 2, '#fff', INK, 2.4) + line(X + W, Y, X + W, Y + H * 2, { width: 1.6 }) + line(X, Y + H, X + W * 2, Y + H, { width: 1.6 });
    g += T(X + W * 0.5, 68, 'X', { size: 25 }) + T(X + W * 1.5, 68, 'Y', { size: 25 }) + T(X - 16, Y + H * 0.5 + 8, 'X′', { size: 25, anchor: 'end' }) + T(X - 16, Y + H * 1.5 + 8, 'X', { size: 25, anchor: 'end' });
    return svg(420, 260, g);
  },

  // ── 융합
  steamGarden: () => svg(640, 408, crop('pollen-brush', [0.17, 0.02, 0.86, 0.98], 0, 0, 640, 408).g),

  // ── 대단원 평가
  e1Meta: () => {
    const p = U('mit-meta', 230, 145, 47);
    let g = p.g;
    g += mark(p.uv(0.462, 0.145), 40, 36, '㉠', 25) + mark(p.uv(0.522, 0.145), 420, 36, '㉡', 25);
    g += mark(p.uv(0.463, 0.67), 40, 196, '㉢', 25) + mark(p.uv(0.512, 0.84), 420, 256, '㉣', 25);
    return svg(460, 290, g);
  },
  e2Phase: () => {
    let g = '';
    [['plant-pro', 164, 76], ['plant-ana', 476, 76], ['plant-meta', 320, 228]].forEach(([n, x, y], i) => { g += U(n, x, y, 23.6).g + T(x - 112, y - 46, W3[i], { size: 24 }); });
    return svg(640, 305, g);
  },
  e3Ana1: () => svg(420, 265, U('mei-ana1', 210, 132.5, 43).g),
  e4Dna: () => {
    let g = '';
    [[[[0, 2], [1, 2], [2.5, 4], [4.6, 4], [5.2, 2], [8, 2]], '(가)', 36], [[[0, 2], [1, 2], [2.5, 4], [4, 4], [4.4, 2], [5.8, 2], [6.4, 1], [8, 1]], '(나)', 336]].forEach(([pts, s, y]) => {
      const G = dnaGraph({ x: 62, y, w: 504, h: 244, xr: [0, 8], pts, size: 23 });
      g += G.g + T(604, y + 134, s, { size: 26 });
    });
    return svg(640, 592, g);
  },
  e5Gam: () => {
    let g = crop('sperm-egg', [0, 0, 0.505, 1], 24, 22, 260, 254).g + crop('sperm-egg', [0.715, 0.3, 1, 0.72], 330, 108, 170, 112).g;
    g += T(154, 312, '(가)', { size: 22 }) + T(415, 312, '(나)', { size: 22 });
    return svg(520, 328, g);
  },
  e6Cross: () => {
    let g = img('seed-ry', 120, 8, 72, 72).g + img('seed-rg', 328, 8, 72, 72).g + T(260, 56, '×', { size: 34, halo: 0 });
    g += T(112, 40, '황색', { size: 19, anchor: 'end' }) + T(112, 62, 'YY', { size: 20, anchor: 'end' }) + T(408, 40, '녹색', { size: 19, anchor: 'start' }) + T(408, 62, 'yy', { size: 20, anchor: 'start' });
    g += arrow(260, 74, 260, 112, { width: 3 });
    g += img('seed-ry', 224, 118, 72, 72).g + T(312, 150, '잡종 1대', { size: 19, anchor: 'start' }) + T(312, 174, 'Yy', { size: 20, anchor: 'start' });
    g += arrow(260, 194, 260, 232, { width: 3 }) + T(274, 220, '자가 수분', { size: 19, anchor: 'start' });
    g += rect(130, 238, 260, 56, '#fbfaf6', INK, 2, 10).replace('<rect ', '<rect stroke-dasharray="8 6" ') + T(260, 276, '?', { size: 34, halo: 0 });
    g += T(260, 320, '잡종 2대 씨 1200개', { size: 19 });
    return svg(520, 328, g);
  },
  e7Chrom: () => {
    const h = 276, st = 76, sh = h * 0.575, w = wide('LD', h), ws = wide('SD', h);
    let g = chrom('LD', 90, 12, h) + chrom('LM', 148, 12, h) + chrom('SD', 272, st, h) + chrom('SM', 330, st, h);
    g += locus(90, 12 + h * 0.3, w, 'A', -1, 24) + locus(148, 12 + h * 0.3, w, 'a', 1, 24) + locus(272, st + sh * 0.7, ws, 'B', -1, 24) + locus(330, st + sh * 0.7, ws, 'b', 1, 24);
    return svg(420, 306, g);
  },
  e14Ped: () => svg(480, 360, pedigree([
    { n: 1, s: 'm', x: 180, y: 82 }, { n: 2, s: 'f', x: 300, y: 82 },
    { n: 3, s: 'f', x: 180, y: 274, on: true }, { n: 4, s: 'm', x: 300, y: 274 },
  ], [[1, 2, [3, 4]]], { S: 52, fs: 21 })),
  e15Ped: () => svg(640, 480, pedigree([
    { n: 1, s: 'm', x: 190, y: 66 }, { n: 2, s: 'f', x: 330, y: 66 },
    { n: 3, s: 'f', x: 260, y: 240, on: true }, { n: 4, s: 'm', x: 440, y: 240 },
    { n: 5, s: 'f', x: 350, y: 414 },
  ], [[1, 2, [3]], [3, 4, [5]]], { S: 56, fs: 25 })),
  e16Blood: () => svg(480, 360, pedigree([
    { n: 1, s: 'm', x: 180, y: 72, sub: 'A형' }, { n: 2, s: 'f', x: 300, y: 72, sub: 'B형' },
    { n: 3, s: 'f', x: 180, y: 262, sub: 'O형' }, { n: 4, s: 'm', x: 300, y: 262, q: true },
  ], [[1, 2, [3, 4]]], { S: 52, fs: 21 })),

  // ── 도전
  t1Dna: () => {
    const G = dnaGraph({ x: 60, y: 36, w: 560, h: 190, xr: [0, 9.4], pts: [[0, 2], [0.8, 2], [1.8, 4], [3, 4], [3.4, 2], [4.6, 2], [5.4, 4], [6.6, 4], [7, 2], [7.8, 2], [8.2, 1], [9.4, 1]], size: 23 });
    let g = G.g;
    for (const [a, b, s] of [[1.8, 3, 'A'], [3.4, 4.6, 'B'], [5.4, 6.6, 'C'], [8.2, 9.4, 'D']]) g += path(`M${G.X(a) + 3} 236v9H${G.X(b) - 3}v-9`, { width: 2 }) + T((G.X(a) + G.X(b)) / 2, 273, s, { size: 25 });
    g = g.replace('DNA 상대량', '세포 1개의 DNA 상대량');
    return svg(640, 288, g);
  },
  t2Three: () => {
    let g = pedigree([
      { n: 1, s: 'm', x: 96, y: 58 }, { n: 2, s: 'f', x: 196, y: 58 }, { n: 3, s: 'm', x: 146, y: 168, on: true },
      { n: 4, s: 'm', x: 430, y: 58, on: true }, { n: 5, s: 'f', x: 540, y: 58 }, { n: 6, s: 'f', x: 430, y: 168, on: true }, { n: 7, s: 'm', x: 540, y: 168 },
      { n: 8, s: 'm', x: 110, y: 270, on: true }, { n: 9, s: 'f', x: 210, y: 270 }, { n: 11, s: 'm', x: 420, y: 270 }, { n: 12, s: 'f', x: 520, y: 270, on: true },
      { n: 10, s: 'm', x: 160, y: 378 }, { n: 13, s: 'f', x: 470, y: 378 },
    ], [[1, 2, [3]], [4, 5, [6, 7]], [8, 9, [10]], [11, 12, [13]], [10, 13]], { S: 42, fs: 22 });
    g += T(34, 30, '(가)', { size: 24 }) + T(352, 30, '(나)', { size: 24 }) + T(34, 244, '(다)', { size: 24 });
    g += line(0, 214, 640, 214, { stroke: '#d8cfba', width: 1.6 }) + line(314, 6, 314, 206, { stroke: '#d8cfba', width: 1.6 });
    return svg(640, 410, g);
  },
  t3Blood: () => svg(640, 326, pedigree([
    { n: 1, s: 'm', x: 90, y: 40, sub: 'A형' }, { n: 2, s: 'f', x: 214, y: 40, sub: 'O형' }, { n: 3, s: 'm', x: 426, y: 40, sub: 'O형' }, { n: 4, s: 'f', x: 550, y: 40, sub: 'B형' },
    { n: 5, s: 'm', x: 152, y: 170, sub: 'A형' }, { n: 6, s: 'f', x: 488, y: 170, sub: 'B형' },
    { n: '', s: 'f', x: 320, y: 294, q: true },
  ], [[1, 2, [5]], [3, 4, [6]], [5, 6, ['']]], { S: 46, fs: 22 }).replace(/<circle cx="320" cy="294"[^>]*>/, m => `<rect x="297" y="271" width="46" height="46" rx="14" fill="#fff" stroke="#4a4034" stroke-width="2.2" stroke-dasharray="6 5"/>`)),
};
