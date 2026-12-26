// 개념 쪽과 문항 쪽이 같이 쓰는 그래프·일기도 틀.
import { svg, txt, put, INK, SOFT, WARM, COLD, r1, T, TS, TE, P, path, line, rect, circle, dot, lead, head, arrow, smoothPts, curve, plot, pts, front, oval } from './m31-u02.fig-kit.js';

// 높이-기온 그래프(표준 대기). names면 층 이름·오존층·소품, letters면 A~D.
export const ATM = [[15, 0], [-56, 11], [-56, 20], [-45, 32], [-2, 47], [-2, 51], [-58, 70], [-86, 85], [-80, 90], [-50, 100]];
export const atmosphere = ({ names = false, letters = false, color = '#c92f27', thick = false, w = 400, h = 380, size = 17 } = {}) => {
  const G = plot({ x: 44, y: 30, w: w - 56 - (thick ? 34 : 0), h: h - 96, xr: [-100, 40], yr: [0, 100], xt: [-100, -80, -60, -40, -20, 0, 20, 40], yt: [0, 20, 40, 60, 80, 100], yg: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], xlab: '기온(℃)', ylab: '높이(km)', size });
  let g = G.g;
  if (names) g += rect(G.X(-100), G.Y(30), G.X(40) - G.X(-100), G.Y(20) - G.Y(30), '#cfe6c4', 'none');
  for (const v of [11, 50, 80]) g += line(G.X(-100), G.Y(v), G.X(40), G.Y(v), { stroke: '#4a4336', width: 1.6, dash: '8 5' });
  g += path(P(pts(G, ATM)), { stroke: color, width: 3.8 });
  const layer = [5.5, 33, 65, 92];
  if (names) {
    const img = (n, cx, cy, iw, ih) => put.fit(n, G.X(cx) - iw / 2, G.Y(cy) - ih / 2, iw, ih).g;
    g += img('cloud-cu', -77, 5, 62, 26) + img('plane', -28, 14, 54, 24) + img('balloon', -22, 27, 20, 48) + img('meteor', -28, 68, 52, 34) + img('aurora', -30, 94, 78, 34) + img('satellite', 22, 97, 56, 24)
      + TS(G.X(-99), G.Y(25) + 6, '오존층', { size: 16 });
    ['대류권', '성층권', '중간권', '열권'].forEach((s, i) => { g += TE(G.X(39), G.Y([6, 36, 65, 90][i]) + 5, s, { size: 18, w: 800 }); });
  }
  if (letters) ['A', 'B', 'C', 'D'].forEach((s, i) => { g += T(G.X(20), G.Y(layer[i]) + 7, s, { size: 21, w: 800 }); });
  if (thick) {
    const x = G.X(40) + 16;
    for (const [a, b] of [[0, 11], [11, 50], [50, 80], [80, 100]]) g += line(x, G.Y(a) - 3, x, G.Y(b) + 3, { width: 2, dash: '5 4' }) + line(x - 6, G.Y(a) - 3, x + 6, G.Y(a) - 3) + line(x - 6, G.Y(b) + 3, x + 6, G.Y(b) + 3);
  }
  return svg(w, h, g);
};

