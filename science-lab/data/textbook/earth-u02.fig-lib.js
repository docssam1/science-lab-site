// 지구과학 2단원 「지구의 역사와 한반도의 암석」 그림 공용 도구: 암석 기호를 넣은 지질 단면, 화석 기호, 3D 그림 놓기.
import { C, svg, shots } from '../../textbook/figures.js';
import { SHOTS } from './earth-u02.shots.js';
export * from './phy-u01.fig-lib.js';
import { T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, r1 } from './phy-u01.fig-lib.js';

export { C, svg, SHOTS };
export const put = shots('earth-u02', SHOTS);
export const imgW = (name, x, y, w) => { const s = SHOTS[name]; return put.fit(name, x, y, w, s.h / s.w * w); };
export const imgH = (name, x, y, h) => { const s = SHOTS[name]; return put.fit(name, x, y, s.w / s.h * h, h); };
export const INK = C.ink, SOFT = C.soft, DEEP = '#1f5c45', HOT = '#c2452d', COOL = '#1f5f8f';

// 암석 기호: [바탕색, 무늬 크기 w, h, 무늬]
export const ROCK = {
  sand: ['#f0dfae', 9, 9, c => `<circle cx="2.3" cy="2.6" r="1" fill="${c}"/><circle cx="6.8" cy="6.6" r="1" fill="${c}"/>`],
  shale: ['#d3cbbb', 14, 7, c => `<path d="M1 2.4h6M8 5.6h5" stroke="${c}" stroke-width="1" fill="none"/>`],
  lime: ['#e1e4dc', 16, 12, c => `<path d="M0 .5h16M0 6.5h16M4 .5v6M12 6.5v6" stroke="${c}" stroke-width=".9" fill="none"/>`],
  cong: ['#ead7b2', 16, 13, c => `<ellipse cx="4" cy="4" rx="3" ry="2.4" fill="#fff" stroke="${c}" stroke-width=".9"/><ellipse cx="12" cy="9.4" rx="2.4" ry="2" fill="#fff" stroke="${c}" stroke-width=".9"/>`],
  tuff: ['#e8e2c2', 13, 11, c => `<path d="M2 2.5l2 4 2-4M8.5 6.5l1.6 3.2 1.6-3.2" stroke="${c}" stroke-width="1" fill="none"/>`],
  basalt: ['#b3aca6', 12, 11, c => `<path d="M2 7l2.4-4 2.4 4" stroke="${c}" stroke-width="1.1" fill="none"/>`],
  granite: ['#f3cfc3', 13, 13, c => `<path d="M2 4h5M4.5 1.5v5M8.5 10h4M10.5 8v4" stroke="${c}" stroke-width="1" fill="none"/>`],
  gneiss: ['#e3d6cc', 18, 9, c => `<path d="M0 3q4.5-3 9 0t9 0M0 7.5q4.5-2 9 0t9 0" stroke="${c}" stroke-width="1" fill="none"/>`],
  coal: ['#4a4541', 9, 9, () => `<path d="M0 9L9 0" stroke="#1f1c1a" stroke-width="2"/>`],
};
export const ROCK_NAME = { sand: '사암', shale: '셰일', lime: '석회암', cong: '역암', tuff: '응회암', basalt: '현무암', granite: '화강암', gneiss: '편마암', coal: '석탄' };
let seq = 0;
export function rockDefs(kinds) {
  const id = 'e2r' + (++seq);
  const defs = `<defs>${kinds.map(k => { const [bg, w, h, mk] = ROCK[k]; return `<pattern id="${id}${k}" patternUnits="userSpaceOnUse" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${mk('#6b5c45')}</pattern>`; }).join('')}</defs>`;
  return { defs, fill: k => `url(#${id}${k})`, id };
}
const pts = p => p.map(q => `${r1(q[0])},${r1(q[1])}`).join(' ');
export const area = (p, fill, { c = INK, w = 1.1 } = {}) => `<polygon points="${pts(p)}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
export const wave = (f, a, b, { amp = 2.6, per = 15, w = 2.8, c = '#3a2a1a' } = {}) => {
  const q = [];
  for (let x = a; x <= b + 0.1; x += 2) q.push([x, f(x) + amp * Math.sin(x / per * 2 * Math.PI)]);
  return poly(q, { c, w });
};
const run = (a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

// 지질 단면. box=[x0,y0,x1,y1], layers: 아래부터 [{k, top: x=>y}] (top이 없으면 상자 위 끝까지)
// fault: {a:[x,y], b:[x,y], drop} 선 오른쪽 덩어리를 drop만큼 내려 그린다(음수면 올림).
// over: 단층 뒤에 덮는 층(부정합 위 지층) [{k, bot, top}], intr: 관입암 [{k, p:[[x,y]..], bake}]
export function section({ box: [x0, y0, x1, y1], layers, fault, intr = [], over = [], unc = [], intrFirst = false }) {
  const kinds = [...new Set([...layers.map(l => l.k), ...intr.map(i => i.k), ...over.map(l => l.k)])];
  const R = rockDefs(kinds), clip = R.id + 'c';
  const xs = run(x0 - 60, x1 + 60); // 단층에서 옮겨 그린 덩어리가 가장자리에 빈틈을 남기지 않게 넉넉히
  const stack = () => layers.map((l, i) => {
    const top = l.top || (() => y0 - 80), bot = i ? layers[i - 1].top : () => y1 + 80;
    return area([...xs.map(x => [x, top(x)]), ...xs.slice().reverse().map(x => [x, bot(x)])], R.fill(l.k), { w: 1 });
  }).join('');
  const intrusions = () => intr.map(it => (it.bake ? `<polygon points="${pts(it.p)}" fill="none" stroke="#a5482f" stroke-width="9" stroke-dasharray="1.6 2.4" stroke-linejoin="round"/>` : '') + area(it.p, R.fill(it.k), { w: 1.3 })).join('');
  const body = () => (intrFirst ? intrusions() + stack() : stack() + intrusions());
  let o = R.defs + `<clipPath id="${clip}"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath>`;
  let inner = '';
  if (fault) {
    const { a, b, drop } = fault, fx = y => a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]);
    const L = R.id + 'L', Rr = R.id + 'R';
    o += `<clipPath id="${L}"><polygon points="${pts([[x0 - 5, y0 - 5], [fx(y0 - 5), y0 - 5], [fx(y1 + 5), y1 + 5], [x0 - 5, y1 + 5]])}"/></clipPath>`;
    o += `<clipPath id="${Rr}"><polygon points="${pts([[fx(y0 - 5), y0 - 5], [x1 + 5, y0 - 5], [x1 + 5, y1 + 5], [fx(y1 + 5), y1 + 5]])}"/></clipPath>`;
    inner += `<g clip-path="url(#${L})">${body()}</g><g clip-path="url(#${Rr})"><g transform="translate(${r1(drop * (b[0] - a[0]) / (b[1] - a[1]))} ${drop})">${body()}</g></g>`;
    inner += line(fx(y0), y0, fx(y1), y1, { c: '#8a1f14', w: 2.6 });
  } else inner += body();
  inner += over.map(l => area([...xs.map(x => [x, (l.top || (() => y0 - 40))(x)]), ...xs.slice().reverse().map(x => [x, l.bot(x)])], R.fill(l.k), { w: 1 })).join('');
  inner += unc.map(f => wave(f, x0 - 2, x1 + 2)).join('');
  return o + `<g clip-path="url(#${clip})">${inner}</g>` + rect(x0, y0, x1 - x0, y1 - y0, 'none', `stroke="${INK}" stroke-width="1.3"`);
}
export const flat = y => () => y;
export const slope = (y, k, x0 = 0) => x => y + k * (x - x0);
export const fold = (y, amp, per, x0 = 0) => x => y + amp * Math.cos((x - x0) / per * 2 * Math.PI);

// 암석 기호 범례: 가로로 늘어놓는다.
export function legend(x, y, kinds, { size = 12.2, gap = 14, w = 22 } = {}) {
  const R = rockDefs(kinds); let o = R.defs, cx = x;
  for (const k of kinds) {
    o += rect(cx, y, w, 13, R.fill(k), `stroke="${INK}" stroke-width=".9"`) + TS(cx + w + 4, y + 11, ROCK_NAME[k], { size, w: 600 });
    cx += w + 4 + ROCK_NAME[k].length * size + gap;
  }
  return o;
}

// 화석 기호(가운데 (x,y), 크기 s≈1이면 폭 약 24)
export function fossil(kind, x, y, s = 1) {
  const g = body => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})">${body}</g>`;
  const st = `stroke="#3f2e1c" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"`;
  if (kind === 'trilo') return g(`<path d="M0 -10c7 0 11 4 11 8c-1 8-6 12-11 12s-10-4-11-12c0-4 4-8 11-8z" fill="#8a6a48" ${st}/><path d="M-11 -2h22M-3.6 -2v11M3.6 -2v11M-8 2h16M-7 6h14" fill="none" ${st}/><circle cx="-5" cy="-6" r="1.5" fill="#3f2e1c"/><circle cx="5" cy="-6" r="1.5" fill="#3f2e1c"/>`);
  if (kind === 'ammo') { let d = 'M0 0'; for (let i = 1; i <= 70; i++) { const t = i / 70 * 4.4 * Math.PI, r = 0.6 * Math.exp(t * 0.19); d += `L${r1(r * Math.cos(t))} ${r1(r * Math.sin(t))}`; } return g(`<circle cx="0" cy="0" r="10.6" fill="#d9b985" ${st}/><path d="${d}" fill="none" ${st}/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${r1(6.6 * Math.cos(a))} ${r1(6.6 * Math.sin(a))}L${r1(10.4 * Math.cos(a + 0.25))} ${r1(10.4 * Math.sin(a + 0.25))}" ${st}/>`; }).join('')}`); }
  if (kind === 'fusu') return g(`<path d="M-12 0c4-7 8-8 12-8s8 1 12 8c-4 7-8 8-12 8s-8-1-12-8z" fill="#cfae74" ${st}/><ellipse cx="0" cy="0" rx="7" ry="4.6" fill="none" ${st}/><ellipse cx="0" cy="0" rx="2.8" ry="2" fill="none" ${st}/>`);
  if (kind === 'numm') return g(`<circle r="10" fill="#dcc28c" ${st}/><path d="M0 0a2 2 0 0 1 4 0a4.4 4.4 0 0 1-8.6 0a6.4 6.4 0 0 1 12.8 0a8.4 8.4 0 0 1-16.6 0" fill="none" ${st}/>`);
  if (kind === 'grapt') return g(`<path d="M0 -10L-8 10M0 -10L8 10" fill="none" ${st}/>${Array.from({ length: 5 }, (_, i) => `<path d="M${r1(-1.6 - i * 1.45)} ${r1(-6 + i * 3.6)}l-3.4 1M${r1(1.6 + i * 1.45)} ${r1(-6 + i * 3.6)}l3.4 1" ${st}/>`).join('')}`);
  if (kind === 'track') return g(`<path d="M0 10c-3 0-5-2-4-5l-8-12c4 1 7 4 8 7l2-12c2-3 3-3 4 0l2 12c1-3 4-6 8-7l-8 12c1 3-1 5-4 5z" fill="#8c6d4c" ${st}/>`);
  if (kind === 'fern') return g(`<path d="M0 11C1 3 2-4 6-11" fill="none" ${st}/>${Array.from({ length: 6 }, (_, i) => { const t = i / 6, bx = 0.2 + 5 * t * t, by = 8 - 17 * t, L = 8 * (1 - t * 0.6); return `<path d="M${r1(bx)} ${r1(by)}q${r1(-L * 0.6)} ${r1(-3)} ${r1(-L)} ${r1(-1)}M${r1(bx)} ${r1(by)}q${r1(L * 0.5)} ${r1(-1.6)} ${r1(L * 0.8)} ${r1(1.6)}" fill="none" ${st}/>`; }).join('')}`);
  if (kind === 'coral') return g(`<path d="M-11 8c-1-10 4-17 11-17s12 7 11 17z" fill="#d9b98f" ${st}/><path d="M-5 -5l3 2v4l-3 2-3-2v-4zM4 -5l3 2v4l-3 2-3-2v-4zM-.5 2l3 2v4h-6v-4z" fill="none" ${st}/>`);
  if (kind === 'shell') return g(`<path d="M0 8L-11-1c2-6 6-9 11-9s9 3 11 9z" fill="#e8d2ae" ${st}/><path d="M0 8L-7-6M0 8L-2.6-9.6M0 8L2.6-9.6M0 8L7-6" fill="none" ${st}/>`);
  if (kind === 'mammoth') return g(`<path d="M-9 6c-2-12 4-17 11-16s10 7 8 16h-4v-5h-7v5z" fill="#8c6a4a" ${st}/><path d="M-8 -1c-3 3-3 8 1 10 3 1 4-2 2-3" fill="none" stroke="#f4ead2" stroke-width="2.2"/><path d="M-9 -2c-2 4-3 8-2 11" fill="none" ${st}/>`);
  if (kind === 'leaf') return g(`<path d="M-11 6C-4 -10 6 -10 11 -6C9 4 0 10 -11 6z" fill="#b9a15e" ${st}/><path d="M-11 6L10 -5M-4 2.6l-1-6M1 0l-.4-6M-2 1.6l6 2M3 -1l5 2.6" fill="none" ${st}/>`);
  if (kind === 'egg') return g(`<ellipse cx="-5" cy="2" rx="6" ry="7.6" fill="#efe3c6" ${st}/><ellipse cx="6" cy="0" rx="6" ry="7.6" fill="#efe3c6" ${st}/>`);
  if (kind === 'bone') return g(`<path d="M-8 6L8 -6" stroke="#3f2e1c" stroke-width="6" stroke-linecap="round"/><path d="M-8 6L8 -6" stroke="#f1e6c8" stroke-width="3.6" stroke-linecap="round"/><circle cx="-9" cy="4.6" r="2.6" fill="#f1e6c8" ${st}/><circle cx="-6.6" cy="8" r="2.6" fill="#f1e6c8" ${st}/><circle cx="9" cy="-4.6" r="2.6" fill="#f1e6c8" ${st}/><circle cx="6.6" cy="-8" r="2.6" fill="#f1e6c8" ${st}/>`);
  return '';
}

// 지층 기둥(주상도). layers: 아래부터 [{k, h, f:[화석]}], x,y는 바닥 왼쪽
export function column(x, y, w, layers, { nums, marks = {} } = {}) {
  const R = rockDefs([...new Set(layers.filter(l => l.k).map(l => l.k))]);
  let o = R.defs, yy = y;
  layers.forEach((l, i) => {
    const top = yy - l.h;
    o += rect(x, top, w, l.h, R.fill(l.k), `stroke="${INK}" stroke-width="1.1"`);
    (l.f || []).forEach((f, j, a) => { o += fossil(f, x + w * (j + 1) / (a.length + 1), top + l.h / 2, Math.min(1, l.h / 24)); });
    if (l.name) o += tag(x + w + 12, top + l.h / 2, l.name, { r: 9.5, size: 12 });
    if (l.unc) o += wave(() => top, x, x + w, { amp: 2, per: 12, w: 2.4 });
    yy = top;
  });
  return o;
}

// ── 부드러운 곡선(점을 지나는 Catmull-Rom)
export function smooth(p, { c = INK, w = 2.2, dash, fill = 'none' } = {}) {
  let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], e = p[i + 1], f = p[i + 2] || e;
    d += `C${r1(b[0] + (e[0] - a[0]) / 6)} ${r1(b[1] + (e[1] - a[1]) / 6)} ${r1(e[0] - (f[0] - b[0]) / 6)} ${r1(e[1] - (f[1] - b[1]) / 6)} ${r1(e[0])} ${r1(e[1])}`;
  }
  return `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round" stroke-linejoin="round"/>`;
}

