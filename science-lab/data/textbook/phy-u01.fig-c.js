// 물리학 1단원 개념·탐구·정리 그림
import { C, svg, SHOTS, put, imgW, r1, fitQ, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, F, dim, ground, ceil, wall, str, block, ball, support, pulley, cart, person, spring, tag, pill, graph } from './phy-u01.fig-lib.js';

// ── 지도
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['평형과 돌림힘', '#e6f1ea', '#2e7d52', ['알짜힘 = 0', ['돌림힘 = 힘 ×', '지레팔', '㉠'], '돌림힘의 합 = 0', '무게중심과 안정']],
    ['운동 법칙', '#e8eefb', '#2f5fb0', ['F = ma', ['속도의 변화율은', '가속도', '㉡'], 'v-t 그래프', '정지 거리']],
    ['운동량과 충돌', '#fbeedd', '#a85d16', ['작용·반작용', '운동량 보존', ['F × Δt는', '충격량', '㉢'], '충돌 안전']],
    ['일·에너지·열', '#f2e8f6', '#7b4a9a', ['일 = 에너지 변화', '역학적 에너지', ['마찰로 생긴', '열', '㉣'], '열기관·영구기관']],
  ];
  const w = 108, gap = 16;
  let o = '';
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 198, { fill, c, sw: 1.3, rx: 10 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="10"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, head, { size: 13.5, fill: '#fff', halo: '' });
    let y = 39;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it;
        o += box(x + 6, y, w - 12, 40, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 15, pre, { size: 11.5, w: 600, halo: '' });
        if (blank) o += box(cx - 36, y + 20, 72, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, y + 33, answer ? word : mark, { size: 12, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, y + 33, word, { size: 12.5, fill: c, halo: '' });
        y += 44;
      } else { o += box(x + 6, y, w - 12, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 22, it, { size: 11.5, halo: '' }); y += 38; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: C.soft, w: 2.4, head: 7 });
  });
  return svg(480, 202, o);
}

