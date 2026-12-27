// 개념 쪽 그림(l1…~l4…, map)과 문항 그림(fig-q)이 함께 쓰는 도구.
// 사물은 3D 그림 위에 이름표와 화살표를 얹고, 위치 관계·그림자는 SVG로 셈해 그린다. 태양이 오른쪽이면 밝은 반쪽도 오른쪽이다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m12-u03.shots.js';

export const put = shots('m12-u03', SHOTS);
export const INK = C.ink, RED = '#c2372c', GRN = '#1f6b47', SUN = '#f2b632', SKY = '#131b33', DIM = '#4a4f63', LIT = '#fff6d5';
// 고르게 흩어지는 가짜 난수(그릴 때마다 같다)
export const rnd = n => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
export const r1 = v => +(+v).toFixed(1);
let uid = 0;
const nid = () => 'm123' + (++uid);

export const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="${o.halo || '#fff'}" stroke-width="3" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 12, w: 700, ...o })}</g>`;
// 어두운 바탕 위 글자
export const W = (x, y, s, o = {}) => txt(r1(x), r1(y), s, { size: 12, w: 700, fill: '#fff', ...o });
export const A = (x1, y1, x2, y2, color = INK, width = 1.8) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), h = Math.min(5 + width * 1.6, L * 0.6), s = h * 0.5, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a);
  return `<path d="M${r1(x1)} ${r1(y1)}L${r1(bx + Math.cos(a))} ${r1(by + Math.sin(a))}" stroke="${color}" stroke-width="${width}" fill="none"/><path d="M${r1(x2)} ${r1(y2)}L${r1(bx - s * Math.sin(a))} ${r1(by + s * Math.cos(a))}L${r1(bx + s * Math.sin(a))} ${r1(by - s * Math.cos(a))}z" fill="${color}"/>`;
};
export const L = (x1, y1, x2, y2, { color = INK, w = 1, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${color}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const P = (d, { color = INK, w = 1.2, fill = 'none', dash = '', op = 1 } = {}) => `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="${fill}"${dash ? ` stroke-dasharray="${dash}"` : ''}${op < 1 ? ` opacity="${op}"` : ''}/>`;
export const O = (x, y, r, fill = 'none', stroke = INK, w = 1.2, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
export const R = (x, y, w, h, fill, rx = 6, stroke = 'none') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
// 지시선: 이름표에서 물건의 자리까지, 끝에 점
export const lead = (x1, y1, x2, y2, color = INK) => L(x1, y1, x2, y2, { color, w: 1 }) + `<circle cx="${r1(x2)}" cy="${r1(y2)}" r="2.2" fill="${color}" stroke="#fff" stroke-width=".7"/>`;
// 각도는 수학 방향(오른쪽 0°, 시계 반대 방향이 +)
export const pos = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
export const arcD = (cx, cy, r, a0, a1) => {
  const [x0, y0] = pos(cx, cy, r, a0), [x1, y1] = pos(cx, cy, r, a1);
  return `M${r1(x0)} ${r1(y0)}A${r1(r)} ${r1(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 0 : 1} ${r1(x1)} ${r1(y1)}`;
};
// 둥근 화살표: a1 > a0이면 시계 반대 방향
export const arcA = (cx, cy, r, a0, a1, color = INK, w = 1.8) => {
  const dir = a1 > a0 ? 1 : -1, back = dir * Math.min(Math.abs(a1 - a0) * 0.6, (7 / r) * 180 / Math.PI);
  const [bx, by] = pos(cx, cy, r, a1 - back), [x1, y1] = pos(cx, cy, r, a1);
  return P(arcD(cx, cy, r, a0, a1 - back * 0.8), { color, w }) + A(bx, by, x1, y1, color, w);
};
export const clipC = (x, y, r, body) => { const id = nid(); return `<clipPath id="${id}"><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/></clipPath><g clip-path="url(#${id})">${body}</g>`; };
export const clipR = (x, y, w, h, body, rx = 6) => { const id = nid(); return `<clipPath id="${id}">${R(x, y, w, h, '#000', rx)}</clipPath><g clip-path="url(#${id})">${body}</g>`; };
export const image = (name, x, y, w, h) => `<image href="https://docssam1.github.io/science-lab-assets/textbook/m12-u03/${name}.webp" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"/>`;
// 가운데(cx, cy)에 너비 w로 놓는 3D 그림. at(자리)로 이름표 좌표를 얻는다.
export const pic = (name, cx, cy, w) => {
  const s = SHOTS[name], h = w * s.h / s.w, x = cx - w / 2, y = cy - h / 2;
  return { g: image(name, x, y, w, h), h, at: a => [r1(x + s.at[a][0] * w), r1(y + s.at[a][1] * h)] };
};
// 검은 바탕 사진은 둥근 네모로 잘라 놓는다.
export const photo = (name, x, y, w, h, rx = 7) => { const s = SHOTS[name], k = Math.max(w / s.w, h / s.h), W0 = s.w * k, H0 = s.h * k; return clipR(x, y, w, h, image(name, x + (w - W0) / 2, y + (h - H0) / 2, W0, H0), rx); };
// 3D 달 사진(0 삭, 2 상현, 4 보름, 6 하현)
export const moon3d = (n, x, y, r) => clipC(x, y, r, image('phase-' + n, x - r / 0.4315 / 2, y - r / 0.4315 / 2, r / 0.4315, r / 0.4315));
// 위상: e = 태양-지구-달의 각(0 삭, 90 상현, 180 보름, 270 하현). 남쪽을 보며 본 모양.
export const phase = (x, y, r, e, { dark = DIM, lit = LIT } = {}) => {
  const wax = e <= 180, k = Math.cos(e * Math.PI / 180), rx = r1(r * Math.abs(k));
  const d = `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx || 0.01} ${r} 0 0 ${k > 0 ? 0 : 1} 0 ${-r}z`;
  return `<g transform="translate(${r1(x)} ${r1(y)})">${O(0, 0, r, dark, 'none', 0)}${e % 360 ? `<path d="${d}" fill="${lit}" ${wax ? '' : 'transform="scale(-1 1)"'}/>` : ''}${O(0, 0, r, 'none', INK, 1)}</g>`;
};
// 우주에서 본 공: 태양이 있는 쪽(deg) 반만 밝다.
export const half = (x, y, r, deg = 0, { lit = LIT, dark = DIM } = {}) => {
  const [a, b] = pos(x, y, r, deg - 90), [c, d] = pos(x, y, r, deg + 90);
  return O(x, y, r, dark, 'none', 0) + `<path d="M${r1(a)} ${r1(b)}A${r} ${r} 0 0 0 ${r1(c)} ${r1(d)}z" fill="${lit}"/>` + O(x, y, r, 'none', INK, 1.1);
};
export const earthTop = (x, y, r, deg = 0) => half(x, y, r, deg, { lit: '#6fb3e8', dark: '#22406b' });
export const sun = (x, y, r) => { const id = nid(); return `<radialGradient id="${id}"><stop offset="0" stop-color="#fff0a8"/><stop offset=".72" stop-color="#ffc93c"/><stop offset="1" stop-color="#ef9a1c"/></radialGradient>${O(x, y, r, `url(#${id})`, '#c77a10', 1)}`; };
export const star = (x, y, r = 3.4, fill = '#fff') => { let d = ''; for (let i = 0; i < 10; i++) { const [a, b] = pos(x, y, i % 2 ? r * 0.45 : r, 90 + i * 36); d += (i ? 'L' : 'M') + r1(a) + ' ' + r1(b); } return `<path d="${d}z" fill="${fill}"/>`; };
// 지평선(산 그림자)
export const horizon = (x, y, w, h) => { const id = nid(), s = SHOTS['trail-south'], ih = w * s.h / s.w, top = y - 12;
  // 어두운 땅·나무만 남기고 하늘과 별 자취는 투명하게
  return `<filter id="${id}f" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .02 0 0 0 0 .027 0 0 0 0 .05 0 0 -22 0 2.7"/></filter><clipPath id="${id}c"><rect x="${x}" y="${top}" width="${w}" height="${y + h - top}"/></clipPath>`
    + `<g clip-path="url(#${id}c)"><image href="https://docssam1.github.io/science-lab-assets/textbook/m12-u03/trail-south.webp" x="${x}" y="${r1(y + h - ih * 0.93)}" width="${w}" height="${r1(ih)}" filter="url(#${id}f)"/></g>`; };

export const SIGNS = ['양', '황소', '쌍둥이', '게', '사자', '처녀', '천칭', '전갈', '궁수', '염소', '물병', '물고기'];
export const MONTH = [5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4]; // 태양이 그 별자리를 지나는 달
// 황도 12궁: 시계 반대 방향으로 양 → 물고기. full이면 「자리」까지 쓴다.
export const zodiac = (cx, cy, rad, { full = false, size = 12, band = full ? 30 : 23 } = {}) => {
  let g = O(cx, cy, rad + band, 'none', C.line, 1) + O(cx, cy, rad - band, 'none', C.line, 1);
  for (let i = 0; i < 12; i++) {
    const [a, b] = pos(cx, cy, rad - band, i * 30 + 15), [c, d] = pos(cx, cy, rad + band, i * 30 + 15);
    g += L(a, b, c, d, { color: C.line });
    const [x, y] = pos(cx, cy, rad, i * 30);
    g += txt(r1(x), r1(y - 1), SIGNS[i] + (full ? '자리' : ''), { size, w: 800 }) + txt(r1(x), r1(y + size + 1), MONTH[i] + '월', { size, w: 600, fill: GRN });
  }
  return g;
};

// ── 01 태양계의 천체
const PLANETS = ['수성', '금성', '지구', '화성', '목성', '토성', '천왕성', '해왕성'];
const l1System = () => {
  const sx = -14, sy = 112, rad = [62, 92, 122, 152, 238, 298, 370, 440], ang = [-24, 17, -13, 10, -13, 9, -8, 6], wd = [13, 19, 20, 16, 40, 68, 19, 27];
  const name = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
  let g = sun(sx, sy, 48) + T(17, sy + 4, '태양', { size: 12 });
  rad.forEach(r => { const a = Math.min(58, Math.asin(Math.min(1, 100 / r)) * 180 / Math.PI); g += P(arcD(sx, sy, r, -a, a), { color: '#a9a08a', w: 0.9 }); });
  for (let i = 0; i < 150; i++) { const r = 176 + rnd(i) * 30, a = -27 + rnd(i + 500) * 54; const [x, y] = pos(sx, sy, r, a); g += O(x, y, 0.7 + rnd(i + 900) * 1.1, '#8a7f6a', 'none', 0); }
  g += `<ellipse cx="236" cy="104" rx="232" ry="50" transform="rotate(-9 236 104)" fill="none" stroke="#3f7fae" stroke-width="1" stroke-dasharray="5 4"/>`;
  rad.forEach((r, i) => {
    const [x, y] = pos(sx, sy, r, ang[i]);
    g += i === 6 ? pic('uranus', x, y, 17).g : pic(name[i], x, y, wd[i]).g;
    g += T(x, y + (i === 6 ? 30 : i === 5 ? 27 : wd[i] / 2 + 13), PLANETS[i]);
  });
  const cx = 300, cy = 44;
  g += P(`M${cx} ${cy}L${cx + 50} ${cy - 25}L${cx + 46} ${cy - 13}z`, { color: 'none', fill: '#9cc4e4', op: 0.85 }) + O(cx, cy, 4.5, '#dcefff', '#3f7fae', 1);
  g += T(cx - 9, cy - 8, '혜성', { anchor: 'end' });
  const [bx, by] = pos(sx, sy, 196, 25);
  g += lead(230, 18, bx, by) + T(232, 16, '소행성대', { anchor: 'start' });
  return svg(480, 220, g);
};
const ballRow = (list, bottom, k) => list.map(([n, r, x, label]) => {
  const rr = r * k;
  if (n === 'saturn') { const s = SHOTS.saturn, h = rr * 2 / 0.98, w = h * s.w / s.h; return image(n, x - w / 2, bottom - rr * 2, w, h) + T(x, bottom + 17, label); }
  if (n === 'uranus') return pic(n, x, bottom - rr, rr * 2).g + T(x, bottom + 17, label);
  return image(n, x - rr, bottom - rr * 2, rr * 2, rr * 2) + T(x, bottom + 17, label);
}).join('');
const l1Inner = () => svg(480, 108, ballRow([['mercury', 0.38, 70, '수성'], ['venus', 0.95, 170, '금성'], ['earth', 1, 285, '지구'], ['mars', 0.53, 395, '화성']], 82, 38));
const l1Outer = () => svg(480, 134, ballRow([['jupiter', 11.2, 55, '목성'], ['saturn', 9.4, 205, '토성'], ['uranus', 4.0, 340, '천왕성'], ['neptune', 3.9, 430, '해왕성']], 112, 4.4));

export const GROW = [[0.38, 0.055], [0.95, 0.82], [1, 1], [0.53, 0.11], [11.2, 318], [9.4, 95], [4.0, 14.5], [3.9, 17.1]];
const l1Scatter = () => {
  const X = v => 62 + (v + 1.5) / 13.5 * 400, Y = v => 232 - (Math.log10(v) + 2) / 5 * 220;
  let g = '';
  [0.01, 0.1, 1, 10, 100, 1000].forEach(v => { g += L(62, Y(v), 462, Y(v), { color: C.line }) + txt(56, Y(v) + 4, v, { size: 11.5, anchor: 'end', fill: C.soft }); });
  for (let v = 0; v <= 12; v += 2) g += L(X(v), 232, X(v), 236) + txt(X(v), 250, v, { size: 11.5, fill: C.soft });
  g += L(62, 8, 62, 232, { w: 1.4 }) + L(62, 232, 466, 232, { w: 1.4 }) + txt(262, 268, '반지름(지구 = 1)', { size: 12 }) + `<g transform="translate(16 120) rotate(-90)">${txt(0, 0, '질량(지구 = 1)', { size: 12 })}</g>`;
  g += `<ellipse cx="${X(0.7)}" cy="${r1((Y(1) + Y(0.055)) / 2)}" rx="30" ry="46" fill="none" stroke="${GRN}" stroke-width="1.4" stroke-dasharray="5 3"/>`;
  g += `<ellipse cx="${X(7.4)}" cy="${r1((Y(318) + Y(14.5)) / 2)}" rx="145" ry="47" transform="rotate(-12 ${X(7.4)} ${r1((Y(318) + Y(14.5)) / 2)})" fill="none" stroke="#a5591c" stroke-width="1.4" stroke-dasharray="5 3"/>`;
  GROW.forEach(([a, b]) => { g += O(X(a), Y(b), 3.6, INK, '#fff', 0.8); });
  const lab = [[-18, 26, 'end'], [-16, -36, 'end'], [28, -15, 'start'], [50, 4, 'start'], [-9, -6, 'end'], [-9, -7, 'end'], [-9, -3, 'end'], [2, -10, 'start']];
  lab.forEach(([dx, dy, a], i) => { const [px, py] = [X(GROW[i][0]), Y(GROW[i][1])]; if (Math.hypot(dx, dy) > 22) g += L(px, py, px + dx - (a === 'start' ? 2 : -2), py + dy - 2, { color: C.soft, w: 0.8 }); g += T(px + dx, py + dy + 2, PLANETS[i], { anchor: a }); });
  g += T(X(2.5), Y(0.03), '지구형 행성', { fill: GRN, anchor: 'start' }) + T(X(8.2), Y(4.2), '목성형 행성', { fill: '#a5591c', anchor: 'start' });
  return svg(480, 274, g);
};
const l1Comet = () => {
  const cx = 276, cy = 100, a = 196, b = 74, fx = cx - Math.sqrt(a * a - b * b);
  const at = t => [cx + a * Math.cos(t * Math.PI / 180), cy - b * Math.sin(t * Math.PI / 180)];
  let g = `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" fill="none" stroke="#8d846f" stroke-width="1" stroke-dasharray="5 4"/>` + sun(fx, cy, 11);
  const comet = (t, len) => {
    const [x, y] = at(t); let s = '';
    if (len) { const d = Math.hypot(x - fx, y - cy), ux = (x - fx) / d, uy = (y - cy) / d; s += `<path d="M${r1(x - uy * 3)} ${r1(y + ux * 3)}L${r1(x + ux * len - uy * len * 0.13)} ${r1(y + uy * len + ux * len * 0.13)}L${r1(x + ux * len + uy * len * 0.13)} ${r1(y + uy * len - ux * len * 0.13)}L${r1(x + uy * 3)} ${r1(y - ux * 3)}z" fill="#8fbde0" opacity=".75"/>`; }
    return s + O(x, y, len ? 7 : 3, '#cfe7fb', 'none', 0, 'opacity=".85"') + O(x, y, 3, '#5a6b7c', INK, 0.8);
  };
  g += comet(12, 0) + comet(112, 24) + comet(158, 62) + comet(236, 26);
  g += arcA(cx, cy, 70, 25, 75, C.soft, 1.4);
  const [nx, ny] = at(158), d = Math.hypot(nx - fx, ny - cy);
  g += T(fx + 4, cy + 30, '태양') + lead(150, 82, nx + 2, ny + 1) + T(154, 90, '핵', { anchor: 'start' });
  g += lead(150, 22, nx + (nx - fx) / d * 40, ny + (ny - cy) / d * 40) + T(154, 20, '꼬리(태양 반대쪽)', { anchor: 'start' });
  g += T(468, 150, '멀리 있을 때', { anchor: 'end', size: 11.5, fill: C.soft });
  return svg(480, 184, g);
};

// ── 02 태양
const l2Photo = () => {
  const p = pic('sun-granule', 152, 102, 280);
  const g1 = p.at('granule'), sp = p.at('spot');
  return svg(480, 204, clipR(12, 4, 280, p.h, p.g, 8) + lead(318, 52, g1[0], g1[1]) + T(322, 50, '쌀알 무늬', { anchor: 'start', size: 13 }) + T(322, 68, '뜨거운 기체의 대류', { anchor: 'start', fill: C.soft })
    + lead(318, 122, sp[0], sp[1]) + T(322, 122, '흑점', { anchor: 'start', size: 13 }) + T(322, 140, '주위보다 온도가 낮다', { anchor: 'start', fill: C.soft }));
};
const l2Spots = () => {
  let g = '';
  [1, 2, 3].forEach((n, i) => {
    const p = pic('sun-day' + n, 82 + i * 158, 78, 138), a = p.at('a');
    g += p.g + O(a[0], a[1], 12, 'none', RED, 1.6) + T(82 + i * 158, 166, ['1일', '4일', '7일'][i], { size: 13 });
    g += T(22 + i * 158, 164, '동', { fill: C.soft }) + T(142 + i * 158, 164, '서', { fill: C.soft });
  });
  g += A(150, 182, 330, 182, RED, 2) + T(240, 198, '흑점이 옮겨 간 방향: 동 → 서', { fill: RED });
  return svg(480, 202, g);
};
const l2Atmos = () => {
  const c = pic('corona', 80, 80, 154), m = pic('limb', 248, 80, 160), f = pic('flare', 408, 80, 138);
  const cor = c.at('corona'), pr = m.at('prom'), ch = m.at('chromo'), fl = f.at('flare');
  let g = clipR(3, 3, 154, 154, c.g) + clipR(168, 30, 160, 100, m.g) + clipR(339, 11, 138, 138, f.g);
  g += lead(46, 172, cor[0], cor[1]) + T(46, 186, '코로나');
  g += lead(202, 158, pr[0] - 6, pr[1]) + T(200, 172, '홍염') + lead(292, 158, ch[0], ch[1] + 2) + T(294, 172, '채층');
  g += lead(372, 172, 385, 112) + T(372, 186, '광구') + lead(446, 172, fl[0] + 8, fl[1]) + T(448, 186, '플레어');
  return svg(480, 192, g);
};
const SCOPE = (x, y, w) => { const s = SHOTS.telescope, h = w * s.h / s.w; return { g: image('telescope', x, y, w, h), at: a => [r1(x + s.at[a][0] * w), r1(y + s.at[a][1] * h)] }; };
const l2Scope = () => {
  const p = SCOPE(128, 6, 262);
  const lab = (name, part, x, y, anchor) => { const q = p.at(part); return lead(x + (anchor === 'end' ? 4 : -4), y - 4, q[0], q[1]) + T(x, y, name, { anchor, size: 13 }); };
  return svg(480, 244, p.g + lab('대물렌즈', 'obj', 368, 24, 'start') + lab('경통', 'tube', 368, 58, 'start') + lab('균형추', 'weight', 368, 122, 'start') + lab('삼각대', 'tripod', 368, 196, 'start')
    + lab('보조 망원경', 'finder', 116, 36, 'end') + lab('접안렌즈', 'eye', 100, 92, 'end') + lab('가대', 'mount', 116, 160, 'end'));
};
export const PROJ = (x, y, w) => { const s = SHOTS['telescope-proj'], h = w * s.h / s.w; return { g: image('telescope-proj', x, y, w, h), at: a => [r1(x + s.at[a][0] * w), r1(y + s.at[a][1] * h)] }; };
const l2Project = () => {
  const p = PROJ(96, 4, 300), pl = p.at('plate'), sh = p.at('shade'), ob = p.at('obj');
  return svg(480, 236, p.g + lead(96, 196, pl[0], pl[1] + 12) + T(94, 212, '태양 투영판', { size: 13 }) + lead(118, 34, sh[0] - 4, sh[1] + 6) + T(114, 32, '햇빛 가리개', { anchor: 'end', size: 13 })
    + lead(374, 42, ob[0], ob[1] + 4) + T(378, 46, '대물렌즈', { anchor: 'start', size: 13 }));
};

// ── 03 지구의 운동
export const sunRays = (x1, x2, ys, color = '#d8911c') => ys.map(y => A(x1, y, x2, y, color, 2)).join('');
const l3Spin = () => {
  const p = pic('earth-polar', 200, 115, 176);
  return svg(480, 232, p.g + sunRays(438, 336, [70, 115, 160]) + T(392, 52, '햇빛', { fill: '#a5650c', size: 13 })
    + arcA(200, 115, 101, 40, 140, RED, 2.6) + T(200, 11, '자전: 시계 반대 방향(서 → 동)', { fill: RED })
    + W(150, 148, '밤', { size: 14 }) + T(252, 148, '낮', { size: 14 }) + lead(90, 70, 200, 115) + T(86, 68, '북극', { anchor: 'end' }));
};
const skyPhoto = (name, x, y, w, h) => ({ g: photo(name, x, y, w, h), at: (u, v) => { const s = SHOTS[name], k = Math.max(w / s.w, h / s.h); return [x + (w - s.w * k) / 2 + u * s.w * k, y + (h - s.h * k) / 2 + v * s.h * k]; } });
const YEL = '#ffd54a';
const northArrows = (px, py, rr) => [[rr * 0.5, 20, 110], [rr * 0.78, 150, 225]].map(([r, a, b]) => arcA(px, py, r, a, b, YEL, 2.4)).join('');
const l3North = () => {
  const p = skyPhoto('trail-north', 70, 4, 340, 234), q = p.at(0.5028, 0.34);
  return svg(480, 242, p.g + northArrows(q[0], q[1], 92) + lead(66, 60, q[0] - 3, q[1]) + T(62, 58, '북극성', { anchor: 'end', size: 13 }) + W(132, 30, '북쪽 하늘', { size: 13 }));
};
const l3Four = () => {
  const panel = (name, label, x, y) => {
    const p = skyPhoto(name, x, y, 234, 150);
    let g = p.g;
    if (name === 'trail-east') g += A(x + 68, y + 104, x + 124, y + 48, YEL, 3) + A(x + 130, y + 108, x + 186, y + 52, YEL, 3);
    if (name === 'trail-west') g += A(x + 52, y + 46, x + 108, y + 102, YEL, 3) + A(x + 122, y + 42, x + 178, y + 98, YEL, 3);
    if (name === 'trail-south') g += arcA(x + 117, y + 250, 190, 108, 72, YEL, 3);
    if (name === 'trail-north') { const q = p.at(0.5028, 0.34); g += northArrows(q[0], q[1], 60); }
    return g + W(x + 117, y + 142, label, { size: 13 });
  };
  return svg(480, 312, panel('trail-east', '동쪽 하늘', 3, 3) + panel('trail-south', '남쪽 하늘', 243, 3) + panel('trail-west', '서쪽 하늘', 3, 159) + panel('trail-north', '북쪽 하늘', 243, 159));
};
const l3Orbit = () => {
  const cx = 240, cy = 150, rr = 82;
  let g = O(cx, cy, rr, 'none', '#8d846f', 1.2) + arcA(cx, cy, rr + 12, 30, 62, RED, 2.2) + T(cx + 92, cy - 66, '공전', { fill: RED, anchor: 'start' });
  [[180, 6], [270, 9], [0, 12], [90, 3]].forEach(([e, m]) => {
    const [x, y] = pos(cx, cy, rr, e), [bx, by] = pos(cx, cy, e % 180 ? 122 : 150, e + 180);
    g += L(x, y, bx, by, { color: C.soft, w: 0.8, dash: '3 3' }) + earthTop(x, y, 10, e + 180);
    const [tx, ty] = pos(cx, cy, rr, e);
    g += T(tx + (e === 0 ? 26 : e === 180 ? -26 : 0), ty + (e === 90 ? -18 : e === 270 ? 26 : 22), m + '월 지구');
  });
  [['황소자리', 0], ['사자자리', 90], ['전갈자리', 180], ['물병자리', 270]].forEach(([n, a]) => {
    const [x, y] = pos(cx, cy, a % 180 ? 133 : 196, a);
    g += R(x - 40, y - 14, 80, 28, SKY, 8) + star(x - 30, y - 3, 3) + W(x + 5, y + 4, n);
  });
  g += sun(cx, cy, 20) + T(cx, cy + 34, '태양');
  return svg(480, 300, g);
};
// 별자리 모양은 알아보기 쉽게 간단히 그린 것이다.
const CON = {
  '목동': [[[0, 24, 3.6], [11, 7, 2.4], [15, -13, 1.9], [3, -28, 1.8], [-10, -15, 2], [-6, 3, 1.7], [15, 29, 1.9]], [[0, 1, 2, 3, 4, 5, 0], [0, 6]]],
  '사자': [[[22, 18, 3.3], [21, 5, 1.8], [12, -6, 2.6], [15, -18, 1.9], [26, -23, 1.6], [32, -13, 2], [-17, -6, 2.2], [-34, 8, 2.7], [-16, 9, 1.9]], [[0, 1, 2, 3, 4, 5], [2, 6, 7, 8, 0]]],
  '처녀': [[[-3, 27, 3.4], [6, 3, 2.3], [1, -13, 1.9], [-7, -27, 2], [31, -3, 1.9], [18, 3, 1.6], [-14, 9, 2]], [[0, 1, 2, 3], [1, 5, 4], [0, 6, 2]]],
  '백조': [[[1, -28, 3.3], [0, -6, 2.6], [2, 28, 2], [-20, -13, 2], [20, 5, 2.3], [32, 15, 1.7], [-31, -25, 1.5]], [[0, 1, 2], [6, 3, 1, 4, 5]]],
  '거문고': [[[-7, -20, 3.9], [5, -28, 1.5], [1, -9, 1.6], [-7, 16, 2], [6, 20, 2], [13, -4, 1.5]], [[0, 1, 2, 0], [2, 3, 4, 5, 2]]],
  '독수리': [[[0, -6, 3.6], [-7, -16, 2.3], [7, 4, 1.8], [-25, -23, 2], [-8, 11, 1.7], [8, 28, 1.8], [23, 9, 1.8]], [[1, 0, 2], [3, 4, 6], [4, 5], [0, 4]]],
  '페가수스': [[[-4, 17, 2.6], [-4, -10, 2.6], [23, -12, 2.6], [23, 15, 2.2], [-16, 21, 1.7], [-27, 13, 1.5], [-36, 0, 2.6], [-17, -20, 1.7], [-31, -26, 1.5]], [[0, 1, 2, 3, 0], [0, 4, 5, 6], [1, 7, 8]]],
  '안드로메다': [[[-31, 17, 2.7], [-13, 8, 2], [6, -2, 2.8], [30, -14, 2.6], [3, -15, 1.7], [-1, -26, 1.4]], [[0, 1, 2, 3], [2, 4, 5]]],
  '오리온': [[[-15, -18, 3.5], [13, -17, 2.7], [9, 1, 2.2], [2, 4, 2.3], [-5, 7, 2.2], [-12, 27, 2.3], [17, 23, 3.6], [0, -29, 1.5]], [[7, 0, 4, 5], [7, 1, 2, 6], [0, 1], [2, 3, 4]]],
  '황소': [[[-2, 5, 3.5], [14, 13, 1.9], [6, -2, 1.9], [-28, -24, 2.6], [-33, -6, 2], [26, 19, 1.8], [33, 25, 1.5], [22, -16, 1.6], [25, -18, 1.4], [23, -13, 1.3], [27, -14, 1.2]], [[3, 2, 1], [4, 0, 1], [1, 5, 6]]],
  '큰개': [[[-2, -10, 4.2], [17, -4, 2.3], [-6, 15, 2.7], [6, 24, 2.4], [-21, 26, 2], [-15, -21, 1.6], [-4, -27, 1.5]], [[1, 0, 2, 4], [2, 3], [0, 5, 6, 0]]],
};
const con = (name, x, y, k = 0.8) => { const [stars, lines] = CON[name], at = i => [x + stars[i][0] * k, y + stars[i][1] * k];
  return lines.map(l => P('M' + l.map(i => at(i).map(r1).join(' ')).join('L'), { color: '#6c7fb0', w: 0.7 })).join('') + stars.map((s, i) => O(...at(i), s[2] * 0.85, '#fff', 'none', 0)).join(''); };
const l3Season = () => {
  const panel = (x, y, title, list) => R(x, y, 236, 108, SKY) + W(x + 24, y + 19, title, { size: 13, fill: '#ffd54a' })
    + list.map((n, i) => { const cx = x + 236 * (i + 0.5) / list.length; const bg = Array.from({ length: 9 }, (_, j) => O(x + 236 * i / list.length + 6 + rnd(x + y + i * 31 + j) * (236 / list.length - 12), y + 26 + rnd(y + i * 17 + j * 7 + 3) * 56, 0.6, '#8190b8', 'none', 0)).join('');
      return bg + con(n, cx, y + 54, list.length > 2 ? 0.85 : 1) + W(cx, y + 98, n + '자리', { size: list.length > 2 ? 11.5 : 12 }); }).join('');
  return svg(480, 224, panel(2, 2, '봄', ['목동', '사자', '처녀']) + panel(242, 2, '여름', ['백조', '거문고', '독수리']) + panel(2, 114, '가을', ['페가수스', '안드로메다']) + panel(242, 114, '겨울', ['오리온', '황소', '큰개']));
};
const l3Zodiac = () => svg(480, 376, zodiac(240, 188, 150, { size: 15, band: 32 }) + O(240, 188, 66, 'none', '#8d846f', 1, 'stroke-dasharray="4 3"') + arcA(240, 188, 66, 25, 100, RED, 2) + sun(240, 188, 24) + T(240, 230, '태양', { size: 15 }) + T(240, 100, '지구 공전 궤도', { size: 15, fill: C.soft }));

// ── 04 달의 운동
const l4Phase = () => {
  const cx = 208, cy = 196;
  let g = O(cx, cy, 86, 'none', '#8d846f', 1, 'stroke-dasharray="4 4"') + arcA(cx, cy, 58, 30, 82, RED, 2.2) + T(cx + 26, cy - 22, '공전', { fill: RED }) + earthTop(cx, cy, 24) + T(cx, cy + 41, '지구');
  const names = ['삭', '초승달', '상현달', '', '보름달(망)', '', '하현달', '그믐달'];
  for (let i = 0; i < 8; i++) {
    const [x, y] = pos(cx, cy, 86, i * 45), [u, v] = pos(cx, cy, 146, i * 45);
    g += half(x, y, 12) + moon3d(i, u, v, 22);
    if (names[i]) g += T(u, i === 2 ? v - 27 : v + 37, names[i]);
  }
  g += sunRays(474, 414, [128, 164, 232, 268]) + T(446, 108, '햇빛', { fill: '#a5650c', size: 13 });
  g += T(82, 24, '바깥 달: 지구에서 본 모양', { size: 11.5, fill: C.soft }) + T(400, 372, '안쪽 달: 우주에서 본 모습', { size: 11.5, fill: C.soft });
  return svg(480, 384, g);
};
const l4Seq = () => svg(480, 108, R(2, 2, 476, 104, SKY, 8) + [[0, '음력 1일', '삭'], [1, '3일', '초승달'], [2, '8일', '상현달'], [4, '15일', '보름달'], [6, '22일', '하현달'], [7, '27일', '그믐달']].map(([n, d, name], i) => {
  const x = 42 + i * 79;
  return W(x, 18, d, { size: 11.5 }) + (n ? moon3d(n, x, 52, 24) : O(x, 52, 24, 'none', '#7c86a3', 1.2, 'stroke-dasharray="4 3"')) + W(x, 96, name);
}).join(''));
export const dusk = (x, y, w, h, glow = 'right') => {
  const id = nid();
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141c3a"/><stop offset=".7" stop-color="#2c3c6b"/><stop offset="1" stop-color="#57608a"/></linearGradient>${R(x, y, w, h, `url(#${id})`, 8)}`
    + clipR(x, y, w, h, glow ? `<ellipse cx="${glow === 'right' ? x + w - 24 : x + 24}" cy="${y + h - 20}" rx="${w * 0.22}" ry="${h * 0.24}" fill="#e98a45" opacity=".55"/>` : '', 8) + clipR(x, y, w, h, horizon(x, y + h - 26, w, 30), 8);
};
const l4Sky = () => svg(480, 250, dusk(2, 2, 476, 246)
  + moon3d(1, 396, 156, 20) + W(396, 192, '초승달 (3일 무렵)') + moon3d(2, 242, 64, 24) + W(242, 106, '상현달 (7일 무렵)') + moon3d(4, 82, 156, 24) + W(82, 196, '보름달 (15일 무렵)')
  + W(60, 241, '동', { size: 14 }) + W(240, 241, '남', { size: 14 }) + W(420, 241, '서', { size: 14 })
  + arcA(240, 236, 182, 62, 40, '#ffd54a', 2) + W(392, 70, '지는 방향', { fill: '#ffd54a' }));

// 두 원(태양·가리는 천체)의 접선으로 본그림자와 반그림자를 긋는다. 둘의 중심은 같은 높이 y.
export const shadows = (sx, R0, mx, r, y, xu, xp) => {
  const d = mx - sx, s = (R0 - r) / d, c = Math.sqrt(1 - s * s), t = (R0 + r) / d, k = Math.sqrt(1 - t * t);
  const a1 = [sx + R0 * s, R0 * c], a2 = [mx + r * s, r * c], b1 = [sx + R0 * t, R0 * k], b2 = [mx - r * t, -r * k];
  const at = (p, q, x) => p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0]);
  const um = at(a1, a2, xu), pe = at(b1, b2, xp); // pe < 0: 위 태양에서 아래로 건너간 선
  const tri = um >= 0 ? `M${r1(a2[0])} ${r1(y - a2[1])}L${r1(xu)} ${r1(y - um)}V${r1(y + um)}L${r1(a2[0])} ${r1(y + a2[1])}z`
    : `M${r1(a2[0])} ${r1(y - a2[1])}L${r1(a2[0] + a2[1] * (a2[0] - a1[0]) / (a1[1] - a2[1]))} ${y}L${r1(a2[0])} ${r1(y + a2[1])}z`;
  const pen = `M${r1(b2[0])} ${r1(y + b2[1])}L${r1(xp)} ${r1(y + pe)}V${r1(y - pe)}L${r1(b2[0])} ${r1(y - b2[1])}z`;
  const lines = [1, -1].map(f => L(a1[0], y - f * a1[1], xu, y - f * um, { color: '#6b6150', w: 0.9 }) + L(b1[0], y - f * b1[1], xp, y - f * pe, { color: '#a5650c', w: 0.9, dash: '5 3' })).join('');
  return { umbra: `<path d="${tri}" fill="#3d3a46" opacity=".75"/>`, penumbra: `<path d="${pen}" fill="#8b8794" opacity=".32"/>`, lines, um: x => at(a1, a2, x), pe: x => -at(b1, b2, x) };
};
const l4Solar = () => {
  const y = 98, s = shadows(48, 46, 262, 18, y, 374, 374);
  const g = sun(48, y, 46) + s.penumbra + s.umbra + s.lines + O(262, y, 18, '#b9b6ae', INK, 1.1) + earthTop(420, y, 48, 180) + clipC(420, y, 48, s.penumbra + s.umbra)
    + O(420, y, 48, 'none', INK, 1.1) + T(48, 162, '태양') + T(262, 68, '달(삭)') + T(420, 162, '지구')
    + lead(320, 180, 356, y + 2) + T(316, 186, '본그림자: 개기 일식', { anchor: 'end' })
    + lead(332, 16, 356, y - 28) + T(328, 16, '반그림자: 부분 일식', { anchor: 'end' });
  return svg(480, 194, g);
};
export const eclipseFrame = (x, y, w, dx) => {
  const cx = x + w / 2, cy = y + w / 2, r = w * 0.27;
  if (dx === 0) return photo('corona', x, y, w, w);
  return R(x, y, w, w, '#06070d', 7) + clipR(x, y, w, w, sun(cx, cy, r) + O(cx + dx * r, cy, r * 1.02, '#06070d', '#06070d', 0));
};
const l4SolarSeq = () => {
  let g = T(6, 14, '동(왼쪽)', { anchor: 'start', size: 11.5, fill: C.soft }) + T(240, 14, '남쪽 하늘', { size: 11.5, fill: C.soft }) + T(474, 14, '서(오른쪽)', { anchor: 'end', size: 11.5, fill: C.soft });
  [1.25, 0.6, 0, -0.6, -1.25].forEach((dx, i) => { g += eclipseFrame(4 + i * 96, 22, 88, dx) + T(48 + i * 96, 126, ['①', '②', '③ 개기', '④', '⑤'][i]); });
  g += A(96, 142, 384, 142, RED, 1.8) + T(240, 160, '시간이 지나는 차례', { fill: RED, size: 11.5 });
  return svg(480, 166, g);
};
const l4Lunar = () => {
  const y = 96, s = shadows(48, 46, 272, 30, y, 452, 420);
  const g = sun(48, y, 46) + s.penumbra + s.umbra + s.lines + earthTop(272, y, 30, 180) + O(408, y, 9, '#b4533a', INK, 1.1)
    + T(48, 160, '태양') + T(272, 52, '지구') + lead(440, 58, 411, y - 7) + T(444, 54, '달(망)')
    + lead(352, 174, 372, y + 8) + T(348, 182, '지구의 본그림자', { anchor: 'end' }) + lead(360, 16, 376, y - 42) + T(356, 18, '지구의 반그림자', { anchor: 'end' });
  return svg(480, 190, g);
};
const l4Tilt = () => {
  const y = 86, ex = 300, t = 16 * Math.PI / 180, r = 108, dx = r * Math.cos(t), dy = r * Math.sin(t);
  let g = L(20, y, 470, y, { color: '#6b6150', w: 1.3 }) + L(ex - dx - 34, y - dy - 10.6, ex + dx + 34, y + dy + 10.6, { color: RED, w: 1.3, dash: '6 3' });
  g += sun(44, y, 26) + earthTop(ex, y, 22, 180) + half(ex - dx, y - dy, 10, 180) + half(ex + dx, y + dy, 10, 180);
  g += P(arcD(ex, y, 66, 164, 180), { color: RED, w: 1.4 }) + T(ex - 74, y - 6, '약 5°', { fill: RED, anchor: 'end' });
  g += T(44, y + 42, '태양') + T(ex, y + 40, '지구') + T(ex - dx - 4, y - dy - 17, '삭일 때의 달') + T(ex + dx, y + dy + 28, '망일 때의 달')
    + T(130, y + 20, '지구의 공전 궤도면') + T(424, y - 10, '달의 공전 궤도면', { fill: RED }) + T(14, 152, '기울기를 크게 그렸다', { anchor: 'start', size: 11.5, fill: C.soft });
  return svg(480, 160, g);
};

// ── 개념 지도
const map = (o = {}) => {
  const box = (x, y, w, t, fill = '#fff', color = INK) => R(x, y - 13, w, 26, fill, 7, '#a89c7f') + txt(x + w / 2, y + 4, t, { size: 12, w: 700, fill: color });
  const blank = (x, y, w, mark, word) => o.blank ? box(x, y, w, o.answer ? `${mark} ${word}` : mark, '#fdf6e3', o.answer ? RED : INK) : box(x, y, w, word);
  const link = (x1, y1, x2, y2) => P(`M${x1} ${y1}H${(x1 + x2) / 2}V${y2}H${x2}`, { color: '#a89c7f', w: 1.2 });
  const rows = [28, 76, 128, 178];
  let g = rows.map(y => link(68, 103, 90, y)).join('') + R(4, 85, 64, 36, GRN, 9) + txt(36, 108, '태양계', { size: 13, w: 800, fill: '#fff' });
  ['천체', '태양', '지구의 운동', '달의 운동'].forEach((n, i) => { g += box(90, rows[i], 92, n, '#e6efe7') + L(182, rows[i], 202, rows[i], { color: '#a89c7f', w: 1.2 }); });
  g += box(202, 28, 82, '지구형 행성') + box(290, 28, 112, o.blank ? (o.answer ? '㉠ 목성형 행성' : '㉠ 행성') : '목성형 행성', o.blank ? '#fdf6e3' : '#fff', o.blank && o.answer ? RED : INK) + box(408, 28, 70, '작은 천체');
  g += box(202, 76, 70, '광구') + box(280, 76, 70, '대기') + box(358, 76, 120, '태양 활동');
  g += blank(202, 116, 70, '㉡', '자전') + A(276, 116, 296, 116, C.soft, 1.4) + box(300, 116, 178, '일주 운동(하루)');
  g += blank(202, 146, 70, '㉢', '공전') + A(276, 146, 296, 146, C.soft, 1.4) + box(300, 146, 178, '연주 운동(일 년)');
  g += box(202, 180, 134, '위상 변화') + box(344, 180, 134, '일식 · 월식');
  return svg(480, 196, g);
};

export const FIGC = { l1System, l1Inner, l1Outer, l1Scatter, l1Comet, l2Photo, l2Spots, l2Atmos, l2Scope, l2Project, l3Spin, l3North, l3Four, l3Orbit, l3Season, l3Zodiac, l4Phase, l4Seq, l4Sky, l4Solar, l4SolarSeq, l4Lunar, l4Tilt, map };
