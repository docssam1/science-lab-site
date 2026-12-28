// 중3-1 2단원 유형·내신·실력·평가 문항 그림. 문항의 답이 드러나는 말은 넣지 않는다.
import { C, svg, txt, put, INK, SOFT, WARM, COLD, SUN, r1, T, TS, TE, P, path, line, rect, circle, dot, lead, head, arrow, band, smoothPts, curve, plot, pts, map, clip, front, oval, spiral } from './m31-u02.fig-kit.js';
import { atmosphere, curveSat, dayGraph, latGraph, cyclone, climate } from './m31-u02.fig-shared.js';
import { massMap, cellStrip } from './m31-u02.fig-c.js';

const img = (name, x, y, w, h) => put.fit(name, x, y, w, h).g;
const frame = (x, y, w, h, fill = '#fbfaf6') => rect(x, y, w, h, fill, '#c9bda2', 1.4, 8);

// ── 01 대기권과 복사 평형
const q1Curve = () => atmosphere({ letters: true, w: 360, h: 320, size: 16 });
const n1Roof = () => {
  const p = put.fit('n1-roof', 40, 66, 320, 142), r = p.at('roof'), l = p.at('roofL'), rr = p.at('roofR');
  return svg(400, 210, p.g + arrow(34, 14, l[0] + 24, l[1] + 4, { color: SUN, width: 9, h: 18 }) + arrow(r[0] - 4, r[1] - 2, r[0] + 30, 12, { color: '#b98200', width: 3.6, h: 13 })
    + arrow(rr[0] - 14, rr[1] + 4, rr[0] + 52, 26, { color: WARM, width: 6, h: 15 }) + T(78, 20, '800 J', { size: 19 }) + T(r[0] + 56, 30, '200 J', { size: 19 }) + T(rr[0] + 54, 60, '?', { size: 26, w: 800 }));
};
const n1Scenes = () => {
  const names = ['scene-meteor', 'scene-rain', 'scene-aurora', 'scene-ozone'], lab = ['(가)', '(나)', '(다)', '(라)'];
  return svg(480, 150, names.map((n, i) => img(n, 3 + i * 120, 4, 114, 142) + T(19 + i * 120 + 4, 22, lab[i], { size: 18, w: 800 })).join('') + T(420, 96, '오존', { size: 18 }));
};
const n1Warm = () => {
  const G = plot({ x: 46, y: 30, w: 334, h: 154, xr: [0, 20], yr: [0, 40], xt: [0, 3, 6, 9, 12, 15, 20], yt: [], xlab: '시간(분)', ylab: '온도(℃)', size: 17 });
  const pts_ = pts(G, [[0, 8], [1.5, 14.5], [3, 20], [4.5, 24.5], [6, 28], [8, 31.2], [10, 33.2], [12, 34], [16, 34], [20, 34]]);
  return svg(400, 240, G.g + line(G.X(6), G.Y(0), G.X(6), G.Y(40), { stroke: SOFT, dash: '5 4' }) + line(G.X(12), G.Y(0), G.X(12), G.Y(40), { stroke: SOFT, dash: '5 4' })
    + path(P(smoothPts(pts_.slice(0, 8)).concat(pts_.slice(8))), { stroke: WARM, width: 3.6 })
    + T(G.X(3), G.Y(5), 'A', { w: 800, size: 20 }) + T(G.X(9), G.Y(5), 'B', { w: 800, size: 20 }) + T(G.X(16), G.Y(5), 'C', { w: 800, size: 20 }));
};
const sun = (x, y, r) => circle(x, y, r, '#f8c02c', '#c8850a', 2) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return line(x + c * (r + 5), y + s * (r + 5), x + c * (r + 12), y + s * (r + 12), { stroke: '#c8850a', width: 2.6 }); }).join('');
const ground = (x, y, w, h = 36) => rect(x, y, w, h, '#b9d69b', INK, 1.4) + rect(x, y + h * 0.55, w, h * 0.45, '#c59a68', 'none');
const n1Budget = () => svg(440, 250, rect(0, 66, 440, 148, '#e3f0fa') + ground(0, 214, 440) + sun(36, 36, 20)
  + band(80, 36, 152, 188, 38, '#ffd766') + band(164, 178, 200, 40, 20, '#ffeaa8') + band(182, 176, 224, 214, 28, '#ffd766', 'none') + band(344, 208, 344, 42, 30, '#f49c86')
  + TS(108, 24, '들어온 태양 복사 100', { size: 17 }) + T(238, 62, '반사 (가)', { size: 18 }) + TS(184, 240, '흡수 70', { size: 18 }) + TS(286, 26, '지구 복사 (나)', { size: 18 })
  + TS(6, 86, '대기', { size: 16, fill: SOFT }) + TS(6, 240, '지표', { size: 16 }));
const n1Green = () => svg(440, 280, rect(0, 92, 440, 70, '#cfe4f5', '#7aa8cc', 1.2) + ground(0, 236, 440, 40) + sun(38, 40, 22)
  + arrow(64, 62, 112, 234, { color: SUN, width: 8, h: 18 })
  + arrow(178, 234, 178, 26, { color: WARM, width: 2.6, h: 12, dash: '' })
  + arrow(238, 234, 238, 140, { color: WARM, width: 9, h: 18 })
  + arrow(318, 142, 318, 234, { color: WARM, width: 9, h: 18 })
  + arrow(388, 112, 388, 26, { color: WARM, width: 7, h: 16 })
  + T(108, 188, 'A', { size: 24, w: 800 }) + T(160, 62, 'B', { size: 24, w: 800 }) + T(216, 196, 'C', { size: 24, w: 800 }) + T(342, 196, 'D', { size: 24, w: 800 }) + T(414, 62, 'E', { size: 24, w: 800 })
  + TS(6, 112, '대기', { size: 18, fill: SOFT }) + TS(8, 264, '지표', { size: 18 }) + TE(430, 20, '', { size: 1 }) + TS(230, 20, '우주', { size: 17, fill: SOFT }));
const d1Curve = () => atmosphere({ letters: true, thick: true, w: 360, h: 320, size: 16, color: '#1f56ad' });
const d1Two = () => {
  const G = plot({ x: 48, y: 30, w: 372, h: 172, xr: [0, 14], yr: [15, 45], xt: [0, 2, 4, 6, 8, 10, 12, 14], yt: [15, 25, 35, 45], yg: [15, 20, 25, 30, 35, 40, 45], xlab: '시간(분)', ylab: '온도(℃)', size: 17 });
  const A = [[0, 20], [2, 29], [4, 35], [6, 39], [8, 41], [10, 42], [12, 42], [14, 42]], B = [[0, 20], [2, 25], [4, 28.5], [6, 31], [8, 32], [10, 32], [12, 32], [14, 32]];
  return svg(440, 260, G.g + curve(pts(G, A), { stroke: WARM, width: 3.6 }) + curve(pts(G, B), { stroke: COLD, width: 3.6, dash: '10 6' })
    + A.map(([a, b]) => dot(G.X(a), G.Y(b), 3.8, WARM)).join('') + B.map(([a, b]) => dot(G.X(a), G.Y(b), 3.8, COLD)).join('')
    + T(G.X(13), G.Y(42) - 12, 'A', { size: 21, w: 800 }) + T(G.X(13), G.Y(32) - 12, 'B', { size: 21, w: 800 }));
};
const d1Budget = () => svg(480, 290, rect(0, 80, 480, 82, '#cfe4f5', '#7aa8cc', 1.2) + ground(0, 242, 480, 44) + sun(32, 34, 18)
  + band(62, 40, 100, 240, 30, '#ffd766') + band(98, 76, 140, 22, 14, '#ffeaa8') + band(72, 82, 160, 122, 14, '#ffd766')
  + band(268, 242, 268, 138, 34, '#f49c86') + band(222, 242, 222, 24, 8, '#f49c86')
  + band(342, 164, 342, 240, 26, '#f49c86') + band(428, 90, 428, 24, 20, '#f49c86')
  + TS(58, 26, '태양 100', { size: 18 }) + TS(148, 34, '30', { size: 19 }) + TS(230, 46, '10', { size: 19 }) + TS(150, 134, '20', { size: 19 }) + T(56, 214, '50', { size: 19 })
  + T(302, 208, 'A', { size: 22, w: 800 }) + T(375, 208, '94', { size: 19 }) + T(456, 62, '60', { size: 19 })
  + TS(6, 100, '대기', { size: 17, fill: SOFT }) + TS(6, 268, '지표', { size: 17 }) + TE(474, 16, '우주', { size: 18, fill: SOFT }) + TE(204, 68, '', { size: 1 }));
