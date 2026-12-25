// 1-2 2단원 그림의 공통 도구: 글자·화살표·입자·실린더·그래프.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m12-u02.shots.js';

export { C, svg, SHOTS };
export const put = shots('m12-u02', SHOTS);
export const fit = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const GR = '#2f6b4a', RED = '#d0342c', GRID = '#d9cfb8', GAS = '#eef5ee', METAL = '#b9c2ce';
export const r1 = v => +v.toFixed(1);
// 글자(흰 테두리)
export const L = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 13, w: 700, ...o }).replace('<text ', '<text paint-order="stroke" stroke="#fff" stroke-width="3" ');
export const LS = (x, y, t, o = {}) => L(x, y, t, { anchor: 'start', ...o });
export const LE = (x, y, t, o = {}) => L(x, y, t, { anchor: 'end', ...o });
export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.4, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (d, { fill = 'none', c = C.ink, w = 1.6, dash = '' } = {}) => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const poly = (pts, o) => path('M' + pts.map(p => p.map(r1).join(' ')).join('L'), o);
export const rect = (x, y, w, h, fill = 'none', { c = C.ink, sw = 1.4, rx = 0, dash = '' } = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${c}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const circle = (x, y, r, fill = 'none', { c = C.ink, sw = 1.4, dash = '' } = {}) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" stroke="${c}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const dot = (x, y, r = 2.6, c = C.ink) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
export const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 1 }) + dot(x1, y1, 2);
// 화살표: (x1,y1)에서 (x2,y2)까지
export const arr = (x1, y1, x2, y2, { c = RED, w = 3, h = 8 } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n, q = Math.min(h, n * 0.6), s = q * 0.55;
  return line(x1, y1, x2 - ux * q * 0.9, y2 - uy * q * 0.9, { c, w }) + `<path d="M${r1(x2)} ${r1(y2)}L${r1(x2 - ux * q - uy * s)} ${r1(y2 - uy * q + ux * s)}L${r1(x2 - ux * q + uy * s)} ${r1(y2 - uy * q - ux * s)}z" fill="${c}"/>`;
};
export const dimV = (x, y1, y2) => line(x, y1, x, y2, { w: 1 }) + line(x - 4, y1, x + 4, y1, { w: 1 }) + line(x - 4, y2, x + 4, y2, { w: 1 });
export const dimH = (y, x1, x2) => line(x1, y, x2, y, { w: 1 }) + line(x1, y - 4, x1, y + 4, { w: 1 }) + line(x2, y - 4, x2, y + 4, { w: 1 });
// 부딪침 표시
export const star = (x, y, r = 5.5) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5, q = i % 2 ? r * 0.42 : r; return r1(x + q * Math.sin(a)) + ' ' + r1(y - q * Math.cos(a)); }).join('L')}z" fill="#f2a900" stroke="#8a5a00" stroke-width="0.7"/>`;
// 입자: 점 크기는 늘 같고, 꼬리 길이가 빠르기다. 꼬리는 움직여 온 쪽에 그린다.
export const PR = 4.6;
export const particle = (x, y, ang, tail) => {
  const ux = Math.cos(ang), uy = Math.sin(ang);
  return line(x - ux * PR, y - uy * PR, x - ux * (PR + tail), y - uy * (PR + tail), { c: '#7fa890', w: 2.6 }) + circle(x, y, PR, GR, { c: '#17402b', sw: 0.8 });
};
const rnd = s => { const v = Math.sin(s * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
// 네모 안에 n개를 고르게(겹치지 않게) 놓는다. 벽에서 꼬리까지 안쪽에 머문다.
export const gas = (x, y, w, h, n, tail = 8, seed = 1) => {
  const m = PR + 2, cols = Math.max(1, Math.round(Math.sqrt(n * w / h))), rows = Math.ceil(n / cols);
  const cw = (w - 2 * m) / cols, ch = (h - 2 * m) / rows;
  let o = '';
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols), inRow = row === rows - 1 ? n - row * cols : cols, shift = (cols - inRow) * cw / 2;
    const px = x + m + shift + (i % cols + 0.5) * cw + (rnd(seed + i * 3) - 0.5) * Math.max(0, cw - 2 * PR) * 0.6;
    const py = y + m + (row + 0.5) * ch + (rnd(seed + i * 3 + 1) - 0.5) * Math.max(0, ch - 2 * PR) * 0.6;
    let ang = rnd(seed + i * 3 + 2) * Math.PI * 2;
    // 꼬리가 벽 밖으로 나가면 방향을 돌린다
    for (let k = 0; k < 12; k++) { const tx = px - Math.cos(ang) * (PR + tail), ty = py - Math.sin(ang) * (PR + tail); if (tx > x + 2 && tx < x + w - 2 && ty > y + 2 && ty < y + h - 2) break; ang += 0.55; }
    o += particle(px, py, ang, tail);
  }
  return o;
};
// 분동(추)
export const weight = (cx, bottom, w = 30, h = 15, t = '') => rect(cx - 4, bottom - h - 5, 8, 6, '#8a94a3', { sw: 1 }) + rect(cx - w / 2, bottom - h, w, h, METAL, { rx: 2 }) + (t ? L(cx, bottom - h / 2 + 4, t, { size: 11.5 }) : '');
// 벽 두께가 있는 입자 상자. (x, y, w, h)는 속 크기
const WALL = '#cdd9df';
export const tank = (x, y, w, h) => rect(x - 5, y - 5, w + 10, h + 10, WALL, { sw: 1.4, rx: 4 }) + rect(x, y, w, h, GAS, { sw: 1.2 }) + line(x - 2.5, y + 2, x - 2.5, y + h - 2, { c: '#fff', w: 1.6 });
// 실린더: 바닥 가운데 (cx, bottom), 속 너비 w, 기체 높이 hg, 벽 높이 H. 벽과 피스톤에 두께
export const cylinder = (cx, bottom, w, hg, H) => {
  const x = cx - w / 2, t = 6, top = bottom - H;
  return rect(x, bottom - hg, w, hg, GAS, { c: 'none', sw: 0 })
    + poly([[x - t, top], [x, top], [x, bottom], [x + w, bottom], [x + w, top], [x + w + t, top], [x + w + t, bottom + t], [x - t, bottom + t], [x - t, top]], { fill: WALL, w: 1.4 })
    + rect(x + 0.7, bottom - hg - 12, w - 1.4, 12, '#8a94a3', { sw: 1.2, rx: 2 }) + line(x + 3, bottom - hg - 9, x + w - 3, bottom - hg - 9, { c: '#c6ccd4', w: 2 });
};
// 그래프 틀
export const graph = ({ w = 280, h = 210, l = 40, r = 16, t = 28, b = 38, x0 = 0, xm, ym, xs = 1, ys = 10, xl = xs, yl = ys, xname, yname, fs = 11.5 }) => {
  const X = v => l + (v - x0) / (xm - x0) * (w - l - r), Y = v => h - b - v / ym * (h - t - b);
  let o = '';
  const near = (v, s) => Math.abs(v / s - Math.round(v / s)) < 1e-6;
  for (let v = x0; v <= xm + 1e-9; v += xs) { o += line(X(v), Y(0), X(v), Y(ym), { c: GRID, w: 0.8 }); if (near(v, xl) && v !== 0) o += L(X(v), Y(0) + 15, v < 0 ? '−' + -v : v, { size: fs, w: 600 }); }
  for (let v = 0; v <= ym + 1e-9; v += ys) { o += line(X(x0), Y(v), X(xm), Y(v), { c: GRID, w: 0.8 }); if (near(v, yl) && v) o += LE(X(0) - 6, Y(v) + 4, v, { size: fs, w: 600 }); }
  o += line(X(x0), Y(0), X(xm) + 7, Y(0), { w: 1.5 }) + line(X(0), Y(0), X(0), Y(ym) - 7, { w: 1.5 }) + LE(X(0) - 5, Y(0) + 14, '0', { size: fs });
  o += LE(w - 4, h - 5, xname, { size: fs }) + LS(4, 14, yname, { size: fs });
  return { g: o, X, Y };
};
export const curve = (g, f, a, b, o = {}) => poly(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [g.X(x), g.Y(f(x))]; }), { w: 2.6, ...o });
