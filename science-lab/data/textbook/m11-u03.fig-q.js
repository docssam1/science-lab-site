// 1-1 3단원 「열」 탐구·유형·문제·평가·도전·읽기 그림.
// 물건은 3D(m11-u03.scenes.js) 위에 이름표를 얹고, 입자 모형·그래프·열화상 색·바이메탈·화살표는 SVG로 그린다.
import { C, svg } from '../../textbook/figures.js';
import { put, INK, RED, BLUE, SOFT, L, LS, LE, W, line, rect, dot, arr, bend, lead, mark, particles, liquid, box, graph, curve, strip, clampL, flame, beaker } from './m11-u03.fig-c.js';

const names = (W0, H0, name, fit, list) => { const a = put.fit(name, ...fit); return svg(W0, H0, a.g + list.map(([k, x, y, t, anchor = 'middle']) => { const [px, py] = a.at(k); return lead(px, py, x, y) + W(x, y + (y < py ? -5 : 14), t, { anchor }); }).join('')); };

// ── 탐구
const i1Tank = () => names(300, 170, 'i1Tank', [2, 20, 296, 130], [['cup', 40, 22, '금속 컵(따뜻한 물)', 'start'], ['s2', 190, 36, '온도 센서', 'start'], ['tank', 56, 148, '수조(찬물)'], ['screen', 240, 148, '태블릿']]);
const i2Rods = () => names(260, 180, 'i2Rods', [0, 14, 260, 152], [['cuTop', 22, 14, '구리'], ['feTop', 92, 14, '철'], ['glassTop', 154, 14, '유리'], ['cam', 214, 42, '열화상 카메라'], ['water', 66, 162, '뜨거운 물']]);
const i3Heat = () => names(260, 190, 'i3Heat', [0, 8, 260, 160], [['waterSensor', 34, 24, '온도 센서'], ['water', 40, 170, '물 200 g'], ['oil', 126, 170, '식용유 200 g'], ['screen', 220, 170, '태블릿'], ['plate', 10, 148, '가열판', 'start']]);
// 열화상 색: 밝기가 온도를 따라 한쪽으로만 변해 흑백 인쇄에서도 구별된다.
const STOPS = [[0, [43, 29, 92]], [0.34, [134, 40, 128]], [0.58, [212, 66, 62]], [0.8, [243, 146, 40]], [1, [255, 234, 120]]];
const heat = t => { let i = 1; while (i < STOPS.length - 1 && t > STOPS[i][0]) i++; const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i], k = Math.max(0, Math.min(1, (t - a) / (b - a))); return 'rgb(' + ca.map((v, j) => Math.round(v + (cb[j] - v) * k)).join(',') + ')'; };
const grad = (id, stops, vertical = false) => `<linearGradient id="${id}" x1="0" y1="${vertical ? 1 : 0}" x2="${vertical ? 0 : 1}" y2="0">${stops.map(([o, t]) => `<stop offset="${o}" stop-color="${heat(t)}"/>`).join('')}</linearGradient>`;
const legend = (id, x, y, w) => grad(id, [[0, 0], [0.34, 0.34], [0.58, 0.58], [0.8, 0.8], [1, 1]]) + rect(x, y, w, 9, `url(#${id})`, `stroke="${INK}" stroke-width=".8"`) + LE(x - 5, y + 9, '낮음', { size: 11.5 }) + LS(x + w + 5, y + 9, '높음', { size: 11.5 }) + L(x + w / 2, y + 23, '온도', { size: 11.5 });
const i2Thermal = () => {
  const x0 = 44, u = 12.5; let o = '';
  [['구리', 12], ['철', 6], ['유리', 2]].forEach(([n, len], i) => {
    const y = 14 + i * 28, k = len / 16;
    o += grad('th' + i, [[0, 1], [k * 0.45, 0.82], [k * 0.8, 0.56], [k, 0.12], [1, 0.08]]) + rect(x0, y, 16 * u, 13, `url(#th${i})`, 'rx="3"') + LE(x0 - 7, y + 11, n)
      + line(x0 + len * u, y - 4, x0 + len * u, y + 17, { w: 1.6 });
  });
  for (let v = 0; v <= 16; v += 2) o += line(x0 + v * u, 98, x0 + v * u, 103, { w: 1 }) + L(x0 + v * u, 115, v, { size: 11.5, w: 600 });
  o += line(x0, 98, x0 + 16 * u, 98) + LE(258, 94, 'cm', { size: 11.5 });
  return svg(260, 154, o + legend('thl', 90, 124, 90));
};

