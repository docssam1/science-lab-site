// 지구과학 1단원 문항 그림(문제 익히기·대단원 평가·도전). 자료는 문항의 정답과 맞게 그린다.
import { C, svg, put, fit, imgH, r1, fitQ, RED, BLUE, WARM, COLD, NAVY, T, TS, TE, line, poly, path, rect, circ, dot, A, Q, tag, graph, map, flow, wind,
  tsPlot, depthPlot, chart, region, regionH, satImg, frontSym, DAY1, sigma } from './earth-u01.fig-lib.js';
import { gyreMap, atlantic, frontFig, satPair, MARKS, tyFig, cells, saltPlot, tsPts, cyclone, CYC, ensoStack, anomaly, orbit, obsPlot, coast, EPS } from './earth-u01.fig-c.js';

const HW = { hw: 4 };
const label = (x, y, t, o = {}) => T(x, y, t, { size: 12.5, ...HW, ...o });
const prof = ({ w = 240, h = 160, xr = [0, 30], zmax = 1000, xticks, zticks, curves, xname = '수온(℃)', labels = [] }) => {
  const G = depthPlot({ x0: 50, y0: 36, w, h, xr, zmax, xticks, zticks, xname });
  let o = curves.map(([pts, c, dash]) => G.curve(pts, c, dash ? { dash } : {})).join('');
  o += labels.map(([t, v, z, c]) => T(G.X(v), G.Y(z), t, { size: 13.5, fill: c ?? C.ink, ...HW })).join('');
  return svg(50 + w + 34, 36 + h + 36, G.g + o);
};

// ── 01 해수
const d1Lat = () => prof({ xticks: [0, 10, 20, 30], zticks: [0, 200, 400, 600, 800, 1000], curves: [
  [[[28, 0], [27.8, 40], [25, 80], [17, 180], [11, 350], [7, 600], [4.5, 1000]], WARM],
  [[[18, 0], [18, 150], [14, 230], [10, 380], [7, 600], [4, 1000]], '#1f8a5f', '7 3'],
  [[[3, 0], [2.8, 200], [2.4, 500], [2, 1000]], COLD, '2 3']], labels: [['A', 25, 130, WARM], ['B', 19.6, 40, '#1f8a5f'], ['C', 5, 120, COLD]] });
const tsFig = (list, opt) => svg(316, 262, tsPts(list, opt).g);
const d1TS1 = () => tsFig([['P', 35.5, 22], ['Q', 34, 8], ['R', 34.5, 18]], { S: [33.5, 36], Tr: [0, 25], iso: [23, 24, 25, 26, 27], sticks: [33.5, 34, 34.5, 35, 35.5, 36], tticks: [0, 5, 10, 15, 20, 25] });
const tAt = (S, sg) => { let lo = -3, hi = 40; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (sigma(S, m) > sg) lo = m; else hi = m; } return (lo + hi) / 2; };
const d1TS2 = () => tsFig([['X', 34, 8], ['Y', 35, tAt(35, sigma(34, 8))]], { S: [33.5, 36], Tr: [0, 20], iso: [25, 26, 26.5, 27], sticks: [33.5, 34, 34.5, 35, 35.5, 36], tticks: [0, 5, 10, 15, 20] });
const d1TSProf = () => {
  const one = (x, xr, xticks, pts, c, name) => {
    const G = depthPlot({ x0: x, y0: 36, w: 110, h: 170, xr, zmax: 500, xticks, zticks: [0, 100, 200, 300, 400, 500], xname: name, zname: x < 100 ? '깊이(m)' : '' });
    return G.g + G.curve(pts, c);
  };
  return svg(372, 242, one(48, [0, 25], [0, 10, 20], [[22, 0], [22, 50], [18, 120], [14, 200], [11, 320], [8, 500]], WARM, '수온(℃)') + one(228, [33, 36], [33, 34, 35, 36], [[34.6, 0], [34.6, 50], [34.55, 120], [34.5, 200], [34.4, 320], [34.3, 500]], BLUE, '염분(psu)'));
};
const d1O2 = () => prof({ w: 200, xr: [0, 7], zmax: 3000, xticks: [0, 2, 4, 6], zticks: [0, 500, 1000, 1500, 2000, 2500, 3000], xname: '산소(mL/L)', curves: [[[[6.0, 0], [5.4, 100], [3.8, 300], [2.1, 550], [1.5, 800], [2.0, 1100], [3.0, 1800], [3.9, 3000]], '#1f8a5f']] });
const d1Gyre = () => { const M = gyreMap(420, [['A', 182, 13], ['B', 130, 28], ['C', 188, 43], ['D', 236, 29]]); return svg(420, r1(M.h), M.g); };
const d1Atl = () => svg(462, 214, atlantic([['A', -12, 900, 'tag'], ['B', 22, 2450, 'tag'], ['C', 5, 4200, 'tag']]));
const e1Salt = () => svg(420, 224, saltPlot(420));
const e1TS = () => tsFig([['A', 34, 10], ['B', 35.5, 10], ['C', 34, 20], ['D', 35.5, tAt(35.5, sigma(34, 10)), 9, -6], ['E', 34.8, 4], ['F', 33.8, 3]], { S: [33.5, 36], Tr: [0, 25], iso: [24, 25, 26, 27, 28], isoAt: 0.9, sticks: [33.5, 34, 34.5, 35, 35.5, 36], tticks: [0, 5, 10, 15, 20, 25] });
const e1O2 = () => prof({ w: 210, xr: [0, 8], zmax: 3000, xticks: [0, 2, 4, 6, 8], zticks: [0, 500, 1000, 2000, 3000], xname: '산소(mL/L)', curves: [
  [[[4.6, 0], [4.3, 100], [1.8, 350], [1.0, 600], [1.3, 900], [2.4, 1500], [3.6, 3000]], WARM],
  [[[7.2, 0], [6.8, 100], [5.0, 400], [4.4, 700], [4.6, 1200], [5.0, 3000]], COLD, '7 3']], labels: [['저위도', 2.4, 250, WARM], ['고위도', 6.6, 950, COLD]] });