const d1Season = () => {
  const G = plot({ x: 46, y: 28, w: 398, h: 140, xr: [0, 36], yr: [404, 424], xt: [], yt: [404, 408, 412, 416, 420, 424], xlab: '', ylab: 'CO₂(ppm)', size: 17 });
  const month = m => [-1.0, 0.2, 1.4, 2.4, 3.0, 2.4, 0.6, -1.4, -3.0, -2.8, -2.0, -1.4][m];
  const list = Array.from({ length: 37 }, (_, i) => [i, 410 + 2 * Math.floor(i / 12) + 2 * (i % 12) / 12 + month(i % 12)]);
  let g = G.g;
  for (let y = 0; y < 3; y++) {
    for (const m of [1, 4, 7, 10]) { const x = G.X(y * 12 + m - 1); g += line(x, G.Y(404), x, G.Y(404) + 4) + txt(x, G.Y(404) + 20, m, { size: 17, w: 600 }); }
    g += txt(G.X(y * 12 + 5.5), 214, `${y + 1}년째`, { size: 17 });
    if (y) g += line(G.X(y * 12), G.Y(424), G.X(y * 12), 220, { stroke: '#6b6150', width: 1.4 });
  }
  g += curve(pts(G, list), { stroke: '#1f3a5f', width: 3 }) + TE(452, 190, '월', { size: 17 });
  return svg(460, 240, g);
};
const d1Arrows = () => {
  const data = [[60, 30], [50, 50], [30, 60], [50, 0], [0, 50]], at = [[0, 30], [101, 30], [202, 30], [50, 112], [151, 112]];
  let g = line(40, 16, 68, 16, { stroke: SUN, width: 7 }) + txt(74, 22, '흡수', { size: 17, anchor: 'start' }) + line(172, 16, 200, 16, { stroke: WARM, width: 4, dash: '7 3' }) + txt(206, 22, '방출', { size: 17, anchor: 'start' });
  data.forEach(([a, b], i) => {
    const [x, y] = at[i], cx = x + 49, cy = y + 28;
    g += frame(x + 1, y, 96, 78) + rect(cx - 12, cy - 14, 24, 28, '#b9b3a6', INK, 1.6, 3);
    if (a) g += arrow(cx - 13 - a * 0.56, cy, cx - 13, cy, { color: SUN, width: 7, h: 10 });
    if (b) g += arrow(cx + 13, cy, cx + 13 + b * 0.56, cy, { color: WARM, width: 4, h: 10 });
    g += txt(cx, y + 69, 'ABCDE'[i], { size: 20, w: 800 });
  });
  return svg(300, 192, g);
};

