// h2-u01 문항·탐구 쪽 그림. 답이 드러나는 글은 넣지 않는다.
import { C, svg, put, L, LS, LE, N, line, path, rect, dot, circ, tri, arw, curve, lead, chip, img, cover, atom, elec, tank, graph, smooth, bell } from './h2-u01.figkit.js';

const G = '#2f6b4a', RED = '#c8352c', BLUE = '#1f5f9e';
const card = (x, y, w, h, fill = '#fbf7ec') => rect(x, y, w, h, fill, { stroke: C.line, sw: 1, rx: 5 });
const tag = (x, y, t, o = {}) => chip(x, y, t, { size: 12, ...o });
const lab = (x, y, t, o = {}) => L(x, y, t, { size: 12, w: 800, ...o });
// 그림 여러 장을 나란히: [이름, 아래 글]
const row = (w, h, list, { cap = 18, gap = 6, pad = 3, frameIt = true } = {}) => {
  const cw = (w - gap * (list.length - 1)) / list.length;
  let s = '';
  list.forEach(([name, t], i) => {
    const x = i * (cw + gap);
    if (frameIt) s += card(x + 0.5, 0.5, cw - 1, h - 1);
    s += img(name, x + pad, pad, cw - pad * 2, h - cap - pad * 2).g;
    if (t) s += lab(x + cw / 2, h - 6, t);
  });
  return svg(w, h, s);
};

// ── 1차시
// 가설 카드(증거는 표로 따로 준다)
const i1Cards = () => {
  let s = '';
  [['ev-meteor', '소행성 충돌'], ['ev-volcano', '거대한 화산 활동'], ['ev-glacier', '급격한 기후 변화']].forEach(([n, t], i) => {
    const y = 2 + i * 56;
    s += card(2, y, 236, 52) + img(n, 8, y + 3, 80, 46).g + lab(96, y + 24, `가설 ${i + 1}`, { anchor: 'start', fill: C.soft, size: 11.5 }) + LS(96, y + 41, t, { size: 13, w: 800 });
  });
  return svg(240, 170, s);
};
const slabBox = (x, y, w, h, key, shots) => {
  let s = card(x, y, w, h) + lab(x + w / 2, y + 17, key, { size: 13 });
  const n = shots.length, iw = (w - 8) / n;
  shots.forEach((name, i) => { s += img(name, x + 4 + i * iw, y + 24, iw - 3, h - 30).g; });
  return s;
};
const t1Strata = () => svg(420, 120,
  slabBox(2, 2, 164, 116, '(가)', ['fos-trilo', 'fos-coral']) + slabBox(170, 2, 84, 116, '(나)', ['fos-fern']) + slabBox(258, 2, 160, 116, '(다)', ['fos-numm', 'fos-mammoth']));
const rangeAxis = (X, y, ticks) => arw(X(ticks[0][0]) - 6, y, X(0) + 14, y, { w: 1.3, head: 6, half: 3 }) + ticks.map(([v, t]) => line(X(v), y - 3, X(v), y + 3) + L(X(v), y + 17, t, N)).join('');
const bars = (X, list, y0, step, h = 16) => list.map(([k, a, b, col], i) => rect(X(a), y0 + i * step, X(b) - X(a), h, col, { stroke: C.ink, sw: 0.9, rx: 3 }) + lab((X(a) + X(b)) / 2, y0 + i * step + h - 3.5, k)).join('');
const t2Range = () => {
  const X = v => 30 + (6 - v) / 6 * 350;
  const list = [['A', 5, 3, '#f1c66a'], ['B', 3.5, 2, '#9fc48a'], ['C', 2.5, 1, '#9fc0e6']];
  let s = '';
  for (const v of [5, 4, 3.5, 3, 2.5, 2, 1]) s += line(X(v), 8, X(v), 128, { c: '#d8ceb4', w: 0.8, dash: '3 3' });
  s += bars(X, list, 16, 36, 20);
  s += rangeAxis(X, 130, [[5, '5억'], [4, '4억'], [3, '3억'], [2, '2억'], [1, '1억'], [0, '현재']]) + L(X(3.5), 164, '3.5억', N) + line(X(3.5), 127, X(3.5), 153, { c: C.soft, w: 0.8 }) + L(X(2.5), 164, '2.5억', N) + line(X(2.5), 127, X(2.5), 153, { c: C.soft, w: 0.8 });
  s += LS(384, 164, '(년 전)', N);
  return svg(420, 170, s);
};
// 과의 수 곡선(모식). marks: [시각(백만 년 전), 곡선 값, 기호]
const family = (w, h, pts, marks, { years = false, eras = false } = {}) => {
  const l = 26, r = 10, t = eras ? 20 : 8, b = years ? 30 : 18;
  const X = m => l + (540 - m) / 540 * (w - l - r), Y = n => h - b - n / 900 * (h - t - b);
  let s = '';
  if (eras) [[540, eras[0], '고생대', '#e4f0dc'], [eras[0], eras[1], '중생대', '#fbeccb'], [eras[1], 0, '신생대', '#f8ded7']].forEach(([a, c, n, f]) => { s += rect(X(a), t - 3, X(c) - X(a), h - b - t + 3, f) + L((X(a) + X(c)) / 2, 12, n, N); });
  s += arw(l, Y(0), w - 1, Y(0), { w: 1.2, head: 6, half: 3 }) + arw(l, Y(0), l, t - 6, { w: 1.2, head: 6, half: 3 });
  s += `<text x="12" y="${(Y(0) + t) / 2}" transform="rotate(-90 12 ${(Y(0) + t) / 2})" text-anchor="middle" font-size="11.5" font-weight="600" fill="${C.ink}">과의 수</text>`;
  s += smooth(pts.map(([m, n]) => [X(m), Y(n)]), { c: BLUE, w: 2.4 });
  for (const [m, n, k] of marks) s += line(X(m), Y(n) + 3, X(m), Y(0), { c: RED, dash: '3 3', w: 1 }) + circ(X(m), Y(n) + 13, 7.5, '#fff', { stroke: 'none', sw: 0 }) + lab(X(m), Y(n) + 17.5, k, { size: 12.5, fill: RED });
  if (years) for (const [m, k] of [[540, '5억 4천만'], [251, '2억 5천만'], [66, '6600만']]) s += line(X(m), Y(0), X(m), Y(0) + 4) + L(Math.max(l + 22, X(m)), Y(0) + 15, k, N);
  s += LE(w - 2, h - 4, years ? '(년 전)' : '시간 →', N);
  return svg(w, h, s);
};
const t3Family = () => family(420, 170, [[540, 90], [500, 210], [465, 440], [447, 455], [434, 300], [405, 420], [385, 440], [370, 310], [350, 350], [300, 440], [262, 450], [250, 140], [235, 220], [212, 330], [200, 220], [180, 340], [130, 480], [72, 660], [62, 500], [40, 660], [0, 830]],
  [[434, 300, '㉠'], [370, 310, '㉡'], [250, 140, '㉢'], [200, 220, '㉣'], [62, 500, '㉤']]);
const d2Family = () => family(346, 157, [[540, 70], [505, 230], [460, 420], [446, 430], [436, 320], [410, 390], [388, 420], [371, 320], [345, 360], [305, 420], [260, 430], [249, 180], [228, 260], [208, 320], [199, 250], [170, 380], [120, 500], [70, 640], [64, 520], [30, 700], [0, 850]],
  [[436, 320, '㉠'], [371, 320, '㉡'], [249, 180, '㉢'], [199, 250, '㉣'], [64, 520, '㉤']]);
const x1Family = () => family(346, 134, [[540, 120], [480, 360], [455, 420], [440, 300], [415, 390], [385, 430], [370, 300], [340, 370], [280, 460], [262, 470], [250, 180], [232, 300], [212, 420], [200, 330], [160, 520], [110, 640], [70, 760], [64, 600], [35, 740], [0, 860]],
  [[440, 300, '㉠'], [370, 300, '㉡'], [250, 180, '㉢'], [200, 330, '㉣'], [64, 600, '㉤']], { years: true });
const e3Family = () => family(346, 124, [[540, 100], [490, 300], [462, 430], [444, 330], [405, 450], [375, 340], [340, 400], [285, 470], [262, 480], [251, 120], [225, 260], [210, 320], [200, 260], [150, 470], [105, 560], [70, 660], [66, 470], [40, 620], [0, 800]],
  [[444, 330, '㉠'], [375, 340, '㉡'], [251, 120, '㉢'], [200, 260, '㉣'], [66, 470, '㉤']], { eras: [251, 66] });

const d1Cond = () => svg(324, 112, card(1, 1, 322, 110) + img('bury', 8, 6, 170, 100).g
  + LS(188, 36, '죽은 생물이 퇴적물에', { size: 12 }) + LS(188, 54, '묻혀 화석이 된 모습', { size: 12 }) + lead(put.fit('bury', 8, 6, 170, 100).at('fossil')[0] + 30, put.fit('bury', 8, 6, 170, 100).at('fossil')[1], 184, 72) + LS(188, 76, '화석', { size: 12, w: 800 }));