// ── 02 날씨
const front3D = (kind, w = 320) => { const a = frontFig(kind, w); return svg(w, r1(a.h), a.g); };
const d2Warm = () => front3D('warm');
const d2Chart = () => svg(360, r1(regionH(356) + 4), chart(DAY1, 2, 2, 356, { stations: [['서울', 126.98, 37.57, 8, -5]] }));
const d2Sat = () => satPair(MARKS, 12.5);
const d2Ty = () => { const a = tyFig(470, false, [['A', 'eye'], ['B', 'wallR'], ['C', 'band', 26, 38]]); return svg(470, r1(a.h - 14), `<g transform="translate(0 -14)">${a.g}</g>`); };
const d2Cell = () => cells([['cell-mature', '(가)'], ['cell-grow', '(나)'], ['cell-old', '(다)']]);
const e2Low = () => svg(350, 182, cyclone(CYC));
const trackMap = (track, stations, w = 320) => {
  const M = region(0, 0, w), d = track.map(q => M.p(...q));
  let o = M.g + flow(d, { color: WARM, width: 3.2, h: 13 });
  o += stations.map(([t, lon, lat, dx = 10, dy = 4]) => { const [x, y] = M.p(lon, lat); return dot(x, y, 4) + label(x + dx, y + dy, t, { anchor: dx < 0 ? 'end' : dx === 0 ? 'middle' : 'start', size: 13 }); }).join('');
  return { o, M, w, h: regionH(w) };
};
const e2Track = () => {
  const a = trackMap([[126, 26], [124.3, 31], [123.8, 35], [124.2, 38.5], [125.2, 41.5]], [['서울', 126.98, 37.57]]);
  const [x, y] = a.M.p(126, 26);
  return svg(320, r1(a.h), a.o + label(x + 10, y + 4, '태풍의 경로', { anchor: 'start' }));
};
const e2Rain = () => {
  const G = graph({ x0: 44, y0: 156, w: 270, h: 120, xlo: 0, xm: 60, ylo: 0, ym: 30, xticks: [0, 10, 20, 30, 40, 50, 60], yticks: [0, 10, 20, 30], xname: '시간(분)', yname: '10분 강수량(mm)' });
  const v = [1, 3, 22, 27, 9, 2];
  return svg(362, 196, G.g + v.map((h, i) => rect(G.X(i * 10) + 6, G.Y(h), G.X(10) - G.X(0) - 12, G.Y(0) - G.Y(h), '#5b8fd6', `stroke="#2f5fb0" stroke-width="1"`)).join(''));
};
const e2Winter = () => { const M = satImg('satWinter', 0, 0, 320); const [a, b] = M.p(120.5, 42), [c, d] = M.p(135, 27); return svg(320, r1(M.h), M.g + label(a, b, '대륙', { size: 13 }) + label(c, d, '바다', { size: 13 })); };

