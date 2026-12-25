// 탐구·유형·문항 그림. 답에 해당하는 이름·값·방향은 그림에 쓰지 않는다. 좁은 단에 들어가므로 viewBox를 작게 잡아 글자를 키운다.
import { C, svg, txt } from '../../textbook/figures.js';
import { SHOTS } from './m12-u03.shots.js';
import { rnd, INK, RED, GRN, SKY, r1, T, W, A, L, P, O, R, lead, pos, arcD, arcA, clipC, clipR, moon3d, image, pic, photo, phase, half, earthTop, sun, star, horizon, zodiac, PROJ, sunRays, dusk, shadows, eclipseFrame, GROW } from './m12-u03.fig-c.js';

const soft = C.soft;
const S = (x, y, s, o = {}) => txt(r1(x), r1(y), s, { size: 12, w: 600, fill: soft, ...o });
const vt = (x, y, s) => `<g transform="translate(${x} ${y}) rotate(-90)">${txt(0, 0, s, { size: 12, w: 700 })}</g>`;
// 그래프 틀: xs·ys는 눈금, fx·fy는 값 → 비율(0~1)
const graph = ({ w, h, l = 46, r = 12, t = 14, b = 40, xs, ys, fx, fy, xl = v => v, yl = v => v, xname, yname }) => {
  const X = v => l + (w - l - r) * fx(v), Y = v => h - b - (h - b - t) * fy(v);
  let g = '';
  ys.forEach(v => { g += L(l, Y(v), w - r, Y(v), { color: C.line, w: 0.8 }) + S(l - 5, Y(v) + 4, yl(v), { anchor: 'end' }); });
  xs.forEach(v => { g += L(X(v), t, X(v), h - b, { color: C.line, w: 0.8 }) + S(X(v), h - b + 15, xl(v)); });
  g += L(l, t - 4, l, h - b, { w: 1.4 }) + L(l, h - b, w - r + 4, h - b, { w: 1.4 });
  if (xname) g += txt((l + w - r) / 2, h - 6, xname, { size: 12, w: 700 });
  if (yname) g += vt(13, (t + h - b) / 2, yname);
  return { g, X, Y };
};
const lin = (a, b) => v => (v - a) / (b - a);
const range = (a, b, d) => Array.from({ length: Math.round((b - a) / d) + 1 }, (_, i) => +(a + i * d).toFixed(2));
const dot = (x, y, r = 3.8) => O(x, y, r, INK, '#fff', 0.8);
const dashedO = (cx, cy, rx, ry, rot = 0) => `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${r1(cx)} ${r1(cy)})" fill="none" stroke="${soft}" stroke-width="1.3" stroke-dasharray="5 3"/>`;