// ── 깊이-온도 그래프(관계를 보이는 간략한 모양). t: 0~1, d: 깊이(km)
export const GEO = [[0.04, 0], [0.32, 25], [0.50, 50], [0.62, 100], [0.71, 150]];
export const DRY = [[0.52, 0], [0.64, 40], [0.74, 70], [0.80, 100], [0.93, 150]];
export const WET = [[0.52, 0], [0.42, 30], [0.46, 65], [0.55, 100], [0.66, 150]];
export function depthTemp({ x0 = 52, y0 = 40, w = 280, h = 210, wet = true, legend = true, size = 12.5 } = {}) {
  const X = t => x0 + t * w, Y = d => y0 + d / 150 * h, P = arr => arr.map(([t, d]) => [X(t), Y(d)]);
  let o = A(x0, y0, x0 + w + 14, y0, { w: 1.4, head: 8 }) + A(x0, y0, x0, y0 + h + 16, { w: 1.4, head: 8 })
    + TE(x0 + w + 14, y0 - 8, '온도', { size }) + TS(x0 - 46, y0 - 22, '깊이(km)', { size });
  for (const d of [50, 100, 150]) o += line(x0, Y(d), x0 + w, Y(d), { c: '#d9d2c2', w: 0.9, dash: '3 4' }) + TE(x0 - 6, Y(d) + 4, String(d), { size });
  o += TE(x0 - 6, y0 + 4, '0', { size });
  o += smooth(P(GEO), { c: INK, w: 2.6 }) + smooth(P(DRY), { c: HOT, w: 2.4 });
  if (wet) o += smooth(P(WET), { c: '#1f6fb0', w: 2.4, dash: '7 4' });
  if (legend) {
    const items = [[INK, '지온', ''], [HOT, '맨틀 용융점(물 없음)', ''], ...(wet ? [['#1f6fb0', '맨틀 용융점(물 있음)', '7 4']] : [])];
    let yy = y0 + h + 34;
    for (const [c, t, dash] of items) { o += line(x0 - 30, yy - 4, x0, yy - 4, { c, w: 2.6, dash }) + TS(x0 + 8, yy, t, { size }); yy += 18; }
  }
  return { g: o, X, Y };
}

