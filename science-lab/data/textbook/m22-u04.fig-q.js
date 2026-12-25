// 「별과 우주」 탐구·문항·마무리 그림. 답에 해당하는 이름·값은 그림에 쓰지 않는다. 두 단 쪽에 들어가므로 viewBox 너비는 300 안팎.
import { C, svg, txt } from '../../textbook/figures.js';
import { INK, RED, SOFT, STAR, SUN, EARTH, ORB, NIGHT, r1, rnd, T, N, L, P, O, R, A, lead, pos, arc, pic, sun, earth, star } from './m22-u04.fig-c.js';

const BLUE = '#2b5ea0';
const sub = (a, b) => `${a}<tspan baseline-shift="sub" font-size="9">${b}</tspan>`;
const vt = (x, y, s) => `<g transform="translate(${x} ${y}) rotate(-90)">${N(0, 0, s, { size: 11.5 })}</g>`;
const sky = (x, y, w, h) => R(x, y, w, h, NIGHT, 6);
const dotStar = (x, y, r = 2, fill = '#fff') => O(x, y, r, fill, 'none', 0);

// ── 탐구
const i1Light = () => { const y0 = 30, p = pic('i1Light', 0, y0, 300);
  const put = (k, x, s, dy = 0) => { const [u, v] = p.at(k); return N(x, 16, s) + lead(x, 21, u, v + dy); };
  return svg(300, r1(y0 + p.h + 2), p.g + put('bulb', 46, '전구', -16) + put('sensor', 152, '조도 센서', -14) + put('tablet', 248, '휴대 기기', -28) + put('ruler', 100, '자', -2)); };
const i3Balloon = () => { const y0 = 22, p = pic('i3Balloon', 0, y0, 300), h = p.h;
  const at = (u, v) => [u * 300, y0 + v * h];
  let g = p.g;
  [['A', 0.19, 0.30], ['B', 0.53, 0.28], ['C', 0.215, 0.545], ['D', 0.55, 0.515]].forEach(([s, u, v]) => { const [x, y] = at(u, v); g += T(x, y + 4, s, { size: 14 }); });
  const [tx, ty] = p.at('tape'), [kx, ky] = p.at('pen'), [sx, sy] = p.at('stickers');
  g += N(264, 68, '줄자') + lead(254, 72, tx + 26, ty - 4) + T(kx, ky + 24, '유성펜') + T(sx, sy + 30, '스티커');
  return svg(300, r1(y0 + h + 2), g); };