const d1Four = () => row(346, 112, [['fos-trilo', '㉠'], ['fos-ammo', '㉡'], ['fos-coral', '㉢'], ['fos-numm', '㉣']], { gap: 4 });
const d1Twin = () => {
  const p = img('twin', 4, 4, 316, 92), a = p.at('fossilL'), b = p.at('fossilR');
  let s = card(1, 1, 322, 110) + p.g;
  s += L(a[0], 106, '지역 P', { size: 12, w: 800 }) + L(b[0], 106, '지역 Q', { size: 12, w: 800 });
  s += chip(162, 58, '멀리 떨어짐', { size: 11.5 }) + arw(122, 74, 92, 74, { w: 1.3, head: 6 }) + arw(202, 74, 232, 74, { w: 1.3, head: 6 });
  return svg(324, 112, s);
};
const d2Scenes = () => {
  let s = '';
  ['era-meso', 'era-pre', 'era-ceno', 'era-paleo'].forEach((n, i) => { const x = i * 90.5; s += cover(n, x, 0, 87, 90, 0.5, 0.65).g + rect(x, 0, 87, 90, 'none', { stroke: C.line, sw: 1 }) + lab(x + 43.5, 106, ['(가)', '(나)', '(다)', '(라)'][i], { size: 13 }); });
  return svg(360, 112, s);
};
const d2Ozone = () => {
  const cx = 126, cy = 232;
  const arc = (r, col, w, a0 = -58, a1 = 58) => { const p = a => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${w}"/>`; };
  let s = arc(150, '#d9c79b', 16, -50, 2) + arc(150, '#7fbbe0', 16, 2, 50) + arc(182, '#b7d9f2', 10, -46, 46);
  s += LS(196, 70, '오존층', { size: 12, w: 800 }) + lead(cx + 182 * Math.sin(0.33), cy - 182 * Math.cos(0.33), 200, 74);
  for (const x of [44, 78, 112]) s += arw(x - 14, 4, x + 2, 44, { c: '#7a3fb0', w: 2, head: 8, half: 4 });
  s += LS(122, 18, '자외선', { size: 12, w: 800, fill: '#7a3fb0' });
  s += L(70, 104, '육지', N) + L(176, 104, '바다', N);
  return svg(252, 112, s);
};
const d2Clock = () => {
  const cx = 80, cy = 80, R = 50;
  const ang = v => (46 - v) / 46 * 360, pt = (deg, r) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)];
  const sector = (a0, a1, fill) => { const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R); return `<path d="M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${fill}" stroke="${C.ink}" stroke-width=".8"/>`; };
  const F = ['#d9cfb8', '#5f9e57', '#f1b63c', '#d9534a'];
  let s = sector(0, ang(5.4), F[0]) + sector(ang(5.4), ang(2.5), F[1]) + sector(ang(2.5), ang(0.66), F[2]) + sector(ang(0.66), 360, F[3]);
  for (let h = 0; h < 24; h += 3) { const d = h * 15, [x0, y0] = pt(d, R), [x1, y1] = pt(d, R + 4), [tx, ty] = pt(d, R + 13); s += line(x0, y0, x1, y1, { w: 1 }) + L(tx, ty + 4, `${h}시`, N); }
  ['선캄브리아', '고생대', '중생대', '신생대'].forEach((t, i) => { const y = 44 + i * 22; s += rect(160, y, 9, 10, F[i], { stroke: C.ink, sw: 0.8 }) + LS(172, y + 9, t, { size: 11.5, w: 700 }); });
  return svg(230, 157, s);
};
const d2Cause = () => {
  let s = '';
  const cell = (x, y, name) => card(x, y, 105, 74) + img(name, x + 4, y + 4, 97, 66).g;
  s += cell(2, 2, 'ev-volcano') + cell(110, 2, 'strata') + cell(218, 2, 'ev-meteor') + cell(56, 81, 'ev-glacier') + cell(164, 81, 'ev-sea');
  return svg(324, 157, s);
};
const d3Layers = () => {
  const p = img('strata-fos', 14, 6, 220, 182), a = p.at('a'), b = p.at('b'), c = ['c1', 'c2', 'c3'].map(k => p.at(k));
  let s = p.g;
  const mark = (pt, k, x, y) => line(pt[0], pt[1], x - 9, y - 4, { w: 0.9 }) + dot(pt[0], pt[1], 2) + circ(x, y - 4, 9, '#fff', { sw: 1 }) + L(x, y, k, { size: 12.5, w: 800 });
  s += mark(a, 'A', 254, a[1] + 4) + mark(b, 'B', 254, b[1] + 4);
  for (const q of c) s += line(q[0], q[1], 14, q[1] - 6, { w: 0.9 }) + dot(q[0], q[1], 2);
  s += line(14, c[2][1] - 6, 14, c[0][1] - 6, { w: 0.9 }) + circ(14, (c[0][1] + c[2][1]) / 2 - 6, 9, '#fff', { sw: 1 }) + L(14, (c[0][1] + c[2][1]) / 2 - 2, 'C', { size: 12.5, w: 800 });
  return svg(274, 194, s);
};
const d3Coal = () => {
  const p = img('strata-coal', 4, 8, 196, 178), a = p.at('coalR');
  return svg(252, 193, p.g + lead(a[0] - 8, a[1], 206, a[1]) + LS(208, a[1] + 4, '석탄층', { size: 12.5, w: 800 }));
};
const x1Column = () => {
  const p = img('column-3', 10, 2, 170, 192);
  const ys = [p.at('a')[1], p.at('b')[1], p.at('c')[1]], x = p.at('c')[0];
  let s = p.g;
  ['A층', 'B층', 'C층'].forEach((t, i) => { const y = ys[i]; s += line(x + 62, y, 196, y, { w: 0.9 }) + dot(x + 62, y, 1.8) + LS(199, y + 4, t, { size: 12.5, w: 800 }); });
  return svg(230, 196, s);
};
const x1Bars = () => {
  const data = [['(가)', 40.6, '#d9cfb8'], ['(나)', 2.9, '#9fc48a'], ['(다)', 1.84, '#f1c66a'], ['(라)', 0.66, '#e98f7a']];
  const g = graph({ w: 288, h: 233, l: 40, r: 10, t: 26, b: 24, x0: 0, x1: 4, y0: 0, y1: 42, ys: 5, yname: '길이(억 년)', nums: true });
  const { X, Y } = g;
  let s = g.g;
  data.forEach(([k, v, col], i) => { s += rect(X(i + 0.18), Y(v), X(0.64) - X(0), Y(0) - Y(v), col, { stroke: C.ink, sw: 1 }) + lab(X(i + 0.5), Y(0) + 16, k); });
  return svg(288, 233, s);
};
const x1Oxygen = () => {
  const g = graph({ w: 302, h: 124, l: 24, r: 14, t: 18, b: 20, x0: 0, x1: 10, y0: 0, y1: 10, yname: '산소 비율', nums: false });
  const { X, Y } = g;
  let s = g.g + smooth([[0, 0.2], [2, 0.3], [3.4, 1.6], [5, 2.2], [6.4, 3.4], [7.6, 6.6], [8.4, 7.6], [9.2, 7.2], [10, 7.4]].map(([a, b]) => [X(a), Y(b)]), { c: BLUE });
  s += line(X(7), Y(0), X(7), Y(5), { c: RED, dash: '4 3' }) + dot(X(7), Y(5), 3, RED) + lab(X(7) - 9, Y(5) - 2, '㉮', { fill: RED, size: 13 });
  s += LE(300, 119, '시간 →', N) + LS(X(0), Y(0) + 15, '과거', N);
  return svg(302, 124, s);
};
const x1Peak = () => {
  const p = img('peak-coral', 2, 2, 190, 150), c = p.at('coral');
  return svg(252, 155, p.g + lead(c[0], c[1], 196, c[1] + 6) + LS(198, c[1] + 10, '산호 화석', { size: 12, w: 800 }) + LS(186, 24, '높은 산의', { size: 12 }) + LS(186, 41, '지층', { size: 12 }));
};
const x1Radiate = () => {
  let s = cover('era-meso', 0, 18, 140, 128, 0.62, 0.6).g + cover('era-ceno', 162, 18, 140, 128, 0.5, 0.6).g;
  s += line(151, 12, 151, 150, { c: RED, w: 2.4, dash: '5 4' }) + chip(151, 156, '대멸종', { size: 12, fg: RED, stroke: RED });
  s += lab(70, 12, '대멸종 앞') + lab(232, 12, '대멸종 뒤') + arw(120, 156, 100, 156, { w: 1.2, head: 5 }) + arw(182, 156, 202, 156, { w: 1.2, head: 5 });
  return svg(302, 165, s);
};
const x1Lime = () => {
  const p = img('lime-coral', 2, 24, 226, 150), c = p.at('coral'), r = p.at('lime');
  return svg(230, 196, p.g + lead(c[0], c[1], c[0] + 30, 20) + LS(c[0] + 34, 22, '산호 화석', { size: 12, w: 800 }) + lead(r[0], r[1] + 24, r[0] + 4, 180) + LS(r[0] - 12, 193, '석회암 지층', { size: 12, w: 800 }));
};