// ── 02 대기 대순환
const i2Buoy = () => {
  const m = map('mapPacific', { w: 440, h: 240, lonW: 112, lonE: 252, latMid: 30, fade: 0.3 });
  let g = m.g;
  for (const la of [0, 15, 30, 45]) { const [, y] = m.p(112, la); g += line(0, y, 440, y, { stroke: '#5d6b78', width: 1.1, dash: '6 5' }) + TS(5, y - 4, la + '°', { size: 16 }); }
  const mv = (n, lon0, lon1, lat) => { const a = m.p(lon0, lat), b = m.p(lon1, lat); return dot(a[0], a[1], 7, INK) + circle(b[0], b[1], 7, '#fff', INK, 2.6) + T(a[0], a[1] - 13, n, { size: 20, w: 800 }); };
  g += mv('P', 220, 196, 15) + mv('Q', 170, 195, 45);
  return svg(440, 240, g);
};
const q2Cells = () => {
  let g = line(40, 200, 430, 200, { stroke: '#8a6b3f', width: 4 }) + cellStrip(40, 430, 56, 188, { width: 3 });
  [['㉠', '0°'], ['㉡', '30°'], ['㉢', '60°'], ['㉣', '90°']].forEach(([a], i) => { const x = 40 + 130 * i; g += line(x, 196, x, 212, { width: 2 }) + T(x, 236, a, { size: 22, w: 800 }); });
  ['A', 'B', 'C'].forEach((n, i) => { g += T(105 + 130 * i, 130, n, { size: 26, w: 800 }); });
  g += TS(8, 254, '적도', { size: 19 }) + TE(452, 254, '북극', { size: 19 });
  return svg(460, 260, g);
};
const q2Surplus = () => svg(440, 250, latGraph({ fill: ['㉠', '㉡'], ticks: [0, 30, 38, 60, 90] }));
const n2Sun = () => {
  const panel = (x, name, deg) => {
    const yg = 188, a = deg * Math.PI / 180, W = 70, len = W / Math.sin(a), x0 = x + 112 - len / 2;
    let g = frame(x, 6, 214, 208) + ground(x + 1, yg, 212, 24);
    const dx = -Math.cos(a), dy = -Math.sin(a), L = 128;
    g += path(P([[x0, yg], [x0 + len, yg], [x0 + len + dx * L, yg + dy * L], [x0 + dx * L, yg + dy * L]], true), { fill: '#fff0b8', stroke: 'none' });
    for (let i = 0; i < 4; i++) { const ex = x0 + len * (i + 0.5) / 4; g += arrow(ex + dx * L, yg + dy * L, ex, yg - 2, { color: '#b86a00', width: 3, h: 11 }); }
    g += line(x0, yg, x0 + len, yg, { stroke: '#e8701a', width: 8 }) + TS(x + 10, 32, name, { w: 800, size: 20 });
    return g;
  };
  // 비스듬한 빛은 왼쪽 위에서 들어온다.
  return svg(440, 220, panel(3, '(가)', 90) + panel(223, '(나)', 38));
};
const n2Lat = () => svg(440, 240, latGraph({ h: 240, ticks: [0, 38, 60, 75, 90] }));
const globePlane = (x, y, w, h) => {
  let g = rect(x, y, w, h, '#eaf4fb', INK, 1.4);
  for (let i = 1; i < 3; i++) g += line(x, y + h * i / 3, x + w, y + h * i / 3, { stroke: '#6b6150', width: 1.4, dash: '7 5' });
  ['90°', '60°', '30°', '0°'].forEach((s, i) => { g += txt(x - 6, y + h * i / 3 + 6, s, { size: 17, anchor: 'end' }); });
  return g;
};
const wind = (cx, cy, dir, L = 62, o = {}) => { const v = { SW: [-1, 1], NE: [1, -1], SE: [1, 1] }[dir], d = L / 2.83; return arrow(cx - v[0] * d, cy - v[1] * d, cx + v[0] * d, cy + v[1] * d, { width: 4.2, h: 14, color: '#243f66', ...o }); };
const n2Winds = () => {
  let g = globePlane(48, 36, 300, 282) + txt(198, 24, '북', { size: 19, w: 800 }) + arrow(226, 30, 226, 6, { width: 2, h: 9 });
  const at = [['ㄷ', 'SW', 198, 83], ['ㄴ', 'NE', 118, 177], ['ㄹ', 'SE', 272, 177], ['ㄱ', 'SW', 118, 271], ['ㅁ', 'NE', 272, 271]];
  for (const [n, d, x, y] of at) g += wind(x, y, d, 88) + T(x - 46, y - 14, n, { size: 21, w: 800 });
  return svg(360, 330, g);
};
const cellsBase = (w, h, marks, x0 = 40) => {
  const x1 = w - 30, yg = h - 46, step = (x1 - x0) / 3;
  let g = line(x0, yg, x1, yg, { stroke: '#8a6b3f', width: 4 });
  marks.forEach((s, i) => { const x = x0 + step * i; g += line(x, yg - 4, x, yg + 10, { width: 2 }) + T(x, yg + 34, s, { size: 20, w: 800 }); });
  return { g, x0, x1, yg };
};
const n2Cross = () => {
  const B = cellsBase(460, 190, ['A', 'B', 'C', 'D']);
  return svg(460, 190, B.g + cellStrip(B.x0, B.x1, 20, B.yg - 12, { width: 3 }));
};
const n2Float = () => {
  const m = map('mapPacific', { w: 440, h: 220, lonW: 112, lonE: 248, latMid: 24, fade: 0.3 });
  let g = m.g;
  for (const la of [0, 15, 30, 45]) { const [, y] = m.p(112, la); if (y < 218) g += line(0, y, 440, y, { stroke: '#5d6b78', width: 1.1, dash: '6 5' }) + TS(5, y - 4, la + '°', { size: 17 }); }
  const k = m.p(185, 15);
  g += dot(k[0], k[1], 8) + T(k[0], k[1] - 14, 'K', { size: 22, w: 800 }) + T(398, 210, '동쪽 →', { size: 17 }) + T(70, 210, '← 서쪽', { size: 17 });
  return svg(440, 220, g);
};
const n2Dust = () => {
  const m = map('mapPacific', { w: 460, h: 230, lonW: 105, lonE: 145, latMid: 39, fade: 0.25 });
  const d = [[105, 44], [111, 42.5], [118, 39.5], [123, 37.8], [128, 36.8]].map(a => m.p(...a));
  let g = m.g;
  [10, 14, 19, 22, 25].forEach((r, i) => { g += `<ellipse cx="${d[i][0]}" cy="${d[i][1]}" rx="${r * 2.6}" ry="${r}" fill="#d9a63a" opacity=".55"/>`; });
  for (let i = 0; i < 60; i++) { const t = (i % 30) / 30, k = Math.floor(t * 4), a = d[k], b = d[k + 1], u = t * 4 - k; g += circle(a[0] + (b[0] - a[0]) * u + ((i * 37) % 31) - 15, a[1] + (b[1] - a[1]) * u + ((i * 53) % 23) - 11, 1.8, '#9a6a14'); }
  const s = m.p(107.5, 46), k = m.p(127.8, 36.3), j = m.p(137.5, 36);
  g += T(s[0], Math.max(s[1], 20), '사막', { size: 20, w: 800 }) + dot(k[0], k[1], 6, WARM) + T(k[0] + 4, k[1] + 34, '우리나라', { size: 18 });
  return svg(460, 230, g);
};
const d2Lat = () => {
  const s = latGraph({ h: 240, ticks: [0, 30, 60, 90] });
  return svg(440, 240, s + T(74, 154, '(가)', { size: 20, w: 800 }) + T(366, 176, '(나)', { size: 20, w: 800 }));
};
const d2Winds = () => {
  let g = globePlane(54, 16, 292, 228);
  g += arrow(120, 156, 176, 104, { width: 5, h: 16, color: '#243f66' }) + arrow(300, 30, 250, 82, { width: 5, h: 16, color: '#243f66' }) + T(108, 140, 'A', { size: 22, w: 800 }) + T(314, 56, 'B', { size: 22, w: 800 });
  return svg(360, 260, g);
};
const d2Ship = () => {
  const m = map('mapAtlantic', { w: 460, h: 220, lonW: -95, lonE: 15, latMid: 30, fade: 0.3 });
  let g = m.g;
  for (const la of [15, 45]) { const [, y] = m.p(-95, la); g += line(0, y, 460, y, { stroke: '#5d6b78', width: 1.1, dash: '6 5' }) + TS(5, y - 4, la + '°', { size: 17 }); }
  const go = [[-12, 27], [-30, 18], [-52, 18], [-66, 21]].map(a => m.p(...a)), back = [[-72, 37], [-52, 43], [-30, 46], [-12, 45]].map(a => m.p(...a));
  const draw = q => { const s = smoothPts(q), n = s.length, a = Math.atan2(s[n - 1][1] - s[n - 3][1], s[n - 1][0] - s[n - 3][0]); return path(P(s), { stroke: '#7a2a20', width: 3.6, dash: '9 6' }) + head(s[n - 1][0] + 6 * Math.cos(a), s[n - 1][1] + 6 * Math.sin(a), a, 15, '#7a2a20'); };
  const g1 = m.p(-38, 23), b1 = m.p(-40, 37);
  g += draw(go) + draw(back) + T(g1[0], g1[1], '갈 때', { size: 19, w: 800 }) + T(b1[0], b1[1], '올 때', { size: 19, w: 800 });
  const am = m.p(-84, 28), eu = m.p(2, 35);
  g += T(am[0] - 6, am[1] - 16, '아메리카', { size: 17 }) + T(Math.min(eu[0], 420), eu[1] - 30, '유럽', { size: 17 });
  return svg(460, 220, g);
};
const d2Cross = () => {
  const B = cellsBase(460, 200, ['0°', '30°', '60°', '90°']);
  let g = frame(8, 8, 444, B.yg - 2, '#eef6fc') + B.g;
  g += T(B.x0 + (B.x1 - B.x0) / 3, B.yg - 16, 'X', { size: 24, w: 800 }) + T(B.x0 + (B.x1 - B.x0) * 2 / 3, B.yg - 16, 'Y', { size: 24, w: 800 }) + dot(B.x0 + (B.x1 - B.x0) / 3, B.yg, 6) + dot(B.x0 + (B.x1 - B.x0) * 2 / 3, B.yg, 6);
  return svg(460, 200, g);
};
const d2Choice = () => {
  const list = { A: ['NE', 'NE', 'SW'], B: ['SW', 'SW', 'SW'], C: ['SW', 'NE', 'NE'], D: ['SW', 'NE', 'SW'], E: ['NE', 'SW', 'NE'] };
  let g = '';
  Object.entries(list).forEach(([n, ds], i) => {
    const x = 30 + i * 90;
    g += rect(x, 24, 82, 120, '#fbfaf6', '#6b6150', 1.4) + txt(x + 41, 18, n, { size: 20, w: 800 });
    ds.forEach((d, k) => { if (k) g += line(x, 24 + 40 * k, x + 82, 24 + 40 * k, { stroke: '#8a7d62', dash: '5 4', width: 1.2 }); g += wind(x + 41, 44 + 40 * k, d, 46, { width: 3.6, h: 11 }); });
  });
  ['90°', '60°', '30°', '0°'].forEach((s, k) => { g += txt(30, 24 + 40 * k + 6 - (k === 3 ? 2 : 0), s, { size: 18, anchor: 'end' }); });
  return svg(480, 150, g);
};

