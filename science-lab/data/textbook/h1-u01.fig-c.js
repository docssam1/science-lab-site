// 고1 통합과학1 1단원 「과학의 기초」 개념 쪽 그림과 개념 지도. 물건과 장면은 3D 그림 위에 이름표와 화살표만 얹는다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './h1-u01.shots.js';

const put = shots('h1-u01', SHOTS);
const RED = '#c4392f', GRN = '#1f7a52', BLU = '#2a63a8', INK = C.ink, SOFT = C.soft;
const r1 = v => +v.toFixed(1);
const L = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 12, w: 700, ...o });
const LS = (x, y, t, o = {}) => L(x, y, t, { anchor: 'start', ...o });
const T = (x, y, t, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${L(x, y, t, o)}</g>`;
const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (pts, { c = INK, w = 2.2, dash = '' } = {}) => `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const card = (x, y, w, h, fill = C.tint) => rect(x, y, w, h, fill, 'rx="6"');
const dot = (x, y, r = 2.6, c = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const tri = (x, y, ux, uy, len, half, c) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
const arr = (x1, y1, x2, y2, { c = INK, w = 1.8, dash = '', h = 8 } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(x1, y1, x2 - ux * h * 0.8, y2 - uy * h * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, h, h * 0.5, c);
};
const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 0.9, c: SOFT }) + dot(x1, y1, 2, SOFT);
const P10 = e => `10<tspan dy="-4.5" font-size="72%">${String(e).replace('-', '−')}</tspan><tspan dy="4.5">&#8203;</tspan>`;