// ── 01
const i1Axes = () => svg(300, 230, graph({ w: 300, h: 230, xs: range(0, 12, 2), ys: range(0, 350, 50), fx: lin(0, 12), fy: lin(0, 350), xname: '반지름(지구 = 1)', yname: '질량(지구 = 1)' }).g);
const q1Planets = () => svg(360, 118, pic('mars', 42, 50, 64).g + pic('saturn', 140, 50, 118).g + pic('mercury', 236, 50, 60).g + pic('jupiter', 318, 50, 76).g + [42, 140, 236, 318].map((x, i) => T(x, 110, 'ABCD'[i], { size: 14 })).join(''));
const q1Scatter = () => {
  const q = graph({ w: 320, h: 240, xs: range(0, 12, 2), ys: [0.01, 0.1, 1, 10, 100, 1000], fx: lin(-1.5, 12), fy: v => (Math.log10(v) + 2) / 5, xname: '반지름(지구 = 1)', yname: '질량(지구 = 1)' });
  const mid = [q.X(7.4), (q.Y(318) + q.Y(14.5)) / 2];
  return svg(320, 240, q.g + dashedO(q.X(0.7), (q.Y(1) + q.Y(0.055)) / 2, 23, 40) + dashedO(mid[0], mid[1], 97, 40, -16) + GROW.map(([a, b]) => dot(q.X(a), q.Y(b))).join('')
    + T(q.X(0.7) + 36, q.Y(0.12), '㉠', { size: 14 }) + T(q.X(7.2), q.Y(5), '㉡', { size: 14 }));
};
const n1Two = () => svg(320, 130, pic('jupiter', 62, 56, 100).g + pic('saturn', 220, 56, 184).g + T(62, 124, '(가)', { size: 13 }) + T(220, 124, '(나)', { size: 13 }));
const q1Temp = () => {
  const q = graph({ w: 320, h: 230, xs: range(0, 6, 1), ys: range(-200, 500, 100), fx: lin(0, 6), fy: lin(-200, 500), xname: '태양에서의 거리(지구 = 1)', yname: '평균 온도(℃)' });
  const pts = [[0.39, 170, -2, -8], [0.72, 460, 11, 0], [1.0, 15, 10, -5], [1.5, -60, 11, -3], [5.2, -110, 0, -9]];
  return svg(320, 230, q.g + pts.map(([a, b, dx, dy], i) => dot(q.X(a), q.Y(b)) + T(q.X(a) + dx, q.Y(b) + dy, 'ABCDE'[i], { size: 13 })).join(''));
};
const q1Comet = () => {
  const cx = 162, cy = 82, a = 132, b = 58, fx = cx - Math.sqrt(a * a - b * b);
  const at = t => [cx + a * Math.cos(t * Math.PI / 180), cy - b * Math.sin(t * Math.PI / 180)];
  let g = `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" fill="none" stroke="#8d846f" stroke-width="1.1" stroke-dasharray="5 4"/>` + sun(fx, cy, 11) + S(fx + 14, cy + 4, '태양', { anchor: 'start' });
  [[0, 'A', 14, 4], [80, 'B', 0, -10], [180, 'C', -13, 4], [265, 'D', 0, 20]].forEach(([t, n, dx, dy]) => { const [x, y] = at(t); g += O(x, y, 5, '#cfe7fb', INK, 1.1) + T(x + dx, y + dy, n, { size: 13 }); });
  return svg(320, 166, g + arcA(cx, cy, 34, 35, 110, soft, 1.5) + S(cx + 8, cy - 8, '진행 방향', { anchor: 'start' }));
};
const n1Belt = () => {
  const sx = 16, cy = 66, k = 55;
  let g = '';
  [[1, '지구', '1'], [1.5, '화성', '1.5'], [5.2, '목성', '5.2']].forEach(([d, n, v]) => { const a = Math.min(60, Math.asin(Math.min(1, 56 / (d * k))) * 180 / Math.PI); g += P(arcD(sx, cy, d * k, -a, a), { color: '#8d846f', w: 1.2 }); g += T(sx + d * k, n === '화성' ? 40 : cy - 10, n); });
  for (let i = 0; i < 170; i++) { const r = 2.7 * k + rnd(i) * 26 - 13, a = -22 + rnd(i + 500) * 44; const [x, y] = pos(sx, cy, r, a); g += O(x, y, 0.8 + rnd(i + 900) * 1.3, '#6f654f', 'none', 0); }
  g += sun(sx, cy, 12) + T(sx + 2, cy - 20, '태양');
  g += L(sx, 134, sx + 5.2 * k, 134, { w: 1.2 }) + [0, 1, 1.5, 2.7, 5.2].map(d => L(sx + d * k, cy, sx + d * k, 134, { color: soft, w: 0.7, dash: '2 3' }) + L(sx + d * k, 130, sx + d * k, 138, { w: 1.2 }) + T(sx + d * k, 152, d)).join('') + T(160, 170, '태양에서의 거리(지구 = 1)');
  return svg(320, 176, g);
};
const d1Radius = () => {
  const q = graph({ w: 320, h: 210, b: 30, xs: [], ys: range(0, 12, 2), fx: lin(0, 4), fy: lin(0, 12), yname: '반지름(지구 = 1)' });
  return svg(320, 210, q.g + [['P', 0.95], ['Q', 0.53], ['R', 11.2], ['S', 3.9]].map(([n, v], i) => { const x = q.X(i + 0.5); return R(x - 18, q.Y(v), 36, q.Y(0) - q.Y(v), '#8a9c8f', 1, INK) + T(x, q.Y(v) - 5, v) + txt(r1(x), 198, n, { size: 13, w: 800 }); }).join(''));
};
const d1Density = () => {
  const q = graph({ w: 320, h: 230, xs: range(0, 12, 2), ys: range(0, 6, 1), fx: lin(-1.5, 12.2), fy: lin(0, 6), xname: '반지름(지구 = 1)', yname: '평균 밀도(g/cm³)' });
  const pts = [['A', 0.38, 5.4, -6, -8], ['B', 0.95, 5.2, -2, 18], ['C', 1.0, 5.5, 8, -7], ['D', 11.2, 1.3, 0, -9], ['E', 9.4, 0.7, 0, -9], ['F', 3.9, 1.6, 0, -9]];
  return svg(320, 230, q.g + dashedO(q.X(0.72), q.Y(5.35), 27, 30) + dashedO(q.X(7.55), q.Y(1.3), 90, 30, 0) + pts.map(([n, a, b, dx, dy]) => dot(q.X(a), q.Y(b)) + T(q.X(a) + dx, q.Y(b) + dy, n, { size: 13 })).join('')
    + T(q.X(0.72) + 40, q.Y(5.3), '㉠', { size: 14 }) + T(q.X(7.2), q.Y(2.5), '㉡', { size: 14 }));
};
const d1Small = () => {
  const comet = R(4, 4, 104, 80, SKY) + clipR(4, 4, 104, 80, P('M34 62L100 8L108 30z', { color: 'none', fill: '#9cc4e4', op: 0.75 }) + O(34, 62, 11, '#cfe7fb', 'none', 0, 'opacity=".8"') + O(34, 62, 5, '#6d7b8a', '#fff', 0.8));
  const rock = R(118, 4, 104, 80, SKY) + pic('asteroid', 170, 44, 84).g;
  const moon = R(232, 4, 104, 80, SKY) + pic('jupiter', 272, 46, 44).g + `<ellipse cx="272" cy="46" rx="48" ry="22" fill="none" stroke="#aab4d4" stroke-width="1" stroke-dasharray="4 3"/>` + pic('mercury', 316, 37, 13).g;
  return svg(340, 108, comet + rock + moon + lead(56, 90, 36, 66) + T(56, 104, '㉠', { size: 14 }) + T(170, 104, '㉡', { size: 14 }) + lead(316, 90, 316, 43) + T(316, 104, '㉢', { size: 14 }));
};

// ── 02
const sunSpot = (cx, cy, rr, u, v, k = 1) => sun(cx, cy, rr) + O(cx + u * rr, cy + v * rr, 6.5 * k, '#a5520f', 'none', 0) + O(cx + u * rr, cy + v * rr, 3.5 * k, '#3a1a06', 'none', 0);
const spotRow = labels => labels.map((n, i) => { const cx = 58 + i * 112; return sunSpot(cx, 56, 46, [-0.6, -0.02, 0.56][i], 0.12) + T(cx - 42, 112, '동', { fill: soft }) + T(cx + 42, 112, '서', { fill: soft }) + T(cx, 122, n, { size: 13 }); }).join('');
const q2Spots = () => svg(340, 126, spotRow(['(가)', '(나)', '(다)']));
const d2Spots = () => svg(340, 126, spotRow(['5월 1일', '5월 4일', '5월 7일']));
const smooth = pts => x => { let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++; const [a, b] = [pts[i], pts[i + 1]], u = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * u)) / 2; };
const curve = (q, pts, x0, x1) => { const f = smooth(pts); return P('M' + range(x0, x1, 0.25).map(x => `${r1(q.X(x))} ${r1(q.Y(f(x)))}`).join('L'), { color: INK, w: 2 }); };
const q2Graph = () => {
  const q = graph({ w: 320, h: 200, xs: range(0, 30, 5), ys: range(0, 200, 50), fx: lin(0, 30), fy: lin(0, 200), xname: '시간(년)', yname: '흑점 수(개)' });
  const ticks = range(0, 30, 1).map(v => L(q.X(v), q.Y(0), q.X(v), q.Y(0) + 3.5)).join('');
  return svg(320, 200, q.g + ticks + curve(q, [[0, 12], [4, 160], [10, 8], [15, 150], [21, 10], [26, 170], [30, 40]], 0, 30));
};
const d2Cycle = () => {
  const q = graph({ w: 320, h: 190, xs: [], ys: range(0, 200, 50), fx: lin(-1, 13), fy: lin(0, 200), b: 30, xname: '시간(눈금 한 칸: 1년)', yname: '흑점 수(개)' });
  const ticks = range(0, 12, 1).map(v => L(q.X(v), q.Y(0), q.X(v), q.Y(0) + 5)).join('');
  return svg(320, 190, q.g + ticks + curve(q, [[-1, 25], [0, 10], [5, 165], [11, 12], [13, 60]], -1, 13)
    + [[0, 10, 'A'], [5, 165, 'B'], [11, 12, 'C']].map(([a, b, n]) => dot(q.X(a), q.Y(b)) + T(q.X(a), q.Y(b) - 9, n, { size: 13 })).join(''));
};
const n2Photo = () => {
  const p = pic('sun-granule', 130, 93, 254), a = p.at('granule'), b = p.at('spot');
  return svg(300, 186, clipR(3, 4, 254, p.h, p.g, 8) + lead(266, a[1], a[0], a[1]) + T(280, a[1] + 5, '㉠', { size: 15 }) + lead(266, 140, b[0] + 6, b[1] + 6) + T(280, 145, '㉡', { size: 15 }));
};
const panels = list => list.map(([g, n], i) => g + T(43 + i * 85, 101, n, { size: 13 })).join('');
const q2Atmos = () => svg(340, 108, panels([
  [R(2, 2, 82, 82, '#06070d') + pic('sun-disk', 43, 43, 72).g, '(가)'], [photo('chromo', 87, 2, 82, 82), '(나)'], [photo('corona', 172, 2, 82, 82), '(다)'], [photo('prominence', 257, 2, 82, 82), '(라)']]));