// ── 유형
const ab = (x, k, tail, seed) => box(x, 20, 118, 92) + liquid(x + 27, 37, tail, seed, { gap: 19 }) + L(x + 59, 14, k, { size: 13 });
const t1Two = () => svg(300, 116, ab(20, '(가)', 4, 5) + ab(162, '(나)', 12, 9));
const t1Three = () => svg(480, 116, ab(30, '(가)', 8, 5) + ab(181, '(나)', 3, 11) + ab(332, '(다)', 14, 9));
const two = (G, A, B) => curve(G, A, { c: RED }) + curve(G, B, { c: BLUE, square: true });
const pairs = (v, step) => v.map((t, i) => [i * step, t]);
const t2Graph = () => {
  const G = graph({ w: 280, h: 180, l: 34, xm: 8, ym: 90, xs: 1, xl: 2, ys: 10, yl: 20, xname: '시간(분)', yname: '온도(℃)' });
  const a = [80, 62, 51, 45, 42, 40, 40, 40, 40];
  return svg(280, 180, G.g + two(G, pairs(a, 1), pairs(a.map(v => 20 + (80 - v) / 2), 1)) + W(G.X(1.3), G.Y(66), 'A', { fill: RED, size: 13 }) + W(G.X(1.3), G.Y(19), 'B', { fill: BLUE, size: 13 }));
};
const t2Graph2 = () => {
  const G = graph({ w: 280, h: 192, l: 34, xm: 10, ym: 85, xs: 2, ys: 5, yl: 10, xname: '시간(분)', yname: '온도(℃)' });
  return svg(280, 192, G.g + two(G, pairs([80, 60, 48, 42, 40, 40], 2), pairs([15, 27.5, 35, 38.75, 40, 40], 2)) + W(G.X(1), G.Y(75), 'A', { fill: RED, size: 13 }) + W(G.X(1), G.Y(14), 'B', { fill: BLUE, size: 13 }));
};
const t3Scene = () => {
  const list = [['soup-spoon', '(가)', '국에 담근 숟가락'], ['boil-water', '(나)', '가열하는 물'], ['fire-hand', '(다)', '불에서 떨어진 손']];
  let o = '';
  const A = list.map(([n], i) => put.fit(n, i * 101 + 1, 14, 97, 100));
  A.forEach((a, i) => { o += a.g + L(i * 101 + 50, 128, list[i][1], { size: 12.5 }) + L(i * 101 + 50, 143, list[i][2], { size: 11 }); });
  const h = A[0].at('handle');
  return svg(304, 148, o + lead(h[0] - 1, h[1] + 3, h[0] - 30, 14) + LE(h[0] - 28, 11, '손잡이', { size: 11.5 }) + line(101, 8, 101, 144, { c: C.line, dash: '3 3' }) + line(202, 8, 202, 144, { c: C.line, dash: '3 3' }));
};
const t6 = shot => {
  const a = put.fit(shot, 2, 2, 264, 188), p = a.at('A0'), r = a.at('C0');
  return svg(316, 208, a.g + ['A', 'B', 'C'].map(k => L(a.at(k)[0], 204, k, { size: 14 })).join('') + line(p[0] - 30, p[1], r[0] + 28, r[1], { dash: '5 3', w: 1.4 }) + LS(r[0] + 16, r[1] - 18, '처음', { size: 11.5 }) + LS(r[0] + 16, r[1] - 5, '높이', { size: 11.5 }));
};
const t6Flask = () => t6('tubes-type');
const t6Bimetal = () => {
  const a = put.fit('bm-ab', 16, 4, 250, 190), p = a.at('end0'), s = a.at('straight'), u = a.at('up'), d = a.at('down');
  return svg(300, 196, a.g + line(p[0] + 4, p[1], s[0], s[1], { c: SOFT, w: 1.4, dash: '5 3' }) + lead(u[0], u[1] - 2, u[0] - 14, u[1] - 46) + L(u[0] - 14, u[1] - 52, 'A(위)', { size: 13 })
    + lead(d[0], d[1] + 4, d[0] + 36, d[1] + 26) + LS(d[0] + 40, d[1] + 32, 'B(아래)', { size: 13 }) + LS(240, 18, '가열한 뒤', { size: 13 }) + LS(p[0] + 12, s[1] + 20, '처음', { size: 13 }));
};
// ── 01 다지기·실력
const n1Particle = () => svg(300, 120, ab(20, '(가)', 3.5, 13) + ab(162, '(나)', 12, 21));
const n1Ink = () => svg(304, 134, ['(가)', '(나)', '(다)'].map((k, i) => put.fit('ink-' + (i + 1), i * 102 + 2, 2, 96, 112).g + L(i * 102 + 50, 129, k, { size: 13 })).join(''));
const solidBox = (x, k, tail) => rect(x, 20, 112, 90, '#e3e6ea', `rx="4" stroke="${INK}" stroke-width="1.4"`) + particles(x + 23, 32, { cols: 4, rows: 4, r: 6, gap: 22, tail, fill: '#fff' }) + L(x + 56, 14, k, { size: 13 });
const n1Contact = () => svg(300, 118, solidBox(38, '(가)', 3.5) + solidBox(150, '(나)', 10));
const n1Arrows = () => {
  const b = (x, y, k) => rect(x, y, 46, 36, '#cfd5de', `rx="4" stroke="${INK}" stroke-width="1.4"`) + L(x + 23, y + 24, k, { size: 14 });
  const h = (x1, y1, x2, y2) => arr(x1, y1, x2, y2, { c: RED, w: 3.4 });
  return svg(230, 122, b(20, 8, 'A') + b(134, 8, 'B') + b(20, 78, 'D') + b(134, 78, 'C') + h(130, 26, 71, 26) + h(43, 47, 43, 74) + h(157, 47, 157, 74) + LS(184, 104, '→ 열의', { size: 11.5, fill: RED }) + LS(184, 118, '이동', { size: 11.5, fill: RED }));
};
const nGraph = (A, B, xm, ym, ys, yl, at) => {
  const G = graph({ w: 250, h: 150, l: 32, xm, ym, xs: 2, ys, yl, xname: '시간(분)', yname: '온도(℃)' });
  return svg(250, 150, G.g + two(G, pairs(A, 2), pairs(B, 2)) + W(G.X(at[0][0]), G.Y(at[0][1]), 'A', { fill: RED, size: 13 }) + W(G.X(at[1][0]), G.Y(at[1][1]), 'B', { fill: BLUE, size: 13 }));
};
const n1Graph = () => nGraph([50, 40, 34, 30, 30, 30], [20, 25, 28, 30, 30, 30], 10, 60, 10, 10, [[1.2, 51], [1.2, 14]]);
const n1Graph2 = () => nGraph([48, 34, 27, 24, 24], [12, 19, 22.5, 24, 24], 8, 54, 6, 12, [[1.1, 48], [1.1, 8]]);
const d1Three = () => svg(300, 108, [['P', '20 ℃', '#dbe9f5'], ['Q', '50 ℃', '#eee3d3'], ['R', '80 ℃', '#f6d5c6']].map(([k, t, f], i) => rect(15 + i * 90, 16, 90, 62, f, `stroke="${INK}" stroke-width="1.6"`) + L(60 + i * 90, 44, k, { size: 16 }) + L(60 + i * 90, 66, t)).join('') + L(150, 100, '맞댄 순간의 온도', { size: 11.5 }));
const d1Graph = () => {
  const G = graph({ w: 290, h: 230, l: 34, xm: 12, ym: 90, y0: 10, xs: 2, ys: 5, yl: 10, xname: '시간(분)', yname: '온도(℃)' });
  const A = [80, 56, 44, 38, 35, 32, 32], B = [20, 26, 29, 30.5, 31.25, 32, 32];
  return svg(290, 230, G.g + two(G, pairs(A, 2), pairs(B, 2))
    + [0, 1, 2].map(i => W(G.X(i * 2) + 6, G.Y(A[i]) - 6, A[i], { anchor: 'start', fill: RED, size: 11.5 }) + W(G.X(i * 2) + 5, G.Y(B[i]) + 15, B[i], { anchor: 'start', fill: BLUE, size: 11.5 })).join('')
    + W(G.X(2.6), G.Y(66), 'A', { fill: RED, size: 13 }) + W(G.X(7), G.Y(22), 'B', { fill: BLUE, size: 13 }));
};
const d1Two = () => {
  const one = (x, k, w, m) => {
    const G = graph({ x, y: 18, w: 160, h: 170, l: 26, r: 8, xm: 8, ym: 80, xs: 2, xl: 4, ys: 10, yl: 20, xname: '시간(분)', yname: '온도(℃)' });
    return L(x + 90, 13, k, { size: 12.5 }) + G.g + two(G, pairs(w, 2), pairs(m, 2)) + W(G.X(0.5), G.Y(78), '물', { anchor: 'start', fill: RED }) + W(G.X(2), G.Y(14), '금속', { anchor: 'start', fill: BLUE });
  };
  return svg(324, 188, one(0, '실험 A', [70, 64, 62, 62, 62], [20, 50, 62, 62, 62]) + one(164, '실험 B', [70, 52, 46, 46, 46], [20, 38, 46, 46, 46]));
};
const d1Gap = () => nGraph([70, 52, 44, 40, 40], [10, 28, 36, 40, 40], 8, 80, 10, 20, [[1, 68], [1, 11]]);

