// 고1 통합과학1 2단원 「물질과 규칙성」 그림 공용 도구: 글자·화살표·스펙트럼·전자 배치·원그래프·그래프.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './h1-u02.shots.js';

export { C, svg, txt, SHOTS };
export const put = shots('h1-u02', SHOTS);
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
const r1 = v => +(+v).toFixed(1);
export const R = r1;

// ── 글자 (흰 테두리를 둘러 선 위에서도 읽히게)
export const T = (x, y, s, { size = 11.5, w = 700, fill = C.ink, anchor = 'middle', halo = '#fff', hw = 3 } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}"${halo ? ` stroke="${halo}" stroke-width="${hw}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
export const TS = (x, y, s, o = {}) => T(x, y, s, { anchor: 'start', ...o });
export const TE = (x, y, s, o = {}) => T(x, y, s, { anchor: 'end', ...o });
export const sub = v => `<tspan dy="3" font-size="72%">${v}</tspan><tspan dy="-3">&#8203;</tspan>`;
export const sup = v => `<tspan dy="-5" font-size="72%">${v}</tspan><tspan dy="5">&#8203;</tspan>`;

export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '', cap = 'round' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const card = (x, y, w, h, fill = '#f7f4ec', o = 'rx="8"') => rect(x, y, w, h, fill, o);
export const circ = (x, y, r, fill = 'none', o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" ${o}/>`;
export const dot = (x, y, r = 2.4, c = C.ink) => circ(x, y, r, c);
export const tri = (x, y, ux, uy, len, half, c) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
export const A = (x1, y1, x2, y2, { c = C.ink, w = 1.8, dash = '', head = 7 } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(x1, y1, x2 - ux * head * 0.8, y2 - uy * head * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, head, head * 0.56, c);
};
// 굵은 흐름 화살표
export const flow = (x, y, len = 18, c = '#8a7f6a', dir = 0) => {
  const d = `M0 -3.5H${len - 8}V-8L${len} 0L${len - 8} 8V3.5H0Z`;
  return `<path transform="translate(${r1(x)} ${r1(y)}) rotate(${dir})" d="${d}" fill="${c}"/>`;
};
// 구부러진 화살표(2차 곡선)
export const Q = (x1, y1, cx, cy, x2, y2, { c = C.ink, w = 1.6, head = 7, dash = '' } = {}) => {
  const ux = x2 - cx, uy = y2 - cy, n = Math.hypot(ux, uy);
  return `<path d="M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(x2 - ux / n * head * 0.7)} ${r1(y2 - uy / n * head * 0.7)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` + tri(x2, y2, ux / n, uy / n, head, head * 0.56, c);
};
export const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 0.9, c: '#4a4438' }) + dot(x1, y1, 1.8);
export const tag = (x, y, t, { r = 9, size = 11.5, c = C.ink, fill = '#fff' } = {}) =>
  circ(x, y, r, fill, `stroke="${c}" stroke-width="1.2"`) + T(x, y + size * 0.36, t, { size, fill: c, halo: '' });