// ── 2차시
const i2Catch = () => {
  const p = img('catch', 2, 2, 236, 150), t = p.at('tweezers'), sw = p.at('stopwatch');
  return svg(240, 170, p.g + lead(t[0], t[1] + 20, 176, 158) + LS(152, 167, '집게', { size: 12, w: 800 }) + chip(sw[0] - 4, sw[1] + 30, '10초', { size: 12 }) + LS(6, 167, '색종이 조각', { size: 12, w: 800 }));
};
const bug = (n, x, y, s = 1) => img(n, x - 9 * s, y - 13 * s, 18 * s, 26 * s).g;
const herd = (x, y, w, h, list, s = 1.25) => card(x, y, w, h, '#eef4e6') + list.map(([k, cx, cy]) => bug(k ? 'bug-orange' : 'bug-gray', x + cx, y + cy, s)).join('');
const spots = (n, cols, w, h, x0 = 20, y0 = 24) => Array.from({ length: n }, (_, i) => [x0 + (i % cols) * (w - 2 * x0) / (cols - 1) + ((Math.floor(i / cols) % 2) ? 7 : -3), y0 + Math.floor(i / cols) * (h - 2 * y0) / (Math.ceil(n / cols) - 1)]);
const t4Spray = () => {
  const P = spots(12, 4, 136, 140, 22, 26);
  const make = orange => P.map(([cx, cy], i) => [orange.includes(i), cx, cy]);
  const before = make([3, 8]);
  const after = [[true, 30, 36], [false, 84, 70], [true, 58, 108], [true, 108, 34]];
  const later = make([0, 1, 2, 3, 5, 6, 7, 8, 10, 11]);
  let s = herd(0, 0, 136, 140, later) + herd(142, 0, 136, 140, before) + herd(284, 0, 136, 140, after);
  s += lab(68, 156, '㉢') + lab(210, 156, '㉡') + lab(352, 156, '㉠');
  s += bug('bug-gray', 130, 167, 0.55) + LS(137, 171, '내성 없음', N) + bug('bug-orange', 236, 167, 0.55) + LS(243, 171, '내성 있음', N);
  return svg(420, 176, s);
};
const beakGraph = (w, h, a, b, { values = false } = {}) => {
  const g = graph({ w, h, l: 36, r: 16, t: 24, b: 30, x0: 7, x1: 12.4, y0: 0, y1: 10, yname: '개체 수', nums: false });
  const { X, Y } = g;
  let s = g.g;
  for (let v = 7; v <= 12; v++) s += line(X(v), Y(0), X(v), Y(0) + 4) + L(X(v), Y(0) + 15, String(v), N);
  s += bell(X, Y, a[0], a[1], a[2], 7.2, 12, { c: C.soft, w: 2.4, dash: '6 4' }) + bell(X, Y, b[0], b[1], b[2], 7.2, 12, { c: RED, w: 2.4 });
  s += line(X(a[0]), Y(0), X(a[0]), Y(a[2]), { c: C.soft, dash: '3 3' }) + line(X(b[0]), Y(0), X(b[0]), Y(b[2]), { c: RED, dash: '3 3' });
  s += LE(w - 4, h - 4, '부리 두께(mm)', N);
  s += line(w - 108, 10, w - 86, 10, { c: C.soft, w: 2.4, dash: '6 4' }) + LS(w - 82, 14, '가뭄 전', N) + line(w - 108, 26, w - 86, 26, { c: RED, w: 2.4 }) + LS(w - 82, 30, '가뭄 뒤', N);
  if (values) s += LE(X(a[0]) - 14, Y(a[2]) - 2, `평균 ${a[0].toFixed(1)}`, { size: 11.5, w: 800, fill: C.soft }) + LS(X(b[0]) + 12, Y(b[2]) - 2, `평균 ${b[0].toFixed(1)}`, { size: 11.5, w: 800, fill: RED });
  return svg(w, h, s);
};
const t5Beak = () => beakGraph(420, 170, [9.4, 0.75, 8.6], [10.0, 0.75, 6], { values: true });
const x2Beak = () => beakGraph(331, 197, [8.8, 0.65, 9], [9.8, 0.7, 6]);
const d4Cause = () => {
  const p = img('family', 4, 4, 316, 196), a = p.at('parents'), b = p.at('young');
  let s = card(1, 1, 322, 273) + img('family', 4, 8, 316, 152).g + img('var-ladybugs', 62, 180, 200, 70).g;
  s += chip(162, 168, '한 어버이에게서 난 새끼들', { size: 12 }) + chip(162, 260, '같은 종 무당벌레', { size: 12 });
  return svg(324, 275, s);
};
const d4Order = () => {
  let s = '';
  const box = (x, k) => card(x, 0.5, 108, 120) + lab(x + 54, 138, k, { size: 13 });
  // (가) 유리한 개체의 자손이 늘어남
  s += box(1, '(가)');
  [[1, 24, 28], [1, 56, 22], [1, 88, 32], [1, 36, 62], [0, 72, 66], [1, 22, 96], [1, 58, 100], [1, 90, 90]].forEach(([g, x, y]) => { s += bug(g ? 'bug-green' : 'bug-brown', 1 + x, y, 1.15); });
  // (나) 색이 다양한 집단
  s += box(119, '(나)');
  [['bug-green', 24, 28], ['bug-brown', 58, 24], ['bug-orange', 90, 34], ['bug-gray', 34, 62], ['bug-green', 72, 64], ['bug-brown', 20, 96], ['bug-orange', 56, 98], ['bug-gray', 90, 92]].forEach(([n, x, y]) => { s += bug(n, 119 + x, y, 1.15); });
  // (다) 눈에 띄는 개체가 잡아먹힘
  s += box(237, '(다)');
  [['bug-green', 24, 90], ['bug-green', 62, 100], ['bug-brown', 92, 88], ['bug-orange', 44, 56]].forEach(([n, x, y]) => { s += bug(n, 237 + x, y, 1.15); });
  s += img('finch-b', 237 + 46, 4, 60, 50).g;
  return svg(346, 142, s);
};
const d4Pill = () => svg(216, 130, card(1, 1, 214, 128) + img('pills', 6, 6, 204, 100).g + chip(108, 116, '처방받은 항생제', { size: 12 }));
const d5Levels = () => {
  let s = card(1, 1, 112, 196) + img('clams', 5, 40, 104, 110).g;
  s += card(117, 1, 112, 196) + cover('eco-forest', 121, 30, 104, 130, 0.45, 0.6).g;
  s += card(233, 1, 112, 196) + cover('eco-forest', 237, 6, 104, 60, 0.5, 0.6).g + cover('eco-mudflat', 237, 69, 104, 60, 0.5, 0.6).g + cover('eco-river', 237, 132, 104, 60, 0.5, 0.6).g;
  s += lab(57, 213, '(가)', { size: 13 }) + lab(173, 213, '(나)', { size: 13 }) + lab(289, 213, '(다)', { size: 13 });
  return svg(346, 218, s);
};
const d5Road = () => { const p = img('road', 2, 2, 284, 214); return svg(288, 218, p.g); };
const d5Seed = () => svg(216, 123, img('seedbank', 2, 2, 212, 119).g);
const d5Curve = () => {
  const g = graph({ w: 331, h: 123, l: 24, r: 16, t: 18, b: 22, x0: 0, x1: 12, y0: 0, y1: 10, yname: '세균 수', nums: false });
  const { X, Y } = g;
  let s = g.g + smooth([[0, 7.6], [1.5, 7.8], [3, 7.7], [4, 1.8], [5, 1.4], [6.5, 3], [8, 5.6], [9.5, 7.4], [11.5, 7.8]].map(([a, b]) => [X(a), Y(b)]), { c: BLUE });
  s += line(X(3), Y(0), X(3), Y(9.4), { c: RED, dash: '4 3' }) + chip(X(3) + 36, Y(9.4), '항생제 처리', { size: 11.5, fg: RED, stroke: RED });
  for (const [a, b, k, dy] of [[1.4, 7.8, '㉠', -8], [4.8, 1.4, '㉡', -8], [10.4, 7.6, '㉢', -8]]) s += dot(X(a), Y(b), 3) + lab(X(a), Y(b) + dy, k, { size: 13 });
  s += LE(329, 119, '시간 →', N);
  return svg(331, 123, s);
};
const d6Farm = () => svg(252, 123, img('farm', 2, 2, 248, 119).g);
const d6Eco = () => {
  let s = '';
  ['eco-mudflat', 'eco-forest', 'eco-lake'].forEach((n, i) => { const x = i * 97; s += cover(n, x, 0, 94, 104, 0.5, 0.6).g + lab(x + 47, 119, ['갯벌', '숲', '호수'][i]); });
  return svg(288, 123, s);
};
const x2Curve = () => {
  const g = graph({ w: 346, h: 197, l: 28, r: 16, t: 24, b: 26, x0: 0, x1: 14, y0: 0, y1: 10, yname: '세균 수', nums: false });
  const { X, Y } = g;
  let s = g.g + smooth([[0, 7.8], [2, 7.8], [3, 1.4], [4, 1.2], [5.4, 3.6], [6.8, 6.6], [8.4, 7.8], [9, 7.8], [10, 5.2], [11, 5.1], [12, 6.4], [13.4, 7.8]].map(([a, b]) => [X(a), Y(b)]), { c: BLUE });
  for (const [a, k] of [[2, '㉠'], [9, '㉡']]) s += line(X(a), Y(0), X(a), Y(9), { c: RED, dash: '4 3' }) + lab(X(a), Y(9) - 6, `${k} 항생제`, { fill: RED });
  s += LE(344, 193, '시간 →', N);
  return svg(346, 197, s);
};
const x2Lizard = () => {
  let s = '';
  const a = img('lizard-anc', 83, 2, 180, 90);
  s += a.g + chip(173, 100, '가까운 조상을 둔 도마뱀', { size: 12 });
  s += curve(86, 100, 56, 110, 72, 146, { w: 2.2, head: 9, half: 5 }) + curve(260, 100, 290, 110, 274, 146, { w: 2.2, head: 9, half: 5 });
  s += img('lizard-mtn', 2, 150, 166, 100).g + img('lizard-beach', 178, 150, 166, 100).g;
  s += chip(85, 264, '㉮ 산(바위·어두운 땅)', { size: 12 }) + chip(261, 264, '㉯ 바닷가(밝은 모래)', { size: 12 });
  return svg(346, 281, s);
};
const x2Plate = () => {
  let s = img('dish-empty', 14, 2, 104, 88).g + img('dish-empty', 134, 2, 104, 88).g;
  s += chip(66, 101, '항생제 없음', { size: 12 }) + chip(186, 101, '항생제 있음', { size: 12 });
  return svg(252, 112, s);
};
const x2Banana = () => svg(202, 112, img('banana', 2, 2, 198, 108).g);
const x2Alien = () => {
  const g = graph({ w: 317, h: 116, l: 24, r: 96, t: 18, b: 20, x0: 0, x1: 10, y0: 0, y1: 10, yname: '개체 수', nums: false });
  const { X, Y } = g;
  let s = g.g + smooth([[1.5, 0.6], [3, 1.4], [4.5, 3.2], [6, 5.6], [7.5, 7.6], [9.5, 8.8]].map(([a, b]) => [X(a), Y(b)]), { c: RED }) + smooth([[0, 8], [1.5, 7.9], [3, 7.2], [4.5, 5.6], [6, 3.8], [7.5, 2.6], [9.5, 1.8]].map(([a, b]) => [X(a), Y(b)]), { c: BLUE, dash: '6 4' });
  s += line(X(1.5), Y(0), X(1.5), Y(9.4), { c: C.soft, dash: '3 3' }) + LS(X(1.5) + 4, Y(9.4) + 2, '들어옴', N);
  s += line(228, 40, 250, 40, { c: RED, w: 2.4 }) + LS(254, 44, '외래종', N) + line(228, 62, 250, 62, { c: BLUE, w: 2.4, dash: '6 4' }) + LS(254, 66, '토종', N) + LS(X(0), Y(0) + 15, '과거', N) + LE(226, 112, '시간 →', N);
  return svg(317, 116, s);
};
const x2Bridge = () => svg(259, 140, img('wildbridge', 30, 2, 200, 136).g);
const x2Strata = () => {
  const p = img('strata-updown', 30, 2, 186, 108), a = p.at('lower'), b = p.at('upper');
  let s = p.g;
  s += lead(a[0] + 6, a[1], 24, a[1]) + lab(14, a[1] + 4, '㉮', { size: 13 }) + lead(b[0] + 6, b[1], 24, b[1]) + lab(14, b[1] + 4, '㉯', { size: 13 });
  s += arw(232, 96, 232, 18, { w: 2, head: 8, half: 4.5 }) + LS(240, 52, '쌓인', N) + LS(240, 68, '차례', N);
  return svg(274, 112, s);
};

