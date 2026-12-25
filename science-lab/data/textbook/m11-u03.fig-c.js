// 1-1 3단원 「열」 개념 쪽 그림(l1…~l3…, map)과 두 그림 파일이 함께 쓰는 도구.
// 사물은 3D 그림 위에 이름표를 얹고, 입자 모형·그래프·바이메탈은 SVG로 그린다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m11-u03.shots.js';

export const put = shots('m11-u03', SHOTS);
export const INK = C.ink, RED = '#c8362c', BLUE = '#2866ad', GRN = '#2f6b4a', SOFT = C.soft, GRID = '#d9cfb8';
export const r1 = v => +v.toFixed(1);
export const L = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 12, w: 700, fill: INK, ...o });
export const LS = (x, y, t, o = {}) => L(x, y, t, { anchor: 'start', ...o });
export const LE = (x, y, t, o = {}) => L(x, y, t, { anchor: 'end', ...o });
// 그림 위에서도 읽히는 글자(흰 테두리)
export const W = (x, y, t, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3.4" stroke-linejoin="round">${L(x, y, t, o)}</g>`;
export const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const dot = (x, y, r = 2.6, c = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
export const tri = (x, y, ux, uy, len, half, c) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
export const arr = (x1, y1, x2, y2, { c = INK, w = 2, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n, h = Math.min(4 + w * 1.6, n * 0.5);
  return line(x1, y1, x2 - ux * h * 0.8, y2 - uy * h * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, h, h * 0.55, c);
};
// 굽은 화살표: 제어점 하나의 곡선
export const bend = (x1, y1, cx, cy, x2, y2, { c = INK, w = 2 } = {}) => {
  const n = Math.hypot(x2 - cx, y2 - cy), ux = (x2 - cx) / n, uy = (y2 - cy) / n, h = 4 + w * 1.6;
  return `<path d="M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(x2 - ux * h * 0.7)} ${r1(y2 - uy * h * 0.7)}" stroke="${c}" stroke-width="${w}" fill="none"/>` + tri(x2, y2, ux, uy, h, h * 0.55, c);
};
export const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 0.9 }) + dot(x1, y1, 1.9);
export const mark = (x, y, t) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="10" fill="#fff" stroke="${INK}" stroke-width="1.3"/>` + L(x, y + 4.2, t, { size: 12 });
export const card = (x, y, w, h, fill = C.tint) => rect(x, y, w, h, fill, 'rx="7"');

// ── 입자 모형. 한 그림 안에서 크기와 수가 같다. tail은 빠르기를 나타내는 꼬리 길이.
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const particles = (x, y, { cols = 4, rows = 4, r = 6, gap = 17, tail = 8, jitter = 0, seed = 7, fill = '#8fb6d9' } = {}) => {
  const R = rnd(seed); let t = '', o = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const px = x + i * gap + (jitter ? (R() - 0.5) * jitter + (j % 2 ? jitter * 0.45 : -jitter * 0.45) : 0), py = y + j * gap + (jitter ? (R() - 0.5) * jitter : 0);
    const a = jitter ? R() * 6.283 : [0.8, 2.4, 3.9, 5.5][(i + j * 3) % 4], ux = Math.cos(a), uy = Math.sin(a);
    t += line(px + ux * r, py + uy * r, px + ux * (r + tail), py + uy * (r + tail), { c: INK, w: 1.5 });
    o += `<circle cx="${r1(px)}" cy="${r1(py)}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.1"/>`;
  }
  return t + o;
};
// 액체: 가깝지만 흐트러짐 / 고체: 규칙 배열
export const liquid = (x, y, tail, seed = 7, o = {}) => particles(x, y, { cols: 4, rows: 4, r: 6, gap: 20, jitter: 6, tail, seed, ...o });
export const box = (x, y, w, h) => rect(x, y, w, h, '#fff', `rx="8" stroke="${INK}" stroke-width="1.3"`);

// ── 그래프. 점은 값 그대로, 곡선은 점을 지나며 넘치지 않는 곡선.
export const graph = ({ x = 0, y = 0, w, h, l = 34, r = 12, t = 22, b = 32, xm, ym, y0 = 0, xs = 1, ys = 10, xl = xs, yl = ys, xname, yname }) => {
  const X = v => x + l + v / xm * (w - l - r), Y = v => y + h - b - (v - y0) / (ym - y0) * (h - t - b); let o = '';
  for (let v = 0; v <= xm + 1e-9; v += xs) { o += line(X(v), Y(y0), X(v), Y(ym), { c: GRID, w: 0.8 }); if (Math.abs(v / xl - Math.round(v / xl)) < 1e-9) o += L(X(v), Y(y0) + 13, v, { size: 11.5, w: 600 }); }
  for (let v = y0; v <= ym + 1e-9; v += ys) { o += line(X(0), Y(v), X(xm), Y(v), { c: GRID, w: 0.8 }); if (Math.abs(v / yl - Math.round(v / yl)) < 1e-9) o += LE(X(0) - 5, Y(v) + 4, v, { size: 11.5, w: 600 }); }
  o += line(X(0), Y(y0), X(xm) + 5, Y(y0), { w: 1.4 }) + line(X(0), Y(y0), X(0), Y(ym) - 5, { w: 1.4 });
  o += LE(x + w - 3, y + h - 4, xname, { size: 11.5 }) + LS(x + 3, y + 12, yname, { size: 11.5 });
  return { g: o, X, Y };
};
export const curve = (G, data, { c = INK, w = 2.4, dash = '', dots = true, square = false } = {}) => {
  const p = data.map(([a, b]) => [G.X(a), G.Y(b)]), n = p.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
  for (let i = 0; i < n; i++) m.push(!i ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]));
  let s = `M${r1(p[0][0])} ${r1(p[0][1])}`;
  for (let i = 0; i < n - 1; i++) { const k = (p[i + 1][0] - p[i][0]) / 3; s += `C${r1(p[i][0] + k)} ${r1(p[i][1] + m[i] * k)} ${r1(p[i + 1][0] - k)} ${r1(p[i + 1][1] - m[i + 1] * k)} ${r1(p[i + 1][0])} ${r1(p[i + 1][1])}`; }
  return `<path d="${s}" fill="none" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` + (dots ? p.map(([a, b]) => square ? rect(a - 2.8, b - 2.8, 5.6, 5.6, c) : dot(a, b, 3, c)).join('') : '');
};

// ── 바이메탈: 왼쪽 고정. bow > 0 이면 아래로, < 0 이면 위로 휜다. S자는 s.
export const strip = (x, y, len, bow, { top = '#c9743a', bottom = '#7d8794', t = 6, s = 0, ghost = false } = {}) => {
  const at = k => { const u = k / 24; return [x + len * u * (1 - 0.08 * Math.abs(bow) / len), y + bow * u * u + s * Math.sin(u * 2 * Math.PI)]; };
  const path = off => Array.from({ length: 25 }, (_, k) => { const [a, b] = at(k); return `${r1(a)} ${r1(b + off)}`; }).join('L');
  if (ghost) return `<path d="M${path(0)}" fill="none" stroke="${SOFT}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  return `<path d="M${path(-t / 2)}" fill="none" stroke="${top}" stroke-width="${t}"/><path d="M${path(t / 2)}" fill="none" stroke="${bottom}" stroke-width="${t}"/><path d="M${path(0)}" fill="none" stroke="#fff" stroke-width=".9"/><path d="M${path(-t)}" fill="none" stroke="${INK}" stroke-width=".8"/><path d="M${path(t)}" fill="none" stroke="${INK}" stroke-width=".8"/>`;
};
export const clampL = (x, y) => rect(x - 12, y - 13, 14, 26, '#3a4250', 'rx="2"');
export const flame = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="M0 -20C7 -10 10 -6 9 0C8 6 4 8 0 8S-8 6 -9 0C-10 -6 -3 -8 0 -20z" fill="#f29a2e" stroke="#b8561c" stroke-width="1"/><path d="M0 -8C3 -3 5 -1 4 2C3 5 2 6 0 6S-4 4 -4 1C-4 -2 -1 -3 0 -8z" fill="#ffe27a"/></g>`;
export const lamp = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})">${rect(-9, 9, 18, 16, '#e9eef2', `stroke="${INK}" stroke-width="1"`)}${flame(0, 2, 0.75)}</g>`;