// ── 01
const t1Sky = () => {
  const bg = [[0.4, 0.3], [5.5, 0.6], [2.6, 2.1], [0.6, 4.3], [5.3, 4.1]];
  const panel = (x0, after) => { const c = 22; let g = sky(x0, 2, 138, 116);
    for (let i = 0; i <= 6; i++) g += L(x0 + 3 + i * c, 5, x0 + 3 + i * c, 115, { color: '#3b476a', w: 0.8 });
    for (let j = 0; j <= 5; j++) g += L(x0 + 3, 5 + j * c, x0 + 135, 5 + j * c, { color: '#3b476a', w: 0.8 });
    const X = u => x0 + 3 + u * c, Y = v => 5 + v * c;
    bg.forEach(([u, v]) => { g += dotStar(X(u), Y(v), 2); });
    const a = after ? 4.5 : 1.5, b = after ? 3.5 : 2.5;
    g += star(X(a), Y(1.5), 7, '#ffd34d', '#ffd34d') + N(X(a), Y(1.5) + 20, 'A', { fill: '#fff' }) + star(X(b), Y(3.5), 7, '#ffd34d', '#ffd34d') + N(X(b), Y(3.5) + 20, 'B', { fill: '#fff' });
    return g; };
  return svg(300, 138, panel(2, false) + panel(160, true) + N(71, 134, '처음') + N(229, 134, '6개월 뒤'));
};
const n1Shift = () => {
  const c = 17, bg = [[0.5, 0.4], [6.5, 0.6], [4.4, 1.8], [0.7, 3.7], [7.4, 3.4], [1.6, 5.4], [6.8, 5.3]];
  const panel = (x0, after) => { let g = sky(x0, 2, 142, 108); const X = u => x0 + 3 + u * c, Y = v => 5 + v * c;
    for (let i = 0; i <= 8; i++) g += L(X(i), Y(0), X(i), Y(6), { color: '#3b476a', w: 0.8 });
    for (let j = 0; j <= 6; j++) g += L(X(0), Y(j), X(8), Y(j), { color: '#3b476a', w: 0.8 });
    bg.forEach(([u, v]) => { g += dotStar(X(u), Y(v), 1.8); });
    [['㉠', 1.5, 3.5, 1.5], ['㉡', 2, 6, 3], ['㉢', 4.5, 5.5, 4.5]].forEach(([s, a, b, v]) => { const u = after ? b : a; g += star(X(u), Y(v), 6, '#ffd34d', '#ffd34d') + N(X(u) - 13, Y(v) + 4, s, { size: 13, fill: '#fff' }); });
    return g; };
  return svg(300, 130, panel(1, false) + panel(157, true) + N(72, 126, '처음') + N(228, 126, '6개월 뒤'));
};
const n1Screen = () => {
  // 스크린은 비스듬히 본 네모(가로를 줄이고 기울임)
  const Q = (cx, cy, u, v) => [cx + u * 0.5, cy + v + u * 0.22];
  const quad = (cx, cy, h, o) => P('M' + [[-h, -h], [h, -h], [h, h], [-h, h]].map(([u, v]) => Q(cx, cy, u, v).map(r1).join(' ')).join('L') + 'z', o);
  const S = [20, 86], sx = 106;
  let g = '';
  [[-20, -20], [20, -20], [20, 20], [-20, 20]].forEach(([u, v]) => { const [x, y] = Q(sx, 86, u, v); g += L(S[0], S[1], x, y, { color: '#c28a10', w: 1.2 }); });
  g += quad(sx, 86, 20, { fill: '#ffe08a', w: 1.6 });
  const cx = 236, H = 60;
  g += quad(cx, 86, H, { fill: '#fffdf6', w: 1.6 });
  for (let i = -H + 40; i < H; i += 40) { g += L(...Q(cx, 86, i, -H), ...Q(cx, 86, i, H), { color: SOFT, w: 0.9 }) + L(...Q(cx, 86, -H, i), ...Q(cx, 86, H, i), { color: SOFT, w: 0.9 }); }
  g += O(S[0], S[1], 7, '#fff3b0', '#c28a10', 1.6) + N(S[0], 68, '전구') + N(sx, 52, '모눈 1칸') + N(cx, 12, '모눈 스크린');
  const dim = (x1, x2, y, s) => A((x1 + x2) / 2, y, x1, y, INK, 1.2) + A((x1 + x2) / 2, y, x2, y, INK, 1.2) + L(x1, y - 6, x1, y + 6) + L(x2, y - 6, x2, y + 6) + T((x1 + x2) / 2, y + 4, s);
  g += dim(20, sx, 168, 'r') + dim(20, cx, 190, '2r');
  return svg(300, 202, g);
};
const n1Lamps = () => {
  // 같은 가로등 두 개. 관측자와의 거리만 다르다(1 m = 7 px).
  const lamp = (x, y, s) => L(x, y, x, y - 46, { w: 3 }) + O(x, y - 52, 8, '#ffe08a', '#a8760c', 1.5) + L(x - 9, y, x + 9, y, { w: 3 }) + N(x, y - 66, s, { size: 13 });
  const eye = (x, y) => P(`M${x - 11} ${y}Q${x} ${y - 10} ${x + 11} ${y}Q${x} ${y + 10} ${x - 11} ${y}z`, { fill: '#fff', w: 1.4 }) + O(x + 2, y, 3.6, INK, 'none', 0);
  const e = 30, p = e + 70, q = e + 210, y = 92;
  let g = L(8, y, 292, y, { color: C.line, w: 1.2 }) + eye(e, y - 52) + N(e, y - 68, '눈', { size: 11.5 }) + lamp(p, y, 'P') + lamp(q, y, 'Q');
  const dim = (x2, yy, s) => L(e, yy - 5, e, yy + 5) + L(x2, yy - 5, x2, yy + 5) + L(e, yy, x2, yy, { w: 1.1 }) + T((e + x2) / 2, yy + 4, s);
  g += dim(p, 108, '10 m') + dim(q, 130, '30 m');
  return svg(300, 140, g);
};
const n1Stars = () => { const p = pic('n1Stars', 0, 0, 300), h = p.h;
  return svg(300, r1(h + 22), p.g + [['yellow', '㉠'], ['blue', '㉡'], ['red', '㉢'], ['white', '㉣']].map(([k, s]) => N(p.at(k)[0], h + 17, s, { size: 14 })).join('')); };
