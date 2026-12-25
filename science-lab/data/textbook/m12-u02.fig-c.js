// 1-2 2단원 개념 그림과 개념 지도. 3D로 찍은 그림 위에는 이름표만 얹는다.
import { C, svg, SHOTS, fit, GR, RED, GRID, GAS, METAL, L, LS, LE, line, path, poly, rect, circle, lead, arr, dimV, star, particle, gas, weight, cylinder, graph, curve } from './m12-u02.fig-lib.js';

// 3D 사진 한 장 + 아래 (필요하면) 여백. 돌려주는 p로 자리를 찾는다.
const photo = (name, w, extra = 0, over = () => '') => {
  const s = SHOTS[name], h = Math.round(w * s.h / s.w), p = fit(name, 0, 0, w, h);
  return svg(w, h + extra, p.g + over(p, w, h));
};
const c1Snow = () => photo('c1Snow', 400, 0, p => { const [ax, ay] = p.at('a'), [bx, by] = p.at('b'); return L(ax, ay, '장화를 신음') + L(bx, by, '눈신을 신음'); });
const c1Tack = () => photo('c1Tack', 420, 26, (p, w, h) => {
  const [hx, hy] = p.at('head'), [px, py] = p.at('point'), [nx, ny] = p.at('nail');
  return lead(hx, hy, 40, h + 6) + LS(8, h + 21, '압정의 넓은 머리') + lead(px, py + 1, px + 62, 16) + LS(px + 66, 20, '압정의 뾰족한 끝') + lead(nx, ny, nx, h + 6) + L(nx, h + 21, '못');
});
const i1Sponge = () => photo('i1Sponge', 440, 24, (p, w, h) => L(p.at('a')[0], h + 18, '(가)') + L(p.at('b')[0], h + 18, '(나)') + L(p.at('topc')[0], h + 18, '(다)'));
const sideLabels = (name, list, w = 200, pad = 92) => {
  const s = SHOTS[name], h = Math.round(w * s.h / s.w), p = fit(name, pad, 0, w, h), W = w + pad * 2;
  return svg(W, h, p.g + list.map(([at, t, side, dy = 0]) => { const [x, y] = p.at(at), tx = side < 0 ? 3 : W - 3; return lead(x, y, side < 0 ? pad + 2 : W - pad - 2, y + dy) + (side < 0 ? LS : LE)(tx, y + dy - 7, t, { size: 18 }); }).join(''));
};
const i2Sensor = () => sideLabels('i2Sensor', [['plate', '누르는 판', -1, 16], ['syringe', '주사기', -1], ['sensor', '압력 센서', -1], ['lcd', '태블릿', 1, -30]]);
const i3Bath = () => sideLabels('i3Bath', [['syringe', '주사기', 1, -20], ['thermo', '온도계', -1], ['water', '물', 1], ['heater', '가열 장치', 1, -8]]);
const c2Bag = () => photo('c2Bag', 420, 24, (p, w, h) => L(p.at('a')[0], h + 18, '산 아래') + L(p.at('b')[0], h + 18, '높은 산 위'));
const c3Ball = () => photo('c3Ball', 380, 24, (p, w, h) => L(p.at('a')[0], h + 18, '찌그러진 탁구공') + L(p.at('b')[0], h + 18, '뜨거운 물에 담근 뒤'));
const c3Bottle = () => photo('c3Bottle', 360, 24, (p, w, h) => L(p.at('a')[0], h + 18, '(가)') + L(p.at('b')[0], h + 18, '(나)'));

