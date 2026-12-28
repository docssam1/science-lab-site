// 지구과학 3단원 「태양계 천체와 별과 우주의 진화」 그림 도구: 글자·선(phy-u01 것), 3D 그림 놓기, 천체 기호, 스펙트럼, H-R도, 흑체 곡선.
import { C, svg, shots } from '../../textbook/figures.js';
import { SHOTS } from './earth-u03.shots.js';
import { T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, dim, r1, RED, BLUE, GRN, fitQ } from './phy-u01.fig-lib.js';

export { C, svg, SHOTS, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, dim, r1, RED, BLUE, GRN, fitQ };
export const put = shots('earth-u03', SHOTS);
export const PI = Math.PI;
export const SKY = '#070a14', ORANGE = '#d9822b', PURPLE = '#6a4c9c';

let seq = 0;
export const uid = p => `e3${p}${++seq}`;
// 정사각형 3D 그림을 둥근 모서리로 놓는다.
export const shot = (name, x, y, w, { rx = 8, round = false } = {}) => {
  const id = uid('c'), s = SHOTS[name], h = s.h / s.w * w;
  return `<clipPath id="${id}">${round ? `<circle cx="${r1(x + w / 2)}" cy="${r1(y + h / 2)}" r="${r1(Math.min(w, h) / 2)}"/>` : `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}"/>`}</clipPath><g clip-path="url(#${id})">${put.fit(name, x, y, w, h).g}</g>`;
};

// ── 태양·지구·달
export const sunBall = (x, y, r) => {
  const id = uid('s');
  return `<radialGradient id="${id}" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#fff3b0"/><stop offset=".6" stop-color="#ffc53d"/><stop offset="1" stop-color="#ef8a1d"/></radialGradient>`
    + circ(x, y, r, `url(#${id})`, `stroke="#c9741a" stroke-width="1"`);
};
export const earthBall = (x, y, r, { night = 'right' } = {}) => {
  const id = uid('g');
  return `<radialGradient id="${id}" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#1f5fa8"/></radialGradient>`
    + circ(x, y, r, `url(#${id})`, `stroke="#174a85" stroke-width="1"`)
    + path(`M${r1(x - r * 0.55)} ${r1(y - r * 0.35)}q${r1(r * 0.4)} ${r1(-r * 0.4)} ${r1(r * 0.7)} ${r1(-r * 0.05)}q${r1(r * 0.05)} ${r1(r * 0.35)} ${r1(-r * 0.28)} ${r1(r * 0.4)}q${r1(-r * 0.3)} ${r1(r * 0.02)} ${r1(-r * 0.42)} ${r1(-r * 0.35)}z`, { fill: '#5aa35a', c: 'none', w: 0 })
    + (night ? path(night === 'right' ? `M${r1(x)} ${r1(y - r)}a${r} ${r} 0 0 1 0 ${2 * r}z` : `M${r1(x)} ${r1(y - r)}a${r} ${r} 0 0 0 0 ${2 * r}z`, { fill: 'rgba(8,14,35,.5)', c: 'none', w: 0 }) : '');
};
// 달: 햇빛이 오는 쪽(lit: 'left'|'right'|'none')
export const moonBall = (x, y, r, { lit = 'left', fill = '#e6e3da', dark = '#565a66' } = {}) =>
  circ(x, y, r, dark) + (lit === 'none' ? '' : path(lit === 'left' ? `M${r1(x)} ${r1(y - r)}a${r} ${r} 0 0 0 0 ${2 * r}z` : `M${r1(x)} ${r1(y - r)}a${r} ${r} 0 0 1 0 ${2 * r}z`, { fill, c: 'none', w: 0 }))
  + circ(x, y, r, 'none', `stroke="#3a3f4b" stroke-width="1"`);