// ── 스펙트럼 (400~700 nm, 파장에 비례한 자리) ──
export const wlColor = wl => {
  let r = 0, g = 0, b = 0;
  if (wl < 440) { r = (440 - wl) / 60 * 0.75; b = 1; }
  else if (wl < 490) { g = (wl - 440) / 50; b = 1; }
  else if (wl < 510) { g = 1; b = (510 - wl) / 20; }
  else if (wl < 580) { r = (wl - 510) / 70; g = 1; }
  else if (wl < 645) { r = 1; g = (645 - wl) / 65; }
  else r = 1;
  const k = wl > 660 ? 1 - (wl - 660) / 130 : wl < 420 ? 0.6 + (wl - 400) / 50 : 1;
  return '#' + [r, g, b].map(v => Math.round(255 * Math.pow(v * k, 0.8)).toString(16).padStart(2, '0')).join('');
};
// 검은 바탕에서도, 흑백 인쇄에서도 보이도록 밝은 선은 흰빛을 섞는다.
const bright = wl => '#' + wlColor(wl).slice(1).match(/../g).map(h => Math.round(parseInt(h, 16) * 0.62 + 255 * 0.38).toString(16).padStart(2, '0')).join('');
export const X = (x, w, wl, lo = 400, hi = 700) => x + (wl - lo) / (hi - lo) * w;
let gid = 0;
export function spectrum(x, y, w, h, { type = 'cont', lines = [], lo = 400, hi = 700 } = {}) {
  let o = '';
  if (type === 'em') {
    o += rect(x, y, w, h, '#14121a');
    for (const l of lines) { const [wl, op = 1, lw = 2.4] = [].concat(l); o += rect(X(x, w, wl, lo, hi) - lw / 2, y, lw, h, bright(wl), op < 1 ? `opacity="${op}"` : ''); }
  } else {
    const id = 'h1u2sp' + (++gid);
    const stops = Array.from({ length: 31 }, (_, i) => `<stop offset="${(i / 30).toFixed(3)}" stop-color="${wlColor(lo + (hi - lo) * i / 30)}"/>`).join('');
    o += `<defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0">${stops}</linearGradient></defs>` + rect(x, y, w, h, `url(#${id})`);
    if (type === 'abs') for (const l of lines) { const [wl, op = 1, lw = 2.6] = [].concat(l); o += rect(X(x, w, wl, lo, hi) - lw / 2, y, lw, h, '#0b0a0f', op < 1 ? `opacity="${op}"` : ''); }
  }
  return o + rect(x, y, w, h, 'none', 'stroke="#2a241c" stroke-width="0.9"');
}
// 파장 눈금. minor가 있으면 작은 눈금, label은 큰 눈금 간격.
export function ruler(x, y, w, { lo = 400, hi = 700, step = 100, minor = 0, size = 11.5, unit = true } = {}) {
  let o = line(x, y, x + w, y, { w: 1, cap: 'butt' });
  if (minor) for (let v = lo; v <= hi; v += minor) o += line(X(x, w, v, lo, hi), y, X(x, w, v, lo, hi), y + 3, { w: 0.8 });
  for (let v = lo; v <= hi; v += step) o += line(X(x, w, v, lo, hi), y, X(x, w, v, lo, hi), y + 5.5, { w: 1.1 }) + T(X(x, w, v, lo, hi), y + 6 + size * 0.9, v, { size, w: 600 });
  if (unit) o += TS(x + w + size * 1.25, y + 6 + size * 0.9, 'nm', { size, w: 600 });
  return o;
}
// 띠 여러 개: rows = [{ name, type, lines }], 왼쪽에 이름표.
export function bands(rows, { W = 380, left = 64, right = 30, top = 6, h = 24, gap = 9, axis = true, step = 50, minor = 10, size = 12, nameSize = 12.5, guide = false } = {}) {
  const w = W - left - right;
  let o = '', y = top;
  for (const r of rows) {
    o += spectrum(left, y, w, h, r);
    o += TE(left - 7, y + h / 2 + nameSize * 0.36, r.name, { size: nameSize });
    y += h + gap;
  }
  let H = y - gap + 6;
  if (axis) { o += ruler(left, y - gap + 4, w, { step, minor, size }); H = y - gap + 4 + 8 + size; }
  return { g: o, H: Math.ceil(H), left, w };
}

// ── 원자 모형 (고리) ──
export const electron = (x, y, r = 3.4) => circ(x, y, r, '#ffd23f', 'stroke="#5a4300" stroke-width="1"');
// shells: [2,8,1]. nucleus: 가운데에 적을 글(없으면 빈 핵). hi: 강조할 바깥 전자
export function atom(cx, cy, shells, { nucleus = '', nr = 9, r0 = 17, dr = 11, er = 3.2, fill = '#f4d9c8', size = 11.5, start = -90, hi = false, ring = '#8a7f6a' } = {}) {
  let o = '';
  shells.forEach((n, i) => {
    const r = r0 + i * dr;
    o += circ(cx, cy, r, 'none', `stroke="${ring}" stroke-width="0.9"`);
    const pos = i === 0 && n === 2 ? [start, start + 180].map(d => [cx + r * Math.cos(d * Math.PI / 180), cy + r * Math.sin(d * Math.PI / 180)]) : shellPos(cx, cy, r, n, start, er);
    pos.forEach(([x, y]) => { o += hi && i === shells.length - 1 ? circ(x, y, er + 3, 'none', `stroke="${C.n}" stroke-width="1.6"`) + electron(x, y, er) : electron(x, y, er); });
  });
  o += circ(cx, cy, nr, fill, `stroke="${C.ink}" stroke-width="1"`);
  if (nucleus) o += T(cx, cy + size * 0.36, nucleus, { size, halo: '' });
  return o;
}
// 껍질의 전자 자리: 8개 이하는 위·아래·옆에 둘씩 짝지어 놓는다.
export function shellPos(cx, cy, r, n, start = -90, er = 3.4) {
  let angs;
  if (n === 2 && r < 24) angs = [start, start + 180];
  else {
    const base = [0, 90, 180, 270].map(a => a + start), d = Math.min(30, (2 * er + 0.6) / r * 180 / Math.PI);
    const cnt = [0, 0, 0, 0];
    for (let i = 0; i < n; i++) cnt[i % 4]++;
    angs = base.flatMap((a, i) => cnt[i] === 1 ? [a] : cnt[i] === 2 ? [a - d / 2, a + d / 2] : []);
  }
  return angs.map(a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]);
}
export const ballGrad = (id, c) => `<radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset="0.28" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="1"/></radialGradient>`;
// 작은 공(양성자·중성자·쿼크)
export const nucleon = (x, y, r, kind = 'p') => {
  const c = kind === 'p' ? '#e0493f' : '#a9adb6';
  return circ(x, y, r, c, `stroke="${kind === 'p' ? '#7d1d18' : '#4c515a'}" stroke-width="1.1"`) + circ(x - r * 0.32, y - r * 0.34, r * 0.28, '#fff', 'opacity="0.65"');
};