// ── 01
const l1Thermo = () => {
  const a = put.fit('l1Thermo', 60, 14, 360, 150), tip = a.at('tip'), scr = a.at('screen'), b = a.at('bulb'), s = a.at('scale');
  return svg(370, 190, '<g transform="translate(-55 0)">' + a.g + W(240, 14, '알코올 온도계') + lead(b[0], b[1] + 6, b[0] + 8, b[1] + 34) + LS(b[0] + 12, b[1] + 44, '액체샘') + lead(s[0], s[1], s[0] + 26, s[1] + 24) + LS(s[0] + 30, s[1] + 32, '눈금')
    + lead(tip[0], tip[1], tip[0] + 4, 176) + LS(tip[0] + 9, 184, '금속 끝(온도 감지)') + lead(scr[0], scr[1], scr[0] + 14, 176) + LS(scr[0] + 18, 184, '전자 체온계의 화면') + '</g>');
};
const l1Particle = () => {
  const a = put.fit('cups', 118, 2, 244, 146), c = a.at('cold'), h = a.at('hot');
  return svg(480, 164, a.g + box(8, 30, 92, 92) + liquid(24, 46, 4, 3) + box(380, 30, 92, 92) + liquid(396, 46, 11, 3)
    + line(100, 50, c[0] - 6, c[1] - 20, { c: SOFT, dash: '3 3' }) + line(100, 110, c[0] - 6, c[1], { c: SOFT, dash: '3 3' })
    + line(380, 50, h[0] + 6, h[1] - 20, { c: SOFT, dash: '3 3' }) + line(380, 110, h[0] + 6, h[1], { c: SOFT, dash: '3 3' })
    + L(54, 140, '찬물의 입자') + L(426, 140, '따뜻한 물의 입자') + L(c[0] + 14, 162, '찬물') + L(h[0] + 14, 162, '따뜻한 물'));
};
const solid = (x, y, tail, fill, seed = 1) => particles(x, y - 3, { cols: 4, rows: 4, r: 6.5, gap: 23, tail, fill, seed });
const l1Heat = () => svg(480, 150,
  rect(36, 14, 160, 104, '#fbe3d3', `rx="6" stroke="${INK}" stroke-width="1.4"`) + solid(81, 32, 10, '#e98a63')
  + rect(284, 14, 160, 104, '#dcebf7', `rx="6" stroke="${INK}" stroke-width="1.4"`) + solid(329, 32, 3.5, '#8fb6d9')
  + `<path d="M204 54H246V40L282 66L246 92V78H204z" fill="#fff" stroke="${RED}" stroke-width="2.2"/>` + L(232, 71, '열', { size: 14, fill: RED })
  + L(116, 136, '온도가 높은 물체') + L(364, 136, '온도가 낮은 물체'));
