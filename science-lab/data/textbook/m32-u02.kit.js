// 중3-2 2단원 「생식과 유전」 그림 공용 도구: 3D 사진 놓기, 이름표, 화살표, 그래프, 가계도.
import { C, svg, shots } from '../../textbook/figures.js';
import { SHOTS } from './m32-u02.shots.js';

export { svg, SHOTS };
export const put = shots('m32-u02', SHOTS);
export const INK = C.ink, SOFT = C.soft, LEAD = '#3f382c';
export const RED = '#b5271f';
export const DAD = '#1f6b47', MOM = '#c8612b';
export const r1 = v => +(+v).toFixed(1);

export const T = (x, y, s, { size = 14, w = 700, fill = INK, anchor = 'middle', halo = 3.5 } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}"${halo ? ` stroke="#fff" stroke-width="${halo}" stroke-linejoin="round" style="paint-order:stroke"` : ''}>${s}</text>`;
export const P = (pts, close = false) => 'M' + pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L') + (close ? 'Z' : '');
export const path = (d, { stroke = INK, width = 1.6, fill = 'none', dash = '' } = {}) =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const line = (x1, y1, x2, y2, o) => path(P([[x1, y1], [x2, y2]]), o);
export const rect = (x, y, w, h, fill = 'none', stroke = 'none', width = 1.4, rx = 0) =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
export const circle = (x, y, r, fill = 'none', stroke = 'none', width = 1.4) =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;

export const head = (x, y, ang, len, color) => {
  const c = Math.cos(ang), s = Math.sin(ang), bx = x - len * c, by = y - len * s, h = len * 0.55;
  return `<path d="${P([[x, y], [bx - h * s, by + h * c], [bx + h * s, by - h * c]], true)}" fill="${color}" stroke="#fff" stroke-width=".8"/>`;
};
export const route = (pts, { color = INK, width = 2.6, h = 11, dash = '' } = {}) => {
  const [a, b] = pts.slice(-2), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const end = [b[0] - (h - 2) * Math.cos(ang), b[1] - (h - 2) * Math.sin(ang)];
  return path(P([...pts.slice(0, -1), end]), { stroke: color, width, dash }) + head(b[0], b[1], ang, h, color);
};
export const arrow = (x1, y1, x2, y2, o) => route([[x1, y1], [x2, y2]], o);

// 지시선: 물건의 점 p에서 (x, y)까지. 끝은 점.
export const lead = (p, x, y) => line(x, y, p[0], p[1], { stroke: '#fff', width: 3.4 }) + line(x, y, p[0], p[1], { stroke: LEAD, width: 1.3 }) + circle(p[0], p[1], 2.9, LEAD, '#fff', 1.1);
// 아주 작은 기관(뇌하수체)은 가리지 않게, 가장자리에 작은 점만 댄다.
export const tip = (p, x, y) => line(x, y, p[0], p[1], { stroke: '#fff', width: 2.8 }) + line(x, y, p[0], p[1], { stroke: LEAD, width: 1.2 }) + circle(p[0], p[1], 1.7, LEAD, '#fff', .7);
// 이름표: anchor가 start면 글 왼쪽에서, end면 글 오른쪽에서, middle이면 위나 아래에서 선이 나간다.
export const lab = (p, x, y, s, { anchor = 'start', size = 14, fill = INK, w = 700 } = {}) => {
  // 선이 글자를 지나가지 않게, 가리키는 점에서 가까운 글 가장자리에 선을 댄다.
  const tw = [...s].reduce((n, c) => n + (c === ' ' ? 0.28 : /[\x00-\x7f]/.test(c) ? 0.56 : 0.9), 0) * size;
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - tw : x - tw / 2, x1 = x0 + tw;
  const end = p[0] < x0 - 4 ? [x0 - 4, y - size * 0.35] : p[0] > x1 + 4 ? [x1 + 4, y - size * 0.35] : [Math.max(x0 + 8, Math.min(x1 - 8, p[0])), p[1] > y ? y + 5 : y - size * 0.9];
  return lead(p, end[0], end[1]) + T(x, y, s, { size, anchor, fill, w });
};
// 기호 동그라미와 지시선
export const badge = (x, y, t, size = 14) => circle(x, y, size * 0.78, '#fff', INK, 1.5) + T(x, y + size * 0.36, t, { size, halo: 0 });
export const mark = (p, x, y, t, size = 14) => lead(p, x, y) + badge(x, y, t, size);

