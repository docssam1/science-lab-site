// 통합과학2 2단원 문항·탐구 그림. 문항 그림 글자는 약 16(두 단 쪽에서 7pt 위).
import { C, svg, txt, SHOTS, INK, SOFT, SUN, IR, VAPOR, WARM, COLD, NAVY, PROD, CONS, DECO, ABIO, r1, T, P, path, line, rect, circle, ellipse, dot, lead, tag, chip, head, arrow, curve, band, img, crop, needle, magnet, sunDisc, cloud, plot, smooth } from './h2-u02.fig-kit.js';
import { map as gmap, flow } from './m31-u03.fig-kit.js';
import { SHOTS as W } from './m21-u02.shots.js';

const S = 16;
const L = (x, y, t, o = {}) => T(x, y, t, { size: S, w: 800, ...o });
const t16 = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: S, w: 700, ...o });
const boxed = (x, y, w, h, t, { fill = '#fff', stroke = '#6b6150', size = S, color = INK, rx = 8 } = {}) => {
  const lines = [].concat(t);
  return rect(x, y, w, h, fill, stroke, 1.6, rx) + lines.map((s, i) => txt(x + w / 2, y + h / 2 + size * 0.36 + (i - (lines.length - 1) / 2) * (size + 3), s, { size, w: 800, fill: color })).join('');
};

// ── 01 생태계 ─────────────────────
function i1Cards() {
  const I = img('card-desk', 0, 0, 340, 170);
  const [rx, ry] = I.at('rabbitCards'), [fx, fy] = I.at('foxCards');
  let g = I.g;
  g += curve(fx + 56, fy - 46, fx + 6, fy - 66, fx - 36, fy - 8, { color: '#7a3c12', width: 3 });
  g += chip(rx, 16, '토끼 카드', { size: 15, color: '#1f6b2b', stroke: '#1f6b2b' }) + chip(fx + 6, 156, '여우 카드 던지기', { size: 15, color: '#7a3c12', stroke: '#7a3c12' });
  return svg(340, 170, g);
}

const abioBox = (x, y, w, h, list) => rect(x, y, w, h, '#eaf2fb', ABIO, 1.8, 10) + t16(x + w / 2, y + 24, '비생물 요소', { fill: ABIO, w: 800 }) + list;
function t1Relation() {
  let g = abioBox(4, 44, 110, 116, sunDisc(36, 96, 11) + `<path d="M84 84c8 10 11 15 11 20a11 11 0 0 1-22 0c0-5 3-10 11-20z" fill="#7cc1ee" stroke="#1f6fc0" stroke-width="1.3"/>` + t16(59, 148, '햇빛·물·공기', { size: 14 }));
  g += rect(208, 4, 188, 192, '#f4f9ee', PROD, 1.4, 12, '6 4');
  g += img('org-tree', 222, 8, 80, 92).g + L(318, 40, '나무');
  g += img('org-clover', 214, 124, 76, 50).g + L(252, 192, '토끼풀', { size: 15 });
  g += img('org-rabbit', 322, 116, 66, 58).g + L(356, 192, '토끼', { size: 15 });
  g += arrow(120, 66, 204, 40, { color: INK, width: 3 }) + tag(158, 36, '㉠', { size: 18 });
  g += arrow(204, 92, 120, 118, { color: INK, width: 3 }) + tag(166, 124, '㉡', { size: 18 });
  g += arrow(303, 152, 322, 152, { color: INK, width: 3, h: 9 }) + arrow(303, 152, 284, 152, { color: INK, width: 3, h: 9, halo: false }) + tag(303, 130, '㉢', { size: 18 });
  return svg(400, 200, g);
}

function t1Fox() {
  const k = 42, a = SHOTS['fox-arctic'], d = SHOTS['fox-desert'];
  let g = rect(2, 2, 216, 176, '#eef5fc', '#9fb9d6', 1.2, 10) + rect(222, 2, 216, 176, '#fdf3e0', '#d9b47a', 1.2, 10);
  g += img('fox-arctic', 110 - a.w * k / 2, 170 - a.h * k, a.w * k, a.h * k).g + img('fox-desert', 330 - d.w * k / 2, 170 - d.h * k, d.w * k, d.h * k).g;
  g += L(24, 26, '(가)', { size: 18 }) + L(246, 26, '(나)', { size: 18 });
  return svg(440, 180, g);
}

const pyr = (cx, base, widths, fills, h = 36, gap = 4) => widths.map((w, i) => rect(cx - w / 2, base - (i + 1) * h - i * gap, w, h, fills[i], '#6b4a20', 1.4, 3)).join('');
const PF = ['#a9d67f', '#ffd27a', '#f2a477', '#e88a7a', '#d97a86'];
function t1Pyramid() {
  let g = pyr(132, 180, [120, 82, 52], PF) + pyr(292, 180, [120, 30, 52], PF);
  g += line(233, 180 - 76, 233, 180 - 60, { stroke: '#fff' });
  g += t16(10, 166, '생산자', { anchor: 'start', size: 15 }) + t16(10, 126, '1차 소비자', { anchor: 'start', size: 15 }) + t16(10, 86, '2차 소비자', { anchor: 'start', size: 15 });
  g += arrow(200, 122, 224, 122, { width: 4, color: SOFT });
  g += t16(132, 28, '평형 상태', { w: 800 }) + t16(292, 28, '변화 직후', { w: 800 });
  g += arrow(348, 122, 316, 122, { width: 3, color: '#a3241b' }) + arrow(236, 122, 268, 122, { width: 3, color: '#a3241b' });
  return svg(360, 200, g);
}

function d1Forest2() {
  const I = img('eco-forest2', 0, 22, 400, 250);
  let g = I.g;
  const [sx, sy] = I.at('sun'); g += sunDisc(sx, Math.max(sy, 26), 16) + L(sx - 40, Math.max(sy, 26) + 6, '햇빛');
  const word = (x, y, t, to, under) => (to ? lead(x, y > 140 ? y - 26 : y + 6, ...to) : '') + T(x, y - 6, t, { size: 18, w: 800 }) + (under ? line(x - t.length * 9 - 2, y, x + t.length * 9 + 2, y, { stroke: '#c0281e', width: 2.6 }) : '');
  g += word(150, 34, '나무', I.at('tree'), true);
  g += word(150, 280, '풀', [I.at('grass')[0] - 8, I.at('grass')[1] + 6], true);
  g += word(258, 280, '토끼', I.at('rabbit'), false);
  g += word(350, 280, '버섯', I.at('mushroom'), false);
  return svg(400, 290, g);
}

function d1Forest() {
  const I = img('eco-forest', 0, 20, 480, 241);
  let g = I.g;
  const mark = (x, y, t, to) => lead(x, y, ...to) + tag(x, y, t, { size: 19 });
  g += mark(22, 40, '㉠', I.at('tree'));
  g += mark(62, 246, '㉡', [50, 191]);
  g += mark(196, 28, '㉢', I.at('rabbit'));
  g += mark(318, 28, '㉣', I.at('fox'));
  g += mark(372, 240, '㉤', I.at('mushroom'));
  return svg(480, 266, g);
}

// 잎 단면: 위 표피, 울타리 조직, 해면 조직, 아래 표피
function leafSection(x, y, w, layers) {
  const cell = (cx, cy, cw, ch, fill = '#b5da8a', dots = 3) => rect(cx, cy, cw, ch, fill, '#3f7a2a', 1.2, Math.min(cw, ch) * 0.4) + Array.from({ length: dots }, (_, i) => `<ellipse cx="${r1(cx + cw * (0.35 + 0.3 * (i % 2)))}" cy="${r1(cy + ch * (i + 1) / (dots + 1))}" rx="3" ry="2.2" fill="#2f7d22"/>`).join('');
  let g = '', yy = y;
  const skin = () => { for (let i = 0; i < Math.floor(w / 24); i++) g += rect(x + i * (w / Math.floor(w / 24)), yy, w / Math.floor(w / 24), 12, '#e8f2d8', '#5a8a3a', 1.2, 4); yy += 12; };
  skin();
  for (let k = 0; k < layers; k++) { const n = Math.floor(w / 17); for (let i = 0; i < n; i++) g += cell(x + i * (w / n) + 1, yy + 1, w / n - 2, 32, '#9ccf6a', 3); yy += 34; }
  const sh = layers > 1 ? 2 : 1;
  for (let k = 0; k < sh; k++) { const n = Math.floor(w / 28); for (let i = 0; i < n; i++) { const off = ((i + k) % 2) * 6; g += cell(x + i * (w / n) + 3 + (k % 2) * 5, yy + 3 + off, w / n - 9, 18, '#cbe6a4', 2); } yy += 27; }
  for (let i = 0; i < Math.floor(w / 24); i++) { const cw = w / Math.floor(w / 24); if (i === Math.floor(w / 48)) g += `<ellipse cx="${r1(x + i * cw + cw * 0.3)}" cy="${yy + 8}" rx="${r1(cw * 0.28)}" ry="7" fill="#7fb45a" stroke="#3f7a2a"/><ellipse cx="${r1(x + i * cw + cw * 0.72)}" cy="${yy + 8}" rx="${r1(cw * 0.28)}" ry="7" fill="#7fb45a" stroke="#3f7a2a"/>`; else g += rect(x + i * cw, yy, cw, 14, '#e8f2d8', '#5a8a3a', 1.2, 4); }
  return { g, h: yy + 14 - y };
}
function d1Leaf() {
  const a = leafSection(56, 16, 340, 3), b = leafSection(56, 16 + a.h + 36, 340, 1);
  let g = a.g + b.g;
  g += L(24, 16 + a.h / 2 + 6, '(가)', { size: 19 }) + L(24, 16 + a.h + 36 + b.h / 2 + 6, '(나)', { size: 19 });
  g += line(408, 16, 408, 16 + a.h, { width: 1.6 }) + line(402, 16, 414, 16) + line(402, 16 + a.h, 414, 16 + a.h);
  g += line(408, 16 + a.h + 36, 408, 16 + a.h + 36 + b.h, { width: 1.6 }) + line(402, 16 + a.h + 36, 414, 16 + a.h + 36) + line(402, 16 + a.h + 36 + b.h, 414, 16 + a.h + 36 + b.h);
  return svg(420, 16 + a.h + 36 + b.h + 12, g);
}

// 바다 깊이에 따라 닿는 빛
function d1Light() {
  let g = '<defs><linearGradient id="h2u02sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6effa"/><stop offset=".5" stop-color="#8fc3e4"/><stop offset="1" stop-color="#4a7fb0"/></linearGradient></defs>';
  g += rect(52, 34, 358, 176, 'url(#h2u02sea)', '#3f6f96', 1.2, 4) + path('M52 34 Q97 28 141 34 T231 34 T321 34 T410 34', { stroke: '#2f6c9c', width: 2 });
  g += arrow(26, 40, 26, 200, { width: 3, color: INK }) + L(26, 224, '깊이', { size: 16 });
  g += arrow(122, 40, 122, 86, { width: 7, color: '#c0271c' }) + arrow(224, 40, 224, 138, { width: 7, color: '#23752f' }) + arrow(326, 40, 326, 194, { width: 7, color: '#17479e' });
  g += L(122, 20, '빨간빛', { fill: '#c0271c' }) + L(224, 20, '초록빛', { fill: '#23752f' }) + L(326, 20, '파란빛', { fill: '#17479e' });
  return svg(420, 232, g);
}

