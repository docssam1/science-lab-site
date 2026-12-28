// 화학 2단원 개념·탐구·정리 그림
import { C, svg, put, imgW, imgH, sub, sup, AT, ball, bond, model, lewis, lewisAtom, bracket, shell, dip, fitQ, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, graph } from './chem-u02.fig-lib.js';

// ── 개념 지도
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['결합의 전기적 성질', '#e6f1ea', '#2e7d52', ['액체·수용액 전도', ['결합에 관여하는 것은', '전자', '㉠'], '이온 결합·공유 결합', '전기 분해']],
    ['결합의 극성', '#e8eefb', '#2f5fb0', ['공유 전자쌍의 치우침', ['끌어당기는 정도는', '전기 음성도', '㉡'], 'δ⁺와 δ⁻', '쌍극자 모멘트']],
    ['분자의 구조', '#fbeedd', '#a85d16', ['루이스 전자점식', ['전자쌍은 서로', '반발', '㉢'], '직선·평면·정사면체', '삼각뿔·굽은 형']],
    ['구조와 성질', '#f2e8f6', '#7b4a9a', ['결합 쌍극자의 합', ['분자의 성질을 정하는', '극성', '㉣'], '끓는점·용해', '전기장 속 거동']],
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
        o += box(x + 6, y, w - 12, 40, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 15, pre, { size: 10.5, w: 600, halo: '' });
        if (blank) o += box(cx - 38, y + 20, 76, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, y + 33, answer ? word : mark, { size: 12, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, y + 33, word, { size: 12.5, fill: c, halo: '' });
        y += 44;
      } else { o += box(x + 6, y, w - 12, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 22, it, { size: 11, halo: '' }); y += 38; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: C.soft, w: 2.4, head: 7 });
  });
  return svg(480, 202, o);
}

// ── 01 ──
const battery = (x, y, neg = 'left') => box(x, y, 46, 18, { fill: '#e4e8ee', rx: 3 }) + T(x + 12, y + 13.5, neg === 'left' ? '−' : '+', { size: 13, halo: '' }) + T(x + 34, y + 13.5, neg === 'left' ? '+' : '−', { size: 13, halo: '' });
const bulb = (x, y, on) => (on ? circ(x, y, 13, '#ffe27a', 'opacity=".55"') : '') + circ(x, y, 7.5, on ? '#ffd23f' : '#eef0f3', `stroke="${C.ink}" stroke-width="1.2"`) + rect(x - 3.5, y + 7, 7, 5, C.steel);
const cond = () => {
  let o = '';
  const panel = (x, kind, label, on) => {
    const cx = x + 75;
    o += path(`M${x + 34} 92V150q0 8 8 8H${x + 108}q8 0 8 -8V92`, { w: 1.6 });
    if (kind === 'solid') { for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) o += circ(x + 45 + c * 12, 113 + r * 11, 5.4, (r + c) % 2 ? '#7fbf6a' : '#e59a5c', `stroke="${C.ink}" stroke-width=".6"`); }
    else { o += rect(x + 35, 108, 80, 49, kind === 'melt' ? '#ffd8a6' : '#cfe9f7'); [[48, 120, 1], [66, 140, 0], [84, 122, 0], [100, 138, 1], [62, 118, 0], [90, 148, 1]].forEach(([a, b, p]) => o += circ(x + a, b, 6, p ? '#e59a5c' : '#7fbf6a', `stroke="${C.ink}" stroke-width=".6"`) + T(x + a, b + 3.6, p ? '+' : '−', { size: 9.5, halo: '' })); }
    o += rect(x + 52, 62, 6, 68, '#4a5058') + rect(x + 92, 62, 6, 68, '#4a5058');
    o += line(x + 55, 62, x + 55, 28, {}) + line(x + 95, 62, x + 95, 28, {}) + line(x + 55, 28, x + 60, 28, {}) + battery(x + 60, 20) + line(x + 106, 28, x + 120, 28, {}) + line(x + 120, 28, x + 120, 50, {}) + line(x + 95, 50, x + 120, 50, {});
    o += bulb(x + 120, 62, on);
    o += T(cx, 176, label, { size: 12.5 });
  };
  panel(0, 'solid', '(가) 고체', false); panel(160, 'melt', '(나) 액체(용융액)', true); panel(320, 'aq', '(다) 수용액', true);
  return svg(480, 184, o);
};