// ── 03 상호작용·기후
const d3Coast = () => svg(322, 192, coast({ landRight: false, wind: 'N' }));
const d3Equator = () => {
  let o = rect(0, 0, 380, 168, '#cfe7f5', 'rx="6"') + line(10, 84, 370, 84, { c: C.ink, w: 1.6, dash: '8 4' }) + T(30, 78, '적도', { size: 13, halo: '' });
  for (const y of [42, 126]) for (const x of [210, 320]) o += wind(x, y, x - 90, y, 17);
  o += label(190, 26, '북반구', {}) + label(190, 156, '남반구', {}) + label(60, 47, '무역풍', { size: 13 }) + label(60, 131, '무역풍', { size: 13 });
  o += A(358, 40, 358, 14, { w: 2 }) + T(358, 56, '북', { size: 12.5 });
  return svg(380, 168, o);
};
const d3Enso = () => ensoStack([['normal', '(가)'], ['elnino', '(나)']], 380, { words: false });
const d3SOI = () => {
  const a = anomaly({ vals: [0.4, 0.9, 0.6, 0.1, -0.4, -1.1, -1.5, -1.2, -0.6, 0.0, 0.5, 0.8, 0.3], name: '남방 진동 지수', y0: 22, h: 108, w: 330, ym: 2, ticks: [-1, 0, 1], xname: '시간 →' });
  return svg(390, 154, a.g + tag(a.X(6), a.Y(-1.5) + 12, 'A', { r: 9 }));
};
const d3Orbit = () => svg(330, 162, orbit({ season: false }));
const d3CO2 = () => {
  const G = graph({ x0: 48, y0: 164, w: 250, h: 134, xlo: 1960, xm: 2020, ylo: 300, ym: 420, xticks: [1960, 1980, 2000, 2020], yticks: [300, 340, 380, 420], xname: '연도', yname: 'CO_{2} 농도(ppm)'.replace('_{2}', '₂') });
  const d = [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414]];
  return svg(346, 204, G.g + poly(d.map(([a, b]) => [G.X(a), G.Y(b)]), { c: WARM, w: 2.6 }) + d.map(([a, b]) => dot(G.X(a), G.Y(b), 3.4, WARM)).join(''));
};
const SST = (w, cold, coldR = 1) => {
  const M = map('mapEastSea', { x: 0, y: 0, w, h: w * 0.94, lonW: 126, lonE: 133, latMid: 36.4 });
  const P = (a, b) => M.p(a, b), sc = w / 7;
  let o = '';
  const sea = `M${P(127.9, 39.4)}L${P(128.4, 38.6)}L${P(129.4, 37.2)}L${P(129.5, 36.1)}L${P(129.4, 35.5)}L${P(129.0, 35.0)}L${P(130.8, 34.3)}L${P(133.2, 35.4)}L${P(133.2, 40)}L${P(128, 40)}Z`;
  o += path(sea, { fill: '#f2a35a', c: 'none', w: 0 }).replace('/>', ' fill-opacity=".8"/>');
  for (const [rr, col, t, op] of [[1.55, '#f6d365', '23', .95], [1.05, '#8fd0c4', '20', .95], [0.62, '#4f9bd6', '17', 1]]) {
    const [cx, cy] = P(129.75, 35.95);
    o += `<ellipse cx="${cx}" cy="${cy}" rx="${r1(rr * sc * 0.55)}" ry="${r1(rr * sc * 0.95)}" transform="rotate(14 ${cx} ${cy})" fill="${col}" fill-opacity="${op}"/>`;
  }
  o += path(`M${P(126, 39.8)}L${P(127.9, 39.4)}L${P(128.4, 38.6)}L${P(129.4, 37.2)}L${P(129.55, 36.05)}L${P(129.42, 35.5)}L${P(129.0, 35.05)}L${P(127.8, 34.6)}L${P(126, 34.3)}Z`, { fill: '#e9dfc2', c: '#8a7a50', w: 1.2 });
  for (const [t, a, b] of [['17 ℃', 129.95, 36.0], ['20 ℃', 130.4, 36.75], ['23 ℃', 130.95, 37.4], ['26 ℃', 132.2, 38.4]]) { const [x, y] = P(a, b); o += label(x, y, t); }
  const [kx, ky] = P(127.6, 36.3); o += label(kx, ky, '한반도', { size: 13 });
  const [ex, ey] = P(131.6, 36); o += label(ex, ey, '동해', { size: 14, fill: NAVY });
  return svg(w, r1(w * 0.94), `<svg x="0" y="0" width="${w}" height="${r1(w * 0.94)}" viewBox="0 0 ${w} ${r1(w * 0.94)}" overflow="hidden">${rect(0, 0, w, w * 0.94, '#f2a35a')}${o}</svg>` + rect(0, 0, w, w * 0.94, 'none', 'stroke="#6b6150" stroke-width="1.2"'));
};
const e3SST = () => SST(320);
const e3Orbit = () => svg(400, 318, `<g transform="translate(35 0)">${orbit({ lean: -1, season: false, title: '(가) 지금' })}</g><g transform="translate(35 156)">${orbit({ lean: 1, season: false, title: '(나) 13000년 뒤' })}</g>`);
const e3Sea = () => {
  const G = graph({ x0: 44, y0: 164, w: 250, h: 134, xlo: 1900, xm: 2020, ylo: 0, ym: 24, xticks: [1900, 1930, 1960, 1990, 2020], yticks: [0, 6, 12, 18, 24], xname: '연도', yname: '해수면 높이 변화(cm)' });
  const d = [[1900, 0], [1920, 2.3], [1940, 5], [1955, 7], [1970, 9], [1990, 12.5], [2006, 15.7], [2018, 20]];
  return svg(340, 204, G.g + poly(d.map(([a, b]) => [G.X(a), G.Y(b)]), { c: BLUE, w: 2.8 }));
};