// ── 1. 평형과 돌림힘
const l1Sum = () => {
  const k = 1.2, panel = (x, name) => T(x + 80, 16, name, { size: 13, halo: '' });
  let o = '';
  // 같은 방향
  o += panel(0, '같은 방향') + block(45, 82, 34, 34) + F(62, 62, 30 * k, 0, '30 N') + F(62, 76, 20 * k, 0) + T(62 + 20 * k + 6, 92, '20 N', { fill: RED, anchor: 'start' })
    + A(36, 118, 36 + 50 * k, 118, { c: BLUE, w: 3 }) + T(66, 138, '합력 50 N', { fill: BLUE });
  // 반대 방향
  o += panel(160, '반대 방향') + block(235, 82, 34, 34) + F(252, 66, 50 * k, 0, '', {}) + T(284, 56, '50 N', { fill: RED }) + F(218, 66, -20 * k, 0, '') + T(204, 56, '20 N', { fill: RED })
    + A(215, 118, 215 + 30 * k, 118, { c: BLUE, w: 3 }) + T(233, 138, '합력 30 N', { fill: BLUE });
  // 직각
  const ox = 360, oy = 112;
  o += panel(320, '직각') + F(ox, oy, 30 * k, 0, '') + F(ox, oy, 0, -40 * k, '') + T(ox + 18, oy + 17, '30 N', { fill: RED }) + T(ox - 8, oy - 26, '40 N', { fill: RED, anchor: 'end' })
    + line(ox + 36, oy, ox + 36, oy - 48, { c: C.soft, w: 1, dash: '4 3' }) + line(ox, oy - 48, ox + 36, oy - 48, { c: C.soft, w: 1, dash: '4 3' })
    + A(ox, oy, ox + 36, oy - 48, { c: BLUE, w: 3 }) + T(ox + 44, oy - 46, '50 N', { fill: BLUE, anchor: 'start' });
  o += line(160, 30, 160, 140, { c: C.line, w: 1 }) + line(320, 30, 320, 140, { c: C.line, w: 1 });
  return svg(480, 148, o);
};
const l1Fbd = () => {
  let o = ground(10, 180, 168) + rect(40, 112, 110, 9, C.wood, `rx="2" stroke="${C.ink}" stroke-width="1.3"`) + line(52, 121, 52, 168, { w: 4, c: C.woodD }) + line(138, 121, 138, 168, { w: 4, c: C.woodD })
    + block(95, 112, 62, 20, { fill: '#7FA6C9', label: '책' });
  o += T(95, 30, '장면', { size: 13, halo: '' }) + A(196, 100, 240, 100, { c: C.soft, w: 2.4 });
  o += T(330, 30, '책만 떼어 그린 힘', { size: 13, halo: '' }) + block(320, 112, 62, 20, { fill: '#7FA6C9', label: '책' })
    + F(320, 92, 0, -48, '') + T(330, 54, '책상이 받치는 힘', { fill: RED, anchor: 'start' })
    + F(320, 112, 0, 48, '') + T(330, 156, '지구가 당기는 힘(중력)', { fill: RED, anchor: 'start' });
  return svg(470, 176, o);
};
const l1Wrench = () => {
  const panel = (x, name, sub, at, dir) => {
    const bx = x + 26, by = 66;
    let o = poly([[bx - 12, by], [bx - 6, by - 11], [bx + 6, by - 11], [bx + 12, by], [bx + 6, by + 11], [bx - 6, by + 11]], { fill: C.steel, w: 1.3 }) + circ(bx, by, 4, C.steelD)
      + rect(bx + 6, by - 6, 100, 12, '#AAB4C0', `rx="5" stroke="${C.ink}" stroke-width="1.2"`);
    const px = bx + at;
    if (dir === 'down') o += F(px, by + 6, 0, 44, '') + T(at > 80 ? px - 8 : px + 8, by + 46, '50 N', { fill: RED, anchor: at > 80 ? 'end' : 'start' });
    else o += F(bx + 106, by, 24, 0, '') + T(bx + 108, by - 14, '50 N', { fill: RED });
    o += T(x + 80, 18, name, { size: 13, halo: '' }) + T(x + 80, 134, sub, { size: 12 });
    return o;
  };
  let o = panel(0, '(가) 끝에 수직', '0.2 m × 50 N = 10 N·m', 100, 'down') + panel(160, '(나) 가운데에 수직', '0.1 m × 50 N = 5 N·m', 50, 'down') + panel(320, '(다) 자루 방향으로', '지레팔 0 → 0', 100, 'along');
  o += dim(26, 38, 126, 38, '0.2 m', { off: 0 }) + dim(186, 38, 236, 38, '0.1 m');
  o += line(160, 30, 160, 142, { c: C.line, w: 1 }) + line(320, 30, 320, 142, { c: C.line, w: 1 });
  return svg(480, 148, o);
};
const l1Arm = () => {
  const ox = 50, oy = 94;
  let o = rect(ox, oy - 6, 170, 12, '#AAB4C0', `rx="5" stroke="${C.ink}" stroke-width="1.2"`) + circ(ox, oy, 8, '#fff', `stroke="${C.ink}" stroke-width="1.6"`) + dot(ox, oy, 2.6);
  // 힘: 막대 끝에서 비스듬히 위 오른쪽
  const ex = ox + 170, ey = oy, ux = 0.5, uy = -0.866;
  o += F(ex, ey, ux * 68, uy * 68, '') + T(ex + 40, ey - 62, 'F', { fill: RED, size: 14, anchor: 'start' });
  o += line(ex - ux * 180, ey - uy * 180 > 190 ? 190 : ey - uy * 180, ex, ey, { c: C.soft, w: 1.2, dash: '5 4' });
  // O에서 작용선에 내린 수선
  const t = (ox - ex) * ux + (oy - ey) * uy, fx = ex + ux * t, fy = ey + uy * t;
  o += line(ox, oy, fx, fy, { c: BLUE, w: 2.6 }) + path(`M${r1(fx + ux * 9)} ${r1(fy + uy * 9)}l${r1(uy * -9)} ${r1(ux * 9)}l${r1(-ux * 9)} ${r1(-uy * 9)}`, { c: BLUE, w: 1.4 });
  o += T((ox + fx) / 2 - 6, (oy + fy) / 2 + 22, '지레팔 r', { fill: BLUE, anchor: 'end' }) + T(ox - 14, oy - 12, 'O', { size: 13 }) + T(186, 160, '힘의 작용선', { fill: C.soft, size: 12, anchor: 'start' });
  return svg(280, 196, o);
};
const l1Couple = () => {
  let o = rect(70, 70, 210, 14, '#AAB4C0', `rx="5" stroke="${C.ink}" stroke-width="1.3"`) + dot(175, 77, 3.4) + T(175, 102, '가운데', { size: 12, fill: C.soft });
  o += F(84, 70, 0, -48, 'F') + F(266, 84, 0, 48, 'F');
  o += Q(150, 40, 205, 24, 232, 62, { c: BLUE, w: 2.6 }) + T(196, 16, '시계 방향으로 돈다', { fill: BLUE });
  o += T(175, 150, '알짜힘 = F − F = 0, 돌림힘의 합 ≠ 0', { size: 12.5 });
  return svg(350, 160, o);
};
const l1Beam = () => {
  const x0 = 60, L = 340, y = 108, X = m => x0 + L * m / 8;
  let o = rect(x0, y - 7, L, 14, C.wood, `rx="3" stroke="${C.ink}" stroke-width="1.4"`) + support(X(0) + 4, y + 7, 26) + support(X(8) - 4, y + 7, 26) + ground(20, 440, y + 34);
  o += person(X(2), y - 7, 52) + T(X(2), y - 66, '300 N', { fill: RED });
  o += F(X(2), y + 8, 0, 24, '') + F(X(4), y + 8, 0, 24, '') + T(X(4) + 7, y + 27, '판 400 N', { fill: RED, anchor: 'start' });
  o += F(X(0) + 4, y - 7, 0, -54, '') + T(X(0) - 2, y - 64, 'F_A', { size: 13, fill: RED }) + F(X(8) - 4, y - 7, 0, -54, '') + T(X(8), y - 64, 'F_B', { size: 13, fill: RED });
  o += T(X(0) - 20, y + 28, 'A', { size: 13 }) + T(X(8) + 20, y + 28, 'B', { size: 13 });
  o += dim(X(0), y + 62, X(2), y + 62, '2 m') + dim(X(2), y + 62, X(4), y + 62, '2 m') + dim(X(4), y + 62, X(8), y + 62, '4 m');
  return svg(460, 188, o.replace(/F_([AB])/g, 'F<tspan dy="3" font-size="72%">$1</tspan>'));
};
const l1Tilt = () => {
  const one = (bx, deg, name, note) => {
    const w = 56, h = 96, th = deg * Math.PI / 180, rot = (x, y) => [bx + x * Math.cos(th) - y * Math.sin(th), 138 + x * Math.sin(th) + y * Math.cos(th)];
    const pts = [rot(0, 0), rot(-w, 0), rot(-w, -h), rot(0, -h)];
    const [gx, gy] = rot(-w / 2, -h / 2);
    let o = poly(pts, { fill: '#EBD6AE', w: 1.6 }) + line(gx, gy, gx, 160, { c: RED, w: 1.4, dash: '5 4' }) + dot(gx, gy, 4, RED) + F(gx, gy, 0, 36, '', { w: 2.6 });
    o += T(bx - 30, 178, name, { size: 13, halo: '' }) + T(bx - 30, 195, note, { size: 11.5, w: 600, fill: C.soft, halo: '' }) + dot(bx, 138, 3.4);
    return o;
  };
  let o = ground(10, 370, 138) + one(108, 16, '되돌아온다', '연직선이 받침면 안') + one(282, 43, '넘어진다', '연직선이 받침면 밖');
  return svg(360, 204, o);
};
const l1Crane = () => {
  const s = SHOTS.crane, w = 220, h = s.h / s.w * w, x = 80, y = 6;
  const g = imgW('crane', x, y, w);
  const at = k => g.at(k);
  const [px, py] = at('pivot'), [cx, cy] = at('counter'), [lx, ly] = at('load');
  let o = g.g + line(px, py - 40, px, py + 110, { c: C.ink, w: 1.2, dash: '6 4' }) + T(px + 5, py + 122, '받침 기둥', { size: 12, anchor: 'start' });
  o += line(cx, cy + 6, cx - 24, cy + 44, { c: C.ink, w: 1 }) + pill(cx - 20, cy + 56, '균형추', { size: 12 });
  o += line(lx, ly + 6, lx + 4, ly + 34, { c: C.ink, w: 1 }) + pill(lx + 4, ly + 46, '짐', { size: 12 });
  o += dim(cx, py + 24, px, py + 24, '지레팔', { below: true }) + dim(px, py + 24, lx, py + 24, '지레팔', { below: true });
  return svg(360, r1(h + 14), o);
};