export const planetDot = (x, y, r, c) => circ(x, y, r, c, `stroke="${C.ink}" stroke-width="1"`);
// 위상이 있는 둥근 천체: 밝은 부분의 비율 k(0~1), 밝은 쪽 side(1 오른쪽, -1 왼쪽)
export const phase = (x, y, r, k, side = 1, { lit = '#f3efdf', dark = '#2a2f3e' } = {}) => {
  const e = r * (1 - 2 * k), sw = side > 0 ? 1 : 0;
  return circ(x, y, r, dark) + path(`M${r1(x)} ${r1(y - r)}A${r} ${r} 0 0 ${sw} ${r1(x)} ${r1(y + r)}A${r1(Math.abs(e)) || 0.01} ${r} 0 0 ${(e > 0 ? 1 - sw : sw)} ${r1(x)} ${r1(y - r)}z`, { fill: lit, c: 'none', w: 0 });
};
export const starShape = (x, y, r, c = '#fff', { spikes = 5 } = {}) => {
  let d = '';
  for (let i = 0; i < spikes * 2; i++) { const a = -PI / 2 + i * PI / spikes, q = i % 2 ? r * 0.45 : r; d += `${i ? 'L' : 'M'}${r1(x + q * Math.cos(a))} ${r1(y + q * Math.sin(a))}`; }
  return path(d + 'z', { fill: c, c: 'none', w: 0 });
};
// 어두운 하늘 배경에 흩은 별
export const night = (x, y, w, h, { n = 60, seed = 3, rx = 8 } = {}) => {
  let o = rect(x, y, w, h, SKY, `rx="${rx}"`), s = seed * 9301 + 49297;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) o += circ(x + 4 + rnd() * (w - 8), y + 4 + rnd() * (h - 8), 0.5 + rnd() * rnd() * 1.4, '#fff', `opacity="${(0.35 + rnd() * 0.55).toFixed(2)}"`);
  return o;
};

// ── 흑체 복사: λ(nm), T(K) → 세기(상대)
export const planck = (nm, T) => { const l = nm * 1e-9; return 1 / (l ** 5 * (Math.exp(1.4388e-2 / (l * T)) - 1)); };
export const curve = (G, f, a, b, c, { w = 2.6, n = 160, dash = '' } = {}) => poly(Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [G.X(x), G.Y(f(x))]; }), { c, w, dash });

// ── 스펙트럼: 파장 380~720 nm
export const wl2col = nm => {
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
  const k = nm < 420 ? 0.45 + 0.55 * (nm - 380) / 40 : nm > 680 ? 0.55 + 0.45 * (720 - nm) / 40 : 1;
  const c = v => Math.round(255 * Math.pow(Math.max(0, v) * k, 0.85));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
};
export const rainbow = (x, y, w, h, { from = 380, to = 720, dim = 0 } = {}) => {
  const id = uid('r');
  let stops = '';
  for (let i = 0; i <= 17; i++) { const nm = from + (to - from) * i / 17; stops += `<stop offset="${(i / 17).toFixed(3)}" stop-color="${wl2col(nm)}"/>`; }
  return `<linearGradient id="${id}">${stops}</linearGradient>` + rect(x, y, w, h, `url(#${id})`) + (dim ? rect(x, y, w, h, '#000', `opacity="${dim}"`) : '');
};
// lines: [파장, 폭(nm), 진하기]
export const spectrum = (x, y, w, h, lines, o = {}) => {
  const { from = 380, to = 720 } = o, X = nm => x + (nm - from) / (to - from) * w;
  let g = rainbow(x, y, w, h, o);
  for (const [nm, wd = 2, k = 0.92] of lines) if (nm > from && nm < to) g += rect(X(nm) - wd / (to - from) * w / 2, y, Math.max(1.1, wd / (to - from) * w), h, '#000', `opacity="${k}"`);
  return g + rect(x, y, w, h, 'none', `stroke="${C.ink}" stroke-width="1"`);
};
export const H_LINES = [[410, 3], [434, 3.5], [486, 4], [656, 4]];
export const SPEC = {
  O: [[420, 2, 0.6], [454, 2.5, 0.75], [469, 2, 0.6], [486, 2, 0.45], [541, 2.5, 0.7]],
  B: [[403, 2, 0.6], [410, 3, 0.55], [434, 3.5, 0.6], [447, 3, 0.85], [471, 2, 0.6], [486, 4, 0.65], [588, 2.5, 0.75], [656, 4, 0.6]],
  A: [[389, 5, 0.9], [397, 5, 0.9], [410, 7, 0.92], [434, 8, 0.93], [486, 9, 0.93], [656, 9, 0.93]],
  F: [[393, 6, 0.85], [397, 5, 0.85], [410, 4, 0.7], [434, 5, 0.75], [486, 5, 0.75], [517, 2, 0.6], [527, 1.5, 0.55], [656, 5, 0.75]],
  G: [[393, 8, 0.95], [397, 8, 0.95], [410, 2, 0.5], [431, 5, 0.75], [438, 1.5, 0.6], [486, 2.5, 0.6], [517, 4, 0.8], [527, 2.5, 0.7], [533, 1.5, 0.6], [589, 3.5, 0.85], [616, 1.5, 0.55], [656, 2.5, 0.65]],
  K: [[393, 10, 0.96], [397, 9, 0.96], [423, 5, 0.85], [431, 6, 0.8], [440, 2, 0.6], [496, 2, 0.6], [517, 5, 0.85], [527, 3, 0.75], [533, 2, 0.65], [545, 1.5, 0.55], [589, 5, 0.9], [616, 2, 0.65], [650, 2, 0.55]],
  M: [[423, 6, 0.85], [455, 9, 0.45], [480, 13, 0.55], [500, 12, 0.65], [517, 6, 0.75], [549, 11, 0.6], [589, 6, 0.9], [620, 14, 0.62], [670, 16, 0.6], [706, 16, 0.68]],
};
export const starColor = T => T >= 30000 ? '#8fb2ff' : T >= 10000 ? '#b8ccff' : T >= 7500 ? '#eef2ff' : T >= 6000 ? '#fff8e8' : T >= 5200 ? '#ffe9a8' : T >= 3900 ? '#ffc478' : '#ff8d62';

