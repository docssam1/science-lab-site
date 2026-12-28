// 물리학 1단원 「힘과 에너지」 그림 공용 도구: 글자·화살표·물체·그래프·3D 그림 놓기.
import { C, svg, shots } from '../../textbook/figures.js';
import { SHOTS } from './phy-u01.shots.js';

export { C, svg, SHOTS };
export const put = shots('phy-u01', SHOTS);
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };
export const imgH = (name, x, y, h) => { const s = SHOTS[name]; return put.fit(name, x, y, s.w / s.h * h, h); };
export const r1 = v => +(+v).toFixed(1);
export const RED = C.nd, BLUE = C.sd, GRN = '#23804f';

export const T = (x, y, s, { size = 12.5, w = 700, fill = C.ink, anchor = 'middle', halo = '#fff', hw = 3 } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}"${halo ? ` stroke="${halo}" stroke-width="${hw}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
export const TS = (x, y, s, o = {}) => T(x, y, s, { anchor: 'start', ...o });
export const TE = (x, y, s, o = {}) => T(x, y, s, { anchor: 'end', ...o });

export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.4, dash = '' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const poly = (pts, { c = C.ink, w = 2.4, dash = '', fill = 'none' } = {}) =>
  `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}${fill === 'none' ? '' : 'z'}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (d, { c = C.ink, w = 1.6, fill = 'none', dash = '' } = {}) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const box = (x, y, w, h, { fill = '#fff', c = C.ink, sw = 1.2, rx = 6 } = {}) => rect(x, y, w, h, fill, `rx="${rx}" stroke="${c}" stroke-width="${sw}"`);
export const circ = (x, y, r, fill = 'none', o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" ${o}/>`;
export const dot = (x, y, r = 2.6, c = C.ink) => circ(x, y, r, c);
const tri = (x, y, ux, uy, len, half, c) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
export const A = (x1, y1, x2, y2, { c = C.ink, w = 2, dash = '', head = 9 } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / n, uy = (y2 - y1) / n, h = Math.min(head, n * 0.7);
  return line(x1, y1, x2 - ux * h * 0.8, y2 - uy * h * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, h, h * 0.52, c);
};
export const Q = (x1, y1, cx, cy, x2, y2, { c = C.ink, w = 2, head = 9, dash = '' } = {}) => {
  const ux = x2 - cx, uy = y2 - cy, n = Math.hypot(ux, uy), ex = x2 - ux / n * head * 0.7, ey = y2 - uy / n * head * 0.7;
  return path(`M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(ex)} ${r1(ey)}`, { c, w, dash }) + tri(x2, y2, ux / n, uy / n, head, head * 0.52, c);
};
// 힘 화살표: 작용점 (x,y)에서 (dx,dy)만큼. 이름표는 화살표 끝 너머(또는 lx, ly)
export const F = (x, y, dx, dy, label = '', { c = RED, w = 2.6, size = 12.5, lx, ly, anchor } = {}) => {
  const n = Math.hypot(dx, dy) || 1, ex = x + dx, ey = y + dy;
  let o = A(x, y, ex, ey, { c, w }) + circ(x, y, 2.6, c);
  if (label) {
    const horiz = Math.abs(dx) > Math.abs(dy);
    const tx = lx ?? (horiz ? ex + (dx > 0 ? 5 : -5) : ex + 8), ty = ly ?? (horiz ? ey + size * 0.36 : ey + (dy > 0 ? 2 : 6));
    o += T(tx, ty, label, { size, fill: c, anchor: anchor ?? (horiz ? (dx > 0 ? 'start' : 'end') : 'start') });
  }
  return o;
};
// 치수선: 두 끝에 눈금, 가운데 글
export const dim = (x1, y1, x2, y2, label, { c = C.soft, size = 12, off = 0, below = false } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), px = -(y2 - y1) / n * 5, py = (x2 - x1) / n * 5;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, vert = Math.abs(y2 - y1) > Math.abs(x2 - x1);
  return line(x1, y1, x2, y2, { c, w: 1 }) + line(x1 - px, y1 - py, x1 + px, y1 + py, { c, w: 1 }) + line(x2 - px, y2 - py, x2 + px, y2 + py, { c, w: 1 })
    + (vert ? T(mx + (off || 6), my + size * 0.36, label, { size, fill: C.ink, anchor: (off || 6) > 0 ? 'start' : 'end' }) : T(mx, my + (below ? size + 2 : -4) + off, label, { size, fill: C.ink }));
};
export const ground = (x1, x2, y, { c = C.ink } = {}) => {
  let o = line(x1, y, x2, y, { c, w: 1.6 });
  for (let x = x1 + 4; x < x2 - 2; x += 10) o += line(x, y + 7, x + 6, y + 1, { c: C.line, w: 1 });
  return o;
};
export const ceil = (x1, x2, y) => {
  let o = line(x1, y, x2, y, { w: 2 });
  for (let x = x1 + 2; x < x2 - 6; x += 10) o += line(x, y - 1, x + 6, y - 7, { c: C.soft, w: 1 });
  return o;
};
export const wall = (x, y1, y2, side = -1) => {
  let o = line(x, y1, x, y2, { w: 2 });
  for (let y = y1 + 3; y < y2 - 2; y += 10) o += line(x, y + 6, x + side * 7, y, { c: C.soft, w: 1 });
  return o;
};
export const str = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: '#5a4a38', w: 1.8 });
export const block = (cx, by, w, h, { fill = '#E9C58F', label = '', size = 12.5, c = C.ink, tc = C.ink, rx = 3 } = {}) =>
  box(cx - w / 2, by - h, w, h, { fill, c, sw: 1.4, rx }) + (label ? T(cx, by - h / 2 + size * 0.36, label, { size, halo: '', fill: tc }) : '');
