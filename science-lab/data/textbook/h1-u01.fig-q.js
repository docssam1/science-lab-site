// 고1 통합과학1 1단원 「과학의 기초」 탐구·유형·문항 그림. 물건과 장면은 3D(tools/textbook-3d/h1-u01.scenes.js),
// 그 위의 이름표·화살표·눈금 숫자와 그래프·모식도만 여기서 그린다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './h1-u01.shots.js';

const put = shots('h1-u01', SHOTS);
const RED = '#c4392f', GRN = '#1f7a52', BLU = '#2a63a8', INK = C.ink, SOFT = C.soft, GRID = '#ddd3bd';
const r1 = v => +v.toFixed(1);
const L = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 12, w: 700, ...o });
const LS = (x, y, t, o = {}) => L(x, y, t, { anchor: 'start', ...o });
const LE = (x, y, t, o = {}) => L(x, y, t, { anchor: 'end', ...o });
// 그림 위에서도 읽히게 흰 테두리를 두른 글자
const T = (x, y, t, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${L(x, y, t, o)}</g>`;
const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (pts, { c = INK, w = 2.2, dash = '' } = {}) => `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const card = (x, y, w, h, fill = C.tint) => rect(x, y, w, h, fill, 'rx="6"');
const frame = (x, y, w, h, fill = '#fff') => rect(x, y, w, h, fill, `rx="5" stroke="${C.line}" stroke-width="1"`);
const dot = (x, y, r = 2.6, c = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const tri = (x, y, ux, uy, len, half, c) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
const arr = (x1, y1, x2, y2, { c = INK, w = 1.8, dash = '', h = 8, both = false } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(both ? x1 + ux * h * 0.8 : x1, both ? y1 + uy * h * 0.8 : y1, x2 - ux * h * 0.8, y2 - uy * h * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, h, h * 0.5, c) + (both ? tri(x1, y1, -ux, -uy, h, h * 0.5, c) : '');
};
const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 0.9, c: SOFT }) + dot(x1, y1, 2, SOFT);
// 거듭제곱 표기: 10의 지수
const P10 = (e, m = '') => `${m}10<tspan dy="-4.5" font-size="72%">${String(e).replace('-', '−')}</tspan><tspan dy="4.5">&#8203;</tspan>`;

// 그래프 틀. xt·yt는 [값, 글] 목록
const graph = ({ x0, y0, x1, y1, xa, xb, ya, yb, xt = [], yt = [], xname = '', yname = '', grid = true }) => {
  const X = v => x0 + (v - xa) / (xb - xa) * (x1 - x0), Y = v => y1 - (v - ya) / (yb - ya) * (y1 - y0);
  let g = '';
  for (const [v, t] of xt) { if (grid) g += line(X(v), y1, X(v), y0, { c: GRID, w: 0.8 }); g += line(X(v), y1, X(v), y1 + 3, { w: 1 }); if (t !== '') g += L(X(v), y1 + 15, t, { size: 11.5, w: 600 }); }
  for (const [v, t] of yt) { if (grid) g += line(x0, Y(v), x1, Y(v), { c: GRID, w: 0.8 }); g += line(x0 - 3, Y(v), x0, Y(v), { w: 1 }); if (t !== '') g += LE(x0 - 6, Y(v) + 4, t, { size: 11.5, w: 600 }); }
  g += line(x0, y1, x1 + 6, y1, { w: 1.3 }) + line(x0, y1, x0, y0 - 6, { w: 1.3 });
  if (xname) g += LE(x1 + 6, y1 + 29, xname, { size: 11.5 });
  if (yname) g += LS(2, y0 - 10, yname, { size: 11.5 });
  return { g, X, Y };
};
// 확대 창: 3D 그림의 (fx,fy) 둘레를 sw(그림 폭의 비율)만큼 잘라 x,y,w,h 칸에 보인다.
const zoom = (name, fx, fy, sw, x, y, w, h) => {
  const s = SHOTS[name], W = 1000, H = W * s.h / s.w, vw = sw * W, vh = vw * h / w;
  return `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" viewBox="${r1(fx * W - vw / 2)} ${r1(fy * H - vh / 2)} ${r1(vw)} ${r1(vh)}"><image href="https://docssam1.github.io/science-lab-assets/textbook/h1-u01/${name}.webp" x="0" y="0" width="${W}" height="${r1(H)}" preserveAspectRatio="none"/></svg>`;
};

