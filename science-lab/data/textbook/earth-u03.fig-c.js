// 지구과학 3단원 개념 그림. 천체의 크기와 거리는 보기 좋게 바꾸어 그렸다.
import { C, svg, shot, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, dim, r1, RED, BLUE, GRN, PI, ORANGE, PURPLE, uid,
  sunBall, earthBall, moonBall, planetDot, phase, starShape, night, planck, curve, spectrum, SPEC, H_LINES, starColor, hr, MS, band, blob, track } from './earth-u03.fig-lib.js';

const HW = { hw: 4 };
const L = (x, y, t, o = {}) => T(x, y, t, { size: 12.5, ...HW, ...o });
const LW = (x, y, t, o = {}) => T(x, y, t, { size: 12.5, fill: '#fff', halo: '#0b1020', hw: 3, ...o });
const lead = (x1, y1, x2, y2, c = C.soft) => line(x1, y1, x2, y2, { c, w: 1 }) + dot(x2, y2, 2.2, c);

// 두 원(해 (sx,R), 천체 (bx,r))의 접선으로 그림자 영역을 만든다. 중심은 y 가운데 줄.
export function shadow(sx, R, bx, r, cy, far) {
  const d = bx - sx;
  // 바깥 접선(본그림자): 꼭짓점 x = bx + d*r/(R-r)
  const tip = bx + d * r / (R - r);
  const uy = x => r * (tip - x) / (tip - bx);
  // 안쪽 접선(반그림자): 교차점 x = sx + d*R/(R+r)
  const cross = sx + d * R / (R + r);
  const py = x => r * (x - cross) / (bx - cross);
  const pen = path(`M${r1(bx)} ${r1(cy - py(bx))}L${r1(far)} ${r1(cy - py(far))}L${r1(far)} ${r1(cy + py(far))}L${r1(bx)} ${r1(cy + py(bx))}z`, { fill: 'rgba(95,110,150,.22)', c: '#8b93ad', w: 1, dash: '4 3' });
  const end = Math.min(tip, far), e = uy(end);
  let um = path(`M${r1(bx)} ${r1(cy - r)}L${r1(end)} ${r1(cy - e)}${end < tip ? `L${r1(end)} ${r1(cy + e)}` : ''}L${r1(bx)} ${r1(cy + r)}z`, { fill: 'rgba(30,36,60,.6)', c: 'none', w: 0 });
  if (far > tip) um += path(`M${r1(tip)} ${r1(cy)}L${r1(far)} ${r1(cy + uy(far))}L${r1(far)} ${r1(cy - uy(far))}z`, { fill: 'rgba(214,140,40,.22)', c: '#c98a3a', w: 1, dash: '3 3' });
  return { g: pen + um, tip, uy, py };
}

// ── 01 식 현상
const c1Solar = () => {
  const cy = 104, S = shadow(52, 44, 300, 15, cy, 418);
  let o = S.g;
  for (const k of [-1, 1]) o += line(52, cy + k * 44, 300, cy + k * 15, { c: '#d79a2b', w: 0.9 }) + line(52, cy - k * 44, 300, cy + k * 15, { c: '#d79a2b', w: 0.9 });
  o += sunBall(52, cy, 44) + moonBall(300, cy, 15, { lit: 'left' }) + earthBall(442, cy, 42);
  o += L(52, cy + 62, '태양') + L(300, cy + 36, '달');
  o += L(442, cy + 62, '지구') + lead(330, 34, 352, cy - 2) + L(322, 28, '본그림자') + lead(384, 172, 388, cy + 28) + L(372, 186, '반그림자');
  o += L(200, 190, '삭: 태양 – 달 – 지구', { fill: C.soft });
  return svg(488, 200, o);
};

const c1Types = () => {
  const one = (x, name, label, sub) => shot(name, x, 6, 138) + L(x + 69, 164, label, { size: 13.5 }) + L(x + 69, 182, sub, { fill: C.soft });
  return svg(440, 192, one(2, 'corona', '개기 일식', '코로나가 보인다') + one(151, 'annular', '금환 일식', '태양의 가장자리') + one(300, 'partialSun', '부분 일식', '일부만 가려짐'));
};

const c1Path = () => {
  const cx = 120, cy = 126, R = 100;
  let o = earthBall(cx, cy, R, { night: '' });
  const band = `M${cx - 88} ${cy + 40}Q${cx - 14} ${cy - 22} ${cx + 90} ${cy - 10}`;
  o += path(band, { c: 'rgba(20,24,40,.35)', w: 17 }) + path(band, { c: '#1d2236', w: 1.4, dash: '5 4' });
  o += circ(cx - 14, cy + 2, 21, 'rgba(30,36,60,.34)') + circ(cx - 14, cy + 2, 7, '#10131f');
  o += Q(cx - 70, cy - 30, cx - 10, cy - 68, cx + 62, cy - 48, { c: '#fff', w: 3, head: 12 });
  o += LW(cx - 4, cy - 66, '서 → 동');
  o += lead(234, 50, cx + 58, cy - 10) + TS(238, 46, '개기 일식이', { size: 12.5 }) + TS(238, 62, '보이는 띠', { size: 12.5 });
  o += lead(234, 122, cx - 12, cy + 1) + TS(238, 126, '본그림자(개기)', { size: 12.5 });
  o += lead(234, 178, cx - 2, cy + 18) + TS(238, 182, '반그림자(부분)', { size: 12.5 });
  return svg(350, 236, o);
};

const c1Lunar = () => {
  const cy = 118;
  const S = shadow(46, 40, 186, 32, cy, 420);
  let o = S.g + sunBall(46, cy, 40) + earthBall(186, cy, 32);
  const x = 350, u = S.uy(x), p = S.py(x), r = 9;
  o += moonBall(x, cy, r, { lit: 'none', dark: '#c4623a' }) + tag(x + 22, cy, '①', { size: 12.5, r: 9.5 });
  o += moonBall(x, cy - u, r, { lit: 'none', dark: '#8d8f98' }) + path(`M${x - r} ${r1(cy - u)}a${r} ${r} 0 0 1 ${2 * r} 0z`, { fill: '#e6e3da', c: 'none', w: 0 }) + tag(x + 22, cy - u - 2, '②', { size: 12.5, r: 9.5 });
  const y3 = cy - (u + p) / 2 + 6;
  o += moonBall(x, y3, r, { lit: 'none', dark: '#d8d5cc' }) + tag(x + 22, y3, '③', { size: 12.5, r: 9.5 });
  o += path(`M${x - 6} ${r1(y3 - 22)}Q${x + 6} ${cy} ${x - 6} ${cy + 78}`, { c: C.soft, w: 1, dash: '3 3' }) + TS(x - 30, cy + 96, '달의 공전 궤도', { size: 12, fill: C.soft });
  o += L(46, cy + 58, '태양') + L(186, cy + 50, '지구') + LW(276, cy + 5, '본그림자', { halo: '' }) + L(250, 16, '반그림자') + lead(262, 22, 282, r1(cy - S.uy(282) - 26));
  o += TS(10, 232, '① 개기 월식  ② 부분 월식  ③ 반영식', { size: 12.5 });
  return svg(428, 240, `<clipPath id="e3lunar"><rect x="0" y="0" width="428" height="240"/></clipPath><g clip-path="url(#e3lunar)">${o}</g>`);
};

