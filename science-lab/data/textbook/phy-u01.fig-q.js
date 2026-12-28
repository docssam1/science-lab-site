// 물리학 1단원 문제 그림(유형·내신·실력·평가·도전). 문제의 답은 그림에 적지 않는다.
import { C, svg, SHOTS, imgW, r1, fitQ, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, F, dim, ground, ceil, wall, str, block, ball, support, pulley, cart, person, spring, tag, pill, graph } from './phy-u01.fig-lib.js';

const P = (x, y, t, o = {}) => T(x, y, t, { halo: '', ...o });
const beam = (x1, x2, y, fill = C.wood) => rect(x1, y - 6, x2 - x1, 12, fill, `rx="3" stroke="${C.ink}" stroke-width="1.3"`);
const bar0 = (x1, x2, y) => rect(x1, y - 4, x2 - x1, 8, '#AAB4C0', `rx="3" stroke="${C.ink}" stroke-width="1.2"`);
const weight = (cx, top, label, w = 34, h = 26, fill = '#B9BFC8') => box(cx - w / 2, top, w, h, { fill, rx: 4, sw: 1.3 }) + P(cx, top + h / 2 + 4.5, label, { size: 12 });
const arcDeg = (cx, cy, r, a0, a1) => { const p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return path(`M${r1(x0)} ${r1(y0)}A${r} ${r} 0 0 ${a1 > a0 ? 1 : 0} ${r1(x1)} ${r1(y1)}`, { c: C.soft, w: 1.2 }); };
const triangleRatio = (x, y, dx, dy, a, b) => line(x, y, x + dx, y, { c: C.soft, w: 1, dash: '3 3' }) + line(x + dx, y, x + dx, y + dy, { c: C.soft, w: 1, dash: '3 3' }) + P(x + dx / 2, y + (dy < 0 ? 14 : -5), a, { size: 11.5, fill: C.soft }) + P(x + dx + (dx > 0 ? 8 : -8), y + dy / 2 + 4, b, { size: 11.5, fill: C.soft });
// v-t 같은 꺾은선 그래프
const lineGraph = ({ pts, xm, ym, ylo = 0, xticks, yticks, xname, yname, w = 240, h = 130, c = BLUE, extra = () => '', W = 330, H = 200, x0 = 50 }) => {
  const G = graph({ x0, y0: h + 34, w, h, xm, ym, ylo, xticks, yticks, xname, yname });
  return svg(W, H, G.g + poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c, w: 3 }) + extra(G));
};