const d1Triangle = () => {
  const E1 = [50, 180], E2 = [250, 180], Pn = [150, 108], Q = [150, 30];
  let g = `<ellipse cx="150" cy="180" rx="100" ry="22" fill="none" stroke="${ORB}" stroke-width="1.3" stroke-dasharray="5 4"/>`;
  for (const E of [E1, E2]) g += L(...E, ...Pn, { color: BLUE, w: 1.6 }) + L(...E, ...Q, { color: INK, w: 1.2, dash: '6 3' });
  g += sun(150, 180, 11) + earth(...E1, 8) + earth(...E2, 8) + star(...Pn, 8) + star(...Q, 8);
  g += N(164, 106, 'P', { size: 14, anchor: 'start' }) + N(164, 32, 'Q', { size: 14, anchor: 'start' });
  g += N(E1[0] - 14, 184, sub('E', '1'), { size: 14, anchor: 'end' }) + N(E2[0] + 14, 184, sub('E', '2'), { size: 14, anchor: 'start' }) + N(150, 213, '태양');
  return svg(300, 218, g);
};
const d1Bars = () => {
  const Y = m => 34 + (m + 6) * 17, X = [96, 166, 236];
  let g = '';
  for (let m = -6; m <= 4; m++) g += L(50, Y(m), 282, Y(m), { color: C.line, w: 0.8 }) + N(44, Y(m) + 4, m < 0 ? '−' + -m : m, { size: 11.5, w: 600, anchor: 'end' });
  g += L(50, 28, 50, Y(4)) + vt(14, Y(-1), '등급');
  [['(가)', 0, 3], ['(나)', 2, 2], ['(다)', 1, -4]].forEach(([s, a, b], i) => { const off = a === b ? 9 : 0;
    g += O(X[i] - off, Y(a), 6, INK, INK, 1.5) + O(X[i] + off, Y(b), 6, '#fff', INK, 2) + N(X[i], Y(4) + 18, s); });
  g += O(108, 13, 6, INK, INK, 1.5) + N(118, 17, '겉보기 등급', { anchor: 'start' }) + O(204, 13, 6, '#fff', INK, 2) + N(214, 17, '절대 등급', { anchor: 'start' });
  return svg(300, 226, g);
};
const d1Chart = () => {
  const X = v => 54 + (v + 2) * 29, Y = v => 20 + (v + 6) * 16.5;
  let g = '';
  for (let v = -6; v <= 6; v += 2) g += L(X(-2), Y(v), X(6), Y(v), { color: C.line, w: 0.8 }) + N(X(-2) - 6, Y(v) + 4, v < 0 ? '−' + -v : v, { size: 11.5, w: 600, anchor: 'end' });
  for (let v = -2; v <= 6; v += 2) g += L(X(v), Y(-6), X(v), Y(6), { color: C.line, w: 0.8 }) + N(X(v), Y(6) + 16, v < 0 ? '−' + -v : v, { size: 11.5, w: 600 });
  g += L(X(-2), Y(-6), X(-2), Y(6)) + L(X(-2), Y(6), X(6), Y(6));
  [['A', -1, 3], ['B', 1, -5], ['C', 3, 3], ['D', 5, -1]].forEach(([s, a, b]) => { g += O(X(a), Y(b), 5, INK, '#fff', 1) + T(X(a) + 9, Y(b) - 7, s, { size: 13, anchor: 'start' }); });
  g += N(X(2), 256, '겉보기 등급') + vt(14, Y(0), '절대 등급');
  return svg(300, 262, g);
};