// ── 3차시
const i3Silver = () => {
  const p = img('silver-before', 40, 2, 140, 160), w = p.at('wire'), sol = p.at('solution');
  return svg(240, 170, p.g + lead(w[0], w[1] + 8, 186, 26) + LS(188, 30, '구리줄', { size: 12.5, w: 800 }) + lead(sol[0], sol[1], 184, 118) + LS(186, 116, '질산 은', { size: 12.5, w: 800 }) + LS(186, 133, '수용액', { size: 12.5, w: 800 }));
};
const i4Oxide = () => {
  const p = img('oxide', 2, 18, 236, 134), m = p.at('mix'), lw = p.at('limewater'), f = p.at('flame');
  let s = p.g;
  s += lead(m[0], m[1], 66, 14) + LS(2, 12, '산화 구리 + 탄소', { size: 12, w: 800 });
  s += lead(lw[0], lw[1] + 8, 190, 158) + LS(160, 168, '석회수', { size: 12, w: 800 });
  s += lead(f[0], f[1] + 4, 40, 158) + LS(16, 168, '가열', { size: 12, w: 800 });
  return svg(240, 170, s);
};
const t6Zinc = () => {
  const box = (x, w) => card(x, 22, w, 110);
  let s = box(2, 182) + box(236, 182) + lab(93, 15, '반응 전') + lab(327, 15, '반응 후');
  const zno = (x, y) => atom(x, y, 'Zn', 17) + atom(x + 26, y, 'O', 13);
  s += zno(30, 52) + zno(30, 102) + lab(56, 128, '산화 아연', { size: 11.5 }) + atom(136, 58, 'C', 15) + atom(136, 100, 'C', 15) + lab(136, 128, '탄소', { size: 11.5 });
  s += arw(190, 76, 230, 76, { w: 3, head: 10, half: 6 }) + L(210, 66, '가열', N);
  s += atom(266, 52, 'Zn', 17) + atom(266, 102, 'Zn', 17) + lab(266, 128, '아연', { size: 11.5 });
  const co = (x, y) => atom(x, y, 'C', 15) + atom(x + 26, y, 'O', 13);
  s += co(342, 52) + co(342, 102) + lab(356, 128, '일산화 탄소', { size: 11.5 });
  s += L(210, 158, 'ZnO + C → Zn + CO', { size: 14, w: 800 });
  return svg(420, 166, s);
};
const t7Zinc = () => {
  let s = tank(80, 22, 260, 140, { water: 0.88 });
  s += rect(96, 8, 62, 140, '#c4ccd5', { stroke: C.ink, sw: 1, rx: 3 });
  for (let i = 0; i < 2; i++) for (let j = 0; j < 5; j++) s += atom(112 + i * 30, 46 + j * 24, 'Zn', 12);
  s += [[194, 54], [262, 80], [204, 112], [286, 134]].map(([x, y]) => atom(x, y, 'Cu²⁺', 17)).join('');
  s += [[240, 46], [308, 60], [236, 140], [304, 104]].map(([x, y]) => rect(x - 22, y - 12, 44, 24, '#f7e9a8', { stroke: C.ink, sw: 1, rx: 12 }) + L(x, y + 4, 'SO₄²⁻', { size: 10, w: 800 })).join('');
  s += LE(74, 34, '아연판', { size: 12.5, w: 800 }) + lead(96, 40, 78, 34) + LS(346, 92, '황산 구리(Ⅱ)', { size: 12, w: 800 }) + LS(346, 109, '수용액', { size: 12, w: 800 }) + LS(346, 140, '(담근 직후)', N);
  return svg(420, 166, s);
};
const t8Nails = () => {
  const p = img('tubes-nail', 80, 2, 260, 138), t = ['t1', 't2', 't3'].map(k => p.at(k));
  let s = p.g;
  const names = ['(가) 맨 못', '(나) 페인트 칠한 못', '(다) 아연을 감은 못'], xs = [72, 210, 352];
  t.forEach(([x, y], i) => { s += line(x, y + 44, xs[i], 149, { c: C.soft, w: 0.9 }) + dot(x, y + 44, 1.8) + lab(xs[i], 163, names[i]); });
  return svg(420, 170, s);
};
const d7Burn = () => {
  const p = img('mg-burn', 2, 2, 212, 160), r = p.at('ribbon'), t = p.at('tongs');
  return svg(216, 172, p.g + line(r[0], r[1], r[0] - 14, r[1] + 38, { c: '#fff', w: 1 }) + dot(r[0], r[1], 2, '#fff') + L(r[0] - 20, r[1] + 52, '마그네슘', { size: 12.5, w: 800, fill: '#fff' }) + L(t[0] - 20, t[1] + 34, '집게', { size: 12, w: 700, fill: '#fff' }));
};
const d7Silver = () => {
  const p = img('silver-after', 62, 2, 100, 129), c = p.at('coil'), w = p.at('wire'), sol = p.at('solution');
  return svg(216, 133, p.g + lead(w[0], w[1] + 10, 166, 24) + LS(168, 28, '구리줄', { size: 12, w: 800 }) + lead(c[0] + 14, c[1], 166, 68) + LS(168, 66, '생긴', { size: 12 }) + LS(168, 82, '고체', { size: 12 }) + lead(sol[0], sol[1] + 20, 164, 116) + LS(166, 120, '수용액', { size: 12 }) + LE(58, 60, '처음에는', N) + LE(58, 76, '무색', N));
};
const d7Model = () => {
  let s = tank(56, 14, 178, 112, { water: 0.9 });
  s += rect(66, 4, 56, 112, '#eed3bf', { stroke: C.ink, sw: 1, rx: 3 });
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) s += atom(80 + i * 28, 34 + j * 24, 'Cu', 12);
  s += [[146, 46], [204, 56], [158, 98], [210, 102]].map(([x, y]) => atom(x, y, 'Ag⁺', 16)).join('');
  s += LE(50, 40, '구리판', { size: 12, w: 800 }) + lead(66, 36, 52, 36) + LS(238, 60, '질산 은', { size: 11.5 }) + LS(238, 76, '수용액', { size: 11.5 });
  return svg(288, 133, s);
};
const d8Leaf = () => {
  let s = cover('leaf-sun', 2, 2, 120, 104, 0.3, 0.55).g + rect(2, 2, 120, 104, 'none', { stroke: C.line });
  s += card(130, 2, 120, 104) + img('rabbit', 136, 8, 108, 92).g;
  s += lab(62, 124, '광합성') + lab(190, 124, '호흡');
  return svg(252, 133, s);
};
const d8Furnace = () => {
  const p = img('furnace', 62, 2, 160, 202), ore = p.at('ore'), air = p.at('air'), iron = p.at('tap');
  let s = p.g;
  s += lead(ore[0], ore[1], 214, 46) + LS(216, 46, '㉮', { size: 13, w: 800 }) + LS(216, 63, '산화 철', N);
  s += lead(ore[0] - 20, ore[1] + 38, 72, 60) + LE(70, 56, '㉯', { size: 13, w: 800 }) + LE(70, 73, '일산화 탄소', N);
  s += arw(20, air[1], air[0] - 2, air[1], { c: RED, w: 2.4, head: 8 }) + LS(14, air[1] + 18, '뜨거운 공기', N);
  s += lead(iron[0], iron[1], 232, iron[1] - 14) + LS(234, iron[1] - 12, '철', { size: 12, w: 800 });
  return svg(262, 206, s);
};
const d8Warmer = () => {
  let s = img('handwarmer', 2, 2, 198, 80).g;
  const p = img('iron-powder', 14, 92, 130, 76), q = p.at('powder');
  s += p.g + chip(101, 84, '손난로와 겉봉지', { size: 11.5 }) + lead(q[0] + 10, q[1] + 24, 146, 140) + LS(148, 144, '철 가루', { size: 12, w: 800 });
  return svg(202, 172, s);
};
const d8Mass = () => {
  const g = graph({ w: 310, h: 112, l: 26, r: 14, t: 18, b: 22, x0: 0, x1: 10, y0: 0, y1: 10, yname: '남은 고체의 질량', nums: false });
  const { X, Y } = g;
  const s = g.g + smooth([[0, 8], [1.5, 7.8], [3, 6.6], [4.5, 5.2], [6, 4.6], [7.5, 4.5], [9.6, 4.5]].map(([a, b]) => [X(a), Y(b)]), { c: BLUE }) + LE(308, 108, '가열 시간 →', N);
  return svg(310, 112, s);
};
const d9Mg = () => {
  const p = img('mg-acid', 68, 2, 96, 108), m = p.at('mg'), b = p.at('bubbles');
  return svg(230, 112, p.g + lead(m[0], m[1], 170, 92) + LS(172, 96, 'Mg', { size: 13, w: 800 }) + lead(b[0], b[1], 170, 40) + LS(172, 44, '기체 발생', { size: 12 }) + LE(64, 66, '묽은 염산', { size: 12 }));
};
const d9Apple = () => {
  const p = img('apple', 2, 4, 198, 90), a = p.at('brown'), b = p.at('wrapped');
  return svg(202, 112, p.g + L(a[0], 106, '그냥 둠', { size: 12, w: 800 }) + L(b[0], 106, '랩으로 쌈', { size: 12, w: 800 }));
};
const d9Sun = () => {
  let s = cover('leaf-sun', 0, 2, 188, 108, 0.35, 0.45).g;
  s += chip(48, 98, '태양 → 잎', { size: 12 }) + arw(194, 56, 222, 56, { w: 2.4, c: G, head: 9, half: 5 });
  s += rect(228, 34, 58, 44, '#f6efdc', { stroke: C.ink, sw: 1, rx: 6 }) + lab(257, 61, '포도당', { size: 13 });
  return svg(288, 112, s);
};
const x3Model = () => {
  let s = lab(84, 14, '처음') + lab(262, 14, '반응 뒤');
  const side = (x, after) => {
    let o = tank(x, 40, 156, 130, { water: 0.92 });
    o += rect(x + 10, 26, 46, 130, '#e9dcc3', { stroke: C.ink, sw: 1, rx: 3 });
    for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) if (!(after && i === 1 && j === 1)) o += atom(x + 22 + i * 22, 60 + j * 26, 'A', 11);
    if (!after) o += atom(x + 90, 72, 'B⁺', 15, { label: 'B' }) + atom(x + 130, 128, 'B⁺', 15, { label: 'B' });
    else o += atom(x + 108, 92, 'A²⁺', 16, { label: 'A' }) + atom(x + 70, 60, 'Cu', 13, { label: 'B' }) + atom(x + 70, 100, 'Cu', 13, { label: 'B' });
    return o;
  };
  s += side(6, false) + side(184, true) + arw(166, 100, 180, 100, { w: 2.6, head: 8, half: 5 });
  // 범례
  s += atom(24, 190, 'A', 9, { label: 'A' }) + LS(36, 194, 'A 원자', N) + atom(100, 190, 'B⁺', 9, { label: 'B' }) + LS(112, 194, '용액 속 B 이온', N) + atom(226, 190, 'A²⁺', 9, { label: 'A' }) + LS(238, 194, '용액 속 A 이온', N);
  s += atom(24, 208, 'Cu', 9, { label: 'B' }) + LS(36, 212, '금속 B(판에 붙음)', N);
  return svg(346, 222, s);
};
const x3Graph = () => {
  const g = graph({ w: 324, h: 214, l: 30, r: 16, t: 22, b: 28, x0: 0, x1: 10, y0: 0, y1: 10, yname: '용액 속 이온 수', nums: false });
  const { X, Y } = g;
  let s = g.g + smooth([[0, 8], [2, 6.2], [4, 4.6], [6, 3.4], [8, 2.6], [10, 2.2]].map(([a, b]) => [X(a), Y(b)]), { c: BLUE }) + smooth([[0, 0], [2, 1.8], [4, 3.4], [6, 4.6], [8, 5.4], [10, 5.8]].map(([a, b]) => [X(a), Y(b)]), { c: RED });
  s += lab(X(1.6), Y(6.9) - 6, '㉠', { size: 13.5, fill: BLUE }) + lab(X(8.6), Y(5.6) - 9, '㉡', { size: 13.5, fill: RED }) + LE(322, 210, '시간 →', N) + LS(X(0), Y(0) + 16, '담근 순간', N);
  return svg(324, 214, s);
};
const x3Pipe = () => {
  const p = img('pipe-mg', 2, 2, 270, 104), a = p.at('pipe'), b = p.at('mg');
  return svg(274, 112, p.g + chip(a[0], a[1] + 30, '철관', { size: 12 }) + chip(b[0] - 14, b[1] + 26, '마그네슘', { size: 12 }));
};
const x3Rust = () => {
  const p = img('tubes-rust', 30, 0, 286, 96), t = ['t1', 't2', 't3', 't4'].map(k => p.at(k));
  let s = p.g;
  const names = ['마른 공기', '공기 + 물', '끓인 물+기름', '소금물'];
  t.forEach(([x], i) => { const cx = 46 + i * 84.5; s += lab(cx, 108, `(${'가나다라'[i]}) ${names[i]}`, { size: 11.5 }) + line(x, 92, cx, 98, { c: C.soft, w: 0.8 }); });
  return svg(346, 112, s);
};
const x3Cycle = () => {
  let s = cover('leaf-sun', 2, 14, 88, 84, 0.3, 0.55).g + card(227, 14, 88, 84) + img('rabbit', 231, 18, 80, 76).g;
  s += lab(46, 110, '광합성') + lab(271, 110, '호흡');
  s += curve(96, 36, 158, 4, 220, 36, { w: 2.2, head: 9, half: 5 }) + lab(158, 36, '포도당, ㉠', { size: 12 });
  s += curve(220, 78, 158, 112, 96, 78, { w: 2.2, head: 9, half: 5 }) + lab(158, 82, '㉡, 물', { size: 12 });
  s += arw(8, 2, 30, 22, { c: '#c98a1c', w: 2, head: 7 }) + LS(32, 11, '빛', { size: 12, w: 800 });
  return svg(317, 112, s);
};
const x3Chain = () => svg(202, 112, img('chain', 2, 14, 198, 84).g);
const x3Ore = () => {
  const a = img('ore', 2, 14, 100, 70), b = img('molten', 112, 4, 88, 88);
  return svg(202, 112, a.g + b.g + lab(52, 104, '철광석(Fe₂O₃)', { size: 11.5 }) + lab(156, 104, '녹은 철', { size: 11.5 }) + arw(98, 52, 118, 52, { w: 2.2, c: G, head: 8 }));
};
const x3Ship = () => {
  let s = card(1, 1, 344, 108) + img('furnace', 8, 6, 100, 98).g + lab(178, 40, '㉠ 용광로에서', { size: 12.5 }) + lab(178, 58, '철 만들기', { size: 12.5 }) + img('molten', 244, 10, 94, 90).g;
  s += arw(173, 110, 173, 122, { w: 3, head: 9, half: 6 });
  s += card(1, 123, 168, 168) + img('ship', 6, 140, 158, 116).g + lab(85, 278, '㉡ 강철 배를 바다에', { size: 12.5 });
  const p = img('ship-zinc', 182, 140, 158, 116), z = ['zinc1', 'zinc2', 'zinc3', 'zinc4'].map(k => p.at(k));
  s += card(177, 123, 168, 168) + p.g + lab(261, 278, '㉢ 선체에 아연 붙임', { size: 12.5 });
  for (const [x, y] of z) s += line(x, y + 3, 262, 252, { w: 0.8 }) + dot(x, y + 3, 1.6);
  s += chip(262, 256, '아연 덩어리', { size: 11 });
  return svg(346, 294, s);
};