const hofmann = () => {
  const i = imgW('hofmann', 40, 0, 330);
  let o = i.g;
  const lab = (a, x, y, t, anchor = 'middle', fill = C.ink) => { const [px, py] = i.at(a); o += line(px, py, x, y - 4, { c: C.soft, w: 1 }) + dot(px, py, 2.2) + T(x, y, t, { anchor, fill }); };
  lab('gasMinus', 34, 92, '수소 H' + sub(2), 'middle', BLUE);
  lab('gasPlus', 262, 40, '산소 O' + sub(2), 'middle', RED);
  lab('minus', 40, 200, '(−)극', 'middle', BLUE);
  lab('plus', 252, 200, '(+)극', 'middle', RED);
  lab('powerPlus', 376, 168, '직류 전원', 'middle');
  o += box(300, 30, 118, 48, { fill: '#f7f4ec', rx: 8 }) + T(359, 50, '부피비', { size: 12 }) + T(359, 68, 'H' + sub(2) + ' : O' + sub(2) + ' = 2 : 1', { size: 12.5, halo: '' });
  return svg(430, 250, o);
};

const molten = () => {
  const i = imgW('molten', 20, 30, 380);
  let o = i.g;
  const lab = (a, x, y, t, fill = C.ink, anchor = 'middle') => { const [px, py] = i.at(a); o += line(px, py, x, y - 4, { c: C.soft, w: 1 }) + dot(px, py, 2.2) + T(x, y, t, { fill, anchor }); };
  lab('minus', 30, 44, '(−)극', BLUE);
  lab('plus', 186, 24, '(+)극', RED);
  lab('sodium', 30, 232, '금속 Na', BLUE);
  lab('chlorine', 196, 232, 'Cl' + sub(2) + ' 기체', GRN);
  lab('melt', 116, 240, '용융 NaCl');
  o += TS(268, 236, '(−)극: Na' + sup('+') + '이 전자를 얻음', { size: 12, fill: BLUE }) + TS(268, 254, '(+)극: Cl' + sup('−') + '이 전자를 잃음', { size: 12, fill: RED });
  return svg(440, 262, o);
};

const bondE = () => {
  let o = T(112, 14, '(가) 이온 결합: 전자 이동', { size: 12.5 }) + T(378, 14, '(나) 공유 결합: 전자쌍 공유', { size: 12.5 });
  o += shell(44, 74, [2, 8, 1], { label: 'Na', r0: 11, dr: 8, er: 2.4 }) + shell(140, 74, [2, 8, 7], { label: 'Cl', r0: 11, dr: 8, er: 2.4 });
  o += Q(58, 48, 92, 18, 124, 46, { c: RED, w: 2 }) + T(92, 30, '전자', { size: 11, fill: RED });
  o += T(44, 122, 'Na' + sup('+'), { size: 13, fill: BLUE }) + T(140, 122, 'Cl' + sup('−'), { size: 13, fill: RED }) + T(92, 122, '+', { size: 14 });
  o += T(92, 140, '정전기적 인력으로 결합', { size: 11 });
  o += line(236, 26, 236, 150, { c: C.line, w: 1.2, dash: '4 3' });
  o += circ(350, 76, 33, 'rgba(120,160,210,.16)', `stroke="#6b6150" stroke-width="1.1"`) + circ(400, 76, 33, 'rgba(120,160,210,.16)', `stroke="#6b6150" stroke-width="1.1"`);
  o += ball(342, 76, 'H', 10) + ball(408, 76, 'H', 10);
  o += circ(375, 66, 4, '#ffd23f', 'stroke="#5a4300" stroke-width="1"') + circ(375, 86, 4, '#ffd23f', 'stroke="#5a4300" stroke-width="1"');
  o += path('M375 112V97', { c: C.soft, w: 1 }) + T(375, 126, '공유 전자쌍', { size: 11.5 }) + T(375, 144, '두 핵이 전자쌍을 끌어당겨 H' + sub(2), { size: 11 });
  return svg(480, 154, o);
};

