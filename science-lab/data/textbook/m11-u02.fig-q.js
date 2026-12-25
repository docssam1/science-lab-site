// 탐구·유형·실력 쪽 그림. 물음의 답이 보이지 않게 기호만 붙인다.
import { C, svg, txt } from '../../textbook/figures.js';
import { put, more, fit, fitX, INK, GRN, r1, T, line, A, lab, mark, card, photo, photoX } from './m11-u02.fig-c.js';

const BLUE = '#2f62cc', PINK = '#b4235a', LEAF = '#3f8f2a';
const arrow = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { c: '#4b4335', w: 1.4 });
const sym = (x, y, s, size = 12.5) => T(x, y, s, { size, w: 800 });
// (가)(나)… 아래에 기호를 둔 그림 칸
const cells = (W, H, list, { gap = 4, fill = 'none' } = {}) => {
  const w = (W - gap * (list.length - 1)) / list.length;
  return list.map(([draw, s], i) => { const x = i * (w + gap); return (fill === 'none' ? '' : card(x, 0, w, H, fill)) + draw(x, w) + sym(x + w / 2, H - 4, s); }).join('');
};
const in3d = (name, f = fit, pad = 4, top = 4, bottom = 20) => H => (x, w) => f(name, x + pad, top, w - pad * 2, H - top - bottom).g;

// ── 모식도 세포(현미경 시야 안)
const nucleus = (x, y, r, c) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.85}" fill="${c}" stroke="#222" stroke-width=".7"/>`;
const grains = (pts, r = 3.6) => pts.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.65}" transform="rotate(${i * 37} ${x} ${y})" fill="${LEAF}" stroke="#23601a" stroke-width=".6"/>`).join('');
const blobCell = (x, y, k, nc) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-34 -6C-36 -24 -16 -30 0 -27C16 -33 36 -20 34 -2C40 16 20 32 4 28C-14 34 -38 20 -34 -6Z" fill="#dbe9f7" stroke="#5f7fa8" stroke-width="1.3"/><path d="M-20 10q6 6 14 3M12 -16q8 2 10 8" fill="none" stroke="#9db6d2" stroke-width="1"/>${nucleus(4, 1, 9, nc)}</g>`;
const wallCell = (x, y, w, h, nc, green) => {
  const g = green ? grains([[0.18, 0.22], [0.42, 0.16], [0.68, 0.24], [0.84, 0.5], [0.72, 0.8], [0.46, 0.84], [0.2, 0.74], [0.14, 0.48], [0.6, 0.5]].map(([a, b]) => [x + a * w, y + b * h]), Math.min(w, h) * 0.075) : '';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#cfe3b4" stroke="#41632c" stroke-width="3.2"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="4" fill="#eef6df" stroke="#8fb26c" stroke-width="1"/>${g}${nucleus(x + w * 0.34, y + h * 0.52, Math.min(w, h) * 0.13, nc)}`;
};
let seq = 0;
const view = (cx, cy, r, body) => { const id = `m2v${++seq}`; return `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fbf7ea"/><g clip-path="url(#${id})">${body}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2c332f" stroke-width="4"/>`; };

// ── 탐구
const i1Slide = () => {
  const step = (x, y, n, name, t, f = fit) => card(x, y, 108, 58, '#f7f2e7') + f(name, x + 4, y + 2, 100, 42).g + T(x + 54, y + 54, `${n} ${t}`, { size: 11 });
  return svg(220, 120, step(0, 0, '①', 'swab', '표본 문지르기') + step(112, 0, '②', 'slide-water', '받침유리에 물') + step(0, 62, '③', 'slide-stain-blue', '염색액 한 방울', fitX) + step(112, 62, '④', 'slide-cover', '덮개유리 덮기'));
};
const i1View = () => svg(220, 170,
  view(55, 70, 52, blobCell(40, 52, 0.62, BLUE) + blobCell(80, 72, 0.72, BLUE) + blobCell(36, 98, 0.66, BLUE))
  + view(165, 70, 52, [0, 1, 2].map(j => wallCell(113 + (j % 2) * -10, 22 + j * 34, 50, 34, PINK, true) + wallCell(163 + (j % 2) * -10, 22 + j * 34, 50, 34, PINK, true) + wallCell(213 + (j % 2) * -10, 22 + j * 34, 50, 34, PINK, true)).join(''))
  + sym(55, 148, '(가)') + sym(165, 148, '(나)'));
