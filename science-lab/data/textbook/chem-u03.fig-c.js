// 화학 3단원 개념·탐구·정리·융합 읽기 그림
import { C, svg, put, imgW, fitQ, RED, BLUE, GRN, PUR, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, pill, tag, graph, sub, sup, N2O4, NO2, H2, I2, O2, NH3, N2, CO2, eq, settle, curve, timeGraph, mol, seed } from './chem-u03.fig-lib.js';

function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['가역 반응', '#e6f1ea', '#2e7d52', ['정반응 · 역반응', ['속도가 같으면', '평형', '㉠'], '겉보기 일정', '입자는 계속']],
    ['평형 상수', '#e8eefb', '#2f5fb0', ['K = 생성물 ÷ 반응물', ['K를 바꾸는 것은', '온도', '㉡'], '고체·용매 제외', '역반응은 역수']],
    ['반응 지수', '#fbeedd', '#a85d16', ['지금의 농도로 Q', ['Q < K이면', '정반응', '㉢'], 'Q > K는 역반응', 'Q = K는 평형']],
    ['평형 이동', '#f2e8f6', '#7b4a9a', ['변화를 줄이는 쪽', '압축 → 분자 적은 쪽', ['온도를 높이면', '흡열', '㉣'], '촉매는 이동 없음']],
  ];
  const w = 108, gap = 16;
  let o = '';
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 198, { fill, c, sw: 1.3, rx: 10 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="10"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, head, { size: 13.5, fill: '#fff', halo: '' });
    let y = 39;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it;
        o += box(x + 6, y, w - 12, 40, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 15, pre, { size: 11.5, w: 600, halo: '' });
        if (blank) o += box(cx - 36, y + 20, 72, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, y + 33, answer ? word : mark, { size: 12, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, y + 33, word, { size: 12.5, fill: c, halo: '' });
        y += 44;
      } else { o += box(x + 6, y, w - 12, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 22, it, { size: 11, halo: '' }); y += 38; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: C.soft, w: 2.4, head: 7 });
  });
  return svg(480, 202, o);
}