const c1Moons = () => svg(360, 196, shot('moonPart', 8, 4, 164) + shot('moonTotal', 188, 4, 164) + L(90, 188, '부분 월식', { size: 13.5 }) + L(270, 188, '개기 월식', { size: 13.5 }));

const c1Nodes = () => {
  let o = '';
  const cx = 230, cy = 112;
  // 황도면과 기울어진 백도면
  o += path(`M40 ${cy + 46}L130 ${cy - 46}L420 ${cy - 46}L330 ${cy + 46}z`, { fill: 'rgba(245,196,69,.18)', c: '#c99a2e', w: 1.2 });
  o += `<ellipse cx="${cx}" cy="${cy}" rx="124" ry="34" transform="rotate(-9 ${cx} ${cy})" fill="rgba(47,125,209,.14)" stroke="${BLUE}" stroke-width="1.8"/>`;
  o += line(cx - 150, cy, cx + 150, cy, { c: RED, w: 1.4, dash: '6 4' });
  const k = 1 / Math.sqrt((Math.cos(9 * PI / 180) / 124) ** 2 + (Math.sin(9 * PI / 180) / 34) ** 2);
  o += dot(cx - k, cy, 4.5, RED) + dot(cx + k, cy, 4.5, RED) + L(cx - k - 8, cy - 10, '교점', { fill: RED }) + L(cx + k + 12, cy + 18, '교점', { fill: RED });
  o += earthBall(cx, cy, 15) + moonBall(cx + 58, cy - 37, 7, { lit: 'left' });
  o += A(38, 40, 96, 68, { c: ORANGE, w: 2.6 }) + A(24, 62, 78, 88, { c: ORANGE, w: 2.6 }) + TS(12, 28, '햇빛', { size: 12.5, fill: '#a85f10' });
  o += lead(346, 34, 326, cy - 30) + TS(330, 26, '달의 공전 궤도면', { size: 12.5, fill: '#205FA6' });
  o += lead(378, 186, 350, cy + 34) + TS(300, 200, '지구의 공전 궤도면(황도면)', { size: 12.5, fill: '#8a6a12' });
  o += path(`M${cx + 132} ${cy}A132 132 0 0 0 ${r1(cx + 132 * Math.cos(9 * PI / 180))} ${r1(cy - 132 * Math.sin(9 * PI / 180))}`, { c: C.ink, w: 1.2 }) + L(cx + 150, cy - 7, '약 5°');
  return svg(470, 208, o);
};

const c1Config = () => {
  let o = '';
  const orbit = (cx, r) => circ(cx, 130, r, 'none', `stroke="${C.line}" stroke-width="1.3"`);
  // 내행성
  const cx = 110, cy = 130, R = 82, r = 46, a = Math.acos(r / R);
  o += orbit(cx, R) + orbit(cx, r) + sunBall(cx, cy, 11);
  o += earthBall(cx, cy + R, 8, { night: '' });
  const P = [[cx, cy + r, '내합', 16, 3], [cx, cy - r, '외합', 0, -10], [cx - r * Math.sin(a), cy + r * Math.cos(a), '동방 최대 이각', -10, -8], [cx + r * Math.sin(a), cy + r * Math.cos(a), '서방 최대 이각', 10, -8]];
  for (const [x, y] of P) o += planetDot(x, y, 5.5, '#e3b45a');
  o += line(cx, cy + R, P[2][0], P[2][1], { c: C.soft, w: 1, dash: '3 3' }) + line(cx, cy + R, P[3][0], P[3][1], { c: C.soft, w: 1, dash: '3 3' });
  o += L(cx + 24, cy + r + 4, '내합') + L(cx, cy - r - 10, '외합') + L(P[2][0] - 18, P[2][1] - 24, '동방') + L(P[2][0] - 20, P[2][1] - 9, '최대 이각') + L(P[3][0] + 18, P[3][1] - 24, '서방') + L(P[3][0] + 22, P[3][1] - 9, '최대 이각');
  o += L(cx, cy + R + 24, '지구') + L(cx, 18, '내행성', { size: 14 });
  // 외행성
  const cx2 = 350, R2 = 86, e = 44;
  o += orbit(cx2, R2) + orbit(cx2, e) + sunBall(cx2, cy, 11) + earthBall(cx2, cy + e, 8, { night: '' });
  const b = Math.acos(e / R2);
  const Pt = [[cx2, cy + R2, '충'], [cx2, cy - R2, '합'], [cx2 - R2 * Math.sin(b), cy + R2 * Math.cos(b), '동구'], [cx2 + R2 * Math.sin(b), cy + R2 * Math.cos(b), '서구']];
  for (const [x, y] of Pt) o += planetDot(x, y, 6, '#d2603a');
  o += line(cx2 - R2 * Math.sin(b), cy + e, cx2 + R2 * Math.sin(b), cy + e, { c: C.soft, w: 1, dash: '3 3' });
  o += L(cx2 + 18, cy + R2 + 10, '충') + L(cx2 + 20, cy - R2 + 1, '합') + L(Pt[2][0] - 10, Pt[2][1] + 18, '동구') + L(Pt[3][0] + 10, Pt[3][1] + 18, '서구');
  o += L(cx2 - 20, cy + e + 17, '지구') + L(cx2, 18, '외행성', { size: 14 });
  o += A(cx2 + e * Math.cos(0.5), cy + e * Math.sin(0.5), cx2 + e * Math.cos(0.05), cy + e * Math.sin(0.05), { c: BLUE, w: 2 }) + TS(12, 252, '공전 방향: 시계 반대 방향', { size: 12, fill: C.soft });
  return svg(460, 260, o);
};

