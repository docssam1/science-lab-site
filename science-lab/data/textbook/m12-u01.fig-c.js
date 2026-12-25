// 개념 쪽 그림(l1…~l4…, map). 사물은 3D 그림 위에 화살표와 이름표를 얹는다. 힘 화살표의 길이는 힘의 크기에 비례한다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './m12-u01.shots.js';

const put = shots('m12-u01', SHOTS);
const fit = (name, x, y, w, h) => put.fit(name, x, y, w, h);
const RED = '#d23b31', GRN = '#1f7a52', INK = C.ink;
const r1 = v => +v.toFixed(1);

// 글자(그림 위에서도 읽히게 흰 테두리)
const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 11.5, w: 700, ...o })}</g>`;
// 화살표: 끝점이 화살촉의 끝이라 길이가 정확하다.
const A = (x1, y1, x2, y2, color = RED, width = 2.8) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), h = Math.min(9, L * 0.55), bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), s = h * 0.55;
  return `<path d="M${r1(x1)} ${r1(y1)}L${r1(bx + Math.cos(a))} ${r1(by + Math.sin(a))}" stroke="${color}" stroke-width="${width}" fill="none"/><path d="M${r1(x2)} ${r1(y2)}L${r1(bx - s * Math.sin(a))} ${r1(by + s * Math.cos(a))}L${r1(bx + s * Math.sin(a))} ${r1(by - s * Math.cos(a))}z" fill="${color}" stroke="#fff" stroke-width=".6"/>`;
};
const dot = ([x, y], color = RED) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="2.8" fill="${color}" stroke="#fff" stroke-width=".8"/>`;
const F = ([x, y], dx, dy, color = RED, width = 2.8) => A(x, y, x + dx, y + dy, color, width) + dot([x, y], color);
// 운동 방향: 가는 검은 화살표
const M = (x1, y1, x2, y2) => A(x1, y1, x2, y2, INK, 1.5);
const lead = (x1, y1, x2, y2) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${C.soft}" stroke-width=".9" fill="none"/>`;
const sep = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" stroke="${C.line}" stroke-width="1" stroke-dasharray="3 3"/>`;
const card = (x, y, w, h, fill = C.tint) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}"/>`;

