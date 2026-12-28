// 화학 2단원 「물질의 구조와 성질」 그림 공용 도구: 3D 그림 놓기, 원자 공, 결합, 루이스 전자점식, 전자 껍질.
import { C, svg, shots } from '../../textbook/figures.js';
import { T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, dim, graph, fitQ, r1, RED, BLUE, GRN } from './phy-u01.fig-lib.js';
import { SHOTS } from './chem-u02.shots.js';

export { C, svg, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, dim, graph, fitQ, r1, RED, BLUE, GRN, SHOTS };
export const put = shots('chem-u02', SHOTS);
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };
export const imgH = (name, x, y, h) => { const s = SHOTS[name]; return put.fit(name, x, y, s.w / s.h * h, h); };

export const sub = v => `<tspan dy="3" font-size="72%">${v}</tspan><tspan dy="-3">&#8203;</tspan>`;
export const sup = v => `<tspan dy="-5" font-size="72%">${v}</tspan><tspan dy="5">&#8203;</tspan>`;

// 원자 색(공-막대 모형). [채움, 테두리, 글자]
export const AT = {
  H: ['#f6f6f2', '#8d9096', C.ink], C: ['#4a5058', '#23272c', '#fff'], N: ['#3f74d6', '#1f4894', '#fff'], O: ['#dc4a3f', '#8f231b', '#fff'],
  F: ['#a5dc6e', '#5c8f2a', C.ink], Cl: ['#46ae62', '#20703a', '#fff'], Br: ['#b65a3a', '#6e2f17', '#fff'], B: ['#f3a983', '#a9603c', C.ink], Be: ['#cfe07e', '#7f9230', C.ink],
  X: ['#c6cdd6', '#6b7380', C.ink], Y: ['#efd27a', '#9a7a20', C.ink], N2: ['#7a828c', '#4c525a', '#fff'],
};
export const ball = (x, y, k, r = 14, label = k, size = 12) => {
  const [fill, edge, tc] = AT[k] || AT.X;
  return circ(x, y, r, fill, `stroke="${edge}" stroke-width="1.2"`) + circ(x - r * 0.33, y - r * 0.36, r * 0.24, '#fff', 'opacity=".55"')
    + (label ? T(x, y + size * 0.36, label, { size, fill: tc, halo: '' }) : '');
};
export const bond = (x1, y1, x2, y2, n = 1, { c = '#9aa1aa', w = 4.2, gap = 5.6 } = {}) => {
  const d = Math.hypot(x2 - x1, y2 - y1) || 1, px = -(y2 - y1) / d, py = (x2 - x1) / d;
  const offs = n === 2 ? [-gap / 2, gap / 2] : n === 3 ? [-gap, 0, gap] : [0];
  return offs.map(o => line(x1 + px * o, y1 + py * o, x2 + px * o, y2 + py * o, { c, w: n > 1 ? w * 0.6 : w })).join('');
};
// atoms: [x, y, 원소, 반지름, 글자], bonds: [i, j, 쌍 수]
export const model = (atoms, bonds) => bonds.map(([i, j, n = 1]) => bond(atoms[i][0], atoms[i][1], atoms[j][0], atoms[j][1], n)).join('')
  + atoms.map(([x, y, k, r = 14, label]) => ball(x, y, k, r, label === undefined ? k : label, Math.max(11.5, Math.min(13, r * 0.95)))).join('');

// 루이스 전자점식. atoms: {s, x, y, lp: [각도(°, 0=오른쪽, 90=아래)], sg: [홀전자 각도]}, bonds: [i, j, 쌍 수]
export const edot = (x, y, r = 2.3, c = C.ink) => circ(x, y, r, c);
const rad = a => a * Math.PI / 180;
export function lewis(atoms, bonds = [], { size = 16, d = 13, r = 2.3 } = {}) {
  let o = '';
  for (const a of atoms) {
    o += T(a.x, a.y + size * 0.36, a.s, { size, halo: '' });
    for (const ang of a.lp || []) { const cx = a.x + d * Math.cos(rad(ang)), cy = a.y + d * Math.sin(rad(ang)), px = -Math.sin(rad(ang)) * 3.6, py = Math.cos(rad(ang)) * 3.6; o += edot(cx + px, cy + py, r) + edot(cx - px, cy - py, r); }
    for (const ang of a.sg || []) o += edot(a.x + d * Math.cos(rad(ang)), a.y + d * Math.sin(rad(ang)), r);
  }
  for (const [i, j, n] of bonds) {
    const a = atoms[i], b = atoms[j], L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * 7.2; for (const s of [-3, 3]) o += edot(mx - uy * off + ux * s, my + ux * off + uy * s, r); }
  }
  return o;
}
// 홀전자부터 하나씩(위→오른쪽→아래→왼쪽), 다섯째부터 짝
export function lewisAtom(x, y, s, n, o = {}) {
  const order = [-90, 0, 90, 180], cnt = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) cnt[i % 4]++;
  return lewis([{ s, x, y, lp: order.filter((_, i) => cnt[i] === 2), sg: order.filter((_, i) => cnt[i] === 1) }], [], o);
}
export const bracket = (x1, x2, y1, y2, sign) => path(`M${x1 + 5} ${y1}H${x1}V${y2}H${x1 + 5}M${x2 - 5} ${y1}H${x2}V${y2}H${x2 - 5}`, { w: 1.3 }) + TS(x2 + 2, y1 + 6, sign, { size: 12 });

// 전자 껍질 모형. shells: [2,8,1]
export function shell(cx, cy, shells, { label = '', r0 = 13, dr = 9, er = 2.6, nr = 8, size = 10.5 } = {}) {
  let o = '';
  shells.forEach((n, i) => {
    const R = r0 + i * dr;
    o += circ(cx, cy, R, 'none', 'stroke="#8a7f6a" stroke-width=".9"');
    for (let k = 0; k < n; k++) { const a = rad(-90 + 360 * k / n + (i ? 12 : 0)); o += circ(cx + R * Math.cos(a), cy + R * Math.sin(a), er, '#ffd23f', 'stroke="#5a4300" stroke-width=".9"'); }
  });
  o += circ(cx, cy, nr, '#f4d9c8', `stroke="${C.ink}" stroke-width="1"`);
  if (label) o += T(cx, cy + size * 0.36, label, { size, halo: '' });
  return o;
}
// 쌍극자 화살표: δ+ 꼬리에 작은 세로 막대
export const dip = (x1, y1, x2, y2, { c = RED, w = 2.2 } = {}) => {
  const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, px = -uy * 4.5, py = ux * 4.5, tx = x1 + ux * 6, ty = y1 + uy * 6;
  return A(x1, y1, x2, y2, { c, w, head: 8 }) + line(tx - px, ty - py, tx + px, ty + py, { c, w });
};
