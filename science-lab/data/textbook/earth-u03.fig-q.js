// 지구과학 3단원 탐구·유형·문항 그림. 자료는 문항의 정답과 맞게 그린다.
import { C, svg, shot, put, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, dim, r1, fitQ, RED, BLUE, GRN, PI, ORANGE, PURPLE, uid,
  sunBall, earthBall, moonBall, planetDot, phase, starShape, night, planck, curve, spectrum, SPEC, starColor, hr, MS, band, blob, track } from './earth-u03.fig-lib.js';
import { shadow, specCurve, cmbPlot, inflateCurve } from './earth-u03.fig-c.js';

const HW = { hw: 4 };
const L = (x, y, t, o = {}) => T(x, y, t, { size: 12.5, ...HW, ...o });
const LW = (x, y, t, o = {}) => T(x, y, t, { size: 12.5, fill: '#fff', halo: '#0b1020', hw: 3, ...o });
const lead = (x1, y1, x2, y2, c = C.soft) => line(x1, y1, x2, y2, { c, w: 1 }) + dot(x2, y2, 2.2, c);
const pt = (x, y, t, { dx = 10, dy = -7, c = C.ink, size = 13.5, r = 4 } = {}) => circ(x, y, r, c, 'stroke="#fff" stroke-width="1.2"') + T(x + dx, y + dy, t, { size, fill: c, hw: 4 });

// ── 01 식 현상
const solarSet = (points, { far = 470, ex = 462, er = 66 } = {}) => {
  const cy = 108, S = shadow(48, 42, 300, 15, cy, ex - er + 16);
  let o = S.g;
  for (const k of [-1, 1]) o += line(48, cy + k * 42, 300, cy + k * 15, { c: '#d79a2b', w: 0.9 }) + line(48, cy - k * 42, 300, cy + k * 15, { c: '#d79a2b', w: 0.9 });
  o += sunBall(48, cy, 42) + moonBall(300, cy, 15, { lit: 'left' }) + earthBall(ex, cy, er);
  o += L(48, cy + 62, '태양') + L(300, cy + 36, '달') + L(ex + 8, cy + er + 17, '지구');
  for (const [name, dy, side = -1] of points) {
    const x = ex + side * Math.sqrt(er * er - dy * dy);
    o += circ(x, cy + dy, 3.8, RED, 'stroke="#fff" stroke-width="1.2"') + T(x + side * 11, cy + dy + 5, name, { size: 14, fill: '#B9352E', hw: 4 });
  }
  return svg(ex + er + 20, 204, o);
};
const t1Solar = () => solarSet([['A', 0], ['B', -27], ['C', -59]]);
const d1Solar = () => solarSet([['A', 0], ['B', -27], ['C', -60], ['D', 60], ['E', 34, 1]]);
const x1Solar = () => solarSet([['P', 0]]);

const t2Moon = () => {
  let o = night(2, 2, 436, 216, { n: 50, seed: 9 });
  o += circ(210, 110, 130, 'rgba(140,110,120,.28)', 'stroke="#c9b9c4" stroke-width="1" stroke-dasharray="5 4"') + circ(210, 110, 60, 'rgba(120,45,35,.62)', 'stroke="#e0a090" stroke-width="1.2"');
  const m = (x, n) => {
    const id = uid('c');
    o += moonBall(x, 110, 15, { lit: 'none', dark: '#e8e5dc' }) + `<clipPath id="${id}"><circle cx="210" cy="110" r="60"/></clipPath><g clip-path="url(#${id})">${circ(x, 110, 15, '#b0573c')}</g>` + tag(x, 80, n, { size: 13, r: 10 });
  };
  m(316, '①'); m(270, '②'); m(210, '③'); m(150, '④');
  o += A(428, 110, 366, 110, { c: '#fff', w: 2.2 }) + LW(396, 132, '달의 이동') + LW(150, 204, '본그림자') + LW(52, 40, '반그림자') + line(158, 192, 184, 164, { c: '#e0a090', w: 1 }) + line(76, 46, 112, 58, { c: '#c9b9c4', w: 1 });
  o += LW(24, 206, '동') + LW(416, 206, '서');
  const id = uid('m');
  return svg(440, 220, `<clipPath id="${id}"><rect x="2" y="2" width="436" height="216" rx="8"/></clipPath><g clip-path="url(#${id})">${o}</g>`);
};

const t3Config = () => {
  const cx = 190, cy = 124, rv = 56, re = 92, rm = 134, a = Math.acos(rv / re);
  const V = [cx - rv * Math.sin(a), cy + rv * Math.cos(a)], E = [cx, cy + re], M = [cx, cy + rm];
  let o = circ(cx, cy, rv, 'none', `stroke="${C.line}" stroke-width="1.2"`) + circ(cx, cy, re, 'none', `stroke="${C.line}" stroke-width="1.2"`);
  o += path(`M${r1(cx - rm * Math.sin(1.1))} ${r1(cy + rm * Math.cos(1.1))}A${rm} ${rm} 0 0 0 ${r1(cx + rm * Math.sin(1.1))} ${r1(cy + rm * Math.cos(1.1))}`, { c: C.line, w: 1.2 });
  o += line(E[0], E[1], V[0], V[1], { c: C.soft, w: 1, dash: '4 3' }) + line(E[0], E[1], cx, cy, { c: C.soft, w: 1, dash: '4 3' });
  o += sunBall(cx, cy, 14) + planetDot(V[0], V[1], 7, '#e3b45a') + earthBall(E[0], E[1], 11, { night: '' }) + planetDot(M[0], M[1], 8, '#d2603a');
  o += L(cx, cy - 22, '태양') + L(V[0] - 24, V[1] - 2, '금성') + L(E[0] + 28, E[1] + 2, '지구') + L(M[0] + 30, M[1] + 2, '화성');
  o += A(cx + re * Math.cos(0.45), cy + re * Math.sin(0.45), cx + re * Math.cos(0.1), cy + re * Math.sin(0.1), { c: BLUE, w: 2.2 }) + TS(cx + re + 8, cy + 14, '공전', { size: 12, fill: '#205FA6' });
  return svg(380, 272, o);
};

const t4Elong = () => {
  const S = [276, 52], R = 176, r = R * 0.72, E = [S[0], S[1] + R], a = Math.acos(r / R);
  const V = [S[0] - r * Math.sin(a), S[1] + r * Math.cos(a)];
  let o = circ(S[0], S[1], r, 'none', `stroke="${C.line}" stroke-width="1.2"`);
  o += line(S[0], S[1], V[0], V[1], { w: 1.6 }) + line(V[0], V[1], E[0], E[1], { w: 1.6 }) + line(E[0], E[1], S[0], S[1], { w: 1.6 });
  const u = [(S[0] - V[0]) / r, (S[1] - V[1]) / r], n = Math.hypot(E[0] - V[0], E[1] - V[1]), w = [(E[0] - V[0]) / n, (E[1] - V[1]) / n];
  o += poly([[V[0] + u[0] * 12, V[1] + u[1] * 12], [V[0] + (u[0] + w[0]) * 12, V[1] + (u[1] + w[1]) * 12], [V[0] + w[0] * 12, V[1] + w[1] * 12]], { w: 1.2 });
  const th = Math.asin(0.72), q = 36;
  o += path(`M${E[0]} ${E[1] - q}A${q} ${q} 0 0 0 ${r1(E[0] - q * Math.sin(th))} ${r1(E[1] - q * Math.cos(th))}`, { c: RED, w: 1.8 }) + L(E[0] - 24, E[1] - 44, '46°', { fill: '#B9352E' });
  o += sunBall(S[0], S[1], 14) + planetDot(V[0], V[1], 7, '#e3b45a') + earthBall(E[0], E[1], 10, { night: '' });
  o += L(S[0] + 30, S[1] + 4, '태양') + L(V[0] - 26, V[1] + 2, '금성') + L(E[0] + 30, E[1] + 4, '지구');
  o += L(S[0] + 28, (S[1] + E[1]) / 2 + 20, '1 AU') + L((S[0] + V[0]) / 2 - 6, (S[1] + V[1]) / 2 - 8, 'r');
  return svg(340, 252, o);
};

