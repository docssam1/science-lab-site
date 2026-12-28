// 1-2 1단원 「힘의 작용」 탐구·유형·내신·실력·평가·도전·고등·읽기 그림.
// 3D로 찍은 그림(tools/textbook-3d/m12-u01.scenes.js) 위에 힘 화살표·이름표·그래프만 얹는다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m12-u01.shots.js';

const put = shots('m12-u01', SHOTS);
const G = '#2f6b4a', GRID = '#d9cfb8';
const r1 = v => +v.toFixed(1);
const L = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 12, w: 700, fill: C.ink, ...o });
const LS = (x, y, t, o = {}) => L(x, y, t, { anchor: 'start', ...o });
const LE = (x, y, t, o = {}) => L(x, y, t, { anchor: 'end', ...o });
const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const dot = (x, y, r = 2.6, c = C.ink) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const tri = (x, y, ux, uy, len, half, c) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
// 힘 화살표: 작용점(x,y)에서 시작해 (dx,dy)만큼. 끝(촉)까지가 정확히 힘의 크기.
const force = (x, y, dx, dy, { c = C.n, dash = false, point = true, w = 3 } = {}) => {
  const n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n, h = Math.min(8, n * 0.45);
  return line(x, y, x + dx - ux * h * 0.9, y + dy - uy * h * 0.9, { c, w, dash: dash ? '5 3' : '' }) + tri(x + dx, y + dy, ux, uy, h, 4.4, c) + (point ? dot(x, y, 2.7, c) : '');
};
// 운동 방향: 검고 가는 화살표
const motion = (x1, y1, x2, y2) => { const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n; return line(x1, y1, x2 - ux * 5, y2 - uy * 5, { w: 1.3 }) + tri(x2, y2, ux, uy, 6.5, 3, C.ink); };
// 그림 속 창(눈금판)을 가리고 값이나 ?를 적는다.
const plate = (x, y, t, w = 28) => rect(x - w / 2, y - 9, w, 17, '#fff', `rx="3" stroke="${C.ink}" stroke-width="1"`) + L(x, y + 3.8, t);
const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 0.9 }) + dot(x1, y1, 1.8);
const grid = (x0, y0, nx, ny, s) => { let o = ''; for (let i = 0; i <= nx; i++) o += line(x0 + i * s, y0, x0 + i * s, y0 + ny * s, { c: GRID, w: 0.9 }); for (let j = 0; j <= ny; j++) o += line(x0, y0 + j * s, x0 + nx * s, y0 + j * s, { c: GRID, w: 0.9 }); return o; };
const compass = (x, y) => line(x, y - 13, x, y + 13, { w: 1 }) + line(x - 13, y, x + 13, y, { w: 1 }) + tri(x, y - 15, 0, -1, 7, 3.2, C.ink) + L(x, y - 18, '북') + L(x, y + 26, '남') + L(x + 21, y + 4.5, '동') + L(x - 21, y + 4.5, '서');
const dimV = (x, y1, y2) => line(x, y1, x, y2, { w: 1 }) + line(x - 4, y1, x + 4, y1, { w: 1 }) + line(x - 4, y2, x + 4, y2, { w: 1 });
const dimH = (y, x1, x2) => line(x1, y, x2, y, { w: 1 }) + line(x1, y - 4, x1, y + 4, { w: 1 }) + line(x2, y - 4, x2, y + 4, { w: 1 });
// 그래프 틀
const graph = ({ w, h, l = 40, r = 14, t = 26, b = 36, xm, ym, xs = 1, ys = 1, yl = ys, xl = xs, xname, yname }) => {
  const X = v => l + v / xm * (w - l - r), Y = v => h - b - v / ym * (h - t - b);
  let o = '';
  for (let v = 0; v <= xm + 1e-9; v += xs) { o += line(X(v), Y(0), X(v), Y(ym), { c: GRID, w: 0.8 }); if (Math.abs(v / xl - Math.round(v / xl)) < 1e-9 && v) o += L(X(v), Y(0) + 14, v, { size: 11.5, w: 600 }); }
  for (let v = 0; v <= ym + 1e-9; v += ys) { o += line(X(0), Y(v), X(xm), Y(v), { c: GRID, w: 0.8 }); if (Math.abs(v / yl - Math.round(v / yl)) < 1e-9 && v) o += LE(X(0) - 6, Y(v) + 4, v, { size: 11.5, w: 600 }); }
  o += line(X(0), Y(0), X(xm) + 6, Y(0), { w: 1.4 }) + line(X(0), Y(0), X(0), Y(ym) - 6, { w: 1.4 }) + LE(X(0) - 5, Y(0) + 13, '0', { size: 11.5 });
  o += LE(w - 4, h - 5, xname, { size: 11.5 }) + LS(4, 13, yname, { size: 11.5 });
  return { g: o, X, Y };
};
const path = (pts, { c = C.ink, w = 2.6, dash = '' } = {}) => `<path d="M${pts.map(p => p.map(r1).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

// ── 탐구
const i1Card = () => {
  let o = '';
  [['card-a', '(가)', '3 N', '3 N'], ['card-b', '(나)', '4 N', '3 N'], ['card-c', '(다)', '3 N', '3 N']].forEach(([n, k, a, b], i) => {
    const y = i * 63, p = img(n, 26, y + 1, 192, 61), ml = p.at('meterL'), mr = p.at('meterR');
    o += p.g + LS(1, y + 36, k) + plate(ml[0], ml[1] + (i === 2 ? 17 : 19), a) + plate(mr[0], mr[1] + (i === 2 ? -17 : 19), b);
  });
  return svg(220, 190, o);
};
const i2Spring = () => {
  const sc = 168 / SHOTS.spring0.h;
  const put3 = (n, x) => put(n, x, 172, sc);
  const a = put3('spring0', 84), b = put3('spring1', 162), c = put3('spring2', 240);
  let o = a.g + b.g + c.g;
  const y0 = a.at('end')[1];
  o += line(34, y0, 270, y0, { dash: '4 3', w: 1 }) + LS(2, y0 - 3, '처음', { size: 11.5 }) + LS(2, y0 + 11, '위치', { size: 11.5 });
  for (const p of [b, c]) { const [x, y] = p.at('end'); o += dimV(x - 17, y0, y); }
  const [cx, cy] = c.at('end');
  o += L(cx - 32, cy + 26, '늘어난', { size: 11.5 }) + L(cx - 33, cy + 40, '길이', { size: 11.5 }) + line(cx - 17, cy, cx - 28, cy + 14, { w: 0.8 });
  o += L(a.at('end')[0], 190, '추 0개') + L(b.at('end')[0], 190, '추 1개') + L(c.at('end')[0], 190, '추 2개');
  return svg(276, 200, o);
};
const i3Water = () => {
  let o = '';
  [['buoy-out', '공기 중', '4.0'], ['buoy-half', '반 잠김', '3.4'], ['buoy-full', '다 잠김', '2.8'], ['buoy-deep', '더 깊이', '2.8']].forEach(([n, t, v], i) => {
    const p = img(n, i * 55, 2, 55, 150), f = p.at('face');
    o += p.g + plate(f[0], f[1], v + ' N', 34) + L(27.5 + i * 55, 170, t);
  });
  return svg(220, 190, o);
};
const i4Toys = () => {
  const a = img('toy-slope', 0, 2, 112, 68), b = img('toy-stopper', 112, 2, 108, 68), c = img('pendulum', 55, 90, 110, 92);
  return svg(220, 200, a.g + b.g + c.g + L(56, 83, '비탈의 미니카') + L(166, 83, '돌리는 고무마개') + L(110, 196, '진자'));
};

// ── 유형
const t1Grid = () => {
  const s = 20, x0 = 8, y0 = 14; let o = grid(x0, y0, 11, 7, s);
  o += force(x0 + 1 * s, y0 + 6 * s, 3 * s, 0) + L(x0 + 2.5 * s, y0 + 6 * s - 8, '(가) 6 N');
  o += force(x0 + 7 * s, y0 + 6 * s, 0, -5 * s) + LS(x0 + 7 * s + 7, y0 + 3 * s, '(나)');
  return svg(300, 170, o + compass(266, 70));
};
const t1Cart = () => {
  const p = img('q-cart2', 0, 4, 214, 104), h = p.at('handle'), r = p.at('right'), m = p.at('ground');
  const k = 2.6; let o = p.g;
  o += force(r[0] + 1, r[1] - 12, 25 * k, 0) + LS(r[0] + 8, r[1] - 18, '25 N');
  o += force(r[0] + 1, r[1] + 8, 15 * k, 0, { c: C.green }) + LS(r[0] + 8, r[1] + 24, '15 N');
  o += force(m[0] + 20, 98, -18 * k, 0) + LS(m[0] + 26, 102, '바닥 18 N');
  return svg(300, 110, o);
};
const t2Graph = () => {
  const g = graph({ w: 260, h: 180, xm: 4, ym: 8, xs: 1, ys: 1, yl: 2, xname: '매단 무게(N)', yname: '늘어난 길이(cm)' });
  return svg(260, 180, g.g + path([[g.X(2), g.Y(0)], [g.X(2), g.Y(4)], [g.X(0), g.Y(4)]], { w: 1.1, dash: '4 3' }) + path([[g.X(0), g.Y(0)], [g.X(4), g.Y(8)]], { c: G }) + dot(g.X(2), g.Y(4), 3.4));
};
const t3Stone = () => {
  const a = img('stone-air', 25, 2, 90, 148), b = img('stone-water', 145, 2, 90, 148), fa = a.at('face'), fb = b.at('face');
  return svg(260, 170, a.g + b.g + plate(fa[0], fa[1], '10 N', 34) + plate(fb[0], fb[1], '6 N', 34) + L(70, 165, '공기 중') + L(190, 165, '물속'));
};
const t4Bag = () => {
  const p = img('bag-scale', 40, 2, 150, 176), d = p.at('dial'), b = p.at('bag'), s = p.at('str');
  return svg(240, 180, p.g + plate(d[0], d[1], '?', 24) + lead(b[0] - 14, b[1], 46, b[1] - 10) + LE(44, b[1] - 16, '가방') + LE(44, b[1] - 1, '20 N')
    + force(s[0], p.at('top')[1], 0, -36) + LE(s[0] - 9, s[1] - 2, '끈 5 N'));
};

// ── 01 힘의 표현과 평형
const n1Scenes = () => {
  let o = '';
  [['q-clay', '(가)', 0, 0], ['magnet', '(나)', 150, 0], ['q-racket', '(다)', 0, 100], ['q-cart1', '(라)', 150, 100]].forEach(([n, k, x, y]) => {
    o += rect(x + 2, y + 2, 146, 96, 'none', `rx="6" stroke="${C.line}"`) + img(n, x + 14, y + 6, 130, 88).g + LS(x + 7, y + 17, k);
  });
  o += motion(266, 25, 236, 25);
  return svg(300, 200, o);
};
const n1Grid = () => {
  const s = 22, x0 = 8, y0 = 12; let o = grid(x0, y0, 10, 8, s);
  const A = (i, j, dx, dy, t, tx, ty) => force(x0 + i * s, y0 + j * s, dx * s, dy * s) + L(x0 + tx * s, y0 + ty * s, t, { size: 13 });
  o += A(1, 2, 3, 0, '㉠', 2.5, 1.6) + A(6, 3, 0, -2, '㉡', 6.5, 2.2) + A(8, 5, -4, 0, '㉢', 6, 4.6) + A(3, 7, 2, 0, '㉣', 4, 6.6);
  return svg(300, 200, o + compass(264, 90));
};
const n1Cards = () => {
  const u = 10;
  const card = (cx, cy, k, a, b) => {
    let o = rect(cx - 11, cy - 17, 22, 34, '#f0d18a', `rx="3" stroke="${C.ink}" stroke-width="1.2"`) + LS(cx - 48, cy - 26, k);
    for (const [dir, n, off] of [a, b]) o += force(cx + dir * 11, cy + off, dir * n * u, 0);
    return o;
  };
  let o = card(52, 42, '(가)', [-1, 3, 0], [1, 3, 0]) + card(154, 42, '(나)', [-1, 2, 0], [1, 4, 0]) + card(252, 42, '(다)', [-1, 3, -10], [1, 3, 10]);
  o += force(96, 122, 3 * u, 0) + force(96, 142, 3 * u, 0) + rect(74, 115, 22, 34, '#f0d18a', `rx="3" stroke="${C.ink}" stroke-width="1.2"`) + LS(36, 106, '(라)') + dot(96, 122, 2.7, C.n) + dot(96, 142, 2.7, C.n);
  o += card(222, 132, '(마)', [-1, 4, 0], [1, 4, 0]);
  return svg(300, 180, o);
};
const n1Push = () => {
  const p = img('q-push', 0, 2, 212, 106), bx = p.at('box'), rt = p.at('right');
  const x = rt[0], k = 8;
  return svg(300, 110, p.g + force(x, rt[1] - 13, 7 * k, 0) + LS(x + 7 * k + 4, rt[1] - 9, '7 N') + force(x, rt[1] + 9, 5 * k, 0, { c: C.green }) + LS(x + 5 * k + 4, rt[1] + 13, '5 N'));
};
const n1Tug = () => {
  const p = img('q-tug', 0, 2, 300, 58), m = p.at('mid'); let o = p.g;
  const k = 0.5, x = m[0];
  [200, 150, 180].forEach((v, i) => { const y = 66 + i * 17; o += force(x - 2, y, -v * k, 0) + LE(x - 2 - v * k - 4, y + 4, v + ' N', { size: 11.5 }); });
  [190, 210, 170].forEach((v, i) => { const y = 66 + i * 17; o += force(x + 2, y, v * k, 0, { c: C.green }) + LS(x + 2 + v * k + 4, y + 4, v + ' N', { size: 11.5 }); });
  return svg(300, 110, o);
};
const n1Point = () => {
  const s = 20; let o = grid(10, 10, 10, 6, s);
  o += dot(110, 70, 3.6) + LS(116, 66, 'O', { size: 13 }) + LS(216, 132, '1 cm = 5 N', { size: 11.5 });
  return svg(300, 140, o + compass(262, 58));
};
const n1Three = () => {
  const p = img('q-crate', 70, 8, 160, 98), a = p.at('right'), l = p.at('left'), k = 6;
  return svg(300, 110, p.g + force(a[0], a[1], 12 * k, 0) + LS(a[0] + 6, a[1] - 8, 'A 12 N')
    + force(l[0], l[1] - 15, -7 * k, 0) + LE(l[0] - 7 * k - 4, l[1] - 11, 'B 7 N') + force(l[0], l[1] + 13, -4 * k, 0, { c: C.green }) + LE(l[0] - 4 * k - 4, l[1] + 17, 'C 4 N'));
};
const d1Cart = () => {
  const p = img('q-cart4', 0, 40, 300, 96), a = p.at('l1'), b = p.at('r1'), k = 1.2;
  let o = p.g; const y1 = 14, y2 = 33, xl = 74, xr = 226;
  o += force(xl, y1, 40 * k, 0) + LE(xl - 6, y1 + 4, '40 N') + force(xl, y2, 55 * k, 0) + LE(xl - 6, y2 + 4, '55 N');
  o += force(xr, y1, -58, 0, { dash: true }) + LS(xr + 6, y1 + 4, '(가)') + force(xr, y2, -30 * k, 0) + LS(xr + 6, y2 + 4, '30 N');
  return svg(300, 142, o);
};
const d1Vectors = () => {
  const s = 18, x0 = 6, y0 = 8; let o = grid(x0, y0, 16, 10, s);
  const obj = (i, j, k, w, e) => force(x0 + i * s, y0 + j * s, -w * s, 0) + force(x0 + i * s, y0 + j * s, e * s, 0, { c: C.green }) + rect(x0 + i * s - 7, y0 + j * s - 7, 14, 14, '#f0d18a', `stroke="${C.ink}" stroke-width="1.2"`) + dot(x0 + i * s, y0 + j * s, 2.4) + L(x0 + i * s, y0 + j * s - 13, k, { size: 13 });
  o += obj(7, 3, 'A', 4, 4) + obj(7, 7, 'B', 2, 3) + compass(262, 134) + LS(x0, 206, '모눈 한 칸 1 cm,  1 cm = 3 N', { size: 11.5 });
  return svg(300, 220, o);
};
const d1Pulley = () => {
  let o = rect(120, 52, 60, 52, '#f0d18a', `rx="3" stroke="${C.ink}" stroke-width="1.4"`) + L(150, 82, '카드');
  const pulley = (x, y) => line(x, y, x, 128, { w: 4, c: C.steelD }) + `<circle cx="${x}" cy="${y}" r="13" fill="#dfe4ea" stroke="${C.ink}" stroke-width="1.4"/>` + dot(x, y, 3);
  o += pulley(48, 76) + pulley(252, 76) + rect(20, 128, 260, 9, '#c7955c');
  // 왼쪽 실은 카드 위쪽, 오른쪽 실은 카드 아래쪽에 맨다(나란하지만 어긋남).
  o += path([[126, 63], [48, 63]], { w: 1.4 }) + `<path d="M48 63A13 13 0 0 0 35 76V142" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`;
  o += path([[174, 93], [252, 89]], { w: 0 }) + path([[174, 89], [252, 89]], { w: 0 });
  o += path([[174, 93], [246, 93]], { w: 1.4 });
  o += `<path d="M246 93C262 93 265 84 265 76V142" fill="none" stroke="${C.ink}" stroke-width="1.4"/>` + dot(126, 63, 3) + dot(174, 93, 3);
  const w = x => rect(x - 13, 142, 26, 26, '#caa14a', `rx="3" stroke="${C.ink}" stroke-width="1.2"`) + L(x, 176, '3 N');
  return svg(300, 194, `<g transform="translate(0 7)">${o + w(35) + w(265)}</g>`);
};
const d1Graph = () => {
  const g = graph({ w: 300, h: 210, xm: 6, ym: 500, xs: 1, ys: 50, yl: 100, xname: '시간(초)', yname: '힘의 크기(N)', b: 34, t: 28 });
  const step = v => [[g.X(0), g.Y(v[0])], [g.X(2), g.Y(v[0])], [g.X(2), g.Y(v[1])], [g.X(4), g.Y(v[1])], [g.X(4), g.Y(v[2])], [g.X(6), g.Y(v[2])]];
  let o = g.g + path(step([300, 400, 350]), { c: '#7fb597', w: 6 }) + path(step([300, 300, 350]), { c: C.ink, w: 1.8, dash: '7 5' });
  o += L(g.X(3), g.Y(400) - 8, 'A', { size: 13 }) + L(g.X(3), g.Y(300) + 17, 'B', { size: 13 });
  o += line(160, 10, 184, 10, { c: '#7fb597', w: 6 }) + LS(188, 14, 'A', { size: 11.5 }) + line(212, 10, 240, 10, { w: 1.8, dash: '7 5' }) + LS(245, 14, 'B', { size: 11.5 });
  return svg(300, 210, o);
};
const d1Students = () => {
  const s = 20; let o = '';
  [['지민', '1 cm = 3 N', -3], ['서연', '1 cm = 2 N', -3], ['준호', '1 cm = 6 N', 1]].forEach(([n, sc, d], i) => {
    const y = 6 + i * 65;
    o += grid(130, y, 8, 3, s) + LS(8, y + 24, n, { size: 13 }) + LS(8, y + 44, sc, { size: 11.5 });
    o += force(130 + (d < 0 ? 5 : 3) * s, y + 2 * s, d * s, 0);
  });
  return svg(300, 200, o);
};
const d1Ring = () => {
  const p = put('ring', 130, 65, 24), l = p.at('left'), r = p.at('right'), k = 22;
  let o = p.g + line(r[0] - 2, r[1], r[0] + 6, 45, { c: '#9a6a3a', w: 2 }) + line(r[0] - 2, r[1], r[0] + 6, 85, { c: '#9a6a3a', w: 2 });
  o += force(l[0], l[1], -92, 0, { dash: true }) + L(l[0] - 56, l[1] - 9, 'A ?');
  o += force(r[0] + 6, 45, 4 * k, 0) + L(r[0] + 50, 36, 'B 4 N') + force(r[0] + 6, 85, 3 * k, 0, { c: C.green }) + L(r[0] + 40, 104, 'C 3 N');
  return svg(300, 130, o);
};

// ── 02 중력과 탄성력
const n2Globe = () => {
  const p = img('globe-people', 10, 12, 240, 240); let o = p.g;
  for (const [k, dx, dy] of [['A', -22, 4], ['B', 2, -18], ['C', 24, 2], ['D', -2, -18]]) { const h = p.at('head' + k); o += L(h[0] + dx, h[1] + dy + 4, k, { size: 14 }); }
  return svg(260, 270, o);
};
const n2Scale = () => {
  const a = img('rock-earth', 2, 20, 144, 130), b = img('rock-moon', 154, 20, 144, 130), r = a.at('right'), m = b.at('right');
  return svg(300, 190, a.g + b.g + L(r[0], 160, '분동 600 g') + plate(m[0], m[1] + 8, '?', 24) + L(74, 178, '지구', { size: 13 }) + L(226, 178, '달', { size: 13 }) + line(150, 20, 150, 182, { c: C.line }));
};
const n2Spring = () => {
  const k = 30, x = 150;
  const at = (n, y) => put(n, x, y, k);
  const ref = y => at('hs-wall', y);
  const a = at('hs-pull', 78), b = at('hs-push', 168), ea = ref(78).at('end'), eb = ref(168).at('end');
  let o = a.g + b.g;
  for (const e of [ea, eb]) o += line(e[0], e[1] - 30, e[0], e[1] + 16, { dash: '4 3' });
  o += L(ea[0], ea[1] - 35, '원래 길이', { size: 11.5 });
  o += LS(2, 30, '(가)', { size: 13 }) + LS(2, 118, '(나)', { size: 13 });
  const ha = a.at('hand'), hb = b.at('hand');
  o += L(ha[0] + 6, ha[1] - 12, '당김') + L(hb[0] + 6, hb[1] - 12, '밂');
  return svg(300, 190, o);
};
const n2Graph = () => {
  const g = graph({ w: 300, h: 220, xm: 6, ym: 12, xs: 1, ys: 1, yl: 2, xname: '추의 무게(N)', yname: '늘어난 길이(cm)' });
  return svg(300, 220, g.g + path([[g.X(0), g.Y(0)], [g.X(6), g.Y(12)]], { c: G }) + path([[g.X(0), g.Y(0)], [g.X(6), g.Y(3)]], { c: C.ink, dash: '8 4' }) + L(g.X(4.4), g.Y(10), 'A', { size: 14 }) + L(g.X(5), g.Y(3.4), 'B', { size: 14 }));
};
const brk = (x, y) => `<path d="M${x - 7} ${y - 16}l8 0-5 32-8 0z" fill="#fff"/>` + line(x + 1, y - 16, x - 4, y + 16, { w: 1 }) + line(x - 7, y - 16, x - 12, y + 16, { w: 1 });
const d2Pulls = () => {
  const k = 26, a = put('hs-wall', 118, 66, k), b = put('hs-two', 150, 144, k);
  const ha = a.at('end'), bl = b.at('left'), br = b.at('right'), F = 46;
  let o = a.g + b.g + brk(a.at('mid')[0] + 6, ha[1] + 2) + brk(b.at('mid')[0] + 6, br[1] + 2);
  o += force(ha[0] + 4, ha[1] - 18, F, 0) + LS(ha[0] + F + 8, ha[1] - 14, '5 N');
  o += force(br[0] + 4, br[1] - 18, F, 0) + LS(br[0] + F + 8, br[1] - 14, '5 N') + force(bl[0] - 4, bl[1] - 18, -F, 0) + LE(bl[0] - F - 8, bl[1] - 14, '5 N');
  o += LS(2, 26, '(가)', { size: 13 }) + LS(2, 108, '(나)', { size: 13 });
  return svg(300, 170, o);
};
const d2Press = () => {
  const k = 34, a = put('press-empty', 88, 172, k), b = put('press-load', 212, 172, k);
  let o = a.g + b.g;
  for (const [p, t, x] of [[a, '20 cm', 40], [b, '17 cm', 262]]) {
    const base = p.at('base')[1], top = p.at('plate')[1];
    o += dimV(x, top, base) + line(x, top, p.at('plate')[0] + (x > 200 ? 36 : 0), top, { w: 0.8, dash: '3 3' }) + (x > 200 ? LS(x + 5, (top + base) / 2 + 4, t) : LE(x - 5, (top + base) / 2 + 4, t));
  }
  const bx = b.at('box'); o += plate(bx[0], bx[1], '6 N', 30);
  return svg(300, 190, o);
};
const d2Graph = () => {
  const g = graph({ w: 300, h: 230, xm: 8, ym: 12, xs: 1, ys: 1, yl: 2, xname: '당긴 힘(N)', yname: '늘어난 길이(cm)' });
  return svg(300, 230, g.g + path([[g.X(0), g.Y(0)], [g.X(4), g.Y(12)]], { c: G }) + path([[g.X(0), g.Y(0)], [g.X(8), g.Y(8)]], { dash: '8 4' }) + L(g.X(3), g.Y(10.6), 'P', { size: 14 }) + L(g.X(7), g.Y(8), 'Q', { size: 14 }));
};
const hangPair = (nameA, nameB, va, vb) => {
  const a = img(nameA, 30, 4, 100, 154), b = img(nameB, 170, 4, 100, 154), fa = a.at('face'), fb = b.at('face');
  return a.g + b.g + plate(fa[0], fa[1], va, 46) + plate(fb[0], fb[1], vb, 30) + L(80, 174, '지구', { size: 13 }) + L(220, 174, '달', { size: 13 }) + line(150, 16, 150, 176, { c: C.line });
};
const d2Moon = () => svg(300, 180, hangPair('bag-hang', 'bag-hang-moon', '235.2 N', '?'));
const d2Kitchen = () => {
  const a = img('flour', 26, 8, 110, 140), b = img('flour', 164, 8, 110, 140), da = a.at('dial'), db = b.at('dial');
  return svg(300, 180, a.g + b.g + plate(da[0], da[1], '3 kg', 36) + plate(db[0], db[1], '?', 36) + L(81, 168, '지구', { size: 13 }) + L(219, 168, '달', { size: 13 }) + line(150, 16, 150, 172, { c: C.line }));
};

// ── 03 마찰력과 부력
const n3Slide = () => {
  const p = img('q-crate', 60, 6, 160, 92), t = p.at('top');
  return svg(300, 100, p.g + motion(t[0] + 52, 32, t[0] + 112, 32) + L(t[0] + 82, 23, '운동 방향'));
};
const pullStill = (dir, label) => {
  const p = img('q-crate', 70, 4, 160, 82), a = p.at(dir > 0 ? 'right' : 'left'), len = 62;
  return p.g + force(a[0], a[1], dir * len, 0) + L(a[0] + dir * 34, a[1] - 9, label) + (dir > 0 ? LE(70, 34, '정지') : LS(236, 34, '정지'));
};
const n3Still = () => svg(300, 100, pullStill(1, '6 N'));
const n3Slope = () => { const p = img('incline', 30, 4, 240, 152); return svg(300, 160, p.g + L(236, 40, '정지해 있다', { size: 13 })); };
const n3Blocks = () => {
  let o = '';
  [['drag-q-flat', '(가)', 0, 4], ['drag-q-stand', '(나)', 150, 4], ['drag-q-two', '(다)', 66, 66]].forEach(([n, k, x, y]) => {
    const p = img(n, x + 14, y + 6, 136, 56); o += p.g + LS(x + 2, y + 22, k);
    if (p.has('face')) { const f = p.at('face'); o += plate(f[0], f[1], '?', 24); }
  });
  return svg(300, 130, o);
};
const n3Depth = () => {
  let o = '';
  [['buoy-q-half', '(가)'], ['buoy-q-full', '(나)'], ['buoy-q-deep', '(다)']].forEach(([n, k], i) => {
    const p = img(n, 14 + i * 100, 2, 80, 138), f = p.at('face'); o += p.g + plate(f[0], f[1], '?', 20) + L(54 + i * 100, 156, k, { size: 13 });
  });
  return svg(300, 160, o);
};
const n3Three = () => {
  const p = img('three-float', 6, 4, 288, 152); let o = p.g;
  for (const [k, dx, dy] of [['A', 30, 22], ['B', 26, -8], ['C', 30, -8]]) { const a = p.at(k); o += L(a[0] + dx, a[1] + dy, k, { size: 14 }); }
  return svg(300, 160, o);
};
const n3Boat = () => {
  const p = img('ship-empty', 2, 2, 214, 126), c = img('crates', 222, 36, 72, 56), h = p.at('hull');
  return svg(300, 130, p.g + c.g + L(258, 108, '실을 짐') + L(258, 124, '2000 N') + plate(p.at('mark')[0] - 46, 22, '빈 배 6000 N', 90));
};
const d3Floors = () => {
  let o = '';
  [['floor-wood', '(가)', '나무 바닥'], ['floor-ice', '(나)', '얼음판'], ['floor-load', '(다)', '나무 바닥, 짐을 더 실음']].forEach(([n, k, t], i) => {
    const y = i * 57 + 5, p = img(n, 70, y + 2, 180, 54), h = p.at('hook');
    o += p.g + LS(2, y + 20, k, { size: 13 }) + LS(2, y + 37, i === 2 ? '짐을 실음' : t, { size: 11.5 }) + (i === 2 ? LS(2, y + 51, '나무 바닥', { size: 11.5 }) : '') + force(h[0], h[1] - 9, 36, 0) + L(h[0] + 18, h[1] - 15, '2 N') + LS(254, y + 34, '정지');
  });
  return svg(300, 176, o);
};
const d3Graph = () => {
  const g = graph({ w: 300, h: 220, xm: 8, ym: 7, xs: 1, ys: 1, xname: '아랫면의 깊이(cm)', yname: '저울 눈금(N)' });
  return svg(300, 220, g.g + path([[g.X(0), g.Y(6)], [g.X(5), g.Y(4)], [g.X(8), g.Y(4)]], { c: G }) + dot(g.X(0), g.Y(6), 3) + dot(g.X(5), g.Y(4), 3));
};
const d3Ice = () => {
  const a = img('sanding', 2, 6, 146, 118), b = img('sweeping', 152, 6, 146, 118);
  return svg(300, 160, a.g + b.g + L(75, 136, '(가)', { size: 13 }) + L(75, 153, '빙판길에 모래 뿌리기') + L(225, 136, '(나)', { size: 13 }) + L(225, 153, '컬링에서 얼음 문지르기'));
};
const d3Balls = () => {
  const p = img('balls-under', 30, 2, 240, 156); let o = p.g;
  for (const [k, v] of [['A', '2 N'], ['B', '6 N'], ['C', '9 N']]) { const a = p.at(k); o += L(a[0], 174, `${k} ${v}`, { size: 13 }) + line(a[0], a[1] + 16, a[0], 162, { w: 0.8 }); }
  return svg(300, 180, o);
};
const d3Foil = () => {
  const p = img('foil', 30, 4, 240, 126), a = p.at('ball'), b = p.at('boat');
  return svg(300, 160, p.g + L(a[0], 150, '뭉친 포일') + L(b[0], 150, '포일 배') + line(a[0], a[1] + 10, a[0], 137, { w: 0.8 }) + line(b[0], b[1] + 18, b[0], 137, { w: 0.8 }));
};

// ── 04 힘과 운동
const ball = (x, y, r = 8) => { const c = SHOTS.ball.at.center; const k = r * 2 / 1.55, w = SHOTS.ball.w * k, h = SHOTS.ball.h * k; return `<image href="https://docssam1.github.io/science-lab-assets/textbook/m12-u01/ball.webp" x="${r1(x - c[0] * w)}" y="${r1(y - c[1] * h)}" width="${r1(w)}" height="${r1(h)}"/>`; };
const n4Strobe = () => {
  let o = line(150, 6, 150, 164, { c: C.line }) + line(6, 85, 294, 85, { c: C.line });
  const row = (xs, x0, y0, k) => LS(x0 + 4, y0 + 16, k, { size: 13 }) + xs.map(x => ball(x0 + x, y0 + 45, 7)).join('') + motion(x0 + 50, y0 + 68, x0 + 102, y0 + 68);
  o += row([14, 45, 76, 107, 138], 0, 0, '(가)') + row([13, 28, 51, 84, 132], 150, 0, '(나)') + row([14, 62, 95, 118, 133], 0, 85, '(다)');
  o += LS(154, 101, '(라)', { size: 13 });
  for (let i = 0; i < 5; i++) { const a = Math.PI * (1 - (i * 0.2 + 0.1)); o += ball(222 + 54 * Math.cos(a), 160 - 58 * Math.sin(a), 7); }
  o += `<path d="M200 156Q222 128 244 156" fill="none" stroke="${C.ink}" stroke-width="1.3"/>` + tri(245, 157, 0.55, 0.83, 7, 3.2, C.ink);
  return svg(300, 170, o);
};
const n4Cart = () => {
  const p = img('q-cart', 100, 14, 150, 104), l = p.at('left');
  return svg(300, 120, p.g + motion(146, 12, 214, 12) + LS(220, 16, '운동 방향') + force(l[0], l[1], -60, 0) + L(l[0] - 34, l[1] - 9, '10 N'));
};
const n4Three = () => {
  const a = img('apple', 26, 30, 46, 46), b = img('ferris', 104, 2, 92, 96), c = img('kick', 204, 12, 94, 84);
  let o = a.g + b.g + c.g + L(49, 114, '(가)', { size: 13 }) + L(150, 114, '(나)', { size: 13 }) + L(250, 114, '(다)', { size: 13 });
  o += motion(84, 34, 84, 82) + `<path d="M255 52Q272 8 296 40" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-dasharray="3 3"/>`;
  return svg(300, 120, o);
};
const n4Pendulum = () => {
  const p = img('pendulum', 30, 2, 180, 168), a = p.at('left'), m = p.at('mid'), c = p.at('right'), pv = p.at('pivot');
  const R = Math.hypot(a[0] - pv[0], a[1] - pv[1]);
  let o = p.g + `<path d="M${a[0]} ${a[1]}A${r1(R)} ${r1(R)} 0 0 0 ${c[0]} ${c[1]}" fill="none" stroke="${C.ink}" stroke-width="1" stroke-dasharray="4 3"/>`;
  return svg(240, 180, o + LE(a[0] - 16, a[1] + 4, 'A', { size: 14 }) + L(m[0], m[1] + 28, 'B', { size: 14 }) + LS(c[0] + 16, c[1] + 4, 'C', { size: 14 }));
};
const n4Lamp = () => { const p = img('lamp', 30, 2, 110, 176), s = p.at('shade'); return svg(200, 180, p.g + lead(s[0] + 14, s[1], 148, s[1] - 8) + LS(152, s[1] - 6, '15 N', { size: 13 })); };
const n4Books = () => {
  const p = img('books', 20, 4, 176, 134), a = p.at('Ar'), b = p.at('Br');
  return svg(260, 140, p.g + lead(b[0], b[1], 196, b[1] - 8) + LS(200, b[1] - 4, '책 B 4 N') + lead(a[0], a[1], 196, a[1] + 8) + LS(200, a[1] + 12, '책 A 6 N'));
};
const n4Balloon = () => {
  const p = img('balloon-bag', 4, 2, 136, 190), e = p.at('envelope'), g = p.at('bag');
  return svg(220, 230, p.g + lead(g[0], g[1], 140, g[1] - 14) + LS(120, g[1] - 36, '모래주머니 200 N') + LS(132, 70, '전체 무게') + LS(132, 86, '5000 N') + LS(132, 110, '부력') + LS(132, 126, '5000 N'));
};
const d4Two = () => {
  const p = img('two-weights', 56, 2, 110, 214), a = p.at('A'), b = p.at('B');
  return svg(220, 220, p.g + LS(a[0] + 40, a[1] + 4, 'A 10 N', { size: 13 }) + LS(b[0] + 36, b[1] + 4, 'B 5 N', { size: 13 }) + LE(a[0] - 16, p.at('up')[1], '실') + LE(a[0] - 16, p.at('low')[1] + 4, '실'));
};
const d4Throw = () => {
  const Y = x => 180 - 4 * 140 * ((x - 30) / 240) * (1 - (x - 30) / 240);
  let pts = []; for (let x = 30; x <= 270; x += 6) pts.push([x, Y(x)]);
  let o = rect(10, 184, 280, 8, '#cdbb92') + path(pts, { w: 1.2, dash: '5 4' });
  for (const [k, x, dx, dy] of [['A', 78, -18, -6], ['B', 150, 0, -16], ['C', 228, 18, -6]]) o += ball(x, Y(x), 11) + L(x + dx, Y(x) + dy, k, { size: 14 });
  return svg(300, 200, o);
};
const d4Desk = () => {
  const p = img('desk-book', 0, 30, 124, 120);
  const bk = (x, y) => rect(x - 30, y - 9, 60, 18, '#2f7a56', `rx="2" stroke="${C.ink}" stroke-width="1"`);
  const desk = (x, y) => rect(x - 36, y, 72, 8, '#d9a766', `stroke="${C.ink}" stroke-width="1"`) + rect(x - 30, y + 8, 5, 18, '#b98b52') + rect(x + 25, y + 8, 5, 18, '#b98b52');
  let o = p.g + line(128, 8, 128, 172, { c: C.line });
  o += bk(164, 24) + force(164, 24, 0, 32) + LS(206, 22, '(가) 지구가') + LS(206, 38, '책을 당김');
  o += bk(164, 92) + desk(164, 101) + force(164, 101, 0, -32) + LS(206, 90, '(나) 책상이') + LS(206, 106, '책을 떠받침');
  o += `<rect x="134" y="134" width="60" height="18" rx="2" fill="none" stroke="${C.soft}" stroke-dasharray="3 3"/>` + desk(164, 152) + force(164, 152, 0, 32);
  o += LS(206, 150, '(다) 책이') + LS(206, 166, '책상을 누름');
  return svg(300, 188, o);
};
const d4Coaster = () => {
  const car = (x, y, a) => { const s = SHOTS.car, w = s.w * 20, h = s.h * 20; return `<g transform="translate(${x} ${y}) rotate(${a})"><image href="https://docssam1.github.io/science-lab-assets/textbook/m12-u01/car.webp" x="${-w / 2}" y="${-h}" width="${w}" height="${h}"/></g>`; };
  let o = `<path d="M8 40L96 150Q108 164 126 164H176Q194 164 206 150L292 60" fill="none" stroke="#8a7a5a" stroke-width="5" stroke-linecap="round"/>`;
  o += car(46, 86, 51.3) + car(250, 103, -46.3) + motion(78, 80, 108, 118) + motion(202, 108, 232, 76);
  o += L(38, 128, 'P', { size: 14 }) + L(266, 130, 'R', { size: 14 });
  o += `<circle cx="150" cy="60" r="38" fill="none" stroke="#8a7a5a" stroke-width="5"/>` + rect(140, 14, 24, 15, '#cf4436', `rx="4" stroke="${C.ink}" stroke-width="1"`) + motion(176, 22, 196, 46) + L(150, 65, 'Q', { size: 14 }) + L(150, 118, '(위에서 본 모습)', { size: 11.5, w: 600 });
  return svg(300, 200, o);
};
const d4Park = () => {
  const a = img('slide', 2, 6, 150, 76), b = img('swing-ride', 160, 2, 130, 84), c = img('swing', 96, 92, 104, 72);
  return svg(300, 180, a.g + b.g + c.g + L(70, 95, '곧은 미끄럼틀') + L(250, 101, '회전 그네') + L(148, 177, '그네'));
};
const d4Scale = () => {
  const p = img('box-scale', 66, 2, 150, 176), d = p.at('dial'), b = p.at('box'), s = p.at('top');
  return svg(300, 180, p.g + plate(d[0], d[1], '?', 24) + plate(b[0], b[1], '20 N', 36) + force(s[0], s[1], 0, -40) + LE(s[0] - 8, s[1] - 26, '8 N'));
};

// ── 고등·읽기
const stepSeesaw = () => {
  const p = img('seesaw43', 70, 2, 340, 94), a = p.at('As'), b = p.at('Bs'), v = p.at('pivot');
  let o = p.g + dimH(98, a[0], v[0]) + dimH(98, v[0], b[0]) + L((a[0] + v[0]) / 2, 110, '2 m') + L((b[0] + v[0]) / 2, 110, '1.5 m');
  return svg(480, 112, o + LE(a[0] - 34, 46, '300 N', { size: 13 }) + LS(b[0] + 36, 46, '400 N', { size: 13 }));
};
const stepBar = () => {
  const cx = 130; let o = `<path d="M${cx} 30l-10 18h20z" fill="${G}"/>` + rect(20, 23, 220, 7, '#e3b983', `stroke="${C.ink}" stroke-width="1"`) + dot(cx, 26.5, 2.4);
  o += line(40, 30, 40, 44, { w: 1 }) + rect(30, 44, 20, 16, '#caa14a', `stroke="${C.ink}" stroke-width="1"`) + L(40, 73, '4 N') + dimH(12, 40, cx) + L(85, 9, '30 cm');
  o += dimH(12, cx, 208) + L(169, 9, '? cm') + rect(264, 34, 26, 22, '#caa14a', `stroke="${C.ink}" stroke-width="1"`) + L(277, 69, '6 N') + motion(262, 40, 230, 34);
  return svg(300, 85, o);
};
const steamMark = () => {
  let o = rect(0, 0, 480, 210, '#eaf5fb') + `<path d="M24 14H456L436 196H62Z" fill="#2b3a52"/>` + `<path d="M36 112H445L436 196H62Z" fill="#a8362c"/>`;
  o += `<g stroke="#fff" stroke-width="4" fill="none"><circle cx="170" cy="100" r="34"/><path d="M118 100H222"/><path d="M300 62V148"/><path d="M300 68H340M300 100H340M300 132H340"/></g>`;
  o += [['F', 68], ['S', 100], ['W', 132]].map(([t, y]) => L(352, y + 6, t, { size: 18, w: 800, fill: '#fff' })).join('');
  o += L(372, 74, '민물', { size: 13, fill: '#fff', anchor: 'start' }) + L(372, 106, '여름 바다', { size: 13, fill: '#fff', anchor: 'start' }) + L(372, 138, '겨울 바다', { size: 13, fill: '#fff', anchor: 'start' });
  o += `<path d="M0 172q20-7 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V210H0Z" fill="#7fbfe0" opacity=".82"/>`;
  o += L(170, 62, '만재 흘수선 표시', { size: 13, fill: '#fff' }) + LS(8, 164, '수면', { size: 13 });
  return svg(480, 210, o);
};

// ── 평가·도전
const n1Kick = () => svg(300, 130, img('foot-ball', 40, 2, 220, 126).g);
const n2Apple = () => svg(300, 150, img('apple', 40, 2, 220, 146).g);
const n2Pull = () => svg(300, 80, img('hs-pull', 30, 4, 240, 72).g);
const exThrow = () => svg(300, 150, img('throw', 30, 2, 240, 146).g);
const n3Float = () => svg(300, 120, img('float-tube', 30, 2, 240, 116).g);
const n1Hang = () => svg(300, 140, img('hang-ball', 60, 2, 180, 136).g);
const boxPull = (left, right) => {
  const p = img('q-crate', 70, 4, 160, 82), a = p.at('right'), l = p.at('left'), k = 4.5;
  return svg(300, 90, p.g + force(a[0], a[1], right * k, 0) + LS(a[0] + 6, a[1] - 9, right + ' N') + force(l[0], l[1], -left * k, 0) + LE(l[0] - 6, l[1] - 9, left + ' N'));
};
const n1Box = () => boxPull(8, 14);
const n2Throw = () => {
  let o = line(10, 134, 290, 134, { w: 1.4 }) + `<path d="M36 126Q150 -54 264 126" stroke="${C.ink}" stroke-width="1" fill="none" stroke-dasharray="4 4"/>`;
  o += ball(79, 69, 9) + ball(150, 36, 9) + ball(221, 69, 9) + L(62, 62, 'A', { size: 14 }) + L(150, 19, 'B', { size: 14 }) + L(238, 62, 'C', { size: 14 });
  return svg(300, 140, o);
};
const exBox = () => boxPull(13, 5);
const exBuoy = () => {
  const a = img('buoy-out', 70, 2, 60, 140), b = img('buoy-full', 170, 2, 60, 140), fa = a.at('face'), fb = b.at('face');
  return svg(300, 160, a.g + b.g + plate(fa[0], fa[1], '7.2 N', 36) + plate(fb[0], fb[1], '5.4 N', 36) + L(100, 156, '공기 중') + L(200, 156, '물속'));
};
const exTug = () => svg(300, 66, img('q-tug', 0, 4, 300, 58).g);
const exArrows = () => {
  const s = 20; let o = grid(0, 4, 15, 7, s);
  const A = (i, j, dx, dy, t, tx, ty) => force(i * s, 4 + j * s, dx * s, dy * s) + L(tx * s, 4 + ty * s, t, { size: 12.5 });
  o += A(1, 2, 2.5, 0, '(가)', 2.2, 1.4) + A(8, 2, -2, 0, '(나)', 7, 1.4) + A(13, 2, -2.5, 0, '(다)', 11.8, 1.4) + A(2, 6, 0, -2.5, '(라)', 3.2, 5) + A(10, 5, -5, 0, '(마)', 7.5, 4.4);
  o += compass(268, 101) + rect(82, 127, 96, 16, '#fff') + LS(86, 140, '1 cm = 10 N', { size: 12 });
  return svg(300, 150, o);
};
const exRing = () => {
  const p = img('pull-two', 0, 6, 300, 70), a = p.at('faceL'), b = p.at('faceR');
  return svg(300, 90, p.g + plate(a[0], a[1] + 1, '6.5 N', 40) + plate(b[0], b[1] + 1, '?', 40) + L(150, 86, '고리는 정지해 있다', { size: 11.5 }));
};
const exBow = () => {
  const p = img('bow', 40, 4, 210, 184), n = p.at('nock');
  return svg(260, 192, p.g + motion(n[0] - 36, n[1] + 2, n[0] - 80, n[1] + 2) + L(n[0] - 58, n[1] - 8, '당긴 방향'));
};
const exGraph = () => {
  const g = graph({ w: 260, h: 190, xm: 8, ym: 24, xs: 1, ys: 2, yl: 4, xl: 1, xname: '추의 무게(N)', yname: '용수철 전체 길이(cm)', b: 34, t: 26 });
  let minor = ''; for (let v = 1; v < 24; v += 2) minor += line(g.X(0), g.Y(v), g.X(8), g.Y(v), { c: '#ebe4d3', w: 0.7 });
  return svg(260, 190, minor + g.g + path([[g.X(0), g.Y(8)], [g.X(8), g.Y(20)]], { c: G }) + dot(g.X(0), g.Y(8), 3) + dot(g.X(6), g.Y(17), 3));
};
const exStill = () => svg(300, 90, pullStill(-1, '9 N'));
const exMoon = () => {
  const k = 17.5, a = put('sp-long', 96, 130, k), b = put('sp-short', 226, 130, k);
  let o = a.g + b.g;
  for (const [p, t] of [[a, '12 cm'], [b, '2 cm']]) {
    const top = p.at('top'), end = p.at('end'), nat = top[1] + (end[1] - top[1]) * (p === a ? 1.2 / 3.6 : 1.2 / 1.6), x = top[0] + 17;
    o += line(top[0] - 14, nat, x + 4, nat, { dash: '3 3', w: 1 }) + line(top[0], end[1], x + 4, end[1], { dash: '3 3', w: 1 }) + dimV(x, nat, end[1]) + LS(x + 6, (nat + end[1]) / 2 + 4, t);
  }
  return svg(300, 150, o + L(70, 148, '지구', { size: 13 }) + L(204, 148, '달', { size: 13 }));
};
const exEggs = () => {
  const p = img('eggs', 6, 4, 288, 120); let o = p.g;
  [['a', '(가)', '물'], ['b', '(나)', '소금물'], ['c', '(다)', '더 진한 소금물']].forEach(([k, n, t]) => { const a = p.at(k + 'Base'); o += L(a[0], 138, n, { size: 13 }) + L(a[0], 154, t); });
  return svg(300, 160, o);
};
const exHang = () => {
  const p = img('hang-hand', 34, 2, 130, 206), w = p.at('weight'), h = p.at('hand'), s = p.at('str');
  return svg(220, 210, p.g + LS(w[0] + 6, w[1] + 4, '8 N', { size: 13 }) + force(h[0] + 22, h[1] - 34, 0, 30) + LS(h[0] + 28, h[1] - 16, '손 3 N', { size: 13 }));
};
const exStone = () => {
  const p = img('stone-bottom', 4, 4, 210, 142), s = p.at('stone');
  return svg(300, 150, p.g + lead(s[0] + 20, s[1], 222, s[1] - 28) + LS(226, s[1] - 26, '무게 20 N') + LS(226, s[1] - 9, '부력 8 N'));
};
const x1Beaker = () => {
  const a = img('e-beaker', 2, 36, 112, 106), b = img('buoy-out', 126, 2, 74, 150), c = img('buoy-full', 214, 2, 74, 150);
  const l = a.at('lcd'), f = b.at('face'), g = c.at('face');
  return svg(300, 180, a.g + b.g + c.g + plate(l[0], l[1], '8.0 N', 40) + plate(f[0], f[1], '4.5 N', 36) + plate(g[0], g[1], '2.9 N', 36) + L(58, 156, '추를 넣기 전') + L(58, 171, '전자저울') + L(163, 168, '공기 중') + L(251, 168, '물속'));
};
const x2Series = () => {
  const p = img('series', 40, 2, 120, 256), a = p.at('sA'), b = p.at('sB'), u = p.at('wA'), v = p.at('wB');
  return svg(200, 260, p.g + LS(a[0] + 8, a[1] - 4, '용수철 A') + LS(a[0] + 8, a[1] + 12, '1 N에 2 cm', { size: 11.5 }) + LS(u[0] + 8, u[1] + 4, '추 2 N') + LS(b[0] + 8, b[1] - 4, '용수철 B') + LS(b[0] + 8, b[1] + 12, '1 N에 3 cm', { size: 11.5 }) + LS(v[0] + 8, v[1] + 4, '추 4 N'));
};
const x4Balloon = () => {
  const p = img('helium', 56, 2, 110, 196), d = p.at('dial'), w = p.at('weight'), b = p.at('balloon');
  return svg(260, 200, p.g + plate(d[0], d[1], '?', 22) + lead(b[0] + 16, b[1], 166, b[1] - 10) + LS(170, b[1] - 16, '헬륨 풍선') + LS(170, b[1], '무게 0.2 N') + LS(170, b[1] + 16, '부력 1.2 N') + LE(w[0] - 26, w[1] + 4, '추 5.0 N') + LE(w[0] - 10, p.at('str')[1], '실'));
};

export const FIGQ = {
  i1Card, i2Spring, i3Water, i4Toys, t1Grid, t1Cart, t2Graph, t3Stone, t4Bag,
  n1Kick, n2Apple, n3Float, n2Pull, exThrow, n1Hang, n1Box, n2Throw, exBox, exBuoy, exTug,
  n1Scenes, n1Grid, n1Cards, n1Push, n1Tug, n1Point, n1Three, d1Cart, d1Vectors, d1Pulley, d1Graph, d1Students, d1Ring,
  n2Globe, n2Scale, n2Spring, n2Graph, d2Pulls, d2Press, d2Graph, d2Moon, d2Kitchen,
  n3Slide, n3Still, n3Slope, n3Blocks, n3Depth, n3Three, n3Boat, d3Floors, d3Graph, d3Ice, d3Balls, d3Foil,
  n4Strobe, n4Cart, n4Three, n4Pendulum, n4Lamp, n4Books, n4Balloon, d4Two, d4Throw, d4Desk, d4Coaster, d4Park, d4Scale,
  stepSeesaw, stepBar, steamMark,
  exArrows, exRing, exBow, exGraph, exStill, exMoon, exEggs, exHang, exStone, x1Beaker, x2Series, x4Balloon,
};
