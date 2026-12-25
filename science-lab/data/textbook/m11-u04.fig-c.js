// 1-1 4단원 개념 그림과 단원 지도.
import { C, svg, SHOTS, RED, GRAY, L, LS, H, line, rect, box, dot, arr, lead, img, stand, ball, tail, parts, shake, graph, path, level, spans, cycle } from './m11-u04.figkit.js';

const PURPLE = ['#a67fd0', '#4f2a7a'];

const c1Ink = () => {
  let o = '';
  const k = 25;
  [['ink-a', '처음'], ['ink-b', '조금 뒤'], ['ink-c', '한참 뒤']].forEach(([n, t], i) => {
    const x = 78 + i * 162;
    o += stand(n, x, 128, k).g + L(x, 147, t);
    if (i < 2) o += arr(x + 62, 90, x + 98, 90);
  });
  return svg(480, 152, o);
};
const c1Model = () => {
  let o = '';
  const water = (x, seed) => { let s = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) s += `<circle cx="${x + 14 + i * 20 + ((j % 2) * 8)}" cy="${22 + j * 22 + ((i * 7 + seed) % 5)}" r="3.6" fill="#dcecf8" stroke="#9fc3df" stroke-width=".8"/>`; return s; };
  const a = [[64, 40], [72, 34], [80, 41], [68, 49], [77, 49], [87, 46], [59, 49], [72, 42], [83, 33], [63, 32], [85, 55], [73, 57]];
  const b = [[44, 36], [68, 28], [94, 34], [56, 52], [82, 49], [110, 55], [36, 66], [66, 70], [97, 74], [74, 40], [50, 84], [90, 88]];
  const c = [[18, 24], [56, 30], [98, 22], [132, 36], [36, 52], [78, 56], [118, 68], [20, 84], [58, 88], [96, 92], [136, 90], [76, 30]];
  [[a, '처음'], [b, '조금 뒤'], [c, '한참 뒤']].forEach(([pts, t], i) => {
    const x = 6 + i * 162;
    o += box(x, 8, 148, 96, '#f4f9fd') + water(x, i);
    pts.forEach(([px, py], k) => { const d = (k * 137 + i * 53) % 360; o += tail(x + px, py + 4, 4.6, d, 6) + ball(x + px, py + 4, 4.6, PURPLE); });
    o += L(x + 74, 120, t);
    if (i < 2) o += arr(x + 149, 56, x + 162, 56);
  });
  o += ball(150, 138, 4.6, PURPLE) + LS(160, 142, '잉크 입자', { size: 12 }) + `<circle cx="262" cy="138" r="3.6" fill="#dcecf8" stroke="#9fc3df" stroke-width=".8"/>` + LS(271, 142, '물 입자', { size: 12 });
  return svg(480, 148, o);
};
const c1HotCold = () => {
  let o = '';
  [['ink-cold', '10 °C', 78], ['ink-hot', '60 °C', 228]].forEach(([n, t, x]) => {
    const p = stand(n, x - 12, 132, 26);
    o += p.g + L(x, 156, t, { size: 13.5 });
  });
  return svg(300, 164, o);
};
const c1EvapModel = () => {
  let o = rect(8, 66, 320, 56, '#e3f1fb') + line(8, 66, 328, 66, { c: '#2b64a8', w: 1.4 });
  for (let j = 0; j < 3; j++) for (let i = 0; i < 15; i++) {
    if (j === 0 && [3, 9, 13].includes(i)) continue;
    o += ball(20 + i * 21 + (j % 2) * 9, 76 + j * 17 + ((i * 5 + j) % 4), 7.5);
  }
  for (const [x, y, dx, dy] of [[82, 40, 0.35, -1], [200, 38, -0.25, -1], [294, 44, 0.5, -1]]) {
    const n = Math.hypot(dx, dy);
    o += ball(x, y, 7.5) + arr(x + dx / n * 10, y + dy / n * 10, x + dx / n * 30, y + dy / n * 30, { w: 1.6 });
  }
  o += lead(318, 66, 350, 66) + LS(354, 70, '액체 표면', { size: 12.5 });
  o += lead(301, 44, 350, 26) + LS(354, 22, '공기 중으로') + LS(354, 37, '날아간 입자');
  o += LS(354, 108, '액체 속 입자') + lead(316, 104, 350, 104);
  return svg(440, 128, o);
};
const c1Scale = () => {
  const p = img('c1Scale', 0, 22, 300, 114);
  let o = p.g;
  const [px, py] = p.at('paper'), [bx, by] = p.at('bottle'), [dx, dy] = p.at('dropper'), [sx, sy] = p.at('lcd');
  o += lead(px, py, px, 16) + L(px, 12, '에탄올을 적신 거름종이', { size: 12 });
  o += lead(bx, by - 8, bx - 6, 20) + L(bx + 2, 14, '갈색 병', { size: 12 });
  o += lead(dx + 8, dy - 2, 34, 146) + L(34, 159, '스포이트', { size: 12 });
  o += lead(sx + 30, sy, 232, 148) + LS(234, 156, '전자저울', { size: 12 });
  return svg(300, 164, o);
};
const c1Life = () => {
  let o = '';
  [['laundry-wet', '젖은 빨래'], ['saltfarm', '염전'], ['pepper', '고추 말리기']].forEach(([n, t], i) => {
    o += img(n, 4 + i * 160, 2, 152, 104).g + L(80 + i * 160, 123, t);
  });
  return svg(480, 130, o);
};
const c2Three = () => {
  let o = '';
  o += stand('wood', 76, 122, 25).g + stand('water-shapes', 234, 122, 25).g + stand('balloon-syr', 398, 128, 19).g + L(69, 144, '고체: 나무') + L(229, 144, '액체: 물') + L(400, 144, '기체: 공기');
  return svg(480, 150, o);
};
const c2Syringe = () => {
  let o = '';
  const k = 15.5;
  [['wood', '나무'], ['water', '물'], ['air', '공기']].forEach(([n, t], i) => {
    const x = 34 + i * 162;
    o += stand(`syr-${n}-a`, x, 130, k).g + arr(x + 26, 80, x + 50, 80, { w: 1.6 }) + stand(`syr-${n}-b`, x + 76, 130, k).g;
    o += L(x + 38, 148, t, { size: 13 });
    if (i < 2) o += line(x + 118, 10, x + 118, 140, { c: C.line, w: 1 });
  });
  return svg(480, 154, o);
};
const c2Model = () => {
  let o = '';
  [['s', '고체'], ['l', '액체'], ['g', '기체']].forEach(([s, t], i) => {
    const x = 14 + i * 160;
    o += box(x, 8, 132, 112, '#fbfdff') + parts(s, x, 8, 132, 112, 9) + L(x + 66, 140, t, { size: 14 });
  });
  return svg(480, 148, o);
};
const node = s => (x, y, w, h) => parts(s, x, y, w, h - 16, 5) + L(x + w / 2, y + h - 6, { s: '고체', l: '액체', g: '기체' }[s], { size: 13 });
const c2Cycle = () => cycle({ w: 440, h: 270, bw: 104, bh: 92, nodes: [node('s'), node('l'), node('g')], names: { ab: '융해', ba: '응고', ac: '승화(고체→기체)', ca: '승화(기체→고체)', bc: '기화', cb: '액화' } });
const c2Examples = () => {
  let o = '';
  [['icicle', '고드름이 녹는다'], ['wax-drip', '촛농이 굳는다'], ['frost-leaf', '풀잎에 서리가 내린다']].forEach(([n, t], i) => {
    o += img(n, 4 + i * 160, 2, 152, 108).g + L(80 + i * 160, 126, t);
  });
  return svg(480, 132, o);
};
const c2Particle = () => {
  let o = '';
  o += box(8, 50, 74, 76, '#fbfdff') + parts('s', 8, 50, 74, 76, 8);
  o += box(148, 42, 92, 84, '#fbfdff') + parts('l', 148, 42, 92, 84, 8);
  o += box(308, 6, 164, 120, '#fbfdff') + parts('g', 308, 6, 164, 120, 8);
  o += arr(90, 90, 140, 90) + H(115, 80, '가열', { size: 12 }) + arr(248, 90, 300, 90) + H(274, 80, '가열', { size: 12 });
  o += L(45, 144, '고체') + L(194, 144, '액체') + L(390, 144, '기체');
  return svg(480, 150, o);
};
const c2MassVol = () => {
  let o = '';
  const k = 33;
  [['bottle-water', '물', 78], ['bottle-ice', '얼음', 222]].forEach(([n, t, x]) => {
    const p = stand(n, x, 176, k);
    const [lx, ly] = p.at('lcd');
    o += p.g + rect(lx - 30, ly - 8.5, 60, 17, '#eef6e6', `rx="3" stroke="${C.ink}" stroke-width="1"`) + L(lx, ly + 4.5, '54.0 g', { size: 12.5 });
    o += L(x, 196, t, { size: 13.5 });
  });
  const mark = stand('bottle-water', 78, 176, k).at('mark')[1];
  o += line(46, mark, 268, mark, { c: RED, w: 1.2, dash: '5 3' }) + LS(268, mark - 4, '처음 높이', { size: 12, fill: RED });
  return svg(328, 202, o);
};