// ── 대단원 평가
const x1Prof = () => prof({ zmax: 1500, xticks: [0, 10, 20, 30], zticks: [80, 300, 700, 1200, 1500], curves: [[[[25, 0], [25, 80], [18, 180], [11, 350], [6.5, 550], [5, 700], [4, 1200], [3.5, 1500]], WARM]] });
const x4TS = () => tsFig([['A', 34.6, 26], ['B', 34.8, 8], ['C', 34.5, 3, -16, -4], ['D', 34.7, 1, 10, 4]], { S: [34, 35.5], Tr: [0, 28], iso: [23, 24, 25, 26, 27, 28], isoAt: 0.9, sticks: [34, 34.5, 35, 35.5], tticks: [0, 5, 10, 15, 20, 25] });
const x6O2 = () => {
  const G1 = depthPlot({ x0: 48, y0: 36, w: 118, h: 180, xr: [0, 24], zmax: 3000, xticks: [0, 10, 20], zticks: [0, 500, 1000, 2000, 3000], xname: '수온(℃)' });
  const G2 = depthPlot({ x0: 236, y0: 36, w: 118, h: 180, xr: [0, 7], zmax: 3000, xticks: [0, 2, 4, 6], zticks: [0, 500, 1000, 2000, 3000], xname: '산소(mL/L)', zname: '' });
  return svg(380, 252, G1.g + G1.curve([[20, 0], [20, 120], [13, 300], [7, 600], [4.5, 1000], [2.5, 2000], [1.8, 3000]], WARM) + G2.g + G2.curve([[6, 0], [5.5, 120], [3.5, 350], [1.7, 700], [2.0, 1000], [3.2, 1800], [4.0, 3000]], '#1f8a5f'));
};
const x7Korea = () => {
  const w = 300, M = map('mapKorea', { x: 0, y: 0, w, h: 330, lonW: 118, lonE: 140, latMid: 37 }), P = q => q.map(([a, b]) => M.p(a, b));
  let o = M.g;
  const f = (pts, c) => flow(P(pts), { color: c, width: 4.6, h: 12 });
  o += f([[125.5, 29.5], [128.2, 32.4], [130.2, 34.6], [133, 36.2], [136.5, 38.3]], '#b0612a') + f([[130.2, 35.1], [129.9, 36.6], [130.3, 38.4]], WARM) + f([[131.8, 42.2], [129.9, 40.6], [128.9, 39.0]], COLD) + f([[125.6, 31.2], [124.3, 33.6], [124, 36.4]], WARM);
  for (const [t, a, b] of [['A', 129.0, 37.0], ['B', 131.8, 40.6], ['C', 122.6, 34.3], ['D', 133.8, 35.2]]) { const [x, y] = M.p(a, b); o += tag(x, y, t, { r: 11, size: 13.5 }); }
  return svg(300, 330, o);
};
const x10Cold = () => front3D('cold');
const x12Ty = () => { const M = satImg('satTy', 0, 0, 320); return svg(320, r1(M.h), M.g); };
const x14Track = () => {
  const a = trackMap([[123, 27], [124.5, 31.5], [126.8, 35], [130, 38], [134.5, 41]], [['A', 122.8, 35.8, -9, 4], ['B', 130.3, 33.6], ['C', 133.5, 35.6], ['D', 129.6, 30], ['E', 137.5, 37.5]]);
  return svg(320, r1(a.h), a.o);
};
const x17Mt = () => {
  const w = 300, M = map('mapKorea', { x: 0, y: 0, w, h: 250, lonW: 123.5, lonE: 134.5, latMid: 37.4 }), P = (a, b) => M.p(a, b);
  let o = M.g;
  const ridge = [[127.4, 39.1], [127.95, 38.3], [128.4, 37.6], [128.75, 36.9], [128.7, 36.2]];
  o += ridge.map(([a, b]) => { const [x, y] = P(a, b); return path(`M${x - 8} ${y + 6}L${x} ${y - 8}L${x + 8} ${y + 6}Z`, { fill: '#8a6a45', c: '#5a432a', w: 1 }); }).join('');
  const coastE = [[37.0, 129.36], [37.4, 129.14], [37.8, 128.86], [38.2, 128.58], [38.5, 128.42]]; // 동해안
  const lonAt = lat => { const k = Math.max(0, coastE.findIndex(c => c[0] >= lat) - 1), [a0, b0] = coastE[k], [a1, b1] = coastE[k + 1]; return b0 + (b1 - b0) * (lat - a0) / (a1 - a0); };
  for (let i = 0; i < 40; i++) { const u = (i * 0.618) % 1, v = (i * 0.381) % 1, lat = 37.05 + 1.4 * u; const [x, y] = P(lonAt(lat) - 0.06 - 0.26 * v, lat); o += circ(x, y, 2.4, '#fff', 'stroke="#4a86c8" stroke-width="1"'); }
  const [ex, ey] = P(131.6, 37.4), [sx, sy] = P(126.6, 37.0), [tx, ty] = P(127.3, 39.8);
  o += label(ex, ey, '동해', { size: 14, fill: NAVY }) + label(sx, sy, '영서', {}) + label(tx + 8, ty + 4, '태백산맥', {});
  const [a, b] = P(129.7, 37.8); o += line(a + 6, b, a + 46, b - 16, { w: 1.1 }) + label(a + 50, b - 18, '눈이 쌓인 곳', { anchor: 'start', size: 12 });
  return svg(300, 250, o);
};
const x18Low = () => {
  let o = rect(0, 0, 240, 210, '#cfe7f5', 'rx="8"');
  for (const r of [26, 52, 78]) o += circ(120, 108, r, 'none', 'stroke="#7f95ab" stroke-width="1.1"');
  for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3 + 0.25, px = 120 + 64 * Math.cos(t), py = 108 - 64 * Math.sin(t), dx = -Math.sin(t) * 0.84 - Math.cos(t) * 0.54, dy = Math.cos(t) * 0.84 - Math.sin(t) * 0.54; o += A(px - dx * 17, py + dy * 17, px + dx * 17, py - dy * 17, { c: NAVY, w: 3, head: 11 }); }
  o += T(120, 116, '저', { size: 23, fill: WARM, w: 800 }) + T(36, 22, '북반구 바다', { size: 12.5, anchor: 'start', halo: '', fill: NAVY });
  return svg(240, 210, o);
};
const x20Pac = () => {
  const w = 420, M = map('mapPacific', { x: 0, y: 0, w, h: w * 0.42, lonW: 115, lonE: 255, latMid: 8 }), P = (a, b) => M.p(a, b);
  const blob = (lon, lat, rx, ry, c, op) => { const [x, y] = P(lon, lat); return `<ellipse cx="${x}" cy="${y}" rx="${r1(rx * w / 140)}" ry="${r1(ry * w / 140 * 1.25)}" fill="${c}" fill-opacity="${op}"/>`; };
  let o = '';
  o += blob(222, -1, 42, 10, '#f6b26b', .55) + blob(232, -1, 30, 7, '#e8663c', .62) + blob(243, -2, 17, 4.6, '#b8231a', .66) + blob(143, 8, 24, 10, '#8fbce8', .5) + blob(140, 7, 13, 6, '#4f86c6', .5);
  const L = [['적도', 125, -3.5], ['무역풍 영역', 195, 24]];
  const [ax, ay] = P(115, 0), [bx] = P(255, 0); o += line(ax, ay, bx, ay, { c: '#333', w: 1.1, dash: '6 4' });
  const legend = [['#b8231a', '+3 ℃'], ['#e8663c', '+2 ℃'], ['#f6b26b', '+1 ℃'], ['#4f86c6', '−1 ℃']].map(([c, t], i) => rect(70 + i * 78, w * 0.42 + 8, 18, 12, c) + TS(92 + i * 78, w * 0.42 + 19, t, { size: 12 })).join('');
  const [tx, ty] = P(122, -6), [px, py] = P(246, 17);
  return svg(420, r1(w * 0.42 + 26), M.g + `<svg x="0" y="0" width="${w}" height="${w * 0.42}" viewBox="0 0 ${w} ${w * 0.42}" overflow="hidden">${o}</svg>` + label(tx, ty, '적도', { size: 12, anchor: 'start' }) + label(px, py, '동태평양', { size: 12 }) + label(P(135, 22)[0], P(135, 22)[1], '서태평양', { size: 12 }) + legend);
};
const x21SST = () => {
  const a = anomaly({ vals: [0.1, -0.4, -1.0, -1.4, -1.1, -0.5, 0.1, 0.7, 1.4, 1.9, 1.6, 0.8, 0.2], name: '동태평양 수온 편차(℃)', y0: 22, h: 108, w: 330, lines: [0.5, -0.5], xname: '시간 →' });
  return svg(390, 154, a.g + tag(a.X(3), a.Y(-1.4) + 13, 'A', { r: 9 }) + tag(a.X(9), a.Y(1.9) - 2, 'B', { r: 9 }));
};
const x23Obs = () => svg(390, 216, obsPlot());