// ── 01
const l1Effect = () => {
  const a = fit('clay', 8, 2, 140, 88), b = fit('cart', 164, 14, 150, 70), c = fit('racket', 336, 2, 90, 90);
  const p = a.at('touch'), q = b.at('point'), s = c.at('hit');
  return svg(480, 112, a.g + b.g + c.g + sep(160, 6, 106) + sep(322, 6, 106)
    + F([p[0], p[1] - 2], 0, 30) + F(q, 36, 0) + F(s, 36, 0)
    + T(80, 106, '모양이 변한다') + T(240, 106, '운동 상태가 변한다') + T(401, 106, '둘 다 변한다'));
};
const l1Contact = () => {
  const a = fit('push1', 4, 20, 110, 76), b = fit('sled', 120, 36, 116, 56), e = fit('earth', 262, 50, 56, 46), ap = fit('apple', 278, 18, 24, 22), m = fit('magnet', 346, 36, 128, 56);
  const h = b.at('point'), k = b.at('hand'), n = m.at('nail'), c = ap.at('center'), ec = e.at('center');
  const d = Math.hypot(k[0] - h[0], k[1] - h[1]);
  return svg(480, 118, card(2, 2, 236, 16, '#efe7d4') + card(242, 2, 236, 16, '#e3eee6')
    + txt(120, 14, '닿아서 작용하는 힘', { size: 11.5, w: 800 }) + txt(360, 14, '떨어져서 작용하는 힘', { size: 11.5, w: 800 })
    + a.g + b.g + e.g + ap.g + m.g + sep(240, 22, 112)
    + F(a.at('point'), 30, 0) + F(h, (k[0] - h[0]) / d * 30, (k[1] - h[1]) / d * 30)
    + F(c, (ec[0] - c[0]) * 0.6, (ec[1] - c[1]) * 0.6) + F(n, -30, 0)
    + T(60, 112, '밀기') + T(178, 112, '줄로 끌기') + T(290, 112, '지구가 사과를') + T(410, 112, '자석이 못을'));
};
const l1Arrow = () => {
  const a = fit('push1', 96, 2, 190, 118), p = a.at('point'), x2 = p[0] + 100;
  return svg(480, 122, a.g + F(p, 100, 0, RED, 3.4)
    + lead(p[0], p[1] - 3, 100, 24) + T(96, 22, '작용점(시작점)', { anchor: 'end' })
    + lead(x2 + 2, p[1], 318, 30) + T(322, 30, '힘의 방향(화살촉)', { anchor: 'start' })
    + `<path d="M${p[0]} ${p[1] + 12}v8M${x2} ${p[1] + 12}v8M${p[0]} ${p[1] + 16}H${x2}" stroke="${INK}" stroke-width="1" fill="none"/>`
    + lead((p[0] + x2) / 2, p[1] + 17, 318, 100) + T(322, 104, '힘의 크기(화살표의 길이)', { anchor: 'start' }));
};
const l1Scale = () => {
  const u = 48, x = 170;
  let g = '';
  for (let i = 0; i <= 3; i++) g += `<path d="M${x + i * u} 26V100" stroke="${C.line}" stroke-width="1" stroke-dasharray="3 3"/>` + txt(x + i * u, 20, i + (i === 3 ? ' cm' : ''), { size: 11.5, w: 600, fill: C.soft });
  return svg(480, 104, card(10, 30, 120, 52) + txt(70, 50, '기준', { size: 11.5, fill: C.soft }) + txt(70, 70, '1 cm = 2 N', { size: 14, w: 800 })
    + g + [1, 2, 3].map(i => F([x, 14 + i * 26], i * u, 0, RED, 3) + T(x + 3 * u + 14, 18 + i * 26, `${i} cm → ${i * 2} N`, { anchor: 'start' })).join(''));
};
const sumRows = (rows, x0, u) => rows.map(([y, from, n, label, width]) => F([x0 + from * u, y], n * u, 0, RED, width) + T(x0 + (from + n) * u + (n > 0 ? 7 : -7), y + 4, label, { anchor: n > 0 ? 'start' : 'end' })).join('');
const l1Same = () => {
  const a = fit('push2', 4, 4, 150, 88), x = 222, u = 13;
  return svg(480, 98, a.g + txt(208, 24, '힘 1', { size: 11.5, anchor: 'end', fill: C.soft }) + txt(208, 50, '힘 2', { size: 11.5, anchor: 'end', fill: C.soft }) + txt(208, 84, '합력', { size: 11.5, w: 800, anchor: 'end' })
    + `<path d="M170 64H470" stroke="${C.line}" stroke-width="1"/><path d="M${x + 7 * u} 56V90" stroke="${C.soft}" stroke-width=".9" stroke-dasharray="3 2"/>`
    + sumRows([[20, 0, 7, '7 N', 2.8], [46, 0, 4, '4 N', 2.8], [80, 0, 11, '11 N', 4.6]], x, u));
};
const l1Oppo = () => {
  const a = fit('tug2', 4, 10, 176, 76), x = 294, u = 13;
  return svg(480, 98, a.g + txt(206, 24, '힘 1', { size: 11.5, anchor: 'end', fill: C.soft }) + txt(206, 50, '힘 2', { size: 11.5, anchor: 'end', fill: C.soft }) + txt(206, 84, '합력', { size: 11.5, w: 800, anchor: 'end' })
    + `<path d="M186 64H470" stroke="${C.line}" stroke-width="1"/><path d="M${x} 10V90" stroke="${C.soft}" stroke-width=".9" stroke-dasharray="3 2"/>`
    + sumRows([[20, 0, 7, '7 N', 2.8], [46, 0, -4, '4 N', 2.8], [80, 0, 3, '3 N', 4.6]], x, u));
};
const l1Balance = () => {
  const a = fit('pull-two', 40, 4, 400, 92), p = a.at('ring'), L = 4 * 17;
  return svg(480, 112, a.g + F(p, -L, 0, RED, 3.4) + F(p, L, 0, RED, 3.4)
    + T(p[0] - L / 2 - 6, p[1] - 9, '4 N') + T(p[0] + L / 2 + 6, p[1] - 9, '4 N') + T(240, 108, '크기가 같고 방향이 반대 → 합력 0'));
};
const l1NotBalance = () => {
  const box = x => fit('crate', x, 22, 66, 46);
  const a = box(47), b = box(188), c = box(367), u = 9;
  const al = a.at('left'), ar = a.at('right'), bl = b.at('left'), br = b.at('right'), cl = c.at('left'), cr = c.at('right');
  return svg(480, 98, a.g + b.g + c.g + sep(160, 6, 94) + sep(320, 6, 94)
    + F(al, -3 * u, 0) + F(ar, 5 * u, 0) + T(al[0] - 18, al[1] - 8, '3 N') + T(ar[0] + 28, ar[1] - 8, '5 N')
    + F(bl, 4 * u, 0) + F(br, 4 * u, 0) + T(bl[0] + 16, bl[1] - 22, '4 N') + T(br[0] + 22, br[1] - 8, '4 N')
    + F([cl[0], cl[1] - 12], -4 * u, 0) + F([cr[0], cr[1] + 12], 4 * u, 0) + T(cl[0] - 22, cl[1] - 18, '4 N') + T(cr[0] + 22, cr[1] + 28, '4 N')
    + T(80, 92, '(가) 크기가 다르다') + T(240, 92, '(나) 방향이 같다') + T(400, 92, '(다) 두 직선이 어긋난다'));
};

