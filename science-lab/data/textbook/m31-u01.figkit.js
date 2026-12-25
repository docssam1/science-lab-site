// 3-1 1단원 「화학 반응의 규칙성」 그림 공용 도구: 분자 모형, 3D 그림, 저울 창, 그래프.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m31-u01.shots.js';

export { C, svg, txt };
const put = shots('m31-u01', SHOTS);
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const r1 = v => +v.toFixed(1);
export const RED = '#c8382b', BLUE = '#2a67b8';
export const L = (x, y, s, o = {}) => txt(r1(x), r1(y), s, { size: 12, w: 700, fill: C.ink, ...o });
export const LS = (x, y, s, o = {}) => L(x, y, s, { anchor: 'start', ...o });
export const LE = (x, y, s, o = {}) => L(x, y, s, { anchor: 'end', ...o });
export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', { s = '', sw = 1, rx = 0, dash = '' } = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}"${s ? ` stroke="${s}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const circle = (x, y, r, fill = 'none', s = '', sw = 1) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${s ? ` stroke="${s}" stroke-width="${sw}"` : ''}/>`;
export const box = (x, y, w, h) => rect(x, y, w, h, '#fbfaf6', { s: C.line, sw: 1.2, rx: 7 });
export const arrowTo = (x1, y1, x2, y2, { c = C.ink, w = 2, head = 8 } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n, q = head * 0.55;
  return line(x1, y1, x2 - ux * head * 0.8, y2 - uy * head * 0.8, { c, w }) + `<path d="M${r1(x2)} ${r1(y2)}L${r1(x2 - ux * head - uy * q)} ${r1(y2 - uy * head + ux * q)}L${r1(x2 - ux * head + uy * q)} ${r1(y2 - uy * head - ux * q)}z" fill="${c}"/>`;
};
// 지시선: 물건 자리(x1, y1)에 점, 이름표 쪽(x2, y2)까지
export const lead = (x1, y1, x2, y2, c = C.ink) => line(x1, y1, x2, y2, { w: 0.9, c }) + circle(x1, y1, 2.2, c);
export const wide = (s, size) => [...String(s).replace(/<[^>]+>/g, '')].reduce((a, ch) => a + (/[\uAC00-\uD7A3㉠-㉻]/.test(ch) ? 0.92 : ch === ' ' ? 0.28 : 0.58), 0) * size;
export const chip = (x, y, s, { size = 12, fill = '#fff', stroke = C.line, color = C.ink, w } = {}) => { const ww = w || wide(s, size) + 12; return rect(x - ww / 2, y - size * 0.98, ww, size * 1.45, fill, { s: stroke, rx: 5 }) + L(x, y + size * 0.1, s, { size, fill: color }); };
// 화학식: 영문 뒤의 숫자는 아래첨자
export const fm = s => String(s).replace(/(?<=[A-Za-z)])(\d+)/g, '<tspan font-size="72%" dy="3">$1</tspan><tspan dy="-3">\u200B</tspan>');
// 저울 창: 화면 자리에 읽을 수 있는 크기의 창을 얹는다
export const lcd = (p, text, { size = 11.5, w } = {}) => {
  const [x, y] = p.at('lcd'), ww = w || Math.max(wide(text || '00.0 g', size) + 10, p.at('lcdR')[0] - p.at('lcdL')[0] + 6);
  return rect(x - ww / 2, y - size * 0.72, ww, size * 1.44, '#d7ebc6', { s: '#2a332c', sw: 1.4, rx: 3 }) + (text ? L(x, y + size * 0.36, text, { size, fill: '#14210f' }) : '');
};

