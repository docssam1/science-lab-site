// 2-1 3단원 그림 공용 도구: 광선·각·파동 그래프·3D 사진 놓기. 각은 오른쪽 0°, 위 90°(화면 위쪽)로 잰다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m21-u03.shots.js';
export { C, svg, SHOTS };
export const put = shots('m21-u03', SHOTS);
export const r1 = v => +v.toFixed(1);
export const RAY = '#c8281c', GRN = '#2f6b4a', GRID = '#d9cfb8', WATER = '#d6ecf7', GLASS = '#dcebf0';
export const T = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 12, w: 700, fill: C.ink, ...o });
export const TS = (x, y, t, o = {}) => T(x, y, t, { anchor: 'start', ...o });
export const TE = (x, y, t, o = {}) => T(x, y, t, { anchor: 'end', ...o });
// 흰 테를 두른 글자(사진 위)
export const halo = (x, y, t, o = {}) => `<g stroke="#fff" stroke-width="3.2" stroke-linejoin="round">${T(x, y, t, o)}</g>${T(x, y, t, o)}`;
export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (pts, { c = C.ink, w = 2, dash = '', fill = 'none' } = {}) => `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const dot = (x, y, r = 2.6, c = C.ink) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
export const head = (x, y, ux, uy, len = 7.5, half = 3.8, c = C.ink) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
// 광선: 마디마다 가운데에 진행 화살촉. at은 화살촉 자리(0~1), null이면 화살촉 없음
export const ray = (pts, { c = RAY, w = 2.2, at = 0.55, dash = '' } = {}) => {
  let o = path(pts, { c, w, dash });
  if (at !== null) for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], n = Math.hypot(b[0] - a[0], b[1] - a[1]); if (n < 14) continue; const ux = (b[0] - a[0]) / n, uy = (b[1] - a[1]) / n; o += head(a[0] + ux * (n * at + 4), a[1] + uy * (n * at + 4), ux, uy, 8, 4.2, c); }
  return o;
};
export const arrow = (x1, y1, x2, y2, { c = C.ink, w = 1.6, both = false } = {}) => { const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n; return line(x1 + (both ? ux * 5 : 0), y1 + (both ? uy * 5 : 0), x2 - ux * 5, y2 - uy * 5, { c, w }) + head(x2, y2, ux, uy, 7, 3.6, c) + (both ? head(x1, y1, -ux, -uy, 7, 3.6, c) : ''); };
export const P = (cx, cy, r, d) => [cx + r * Math.cos(d * Math.PI / 180), cy - r * Math.sin(d * Math.PI / 180)];
export const arc = (cx, cy, r, a1, a2, { c = C.ink, w = 1.2 } = {}) => { const s = P(cx, cy, r, a1), e = P(cx, cy, r, a2); return `<path d="M${s.map(r1).join(' ')}A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${e.map(r1).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
export const normal = (x, y1, y2) => line(x, y1, x, y2, { dash: '5 4', w: 1.1 });
// 평면거울: 반사면은 선의 위(side=-1) 쪽, 뒷면에 빗금
export const mirrorH = (x1, x2, y) => line(x1, y, x2, y, { w: 2.4 }) + Array.from({ length: Math.floor((x2 - x1) / 9) }, (_, i) => line(x1 + 9 * i + 8, y + 1, x1 + 9 * i + 2, y + 8, { w: 0.9 })).join('');
export const mirrorV = (x, y1, y2, side = 1) => line(x, y1, x, y2, { w: 2.4 }) + Array.from({ length: Math.floor((y2 - y1) / 9) }, (_, i) => line(x + side, y1 + 9 * i + 2, x + side * 8, y1 + 9 * i + 8, { w: 0.9 })).join('');
// 눈 기호(옆에서 본 눈). dir: 바라보는 쪽(도)
export const eye = (x, y, dir = 180, s = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${-dir}) scale(${s})"><path d="M-9 -8Q4 -8 11 0Q4 8 -9 8" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/><ellipse cx="6" cy="0" rx="3" ry="5" fill="${C.ink}"/></g>`;
// 3D 사진의 일부만 잘라 (x,y,w,h) 칸에 맞춰 놓는다. f = [왼, 위, 오른, 아래] (0~1)
export const crop = (name, f, x, y, w, h) => { const s = SHOTS[name]; if (!s) throw new Error('3D 그림이 없어요: ' + name); const W = s.w * 100, H = s.h * 100; return `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" viewBox="${r1(f[0] * W)} ${r1(f[1] * H)} ${r1((f[2] - f[0]) * W)} ${r1((f[3] - f[1]) * H)}"><image href="https://docssam1.github.io/science-lab-assets/textbook/m21-u03/${name}.webp" width="${r1(W)}" height="${r1(H)}"/></svg>`; };
// 파동 그래프. 값의 범위와 눈금을 그대로 받는다. xs·ys는 눈금 간격, xl·yl은 숫자를 적는 간격(0이면 안 적음)
export const graph = ({ x = 0, y = 0, w, h, l = 30, r = 8, t = 22, b = 30, xm, ym, xs, ys, xl = xs, yl = ys, xname = '', yname = '', size = 11.5 }) => {
  const num = v => String(+v.toFixed(3)).replace('-', '−');
  // 맨 오른쪽 눈금 숫자가 그림 밖으로 잘리지 않게 숫자 반 폭만큼 여백을 둔다
  if (xl && Math.abs(xm / xl - Math.round(xm / xl)) < 1e-6) r = Math.max(r, num(xm).length * size * 0.32 + 3);
  const X = v => x + l + v / xm * (w - l - r), Y = v => y + t + (ym - v) / (2 * ym) * (h - t - b);
  let o = '';
  for (let i = 0; i * xs <= xm + 1e-9; i++) { const v = i * xs; o += line(X(v), Y(ym), X(v), Y(-ym), { c: GRID, w: 0.9 }); if (xl && v > 1e-9 && Math.abs(v / xl - Math.round(v / xl)) < 1e-6) o += T(X(v), Y(-ym) + 13, num(v), { size, w: 600 }); }
  for (let i = -Math.round(ym / ys); i <= Math.round(ym / ys); i++) { const v = i * ys; o += line(X(0), Y(v), X(xm), Y(v), { c: GRID, w: 0.9 }); if (yl && Math.abs(v / yl - Math.round(v / yl)) < 1e-6) o += TE(X(0) - 5, Y(v) + 4, num(v), { size, w: 600 }); }
  o += line(X(0), Y(0), X(xm) + 5, Y(0), { w: 1.3 }) + line(X(0), Y(-ym), X(0), Y(ym) - 5, { w: 1.3 });
  if (xname) o += TE(x + w - 2, y + h - 3, xname, { size }); if (yname) o += TS(x + 2, y + 12, yname, { size });
  return { g: o, X, Y };
};
// 그래프 위의 사인파. A 진폭, T 주기(파장), shape 'cos'면 x=0이 마루, extra는 음색(배음)
export const wave = (G, A, per, xm, { c = C.ink, w = 2.4, dash = '', cos = false, extra = 0 } = {}) => {
  const f = v => { const u = 2 * Math.PI * v / per; return extra ? (Math.sin(u) + extra * Math.sin(3 * u)) / (1 - extra) : (cos ? Math.cos(u) : Math.sin(u)); };
  return path(Array.from({ length: 241 }, (_, i) => { const v = xm * i / 240; return [G.X(v), G.Y(A * f(v))]; }), { c, w, dash });
};
// 눈금 없는 파형 칸(같은 시간 폭): A는 칸 높이에 대한 비, n은 진동 횟수
export const trace = (x, y, w, h, A, n, { extra = 0, c = GRN, label = '', size = 12, grid = true } = {}) => {
  let o = rect(x, y, w, h, '#fff', `stroke="${C.ink}" stroke-width="1"`);
  if (grid) for (let i = 1; i < 6; i++) o += line(x + w * i / 6, y, x + w * i / 6, y + h, { c: GRID, w: 0.8 });
  if (grid) for (const k of [0.25, 0.75]) o += line(x, y + h * k, x + w, y + h * k, { c: GRID, w: 0.8 });
  o += line(x, y + h / 2, x + w, y + h / 2, { w: 0.8 });
  const raw = u => extra ? Math.sin(u) + extra * Math.sin(3 * u) : Math.sin(u), peak = Math.max(...Array.from({ length: 200 }, (_, i) => raw(i / 200 * 2 * Math.PI)));
  o += path(Array.from({ length: 301 }, (_, i) => [x + w * i / 300, y + h / 2 - A * (h / 2 - 3) * raw(2 * Math.PI * n * i / 300) / peak]), { c, w: 2 });
  return o + (label ? TS(x + 3, y - 4, label, { size }) : '');
};