function d1Web() {
  const node = (n, x, y, w, h, t, tx, ty) => img(n, x - w / 2, y - h / 2, w, h).g + L(tx, ty, t, { size: 18 });
  const a = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { width: 3, color: '#5d4a2c' });
  let g = node('org-grass', 190, 224, 84, 62, '풀', 250, 244);
  g += node('org-hopper', 74, 146, 74, 50, '메뚜기', 74, 188);
  g += node('org-rabbit', 312, 142, 66, 54, '토끼', 312, 188);
  g += node('org-frog', 74, 52, 74, 50, '개구리', 74, 94);
  g += node('org-snake', 250, 46, 118, 32, '뱀', 250, 82);
  g += a(156, 214, 104, 172) + a(224, 214, 282, 170) + a(74, 122, 74, 102) + a(114, 50, 186, 48) + a(300, 112, 278, 72);
  return svg(380, 252, g);
}

function d1Cycle() {
  const G = plot({ x: 52, y: 30, w: 366, h: 224, xr: [0, 20], yr: [0, 100], xt: [0, 5, 10, 15, 20], yt: [0, 50, 100], xlab: '연도(년)', ylab: '개체 수(상댓값)' });
  const A = t => 62 + 30 * Math.sin(2 * Math.PI * t / 10), B = t => 28 + 16 * Math.sin(2 * Math.PI * (t - 2.5) / 10);
  const pts = f => Array.from({ length: 41 }, (_, i) => [G.X(i / 2), G.Y(f(i / 2))]);
  let g = G.g + smooth(pts(A), { stroke: PROD, width: 3 }) + smooth(pts(B), { stroke: '#a3241b', width: 3, dash: '8 5' });
  g += L(G.X(3.6), G.Y(96), 'A', { fill: PROD, size: 18 }) + L(G.X(6.4), G.Y(50), 'B', { fill: '#a3241b', size: 18 });
  return svg(440, 314, g);
}

function x1Arrows() {
  let g = abioBox(4, 34, 124, 92, t16(66, 90, '빛·온도·물', { size: 15 }) + t16(66, 112, '흙·공기', { size: 15 }));
  g += rect(222, 4, 174, 150, '#f4f9ee', PROD, 1.4, 12, '6 4');
  g += boxed(248, 14, 122, 38, '생물 A', { stroke: PROD }) + boxed(248, 104, 122, 38, '생물 B', { stroke: CONS });
  g += arrow(218, 52, 132, 52, { width: 3 }) + tag(175, 30, '㉠', { size: 18 });
  g += arrow(132, 108, 218, 108, { width: 3 }) + tag(175, 132, '㉡', { size: 18 });
  g += arrow(309, 58, 309, 100, { width: 3 }) + arrow(309, 100, 309, 56, { width: 3, halo: false }) + tag(336, 79, '㉢', { size: 18 });
  return svg(400, 158, g);
}

function energyPyr(rows, { w0 = 250, h = 36, cx = 200, vx, names = true, W0 = 340, H0 = 160 } = {}) {
  let g = '';
  rows.forEach(([name, v, w], i) => {
    const y = H0 - 8 - (i + 1) * (h + 2);
    g += rect(cx - w / 2, y, w, h, PF[i], '#6b4a20', 1.4, 3);
    g += t16(cx, y + h / 2 + 6, v, { w: 800, fill: '#5a2a06' });
    if (names) g += t16(6, y + h / 2 + 6, name, { anchor: 'start', size: 15 });
  });
  return g;
}
function x1Energy() {
  return svg(340, 164, energyPyr([['생산자', '10000', 222], ['1차 소비자', '800', 150], ['2차 소비자', '120', 104], ['3차 소비자', '24', 64]], { cx: 222, H0: 162 }));
}
function x1Five() {
  let g = '';
  const rows = [['생산자', 196], ['1차 소비자', 122], ['2차 소비자', 66], ['3차 소비자', 32], ['4차 소비자', 14]];
  rows.forEach(([n, w], i) => {
    const y = 176 - (i + 1) * 34, x0 = 196 - w / 2;
    g += rect(x0, y, w, 30, PF[i], '#6b4a20', 1.4, 3) + t16(4, y + 21, n, { anchor: 'start', size: 15 });
    g += curve(x0 + w + 2, y + 16, x0 + w + 16, y + 2, x0 + w + 34, y + 12, { color: IR, width: 2.4 });
  });
  g += L(338, 164, '열', { fill: IR });
  return svg(360, 180, g);
}
function x1Pred() {
  const G = plot({ x: 30, y: 26, w: 396, h: 130, xr: [0, 20], yr: [0, 100], grid: false, ylab: '개체 수' });
  const A = t => 55 + 30 * Math.sin(2 * Math.PI * t / 10), B = t => 36 + 22 * Math.sin(2 * Math.PI * (t - 2.5) / 10);
  const pts = f => Array.from({ length: 41 }, (_, i) => [G.X(i / 2), G.Y(f(i / 2))]);
  let g = rect(G.X(3.6), 26, G.X(6.4) - G.X(3.6), 130, '#f4e4b8', 'none') + G.g.replace(/<rect[^>]*fill="#fff"[^>]*\/>/, '');
  g += smooth(pts(A), { stroke: PROD, width: 3 }) + smooth(pts(B), { stroke: '#a3241b', width: 3, dash: '8 5' });
  g += L(G.X(2.2), G.Y(93), 'A', { fill: PROD, size: 18 }) + L(G.X(8.3), G.Y(56), 'B', { fill: '#a3241b', size: 18 }) + L(G.X(5), 46, '(가)', { size: 17 });
  g += t16(426, 176, '시간', { anchor: 'end' });
  return svg(440, 182, g);
}
function x1Road() { return svg(420, 206, img('road-bridge', 0, 0, 420, 206).g); }

// ── 02 지구 환경 ─────────────────
// 열수지 그림: 값이 글자(A·B·C)인 화살표는 굵기를 똑같이 두어 값이 짐작되지 않게 한다.
function budget(v) {
  const k = 0.2, fix = 12;
  const wid = s => (/^[0-9]+$/.test(s) ? Math.max(3.5, +s * k) : fix);
  const col = (s, kind) => {
    const letter = !/^[0-9]+$/.test(s);
    const base = kind === 'sun' ? { fill: '#ffd873', stroke: '#b97800' } : kind === 'ir' ? { fill: '#f4a59c', stroke: '#b0352a' } : { fill: '#a9d3f5', stroke: '#1f6fc0' };
    return letter ? { fill: '#fff', stroke: base.stroke } : base;
  };
  const val = (x, y, s, o = {}) => T(x, y, s, { size: 18, w: 800, ...o });
  let g = rect(2, 42, 476, 142, '#e1eefa', 'none') + rect(2, 214, 476, 66, '#e2c99a', 'none') + line(2, 42, 478, 42, { stroke: '#8fb1d4', width: 1.2, dash: '5 4' }) + line(2, 214, 478, 214, { stroke: '#7a5a2a', width: 1.6 });
  g += t16(412, 32, '우주', { anchor: 'end', fill: SOFT, w: 800 }) + t16(474, 204, '대기', { anchor: 'end', fill: '#1d5688', w: 800 }) + t16(474, 272, '지표', { anchor: 'end', fill: '#6b4a1a', w: 800 });
  g += band(84, 4, 84, 66, wid('100'), col('100', 'sun')) + T(68, 26, `태양 ${v.sun}`, { size: S, w: 800, anchor: 'end' });
  g += band(84, 64, 84, 234, wid(v.surfAbs), col(v.surfAbs, 'sun')) + T(84, 254, '지표 흡수', { size: S }) + val(84, 274, v.surfAbs);
  g += band(88, 64, 142, 116, wid(v.atmAbs), col(v.atmAbs, 'sun')) + T(146, 138, '대기 흡수', { size: S }) + val(146, 159, v.atmAbs);
  g += band(88, 62, 144, 6, wid(v.ref), col(v.ref, 'sun')) + T(148, 22, `반사 ${v.ref}`, { size: S, anchor: 'start' });
  // 지표 복사: 우주로 직접 + 대기로
  g += band(232, 214, 232, 6, wid(v.toSpace), col(v.toSpace, 'ir')) + val(240, 22, v.toSpace, { anchor: 'start' });
  g += band(264, 214, 264, 126, v.toAtm ? wid(v.toAtm) : fix + 6, col(v.toAtm || v.up, 'ir')) + (v.toAtm ? val(264, 116, v.toAtm) : '');
  g += rect(188, 224, 120, 52, '#fff', IR, 1.4, 6) + t16(248, 245, '지표 복사', { w: 800 }) + val(248, 268, v.up, { fill: IR });
  if (v.evap) g += band(322, 214, 322, 128, wid(v.evap), col(v.evap, 'ev')) + [].concat(v.evapName ?? '증발·대류').map((t, i, a) => T(322, 94 - (a.length - 1 - i) * 18, t, { size: 16 })).join('') + val(322, 116, v.evap, { fill: VAPOR });
  g += band(398, 116, 398, 214, wid(v.back), col(v.back, 'ir')) + T(398, 70, '대기→지표', { size: 16 }) + val(398, 92, v.back, { fill: IR });
  g += band(450, 116, 450, 6, wid(v.out), col(v.out, 'ir')) + T(438, 134, '대기→우주', { size: 16 }) + val(438, 156, v.out, { fill: IR });
  return svg(480, 280, g);
}
const t2Budget = () => budget({ sun: '100', ref: '30', atmAbs: 'C', surfAbs: '45', up: 'A', toSpace: '12', evap: '29', evapName: ['증발 22', '대류 7'], back: '89', out: 'B' });
const x2Budget = () => budget({ sun: '100', ref: '30', atmAbs: '25', surfAbs: 'A', up: '', toSpace: 'B', toAtm: '100', evap: '23', back: 'C', out: '60' });
const e2Budget = () => budget({ sun: '100', ref: '30', atmAbs: '23', surfAbs: '47', up: '114', toSpace: '12', toAtm: '102', evap: 'A', back: '97', out: '58' });
const x5Budget = () => budget({ sun: '100', ref: '30', atmAbs: 'A', surfAbs: '45', up: '114', toSpace: '12', toAtm: '102', evap: '25', back: 'C', out: 'B' });

