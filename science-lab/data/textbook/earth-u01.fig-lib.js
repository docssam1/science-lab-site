// 지구과학 1단원 「대기와 해양의 상호작용」 그림 도구: 글자·선(phy-u01 것), 지도·해류(m31-u03 것),
// 해수의 밀도·T-S도·깊이 그래프·등압선·전선 기호·위성 영상. 3D 그림은 earth-u01.shots.js.
import { C, svg, shots } from '../../textbook/figures.js';
import { SHOTS } from './earth-u01.shots.js';
import { T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, F, tag, pill, graph, dim, r1, RED, BLUE, GRN, fitQ, str } from './phy-u01.fig-lib.js';
import { map, flow, wind } from './m31-u03.fig-kit.js';

export { C, svg, SHOTS, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, F, tag, pill, graph, dim, r1, RED, BLUE, GRN, fitQ, str, map, flow, wind };
export const put = shots('earth-u01', SHOTS);
export const WARM = '#c92f27', COLD = '#1f56ad', NAVY = '#27344d';
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put(name, x + s.at.c[0] * w, y + s.at.c[1] * s.h * w / s.w, w / s.w); };
export const imgH = (name, w) => SHOTS[name].h * w / SHOTS[name].w;
export const fit = (name, x, y, w, h) => put.fit(name, x, y, w, h);

// ── 해수의 밀도(해수면 기압, 국제 해수 상태 방정식 1980). 결과는 σ = 밀도(kg/m³) − 1000
export const sigma = (S, t) => {
  const rw = 999.842594 + 6.793952e-2 * t - 9.095290e-3 * t ** 2 + 1.001685e-4 * t ** 3 - 1.120083e-6 * t ** 4 + 6.536332e-9 * t ** 5;
  const a = 8.24493e-1 - 4.0899e-3 * t + 7.6438e-5 * t ** 2 - 8.2467e-7 * t ** 3 + 5.3875e-9 * t ** 4;
  const b = -5.72466e-3 + 1.0227e-4 * t - 1.6546e-6 * t ** 2;
  return rw + a * S + b * S ** 1.5 + 4.8314e-4 * S * S - 1000;
};
const tOf = (S, sg) => { let lo = -3, hi = 40; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (sigma(S, m) > sg) lo = m; else hi = m; } return (lo + hi) / 2; };

// ── 수온-염분도: 가로 염분, 세로 수온, 등밀도선(g/cm³)
export function tsPlot({ x0 = 46, y0 = 232, w = 268, h = 206, S = [33, 36], Tr = [0, 30], iso = [22, 23, 24, 25, 26, 27, 28], sticks, tticks, size = 12, isoLabel = true, isoAt = 0.74 } = {}) {
  const X = s => x0 + (s - S[0]) / (S[1] - S[0]) * w, Y = t => y0 - (t - Tr[0]) / (Tr[1] - Tr[0]) * h;
  const st = sticks ?? [33, 34, 35, 36].filter(v => v >= S[0] && v <= S[1]), tt = tticks ?? [0, 10, 20, 30].filter(v => v >= Tr[0] && v <= Tr[1]);
  let g = rect(x0, y0 - h, w, h, '#fff');
  for (const v of st) g += line(X(v), y0, X(v), y0 - h, { c: '#e4ddcc', w: 0.9 }) + T(X(v), y0 + size + 6, v, { size, w: 600 });
  for (const v of tt) g += line(x0, Y(v), x0 + w, Y(v), { c: '#e4ddcc', w: 0.9 }) + TE(x0 - 6, Y(v) + size * 0.36, v, { size, w: 600 });
  for (const sg of iso) {
    const pts = [];
    for (let i = 0; i <= 60; i++) { const s = S[0] + (S[1] - S[0]) * i / 60, t = tOf(s, sg); if (t >= Tr[0] && t <= Tr[1]) pts.push([X(s), Y(t)]); }
    if (pts.length < 3) continue;
    g += poly(pts, { c: '#4f8a78', w: 1.3, dash: '5 3' });
    if (isoLabel) { const k = Math.round(pts.length * isoAt), p = pts[Math.min(k, pts.length - 1)]; g += T(p[0], p[1] + 4, ((1000 + sg) / 1000).toFixed(3), { size: size - 0.5, w: 600, fill: '#2f6a58', hw: 4 }); }
  }
  g += rect(x0, y0 - h, w, h, 'none', `stroke="${C.ink}" stroke-width="1.4"`);
  g += TE(x0 + w, y0 + 2 * size + 11, '염분(psu)', { size }) + TS(x0 - 38, y0 - h - 9, '수온(℃)', { size });
  return { g, X, Y };
}

