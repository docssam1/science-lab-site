// 1-2 2단원 유형·내신·실력·평가·도전·고등·읽기 그림. 답이 되는 값이나 변화는 그리지 않는다.
import { C, svg, SHOTS, fit, GR, RED, GRID, GAS, METAL, L, LS, LE, line, path, poly, rect, circle, dot, lead, arr, dimV, dimH, particle, gas, weight, cylinder, graph, curve } from './m12-u02.fig-lib.js';

const two = (x1, x2, y) => L(x1, y, '(가)') + L(x2, y, '(나)');
// 직육면체(앞면 w×h, 안쪽 깊이 d), 바닥 왼쪽 앞 (x, y)
const box3 = (x, y, w, h, d, f = '#dcae74') => {
  const ox = d * 0.55, oy = d * 0.38;
  return poly([[x, y - h], [x + ox, y - h - oy], [x + w + ox, y - h - oy], [x + w, y - h], [x, y - h]], { fill: '#f0d3a5' }) + poly([[x + w, y - h], [x + w + ox, y - h - oy], [x + w + ox, y - oy], [x + w, y], [x + w, y - h]], { fill: '#b98b52' }) + rect(x, y - h, w, h, f);
};
const t1Blocks = () => {
  let o = line(4, 96, 296, 96, { w: 2 });
  o += box3(26, 96, 90, 46, 34) + L(71, 78, '60 N') + dimH(108, 26, 116) + L(71, 124, '0.3 m', { size: 12 }) + line(120, 101, 139, 88, { w: 1 }) + LS(127, 110, '0.2 m', { size: 12 }) + L(30, 24, '(가)');
  o += box3(196, 96, 60, 46, 18) + L(226, 78, '40 N') + dimH(108, 196, 256) + L(226, 124, '0.2 m', { size: 12 }) + line(260, 101, 270, 94, { w: 1 }) + LS(261, 116, '0.1 m', { size: 12 }) + L(196, 24, '(나)');
  return svg(300, 132, o);
};
const t2Boxes = () => {
  let o = '';
  [['(가)', 6], ['(나)', 12], ['(다)', 9]].forEach(([k, n], i) => { const x = 6 + i * 100; o += rect(x, 6, 88, 92, GAS, { sw: 2.2 }) + gas(x, 6, 88, 92, n, 7, 3 + i * 5) + L(x + 44, 118, k); });
  return svg(300, 126, o);
};
const sponge = (x, y, w, h = 30) => rect(x, y, w, h, '#f2cf4e', { c: '#8a6a14', rx: 4 }) + [0.12, 0.3, 0.47, 0.66, 0.84].map((q, i) => dot(x + w * q, y + h * (i % 2 ? 0.68 : 0.36), 2, '#c9981f')).join('');
const n1Desk = () => {
  let o = '';
  [['(가)', 1, 70], ['(나)', 1, 35], ['(다)', 2, 70], ['(라)', 2, 35]].forEach(([k, n, pw], i) => {
    const cx = 80 + (i % 2) * 160, base = 80 + Math.floor(i / 2) * 134;
    o += sponge(cx - 55, base, 110) + rect(cx - pw / 2, base - 8, pw, 8, '#b98b52', { sw: 1.2 });
    for (let j = 0; j < n; j++) o += weight(cx, base - 8 - j * 27, 54, 22) + L(cx, base - 14 - j * 27, '500 g', { size: 13 });
    o += L(cx, base + 50, `${k} 판 ${pw > 40 ? 100 : 25} cm²`, { size: 15 });
  });
  return svg(320, 270, o);
};
const balloonShape = (cx, cy, R, fill = '#fbe4e1', c = '#b9352e') => path(`M${cx - 5} ${cy + R}L${cx - 8} ${cy + R + 10}H${cx + 8}L${cx + 5} ${cy + R}`, { fill: '#e9807a', c }) + circle(cx, cy, R, fill, { c, sw: 2.4 });
const pump = (x, y) => rect(x - 9, y - 46, 18, 46, '#d9732e', { rx: 3 }) + rect(x - 2.5, y - 66, 5, 20, METAL, { sw: 1 }) + rect(x - 16, y - 72, 32, 7, '#46534c', { rx: 3 }) + rect(x - 18, y, 36, 7, '#46534c', { rx: 2 });
const n1Balloon = () => {
  let o = balloonShape(58, 80, 30) + gas(37, 59, 42, 42, 6, 4, 4) + balloonShape(176, 60, 50) + gas(141, 25, 70, 70, 14, 4, 8);
  o += pump(268, 122) + path('M259 118C236 124 196 138 176 120', { c: '#2c2b29', w: 4 }) + two(58, 176, 148);
  return svg(300, 156, o);
};
const person = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + circle(0, -66, 9, '#f0c8a0') + path('M0 -57V-28M0 -28L-9 0M0 -28L9 0M0 -50L-14 -34M0 -50L14 -34', { c: '#2f5d7a', w: 6 }) + '</g>';
const n1Ice = () => {
  const ice = x => rect(x, 82, 130, 10, '#dff3fb', { c: '#5b8fb0' }) + rect(x, 92, 130, 18, '#8cc3e6', { c: '#5b8fb0' });
  let o = ice(10) + ice(160) + person(75, 82);
  o += circle(190, 70, 9, '#f0c8a0') + path('M200 76H244M244 76L272 77M204 76L190 80', { c: '#2f5d7a', w: 8 });
  return svg(300, 134, o + two(75, 225, 128));
};
const n1Feet = () => {
  const sole = x => path(`M${x} 12C${x + 20} 10 ${x + 24} 30 ${x + 19} 46C${x + 15} 58 ${x + 18} 66 ${x + 16} 78C${x + 13} 94 ${x - 13} 94 ${x - 15} 78C${x - 17} 64 ${x - 22} 46 ${x - 19} 30C${x - 17} 16 ${x - 10} 12 ${x} 12Z`, { fill: '#e7d9bd', w: 1.8 }) + L(x, 52, '0.02 m²', { size: 11.5 });
  let o = sole(60) + sole(130) + L(95, 108, '위에서 본 두 발바닥', { size: 12 });
  o += line(178, 86, 290, 86, { w: 2 }) + person(230, 86, 1) + arr(262, 30, 262, 82) + LS(268, 56, '500 N');
  return svg(316, 118, o);
};
const n1Stack = () => {
  let o = line(20, 118, 280, 118, { w: 2 }) + box3(104, 118, 76, 40, 30) + L(142, 104, '60 N');
  o += rect(112, 24, 76, 48, 'none', { dash: '5 4', c: C.soft }) + L(150, 55, '?', { size: 18 });
  o += lead(176, 112, 204, 100) + LS(208, 96, '바닥 넓이', { size: 12 }) + LS(208, 112, '0.04 m²', { size: 12 });
  return svg(300, 130, o);
};
const n1Blow = () => {
  let o = path('M14 30C40 26 62 40 64 56L76 66L66 70C74 72 74 76 66 77C74 80 72 86 64 86C66 98 50 104 34 100L30 122H6', { fill: '#f0c8a0', w: 1.6 }) + dot(46, 52, 2.6);
  o += rect(66, 72, 30, 8, '#e9807a', { c: '#b9352e', sw: 1.2 }) + path('M96 72C106 40 150 22 186 36C220 50 220 104 186 116C150 130 106 112 96 80Z', { fill: '#fbe4e1', c: '#b9352e', w: 2.4 });
  return svg(232, 132, o);
};
const n1Tank = () => {
  const tank = x => rect(x, 24, 96, 90, GAS, { sw: 2.6, rx: 8 }) + rect(x + 36, 14, 24, 10, '#8a94a3', { sw: 1.2 });
  let o = tank(12) + gas(12, 24, 96, 90, 8, 8, 6) + arr(116, 70, 158, 70, { c: C.ink, w: 2.4 });
  o += tank(166) + L(214, 74, '?', { size: 20 }) + pump(300, 108) + path('M291 100C272 116 280 60 262 70', { c: '#2c2b29', w: 3.6 }) + L(60, 132, '처음', { size: 12.5 }) + L(240, 132, '공기를 더 넣음', { size: 12.5 });
  return svg(326, 140, o);
};
// 3D 못 하나 / 못 판 위의 풍선, 위에 같은 책
const d1Nail = () => {
  const k = 34, base = 186, s1 = SHOTS['nail-one'], s2 = SHOTS['nail-bed'];
  const a = fit('nail-one', 6, base - s1.h * k, s1.w * k, s1.h * k), b = fit('nail-bed', 170, base - s2.h * k, s2.w * k, s2.h * k);
  // 같은 책 한 권(옆에서 본 모습)
  const book = (cx, y) => rect(cx - 46, y - 18, 92, 18, '#2f6b4a', { rx: 3 }) + rect(cx - 41, y - 13, 87, 9, '#fffdf4', { sw: 0.8 }) + line(cx - 30, y - 8.5, cx + 46, y - 8.5, { c: '#c9bda2', w: 0.8 });
  const x1 = 6 + s1.w * k * 0.49, x2 = 170 + s2.w * k * 0.53;
  return svg(328, 214, a.g + b.g + book(x1, base - s1.h * k + 3) + book(x2, base - s2.h * k + s2.h * k * 0.07) + LS(x1 + 20, base - s1.h * k - 20, '책', { size: 12 }) + LS(x2 + 20, base - s2.h * k - 14, '책', { size: 12 }) + two(x1, x2, 208));
};
const d1Strap = () => {
  const back = (x, w) => circle(x, 28, 17, '#4a362a') + path(`M${x - 40} 120V70Q${x - 38} 48 ${x - 12} 48H${x + 12}Q${x + 38} 48 ${x + 40} 70V120Z`, { fill: '#7fa8c4' }) + path(`M${x - 24} 49L${x + 26} 104`, { c: '#5a3a22', w }) + rect(x + 14, 92, 46, 32, '#c9a46a', { rx: 6 });
  let o = back(72, 3) + back(214, 15);
  return svg(300, 146, o + L(72, 142, '가는 끈') + L(214, 142, '넓은 띠'));
};
const d1Pack = () => {
  const quilt = (x, y, w, h) => path(`M${x} ${y + h}C${x - 8} ${y + h * 0.4} ${x + 8} ${y} ${x + w * 0.25} ${y + 6}Q${x + w * 0.5} ${y - 6} ${x + w * 0.75} ${y + 6}C${x + w - 8} ${y} ${x + w + 8} ${y + h * 0.4} ${x + w} ${y + h}Z`, { fill: '#e7b6b0' }) + path(`M${x + 8} ${y + h * 0.45}H${x + w - 8}M${x + 6} ${y + h * 0.72}H${x + w - 6}`, { c: '#a86660', w: 1.1 });
  let o = line(4, 104, 316, 104, { w: 2 }) + rect(12, 34, 112, 70, '#eaf4f8', { c: '#5b8fb0', rx: 10 }) + quilt(20, 42, 96, 60);
  o += rect(152, 66, 112, 38, '#eaf4f8', { c: '#5b8fb0', rx: 8 }) + quilt(160, 72, 96, 30);
  o += rect(286, 70, 26, 30, '#d9732e', { rx: 8 }) + path('M264 80C276 72 278 80 286 82', { c: '#2c2b29', w: 4 }) + dot(292, 102, 5) + dot(308, 102, 5);
  return svg(320, 128, o + L(68, 122, '빼기 전', { size: 12.5 }) + L(208, 122, '청소기를 연결함', { size: 12.5 }));
};
const t3Graph = () => {
  const g = graph({ xm: 5, ym: 80, ys: 10, yl: 20, xname: '압력(기압)', yname: '부피(mL)' });
  let o = g.g + curve(g, x => 80 / x, 1, 5, { c: GR });
  for (const [x, y, n] of [[1, 80, 'A'], [2, 40, 'B'], [4, 20, 'C']]) o += circle(g.X(x), g.Y(y), 3.8, C.ink) + LS(g.X(x) + 6, g.Y(y) - 6, n);
  return svg(280, 210, o);
};
const t4Cyl = () => {
  let o = '';
  [[75, 96, '(가)', 3], [225, 52, '(나)', 3]].forEach(([cx, hg, k, s]) => { o += cylinder(cx, 112, 100, hg, 106) + gas(cx - 50, 112 - hg, 100, hg, 10, 7, s) + L(cx, 134, k); });
  return svg(300, 142, o);
};
const n2Piston = () => {
  let o = '';
  [[75, 78, 1, '(가)'], [225, 40, 3, '(나)']].forEach(([cx, hg, n, k]) => { o += cylinder(cx, 160, 84, hg, 100); for (let i = 0; i < n; i++) o += weight(cx, 160 - hg - 8 - i * 20, 44, 15); o += L(cx, 182, k); });
  return svg(300, 190, o);
};
const n2Model = () => {
  let o = '';
  [[75, 52, '(가)'], [225, 104, '(나)']].forEach(([cx, hg, k]) => { o += cylinder(cx, 116, 100, hg, 112) + gas(cx - 50, 116 - hg, 100, hg, 10, 6, 5) + L(cx, 138, k); });
  return svg(300, 146, o);
};
const n2Graph = () => {
  const g = graph({ xm: 4, ym: 12, ys: 2, xname: '압력(기압)', yname: '부피(L)' });
  let o = g.g + curve(g, x => 12 / x, 1, 4, { c: GR });
  for (const [x, y, n] of [[1, 12, 'A'], [2, 6, 'B'], [3, 4, 'C']]) o += circle(g.X(x), g.Y(y), 3.8, C.ink) + LS(g.X(x) + 6, g.Y(y) - 6, n);
  return svg(280, 210, o);
};
const d2Graph = () => {
  const g = graph({ xm: 4, ym: 120, ys: 10, yl: 30, h: 230, xname: '압력(기압)', yname: '부피(mL)' });
  let o = g.g + curve(g, x => 90 / x, 0.8, 4, { c: GR }) + curve(g, x => 60 / x, 0.55, 4, { c: C.ink, dash: '7 4' });
  for (const x of [1, 2, 3]) o += circle(g.X(x), g.Y(90 / x), 3.6, GR, { sw: 0.8 }) + circle(g.X(x), g.Y(60 / x), 3.6, C.ink);
  o += LS(g.X(1.12), g.Y(90) - 4, '(가)') + LE(g.X(0.92), g.Y(55), '(나)');
  return svg(280, 230, o);
};
const jar = (cx) => path(`M${cx - 52} 118V58C${cx - 52} 12 ${cx + 52} 12 ${cx + 52} 58V118`, { fill: '#eef7fb', c: '#5b8fb0', w: 2.2 }) + circle(cx, 21, 6, '#c6ccd4') + rect(cx - 62, 118, 124, 10, '#46534c', { rx: 3 });
const d2Jar = () => {
  let o = jar(75) + balloonShape(75, 90, 17) + jar(215) + circle(215, 84, 30, 'none', { dash: '5 4', c: C.soft }) + L(215, 91, '?', { size: 20 });
  o += path('M277 123C292 123 292 100 292 96', { c: '#2c2b29', w: 3.6 }) + pump(292, 96) + L(75, 148, '(가) 빼기 전', { size: 12.5 }) + L(215, 148, '(나) 뺀 뒤', { size: 12.5 });
  return svg(318, 156, o);
};
const drawPair = (left, rightTitle) => {
  let o = left + L(75, 124, '(가)') + L(225, 124, '(나)');
  return svg(300, 132, o + rightTitle);
};
const d2Draw = () => drawPair(cylinder(75, 106, 84, 96, 102) + gas(33, 10, 84, 96, 6, 7, 4), cylinder(225, 106, 84, 48, 102));
const d3Draw = () => drawPair(cylinder(75, 106, 84, 88, 100) + gas(33, 18, 84, 88, 6, 14, 6), cylinder(225, 106, 84, 58, 100));
const t5Graph = () => {
  const g = graph({ xm: 100, ym: 150, xs: 20, ys: 30, xname: '온도(°C)', yname: '부피(mL)' });
  let o = g.g + poly([[g.X(0), g.Y(91)], [g.X(27), g.Y(100)], [g.X(87), g.Y(120)]], { c: GR, w: 2.6 });
  o += LE(g.X(0) - 6, g.Y(91) + 4, '91', { size: 11.5 });
  for (const [x, y, n] of [[27, 100, 'A'], [87, 120, 'B']]) o += line(g.X(0), g.Y(y), g.X(x), g.Y(y), { dash: '3 3', w: 1, c: C.soft }) + line(g.X(x), g.Y(y), g.X(x), g.Y(0), { dash: '3 3', w: 1, c: C.soft }) + circle(g.X(x), g.Y(y), 3.8, C.ink) + L(g.X(x), g.Y(y) - 9, `${n}(${x}, ${y})`, { size: 12 });
  return svg(280, 210, o);
};
const t6Life = () => {
  let o = '';
  const cell = (dx, dy, g) => `<g transform="translate(${dx} ${dy})">${g}</g>`;
  // (가) 랩을 씌운 국 그릇
  const ga = path('M16 58Q20 104 60 104Q100 104 104 58Z', { fill: '#e9dcc4' }) + path('M20 66Q30 96 60 96Q90 96 100 66Z', { fill: '#e0a15c', c: 'none', w: 0 }) + path('M12 56Q60 78 108 56', { c: '#3b8fc4', w: 2.6 }) + path('M12 56l2 8M108 56l-2 8', { c: '#3b8fc4', w: 2 });
  // (나) 끝을 막은 주사기
  const na = rect(162, 34, 36, 70, '#eef7fb') + rect(172, 104, 16, 9, '#6b4a3a') + rect(164, 62, 32, 7, '#46534c') + rect(177, 16, 6, 46, METAL, { sw: 1 }) + rect(160, 10, 40, 7, '#46534c', { rx: 2 }) + arr(212, 18, 212, 58, { c: C.ink, w: 2.4 });
  // (다) 찌그러진 페트병
  const da = path('M290 26H306V38C318 44 322 52 320 60C304 70 306 78 320 86V106Q298 114 276 106V60C274 52 278 44 290 38Z', { fill: '#eaf4f8', c: '#3b8fc4', w: 2 }) + rect(289, 18, 18, 8, '#2f6b4a') + path('M250 40h14M246 56h16M250 72h14', { c: '#7fb8da', w: 0 });
  // (라) 올라가는 풍선
  const ra = circle(420, 46, 30, '#fbe4e1', { c: '#b9352e', sw: 2.2 }) + path('M420 76q8 12 -2 22t2 16', { c: C.ink, w: 1.2 }) + circle(384, 98, 14, 'none', { c: C.soft, dash: '4 3' }) + arr(390, 84, 397, 70, { c: C.ink, w: 2 });
  // 두 줄 두 칸. 글자는 작은 칸에서도 읽히게
  o += cell(15, -4, ga) + cell(37, -4, na) + cell(-223, 130, da) + cell(-185, 126, ra);
  o += line(150, 8, 150, 252, { c: GRID }) + line(8, 130, 292, 130, { c: GRID });
  o += L(70, 122, '(가) 식은 국 그릇', { size: 14 }) + L(222, 122, '(나) 주사기 누르기', { size: 14 }) + L(78, 250, '(다) 냉장고에서 꺼낸 병', { size: 13 }) + L(222, 250, '(라) 올라가는 풍선', { size: 14 });
  return svg(300, 258, o);
};
const flaskIn = (cx, by, R, tubeTop = 14) => rect(cx - 6, tubeTop, 12, by - 2 * R - tubeTop + 8, '#eef7fb', { sw: 1.6 }) + circle(cx, by - R, R, GAS, { sw: 2 }) + rect(cx - 9, by - 2 * R - 5, 18, 9, '#6b4a3a', { sw: 1 });
const n3Pipette = () => {
  const drop = cx => rect(cx - 4.5, 46, 9, 13, 'none', { dash: '3 2', c: '#2f7dd1', sw: 1.6 });
  let o = flaskIn(75, 140, 32) + drop(75) + hand(40, 112, 1) + hand(110, 112, -1);
  o += flaskIn(225, 140, 32) + drop(225) + [[186, 126], [200, 134], [236, 134], [250, 126], [218, 138]].map(([x, y]) => rect(x, y, 16, 14, '#d9f2fa', { c: '#3b8fc4', sw: 1.2, rx: 3 })).join('');
  o += lead(232, 52, 252, 40) + LS(246, 32, '처음 방울', { size: 12 }) + L(75, 170, '(가) 손으로 감쌈', { size: 12.5 }) + L(225, 170, '(나) 얼음에 댐', { size: 12.5 });
  return svg(312, 178, o);
};
const hand = (x, y, flip = 1) => `<g transform="translate(${x} ${y}) scale(${flip} 1)">` + path('M26 -20C6 -24 -8 -12 -6 2C-7 12 -2 20 6 22L12 36L32 32L26 14C32 2 32 -10 26 -20Z', { fill: '#f0c8a0', w: 1.3 }) + [-12, -2, 8].map(v => path(`M-5 ${v}q8 -1 15 2`, { c: '#a9794f', w: 1.1 })).join('') + '</g>';
const n3Graph = () => {
  const g = graph({ xm: 100, ym: 80, xs: 20, ys: 10, yl: 20, xname: '온도(°C)', yname: '부피(mL)' });
  let o = g.g + line(g.X(0), g.Y(45.5), g.X(87), g.Y(60), { c: GR, w: 2.6 });
  for (const [x, y, n] of [[5, 46.33, 'A'], [87, 60, 'B']]) o += circle(g.X(x), g.Y(y), 3.8, C.ink) + L(g.X(x) + 2, g.Y(y) - 9, n);
  return svg(280, 210, o);
};
const n3Model = () => {
  let o = '';
  [[75, 56, 6, '(가)'], [225, 100, 17, '(나)']].forEach(([cx, hg, tail, k]) => { o += cylinder(cx, 114, 100, hg, 110) + gas(cx - 50, 114 - hg, 100, hg, 9, tail, 12) + L(cx, 136, k); });
  return svg(300, 144, o);
};
const d3Graph = () => {
  const g = graph({ xm: 100, ym: 160, xs: 20, ys: 20, yl: 40, h: 230, xname: '온도(°C)', yname: '부피(mL)' });
  const f = x => 91 + 29 * x / 87;
  let o = g.g + line(g.X(0), g.Y(91), g.X(87), g.Y(120), { c: GR, w: 2.6 }) + line(g.X(0), g.Y(45.5), g.X(87), g.Y(60), { w: 2.6, dash: '7 4' });
  for (const [x, y] of [[0, 91], [87, 120], [0, 45.5], [87, 60]]) o += circle(g.X(x), g.Y(y), 3.6, C.ink) + (x ? LS(g.X(x) + 3, g.Y(y) - 7, y, { size: 11.5 }) : LS(g.X(x) + 3, g.Y(y) - 7, y, { size: 11.5 }));
  o += L(g.X(45), g.Y(f(45)) - 10, '(가)') + L(g.X(45), g.Y(52) - 10, '(나)');
  return svg(280, 230, o);
};
const d3Drop = () => {
  const drop = cx => rect(cx - 4.5, 38, 9, 13, '#2f7dd1', { c: 'none', sw: 0 });
  let o = flaskIn(80, 140, 26) + drop(80) + flaskIn(220, 140, 42) + drop(220) + line(86, 45, 214, 45, { dash: '4 3', w: 1, c: C.soft }) + L(150, 36, '같은 높이', { size: 12 });
  return svg(300, 166, o + two(80, 220, 160));
};
const d3Bowls = () => {
  const s = SHOTS.bowls, w = 260, h = Math.round(w * s.h / s.w), p = fit('bowls', 46, 0, w, h);
  const [ix, iy] = p.at('cold'), [ox, oy] = p.at('hot');
  return svg(352, h + 6, p.g + lead(ix, iy, 44, 16) + LS(2, 14, '찬물') + lead(ox, oy, 310, h - 14) + LE(350, h - 18, '뜨거운 물'));
};
const d3Lid = () => {
  let o = path('M70 56Q76 122 150 122Q224 122 230 56Z', { fill: '#eaf4f8', c: '#5b8fb0', w: 2.2 }) + path('M76 74Q88 114 150 114Q212 114 224 74Z', { fill: '#e0a15c', c: 'none', w: 0 });
  o += rect(60, 46, 180, 12, '#2f6b4a', { rx: 5 }) + rect(126, 36, 48, 10, '#46534c', { rx: 4 }) + path('M130 30q-8 -8 0 -16t0 -12M170 30q-8 -8 0 -16t0 -12', { c: '#9aa49e', w: 2 });
  return svg(336, 130, o + lead(212, 90, 250, 100) + LS(254, 104, '뜨거운 국', { size: 12 }));
};
const stepGraph = () => {
  const g = graph({ w: 340, h: 210, l: 40, x0: -300, xm: 100, ym: 40, xs: 100, ys: 10, xname: '온도(°C)', yname: '부피(mL)' });
  let o = g.g + line(g.X(0), g.Y(27.3), g.X(100), g.Y(37.3), { c: GR, w: 2.6 }) + line(g.X(-273), g.Y(0), g.X(0), g.Y(27.3), { c: GR, w: 2.4, dash: '7 4' });
  o += circle(g.X(0), g.Y(27.3), 3.6, GR) + LE(g.X(0) - 6, g.Y(27.3) - 6, '27.3', { size: 11.5 }) + circle(g.X(100), g.Y(37.3), 3.6, GR) + L(g.X(100) - 6, g.Y(37.3) - 8, '37.3', { size: 11.5 });
  o += circle(g.X(-273), g.Y(0), 3.8, '#fff', { c: GR, sw: 2 }) + lead(g.X(-273), g.Y(0) - 4, g.X(-250), g.Y(12)) + L(g.X(-240), g.Y(14), '−273 °C', { size: 12 });
  return svg(340, 210, o);
};
const steamBalloon = () => {
  const a = fit('montgolfier', 10, 0, 220, 216), b = fit('charles', 250, 0, 220, 216);
  return svg(480, 236, a.g + b.g + L(120, 232, '열기구') + L(360, 232, '수소 기구'));
};
const exSkate = () => {
  let o = line(6, 100, 144, 100, { w: 2 }) + line(156, 100, 294, 100, { w: 2 });
  o += path('M34 26H92Q104 30 106 52V66H34Z', { fill: '#7fa8c4' }) + rect(40, 66, 58, 8, '#46534c') + rect(48, 74, 6, 18, METAL, { sw: 1 }) + rect(86, 74, 6, 18, METAL, { sw: 1 }) + rect(32, 92, 76, 8, '#8a94a3', { sw: 1.2, rx: 3 });
  o += path('M172 58H262Q284 60 284 84Q276 70 262 72H172Z', { fill: '#c9593f' }) + rect(186, 72, 8, 16, '#8a5a3a') + rect(246, 72, 8, 16, '#8a5a3a') + rect(170, 88, 100, 12, '#b98b52', { rx: 3 });
  // 바닥면을 크게
  o += rect(24, 122, 92, 4, '#8a94a3', { sw: 1.2 }) + rect(172, 116, 96, 22, '#b98b52', { rx: 3 }) + L(70, 152, '스케이트 날의 바닥', { size: 15 }) + L(220, 154, '눈썰매의 바닥', { size: 15 });
  return svg(300, 162, o);
};
const exBoxes = () => {
  let o = '';
  [[78, 6, '(가)'], [222, 18, '(나)']].forEach(([cx, tail, k]) => { o += rect(cx - 60, 6, 120, 98, GAS, { sw: 2.2 }) + gas(cx - 60, 6, 120, 98, 8, tail, 3) + L(cx, 124, k); });
  return svg(300, 132, o);
};
const exPV = () => {
  const g = graph({ xm: 5, ym: 60, ys: 10, xname: '압력(기압)', yname: '부피(mL)' });
  let o = g.g + curve(g, x => 48 / x, 0.85, 5, { c: GR });
  for (const x of [1, 2, 3, 4]) o += circle(g.X(x), g.Y(48 / x), 3, GR);
  o += circle(g.X(1), g.Y(48), 4, C.ink) + circle(g.X(3), g.Y(16), 4, C.ink) + LS(g.X(1) + 7, g.Y(48) - 3, '(가)(1, 48)', { size: 12 }) + LS(g.X(3) - 2, g.Y(16) - 10, '(나)(3, 16)', { size: 12 });
  return svg(280, 210, o);
};
const exTV = () => {
  const g = graph({ xm: 100, ym: 80, xs: 20, ys: 10, yl: 20, xname: '온도(°C)', yname: '부피(mL)' });
  let o = g.g + line(g.X(0), g.Y(54.6), g.X(87), g.Y(72), { c: GR, w: 2.6 });
  o += circle(g.X(0), g.Y(54.6), 3.4, C.ink) + LS(g.X(0) + 3, g.Y(54.6) - 8, '54.6', { size: 11.5 }) + circle(g.X(87), g.Y(72), 3.4, C.ink) + L(g.X(87), g.Y(72) - 8, '(87, 72)', { size: 11.5 });
  o += circle(g.X(27), g.Y(60), 4.2, '#fff', { sw: 2 }) + L(g.X(27), g.Y(60) - 9, '㉠') + L(g.X(27) + 22, g.Y(60) + 17, '(27, 60)', { size: 11.5 });
  return svg(280, 210, o);
};
const x1Syr = () => {
  let o = rect(30, 40, 180, 60, '#eef7fb', { sw: 2 }) + rect(14, 62, 16, 16, '#6b4a3a') + rect(170, 42, 10, 56, '#46534c') + rect(180, 66, 66, 8, METAL, { sw: 1 }) + rect(246, 48, 9, 44, '#46534c', { rx: 2 });
  o += balloonShape(98, 68, 18) + arr(258, 70, 296, 70, { c: C.ink, w: 3 }) + L(272, 34, '당김', { size: 17 }) + lead(104, 52, 120, 24) + LS(124, 20, '입구를 묶은 풍선', { size: 17 }) + lead(32, 76, 34, 118) + L(48, 134, '끝을 막음', { size: 17 });
  return svg(320, 144, o);
};
const x3Cyl = () => {
  let o = cylinder(80, 160, 90, 70, 110) + weight(80, 82, 46, 16) + L(80, 196, '처음', { size: 17 });
  o += arr(142, 110, 178, 110, { c: C.ink, w: 2.4 });
  o += poly([[195, 40], [195, 160], [285, 160], [285, 40]], { w: 2.4 }) + line(196.5, 82, 283.5, 82, { dash: '5 4', c: C.soft }) + L(240, 108, '?', { size: 22 }) + weight(240, 82, 46, 16) + weight(240, 62, 46, 16);
  o += rect(195, 164, 90, 9, '#46534c', { rx: 2 }) + path('M214 164q-4 -5 1 -9q0 4 4 5q3 -4 0 -9q9 6 3 13M254 164q-4 -5 1 -9q0 4 4 5q3 -4 0 -9q9 6 3 13', { fill: '#f28c28', c: '#b9352e', w: 1 }) + L(240, 196, '나중 (가열)', { size: 17 });
  return svg(320, 204, o);
};

export const FIGQ = { t1Blocks, t2Boxes, n1Desk, n1Balloon, n1Ice, n1Feet, n1Stack, n1Blow, n1Tank, d1Nail, d1Strap, d1Pack, t3Graph, t4Cyl, n2Piston, n2Model, n2Graph, d2Graph, d2Jar, d2Draw, t5Graph, t6Life, n3Pipette, n3Graph, n3Model, d3Graph, d3Drop, d3Draw, d3Bowls, d3Lid, stepGraph, steamBalloon, exSkate, exBoxes, exPV, exTV, x1Syr, x3Cyl };