// ── 03 구름과 강수
const q3Curve = () => svg(440, 280, curveSat({ points: [[25, 12.8, 'P', 14, 16], [30, 17.3, 'Q', 4, 26]], yfine: true }));
const n3Points = () => svg(440, 280, curveSat({ points: [[20, 9.4, 'A', 0, 24], [20, 17.3, 'B', -12, -8], [10, 6.8, 'C', 6, 24], [30, 9.4, 'D', 0, 24], [30, 23.1, 'E', 8, 24]], yfine: true }));
const n3XYZ = () => svg(440, 280, curveSat({ points: [[20, 17.3, 'X', -14, -8], [25, 12.8, 'Y', 0, 26], [30, 9.4, 'Z', 0, 26]], yfine: true }));
const n3Day = () => {
  const g = dayGraph({ T: [18, 16, 15, 20, 25, 30, 25, 20, 18], H: [84, 94, 100, 74, 55, 42, 55, 74, 84], dew: 15, names: ['', '', ''], plain: true });
  const x = 40, y = 54, W = 356, hh = 124;
  const Yt = v => y + hh - v / 30 * hh, Yh = v => y + hh - v / 100 * hh, X = v => x + v / 24 * W;
  return svg(440, 240, g + T(X(7.6), Yh(94) - 3, 'A', { size: 20, w: 800 }) + T(X(15), Yt(30) - 7, 'B', { size: 20, w: 800 }) + T(X(22.5), Yt(15) + 22, 'C', { size: 20, w: 800 })
    + line(120, 14, 146, 14, { dash: '10 6', width: 3.2 }) + txt(152, 20, 'A', { size: 17, anchor: 'start' }) + line(196, 14, 222, 14, { width: 3.2 }) + txt(228, 20, 'B', { size: 17, anchor: 'start' }) + line(272, 14, 298, 14, { dash: '2 6', width: 3.2 }) + txt(304, 20, 'C', { size: 17, anchor: 'start' }));
};
const n3Lift = () => {
  const names = ['lift-heat', 'lift-slope', 'lift-front', 'lift-down'];
  let g = '';
  names.forEach((n, i) => {
    const p = put.fit(n, 2 + i * 120, 4, 116, 140), x = 2 + i * 120;
    g += p.g + T(x + 58, 164, 'ABCD'[i], { size: 20, w: 800 });
    const o = { width: 5, h: 15, color: '#243f66' };
    if (i === 0) g += arrow(x + 58, 112, x + 58, 40, o);
    if (i === 1) g += arrow(x + 16, 90, x + 74, 34, o);
    if (i === 2) g += arrow(x + 62, 112, x + 36, 40, o);
    if (i === 3) g += arrow(x + 58, 30, x + 58, 104, o);
  });
  return svg(480, 170, g);
};
const cloudShape = (x, y, w, h) => path(`M${x + w * .12} ${y + h}C${x - w * .06} ${y + h} ${x - w * .03} ${y + h * .66} ${x + w * .15} ${y + h * .65}C${x + w * .02} ${y + h * .36} ${x + w * .24} ${y + h * .22} ${x + w * .34} ${y + h * .3}C${x + w * .34} ${y - h * .03} ${x + w * .72} ${y - h * .06} ${x + w * .72} ${y + h * .25}C${x + w * .95} ${y + h * .18} ${x + w * 1.04} ${y + h * .55} ${x + w * .88} ${y + h * .65}C${x + w * 1.06} ${y + h * .72} ${x + w * 1.02} ${y + h} ${x + w * .86} ${y + h}Z`, { fill: '#eef2f6', stroke: '#67788c', width: 1.6 });
const drop = (x, y, r) => circle(x, y, r, '#78b7ea', '#1f5f96', 1.2);
const ice = (x, y, s = 16) => img('ice-hex', x - s / 2, y - s / 2, s, s);
const n3Clouds = () => {
  let g = frame(4, 4, 228, 232, '#dcecf8') + frame(238, 4, 218, 232, '#dcecf8') + cloudShape(52, 20, 174, 190) + cloudShape(286, 92, 162, 106);
  for (const [y, s] of [[48, '−30 ℃'], [118, '−10 ℃'], [190, '0 ℃']]) g += line(50, y, 228, y, { stroke: COLD, width: 1.4, dash: '6 4' }) + TS(6, y + 6, s, { size: 17 });
  for (const [x, y] of [[132, 64], [164, 56], [150, 84], [184, 80], [122, 90]]) g += ice(x, y);
  g += ice(142, 150, 22) + ice(176, 164, 18) + [[92, 148, 4], [110, 168, 5], [196, 140, 4], [160, 132, 4], [120, 132, 4], [200, 170, 5], [86, 178, 4]].map(a => drop(...a)).join('');
  g += [[320, 132, 5], [348, 122, 9], [382, 130, 4], [414, 148, 7], [316, 166, 10], [350, 172, 4], [376, 160, 12], [408, 180, 5], [346, 148, 3], [396, 112, 4]].map(a => drop(...a)).join('');
  g += TS(246, 92, '20 ℃', { size: 17 }).replace('20 ℃', '5 ℃') + TS(246, 208, '20 ℃', { size: 17 }) + line(286, 88, 450, 88, { stroke: WARM, dash: '6 4' }) + line(286, 204, 450, 204, { stroke: WARM, dash: '6 4' });
  g += T(36, 26, '(가)', { size: 19, w: 800 }) + T(266, 26, '(나)', { size: 19, w: 800 });
  return svg(460, 240, g);
};
const d3ABC = () => svg(440, 280, curveSat({ points: [[10, 9.4, 'A', -10, -10], [25, 9.4, 'B', 0, 26], [15, 6.8, 'C', 6, 24]], yfine: true }));
const d3Two = () => {
  const panel = (x, name, temp, H) => {
    const x0 = x + 34, y = 72, W = 164, h = 118, X = v => r1(x0 + v / 24 * W), Yt = v => r1(y + h - v / 30 * h), Yh = v => r1(y + h - v / 100 * h);
    let g = rect(x0, y, W, h, '#fff');
    for (const v of [0, 6, 12, 18, 24]) g += line(X(v), y, X(v), y + h, { stroke: '#ded7c6', width: 1 }) + txt(X(v), y + h + 18, v, { size: 18 });
    for (let i = 0; i <= 5; i++) g += line(x0, Yt(i * 6), x0 + W, Yt(i * 6), { stroke: '#ded7c6', width: 1 }) + txt(x0 - 4, Yt(i * 6) + 5, i * 6, { size: 18, anchor: 'end' }) + txt(x0 + W + 4, Yh(i * 20) + 5, i * 20, { size: 18, anchor: 'start' });
    g += rect(x0, y, W, h, 'none', INK, 1.4);
    g += curve(temp.map((v, i) => [X(i * 3), Yt(v)]), { stroke: WARM, width: 3.2 }) + curve(H.map((v, i) => [X(i * 3), Yh(v)]), { stroke: COLD, width: 3.2, dash: '8 5' });
    g += txt(x0 + W / 2, 48, name, { size: 19, w: 800 }) + txt(x0 - 4, 64, '℃', { size: 18, anchor: 'end' }) + txt(x0 + W + 4, 64, '%', { size: 18, anchor: 'start' }) + txt(x0 + W / 2, y + h + 37, '시각(시)', { size: 18 });
    return g;
  };
  return svg(480, 230, panel(0, '(가)', [14, 12, 11, 16, 22, 25, 22, 17, 15], [80, 88, 92, 66, 48, 40, 48, 64, 75]) + panel(240, '(나)', [16, 16, 16, 17, 18, 18, 18, 17, 17], [94, 95, 96, 93, 90, 89, 90, 92, 93])
    + line(150, 10, 176, 10, { stroke: WARM, width: 3.2 }) + txt(182, 16, '기온', { size: 18, anchor: 'start' }) + line(262, 10, 288, 10, { stroke: COLD, width: 3.2, dash: '8 5' }) + txt(294, 16, '상대 습도', { size: 18, anchor: 'start' }));
};
const d3Parcel = () => svg(400, 300, rect(0, 0, 400, 270, '#eaf4fb') + ground(0, 262, 400, 36) + cloudShape(206, 14, 176, 70)
  + line(40, 84, 390, 84, { stroke: COLD, dash: '7 5', width: 1.8 })
  + circle(80, 228, 24, '#f6b27a', '#35507a', 2) + circle(170, 164, 34, '#f8cda6', '#35507a', 2) + circle(268, 84, 46, 'rgba(255,255,255,.65)', '#35507a', 2)
  + arrow(102, 210, 138, 186, { width: 3, h: 12 }) + arrow(202, 140, 228, 120, { width: 3, h: 12 })
  + T(80, 236, 'A', { size: 22, w: 800 }) + T(170, 172, 'B', { size: 22, w: 800 }) + T(268, 92, 'C', { size: 22, w: 800 }));