const c1Retro = () => {
  // 태양 둘레를 도는 지구(안)와 화성(밖). 시선을 별 배경까지 잇는다.
  const sx = 74, sy = 134, rE = 60, rM = 91, bx = 436;
  let o = rect(bx - 6, 8, 54, 244, '#0b1020', 'rx="6"');
  o += circ(sx, sy, rE, 'none', `stroke="${C.line}" stroke-width="1.2"`) + path(`M${sx + rM * Math.cos(-1.1)} ${sy + rM * Math.sin(-1.1)}A${rM} ${rM} 0 0 1 ${r1(sx + rM * Math.cos(1.1))} ${r1(sy + rM * Math.sin(1.1))}`, { c: C.line, w: 1.2 });
  o += sunBall(sx, sy, 14);
  const E = [-68, -34, 0, 34, 68], M = [-36, -18, 0, 18, 36], cols = ['#2f7dd1', '#2e9e6b', '#c9772a', '#8a53c0', '#c0392b'];
  const ends = [];
  for (let i = 0; i < 5; i++) {
    const ae = -E[i] * PI / 180, am = -M[i] * PI / 180;
    const ex = sx + rE * Math.cos(ae), ey = sy + rE * Math.sin(ae), mx = sx + rM * Math.cos(am), my = sy + rM * Math.sin(am);
    const k = (bx + 8 - ex) / (mx - ex), y = ey + (my - ey) * k;
    ends.push([bx + 8 + i * 8, y]);
    o += line(ex, ey, bx - 6, ey + (my - ey) * ((bx - 6 - ex) / (mx - ex)), { c: cols[i], w: 1.1 });
    o += earthBall(ex, ey, 5.5, { night: '' }) + planetDot(mx, my, 5, '#d2603a') + T(sx + (rE - 13) * Math.cos(ae), sy + (rE - 13) * Math.sin(ae) + 4, String(i + 1), { size: 12, fill: cols[i], hw: 3 });
  }
  o += poly(ends.map(([x, y]) => [x, y]), { c: '#ffd27a', w: 1.4 });
  ends.forEach(([x, y], i) => { o += circ(x, y, 3.6, cols[i], 'stroke="#fff" stroke-width="1"') + T(x, y - 7, String(i + 1), { size: 12, fill: '#fff', halo: '' }); });
  o += L(sx - 30, sy + 4, '태양') + L(sx + 6, sy + rE + 18, '지구', { fill: '#205FA6' }) + L(sx + 66, sy + rM + 2, '화성', { fill: '#a8401f' }) + T(bx + 21, 248, '별 배경', { size: 12, fill: '#fff', halo: '' });
  o += TS(150, 20, '2 → 4: 거꾸로 움직여 보인다(역행)', { size: 12.5 });
  return svg(488, 262, o);
};

const c1Venus = () => {
  let o = rect(4, 4, 432, 128, '#070a14', 'rx="8"');
  const items = [[48, 9, 1, '외합 부근'], [134, 13, 0.76, ''], [224, 19, 0.5, '최대 이각'], [318, 28, 0.25, ''], [396, 34, 0.07, '내합 부근']];
  for (const [x, r, k] of items) o += phase(x, 68, r, k, -1);
  for (const [x, , , t] of items) if (t) o += L(x, 150, t);
  o += A(120, 170, 320, 170, { c: C.soft, w: 1.6 }) + L(220, 188, '지구에 가까워질수록 크고 가늘어진다', { fill: C.soft });
  return svg(440, 196, o);
};

// ── 02 분광형
const c2Spectra = () => {
  const rows = [['O', '30000 K 이상'], ['B', '10000~30000'], ['A', '7500~10000'], ['F', '6000~7500'], ['G', '5200~6000'], ['K', '3700~5200'], ['M', '3700 K 이하']];
  let o = '';
  rows.forEach(([t, k], i) => {
    const y = 8 + i * 28;
    o += T(14, y + 16, t, { size: 14 }) + spectrum(30, y, 320, 22, SPEC[t]) + TS(358, y + 16, k, { size: 12 });
  });
  for (const nm of [400, 500, 600, 700]) { const x = 30 + (nm - 380) / 340 * 320; o += line(x, 201, x, 206, { w: 1 }) + T(x, 220, `${nm}`, { size: 12, w: 600 }); }
  o += TE(366, 220, 'nm', { size: 12 });
  return svg(450, 226, o);
};

const c2Strength = () => {
  const G = graph({ x0: 44, y0: 196, w: 360, h: 160, xm: 7, ym: 100, xticks: [], yticks: [], grid: false, yname: '흡수선의 세기' });
  let o = G.g;
  const X = G.X, Y = G.Y;
  const hump = (c, s, h) => u => h * Math.exp(-(((u - c) / s) ** 2));
  const list = [['He Ⅱ', u => u < 1.3 ? 78 * Math.exp(-((u / 0.62) ** 2)) : 0, '#4a5fc0', 0.34, 74], ['He Ⅰ', hump(1.45, 0.55, 62), '#2f8fbf', 1.45, 68], ['H', hump(3.05, 0.95, 96), RED, 3.05, 96], ['Ca Ⅱ', hump(4.85, 0.82, 86), '#2e8a55', 4.75, 92], ['금속', hump(5.5, 0.78, 58), '#8a6a1f', 5.9, 56], ['TiO', u => u > 4.8 ? 76 * Math.min(1, ((u - 4.8) / 1.9) ** 2) : 0, PURPLE, 6.75, 82]];
  for (const [n, f, c, lu, lv] of list) { o += curve(G, f, 0, 7, c) + T(X(lu), Y(lv) - 6, n, { size: 13, fill: c }); }
  ['O', 'B', 'A', 'F', 'G', 'K', 'M'].forEach((t, i) => { o += rect(X(i), 199, X(i + 1) - X(i), 17, starColor([35000, 15000, 8500, 6500, 5500, 4500, 3000][i]), `stroke="${C.ink}" stroke-width=".8"`) + T((X(i) + X(i + 1)) / 2, 212, t, { size: 12.5, halo: '' }); });
  for (const [u, t] of [[0, '40000'], [1, '28000'], [2, '10000'], [3, '7500'], [4, '6000'], [5, '5200'], [6, '3700'], [7, '2500']]) o += T(X(u), 232, t, { size: 12, w: 600 });
  o += TE(X(7) + 14, 249, '표면 온도(K)', { size: 12 });
  return svg(440, 256, o);
};