// ── 02 다지기·실력
const n2Matches = () => {
  const a = put.fit('matches', 4, 26, 292, 136), f = a.at('flame'), r = a.at('rod');
  return svg(300, 186, a.g + ['㉠', '㉡', '㉢', '㉣'].map((k, i) => { const p = a.at('m' + (i + 1)); return L(p[0], p[1] + 30, k, { size: 14 }); }).join('')
    + LE(f[0] - 4, f[1] + 46, '가열', { size: 11.5 }) + lead(r[0], r[1], r[0] - 12, 20) + L(r[0] - 12, 15, '금속 막대', { size: 11.5 })
    + lead(a.at('m3')[0] + 2, a.at('m3')[1] - 26, 200, 20) + L(204, 15, '촛농으로 붙인 성냥개비', { size: 11.5 }));
};
const n2Spoons = () => {
  const a = put.fit('spoons-heat', 30, 20, 200, 156);
  return svg(260, 224, a.g + ['A', 'B', 'C'].map(k => { const p = a.at(k); return L(p[0], p[1] - 2, k, { size: 14 }); }).join('') + W(130, 191, '뜨거운 국') + legend('spl', 85, 198, 90));
};
const circ = (x, kind) => {
  const a = (x1, y1, cx, cy, x2, y2) => bend(x + x1, y1, x + cx, cy, x + x2, y2, { c: INK, w: 2 });
  const s = (x1, y1, x2, y2) => arr(x + x1, y1, x + x2, y2, { c: INK, w: 2 });
  if (kind === 0) return a(34, 30, 14, 28, 14, 48) + a(14, 56, 14, 84, 34, 84) + a(48, 84, 66, 84, 66, 64) + a(66, 56, 66, 28, 48, 28);
  if (kind === 1) return s(18, 82, 18, 32) + s(40, 82, 40, 32) + s(62, 82, 62, 32);
  if (kind === 2) return a(14, 62, 14, 28, 34, 28) + a(46, 28, 66, 28, 66, 48) + a(66, 58, 66, 84, 48, 84) + a(34, 84, 14, 84, 14, 68);
  if (kind === 3) return s(18, 30, 18, 80) + s(40, 30, 40, 80) + s(62, 30, 62, 80);
  return s(36, 42, 8, 42) + s(44, 42, 72, 42) + s(36, 72, 8, 72) + s(44, 72, 72, 72);
};
const n2Beaker = () => svg(304, 252, ['(가)', '(나)', '(다)', '(라)', '(마)'].map((k, i) => { const x = i < 3 ? 12 + i * 100 : 62 + (i - 3) * 100, y = i < 3 ? 0 : 126; return beaker(x, y + 10, 80, 84, '#e2f1fa', 0.9) + `<g transform="translate(0 ${y})">` + circ(x, i) + '</g>' + flame(x + 16, y + 108, 0.6) + L(x + 46, y + 119, k, { size: 13 }); }).join(''));
const chip = (x, y, t) => rect(x - 17, y - 12, 34, 24, '#fff', `rx="6" stroke="${INK}" stroke-width="1.4"`) + L(x, y + 4.5, t, { size: 13 });
const n2Room = () => { const r = put.fit('room-none', 4, 4, 292, 172), p = r.at('high'), q = r.at('low'); return svg(300, 180, r.g + chip(p[0], p[1], '(가)') + chip(q[0], q[1], '(나)')); };
const hand = (x, y) => `<path d="M${x + 36} ${y + 54}V${y + 18}Q${x + 36} ${y + 10} ${x + 29} ${y + 6}L${x + 10} ${y - 6}Q${x + 4} ${y - 9} ${x + 3} ${y - 4}Q${x + 3} ${y - 1} ${x + 8} ${y + 2}L${x + 18} ${y + 9}L${x - 1} ${y + 4}Q${x - 7} ${y + 4} ${x - 6} ${y + 9}Q${x - 5} ${y + 12} ${x} ${y + 13}L${x + 16} ${y + 17}L${x - 1} ${y + 17}Q${x - 6} ${y + 18} ${x - 5} ${y + 22}Q${x - 4} ${y + 25} ${x + 1} ${y + 25}L${x + 16} ${y + 26}L${x + 4} ${y + 29}Q${x} ${y + 31} ${x + 2} ${y + 35}Q${x + 4} ${y + 37} ${x + 8} ${y + 36}L${x + 22} ${y + 34}V${y + 54}z" fill="${C.skin}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
const n2Fire = () => svg(300, 396, [['(가)', 'rad-none', '판 없음'], ['(나)', 'rad-foil', '은박지 판'], ['(다)', 'rad-glass', '유리판']].map(([k, n, t], i) => {
  const y = i * 132, a = put.fit(n, 26, y + 2, 252, 112), s = a.at('stove'), h = a.at('hand'), p = a.at('plate');
  return a.g + LS(4, y + 20, k, { size: 14 }) + L(s[0], y + 124, '난로', { size: 13 }) + L(h[0] + 12, y + 124, '손', { size: 13 }) + L(p[0], y + 124, t, { size: 13 }) + (i ? line(4, y - 2, 296, y - 2, { c: C.line, dash: '3 3' }) : '');
}).join(''));
const n2Flask = () => {
  const a = put.fit('l2Flask', 36, 2, 140, 182), p = a.at('cap'), g = a.at('gap'), m = a.at('mirror');
  return svg(216, 188, a.g + lead(p[0], p[1], 170, 20) + mark(180, 20, '㉠') + lead(g[0], g[1], 182, g[1]) + mark(192, g[1], '㉡') + lead(m[0], m[1], 30, m[1] + 14) + mark(21, m[1] + 16, '㉢'));
};
const d2Cross = () => {
  const a = put.fit('cross-plate', 26, 16, 250, 220), [cu, al, fe, br, c] = ['cu', 'al', 'fe', 'br', 'center'].map(a.at);
  return svg(300, 262, a.g + L(cu[0], cu[1] - 14, '구리', { size: 13 }) + W(al[0], al[1] - 16, '알루미늄', { size: 13 }) + L(fe[0] - 34, fe[1] + 6, '철', { size: 13 }) + W(br[0] + 4, br[1] - 16, '황동', { size: 13 })
    + lead(c[0] + 8, c[1] + 8, 214, 238) + LS(186, 254, '가운데를 가열', { size: 11.5 }));
};
const d2Fridge = () => {
  let o = '';
  [['fridge-top', '(가)'], ['fridge-bottom', '(나)']].forEach(([n, k], i) => {
    const a = put.fit(n, i * 152 + 6, 22, 134, 156), u = a.at('unitC');
    o += a.g + L(i * 152 + 72, 14, k, { size: 14 }) + lead(u[0] + 14, u[1], u[0] + 30, 196) + L(u[0] + 26, 210, '냉각 장치', { size: 11.5 });
  });
  return svg(304, 214, o);
};
// ── 03
const n3Heat = () => {
  const G = graph({ w: 300, h: 196, l: 34, xm: 6, ym: 60, xs: 1, ys: 5, yl: 10, xname: '가열 시간(분)', yname: '온도(℃)' });
  return svg(300, 196, G.g + curve(G, [[0, 20], [6, 50]], { c: RED, dots: false }) + curve(G, [[0, 20], [6, 35]], { c: BLUE, dots: false, dash: '8 3' }) + dot(G.X(0), G.Y(20), 3) + W(G.X(4), G.Y(46), 'P', { fill: RED, size: 13 }) + W(G.X(4.4), G.Y(25), 'Q', { fill: BLUE, size: 13 }));
};
const n3Coast = () => {
  const G = graph({ w: 310, h: 196, l: 34, xm: 24, ym: 32, y0: 8, xs: 6, ys: 2, yl: 4, xname: '시각(시)', yname: '기온(℃)' });
  return svg(310, 196, G.g + curve(G, pairs([19, 18, 22, 21, 19], 6), { c: BLUE }) + curve(G, pairs([15, 12, 28, 23, 16], 6), { c: RED, dash: '8 3', square: true }) + W(G.X(3.6), G.Y(21), 'A', { fill: BLUE, size: 13 }) + W(G.X(13), G.Y(30), 'B', { fill: RED, size: 13 }));
};
const n3Flask = () => t6('tubes-drill');
const n3Bimetal = () => {
  let o = '';
  [['bm-up', '(가)'], ['bm-down', '(나)'], ['bm-long', '(다)'], ['bm-wave', '(라)'], ['bm-flat', '(마)']].forEach(([n, k], i) => {
    const x = i < 3 ? i * 102 : 51 + (i - 3) * 102, y = i < 3 ? 0 : 98, a = put.fit(n, x + 1, y + 2, 98, 76), p = a.at('end0'), s = a.at('straight');
    o += a.g + line(p[0] + 3, p[1], s[0], s[1], { c: SOFT, dash: '3 2' }) + line(s[0], s[1] - 16, s[0], s[1] + 16, { c: SOFT, dash: '2 2' }) + L(x + 50, y + 90, k, { size: 13 });
  });
  return svg(308, 214, o + rect(22, 200, 13, 8, '#c9743a') + LS(39, 209, '위: 구리', { size: 11.5 }) + rect(120, 200, 13, 8, '#7d8794') + LS(137, 209, '아래: 철', { size: 11.5 }) + LS(218, 209, '점선: 처음', { size: 11.5 }));
};
const l3Lid = () => names(220, 190, 'l3Lid', [0, 8, 220, 172], [['water', 36, 40, '뜨거운 물'], ['lid', 24, 96, '금속 뚜껑'], ['jar', 40, 168, '유리병']]);
const d3Night = () => {
  const G = graph({ w: 360, h: 210, l: 36, xm: 8, ym: 45, y0: 15, xs: 1, xl: 2, ys: 5, yl: 5, xname: '시간(분)', yname: '온도(℃)' });
  return svg(360, 210, G.g + line(G.X(4), G.Y(15), G.X(4), G.Y(45), { w: 1.6, dash: '6 4' }) + W(G.X(4) + 5, G.Y(43), '전등 끔', { anchor: 'start' })
    + curve(G, pairs([20, 30, 38, 30, 25], 2), { c: RED }) + curve(G, pairs([20, 24, 28, 25, 23], 2), { c: BLUE, square: true }) + W(G.X(2.6), G.Y(37), 'A', { fill: RED, size: 13 }) + W(G.X(2.6), G.Y(23), 'B', { fill: BLUE, size: 13 }));
};
const d3Bimetal = () => {
  const one = (x, k, n0, n1, top, bot) => {
    const a = put.fit(n0, x + 4, 18, 126, 100), b = put.fit(n1, x + 4, 108, 126, 100), p = a.at('end0'), s = a.at('straight'), u = a.at('up'), d = a.at('down'), e = b.at('end0'), f = b.at('straight');
    return LS(x + 6, 16, k, { size: 14 }) + a.g + lead(u[0] + 10, u[1], u[0] + 20, u[1] - 20) + L(u[0] + 26, u[1] - 22, top, { size: 13 }) + lead(d[0] - 6, d[1], d[0] - 14, d[1] + 20) + L(d[0] - 20, d[1] + 32, bot, { size: 13 }) + LS(p[0] + 8, p[1] - 30, '처음', { size: 11.5 })
      + b.g + line(e[0] + 4, e[1], f[0], f[1], { c: SOFT, dash: '4 3' }) + LS(x + 56, 218, '가열 후', { size: 11.5 });
  };
  return svg(304, 224, one(0, '(가)', 'bm-ab0', 'bm-abh', 'A', 'B') + line(152, 8, 152, 216, { c: C.line, dash: '3 3' }) + one(152, '(나)', 'bm-bc0', 'bm-bch', 'B', 'C'));
};
// ── 평가·도전
const exGraph = () => {
  const G = graph({ w: 320, h: 196, l: 34, xm: 12, ym: 90, y0: 10, xs: 3, ys: 5, yl: 10, xname: '시간(분)', yname: '온도(℃)' });
  return svg(320, 196, G.g + two(G, pairs([80, 50, 38, 35, 35], 3), pairs([20, 30, 34, 35, 35], 3)) + W(G.X(2), G.Y(66), 'A', { fill: RED, size: 13 }) + W(G.X(2), G.Y(20), 'B', { fill: BLUE, size: 13 }));
};
const exRods = () => {
  const a = put.fit('rods-hot', 22, 14, 232, 170), w = a.at('water');
  return svg(304, 188, a.g + ['A', 'B', 'C'].map((k, i) => { const p = a.at(k), e = a.at(k + 'end'), z = a.at(k + '0'); return L(p[0], p[1] - 4, k, { size: 13 }) + line(e[0] + 1, e[1], e[0] + 8, e[1], { w: 1 }) + W(e[0] + 8, e[1] + 4, [3, 8, 5][i] + ' cm', { size: 11.5, anchor: 'start' }) + line(z[0] + 1, z[1], z[0] + 8, z[1], { w: 1 }); }).join('')
    + lead(w[0] - 8, w[1], 264, w[1]) + LS(268, w[1] - 2, '뜨거운', { size: 11.5 }) + LS(268, w[1] + 12, '물', { size: 11.5 }));
};
const exRoom = () => { const r = put.fit('room-none', 4, 4, 352, 182), p = r.at('high'), q = r.at('low'); return svg(360, 190, r.g + mark(p[0], p[1], '㉠') + mark(q[0], q[1], '㉡')); };
const exThermal = () => {
  const a = put.fit('thermal-cups', 2, 18, 300, 132);
  return svg(304, 180, a.g + [['a', '(가)'], ['b', '(나)'], ['c', '(다)']].map(([k, t]) => L(a.at(k)[0], 13, t, { size: 13 })).join('') + legend('exl', 107, 155, 90));
};
const exPointer = () => {
  let o = '';
  [['A', 18, 34], ['B', 36, 78], ['C', 58, 122]].forEach(([k, deg, y]) => {
    const px = 252, r = 30, a = (deg - 90) * Math.PI / 180;
    o += rect(46, y - 4, px - 46, 9, '#c3cad5', `stroke="${INK}" stroke-width="1.1"`) + rect(38, y - 10, 10, 21, '#3a4250') + LE(32, y + 5, k, { size: 13 }) + flame(150, y + 20, 0.5)
      + `<path d="M${px} ${y - r}A${r} ${r} 0 0 1 ${px + r} ${y}" fill="none" stroke="${SOFT}" stroke-width="1"/>` + line(px, y, px, y - r - 2, { c: SOFT, dash: '3 2' }) + arr(px, y, px + r * Math.cos(a), y + r * Math.sin(a), { c: RED, w: 2.4 }) + dot(px, y, 4);
  });
  return svg(360, 144, o + LS(292, 24, '바늘', { size: 11.5 }) + LS(292, 40, '처음: 점선', { size: 11.5 }));
};
const exIron = () => {
  const a = put.fit('bm-iron', 8, 4, 270, 205), p = a.at('end0'), s = a.at('straight'), u = a.at('up'), d = a.at('down'), c = a.at('contact');
  return svg(308, 200, a.g + line(p[0] + 4, p[1], s[0], s[1], { c: SOFT, w: 1.3, dash: '5 3' }) + lead(u[0] - 10, u[1], u[0] - 30, u[1] - 44) + L(u[0] - 30, u[1] - 50, '위 금속') + lead(d[0], d[1] + 3, d[0] - 6, d[1] + 40) + L(d[0] - 6, d[1] + 54, '아래 금속')
    + lead(c[0] + 4, c[1], c[0] + 22, c[1] + 6) + LS(c[0] + 26, c[1] + 10, '접점') + LS(236, 18, '가열했을 때', { size: 11.5 }));
};
const x0Steps = () => {
  const b = (x, y, k) => rect(x, y, 32, 32, '#e3e6ea', `rx="3" stroke="${INK}" stroke-width="1.4"`) + L(x + 16, y + 21, k, { size: 14 });
  return svg(304, 126, [['①', 'P', 'Q', '30 ℃'], ['②', 'Q', 'R', '50 ℃'], ['③', 'P', 'R', '?']].map(([n, a, c, t], i) => {
    const x = 2 + i * 106;
    return rect(x, 4, 88, 116, C.tint, 'rx="7"') + L(x + 13, 22, n, { size: 14 }) + b(x + 12, 30, a) + b(x + 44, 30, c) + L(x + 44, 96, '열평형 온도', { size: 13.5 }) + L(x + 44, 113, t, { size: 15, fill: RED }) + (i < 2 ? arr(x + 89, 46, x + 105, 46, { w: 2.2 }) : '');
  }).join('') + L(34, 78, '처음 20 ℃', { size: 13 }));
};
const x1Heat = () => {
  const G = graph({ w: 270, h: 160, l: 34, xm: 4, ym: 70, xs: 1, ys: 10, yl: 10, xname: '가열 시간(분)', yname: '온도(℃)' });
  return svg(270, 160, G.g + curve(G, [[0, 20], [4, 30]], { c: RED, dots: false }) + curve(G, [[0, 20], [4, 60]], { c: BLUE, dots: false, dash: '8 3' }) + dot(G.X(0), G.Y(20), 3) + dot(G.X(4), G.Y(30), 3, RED) + dot(G.X(4), G.Y(60), 3, BLUE)
    + W(G.X(2.2), G.Y(17), 'A(2 kg)', { fill: RED }) + W(G.X(1.9), G.Y(49), 'B(1 kg)', { fill: BLUE }));
};
const x3Alarm = () => {
  const wire = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  return svg(360, 180, wire('M46 76H24V152H100') + wire('M116 152H232') + wire('M260 152H334V36H250V44') + wire('M58 76H46')
    + clampL(58, 76) + strip(60, 76, 196, 0, { top: '#c3c8d0', bottom: '#5f6874', t: 8 })
    + rect(245, 44, 10, 12, '#6f7b8c', `stroke="${INK}"`) + dot(250, 59, 4.5, '#c98a12')
    + line(100, 138, 100, 166, { w: 2.2 }) + line(108, 145, 108, 159, { w: 4.5 }) + line(116, 138, 116, 166, { w: 2.2 })
    + `<circle cx="246" cy="152" r="14" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` + line(236, 142, 256, 162) + line(256, 142, 236, 162)
    + lead(150, 72, 140, 34) + L(132, 28, 'A(위)', { size: 14.5 }) + lead(184, 80, 190, 112) + L(196, 126, 'B(아래)', { size: 14.5 }) + lead(253, 58, 284, 68) + LS(287, 72, '접점', { size: 14.5 }) + LS(124, 172, '전지', { size: 14.5 }) + L(286, 176, '전구(꺼짐)', { size: 14.5 }) + LS(30, 56, '고정', { size: 14.5 }));
};
const steamTower = () => {
  const a = put.fit('steamTower', 0, 0, 420, 320), t = a.at('top'), b = a.at('base'), x = 82, m = (t[1] + b[1]) / 2;
  return svg(360, 320, '<g transform="translate(-42 0)">' + a.g + line(x - 8, t[1], t[0] - 6, t[1], { dash: '4 3' }) + line(x - 8, b[1], b[0] - 90, b[1], { dash: '4 3' }) + arr(x, m - 18, x, t[1], { w: 1.6 }) + arr(x, m + 12, x, b[1], { w: 1.6 }) + W(x, m + 2, '약 300 m', { size: 13 }) + '</g>');
};

const raw = (shot, W0, H0) => () => svg(W0, H0, put.fit(shot, 0, 0, W0, H0).g);
const exBoil = raw('boil-water', 200, 208), exThermo = raw('thermo-hot', 200, 188);
const exFlask = () => {
  const a = put.fit('l2Flask', 0, 0, 196, 222), g = a.at('gap');
  return svg(222, 222, a.g + lead(g[0], g[1], 196, g[1]) + mark(208, g[1], '㉠'));
};
const n3Sand = () => {
  const a = put.fit('sand-lamp-before', 4, 4, 296, 194), w = a.at('water'), t = a.at('sand');
  return svg(304, 218, a.g + L(w[0] + 12, 213, '물') + L(t[0] + 12, 213, '모래'));
};

export const FIGQ = {
  exBoil, exThermo, exFlask, n3Sand,
  i1Tank, i2Rods, i2Thermal, i3Heat, t1Two, t1Three, t2Graph, t2Graph2, t3Scene, t6Flask, t6Bimetal,
  n1Particle, n1Ink, n1Contact, n1Arrows, n1Graph, n1Graph2, d1Three, d1Graph, d1Two, d1Gap,
  n2Matches, n2Spoons, n2Beaker, n2Room, n2Fire, n2Flask, d2Cross, d2Fridge,
  n3Heat, n3Coast, n3Flask, n3Bimetal, l3Lid, d3Night, d3Bimetal,
  exGraph, exRods, exRoom, exThermal, exPointer, exIron, x0Steps, x1Heat, x3Alarm, steamTower,
};