function i2Budget() {
  const one = (x, title, up, down, dots) => {
    let g = rect(x, 28, 226, 122, '#dcecf9', 'none') + rect(x, 170, 226, 28, '#e2c99a', 'none');
    for (let i = 0; i < dots; i++) g += circle(x + 10 + (i * 47) % 208, 78 + (i * 29) % 62, 3, '#9db7d3');
    g += t16(x + 113, 20, title, { w: 800 });
    g += arrow(x + 24, 34, x + 24, 172, { color: SUN, width: 8 }) + T(x + 28, 62, '태양', { size: 15, anchor: 'start' }) + T(x + 28, 80, '흡수 70', { size: 15, anchor: 'start' });
    g += arrow(x + 204, 110, x + 204, 34, { color: IR, width: 8 }) + T(x + 198, 56, '우주 70', { size: 15, anchor: 'end' });
    g += arrow(x + 90, 170, x + 90, 100, { color: IR, width: 8 + (up - 114) * 0.6 }) + T(x + 90, 186 + 8, `지표 복사 ${up}`, { size: 15, anchor: 'middle' });
    g += arrow(x + 144, 100, x + 144, 170, { color: '#e06a4d', width: 7 + (down - 94) * 0.6 }) + T(x + 140, 96, `대기→지표 ${down}`, { size: 15 });
    return g;
  };
  return svg(460, 204, one(2, '(가) 처음', 114, 94, 8) + one(232, '(다) 새 평형', 118, 99, 22));
}

function i3Scen() {
  const G = plot({ x: 46, y: 30, w: 270, h: 160, xr: [2000, 2100], yr: [0, 5], xt: [2000, 2050, 2100], yt: [0, 1, 2, 3, 4, 5], xlab: '연도', ylab: '기온 상승(℃)' });
  const sc = [['SSP5-8.5', [0.85, 1.35, 2.4, 3.4, 4.4], '#a3241b', ''], ['SSP2-4.5', [0.85, 1.35, 2.0, 2.4, 2.7], '#d9822b', '9 4'], ['SSP1-2.6', [0.85, 1.35, 1.7, 1.8, 1.8], '#2e7d32', '3 3'], ['SSP1-1.9', [0.85, 1.35, 1.6, 1.5, 1.4], '#1f56ad', '12 3 3 3']];
  let g = G.g;
  for (const [n, v, c, d] of sc) g += smooth([2000, 2025, 2050, 2070, 2090].map((t, i) => [G.X(t), G.Y(v[i])]), { stroke: c, width: 3, dash: d });
  const lab = [['SSP5-8.5 · 4.4', 4.4, '#a3241b'], ['SSP2-4.5 · 2.7', 2.75, '#a85c10'], ['SSP1-2.6 · 1.8', 2.0, '#2e7d32'], ['SSP1-1.9 · 1.4', 1.2, '#1f56ad']];
  for (const [t, y, c] of lab) g += t16(322, G.Y(y) + 5, t, { anchor: 'start', size: 15, fill: c, w: 800 });
  return svg(440, 232, g);
}

function t2Current() {
  const M = gmap('mapPacific', { w: 420, h: 228, lonW: 112, lonE: 252, latMid: 28 });
  const f = pts => flow(M.pts(pts), { color: NAVY, width: 4.5, h: 13 });
  let g = M.g;
  g += f([[128, 18], [123.5, 24], [130, 30], [141, 35], [150, 37]]) + f([[154, 40], [180, 43], [205, 44], [226, 45]]) + f([[232, 42], [235, 33], [239, 25], [240, 18]]) + f([[232, 13], [200, 12], [170, 12], [138, 13]]);
  for (const d of [15, 40]) { const [, y] = M.p(112, d); g += line(0, y, 420, y, { stroke: '#46566e', width: 1.1, dash: '4 5' }) + T(212, y - 5, `${d}°N`, { size: 15 }); }
  const tg = (lon, lat, s) => { const [x, y] = M.p(lon, lat); return tag(x, y, s, { size: 19 }); };
  g += tg(122, 33, '㉠') + tg(186, 49, '㉡') + tg(227, 30, '㉢') + tg(186, 7, '㉣');
  return svg(420, 228, g);
}

function ensoPair(a, b, { names = true, h = 176 } = {}) {
  const one = (n, x, mark) => {
    const I = img(n, x + 2, 26, 232, 138);
    let g = rect(x, 2, 236, h - 4, '#fbfaf6', '#c9bda2', 1.2, 10) + I.g + t16(x + 118, 24, mark, { w: 800, size: 18 });
    if (names) g += t16(x + 46, h - 10, '서쪽', { w: 800 }) + t16(x + 190, h - 10, '동쪽', { w: 800 });
    return g;
  };
  return one(a, 2, '(가)') + one(b, 242, '(나)');
}
const t2Enso = () => svg(480, 188, ensoPair('enso-normal', 'enso-elnino', { h: 188 }));

function d2Co2() {
  const G = plot({ x: 56, y: 34, w: 346, h: 210, xr: [1960, 2022], yr: [300, 430], xt: [1960, 1980, 2000, 2020], yt: [300, 340, 380, 420], xlab: '연도', ylab: '이산화 탄소 농도(ppm)' });
  const base = [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2022, 418]];
  const at = t => { for (let i = 1; i < base.length; i++) if (t <= base[i][0]) { const [a, va] = base[i - 1], [b, vb] = base[i]; return va + (vb - va) * (t - a) / (b - a); } return 418; };
  const pts = [];
  for (let m = 0; m <= 62 * 8; m++) { const t = 1960 + m / 8; pts.push([G.X(t), G.Y(at(t) + 3.2 * Math.sin(2 * Math.PI * (t % 1)))]); }
  return svg(420, 290, G.g + path(P(pts), { stroke: '#a3241b', width: 1.5 }));
}

function d2Ice() {
  const I = img('ice-sea-land', 0, 20, 400, 198);
  let g = I.g;
  g += sunDisc(36, 24, 13) + arrow(52, 36, 92, 80, { color: SUN, width: 3.6 });
  const lab = (x, y, t, to) => lead(x, y + 4, ...to) + L(x, y, t, { size: 18 });
  g += lab(160, 26, '바다 얼음', I.at('seaIce'));
  g += lab(312, 18, '육지 얼음', I.at('landIce'));
  return svg(400, 222, g);
}

function earthGlobe(x, y, r) {
  const s = SHOTS.globe;
  const I = img('globe', x - r * s.w / 6, y - r * s.h / 6, r * s.w / 3, r * s.h / 3);
  return I.g;
}
function d2Balance() {
  let g = earthGlobe(130, 110, 62);
  g += arrow(8, 110, 62, 110, { color: SUN, width: 11 }) + arrow(198, 110, 252, 110, { color: IR, width: 11 });
  g += L(38, 88, '들어옴', { size: 17 }) + L(222, 88, '나감', { size: 17 });
  return svg(260, 190, g);
}
function d2Reflect() {
  let g = sunDisc(30, 30, 18) + earthGlobe(172, 186, 66);
  g += arrow(52, 50, 128, 140, { color: SUN, width: 14 }) + L(84, 112, '태양 100', { anchor: 'end' });
  g += arrow(136, 122, 148, 36, { color: SUN, width: 6 }) + L(160, 58, '반사 30', { anchor: 'start' });
  g += arrow(228, 148, 298, 78, { color: IR, width: 10 }) + L(292, 122, '나가는', { size: 16 }) + L(292, 142, '복사 ?', { size: 16 });
  return svg(320, 256, g);
}
function d2Wind() {
  const s = SHOTS.globe, cx = 182, cy = 178, R = 146;
  const lat = d => cy - R * Math.sin(d * Math.PI / 180), half = d => R * Math.cos(d * Math.PI / 180);
  const I = img('globe', cx - R * s.w / 6, cy - R * s.h / 6, R * s.w / 3, R * s.h / 3);
  let g = `<clipPath id="h2u02w"><rect x="0" y="0" width="360" height="${cy}"/></clipPath><g clip-path="url(#h2u02w)">${I.g}</g>`;
  const sec = (a, b, f) => `<path d="M${r1(cx - half(a))} ${r1(lat(a))}A${R} ${R} 0 0 1 ${r1(cx - half(b))} ${r1(lat(b))}L${r1(cx + half(b))} ${r1(lat(b))}A${R} ${R} 0 0 1 ${r1(cx + half(a))} ${r1(lat(a))}Z" fill="${f}"/>`;
  g += sec(0, 30, 'rgba(255,214,120,.42)') + sec(30, 60, 'rgba(255,255,255,.34)') + sec(60, 89.9, 'rgba(140,190,240,.5)');
  for (const d of [0, 30, 60]) g += line(cx - half(d), lat(d), cx + half(d), lat(d), { stroke: '#fff', width: 2 }) + T(cx - half(d) - 6, lat(d) + 5, `${d}°`, { size: S, anchor: 'end' });
  g += T(cx, lat(90) - 6, '90°', { size: S }) + L(cx, lat(13), '(가)', { size: 20 }) + L(cx, lat(42), '(나)', { size: 20 }) + lead(cx + 98, lat(78), cx + 26, lat(70)) + L(cx + 122, lat(78) + 2, '(다)', { size: 20 });
  return svg(350, 190, g);
}

function d2Anom() {
  const s = W['world-base'], [tx, ty] = s.at.tl, [bx, by] = s.at.br;
  const lon = [120, 292], lat = [28, -28], w = 440, fx = l => tx + (l + 20) / 360 * (bx - tx), fy = a => ty + (80 - a) / 150 * (by - ty);
  const vx = fx(lon[0]) * s.w, vw = (fx(lon[1]) - fx(lon[0])) * s.w, vy = fy(lat[0]) * s.h, vh = (fy(lat[1]) - fy(lat[0])) * s.h, h = w * vh / vw;
  const X = l => (l - lon[0]) / (lon[1] - lon[0]) * w, Y = a => (lat[0] - a) / (lat[0] - lat[1]) * h;
  let g = `<svg x="0" y="0" width="${w}" height="${r1(h)}" viewBox="${r1(vx * 100)} ${r1(vy * 100)} ${r1(vw * 100)} ${r1(vh * 100)}" preserveAspectRatio="none"><image href="https://docssam1.github.io/science-lab-assets/textbook/m21-u02/world-base.webp" x="0" y="0" width="${s.w * 100}" height="${s.h * 100}" preserveAspectRatio="none"/></svg>`;
  const blob = (l, a, rl, ra, fill) => ellipse(X(l), Y(a), X(l + rl) - X(l), Y(a - ra) - Y(a), fill);
  g += blob(232, 0, 48, 13, 'rgba(250,196,110,.85)') + blob(240, 0, 38, 9, 'rgba(240,134,62,.9)') + blob(250, 0, 27, 5.5, 'rgba(206,52,36,.95)') + blob(140, 4, 17, 11, 'rgba(150,190,235,.85)');
  g += line(0, Y(0), w, Y(0), { stroke: '#333', width: 1.1, dash: '6 5' }) + T(X(172), Y(0) - 6, '적도', { size: S });
  g += rect(0, 0, w, h, 'none', '#6b6150', 1.2);
  g += T(X(121), Y(-15), '인도네시아', { size: 15, anchor: 'start' }) + T(X(290), Y(-15), '페루', { size: 15, anchor: 'end' });
  const cols = ['#588cd2', '#96beeb', '#f3f3ef', '#fac46e', '#f0863e', '#ce3424'], y0 = h + 12;
  g += cols.map((c, i) => rect(104 + i * 42, y0, 42, 14, c, '#6b6150', 0.8)).join('');
  ['−2', '−1', '0', '+1', '+2', '+3'].forEach((v, i) => { g += t16(125 + i * 42, y0 + 32, v, { size: 15 }); });
  g += t16(366, y0 + 12, '(℃)', { size: 15, anchor: 'start' }) + t16(96, y0 + 12, '수온 편차', { size: 15, anchor: 'end' });
  return svg(440, r1(y0 + 38), g);
}