const c3Heat = () => {
  const G = graph({ w: 480, h: 220, t: 26, xm: 20, y0: -20, ym: 120, xs: 1, ys: 20, xl: 2, xname: '가열 시간(분)', yname: '온도(°C)', yticks: [-20, 0, 20, 40, 60, 80, 100] });
  let o = G.g + spans(G, [0, 2, 6, 11, 19, 20], ['(가)', '(나)', '(다)', '(라)', ''], 119, -20);
  o += H(G.X(19.5), G.Y(119) + 4, '(마)', { size: 12 });
  o += path(G, [[0, -20], [2, 0], [6, 0], [11, 100], [19, 100], [20, 110]], { c: RED, w: 3 });
  o += H(G.X(4), G.Y(0) - 7, '녹는 온도 0 °C', { size: 12 }) + H(G.X(15), G.Y(100) + 16, '끓는 온도 100 °C', { size: 12 });
  return svg(480, 220, o);
};
const c3Cool = () => {
  const G = graph({ w: 480, h: 200, t: 24, xm: 16, y0: 30, ym: 100, xs: 1, ys: 10, xl: 2, xname: '냉각 시간(분)', yname: '온도(°C)', yticks: [30, 40, 50, 60, 69, 80, 90] });
  let o = G.g + level(G, 69, 4) + spans(G, [0, 4, 10, 16], ['액체', '액체+고체', '고체'], 97, 30);
  o += path(G, [[0, 90], [4, 69], [10, 69], [16, 40]], { c: C.s, w: 3 });
  o += H(G.X(7), G.Y(69) - 7, '69 °C로 일정', { size: 12 });
  return svg(480, 200, o);
};
const c3Particle = () => {
  let o = '';
  const xs = [6, 126, 246, 366];
  const bx = i => box(xs[i], 6, 100, 92, '#fbfdff');
  o += bx(0) + parts('s', xs[0], 6, 100, 92, 7) + shake(xs[0] + 50, 76, 7);
  o += bx(1);
  for (const [i, j] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]]) o += ball(xs[1] + 16 + i * 14.4, 86 - j * 14.4, 7);
  for (const [a, b] of [[59, 86], [74, 85], [87, 70], [68, 68]]) o += ball(xs[1] + a, b, 7);
  o += bx(2) + parts('l', xs[2], 6, 100, 92, 7) + bx(3) + parts('g', xs[3], 6, 100, 92, 7);
  ['고체', '고체+액체', '액체', '기체'].forEach((t, i) => { o += L(xs[i] + 50, 116, t, { size: 13 }); if (i < 3) o += arr(xs[i] + 103, 52, xs[i] + 117, 52); });
  o += arr(120, 134, 360, 134, { c: RED, w: 2.4 }) + H(240, 138, '  가열  ', { size: 12.5, fill: RED });
  return svg(472, 146, o);
};
const c3Flow = () => {
  const colors = { ab: RED, ac: RED, bc: RED, ba: GRAY, ca: GRAY, cb: GRAY }, dashes = { ba: '7 4', ca: '7 4', cb: '7 4' };
  const legend = line(130, 274, 162, 274, { c: RED, w: 2.6 }) + LS(168, 278, '열에너지 흡수', { fill: RED }) + line(270, 274, 302, 274, { c: GRAY, w: 2.6, dash: '7 4' }) + LS(308, 278, '열에너지 방출', { fill: GRAY });
  return cycle({ w: 480, h: 284, bw: 104, bh: 92, colors, dashes, legend, nodes: [node('s'), node('l'), node('g')], names: { ab: '융해', ba: '응고', ac: '승화(고체→기체)', ca: '승화(기체→고체)', bc: '기화', cb: '액화' } });
};
const c3Use = () => {
  let o = '';
  [['fish-ice', '얼음 위에 놓은 생선'], ['ice-branch', '물을 뿌려 얼린 과일나무'], ['iron', '스팀다리미']].forEach(([n, t], i) => {
    o += img(n, 4 + i * 160, 2, 152, 108).g + L(80 + i * 160, 128, t);
  });
  return svg(480, 136, o);
};

