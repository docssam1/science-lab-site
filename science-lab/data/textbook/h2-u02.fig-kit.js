// 통합과학2 2단원 그림에서 같이 쓰는 도구: 글자·화살표·이름표·그래프·검류계 바늘.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './h2-u02.shots.js';

export { C, svg, txt, SHOTS };
export const put = shots('h2-u02', SHOTS);
export const INK = C.ink, SOFT = C.soft;
export const SUN = '#e58a00', IR = '#c8362b', VAPOR = '#1f6fc0', WARM = '#c92f27', COLD = '#1f56ad', NAVY = '#27344d';
export const PROD = '#2e7d32', CONS = '#b8621b', DECO = '#7b4f96', ABIO = '#3a5f8a', PALE = '#fff8ec';
export const r1 = v => +(+v).toFixed(1);

// 흰 테두리를 두른 글자(그림 위에서도 읽힌다)
export const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="${o.bg ?? '#fff'}" stroke-width="${o.halo ?? 3.6}" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 13, w: 700, ...o })}</g>`;
export const P = (pts, close = false) => 'M' + pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L') + (close ? 'Z' : '');
export const path = (d, { stroke = INK, width = 1.5, fill = 'none', dash = '', cap = 'round' } = {}) => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round" stroke-linecap="${cap}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const line = (x1, y1, x2, y2, o) => path(P([[x1, y1], [x2, y2]]), o);
export const rect = (x, y, w, h, fill = 'none', stroke = 'none', width = 1.2, rx = 0, dash = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const circle = (x, y, r, fill = 'none', stroke = 'none', width = 1.2, dash = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const ellipse = (x, y, rx, ry, fill = 'none', stroke = 'none', width = 1.2, dash = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const dot = (x, y, r = 3, fill = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="1"/>`;
// 이름표 줄: 글자 쪽에서 가리키는 자리까지
export const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { stroke: '#fff', width: 3 }) + line(x1, y1, x2, y2, { stroke: '#3f3a30', width: 1.2 }) + dot(x2, y2, 2.6, '#3f3a30');
// 동그란 기호표
export const tag = (x, y, s, o = {}) => { const size = o.size ?? 14, rr = size * 0.8; return circle(x, y, rr, '#fff', o.color ?? INK, 1.6) + txt(r1(x), r1(y + size * 0.36), s, { size, w: 800, fill: o.color ?? INK }); };
// 네모 이름표
export const chip = (x, y, s, { size = 13, fill = '#fff', stroke = INK, color = INK, w, h } = {}) => {
  const W = w ?? [...s].reduce((a, ch) => a + (ch.charCodeAt(0) > 0x2000 ? 1 : ch === ' ' ? 0.3 : 0.6), 0) * size + 14, H = h ?? size + 10;
  return rect(x - W / 2, y - H / 2, W, H, fill, stroke, 1.4, H / 3) + txt(r1(x), r1(y + size * 0.36), s, { size, w: 800, fill: color });
};
export const head = (x, y, ang, len, color) => {
  const c = Math.cos(ang), s = Math.sin(ang), bx = x - len * c, by = y - len * s, h = len * 0.55;
  return `<path d="${P([[x, y], [bx - h * s, by + h * c], [bx + h * s, by - h * c]], true)}" fill="${color}"/>`;
};
// 곧은 화살표(끝점 = 화살촉 끝)
export const arrow = (x1, y1, x2, y2, { color = INK, width = 2.4, h, dash = '', halo = true } = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), H = h ?? Math.max(8, width * 2.4);
  const ex = x2 - (H - 2) * Math.cos(a), ey = y2 - (H - 2) * Math.sin(a);
  return (halo ? line(x1, y1, ex, ey, { stroke: '#fff', width: width + 2, cap: 'butt' }) : '') + line(x1, y1, ex, ey, { stroke: color, width, dash, cap: 'butt' }) + head(x2, y2, a, H, color);
};
// 굽은 화살표: 2차 베지어(c = 조절점)
export const curve = (x1, y1, cx, cy, x2, y2, { color = INK, width = 2.4, h, dash = '', halo = true } = {}) => {
  const a = Math.atan2(y2 - cy, x2 - cx), H = h ?? Math.max(8, width * 2.4);
  const ex = x2 - (H - 2) * Math.cos(a), ey = y2 - (H - 2) * Math.sin(a);
  const d = `M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(ex)} ${r1(ey)}`;
  return (halo ? path(d, { stroke: '#fff', width: width + 2, cap: 'butt' }) : '') + path(d, { stroke: color, width, dash, cap: 'butt' }) + head(x2, y2, a, H, color);
};
// 속이 찬 굵은 화살표(양을 굵기로 보인다). 끝점 = 화살촉 끝
export const band = (x1, y1, x2, y2, w, { fill = '#ffd68a', stroke = '#a05f00', headW, headL } = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), H = headL ?? Math.min(L * 0.45, Math.max(9, w * 0.55)), hw = headW ?? w / 2 + Math.max(4, w * 0.25);
  const at = (u, v) => [x1 + u * Math.cos(a) - v * Math.sin(a), y1 + u * Math.sin(a) + v * Math.cos(a)];
  return `<path d="${P([at(0, -w / 2), at(L - H, -w / 2), at(L - H, -hw), at(L, 0), at(L - H, hw), at(L - H, w / 2), at(0, w / 2)], true)}" fill="${fill}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>`;
};
// 3D 그림을 상자 안에 넣는다
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
// 3D 그림의 일부분만 잘라 보여 준다(box = [x0,y0,x1,y1], 그림 안 0~1 자리)
export const crop = (name, x, y, w, h, [u0, v0, u1, v1]) => {
  const s = SHOTS[name], sw = s.w * (u1 - u0), sh = s.h * (v1 - v0), k = Math.min(w / sw, h / sh), W = sw * k, H = sh * k, x0 = x + (w - W) / 2, y0 = y + (h - H) / 2;
  const g = `<svg x="${r1(x0)}" y="${r1(y0)}" width="${r1(W)}" height="${r1(H)}" viewBox="${r1(u0 * s.w * 100)} ${r1(v0 * s.h * 100)} ${r1(sw * 100)} ${r1(sh * 100)}" overflow="hidden"><image href="https://docssam1.github.io/science-lab-assets/textbook/h2-u02/${name}.webp" x="0" y="0" width="${r1(s.w * 100)}" height="${r1(s.h * 100)}"/></svg>`;
  return { g, at: a => { const p = s.at[a]; if (!p) throw new Error(name + '에 자리가 없어요: ' + a); return [r1(x0 + (p[0] - u0) / (u1 - u0) * W), r1(y0 + (p[1] - v0) / (v1 - v0) * H)]; } };
};
// 검류계 바늘: pivot에서 tip(0) / left / right
export const needle = (I, pos = 'tip', width = 1.8) => {
  const [px, py] = I.at('pivot'), [tx, ty] = I.at(pos);
  return line(px, py, tx, ty, { stroke: '#c0281e', width }) + circle(px, py, width * 1.2, '#2b2620');
};
// 막대자석(가로 N/S, 세로면 v). cx·cy = 가운데
export const magnet = (cx, cy, w, h, { top = 'N', labels = true, size = 12 } = {}) => {
  const vert = h > w, red = '#d8403a', blue = '#2f6fc4', a = top === 'N' ? red : blue, b = top === 'N' ? blue : red, la = top, lb = top === 'N' ? 'S' : 'N';
  let g = vert ? rect(cx - w / 2, cy - h / 2, w, h / 2, a, '#40201c', 1) + rect(cx - w / 2, cy, w, h / 2, b, '#1c2440', 1) : rect(cx - w / 2, cy - h / 2, w / 2, h, a, '#40201c', 1) + rect(cx, cy - h / 2, w / 2, h, b, '#1c2440', 1);
  if (labels) g += vert ? txt(cx, cy - h / 4 + size * 0.36, la, { size, w: 800, fill: '#fff' }) + txt(cx, cy + h / 4 + size * 0.36, lb, { size, w: 800, fill: '#fff' }) : txt(cx - w / 4, cy + size * 0.36, la, { size, w: 800, fill: '#fff' }) + txt(cx + w / 4, cy + size * 0.36, lb, { size, w: 800, fill: '#fff' });
  return g;
};
// 구름·햇빛
export const sunDisc = (x, y, r = 16) => circle(x, y, r * 1.5, '#fff1c2') + circle(x, y, r, '#ffc52e', '#d98500', 1.4);
export const cloud = (x, y, s = 1, fill = '#eef2f7', stroke = '#8a98ab') => `<path d="M${r1(x - 24 * s)} ${r1(y + 8 * s)}C${r1(x - 34 * s)} ${r1(y + 8 * s)} ${r1(x - 34 * s)} ${r1(y - 8 * s)} ${r1(x - 18 * s)} ${r1(y - 6 * s)}C${r1(x - 16 * s)} ${r1(y - 20 * s)} ${r1(x + 6 * s)} ${r1(y - 20 * s)} ${r1(x + 9 * s)} ${r1(y - 9 * s)}C${r1(x + 22 * s)} ${r1(y - 14 * s)} ${r1(x + 34 * s)} ${r1(y - 2 * s)} ${r1(x + 24 * s)} ${r1(y + 8 * s)}Z" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;

// 그래프 바탕: 눈금·축 이름(축 이름은 위·오른쪽 끝)
export const plot = ({ x, y, w, h, xr, yr, xt = [], yt = [], xlab = '', ylab = '', size = 15, grid = true, fx = v => v, fy = v => v, zero = false }) => {
  const X = v => r1(x + (v - xr[0]) / (xr[1] - xr[0]) * w), Y = v => r1(y + h - (v - yr[0]) / (yr[1] - yr[0]) * h);
  let g = rect(x, y, w, h, '#fff', 'none');
  for (const v of xt) g += (grid ? line(X(v), y, X(v), y + h, { stroke: '#e0d9ca', width: 0.9 }) : '') + txt(X(v), y + h + size + 3, fx(v), { size, w: 600 });
  for (const v of yt) g += (grid ? line(x, Y(v), x + w, Y(v), { stroke: '#e0d9ca', width: 0.9 }) : '') + txt(x - 6, Y(v) + size * 0.36, fy(v), { size, w: 600, anchor: 'end' });
  g += line(x, y - 4, x, y + h, { width: 1.8 }) + line(x, zero ? Y(0) : y + h, x + w + 4, zero ? Y(0) : y + h, { width: 1.8 });
  if (xlab) g += txt(x + w, y + h + 2 * size + 8, xlab, { size, w: 700, anchor: 'end' });
  if (ylab) g += txt(4, y - size * 0.9, ylab, { size, w: 700, anchor: 'start' });
  return { g, X, Y };
};
// 점들을 부드럽게 잇는 곡선(Catmull-Rom)
export const smooth = (pts, o = {}) => {
  const q = [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 1; i < q.length - 2; i++) {
    const [a, b, c, e] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
    d += `C${r1(b[0] + (c[0] - a[0]) / 6)} ${r1(b[1] + (c[1] - a[1]) / 6)} ${r1(c[0] - (e[0] - b[0]) / 6)} ${r1(c[1] - (e[1] - b[1]) / 6)} ${r1(c[0])} ${r1(c[1])}`;
  }
  return path(d, { width: 2.8, ...o });
};