// 크기의 사다리. 물건마다 따로 찍은 그림이라 그림끼리의 크기 비율은 실제와 다르고, 크기는 아래 지수로 읽는다.
const l1Ladder = () => {
  const row = (names, x0, y, w) => names.map(([n, t, v, e, h = 60], i) => {
    const x = x0 + i * w, a = img(n, x + 5, y + (62 - h), w - 10, h);
    return card(x + 2, y - 4, w - 4, 108) + a.g + L(x + w / 2, y + 78, t, { size: 12 }) + L(x + w / 2, y + 95, `${v}${P10(e)} m`, { size: 12, w: 800 });
  }).join('');
  const up = row([['atom', '수소 원자', '', -10], ['virus', '바이러스', '', -7], ['bacterium', '세균', '', -6, 40], ['bloodcell', '적혈구', '약 ', -5], ['ant', '개미', '', -3, 44]], 0, 6, 96);
  const dn = row([['person', '사람', '', 0], ['mountain', '산', '', 3, 46], ['earth', '지구', '', 7], ['sun', '태양', '', 9], ['galaxy', '우리은하', '', 21]], 0, 122, 96);
  return svg(480, 228, up + dn);
};
const l1Gps = () => {
  const E = img('earth', 195, 62, 90, 90), R = img('phoneCompass', 229, 18, 22, 46);
  let o = E.g + R.g;
  [['위성 1', 10, 8], ['위성 2', 92, 70], ['위성 3', 316, 70], ['위성 4', 398, 8]].forEach(([t, x, y]) => {
    const s = img('sat', x, y, 72, 30), left = x < 240;
    o += s.g + L(x + 36, y + 44, t, { size: 12 }) + arr(left ? x + 74 : x - 2, y + 18, left ? 226 : 254, 42, { c: BLU, dash: '6 3' });
  });
  o += line(252, 30, 282, 14, { c: SOFT, w: 0.9 }) + LS(284, 16, '수신기', { size: 12 });
  return svg(480, 156, o);
};
const rulerClip = (x, y, w, h) => {
  const s = SHOTS.ruler, W = 1000, H = W * s.h / s.w, vw = 0.27 * W, vh = vw * h / w;
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${r1(W * 0.04)} ${r1(H / 2 - vh / 2)} ${r1(vw)} ${r1(vh)}"><image href="https://docssam1.github.io/science-lab-assets/textbook/h1-u01/ruler.webp" x="0" y="0" width="${W}" height="${r1(H)}" preserveAspectRatio="none"/></svg>`;
};
const l2Tools = () => {
  const P = [['stopwatch', '시간', '초시계', 66], ['ruler', '길이', '자', 20], ['balance', '질량', '전자저울', 58], ['ammeter', '전류', '전류계', 66], ['thermometer', '온도', '온도계', 70]];
  let o = '';
  P.forEach(([n, q, t, h], i) => {
    const x = i * 96;
    // 자는 가늘고 길어서 일부분을 크게 보인다.
    const pic = n === 'ruler' ? rulerClip(x + 9, 22, 78, 34) : img(n, x + 9, 8 + (70 - h) / 2, 78, h).g;
    o += card(x + 3, 2, 90, 112) + pic + L(x + 48, 94, q, { size: 13, w: 800 }) + L(x + 48, 108, t, { size: 11.5, w: 600, fill: SOFT });
  });
  return svg(480, 116, o);
};
const l2Read = () => {
  const a = img('lookDown', 6, 24, 130, 150), b = img('lookLevel', 156, 24, 130, 150);
  let o = card(2, 2, 146, 196, '#fbefec') + card(152, 2, 146, 196, '#eaf4ee') + a.g + b.g;
  const ea = a.at('eye'), la = a.at('level'), eb = b.at('eye'), lb = b.at('level');
  o += line(ea[0] + 3, ea[1], la[0] + 6, la[1] + (la[1] - ea[1]) * 6 / (la[0] - ea[0]), { c: RED, w: 1.8, dash: '5 3' });
  o += line(eb[0] + 3, eb[1], lb[0] + 6, lb[1], { c: GRN, w: 1.8, dash: '5 3' });
  o += L(75, 18, '✕ 위에서 내려다봄', { size: 12.5, w: 800, fill: RED }) + L(225, 18, '○ 눈높이를 맞춤', { size: 12.5, w: 800, fill: GRN });
  o += L(75, 192, '눈금을 다르게 읽는다', { size: 11.5 }) + L(225, 192, '바르게 읽는다', { size: 11.5 });
  // 확대: 오목한 면의 가장 낮은 곳
  const c = img('cylRead', 318, 28, 104, 170);
  const lv = c.at('level');
  o += c.g + L(370, 18, '눈금실린더 확대', { size: 12 });
  for (const v of [20, 30]) { const [x, y] = c.at('v' + v); o += T(x + 3, y + 4, String(v), { anchor: 'start', size: 12.5, w: 800 }); }
  o += arr(442, lv[1], lv[0] + 4, lv[1] + 1, { c: GRN }) + LS(428, lv[1] - 26, '가장', { size: 12 }) + LS(428, lv[1] - 11, '낮은 곳', { size: 12 }) + LS(432, lv[1] + 20, '25.0', { size: 13, w: 800 }) + LS(432, lv[1] + 35, 'mL', { size: 12 });
  return svg(480, 200, o);
};
const l3Signal = () => {
  const f = x => 3 + 1.7 * Math.sin(x * 0.75) + 0.8 * Math.sin(x * 1.8 + 0.8);
  const X = t => 80 + t * 36, curve = (y0, o) => path(Array.from({ length: 201 }, (_, i) => { const t = i / 20; return [X(t), y0 - f(t) * 11]; }), o);
  let o = card(2, 4, 476, 80) + card(2, 90, 476, 92);
  o += LS(10, 40, '아날로그', { size: 14, w: 800 }) + LS(10, 58, '연속', { size: 11.5, fill: SOFT });
  o += curve(78, { c: BLU, w: 2.6 }) + line(80, 80, 456, 80, { w: 1 }) + tri(460, 80, 1, 0, 8, 4, INK);
  o += LS(10, 128, '디지털', { size: 14, w: 800 }) + LS(10, 146, '띄엄띄엄한', { size: 11.5, fill: SOFT }) + LS(10, 161, '수', { size: 11.5, fill: SOFT });
  o += curve(164, { c: '#c9bda2', w: 1.2, dash: '4 3' });
  for (let t = 0; t < 10; t++) { const v = Math.round(f(t)); o += rect(X(t) + 1, 164 - v * 11, 34, v * 11, '#9fc0e6') + line(X(t), 164 - v * 11, X(t) + 36, 164 - v * 11, { c: BLU, w: 2.4 }) + L(X(t) + 18, 177, String(v), { size: 12, w: 800 }); }
  o += line(80, 164, 456, 164, { w: 1 }) + tri(460, 164, 1, 0, 8, 4, INK) + L(470, 70, '시간', { size: 11.5, anchor: 'end' }) + L(470, 154, '시간', { size: 11.5, anchor: 'end' });
  return svg(480, 185, o);
};
const l3Phone = () => {
  const a = img('phone', 84, 4, 312, 142);
  const P = [['light', '빛 센서', 'e', 76, 40], ['mic', '마이크', 'e', 76, 128], ['temp', '온도 센서', 'e', 76, 14], ['accel', '가속도 센서', 'e', 76, 98], ['mag', '자기 센서', 's', 404, 26], ['pressure', '압력 센서', 's', 404, 112]];
  let o = a.g;
  for (const [k, t, side, x, y] of P) { const p = a.at(k); o += lead(p[0], p[1], side === 'e' ? x + 3 : x - 3, y - 4) + L(x, y, t, { size: 12, anchor: side === 'e' ? 'end' : 'start' }); }
  return svg(480, 150, o);
};

