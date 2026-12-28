// 생명과학 3단원 「생명의 연속성과 다양성」 그림 공용 도구: 물리학 1단원의 그리기 도구 + 이 단원 3D 그림, 염색체·세포·핵형·계통수 그리기.
import { shots } from '../../textbook/figures.js';
import { SHOTS } from './bio-u03.shots.js';
import { C, T, TS, TE, A, line, path, box, circ, dot, rect, poly, r1, RED, BLUE, GRN } from './phy-u01.fig-lib.js';

export * from './phy-u01.fig-lib.js';
export { SHOTS };
export const put = shots('bio-u03', SHOTS);
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };
export const P = (x, y, t, o = {}) => T(x, y, t, { halo: '', ...o });
export const GREEN = '#1d7a50', ORANGE = '#d0701f';

// 3D 그림의 자리(또는 점)에서 글자까지 잇는 지시선. [자리, 글자 x, 글자 y, 글자, 정렬]
export const leads = (g, list, { c = C.ink, size = 12.5 } = {}) => list.map(([a, x, y, t, anchor = 'middle']) => {
  const [px, py] = Array.isArray(a) ? a : g.at(a), lines = String(t).split('|');
  const w = Math.max(...lines.map(s => [...s].reduce((n, ch) => n + (/[ -~]/.test(ch) ? 0.56 : 1), 0))) * size;
  const cx = anchor === 'start' ? x + w / 2 : anchor === 'end' ? x - w / 2 : x;
  const dx = px - cx, dy = py - y, edge = Math.abs(dx) * (lines.length * size + 6) > Math.abs(dy) * (w + 8)
    ? [cx + Math.sign(dx) * (w / 2 + 3), y - 4] : [cx, y - 4 + Math.sign(dy) * (lines.length * size / 2 + 4)];
  return line(edge[0], edge[1], px, py, { c: C.soft, w: 1 }) + dot(px, py, 2.4)
    + lines.map((s, i) => T(x, y + i * (size + 3) - (lines.length - 1) * (size + 3) / 2, s, { size, anchor })).join('');
}).join('');

// 동그란 번호(㉠ 같은 기호)
export const mk = (x, y, t, { r = 9.5, size = 13, c = C.ink, fill = '#fff' } = {}) => circ(x, y, r, fill, `stroke="${c}" stroke-width="1.3"`) + T(x, y + size * 0.36, t, { size, halo: '', fill: c });
// 흐름 상자
export const node = (cx, cy, w, t, { fill = '#fff', c = C.ink, size = 12.5, h, tc = C.ink, rx = 8 } = {}) => {
  const lines = String(t).split('|'), bh = h ?? lines.length * (size + 4) + 10;
  return box(cx - w / 2, cy - bh / 2, w, bh, { fill, c, sw: 1.3, rx })
    + lines.map((s, i) => T(cx, cy + size * 0.36 + (i - (lines.length - 1) / 2) * (size + 4), s, { size, halo: '', fill: tc })).join('');
};

// ── 염색체. (x, y) 동원체, len 전체 길이, p = 동원체 위의 길이 비율, sis: 염색 분체 2개(X 모양)
const rod = (pts, c, w) => path('M' + pts.map(q => q.map(r1).join(' ')).join('L'), { c, w: w, fill: 'none' }).replace('<path ', '<path stroke-linecap="round" stroke-linejoin="round" ');
export function chrom(x, y, len, { c = GREEN, sis = true, p = 0.4, w = 7, rot = 0, spread = 0.2 } = {}) {
  const up = len * p, dn = len * (1 - p), a = rot * Math.PI / 180;
  const R = (dx, dy) => [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)];
  if (!sis) return rod([R(0, -up), R(0, dn)], c, w) + circ(x, y, w * 0.42, '#fff', `opacity="0.55"`);
  const sx = w * 0.55, ex = sx + len * spread * 0.5;
  let o = '';
  for (const s of [-1, 1]) o += rod([R(s * ex, -up), R(s * sx * 0.7, 0), R(s * ex, dn)], c, w);
  return o + circ(x, y, w * 0.55, '#3b3b3b');
}
// 분열 후기의 V 모양 염색 분체: 끝이 (dir) 반대쪽으로 늘어진다
export const vee = (x, y, len, { c = GREEN, p = 0.4, w = 6, dir = 1 } = {}) => rod([[x - dir * len * p * 0.8, y - len * p * 0.55], [x, y], [x - dir * len * (1 - p) * 0.8, y + len * (1 - p) * 0.55]], c, w) + circ(x, y, w * 0.5, '#3b3b3b');

export const cell = (cx, cy, rx, ry, { fill = '#FBF1E1', c = '#8a5a6a' } = {}) => `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}" stroke="${c}" stroke-width="2.4"/>`;
// 방추사: 두 극에서 뻗는 가는 선
export const spindle = (cx, cy, rx, ys, xs = [cx]) => {
  let o = '';
  for (const s of [-1, 1]) {
    const px = cx + s * rx * 0.86;
    ys.forEach((y, i) => o += line(px, cy, xs[i] ?? xs[0], y, { c: '#d9a46a', w: 1 }));
    o += circ(px, cy, 3.4, '#c8813c');
  }
  return o;
};