const c2Planck = () => {
  const G = graph({ x0: 44, y0: 200, w: 340, h: 164, xm: 2000, ym: 1.1, xticks: [0, 500, 1000, 1500, 2000], yticks: [], grid: false, xname: '파장(nm)', yname: '복사 세기' });
  const m = planck(2.898e6 / 6000, 6000);
  let o = rect(G.X(400), 36, G.X(700) - G.X(400), 164, '#ffe9a8', 'opacity=".45"') + G.g + T(G.X(550), 30, '가시광선', { size: 12, fill: '#8a6a12' });
  for (const [t, c] of [[6000, BLUE], [5000, GRN], [4000, RED]]) o += curve(G, x => x < 80 ? 0 : planck(x, t) / m, 80, 2000, c, { n: 240 });
  o += TS(G.X(640), G.Y(0.95), '6000 K', { fill: '#205FA6' }) + TS(G.X(930), G.Y(0.43), '5000 K', { fill: GRN }) + TS(G.X(1180), G.Y(0.19), '4000 K', { fill: '#B9352E' });
  for (const [t, c] of [[6000, BLUE], [5000, GRN], [4000, RED]]) { const l = 2.898e6 / t; o += line(G.X(l), 200, G.X(l), G.Y(planck(l, t) / m), { c, w: 1, dash: '3 3' }); }
  return svg(420, 244, o);
};

const c2Radius = () => {
  let o = night(4, 4, 392, 164, { n: 40, seed: 5 });
  const ball = (x, y, r) => { const id = uid('b'); return `<radialGradient id="${id}" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fff2c2"/><stop offset=".65" stop-color="#ffc253"/><stop offset="1" stop-color="#e07c1e"/></radialGradient>` + circ(x, y, r, `url(#${id})`); };
  o += ball(90, 104, 30) + ball(280, 88, 74);
  o += LW(90, 154, 'P: 반지름 R') + LW(280, 162, '', {}) + LW(280, 92, 'Q: 반지름 2.5R', { halo: '#8a4a10' });
  o += L(200, 190, '표면 온도가 같으면 Q의 광도는 P의 6.25배');
  return svg(400, 200, o);
};

const c2Class = () => {
  const G = hr({ x0: 56, y0: 250, w: 320, h: 208, Lmin: -4, Lmax: 6 });
  let o = G.g;
  o += band(G, [[30000, 5.2], [10000, 4.8], [5000, 4.7], [3200, 5.0]], '#c0392b', 13, 0.3) + band(G, [[30000, 4.6], [10000, 3.2], [5500, 2.9], [3400, 3.3]], '#d9822b', 11, 0.3);
  o += band(G, [[6000, 1.0], [5000, 1.6], [4000, 2.2], [3200, 3.0]].map(([t, l]) => [t, l]), '#c98a2b', 17, 0.32) + band(G, MS, '#2f7dd1', 18, 0.3) + blob(G, 14000, -2.3, 40, 13, 24, '#6b6150', 0.3);
  const tg = (t, l, s, c = C.ink) => T(G.X(t), G.Y(l), s, { size: 13, fill: c, hw: 4 });
  o += tg(8000, 5.35, 'Ⅰ 초거성', '#8e2b20') + tg(11000, 2.45, 'Ⅱ 밝은 거성', '#9a5a10') + tg(3900, 1.25, 'Ⅲ 거성', '#8a5a10') + tg(16000, 0.75, 'Ⅴ 주계열', '#205FA6') + tg(9000, -3.2, '백색 왜성');
  o += circ(G.X(5780), G.Y(0), 5, '#ffcc33', `stroke="${C.ink}" stroke-width="1.2"`) + TS(G.X(5780) + 8, G.Y(0) - 4, '태양 G2 Ⅴ', { size: 12.5 });
  return svg(G.W, G.H, o);
};