// ── 01 시간과 공간의 규모
const i1Cards = () => {
  const a = img('i1Cards', 0, 0, 480, 168);
  let o = a.g;
  // 띠의 눈금을 아래에 크게 다시 긋는다(숫자는 위아래로 엇갈려 읽기 쉽게).
  o += line(14, 190, 468, 190, { w: 1.6 }) + tri(474, 190, 1, 0, 9, 4.5, INK);
  for (let i = 0; i <= 10; i++) { const x = 30 + i * 42; o += line(x, 183, x, i % 2 ? 210 : 197, { w: 1.2 }) + L(x, i % 2 ? 228 : 215, P10(-10 + 2 * i), { size: 17, w: 800 }); }
  o += LE(474, 180, '눈금 숫자의 단위: m', { size: 16.5 });
  return svg(480, 234, o);
};
const t1Laser = () => {
  const a = img('laserDome', 0, 22, 108, 100), b = img('reflector', 196, 26, 104, 82);
  return svg(300, 140, a.g + b.g
    + arr(108, 54, 194, 54, { c: GRN }) + arr(194, 72, 108, 72, { c: GRN })
    + L(150, 46, '갔다가', { size: 11.5 }) + L(150, 88, '돌아온다', { size: 11.5 }) + L(150, 106, '왕복 2.56초', { size: 13, w: 800 })
    + L(54, 136, '지구의 레이저 장치', { size: 11.5 }) + L(248, 136, '달의 거울판', { size: 11.5 }));
};
const t1Sonar = () => {
  const a = img('sonar', 4, 2, 170, 154);
  const k = a.at('keel'), f = a.at('floor');
  return svg(300, 160, a.g
    + arr(k[0] - 6, k[1] + 6, f[0] - 6, f[1] - 4, { c: BLU, dash: '5 3' }) + arr(f[0] + 6, f[1] - 4, k[0] + 6, k[1] + 6, { c: BLU, dash: '5 3' })
    + LS(186, 54, '음파 왕복 시간', { size: 12 }) + LS(186, 72, '4.0초', { size: 14, w: 800 })
    + LS(186, 102, '바닷물 속 음파의', { size: 12 }) + LS(186, 118, '속력', { size: 12 }) + LS(186, 136, '1500 m/s', { size: 14, w: 800 }));
};
const qMicro = () => {
  const items = [['galaxy', '(가)'], ['ant', '(나)'], ['atom', '(다)'], ['earth', '(라)'], ['mountain', '(마)']];
  let o = '';
  items.forEach(([n, k], i) => {
    const x = i < 3 ? 2 + i * 100 : 52 + (i - 3) * 100, y = i < 3 ? 2 : 122;
    o += frame(x, y, 96, 116) + img(n, x + 4, y + 22, 88, 90).g + LS(x + 5, y + 15, k, { size: 12.5 });
  });
  return svg(300, 240, o);
};
const qLadder = () => {
  const X = e => 30 + (e + 10) / 14.5 * 250;
  let o = rect(X(-10) - 8, 56, X(4) - X(-10) + 16, 24, '#f3e2bd', `rx="4" stroke="#b98b52" stroke-width="1.2"`);
  for (let e = -10; e <= 4; e++) o += line(X(e), 56, X(e), 56 + (((e + 9) % 3 === 0) ? 12 : 7), { w: 1 });
  for (const e of [-9, -6, -3, 0, 3]) o += L(X(e), 97, P10(e), { size: 12 });
  o += L(X(-10) - 4, 116, '크기 (m)', { size: 11.5, anchor: 'start' });
  for (const [k, e] of [['A', -9], ['B', -6], ['C', 0], ['D', 3]]) o += arr(X(e), 30, X(e), 54, { c: RED }) + L(X(e), 22, k, { size: 14, w: 800 });
  return svg(300, 122, o);
};
const qSatellite = () => {
  const E = img('earth', 95, 106, 110, 110), R = img('phoneCompass', 137, 62, 26, 46);
  const sats = [[4, 36], [62, 4], [164, 4], [222, 36]];
  let o = E.g + R.g;
  for (const [x, y] of sats) {
    const s = img('sat', x, y, 74, 30); o += s.g;
    const sx = x + 37, sy = y + 28, tx = 150 + (sx - 150) * 0.12, ty = 66;
    o += arr(sx, sy, tx, ty, { c: BLU, dash: '4 3', w: 1.5, h: 7 });
  }
  o += T(41, 30, '위성') + T(259, 30, '위성') + line(166, 88, 190, 88, { c: SOFT, w: 0.9 }) + LS(192, 92, '수신기');
  return svg(300, 218, o);
};
const qLaser = () => {
  const a = img('rangefinder', 0, 40, 300, 138);
  const s = a.at('screen'), l = a.at('lens'), w = a.at('spot');
  return svg(300, 190, a.g
    + frame(6, 6, 150, 40) + L(81, 22, '측정기 화면(왕복 시간)', { size: 11.5 }) + L(81, 39, `2.0 × ${P10(-7)} s`, { size: 13.5, w: 800 }) + lead(s[0], s[1] - 3, 76, 46)
    + arr(l[0] + 4, l[1] - 16, w[0] - 4, w[1] - 16, { c: RED, w: 1.5 }) + arr(w[0] - 4, w[1] + 16, l[0] + 4, l[1] + 16, { c: RED, w: 1.5 })
    + T((l[0] + w[0]) / 2, l[1] - 23, '레이저', { size: 12 }) + T(w[0] + 2, a.at('wall')[1] - 16, '벽', { size: 12 }));
};
const qParallax = () => {
  const sun = img('sun', 28, 46, 34, 34);
  const sx = 45, sy = 63, ex = 45, star = [172, 63];
  let o = `<ellipse cx="${sx}" cy="${sy}" rx="22" ry="46" fill="none" stroke="${C.line}" stroke-width="1.2" stroke-dasharray="4 3"/>` + sun.g;
  const e1 = img('earth', ex - 9, 8, 18, 18), e2 = img('earth', ex - 9, 100, 18, 18);
  o += line(sx, sy, star[0], sy, { c: SOFT, dash: '2 3' });
  const ext = (x1, y1) => { const k = (278 - x1) / (star[0] - x1); return [278, y1 + (star[1] - y1) * k]; };
  const a = ext(ex, 17), b = ext(ex, 109);
  o += line(ex, 17, a[0], a[1], { c: BLU }) + line(ex, 109, b[0], b[1], { c: BLU }) + e1.g + e2.g;
  // 별
  o += `<path d="M${star[0]} ${star[1] - 9}l2.6 6h6.4l-5 4.4 2 6.6-6-4-6 4 2-6.6-5-4.4h6.4z" fill="#e7a42b" stroke="#9a6a10" stroke-width=".8"/>`;
  o += `<path d="M${r1(star[0] - 26)} ${sy}A26 26 0 0 1 ${r1(star[0] - 26 * 0.94)} ${r1(sy - 26 * 0.34)}" fill="none" stroke="${RED}" stroke-width="1.6"/>`;
  o += T(128, 58, 'p', { size: 13, w: 800, fill: RED });
  for (const y of [14, 36, 58, 90, 112, 70]) o += dot(284 + (y % 3) * 4, y, 1.8, '#56628a');
  o += LS(60, 14, '지구', { size: 11.5 }) + LS(60, 122, '6개월 뒤의 지구', { size: 11.5 }) + L(45, 90, '태양', { size: 11.5 })
    + L(172, 88, '가까운 별', { size: 11.5 }) + LE(296, 130, '아주 먼 배경 별', { size: 11.5 });
  return svg(300, 134, o);
};
const qSun = () => {
  const s = img('sun', 0, 0, 90, 90), e = img('earth', 250, 29, 32, 32);
  return svg(300, 100, s.g + e.g + arr(86, 45, 246, 45, { both: true }) + L(166, 36, `1.5 × ${P10(11)} m`, { size: 13.5, w: 800 })
    + L(45, 97, '태양') + L(266, 78, '지구'));
};
const qParallax2 = () => {
  const bg = [[14, 18], [40, 12], [66, 10], [120, 40], [18, 62], [128, 84], [30, 96], [70, 104], [108, 108], [64, 66], [16, 34], [128, 14], [52, 128], [116, 130], [12, 122]];
  const star = (x, y, c) => `<path d="M${x} ${y - 6.5}l1.8 4.4h4.7l-3.7 3 1.4 4.8-4.2-2.9-4.2 2.9 1.4-4.8-3.7-3h4.7z" fill="${c}"/>`;
  let o = '';
  [['1월', 38, 70], ['7월', 94, 84]].forEach(([m, xa, xb], i) => {
    const x = 4 + i * 150;
    o += rect(x, 22, 142, 142, '#1c2547', 'rx="6"');
    for (const [dx, dy] of bg) o += dot(x + dx, 22 + dy, 1.5, '#dfe6ff');
    o += star(x + xa, 22 + 48, '#ffd45c') + star(x + xb, 22 + 82, '#ffab6b');
    o += `<g fill="#fff">${txt(x + xa, 22 + 37, '(가)', { size: 12, w: 800, fill: '#fff' })}${txt(x + xb, 22 + 71, '(나)', { size: 12, w: 800, fill: '#fff' })}</g>`;
    o += L(x + 71, 15, m, { size: 13, w: 800 });
  });
  return svg(300, 168, o);
};