// ── 1. 가역 반응과 평형 상태
const c1Rev = () => {
  const paper = (x, fill, a, b) => box(x, 26, 112, 62, { fill, c: '#5a4a38', rx: 8 }) + T(x + 56, 54, a, { size: 14, fill: '#fff', halo: '' }) + T(x + 56, 74, b, { size: 11.5, fill: '#fff', halo: '' });
  let o = paper(6, '#3f78c8', '푸른색 종이', 'CoCl' + sub(2)) + paper(262, '#d96a92', '붉은색 종이', 'CoCl' + sub(2) + '·6H' + sub(2) + 'O');
  o += Q(122, 40, 190, 12, 258, 40, { c: BLUE, w: 2.6 }) + T(190, 18, '물과 만남(정반응)', { size: 12, fill: BLUE });
  o += Q(258, 76, 190, 106, 122, 76, { c: RED, w: 2.6 }) + T(190, 112, '말림·가열(역반응)', { size: 12, fill: RED });
  return svg(380, 120, o);
};
const c1Phase = () => {
  const cup = (x, closed, name) => {
    let o = path(`M${x} 46V136q0 10 10 10h60q10 0 10-10V46`, { w: 1.8 }) + rect(x + 2, 108, 76, 36, '#bfe2f5') + line(x + 1, 108, x + 79, 108, { c: '#4f9fcf', w: 1.6 });
    if (closed) o += rect(x - 4, 36, 88, 10, '#2f6b4a', 'rx="3"');
    const up = (i, l) => A(x + 14 + i * 16, 104, x + 14 + i * 16, 104 - l, { c: RED, w: 2.2, head: 7 });
    const down = (i, l) => A(x + 22 + i * 16, 104 - l, x + 22 + i * 16, 104, { c: BLUE, w: 2.2, head: 7 });
    for (let i = 0; i < 4; i++) o += up(i, 34);
    for (let i = 0; i < (closed ? 4 : 1); i++) o += down(i, 34);
    if (!closed) o += A(x + 40, 62, x + 40, 14, { c: C.soft, w: 2, dash: '5 3' }) + TS(x + 46, 22, '밖으로', { size: 11.5 });
    for (let i = 0; i < 7; i++) o += dot(x + 12 + 62 * seed(i + 2), 52 + 30 * seed(i + 9), 2.4, '#4f9fcf');
    return o + T(x + 40, 166, name, { size: 12.5, halo: '' });
  };
  let o = cup(30, false, '(가) 열린 그릇') + cup(220, true, '(나) 닫힌 병');
  o += A(324, 58, 346, 58, { c: RED, head: 6 }) + TE(324, 44, '증발', { size: 11.5, fill: RED }) + A(324, 82, 346, 82, { c: BLUE, head: 6 }) + TE(324, 78, '', {}) + TS(318, 100, '응축', { size: 11.5, fill: BLUE });
  return svg(370, 174, o);
};
const c1Graph = () => {
  const panel = (x, name, a0, b0) => {
    const G = graph({ x0: x + 40, y0: 160, w: 130, h: 118, xm: 8, ym: 0.22, xticks: [4, 8], yticks: [0.05, 0.1, 0.15, 0.2], xname: '시간', yname: 'mol/L' });
    const fa = settle(a0, 0.05, 5), fb = settle(b0, 0.1, 5);
    let o = G.g + curve(G, fa, 0, 8, { c: BLUE }) + curve(G, fb, 0, 8, { c: RED });
    o += TS(G.X(8) + 4, G.Y(0.05) + 5, N2O4, { size: 12, fill: BLUE }) + TS(G.X(8) + 4, G.Y(0.1) + 2, NO2, { size: 12, fill: RED });
    return o + T(x + 108, 200, name, { size: 12.5, halo: '' });
  };
  return svg(460, 208, panel(0, '(가) ' + N2O4 + '만 0.10 mol/L', 0.1, 0) + panel(230, '(나) ' + NO2 + '만 0.20 mol/L', 0, 0.2));
};
const c1Rate = () => {
  const G = graph({ x0: 46, y0: 168, w: 260, h: 130, xm: 10, ym: 10, xticks: [], yticks: [], xname: '시간', yname: '반응 속도', grid: false });
  const f = settle(9, 4, 6.5), r = settle(0, 4, 6.5);
  let o = G.g + curve(G, f, 0, 10, { c: RED }) + curve(G, r, 0, 10, { c: BLUE }) + line(G.X(6.5), G.Y(0), G.X(6.5), G.Y(4), { c: C.soft, w: 1, dash: '4 3' });
  o += TS(G.X(1.1), G.Y(8.4), '정반응 속도', { fill: RED }) + TS(G.X(1.4), G.Y(1.2), '역반응 속도', { fill: BLUE }) + T(G.X(8.4), G.Y(5.2), '같다', { size: 12.5 }) + T(G.X(6.5), G.Y(0) + 17, '평형 시작', { size: 12, halo: '' });
  return svg(340, 208, o);
};
const c1Iso = () => {
  const beaker = (x, star) => {
    let o = path(`M${x} 26V118q0 10 10 10h90q10 0 10-10V26`, { w: 1.8 }) + rect(x + 2, 46, 106, 80, '#e4f3fb') + rect(x + 2, 104, 106, 24, '#e8d98c', 'rx="4"');
    for (let i = 0; i < 22; i++) o += dot(x + 8 + 92 * seed(i + 3), 109 + 14 * seed(i + 8), 3, '#a58f2c');
    for (let i = 0; i < 6; i++) o += circ(x + 16 + 78 * seed(i + 21), 56 + 36 * seed(i + 31), 4.5, '#6aa6c9');
    const star5 = (cx, cy) => T(cx, cy + 5, '★', { size: 14, fill: '#d23b2f', halo: '' });
    if (star) { o += star5(x + 30, 66) + star5(x + 74, 80) + star5(x + 52, 56); }
    else o += star5(x + 30, 66) + star5(x + 40, 116) + star5(x + 80, 120);
    return o;
  };
  let o = beaker(10, true) + beaker(252, false) + A(130, 78, 238, 78, { c: C.soft, w: 2.4 }) + T(184, 66, '시간이 지난 뒤', { size: 12.5 });
  o += T(65, 146, '★를 넣은 직후', { size: 12, halo: '' }) + T(307, 146, '고체에서도 ★ 검출', { size: 12, halo: '' }) + TS(122, 118, '고체 AgI', { size: 11.5 });
  return svg(380, 154, o);
};