// ── 02
const l2Globe = () => {
  const g = fit('globe-people', 56, 4, 208, 208), c = g.at('center');
  const one = k => { const p = g.at(k), d = Math.hypot(c[0] - p[0], c[1] - p[1]); return `<path d="M${r1(p[0])} ${r1(p[1])}L${r1(c[0])} ${r1(c[1])}" stroke="#fff" stroke-width="1" stroke-dasharray="3 3"/>` + F(p, (c[0] - p[0]) / d * 36, (c[1] - p[1]) / d * 36, RED, 3); };
  return svg(320, 218, g.g + ['ballA', 'ballB', 'ballC', 'ballD'].map(one).join('') + dot(c, INK) + `<path d="M${r1(c[0])} ${r1(c[1])}L${r1(c[0] + 76)} ${r1(c[1] + 70)}" stroke="${INK}" stroke-width=".9"/>` + T(c[0] + 80, c[1] + 78, '지구 중심', { size: 12, anchor: 'start' }));
};
const l2Fall = () => {
  const a = fit('rain', 36, 2, 90, 88), b = fit('dam', 176, 6, 130, 84), c = fit('plumb', 340, 2, 90, 90);
  const w = b.at('water'), p = c.at('bob'), t = a.at('top'), lo = a.at('low');
  return svg(480, 112, a.g + b.g + c.g + sep(160, 6, 106) + sep(322, 6, 106)
    + F([t[0], (t[1] + lo[1]) / 2 - 8], 0, 28) + F([w[0] + 1, w[1]], 0, 28) + F([p[0], p[1]], 0, 28)
    + T(80, 107, '내리는 비') + T(240, 107, '떨어지는 물') + T(401, 107, '다림추'));
};
const l2Balance = () => {
  const a = fit('balance', 40, 24, 170, 78), b = fit('balance', 270, 24, 170, 78);
  return svg(480, 122, card(2, 2, 234, 118, '#e2f0f6') + card(244, 2, 234, 118, '#d9dbe4') + a.g + b.g
    + txt(119, 18, '지구', { size: 12.5, w: 800 }) + txt(361, 18, '달', { size: 12.5, w: 800 })
    + T(119, 115, '사과와 분동이 수평') + T(361, 115, '같은 분동으로 수평'));
};
const l2Moon = () => {
  const a = fit('earth-scale', 14, 2, 134, 120), b = fit('moon-scale', 254, 2, 134, 120);
  const p = a.at('center'), q = b.at('center');
  return svg(480, 136, a.g + b.g + F(p, 0, 48, RED, 3.4) + F(q, 0, 8, RED, 3.4)
    + T(152, 46, '지구', { anchor: 'start', size: 12.5, w: 800 }) + T(152, 66, '질량 30 kg', { anchor: 'start' }) + T(152, 86, '무게 294 N', { anchor: 'start', fill: RED })
    + T(392, 46, '달', { anchor: 'start', size: 12.5, w: 800 }) + T(392, 66, '질량 30 kg', { anchor: 'start' }) + T(392, 86, '무게 49 N', { anchor: 'start', fill: RED })
    + T(240, 132, '화살표의 길이는 무게에 비례한다', { fill: C.soft }));
};
const l2Spring = () => {
  const a = fit('spring0', 30, 2, 80, 118), b = fit('spring2', 196, 2, 80, 118), c = fit('spring-press', 340, 24, 112, 92);
  const p = b.at('end'), q = c.at('plate');
  return svg(480, 140, a.g + b.g + c.g + sep(146, 6, 130) + sep(322, 6, 130)
    + F([p[0] - 4, p[1]], 0, -30) + F([p[0] + 4, p[1]], 0, 30, GRN) + T(p[0] - 14, p[1] - 14, '탄성력', { anchor: 'end', fill: RED }) + T(p[0] - 16, p[1] + 24, '당기는 힘', { anchor: 'end', fill: GRN })
    + F([q[0] + 4, q[1]], 0, 30, GRN) + F([q[0] - 4, q[1]], 0, -30) + T(q[0] - 12, q[1] - 20, '탄성력', { anchor: 'end', fill: RED }) + T(q[0] + 14, q[1] + 24, '누르는 힘', { anchor: 'start', fill: GRN })
    + T(70, 134, '원래 길이') + T(234, 134, '늘인 용수철') + T(398, 134, '누른 용수철'));
};
const l2Graph = () => {
  const X = v => 44 + v * 52, Y = v => 124 - v * 16;
  let g = '';
  for (let v = 0; v <= 6; v += 2) g += `<path d="M44 ${Y(v)}H${X(3)}" stroke="${C.line}" stroke-width=".8"/>` + txt(36, Y(v) + 4, v, { size: 11.5, anchor: 'end' });
  for (let v = 0; v <= 3; v++) g += `<path d="M${X(v)} ${Y(0)}V${Y(6)}" stroke="${C.line}" stroke-width=".8"/>` + txt(X(v), 140, v, { size: 11.5 });
  return svg(230, 162, g + `<path d="M44 ${Y(6) - 8}V124H${X(3) + 10}" stroke="${INK}" stroke-width="1.4" fill="none"/><path d="M${X(0)} ${Y(0)}L${X(3)} ${Y(6)}" stroke="${GRN}" stroke-width="2.4"/>`
    + [1, 2, 3].map(v => dot([X(v), Y(2 * v)], GRN)).join('') + txt(8, 14, '늘어난 길이(cm)', { size: 11.5, anchor: 'start' }) + txt(X(3) + 10, 157, '추의 무게(N)', { size: 11.5, anchor: 'end' }));
};