const d3Drops = () => {
  let g = rect(0, 0, 420, 250, '#dcecf8') + cloudShape(6, 8, 408, 232);
  const small = (cx, cy) => [[-30, 30], [8, 46], [34, 22], [-14, 62]].map(([a, b]) => drop(cx + a, cy + b, 6)).join('');
  g += drop(84, 78, 12) + small(84, 78) + drop(206, 102, 19) + [[-30, 40], [30, 40]].map(([a, b]) => drop(206 + a, 102 + b, 6)).join('') + drop(330, 140, 27) + drop(310, 190, 6);
  g += arrow(84, 96, 84, 116, { width: 2.6, h: 10 }) + arrow(206, 126, 206, 156, { width: 2.6, h: 10 }) + arrow(330, 172, 330, 204, { width: 2.6, h: 10 }) + arrow(120, 76, 168, 90, { width: 2.6, h: 10 }) + arrow(244, 108, 292, 124, { width: 2.6, h: 10 });
  g += T(210, 46, '구름 속 10 ℃', { size: 19 });
  return svg(420, 250, g);
};
const x5Cloud = () => {
  const c = put.fit('cloud-cb', 92, 8, 200, 250);
  let g = rect(0, 0, 320, 300, '#eaf4fb') + ground(0, 266, 320, 34) + c.g;
  for (const [y, s] of [[40, '−30 ℃'], [134, '−10 ℃'], [204, '4 ℃']]) g += line(76, y, 200, y, { stroke: COLD, width: 1.6, dash: '6 4' }) + TS(8, y + 6, s, { size: 19, w: 800 });
  return svg(320, 300, g);
};