// ── 깊이 그래프: 가로 값(위쪽 축), 세로 깊이(아래로)
export function depthPlot({ x0 = 52, y0 = 34, w = 230, h = 180, xr = [0, 30], zmax = 1000, xticks = [], zticks = [], xname = '', size = 12, zname = '깊이(m)' } = {}) {
  const X = v => x0 + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = z => y0 + z / zmax * h;
  let g = rect(x0, y0, w, h, '#fff');
  for (const v of xticks) g += line(X(v), y0, X(v), y0 + h, { c: '#e4ddcc', w: 0.9 }) + T(X(v), y0 - 6, v, { size, w: 600 });
  for (const z of zticks) g += line(x0, Y(z), x0 + w, Y(z), { c: '#e4ddcc', w: 0.9 }) + TE(x0 - 6, Y(z) + size * 0.36, z, { size, w: 600 });
  g += line(x0, y0, x0 + w, y0, { w: 1.5 }) + line(x0, y0, x0, y0 + h, { w: 1.5 });
  g += TE(x0 + w, y0 - size - 9, xname, { size }) + TS(x0 - 46, y0 + h + size + 6, zname, { size });
  const curve = (pts, c, o = {}) => poly(pts.map(([v, z]) => [X(v), Y(z)]), { c, w: 2.6, ...o });
  return { g, X, Y, curve };
}

// ── 기압 분포: 고기압·저기압(가우스 꼴)에 전선의 골을 더한 것. 등압선을 찾아 그린다.
const K = Math.cos(36 * Math.PI / 180);
const segD = (lon, lat, pts) => {
  let best = 1e9;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = pts[i], [c, d] = pts[i + 1], vx = (c - a) * K, vy = d - b, px = (lon - a) * K, py = lat - b;
    const t = Math.max(0, Math.min(1, (px * vx + py * vy) / (vx * vx + vy * vy)));
    best = Math.min(best, Math.hypot(px - t * vx, py - t * vy));
  }
  return best;
};
export const pressure = ({ centers, fronts = [], base = 1016, trough = 3.2 }) => (lon, lat) => {
  let p = base;
  for (const [x, y, amp, r] of centers) p += amp * Math.exp(-(((lon - x) * K) ** 2 + (lat - y) ** 2) / (2 * r * r));
  for (const f of fronts) p -= trough * Math.exp(-segD(lon, lat, f) / 1.7);
  return p;
};
export function contours(field, box2, levels, step = 0.5) {
  const [w, e, s, n] = box2, nx = Math.round((e - w) / step), ny = Math.round((n - s) / step), V = [];
  for (let j = 0; j <= ny; j++) { V.push([]); for (let i = 0; i <= nx; i++) V[j].push(field(w + i * step, s + j * step)); }
  return levels.map(L => {
    const segs = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], v = c.map(([a, b]) => V[b][a]), hit = [];
      for (let k = 0; k < 4; k++) { const a = v[k], b = v[(k + 1) % 4]; if ((a < L) !== (b < L)) { const t = (L - a) / (b - a), p = c[k], q = c[(k + 1) % 4]; hit.push({ key: [p, q].map(x => x.join(',')).sort().join(';'), pt: [w + (p[0] + (q[0] - p[0]) * t) * step, s + (p[1] + (q[1] - p[1]) * t) * step] }); } }
      for (let k = 0; k + 1 < hit.length; k += 2) segs.push([hit[k], hit[k + 1]]);
    }
    const at = new Map();
    segs.forEach((g, i) => g.forEach(end => { if (!at.has(end.key)) at.set(end.key, []); at.get(end.key).push(i); }));
    const used = new Set(), lines = [];
    const walk = (i, from) => { const out = []; let cur = i, key = from; while (cur !== undefined && !used.has(cur)) { used.add(cur); const g = segs[cur], a = g[0].key === key ? g[0] : g[1], b = a === g[0] ? g[1] : g[0]; if (!out.length) out.push(a.pt); out.push(b.pt); key = b.key; cur = at.get(key).find(x => !used.has(x)); } return out; };
    segs.forEach((g, i) => { if (used.has(i)) return; for (const end of g) if (at.get(end.key).length === 1) { lines.push(walk(i, end.key)); return; } });
    segs.forEach((g, i) => { if (!used.has(i)) lines.push(walk(i, g[0].key)); });
    return { L, lines: lines.filter(l => l.length > 6) };
  });
}

