// 생명과학 2단원 「항상성과 몸의 조절」 그림 공용 도구: 물리학 1단원의 그리기 도구 + 이 단원 3D 그림 놓기.
import { shots } from '../../textbook/figures.js';
import { SHOTS } from './bio-u02.shots.js';
import { C, T, TS, TE, A, line, path, box, circ, pill, r1, graph, RED, BLUE, GRN, poly, dot, rect, Q } from './phy-u01.fig-lib.js';

export * from './phy-u01.fig-lib.js';
export { SHOTS };
export const put = shots('bio-u02', SHOTS);
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };
export const P = (x, y, t, o = {}) => T(x, y, t, { halo: '', ...o });

// 3D 그림의 자리에서 글자까지 잇는 지시선. [자리 이름, 글자 x, 글자 y, 글자, 정렬]
export const leads = (g, list, { c = C.ink, size = 12.5, pillW } = {}) => list.map(([a, x, y, t, anchor = 'middle']) => {
  const [px, py] = g.at(a), w = Math.max(...String(t).split('|').map(s => [...s].reduce((n, ch) => n + (/[ -~]/.test(ch) ? 0.56 : 1), 0))) * size;
  const lines = String(t).split('|'), cx = anchor === 'start' ? x + w / 2 : anchor === 'end' ? x - w / 2 : x;
  const dx = px - cx, dy = py - y, edge = Math.abs(dx) * (lines.length * size + 6) > Math.abs(dy) * (w + 8)
    ? [cx + Math.sign(dx) * (w / 2 + 3), y - 4] : [cx, y - 4 + Math.sign(dy) * (lines.length * size / 2 + 4)];
  return line(edge[0], edge[1], px, py, { c: C.soft, w: 1 }) + dot(px, py, 2.4)
    + lines.map((s, i) => T(x, y + i * (size + 3) - (lines.length - 1) * (size + 3) / 2, s, { size, anchor })).join('');
}).join('');

// 활동 전위 꺾은선(자극이 도착한 때 0 ms: −70, 1 ms: +30, 2 ms: −80, 3 ms: −70)
export const AP = [[0, -70], [0.45, -55], [0.7, -10], [1, 30], [1.3, -5], [1.6, -55], [2, -80], [2.5, -74], [3, -70]];
// 부드러운 곡선
export const smooth = (pts, o = {}) => {
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return path(d, { w: 2.6, c: BLUE, ...o });
};
// 흐름 상자: 가운데 (cx, cy). |로 줄 바꿈
export const node = (cx, cy, w, t, { fill = '#fff', c = C.ink, size = 12.5, h, tc = C.ink, rx = 8 } = {}) => {
  const lines = String(t).split('|'), bh = h ?? lines.length * (size + 4) + 10;
  return box(cx - w / 2, cy - bh / 2, w, bh, { fill, c, sw: 1.3, rx })
    + lines.map((s, i) => T(cx, cy + size * 0.36 + (i - (lines.length - 1) / 2) * (size + 4), s, { size, halo: '', fill: tc })).join('');
};
// 억제 화살표(끝이 막대)
export const inhibit = (pts, { c = RED, w = 2, dash = '' } = {}) => {
  const [a, b] = pts.slice(-2), n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / n, uy = (b[1] - a[1]) / n;
  return path('M' + pts.map(p => p.map(r1).join(' ')).join('L'), { c, w, dash }) + line(b[0] - uy * 7, b[1] + ux * 7, b[0] + uy * 7, b[1] - ux * 7, { c, w: w + 1 });
};
export const elbow = (pts, { c = C.ink, w = 2, dash = '' } = {}) => {
  const [a, b] = pts.slice(-2);
  return (pts.length > 2 ? path('M' + pts.slice(0, -1).map(p => p.map(r1).join(' ')).join('L'), { c, w, dash }) : '') + A(a[0], a[1], b[0], b[1], { c, w, dash });
};
// 동그란 번호(㉠ 같은 기호)
export const mk = (x, y, t, { r = 10, size = 13, c = C.ink, fill = '#fff' } = {}) => circ(x, y, r, fill, `stroke="${c}" stroke-width="1.3"`) + T(x, y + size * 0.36, t, { size, halo: '', fill: c });

// 뉴런 그림(평면). 가지 돌기(왼쪽) → 세포체 → 축삭 → 말단(오른쪽). flip이면 좌우를 뒤집는다.
export const neuron = (x, y, len, { fill = '#F0B45C', myelin = 3, flip = false, r = 13 } = {}) => {
  const s = flip ? -1 : 1, X = d => x + s * d;
  let o = '';
  for (const [dx, dy] of [[-22, -14], [-24, 6], [-14, 20], [-6, -22]]) o += line(X(0), y, X(dx), y + dy, { c: fill, w: 4 }) + line(X(dx), y + dy, X(dx - 6), y + dy - 6, { c: fill, w: 2.2 }) + line(X(dx), y + dy, X(dx - 8), y + dy + 4, { c: fill, w: 2.2 });
  o += line(X(0), y, X(len), y, { c: fill, w: 5 });
  const n = myelin, seg = (len - r - 26) / Math.max(1, n);
  for (let i = 0; i < n; i++) { const a = r + 6 + i * seg; o += rect(Math.min(X(a), X(a + seg - 6)), y - 6, seg - 6, 12, '#FBEFD0', `rx="6" stroke="#b7955c" stroke-width="1"`); }
  o += circ(x, y, r, fill, `stroke="#b7792e" stroke-width="1.2"`) + circ(x, y, r * 0.42, '#7d4a8e');
  for (const dy of [-9, 0, 9]) o += line(X(len - 4), y, X(len + 14), y + dy, { c: fill, w: 3 }) + circ(X(len + 15), y + dy, 3.6, fill, `stroke="#b7792e" stroke-width="1"`);
  return o;
};
