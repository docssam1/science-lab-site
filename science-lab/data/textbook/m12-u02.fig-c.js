// 1-2 2단원 개념 그림과 개념 지도. 3D로 찍은 그림 위에는 이름표만 얹는다.
import { C, svg, SHOTS, fit, GR, RED, GRID, GAS, METAL, L, LS, LE, line, path, poly, rect, circle, lead, arr, dimV, star, particle, gas, weight, cylinder, tank, put, graph, curve } from './m12-u02.fig-lib.js';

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
// 압력 센서 장치: 그림을 크게, 이름표는 가까이에
const i2Sensor = () => {
  const s = SHOTS.i2Sensor, w = 320, h = Math.round(w * s.h / s.w), p = fit('i2Sensor', 62, 0, w, h);
  const tag = (at, t, tx, ty, anchor) => { const [x, y] = p.at(at); return lead(x, y, anchor === 'end' ? tx - 46 : tx + 4, ty - 5) + L(tx, ty, t, { size: 15, anchor }); };
  const [px, py] = p.at('plate'), [sx, sy] = p.at('syringe'), [qx, qy] = p.at('sensor'), [lx, ly] = p.at('lcd');
  return svg(404, h + 4, p.g + lead(px, py, 62, py + 14) + LS(2, py + 19, '누르는 판', { size: 15 }) + lead(sx, sy, 62, sy) + LS(2, sy + 5, '주사기', { size: 15 })
    + lead(qx, qy, qx + 20, h - 8) + LS(qx + 24, h - 3, '압력 센서', { size: 15 }) + lead(lx, ly, lx, ly - 46) + L(lx, ly - 52, '태블릿', { size: 15 }));
};
const i3Bath = () => sideLabels('i3Bath', [['syringe', '주사기', 1, -20], ['thermo', '온도계', -1], ['water', '물', 1], ['heater', '가열 장치', 1, -8]]);
const c2Bag = () => photo('c2Bag', 420, 24, (p, w, h) => L(p.at('a')[0], h + 18, '산 아래') + L(p.at('b')[0], h + 18, '높은 산 위'));
const c3Ball = () => photo('c3Ball', 380, 24, (p, w, h) => L(p.at('a')[0], h + 18, '찌그러진 탁구공') + L(p.at('b')[0], h + 18, '뜨거운 물에 담근 뒤'));
const c3Bottle = () => photo('c3Bottle', 360, 24, (p, w, h) => L(p.at('a')[0], h + 18, '(가)') + L(p.at('b')[0], h + 18, '(나)'));