// ── 02 기본량과 단위, 측정과 어림
const i2Walk = () => {
  const a = img('walk2', 0, 0, 300, 156);
  const p = a.at('a'), q = a.at('b'), d = a.at('device'), t = a.at('tape');
  return svg(300, 172, a.g + T(p[0], p[1] + 16, '점 A', { size: 12 }) + T(q[0], q[1] + 16, '점 B', { size: 12 })
    + lead(d[0] + 2, d[1] - 4, d[0] + 46, d[1] - 40) + T(d[0] + 48, d[1] - 41, '거리 측정 앱', { anchor: 'start', size: 12 })
    + lead(t[0] - 18, t[1], t[0] - 18, 164) + T(t[0] - 14, 170, '줄자', { anchor: 'start', size: 12 }));
};
const cylFig = (name, nums, level) => () => {
  const a = img(name, 26, 16, 96, 180);
  let o = a.g + LS(116, 14, 'mL', { size: 13 });
  for (const v of nums) { const [x, y] = a.at('v' + v); o += T(x + 3, y + 5, String(v), { anchor: 'start', size: 13.5, w: 800 }); }
  return svg(150, 200, o);
};
const t2Cyl = cylFig('cyl374', [30, 40]);
const eCyl = cylFig('cyl225', [20, 25]);
const qWalk = () => {
  const a = img('walker', 0, 22, 300, 112);
  const s = a.at('start'), e = a.at('end');
  return svg(300, 160, a.g + arr(s[0], 142, e[0], 142, { both: true, w: 1.4, h: 7 }) + L((s[0] + e[0]) / 2, 157, '1500 m', { size: 14, w: 800 })
    + line(s[0], s[1] + 2, s[0], 148, { w: 0.8, c: SOFT }) + line(e[0], e[1] + 2, e[0], 148, { w: 0.8, c: SOFT })
    + frame(112, 2, 100, 24) + L(162, 19, '걸린 시간 20분', { size: 12 }));
};
const qBeaker = () => {
  const a = img('beaker250', 40, 6, 150, 178);
  const lv = a.at('level');
  return svg(300, 190, a.g
    + lead(lv[0] - 4, lv[1], 196, lv[1] - 14) + LS(198, lv[1] - 14, '용액 250 mL', { size: 14, w: 800 })
    + lead(a.at('water')[0] + 20, a.at('water')[1] + 14, 196, 118) + LS(198, 114, '설탕 20 g', { size: 14, w: 800 }) + LS(198, 132, '(물에 녹음)', { size: 12 }));
};
const qRuler = () => {
  const a = img('rulerPencil', 0, 6, 300, 44);
  let o = a.g;
  for (const v of [0, 5, 10, 15]) o += L(a.at('c' + v)[0], 60, String(v), { size: 11.5 });
  o += LE(300, 60, 'cm', { size: 11.5 });
  const s = SHOTS.rulerPencil, c = v => s.at['c' + v], sw = 3.2 * (c(3)[0] - c(2)[0]);
  [['왼쪽 끝 확대', 3, 0], ['오른쪽 끝 확대', 14, 1]].forEach(([t, mid, i]) => {
    const x = 4 + i * 152, y = 86, w = 140, h = 90, fx = c(mid)[0], sc = w / (sw * 1000);
    o += line(a.at('c' + mid)[0], 50, x + w / 2, y - 18, { c: SOFT, w: 0.9, dash: '3 2' });
    o += rect(x, y, w, h, '#fbf7ee', 'rx="6"') + zoom('rulerPencil', fx, 0.44, sw, x, y, w, h) + rect(x, y, w, h, 'none', `rx="6" stroke="${INK}" stroke-width="1.1"`);
    for (const v of [mid - 1, mid, mid + 1]) o += L(x + w / 2 + (c(v)[0] - fx) * 1000 * sc, y + h + 15, String(v), { size: 13, w: 800 });
    o += L(x + w / 2, y - 5, t, { size: 11.5 });
  });
  return svg(300, 196, o);
};
const qGuess = () => {
  const P = [['adult', '(가) 어른의 질량', '700 kg'], ['door', '(나) 교실 문 높이', '2 m'], ['pencil', '(다) 연필 길이', '17 m'], ['walker', '(라) 걷는 속력', '100 m/s'], ['thermometer', '(마) 교실 온도', '250 ℃']];
  let o = '';
  P.forEach(([n, t, v], i) => {
    const x = i < 3 ? 2 + i * 100 : 52 + (i - 3) * 100, y = i < 3 ? 2 : 122;
    o += frame(x, y, 96, 116) + L(x + 48, y + 14, t, { size: 11.5 }) + img(n, x + 5, y + 20, 86, 72).g + L(x + 48, y + 109, v, { size: 14, w: 800 });
  });
  return svg(300, 240, o);
};
const qCyl = () => {
  const a = img('cylPair', 40, 14, 220, 200);
  const s = SHOTS.cylPair, W = s.w * Math.min(220 / s.w, 200 / s.h), H = s.h * W / s.w;
  const perML = 0.048 / s.h * H, y50 = a.at('a50')[1];
  let o = a.g;
  for (const [tick] of [['a50'], ['b65']]) {
    const x = a.at(tick)[0];
    for (const v of [30, 40, 50, 60, 70]) o += T(x + 4, y50 - (v - 50) * perML + 4, String(v), { anchor: 'start', size: 12.5 });
  }
  const t = a.at('aTop'), u = a.at('bTop');
  o += L(t[0], 12, '돌을 넣기 전', { size: 12.5 }) + L(u[0], 12, '돌을 넣은 뒤', { size: 12.5 }) + L(150, 100, 'mL', { size: 12.5 });
  return svg(300, 216, o);
};
const qTwoRulers = () => {
  let o = '';
  [['rulerCm', '(가)', 0], ['rulerMm', '(나)', 76]].forEach(([n, k, y]) => {
    const a = img(n, 22, y + 2, 278, 44);
    o += a.g + LS(0, y + 26, k, { size: 13 });
    for (let v = 0; v <= 8; v++) o += L(a.at('c' + v)[0], y + 58, String(v), { size: 11.5 });
    o += LE(300, y + 58, 'cm', { size: 11.5 });
  });
  return svg(300, 138, o);
};
const qFaucet = () => {
  const a = img('faucet', 36, 2, 228, 164);
  const b = a.at('bucket'), f = a.at('faucet');
  return svg(300, 170, a.g + lead(b[0], b[1], 236, b[1] - 8) + LS(238, b[1] - 6, '물 18 L', { size: 14, w: 800 })
    + frame(186, 4, 112, 40) + L(242, 21, '물을 받은 시간', { size: 11.5 }) + L(242, 38, '2분', { size: 14, w: 800 }));
};