// ── 유형
const t1Lamp = () => {
  const kx = 150, ky = 108;
  let o = ceil(130, 250, 28) + wall(38, 70, 150, -1);
  o += str(kx, ky, 210, 28) + str(38, ky, kx, ky) + str(kx, ky, kx, 138);
  o += path(`M${kx - 18} 138h36l8 24h-52z`, { fill: '#F6D36B', w: 1.4 }) + circ(kx, 166, 6, '#FFF3C4', `stroke="${C.ink}" stroke-width="1"`);
  o += dot(kx, ky, 4);
  o += T(196, 70, '㉠', { size: 14, anchor: 'start' }) + T(88, ky - 9, '㉡', { size: 14 }) + T(kx + 34, 160, '12 N', { anchor: 'start' });
  o += line(kx, ky, kx + 40, ky, { c: C.soft, w: 1, dash: '3 3' }) + line(kx + 30, ky, kx + 30, ky - 40, { c: C.soft, w: 1, dash: '3 3' }) + P(kx + 15, ky + 13, '3', { size: 11.5, fill: C.soft }) + P(kx + 38, ky - 17, '4', { size: 11.5, fill: C.soft });
  return svg(300, 182, o);
};
const t2Wrench = () => {
  const bx = 46, by = 86, k = 9;
  let o = poly([[bx - 15, by], [bx - 8, by - 14], [bx + 8, by - 14], [bx + 15, by], [bx + 8, by + 14], [bx - 8, by + 14]], { fill: C.steel, w: 1.3 }) + circ(bx, by, 5, C.steelD)
    + rect(bx + 8, by - 8, 30 * k - 8, 16, '#AAB4C0', `rx="7" stroke="${C.ink}" stroke-width="1.3"`);
  o += F(bx + 25 * k, by - 8 - 46, 0, 46, '') + T(bx + 25 * k + 10, by - 34, '40 N', { fill: RED, anchor: 'start' });
  o += dot(bx + 12.5 * k, by, 3.2) + T(bx + 12.5 * k, by - 18, 'P', { size: 13 });
  o += dim(bx, 122, bx + 12.5 * k, 122, '12.5 cm') + dim(bx, 148, bx + 25 * k, 148, '25 cm') + line(bx, by + 16, bx, 154, { c: C.soft, w: 0.8, dash: '3 3' }) + P(bx - 2, 66, '볼트', { size: 11.5 });
  return svg(330, 160, o);
};
const t3Bridge = () => {
  const x0 = 60, L = 360, X = m => x0 + L * m / 10, y = 108;
  let o = rect(X(0), y - 8, L, 16, '#BFC5CC', `rx="3" stroke="${C.ink}" stroke-width="1.3"`);
  o += [0.25, 9.75].map(m => box(X(m) - 9, y + 8, 18, 40, { fill: '#D9D0BE', rx: 2 })).join('') + ground(20, 460, y + 48);
  o += imgW('truck', X(2) - 46, y - 8 - 54, 92).g;
  o += F(X(2), y + 10, 0, 34, '') + T(X(2) + 8, y + 34, '6000 N', { fill: RED, anchor: 'start' });
  o += F(X(5), y + 8, 0, 30, '') + T(X(5) + 8, y + 32, '상판 2000 N', { fill: RED, anchor: 'start' });
  o += dim(X(0), 36, X(2), 36, '2 m') + dim(X(0), y + 62, X(10), y + 62, '10 m', { below: true });
  o += T(X(0) - 16, y + 34, 'A', { size: 14 }) + T(X(10) + 16, y + 34, 'B', { size: 14 });
  return svg(480, 190, o);
};
const t4Boxes = () => {
  const k = 1.5;
  let o = ground(10, 390, 140);
  [['A', 40, 80, 70], ['B', 40, 40, 200], ['C', 20, 80, 320]].forEach(([n, w, h, cx]) => {
    o += box(cx - w * k / 2, 140 - h * k, w * k, h * k, { fill: '#EBD6AE', rx: 2, sw: 1.5 }) + dot(cx, 140 - h * k / 2, 3.6, RED) + P(cx, 140 - h * k / 2 - 8, n, { size: 14 })
      + dim(cx - w * k / 2, 154, cx + w * k / 2, 154, w + ' cm', { below: true }) + dim(cx + w * k / 2 + 14, 140 - h * k, cx + w * k / 2 + 14, 140, h + ' cm', {});
  });
  return svg(410, 182, o);
};
const d1Forces = () => {
  let o = ground(30, 330, 120) + cart(180, 120, 90);
  o += F(225, 88, 48, 0, '') + T(280, 80, '8 N', { fill: RED }) + F(225, 106, 28, 0, '') + T(260, 111, '4 N', { fill: RED, anchor: 'start' });
  o += F(135, 97, -76, 0, '') + T(96, 88, '15 N', { fill: RED });
  o += T(64, 140, '왼쪽', { size: 11.5, fill: C.soft }) + T(300, 140, '오른쪽', { size: 11.5, fill: C.soft });
  return svg(360, 148, o);
};
const d1Two = () => {
  const kx = 150, ky = 100;
  let o = ceil(70, 160, 26) + wall(266, 66, 140, 1);
  // ㉡: 위 왼쪽 방향(수평 3, 수직 4)
  o += str(kx, ky, kx - 55.5, 26) + str(kx, ky, 266, ky) + str(kx, ky, kx, 130) + block(kx, 160, 44, 30, { label: '24 N', fill: '#B9BFC8' }) + dot(kx, ky, 4);
  o += T(100, 54, '㉡', { size: 14, anchor: 'end' }) + T(215, ky - 9, '㉠', { size: 14 });
  o += triangleRatio(kx, ky, -30, -40, '3', '4');
  return svg(300, 172, o);
};
const d1Book = () => {
  let o = ground(20, 260, 140) + rect(60, 104, 150, 10, C.wood, `stroke="${C.ink}" stroke-width="1.3"`) + line(72, 114, 72, 140, { w: 5, c: C.woodD }) + line(198, 114, 198, 140, { w: 5, c: C.woodD });
  o += block(135, 104, 96, 24, { fill: '#7FA6C9', label: '책 20 N' });
  // 손
  o += path('M128 36q2 -14 12 -12l2 24q10 -8 16 -1q4 6 -1 16l-13 17h-22l-12 -13q-3 -9 6 -10l6 4z', { fill: C.skin, w: 1.3 });
  o += F(176, 40, 0, 38, '') + T(184, 56, '10 N', { fill: RED, anchor: 'start' });
  return svg(270, 128, `<g transform="translate(0,-18)">${o}</g>`);
};
const d1Wrench5 = () => {
  const bx = 60, by = 98;
  let o = poly([[bx - 15, by], [bx - 8, by - 14], [bx + 8, by - 14], [bx + 15, by], [bx + 8, by + 14], [bx - 8, by + 14]], { fill: C.steel, w: 1.3 }) + circ(bx, by, 5, C.steelD)
    + rect(bx + 8, by - 8, 290, 16, '#AAB4C0', `rx="7" stroke="${C.ink}" stroke-width="1.3"`);
  const X = v => bx + v;
  o += F(X(70), by - 8, 0, -44, '') + tag(X(70), by - 70, 'A');
  o += F(X(160), by - 8, 0, -44, '') + tag(X(160), by - 70, 'B');
  o += F(X(298), by, 46, 0, '') + tag(X(360), by, 'C');
  o += F(X(290), by - 8, -30, -34, '') + tag(X(248), by - 56, 'D');
  o += F(X(290), by + 8, 0, 46, '') + tag(X(290), by + 70, 'E');
  o += P(bx - 4, by + 32, '볼트', { size: 11.5 });
  return svg(440, 180, o);
};
const d1Seesaw = () => {
  const c = 200, y = 100, X = m => c + m * 56;
  let o = beam(X(-2.3), X(2.7), y) + support(c, y + 6, 30) + ground(60, 360, y + 36);
  o += person(X(-2), y - 6, 48, '#C9705A') + person(X(-1), y - 6, 40, '#2F8A5B') + person(X(2.5), y - 6, 52, '#3D6FA5');
  o += T(X(-2), y - 62, '200 N') + T(X(-1), y - 54, '150 N') + T(X(2.5), y - 66, '?');
  o += dim(X(-2), y + 52, c, y + 52, '2 m', { below: true }) + dim(c, y + 52, X(2.5), y + 52, '2.5 m', { below: true }) + dim(X(-1), y + 26, c, y + 26, '1 m');
  return svg(400, 174, o);
};
const d1Beam = () => {
  const x0 = 60, L = 330, y = 100, X = m => x0 + L * m / 6;
  let o = beam(X(0), X(6), y) + support(X(0) + 4, y + 6, 26) + support(X(6) - 4, y + 6, 26) + ground(30, 420, y + 32);
  o += person(X(1), y - 6, 50) + T(X(1) + 16, y - 40, '600 N', { anchor: 'start' }) + F(X(3), y + 6, 0, 30, '') + T(X(3) + 8, y + 23, '판 300 N', { fill: RED, anchor: 'start' });
  o += T(X(0) - 14, y + 24, 'A', { size: 14 }) + T(X(6) + 14, y + 24, 'B', { size: 14 });
  o += dim(X(0), y - 64, X(1), y - 64, '1 m') + dim(X(0), y + 52, X(6), y + 52, '6 m', { below: true });
  return svg(440, 176, o);
};
const d1Sign = () => {
  const x0 = 60, L = 240, y = 82;
  let o = ceil(40, 340, 24) + str(x0, 24, x0, y) + str(x0 + L, 24, x0 + L, y) + bar0(x0, x0 + L, y);
  o += str(x0 + 80, y + 4, x0 + 80, y + 30) + box(x0 + 48, y + 30, 64, 34, { fill: '#F6D36B', rx: 4, sw: 1.3 }) + P(x0 + 80, y + 52, '90 N');
  o += T(x0 - 14, y + 4, 'A', { size: 14 }) + T(x0 + L + 14, y + 4, 'B', { size: 14 }) + dim(x0, 60, x0 + 80, 60, '1 m') + dim(x0, y + 86, x0 + L, y + 86, '3 m', { below: true });
  return svg(360, 186, o);
};
const d1Tilt3 = () => {
  const one = (bx, deg, w, h, name) => {
    const th = deg * Math.PI / 180, rot = (x, y) => [bx + x * Math.cos(th) - y * Math.sin(th), 130 + x * Math.sin(th) + y * Math.cos(th)];
    const [gx, gy] = rot(-w / 2, -h / 2);
    return poly([rot(0, 0), rot(-w, 0), rot(-w, -h), rot(0, -h)], { fill: '#EBD6AE', w: 1.6 }) + line(gx, gy, gx, 142, { c: C.soft, w: 1.2, dash: '4 3' }) + dot(gx, gy, 4.2, RED) + dot(bx, 130, 3.4) + P(bx - 24, 160, name, { size: 13.5 });
  };
  // (가) 안쪽, (나) 바깥, (다) 같은 밑면에 더 높은 무게중심
  return svg(440, 168, ground(10, 430, 130) + one(92, 14, 48, 72, '(가)') + one(212, 54, 48, 72, '(나)') + one(368, 20, 48, 108, '(다)'));
};
const d1Ft = () => {
  const G = graph({ x0: 46, y0: 162, w: 240, h: 130, xm: 6, ym: 14, xticks: [2, 4, 6], yticks: [4, 8, 12], xname: '시간(s)', yname: 'F (N)' });
  let o = G.g + [[0, 2, 12], [2, 4, 8], [4, 6, 4]].map(([a, b, v]) => line(G.X(a), G.Y(v), G.X(b), G.Y(v), { c: BLUE, w: 3.4 })).join('') + [2, 4].map((t, i) => line(G.X(t), G.Y([12, 8][i]), G.X(t), G.Y([8, 4][i]), { c: BLUE, w: 1.2, dash: '3 3' })).join('');
  return svg(340, 200, o);
};
const d1Barrow = () => {
  const s = SHOTS.barrow, w = 320, g = imgW('barrow', 8, 26, w), h = s.h / s.w * w;
  const [ax, ay] = g.at('axle'), [lx, ly] = g.at('load'), [hx, hy] = g.at('hand');
  let o = g.g + F(lx, ly + 2, 0, 46, '') + T(lx + 8, ly + 40, '600 N', { fill: RED, anchor: 'start' }) + F(hx - 4, hy - 2, 0, -40, '') + T(hx + 4, hy - 34, 'F', { fill: RED, size: 14, anchor: 'start' });
  const y = h + 40;
  o += line(ax, ay, ax, y + 26, { c: C.soft, w: 0.9, dash: '3 3' }) + line(lx, ly + 48, lx, y, { c: C.soft, w: 0.9, dash: '3 3' }) + line(hx - 4, hy, hx - 4, y + 26, { c: C.soft, w: 0.9, dash: '3 3' });
  o += dim(ax, y, lx, y, '0.4 m') + dim(ax, y + 24, hx - 4, y + 24, '1.2 m', { below: true });
  return svg(350, r1(y + 46), o);
};
const d1Rod3 = () => {
  const c = 200, y = 62, X = cm => c + cm * 3.8;
  let o = bar0(X(-40), X(46), y) + support(c, y + 4, 30) + T(c, y - 12, 'O', { size: 13 });
  const hang = (x, label, h = 44) => str(x, y + 4, x, y + h) + weight(x, y + h, label);
  o += hang(X(-30), '4 N', 40) + hang(X(20), '3 N', 40) + hang(X(40), 'F', 40);
  o += dim(X(-30), 32, c, 32, '30 cm') + dim(c, 32, X(20), 32, '20 cm') + dim(c, 138, X(40), 138, '40 cm', { below: true });
  o += line(c, y - 8, c, 34, { c: C.soft, w: 0.8, dash: '3 3' }) + line(X(40), y + 68, X(40), 138, { c: C.soft, w: 0.8, dash: '3 3' });
  return svg(420, 164, o);
};
const d1Gr = () => {
  const panel = (i, name, pts) => {
    const x = (i % 3) * 160, y = Math.floor(i / 3) * 140;
    const G = graph({ x0: x + 30, y0: y + 112, w: 100, h: 80, xm: 1, ym: 1, grid: false });
    let o = G.g + TS(x + 6, y + 14, 'B가 받치는 힘', { size: 11 }) + P(x + 30, y + 128, 'A', { size: 12 }) + P(x + 130, y + 128, 'B', { size: 12 });
    o += poly(pts.map(([a, b]) => [G.X(a), G.Y(b)]), { c: BLUE, w: 3 }) + line(G.X(1), G.Y(0), G.X(1), G.Y(0) - 4) + P(x + 80, y + 128, name, { size: 13.5 });
    return o;
  };
  const curve = Array.from({ length: 21 }, (_, i) => [i / 20, 0.3 + 0.62 * (i / 20) ** 2.4]);
  const o = panel(0, '(가)', [[0, 0.55], [1, 0.55]]) + panel(1, '(나)', [[0, 0], [1, 0.85]]) + panel(2, '(다)', [[0, 0.92], [1, 0.3]]) + panel(3, '(라)', curve) + panel(4, '(마)', [[0, 0.3], [1, 0.92]])
    + T(400, 190, '가로축: 트럭의 위치', { size: 12, fill: C.soft });
  return svg(480, 276, o);
};
const d1Over2 = () => {
  const x0 = 46, L = 360, y = 84, X = m => x0 + L * m / 8;
  let o = beam(X(0), X(8), y) + support(X(0) + 3, y + 6, 24) + support(X(6), y + 6, 24) + ground(20, 440, y + 30);
  o += weight(X(2), y - 34, '300 N', 52, 28, '#E9C58F') + F(X(4), y + 6, 0, 28, '') + T(X(4) + 8, y + 22, '판 600 N', { fill: RED, anchor: 'start' });
  o += T(X(0) - 14, y + 22, 'A', { size: 14 }) + T(X(6) + 20, y + 22, 'B', { size: 14 });
  o += dim(X(0), 30, X(2), 30, '2 m') + dim(X(0), y + 50, X(6), y + 50, '6 m', { below: true }) + dim(X(0), y + 76, X(8), y + 76, '8 m', { below: true });
  return svg(450, 186, o);
};
const d1Over = () => {
  const x0 = 50, L = 350, y = 100, X = m => x0 + L * m / 5;
  let o = beam(X(0), X(5), y) + support(X(0) + 3, y + 6, 24) + support(X(4), y + 6, 24) + ground(20, 440, y + 30);
  o += person(X(4.2), y - 6, 50) + T(X(4.2) + 16, y - 40, '300 N', { anchor: 'start' }) + F(X(2.5), y + 6, 0, 28, '') + T(X(2.5) + 8, y + 22, '판 100 N', { fill: RED, anchor: 'start' });
  o += T(X(0) - 14, y + 22, 'A', { size: 14 }) + T(X(4) - 18, y + 22, 'B', { size: 14 });
  o += dim(X(0), y + 50, X(4), y + 50, '4 m', { below: true }) + dim(X(4), y + 50, X(5), y + 50, '1 m', { below: true }) + dim(X(4), 30, X(4.2), 30, '') + T(X(4.2) + 10, 34, '0.2 m', { size: 12, anchor: 'start' }) + line(X(4), 36, X(4), y - 8, { c: C.soft, w: 0.9, dash: '3 3' }) + line(X(4.2), 36, X(4.2), 46, { c: C.soft, w: 0.9, dash: '3 3' });
  return svg(440, 176, o);
};