const d2Atmos = () => {
  const lim = pic('limb', 128, 43, 132), fl = pic('flare', 298, 43, 82), pr = lim.at('prom'), f = fl.at('flare');
  return svg(340, 108, panels([
    [photo('chromo', 2, 2, 82, 82) + A(22, 50, 49.5, 26.5, '#fff', 1.6), '(가)'],
    [clipR(87, 2, 82, 82, lim.g) + A(158, 14, pr[0] + 5, pr[1] - 1, '#fff', 1.6), '(나)'],
    [photo('corona', 172, 2, 82, 82) + A(246, 74, 232, 60, '#ffd54a', 1.8), '(다)'],
    [clipR(257, 2, 82, 82, fl.g) + A(328, 14, f[0] + 8, f[1] - 4, '#fff', 1.6), '(라)']]));
};
const letters = (p, list) => list.map(([n, part, x, y]) => { const q = p.at(part), dx = q[0] - x, dy = q[1] - y, d = Math.hypot(dx, dy); return lead(x + dx / d * 9, y + dy / d * 9, q[0], q[1]) + O(x, y, 10, '#fff', INK, 1.2) + txt(x, y + 4.5, n, { size: 13, w: 800 }); }).join('');
const n2Scope = () => {
  const s = SHOTS.telescope, w = 250, h = w * s.h / s.w, p = { at: a => [r1(40 + s.at[a][0] * w), r1(4 + s.at[a][1] * h)] };
  return svg(300, 232, image('telescope', 40, 4, w, h) + letters(p, [['A', 'obj', 262, 30], ['B', 'finder', 66, 22], ['C', 'eye', 16, 114], ['D', 'weight', 214, 122], ['E', 'tripod', 232, 190]]));
};
const i2Scope = () => {
  const p = PROJ(14, 4, 286);
  return svg(300, 232, p.g + letters(p, [['A', 'obj', 268, 40], ['B', 'finder', 112, 16], ['C', 'eye', 52, 66], ['D', 'plate', 34, 196], ['E', 'tripod', 250, 188]]));
};