// ── 02
// 옆에서 본 우리은하의 윤곽
const side = (cx, cy, a) => `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="11" fill="#d7dce8" stroke="#55607a" stroke-width="1.3"/><ellipse cx="${cx}" cy="${cy}" rx="${r1(a * 0.25)}" ry="26" fill="#c3cadb" stroke="#55607a" stroke-width="1.3"/><ellipse cx="${cx}" cy="${cy}" rx="${r1(a * 0.27)}" ry="10" fill="#c3cadb"/>`;
const n2Side = () => {
  const cx = 145, cy = 98, a = 130;
  let g = side(cx, cy, a);
  [[-80, -44], [-40, -62], [30, -48], [76, -34], [-70, 40], [-22, 56], [44, 50], [92, 36], [6, -76]].forEach(([u, v]) => { g += O(cx + u, cy + v, 4, '#8a93a8', '#55607a', 1); });
  [['㉠', cx, cy, cx - 30, 40], ['㉡', cx + a * 0.6, cy, cx + a * 0.6 - 4, 140], ['㉢', cx + a - 4, cy, cx + a - 2, 140], ['㉣', cx + 62, cy - 68, cx + 100, 22]].forEach(([s, x, y, lx, ly]) => { g += lead(lx, ly < y ? ly + 5 : ly - 13, x, y) + O(x, y, 3.6, RED, '#fff', 1) + N(lx, ly + 2, s, { size: 15 }); });
  return svg(300, 166, g);
};
const spiralArm = (cx, cy, R0, th0) => { let d = ''; for (let i = 0; i <= 60; i++) { const t = i / 60, r = R0 * (0.34 + 0.6 * t), th = th0 + t * 250; const [x, y] = pos(cx, cy, r, th); d += (i ? 'L' : 'M') + r1(x) + ' ' + r1(y); } return d; };
const n2Top = () => {
  const cx = 130, cy = 112, R0 = 100;
  let g = O(cx, cy, R0, '#f1f3f8', '#55607a', 1.3);
  for (const th of [0, 180]) g += P(spiralArm(cx, cy, R0, th), { color: '#b9c2d8', w: 15 });
  for (const th of [90, 270]) g += P(spiralArm(cx, cy, R0, th), { color: '#cfd6e6', w: 8 });
  g += `<ellipse cx="${cx}" cy="${cy}" rx="36" ry="13" fill="#98a3bf" stroke="#55607a" stroke-width="1.2"/>`;
  const t = (0.6 - 0.34) / 0.6, B = pos(cx, cy, 0.6 * R0, 180 + t * 250);
  const put = (s, x, y, lx, ly) => lead(lx, ly < y ? ly + 4 : ly - 12, x, y) + O(x, y, 4, RED, '#fff', 1) + N(lx, ly, s, { size: 15 });
  g += put('A', cx, cy, 20, 30) + put('B', B[0], B[1], 244, 30) + put('C', cx + R0 - 2, cy, 250, 160);
  return svg(260, 216, g);
};
const n2Season = () => {
  const E = (x, y) => { const toSun = x < 112 ? 1 : -1; return O(x, y, 13, '#2b3b66', 'none', 0) + P(`M${x} ${y - 13}A13 13 0 0 ${toSun > 0 ? 1 : 0} ${x} ${y + 13}z`, { fill: '#8fc4ee', color: 'none' }) + O(x, y, 13, 'none', INK, 1.2); };
  let g = `<ellipse cx="112" cy="80" rx="78" ry="44" fill="none" stroke="${ORB}" stroke-width="1.3" stroke-dasharray="5 4"/>`;
  g += sun(112, 80, 15) + N(112, 112, '태양') + E(34, 80) + E(190, 80) + T(34, 110, '겨울') + T(190, 110, '여름');
  g += A(214, 80, 290, 80, INK, 2) + N(252, 62, '우리은하') + N(252, 74, '중심 방향');
  g += N(112, 148, '지구의 밝은 쪽은 낮, 어두운 쪽은 밤', { size: 11.5, fill: SOFT });
  return svg(300, 154, g);
};
const eyeSym = (x, y) => P(`M${x - 12} ${y}Q${x} ${y - 11} ${x + 12} ${y}Q${x} ${y + 11} ${x - 12} ${y}z`, { fill: '#fff', w: 1.4 }) + O(x, y - 1, 4, INK, 'none', 0);
const cloud = (x, y, fill = '#b9b9b9') => P(`M${x - 26} ${y + 9}c-11-1-10-17 2-17c0-12 17-15 23-6c10-9 27-2 23 9c12 1 11 16-1 16c-4 7-17 8-23 3c-8 6-20 3-24-5z`, { fill, w: 1.3 });
const n2Neb = () => {
  let g = '';
  [0, 1, 2].forEach(i => { const x = 2 + i * 100; g += R(x, 2, 96, 150, '#fffdf8', 8, C.line) + N(x + 48, 170, ['(가)', '(나)', '(다)'][i], { size: 13 }) + eyeSym(x + 62, 134); });
  // (가) 별빛에 데워진 구름이 스스로 빛남
  g += star(22, 24, 9) + A(30, 34, 46, 56, '#c28a10', 1.6) + cloud(56, 74);
  for (let k = 0; k < 8; k++) { const [a, b] = pos(56, 74, 30, 20 + k * 45), [c, d] = pos(56, 74, 40, 20 + k * 45); if (!(k === 5 || k === 2)) g += L(a, b, c, d, { color: '#c28a10', w: 2 }); }
  g += A(58, 94, 64, 120, '#c28a10', 1.6);
  // (나) 별빛이 구름에 닿아 꺾여 옴
  g += star(122, 24, 9) + cloud(164, 78) + L(128, 34, 166, 74, { color: '#8a6308', w: 2 }) + A(166, 74, 162, 120, '#8a6308', 2);
  // (다) 구름이 뒤의 별빛을 가림
  g += star(262, 20, 9) + star(236, 30, 6) + A(262, 32, 262, 62, '#c28a10', 1.6) + A(238, 40, 248, 64, '#c28a10', 1.6) + cloud(256, 82, '#8d8d8d');
  return svg(300, 176, g);
};
const n2Dark = () => { const p = pic('n2Dark', 0, 0, 300); return svg(300, r1(p.h), p.g); };
const d2Map = () => {
  const cx = 150, cy = 100, a = 138;
  let g = side(cx, cy, a);
  const tri = (x, y) => P(`M${x} ${y - 5.5}L${x + 5.5} ${y + 4}L${x - 5.5} ${y + 4}z`, { fill: '#fff', w: 1.6 });
  [[-118, 0], [-96, -3], [-78, 4], [-58, -2], [-42, 3], [44, -3], [58, 3], [74, -1], [90, 4], [108, -2], [122, 1], [-106, 4]].forEach(([u, v]) => { g += O(cx + u, cy + v, 4, INK, '#fff', 0.8); });
  [[0, -40], [-22, -34], [24, -36], [-44, -54], [40, -58], [6, -68], [-74, -40], [80, -34], [-10, -86], [0, 40], [-26, 36], [22, 36], [-46, 56], [38, 58], [-4, 70], [-78, 36], [76, 42], [12, 86]].forEach(([u, v]) => { g += tri(cx + u, cy + v); });
  return svg(300, 198, g);
};
const d2Bars = () => {
  const Y = v => 178 - v * 2.5, cats = ['파란색', '흰색', '노란색', '붉은색'], Pv = [48, 32, 16, 4], Qv = [1, 3, 39, 57];
  let g = `<pattern id="m224h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><rect width="2.4" height="6" fill="${INK}"/></pattern>`;
  [0, 20, 40, 60].forEach(v => { g += L(40, Y(v), 294, Y(v), { color: C.line, w: 0.8 }) + N(34, Y(v) + 4, v, { size: 11.5, w: 600, anchor: 'end' }); });
  cats.forEach((s, i) => { const x = 72 + i * 62;
    g += R(x - 24, Y(Pv[i]), 22, 178 - Y(Pv[i]), '#3d4f7c', 0) + R(x + 2, Y(Qv[i]), 22, 178 - Y(Qv[i]), 'url(#m224h)', 0, INK, 1);
    g += N(x - 13, Y(Pv[i]) - 4, Pv[i], { size: 11.5 }) + N(x + 13, Y(Qv[i]) - 4, Qv[i], { size: 11.5 }) + N(x, 194, s); });
  g += L(40, 178, 294, 178, { w: 1.4 }) + L(40, 26, 40, 178, { w: 1.4 }) + N(36, 20, '비율(%)', { size: 11.5 });
  g += R(182, 9, 13, 13, '#3d4f7c', 2) + N(200, 20, 'P', { anchor: 'start' }) + R(230, 9, 13, 13, 'url(#m224h)', 2, INK, 1) + N(248, 20, 'Q', { anchor: 'start' });
  return svg(300, 200, g);
};
const d2Sky = () => {
  const cx = 138, cy = 92, a = 128;
  let g = `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="13" fill="#e3e7f0"/><ellipse cx="${cx}" cy="${cy}" rx="34" ry="28" fill="#d5dbe8"/>`;
  for (let i = 0; i < 420; i++) { const u = (rnd(i + 1) - rnd(i + 501)) * a * 1.05, k = Math.max(0, 1 - (u / a) ** 2), h = (Math.abs(u) < 34 ? 26 * Math.sqrt(1 - (u / 34) ** 2) : 0) + 12 * Math.sqrt(k), v = (rnd(i + 901) - rnd(i + 1301)) * h; g += O(cx + u, cy + v, 1.2, '#4a5470', 'none', 0); }
  const ex = cx + a * 0.6;
  g += A(ex, cy, ex + 62, cy, RED, 2.6) + A(ex, cy, ex, cy - 62, RED, 2.6) + earth(ex, cy, 6);
  g += T(ex + 56, cy - 9, '㉠', { size: 15, fill: RED }) + T(ex + 14, cy - 50, '㉡', { size: 15, fill: RED }) + N(ex - 6, cy + 44, '지구') + lead(ex - 6, cy + 30, ex, cy + 3);
  return svg(300, 146, g);
};
const nebPanels = (order, id) => () => {
  let g = `<defs><radialGradient id="${id}r"><stop offset="0" stop-color="#ffb0a0"/><stop offset=".55" stop-color="#d4453c"/><stop offset="1" stop-color="#d4453c" stop-opacity="0"/></radialGradient><radialGradient id="${id}b"><stop offset="0" stop-color="#e4efff"/><stop offset=".5" stop-color="#5c8fe0"/><stop offset="1" stop-color="#5c8fe0" stop-opacity="0"/></radialGradient></defs>`;
  order.forEach((kind, i) => { const x = 1 + i * 101, cx = x + 48, cy = 56;
    g += R(x, 2, 96, 108, NIGHT, 7);
    if (kind === 'emit') { g += `<ellipse cx="${cx - 4}" cy="${cy + 2}" rx="44" ry="36" fill="url(#${id}r)"/><ellipse cx="${cx + 14}" cy="${cy - 12}" rx="28" ry="24" fill="url(#${id}r)"/>` + star(cx - 8, cy - 4, 6, '#cfe0ff', '#cfe0ff') + star(cx + 6, cy + 4, 4.5, '#cfe0ff', '#cfe0ff'); }
    if (kind === 'reflect') { g += `<ellipse cx="${cx}" cy="${cy}" rx="42" ry="40" fill="url(#${id}b)"/>` + star(cx, cy, 10, '#fff', '#fff'); for (let k = 0; k < 5; k++) g += P(`M${cx - 30 + k * 3} ${cy + 8 + k * 7}q24 -10 50 -2`, { color: '#a9c6f5', w: 1.2 }); }
    if (kind === 'dark') { g += R(x + 6, 24, 84, 64, '#d9b9b2', 26) + P(`M${cx - 26} ${cy + 20}c-10-12 2-24 12-22c-4-16 16-28 24-14c14-6 26 10 14 20c10 12-6 24-18 14c-8 12-28 12-32 2z`, { fill: '#171317', color: 'none' }); }
    for (let k = 0; k < 14; k++) g += dotStar(x + 6 + 84 * rnd(k + i * 17), 8 + (k % 2 ? 4 + 12 * rnd(k + 33) : 86 + 12 * rnd(k + 55)), 1);
    g += N(x + 48, 128, ['(가)', '(나)', '(다)'][i], { size: 13 }); });
  return svg(300, 134, g);
};
const exNeb = nebPanels(['emit', 'reflect', 'dark'], 'm224n');
const exNeb2 = nebPanels(['reflect', 'dark', 'emit'], 'm224m');