// ── 03
const l3Dir = () => {
  const a = fit('crate', 18, 26, 124, 62), b = fit('push1', 176, 6, 130, 84), c = fit('slope', 338, 24, 134, 62);
  const au = a.at('under'), at = a.at('top'), bp = b.at('point'), bu = b.at('under'), ct = c.at('contact'), lo = c.at('low'), hi = c.at('high'), bk = c.at('block');
  const d = Math.hypot(hi[0] - lo[0], hi[1] - lo[1]), ux = (hi[0] - lo[0]) / d, uy = (hi[1] - lo[1]) / d;
  return svg(480, 112, a.g + b.g + c.g + sep(160, 6, 108) + sep(322, 6, 108)
    + M(at[0] - 22, at[1] - 9, at[0] + 30, at[1] - 9) + T(at[0] + 4, at[1] - 15, '운동 방향') + F(au, -34, 0) + T(au[0] - 40, au[1] - 6, '마찰력', { fill: RED })
    + F(bp, 30, 0, GRN) + T(bp[0] + 38, bp[1] - 6, '미는 힘', { anchor: 'start', fill: GRN }) + F(bu, -30, 0) + T(bu[0] + 8, bu[1] - 7, '마찰력', { anchor: 'start', fill: RED })
    + F(ct, ux * 36, uy * 36) + T(ct[0] + 40, ct[1] + 17, '마찰력', { fill: RED }) + M(bk[0] - 6 - ux * 8, bk[1] - 20 - uy * 8, bk[0] - 6 - ux * 46, bk[1] - 20 - uy * 46) + T(bk[0] - 14, bk[1] - 34, '미끄러지려는 방향')
    + T(80, 108, '미끄러지는 상자') + T(240, 108, '밀어도 안 움직임') + T(401, 108, '비탈의 도막'));
};
const l3Pull = () => {
  const draw = (x, n) => {
    const a = fit('drag-wood', x, 14, 232, 50), h = a.at('hook'), c = a.at('contact'), L = n * 11;
    return a.g + F(h, L, 0, GRN) + T(h[0] + L / 2 + 6, 12, `당기는 힘 ${n} N`, { fill: GRN }) + F(c, -L, 0) + T(c[0] - 4, c[1] + 17, `마찰력 ${n} N`, { fill: RED });
  };
  return svg(480, 92, draw(2, 3) + draw(246, 5) + sep(240, 6, 86) + T(150, 89, '정지') + T(394, 89, '정지'));
};
const l3Exp = () => {
  const one = (name, x, y, label) => fit(name, x, y, 154, 42).g + T(x + 77, y + 55, label);
  return svg(480, 128, one('drag-glass', 4, 0, '유리판') + one('drag-wood', 163, 0, '나무판') + one('drag-sand', 322, 0, '사포')
    + `<path d="M6 62H474" stroke="${C.line}" stroke-width="1" stroke-dasharray="3 3"/>` + one('drag-two', 84, 68, '도막 2개') + one('drag-side', 242, 68, '세운 도막'));
};
const l3Use = () => {
  const a = fit('snow-chain', 4, 22, 112, 68), b = fit('boot', 122, 22, 112, 68), c = fit('chain-oil', 246, 22, 108, 68), d = fit('water-slide', 362, 22, 114, 68);
  return svg(480, 110, card(2, 2, 234, 16, '#efe7d4') + card(244, 2, 234, 16, '#e3eee6') + txt(119, 14, '마찰력을 크게', { size: 11.5, w: 800 }) + txt(361, 14, '마찰력을 작게', { size: 11.5, w: 800 })
    + a.g + b.g + c.g + d.g + sep(240, 22, 106) + T(60, 105, '타이어 체인') + T(178, 105, '등산화의 홈') + T(300, 105, '체인의 기름') + T(419, 105, '미끄럼틀의 물'));
};
const l3Buoy = () => {
  const one = (name, x, cap, read, fb) => {
    const a = fit(name, x, 2, 62, 126), w = a.at('wbot'), f = a.at('face');
    return a.g + T(f[0] + 13, f[1] + 4, read + ' N', { anchor: 'start' }) + (fb ? F(w, 0, -fb * 34, RED, 3) + T(w[0] + 22, w[1] - 6, `${fb} N`, { anchor: 'start', fill: RED }) : '') + T(a.at('beaker')[0], 142, cap);
  };
  return svg(480, 148, one('buoy-out', 14, '공기 중', '3.0', 0) + one('buoy-half', 132, '반만 잠김', '2.6', 0.4) + one('buoy-full', 250, '다 잠김', '2.2', 0.8) + one('buoy-deep', 368, '더 깊이', '2.2', 0.8)
    + T(478, 14, '빨간 화살표: 부력', { anchor: 'end', fill: RED }));
};
const l3Float = () => {
  const one = (x, cy, fb, w, cap) => {
    const p = [x + 76, cy], u = 6.4, shade = { 3: ['#f0b35c', '#d98a2b'], 5: ['#7fb48f', '#3f8258'], 7: ['#9aa3ad', '#5d6873'] }[w], id = `bl${w}`;
    const ball = `<radialGradient id="${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${shade[0]}"/><stop offset="1" stop-color="${shade[1]}"/></radialGradient><circle cx="${p[0]}" cy="${p[1]}" r="17" fill="url(#${id})"/>`;
    return `<rect x="${x + 10}" y="20" width="132" height="86" fill="#d9eef8"/><path d="M${x + 10} 20H${x + 142}" stroke="#2f8fc4" stroke-width="2"/><path d="M${x + 10} 10V106H${x + 142}V10" stroke="${INK}" stroke-width="1.6" fill="none"/>`
      + ball + F([p[0] - 3, p[1]], 0, -fb * u) + F([p[0] + 3, p[1]], 0, w * u, GRN)
      + T(p[0] - 10, p[1] - fb * u * 0.55, '부력', { anchor: 'end', fill: RED }) + T(p[0] + 12, p[1] + w * u * 0.65 + 2, '무게', { anchor: 'start', fill: GRN }) + T(x + 76, 122, cap);
  };
  return svg(480, 126, one(4, 62, 5, 3, '떠오른다') + one(164, 60, 5, 5, '그 자리에 머문다') + one(324, 58, 5, 7, '가라앉는다'));
};
const l3Ship = () => {
  const a = fit('ship-load', 4, 14, 158, 84), b = fit('submarine', 166, 16, 150, 84), c = fit('submarine', 324, 16, 150, 84);
  const both = (p, up, down) => F([p[0] - 3, p[1]], 0, -up) + F([p[0] + 3, p[1]], 0, down, GRN);
  return svg(480, 122, a.g + b.g + c.g + sep(164, 6, 116) + sep(321, 6, 116)
    + both(a.at('center'), 34, 34) + both(b.at('center'), 30, 40) + both(c.at('center'), 30, 20)
    + T(82, 116, '배: 부력 = 무게') + T(241, 116, '물을 넣어 가라앉기') + T(399, 116, '물을 빼고 떠오르기')
    + T(476, 11, '빨강: 부력　초록: 무게', { anchor: 'end', fill: C.soft }));
};