// ── 원그래프. parts = [{ v, fill, name, mark }] 위에서 시계 방향 ──
export function pie(cx, cy, r, parts, { start = -90 } = {}) {
  const sum = parts.reduce((s, p) => s + p.v, 0);
  let a = start, o = '';
  const mids = [];
  for (const p of parts) {
    const b = a + p.v / sum * 360, A0 = a * Math.PI / 180, A1 = b * Math.PI / 180;
    o += `<path d="M${r1(cx)} ${r1(cy)}L${r1(cx + r * Math.cos(A0))} ${r1(cy + r * Math.sin(A0))}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${r1(cx + r * Math.cos(A1))} ${r1(cy + r * Math.sin(A1))}z" fill="${p.fill}" stroke="#fff" stroke-width="1.4"/>`;
    mids.push((a + b) / 2);
    a = b;
  }
  o += circ(cx, cy, r, 'none', `stroke="${C.ink}" stroke-width="1"`);
  return { g: o, mids, at: (i, k = 1) => [cx + r * k * Math.cos(mids[i] * Math.PI / 180), cy + r * k * Math.sin(mids[i] * Math.PI / 180)] };
}
// 원소 색(단원 전체에서 같게)
export const EL = { H: '#9fd4f5', He: '#f9cf5a', O: '#f08a7d', C: '#9b9b9b', N: '#8aa6ee', Fe: '#c49a86', Si: '#d9c07e', Mg: '#94d3a8', Al: '#c8d0dc', etc: '#efece3', A: '#f08a7d', B: '#9fd4f5' };

// ── 그래프 틀 ──
export function graph({ x0, y0, w, h, xm, ym, xlo = 0, ylo = 0, xs = 1, ys = 1, xfmt = v => v, yfmt = v => v, xname = '', yname = '', size = 11.5, grid = true, xticks, yticks }) {
  const X = v => x0 + (v - xlo) / (xm - xlo) * w, Y = v => y0 - (v - ylo) / (ym - ylo) * h;
  let o = '';
  const xt = xticks ?? (() => { const a = []; for (let v = xlo; v <= xm + 1e-9; v += xs) a.push(v); return a; })();
  const yt = yticks ?? (() => { const a = []; for (let v = ylo; v <= ym + 1e-9; v += ys) a.push(v); return a; })();
  if (grid) { for (const v of xt) o += line(X(v), y0, X(v), y0 - h, { c: '#e2d9c6', w: 0.8 }); for (const v of yt) o += line(x0, Y(v), x0 + w, Y(v), { c: '#e2d9c6', w: 0.8 }); }
  for (const v of xt) o += line(X(v), y0, X(v), y0 + 4, { w: 1 }) + T(X(v), y0 + 6 + size * 0.8, xfmt(v), { size, w: 600 });
  for (const v of yt) o += line(x0 - 4, Y(v), x0, Y(v), { w: 1 }) + TE(x0 - 7, Y(v) + size * 0.36, yfmt(v), { size, w: 600 });
  o += A(x0, y0, x0 + w + 12, y0, { w: 1.3, head: 7 }) + A(x0, y0, x0, y0 - h - 12, { w: 1.3, head: 7 });
  if (xname) o += TE(x0 + w + 12, y0 + 10 + size * 2, xname, { size });
  if (yname) o += TS(Math.max(2, x0 - 30), y0 - h - 18, yname, { size });
  return { g: o, X, Y };
}
export const poly = (pts, { c = C.ink, w = 2.4, dash = '', fill = 'none' } = {}) =>
  `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