// ── 03
const n3Balloon = () => {
  const ball = (cx, cy, r, s) => { let g = P(`M${cx - 5} ${cy + r}l-5 10h20l-5-10`, { fill: '#e8e2f6', w: 1.3 }) + O(cx, cy, r, '#eee9f9', '#5a4c8a', 1.6);
    [['㉠', -0.45, -0.34], ['㉡', 0.48, -0.16], ['㉢', -0.04, 0.5]].forEach(([t, u, v]) => { g += O(cx + u * r, cy + v * r, 10, '#fff', INK, 1.2) + N(cx + u * r, cy + v * r + 4.5, t, { size: 13 }); });
    return g + N(cx, 168, s); };
  return svg(300, 174, ball(52, 78, 40, '부풀리기 전') + A(102, 78, 140, 78, INK, 2.2) + ball(222, 72, 68, '부풀린 뒤'));
};
const n3Raisin = () => {
  const rai = (x, y, s, dx, dy) => `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="5" fill="#5a3324" stroke="#2c170f"/>` + T(x + dx, y + dy, s, { size: 13 });
  const panel = (cx, cy, k, rx, ry, ab, ac, s) => { const u = 17 * k, Ax = cx - 0.95 * u - 4, Ay = cy + 0.55 * u, B = [Ax + 2 * u, Ay], Cc = pos(Ax, Ay, 3 * u, 52);
    let g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#f6dfae" stroke="#a9772f" stroke-width="1.8"/>`;
    g += L(Ax, Ay, ...B, { dash: '4 3' }) + L(Ax, Ay, ...Cc, { dash: '4 3' });
    g += rai(Ax, Ay, 'A', -13, 6) + rai(...B, 'B', 12, 6) + rai(...Cc, 'C', 13, 0);
    g += T((Ax + B[0]) / 2, Ay + 15, ab, { size: 11.5 }) + T((Ax + Cc[0]) / 2 - 8, (Ay + Cc[1]) / 2 - 1, ac, { size: 11.5, anchor: 'end' });
    return g + N(cx, 172, s); };
  return svg(300, 178, panel(54, 84, 1, 50, 46, '2 cm', '3 cm', '부풀기 전') + A(108, 84, 126, 84, INK, 2.2) + panel(214, 80, 2, 84, 76, '4 cm', '6 cm', '부푼 뒤'));
};
const n3Probes = () => { const p = pic('n3Probes', 0, 0, 300);
  return svg(300, r1(p.h), p.g + [['marsCorner', '(가)'], ['issCorner', '(나)'], ['scopeCorner', '(다)'], ['orbitCorner', '(라)']].map(([k, s]) => { const [x, y] = p.at(k); return R(x - 13, y - 9, 30, 19, '#fff', 4) + N(x + 2, y + 5, s, { size: 12.5 }); }).join('')); };