const orbitLoop = (names, marks) => {
  const cx = 70, cy = 130, rE = 52, rM = 100;
  let o = circ(cx, cy, rE, 'none', `stroke="${C.line}" stroke-width="1.2"`) + path(`M${r1(cx + rM * Math.cos(-1.35))} ${r1(cy + rM * Math.sin(-1.35))}A${rM} ${rM} 0 0 1 ${r1(cx + rM * Math.cos(1.35))} ${r1(cy + rM * Math.sin(1.35))}`, { c: C.line, w: 1.2 }) + sunBall(cx, cy, 13);
  [-68, -34, 0, 34, 68].forEach((e, i) => {
    const a = -e * PI / 180, b = -e * 0.53 * PI / 180;
    const ex = cx + rE * Math.cos(a), ey = cy + rE * Math.sin(a), mx = cx + rM * Math.cos(b), my = cy + rM * Math.sin(b);
    o += line(ex, ey, mx, my, { c: '#c9bda2', w: 0.9, dash: '3 3' }) + earthBall(ex, ey, 6.5, { night: '' }) + planetDot(mx, my, 6, '#d2603a');
    o += T(mx + 24, my + 5, names[i], { size: 13.5, hw: 4 });
  });
  o += A(cx + 34 * Math.cos(1.2), cy + 34 * Math.sin(1.2), cx + 34 * Math.cos(0.3), cy + 34 * Math.sin(0.3), { c: BLUE, w: 2 });
  o += L(cx - 32, cy + 4, '태양') + L(cx + 4, cy + rE + 26, '지구', { fill: '#205FA6' }) + L(cx + 24, cy + rM + 22, '화성', { fill: '#a8401f' }) + marks;
  return svg(320, 262, `<g transform="translate(44 0)">${o}</g>`);
};
const d1Loop = () => orbitLoop(['P₁', 'P₂', 'P₃', 'P₄', 'P₅'], '');
const x2Loop = () => orbitLoop(['(가)', '(나)', '(다)', '(라)', '(마)'], '');

const d1Path = () => {
  let o = night(2, 2, 376, 186, { n: 80, seed: 21 });
  const a = [40, 140], b = [176, 98], c = [118, 66], d = [330, 48];
  // 서쪽(오른쪽)에서 동쪽(왼쪽)으로: a → b → c → d (동쪽이 왼쪽)
  const A0 = [338, 146], B0 = [150, 106], C0 = [232, 74], D0 = [52, 50];
  o += path(`M${A0}C280 138 210 128 ${B0}C130 100 190 76 ${C0}C200 72 130 58 ${D0}`, { c: '#ffd27a', w: 2.2 });
  for (const [x1, y1, x2, y2] of [[262, 133, 236, 128], [180, 91, 205, 81], [130, 64, 106, 58]]) o += A(x1, y1, x2, y2, { c: '#ffd27a', w: 2.2, head: 9 });
  for (const [p, t, dy] of [[A0, 'a', 22], [B0, 'b', 24], [C0, 'c', -10], [D0, 'd', -10]]) o += circ(p[0], p[1], 5, '#ff9a6a', 'stroke="#fff" stroke-width="1"') + LW(p[0], p[1] + dy, t, { size: 14 });
  o += LW(26, 176, '동', { size: 13.5 }) + LW(354, 176, '서', { size: 13.5 });
  return svg(380, 190, o);
};

const venusOrbit = (pts) => {
  const cx = 150, cy = 112, rv = 60, re = 98;
  let o = circ(cx, cy, rv, 'none', `stroke="${C.line}" stroke-width="1.2"`) + circ(cx, cy, re, 'none', `stroke="${C.line}" stroke-width="1.2"`);
  o += sunBall(cx, cy, 13) + earthBall(cx, cy + re, 10, { night: '' }) + L(cx + 30, cy + re + 6, '지구') + L(cx, cy - 20, '태양');
  o += A(cx + re * Math.cos(0.5), cy + re * Math.sin(0.5), cx + re * Math.cos(0.12), cy + re * Math.sin(0.12), { c: BLUE, w: 2.2 }) + TS(cx + re + 8, cy + 16, '공전', { size: 12, fill: '#205FA6' });
  for (const [name, x, y, dx, dy] of pts) o += planetDot(x, y, 7, '#e3b45a') + L(x + dx, y + dy, name, { size: 13.5 });
  return svg(360, 232, `<g transform="translate(30 0)">${o}</g>`);
};
const vA = Math.acos(60 / 98);
const d1Inner = () => venusOrbit([['A', 150, 172, 16, -2], ['B', 150 - 60 * Math.sin(vA), 112 + 60 * Math.cos(vA), -14, 8], ['C', 150, 52, 16, 0], ['D', 150 + 60 * Math.sin(vA), 112 + 60 * Math.cos(vA), 15, 8], ['E', 150 - 52, 112 - 30, -14, 0]]);
const e1Venus = () => venusOrbit([['(가)', 150, 172, 24, -4], ['(나)', 150, 52, 24, -2], ['(다)', 150 - 60 * Math.sin(vA), 112 + 60 * Math.cos(vA), -20, 6]]);

const d1Crescent = () => {
  let o = night(72, 2, 216, 216, { n: 30, seed: 4 });
  o += phase(180, 110, 82, 0.09, -1);
  return svg(360, 220, o);
};

const e1Path = () => {
  const cx = 130, cy = 118, R = 108;
  let o = earthBall(cx, cy, R, { night: '' });
  const band = `M${cx - 96} ${cy + 36}Q${cx - 6} ${cy - 40} ${cx + 100} ${cy - 16}`;
  o += path(band, { c: 'rgba(20,24,40,.42)', w: 15 }) + path(band, { c: '#1d2236', w: 1.2, dash: '5 4' });
  const bz = t => [(1 - t) ** 2 * (cx - 96) + 2 * t * (1 - t) * (cx - 6) + t * t * (cx + 100), (1 - t) ** 2 * (cy + 36) + 2 * t * (1 - t) * (cy - 40) + t * t * (cy - 16)];
  const [ax, ay] = bz(0.5);
  o += circ(ax, ay, 4.5, RED, 'stroke="#fff" stroke-width="1.2"') + LW(ax, ay - 14, 'A', { size: 15 }) + circ(cx + 4, cy + 46, 4.5, RED, 'stroke="#fff" stroke-width="1.2"') + LW(cx + 4, cy + 68, 'B', { size: 15 });
  o += LW(cx - 80, cy - 4, '서', { size: 13.5 }) + LW(cx + 84, cy + 8, '동', { size: 13.5 });
  return svg(262, 236, o);
};

