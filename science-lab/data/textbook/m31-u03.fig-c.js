// 중3-1 3단원 개념 쪽 그림과 개념 지도.
import { C, svg, txt, put, map, T, P, path, line, rect, dot, lead, tag, arrow, flow, wind, plot, series, head, r1, WARM, COLD, NAVY, AIR, INK, SOFT } from './m31-u03.fig-kit.js';

const FRESH = '#7fc3d8', ICE = '#eef6fb', SEA = '#1d6c78', POND = '#54b89c';

const l1Share = () => {
  const x = 14, W = 452, sea = W * 0.9747;
  const bar = rect(x, 44, sea, 46, SEA, INK) + rect(x + sea, 44, W - sea, 46, '#e6a23c', INK)
    + T(x + sea / 2, 73, '해수 97.47 %', { size: 17, w: 800 });
  const parts = [[1.76, ICE], [0.76, FRESH], [0.01, POND]];
  let cx = x, low = '';
  for (const [v, c] of parts) { const w = Math.max(3, W * v / 2.53); low += rect(cx, 162, w, 46, c, INK); cx += w; }
  const x2 = x + W * 1.76 / 2.53, x3 = x + W * 2.52 / 2.53;
  return svg(480, 280, txt(x, 30, '수권 전체(100 %)', { size: 15, w: 800, anchor: 'start' }) + bar
    + txt(x + W, 30, '육지의 물 2.53 %', { size: 15, w: 800, anchor: 'end' })
    + path(P([[x + sea, 90], [x, 162]]), { stroke: SOFT, dash: '5 4' }) + path(P([[x + W, 90], [x + W, 162]]), { stroke: SOFT, dash: '5 4' })
    + rect(128, 110, 224, 26, '#fff', 'none') + txt(240, 129, '육지의 물을 넓혀 보면', { size: 14, fill: SOFT })
    + low + txt(x + W * 0.35, 192, '빙하 1.76 %', { size: 17, w: 800 }) + txt((x2 + x3) / 2, 192, '지하수 0.76 %', { size: 15, w: 800 })
    + path(P([[x3 + 1, 208], [x3 + 1, 240], [x3 - 14, 240]]), { stroke: INK }) + txt(x3 - 19, 245, '강·호수 0.01 %', { size: 15, w: 800, anchor: 'end' }));
};
const pie = (cx, cy, r, parts) => {
  let a = -Math.PI / 2;
  return parts.map(([v, fill]) => { const b = a + v / 100 * Math.PI * 2, p = t => [cx + r * Math.cos(t), cy + r * Math.sin(t)];
    const s = `<path d="M${cx} ${cy}L${p(a).map(r1).join(' ')}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b).map(r1).join(' ')}Z" fill="${fill}" stroke="#fff" stroke-width="1.6"/>`; a = b; return s; }).join('');
};
const l1Use = () => {
  const items = [['생활용수', 20, '#f0b64c'], ['공업용수', 6, '#8f7ab8'], ['농업용수', 41, '#6fae5a'], ['유지용수', 33, '#4d9fc4']];
  return svg(440, 230, pie(115, 115, 105, items.map(i => [i[1], i[2]])) + `<circle cx="115" cy="115" r="105" fill="none" stroke="${INK}" stroke-width="1.2"/>`
    + items.map(([n, v, c], i) => rect(250, 30 + i * 46, 24, 24, c, INK) + txt(284, 49 + i * 46, `${n} ${v} %`, { size: 18, w: 700, anchor: 'start' })).join(''));
};
const l1Ground = () => {
  const a = put.fit('l1Ground', 0, 4, 480, 270), at = k => a.at(k);
  const L = (label, x, y, key, o) => { const q = at(key); return lead(x, y, q[0], q[1]) + T(x, y < q[1] ? y - 5 : y + 15, label, { size: 15, ...o }); };
  return svg(480, 292, a.g + L('우물', 178, 22, 'well') + L('하천', 436, 66, 'river') + L('지하수면', 70, 112, 'waterTable')
    + T(at('groundwater')[0], at('groundwater')[1] + 12, '지하수', { size: 17, w: 800 }) + T(at('soilDry')[0] - 4, at('soilDry')[1] + 3, '흙·모래', { size: 14 })
    + T(at('rock')[0] + 40, at('rock')[1] + 4, '물이 잘 새지 않는 암석층', { size: 15 }));
};
const l2Sst = () => {
  const cx = 330, cy = 258, R = 232, rad = d => d * Math.PI / 180, on = d => [cx - R * Math.cos(rad(d)), cy - R * Math.sin(rad(d))];
  let g = `<path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx} ${cy - R}L${cx} ${cy}Z" fill="#d5ecf3" stroke="${INK}" stroke-width="1.6"/>`;
  const H = 34, deg = v => Math.asin(v) * 180 / Math.PI;
  for (const s0 of [0.004, 0.6, 0.846]) {
    const a = deg(s0), b = deg(s0 + H / R), p = on(a), q = on(b);
    g += `<path d="M${r1(p[0])} ${r1(p[1])}A${R} ${R} 0 0 1 ${r1(q[0])} ${r1(q[1])}" fill="none" stroke="#e8701a" stroke-width="7"/>`
      + path(P([[14, q[1]], q]), { stroke: '#e59a1f', width: 1.1, dash: '4 4' }) + path(P([[14, p[1]], p]), { stroke: '#e59a1f', width: 1.1, dash: '4 4' });
    for (let i = 0; i < 3; i++) { const y = p[1] - (p[1] - q[1]) * (i + 0.5) / 3; g += arrow(16, y, cx - Math.sqrt(R * R - (cy - y) ** 2) - 3, y, { color: '#b86a00', width: 2, h: 8 }); }
  }
  for (const [x, y, a, b] of [[128, 226, '저위도(빛이 곧게)', '수온이 높다'], [222, 112, '중위도', '수온이 중간'], [342, 34, '고위도(빛이 비스듬히)', '수온이 낮다']]) g += T(x, y, a, { size: 15, w: 800, anchor: 'start' }) + T(x, y + 20, b, { size: 14, anchor: 'start' });
  g += txt(14, 20, '같은 양의 햇빛', { size: 14, w: 800, anchor: 'start', fill: '#8a5208' }) + txt(470, 278, '지구(북반구)', { size: 13.5, anchor: 'end', fill: SOFT }) + txt(14, 278, '넓은 면에 퍼질수록 덜 데워진다', { size: 13.5, anchor: 'start', fill: SOFT });
  return svg(480, 285, g);
};
const l2Layer = () => {
  const G = { x: 66, y: 52, w: 230, h: 180 }, X = v => G.x + v * G.w, Y = v => G.y + v * G.h;
  const bands = [[0, 0.24, '#fbe3bd', '혼합층'], [0.24, 0.66, '#d9ecf2', '수온 약층'], [0.66, 1, '#b4cfe4', '심해층']];
  let g = bands.map(([a, b, c, n]) => rect(G.x, Y(a), G.w, (b - a) * G.h, c) + txt(G.x + G.w + 14, Y((a + b) / 2) + 6, n, { size: 17, w: 800, anchor: 'start' }) + line(G.x, Y(b), G.x + G.w, Y(b), { stroke: SOFT, width: 1, dash: '5 4' })).join('');
  g += path(`M${X(.86)} ${Y(0)}L${X(.86)} ${Y(.24)}C${X(.82)} ${Y(.36)} ${X(.3)} ${Y(.44)} ${X(.22)} ${Y(.66)}C${X(.18)} ${Y(.76)} ${X(.18)} ${Y(.86)} ${X(.18)} ${Y(1)}`, { width: 3.6 });
  g += line(G.x, G.y, G.x + G.w, G.y, { width: 1.8 }) + line(G.x, G.y, G.x, G.y + G.h, { width: 1.8 });
  g += arrow(G.x + 100, 40, G.x + 200, 40, { width: 1.8, h: 9 }) + txt(G.x + 92, 45, '수온', { size: 15, w: 800, anchor: 'end' }) + txt(G.x + 206, 45, '높다', { size: 14, anchor: 'start' })
    + arrow(20, Y(.3), 20, Y(.8), { width: 1.8, h: 9 }) + txt(20, Y(.2), '깊이', { size: 15, w: 800 });
  g += `<circle cx="326" cy="18" r="10" fill="#f5b62d" stroke="#a9700a" stroke-width="1.4"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map(a => line(326 + 13 * Math.cos(a * Math.PI / 180), 18 + 13 * Math.sin(a * Math.PI / 180), 326 + 18 * Math.cos(a * Math.PI / 180), 18 + 18 * Math.sin(a * Math.PI / 180), { stroke: '#a9700a', width: 2 })).join('')
    + txt(350, 23, '햇빛', { size: 14, anchor: 'start' }) + txt(120, 20, '바람', { size: 14, anchor: 'end' }) + wind(128, 15, 196, 15, 12);
  return svg(440, 240, g);
};
const l2Season = () => {
  const G = plot({ x: 62, y: 38, w: 300, h: 180, xr: [0, 30], yr: [0, 300], xt: [0, 5, 10, 15, 20, 25, 30], yt: [0, 100, 200, 300], xTop: true, yDown: true, size: 14 });
  const d = [0, 20, 50, 100, 150, 200, 300];
  const feb = [11, 11, 11, 10.8, 8, 5, 2].map((t, i) => [t, d[i]]), aug = [25, 24.5, 14, 9, 5, 3.5, 2].map((t, i) => [t, d[i]]);
  return svg(440, 230, G.g + series(G, feb, { color: COLD, dash: '8 5', marks: true, mark: 's' }) + series(G, aug, { color: WARM, marks: true })
    + T(G.X(11) - 8, G.Y(45), '2월', { size: 16, w: 800, anchor: 'end', fill: COLD }) + T(G.X(20.5) + 8, G.Y(36), '8월', { size: 16, w: 800, anchor: 'start', fill: WARM })
    + txt(372, 36, '수온(℃)', { size: 14, anchor: 'start' }) + txt(8, 22, '깊이(m)', { size: 14, anchor: 'start' }));
};
const l2Dish = () => {
  const a = put.fit('l2Dish', 0, 0, 440, 230), w = a.at('wet'), d = a.at('salt'), m = a.at('mid');
  return svg(440, 240, a.g + arrow(m[0] - 30, m[1] - 26, m[0] + 30, m[1] - 26, { width: 3, h: 12 }) + T(m[0], m[1] - 40, '가열', { size: 16 })
    + lead(52, 36, w[0] - 14, w[1] - 2) + T(46, 30, '바닷물', { size: 16, w: 800 })
    + lead(392, 36, d[0] + 16, d[1] - 2) + T(392, 30, '남은 염류', { size: 16, w: 800 }) + T(w[0] + 46, 18, '날아가는 수증기', { size: 14, anchor: 'start' }));
};
const l2Lat = () => {
  const A = plot({ x: 70, y: 34, w: 372, h: 84, xr: [0, 90], yr: [-1, 1.2], size: 14, grid: false }), B = plot({ x: 70, y: 146, w: 372, h: 80, xr: [0, 90], yr: [31.5, 36.5], size: 14, grid: false });
  const X = A.X, ev = [[0, -0.5], [10, -0.1], [20, 0.7], [28, 0.9], [38, 0.25], [50, -0.45], [60, -0.5], [75, -0.25], [90, -0.15]];
  const sal = [[0, 34.6], [10, 35.2], [20, 36], [28, 36.1], [38, 35.4], [50, 34], [60, 33.4], [75, 32.6], [90, 32.2]];
  return svg(460, 260, A.g + B.g + line(70, A.Y(0), 442, A.Y(0), { stroke: SOFT, width: 1.1, dash: '5 4' }) + txt(63, A.Y(0) + 5, '0', { size: 14, anchor: 'end' })
    + [30, 60].map(v => line(X(v), 34, X(v), 226, { stroke: '#cfc6b2', width: 1 })).join('')
    + series(A, ev, { color: INK }) + series(B, sal, { color: '#0f6f6a' })
    + txt(70, 22, '증발량 − 강수량', { size: 15, w: 800, anchor: 'start' }) + txt(70, 138, '표층 염분', { size: 15, w: 800, anchor: 'start', fill: '#0f6f6a' })
    + txt(63, 46, '+', { size: 17, anchor: 'end' }) + txt(63, 112, '−', { size: 17, anchor: 'end' }) + txt(63, 160, '높다', { size: 13, anchor: 'end' }) + txt(63, 222, '낮다', { size: 13, anchor: 'end' })
    + [[0, '적도', 'start'], [30, '30°', 'middle'], [60, '60°', 'middle'], [90, '극', 'end']].map(([v, s, an]) => txt(X(v), 246, s, { size: 14, anchor: an })).join(''));
};

// ── 03
const PAC = { w: 480, h: 280, lonW: 112, lonE: 252, latMid: 31 };
export const GYRE = {
  nec: [[243, 14], [215, 12.5], [180, 12.5], [150, 13], [133, 14.5]],
  kuro: [[127, 16], [123, 21.5], [123.5, 26], [129, 30], [137, 32.5], [143, 36]],
  npc: [[149, 40], [165, 42.5], [185, 43], [205, 43.5], [224, 45]],
  cal: [[232, 43], [234, 36], [240, 28], [247, 21]],
};
const l3Wind = () => {
  const M = map('mapPacific', PAC), f = (k, o) => flow(M.pts(GYRE[k]), { color: NAVY, ...o });
  let g = M.g;
  for (const lon of [152, 182, 212]) g += wind(...M.p(lon + 16, 23), ...M.p(lon - 6, 23), 14) + wind(...M.p(lon - 6, 52), ...M.p(lon + 16, 52), 14);
  g += f('nec') + f('npc') + T(...M.p(184, 57.5), '편서풍(서 → 동)', { size: 15, fill: '#8a5208' }) + T(...M.p(184, 27.5), '무역풍(동 → 서)', { size: 15, fill: '#8a5208' })
    + T(...M.p(185, 7), '북적도 해류', { size: 15, w: 800 }) + T(...M.p(185, 37.5), '북태평양 해류', { size: 15, w: 800 })
    + T(...M.p(119, 48), '아시아', { size: 14, anchor: 'start' }) + T(...M.p(250, 52), '북아메리카', { size: 14, anchor: 'end' });
  return svg(480, 280, g);
};
const l3Gyre = () => {
  const M = map('mapPacific', { ...PAC, h: 272 }), f = (k, color, dash = '') => flow(M.pts(GYRE[k]), { color, width: 5, dash, h: 14 });
  const g = M.g + f('nec', NAVY) + f('kuro', WARM) + f('npc', NAVY) + f('cal', COLD, '9 5')
    + T(...M.p(185, 7), '북적도 해류', { size: 15, w: 800 }) + T(...M.p(131, 24), '쿠로시오 해류', { size: 15, w: 800, anchor: 'start', fill: WARM })
    + T(...M.p(185, 48), '북태평양 해류', { size: 15, w: 800 }) + T(...M.p(231, 28), '캘리포니아 해류', { size: 15, w: 800, anchor: 'end', fill: COLD });
  const key = (x, color, label, dash) => line(x, 289, x + 30, 289, { stroke: color, width: 5, dash }) + txt(x + 37, 294, label, { size: 14, anchor: 'start' });
  return svg(480, 300, g + key(40, WARM, '난류', '') + key(130, COLD, '한류', '9 5') + key(220, NAVY, '동서로 흐르는 해류', ''));
};
export const KOREA = {
  kuro: [[127.3, 30.6], [130.6, 30.7], [134.5, 32], [139, 33.3], [141.3, 35.2]],
  tsu: [[126.9, 30.9], [128.3, 32.6], [129.3, 34.5], [131, 35.6], [134, 36.6], [136.8, 38.4], [138.6, 40.4]],
  yel: [[126.2, 31.6], [124.7, 33.2], [124.3, 35], [124.1, 36.9]],
  ekw: [[129.7, 35.1], [130, 36.2], [129.9, 37.4], [130.7, 38.3], [133, 38.6]],
  lim: [[139.8, 47], [137.3, 44.6], [134.8, 42.7], [132.4, 42.1]],
  nk: [[131.6, 41.8], [130.3, 40.8], [129.3, 39.8], [129.1, 38.8]],
};
const l3Two = () => {
  const M = map('mapPacific', { ...PAC, h: 250, latMid: 31 }), f = (k, color, width, dash = '') => flow(M.pts(GYRE[k]), { color, width, dash, h: width > 3 ? 14 : 9 });
  const g = M.g + f('nec', '#8d939b', 2.4) + f('npc', '#8d939b', 2.4) + f('kuro', WARM, 6) + f('cal', COLD, 6, '10 5')
    + T(...M.p(131, 24), '쿠로시오 해류(난류)', { size: 15, w: 800, anchor: 'start', fill: WARM }) + T(...M.p(232, 27), '캘리포니아 해류(한류)', { size: 15, w: 800, anchor: 'end', fill: COLD })
    + T(...M.p(119, 48), '아시아', { size: 14, anchor: 'start' }) + T(...M.p(250, 52), '북아메리카', { size: 14, anchor: 'end' });
  return svg(480, 250, g);
};
const l3Korea = () => {
  const M = map('mapKorea', { w: 420, h: 440, lonW: 119, lonE: 141.6, latMid: 39.2 }), f = (k, color, dash = '') => flow(M.pts(KOREA[k]), { color, width: 4.6, dash, h: 13 });
  const W = k => f(k, WARM), K = k => f(k, COLD, '8 5');
  const band = `<ellipse cx="${M.p(132.4, 39.4)[0]}" cy="${M.p(132.4, 39.4)[1]}" rx="56" ry="15" fill="#fff" fill-opacity=".45" stroke="${INK}" stroke-width="1.8" stroke-dasharray="4 3"/>`;
  const L = (lon, lat, s, color, anchor = 'start') => T(...M.p(lon, lat), s, { size: 17, w: 800, fill: color, anchor });
  const g = M.g + band + W('kuro') + W('tsu') + W('yel') + W('ekw') + K('lim') + K('nk')
    + L(135.5, 31, '쿠로시오 해류', WARM, 'middle') + L(132.6, 34.9, '쓰시마 난류', WARM) + L(123.6, 37.9, '황해 난류', WARM, 'middle')
    + L(131.5, 37.2, '동한 난류', WARM) + L(136.4, 42.4, '연해주 한류', COLD, 'middle') + L(128.6, 40.7, '북한 한류', COLD, 'end')
    + L(135.6, 39.4, '조경 수역', INK) + T(...M.p(127.6, 36.6), '우리나라', { size: 16 }) + T(...M.p(139.3, 37.6), '일본', { size: 16 });
  const key = (x, color, label, dash) => line(x, 26, x + 28, 26, { stroke: color, width: 4.6, dash }) + txt(x + 34, 32, label, { size: 17, anchor: 'start' });
  return svg(420, 440, g + rect(8, 10, 176, 32, '#fff', '#6b6150', 1, 4) + key(16, WARM, '난류', '') + key(100, COLD, '한류', '8 5'));
};
const l3Energy = () => {
  const M = map('mapPacificTall', { x: 0, y: 0, w: 320, h: 340, lonW: 124, lonE: 236, latMid: 15 });
  const band = (a, b, fill) => rect(0, M.p(0, b)[1], 320, M.p(0, a)[1] - M.p(0, b)[1], fill);
  let g = M.g + `<g opacity=".32">` + band(38, M.latN, '#3d7ad1') + rect(0, M.p(0, 24)[1], 320, M.p(0, -24)[1] - M.p(0, 24)[1], '#f08a1d') + `</g>`;
  g += [-24, 24].map(v => line(0, M.p(0, v)[1], 320, M.p(0, v)[1], { stroke: SOFT, dash: '5 4' })).join('') + line(0, M.p(0, 0)[1], 320, M.p(0, 0)[1], { stroke: SOFT, width: 1 });
  g += flow(M.pts([[150, 12], [137, 22], [144, 34], [162, 45]]), { color: WARM, width: 5 }) + wind(...M.p(196, 14), ...M.p(214, 46), 17)
    + T(...M.p(180, 2.5), '저위도: 에너지가 남는다', { size: 14.5, w: 800 }) + T(...M.p(180, M.latN - 8), '고위도: 에너지가 모자란다', { size: 14.5, w: 800 })
    + T(...M.p(126, 0 - 3), '적도', { size: 13, anchor: 'start' });
  g += arrow(332, 96, 388, 96, { color: WARM, width: 5, h: 13 }) + txt(332, 122, '해류', { size: 16, w: 800, anchor: 'start', fill: WARM }) + txt(332, 141, '(바다)', { size: 14, anchor: 'start' })
    + wind(332, 196, 388, 196, 16) + txt(332, 226, '대기', { size: 16, w: 800, anchor: 'start', fill: '#8a5208' }) + txt(332, 245, '(공기)', { size: 14, anchor: 'start' })
    + txt(332, 296, '저위도의 열을', { size: 14, anchor: 'start', w: 700 }) + txt(332, 315, '고위도로 옮긴다', { size: 14, anchor: 'start', w: 700 });
  return svg(440, 340, g);
};
// 개념 지도
const mapFig = ({ blank, answer } = {}) => {
  const box = (x, y, w, h, lines, fill = C.tint, size = 15) => rect(x, y, w, h, fill, '#a8966c', 1.3, 8)
    + lines.map((s, i) => txt(x + w / 2, y + h / 2 + 5 + (i - (lines.length - 1) / 2) * 18, s, { size, w: 800 })).join('');
  const gap = (x, y, key, word) => rect(x, y, 66, 26, '#fff', INK, 1.4, 4) + txt(x + 33, y + 18, answer ? word : key, { size: 15, w: 800, fill: answer ? '#c92f27' : INK });
  const q = (x, y, key, word) => blank ? gap(x, y, key, word) : txt(x + 33, y + 19, word, { size: 15, w: 800 });
  const ln = (a, b, c, d) => path(P([[a, b], [a + 12, b], [a + 12, d], [c, d]]), { stroke: '#8a7c5a', width: 1.6 });
  let g = box(8, 130, 76, 44, ['수권'], '#f0e3c3', 18);
  g += ln(84, 152, 108, 62) + ln(84, 152, 108, 244);
  g += box(108, 40, 84, 44, ['해수'], '#cfe6ea', 17) + box(108, 222, 84, 44, ['담수'], '#cfe6ea', 17);
  g += ln(192, 62, 216, 32) + ln(192, 62, 216, 100) + ln(192, 62, 216, 168);
  g += box(216, 12, 68, 40, ['수온']) + box(216, 80, 68, 40, ['염분']) + box(216, 148, 68, 40, ['해류']);
  g += line(284, 32, 304, 32, { stroke: '#8a7c5a' }) + box(304, 12, 248, 40, ['혼합층 · 수온 약층 · 심해층']);
  g += line(284, 100, 304, 100, { stroke: '#8a7c5a' }) + rect(304, 80, 248, 40, C.tint, '#a8966c', 1.3, 8) + (blank ? q(350, 87, '㉢', '염류') + txt(424, 106, '의 양', { size: 15, w: 800, anchor: 'start' }) : txt(428, 106, '염류의 양', { size: 15, w: 800 }));
  g += rect(304, 148, 78, 40, C.tint, '#a8966c', 1.3, 8) + q(310, 155, '㉡', '바람') + arrow(304, 168, 286, 168, { width: 2 }) + txt(343, 208, '해류를 만든다', { size: 13, fill: SOFT });
  g += path(P([[250, 188], [250, 222], [416, 222], [416, 178], [446, 178]]), { stroke: '#8a7c5a', width: 1.6 }) + head(456, 178, 0, 10, '#8a7c5a') + box(456, 158, 96, 40, ['기후']) + txt(333, 240, '열을 옮긴다', { size: 13, fill: SOFT });
  g += box(216, 270, 108, 40, ['지하수']) + box(336, 270, 108, 40, ['강·호수']) + rect(456, 270, 96, 40, C.tint, '#a8966c', 1.3, 8) + q(471, 277, '㉠', '빙하');
  g += path(P([[192, 244], [204, 244], [204, 256], [504, 256], [504, 270]]), { stroke: '#8a7c5a', width: 1.6 }) + line(270, 256, 270, 270, { stroke: '#8a7c5a' }) + line(390, 256, 390, 270, { stroke: '#8a7c5a' });
  return svg(560, 320, g);
};

export const FIGC = { l1Share, l1Use, l1Ground, l2Sst, l2Layer, l2Season, l2Dish, l2Lat, l3Wind, l3Gyre, l3Two, l3Korea, l3Energy, map: mapFig };