const l1inq = () => {
  let o = path('M70 80V188q0 10 10 10H290q10 0 10 -10V80', { w: 1.8 }) + rect(71, 118, 228, 78, '#d8eef7');
  const tube = (x, gas, label) => path(`M${x - 18} 150V48q0 -18 18 -18t18 18V150`, { w: 1.6 }) + rect(x - 17, 40, 34, gas, '#fff') + rect(x - 17, 40 + gas, 34, 110 - gas, '#d8eef7') + line(x - 17, 40 + gas, x + 17, 40 + gas, { c: '#4a8fb0', w: 1.4 })
    + [0, 1, 2, 3, 4].map(k => circ(x - 8 + (k % 3) * 8, 130 - k * 9, 2.4, '#fff', 'stroke="#4a8fb0" stroke-width=".8"')).join('') + rect(x - 4, 140, 8, 46, '#4a5058') + T(x, 22, label, { size: 12.5 });
  o += tube(140, 56, '(−)극') + tube(230, 28, '(+)극');
  o += path('M140 186V214H168', { w: 1.6 }) + path('M230 186V214H206', { w: 1.6 }) + battery(164, 205);
  o += TS(306, 104, '황산 나트륨', { size: 12 }) + TS(306, 121, '+ BTB 용액', { size: 12 }) + line(302, 116, 280, 130, { c: C.soft });
  o += TS(306, 150, '시험관', { size: 12 }) + line(302, 146, 250, 100, { c: C.soft }) + TS(306, 176, '전극(탄소)', { size: 12 }) + line(302, 172, 236, 172, { c: C.soft });
  return svg(400, 232, o);
};
const l1res = () => {
  const G = graph({ x0: 56, y0: 166, w: 210, h: 130, xm: 7, ym: 20, xticks: [2, 4, 6], yticks: [3, 6, 9, 12, 18], xname: '시간(분)', yname: '기체 부피(mL)' });
  let o = G.g + line(G.X(0), G.Y(0), G.X(6), G.Y(18), { c: BLUE, w: 2.6 }) + line(G.X(0), G.Y(0), G.X(6), G.Y(9), { c: RED, w: 2.6 });
  for (const [t, a, b] of [[2, 6, 3], [4, 12, 6], [6, 18, 9]]) o += dot(G.X(t), G.Y(a), 3, BLUE) + dot(G.X(t), G.Y(b), 3, RED);
  o += TS(G.X(6) - 2, G.Y(18) - 8, '(−)극', { fill: BLUE, size: 12 }) + TS(G.X(6) - 2, G.Y(9) - 8, '(+)극', { fill: RED, size: 12 });
  return svg(320, 202, o);
};