const t2Cars = () => {
  let o = ground(20, 420, 92) + cart(110, 92, 80, { label: 'A 2 kg' }) + cart(245, 92, 90, { label: 'B 3 kg', fill: '#C9705A' }) + str(150, 72, 200, 72) + T(175, 62, '실', { size: 12 });
  o += F(292, 72, 82, 0, '') + T(336, 60, '25 N', { fill: RED });
  return svg(420, 104, o);
};
const t2Brake = () => {
  let o = rect(10, 96, 410, 20, '#C9CCD1') + line(20, 106, 410, 106, { c: '#fff', w: 2, dash: '14 10' });
  o += imgW('car', 36, 52, 96).g + A(138, 60, 196, 60, { c: BLUE, w: 3 }) + T(168, 50, '20 m/s', { fill: BLUE }) + A(84, 36, 34, 36, { c: RED, w: 2.6 }) + T(96, 40, '가속도 4 m/s²', { fill: RED, anchor: 'start' });
  o += `<g opacity=".35">${imgW('car', 312, 52, 96).g}</g>` + T(360, 46, '정지', { fill: C.soft }) + dim(84, 130, 360, 130, '?', { below: true });
  return svg(430, 152, o);
};
const t2Graph = () => lineGraph({ pts: [[0, 0], [2, 8], [5, 8], [9, 0]], xm: 10, ym: 10, xticks: [2, 5, 9], yticks: [4, 8], xname: '시간(s)', yname: '속도(m/s)', W: 340, H: 200, w: 250, extra: G => line(G.X(2), G.Y(8), G.X(2), G.Y(0), { c: C.soft, w: 1, dash: '4 3' }) + line(G.X(5), G.Y(8), G.X(5), G.Y(0), { c: C.soft, w: 1, dash: '4 3' }) });
const t2Stop = () => {
  let o = rect(10, 92, 420, 18, '#C9CCD1') + line(20, 101, 420, 101, { c: '#fff', w: 2, dash: '14 10' });
  o += imgW('car', 20, 52, 90).g + path('M338 92V58l20 34z', { fill: '#F6C445', w: 1.4 }) + P(350, 50, '위험', { size: 12.5 });
  o += line(65, 112, 65, 140, { c: C.soft, w: 1, dash: '3 3' }) + line(330, 112, 330, 140, { c: C.soft, w: 1, dash: '3 3' }) + dim(65, 132, 140, 132, '반응', { below: true }) + dim(140, 132, 330, 132, '제동', { below: true }) + line(140, 112, 140, 138, { c: C.soft, w: 1, dash: '3 3' });
  o += A(120, 62, 178, 62, { c: BLUE, w: 3 }) + T(150, 52, '20 m/s', { fill: BLUE }) + T(66, 34, '위험을 본 곳', { size: 12 }) + T(330, 34, '멈춘 곳', { size: 12 }) + line(65, 40, 65, 52, { w: 1, c: C.soft }) + line(330, 40, 330, 60, { w: 1, c: C.soft });
  return svg(440, 158, o);
};
const d2Force = () => {
  let o = ground(40, 320, 100) + cart(180, 100, 90, { label: '4 kg' }) + F(225, 76, 80, 0, '') + T(268, 66, '20 N', { fill: RED }) + F(135, 76, -34, 0, '') + T(104, 66, '8 N', { fill: RED });
  return svg(360, 112, o);
};
const d2Af = () => {
  const G = graph({ x0: 46, y0: 160, w: 230, h: 120, xm: 8, ym: 4, xticks: [2, 4, 6, 8], yticks: [1, 1.5, 2, 3], xname: '알짜힘(N)', yname: 'a (m/s²)' });
  let o = G.g + poly([[G.X(0), G.Y(0)], [G.X(7.2), G.Y(3.6)]], { c: BLUE, w: 2.8 }) + poly([[G.X(0), G.Y(0)], [G.X(8), G.Y(2)]], { c: RED, w: 2.8 }) + dot(G.X(6), G.Y(3), 3.6, BLUE) + dot(G.X(6), G.Y(1.5), 3.6, RED) + T(G.X(6.4), G.Y(3.6), 'A', { fill: BLUE, size: 14 }) + T(G.X(7.4), G.Y(2.2), 'B', { fill: RED, size: 14 }) + line(G.X(6), G.Y(0), G.X(6), G.Y(3), { c: C.soft, w: 1, dash: '4 3' });
  return svg(320, 196, o);
};
const d2Road = () => {
  let o = rect(10, 84, 390, 18, '#C9CCD1') + line(20, 93, 390, 93, { c: '#fff', w: 2, dash: '14 10' });
  o += imgW('car', 20, 42, 90).g + A(114, 56, 144, 56, { c: BLUE, w: 3 }) + T(130, 46, '10 m/s', { fill: BLUE }) + T(66, 26, '0초', { size: 12 });
  o += imgW('car-red', 268, 42, 90).g + A(362, 56, 404, 56, { c: BLUE, w: 3 }) + T(384, 46, '30 m/s', { fill: BLUE }) + T(314, 26, '8초', { size: 12 });
  return svg(420, 108, o);
};
const d2Seg = () => lineGraph({ pts: [[0, 0], [2, 6], [4, 6], [5, 10], [8, 6], [9, 0]], xm: 10, ym: 12, xticks: [2, 4, 5, 8, 9], yticks: [6, 10], xname: '시간(s)', yname: '속도(m/s)', W: 370, H: 204, w: 280, h: 128 });
const d2Throw = () => lineGraph({ pts: [[0, 20], [4, -20]], xm: 4.5, ym: 25, ylo: -25, xticks: [2, 4], yticks: [-20, 0, 20], xname: '시간(s)', yname: '속도(m/s)', W: 320, H: 204, w: 200 });
const d2AB = () => {
  const G = graph({ x0: 46, y0: 164, w: 220, h: 126, xm: 4.4, ym: 13, xticks: [2, 4], yticks: [6, 12], xname: '시간(s)', yname: '속도(m/s)' });
  let o = G.g + line(G.X(0), G.Y(6), G.X(4), G.Y(6), { c: BLUE, w: 3 }) + line(G.X(0), G.Y(0), G.X(4), G.Y(12), { c: RED, w: 3 }) + line(G.X(4), G.Y(0), G.X(4), G.Y(12), { c: C.soft, w: 1, dash: '4 3' })
    + T(G.X(0.6), G.Y(7.1), 'A', { fill: BLUE, size: 14 }) + T(G.X(3.4), G.Y(11.6), 'B', { fill: RED, size: 14 });
  return svg(320, 202, o);
};
const d2Stop = () => {
  let o = rect(10, 78, 410, 18, '#C9CCD1') + line(20, 87, 410, 87, { c: '#fff', w: 2, dash: '14 10' });
  o += imgW('car', 20, 38, 90).g + A(114, 52, 160, 52, { c: BLUE, w: 3 }) + T(138, 42, '15 m/s', { fill: BLUE }) + path('M356 78V46l20 32z', { fill: '#F6C445', w: 1.4 }) + P(366, 38, '위험', { size: 12.5 });
  o += line(65, 100, 65, 124, { c: C.soft, w: 1, dash: '3 3' }) + line(150, 100, 150, 124, { c: C.soft, w: 1, dash: '3 3' }) + line(330, 100, 330, 124, { c: C.soft, w: 1, dash: '3 3' });
  o += dim(65, 118, 150, 118, '0.8초', { below: true }) + dim(150, 118, 330, 118, '감속 5 m/s²', { below: true });
  return svg(430, 144, o);
};
const e2Atwood = () => {
  let o = ceil(50, 170, 16) + str(110, 16, 110, 34) + pulley(110, 46, 18);
  o += str(92, 46, 92, 118) + str(128, 46, 128, 96) + block(92, 154, 46, 36, { fill: '#7FA6C9', label: 'A' }) + block(128 + 4, 122, 38, 26, { fill: '#C9705A', label: 'B', tc: '#fff' });
  o += T(62, 140, '3 kg', { anchor: 'end' }) + T(160, 112, '2 kg', { anchor: 'start' });
  return svg(230, 166, o);
};
const e2Three = () => {
  let o = ground(20, 440, 92) + cart(80, 92, 62, { label: 'A', size: 13 }) + cart(190, 92, 74, { label: 'B', fill: '#C9705A', size: 13 }) + cart(312, 92, 88, { label: 'C', fill: '#8A6FB0', size: 13 });
  o += str(111, 72, 153, 72) + str(227, 72, 268, 72) + F(358, 72, 66, 0, '') + T(394, 60, '12 N', { fill: RED });
  o += P(80, 116, '1 kg') + P(190, 116, '2 kg') + P(312, 116, '3 kg');
  return svg(460, 126, o);
};
const e2At = () => {
  const G = graph({ x0: 46, y0: 106, w: 230, h: 66, xm: 6.4, ym: 4, ylo: -3, xticks: [2, 4, 6], yticks: [-2, 0, 3], xname: '시간(s)', yname: 'a (m/s²)' });
  const y = v => G.Y(v);
  const o = G.g + line(G.X(0), y(3), G.X(2), y(3), { c: RED, w: 3.2 }) + line(G.X(2), y(0), G.X(4), y(0), { c: RED, w: 3.2 }) + line(G.X(4), y(-2), G.X(6), y(-2), { c: RED, w: 3.2 }) + [2, 4].map((t, i) => line(G.X(t), y([3, 0][i]), G.X(t), y([0, -2][i]), { c: C.soft, w: 1, dash: '3 3' })).join('');
  return svg(320, 196, o);
};
const e2Chase = () => {
  let o = rect(10, 118, 410, 18, '#C9CCD1') + line(20, 127, 410, 127, { c: '#fff', w: 2, dash: '14 10' });
  o += imgW('car-red', 26, 30, 86).g + T(20, 24, 'A', { size: 14, anchor: 'start' }) + A(116, 46, 168, 46, { c: BLUE, w: 3 }) + T(144, 36, '15 m/s (일정)', { fill: BLUE, anchor: 'start' });
  o += imgW('car', 26, 78, 86).g + T(20, 78, 'B', { size: 14, anchor: 'start' }) + A(116, 98, 150, 98, { c: RED, w: 3 }) + T(156, 102, '정지에서 3 m/s²', { fill: RED, anchor: 'start' });
  o += line(70, 24, 70, 142, { c: C.ink, w: 1, dash: '5 4' }) + T(74, 156, '기준선', { size: 12, anchor: 'start' });
  return svg(430, 164, o);
};