// ── 1 탐구
const i1Kit = () => {
  const g = imgW('lever', 10, 56, 460);
  const [a, b] = g.at('lx'), [c, d] = g.at('rx'), [p, q] = g.at('pivot');
  return svg(480, r1(56 + SHOTS.lever.h / SHOTS.lever.w * 460 + 6), g.g + dim(a, b - 26, p, b - 26, '왼쪽 거리') + dim(p, b - 26, c, b - 26, '오른쪽 거리') + pill(p, q + 58, '받침점', { size: 12 }));
};

// ── 2. 운동 법칙
const l2Exp = () => {
  const G1 = graph({ x0: 52, y0: 182, w: 140, h: 120, xm: 4, ym: 4, xticks: [1, 2, 3, 4], yticks: [1, 2, 3, 4], xname: 'F (N)', yname: 'a (m/s²)' });
  let o = G1.g + poly([[G1.X(0), G1.Y(0)], [G1.X(4), G1.Y(4)]], { c: BLUE, w: 2.6 }) + [1, 2, 3, 4].map(v => dot(G1.X(v), G1.Y(v), 3.4, BLUE)).join('') + T(122, 14, '질량 1 kg으로 일정', { size: 12.5 });
  const G2 = graph({ x0: 292, y0: 182, w: 140, h: 120, xm: 1.25, ym: 2.5, xticks: [0.25, 0.5, 0.75, 1], yticks: [0.5, 1, 1.5, 2], xname: '1/m (1/kg)', yname: 'a (m/s²)' });
  o += G2.g + poly([[G2.X(0), G2.Y(0)], [G2.X(1.15), G2.Y(2.3)]], { c: BLUE, w: 2.6 }) + [[0.25, 0.5], [0.5, 1], [1, 2]].map(([x, y]) => dot(G2.X(x), G2.Y(y), 3.4, BLUE)).join('') + T(362, 14, '힘 2 N으로 일정', { size: 12.5 });
  return svg(460, 218, o);
};
const l2Connect = () => {
  let o = ground(20, 420, 92) + cart(110, 92, 80, { label: '2 kg' }) + cart(245, 92, 100, { label: '3 kg', fill: '#C9705A' }) + str(150, 72, 195, 72) + T(172, 62, '실', { size: 12 });
  o += F(297, 72, 80, 0, '') + T(340, 60, '20 N', { fill: RED });
  o += T(225, 122, '두 수레를 한 덩어리로 보면  20 N = (2 kg + 3 kg) × a', { size: 12.5 });
  return svg(440, 132, o);
};
const l2Table = () => {
  let o = rect(20, 80, 170, 12, C.wood, `stroke="${C.ink}" stroke-width="1.3"`) + line(34, 92, 34, 190, { w: 6, c: C.woodD }) + line(168, 92, 168, 190, { w: 6, c: C.woodD }) + ground(12, 280, 190);
  o += block(72, 80, 66, 34, { fill: '#7FA6C9', label: '3 kg' }) + pulley(200, 66, 11) + line(190, 92, 200, 66, { w: 3, c: C.steelD });
  o += str(105, 56, 200, 55) + str(211, 66, 211, 124) + block(211, 156, 46, 32, { fill: '#C9705A', label: '2 kg', tc: '#fff' });
  o += A(230, 124, 230, 166, { c: BLUE, w: 2.6 }) + T(236, 150, 'a', { fill: BLUE, size: 14, anchor: 'start' }) + A(62, 34, 108, 34, { c: BLUE, w: 2.6 }) + T(118, 39, 'a', { fill: BLUE, size: 14 });
  return svg(280, 198, o);
};
const l2Vt = () => {
  const G = graph({ x0: 56, y0: 170, w: 290, h: 130, xm: 10, ym: 10, grid: false, xname: '시간', yname: '속도' });
  let o = poly([[G.X(0), G.Y(0)], [G.X(0), G.Y(3)], [G.X(8), G.Y(8)], [G.X(8), G.Y(0)]], { fill: '#DCEBF8', c: 'none', w: 0 }) + G.g;
  o += poly([[G.X(0), G.Y(3)], [G.X(8), G.Y(8)]], { c: BLUE, w: 3 }) + line(G.X(8), G.Y(8), G.X(8), G.Y(0), { dash: '5 4', c: C.soft });
  o += line(G.X(0), G.Y(8), G.X(8), G.Y(8), { dash: '5 4', c: C.soft }) + TE(48, G.Y(3) + 4, 'v₀', { size: 13 }) + TE(48, G.Y(8) + 4, 'v', { size: 13 }) + T(G.X(8), 188, 't', { size: 13 }) + T(G.X(4), G.Y(2.4), '넓이 = 이동 거리', { size: 13.5, fill: BLUE });
  return svg(390, 210, o);
};
const l2Three = () => {
  const mk = (x0, title, ym, yticks, ylo = 0) => graph({ x0, y0: 182, w: 112, h: 120, xm: 12, ym, ylo, xticks: [4, 8, 12], yticks, xname: '(s)', yname: title, size: 11.5 });
  const a = mk(34, 'x (m)', 72, [16, 48, 64]), v = mk(194, 'v (m/s)', 10, [4, 8]), c = mk(354, 'a (m/s²)', 3, [-2, 2], -3);
  let o = a.g;
  const px = [];
  for (let i = 0; i <= 24; i++) { const t = i / 2, x = t <= 4 ? t * t : t <= 8 ? 16 + 8 * (t - 4) : 48 + 8 * (t - 8) - (t - 8) ** 2; px.push([a.X(t), a.Y(x)]); }
  o += poly(px, { c: BLUE, w: 2.6 });
  o += v.g + poly([[v.X(0), v.Y(0)], [v.X(4), v.Y(8)], [v.X(8), v.Y(8)], [v.X(12), v.Y(0)]], { c: GRN, w: 2.6 });
  o += c.g + line(c.X(0), c.Y(2), c.X(4), c.Y(2), { c: RED, w: 3 }) + line(c.X(4), c.Y(0), c.X(8), c.Y(0), { c: RED, w: 3 }) + line(c.X(8), c.Y(-2), c.X(12), c.Y(-2), { c: RED, w: 3 });
  o += [4, 8].map(t => [a, v, c].map(g => line(g.X(t), 62, g.X(t), 182, { c: C.soft, w: 0.8, dash: '3 4' })).join('')).join('');
  return svg(500, 222, o);
};
const l2Stop = () => {
  const k = 2.4, x0 = 96;
  let o = TE(x0 - 10, 22, '속력', { size: 12.5 }) + rect(x0, 10, 14, 14, '#C9D6E8') + TS(x0 + 20, 22, '반응 거리', { size: 12 }) + rect(x0 + 106, 10, 14, 14, '#E58A6D') + TS(x0 + 126, 22, '제동 거리', { size: 12 });
  [[10, 10, 10], [20, 20, 40], [30, 30, 90]].forEach(([v, r, b], i) => {
    const y = 40 + i * 40;
    o += TE(x0 - 10, y + 18, v + ' m/s', { size: 12.5 }) + rect(x0, y, r * k, 26, '#C9D6E8', `stroke="${C.ink}" stroke-width="1"`) + rect(x0 + r * k, y, b * k, 26, '#E58A6D', `stroke="${C.ink}" stroke-width="1"`)
      + TS(x0 + (r + b) * k + 6, y + 18, `${r + b} m`, { size: 12.5 });
  });
  o += A(x0, 164, x0 + 130 * k, 164, { c: C.soft, w: 1.4 });
  return svg(470, 176, o);
};
const i2Video = () => {
  const s = SHOTS.ramp, w = 440, g = imgW('ramp', 20, 33, w);
  const [ax, ay] = g.at('cart'), [px, py] = g.at('phone'), [bx, by] = g.at('books');
  let o = g.g + line(ax, ay - 12, ax + 20, ay - 36, { w: 1 }) + pill(ax + 36, ay - 46, '수레', { size: 12 }) + pill(px + 60, py - 6, '휴대 전화', { size: 12 }) + line(px + 14, py - 4, px + 34, py - 6, { w: 1 }) + pill(bx + 4, by + 40, '책으로 만든 빗면', { size: 12 }) + line(bx, by + 8, bx + 2, by + 28, { w: 1 });
  return svg(480, r1(s.h / s.w * w + 45), o);
};
const i2Vt = () => {
  const G = graph({ x0: 58, y0: 170, w: 260, h: 130, xm: 1.0, ym: 100, xticks: [0.1, 0.3, 0.5, 0.7, 0.9], yticks: [20, 40, 60, 80, 100], xname: '시간(s)', yname: '속도(cm/s)' });
  let o = G.g + poly([[G.X(0), G.Y(0)], [G.X(1), G.Y(100)]], { c: BLUE, w: 2.2 }) + [1, 3, 5, 7, 9].map(i => dot(G.X(i / 10), G.Y(i * 10), 4, RED)).join('');
  return svg(360, 208, o);
};