// ── 02 ──
const EN = { H: 2.1, Li: 1.0, Be: 1.5, B: 2.0, C: 2.5, N: 3.0, O: 3.5, F: 4.0, Na: 0.9, Mg: 1.2, Al: 1.5, Si: 1.8, P: 2.1, S: 2.5, Cl: 3.0, K: 0.8, Ca: 1.0, Br: 2.8, I: 2.5 };
const enFill = v => v >= 3.5 ? '#f0806c' : v >= 3.0 ? '#f6a57a' : v >= 2.5 ? '#f9c886' : v >= 2.0 ? '#fbe39a' : v >= 1.5 ? '#e6efb0' : '#d3ecd5';
const entable = () => {
  const cols = [1, 2, 13, 14, 15, 16, 17], cw = 52, ch = 34, x0 = 34, y0 = 24;
  const rows = [['H', null, null, null, null, null, null], ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'], ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'], ['K', 'Ca', null, null, null, null, 'Br'], [null, null, null, null, null, null, 'I']];
  let o = cols.map((g, j) => T(x0 + j * cw + cw / 2, 16, g + '족', { size: 11.5 })).join('');
  rows.forEach((row, i) => {
    o += T(16, y0 + i * ch + 21, i + 1, { size: 12 });
    row.forEach((el, j) => { if (!el) return; o += rect(x0 + j * cw + 1.5, y0 + i * ch + 1.5, cw - 3, ch - 3, enFill(EN[el]), 'rx="4"') + T(x0 + j * cw + cw / 2, y0 + i * ch + 14, el, { size: 12.5, halo: '' }) + T(x0 + j * cw + cw / 2, y0 + i * ch + 28, EN[el].toFixed(1), { size: 11, w: 600, halo: '' }); });
  });
  o += A(x0 + 2 * cw + 6, y0 + 4 * ch + 16, x0 + 5 * cw + 30, y0 + 4 * ch + 16, { c: C.ink }) + T(x0 + 3.9 * cw, y0 + 4 * ch + 10, '커진다', { size: 11.5 });
  o += A(x0 + 7 * cw + 14, y0 + 6, x0 + 7 * cw + 14, y0 + 5 * ch - 6, { c: C.ink }) + T(x0 + 7 * cw + 30, y0 + 2.6 * ch, '작아진다', { size: 11.5, anchor: 'middle' }).replace('<text', `<text transform="rotate(90 ${x0 + 7 * cw + 30} ${y0 + 2.6 * ch})"`);
  return svg(440, 204, o);
};
const entrend = () => {
  const G = graph({ x0: 44, y0: 190, w: 360, h: 154, xm: 21, ym: 4.4, xticks: [1, 3, 9, 11, 17, 19], yticks: [1, 2, 3, 4], xname: '원자 번호', yname: '전기 음성도' });
  const series = [[[1, 2.1, 'H']], [[3, 1.0, 'Li'], [4, 1.5, 'Be'], [5, 2.0, 'B'], [6, 2.5, 'C'], [7, 3.0, 'N'], [8, 3.5, 'O'], [9, 4.0, 'F']], [[11, 0.9, 'Na'], [12, 1.2, 'Mg'], [13, 1.5, 'Al'], [14, 1.8, 'Si'], [15, 2.1, 'P'], [16, 2.5, 'S'], [17, 3.0, 'Cl']], [[19, 0.8, 'K'], [20, 1.0, 'Ca']]];
  const cols = [C.ink, BLUE, RED, GRN];
  let o = G.g;
  series.forEach((s, k) => { o += poly(s.map(([x, y]) => [G.X(x), G.Y(y)]), { c: cols[k], w: 2 }); s.forEach(([x, y, n]) => { o += dot(G.X(x), G.Y(y), 3.2, cols[k]) + T(G.X(x), G.Y(y) - 8, n, { size: 11, fill: cols[k] }); }); });
  return svg(440, 228, o);
};
const cloudG = (id, stops) => `<radialGradient id="${id}" cx="50%" cy="50%" r="50%">${stops}</radialGradient>`;
const polar = () => {
  const defs = `<defs>${cloudG('c2sym', '<stop offset="0" stop-color="#5b8fd6" stop-opacity=".75"/><stop offset="1" stop-color="#5b8fd6" stop-opacity=".12"/>')}</defs>`;
  let o = defs;
  o += `<ellipse cx="78" cy="72" rx="62" ry="40" fill="url(#c2sym)"/>` + ball(52, 72, 'H', 11) + ball(104, 72, 'H', 11);
  o += T(78, 132, '(가) H' + sub(2), { size: 12.5 }) + T(78, 149, '무극성 공유 결합', { size: 11.5 });
  o += `<ellipse cx="248" cy="72" rx="36" ry="30" fill="#5b8fd6" opacity=".22"/><ellipse cx="274" cy="72" rx="50" ry="44" fill="#5b8fd6" opacity=".34"/>` + ball(222, 72, 'H', 11) + ball(276, 72, 'Cl', 17);
  o += T(214, 36, 'δ' + sup('+'), { size: 13, fill: BLUE }) + T(304, 36, 'δ' + sup('−'), { size: 13, fill: RED });
  o += T(252, 132, '(나) HCl', { size: 12.5 }) + T(252, 149, '극성 공유 결합', { size: 11.5 });
  o += circ(388, 72, 22, '#5b8fd6', 'opacity=".22"') + circ(440, 72, 34, '#5b8fd6', 'opacity=".4"') + ball(388, 72, 'X', 14, 'Na') + ball(440, 72, 'Cl', 18);
  o += T(388, 36, '+', { size: 15, fill: BLUE }) + T(440, 28, '−', { size: 17, fill: RED });
  o += T(414, 132, '(다) NaCl', { size: 12.5 }) + T(414, 149, '이온 결합', { size: 11.5 });
  return svg(480, 156, o);
};
const dipole = () => {
  let o = '';
  o += model([[40, 60, 'H', 12], [100, 60, 'F', 17]], [[0, 1]]) + dip(46, 32, 100, 32) + T(40, 92, 'δ' + sup('+'), { size: 12.5, fill: BLUE }) + T(100, 92, 'δ' + sup('−'), { size: 12.5, fill: RED }) + T(70, 118, 'H–F: 극성', { size: 12 });
  o += model([[172, 60, 'O', 16], [224, 60, 'C', 16], [276, 60, 'O', 16]], [[0, 1, 2], [1, 2, 2]]) + dip(216, 30, 180, 30) + dip(232, 30, 268, 30) + T(224, 118, 'O=C=O: 두 화살표가 반대', { size: 12 });
  o += model([[398, 46, 'O', 17], [366, 80, 'H', 11], [430, 80, 'H', 11]], [[0, 1], [0, 2]]) + dip(356, 70, 382, 38) + dip(440, 70, 414, 38) + T(398, 118, 'H' + sub(2) + 'O: 굽은 모양', { size: 12 });
  o += line(136, 10, 136, 124, { c: C.line, dash: '4 3' }) + line(316, 10, 316, 124, { c: C.line, dash: '4 3' });
  return svg(470, 126, o);
};
const l2inq = () => {
  const cards = [['H', '2.1'], ['C', '2.5'], ['N', '3.0'], ['O', '3.5'], ['F', '4.0'], ['Cl', '3.0']];
  let o = '';
  cards.forEach(([e, v], i) => { const x = 8 + i * 62; o += box(x, 8, 52, 60, { fill: enFill(+v), rx: 8 }) + T(x + 26, 34, e, { size: 17, halo: '' }) + T(x + 26, 56, v, { size: 12.5, halo: '' }); });
  o += T(70, 98, '차이 = 3.0 − 2.1 = 0.9', { size: 12 }) + model([[182, 94, 'H', 11], [240, 94, 'N', 16]], [[0, 1]]) + dip(188, 72, 240, 72) + T(182, 122, 'δ' + sup('+'), { size: 12, fill: BLUE }) + T(240, 122, 'δ' + sup('−'), { size: 12, fill: RED }) + TS(272, 98, '화살표는 δ' + sup('−') + ' 쪽으로', { size: 11.5 });
  return svg(390, 128, o);
};
const l2res = () => {
  const names = ['H–H', 'C–H', 'C–Cl', 'N–H', 'O–C', 'O–H', 'F–H'], vals = [0, 0.4, 0.5, 0.9, 1.0, 1.4, 1.9];
  const G = graph({ x0: 50, y0: 154, w: 270, h: 118, xm: 7.4, ym: 2.2, xticks: [], yticks: [0.5, 1, 1.5, 2], xname: '', yname: '전기 음성도 차이' });
  let o = G.g;
  vals.forEach((v, i) => { const x = G.X(i + 0.35), w = G.X(1) - G.X(0) - 10; o += rect(x, G.Y(v), w, G.Y(0) - G.Y(v), '#6c9bd8', 'rx="2"') + T(x + w / 2, G.Y(v) - 5, v, { size: 11 }) + T(x + w / 2, G.Y(0) + 16, names[i], { size: 10.5 }); });
  return svg(340, 180, o);
};