// ── 단원 지도
const map = ({ blank = false, answer = false } = {}) => {
  const W = 480;
  let o = '';
  const chip = (x, y, w, t, fill = '#fff') => rect(x, y, w, 24, fill, `rx="7" stroke="${C.ink}" stroke-width="1.2"`) + L(x + w / 2, y + 16.5, t, { size: 12.5 });
  const slot = (x, y, w, mark, ans) => blank
    ? rect(x, y, w, 24, '#fff', `rx="7" stroke="${C.ink}" stroke-width="1.4" stroke-dasharray="${answer ? '' : '4 3'}"`) + (answer ? L(x + w / 2, y + 16.5, ans, { size: 12.5, fill: RED }) : L(x + w / 2, y + 17, mark, { size: 13 }))
    : chip(x, y, w, ans, '#fdf3d8');
  o += rect(158, 4, 164, 30, C.ink, 'rx="9"') + L(240, 24, '물질을 이루는 입자', { size: 13.5, fill: '#fff' });
  const heads = [[80, '① 스스로 운동'], [240, '② 세 가지 상태'], [400, '③ 열에너지']];
  heads.forEach(([x, t]) => { o += line(240, 34, x, 52, { w: 1.2 }) + chip(x - 66, 52, 132, t, '#e7f0e6'); });
  // ① 확산·증발
  o += line(80, 76, 80, 90) + chip(14, 90, 62, '확산') + slot(84, 90, 62, '㉠', '증발') + line(45, 90, 115, 90);
  // ② 상태와 상태 변화
  o += line(240, 76, 240, 90) + chip(180, 90, 120, '고체·액체·기체') + line(240, 114, 240, 128) + chip(196, 128, 88, '상태 변화', '#e7f0e6');
  o += line(240, 152, 240, 162) + line(202, 162, 278, 162);
  o += chip(172, 168, 62, '융해') + chip(246, 168, 62, '응고') + chip(172, 198, 62, '기화') + slot(246, 198, 62, '㉡', '액화') + chip(209, 228, 62, '승화');
  // ③ 흡수·방출
  o += line(400, 76, 400, 90);
  const grp = (y, a, b) => rect(330, y, 142, 44, '#fff', `rx="7" stroke="${C.ink}" stroke-width="1.2"`) + L(401, y + 18, a, { size: 12 }) + L(401, y + 35, b, { size: 12 });
  o += grp(90, '융해·기화·', '승화(고체→기체)') + arr(400, 135, 400, 151) + LS(408, 147, '열에너지', { size: 12 }) + slot(368, 153, 64, '㉢', '흡수');
  o += grp(196, '응고·액화·', '승화(기체→고체)') + arr(400, 241, 400, 257) + LS(408, 253, '열에너지', { size: 12 }) + chip(368, 259, 64, '방출');
  // 정리 쪽 맨 끝 표의 아래 여백 때문에 몇 px 넘치는 것을 없앤다(공용 CSS는 고치지 않는다).
  return svg(W, 290, '<style>.tb-sum2 > .tb-self:last-child { margin-bottom: 0; }</style>' + o);
};

export const FIGC = { c1Ink, c1Model, c1HotCold, c1EvapModel, c1Scale, c1Life, c2Three, c2Syringe, c2Model, c2Cycle, c2Examples, c2Particle, c2MassVol, c3Heat, c3Cool, c3Particle, c3Flow, c3Use, map };