// ── 3. 운동량과 충돌
const l3Skate = () => {
  const s = SHOTS.skaters, w = 380, g = imgW('skaters', 5, 24, w), h = s.h / s.w * w;
  const [hx, hy] = g.at('hand');
  let o = g.g + F(hx - 6, hy, -128, 0, '') + F(hx + 6, hy, 128, 0, '') + T(hx - 130, hy - 12, 'B가 A를 미는 힘', { fill: RED }) + T(hx + 130, hy - 12, 'A가 B를 미는 힘', { fill: RED });
  o += tag(g.at('headA')[0], 16, 'A') + tag(g.at('headB')[0], 16, 'B');
  return svg(390, r1(h + 30), o);
};
const l3Pair = () => {
  // 책 · 책상 · 지구를 떼어 놓고 짝끼리 같은 번호
  let o = block(110, 62, 92, 24, { fill: '#7FA6C9', label: '책' });
  o += rect(70, 108, 80, 9, C.wood, `stroke="${C.ink}" stroke-width="1.3"`) + line(80, 117, 80, 150, { w: 4, c: C.woodD }) + line(140, 117, 140, 150, { w: 4, c: C.woodD }) + T(172, 116, '책상', { size: 12, anchor: 'start' });
  o += path('M20 214 Q 200 170 380 214', { c: '#4E8FC4', w: 3 }) + T(200, 212, '지구', { size: 13 });
  o += F(92, 38, 0, -32, '') + T(84, 22, '① 책상 → 책', { fill: RED, anchor: 'end' });
  o += F(128, 108, 0, 32, '') + T(136, 138, '① 책 → 책상', { fill: RED, anchor: 'start' });
  o += F(286, 62, 0, 44, '', { c: BLUE }) + block(286, 62, 66, 24, { fill: '#7FA6C9', label: '책' }) + T(298, 100, '② 지구 → 책', { fill: BLUE, anchor: 'start' });
  o += F(286, 194, 0, -44, '', { c: BLUE }) + T(298, 156, '② 책 → 지구', { fill: BLUE, anchor: 'start' });
  return svg(410, 222, o);
};
const l3Collide = () => {
  const row = (y, name, va, vb, xa, xb, la, lb) => ground(70, 460, y) + T(34, y - 12, name, { size: 13 }) + cart(xa, y, 84, { label: 'A 2 kg' }) + cart(xb, y, 62, { label: 'B 1 kg', fill: '#C9705A', size: 11.5 })
    + (va ? A(xa - 20, y - 52, xa - 20 + va * 14, y - 52, { c: BLUE, w: 3 }) + T(xa - 20 + va * 14 / 2, y - 60, la, { fill: BLUE }) : T(xa, y - 48, la, { fill: BLUE }))
    + (vb ? A(xb - 20, y - 52, xb - 20 + vb * 14, y - 52, { c: BLUE, w: 3 }) + T(xb - 20 + vb * 14 / 2, y - 60, lb, { fill: BLUE }) : T(xb, y - 48, lb, { fill: BLUE }));
  return svg(480, 176, row(72, '충돌 전', 3, 0, 160, 320, '3 m/s', '정지') + row(164, '충돌 후', 1, 4, 260, 360, '1 m/s', '4 m/s'));
};
const l3Ft = () => {
  const G = graph({ x0: 46, y0: 160, w: 290, h: 118, xm: 8, ym: 7, grid: false, xname: '시간', yname: '힘' });
  const bump = (t0, d, peak, c, fill) => {
    const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([G.X(t0 + d * u), G.Y(peak * Math.sin(Math.PI * u))]); }
    return poly(pts, { c, w: 2.8, fill }) ;
  };
  let o = bump(0.6, 1, 6, RED, '#FBDAD5') + bump(3.2, 3, 2, BLUE, '#D6E8F8') + G.g;
  o += T(G.X(1.1), G.Y(6.55), '짧은 시간, 큰 힘', { fill: RED }) + T(G.X(4.7), G.Y(2.9), '긴 시간, 작은 힘', { fill: BLUE }) + T(G.X(4.7), G.Y(0.7), '넓이가 같다', { size: 11.5 });
  return svg(380, 196, o);
};
const l3Airbag = () => {
  const s = SHOTS.airbag, w = 250, g = imgW('airbag', 15, 2, w), h = s.h / s.w * w;
  return svg(280, r1(h + 30), g.g + pill(140, h + 17, '멈추는 시간이 길어진다 → 평균 힘이 작아진다', { size: 11.5 }));
};
const l3Split = () => {
  let o = T(40, 40, '처음', { size: 13 }) + ground(70, 390, 62) + cart(180, 62, 76, { label: '1 kg' }) + cart(284, 62, 76, { label: '2 kg', fill: '#C9705A' }) + spring(220, 244, 40, 5, 7) + T(232, 22, '용수철 압축, 정지', { size: 12 });
  o += T(40, 136, '나중', { size: 13 }) + ground(70, 390, 160) + cart(122, 160, 76, { label: '1 kg' }) + cart(330, 160, 76, { label: '2 kg', fill: '#C9705A' });
  o += A(132, 110, 68, 110, { c: BLUE, w: 3 }) + T(100, 101, '4 m/s', { fill: BLUE }) + A(330, 110, 362, 110, { c: BLUE, w: 3 }) + T(346, 101, '2 m/s', { fill: BLUE });
  return svg(400, 168, o);
};
const l3Rocket = () => {
  const s = SHOTS.rocket, h = 230, w = s.w / s.h * h, g = imgW('rocket', 86, 6, w);
  const [bx, by] = g.at('body'), [fx, fy] = g.at('flame');
  let o = g.g + F(bx - w * 0.52, by + 10, 0, -58, '') + T(bx - w * 0.52, by - 58, '로켓이 받는 힘', { fill: RED });
  o += F(fx + 14, fy - 20, 0, 52, '', { c: BLUE }) + T(fx + 22, fy + 22, '가스를 뒤로 분출', { fill: BLUE, anchor: 'start' });
  return svg(300, h + 12, o);
};
const i3Kit = () => {
  const s = SHOTS.carts, w = 470, g = imgW('carts', 5, 40, w), h = s.h / s.w * w;
  const [a, b] = g.at('A'), [c, d] = g.at('B'), [p, q] = g.at('sA');
  return svg(480, r1(h + 62), g.g + pill(a, b - 36, '수레 A', { size: 16 }) + pill(c, d - 36, '수레 B', { size: 16 }) + pill(Math.max(p, 44), q - 30, '운동 센서', { size: 16 }));
};