// ── 03 신호와 정보
const pchip = (pts) => {
  const n = pts.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  m.push(d[0]);
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]));
  m.push(d[n - 2]);
  return x => {
    let i = 0; while (i < n - 2 && x > pts[i + 1][0]) i++;
    const h = pts[i + 1][0] - pts[i][0], t = (x - pts[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * pts[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * pts[i + 1][1] + (t3 - t2) * h * m[i + 1];
  };
};
const sample = (f, a, b, n = 160) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; });
const i3Temp = () => {
  const G = graph({ x0: 34, y0: 26, x1: 288, y1: 170, xa: 0, xb: 24, ya: 8, yb: 24, xt: [0, 3, 6, 9, 12, 15, 18, 21, 24].map(v => [v, v]), yt: [8, 10, 12, 14, 16, 18, 20, 22, 24].map(v => [v, v % 4 === 0 || v % 2 === 0 ? v : '']), xname: '시각 (시)', yname: '기온 (℃)' });
  const f = pchip([[0, 14], [3, 12], [6, 11], [9, 17], [12, 22], [15, 18], [18, 20], [21, 17], [24, 15]]);
  return svg(300, 202, G.g + path(sample(f, 0, 24).map(([x, y]) => [G.X(x), G.Y(y)]), { c: RED, w: 2.4 }));
};
const qFlow = () => {
  const a = img('strata', 4, 18, 120, 70), b = img('seismo', 176, 16, 116, 74), d = img('analyst', 8, 124, 116, 76);
  let trace = '', pts = [];
  for (let i = 0; i <= 90; i++) { const x = 180 + i, amp = i < 25 ? 1.5 : i < 50 ? 7 : 16 * Math.exp(-(i - 50) / 28); pts.push([x, 160 + amp * Math.sin(i * 1.45)]); }
  trace = frame(174, 132, 104, 56) + path(pts, { w: 1.1 });
  const c = a.at('old');
  let o = a.g + b.g + d.g + trace;
  for (const r of [6, 12]) o += `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r}" fill="none" stroke="${RED}" stroke-width="1.3" opacity=".9"/>`;
  o += dot(c[0], c[1], 3, RED);
  o += arr(132, 54, 170, 54) + arr(232, 96, 232, 128) + arr(170, 160, 132, 160);
  o += L(62, 14, '① 지진(땅의 흔들림)', { size: 11.5 }) + L(232, 14, '② 지진계', { size: 11.5 }) + L(226, 204, '③ 종이에 남은 기록', { size: 11.5 }) + L(66, 118, '④ 기록을 분석', { size: 11.5 });
  o += frame(8, 208, 200, 24, '#efe7d4') + L(108, 225, '알아낸 것: 지진의 시각·세기', { size: 12 }) + arr(30, 201, 30, 207, { w: 1.4, h: 6 });
  return svg(300, 236, o);
};
const qSignal = () => {
  const f = x => 3 + 1.7 * Math.sin(x * 0.85) + 0.9 * Math.sin(x * 1.9 + 1.2);
  let o = '';
  [0, 1].forEach(i => {
    const x0 = 22 + i * 148, G = graph({ x0, y0: 34, x1: x0 + 118, y1: 124, xa: 0, xb: 10, ya: 0, yb: 6, grid: false });
    o += G.g + L(x0 + 60, 140, '시간', { size: 11.5 }) + LS(x0 - 20, 20, '값', { size: 11.5 }) + L(x0 + 62, 20, i ? '(나)' : '(가)', { size: 13, w: 800 });
    if (!i) o += path(sample(f, 0, 10).map(([x, y]) => [G.X(x), G.Y(y)]), { c: BLU });
    else {
      const pts = [];
      for (let k = 0; k < 10; k++) { const v = Math.round(f(k)); pts.push([G.X(k), G.Y(v)], [G.X(k + 1), G.Y(v)]); }
      o += path(pts, { c: BLU });
    }
  });
  return svg(300, 146, o);
};
const qPhone = () => {
  const a = img('phoneA', 40, 4, 130, 192);
  const p = a.at('A');
  return svg(200, 200, a.g + lead(p[0], p[1], 160, p[1] - 8) + `<circle cx="174" cy="${r1(p[1] - 8)}" r="14" fill="#fff" stroke="${INK}" stroke-width="1.4"/>` + L(174, p[1] - 2, 'A', { size: 17, w: 800 }));
};
const qBuoy = () => {
  const a = img('buoy', 66, 2, 176, 150);
  const lab = (k, t, x, y, anchor = 'start', dx = 0) => { const p = a.at(k); return lead(p[0], p[1], anchor === 'start' ? x - 3 : x + 3, y - 4) + LS(x, y, t, { size: 12.5, anchor }) ; };
  return svg(300, 164, a.g + lab('vane', '바람의 방향', 222, 14) + lab('light', '햇빛의 밝기', 226, 42) + lab('accel', '파도의 높이', 76, 50, 'end') + LE(76, 66, '변화', { size: 12.5 }) + lab('temp', '바닷물의 온도·소금기', 182, 160));
};
const qStation = () => {
  const a = img('station', 0, 30, 300, 180);
  const p = a.at('screen');
  return svg(300, 206, a.g + frame(168, 4, 128, 40) + L(232, 21, '기온을 저장하는 간격', { size: 11.5 }) + L(232, 38, '10분', { size: 14, w: 800 }) + lead(p[0], p[1] - 4, p[0] - 4, 44)
    + T(a.at('shelter')[0], 36, '백엽상', { size: 11.5 }));
};
const sig = x => 3 + 1.3 * Math.sin(x * 0.55) + 2.6 * Math.exp(-(((x - 6) / 0.55) ** 2));
const qSample = () => {
  let o = '';
  [0, 1].forEach(i => {
    const y0 = 34 + i * 102, G = graph({ x0: 24, y0, x1: 290, y1: y0 + 68, xa: 0, xb: 16, ya: 0, yb: 7, grid: false });
    o += G.g + LS(30, y0, i ? '(나)' : '(가)', { size: 13, w: 800 }) + path(sample(sig, 0, 16, 320).map(([x, y]) => [G.X(x), G.Y(y)]), { c: SOFT, w: 1.3 });
    const step = i ? 4 : 0.5;
    for (let x = 0; x <= 16 + 1e-9; x += step) o += line(G.X(x), G.Y(0), G.X(x), G.Y(sig(x)), { c: BLU, w: 1, dash: '2 2' }) + dot(G.X(x), G.Y(sig(x)), i ? 3.6 : 2.6, BLU);
    o += LE(294, y0 + 82, '시간', { size: 11.5 });
  });
  return svg(300, 222, o + LS(4, 12, '신호의 값', { size: 11.5 }));
};
const qQuake = () => {
  const G = graph({ x0: 26, y0: 34, x1: 284, y1: 140, xa: 0, xb: 24, ya: -40, yb: 40, xt: Array.from({ length: 13 }, (_, i) => [i * 2, i % 2 ? '' : i * 2]), grid: false, xname: '시간 (초)' });
  const amp = t => t < 4 ? 1.2 : t < 12 ? 11 * Math.exp(-(t - 4) / 14) + 2 : 34 * Math.exp(-(t - 12) / 6) + 2;
  const pts = sample(t => amp(t) * Math.sin(t * 11) * (0.75 + 0.25 * Math.sin(t * 3.1)), 0, 24, 700).map(([x, y]) => [G.X(x), G.Y(y)]);
  let o = G.g + path(pts, { w: 1.1 });
  for (const [t, k] of [[4, 'P'], [12, 'S']]) o += line(G.X(t), 22, G.X(t), 140, { c: RED, dash: '4 3' }) + L(G.X(t), 17, k, { size: 14, w: 800, fill: RED });
  return svg(300, 174, o + LS(4, 30, '흔들림', { size: 11.5 }));
};
const qHeart = () => {
  const G = graph({ x0: 26, y0: 24, x1: 286, y1: 122, xa: 0, xb: 1, ya: -1.5, yb: 6, xt: Array.from({ length: 11 }, (_, i) => [i / 10, (i % 2) ? '' : (i / 10).toFixed(1)]), xname: '시간 (초)', yname: '전기 신호' });
  const g = (t, c, w) => Math.exp(-(((t - c) / w) ** 2));
  const f = t => 0.8 * g(t, 0.18, 0.035) - 0.7 * g(t, 0.34, 0.012) + 5.2 * g(t, 0.38, 0.016) - 1.2 * g(t, 0.42, 0.014) + 1.6 * g(t, 0.66, 0.06);
  return svg(300, 154, G.g + path(sample(f, 0, 1, 800).map(([x, y]) => [G.X(x), G.Y(y)]), { c: RED, w: 1.8 }));
};
const qForecast = () => {
  const a = img('station', 0, 30, 92, 70), b = img('computerData', 108, 30, 80, 70), c = img('computer', 206, 30, 90, 70);
  return svg(300, 130, a.g + b.g + c.g + arr(93, 70, 108, 70, { h: 7 }) + arr(192, 70, 206, 70, { h: 7 })
    + L(46, 116, '관측 장비') + L(148, 116, '컴퓨터로 계산') + L(251, 116, '일기 예보'));
};
const t3Sample = () => {
  const f = x => 3 + 1.8 * Math.sin(x * 1.05) + 0.8 * Math.sin(x * 2.3 + 0.6);
  let o = '';
  [1, 4].forEach((step, i) => {
    const x0 = 24 + i * 148, G = graph({ x0, y0: 30, x1: x0 + 120, y1: 122, xa: 0, xb: 12, ya: 0, yb: 6.5, grid: false, xt: [0, 4, 8, 12].map(v => [v, v]) });
    o += G.g + L(x0 + 62, 18, i ? '(나) 4초 간격' : '(가) 1초 간격', { size: 12.5, w: 800 }) + LE(x0 + 124, 150, '시간 (초)', { size: 11.5 })
      + path(sample(f, 0, 12).map(([x, y]) => [G.X(x), G.Y(y)]), { c: SOFT, w: 1.2 });
    for (let x = 0; x <= 12; x += step) o += line(G.X(x), G.Y(0), G.X(x), G.Y(f(x)), { c: BLU, w: 1, dash: '2 2' }) + dot(G.X(x), G.Y(f(x)), 3, BLU);
  });
  return svg(300, 154, o);
};