const l1Graph = () => {
  const G = graph({ w: 480, h: 210, l: 42, xm: 10, ym: 80, xs: 1, xl: 2, ys: 10, yl: 10, xname: '시간(분)', yname: '온도(℃)' });
  const A = [70, 50, 40, 34, 30, 30], B = [10, 20, 25, 28, 30, 30];
  return svg(480, 210, G.g + line(G.X(0), G.Y(30), G.X(10), G.Y(30), { c: GRN, w: 1.3, dash: '6 4' })
    + curve(G, A.map((v, i) => [i * 2, v]), { c: RED }) + curve(G, B.map((v, i) => [i * 2, v]), { c: BLUE, square: true })
    + W(G.X(1.3), G.Y(62), 'A(뜨거운 물)', { anchor: 'start', fill: RED }) + W(G.X(2.2), G.Y(13), 'B(찬물)', { anchor: 'start', fill: BLUE }) + W(G.X(8), G.Y(38), '열평형 온도 30 ℃', { fill: GRN }));
};
const l1Melon = () => {
  const a = put.fit('l1Melon', 0, 16, 260, 150), m = a.at('melon'), b = a.at('bottle'), i = a.at('flowIn'), o = a.at('flowOut');
  return svg(260, 170, a.g + lead(m[0], m[1], 62, 18) + L(58, 13, '수박') + lead(b[0], b[1], 208, 18) + L(212, 13, '음료수 병')
    + arr(i[0] - 14, i[1] + 30, i[0] + 24, i[1] + 40, { c: BLUE, w: 2.4 }) + arr(o[0] - 20, o[1] + 58, o[0] + 16, o[1] + 46, { c: BLUE, w: 2.4 }) + W(130, 166, '흐르는 계곡물', { fill: BLUE }));
};