// ── 4. 일과 에너지
const l4Work = () => {
  const G = graph({ x0: 52, y0: 170, w: 260, h: 125, xm: 8, ym: 10, xticks: [2, 4, 6, 8], yticks: [2, 4, 6, 8, 10], xname: '거리(m)', yname: '힘(N)' });
  let o = poly([[G.X(0), G.Y(0)], [G.X(2), G.Y(6)], [G.X(6), G.Y(6)], [G.X(6), G.Y(0)]], { fill: '#DCEBF8', c: 'none', w: 0 }) + G.g;
  o += poly([[G.X(0), G.Y(0)], [G.X(2), G.Y(6)], [G.X(6), G.Y(6)]], { c: BLUE, w: 3 }) + T(G.X(3.7), G.Y(2.6), '넓이 = 한 일', { size: 13.5, fill: BLUE });
  return svg(380, 210, o);
};
const l4Spring = () => {
  const G = graph({ x0: 50, y0: 162, w: 220, h: 118, xm: 0.25, ym: 25, xticks: [0.1, 0.2], yticks: [10, 20], xname: '늘어난 길이(m)', yname: '힘(N)' });
  let o = poly([[G.X(0), G.Y(0)], [G.X(0.2), G.Y(20)], [G.X(0.2), G.Y(0)]], { fill: '#DCEBF8', c: 'none', w: 0 }) + G.g;
  o += poly([[G.X(0), G.Y(0)], [G.X(0.23), G.Y(23)]], { c: BLUE, w: 3 }) + dot(G.X(0.2), G.Y(20), 3.6, BLUE) + line(G.X(0.2), G.Y(20), G.X(0.2), G.Y(0), { dash: '4 3', c: C.soft }) + T(G.X(0.14), G.Y(5), '½kx²', { size: 14, fill: BLUE });
  return svg(330, 200, o);
};
const l4Coaster = () => {
  const Y = h => 150 - h * 5.4;
  let o = ground(10, 470, 152) + path(`M24 ${Y(20)} C 90 ${Y(20)} 110 ${Y(0)} 190 ${Y(0)} C 270 ${Y(0)} 280 ${Y(15)} 350 ${Y(15)} C 400 ${Y(15)} 420 ${Y(5)} 466 ${Y(5)}`, { c: '#C9473A', w: 4 });
  o += [30, 70, 110, 150, 230, 310, 390, 440].map(x => '').join('');
  const car = (x, y) => box(x - 15, y - 18, 30, 14, { fill: '#2F8A5B', rx: 4 }) + circ(x - 8, y - 3, 4, '#3b4046') + circ(x + 8, y - 3, 4, '#3b4046');
  o += car(42, Y(20) + 1) + car(190, Y(0)) + car(350, Y(15));
  o += T(42, Y(20) - 26, 'A', { size: 14 }) + T(190, Y(0) - 26, 'B', { size: 14 }) + T(350, Y(15) - 26, 'C', { size: 14 });
  o += dim(12, Y(20), 12, Y(0), '20 m', { off: 6 }) + dim(378, Y(15), 378, Y(0), '15 m', { off: 6 }) + line(350, Y(15), 378, Y(15), { dash: '4 3', c: C.soft });
  // 에너지 막대: 위치(초록) + 운동(파랑)
  const bar = (x, pe, ke, name) => rect(x, 262 - pe * 3.6, 30, pe * 3.6, '#6AAE7F', `stroke="${C.ink}" stroke-width="1"`) + rect(x, 262 - (pe + ke) * 3.6, 30, ke * 3.6, '#5A9BD5', `stroke="${C.ink}" stroke-width="1"`) + T(x + 15, 278, name, { size: 13 });
  o += bar(70, 20, 0, 'A') + bar(175, 0, 20, 'B') + bar(280, 15, 5, 'C') + line(58, 262, 330, 262) + line(58, 262 - 72, 330, 262 - 72, { dash: '5 4', c: C.soft }) + TS(336, 262 - 68, '합은 일정', { size: 12 });
  o += rect(372, 212, 14, 14, '#6AAE7F') + TS(392, 224, '위치 에너지', { size: 12 }) + rect(372, 236, 14, 14, '#5A9BD5') + TS(392, 248, '운동 에너지', { size: 12 });
  return svg(480, 284, o);
};
const l4Joule = () => {
  const s = SHOTS.joule, w = 270, g = imgW('joule', 5, 20, w), h = s.h / s.w * w;
  const [a, b] = g.at('wL'), [p, q] = g.at('paddle'), [t, u] = g.at('therm');
  return svg(280, r1(h + 30), g.g + pill(a + 14, b - 60, '추', { size: 20 }) + pill(p - 20, q + 24, '물갈퀴', { size: 20 }) + pill(t + 30, Math.max(u - 8, 14), '온도계', { size: 20 }));
};
const l4Engine = () => {
  const bx = (x, y, w, h, fill, t1, t2) => box(x, y, w, h, { fill, rx: 10, sw: 1.4 }) + T(x + w / 2, y + (t2 ? 20 : h / 2 + 5), t1, { size: 13.5, halo: '' }) + (t2 ? T(x + w / 2, y + 39, t2, { size: 12, w: 600, halo: '' }) : '');
  let o = bx(70, 8, 180, 48, '#F6C9B8', '높은 온도', '연료를 태운 열') + bx(115, 94, 90, 50, '#E4E8EE', '열기관') + bx(70, 184, 180, 48, '#CBE1F4', '낮은 온도', '바깥 공기');
  o += A(160, 58, 160, 92, { c: RED, w: 9, head: 16 }) + TS(174, 80, '받은 열 Q₁', { size: 12.5, fill: RED });
  o += A(160, 146, 160, 182, { c: BLUE, w: 6, head: 13 }) + TS(174, 170, '버린 열 Q₂', { size: 12.5, fill: BLUE });
  o += A(207, 119, 300, 119, { c: GRN, w: 5, head: 13 }) + T(266, 105, '한 일 W', { size: 12.5, fill: GRN });
  o += T(230, 252, 'Q₁ = W + Q₂', { size: 14 });
  return svg(400, 262, o);
};
const l4Wheel = () => {
  const s = SHOTS.wheel, w = 190, g = imgW('wheel', 20, 4, w), h = s.h / s.w * w;
  return svg(230, r1(h + 10), g.g);
};
const i4Kit = () => {
  const s = SHOTS.bounce, h = 250, w = s.w / s.h * h, vw = Math.max(Math.round(w + 190), 300), g = imgW('bounce', (vw - w) / 2, 4, w);
  const [a, b] = g.at('ball'), [c, d] = g.at('ruler'), [e, f] = g.at('phone');
  return svg(vw, h + 12, g.g + pill(a + 54, b + 6, '공', { size: 14 }) + line(a + 14, b + 4, a + 34, b + 6, { w: 1 }) + pill(c - 56, d, '1 m 자', { size: 14 }) + line(c - 4, d, c - 30, d, { w: 1 }) + pill(e + 64, f + 30, '휴대 전화', { size: 14 }) + line(e + 4, f + 14, e + 38, f + 28, { w: 1 }));
};
const i4Graph = () => {
  const G = graph({ x0: 52, y0: 170, w: 250, h: 125, xm: 4, ym: 1.2, xticks: [], yticks: [0.2, 0.4, 0.6, 0.8, 1.0], xname: '튄 횟수', yname: '높이(m)' });
  let o = G.g;
  [1.0, 0.81, 0.66, 0.53].forEach((v, i) => { const x = G.X(i + 0.5); o += rect(x - 17, G.Y(v), 34, G.Y(0) - G.Y(v), '#7FB1DC', `stroke="${C.ink}" stroke-width="1.1"`) + T(x, G.Y(v) - 6, v.toFixed(2), { size: 12 }) + T(x, 186, i === 0 ? '처음' : i, { size: 12 }); });
  return svg(360, 208, o);
};