const i2Cards = () => {
  const n = ['위', '표피세포', '사람', '근육 세포', '감나무', '표피 조직', '소화계', '잎', '근육 조직', '표피 조직계'];
  return svg(300, 120, n.map((s, i) => { const x = 3 + (i % 5) * 59, y = 6 + Math.floor(i / 5) * 58; return `<rect x="${x}" y="${y}" width="55" height="48" rx="6" fill="#fff" stroke="${GRN}" stroke-width="1.5"/>` + txt(x + 27.5, y + 28, s, { size: s.length > 4 ? 11 : 12, w: 700 }); }).join(''));
};
const i3Cards = () => {
  const L = [['대장균', (x, y) => fit('ecoli-zoom', x + 2, y, 52, 64).g], ['짚신벌레', (x, y) => photo('shoe', x + 3, y + 6, 50, 56)], ['버섯', (x, y) => photo('mushroom', x + 3, y + 6, 50, 56)], ['고사리', (x, y) => photo('fern', x + 3, y + 6, 50, 56)], ['잠자리', (x, y) => photo('dragonfly', x + 3, y + 6, 50, 56)]];
  return svg(300, 120, L.map(([s, f], i) => { const x = 2 + i * 60; return `<rect x="${x}" y="10" width="56" height="100" rx="6" fill="#fff" stroke="${GRN}" stroke-width="1.5"/>` + f(x, 16) + txt(x + 28, 101, s, { size: 11.5, w: 800 }); }).join(''));
};
// 검색표: q(x, y, 글, 너비)와 예/아니요 가지
const q = (x, y, s, w) => `<rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="7" fill="#eaf3ec" stroke="${GRN}" stroke-width="1.4"/>` + txt(x, y + 4.2, s, { size: 11, w: 700 });
const end = (x, y, s, w = 44) => `<rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.3"/>` + txt(x, y + 4.4, s, { size: 11.5, w: 800 });
const br = (x1, y1, x2, y2, s) => arrow(x1, y1, x2, y2) + T((x1 + x2) / 2, (y1 + y2) / 2 + 4, s, { size: 11, w: 800, fill: s === '예' ? GRN : '#a0452e' });
const i3Key = () => svg(220, 174,
  q(110, 14, '핵이 있는가?', 92) + br(78, 26, 34, 52, '아니요') + br(142, 26, 150, 52, '예') + end(34, 65, '대장균', 50)
  + q(150, 65, '세포벽이 있는가?', 108) + br(118, 77, 62, 104, '아니요') + br(178, 77, 178, 104, '예')
  + q(62, 117, '여러 세포인가?', 100) + q(176, 117, '광합성을 하는가?', 88) + br(38, 129, 24, 148, '아니요') + br(84, 129, 90, 148, '예') + br(154, 129, 142, 148, '예') + br(196, 129, 196, 148, '아니요')
  + end(26, 160, '짚신벌레', 50) + end(86, 160, '잠자리') + end(142, 160, '고사리') + end(196, 160, '버섯', 40));
