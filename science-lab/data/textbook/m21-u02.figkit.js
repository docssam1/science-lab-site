// 2-1 2단원 그림에 함께 쓰는 도구: 3D 사진 얹기, 이름표, 지시선, 화살표, 지도 자르기.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m21-u02.shots.js';
export { C, svg, txt };

const put = shots('m21-u02', SHOTS);
export const fit = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const r1 = v => +v.toFixed(1);
export const INK = C.ink, GRN = '#1f6b47', RED = '#b4322a', BLU = '#1f55a0', GRID = '#dbd2bd';
export const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 12, w: 700, ...o })}</g>`;
export const TS = (x, y, s, o = {}) => T(x, y, s, { anchor: 'start', ...o });
export const TE = (x, y, s, o = {}) => T(x, y, s, { anchor: 'end', ...o });
export const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const path = (pts, { c = INK, w = 2.4, dash = '', fill = 'none', close = false } = {}) => `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}${close ? 'Z' : ''}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const d = (s, { c = INK, w = 1.4, fill = 'none', dash = '' } = {}) => `<path d="${s}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const box = (x, y, w, h, fill = '#fff', stroke = INK) => rect(x, y, w, h, fill, `rx="7" stroke="${stroke}" stroke-width="1.3"`);
export const dot = (x, y, r = 2.4, c = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
export const tri = (x, y, ux, uy, len, half, c) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
export const arrow = (x1, y1, x2, y2, { c = INK, w = 1.8, halo = false } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n, k = 4 + w * 2.2;
  return (halo ? line(x1, y1, x2 - ux * k * 0.7, y2 - uy * k * 0.7, { c: '#fff', w: w + 3 }) + tri(x2 + ux * 2.5, y2 + uy * 2.5, ux, uy, k + 5, k * 0.62 + 2.5, '#fff') : '')
    + line(x1, y1, x2 - ux * k * 0.7, y2 - uy * k * 0.7, { c, w }) + tri(x2, y2, ux, uy, k, k * 0.55, c);
};
// 지시선: 이름표 쪽(x1,y1)에서 물건의 자리(p)까지. 사진 위에서도 보이게 흰 테를 두른다.
export const lead = (x1, y1, p) => line(x1, y1, p[0], p[1], { c: '#fff', w: 2.8 }) + line(x1, y1, p[0], p[1], { w: 0.9 }) + dot(p[0], p[1], 2.6, '#fff') + dot(p[0], p[1], 1.8);
// 사진을 네모 칸에 꽉 채워 자른다
let clipSeq = 0;
export const cover = (name, x, y, w, h, { rx = 8, ax = 0.5, ay = 0.5 } = {}) => {
  const s = SHOTS[name], k = Math.max(w / s.w, h / s.h), iw = s.w * k, ih = s.h * k, ix = x - (iw - w) * ax, iy = y - (ih - h) * ay, id = 'm21u2c' + (++clipSeq);
  return { g: `<clipPath id="${id}"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}"/></clipPath><image clip-path="url(#${id})" href="https://docssam1.github.io/science-lab-assets/textbook/m21-u02/${name}.webp" x="${r1(ix)}" y="${r1(iy)}" width="${r1(iw)}" height="${r1(ih)}"/>`,
    at: a => [r1(ix + s.at[a][0] * iw), r1(iy + s.at[a][1] * ih)] };
};
// 세계 지도 사진의 한 부분(경도·위도 범위)을 칸에 그린다. 경도는 −20°~340° 기준. P(lon,lat) → 화면 좌표
export const map = (name, x, y, w, { lon = [-20, 340], lat = [80, -70] } = {}) => {
  const s = SHOTS[name], [tx, ty] = s.at.tl, [bx, by] = s.at.br;
  const norm = l => ((l + 20) % 360 + 360) % 360 - 20;
  const fx = l => tx + (l + 20) / 360 * (bx - tx), fy = a => ty + (80 - a) / 150 * (by - ty);
  const vx = fx(lon[0]) * 1000 * s.w, vw = (fx(lon[1]) - fx(lon[0])) * 1000 * s.w, vy = fy(lat[0]) * 1000 * s.h, vh = (fy(lat[1]) - fy(lat[0])) * 1000 * s.h;
  const h = w * vh / vw;
  const P = (l, a) => [r1(x + (norm(l) - lon[0]) / (lon[1] - lon[0]) * w), r1(y + (lat[0] - a) / (lat[0] - lat[1]) * h)];
  return { h: r1(h), P, g: `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" viewBox="${r1(vx)} ${r1(vy)} ${r1(vw)} ${r1(vh)}" preserveAspectRatio="none"><image href="https://docssam1.github.io/science-lab-assets/textbook/m21-u02/${name}.webp" x="0" y="0" width="${s.w * 1000}" height="${s.h * 1000}" preserveAspectRatio="none"/></svg>` + rect(x, y, w, h, 'none', `stroke="${C.line}" stroke-width="1"`) };
};
// 화산 세모, 지진 점
export const volcano = (x, y, r = 5) => `<path d="M${r1(x)} ${r1(y - r)}L${r1(x + r)} ${r1(y + r * 0.75)}L${r1(x - r)} ${r1(y + r * 0.75)}z" fill="#e0561f" stroke="#4d1806" stroke-width="1.1"/>`;
export const quake = (x, y, r = 2.6) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="#b4221c" stroke="#fff" stroke-width=".7"/>`;
export const rnd = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
// 동그란 기호표
export const mark = (x, y, s, { r = 11, fill = '#fff', c = INK, size = 15 } = {}) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="1.4"/>` + txt(r1(x), r1(y + size * 0.36), s, { size, w: 800, fill: c });