const n3Moon = () => {
  let g = O(40, 62, 26, EARTH, '#1d4a80', 1.5) + P('M26 50q10-6 18 2q-2 9-12 8zM42 68q12-2 14 8q-8 8-14 2z', { fill: '#5fa66b', color: 'none' });
  g += O(176, 62, 22, '#c9c6bf', '#6d6a63', 1.5) + O(168, 54, 5, '#b3b0a9', 'none', 0) + O(184, 70, 4, '#b3b0a9', 'none', 0);
  const probe = (x, y) => R(x - 6, y - 6, 12, 12, '#e8b73a', 2, INK) + R(x - 22, y - 4, 13, 8, '#3d5f96', 1, INK) + R(x + 9, y - 4, 13, 8, '#3d5f96', 1, INK);
  g += L(68, 62, 152, 62, { w: 1.4, dash: '6 4' }) + L(198, 62, 232, 62, { w: 1.4, dash: '6 4', color: C.line }) + L(148, 52, 158, 72, { color: RED, w: 3 }) + L(158, 52, 148, 72, { color: RED, w: 3 }) + probe(256, 62);
  g += N(40, 108, '지구') + N(176, 108, '달') + N(256, 88, '탐사선') + N(108, 52, '전파');
  return svg(300, 114, g);
};
const d3Band = () => {
  const X = v => 16 + v * 9.9;
  const row = (y, s, vals) => { let g = N(6, y - 26, s, { anchor: 'start' }) + R(X(0) - 6, y - 8, X(27) - X(0) + 12, 16, '#f3dfa6', 4, '#8a6d2c');
    for (let v = 0; v <= 27; v++) g += L(X(v), y + 8, X(v), y + (v % 5 === 0 ? 1 : 4), { w: 0.9 });
    for (let v = 0; v <= 25; v += 5) g += N(X(v), y + 21, v, { size: 11.5, w: 600, fill: SOFT });
    vals.forEach((v, i) => { g += O(X(v), y - 3, 4.5, INK, '#fff', 1) + T(X(v), y - 12, 'PQRS'[i], { size: 13 }); });
    return g + N(296, y + 34, 'cm', { size: 11.5, anchor: 'end', fill: SOFT }); };
  return svg(300, 148, row(40, '늘이기 전', [0, 2, 5, 9]) + row(110, '늘인 뒤', [0, 6, 15, 27]));
};
const d3Balloon = () => {
  const cx = 130, cy = 98, r = 66;
  let g = O(cx, cy, r, '#fffdf8', '#7a68b8', 6);
  [20, 105, 165, 232, 300].forEach(d => { const [x, y] = pos(cx, cy, r, d); g += star(x, y, 9, '#f2c21c'); });
  [[-30, -22], [12, -40], [28, 6], [-12, 14], [-40, 18], [8, 40], [34, -20], [-6, -12]].forEach(([u, v]) => { g += O(cx + u, cy + v, 2.6, '#9aa3b5', 'none', 0); });
  [[-104, -60], [-96, 20], [-110, 70], [92, -68], [110, -14], [96, 66], [-60, -84], [56, -86], [-72, 84], [70, 86]].forEach(([u, v]) => { g += O(cx + u, cy + v, 2.6, '#9aa3b5', 'none', 0); });
  g += N(258, 46, '겉면') + lead(244, 50, ...pos(cx, cy, r, 45)) + N(258, 106, '안쪽') + lead(242, 102, cx + 18, cy + 22) + N(258, 164, '바깥쪽') + lead(238, 160, cx + 82, cy + 54);
  return svg(300, 194, g);
};