export const ball = (cx, cy, r, { fill = '#E5705F', label = '', size = 12, tc = '#fff' } = {}) =>
  circ(cx, cy, r, fill, `stroke="${C.ink}" stroke-width="1.3"`) + circ(cx - r * 0.35, cy - r * 0.35, r * 0.28, '#fff', 'opacity=".45"') + (label ? T(cx, cy + size * 0.36, label, { size, fill: tc, halo: '' }) : '');
export const support = (x, y, h = 26, fill = '#3E7C5C') => poly([[x, y], [x + h * 0.55, y + h], [x - h * 0.55, y + h]], { fill, w: 1.3 });
export const pulley = (x, y, r = 11) => circ(x, y, r, '#D5DBE4', `stroke="${C.ink}" stroke-width="1.5"`) + circ(x, y, r - 4, '#fff', `stroke="${C.steelD}" stroke-width="1"`) + circ(x, y, 2.4, C.ink);
// 옆에서 본 수레: 가운데 cx, 바닥 by
export const cart = (cx, by, w = 70, { fill = '#4E9A77', label = '', size = 12.5 } = {}) =>
  box(cx - w / 2, by - 33, w, 24, { fill, rx: 5 }) + rect(cx - w / 2 + 4, by - 38, w - 8, 5, C.steel, `rx="2" stroke="${C.ink}" stroke-width="1"`)
  + [-1, 1].map(s => circ(cx + s * w * 0.3, by - 8, 8, '#3b4046') + circ(cx + s * w * 0.3, by - 8, 3, '#d5dade')).join('')
  + (label ? T(cx, by - 17, label, { size, fill: '#fff', halo: '' }) : '');