// ── 융합: 회생 제동
const st1Regen = () => {
  const node = (x, y, t1, t2, fill) => box(x, y, 108, 50, { fill, rx: 10, sw: 1.4 }) + T(x + 54, y + 22, t1, { size: 13.5, halo: '' }) + T(x + 54, y + 40, t2, { size: 11.5, w: 600, halo: '' });
  let o = node(8, 70, '배터리', '전기 에너지', '#FCEFC3') + node(186, 70, '전동기', '발전기로도 작동', '#E4E8EE') + node(364, 70, '바퀴', '운동 에너지', '#D6E8F8');
  o += Q(100, 66, 150, 40, 200, 66, { c: RED, w: 3 }) + Q(280, 66, 330, 40, 380, 66, { c: RED, w: 3 }) + T(240, 22, '가속: 전기 → 운동', { fill: RED, size: 13 });
  o += Q(380, 124, 330, 152, 282, 124, { c: GRN, w: 3 }) + Q(200, 124, 150, 152, 102, 124, { c: GRN, w: 3 }) + T(240, 172, '감속(회생 제동): 운동 → 전기', { fill: GRN, size: 13 });
  o += [62, 240, 418].map(x => A(x, x === 240 ? 122 : 122, x, 150, { c: C.soft, w: 1.6, dash: '4 3' }) ).join('') + [62, 418].map(x => T(x, 166, '열', { size: 12, fill: C.soft })).join('');
  return svg(480, 184, o);
};

export const FIGC = { map, l1Sum, l1Fbd, l1Wrench, l1Arm, l1Couple, l1Beam, l1Tilt, l1Crane, i1Kit: fitQ(i1Kit, 300), l2Exp, l2Connect, l2Table, l2Vt, l2Three, l2Stop, i2Video: fitQ(i2Video, 320), i2Vt: fitQ(i2Vt, 300), l3Skate, l3Pair, l3Collide, l3Ft, l3Airbag, l3Split, l3Rocket, i3Kit, l4Work, l4Spring, l4Coaster, l4Joule, l4Engine, l4Wheel, i4Kit, i4Graph, st1Regen };
