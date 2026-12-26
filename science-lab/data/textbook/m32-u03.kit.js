// 중3-2 3단원 그림 도구: 글자·화살표·지도 기호·그래프 틀. 3D 그림은 shots로 놓는다.
import { C, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m32-u03.shots.js';

export const put = shots('m32-u03', SHOTS);
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const G = '#2f6b4a', GREY = '#5d6b76', GRID = '#d9cfb8';
export const r1 = v => +v.toFixed(1);
export const L = (x, y, t, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="2.6" stroke-linejoin="round">${txt(r1(x), r1(y), t, { size: 12, w: 700, ...o })}</g>`;
export const LS = (x, y, t, o = {}) => L(x, y, t, { anchor: 'start', ...o });
export const LE = (x, y, t, o = {}) => L(x, y, t, { anchor: 'end', ...o });
export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const dot = (x, y, r = 2.6, c = C.ink) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}" stroke="#fff" stroke-width="1"/>`;
export const tri = (x, y, ux, uy, len, half, c) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
// 화살표: 끝점이 화살촉 끝. both면 양쪽에 촉.
export const arrow = (x1, y1, x2, y2, { c = C.ink, w = 1.8, both = false, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n, h = Math.min(n * 0.45, 3.5 + w * 2), s = h * 0.52, k = h * 0.8;
  return line(both ? x1 + ux * k : x1, both ? y1 + uy * k : y1, x2 - ux * k, y2 - uy * k, { c, w, dash }) + tri(x2, y2, ux, uy, h, s, c) + (both ? tri(x1, y1, -ux, -uy, h, s, c) : '');
};
// 지시선: (x, y)가 가리키는 자리
export const lead = (x, y, x2, y2) => line(x, y, x2, y2, { w: 0.9 }) + dot(x, y, 2.4);
// 흰 이름표 (가)·㉠
export const chip = (x, y, t, { size = 12, w } = {}) => {
  const ww = w || size * [...t].length * 0.72 + 7;
  return rect(x - ww / 2, y - size * 0.82, ww, size * 1.62, '#fff', `rx="4" stroke="${C.ink}" stroke-width=".9"`) + txt(r1(x), r1(y + size * 0.34), t, { size, w: 800 });
};
export const path = (pts, { c = C.ink, w = 2.4, dash = '', fill = 'none' } = {}) => `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
// ── 위에서 본 지도
export const compass = (x, y) => line(x, y - 12, x, y + 12, { w: 1 }) + line(x - 12, y, x + 12, y, { w: 1 }) + tri(x, y - 15, 0, -1, 8, 3.4, C.ink) + L(x, y - 19, '북') + L(x, y + 25, '남') + L(x + 20, y + 4.5, '동') + L(x - 20, y + 4.5, '서');
export const wind = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { c: '#7d93a6', w: 5 });
export const windArea = (x, y, x2, y1, y2) => `<path d="M${x} ${y}L${x2} ${y1}V${y2}z" fill="#e4e0ea" opacity=".75"/>`;
export const place = ([x, y], t, { dx = 0, dy = 24, anchor = 'middle' } = {}) =>
  `<circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>` + line(x - 4.5, y - 4.5, x + 4.5, y + 4.5, { w: 2.6 }) + line(x - 4.5, y + 4.5, x + 4.5, y - 4.5, { w: 2.6 }) + L(x + dx, y + dy, t, { anchor });
export const goArrow = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { c: C.ink, w: 2.4 });
