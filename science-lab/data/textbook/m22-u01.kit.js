// 중2-2 1단원 「식물과 에너지」 그림 공용 도구: 글자·선·화살표·3D 사진 놓기·그래프.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m22-u01.shots.js';
export { C, svg, SHOTS };
export const put = shots('m22-u01', SHOTS);
export const BLUE = '#1f63b0', RED = '#c0372b', GREEN = '#2f6b4a', GRID = '#d9cfb8', TINT = '#f7f2e7';
export const r1 = v => +v.toFixed(1);
export const T = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 12.5, w: 700, fill: C.ink, ...o });
export const TS = (x, y, t, o = {}) => T(x, y, t, { anchor: 'start', ...o });
export const TE = (x, y, t, o = {}) => T(x, y, t, { anchor: 'end', ...o });
export const halo = (x, y, t, o = {}) => `<g stroke="#fff" stroke-width="3.4" stroke-linejoin="round">${T(x, y, t, o)}</g>${T(x, y, t, o)}`;
export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (pts, { c = C.ink, w = 2.4, dash = '', fill = 'none' } = {}) => `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const box = (x, y, w, h, { fill = '#fff', c = C.ink, sw = 1.2, rx = 6 } = {}) => rect(x, y, w, h, fill, `rx="${rx}" stroke="${c}" stroke-width="${sw}"`);
export const dot = (x, y, r = 2.4, c = C.ink) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
export const tri = (x, y, ux, uy, len = 8, half = 4.2, c = C.ink) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
// 화살표: w가 굵을수록 촉도 크다
export const arrow = (x1, y1, x2, y2, { c = C.ink, w = 1.8, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n, len = 5 + w * 1.7, half = 2.4 + w * 1.05;
  return line(x1, y1, x2 - ux * len * 0.8, y2 - uy * len * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, len, half, c);
};
// 구부러진 화살표(가운데 점 cx, cy)
export const curve = (x1, y1, cx, cy, x2, y2, { c = C.ink, w = 1.8, dash = '' } = {}) => {
  const n = Math.hypot(x2 - cx, y2 - cy), ux = (x2 - cx) / n, uy = (y2 - cy) / n, len = 5 + w * 1.7, half = 2.4 + w * 1.05;
  return `<path d="M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(x2 - ux * len * 0.8)} ${r1(y2 - uy * len * 0.8)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` + tri(x2, y2, ux, uy, len, half, c);
};
// 지시선: (tx,ty) 이름표 쪽에서 (x,y) 물건 자리까지
export const lead = (x, y, tx, ty) => line(tx, ty, x, y, { c: '#fff', w: 3 }) + line(tx, ty, x, y, { w: 0.9 }) + dot(x, y, 2.2);
export const sun = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6c445" stroke="#b8860b" stroke-width="1"/>` + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return line(x + Math.cos(a) * (r + 2.5), y + Math.sin(a) * (r + 2.5), x + Math.cos(a) * (r + 6.5), y + Math.sin(a) * (r + 6.5), { c: '#b8860b', w: 1.5 }); }).join('');
// 3D 사진의 일부만 잘라 칸에 놓는다. f = [왼, 위, 오른, 아래] (0~1)
export const crop = (name, f, x, y, w, h) => { const s = SHOTS[name]; if (!s) throw new Error('3D 그림이 없어요: ' + name); const W = s.w * 100, H = s.h * 100; return `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" viewBox="${r1(f[0] * W)} ${r1(f[1] * H)} ${r1((f[2] - f[0]) * W)} ${r1((f[3] - f[1]) * H)}"><image href="https://docssam1.github.io/science-lab-assets/textbook/m22-u01/${name}.webp" width="${r1(W)}" height="${r1(H)}"/></svg>`; };
// 점들을 부드럽게 잇는다(단조 보간: 점 사이에서 값이 튀지 않고 극값이 점에 놓인다)
export function smooth(pts, n = 14) {
  const x = pts.map(p => p[0]), y = pts.map(p => p[1]), N = pts.length, d = x.slice(1).map((v, i) => (y[i + 1] - y[i]) / (v - x[i]));
  const m = x.map((_, i) => i === 0 ? d[0] : i === N - 1 ? d[N - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]));
  const out = [];
  for (let i = 0; i < N - 1; i++) { const h = x[i + 1] - x[i]; for (let k = 0; k <= n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([x[i] + h * t, (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * h * m[i + 1]]); } }
  return out;
}
// 그래프 틀. xt·yt는 눈금 값 목록. X, Y는 값 → 좌표
export function graph({ w, h, l = 36, r = 14, t = 26, b = 36, x0 = 0, x1, y0 = 0, y1, xt = [], yt = [], xname = '', yname = '', zero = true }) {
  const X = v => l + (v - x0) / (x1 - x0) * (w - l - r), Y = v => h - b - (v - y0) / (y1 - y0) * (h - t - b);
  const num = v => String(v).replace('-', '−');
  let g = '';
  for (const v of xt) g += line(X(v), Y(y0), X(v), Y(y1), { c: GRID, w: 0.9 }) + T(X(v), Y(y0) + 14, num(v), { size: 11.5, w: 600 });
  for (const v of yt) g += line(X(x0), Y(v), X(x1), Y(v), { c: GRID, w: 0.9 }) + TE(X(x0) - 5, Y(v) + 4, num(v), { size: 11.5, w: 600 });
  const base = Math.max(0, y0);
  g += line(X(x0), Y(base), X(x1) + 5, Y(base), { w: 1.4 }) + tri(X(x1) + 10, Y(base), 1, 0, 7, 3.4) + line(X(x0), Y(y0), X(x0), Y(y1) - 5, { w: 1.4 }) + tri(X(x0), Y(y1) - 10, 0, -1, 7, 3.4);
  if (zero && y0 <= 0 && !yt.includes(0)) g += TE(X(x0) - 5, Y(0) + 4, '0', { size: 11.5, w: 600 });
  g += TE(w - 3, h - 5, xname, { size: 12 }) + TS(4, 13, yname, { size: 12 });
  return { g, X, Y, curve: (pts, o = {}) => path(smooth(pts).map(([a, b]) => [X(a), Y(b)]), o), poly: (pts, o = {}) => path(pts.map(([a, b]) => [X(a), Y(b)]), o) };
}