// ── 02
const l2Cond = () => {
  const a = put.fit('cond-rod', 6, 0, 428, 176), h = a.at('a'), k = a.at('b');
  let p = '';
  for (let i = 0; i < 13; i++) {
    const x = 62 + i * 26, y = 208, amp = Math.max(0.5, 7 - i * 0.6);
    p += `<circle cx="${x}" cy="${y}" r="8.5" fill="${i < 4 ? '#e98a63' : i < 8 ? '#f1bd8f' : '#c3cbd5'}" stroke="${INK}" stroke-width="1.1"/>`;
    if (amp > 1) p += [-1, 1].map(s => `<path d="M${x - 5} ${y + s * (10.5 + amp)}q5 ${s * 3.5} 10 0" fill="none" stroke="${INK}" stroke-width="${r1(0.8 + amp * 0.14)}"/>`).join('') + (amp > 4 ? [-1, 1].map(s => `<path d="M${x - 4} ${y + s * (14.5 + amp)}q4 ${s * 3} 8 0" fill="none" stroke="${INK}" stroke-width="1"/>`).join('') : '');
  }
  return svg(440, 268, a.g + line(h[0], h[1], 44, 180, { c: SOFT, dash: '4 3' }) + line(k[0], k[1], 394, 180, { c: SOFT, dash: '4 3' }) + rect(40, 180, 358, 56, '#fff', `rx="9" stroke="${INK}" stroke-width="1.2"`) + p
    + arr(70, 248, 366, 248, { c: RED, w: 2.6 }) + L(218, 264, '열이 전해지는 방향', { fill: RED }) + L(218, 175, '막대 속 입자를 크게 본 모습', { size: 11.5, fill: SOFT }) + LE(a.at('flame')[0] - 22, a.at('flame')[1], '가열') + W(h[0] + 190, h[1] - 14, '금속 막대'));
};
export const beaker = (x, y, w, h, water = '#d8ecf8', level = 0.78) => rect(x, y + h * (1 - level), w, h * level, water)
  + `<path d="M${x - 5} ${y - 3}L${x} ${y + 2}V${y + h - 6}Q${x} ${y + h} ${x + 6} ${y + h}H${x + w - 6}Q${x + w} ${y + h} ${x + w} ${y + h - 6}V${y}" fill="none" stroke="${INK}" stroke-width="1.6"/>` + line(x, y + h * (1 - level), x + w, y + h * (1 - level), { c: BLUE, w: 1 });
