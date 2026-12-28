// 물리학 3단원 「빛과 물질」 그림 공용 도구: 물결·렌즈 광선·띠·스펙트럼·회로. 기본 도형은 1단원 도구를 함께 쓴다.
import { shots } from '../../textbook/figures.js';
import { SHOTS } from './phy-u03.shots.js';
export * from './phy-u01.fig-lib.js';
import { C, r1, RED, BLUE, T, TS, TE, line, poly, path, rect, box, circ, dot, A, support } from './phy-u01.fig-lib.js';

export const put3 = shots('phy-u03', SHOTS);
const size3 = name => { const s = SHOTS[name]; if (!s) throw new Error('3D 그림이 없어요: ' + name); return s; };
export const img3W = (name, x, y, w) => { const s = size3(name); return put3.fit(name, x, y, w, s.h / s.w * w); };
export const img3H = (name, x, y, h) => { const s = size3(name); return put3.fit(name, x, y, s.w / s.h * h, h); };

// ── 파동: x0~x1에서 가운데 y0, 높이 amp(위가 +), 파장 lam, x = xs에서 마루
export const wave = (x0, x1, y0, amp, lam, { c = BLUE, w = 2.4, xs = x0, dash = '' } = {}) => {
  const pts = []; for (let x = x0; x <= x1 + 0.01; x += 2) pts.push([x, y0 - amp * Math.cos((x - xs) / lam * 2 * Math.PI)]);
  return poly(pts, { c, w, dash });
};
// 봉우리 하나: 가운데 cx, 너비 wd, 높이 h(음수면 골)
export const pulsePts = (x0, x1, y0, list, step = 1.5) => {
  const pts = []; for (let x = x0; x <= x1 + 0.01; x += step) { let y = 0; for (const [cx, wd, h] of list) { const u = (x - cx) / (wd / 2); if (Math.abs(u) < 1) y += h * (1 + Math.cos(Math.PI * u)) / 2; } pts.push([x, y0 - y]); }
  return pts;
};
export const pulse = (x0, x1, y0, list, o = {}) => poly(pulsePts(x0, x1, y0, list), { c: BLUE, w: 2.4, ...o });

// ── 렌즈: 볼록 렌즈 모양(가운데 x, 광축 y, 절반 높이 h)
export const lensShape = (x, y, h, { fill = '#d5eefb', c = '#2f7fa8', bulge = 11 } = {}) =>
  path(`M${r1(x)} ${r1(y - h)}Q${r1(x + bulge * 2)} ${r1(y)} ${r1(x)} ${r1(y + h)}Q${r1(x - bulge * 2)} ${r1(y)} ${r1(x)} ${r1(y - h)}z`, { c, w: 1.6, fill });