const dusk = (note) => {
  const id = uid('d');
  let o = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1533"/><stop offset=".55" stop-color="#31407a"/><stop offset=".85" stop-color="#d0764e"/><stop offset="1" stop-color="#f5b968"/></linearGradient>`;
  o += rect(2, 2, 376, 200, `url(#${id})`, 'rx="8"');
  for (const [x, y] of [[40, 26], [120, 48], [300, 30], [344, 76], [70, 80], [260, 18]]) o += circ(x, y, 1.3, '#fff', 'opacity=".8"');
  o += path('M2 176Q70 150 130 170T260 166T378 172V202H2z', { fill: '#10172a', c: 'none', w: 0 });
  const sx = 252, sy = 196, vx = 120, vy = 52;
  o += circ(sx, sy - 8, 11, 'none', 'stroke="#ffd27a" stroke-width="1.6" stroke-dasharray="3 3"') + LW(sx + 20, sy - 30, '해(지평선 아래)', { size: 12 });
  o += line(sx, sy - 8, vx, vy, { c: '#fff', w: 1, dash: '4 4' }) + starShape(vx, vy, 9, '#fff6cf') + LW(vx - 34, vy + 5, '금성', { size: 13.5 });
  o += LW((sx + vx) / 2 + 40, (sy + vy) / 2 - 8, note, { size: 13 });
  o += LW(20, 196, '남', { size: 13 }) + LW(360, 196, '북', { size: 13 }) + LW(190, 196, '서', { size: 13 });
  return o;
};
const e1Dusk = () => svg(380, 204, dusk('약 45°'));
const x3Dusk = () => {
  let o = dusk('약 46°');
  o += circ(56, 128, 26, '#0b1022', 'stroke="#fff" stroke-width="1"') + phase(56, 128, 17, 0.5, 1) + LW(56, 166, '망원경 모습', { size: 12 });
  return svg(380, 204, o);
};