function d2Loop() {
  const b = (x, y, w, t, f = '#fdf0dc') => boxed(x - w / 2, y - 21, w, 42, t, { fill: f, stroke: '#a8651c' });
  const a = p => curve(...p, { color: '#a8651c', width: 3.4 });
  let g = b(62, 34, 112, '지나친 방목', '#fff') + b(222, 34, 112, '식생 감소');
  g += b(328, 126, 118, '㉠', '#fff') + b(200, 208, 200, '식물이 자라기 어려움');
  g += arrow(120, 34, 162, 34, { color: '#a8651c', width: 3.4 });
  g += a([280, 40, 340, 52, 338, 102]) + a([342, 150, 344, 196, 304, 206]) + a([160, 186, 140, 110, 196, 58]);
  return svg(400, 240, g);
}

function x2Stop() {
  const G = plot({ x: 30, y: 26, w: 270, h: 176, xr: [0, 10], yr: [0, 10], grid: false, ylab: '상댓값' });
  const p = a => a.map(([x, y]) => [G.X(x), G.Y(y)]);
  let g = G.g + line(G.X(4), 26, G.X(4), 202, { stroke: '#8a8272', width: 1.4, dash: '5 4' });
  g += path(P(p([[0, 3], [2, 4.4], [4, 6], [4.05, 0.15], [10, 0.15]])), { stroke: '#1f1b14', width: 3 });
  g += path(P(p([[0, 3.8], [2, 5.4], [4, 7.4]])), { stroke: '#8a4a00', width: 2.8, dash: '9 5' }) + smooth(p([[4, 7.4], [6, 6.8], [8, 6.45], [10, 6.2]]), { stroke: '#8a4a00', dash: '9 5' });
  g += path(P(p([[0, 2], [2, 3.5], [4, 5.2]])), { stroke: '#c92f27', width: 2.8, dash: '3 4' }) + smooth(p([[4, 5.2], [6, 5.35], [8, 5.35], [10, 5.3]]), { stroke: '#c92f27', dash: '3 4' });
  g += L(G.X(8), G.Y(7.9), '농도', { fill: '#8a4a00' }) + L(G.X(8), G.Y(5.0), '기온', { fill: '#c92f27' }) + L(G.X(7.4), G.Y(1.0), '배출') + L(G.X(4) + 2, 222, '배출을 0으로', { size: 15 }) + t16(300, 244, '시간', { anchor: 'end' });
  return svg(320, 252, g);
}

function x2Temp() {
  const G = plot({ x: 54, y: 36, w: 322, h: 220, xr: [1880, 2020], yr: [-0.4, 1.4], xt: [1880, 1920, 1960, 2000], yt: [-0.4, 0, 0.4, 0.8, 1.2], xlab: '연도', fy: v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) });
  const R = v => 36 + 220 - (v - 260) / 180 * 220;
  let g = G.g + line(376, 32, 376, 256, { width: 1.8 });
  for (const v of [280, 320, 360, 400, 440]) g += t16(382, R(v) + 5, String(v), { anchor: 'start', size: 15 });
  const base = [[1880, -0.02], [1890, -0.1], [1900, 0.0], [1910, -0.2], [1920, -0.05], [1930, 0.05], [1940, 0.22], [1950, 0.02], [1960, 0.12], [1970, 0.1], [1980, 0.35], [1990, 0.5], [2000, 0.68], [2010, 0.88], [2020, 1.15]];
  const at = t => { for (let i = 1; i < base.length; i++) if (t <= base[i][0]) { const [a, va] = base[i - 1], [b, vb] = base[i]; return va + (vb - va) * (t - a) / (b - a); } return 1.15; };
  const temp = []; for (let y = 1880; y <= 2020; y += 2) temp.push([G.X(y), G.Y(at(y) + 0.09 * Math.sin(y * 1.9) * (y === 2020 ? 0 : 1))]);
  const co2 = [[1880, 291], [1900, 296], [1920, 303], [1940, 311], [1960, 317], [1980, 339], [2000, 370], [2020, 414]].map(([t, v]) => [G.X(t), R(v)]);
  g += path(P(temp), { stroke: '#c92f27', width: 2.4 }) + smooth(co2, { stroke: '#1f1b14', dash: '8 5' });
  g += t16(4, 20, '기온 편차(℃)', { anchor: 'start', fill: '#a3241b', w: 800 }) + t16(436, 20, 'CO₂(ppm)', { anchor: 'end', w: 800 });
  g += L(G.X(1894), G.Y(0.3), '기온', { fill: '#a3241b' }) + L(G.X(1958), R(366), '이산화 탄소') + lead(G.X(1966), R(358), G.X(1970), R(326));
  return svg(440, 300, g);
}

function x2Lat() {
  const G = plot({ x: 36, y: 30, w: 310, h: 226, xr: [0, 90], yr: [0, 360], xt: [0, 30, 60, 90], xlab: '위도(°)', ylab: '에너지양(상댓값)', fx: v => v + '°' });
  const pts = f => Array.from({ length: 19 }, (_, i) => { const d = i * 5, x = Math.cos(d * Math.PI / 180) ** 2; return [G.X(d), G.Y(f(x))]; });
  let g = G.g + smooth(pts(x => 50 + 280 * x), { stroke: '#d97a00', width: 3 }) + smooth(pts(x => 150 + 123 * x), { stroke: '#1f56ad', width: 3, dash: '9 5' });
  g += L(G.X(14), G.Y(346), '흡수량', { fill: '#8a4a00' }) + L(G.X(74), G.Y(196), '방출량', { fill: '#1f56ad' });
  return svg(380, 298, g);
}

const cellArrow = (pts, color = '#c9781a') => flow(pts, { color, width: 4, h: 13 });
function x2Desert() {
  let g = rect(4, 6, 292, 174, '#f2f7fd', 'none', 1, 8);
  g += rect(4, 180, 150, 26, '#8fbf72', '#4f7a3a', 1.2) + rect(154, 180, 142, 26, '#e8c37c', '#a8812f', 1.2);
  g += cellArrow([[62, 162], [58, 100], [66, 56]]) + cellArrow([[76, 42], [150, 34], [216, 42]]) + cellArrow([[228, 56], [236, 100], [230, 160]]) + cellArrow([[216, 168], [146, 172], [78, 168]]);
  g += cloud(62, 24, 0.9, '#dfe6ee') + line(48, 36, 44, 48, { stroke: VAPOR, width: 2 }) + line(80, 36, 76, 48, { stroke: VAPOR, width: 2 });
  g += sunDisc(264, 26, 11);
  g += L(62, 226, '적도') + L(232, 226, '위도 30°');
  return svg(300, 234, g);
}

function x2Enso() { return svg(480, 188, ensoPair('enso-normal', 'enso-elnino', { names: false, h: 188 }) + t16(48, 180, '인도네시아', { size: 15 }) + t16(200, 180, '페루', { size: 15 }) + t16(288, 180, '인도네시아', { size: 15 }) + t16(440, 180, '페루', { size: 15 })); }

