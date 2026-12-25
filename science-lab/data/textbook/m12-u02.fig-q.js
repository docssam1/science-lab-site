// 1-2 2단원 유형·내신·실력·평가·도전·고등·읽기 그림. 답이 되는 값이나 변화는 그리지 않는다.
import { C, svg, SHOTS, fit, GR, RED, GRID, GAS, METAL, L, LS, LE, line, path, poly, rect, circle, dot, lead, arr, dimV, dimH, particle, gas, weight, cylinder, tank, put, graph, curve } from './m12-u02.fig-lib.js';

const two = (x1, x2, y) => L(x1, y, '(가)') + L(x2, y, '(나)');
const t1Blocks = () => {
  const sh = SHOTS.crates, w = 320, h = Math.round(w * sh.h / sh.w), p = fit('crates', 0, 20, w, h);
  let o = p.g;
  [['A', '60 N', '0.3 m', '0.2 m', '(가)'], ['B', '40 N', '0.2 m', '0.1 m', '(나)']].forEach(([k, f, a, b, t]) => {
    const [lx, ly] = p.at('l' + k), [rx, ry] = p.at('r' + k), [kx, ky] = p.at('k' + k), [cx, cy] = p.at('c' + k), [tx] = p.at('t' + k);
    o += line(lx, ly + 9, rx, ry + 9, { w: 1 }) + line(lx, ly + 4, lx, ly + 14, { w: 1 }) + line(rx, ry + 4, rx, ry + 14, { w: 1 }) + L((lx + rx) / 2, (ly + ry) / 2 + 24, a, { size: 13 });
    o += line(rx + 7, ry + 5, kx + 7, ky + 5, { w: 1 }) + LS((rx + kx) / 2 + 9, (ry + ky) / 2 + 18, b, { size: 13 }) + L(cx, cy + 5, f, { size: 14 }) + L(tx, 16, t, { size: 16 });
  });
  return svg(w + 20, h + 48, o);
};
const t2Boxes = () => {
  let o = '';
  [['(가)', 6], ['(나)', 12], ['(다)', 9]].forEach(([k, n], i) => { const x = 6 + i * 100; o += tank(x, 6, 88, 92) + gas(x, 6, 88, 92, n, 7, 3 + i * 5) + L(x + 44, 118, k); });
  return svg(300, 126, o);
};
const n1Desk = () => {
  let o = '';
  [['(가)', 'desk-1a', 1, 100], ['(나)', 'desk-1b', 1, 25], ['(다)', 'desk-2a', 2, 100], ['(라)', 'desk-2b', 2, 25]].forEach(([k, name, n, area], i) => {
    const cx = 82 + (i % 2) * 164, base = 116 + Math.floor(i / 2) * 150, p = put(name, cx, base, 43);
    o += p.g;
    for (let j = 1; j <= n; j++) { const [x, y] = p.at('w' + j); o += L(x, y + 4, '500 g', { size: 14 }); }
    o += L(cx, base + 24, `${k} 판 ${area} cm²`, { size: 14 });
  });
  return svg(328, 296, o);
};
const n1Balloon = () => {
  const sh = SHOTS['balloons-pump'], w = 320, h = Math.round(w * sh.h / sh.w), p = fit('balloons-pump', 0, 4, w, h);
  const inside = (c, rr, n, seed) => { const [x, y] = p.at(c), R = (p.at(rr)[0] - x) * 0.84, q = R * 1.42; return circle(x, y, R, GAS, { sw: 1.2, dash: '4 3' }) + gas(x - q / 2, y - q / 2, q, q, n, 3, seed); };
  return svg(w, h + 24, p.g + inside('a', 'ra', 6, 4) + inside('b', 'rb', 14, 8) + L(p.at('fa')[0], h + 20, '(가)', { size: 15 }) + L(p.at('fb')[0], h + 20, '(나)', { size: 15 }));
};
const n1Ice = () => {
  const sh = SHOTS['ice-two'], w = 320, h = Math.round(w * sh.h / sh.w), p = fit('ice-two', 0, 0, w, h);
  return svg(w, h + 24, p.g + L(p.at('a')[0], h + 18, '(가)', { size: 15 }) + L(p.at('b')[0], h + 18, '(나)', { size: 15 }));
};
const n1Feet = () => {
  const sole = x => path(`M${x} 30C${x + 22} 28 ${x + 27} 52 ${x + 22} 70C${x + 17} 84 ${x + 21} 94 ${x + 18} 108C${x + 14} 128 ${x - 15} 128 ${x - 17} 108C${x - 19} 92 ${x - 26} 72 ${x - 22} 52C${x - 19} 36 ${x - 12} 30 ${x} 30Z`, { fill: '#e7d9bd', w: 1.8 });
  const p = fit('stand', 196, 4, 90, 140), [fx] = p.at('foot'), [hx, hy] = p.at('head');
  let o = sole(48) + sole(118) + L(48, 82, '0.02 m²', { size: 15 }) + L(118, 82, '0.02 m²', { size: 15 }) + L(83, 150, '위에서 본 두 발바닥', { size: 15 });
  o += p.g + arr(286, hy + 34, 286, 126) + LE(320, hy + 26, '500 N', { size: 15 });
  return svg(322, 158, o);
};
const n1Stack = () => {
  const sh = SHOTS.stackbox, w = 290, h = Math.round(w * sh.h / sh.w), p = fit('stackbox', 0, 44, w, h);
  const [cx, cy] = p.at('c'), [tx, ty] = p.at('t'), [sx, sy] = p.at('side');
  return svg(310, h + 48, p.g + rect(tx - 40, ty - 70, 80, 50, 'none', { dash: '5 4', c: C.soft }) + L(tx, ty - 39, '?', { size: 17 }) + L(cx, cy + 5, '60 N', { size: 17 })
    + lead(sx, sy, sx + 34, sy - 26) + LS(sx + 28, sy - 46, '바닥 넓이', { size: 17 }) + LS(sx + 28, sy - 30, '0.04 m²', { size: 17 }));
};
const n1Blow = () => { const sh = SHOTS.blower, w = 230, h = Math.round(w * sh.h / sh.w); return svg(w, h, fit('blower', 0, 0, w, h).g); };
const n1Tank = () => {
  const sh = SHOTS.tanks, w = 330, h = Math.round(w * sh.h / sh.w), p = fit('tanks', 0, 4, w, h);
  const half = (c, e) => p.at(e)[0] - p.at(c)[0];
  const [ax, ay] = p.at('ca'), [bx, by] = p.at('cb'), R = Math.abs(half('ca', 'wa')) * 0.84;
  let o = p.g + gas(ax - R, ay - R, 2 * R, 2 * R, 8, 4, 6) + L(bx, by + 7, '?', { size: 15 });
  o += arr((ax + bx) / 2 - 8, ay, (ax + bx) / 2 + 10, by, { c: C.ink, w: 2.6 });
  return svg(w, h + 26, o + L(ax, h + 20, '처음', { size: 15 }) + L(bx, h + 20, '공기를 더 넣음', { size: 15 }));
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
  const a = fit('strap-thin', 30, 0, 110, 166), b = fit('strap-wide', 186, 0, 110, 166);
  return svg(320, 190, a.g + b.g + L(85, 184, '가는 끈', { size: 17 }) + L(241, 184, '넓은 띠', { size: 17 }));
};
const d1Pack = () => {
  const sh = SHOTS.packs, w = 340, h = Math.round(w * sh.h / sh.w), p = fit('packs', 0, 4, w, h);
  return svg(w, h + 26, p.g + L(p.at('a')[0], h + 20, '빼기 전', { size: 14 }) + L(p.at('b')[0], h + 20, '청소기를 연결함', { size: 14 }));
};
const t3Graph = () => {
  const g = graph({ xm: 5, ym: 80, ys: 10, yl: 20, fs: 14, xname: '압력(기압)', yname: '부피(mL)' });
  let o = g.g + curve(g, x => 80 / x, 1, 5, { c: GR });
  for (const [x, y, n] of [[1, 80, 'A'], [2, 40, 'B'], [4, 20, 'C']]) o += circle(g.X(x), g.Y(y), 3.8, C.ink) + LS(g.X(x) + 6, g.Y(y) - 6, n);
  return svg(280, 210, o);
};
const t4Cyl = () => {
  let o = '';
  [[75, 96, '(가)', 3], [225, 52, '(나)', 3]].forEach(([cx, hg, k, s]) => { o += cylinder(cx, 112, 100, hg, 106) + gas(cx - 50, 112 - hg, 100, hg, 10, 7, s) + L(cx, 136, k, { size: 15 }); });
  return svg(300, 142, o);
};
const n2Piston = () => {
  const sh = SHOTS['pist-n2'], w = 320, h = Math.round(w * sh.h / sh.w), p = fit('pist-n2', 0, 4, w, h);
  return svg(w, h + 28, p.g + L(p.at('a')[0], h + 22, '(가)', { size: 15 }) + L(p.at('b')[0], h + 22, '(나)', { size: 15 }));
};
const n2Model = () => {
  let o = '';
  [[75, 52, '(가)'], [225, 104, '(나)']].forEach(([cx, hg, k]) => { o += cylinder(cx, 116, 100, hg, 112) + gas(cx - 50, 116 - hg, 100, hg, 10, 6, 5) + L(cx, 140, k, { size: 15 }); });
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
const d2Jar = () => {
  const sh = SHOTS.jars, w = 340, h = Math.round(w * sh.h / sh.w), p = fit('jars', 0, 4, w, h);
  const [qx, qy] = p.at('q');
  return svg(w, h + 26, p.g + circle(qx, qy, 18, 'none', { dash: '5 4', c: C.ink }) + L(qx, qy + 7, '?', { size: 15 }) + L(p.at('a')[0], h + 20, '(가) 빼기 전', { size: 15 }) + L(p.at('b')[0], h + 20, '(나) 뺀 뒤', { size: 15 }));
};
const drawPair = (left, rightTitle) => {
  let o = left + L(75, 124, '(가)') + L(225, 124, '(나)');
  return svg(300, 132, o + rightTitle);
};
const d2Draw = () => drawPair(cylinder(75, 106, 84, 96, 102) + gas(33, 10, 84, 96, 6, 7, 4), cylinder(225, 106, 84, 48, 102));
const d3Draw = () => drawPair(cylinder(75, 106, 84, 88, 100) + gas(33, 18, 84, 88, 6, 14, 6), cylinder(225, 106, 84, 58, 100));
const t5Graph = () => {
  const g = graph({ xm: 100, ym: 150, xs: 20, ys: 30, fs: 14, xname: '온도(°C)', yname: '부피(mL)' });
  let o = g.g + poly([[g.X(0), g.Y(91)], [g.X(27), g.Y(100)], [g.X(87), g.Y(120)]], { c: GR, w: 2.6 });
  o += LE(g.X(0) - 6, g.Y(91) + 4, '91', { size: 14 });
  for (const [x, y, n] of [[27, 100, 'A'], [87, 120, 'B']]) o += line(g.X(0), g.Y(y), g.X(x), g.Y(y), { dash: '3 3', w: 1, c: C.soft }) + line(g.X(x), g.Y(y), g.X(x), g.Y(0), { dash: '3 3', w: 1, c: C.soft }) + circle(g.X(x), g.Y(y), 3.8, C.ink) + L(g.X(x), g.Y(y) - 9, `${n}(${x}, ${y})`, { size: 12 });
  return svg(280, 210, o);
};
const t6Life = () => {
  const a = fit('wrapbowl', 6, 10, 148, 108), b = fit('push-syr', 180, 0, 110, 122), c = fit('cold-pet', 20, 146, 116, 122), d = fit('up-balloon', 176, 142, 108, 128);
  const [hx, hy] = b.at('hand'), [ux, uy] = d.at('c');
  let o = a.g + b.g + c.g + d.g + arr(hx + 10, hy + 6, hx + 10, hy + 44, { c: C.ink, w: 2.4 }) + arr(ux + 44, uy + 30, ux + 44, uy - 24, { c: C.ink, w: 2.4 });
  o += line(161, 8, 161, 292, { c: GRID }) + line(8, 141, 314, 141, { c: GRID });
  o += L(80, 135, '(가) 식은 국 그릇', { size: 16 }) + L(240, 135, '(나) 주사기 누르기', { size: 16 }) + L(80, 288, '(다) 냉장고에서 꺼낸 병', { size: 16 }) + L(240, 288, '(라) 올라가는 풍선', { size: 16 });
  return svg(322, 296, o);
};
const n3Pipette = () => {
  const a = fit('flask-hands', 2, 14, 168, 200), b = fit('flask-ice', 184, 14, 140, 200);
  let o = a.g + b.g;
  for (const p of [a, b]) { const [x, y] = p.at('drop'); o += lead(x, y, x + 20, y - 14) + LS(x + 14, y - 20, '처음 방울', { size: 15 }); }
  return svg(330, 236, o + L(86, 230, '(가) 손으로 감쌈', { size: 15 }) + L(254, 230, '(나) 얼음에 댐', { size: 15 }));
};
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
  const sh = SHOTS['flask-pair'], w = 310, h = Math.round(w * sh.h / sh.w), p = fit('flask-pair', 0, 6, w, h);
  const [ax, ay] = p.at('da'), [bx, by] = p.at('db');
  return svg(w, h + 30, p.g + line(ax + 5, ay, bx - 9, by, { dash: '4 3', w: 1.1, c: C.ink }) + L((ax + bx) / 2, ay - 7, '같은 높이', { size: 12.5 }) + L(p.at('a')[0], h + 24, '(가)') + L(p.at('b')[0], h + 24, '(나)'));
};
const d3Bowls = () => {
  const s = SHOTS.bowls, w = 260, h = Math.round(w * s.h / s.w), p = fit('bowls', 46, 0, w, h);
  const [ix, iy] = p.at('cold'), [ox, oy] = p.at('hot');
  return svg(352, h + 6, p.g + lead(ix, iy, 44, 16) + LS(2, 14, '찬물') + lead(ox, oy, 310, h - 14) + LE(350, h - 18, '뜨거운 물'));
};
const d3Lid = () => {
  const sh = SHOTS.lidbox, w = 260, h = Math.round(w * sh.h / sh.w), p = fit('lidbox', 0, 0, w, h);
  const [sx, sy] = p.at('soup');
  return svg(330, h + 4, p.g + lead(sx, sy, 262, sy) + LS(266, sy + 4, '뜨거운 국'));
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
  const a = fit('skate', 4, 0, 144, 108), b = fit('sled', 170, 10, 146, 98);
  let o = a.g + b.g + rect(30, 126, 92, 4, '#8a94a3', { sw: 1.2 }) + rect(196, 118, 96, 22, '#b98b52', { rx: 3 });
  return svg(320, 166, o + L(76, 156, '스케이트 날의 바닥', { size: 13.5 }) + L(244, 156, '눈썰매의 바닥', { size: 13.5 }));
};
const exBoxes = () => {
  let o = '';
  [[78, 6, '(가)'], [222, 18, '(나)']].forEach(([cx, tail, k]) => { o += tank(cx - 60, 6, 120, 98) + gas(cx - 60, 6, 120, 98, 8, tail, 3) + L(cx, 124, k); });
  return svg(300, 132, o);
};
const exPV = () => {
  const g = graph({ xm: 5, ym: 60, ys: 10, fs: 14, xname: '압력(기압)', yname: '부피(mL)' });
  let o = g.g + curve(g, x => 48 / x, 0.85, 5, { c: GR });
  for (const x of [1, 2, 3, 4]) o += circle(g.X(x), g.Y(48 / x), 3, GR);
  o += circle(g.X(1), g.Y(48), 4, C.ink) + circle(g.X(3), g.Y(16), 4, C.ink) + LS(g.X(1) + 7, g.Y(48) - 3, '(가)(1, 48)', { size: 14 }) + LS(g.X(3) - 2, g.Y(16) - 10, '(나)(3, 16)', { size: 14 });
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
  const sh = SHOTS['seal-syr'], h = 236, w = h * sh.w / sh.h, p = fit('seal-syr', 104, 4, w, h);
  const [bx, by] = p.at('bal'), [ex, ey] = p.at('end'), [tx, ty] = p.at('top');
  return svg(354, 246, p.g + arr(tx - 16, ty + 34, tx - 16, ty - 8, { c: C.ink, w: 3 }) + LE(tx - 24, ty + 18, '당김', { size: 17 }) + lead(bx, by, 270, by - 24) + LS(238, by - 32, '입구를 묶은 풍선', { size: 17 }) + lead(ex, ey, ex - 26, ey - 10) + LE(ex - 28, ey - 6, '끝을 막음', { size: 17 }));
};
const x3Cyl = () => {
  const sh = SHOTS['pist-x3'], w = 320, h = Math.round(w * sh.h / sh.w), p = fit('pist-x3', 0, 4, w, h);
  const [ax] = p.at('a'), [bx] = p.at('b'), y = p.at('gasA')[1];
  return svg(w, h + 28, p.g + arr((ax + bx) / 2 - 17, y, (ax + bx) / 2 + 17, y, { c: C.ink, w: 2.6 }) + L(ax, h + 22, '처음', { size: 15 }) + L(bx, h + 22, '추를 하나 더 올림', { size: 15 }));
};
const one3 = (name, w = 300) => () => { const sh = SHOTS[name], h = Math.round(w * sh.h / sh.w); return svg(w, h, fit(name, 0, 0, w, h).g); };
const upQ = one3('up-balloon', 160), dropQ = one3('drop-room', 160);
const pongQ = () => { const a = fit('pong-dent', 4, 0, 132, 118), b = fit('pong-crack', 164, 0, 132, 118); return svg(300, 140, a.g + b.g + L(70, 135, '(가)', { size: 15 }) + L(230, 135, '(나)', { size: 15 })); };
const d1Bricks = () => {
  const g = graph({ w: 300, h: 220, l: 46, xm: 4, ym: 2400, ys: 400, xname: '벽돌 수(개)', yname: '압력(N/m²)' });
  let o = g.g + line(g.X(1), g.Y(400), g.X(4), g.Y(1600), { c: GR, w: 2.4 }) + line(g.X(1), g.Y(1200), g.X(2), g.Y(2400), { w: 2.4, dash: '7 4' });
  for (const x of [1, 2, 3, 4]) o += circle(g.X(x), g.Y(400 * x), 3.8, GR);
  for (const x of [1, 2]) o += circle(g.X(x), g.Y(1200 * x), 3.8, C.ink);
  return svg(300, 220, o + LS(g.X(4) - 20, g.Y(1600) - 10, '(가)') + LS(g.X(2) + 8, g.Y(2400) + 8, '(나)'));
};
const d2Points = () => {
  const g = graph({ xm: 8, ym: 100, ys: 10, yl: 20, xname: '압력(기압)', yname: '부피(mL)' });
  let o = g.g + curve(g, x => 160 / x, 1.7, 8, { c: GR });
  for (const [x, y, n] of [[2, 80, 'A'], [4, 40, 'B'], [8, 20, 'C']]) o += circle(g.X(x), g.Y(y), 3.8, C.ink) + L(g.X(x) + 6, g.Y(y) - 8, n);
  return svg(280, 210, o);
};
const d3Time = () => {
  const g = graph({ xm: 10, ym: 60, ys: 10, xl: 100, xname: '시간', yname: '부피(mL)' });
  let o = g.g + poly([[0, 40], [2, 40], [4, 48], [6, 48], [7, 24], [10, 24]].map(([x, y]) => [g.X(x), g.Y(y)]), { c: GR, w: 2.6 });
  for (const x of [2, 4, 6, 7]) o += line(g.X(x), g.Y(0), g.X(x), g.Y(56), { dash: '3 3', w: 1, c: C.soft });
  o += L(g.X(3), g.Y(56), 'Ⅰ') + L(g.X(6.5), g.Y(56), 'Ⅱ') + L(g.X(1), g.Y(40) - 7, '40', { size: 12 }) + L(g.X(5), g.Y(48) - 7, '48', { size: 12 }) + L(g.X(8.5), g.Y(24) - 7, '24', { size: 12 });
  return svg(280, 210, o);
};