// ── 03 별의 진화
const c3HR = () => {
  const G = hr({ x0: 56, y0: 264, w: 320, h: 222 });
  let o = G.g + band(G, MS, '#2f7dd1', 24, 0.28) + blob(G, 4200, 2.1, 46, 24, -20, '#d9822b', 0.35) + blob(G, 8000, 4.9, 118, 17, 0, '#c0392b', 0.28) + blob(G, 14000, -2.4, 56, 15, 24, '#6b6150', 0.3);
  let n = 7;
  const rnd = () => (n = (n * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) { const k = Math.floor(rnd() * (MS.length - 1)), u = rnd(), a = MS[k], b = MS[k + 1], t = a[0] * (b[0] / a[0]) ** u, l = a[1] + (b[1] - a[1]) * u + (rnd() - 0.5) * 0.5; o += circ(G.X(t), G.Y(l), 2, starColor(t), `stroke="${C.ink}" stroke-width=".5"`); }
  for (const [t, l, m, dt, dl] of [[4200, 2.1, 12, 0.14, 0.8], [8000, 4.9, 8, 0.6, 0.35], [14000, -2.4, 10, 0.3, 0.7]]) for (let i = 0; i < m; i++) { const u = rnd() - 0.5, v = rnd() - 0.5, T0 = t * 10 ** (u * dt); o += circ(G.X(T0), G.Y(l + v * dl + (t === 14000 ? u * 1.2 : 0)), 2.2, starColor(T0), `stroke="${C.ink}" stroke-width=".5"`); }
  const tg = (t, l, s, c) => T(G.X(t), G.Y(l), s, { size: 13.5, fill: c, hw: 4 });
  o += tg(24000, 4.85, '초거성', '#8e2b20') + tg(4200, 3.3, '거성', '#9a5a10') + tg(17000, 0.6, '주계열', '#205FA6') + tg(8500, -3.3, '백색 왜성', C.ink);
  o += A(G.X(5780) + 36, G.Y(0) - 16, G.X(5780) + 5, G.Y(0) - 2, { w: 1.2, head: 7 }) + TS(G.X(5780) + 38, G.Y(0) - 16, '태양', { size: 12.5 });
  return svg(G.W, G.H, o);
};
const c3Nebula = () => svg(300, 304, shot('nebula', 0, 0, 300));
const c3PreMS = () => {
  const G = hr({ x0: 56, y0: 250, w: 320, h: 208, Lmin: -3, Lmax: 5, yt: [-2, 0, 2, 4], spectral: false, temps: [30000, 10000, 6000, 3000], Tmax: 40000 });
  let o = G.g + band(G, MS, '#2f7dd1', 9, 0.4);
  o += track(G, [[4200, 4.3], [9000, 4.5], [27000, 4.2]], RED) + track(G, [[3900, 2.6], [4700, 2.4], [7000, 2.3], [10500, 1.9]], ORANGE) + track(G, [[4100, 1.0], [4500, 0.2], [5000, -0.05], [5780, 0.02]], GRN) + track(G, [[3300, 0.2], [3400, -0.8], [3500, -1.55]], PURPLE);
  o += TE(G.X(4200) - 4, G.Y(4.3) - 8, '15 M☉', { fill: '#B9352E' }) + TE(G.X(3900) - 2, G.Y(2.6) - 7, '3 M☉', { fill: '#9a5a10' }) + TE(G.X(4100) - 2, G.Y(1.0) - 7, '1 M☉', { fill: GRN }) + TS(G.X(3300) - 6, G.Y(0.2) - 8, '0.5 M☉', { fill: PURPLE });
  o += T(G.X(13000), G.Y(1.05), '영년 주계열', { size: 12.5, fill: '#205FA6' });
  return svg(G.W, G.H, o);
};
const c3Balance = () => {
  const cx = 110, cy = 108;
  const id = uid('b');
  let o = `<radialGradient id="${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#ffc94a"/><stop offset="1" stop-color="#ee8a22"/></radialGradient>` + circ(cx, cy, 70, `url(#${id})`);
  for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6, c = Math.cos(a), s = Math.sin(a); o += A(cx + c * 104, cy + s * 104, cx + c * 66, cy + s * 66, { c: BLUE, w: 3.4, head: 11 }) + A(cx + c * 30, cy + s * 30, cx + c * 64, cy + s * 64, { c: RED, w: 3.4, head: 11 }); }
  o += TS(4, 232, '파랑: 중력', { size: 14, fill: '#205FA6' }) + TE(218, 232, '빨강: 압력', { size: 14, fill: '#B9352E' });
  return svg(222, 240, o);
};
const c3Inside = () => {
  const star = (cx, big) => {
    const cy = 100, R = big ? 80 : 66;
    let o = circ(cx, cy, R, big ? '#cfe0ff' : '#ffd98a', `stroke="${C.ink}" stroke-width="1.3"`);
    const conv = (r0, r1_, n) => { let s = ''; for (let i = 0; i < n; i++) { const a = i * 2 * PI / n + 0.3, m = (r0 + r1_) / 2, q = (r1_ - r0) / 2 * 0.72; const px = cx + m * Math.cos(a), py = cy + m * Math.sin(a); s += path(`M${r1(px - q)} ${r1(py)}a${r1(q)} ${r1(q)} 0 1 1 ${r1(q)} ${r1(q)}`, { c: '#9a4a10', w: 1.5 }) + A(px, py + q, px - 4, py + q - 1, { c: '#9a4a10', w: 1.2, head: 6 }); } return s; };
    const rad = (r0, r1_, n) => { let s = ''; for (let i = 0; i < n; i++) { const a = i * 2 * PI / n + 0.15, c = Math.cos(a), v = Math.sin(a); const pts = []; for (let k = 0; k <= 14; k++) { const r = r0 + (r1_ - r0) * k / 14, w = k < 13 ? 3 * Math.sin(k * PI / 2) : 0; pts.push([cx + c * r - v * w, cy + v * r + c * w]); } s += poly(pts, { c: '#8a3a10', w: 1.2 }) + A(pts[13][0], pts[13][1], cx + c * (r1_ + 4), cy + v * (r1_ + 4), { c: '#8a3a10', w: 1.2, head: 7 }); } return s; };
    if (big) o += circ(cx, cy, 32, '#ffb36a', `stroke="${C.ink}" stroke-width="1.2"`) + conv(2, 30, 3) + rad(36, R - 10, 8);
    else o += circ(cx, cy, 46, '#fff0b8', `stroke="${C.ink}" stroke-width="1"`) + circ(cx, cy, 18, '#ffb36a', `stroke="${C.ink}" stroke-width="1.2"`) + rad(20, 40, 8) + conv(48, 66, 11);
    return o;
  };
  let o = star(100, false) + star(320, true);
  o += L(100, 196, '태양 정도의 별', { size: 13.5 }) + L(320, 196, '질량이 큰 별', { size: 13.5 });
  o += TS(6, 214, '핵 – 복사층 – 대류층', { size: 12.5, fill: C.soft }) + TS(262, 214, '대류핵 – 복사층', { size: 12.5, fill: C.soft });
  return svg(420, 220, o);
};
const c3Cluster = () => {
  const one = (x, turnL, label, giants) => {
    const G = hr({ x0: x, y0: 210, w: 160, h: 164, temps: [10000, 3000], yt: x < 100 ? [-2, 0, 2, 4] : [], spectral: false, xname: '표면 온도(K)', yname: x < 100 ? '광도(태양=1)' : '' });
    let o = G.g;
    const pts = MS.filter(([, l]) => l <= turnL);
    const up = MS.find(([, l]) => l <= turnL);
    const k = MS.indexOf(up) - 1, a = MS[Math.max(0, k)], b = up, u = k < 0 ? 1 : (turnL - a[1]) / (b[1] - a[1]), tt = a[0] * (b[0] / a[0]) ** u;
    o += poly(MS.map(([t, l]) => [G.X(t), G.Y(l)]), { c: C.line, w: 1.2, dash: '4 3' });
    o += band(G, [[tt, turnL], ...pts], '#2f7dd1', 8, 0.85);
    o += giants.map(g => band(G, g, '#d9822b', 7, 0.85)).join('');
    o += circ(G.X(tt), G.Y(turnL), 4.5, '#fff', `stroke="${RED}" stroke-width="2.4"`) + A(G.X(tt) - 26, G.Y(turnL) - 24, G.X(tt) - 5, G.Y(turnL) - 5, { c: RED, w: 1.4, head: 7 }) + TE(G.X(tt) - 14, G.Y(turnL) - 30, '전환점', { size: 12, fill: '#B9352E' });
    return o + T(x + 80, 262, label, { size: 13 });
  };
  return svg(420, 270, one(50, 3.4, '젊은 성단', [[[9000, 3.9], [3600, 4.3]]]) + one(236, 0.45, '늙은 성단', [[[6000, 0.7], [5000, 0.9], [4300, 1.8], [3500, 3.0]]]));
};
const c3TrackS = () => {
  const G = hr({ x0: 56, y0: 260, w: 320, h: 218, Tmax: 200000, temps: [100000, 10000, 3000], spectral: false, Lmin: -4, Lmax: 5, yt: [-4, -2, 0, 2, 4] });
  let o = G.g + band(G, MS, '#2f7dd1', 9, 0.28);
  o += track(G, [[5780, 0], [5600, 0.35], [5000, 0.55], [4600, 1.3], [3800, 2.6], [3200, 3.4]], RED);
  o += track(G, [[3200, 3.4], [6000, 3.6], [20000, 3.65], [100000, 3.5]], ORANGE, { dash: '6 4' });
  o += track(G, [[100000, 3.5], [110000, 2.4], [80000, 0.4], [35000, -1.5], [15000, -2.8], [9000, -3.5]], PURPLE);
  o += circ(G.X(5780), G.Y(0), 5.5, '#ffcc33', `stroke="${C.ink}" stroke-width="1.2"`) + TS(G.X(5780) + 8, G.Y(0) + 14, '주계열', { size: 12.5 });
  o += TE(G.X(3200) - 2, G.Y(3.4) - 9, '적색 거성', { fill: '#B9352E' }) + T(G.X(20000), G.Y(3.65) + 19, '바깥층 방출(행성상 성운)', { size: 12, fill: '#9a5a10' }) + TS(G.X(30000), G.Y(-1.2), '백색 왜성', { fill: PURPLE });
  return svg(G.W, G.H, o);
};
const c3PN = () => svg(260, 262, shot('planetary', 0, 0, 260));
const c3Onion = () => {
  const cx = 116, cy = 116;
  const layers = [[110, '#ffe9a8', '수소'], [92, '#ffd27a', '헬륨'], [75, '#ffb765', '탄소'], [58, '#f4956a', '네온·산소'], [41, '#d9748a', '규소'], [24, '#8f8f9a', '철']];
  let o = '';
  for (const [r, c] of layers) o += circ(cx, cy, r, c, `stroke="${C.ink}" stroke-width="1"`);
  layers.forEach(([r, , n], i) => { const y = 22 + i * 36, rr = i === layers.length - 1 ? 0 : r - 9, a = -0.55 + i * 0.2; const px = cx + (rr) * Math.cos(a), py = cy + (rr) * Math.sin(a); o += lead(250, y, px, py, C.ink) + TS(254, y + 5, n, { size: 13.5 }); });
  return svg(340, 232, o);
};