// ── 한반도 간략 지도(경위도를 그대로 옮긴 단순한 윤곽)
const SOUTH = [[126.1, 37.72], [126.55, 37.75], [126.62, 37.45], [126.78, 37.18], [126.45, 36.98], [126.15, 36.72], [126.4, 36.5], [126.55, 36.3], [126.5, 36.02], [126.72, 35.94], [126.45, 35.72], [126.5, 35.5], [126.26, 35.13], [126.38, 34.86], [126.28, 34.56], [126.54, 34.29], [126.86, 34.46], [127.12, 34.55], [127.22, 34.43], [127.5, 34.47], [127.38, 34.72], [127.68, 34.86], [127.98, 34.9], [128.3, 34.83], [128.46, 34.72], [128.68, 34.9], [128.6, 35.08], [129.05, 35.05], [129.3, 35.28], [129.42, 35.52], [129.45, 35.76], [129.57, 36.06], [129.38, 36.04], [129.42, 36.4], [129.45, 36.72], [129.42, 37.05], [129.2, 37.42], [128.95, 37.77], [128.58, 38.22], [128.36, 38.6], [128.05, 38.3], [127.5, 38.32], [127.05, 38.05], [126.68, 37.95], [126.4, 37.82]];
const NORTH = [[126.1, 37.72], [125.65, 37.72], [125.2, 37.9], [124.7, 38.1], [125.1, 38.35], [125.35, 38.65], [125.3, 39.2], [127.4, 39.4], [127.55, 39.25], [128.36, 38.6], [128.05, 38.3], [127.5, 38.32], [127.05, 38.05], [126.68, 37.95], [126.4, 37.82]];
export function korea({ x = 0, y = 0, w = 320, lon = [124.5, 132.1], lat = [33.0, 38.75] } = {}) {
  const k = w / ((lon[1] - lon[0]) * 0.81), h = (lat[1] - lat[0]) * k;
  const P = (lo, la) => [x + (lo - lon[0]) * 0.81 * k, y + (lat[1] - la) * k];
  const poly_ = (pp, fill, c = '#6d6350', sw = 1.2, extra = '') => `<polygon points="${pp.map(q => P(...q).map(r1).join(',')).join(' ')}" fill="${fill}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" ${extra}/>`;
  const id = 'e2k' + (++seq);
  const base = rect(x, y, w, h, '#e7f1f6') + `<clipPath id="${id}"><rect x="${x}" y="${r1(y)}" width="${w}" height="${r1(h)}"/></clipPath>`;
  const land = `<g clip-path="url(#${id})">` + poly_(NORTH, '#ece9e0', '#a39b89', 1) + poly_(SOUTH, '#f6f1e2') + '</g>';
  const [jx, jy] = P(126.55, 33.38);
  const isl = fill => `<ellipse cx="${r1(jx)}" cy="${r1(jy)}" rx="${r1(0.38 * 0.81 * k)}" ry="${r1(0.17 * k)}" fill="${fill}" stroke="#6d6350" stroke-width="1.1"/>`;
  const [ux, uy] = P(130.87, 37.5), [dx, dy] = P(131.87, 37.24), [bx, by] = P(124.68, 37.96);
  const islands = isl('#f6f1e2') + circ(ux, uy, Math.max(3.4, 0.09 * k), '#f6f1e2', 'stroke="#6d6350" stroke-width="1.1"') + circ(dx, dy, 2.2, '#f6f1e2', 'stroke="#6d6350" stroke-width="1"') + circ(bx, by, 3.2, '#f6f1e2', 'stroke="#6d6350" stroke-width="1"');
  const region = (pts2, fill) => `<g clip-path="url(#${id}s)">${poly_(pts2, fill, 'none', 0)}</g>`;
  const sclip = `<clipPath id="${id}s">${poly_(SOUTH, '#000')}</clipPath>`;
  return { g: base + land + islands + sclip, P, region, isl, h, k, frame: rect(x, y, w, h, 'none', 'stroke="#6d6350" stroke-width="1"') };
}

