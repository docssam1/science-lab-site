// 1-1 4단원 탐구·유형·내신·실력·평가·도전·읽기 그림.
import { C, svg, RED, GRID, r1, L, LS, LE, H, line, rect, box, dot, tri, arr, lead, img, stand, ball, tail, parts, graph, path, level, spans, cycle } from './m11-u04.figkit.js';



// 페트리 접시(3D를 위에서 본 것)
const i1Dish = () => {
  const p = img('petri-row', 8, 2, 224, 208);
  let o = p.g;
  const [cx, cy] = p.at('cotton');
  ['d1', 'd2', 'd3'].forEach((k, i) => { const [x, y] = p.at(k); o += H(x, y - 13, '㉠㉡㉢'[i], { size: 14 }); });
  o += lead(cx, cy - 8, cx + 18, 46) + H(cx + 40, 38, '암모니아수 솜', { size: 12 });
  ['t0', 't1', 't2', 't3'].forEach((k, i) => { const [x, y] = p.at(k); o += L(x, y + 4, i, { size: 11.5, w: 700 }); });
  const [ex, ey] = p.at('t3');
  o += L(ex + 12, ey - 16, 'cm', { size: 11.5, w: 700 });
  o += L(120, 225, '페놀프탈레인 용액 방울', { size: 12 });
  return svg(240, 232, o);
};
const d1Dish = () => {
  const p = img('petri-round', 2, 2, 216, 214);
  let o = p.g;
  const [cx, cy] = p.at('c0');
  for (const m of ['P', 'Q', 'R']) { const [x, y] = p.at(m); o += line(cx, cy, x, y, { c: C.soft, w: 0.9, dash: '3 3' }) + H(x, y - 12, m, { size: 14 }); }
  for (const [m, d, dx, dy] of [['P', 1, 17, 3], ['Q', 2, -6, 17], ['R', 3, 6, 15]]) { const [x, y] = p.at(m); o += H((cx + x) / 2 + dx, (cy + y) / 2 + dy, d + ' cm', { size: 11.5, w: 700 }); }
  const [ax, ay] = p.at('cotton');
  o += lead(ax, ay + 4, ax - 26, 170) + H(ax - 24, 184, '암모니아수 솜', { size: 12 });
  return svg(220, 218, o);
};
const t1Tube = () => {
  const p = img('tube4', 4, 22, 292, 68);
  let o = p.g;
  ['c1', 'c2', 'c3', 'c4'].forEach((k, i) => { const [x] = p.at(k); o += L(x, 104, 'ABCD'[i], { size: 13.5 }); });
  const [sx, sy] = p.at('source'), [kx, ky] = p.at('cork');
  o += lead(sx, sy, 46, 14) + LS(52, 17, '암모니아수를 적신 솜', { size: 12 });
  o += lead(kx - 2, ky + 2, 246, 14) + LE(242, 17, '마개', { size: 12 });
  return svg(300, 110, o);
};
// 옆에서 본 비커: s = 0 조금, 1 절반, 2 전체로 퍼짐
const cups = ss => { let o = ''; ss.forEach((s, i) => { o += img('cup-s' + s, 14 + i * 100, 2, 82, 96).g + L(55 + i * 100, 114, ['(가)', '(나)', '(다)'][i], { size: 13 }); }); return svg(310, 122, o); };
const t1Cups = () => cups([1, 2, 0]);
const n1Cups = () => cups([1, 0, 2]);
const n1Model = () => {
  let o = '';
  const bottle = x => `<circle cx="${x + 20}" cy="52" r="12" fill="#f3d9a4" stroke="${C.ink}" stroke-width="1.3"/><circle cx="${x + 20}" cy="52" r="5" fill="#fff" stroke="${C.ink}" stroke-width="1"/>`;
  const near = [[34, 44], [38, 54], [33, 63], [42, 38], [46, 48], [45, 62], [53, 55], [20, 70], [22, 35], [52, 42], [36, 74], [57, 66]];
  const far = [[52, 18], [92, 26], [126, 16], [70, 46], [112, 52], [24, 84], [60, 80], [98, 76], [128, 88], [30, 18], [86, 90], [130, 40]];
  [[near, '(가)'], [far, '(나)']].forEach(([pts, t], i) => {
    const x = 8 + i * 158;
    o += box(x, 4, 142, 100, '#fbfdff') + bottle(x) + pts.map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="3.6" fill="#8a4f9e" stroke="#3f2350" stroke-width=".8"/>`).join('') + L(x + 71, 122, t, { size: 13 });
  });
  o += lead(28, 62, 34, 114) + LS(10, 126, '향수병', { size: 12 });
  return svg(316, 130, o);
};

const t2Graph = () => {
  const G = graph({ w: 232, h: 170, l: 38, t: 24, xm: 10, ym: 2.0, xs: 1, ys: 0.2, xl: 2, yl: 0.4, xname: '시간(분)', yname: '질량(g)' });
  let o = G.g;
  o += path(G, [[0, 2], [2, 1.6], [4, 1.2], [6, 0.8], [8, 0.4], [10, 0]], { c: RED }) + [[0, 2], [2, 1.6], [4, 1.2], [6, 0.8], [8, 0.4], [10, 0]].map(([a, b]) => dot(G.X(a), G.Y(b), 3, RED)).join('');
  o += path(G, [[0, 2], [5, 1.75], [10, 1.5]], { c: C.s }) + [[5, 1.75], [10, 1.5]].map(([a, b]) => rect(G.X(a) - 3, G.Y(b) - 3, 6, 6, C.s)).join('');
  o += H(G.X(6) - 10, G.Y(0.8) + 8, 'A', { size: 14, fill: RED }) + H(G.X(7.5), G.Y(1.625) - 7, 'B', { size: 14, fill: C.s });
  return svg(232, 170, o);
};

const i2Wax = () => {
  let o = '';
  [['wax-scale-a', '녹은 양초'], ['wax-scale-b', '굳은 양초']].forEach(([n, t], i) => { o += stand(n, 58 + i * 122, 120, 30).g + L(58 + i * 122, 160, t, { size: 13 }); });
  o += arr(104, 80, 134, 80);
  return svg(240, 168, o);
};
const exCups = () => {
  let o = '';
  [['wax-scale-a', '녹은 양초', '120.0 g'], ['wax-scale-b', '굳은 뒤', '(　　) g']].forEach(([n, t, v], i) => {
    const p = stand(n, 70 + i * 160, 130, 33), [x, y] = p.at('lcd');
    o += p.g + rect(x - 30, y - 9, 60, 17, '#eef6e6', `rx="3" stroke="${C.ink}" stroke-width="1"`) + L(x, y + 4, v, { size: 12 }) + L(70 + i * 160, 172, t, { size: 13 });
  });
  o += arr(132, 82, 168, 82);
  return svg(300, 180, o);
};
const i3Bath = () => {
  const p = img('i3Bath', 48, 2, 132, 148);
  let o = p.g;
  const [tx, ty] = p.at('thermometer'), [ux, uy] = p.at('tube'), [sx, sy] = p.at('solid'), [wx, wy] = p.at('water');
  o += lead(tx, ty + 8, 168, 20) + LS(171, 24, '온도계', { size: 12 });
  o += lead(ux, uy, 170, uy - 2) + LS(173, uy + 2, '시험관', { size: 12 });
  o += lead(sx, sy, 172, sy + 6) + LS(175, sy + 10, '라우르산', { size: 12 });
  o += lead(wx - 4, wy, 46, wy) + LE(43, wy + 4, '물', { size: 12 });
  return svg(232, 156, o);
};

const t3Glass = () => {
  const p = img('cup-dew', 98, 4, 120, 160);
  let o = p.g;
  const [dx, dy] = p.at('drops'), [ix, iy] = p.at('ice');
  o += lead(dx + 4, dy + 2, 84, dy) + LE(78, dy + 5, '㉠', { size: 16 });
  o += lead(ix, iy, 236, iy - 6) + LS(240, iy - 1, '㉡', { size: 16 });
  o += LE(94, dy + 24, '컵 겉의 물방울', { size: 12 }) + LS(224, iy + 18, '컵 속의 얼음', { size: 12 });
  return svg(316, 170, o);
};

// 입자 모형 상자
const PB = (x, y, s, w = 76, h = 72, r = 6.5) => box(x, y, w, h, '#fbfdff') + parts(s, x, y, w, h, r);
const t4Models = () => {
  let o = PB(8, 14, 's') + PB(122, 14, 'l') + PB(236, 14, 'g');
  ['(가)', '(나)', '(다)'].forEach((t, i) => { o += L(46 + i * 114, 106, t, { size: 13 }); });
  o += arr(88, 50, 118, 50) + L(103, 42, 'A', { size: 14 }) + arr(202, 50, 232, 50) + L(217, 42, 'B', { size: 14 });
  return svg(320, 114, o);
};
const three = (order, names, gap = 16) => { let o = ''; order.forEach((s, i) => { o += PB(6 + i * (84 + gap), 6, s, 84, 76, 7) + L(48 + i * (84 + gap), 98, names[i], { size: 13 }); }); return svg(12 + 3 * 84 + 2 * gap, 104, o); };
const n2Models = () => three(['g', 's', 'l'], ['(가)', '(나)', '(다)']);
const exModels = () => three(['l', 's', 'g'], ['(가)', '(나)', '(다)']);
const d2Boxes = () => three(['s', 'g', 'l'], ['X', 'Y', 'Z']);
const n2Change = () => {
  let o = PB(8, 10, 's', 84, 76, 7) + PB(124, 10, 'l', 84, 76, 7) + PB(240, 10, 'g', 84, 76, 7);
  o += arr(122, 48, 96, 48) + arr(210, 48, 236, 48);
  o += L(50, 104, '(가)', { size: 13 }) + L(166, 104, '처음 모습', { size: 13 }) + L(282, 104, '(나)', { size: 13 });
  return svg(332, 110, o);
};
const d2Particle = () => {
  let o = PB(8, 10, 's', 80, 76) + PB(130, 10, 'l', 80, 76) + PB(252, 10, 'g', 80, 76);
  o += arr(92, 50, 126, 50, { c: RED }) + L(109, 42, '가열', { size: 12, fill: RED }) + arr(214, 50, 248, 50, { c: RED }) + L(231, 42, '가열', { size: 12, fill: RED });
  o += L(48, 104, '(가)', { size: 13 }) + L(170, 104, '(나)', { size: 13 }) + L(292, 104, '(다)', { size: 13 });
  return svg(340, 110, o);
};
const node = (s, name) => (x, y, w, h) => parts(s, x, y, w, h - 15, 5) + L(x + w / 2, y + h - 5, name, { size: 13.5 });
const xyz = () => cycle({ w: 320, h: 250, bw: 84, bh: 86, nodes: [node('s', 'X'), node('l', 'Z'), node('g', 'Y')], names: { ab: 'A', ba: 'B', bc: 'C', cb: 'D', ac: 'E', ca: 'F' } });
const n2Cycle = xyz, n3Flow = xyz;

const n2Pot = () => {
  const p = img('kettle', 4, 6, 190, 204);
  let o = p.g;
  const [gx, gy] = p.at('gap'), [mx, my] = p.at('mist');
  o += lead(gx, gy, gx + 26, gy + 40) + L(gx + 34, gy + 57, '㉠', { size: 16 });
  o += lead(mx + 6, my, mx + 28, my + 16) + L(mx + 38, my + 30, '㉡', { size: 16 });
  return svg(220, 212, o);
};
const n2Bag = () => {
  let o = '';
  const k = 24;
  [['bag-a', '넣은 직후', 74], ['bag-b', '잠시 뒤', 250]].forEach(([n, t, x]) => { o += stand(n, x - 8, 72, k).g + L(x, 118, t, { size: 13 }); });
  o += arr(150, 46, 174, 46);
  return svg(320, 126, o);
};

const t5Heat = () => {
  const G = graph({ w: 280, h: 200, t: 24, xm: 8, ym: 100, xs: 1, ys: 20, xl: 2, xname: '가열 시간(분)', yname: '온도(°C)', yticks: [0, 20, 40, 60, 78, 100] });
  let o = G.g + level(G, 78, 4);
  o += spans(G, [0, 4, 8], ['A', 'B'], 98);
  const pts = [[0, 18], [2, 48], [4, 78], [6, 78], [8, 78]];
  o += path(G, pts, { c: RED, w: 3 }) + pts.map(([a, b]) => dot(G.X(a), G.Y(b), 3, RED)).join('');
  return svg(280, 200, o);
};
const t5Two = () => {
  const G = graph({ w: 280, h: 200, t: 24, xm: 8, ym: 100, xs: 1, ys: 20, xl: 1, xname: '가열 시간(분)', yname: '온도(°C)', yticks: [0, 20, 40, 60, 78, 100] });
  let o = G.g + level(G, 78, 3);
  o += path(G, [[0, 20], [3, 78], [8, 78]], { c: RED, w: 3 }) + path(G, [[0, 20], [6, 78], [8, 78]], { c: C.s, w: 2.6, dash: '7 4' });
  o += H(G.X(1.7), G.Y(60), '(가)', { size: 13, fill: RED }) + H(G.X(4), G.Y(48), '(나)', { size: 13, fill: C.s });
  return svg(280, 200, o);
};
const t6Cool = () => {
  const G = graph({ w: 280, h: 200, t: 24, xm: 12, ym: 100, xs: 1, ys: 20, xl: 2, xname: '냉각 시간(분)', yname: '온도(°C)', yticks: [0, 20, 44, 60, 80, 100] });
  let o = G.g + level(G, 44, 3);
  o += spans(G, [0, 3, 8, 11], ['(가)', '(나)', '(다)'], 97) + path(G, [[0, 80], [3, 44], [8, 44], [11, 26]], { c: C.s, w: 3 });
  return svg(280, 200, o);
};
const n3Heat = () => {
  const G = graph({ w: 300, h: 220, t: 24, xm: 10, ym: 120, xs: 1, ys: 20, xl: 1, xname: '가열 시간(분)', yname: '온도(°C)', yticks: [0, 20, 40, 69, 100, 120] });
  let o = G.g + level(G, 69, 3);
  o += spans(G, [0, 3, 7, 10], ['A', 'B', 'C'], 116) + path(G, [[0, 20], [3, 69], [7, 69], [10, 100]], { c: RED, w: 3 });
  return svg(300, 220, o);
};
const n3Cool = () => {
  const G = graph({ w: 300, h: 220, t: 24, xm: 13, ym: 120, xs: 1, ys: 20, xl: 1, xname: '냉각 시간(분)', yname: '온도(°C)', yticks: [0, 20, 44, 60, 80, 100, 120] });
  let o = G.g + level(G, 44, 4);
  o += spans(G, [0, 4, 9, 13], ['(가)', '(나)', '(다)'], 116) + path(G, [[0, 100], [4, 44], [9, 44], [13, 20]], { c: C.s, w: 3 });
  return svg(300, 220, o);
};
const ABC = (G, A, B, Cc) => path(G, Cc.pts, { c: '#2f7a52', w: 2.6, dash: '2 3' }) + path(G, B.pts, { c: C.s, w: 2.6, dash: '8 4' }) + path(G, A.pts, { c: RED, w: 2.8 })
  + [[A, 'A', RED], [B, 'B', C.s], [Cc, 'C', '#2f7a52']].map(([s, t, c]) => H(G.X(s.tag[0]), G.Y(s.tag[1]), t, { size: 14, fill: c })).join('');
const d3Three = () => {
  const G = graph({ w: 310, h: 220, t: 24, xm: 12, ym: 100, xs: 1, ys: 10, xl: 2, xname: '가열 시간(분)', yname: '온도(°C)', yticks: [0, 20, 44, 69, 90] });
  let o = G.g + level(G, 44, 4) + level(G, 69, 6);
  o += ABC(G, { pts: [[0, 25], [2, 44], [4, 44], [8, 82]], tag: [8.4, 84] }, { pts: [[0, 25], [4, 44], [8, 44], [12, 72]], tag: [12, 77] }, { pts: [[0, 25], [6, 69], [8, 69], [11, 88]], tag: [11, 93] });
  return svg(310, 220, o);
};
const x1Three = () => {
  const G = graph({ w: 320, h: 230, t: 24, xm: 12, ym: 100, xs: 1, ys: 5, xl: 2, xname: '냉각 시간(분)', yname: '온도(°C)', yticks: [0, 20, 44, 53, 70, 90] });
  let o = G.g + level(G, 53, 4) + level(G, 44, 6);
  o += ABC(G, { pts: [[0, 90], [2, 53], [4, 53], [8, 24]], tag: [8.4, 22] }, { pts: [[0, 90], [4, 53], [8, 53], [12, 32]], tag: [11.8, 38] }, { pts: [[0, 90], [6, 44], [8, 44], [11, 14]], tag: [11.3, 10] });
  return svg(320, 230, o);
};
const exHeat = () => {
  const G = graph({ w: 244, h: 220, t: 24, xm: 12, ym: 100, xs: 1, ys: 10, xl: 1, xname: '가열 시간(분)', yname: '온도(°C)', yticks: [0, 20, 44, 60, 80, 100] });
  let o = G.g + level(G, 44, 3) + path(G, [[0, 20], [3, 44], [8, 44], [12, 80]], { c: RED, w: 3 });
  return svg(244, 220, o);
};
const exHeat2 = () => {
  const G = graph({ w: 244, h: 220, t: 24, xm: 9, ym: 100, xs: 1, ys: 10, xl: 1, xname: '가열 시간(분)', yname: '온도(°C)', yticks: [0, 30, 63, 90] });
  const pts = [[0, 30], [2, 63], [6, 63], [9, 90]];
  let o = G.g + level(G, 63, 2) + path(G, pts, { c: RED, w: 3 });
  for (const [t, v, m] of [[1, 46.5, '㉠'], [4, 63, '㉡'], [8, 81, '㉢']]) o += dot(G.X(t), G.Y(v), 4) + H(G.X(t) - 6, G.Y(v) - 9, m, { size: 14 });
  return svg(244, 220, o);
};
const i3Graph = () => {
  const G = graph({ w: 480, h: 174, t: 26, xm: 10, y0: 20, ym: 70, xs: 1, ys: 5, xl: 1, yl: 10, xname: '시간(분)', yname: '온도(°C)' });
  const up = [25, 31, 37, 42, 44, 44, 44, 44, 47, 52, 57], dn = [60, 53, 48, 44, 44, 44, 44, 44, 41, 37, 34];
  let o = G.g + path(G, up.map((v, i) => [i, v]), { c: RED, w: 2.4 }) + path(G, dn.map((v, i) => [i, v]), { c: C.s, w: 2.4, dash: '7 4' });
  o += up.map((v, i) => dot(G.X(i), G.Y(v), 4, RED)).join('') + dn.map((v, i) => `<circle cx="${r1(G.X(i))}" cy="${r1(G.Y(v))}" r="4" fill="#fff" stroke="${C.s}" stroke-width="1.8"/>`).join('');
  // 겹치는 4~7분은 두 점이 함께 보이도록 냉각 점(빈 원)을 크게 두고 가열 점을 그 위에 작게 찍는다.
  for (let i = 3; i <= 7; i++) if (dn[i] === up[i]) o += `<circle cx="${r1(G.X(i))}" cy="${r1(G.Y(44))}" r="6" fill="#fff" stroke="${C.s}" stroke-width="1.8"/>` + dot(G.X(i), G.Y(44), 3, RED);
  o += rect(300, 3, 170, 20, '#fff', `rx="4" stroke="${C.line}"`) + dot(314, 13, 4, RED) + LS(322, 17.5, '가열', { size: 12 }) + `<circle cx="384" cy="13" r="4" fill="#fff" stroke="${C.s}" stroke-width="1.8"/>` + LS(392, 17.5, '냉각', { size: 12 });
  return svg(480, 174, o);
};

const d1Scales = () => {
  let o = '';
  [['paper-flat', '펼친 거름종이', '(가)', 4], ['paper-fold', '작게 접은 거름종이', '(나)', 162]].forEach(([n, t, a, x]) => {
    const p = img(n, x, 30, 150, 82), [lx, ly] = p.at('lcd');
    o += p.g + rect(lx - 30, ly - 8, 60, 16, '#eef6e6', `rx="3" stroke="${C.ink}" stroke-width="1"`) + L(lx, ly + 4.5, '1.50 g', { size: 12.5 });
    o += L(x + 75, 20, t, { size: 12.5 }) + L(x + 75, 132, a, { size: 13 });
  });
  return svg(316, 140, o);
};
const exDrops = () => {
  const p = img('plates', 2, 2, 312, 74);
  let o = p.g;
  for (const [k, t] of [['a', '(가)'], ['b', '(나)']]) o += L(p.at(k)[0], 94, t, { size: 13 });
  return svg(316, 102, o);
};
const d2Tube = () => {
  const p = img('iodine', 70, 2, 164, 200);
  let o = p.g;
  const [qx, qy] = p.at('q'), [px, py] = p.at('p'), [ix, iy] = p.at('ice'), [wx, wy] = p.at('water'), [vx, vy] = p.at('vapor');
  o += lead(qx, qy, 232, qy - 8) + LS(237, qy - 3, 'Q', { size: 15 }) + lead(px, py, 232, py) + LS(237, py + 5, 'P', { size: 15 });
  o += lead(ix, iy, 232, iy - 14) + LS(237, iy - 10, '얼음', { size: 12 });
  o += lead(wx, wy, 62, wy + 6) + LE(58, wy + 10, '따뜻한 물', { size: 12 }) + lead(vx, vy, 66, vy - 18) + LE(62, vy - 14, '보라색 증기', { size: 12 });
  return svg(300, 204, o);
};
const n3Ice = () => { const p = img('can-ice', 62, 4, 240, 150); let o = p.g; const [cx, cy] = p.at('can'), [ix, iy] = p.at('inside'); o += lead(cx, cy, 62, cy - 14) + LE(58, cy - 10, '음료 캔', { size: 12 }) + lead(ix, iy, 300, iy + 6) + LS(303, iy + 10, '얼음', { size: 12 }); return svg(344, 160, o); };
const d3Jar = () => {
  let o = '';
  const k = 34;
  [['box-ice', '(가)', '0 °C 얼음', 80], ['box-water', '(나)', '0 °C 물', 240]].forEach(([n, a, t, x]) => {
    const p = stand(n, x - 8, 118, k);
    o += p.g + L(x, 160, a + ' ' + t, { size: 13 });
  });
  return svg(320, 168, o);
};
const exPipe = () => {
  const p = img('pot', 64, 4, 216, 164);
  let o = p.g;
  const [cx, cy] = p.at('cloth'), [bx, by] = p.at('big'), [sx, sy] = p.at('sand'), [mx, my] = p.at('small'), [vx, vy] = p.at('veg');
  o += lead(cx, cy, 60, 14) + LE(56, 19, '젖은 천', { size: 14.5 }) + lead(bx + 3, by, 60, by) + LE(56, by + 5, '큰 항아리', { size: 14.5 });
  o += lead(sx, sy, 284, sy - 16) + LS(288, sy - 11, '젖은 모래', { size: 14.5 }) + lead(mx, my, 284, my + 2) + LS(288, my + 7, '작은 항아리', { size: 14.5 });
  o += lead(vx, vy + 4, 284, 162) + LS(288, 167, '채소', { size: 14.5 });
  return svg(372, 176, o);
};
const exLn2 = () => {
  let o = '';
  const k = 24;
  const a = stand('ln2-a', 116, 92, k), b = stand('ln2-b', 116, 214, k);
  o += a.g + b.g;
  const [lx, ly] = a.at('liquid'), [bx, by] = a.at('balloon'), [b2x, b2y] = b.at('balloon');
  o += lead(lx - 10, ly, 16, 108) + LS(2, 120, '액체 질소', { size: 12 }) + lead(bx + 6, by, 252, 30) + LS(236, 24, '부푼 풍선', { size: 12 });
  o += lead(b2x, b2y, 252, b2y - 14) + LS(226, b2y - 20, '쪼그라든 풍선', { size: 12 });
  o += arr(136, 108, 136, 126);
  return svg(310, 236, o);
};
const x3Aircon = () => {
  let o = rect(230, 4, 20, 192, '#d9cfb8', `stroke="${C.ink}" stroke-width="1.2"`);
  for (let y = 14; y < 196; y += 16) o += line(230, y, 250, y - 10, { c: C.soft, w: 0.8 });
  o += LS(8, 20, '실내', { size: 15.5 }) + LE(472, 20, '실외', { size: 15.5 });
  // 냉매관: 위는 (나)→(가), 아래는 (가)→(나)
  const pipe = d => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="8"/><path d="${d}" fill="none" stroke="#e8c79a" stroke-width="5"/>`;
  o += pipe('M330 66H160') + pipe('M160 140H330');
  o += arr(284, 66, 262, 66, { w: 2.6 }) + arr(196, 140, 218, 140, { w: 2.6 });
  o += H(204, 54, '액체 냉매', { size: 15 }) + H(204, 162, '기체 냉매', { size: 15 });
  const unit = (x, t) => rect(x, 46, 100, 114, '#fff', `rx="8" stroke="${C.ink}" stroke-width="1.6"`) + `<path d="M${x + 100 * (x < 240 ? 1 : 0)} 66H${x + 30}c-16 0-16 24 0 24H${x + 70}c16 0 16 24 0 24H${x + 30}c-16 0-16 26 0 26H${x + 100 * (x < 240 ? 1 : 0)}" fill="none" stroke="${C.ink}" stroke-width="3"/>` + L(x + 50, 180, t, { size: 15 });
  o += unit(60, '실내기 (가)') + unit(330, '실외기 (나)');
  for (const y of [76, 103, 130]) o += arr(52, y, 16, y, { w: 1.6 }) + arr(436, y, 470, y, { w: 1.6 });
  o += L(32, 154, '바람', { size: 16 }) + L(454, 154, '바람', { size: 16 });
  return svg(480, 190, o);
};

// ── 융합 읽기: 추뇨 만드는 차례(같은 자리에서 찍은 3D 네 장면)
const steamChuno = () => {
  let o = '';
  ['서리 내리는 밤', '낮 햇볕', '발로 밟기', '말린 감자'].forEach((t, i) => {
    const x = 2 + (i % 2) * 241, y = 2 + Math.floor(i / 2) * 200;
    o += img('chuno-' + (i + 1), x, y, 235, 173).g + rect(x, y, 235, 173, 'none', `stroke="${C.ink}" stroke-width="1.2"`);
    o += `<circle cx="${x + 15}" cy="${y + 15}" r="10" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/>` + L(x + 15, y + 19.5, i + 1, { size: 12.5 }) + L(x + 117, y + 190, t, { size: 13 });
  });
  return svg(480, 400, o);
};

// 찍어 둔 3D 한 장을 그대로 쓰는 그림
const solo = (n, w, h) => () => svg(w, h, img(n, 2, 2, w - 4, h - 4).g);
const n1Perfume = solo('perfume', 220, 150), d2Moth = solo('mothball', 200, 170), n3Butter = solo('butter', 240, 100), n3HeatIce = solo('heat-ice', 170, 200), n1Ink = solo('cup-s1', 140, 160), d3Igloo = solo('igloo', 300, 165);
const d3Paraffin = solo('paraffin', 220, 130), exShapes = solo('water-shapes', 240, 170), exRadiator = solo('radiator', 240, 150), exFog = solo('dryice-smoke', 240, 140);
const pair = (list, w, h) => () => { let o = ''; list.forEach(([n, t], i) => { o += img(n, 4 + i * 158, 2, 150, h).g + L(79 + i * 158, h + 18, t, { size: 13 }); }); return svg(w, h + 24, o); };
const n2Cast = pair([['furnace', '(가)'], ['glasses', '(나)']], 316, 100);
const n2Melt = () => svg(320, 140, img('state-ice', 2, 2, 130, 136).g + img('state-water', 188, 2, 130, 136).g + arr(146, 72, 174, 72));
const d2Acebag = () => {
  let o = img('acebag-a', 2, 2, 150, 92).g + img('acebag-b', 166, 2, 150, 92).g + arr(148, 74, 170, 74);
  o += L(77, 112, '뜨거운 물 붓기', { size: 13 }) + L(241, 112, '잠시 뒤', { size: 13 });
  return svg(320, 118, o);
};
const d1Fan = () => {
  const G = graph({ w: 310, h: 200, l: 46, t: 26, xm: 30, y0: 147.8, ym: 150.2, xs: 5, ys: 0.2, xl: 5, yl: 0.4, xname: '시간(분)', yname: '질량(g)', yticks: [148.4, 148.8, 149.2, 149.6] });
  const pts = [[0, 150], [10, 149.6], [20, 148.4], [30, 148.4]];
  let o = G.g + spans(G, [0, 10, 20, 30], ['', '바람', '뚜껑'], 150.1, 147.8) + path(G, pts, { c: RED, w: 3 }) + pts.map(([a, b]) => dot(G.X(a), G.Y(b), 3.2, RED)).join('');
  for (const v of ['148.0', '150.0']) o += LE(G.X(0) - 6, G.Y(+v) + 4, v, { size: 11.5, w: 600 });
  return svg(310, 200, o);
};
const d3Flame = () => {
  const G = graph({ w: 310, h: 220, t: 24, xm: 12, ym: 100, xs: 1, ys: 10, xl: 2, xname: '가열 시간(분)', yname: '온도(°C)', yticks: [0, 20, 44, 60, 80, 100] });
  let o = G.g + level(G, 44, 4) + path(G, [[0, 20], [4, 44], [10, 44], [12, 56]], { c: C.s, w: 2.8, dash: '8 4' }) + path(G, [[0, 20], [2, 44], [5, 44], [8, 80]], { c: RED, w: 2.8 });
  o += H(G.X(8.6), G.Y(80), 'P', { size: 14, fill: RED }) + H(G.X(11.6), G.Y(64), 'Q', { size: 14, fill: C.s });
  return svg(310, 220, o);
};

export const FIGQ = { n1Perfume, d2Moth, n3Butter, d3Paraffin, exShapes, exRadiator, exFog, n3HeatIce, n1Ink, d3Igloo, n2Melt, n2Cast, d2Acebag, d1Fan, d3Flame, i1Dish, d1Dish, t1Tube, t1Cups, n1Cups, n1Model, t2Graph, i2Wax, exCups, i3Bath, t3Glass, t4Models, n2Models, exModels, d2Boxes, n2Change, d2Particle, n2Cycle, n3Flow, n2Pot, n2Bag,
  t5Heat, t5Two, t6Cool, n3Heat, n3Cool, d3Three, x1Three, exHeat, exHeat2, i3Graph, d1Scales, exDrops, d2Tube, n3Ice, d3Jar, exPipe, exLn2, x3Aircon, steamChuno };