// ── 04 은하
const c4Fork = () => {
  let o = '';
  const W = 66, put = (name, x, y, w = W) => shot(name, x - w / 2, y - w / 2, w, { rx: 7 });
  o += line(82, 118, 170, 118, { c: C.soft, w: 2.4 }) + path('M170 118L218 58H410', { c: C.soft, w: 2.4 }) + path('M170 118L218 178H410', { c: C.soft, w: 2.4 });
  o += put('galE0', 40, 118) + put('galE5', 118, 118) + L(40, 168, 'E0') + L(118, 168, 'E5');
  o += put('galSa', 258, 46) + put('galSc', 368, 46) + L(258, 96, 'Sa') + L(368, 96, 'Sc');
  o += put('galSBb', 312, 188) + L(312, 238, 'SBb');
  o += put('galIrr', 444, 118) + L(444, 168, 'Irr');
  o += L(82, 82, '타원 은하', { size: 13.5 }) + L(313, 6, '나선 은하', { size: 13.5 }) + L(400, 224, '막대 나선 은하', { size: 13.5 }) + L(444, 74, '불규칙', { size: 13.5 });
  return svg(482, 262, `<g transform="translate(0 14)">${o}</g>`);
};
const c4Types = () => {
  let o = '';
  [['galE0', '타원 은하(E)'], ['galSa', '나선 은하(S)'], ['galSBb', '막대 나선(SB)'], ['galIrr', '불규칙(Irr)']].forEach(([n, t], i) => { const x = 4 + i * 119; o += shot(n, x, 4, 113) + L(x + 56, 136, t); });
  return svg(480, 146, o);
};
const c4Views = () => {
  let o = shot('galSc', 6, 6, 190) + shot('galEdge', 224, 6, 190);
  o += LW(62, 24, '나선팔') + A(62, 30, 76, 62, { c: '#fff', w: 1.4, head: 7 }) + LW(150, 176, '팽대부') + A(132, 164, 108, 114, { c: '#fff', w: 1.4, head: 7 });
  o += LW(270, 52, '팽대부') + A(280, 58, 310, 92, { c: '#fff', w: 1.4, head: 7 }) + LW(374, 150, '티끌 띠') + A(368, 136, 346, 103, { c: '#fff', w: 1.4, head: 7 });
  o += L(101, 214, '위에서 본 모습', { size: 13.5 }) + L(319, 214, '옆에서 본 모습', { size: 13.5 });
  return svg(420, 222, o);
};
const c4Active = () => {
  let o = '';
  [['radioMix', '전파 은하'], ['quasar', '퀘이사'], ['seyfert', '세이퍼트은하']].forEach(([n, t], i) => { const x = 4 + i * 152; o += shot(n, x, 4, 144) + L(x + 72, 168, t, { size: 13.5 }); });
  return svg(460, 178, o);
};
const c4Radio = () => {
  let o = shot('radioOptical', 6, 6, 190) + shot('radioMix', 224, 6, 190);
  o += L(101, 214, '가시광선', { size: 13.5 }) + L(319, 214, '가시광선 + 전파', { size: 13.5 });
  o += LW(268, 50, '로브') + A(264, 56, 260, 118, { c: '#fff', w: 1.4, head: 7 }) + LW(362, 148, '제트') + A(356, 134, 342, 82, { c: '#fff', w: 1.4, head: 7 });
  return svg(420, 222, o);
};
// 스펙트럼 곡선
export const specCurve = (G, type, c, a = 400, b = 700) => {
  const gs = (x, m, s, h) => h * Math.exp(-(((x - m) / s) ** 2));
  const f = x => {
    const cont = 52 + 9 * Math.sin((x - 380) / 90);
    if (type === 'abs') return cont - gs(x, 434, 3, 20) - gs(x, 486, 3, 23) - gs(x, 517, 3.5, 17) - gs(x, 589, 3, 19) - gs(x, 656, 3.5, 22) + 1.3 * Math.sin(x * 0.9) * Math.sin(x * 0.37);
    return cont - 12 + gs(x, 434, 9, 14) + gs(x, 486, 11, 30) + gs(x, 501, 4, 34) + gs(x, 656, 15, 58) + 1.3 * Math.sin(x * 0.9) * Math.sin(x * 0.37);
  };
  return curve(G, f, a, b, c, { n: 600, w: 1.8 });
};
const c4Spec = () => {
  const one = (x, type, c, title) => {
    const G = graph({ x0: x, y0: 150, w: 168, h: 112, xlo: 400, xm: 700, ym: 110, xticks: [400, 500, 600, 700], yticks: [], grid: false, xname: '파장(nm)' });
    return G.g + specCurve(G, type, c) + T(x + 84, 22, title, { size: 13.5 });
  };
  return svg(450, 192, one(20, 'abs', C.ink, '보통 은하: 흡수선') + one(242, 'emi', RED, '세이퍼트은하: 방출선'));
};

