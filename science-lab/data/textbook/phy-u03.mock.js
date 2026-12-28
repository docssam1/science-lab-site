// phy-u03 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg, r1, fitQ, fitBig, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, dim, graph,
  lensShape, ray, spectrum, cell, diode, bulb, wire, acSrc } from './phy-u03.fig-lib.js';

const tb = (head, ...rows) => ({ head, rows });
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const DASH = { c: C.soft, w: 1, dash: '4 3' };
const head = (x, y, s, o = {}) => T(x, y, s, { size: 12.5, halo: '', ...o });

// 1. 이중 슬릿: 스크린 위치에 따른 밝기
const mk1 = () => {
  const one = (y0, name, sp, c) => {
    const x0 = 60, k = 26; let o = A(x0 - 10, y0, 340, y0, { w: 1.2, head: 7 }) + A(x0, y0, x0, y0 - 62, { w: 1.2, head: 7 });
    const pts = []; for (let x = 0; x <= 10.01; x += 0.1) pts.push([x0 + x * k, y0 - 46 * Math.cos(Math.PI * x / sp) ** 2]);
    o += poly(pts, { c, w: 2.2 }) + TE(x0 - 6, y0 - 54, '밝기', { size: 12 }) + TS(x0 + 8, y0 - 58, name, { size: 13 });
    for (const v of [0, 2, 4, 6, 8, 10]) o += line(x0 + v * k, y0, x0 + v * k, y0 + 4, { w: 1 }) + T(x0 + v * k, y0 + 17, `${v}`, { size: 12, w: 600 });
    return o + TS(330, y0 + 17, 'x(mm)', { size: 12 });
  };
  return svg(380, 196, one(76, '(가)', 3, RED) + one(170, '(나)', 2, GRN));
};
// 2. 마주 오는 삼각형 파동
const mk2 = () => {
  const x0 = 46, k = 30, y = 92, X = m => x0 + m * k, Y = v => y - v * 24;
  let o = A(x0 - 6, y, X(10) + 14, y, { w: 1.2, head: 7 }) + A(x0, y + 40, x0, 14, { w: 1.2, head: 7 }) + TS(x0 + 8, 18, '변위(cm)', { size: 12 }) + TS(X(10) + 6, y + 17, 'x(m)', { size: 12 });
  for (let m = 1; m <= 10; m++) o += line(X(m), y, X(m), y + 4, { w: 1 }) + T(X(m), y + 37, `${m}`, { size: 11.5, w: 600 });
  for (const v of [2, 1, -1]) o += line(x0, Y(v), X(10), Y(v), { c: C.line, w: 0.7, dash: '3 4' }) + TE(x0 - 6, Y(v) + 4, v < 0 ? `−${-v}` : `${v}`, { size: 12 });
  o += poly([[X(1), Y(0)], [X(2), Y(2)], [X(3), Y(0)]], { c: BLUE, w: 2.8 }) + poly([[X(7), Y(0)], [X(8), Y(-1)], [X(9), Y(0)]], { c: RED, w: 2.8 });
  o += A(X(2.7), Y(1.6), X(3.9), Y(1.6), { c: BLUE, w: 2.2 }) + TS(X(2.9), Y(1.6) - 6, '1 m/s', { size: 12, fill: BLUE });
  o += A(X(7.3), Y(-2.5), X(6.1), Y(-2.5), { c: RED, w: 2.2 }) + TE(X(6), Y(-2.5) + 4, '1 m/s', { size: 12, fill: RED });
  return svg(380, 160, o);
};
// 4. 세 매질에서의 굴절
const mk4 = () => {
  const y1 = 62, y2 = 122, px = 120, qx = px + (y2 - y1) * Math.tan(Math.PI / 6);
  let o = rect(20, 6, 340, y1 - 6, '#f4f7fb') + rect(20, y1, 340, y2 - y1, '#cfe3f6') + rect(20, y2, 340, 62, '#fdf6e6') + line(20, y1, 360, y1, { w: 1.6 }) + line(20, y2, 360, y2, { w: 1.6 });
  const L1 = 66, L3 = 100, s45 = Math.SQRT1_2, s60 = Math.sin(Math.PI / 3);
  o += line(px, 10, px, y1 + 46, DASH) + line(qx, y2 - 46, qx, y2 + 52, DASH);
  o += ray([[px - L1 * s45, y1 - L1 * s45], [px, y1]], { c: '#d9433a', w: 2.4 }) + ray([[px, y1], [qx, y2]], { c: '#d9433a', w: 2.4 }) + ray([[qx, y2], [qx + L3 * s60, y2 + L3 * 0.5]], { c: '#d9433a', w: 2.4 });
  const arc = (cx, cy, R, a0, a1) => path(`M${r1(cx + R * Math.sin(a0))} ${r1(cy - R * Math.cos(a0))}A${R} ${R} 0 0 1 ${r1(cx + R * Math.sin(a1))} ${r1(cy - R * Math.cos(a1))}`, { w: 1.3 });
  o += arc(px, y1, 24, -Math.PI / 4, 0) + T(px - 15, y1 - 32, '45°', { size: 12.5, halo: '' });
  o += arc(px, y1, 24, Math.PI - Math.PI / 6, Math.PI) + T(px + 13, y1 + 45, '30°', { size: 12.5, halo: '', anchor: 'start' });
  o += arc(qx, y2, 20, Math.PI / 2 - Math.PI / 6, Math.PI) + T(qx + 14, y2 + 40, '60°', { size: 12.5, halo: '', anchor: 'start' });
  o += TS(30, 28, 'A', { size: 14 }) + TS(30, y1 + 36, 'B', { size: 14 }) + TS(30, y2 + 40, 'C', { size: 14 });
  return svg(380, 190, o);
};
// 6. 수소의 준위와 방출
const mk6 = () => {
  const Y = { 1: 168, 2: 92, 3: 54, 4: 26 }, E = { 1: '−13.6 eV', 2: '−3.40 eV', 3: '−1.51 eV', 4: '−0.85 eV' };
  let o = '';
  for (const n of [1, 2, 3, 4]) o += line(52, Y[n], 278, Y[n], { w: 1.8 }) + TE(46, Y[n] + 4, `n=${n}`, { size: 12, halo: '' }) + TS(286, Y[n] + 4, E[n], { size: 12, halo: '' });
  for (const [x, a, b, name] of [[106, 3, 2, 'a'], [166, 4, 2, 'b'], [226, 2, 1, 'c']]) o += A(x, Y[a], x, Y[b], { c: '#c2452d', w: 2.2, head: 8 }) + TS(x + 7, 78, name, { size: 14 });
  return svg(380, 180, o);
};
// 7. 두 반도체를 붙인 회로
const mk7 = () => {
  let o = rect(110, 22, 80, 46, '#dde9fa', `stroke="${C.ink}" stroke-width="1.3"`) + rect(190, 22, 80, 46, '#fde3df', `stroke="${C.ink}" stroke-width="1.3"`) + T(150, 50, '(가)', { size: 13.5, halo: '' }) + T(230, 50, '(나)', { size: 13.5, halo: '' });
  o += wire([[110, 45], [50, 45], [50, 122], [330, 122], [330, 45], [270, 45]]) + bulb(90, 122, '', { on: true, r: 13 }) + T(90, 148, '전구(켜짐)', { size: 12.5 });
  o += cell(230, 122, { plusRight: true, label: true });
  return svg(380, 154, o);
};
// 8. 온도에 따른 저항
const mk8 = () => {
  const G = graph({ x0: 52, y0: 166, w: 260, h: 122, xm: 10, ym: 10, xticks: [], yticks: [], xname: '온도', yname: '저항', grid: false });
  const X = G.X, Y = G.Y;
  let o = G.g + line(X(1), Y(2.4), X(9), Y(5), { c: BLUE, w: 2.8 }) + TS(X(9) + 6, Y(5) + 4, 'X', { size: 14, fill: BLUE });
  const pts = []; for (let t = 1.2; t <= 9.01; t += 0.2) pts.push([X(t), Y(10.8 / t)]);
  o += poly(pts, { c: RED, w: 2.8 }) + TS(X(9) + 6, Y(1.2) + 4, 'Y', { size: 14, fill: RED });
  return svg(360, 200, o);
};
// 9. 두 우주 정거장 사이를 나는 우주선
const mk9 = () => {
  const station = (x, n) => box(x - 14, 62, 28, 28, { fill: '#c9ced6', rx: 5 }) + line(x - 30, 76, x - 14, 76, { w: 3 }) + line(x + 14, 76, x + 30, 76, { w: 3 }) + T(x, 108, n, { size: 14 });
  let o = station(44, 'P') + station(336, 'Q');
  o += path('M150 66H196Q224 70 224 76Q224 82 196 86H150z', { fill: '#e9edf2', w: 1.4 }) + path('M150 66l10 0l-10 -9zM150 86l10 0l-10 9z', { fill: '#d2432f', w: 1 });
  o += A(232, 76, 284, 76, { w: 2.4 }) + T(258, 66, '0.8c', { size: 12.5 }) + T(186, 44, '우주선', { size: 12.5 });
  o += dim(44, 130, 336, 130, '8광년', { size: 13, below: true }) + T(190, 20, 'P, Q와 지구는 서로 정지해 있다', { size: 12.5 });
  return svg(380, 154, o);
};
// 10. 사진 공정의 단면
const mk10 = () => {
  const si = (x, y) => rect(x, y, 96, 22, '#8b95a8', `stroke="${C.ink}" stroke-width="1"`);
  const part = (x, y, xs, c) => xs.map(([a, b]) => rect(x + a, y, b - a, 10, c, `stroke="${C.ink}" stroke-width="1"`)).join('');
  const keep = [[12, 34], [62, 84]], full = [[0, 96]];
  const panel = (x, name, body) => box(x, 2, 122, 108, { fill: '#fdfbf6', c: C.line, rx: 8 }) + TS(x + 8, 19, name, { size: 12.5, halo: '' }) + body(x + 13, 70);
  let o = panel(2, '(가)', (x, y) => si(x, y + 10) + part(x, y, keep, '#e2a23c') + part(x, y - 10, keep, '#7ec27a'));
  o += panel(129, '(나)', (x, y) => si(x, y + 10) + part(x, y, full, '#e2a23c') + part(x, y - 10, full, '#7ec27a') + keep.map(([a, b]) => rect(x + a, y - 34, b - a, 6, '#23272e')).join('') + [6, 48, 90].map(u => A(x + u, y - 46, x + u, y - 14, { c: '#8a4fc4', w: 1.8, head: 6 })).join(''));
  o += panel(256, '(다)', (x, y) => si(x, y + 10) + part(x, y, full, '#e2a23c') + part(x, y - 10, keep, '#7ec27a'));
  [['#7ec27a', '감광액', 40], ['#e2a23c', '깎을 막', 140], ['#23272e', '마스크', 240]].forEach(([c, n, x]) => { o += rect(x, 122, 16, 10, c, `stroke="${C.ink}" stroke-width="1"`) + TS(x + 22, 132, n, { size: 12 }); });
  return svg(380, 138, o);
};
// 11. 속력에 따른 물질파 파장
const mk11 = () => {
  const G = graph({ x0: 52, y0: 168, w: 260, h: 124, xm: 10, ym: 10, xticks: [], yticks: [], xname: '속력', yname: '물질파 파장', grid: false });
  const X = G.X, Y = G.Y; let o = G.g;
  for (const [k, n, c] of [[18, 'A', BLUE], [7, 'B', RED]]) { const pts = []; for (let v = k / 9.4; v <= 9.01; v += 0.15) pts.push([X(v), Y(k / v)]); o += poly(pts, { c, w: 2.8 }) + TS(X(9) + 6, Y(k / 9) + 4, n, { size: 14, fill: c }); }
  return svg(360, 202, o);
};
// 12. 코팅한 렌즈의 반사율
const mk12 = () => {
  const x0 = 56, y0 = 140, X = nm => x0 + (nm - 400) / 300 * 260, Y = p => y0 - p * 24;
  let o = A(x0, y0, x0 + 286, y0, { w: 1.2, head: 7 }) + A(x0, y0, x0, 18, { w: 1.2, head: 7 }) + TS(x0 + 8, 22, '반사율(%)', { size: 12 }) + T(x0 + 250, y0 + 34, '파장(nm)', { size: 12 });
  for (const nm of [400, 550, 700]) o += line(X(nm), y0, X(nm), y0 + 4, { w: 1 }) + T(X(nm), y0 + 17, `${nm}`, { size: 12, w: 600 });
  for (const p of [1, 2, 3, 4]) o += TE(x0 - 7, Y(p) + 4, `${p}`, { size: 12 }) + line(x0 - 3, Y(p), x0, Y(p), { w: 1 });
  o += line(x0, Y(4), X(700), Y(4), { c: RED, w: 2.2, dash: '7 4' }) + TS(X(560), Y(4) - 7, '코팅하지 않음', { size: 12, fill: RED });
  const pts = []; for (let nm = 400; nm <= 700; nm += 5) pts.push([X(nm), Y(0.3 + 2.3 * ((nm - 550) / 150) ** 2)]);
  o += poly(pts, { c: BLUE, w: 2.8 }) + TS(X(590), Y(1.6), '코팅함', { size: 12, fill: BLUE }) + line(X(550), y0, X(550), Y(0.3), DASH);
  return svg(380, 180, o);
};