// ── 4차시
const i5Mix = () => {
  let s = img('cylinders', 2, 2, 116, 84).g + cover('cups5', 2, 96, 236, 58, 0.5, 0.9).g;
  s += lab(178, 36, '염산과 NaOH', { size: 12 }) + lab(178, 54, '수용액을', { size: 12 }) + lab(178, 72, '섞기', { size: 12 });
  const p = img('cups5', 2, 92, 236, 66);
  ['㉠', '㉡', '㉢', '㉣', '㉤'].forEach((k, i) => { s += lab(p.at(`c${i + 1}`)[0], 167, k, { size: 13 }); });
  return svg(240, 170, s);
};
const mixGraph = (w, h, pts, { big = false } = {}) => {
  const g = graph({ w, h, l: 70, r: 24, t: 26, b: 50, x0: 0, x1: 20, y0: 20, y1: 28, yname: '최고 온도(℃)', nums: false });
  const { X, Y } = g;
  let s = g.g;
  for (const v of [20, 22, 24, 26, 28]) s += line(X(0) - 3, Y(v), X(0), Y(v)) + LE(X(0) - 6, Y(v) + 4, String(v), N);
  s += path(pts.map(([v, t]) => [X(v), Y(t)]), { c: BLUE, w: 2.2 });
  for (const [v, t] of pts) s += line(X(v), Y(20), X(v), Y(t), { c: '#b9ad90', dash: '3 3', w: 1 }) + circ(X(v), Y(t), 4, BLUE, { stroke: '#fff', sw: 1 }) + L(X(v), Y(t) - 9, t.toFixed(1), { size: 11.5, w: 800 }) + line(X(v), Y(20), X(v), Y(20) + 4) + L(X(v), Y(20) + 17, String(20 - v), N) + L(X(v), Y(20) + 33, String(v), N);
  s += LS(8, Y(20) + 17, 'HCl(mL)', N) + LS(8, Y(20) + 33, 'NaOH(mL)', N);
  return svg(w, h, s);
};
const i5Graph = () => mixGraph(320, 200, [[2, 21.3], [6, 23.9], [10, 26.5], [14, 23.9], [18, 21.3]]);
const t11Temp = () => mixGraph(420, 176, [[4, 22.6], [8, 25.2], [10, 26.5], [12, 25.2], [16, 22.6]]);
const i6Heater = () => {
  const p = img('heater-test', 40, 2, 150, 164), d = p.at('dish'), w = p.at('water'), t = p.at('thermometer'), b = p.at('bag'), x = p.at('box');
  let s = p.g;
  s += lead(t[0] - 2, t[1] + 14, 194, 22) + LS(196, 26, '온도계', { size: 12, w: 800 });
  s += lead(w[0], w[1], 190, 70) + LS(192, 68, '데울 물', { size: 12, w: 800 });
  s += lead(b[0], b[1] + 6, 44, 150) + LE(46, 145, '산화', { size: 12, w: 800 }) + LE(46, 161, '칼슘', { size: 12, w: 800 });
  s += lead(x[0], x[1] + 20, 184, 148) + LS(176, 146, '스타이로폼', { size: 11.5 }) + LS(176, 161, '상자', { size: 11.5 });
  return svg(240, 170, s);
};
const places = [[0, 0], [2, 0], [1, 1], [3, 1], [0, 2], [2, 2], [1, 3], [3, 3], [1, 0], [3, 0], [0, 1], [2, 1], [1, 2], [3, 2], [0, 3], [2, 3]];
// 섞인 입자를 담은 비커: [이온, 개수] 목록
const beaker = (x, y, w, h, list, { r = 12, order = places } = {}) => {
  const all = list.flatMap(([k, n]) => Array(n).fill(k)), n = all.length, used = new Set(), mixed = [];
  for (let i = 0, k = 0; i < n; i++) { while (used.has(k)) k = (k + 1) % n; used.add(k); mixed.push(all[k]); k = (k + 3) % n; }
  let o = tank(x, y, w, h, { water: 0.94 });
  mixed.forEach((t, i) => { const [c, rr] = order[i]; const cx = x + r + 3 + c * (w - 2 * r - 6) / 3, cy = y + h * 0.1 + r + rr * (h * 0.9 - 2 * r - 4) / 3; o += t === 'H₂O' ? circ(cx, cy, r, '#cfe6f5') + L(cx, cy + 3, 'H₂O', { size: 8.5, w: 800 }) : atom(cx, cy, t, r); });
  return o;
};
const t10Ions = () => {
  let s = beaker(30, 22, 150, 140, [['H⁺', 4], ['Cl⁻', 4]], { r: 13.5 }) + beaker(240, 22, 150, 140, [['Na⁺', 6], ['OH⁻', 6]], { r: 13.5 });
  s += lab(105, 15, '묽은 염산') + lab(315, 15, '수산화 나트륨 수용액') + lab(210, 100, '+', { size: 22 });
  return svg(420, 166, s);
};
const t12Heat = () => row(420, 112, [['handwarmer', '(가) 손난로'], ['icepack', '(나) 냉찜질 팩'], ['campfire', '(다) 모닥불'], ['sweat', '(라) 땀의 증발']]);
const d10Cond = () => {
  const a = img('conductivity', 2, 4, 248, 128), t = img('mg-tube', 90, 134, 62, 90), b = a.at('bulb'), e = a.at('sample'), m = t.at('c');
  let s = a.g + t.g;
  s += lab(e[0], 142, '㉠', { size: 13.5 }) + line(e[0], e[1] + 6, e[0], 129, { w: 0.9 }) + dot(e[0], e[1] + 6, 1.8);
  s += LE(84, 176, '같은 ㉠에', { size: 12 }) + LE(84, 193, '마그네슘 조각', { size: 12, w: 800 }) + LS(160, 190, '기체가 생김', { size: 12 }) + LE(b[0] - 24, 20, '전구', { size: 12 }) + lead(b[0] - 6, b[1] - 6, b[0] - 22, 18);
  return svg(252, 226, s);
};
const PHc = ['#d7301f', '#e8601c', '#f1932d', '#f6c141', '#f7e14c', '#cae150', '#90cf5b', '#4eb265', '#2f9e8f', '#2b83ba', '#3766b5', '#4a4fa8', '#5b3f99', '#5e2f86'];
const d11pH = () => {
  const X = v => 20 + v / 14 * 306;
  let s = img('ph-items', 8, 6, 330, 86).g + img('phpaper', 100, 100, 146, 52).g;
  s += rect(X(0), 190, X(14) - X(0), 30, '#fff', { stroke: C.ink, sw: 1 });
  for (let v = 0; v <= 14; v++) s += line(X(v), 190, X(v), 220, { c: '#c9bda2', w: 0.8 }) + L(X(v), 236, String(v), N);
  for (const [v, k] of [[2, '㉠'], [4, '㉡'], [6, '㉢'], [7, '㉣'], [11, '㉤']]) s += arw(X(v), 170, X(v), 190, { w: 1.6, head: 7 }) + lab(X(v), 166, k, { size: 14 });
  s += L(173, 255, 'pH', { size: 12, w: 800 });
  return svg(346, 260, s);
};
const d11Beaker = () => {
  let s = '';
  const ORD = [[0, 0], [2, 0], [1, 1], [3, 1], [0, 2], [2, 2], [1, 3], [3, 3], [1, 0], [3, 0], [0, 1], [2, 1], [1, 2]];
  [[3, 0, 3, 0], [1, 0, 3, 2], [0, 0, 3, 3], [0, 2, 3, 5]].forEach(([h, oh, cl, na], i) => {
    const x = 8 + (i % 2) * 172, y = 22 + Math.floor(i / 2) * 140;
    s += lab(x + 79, y - 6, `(${'가나다라'[i]})`, { size: 13 }) + beaker(x, y, 158, 118, [['H⁺', h], ['OH⁻', oh], ['Cl⁻', cl], ['Na⁺', na]], { r: 12.5, order: ORD });
  });
  s += L(173, 291, '물 분자는 나타내지 않음. (가)→(라)로 NaOH를 더 넣음', { size: 11.5, w: 600, fill: C.soft });
  return svg(346, 296, s);
};
const d12Beaker = () => {
  let s = beaker(14, 22, 120, 122, [['H⁺', 5], ['Cl⁻', 5]], { r: 12.5 }) + beaker(190, 22, 120, 122, [['OH⁻', 3], ['Na⁺', 3]], { r: 12.5 });
  s += lab(74, 14, '묽은 염산 20 mL', { size: 11.5 }) + lab(250, 14, 'NaOH 수용액 20 mL', { size: 11.5 }) + lab(162, 88, '+', { size: 22 });
  return svg(324, 148, s);
};
const d12Temp = () => {
  const g = graph({ w: 324, h: 146, l: 38, r: 16, t: 24, b: 34, x0: 0, x1: 42, y0: 0, y1: 10, yname: '온도', nums: false });
  const { X, Y } = g;
  let s = g.g;
  for (const v of [0, 10, 20, 30, 40]) s += line(X(v), Y(0), X(v), Y(0) + 4) + L(X(v), Y(0) + 15, String(v), N);
  const pts = [[0, 2], [10, 5.2], [20, 8.4], [30, 6.4], [40, 4.8]];
  s += path(pts.map(([a, b]) => [X(a), Y(b)]), { c: BLUE, w: 2.2 });
  for (const [a, b] of pts) s += line(X(a), Y(0), X(a), Y(b), { c: '#b9ad90', dash: '3 3', w: 1 }) + circ(X(a), Y(b), 3.6, BLUE, { stroke: '#fff', sw: 1 });
  s += LE(322, 142, '넣은 NaOH 수용액(mL)', N);
  return svg(324, 146, s);
};
const d13Life = () => {
  let s = '';
  [['pills', '㉠'], ['lime-field', '㉡'], ['fish-lemon', '㉢'], ['chimney', '㉣'], ['handwarmer', '㉤']].forEach(([n, k], i) => {
    const x = i < 3 ? i * 116 : 58 + (i - 3) * 116, y = i < 3 ? 0 : 74;
    s += card(x + 0.5, y + 0.5, 113, 71) + img(n, x + 20, y + 4, 90, 64).g + lab(x + 12, y + 41, k, { size: 14 });
  });
  return svg(346, 146, s);
};
const d13Frost = () => {
  const p = img('frost', 2, 6, 146, 146), w = p.at('ice'), pw = p.at('powder');
  return svg(202, 157, p.g + lead(w[0], w[1] + 4, 152, 146) + LS(154, 150, '언 물', { size: 12, w: 800 }) + lead(pw[0] + 6, pw[1], 140, 66) + LS(138, 58, '반응 물질', { size: 12 }));
};
const d13Drop = () => {
  const p = img('dropper-bbt', 50, 2, 70, 148), d = p.at('dropper'), sol = p.at('solution');
  return svg(180, 153, p.g + lead(d[0] + 2, d[1], 112, 24) + LS(114, 22, 'NaOH', { size: 12, w: 800 }) + LS(114, 38, '수용액', { size: 12 }) + lead(sol[0] + 22, sol[1], 112, 118) + LS(114, 112, '묽은 염산', { size: 12, w: 800 }) + LS(114, 128, '+ BTB', { size: 12 }));
};
const d13Kimchi = () => {
  const p = img('kimchi', 2, 14, 198, 110), k = p.at('kimchi'), w = p.at('powder');
  return svg(202, 157, p.g + lead(w[0], w[1] + 4, 130, 138) + LS(78, 152, '탄산수소 나트륨', { size: 12, w: 800 }) + lead(k[0], k[1] - 6, 46, 14) + LS(18, 12, '신 김치', { size: 12, w: 800 }));
};
const x4Beaker = () => {
  let s = '';
  [[[['OH⁻', 2], ['Na⁺', 3], ['Cl⁻', 1]], '(가)'], [[['Na⁺', 3], ['Cl⁻', 3]], '(나)'], [[['H⁺', 2], ['Cl⁻', 5], ['Na⁺', 3]], '(다)']].forEach(([list, k], i) => {
    const x = 4 + i * 116;
    s += beaker(x, 24, 106, 140, list, { r: 12.5 }) + lab(x + 53, 16, k, { size: 13 });
    if (i < 2) s += arw(x + 108, 96, x + 114, 96, { w: 2.2, head: 6, half: 4 });
  });
  s += L(173, 184, '물 분자는 나타내지 않았다.', { size: 11.5, fill: C.soft });
  s += atom(52, 200, 'H⁺', 12.5) + atom(98, 200, 'OH⁻', 12.5) + atom(144, 200, 'Na⁺', 12.5) + atom(190, 200, 'Cl⁻', 12.5) + LS(210, 204, '수용액 속 이온', N);
  return svg(346, 214, s);
};
const x4Temp = () => {
  const g = graph({ w: 324, h: 214, l: 38, r: 18, t: 26, b: 34, x0: 0, x1: 20, y0: 0, y1: 10, yname: '최고 온도', nums: false });
  const { X, Y } = g;
  let s = g.g + path([[X(2), Y(2.4)], [X(10), Y(8.4)], [X(18), Y(2.4)]], { c: BLUE, w: 2.4 });
  for (const [v, t, k] of [[6, 5.4, 'A'], [10, 8.4, 'B'], [14, 5.4, 'C']]) s += line(X(v), Y(0), X(v), Y(t), { c: '#b9ad90', dash: '3 3' }) + circ(X(v), Y(t), 4.2, BLUE, { stroke: '#fff' }) + lab(X(v) + (k === 'A' ? -10 : k === 'C' ? 10 : 0), Y(t) - 9, k, { size: 14 });
  s += line(X(6), Y(5.4), X(14), Y(5.4), { c: C.soft, dash: '2 3', w: 1 });
  s += LE(322, 210, '수산화 나트륨 수용액의 부피(전체 20 mL) →', N);
  return svg(324, 214, s);
};
const x4Ions = () => {
  let s = lab(68, 13, '묽은 염산') + lab(232, 13, 'NaOH 수용액');
  const fill = (x, list) => {
    let o = tank(x, 20, 134, 144, { water: 0.95 });
    const all = list.flatMap(([k, n]) => Array(n).fill(k)), n = all.length;
    all.forEach((_, i) => { const t = all[(i * 7) % n], c = i % 4, r = Math.floor(i / 4); o += atom(x + 18 + c * 32 + (r % 2) * 1.5, 40 + r * 27, t, 11.5, { size: 11 }); });
    return o;
  };
  s += fill(1, [['H⁺', 10], ['Cl⁻', 10]]) + fill(165, [['Na⁺', 6], ['OH⁻', 6]]) + lab(150, 98, '+', { size: 18 });
  return svg(300, 167, s);
};
const x4Lake = () => {
  let s = cover('lake-lime', 0, 0, 288, 112, 0.5, 0.45).g;
  const p = cover('lake-lime', 0, 0, 288, 112, 0.5, 0.45), l = p.at('lime');
  s += chip(Math.min(250, l[0] + 30), Math.min(98, l[1] - 22), '석회 가루', { size: 11.5 }) + chip(46, 12, '산성비', { size: 11.5 });
  return svg(288, 112, s);
};
const x4Typhoon = () => {
  let s = cover('typhoon', 92, 0, 140, 112, 0.5, 0.5).g;
  s += rect(4, 40, 78, 32, '#e8f2fb', { stroke: C.ink, sw: 1, rx: 6 }) + lab(43, 60, '증발', { size: 13 }) + arw(83, 56, 108, 56, { w: 2, head: 8 });
  s += rect(242, 40, 78, 32, '#e8f2fb', { stroke: C.ink, sw: 1, rx: 6 }) + lab(281, 60, '응결', { size: 13 }) + arw(241, 56, 214, 56, { w: 2, head: 8 });
  s += L(43, 88, '바닷물→수증기', N) + L(281, 88, '수증기→구름', N);
  return svg(324, 112, s);
};
const x4Cups = () => svg(288, 112, img('cups5', 2, 8, 284, 90).g + L(144, 108, '부피 비를 달리해 섞은 컵', N));
const x4Cycle = () => {
  let s = cover('leaf-sun', 2, 2, 108, 90, 0.3, 0.5).g + card(119, 2, 108, 90) + img('rabbit', 123, 6, 100, 82).g;
  s += card(236, 2, 108, 90);
  s += img('ice-melt', 240, 46, 62, 40).g + L(290, 20, '증발 ↑', { size: 11.5, w: 800 }) + curve(264, 46, 262, 20, 292, 28, { w: 1.6, head: 6 }) + L(318, 74, '응결', { size: 11.5, w: 800 }) + curve(322, 30, 336, 46, 326, 62, { w: 1.6, head: 6 });
  s += lab(56, 106, '(가) 광합성', { size: 12 }) + lab(173, 106, '(나) 호흡', { size: 12 }) + lab(290, 106, '(다) 증발·응결', { size: 12 });
  return svg(346, 112, s);
};