// ── 03 태양 에너지와 발전 ─────────
function i4Kit() {
  const I = img('coil-kit', 0, 18, 360, 142);
  let g = I.g;
  const lab = (x, y, t, to) => lead(x, to[1] > y ? y + 4 : y - 16, ...to) + L(x, y, t, { size: 15 });
  g += lab(80, 16, '코일', I.at('coil'));
  g += lab(32, 180, '막대자석', I.at('magnet'));
  g += lab(296, 16, '검류계', [I.at('galvo')[0], I.at('galvo')[1] + 8]);
  g += lab(222, 180, '발광 다이오드', I.at('led'));
  return svg(360, 190, g);
}
const nuc = (x, y, r, fill, stroke) => circle(x, y, r, fill, stroke, 1.4);
const H4 = (x, y, r = 15, t = '') => [[-18, -18], [20, -8], [-12, 18], [24, 24]].map(([dx, dy]) => nuc(x + dx, y + dy, r, '#e5574e', '#8e231c') + txt(x + dx, y + dy + 6, t || '+', { size: 16, w: 800, fill: '#fff' })).join('');
const He = (x, y, r = 15, t = true) => [[-11, -11, 1], [11, -9, 0], [-9, 12, 0], [12, 12, 1]].map(([dx, dy, p]) => nuc(x + dx, y + dy, r, p ? '#e5574e' : '#b9b3a6', p ? '#8e231c' : '#5c574c') + (p && t ? txt(x + dx, y + dy + 6, '+', { size: 16, w: 800, fill: '#fff' }) : '')).join('');
function t3Fusion() {
  let g = rect(8, 8, 170, 126, '#fbfaf6', '#c9bda2', 1.2, 12) + rect(222, 8, 170, 126, '#fbfaf6', '#c9bda2', 1.2, 12);
  g += H4(90, 70) + He(307, 70) + arrow(184, 71, 218, 71, { width: 5, color: '#6b4a1a' });
  g += t16(93, 162, '(가)', { w: 800, size: 18 }) + t16(307, 162, '(나)', { w: 800, size: 18 });
  return svg(400, 172, g);
}
function d3Fusion() {
  let g = rect(8, 8, 170, 118, '#fdf3e0', '#d9a441', 1.4, 60) + rect(222, 8, 170, 118, '#fdf3e0', '#d9a441', 1.4, 60);
  g += H4(90, 66, 14) + He(307, 66, 14) + arrow(184, 67, 218, 67, { width: 5, color: '#6b4a1a' });
  g += t16(93, 154, '(가) 반응 전', { w: 800 }) + t16(307, 154, '(나) 반응 후', { w: 800 });
  return svg(400, 164, g);
}
function t3Dam() {
  const I = img('dam-hydro', 0, 8, 440, 210);
  let g = I.g;
  const [lx, ly] = I.at('lake'), [px, py] = I.at('penstock'), [gx, gy] = I.at('generator');
  g += tag(lx - 20, ly + 2, '㉠', { size: 20 }) + tag(px - 26, py + 14, '㉡', { size: 20 }) + lead(px - 12, py + 6, px, py) + tag(gx + 50, gy - 10, '㉢', { size: 20 }) + lead(gx + 36, gy - 6, gx + 12, gy);
  return svg(440, 222, g);
}
function coilRow(n, y, pos, mark, motion) {
  const I = img(n, 46, y, 390, 118);
  let g = I.g + (pos ? needle(I, pos, 2.2) : '');
  const [mx, my] = I.at('magTop'), [px, py] = I.at('pivot');
  if (motion === 'in') g += arrow(mx - 18, my - 7, mx + 36, my - 7, { color: '#1d5688', width: 4.4 });
  if (motion === 'out') g += arrow(mx + 40, my - 7, mx - 16, my - 7, { color: '#1d5688', width: 4.4 });
  if (!pos) g += circle(px, py - 14, 17, '#fff', INK, 1.8) + txt(px, py - 7, '?', { size: 22, w: 800 });
  if (mark) g += L(22, y + 66, mark, { size: 19 });
  return g;
}
const t3Coil = () => svg(440, 252, coilRow('coil-near', 2, 'right', '(가)', 'in') + coilRow('coil-away', 130, null, '(나)', 'out'));
function wave(G, list, o) { return smooth(list.map(([t, v]) => [G.X(t), G.Y(v)]), o); }
function t3Wave() {
  const G = plot({ x: 28, y: 28, w: 352, h: 120, xr: [0, 10], yr: [0, 10], grid: false, ylab: '전류' });
  const bump = (c, w, a) => Array.from({ length: 33 }, (_, i) => { const t = i * 10 / 32; return [t, a * Math.exp(-(((t - c) / w) ** 2))]; });
  let g = G.g + wave(G, bump(2.8, 1.3, 4), { stroke: NAVY, width: 3 }) + wave(G, bump(7, 0.62, 8.6), { stroke: '#a3241b', width: 3, dash: '8 5' });
  g += L(G.X(2.8), G.Y(5.4), '(가)') + L(G.X(8.5), G.Y(8), '(나)') + t16(380, 172, '시간', { anchor: 'end' });
  return svg(400, 178, g);
}
function d3Sun() {
  const I = img('sun-cut', 0, 4, 148, 148);
  const [kx, ky] = I.at('core');
  let g = I.g + circle(kx, ky, 8, 'none', INK, 1.6) + line(kx + 6, ky - 6, 156, 44, { width: 1.2, dash: '4 3' }) + line(kx + 6, ky + 6, 156, 112, { width: 1.2, dash: '4 3' });
  g += circle(180, 78, 40, '#fff8e6', '#d9a441', 1.6);
  for (const [x, y] of [[165, 62], [196, 68], [162, 92], [194, 96]]) g += nuc(x, y, 11, '#e5574e', '#8e231c') + txt(x, y + 6, '+', { size: 17, w: 800, fill: '#fff' });
  for (const [x1, y1, x2, y2] of [[170, 66, 176, 74], [190, 72, 184, 78], [167, 88, 175, 82], [190, 92, 184, 84]]) g += arrow(x1, y1, x2, y2, { width: 1.8, h: 6, halo: false });
  return svg(224, 156, g);
}
function d3Solar() {
  const I = img('solar-house', 0, 18, 232, 162);
  let g = I.g + sunDisc(30, 26, 15) + arrow(46, 38, I.at('panel')[0] - 30, I.at('panel')[1] - 10, { color: SUN, width: 4 });
  const J = img('led', 224, 92, 56, 66);
  g += J.g + path(`M${I.at('wire')[0]} ${I.at('wire')[1]}Q232 182 ${J.at('base')[0]} ${J.at('base')[1] + 14}`, { stroke: '#222', width: 2.4 });
  return svg(286, 192, g);
}
function d3Induce() {
  const I = img('coil-near', 0, 18, 300, 92);
  const [mx, my] = I.at('magTop');
  return svg(300, 114, I.g + needle(I, 'right', 1.8) + arrow(mx - 14, my - 8, mx + 30, my - 8, { color: '#1d5688', width: 4 }));
}
function d3Coil() {
  const I = img('coil-away', 0, 6, 380, 114);
  return svg(380, 126, I.g + needle(I, 'tip', 2.2));
}
function d3Gen() {
  const I = img('gen-hand', 0, 12, 340, 134);
  const [hx, hy] = I.at('handle');
  let g = I.g + curve(hx - 30, hy - 18, hx - 8, hy - 48, hx + 24, hy - 22, { color: '#1d5688', width: 4 });
  g += L(hx - 10, hy + 40, '손잡이', { size: 17 }) + L(I.at('bulb')[0] + 10, 16, '전구', { size: 17 }) + lead(I.at('bulb')[0] + 10, 22, ...I.at('bulb'));
  return svg(340, 154, g);
}
function d3Plant() {
  const I = img('plant-thermal', 0, 22, 480, 243);
  let g = I.g;
  const mk = (x, y, s, to) => lead(x, y, ...to) + tag(x, y, s, { size: 20 });
  g += mk(122, 36, '㉠', I.at('boilerTop')) + mk(206, 36, '㉡', I.at('turbine')) + mk(290, 36, '㉢', I.at('generator'));
  g += lead(I.at('fuel')[0], 274, ...I.at('fuel')) + L(I.at('fuel')[0], 292, '연료', { size: 18 });
  return svg(480, 298, g);
}
function d3Wind() {
  const I = img('wind-cut', 56, 2, 190, 214);
  let g = I.g;
  const [bx, by] = I.at('blade');
  for (const dy of [0, 36]) g += arrow(14, by + 40 + dy, 50, by + 40 + dy, { color: '#3b78b5', width: 3, dash: '6 4' });
  g += L(34, by + 20, '약한 바람', { size: 16 });
  return svg(250, 232, g);
}
function x3Fusion() {
  const I = img('sun-cut', 2, 6, 188, 188);
  const [kx, ky] = I.at('core');
  let g = I.g + circle(kx, ky, 9, 'none', INK, 1.8) + line(kx + 6, ky - 7, 214, 32, { width: 1.2, dash: '4 3' }) + line(kx + 6, ky + 7, 214, 168, { width: 1.2, dash: '4 3' });
  g += rect(208, 24, 230, 152, '#fff8e6', '#d9a441', 1.4, 14);
  for (const [x, y] of [[240, 72], [270, 92], [236, 116], [268, 138]]) g += nuc(x, y, 14, '#e5574e', '#8e231c') + txt(x, y + 6, 'A', { size: 17, w: 800, fill: '#fff' });
  g += arrow(296, 104, 346, 104, { color: '#a05f00', width: 5 });
  g += nuc(388, 104, 32, '#c58a4a', '#6b4a1a') + txt(388, 112, 'B', { size: 24, w: 800, fill: '#fff' });
  return svg(440, 200, g);
}
function x3Sun() {
  const I = img('sun-flow', 0, 0, 480, 336);
  let g = I.g;
  const [px, py] = I.at('plant'), [sx, sy] = I.at('sea'), [cx, cy] = I.at('cloud'), [lx, ly] = I.at('lake'), [ax, ay] = I.at('air'), [rx, ry] = I.at('rain'), [ux, uy] = I.at('sun');
  g += arrow(ux - 8, uy + 34, px + 10, py - 24, { color: SUN, width: 4 });
  g += arrow(sx - 8, sy - 20, cx + 4, cy + 30, { color: VAPOR, width: 4, dash: '8 6' });
  g += arrow(ax - 40, ay - 6, ax + 56, ay - 22, { color: '#c9781a', width: 5 });
  g += tag(px - 40, py - 4, '㉠', { size: 22 }) + tag(lx + 34, ly - 6, '㉡', { size: 22 }) + tag(ax + 2, ay - 38, '㉢', { size: 22 });
  return svg(480, 336, g);
}
function x3Coal() {
  let g = '';
  [['coal-1', '①'], ['coal-2', '②'], ['coal-3', '③']].forEach(([n, m], i) => {
    const x = i * 150; g += img(n, x, 14, 122, 100).g + tag(x + 18, 16, m, { size: 17 });
    if (i < 2) g += arrow(x + 124, 66, x + 148, 66, { width: 5, color: SOFT });
  });
  return svg(422, 118, g);
}
function dropFigure(n, sign) {
  const I = img(n, 0, 24, 252, 168);
  const [mx] = I.at('magTop'), [, ty] = I.at('magTop'), [, by] = I.at('magBottom'), mh = by - ty, mw = mh * 0.46, top = n === 'coil-drop' ? 'N' : 'S';
  let g = I.g + needle(I, 'tip', 1.8);
  const [, cb] = I.at('coilBottom');
  g += `<g opacity=".6">${magnet(mx, cb + mh * 0.82, mw, mh, { top, size: 17 })}</g>`;
  g += arrow(mx - mw - 8, ty + 2, mx - mw - 8, by + 6, { color: '#1d5688', width: 3.4 });
  const G = plot({ x: 290, y: 30, w: 176, h: 148, xr: [0, 10], yr: [-10, 10], grid: false, zero: true, ylab: '' });
  g += G.g + t16(290, 20, '전류', { anchor: 'middle' }) + t16(466, G.Y(0) + 20, '시간', { anchor: 'end' }) + t16(282, G.Y(0) + 5, '0', { anchor: 'end' });
  const bump = (c, w, a) => Array.from({ length: 17 }, (_, i) => { const t = c - 2.2 * w + i * 4.4 * w / 16; return [t, a * Math.exp(-(((t - c) / w) ** 2))]; });
  g += wave(G, [[0, 0], ...bump(3, 1.0, sign * 4.5), [6, 0], ...bump(7.4, 0.55, -sign * 8.6), [10, 0]], { stroke: '#a3241b', width: 2.8 });
  g += L(G.X(3), G.Y(sign * 4.5) + (sign > 0 ? -10 : 22), '(가)') + L(G.X(7.4) + 4, G.Y(-sign * 8.6) + (sign > 0 ? 20 : -8), '(나)');
  return svg(480, 196, g);
}
const x3Drop = () => dropFigure('coil-drop', -1);
const x5Fall = () => dropFigure('coil-drop-n', 1);
function x3Bike() { return svg(280, 250, img('bike-dynamo', 6, 4, 270, 244).g); }
function x3Plant() {
  const I = img('plant-thermal', 0, 22, 480, 243);
  let g = I.g;
  const mk = (x, y, s, to) => lead(x, y, ...to) + L(x, y - (y > 200 ? -26 : 8), s, { size: 19 });
  g += mk(128, 36, '(가)', I.at('boiler')) + mk(292, 36, '(나)', I.at('generator')) + mk(226, 250, '(다)', I.at('condenser'));
  return svg(480, 280, g);
}