// ── 탐구 1
const i1Mars = () => {
  let o = night(2, 2, 456, 226, { n: 90, seed: 33 });
  const pos = [0, 10, 14, 9, 2, -1, 3, 11], dy = [30, 12, -10, -36, -36, -12, 16, 38];
  const P = pos.map((v, i) => [330 - v * 17, 112 + dy[i]]);
  let d = `M${P[0]}`;
  for (let i = 1; i < P.length; i++) { const p0 = P[i - 2] ?? P[i - 1], p1 = P[i - 1], p2 = P[i], p3 = P[i + 1] ?? P[i]; d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`; }
  o += path(d, { c: '#ffd27a', w: 1.8 });
  const off = [[18, 14], [0, 22], [-22, 0], [-4, -12], [10, -12], [30, 0], [14, 20], [-8, 22]];
  P.forEach(([x, y], i) => { o += circ(x, y, 4.6, '#ff8a5a', 'stroke="#fff" stroke-width="1"') + LW(x + off[i][0], y + off[i][1], `${i * 20}일`, { size: 12 }); });
  o += LW(30, 214, '동 ←', { size: 13 }) + LW(428, 214, '→ 서', { size: 13 });
  return svg(460, 230, o);
};

// ── 02 분광형
const specRows = (rows, { labelW = 46, w = 330, gap = 27 } = {}) => {
  let o = '';
  rows.forEach(([name, lines, y], i) => {
    const yy = y ?? 8 + i * gap;
    o += TE(labelW - 7, yy + 15, name, { size: 13 }) + spectrum(labelW, yy, w, 20, lines);
  });
  return o;
};
const nmAxis = (y, x0 = 46, w = 330) => {
  let o = '';
  for (const nm of [400, 500, 600, 700]) { const x = x0 + (nm - 380) / 340 * w; o += line(x, y, x, y + 5, { w: 1 }) + T(x, y + 19, `${nm}`, { size: 12, w: 600 }); }
  return o + TE(x0 + w + 20, y + 19, 'nm', { size: 12 });
};
const i2Spec = () => {
  let o = specRows([['O', SPEC.O, 8], ['B', SPEC.B, 34], ['A', SPEC.A, 60], ['G', SPEC.G, 86], ['K', SPEC.K, 112], ['M', SPEC.M, 138]]);
  o += line(4, 169, 400, 169, { c: C.ink, w: 1.2, dash: '6 4' });
  o += specRows([['(가)', SPEC.O, 178], ['(나)', SPEC.M, 204], ['(다)', SPEC.A, 230], ['(라)', SPEC.G, 256]]) + nmAxis(280);
  return svg(400, 304, o);
};
const t7Spec = () => {
  let o = spectrum(12, 34, 376, 30, SPEC.G);
  const X = nm => 12 + (nm - 380) / 340 * 376;
  for (const [nm, t, dx, dy] of [[393.4, 'Ca Ⅱ', 14, 0], [486, 'H', 0, 0], [517, 'Mg', 6, 0], [589, 'Na', 0, 0], [656, 'H', 0, 0]]) o += line(X(nm), 26, X(nm), 33, { w: 1 }) + T(X(nm) + dx, 21, t, { size: 12.5 });
  o += nmAxis(68, 12, 376);
  return svg(416, 92, o);
};
const spec2 = (rows) => { const o = specRows(rows.map(([n, s], i) => [n, s, 8 + i * 34])); return svg(400, 8 + rows.length * 34 + 26, o + nmAxis(rows.length * 34 + 4)); };
const e2Spec = () => spec2([['(가)', SPEC.A], ['(나)', SPEC.M]]);
const x6Spec = () => spec2([['X', SPEC.A], ['Y', SPEC.B], ['Z', SPEC.M]]);

// 표면 온도(로그, 왼쪽 고온)에 따른 흡수선 세기
const strengthPlot = () => {
  const x0 = 40, y0 = 186, w = 372, h = 150, lo = Math.log10(3000), hi = Math.log10(45000);
  const X = t => x0 + (hi - Math.log10(t)) / (hi - lo) * w, Y = v => y0 - v / 100 * h;
  let o = rect(x0, y0 - h, w, h, '#fff') + A(x0, y0, x0 + w + 14, y0, { w: 1.4, head: 8 }) + A(x0, y0, x0, y0 - h - 16, { w: 1.4, head: 8 }) + TS(x0 - 12, 16, '흡수선의 세기', { size: 12 });
  for (const t of [40000, 25000, 10000, 6000, 4500, 3000]) o += line(X(t), y0, X(t), y0 - h, { c: '#e4ddcc', w: 0.9 }) + line(X(t), y0, X(t), y0 + 4, { w: 1.1 }) + T(X(t), y0 + 18, t.toLocaleString('en-US'), { size: 12, w: 600 });
  const g = (t0, s, k) => u => k * Math.exp(-(((u - Math.log10(t0)) / s) ** 2));
  const list = [
    ['He Ⅱ', u => k2(u), '#4a5fc0', 31000, 68], ['He Ⅰ', g(21000, 0.14, 58), '#2f8fbf', 21000, 58], ['H', g(10000, 0.16, 94), RED, 10000, 94],
    ['Ca Ⅱ', g(4800, 0.11, 84), '#2e8a55', 4800, 84], ['TiO', u => u < Math.log10(4300) ? 80 * Math.min(1, ((Math.log10(4300) - u) / 0.14) ** 1.5) : 0, PURPLE, 3700, 74],
  ];
  function k2(u) { const t = 10 ** u; return t > 25000 ? 70 * Math.min(1, Math.log10(t / 25000) / 0.19) : 0; }
  for (const [n, f, c, lt, lv] of list) {
    o += poly(Array.from({ length: 241 }, (_, i) => { const u = hi - (hi - lo) * i / 240; return [X(10 ** u), Y(f(u))]; }), { c, w: 2.4 }) + T(X(lt), Y(lv) - 7, n, { size: 13, fill: c });
  }
  o += TE(x0 + w + 14, y0 + 36, '표면 온도(K)', { size: 12 });
  return svg(440, 228, o);
};
const d2Line = () => strengthPlot();
const e2Line = () => strengthPlot();

const planckNorm = (list, { xm = 1600, y = '상대 세기(각 곡선의 최댓값 = 1)' } = {}) => {
  const G = graph({ x0: 40, y0: 188, w: 320, h: 144, xm, ym: 1.15, xticks: [0, 300, 600, 900, 1200, 1500], yticks: [], grid: false, xname: '파장(nm)', yname: y });
  let o = G.g;
  for (const [lm, c] of list) { const t = 2.898e6 / lm, m = planck(lm, t); o += curve(G, x => x < 60 ? 0 : planck(x, t) / m, 60, xm, c, { n: 300 }) + line(G.X(lm), 188, G.X(lm), G.Y(1), { c, w: 1, dash: '3 3' }); }
  return { o, G };
};
const t5Planck = () => { const { o, G } = planckNorm([[290, BLUE], [580, RED]]); return svg(400, 232, o + TS(G.X(290) - 24, G.Y(1.0) - 4, 'X', { size: 14, fill: '#205FA6' }) + TS(G.X(580) + 8, G.Y(1.0) - 4, 'Y', { size: 14, fill: '#B9352E' })); };
const x7Planck = () => { const { o, G } = planckNorm([[300, BLUE], [600, RED]]); return svg(400, 232, o + TS(G.X(300) - 22, G.Y(1.0) - 4, 'A', { size: 14, fill: '#205FA6' }) + TS(G.X(600) + 8, G.Y(1.0) - 4, 'B', { size: 14, fill: '#B9352E' })); };
const d2Planck = () => {
  const G = graph({ x0: 40, y0: 188, w: 320, h: 144, xm: 1800, ym: 1.1, xticks: [0, 300, 600, 900, 1200, 1500, 1800], yticks: [], grid: false, xname: '파장(nm)', yname: '복사 세기' });
  const m = planck(2.898e6 / 7000, 7000);
  let o = G.g;
  for (const [t, c, n, lx, lv] of [[7000, BLUE, 'A', 500, 0.93], [5500, GRN, 'B', 680, 0.34], [4500, RED, 'C', 980, 0.1]]) o += curve(G, x => x < 60 ? 0 : planck(x, t) / m, 60, 1800, c, { n: 300 }) + TS(G.X(lx), G.Y(lv) - 4, n, { size: 14, fill: c });
  return svg(400, 232, o);
};
const e2Planck = () => {
  const G = graph({ x0: 40, y0: 188, w: 320, h: 144, xm: 1600, ym: 2.3, xticks: [0, 250, 500, 750, 1000, 1250, 1500], yticks: [], grid: false, xname: '파장(nm)', yname: '별 전체가 내는 복사 세기' });
  let o = G.g;
  for (const [lm, k, c, n, lx, lv] of [[250, 2, BLUE, '(가)', 300, 1.95], [500, 1, RED, '(나)', 640, 0.98]]) { const t = 2.898e6 / lm, m = planck(lm, t); o += curve(G, x => x < 60 ? 0 : k * planck(x, t) / m, 60, 1600, c, { n: 300 }) + TS(G.X(lx), G.Y(lv), n, { size: 14, fill: c }) + line(G.X(lm), 188, G.X(lm), G.Y(k), { c, w: 1, dash: '3 3' }); }
  return svg(400, 232, o);
};

const t6Lum = () => {
  let o = night(2, 2, 336, 150, { n: 36, seed: 8 });
  o += circ(86, 72, 24, '#ffdd6e') + circ(240, 72, 46, '#bcd0ff') + T(240, 77, 'P', { size: 16, halo: '' });
  o += LW(86, 122, '태양: T, L', {}) + LW(240, 138, 'P: 2T, 64L', {});
  return svg(340, 156, o);
};

const d2Class = () => {
  const x0 = 46, y0 = 24, w = 330, h = 200;
  const X = i => x0 + (i + 0.5) * w / 7, Y = m => y0 + (m + 8) / 22 * h;
  let o = rect(x0, y0, w, h, '#fff');
  ['O', 'B', 'A', 'F', 'G', 'K', 'M'].forEach((t, i) => { o += line(X(i), y0, X(i), y0 + h, { c: '#e6dfcc', w: 0.9 }) + T(X(i), y0 + h + 17, t, { size: 13 }); });
  for (const m of [-5, 0, 5, 10]) o += line(x0, Y(m), x0 + w, Y(m), { c: '#e6dfcc', w: 0.9 }) + TE(x0 - 6, Y(m) + 4.5, m < 0 ? '−' + -m : m > 0 ? '+' + m : '0', { size: 12, w: 600 });
  o += rect(x0, y0, w, h, 'none', `stroke="${C.ink}" stroke-width="1.3"`) + TS(6, 16, '절대 등급', { size: 12 }) + TE(x0 + w, y0 + h + 34, '분광형', { size: 12 });
  for (const [n, i, m] of [['A', 1, -3], ['B', 6, -6], ['C', 2, 1.5], ['D', 6, 9], ['E', 2, 12]]) o += pt(X(i), Y(m), n, { dx: 13, dy: 5 });
  o += circ(X(4), Y(4.8), 5.5, '#ffcc33', `stroke="${C.ink}" stroke-width="1.2"`) + TS(X(4) + 9, Y(4.8) + 2, '태양', { size: 12.5 });
  return svg(390, y0 + h + 40, o);
};

// ── 03 별의 진화와 H-R도
const hrBase = (o = {}) => hr({ x0: 52, y0: 242, w: 300, h: 194, Lmin: -4, Lmax: 6, spectral: false, ...o });
const marks = (G, list, c = C.ink) => list.map(([n, t, l, dx = 13, dy = 5]) => pt(G.X(t), G.Y(l), n, { dx, dy, c, r: 4.8 })).join('');
const msBand = G => band(G, MS, '#2f7dd1', 14, 0.25);
const hrPts = (pts) => { const G = hrBase(); return svg(G.W, G.H, G.g + msBand(G) + marks(G, pts)); };
const d3HR = () => hrPts([['㉠', 20000, 3.4], ['㉡', 4000, 5.0], ['㉢', 4200, 2.1], ['㉣', 3400, -1.7], ['㉤', 15000, -2.3]]);
const x8HR = () => hrPts([['㉠', 22000, 3.7], ['㉡', 3500, 5.2], ['㉢', 4600, 1.8], ['㉣', 5780, 0], ['㉤', 14000, -2.4]]);
const e3HR = () => hrPts([['P', 4000, 2.0], ['Q', 6000, 0.2], ['R', 15000, -2.3]]);
const z4HR = () => hrPts([['(가)', 4800, 1.9, 20], ['(나)', 4800, -0.55, 20], ['(다)', 14000, -2.4, 20], ['(라)', 12000, 2.1, -20, -6]]);

const t9Region = () => {
  const G = hrBase();
  let o = G.g + blob(G, 8000, 4.8, 108, 16, 0, '#c0392b', 0.3) + blob(G, 4200, 2.1, 40, 23, -20, '#d9822b', 0.38) + band(G, MS, '#2f7dd1', 22, 0.3) + blob(G, 15000, -2.4, 52, 14, 24, '#6b6150', 0.35);
  const tg = (t, l, s) => T(G.X(t), G.Y(l), s, { size: 15, hw: 4 });
  o += tg(8000, 4.8 - 0.25, 'A') + tg(4200, 2.0, 'B') + tg(10000, 1.6, 'C') + tg(15000, -2.55, 'D');
  return svg(G.W, G.H, o);
};
const d3Pre = () => {
  const G = hrBase({ Lmin: -3, Lmax: 5, yt: [-2, 0, 2, 4] });
  let o = G.g + band(G, MS, '#2f7dd1', 9, 0.35);
  const list = [['A', [[4200, 4.3], [9000, 4.5], [27000, 4.2]]], ['B', [[4000, 3.0], [4900, 2.95], [15000, 2.75]]], ['C', [[3900, 1.9], [5000, 1.6], [8600, 1.35]]], ['D', [[4100, 1.0], [4500, 0.2], [5780, 0.02]]], ['E', [[3300, 0.2], [3400, -0.8], [3500, -1.55]]]];
  for (const [n, pts] of list) o += track(G, pts, C.ink, { w: 2 }) + T(G.X(pts[0][0]) + 12, G.Y(pts[0][1]) + 1, n, { size: 14, hw: 4 });
  return svg(G.W, G.H, o);
};
const clusterPlot = (turnL, star, extra = '') => {
  const G = hrBase();
  const i = MS.findIndex(([, l]) => l <= turnL), a = MS[i - 1], b = MS[i], u = (turnL - a[1]) / (b[1] - a[1]), tt = a[0] * (b[0] / a[0]) ** u;
  let o = G.g + poly(MS.map(([t, l]) => [G.X(t), G.Y(l)]), { c: C.line, w: 1.2, dash: '4 3' });
  o += band(G, [[tt, turnL], ...MS.filter(([, l]) => l <= turnL)], '#2f7dd1', 9, 0.85) + band(G, [[tt, turnL], [6500, 1.25], [5200, 1.1], [4500, 1.9], [3600, 3.0]], '#d9822b', 7, 0.85);
  return svg(G.W, G.H, o + marks(G, [star]) + extra);
};
const d3Cluster = () => clusterPlot(1.0, ['X', 5200, 1.1, 4, -12]);
const trackPlot = (list) => { const G = hrBase({ Tmax: 200000, temps: [100000, 10000, 3000] }); return { G, o: G.g + band(G, MS, '#2f7dd1', 9, 0.25) + list(G) }; };
const t10Track = () => {
  const { G, o } = trackPlot(G => track(G, [[5780, 0], [5000, 0.55], [4600, 1.3], [3800, 2.6], [3200, 3.4]], C.ink) + track(G, [[3200, 3.4], [6000, 3.6], [20000, 3.65], [100000, 3.5]], C.ink, { dash: '6 4' }) + track(G, [[100000, 3.5], [110000, 2.4], [80000, 0.4], [35000, -1.5], [15000, -2.8], [9000, -3.5]], C.ink));
  return svg(G.W, G.H, o + marks(G, [['a', 5780, 0, -12, 4], ['b', 3200, 3.4, 0, -11], ['c', 20000, 3.65, 0, -11], ['d', 15000, -2.8, -12, -2]], RED));
};
const x9Track = () => {
  const { G, o } = trackPlot(G => track(G, [[5780, 0], [5000, 0.55], [4600, 1.3], [3800, 2.6], [3200, 3.4]], C.ink) + track(G, [[3200, 3.4], [6000, 3.6], [20000, 3.65], [100000, 3.5]], C.ink, { dash: '6 4' }) + track(G, [[100000, 3.5], [110000, 2.4], [80000, 0.4], [35000, -1.5], [15000, -2.8], [9000, -3.5]], C.ink));
  return svg(G.W, G.H, o + marks(G, [['P', 5780, 0, -12, 4], ['Q', 3200, 3.4, 0, -11], ['R', 100000, 3.5, -12, -6], ['S', 15000, -2.8, -12, -2]], RED));
};
const e3Tracks = () => {
  const { G, o } = trackPlot(G => track(G, [[30000, 4.6], [20000, 4.9], [10000, 5.0], [3500, 5.2]], PURPLE) + track(G, [[5780, 0], [5000, 0.55], [4600, 1.3], [3200, 3.4]], ORANGE) + track(G, [[3200, 3.4], [20000, 3.65], [100000, 3.5]], ORANGE, { dash: '6 4' }) + track(G, [[100000, 3.5], [110000, 2.4], [35000, -1.5], [9000, -3.5]], ORANGE));
  return svg(G.W, G.H, o + T(G.X(9000), G.Y(4.45), '(가)', { size: 14, fill: PURPLE, hw: 4 }) + T(G.X(4300), G.Y(0.4), '(나)', { size: 14, fill: '#9a5a10', hw: 4 }));
};
const t11Cluster = () => {
  const one = (x, turnL, giants, label) => {
    const G = hr({ x0: x, y0: 206, w: 156, h: 160, temps: [10000, 3000], yt: x < 100 ? [-2, 0, 2, 4] : [], spectral: false, yname: x < 100 ? '광도(태양=1)' : '' });
    const i = MS.findIndex(([, l]) => l <= turnL), a = MS[i - 1], b = MS[i], u = (turnL - a[1]) / (b[1] - a[1]), tt = a[0] * (b[0] / a[0]) ** u;
    let o = G.g + band(G, [[tt, turnL], ...MS.filter(([, l]) => l <= turnL)], '#2f7dd1', 8, 0.85) + giants.map(g => band(G, g, '#d9822b', 7, 0.85)).join('');
    o += circ(G.X(MS[6][0]), G.Y(0), 4.5, '#ffcc33', `stroke="${C.ink}" stroke-width="1.2"`) + TE(G.X(MS[6][0]) - 8, G.Y(0) - 6, '태양', { size: 12 });
    return o + T(x + 78, 260, label, { size: 14 });
  };
  return svg(412, 268, one(50, 3.0, [[[9000, 3.5], [3600, 3.9]]], '(가)') + one(232, 0.3, [[[5800, 0.6], [5000, 0.9], [4300, 1.8], [3500, 3.0]]], '(나)'));
};

const insidePair = (first, names) => {
  const star = (cx, big, name) => {
    const cy = 96, R = big ? 78 : 66;
    let o = circ(cx, cy, R, '#ffe3a0', `stroke="${C.ink}" stroke-width="1.3"`);
    const conv = (r0, r1_, n) => { let s = ''; for (let i = 0; i < n; i++) { const a = i * 2 * PI / n + 0.3, m = (r0 + r1_) / 2, q = (r1_ - r0) / 2 * 0.72; const px = cx + m * Math.cos(a), py = cy + m * Math.sin(a); s += path(`M${r1(px - q)} ${r1(py)}a${r1(q)} ${r1(q)} 0 1 1 ${r1(q)} ${r1(q)}`, { c: '#9a4a10', w: 1.5 }) + A(px, py + q, px - 4, py + q - 1, { c: '#9a4a10', w: 1.2, head: 6 }); } return s; };
    const rad = (r0, r1_, n) => { let s = ''; for (let i = 0; i < n; i++) { const a = i * 2 * PI / n + 0.15, c = Math.cos(a), v = Math.sin(a); const pts = []; for (let k = 0; k <= 14; k++) { const r = r0 + (r1_ - r0) * k / 14, w = k < 13 ? 3 * Math.sin(k * PI / 2) : 0; pts.push([cx + c * r - v * w, cy + v * r + c * w]); } s += poly(pts, { c: '#8a3a10', w: 1.2 }) + A(pts[13][0], pts[13][1], cx + c * (r1_ + 4), cy + v * (r1_ + 4), { c: '#8a3a10', w: 1.2, head: 7 }); } return s; };
    if (big) o += circ(cx, cy, 32, '#ffb36a', `stroke="${C.ink}" stroke-width="1.2"`) + conv(2, 30, 3) + rad(36, R - 10, 8);
    else o += circ(cx, cy, 46, '#fff0b8', `stroke="${C.ink}" stroke-width="1"`) + circ(cx, cy, 18, '#ffb36a', `stroke="${C.ink}" stroke-width="1.2"`) + rad(20, 40, 8) + conv(48, 66, 11);
    return o + T(cx, 196, name, { size: 14 });
  };
  return svg(372, 204, star(88, first === 'big', names[0]) + star(280, first !== 'big', names[1]));
};
const e3Inside = () => insidePair('big', ['(가)', '(나)']);

const d3Onion = () => {
  const cx = 110, cy = 110;
  const layers = [[104, '#ffe9a8'], [86, '#ffd27a'], [68, '#ffb765'], [50, '#f4956a'], [30, '#b7889c']];
  let o = '';
  for (const [r, c] of layers) o += circ(cx, cy, r, c, `stroke="${C.ink}" stroke-width="1.1"`);
  ['A', 'B', 'C', 'D', 'E'].forEach((n, i) => { const y = 34 + i * 36, rr = i === 4 ? 0 : layers[i][0] - 9, a = -0.6 + i * 0.22; o += lead(236, y, cx + rr * Math.cos(a), cy + rr * Math.sin(a), C.ink) + L(250, y + 5, n, { size: 15 }); });
  return svg(360, 220, `<g transform="translate(46 0)">${o}</g>`);
};

// ── 04 은하
const t13Gal = () => svg(420, 162, [['galE0', '(가)'], ['galSBb', '(나)'], ['galIrr2', '(다)']].map(([n, t], i) => shot(n, 4 + i * 140, 4, 132) + L(70 + i * 140, 157, t, { size: 14 })).join(''));
const single = (name, extra = '') => svg(380, 236, `<g transform="translate(72 0)">${shot(name, 0, 0, 236) + extra}</g>`);
const d4Barred = () => single('galSBb');
const x10Irr = () => single('galIrr2');
const d4Radio = () => single('radioOnly');
const x12Jet = () => single('radioOnly', LW(166, 162, '㉠', { size: 17 }) + A(164, 146, 143, 108, { c: '#fff', w: 1.6, head: 8 }));
const e4Ell = () => svg(380, 210, shot('galE0', 4, 4, 180) + shot('galE5', 196, 4, 180) + L(94, 204, '(가)', { size: 14 }) + L(286, 204, '(나)', { size: 14 }));
const e4Radio = () => svg(380, 210, shot('radioOptical', 4, 4, 180) + shot('radioOnly', 196, 4, 180) + L(94, 204, '가시광선', { size: 13.5 }) + L(286, 204, '전파', { size: 13.5 }));
const colorBars = (data) => {
  let o = '';
  data.forEach(([name, red], i) => {
    const y = 34 + i * 46, x = 50, w = 320;
    o += TE(x - 9, y + 21, name, { size: 14 }) + rect(x, y, w * red / 100, 30, '#e07a55') + rect(x + w * red / 100, y, w * (100 - red) / 100, 30, '#6f97e0') + rect(x, y, w, 30, 'none', `stroke="${C.ink}" stroke-width="1.2"`);
    o += T(x + w * red / 200, y + 20, `${red}%`, { size: 13, halo: '' }) + T(x + w * red / 100 + w * (100 - red) / 200, y + 20, `${100 - red}%`, { size: 13, halo: '' });
  });
  o += rect(96, 8, 14, 14, '#e07a55') + TS(115, 20, '붉은 별', { size: 12.5 }) + rect(226, 8, 14, 14, '#6f97e0') + TS(245, 20, '푸른 별', { size: 12.5 });
  return svg(380, 34 + data.length * 46 - 8, o);
};
const t14Color = () => colorBars([['(가)', 88], ['(나)', 36]]);
const x11Color = () => colorBars([['(가)', 90], ['(나)', 40]]);
const d4Gas = () => {
  const G = graph({ x0: 52, y0: 176, w: 270, h: 132, xm: 3, ym: 40, xticks: [], yticks: [0, 10, 20, 30, 40], grid: true, yname: '성간 기체의 질량 비율(%)' });
  let o = G.g;
  [['A', 1], ['B', 9], ['C', 30]].forEach(([n, v], i) => { o += rect(G.X(i + 0.25), G.Y(v), G.X(0.5) - G.X(0), 176 - G.Y(v), '#7b8fc0', `stroke="${C.ink}" stroke-width="1.1"`) + T(G.X(i + 0.5), 193, n, { size: 14 }) + T(G.X(i + 0.5), G.Y(v) - 6, `${v}`, { size: 12.5 }); });
  return svg(350, 200, o);
};
const t15Width = () => {
  const G = graph({ x0: 46, y0: 168, w: 320, h: 128, xlo: 648, xm: 664, ym: 1.15, xticks: [650, 653, 656, 659, 662], yticks: [], grid: false, xname: '파장(nm)', yname: '상대 세기' });
  const f = x => { const d = Math.abs(x - 656) / 3; return 0.16 + (d < 1 ? 0.82 * Math.cos(d * PI / 2) ** 1.3 : 0) + 0.008 * Math.sin(x * 9); };
  let o = G.g + line(G.X(653), 168, G.X(653), G.Y(0.16), { c: C.soft, w: 1, dash: '3 3' }) + line(G.X(659), 168, G.X(659), G.Y(0.16), { c: C.soft, w: 1, dash: '3 3' }) + curve(G, f, 648, 664, RED, { n: 500, w: 2 });
  o += dim(G.X(653), G.Y(0.07), G.X(659), G.Y(0.07), '', {}) + T(G.X(656), G.Y(0.21) - 2, '약 6 nm', { size: 12.5 });
  return svg(400, 212, o);
};
const t16Var = () => {
  const G = graph({ x0: 46, y0: 168, w: 320, h: 128, xm: 70, ym: 2.2, xticks: [0, 14, 28, 42, 56, 70], yticks: [], grid: false, xname: '시간(일)', yname: '상대 밝기' });
  const f = t => t < 21 ? 1 + 0.06 * Math.sin(t / 3) : t < 35 ? 1 + 0.02 + 0.82 * (1 - Math.cos((t - 21) / 14 * PI)) / 2 : 1.84 - 0.5 * (1 - Math.exp(-(t - 35) / 22)) + 0.05 * Math.sin(t / 2.4);
  const o = G.g + curve(G, f, 0, 70, PURPLE, { n: 300, w: 2.4 }) + line(G.X(21), 168, G.X(21), G.Y(1.95), { c: C.soft, w: 1, dash: '3 3' }) + line(G.X(35), 168, G.X(35), G.Y(1.95), { c: C.soft, w: 1, dash: '3 3' }) + dim(G.X(21), G.Y(2.0), G.X(35), G.Y(2.0), '약 2주');
  return svg(400, 212, o);
};
const d4Spec = () => {
  const one = (x, type, c, title) => {
    const G = graph({ x0: x, y0: 150, w: 166, h: 112, xlo: 400, xm: 700, ym: 110, xticks: [400, 500, 600, 700], yticks: [], grid: false, xname: '파장(nm)' });
    return G.g + specCurve(G, type, c) + T(x + 83, 22, title, { size: 14 });
  };
  return svg(430, 192, one(18, 'abs', C.ink, '(가)') + one(232, 'emi', C.ink, '(나)'));
};

// ── 05 우주의 팽창
const i5Spec = () => {
  const x0 = 50, w = 330, X = nm => x0 + (nm - 385) / 45 * w;
  let o = '';
  [['정지', 393.4], ['A', 398.1], ['B', 402.5], ['C', 412.1], ['D', 420.8]].forEach(([n, l], i) => {
    const y = 26 + i * 32;
    o += TE(x0 - 8, y + 16, n, { size: 13 }) + rect(x0, y, w, 22, '#e9e2f6', `stroke="${C.ink}" stroke-width="1"`) + rect(X(l) - 2, y, 4, 22, '#1d1530') + T(X(l) + 27, y + 15.5, l.toFixed(1), { size: 12, halo: '' });
  });
  o += line(X(393.4), 16, X(393.4), 186, { c: RED, w: 1, dash: '4 3' }) + TS(X(393.4) - 12, 14, '원래 위치 393.4 nm', { size: 12, fill: '#B9352E' });
  for (const nm of [390, 400, 410, 420, 430]) o += line(X(nm), 188, X(nm), 193, { w: 1 }) + T(X(nm), 207, `${nm}`, { size: 12, w: 600 });
  o += TE(x0 + w + 36, 207, 'nm', { size: 12 });
  return svg(420, 214, o);
};
const hubble = ({ pts = [], lines = [], xm = 350, ym = 25000, xt, yt, extra = () => '' }) => {
  const G = graph({ x0: 58, y0: 186, w: 300, h: 148, xm, ym, xticks: xt, yticks: yt, xname: '거리(Mpc)', yname: '후퇴 속도(km/s)' });
  let o = G.g;
  for (const [h, c, x1 = xm, dash = ''] of lines) o += line(G.X(0), G.Y(0), G.X(x1), G.Y(h * x1), { c, w: 2.2, dash });
  for (const [d, v] of pts) o += circ(G.X(d), G.Y(v), 4.4, BLUE, 'stroke="#fff" stroke-width="1"');
  return svg(400, 232, o + extra(G));
};
const i5Result = () => hubble({ pts: [[50, 3600], [100, 6900], [200, 14300], [300, 20900]], lines: [[70, RED, 340]], xt: [0, 100, 200, 300], yt: [0, 5000, 10000, 15000, 20000, 25000] });
const d5Hubble = () => hubble({ pts: [[40, 3200], [80, 5700], [120, 9400], [160, 11700], [240, 18300], [280, 20700]], lines: [[75, RED, 300]], xm: 320, ym: 24000, xt: [0, 100, 200, 300], yt: [0, 5000, 10000, 15000, 20000] , extra: G => circ(G.X(200), G.Y(15000), 4.6, RED, 'stroke="#fff" stroke-width="1"') + line(G.X(200), 186, G.X(200), G.Y(15000), { c: C.soft, w: 1, dash: '3 3' }) + line(58, G.Y(15000), G.X(200), G.Y(15000), { c: C.soft, w: 1, dash: '3 3' }) });
const t18Hubble = () => hubble({ lines: [[80, BLUE, 150], [60, RED, 150]], xm: 160, ym: 13000, xt: [0, 50, 100, 150], yt: [0, 2000, 4000, 6000, 8000, 10000, 12000], extra: G => TS(G.X(150) + 4, G.Y(12000), '(가)', { size: 13.5, fill: '#205FA6' }) + TS(G.X(150) + 4, G.Y(9000), '(나)', { size: 13.5, fill: '#B9352E' }) + line(G.X(100), 186, G.X(100), G.Y(8000), { c: C.soft, w: 1, dash: '3 3' }) });
const x13Hubble = () => hubble({ lines: [[70, C.soft, 330, '6 4']], xm: 350, ym: 25000, xt: [0, 100, 200, 300], yt: [0, 5000, 10000, 15000, 20000, 25000], extra: G => [['A', 50, 3700], ['B', 100, 6800], ['C', 160, 11400], ['D', 220, 20500], ['E', 290, 20100]].map(([n, d, v]) => pt(G.X(d), G.Y(v), n, { dx: -10, dy: -6, c: BLUE })).join('') });
const t17Shift = () => {
  const x0 = 66, w = 310, X = nm => x0 + (nm - 620) / 80 * w;
  let o = '';
  [['실험실', 656.3], ['은하', 669.4]].forEach(([n, l], i) => {
    const y = 26 + i * 40;
    o += TE(x0 - 8, y + 18, n, { size: 13 }) + spectrum(x0, y, w, 26, [[l, 1.2, 0.95]], { from: 620, to: 700 }) + T(X(l) + (i ? 4 : -4), y - 5, `${l} nm`, { size: 12.5 });
  });
  for (const nm of [620, 640, 660, 680, 700]) o += line(X(nm), 96, X(nm), 101, { w: 1 }) + T(X(nm), 115, `${nm}`, { size: 12, w: 600 });
  return svg(400, 122, o);
};
const t19Density = () => {
  const G = graph({ x0: 44, y0: 170, w: 300, h: 134, xm: 10, ym: 10, xticks: [], yticks: [], grid: false, xname: '시간', yname: '우주의 평균 밀도' });
  let o = G.g + curve(G, t => 26 / (t + 2.6) ** 1.0, 0.1, 9.6, BLUE) + line(G.X(0), G.Y(3.6), G.X(9.6), G.Y(3.6), { c: RED, w: 2.6 });
  o += TS(G.X(0.6), G.Y(9.4), 'A', { size: 15, fill: '#205FA6' }) + TS(G.X(8.6), G.Y(3.6) - 8, 'B', { size: 15, fill: '#B9352E' });
  return svg(380, 206, o);
};
const t20CMB = () => { const { o, G, lm } = cmbPlot({ y0: 176, h: 136 }); return svg(400, 216, o + TS(G.X(lm) + 8, G.Y(1.02), '약 1.06 mm', { size: 12.5, fill: '#B9352E' })); };
const e5CMB = () => { const { o } = cmbPlot({ y0: 176, h: 136 }); return svg(400, 216, o); };
const d5Grid = () => {
  let o = rect(2, 2, 376, 130, '#0b1020', 'rx="8"');
  for (let i = 0; i <= 8; i++) o += line(36 + i * 38, 20, 36 + i * 38, 112, { c: '#33406a', w: 1 });
  for (const y of [28, 66, 104]) o += line(24, y, 352, y, { c: '#33406a', w: 1 });
  const g = (x, n, c) => circ(x, 66, 7, c) + LW(x, 52, n, { size: 15 });
  o += g(74, 'A', '#ffd27a') + g(150, 'B', '#8fd0ff') + g(302, 'C', '#ff9a8a') + dim(74, 92, 150, 92, '', { c: '#fff' }) + LW(112, 120, '거리 d') + dim(74, 118, 74, 118.1, '', { c: 'none' }) + line(150, 92, 302, 92, { c: '#fff', w: 1, dash: '4 3' }) + LW(228, 120, '거리 2d');
  return svg(380, 134, o);
};
const d5Inflate = () => { const { o } = inflateCurve({ mark: '㉠' }); return svg(410, 240, o); };
const x14Inflate = () => { const { o } = inflateCurve({ mark: '(가)' }); return svg(410, 240, o); };
const e5SN = () => {
  const G = graph({ x0: 52, y0: 186, w: 300, h: 148, xm: 1.0, ym: 10, xticks: [0, 0.25, 0.5, 0.75, 1.0], yticks: [], grid: false, xname: '적색 편이', yname: '겉보기 등급(위로 갈수록 큼)' });
  const base = z => 0.9 + 3.0 * Math.log10(1 + 30 * z) * 1.35, obs = z => base(z) + 1.35 * z * (1.35 - z);
  let o = G.g + curve(G, obs, 0.02, 1, RED) + curve(G, base, 0.02, 1, C.soft, { dash: '7 4' });
  o += T(G.X(0.55), G.Y(obs(0.55)) - 8, 'A', { size: 14, fill: '#B9352E', hw: 4 }) + T(G.X(0.62), G.Y(base(0.62)) + 19, 'B', { size: 14, fill: C.soft, hw: 4 });
  return svg(400, 222, o);
};
const x15Speed = () => {
  const G = graph({ x0: 44, y0: 172, w: 300, h: 136, xm: 9, ym: 10, xticks: [], yticks: [], grid: false, xname: '시간', yname: '팽창 속도' });
  const f = t => t < 6 ? 2.6 + 6.6 * ((6 - t) / 6) ** 2 : 2.6 + 0.5 * (t - 6) ** 1.6;
  let o = G.g;
  for (const t of [3, 6]) o += line(G.X(t), 172, G.X(t), 40, { c: C.soft, w: 1, dash: '4 3' });
  o += curve(G, f, 0, 9, RED);
  o += T(G.X(1.5), 190, 'A', { size: 14 }) + T(G.X(4.5), 190, 'B', { size: 14 }) + T(G.X(7.5), 190, 'C', { size: 14 });
  return svg(380, 214, o);
};

// ── 탐구 3, 4
const i3Frame = () => {
  const x0 = 50, y0 = 30, w = 320, h = 240, lo = Math.log10(2500), hi = Math.log10(30000);
  const X = t => x0 + (hi - Math.log10(t)) / (hi - lo) * w, Y = m => y0 + (m + 10) / 28 * h;
  let o = rect(x0, y0, w, h, '#fff');
  for (const t of [30000, 20000, 10000, 6000, 4000, 3000]) o += line(X(t), y0, X(t), y0 + h, { c: '#d9d1ba', w: 0.9 }) + T(X(t), y0 + h + 17, t.toLocaleString('en-US'), { size: 12, w: 600 });
  for (let m = -10; m <= 18; m += 2) o += line(x0, Y(m), x0 + w, Y(m), { c: m % 4 === 2 ? '#d9d1ba' : '#e9e3d2', w: 0.9 }) + ((m + 10) % 4 === 0 ? TE(x0 - 6, Y(m) + 4.5, m < 0 ? '−' + -m : m > 0 ? '+' + m : '0', { size: 12, w: 600 }) : '');
  o += rect(x0, y0, w, h, 'none', `stroke="${C.ink}" stroke-width="1.3"`) + TS(6, 20, '절대 등급', { size: 12 }) + TE(x0 + w, y0 + h + 34, '표면 온도(K)', { size: 12 });
  return { o, X, Y, H: y0 + h + 40 };
};
const i3Grid = () => { const F = i3Frame(); return svg(388, F.H, F.o); };
const i3Result = () => {
  const F = i3Frame();
  let o = F.o;
  const list = [['태양', 5800, 4.8, 8, 4], ['시리우스 A', 9900, 1.4, -8, 16, 'end'], ['베가', 9600, 0.6, -6, -7, 'end'], ['아케르나르', 15000, -2.7, -8, 4, 'end'], ['리겔', 12000, -6.8, -8, 4, 'end'], ['베텔게우스', 3600, -5.6, -8, -5, 'end'], ['아크투루스', 4300, -0.3, -8, -4, 'end'], ['알데바란', 3900, -0.6, 8, 10], ['프로키온 A', 6500, 2.7, 8, 4], ['프록시마', 3000, 15.5, -8, 4, 'end'], ['시리우스 B', 25000, 11.4, 8, 4]];
  for (const [n, t, m, dx, dy, anchor = 'start'] of list) o += circ(F.X(t), F.Y(m), 4.2, starColor(t), `stroke="${C.ink}" stroke-width="1.1"`) + T(F.X(t) + dx, F.Y(m) + dy, n, { size: 12, anchor, hw: 4 });
  return svg(388, F.H, o);
};
const i4Gals = () => {
  const items = [['A', 'galE0'], ['B', 'galSa'], ['C', 'galSBb'], ['D', 'galIrr'], ['E', 'galSBb'], ['F', 'galE5']];
  let o = '';
  items.forEach(([n, name], i) => {
    const x = 4 + (i % 3) * 140, y = 4 + Math.floor(i / 3) * 140;
    const pic = shot(name, x, y, 132);
    o += n === 'E' ? `<g transform="rotate(90 ${x + 66} ${y + 66}) translate(${2 * x + 132} 0) scale(-1 1)">${pic}</g>` : pic;
    o += circ(x + 15, y + 15, 11, '#fff') + T(x + 15, y + 20, n, { size: 14, halo: '' });
  });
  return svg(420, 284, o);
};

const inquiry = { i1Mars, i2Spec, i3Grid, i3Result, i4Gals, i5Spec, i5Result };
const types = { t1Solar, t2Moon, t3Config, t4Elong, t5Planck, t6Lum, t7Spec, t9Region, t10Track, t11Cluster, t13Gal, t14Color, t15Width, t16Var, t17Shift, t18Hubble, t19Density, t20CMB };
const questions = { d1Solar, d1Loop, d1Path, d1Inner, d1Crescent, e1Path, e1Venus, e1Dusk, d2Line, d2Planck, d2Class, e2Spec, e2Line, e2Planck, d3HR, d3Pre, d3Cluster, d3Onion, e3HR, e3Tracks, e3Inside, d4Barred, d4Gas, d4Radio, d4Spec, e4Ell, e4Radio,
  d5Hubble, d5Grid, d5Inflate, e5CMB, e5SN, x1Solar, x2Loop, x3Dusk, x6Spec, x7Planck, x8HR, x9Track, x10Irr, x11Color, x12Jet, x13Hubble, x14Inflate, x15Speed, z4HR };

export const FIGQ = { ...inquiry, i1Mars: fitQ(i1Mars, 400), i5Spec: fitQ(i5Spec, 400), ...Object.fromEntries(Object.entries({ ...types, ...questions }).map(([k, f]) => [k, fitQ(f, 380)])) , t3Config: fitQ(t3Config, 340), t4Elong: fitQ(t4Elong, 300), t9Region: fitQ(t9Region, 340), t10Track: fitQ(t10Track, 345) };
