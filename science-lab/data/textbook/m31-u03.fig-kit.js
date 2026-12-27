// 중3-1 3단원 그림에서 같이 쓰는 도구: 글자·화살표·해류 곡선·지도 좌표·그래프 눈금.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m31-u03.shots.js';

export { C, svg, txt };
export const put = shots('m31-u03', SHOTS);
export const WARM = '#c92f27', COLD = '#1f56ad', NAVY = '#27344d', AIR = '#c9781a', INK = C.ink, SOFT = C.soft;
export const r1 = v => +(+v).toFixed(1);
export const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="${o.halo ?? 3.6}" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 15, w: 700, ...o })}</g>`;
export const P = (pts, close = false) => 'M' + pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L') + (close ? 'Z' : '');
export const path = (d, { stroke = INK, width = 1.5, fill = 'none', dash = '' } = {}) => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const line = (x1, y1, x2, y2, o) => path(P([[x1, y1], [x2, y2]]), o);
export const rect = (x, y, w, h, fill = 'none', stroke = 'none', width = 1.2, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
export const dot = (x, y, r = 3.4, fill = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="1"/>`;
export const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { stroke: '#4a4336', width: 1.1 }) + dot(x2, y2, 2.4, '#4a4336');
export const tag = (x, y, s, o = {}) => { const size = o.size ?? 15, r = size * 0.82; return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` + txt(r1(x), r1(y + size * 0.35), s, { size, w: 800 }); };
export const head = (x, y, ang, len, color) => {
  const c = Math.cos(ang), s = Math.sin(ang), bx = x - len * c, by = y - len * s, h = len * 0.55;
  return `<path d="${P([[x, y], [bx - h * s, by + h * c], [bx + h * s, by - h * c]], true)}" fill="${color}" stroke="#fff" stroke-width=".8"/>`;
};
// 곧은 화살표(끝점 = 화살촉 끝)
export const arrow = (x1, y1, x2, y2, { color = INK, width = 2.4, h = 10, dash = '' } = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return line(x1, y1, x2 - (h - 2) * Math.cos(a), y2 - (h - 2) * Math.sin(a), { stroke: color, width, dash }) + head(x2, y2, a, h, color);
};
// 여러 점을 부드럽게 잇는 화살표(해류). 흰 테두리를 둘러 지도 위에서도 잘 보이게 한다.
export const flow = (pts, { color = NAVY, width = 4, dash = '', h = 13 } = {}) => {
  const q = [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`, c2;
  for (let i = 1; i < q.length - 2; i++) {
    const [a, b, c, e] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]; c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(c[0])} ${r1(c[1])}`;
  }
  const end = pts[pts.length - 1], ang = Math.atan2(end[1] - c2[1], end[0] - c2[0]);
  const tip = [end[0] + h * 0.7 * Math.cos(ang), end[1] + h * 0.7 * Math.sin(ang)];
  return path(d, { stroke: '#fff', width: width + 2.6 }) + path(d, { stroke: color, width, dash }) + head(tip[0], tip[1], ang, h, color);
};
// 바람: 속이 빈 굵은 화살표(해류와 모양이 다르다)
export const wind = (x1, y1, x2, y2, w = 15) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), H = w * 1.1, k = w / 2;
  const at = (u, v) => [x1 + u * Math.cos(a) - v * Math.sin(a), y1 + u * Math.sin(a) + v * Math.cos(a)];
  return `<path d="${P([at(0, -k * 0.6), at(L - H, -k * 0.6), at(L - H, -k * 1.25), at(L, 0), at(L - H, k * 1.25), at(L - H, k * 0.6), at(0, k * 0.6)], true)}" fill="#ffe3b5" stroke="#8a5208" stroke-width="1.5" stroke-linejoin="round"/>`;
};

// 지도: 3D 지도 그림(정거 원통 도법)에서 lonW~lonE, latMid 둘레를 잘라 (x, y, w, h)에 넣는다. p(경도, 위도)는 그림 좌표.
const EXT = { mapPacific: [105, 260, -5, 65, 1.25], mapKorea: [117, 144, 27, 50, 1.266], mapEastSea: [125.5, 143, 33, 46, 1.266], mapPacificTall: [118, 240, -45, 72, 1.25] };
export const map = (name, { x = 0, y = 0, w, h, lonW, lonE, latMid }) => {
  const [a, b, s, n, f] = EXT[name], kx = w / (lonE - lonW), ky = kx * f, latN = latMid + h / ky / 2;
  const p = (lon, lat) => [r1(x + (lon - lonW) * kx), r1(y + (latN - lat) * ky)];
  const g = `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden"><image href="https://docssam1.github.io/science-lab-assets/textbook/m31-u03/${name}.webp" x="${r1((a - lonW) * kx)}" y="${r1((latN - n) * ky)}" width="${r1((b - a) * kx)}" height="${r1((n - s) * ky)}" preserveAspectRatio="none"/></svg>` + rect(x, y, w, h, 'none', '#6b6150', 1.2);
  return { g, p, pts: list => list.map(q => p(q[0], q[1])), latN, latS: latN - h / ky };
};

// 그래프 바탕: 눈금·축 이름. 깊이 그래프는 xTop, yDown.
export const plot = ({ x, y, w, h, xr, yr, xt = [], yt = [], xlab = '', ylab = '', xTop = false, yDown = false, size = 15, grid = true, fx = v => v, fy = v => v }) => {
  const X = v => r1(x + (v - xr[0]) / (xr[1] - xr[0]) * w);
  const Y = v => r1(yDown ? y + (v - yr[0]) / (yr[1] - yr[0]) * h : y + h - (v - yr[0]) / (yr[1] - yr[0]) * h);
  const base = xTop ? y : y + h;
  let g = rect(x, y, w, h, '#fff', 'none');
  for (const v of xt) g += (grid ? line(X(v), y, X(v), y + h, { stroke: '#dcd5c6', width: 0.9 }) : '') + txt(X(v), xTop ? y - 6 : y + h + size + 3, fx(v), { size, w: 600, fill: INK });
  for (const v of yt) g += (grid ? line(x, Y(v), x + w, Y(v), { stroke: '#dcd5c6', width: 0.9 }) : '') + txt(x - 6, Y(v) + size * 0.35, fy(v), { size, w: 600, anchor: 'end' });
  g += line(x, y, x, y + h, { width: 1.8 }) + line(x, base, x + w, base, { width: 1.8 });
  if (xlab) g += txt(x + w, xTop ? y - size - 11 : y + h + 2 * size + 9, xlab, { size, w: 700, anchor: 'end' });
  if (ylab) g += txt(4, yDown ? y + h + size + 6 : y - size * 0.8, ylab, { size, w: 700, anchor: 'start' });
  return { g, X, Y };
};
export const series = (G, pts, { color = INK, width = 2.8, dash = '', marks = false, mark = 'o' } = {}) => path(P(pts.map(([a, b]) => [G.X(a), G.Y(b)])), { stroke: color, width, dash })
  + (marks ? pts.map(([a, b]) => mark === 's' ? rect(G.X(a) - 3.6, G.Y(b) - 3.6, 7.2, 7.2, '#fff', color, 2) : `<circle cx="${G.X(a)}" cy="${G.Y(b)}" r="3.6" fill="${color}"/>`).join('') : '');