// 대서양 둘레(남아메리카~아프리카): 지도 사진의 오른쪽 끝(서경)과 왼쪽 끝을 이어 붙인다
export const atlantic = (x, y, w, { lon = [-85, 55], lat = [15, -40] } = {}) => {
  const k = w / (lon[1] - lon[0]), lw = (-20 - lon[0]) * k;
  const a = map('world-base', x, y, lw, { lon: [lon[0] + 360, 340], lat }), b = map('world-base', x + lw, y, w - lw, { lon: [-20, lon[1]], lat });
  const h = a.h;
  return { h, P: (l, t) => [r1(x + (l - lon[0]) * k), r1(y + (lat[0] - t) / (lat[0] - lat[1]) * h)], g: a.g + b.g };
};
// 판의 경계·지진·화산의 자리(경도, 위도). 지도 위에 SVG로 얹는다
export const BOUND = [
  [[-18,66],[-30,60],[-35,53],[-28,45],[-28,39],[-40,30],[-45,20],[-40,13],[-30,8],[-15,0],[-13,-15],[-14,-30],[-15,-45],[-5,-54]],
  [[-28,39],[-10,36],[3,37],[12,37],[16,37],[22,35],[30,34],[36,36],[45,37],[50,31],[57,26],[62,25]],
  [[36,36],[36,30],[40,20],[43,13],[50,13],[57,14]],
  [[57,14],[66,5],[68,-12],[70,-25],[45,-42],[20,-53],[-5,-54]],
  [[70,-25],[90,-42],[110,-50],[140,-52],[160,-60]],
  [[62,25],[68,30],[73,35],[80,31],[90,27],[96,28],[95,22],[92,13],[94,4],[101,-6],[112,-10],[124,-10],[132,-6]],
  [[132,-6],[133,-2],[142,-3],[152,-6],[160,-11],[168,-19],[172,-22],[185,-17],[184,-26],[180,-37],[175,-42],[166,-47],[160,-60]],
  [[122,23],[128,27],[131,31],[137,34],[142,36],[145,42],[152,46],[161,53],[170,52],[185,51],[200,54],[212,60],[222,57],[232,50],[236,40],[243,33],[250,24]],
  [[250,24],[254,13],[257,2],[250,-15],[248,-30],[250,-45],[225,-55],[200,-65],[160,-60]],
  [[122,23],[121,17],[127,9],[128,1],[133,-2]],
  [[142,36],[143,27],[147,19],[145,12],[137,9],[128,1]],
  [[254,22],[263,15],[273,11],[278,7],[281,7],[279,-3],[280,-10],[288,-18],[289,-33],[285,-46],[290,-55]],
  [[270,15],[277,18],[288,20],[298,19],[299,12],[290,12],[281,9]],
  [[290,-55],[305,-54],[330,-55],[333,-59],[355,-54]],
  [[257,2],[265,2],[278,4]],
];
const segs = (line_, step, f) => { for (let i = 0; i + 1 < line_.length; i++) { const [a, b] = line_[i], [c, e] = line_[i + 1], dl = ((c - a + 540) % 360) - 180, n = Math.max(1, Math.round(Math.hypot(dl, e - b) / step)); for (let k = 0; k < n; k++) f(a + dl * k / n, b + (e - b) * k / n); } };
const inside = (m, x, y, bx, by, bw, bh, p = 2) => x > bx + p && x < bx + bw - p && y > by + p && y < by + bh - p;
// m = map()의 결과, b = [x, y, w, h] 보이는 칸
export const bounds = (m, b, { c = '#8a1f18', w = 1.6 } = {}) => BOUND.map(L => {
  let out = '', run = [];
  const flush = () => { if (run.length > 1) out += path(run, { c, w }); run = []; };
  segs(L, 1.5, (lo, la) => { const [x, y] = m.P(lo, la); if (!inside(m, x, y, ...b, 0.5) || (run.length && Math.abs(x - run[run.length - 1][0]) > b[2] / 3)) flush(); if (inside(m, x, y, ...b, 0.5)) run.push([x, y]); });
  flush(); return out;
}).join('');
export const quakes = (m, b, { r = 1.6, step = 4.2 } = {}) => {
  let out = '', s = 1;
  BOUND.forEach((L, n) => { const sub = [5, 6, 7, 11].includes(n); segs(L, step, (lo, la) => { for (let k = 0; k < (sub ? 2 : 1); k++) { s++; const j = sub ? 4.4 : 2; const [x, y] = m.P(lo + (rnd(s) - 0.5) * j, la + (rnd(s + 9) - 0.5) * j); if (inside(m, x, y, ...b, r)) out += `<circle cx="${x}" cy="${y}" r="${r}" fill="#c0271d"/>`; } }); });
  return out;
};
export const VOLC = () => {
  const out = [];
  let s = 3;
  const ring = (n, step, from = 0) => segs(BOUND[n].slice(from), step, (lo, la) => { s++; out.push([lo + (rnd(s) - 0.5) * 2, la + (rnd(s + 1) - 0.5) * 2]); });
  ring(7, 13); ring(11, 13); ring(9, 9); ring(10, 14); ring(6, 14); ring(5, 9, 8);
  out.push([-19, 65], [-28, 39], [-14, -8], [-13, -37], [15, 38], [25, 36], [37, -3], [39, 9], [44, 39], [-155, 19.5], [-91, 14]);
  return out;
};
export const volcanoes = (m, b, { r = 3.2 } = {}) => VOLC().map(q => { const [x, y] = m.P(...q); return inside(m, x, y, ...b, r) ? volcano(x, y, r) : ''; }).join('');
