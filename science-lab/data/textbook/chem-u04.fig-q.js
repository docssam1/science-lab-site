// 화학 4단원 문항 그림. 좁은 단에서도 글자 크기가 같도록 fitQ로 감싼다. 그림에 답을 적지 않는다.
import { C, svg, T, TS, TE, line, poly, path, rect, box, circ, A, graph, fitQ, RED, BLUE, GRN, put, sup, h3o, oh, ion, beaker2, phBand, buretteZoom } from './chem-u04.fig-lib.js';
import { tempGraph } from './chem-u04.fig-c.js';

const CUP = '#e8f4fb';
const scatter = (pts, k, r = 10) => pts.map(([x, y]) => ion(x, y, k, r)).join('');
// 이온 모형이 든 상자
const cup = (x, y, w, h, title, body) => box(x, y, w, h, { fill: CUP, sw: 1.3, rx: 8 }) + T(x + w / 2, y - 8, title, { size: 13 }) + body;

function qPh() {
  const x0 = 24, w = 340, d = w / 15, X = p => x0 + (p + 0.5) * d;
  let o = phBand(x0, 38, w, 26) + TS(x0, 16, 'pH', { size: 12 });
  for (const [n, p] of [['㉠', 3], ['㉡', 6], ['㉢', 9]]) o += A(X(p), 92, X(p), 66, { w: 2, head: 8 }) + circ(X(p), 104, 11, '#fff', `stroke="${C.ink}" stroke-width="1.3"`) + T(X(p), 108.5, n, { size: 13, halo: '' });
  return svg(380, 122, o);
}
// [H3O+]-[OH-] 관계
function qKw() {
  const G = graph({ x0: 62, y0: 232, w: 270, h: 200, xm: 4.4, ym: 4.4, xticks: [0, 1, 2, 3, 4], yticks: [0, 1, 2, 3, 4], yname: `[${oh()}] (×10${sup('−7')} M)` });
  let o = G.g;
  const pts = [];
  for (let x = 0.25; x <= 4.21; x += 0.05) pts.push([G.X(x), G.Y(1 / x)]);
  o += poly(pts, { c: C.ink, w: 2 });
  for (const [n, x, dx, dy] of [['A', 0.5, 14, 0], ['B', 1, 12, -6], ['C', 2.5, 4, -12]]) o += circ(G.X(x), G.Y(1 / x), 5, RED) + T(G.X(x) + dx, G.Y(1 / x) + dy + 4, n, { size: 14 });
  o += TE(380, 272, `[${h3o()}] (×10${sup('−7')} M)`, { size: 12.5 });
  return svg(390, 280, o);
}
function qBars() {
  const y0 = 196, top = 36, u = (y0 - top) / 14, Y = e => y0 - (14 + e) * u;
  let o = '';
  for (let e = -13; e <= -1; e += 2) o += line(62, Y(e), 372, Y(e), { c: '#e0d8c6', w: 0.9 }) + TE(58, Y(e) + 4, `10${sup('−' + (-e))}`, { size: 12, w: 600 });
  o += line(62, top, 62, y0, { w: 1.4 }) + line(62, y0, 376, y0, { w: 1.4 }) + TS(4, 20, '농도(M)', { size: 12 });
  [['(가)', -3, -11], ['(나)', -7, -7], ['(다)', -11, -3]].forEach(([n, h, b], i) => {
    const cx = 114 + i * 104;
    o += rect(cx - 31, Y(h), 30, y0 - Y(h), '#e8574a', `stroke="${C.ink}" stroke-width=".9"`) + rect(cx + 1, Y(b), 30, y0 - Y(b), '#4a86d8', `stroke="${C.ink}" stroke-width=".9"`) + T(cx, y0 + 18, n, { size: 13 });
  });
  o += box(196, 4, 14, 12, { fill: '#e8574a', sw: 0.9, rx: 2 }) + TS(215, 15, `[${h3o()}]`, { size: 12.5 }) + box(286, 4, 14, 12, { fill: '#4a86d8', sw: 0.9, rx: 2 }) + TS(305, 15, `[${oh()}]`, { size: 12.5 });
  return svg(390, 222, o);
}
// 눈금 읽는 눈의 위치
function tyEye() {
  let o = '';
  const x = 150, y = 100;
  o += rect(x - 26, y, 52, 70, '#cfe6f6') + path(`M${x - 25} ${y - 9}Q${x} ${y + 9} ${x + 25} ${y - 9}V${y + 4}H${x - 25}z`, { fill: '#cfe6f6', c: 'none', w: 0 });
  o += path(`M${x - 25} ${y - 9}Q${x} ${y + 9} ${x + 25} ${y - 9}`, { c: '#2f6f99', w: 2 });
  o += line(x - 26, 30, x - 26, 172, { w: 1.8 }) + line(x + 26, 30, x + 26, 172, { w: 1.8 }) + line(x - 26, 172, x + 26, 172, { w: 1.8 });
  for (let i = 0; i < 9; i++) o += line(x - 26, 40 + i * 15, x - (i % 2 ? 16 : 10), 40 + i * 15, { w: 1 });
  const eye = (ex, ey, n) => path(`M${ex - 15} ${ey}q15 -13 30 0q-15 13 -30 0z`, { fill: '#fff', w: 1.4 }) + circ(ex - 3, ey, 4.5, C.ink) + T(ex + 30, ey + 5, n, { size: 13 });
  const tx = x + 4, ty = y;
  for (const [ex, ey, n] of [[292, 44, '(가)'], [292, 100, '(나)'], [292, 158, '(다)']]) o += line(ex - 18, ey, tx, ty, { c: RED, w: 1.3, dash: '5 4' }) + eye(ex, ey, n);
  return svg(380, 180, o);
}
function qBeak() {
  let o = '';
  const panel = (x, w, h, name, pts, vol) => {
    const y = 150 - h;
    o += beaker2(x, y, w, h, { lv: 0.86, fill: CUP }) + scatter(pts.map(([a, b]) => [x + a, y + b]), 'X', 8) + T(x + w / 2, 172, name, { size: 13 }) + T(x + w / 2, 190, vol, { size: 12.5, fill: C.soft });
  };
  panel(14, 92, 106, '(가)', [[24, 40], [62, 54], [36, 78], [70, 88]], '1 L');
  panel(146, 74, 70, '(나)', [[22, 26], [50, 40], [30, 54]], '0.5 L');
  panel(256, 120, 126, '(다)', [[28, 40], [78, 34], [52, 68], [96, 74], [34, 100]], '2 L');
  return svg(390, 196, o);
}
function qMolG() {
  const G = graph({ x0: 62, y0: 190, w: 270, h: 156, xm: 1.1, ym: 0.45, xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [0, 0.1, 0.2, 0.3, 0.4], yname: '용질의 몰수(mol)' });
  let o = G.g + T(200, 232, '용액의 부피(L)', { size: 12.5 });
  o += line(G.X(0), G.Y(0), G.X(1), G.Y(0.4), { c: RED, w: 2.4 }) + line(G.X(0), G.Y(0), G.X(1), G.Y(0.1), { c: BLUE, w: 2.4 });
  o += TS(G.X(1) + 8, G.Y(0.4) + 5, 'A', { size: 14, fill: RED }) + TS(G.X(1) + 8, G.Y(0.1) + 5, 'B', { size: 14, fill: BLUE });
  return svg(380, 240, o);
}
function qDil() {
  let o = '';
  const P = (x, y, list) => scatter(list.map(([a, b]) => [x + a, y + b]), 'X', 7);
  o += beaker2(20, 60, 84, 100, { lv: 0.3, fill: CUP }) + P(20, 60, [[16, 80], [32, 90], [48, 78], [64, 92], [26, 94], [72, 78], [54, 94], [40, 76]]);
  o += beaker2(246, 34, 120, 126, { lv: 0.9, fill: '#f2f9fd' }) + P(246, 34, [[20, 34], [76, 30], [48, 56], [100, 60], [24, 82], [66, 90], [98, 104], [38, 112]]);
  o += A(130, 100, 224, 100, { w: 2.4, head: 11 }) + T(177, 88, '증류수', { size: 13 });
  o += T(62, 184, '(가) 100 mL', { size: 13 }) + T(306, 184, '(나) 400 mL', { size: 13 });
  return svg(390, 192, o);
}
function tyIon() {
  let o = cup(14, 28, 164, 118, '염산', scatter([[44, 56], [130, 60], [70, 112], [150, 116]], 'H') + scatter([[84, 56], [46, 90], [106, 98], [148, 84]], 'Cl'));
  o += cup(212, 28, 164, 118, 'NaOH 수용액', scatter([[242, 58], [316, 66], [276, 112]], 'Na') + scatter([[282, 52], [350, 98], [240, 104]], 'OH'));
  o += T(195, 92, '+', { size: 20, fill: C.soft });
  return svg(390, 154, o);
}
function tyIon2() {
  const o = cup(50, 28, 200, 124, '섞은 용액', scatter([[80, 60], [138, 82], [196, 58], [224, 118]], 'Na') + scatter([[112, 118], [170, 122]], 'Cl') + scatter([[86, 96], [222, 82]], 'OH') + scatter([[140, 46], [176, 96]], 'W', 13));
  return svg(300, 160, o);
}
function qIons() {
  const o = cup(50, 28, 200, 124, '섞은 용액', scatter([[80, 60], [196, 62]], 'Na') + scatter([[120, 116], [222, 112], [138, 52]], 'Cl') + scatter([[94, 94]], 'H') + scatter([[168, 90], [184, 128]], 'W', 13));
  return svg(300, 160, o);
}
function qMix() {
  let o = cup(14, 28, 160, 118, '(가) 염산 10 mL', scatter([[42, 56], [126, 58], [70, 112], [148, 112]], 'H') + scatter([[84, 56], [44, 90], [108, 96], [146, 82]], 'Cl'));
  o += cup(214, 28, 160, 118, '(나) NaOH 수용액 10 mL', scatter([[250, 60], [320, 112]], 'Na') + scatter([[316, 56], [258, 108]], 'OH'));
  return svg(390, 154, o);
}
// 중화열
function tyHeat() {
  const { o } = tempGraph([[0, 22], [10, 25], [20, 28], [30, 26.5], [40, 25], [50, 23.5], [60, 22]], null, { w: 300, xm: 62, ticks: [0, 10, 20, 30, 40, 50, 60], xname: '염산의 부피(mL)', ylo: 21, ym: 29.5, yt: [22, 24, 26, 28] });
  return svg(390, 234, o);
}
function qHeat2() {
  const { o } = tempGraph([[0, 22], [10, 24], [20, 26], [30, 28], [40, 25], [50, 22]], null, { w: 300, xm: 52, ticks: [0, 10, 20, 30, 40, 50], xname: '염산의 부피(mL)', ylo: 21, ym: 29.5, yt: [22, 24, 26, 28] });
  return svg(390, 234, o);
}
function qHeat3() {
  const { o, G } = tempGraph([[0, 22], [20, 24.7], [50, 28.8], [80, 24.7], [100, 22]], null, { w: 300, xm: 104, ticks: [0, 20, 50, 80, 100], xname: '염산의 부피(mL)', ylo: 21, ym: 30, yt: [22, 24, 26, 28, 30] });
  let p = o;
  for (const [n, x, y, dx, dy] of [['A', 20, 24.7, -12, -6], ['B', 50, 28.8, 0, -10], ['C', 80, 24.7, 12, -6]]) p += T(G.X(x) + dx, G.Y(y) + dy, n, { size: 14 });
  return svg(390, 234, p);
}
// 이온 몰수 그래프(㉠~㉣)
function qIonG() {
  const G = graph({ x0: 62, y0: 200, w: 270, h: 164, xm: 32, ym: 3.4, xticks: [0, 10, 20, 30], yticks: [0, 1, 2, 3], yname: '이온의 몰수(mmol)' });
  let o = G.g + T(200, 240, '넣은 NaOH 수용액의 부피(mL)', { size: 12.5 });
  const P = a => a.map(([x, y]) => [G.X(x), G.Y(y)]);
  o += poly(P([[0, 2], [30, 2]]), { c: '#2e8b47', w: 2.4 }) + poly(P([[0, 2], [20, 0], [30, 0]]), { c: '#d93a2b', w: 2.4 });
  o += poly(P([[0, 0], [30, 3]]), { c: '#c48a12', w: 2.4 }) + poly(P([[0, 0], [20, 0], [30, 1]]), { c: BLUE, w: 2.4, dash: '7 5' });
  o += T(G.X(26.5), G.Y(2) - 7, '㉠', { size: 14 }) + T(G.X(5) + 4, G.Y(1.5) - 8, '㉡', { size: 14 }) + TS(G.X(30) + 6, G.Y(3) + 5, '㉢', { size: 14 }) + TS(G.X(30) + 6, G.Y(1) + 5, '㉣', { size: 14 });
  return svg(390, 248, o);
}
// 실험 기구
function tyTools() {
  const s = put.fit('tools', 2, 2, 386, 232);
  let o = s.g;
  for (const [n, a] of [['(가)', 'vol'], ['(나)', 'bur'], ['(다)', 'pip'], ['(라)', 'erl']]) { const p = s.at(a); o += T(p[0], 252, n, { size: 13 }); }
  return svg(390, 258, o);
}
function qBur() {
  let o = T(108, 16, '적정 전', { size: 13 }) + T(290, 16, '적정 후', { size: 13 });
  o += buretteZoom(108, 28, 150, 4.3) + buretteZoom(290, 28, 150, 22.3);
  return svg(380, 184, o);
}

const Q = { qPh, qKw, qBars, tyEye, qBeak, qMolG, qDil, tyIon, tyIon2, qIons, qMix, tyHeat, qHeat2, qHeat3, qIonG, tyTools, qBur };
export const FIGQ = Object.fromEntries(Object.entries(Q).map(([k, f]) => [k, fitQ(f, 330)]));