// ── 03
const i3Zodiac = () => svg(300, 300, zodiac(150, 150, 120, { size: 12 }) + O(150, 150, 52, 'none', '#8d846f', 1, 'stroke-dasharray="4 3"') + sun(150, 150, 20) + T(150, 186, '태양', { size: 12 }));
const t3Zodiac = () => svg(300, 300, zodiac(150, 150, 120, { size: 13 }) + sun(150, 150, 26) + T(150, 194, '태양', { size: 13 }) + S(150, 108, '태양이 지나는 달', { size: 13 }));
const i4Model = () => {
  const p = pic('lab-room-top', 150, 109, 300);
  const at = [['(가)', 'p0', 0, -20], ['(나)', 'p1', -30, 4], ['(다)', 'p2', 0, -20], ['(라)', 'p3', -30, 4]];
  const lamp = p.at('lamp'), me = p.at('me');
  return svg(300, 220, clipR(0, 0, 300, p.h, p.g, 8) + at.map(([n, k, dx, dy]) => { const q = p.at(k); return W(q[0] + dx, q[1] + dy, n, { size: 13 }); }).join('')
    + W(lamp[0], lamp[1] + 28, '전등') + W(me[0], me[1] + 30, '나'));
};
const polar = (x, y) => star(x, y, 8, '#ffd54a') + W(x, y + 22, '북극성');
const q3Dipper = () => {
  const cx = 150, cy = 150, a = pos(cx, cy, 112, 90), b = pos(cx, cy, 112, 135);
  return svg(260, 196, R(0, 0, 260, 196, SKY, 8) + L(cx, cy, ...a, { color: '#aab4d4', dash: '4 3' }) + L(cx, cy, ...b, { color: '#aab4d4', dash: '4 3' }) + P(arcD(cx, cy, 112, 90, 135), { color: '#8f9bc4', w: 1, dash: '2 3' })
    + P(arcD(cx, cy, 36, 90, 135), { color: '#ffd54a', w: 1.6 }) + W(cx - 24, cy - 46, '45°', { fill: '#ffd54a', size: 13 })
    + star(...a, 6) + W(a[0] + 16, a[1] + 5, 'A', { size: 14 }) + star(...b, 6) + W(b[0] - 16, b[1] + 3, 'B', { size: 14 }) + polar(cx, cy));
};
const q3Trail = () => {
  const cx = 130, cy = 112;
  let g = R(0, 0, 260, 224, SKY, 8);
  [[30, 200], [44, 320], [60, 70], [76, 160], [90, 265], [98, 10], [64, 235], [86, 100]].forEach(([r, a]) => { g += P(arcD(cx, cy, r, a, a + 60), { color: '#fff', w: 1.8 }); });
  const [r, a] = [98, 10], p0 = pos(cx, cy, r, a), p1 = pos(cx, cy, r, a + 60);
  g += L(cx, cy, ...p0, { color: '#ffd54a', dash: '4 3' }) + L(cx, cy, ...p1, { color: '#ffd54a', dash: '4 3' }) + P(arcD(cx, cy, 20, a, a + 60), { color: '#ffd54a', w: 1.6 });
  const l = pos(cx, cy, 40, a + 30);
  return svg(260, 224, g + W(l[0] + 3, l[1] + 3, '60°', { fill: '#ffd54a', size: 13 }) + star(cx, cy, 6, '#ffd54a') + W(cx - 2, cy + 20, '북극성'));
};
const q3Sky = () => {
  const panel = (i, name) => {
    const x = 2 + i * 90, w = 86, cx = x + 43;
    let g = R(x, 2, w, 90, SKY, 6), m = '';
    if (name === 'north') { [13, 24, 35].forEach((r, k) => { m += arcA(cx, 40, r, 20 + k * 100, 130 + k * 100, '#fff', 1.6); }); m += star(cx, 40, 4, '#ffd54a'); }
    if (name === 'east') [[14, 56], [34, 70], [42, 40]].forEach(([u, v]) => { m += A(x + u, v, x + u + 28, v - 28, '#fff', 1.6); });
    if (name === 'west') [[14, 14], [36, 36], [44, 10]].forEach(([u, v]) => { m += A(x + u, v, x + u + 28, v + 28, '#fff', 1.6); });
    if (name === 'south') [80, 98, 116].forEach(r => { m += arcA(cx, 134, r, 112, 68, '#fff', 1.6); });
    return g + m + clipR(x, 2, w, 90, horizon(x, 82, w, 14), 6) + T(cx, 110, ['(가)', '(나)', '(다)', '(라)'][i], { size: 13 });
  };
  return svg(362, 114, ['south', 'west', 'east', 'north'].map((n, i) => panel(i, n)).join(''));
};
const q3Arc = () => {
  const cx = 130, cy = 108;
  let g = R(0, 0, 260, 210, SKY, 8);
  [[36, 190], [56, 330], [74, 120], [88, 40]].forEach(([r, a]) => { g += P(arcD(cx, cy, r, a, a + 30), { color: '#fff', w: 1.8 }) + O(...pos(cx, cy, r, a), 3.4, SKY, '#fff', 1.4) + O(...pos(cx, cy, r, a + 30), 3.8, '#fff', '#fff', 1); });
  const p0 = pos(cx, cy, 88, 40), p1 = pos(cx, cy, 88, 70);
  g += L(cx, cy, ...p0, { color: '#ffd54a', dash: '4 3' }) + L(cx, cy, ...p1, { color: '#ffd54a', dash: '4 3' }) + P(arcD(cx, cy, 24, 40, 70), { color: '#ffd54a', w: 1.6 });
  const l = pos(cx, cy, 48, 55);
  return svg(260, 210, g + W(l[0], l[1] + 4, '30°', { fill: '#ffd54a', size: 13 }) + W(p0[0] + 22, p0[1] + 6, '처음') + W(p1[0] + 6, p1[1] - 9, '나중') + star(cx, cy, 6, '#ffd54a') + W(cx - 2, cy + 20, '북극성'));
};
const q3Angle = () => {
  const q = graph({ w: 280, h: 210, xs: range(0, 6, 1), ys: range(0, 90, 15), fx: lin(0, 6), fy: lin(0, 90), xname: '걸린 시간(시간)', yname: '별이 돈 각(°)' });
  return svg(280, 210, q.g + L(q.X(0), q.Y(0), q.X(6), q.Y(90), { w: 1.8 }) + [1, 2, 3, 4, 6].map(v => dot(q.X(v), q.Y(15 * v))).join(''));
};
const q3West = () => {
  const panel = (i, label) => {
    const x = 2 + i * 120, w = 116, sx = x + 92, hy = 88;
    const cx = x + [34, 50, 68][i], cy = [34, 50, 68][i];
    const pts = [[-20, -6], [-6, -14], [6, -2], [18, -8], [6, 12]];
    const c = P('M' + pts.map(([a, b]) => `${cx + a} ${cy + b}`).join('L'), { color: '#8fa6d8', w: 1 }) + pts.map(([a, b]) => star(cx + a, cy + b, 3.4)).join('');
    return R(x, 2, w, 108, '#2c3c6b', 6) + clipR(x, 2, w, 108, `<ellipse cx="${sx}" cy="${hy + 8}" rx="40" ry="26" fill="#e98a45" opacity=".6"/>`, 6) + c + R(x, hy, w, 22, '#0b0e18', 0) + O(sx, hy + 11, 9, 'none', '#ffd54a', 1.6, 'stroke-dasharray="3 2"') + W(sx - 26, hy + 15, '태양') + T(x + w / 2, 128, label, { size: 13 });
  };
  return svg(362, 132, ['1일', '16일', '31일'].map((n, i) => panel(i, n)).join(''));
};
const conBox = (x, y, n) => R(x - 22, y - 16, 44, 32, SKY, 8) + star(x - 9, y - 5, 3) + star(x + 11, y + 6, 2.4) + W(x + 2, y + 5, n, { size: 14 });
const ringBase = (cx, cy, rr, marks) => O(cx, cy, rr, 'none', '#8d846f', 1.2) + conBox(cx, cy - 108, marks[0]) + conBox(cx + 112, cy, marks[1]) + conBox(cx, cy + 108, marks[2]) + conBox(cx - 112, cy, marks[3]) + sun(cx, cy, 20) + T(cx, cy + 34, '태양');
const q3Orbit = () => svg(270, 254, ringBase(135, 127, 62, ['㉡', '㉢', '㉣', '㉠']) + earthTop(197, 127, 11, 180) + T(196, 105, '지구 A'));
const n5Ring = () => svg(270, 254, ringBase(135, 127, 62, ['㉠', '㉡', '㉢', '㉣']) + earthTop(73, 127, 11, 0) + T(74, 105, '지구 B'));
const q3Dirs = () => {
  const cx = 112, cy = 110, rr = 72, ex = cx + rr;
  let g = O(cx, cy, rr, 'none', '#8d846f', 1.2) + sun(cx, cy, 24) + T(cx, cy + 40, '태양') + earthTop(ex, cy, 17, 180) + S(ex + 46, cy + 4, '지구');
  g += arcA(ex, cy, 30, 40, 140, RED, 2) + T(ex + 30, cy - 30, '㉠', { size: 14, fill: RED }) + arcA(ex, cy, 30, 320, 220, RED, 2) + T(ex + 30, cy + 40, '㉡', { size: 14, fill: RED });
  g += arcA(cx, cy, rr + 14, 100, 160, INK, 2) + T(...pos(cx, cy, rr + 27, 130), '㉢', { size: 14 }) + arcA(cx, cy, rr + 14, 260, 200, INK, 2) + T(...pos(cx, cy, rr + 27, 230), '㉣', { size: 14 });
  return svg(270, 220, g);
};
const DIPPER = [[52, 8], [34, -4], [18, -4], [2, -6], [-2, -26], [-32, -26], [-28, -4]];
const d3Dipper = () => {
  const cx = 160, cy = 222;
  let g = R(0, 0, 300, 262, SKY, 8);
  for (let a = 30; a <= 150; a += 30) g += L(cx, cy, ...pos(cx, cy, 200, a), { color: '#3c496f', w: 0.8 });
  const base = DIPPER.map(([u, v]) => [cx + u, cy - 160 + v]);
  const rot = ([x, y]) => { const r = Math.hypot(x - cx, y - cy), a = Math.atan2(cy - y, x - cx) * 180 / Math.PI; return pos(cx, cy, r, a + 30); };
  [[base, 'A', 14, -30, '#9fb4e6', '0'], [base.map(rot), 'B', -34, -14, '#f0a36b', '5 2']].forEach(([pts, n, dx, dy, color, dash]) => {
    g += P('M' + [...pts, pts[3]].map(q => q.map(r1).join(' ')).join('L'), { color, w: 1.5, dash }) + pts.map(q => star(q[0], q[1], 4.5)).join('');
    g += L(cx, cy, ...pts[0], { color: '#ffd54a', w: 1, dash: '4 3' }) + W((n === 'A' ? pts[3] : pts[5])[0] + dx, (n === 'A' ? pts[3] : pts[5])[1] + dy, n, { size: 15, fill: n === 'A' ? '#c9d6ff' : '#ffc08f' });
  });
  return svg(300, 262, g + star(cx, cy, 8, '#ffd54a') + W(cx, cy + 24, '북극성'));
};
const d3Ecliptic = () => {
  const cx = 170, cy = 330, rr = 250;
  let g = R(0, 0, 340, 180, SKY, 8) + P(arcD(cx, cy, rr, 55, 125), { color: '#ffd54a', w: 1.4, dash: '6 4' }) + W(cx, 160, '황도', { fill: '#ffd54a' });
  [[62, '(가)'], [90, '(나)'], [118, '(다)']].forEach(([a, n]) => { const [x, y] = pos(cx, cy, rr, a); g += con3(x, y - 24) + W(x, y - 48, n, { size: 14 }); });
  [62, 118].forEach(a => { g += O(...pos(cx, cy, rr, a), 10, 'none', '#ffd54a', 1.4, 'stroke-dasharray="3 2"'); });
  g += sun(...pos(cx, cy, rr, 90), 13) + arcA(cx, cy, rr - 20, 66, 84, '#fff', 2) + arcA(cx, cy, rr - 20, 96, 114, '#fff', 2);
  return svg(340, 180, g + W(318, 162, '서', { size: 13 }) + W(22, 162, '동', { size: 13 }));
};
const con3 = (x, y) => { const pts = [[-20, 4], [-7, -8], [5, 3], [19, -5]]; return P('M' + pts.map(([a, b]) => `${r1(x + a)} ${r1(y + b)}`).join('L'), { color: '#8fa6d8', w: 1 }) + pts.map(([a, b]) => star(x + a, y + b, 3.4)).join(''); };

