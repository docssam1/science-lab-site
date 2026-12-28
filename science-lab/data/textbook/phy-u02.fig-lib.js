// 물리학 2단원 「전기와 자기」 그림 공용 도구: 1단원의 글자·화살표·그래프 도구에 전하·회로·자석·코일 기호를 더한다.
import { C, svg, shots } from '../../textbook/figures.js';
import { SHOTS } from './phy-u02.shots.js';
import { T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, F, dim, ground, ceil, wall, pill, graph, fitQ, tag, person, r1, RED, BLUE, GRN } from './phy-u01.fig-lib.js';

export { C, svg, SHOTS, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, F, dim, ground, ceil, wall, pill, graph, fitQ, tag, person, r1, RED, BLUE, GRN };
export const put = shots('phy-u02', SHOTS);
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };

export const WIRE = '#3a3128';

// 전하: sign '+', '-', '' (표시 없음), '?'
export const charge = (x, y, sign, { r = 13, label = '', ly, size = 13 } = {}) => {
  const fill = sign === '+' ? '#E5705F' : sign === '-' ? '#4F8FD6' : '#c9c2b2';
  const glyph = sign === '+' ? '+' : sign === '-' ? '−' : sign;
  let o = circ(x, y, r, fill, `stroke="${C.ink}" stroke-width="1.3"`) + circ(x - r * 0.35, y - r * 0.38, r * 0.26, '#fff', 'opacity=".45"');
  if (glyph) o += T(x, y + r * 0.45, glyph, { size: r * 1.35, fill: '#fff', halo: '' });
  if (label) o += T(x, ly ?? y + r + size + 1, label, { size });
  return o;
};
// 실에 매단 공: 천장 점 (x0,y0)에서 (x,y)
export const hung = (x0, y0, x, y, sign, label = '', o = {}) => line(x0, y0, x, y, { c: '#5a4a38', w: 1.4 }) + charge(x, y, sign, { label, ...o });

// ── 회로 기호. 전선은 wire([[x,y],…]), 기호는 가운데 (x,y)에 놓고 그 둘레를 바탕색으로 지운다.
export const wire = (pts, o = {}) => poly(pts, { c: WIRE, w: 1.8, ...o });
export const node = (x, y) => circ(x, y, 3, WIRE);
export const res = (x, y, label = '', { vert = false, w = 40, h = 15, lx, ly, size = 12.5, fill = '#fff' } = {}) => {
  const bw = vert ? h : w, bh = vert ? w : h;
  let o = box(x - bw / 2, y - bh / 2, bw, bh, { fill, c: WIRE, sw: 1.6, rx: 2 });
  if (label) o += vert ? TS(lx ?? x + h / 2 + 6, ly ?? y + size * 0.36, label, { size }) : T(lx ?? x, ly ?? y - h / 2 - 6, label, { size });
  return o;
};
export const cell = (x, y, label = '', { vert = false, ly, lx, size = 12.5, flip = false } = {}) => {
  let o;
  if (vert) { // 위가 (+) (flip이면 아래가 +)
    const up = flip ? 1 : -1;
    o = rect(x - 16, y - 5, 32, 10, '#fff') + line(x - 14, y + up * 4, x + 14, y + up * 4, { w: 1.8 }) + line(x - 7, y - up * 4, x + 7, y - up * 4, { w: 4 });
    if (label) o += TE(lx ?? x - 18, ly ?? y + size * 0.36, label, { size });
  } else { // 왼쪽이 (+)
    const lf = flip ? 1 : -1;
    o = rect(x - 5, y - 16, 10, 32, '#fff') + line(x + lf * 4, y - 14, x + lf * 4, y + 14, { w: 1.8 }) + line(x - lf * 4, y - 7, x - lf * 4, y + 7, { w: 4 });
    if (label) o += T(lx ?? x, ly ?? y + 30, label, { size });
  }
  return o;
};
export const capS = (x, y, { vert = false, size = 12.5, label = '' } = {}) => {
  if (vert) return rect(x - 16, y - 5, 32, 10, '#fff') + line(x - 13, y - 4, x + 13, y - 4, { w: 2.2 }) + line(x - 13, y + 4, x + 13, y + 4, { w: 2.2 }) + (label ? TS(x + 18, y + size * 0.36, label, { size }) : '');
  return rect(x - 5, y - 16, 10, 32, '#fff') + line(x - 4, y - 13, x - 4, y + 13, { w: 2.2 }) + line(x + 4, y - 13, x + 4, y + 13, { w: 2.2 }) + (label ? T(x, y - 19, label, { size }) : '');
};
export const lamp = (x, y, label = '', { r = 12, lx, ly, size = 12.5 } = {}) =>
  circ(x, y, r, '#fff6d8', `stroke="${WIRE}" stroke-width="1.6"`) + line(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, { w: 1.3 }) + line(x - r * 0.7, y + r * 0.7, x + r * 0.7, y - r * 0.7, { w: 1.3 })
  + (label ? T(lx ?? x, ly ?? y - r - 6, label, { size }) : '');