const i1Cups = () => {
  const cyl = (x, name, level) => {
    let o = path(`M${x} 30V150q0 8 8 8h44q8 0 8-8V30`, { w: 1.8 });
    if (level) o += rect(x + 2, 156 - level * 1.2, 56, level * 1.2, '#bfe2f5');
    for (let i = 1; i <= 5; i++) o += line(x + 60 - 12, 158 - i * 22, x + 60, 158 - i * 22, { c: C.soft, w: 1 });
    return o + T(x + 30, 178, name, { size: 13, halo: '' });
  };
  let o = cyl(30, 'A (90 mL)', 90) + cyl(230, 'B (0 mL)', 0);
  o += Q(94, 58, 162, 20, 226, 58, { c: BLUE, w: 3 }) + T(160, 24, 'A의 1/2 덜어 옮김', { size: 12, fill: BLUE });
  o += Q(226, 116, 162, 156, 94, 116, { c: RED, w: 3 }) + T(160, 160, 'B의 1/4 덜어 옮김', { size: 12, fill: RED });
  return svg(320, 188, o);
};
const i1Graph = () => {
  const G = graph({ x0: 52, y0: 168, w: 240, h: 128, xm: 5.3, ym: 100, xticks: [1, 2, 3, 4, 5], yticks: [30, 60, 90], xname: '옮긴 횟수', yname: '부피(mL)' });
  const a = [90, 45, 34, 31, 30, 30], b = [0, 45, 56, 59, 60, 60];
  let o = G.g + poly(a.map((v, i) => [G.X(i), G.Y(v)]), { c: BLUE }) + poly(b.map((v, i) => [G.X(i), G.Y(v)]), { c: RED });
  a.forEach((v, i) => { o += dot(G.X(i), G.Y(v), 3.2, BLUE) + dot(G.X(i), G.Y(b[i]), 3.2, RED); });
  o += TS(G.X(5) + 8, G.Y(30) + 5, 'A', { fill: BLUE, size: 13 }) + TS(G.X(5) + 8, G.Y(60) + 5, 'B', { fill: RED, size: 13 });
  return svg(340, 208, o);
};

// ── 2. 평형 상수
const c2Size = () => {
  const bar = (x, K, fb) => {
    const h = 100, y = 24;
    let o = rect(x, y, 56, h, '#cfd8e3') + rect(x, y + h * (1 - fb), 56, h * fb, '#d9744f') + box(x, y, 56, h, { fill: 'none', rx: 3 });
    return o + T(x + 28, 142, 'K = ' + K, { size: 12.5, halo: '' });
  };
  let o = bar(40, '99', 0.99) + bar(160, '1', 0.5) + bar(280, '0.01', 0.0099);
  o += rect(30, 154, 14, 11, '#cfd8e3', 'stroke="#2a241c" stroke-width=".8"') + TS(49, 164, 'A', { size: 12.5 }) + rect(92, 154, 14, 11, '#d9744f', 'stroke="#2a241c" stroke-width=".8"') + TS(111, 164, 'B', { size: 12.5 });
  o += T(68, 16, 'B가 대부분', { size: 11.5 }) + T(188, 16, '반반', { size: 11.5 }) + T(308, 16, 'A가 대부분', { size: 11.5 });
  return svg(380, 172, o);
};
const c2Var = () => {
  const cell = (x, a, b) => box(x, 36, 112, 58, { fill: '#fff', rx: 10 }) + T(x + 56, 58, a, { size: 12, halo: '' }) + T(x + 56, 82, b, { size: 15, fill: BLUE, halo: '' });
  let o = cell(2, '원래 식', 'K') + cell(174, '거꾸로', '1 ÷ K') + cell(346, '계수 × 2', 'K' + sup('2'));
  o += A(118, 65, 170, 65, { c: C.soft, w: 2.2 }) + A(290, 65, 342, 65, { c: C.soft, w: 2.2 }) + T(230, 22, '반응식을 바꾸면 값이 따라 바뀐다', { size: 12.5 });
  o += T(144, 56, '뒤집기', { size: 11.5 }) + T(316, 56, '2배', { size: 11.5 });
  return svg(462, 100, o);
};
const flaskShape = (x, y, fill) => path(`M${x + 30} ${y}V${y + 30}L${x} ${y + 100}q-4 12 8 12h104q12 0 8-12L${x + 90} ${y + 30}V${y}`, { w: 1.8, fill });
const i2Flask = () => {
  const dots = (x, list) => list.map(([k, n], j) => Array.from({ length: n }, (_, i) => {
    const s = j * 17 + i * 5, px = x + 26 + 68 * seed(s), py = 56 + 58 * seed(s + 3);
    if (k === 'H') return mol(px, py, 3.4, '#eef2f6') + mol(px + 6, py, 3.4, '#eef2f6');
    if (k === 'I') return mol(px, py, 5.2, PUR) + mol(px + 8, py, 5.2, PUR);
    return mol(px, py, 3.4, '#eef2f6') + mol(px + 6, py, 5.2, PUR);
  }).join('')).join('');
  let o = flaskShape(10, 14, '#e2cff0') + dots(10, [['H', 4], ['I', 4]]) + flaskShape(232, 14, '#f3ebf9') + dots(232, [['H', 1], ['I', 1], ['HI', 6]]);
  o += A(150, 74, 214, 74, { c: C.soft, w: 2.4 }) + T(70, 148, '처음: H' + sub(2) + ', I' + sub(2), { size: 12.5, halo: '' }) + T(292, 148, '평형: H' + sub(2) + ', I' + sub(2) + ', HI', { size: 12.5, halo: '' });
  return svg(360, 154, o);
};

