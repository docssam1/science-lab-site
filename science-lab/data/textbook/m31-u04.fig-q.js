// 3-1 4단원 유형·내신·실력·평가·도전 문항 그림.
import { C, svg, txt, put, INK, SOFT, BLUE, RED, GRID, r1, T, P, path, line, rect, dot, lead, arrow, dimV, dimH, img, chart, series, curve } from './m31-u04.fig-kit.js';

const at = (p, k) => p.at(k);
const NUM = '①②③④⑤';
// 장면 다섯 개를 번호만 붙여 놓는다.
const five = (names, W, H, cells) => {
  let o = '';
  names.forEach((n, i) => { const [x, y, w, h] = cells[i]; o += img(n, x + 4, y + 8, w - 8, h - 10).g + txt(x + 4, y + 17, NUM[i], { size: 18, w: 700, anchor: 'start' }); });
  return svg(W, H, o);
};
const cells32 = [[0, 0, 100, 95], [100, 0, 100, 95], [200, 0, 100, 95], [50, 95, 100, 95], [150, 95, 100, 95]];
const graphQ = (W, H, o, draw) => { const g = chart({ W, H, ...o }); return svg(W, H, g.g + draw(g)); };
const names = (g, list) => list.map(([x, y, s, o]) => T(g.X(x), g.Y(y), s, o)).join('');
const ball = (x, y, r = 10, fill = '#e8674a') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/><circle cx="${r1(x - r * 0.32)}" cy="${r1(y - r * 0.32)}" r="${r1(r * 0.25)}" fill="#fff" opacity=".7"/>`;
const ground = (x1, x2, y) => { let o = line(x1, y, x2, y, { width: 2.4 }); for (let x = x1 + 6; x < x2; x += 14) o += line(x, y + 2, x - 6, y + 9, { width: 1, stroke: SOFT }); return o; };
// 진자: 지지점 (cx, py), 실 길이 L, 각 a(도, 왼쪽이 +)
const bobAt = (cx, py, L, a) => [cx - L * Math.sin(a * Math.PI / 180), py + L * Math.cos(a * Math.PI / 180)];
const stand = (cx, py, w = 60) => rect(cx - w / 2, py - 9, w, 9, C.steel, INK, 1.2) + dot(cx, py, 3.5);
// 레일: 점들을 부드럽게 잇는다(꼭짓점에서 수평).
const rail = pts => { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = (x0 + x1) / 2; d += `C${r1(m)} ${y0} ${r1(m)} ${y1} ${x1} ${y1}`; } return path(d, { stroke: C.steelD, width: 6 }) + path(d, { stroke: '#fff', width: 1.4 }); };
const car = (x, y, fill = '#d0453a') => rect(x - 14, y - 19, 28, 13, fill, INK, 1.3, 4) + [-8, 8].map(d => `<circle cx="${x + d}" cy="${y - 6}" r="4" fill="#333" stroke="#fff" stroke-width="1"/>`).join('');
const cart = (x, y) => rect(x - 26, y - 26, 52, 18, '#9fc0e6', INK, 1.4, 4) + [-15, 15].map(d => `<circle cx="${x + d}" cy="${y - 6}" r="6" fill="#444" stroke="#fff" stroke-width="1"/>`).join('');
const block = (x, y, w, h, s) => rect(x, y, w, h, C.wood, INK, 1.4, 3) + txt(x + w / 2, y + h / 2 + 5, s, { size: 13.5, w: 700 });

export const FIGQ = {
  t1Brake: () => graphQ(300, 150, { xm: 5, ym: 20, xs: 1, ys: 4, xname: '시간(s)', yname: '속력(m/s)', l: 32 }, g => series(g, [[0, 20], [5, 0]], { color: BLUE })),
  t1One: () => graphQ(300, 150, { xm: 5, ym: 15, xs: 1, ys: 3, xname: '시간(s)', yname: '거리(m)', l: 32 }, g => series(g, [[0, 0], [5, 15]], { color: BLUE }) + dot(g.X(4), g.Y(12), 4.2, RED)),
  t1Speed: () => graphQ(300, 150, { xm: 6, ym: 14, xs: 1, ys: 2, yl: 2, xname: '시간(s)', yname: '속력(m/s)', l: 32, size: 12.5 }, g => series(g, [[0, 2], [6, 14]], { color: BLUE })),
  t1Two: () => graphQ(300, 150, { xm: 6, ym: 12, xs: 1, ys: 2, xl: 2, xname: '시간(s)', yname: '거리(m)', l: 32, size: 12.5 }, g => series(g, [[0, 0], [2.4, 12]], { color: BLUE }) + series(g, [[0, 0], [6, 12]], { color: RED, dash: '8 4' }) + names(g, [[2.55, 11.4, 'A', { fill: BLUE, anchor: 'start' }], [5.6, 9.3, 'B', { fill: RED }]])),
  n1DT: () => graphQ(300, 180, { xm: 8, ym: 8, xs: 1, ys: 1, xl: 2, yl: 2, xname: '시간(s)', yname: '거리(m)', l: 30 }, g => series(g, [[0, 0], [2, 8]], { color: INK }) + series(g, [[0, 0], [4, 8]], { color: BLUE, dash: '9 4' }) + series(g, [[0, 0], [8, 8]], { color: RED, dash: '3 4' }) + names(g, [[1.55, 7, 'C', { anchor: 'end' }], [3.45, 7, 'B', { anchor: 'end', fill: BLUE }], [6.6, 7.2, 'A', { fill: RED }]])),
  n1Line: () => graphQ(300, 170, { xm: 10, ym: 10, xs: 1, ys: 1, xv: [], yv: [], grid: false, xname: '시간', yname: '거리', l: 40 }, g => series(g, [[0, 0], [9, 9]], { color: BLUE })),
  n1Scenes: () => five(['n1s1', 'n1s2', 'n1s3', 'n1s4', 'n1s5'], 300, 190, cells32),
  n1Strobe: () => {
    let o = '';
    [[0, 2, 6, 12, 20], [0, 8, 14, 18, 20], [0, 5, 10, 15, 20], [0, 3, 9, 15, 18]].forEach((pos, i) => {
      const y = 28 + i * 46; o += txt(4, y + 5, ['(가)', '(나)', '(다)', '(라)'][i], { size: 14, w: 700, anchor: 'start' }) + line(42, y + 13, 292, y + 13, { stroke: SOFT, width: 1.4 });
      pos.forEach(v => { o += ball(54 + v * 11.4, y, 10); });
    });
    return svg(300, 190, o);
  },
  n1Lift: () => graphQ(300, 180, { xm: 8, ym: 5, xs: 1, ys: 1, xl: 2, xname: '시간(s)', yname: '속력(m/s)', l: 30 }, g => series(g, [[0, 0], [2, 4], [6, 4], [8, 0]], { color: BLUE })),
  n1Robot: () => graphQ(300, 180, { xm: 10, ym: 16, xs: 1, ys: 2, xl: 2, yl: 2, xname: '시간(s)', yname: '거리(m)', l: 30, size: 12.5 }, g => series(g, [[0, 0], [4, 8], [8, 8], [10, 14]], { color: BLUE, marks: true })),
  n1Up: () => graphQ(300, 190, { xm: 4, ym: 12, xs: 1, ys: 3, xname: '시간(s)', yname: '속력(m/s)', l: 32 }, g => series(g, [[0, 0], [4, 12]], { color: BLUE, marks: true })),
  d1Meet: () => graphQ(300, 220, { xm: 10, ym: 60, xs: 1, ys: 10, xname: '시간(s)', yname: '위치(m)', l: 32, r: 56, size: 12.5 }, g => series(g, [[0, 0], [10, 60]], { color: BLUE }) + series(g, [[0, 20], [10, 40]], { color: RED, dash: '8 4' }) + names(g, [[10.15, 58, 'A(소윤)', { fill: BLUE, anchor: 'start', size: 13 }], [10.15, 38, 'B(준호)', { fill: RED, anchor: 'start', size: 13 }]])),
  d1Strobe: () => {
    const X = v => 36 + v * 7.8; let o = '';
    [['A', [0, 5, 10, 15, 20], 34, '#e8674a'], ['B', [0, 8, 16, 24, 32], 100, '#4f8fd8']].forEach(([n, pos, y, c]) => {
      o += txt(6, y + 5, n, { size: 16, w: 800, anchor: 'start' }) + line(X(0) - 6, y + 14, X(33), y + 14, { width: 1.5 });
      pos.forEach(v => { o += ball(X(v), y, 10, c) + line(X(v), y + 14, X(v), y + 20, { width: 1.3 }) + txt(X(v), y + 35, v, { size: 13.5, w: 600 }); });
    });
    o += txt(296, 162, '(cm)', { size: 13, anchor: 'end' });
    return svg(300, 170, o);
  },
  d1TwoV: () => graphQ(300, 220, { xm: 10, ym: 20, xs: 1, ys: 2, xl: 1, yl: 2, xname: '시간(s)', yname: '속력(m/s)', l: 32, size: 12.5 }, g => series(g, [[0, 0], [10, 20]], { color: BLUE }) + series(g, [[0, 10], [10, 10]], { color: RED, dash: '8 4' }) + names(g, [[8.3, 18.3, 'X', { fill: BLUE }], [9, 11.2, 'Y', { fill: RED }]])),
  d1Grid: () => graphQ(300, 230, { xm: 4, ym: 6, xs: 0.5, ys: 0.75, xl: 1, yl: 1.5, xname: '시간(s)', yname: '속력(m/s)', l: 36 }, () => ''),
  d1Stop: () => graphQ(300, 210, { xm: 5, ym: 20, xs: 1, ys: 5, xname: '시간(s)', yname: '속력(m/s)', l: 32 }, g => series(g, [[0, 20], [1, 20], [5, 0]], { color: BLUE, marks: true })),
  d1Walk: () => graphQ(300, 210, { xm: 40, ym: 60, xs: 10, ys: 10, xname: '시간(s)', yname: '거리(m)', l: 32 }, g => series(g, [[0, 0], [20, 30], [30, 30], [40, 60]], { color: BLUE, marks: true })),
  n2Area: () => graphQ(300, 180, { xm: 3, ym: 29.4, xs: 1, ys: 9.8, xname: '시간(s)', yname: '속력(m/s)', l: 40 }, g => series(g, [[0, 0], [3, 29.4]], { color: BLUE, marks: true })),
  n2Graphs: () => {
    const cell = (x, y, label, f) => {
      const X = v => x + 16 + v * 66, Y = v => y + 82 - v * 62;
      let o = arrow(X(0), Y(0), X(1.14), Y(0), { width: 1.5, h: 7 }) + arrow(X(0), Y(0), X(0), Y(1.12), { width: 1.5, h: 7 });
      o += path(P(Array.from({ length: 31 }, (_, i) => [X(i / 30), Y(f(i / 30))])), { stroke: BLUE, width: 2.8 });
      o += txt(x + 6, y + 11, '속력', { size: 12.5, anchor: 'start' }) + txt(X(1.14), Y(0) + 16, '시간', { size: 12.5, anchor: 'end' }) + txt(X(0.5), Y(0) + 27, label, { size: 15, w: 800 });
      return o;
    };
    return svg(300, 230, cell(0, 2, '(가)', () => 0.55) + cell(102, 2, '(나)', t => 0.9 - 0.9 * t) + cell(204, 2, '(다)', t => 0.9 * t) + cell(50, 118, '(라)', t => 0.3 + 0.65 * t) + cell(154, 118, '(마)', t => 0.95 * t * t));
  },
  n2Strobe: () => {
    const Y = v => 34 + v * 1.98; let o = line(118, Y(0), 118, Y(122.5), { stroke: SOFT, width: 1.4 });
    const ly = [34, 51, 73, 121, 189, 277];
    [0, 4.9, 19.6, 44.1, 78.4, 122.5].forEach((v, i) => {
      o += ball(118, Y(v), 7) + line(100, ly[i] - 0, 110, Y(v), { stroke: SOFT, width: 1 }) + txt(94, ly[i] + 5, 'ABCDEF'[i], { size: 15, w: 800 });
      o += line(126, Y(v), 156, ly[i], { stroke: SOFT, width: 1 }) + txt(161, ly[i] + 5, v + ' cm', { size: 14, w: 600, anchor: 'start' });
    });
    o += txt(94, 13, '위치', { size: 13.5 }) + txt(161, 13, 'A에서의 거리', { size: 13.5, anchor: 'start' }) + txt(4, 160, '0.1초', { size: 14, anchor: 'start' }) + txt(4, 178, '간격', { size: 14, anchor: 'start' });
    return svg(300, 290, o);
  },
  n2Paper: () => svg(300, 130, img('n2Paper', 0, 2, 300, 126).g),
  n2Throw: () => {
    const p = img('n4Throw', 0, 26, 220, 190), [x, y] = at(p, 'ball');
    return svg(220, 220, p.g + arrow(x + 26, y + 8, x + 26, y - 30, { color: BLUE, width: 4, h: 13 }) + T(x + 34, y - 8, '29.4 m/s', { anchor: 'start', fill: BLUE }));
  },
  n2Tube: () => {
    const p = img('n2Tube', 0, 0, 300, 250), [fx, fy] = at(p, 'feather'), [bx, by] = at(p, 'ball'), [px, py] = at(p, 'pump');
    return svg(300, 250, p.g + lead(56, fy - 8, fx - 6, fy) + T(52, fy - 8, '깃털', { anchor: 'end' }) + lead(232, by - 8, bx + 6, by) + T(236, by - 6, '쇠구슬', { anchor: 'start' }) + T(px + 6, py - 36, '진공 펌프', { size: 13.5 }));
  },
  d2Drop: () => {
    let o = rect(8, 30, 66, 12, C.steel, INK, 1.3) + line(74, 36, 206, 36, { dash: '6 4', stroke: SOFT });
    o += ball(112, 36, 14, '#4f8fd8') + ball(160, 196, 14) + line(160, 50, 160, 178, { dash: '3 5', stroke: SOFT });
    o += T(112, 70, 'B', { size: 17 }) + T(160, 232, 'A', { size: 17 }) + arrow(196, 60, 196, 120, { color: SOFT }) + T(196, 140, '낙하', { size: 14, fill: SOFT });
    return svg(220, 250, o);
  },
  d2Moon: () => graphQ(300, 280, { xm: 8, ym: 20, xs: 1, ys: 1.6, yv: [4, 8, 12, 16, 20], xname: '시간(s)', yname: '속력(m/s)', l: 32 }, g => [4, 8, 12, 16, 20].map(v => line(g.X(0), g.Y(v), g.X(8), g.Y(v), { stroke: GRID })).join('') + series(g, [[0, 0], [2, 19.6]], { color: BLUE, marks: true }) + series(g, [[0, 0], [8, 12.8]], { color: RED, dash: '8 4' }) + dot(g.X(5), g.Y(8), 4, RED) + names(g, [[2.25, 18.6, '지구', { fill: BLUE, anchor: 'start' }], [7.2, 13.4, '달', { fill: RED }]])),
  d2Two: () => {
    let o = '';
    [0, 1, 4, 9, 16].forEach(k => { o += ball(72, 26 + k * 11.4, 5.7); });
    for (let k = 0; k < 5; k++) {
      const y = 38 + k * 44, x = 218;
      o += path(`M${x - 24} ${y}Q${x} ${y - 30} ${x + 24} ${y}Q${x + 12} ${y - 7} ${x} ${y}Q${x - 12} ${y - 7} ${x - 24} ${y}Z`, { fill: '#f6c445', width: 1.4 });
      o += line(x - 22, y, x, y + 15, { width: 0.9 }) + line(x + 22, y, x, y + 15, { width: 0.9 }) + `<circle cx="${x}" cy="${y + 17}" r="4.5" fill="#f2c9a8" stroke="${INK}" stroke-width="1.2"/>` + line(x, y + 21, x, y + 27, { width: 4 });
    }
    o += T(72, 258, 'A 공', { size: 15 }) + T(218, 258, 'B 낙하산을 편 사람', { size: 14 });
    return svg(300, 264, o);
  },
  d2Grid: () => graphQ(300, 230, { xm: 3, ym: 30, xs: 0.5, ys: 5, xl: 1, xname: '시간(s)', yname: '속력(m/s)', l: 34 }, () => ''),
  d2Tubes: () => {
    const p = img('d2Tubes', 0, 0, 300, 196), [ax] = at(p, 'under0'), [bx] = at(p, 'under1'), [f0x, f0y] = at(p, 'feather0'), [b0x, b0y] = at(p, 'ball0');
    return svg(300, 220, p.g + T(ax, 214, '(가)', { size: 16 }) + T(bx, 214, '(나)', { size: 16 }) + lead(244, 60, at(p, 'feather1')[0] + 2, at(p, 'feather1')[1]) + T(248, 58, '깃털', { anchor: 'start' }) + lead(244, at(p, 'ball1')[1] - 4, at(p, 'ball1')[0] + 6, at(p, 'ball1')[1]) + T(248, at(p, 'ball1')[1], '쇠구슬', { anchor: 'start' }));
  },
  t3Carry: () => {
    let o = ground(8, 292, 126) + block(20, 98, 44, 28, '') + rect(20, 42, 44, 28, C.wood, INK, 1.4, 3) + txt(42, 61, '20 N', { size: 13.5, w: 700 });
    o += arrow(42, 96, 42, 74, { color: RED, width: 3.4 }) + dimV(84, 56, 112, '1 m');
    o += arrow(68, 36, 252, 36, { color: BLUE, width: 3 }) + T(160, 27, '5 m', { fill: BLUE }) + rect(246, 42, 44, 28, 'none', INK, 1.3, 3) + line(66, 56, 244, 56, { dash: '5 5', stroke: SOFT });
    return svg(300, 140, o);
  },
  n3Shelf: () => {
    const Y = h => 172 - h * 46; let o = ground(40, 298, Y(0));
    for (const h of [1, 2, 3]) o += line(40, Y(h), 298, Y(h), { dash: '4 5', stroke: SOFT, width: 1 }) + txt(34, Y(h) + 5, h + ' m', { size: 13.5, anchor: 'end' });
    o += txt(34, Y(0) + 5, '0', { size: 13.5, anchor: 'end' });
    [['A', 1, 3, 46], ['B', 2.5, 2, 96], ['C', 3, 1, 146], ['D', 1.5, 2, 196], ['E', 4, 1, 246]].forEach(([n, m, h, x]) => { o += block(x, Y(h) - 26, 46, 26, n) + rect(x - 2, Y(h), 50, 5, C.steel, INK, 1) + T(x + 23, Y(h) + 19, m + ' kg', { size: 13.5 }); });
    return svg(300, 200, o);
  },
  n3Sled: () => {
    const p = img('n3Sled', 0, 14, 300, 120), [hx, hy] = at(p, 'handle'), [sx] = at(p, 'sled');
    return svg(300, 170, p.g + arrow(hx, hy, hx + 58, hy, { color: RED, width: 3.6, h: 12 }) + T(hx + 36, hy - 12, '60 N', { fill: RED }) + dimH(142, sx, sx + 140, '5 m') + arrow(sx + 108, 133, sx + 140, 133, { width: 1.6, h: 7 }));
  },
  n3Speed: () => {
    let o = '';
    [[58, 'v', 44], [132, '3v', 132]].forEach(([y, s, len]) => { o += line(10, y - 0, 290, y, { width: 2 }) + cart(48, y) + arrow(78, y - 17, 78 + len, y - 17, { color: BLUE, width: 4, h: 13 }) + T(78 + len + 8, y - 12, s, { anchor: 'start', fill: BLUE, size: 16 }); });
    return svg(300, 150, o);
  },
  n3Work: () => five(['n3w1', 'n3w2', 'n3w3', 'n3w4', 'n3w5'], 300, 190, cells32),
  n3Block: () => {
    const p = img('n3Block', 0, 34, 300, 92), [tx, ty] = at(p, 'tail'), [mx, my] = at(p, 'mat'), [bx, by] = at(p, 'block');
    return svg(300, 130, p.g + arrow(tx - 28, ty, tx + 8, ty, { color: BLUE, width: 3.6, h: 11 }) + T(6, 18, '(가) 1 kg, 2 m/s', { anchor: 'start' }) + T(bx, by - 8, '나무 도막') + T(294, 18, '마찰이 있는 면', { anchor: 'end' }) + lead(mx + 2, 24, mx, my));
  },
  n3Car: () => {
    const p = img('n3Car', 0, 36, 300, 112), [fx, fy] = at(p, 'front'), [ax] = at(p, 'ahead'), [cx] = at(p, 'car');
    return svg(300, 160, p.g + arrow(fx, fy, Math.max(ax, fx + 58), fy, { color: BLUE, width: 4, h: 13 }) + T(fx + 34, fy - 14, '10 m/s', { fill: BLUE }) + T(cx, 26, '1000 kg', { size: 15 }));
  },
  n3Crane: () => {
    const p = img('n3Crane', 0, 6, 220, 210), [x, y] = at(p, 'load');
    return svg(220, 220, p.g + arrow(x - 40, y + 16, x - 40, y - 34, { color: RED, width: 4, h: 13 }));
  },
  d3Force: () => graphQ(300, 180, { xm: 5, ym: 20, xs: 1, ys: 5, xname: '이동 거리(m)', yname: '힘(N)', l: 32 }, g => series(g, [[0, 10], [2, 10], [2, 20], [5, 20]], { color: BLUE })),
  d3House: () => {
    const Y = h => 184 - h * 25; let o = ground(8, 292, Y(0));
    o += rect(60, Y(6.6), 130, Y(0) - Y(6.6), '#f6e7c8', INK, 1.6) + path(P([[50, Y(6.6)], [125, 2], [200, Y(6.6)]], true), { fill: '#c5604e', width: 1.5 }) + line(60, Y(3), 190, Y(3), { width: 2.6 });
    o += rect(84, Y(2.2), 30, Y(0) - Y(2.2), '#8a5a3c', INK, 1.2) + rect(130, Y(2.4), 36, 30, '#bfe0f0', INK, 1.2) + rect(120, Y(6.2) - 6, 56, 6 + Y(6) - Y(6.2), '#bfe0f0', INK, 1.2);
    o += txt(72, Y(4.6), '2층', { size: 14, anchor: 'start' }) + txt(130, Y(1.2) + 24, '1층', { size: 14, anchor: 'start' });
    o += path(P([[137, Y(6) - 14], [159, Y(6) - 14], [155, Y(6)], [141, Y(6)]], true), { fill: '#b8643c', width: 1.3 }) + `<circle cx="148" cy="${Y(6) - 19}" r="8" fill="#4f9a4a" stroke="${INK}" stroke-width="1.1"/>` + T(102, Y(5.6), '2 kg', { size: 14 }) + lead(120, Y(5.6) - 4, 137, Y(6) - 8);
    o += line(159, Y(6), 252, Y(6), { dash: '4 4', stroke: SOFT }) + line(190, Y(3), 222, Y(3), { dash: '4 4', stroke: SOFT }) + dimV(216, Y(6), Y(3), '3 m') + dimV(252, Y(6), Y(0), '6 m');
    return svg(300, 200, o);
  },
  d3KE: () => graphQ(300, 180, { xm: 10, ym: 20, xs: 1, ys: 4, xl: 2, xname: '속력²(m²/s²)', yname: '운동 에너지(J)', l: 32 }, g => series(g, [[0, 0], [10, 20]], { color: BLUE }) + series(g, [[0, 0], [10, 10]], { color: RED, dash: '8 4' }) + dot(g.X(4), g.Y(8), 4.2, BLUE) + dot(g.X(8), g.Y(8), 4.2, RED) + names(g, [[8, 18.4, 'A', { fill: BLUE }], [9.6, 11, 'B', { fill: RED }]])),
  d3Stake: () => {
    let o = ground(40, 260, 184) + rect(134, 130, 22, 54, C.wood, INK, 1.4) + rect(128, 124, 34, 7, C.steelD, INK, 1);
    o += line(112, 10, 112, 184, { width: 3, stroke: C.steel }) + line(178, 10, 178, 184, { width: 3, stroke: C.steel });
    o += rect(122, 26, 46, 28, C.steelD, INK, 1.5, 4) + txt(145, 46, 'm', { size: 18, w: 800, fill: '#fff' }) + arrow(145, 60, 145, 92, { color: SOFT });
    o += line(168, 54, 214, 54, { dash: '4 4', stroke: SOFT }) + line(162, 124, 214, 124, { dash: '4 4', stroke: SOFT }) + dimV(206, 54, 124, 'h', { size: 18 }) + T(74, 160, '말뚝', { anchor: 'end' }) + lead(78, 155, 134, 155);
    return svg(300, 200, o);
  },
  d3Lift: () => svg(220, 170, img('d3Lift', 0, 4, 220, 162).g),
  d3Nail: () => {
    const p = img('d3Nail', 0, 0, 220, 220), [wx, wy] = at(p, 'weight'), [tx, ty] = at(p, 'top'), [, hy] = at(p, 'nailHead'), [nx, ny] = at(p, 'nailTip'), [, wdy] = at(p, 'wood'), [ax, ay] = at(p, 'nail');
    return svg(220, 220, p.g + dimV(tx + 6, ty, hy, '1.5 m') + dimV(nx - 6, ny, wdy + 2, '2 cm', { side: -1 }) + T(wx - 32, wy - 10, '2 kg', { anchor: 'end' }) + lead(150, ay + 24, ax + 4, ay + 4) + T(156, ay + 30, '못', { anchor: 'start' }));
  },
  d3Road: () => {
    const p = img('d3Road', 0, 24, 300, 142), [sx, sy] = at(p, 'sign');
    return svg(300, 190, p.g + txt(sx, sy + 5.5, '30', { size: 15, w: 800 }) + T(at(p, 'car')[0], 184, '자동차') + T(at(p, 'cross')[0] + 6, 184, '횡단보도'));
  },
  t4Coaster: () => {
    const Y = h => 128 - h * 10; let o = ground(8, 292, Y(0) + 4) + rail([[40, Y(10)], [112, Y(0)], [180, Y(6)], [212, Y(4)], [262, Y(8)], [290, Y(7)]]);
    o += car(42, Y(10) + 1) + T(30, Y(10) + 6, 'A', { anchor: 'end', size: 16 }) + T(112, Y(0) - 12, 'B', { size: 16 }) + T(180, Y(6) - 10, 'C', { size: 16 }) + T(262, Y(8) - 10, 'D', { size: 16 }) + [[180, 6], [262, 8], [112, 0]].map(([x, h]) => dot(x, Y(h), 4, RED)).join('');
    o += line(56, Y(10), 84, Y(10), { dash: '4 4', stroke: SOFT }) + dimV(72, Y(10), Y(0) + 4, '10 m') + T(132, Y(0) - 8, '0 m', { anchor: 'start', size: 13 });
    return svg(300, 150, o);
  },
  t4Drop: () => {
    const Y = h => 132 - h * 5.6; let o = ground(20, 280, Y(0)) + rect(20, Y(20) + 11, 74, Y(0) - Y(20) - 11, '#e8ddc8', INK, 1.4);
    o += ball(120, Y(20), 11) + `<circle cx="120" cy="${Y(5)}" r="11" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3"/>` + arrow(120, Y(20) + 16, 120, Y(5) - 16, { color: SOFT });
    o += line(134, Y(20), 222, Y(20), { dash: '4 4', stroke: SOFT }) + line(134, Y(5), 176, Y(5), { dash: '4 4', stroke: SOFT }) + dimV(170, Y(5), Y(0), '5 m') + dimV(222, Y(20), Y(0), '20 m');
    return svg(300, 150, o);
  },
  t4Small: () => {
    const Y = h => 124 - h * 220; let o = ground(8, 292, Y(0) + 4) + rail([[40, Y(0.4)], [150, Y(0)], [230, Y(0.25)], [290, Y(0.1)]]);
    o += car(42, Y(0.4) + 1) + line(56, Y(0.4), 98, Y(0.4), { dash: '4 4', stroke: SOFT }) + dimV(84, Y(0.4), Y(0) + 4, '0.4 m') + dot(150, Y(0), 4, RED) + T(150, Y(0) - 12, '가장 낮은 곳', { size: 13.5 });
    return svg(300, 140, o);
  },
  n4Ball: () => {
    const p = img('n4Ball', 0, 0, 220, 200), [x, y] = at(p, 'below');
    return svg(220, 200, p.g + arrow(x, y + 6, x, y + 58, { color: BLUE, width: 4, h: 13 }));
  },
  n4Pend: () => {
    const cx = 150, py = 30, L = 150; const A = bobAt(cx, py, L, 45), B = bobAt(cx, py, L, 0), Cc = bobAt(cx, py, L, -45);
    let o = stand(cx, py) + path(`M${A[0]} ${A[1]}A${L} ${L} 0 0 0 ${Cc[0]} ${Cc[1]}`, { dash: '5 5', stroke: SOFT });
    for (const [p, n, dx] of [[A, 'A', -28], [B, 'B', 0], [Cc, 'C', 28]]) o += line(cx, py, p[0], p[1], { width: 1.4 }) + ball(p[0], p[1], 14, '#e0b03c') + T(p[0] + dx, p[1] + (n === 'B' ? 36 : 6), n, { size: 17 });
    return svg(300, 250, o);
  },
  n4Throw: () => {
    const p = img('n4Throw', 0, 24, 300, 162), [x, y] = at(p, 'ball');
    return svg(300, 190, p.g + arrow(x + 28, y + 14, x + 28, y - 28, { color: BLUE, width: 4, h: 13 }));
  },
  n4Bowl: () => {
    const p = img('n4Bowl', 0, 10, 300, 140); let o = p.g;
    for (const [k, dx, dy] of [['A', -18, 4], ['B', 0, -12], ['C', -14, -6], ['D', -17, 5], ['E', 17, 2]]) { const [x, y] = at(p, k); o += T(x + dx, y + dy, k, { size: 15 }); }
    return svg(300, 155, o);
  },
  n4Coaster: () => {
    const Y = h => 148 - h * 118; let o = ground(8, 292, Y(0) + 10) + rail([[38, Y(1)], [106, Y(0.06)], [176, Y(0.46)], [228, Y(0.22)], [276, Y(0.7)], [292, Y(0.66)]]);
    o += car(40, Y(1) + 1) + T(28, Y(1) + 2, 'A', { anchor: 'end', size: 16 }) + T(106, Y(0.06) - 11, 'B', { size: 16 }) + T(176, Y(0.46) - 11, 'C', { size: 16 }) + T(276, Y(0.7) - 11, 'D', { size: 16 }) + [[106, 0.06], [176, 0.46], [276, 0.7]].map(([x, h]) => dot(x, Y(h), 4, RED)).join('');
    return svg(300, 170, o);
  },
  n4EG: () => graphQ(300, 200, { xm: 10, ym: 100, xs: 2.5, ys: 25, xv: [10], yv: [], xname: '높이(m)', yname: '에너지', l: 30 }, g => series(g, [[0, 0], [10, 92]], { color: BLUE }) + series(g, [[0, 92], [10, 0]], { color: RED, dash: '8 4' }) + names(g, [[9.8, 98, '위치 에너지', { fill: BLUE, anchor: 'end', size: 13.5 }], [0.3, 98, '운동 에너지', { fill: RED, anchor: 'start', size: 13.5 }]])),
  n4Nail: () => {
    const cx = 166, py = 18, L = 166, th = 50, d = 68, rr = L - d; const rad = a => a * Math.PI / 180;
    const A = bobAt(cx, py, L, th), B = [cx, py + L], h = L * (1 - Math.cos(rad(th)));
    let o = stand(cx, py, 50) + line(cx, py, A[0], A[1], { width: 1.6 }) + line(cx, py, B[0], B[1], { dash: '4 4', stroke: SOFT }) + path(`M${A[0]} ${A[1]}A${L} ${L} 0 0 0 ${B[0]} ${B[1]}`, { dash: '5 5', stroke: SOFT });
    o += ball(A[0], A[1], 13, '#e0b03c') + T(A[0] - 17, A[1] + 6, 'A', { size: 19, anchor: 'end' }) + dot(cx, py + d, 6, RED) + T(cx - 16, py + d + 6, 'P', { size: 19 });
    // ㄷ이 A와 같은 높이
    const phi = [0.3, 0.63, 1, 1.45, 1.9].map(k => Math.acos(1 - k * h / rr));
    o += path(`M${B[0]} ${B[1]}` + Array.from({ length: 40 }, (_, i) => { const f = phi[4] * (i + 1) / 40; return `L${r1(cx + rr * Math.sin(f))} ${r1(py + d + rr * Math.cos(f))}`; }).join(''), { dash: '5 5', stroke: SOFT });
    phi.forEach((f, i) => { const x = cx + rr * Math.sin(f), y = py + d + rr * Math.cos(f); o += dot(x, y, 6.5) + T(cx + (rr + 22) * Math.sin(f), py + d + (rr + 22) * Math.cos(f) + 7, 'ㄱㄴㄷㄹㅁ'[i], { size: 20 }); });
    return svg(300, 212, o);
  },
  t2Stone: () => {
    const p = img('exStone', 0, 4, 220, 192), [wx, wy] = at(p, 'watch');
    return svg(220, 200, p.g + T(wx + 24, wy + 5, '2.5 s', { size: 14, anchor: 'start' }));
  },
  t2Graph: () => {
    const g = chart({ W: 300, H: 170, xm: 6, ym: 60, xs: 1, ys: 9.8, xv: [], yv: [], grid: false, xname: '시간(s)', yname: '속력(m/s)', l: 36 });
    const G = (x, y) => [g.X(x), g.Y(y)];
    let o = g.g + series(g, [[0, 0], [5.6, 54.9]], { color: BLUE });
    for (const [x, y, n] of [[1, 9.8, '㉮'], [5, 49, '㉯']]) o += line(g.X(0), g.Y(y), ...G(x, y), { dash: '4 4', stroke: SOFT }) + line(...G(x, y), g.X(x), g.Y(0), { dash: '4 4', stroke: SOFT }) + dot(...G(x, y), 3.6) + T(g.X(0) - 6, g.Y(y) + 4, String(y), { anchor: 'end', size: 13 }) + T(g.X(x), g.Y(0) + 15, n, { size: 13 });
    return svg(300, 170, o);
  },
  t2Two: () => {
    const p = img('exTwo', 0, 0, 220, 192), [ax, ay] = at(p, 'smallUnder'), [bx, by] = at(p, 'bigUnder');
    return svg(220, 200, p.g + T(ax, ay + 14, '0.2 kg', { size: 13.5 }) + T(bx + 4, by + 14, '2 kg', { size: 13.5 }));
  },
  d4AB: () => {
    const Y = h => 146 - h * 11; let o = ground(30, 290, Y(0)) + ball(100, Y(10), 11) + ball(200, Y(5), 15, '#4f8fd8');
    o += T(80, Y(10) + 6, 'A', { anchor: 'end', size: 16 }) + T(116, Y(10) + 6, '1 kg', { anchor: 'start' }) + T(176, Y(5) + 6, 'B', { anchor: 'end', size: 16 }) + T(220, Y(5) + 6, '2 kg', { anchor: 'start' });
    o += dimV(52, Y(10), Y(0), '10 m') + line(52, Y(10), 88, Y(10), { dash: '4 4', stroke: SOFT }) + dimV(264, Y(5), Y(0), '5 m') + line(252, Y(5), 264, Y(5), { dash: '4 4', stroke: SOFT });
    return svg(300, 160, o);
  },
  d4Coaster: () => {
    const Y = h => 176 - h * 7.3; let o = ground(8, 292, Y(0) + 4) + rail([[34, Y(20)], [88, Y(5)], [150, Y(0)], [244, Y(15)], [288, Y(12)]]);
    o += car(36, Y(20) + 1);
    for (const [n, x, h, side] of [['A', 34, 20, 1], ['B', 88, 5, 1], ['C', 150, 0, 1], ['D', 244, 15, 1]]) {
      o += dot(x, Y(h), 4, RED) + T(x + (n === 'A' ? -17 : 0), Y(h) + (n === 'A' ? 4 : -11), n, { size: 16 });
      if (h) o += line(x, Y(h) + 6, x, Y(0) + 4, { dash: '4 4', stroke: SOFT, width: 1.2 }) + T(x + 5, (Y(h) + Y(0)) / 2 + 8, h + ' m', { anchor: 'start', size: 13.5 }); else o += T(x + 30, Y(0) - 9, '0 m', { anchor: 'start', size: 13.5 });
    }
    return svg(300, 190, o);
  },
  d4KEh: () => graphQ(300, 210, { xm: 2.5, ym: 11, xs: 0.5, ys: 2, yv: [2, 4, 6, 8, 9.8], xname: '높이(m)', yname: '운동 에너지(J)', l: 32 }, g => series(g, [[0, 9.8], [2.5, 0]], { color: BLUE, marks: true })),
  d4Pend: () => {
    const cx = 150, py = 24, L = 150; const A = bobAt(cx, py, L, 52), B = bobAt(cx, py, L, 0), Cc = bobAt(cx, py, L, -52);
    let o = stand(cx, py) + path(`M${A[0]} ${A[1]}A${L} ${L} 0 0 0 ${Cc[0]} ${Cc[1]}`, { dash: '5 5', stroke: SOFT });
    for (const [p, n, dx] of [[A, 'A', -26], [B, 'B', 0], [Cc, 'C', 26]]) o += line(cx, py, p[0], p[1], { width: 1.4 }) + ball(p[0], p[1], 13, '#e0b03c') + T(p[0] + dx, p[1] + (n === 'B' ? 33 : 6), n, { size: 17 });
    return svg(300, 220, o);
  },
  d4Damp: () => svg(300, 170, img('d4Damp', 0, 0, 300, 170).g),
  d4Hills: () => {
    let o = ground(8, 292, 160) + rail([[24, 28], [72, 150], [122, 62], [162, 148], [208, 90], [244, 146], [274, 112], [292, 130]]);
    o += car(28, 30) + arrow(60, 56, 92, 86, { width: 2, h: 9, color: SOFT });
    return svg(300, 175, o);
  },
  d4Throw: () => {
    let o = ball(62, 112, 13) + ball(158, 112, 13, '#4f8fd8') + arrow(62, 94, 62, 40, { color: INK, width: 3.6, h: 12 }) + arrow(158, 130, 158, 184, { color: INK, width: 3.6, h: 12 });
    o += T(36, 117, 'A', { size: 17 }) + T(186, 117, 'B', { size: 17 }) + line(78, 112, 142, 112, { dash: '5 5', stroke: SOFT }) + T(110, 104, '같은 높이', { size: 13.5, fill: SOFT }) + ground(20, 200, 206);
    return svg(220, 220, o);
  },
  exDT: () => graphQ(300, 220, { xm: 5, ym: 10, xs: 1, ys: 2, xname: '시간(s)', yname: '거리(m)', l: 32 }, g => series(g, [[0, 0], [2, 8]], { color: BLUE, marks: true }) + series(g, [[0, 0], [4, 8]], { color: RED, dash: '8 4', marks: true }) + names(g, [[2, 9, 'A', { fill: BLUE }], [4, 9, 'B', { fill: RED }]])),
  exMeet: () => graphQ(300, 253, { xm: 10, ym: 30, xs: 1, ys: 2, xl: 1, yl: 4, xname: '시간(s)', yname: '위치(m)', l: 32, size: 12.5 }, g => series(g, [[0, 0], [10, 20]], { color: BLUE }) + series(g, [[0, 30], [10, 0]], { color: RED, dash: '8 4' }) + names(g, [[9.4, 21.3, 'A', { fill: BLUE }], [1, 29, 'B', { fill: RED }]])),
  exRide: () => five(['exr1', 'exr2', 'exr3', 'exr4', 'exr5'], 300, 232, [[0, 0, 150, 64], [150, 0, 150, 76], [0, 76, 150, 70], [150, 76, 150, 108], [0, 156, 150, 74]]),
  exVT: () => graphQ(300, 200, { xm: 5, ym: 14, xs: 1, ys: 2, xname: '시간(s)', yname: '속력(m/s)', l: 32 }, g => series(g, [[0, 12], [4, 0]], { color: BLUE })),
  exFall: () => {
    const cell = (x, y, label, f) => {
      const X = v => x + 20 + v * 33, Y = v => y + 122 - v * 2.2;
      let o = arrow(X(0), Y(0), X(3.6), Y(0), { width: 1.5, h: 7 }) + arrow(X(0), Y(0), X(0), Y(50), { width: 1.5, h: 7 });
      o += path(P(Array.from({ length: 31 }, (_, i) => [X(i / 10), Y(f(i / 10))])), { stroke: BLUE, width: 2.8 });
      o += txt(x + 8, y + 10, '낙하 거리', { size: 12.5, anchor: 'start' }) + txt(X(3.6), Y(0) + 16, '시간', { size: 12.5, anchor: 'end' }) + txt(X(1.4), Y(0) + 27, label, { size: 15, w: 800 });
      return o;
    };
    return svg(300, 312, cell(0, 0, '(가)', t => 14.7 * t) + cell(152, 0, '(나)', () => 24) + cell(0, 158, '(다)', t => 4.9 * t * t) + cell(152, 158, '(라)', t => 44.1 * (1 - (1 - t / 3) ** 2.4)));
  },
  exRun: () => {
    const p = img('exRun', 0, 0, 300, 170), [sx, sy] = at(p, 'start'), [ex, ey] = at(p, 'end'), [wx, wy] = at(p, 'watch');
    const y = Math.max(sy, ey) + 16;
    return svg(300, 195, p.g + dimH(y, sx, ex, '50 m') + T(wx + 20, wy + 5, '5.0 s', { size: 14, anchor: 'start' }) + T(sx, y - 9, '출발', { size: 13 }) + T(ex, y - 9, '결승', { size: 13 }));
  },
  exStone: () => {
    const p = img('exStone', 0, 4, 220, 192), [wx, wy] = at(p, 'watch');
    return svg(220, 200, p.g + T(wx + 24, wy + 5, '1.5 s', { size: 14, anchor: 'start' }));
  },
  exTwo: () => {
    const p = img('exTwo', 0, 0, 220, 192), [ax, ay] = at(p, 'smallUnder'), [bx, by] = at(p, 'bigUnder');
    return svg(220, 200, p.g + T(ax, ay + 14, '0.1 kg', { size: 13.5 }) + T(bx + 4, by + 14, '10 kg', { size: 13.5 }));
  },
  exCart: () => {
    const p = img('exCart', 0, 24, 300, 106), [hx, hy] = at(p, 'hand'), [sx, sy] = at(p, 'start'), [ex, ey] = at(p, 'end'), [cx, cy] = at(p, 'cart');
    return svg(300, 160, p.g + arrow(hx - 6, hy, hx + 40, hy, { color: RED, width: 3.6, h: 12 }) + T(hx + 14, hy - 12, '8 N', { fill: RED }) + T(cx + 14, 18, '4 kg 수레', {}) + dimH(Math.max(sy, ey) + 14, sx, ex, '4 m'));
  },
  exLift: () => {
    const p = img('exLift', 0, 8, 220, 140), [bx, by] = at(p, 'box'), [x, y] = at(p, 'bottom'), [, fy] = at(p, 'floor');
    return svg(220, 160, p.g + dimV(x + 6, y, fy, '0.8 m') + T(bx + 26, by - 14, '5 kg', { anchor: 'start' }));
  },
  exShelf: () => {
    const Y = h => 275 - h * 77; let o = ground(20, 290, Y(0));
    for (const [n, m, h, x] of [['A', 3, 2, 74], ['B', 4, 3, 184]]) o += rect(x - 8, Y(h), 72, 7, C.steel, INK, 1.2) + block(x, Y(h) - 32, 56, 32, n) + T(x + 28, Y(h) + 24, m + ' kg', { size: 15 });
    o += dimV(46, Y(2), Y(0), '2 m', { side: -1, size: 15 }) + line(46, Y(2), 66, Y(2), { dash: '4 4', stroke: SOFT }) + dimV(268, Y(3), Y(0), '3 m', { side: -1, size: 15 }) + line(248, Y(3), 268, Y(3), { dash: '4 4', stroke: SOFT });
    return svg(300, 290, o);
  },
  exCoaster: () => {
    const Y = h => 204 - h * 10.4; let o = ground(8, 292, Y(0) + 4) + rail([[36, Y(16)], [130, Y(4)], [226, Y(10)], [290, Y(7)]]);
    o += car(38, Y(16) + 1);
    for (const [n, x, h] of [['A', 36, 16], ['B', 130, 4], ['C', 226, 10]]) o += dot(x, Y(h), 4, RED) + T(x + (n === 'A' ? -18 : 0), Y(h) + (n === 'A' ? 4 : -12), n, { size: 16 }) + line(x, Y(h) + 6, x, Y(0) + 4, { dash: '4 4', stroke: SOFT, width: 1.2 }) + T(x + 6, (Y(h) + Y(0)) / 2 + 10, h + ' m', { anchor: 'start', size: 14 });
    return svg(300, 220, o);
  },
  exDrop: () => {
    let o = ground(20, 200, 232) + rect(20, 40, 56, 192, '#e8ddc8', INK, 1.4);
    for (let y = 58; y < 210; y += 34) o += rect(33, y, 30, 18, '#bfe0f0', INK, 1);
    o += ball(104, 30, 13) + arrow(104, 50, 104, 100, { color: SOFT }) + line(120, 30, 164, 30, { dash: '4 4', stroke: SOFT }) + dimV(164, 30, 232, '40 m', { size: 15 });
    return svg(220, 248, o);
  },
  exPend: () => {
    const cx = 150, py = 26, L = 150; const A = bobAt(cx, py, L, 50), B = bobAt(cx, py, L, 0);
    let o = stand(cx, py) + path(`M${A[0]} ${A[1]}A${L} ${L} 0 0 0 ${B[0]} ${B[1]}`, { dash: '5 5', stroke: SOFT }) + line(cx, py, A[0], A[1], { width: 1.4 }) + line(cx, py, B[0], B[1], { dash: '4 4', stroke: SOFT });
    o += ball(A[0], A[1], 13, '#e0b03c') + T(A[0] - 24, A[1] + 5, 'A', { size: 17 }) + `<circle cx="${B[0]}" cy="${B[1]}" r="13" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3"/>` + T(B[0], B[1] + 34, '최저점', { size: 14 });
    o += line(A[0] + 14, A[1], 214, A[1], { dash: '4 4', stroke: SOFT }) + line(B[0] + 16, B[1], 214, B[1], { dash: '4 4', stroke: SOFT }) + dimV(208, A[1], B[1], '0.4 m', { size: 15 });
    return svg(300, 215, o);
  },
  exSlide: () => svg(300, 180, img('exSlide', 0, 0, 300, 180).g),
  x0Bus: () => {
    let o = rect(8, 58, 284, 20, '#8d9096', INK, 1.2) + line(14, 68, 286, 68, { dash: '10 8', stroke: '#fff', width: 2 });
    const bus = x => rect(x - 26, 30, 52, 28, '#f2b632', INK, 1.4, 6) + [-18, -4, 10].map(d => rect(x + d, 35, 9, 10, '#cfe8f7', INK, 0.8)).join('') + [-15, 15].map(d => `<circle cx="${x + d}" cy="58" r="6" fill="#333" stroke="#fff" stroke-width="1"/>`).join('');
    o += bus(36) + line(122, 22, 122, 58, { width: 2 }) + rect(104, 6, 36, 18, '#2f6b4a', 'none', 0, 4) + txt(122, 20, '정류장', { size: 12.5, w: 700, fill: '#fff' });
    o += dimH(96, 14, 122, '2 km') + dimH(96, 122, 286, '3 km') + T(36, 24, '출발', { size: 13.5 }) + line(286, 26, 286, 58, { width: 2 }) + path('M286 26l-20 7l20 7z', { fill: '#c92f27', width: 1 }) + T(284, 20, '도착', { size: 13.5, anchor: 'end' });
    return svg(300, 122, o);
  },
  x1Chase: () => graphQ(300, 250, { xm: 7, ym: 30, xs: 1, ys: 5, xname: '시간(s)', yname: '속력(m/s)', l: 32 }, g => series(g, [[0, 10], [7, 10]], { color: RED, dash: '8 4' }) + series(g, [[0, 0], [7, 28]], { color: BLUE }) + names(g, [[0.7, 11.2, 'X', { fill: RED }], [6.4, 28, 'Y', { fill: BLUE }]])),
  x5Two: () => graphQ(300, 230, { xm: 2, ym: 22, xs: 0.5, ys: 4.9, yv: [4.9, 9.8, 14.7, 19.6], xname: '시간(s)', yname: '속력(m/s)', l: 40 }, g => series(g, [[0, 0], [2, 19.6]], { color: BLUE, marks: true }) + series(g, [[0, 19.6], [2, 0]], { color: RED, dash: '8 4', marks: true }) + names(g, [[1.8, 20.2, 'A', { fill: BLUE }], [0.22, 20.2, 'B', { fill: RED }]])),
  x2Drop: () => {
    let o = ground(20, 200, 240) + ball(80, 32, 13) + line(80, 48, 80, 220, { dash: '4 5', stroke: SOFT }) + `<circle cx="80" cy="96" r="13" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3"/>` + T(80, 102, '?', { size: 17, halo: 0 });
    o += line(96, 32, 168, 32, { dash: '4 4', stroke: SOFT }) + dimV(160, 32, 240, '10 m', { size: 15 }) + T(58, 37, '정지', { anchor: 'end' });
    return svg(220, 260, o);
  },
  x4Slope: () => {
    let o = ground(8, 292, 160) + path(P([[40, 56], [134, 160], [40, 160]], true), { fill: '#dce8f5', width: 1.6 }) + line(134, 160, 290, 160, { stroke: '#a8763e', width: 6 });
    for (let x = 142; x < 290; x += 10) o += line(x, 156, x + 5, 164, { stroke: '#fff', width: 1.2 });
    o += `<g transform="rotate(47.9 52 69)">${rect(52 - 16, 69 - 26, 32, 24, C.wood, INK, 1.4, 3)}</g>` + T(92, 48, '2 kg', { anchor: 'start', size: 15 }) + lead(90, 46, 66, 56);
    o += dimV(24, 56, 160, '', {}) + T(8, 46, '1.6 m', { anchor: 'start', size: 15 }) + T(70, 140, '매끄러운 빗면', { size: 13, anchor: 'start', halo: 0 });
    o += T(212, 184, '거친 면(마찰력 7 N)', { size: 14 });
    return svg(300, 195, o);
  },
  x6Road: () => {
    const p = img('x6Road', 0, 30, 300, 70), [fx, fy] = at(p, 'front'), [ax, ay] = at(p, 'dimA'), [bx] = at(p, 'dimB'), [cx] = at(p, 'car'), [hx] = at(p, 'head');
    return svg(300, 130, p.g + arrow(cx - 6, 24, cx + 46, 24, { color: BLUE, width: 3.6, h: 12 }) + T(cx + 52, 29, '20 m/s', { anchor: 'start', fill: BLUE }) + T(hx, 20, '사람') + dimH(105, ax, bx, '35 m'));
  },
};