// ── 마무리
const exShift = () => {
  const S = [150, 30], E1 = [50, 170], E2 = [250, 170];
  let g = `<ellipse cx="150" cy="170" rx="100" ry="22" fill="none" stroke="${ORB}" stroke-width="1.3" stroke-dasharray="5 4"/>`;
  g += L(...E1, ...S, { color: BLUE, w: 1.6 }) + L(...E2, ...S, { color: BLUE, w: 1.6 }) + L(150, 170, ...S, { color: INK, w: 1.2, dash: '5 3' });
  const a = Math.atan2(-(E2[1] - S[1]), E2[0] - S[0]) * 180 / Math.PI;
  g += arc(S[0], S[1], 52, -90, a, { color: RED, w: 2.6 }) + T(166, 104, '㉠', { size: 15, fill: RED });
  g += sun(150, 170, 12) + earth(...E1, 8) + earth(...E2, 8) + star(...S, 9);
  g += N(166, 28, '별 S', { anchor: 'start' }) + N(150, 204, '태양') + N(E1[0], 200, '지구') + N(E2[0], 200, '6개월 뒤 지구');
  return svg(300, 210, g);
};
const exDist = () => {
  const X = m => 26 + m * 64;
  let g = L(X(0), 62, X(4) + 10, 62, { w: 1.4 });
  for (let m = 0; m <= 4; m++) g += L(X(m), 57, X(m), 67) + N(X(m), 82, m + ' m', { size: 11.5 });
  g += L(X(0), 62, X(0), 42, { w: 3 }) + O(X(0), 32, 10, '#ffe08a', '#a8760c', 1.6) + N(X(0), 14, '전구');
  ['㉠', '㉡', '㉢', '㉣'].forEach((s, i) => { const x = X(i + 1); g += L(x, 62, x, 42, { w: 2 }) + R(x - 7, 24, 14, 18, '#3d4f7c', 3, INK) + O(x - 5, 33, 3.4, '#fff', INK, 1) + N(x, 14, s, { size: 14 }); });
  return svg(300, 88, g);
};
const exClusters = () => {
  let g = R(4, 2, 140, 118, NIGHT, 8) + R(156, 2, 140, 118, NIGHT, 8);
  for (let i = 0; i < 260; i++) { const r = 50 * rnd(i + 3) ** 1.7, t = rnd(i + 701) * 360; const [x, y] = pos(74, 61, r, t); g += dotStar(x, y, 1.5 + rnd(i + 9), i % 3 ? '#ff9a62' : '#f4d36a'); }
  [[-44, -26], [-14, -38], [30, -30], [48, -4], [-30, 6], [4, -8], [22, 14], [-6, 30], [40, 34], [-46, 34], [-20, -10], [12, -26], [30, 0], [-4, 6]].forEach(([u, v], i) => { g += star(226 + u, 61 + v, 3.5 + 2.5 * rnd(i + 2), '#9dc0ff', '#9dc0ff'); });
  return svg(300, 140, g + N(74, 136, '(가)', { size: 13 }) + N(226, 136, '(나)', { size: 13 }));
};
const exBalloon = () => { const a = pic('balloonSmall', 0, 22, 112), b = pic('balloonBig', 140, 0, 160);
  let g = a.g + b.g;
  [a, b].forEach(p => [['A', '㉮', -13, -8], ['B', '㉯', 13, -8], ['C', '㉰', -13, 12]].forEach(([k, s, dx, dy]) => { const [x, y] = p.at(k); g += T(x + dx, y + dy, s, { size: 13 }); }));
  g += A(108, 80, 142, 80, INK, 2.4);
  const h = Math.max(22 + a.h, b.h);
  return svg(300, r1(h + 18), g + N(56, h + 13, '불기 전') + N(220, h + 13, '분 뒤')); };