// ── 04
const moonRing = (cx, cy, rr) => O(cx, cy, rr, 'none', '#8d846f', 1, 'stroke-dasharray="4 4"') + earthTop(cx, cy, 20) + T(cx, cy + 36, '지구');
const q4Orbit = () => {
  const cx = 118, cy = 120;
  let g = moonRing(cx, cy, 76);
  for (let i = 0; i < 8; i++) { const a = i * 45; g += half(...pos(cx, cy, 76, a), 11) + T(...pos(cx, cy + 4.5, 99, a), 'ABCDEFGH'[i], { size: 13 }); }
  return svg(290, 240, g + sunRays(282, 236, [70, 100, 140, 170]) + T(260, 52, '햇빛', { fill: '#a5650c', size: 13 }));
};
const q4Eclipse = () => {
  const cx = 112, cy = 100;
  let g = moonRing(cx, cy, 66);
  [0, 90, 180, 270].forEach((a, i) => { g += half(...pos(cx, cy, 66, a), 11) + T(...pos(cx, cy + 4.5, 88, a), 'ABCD'[i], { size: 13 }); });
  return svg(280, 204, g + sunRays(274, 222, [60, 100, 140]) + T(248, 40, '햇빛', { fill: '#a5650c', size: 13 }));
};
const d4Orbit = () => {
  const cx = 140, cy = 112;
  return svg(280, 196, moonRing(cx, cy, 72) + half(cx, cy - 72, 12) + T(cx - 26, cy - 72, 'P', { size: 14 }) + half(cx - 72, cy, 12) + T(cx - 98, cy + 5, 'Q', { size: 14 })
    + sunRays(276, 228, [70, 112, 154]) + T(252, 50, '햇빛', { fill: '#a5650c', size: 13 }));
};
const skyLabels = (y, w) => W(w * 0.13, y, '동', { size: 13 }) + W(w * 0.5, y, '남', { size: 13 }) + W(w * 0.87, y, '서', { size: 13 });
const q4Evening = () => {
  const crescent = `<g transform="rotate(30 284 92)">${moon3d(1, 284, 92, 18)}</g>`;
  return svg(340, 162, dusk(0, 0, 340, 162) + crescent + W(284, 66, 'A', { size: 15 }) + moon3d(2, 170, 40, 18) + W(200, 44, 'B', { size: 15 }) + moon3d(4, 56, 92, 18) + W(56, 66, 'C', { size: 15 }) + skyLabels(155, 340));
};
const q4South = () => svg(260, 160, dusk(0, 0, 260, 160) + moon3d(2, 130, 48, 24) + skyLabels(153, 260));
const q4Shapes = () => svg(362, 98, R(1, 1, 360, 72, SKY, 8) + [45, 90, 180, 270, 315].map((e, i) => { const x = 37 + i * 72; return phase(x, 37, 25, e) + T(x, 92, ['(가)', '(나)', '(다)', '(라)', '(마)'][i], { size: 13 }); }).join(''));
const q4Shadow = () => {
  const y = 76, s = shadows(34, 32, 190, 13, y, 290, 290);
  const py = y - 24, px = 310 - Math.sqrt(36 * 36 - 24 * 24);
  return svg(360, 148, sun(34, y, 32) + s.penumbra + s.umbra + s.lines + O(190, y, 13, '#b9b6ae', INK, 1.1) + earthTop(310, y, 36, 180) + clipC(310, y, 36, s.penumbra + s.umbra) + O(310, y, 36, 'none', INK, 1.1)
    + lead(250, 20, px, py) + O(246, 17, 10, '#fff', INK, 1.2) + txt(246, 21.5, '㉠', { size: 13, w: 800 }) + T(34, 126, '태양') + T(190, 52, '달') + T(310, 130, '지구'));
};
const q4LunarPos = () => {
  const y = 62, s = shadows(32, 30, 188, 21, y, 306, 292);
  return svg(320, 128, sun(32, y, 30) + s.penumbra + s.umbra + s.lines + earthTop(188, y, 21, 180) + O(272, y, 8, '#8f8c86', INK, 1.1) + T(32, 114, '태양') + T(188, 104, '지구') + W(294, y + 4, '달'));
};
const q4Umbra = () => {
  const cx = 160, cy = 82;
  let g = R(0, 0, 340, 164, SKY, 8) + O(cx, cy, 80, '#3d466b', '#9aa4c8', 1, 'stroke-dasharray="4 3"') + O(cx, cy, 43, '#05060b', '#9aa4c8', 1);
  [[236, '(가)'], [204, '(나)'], [160, '(다)'], [117, '(라)']].forEach(([x, n]) => { g += O(x, cy - 6, 13, '#cfccc3', '#fff', 1) + W(x, cy + 24, n, { size: 13 }); });
  return svg(340, 164, g + A(274, cy - 44, 232, cy - 50, '#ffd54a', 2) + W(304, cy - 40, '달의 이동', { fill: '#ffd54a' })
    + L(94, 30, 62, 20, { color: '#fff' }) + W(40, 18, '반그림자') + L(146, 118, 66, 146, { color: '#fff' }) + W(40, 150, '본그림자'));
};
const d4SolarSeq = () => svg(340, 132, [0.65, 0, -0.65].map((dx, i) => eclipseFrame(3 + i * 114, 3, 106, dx) + T(56 + i * 114, 126, ['(가)', '(나)', '(다)'][i], { size: 13 })).join(''));