// ── 3. 반응 지수
const c3Line = () => {
  let o = A(20, 60, 390, 60, { w: 2.2 }) + line(205, 46, 205, 74, { w: 3, c: GRN }) + T(205, 34, 'K (평형)', { fill: GRN, size: 14 });
  o += T(96, 34, 'Q < K', { fill: BLUE, size: 14 }) + A(60, 84, 170, 84, { c: BLUE, w: 3 }) + T(108, 104, '정반응 우세 → Q 증가', { fill: BLUE, size: 12 });
  o += T(314, 34, 'Q > K', { fill: RED, size: 14 }) + A(350, 84, 240, 84, { c: RED, w: 3 }) + T(302, 104, '역반응 우세 → Q 감소', { fill: RED, size: 12 });
  o += TS(392, 64, 'Q', { size: 13 }) + T(24, 76, '0', { size: 12 });
  return svg(410, 112, o);
};
const c3Q = () => {
  const G = graph({ x0: 56, y0: 170, w: 250, h: 130, xm: 10, ym: 0.9, xticks: [], yticks: [0.2, 0.4, 0.6, 0.8], xname: '시간', yname: 'Q' });
  const up = settle(0, 0.2, 6.5), dn = settle(0.8, 0.2, 6.5);
  let o = G.g + line(G.X(0), G.Y(0.2), G.X(10), G.Y(0.2), { c: GRN, w: 1.6, dash: '6 4' }) + curve(G, dn, 0, 10, { c: RED }) + curve(G, up, 0, 10, { c: BLUE });
  o += TS(G.X(2.1), G.Y(0.62), 'Q > K에서 출발', { fill: RED }) + TS(G.X(2.2), G.Y(0.07), 'Q = 0에서 출발', { fill: BLUE }) + TS(G.X(10) + 4, G.Y(0.2) - 6, 'K', { fill: GRN, size: 14 });
  return svg(340, 210, o);
};
const i3Mix = () => {
  const data = [['(가)', '0.10', '0.10'], ['(나)', '0.05', '0.10'], ['(다)', '0.10', '0.20'], ['(라)', '0.20', '0.10']];
  let o = '';
  data.forEach(([name, a, b], i) => {
    const x = 4 + (i % 2) * 118, y = 4 + Math.floor(i / 2) * 82;
    o += box(x, y, 110, 76, { fill: '#fbeadb', rx: 10 }) + T(x + 55, y + 20, name, { size: 13.5, halo: '' });
    o += T(x + 55, y + 44, '[' + N2O4 + '] ' + a, { size: 13, halo: '' }) + T(x + 55, y + 66, '[' + NO2 + '] ' + b, { size: 13, halo: '' });
  });
  o += T(118, 180, '단위: mol/L (K = 0.20)', { size: 13, halo: '' });
  return svg(320, 186, `<g transform="translate(42 0)">${o}</g>`);
};

