// 2-2 3단원 「전기와 자기」 그림 공용 도구: 3D 사진 놓기, 회로도 기호, 전하·자석·계기판·그래프.
// 화면 방향: 전류·힘 화살표는 (오른쪽, 위, 앞=⊙)을 (+x, +y, +z)로 읽는다. 자석 밖 자기장은 N→S.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m22-u03.shots.js';
export { C, svg, SHOTS };
export const put = shots('m22-u03', SHOTS);
export const r1 = v => +v.toFixed(1);
export const INK = C.ink, RED = '#c8281c', BLUE = '#1f5fa8', GRN = '#2f6b4a', GRID = '#d9cfb8', CUR = '#c8281c', ELE = '#1f5fa8', FLD = '#2f6b4a', FRC = '#7a3fa0';
export const T = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 14, w: 700, fill: INK, ...o });
export const TS = (x, y, t, o = {}) => T(x, y, t, { anchor: 'start', ...o });
export const TE = (x, y, t, o = {}) => T(x, y, t, { anchor: 'end', ...o });
export const halo = (x, y, t, o = {}) => `<g stroke="#fff" stroke-width="3.6" stroke-linejoin="round">${T(x, y, t, { ...o, fill: '#fff' })}</g>${T(x, y, t, o)}`;
export const line = (x1, y1, x2, y2, { c = INK, w = 1.4, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (pts, { c = INK, w = 1.8, dash = '', fill = 'none' } = {}) => `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const curve = (d, { c = INK, w = 1.8, dash = '' } = {}) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const box = (x, y, w, h, { fill = '#fff', c = INK, sw = 1.3, rx = 4 } = {}) => rect(x, y, w, h, fill, `rx="${rx}" stroke="${c}" stroke-width="${sw}"`);
export const dot = (x, y, r = 3, c = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
export const circle = (x, y, r, { fill = '#fff', c = INK, sw = 1.4, dash = '' } = {}) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const head = (x, y, ux, uy, len = 8, half = 4.2, c = INK) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
export const arrow = (x1, y1, x2, y2, { c = INK, w = 2, dash = '', both = false, hl = 8 } = {}) => { const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n; return line(x1 + (both ? ux * 5 : 0), y1 + (both ? uy * 5 : 0), x2 - ux * 5, y2 - uy * 5, { c, w, dash }) + head(x2, y2, ux, uy, hl, hl * 0.52, c) + (both ? head(x1, y1, -ux, -uy, hl, hl * 0.52, c) : ''); };
// 선 위에 얹는 진행 화살촉
export const chev = (x, y, ux, uy, c = CUR, s = 10) => head(x + ux * s / 2, y + uy * s / 2, ux, uy, s, s * 0.55, c);
export const P = (cx, cy, r, d) => [cx + r * Math.cos(d * Math.PI / 180), cy - r * Math.sin(d * Math.PI / 180)];
// 원호 화살표: a1에서 a2로 (도, 반시계 +)
export const arcArrow = (cx, cy, r, a1, a2, { c = INK, w = 2 } = {}) => { const s = P(cx, cy, r, a1), e = P(cx, cy, r, a2), ccw = a2 > a1; const t = a2 * Math.PI / 180, u = ccw ? [-Math.sin(t), -Math.cos(t)] : [Math.sin(t), Math.cos(t)]; return curve(`M${s.map(r1).join(' ')}A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${ccw ? 0 : 1} ${e.map(r1).join(' ')}`, { c, w }) + head(e[0] + u[0] * 4, e[1] + u[1] * 4, u[0], u[1], 8, 4.4, c); };
// 지시선과 글자
export const lead = (x1, y1, x2, y2, t, o = {}) => line(x1, y1, x2, y2, { w: 0.9, c: C.soft }) + dot(x2, y2, 2) + (o.anchor === 'end' ? TE(x1 - 2, y1 + 4.5, t, o) : o.anchor === 'start' ? TS(x1 + 2, y1 + 4.5, t, o) : T(x1, y1 + (y2 > y1 ? -4 : 13), t, o));

// ── 전하
export const charge = (x, y, s, r = 7) => { const c = s > 0 ? RED : BLUE; return circle(x, y, r, { fill: '#fff', c, sw: 1.6 }) + line(x - r * 0.55, y, x + r * 0.55, y, { c, w: 1.9 }) + (s > 0 ? line(x, y - r * 0.55, x, y + r * 0.55, { c, w: 1.9 }) : ''); };
export const charges = (list, r = 7) => list.map(([x, y, s]) => charge(x, y, s, r)).join('');
export const electron = (x, y, r = 6.5) => circle(x, y, r, { fill: BLUE, c: '#fff', sw: 1 }) + line(x - r * 0.55, y, x + r * 0.55, y, { c: '#fff', w: 1.8 });
// ⊙(나오는 전류) ⊗(들어가는 전류)
export const wireSec = (x, y, out, r = 10) => circle(x, y, r, { fill: '#f4c79a', c: INK, sw: 1.8 }) + (out ? dot(x, y, r * 0.3) : line(x - r * 0.62, y - r * 0.62, x + r * 0.62, y + r * 0.62, { w: 2 }) + line(x - r * 0.62, y + r * 0.62, x + r * 0.62, y - r * 0.62, { w: 2 }));
// 자석 덩어리(N 빨강, S 파랑)
export const pole = (x, y, w, h, n) => rect(x, y, w, h, n === 'N' ? '#d9423a' : '#2a6fc0', `rx="3"`) + T(x + w / 2, y + h / 2 + 6, n, { size: 16, w: 800, fill: '#fff' });
// 나침반: deg = N극 바늘 방향(0 위, 시계 방향)
export const compass = (x, y, r, deg) => { const u = [Math.sin(deg * Math.PI / 180), -Math.cos(deg * Math.PI / 180)], v = [-u[1], u[0]], a = r * 0.82, b = r * 0.24; const tri = (s, fill) => `<path d="M${r1(x + u[0] * a * s)} ${r1(y + u[1] * a * s)}L${r1(x + v[0] * b)} ${r1(y + v[1] * b)}L${r1(x - v[0] * b)} ${r1(y - v[1] * b)}z" fill="${fill}"/>`; return circle(x, y, r, { fill: '#fffdf6', sw: 1.6 }) + tri(1, '#d9423a') + tri(-1, '#2a6fc0') + dot(x, y, 2, '#c9a14a'); };

// ── 회로도 기호(모든 문항 공통). 도선을 먼저 긋고 그 위에 얹는다. v=true면 세로 도선 위
const patch = (x, y, w, h, v) => rect(x - (v ? h : w) / 2, y - (v ? w : h) / 2, v ? h : w, v ? w : h, '#fff');
const rot = (x, y, v, g) => v ? `<g transform="rotate(90 ${r1(x)} ${r1(y)})">${g}</g>` : g;
export const wire = (pts, o = {}) => path(pts, { w: 1.8, ...o });
// 전지: plus = +1이면 긴 선(+)이 오른쪽(세로면 아래쪽)
export const cell = (x, y, plus = 1, v = false) => patch(x, y, 11, 30, v) + rot(x, y, v, line(x + 4.5 * plus, y - 13, x + 4.5 * plus, y + 13, { w: 1.8 }) + rect(x - 4.5 * plus - 2.2, y - 7, 4.4, 14, INK));
export const lampSym = (x, y, r = 12) => circle(x, y, r, { sw: 1.8 }) + line(x - r * 0.68, y - r * 0.68, x + r * 0.68, y + r * 0.68, { w: 1.6 }) + line(x - r * 0.68, y + r * 0.68, x + r * 0.68, y - r * 0.68, { w: 1.6 });
export const res = (x, y, v = false, w = 38) => patch(x, y, w, 15, v) + rot(x, y, v, box(x - w / 2, y - 7, w, 14, { rx: 1, sw: 1.8 }));
export const sw = (x, y, closed = false, v = false) => patch(x, y, 28, 20, v) + rot(x, y, v, dot(x - 13, y, 3) + dot(x + 13, y, 3) + (closed ? line(x - 13, y, x + 13, y, { w: 2 }) : line(x - 13, y, x + 9, y - 12, { w: 2 })));
export const meter = (x, y, l, r = 12) => circle(x, y, r, { sw: 1.8 }) + T(x, y + 5.5, l, { size: 15.5, w: 800 });

// ── 계기판: 3D 판(눈금판) 위에 눈금과 바늘. frac = 바늘 자리(0~1), labels = 눈금 숫자 목록
export const meterDial = (name, x, y, w, h, { frac, labels, minor = 50, unit, size = 12 }) => {
  const s = SHOTS[name], f = [0.04, 0.05, 0.775, 0.65], W = s.w * 100, H = s.h * 100, bw = (f[2] - f[0]) * W, bh = (f[3] - f[1]) * H, k = Math.min(w / bw, h / bh), x0 = x + (w - bw * k) / 2, y0 = y + (h - bh * k) / 2;
  const at = a => [x0 + (s.at[a][0] - f[0]) * W * k, y0 + (s.at[a][1] - f[1]) * H * k];
  const pv = at('pivot'), z = at('zero'), fl = at('full'), R = Math.hypot(z[0] - pv[0], z[1] - pv[1]), a0 = Math.atan2(pv[1] - z[1], z[0] - pv[0]) * 180 / Math.PI, a1 = Math.atan2(pv[1] - fl[1], fl[0] - pv[0]) * 180 / Math.PI;
  const deg = t => a0 + (a1 - a0) * t;
  let o = `<svg x="${r1(x0)}" y="${r1(y0)}" width="${r1(bw * k)}" height="${r1(bh * k)}" viewBox="${r1(f[0] * W)} ${r1(f[1] * H)} ${r1(bw)} ${r1(bh)}"><image href="https://docssam1.github.io/science-lab-assets/textbook/m22-u03/${name}.webp" width="${r1(W)}" height="${r1(H)}"/></svg>`;
  const major = labels.length - 1, per = minor / major;
  for (let i = 0; i <= minor; i++) { const big = i % per === 0, mid = !big && i % (per / 2) === 0; const [p, q] = [P(pv[0], pv[1], R * 0.9, deg(i / minor)), P(pv[0], pv[1], R * (big ? 1.07 : mid ? 1.03 : 1), deg(i / minor))]; o += line(...p, ...q, { w: big ? 1.3 : 0.6 }); }
  labels.forEach((l, i) => { const p = P(pv[0], pv[1], R * 1.21, deg(i / major)); o += T(p[0], p[1] + size * 0.35, l, { size, w: 700 }); });
  o += T(pv[0], pv[1] - R * 0.48, unit, { size: 17, w: 800 });
  const tip = P(pv[0], pv[1], R * 1.0, deg(frac));
  return o + line(pv[0], pv[1], tip[0], tip[1], { c: RED, w: 1.7 }) + dot(pv[0], pv[1], 3.2);
};

// ── 비례 그래프. xs·ys 눈금 간격, lines = [{to:[x,y], name, c, dash, pts}]
export const graph = ({ x = 0, y = 0, w, h, l = 40, r = 30, t = 24, b = 36, xm, ym, xs, ys, xname, yname, xl = xs, yl = ys, size = 14.5 }) => {
  const num = v => String(+v.toFixed(3));
  const X = v => x + l + v / xm * (w - l - r), Y = v => y + h - b - v / ym * (h - t - b);
  let o = '';
  for (let i = 0; i <= Math.round(xm / xs); i++) { const v = i * xs; o += line(X(v), Y(0), X(v), Y(ym), { c: GRID, w: 0.9 }); if (i && Math.abs(v / xl - Math.round(v / xl)) < 1e-6) o += T(X(v), Y(0) + 15, num(v), { size, w: 600 }); }
  for (let i = 0; i <= Math.round(ym / ys); i++) { const v = i * ys; o += line(X(0), Y(v), X(xm), Y(v), { c: GRID, w: 0.9 }); if (i && Math.abs(v / yl - Math.round(v / yl)) < 1e-6) o += TE(X(0) - 5, Y(v) + 4.5, num(v), { size, w: 600 }); }
  o += TE(X(0) - 5, Y(0) + 13, '0', { size, w: 600 }) + arrow(X(0), Y(0), X(xm) + 10, Y(0), { w: 1.4, hl: 7 }) + arrow(X(0), Y(0), X(0), Y(ym) - 10, { w: 1.4, hl: 7 });
  o += TE(x + w - 2, y + h - 3, xname, { size }) + TS(x + 2, y + 13, yname, { size });
  return { g: o, X, Y };
};

// ── 3D 사진을 칸에 맞춰 놓고 그 위에 그린다
export const fit = (vw, vh, name, deco, { x = 0, y = 0, w = vw, h = vh } = {}) => { const s = put.fit(name, x, y, w, h); return svg(vw, vh, s.g + (deco ? deco(s) : '')); };
export const pic = (name, x, y, w, h) => put.fit(name, x, y, w, h);
// 사진 여러 장을 나란히: cells = [[name, x, y, w, h, deco]]
export const panel = (x, y, w, h, no) => box(x, y, w, h, { fill: 'none', c: '#b9ae97', sw: 1, rx: 6 }) + (no ? T(x + 13, y + 18, no, { size: 15, w: 800, anchor: 'middle' }) : '');
export const tagBox = (x, y, t, o = {}) => { const size = o.size || 13, w = [...t].reduce((a, c) => a + (c.charCodeAt(0) > 127 ? size : size * 0.6), 0) + 12; return box(x - w / 2, y - size * 0.85, w, size * 1.6, { rx: 4, c: o.c || INK, sw: 1 }) + T(x, y + size * 0.35, t, { size, ...o }); };