// ── 도전
const y1TS = () => tsFig([['W', 36, 20, 12, -6], ['X', 34.5, 4, -16, 2], ['Y', 35, 10, 9, -7], ['Z', 33, 2, 9, -6]], { S: [32.5, 36.5], Tr: [0, 25], iso: [24, 25, 26, 27], sticks: [33, 34, 35, 36], tticks: [0, 5, 10, 15, 20, 25] });
const y6Coast = () => {
  let o = rect(10, 10, 300, 170, '#cfe7f5', 'rx="6"') + path('M10 10H310V70q-40 12-80 2t-90 6t-130-4Z', { fill: '#e6dcb8', c: '#8a7a50', w: 1.6 });
  o += T(160, 40, '육지', { size: 14 }) + T(160, 134, '바다', { size: 14, fill: NAVY }) + T(62, 70, '해안', { size: 12.5 });
  o += A(330, 52, 330, 22, { w: 2 }) + T(330, 66, '북', { size: 12.5 }) + A(316, 110, 342, 110, { w: 2 }) + T(330, 126, '동', { size: 12.5 });
  return svg(348, 190, o);
};

const RAW = {
  d1Lat, d1TS1, d1TS2, d1TSProf, d1O2, d1Gyre, d1Atl, e1Salt, e1TS, e1O2,
  d2Warm, d2Chart, d2Sat, d2Ty, d2Cell, e2Low, e2Track, e2Rain, e2Winter,
  d3Coast, d3Equator, d3Enso, d3SOI, d3Orbit, d3CO2, e3SST, e3Orbit, e3Sea,
  x1Prof, x4TS, x6O2, x7Korea, x10Cold, x12Ty, x14Track, x17Mt, x18Low, x20Pac, x21SST, x23Obs, y1TS, y6Coast,
};
export const FIGQ = Object.fromEntries(Object.entries(RAW).map(([k, f]) => [k, fitQ(f, 340)]));