// ── 선택 과목·융합 읽기
const stepClock = () => {
  const a = img('atomclock', 0, 24, 480, 145);
  const k = (n, t, x, y, anchor = 'middle') => { const p = a.at(n); return lead(p[0], p[1], x, y > p[1] ? y - 12 : y + 5) + T(x, y, t, { anchor, size: 12 }); };
  return svg(480, 188, a.g
    + k('oven', '① 세슘 원자가 나오는 곳', 74, 180) + k('cavity', '② 마이크로파를 쬐는 곳', 190, 14)
    + k('detector', '③ 검출기', 338, 180) + k('screen', '④ 진동수 표시', 442, 180)
    + k('source', '마이크로파 발생기', 316, 14, 'start'));
};
const steamMeter = () => {
  const xs = [4, 124, 244, 364];
  let o = '';
  [['1791', '자오선 거리', '1000만분의 1'], ['1889', '백금·이리듐', '원기(막대)'], ['1960', '크립톤 원자가', '내는 빛의 파장'], ['1983', '빛이 진공에서', '간 거리']].forEach(([y, a, b], i) => {
    const x = xs[i];
    o += card(x, 4, 112, 176) + L(x + 56, 24, y + '년', { size: 14, w: 800 }) + L(x + 56, 154, a, { size: 12 }) + L(x + 56, 170, b, { size: 12 });
    if (i < 3) o += arr(x + 111, 90, x + 123, 90, { h: 7 });
  });
  const e = img('earth', 18, 40, 84, 84), p = img('prototype', 130, 56, 100, 60), k = img('krypton', 250, 54, 100, 60), l = img('laser', 370, 62, 100, 46);
  o += e.g + p.g + k.g + l.g;
  o += `<path d="M60 40A42 42 0 0 1 102 82" fill="none" stroke="${RED}" stroke-width="3"/>` + dot(60, 40, 3, RED) + dot(102, 82, 3, RED) + T(52, 46, '북극', { size: 11.5, anchor: 'end' }) + T(101, 98, '적도', { size: 11.5, anchor: 'end' });
  return svg(480, 184, o);
};