// ── 핵형. pairs: 번호별 개수 바꾸기 {21:3, X:2, Y:0}
const LEN = [249, 242, 198, 190, 181, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51];
const CEN = [0.5, 0.38, 0.47, 0.27, 0.28, 0.36, 0.38, 0.32, 0.36, 0.3, 0.4, 0.27, 0.17, 0.18, 0.2, 0.42, 0.31, 0.24, 0.45, 0.44, 0.3, 0.31];
const rnd = n => { const x = Math.sin(n * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
// X 모양의 중기 염색체 하나: (x, top) 위쪽 끝, h 길이
export function kchrom(x, top, h, cen, key, { w = 4.6 } = {}) {
  let o = '';
  const cy = top + h * cen, gap = w * 0.55;
  for (const s of [-1, 1]) {
    const x1 = x + s * (gap + h * 0.05), xm = x + s * gap * 0.7;
    o += rod([[x1, top + w / 2], [xm, cy]], '#7c7690', w) + rod([[xm, cy], [x1, top + h - w / 2]], '#7c7690', w);
    const n = 2 + Math.round(h / 16);
    for (let i = 0; i < n; i++) {
      const t = 0.08 + 0.84 * (i + 0.3 * rnd(key * 7 + i)) / n, yy = top + h * t, bx = t < cen ? x1 + (xm - x1) * (t / cen) : xm + (x1 - xm) * ((t - cen) / (1 - cen));
      o += line(bx - w * 0.42, yy, bx + w * 0.42, yy, { c: '#3d3852', w: 1.3 + 1.6 * rnd(key * 3 + i) });
    }
  }
  return o + circ(x, cy, gap * 0.9, '#4d4763');
}
// 핵형 그림. width 480. returns {g, h, pos:{번호:[x,y]}}
export function karyoParts(y0 = 0, count = {}, { labels = true, width = 480, k = 0.3, ls = 12 } = {}) {
  const rows = [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18], [19, 20, 21, 22, 'X', 'Y']];
  const pos = {};
  let o = '', y = y0 + 6;
  for (const row of rows) {
    const hs = row.map(n => (n === 'X' ? 156 : n === 'Y' ? 57 : LEN[n - 1]) * k), H = Math.max(...hs, 24);
    const step = width / row.length;
    row.forEach((n, i) => {
      const cx = step * (i + 0.5), h = Math.max(hs[i], 17), cen = n === 'X' ? 0.39 : n === 'Y' ? 0.25 : CEN[n - 1], key = n === 'X' ? 23 : n === 'Y' ? 24 : n;
      const num = count[n] ?? (n === 'X' ? 2 : n === 'Y' ? 0 : 2), gapx = num === 3 ? 17 : num === 1 ? 0 : 19;
      for (let j = 0; j < num; j++) o += kchrom(cx + (j - (num - 1) / 2) * gapx, y + H - h, h, cen, key);
      pos[n] = [cx, y + H - h / 2];
      if (labels) o += line(cx - Math.min(step * 0.36, 28), y + H + 3, cx + Math.min(step * 0.36, 28), y + H + 3, { c: C.soft, w: 1 }) + P(cx, y + H + 4 + ls, String(n), { size: ls, w: 600 });
    });
    y += H + (labels ? 14 + ls : 10);
  }
  return { g: o, h: y - y0, pos };
}

// ── 계통수(가로). 잎은 위에서 아래로. tree = ['A', 'B'] 또는 [['A','B'], 'C'] 꼴
export function tree(t, { x0 = 10, x1 = 250, y0 = 14, gap = 30, c = C.ink, w = 2, label = v => v, size = 13 } = {}) {
  const depth = n => Array.isArray(n) ? 1 + Math.max(...n.map(depth)) : 0, D = depth(t), dx = (x1 - x0) / D;
  let i = 0, o = '';
  const nodes = [];
  const walk = n => {
    if (!Array.isArray(n)) { const y = y0 + i++ * gap; o += T(x1 + 7, y + size * 0.36, label(n), { size, anchor: 'start', halo: '' }); return { x: x1, y }; }
    const kids = n.map(walk), x = x1 - depth(n) * dx, ys = kids.map(q => q.y), y = (Math.min(...ys) + Math.max(...ys)) / 2;
    o += line(x, Math.min(...ys), x, Math.max(...ys), { c, w });
    for (const k of kids) o += line(x, k.y, k.x, k.y, { c, w });
    const me = { x, y };
    nodes.push(me);
    return me;
  };
  const root = walk(t);
  o += line(root.x - 12, root.y, root.x, root.y, { c, w });
  return { g: o, nodes, root, h: y0 + (i - 1) * gap + 14 };
}
export { C, T, TS, TE, A, line, path, box, circ, dot, rect, poly, r1, RED, BLUE, GRN };
