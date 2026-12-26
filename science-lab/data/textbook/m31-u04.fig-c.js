// 3-1 4단원 「운동과 에너지」 개념·탐구·읽기 그림과 개념 지도.
import { C, svg, txt, put, INK, SOFT, BLUE, RED, GRID, r1, T, P, path, line, rect, dot, lead, arrow, dimV, dimH, img, chart, series, curve } from './m31-u04.fig-kit.js';

const at = (p, k) => p.at(k);

export const FIGC = {
  l1Strobe: () => {
    const p = img('l1Strobe', 0, 0, 480, 96); let o = p.g;
    ['r0', 'r12', 'r24', 'r36', 'r48', 'r60'].forEach((k, i) => { const [x, y] = at(p, k); o += T(x, y + 14, i * 12, { size: 13 }); });
    const [ux, uy] = at(p, 'unit'); o += T(ux + 6, uy + 14, 'cm', { size: 13 });
    return svg(480, 110, o);
  },
  l1Graph: () => {
    const a = chart({ W: 240, H: 150, xm: 4, ym: 8, xs: 1, ys: 2, xname: '시간(s)', yname: '거리(m)', l: 30, r: 26, t: 28, b: 36 });
    const b = chart({ W: 240, H: 150, x0: 240, xm: 4, ym: 4, xs: 1, ys: 1, yl: 2, xname: '시간(s)', yname: '속력(m/s)', l: 30, r: 26, t: 28, b: 36 });
    const area = rect(b.X(0), b.Y(2), b.X(4) - b.X(0), b.Y(0) - b.Y(2), '#cfe0f5');
    return svg(480, 150, a.g + series(a, [[0, 0], [4, 8]], { color: BLUE, marks: true }) + b.g + area + series(b, [[0, 2], [4, 2]], { color: BLUE }) + T((b.X(0) + b.X(4)) / 2, b.Y(1) + 5, '이동 거리 8 m', { size: 13, halo: 0 }));
  },
  l1Change: () => {
    const g = chart({ W: 480, H: 150, xm: 4, ym: 12, xs: 1, ys: 3, xname: '시간(s)', yname: '속력(m/s)', l: 34, r: 56, t: 26, b: 36 });
    return svg(480, 150, g.g + series(g, [0, 1, 2, 3, 4].map(t => [t, 2 * t]), { color: BLUE, marks: true }) + series(g, [0, 1, 2, 3, 4].map(t => [t, 12 - 3 * t]), { color: RED, marks: true, dash: '8 4' })
      + T(g.X(4) + 8, g.Y(8) + 5, '(가)', { anchor: 'start', fill: BLUE }) + T(g.X(0.5) + 4, g.Y(10.5) - 6, '(나)', { anchor: 'start', fill: RED }));
  },
  i1Track: () => {
    const p = img('i1Track', 0, 32, 300, 96), [ax] = at(p, 'A'), [bx] = at(p, 'B');
    return svg(300, 130, p.g + T(ax, 20, '(가)') + T(bx, 20, '(나)'));
  },
  l2Strobe: () => {
    const p = img('l2Strobe', 0, 0, 150, 388); let o = p.g;
    const lab = (k, s) => { const [x, y] = at(p, k); return T(x + 2, y + 5, s, { size: 14, anchor: 'start' }); };
    const [x0, y0] = at(p, 'b0'); o += T(x0 + 16, y0 + 1, '0', { anchor: 'start' });
    o += lab('h49', '4.9') + lab('h196', '19.6') + lab('h441', '44.1') + lab('h784', '78.4');
    o += T(x0 + 16, y0 - 22, '(cm)', { anchor: 'start', size: 13 });
    return svg(150, 390, o);
  },
  l2Graph: () => {
    const g = chart({ W: 300, H: 180, xm: 0.5, ym: 5, xs: 0.1, ys: 1, xname: '시간(s)', yname: '속력(m/s)', l: 30 });
    return svg(300, 180, g.g + series(g, [[0, 0], [0.5, 4.9]], { color: BLUE }) + [[0.05, 0.49], [0.15, 1.47], [0.25, 2.45], [0.35, 3.43], [0.45, 4.41]].map(([a, b]) => dot(g.X(a), g.Y(b), 4.2, RED)).join(''));
  },
  l2Tube: () => {
    const p = img('l2Tube', 0, 0, 300, 180), [ax, ay] = at(p, 'under0'), [bx] = at(p, 'under1');
    return svg(300, 200, p.g + T(ax, 196, '공기 있음') + T(bx, 196, '공기 뺌'));
  },
  i2Balls: () => {
    const p = img('i2Balls', 0, 0, 200, 378); let o = p.g;
    for (const v of [0, 20, 40, 60, 80]) { const [x, y] = at(p, 'r' + v); o += T(x + 3, y + 5, v, { size: 12.5, anchor: 'start' }); }
    const [sx] = at(p, 'steel'), [rx] = at(p, 'rubber');
    o += T(sx + 6, 392, '쇠공 500 g', { size: 13.5 }) + T(rx - 6, 392, '고무공 50 g', { size: 13.5 });
    return svg(300, 398, `<g transform="translate(50 0)">${o}</g>`);
  },
  l3Work: () => {
    const p = img('l3Work', 0, 0, 480, 134); const [px, py] = at(p, 'push'), [mx, my] = at(p, 'move'), [wx, wy] = at(p, 'wallPush');
    return svg(480, 150, p.g + arrow(px - 22, py, px + 18, py, { color: RED, width: 4, h: 13 }) + T(px - 6, py - 12, '힘', { fill: RED })
      + arrow(mx, my + 8, mx + 62, my + 8, { color: BLUE, width: 3 }) + T(mx + 36, my + 27, '이동 방향', { fill: BLUE })
      + arrow(wx - 24, wy, wx + 14, wy, { color: RED, width: 4, h: 13 }) + T(wx - 10, wy - 12, '힘', { fill: RED })
      + T(at(p, 'one')[0], 147, '(1) 상자가 밀려 감') + T(at(p, 'two')[0], 147, '(2) 벽은 그대로'));
  },
  l3Pile: () => {
    const p = img('l3Pile', 0, 0, 300, 214); let o = p.g;
    [1, 2, 3].forEach(i => {
      const [tx, ty] = at(p, 'top' + i), [, zy] = at(p, 'zero' + i), [ax, ay] = at(p, 'after' + i);
      o += dimV(tx, ty, zy, i + ' m', { side: -1, size: 13 }) + lead(ax + 4, 214, ax - 4, ay + 1) + T(ax + 7, 226, 2 * i + ' cm', { size: 13, fill: RED });
    });
    const [wx, wy] = at(p, 'w1'); o += T(wx, wy - 31, '2 kg', { size: 13 });
    return svg(300, 230, o);
  },
  l3Cart: () => {
    const p = img('l3Cart', 0, 10, 480, 112); const [tx, ty] = at(p, 'tail'), [cx] = at(p, 'cart'), [sx, sy] = at(p, 'start'), [ex] = at(p, 'end'), [gx, gy] = at(p, 'gate'), [bx, by] = at(p, 'block');
    return svg(480, 150, p.g + arrow(tx - 34, ty, tx + 10, ty, { color: BLUE, width: 4, h: 13 }) + T(tx - 14, ty - 12, '속력', { fill: BLUE })
      + T(gx, 14, '속력 측정기') + T(bx + 14, by - 12, '나무 도막', { anchor: 'start' }) + dimH(sy + 16, sx, ex, '밀려난 거리', { size: 14 }));
  },
  i3Pile: () => {
    const p = img('i3Pile', 0, 0, 300, 200); const lab = (k, x, y, s, a = 'start') => { const [px, py] = at(p, k); return lead(x + (a === 'start' ? -4 : 4), y - 5, px, py) + T(x, y, s, { anchor: a }); };
    return svg(300, 200, p.g + lab('tube', 222, 104, '안내 관') + lab('weight', 222, 50, '추') + lab('nail', 222, 140, '못') + lab('foam', 222, 180, '스타이로폼') + lab('ruler', 62, 90, '자', 'end'));
  },
  l4Fall: () => {
    const xs = [70, 205, 340], hs = [20, 62, 104], full = 74; let o = line(10, 140, 470, 140, { width: 2.4 });
    o += arrow(20, 30, 20, 112, { color: SOFT }) + T(28, 76, '낙하', { anchor: 'start', fill: SOFT, size: 13 });
    [[1, 0], [0.5, 0.5], [0.1, 0.9]].forEach(([u, k], i) => {
      const x = xs[i], y = hs[i] + 6, bx = x + 40, base = 116;
      o += `<circle cx="${x}" cy="${y}" r="11" fill="#e8674a" stroke="#8a2d18" stroke-width="1.6"/>`;
      o += rect(bx, base - full * u, 22, full * u, '#8fb4e3', INK, 1.3) + rect(bx + 30, base - full * k, 22, full * k, '#f2b56b', INK, 1.3);
      for (let j = 3; j < full * k; j += 7) o += line(bx + 30, base - j, bx + 52, base - j, { width: 0.8 });
      o += line(bx - 6, base, bx + 58, base, { width: 1.4 }) + txt(bx + 26, 133, ['위', '중간', '아래'][i], { size: 14, w: 700 });
    });
    o += line(104, 42, 420, 42, { dash: '6 4', width: 1.6 }) + T(424, 46, '합은 일정', { anchor: 'start', size: 13 });
    o += rect(150, 146 - 10, 0, 0) + rect(150, 3, 14, 12, '#8fb4e3', INK) + txt(170, 14, '위치 에너지', { size: 13, anchor: 'start' }) + rect(272, 3, 14, 12, '#f2b56b', INK) + line(272, 9, 286, 9, { width: 0.8 }) + txt(292, 14, '운동 에너지', { size: 13, anchor: 'start' });
    return svg(480, 150, o);
  },
  l4Graph: () => {
    const g = chart({ W: 300, H: 190, xm: 10, ym: 120, xs: 2, ys: 20, xv: [2, 4, 6, 8, 10], yv: [49, 98], xname: '높이(m)', yname: '에너지(J)', l: 30, r: 16, grid: false });
    let o = g.g + line(g.X(0), g.Y(49), g.X(10), g.Y(49), { stroke: GRID }) + series(g, [[0, 98], [10, 98]], { width: 2.4, dash: '9 4' }) + series(g, [[0, 0], [10, 98]], { color: BLUE }) + series(g, [[0, 98], [10, 0]], { color: RED, dash: '3 4', width: 3.2 });
    o += T(g.X(5), g.Y(98) - 7, '역학적 에너지', { size: 13 }) + T(g.X(8.4), g.Y(58), '위치', { size: 13, fill: BLUE, anchor: 'start' }) + T(g.X(1.6), g.Y(58), '운동', { size: 13, fill: RED, anchor: 'end' });
    return svg(300, 190, o);
  },
  l4Coaster: () => {
    const p = img('l4Coaster', 0, 4, 480, 146); let o = p.g; const [ax, ay] = at(p, 'A'), [ex, ey] = at(p, 'E');
    o += line(ax + 6, ay, ex - 6, ey, { dash: '6 5', width: 1.5, stroke: SOFT }) + T((ax + ex) / 2, ay - 7, '같은 높이', { size: 13, fill: SOFT });
    for (const k of 'ABCDE') { const [x, y] = at(p, k); o += T(x + (k === 'A' ? -12 : 0), y + (k === 'A' ? 5 : -10), k, { size: 16 }); }
    return svg(480, 150, o);
  },
  l4Pend: () => {
    const p = img('l4Pend', 0, 0, 480, 150); const [ax, ay] = at(p, 'A'), [bx, by] = at(p, 'B'), [cx, cy] = at(p, 'C');
    return svg(480, 150, p.g + line(ax + 14, ay, cx - 14, cy, { dash: '6 5', stroke: SOFT, width: 1.5 }) + T(bx + 40, ay - 6, '같은 높이', { size: 13, fill: SOFT, anchor: 'start' })
      + T(ax - 24, ay + 5, 'A', { size: 16 }) + T(bx - 24, by - 4, 'B', { size: 16 }) + T(cx + 24, cy + 5, 'C', { size: 16 })
      + arrow(bx + 14, by, bx + 84, by, { color: BLUE, width: 4, h: 13 }) + T(bx + 56, by + 22, '속력', { fill: BLUE }) + arrow(ax + 8, ay + 18, ax + 26, ay + 36, { color: BLUE, width: 3, h: 9 }) + arrow(cx - 26, cy + 36, cx - 8, cy + 18, { color: BLUE, width: 3, h: 9 }));
  },
  i4Tube: () => {
    const p = img('i4Tube', 0, 0, 300, 250); let o = p.g;
    for (const [k, h] of [['O', '1.0 m'], ['A', '0.9 m'], ['B', '0.6 m'], ['C', '0.1 m']]) { const [x, y] = at(p, k), [rx, ry] = at(p, k + 'r'); o += T(x + 6, y + (k === 'O' ? 11 : 5), k, { anchor: 'start', size: 15 }) + T(rx - 8, ry + 5, h, { anchor: 'end', size: 13.5 }); }
    const [ax, ay] = at(p, 'A'), [bx, by] = at(p, 'B'), [cx, cy] = at(p, 'C'), [qx, qy] = at(p, 'ball');
    o += lead(228, by - 6, bx + 26, by) + line(228, by - 6, ax + 26, ay, { width: 1.1 }) + line(228, by - 6, cx + 26, cy, { width: 1.1 }) + T(232, by - 8, '속력', { anchor: 'start', size: 13.5 }) + T(232, by + 9, '측정기', { anchor: 'start', size: 13.5 });
    o += lead(228, qy - 20, qx + 7, qy - 4) + T(232, qy - 16, '쇠구슬', { anchor: 'start', size: 13.5 });
    return svg(300, 250, o);
  },
  stepArea: () => {
    const g = chart({ W: 300, H: 180, xm: 5, ym: 10, xs: 1, ys: 1, xv: [], yv: [], xname: '시간', yname: '속력', l: 56, grid: false });
    const v0 = 3, v1 = 9, t = 4;
    let o = rect(g.X(0), g.Y(v0), g.X(t) - g.X(0), g.Y(0) - g.Y(v0), '#d5e4f6') + path(P([[g.X(0), g.Y(v0)], [g.X(t), g.Y(v0)], [g.X(t), g.Y(v1)]], true), { fill: '#f7ddb8', stroke: 'none' }) + g.g;
    o += series(g, [[0, v0], [t, v1]], { color: INK }) + line(g.X(0), g.Y(v0), g.X(t), g.Y(v0), { dash: '5 4' }) + line(g.X(t), g.Y(0), g.X(t), g.Y(v1), { dash: '5 4' }) + line(g.X(0), g.Y(v1), g.X(t), g.Y(v1), { dash: '5 4' });
    o += T(g.X(0) - 8, g.Y(v0) + 5, 'v₀', { anchor: 'end', size: 15 }) + T(g.X(0) - 8, g.Y(v1) + 5, 'v₀ + at', { anchor: 'end', size: 14 }) + T(g.X(t), g.Y(0) + 17, 't');
    o += T(g.X(2), g.Y(1.5) + 5, 'v₀ × t', { size: 15, halo: 0 }) + T(g.X(2.85), g.Y(4.3) + 5, '½ × t × at', { size: 14, halo: 0 });
    return svg(300, 180, o);
  },
  stepV: () => {
    const g = chart({ W: 300, H: 180, xm: 5, ym: 14, xs: 1, ys: 2, xname: '시간(s)', yname: '속력(m/s)', l: 32 });
    return svg(300, 180, g.g + series(g, [[0, 4], [5, 14]], { color: BLUE, marks: true }));
  },
  steamMoon: () => svg(300, 200, img('steamMoon', 0, 0, 300, 200).g),
  map: (opt = {}) => {
    const blank = !!opt.blank, ans = !!opt.answer, LINE = '#7d8798';
    const box = (x, y, w, h, fill) => rect(x, y, w, h, fill, INK, 1.3, 8);
    const t = (x, y, s, o = {}) => txt(x, y, s, { size: 14, w: 600, ...o });
    const note = (x, y, s, o = {}) => txt(x, y, s, { size: 12.5, w: 600, fill: SOFT, ...o });
    const slot = (x, y, mark, word, w) => rect(x, y - 15, w, 21, '#fff', '#8d8d8d', 1.5, 4) + txt(x + w / 2, y + 1, ans ? word : mark, { size: 14, w: 800, fill: ans ? RED : INK });
    const to = (a, b, c, d) => arrow(a, b, c, d, { color: LINE, width: 2, h: 8 });
    const fork = (x, y, xm, ys, x2) => ys.map(v => line(x, y, xm, y, { stroke: LINE, width: 2 }) + line(xm, y, xm, v, { stroke: LINE, width: 2 }) + to(xm, v, x2, v)).join('');
    let o = fork(84, 116, 92, [50, 178], 102) + fork(160, 50, 172, [22, 74], 186) + fork(160, 178, 172, [138, 206], 186);
    o += rect(2, 94, 82, 44, '#27344d', 'none', 0, 10) + txt(43, 113, '운동과', { size: 14, w: 800, fill: '#fff' }) + txt(43, 131, '에너지', { size: 14, w: 800, fill: '#fff' });
    o += box(102, 32, 58, 36, '#e3eefb') + t(131, 55, '운동', { size: 15, w: 800 }) + box(102, 160, 58, 36, '#fdf0d8') + t(131, 183, '에너지', { size: 15, w: 800 });
    // 운동 갈래
    o += box(186, 4, 112, 36, '#e3eefb') + t(242, 27, '등속 운동', { w: 800 });
    o += box(186, 52, 112, 44, '#e3eefb') + t(242, 71, '속력이 변하는', { w: 800 }) + t(242, 89, '운동', { w: 800 });
    o += to(298, 22, 376, 22) + note(337, 15, '그래프로') + box(378, 2, 180, 40, '#fff') + t(468, 19, '시간-거리 그래프의') + t(468, 36, '기울기 = 속력');
    o += to(298, 74, 376, 74) + note(337, 66, '중력만') + note(337, 89, '받으면') + box(378, 50, 180, 50, '#f7e4ee') + t(468, 68, '자유 낙하', { w: 800 });
    o += blank ? t(387, 91, '1초마다', { anchor: 'start', size: 13 }) + slot(437, 90, '㉠', '9.8', 40) + t(481, 91, 'm/s씩 증가', { anchor: 'start', size: 13 }) : t(468, 91, '1초마다 9.8 m/s씩 증가');
    // 에너지 갈래
    o += box(186, 118, 112, 40, '#fdf0d8') + t(242, 135, '일', { w: 800 }) + t(242, 152, '= 힘 × 거리', { size: 13 });
    o += to(298, 138, 376, 138) + note(337, 130, '들어 올려') + box(378, 118, 180, 40, '#fdf0d8');
    o += blank ? slot(414, 143, '㉡', '위치', 46) + t(466, 143, '에너지', { anchor: 'start', w: 800 }) : t(468, 143, '위치 에너지', { w: 800 });
    o += to(468, 158, 468, 190) + note(478, 172, '떨어지며 전환', { anchor: 'start' }) + note(478, 186, '(중력이 일)', { anchor: 'start' });
    o += box(378, 192, 180, 36, '#fdf0d8') + t(468, 215, '운동 에너지', { w: 800 });
    o += to(376, 214, 300, 214) + note(340, 208, '더하면') + to(378, 154, 300, 198);
    o += box(186, 180, 112, 60, '#e6f3e4') + t(242, 196, '역학적 에너지', { w: 800 }) + note(242, 211, '마찰 없으면', { fill: INK });
    o += blank ? slot(219, 232, '㉢', '보존', 46) : t(242, 231, '보존', { w: 800 });
    return svg(560, 242, o);
  },
};