export const climate = () => {
  const x = 48, y = 42, w = 378, h = 164, X = i => x + 30 + i * 53, Yc = v => r1(y + h - (v - 300) / 120 * h), Yt = v => r1(y + h - (v + 0.2) / 1.4 * h);
  let g = rect(x, y, w, h, '#fff');
  for (const v of [300, 330, 360, 390, 420]) g += line(x, Yc(v), x + w, Yc(v), { stroke: '#e2dccd', width: 1 }) + txt(x - 6, Yc(v) + 5, v, { size: 15, w: 600, anchor: 'end' });
  for (const v of [-0.2, 0.2, 0.6, 1.0]) g += txt(x + w + 6, Yt(v) + 5, v < 0 ? '−0.2' : v.toFixed(1), { size: 15, w: 600, anchor: 'start' });
  [0.0, 0.0, 0.3, 0.5, 0.4, 0.7, 1.0].forEach((v, i) => { if (v) g += rect(X(i) - 13, Yt(v), 26, Yt(0) - Yt(v), '#f4b49a', '#a4452c', 1.2); else g += line(X(i) - 13, Yt(0), X(i) + 13, Yt(0), { stroke: '#a4452c', width: 3 }); g += txt(X(i), y + h + 20, 1960 + i * 10, { size: 15, w: 600 }); });
  const c = [317, 326, 339, 354, 370, 390, 414];
  g += path(P(c.map((v, i) => [X(i), Yc(v)])), { stroke: '#1f3a5f', width: 3.4 }) + c.map((v, i) => dot(X(i), Yc(v), 4.6, '#1f3a5f')).join('');
  g += line(x, y, x, y + h) + line(x + w, y, x + w, y + h) + line(x, y + h, x + w, y + h, { width: 1.8 });
  g += TS(2, 24, 'CO₂(ppm)', { size: 16 }) + TE(478, 24, '기온 편차(℃)', { size: 16 });
  g += line(118, 236, 148, 236, { stroke: '#1f3a5f', width: 3.4 }) + dot(133, 236, 4.6, '#1f3a5f') + txt(154, 242, '이산화 탄소', { size: 16, anchor: 'start' }) + rect(282, 228, 18, 16, '#f4b49a', '#a4452c') + txt(306, 242, '기온 편차', { size: 16, anchor: 'start' });
  return g;
};

// 위도별 흡수·방출
export const ABS = [[0, 300], [15, 290], [30, 260], [38, 235], [45, 215], [60, 160], [75, 110], [90, 75]];
export const OUT = [[0, 255], [15, 255], [30, 245], [38, 235], [45, 225], [60, 200], [75, 180], [90, 170]];
export const latGraph = ({ a = '흡수', b = '방출', fill = null, legend = true, ticks, color = ['#c92f27', '#1f3a5f'], w = 440, h = 250, size = 17 }) => {
  const G = plot({ x: 34, y: 34, w: w - 54, h: h - 86, xr: [0, 90], yr: [50, 320], xt: ticks, yt: [], xlab: '위도(°N)', ylab: '에너지(상대값)', fx: v => v + '°', size, grid: false });
  const A = smoothPts(pts(G, ABS)), O = smoothPts(pts(G, OUT));
  const mid = G.X(38);
  let g = G.g;
  if (fill) {
    const part = (lo, hi) => [...A.filter(p => p[0] >= lo && p[0] <= hi), ...O.filter(p => p[0] >= lo && p[0] <= hi).reverse()];
    const id = 'm32h';
    g += `<defs><pattern id="${id}1" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#d9776d" stroke-width="3.4"/></pattern><pattern id="${id}2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#7f98bd" stroke-width="3.4"/></pattern></defs>`;
    g += path(P(part(G.X(0), mid + 0.5), true), { fill: `url(#${id}1)`, stroke: 'none' }) + path(P(part(mid - 0.5, G.X(90)), true), { fill: `url(#${id}2)`, stroke: 'none' });
    g += T(G.X(9), G.Y(276) + 5, fill[0], { size: 18, w: 800 }) + T(G.X(76), G.Y(143) + 5, fill[1], { size: 18, w: 800 });
  }
  g += path(P(A), { stroke: color[0], width: 3.4 }) + path(P(O), { stroke: color[1], width: 3.4, dash: '10 6' });
  g += line(mid, G.Y(235), mid, G.Y(50), { width: 1, dash: '3 4' });
  if (legend) g += line(w - 190, 22, w - 158, 22, { stroke: color[0], width: 3.4 }) + txt(w - 152, 28, a, { size, anchor: 'start' }) + line(w - 92, 22, w - 60, 22, { stroke: color[1], width: 3.4, dash: '10 6' }) + txt(w - 54, 28, b, { size, anchor: 'start' });
  return g;
};