const xGrid = () => {
  const c = 32, X = u => 34 + u * c, Y = v => 148 - v * c;
  let g = '';
  for (let u = 0; u <= 4; u++) g += L(X(u), Y(0), X(u), Y(4), { color: C.line, w: 1.1 });
  for (let v = 0; v <= 4; v++) g += L(X(0), Y(v), X(4), Y(v), { color: C.line, w: 1.1 });
  [['O', 0, 0, -12, 16], ['P', 1, 0, 6, 17], ['Q', 0, 2, -14, 5], ['R', 3, 4, 12, -5]].forEach(([s, u, v, dx, dy]) => { g += O(X(u), Y(v), 6, BLUE, '#fff', 1.2) + T(X(u) + dx, Y(v) + dy, s, { size: 14 }); });
  return svg(196, 170, g);
};

// ── 읽을거리
const steamVoyager = () => { const y0 = 24, p = pic('steamVoyager', 0, y0, 480), h = p.h;
  const up = (k, x, s) => { const [u, v] = p.at(k); return N(x, 14, s) + lead(x, 19, u, v); };
  const dn = (k, x, s) => { const [u, v] = p.at(k); return N(x, y0 + h + 18, s) + lead(x, y0 + h + 5, u, v); };
  return svg(480, r1(y0 + h + 24), p.g + up('dish', 190, '전파 안테나') + up('camera', 366, '카메라') + dn('mag', 80, '자기장 측정 장대') + dn('power', 280, '전기를 만드는 장치') + dn('record', 420, '금빛 음반')); };

export const FIGQ = { i1Light, i3Balloon, t1Sky, n1Shift, n1Screen, n1Lamps, n1Stars, d1Triangle, d1Bars, d1Chart, n2Side, n2Top, n2Season, n2Neb, n2Dark, d2Map, d2Bars, d2Sky, exNeb, exNeb2, exShift, exDist, exClusters, n3Balloon, n3Raisin, n3Probes, n3Moon, d3Band, d3Balloon, exBalloon, xGrid, steamVoyager };