const t3Hang = () => {
  let o = ceil(60, 200, 18) + str(130, 18, 130, 98) + block(130, 134, 50, 36, { fill: '#B9BFC8', label: '추' });
  o += F(118, 98, 0, -46, '') + T(108, 66, '㉠', { fill: RED, anchor: 'end', size: 14 });
  o += F(118, 116, 0, 46, '') + T(108, 156, '㉡', { fill: RED, anchor: 'end', size: 14 });
  o += F(142, 98, 0, 46, '') + T(152, 132, '㉢', { fill: RED, anchor: 'start', size: 14 });
  o += T(150, 50, '줄', { size: 12, anchor: 'start', fill: C.soft });
  return svg(260, 170, o);
};
const carts2 = (rows) => svg(460, 40 + rows.length * 90, rows.map(([y, name, items]) => ground(60, 450, y) + T(30, y - 14, name, { size: 13 }) + items).join(''));
const t3Collide = () => {
  const y = 76;
  let o = ground(20, 440, y) + cart(100, y, 96, { label: 'A 2 kg' }) + cart(330, y, 70, { label: 'B 1 kg', fill: '#C9705A', size: 11.5 });
  o += A(86, 24, 148, 24, { c: BLUE, w: 3 }) + T(116, 16, '4 m/s', { fill: BLUE }) + A(344, 24, 308, 24, { c: BLUE, w: 3 }) + T(326, 16, '2 m/s', { fill: BLUE });
  return svg(460, 96, o);
};
const t3Bat = () => {
  let o = path('M250 50q40 -4 116 -30q14 -4 18 8q4 12 -10 16l-112 34q-18 4 -22 -12q-2 -12 10 -16z', { fill: C.wood, w: 1.5 });
  o += ball(196, 60, 12, { fill: '#F4F4EE' }) + A(60, 46, 130, 46, { c: BLUE, w: 3 }) + T(96, 36, '30 m/s', { fill: BLUE }) + A(132, 82, 40, 82, { c: RED, w: 3 }) + T(86, 100, '40 m/s (맞은 뒤)', { fill: RED });
  o += T(196, 40, '0.15 kg', { size: 12 });
  return svg(400, 112, o);
};
const t3Tri = () => {
  const G = graph({ x0: 46, y0: 146, w: 200, h: 110, xm: 3.6, ym: 10, xticks: [1, 2, 3], yticks: [4, 8], xname: '시간(s)', yname: '힘(N)' });
  return svg(290, 186, G.g + poly([[G.X(0), G.Y(0)], [G.X(1.5), G.Y(8)], [G.X(3), G.Y(0)]], { c: BLUE, w: 3, fill: '#DCEBF8' }) + line(G.X(0), G.Y(8), G.X(1.5), G.Y(8), { c: C.soft, w: 1, dash: '4 3' }));
};
const t3Throw = () => {
  const s = SHOTS.thrower, w = 330, g = imgW('thrower', 30, 22, w), h = s.h / s.w * w;
  const [bx, by] = g.at('bag'), [kx, ky] = g.at('kid');
  let o = g.g + A(bx + 22, by, bx + 72, by, { c: BLUE, w: 3 }) + T(bx + 50, by - 10, '4 m/s', { fill: BLUE }) + T(bx + 6, by + 34, '3 kg', { size: 12 });
  o += A(kx - 30, ky, kx - 70, ky, { c: RED, w: 3 }) + T(kx - 46, ky - 10, '?', { fill: RED, size: 14 }) + T(kx + 6, ky + 62, '60 kg', { size: 12 });
  return svg(390, r1(h + 30), o);
};
const d3Skate = () => {
  const s = SHOTS.skaters, w = 340, g = imgW('skaters', 10, 22, w), h = s.h / s.w * w;
  return svg(360, r1(h + 30), g.g + tag(g.at('headA')[0] - 26, 16, 'A') + tag(g.at('headB')[0] + 26, 16, 'B') + T(g.at('headA')[0] + 8, 20, '50 kg', { anchor: 'start', size: 12 }) + T(g.at('headB')[0] - 8, 20, '40 kg', { anchor: 'end', size: 12 }));
};
const d3Stick = () => {
  const y = 80;
  let o = ground(20, 420, y) + cart(100, y, 76, { label: '2 kg' }) + cart(290, y, 110, { label: '4 kg', fill: '#C9705A' });
  o += A(88, 26, 156, 26, { c: BLUE, w: 3 }) + T(122, 17, '6 m/s', { fill: BLUE }) + T(290, 32, '정지', { fill: C.soft });
  return svg(440, 100, o);
};
const d3Head = () => {
  const y = 80;
  let o = ground(20, 420, y) + cart(100, y, 66, { label: 'A 1 kg', size: 11.5 }) + cart(330, y, 108, { label: 'B 3 kg', fill: '#C9705A' });
  o += A(88, 26, 164, 26, { c: BLUE, w: 3 }) + T(124, 17, '8 m/s', { fill: BLUE }) + A(344, 26, 316, 26, { c: BLUE, w: 3 }) + T(330, 17, '2 m/s', { fill: BLUE });
  o += T(30, 97, '← 왼쪽', { size: 11.5, fill: C.soft, anchor: 'start' }) + T(416, 97, '오른쪽 →', { size: 11.5, fill: C.soft, anchor: 'end' });
  return svg(440, 104, o);
};
const d3Xt = () => {
  const G = graph({ x0: 46, y0: 176, w: 240, h: 140, xm: 4.4, ym: 14, xticks: [1, 2, 3, 4], yticks: [4, 8, 10, 12], xname: '시간(s)', yname: '위치(m)' });
  // A: 0~2초 4 m/s(0→8), 이후 1 m/s(8→10); B: 8 m에서 정지하다가 2 m/s
  const o = G.g + poly([[0, 0], [2, 8], [4, 10]].map(([x, y]) => [G.X(x), G.Y(y)]), { c: BLUE, w: 3 }) + poly([[0, 8], [2, 8], [4, 12]].map(([x, y]) => [G.X(x), G.Y(y)]), { c: RED, w: 3 })
    + dot(G.X(2), G.Y(8), 3.8) + T(G.X(1.45), G.Y(3.6), 'A', { fill: BLUE, size: 14 }) + T(G.X(0.6), G.Y(8.9), 'B', { fill: RED, size: 14 });
  return svg(330, 214, o);
};
const d3Trap = () => {
  const G = graph({ x0: 46, y0: 146, w: 220, h: 110, xm: 4.5, ym: 8, xticks: [2, 4], yticks: [3, 6], xname: '시간(s)', yname: '힘(N)' });
  const pts = [[0, 0], [2, 6], [2, 3], [4, 3]].map(([x, y]) => [G.X(x), G.Y(y)]);
  return svg(310, 186, poly([[G.X(0), G.Y(0)], [G.X(2), G.Y(6)], [G.X(2), G.Y(3)], [G.X(4), G.Y(3)], [G.X(4), G.Y(0)]], { fill: '#DCEBF8', c: 'none', w: 0 }) + G.g + poly(pts, { c: BLUE, w: 3 }));
};
const bumps = (list, { W = 400, H = 180, ym = 8, labels = true } = {}) => {
  const G = graph({ x0: 46, y0: H - 30, w: W - 100, h: H - 68, xm: 8, ym, grid: false, xname: '시간', yname: '힘' });
  let o = G.g;
  for (const [t0, d, peak, c, fill, name, ly] of list) {
    const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([G.X(t0 + d * u), G.Y(peak * Math.sin(Math.PI * u))]); }
    o += poly(pts, { c, w: 2.8, fill }) + T(G.X(t0 + d / 2), G.Y(peak) - 7 + (ly || 0), name, { fill: c, size: 13 });
  }
  return svg(W, H + 14, o);
};
const d3Eggs = () => bumps([[0.7, 1.1, 6, RED, '#FBDAD5', '(가)'], [3.6, 3.3, 2, BLUE, '#D6E8F8', '(나)']]);
const e3Push = () => {
  let o = ground(30, 330, 96) + cart(130, 96, 108, { label: 'A 2 kg' }) + cart(218, 96, 68, { label: 'B 1 kg', fill: '#C9705A', size: 11.5 }) + F(30, 74, 44, 0, '') + T(52, 62, '9 N', { fill: RED });
  return svg(330, 110, o);
};
const e3Boat = () => {
  let o = rect(10, 112, 420, 44, '#CDE7F6') + [30, 110, 190, 300, 380].map(x => path(`M${x} 126q8 -5 16 0t16 0`, { c: '#7DB6D9', w: 1.3 })).join('');
  o += path('M80 92h260l-26 30h-210z', { fill: '#C68E57', w: 1.6 }) + rect(84, 88, 252, 8, '#A9713F', `stroke="${C.ink}" stroke-width="1.2"`);
  o += person(150, 88, 56) + A(170, 54, 222, 54, { c: BLUE, w: 3 }) + T(200, 44, '3 m/s', { fill: BLUE }) + T(112, 40, '50 kg', { size: 12 }) + P(276, 112, '배 100 kg', { size: 12.5 }) + A(96, 140, 48, 140, { c: RED, w: 3 }) + T(100, 148, '배는 반대로', { size: 11.5, fill: RED, anchor: 'start' });
  return svg(440, 160, o);
};
const e3Three = () => {
  const y = 74;
  let o = ground(20, 440, y) + cart(70, y, 66, { label: 'A 1 kg', size: 11.5 }) + cart(214, y, 66, { label: 'B 1 kg', fill: '#C9705A', size: 11.5 }) + cart(362, y, 92, { label: 'C 2 kg', fill: '#8A6FB0' });
  o += A(58, 24, 126, 24, { c: BLUE, w: 3 }) + T(92, 15, '6 m/s', { fill: BLUE }) + T(214, 28, '정지', { fill: C.soft }) + T(362, 28, '정지', { fill: C.soft });
  return svg(460, 92, o);
};
const e3Bullet = () => {
  const y = 80;
  let o = ground(20, 420, y) + block(250, y, 76, 46, { fill: '#D9A46A', label: '0.98 kg', tc: C.ink }) + ellipseBullet(100, 57) + A(122, 57, 192, 57, { c: BLUE, w: 3 }) + T(155, 46, '300 m/s', { fill: BLUE }) + T(92, 26, '총알 0.02 kg', { size: 12 });
  o += A(292, 57, 366, 57, { c: C.soft, w: 2, dash: '6 4' }) + T(352, 46, '미끄러진다', { size: 12, fill: C.soft });
  return svg(430, 100, o);
};
const ellipseBullet = (x, y) => path(`M${x - 12} ${y - 6}h14q10 0 14 6q-4 6 -14 6h-14z`, { fill: '#B08D3F', w: 1.3 });
const e3Vt = () => {
  const G = graph({ x0: 46, y0: 170, w: 250, h: 130, xm: 7, ym: 5, ylo: -4, xticks: [], yticks: [-2, -1, 0, 2, 4], yname: '속도(m/s)' });
  const seg = (pts, c) => poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c, w: 3 });
  return svg(330, 196, G.g + seg([[0, 4], [3, 4], [4, -2], [7, -2]], BLUE) + seg([[0, -1], [3, -1], [4, 2], [7, 2]], RED) + T(G.X(1), G.Y(4) - 7, 'A', { fill: BLUE, size: 14 }) + T(G.X(1), G.Y(-1) + 16, 'B', { fill: RED, size: 14 }) + P(G.X(3.5), G.Y(-4) + 4, '충돌', { size: 12, fill: C.soft }) + P(G.X(7), G.Y(-4) + 4, '시간', { size: 12 }));
};
const e3Ft = () => {
  const G = graph({ x0: 46, y0: 146, w: 230, h: 110, xm: 5.6, ym: 8, xticks: [2, 3, 5], yticks: [6], xname: '시간(s)', yname: '힘(N)' });
  const pts = [[0, 0], [2, 6], [3, 6], [5, 0]].map(([x, y]) => [G.X(x), G.Y(y)]);
  return svg(320, 186, G.g + poly(pts, { c: BLUE, w: 3, fill: '#DCEBF8' }) + line(G.X(0), G.Y(6), G.X(2), G.Y(6), { c: C.soft, w: 1, dash: '4 3' }));
};