// ── 03 ──
const lewisAtoms = () => {
  const row1 = [['H', 1], ['Li', 1], ['Be', 2], ['B', 3], ['C', 4], ['N', 5], ['O', 6], ['F', 7]], row2 = [['Ne', 8], ['Na', 1], ['Mg', 2], ['Al', 3], ['Si', 4], ['P', 5], ['S', 6], ['Cl', 7]];
  let o = '';
  row1.forEach(([s, n], i) => o += lewisAtom(30 + i * 58, 34, s, n, { size: 15, d: 13.5 }) + T(30 + i * 58, 70, n + '개', { size: 11, w: 600, fill: C.soft }));
  row2.forEach(([s, n], i) => o += lewisAtom(30 + i * 58, 106, s, n, { size: 15, d: 13.5 }) + T(30 + i * 58, 142, n + '개', { size: 11, w: 600, fill: C.soft }));
  return svg(466, 148, o);
};
const lewisMol = () => {
  let o = '';
  const cap = (x, y, t) => T(x, y, t, { size: 11.5 });
  o += lewis([{ s: 'H', x: 20, y: 46 }, { s: 'H', x: 54, y: 46 }], [[0, 1, 1]]) + cap(37, 86, 'H' + sub(2));
  o += lewis([{ s: 'F', x: 96, y: 46, lp: [180, -90, 90] }, { s: 'F', x: 134, y: 46, lp: [0, -90, 90] }], [[0, 1, 1]]) + cap(115, 86, 'F' + sub(2));
  o += lewis([{ s: 'O', x: 210, y: 38, lp: [-60, -120] }, { s: 'H', x: 178, y: 62 }, { s: 'H', x: 242, y: 62 }], [[0, 1, 1], [0, 2, 1]]) + cap(210, 86, 'H' + sub(2) + 'O');
  o += lewis([{ s: 'N', x: 302, y: 36, lp: [-90] }, { s: 'H', x: 270, y: 48 }, { s: 'H', x: 334, y: 48 }, { s: 'H', x: 302, y: 70 }], [[0, 1, 1], [0, 2, 1], [0, 3, 1]]) + cap(302, 92, 'NH' + sub(3));
  o += lewis([{ s: 'C', x: 408, y: 44 }, { s: 'H', x: 376, y: 44 }, { s: 'H', x: 440, y: 44 }, { s: 'H', x: 408, y: 14 }, { s: 'H', x: 408, y: 74 }], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]) + cap(408, 92, 'CH' + sub(4));
  o += lewis([{ s: 'O', x: 24, y: 138, lp: [180, -90] }, { s: 'O', x: 62, y: 138, lp: [0, -90] }], [[0, 1, 2]]) + cap(43, 176, 'O' + sub(2));
  o += lewis([{ s: 'N', x: 108, y: 138, lp: [180] }, { s: 'N', x: 146, y: 138, lp: [0] }], [[0, 1, 3]]) + cap(127, 176, 'N' + sub(2));
  o += lewis([{ s: 'O', x: 196, y: 138, lp: [-90, 90] }, { s: 'C', x: 234, y: 138 }, { s: 'O', x: 272, y: 138, lp: [-90, 90] }], [[0, 1, 2], [1, 2, 2]]) + cap(234, 176, 'CO' + sub(2));
  o += lewis([{ s: 'O', x: 322, y: 138, lp: [180, -90, 90] }, { s: 'H', x: 354, y: 138 }], [[0, 1, 1]]) + bracket(302, 366, 114, 162, '−') + cap(334, 176, 'OH' + sup('−'));
  o += lewis([{ s: 'N', x: 430, y: 138 }, { s: 'H', x: 402, y: 138 }, { s: 'H', x: 458, y: 138 }, { s: 'H', x: 430, y: 112 }, { s: 'H', x: 430, y: 164 }], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]) + bracket(388, 472, 100, 176, '+') + cap(430, 192, 'NH' + sub(4) + sup('+'));
  return svg(486, 198, o);
};
const vsepr = () => {
  let o = '';
  const names = [['bal2', '전자쌍 2: 직선형', '180°'], ['bal3', '전자쌍 3: 평면 삼각형', '120°'], ['bal4', '전자쌍 4: 정사면체형', '약 109.5°']];
  names.forEach(([n, t, a], k) => { const x = k * 162, i = put.fit(n, x + 10, 6, 140, 110); o += i.g + T(x + 80, 136, t, { size: 12 }) + T(x + 80, 154, a, { size: 12.5, fill: BLUE }); });
  return svg(486, 160, o);
};
const angArc = (i, a, b, r, t, dy = 0) => {
  const [cx, cy] = i.at('atom'), [ax, ay] = i.at(a), [bx, by] = i.at(b);
  const t1 = Math.atan2(ay - cy, ax - cx), t2 = Math.atan2(by - cy, bx - cx);
  let d = t2 - t1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
  const x1 = cx + r * Math.cos(t1), y1 = cy + r * Math.sin(t1), x2 = cx + r * Math.cos(t1 + d), y2 = cy + r * Math.sin(t1 + d), mid = t1 + d / 2;
  return path(`M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${x2.toFixed(1)} ${y2.toFixed(1)}`, { c: RED, w: 1.8 }) + T(cx + (r + 16) * Math.cos(mid), cy + (r + 14) * Math.sin(mid) + 4 + dy, t, { size: 12, fill: RED });
};
const shapeRow = list => {
  let o = '';
  list.forEach(([n, name, shapeName, ends, ang, h = 108], k) => {
    const x = k * 162, i = put.fit(n, x + 14, 6 + (108 - h) / 2, 132, h);
    o += i.g + (ends ? angArc(i, ends[0], ends[1], 29, ang) : '') + T(x + 80, 134, name, { size: 12.5 }) + T(x + 80, 152, shapeName, { size: 12, fill: BLUE });
    if (!ends) o += T(x + 80, 40, ang, { size: 12.5, fill: RED });
  });
  return svg(486, 158, o);
};
const shapesA = () => shapeRow([['becl2', 'BeCl' + sub(2), '직선형 · 180°', null, '180°'], ['bf3', 'BF' + sub(3), '평면 삼각형 · 120°', ['b', 'd'], '120°'], ['ch4', 'CH' + sub(4), '정사면체형 · 109.5°', ['a', 'e'], '109.5°']]);
const shapesB = () => shapeRow([['ch4', 'CH' + sub(4), '비공유 0 · 109.5°', ['a', 'e'], '109.5°'], ['nh3', 'NH' + sub(3), '비공유 1 · 약 107°', ['a', 'd'], '107°'], ['h2o', 'H' + sub(2) + 'O', '비공유 2 · 약 104.5°', ['a', 'b'], '104.5°']]);
const l3inq = () => {
  let o = box(6, 6, 398, 208, { fill: '#f6f7f9', rx: 10 }) + rect(6, 6, 398, 26, '#3a4a5c', 'rx="10"') + rect(6, 22, 398, 10, '#3a4a5c') + TS(18, 24, '분자 모델링', { size: 12.5, fill: '#fff', halo: '' });
  ['원자 놓기', '결합', '정돈', '각도 재기'].forEach((t, i) => { const y = 44 + i * 34; o += box(14, y, 74, 26, { fill: i === 3 ? '#dfe9f8' : '#fff', c: '#8b95a3', rx: 6 }) + T(51, y + 17, t, { size: 12.5, halo: '' }); });
  o += box(96, 40, 212, 166, { fill: '#fff', c: '#c3c9d1', rx: 6 });
  const i = put.fit('h2o', 138, 54, 128, 128);
  o += i.g;
  o += box(316, 40, 80, 166, { fill: '#fff', c: '#c3c9d1', rx: 6 }) + T(356, 62, '측정값', { size: 12.5 }) + T(356, 90, '분자', { size: 12.5, fill: C.soft }) + T(356, 108, 'H' + sub(2) + 'O', { size: 13 }) + T(356, 136, 'H–O–H', { size: 12.5, fill: C.soft }) + T(356, 158, '104.5°', { size: 14, fill: RED }) + T(356, 186, '(계산 값)', { size: 12.5, fill: C.soft });
  return svg(410, 220, o);
};
const l3res = () => {
  let o = '';
  [['ch4', 'CH' + sub(4)], ['nh3', 'NH' + sub(3)], ['h2o', 'H' + sub(2) + 'O'], ['bf3', 'BF' + sub(3)], ['co2', 'CO' + sub(2)]].forEach(([n, t], k) => { const x = k * 84, i = put.fit(n, x + 4, 4, 76, 66); o += i.g + T(x + 42, 90, t, { size: 13.5 }); });
  return svg(420, 96, o);
};