// 포화 수증기량 곡선. points = [[온도, 수증기량, 이름, dx, dy]]
export const SAT = [[0, 4.8], [5, 6.8], [10, 9.4], [15, 12.8], [20, 17.3], [25, 23.1], [30, 30.4]];
export const curveSat = ({ w = 440, h = 280, points = [], ex = false, size = 17, yfine = false }) => {
  const G = plot({ x: 40, y: 30, w: w - 56, h: h - 86, xr: [0, 32], yr: [0, 32], xt: [0, 5, 10, 15, 20, 25, 30], yt: [0, 4, 8, 12, 16, 20, 24, 28, 32], yg: yfine ? Array.from({ length: 33 }, (_, i) => i) : null, xlab: '기온(℃)', ylab: '수증기량(g/m³)', size });
  let g = G.g + curve(pts(G, SAT), { stroke: '#1f3a5f', width: 3.6 }) + SAT.map(([a, b]) => dot(G.X(a), G.Y(b), 3.2, '#1f3a5f')).join('');
  if (ex) {
    g += line(G.X(25), G.Y(12.8), G.X(15), G.Y(12.8), { stroke: WARM, width: 2, dash: '7 4' }) + arrow(G.X(19), G.Y(12.8), G.X(15.4), G.Y(12.8), { color: WARM, width: 2, h: 9 }) + line(G.X(15), G.Y(12.8), G.X(15), G.Y(0), { stroke: WARM, width: 2, dash: '7 4' })
      + dot(G.X(25), G.Y(12.8), 6, WARM) + TS(G.X(25) + 8, G.Y(12.8) + 6, 'P') + T(G.X(15) + 4, G.Y(3.2), '이슬점', { size: 17, fill: WARM })
      + T(G.X(13.5), G.Y(25), '포화(곡선 위의 점)', { size: 17 }) + lead(G.X(18), G.Y(23), G.X(24), G.Y(21.8)) + T(G.X(25.5), G.Y(5), '불포화(곡선 아래)', { size: 17 });
  }
  for (const [a, b, n, dx = 12, dy = -6] of points) g += dot(G.X(a), G.Y(b), 6, INK) + T(G.X(a) + dx, G.Y(b) + dy, n, { size: 19, w: 800 });
  return g;
};

// 하루 동안의 기온·습도·이슬점. 3시간 간격 9개 값
export const dayGraph = ({ w = 440, h = 240, T: temp, H, dew, names, size = 16, plain = false }) => {
  const x = 40, y = 54, W = w - 84, hh = h - 116, hours = [0, 3, 6, 9, 12, 15, 18, 21, 24];
  const X = v => r1(x + v / 24 * W), Yt = v => r1(y + hh - v / 30 * hh), Yh = v => r1(y + hh - v / 100 * hh);
  let g = rect(x, y, W, hh, '#fff');
  for (const v of hours) g += line(X(v), y, X(v), y + hh, { stroke: '#ded7c6', width: 1 }) + txt(X(v), y + hh + size + 4, v, { size, w: 600 });
  for (let i = 0; i <= 5; i++) g += line(x, Yt(i * 6), x + W, Yt(i * 6), { stroke: '#ded7c6', width: 1 }) + txt(x - 6, Yt(i * 6) + 5, i * 6, { size, w: 600, anchor: 'end' }) + txt(x + W + 6, Yh(i * 20) + 5, i * 20, { size, w: 600, anchor: 'start' });
  g += line(x, y, x, y + hh) + line(x + W, y, x + W, y + hh) + line(x, y + hh, x + W, y + hh, { width: 1.8 });
  const t = temp.map((v, i) => [X(hours[i]), Yt(v)]), hum = H.map((v, i) => [X(hours[i]), Yh(v)]);
  const styles = [{ stroke: plain ? INK : WARM, width: 3.2 }, { stroke: plain ? INK : COLD, width: 3.2, dash: '10 6' }, { stroke: plain ? INK : '#2e7d4f', width: 3.2, dash: '2 6' }];
  g += curve(t, styles[0]) + curve(hum, styles[1]);
  if (dew !== undefined) g += line(X(0), Yt(dew), X(24), Yt(dew), styles[2]);
  g += txt(x + W / 2, y + hh + 2 * size + 8, '시각(시)', { size, w: 700 });
  if (!plain) {
    g += txt(2, 42, '온도(℃)', { size, w: 700, anchor: 'start' }) + txt(w - 2, 42, '상대 습도(%)', { size, w: 700, anchor: 'end' });
    let lx = 112;
    names.forEach((n, i) => { g += line(lx, 32 - 22 + 0, lx + 24, 10, styles[i]) + txt(lx + 28, 16, n, { size, anchor: 'start' }); lx += [66, 112, 60][i]; });
  }
  return g;
};