// 01 개념2: 같은 블록을 세 면으로
const c1Same = () => {
  const block = (x, w, h, d, area) => {
    const base = 130, ox = d * 0.55, oy = d * 0.4, x0 = x - (w + ox) / 2;
    return poly([[x0, base - h], [x0 + ox, base - h - oy], [x0 + w + ox, base - h - oy], [x0 + w, base - h], [x0, base - h]], { fill: '#f0d3a5' })
      + poly([[x0 + w, base - h], [x0 + w + ox, base - h - oy], [x0 + w + ox, base - oy], [x0 + w, base], [x0 + w, base - h]], { fill: '#b98b52' })
      + rect(x0, base - h, w, h, '#dcae74')
      + arr(x, base + 3, x, base + 37) + LS(x + 8, base + 27, '20 N') + L(x, 190, `바닥 ${area} m²`);
  };
  let o = line(8, 130, 472, 130, { w: 2 });
  o += block(80, 100, 25, 50, '0.02') + block(240, 100, 50, 25, '0.01') + block(400, 50, 100, 25, '0.005');
  return svg(480, 198, o);
};
// 01 개념3: 벽에 부딪치는 입자와 벽을 미는 힘
const c1Model = () => {
  const x = 44, y = 30, s = 120;
  let o = rect(x, y, s, s, GAS, { sw: 2.4 });
  o += gas(x + 8, y + 8, s - 16, s - 16, 9, 9, 3);
  const hit = [[x + 34, y, 0], [x + s, y + 42, 1], [x + 82, y + s, 2], [x, y + 80, 3]];
  for (const [hx, hy, d] of hit) { const a = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][d]; o += particle(hx - Math.cos(a) * 6, hy - Math.sin(a) * 6, a, 9) + star(hx, hy, 7); }
  o += arr(x + s / 2, y - 3, x + s / 2, y - 27) + arr(x + s / 2, y + s + 3, x + s / 2, y + s + 27) + arr(x - 3, y + s / 2, x - 29, y + s / 2) + arr(x + s + 3, y + s / 2, x + s + 29, y + s / 2);
  // 확대
  o += rect(x + s - 10, y + 30, 20, 24, 'none', { dash: '3 2' }) + line(x + s + 10, y + 30, 268, 24, { w: 0.8, dash: '3 2' }) + line(x + s + 10, y + 54, 268, 154, { w: 0.8, dash: '3 2' });
  o += rect(268, 24, 190, 130, GAS, { sw: 1.4, rx: 6 }) + rect(388, 30, 14, 118, '#c6ccd4');
  [[52, -0.35], [76, 0.3], [104, -0.2], [130, 0.4]].forEach(([yy, a]) => { o += particle(381, yy, a, 26) + star(388, yy + 1, 7); });
  o += particle(300, 66, 0.15, 26) + particle(318, 118, -0.3, 26);
  o += arr(405, 89, 446, 89) + L(363, 173, '벽 한 부분을 크게 봄') + L(104, 188, '상자 속 기체');
  return svg(480, 196, o);
};
const c1Balloon = () => {
  const cx = 150, cy = 92, R = 62;
  let o = path(`M${cx - 6} ${cy + R}L${cx - 9} ${cy + R + 12}H${cx + 9}L${cx + 6} ${cy + R}`, { fill: '#e9807a' }) + circle(cx, cy, R, '#fbe4e1', { c: '#b9352e', sw: 3 });
  o += gas(cx - 40, cy - 40, 80, 80, 8, 9, 5);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8, c = Math.cos(a), s = Math.sin(a); o += arr(cx + (R - 3) * c, cy + (R - 3) * s, cx + (R + 24) * c, cy + (R + 24) * s); }
  return svg(300, 186, o);
};
const c1Three = () => {
  let o = '';
  const box = (x, y, w, h, n, tail, label, seed) => { o += rect(x, y, w, h, GAS, { sw: 2.2 }) + gas(x, y, w, h, n, tail, seed) + L(x + w / 2, 134, label, { size: 13 }); };
  box(10, 18, 100, 96, 8, 8, '기준', 2);
  box(130, 18, 100, 96, 16, 8, '입자 수를 늘림', 7);
  o += rect(250, 18, 100, 48, 'none', { dash: '4 3', c: C.soft, sw: 1.2 }) + rect(251, 59, 98, 7, '#8a94a3', { sw: 1 });
  box(250, 66, 100, 48, 8, 8, '부피를 줄임', 4);
  box(370, 18, 100, 96, 8, 19, '온도를 높임', 2);
  return svg(480, 144, o);
};
// 02 개념1: 추 0, 1, 2개 = 1, 2, 3기압
const c2Press = () => {
  let o = '';
  const bottom = 176, U = 2;
  [[90, 60, 0, '1기압'], [240, 30, 1, '2기압'], [390, 20, 2, '3기압']].forEach(([cx, v, n, p]) => {
    o += cylinder(cx, bottom, 70, v * U, 134);
    for (let m = 10; m <= 60; m += 10) o += line(cx - 35, bottom - m * U, cx - 27, bottom - m * U, { w: 1 }) + LE(cx - 40, bottom - m * U + 4, m, { size: 11.5, w: 600 });
    for (let i = 0; i < n; i++) o += weight(cx, bottom - v * U - 8 - i * 19, 36, 14);
    o += LS(cx + 41, bottom - v * U + 4, v + ' mL') + L(cx, 196, p);
  });
  o += LS(8, 30, '부피(mL)', { size: 11.5 });
  return svg(480, 204, o);
};
const c2Graph = () => {
  const g = graph({ w: 300, h: 230, r: 26, xm: 6, ym: 60, ys: 10, xname: '압력(기압)', yname: '부피(mL)' });
  let o = g.g + curve(g, x => 60 / x, 1, 6, { c: GR });
  for (const [x, y] of [[1, 60], [2, 30], [3, 20], [4, 15], [5, 12], [6, 10]]) { o += circle(g.X(x), g.Y(y), 3.6, GR, { sw: 0.8 }) + LS(g.X(x) + 4, g.Y(y) - 6, y, { size: 11.5 }); }
  return svg(300, 230, o);
};
const c2Model = () => {
  let o = '';
  const bottom = 168, H = 138;
  [[90, 138, '1기압', 2], [240, 69, '2기압', 4], [390, 46, '3기압', 6]].forEach(([cx, hg, p, ns], i) => {
    o += cylinder(cx, bottom, 110, hg, H + 6) + gas(cx - 55, bottom - hg, 110, hg, 12, 5, 11);
    const ys = [0.3, 0.7, 0.55];
    [[-55, bottom - hg * ys[0]], [55, bottom - hg * 0.62], [-55, bottom - hg * 0.78], [55, bottom - hg * 0.25], [-28, bottom], [26, bottom]].slice(0, ns).forEach(([dx, yy]) => { o += star(cx + dx, yy, 5.5); });
    o += L(cx, 190, p);
  });
  return svg(480, 198, o);
};
// 02 개념4: 깊이와 방울. 지름은 압력의 세제곱근에 반비례
const c2Dive = () => {
  const Y = d => 44 + d * 8.4;
  let o = rect(0, 34, 300, 196, '#d9eefa', { c: 'none', sw: 0 }) + path('M0 34q19 -6 38 0t38 0t38 0t38 0t38 0t38 0t38 0t38 0', { c: '#3b8fc4', w: 2 });
  for (const [d, p] of [[0, '1기압'], [10, '2기압'], [20, '3기압']]) o += line(54, Y(d), 244, Y(d), { c: '#5b8fb0', w: 1, dash: '5 4' }) + LE(48, Y(d) + 4, d + ' m') + LS(250, Y(d) + 4, p);
  const D = 26;
  for (const [d, P, dx] of [[20, 3, 0], [10, 2, 8], [0, 1, -4]]) o += circle(150 + dx, Y(d) + (d ? 0 : 20), D * Math.cbrt(3 / P) / 2, '#fff', { c: '#2f6f9b', sw: 2 });
  o += arr(186, Y(17), 186, Y(12), { c: '#2f6f9b', w: 2.4 }) + arr(186, Y(8), 186, Y(3), { c: '#2f6f9b', w: 2.4 });
  o += LS(4, 18, '깊이', { size: 12 }) + LE(296, 18, '압력', { size: 12 });
  // 잠수부(옆모습)
  const sy = Y(23.8);
  o += path(`M96 ${sy + 6}q26 -12 52 -2`, { c: '#27313d', w: 13 }) + path(`M98 ${sy + 8}l-24 9l-16 -4M98 ${sy + 8}l-22 -3l-16 8`, { c: '#27313d', w: 5 }) + circle(156, sy - 1, 9, '#f0c8a0') + rect(157, sy - 6, 9, 7, '#8fd0ee', { sw: 1.2, rx: 2 }) + rect(112, sy - 14, 30, 10, METAL, { rx: 5 });
  return svg(300, Math.round(sy + 26), o.replace('height="196"', `height="${r(sy + 26 - 34)}"`));
};
const r = v => Math.round(v);
// 03 개념1: 0, 27, 87 ℃
const c3Tube = () => {
  let o = '';
  const bottom = 166, U = 1.05;
  [[90, 91, 0], [240, 100, 27], [390, 120, 87]].forEach(([cx, v, t]) => {
    o += cylinder(cx, bottom, 70, v * U, 142) + line(cx - 35, bottom - v * U, cx - 45, bottom - v * U, { w: 1, dash: '3 2' }) + LE(cx - 48, bottom - v * U + 4, v + ' mL') + L(cx, 188, t + ' °C');
  });
  return svg(480, 196, o);
};
const c3Graph = () => {
  const g = graph({ w: 300, h: 230, xm: 100, ym: 40, xs: 20, ys: 10, xname: '온도(°C)', yname: '부피(mL)' });
  let o = g.g + line(g.X(0), g.Y(27.3), g.X(100), g.Y(37.3), { c: GR, w: 2.6 });
  for (const [x, y] of [[0, 27.3], [20, 29.3], [40, 31.3], [60, 33.3], [80, 35.3]]) o += circle(g.X(x), g.Y(y), 3.6, GR, { sw: 0.8 }) + LS(g.X(x) + 1, g.Y(y) - 7, y, { size: 11.5 });
  return svg(300, 230, o);
};
const c3Model = () => {
  let o = '';
  [[130, 60, 6, '낮은 온도'], [350, 114, 17, '높은 온도']].forEach(([cx, hg, tail, t]) => {
    o += cylinder(cx, 150, 130, hg, 140) + gas(cx - 65, 150 - hg, 130, hg, 10, tail, 9) + L(cx, 172, t);
  });
  o += arr(215, 90, 265, 90, { c: C.ink, w: 2.4 }) + L(240, 76, '가열');
  return svg(480, 180, o);
};
// 03 개념4: 스포이트 끝 물방울 / 손으로 감싼 플라스크
const hand = (x, y, flip = 1) => `<g transform="translate(${x} ${y}) scale(${flip} 1)">` + path('M26 -20C6 -24 -8 -12 -6 2C-7 12 -2 20 6 22L12 36L32 32L26 14C32 2 32 -10 26 -20Z', { fill: '#f0c8a0', w: 1.3 }) + [-12, -2, 8].map(v => path(`M-5 ${v}q8 -1 15 2`, { c: '#a9794f', w: 1.1 })).join('') + '</g>';
const c3Drop = () => {
  // 왼쪽: 스포이트
  let o = rect(52, 34, 20, 34, '#c9593f', { rx: 9 }) + path('M56 68V128L60 150H64L68 128V68', { fill: '#eef7fb', w: 1.6 }) + path('M62 150C56 158 57 164 62 164C67 164 68 158 62 150Z', { fill: '#2f7dd1', w: 1 }) + lead(65, 160, 88, 160) + LS(92, 164, '물방울');
  // 오른쪽: 둥근 플라스크와 유리관
  o += rect(214, 14, 12, 96, '#eef7fb', { sw: 1.6 }) + rect(215.5, 46, 9, 13, '#2f7dd1', { c: 'none', sw: 0 }) + circle(220, 138, 34, GAS, { sw: 2 }) + rect(211, 98, 18, 9, '#6b4a3a', { sw: 1 });
  o += hand(184, 142, 1) + hand(256, 142, -1) + arr(238, 70, 238, 34, { c: C.ink, w: 2.4 }) + LS(246, 56, '올라감');
  return svg(300, 182, o);
};
// 개념 지도
const map = ({ blank = false, answer = false } = {}) => {
  const box = (x, y, w, h, fill = '#fff') => rect(x, y, w, h, fill, { c: GR, sw: 1.6, rx: 8 });
  const slot = (x, y, key, ans) => !blank ? L(x, y, ans, { fill: GR }) : rect(x - 24, y - 14, 48, 19, '#fff', { c: C.soft, sw: 1.2, rx: 4 }) + L(x, y, answer ? ans : key, { fill: answer ? RED : C.ink });
  let o = box(172, 6, 136, 34, '#e3efe6') + L(240, 28, '기체의 성질', { size: 15 });
  o += path('M240 40V54M80 68V54H400V68M240 54V68', { c: GR, w: 1.4 });
  [[80, '압력', '누르는 힘, 넓이'], [240, '온도가 일정할 때', '압력이 커지면'], [400, '압력이 일정할 때', '온도가 높아지면']].forEach(([cx, h, s]) => {
    o += box(cx - 74, 68, 148, 112) + L(cx, 90, h, { size: 13.5 }) + line(cx - 60, 100, cx + 60, 100, { c: GRID }) + L(cx, 122, s, { size: 12.5, w: 600 });
  });
  o += L(80, 144, '입자가 벽에', { size: 12.5, w: 600 }) + slot(80, 168, '㉠', '충돌');
  o += L(240, 144, '부피는', { size: 12.5, w: 600 }) + slot(240, 168, '㉡', '감소');
  o += L(400, 144, '부피는', { size: 12.5, w: 600 }) + slot(400, 168, '㉢', '증가');
  return svg(480, 188, o);
};

export const FIGC = { c1Snow, c1Tack, i1Sponge, i2Sensor, i3Bath, c2Bag, c3Ball, c3Bottle, c1Same, c1Model, c1Balloon, c1Three, c2Press, c2Graph, c2Model, c2Dive, c3Tube, c3Graph, c3Model, c3Drop, map };