// ── 04 효율과 신재생 ─────────────
function i5Plan() {
  const I = img('village-sea', 0, 4, 236, 150);
  let g = I.g;
  const rows = [['일조 시간(1년)', '2 400시간'], ['평균 풍속', '5 m/s'], ['조차', '1.5 m']];
  rows.forEach(([a, b], i) => { const y = 14 + i * 46; g += rect(244, y, 192, 42, '#fbfaf6', '#c9bda2', 1.2, 8) + t16(340, y + 17, a, { size: 15 }) + t16(340, y + 36, b, { w: 800 }); });
  return svg(440, 156, g);
}
function sankey(x, y, W, parts, { len = 120, gap = 18 } = {}) {
  // parts: [이름, 값(px), 색] 위에서부터
  let g = '', yy = y, out = y - gap;
  parts.forEach(([name, w, fill], i) => {
    g += `<path d="M${x} ${r1(yy)}C${x + len * 0.55} ${r1(yy)} ${x + len * 0.45} ${r1(out)} ${x + len} ${r1(out)}L${x + len} ${r1(out + w)}C${x + len * 0.45} ${r1(out + w)} ${x + len * 0.55} ${r1(yy + w)} ${x} ${r1(yy + w)}Z" fill="${fill}" stroke="#6b4a1a" stroke-width="1"/>`;
    g += t16(x + len + 8, out + Math.max(w / 2, 2) + 6, name, { anchor: 'start', w: 800 });
    yy += w; out += w + gap;
  });
  return g;
}
function t4Flow() {
  let g = rect(14, 70, 124, 100, '#ffe08a', '#a06a00', 1.2) + t16(76, 114, '연료 에너지', { w: 800 }) + t16(76, 138, '1000 J', { w: 800 });
  g += sankey(138, 70, 100, [['운동 200 J', 20, '#8fd08a'], ['배기 450 J', 45, '#f08b7a'], ['냉각 300 J', 30, '#f4a59c'], ['마찰 50 J', 5, '#d9a46a']], { len: 190, gap: 26 });
  return svg(480, 230, g);
}
function t4Town() {
  const I = img('village-sea', 0, 0, 480, 305);
  let g = I.g;
  const [fx, fy] = I.at('farm'), [rx, ry] = I.at('roof'), [tx, ty] = I.at('turbine');
  g += lead(fx - 20, fy + 52, fx, fy + 4) + chip(fx - 60, fy + 62, '㉠ 양식장의 식물성 플랑크톤', { size: 16 });
  g += lead(rx + 108, ry - 44, rx + 8, ry) + chip(rx + 162, ry - 52, '㉡ 태양 전지', { size: 16 });
  g += lead(tx + 62, ty + 8, tx + 8, ty + 2) + chip(tx + 112, ty + 8, '풍력 발전기', { size: 16 });
  g += sunDisc(440, 30, 18);
  return svg(480, 305, g);
}
function d4Eff() {
  const J = img('led', 6, 40, 96, 110);
  let g = J.g + arrow(8, 176, 40, 150, { color: '#a06a00', width: 5 }) + L(52, 200, '전기 에너지', { size: 17 });
  g += band(104, 86, 204, 56, 12, { fill: '#ffd043', stroke: '#a06a00' }) + L(228, 58, '빛', { size: 19 });
  g += band(104, 112, 204, 152, 38, { fill: '#f08b7a', stroke: '#a5372a' }) + L(232, 160, '열', { size: 19 });
  return svg(256, 210, g);
}
function d4Fan() {
  let g = img('fan', 0, 20, 90, 150).g;
  g += rect(96, 50, 40, 100, '#ffe08a', '#a06a00', 1.2) + t16(116, 36, '전기 100', { w: 800 });
  g += sankey(136, 50, 100, [['운동 60', 60, '#8fd08a'], ['소리 10', 10, '#a9d3f5'], ['(가)', 30, '#f08b7a']], { len: 132, gap: 24 });
  return svg(380, 190, g);
}
function d4Bars() {
  const G = plot({ x: 48, y: 36, w: 296, h: 180, xr: [0, 4], yr: [0, 100], yt: [0, 20, 40, 60, 80, 100], grid: true, ylab: '에너지(J)' });
  let g = G.g;
  const bar = (i, v, f, hatch) => rect(G.X(i), G.Y(v), 52, G.Y(0) - G.Y(v), f, INK, 1.4) + (hatch ? Array.from({ length: Math.floor((G.Y(0) - G.Y(v)) / 12) }, (_, k) => line(G.X(i) + 3, G.Y(v) + 12 * k + 10, G.X(i) + 49, G.Y(v) + 12 * k + 2, { stroke: '#7a4a00', width: 1.4 })).join('') : '');
  g += bar(0.4, 100, '#dfe6ee') + bar(1.13, 60, '#f4b860', true) + bar(2.4, 100, '#dfe6ee') + bar(3.13, 30, '#f4b860', true);
  g += t16(G.X(1.1), 238, 'A', { w: 800, size: 18 }) + t16(G.X(3.1), 238, 'B', { w: 800, size: 18 });
  g += rect(66, 250, 16, 12, '#dfe6ee', INK) + t16(88, 262, '넣은 에너지', { anchor: 'start', size: 15 }) + rect(198, 250, 16, 12, '#f4b860', INK) + t16(220, 262, '쓸모 있게 쓴 에너지', { anchor: 'start', size: 15 });
  return svg(360, 268, g);
}
function d4Plant() {
  const I = img('plant-thermal', 76, 56, 260, 132);
  let g = I.g;
  g += arrow(12, 140, 76, 140, { width: 10, color: '#a06a00' }) + L(42, 112, '연료', { size: 17 }) + L(42, 170, '1000 J', { size: 17 });
  g += arrow(336, 140, 396, 140, { width: 7, color: '#1d5688' }) + L(370, 112, '전기 ?', { size: 17 });
  g += arrow(206, 62, 206, 16, { width: 8, color: IR }) + L(232, 30, '열', { size: 17 });
  return svg(412, 196, g);
}
function d4Cell() {
  const I = img('fuel-cell', 0, 36, 260, 118);
  const lab = (x, y, t, to) => lead(x, to[1] > y ? y + 4 : y - 16, ...to) + L(x, y, t, { size: 16 });
  return svg(260, 186, I.g + lab(30, 24, '수소', I.at('h2')) + lab(230, 24, '산소', I.at('o2')) + lab(216, 176, '물', I.at('water')) + lab(88, 176, '전구', I.at('lamp')));
}
function d4Renew() {
  const P3 = [['wind-cut', '(가)'], ['solar-house', '(나)'], ['geothermal', '(다)']];
  return svg(480, 170, P3.map(([n, m], i) => rect(i * 162 + 2, 2, 154, 166, '#fbfaf6', '#c9bda2', 1.2, 10) + img(n, i * 162 + 8, 10, 142, 122).g + t16(i * 162 + 79, 158, m, { w: 800, size: 19 })).join(''));
}
function d4Forest() { return svg(340, 190, img('solar-forest', 0, 0, 340, 188).g); }
function x4Hybrid() {
  const I = img('hybrid', 0, 26, 360, 124);
  const [px, py] = I.at('pedal'), [wx, wy] = I.at('wheel');
  let g = I.g + arrow(px - 6, 14, px, py - 4, { color: '#a3241b', width: 4.4 }) + L(px - 52, 22, '브레이크', { size: 17 });
  g += L(wx, 20, '바퀴', { size: 17 }) + lead(wx, 26, wx, wy + 10);
  g += L(I.at('motor')[0] - 62, 156, '모터', { size: 17 }) + lead(I.at('motor')[0] - 44, 148, ...I.at('motor')) + L(I.at('battery')[0] + 34, 22, '전지', { size: 17 }) + lead(I.at('battery')[0] + 24, 26, ...I.at('battery'));
  return svg(360, 164, g);
}
function chainFig(a, b, c, d) {
  let g = '';
  const box2 = (x, t, f) => boxed(x, 48, 88, 58, t, { fill: f, stroke: '#6b4a1a', size: 16 });
  g += t16(36, 68, '연료', { w: 800 }) + t16(36, 90, `${a} J`, { w: 800 }) + arrow(70, 77, 104, 77, { width: 9, color: '#a06a00' });
  g += box2(106, '발전소', '#fbfaf6');
  g += arrow(196, 77, 298, 77, { width: 6, color: '#1d5688' }) + L(246, 62, `전기 ${b[0]} J`, { size: 15 }) + (b[2] ? L(246, 100, b[2], { size: 15 }) : '');
  g += arrow(150, 108, 150, 142, { width: 7, color: IR }) + L(178, 138, `열 ${b[1]} J`, { size: 15, anchor: 'start', fill: IR });
  g += box2(300, '전구', '#fff6d0');
  g += arrow(390, 64, 424, 40, { width: 4, color: '#c89000' }) + L(440, 28, `빛 ${c} J`, { size: 15 });
  g += arrow(390, 90, 424, 114, { width: 7, color: IR }) + L(440, 134, `열 ${d} J`, { size: 15, fill: IR });
  return svg(480, 148, g);
}
const x4Chain = () => chainFig('1000', ['400', '600', '전구로 380 J'], '76', '304');
const x4Chain2 = () => chainFig('500', ['200', '300', ''], '30', '170');
function x4Day() {
  const G = plot({ x: 30, y: 28, w: 390, h: 132, xr: [0, 24], yr: [0, 10], xt: [0, 6, 12, 18, 24], grid: false, ylab: '발전량', fx: v => v + '시' });
  const p = f => Array.from({ length: 49 }, (_, i) => [G.X(i / 2), G.Y(f(i / 2))]);
  let g = G.g + smooth(p(t => (t > 6 && t < 18 ? 9 * Math.sin(Math.PI * (t - 6) / 12) ** 1.3 : 0)), { stroke: '#d97a00', width: 3 }) + smooth(p(t => 4.6 + 1.8 * Math.sin(t / 2.1) + 0.9 * Math.sin(t / 1.1 + 1)), { stroke: '#1f56ad', width: 3, dash: '8 5' });
  g += L(G.X(12), G.Y(9.6), '(가)', { fill: '#8a4a00' }) + L(G.X(21.6), G.Y(8.2), '(나)', { fill: '#1f56ad' });
  return svg(440, 190, g);
}
function x4Tide() {
  const I = img('tidal', 20, 4, 400, 172);
  const [sx, sy] = I.at('sea'), [tx, ty] = I.at('turbine'), [lx, ly] = I.at('lake');
  let g = I.g + L(sx, sy - 16, '바다', { size: 17 }) + L(lx - 4, ly + 4, '저수지', { size: 17 });
  g += arrow(tx - 82, ty, tx - 26, ty, { color: '#fff', width: 6 }) + arrow(tx + 26, ty, tx + 78, ty, { color: '#fff', width: 6 });
  g += L(tx - 66, ty + 28, '밀물', { size: 16 });
  return svg(440, 178, g);
}
function x4Island() { return svg(400, 224, img('island-village', 8, 0, 384, 224).g); }
function x4Dam() {
  const I = img('dam-fish', 0, 0, 440, 247);
  const [cx, cy] = I.at('cloud');
  let g = I.g + tag(cx + 62, cy + 4, '㉠', { size: 20 }) + lead(cx + 46, cy + 8, cx + 14, cy + 16);
  return svg(440, 244, g);
}
function stOsc() {
  const G = plot({ x: 44, y: 34, w: 380, h: 120, xr: [0, 6], yr: [-3, 3], xt: [1, 2, 3, 4, 5], yt: [-2, 0, 2], xlab: '시간(년)', ylab: '기압 편차(hPa)', size: 14, fy: v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) });
  const f = t => 1.1 * Math.sin(2 * Math.PI * (t - 0.6) / 3.4) + 0.45 * Math.sin(2 * Math.PI * t / 1.3) + 0.2 * Math.sin(9 * t);
  const p = k => Array.from({ length: 73 }, (_, i) => [G.X(i / 12), G.Y(k * f(i / 12))]);
  const shade = [[3.0, 4.15]].map(([a, b]) => rect(G.X(a), 34, G.X(b) - G.X(a), 120, '#f6dfc0', 'none')).join('');
  let g = G.g.replace(/(<rect[^>]*fill="#fff"[^>]*\/>)/, `$1${shade}`) + smooth(p(1), { stroke: NAVY, width: 2.6 }) + smooth(p(-1), { stroke: '#c92f27', width: 2.6, dash: '7 4' });
  g += T(G.X(3.55), 48, '엘니뇨', { size: 14, w: 800 });
  g += line(236, 16, 262, 16, { stroke: NAVY, width: 2.6 }) + t16(268, 21, '타히티', { size: 14, anchor: 'start' }) + line(330, 16, 356, 16, { stroke: '#c92f27', width: 2.6, dash: '7 4' }) + t16(362, 21, '다윈', { size: 14, anchor: 'start' });
  return svg(440, 198, g);
}
function steamRing() {
  const I = img('faraday-ring', 0, 8, 440, 186);
  const [bx, by] = I.at('battery'), [wx, wy] = I.at('switch'), [rx, ry] = I.at('ring'), [px, py] = I.at('pivot');
  let g = I.g + needle(I, 'right', 1.8);
  const lab = (x, y, t, to) => lead(x, y + (to[1] > y ? 4 : -16), ...to) + L(x, y, t, { size: 15 });
  g += lab(52, 62, '전지', [bx, by - 4]) + lab(178, 194, '스위치', [wx, wy + 2]) + lab(130, 30, '철 고리', [rx - 28, ry + 26]) + lab(398, 40, '검류계', [px + 18, py - 30]);
  g += curve(wx + 8, wy - 30, wx + 24, wy - 18, wx + 12, wy - 2, { color: '#a3241b', width: 3 });
  return svg(440, 214, `<g transform="translate(0 7)">${g}</g>`);
}

