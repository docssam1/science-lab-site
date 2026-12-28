// 화학 4단원 개념·탐구·융합 쪽 그림.
import { C, svg, T, TS, TE, line, poly, path, rect, box, circ, A, Q, graph, RED, BLUE, GRN, SHOTS, put, sub, sup, h3o, oh, h2o, lead, ion, beaker2, phBand, bars, stepBox, buretteZoom } from './chem-u04.fig-lib.js';

const CUP = '#e8f4fb', ACID = '#fdeeee', BASE = '#eaf1fd';
// 상자 안에 이온을 흩어 놓기
const scatter = (pts, k, r = 10) => pts.map(([x, y]) => ion(x, y, k, r)).join('');

// ── 개념 지도 ──
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['물과 pH', '#e8eefb', '#2f5fb0', ['물의 자동 이온화', ['25 ℃의 이온화 상수', `1.0×10${sup('−14')}`, '㉠'], 'pH = −log[H₃O⁺]', '지시약 · pH 미터']],
    ['몰 농도', '#e6f1ea', '#2e7d52', ['용질의 몰수', ['몰 농도의 분모', '용액의 부피', '㉡'], '부피 플라스크', `M${sub('1')}V${sub('1')} = M${sub('2')}V${sub('2')}`]],
    ['중화 반응', '#fbeedd', '#a85d16', ['구경꾼 이온', ['알짜 이온 반응식', `H${sup('+')}+OH${sup('−')}→H${sub('2')}O`, '㉢'], 'nMV = n′M′V′', '중화열']],
    ['중화 적정', '#f2e8f6', '#7b4a9a', ['뷰렛 · 피펫', ['농도를 아는 용액', '표준 용액', '㉣'], '종말점', '식초의 함량']],
  ];
  const w = 108, gap = 16;
  let o = '';
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 198, { fill, c, sw: 1.3, rx: 10 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="10"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, head, { size: 12.5, fill: '#fff', halo: '' });
    let y = 39;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it;
        o += box(x + 5, y, w - 10, 40, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 15, pre, { size: 10.5, w: 600, halo: '' });
        if (blank) o += box(cx - 46, y + 20, 92, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, y + 33, answer ? word : mark, { size: 11.5, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, y + 33, word, { size: 12, fill: c, halo: '' });
        y += 44;
      } else { o += box(x + 5, y, w - 10, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 22, it, { size: 11, halo: '' }); y += 38; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: C.soft, w: 2.4, head: 7 });
  });
  return svg(480, 202, o);
}