// ── 계통수·과학 이야기
const stTree = () => {
  const xs = { A: 46, B: 130, C: 222, D: 314 }, top = 36;
  const g = [88, 118], n = [155, 66];
  const P = { g: [88, 108], n: [155, 140], d: [234, 176] };
  let s = '';
  const br = (from, x, y) => path([[x, y], [x, from[1]], from], { c: C.ink, w: 2.4 });
  s += br(P.g, xs.A, top) + br(P.g, xs.B, top);
  s += path([P.g, [P.g[0], P.n[1]], P.n], { c: C.ink, w: 2.4 }) + br(P.n, xs.C, top);
  s += path([P.n, [P.n[0], P.d[1]], P.d], { c: C.ink, w: 2.4 }) + br(P.d, xs.D, top);
  s += line(P.d[0], P.d[1], P.d[0], 194, { w: 2.4 });
  for (const [k, x] of Object.entries(xs)) s += circ(x, 22, 13, '#e6f0e2') + lab(x, 27, k, { size: 14 });
  s += dot(P.g[0], P.g[1], 4.5) + dot(P.n[0], P.n[1], 4.5) + dot(P.d[0], P.d[1], 4.5);
  s += lab(P.g[0] - 14, P.g[1] + 18, 'ㄱ', { size: 14 }) + lab(P.n[0] - 14, P.n[1] + 18, 'ㄴ', { size: 14 }) + lab(P.d[0] - 16, P.d[1] + 16, 'ㄷ', { size: 14 });
  s += arw(344, 180, 344, 20, { c: C.soft, w: 1.4, head: 7 }) + LE(358, 197, '과거 → 현재', N);
  return svg(360, 204, s);
};
const steamIr = () => {
  const p = img('strata-kpg', 2, 40, 128, 200);
  const cy = p.at('clay')[1], by = p.at('below')[1], ay = p.at('above')[1];
  let s = p.g;
  const X = v => 152 + v / 10 * 132, Y = h => cy - (h) * 1.2;
  s += line(152, 40, 152, 232, { w: 1.3 }) + arw(152, 232, 294, 232, { w: 1.3, head: 6 }) + arw(152, 232, 152, 32, { w: 1.3, head: 6 });
  s += LS(150, 24, '지층의 높이', N) + LE(298, 252, '이리듐 농도 →', N);
  const pts = [[0.6, 236 - 8], [0.7, ay > cy ? cy - 60 : cy - 60], [0.6, cy - 34], [1, cy - 12], [8.6, cy], [1, cy + 12], [0.7, cy + 34], [0.6, 228]].map(([v, y]) => [X(v), Math.max(46, Math.min(228, y))]);
  pts[0] = [X(0.6), 46]; pts[1] = [X(0.7), cy - 58];
  s += path(pts, { c: RED, w: 2.4 });
  s += line(p.at('clayR')[0], cy, 152, cy, { c: C.soft, dash: '3 3' }) + chip(X(7), cy - 24, '점토층', { size: 11.5 });
  return svg(300, 260, s);
};