// ── 04
const l4Zero = () => {
  const a = fit('desk-book', 46, 8, 140, 86), b = fit('bike', 284, 6, 120, 88);
  const p = a.at('center'), q = b.at('center');
  return svg(480, 114, a.g + b.g + sep(240, 6, 110)
    + F([p[0] - 3, p[1] + 3], 0, -28) + F([p[0] + 3, p[1] + 3], 0, 28, GRN) + T(p[0] - 12, p[1] - 10, '떠받치는 힘', { anchor: 'end', fill: RED }) + T(p[0] + 12, p[1] + 26, '중력', { anchor: 'start', fill: GRN })
    + F([q[0] - 3, q[1]], 0, -30) + F([q[0] + 3, q[1]], 0, 30, GRN) + M(412, 52, 460, 52) + T(438, 40, '일정한 속력')
    + T(120, 108, '정지한 책') + T(344, 108, '곧게 같은 빠르기'));
};
const l4Speed = () => {
  const row = (y, xs, dir, label) => T(8, y - 2, label[0], { anchor: 'start' }) + T(8, y + 14, label[1], { anchor: 'start', fill: C.soft })
    + `<path d="M128 ${y + 11}H440" stroke="${C.line}" stroke-width="1.2"/>` + xs.map(x => fit('ball', x - 11, y - 11, 22, 22).g).join('') + F([xs[1], y - 17], dir * 30, 0);
  return svg(480, 112, row(30, [140, 164, 208, 274, 362], 1, ['빨라진다', '알짜힘 → 앞']) + row(84, [140, 228, 294, 338, 362], -1, ['느려진다', '알짜힘 → 뒤'])
    + M(386, 14, 446, 14) + T(380, 18, '운동 방향', { anchor: 'end' }));
};
const l4Circle = () => {
  const s = fit('satellite', 8, 14, 224, 110), p = s.at('sat'), e = s.at('earth');
  const d = Math.hypot(e[0] - p[0], e[1] - p[1]), ux = (e[0] - p[0]) / d, uy = (e[1] - p[1]) / d;
  const cx = 350, cy = 82, R = 44, a = -0.5, q = [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  return svg(480, 148, s.g + sep(250, 6, 142)
    + M(p[0], p[1], p[0] + uy * 40, p[1] - ux * 40) + F(p, ux * 44, uy * 44) + T(p[0] + ux * 44 - 4, p[1] + uy * 44 - 4, '중력', { anchor: 'end', fill: RED }) + T(p[0] + uy * 40 + 6, p[1] - ux * 40 + 6, '운동 방향', { anchor: 'start' })
    + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.soft}" stroke-width="1.2" stroke-dasharray="4 3"/>` + dot([cx, cy], INK) + `<path d="M${cx} ${cy}L${r1(q[0])} ${r1(q[1])}" stroke="${C.soft}" stroke-width="1.2"/>`
    + `<circle cx="${r1(q[0])}" cy="${r1(q[1])}" r="8" fill="${C.yellow}" stroke="${INK}" stroke-width="1.3"/>` + M(q[0], q[1], q[0] + Math.sin(a) * 40, q[1] - Math.cos(a) * 40) + F(q, -Math.cos(a) * 30, -Math.sin(a) * 30)
    + T(q[0] - 30, q[1] - 40, '운동 방향', { anchor: 'end' }) + T(cx + 12, cy + 12, '알짜힘', { anchor: 'start', fill: RED }) + T(cx - 6, cy + 16, '중심', { anchor: 'end' })
    + T(120, 142, '인공위성') + T(360, 142, '위에서 본 회전 그네'));
};
const l4Throw = () => {
  const P = [[34, 96], [86, 52], [138, 36], [190, 52], [232, 96]], V = [[1, -1.35], [1, -0.6], [1, 0], [1, 0.6], [1, 1.35]];
  const balls = P.map(([x, y], i) => { const b = fit('ball', x - 10, y - 10, 20, 20), n = Math.hypot(...V[i]); return b.g + (i < 4 ? M(x + V[i][0] / n * 10, y + V[i][1] / n * 10, x + V[i][0] / n * 36, y + V[i][1] / n * 36) : '') + F([x, y], 0, 28); }).join('');
  const s = fit('pendulum', 302, 18, 140, 106), L = s.at('left'), m = s.at('mid'), R = s.at('right');
  return svg(480, 148, `<path d="M34 96Q138 -24 232 96" fill="none" stroke="${C.soft}" stroke-width="1" stroke-dasharray="3 3"/>` + balls + sep(266, 6, 142) + s.g
    + F(L, 0, 26) + F(m, 0, 26) + F(R, 0, 26) + M(m[0] + 8, m[1], m[0] + 40, m[1])
    + T(134, 142, '던진 공: 중력은 늘 아래') + T(372, 142, '진자: 방향이 계속 바뀐다') + T(478, 12, '빨강: 중력　검정: 운동 방향', { anchor: 'end', fill: C.soft }));
};
const l4Three = () => {
  const a = fit('crate', 14, 30, 128, 66), b = fit('hang-ball', 192, 2, 96, 100), c = fit('float-tube', 332, 26, 138, 74);
  const both = (p, up, down, lu, ld) => F([p[0] - 3, p[1]], 0, -up) + F([p[0] + 3, p[1]], 0, down, GRN) + T(p[0] - 10, p[1] - up + 10, lu, { anchor: 'end', fill: RED }) + T(p[0] + 10, p[1] + down - 1, ld, { anchor: 'start', fill: GRN });
  return svg(480, 134, a.g + b.g + c.g + sep(160, 6, 126) + sep(322, 6, 126)
    + both(a.at('center'), 34, 34, '떠받치는 힘', '중력') + both(b.at('center'), 34, 34, '줄', '중력') + both(c.at('ring'), 34, 34, '부력', '중력')
    + T(80, 128, '바닥에 놓인 상자') + T(240, 130, '매달린 물체') + T(401, 128, '물에 뜬 튜브'));
};
const l4Design = () => {
  const a = fit('plumb', 16, 2, 90, 80), b = fit('spring-press', 130, 6, 100, 76), c = fit('boot', 246, 10, 110, 70), d = fit('life-jacket', 364, 8, 110, 74);
  return svg(480, 112, a.g + b.g + c.g + d.g + sep(120, 6, 106) + sep(240, 6, 106) + sep(360, 6, 106)
    + [['다림추', '중력'], ['충격 흡수 용수철', '탄성력'], ['미끄럼 방지 바닥', '마찰력'], ['구명조끼', '부력']].map(([n, f], i) => T(60 + i * 120, 93, n) + T(60 + i * 120, 108, f, { fill: GRN })).join(''));
};