// ── 4. 평형 이동
const triple = (shot, labels, names, W = 420, sh = 12) => o => {
  const p = put.fit(shot, 0, 0, W, W * 0.62);
  const H = W * 0.62 + 24;
  let s = p.g;
  names.forEach((a, i) => { const [x] = p.at(a); s += T(x, H - 6, labels[i], { size: 12.5, halo: '' }); });
  return svg(W, H, s);
};
const c4Fescn = () => triple('fescn', ['(가) 처음', '(나) Fe' + sup('3+') + ' 넣음', '(다) Fe' + sup('3+') + ' 없앰'], ['a', 'b', 'd'])();
const c4Cocl = () => triple('cocl', ['(가) 얼음물', '(나) 실온', '(다) 뜨거운 물'], ['a', 'b', 'd'])();
const c4Temp = () => triple('no2temp', ['(가) 얼음물', '(나) 실온', '(다) 뜨거운 물'], ['cold', 'room', 'hot'], 420)();
const c4Syr = () => triple('syr', ['(가) 처음', '(나) 압축 직후', '(다) 새 평형'], ['a', 'b', 'd'], 360)();
const c4Conc = () => {
  const x = 0.107, t1 = 4;
  const step = (a0, a1, b) => t => t < t1 ? a0 : settle(a1, b, 4.5)(t - t1);
  const G = graph({ x0: 52, y0: 176, w: 280, h: 138, xm: 10, ym: 0.9, xticks: [], yticks: [0.2, 0.4, 0.6, 0.8], xname: '시간', yname: 'mol/L' });
  const fa = step(0.4, 0.4, 0.4 - x), fb = step(0.4, 0.8, 0.8 - x), fc = step(0.4, 0.4, 0.4 + x);
  let o = G.g + line(G.X(t1), G.Y(0), G.X(t1), G.Y(0.9), { c: C.soft, w: 1, dash: '4 3' }) + T(G.X(t1), G.Y(0) + 17, 't' + sub(1), { size: 13, halo: '' });
  o += curve(G, fa, 0, 10, { c: BLUE, n: 200 }) + curve(G, fb, 0, 10, { c: RED, n: 200 }) + curve(G, fc, 0, 10, { c: GRN, n: 200 }) + line(G.X(t1), G.Y(0.4), G.X(t1), G.Y(0.8), { c: RED, w: 2.4 });
  o += TS(G.X(10) + 6, G.Y(0.4 - x) + 5, 'A', { fill: BLUE, size: 13 }) + TS(G.X(10) + 6, G.Y(0.8 - x) + 5, 'B', { fill: RED, size: 13 }) + TS(G.X(10) + 6, G.Y(0.4 + x) + 5, 'C', { fill: GRN, size: 13 });
  o += TS(G.X(t1) + 8, G.Y(0.83), 'B를 넣음', { fill: RED, size: 12 });
  return svg(370, 216, o);
};
const c4Haber = () => {
  const G = graph({ x0: 56, y0: 184, w: 250, h: 146, xm: 320, ym: 80, xlo: 80, xticks: [100, 200, 300], yticks: [20, 40, 60, 80], xname: '압력(기압)', yname: 'NH' + sub(3) + ' 비율(%)' });
  const data = [['300 ℃', [52, 63, 71], BLUE], ['400 ℃', [25, 36, 47], GRN], ['500 ℃', [11, 18, 26], RED]];
  let o = G.g;
  for (const [name, v, c] of data) {
    const pts = [[100, v[0]], [200, v[1]], [300, v[2]]];
    o += poly(pts.map(([p, y]) => [G.X(p), G.Y(y)]), { c }) + pts.map(([p, y]) => dot(G.X(p), G.Y(y), 3.2, c)).join('') + TS(G.X(300) + 8, G.Y(v[2]) + 5, name, { fill: c, size: 12.5 });
  }
  return svg(366, 224, o);
};
const c4Hb = () => {
  const panel = (x, name, sub2, fill) => box(x, 8, 130, 118, { fill, rx: 12 }) + T(x + 65, 30, name, { size: 13.5, halo: '' }) + T(x + 65, 48, sub2, { size: 11.5, halo: '' });
  const hb = (cx, cy, n) => circ(cx, cy, 22, '#c8463d', 'stroke="#6e1f18" stroke-width="1.4"') + T(cx, cy + 5, 'Hb', { size: 13, fill: '#fff', halo: '' })
    + [[-24, -10], [24, -10], [-22, 18], [22, 18]].slice(0, n).map(([dx, dy]) => mol(cx + dx, cy + dy, 6, '#3f78c8')).join('');
  let o = panel(2, '폐', 'O' + sub(2) + '가 많다', '#e7f0fb') + panel(268, '조직', 'O' + sub(2) + '가 적다', '#fbeee6') + hb(67, 88, 4) + hb(333, 88, 1);
  o += A(140, 72, 260, 72, { c: RED, w: 3 }) + T(200, 62, '산소를 싣고', { size: 12, fill: RED }) + A(260, 106, 140, 106, { c: BLUE, w: 3 }) + T(200, 124, '산소를 내놓고', { size: 12, fill: BLUE });
  o += T(200, 146, 'Hb + 4O' + sub(2) + ' ⇌ Hb(O' + sub(2) + ')' + sub(4), { size: 13 });
  return svg(400, 154, o);
};
const i4Fescn = () => {
  const p = put.fit('fescn', 40, 0, 320, 180);
  let o = p.g;
  ['① 처음', '② Fe(NO' + sub(3) + ')' + sub(3), '③ Na' + sub(2) + 'HPO' + sub(4)].forEach((t, i) => { o += T(p.at(['a', 'b', 'd'][i])[0], 198, t, { size: 12.5, halo: '' }); });
  return svg(400, 204, o);
};
const i4Soda = () => {
  const p = put.fit('soda', 0, 0, 360, 184);
  return svg(360, 208, p.g + T(p.at('a')[0] - 26, 202, '(가) 당기기 전', { size: 13, halo: '' }) + T(p.at('b')[0] + 26, 202, '(나) 당긴 뒤', { size: 13, halo: '' }));
};
const stm = () => {
  const bx = (x, y, w, h, fill, a, b) => box(x, y, w, h, { fill, rx: 9 }) + T(x + w / 2, y + h / 2 + (b ? -4 : 5), a, { size: 12.5, halo: '' }) + (b ? T(x + w / 2, y + h / 2 + 14, b, { size: 11.5, halo: '' }) : '');
  let o = bx(4, 50, 72, 58, '#e8eefb', N2 + ', ' + H2) + bx(100, 50, 66, 58, '#f2e8f6', '압축', '높은 압력') + bx(190, 40, 98, 78, '#fbeedd', '반응기', '철 촉매 400~500 ℃') + bx(312, 50, 66, 58, '#e6f1ea', '냉각기', 'NH' + sub(3) + ' 액화');
  for (const [a, b] of [[76, 100], [166, 190], [288, 312]]) o += A(a, 79, b, 79, { w: 2.2 });
  o += A(345, 108, 345, 146, { c: GRN, w: 2.6 }) + T(345, 164, '액체 NH' + sub(3), { size: 12.5, fill: GRN });
  o += path('M350 50V16H38V50', { c: BLUE, w: 2.2 }) + A(38, 36, 38, 50, { c: BLUE, w: 2.2 }) + T(194, 14, '남은 N' + sub(2) + ', H' + sub(2) + '는 다시', { size: 12, fill: BLUE });
  return svg(384, 172, o);
};

export const FIGC = { map, c1Rev, c1Phase, c1Graph, c1Rate, c1Iso, i1Cups, i1Graph, c2Size, c2Var, i2Flask, c3Line, c3Q, i3Mix, c4Fescn, c4Cocl, c4Temp, c4Syr, c4Conc, c4Haber, c4Hb, i4Fescn, i4Soda, stm };