// 사진을 네모 안에 맞추어 놓는다.
// uv(u, v)는 그림 안 0~1 자리를 화면 좌표로 바꾼다(자리표에 없는 점을 가리킬 때).
export const img = (name, x, y, w, h) => {
  const s = SHOTS[name], k = Math.min(w / s.w, h / s.h);
  return { ...put.fit(name, x, y, w, h), uv: (u, v) => [r1(x + (w - s.w * k) / 2 + u * s.w * k), r1(y + (h - s.h * k) / 2 + v * s.h * k)] };
};
let cid = 0;
// 사진의 일부(0~1)만 잘라 네모에 채운다. at(자리)도 함께 준다.
export const crop = (name, [u0, v0, u1, v1], x, y, w, h) => {
  const s = SHOTS[name], cw = (u1 - u0) * s.w, ch = (v1 - v0) * s.h, k = Math.min(w / cw, h / ch);
  const ow = cw * k, oh = ch * k, x0 = x + (w - ow) / 2, y0 = y + (h - oh) / 2, id = 'm32u2c' + (++cid);
  return {
    g: `<defs><clipPath id="${id}"><rect x="${r1(x0)}" y="${r1(y0)}" width="${r1(ow)}" height="${r1(oh)}"/></clipPath></defs><g clip-path="url(#${id})"><image href="https://docssam1.github.io/science-lab-assets/textbook/m32-u02/${name}.webp" x="${r1(x0 - u0 * s.w * k)}" y="${r1(y0 - v0 * s.h * k)}" width="${r1(s.w * k)}" height="${r1(s.h * k)}"/></g>`,
    at: a => [r1(x0 + (s.at[a][0] - u0) * s.w * k), r1(y0 + (s.at[a][1] - v0) * s.h * k)],
  };
};
// 사진의 일부를 잘라 폭·높이에 맞추되 가운데 점 (cx, cy)에 놓는다.
export const cropAt = (name, uv, cx, cy, w, h) => crop(name, uv, cx - w / 2, cy - h / 2, w, h);
// 모서리를 둥글린 장면 사진
export const scene = (name, x, y, w, h, rx = 8) => {
  const p = put.fit(name, x, y, w, h), s = SHOTS[name], k = Math.min(w / s.w, h / s.h), ow = s.w * k, oh = s.h * k, id = 'm32u2s' + (++cid);
  return { g: `<defs><clipPath id="${id}"><rect x="${r1(x + (w - ow) / 2)}" y="${r1(y + (h - oh) / 2)}" width="${r1(ow)}" height="${r1(oh)}" rx="${rx}"/></clipPath></defs><g clip-path="url(#${id})">${p.g}</g>`, at: p.at };
};
export const box = (x, y, w, h, fill = '#fbfaf6', stroke = '#8d836c') => rect(x, y, w, h, fill, stroke, 1.4, 7);
// 네모 안에 줄 글
export const card = (x, y, w, h, lines, { size = 13, fill = '#fbfaf6', stroke = '#8d836c', color = INK } = {}) =>
  box(x, y, w, h, fill, stroke) + lines.map((s, i) => T(x + w / 2, y + h / 2 + size * 0.36 + (i - (lines.length - 1) / 2) * size * 1.25, s, { size, halo: 0, fill: color })).join('');