// ── 평가·도전
const eSignal = () => {
  const f = x => 3 + 1.6 * Math.sin(x * 0.9) + 0.9 * Math.sin(x * 2.1 + 0.5);
  let o = '';
  ['A', 'B', 'C'].forEach((k, i) => {
    const x0 = 22 + i * 98, G = graph({ x0, y0: 28, x1: x0 + 76, y1: 108, xa: 0, xb: 8, ya: 0, yb: 6, grid: false });
    o += G.g + L(x0 + 40, 18, k, { size: 14, w: 800 }) + L(x0 + 40, 124, '시간', { size: 11.5 });
    if (i === 0) o += path(sample(f, 0, 8).map(([x, y]) => [G.X(x), G.Y(y)]), { c: BLU });
    if (i === 1) { const pts = []; for (let t = 0; t < 8; t++) { const v = Math.round(f(t)); pts.push([G.X(t), G.Y(v)], [G.X(t + 1), G.Y(v)]); } o += path(pts, { c: BLU }); }
    if (i === 2) for (let t = 0; t < 8; t++) o += rect(G.X(t) + 1.5, G.Y(Math.round(f(t))), G.X(1) - G.X(0) - 3, G.Y(0) - G.Y(Math.round(f(t))), BLU);
  });
  return svg(300, 130, o);
};
const eSonar = () => {
  const a = img('sonar', 4, 2, 190, 172);
  const k = a.at('keel'), f = a.at('floor');
  return svg(300, 180, a.g + arr(k[0] - 7, k[1] + 6, f[0] - 7, f[1] - 4, { c: BLU, dash: '5 3' }) + arr(f[0] + 7, f[1] - 4, k[0] + 7, k[1] + 6, { c: BLU, dash: '5 3' })
    + LS(204, 58, '왕복 시간', { size: 12.5 }) + LS(204, 77, '0.80초', { size: 15, w: 800 }) + LS(204, 112, '음파의 속력', { size: 12.5 }) + LS(204, 131, '1500 m/s', { size: 15, w: 800 }));
};
const eRecord = () => {
  const f = x => 5 + 3 * Math.sin(x * 1.05) + 1.3 * Math.sin(x * 2.3 + 1);
  let o = img('mic', 4, 24, 70, 84).g;
  const G1 = graph({ x0: 92, y0: 26, x1: 188, y1: 100, xa: 0, xb: 7, ya: 0, yb: 10, grid: false });
  o += G1.g + path(sample(f, 0, 7).map(([x, y]) => [G1.X(x), G1.Y(y)]), { c: BLU }) + L(96, 14, '(가)', { size: 13, w: 800 }) + L(140, 114, '시간', { size: 11.5 });
  const G2 = graph({ x0: 204, y0: 26, x1: 292, y1: 100, xa: 0, xb: 7, ya: 0, yb: 10, grid: false });
  o += G2.g + path(sample(f, 0, 7).map(([x, y]) => [G2.X(x), G2.Y(y)]), { c: GRID, w: 1.6 });
  for (let t = 0; t <= 7; t++) o += line(G2.X(t), G2.Y(0), G2.X(t), G2.Y(f(t)), { c: BLU, w: 1, dash: '2 2' }) + dot(G2.X(t), G2.Y(f(t)), 3, BLU);
  o += L(208, 14, '(나)', { size: 13, w: 800 }) + L(248, 114, '시간', { size: 11.5 });
  o += L(20, 138, '(다)', { size: 13, w: 800 });
  for (let t = 0; t <= 7; t++) o += frame(40 + t * 32, 122, 29, 24) + L(54.5 + t * 32, 139, String(Math.round(f(t))), { size: 13.5, w: 800 });
  o += arr(76, 66, 88, 66, { h: 7 }) + arr(194, 66, 202, 66, { h: 6 });
  return svg(300, 150, o);
};
const eNerve = () => {
  const a = img('neuron', 6, 22, 288, 108), b = img('fiber', 6, 156, 288, 50);
  const s = a.at('start'), e = a.at('end'), x0 = b.at('jacket')[0], x1 = b.at('end')[0];
  return svg(300, 224, a.g + b.g + LS(4, 16, '신경 세포', { size: 12.5 }) + arr(s[0] + 20, s[1] + 36, e[0] - 20, s[1] + 36, { c: RED }) + L(160, s[1] + 56, '신호의 속력 100 m/s', { size: 13, w: 800 })
    + LS(4, 152, '광섬유', { size: 12.5 }) + arr(x0 + 20, 208, x1 - 10, 208, { c: RED }) + L(160, 222, `빛의 속력 2.0 × ${P10(8)} m/s`, { size: 13, w: 800 }));
};
const eTyphoon = () => {
  let o = rect(2, 2, 296, 218, '#dcecf4', 'rx="6"');
  o += `<path d="M298 2V86C270 88 262 70 236 74C214 78 196 96 180 84C164 72 170 46 190 36C204 28 196 10 212 2Z" fill="#e3dcc2" stroke="#a99c74" stroke-width="1.2"/>`;
  const tx = 62, ty = 170, ax = 214, ay = 68;
  o += `<g stroke="${RED}" stroke-width="3.4" fill="none"><circle cx="${tx}" cy="${ty}" r="8" fill="#fff"/><path d="M${tx} ${ty - 8}C${tx + 18} ${ty - 14} ${tx + 24} ${ty - 2} ${tx + 24} ${ty + 4}"/><path d="M${tx} ${ty + 8}C${tx - 18} ${ty + 14} ${tx - 24} ${ty + 2} ${tx - 24} ${ty - 4}"/></g>`;
  o += arr(tx + 22, ty - 14, ax - 6, ay + 4, { c: RED, dash: '7 4', w: 2 });
  o += dot(ax, ay, 4.5) + L(ax + 10, ay - 4, 'A', { size: 15, w: 800, anchor: 'start' });
  o += T(tx, ty + 34, '태풍의 중심', { size: 12 }) + T(160, 136, '거리 360 km', { size: 13.5, w: 800, anchor: 'start' }) + T(70, 104, '이동 속력', { size: 12 }) + T(70, 121, '30 km/h', { size: 13.5, w: 800 });
  return svg(300, 222, o);
};
const eRadar = () => {
  const a = img('laserDome', 4, 62, 130, 112), s = img('sat', 164, 4, 132, 54);
  const from = a.at('laser'), to = s.at('body');
  return svg(300, 194, a.g + s.g + arr(from[0] + 4, from[1] - 8, to[0] - 18, to[1] + 18, { c: GRN }) + arr(to[0] - 6, to[1] + 28, from[0] + 16, from[1] + 2, { c: GRN, dash: '6 3' })
    + frame(150, 108, 146, 46) + L(223, 126, '레이저가 돌아온 시간', { size: 11.5 }) + L(223, 145, `8.0 × ${P10(-3)} s`, { size: 14, w: 800 })
    + LE(298, 72, '인공위성', { size: 12 }) + L(70, 190, '지상의 관측소', { size: 12 }));
};
const eLevels = () => {
  const vals = [2, 4, 6, 5, 3, 1, 2, 4];
  const G = graph({ x0: 30, y0: 24, x1: 284, y1: 188, xa: 0.4, xb: 8.6, ya: 0, yb: 7.4, xt: [1, 2, 3, 4, 5, 6, 7, 8].map(v => [v, v]), yt: [0, 1, 2, 3, 4, 5, 6, 7].map(v => [v, v]), xname: '뽑은 차례', yname: '저장한 단계' });
  const f = pchip([[0.4, 1.2], ...vals.map((v, i) => [i + 1, v + (i % 2 ? -0.25 : 0.2)]), [8.6, 4.8]]);
  let o = G.g + path(sample(f, 0.4, 8.6).map(([x, y]) => [G.X(x), G.Y(y)]), { c: SOFT, w: 1.4 });
  vals.forEach((v, i) => o += line(G.X(i + 1), G.Y(0), G.X(i + 1), G.Y(v), { c: BLU, w: 6 }) + dot(G.X(i + 1), G.Y(v), 3.6, BLU));
  return svg(300, 220, o);
};
const qDecay = () => {
  const G = graph({ x0: 40, y0: 26, x1: 278, y1: 148, xa: 0, xb: 20000, ya: 0, yb: 1.1, xt: [0, 5700, 11400, 17100].map(v => [v, v.toLocaleString('en-US')]), yt: [[0, '0'], [0.125, '0.125'], [0.25, '0.25'], [0.5, '0.5'], [1, '1']], xname: '시간 (년)', yname: '남은 탄소 14 (처음 = 1)' });
  const f = t => Math.pow(0.5, t / 5700);
  let o = G.g + path(sample(f, 0, 20000).map(([x, y]) => [G.X(x), G.Y(y)]), { c: RED, w: 2.4 });
  for (const t of [5700, 11400, 17100]) o += dot(G.X(t), G.Y(f(t)), 3.4, RED);
  return svg(300, 180, o);
};
const qTimeScale = () => {
  const X = e => 22 + (e + 3) / 22 * 262;
  let o = line(X(-3), 90, X(19), 90, { w: 1.6 }) + tri(X(19) + 8, 90, 1, 0, 9, 4.5, INK);
  for (let e = -3; e <= 18; e += 3) o += line(X(e), 86, X(e), 94, { w: 1.2 }) + L(X(e), 108, P10(e), { size: 11.5 });
  o += LE(298, 122, '시간 (초)', { size: 11.5 });
  const ev = [[-1.7, '벌새의 날갯짓 1번', `2 × ${P10(-2)} s`, 28, 'start', 4], [0, '심장 박동 1번', `1 s`, 64, 'start', X(0) - 6], [4.94, '하루', `9 × ${P10(4)} s`, 28, 'start', X(4.94) - 4], [7.5, '1년', `3 × ${P10(7)} s`, 64, 'start', X(7.5) - 4], [17.64, '우주의 나이', `4 × ${P10(17)} s`, 28, 'end', 298]];
  for (const [e, a, b, y, anchor, tx] of ev) o += line(X(e), y + 6, X(e), 90, { c: SOFT, w: 0.9 }) + dot(X(e), 90, 3.4, RED) + L(tx, y - 12, a, { size: 11.5, anchor }) + L(tx, y + 2, b, { size: 11.5, anchor, w: 600 });
  return svg(300, 126, o);
};
const xTimes = () => {
  let o = '';
  [['frog', '(가)', 100, 78], ['bigtree', '(나)', 90, 90], ['strata', '(다)', 104, 70]].forEach(([n, k, w, h], i) => {
    const x = 2 + i * 100;
    o += frame(x, 2, 96, 116) + LS(x + 6, 18, k, { size: 13, w: 800 }) + img(n, x + (96 - w * 0.9) / 2, 22, w * 0.9, 90).g;
  });
  return svg(300, 122, o);
};
const xQuake = () => {
  const G = graph({ x0: 26, y0: 34, x1: 282, y1: 138, xa: 10, xb: 50, ya: -40, yb: 40, grid: false, xt: [10, 15, 20, 25, 30, 35, 40, 45, 50].map(v => [v, v % 10 === 0 || v % 10 === 5 ? `${v}` : '']) , xname: '10시 00분 ○○초'});
  const amp = t => t < 20 ? 1.2 : t < 35 ? 12 * Math.exp(-(t - 20) / 26) + 1.5 : 34 * Math.exp(-(t - 35) / 9) + 2;
  const pts = sample(t => amp(t) * Math.sin(t * 7.3) * (0.75 + 0.25 * Math.sin(t * 1.9)), 10, 50, 800).map(([x, y]) => [G.X(x), G.Y(y)]);
  let o = G.g + path(pts, { w: 1.1 });
  for (const [t, k] of [[20, 'P파 도착'], [35, 'S파 도착']]) o += line(G.X(t), 22, G.X(t), 138, { c: RED, dash: '4 3' }) + L(G.X(t), 16, k, { size: 12.5, w: 800, fill: RED });
  return svg(300, 170, o);
};
const xGps = () => {
  const a = img('sat', 2, 14, 120, 48), b = img('sat', 178, 2, 120, 48), R = img('phoneCompass', 128, 112, 44, 72);
  const rx = 150, ry = 112;
  return svg(300, 190, a.g + b.g + R.g
    + arr(a.at('body')[0] + 14, a.at('body')[1] + 24, rx - 10, ry - 2, { c: BLU, dash: '6 3' }) + arr(b.at('body')[0] - 14, b.at('body')[1] + 24, rx + 10, ry - 2, { c: BLU, dash: '6 3' })
    + L(a.at('body')[0], 12, '위성 A', { size: 12.5 }) + L(b.at('body')[0], 62, '위성 B', { size: 12.5 })
    + T(62, 100, '0.070초', { size: 13.5, w: 800 }) + T(236, 100, '0.072초', { size: 13.5, w: 800 }) + LS(178, 160, '수신기', { size: 12.5 }));
};