// 온대 저기압 평면: L 중심, 남서쪽 한랭, 남동쪽 온난 전선
export const cyclone = ({ names = [], order = 'EMW', shade = false, winds = false, move = true, point = null, rings = true }) => {
  const Lx = 232, Ly = 82, cold = [[Lx, Ly], [202, 130], [168, 190], [112, 254]], warm = [[Lx, Ly], [290, 114], [352, 158], [392, 214]];
  let g = rect(2, 2, 476, 286, '#f6f3ea', '#6b6150', 1.4, 8);
  if (shade) g += path(P(smoothPts([...warm, [434, 160], [398, 100], [334, 54], [248, 48]]), true), { fill: '#d6e8f8', stroke: '#5b7fb0', width: 1.2, dash: '5 4' }) + path(P(smoothPts([...cold, [96, 238], [149, 176], [185, 116], [218, 74]]), true), { fill: '#7c9ed2', stroke: '#2f4f86', width: 1.2 });
  if (rings) g += oval(Lx, Ly + 4, 46, 34, 12, { stroke: '#8d8470' }) + oval(Lx - 2, Ly + 22, 118, 84, 8, { stroke: '#8d8470' }) + path(P(smoothPts([[20, 70], [44, 196], [90, 270]])), { stroke: '#8d8470', width: 1.8 }) + path(P(smoothPts([[86, 12], [50, 56]])), { stroke: 'none' }) + path(P(smoothPts([[452, 60], [458, 180], [426, 276]])), { stroke: '#8d8470', width: 1.8 }) + oval(Lx, Ly + 52, 196, 160, 0, { stroke: 'none' });
  g += front(cold, 'cold', -1, { r: 9, step: 31 }) + front(warm, 'warm', -1, { r: 9, step: 31 });
  g += T(Lx, Ly + 9, 'L', { size: 32, w: 800, fill: WARM });
  const spot = { W: [92, 150], M: [258, 208], E: [424, 160] };
  order.split('').forEach((k, i) => { if (names[i]) g += T(spot[k][0], spot[k][1], names[i], { size: 24, w: 800 }); });
  if (winds) g += arrow(458, 232, 422, 200, { width: 3.4, h: 13 }) + arrow(236, 258, 290, 226, { width: 3.4, h: 13 }) + arrow(62, 66, 108, 112, { width: 3.4, h: 13 });
  if (shade) g += rect(326, 249, 24, 16, '#d6e8f8', '#5b7fb0') + txt(355, 263, '비', { size: 17, anchor: 'start' }) + rect(386, 249, 24, 16, '#7c9ed2', '#2f4f86') + txt(415, 263, '소나기', { size: 17, anchor: 'start' });
  if (move) g += arrow(366, 20, 458, 20, { width: 4, h: 14 }) + T(414, 46, '서 → 동', { size: 23 });
  if (point) g += dot(point[0], point[1], 7) + T(point[0] + 20, point[1] + 7, point[2], { size: 24, w: 800 });
  return svg(480, 290, g);
};