// ── 04 ──
const sum = () => {
  let o = T(112, 16, '(가) CO' + sub(2), { size: 12.5 }) + T(358, 16, '(나) H' + sub(2) + 'O', { size: 12.5 });
  o += model([[52, 72, 'O', 17], [112, 72, 'C', 17], [172, 72, 'O', 17]], [[0, 1, 2], [1, 2, 2]]) + dip(103, 44, 62, 44) + dip(121, 44, 162, 44) + T(112, 112, '합 = 0', { size: 13, fill: BLUE }) + T(112, 132, '무극성 분자', { size: 12 });
  o += line(234, 10, 234, 140, { c: C.line, dash: '4 3' });
  o += model([[358, 52, 'O', 18], [318, 92, 'H', 12], [398, 92, 'H', 12]], [[0, 1], [0, 2]]) + dip(306, 82, 340, 48) + dip(410, 82, 376, 48) + dip(358, 122, 358, 92, { c: BLUE, w: 3 }) + T(440, 112, '합 ≠ 0', { size: 13, fill: BLUE }) + T(358, 138, '극성 분자', { size: 12 });
  return svg(470, 144, o);
};
const bpbar = () => {
  const data = [['N' + sub(2), 28, -196, 0], ['CO', 28, -192, 1], ['F' + sub(2), 38, -188, 0], ['HCl', 36.5, -85, 1], ['C' + sub(2) + 'H' + sub(6), 30, -89, 0], ['CH' + sub(2) + 'O', 30, -19, 1]];
  const X = v => 110 + (v + 200) * 1.55;
  let o = '';
  const neg = v => String(v).replace('-', '−');
  [-200, -150, -100, -50, 0].forEach(v => o += line(X(v), 22, X(v), 184, { c: C.line, w: 1, dash: '3 3' }) + T(X(v), 198, neg(v), { size: 11, w: 600 }));
  data.forEach(([n, m, v, p], i) => { const y = 28 + i * 26 + (i >= 2 ? 6 : 0) + (i >= 4 ? 6 : 0); o += TE(62, y + 13, n, { size: 12.5 }) + TS(68, y + 13, '(' + m + ')', { size: 10.5, fill: C.soft }) + rect(X(-200), y, X(v) - X(-200), 18, p ? '#e68a6b' : '#8ab0de', 'rx="3"') + TS(X(v) + 5, y + 13, neg(v) + ' ℃', { size: 11 }); });
  o += rect(300, 4, 12, 10, '#e68a6b') + TS(316, 13, '극성', { size: 11 }) + rect(352, 4, 12, 10, '#8ab0de') + TS(368, 13, '무극성', { size: 11 }) + TS(434, 198, '(℃)', { size: 11 });
  return svg(458, 204, o);
};
const layers = () => {
  const i = imgH('layers', 120, 4, 190);
  let o = i.g;
  const lab = (a, x, y, t, anchor) => { const [px, py] = i.at(a); o += line(px, py, x + (anchor === 'end' ? 4 : -4), y - 4, { c: C.soft }) + dot(px, py, 2.4) + T(x, y, t, { anchor }); };
  lab('iTop', 106, 68, '헥세인 층(보라색)', 'end'); lab('iBot', 106, 140, '물 층', 'end');
  lab('cTop', 322, 68, '헥세인 층', 'start'); lab('cBot', 322, 140, '물 층(청록색)', 'start');
  o += T(178, 210, '(가) I' + sub(2) + ' 넣음') + T(276, 210, '(나) CuCl' + sub(2) + ' 넣음');
  return svg(420, 218, o);
};
const hcl = (x, y, ang, s = 1) => { const c = Math.cos(ang * Math.PI / 180), t = Math.sin(ang * Math.PI / 180), dx = c * 16 * s, dy = t * 16 * s; return model([[x - dx / 2, y - dy / 2, 'H', 7 * s, ''], [x + dx / 2, y + dy / 2, 'Cl', 11 * s, '']], [[0, 1]]); };
const field = () => {
  let o = box(8, 8, 190, 126, { fill: '#f7f8fa', rx: 8 }) + box(252, 8, 190, 126, { fill: '#f7f8fa', rx: 8 });
  [[40, 36, 40], [100, 34, 150], [162, 46, 250], [52, 84, -60], [120, 76, 10], [170, 100, 120], [50, 118, 200], [112, 116, -130]].forEach(([x, y, a]) => o += hcl(x, y, a));
  o += rect(256, 14, 8, 114, '#e59a5c') + rect(430, 14, 8, 114, '#7fa8d8') + T(274, 26, '+', { size: 17, fill: RED }) + T(420, 26, '−', { size: 19, fill: BLUE });
  for (const [x, y] of [[300, 42], [346, 42], [392, 42], [300, 74], [346, 74], [392, 74], [300, 106], [346, 106], [392, 106]]) o += hcl(x + 2, y, 180);
  o += T(103, 150, '(가) 전압 없음', { size: 12.5 }) + T(347, 150, '(나) 전압 있음', { size: 12.5 });
  o += T(225, 66, '전압', { size: 11.5 }) + A(204, 76, 246, 76, { c: C.ink });
  o += ball(120, 172, 'X', 6, '') + TS(130, 176, '작은 공: H', { size: 11.5 }) + ball(262, 172, 'X', 9.5, '') + TS(276, 176, '큰 공: Cl', { size: 11.5 });
  return svg(450, 182, o);
};
const stream = () => {
  const i = imgH('stream', 40, 2, 232);
  let o = i.g;
  const lab = (a, x, y, t, anchor = 'start') => { const [px, py] = i.at(a); o += line(px, py, x + (anchor === 'end' ? 4 : -4), y - 4, { c: C.soft }) + dot(px, py, 2.4) + T(x, y, t, { anchor, size: 13.5 }); };
  lab('water', 34, 150, '물', 'end'); lab('hexane', 214, 120, '헥세인'); lab('rodW', 150, 186, '대전 막대', 'start');
  lab('rodH', 380, 186, '대전 막대', 'start');
  return svg(440, 236, o);
};
const l4res = () => {
  let o = path('M60 20V150q0 24 24 24t24 -24V20', { w: 1.8 }) + rect(61, 66, 46, 50, '#8a46b0', 'opacity=".85"') + path('M61 116H107V150q0 23 -23 23t-23 -23z', { c: 'none', fill: '#dcecf5' });
  o += line(61, 66, 107, 66, { c: '#6b2f86' }) + line(61, 116, 107, 116, { c: '#4a8fb0' });
  o += TS(122, 94, '헥세인 층: 보라색', { size: 12.5 }) + line(108, 90, 118, 90, { c: C.soft }) + TS(122, 148, '물 층: 거의 무색', { size: 12.5 }) + line(108, 144, 118, 144, { c: C.soft });
  return svg(260, 184, o);
};