// ── 대단원 평가
const e1Coral = () => svg(216, 112, card(1, 1, 214, 110) + img('fos-coral', 40, 4, 136, 104).g);
const e2Cols = () => {
  let s = '';
  const col = (x, name, fossils, top) => {
    let o = '';
    const layers = fossils.length, H = 26;
    for (let i = 0; i < layers; i++) {
      const y = 82 - (i + 1) * H, f = fossils[i];
      o += rect(x, y, 98, H, ['#9c948a', '#a9805c', '#cfae78', '#dcc896'][(i + top) % 4], { stroke: C.ink, sw: 0.9 });
      if (f[1]) o += img(f[1], x + 46, y + 1, 50, H - 2).g;
      if (f[0]) o += lab(x + 22, y + H - 8, f[0], { size: 12 });
    }
    o += lab(x + 49, 100, name, { size: 13 });
    return o;
  };
  s += col(4, '(가)', [['', 'fos-trilo'], ['A층', 'fos-ammo'], ['', null]], 0);
  s += col(124, '(나)', [['', 'fos-trilo'], ['B층', 'fos-ammo'], ['', null]], 0);
  s += col(244, '(다)', [['', 'fos-trilo'], ['', 'fos-ammo'], ['C층', 'fos-numm']], 0);
  return svg(346, 112, s);
};
const e4Track = () => {
  const p = img('track', 4, 14, 338, 72), a = p.at('start'), m = p.at('mid'), b = p.at('end');
  let s = p.g;
  s += lab(a[0] + 6, 101, '0 m', { size: 12 }) + lab(m[0], 101, '50 m', { size: 12 }) + lab(b[0] - 8, 101, '100 m', { size: 12 });
  s += LS(4, 12, '46억 년 전', { size: 11.5 }) + LE(342, 12, '현재', { size: 11.5 });
  return svg(346, 112, s);
};
const e5Var = () => {
  let s = '';
  [['var-eyes', '(가) 눈동자 색'], ['var-tan', '(나) 햇볕에 탄 팔'], ['var-puppies', '(다) 강아지 털 색'], ['var-pruned', '(라) 가지치기한 나무']].forEach(([n, t], i) => {
    const x = (i % 2) * 174, y = Math.floor(i / 2) * 57;
    s += card(x + 0.5, y + 0.5, 171, 54) + img(n, x + 4, y + 3, 163, 34).g + lab(x + 86, y + 50, t, { size: 11.5 });
  });
  return svg(346, 112, s);
};
const e6Resist = () => {
  const g = graph({ w: 324, h: 122, l: 36, r: 20, t: 20, b: 30, x0: 0, x1: 3.4, y0: 0, y1: 100, yname: '내성 개체의 비율(%)', ys: 25, nums: true });
  const { X, Y } = g;
  let s = g.g;
  for (const v of [0, 1, 2, 3]) s += L(X(v), Y(0) + 14, String(v), N);
  const pts = [[0, 5], [1, 22], [2, 55], [3, 82]];
  s += path(pts.map(([a, b]) => [X(a), Y(b)]), { c: RED, w: 2.4 });
  for (const [a, b] of pts) s += circ(X(a), Y(b), 4, RED, { stroke: '#fff' }) + L(X(a) + 4, Y(b) - 8, String(b), { size: 11.5, w: 800 });
  s += LE(322, 118, '살충제를 뿌린 횟수', N);
  return svg(324, 122, s);
};
const e7Model = () => {
  let s = card(2, 14, 150, 76) + card(194, 14, 150, 76) + lab(77, 10, '반응 전', { size: 11.5 }) + lab(269, 10, '반응 후', { size: 11.5 });
  s += atom(34, 50, 'Cu', 17) + atom(60, 50, 'O', 12) + atom(108, 52, 'H', 11) + atom(128, 52, 'H', 11);
  s += arw(158, 52, 188, 52, { w: 2.8, head: 9, half: 6 });
  s += atom(226, 52, 'Cu', 17) + atom(294, 46, 'O', 13) + atom(280, 62, 'H', 10) + atom(309, 62, 'H', 10);
  s += L(40, 84, '산화 구리(Ⅱ)', N) + L(118, 84, '수소', N) + L(226, 84, '구리', N) + L(294, 84, '물', N);
  s += L(173, 106, 'CuO + H₂ → Cu + H₂O', { size: 13, w: 800 });
  return svg(346, 112, s);
};
const e8Metal = () => {
  const side = (x, after) => {
    let o = tank(x, 18, 124, 92, { water: 0.92 });
    o += rect(x + 6, 6, 32, 92, '#cfd8c6', { stroke: C.ink, sw: 1, rx: 3 });
    for (let j = 0; j < 4; j++) if (!(after && j > 1)) o += atom(x + 22, 30 + j * 20, 'Mg', 9.5, { label: 'M' });
    if (!after) o += [[64, 40], [100, 52], [66, 80], [102, 90]].map(([a, b]) => atom(x + a, b, 'Ag⁺', 11.5, { label: 'N⁺' })).join('');
    else o += atom(x + 72, 46, 'Mg²⁺', 12.5, { label: 'M²⁺', size: 9 }) + atom(x + 100, 82, 'Mg²⁺', 12.5, { label: 'M²⁺', size: 9 }) + [[46, 62], [46, 84]].map(([a, b]) => atom(x + a, b, 'Ag', 9, { label: 'N' })).join('');
    return o;
  };
  return svg(288, 112, side(4, false) + side(160, true) + arw(134, 60, 154, 60, { w: 2.4, head: 8, half: 5 }));
};
const e9Zinc = () => {
  const p = img('zinc-section', 2, 14, 168, 88), z = p.at('zinc'), fe = p.at('iron'), sc = p.at('scratch');
  return svg(216, 112, p.g + lead(sc[0], sc[1], sc[0] + 18, 12) + LS(sc[0] + 22, 15, '흠집', { size: 12, w: 800 }) + lead(z[0], z[1], 176, 40) + LS(178, 44, '아연', { size: 12, w: 800 }) + lead(fe[0], fe[1], 176, 92) + LS(178, 96, '철', { size: 12, w: 800 }));
};
const e10Cab = () => {
  const p = img('ind-cab4', 60, 0, 226, 92), t = ['t1', 't2', 't3', 't4'].map(k => p.at(k)), xs = [46, 130, 216, 300];
  let s = p.g;
  t.forEach(([x, y], i) => { s += line(x, y + 24, xs[i], 99, { c: C.soft, w: 0.9 }) + dot(x, y + 24, 1.6) + lab(xs[i], 110, `(${'가나다라'[i]}) ${['붉은색', '보라색', '청록색', '노란색'][i]}`, { size: 11.5 }); });
  return svg(346, 114, s);
};
const e11Ions = () => {
  const g = graph({ w: 324, h: 118, l: 28, r: 20, t: 18, b: 20, x0: 0, x1: 10, y0: 0, y1: 10, yname: '이온 수', nums: false });
  const { X, Y } = g;
  let s = g.g + path([[X(0), Y(4.5)], [X(10), Y(4.5)]], { c: C.ink, w: 2.2 }) + path([[X(0), Y(0)], [X(5), Y(4.5)], [X(10), Y(9)]], { c: RED, w: 2.2, dash: '7 4' }) + path([[X(0), Y(4.3)], [X(5), Y(0.2)], [X(10), Y(0.2)]], { c: BLUE, w: 2.6 });
  s += lab(X(9), Y(4.5) - 6, 'A', { size: 13 }) + lab(X(9.6), Y(8.6) - 6, 'B', { size: 13, fill: RED }) + lab(X(7.2), Y(0.2) - 6, 'C', { size: 13, fill: BLUE });
  s += LE(322, 114, '넣은 NaOH 수용액의 부피 →', N);
  return svg(324, 118, s);
};
const e12Temp = () => {
  const g = graph({ w: 324, h: 112, l: 28, r: 20, t: 18, b: 20, x0: 0, x1: 10, y0: 0, y1: 10, yname: '온도', nums: false });
  const { X, Y } = g;
  let s = g.g + path([[X(0), Y(2)], [X(5), Y(8)], [X(10), Y(3)]], { c: RED, w: 2.4 });
  s += line(X(5), Y(0), X(5), Y(8), { c: C.soft, dash: '3 3' }) + circ(X(5), Y(8), 4, RED, { stroke: '#fff' }) + lab(X(5) + 14, Y(8) + 2, '㉠', { size: 14 });
  s += LE(322, 108, '넣은 NaOH 수용액의 부피 →', N);
  return svg(324, 112, s);
};
const e13Field = () => svg(216, 130, img('field-acid', 2, 2, 212, 126).g);
const e14Four = () => {
  let s = '';
  [['candle', '(가) 초의 연소'], ['icepack', '(나) 냉찜질 팩'], ['cylinders', '(다) 산+염기'], ['ice-melt', '(라) 얼음 녹음']].forEach(([n, t], i) => {
    const x = i * 87.5;
    s += card(x + 0.5, 0.5, 83, 111) + img(n, x + 4, 4, 76, 86).g + lab(x + 42, 106, t, { size: 11 });
  });
  return svg(346, 112, s);
};
const e15Bound = () => {
  const p = img('strata-bound', 4, 2, 190, 108), b = p.at('boundaryR');
  return svg(259, 112, p.g + lead(b[0] - 4, b[1], 196, b[1]) + LS(198, b[1] + 4, '경계', { size: 12.5, w: 800 }) + LS(198, 26, '위', N) + LS(198, 98, '아래', N));
};
const e16Coal = () => {
  let s = cover('era-paleo', 0, 14, 92, 76, 0.4, 0.6).g + img('strata-coal', 126, 14, 90, 76).g + img('power', 250, 14, 96, 76).g;
  s += arw(94, 52, 124, 52, { w: 2.4, head: 8, half: 5 }) + lab(109, 44, '㉠', { size: 13 }) + arw(218, 52, 248, 52, { w: 2.4, head: 8, half: 5 }) + lab(233, 44, '㉡', { size: 13 });
  s += lab(46, 104, '고생대의 숲', { size: 11.5 }) + lab(171, 104, '석탄층', { size: 11.5 }) + lab(298, 104, '화력 발전소', { size: 11.5 });
  return svg(346, 112, s);
};
const e17Box = () => {
  const p = img('heatbox', 40, 0, 110, 112), l = p.at('lime'), f = p.at('food'), lid = p.at('lid');
  return svg(202, 112, p.g + lead(f[0], f[1], 152, 40) + LS(154, 38, '음식', { size: 12, w: 800 }) + lead(l[0] + 6, l[1] - 6, 40, 92) + LE(38, 90, '산화', { size: 11.5 }) + LE(38, 104, '칼슘', { size: 11.5 }) + lead(lid[0] + 2, lid[1], 40, 16) + LE(38, 20, '뚜껑', { size: 11.5 }));
};