const i4Web = () => {
  const P = { 매: [110, 18], 뱀: [180, 50], 개구리: [190, 120], 메뚜기: [142, 152], 벼: [78, 152], 참새: [30, 110], 쥐: [40, 48] };
  const E = [['벼', '메뚜기'], ['벼', '쥐'], ['벼', '참새'], ['메뚜기', '개구리'], ['메뚜기', '참새'], ['개구리', '뱀'], ['쥐', '뱀'], ['쥐', '매'], ['참새', '매'], ['뱀', '매']];
  return svg(220, 170, E.map(([a, b]) => line(...P[a], ...P[b], { c: '#c2452d', w: 1.6 })).join('')
    + Object.entries(P).map(([s, [x, y]]) => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${GRN}" stroke-width="2"/>` + txt(x, y + 4.2, s, { size: s.length > 2 ? 10.5 : 11.5, w: 800 })).join(''));
};

// ── 유형
const t1Cell = () => {
  const p = fit('cell-plant', 28, 20, 164, 122);
  const m = (k, x, y, s) => line(x, y, p.at(k)[0], p.at(k)[1], { w: 1.2 }) + `<circle cx="${p.at(k)[0]}" cy="${p.at(k)[1]}" r="2.4" fill="${INK}" stroke="#fff"/><circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="${INK}" stroke-width="1.3"/>` + txt(x, y + 5.4, s, { size: 15, w: 800 });
  return svg(220, 160, p.g + m('wall', 206, 114, '㉠') + m('membrane', 204, 30, '㉡') + m('nucleus', 14, 28, '㉢') + m('mito', 120, 14, '㉣') + m('chloro', 150, 145, '㉤'));
};
const t2View = () => svg(180, 180, view(90, 90, 78, wallCell(30, 36, 50, 40, PINK, false)));
const t3Animal = () => svg(300, 130, cells(300, 130, [['stomach', '(가)'], ['muscle-cell', '(나)'], ['horse', '(다)'], ['muscle-tissue', '(라)'], ['digestive', '(마)']].map(([n, s]) => [in3d(n, fit, 3)(130), s]), { fill: '#f7f2e7' }));
const t3Plant = () => svg(300, 130, cells(300, 130, [['leaf', '(가)'], ['epidermis', '(나)'], ['whole-plant', '(다)'], ['epidermal-cell', '(라)']].map(([n, s]) => [in3d(n, fit, 3)(130), s]), { fill: '#f7f2e7' }));
const t4Finch = () => svg(300, 130, cells(300, 130, [['finch-thick', '(가)'], ['finch-thin', '(나)']].map(([n, s]) => [in3d(n, fitX, 8)(130), s]), { gap: 12 }));
const t5Four = () => svg(300, 130, cells(300, 130, [
  [(x, w) => photo('pine', x + 2, 4, w - 4, 104), '(가)'], [(x, w) => photo('shoe', x + 2, 4, w - 4, 104), '(나)'],
  [(x, w) => photo('mushroom', x + 2, 4, w - 4, 104), '(다)'], [(x, w) => card(x + 2, 4, w - 4, 104, '#dcecf3') + fit('kelp', x + 6, 8, w - 12, 98).g, '(라)']]));
const t6Road = () => svg(300, 130, fitX('road-forest', 2, 0, 296, 130).g);

// ── 확인 문제
const n1Plant = () => {
  const p = fit('cell-plant', 32, 28, 196, 138);
  return svg(260, 190, p.g + mark(p.at('wall'), 246, 140, 'A') + mark(p.at('membrane'), 240, 40, 'B') + mark(p.at('nucleus'), 18, 36, 'C') + mark(p.at('mito'), 138, 16, 'D') + mark(p.at('chloro'), 166, 176, 'E'));
};
const n1Shapes = () => svg(300, 120, cells(300, 120, [['neuron', '(가)'], ['rbc', '(나)'], ['epithelium', '(다)']].map(([n, s]) => [in3d(n, fit, 3)(120), s]), { fill: '#f7f2e7' }));
const n1Scope = () => {
  const m = fit('microscope', 80, 2, 140, 156);
  return svg(300, 160, m.g + mark(m.at('eyepiece'), 236, 16, '㉠') + mark(m.at('objective'), 232, 66, '㉡') + mark(m.at('stage'), 236, 112, '㉢') + mark(m.at('coarse'), 56, 72, '㉣'));
};
const n1Letter = () => {
  const opt = (x, s, ch) => `<circle cx="${x}" cy="56" r="25" fill="#fbf7ea" stroke="#2c332f" stroke-width="2.5"/>` + txt(x, 66, ch, { size: 30, w: 700 }) + sym(x, 106, s);
  return svg(300, 120, `<rect x="4" y="34" width="74" height="44" rx="4" fill="#e8f4fb" stroke="#6f9fb8" stroke-width="1.5"/><rect x="26" y="40" width="30" height="32" rx="2" fill="#fff" fill-opacity=".7" stroke="#8cbdd6"/>` + txt(41, 65, 'b', { size: 28, w: 700 })
    + T(43, 24, '받침유리 위', { size: 13.5 }) + line(88, 8, 88, 112, { c: C.line, dash: '3 3' }) + opt(115, '(가)', 'b') + opt(168, '(나)', 'd') + opt(221, '(다)', 'q') + opt(273, '(라)', 'p'));
};
const n1Two = () => {
  const a = fit('cell-animal', 4, 20, 138, 112), p = fit('cell-plant', 156, 20, 140, 112);
  return svg(300, 160, a.g + p.g + mark(p.at('chloro'), 286, 136, 'A') + mark(p.at('wall'), 288, 24, 'B')
    + line(150, 14, a.at('mito')[0], a.at('mito')[1], { w: 1.1 }) + line(150, 14, p.at('mito')[0], p.at('mito')[1], { w: 1.1 })
    + mark(a.at('mito'), 150, 14, 'C') + mark(p.at('mito'), 150, 14, 'C') + sym(72, 155, '(가)') + sym(228, 155, '(나)'));
};
// 사람 심장 앞면 단면 모식도(보는 이의 왼쪽이 오른심방·오른심실)
const n2Heart = () => svg(220, 160, `
  <path d="M74 8h16v34h-16z" fill="#9db9e8" stroke="#3c5a93" stroke-width="1.3"/><path d="M104 40V22Q104 6 122 6Q142 6 142 26V40H128V27Q128 20 122 20Q118 20 118 27V42Z" fill="#eaa29a" stroke="#9c3d36" stroke-width="1.3"/>
  <path d="M112 44C88 22 52 36 52 70C50 108 84 138 124 154C156 132 180 104 172 68C168 38 132 30 112 44Z" fill="#d9736a" stroke="#7a2e29" stroke-width="2"/>
  <path d="M63 66C63 46 88 40 106 52V72H66Z" fill="#8fb0e3" stroke="#7a2e29" stroke-width="1.4"/>
  <path d="M118 52C136 40 162 46 162 68L160 72H118Z" fill="#f0968c" stroke="#7a2e29" stroke-width="1.4"/>
  <path d="M66 82H106L114 136C92 126 72 108 66 82Z" fill="#8fb0e3" stroke="#7a2e29" stroke-width="1.4"/>
  <path d="M120 82H156C156 108 142 124 130 136L124 134Z" fill="#f0968c" stroke="#7a2e29" stroke-width="1.4"/>
  <path d="M74 72l12 14l12-14M128 72l11 14l11-14" fill="none" stroke="#fbeee4" stroke-width="3" stroke-linejoin="round"/>`);
const n2Leaf = () => {
  const s = fit('leaf-section', 6, 8, 236, 144);
  return svg(300, 160, s.g + mark(s.at('upper'), 270, 30, '㉠') + mark(s.at('palisade'), 270, 74, '㉡') + mark(s.at('vein'), 270, 122, '㉢'));
};
const n2Steps = () => svg(300, 160, [['muscle-cell', 6, 18, 134, 40, '(가)', 74, 68], ['muscle-tissue', 160, 8, 134, 54, '(나)', 226, 72], ['stomach', 50, 78, 50, 66, '(다)', 74, 156], ['digestive', 200, 76, 52, 70, '(라)', 226, 156]]
  .map(([n, x, y, w, h, s, sx, sy]) => fit(n, x, y, w, h).g + sym(sx, sy, s)).join(''));
const n3Finch = () => svg(300, 120, cells(300, 120, [['finch-thick', '(가)'], ['finch-thin', '(나)'], ['finch-long', '(다)']].map(([n, s]) => [in3d(n, fitX, 3)(120), s]), { gap: 8 }));
const n3Ladder = () => {
  const n = ['계', '㉡', '강', '목', '㉠', '속', '종'];
  return svg(260, 200, n.map((s, i) => { const y = 4 + i * 27, w = 236 - i * 30, hole = s === '㉠' || s === '㉡'; return `<rect x="${130 - w / 2}" y="${y}" width="${w}" height="24" rx="4" fill="${hole ? '#fff7d9' : ['#dcebe0', '#e8f1e4'][i % 2]}" stroke="${GRN}" stroke-width="1.3"/>` + txt(130, y + 16.5, s, { size: 12.5, w: 800 }); }).join(''));
};
const n3Key = () => svg(300, 178,
  q(150, 14, '핵이 있는가?', 96) + br(112, 26, 52, 52, '아니요') + br(188, 26, 196, 52, '예') + end(52, 64, '대장균', 54)
  + q(196, 64, '세포벽이 있는가?', 116) + br(160, 76, 106, 102, '아니요') + br(232, 76, 232, 102, '예') + end(106, 114, '잠자리', 50)
  + q(232, 114, '광합성을 하는가?', 116) + br(206, 126, 176, 154, '예') + br(260, 126, 264, 154, '아니요') + end(172, 165, '고사리', 50) + end(264, 165, '(가)', 46));
const n3Photos = () => svg(300, 160, [
  [2, 2, '(가)', (x, y) => fit('ecoli-zoom', x, y, 94, 62).g], [102, 2, '(나)', (x, y) => photo('shoe', x, y, 94, 62)], [202, 2, '(다)', (x, y) => photo('mold', x, y, 94, 62)],
  [52, 82, '(라)', (x, y) => photo('fern', x, y, 94, 62)], [152, 82, '(마)', (x, y) => photo('frog', x, y, 94, 62)]]
  .map(([x, y, s, f]) => f(x + 1, y) + sym(x + 48, y + 76, s)).join(''));

// ── 먹이 관계
const node = (x, y, s, w) => `<rect x="${x - w / 2}" y="${y - 10}" width="${w}" height="20" rx="10" fill="#fff" stroke="${GRN}" stroke-width="1.4"/>` + txt(x, y + 4.2, s, { size: 11.5, w: 700 });
const n4Web = () => {
  const up = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2);
  return svg(300, 180, card(2, 2, 86, 176) + card(94, 2, 204, 176, '#e9f1ea') + sym(45, 174, '(가)') + sym(196, 174, '(나)')
    + up(45, 130, 45, 112) + up(45, 90, 45, 72) + up(45, 50, 45, 32) + node(45, 141, '풀', 40) + node(45, 101, '메뚜기', 52) + node(45, 61, '개구리', 52) + node(45, 21, '뱀', 40)
    + up(178, 131, 132, 113) + up(196, 130, 196, 113) + up(214, 131, 258, 113) + up(136, 90, 180, 73) + up(196, 90, 196, 73) + up(254, 90, 212, 73) + up(196, 50, 196, 32)
    + node(196, 141, '풀', 40) + node(128, 101, '메뚜기', 52) + node(196, 101, '애벌레', 52) + node(264, 101, '달팽이', 52) + node(196, 61, '개구리', 52) + node(196, 21, '뱀', 40));
};
// ── 그래프
const graph = ({ w, h, l = 34, r = 12, t = 20, b = 30, xs, ys, xm, ym, x0 = 0, xname, yname }) => {
  const X = v => r1(l + (v - x0) / (xm - x0) * (w - l - r)), Y = v => r1(h - b - v / ym * (h - t - b));
  const g = ys.map(v => line(l, Y(v), w - r, Y(v), { c: '#d9d2c2', w: .8 }) + txt(l - 5, Y(v) + 4, v, { size: 11, anchor: 'end' })).join('')
    + xs.map(v => line(X(v), h - b, X(v), h - b + 3, { w: 1 }) + txt(X(v), h - b + 14, v, { size: 11 })).join('')
    + line(l, t - 6, l, h - b, { w: 1.3 }) + line(l, h - b, w - r + 4, h - b, { w: 1.3 }) + txt(4, t - 9, yname, { size: 11, anchor: 'start' }) + txt(w - 2, h - 3, xname, { size: 11, anchor: 'end' });
  return { g, X, Y };
};
const path = (pts, { c = INK, w = 2, dash = '' } = {}) => `<path d="M${pts.map(p => p.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} stroke-linejoin="round"/>`;
const pts = (g, list, c = INK) => list.map(([x, y]) => `<circle cx="${g.X(x)}" cy="${g.Y(y)}" r="3" fill="${c}"/>`).join('');
const curve = (g, list, o = {}) => path(list.map(([x, y]) => [g.X(x), g.Y(y)]), o) + pts(g, list, o.c);
const n4Graph = () => {
  const g = graph({ w: 300, h: 180, xs: [20, 40, 60, 80, 100], ys: [0, 10, 20, 30, 40, 50, 60], x0: 0, xm: 104, ym: 64, xname: '숲의 넓이(km²)', yname: '새의 종 수(종)' });
  const d = [[20, 25], [40, 35], [60, 45], [80, 52], [100, 60]];
  return svg(300, 180, g.g + curve(g, d, { c: GRN }));
};
const n4Corridor = () => svg(300, 140, fitX('eco-bridge-front', 2, 0, 296, 140).g);

// ── 실력 문제
const d1Three = () => svg(300, 130, view(50, 56, 46, blobCell(52, 56, 0.95, '#8c8c8c')) + view(150, 56, 46, wallCell(120, 30, 62, 52, '#8c8c8c', true)) + view(250, 56, 46, wallCell(210, 40, 82, 32, '#8c8c8c', false))
  + sym(50, 124, '(가)') + sym(150, 124, '(나)') + sym(250, 124, '(다)'));
const d1Villi = () => {
  let top = 'M30 44';
  for (let i = 0; i < 9; i++) top += `v-14a4 4 0 0 1 8 0v14h2`;
  const a = `<path d="${top}V106Q120 112 76 112T30 106Z" fill="#f6d9c4" stroke="#7a4a3a" stroke-width="1.6" stroke-linejoin="round"/>` + nucleus(75, 82, 15, '#8a68b8');
  const b = `<path d="M166 84Q170 68 200 66Q222 56 248 66Q284 68 288 84Q270 100 226 100Q180 100 166 84Z" fill="#f6d9c4" stroke="#7a4a3a" stroke-width="1.6"/>` + nucleus(227, 82, 14, '#8a68b8');
  return svg(300, 130, a + b + sym(75, 126, '(가)') + sym(227, 126, '(나)'));
};
const d1Graph = () => {
  const g = graph({ w: 260, h: 180, l: 30, xs: [], ys: [0, 1, 2, 3, 4], xm: 3, ym: 4.4, xname: '대물렌즈 배율', yname: '시야의 지름(mm)', b: 32 });
  return svg(260, 180, g.g + [[4, 4.0], [10, 1.6], [40, 0.4]].map(([m, v], i) => { const x = g.X(i + 0.5); return `<rect x="${x - 18}" y="${g.Y(v)}" width="36" height="${g.Y(0) - g.Y(v)}" fill="#8fb4a0" stroke="${INK}" stroke-width="1.2"/>` + txt(x, g.Y(v) - 4, v.toFixed(1), { size: 11, w: 800 }) + txt(x, 162, `${m}배`, { size: 11 }); }).join(''));
};
// 작은창자 벽: A = 융털을 덮은 얇은 층, B = 바깥의 두꺼운 층
const d2Wall = () => {
  let inner = 'M20 92', cells = '';
  for (let i = 0; i < 5; i++) { const x = 20 + i * 44; inner += `L${x + 6} 92C${x + 6} 14 ${x + 38} 14 ${x + 38} 92L${x + 44} 92`; cells += `<path d="M${x + 12} 92C${x + 12} 26 ${x + 32} 26 ${x + 32} 92Z" fill="#fbe9d8" stroke="#a96a55" stroke-width="1"/><path d="M${x + 22} 100V46" stroke="#c23a2f" stroke-width="2" fill="none"/>`;
    for (let j = 0; j < 6; j++) cells += `<circle cx="${x + 9.2 + (j > 3 ? (j - 4) * 2 : 0)}" cy="${80 - j * 8}" r="1.5" fill="#7a4a9a"/><circle cx="${x + 34.8 - (j > 3 ? (j - 4) * 2 : 0)}" cy="${80 - j * 8}" r="1.5" fill="#7a4a9a"/>`; }
  let fib = '';
  for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) { const x = 24 + i * 27 + (j % 2) * 12, y = 128 + j * 13; if (x < 225) fib += `<path d="M${x} ${y}q11 -6 22 0q-11 6 -22 0z" fill="#d96a60" stroke="#8e342e" stroke-width=".8"/>`; }
  return svg(300, 180, `<path d="${inner}V118H20Z" fill="#f0a79c" stroke="#7a3a33" stroke-width="1.3"/>${cells}<rect x="20" y="118" width="220" height="52" fill="#eda49a" stroke="#7a3a33" stroke-width="1.3"/>${fib}`
    + T(130, 14, '음식물이 지나가는 안쪽', { size: 11, w: 600 }) + mark([207, 46], 268, 46, 'A') + mark([232, 144], 268, 144, 'B'));
};
const d2Systems = () => {
  const a = fit('digestive', 40, 2, 70, 154), b = fit('respiratory', 190, 2, 70, 154);
  const L = (s, at, x, y, anchor) => lab(at, x, y, s, { anchor, size: 11.5 });
  return svg(300, 180, card(2, 0, 146, 160) + card(152, 0, 146, 160) + a.g + b.g
    + L('입', a.at('mouth'), 40, 24, 'end') + L('위', a.at('stomach'), 116, 58, 'start') + L('작은창자', a.at('small'), 96, 132, 'start') + L('큰창자', a.at('large'), 54, 108, 'end')
    + L('코', b.at('nose'), 190, 24, 'end') + L('기관지', b.at('bronchus'), 264, 48, 'start') + L('폐', b.at('lung'), 188, 72, 'end')
    + sym(75, 176, '(가)') + sym(225, 176, '(나)'));
};
const d2Plant = () => {
  const item = (x, y, s, draw) => card(x, y, 88, 70, '#f7f2e7') + draw(x + 4, y + 3, 80, 50) + sym(x + 44, y + 66, s, 12);
  const f = n => (x, y, w, h) => fit(n, x, y, w, h).g;
  return svg(300, 180, item(2, 8, '세포', f('epidermal-cell')) + item(106, 8, 'A', f('epidermis')) + item(210, 8, 'B', f('leaf-vein'))
    + item(158, 100, 'C', f('leaf')) + item(54, 100, '개체(감나무)', (x, y, w, h) => photoX('kaki', x, y, w, h))
    + arrow(91, 43, 105, 43) + arrow(195, 43, 209, 43) + `<path d="M262 79Q268 128 250 134" fill="none" stroke="#4b4335" stroke-width="1.4"/>` + arrow(256, 132, 248, 135) + arrow(156, 135, 144, 135));
};
const d2Dye = () => {
  const d = fitX('dye', 30, 2, 160, 164);
  return svg(220, 190, d.g + T(110, 185, '붉은 물감을 탄 물', { size: 11.5 }));
};
const d3Graph = () => {
  const g = graph({ w: 260, h: 180, xs: [0, 1, 2, 3, 4], ys: [0, 20, 40, 60, 80, 100], xm: 4.2, ym: 100, xname: '지난 세대 수', yname: '메뚜기의 비율(%)', t: 34 });
  const br = [20, 35, 55, 70, 80].map((v, i) => [i, v]), gr = [80, 65, 45, 30, 20].map((v, i) => [i, v]);
  return svg(260, 180, g.g + curve(g, br, { c: '#8a5a2a' }) + curve(g, gr, { c: LEAF, dash: '6 4' })
    + line(126, 9, 148, 9, { c: '#8a5a2a', w: 2 }) + txt(153, 13, '갈색', { size: 11, anchor: 'start' }) + line(192, 9, 214, 9, { c: LEAF, w: 2, dash: '6 4' }) + txt(219, 13, '초록색', { size: 11, anchor: 'start' }));
};
const d3Kingdom = () => svg(300, 224,
  q(96, 14, '핵이 있는가?', 96) + br(60, 26, 30, 52, '아니요') + br(136, 26, 172, 52, '예') + end(30, 64, '(가)')
  + q(172, 64, '광합성을 하고 뿌리·줄기·잎이 있는가?', 208) + br(228, 76, 262, 100, '예') + br(128, 76, 112, 100, '아니요') + end(264, 112, '(나)')
  + q(112, 112, '광합성 없이 양분을 흡수하는가?', 180) + br(62, 124, 38, 150, '예') + br(152, 124, 176, 150, '아니요') + end(36, 162, '(다)')
  + q(176, 162, '먹이를 먹고 세포벽이 없는가?', 168) + br(132, 174, 112, 200, '예') + br(232, 174, 252, 200, '아니요') + end(108, 211, '(라)') + end(256, 211, '(마)'));