// ── 대단원 평가 ─────────────────
function e1Arrows() {
  let g = rect(4, 4, 112, 216, '#eaf2fb', ABIO, 1.6, 12) + rect(330, 4, 126, 216, '#f4f9ee', PROD, 1.6, 12);
  g += sunDisc(34, 40, 13) + t16(80, 46, '빛', { w: 800, size: 18 });
  g += cloud(36, 112, 0.72) + t16(82, 118, '공기', { w: 800, size: 18 });
  g += `<path d="M34 160c8 10 12 16 12 21a12 12 0 0 1-24 0c0-5 4-11 12-21z" fill="#7cc1ee" stroke="#1f6fc0" stroke-width="1.3"/>` + t16(80, 186, '물', { w: 800, size: 18 });
  g += img('org-grass', 336, 10, 62, 42).g + t16(424, 40, '식물', { w: 800 });
  g += img('org-rabbit', 336, 90, 60, 42).g + t16(424, 118, '토끼', { w: 800 });
  g += img('org-fox', 334, 170, 70, 42).g + t16(426, 198, '여우', { w: 800 });
  const two = (x, y1, y2) => arrow(x, (y1 + y2) / 2, x, y1, { width: 2.6, h: 9 }) + arrow(x, (y1 + y2) / 2, x, y2, { width: 2.6, h: 9, halo: false });
  const a = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { width: 3 });
  g += a(122, 30, 324, 30) + L(223, 22, '(다)');
  g += a(324, 54, 122, 104) + L(214, 68, '(라)');
  g += a(324, 186, 122, 186) + L(223, 178, '(가)');
  g += two(366, 54, 88) + L(316, 80, '(나)');
  g += two(366, 134, 168) + L(316, 156, '(마)');
  return svg(460, 224, g);
}
function e1Pyr() { return svg(340, 130, energyPyr([['생산자', '2000', 210], ['1차 소비자', '300', 136], ['2차 소비자', '30', 72]], { cx: 222, H0: 128 })); }
function e1Cycle() {
  const G = plot({ x: 30, y: 26, w: 390, h: 188, xr: [0, 20], yr: [0, 100], grid: false, ylab: '개체 수' });
  const A = t => 60 + 30 * Math.sin(2 * Math.PI * t / 10), B = t => 30 + 18 * Math.sin(2 * Math.PI * (t - 2.5) / 10);
  const pts = f => Array.from({ length: 41 }, (_, i) => [G.X(i / 2), G.Y(f(i / 2))]);
  let g = G.g + smooth(pts(A), { stroke: PROD, width: 3 }) + smooth(pts(B), { stroke: '#a3241b', width: 3, dash: '8 5' });
  g += L(G.X(3.8), G.Y(96), 'A', { fill: PROD, size: 18 }) + L(G.X(6.6), G.Y(46), 'B', { fill: '#a3241b', size: 18 }) + t16(420, 236, '시간', { anchor: 'end' });
  return svg(440, 242, g);
}
function e2Green() { return svg(360, 204, img('hot-street', 0, 0, 360, 201).g); }
function e2Cell() {
  let g = rect(4, 6, 372, 164, '#f2f7fd', 'none', 1, 8);
  g += rect(4, 170, 140, 26, '#8fbf72', '#4f7a3a', 1.2) + rect(144, 170, 112, 26, '#e8c37c', '#a8812f', 1.2) + rect(256, 170, 120, 26, '#b9d29a', '#5f7a3a', 1.2);
  g += cellArrow([[48, 154], [44, 100], [52, 52]]) + cellArrow([[62, 40], [120, 32], [180, 42]]) + cellArrow([[192, 54], [202, 100], [196, 154]]) + cellArrow([[182, 162], [120, 166], [64, 160]]);
  g += cloud(48, 22, 0.85, '#dfe6ee') + line(34, 32, 30, 44, { stroke: VAPOR, width: 2 }) + line(66, 32, 62, 44, { stroke: VAPOR, width: 2 });
  g += L(236, 106, '(가)', { size: 19 }) + lead(220, 100, 202, 98) + L(98, 106, '(나)', { size: 19 }) + lead(80, 100, 48, 98);
  g += t16(200, 188, '사막', { fill: '#6b4a10', w: 800 });
  g += t16(36, 218, '적도', { w: 800 }) + t16(200, 218, '30°', { w: 800 }) + t16(350, 218, '60°', { w: 800 });
  return svg(380, 226, g);
}
function e2Enso() { return svg(480, 188, ensoPair('enso-lanina', 'enso-elnino', { h: 188 })); }
function e2Desert() { return svg(360, 162, img('dry-edge', 0, 0, 360, 160).g); }
function e3Fusion() {
  let g = rect(8, 8, 160, 120, '#fbfaf6', '#c9bda2', 1.2, 12) + rect(216, 8, 160, 120, '#fbfaf6', '#c9bda2', 1.2, 12);
  g += H4(84, 66, 14) + He(296, 66, 14) + arrow(174, 67, 212, 67, { width: 5, color: '#6b4a1a' });
  g += t16(88, 150, '수소 원자핵 4개', { size: 15 }) + t16(296, 150, '헬륨 원자핵 1개', { size: 15 });
  return svg(384, 158, g);
}
function e3Devices() {
  const one = (x, y, n, m) => rect(x, y, 154, 114, '#fbfaf6', '#c9bda2', 1.2, 10) + img(n, x + 6, y + 6, 142, 82).g + t16(x + 77, y + 106, m, { w: 800, size: 17 });
  return svg(480, 238, one(2, 2, 'solar-house', '(가)') + one(162, 2, 'wind-cut', '(나)') + one(322, 2, 'dam-hydro', '(다)') + one(82, 122, 'plant-thermal', '(라)') + one(242, 122, 'fuel-cell', '(마)'));
}
const e3Coil = () => svg(440, 128, coilRow('coil-near', 6, 'right', '(가)', 'in'));
function e3Wave() {
  const G = plot({ x: 34, y: 28, w: 390, h: 228, xr: [0, 12], yr: [-10, 10], grid: false, zero: true, ylab: '전류' });
  let g = G.g + t16(24, G.Y(0) + 5, '0', { anchor: 'end' });
  const bump = (c, a) => Array.from({ length: 15 }, (_, i) => { const t = c - 1.6 + i * 3.2 / 14; return [t, a * Math.exp(-(((t - c) / 0.72) ** 2))]; });
  g += wave(G, [[0, 0], [0.4, 0], ...bump(2.4, 6.2), [4.4, 0], [6, 0], [7.6, 0], ...bump(9.6, -6.2), [11.6, 0], [12, 0]], { stroke: '#a3241b', width: 3 });
  for (const x of [4.4, 7.6]) g += line(G.X(x), 28, G.X(x), 256, { stroke: '#8a8272', width: 1.2, dash: '4 4' });
  g += L(G.X(2.4), 40, '(가)') + L(G.X(6), 40, '(나)') + L(G.X(9.6), 40, '(다)') + t16(424, G.Y(0) + 22, '시간', { anchor: 'end' });
  return svg(440, 266, g);
}
function e3Gen() {
  const I = img('gen-coil', 0, 0, 300, 162);
  const [ax, ay] = I.at('handle');
  return svg(300, 164, I.g + curve(ax - 16, ay - 20, ax + 28, ay - 12, ax + 10, ay + 18, { color: '#1d5688', width: 3.6 }));
}
function e4Motor() {
  let g = rect(8, 46, 52, 56, '#ffe08a', '#a06a00', 1.2) + t16(34, 34, '전기', { w: 800 }) + t16(34, 124, '1000 J', { w: 800, size: 15 });
  g += boxed(68, 38, 70, 72, '전동기', { fill: '#dfe6ee' });
  g += band(140, 60, 184, 40, 24, { fill: '#8fd08a', stroke: '#2e7d32' }) + t16(190, 34, '운동', { anchor: 'start', w: 800 }) + t16(190, 54, '750 J', { anchor: 'start', w: 800 });
  g += band(140, 90, 184, 112, 10, { fill: '#f08b7a', stroke: '#a5372a' }) + t16(190, 118, '열', { anchor: 'start', w: 800 });
  return svg(250, 134, g);
}
function e4Day() { return svg(340, 160, img('two-magnets', 0, 4, 340, 153).g); }
function e4Link() {
  let g = sunDisc(42, 118, 24) + t16(42, 170, '햇빛', { w: 800 });
  g += arrow(68, 100, 136, 58, { color: SUN, width: 5 }) + arrow(68, 138, 136, 184, { color: SUN, width: 5 });
  g += img('org-grass', 140, 12, 86, 68).g + img('org-rabbit', 312, 12, 84, 72).g + arrow(232, 50, 306, 50, { width: 4.4, color: '#5d4a2c' });
  g += t16(184, 100, '식물', { w: 800 }) + t16(354, 100, '토끼', { w: 800 });
  g += img('solar-house', 132, 122, 112, 82).g + img('led', 316, 126, 76, 80).g + arrow(246, 170, 312, 170, { width: 4.4, color: '#5d4a2c' });
  g += t16(188, 228, '태양 전지', { w: 800 }) + t16(354, 228, '전구', { w: 800 });
  return svg(420, 268, `<g transform="translate(0 16)">${g}</g>`);
}
function e1Island() { return svg(320, 150, img('island-eco', 0, 0, 320, 150).g); }
function e2Sand() { return svg(300, 176, img('dry-dust', 0, 0, 300, 175).g); }
function e4Tide() { return svg(320, 158, img('tide-flat', 0, 0, 320, 156).g); }
function x5Enso() { return svg(480, 188, ensoPair('enso-lanina', 'enso-elnino', { h: 188 })); }
function x5Eco() {
  const G = plot({ x: 36, y: 30, w: 400, h: 190, xr: [0, 10], yr: [0, 10], grid: false, ylab: '개체 수' });
  const p = a => a.map(([x, y]) => [G.X(x), G.Y(y)]);
  let g = G.g + line(G.X(1.5), 30, G.X(1.5), 220, { stroke: '#8a8272', width: 1.3, dash: '5 4' });
  g += path(P(p([[0, 3], [1.5, 3], [1.6, 0.8], [3, 0.8], [4.5, 1.0], [6, 1.6], [8, 2.6], [10, 3]])), { stroke: '#a3241b', width: 3 });
  g += smooth(p([[0, 5.6], [1.5, 5.6], [3, 7.2], [4, 8.2], [5, 7.6], [6.5, 6], [8, 5.6], [10, 5.6]]), { stroke: '#1f56ad', width: 3, dash: '9 5' });
  g += smooth(p([[0, 9], [1.5, 9], [3, 8.4], [4.5, 6.4], [5.5, 5.9], [7, 7.6], [8.5, 8.8], [10, 9]]), { stroke: PROD, width: 3, dash: '2 5' });
  g += L(G.X(3.2), G.Y(1.7), 'A', { fill: '#a3241b', size: 18 }) + L(G.X(3.5), G.Y(6.7), 'B', { fill: '#1f56ad', size: 18 }) + L(G.X(2.4), G.Y(9.7), 'C', { fill: PROD, size: 18 });
  g += t16(436, 244, '시간', { anchor: 'end' });
  return svg(460, 250, g);
}
function x5Attr() {
  const G = plot({ x: 48, y: 34, w: 370, h: 200, xr: [1850, 2020], yr: [-0.68, 1.5], xt: [1850, 1900, 1950, 2000], yt: [-0.5, 0, 0.5, 1, 1.5], xlab: '연도', ylab: '기온 편차(℃)', fy: v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) });
  const B = [[1850, -0.02], [1880, -0.05], [1910, -0.12], [1940, 0.15], [1960, 0.1], [1980, 0.35], [2000, 0.72], [2020, 1.18]];
  const A = [[1850, 0], [1870, 0.06], [1885, -0.14], [1900, 0.02], [1915, -0.08], [1940, 0.1], [1964, -0.1], [1975, 0.04], [1992, -0.08], [2005, 0.05], [2020, 0.02]];
  const at = (s, t) => { for (let i = 1; i < s.length; i++) if (t <= s[i][0]) { const [a, va] = s[i - 1], [b, vb] = s[i]; return va + (vb - va) * (t - a) / (b - a); } return s[s.length - 1][1]; };
  const p = s => s.map(([t, v]) => [G.X(t), G.Y(v)]);
  let g = G.g + smooth(p(A), { stroke: '#1f56ad', width: 3, dash: '9 5' }) + smooth(p(B), { stroke: '#c9781a', width: 3 });
  for (let t = 1852; t <= 2018; t += 6) g += circle(G.X(t), G.Y(at(B, t) + 0.09 * Math.sin(t * 2.7)), 3.3, '#1f1b14');
  g += L(G.X(1976), G.Y(-0.33), 'A', { fill: '#1f56ad', size: 18 }) + L(G.X(1990), G.Y(0.88), 'B', { fill: '#8a4a00', size: 18 }) + circle(74, 54, 3.6, '#1f1b14') + t16(84, 59, '관측값', { anchor: 'start' });
  return svg(440, 282, g);
}
function x5Hadley() {
  let g = rect(4, 6, 372, 190, '#f2f7fd', 'none', 1, 8);
  g += `<path d="M64 180L316 180L372 270L8 270Z" fill="#cfe1b8" stroke="#5f7a3a" stroke-width="1.4"/>`;
  g += cellArrow([[78, 174], [72, 110], [82, 54]]) + cellArrow([[92, 40], [190, 32], [288, 40]]) + cellArrow([[302, 54], [310, 110], [304, 174]]);
  g += flow([[300, 200], [250, 214], [180, 238], [110, 252]], { color: '#c9781a', width: 4.4 });
  g += t16(48, 292, '0°(적도)', { w: 800 }) + t16(336, 292, '30°', { w: 800 });
  g += cloud(80, 24, 0.85, '#dfe6ee') + sunDisc(352, 26, 11);
  return svg(380, 312, g);
}