// ── 4. 일과 에너지
const t4Fs = () => {
  const G = graph({ x0: 46, y0: 150, w: 240, h: 112, xm: 9, ym: 8, xticks: [4, 8], yticks: [6], xname: '거리(m)', yname: '힘(N)' });
  return svg(330, 190, G.g + poly([[0, 6], [4, 6], [8, 0]].map(([x, y]) => [G.X(x), G.Y(y)]), { c: BLUE, w: 3 }) + line(G.X(4), G.Y(6), G.X(4), G.Y(0), { c: C.soft, w: 1, dash: '4 3' }));
};
const track = (pts, base = 152) => path(pts, { c: '#C9473A', w: 4 });
const t4Track = () => {
  const Y = h => 148 - h * 5.6;
  let o = ground(10, 430, 150) + track(`M24 ${Y(20)}C90 ${Y(20)} 110 ${Y(0)} 190 ${Y(0)}S280 ${Y(15)} 340 ${Y(15)}S400 ${Y(3)} 424 ${Y(3)}`);
  o += box(30, Y(20) - 17, 30, 14, { fill: '#2F8A5B', rx: 4 }) + circ(37, Y(20) - 2, 4, '#3b4046') + circ(53, Y(20) - 2, 4, '#3b4046');
  o += T(45, Y(20) - 25, 'A', { size: 14 }) + T(190, Y(0) - 14, 'B', { size: 14 }) + dot(340, Y(15), 4) + T(340, Y(15) - 12, 'C', { size: 14 });
  o += dim(12, Y(20), 12, Y(0), '20 m') + line(340, Y(15), 340, Y(0), { c: C.soft, dash: '4 3', w: 1 }) + T(346, Y(6), '15 m', { size: 12, anchor: 'start' });
  return svg(440, 166, o);
};
const t4Slide = () => {
  let o = ground(20, 420, 148) + path('M40 40C110 40 130 146 250 146H400', { c: C.woodD, w: 5 });
  o += block(52, 36, 30, 22, { fill: '#7FA6C9', label: '' }) + T(52, 10, '3 kg (정지)', { size: 12 });
  o += dim(20, 40, 20, 146, '2 m') + line(20, 40, 56, 40, { c: C.soft, dash: '4 3', w: 0.9 }) + block(322, 143, 34, 24, { fill: '#7FA6C9' }) + A(346, 126, 394, 126, { c: BLUE, w: 3 }) + T(372, 116, '4 m/s', { fill: BLUE });
  return svg(430, 164, o);
};
const t4Flow = () => {
  let o = box(100, 8, 150, 40, { fill: '#F6C9B8', rx: 8, sw: 1.3 }) + P(175, 33, '연료', { size: 13.5 }) + box(130, 90, 90, 44, { fill: '#E4E8EE', rx: 8, sw: 1.3 }) + P(175, 117, '열기관', { size: 13.5 }) + box(100, 176, 150, 40, { fill: '#CBE1F4', rx: 8, sw: 1.3 }) + P(175, 201, '바깥 공기', { size: 13.5 });
  o += A(175, 50, 175, 88, { c: RED, w: 8, head: 15 }) + TS(190, 74, '1000 J', { fill: RED }) + A(175, 136, 175, 174, { c: BLUE, w: 6, head: 13 }) + TS(190, 160, '?', { fill: BLUE, size: 14 }) + A(222, 112, 296, 112, { c: GRN, w: 5, head: 13 }) + T(266, 100, '일 300 J', { fill: GRN });
  return svg(350, 224, o);
};
const d4Fs = () => {
  const G = graph({ x0: 46, y0: 150, w: 220, h: 112, xm: 7, ym: 12, xticks: [2, 4, 6], yticks: [2, 10], xname: '거리(m)', yname: '힘(N)' });
  const pts = [[0, 0], [2, 10], [4, 10], [6, 2]].map(([x, y]) => [G.X(x), G.Y(y)]);
  return svg(320, 190, poly([...pts, [G.X(6), G.Y(0)]], { fill: '#DCEBF8', c: 'none', w: 0 }) + G.g + poly(pts, { c: BLUE, w: 3 }) + [2, 4, 6].map((x, i) => line(G.X(x), G.Y([10, 10, 2][i]), G.X(x), G.Y(0), { c: C.soft, w: 1, dash: '4 3' })).join(''));
};
const d4Track = () => {
  const Y = h => 148 - h * 3.6, X = [30, 120, 220, 310, 400];
  let o = ground(10, 450, 148) + track(`M${X[0]} ${Y(30)}C70 ${Y(30)} 80 ${Y(0)} ${X[1]} ${Y(0)}S180 ${Y(20)} ${X[2]} ${Y(20)}S270 ${Y(10)} ${X[3]} ${Y(10)}S360 ${Y(15)} ${X[4]} ${Y(15)}`);
  const names = ['A', 'B', 'C', 'D', 'E'], h = [30, 0, 20, 10, 15];
  o += box(X[0] - 14, Y(30) - 18, 28, 13, { fill: '#2F8A5B', rx: 4 }) + circ(X[0] - 7, Y(30) - 3, 4, '#3b4046') + circ(X[0] + 7, Y(30) - 3, 4, '#3b4046');
  o += names.map((n, i) => (i ? dot(X[i], Y(h[i]), 4) : '') + T(X[i], Y(h[i]) - (i === 0 ? 24 : 11), n, { size: 14 })).join('');
  o += [[0, 30, 8], [2, 20, 0], [3, 10, 0], [4, 15, 0]].map(([i, v]) => line(X[i], Y(v), X[i], Y(0), { c: C.soft, w: 1, dash: '4 3' }) + T(X[i] + 4, Y(v / 2) + 4, v + ' m', { size: 12, anchor: 'start' })).join('');
  return svg(460, 166, o);
};
const d4EnH = () => {
  const G = graph({ x0: 46, y0: 160, w: 220, h: 122, xm: 1.12, ym: 1.15, xticks: [], yticks: [], xname: '높이', yname: '에너지' });
  let o = G.g + line(G.X(0), G.Y(1), G.X(1), G.Y(1), { c: GRN, w: 3 }) + line(G.X(0), G.Y(0), G.X(1), G.Y(1), { c: BLUE, w: 3 }) + line(G.X(0), G.Y(1), G.X(1), G.Y(0), { c: RED, w: 3 });
  o += T(G.X(1.06), G.Y(0.98) + 4, '㉢', { fill: GRN, size: 14 }) + T(G.X(0.8), G.Y(0.67), '㉠', { fill: BLUE, size: 14, anchor: 'end' }) + T(G.X(0.2), G.Y(0.68), '㉡', { fill: RED, size: 14, anchor: 'start' }) + T(G.X(0), 176, '0', { size: 12 });
  return svg(310, 196, o);
};
const e4Throw = () => {
  let o = ground(10, 400, 160) + rect(20, 40, 56, 120, '#D9D0BE', `stroke="${C.ink}" stroke-width="1.3"`) + ball(88, 34, 9);
  o += path('M88 34Q240 34 310 160', { c: C.soft, w: 1.8, dash: '6 5' }) + A(100, 34, 154, 34, { c: BLUE, w: 3 }) + T(130, 24, '10 m/s', { fill: BLUE }) + dim(10, 40, 10, 160, '') + T(48, 104, '15 m', { size: 12.5 });
  return svg(400, 172, o);
};
const e4Pend = () => {
  const G = graph({ x0: 160, y0: 156, w: 120, h: 112, xm: 1.3, ym: 1.15, xlo: 0, xticks: [], yticks: [], xname: '', yname: '' });
  const X = v => 172 + v * 110, Y = v => 156 - v * 112;
  let o = A(40, 156, 316, 156, { w: 1.4 }) + A(172, 156, 172, 30, { w: 1.4 }) + T(172, 20, '운동 에너지', { size: 12 }) + T(330, 160, '위치', { size: 12, anchor: 'start' });
  o += poly(Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; return [X(u), Y(0.9 * (1 - u * u))]; }), { c: BLUE, w: 3 });
  o += [[-1, '−A'], [0.5, 'A/2'], [0, 'O'], [1, 'A']].map(([v, n]) => line(X(v), 156, X(v), 161) + T(X(v), 176, n, { size: 12.5 })).join('') + line(X(0.5), 156, X(0.5), Y(0.9 * 0.75), { c: C.soft, w: 1, dash: '4 3' });
  return svg(370, 188, o);
};
const e4Incline = () => {
  const x0 = 40, y0 = 160, x1 = 300, y1 = 40;
  let o = ground(20, 340, y0) + poly([[x0 + 40, y0], [x1, y0], [x1, y1]], { fill: '#E9DFC6', w: 1.6 });
  const ux = (x1 - (x0 + 40)) / Math.hypot(x1 - x0 - 40, y1 - y0), uy = (y1 - y0) / Math.hypot(x1 - x0 - 40, y1 - y0);
  const at = (t, off = 0) => [x0 + 40 + ux * t + uy * off, y0 + uy * t - ux * off];
  const [wx, wy] = at(0, 12);
  const pts = []; for (let i = 0; i <= 12; i++) { const t = i * 5; const [a, b] = at(t + 4, i % 2 ? 19 : 6); pts.push([a, b]); }
  o += line(...at(2, 0), ...at(2, 26), { w: 5, c: C.steelD }) + poly(pts, { c: C.steelD, w: 1.8 });
  const [bx, by] = at(74, 11); o += ball(bx, by, 10, { fill: '#E5705F' });
  const [hx, hy] = at(200, 11); o += circ(hx, hy, 10, 'none', `stroke="${C.ink}" stroke-width="1.3" stroke-dasharray="4 3"`);
  o += line(hx, hy, 344, hy, { c: C.soft, w: 1, dash: '4 3' }) + line(bx, by, 344, by, { c: C.soft, w: 1, dash: '4 3' }) + dim(338, hy, 338, by, 'h', { off: 6 });
  o += T(92, 100, '용수철', { size: 12 }) + T(58, 178, '0.1 m 압축', { size: 12 });
  return svg(380, 188, o);
};
const e4U = () => {
  let o = ground(20, 420, 168) + path('M50 30C60 130 110 164 220 164S380 130 390 30', { c: '#C9473A', w: 4 });
  o += box(46, 66, 28, 14, { fill: '#2F8A5B', rx: 4 }) + dim(20, 80, 20, 164, '1.0 m') + line(20, 80, 60, 80, { c: C.soft, dash: '4 3', w: 0.9 });
  o += T(84, 68, '가만히 놓는다', { size: 12, anchor: 'start' }) + A(160, 138, 208, 148, { c: BLUE, w: 2.6 }) + A(274, 148, 322, 138, { c: BLUE, w: 2.6 });
  return svg(440, 180, o);
};