// ── 04 기압과 날씨
const q4Front = () => {
  const p = put.fit('front-warm', 30, 2, 380, 214), c = p.at('cold'), w = p.at('warm'), f = p.at('front'), s = p.at('surface');
  return svg(440, 220, p.g + T(c[0] + 6, c[1] + 6, '찬 공기', { size: 18 }) + T(w[0], w[1] - 20, '따뜻한 공기', { size: 18 }) + lead(f[0] - 40, f[1] - 40, f[0], f[1] - 2) + T(f[0] - 46, f[1] - 46, '(가)', { size: 20, w: 800 })
    + arrow(f[0] + 8, f[1] - 14, f[0] + 62, f[1] - 14, { width: 3.4, h: 13 }));
};
const q4Cyclone = () => cyclone({ names: ['X', 'Y', 'Z'], order: 'WME' }).replace('viewBox="0 0 480 290"', 'viewBox="0 0 480 290"');
const n4Cup = () => svg(320, 220, img('n4-cup', 4, 4, 312, 212));
const n4Mercury = () => {
  const k = 34, base = 244;
  let g = '';
  ['mercury-a', 'mercury-b', 'mercury-c'].forEach((n, i) => {
    const p = put(n, 56 + i * 134, base, k), top = p.at('top'), sur = p.at('surface'), x = Math.max(top[0], sur[0]) + 20;
    g += p.g + line(top[0], top[1], x + 8, top[1], { dash: '4 3', width: 1.2 }) + line(sur[0], sur[1], x + 8, sur[1], { dash: '4 3', width: 1.2 })
      + arrow(x, (top[1] + sur[1]) / 2, x, top[1], { width: 1.8, h: 9 }) + arrow(x, (top[1] + sur[1]) / 2, x, sur[1], { width: 1.8, h: 9 }) + T(x + 14, (top[1] + sur[1]) / 2 + 6, ['h₁', 'h₂', 'h₃'][i], { size: 20 });
  });
  return svg(420, 260, g);
};
const n4Coast = () => {
  const p = put.fit('coast-day', 2, 2, 456, 196), sea = p.at('sea'), land = p.at('land');
  return svg(460, 200, p.g + T(sea[0], sea[1] + 26, '바다', { size: 22 }) + T(land[0], land[1] + 30, '육지', { size: 22 }));
};
const n4Asia = () => {
  const m = map('mapPacific', { w: 420, h: 220, lonW: 106, lonE: 166, latMid: 37, fade: 0.25 });
  const a = m.p(108, 43), b = m.p(148, 29);
  const mark = (q, s) => circle(q[0], q[1], 17, '#fff', INK, 2.4) + txt(q[0], q[1] + 7, s, { size: 21, w: 800 });
  return svg(420, 220, m.g + mark(a, 'A') + mark(b, 'B'));
};
const n4Symbols = () => {
  const types = ['cold', 'warm', 'stat', 'occl', 'iso'];
  return svg(300, 88, types.map((t, i) => { const x = 1 + i * 60; return rect(x, 2, 56, 84, '#fbfaf6', '#c9bda2', 1.2, 7) + front([[x + 4, 36], [x + 52, 36]], t, -1, { r: 9, step: 20, width: 4 }) + txt(x + 28, 74, 'ㄱㄴㄷㄹㅁ'[i], { size: 20, w: 800 }); }).join(''));
};
const n4Cold = () => {
  const p = put.fit('front-cold', 16, 2, 388, 224), c = p.at('cold'), w = p.at('warm'), f = p.at('front');
  return svg(420, 230, p.g + T(c[0], c[1] + 4, '찬 공기', { size: 22 }) + T(w[0] + 14, w[1], '따뜻한 공기', { size: 22 }) + arrow(f[0] + 10, f[1] - 16, f[0] + 68, f[1] - 16, { width: 3.4, h: 13 }));
};
const n4Spiral = () => {
  // 화면에서 turn > 0은 각이 늘어나는 쪽(시계 방향)으로 감긴다.
  const dirs = [{ turn: 1, inward: false }, { turn: -1, inward: true }, { turn: 1, inward: true }, { turn: -1, inward: false }, { turn: 0, inward: true }];
  return svg(480, 130, dirs.map((o, i) => { const cx = 48 + i * 96; return circle(cx, 52, 46, '#fbfaf6', '#c9bda2') + spiral(cx, 52, 17, 43, { ...o, n: 4, width: 2.8, h: 10, phase: -45 }) + txt(cx, 60, 'L', { size: 22, w: 800, fill: WARM }) + txt(cx, 123, 'ABCDE'[i], { size: 20, w: 800 }); }).join(''));
};
const n4Cyclone = () => cyclone({ names: ['(가)', '(나)', '(다)'], order: 'WEM' });
const lab = (x, y, s) => T(x, y + 5, s, { size: 22, w: 600 });
const n4Gap = () => {
  const l = (x, top, bot) => path(P(smoothPts([[x - 12, top], [x + 4, 100], [x + 6, 150], [x - 4, 210], [x - 16, bot]])), { stroke: '#40382b', width: 2 });
  let g = rect(2, 2, 416, 276, '#f6f3ea', '#6b6150', 1.4, 8) + oval(66, 140, 36, 52) + l(122, 26, 262) + l(143, 26, 262) + l(164, 26, 262) + l(246, 26, 262) + oval(340, 140, 56, 72);
  g += T(66, 142, 'H', { size: 32, w: 800, fill: COLD }) + T(340, 142, 'L', { size: 32, w: 800, fill: WARM }) + T(66, 166, '1024', { size: 22 }) + T(340, 166, '996', { size: 22 });
  g += lab(66, 88, '1020') + lab(112, 30, '1016') + lab(140, 52, '1012') + lab(164, 30, '1008') + lab(240, 30, '1004') + lab(340, 68, '1000');
  g += dot(146, 222, 6) + T(146, 248, 'P', { size: 24, w: 800 }) + dot(268, 222, 6) + T(268, 248, 'Q', { size: 24, w: 800 });
  return svg(420, 280, g);
};
const n4Map = () => {
  const m = map('mapKoreaWide', { w: 400, h: 273, lonW: 110, lonE: 150, latMid: 38.5, fade: 0.55 });
  let g = m.g;
  g += oval(112, 82, 30, 25) + oval(114, 88, 62, 52, 10) + oval(118, 98, 104, 84, 12) + oval(318, 204, 42, 34) + oval(318, 206, 78, 62, -8);
  g += front([[112, 84], [90, 126], [66, 162], [32, 190]], 'cold', -1, { r: 7, step: 24 }) + front([[112, 84], [146, 110], [180, 130], [214, 162]], 'warm', -1, { r: 7, step: 24 });
  g += T(112, 80, 'L', { size: 27, w: 800, fill: WARM }) + T(318, 202, 'H', { size: 27, w: 800, fill: COLD }) + T(112, 62, '1004', { size: 22 }) + T(318, 176, '1024', { size: 22 });
  g += T(200, 52, '1012', { size: 22, w: 600 }) + T(372, 256, '1020', { size: 22, w: 600 });
  const city = (x, y, s, dx = 0, dy = 26) => dot(x, y, 6) + T(x + dx, y + dy, s, { size: 22, w: 800 });
  g += city(126, 92, '(가)', 24, 4) + city(190, 128, '(나)', 6, 26) + city(78, 160, '(다)', 24, 14) + city(48, 130, '(라)', 0, -12) + city(322, 218, '(마)', 0, 26);
  return svg(400, 273, g);
};
const d4Pressure = () => {
  const G = plot({ x: 56, y: 30, w: 340, h: 170, xr: [0, 3000], yr: [650, 1050], xt: [0, 500, 1000, 1500, 2000, 2500, 3000], yt: [650, 750, 850, 950, 1050], yg: [650, 700, 750, 800, 850, 900, 950, 1000, 1050], xlab: '높이(m)', ylab: '기압(hPa)', size: 19 });
  const d = [[0, 1013], [500, 955], [1000, 899], [1500, 846], [2000, 795], [2500, 747], [3000, 701]];
  return svg(420, 260, G.g + curve(pts(G, d), { stroke: '#1f3a5f', width: 3.6 }) + d.map(([a, b]) => dot(G.X(a), G.Y(b), 4.4, '#1f3a5f')).join(''));
};
const d4Temp = () => {
  const G = plot({ x: 46, y: 36, w: 374, h: 152, xr: [0, 24], yr: [15, 35], xt: [0, 4, 8, 12, 14, 16, 20, 24], yt: [15, 20, 25, 30, 35], xlab: '시각(시)', ylab: '기온(℃)', size: 19 });
  const land = [[0, 20], [4, 18], [8, 23], [12, 29], [14, 31], [16, 30], [20, 25], [24, 20]], sea = [[0, 23], [4, 22.5], [8, 23], [12, 24], [14, 24.5], [16, 24.5], [20, 24], [24, 23]];
  return svg(440, 250, G.g + curve(pts(G, land), { stroke: WARM, width: 3.4 }) + curve(pts(G, sea), { stroke: COLD, width: 3.4, dash: '10 6' })
    + line(218, 18, 248, 18, { stroke: WARM, width: 3.4 }) + txt(254, 24, '육지', { size: 19, anchor: 'start' }) + line(322, 18, 352, 18, { stroke: COLD, width: 3.4, dash: '10 6' }) + txt(358, 24, '바다', { size: 19, anchor: 'start' }));
};
const d4Front = () => {
  const one = (n, x, name, warm) => {
    const p = put.fit(n, x, 24, 236, 160), c = p.at('cold'), w = p.at('warm'), f = p.at('front');
    return p.g + T(x + (warm ? 184 : 44), c[1] + 6, '찬 공기', { size: 17 }) + T(x + (warm ? 56 : 188), w[1] - (warm ? 30 : 0), '따뜻한 공기', { size: 17 }) + arrow(x + 90, 196, x + 150, 196, { width: 3.4, h: 13 }) + txt(x + 118, 18, name, { size: 20, w: 800 });
  };
  return svg(480, 210, one('front-warm', 2, '(가)', true) + one('front-cold', 242, '(나)', false));
};
const d4Blank = () => {
  const one = (cx, H) => oval(cx, 95, 82, 82) + oval(cx, 95, 46, 46) + T(cx, 106, H ? 'H' : 'L', { size: 32, w: 800, fill: H ? COLD : WARM });
  return svg(440, 190, one(112, true) + one(328, false));
};
const isoLine = (q, o = {}) => path(P(smoothPts(q)), { stroke: '#40382b', width: 1.6, ...o });
const d4Season = () => {
  const panel = (x, name, body) => {
    const m = map('mapKoreaWide', { x, y: 26, w: 232, h: 200, lonW: 112, lonE: 142, latMid: 38.5, fade: 0.55 });
    return m.g + clip(x, 26, 232, 200, body) + txt(x + 116, 19, name, { size: 19, w: 800 });
  };
  const winter = () => {
    let g = oval(20, 112, 40, 58);
    [62, 75, 88, 101, 114, 127, 140, 153].forEach(x => { g += isoLine([[x - 4, 20], [x + 8, 80], [x + 6, 150], [x - 10, 232]]); });
    g += oval(196, 100, 26, 30);
    g += T(24, 108, 'H', { size: 26, w: 800, fill: COLD }) + T(26, 130, '1040', { size: 18 }) + T(196, 102, 'L', { size: 26, w: 800, fill: WARM }) + T(196, 122, '1000', { size: 18 });
    g += lab(70, 46, '1032') + lab(108, 190, '1020') + lab(148, 46, '1008');
    return g;
  };
  const summer = () => {
    const x = 240;
    let g = oval(x + 190, 186, 36, 28) + oval(x + 190, 188, 92, 72) + oval(x + 30, 52, 34, 28) + oval(x + 34, 54, 76, 62);
    g += T(x + 190, 184, 'H', { size: 26, w: 800, fill: COLD }) + T(x + 190, 206, '1018', { size: 18 }) + T(x + 30, 52, 'L', { size: 26, w: 800, fill: WARM }) + T(x + 30, 73, '1000', { size: 18 });
    g += lab(x + 112, 58, '1008') + lab(x + 108, 160, '1012');
    return g;
  };
  return svg(480, 230, panel(2, '(가)', winter()) + panel(242, '(나)', clip(242, 26, 232, 200, summer())));
};
const d4Two = () => {
  const panel = (x, name, lon, lat) => {
    const m = map('mapKoreaWide', { x, y: 26, w: 232, h: 200, lonW: 112, lonE: 144, latMid: 38.5, fade: 0.55 });
    const L = m.p(lon, lat), k = m.p(127.6, 36.6), [cx, cy] = L;
    let b = oval(cx, cy, 26, 22) + oval(cx + 2, cy + 8, 58, 50) + oval(cx + 2, cy + 16, 94, 82);
    b += front([L, [cx - 20, cy + 36], [cx - 48, cy + 66], [cx - 82, cy + 86]], 'cold', -1, { r: 6, step: 20 }) + front([L, [cx + 30, cy + 22], [cx + 58, cy + 42], [cx + 80, cy + 70]], 'warm', -1, { r: 6, step: 20 });
    b += T(cx, cy + 6, 'L', { size: 24, w: 800, fill: WARM });
    return m.g + clip(x, 26, 232, 200, b) + T(k[0], k[1] + 9, '★', { size: 26, fill: '#243184' }) + txt(x + 116, 19, name, { size: 19, w: 800 });
  };
  return svg(480, 230, panel(2, '첫날', 117, 41) + panel(242, '다음 날', 137, 42));
};
const i5Three = () => {
  const W = 156, mk = x => map('mapKoreaWide', { x, y: 24, w: W, h: 150, lonW: 113, lonE: 142, latMid: 38.3, fade: 0.5 });
  const fronts = m => { const L = m.p(122, 41); return front([L, m.p(123.5, 37), m.p(121, 33), m.p(116, 30.5)], 'cold', -1, { r: 4.5, step: 15, width: 2.2 }) + front([L, m.p(128, 39), m.p(133, 36.5), m.p(137, 33)], 'warm', -1, { r: 4.5, step: 15, width: 2.2 }); };
  const a = mk(2), b = mk(162), c = mk(322);
  const blob = (m, lon, lat, rx, ry, rot, fill, op = 1) => { const [x, y] = m.p(lon, lat); return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${fill}" opacity="${op}"/>`; };
  const L = a.p(122, 41);
  let ga = a.g + clip(2, 24, W, 150, oval(L[0], L[1], 15, 12) + oval(L[0] + 2, L[1] + 6, 36, 30) + oval(L[0] + 4, L[1] + 12, 62, 54) + fronts(a) + T(L[0], L[1] + 5, 'L', { size: 19, w: 800, fill: WARM }) + T(a.p(140, 30)[0], a.p(140, 30)[1], 'H', { size: 19, w: 800, fill: COLD }) + oval(a.p(140, 30)[0], a.p(140, 30)[1] - 5, 26, 22));
  let cloud = rect(162, 24, W, 150, '#1c2228') .replace('/>', ' opacity=".62"/>');
  cloud += blob(b, 121.5, 42.5, 30, 20, -10, '#fff', .9) + blob(b, 124.5, 39, 17, 22, 0, '#fff', .85) + blob(b, 122.5, 35.5, 9, 24, 24, '#fff', .95) + blob(b, 118.5, 31.8, 9, 24, 55, '#fff', .9) + blob(b, 130, 39.5, 34, 18, 25, '#fff', .75) + blob(b, 135, 36.5, 30, 17, 35, '#fff', .6) + blob(b, 138, 39, 26, 12, 30, '#eee', .4);
  let gb = b.g + clip(162, 24, W, 150, `<g style="filter:blur(2.4px)">${cloud}</g>`);
  const rain = blob(c, 122.6, 36, 7, 30, 22, '#8fd0f4') + blob(c, 122.6, 36, 5, 22, 22, '#2e86d1') + blob(c, 122.7, 36, 3, 13, 22, '#122a6b') + blob(c, 118.5, 31.8, 6, 17, 55, '#2e86d1') + blob(c, 131, 38.8, 34, 14, 28, '#a9ddf8') + blob(c, 128, 40.5, 16, 8, 20, '#8fd0f4');
  let gc = c.g + clip(322, 24, W, 150, `<g style="filter:blur(1.2px)">${rain}</g>`);
  const i = c.p(132.5, 38), ii = c.p(122.7, 36), iii = c.p(137, 30.5);
  const mark = (q, s, dx, dy) => lead(q[0] + dx, q[1] + dy - 6, q[0], q[1]) + T(q[0] + dx, q[1] + dy, s, { size: 19, w: 800 });
  gc += mark(i, '㉠', 4, 34) + mark(ii, '㉡', -26, 30) + T(iii[0], iii[1], '㉢', { size: 19, w: 800 }) + dot(iii[0], iii[1] + 9, 3);
  ga += txt(2 + W / 2, 17, '일기도', { size: 17, w: 800 });
  gb += txt(162 + W / 2, 17, '위성 영상', { size: 17, w: 800 });
  gc += txt(322 + W / 2, 17, '레이더 영상', { size: 17, w: 800 });
  const legend = txt(348, 192, '약', { size: 18, anchor: 'end' }) + ['#a9ddf8', '#2e86d1', '#122a6b'].map((f, k) => rect(354 + k * 30, 180, 30, 12, f, INK, 1)).join('') + txt(450, 192, '강', { size: 18, anchor: 'start' });
  // 결과를 적는 세 칸(교사용에만 예시 답을 빨간 글씨로)
  const teach = typeof location !== 'undefined' && /mode=teacher/.test(location.search);
  const model = [['서쪽에 저기압과 전선,', '남동쪽에 고기압'], ['저기압 중심과 전선을', '따라 구름이 많다'], ['전선 부근에 비,', '㉡에서 가장 세다']];
  const table = [['일기도', '고기압·저기압·전선'], ['위성 영상', '구름이 있는 곳'], ['레이더 영상', '비가 오는 곳과 세기']].map(([name, what], i) => {
    const x = 2 + 160 * i;
    return rect(x, 200, W, 24, '#e6ecdc', '#6b6150', 1.2) + txt(x + W / 2, 217, name, { size: 15, w: 800 })
      + rect(x, 224, W, 68, '#fff', '#6b6150', 1.2) + txt(x + W / 2, 240, what, { size: 12.5, w: 600, fill: SOFT })
      + (teach ? model[i].map((t, k) => txt(x + W / 2, 263 + 18 * k, t, { size: 14, w: 700, fill: '#c92f27' })).join('') : '');
  }).join('');
  return svg(590, 294, `<g transform="translate(55 0)">${ga + gb + gc + legend + table}</g>`);
};

// ── 융합·평가·도전
const steamKeeling = () => {
  const G = plot({ x: 52, y: 28, w: 366, h: 150, xr: [1960, 2020], yr: [300, 430], xt: [1960, 1970, 1980, 1990, 2000, 2010, 2020], yt: [300, 340, 380, 420], xlab: '연도', ylab: 'CO₂(ppm)', size: 16 });
  const base = smoothPts([[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414]], 60);
  const at = y => { let i = 1; while (i < base.length - 1 && base[i][0] < y) i++; const a = base[i - 1], b = base[i]; return a[1] + (b[1] - a[1]) * (y - a[0]) / ((b[0] - a[0]) || 1); };
  const q = Array.from({ length: 481 }, (_, i) => { const y = 1960 + i / 8; return [G.X(y), G.Y(at(y) + 3 * Math.sin(2 * Math.PI * (y % 1)))]; });
  return svg(440, 230, G.g + path(P(q), { stroke: '#1f3a5f', width: 1.8 }) + TS(70, 52, '마우나로아', { size: 18 }));
};
const e1Layers = () => {
  const G = plot({ x: 56, y: 26, w: 250, h: 270, xr: [-100, 40], yr: [0, 100], xt: [-100, -60, -20, 20], yt: [0, 20, 40, 60, 80, 100], xg: [-100, -80, -60, -40, -20, 0, 20, 40], xlab: '기온(℃)', ylab: '높이(km)', size: 16 });
  const ATM = [[15, 0], [-56, 11], [-56, 20], [-45, 32], [-2, 47], [-2, 51], [-58, 70], [-86, 85], [-80, 90], [-50, 100]];
  let g = G.g;
  for (const v of [11, 50, 80]) g += line(G.X(-100), G.Y(v), G.X(40), G.Y(v), { stroke: '#4a4336', width: 1.6, dash: '3 4' });
  g += path(P(pts(G, ATM)), { stroke: '#4a2f7a', width: 3.8 });
  ['A', 'B', 'C', 'D'].forEach((s, i) => { g += T(G.X(26), G.Y([5.5, 31, 65, 92][i]) + 7, s, { size: 21, w: 800 }); });
  return svg(360, 338, g);
};
const e2Bands = () => {
  const cx = 70, cy = 270, R = 236, at = (lat, r = R) => [cx + r * Math.cos(lat * Math.PI / 180), cy - r * Math.sin(lat * Math.PI / 180)];
  let g = `<path d="M${cx} ${cy - R}A${R} ${R} 0 0 1 ${cx + R} ${cy}L${cx} ${cy}Z" fill="#d5ecf3" stroke="${INK}" stroke-width="2"/>`;
  for (const la of [30, 60]) { const q = at(la); g += line(cx, q[1], q[0], q[1], { width: 1.8, dash: '7 5' }) + TS(q[0] + 8, q[1], la + '°', { size: 19 }); }
  g += TS(cx + R + 4, cy + 6, '0°', { size: 19 }) + T(cx, cy - R - 10, '북극', { size: 19 }) + T(cx + 40, cy - 214, '(가)', { size: 21, w: 800 }) + T(cx + 80, cy - 152, '(나)', { size: 21, w: 800 }) + T(cx + 112, cy - 52, '(다)', { size: 21, w: 800 }) + T(cx + 40, cy + 24, '적도', { size: 18 });
  return svg(360, 300, g);
};
const e3Point = () => {
  const s = curveSat({ w: 440, h: 304, points: [[15, 9.6, 'P', -16, -8]], yfine: true });
  return svg(440, 304, s + T(40 + 15 / 32 * 384 + 34, 30 + (304 - 86) * (1 - 9.6 / 32) + 18, '9.6', { size: 17 }));
};
const e3Temp = () => {
  const G = plot({ x: 46, y: 28, w: 374, h: 148, xr: [0, 24], yr: [0, 30], xt: [0, 3, 6, 9, 12, 14, 18, 21, 24], yt: [0, 10, 20, 30], yg: [0, 5, 10, 15, 20, 25, 30], xlab: '시각(시)', ylab: '기온(℃)', size: 17 });
  const d = [[0, 12], [3, 10], [6, 9], [9, 16], [12, 22], [14, 25], [18, 19], [21, 15], [24, 13]];
  let g = G.g + curve(pts(G, d), { stroke: WARM, width: 3.4 });
  [['A', 3, 10, -16], ['B', 9, 16, -12], ['C', 14, 25, -10], ['D', 18, 19, -12], ['E', 21, 15, -12]].forEach(([n, a, b, dy]) => { g += dot(G.X(a), G.Y(b), 5.5) + T(G.X(a) + 2, G.Y(b) + dy, n, { size: 20, w: 800 }); });
  return svg(440, 230, g);
};
const e4Night = () => {
  const p = put.fit('coast-night', 2, 2, 456, 196), sea = p.at('sea'), land = p.at('land');
  return svg(460, 200, p.g + T(sea[0], sea[1] + 26, '바다', { size: 22 }) + T(land[0], land[1] + 30, '육지', { size: 22 }));
};
const e4Mass = () => massMap({ labels: ['(가)', '(나)', '(다)', '(라)'], colors: false });
const e4Cyclone = () => cyclone({ point: [416, 166, 'P'] });
const x1ABC = () => svg(440, 280, curveSat({ points: [[25, 17.3, 'A', -12, -10], [25, 9.4, 'B', 0, 26], [10, 9.4, 'C', -12, -10]], yfine: true }));
const x2Room = () => {
  const p = put.fit('x2-room', 2, 40, 356, 178);
  return svg(360, 220, p.g + T(62, 24, '방 40 m³', { size: 18 }) + T(184, 24, '20 ℃', { size: 18 }) + T(290, 14, '처음 상대 습도', { size: 17 }) + T(290, 36, '40 %', { size: 18 }));
};
const x3Planet = () => {
  const x = 56, y = 40, w = 370, h = 350, t1 = 0.42, t2 = 0.64, X = v => r1(x + v * w), Y = v => r1(y + h - v * h);
  const rise = (end, top) => Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [X(end * u), Y(0.14 + (top - 0.14) * (1 - Math.pow(1 - u, 2)))]; }).concat([[X(1), Y(top)]]);
  let g = rect(x, y, w, h, '#fff') + line(x, y, x, y + h, { width: 2 }) + line(x, y + h, x + w, y + h, { width: 2 }) + arrow(x, y + h, x, y - 8, { width: 2 }) + arrow(x, y + h, x + w + 14, y + h, { width: 2 });
  g += line(X(t1), Y(0.45), X(t1), y + h, { dash: '5 4', width: 1.4 }) + line(X(t2), Y(0.74), X(t2), y + h, { dash: '5 4', width: 1.4 });
  g += path(P(rise(t1, 0.45)), { stroke: COLD, width: 3.8 }) + path(P(rise(t2, 0.74)), { stroke: WARM, width: 3.8, dash: '12 6' });
  g += T(X(0.92), Y(0.45) - 14, 'X', { size: 24, w: 800 }) + T(X(0.92), Y(0.74) - 14, 'Y', { size: 24, w: 800 });
  g += txt(X(t1), y + h + 28, 't₁', { size: 22, w: 800 }) + txt(X(t2), y + h + 28, 't₂', { size: 22, w: 800 }) + txt(x + w + 14, y + h + 56, '시간', { size: 20, anchor: 'end' }) + txt(6, 20, '지표 온도', { size: 20, anchor: 'start' }) + txt(x - 8, y + 16, '높음', { size: 19, anchor: 'end' });
  return svg(460, 460, g);
};
const x4Mercury = () => {
  const p = put.fit('mercury-long', 40, 2, 240, 316);
  return svg(320, 320, p.g);
};

export const FIGQ = { n1Roof, n2Float, q1Curve, n1Scenes, n1Warm, n1Budget, n1Green, d1Curve, d1Two, d1Budget, d1Season, d1Arrows, i2Buoy, q2Cells, q2Surplus, n2Sun, n2Lat, n2Winds, n2Cross, n2Dust, d2Lat, d2Winds, d2Ship, d2Cross, d2Choice, q3Curve, n3Points, n3XYZ, n3Day, n3Lift, n3Clouds, d3ABC, d3Two, d3Parcel, d3Drops, q4Front, q4Cyclone, n4Cup, n4Mercury, n4Coast, n4Asia, n4Symbols, n4Cold, n4Spiral, n4Cyclone, n4Gap, n4Map, d4Pressure, d4Temp, d4Front, d4Blank, d4Season, d4Two, i5Three, steamKeeling, e1Layers, e2Bands, e3Point, e3Temp, e4Night, e4Mass, e4Cyclone, x1ABC, x2Room, x3Planet, x4Mercury, x5Cloud };