// 대단원 평가 03: 측정기 화면에서 왕복 시간을 읽는다.
const eRange = () => {
  const a = img('rangefinder', 0, 40, 300, 138);
  const s = a.at('screen'), l = a.at('lens'), w = a.at('spot');
  return svg(300, 190, a.g
    + frame(6, 6, 150, 40) + L(81, 22, '측정기 화면(왕복 시간)', { size: 11.5 }) + L(81, 39, `1.0 × ${P10(-6)} s`, { size: 13.5, w: 800 }) + lead(s[0], s[1] - 3, 76, 46)
    + arr(l[0] + 4, l[1] - 16, w[0] - 4, w[1] - 16, { c: RED, w: 1.5 }) + arr(w[0] - 4, w[1] + 16, l[0] + 4, l[1] + 16, { c: RED, w: 1.5 })
    + T((l[0] + w[0]) / 2, l[1] - 23, '레이저', { size: 12 }) + T(w[0] + 2, a.at('wall')[1] - 16, '벽', { size: 12 }));
};
// 도전 01: 지구와 4.2 광년 떨어진 별
const xLight = () => {
  const e = img('earth', 6, 34, 62, 62), st = img('sun', 214, 26, 80, 80);
  return svg(300, 138, e.g + st.g
    + arr(212, 52, 74, 52, { c: '#c98a12' }) + L(143, 45, '별에서 온 빛', { size: 12 })
    + arr(74, 82, 212, 82, { c: GRN, dash: '6 4' }) + L(143, 99, '지금 쏜 빛', { size: 12 })
    + arr(37, 116, 254, 116, { both: true, w: 1.2, h: 7 }) + L(145, 133, '4.2 광년', { size: 13.5, w: 800 })
    + L(37, 26, '지구', { size: 12 }) + L(254, 18, '별(거울)', { size: 12 }));
};
// 도전 05: 시각에 따른 왕복 시간
const xUltra = () => {
  const G = graph({ x0: 46, y0: 28, x1: 270, y1: 152, xa: 0, xb: 3.3, ya: 0, yb: 14, xt: [[0, '0'], [1, '1'], [2, '2'], [3, '3']], yt: [0, 2, 4, 6, 8, 10, 12, 14].map(v => [v, String(v)]), xname: '시각 (초)', yname: '왕복 시간 (ms)' });
  const pts = [[0, 12], [1, 10], [2, 8], [3, 6]].map(([x, y]) => [G.X(x), G.Y(y)]);
  return svg(300, 186, G.g + path(pts, { c: BLU }) + pts.map(([x, y]) => dot(x, y, 4, BLU)).join(''));
};