const l2Conv = () => {
  const a = put.fit('conv', 110, 2, 180, 232), t = a.at('t'), b = a.at('b'), lf = a.at('l'), rt = a.at('r');
  const cx = t[0], top = t[1] + 14, bot = b[1] - 14, dx = (rt[0] - cx) * 0.74;
  const loop = s => bend(cx + s * 7, bot, cx + s * 7, (top + bot) / 2, cx + s * 7, top + 4, { c: RED, w: 3.2 }) + bend(cx + s * 9, top, cx + s * dx, top - 6, cx + s * dx, (top + bot) / 2, { c: BLUE, w: 3.2 }) + bend(cx + s * dx, (top + bot) / 2 + 4, cx + s * dx, bot + 4, cx + s * 16, bot + 2, { c: BLUE, w: 3.2 });
  const f = a.at('flame');
  return svg(352, 236, '<g transform="translate(-24 0)">' + a.g + loop(-1) + loop(1) + lead(cx - 7, top + 26, 96, 56) + LE(92, 52, '데워진 물은', { fill: RED }) + LE(92, 68, '위로', { fill: RED }) + lead(cx + dx, (top + bot) / 2 + 8, 304, 130) + LS(308, 126, '식은 물은', { fill: BLUE }) + LS(308, 142, '아래로', { fill: BLUE }) + lead(f[0] + 6, f[1], 272, f[1]) + LS(276, f[1] + 4, '가열') + '</g>');
};
const l2Home = () => {
  const a = put.fit('room-heat', 2, 20, 206, 140), b = put.fit('room-cool', 212, 20, 206, 140);
  const p = a.at('dev'), q = b.at('dev'), c = a.at('center'), d = b.at('center'), ar = a.at('ceilR'), bf = b.at('floorR');
  return svg(420, 200, a.g + b.g
    + bend(p[0] + 8, p[1] - 30, p[0] + 2, ar[1] + 6, c[0] + 20, ar[1] + 14, { c: RED, w: 3.2 }) + bend(c[0] + 30, ar[1] + 18, ar[0] - 4, c[1] - 20, ar[0] - 34, c[1] + 16, { c: BLUE, w: 3.2 })
    + bend(q[0] + 20, q[1] + 16, q[0] + 24, bf[1] - 24, d[0] + 16, bf[1] - 20, { c: BLUE, w: 3.2 }) + bend(d[0] + 34, bf[1] - 26, bf[0] - 4, d[1], bf[0] - 34, d[1] - 30, { c: RED, w: 3.2 })
    + L(105, 14, '난방기는 아래쪽') + L(315, 14, '에어컨은 위쪽') + W(105, 176, '따뜻한 공기는 위로', { fill: RED }) + W(315, 176, '차가운 공기는 아래로', { fill: BLUE }) + L(210, 196, '빨강: 따뜻한 공기　파랑: 차가운 공기', { size: 11.5, fill: SOFT, w: 600 }));
};
const l2Fire = () => {
  const a = put.fit('l2Fire', 0, 8, 360, 200), f = a.at('from'), t = a.at('to');
  const wave = dy => { let d = `M${f[0]} ${f[1] + dy}`; const n = 7, s = (t[0] - f[0] - 10) / n; for (let i = 0; i < n; i++) d += `q${r1(s / 2)} ${i % 2 ? 7 : -7} ${r1(s)} 0`; return `<path d="${d}" fill="none" stroke="${RED}" stroke-width="2.4"/>` + tri(t[0], f[1] + dy, 1, 0, 10, 5, RED); };
  return svg(360, 220, a.g + wave(-24) + wave(0) + wave(24) + W((f[0] + t[0]) / 2, f[1] - 40, '복사', { fill: RED, size: 14 }) + L(180, 214, '사이에 전해 주는 물질이 없어도 된다', { size: 11.5 }));
};
const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#e0533f" stroke="${INK}" stroke-width="1.1"/>`;
const l2Model = () => {
  const names = [['relay-pass', '손에서 손으로 넘기기', '전도'], ['relay-carry', '공을 들고 걸어가기', '대류'], ['relay-throw', '공을 던지기', '복사']];
  let o = '';
  const A = names.map(([n], i) => put.fit(n, i * 162 + 1, 14, 154, 100));
  A.forEach((a, i) => { o += a.g + L(i * 162 + 78, 132, names[i][1]) + L(i * 162 + 78, 149, names[i][2], { fill: RED, size: 13 }); });
  const p = A[0].at('ball'), q = A[1].at('ball'), m = A[2].at('s'), e = A[2].at('e'), t = A[2].at('ball');
  return svg(486, 154, o + arr(20, 14, 134, 14, { w: 2 }) + arr(184, 14, 296, 14, { w: 2 }) + `<path d="M${m[0]} ${m[1]}Q${t[0]} ${r1(t[1] - 34)} ${e[0]} ${e[1]}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 4"/>` + tri(e[0], e[1], 0.55, 0.84, 9, 4.5, INK)
    + line(162, 6, 162, 150, { c: C.line, dash: '3 3' }) + line(324, 6, 324, 150, { c: C.line, dash: '3 3' }));
};
const tags = (W0, H0, name, list, fitBox) => { const a = put.fit(name, ...fitBox); return svg(W0, H0, a.g + list.map(([k, x, y, t, anchor = 'middle', dy = 0]) => { const [px, py] = a.at(k); return lead(px, py, x, y) + W(x, y + (dy || (y < py ? -4 : 13)), t, { anchor }); }).join('')); };
const l2Flask = () => tags(340, 250, 'l2Flask', [['cap', 280, 24, '마개'], ['gap', 290, 122, '진공'], ['mirror', 56, 176, '은빛 면', 'middle', 15], ['drink', 56, 108, '뜨거운 차']], [84, 8, 172, 232]);
const l2Wall = () => {
  const a = put.fit('l2Wall', 40, 4, 250, 192), w = a.at('window'), f = a.at('foam');
  return svg(300, 200, a.g + lead(w[0] + 14, w[1] - 10, 232, 52) + LS(236, 50, '이중창') + LS(236, 66, '(유리 두 장)', { size: 11.5 }) + lead(f[0], f[1], 232, 150) + LS(236, 148, '스타이로폼') + LS(236, 164, '단열재', { size: 11.5 })
    + LS(6, 100, '바깥', { size: 12.5 }) + LE(296, 100, '집 안', { size: 12.5 }));
};
const l2Pan = () => tags(300, 170, 'l2Pan', [['bottom', 44, 148, '금속 몸통'], ['handle', 244, 130, '나무 손잡이'], ['ladle', 120, 20, '금속 국자', 'middle', -5]], [14, 8, 280, 152]);