// ── 융합·평가·도전
const shot = (name = 'sun-disk') => { const s = SHOTS[name], h = Math.round(300 * s.h / s.w); return svg(300, h, image(name, 0, 0, 300, h)); };
const steamPluto = () => {
  const xs = [52, 148, 250, 352, 436], rows = [['천체', '지름(km)', '태양에서의 거리', '공전 주기', '위성'], ['수성', '약 4880', '0.39', '약 88일', '0'], ['명왕성', '약 2380', '약 39', '약 248년', '5'], ['에리스', '약 2330', '약 68', '약 560년', '1']];
  let g = photo('probe-pluto', 0, 0, 480, 299, 10) + R(0, 309, 480, 26, '#e8e2d2') + R(0, 361, 480, 26, '#fdf6e3');
  rows.forEach((row, i) => { g += row.map((v, j) => txt(xs[j], 327 + i * 26, v, { size: 13, w: i && j ? 600 : 800 })).join('') + L(0, 335 + i * 26, 480, 335 + i * 26, { color: '#c9bfa6' }); });
  return svg(480, 434, g + txt(474, 428, '태양에서의 거리는 지구를 1로 한 값', { size: 11.5, fill: C.soft, anchor: 'end' }));
};
const n5Orbits = () => {
  const sx = 14, cy = 100;
  const arc = r => Math.min(62, Math.asin(Math.min(1, 92 / r)) * 180 / Math.PI);
  let g = '';
  [[31, 49], [86, 96], [128, 158], [202, 226], [318, 346]].forEach(([a, b], i) => {
    const t = arc(b), [x0, y0] = pos(sx, cy, b, t), [x1, y1] = pos(sx, cy, b, -t), [x2, y2] = pos(sx, cy, a, -t), [x3, y3] = pos(sx, cy, a, t);
    g += `<path d="M${r1(x0)} ${r1(y0)}A${b} ${b} 0 0 1 ${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}A${a} ${a} 0 0 0 ${r1(x3)} ${r1(y3)}z" fill="#e6ddc6" stroke="#b3a78a" stroke-width=".8"/>`;
    g += T(sx + (a + b) / 2, cy + 5, 'ABCDE'[i], { size: 14 });
  });
  [40, 60, 79, 106, 184, 252, 280, 304].forEach(r => { g += P(arcD(sx, cy, r, -arc(r), arc(r)), { color: INK, w: 1.1 }); });
  const m = pos(sx, cy, 106, 48), j = pos(sx, cy, 184, 27);
  g += sun(sx, cy, 13) + lead(m[0] + 14, 13, ...m) + T(m[0] + 18, 14, '화성', { anchor: 'start' }) + lead(j[0] + 14, 13, ...j) + T(j[0] + 18, 14, '목성', { anchor: 'start' }) + T(sx + 4, cy + 30, '태양', { anchor: 'start' });
  return svg(380, 196, g);
};
const n5Corona = () => {
  const p = pic('corona', 120, 120, 236), c = p.at('corona');
  return svg(280, 240, clipR(2, 2, 236, 236, p.g, 8) + L(c[0], c[1], 248, 44, { color: '#fff', w: 1.4 }) + L(238, 49, 248, 44, { w: 1.4 }) + O(c[0], c[1], 3, '#fff', INK, 1) + O(260, 40, 12, '#fff', INK, 1.2) + txt(260, 45, '㉠', { size: 14, w: 800 }));
};
const starGrid = (cx, cy, rr, step) => { let g = O(cx, cy, rr, 'none', '#3c496f', 1); for (let a = 0; a < 360; a += step) g += L(cx, cy, ...pos(cx, cy, rr, a), { color: '#3c496f', w: 0.8 }); return g; };
const n5North = () => {
  const cx = 130, cy = 120, a = pos(cx, cy, 88, 60), b = pos(cx, cy, 88, 90);
  return svg(260, 232, R(0, 0, 260, 232, SKY, 8) + starGrid(cx, cy, 88, 30) + L(cx, cy, ...a, { color: '#ffd54a', w: 1.2 }) + L(cx, cy, ...b, { color: '#ffd54a', w: 1.2 })
    + star(...a, 7) + W(a[0] + 15, a[1] - 3, '㉠', { size: 15 }) + star(...b, 7) + W(b[0], b[1] - 11, '㉡', { size: 15 }) + star(cx, cy, 8, '#ffd54a') + W(cx, cy + 24, '북극성'));
};
const x2Polaris = () => {
  const cx = 130, cy = 120, a = pos(cx, cy, 88, 90), b = pos(cx, cy, 88, 165);
  return svg(260, 232, R(0, 0, 260, 232, SKY, 8) + starGrid(cx, cy, 88, 15) + L(cx, cy, ...a, { color: '#ffd54a', w: 1.4 }) + L(cx, cy, ...b, { color: '#ffd54a', w: 1.4 })
    + star(...a, 7) + W(a[0], a[1] - 12, 'P (처음)') + star(...b, 7) + W(b[0] + 2, b[1] - 13, 'P (나중)') + star(cx, cy, 8, '#ffd54a') + W(cx + 2, cy + 26, '북극성', { fill: '#fff' }));
};
const n5Moon = () => {
  const cx = 110, cy = 70;
  return svg(260, 170, O(cx, cy, 70 - 6, 'none', '#8d846f', 1, 'stroke-dasharray="4 4"') + earthTop(cx, cy, 22) + T(cx - 40, cy + 5, '지구') + half(cx, cy + 64, 12) + T(cx - 28, cy + 69, '달')
    + sunRays(252, 196, [40, 70, 100]) + T(226, 22, '햇빛', { fill: '#a5650c', size: 13 }));
};
const n5Three = () => {
  const s = (x, n, draw) => R(x, 2, 112, 92, C.tint) + draw(x) + T(x + 56, 112, n, { size: 13 });
  const m = (x, y) => O(x, y, 6, '#b9b6ae', INK, 1.1), e = (x, y) => O(x, y, 10, '#4f8fc9', INK, 1.1), u = (x, y) => sun(x, y, 17);
  const labels = (p) => p.map(([x, y, t]) => T(x, y, t, { size: 12 })).join('');
  return svg(346, 118, s(1, '(가)', x => u(x + 22, 46) + m(x + 62, 46) + e(x + 94, 46) + labels([[x + 22, 80, '태양'], [x + 62, 30, '달'], [x + 94, 72, '지구']]))
    + s(117, '(나)', x => u(x + 22, 46) + e(x + 62, 46) + m(x + 94, 46) + labels([[x + 22, 80, '태양'], [x + 62, 72, '지구'], [x + 94, 30, '달']]))
    + s(233, '(다)', x => u(x + 24, 68) + e(x + 82, 68) + m(x + 82, 24) + labels([[x + 24, 40, '태양'], [x + 82, 90, '지구'], [x + 62, 28, '달']])));
};
const n5Planets = () => {
  const list = [['(가)', 0.38, 0.055], ['(나)', 11.2, 318], ['(다)', 0.53, 0.11], ['(라)', 9.4, 95]];
  let g = '';
  list.forEach(([n, r, m], i) => { const x = 108 + i * 66; g += O(x, 74 - r * 2.7, r * 2.7, '#8a9c8f', INK, 1) + T(x, 92, n, { size: 13 }) + txt(x, 116, r, { size: 12, w: 700 }) + txt(x, 138, m, { size: 12, w: 700 }); });
  [100, 124, 146].forEach(y => { g += L(4, y, 340, y, { color: C.line }); });
  return svg(344, 150, g + txt(36, 116, '반지름', { size: 12, w: 700 }) + txt(36, 138, '질량', { size: 12, w: 700 }) + S(36, 52, '지구 = 1'));
};
const n5Errors = () => {
  const q = graph({ w: 340, h: 220, l: 46, r: 40, t: 40, xs: [], ys: range(0, 200, 50), fx: lin(0, 6), fy: lin(0, 200) });
  const sp = [20, 60, 140, 180, 110, 40], er = [3, 7, 15, 19, 12, 5], Y2 = v => q.Y(v * 10);
  let g = q.g + sp.map((v, i) => R(q.X(i + 0.5) - 13, q.Y(v), 26, q.Y(0) - q.Y(v), '#b9c4bb', 0, '#5c6d61') + S(q.X(i + 0.5), 195, i + 1)).join('');
  g += L(q.X(6), 36, q.X(6), q.Y(0), { w: 1.4 }) + range(0, 20, 5).map(v => S(q.X(6) + 5, Y2(v) + 4, v, { anchor: 'start' })).join('');
  g += P('M' + er.map((v, i) => `${r1(q.X(i + 0.5))} ${r1(Y2(v))}`).join('L'), { color: RED, w: 2.2 }) + er.map((v, i) => O(q.X(i + 0.5), Y2(v), 3.6, RED, '#fff', 0.8)).join('');
  g += R(26, 8, 14, 10, '#b9c4bb', 0, '#5c6d61') + T(44, 17, '흑점 수(개)', { anchor: 'start' }) + L(178, 13, 200, 13, { color: RED, w: 2.2 }) + O(189, 13, 3.6, RED, '#fff', 0.8) + T(204, 17, '위치 정보 오류(회)', { anchor: 'start' });
  return svg(340, 220, g + txt(174, 213, '연도(년째)', { size: 12, w: 700 }));
};
const x1Density = () => {
  const names = ['수성', '금성', '지구', '화성', '목성', '토성', '천왕성', '해왕성'], v = [5.4, 5.2, 5.5, 3.9, 1.3, 0.7, 1.3, 1.6];
  const q = graph({ w: 380, h: 230, l: 44, xs: [], ys: range(0, 6, 1), fx: lin(0, 8), fy: lin(0, 6), xname: '태양에서 가까운 차례 →', yname: '평균 밀도(g/cm³)' });
  return svg(380, 230, q.g + v.map((d, i) => { const x = q.X(i + 0.5); return dot(x, q.Y(d), 4.2) + T(x, q.Y(d) - 9, d) + txt(r1(x), 205, names[i], { size: 11.5, w: 700 }); }).join(''));
};

