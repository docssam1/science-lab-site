// 중3-1 2단원 「날씨와 기후변화」 그림 공용 도구: 글자·화살표, 그래프 눈금, 지도, 일기도 기호.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m31-u02.shots.js';

export { C, svg, txt };
export const put = shots('m31-u02', SHOTS);
export const INK = C.ink, SOFT = C.soft;
export const WARM = '#c92f27', COLD = '#1f56ad', PURPLE = '#7a3f98', SUN = '#d98e04';
export const COOLFILL = '#cfe2f7', WARMFILL = '#fbdcb8';
export const r1 = v => +(+v).toFixed(1);
export const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="${o.halo ?? 4}" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 18, w: 700, ...o })}</g>`;
export const TS = (x, y, s, o = {}) => T(x, y, s, { ...o, anchor: 'start' });
export const TE = (x, y, s, o = {}) => T(x, y, s, { ...o, anchor: 'end' });
export const P = (pts, close = false) => 'M' + pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L') + (close ? 'Z' : '');
export const path = (d, { stroke = INK, width = 1.6, fill = 'none', dash = '', op = 1 } = {}) => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${op < 1 ? ` opacity="${op}"` : ''}/>`;
export const line = (x1, y1, x2, y2, o) => path(P([[x1, y1], [x2, y2]]), o);
export const rect = (x, y, w, h, fill = 'none', stroke = 'none', width = 1.2, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
export const circle = (x, y, r, fill = 'none', stroke = 'none', width = 1.4) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
export const dot = (x, y, r = 4, fill = INK) => circle(x, y, r, fill, '#fff', 1.2);
export const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { stroke: '#3f382c', width: 1.2 }) + dot(x2, y2, 2.8, '#3f382c');
export const head = (x, y, ang, len, color) => {
  const c = Math.cos(ang), s = Math.sin(ang), bx = x - len * c, by = y - len * s, h = len * 0.55;
  return `<path d="${P([[x, y], [bx - h * s, by + h * c], [bx + h * s, by - h * c]], true)}" fill="${color}" stroke="#fff" stroke-width=".8"/>`;
};
export const arrow = (x1, y1, x2, y2, { color = INK, width = 2.8, h = 11, dash = '' } = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return line(x1, y1, x2 - (h - 2) * Math.cos(a), y2 - (h - 2) * Math.sin(a), { stroke: color, width, dash }) + head(x2, y2, a, h, color);
};
// 굵기가 값에 비례하는 넓은 화살표
export const band = (x1, y1, x2, y2, w, fill, stroke = INK) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), H = Math.min(L * 0.4, w * 0.45 + 9), k = w / 2;
  const at = (u, v) => [x1 + u * Math.cos(a) - v * Math.sin(a), y1 + u * Math.sin(a) + v * Math.cos(a)];
  return path(P([at(0, -k), at(L - H, -k), at(L - H, -k - 6), at(L, 0), at(L - H, k + 6), at(L - H, k), at(0, k)], true), { fill, stroke, width: 1.3 });
};
// 점을 지나는 부드러운 곡선(Catmull-Rom)
export const smoothPts = (pts, n = 14) => {
  const q = [pts[0], ...pts, pts[pts.length - 1]], out = [];
  for (let i = 1; i < q.length - 2; i++) {
    const [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(k => 0.5 * (2 * b[k] + (-a[k] + c[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * t3)));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
export const curve = (pts, o = {}) => path(P(smoothPts(pts)), o);

// 그래프: x·y 범위와 눈금. 눈금 글자 크기를 정해 그린다.
export const plot = ({ x, y, w, h, xr, yr, xt = [], yt = [], xlab = '', ylab = '', size = 17, grid = true, fx = v => v, fy = v => v, xg, yg }) => {
  const X = v => r1(x + (v - xr[0]) / (xr[1] - xr[0]) * w), Y = v => r1(y + h - (v - yr[0]) / (yr[1] - yr[0]) * h);
  const neg = v => String(v).replace(/^-/, '−');
  let g = rect(x, y, w, h, '#fff');
  if (grid) { for (const v of (xg || xt)) g += line(X(v), y, X(v), y + h, { stroke: '#d8d0bf', width: 1 }); for (const v of (yg || yt)) g += line(x, Y(v), x + w, Y(v), { stroke: '#d8d0bf', width: 1 }); }
  for (const v of xt) g += line(X(v), y + h, X(v), y + h + 4) + txt(X(v), y + h + size + 4, neg(fx(v)), { size, w: 600 });
  for (const v of yt) g += line(x - 4, Y(v), x, Y(v)) + txt(x - 7, r1(Y(v) + size * 0.35), neg(fy(v)), { size, w: 600, anchor: 'end' });
  g += line(x, y, x, y + h, { width: 2 }) + line(x, y + h, x + w, y + h, { width: 2 });
  if (xlab) g += txt(x + w, y + h + 2 * size + 9, xlab, { size, w: 700, anchor: 'end' });
  if (ylab) g += txt(3, y - size * 0.7, ylab, { size, w: 700, anchor: 'start' });
  return { g, X, Y };
};
export const pts = (G, list) => list.map(([a, b]) => [G.X(a), G.Y(b)]);

// 지도: m31-u03에서 만든 실제 해안선 지도(정거원통도법)를 잘라 넣고 옅게 덮는다. p(경도, 위도) → 그림 좌표.
const EXT = {
  mapKoreaWide: ['m31-u03/mapKoreaWide.webp', 108, 156, 27, 50, 1.266],
  mapPacific: ['m31-u03/mapPacific.webp', 105, 260, -5, 65, 1.25],
  mapAtlantic: ['m31-u02/mapAtlantic.webp', -95, 15, -5, 65, 1.25],
};
let cid = 0;
export const map = (name, { x = 0, y = 0, w, h, lonW, lonE, latMid, fade = 0.45 }) => {
  const [file, a, b, s, n, f] = EXT[name], kx = w / (lonE - lonW), ky = kx * f, latN = latMid + h / ky / 2;
  const p = (lon, lat) => [r1(x + (lon - lonW) * kx), r1(y + (latN - lat) * ky)];
  const g = `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden"><image href="https://docssam1.github.io/science-lab-assets/textbook/${file}" x="${r1((a - lonW) * kx)}" y="${r1((latN - n) * ky)}" width="${r1((b - a) * kx)}" height="${r1((n - s) * ky)}" preserveAspectRatio="none"/></svg>`
    + rect(x, y, w, h, `rgba(255,255,255,${fade})`, '#6b6150', 1.4);
  return { g, p, latN, latS: latN - h / ky };
};
export const clip = (x, y, w, h, body) => { const id = 'm32c' + (++cid); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${body}</g>`; };

// 전선: 지나가는 점들, type = cold | warm | stat | occl | iso, side = 기호를 붙이는 쪽(진행 방향, +1 또는 −1).
export const front = (points, type, side = 1, { r = 8, step = 30, width = 3.2 } = {}) => {
  const q = smoothPts(points, 24), len = [0];
  for (let i = 1; i < q.length; i++) len.push(len[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  const at = s => { let i = 1; while (i < q.length - 1 && len[i] < s) i++; const a = q[i - 1], b = q[i], t = (s - len[i - 1]) / ((len[i] - len[i - 1]) || 1), ang = Math.atan2(b[1] - a[1], b[0] - a[0]); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, ang]; };
  const color = { cold: COLD, warm: WARM, stat: INK, occl: PURPLE, iso: INK }[type];
  let g = path(P(q), { stroke: color, width: type === 'iso' ? 2 : width });
  if (type === 'iso') return g;
  const total = len[len.length - 1], n = Math.max(1, Math.floor((total - 8) / step));
  const start = (total - (n - 1) * step) / 2;
  for (let i = 0; i < n; i++) {
    const [px, py, ang] = at(start + i * step);
    const kind = type === 'stat' ? (i % 2 ? 'warm' : 'cold') : type === 'occl' ? (i % 2 ? 'warm' : 'cold') : type;
    const sd = type === 'stat' && i % 2 ? -side : side;
    const c = Math.cos(ang), s = Math.sin(ang), nx = -s * sd, ny = c * sd;
    const col = type === 'occl' ? PURPLE : kind === 'cold' ? COLD : WARM;
    if (kind === 'cold') g += path(P([[px - r * c, py - r * s], [px + nx * r * 1.45, py + ny * r * 1.45], [px + r * c, py + r * s]], true), { fill: col, stroke: col, width: 1 });
    else g += `<path d="M${r1(px - r * c)} ${r1(py - r * s)}A${r} ${r} 0 0 ${sd > 0 ? 0 : 1} ${r1(px + r * c)} ${r1(py + r * s)}Z" fill="${col}" stroke="${col}" stroke-width="1"/>`;
  }
  return g;
};
// 등압선 고리
export const oval = (cx, cy, rx, ry, rot = 0, o = {}) => `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" transform="rotate(${rot} ${r1(cx)} ${r1(cy)})" fill="none" stroke="${o.stroke || '#40382b'}" stroke-width="${o.width || 1.8}"/>`;
// 북반구 고기압·저기압의 지표 바람(휘어진 화살표). turn > 0이면 바깥으로 갈수록 시계 방향으로 돈다(화면 좌표).
export const spiral = (cx, cy, r0, r1_, { turn = 1, inward = false, n = 5, phase = -90, color = INK, width = 2.8, h = 11 } = {}) => {
  let g = '';
  for (let i = 0; i < n; i++) {
    const base = (phase + 360 / n * i) * Math.PI / 180, q = [];
    for (let j = 0; j <= 12; j++) { const t = j / 12, a = base + turn * 1.25 * t, r = r0 + (r1_ - r0) * t; q.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    if (inward) q.reverse();
    const e = q[q.length - 1], b = q[q.length - 2], ang = Math.atan2(e[1] - b[1], e[0] - b[0]);
    g += path(P(q.slice(0, -1)), { stroke: color, width }) + head(e[0] + 3 * Math.cos(ang), e[1] + 3 * Math.sin(ang), ang, h, color);
  }
  return g;
};