// ── 03
const l3Heat = () => {
  const a = put.fit('sand-lamp', 30, 14, 360, 236), w = a.at('water'), s = a.at('sand'), l = a.at('waterLamp'), m = a.at('sandLamp');
  return svg(420, 286, a.g + L(210, 14, '같은 전등', { size: 12 }) + lead(l[0] + 22, l[1] - 26, 188, 20) + lead(m[0] - 22, m[1] - 26, 232, 20)
    + L(w[0] + 14, 264, '물 (같은 질량)') + L(s[0] + 14, 264, '모래 (같은 질량)') + L(w[0] + 14, 281, '온도가 조금 오른다', { fill: BLUE }) + L(s[0] + 14, 281, '온도가 많이 오른다', { fill: RED }));
};
const l3Coast = () => {
  const G = graph({ w: 420, h: 200, l: 36, xm: 24, ym: 32, y0: 8, xs: 3, xl: 6, ys: 4, yl: 4, xname: '시각(시)', yname: '기온(℃)' });
  return svg(420, 200, G.g + curve(G, [[0, 18], [6, 17], [12, 22], [15, 23], [18, 21], [24, 18]], { c: BLUE, dots: false }) + curve(G, [[0, 15], [6, 12], [12, 26], [15, 29], [18, 23], [24, 15]], { c: RED, dots: false, dash: '8 3' })
    + W(G.X(15), G.Y(30), '내륙', { fill: RED }) + W(G.X(7.5), G.Y(20), '해안', { fill: BLUE }));
};
const l3Expand = () => {
  const p = (x, y, gap, tail) => particles(x, y, { cols: 4, rows: 4, r: 7, gap, tail, fill: '#c3cbd5' });
  return svg(400, 160, box(30, 14, 130, 112) + p(65, 40, 20, 4) + box(214, 6, 156, 134) + p(251, 32, 27.5, 9)
    + arr(170, 70, 206, 70, { c: RED, w: 3 }) + L(188, 58, '가열', { fill: RED }) + L(95, 148, '가열하기 전') + L(292, 156, '가열한 후'));
};
const l3Liquid = () => {
  const a = put.fit('liq-after', 6, 2, 388, 138);
  const one = (k, t) => { const z = a.at(k + '0'), p = a.at(k + 'Flask'); return line(z[0] - 24, z[1], z[0] + 24, z[1], { dash: '4 3', w: 1.4 }) + L(p[0], 155, t); };
  const z = a.at('oil0');
  return svg(400, 160, a.g + one('water', '물') + one('ethanol', '에탄올') + one('oil', '콩기름') + lead(z[0] + 24, z[1], z[0] + 34, z[1] - 26) + LS(z[0] + 22, z[1] - 44, '처음', { size: 11.5 }) + LS(z[0] + 22, z[1] - 31, '높이', { size: 11.5 }));
};
const l3Bimetal = () => {
  let o = '';
  [['bm-flat', '처음', '곧다'], ['bm-hot', '가열했을 때', '철 쪽(아래)으로 휜다'], ['bm-cold', '식혔을 때', '구리 쪽(위)으로 휜다']].forEach(([n, t, note], i) => {
    const a = put.fit(n, i * 162 + 2, 22, 156, 120), p = a.at('end0'), q = a.at('straight');
    o += a.g + (i ? line(p[0] + 4, p[1], q[0], q[1], { c: SOFT, dash: '4 3' }) : '') + L(i * 162 + 80, 16, t, { size: 13 }) + L(i * 162 + 80, 158, note, { size: 12 });
  });
  return svg(486, 186, o + rect(146, 170, 14, 8, '#c9743a') + LS(165, 179, '위: 구리') + rect(266, 170, 14, 8, '#7d8794') + LS(285, 179, '아래: 철'));
};
const l3Pack = () => tags(260, 180, 'l3Pack', [['bag', 228, 34, '뜨거운 물'], ['towel', 214, 166, '수건']], [8, 6, 220, 170]);
const l3Pots = () => { const a = put.fit('l3Pots', 6, 4, 248, 150), p = a.at('ttuk'), q = a.at('pot'); return svg(260, 180, a.g + L(p[0], 172, '뚝배기') + L(q[0], 172, '얇은 금속 냄비')); };
const l3Rail = () => tags(260, 180, 'l3Rail', [['gap', 60, 22, '틈']], [6, 8, 248, 156]);
const l3Bridge = () => tags(260, 180, 'l3Bridge', [['gap', 214, 162, '틈'], ['teeth', 130, 16, '톱니 모양 이음']], [6, 14, 248, 150]);