// 물체(위로 선 화살표): 밑 (x, y), 높이 h(음수면 아래로)
export const arrowObj = (x, y, h, { c = C.ink, dash = '', w = 3.4 } = {}) => A(x, y, x, y - h, { c, w, head: Math.min(11, Math.abs(h) * 0.45), dash });
// 광선: 꺾이는 점들을 차례로 잇고 첫 구간 가운데에 방향 화살촉
export const ray = (pts, { c = RED, w = 1.6, dash = '', heads = [0] } = {}) => {
  let o = poly(pts, { c, w, dash });
  for (const i of heads) { const [a, b] = [pts[i], pts[i + 1]]; if (!b) continue; const mx = a[0] + (b[0] - a[0]) * 0.55, my = a[1] + (b[1] - a[1]) * 0.55, n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / n, uy = (b[1] - a[1]) / n;
    o += `<path d="M${r1(mx + ux * 5)} ${r1(my + uy * 5)}L${r1(mx - ux * 3 - uy * 4)} ${r1(my - uy * 3 + ux * 4)}L${r1(mx - ux * 3 + uy * 4)} ${r1(my - uy * 3 - ux * 4)}z" fill="${c}"/>`; }
  return o;
};
// 볼록 렌즈 광선 추적. L: 렌즈 x, y: 광축, f: 초점 거리(px), u: 물체 거리(px), h: 물체 높이(px)
// rays: 'p'(나란히), 'c'(중심), 'f'(초점). 상의 거리·높이는 얇은 렌즈로 계산해 그림만 정확하게 그린다.
export function lensRays({ L, y, f, u, h, x1 = 400, x0 = 0, rays = 'pcf', showImage = true, lh = 62, labels = true, F2 = true, axis = true, imgLabel = '', objLabel = '', colors = {}, ylo = y - lh - 14, yhi = y + lh + 14 }) {
  const v = u === f ? Infinity : u * f / (u - f), hi = u === f ? 0 : -h * v / u; // 위가 +
  const ox = L - u, tip = [ox, y - h], col = { p: '#d9433a', c: '#1f7a52', f: '#7b4bb0', ...colors };
  let o = '';
  if (axis) o += line(x0, y, x1, y, { c: C.soft, w: 1, dash: '6 3' });
  o += lensShape(L, y, lh);
  if (labels) for (const [d, t] of [[-2, '2F'], [-1, 'F'], [1, 'F'], [2, '2F']]) { if (!F2 && Math.abs(d) === 2) continue; const px = L + d * f; if (px < x0 + 6 || px > x1 - 6) continue; o += dot(px, y, 3) + TS(px, y + 17, t, { size: 12, anchor: 'middle' }); }
  const end = (a, b) => { const k = (b[0] - a[0]) || 1e-6; return [x1, a[1] + (b[1] - a[1]) / k * (x1 - a[0])]; };
  const through = {};
  if (rays.includes('p')) through.p = [[ox, y - h], [L, y - h], [L + f, y]];
  if (rays.includes('c')) through.c = [[ox, y - h], [L, y]];
  if (rays.includes('f') && u !== f) { const k = h / (u - f); through.f = [[ox, y - h], [L, y + k * f]]; }
  for (const [name, pts] of Object.entries(through)) {
    const c = col[name], hit = pts[1];
    let out;
    if (name === 'p') out = end(pts[1], pts[2]);
    else if (name === 'c') out = end(pts[0], pts[1]);
    else out = [x1, hit[1]];
    if (out[1] < ylo || out[1] > yhi) { const t = ((out[1] < ylo ? ylo : yhi) - hit[1]) / (out[1] - hit[1]); out = [hit[0] + (out[0] - hit[0]) * t, out[1] < ylo ? ylo : yhi]; } // 그림 칸 밖으로 나가지 않게 자른다
    o += ray(name === 'p' ? [pts[0], pts[1], out] : [pts[0], hit, out], { c, heads: [0, 1] });
    if (v < 0) { const vx = L + v, vy = y - hi; o += line(hit[0], hit[1], vx, vy, { c, w: 1.1, dash: '5 3' }); }
  }
  o += arrowObj(ox, y, h) + (objLabel ? T(ox, y + 17, objLabel, { size: 12 }) : '');
  if (showImage && u !== f) {
    const ix = L + v, dash = v < 0 ? '5 3' : '';
    if (ix > x0 - 2 && ix < x1 + 2) o += arrowObj(ix, y, hi, { c: BLUE, dash }) + (imgLabel ? T(ix, hi > 0 ? y + 17 : y - hi + 16, imgLabel, { size: 12, fill: BLUE }) : '');
  }
  return o;
}

// ── 에너지띠 한 칸: 가운데 x, 원자가 띠 위끝 yv, 띠틈 gap(음수면 겹침)
export function bands(x, yv, gap, { w = 92, vb = 34, cb = 30, electrons = 0, holes = 0 } = {}) {
  const x0 = x - w / 2;
  let o = rect(x0, yv, w, vb, '#7ea6d8', `stroke="${C.ink}" stroke-width="1.2" rx="2"`);
  o += rect(x0, yv - gap - cb, w, cb, gap < 0 ? '#f4d58d' : '#fff3d6', `stroke="${C.ink}" stroke-width="1.2" rx="2"${gap < 0 ? ' fill-opacity=".85"' : ''}`);
  for (let i = 0; i < electrons; i++) o += circ(x0 + w * (i + 0.5) / electrons, yv - gap - 8, 4, BLUE);
  for (let i = 0; i < holes; i++) o += circ(x0 + w * (i + 0.5) / holes, yv + 9, 4, '#fff', `stroke="${C.ink}" stroke-width="1.2"`);
  return o;
}