// ── H-R도: 가로 표면 온도(로그, 왼쪽이 높음), 세로 광도(태양=1, 로그). 분광형 눈금
export function hr({ x0 = 56, y0 = 268, w = 300, h = 236, Tmax = 40000, Tmin = 2500, Lmin = -4, Lmax = 6, spectral = true, yt = [-4, -2, 0, 2, 4, 6], xname = '표면 온도(K)', yname = '광도(태양 = 1)', temps = [30000, 10000, 6000, 3000], size = 12 } = {}) {
  const X = T => x0 + (Math.log10(Tmax) - Math.log10(T)) / (Math.log10(Tmax) - Math.log10(Tmin)) * w;
  const Y = l => y0 - (l - Lmin) / (Lmax - Lmin) * h;
  let g = rect(x0, y0 - h, w, h, '#fff');
  const sup = e => e === 0 ? '1' : e === 2 ? '100' : e === -2 ? '0.01' : `10<tspan dy="-4.5" font-size="${size - 1}">${e < 0 ? '−' + -e : e}</tspan>`;
  for (const e of yt) g += line(x0, Y(e), x0 + w, Y(e), { c: '#e6dfcc', w: 0.9 }) + TE(x0 - 6, Y(e) + size * 0.36, sup(e), { size, w: 600 });
  for (const t of temps) g += line(X(t), y0, X(t), y0 + 4, { w: 1.1 }) + T(X(t), y0 + size + 5, t.toLocaleString('en-US'), { size, w: 600 });
  if (spectral) for (const [n, a, b] of [['O', 40000, 28000], ['B', 28000, 10000], ['A', 10000, 7500], ['F', 7500, 6000], ['G', 6000, 5200], ['K', 5200, 3700], ['M', 3700, 2500]]) {
    g += rect(X(a), y0 - h - 17, X(b) - X(a), 15, starColor(b + 1), `stroke="${C.ink}" stroke-width=".8"`) + T((X(a) + X(b)) / 2, y0 - h - 5, n, { size: size - 0.5, halo: '' });
  }
  g += rect(x0, y0 - h, w, h, 'none', `stroke="${C.ink}" stroke-width="1.3"`);
  g += TE(x0 + w, y0 + 2 * size + 10, xname, { size }) + TS(x0 - 50, y0 - h - (spectral ? 24 : 15), yname, { size });
  return { g, X, Y, H: y0 + 2 * size + 16, W: x0 + w + 14 };
}
// 주계열(질량-광도): [온도, log 광도]
export const MS = [[38000, 5.3], [30000, 4.4], [20000, 3.4], [10000, 1.7], [8000, 1.0], [6500, 0.45], [5780, 0], [4800, -0.55], [3700, -1.3], [3000, -2.3], [2700, -2.9]];
export const band = (G, pts, c, w = 16, op = 0.35) => `<path d="M${pts.map(([t, l]) => r1(G.X(t)) + ' ' + r1(G.Y(l))).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
export const blob = (G, t, l, rx, ry, rot, c, op = 0.35) => `<ellipse cx="${r1(G.X(t))}" cy="${r1(G.Y(l))}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${r1(G.X(t))} ${r1(G.Y(l))})" fill="${c}" opacity="${op}"/>`;
export const track = (G, pts, c, { w = 2.6, head = 9, dash = '' } = {}) => {
  const P = pts.map(([t, l]) => [G.X(t), G.Y(l)]);
  const [a, b] = P.slice(-2), n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return poly(P.slice(0, -1), { c, w, dash }) + A(a[0], a[1], b[0], b[1], { c, w, head, dash });
};