// ── 05 우주의 팽창
const c5Shift = () => {
  let o = '';
  const lines = [[393.4, 3], [396.8, 3], [486, 2.5], [517, 2.5], [589, 3]];
  const rows = [['정지 상태', 0], ['가까운 은하', 0.03], ['먼 은하', 0.09]];
  rows.forEach(([n, z], i) => {
    const y = 12 + i * 46;
    o += TE(96, y + 20, n, { size: 12.5 }) + spectrum(104, y, 340, 30, lines.map(([l, w]) => [l * (1 + z), w * 1.3]));
    if (z) { const X = nm => 104 + (nm - 380) / 340 * 340; o += A(X(589), y - 8, X(589 * (1 + z)), y - 8, { c: RED, w: 2, head: 7 }); }
  });
  o += TS(104, 160, '짧은 파장', { size: 12, fill: C.soft }) + TE(444, 160, '긴 파장 →', { size: 12, fill: C.soft });
  return svg(452, 166, o);
};
const c5Hubble = () => {
  const G = graph({ x0: 62, y0: 196, w: 320, h: 160, xm: 400, ym: 30000, xticks: [0, 100, 200, 300, 400], yticks: [0, 10000, 20000, 30000], xname: '거리(Mpc)', yname: '후퇴 속도(km/s)' });
  let o = G.g;
  const pts = [[22, 1900], [48, 2900], [75, 5900], [98, 6300], [130, 9800], [152, 9900], [185, 13700], [214, 14200], [238, 17800], [262, 17300], [290, 21500], [318, 21400], [345, 25300], [372, 25200]];
  o += line(G.X(0), G.Y(0), G.X(400), G.Y(28000), { c: RED, w: 2.4 });
  for (const [d, v] of pts) o += circ(G.X(d), G.Y(v), 4, BLUE, 'stroke="#fff" stroke-width="1"');
  o += T(G.X(190), G.Y(22500), '기울기 = H₀ ≒ 70', { size: 13, fill: '#B9352E' });
  return svg(420, 242, o);
};
const c5Expand = () => {
  let o = '';
  const g = (x0, y0, d, label) => {
    let s = rect(x0 - 10, y0 - 10, d * 3 + 30, d * 2 + 20, '#0b1020', 'rx="8"');
    for (let i = 0; i <= 3; i++) s += line(x0 + i * d, y0, x0 + i * d, y0 + 2 * d, { c: '#4c5a86', w: 1 });
    for (let j = 0; j <= 2; j++) s += line(x0, y0 + j * d, x0 + 3 * d, y0 + j * d, { c: '#4c5a86', w: 1 });
    const gal = (i, j, c, n) => circ(x0 + i * d, y0 + j * d, 5.5, c) + T(x0 + i * d + 10, y0 + j * d - 7, n, { size: 13, fill: '#fff', halo: '' });
    s += gal(0, 1, '#ffd27a', 'A') + gal(1, 1, '#8fd0ff', 'B') + gal(3, 1, '#ff9a8a', 'C') + gal(2, 0, '#d9d9e6', '') + gal(1, 2, '#d9d9e6', '');
    return s + T(x0 + d * 1.5, y0 + 2 * d + 32, label, { size: 13 });
  };
  o += g(18, 46, 34, '처음') + g(188, 20, 60, '얼마 뒤');
  o += A(146, 80, 172, 80, { c: C.ink, w: 3, head: 11 });
  o += TS(8, 200, 'A에서 B까지 1칸 → 2칸, C까지 3칸 → 6칸: 먼 C가 더 빨리 멀어진다', { size: 12.5, fill: C.soft });
  return svg(396, 208, o);
};
export const cmbPlot = ({ x0 = 52, y0 = 190, w = 320, h = 150, yname = '복사 세기', peak = true } = {}) => {
  const G = graph({ x0, y0, w, h, xm: 6, ym: 1.15, xticks: [0, 1, 2, 3, 4, 5, 6], yticks: [], grid: false, xname: '파장(mm)', yname });
  const Tc = 2.725, lm = 2.898 / Tc, m = planck(lm * 1e6, Tc);
  let o = G.g + curve(G, x => x < 0.12 ? 0 : planck(x * 1e6, Tc) / m, 0.12, 6, PURPLE, { n: 240 });
  if (peak) o += line(G.X(lm), y0, G.X(lm), G.Y(1), { c: RED, w: 1.2, dash: '4 3' });
  return { o, G, lm };
};
const c5CMB = () => {
  const { o, G, lm } = cmbPlot();
  return svg(420, 232, o + TS(G.X(lm) + 8, G.Y(1.02), '약 1.06 mm에서 가장 세다', { size: 12.5, fill: '#B9352E' }) + T(G.X(3.6), G.Y(0.55), '2.7 K 흑체 복사', { size: 13, fill: PURPLE }));
};
export const inflateCurve = ({ mark = '급팽창', x0 = 44, y0 = 200, w = 340, h = 164 } = {}) => {
  const G = graph({ x0, y0, w, h, xm: 10, ym: 10, xticks: [], yticks: [], grid: false, xname: '시간', yname: '우주의 크기' });
  const pts = [[0, 0.3], [0.6, 0.9], [1.2, 1.3], [1.8, 1.55], [2.0, 1.65], [2.15, 2.4], [2.3, 4.4], [2.45, 5.5], [2.7, 5.9], [4, 6.6], [6, 7.4], [8, 8.4], [10, 9.7]];
  let o = rect(G.X(1.9), y0 - h, G.X(2.55) - G.X(1.9), h, '#ffe2b8', 'opacity=".7"') + G.g + poly(pts.map(([a, b]) => [G.X(a), G.Y(b)]), { c: RED, w: 2.8 });
  if (mark) o += T(G.X(2.22), y0 - h - 4, mark, { size: 13, fill: '#a85f10' });
  return { o, G };
};
const c5Inflate = () => {
  const { o, G } = inflateCurve();
  return svg(420, 240, o + T(G.X(6), G.Y(8.6), '그 뒤의 팽창', { size: 12.5 }) + lead(G.X(3.3), 172, G.X(2.4), 182) + TS(G.X(3.4), 176, '아주 짧은 시간 동안', { size: 12.5 }));
};
const c5SN = () => {
  const G = graph({ x0: 52, y0: 196, w: 320, h: 160, xm: 1.0, ym: 10, xticks: [0, 0.25, 0.5, 0.75, 1.0], yticks: [], grid: false, xname: '적색 편이', yname: '겉보기 등급(위로 갈수록 어두움)' });
  const base = z => 0.9 + 3.0 * Math.log10(1 + 30 * z) * 1.35, obs = z => base(z) + 1.35 * z * (1.35 - z);
  let o = G.g + curve(G, obs, 0.02, 1, RED) + curve(G, base, 0.02, 1, C.soft, { dash: '7 4' });
  for (const [z, d] of [[0.06, 0.1], [0.14, -0.15], [0.24, 0.12], [0.36, -0.1], [0.46, 0.16], [0.55, -0.12], [0.66, 0.1], [0.8, -0.14], [0.9, 0.08]]) o += circ(G.X(z), G.Y(obs(z) + d), 4, RED, 'stroke="#fff" stroke-width="1"');
  o += TE(G.X(0.55), G.Y(obs(0.55)) - 8, '관측값', { fill: '#B9352E' }) + TS(G.X(0.6), G.Y(base(0.6)) + 20, '감속 팽창의 예측', { fill: C.soft });
  return svg(420, 232, o);
};
const c5Pie = () => {
  const cx = 82, cy = 82, r = 76;
  const sector = (a0, a1, c) => { const p = a => [cx + r * Math.sin(a), cy - r * Math.cos(a)], [x0, y0] = p(a0), [x1, y1] = p(a1); return path(`M${cx} ${cy}L${r1(x0)} ${r1(y0)}A${r} ${r} 0 ${a1 - a0 > PI ? 1 : 0} 1 ${r1(x1)} ${r1(y1)}z`, { fill: c, c: '#fff', w: 2 }); };
  const u = 2 * PI / 100;
  let o = sector(0, 68 * u, '#5b4b8a') + sector(68 * u, 95 * u, '#3f7fb5') + sector(95 * u, 100 * u, '#e0a13a');
  [['#5b4b8a', '암흑 에너지 약 68%'], ['#3f7fb5', '암흑 물질 약 27%'], ['#e0a13a', '보통 물질 약 5%']].forEach(([c, t], i) => { o += rect(176, 40 + i * 34, 15, 15, c, 'rx="3"') + TS(197, 53 + i * 34, t, { size: 13.5 }); });
  return svg(348, 166, o);
};
const c5Visible = () => {
  const cx = 130, cy = 130;
  let o = night(4, 4, 352, 252, { n: 130, seed: 11 });
  o += circ(cx, cy, 100, 'rgba(120,160,230,.14)', 'stroke="#9fc0ff" stroke-width="1.6" stroke-dasharray="6 4"');
  o += circ(cx, cy, 6, '#ffd27a') + LW(cx, cy + 22, '우리은하');
  o += A(cx + 6, cy - 6, cx + 70, cy - 70, { c: '#ffd27a', w: 2, head: 9 }) + LW(cx + 52, cy - 22, '약 465억 광년', { fill: '#ffd27a' });
  o += LW(cx, cy - 76, '관측 가능한 우주', { size: 13.5 }) + LW(296, 210, '이 너머는 아직', {}) + LW(296, 227, '관측할 수 없다', {});
  return svg(360, 260, o);
};