// 간단한 사람(발밑 (x,y), 키 h)
export const person = (x, y, h = 56, color = '#3D6FA5') => {
  const k = h / 56, p = (a, b) => [x + a * k, y - b * k];
  return line(...p(-5, 0), ...p(-2, 20), { c: '#3c465c', w: 6 * k }) + line(...p(5, 0), ...p(2, 20), { c: '#3c465c', w: 6 * k })
    + line(...p(0, 20), ...p(0, 38), { c: color, w: 12 * k }) + line(...p(-9, 22), ...p(-3, 36), { c: color, w: 4.5 * k }) + line(...p(9, 22), ...p(3, 36), { c: color, w: 4.5 * k })
    + circ(...p(0, 49), 8.5 * k, C.skin, `stroke="${C.ink}" stroke-width="1"`) + path(`M${r1(x - 8.5 * k)} ${r1(y - 50 * k)}a${r1(8.5 * k)} ${r1(8.5 * k)} 0 0 1 ${r1(17 * k)} 0q${r1(-8 * k)} ${r1(-5 * k)} ${r1(-17 * k)} 0z`, { fill: '#3a2b22', c: '#3a2b22', w: 1 });
};
export const spring = (x1, x2, y, n = 8, amp = 7, c = C.steelD) => {
  const pts = [[x1, y]];
  for (let i = 0; i < n; i++) pts.push([x1 + (x2 - x1) * (i + 0.25) / n, y - amp], [x1 + (x2 - x1) * (i + 0.75) / n, y + amp]);
  pts.push([x2, y]);
  return poly(pts, { c, w: 1.8 });
};
export const tag = (x, y, t, { r = 10.5, size = 12.5, c = C.ink, fill = '#fff' } = {}) =>
  circ(x, y, r, fill, `stroke="${c}" stroke-width="1.4"`) + T(x, y + size * 0.36, t, { size, fill: c, halo: '' });
export const pill = (x, y, t, { size = 12.5, w, fill = '#fff', c = C.ink, tc = C.ink, weight = 700 } = {}) => {
  const n = [...String(t).replace(/<[^>]*>/g, '')].reduce((s, ch) => s + (/[ -~]/.test(ch) ? 0.56 : 1), 0);
  const bw = w ?? n * size + 14, h = size + 9;
  return box(x - bw / 2, y - h / 2, bw, h, { fill, c, sw: 1.1, rx: h / 2 }) + T(x, y + size * 0.36, t, { size, fill: tc, w: weight, halo: '' });
};
// 그래프 틀: (x0,y0) 원점, 폭 w, 높이 h
export function graph({ x0, y0, w, h, xm, ym, xlo = 0, ylo = 0, xticks = [], yticks = [], xname = '', yname = '', size = 12, grid = true, xfmt = v => v, yfmt = v => v }) {
  const X = v => x0 + (v - xlo) / (xm - xlo) * w, Y = v => y0 - (v - ylo) / (ym - ylo) * h;
  let o = '';
  if (grid) { for (const v of xticks) o += line(X(v), Y(ylo), X(v), y0 - h, { c: '#e0d8c6', w: 0.9 }); for (const v of yticks) o += line(x0, Y(v), x0 + w, Y(v), { c: '#e0d8c6', w: 0.9 }); }
  const ax = ylo < 0 ? Y(0) : y0;
  for (const v of xticks) { if (v === 0 && ylo < 0) continue; o += line(X(v), ax, X(v), ax + 4, { w: 1.1 }) + T(X(v), ax + 5 + size * 0.85, xfmt(v), { size, w: 600 }); }
  for (const v of yticks) o += line(x0 - 4, Y(v), x0, Y(v), { w: 1.1 }) + TE(x0 - 7, Y(v) + size * 0.36, yfmt(v), { size, w: 600 });
  o += A(x0, ax, x0 + w + 16, ax, { w: 1.4, head: 8 }) + A(x0, y0, x0, y0 - h - 16, { w: 1.4, head: 8 });
  if (xname) o += TE(x0 + w + 16, ax + 8 + size * 2, xname, { size });
  if (yname) o += TS(x0 - 14, Math.max(size + 1, y0 - h - 22), yname, { size });
  return { g: o, X, Y };
}

// 좁은 단(문제·탐구)에 들어가는 그림은 그림 폭에 맞춰 글자를 키워, 지면에서 글자 크기가 같게 보이게 한다.
export const fitQ = (f, base = 380) => o => {
  const s = f(o), w = +(s.match(/viewBox="0 0 ([\d.]+)/) || [0, base])[1], k = Math.max(1, w / base);
  return s.replace(/font-size="([\d.]+)"/g, (m, v) => `font-size="${r1(Math.max(+v, 12.2) * k)}"`); // 작은 글자는 12.2까지 올린다
};
