// 고1 통합과학1 3단원 「시스템과 상호작용」 그림 공용 도구: 3D 그림 놓기, 글자·화살표·이름표·그래프.
import { C, svg, shots } from '../../textbook/figures.js';
import { SHOTS } from './h1-u03.shots.js';

export { C, svg, SHOTS };
export const put = shots('h1-u03', SHOTS);
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
// 그림을 높이에 맞춰 (x, y) 왼쪽 위에 놓는다
export const imgH = (name, x, y, h) => { const s = SHOTS[name]; return put.fit(name, x, y, s.w / s.h * h, h); };
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };
export const r1 = v => +(+v).toFixed(1);

export const T = (x, y, s, { size = 12, w = 700, fill = C.ink, anchor = 'middle', halo = '#fff', hw = 3 } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}"${halo ? ` stroke="${halo}" stroke-width="${hw}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
export const TS = (x, y, s, o = {}) => T(x, y, s, { anchor: 'start', ...o });
export const TE = (x, y, s, o = {}) => T(x, y, s, { anchor: 'end', ...o });
export const sub = v => `<tspan dy="3" font-size="72%">${v}</tspan><tspan dy="-3">&#8203;</tspan>`;
export const sup = v => `<tspan dy="-5" font-size="72%">${v}</tspan><tspan dy="5">&#8203;</tspan>`;
export const CO2 = `CO${sub(2)}`;

export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '', cap = 'round' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const poly = (pts, { c = C.ink, w = 2.4, dash = '', fill = 'none' } = {}) =>
  `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}${fill === 'none' ? '' : 'z'}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (d, { c = C.ink, w = 1.4, fill = 'none', dash = '', o = '' } = {}) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''} ${o}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const box = (x, y, w, h, { fill = '#fff', c = C.ink, sw = 1.2, rx = 6 } = {}) => rect(x, y, w, h, fill, `rx="${rx}" stroke="${c}" stroke-width="${sw}"`);
export const circ = (x, y, r, fill = 'none', o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" ${o}/>`;
export const dot = (x, y, r = 2.4, c = C.ink) => circ(x, y, r, c);
export const tri = (x, y, ux, uy, len, half, c) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
// 화살표. halo를 주면 사진 위에서도 보이게 흰 테두리를 두른다.
export const A = (x1, y1, x2, y2, { c = C.ink, w = 2, dash = '', head = 8, halo = false } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  const under = halo ? line(x1, y1, x2 - ux * head * 0.6, y2 - uy * head * 0.6, { c: '#fff', w: w + 3 }) + tri(x2 + ux * 2, y2 + uy * 2, ux, uy, head + 4, head * 0.56 + 2.2, '#fff') : '';
  return under + line(x1, y1, x2 - ux * head * 0.8, y2 - uy * head * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, head, head * 0.56, c);
};
// 구부러진 화살표(2차 곡선)
export const Q = (x1, y1, cx, cy, x2, y2, { c = C.ink, w = 2, head = 8, dash = '', halo = false } = {}) => {
  const ux = x2 - cx, uy = y2 - cy, n = Math.hypot(ux, uy), ex = x2 - ux / n * head * 0.7, ey = y2 - uy / n * head * 0.7;
  const d = `M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(ex)} ${r1(ey)}`;
  const under = halo ? path(d, { c: '#fff', w: w + 3 }) + tri(x2 + ux / n * 2, y2 + uy / n * 2, ux / n, uy / n, head + 4, head * 0.56 + 2.2, '#fff') : '';
  return under + path(d, { c, w, dash }) + tri(x2, y2, ux / n, uy / n, head, head * 0.56, c);
};
// 지시선: (x1,y1) 점에서 (x2,y2) 글자 쪽으로
export const lead = (x1, y1, x2, y2, { c = C.ink } = {}) => line(x1, y1, x2, y2, { w: 2.6, c: '#fff' }) + line(x1, y1, x2, y2, { w: 1, c }) + circ(x1, y1, 2.6, c, 'stroke="#fff" stroke-width="1"');
export const tag = (x, y, t, { r = 10, size = 13, c = C.ink, fill = '#fff' } = {}) =>
  circ(x, y, r, fill, `stroke="${c}" stroke-width="1.4"`) + T(x, y + size * 0.36, t, { size, fill: c, halo: '' });
// 글 한 줄이 든 알약 모양 이름표. 가운데 (x,y)
export const pill = (x, y, t, { size = 12.5, w, fill = '#fff', c = C.ink, tc = C.ink, weight = 700 } = {}) => {
  const n = [...String(t).replace(/<[^>]*>/g, '').replace(/&#8203;/g, '')].reduce((s, ch) => s + (/[ -~]/.test(ch) ? 0.56 : 1), 0);
  const bw = w ?? n * size + 12, h = size + 8;
  return box(x - bw / 2, y - h / 2, bw, h, { fill, c, sw: 1.1, rx: h / 2 }) + T(x, y + size * 0.36, t, { size, fill: tc, w: weight, halo: '' });
};
// 그래프 틀: (x0,y0) 원점, 폭 w, 높이 h. xticks/yticks는 눈금 값
export function graph({ x0, y0, w, h, xm, ym, xlo = 0, ylo = 0, xticks = [], yticks = [], xname = '', yname = '', size = 13, grid = true, xfmt = v => v, yfmt = v => v, nameDx = 0 }) {
  const X = v => x0 + (v - xlo) / (xm - xlo) * w, Y = v => y0 - (v - ylo) / (ym - ylo) * h;
  let o = '';
  if (grid) { for (const v of xticks) o += line(X(v), y0, X(v), y0 - h, { c: '#e0d8c6', w: 0.9 }); for (const v of yticks) o += line(x0, Y(v), x0 + w, Y(v), { c: '#e0d8c6', w: 0.9 }); }
  for (const v of xticks) o += line(X(v), y0, X(v), y0 + 4, { w: 1.1 }) + T(X(v), y0 + 5 + size * 0.85, xfmt(v), { size, w: 600 });
  for (const v of yticks) o += line(x0 - 4, Y(v), x0, Y(v), { w: 1.1 }) + TE(x0 - 7, Y(v) + size * 0.36, yfmt(v), { size, w: 600 });
  o += A(x0, y0, x0 + w + 14, y0, { w: 1.4, head: 8 }) + A(x0, y0, x0, y0 - h - 14, { w: 1.4, head: 8 });
  if (xname) o += TE(x0 + w + 14, y0 + 8 + size * 2, xname, { size });
  if (yname) o += TS(x0 - 8 + nameDx, y0 - h - 20, yname, { size });
  return { g: o, X, Y };
}