const d4Graph = () => {
  const g = graph({ w: 260, h: 180, xs: [1, 2, 3, 4, 5], ys: [0, 10, 20, 30, 40, 50, 60], xm: 5.3, x0: 0.4, ym: 60, xname: '풀어 준 뒤 지난 햇수(년)', yname: '새의 수(마리)' });
  const d = [10, 16, 25, 37, 52].map((v, i) => [i + 1, v]);
  return svg(260, 180, g.g + curve(g, d, { c: GRN }) + d.map(([x, y]) => T(g.X(x), g.Y(y) - 7, y, { size: 11 })).join(''));
};
const d4Frag = () => svg(300, 170, fitX('frag-one', 2, 4, 142, 144).g + fitX('frag-four', 156, 4, 142, 144).g + sym(73, 165, '(가)') + sym(227, 165, '(나)'));
const steamPotato = () => svg(300, 170, fitX('potato-one', 2, 20, 146, 124).g + fitX('potato-mix', 152, 20, 146, 124).g + line(150, 14, 150, 156, { c: C.line, dash: '3 3' }));

// ── 단원 평가
const exCell = () => {
  const a = fit('cell-animal', 36, 16, 188, 156);
  return svg(260, 190, a.g + mark(a.at('membrane'), 236, 172, '㉠') + mark(a.at('nucleus'), 34, 30, '㉡') + mark(a.at('mito'), 232, 28, '㉢'));
};
const exLevels = () => svg(300, 160, cells(300, 160, [['stomach', '(가)'], ['digestive', '(나)'], ['muscle-tissue', '(다)'], ['human-body', '(라)']].map(([n, s]) => [in3d(n, fit, 3)(160), s]), { fill: '#f7f2e7' }));
const exFox = () => svg(300, 130, cells(300, 130, [['fox-fennec', '(가)'], ['fox-arctic', '(나)']].map(([n, s]) => [in3d(n, fit, 8)(130), s]), { gap: 12 }));
const exKey = () => svg(300, 170,
  q(130, 14, '핵이 있는가?', 96) + br(92, 26, 42, 50, '아니요') + br(170, 26, 184, 50, '예') + end(40, 62, '젖산균', 52)
  + q(184, 62, '광합성을 하는가?', 116) + br(146, 74, 96, 98, '아니요') + br(222, 74, 232, 98, '예')
  + q(90, 110, '세포벽 없이 여러 세포인가?', 156) + q(234, 110, '뿌리·줄기·잎이 있는가?', 124) + br(54, 122, 42, 148, '예') + br(124, 122, 136, 148, '아니요') + br(236, 122, 236, 148, '예')
  + end(40, 159, '지렁이', 50) + end(138, 159, '아메바', 50) + end(236, 159, '(나)', 46));