// ── 대단원 평가
const x1Three = () => {
  const ox = 130, oy = 100, k = 16;
  let o = block(ox, oy + 20, 40, 40, { fill: '#EBD6AE' });
  o += F(ox + 20, oy, 6 * k, 0, '6 N') + F(ox - 20, oy, -2 * k, 0, '2 N') + F(ox, oy - 20, 0, -3 * k, '') + T(ox + 8, oy - 60, '3 N', { fill: RED, anchor: 'start' });
  o += T(214, 150, '위에서 본 모습', { size: 12, fill: C.soft, anchor: 'end' });
  return svg(280, 162, o);
};
const x3Bridge = () => {
  const x0 = 40, L = 400, X = m => x0 + L * m / 20, y = 100;
  let o = rect(X(0), y - 8, L, 16, '#BFC5CC', `rx="3" stroke="${C.ink}" stroke-width="1.3"`);
  o += [0.4, 19.6].map(m => box(X(m) - 9, y + 8, 18, 40, { fill: '#D9D0BE', rx: 2 })).join('') + ground(10, 470, y + 48);
  o += imgW('car-red', X(5) - 36, y - 8 - 40, 72).g + imgW('truck', X(15) - 46, y - 8 - 54, 92).g;
  o += F(X(5), y + 9, 0, 30, '') + T(X(5) + 7, y + 34, '3000 N', { fill: RED, anchor: 'start' }) + F(X(15), y + 9, 0, 30, '') + T(X(15) + 7, y + 34, '6000 N', { fill: RED, anchor: 'start' }) + F(X(10), y + 9, 0, 30, '') + T(X(10) + 7, y + 34, '다리 3000 N', { fill: RED, anchor: 'start' });
  o += dim(X(0), 40, X(5), 40, '5 m') + dim(X(0), 22, X(15), 22, '15 m') + dim(X(0), y + 62, X(20), y + 62, '20 m', { below: true }) + T(X(0) - 18, y + 30, 'A', { size: 14 }) + T(X(20) + 18, y + 30, 'B', { size: 14 });
  return svg(480, 184, o);
};
const x5Cranes = () => {
  const cell = (i, name, load, arm, cw) => {
    const x = (i % 3) * 165, y = Math.floor(i / 3) * 146, px = x + 66, jy = y + 46, k = 10;
    let o = line(px, y + 118, px, jy, { w: 6, c: '#F2B632' }) + line(px - 3 * k, jy, px + 8.6 * k, jy, { w: 4, c: '#D99A1B' }) + ground(x + 20, x + 140, y + 120);
    o += box(px - 3 * k - 13, jy + 2, 26, 22, { fill: '#8D9398', rx: 3 }) + P(px - 3 * k, jy + 37, cw + ' kN', { size: 11.5 });
    o += line(px + arm * k, jy, px + arm * k, jy + 34, { w: 1.2 }) + box(px + arm * k - 17, jy + 34, 34, 18, { fill: '#C9705A', rx: 3 }) + P(px + arm * k, jy + 47, load + ' kN', { size: 11.5, fill: '#fff' });
    o += dim(px - 3 * k, jy - 14, px, jy - 14, '3 m') + dim(px, jy - 14, px + arm * k, jy - 14, arm + ' m') + P(px, y + 140, name, { size: 13.5 });
    return o;
  };
  return svg(500, 296, cell(0, '(가)', 4, 6, 8) + cell(1, '(나)', 6, 5, 8) + cell(2, '(다)', 2, 6, 8) + cell(3, '(라)', 4, 8, 8) + cell(4, '(마)', 4, 6, 6));
};
const x6Sign = () => {
  const cx = 140;
  let o = ceil(20, 260, 18) + str(cx - 80, 18, cx, 78) + str(cx + 80, 18, cx, 78) + str(cx, 78, cx, 96) + box(cx - 46, 96, 92, 38, { fill: '#F6D36B', rx: 5, sw: 1.4 }) + P(cx, 120, '60 N', { size: 13.5 }) + dot(cx, 78, 4);
  o += triangleRatio(cx, 78, 40, -30, '4', '3');
  return svg(280, 144, o);
};
const x8Vt = () => lineGraph({ pts: [[0, 0], [4, 12], [8, 12], [10, 20]], xm: 11, ym: 24, xticks: [4, 8, 10], yticks: [12, 20], xname: '시간(s)', yname: '속도(m/s)', W: 340, H: 206, w: 240, h: 130, extra: G => [[4, 12], [8, 12], [10, 20]].map(([x, y]) => line(G.X(x), G.Y(y), G.X(x), G.Y(0), { c: C.soft, w: 1, dash: '4 3' })).join('') });
const x9Pulley = () => {
  let o = rect(20, 80, 170, 12, C.wood, `stroke="${C.ink}" stroke-width="1.3"`) + line(34, 92, 34, 180, { w: 6, c: C.woodD }) + line(168, 92, 168, 180, { w: 6, c: C.woodD }) + ground(12, 280, 180);
  o += block(72, 80, 66, 34, { fill: '#7FA6C9', label: 'A' }) + pulley(200, 66, 11) + line(190, 92, 200, 66, { w: 3, c: C.steelD }) + str(105, 56, 200, 55) + str(211, 66, 211, 118) + block(211, 150, 44, 32, { fill: '#C9705A', label: 'B', tc: '#fff' });
  o += T(72, 34, '3 kg') + T(244, 140, '2 kg', { anchor: 'start' });
  return svg(290, 190, o);
};
const x10Choose = () => {
  const mini = (x, y, name, pts) => {
    const G = graph({ x0: x + 30, y0: y + 94, w: 96, h: 62, xm: 6.6, ym: 9, grid: false, xticks: [2, 4, 6], yticks: [], size: 11 });
    return G.g + TS(x + 8, y + 18, '속도', { size: 11 }) + poly(pts.map(([a, b]) => [G.X(a), G.Y(b)]), { c: BLUE, w: 2.8 }) + P(x + 76, y + 126, name, { size: 13.5 });
  };
  const a = graph({ x0: 42, y0: 78, w: 100, h: 48, xm: 6.6, ym: 4, ylo: -4, xticks: [2, 4, 6], yticks: [-3, 0, 3], size: 11 });
  let o = a.g + TS(14, 14, '가속도(m/s²)', { size: 11.5 }) + line(a.X(0), a.Y(3), a.X(2), a.Y(3), { c: RED, w: 3 }) + line(a.X(2), a.Y(0), a.X(4), a.Y(0), { c: RED, w: 3 }) + line(a.X(4), a.Y(-3), a.X(6), a.Y(-3), { c: RED, w: 3 });
  o += line(164, 6, 164, 286, { c: C.line, w: 1.2 });
  o += mini(170, 0, '(가)', [[0, 6], [2, 6], [4, 6], [6, 0]]) + mini(325, 0, '(나)', [[0, 0], [2, 6], [4, 0], [6, 6]]) + mini(0, 140, '(다)', [[0, 0], [2, 6], [4, 6], [6, 6]]) + mini(170, 140, '(라)', [[0, 0], [2, 3], [4, 6], [6, 0]]) + mini(325, 140, '(마)', [[0, 0], [2, 6], [4, 6], [6, 0]]);
  return svg(480, 278, o);
};
const x13Magnet = () => {
  const s = SHOTS.magcarts, w = 380, g = imgW('magcarts', 10, 46, w), h = s.h / s.w * w;
  const [a, b] = g.at('A'), [c, d] = g.at('B');
  return svg(400, r1(h + 62), g.g + T(a, b - 24, 'A', { size: 14 }) + T(c, d - 24, 'B (더 무겁다)', { size: 13 }) + A(a + 10, b - 8, a - 36, b - 8, { c: C.soft, w: 1.6 }) + A(c - 10, d - 8, c + 36, d - 8, { c: C.soft, w: 1.6 }));
};
const x14Burst = () => {
  let o = T(70, 26, '처음(정지)', { size: 12.5 }) + ball(70, 66, 26, { fill: '#8A93A3', label: '6 kg', size: 12.5 }) + A(118, 66, 162, 66, { c: C.soft, w: 2.4 });
  o += ball(250, 66, 20, { fill: '#C9705A', label: '4 kg', size: 11.5 }) + A(226, 66, 196, 66, { c: BLUE, w: 3 }) + T(206, 52, '?', { fill: BLUE, size: 14 });
  o += ball(330, 66, 14, { fill: '#2F8A5B', label: '', size: 11 }) + P(330, 96, '2 kg', { size: 12 }) + A(348, 66, 396, 66, { c: BLUE, w: 3 }) + T(376, 52, '6 m/s', { fill: BLUE });
  return svg(420, 108, o);
};
const x15P = () => {
  const G = graph({ x0: 46, y0: 148, w: 230, h: 112, xm: 6, ym: 11, xticks: [], yticks: [3, 9], xname: '시간', yname: 'A의 운동량(kg·m/s)' });
  return svg(330, 188, G.g + poly([[0, 9], [2.5, 9], [3.5, 3], [5.6, 3]].map(([x, y]) => [G.X(x), G.Y(y)]), { c: BLUE, w: 3 }) + line(G.X(0), G.Y(3), G.X(3.5), G.Y(3), { c: C.soft, w: 1, dash: '4 3' }) + P(G.X(3), 170, '충돌', { size: 12, fill: C.soft }));
};
const x17Bounce = () => bumps([[0.8, 2.4, 6, RED, '#FBDAD5', '(가)'], [4.8, 2.4, 3, BLUE, '#D6E8F8', '(나)']]);
const x19Vt = () => lineGraph({ pts: [[0, 2], [3, 6]], xm: 3.6, ym: 8, xticks: [1, 2, 3], yticks: [2, 6], xname: '시간(s)', yname: '속도(m/s)', W: 290, H: 196, w: 190, h: 120, extra: G => line(G.X(3), G.Y(6), G.X(3), G.Y(0), { c: C.soft, w: 1, dash: '4 3' }) + line(G.X(0), G.Y(6), G.X(3), G.Y(6), { c: C.soft, w: 1, dash: '4 3' }) });
const x20Pend = () => {
  const px = 150, py = 20, L = 130, at = a => [px + L * Math.sin(a), py + L * Math.cos(a)];
  const aA = -0.83, aC = 0.63;
  let o = ceil(110, 190, py);
  o += path(`M${at(aA)[0]} ${at(aA)[1]}A${L} ${L} 0 0 0 ${at(-aA)[0]} ${at(-aA)[1]}`, { c: C.soft, w: 1.2, dash: '4 4' });
  for (const [a, n, dx] of [[aA, 'A', -16], [0, 'B', 0], [aC, 'C', 17]]) { const [x, y] = at(a); o += str(px, py, x, y) + ball(x, y, 10, { fill: n === 'A' ? '#E5705F' : '#F4B8AE', label: '' }) + T(x + dx, y + (n === 'B' ? 27 : 4), n, { size: 14 }); }
  return svg(300, 190, o);
};