const d2Plug = one3('press-before', 150), n3Coin = one3('coin', 200), exRise = one3('rise', 150), n3Bath = one3('i3Bath', 190);
// 거꾸로 넣은 컵의 단면 모식도. 물속 컵의 공기 높이는 그리지 않는다.
const x4Cup = () => {
  const cup = (x, y) => path(`M${x} ${y + 74}V${y}H${x + 52}V${y + 74}`, { w: 3 });
  let o = rect(8, 62, 304, 126, '#d6ebf5', { c: 'none', sw: 0 }) + line(8, 62, 312, 62, { c: '#2f6f9b', w: 1.6 }) + LS(10, 56, '수면', { size: 13 });
  o += rect(70, 6, 52, 56, GAS, { c: 'none', sw: 0 }) + cup(70, 6) + L(96, 40, '300 mL', { size: 13 }) + L(96, 92, '(가)', { size: 14 });
  o += cup(214, 108) + L(240, 145, '?', { size: 18 }) + L(240, 202, '(나)', { size: 14 });
  o += line(180, 62, 180, 145, { w: 1 }) + line(175, 62, 185, 62, { w: 1 }) + line(175, 145, 185, 145, { w: 1 }) + LE(172, 110, '5 m', { size: 14 }) + line(180, 145, 212, 145, { w: 1, dash: '3 3' });
  return svg(320, 208, o);
};
const t7Pair = () => { const a = fit('fridge', 0, 0, 150, 116), b = fit('airbed', 164, 10, 146, 100); return svg(310, 142, a.g + b.g + L(75, 136, '(가)', { size: 15 }) + L(237, 136, '(나)', { size: 15 })); };
const tireQ = () => { const a = fit('wheel-summer', 0, 0, 150, 130), b = fit('wheel-winter', 160, 0, 150, 130); return svg(310, 154, a.g + b.g + L(75, 148, '여름') + L(235, 148, '겨울')); };
export const FIGQ = { upQ, pongQ, dropQ, tireQ, t1Blocks, t2Boxes, n1Desk, n1Balloon, n1Ice, n1Feet, n1Stack, n1Blow, n1Tank, d1Nail, d1Strap, d1Pack, d1Bricks, d2Points, d3Time, n3Coin, d2Plug, t7Pair, n3Bath, exRise, x4Cup, t3Graph, t4Cyl, n2Piston, n2Model, n2Graph, d2Graph, d2Jar, d2Draw, t5Graph, t6Life, n3Pipette, n3Graph, n3Model, d3Graph, d3Drop, d3Draw, d3Bowls, d3Lid, stepGraph, steamBalloon, exSkate, exBoxes, exPV, exTV, x1Syr, x3Cyl };
