// 2-2 2단원 「동물과 에너지」 그림에 함께 쓰는 도구: 이름표, 지시선, 그래프 틀, 순환 모식도.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m22-u02.shots.js';
export { C, svg, txt };

const put = shots('m22-u02', SHOTS);
export const fit = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const r1 = v => +v.toFixed(1);
export const INK = C.ink, GRN = '#1f6b47', RED = '#b4322a', BLU = '#1f55a0', GRID = '#dbd2bd';
export const ART = '#c8322b', VEN = '#4b4f9e'; // 동맥혈, 정맥혈
export const shot = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const at1 = (name, x, y, k) => put(name, x, y, k);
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

// 굵은 화살표(머리 크기를 굵기에 맞춘다). pts는 꺾은선.
export const flow = (pts, { c = INK, w = 2.4, head = 9, dash = '' } = {}) => {
  const [a, b] = pts.slice(-2), n = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / n, uy = (b[1] - a[1]) / n;
  const q = [...pts.slice(0, -1), [b[0] - ux * head * 0.7, b[1] - uy * head * 0.7]];
  return path(q, { c, w, dash }) + tri(b[0], b[1], ux, uy, head, head * 0.55, c);
};
export const box = (x, y, w, h, fill = '#fff', { c = INK, r = 7, sw = 1.2, dash = '' } = {}) => rect(x, y, w, h, fill, `rx="${r}" stroke="${c}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}`);
// 상자 + 가운데 글(여러 줄이면 배열)
export const node = (x, y, w, h, lines, { fill = '#fff', size = 12, w8 = 700, color = INK, c = INK, sw = 1.2 } = {}) => {
  const L = [].concat(lines), lh = size + 3, y0 = y + h / 2 - (L.length - 1) * lh / 2 + size * 0.36;
  return box(x, y, w, h, fill, { c, sw }) + L.map((t, i) => txt(r1(x + w / 2), r1(y0 + i * lh), t, { size, w: w8, fill: color })).join('');
};
// 지시선 이름표: (x,y)에 글, p를 가리킨다. side 'l'이면 글의 오른쪽 끝이 x.
export const lab = (x, y, s, p, side = 'r', o = {}) => lead(side === 'l' ? x + 3 : side === 'r' ? x - 3 : x, side === 'm' ? (p[1] < y ? y - 13 : y + 5) : y - 4, p) + (side === 'l' ? TE(x, y, s, o) : side === 'r' ? TS(x, y, s, o) : T(x, y, s, o));
export const mark = (x, y, s, o = {}) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="10" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` + txt(r1(x), r1(y + 4.5), s, { size: 13, w: 800, ...o });