// ── 개념 지도
const map = (o = {}) => {
  const node = (x, y, w, t, fill = '#fff') => rect(x, y, w, 25, fill, `rx="12.5" stroke="${INK}" stroke-width="1.2"`) + L(x + w / 2, y + 17, t, { size: 12 });
  const hole = (x, y, w, k, a) => o.blank ? rect(x, y, w, 25, '#fff', `rx="12.5" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 3"`) + L(x + w / 2, y + 17, o.answer ? `${k} ${a}` : k, o.answer ? { fill: RED } : {}) : node(x, y, w, a, '#f7ead0');
  const j = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${SOFT}" stroke-width="1.3"/>`;
  return svg(480, 204, j(56, 98, 78, 22) + j(56, 98, 78, 90) + j(56, 98, 78, 172) + j(188, 22, 210, 22) + j(324, 22, 348, 22) + j(188, 90, 210, 56) + j(188, 90, 210, 90) + j(188, 90, 210, 124) + j(304, 56, 348, 90) + j(304, 90, 348, 90) + j(304, 124, 348, 90)
    + j(188, 172, 210, 158) + j(188, 172, 210, 188) + j(304, 158, 348, 158) + j(304, 188, 348, 188)
    + rect(6, 80, 50, 36, GRN, 'rx="10"') + L(31, 104, '열', { size: 16, fill: '#fff' })
    + node(78, 10, 110, '온도와 입자', '#e6efe8') + node(210, 10, 114, '높은 곳 → 낮은 곳') + hole(348, 10, 108, '㉠', '열평형')
    + node(78, 78, 110, '열의 전달', '#e6efe8') + node(210, 44, 94, '전도') + node(210, 78, 94, '대류') + hole(210, 112, 94, '㉡', '복사') + node(348, 78, 108, '단열로 막기')
    + node(78, 160, 110, '물질의 성질', '#e6efe8') + hole(210, 146, 94, '㉢', '비열') + node(210, 176, 94, '열팽창') + node(348, 146, 108, '온도 변화') + node(348, 176, 108, '틈 · 바이메탈'));
};

export const FIGC = { l1Thermo, l1Particle, l1Heat, l1Graph, l1Melon, l2Cond, l2Pan, l2Conv, l2Home, l2Fire, l2Model, l2Flask, l2Wall, l3Heat, l3Pack, l3Pots, l3Coast, l3Expand, l3Liquid, l3Rail, l3Bridge, l3Bimetal, map };