// ── 그림을 읽어야 풀리는 문항 그림
const dk = (x, y, w, h) => R(x, y, w, h, '#06070d', 8);
const tag = (x, y, s, o = {}) => T(x, y, s, { size: 14, ...o });
const mark = (x, y, n, tx, ty) => lead(x + (tx - x) * 0.82, y + (ty - y) * 0.82, tx, ty) + O(x, y, 11, '#fff', INK, 1.2) + txt(x, y + 5, n, { size: 14, w: 800 });
const two = (a, b, h = 140) => svg(300, h + 26, a + b + tag(72, h + 20, '(가)') + tag(228, h + 20, '(나)'));
const n6Sun01 = () => two(dk(2, 0, 140, 140) + pic('sun-disk', 72, 70, 124).g, photo('limb', 158, 0, 140, 140));
const sunAB = (name, at, b) => { const p = pic(name, 130, 110, 208), a = p.at(at); return svg(300, 222, p.g + mark(22, 40, 'A', ...a) + (b ? mark(282, 110, 'B', 180, 110) : '')); };
const n6Spot = () => sunAB('sun-day1', 'a', true);
const n6SunA = () => sunAB('sun-day2', 'a', false);
const n6Wind = () => {
  let g = R(0, 0, 300, 140, SKY, 8) + clipR(0, 0, 300, 140, sun(8, 70, 52), 8);
  [[72, 36], [96, 74], [80, 108], [132, 52], [150, 100], [170, 76], [122, 118], [188, 40]].forEach(([x, y]) => { g += O(x, y, 4, '#ffb26b', 'none', 0) + L(x - 14, y, x - 5, y, { color: '#ffb26b', w: 1.6 }); });
  return svg(300, 140, g + image('earth', 226, 40, 60, 60) + W(128, 22, '㉠', { size: 17 }) + W(36, 128, '태양') + W(256, 120, '지구'));
};
const n6View = () => two(photo('view-jupiter', 2, 0, 140, 140), photo('view-saturn', 158, 0, 140, 140));
const southSky = () => {
  let g = R(0, 0, 300, 170, SKY, 8) + P('M12 138Q150 -34 288 138', { color: '#8f9bc4', w: 1.2, dash: '5 4' }) + horizon(0, 146, 300, 24);
  [[79, 76, '㉠'], [150, 52, '㉡'], [221, 76, '㉢']].forEach(([x, y, n]) => { g += star(x, y, 7, '#ffd54a') + W(x, y - 14, n, { size: 15 }); });
  return svg(300, 170, g + L(150, 62, 150, 134, { color: '#aab4d4', dash: '3 3' }) + W(36, 163, '동', { size: 13 }) + W(150, 163, '남', { size: 13 }) + W(264, 163, '서', { size: 13 }));
};
const n6Day = () => {
  const cx = 116, cy = 100;
  let g = earthTop(cx, cy, 52) + O(cx, cy, 3, '#fff', INK, 1) + T(cx, cy - 10, '북극', { size: 12 });
  [[270, 'A'], [90, '㉠'], [180, '㉡'], [0, '㉢']].forEach(([a, n]) => { g += O(...pos(cx, cy, 52, a), 4.5, RED, '#fff', 1) + tag(...pos(cx, cy - 5, 72, a), n); });
  return svg(280, 200, g + sunRays(272, 206, [66, 100, 134]) + T(242, 44, '햇빛', { fill: '#a5650c', size: 13 }));
};
const n6Moons = () => two(dk(2, 0, 140, 140) + moon3d(1, 72, 70, 50), dk(158, 0, 140, 140) + moon3d(2, 228, 70, 50));
const n6Two = () => two(photo('eclipse-part', 2, 0, 140, 140), photo('eclipse-blood', 158, 0, 140, 140));
const n6Planets = () => svg(330, 146, pic('mercury', 55, 62, 88).g + pic('mars', 165, 62, 88).g + pic('uranus', 275, 62, 60).g + ['(가)', '(나)', '(다)'].map((n, i) => tag(55 + i * 110, 140, n)).join(''));
const n6MS = () => svg(320, 134, pic('mars', 58, 54, 74).g + pic('saturn', 214, 54, 196).g + tag(58, 128, '(가)') + tag(214, 128, '(나)'));
const manySpots = (cx, cy, list) => sun(cx, cy, 66) + list.map(([u, v, k]) => O(cx + u, cy + v, 6 * k, '#a5520f', 'none', 0) + O(cx + u, cy + v, 3.2 * k, '#3a1a06', 'none', 0)).join('');
const n6Suns = () => svg(300, 164, manySpots(72, 68, [[-34, -14, 1.4], [-20, -8, 0.8], [8, 16, 1.2], [20, 20, 0.7], [34, -20, 1], [-30, 26, 0.9], [4, -32, 0.8], [42, 10, 0.7], [-6, 40, 0.8]]) + manySpots(228, 68, [[-12, 12, 0.8]]) + tag(72, 156, '(가)') + tag(228, 156, '(나)'));
const n6Safe = () => two(pic('telescope-filter', 72, 70, 138).g, pic('telescope-proj', 228, 76, 150).g, 146);
const n6Rot = () => {
  const cx = 110, cy = 92;
  return svg(280, 190, earthTop(cx, cy, 46) + T(cx, cy + 4, '북극', { size: 12 }) + arcA(cx, cy, 60, 110, 165, INK, 2.2) + tag(...pos(cx, cy - 4, 78, 138), '㉠') + arcA(cx, cy, 60, 250, 195, INK, 2.2) + tag(...pos(cx, cy + 12, 78, 222), '㉡')
    + sunRays(272, 186, [58, 92, 126]) + T(240, 36, '햇빛', { fill: '#a5650c', size: 13 }));
};
const n6Eclipse = () => svg(330, 134, ['eclipse-moon-part', 'eclipse-blood', 'phase-4'].map((n, i) => photo(n, 2 + i * 110, 0, 106, 106) + tag(55 + i * 110, 128, ['(가)', '(나)', '(다)'][i])).join(''));
const n6Clock = () => {
  const cx = 140, cy = 110, a = pos(cx, cy, 76, 90), b = pos(cx, cy, 76, 180);
  const g = R(0, 0, 280, 214, SKY, 8) + O(cx, cy, 76, 'none', '#8f9bc4', 1.2) + L(cx, cy, ...a, { color: '#aab4d4', dash: '3 3' }) + L(cx, cy, ...b, { color: '#aab4d4', dash: '3 3' });
  return svg(280, 214, g + star(cx, cy, 8, '#fff') + W(cx, cy + 26, '북극성', { size: 13 }) + star(...a, 8, '#ffd54a') + star(...b, 8, '#ffd54a') + W(a[0], a[1] - 12, '㉠', { size: 16 }) + W(b[0] - 20, b[1] + 6, '㉡', { size: 16 }));
};
const d6Spots = () => svg(340, 126, spotRow(['3월 2일', '3월 5일', '3월 8일']));

export const FIGQ = { n6Sun01, n6Spot, n6SunA, n6Wind, n6View, southSky, n6Day, n6Moons, n6Two, n6Planets, n6MS, n6Suns, n6Safe, n6Rot, n6Eclipse, d6Spots, n6Clock, shot, i1Axes, q1Planets, q1Scatter, n1Two, q1Temp, q1Comet, n1Belt, d1Radius, d1Density, d1Small, q2Spots, q2Graph, n2Photo, q2Atmos, n2Scope, i2Scope, d2Spots, d2Atmos, d2Cycle,
  i3Zodiac, t3Zodiac, q3Dipper, q3Trail, q3Sky, q3Arc, q3Angle, q3West, q3Orbit, q3Dirs, d3Dipper, d3Ecliptic, i4Model, q4Orbit, q4Evening, q4Shapes, q4South, q4Eclipse, q4Shadow, q4LunarPos, q4Umbra, d4Orbit, d4SolarSeq,
  steamPluto, n5Orbits, n5Corona, n5North, n5Ring, n5Moon, n5Three, n5Planets, n5Errors, x1Density, x2Polaris };