const BIG = new Set(['mk6', 'mk7', 'mk8', 'mk11', 'mk12']);
export const FIG = Object.fromEntries(Object.entries({ mk1, mk2, mk4, mk6, mk7, mk8, mk9, mk10, mk11, mk12 }).map(([k, f]) => [k, (BIG.has(k) ? fitBig : fitQ)(f)]));

export const MOCK = {
  label: '수능형',
  note: '수능 물리학의 자료 해석 형식으로 새로 만든 문제이다.',
  toc: '자료 해석 12문항',
  items: [
    { ix: ['T02', 'graph', 4, 'core'], q: `그림 (가), (나)는 같은 이중 슬릿 장치에서 서로 다른 색의 레이저를 비추었을 때 스크린의 위치 x에 따른 밝기이다. x = 0은 가운데 밝은 무늬이다. ${Q}`, fig: 'mk1', w: '96%',
      bogi: ['레이저의 파장은 (가)가 (나)보다 길다.', 'x = 6 mm인 곳은 (가), (나)에서 모두 밝다.', '(가)의 x = 4.5 mm인 곳에서 두 빛의 경로차는 파장의 1.5배이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4, wide: true,
      why: '무늬 간격이 (가) 3 mm, (나) 2 mm이므로 (가)의 파장이 길다. 6 mm는 3 mm의 2배이자 2 mm의 3배라 둘 다 밝다. 4.5 mm는 (가)의 간격의 1.5배이므로 경로차도 1.5파장이다.', wrong: [] },
    { ix: ['T01', 'graph', 4, 'core'], q: `그림은 시간 t = 0일 때 서로 마주 향해 1 m/s로 나아가는 두 삼각형 파동의 모습이다. ${Q}`, fig: 'mk2', w: '100%',
      bogi: ['t = 3 s일 때 x = 5 m의 변위는 +1 cm이다.', 't = 3 s일 때 x = 4.5 m의 변위는 +0.5 cm이다.', 't = 6 s일 때 x = 8 m의 변위는 +1 cm이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: 't = 3 s에 두 파동의 중심이 x = 5 m에서 만나 (+2) + (−1) = +1 cm이고, 중심에서 0.5 m 떨어진 곳은 (+1) + (−0.5) = +0.5 cm이다. t = 6 s에 x = 8 m는 (+2 cm) 파동만 지나는 곳이다.', wrong: ['ㄷ. 지나간 뒤에는 처음 모양 그대로이므로 +2 cm이다.'] },
    { ix: ['T05', 'table', 4, 'core'], q: `표는 볼록 렌즈 앞에 물체를 두고 상이 또렷하게 맺히도록 스크린을 옮긴 결과이다. ${Q}`,
      table: tb(['물체~렌즈(cm)', '15', '20', '30'], ['렌즈~스크린(cm)', '30', '20', '15']),
      bogi: ['렌즈의 초점 거리는 10 cm이다.', '물체가 15 cm에 있을 때 상의 크기는 물체의 2배이다.', '물체를 8 cm에 두어도 스크린에 상을 맺을 수 있다.'],
      choices: ['ㄱ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1, wide: true,
      why: '물체와 상의 거리가 같은 20 cm가 2F이므로 f = 10 cm이다. 물체가 15 cm에 있으면 상의 크기는 물체의 30 ÷ 15 = 2배이다.', wrong: ['ㄷ. 8 cm는 초점 안쪽이라 허상이 생기며 스크린에 맺히지 않는다.'] },
    { ix: ['T04', 'figure', 4, 'core'], q: '그림은 빛이 나란한 경계면을 지나 매질 A에서 B, C로 차례로 나아가는 모습이다. 매질 A, B, C를 빛의 속력이 큰 것부터 차례로 쓴 것은?', fig: 'mk4', w: '96%',
      choices: ['C, A, B', 'A, B, C', 'B, A, C', 'A, C, B', 'C, B, A'], a: 0,
      why: '법선과 이루는 각이 클수록 그 매질에서 속력이 크다. A 45°, B 30°, C 60°이므로 C, A, B의 차례이다.', wrong: [] },
    { ix: ['T07', 'table', 4, 'core'], q: `표는 금속 X, Y에 광자 에너지가 다른 빛을 비추어 얻은 광전자의 최대 운동 에너지이다. ‘—’는 전자가 나오지 않았다는 뜻이다. ${Q}`,
      table: tb(['광자 에너지(eV)', '3.0', '5.0'], ['X의 최대 운동 에너지(eV)', '0.8', '㉠'], ['Y의 최대 운동 에너지(eV)', '—', '1.5']),
      bogi: ['X의 일함수는 3.8 eV이다.', '㉠은 2.8이다.', 'Y의 일함수는 X의 일함수보다 크다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3, wide: true,
      why: 'X의 일함수는 3.0 − 0.8 = 2.2 eV이므로 ㉠ = 5.0 − 2.2 = 2.8이다. Y의 일함수는 5.0 − 1.5 = 3.5 eV이다.', wrong: ['ㄱ. 일함수는 광자 에너지에서 최대 운동 에너지를 뺀 2.2 eV이다.'] },
    { ix: ['T11', 'figure', 4, 'core'], q: `그림은 수소 원자의 에너지 준위와 전자의 이동 a, b, c를 나타낸 것이다. ${Q}`, fig: 'mk6', w: '94%',
      bogi: ['a에서 방출하는 빛은 가시광선이다.', '방출하는 빛의 진동수는 b에서가 a에서보다 크다.', 'c에서 방출하는 빛은 적외선이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: 'a(n = 3 → 2)는 1.89 eV의 빨간 빛, b(4 → 2)는 2.55 eV로 진동수가 더 크다.', wrong: ['ㄷ. c(2 → 1)는 10.2 eV의 자외선이다.'] },
    { ix: ['T13', 'figure', 4, 'core'], q: `그림은 p형 반도체와 n형 반도체인 (가), (나)를 붙여 전지와 전구에 이었을 때 전구가 켜진 모습이다. ${Q}`, fig: 'mk7', w: '92%',
      bogi: ['(가)는 p형 반도체이다.', '(나)에서 전류를 주로 나르는 것은 양공이다.', '전지의 방향을 반대로 하면 전구는 켜지지 않는다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3, wide: true,
      why: '전구가 켜졌으므로 순방향이다. 전지의 (+)극이 (나) 쪽에 이어졌으므로 (나)가 p형, (가)가 n형이다.', wrong: ['ㄱ. (가)는 (−)극에 이어진 n형이다.'] },
    { ix: ['T12', 'graph', 4, 'core'], q: `그림은 고체 X, Y의 온도에 따른 저항을 나타낸 것이다. X, Y는 각각 도체와 반도체 가운데 하나이다. ${Q}`, fig: 'mk8', w: '86%',
      bogi: ['X는 도체이다.', 'Y에서는 온도가 높을수록 전도띠의 전자가 많아진다.', '원자가 띠와 전도띠 사이의 띠틈은 Y에만 있다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4, wide: true,
      why: '온도가 높아질 때 저항이 커지는 X는 도체, 작아지는 Y는 반도체이다. 반도체는 열을 받은 전자가 띠틈을 넘어 늘어나며, 도체는 띠틈이 없다.', wrong: [] },
    { ix: ['T16', 'figure', 4, 'core'], q: `그림처럼 우주선이 지구에 대해 0.8c의 일정한 속력으로 우주 정거장 P에서 Q까지 간다. 8광년은 지구에서 잰 P와 Q 사이의 거리이다. ${Q}`, fig: 'mk9', w: '96%',
      bogi: ['우주선에서 잰 P와 Q 사이의 거리는 8광년보다 길다.', '지구에서 잰 P에서 Q까지 걸린 시간은 10년이다.', '우주선에서 잰 P에서 Q까지 걸린 시간은 10년보다 길다.'],
      choices: ['ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 0, wide: true,
      why: '지구에서는 8광년을 0.8c로 가므로 10년이 걸린다. 우주선에서는 거리가 수축되어 8광년보다 짧고, 걸린 시간(고유 시간)도 10년보다 짧다.', wrong: ['ㄱ. 움직이며 재면 거리가 짧아진다.', 'ㄷ. 우주선에서 잰 시간이 더 짧다.'] },
    { ix: ['T06', 'figure', 4, 'core'], q: '그림 (가)~(다)는 웨이퍼에 회로 무늬를 만드는 사진 공정의 세 단계를 순서와 관계없이 나타낸 단면이다. 순서대로 옳게 나열한 것은?', fig: 'mk10', w: '100%',
      choices: ['(가) → (나) → (다)', '(나) → (다) → (가)', '(나) → (가) → (다)', '(다) → (나) → (가)', '(다) → (가) → (나)'], a: 1,
      why: '마스크를 대고 빛을 쬔 뒤(나) 빛 받은 감광액을 녹여 내고(다), 드러난 막을 깎는다(가).', wrong: [] },
    { ix: ['T09', 'graph', 4, 'core'], q: `그림은 입자 A, B의 속력에 따른 물질파 파장을 나타낸 것이다. ${Q}`, fig: 'mk11', w: '86%',
      bogi: ['질량은 A가 B보다 크다.', '한 입자의 속력이 2배가 되면 물질파 파장은 [[1/2]]배가 된다.', '물질파 파장이 같을 때 속력은 A가 B보다 크다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3, wide: true,
      why: 'λ = h ÷ mv이다. 같은 속력에서 파장이 긴 A의 질량이 작다. 파장은 속력에 반비례하고, 파장이 같으면 mv가 같으므로 질량이 작은 A가 더 빠르다.', wrong: ['ㄱ. 파장이 긴 A의 질량이 더 작다.'] },
    { ix: ['T03', 'graph', 4, 'core'], q: `그림은 유리 렌즈에 얇은 막을 입히기 전과 후에 빛의 파장에 따른 반사율이다. 렌즈와 막은 빛을 흡수하지 않는다. ${Q}`, fig: 'mk12', w: '94%',
      bogi: ['550 nm의 빛은 막의 두 면에서 반사한 빛이 상쇄된다.', '코팅하면 400 nm 빛이 550 nm 빛보다 덜 반사된다.', '550 nm의 빛은 코팅한 뒤에 렌즈를 더 많이 지나간다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2, wide: true,
      why: '550 nm에서 반사율이 가장 낮으므로 두 반사광이 상쇄되며, 흡수가 없으므로 줄어든 반사만큼 더 많이 지나간다.', wrong: ['ㄴ. 400 nm의 반사율이 550 nm보다 높다.'] },
  ],
};