// ── 개념 지도
const map = ({ blank, answer } = {}) => {
  const box = (x, y, w, h, lines, { fill = '#fff', stroke = C.line, w8 = 700, size = 11.5 } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`
    + lines.map((s, i) => txt(x + w / 2, y + h / 2 + 4 + (i - (lines.length - 1) / 2) * 15, s, { size, w: w8 })).join('');
  const slot = (x, y, w, mark, word) => `<rect x="${x}" y="${y}" width="${w}" height="24" rx="6" fill="#fff8e6" stroke="#b98b2e" stroke-width="1.3"/>`
    + txt(x + w / 2, y + 16.5, blank ? (answer ? word : mark) : word, { size: 12, w: 800, fill: blank && answer ? RED : INK });
  const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${C.soft}" stroke-width="1.1"/>`;
  return svg(480, 185, link(92, 92, 112, 30) + link(92, 92, 112, 92) + link(92, 92, 112, 154)
    + box(4, 70, 88, 44, ['힘의 작용'], { fill: '#eaf1ec', stroke: GRN, w8: 800, size: 13 })
    + box(112, 10, 96, 40, ['힘의 표현'], { fill: C.tint }) + box(112, 72, 96, 40, ['여러 가지 힘'], { fill: C.tint }) + box(112, 134, 96, 40, ['힘과 운동'], { fill: C.tint })
    + link(208, 30, 226, 30) + box(226, 14, 134, 32, ['화살표 · 합력']) + link(360, 30, 376, 30) + slot(376, 18, 100, '㉠', '평형')
    + link(208, 92, 226, 92) + box(226, 68, 134, 48, ['중력 · 탄성력', '마찰력']) + link(360, 92, 376, 92) + slot(376, 80, 100, '㉡', '부력')
    + link(208, 154, 226, 136) + box(226, 122, 134, 28, ['알짜힘 0: 그대로']) + link(208, 154, 226, 170) + box(226, 156, 134, 28, ['알짜힘 있음'])
    + link(360, 170, 376, 140) + box(376, 122, 100, 28, ['속력 변화']) + link(360, 170, 376, 170) + slot(376, 158, 100, '㉢', '운동 방향'));
};

export const FIGC = { l1Effect, l1Contact, l1Arrow, l1Scale, l1Same, l1Oppo, l1Balance, l1NotBalance, l2Globe, l2Fall, l2Balance, l2Moon, l2Spring, l2Graph, l3Dir, l3Pull, l3Exp, l3Use, l3Buoy, l3Float, l3Ship, l4Zero, l4Speed, l4Circle, l4Throw, l4Three, l4Design, map };
