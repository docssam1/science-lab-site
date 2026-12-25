// 2-1 1단원 그림에 함께 쓰는 도구: 이름표, 지시선, 그래프 틀, 입자 모형.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m21-u01.shots.js';
export { C, svg, txt };

const put = shots('m21-u01', SHOTS);
export const fit = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const r1 = v => +v.toFixed(1);
export const INK = C.ink, GRN = '#1f6b47', RED = '#b4322a', BLU = '#1f55a0', GRID = '#dbd2bd';
export const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 11.5, w: 700, ...o })}</g>`;
export const TS = (x, y, s, o = {}) => T(x, y, s, { anchor: 'start', ...o });
export const TE = (x, y, s, o = {}) => T(x, y, s, { anchor: 'end', ...o });
export const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (pts, { c = INK, w = 2.4, dash = '' } = {}) => `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const curve = (pts, o = {}) => {
  let d = `M${pts[0].map(r1).join(' ')}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2.map(r1).join(' ')}`;
  }
  return `<path d="${d}" stroke="${o.c || INK}" stroke-width="${o.w || 2.4}" fill="none"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
};
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const dot = (x, y, r = 2.4, c = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
export const tri = (x, y, ux, uy, len, half, c) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
export const arrow = (x1, y1, x2, y2, { c = INK, w = 1.6 } = {}) => { const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n; return line(x1, y1, x2 - ux * 5, y2 - uy * 5, { c, w }) + tri(x2, y2, ux, uy, 7, 3.6, c); };
// 지시선: 이름표 쪽(x1,y1)에서 물건의 자리(p)까지
export const lead = (x1, y1, p) => line(x1, y1, p[0], p[1], { w: 0.9 }) + dot(p[0], p[1], 2);

// 그래프 틀. 눈금 숫자는 xl·yl의 배수에만 적는다. xv·yv가 있으면 그 값만 적는다.
export const graph = ({ x = 0, y = 0, w, h, l = 36, r = 12, t = 24, b = 32, x0 = 0, xm, y0 = 0, ym, xs, ys, xl = xs, yl = ys, xname, yname, nums = true, grid = true, yv = null, xv = null }) => {
  const X = v => x + l + (v - x0) / (xm - x0) * (w - l - r), Y = v => y + h - b - (v - y0) / (ym - y0) * (h - t - b);
  let o = '';
  if (grid) {
    for (let v = x0; v <= xm + 1e-9; v += xs) o += line(X(v), Y(y0), X(v), Y(ym), { c: GRID, w: 0.8 });
    for (let v = y0; v <= ym + 1e-9; v += ys) o += line(X(x0), Y(v), X(xm), Y(v), { c: GRID, w: 0.8 });
  }
  if (nums) {
    const num = v => String(v).replace('-', '−');
    const xs_ = xv || Array.from({ length: Math.floor((xm - x0) / xl) }, (_, i) => x0 + (i + 1) * xl);
    for (const v of xs_) o += txt(r1(X(v)), r1(Y(y0) + 14), v, { size: 12, w: 600 });
    const ys_ = yv || Array.from({ length: Math.floor((ym - y0) / yl) }, (_, i) => y0 + (i + 1) * yl);
    for (const v of ys_) o += txt(r1(X(x0) - 5), r1(Y(v) + 4), num(v), { size: 12, w: 600, anchor: 'end' });
    o += txt(r1(X(x0) - 5), r1(Y(y0) + 13), x0 === 0 && y0 === 0 ? '0' : num(y0), { size: 12, w: 600, anchor: 'end' });
  }
  o += arrow(X(x0), Y(y0), X(xm) + 9, Y(y0), { w: 1.3 }) + arrow(X(x0), Y(y0), X(x0), Y(ym) - 9, { w: 1.3 });
  o += txt(r1(x + w - 2), r1(y + h - 4), xname, { size: 12.5, w: 700, anchor: 'end' }) + txt(r1(x + 2), r1(y + 11), yname, { size: 11.5, w: 700, anchor: 'start' });
  return { g: o, X, Y, pts: a => a.map(([u, v]) => [X(u), Y(v)]) };
};

// 입자 모형. 종류 A는 흰 속에 테두리, B는 짙게 채움, C는 빗금 대신 가운데 점.
export const ball = (x, y, k, r = 6.4) => k === 'A' ? `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="#cfe4f6" stroke="#1f4f86" stroke-width="1.4"/>`
  : k === 'B' ? `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="#8a3b22" stroke="#3a1a10" stroke-width="1.4"/>`
    : `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="#f4c64a" stroke="#6b4d00" stroke-width="1.4"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r * 0.32}" fill="#4a3500"/>`;
// 16개 입자를 네 줄로 조금 흐트러지게 놓는다(액체). kinds는 왼쪽 위부터 16글자.
export const box16 = (x, y, w, h, kinds, r = 6.4) => {
  const J = [[0, 0], [2, 1], [-1, -1], [1, 1], [-1, 1], [1, -1], [0, 2], [-2, 0], [1, 0], [-1, 1], [1, -1], [0, 1], [-1, -1], [2, 0], [-1, 1], [0, -1]];
  let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`;
  for (let i = 0; i < 16; i++) { const cx = x + (i % 4 + 0.5) * (w / 4) + J[i][0] * 1.4, cy = y + (Math.floor(i / 4) + 0.5) * (h / 4) + J[i][1] * 1.4; o += ball(cx, cy, kinds[i], r); }
  return o;
};