// ── 분자 모형. 색과 크기는 원소마다 정해 둔다(H 흰, O 빨강, C 검정, N 파랑, Cl 초록).
let uid = 0;
const COL = { H: ['#ffffff', '#e9ebee', '#9aa2ad'], O: ['#ffb3a8', '#e0483c', '#8e1f18'], C: ['#8a8d93', '#34363b', '#0e0f12'], N: ['#a9caff', '#3571cf', '#143c80'], Cl: ['#c9f0c4', '#4fae4a', '#1f6420'], A: ['#fff3b8', '#f0c531', '#8f6d0a'], B: ['#d9c6f7', '#7b52bd', '#3c226b'] };
export const R = { H: 8.5, O: 12, C: 12.5, N: 12, Cl: 12, A: 10.5, B: 10.5 };
export function ball(x, y, el, k = 1) {
  const id = 'm31b' + (++uid), [a, b, c] = COL[el];
  return `<defs><radialGradient id="${id}" cx="35%" cy="32%" r="72%"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(R[el] * k)}" fill="url(#${id})" stroke="${el === 'H' ? '#66707c' : c}" stroke-width="${el === 'H' ? 0.9 : 0.6}"/>`;
}
// 뒤에 있는 공부터 적는다.
export const MOL = {
  H2: [['H', -6.5, 0], ['H', 6.5, 0]], O2: [['O', -9, 0], ['O', 9, 0]], N2: [['N', -9, 0], ['N', 9, 0]], Cl2: [['Cl', -9, 0], ['Cl', 9, 0]],
  HCl: [['Cl', -3, 0], ['H', 11, 0]], NO: [['N', -8, 0], ['O', 9, 0]],
  H2O: [['O', 0, -4], ['H', -12, 7], ['H', 12, 7]], CO2: [['O', -21, 0], ['O', 21, 0], ['C', 0, 0]],
  NH3: [['H', -15, 6], ['H', 15, 6], ['N', 0, -1], ['H', 0, 12]],
  CH4: [['H', 0, -16], ['H', -16, 6], ['H', 16, 6], ['C', 0, 0], ['H', 0, 13]],
  H2O2: [['H', -18, -9], ['O', -8, 1], ['O', 10, 1], ['H', 20, 11]],
  C3H8: [['H', -12, -28], ['H', 12, -28], ['H', -28, -16], ['H', 28, -16], ['C', 0, -8], ['C', -30, 7], ['C', 30, 7], ['H', -49, 2], ['H', 49, 2], ['H', -36, 26], ['H', 36, 26]],
  H: [['H', 0, 0]], Cl: [['Cl', 0, 0]], C2: [['C', -10, 0], ['C', 10, 0]], A2B: [['H', -12, 6], ['H', 12, 6], ['C', 0, -3]],
  AA: [['A', -8, 0], ['A', 8, 0]], BB: [['B', -8, 0], ['B', 8, 0]], AB: [['A', -8, 0], ['B', 8, 0]],
};
export const mol = (x, y, name, k = 1, rot = 0) => { const a = rot * Math.PI / 180, co = Math.cos(a), si = Math.sin(a); return MOL[name].map(([el, dx, dy]) => ball(x + (dx * co - dy * si) * k, y + (dx * si + dy * co) * k, el, k)).join(''); };
export const mols = (list, k = 1) => list.map(([n, x, y, rot]) => mol(x, y, n, k, rot || 0)).join('');

// ── 그래프. x, y = [처음, 끝, 눈금 간격, 숫자 간격]
export function graph({ w, h, x, y, xl, yl, left = 34, right = 14, top = 26, bottom = 34, size = 11, grid = true }) {
  const X = v => left + (v - x[0]) / (x[1] - x[0]) * (w - left - right), Y = v => h - bottom - (v - y[0]) / (y[1] - y[0]) * (h - top - bottom);
  const steps = ([a, b, s]) => Array.from({ length: Math.floor((b - a) / s + 1e-6) + 1 }, (_, i) => +(a + s * i).toFixed(2));
  const labelled = ([a, , s, e], v) => Math.abs((v - a) / (e || s) - Math.round((v - a) / (e || s))) < 1e-6;
  let o = '';
  for (const v of steps(x)) { if (grid) o += line(X(v), Y(y[0]), X(v), Y(y[1]), { c: '#ddd3bd', w: 0.8 }); if (labelled(x, v)) o += line(X(v), Y(y[0]), X(v), Y(y[0]) + 3.5) + L(X(v), Y(y[0]) + size + 4, v, { size, w: 600 }); }
  for (const v of steps(y)) { if (grid) o += line(X(x[0]), Y(v), X(x[1]), Y(v), { c: '#ddd3bd', w: 0.8 }); if (labelled(y, v)) o += line(X(x[0]) - 3.5, Y(v), X(x[0]), Y(v)) + LE(X(x[0]) - 5, Y(v) + size * 0.36, v, { size, w: 600 }); }
  o += arrowTo(X(x[0]), Y(y[0]), w - right + 9, Y(y[0]), { w: 1.4, head: 6 }) + arrowTo(X(x[0]), Y(y[0]), X(x[0]), top - 9, { w: 1.4, head: 6 });
  o += LS(3, size + 1, yl, { size }) + LE(w - 3, h - 4, xl, { size });
  const path = (pts, { c = C.ink, sw = 2.4, dash = '' } = {}) => `<path d="M${pts.map(p => r1(X(p[0])) + ' ' + r1(Y(p[1]))).join('L')}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  // 점들을 지나는 부드러운 곡선(넘치지 않게)
  const curve = (pts, { c = C.ink, sw = 2.4, dash = '' } = {}) => {
    const P = pts.map(p => [X(p[0]), Y(p[1])]), n = P.length, d = P.slice(1).map((p, i) => (p[1] - P[i][1]) / (p[0] - P[i][0]));
    const m = P.map((_, i) => i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]));
    let s = `M${r1(P[0][0])} ${r1(P[0][1])}`;
    for (let i = 0; i < n - 1; i++) { const t = (P[i + 1][0] - P[i][0]) / 3; s += `C${r1(P[i][0] + t)} ${r1(P[i][1] + m[i] * t)} ${r1(P[i + 1][0] - t)} ${r1(P[i + 1][1] - m[i + 1] * t)} ${r1(P[i + 1][0])} ${r1(P[i + 1][1])}`; }
    return `<path d="${s}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  };
  const dot = (vx, vy, r = 3.6, c = C.ink) => circle(X(vx), Y(vy), r, c, '#fff', 1);
  const guide = (vx, vy) => line(X(x[0]), Y(vy), X(vx), Y(vy), { w: 1, dash: '4 3' }) + line(X(vx), Y(vy), X(vx), Y(y[0]), { w: 1, dash: '4 3' });
  return { X, Y, base: o, path, curve, dot, guide, draw: body => svg(w, h, o + body) };
}