// ── 융합: 늘어나는 공간과 빛의 파장
const st1Wave = () => {
  let o = '';
  const wave = (y, x0, x1, lam, c) => { const pts = []; for (let x = x0; x <= x1; x += 1.5) pts.push([x, y + 15 * Math.sin((x - x0) / lam * 2 * PI)]); return poly(pts, { c, w: 2.6 }); };
  o += shot('galSBb', 4, 24, 62) + wave(56, 74, 394, 26, '#6a4fd0') + TS(76, 28, '먼 은하에서 떠날 때: 자외선', { size: 12.5 });
  o += shot('galSBb', 4, 122, 62) + wave(154, 74, 394, 80, '#c0392b') + TS(76, 126, '우리에게 올 때: 적외선(파장이 길어짐)', { size: 12.5 });
  o += A(232, 82, 232, 108, { c: C.ink, w: 3, head: 11 }) + TS(244, 99, '공간이 늘어남', { size: 12.5 });
  o += circ(420, 105, 14, '#e0a13a', `stroke="${C.ink}" stroke-width="1.2"`) + path('M420 91a14 14 0 0 1 0 28', { c: C.ink, w: 1.2 }) + T(420, 138, '관측', { size: 12.5 });
  return svg(448, 186, o);
};

// ── 개념 지도
function cmap({ blank = false, answer = false } = {}) {
  const cols = [
    ['식 현상과 행성', '#3f7fb5', ['삭·망과 그림자', ['식은 ', '교점', ' ㉠', ' 부근'], '역행: 충·내합']],
    ['별빛 분석', '#c9772a', ['분광형 O~M', ['흡수선 차이는', '표면 온도', ' ㉡'], '빈·슈테판 법칙']],
    ['별의 진화', '#b9484a', ['H-R도의 집단', ['수명·마지막은', '질량', ' ㉢', '이 결정'], '원소를 되돌림']],
    ['은하와 우주', '#6a4c9c', ['허블 분류·특이 은하', 'v = H₀r, 가속 팽창', ['빅뱅의 증거', '우주 배경 복사', ' ㉣']]],
  ];
  let o = box(150, 6, 180, 30, { fill: '#2f5d4a', c: '#2f5d4a', rx: 15 }) + T(240, 26, '별과 우주를 읽는 법', { size: 13.5, fill: '#fff', halo: '' });
  cols.forEach(([head, c, items], i) => {
    const x = 2 + i * 120, cx = x + 58;
    o += path(`M240 36C240 52 ${cx} 46 ${cx} 62`, { c: C.line, w: 1.6 });
    o += box(x + 2, 62, 112, 28, { fill: c, c, rx: 7 }) + T(cx, 81, head, { size: 12.5, fill: '#fff', halo: '' });
    let y = 98;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark, post = ''] = it, h = 62;
        o += box(x + 4, y, 108, h, { fill: '#fff', c, sw: 1.4, rx: 7 });
        o += T(cx, y + 17, pre, { size: 12, w: 600, halo: '' });
        if (blank) o += box(x + 14, y + 24, 88, 20, { fill: '#fdf6e2', c: '#a58a3a', sw: 1, rx: 4 }) + T(x + 24, y + 38.5, mark.trim(), { size: 12, halo: '' }) + (answer ? T(cx + 8, y + 38.5, word, { size: word.length > 6 ? 11.5 : 12, fill: '#B9352E', halo: '' }) : '');
        else o += T(cx, y + 38.5, word, { size: 12.5, fill: c, halo: '' });
        if (post.trim()) o += T(cx, y + 56, post.trim(), { size: 12, w: 600, halo: '' });
        y += h + 8;
      } else {
        o += box(x + 4, y, 108, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 21.5, it, { size: it.length > 11 ? 11.2 : 12, w: 600, halo: '' });
        y += 42;
      }
    }
  });
  return svg(484, 252, o);
}

export const FIGC = { c1Solar, c1Types, c1Path, c1Lunar, c1Moons, c1Nodes, c1Config, c1Retro, c1Venus, c2Spectra, c2Strength, c2Planck, c2Radius, c2Class,
  c3HR, c3Nebula, c3PreMS, c3Balance, c3Inside, c3Cluster, c3TrackS, c3PN, c3Onion, c4Fork, c4Types, c4Views, c4Active, c4Radio, c4Spec,
  c5Shift, c5Hubble, c5Expand, c5CMB, c5Inflate, c5SN, c5Pie, c5Visible, st1Wave, map: cmap };