// 대단원 평가 07: 물을 가득 채운 직육면체 수조(가로·세로·높이를 읽는다)
const eTank = () => {
  const a = img('tank', 72, 4, 146, 158);
  const fl = a.at('fl'), fr = a.at('fr'), bl = a.at('bl'), tr = a.at('tr');
  const off = (p, q, dx, dy) => arr(p[0] + dx, p[1] + dy, q[0] + dx, q[1] + dy, { both: true, w: 1.3, h: 6 });
  return svg(300, 190, a.g
    + off(fl, fr, 6, 14) + L((fl[0] + fr[0]) / 2 + 24, (fl[1] + fr[1]) / 2 + 32, '가로 1.0 m', { size: 13.5, w: 800 })
    + off(bl, fl, -10, 10) + LE((bl[0] + fl[0]) / 2 - 16, (bl[1] + fl[1]) / 2 + 26, '세로 0.50 m', { size: 13.5, w: 800 })
    + off(fr, tr, 16, 0) + LS(fr[0] + 22, (fr[1] + tr[1]) / 2 + 4, '높이 1.0 m', { size: 13.5, w: 800 }));
};
// 실력: 배가 지나가며 잰 음파 왕복 시간
const xDepth = () => {
  const G = graph({ x0: 44, y0: 28, x1: 278, y1: 150, xa: 0, xb: 4.3, ya: 0, yb: 2.4, xt: [0, 1, 2, 3, 4].map(v => [v, String(v)]), yt: [0, 0.4, 0.8, 1.2, 1.6, 2.0].map(v => [v, v.toFixed(1)]), xname: '이동한 거리 (km)', yname: '왕복 시간 (초)' });
  const pts = [[0, 0.8], [1, 1.2], [2, 2.0], [3, 1.6], [4, 0.8]].map(([x, y]) => [G.X(x), G.Y(y)]);
  return svg(300, 184, G.g + path(pts, { c: BLU }) + pts.map(([x, y]) => dot(x, y, 4, BLU)).join(''));
};
// 실력: 같은 신호를 4단계와 8단계로 저장
const xLevels2 = () => {
  const f = t => 4 + 2.6 * Math.sin(t * 0.8) + 1.0 * Math.sin(t * 2.0 + 1);
  let o = '';
  [['(가)', 4], ['(나)', 8]].forEach(([k, n], i) => {
    const x0 = 34 + i * 148, G = graph({ x0, y0: 30, x1: x0 + 108, y1: 160, xa: 0, xb: 8, ya: 0, yb: 8, grid: false }), step = 8 / n;
    for (let v = 0; v < n; v++) o += line(x0, G.Y((v + 0.5) * step), x0 + 108, G.Y((v + 0.5) * step), { c: GRID, w: 0.9 }) + LE(x0 - 4, G.Y((v + 0.5) * step) + 4, String(v), { size: 11.5, w: 600 });
    o += G.g + path(sample(f, 0, 8).map(([x, y]) => [G.X(x), G.Y(y)]), { c: SOFT, w: 1.3 });
    const pts = [];
    for (let t = 0; t < 8; t++) { const q = (Math.min(n - 1, Math.max(0, Math.floor(f(t + 0.5) / step))) + 0.5) * step; pts.push([G.X(t), G.Y(q)], [G.X(t + 1), G.Y(q)]); }
    o += path(pts, { c: BLU, w: 2.4 }) + L(x0 + 54, 18, k, { size: 13.5, w: 800 }) + L(x0 + 54, 178, '시간', { size: 11.5 });
  });
  o += LS(2, 194, '세로 숫자: 저장하는 단계 번호', { size: 11.5 });
  return svg(300, 200, o);
};

export const FIGQ = {
  eTank, xDepth, xLevels2,
  eRange, xLight, xUltra,
  i1Cards, t1Laser, t1Sonar, qMicro, qLadder, qSatellite, qLaser, qParallax, qSun, qParallax2,
  i2Walk, t2Cyl, qWalk, qBeaker, qRuler, qGuess, qCyl, qTwoRulers, qFaucet,
  i3Temp, qFlow, qSignal, qPhone, qBuoy, qStation, qSample, qQuake, qHeart, qForecast, t3Sample,
  stepClock, steamMeter, eCyl, eSignal, eSonar, eRecord, eNerve, eTyphoon, eRadar, eLevels, qDecay, qTimeScale, xTimes, xQuake, xGps,
};