// 꺾은선그래프 틀
export const plot = ({ x, y, w, h, xr, yr, xt = [], yt = [], xlab = '', ylab = '', size = 12, grid = true }) => {
  const X = v => r1(x + (v - xr[0]) / (xr[1] - xr[0]) * w), Y = v => r1(y + h - (v - yr[0]) / (yr[1] - yr[0]) * h);
  let g = rect(x, y, w, h, '#fff');
  if (grid) { for (const v of xt) g += line(X(v), y, X(v), y + h, { stroke: '#ddd5c4', width: 1 }); for (const v of yt) g += line(x, Y(v), x + w, Y(v), { stroke: '#ddd5c4', width: 1 }); }
  for (const v of xt) g += line(X(v), y + h, X(v), y + h + 4) + T(X(v), y + h + size + 4, v, { size, w: 600, halo: 0 });
  for (const v of yt) g += line(x - 4, Y(v), x, Y(v)) + T(x - 6, Y(v) + size * 0.35, v, { size, w: 600, anchor: 'end', halo: 0 });
  g += line(x, y, x, y + h, { width: 1.8 }) + line(x, y + h, x + w, y + h, { width: 1.8 });
  if (xlab) g += T(x + w, y + h + 2 * size + 8, xlab, { size, anchor: 'end', halo: 0 });
  if (ylab) g += T(3, y - 9, ylab, { size, anchor: 'start', halo: 0 });
  return { g, X, Y };
};
// 값 그대로의 점을 곧은 선으로 잇는다.
export const series = (G, xs, ys, { color = INK, width = 2.6, dash = '', shape = 'dot' } = {}) => {
  const q = xs.map((v, i) => [G.X(v), G.Y(ys[i])]);
  return path(P(q), { stroke: color, width, dash }) + q.map(([a, b]) => shape === 'dot' ? circle(a, b, 3.6, color, '#fff', 1) : shape === 'open' ? circle(a, b, 3.6, '#fff', color, 2) : rect(a - 3.3, b - 3.3, 6.6, 6.6, color, '#fff', 1)).join('');
};

// ── 가계도. people: [{ n, s: 'm'|'f', x, y, on(색칠), sub(기호 아래 글) }], couples: [[왼쪽 n, 오른쪽 n, [자녀 n]]]
export const PED_ON = '#4a4034';
export const pedigree = (people, couples, { S = 40, fs = 18 } = {}) => {
  const by = Object.fromEntries(people.map(p => [p.n, p]));
  let g = '';
  for (const [a, b, kids = []] of couples) {
    const A = by[a], B = by[b], mx = (A.x + B.x) / 2;
    g += line(A.x, A.y, B.x, B.y, { width: 2 });
    if (kids.length) {
      const K = kids.map(k => by[k]), sy = (A.y + K[0].y) / 2 + 2, xs = [mx, ...K.map(k => k.x)];
      g += line(mx, A.y, mx, sy, { width: 2 }) + line(Math.min(...xs), sy, Math.max(...xs), sy, { width: 2 });
      for (const k of K) g += line(k.x, sy, k.x, k.y - S / 2, { width: 2 });
    }
  }
  for (const p of people) {
    const fill = p.q ? '#fff' : p.on ? PED_ON : '#fff';
    g += p.s === 'm' ? rect(p.x - S / 2, p.y - S / 2, S, S, fill, INK, 2.2) : circle(p.x, p.y, S / 2, fill, INK, 2.2);
    if (p.q) g += T(p.x, p.y + fs * 0.4, '?', { size: fs * 1.2, halo: 0 });
    g += T(p.x + S / 2 + 3, p.y - S / 2 + fs * 0.3, p.n, { size: fs, anchor: 'start' });
    if (p.sub) g += T(p.x, p.y + S / 2 + fs * 1.05, p.sub, { size: fs, w: 700 });
  }
  return g;
};

// 핵 1개(세포 1개)의 DNA 상대량 그래프. pts: [[시간, 값]]
export const dnaGraph = ({ x, y, w, h, xr, pts, size = 14, color = INK, ylab = 'DNA 상대량', xlab = '시간' }) => {
  const X = v => r1(x + (v - xr[0]) / (xr[1] - xr[0]) * w), Y = v => r1(y + h - v / 4.5 * h);
  let g = rect(x, y, w, h, '#fff');
  for (const v of [1, 2, 3, 4]) g += line(x, Y(v), x + w, Y(v), { stroke: '#ddd5c4', width: 1 });
  for (const v of [0, 1, 2, 3, 4]) g += line(x - 4, Y(v), x, Y(v)) + T(x - 8, Y(v) + size * 0.35, v, { size, anchor: 'end', halo: 0 });
  g += line(x, y, x, y + h, { width: 1.8 }) + line(x, y + h, x + w, y + h, { width: 1.8 });
  g += path(P(pts.map(p => [X(p[0]), Y(p[1])])), { stroke: color, width: 3.2 });
  g += T(4, y - 10, ylab, { size, anchor: 'start', halo: 0 });
  if (xlab) g += T(x + w, y - 10, xlab + ' →', { size, anchor: 'end', halo: 0 });
  return { g, X, Y };
};