// ── 빛의 파장 → 색
export const wlColor = nm => {
  const stops = [[380, [90, 0, 140]], [410, [118, 30, 200]], [440, [50, 60, 230]], [480, [0, 150, 230]], [510, [0, 185, 120]], [550, [120, 200, 40]], [580, [235, 200, 0]], [610, [245, 130, 0]], [650, [230, 40, 20]], [720, [150, 0, 0]]];
  if (nm <= stops[0][0]) return `rgb(${stops[0][1]})`;
  for (let i = 1; i < stops.length; i++) if (nm <= stops[i][0]) { const [a, ca] = stops[i - 1], [b, cb] = stops[i], t = (nm - a) / (b - a); return `rgb(${ca.map((v, k) => Math.round(v + (cb[k] - v) * t))})`; }
  return `rgb(${stops.at(-1)[1]})`;
};
// 스펙트럼 띠: kind 'cont' | 'emit' | 'abs', lines: 파장 목록(400~700)
export function spectrum(x, y, w, h, { kind = 'emit', lines = [], lo = 390, hi = 700, lw = 3 } = {}) {
  const X = nm => x + (nm - lo) / (hi - lo) * w;
  let o = rect(x, y, w, h, kind === 'emit' ? '#14161c' : '#fff');
  if (kind !== 'emit') for (let i = 0; i < 80; i++) o += rect(x + w * i / 80, y, w / 80 + 0.6, h, wlColor(lo + (hi - lo) * (i + 0.5) / 80));
  for (const nm of lines) o += rect(X(nm) - lw / 2, y, lw, h, kind === 'emit' ? wlColor(nm) : '#101014');
  return o + rect(x, y, w, h, 'none', `stroke="${C.ink}" stroke-width="1"`);
}

// ── 회로 부품(가로로 놓은 것). 모두 가운데 (x, y)
export const cell = (x, y, { plusRight = true, n = 1, label = false } = {}) => {
  let o = rect(x - 7 * n - 3, y - 16, 14 * n + 6, 32, '#fff');
  for (let i = 0; i < n; i++) { const cx = x + (i - (n - 1) / 2) * 14; o += line(cx + (plusRight ? 4 : -4), y - 14, cx + (plusRight ? 4 : -4), y + 14, { w: 1.8 }) + line(cx + (plusRight ? -4 : 4), y - 7, cx + (plusRight ? -4 : 4), y + 7, { w: 4.5 }); }
  o += line(x - 7 * n - 3, y, x + (plusRight ? -7 * n + 3 : -7 * n + 3), y) + line(x + 7 * n - 3, y, x + 7 * n + 3, y);
  if (label) o += T(x + (plusRight ? 1 : -1) * (7 * n + 8), y - 9, '+', { size: 13 }) + T(x + (plusRight ? -1 : 1) * (7 * n + 8), y - 9, '−', { size: 13 });
  return o;
};
// 다이오드 기호: right면 왼쪽(p) → 오른쪽(n)으로 전류
export const diode = (x, y, { right = true, c = C.ink, led = false } = {}) => {
  const s = right ? 1 : -1;
  let o = rect(x - 10, y - 11, 20, 22, '#fff') + poly([[x - 8 * s, y - 9], [x - 8 * s, y + 9], [x + 7 * s, y]], { c, w: 1.6, fill: led ? '#ffd9a8' : '#fff' }) + line(x + 8 * s, y - 9, x + 8 * s, y + 9, { c, w: 2 }) + line(x - 10, y, x - 8, y, { c }) + line(x + 8, y, x + 10, y, { c });
  return o;
};
export const bulb = (x, y, name = '', { on = false, r = 11 } = {}) =>
  circ(x, y, r, on ? '#ffe680' : '#fff', `stroke="${C.ink}" stroke-width="1.5"`) + line(x - r * 0.68, y - r * 0.68, x + r * 0.68, y + r * 0.68) + line(x - r * 0.68, y + r * 0.68, x + r * 0.68, y - r * 0.68) + (name ? T(x, y - r - 5, name, { size: 12.5 }) : '');
export const resistor = (x, y, name = 'R') => rect(x - 18, y - 8, 36, 16, '#fff', `stroke="${C.ink}" stroke-width="1.5"`) + (name ? T(x, y - 14, name, { size: 12.5 }) : '');
export const wire = pts => poly(pts, { w: 1.5 });
export const acSrc = (x, y, r = 13) => circ(x, y, r, '#fff', `stroke="${C.ink}" stroke-width="1.5"`) + path(`M${x - 7} ${y}q3.5 -8 7 0t7 0`, { w: 1.5 });
// 지면에서 좁게 놓이는 그림은 글자를 더 키운다(6.5pt 아래로 내려가지 않게).
export const fitBig = f => o => {
  const s = f(o), w = +(s.match(/viewBox="0 0 ([\d.]+)/) || [0, 380])[1], k = Math.max(1, w / 380);
  return s.replace(/font-size="([\d.]+)"/g, (m, v) => `font-size="${Math.round(Math.max(+v, 13.4) * k * 10) / 10}"`);
};