// 개념 지도
const map = (o = {}) => {
  const box = (x, y, w, t, fill = '#fff') => rect(x, y, w, 34, fill, `rx="8" stroke="${C.line}" stroke-width="1.4"`) + L(x + w / 2, y + 22, t, { size: 13 });
  const slot = (x, y, w, k, ans) => rect(x, y, w, 34, o.blank ? '#fff' : '#efe7d4', `rx="8" stroke="${o.blank ? INK : C.line}" stroke-width="1.4"${o.blank ? ' stroke-dasharray="5 3"' : ''}`)
    + (!o.blank ? L(x + w / 2, y + 22, ans, { size: 13 }) : L(x + 12, y + 22, k, { size: 13, anchor: 'start' }) + (o.answer ? L(x + w / 2 + 10, y + 22, ans, { size: 13, w: 800, fill: RED }) : ''));
  const link = (x1, y1, x2, y2, t, tx, ty, anchor = 'middle') => arr(x1, y1, x2, y2, { w: 1.3, c: SOFT, h: 7 }) + (t ? L(tx, ty, t, { size: 11.5, w: 600, fill: SOFT, anchor }) : '');
  let g = box(4, 30, 136, '시간과 공간의 규모', '#f3e2bd') + box(188, 30, 92, '기본량') + slot(344, 30, 128, '㉠', '유도량');
  g += box(4, 98, 136, '측정과 어림', '#f3e2bd') + slot(188, 98, 128, '㉡', '측정 표준');
  g += box(4, 166, 92, '신호', '#f3e2bd') + slot(164, 166, 118, '㉢', '디지털') + box(362, 166, 110, '정보 통신');
  g += link(140, 47, 186, 47, '재는 양', 163, 40) + link(280, 47, 342, 47, '곱하고 나눠', 311, 40);
  g += link(72, 64, 72, 96, '크기를 알려면', 80, 84, 'start') + link(234, 64, 234, 96, '', 0, 0) + link(140, 115, 186, 115, '같은 기준', 163, 108);
  g += link(50, 132, 50, 164, '변화를 받으면', 60, 152, 'start') + link(96, 183, 162, 183, '수로 바꿔', 129, 176) + link(282, 183, 360, 183, '전파·빛으로', 321, 176);
  return svg(480, 204, g);
};

export const FIGC = { l1Ladder, l1Gps, l2Tools, l2Read, l3Signal, l3Phone, map };
