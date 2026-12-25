// 중3-1 3단원 탐구·문항 그림. 그림에는 답(이름·계절·층 이름)을 넣지 않는다.
import { C, svg, txt, put, map, T, P, path, line, rect, dot, lead, tag, arrow, flow, wind, plot, series, head, r1, WARM, COLD, NAVY, INK, SOFT } from './m31-u03.fig-kit.js';
import { GYRE, KOREA } from './m31-u03.fig-c.js';

const DARK = '#1f2a44';
const sector = (cx, cy, r, a, b, fill) => {
  const p = t => [cx + r * Math.cos(t), cy + r * Math.sin(t)];
  return `<path d="M${cx} ${cy}L${p(a).map(r1).join(' ')}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b).map(r1).join(' ')}Z" fill="${fill}" stroke="#2c2a24" stroke-width="1.4"/>`;
};
const pieOf = (cx, cy, r, vals, fills) => { let a = -Math.PI / 2; const out = []; vals.forEach((v, i) => { const b = a + v / 100 * Math.PI * 2; out.push({ g: sector(cx, cy, r, a, b, fills[i]), mid: (a + b) / 2 }); a = b; }); return out; };

// ── 01
const i1Foot = () => {
  const rows = [['커피 한 잔', 130], ['밀 1 kg', 1800], ['면 티셔츠 한 벌', 2500], ['쇠고기 1 kg', 15000]];
  return svg(440, 220, rows.map(([n, v], i) => { const y = 14 + i * 48, w = Math.max(3, v / 15000 * 210);
    return txt(134, y + 22, n, { size: 16, w: 700, anchor: 'end' }) + rect(142, y + 4, w, 27, '#4d9fc4', INK) + txt(148 + w, y + 23, `${v} L`, { size: 16, w: 800, anchor: 'start' }); }).join('')
    + line(142, 8, 142, 206, { width: 1.8 }));
};
const q1Pie = () => {
  const s = pieOf(120, 118, 100, [97.47, 1.76, 0.77], ['#cfdfe4', '#fff', '#777']);
  return svg(440, 230, s.map(o => o.g).join('') + T(120, 140, '(가) 97.47 %', { size: 20, w: 800 })
    + path(P([[115, 19], [150, 8], [250, 30], [268, 30]]), { width: 1.2 }) + dot(115, 22, 2.6) + txt(274, 36, '(나) 1.76 %', { size: 19, w: 800, anchor: 'start' })
    + path(P([[119, 20], [205, 72], [268, 72]]), { width: 1.2 }) + dot(119, 24, 2.6) + txt(274, 78, '(다) 0.76 %', { size: 19, w: 800, anchor: 'start' })
    + txt(274, 140, '나머지', { size: 17, anchor: 'start' }) + txt(274, 164, '강·호수 0.01 %', { size: 17, w: 700, anchor: 'start' }));
};
const q1Use = () => {
  const G = plot({ x: 54, y: 30, w: 370, h: 148, xr: [0, 4], yr: [0, 60], yt: [0, 20, 40, 60], size: 17 });
  return svg(440, 220, G.g + [['생활', 25], ['농업', 55], ['공업', 12], ['유지', 8]].map(([n, v], i) => { const x = G.X(i + 0.22), w = G.X(0.56) - G.X(0);
    return rect(x, G.Y(v), w, G.Y(0) - G.Y(v), '#4d9fc4', INK) + T(x + w / 2, G.Y(v) - 6, `${v} %`, { size: 17 }) + txt(x + w / 2, 204, `${n}용수`, { size: 17, w: 700 }); }).join('') + txt(4, 18, '비율(%)', { size: 16, anchor: 'start' }));
};
const n1Pie = () => {
  const s = pieOf(130, 140, 112, [1.76 / 2.53 * 100, 0.76 / 2.53 * 100, 0.01 / 2.53 * 100], ['#cfd3d8', '#8b949e', '#222']);
  const at = (o, r) => [130 + r * Math.cos(o.mid), 140 + r * Math.sin(o.mid)];
  const a = at(s[0], 60), b = at(s[1], 68);
  return svg(440, 260, s.map(o => o.g).join('') + T(a[0], a[1] + 6, '㉠', { size: 24 }) + T(b[0], b[1] + 6, '㉡', { size: 24 })
    + path(P([[129, 30], [140, 14], [250, 14]]), { width: 1.3 }) + dot(129, 32, 2.6) + txt(256, 20, '㉢ 0.01 %', { size: 19, w: 800, anchor: 'start' })
    + txt(268, 118, '㉠ 1.76 %', { size: 20, w: 800, anchor: 'start' }) + txt(268, 154, '㉡ 0.76 %', { size: 20, w: 800, anchor: 'start' }) + txt(268, 214, '(수권 전체에 대한', { size: 17, anchor: 'start' }) + txt(268, 236, '비율)', { size: 17, anchor: 'start' }));
};
const n1Ground = () => {
  const a = put.fit('n1Ground', 0, 0, 440, 280), g = a.at('groundwater'), s = a.at('soilDry'), k = a.at('rock'), v = a.at('river');
  return svg(440, 280, a.g + tag(g[0], g[1] + 4, '㉠', { size: 21 }) + T(s[0], s[1] + 6, '흙·모래', { size: 18 }) + T(k[0] + 30, k[1] + 6, '암석층', { size: 18 }) + T(v[0], v[1] - 18, '하천', { size: 18 }));
};
const n1Rain = () => {
  const v = [22, 30, 45, 75, 100, 130, 390, 300, 140, 55, 50, 25];
  const G = plot({ x: 58, y: 32, w: 392, h: 176, xr: [0, 12], yr: [0, 400], yt: [0, 100, 200, 300, 400], size: 17 });
  return svg(460, 250, G.g + v.map((n, i) => rect(G.X(i + 0.18), G.Y(n), G.X(0.64) - G.X(0), G.Y(0) - G.Y(n), '#4d9fc4', INK, 1) + txt(G.X(i + 0.5), 228, i + 1, { size: 17 })).join('') + txt(4, 20, '강수량(mm)', { size: 17, anchor: 'start' }) + txt(452, 248, '(월)', { size: 17, anchor: 'end' }));
};
const n1Source = () => {
  const fills = ['#4d9fc4', '#c9e6ef', '#8a7a5c'], s = pieOf(112, 112, 102, [35, 48, 17], fills);
  return svg(440, 224, s.map(o => o.g).join('') + [['하천', 35], ['댐', 48], ['지하수', 17]].map(([n, v], i) => rect(258, 46 + i * 52, 28, 28, fills[i], INK) + txt(298, 67 + i * 52, `${n} ${v} %`, { size: 21, w: 800, anchor: 'start' })).join(''));
};
const d1Tree = () => {
  const box = (x, y, w, h, a, b) => rect(x, y, w, h, C.tint, '#8a7c5a', 1.6, 8) + (b ? txt(x + w / 2, y + 24, a, { size: 20, w: 800 }) + txt(x + w / 2, y + 47, b, { size: 17 }) : txt(x + w / 2, y + h / 2 + 7, a, { size: 20, w: 800 }));
  const ln = pts => path(P(pts), { stroke: '#6f6348', width: 2 });
  return svg(440, 330, box(170, 8, 100, 46, '수권') + ln([[220, 54], [220, 78], [110, 78], [110, 100]]) + ln([[220, 78], [330, 78], [330, 100]])
    + box(50, 100, 120, 60, '(가)', '97.47 %') + box(270, 100, 120, 60, '(나)', '2.53 %')
    + ln([[330, 160], [330, 198], [80, 198], [80, 228]]) + ln([[220, 198], [220, 228]]) + ln([[330, 198], [360, 198], [360, 228]])
    + box(22, 228, 116, 60, '㉠', '1.76 %') + box(162, 228, 116, 60, '㉡', '0.76 %') + box(302, 228, 116, 60, '㉢', '0.01 %') + txt(220, 318, '(비율은 수권 전체를 100으로 함)', { size: 16, fill: SOFT }));
};
const d1Use = () => {
  const G = plot({ x: 56, y: 66, w: 368, h: 222, xr: [0, 3], yr: [0, 120], yt: [0, 20, 40, 60, 80, 100, 120], size: 17 });
  const v = [['생활용수', 20, 40], ['농업용수', 80, 100], ['공업용수', 20, 40]];
  return svg(440, 330, G.g + v.map(([n, a, b], i) => [a, b].map((n2, j) => { const x = G.X(i + 0.17 + j * 0.34), w = G.X(0.32) - G.X(0); return rect(x, G.Y(n2), w, G.Y(0) - G.Y(n2), j ? '#2c5f8a' : '#cfe0ea', INK) + T(x + w / 2, G.Y(n2) - 6, n2, { size: 17 }); }).join('') + txt(G.X(i + 0.5), 312, n, { size: 17, w: 700 })).join('')
    + rect(150, 8, 20, 20, '#cfe0ea', INK) + txt(176, 24, '처음', { size: 17, anchor: 'start' }) + rect(250, 8, 20, 20, '#2c5f8a', INK) + txt(276, 24, '20년 뒤', { size: 17, anchor: 'start' }) + txt(4, 50, '(억 m³)', { size: 17, anchor: 'start' }));
};
const d1Island = () => {
  const a = put.fit('d1Island', 0, 26, 440, 296), at = k => a.at(k);
  const r = at('rain'), w = at('well'), f = at('fresh'), l = at('seaL'), rr = at('seaR');
  return svg(440, 330, a.g + T(r[0], 20, '비', { size: 19 }) + T(w[0] + 62, w[1] - 14, '우물', { size: 19 }) + lead(w[0] + 42, w[1] - 20, w[0], w[1])
    + T(f[0], f[1] + 14, '지하수', { size: 19, w: 800 }) + T(l[0], l[1] + 8, '바닷물', { size: 18 }) + T(rr[0], rr[1] + 8, '바닷물', { size: 18 }));
};
const d1Land = () => {
  const x = 16, W = 408, a = W * 0.696, b = W * 0.3;
  return svg(460, 200, txt(x, 34, '육지의 물 전체 = 100', { size: 19, w: 800, anchor: 'start' }) + rect(x, 50, a, 70, '#eef2f5', INK, 1.6) + rect(x + a, 50, b, 70, '#9fc7d6', INK, 1.6) + rect(x + a + b, 50, W - a - b + 1, 70, '#333', INK)
    + txt(x + a / 2, 94, 'A  69.6', { size: 22, w: 800 }) + txt(x + a + b / 2, 94, 'B  30.0', { size: 21, w: 800 })
    + path(P([[x + W, 120], [x + W, 160], [x + W - 24, 160]]), { width: 1.4 }) + txt(x + W - 30, 167, 'C  0.4', { size: 21, w: 800, anchor: 'end' }));
};
const d1Well = () => {
  const a = put.fit('d1WellPlain', 0, 24, 420, 276), at = k => a.at(k);
  const w = at('well'), s = at('sea'), g = at('groundwater');
  return svg(420, 300, a.g + T(w[0] - 70, 22, '우물', { size: 19 }) + lead(w[0] - 46, 16, w[0], w[1] - 4) + T(s[0], s[1] - 14, '바다', { size: 19 }) + T(g[0], g[1] + 10, '지하수', { size: 19, w: 800 }));
};
// ── 02
const i2Tank = () => {
  const a = put.fit('i2Tank', 0, 26, 440, 240), at = k => a.at(k);
  const l = at('lamp'), f = at('fan');
  return svg(440, 300, a.g + T(l[0], 20, '적외선 전등', { size: 16 }) + T(f[0] - 10, 20, '휴대용 선풍기', { size: 16 })
    + [1, 3, 5, 7, 9].map((d, i) => { const q = at('t' + (i + 1)); return line(q[0], q[1] + 4, q[0], 272, { stroke: SOFT, width: 1, dash: '3 3' }) + txt(q[0], 290, d, { size: 17, w: 800 }); }).join('') + txt(at('t5')[0] + 24, 290, 'cm 깊이', { size: 16, anchor: 'start' }));
};
const q2Layer = () => {
  const G = plot({ x: 66, y: 50, w: 270, h: 250, xr: [0, 25], yr: [0, 600], xt: [0, 5, 10, 15, 20, 25], yt: [0, 50, 300, 600], xTop: true, yDown: true, size: 16 });
  return svg(360, 320, G.g + series(G, [[20, 0], [20, 50], [5, 300], [5, 600]], { color: DARK, width: 3.6 }) + txt(354, 18, '수온(℃)', { size: 16, anchor: 'end' }) + txt(4, 18, '깊이(m)', { size: 16, anchor: 'start' }));
};
const n2Sst = () => {
  const M = map('mapPacific', { w: 440, h: 280, lonW: 140, lonE: 220, latMid: 32 });
  const iso = [[24, 17], [20, 24.5], [16, 31.5], [12, 39], [8, 46]].map(([v, lat]) => path(P(M.pts([[140, lat - 0.5], [160, lat + 1.2], [180, lat], [200, lat - 1.2], [212, lat - 0.6]])), { stroke: '#7a2e12', width: 2.4 }) + T(...M.p(215.5, lat - 1.4), `${v}℃`, { size: 17 })).join('');
  const pt = (lat, s) => { const q = M.p(172, lat); return dot(q[0], q[1], 5.5) + T(q[0] - 16, q[1] + 6, s, { size: 20, w: 800 }); };
  return svg(440, 280, M.g + iso + pt(20.5, 'A') + pt(35.5, 'B') + pt(50, 'C'));
};
const n2Layer = () => {
  const G = plot({ x: 70, y: 40, w: 250, h: 224, xr: [0, 25], yr: [0, 600], xTop: true, yDown: true, size: 18 });
  const y = v => G.Y(v);
  return svg(440, 280, G.g + series(G, [[20, 0], [20, 100]], { color: DARK, width: 3.8 }) + path(`M${G.X(20)} ${y(100)}C${G.X(19)} ${y(190)} ${G.X(7)} ${y(230)} ${G.X(5.5)} ${y(360)}`, { stroke: DARK, width: 3.8 }) + series(G, [[5.5, 360], [5, 600]], { color: DARK, width: 3.8 })
    + [100, 360].map(v => line(70, y(v), 372, y(v), { stroke: SOFT, width: 1.3, dash: '6 5' })).join('')
    + [['㉠', 50], ['㉡', 230], ['㉢', 480]].map(([s, v]) => tag(350, y(v), s, { size: 20 })).join('') + txt(322, 24, '수온(℃) →', { size: 18, anchor: 'end' }) + txt(10, 158, '깊이', { size: 18, w: 800, anchor: 'start' }) + arrow(28, 172, 28, 240, { width: 2 }));
};
const n2Season = () => {
  const G = plot({ x: 62, y: 56, w: 340, h: 260, xr: [0, 25], yr: [0, 200], xt: [0, 5, 10, 15, 20, 25], yt: [0, 50, 100, 150, 200], xTop: true, yDown: true, size: 17 });
  return svg(440, 340, G.g + series(G, [[10, 0], [10, 50], [9.5, 100], [6, 150], [4, 200]], { color: DARK, marks: true, mark: 's' }) + series(G, [[23, 0], [22, 20], [13, 50], [8, 100], [5, 150], [4, 200]], { color: DARK, marks: true, dash: '8 5' })
    + T(G.X(10) + 9, G.Y(30), 'P', { size: 22, w: 800, anchor: 'start' }) + T(G.X(17) + 8, G.Y(42), 'Q', { size: 22, w: 800, anchor: 'start' }) + txt(436, 18, '수온(℃)', { size: 17, anchor: 'end' }) + txt(4, 18, '깊이(m)', { size: 17, anchor: 'start' }));
};
const n2Exp = () => {
  const G = plot({ x: 62, y: 74, w: 344, h: 200, xr: [10, 25], yr: [1, 9], xt: [10, 15, 20, 25], yt: [1, 3, 5, 7, 9], xTop: true, yDown: true, size: 17 });
  const d = [1, 3, 5, 7, 9], s = v => v.map((t, i) => [t, d[i]]);
  const key = (x, name, dash, mark) => line(x, 16, x + 44, 16, { width: 2.8, dash }) + (mark === 's' ? rect(x + 18, 12, 8, 8, '#fff', INK, 2) : dot(x + 22, 16, 4.2)) + txt(x + 52, 22, name, { size: 18, w: 800, anchor: 'start' });
  return svg(440, 300, G.g + series(G, s([24, 19, 16.5, 15.5, 15]), { color: DARK, marks: true }) + series(G, s([21.5, 21.5, 17, 15.5, 15]), { color: DARK, marks: true, mark: 's', dash: '8 5' })
    + key(100, '(가)', '', 'o') + key(240, '(나)', '8 5', 's') + txt(436, 50, '수온(℃)', { size: 17, anchor: 'end' }) + txt(4, 18, '깊이(cm)', { size: 17, anchor: 'start' }));
};
const n2Lat = () => {
  const G = plot({ x: 66, y: 44, w: 374, h: 240, xr: [-3, 90], yr: [-1, 1.2], xt: [0, 30, 60, 90], yt: [0], size: 17, fx: v => v + '°' });
  const pts = [[0, -0.6], [10, -0.15], [20, 0.65], [30, 0.92], [38, 0.45], [45, -0.15], [60, -0.55], [75, -0.3], [90, -0.2]];
  return svg(460, 330, G.g + line(66, G.Y(0), 440, G.Y(0), { stroke: INK, width: 1.4, dash: '6 5' }) + series(G, pts, { color: DARK, width: 3.2 })
    + [['A', 0, -0.6, 8, 24], ['B', 30, 0.92, 0, -13], ['C', 45, -0.15, 16, -6], ['D', 60, -0.55, 0, 28], ['E', 75, -0.3, 0, -13]].map(([s, x, y, dx, dy]) => dot(G.X(x), G.Y(y), 5.5) + T(G.X(x) + dx, G.Y(y) + dy, s, { size: 21, w: 800 })).join('')
    + txt(58, 62, '+', { size: 20, anchor: 'end' }) + txt(58, 280, '−', { size: 20, anchor: 'end' }) + txt(66, 26, '증발량 − 강수량', { size: 18, w: 800, anchor: 'start' }) + txt(452, 328, '위도', { size: 17, anchor: 'end' }));
};
const d2Two = () => {
  const G = plot({ x: 62, y: 56, w: 340, h: 260, xr: [0, 25], yr: [0, 300], xt: [0, 4, 8, 12, 16, 20, 24], yt: [0, 20, 80, 150, 200, 300], xTop: true, yDown: true, size: 17 });
  return svg(440, 340, G.g + series(G, [[16, 0], [16, 80], [10, 130], [6, 200], [4, 300]], { color: DARK, width: 3.4 }) + series(G, [[24, 0], [24, 20], [14, 80], [8, 150], [5, 220], [4, 300]], { color: DARK, width: 3.4, dash: '9 6' })
    + T(G.X(16) - 9, G.Y(52), 'A', { size: 22, w: 800, anchor: 'end' }) + T(G.X(20) + 9, G.Y(48), 'B', { size: 22, w: 800, anchor: 'start' }) + txt(436, 18, '수온(℃)', { size: 17, anchor: 'end' }) + txt(4, 18, '깊이(m)', { size: 17, anchor: 'start' }));
};
const d2Month = () => {
  const Ts = [11, 10, 11, 14, 18, 21, 24, 26, 23, 19, 16, 13], mld = [60, 60, 45, 20, 12, 10, 10, 12, 25, 40, 50, 60];
  const tone = t => { const k = Math.max(0, Math.min(1, (Math.round(t / 2) * 2 - 4) / 22)); const mix = (a, b) => Math.round(a + (b - a) * k); return `rgb(${mix(240, 22)},${mix(247, 45)},${mix(252, 92)})`; };
  const x0 = 56, y0 = 34, cw = 27, rh = 18;
  let g = '';
  for (let m = 0; m < 12; m++) { for (let r = 0; r < 10; r++) { const d = r * 20 + 10, t = d <= mld[m] ? Ts[m] : 4 + (Ts[m] - 4) * ((200 - d) / (200 - mld[m])) ** 2.4; g += `<rect x="${x0 + m * cw}" y="${y0 + r * rh}" width="${cw + 0.4}" height="${rh + 0.4}" fill="${tone(r === 9 ? 4 : t)}"/>`; } g += txt(x0 + m * cw + cw / 2, y0 - 8, m + 1, { size: 17 }); }
  g += rect(x0, y0, cw * 12, rh * 10, 'none', INK, 1.6) + [0, 50, 100, 150, 200].map(d => line(x0 - 5, y0 + d * 0.9, x0, y0 + d * 0.9, { width: 1.4 }) + txt(x0 - 8, y0 + d * 0.9 + 6, d, { size: 17, anchor: 'end' })).join('');
  g += txt(x0 + cw * 12 + 6, y0 - 8, '(월)', { size: 17, anchor: 'start' }) + txt(4, 244, '깊이(m)', { size: 17, anchor: 'start' });
  for (let i = 0; i < 11; i++) g += `<rect x="412" y="${48 + (10 - i) * 13}" width="20" height="13.4" fill="${tone(4 + i * 2.2)}"/>`;
  g += rect(412, 48, 20, 143, 'none', INK, 1) + txt(437, 62, '높다', { size: 17, anchor: 'start' }) + txt(437, 189, '낮다', { size: 17, anchor: 'start' }) + txt(422, 216, '수온', { size: 17, w: 800 }) + txt(474, 244, '진할수록 높음', { size: 17, anchor: 'end' });
  return svg(480, 260, g);
};
const d2Sst = () => {
  const G = plot({ x: 52, y: 26, w: 368, h: 172, xr: [0, 62], yr: [0, 30], xt: [0, 20, 40, 60], yt: [0, 10, 20, 30], size: 17, fx: v => v + '°' });
  const s = v => v.map((t, i) => [i * 20, t]);
  return svg(440, 250, G.g + series(G, s([28, 26, 20, 9]), { color: DARK, marks: true }) + series(G, s([27, 23, 9, 3]), { color: DARK, marks: true, mark: 's', dash: '8 5' })
    + T(G.X(40) + 4, G.Y(20) - 10, 'X', { size: 21, w: 800, anchor: 'start' }) + T(G.X(40) - 6, G.Y(9) + 22, 'Y', { size: 21, w: 800, anchor: 'end' }) + txt(4, 17, '표층 수온(℃)', { size: 16, anchor: 'start' }) + txt(420, 246, '위도', { size: 16, anchor: 'end' }));
};
const d2Yellow = () => {
  const t = [6, 5, 7, 10, 14, 19, 23, 25, 22, 18, 13, 9], s = [32.3, 32.5, 32.4, 32.2, 32.0, 31.6, 31.0, 30.5, 30.8, 31.3, 31.8, 32.1];
  const G = plot({ x: 52, y: 74, w: 368, h: 220, xr: [0.5, 12.5], yr: [0, 30], yt: [0, 5, 10, 15, 20, 25, 30], size: 17 });
  const S = v => r1(G.Y((v - 30) * 10));
  let g = G.g + series(G, t.map((v, i) => [i + 1, v]), { color: WARM, marks: true });
  g += path(P(s.map((v, i) => [G.X(i + 1), S(v)])), { stroke: COLD, width: 2.8, dash: '8 5' }) + s.map((v, i) => rect(G.X(i + 1) - 4, S(v) - 4, 8, 8, '#fff', COLD, 2)).join('');
  g += t.map((v, i) => txt(G.X(i + 1), 316, i + 1, { size: 17 })).join('') + [30, 30.5, 31, 31.5, 32, 32.5, 33].map(v => txt(426, S(v) + 6, v.toFixed(1), { size: 17, anchor: 'start' })).join('') + line(420, 74, 420, 294, { width: 1.8 });
  g += line(80, 18, 118, 18, { stroke: WARM, width: 3 }) + dot(99, 18, 4, WARM) + txt(126, 24, '수온', { size: 17, w: 800, anchor: 'start' }) + line(270, 18, 308, 18, { stroke: COLD, width: 3, dash: '8 5' }) + rect(285, 14, 8, 8, '#fff', COLD, 2) + txt(316, 24, '염분', { size: 17, w: 800, anchor: 'start' });
  g += txt(4, 54, '수온(℃)', { size: 17, anchor: 'start' }) + txt(478, 54, '염분(psu)', { size: 17, anchor: 'end' }) + txt(478, 338, '(월)', { size: 17, anchor: 'end' });
  return svg(480, 340, g);
};
// ── 03
const front = (M, points, s, size) => points.map((p, i) => { const q = M.p(p[0], p[1]); return dot(q[0], q[1], 5.5) + T(q[0] + 16, q[1] + 6, s[i], { size, w: 800 }); }).join('');
const i3Points = () => {
  const M = map('mapEastSea', { w: 320, h: 340, lonW: 126.5, lonE: 138, latMid: 39 });
  return svg(320, 340, M.g + path(P(M.pts([[131.4, 41.4], [131.4, 36.2]])), { stroke: INK, width: 1.2, dash: '4 4' }) + front(M, [[131.4, 41.4], [131.4, 39.7], [131.4, 37.9], [131.4, 36.2]], ['A', 'B', 'C', 'D'], 19)
    + T(...M.p(127.9, 36.4), '우리나라', { size: 14 }));
};
// 북태평양 순환 문항: 모두 같은 색으로 그려 색으로 답이 드러나지 않게 한다.
const gyre = (w, h, win, names, size, extra = () => '') => {
  const M = map('mapPacific', { w, h, ...win });
  const at = { nec: [183, 12], kuro: [125.5, 27], npc: [186, 43], cal: [236, 32] };
  const off = { nec: [0, -16], kuro: [-20, -4], npc: [0, -16], cal: [-24, 2] };
  let g = M.g + Object.keys(GYRE).map(k => flow(M.pts(GYRE[k]), { color: DARK, width: 5, h: 15 })).join('');
  for (const [k, s] of Object.entries(names)) { const q = M.p(...at[k]); g += tag(q[0] + off[k][0], q[1] + off[k][1], s, { size }); }
  return svg(w, h, g + extra(M));
};
const GW = { lonW: 108, lonE: 252, latMid: 30 };
const q3Gyre = () => gyre(460, 280, GW, { kuro: '㉠', npc: '㉡', cal: '㉢', nec: '㉣' }, 18);
const korea = M => { const q = M.p(127.8, 36.5); return dot(q[0], q[1], 5, '#c92f27') + T(q[0] + 4, q[1] - 12, '우리나라', { size: 16 }); };
const n3Gyre = () => gyre(460, 280, GW, { cal: 'A', nec: 'B', kuro: 'C', npc: 'D' }, 19, M => { const q = M.p(127.8, 36.8); return dot(q[0], q[1], 5.5, '#c92f27') + T(q[0] - 2, q[1] - 14, '우리나라', { size: 17 }); });
const d3Gyre = () => gyre(460, 250, { lonW: 108, lonE: 252, latMid: 29 }, { nec: 'A', kuro: 'B', npc: 'C', cal: 'D' }, 19);
const e5Gyre = () => gyre(460, 200, { lonW: 106, lonE: 256, latMid: 28.5 }, { nec: 'A', kuro: 'B', npc: 'C', cal: 'D' }, 18);
const n3Wind = () => {
  const M = map('mapPacific', { w: 460, h: 300, lonW: 118, lonE: 252, latMid: 30 });
  let g = M.g + flow(M.pts(GYRE.nec), { color: DARK, width: 5, h: 15 });
  for (const lon of [150, 184, 218]) g += wind(...M.p(lon + 16, 24), ...M.p(lon - 6, 24), 16);
  g += tag(M.p(184, 6)[0], M.p(184, 6)[1], '㉠', { size: 19 }) + tag(M.p(184, 33)[0], M.p(184, 33)[1], '㉡', { size: 19 });
  g += rect(130, 8, 200, 34, '#fff', '#6b6150', 1.2, 5) + wind(142, 25, 180, 25, 12) + txt(186, 31, '바람', { size: 17, anchor: 'start' }) + flow([[240, 25], [262, 25]], { color: DARK, width: 4.5, h: 12 }) + txt(280, 31, '해류', { size: 17, anchor: 'start' });
  return svg(460, 300, g);
};
// 우리나라 주변 해류 문항
const kmap = (w, h, win, list, extra = '') => {
  const M = map('mapKorea', { w, h, ...win });
  const g = M.g + list.map(k => flow(M.pts(KOREA[k].filter(p => p[1] < M.latN - 0.4 && p[1] > M.latS + 0.4)), { color: DARK, width: 4.8, h: 14 })).join('');
  return { M, g };
};
const marks = (M, list, size) => list.map(([lon, lat, s]) => { const q = M.p(lon, lat); return tag(q[0], q[1], s, { size }); }).join('');
const n3Korea = () => {
  const { M, g } = kmap(420, 420, { lonW: 119, lonE: 141.6, latMid: 39 }, ['tsu', 'yel', 'ekw', 'lim', 'nk']);
  return svg(420, 420, g + marks(M, [[122.8, 35.2, 'A'], [131.4, 37.3, 'B'], [135.4, 36.2, 'C'], [128, 40.4, 'D'], [137.3, 43.2, 'E']], 19));
};
const n3Front = () => {
  const one = (x, lat, name) => {
    const M = map('mapEastSea', { x, y: 34, w: 204, h: 320, lonW: 126.8, lonE: 137.2, latMid: 39.5 });
    return M.g + path(P(M.pts([[128.8, lat - 0.3], [131, lat + 0.3], [133, lat - 0.1], [135.6, lat + 0.3]])), { stroke: '#fff', width: 11 }) + path(P(M.pts([[128.8, lat - 0.3], [131, lat + 0.3], [133, lat - 0.1], [135.6, lat + 0.3]])), { stroke: DARK, width: 6, dash: '3 8' })
      + txt(x + 102, 24, name, { size: 20, w: 800 });
  };
  return svg(420, 356, one(2, 40, '(가)') + one(214, 37.4, '(나)'));
};
const n3Warm = () => {
  const G = plot({ x: 56, y: 30, w: 384, h: 164, xr: [0, 50], yr: [15, 17.5], xt: [0, 10, 20, 30, 40, 50], yt: [15, 15.5, 16, 16.5, 17, 17.5], size: 17, fy: v => v.toFixed(1) });
  const v = [15.6, 15.75, 15.7, 16.0, 15.9, 16.2, 16.15, 16.5, 16.45, 16.8, 17.0];
  return svg(460, 250, G.g + series(G, v.map((t, i) => [i * 5, t]), { color: DARK, marks: true }) + txt(4, 19, '연평균 표층 수온(℃)', { size: 17, anchor: 'start' }) + txt(440, 244, '지난 햇수(년)', { size: 17, anchor: 'end' }));
};
const d3Drift = () => {
  const M = map('mapPacific', { w: 460, h: 250, lonW: 108, lonE: 252, latMid: 30 }), q = M.p(220, 12);
  return svg(460, 250, M.g + line(0, M.p(0, 30)[1], 460, M.p(0, 30)[1], { stroke: SOFT, width: 1, dash: '4 4' }) + T(8, M.p(0, 30)[1] - 6, '북위 30°', { size: 17, anchor: 'start' }) + dot(q[0], q[1], 7, '#c92f27') + T(q[0] + 20, q[1] + 7, 'P', { size: 23, w: 800 })
    + T(...M.p(116, 46), '아시아', { size: 17, anchor: 'start' }) + T(...M.p(250, 50), '북아메리카', { size: 17, anchor: 'end' }));
};
const d3Korea = () => {
  const { M, g } = kmap(440, 340, { lonW: 119, lonE: 143, latMid: 39 }, ['tsu', 'yel', 'ekw', 'lim', 'nk']);
  return svg(440, 340, g + marks(M, [[122.6, 35.4, 'A'], [131.6, 37.2, 'B'], [128, 40.3, 'C'], [137.6, 43.1, 'D']], 20));
};
const e6Korea = () => {
  const { M, g } = kmap(440, 290, { lonW: 118.5, lonE: 143.5, latMid: 38.6 }, ['tsu', 'yel', 'ekw', 'lim', 'nk']);
  return svg(440, 290, g + marks(M, [[131.9, 37.5, '㉠']], 21));
};
const d3Stations = () => {
  const M = map('mapEastSea', { w: 400, h: 300, lonW: 125.8, lonE: 140, latMid: 38.2 });
  return svg(400, 300, M.g + front(M, [[131.6, 36.2], [131.6, 38.3], [131.6, 40.4]], ['㉠', '㉡', '㉢'], 21) + T(...M.p(127.7, 36.2), '우리나라', { size: 18 }));
};
const d3City = () => {
  const p = [6, 7, 10, 14, 18, 21, 24, 25, 22, 18, 13, 8], q = [-2, 0, 5, 11, 16, 20, 22, 23, 19, 13, 6, 0];
  const G = plot({ x: 50, y: 62, w: 398, h: 222, xr: [0.5, 12.5], yr: [-5, 30], yt: [-5, 0, 5, 10, 15, 20, 25, 30], size: 17, fy: v => String(v).replace('-', '−') });
  let g = G.g + series(G, p.map((v, i) => [i + 1, v]), { color: DARK, marks: true }) + series(G, q.map((v, i) => [i + 1, v]), { color: DARK, marks: true, mark: 's', dash: '8 5' });
  g += p.map((v, i) => txt(G.X(i + 1), 306, i + 1, { size: 17 })).join('') + line(140, 16, 180, 16, { width: 2.8 }) + dot(160, 16, 4.2) + txt(188, 22, 'P', { size: 19, w: 800, anchor: 'start' }) + line(280, 16, 320, 16, { width: 2.8, dash: '8 5' }) + rect(296, 12, 8, 8, '#fff', INK, 2) + txt(328, 22, 'Q', { size: 19, w: 800, anchor: 'start' });
  return svg(460, 330, g + txt(4, 46, '기온(℃)', { size: 17, anchor: 'start' }) + txt(448, 328, '(월)', { size: 17, anchor: 'end' }));
};
const steamDuck = () => {
  const a = put.fit('steamDuck', 0, 0, 420, 310), d = a.at('duck'), s = a.at('ship');
  return svg(420, 310, a.g + T(s[0], s[1] - 26, '화물선', { size: 16 }) + T(d[0], Math.min(304, d[1] + 52), '장난감 오리', { size: 16 }));
};
// ── 평가
const e1Ground = () => {
  const a = put.fit('e1Ground', 0, 4, 440, 292), at = k => a.at(k);
  const s = at('soak'), g = at('groundwater'), r = at('river');
  return svg(440, 300, a.g + arrow(s[0], s[1] - 34, s[0], s[1] + 22, { color: COLD, width: 4, h: 13 }) + tag(s[0] + 30, s[1] - 14, 'A', { size: 19 }) + tag(g[0], g[1] + 4, 'B', { size: 19 }) + tag(r[0], r[1] - 26, 'C', { size: 19 }));
};
const e2Graph = () => {
  const G = plot({ x: 74, y: 56, w: 326, h: 318, xr: [0, 20], yr: [0, 600], xt: [0, 5, 10, 15, 20], yt: [0, 80, 200, 400, 600], xTop: true, yDown: true, size: 18 });
  return svg(440, 400, G.g + series(G, [[18, 0], [18, 80], [5, 400], [5, 600]], { color: DARK, width: 3.8 }) + txt(436, 18, '수온(℃)', { size: 18, anchor: 'end' }) + txt(4, 18, '깊이(m)', { size: 18, anchor: 'start' }));
};
const e3Iso = () => {
  const one = (x, vals, name) => {
    const M = map('mapKorea', { x, y: 30, w: 234, h: 230, lonW: 120, lonE: 134.5, latMid: 37 });
    const segs = [[[[121.2, 40.2], [122.5, 40]], [[129.8, 40], [132, 40.6], [134, 40.8]]], [[[120.6, 37.9], [122.5, 37.6]], [[122.9, 37.6], [125.9, 37.9]], [[129.6, 37.6], [131.5, 38.4], [134, 38.6]]], [[[120.6, 35.2], [123, 35], [126, 35.4]], [[129.7, 35.6], [131.5, 36.2], [134, 36.5]]], [[[122.2, 32.8], [125, 33], [128, 32.6], [129.3, 33]]]];
    let g = M.g + txt(x + 117, 22, name, { size: 19, w: 800 });
    segs.forEach((list, i) => { for (const l of list) g += path(P(M.pts(l)), { stroke: DARK, width: 2.2 }); const q = [M.p(132, 40.6), M.p(131.6, 38.42), M.p(131.6, 36.22), M.p(125.2, 33)][i]; g += T(q[0], q[1] + 6, `${vals[i]}℃`, { size: 17 }); });
    return g;
  };
  return svg(480, 262, one(2, [2, 6, 10, 14], '(가)') + one(244, [22, 24, 26, 28], '(나)'));
};
const e4TS = () => {
  const G = plot({ x: 56, y: 30, w: 368, h: 172, xr: [0, 30], yr: [31, 35], xt: [0, 6, 12, 18, 24, 30], yt: [31, 32, 33, 34, 35], size: 17 });
  const pt = ([s, x, y]) => dot(G.X(x), G.Y(y), 6) + T(G.X(x) + 17, G.Y(y) + 6, s, { size: 20, w: 800 });
  return svg(440, 250, G.g + [['P', 10, 34.0], ['A', 6, 33.0], ['B', 24, 34.6], ['C', 10, 34.6], ['D', 24, 32.8], ['E', 6, 34.6]].map(pt).join('') + txt(4, 19, '염분(psu)', { size: 17, anchor: 'start' }) + txt(424, 246, '수온(℃)', { size: 17, anchor: 'end' }));
};
const e7Heat = () => {
  const G = plot({ x: 40, y: 34, w: 386, h: 130, xr: [0, 90], yr: [40, 330], size: 19 });
  const ab = [[0, 310], [10, 303], [20, 285], [30, 260], [38, 232], [50, 180], [60, 135], [75, 85], [90, 60]], em = [[0, 258], [10, 257], [20, 252], [30, 243], [38, 232], [50, 214], [60, 197], [75, 176], [90, 168]];
  const area = (a, b, fill) => `<path d="${P([...a.map(p => [G.X(p[0]), G.Y(p[1])]), ...b.slice().reverse().map(p => [G.X(p[0]), G.Y(p[1])])], true)}" fill="${fill}"/>`;
  let g = G.g + area(ab.slice(0, 5), em.slice(0, 5), '#f4c48a') + area(ab.slice(4), em.slice(4), '#b9cdec') + series(G, ab, { color: DARK }) + series(G, em, { color: DARK, dash: '8 5' });
  g += T(G.X(9), G.Y(272), '㉠', { size: 21 }) + T(G.X(68), G.Y(150), '㉡', { size: 21 });
  g += line(120, 14, 154, 14, { width: 2.8 }) + txt(160, 21, '흡수 에너지', { size: 19, anchor: 'start' }) + line(288, 14, 322, 14, { width: 2.8, dash: '8 5' }) + txt(328, 21, '방출 에너지', { size: 19, anchor: 'start' });
  g += [[0, '0°', 'start'], [38, '38°', 'middle'], [90, '90°', 'end']].map(([v, s, an]) => txt(G.X(v), 188, s, { size: 19, anchor: an })).join('') + txt(G.X(64), 188, '위도', { size: 19 }) + txt(4, 24, '에너지', { size: 19, anchor: 'start' });
  return svg(440, 200, g);
};
const t1Typhoon = () => {
  const G = plot({ x: 62, y: 62, w: 396, h: 234, xr: [0, 30], yr: [0, 200], xt: [0, 5, 10, 15, 20, 25, 30], yt: [0, 20, 50, 100, 150, 200], xTop: true, yDown: true, size: 16 });
  const d = [0, 20, 50, 100, 150, 200], s = v => v.map((t, i) => [t, d[i]]);
  return svg(480, 320, G.g + series(G, s([25, 24.5, 14, 9, 5, 3.5]), { color: DARK, marks: true }) + series(G, s([21, 21, 20, 9, 5, 3.5]), { color: DARK, marks: true, mark: 's', dash: '8 5' })
    + line(150, 14, 190, 14, { width: 2.8 }) + dot(170, 14, 4.2) + txt(196, 20, '태풍 전', { size: 16, w: 800, anchor: 'start' }) + line(290, 14, 330, 14, { width: 2.8, dash: '8 5' }) + rect(306, 10, 8, 8, '#fff', INK, 2) + txt(336, 20, '태풍 다음 날', { size: 16, w: 800, anchor: 'start' })
    + txt(462, 40, '수온(℃)', { size: 16, anchor: 'end' }) + txt(4, 18, '깊이(m)', { size: 16, anchor: 'start' }));
};
const t2Buoys = () => {
  const M = map('mapPacific', { w: 480, h: 288, lonW: 108, lonE: 252, latMid: 30 });
  let g = M.g;
  for (const lat of [0, 20, 40, 60]) { const y = M.p(0, lat)[1]; if (y > 280 || y < 8) continue; g += line(0, y, 480, y, { stroke: '#56636b', width: 0.9, dash: '3 4' }) + T(4, y - 4, lat ? `북위 ${lat}°` : '적도', { size: 17, anchor: 'start' }); }
  for (const [lon, s] of [[150, '동경 150°'], [180, '180°'], [210, '서경 150°']]) { const x = M.p(lon, 0)[0]; g += line(x, 0, x, 288, { stroke: '#56636b', width: 0.9, dash: '3 4' }) + T(x, 18, s, { size: 17 }); }
  for (const [lon, lat, s] of [[220, 12, 'X'], [175, 42, 'Y'], [128, 28, 'Z']]) { const q = M.p(lon, lat); g += dot(q[0], q[1], 7, '#c92f27') + T(q[0] + 18, q[1] + 7, s, { size: 22, w: 800 }); }
  return svg(480, 288, g);
};
const t3Trend = () => {
  const G = plot({ x: 56, y: 34, w: 404, h: 204, xr: [0, 21], yr: [21.5, 24], xt: [1, 5, 10, 15, 20], yt: [21.5, 22, 22.5, 23, 23.5, 24], size: 16, fy: v => v.toFixed(1) });
  const v = [22.0, 22.3, 22.1, 22.4, 22.2, 22.6, 22.5, 22.4, 22.8, 22.6, 22.7, 23.0, 22.8, 22.9, 23.1, 22.9, 23.2, 23.3, 23.1, 23.4];
  return svg(480, 290, G.g + series(G, v.map((t, i) => [i + 1, t]), { color: DARK, marks: true }) + txt(4, 22, '9월 표층 수온(℃)', { size: 16, anchor: 'start' }) + txt(460, 284, '관측한 해(1~20년째)', { size: 16, anchor: 'end' }));
};

export const FIGQ = { i1Foot, q1Pie, q1Use, n1Pie, n1Ground, n1Rain, n1Source, d1Tree, d1Use, d1Island, d1Land, d1Well, i2Tank, q2Layer, n2Sst, n2Layer, n2Season, n2Exp, n2Lat, d2Two, d2Month, d2Sst, d2Yellow, i3Points, q3Gyre, n3Wind, n3Gyre, n3Korea, n3Front, n3Warm, d3Gyre, d3Drift, d3Korea, d3Stations, d3City, steamDuck, e1Ground, e2Graph, e3Iso, e4TS, e5Gyre, e6Korea, e7Heat, t1Typhoon, t2Buoys, t3Trend };