// 동태평양 수온 편차의 변화
function e2Anom() {
  const G = plot({ x: 62, y: 34, w: 350, h: 244, xr: [0, 6], yr: [-3, 3], xt: [0, 1, 2, 3, 4, 5, 6], yt: [-2, 0, 2], xlab: '시간(년)', ylab: '수온 편차(℃)', fy: v => (v > 0 ? '+' + v : String(v).replace('-', '−')) });
  const v = [[0, 0.2], [0.5, -0.6], [1.2, -1.5], [1.9, -0.7], [2.6, 0.1], [3.3, 0.9], [4.1, 2.0], [4.9, 0.8], [5.5, -0.2], [6, 0.1]];
  let g = G.g + rect(G.X(0.9), G.Y(3), G.X(1.5) - G.X(0.9), G.Y(-3) - G.Y(3), '#4a86c8" opacity=".18', 'none', 0, 0) + rect(G.X(3.8), G.Y(3), G.X(4.4) - G.X(3.8), G.Y(-3) - G.Y(3), '#e0602f" opacity=".18', 'none', 0, 0);
  g += line(G.X(0), G.Y(0), G.X(6), G.Y(0), { stroke: SOFT, width: 1.4, dash: '5 4' }) + smooth(v.map(([t, y]) => [G.X(t), G.Y(y)]), { stroke: NAVY, width: 3 });
  g += L(G.X(1.2), G.Y(2.5), '(가)') + L(G.X(4.1), G.Y(2.65), '(나)');
  return svg(440, 328, g);
}

// 섬마을의 하루 전력 수요와 태양광 발전량
function e4Demand() {
  const G = plot({ x: 56, y: 34, w: 356, h: 290, xr: [0, 24], yr: [0, 80], xt: [0, 6, 12, 18, 24], yt: [0, 40, 80], xlab: '시각(시)', ylab: '전력(kW)' });
  const pts = a => a.map(([t, y]) => [G.X(t), G.Y(y)]);
  let g = G.g + smooth(pts([[0, 24], [3, 20], [6, 28], [9, 38], [12, 36], [15, 34], [18, 52], [20, 60], [22, 44], [24, 26]]), { stroke: NAVY, width: 3 });
  const sun = Array.from({ length: 97 }, (_, i) => i / 4).map(t => [t, t > 6 && t < 18 ? 68 * Math.sin(Math.PI * (t - 6) / 12) ** 1.5 : 0]);
  g += path(pts(sun).map((c, i) => (i ? 'L' : 'M') + c[0] + ' ' + c[1]).join(' '), { stroke: '#b35c00', width: 3, dash: '8 5' });
  g += L(G.X(21.4), G.Y(68), '수요', { fill: NAVY }) + L(G.X(8), G.Y(68), '태양광', { fill: '#8a4700' });
  return svg(440, 374, g);
}

// 1단계의 출력이 2단계의 입력
function x5Stages() {
  let g = boxed(98, 20, 96, 76, ['1단계', '전환'], { stroke: '#8a6a10', fill: '#fff4d6' }) + boxed(262, 20, 96, 76, ['2단계', '전환'], { stroke: '#1f5f8a', fill: '#e6f2fb' });
  g += arrow(34, 58, 92, 58, { width: 5, color: '#7a5a10' }) + arrow(198, 58, 256, 58, { width: 5, color: '#7a5a10' }) + arrow(362, 58, 420, 58, { width: 5, color: '#7a5a10' });
  g += L(62, 38, '입력') + L(228, 38, '전달') + L(392, 38, '출력');
  g += arrow(146, 100, 146, 140, { width: 3, color: SOFT }) + arrow(310, 100, 310, 140, { width: 3, color: SOFT });
  g += L(146, 162, '버려짐') + L(310, 162, '버려짐');
  return svg(440, 172, g);
}

export const FIGQ = { d1Light, e2Anom, e4Demand, x5Stages,
  i1Cards, t1Relation, t1Fox, t1Pyramid, d1Forest2, d1Forest, d1Leaf, d1Web, d1Cycle, x1Arrows, x1Energy, x1Five, x1Pred, x1Road,
  i2Budget, i3Scen, t2Budget, t2Current, t2Enso, d2Co2, d2Ice, d2Balance, d2Reflect, d2Wind, d2Anom, d2Loop, x2Stop, x2Temp, x2Budget, x2Lat, x2Desert, x2Enso,
  i4Kit, t3Fusion, t3Dam, t3Coil, t3Wave, d3Fusion, d3Sun, d3Solar, d3Induce, d3Coil, d3Gen, d3Plant, d3Wind, x3Fusion, x3Sun, x3Coal, x3Drop, x3Bike, x3Plant,
  i5Plan, t4Flow, t4Town, d4Eff, d4Fan, d4Bars, d4Plant, d4Cell, d4Renew, d4Forest, x4Hybrid, x4Chain, x4Day, x4Tide, x4Island, x4Dam, stOsc, steamRing,
  e1Arrows, e1Pyr, e1Cycle, e2Green, e2Budget, e2Cell, e2Enso, e2Desert, e3Fusion, e3Devices, e3Coil, e3Wave, e3Gen, e4Motor, x4Chain2, e4Day, e4Link, e1Island, e2Sand, e4Tide,
  x5Budget, x5Enso, x5Fall, x5Eco, x5Attr, x5Hadley,
};
