// 2-1 4단원 「물질의 구성」 그림 공용 도구: 원자·분자·이온 모형과 주기율표.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m21-u04.shots.js';

export { C, svg, txt };
const put = shots('m21-u04', SHOTS);
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const r1 = v => +v.toFixed(1);
export const L = (x, y, s, o = {}) => txt(r1(x), r1(y), s, { size: 13, w: 700, fill: C.ink, ...o });
export const LS = (x, y, s, o = {}) => L(x, y, s, { anchor: 'start', ...o });
export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', { s = '', sw = 1, rx = 0, dash = '' } = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}"${s ? ` stroke="${s}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const circle = (x, y, r, fill = 'none', s = '', sw = 1, dash = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${s ? ` stroke="${s}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const arrowTo = (x1, y1, x2, y2, { c = C.ink, w = 2, head = 8 } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n, h = head, q = h * 0.55;
  return line(x1, y1, x2 - ux * h * 0.8, y2 - uy * h * 0.8, { c, w }) + `<path d="M${r1(x2)} ${r1(y2)}L${r1(x2 - ux * h - uy * q)} ${r1(y2 - uy * h + ux * q)}L${r1(x2 - ux * h + uy * q)} ${r1(y2 - uy * h - ux * q)}z" fill="${c}"/>`;
};
export const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 0.9 }) + circle(x1, y1, 2, C.ink);
// 흰 바탕 둥근 이름표
export const chip = (x, y, s, { w, size = 13 } = {}) => { const ww = w || String(s).replace(/<[^>]+>/g, '').length * size * 0.95 + 14; return rect(x - ww / 2, y - size * 0.95, ww, size * 1.5, '#fff', { s: C.line, rx: 5 }) + L(x, y + size * 0.22, s, { size }); };
export const sup = (a, b) => `${a}<tspan font-size="72%" dy="-5">${b}</tspan>`;
export const sub = (a, b, rest = '') => `${a}<tspan font-size="72%" dy="3">${b}</tspan><tspan dy="-3">${rest}</tspan>`;

// ── 분자 모형. 색은 원소마다 정해 둔다(H 흰, O 빨강, C 검정, N 파랑).
let uid = 0;
const COL = { H: ['#ffffff', '#e9ebee', '#9aa2ad'], O: ['#ffb3a8', '#e0483c', '#8e1f18'], C: ['#8a8d93', '#34363b', '#0e0f12'], N: ['#a9caff', '#3571cf', '#143c80'], M: ['#f4f6f8', '#b9c0c9', '#6f7884'], Na: ['#e3d2fb', '#9a6fd6', '#53338a'], Cl: ['#c9f0c4', '#4fae4a', '#1f6420'] };
export const R = { H: 8.5, O: 12, C: 12.5, N: 12, M: 11, Na: 8, Cl: 12 };
export function ball(x, y, el, k = 1, r = R[el]) {
  const id = 'm4b' + (++uid), [a, b, c] = COL[el];
  return `<defs><radialGradient id="${id}" cx="35%" cy="32%" r="72%"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * k)}" fill="url(#${id})" stroke="${el === 'H' ? '#77808c' : c}" stroke-width="${el === 'H' ? 0.9 : 0.6}"/>`;
}
// 뒤에 있는 공부터 적는다.
const MOL = {
  H2: [['H', -6.5, 0], ['H', 6.5, 0]], O2: [['O', -9, 0], ['O', 9, 0]], O: [['O', 0, 0]], H: [['H', 0, 0]], C: [['C', 0, 0]],
  H2O: [['O', 0, -4], ['H', -12, 7], ['H', 12, 7]], CO2: [['O', -21, 0], ['O', 21, 0], ['C', 0, 0]], CO: [['C', -8, 0], ['O', 9, 0]],
  NH3: [['H', -15, 6], ['H', 15, 6], ['N', 0, -1], ['H', 0, 12]],
  CH4: [['H', 0, -16], ['H', -16, 6], ['H', 16, 6], ['C', 0, 0], ['H', 0, 13]],
  H2O2: [['H', -18, -9], ['O', -8, 1], ['O', 10, 1], ['H', 20, 11]],
  CH3OH: [['H', -10, -15], ['H', -23, 2], ['C', -8, 1], ['H', -9, 17], ['O', 12, 0], ['H', 23, -9]],
  CH2O: [['O', 0, -17], ['H', -14, 9], ['H', 14, 9], ['C', 0, 0]],
  NO2: [['O', -16, 8], ['O', 16, 8], ['N', 0, -4]],
  CCO: [['C', -19, 0], ['C', 0, 0], ['O', 19, 0]], OOC: [['O', -19, 0], ['O', 0, 0], ['C', 19, 0]],
};
export const mol = (x, y, name, k = 1) => MOL[name].map(([el, dx, dy]) => ball(x + dx * k, y + dy * k, el, k)).join('');