// ── 도전 문제
const x5Range = () => {
  const X = v => 42 + (5.4 - v) / 5.4 * 186;
  let s = '';
  [[5.4, 2.5, '고생대', '#e4f0dc'], [2.5, 0.66, '중생대', '#fbeccb'], [0.66, 0, '신생대', '#f8ded7']].forEach(([a, b, t, f]) => { s += rect(X(a), 24, X(b) - X(a), 196, f) + L((X(a) + X(b)) / 2, 18, t, { size: t === '신생대' ? 10.5 : 11.5, w: 800 }); });
  [['A', 5, 3.5], ['B', 4, 3], ['C', 2.5, 1], ['D', 0.66, 0]].forEach(([k, a, b], i) => { const y = 36 + i * 44; s += LE(34, y + 13, k, { size: 14, w: 800 }) + rect(X(a), y, X(b) - X(a), 18, '#7d8fa9', { stroke: C.ink, sw: 1, rx: 3 }); });
  for (const [v, t] of [[5, '5'], [4, '4'], [3, '3'], [2, '2'], [1, '1'], [0, '0']]) s += line(X(v), 220, X(v), 224) + L(X(v), 237, t, N);
  s += line(X(5.4), 220, X(0), 220, { w: 1.2 }) + L(132, 255, '시간(억 년 전)', N);
  // 지층 기둥
  const col = ['#9c948a', '#a9805c', '#cfae78', '#dcc896'];
  [['Ⅰ', 'A, B'], ['Ⅱ', 'B'], ['Ⅲ', 'C'], ['Ⅳ', 'D']].forEach(([k, f], i) => { const y = 176 - i * 48; s += rect(268, y, 84, 48, col[i], { stroke: C.ink, sw: 1 }) + lab(280, y + 29, k, { size: 14 }) + rect(296, y + 12, 50, 24, '#fff', { rx: 4 }) + lab(321, y + 29, f, { size: 13 }); });
  s += lab(310, 18, '지층과 화석', { size: 11.5 }) + L(310, 242, '(아래가 먼저)', N);
  return svg(360, 262, s);
};
const x5Metal = () => {
  const panel = (x, k, ions, solids) => {
    let o = lab(x + 54, 14, k, { size: 13 }) + tank(x, 24, 108, 168, { water: 0.92 });
    ions.forEach(([a, b, t]) => { o += atom(x + a, b, { A: 'A²⁺', B: 'B⁺', C: 'Zn' }[t], 13, { label: t }); });
    solids.forEach(([a, b, t]) => { o += atom(x + a, b, { A: 'Mg', B: 'Cu', C: 'O' }[t], 10.5, { label: t }); });
    return o;
  };
  const bottom = (list, t) => list.map((n, i) => [14 + (i % 5) * 20, 178 - Math.floor(i / 5) * 21, t[i] ?? t[0]]);
  let s = panel(4, '(가)', [[24, 56, 'B'], [62, 48, 'B'], [90, 82, 'B'], [40, 98, 'B'], [70, 126, 'B'], [24, 144, 'B']], bottom([1, 2, 3, 4], ['A']));
  s += panel(126, '(나)', [[28, 60, 'A'], [78, 90, 'A'], [40, 124, 'A']], bottom([1, 2, 3, 4, 5, 6, 7], ['B', 'B', 'B', 'B', 'B', 'B', 'A']));
  s += panel(248, '(다)', [[32, 66, 'C'], [76, 110, 'C']], bottom([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ['B', 'B', 'B', 'B', 'B', 'B', 'A', 'A', 'A', 'A']));
  s += arw(113, 108, 124, 108, { w: 2.2, head: 7, half: 5 }) + arw(235, 108, 246, 108, { w: 2.2, head: 7, half: 5 });
  s += L(180, 212, '위쪽의 큰 입자는 용액 속 이온, 바닥의 작은 입자는 금속이다.', { size: 11.5 }) + L(180, 230, '(가) A를 막 넣음 → (나) 반응 끝 → (다) C를 넣은 뒤 반응 끝', { size: 11.5, fill: C.soft });
  return svg(360, 238, s);
};
const x5Oxygen = () => {
  let s = '';
  const panel = (y, name, shot, title, eq) => {
    let o = card(1, y, 344, 94) + (shot === 'leaf-sun' ? cover('leaf-sun', 6, y + 6, 98, 82, 0.3, 0.55).g : img(shot, 6, y + 6, 98, 82).g);
    o += lab(226, y + 26, title, { size: 13 });
    eq.forEach((t, i) => { o += L(226, y + 52 + i * 20, t, { size: 12.5 }); });
    return o;
  };
  s += panel(2, '', 'leaf-sun', '광합성', ['이산화 탄소 + 물', '→ 포도당 + 산소']);
  s += panel(101, '', 'campfire', '화석 연료의 연소', ['연료 + 산소', '→ 이산화 탄소 + 물']);
  s += panel(200, '', 'furnace', '철의 제련', ['산화 철 + 일산화 탄소', '→ 철 + 이산화 탄소']);
  return svg(346, 296, s);
};
const x5Islands = () => {
  let s = '';
  const tbl = (x, y, head, rows, w) => {
    const cw = w / head.length;
    let o = '';
    [head, ...rows].forEach((r, i) => r.forEach((t, j) => { o += rect(x + j * cw, y + i * 20, cw, 20, i === 0 ? '#efe7d3' : '#fff', { stroke: C.line, sw: 1 }) + L(x + j * cw + cw / 2, y + i * 20 + 14, t, { size: 11.5, w: i === 0 ? 800 : 600 }); }));
    return o;
  };
  s += LS(2, 13, '새 종별 개체 수(마리)', { size: 12, w: 800 });
  s += tbl(2, 20, ['섬', '흰 참새', '박새', '딱새', '직박구리'], [['P', '10', '10', '10', '10'], ['Q', '30', '5', '5', '0']], 342);
  const g = graph({ x: 0, y: 84, w: 346, h: 127, l: 46, r: 16, t: 24, b: 30, x0: 7, x1: 13, y0: 0, y1: 10, yname: 'Q섬 흰 참새의 개체 수', nums: false });
  const { X, Y } = g;
  s += g.g;
  [[8, 2], [9, 6], [10, 10], [11, 8], [12, 4]].forEach(([v, n]) => { s += rect(X(v - 0.35), Y(n), X(0.7) - X(0), Y(0) - Y(n), '#9fc0e6', { stroke: C.ink, sw: 0.9 }) + L(X(v), Y(0) + 14, String(v), N) + L(X(v), Y(n) - 4, String(n === 10 ? 10 : n / 1), { size: 11, w: 700 }); });
  s += LE(344, 208, '부리 두께(mm)', N);
  return svg(346, 211, s);
};
const x5Temp = () => {
  const g = graph({ w: 324, h: 214, l: 34, r: 40, t: 26, b: 30, x0: 0, x1: 10, y0: 0, y1: 10, yname: '온도', nums: false });
  const { X, Y } = g;
  let s = g.g + arw(X(10), Y(0), X(10), Y(10) - 9, { w: 1.3, head: 6, half: 3 }) + LE(322, 12, 'H⁺의 수', N);
  s += path([[X(0), Y(2)], [X(5), Y(8.4)], [X(10), Y(4)]], { c: RED, w: 2.4 }) + path([[X(0), Y(7)], [X(5), Y(0.15)], [X(10), Y(0.15)]], { c: BLUE, w: 2.4, dash: '7 4' });
  s += line(X(5), Y(0), X(5), Y(8.4), { c: C.soft, dash: '2 3' });
  s += lab(X(8.6), Y(5.3) - 8, '온도', { fill: RED }) + lab(X(1.6), Y(6) + 2, 'H⁺의 수', { fill: BLUE, anchor: 'start' });
  s += LE(322, 210, '넣은 KOH 수용액의 부피 →', N);
  return svg(324, 214, s);
};

export const FIGQ = {
  i1Cards, t1Strata, t2Range, t3Family, d1Cond, d1Four, d1Twin, d2Scenes, d2Ozone, d2Clock, d2Cause, d2Family, d3Layers, d3Coal,
  x1Column, x1Bars, x1Family, x1Oxygen, x1Peak, x1Radiate, x1Lime,
  i2Catch, t4Spray, t5Beak, d4Cause, d4Order, d4Pill, d5Levels, d5Road, d5Seed, d5Curve, d6Farm, d6Eco,
  x2Curve, x2Beak, x2Lizard, x2Plate, x2Banana, x2Alien, x2Bridge, x2Strata,
  i3Silver, i4Oxide, t6Zinc, t7Zinc, t8Nails, d7Burn, d7Silver, d7Model, d8Leaf, d8Furnace, d8Warmer, d8Mass, d9Mg, d9Apple, d9Sun,
  x3Model, x3Graph, x3Pipe, x3Rust, x3Cycle, x3Chain, x3Ore, x3Ship,
  i5Mix, i5Graph, i6Heater, t10Ions, t11Temp, t12Heat, d10Cond, d11pH, d11Beaker, d12Beaker, d12Temp, d13Life, d13Frost, d13Drop, d13Kimchi,
  x4Beaker, x4Temp, x4Ions, x4Lake, x4Typhoon, x4Cups, x4Cycle, stTree, steamIr,
  e1Coral, e2Cols, e3Family, e4Track, e5Var, e6Resist, e7Model, e8Metal, e9Zinc, e10Cab, e11Ions, e12Temp, e13Field, e14Four, e15Bound, e16Coal, e17Box,
  x5Range, x5Metal, x5Oxygen, x5Islands, x5Temp,
};