// ── 01 ──
// 물 분자 모형: 산소(빨강) + 수소(흰색). hs = 수소 방향(도)
const molW = (cx, cy, hs, { charge = '' } = {}) => {
  let o = '';
  for (const a of hs) { const r = a * Math.PI / 180; o += circ(cx + 19 * Math.cos(r), cy + 19 * Math.sin(r), 9.5, '#f4f6f8', `stroke="#6b7380" stroke-width="1.1"`) + T(cx + 19 * Math.cos(r), cy + 19 * Math.sin(r) + 3.8, 'H', { size: 9.6, halo: '' }); }
  o += circ(cx, cy, 16, '#e8574a', `stroke="#9d2c22" stroke-width="1.2"`) + T(cx, cy + 4.5, 'O', { size: 12.5, fill: '#fff', halo: '' });
  if (charge) o += T(cx + 27, cy - 22, charge, { size: 17, fill: RED });
  return o;
};
function auto() {
  let o = '';
  o += molW(52, 66, [35, 145]) + molW(160, 66, [35, 145]);
  o += T(106, 72, '+', { size: 18, fill: C.soft });
  o += Q(70, 80, 112, 22, 146, 54, { c: '#a85d16', w: 1.8, head: 8 }) + T(108, 24, `H${sup('+')} 이동`, { size: 12, fill: '#a85d16' });
  o += A(208, 60, 256, 60, { w: 1.6, head: 8 }) + A(256, 74, 208, 74, { w: 1.6, head: 8 });
  o += molW(322, 66, [35, 145, 270], { charge: '+' }) + molW(432, 66, [35], { charge: '−' });
  o += T(378, 72, '+', { size: 18, fill: C.soft });
  o += T(52, 128, h2o(), { size: 13 }) + T(160, 128, h2o(), { size: 13 }) + T(322, 128, h3o(), { size: 13, fill: RED }) + T(432, 128, oh(), { size: 13, fill: BLUE });
  o += T(232, 100, '평형', { size: 11, fill: C.soft });
  return svg(480, 138, o);
}
// 25 ℃ 세 용액의 [H3O+]·[OH-] (로그 눈금)
function kw() {
  const y0 = 196, top = 30, u = (y0 - top) / 14, Y = e => y0 - (14 + e) * u;
  let o = '';
  for (let e = -14; e <= 0; e += 1) o += line(62, Y(e), 462, Y(e), { c: e % 2 ? '#efe9db' : '#e0d8c6', w: 0.9 });
  for (let e = -14; e <= 0; e += 2) o += TE(58, Y(e) + 4, e === 0 ? '1' : `10${sup('−' + (-e))}`, { size: 11.5, w: 600 });
  o += line(62, top - 4, 62, y0, { w: 1.4 }) + line(62, y0, 466, y0, { w: 1.4 }) + TS(4, 14, '농도(M)', { size: 11.5 });
  const groups = [['0.010 M HCl', '산성', -2, -12], ['순수한 물', '중성', -7, -7], ['0.010 M NaOH', '염기성', -12, -2]];
  groups.forEach(([name, kind, h, b], i) => {
    const cx = 132 + i * 132;
    for (const [e, c, dx] of [[h, '#e8574a', -19], [b, '#4a86d8', 19]]) {
      o += rect(cx + dx - 15, Y(e), 30, y0 - Y(e), c, `stroke="${C.ink}" stroke-width=".9"`) + T(cx + dx, Y(e) - 5, `10${sup('−' + (-e))}`, { size: 11.5 });
    }
    o += T(cx, y0 + 16, name, { size: 12 }) + T(cx, y0 + 32, `(${kind})`, { size: 11.5, fill: C.soft });
  });
  o += line(62, Y(-7), 466, Y(-7), { c: GRN, w: 1.3, dash: '5 4' });
  o += box(262, 2, 14, 11, { fill: '#e8574a', sw: 0.9, rx: 2 }) + TS(280, 12, `[${h3o()}]`, { size: 12 }) + box(346, 2, 14, 11, { fill: '#4a86d8', sw: 0.9, rx: 2 }) + TS(364, 12, `[${oh()}]`, { size: 12 });
  return svg(480, 236, o);
}
// pH 띠와 생활 속 물질
function phbar() {
  const x0 = 20, w = 440, d = w / 15, X = p => x0 + (p + 0.5) * d;
  let o = phBand(x0, 46, w, 28);
  const up = [['위액 약 2', 2], ['커피 약 5', 5], ['혈액 7.4', 7.4], ['비눗물 약 10', 10], ['하수구 세정제 13', 13]];
  up.forEach(([s, p]) => { o += line(X(p), 36, X(p), 46, { c: C.soft, w: 1 }) + T(X(p), 30, s, { size: 11.5 }); });
  const down = [['레몬즙 약 2', 2, 0], ['식초 약 3', 3, 1], ['우유 약 6.6', 6.6, 0], ['바닷물 8.1', 8.1, 1], ['제산제 약 10', 10, 0]];
  down.forEach(([s, p, r]) => { const y = 90 + r * 17; o += line(X(p), 74, X(p), y - 11, { c: C.soft, w: 1 }) + T(X(p), y, s, { size: 11.5 }); });
  o += A(X(5.6), 132, X(0), 132, { c: RED, w: 2.2 }) + T(X(2.6), 150, '산성이 강해짐', { size: 12, fill: RED });
  o += A(X(8.4), 132, X(14), 132, { c: BLUE, w: 2.2 }) + T(X(11.4), 150, '염기성이 강해짐', { size: 12, fill: BLUE });
  o += T(X(7), 136, '중성', { size: 12, fill: GRN });
  o += TS(x0, 12, 'pH (25 ℃)', { size: 11.5 });
  return svg(480, 156, o);
}
// pH 미터와 만능 지시약
function phmeter() {
  const a = put.fit('ph', 0, 4, 226, 166), b = put.fit('univ', 234, 36, 244, 118);
  let o = a.g + b.g;
  const l = a.at('lcd');
  o += T(l[0], l[1] + 5, '4.00', { size: 14, halo: '' });
  const t1 = b.at('t1'), t4 = b.at('t4'), t7 = b.at('t7');
  o += T(t1[0] + 6, 176, '산성', { size: 12, fill: RED }) + T(t4[0], 176, '중성', { size: 12, fill: GRN }) + T(t7[0] - 4, 176, '염기성', { size: 12, fill: '#56369a' });
  o += A(t1[0] + 24, 172, t4[0] - 18, 172, { c: C.soft, w: 1.2, head: 7 }) + A(t4[0] + 18, 172, t7[0] - 28, 172, { c: C.soft, w: 1.2, head: 7 });
  o += T(113, 196, '(가)', { size: 12.5 }) + T(356, 196, '(나)', { size: 12.5 });
  return svg(480, 202, o);
}
// 10배씩 묽히기
function l1inq() {
  const s = put.fit('series', 2, 4, 296, 106);
  let o = s.g;
  const names = ['0.1 M', '0.01 M', '0.001 M', '0.0001 M'];
  const f = [1, 2, 3, 4].map(i => s.at('f' + i));
  f.forEach((p, i) => { o += T(p[0], 126, names[i], { size: 12.5 }); });
  for (let i = 0; i < 3; i++) { const x = (f[i][0] + f[i + 1][0]) / 2; o += A(x - 13, 62, x + 13, 62, { w: 1.5, head: 7 }) + T(x, 54, '10배', { size: 12 }); }
  return svg(300, 134, o);
}
function l1res() {
  const G = graph({ x0: 44, y0: 188, w: 196, h: 154, xlo: -4.5, xm: -0.5, ym: 14, xticks: [-4, -3, -2, -1], yticks: [0, 2, 4, 7, 10, 12, 14], yname: 'pH', xfmt: v => `10${sup('−' + (-v))}` });
  let o = G.g + T(142, 228, '몰 농도(M)', { size: 12.5 });
  o += line(G.X(-4.5), G.Y(7), G.X(-0.5), G.Y(7), { c: GRN, w: 1.3, dash: '5 4' }) + TS(G.X(-0.5) + 4, G.Y(7) + 4, '중성', { size: 12, fill: GRN });
  for (const [pts, c] of [[[[-4, 4], [-3, 3], [-2, 2], [-1, 1]], RED], [[[-4, 10], [-3, 11], [-2, 12], [-1, 13]], BLUE]]) {
    o += poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c, w: 2.4 });
    pts.forEach(([x, y]) => { o += circ(G.X(x), G.Y(y), 3.6, c); });
  }
  o += TS(G.X(-1) + 8, G.Y(1) + 2, '염산', { size: 12.5, fill: RED }) + TS(G.X(-1) + 8, G.Y(13) + 4, 'NaOH', { size: 12.5, fill: BLUE });
  return svg(300, 236, o);
}
// ── 02 ──
// 몰 농도: 입자 하나 = 0.1 mol
function molar() {
  let o = '';
  const panel = (x, name, lv, pts, vol, conc) => {
    o += beaker2(x, 24, 104, 108, { lv, fill: CUP }) + scatter(pts.map(([a, b]) => [x + a, 24 + b]), 'X', 9) + TE(x - 6, 24 + 108 * (1 - lv) + 4, vol, { size: 12 });
    o += T(x + 52, 14, name, { size: 12.5 }) + T(x + 52, 152, conc, { size: 13.5, fill: '#2e7d52' });
  };
  panel(50, '(가)', 0.9, [[30, 40], [72, 80]], '1 L', '0.20 M');
  panel(212, '(나)', 0.9, [[28, 34], [70, 52], [36, 78], [78, 90]], '1 L', '0.40 M');
  panel(372, '(다)', 0.45, [[30, 82], [74, 90]], '0.5 L', '0.40 M');
  return svg(480, 160, o);
}
// 용액 만드는 순서
function prepflow() {
  const s = put.fit('prep', 70, 0, 340, 150);
  let o = s.g;
  const st = [['비커에서 녹이기'], ['플라스크에 옮기고', '씻은 물까지 넣기'], ['눈금선까지', '증류수 채우기'], ['마개를 막고', '뒤집어 섞기']];
  st.forEach((t, i) => { const x = 4 + i * 121; o += stepBox(x, 158, 108, 60, i + 1, t); if (i < 3) o += A(x + 109, 188, x + 120, 188, { c: C.soft, w: 2, head: 7 }); });
  return svg(480, 222, o);
}
// 묽히기
function dilute() {
  let o = '';
  o += beaker2(42, 36, 100, 104, { lv: 0.3, fill: CUP });
  o += scatter([[60, 122], [78, 134], [96, 122], [114, 134], [128, 120], [62, 136]], 'X', 7);
  o += beaker2(316, 36, 120, 104, { lv: 0.92, fill: '#f2f9fd' });
  o += scatter([[338, 62], [398, 74], [362, 100], [420, 104], [340, 128], [396, 130]], 'X', 7);
  o += A(170, 96, 286, 96, { w: 2.4, head: 11 }) + T(228, 82, '증류수를 더함', { size: 12.5, fill: '#2a80b8' });
  o += T(228, 118, '입자 수 6개 그대로', { size: 12, fill: C.soft });
  o += T(92, 160, `M${sub('1')} V${sub('1')}`, { size: 14 }) + T(376, 160, `M${sub('2')} V${sub('2')}`, { size: 14 });
  o += box(178, 138, 100, 30, { fill: '#fff9e8', c: '#a85d16', sw: 1.2, rx: 8 }) + T(228, 158, `M${sub('1')}V${sub('1')} = M${sub('2')}V${sub('2')}`, { size: 13, halo: '' });
  o += T(92, 24, '처음 용액', { size: 12.5 }) + T(376, 24, '묽힌 용액', { size: 12.5 });
  return svg(480, 176, o);
}
// 퍼센트 농도 → 몰 농도
function convert() {
  let o = '';
  const b = [['용액의 부피', '1 L = 1000 mL'], ['용액의 질량', '1180 g'], ['HCl의 질량', '430.7 g'], ['HCl의 몰수', '11.8 mol']];
  const op = ['×1.18', '×0.365', '÷36.5'];
  b.forEach(([h, v], i) => {
    const x = 2 + i * 126;
    o += box(x, 30, 96, 52, { fill: i === 3 ? '#e6f1ea' : '#fff', c: '#2e7d52', sw: 1.2, rx: 9 }) + T(x + 48, 50, h, { size: 11.5, fill: C.soft, halo: '' }) + T(x + 48, 70, v, { size: 12.5, halo: '' });
    if (i < 3) o += A(x + 97, 56, x + 125, 56, { w: 1.8, head: 8 }) + T(x + 111, 22, op[i], { size: 12, fill: '#a85d16' });
  });
  o += T(426, 104, '11.8 M', { size: 14, fill: RED }) + A(426, 84, 426, 89, { w: 1.6, head: 6 });
  return svg(480, 110, o);
}
// 용액 만드는 기구
function l2inq() {
  const v = put.fit('volflask', 2, 22, 84, 140), p = put.fit('pipette', 98, 8, 44, 156);
  let o = v.g + p.g;
  o += T(v.at('c')[0], 180, '부피 플라스크', { size: 12 }) + T(p.at('c')[0] + 6, 196, '피펫', { size: 12 });
  const m = v.at('mark');
  o += lead(m, 62, m[1] - 14, '눈금선', { size: 12 });
  const cx = 226, cy = 92;
  o += circ(cx, cy, 66, '#fff', `stroke="${C.soft}" stroke-width="1.4" stroke-dasharray="4 3"`);
  o += rect(cx - 28, cy + 2, 56, 48, '#cfe6f6') + path(`M${cx - 27} ${cy - 10}Q${cx} ${cy + 14} ${cx + 27} ${cy - 10}V${cy + 6}H${cx - 27}z`, { fill: '#cfe6f6', c: 'none', w: 0 });
  o += path(`M${cx - 27} ${cy - 10}Q${cx} ${cy + 14} ${cx + 27} ${cy - 10}`, { c: '#2f6f99', w: 1.8 });
  o += line(cx - 28, cy - 46, cx - 28, cy + 50, { w: 1.8 }) + line(cx + 28, cy - 46, cx + 28, cy + 50, { w: 1.8 });
  o += line(cx - 40, cy + 2, cx + 40, cy + 2, { c: RED, w: 1.6 }) + T(cx, cy + 30, '눈금선', { size: 12, fill: RED });
  o += T(cx, 180, '액면의 가장 아랫부분을', { size: 12 }) + T(cx, 196, '눈금선에 맞춘다', { size: 12 });
  return svg(300, 204, o);
}
// ── 03 ──
function neut() {
  let o = '';
  const cup = (x, w, title) => { o += box(x, 30, w, 100, { fill: CUP, c: C.ink, sw: 1.3, rx: 8 }) + T(x + w / 2, 20, title, { size: 12.5 }); };
  cup(8, 118, '염산'); cup(154, 118, 'NaOH 수용액'); cup(318, 154, '섞은 용액');
  o += scatter([[34, 56], [86, 72], [50, 108]], 'H') + scatter([[72, 48], [104, 108], [36, 84]], 'Cl');
  o += scatter([[180, 56], [232, 72], [196, 108]], 'Na') + scatter([[218, 48], [250, 108], [182, 84]], 'OH');
  o += scatter([[348, 56], [420, 50], [384, 112]], 'Na') + scatter([[386, 56], [448, 84], [346, 108]], 'Cl') + scatter([[366, 84], [414, 86], [438, 114]], 'W', 13);
  o += T(140, 86, '+', { size: 18, fill: C.soft }) + A(280, 80, 312, 80, { w: 2.2, head: 9 });
  o += T(240, 156, `H${sup('+')} + OH${sup('−')} → H${sub('2')}O  (Na${sup('+')}, Cl${sup('−')}은 그대로 남는다)`, { size: 12.5 });
  return svg(480, 168, o);
}
function amount() {
  let o = '';
  o += box(8, 34, 160, 104, { fill: ACID, c: C.ink, sw: 1.3, rx: 8 }) + box(232, 34, 240, 104, { fill: BASE, c: C.ink, sw: 1.3, rx: 8 });
  o += T(88, 22, `0.10 M H${sub('2')}SO${sub('4')} 10 mL`, { size: 12.5 }) + T(352, 22, '0.10 M NaOH 20 mL', { size: 12.5 });
  o += scatter([[36, 62], [76, 108], [120, 62], [148, 104]], 'H') + [[58, 82], [128, 92]].map(([x, y]) => ion(x, y, 'X', 14, `SO${sub('4')}${sup('2−')}`)).join('');
  o += scatter([[262, 62], [330, 106], [398, 60], [446, 100]], 'OH') + scatter([[300, 72], [368, 70], [268, 112], [420, 118]], 'Na');
  o += T(200, 92, '↔', { size: 20, fill: C.soft });
  o += box(60, 148, 360, 26, { fill: '#fff9e8', c: '#a85d16', sw: 1.2, rx: 8 }) + T(240, 166, `H${sup('+')} 4개  =  OH${sup('−')} 4개 → 완전 중화`, { size: 13, halo: '' });
  return svg(480, 178, o);
}
function ioncount() {
  const G = graph({ x0: 62, y0: 212, w: 340, h: 176, xm: 32, ym: 3.4, xticks: [0, 10, 20, 30], yticks: [0, 1, 2, 3], yname: '이온의 몰수(mmol)' });
  let o = G.g + T(232, 250, '넣은 NaOH 수용액의 부피(mL)', { size: 12 });
  const P = a => a.map(([x, y]) => [G.X(x), G.Y(y)]);
  o += poly(P([[0, 2], [30, 2]]), { c: '#2e8b47', w: 2.6 });
  o += poly(P([[0, 0], [30, 3]]), { c: '#c48a12', w: 2.6 });
  o += poly(P([[0, 2], [20, 0], [30, 0]]), { c: '#d93a2b', w: 2.6 });
  o += poly(P([[0, 0], [20, 0], [30, 1]]), { c: BLUE, w: 2.6, dash: '7 5' });
  o += TS(G.X(30) + 6, G.Y(3) + 4, `Na${sup('+')}`, { size: 13, fill: '#8a6110' }) + TS(G.X(30) + 6, G.Y(2) + 4, `Cl${sup('−')}`, { size: 13, fill: '#23703a' }) + TS(G.X(30) + 6, G.Y(1) + 4, `OH${sup('−')}`, { size: 13, fill: BLUE });
  o += T(G.X(4.4), G.Y(1.9), `H${sup('+')}`, { size: 13, fill: '#b32b1f' });
  o += line(G.X(20), G.Y(0), G.X(20), G.Y(2.9), { c: C.soft, w: 1.1, dash: '3 4' }) + T(G.X(20), G.Y(3.05), '중화점', { size: 12, fill: C.soft });
  return svg(480, 256, o);
}
const tempGraph = (pts, peak, { x0 = 58, w = 370, xm = 100, ticks, ylo = 21, ym = 30, yt = [22, 24, 26, 28, 30], xname }) => {
  const G = graph({ x0, y0: 188, w, h: 156, xm, ylo, ym, xticks: ticks, yticks: yt, yname: '최고 온도(℃)' });
  let o = G.g + T(x0 + w / 2, 228, xname, { size: 12 });
  o += poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c: RED, w: 2.4 });
  pts.forEach(([x, y]) => { o += circ(G.X(x), G.Y(y), 3.8, RED); });
  if (peak != null) o += line(G.X(peak), G.Y(ylo), G.X(peak), G.Y(29), { c: C.soft, w: 1.1, dash: '3 4' }) + T(G.X(peak), G.Y(29.3), '중화점', { size: 12, fill: C.soft });
  return { o, G };
};
function heat() {
  const { o } = tempGraph([[0, 22], [20, 24.7], [40, 27.4], [50, 28.8], [60, 27.4], [80, 24.7], [100, 22]], 50, { ticks: [0, 20, 40, 50, 60, 80, 100], xname: '염산의 부피(mL) — NaOH 수용액은 (100 − 염산) mL' });
  return svg(480, 234, o);
}
function l3res() {
  const list = [['(가)', 0.02, '#7fa9e0'], ['(나)', 0.04, '#7fa9e0'], ['(다)', 0.05, '#6fbd84'], ['(라)', 0.04, '#e9a43f'], ['(마)', 0.02, '#e9a43f']];
  const o = bars({ x0: 48, y0: 164, w: 240, h: 126, list, max: 0.06, ticks: [0.02, 0.04, 0.06], yname: '생성된 물(mol)', size: 12.5 });
  return svg(300, 188, o);
}
// ── 04 ──
function titr() {
  const s = put.fit('titration', 90, 6, 190, 348);
  let o = s.g;
  const b = s.at('burette'), lv = s.at('level'), ck = s.at('cock'), fl = s.at('flask'), tl = s.at('tile'), cl = s.at('clamp');
  o += lead(b, 258, b[1] + 8, '뷰렛', { size: 13 });
  o += lead(lv, 258, lv[1] - 4, 'NaOH 표준 용액', { size: 13 });
  o += lead(ck, 258, ck[1], '콕', { size: 13 });
  o += lead(fl, 270, fl[1] - 12, '삼각 플라스크', { size: 13 }) + TS(270, fl[1] + 5, '(미지 산 + 지시약)', { size: 12 });
  o += lead(tl, 270, tl[1] - 2, '흰 종이·타일', { size: 12 });
  o += lead(cl, 110, cl[1] - 6, '스탠드 집게', { size: 12, anchor: 'end' });
  return svg(390, 360, o);
}
function flow() {
  let o = '';
  const st = [['피펫으로', '염산 옮기기'], ['지시약', '2~3방울'], ['뷰렛에 NaOH,', '처음 눈금'], ['흔들며', '조금씩 넣기'], ['옅은 붉은색에서', '눈금 읽기']];
  st.forEach((t, i) => { const x = 2 + i * 96.4; o += stepBox(x, 4, 88, 66, i + 1, t); if (i < 4) o += A(x + 89, 37, x + 96, 37, { c: C.soft, w: 2, head: 6 }); });
  const s = put.fit('endpoint', 62, 82, 356, 140);
  o += s.g;
  const names = [['무색', '(적정 전)'], ['옅은 붉은색', '(종말점)'], ['진한 붉은색', '(지나침)']];
  [1, 2, 3].forEach((i, k) => { const p = s.at('f' + i); o += T(p[0], 236, names[k][0], { size: 12.5, fill: k === 1 ? RED : C.ink }) + T(p[0], 253, names[k][1], { size: 11.5, fill: C.soft }); });
  return svg(480, 262, o);
}
function read() {
  let o = '';
  o += T(124, 18, '적정 전', { size: 13 }) + T(356, 18, '적정 후', { size: 13 });
  o += buretteZoom(110, 30, 150, 3.05, { label: '3.05 mL' }) + buretteZoom(342, 30, 150, 28.05, { label: '28.05 mL' });
  o += box(100, 192, 280, 28, { fill: '#fff9e8', c: '#a85d16', sw: 1.2, rx: 8 }) + T(240, 211, '넣은 부피 = 28.05 − 3.05 = 25.00 mL', { size: 13, halo: '' });
  return svg(480, 226, o);
}
function vin() {
  const s = put.fit('vinegar', 4, 4, 472, 176);
  let o = s.g;
  const r = s.at('raw'), d = s.at('dil'), f = s.at('flask');
  o += T(r[0], r[1] - 2, '식초', { size: 13, halo: '' });
  o += A(r[0] + 44, 70, d[0] - 46, 70, { w: 1.8, head: 8 }) + T((r[0] + d[0]) / 2, 60, '10배 묽힘', { size: 12 });
  o += A(d[0] + 46, 70, f[0] - 52, 70, { w: 1.8, head: 8 }) + T((d[0] + f[0]) / 2, 60, '20 mL 덜어', { size: 12 }) + T((d[0] + f[0]) / 2, 86, '적정', { size: 12 });
  o += T(r[0], 196, '식초 원액', { size: 12.5 }) + T(d[0], 196, '묽힌 식초', { size: 12.5 }) + T(f[0], 196, 'NaOH로 적정', { size: 12.5 });
  return svg(480, 204, o);
}
function l4inq() {
  let o = '';
  o += T(80, 18, '1회 처음 눈금', { size: 12.5 }) + T(220, 18, '1회 나중 눈금', { size: 12.5 });
  o += buretteZoom(66, 30, 124, 0.5, { w: 44, label: '0.50' }) + buretteZoom(206, 30, 124, 20.6, { w: 44, label: '20.60' });
  o += T(150, 176, '눈높이를 액면에 맞추고', { size: 12 }) + T(150, 193, '액면의 가장 아랫부분을 읽는다', { size: 12 });
  return svg(300, 200, o);
}
// ── 융합 읽기 ──
function steam() {
  let o = '';
  o += rect(0, 0, 480, 62, '#eef6fc') + rect(0, 62, 480, 138, '#bfe0f2') + line(0, 62, 480, 62, { c: '#2a80b8', w: 1.8 });
  const co2 = (x, y) => circ(x - 12, y, 6.5, '#e8574a') + circ(x + 12, y, 6.5, '#e8574a') + circ(x, y, 8, '#4a5058') + T(x, y + 3.6, 'C', { size: 9.5, fill: '#fff', halo: '' });
  o += co2(46, 26) + co2(96, 40) + co2(148, 22) + T(230, 30, `공기 중의 CO${sub('2')}`, { size: 13 });
  o += A(70, 46, 70, 84, { w: 2.2, head: 9 }) + T(122, 80, '바다에 녹음', { size: 12 });
  const bx = (x, y, w, t, fill = '#fff') => box(x, y, w, 28, { fill, c: '#2a80b8', sw: 1.2, rx: 8 }) + T(x + w / 2, y + 19, t, { size: 12.5, halo: '' });
  o += bx(16, 94, 132, `CO${sub('2')} + H${sub('2')}O → H${sub('2')}CO${sub('3')}`);
  o += bx(190, 94, 132, `H${sub('2')}CO${sub('3')} → H${sup('+')} + HCO${sub('3')}${sup('−')}`);
  o += bx(190, 146, 132, `H${sup('+')} + CO${sub('3')}${sup('2−')} → HCO${sub('3')}${sup('−')}`, '#fff3e0');
  o += A(149, 108, 188, 108, { w: 1.8, head: 8 }) + A(256, 123, 256, 144, { w: 1.8, head: 8 });
  o += path('M392 178q-26 -2 -30 -24q14 -26 44 -24q30 2 34 24q-4 22 -48 24z', { fill: '#f1dcc0', c: '#8a6a44', w: 1.4 });
  for (const dx of [-18, -6, 6, 18]) o += path(`M${402} 178q${dx * 0.6} -26 ${dx} -44`, { c: '#b08a5c', w: 1.1 });
  o += T(402, 194, '조개껍데기(탄산 칼슘)', { size: 11.5 });
  o += A(324, 160, 356, 160, { c: RED, w: 1.8, head: 8, dash: '5 4' }) + T(256, 193, '껍데기 재료가 줄어듦', { size: 12, fill: RED });
  return svg(480, 200, o);
}

export const FIGC = { map, auto, kw, phbar, phmeter, l1inq, l1res, molar, prepflow, dilute, convert, l2inq, neut, amount, ioncount, heat, l3res, titr, flow, read, vin, l4inq, steam };
export { tempGraph };