// ── 퇴적 구조 단면. 왼쪽 위 (x,y), 크기 w×h. flip이면 위아래를 뒤집는다.
export function sed(kind, x, y, w, h, { flip = false } = {}) {
  const id = 'e2s' + (++seq);
  const bg = { graded: '#efe3c3', cross: '#f0dfae', ripple: '#e9ddc0', crack: '#c9a982' }[kind];
  let o = rect(x, y, w, h, bg);
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  if (kind === 'graded') {
    for (let row = 0, yy = y + h - 7; yy > y + 3; row++) {
      const t = (y + h - yy) / h, r = Math.max(1, 7 * (1 - t) ** 1.4 + 0.9);
      for (let xx = x + 4 + (row % 2) * r; xx < x + w - 2; xx += r * 2.5 + 1) o += `<ellipse cx="${r1(xx + rnd() * 2)}" cy="${r1(yy + rnd() * 2)}" rx="${r1(r)}" ry="${r1(r * 0.8)}" fill="#c9ab74" stroke="#7a6238" stroke-width=".8"/>`;
      yy -= r * 1.8 + 2.2;
    }
  }
  if (kind === 'cross') {
    const sets = 3, sh = h / sets;
    for (let i = 0; i < sets; i++) {
      const top = y + i * sh, bot = top + sh, dir = i === 1 ? 1 : 1;
      for (let xx = x - sh; xx < x + w + sh; xx += 15) o += `<path d="M${r1(xx)} ${r1(top)}C${r1(xx + 10 * dir)} ${r1(top + sh * 0.6)} ${r1(xx + 22 * dir)} ${r1(bot - 2)} ${r1(xx + sh * 1.5 * dir)} ${r1(bot)}" fill="none" stroke="#8d7446" stroke-width="1.2"/>`;
      if (i) o += line(x, top, x + w, top, { c: '#5e4a28', w: 1.8 });
    }
  }
  if (kind === 'ripple') {
    const L = 36;
    for (let yy = y + 16; yy < y + h - 4; yy += 16) {
      let d = `M${x - L} ${r1(yy)}`;
      for (let xx = x - L; xx < x + w + L; xx += L) d += `Q${r1(xx + L / 2)} ${r1(yy + 14)} ${r1(xx + L)} ${r1(yy)}`;
      o += `<path d="${d}" fill="none" stroke="#7a6238" stroke-width="1.5"/>`;
    }
  }
  if (kind === 'crack') {
    for (let yy = y + h * 0.55; yy < y + h - 4; yy += 9) o += line(x, yy, x + w, yy, { c: '#9a7a52', w: 0.8, dash: '6 4' });
    const n = Math.max(3, Math.round(w / 38));
    for (let i = 0; i < n; i++) {
      const cx = x + (i + 0.5) * w / n + (rnd() - 0.5) * 8, d = h * (0.45 + rnd() * 0.2);
      o += `<path d="M${r1(cx - 7)} ${r1(y)}L${r1(cx)} ${r1(y + d)}L${r1(cx + 7)} ${r1(y)}z" fill="#f4ead2" stroke="#6b4a26" stroke-width="1.2" stroke-linejoin="round"/>`;
    }
  }
  const t = flip ? `transform="translate(0 ${r1(2 * y + h)}) scale(1 -1)"` : '';
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><g ${t}>${o}</g></g>${rect(x, y, w, h, 'none', `stroke="${INK}" stroke-width="1.2"`)}`;
}

// ── 암석 순환 그림. labels: {mi, is, ss, sm, mm, im, sr, mr} 화살표 글(없으면 빈 화살표)
export function cycle(labels = {}, { w = 420, h = 300 } = {}) {
  const sx = w / 420, sy = h / 300;
  const N = { sed: [210, 38, '퇴적물', '#efe0b4'], sr: [352, 128, '퇴적암', '#e3d3a4'], met: [296, 252, '변성암', '#d9ccd8'], mag: [96, 252, '마그마', '#f6b49a'], ig: [62, 128, '화성암', '#d8d0c8'] };
  const at = k => [N[k][0] * sx, N[k][1] * sy];
  const edges = [['mag', 'ig', 'mi', -18], ['ig', 'sed', 'is', -16], ['sed', 'sr', 'ss', -16], ['sr', 'met', 'sm', -10], ['met', 'mag', 'mm', -14], ['ig', 'met', 'im', 10], ['sr', 'sed', 'sr', -16], ['met', 'sed', 'mr', -4]];
  let o = '', lab = '';
  for (const [a, b, key, bend] of edges) {
    if (labels[key] === false) continue;
    const [x1, y1] = at(a), [x2, y2] = at(b), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const p = [x1 + ux * 44, y1 + uy * 28], q = [x2 - ux * 46, y2 - uy * 30];
    const mx = (p[0] + q[0]) / 2 - uy * bend * 1.6, my = (p[1] + q[1]) / 2 + ux * bend * 1.6;
    o += Q(p[0], p[1], mx, my, q[0], q[1], { c: '#6d6350', w: 2, head: 8 });
    if (labels[key]) { const tx = (p[0] + q[0]) / 4 + mx / 2, ty = (p[1] + q[1]) / 4 + my / 2; lab += T(tx, ty + 4, labels[key], { size: 12.5, fill: '#7a2a1a', hw: 4 }); }
  }
  for (const k of Object.keys(N)) { const [cx, cy] = at(k); o += box(cx - 40, cy - 17, 80, 34, { fill: N[k][3], c: INK, sw: 1.2, rx: 12 }) + T(cx, cy + 5, N[k][2], { size: 14, halo: '' }); }
  return o + lab;
}