// ── 전선 기호: 점 목록(그림 좌표)을 따라 삼각형(한랭)·반원(온난)을 진행 방향 쪽에 붙인다.
export function frontSym(pts, kind, { size = 6.5, gap = 24, w = 2.6 } = {}) {
  const color = kind === 'cold' ? COLD : WARM;
  let o = poly(pts, { c: color, w });
  let run = gap * 0.6;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = uy, ny = -ux;
    while (run < L) {
      const cx = x1 + ux * run, cy = y1 + uy * run, a = [cx - ux * size, cy - uy * size], b = [cx + ux * size, cy + uy * size];
      if (kind === 'cold') o += poly([a, [cx + nx * size * 1.35, cy + ny * size * 1.35], b], { fill: color, c: color, w: 1 });
      else o += path(`M${r1(a[0])} ${r1(a[1])}A${size} ${size} 0 0 1 ${r1(b[0])} ${r1(b[1])}Z`, { fill: color, c: color, w: 1 });
      run += gap;
    }
    run -= L;
  }
  return o;
}

// ── 우리나라 주변 지도(위성 영상과 같은 범위)
export const BOX2 = [112, 142, 24, 46];
export const region = (x, y, w) => map('mapPacific', { x, y, w, h: w * 22 * 1.25 / 30, lonW: 112, lonE: 142, latMid: 35 });
export const regionH = w => w * 22 * 1.25 / 30;
export const satImg = (name, x, y, w) => {
  const h = regionH(w), k = w / 30;
  return { g: `<image href="https://docssam1.github.io/science-lab-assets/textbook/earth-u01/${name}.webp" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="none"/>` + rect(x, y, w, h, 'none', 'stroke="#6b6150" stroke-width="1.2"'), p: (lon, lat) => [r1(x + (lon - 112) * k), r1(y + (46 - lat) * k * 1.25)], h };
};
export const radarOn = (x, y, w) => `<image href="https://docssam1.github.io/science-lab-assets/textbook/earth-u01/radar.webp" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(regionH(w))}" preserveAspectRatio="none"/>`;

// 일기도 두 장(오늘·내일)에서 함께 쓰는 저기압과 전선 자리
export const DAY1 = { low: [122, 36], warm: [[122, 36], [126, 35], [130, 33], [134, 32]], cold: [[122, 36], [119, 33], [116, 30], [113, 28]], centers: [[122, 36, -17, 4.6], [141, 39, 7, 6], [108, 41, 9, 6]] };
export const DAY2 = { low: [133, 41.5], warm: [[133, 41.5], [136.5, 39.5], [139, 36.5], [141, 34]], cold: [[133, 41.5], [130, 37.8], [127.5, 34], [124.5, 31], [121, 28.5]], centers: [[133, 41.5, -18, 4.6], [113, 37, 11, 6], [146, 30, 6, 6]] };
export function chart(d, x, y, w, { values = true, stations = [], label = '' } = {}) {
  const M = region(x, y, w), f = pressure({ centers: d.centers, fronts: [d.warm, d.cold] });
  let g = M.g, o = '';
  for (const { L, lines } of contours(f, BOX2, [996, 1000, 1004, 1008, 1012, 1016, 1020, 1024])) {
    for (const l of lines) o += poly(l.map(q => M.p(...q)), { c: '#4a4f5c', w: 1.1 });
    const l = lines.find(a => a.length > 20);
    if (values && l && L % 8 === 4) { const q = l[Math.round(l.length * 0.5)]; const [px, py] = M.p(...q); if (px > x + 14 && px < x + w - 14 && py > y + 10 && py < y + M.p(112, 24)[1] - y - 6) o += T(px, py + 4, L, { size: 11, w: 600, hw: 4 }); }
  }
  g += `<svg x="${x}" y="${y}" width="${w}" height="${r1(regionH(w))}" viewBox="${x} ${y} ${w} ${r1(regionH(w))}" overflow="hidden">${o}${frontSym(d.warm.map(q => M.p(...q)), 'warm', { size: w / 56, gap: w / 14 })}${frontSym(d.cold.map(q => M.p(...q)), 'cold', { size: w / 56, gap: w / 14 })}</svg>`;
  const [lx, ly] = M.p(...d.low);
  g += T(lx, ly + 6, '저', { size: 17, fill: WARM, w: 800 });
  for (const [hx, hy, amp] of d.centers) if (amp > 8) { const [px, py] = M.p(hx, hy); if (px > x + 8 && px < x + w - 8 && py > y + 14 && py < y + regionH(w) - 6) g += T(px, py + 6, '고', { size: 17, fill: COLD, w: 800 }); }
  for (const [name, lon, lat, dx = 9, dy = 4] of stations) { const [px, py] = M.p(lon, lat); g += dot(px, py, 3.6) + T(px + dx, py + dy, name, { size: 12.5, anchor: dx < 0 ? 'end' : 'start' }); }
  if (label) g += pill(x + 30, y + 14, label, { size: 12 });
  return g;
}