// ── 원자 모형
const BLUE = '#2f6fd0', PRO = '#e2562f', NEU = '#aab0ba';
const electron = (x, y, r, sign) => circle(x, y, r, BLUE, '#163f7d', 0.8) + (sign ? line(x - r * 0.55, y, x + r * 0.55, y, { c: '#fff', w: r * 0.3 }) : '');
export const proton = (x, y, r) => circle(x, y, r, PRO, '#8c2c12', 0.8) + line(x - r * 0.6, y, x + r * 0.6, y, { c: '#fff', w: r * 0.28 }) + line(x, y - r * 0.6, x, y + r * 0.6, { c: '#fff', w: r * 0.28 });
export const neutron = (x, y, r) => circle(x, y, r, NEU, '#5d646f', 0.8);
// 원자핵 속 알갱이 자리: 겹치지 않는 벌집 모양으로 가운데부터
export const packed = (n, r) => {
  const pts = [];
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const x = (i + (j & 1) * 0.5) * 2 * r, y = j * 1.76 * r; pts.push([x, y, Math.hypot(x, y + 0.01 * r) + 1e-4 * Math.atan2(y, x)]); }
  return pts.sort((a, b) => a[2] - b[2]).slice(0, n);
};
export const shellsOf = e => { const out = []; for (const m of [2, 8, 8, 2]) { if (e <= 0) break; out.push(Math.min(m, e)); e -= m; } return out; };
export const electronAt = (cx, cy, r0, dr, shell, i, n) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n + (shell === 1 && n === 1 ? -0.5 : shell * 0.35); return [cx + (r0 + dr * shell) * Math.cos(a), cy + (r0 + dr * shell) * Math.sin(a)]; };
// atom(cx, cy, { q: '+3' | { p, n }, e, shells, r0, dr, er, rn, nr })
export function atom(cx, cy, { q = '', p = 0, n = 0, e = 0, shells = shellsOf(e), r0 = 30, dr = 14, er = 4.6, rn = 15, nr = 6, sign = false, size = 14, skip = [] } = {}) {
  let o = '';
  shells.forEach((m, s) => { o += circle(cx, cy, r0 + dr * s, 'none', '#8d97a8', 1, '3 3'); });
  if (p || n) {
    const pts = packed(p + n, nr), kind = Array.from({ length: p + n }, (_, i) => (i * p) % (p + n) < p);
    const bound = Math.max(...pts.map(v => Math.hypot(v[0], v[1]))) + nr + 2.5;
    o += circle(cx, cy, bound, '#fdeee4', '#d8a58c', 0.9);
    o += pts.map(([x, y], i) => (kind[i] ? proton : neutron)(cx + x, cy + y, nr)).join('');
  } else o += circle(cx, cy, rn, '#e8743c', '#9b3d10', 1.2) + L(cx, cy + size * 0.36, q, { size, fill: '#fff' });
  shells.forEach((m, s) => { for (let i = 0; i < m; i++) if (!skip.includes(s + ':' + i)) { const [x, y] = electronAt(cx, cy, r0, dr, s, i, m); o += electron(x, y, er, sign); } });
  return o;
}

// ── 주기율표. 자리: (주기, 족). gap이 참이면 3~12족을 좁은 줄임표 칸 하나로 둔다.
export const column = g => g <= 2 ? g - 1 : g >= 13 ? g - 11 : 2;
export function table({ x, y, cw, ch, periods, gap = 16, groups = true, rows = true, size = 12 }) {
  const X = g => x + column(g) * cw + (g >= 13 ? gap : 0);
  const Y = p => y + (p - 1) * ch;
  const has = (p, g) => p === 1 ? g === 1 || g === 18 : p < 4 ? g <= 2 || g >= 13 : g <= 2 || g >= 13;
  let o = '';
  const cell = (p, g, fill = '#fff') => rect(X(g), Y(p), cw, ch, fill, { s: C.ink, sw: 0.9 });
  const heads = () => (groups ? [1, 2, 13, 14, 15, 16, 17, 18].map(g => L(X(g) + cw / 2, y - 5, `${g}족`, { size })).join('') : '') + (rows ? Array.from({ length: periods }, (_, i) => L(x - 5, Y(i + 1) + ch / 2 + size * 0.36, `${i + 1}주기`, { size, anchor: 'end' })).join('') : '');
  const cells = fill => { let s = ''; for (let p = 1; p <= periods; p++) for (const g of [1, 2, 13, 14, 15, 16, 17, 18]) if (has(p, g)) s += cell(p, g, fill(p, g)); return s; };
  return { X, Y, cell, heads, cells, has, mid: (p, g) => [X(g) + cw / 2, Y(p) + ch / 2] };
}
export const SYM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
export const NAME = ['', '수소', '헬륨', '리튬', '베릴륨', '붕소', '탄소', '질소', '산소', '플루오린', '네온', '나트륨', '마그네슘', '알루미늄', '규소', '인', '황', '염소', '아르곤', '칼륨', '칼슘'];
export const place = z => z <= 2 ? [1, z === 1 ? 1 : 18] : z <= 10 ? [2, z <= 4 ? z - 2 : z + 8] : z <= 18 ? [3, z <= 12 ? z - 10 : z] : [4, z - 18];