const exGraph = () => {
  const g = graph({ w: 260, h: 180, xs: [0, 1, 2, 3, 4, 5], ys: [0, 5, 10, 15, 20, 25], xm: 5.2, ym: 25, xname: '지난 햇수(년)', yname: '토종 물고기의 종 수(종)' });
  const d = [20, 20, 18, 13, 9, 7].map((v, i) => [i, v]);
  return svg(260, 180, g.g + curve(g, d, { c: GRN }) + line(g.X(2), g.Y(0), g.X(2), 24, { c: '#a0452e', w: 1.2, dash: '4 3' }) + T(g.X(2) + 4, 30, '외래 물고기가 들어옴', { size: 11, fill: '#a0452e', anchor: 'start' }));
};
const exTwo = () => svg(300, 160, fit('cell-animal', 4, 12, 140, 122).g + fit('cell-plant', 156, 12, 140, 122).g + sym(74, 154, '(가)') + sym(226, 154, '(나)'));

export const FIGQ = { i1Slide, i1View, i2Cards, i3Cards, i3Key, i4Web, t1Cell, t2View, t3Animal, t3Plant, t4Finch, t5Four, t6Road, n1Plant, n1Shapes, n1Scope, n1Letter, n1Two, n2Heart, n2Leaf, n2Steps, n3Finch, n3Ladder, n3Key, n3Photos, n4Web, n4Graph, n4Corridor, d1Three, d1Villi, d1Graph, d2Wall, d2Systems, d2Plant, d2Dye, d3Graph, d3Kingdom, d4Graph, d4Frag, steamPotato, exCell, exLevels, exFox, exKey, exGraph, exTwo };