export const meterS = (x, y, t, { r = 13 } = {}) => circ(x, y, r, '#fff', `stroke="${WIRE}" stroke-width="1.6"`) + T(x, y + 4.8, t, { size: 13.5, halo: '' });
// 스위치: 가로 줄 위의 (x−18) ~ (x+18)
export const sw = (x, y, open = true, label = '') => rect(x - 17, y - 3, 34, 6, '#fff') + circ(x - 16, y, 2.8, '#fff', `stroke="${WIRE}" stroke-width="1.5"`) + circ(x + 16, y, 2.8, '#fff', `stroke="${WIRE}" stroke-width="1.5"`)
  + line(x - 14, y - 1, open ? x + 10 : x + 14, open ? y - 14 : y - 1, { w: 2 }) + (label ? T(x, y - 20, label, { size: 12 }) : '');

// ── 자기
// 막대자석 (x,y)는 왼쪽 위. left가 'N'이면 왼쪽 반이 N.
export const magnet = (x, y, w, h, left = 'N', { marks = true } = {}) => {
  const lc = left === 'N' ? '#d9453b' : '#2f6fc4', rc = left === 'N' ? '#2f6fc4' : '#d9453b', rt = left === 'N' ? 'S' : 'N';
  let o = rect(x, y, w / 2, h, lc) + rect(x + w / 2, y, w / 2, h, rc) + box(x, y, w, h, { fill: 'none', sw: 1.3, rx: 2 });
  if (marks) o += T(x + w / 4, y + h / 2 + 5, left, { size: 14, fill: '#fff', halo: '' }) + T(x + 3 * w / 4, y + h / 2 + 5, rt, { size: 14, fill: '#fff', halo: '' });
  return o;
};
// 옆에서 본 솔레노이드: 왼쪽 끝 x, 가운데 높이 y, 길이 w, 지름 h
export const coil = (x, y, w, h, n = 7, { c = '#b96a2b', back = true, sw: s = 2.6 } = {}) => {
  let o = '';
  const step = w / n, ry = h / 2, rx = Math.min(8, step * 0.45);
  for (let i = 0; i < n; i++) {
    const cx = x + step * (i + 0.5);
    if (back) o += path(`M${r1(cx - step * 0.35)} ${r1(y - ry)}C${r1(cx - step * 0.35 - rx)} ${r1(y - ry)} ${r1(cx - step * 0.35 - rx)} ${r1(y + ry)} ${r1(cx - step * 0.35)} ${r1(y + ry)}`, { c: '#d9a878', w: s - 0.8 });
    o += path(`M${r1(cx - step * 0.35)} ${r1(y + ry)}C${r1(cx + rx + step * 0.35)} ${r1(y + ry)} ${r1(cx + rx + step * 0.35)} ${r1(y - ry)} ${r1(cx + step * 0.65)} ${r1(y - ry)}`, { c, w: s });
  }
  return o;
};
export const odot = (x, y, r = 10, c = WIRE) => circ(x, y, r, '#fff', `stroke="${c}" stroke-width="1.7"`) + circ(x, y, r * 0.28, c);
export const ocross = (x, y, r = 10, c = WIRE) => circ(x, y, r, '#fff', `stroke="${c}" stroke-width="1.7"`) + line(x - r * 0.6, y - r * 0.6, x + r * 0.6, y + r * 0.6, { c, w: 1.7 }) + line(x - r * 0.6, y + r * 0.6, x + r * 0.6, y - r * 0.6, { c, w: 1.7 });
// 나침반: ang(도)는 N극 방향. 0 = 오른쪽, 90 = 위
export const compass = (x, y, r = 16, ang = 90) => {
  const a = ang * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), px = -uy, py = ux;
  const tip = (k, col) => `<path d="M${r1(x + ux * r * 0.82 * k)} ${r1(y + uy * r * 0.82 * k)}L${r1(x + px * r * 0.2)} ${r1(y + py * r * 0.2)}L${r1(x - px * r * 0.2)} ${r1(y - py * r * 0.2)}z" fill="${col}"/>`;
  return circ(x, y, r, '#fffaf0', `stroke="${C.ink}" stroke-width="1.4"`) + tip(1, '#d9453b') + tip(-1, '#7d858f') + circ(x, y, 2, C.ink);
};
export const galvo = (x, y, { r = 18, needle = 90 } = {}) => {
  const a = needle * Math.PI / 180;
  return circ(x, y, r, '#fff', `stroke="${WIRE}" stroke-width="1.6"`) + line(x, y + r * 0.45, x + Math.cos(a) * r * 0.75, y + r * 0.45 - Math.sin(a) * r * 0.75, { c: RED, w: 1.8 }) + circ(x, y + r * 0.45, 2.4, C.ink) + T(x, y + r + 13, '검류계', { size: 11.5 });
};
// 그래프 위의 꺾은선
export const curve = (g, pts, o = {}) => poly(pts.map(([u, v]) => [g.X(u), g.Y(v)]), { c: RED, w: 2.6, ...o });
export const fn = (g, f, a, b, n = 60) => { const pts = []; for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; pts.push([g.X(u), g.Y(f(u))]); } return pts; };