// ── 융합 읽기
const steam = () => {
  let o = '';
  const water = (x, y, a) => { const r = a * Math.PI / 180, p = (dx, dy) => [x + dx * Math.cos(r) - dy * Math.sin(r), y + dx * Math.sin(r) + dy * Math.cos(r)]; const O = p(0, -6), h1 = p(-13, 8), h2 = p(13, 8); return model([[...O, 'O', 10, ''], [...h1, 'H', 6.5, ''], [...h2, 'H', 6.5, '']], [[0, 1], [0, 2]]); };
  for (const [k, a, dir, t] of [[0, 180, -1, '전기장 ↑'], [1, 0, 1, '전기장 ↓']]) {
    const x0 = 10 + k * 230;
    o += box(x0, 8, 200, 118, { fill: '#f7f8fa', rx: 10 });
    for (const [dx, dy] of [[36, 40], [100, 70], [164, 40], [62, 98], [140, 100]]) o += water(x0 + dx, 8 + dy, a);
    o += A(x0 + 100, dir < 0 ? 52 : 14, x0 + 100, dir < 0 ? 14 : 52, { c: RED, w: 3, head: 10 });
    o += T(x0 + 100, 146, t, { size: 12.5 });
  }
  o += T(226, 62, '↔', { size: 17 });
  return svg(440, 152, o);
};

export const FIGC = {
  map, cond, hofmann, molten, bondE, l1inq, l1res, entable, entrend, polar, dipole, l2inq, l2res,
  lewisAtoms, lewisMol, vsepr, shapesA, shapesB, l3inq, l3res, sum, bpbar, layers, field, stream, l4res, steam,
};
