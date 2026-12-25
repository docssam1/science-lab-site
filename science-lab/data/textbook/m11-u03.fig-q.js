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
const steamUp = (x, y) => `<path d="M${x} ${y}q-6 -8 0 -16t0 -16" fill="none" stroke="${SOFT}" stroke-width="1.4"/>`;
const t3Scene = () => {
  const bowl = `<path d="M38 80Q42 128 90 130Q138 128 142 80z" fill="#a8704a" stroke="${INK}" stroke-width="1.4"/><ellipse cx="90" cy="80" rx="52" ry="11" fill="#e6a85a" stroke="${INK}" stroke-width="1.4"/>`
    + `<path d="M84 82L132 22" stroke="#7f8b9c" stroke-width="8" stroke-linecap="round"/><path d="M84 82L132 22" stroke="#e8ecf1" stroke-width="2.4" stroke-linecap="round"/>` + steamUp(60, 64) + steamUp(78, 62);
  const pot = beaker(206, 40, 68, 66, '#d3eaf8', 0.76) + rect(198, 110, 84, 5, '#6f7b8c') + flame(240, 134, 0.95) + [220, 240, 260].map((x, i) => `<circle cx="${x}" cy="${94 - i * 5}" r="3.2" fill="#fff" stroke="${BLUE}"/>`).join('') + steamUp(228, 36) + steamUp(252, 36);
  const fire = rect(346, 124, 66, 7, '#8a5a34', `rx="3" transform="rotate(9 379 127)" stroke="${INK}"`) + rect(346, 124, 66, 7, '#a06c3f', `rx="3" transform="rotate(-9 379 127)" stroke="${INK}"`) + flame(379, 106, 2.2)
    + `<path d="M476 30L446 40Q436 44 430 52L418 66Q414 71 418 73Q422 74 426 69L434 62L426 80Q424 86 429 86Q433 86 436 80L442 68L438 84Q437 90 442 90Q446 89 448 83L452 68L452 80Q452 85 456 84Q460 83 461 76L464 60L476 54z" fill="${C.skin}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
  return svg(480, 164, bowl + pot + fire + line(160, 8, 160, 150, { c: C.line, dash: '3 3' }) + line(322, 8, 322, 150, { c: C.line, dash: '3 3' })
    + lead(128, 27, 108, 20) + LE(104, 22, '손잡이') + L(90, 159, '(가) 국에 담근 숟가락') + L(240, 159, '(나) 가열하는 물') + L(400, 159, '(다) 불에서 떨어진 손'));
};
const t6 = (h, keys, hs, x0, step) => {
  let o = '';
  keys.forEach((k, i) => {
    const x = x0 + i * step, top = h - 120;
    o += `<path d="M${x - 6} ${h - 66}V${h - 54}L${x - 27} ${h - 24}Q${x - 30} ${h - 18} ${x - 23} ${h - 18}H${x + 23}Q${x + 30} ${h - 18} ${x + 27} ${h - 24}L${x + 6} ${h - 54}V${h - 66}z" fill="#bfe0f3" stroke="${INK}" stroke-width="1.4"/>`
      + rect(x - 3.5, top - 14, 7, h - 66 - top + 14, '#fff', `stroke="${INK}" stroke-width="1"`) + rect(x - 3, h - 66 - hs[i], 6, hs[i] + 2, '#2866ad') + rect(x - 8, h - 68, 16, 7, '#9b6b3f', `stroke="${INK}"`)
      + L(x, h - 3, k, { size: 13 });
  });
  const y = h - 66 - 18;
  return o + line(x0 - 30, y, x0 + step * (keys.length - 1) + 30, y, { dash: '5 3', w: 1.3 }) + LS(x0 + step * (keys.length - 1) + 34, y + 4, '처음 높이', { size: 11.5 });
};
const t6Flask = () => svg(360, 160, t6(160, ['A', 'B', 'C'], [44, 62, 30], 60, 100));
const t6Bimetal = () => svg(300, 122, clampL(58, 78) + strip(60, 78, 180, 0, { ghost: true }) + strip(60, 78, 180, -48, { top: '#b9bfc8', bottom: '#5f6874', t: 8 })
  + lead(140, 66, 128, 24) + L(128, 18, 'A(위)') + lead(176, 67, 196, 100) + L(204, 114, 'B(아래)') + LS(232, 16, '가열한 뒤', { size: 11.5 }) + LS(242, 84, '처음', { size: 11.5 }) + flame(108, 108, 0.8));

// ── 01 다지기·실력
const n1Particle = () => svg(300, 120, ab(20, '(가)', 3.5, 13) + ab(162, '(나)', 12, 21));
const n1Ink = () => {
  const ink = (x, k) => {
    if (k === 0) return `<path d="M${x} 36c6 0 9 5 7 9s-3 4 -4 9c-1 3 -5 3 -6 0c-1 -5 -6 -7 -5 -11s3 -7 8 -7z" fill="#26347d"/>`;
    if (k === 1) return rect(x - 44, 34.5, 88, 68, '#26347d', 'opacity=".62"');
    return `<path d="M${x - 10} 35c14 -4 26 6 20 16s12 14 4 24s-4 18 -18 16s-4 -16 -16 -20s-10 -18 0 -22s2 -12 10 -14z" fill="#26347d" opacity=".55"/><circle cx="${x - 2}" cy="48" r="8" fill="#26347d" opacity=".55"/>`;
  };
  return svg(480, 130, ['(가)', '(나)', '(다)'].map((k, i) => { const x = 100 + i * 140; return beaker(x - 45, 18, 90, 86, '#e2f1fa', 0.82) + ink(x, i) + L(x, 124, k, { size: 13 }); }).join(''));
};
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
const d1Three = () => svg(480, 108, [['P', '20 ℃', '#dbe9f5'], ['Q', '50 ℃', '#eee3d3'], ['R', '80 ℃', '#f6d5c6']].map(([k, t, f], i) => rect(105 + i * 90, 16, 90, 62, f, `stroke="${INK}" stroke-width="1.6"`) + L(150 + i * 90, 44, k, { size: 16 }) + L(150 + i * 90, 66, t)).join('') + L(240, 100, '맞댄 순간의 온도', { size: 11.5 }));
const d1Graph = () => {
  const G = graph({ w: 290, h: 230, l: 34, xm: 12, ym: 90, y0: 10, xs: 2, ys: 5, yl: 10, xname: '시간(분)', yname: '온도(℃)' });
  const A = [80, 56, 44, 38, 35, 32, 32], B = [20, 26, 29, 30.5, 31.25, 32, 32];
  return svg(290, 230, G.g + two(G, pairs(A, 2), pairs(B, 2))
    + [0, 1, 2].map(i => W(G.X(i * 2) + 6, G.Y(A[i]) - 6, A[i], { anchor: 'start', fill: RED, size: 11.5 }) + W(G.X(i * 2) + 5, G.Y(B[i]) + 15, B[i], { anchor: 'start', fill: BLUE, size: 11.5 })).join('')
    + W(G.X(2.6), G.Y(66), 'A', { fill: RED, size: 13 }) + W(G.X(7), G.Y(22), 'B', { fill: BLUE, size: 13 }));
};
const d1Two = () => {
  const one = (x, k, w, m) => {
    const G = graph({ x, y: 18, w: 188, h: 160, l: 28, r: 8, xm: 8, ym: 80, xs: 2, ys: 10, yl: 20, xname: '시간(분)', yname: '온도(℃)' });
    return L(x + 100, 13, k, { size: 12.5 }) + G.g + two(G, pairs(w, 2), pairs(m, 2)) + W(G.X(0.4), G.Y(78), '물', { anchor: 'start', fill: RED }) + W(G.X(1.4), G.Y(14), '금속', { anchor: 'start', fill: BLUE });
  };
  return svg(380, 178, one(0, '실험 A', [70, 64, 62, 62, 62], [20, 50, 62, 62, 62]) + one(192, '실험 B', [70, 52, 46, 46, 46], [20, 38, 46, 46, 46]));
};
const d1Gap = () => nGraph([70, 52, 44, 40, 40], [10, 28, 36, 40, 40], 8, 80, 10, 20, [[1, 68], [1, 11]]);

// ── 02 다지기·실력
const n2Matches = () => {
  let o = rect(60, 36, 228, 14, '#cfd5de', `rx="3" stroke="${INK}" stroke-width="1.4"`) + flame(68, 86, 1.1) + LE(52, 90, '가열');
  ['㉠', '㉡', '㉢', '㉣'].forEach((k, i) => { const x = 112 + i * 50; o += line(x, 54, x, 88, { c: '#b9854a', w: 4 }) + `<circle cx="${x}" cy="52" r="5" fill="#f4e6b4" stroke="${INK}" stroke-width="1"/>` + dot(x, 89, 4, '#b4372c') + L(x, 108, k, { size: 13 }); });
  return svg(300, 116, o + LS(62, 28, '금속 막대', { size: 11.5 }) + LS(150, 28, '촛농으로 붙인 성냥개비', { size: 11.5 }));
};
const n2Spoons = () => {
  let o = '';
  [['A', 0.55, 70], ['B', 1, 150], ['C', 0.25, 230]].forEach(([k, len, x], i) => {
    o += grad('sp' + i, len === 1 ? [[0, 1], [1, 0.86]] : [[0, 1], [len * 0.55, 0.86], [len * 0.85, 0.6], [len * 1.05, 0.12], [1, 0.08]], true)
      + rect(x - 7, 18, 14, 100, `url(#sp${i})`, `rx="7" stroke="${INK}" stroke-width=".9"`) + L(x, 13, k, { size: 13 });
  });
  o += `<path d="M36 112Q44 152 150 152Q256 152 264 112z" fill="#e9e2d4" stroke="${INK}" stroke-width="1.4"/>` + rect(36, 108, 228, 9, heat(1), `rx="4" stroke="${INK}" stroke-width="1"`) + L(150, 140, '뜨거운 국');
  return svg(300, 190, o + legend('spl', 105, 160, 90));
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
const n2Beaker = () => svg(480, 130, ['(가)', '(나)', '(다)', '(라)', '(마)'].map((k, i) => { const x = 9 + i * 96; return beaker(x, 10, 80, 84, '#e2f1fa', 0.9) + circ(x, i) + flame(x + 16, 108, 0.6) + L(x + 40, 127, k, { size: 13 }); }).join(''));
const chip = (x, y, t) => rect(x - 17, y - 12, 34, 24, '#fff', `rx="6" stroke="${INK}" stroke-width="1.4"`) + L(x, y + 4.5, t, { size: 13 });
const n2Room = () => { const r = put.fit('room-none', 4, 4, 292, 172), p = r.at('high'), q = r.at('low'); return svg(300, 180, r.g + chip(p[0], p[1], '(가)') + chip(q[0], q[1], '(나)')); };
const heater = (x, y) => rect(x, y, 26, 58, '#4a5260', `rx="4" stroke="${INK}"`) + [0, 1, 2, 3].map(i => rect(x + 4, y + 7 + i * 12, 18, 6, '#ff9b42', 'rx="3"')).join('') + rect(x - 4, y + 58, 34, 6, '#2f3540', 'rx="2"');
const hand = (x, y) => `<path d="M${x + 36} ${y + 54}V${y + 18}Q${x + 36} ${y + 10} ${x + 29} ${y + 6}L${x + 10} ${y - 6}Q${x + 4} ${y - 9} ${x + 3} ${y - 4}Q${x + 3} ${y - 1} ${x + 8} ${y + 2}L${x + 18} ${y + 9}L${x - 1} ${y + 4}Q${x - 7} ${y + 4} ${x - 6} ${y + 9}Q${x - 5} ${y + 12} ${x} ${y + 13}L${x + 16} ${y + 17}L${x - 1} ${y + 17}Q${x - 6} ${y + 18} ${x - 5} ${y + 22}Q${x - 4} ${y + 25} ${x + 1} ${y + 25}L${x + 16} ${y + 26}L${x + 4} ${y + 29}Q${x} ${y + 31} ${x + 2} ${y + 35}Q${x + 4} ${y + 37} ${x + 8} ${y + 36}L${x + 22} ${y + 34}V${y + 54}z" fill="${C.skin}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
const n2Fire = () => svg(480, 126, [['(가)', null], ['(나)', 'foil'], ['(다)', 'glass']].map(([k, kind], i) => {
  const x = i * 160;
  const plate = kind === 'foil' ? rect(x + 74, 14, 9, 86, '#c6ccd6', `stroke="${INK}" stroke-width="1.2"`) + [20, 34, 48, 62, 76, 90].map(y => line(x + 75.5, y + 6, x + 81.5, y - 2, { c: '#fff', w: 1.6 })).join('') + L(x + 78, 116, '은박지 판', { size: 11.5 })
    : kind === 'glass' ? rect(x + 74, 14, 9, 86, '#d9f0fb', `stroke="${BLUE}" stroke-width="1.4" opacity=".75"`) + line(x + 77, 24, x + 77, 70, { c: '#fff', w: 2 }) + L(x + 78, 116, '유리판', { size: 11.5 }) : L(x + 78, 116, '판 없음', { size: 11.5 });
  return LS(x + 8, 16, k, { size: 13 }) + heater(x + 18, 34) + hand(x + 108, 40) + plate + L(x + 31, 116, '난로', { size: 11.5 }) + L(x + 128, 116, '손', { size: 11.5 }) + (i ? line(x, 8, x, 118, { c: C.line, dash: '3 3' }) : '');
}).join(''));
const n2Flask = () => {
  const out = `M82 52V70L56 94V206Q56 218 68 218H162Q174 218 174 206V94L148 70V52`, inn = `M94 52V74L72 98V196Q72 202 78 202H152Q158 202 158 196V98L136 74V52`;
  return svg(220, 232, `<path d="${out}" fill="#eef1f4" stroke="${INK}" stroke-width="2.4"/><path d="${inn}" fill="#fff" stroke="#9aa6b6" stroke-width="5"/><path d="M75 116H155V196Q155 199 151 199H79Q75 199 75 196z" fill="#d89a55"/><path d="${inn}" fill="none" stroke="${INK}" stroke-width=".9"/>`
    + rect(92, 30, 46, 34, '#8d6b4d', `rx="4" stroke="${INK}" stroke-width="1.4"`)
    + lead(115, 38, 178, 28) + mark(188, 28, '㉠') + lead(165, 150, 196, 150) + mark(205, 150, '㉡') + lead(72, 174, 28, 174) + mark(20, 174, '㉢'));
};
const d2Cross = () => {
  const cx = 130, cy = 108, arm = 70;
  let o = rect(cx - arm, cy - 13, arm * 2, 26, '#cfd5de', `stroke="${INK}" stroke-width="1.4"`) + rect(cx - 13, cy - arm, 26, arm * 2, '#cfd5de', `stroke="${INK}" stroke-width="1.4"`) + rect(cx - 12.3, cy - 12.3, 24.6, 24.6, '#cfd5de');
  [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy]) => { const x = cx + dx * (arm + 7), y = cy + dy * (arm + 7); o += `<circle cx="${x}" cy="${y}" r="8" fill="#8b95a5" stroke="${INK}" stroke-width="1.3"/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="2.2" fill="#fff"/><circle cx="${cx + dx * arm}" cy="${cy + dy * arm}" r="3.4" fill="#f4e6b4" stroke="${INK}" stroke-width=".8"/>`; });
  o += flame(cx, cy + 3, 0.9) + L(cx, 16, '구리') + L(cx, 208, '철') + L(cx + arm - 14, cy - 20, '알루미늄') + L(cx - arm + 14, cy - 20, '황동');
  return svg(260, 220, o + lead(cx + 9, cy + 9, 188, 170) + LS(158, 186, '가운데를 가열', { size: 11.5 }));
};
const d2Fridge = () => {
  const one = (x, top, k) => rect(x, 22, 130, 150, '#e9edf1', `rx="8" stroke="${INK}" stroke-width="2"`) + rect(x + 9, 31, 112, 132, '#f8fbfd', `stroke="${INK}" stroke-width="1"`)
    + [76, 119].map(y => line(x + 9, y, x + 121, y, { c: '#8d98a8', w: 3 })).join('')
    + rect(x + 24, top ? 35 : 144, 82, 16, '#bcdcf0', `rx="4" stroke="${BLUE}" stroke-width="1.4"`) + L(x + 65, (top ? 35 : 144) + 12, '냉각 장치', { size: 11.5 })
    + rect(x + 22, 58, 24, 17, '#e7b36b', `rx="3" stroke="${INK}"`) + rect(x + 74, 97, 26, 21, '#9fc48a', `rx="10" stroke="${INK}"`) + rect(x + 34, 124, 18, 17, '#d98a8a', `rx="3" stroke="${INK}"`)
    + L(x + 65, 14, k, { size: 13 });
  return svg(460, 180, one(60, true, '(가)') + one(270, false, '(나)'));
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
const n3Flask = () => svg(420, 170, t6(170, ['A', 'B', 'C'], [30, 46, 62], 70, 115));
const n3Bimetal = () => {
  let o = '';
  ['(가)', '(나)', '(다)', '(라)', '(마)'].forEach((k, i) => {
    const x = 16 + i * 94, len = i === 2 ? 76 : 64;
    o += clampL(x, 56) + strip(x + 2, 56, 64, 0, { ghost: true }) + strip(x + 2, 56, len, [-28, 28, 0, 0, 0][i], { s: i === 3 ? 12 : 0 }) + line(x + 67, 42, x + 67, 70, { c: SOFT, dash: '2 2' }) + L(x + 34, 112, k, { size: 13 });
  });
  return svg(480, 118, o + rect(150, 2, 14, 7, '#c9743a') + LS(169, 10, '위: 구리', { size: 11.5 }) + rect(250, 2, 14, 7, '#7d8794') + LS(269, 10, '아래: 철', { size: 11.5 }) + LS(350, 10, '점선: 처음', { size: 11.5 }));
};
const l3Lid = () => names(220, 190, 'l3Lid', [0, 8, 220, 172], [['water', 36, 40, '뜨거운 물'], ['lid', 24, 96, '금속 뚜껑'], ['jar', 40, 168, '유리병']]);
const d3Night = () => {
  const G = graph({ w: 360, h: 210, l: 36, xm: 8, ym: 45, y0: 15, xs: 1, xl: 2, ys: 5, yl: 5, xname: '시간(분)', yname: '온도(℃)' });
  return svg(360, 210, G.g + line(G.X(4), G.Y(15), G.X(4), G.Y(45), { w: 1.6, dash: '6 4' }) + W(G.X(4) + 5, G.Y(43), '전등 끔', { anchor: 'start' })
    + curve(G, pairs([20, 30, 38, 30, 25], 2), { c: RED }) + curve(G, pairs([20, 24, 28, 25, 23], 2), { c: BLUE, square: true }) + W(G.X(2.6), G.Y(37), 'A', { fill: RED, size: 13 }) + W(G.X(2.6), G.Y(23), 'B', { fill: BLUE, size: 13 }));
};
const d3Bimetal = () => {
  const PAL = { A: '#d3d8e0', B: '#98a2b0', C: '#5a6370' };
  const one = (x, k, a, b) => LS(x, 16, k, { size: 13 })
    + clampL(x + 22, 40) + strip(x + 24, 40, 120, 0, { top: PAL[a], bottom: PAL[b], t: 8 }) + LS(x + 150, 37, a, { size: 13 }) + LS(x + 150, 52, b, { size: 13 }) + LS(x + 168, 45, '처음', { size: 11.5 })
    + clampL(x + 22, 92) + strip(x + 24, 92, 120, 0, { ghost: true }) + strip(x + 24, 92, 120, 46, { top: PAL[a], bottom: PAL[b], t: 8 }) + LS(x + 156, 112, '가열 후', { size: 11.5 }) + W(x + 76, 90, a, { size: 13 }) + W(x + 64, 121, b, { size: 13 }) + flame(x + 40, 140, 0.8);
  return svg(420, 160, one(4, '(가)', 'A', 'B') + line(211, 8, 211, 152, { c: C.line, dash: '3 3' }) + one(218, '(나)', 'B', 'C'));
};

// ── 평가·도전
const exGraph = () => {
  const G = graph({ w: 320, h: 196, l: 34, xm: 12, ym: 90, y0: 10, xs: 3, ys: 5, yl: 10, xname: '시간(분)', yname: '온도(℃)' });
  return svg(320, 196, G.g + two(G, pairs([80, 50, 38, 35, 35], 3), pairs([20, 30, 34, 35, 35], 3)) + W(G.X(2), G.Y(66), 'A', { fill: RED, size: 13 }) + W(G.X(2), G.Y(20), 'B', { fill: BLUE, size: 13 }));
};
const exRods = () => {
  const u = 9, top = 96; let o = '';
  [['A', 3, 92], ['B', 8, 172], ['C', 5, 252]].forEach(([k, len, x]) => {
    o += rect(x - 6, 16, 12, 114, '#b9c0ca', `stroke="${INK}" stroke-width="1"`) + rect(x - 6, top - len * u, 12, len * u, '#e0672f', `stroke="${INK}" stroke-width="1"`)
      + Array.from({ length: Math.floor(len * u / 7) }, (_, i) => line(x - 6, top - i * 7, x + 6, top - i * 7 - 6, { c: '#fff', w: 1.2 })).join('') + L(x, 12, k, { size: 13 }) + LS(x + 14, top - len * u + 4, len + ' cm', { size: 11.5 }) + line(x + 6, top - len * u, x + 11, top - len * u, { w: 1 });
  });
  o += rect(50, top, 260, 36, '#cfe7f6', 'opacity=".82"') + line(50, top, 310, top, { c: BLUE, w: 1.6 }) + `<path d="M50 ${top - 8}V132Q50 138 56 138H304Q310 138 310 132V${top - 8}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  return svg(360, 144, o + LS(314, 120, '뜨거운', { size: 11.5 }) + LS(314, 134, '물', { size: 11.5 }));
};
const exRoom = () => { const r = put.fit('room-none', 4, 4, 352, 182), p = r.at('high'), q = r.at('low'); return svg(360, 190, r.g + mark(p[0], p[1], '㉠') + mark(q[0], q[1], '㉡')); };
const exThermal = () => {
  let o = '';
  [['(가)', 0.55, 80], ['(나)', 0.3, 180], ['(다)', 0.96, 280]].forEach(([k, t, x]) => {
    o += `<path d="M${x + 20} 38q22 2 16 20t-20 18" fill="none" stroke="${heat(t)}" stroke-width="7"/><path d="M${x - 27} 22L${x - 22} 92H${x + 22}L${x + 27} 22z" fill="${heat(t)}" stroke="${INK}" stroke-width="1.4"/>` + L(x, 16, k, { size: 13 });
  });
  return svg(360, 140, rect(20, 2, 330, 100, '#f1eee8', 'rx="6"') + o + legend('exl', 135, 108, 90));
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
const exIron = () => svg(360, 154, clampL(60, 96) + strip(62, 96, 200, 0, { ghost: true }) + strip(62, 96, 200, -46, { top: '#c3c8d0', bottom: '#5f6874', t: 8 })
  + rect(248, 104, 14, 30, '#6f7b8c', `stroke="${INK}"`) + dot(255, 102, 5, '#c98a12') + rect(234, 134, 42, 7, '#3a4250')
  + lead(140, 82, 120, 34) + L(116, 28, '위 금속') + lead(176, 86, 176, 126) + L(176, 142, '아래 금속') + lead(258, 101, 298, 104) + LS(302, 108, '접점') + LS(272, 50, '가열했을 때', { size: 11.5 }));
const x0Steps = () => {
  const b = (x, y, k) => rect(x, y, 44, 36, '#e3e6ea', `rx="3" stroke="${INK}" stroke-width="1.4"`) + L(x + 22, y + 23, k, { size: 14 });
  return svg(480, 124, [['①', 'P', 'Q', '30 ℃'], ['②', 'Q', 'R', '50 ℃'], ['③', 'P', 'R', '?']].map(([n, a, c, t], i) => {
    const x = 8 + i * 164;
    return rect(x, 4, 136, 114, C.tint, 'rx="7"') + L(x + 16, 22, n, { size: 14 }) + b(x + 24, 30, a) + b(x + 68, 30, c) + L(x + 68, 95, '열평형 온도', { size: 11.5 }) + L(x + 68, 113, t, { size: 15, fill: RED }) + (i < 2 ? arr(x + 139, 50, x + 162, 50, { w: 2.4 }) : '');
  }).join('') + L(54, 79, '처음 20 ℃', { size: 11.5 }));
};
const x1Heat = () => {
  const G = graph({ w: 300, h: 210, l: 34, xm: 4, ym: 70, xs: 1, ys: 10, yl: 10, xname: '가열 시간(분)', yname: '온도(℃)' });
  return svg(300, 210, G.g + curve(G, [[0, 20], [4, 30]], { c: RED, dots: false }) + curve(G, [[0, 20], [4, 60]], { c: BLUE, dots: false, dash: '8 3' }) + dot(G.X(0), G.Y(20), 3) + dot(G.X(4), G.Y(30), 3, RED) + dot(G.X(4), G.Y(60), 3, BLUE)
    + W(G.X(2.2), G.Y(17), 'A(2 kg)', { fill: RED }) + W(G.X(1.9), G.Y(49), 'B(1 kg)', { fill: BLUE }));
};
const x3Alarm = () => {
  const wire = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  return svg(360, 180, wire('M46 76H24V152H100') + wire('M116 152H232') + wire('M260 152H334V36H250V44') + wire('M58 76H46')
    + clampL(58, 76) + strip(60, 76, 196, 0, { top: '#c3c8d0', bottom: '#5f6874', t: 8 })
    + rect(245, 44, 10, 12, '#6f7b8c', `stroke="${INK}"`) + dot(250, 59, 4.5, '#c98a12')
    + line(100, 138, 100, 166, { w: 2.2 }) + line(108, 145, 108, 159, { w: 4.5 }) + line(116, 138, 116, 166, { w: 2.2 })
    + `<circle cx="246" cy="152" r="14" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` + line(236, 142, 256, 162) + line(256, 142, 236, 162)
    + lead(150, 72, 140, 34) + L(132, 28, 'A(위)') + lead(184, 80, 190, 112) + L(196, 126, 'B(아래)') + lead(253, 58, 284, 68) + LS(287, 72, '접점') + LS(124, 172, '전지') + L(286, 176, '전구(꺼짐)') + LS(30, 56, '고정', { size: 11.5 }));
};
const steamTower = () => {
  const a = put.fit('steamTower', 0, 0, 420, 320), t = a.at('top'), b = a.at('base'), x = 82, m = (t[1] + b[1]) / 2;
  return svg(420, 320, a.g + line(x - 8, t[1], t[0] - 6, t[1], { dash: '4 3' }) + line(x - 8, b[1], b[0] - 90, b[1], { dash: '4 3' }) + arr(x, m - 18, x, t[1], { w: 1.6 }) + arr(x, m + 12, x, b[1], { w: 1.6 }) + W(x, m + 2, '약 300 m', { size: 13 }));
};

export const FIGQ = {
  i1Tank, i2Rods, i2Thermal, i3Heat, t1Two, t1Three, t2Graph, t2Graph2, t3Scene, t6Flask, t6Bimetal,
  n1Particle, n1Ink, n1Contact, n1Arrows, n1Graph, n1Graph2, d1Three, d1Graph, d1Two, d1Gap,
  n2Matches, n2Spoons, n2Beaker, n2Room, n2Fire, n2Flask, d2Cross, d2Fridge,
  n3Heat, n3Coast, n3Flask, n3Bimetal, l3Lid, d3Night, d3Bimetal,
  exGraph, exRods, exRoom, exThermal, exPointer, exIron, x0Steps, x1Heat, x3Alarm, steamTower,
};