// ── 도전
const y1Plank = () => {
  const x0 = 46, L = 360, y = 92, X = m => x0 + L * m / 6;
  let o = beam(X(0), X(6), y) + support(X(4), y + 6, 30) + ground(20, 440, y + 36);
  o += weight(X(0) + 20, y - 34, '?', 36, 28, '#B9BFC8') + person(X(6) - 8, y - 6, 52) + T(X(6) - 28, y - 46, '600 N', { anchor: 'end' }) + F(X(3), y + 6, 0, 30, '') + T(X(3) - 8, y + 26, '판 200 N', { fill: RED, anchor: 'end' });
  o += T(X(4) + 22, y + 26, 'O', { size: 14 }) + dim(X(0), 28, X(4), 28, '4 m') + dim(X(4), 28, X(6), 28, '2 m') + line(X(4), 34, X(4), y - 8, { c: C.soft, w: 0.9, dash: '3 3' }) + dim(X(0), y + 56, X(6), y + 56, '6 m', { below: true });
  return svg(440, 170, o);
};
const y2Bricks = () => {
  const edge = 250;
  let o = rect(30, 110, edge - 30, 14, C.wood, `stroke="${C.ink}" stroke-width="1.4"`) + line(50, 124, 50, 176, { w: 6, c: C.woodD }) + line(edge - 22, 124, edge - 22, 176, { w: 6, c: C.woodD }) + ground(20, 340, 176);
  const br = (x, y, name) => box(x, y, 100, 26, { fill: '#C9705A', rx: 3, sw: 1.4 }) + P(x + 50, y + 18, name, { size: 12, fill: '#fff' });
  o += br(edge - 65, 84, '아래 벽돌') + br(edge - 25, 58, '위 벽돌');
  o += line(edge, 34, edge, 108, { c: C.soft, w: 1, dash: '4 3' }) + dim(edge, 40, edge + 75, 40, 'x', {}) + line(edge + 75, 34, edge + 75, 56, { c: C.soft, w: 1, dash: '4 3' }) + dim(edge - 25, 150, edge + 75, 150, '20 cm', { below: true }) + line(edge - 25, 86, edge - 25, 156, { c: C.soft, w: 0.8, dash: '3 3' }) + T(edge - 4, 28, '책상 끝', { size: 12, anchor: 'end' });
  return svg(370, 186, o);
};
const y3Pulley = () => {
  let o = rect(20, 70, 200, 12, C.wood, `stroke="${C.ink}" stroke-width="1.3"`) + line(34, 82, 34, 190, { w: 6, c: C.woodD }) + line(198, 82, 198, 190, { w: 6, c: C.woodD }) + ground(12, 330, 190);
  o += block(80, 70, 66, 34, { fill: '#7FA6C9', label: '3 kg' }) + pulley(230, 56, 11) + line(220, 82, 230, 56, { w: 3, c: C.steelD }) + str(113, 46, 230, 45) + str(241, 56, 241, 100) + block(241, 132, 46, 32, { fill: '#C9705A', label: '2 kg', tc: '#fff' });
  o += dim(284, 132, 284, 190, '1.4 m', { off: 6 }) + line(264, 132, 290, 132, { c: C.soft, dash: '4 3', w: 0.9 }) + F(46, 62, -30, 0, '') + T(22, 50, '6 N', { fill: RED, anchor: 'start' });
  return svg(340, 198, o);
};
const y4Vt = () => {
  let o = rect(10, 74, 420, 18, '#C9CCD1') + line(20, 83, 420, 83, { c: '#fff', w: 2, dash: '14 10' });
  o += imgW('car', 46, 34, 88).g + imgW('car-red', 276, 34, 88).g + A(140, 48, 188, 48, { c: BLUE, w: 3 }) + T(164, 38, '20 m/s', { fill: BLUE }) + A(370, 48, 418, 48, { c: BLUE, w: 3 }) + T(394, 38, '20 m/s', { fill: BLUE });
  o += T(90, 22, '뒤차', { size: 12.5 }) + T(320, 22, '앞차', { size: 12.5 }) + dim(136, 104, 276, 104, '거리 d', { below: true });
  return svg(440, 126, o);
};
const y5Pend = () => {
  const px = 150, py = 20, L = 118, at = a => [px + L * Math.sin(a), py + L * Math.cos(a)];
  let o = ceil(120, 180, py);
  const [ax, ay] = at(-1.2); o += path(`M${ax} ${ay}A${L} ${L} 0 0 0 ${px} ${py + L}`, { c: C.soft, w: 1.2, dash: '4 4' });
  o += str(px, py, ax, ay) + ball(ax, ay, 9) + str(px, py, px, py + L) + ball(px, py + L, 9, { fill: '#F4B8AE' }) + T(ax - 14, ay - 8, '1 kg', { size: 12, anchor: 'end' });
  o += ground(10, 350, py + L + 30) + block(px + 26, py + L + 14, 34, 34, { fill: '#D9A46A', label: '' }) + T(px + 26, py + L + 40 + 16, '3 kg', { size: 12 });
  o += line(ax, ay, 290, ay, { c: C.soft, dash: '4 3', w: 0.9 }) + line(px, py + L, 290, py + L, { c: C.soft, dash: '4 3', w: 0.9 }) + dim(286, ay, 286, py + L, '0.8 m', { off: 6 });
  return svg(360, 208, o);
};
const y6Drop = () => {
  let o = ground(20, 260, 176) + ball(80, 26, 9) + ball(160, 120, 9, { fill: '#F4B8AE' });
  o += line(80, 38, 80, 166, { c: C.soft, w: 1.6, dash: '5 4' }) + A(80, 100, 80, 140, { c: BLUE, w: 2.4 }) + A(160, 168, 160, 134, { c: BLUE, w: 2.4 });
  o += dim(40, 26, 40, 176, '5 m', { off: -6 }) + line(40, 26, 70, 26, { c: C.soft, w: 0.9, dash: '3 3' }) + dim(196, 120, 196, 176, '1.8 m', { off: 6 }) + line(170, 120, 196, 120, { c: C.soft, w: 0.9, dash: '3 3' });
  return svg(280, 184, o);
};
const y7Track = () => {
  let o = ground(20, 470, 160) + path('M36 40C90 40 110 158 190 158H470', { c: C.woodD, w: 4.5 });
  o += block(50, 36, 28, 22, { fill: '#7FA6C9', label: '' }) + T(50, 12, '2 kg', { size: 12 });
  o += rect(230, 154, 90, 8, '#B98B52', `stroke="${C.ink}" stroke-width="1"`) + T(275, 180, '마찰 구간 1 m', { size: 12 });
  o += dim(14, 40, 14, 158, '1.8 m', { off: 6 }) + line(14, 40, 40, 40, { c: C.soft, w: 0.9, dash: '3 3' });
  o += spring(378, 450, 146, 7, 9) + rect(450, 124, 9, 36, C.steelD, `stroke="${C.ink}" stroke-width="1"`) + T(412, 126, 'k = 1600 N/m', { size: 12 });
  return svg(480, 188, o);
};
const y8Car = () => {
  let o = rect(10, 90, 410, 18, '#C9CCD1') + line(20, 99, 410, 99, { c: '#fff', w: 2, dash: '14 10' });
  o += imgW('car', 150, 48, 100).g + A(150, 68, 88, 68, { c: RED, w: 3 }) + T(116, 58, '400 N', { fill: RED }) + A(254, 68, 320, 68, { c: C.soft, w: 2, dash: '6 4' }) + T(290, 58, '운동 방향', { size: 12, fill: C.soft });
  o += box(14, 8, 130, 30, { fill: '#FCEFC3', rx: 8 }) + P(79, 28, '휘발유 1 L = 32 MJ', { size: 12 });
  return svg(430, 112, o);
};

