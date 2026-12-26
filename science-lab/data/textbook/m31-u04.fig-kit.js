// 중3-1 4단원 그림에서 같이 쓰는 도구: 글자·화살표·치수선·그래프 틀.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m31-u04.shots.js';

export { C, svg, txt };
export const put = shots('m31-u04', SHOTS);
export const INK = C.ink, SOFT = C.soft, BLUE = '#1f56ad', RED = '#c92f27', GRID = '#dcd5c6';
export const r1 = v => +(+v).toFixed(1);
export const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="${o.halo ?? 3.4}" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 14, w: 700, ...o })}</g>`;
export const P = (pts, close = false) => 'M' + pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L') + (close ? 'Z' : '');
export const path = (d, { stroke = INK, width = 1.5, fill = 'none', dash = '' } = {}) => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const line = (x1, y1, x2, y2, o) => path(P([[x1, y1], [x2, y2]]), o);
export const rect = (x, y, w, h, fill = 'none', stroke = 'none', width = 1.2, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
export const dot = (x, y, r = 3.4, fill = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="1"/>`;
export const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { stroke: '#4a4336', width: 1.1 }) + dot(x2, y2, 2.4, '#4a4336');
export const head = (x, y, ang, len, color) => {
  const c = Math.cos(ang), s = Math.sin(ang), bx = x - len * c, by = y - len * s, h = len * 0.52;
  return `<path d="${P([[x, y], [bx - h * s, by + h * c], [bx + h * s, by - h * c]], true)}" fill="${color}" stroke="#fff" stroke-width=".8"/>`;
};
export const arrow = (x1, y1, x2, y2, { color = INK, width = 2.6, h = 10, dash = '' } = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return line(x1, y1, x2 - (h - 2) * Math.cos(a), y2 - (h - 2) * Math.sin(a), { stroke: color, width, dash }) + head(x2, y2, a, h, color);
};
// 치수선: 세로(dimV)·가로(dimH). 글자는 가운데 옆에 적는다.
export const dimV = (x, y1, y2, s, { side = 1, size = 14, color = INK } = {}) => line(x, y1, x, y2, { width: 1.2, stroke: color }) + line(x - 5, y1, x + 5, y1, { width: 1.2, stroke: color }) + line(x - 5, y2, x + 5, y2, { width: 1.2, stroke: color })
  + (s ? T(x + side * 7, (y1 + y2) / 2 + size * 0.35, s, { size, anchor: side > 0 ? 'start' : 'end', fill: color }) : '');
export const dimH = (y, x1, x2, s, { below = 1, size = 14 } = {}) => line(x1, y, x2, y, { width: 1.2 }) + line(x1, y - 5, x1, y + 5, { width: 1.2 }) + line(x2, y - 5, x2, y + 5, { width: 1.2 })
  + (s ? T((x1 + x2) / 2, y + (below ? size + 4 : -7), s, { size }) : '');
// 3D 그림을 네모 칸에 꽉 차게
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);

// 그래프 틀. xs·ys는 눈금 간격, xl·yl은 숫자를 적는 간격, xv·yv를 주면 그 값만 적는다.
export const chart = ({ W, H, x0 = 0, y0 = 0, xm, ym, xs, ys, xl = xs, yl = ys, xv, yv, xname, yname, l = 40, r = 16, t = 30, b = 40, size = 13, grid = true }) => {
  const X = v => r1(x0 + l + v / xm * (W - l - r)), Y = v => r1(y0 + H - b - v / ym * (H - t - b));
  const seq = (m, s) => Array.from({ length: Math.floor(m / s + 1e-9) + 1 }, (_, i) => +(i * s).toFixed(4));
  let g = '';
  if (grid) { for (const v of seq(xm, xs)) g += line(X(v), Y(0), X(v), Y(ym), { stroke: GRID, width: 0.9 }); for (const v of seq(ym, ys)) g += line(X(0), Y(v), X(xm), Y(v), { stroke: GRID, width: 0.9 }); }
  const xt = xv ?? (xl ? seq(xm, xl).slice(1) : []), yt = yv ?? (yl ? seq(ym, yl).slice(1) : []);
  for (const v of xt) g += line(X(v), Y(0), X(v), Y(0) + 4, { width: 1.2 }) + txt(X(v), Y(0) + size + 5, v, { size, w: 600 });
  for (const v of yt) g += line(X(0) - 4, Y(v), X(0), Y(v), { width: 1.2 }) + txt(X(0) - 7, Y(v) + size * 0.35, v, { size, w: 600, anchor: 'end' });
  g += arrow(X(0), Y(0), X(xm) + 10, Y(0), { width: 1.7, h: 8 }) + arrow(X(0), Y(0), X(0), Y(ym) - 10, { width: 1.7, h: 8 });
  g += txt(X(0) - 7, Y(0) + size + 3, '0', { size, w: 600, anchor: 'end' });
  g += txt(x0 + W - 3, y0 + H - 5, xname, { size, w: 700, anchor: 'end' }) + txt(x0 + 3, y0 + size + 1, yname, { size, w: 700, anchor: 'start' });
  return { g, X, Y };
};
export const series = (G, pts, { color = INK, width = 2.8, dash = '', marks = false } = {}) => path(P(pts.map(([a, b]) => [G.X(a), G.Y(b)])), { stroke: color, width, dash })
  + (marks ? pts.map(([a, b]) => dot(G.X(a), G.Y(b), 3.8, color)).join('') : '');
export const curve = (G, f, a, b, o = {}) => series(G, Array.from({ length: 41 }, (_, i) => { const x = a + (b - a) * i / 40; return [x, f(x)]; }), o);
