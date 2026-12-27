// h2-u01 「변화와 다양성」 그림에서 같이 쓰는 그리기 도구. 물건과 자연은 3D 그림을 놓고, 여기서는 글자·화살표·모형·그래프만 그린다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './h2-u01.shots.js';

export { C, svg, txt, SHOTS };
export const put = shots('h2-u01', SHOTS);
export const r1 = v => +v.toFixed(1);
export const L = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 12, w: 700, fill: C.ink, ...o });
export const LS = (x, y, t, o = {}) => L(x, y, t, { anchor: 'start', ...o });
export const LE = (x, y, t, o = {}) => L(x, y, t, { anchor: 'end', ...o });
export const N = { size: 11.5, w: 600 };
export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (pts, { c = C.ink, w = 2.6, dash = '', fill = 'none' } = {}) => `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', { stroke = '', sw = 1.1, rx = 0, dash = '' } = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const dot = (x, y, r = 2.6, c = C.ink) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
export const circ = (x, y, r, fill, { stroke = C.ink, sw = 1.1, dash = '' } = {}) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const tri = (x, y, ux, uy, len, half, c) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
// 화살표(끝에 세모)
export const arw = (x1, y1, x2, y2, { c = C.ink, w = 1.8, dash = '', head = 7, half = 3.6 } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(x1, y1, x2 - ux * head * 0.8, y2 - uy * head * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, head, half, c);
};
// 굽은 화살표: 조절점 (cx,cy)
export const curve = (x1, y1, cx, cy, x2, y2, { c = C.ink, w = 1.8, dash = '', head = 7, half = 3.6 } = {}) => {
  const n = Math.hypot(x2 - cx, y2 - cy), ux = (x2 - cx) / n, uy = (y2 - cy) / n;
  return `<path d="M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(x2 - ux * head * 0.8)} ${r1(y2 - uy * head * 0.8)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` + tri(x2, y2, ux, uy, head, half, c);
};
export const lead = (x1, y1, x2, y2, c = C.ink) => line(x1, y1, x2, y2, { w: 0.9, c }) + dot(x1, y1, 1.8, c);
// 흰 바탕 이름표
export const chip = (x, y, t, { w, size = 11.5, fill = '#fff', fg = C.ink, stroke = C.ink } = {}) => {
  const ww = w ?? [...t].reduce((a, ch) => a + (/[가-힣㉠-㉿]/.test(ch) ? 1 : 0.62), 0) * size + 10;
  return rect(x - ww / 2, y - size / 2 - 4, ww, size + 8, fill, { stroke, sw: 0.9, rx: 4 }) + L(x, y + size * 0.36, t, { size, fill: fg });
};
// 3D 그림: 네모 안에 꽉 차게 놓는다.
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
// 풍경 그림을 네모에 가득 채워(가장자리를 잘라) 놓는다. focus는 잘릴 때 남길 곳(0~1).
export const cover = (name, x, y, w, h, fx = 0.5, fy = 0.5) => {
  const s = SHOTS[name]; if (!s) throw new Error('3D 그림이 없어요: ' + name);
  const k = Math.max(w / s.w, h / s.h), iw = s.w * k, ih = s.h * k, ox = (w - iw) * fx, oy = (h - ih) * fy;
  const at = a => [r1(x + ox + s.at[a][0] * iw), r1(y + oy + s.at[a][1] * ih)];
  return { g: `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" viewBox="0 0 ${r1(w)} ${r1(h)}" overflow="hidden"><image href="https://docssam1.github.io/science-lab-assets/textbook/h2-u01/${name}.webp" x="${r1(ox)}" y="${r1(oy)}" width="${r1(iw)}" height="${r1(ih)}"/></svg>`, at };
};
export const frame = (x, y, w, h, o = {}) => rect(x, y, w, h, 'none', { stroke: C.line, sw: 1, rx: 3, ...o });