const RAW = {
  t1Lamp, t2Wrench, t3Bridge, t4Boxes, d1Forces, d1Two, d1Book, d1Wrench5, d1Seesaw, d1Beam, d1Sign, d1Tilt3, d1Ft, d1Barrow, d1Rod3, d1Gr, d1Over2, d1Over,
  t2Cars, t2Brake, t2Graph, t2Stop, d2Force, d2Af, d2Road, d2Seg, d2Throw, d2AB, d2Stop, e2Atwood, e2Three, e2At, e2Chase,
  t3Hang, t3Collide, t3Bat, t3Tri, t3Throw, d3Skate, d3Stick, d3Head, d3Xt, d3Trap, d3Eggs, e3Push, e3Boat, e3Three, e3Bullet, e3Vt, e3Ft,
  t4Fs, t4Track, t4Slide, t4Flow, d4Fs, d4Track, d4EnH, e4Throw, e4Pend, e4Incline, e4U,
  x1Three, x3Bridge, x5Cranes, x6Sign, x8Vt, x9Pulley, x10Choose, x13Magnet, x14Burst, x15P, x17Bounce, x19Vt, x20Pend,
  y1Plank, y2Bricks, y3Pulley, y4Vt, y5Pend, y6Drop, y7Track, y8Car,
};
export const FIGQ = Object.fromEntries(Object.entries(RAW).map(([k, f]) => [k, fitQ(f)]));