// 01 개념2: 같은 블록을 세 면으로
const c1Same = () => {
  const s = SHOTS.blocks3, w = 480, h = Math.round(w * s.h / s.w), top = 30, p = fit('blocks3', 0, top, w, h);
  let o = p.g;
  [['a', '0.02'], ['b', '0.01'], ['c', '0.005']].forEach(([k, area]) => {
    const [x, y] = p.at('top' + k), [bx] = p.at(k);
    o += arr(x, y - 30, x, y - 3) + LS(x + 8, y - 14, '20 N') + L(bx, top + h + 16, `바닥 ${area} m²`);
  });
  return svg(w, top + h + 22, o);
};
// 01 개념3: 벽에 부딪치는 입자와 벽을 미는 힘
const c1Model = () => {
  const x = 44, y = 30, s = 120;
  let o = tank(x, y, s, s);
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
  const s = SHOTS['balloon-big'], h = 236, w = h * s.w / s.h, p = fit('balloon-big', 34, 18, w, h);
  const [cx, cy] = p.at('c'), [rx] = p.at('r'), R = rx - cx;
  let o = p.g;
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8, c = Math.cos(a), sn = Math.sin(a), k = sn > 0.5 ? 1.03 : 1; o += arr(cx + R * c * 0.98, cy + R * sn * k, cx + (R + 27) * c, cy + (R + 27) * sn * k); }
  // 벽 한 부분을 크게 본 원
  const mx = 366, my = 118, mr = 90;
  o += circle(cx + R * 0.55, cy - R * 0.1, 15, 'none', { dash: '4 3', sw: 1.4, c: '#fff' }) + line(cx + R * 0.55 + 6, cy - R * 0.1 - 14, mx - 30, my - mr + 5, { w: 0.9, dash: '4 3' }) + line(cx + R * 0.55 + 6, cy - R * 0.1 + 14, mx - 30, my + mr - 5, { w: 0.9, dash: '4 3' });
  o += circle(mx, my, mr, GAS, { sw: 2 }) + path(`M${mx + 30} ${my - 85}Q${mx + 66} ${my} ${mx + 30} ${my + 85}`, { c: '#d0483a', w: 9 });
  [[-42, 36, -0.32], [-2, 48, 0.12], [38, 46, 0.32]].forEach(([dy, x, a]) => { const bx = mx + x - (Math.abs(dy) > 30 ? 8 : 0); o += particle(bx - 9, my + dy - 9 * a, a, 26) + star(bx + 1, my + dy + 1, 7); });
  o += particle(mx - 52, my - 22, 0.4, 24) + particle(mx - 36, my + 26, -0.55, 24) + arr(mx + 54, my, mx + 86, my);
  o += L(cx, 278, '풍선 속 기체는 모든 방향으로 벽을 민다', { size: 12.5 }) + L(mx, my + mr + 18, '벽을 크게 본 모습', { size: 12.5 });
  return svg(470, 288, o);
};
const c1Three = () => {
  let o = '';
  const box = (x, y, w, h, n, tail, label, seed) => { o += tank(x, y, w, h) + gas(x, y, w, h, n, tail, seed) + L(x + w / 2, 134, label, { size: 13 }); };
  box(10, 18, 100, 96, 8, 8, '기준', 2);
  box(130, 18, 100, 96, 16, 8, '입자 수를 늘림', 7);
  o += rect(250, 18, 100, 48, 'none', { dash: '4 3', c: C.soft, sw: 1.2 }) + rect(251, 59, 98, 7, '#8a94a3', { sw: 1 });
  box(250, 66, 100, 48, 8, 8, '부피를 줄임', 4);
  box(370, 18, 100, 96, 8, 19, '온도를 높임', 2);
  return svg(480, 144, o);
};
// 02 개념1: 추 0, 1, 2개 = 1, 2, 3기압. 세 그림은 같은 배율(3D 1단위 = 34)
const c2Press = () => {
  let o = '';
  const bottom = 196, k = 34;
  [[92, 60, 'atm-1', '1기압'], [254, 30, 'atm-2', '2기압'], [416, 20, 'atm-3', '3기압']].forEach(([cx, v, name, t]) => {
    const p = put(name, cx, bottom, k);
    o += p.g;
    for (let m = 10; m <= 60; m += 10) { const [x, y] = p.at('n' + m); o += line(x - 3, y, cx - 47, y, { w: 0.6, c: '#9a9284' }) + LE(cx - 49, y + 4, m, { size: 11, w: 600 }); }
    const [rx, ry] = p.at('topR'); o += lead(rx, ry, cx + 50, ry) + LS(cx + 52, ry + 4, v + ' mL', { size: 12.5 }) + L(cx, bottom + 22, t, { size: 14 });
  });
  o += LS(10, 16, '부피(mL)', { size: 11.5 });
  return svg(500, bottom + 30, o);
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
const dive = withP => () => {
  const s = SHOTS.dive, w = 300, h = Math.round(w * s.h / s.w), x0 = 50, p = fit('dive', x0, 20, w, h), W = withP ? 420 : 356;
  let o = p.g;
  for (const [d, P] of [[0, 1], [10, 2], [20, 3]]) {
    const [bx, by] = p.at('r' + d), [lx] = p.at('l' + d);
    o += line(lx + 2, by, p.at('b' + d)[0] - (bx - p.at('b' + d)[0]) - 3, by, { c: '#2f6f9b', w: 1, dash: '5 4' }) + LE(x0 - 2, by + 4, d + ' m', { size: 17 });
    if (withP) o += line(bx + 3, by, x0 + w + 4, by, { c: '#2f6f9b', w: 1, dash: '5 4' }) + LS(x0 + w + 8, by + 4, P + '기압', { size: 17 });
  }
  o += LE(x0 - 2, 14, '깊이', { size: 16 }) + (withP ? LS(x0 + w + 8, 14, '압력', { size: 16 }) : '');
  return svg(W, h + 24, o);
};
const c2Dive = dive(true);
export const c2DiveQ = dive(false);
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
const c3Drop = () => {
  const a = fit('dropper', 6, 10, 170, 232), b = fit('flask-hands', 208, 10, 232, 232);
  const [dx, dy] = a.at('drop'), [fx, fy] = b.at('drop');
  return svg(480, 268, a.g + b.g + lead(dx, dy, dx + 38, dy) + LS(dx + 42, dy + 4, '물방울', { size: 16 }) + arr(fx + 26, fy + 18, fx + 26, fy - 26, { c: C.ink, w: 2.6 }) + LS(fx + 34, fy, '올라감', { size: 16 }) + L(88, 262, '스포이트 끝의 물방울', { size: 16 }) + L(324, 262, '두 손으로 감싼 플라스크', { size: 16 }));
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

export const FIGC = { c1Snow, c1Tack, i1Sponge, i2Sensor, i3Bath, c2Bag, c3Ball, c3Bottle, c1Same, c1Model, c1Balloon, c1Three, c2Press, c2Graph, c2Model, c2Dive, c2DiveQ, c3Tube, c3Graph, c3Model, c3Drop, map };