// 입자 모형: 원자·이온 하나
export const ATOM = {
  H: ['#ffffff', C.ink], O: ['#e8584e', '#fff'], C: ['#3a3a3f', '#fff'], Cu: ['#c57a4c', '#fff'], Zn: ['#a9b2bc', C.ink], Ag: ['#e7ebf0', C.ink], Mg: ['#c9d0c2', C.ink], Fe: ['#8b8e99', '#fff'],
  'H⁺': ['#ffffff', C.ink], 'OH⁻': ['#f7c9a8', C.ink], 'Cl⁻': ['#bfe2b2', C.ink], 'Na⁺': ['#d9cdf2', C.ink], 'K⁺': ['#e6d3f0', C.ink], 'Ag⁺': ['#e7ebf0', C.ink], 'Cu²⁺': ['#9fd0ea', C.ink], 'Zn²⁺': ['#cfd6de', C.ink], 'Mg²⁺': ['#dde3d6', C.ink], 'A²⁺': ['#f4c97a', C.ink], 'B⁺': ['#bfe2b2', C.ink],
};
export const atom = (x, y, kind, r = 11, { label = kind, size } = {}) => {
  const [fill, fg] = ATOM[kind] || ['#fff', C.ink];
  const s = size ?? Math.min(12, Math.max(8.5, r * (label.length > 2 ? 0.78 : 0.95)));
  return circ(x, y, r, fill, { sw: 1 }) + (label ? L(x, y + s * 0.36, label, { size: s, fill: fg, w: 800 }) : '');
};
// 전자: 작은 점
export const elec = (x, y, r = 5.5) => circ(x, y, r, '#2f7dd1', { sw: 0.8 }) + line(x - 2.6, y, x + 2.6, y, { c: '#fff', w: 1.4 });
// 입자를 담는 그릇(모형): 위가 열린 둥근 네모와 물 높이
export const tank = (x, y, w, h, { water = 0.86, fill = '#eaf5fc' } = {}) => {
  const wy = y + h * (1 - water), r = 9;
  return `<path d="M${r1(x)} ${r1(wy)}H${r1(x + w)}V${r1(y + h - r)}Q${r1(x + w)} ${r1(y + h)} ${r1(x + w - r)} ${r1(y + h)}H${r1(x + r)}Q${r1(x)} ${r1(y + h)} ${r1(x)} ${r1(y + h - r)}Z" fill="${fill}"/>`
    + line(x, wy, x + w, wy, { c: C.waterD, w: 1.2 })
    + `<path d="M${r1(x)} ${r1(y)}V${r1(y + h - r)}Q${r1(x)} ${r1(y + h)} ${r1(x + r)} ${r1(y + h)}H${r1(x + w - r)}Q${r1(x + w)} ${r1(y + h)} ${r1(x + w)} ${r1(y + h - r)}V${r1(y)}" stroke="${C.ink}" stroke-width="1.5" fill="none"/>`;
};
// 그래프 틀. x·y 범위와 눈금. yb는 세로축 아래 끝 값.
export const graph = ({ x = 0, y = 0, w, h, l = 40, r = 14, t = 26, b = 36, x0 = 0, x1, y0 = 0, y1, xs, ys, xname = '', yname = '', xt, yt, grid = true, zero = true, nums = true }) => {
  const X = v => x + l + (v - x0) / (x1 - x0) * (w - l - r), Y = v => y + h - b - (v - y0) / (y1 - y0) * (h - t - b);
  let o = '';
  const xv = xt ?? (xs ? Array.from({ length: Math.round((x1 - x0) / xs) + 1 }, (_, i) => x0 + i * xs) : []);
  const yv = yt ?? (ys ? Array.from({ length: Math.round((y1 - y0) / ys) + 1 }, (_, i) => y0 + i * ys) : []);
  for (const v of xv) { if (grid) o += line(X(v), Y(y0), X(v), Y(y1), { c: '#ded4bd', w: 0.8 }); if (nums) o += L(X(v), Y(y0) + 14, String(v), N); }
  for (const v of yv) { if (grid) o += line(X(x0), Y(v), X(x1), Y(v), { c: '#ded4bd', w: 0.8 }); if (nums && (v !== y0 || !zero)) o += LE(X(x0) - 5, Y(v) + 4, String(v), N); }
  o += arw(X(x0), Y(y0), X(x1) + 9, Y(y0), { w: 1.3, head: 6, half: 3 }) + arw(X(x0), Y(y0), X(x0), Y(y1) - 9, { w: 1.3, head: 6, half: 3 });
  if (xname) o += LE(x + w - 2, y + h - 4, xname, N);
  if (yname) o += LS(x + 2, y + 12, yname, N);
  return { g: o, X, Y };
};
// 매끄러운 곡선(점을 지나는 단조 보간). 점 [x,y] 화면 좌표.
export const smooth = (pts, { c = C.ink, w = 2.4, dash = '' } = {}) => {
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2, dx = p2[0] - p1[0];
    const m = (a, b) => (b[0] - a[0]) ? (b[1] - a[1]) / (b[0] - a[0]) : 0;
    const flat = (a, b, cc) => (b[1] - a[1]) * (cc[1] - b[1]) <= 0;
    const m1 = flat(p0, p1, p2) ? 0 : (m(p0, p2)), m2 = flat(p1, p2, p3) ? 0 : m(p1, p3);
    d += `C${r1(p1[0] + dx / 3)} ${r1(p1[1] + m1 * dx / 3)} ${r1(p2[0] - dx / 3)} ${r1(p2[1] - m2 * dx / 3)} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
};
// 정규 분포 꼴 곡선(부리 두께 분포 등)
export const bell = (X, Y, mu, sd, peak, a, b, o = {}) => path(Array.from({ length: 81 }, (_, i) => { const v = a + (b - a) * i / 80; return [X(v), Y(peak * Math.exp(-((v - mu) ** 2) / (2 * sd * sd)))]; }), o);
