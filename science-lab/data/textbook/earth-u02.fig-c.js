// 지구과학 2단원 개념·탐구·유형·정리 그림
import { C, svg, SHOTS, imgW, imgH, r1, fitQ, RED, BLUE, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, INK, SOFT, DEEP, HOT, COOL, ROCK, rockDefs, area, wave, section, flat, slope, fold, legend, fossil, column, smooth, depthTemp, korea, sed, cycle } from './earth-u02.fig-lib.js';

// ── 개념 지도
function map({ blank = false, answer = false } = {}) {
  const cols = [
    ['연대 정하기', '#e6f1ea', '#2e7d52', [['앞뒤의 순서', '상대 연령', '㉠'], '지사학 법칙', ['몇 년 전인지', '절대 연령', '㉡'], '반감기']],
    ['환경과 생물', '#e8eefb', '#2f5fb0', ['표준 화석', '시상 화석', '퇴적 구조', '고기후 연구']],
    ['암석과 구조', '#fbeedd', '#a85d16', ['마그마 → 화성암', ['열·압력을 받아', '변성암', '㉢'], '습곡·단층·절리', '암석의 순환']],
    ['우리 땅', '#f2e8f6', '#7b4a9a', ['한반도의 암석', ['보전하며 배우는 곳', '지질공원', '㉣'], '보전과 교육', '지역 경제']],
  ];
  const w = 108, gap = 16;
  let o = '';
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 204, { fill, c, sw: 1.3, rx: 10 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="10"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, head, { size: 13.5, fill: '#fff', halo: '' });
    let y = 39;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it;
        o += box(x + 6, y, w - 12, 42, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 15, pre, { size: 10.8, w: 600, halo: '' });
        if (blank) o += box(cx - 38, y + 21, 76, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, y + 34, answer ? word : mark, { size: 12, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, y + 34, word, { size: 12.5, fill: c, halo: '' });
        y += 46;
      } else { o += box(x + 6, y, w - 12, 34, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 22, it, { size: 11.3, halo: '' }); y += 38; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: C.soft, w: 2.4, head: 7 });
  });
  return svg(480, 208, o);
}

// ── 1. 상대 연령과 절대 연령
const l1Uniform = () => {
  let o = '';
  const panel = (x, title) => rect(x, 24, 214, 128, '#fff', `stroke="${INK}" stroke-width="1.2" rx="8"`) + T(x + 107, 16, title, { size: 13 });
  o += panel(4, '오늘: 얕은 물가의 모래');
  o += rect(10, 30, 202, 64, '#cfe6ef') + rect(10, 94, 202, 52, '#eedca6');
  let d = 'M10 100';
  for (let x = 10; x < 212; x += 34) d += `Q${x + 17} 112 ${x + 34} 100`;
  o += `<path d="${d}" fill="none" stroke="#8d7446" stroke-width="2.2"/>`;
  for (let y = 40; y < 90; y += 18) o += smooth([[20, y], [44, y - 6], [68, y], [92, y - 6], [116, y], [140, y - 6], [164, y], [188, y - 6], [204, y]], { c: '#4a93b5', w: 1.6 });
  o += A(70, 70, 120, 70, { c: COOL, w: 2.4 }) + T(160, 76, '물의 흔들림', { size: 12, fill: COOL });
  o += T(111, 134, '물결 자국(연흔)', { size: 12.5, fill: '#6b5326' });
  o += panel(262, '과거: 암석에 남은 무늬');
  o += rect(268, 30, 202, 116, '#c9bfa8');
  for (let y = 52; y < 140; y += 26) {
    let p = `M268 ${y}`;
    for (let x = 268; x < 470; x += 34) p += `Q${x + 17} ${y + 13} ${x + 34} ${y}`;
    o += `<path d="${p}" fill="none" stroke="#6d5a38" stroke-width="2.6"/>`;
  }
  o += box(318, 122, 104, 20, { fill: '#fff', c: INK, sw: 1, rx: 5 }) + T(370, 136, '사암의 연흔', { size: 12, halo: '' });
  o += A(222, 90, 256, 90, { c: DEEP, w: 3 }) + T(239, 80, '같은 원리', { size: 11.5, fill: DEEP });
  o += T(240, 172, '→ 이 암석은 얕은 물속에서 쌓인 퇴적물이었을 것이다.', { size: 12.5, fill: DEEP });
  return svg(480, 180, o);
};

const l1Intrude = () => {
  const R = rockDefs(['shale', 'sand', 'lime', 'granite']);
  let o = R.defs;
  const box_ = [14, 14, 376, 190];
  o += area([[14, 190], [14, 140], [376, 140], [376, 190]], R.fill('shale')) + area([[14, 140], [14, 90], [376, 90], [376, 140]], R.fill('sand')) + area([[14, 90], [14, 40], [376, 40], [376, 90]], R.fill('lime'));
  const P = [[150, 190], [170, 150], [160, 110], [184, 80], [206, 62], [232, 76], [236, 116], [222, 148], [246, 190]];
  o += `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="none" stroke="#a5482f" stroke-width="13" stroke-dasharray="1.8 2.6" stroke-linejoin="round"/>`;
  o += area(P, R.fill('granite'), { w: 1.4 });
  o += area([[186, 122], [206, 118], [210, 134], [190, 140]], R.fill('sand'), { w: 1.4 });
  o += rect(box_[0], 40, box_[2] - box_[0], 150, 'none', `stroke="${INK}" stroke-width="1.3"`);
  o += line(206, 100, 290, 34, { c: INK, w: 1 }) + TS(292, 32, '관입암 P', { size: 13 });
  o += line(196, 130, 104, 34, { c: INK, w: 1 }) + TE(102, 32, '포획암(사암 조각)', { size: 13 });
  o += line(238, 100, 300, 210, { c: '#a5482f', w: 1 }) + TS(250, 222, '열을 받아 변한 부분', { size: 12.5, fill: '#8a3a22' });
  o += T(70, 170, '셰일', { size: 12.5 }) + T(70, 118, '사암', { size: 12.5 }) + T(70, 68, '석회암', { size: 12.5 });
  return svg(390, 232, o);
};

const l1Unconf = () => {
  const names = ['① 퇴적', '② 습곡·융기', '③ 침식', '④ 다시 가라앉아 퇴적'];
  const R = rockDefs(['shale', 'sand', 'lime', 'cong']);
  let o = R.defs;
  const W = 112, H = 118, G = 11;
  names.forEach((n, i) => {
    const x = 2 + i * (W + G), y = 26, id = R.id + 'u' + i;
    o += `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${W}" height="${H}"/></clipPath><g clip-path="url(#${id})">` + rect(x, y, W, H, '#dbeef5');
    const bend = i ? 14 : 0;
    const top = (base) => { const p = []; for (let k = 0; k <= 24; k++) { const t = k / 24; p.push([x + W * t, base - bend * Math.sin(t * Math.PI * 1.6)]); } return p; };
    const layer = (b, t, f) => area([...top(t), ...top(b).reverse()], R.fill(f), { w: 1 });
    o += layer(y + H + 20, y + 92, 'shale') + layer(y + 92, y + 70, 'sand') + layer(y + 70, y + 46, 'lime');
    if (i >= 2) { o += rect(x, y, W, 52, '#dbeef5'); o += wave(() => y + 52, x, x + W, { amp: 2, per: 16, w: 2.6 }); }
    if (i === 3) o += area([[x, y + 52], [x + W, y + 52], [x + W, y + 38], [x, y + 38]], R.fill('cong'), { w: 1 }) + area([[x, y + 38], [x + W, y + 38], [x + W, y + 14], [x, y + 14]], R.fill('sand'), { w: 1 }) + wave(() => y + 52, x, x + W, { amp: 2, per: 16, w: 2.6 });
    o += `</g>` + rect(x, y, W, H, 'none', `stroke="${INK}" stroke-width="1.2"`) + T(x + W / 2, 18, n, { size: 12 });
    if (i < 3) o += A(x + W + 1, y + H / 2, x + W + G - 1, y + H / 2, { c: DEEP, w: 2.2, head: 6 });
  });
  o += line(449, 26 + 52, 449, 160, { c: INK, w: 1 }) + T(424, 174, '부정합면', { size: 12.5, fill: '#5a3d1e' });
  o += T(240, 190, '부정합면 위아래에는 긴 시간의 공백이 있다.', { size: 12.5, fill: DEEP });
  return svg(480, 198, o);
};

const l1Correl = () => {
  let o = '';
  const cols = [
    ['(가) 지역', [{ k: 'lime', h: 38, f: ['trilo'] }, { k: 'tuff', h: 16 }, { k: 'sand', h: 36 }, { k: 'shale', h: 34, f: ['ammo'] }]],
    ['(나) 지역', [{ k: 'sand', h: 26 }, { k: 'lime', h: 40, f: ['trilo'] }, { k: 'tuff', h: 16 }, { k: 'sand', h: 26 }, { k: 'shale', h: 30, f: ['ammo'] }]],
    ['(다) 지역', [{ k: 'lime', h: 30, f: ['trilo'] }, { k: 'tuff', h: 16 }, { k: 'shale', h: 40, f: ['ammo'] }]],
  ];
  const xs = [34, 196, 358], W = 90, base = 188;
  const tops = [];
  cols.forEach(([name, ls], i) => {
    o += column(xs[i], base, W, ls) + T(xs[i] + W / 2, base + 20, name, { size: 13 });
    let y = base; const t = [];
    for (const l of ls) { t.push({ k: l.k, f: l.f, y0: y - l.h, y1: y }); y -= l.h; }
    tops.push(t);
  });
  const find = (t, k) => t.find(l => l.k === k);
  for (let i = 0; i < 2; i++) {
    const a = find(tops[i], 'tuff'), b = find(tops[i + 1], 'tuff');
    o += line(xs[i] + W, a.y0, xs[i + 1], b.y0, { c: '#a5482f', w: 1.8, dash: '5 3' }) + line(xs[i] + W, a.y1, xs[i + 1], b.y1, { c: '#a5482f', w: 1.8, dash: '5 3' });
  }
  o += pill(240, 14, '응회암(열쇠층)은 점선으로 잇는다', { size: 12, c: '#a5482f', tc: '#8a3a22' });
  o += legend(30, base + 30, ['lime', 'tuff', 'sand', 'shale']);
  return svg(480, 232, o);
};

const l1Grid = () => {
  let o = '';
  const counts = [16, 8, 4, 2], lab = ['처음', '1번 뒤', '2번 뒤', '3번 뒤'], frac = ['1', '1/2', '1/4', '1/8'];
  counts.forEach((n, i) => {
    const x = 8 + i * 118;
    o += T(x + 50, 14, lab[i], { size: 13 }) + box(x, 22, 100, 100, { fill: '#fff', c: INK, sw: 1.1, rx: 8 });
    const order = [0, 2, 5, 7, 8, 10, 13, 15, 1, 3, 4, 6, 9, 11, 12, 14];
    for (let j = 0; j < 16; j++) {
      const cx = x + 14 + (j % 4) * 24, cy = 36 + Math.floor(j / 4) * 24, parent = order.indexOf(j) < n;
      o += circ(cx, cy, 9, parent ? '#c2452d' : '#fff', `stroke="${INK}" stroke-width="1.2"`);
    }
    o += T(x + 50, 140, `모원소 ${frac[i]}`, { size: 12.5, fill: '#8a2a1a' });
    if (i < 3) o += A(x + 102, 72, x + 116, 72, { c: DEEP, w: 2.2, head: 6 });
  });
  o += circ(150, 160, 7, '#c2452d', `stroke="${INK}"`) + TS(163, 165, '모원소', { size: 12.5 }) + circ(250, 160, 7, '#fff', `stroke="${INK}"`) + TS(263, 165, '자원소', { size: 12.5 });
  return svg(480, 172, o);
};

const l1Curve = () => {
  const G = graph({ x0: 62, y0: 190, w: 270, h: 150, xm: 4, ym: 100, xticks: [0, 1, 2, 3, 4], yticks: [0, 25, 50, 75, 100], yname: '비율(%)', xname: '지난 반감기 횟수', grid: true, size: 12.5 });
  const P = f => [0, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 3.5, 4].map(t => [G.X(t), G.Y(f(t))]);
  let o = G.g + smooth(P(t => 100 * 0.5 ** t), { c: HOT, w: 2.8 }) + smooth(P(t => 100 - 100 * 0.5 ** t), { c: COOL, w: 2.8, dash: '7 4' });
  o += [1, 2, 3].map(t => dot(G.X(t), G.Y(100 * 0.5 ** t), 4, HOT)).join('');
  o += TS(G.X(2.6), G.Y(100 * 0.5 ** 2.6) - 10, '모원소', { size: 13, fill: HOT }) + TS(G.X(2.4), G.Y(100 - 100 * 0.5 ** 2.4) + 20, '자원소', { size: 13, fill: COOL });
  return svg(390, 232, o);
};

const l1Age = () => {
  const ys = [190, 140, 88, 52];
  let o = section({
    box: [30, 20, 380, 190],
    layers: [{ k: 'sand', top: flat(140) }, { k: 'sand' }],
    over: [{ k: 'shale', bot: flat(100), top: flat(70) }, { k: 'tuff', bot: flat(70), top: flat(54) }, { k: 'lime', bot: flat(54), top: flat(20) }],
    intr: [{ k: 'granite', p: [[150, 190], [160, 130], [182, 98], [232, 96], [246, 130], [262, 190]], bake: true }],
    unc: [flat(100)],
  });
  o += tag(62, 165, 'X', { r: 11, size: 13 }) + tag(206, 150, 'P', { r: 11, size: 13 }) + tag(62, 85, 'Y', { r: 11, size: 13 }) + tag(62, 62, 'T', { r: 11, size: 13 }) + tag(62, 36, 'Z', { r: 11, size: 13 });
  o += T(330, 160, 'P: 2억 년', { size: 13, fill: '#8a2a1a' }) + T(326, 66, 'T: 1억 년', { size: 13, fill: '#8a2a1a' });
  o += T(200, 216, '→ Y가 쌓인 때: 2억 년 전과 1억 년 전 사이', { size: 12.5, fill: DEEP });
  return svg(400, 224, o);
};

// ── 탐구 1
const i1Logs = () => {
  const cols = [
    ['(가)', [{ k: 'shale', h: 34, f: ['trilo'] }, { k: 'sand', h: 28 }, { k: 'lime', h: 34, f: ['fusu'] }, { k: 'tuff', h: 14 }, { k: 'shale', h: 30 }]],
    ['(나)', [{ k: 'sand', h: 28 }, { k: 'lime', h: 34, f: ['fusu'] }, { k: 'tuff', h: 14 }, { k: 'shale', h: 30 }, { k: 'sand', h: 32, f: ['ammo'] }]],
    ['(다)', [{ k: 'shale', h: 34, f: ['trilo'] }, { k: 'lime', h: 34, f: ['fusu'] }, { k: 'tuff', h: 14 }, { k: 'sand', h: 32, f: ['ammo'] }]],
  ];
  let o = '';
  cols.forEach(([n, ls], i) => { const x = 24 + i * 106; o += column(x, 180, 70, ls) + T(x + 35, 200, n, { size: 14 }); });
  o += legend(18, 208, ['shale', 'sand'], { gap: 26 }) + legend(176, 208, ['lime', 'tuff'], { gap: 14 });
  o += fossil('trilo', 30, 244, 0.85) + TS(46, 249, '삼엽충', { size: 12 }) + fossil('fusu', 130, 244, 0.85) + TS(146, 249, '방추충', { size: 12 }) + fossil('ammo', 236, 244, 0.85) + TS(252, 249, '암모나이트', { size: 12 });
  return svg(330, 258, o);
};

// ── 유형 1·2
const t1Sec = () => {
  const unc = x => 74 + 1.5 * Math.sin(x / 30);
  let o = section({
    box: [14, 14, 326, 200],
    layers: [{ k: 'shale', top: slope(176, -0.25, 14) }, { k: 'sand', top: slope(138, -0.25, 14) }, { k: 'lime' }],
    intr: [{ k: 'granite', p: [[196, 200], [206, 140], [214, 60], [244, 56], [250, 130], [266, 200]] }],
    over: [{ k: 'cong', bot: unc, top: flat(50) }, { k: 'shale', bot: flat(50), top: flat(10) }],
    unc: [unc],
  });
  o += tag(40, 186, 'A', { r: 11, size: 13 }) + tag(50, 148, 'B', { r: 11, size: 13 }) + tag(40, 104, 'C', { r: 11, size: 13 }) + tag(40, 62, 'D', { r: 11, size: 13 }) + tag(40, 32, 'E', { r: 11, size: 13 }) + tag(232, 140, 'P', { r: 11, size: 13 });
  o += legend(14, 208, ['shale', 'sand', 'lime'], { gap: 6 }) + legend(206, 208, ['cong'], { gap: 4 }) + legend(262, 208, ['granite'], { gap: 4 });
  return svg(340, 226, o);
};
const t1Correl = () => {
  let o = column(46, 108, 80, [{ k: 'lime', h: 27, f: ['trilo'] }, { k: 'shale', h: 22 }, { k: 'tuff', h: 11 }, { k: 'sand', h: 27, f: ['ammo'] }])
    + column(214, 108, 80, [{ k: 'shale', h: 26 }, { k: 'tuff', h: 11 }, { k: 'sand', h: 26, f: ['ammo'] }, { k: 'cong', h: 24 }])
    + T(86, 127, 'X 지역', { size: 14 }) + T(254, 127, 'Y 지역', { size: 14 });
  o += legend(22, 137, ['lime', 'shale', 'tuff'], { gap: 16 }) + legend(22, 157, ['sand', 'cong'], { gap: 16 });
  return svg(330, 174, o);
};
const t1Curve = () => {
  const G = graph({ x0: 58, y0: 190, w: 250, h: 150, xm: 8, ym: 100, xticks: [0, 2, 4, 6, 8], yticks: [0, 12.5, 25, 50, 100], yname: 'X의 비율(%)', xname: '시간(억 년)', grid: true, size: 12.5 });
  const P = [0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8].map(t => [G.X(t), G.Y(100 * 0.5 ** (t / 2))]);
  return svg(350, 230, G.g + smooth(P, { c: HOT, w: 2.8 }) + [2, 4, 6].map(t => dot(G.X(t), G.Y(100 * 0.5 ** (t / 2)), 4, HOT)).join(''));
};
const t1Age = () => {
  let o = section({
    box: [20, 14, 330, 190],
    layers: [{ k: 'sand' }],
    over: [{ k: 'shale', bot: flat(104), top: flat(72) }, { k: 'tuff', bot: flat(72), top: flat(56) }, { k: 'lime', bot: flat(56), top: flat(14) }],
    intr: [{ k: 'granite', p: [[130, 190], [142, 130], [164, 100], [208, 98], [222, 130], [236, 190]], bake: true }],
    unc: [flat(104)],
  });
  o += tag(48, 164, 'X', { r: 11, size: 13 }) + tag(184, 150, 'P', { r: 11, size: 13 }) + tag(48, 90, 'Y', { r: 11, size: 13 }) + tag(48, 64, 'T', { r: 11, size: 13 }) + tag(48, 34, 'Z', { r: 11, size: 13 });
  o += T(286, 160, 'P: 2억 년', { size: 13, fill: '#8a2a1a' }) + T(286, 68, 'T: 1억 년', { size: 13, fill: '#8a2a1a' });
  return svg(340, 198, o);
};

// ── 2. 지질시대
const eraBar = (x, y, w, h, { marks = false } = {}) => {
  const seg = [[46, 5.4, '#c9bfa8'], [5.4, 2.5, '#9fc7a0'], [2.5, 0.66, '#9ec0dc'], [0.66, 0, '#f2cc8f']];
  const X = a => x + (46 - a) / 46 * w;
  return { X, g: seg.map(([a, b, f]) => rect(X(a), y, X(b) - X(a), h, f, `stroke="${INK}" stroke-width="1.2"`)).join('') };
};
const l2Bar = () => {
  const B = eraBar(14, 22, 452, 34);
  let o = B.g + T(B.X(25), 44, '선캄브리아 시대 (약 88 %)', { size: 14, halo: '' });
  o += TS(12, 15, '46억 년 전', { size: 12.5 }) + TE(468, 15, '현재', { size: 12.5 }) + T(B.X(5.4) - 2, 15, '5.4억', { size: 12.5 });
  o += line(B.X(5.4), 18, B.X(5.4), 22, { c: INK, w: 1 });
  // 확대: 5억 4000만 년 전부터 지금까지
  const Z = a => 14 + (5.4 - a) / 5.4 * 452;
  o += line(B.X(5.4), 56, 14, 92, { c: SOFT, w: 1, dash: '4 3' }) + line(466, 56, 466, 92, { c: SOFT, w: 1, dash: '4 3' });
  o += rect(Z(5.4), 92, Z(2.5) - Z(5.4), 34, '#9fc7a0', `stroke="${INK}" stroke-width="1.2"`) + rect(Z(2.5), 92, Z(0.66) - Z(2.5), 34, '#9ec0dc', `stroke="${INK}" stroke-width="1.2"`) + rect(Z(0.66), 92, Z(0) - Z(0.66), 34, '#f2cc8f', `stroke="${INK}" stroke-width="1.2"`);
  o += T((Z(5.4) + Z(2.5)) / 2, 114, '고생대', { size: 14, halo: '' }) + T((Z(2.5) + Z(0.66)) / 2, 114, '중생대', { size: 14, halo: '' }) + T((Z(0.66) + Z(0)) / 2, 114, '신생대', { size: 13, halo: '' });
  o += TS(12, 142, '5억 4000만', { size: 12 }) + T(Z(2.5), 142, '2억 5000만', { size: 12 }) + T(Z(0.66), 142, '6600만', { size: 12 }) + TE(468, 142, '현재', { size: 12 });
  o += T(240, 160, '아래 띠는 위 띠의 오른쪽 끝(약 12 %)을 늘인 것이다.', { size: 12, fill: SOFT });
  return svg(480, 168, o);
};
const l2Range = () => {
  const X = a => 110 + (5.4 - a) / 5.4 * 340;
  let o = rect(X(5.4), 8, X(2.5) - X(5.4), 22, '#9fc7a0', `stroke="${INK}"`) + rect(X(2.5), 8, X(0.66) - X(2.5), 22, '#9ec0dc', `stroke="${INK}"`) + rect(X(0.66), 8, X(0) - X(0.66), 22, '#f2cc8f', `stroke="${INK}"`);
  o += T((X(5.4) + X(2.5)) / 2, 24, '고생대', { size: 12.5, halo: '' }) + T((X(2.5) + X(0.66)) / 2, 24, '중생대', { size: 12.5, halo: '' }) + T((X(0.66) + X(0)) / 2, 24, '신생대', { size: 12, halo: '' });
  const rows = [['trilo', '삼엽충', 5.2, 2.5], ['grapt', '필석', 5.0, 3.2], ['fusu', '방추충', 3.4, 2.5], ['ammo', '암모나이트', 4.0, 0.66, 2.5], ['bone', '공룡', 2.3, 0.66], ['numm', '화폐석', 0.66, 0.23], ['mammoth', '매머드', 0.03, 0.004], ['coral', '산호(시상)', 4.8, 0]];
  rows.forEach(([ic, name, a, b, solid], i) => {
    const y = 44 + i * 24;
    o += fossil(ic, 20, y, 0.85) + TS(36, y + 4, name, { size: 12.5 });
    const x0 = X(a), x1 = Math.max(X(b), X(a) + 4);
    if (solid) o += rect(x0, y - 5, X(solid) - x0, 10, '#d9c4a0', `stroke="${INK}" stroke-width=".8"`) + rect(X(solid), y - 7, x1 - X(solid), 14, '#a5724a', `stroke="${INK}" stroke-width="1"`);
    else o += rect(x0, y - 7, x1 - x0, 14, ic === 'coral' ? '#cfe0d0' : '#a5724a', `stroke="${INK}" stroke-width="1"`);
  });
  o += line(X(2.5), 32, X(2.5), 228, { c: SOFT, w: 1, dash: '4 3' }) + line(X(0.66), 32, X(0.66), 228, { c: SOFT, w: 1, dash: '4 3' });
  o += T(240, 242, '막대는 대략의 생존 범위이다. 진한 부분은 특히 번성한 때이다.', { size: 12, fill: SOFT });
  return svg(480, 250, o);
};
const l2Index = () => {
  const items = [['fos-trilo', '삼엽충', '표준(고생대)'], ['fos-ammo', '암모나이트', '표준(중생대)'], ['fos-coral', '산호', '시상(따뜻한 바다)'], ['fos-fern', '고사리', '시상(습한 육지)']];
  let o = '';
  items.forEach(([n, name, kind], i) => {
    const x = 2 + i * 120;
    o += box(x, 4, 114, 130, { fill: '#fff', c: INK, sw: 1, rx: 8 }) + imgW(n, x + 4, 8, 106).g;
    o += T(x + 57, 104, name, { size: 13 }) + T(x + 57, 122, kind, { size: 11.5, fill: SOFT, halo: '' });
  });
  return svg(480, 138, o);
};
const l2Struct = () => {
  const names = [['graded', '점이 층리'], ['cross', '사층리'], ['ripple', '연흔'], ['crack', '건열']];
  let o = '';
  names.forEach(([k, n], i) => { const x = 8 + i * 118; o += sed(k, x, 10, 104, 106) + T(x + 52, 134, n, { size: 13.5 }); });
  o += A(2, 104, 2, 24, { c: DEEP, w: 2, head: 7 }) + T(14, 148, '↑ 위(지표 쪽)', { size: 12, fill: DEEP, anchor: 'start' });
  return svg(480, 154, o);
};
const l2Proxy = () => {
  let o = '';
  const panel = (i, name, sub, art) => { const x = 4 + i * 119; return box(x, 4, 112, 156, { fill: '#fff', c: INK, sw: 1, rx: 8 }) + art(x + 56) + T(x + 56, 138, name, { size: 13 }) + T(x + 56, 153, sub, { size: 11.5, fill: SOFT, halo: '' }); };
  o += panel(0, '나무 나이테', '해마다', cx => Array.from({ length: 7 }, (_, i) => `<ellipse cx="${cx}" cy="62" rx="${46 - i * 6.4}" ry="${44 - i * 6}" fill="${i % 2 ? '#e3b884' : '#c98f55'}" stroke="#7a4f28" stroke-width="1.2"/>`).join('') + circ(cx, 62, 3, '#5a361c'));
  o += panel(1, '빙하 코어', '공기 방울', cx => rect(cx - 17, 14, 34, 98, '#dbeef7', `stroke="#3b6f96" stroke-width="1.4" rx="14"`) + [28, 44, 58, 74, 90, 102].map((y, i) => circ(cx - 7 + (i % 3) * 7, y, 3.4, '#fff', 'stroke="#3b6f96" stroke-width="1"')).join('') + [36, 66, 84].map(y => line(cx - 17, y, cx + 17, y, { c: '#8db8d4', w: 1.4 })).join(''));
  o += panel(2, '꽃가루 화석', '식물의 종류', cx => [[-20, 40, 15, '#e6c75a'], [18, 46, 12, '#c9a63e'], [-6, 80, 18, '#e2bd55'], [26, 88, 10, '#d4b04a']].map(([dx, y, r, f]) => circ(cx + dx, y, r, f, 'stroke="#7a5a18" stroke-width="1.2"') + Array.from({ length: 10 }, (_, k) => dot(cx + dx + Math.cos(k) * r * 0.62, y + Math.sin(k) * r * 0.62, 1.4, '#7a5a18')).join('')).join(''));
  o += panel(3, '해저 퇴적물', '유공충 껍데기', cx => fossil('numm', cx - 20, 44, 1.5) + fossil('fusu', cx + 20, 68, 1.3) + fossil('numm', cx - 8, 92, 1.1) + line(cx - 46, 108, cx + 46, 108, { c: '#8d7446', w: 3 }));
  return svg(480, 166, o);
};
const i2Scale = () => {
  const rows = [['나무 나이테', 3.6, '수천 년'], ['꽃가루', 5.3, '수만~수십만 년'], ['빙하 코어', 5.9, '약 80만 년'], ['해저 퇴적물', 7.6, '수천만 년 이상']];
  const X = v => 100 + (v - 2) / 6 * 190;
  let o = '';
  rows.forEach(([n, v, lab], i) => { const y = 14 + i * 38; o += TE(94, y + 16, n, { size: 12.5 }) + rect(X(2), y + 4, X(v) - X(2), 17, ['#c98f55', '#e6c75a', '#8db8d4', '#a5724a'][i], `stroke="${INK}"`) + TS(X(2), y + 35, lab, { size: 11.5, fill: SOFT }); });
  o += line(X(2), 8, X(2), 172, { c: INK, w: 1.4 });
  o += A(X(2), 180, X(8), 180, { c: INK, w: 1.3 }) + TE(312, 198, '더 오래전까지 →', { size: 12 });
  return svg(320, 204, o);
};
const t2Clock = () => {
  const cx = 110, cy = 104, R = 82, ang = f => -Math.PI / 2 + f * 2 * Math.PI;
  const sector = (a, b, fill) => { const p = ang(a), q = ang(b); return `<path d="M${cx} ${cy}L${r1(cx + R * Math.cos(p))} ${r1(cy + R * Math.sin(p))}A${R} ${R} 0 ${b - a > 0.5 ? 1 : 0} 1 ${r1(cx + R * Math.cos(q))} ${r1(cy + R * Math.sin(q))}Z" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`; };
  const f = a => (46 - a) / 46;
  let o = sector(0, f(5.4), '#c9bfa8') + sector(f(5.4), f(2.5), '#9fc7a0') + sector(f(2.5), f(0.66), '#9ec0dc') + sector(f(0.66), 1, '#f2cc8f');
  for (let h = 0; h < 24; h += 3) { const a = ang(h / 24); o += line(cx + (R - 5) * Math.cos(a), cy + (R - 5) * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), { c: INK, w: 1.4 }) + T(cx + (R + 12) * Math.cos(a), cy + (R + 12) * Math.sin(a) + 4, `${h}시`, { size: 12, halo: '' }); }
  const a = ang(f(2.5));
  o += line(cx, cy, cx + R * Math.cos(a), cy + R * Math.sin(a), { c: HOT, w: 2.6 }) + dot(cx, cy, 4, INK);
  o += T(cx + 2, cy + 36, '선캄브리아', { size: 12, halo: '' });
  o += T(cx + 50, 20, '?', { size: 20, fill: HOT });
  return svg(220, 206, o);
};
const t2Col = () => {
  let o = column(60, 170, 100, [{ k: 'lime', h: 42, f: ['coral'] }, { k: 'sand', h: 44, f: ['fern'] }, { k: 'shale', h: 46, f: ['ammo'] }]);
  o += tag(40, 149, 'A', { r: 11, size: 13 }) + tag(40, 106, 'B', { r: 11, size: 13 }) + tag(40, 61, 'C', { r: 11, size: 13 });
  o += legend(30, 182, ['lime', 'sand'], { gap: 12 }) + legend(30, 200, ['shale'], { gap: 8 });
  return svg(220, 216, o);
};
const t2Over = () => {
  let o = rect(40, 30, 200, 70, '#fff') + sed('graded', 40, 30, 200, 70, { flip: true }) + sed('crack', 40, 100, 200, 70, { flip: true });
  o += TE(34, 68, '(가)', { size: 13.5 }) + TE(34, 138, '(나)', { size: 13.5 });
  o += T(140, 18, '㉠', { size: 16 }) + T(140, 192, '㉡', { size: 16 });
  return svg(280, 200, o);
};
const t2Ice = () => {
  const G = graph({ x0: 62, y0: 108, w: 270, h: 76, xm: 40, ym: 4, ylo: -9, xticks: [], yticks: [-8, -4, 0], yname: '기온 편차(℃)', size: 12, grid: true });
  const G2 = graph({ x0: 62, y0: 232, w: 270, h: 76, xm: 40, ym: 300, ylo: 160, xticks: [0, 10, 20, 30, 40], xfmt: v => 40 - v, yticks: [200, 250, 300], yname: 'CO₂ (ppm)', xname: '만 년 전', size: 12, grid: true });
  const ky = [40, 38, 36, 34, 33, 31, 29, 27, 26, 24, 22, 20, 18, 16, 14, 13, 12, 11, 9, 7, 5, 3, 2, 1, 0];
  const tv = [-7, -5, -6, -7.5, 1.5, -3, -6, -7, -2, 0.5, -4, -6, -7.5, -8, -5, 1.5, -2, -5, -6, -7, -6, -8.5, -7, -0.5, 0];
  const cv = [200, 215, 200, 190, 280, 240, 205, 195, 250, 285, 230, 205, 190, 185, 210, 285, 255, 220, 200, 195, 205, 185, 195, 265, 280];
  // x축: 왼쪽이 옛날(40만 년 전), 오른쪽이 현재
  const X = (g, a) => g.X(40 - a);
  let o = G.g + G2.g + smooth(ky.map((a, i) => [X(G, a), G.Y(tv[i])]), { c: HOT, w: 2.2 }) + smooth(ky.map((a, i) => [X(G2, a), G2.Y(cv[i])]), { c: COOL, w: 2.2 });
  return svg(350, 270, o);
};

// ── 3. 마그마·화성암·변성
const l2Env = () => {
  let o = rect(4, 4, 472, 150, '#eaf5fb', `stroke="${INK}"`);
  o += area([[4, 154], [4, 70], [50, 46], [80, 70], [122, 58], [150, 82], [190, 86], [250, 90], [300, 118], [360, 138], [476, 142], [476, 154]], '#e7d29a', { w: 1.2 });
  o += area([[190, 86], [250, 90], [300, 118], [360, 138], [476, 142], [476, 40], [190, 40]], '#86c0da', { c: 'none', w: 0 });
  o += area([[190, 86], [250, 90], [300, 118], [360, 138], [476, 142]].concat([[476, 154], [190, 154]]), '#e7d29a', { w: 1.2 });
  o += smooth([[190, 42], [220, 36], [250, 44], [280, 36], [310, 44], [340, 36], [370, 44], [400, 36], [430, 44], [476, 38]], { c: '#fff', w: 2.4 });
  o += smooth([[304, 122], [330, 134], [360, 132], [392, 144], [430, 140]], { c: '#8a6a3a', w: 4 });
  const tagAt = (x, y, t, s) => box(x - 38, y, 76, 36, { fill: '#fff', c: INK, sw: 1, rx: 6 }) + T(x, y + 15, t, { size: 12.5, halo: '' }) + T(x, y + 30, s, { size: 11.5, fill: DEEP, halo: '' });
  o += tagAt(68, 6, '사막', '사층리') + tagAt(166, 100, '갯벌·호숫가', '건열') + tagAt(248, 6, '얕은 물', '연흔') + tagAt(420, 76, '깊은 바다', '점이 층리');
  o += line(68, 44, 76, 66, { c: INK, w: 1 }) + line(170, 100, 178, 84, { c: INK, w: 1 }) + line(248, 44, 232, 86, { c: INK, w: 1 }) + line(420, 114, 400, 138, { c: INK, w: 1 });
  return svg(480, 158, o);
};
const l2Climate = () => {
  const seg = [['선캄브리아 말', 'c', '빙하기'], ['고생대 전·중기', 'w', '대체로 온난'], ['고생대 말', 'c', '빙하기'], ['중생대', 'w', '온난'], ['신생대 제4기', 'c', '빙하기·간빙기']];
  let o = '';
  seg.forEach(([era, k, t], i) => { const x = 4 + i * 95; o += box(x, 6, 90, 56, { fill: k === 'c' ? '#cfe3f2' : '#f7d9b0', c: INK, sw: 1.1, rx: 8 }) + T(x + 45, 28, era, { size: 11.5, halo: '' }) + T(x + 45, 49, t, { size: 12.5, fill: k === 'c' ? '#1f5f8f' : '#8a4a10', halo: '' }) + (i < 4 ? A(x + 91, 34, x + 94, 34, { c: SOFT, w: 1.6, head: 5 }) : ''); });
  o += A(20, 74, 460, 74, { c: INK, w: 1.3 }) + T(240, 90, '시간의 흐름(길이는 실제 비율이 아니다)', { size: 12, fill: SOFT });
  return svg(480, 94, o);
};
const l3Melt = () => {
  const G = depthTemp({ x0: 60, y0: 34, w: 300, h: 170, size: 12.5 });
  let o = G.g;
  o += circ(G.X(0.62), G.Y(100), 4.5, INK) + TS(G.X(0.62) + 8, G.Y(100) + 4, 'P', { size: 13 });
  return svg(420, 290, o);
};
const l3Rocks = () => {
  const items = [['basalt', '현무암', '지표·어둡다'], ['granite', '화강암', '지하·밝다'], ['gabbro', '반려암', '지하·어둡다'], ['rhyolite', '유문암', '지표·밝다']];
  let o = '';
  items.forEach(([n, name, sub], i) => {
    const x = 4 + i * 119;
    o += box(x, 2, 112, 122, { fill: '#fff', c: INK, sw: 1, rx: 8 }) + imgW(n, x + 4, 6, 104).g;
    o += T(x + 56, 140, name, { size: 13.5 }) + T(x + 56, 156, sub, { size: 11.5, fill: SOFT, halo: '' });
  });
  return svg(480, 164, o);
};
const l3Aureole = () => {
  let o = '';
  const R = rockDefs(['shale', 'granite']);
  o += R.defs + T(110, 14, '접촉 변성', { size: 13.5 }) + T(358, 14, '광역 변성', { size: 13.5 });
  o += rect(10, 30, 200, 130, R.fill('shale'), `stroke="${INK}"`);
  const m = [[70, 160], [74, 122], [94, 104], [126, 102], [148, 122], [154, 160]];
  o += `<polygon points="${m.map(p => p.join(',')).join(' ')}" fill="none" stroke="#c2452d" stroke-width="34" stroke-opacity=".35" stroke-linejoin="round"/>` + `<polygon points="${m.map(p => p.join(',')).join(' ')}" fill="none" stroke="#c2452d" stroke-width="16" stroke-opacity=".55" stroke-linejoin="round"/>`;
  o += area(m, '#f08a5d', { w: 1.3 }) + T(112, 140, '마그마', { size: 13, halo: '' });
  o += line(152, 112, 176, 58, { c: INK, w: 1 }) + T(166, 52, '혼펠스', { size: 12.5 });
  o += T(48, 58, '셰일', { size: 12.5 });
  // 광역
  o += rect(248, 30, 224, 130, '#eadfce', `stroke="${INK}"`);
  for (let y = 70; y < 160; y += 18) o += smooth([[252, y], [290, y - 8], [330, y + 4], [372, y - 8], [420, y + 6], [470, y - 4]], { c: '#8d6e5a', w: 1.6 });
  o += A(266, 46, 316, 46, { c: HOT, w: 4, head: 11 }) + A(456, 46, 406, 46, { c: HOT, w: 4, head: 11 }) + T(360, 52, '판이 미는 힘', { size: 12.5 });
  o += T(360, 182, '넓은 범위의 열과 압력 → 편암·편마암(엽리)', { size: 12, fill: DEEP });
  o += T(110, 182, '좁은 범위의 열', { size: 12, fill: DEEP });
  return svg(480, 190, o);
};
const l3Fold = () => {
  const f = base => x => base + 30 * Math.cos((x - 20) / 180 * 2 * Math.PI);
  let o = section({
    box: [20, 34, 380, 170],
    layers: [{ k: 'sand', top: f(150) }, { k: 'shale', top: f(126) }, { k: 'lime', top: f(100) }, { k: 'sand' }],
  });
  o += tag(110, 22, '배사', { r: 14, size: 12 }) + line(110, 32, 110, 44, { c: INK, w: 1 });
  o += tag(200, 190, '향사', { r: 14, size: 12 }) + line(200, 178, 200, 168, { c: INK, w: 1 });
  o += A(22, 204, 100, 204, { c: HOT, w: 4, head: 11 }) + A(380, 204, 302, 204, { c: HOT, w: 4, head: 11 }) + T(200, 222, '양옆에서 미는 힘(횡압력)', { size: 13, fill: '#8a2a1a' });
  return svg(400, 232, o);
};
const l3Fault = () => {
  let o = '';
  const panel = (x, title, drop, arrows) => {
    let g = section({ box: [x, 32, x + 138, 122], layers: [{ k: 'sand', top: flat(100) }, { k: 'shale', top: flat(78) }, { k: 'lime', top: flat(56) }, { k: 'sand' }], fault: { a: [x + 52, 32], b: [x + 92, 122], drop } });
    g += T(x + 69, 18, title, { size: 13 }) + arrows(x);
    return g;
  };
  const down = x => A(x + 108, 44, x + 126, 84, { c: HOT, w: 3, head: 9 }) + T(x + 108, 138, '상반', { size: 12.5 }) + T(x + 26, 138, '하반', { size: 12.5 }) + T(x + 70, 158, '당기는 힘', { size: 12, fill: DEEP });
  const up = x => A(x + 124, 84, x + 106, 44, { c: HOT, w: 3, head: 9 }) + T(x + 108, 138, '상반', { size: 12.5 }) + T(x + 26, 138, '하반', { size: 12.5 }) + T(x + 70, 158, '미는 힘', { size: 12, fill: DEEP });
  o += panel(4, '정단층', 20, down) + panel(170, '역단층', -20, up);
  // 주향 이동(위에서 본 모습)
  o += T(405, 18, '주향 이동 단층', { size: 13 }) + rect(338, 32, 134, 90, '#e9dfc5', `stroke="${INK}" stroke-width="1.2"`);
  o += rect(338, 66, 66, 12, '#7fb6d0', `stroke="${INK}"`) + rect(404, 84, 68, 12, '#7fb6d0', `stroke="${INK}"`) + line(404, 32, 404, 122, { c: '#8a1f14', w: 2.6 });
  o += A(372, 112, 372, 46, { c: HOT, w: 3, head: 9 }) + A(440, 46, 440, 112, { c: HOT, w: 3, head: 9 }) + T(405, 138, '(위에서 본 강줄기)', { size: 11.5, fill: SOFT }) + T(405, 158, '비껴 미는 힘', { size: 12, fill: DEEP });
  return svg(480, 168, o);
};
const l3Cycle = () => svg(420, 300, cycle({ mi: '냉각', is: '풍화·침식', ss: '속성', sm: '변성', mm: '용융', im: '변성', sr: '풍화', mr: '풍화' }));
const i3Melt = () => {
  const G = depthTemp({ x0: 50, y0: 38, w: 230, h: 180, size: 12.5 });
  return svg(320, 306, G.g + circ(G.X(0.62), G.Y(100), 5, INK) + TS(G.X(0.62) + 9, G.Y(100) + 4, 'P', { size: 14 }));
};

// 섭입대 단면
const subductArt = ({ M = true } = {}) => {
  let o = rect(8, 20, 344, 180, '#f6ead6', `stroke="${INK}"`);
  o += rect(8, 20, 150, 30, '#bfe0ee');
  o += area([[8, 50], [140, 50], [152, 62], [296, 190], [268, 196], [132, 76], [8, 76]], '#8b8785', { w: 1.3 });
  o += area([[140, 50], [190, 32], [252, 20], [352, 30], [352, 86], [196, 86]], '#d9c4a0', { w: 1.3 });
  o += area([[214, 30], [236, 6], [258, 30]], '#8c6d4c', { w: 1.2 });
  o += A(30, 64, 100, 64, { c: '#fff', w: 3.6, head: 10 }) + T(64, 98, '해양판', { size: 13 }) + T(310, 66, '대륙판', { size: 13 });
  o += T(130, 36, '해구', { size: 12.5 });
  if (M) {
    for (const [x, y] of [[222, 128], [232, 116], [216, 112]]) o += circ(x, y, 4, '#6fb6d8', 'stroke="#2f6f8f"');
    o += `<ellipse cx="236" cy="100" rx="24" ry="14" fill="#f08a5d" stroke="#8a2a1a" stroke-width="1.4"/>` + T(236, 105, 'M', { size: 14, halo: '' }) + A(236, 86, 236, 40, { c: HOT, w: 3, head: 9 });
    o += T(286, 122, '물', { size: 12.5, fill: COOL }) + line(230, 122, 276, 120, { c: COOL, w: 1 });
  }
  return o;
};
const t3Sub = () => svg(360, 210, subductArt());
const t3Ridge = () => {
  let o = rect(8, 20, 344, 180, '#f6ead6', `stroke="${INK}"`) + rect(8, 20, 344, 30, '#bfe0ee');
  o += area([[8, 70], [150, 56], [176, 48], [176, 80], [8, 100]], '#8b8785') + area([[184, 48], [210, 56], [352, 70], [352, 100], [184, 80]], '#8b8785');
  o += `<path d="M180 176C150 130 176 100 180 56C184 100 210 130 180 176Z" fill="#f08a5d" stroke="#8a2a1a" stroke-width="1.3"/>`;
  o += A(130, 110, 60, 110, { c: HOT, w: 3.4, head: 10 }) + A(230, 110, 300, 110, { c: HOT, w: 3.4, head: 10 }) + A(180, 196, 180, 150, { c: HOT, w: 3, head: 9 });
  o += T(180, 14, '해령', { size: 13.5 }) + tag(214, 40, 'A', { r: 11, size: 13 }) + line(204, 46, 186, 62, { c: INK, w: 1 }) + T(70, 140, '맨틀이 올라온다', { size: 12.5 });
  return svg(360, 208, o);
};
const t3Fault = () => {
  let o = section({ box: [20, 24, 260, 160], layers: [{ k: 'sand', top: flat(120) }, { k: 'shale', top: flat(84) }, { k: 'lime' }], fault: { a: [90, 24], b: [160, 160], drop: 28 } });
  o += tag(200, 70, 'A', { r: 12, size: 14 }) + tag(52, 70, 'B', { r: 12, size: 14 }) + T(166, 176, 'F', { size: 14, fill: '#8a1f14' });
  return svg(280, 184, o);
};
const t3Fold = () => {
  const f = base => x => base + 26 * Math.cos((x - 20) / 160 * 2 * Math.PI);
  const o = section({ box: [20, 24, 260, 150], layers: [{ k: 'sand', top: f(128) }, { k: 'shale', top: f(100) }, { k: 'lime', top: f(72) }, { k: 'sand' }] });
  return svg(280, 162, o);
};
const t3Cycle = () => {
  const nodes = [[60, 40, '퇴적암', '#e3d3a4'], [160, 116, '변성암', '#d9ccd8'], [260, 40, '마그마', '#f6b49a']];
  let o = '';
  o += Q(88, 56, 108, 96, 122, 108, { c: '#6d6350', w: 2.4 }) + Q(200, 108, 232, 96, 250, 60, { c: '#6d6350', w: 2.4 });
  o += T(70, 100, '(가)', { size: 15, fill: '#8a2a1a' }) + T(252, 100, '(나)', { size: 15, fill: '#8a2a1a' });
  o += Q(122, 180, 22, 170, 46, 60, { c: '#6d6350', w: 2 }) + T(58, 190, '풍화·침식·속성', { size: 12.5 });
  for (const [x, y, n, f] of nodes) o += box(x - 40, y - 18, 80, 36, { fill: f, c: INK, sw: 1.2, rx: 12 }) + T(x, y + 5, n, { size: 14, halo: '' });
  o += box(122, 160, 76, 28, { fill: '#d8d0c8', c: INK, sw: 1, rx: 10 }) + T(160, 179, '화성암', { size: 13, halo: '' });
  o += Q(276, 62, 290, 170, 204, 174, { c: '#6d6350', w: 2 }) + T(266, 170, '(다)', { size: 15, fill: '#8a2a1a' });
  return svg(320, 200, o);
};

// ── 4. 우리나라의 지질
export const regions = [
  { fill: '#c9b8d8', p: [[126.5, 37.95], [128.0, 38.35], [128.15, 37.65], [127.55, 37.05], [126.55, 37.0]], name: '선캄브리아' },
  { fill: '#c9b8d8', p: [[126.85, 35.5], [127.7, 36.05], [128.45, 36.85], [129.45, 37.1], [129.45, 36.55], [128.3, 36.25], [128.05, 35.3], [127.6, 34.6], [126.6, 34.6]] },
  { fill: '#a9d3a5', p: [[128.05, 37.45], [129.25, 37.3], [129.2, 36.95], [128.2, 36.9]] },
  { fill: '#9ec5e3', p: [[128.0, 36.3], [129.35, 36.15], [129.5, 35.5], [129.1, 34.9], [127.8, 34.8], [128.05, 35.6]] },
];
const kmapArt = ({ w, x = 0, y = 0, lat = [33.0, 38.75], lon = [124.5, 132.1], reg = true }) => {
  const K = korea({ x, y, w, lat, lon });
  return { K, g: K.g + (reg ? regions.map(r => K.region(r.p, r.fill)).join('') : '') };
};
const lab = (K, lo, la, t, { dx = 0, dy = 0, size = 12, fill = INK, anchor = 'middle' } = {}) => { const [px, py] = K.P(lo, la); return T(px + dx, py + dy, t, { size, fill, anchor, hw: 3.6 }); };
const l4Map = () => {
  const { K, g } = kmapArt({ w: 270 });
  let o = g;
  const [hx, hy] = K.P(129.35, 36.05), [cx, cy] = K.P(127.2, 38.15);
  o += `<ellipse cx="${r1(hx - 3)}" cy="${r1(hy)}" rx="9" ry="7" fill="#f2b05e" stroke="#8a5a20"/>` + `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="9" ry="6" fill="#f2b05e" stroke="#8a5a20"/>` + K.isl('#f2b05e');
  o += K.frame;
  o += lab(K, 127.3, 37.55, '경기 육괴') + lab(K, 127.15, 35.55, '영남 육괴') + lab(K, 128.75, 37.12, '고생대', { size: 12 }) + lab(K, 128.6, 35.6, '경상 분지');
  o += lab(K, 126.55, 33.38, '제주', { dy: 22 }) + lab(K, 130.87, 37.5, '울릉도', { dy: -9, size: 11.5 }) + lab(K, 131.87, 37.24, '독도', { dy: 16, size: 11.5 }) + lab(K, 127.2, 38.15, '철원', { dx: -20, dy: 2, size: 11.5 }) + lab(K, 129.38, 36.05, '포항', { dx: 14, dy: 4, size: 11.5, anchor: 'start' });
  const H = K.h;
  const keys = [['#c9b8d8', '선캄브리아'], ['#a9d3a5', '고생대'], ['#9ec5e3', '중생대 백악기'], ['#f2b05e', '신생대']];
  keys.forEach(([f, t], i) => { const x = 8 + (i % 2) * 140, y = H + 12 + Math.floor(i / 2) * 20; o += rect(x, y, 16, 12, f, `stroke="${INK}"`) + TS(x + 22, y + 11, t, { size: 12 }); });
  return svg(280, H + 52, o);
};
const l4Tuff = () => {
  const s = imgW('tuffcone', 4, 4, 392);
  let o = s.g;
  const tg = (name, x, y, text) => { const [px, py] = s.at(name); return line(px, py, x, y, { c: INK, w: 1.2 }) + box(x - text.length * 6.6 - 6, y - 14, text.length * 13.2 + 12, 20, { fill: '#fff', c: INK, sw: 1, rx: 6 }) + T(x, y + 1, text, { size: 12.5, halo: '' }); };
  o += (s.has('crater') ? tg('crater', 100, 24, '화구(분화구)') : '') + (s.has('layers') ? tg('layers', 62, 190, '화산재 층') : '') + (s.has('sea') ? tg('sea', 336, 204, '바다') : '');
  return svg(400, r1(SHOTS.tuffcone.h / SHOTS.tuffcone.w * 392 + 10), o);
};
const l4Karst = () => {
  const R = rockDefs(['lime']);
  let o = R.defs + rect(4, 4, 412, 56, '#dfeef7') + area([[4, 200], [4, 62], [70, 56], [110, 88], [140, 56], [260, 62], [300, 50], [416, 60], [416, 200]], R.fill('lime'), { w: 1.3 });
  o += `<path d="M130 148C150 116 196 112 230 128C262 142 300 118 322 140C338 160 300 176 260 166C226 158 186 180 150 172C124 167 120 160 130 148Z" fill="#5b4c3c" stroke="${INK}" stroke-width="1.3"/>`;
  o += rect(152, 162, 150, 10, '#6fb0d0');
  for (const x of [168, 196, 250, 284]) o += `<path d="M${x - 6} 126L${x} 150L${x + 6} 126z" fill="#d9cfb6" stroke="${INK}" stroke-width=".9"/>`;
  for (const [x, y] of [[214, 164], [264, 164]]) o += `<path d="M${x - 8} ${y}L${x} ${y - 22}L${x + 8} ${y}z" fill="#d9cfb6" stroke="${INK}" stroke-width=".9"/>`;
  for (const x of [44, 92, 190, 240, 330, 382]) o += line(x, 12, x - 5, 30, { c: '#3d85a8', w: 2 });
  o += line(110, 88, 138, 126, { c: '#3d85a8', w: 2, dash: '5 4' }) + line(300, 56, 292, 126, { c: '#3d85a8', w: 2, dash: '5 4' });
  const lb = (x, y, t, x2, y2) => line(x, y, x2, y2, { c: INK, w: 1 }) + box(x - t.length * 6.5 - 6, y - 14, t.length * 13 + 12, 20, { fill: '#fff', c: INK, sw: 1, rx: 5 }) + T(x, y + 1, t, { size: 12, halo: '' });
  o += lb(64, 118, '돌리네(웅덩이)', 108, 92) + lb(362, 110, '스며드는 빗물', 296, 100) + lb(360, 184, '석회 동굴', 318, 158);
  return svg(420, 204, o);
};
const l4Cycle = () => {
  const nodes = [[180, 34, '지질 유산 보전', '#e6f1ea'], [300, 118, '교육·해설', '#e8eefb'], [180, 204, '지질 관광', '#fbeedd'], [60, 118, '지역 경제', '#f2e8f6']];
  let o = '';
  const arc = [[228, 46, 282, 62, 298, 92], [300, 146, 280, 184, 236, 200], [124, 202, 76, 186, 58, 146], [60, 90, 80, 56, 126, 42]];
  for (const [a, b, c, d, e, f] of arc) o += Q(a, b, c, d, e, f, { c: DEEP, w: 2.6, head: 9 });
  for (const [x, y, n, f] of nodes) o += box(x - 56, y - 20, 112, 40, { fill: f, c: INK, sw: 1.2, rx: 14 }) + T(x, y + 5, n, { size: 13.5, halo: '' });
  o += T(180, 114, '보전이', { size: 13, fill: DEEP }) + T(180, 132, '바탕', { size: 13, fill: DEEP });
  return svg(360, 232, o);
};
const i4Map = () => {
  const { K, g } = kmapArt({ w: 290, reg: false });
  let o = g + K.frame;
  const pt = (lo, la, ic, name, dx, dy, anchor) => { const [px, py] = K.P(lo, la); return circ(px, py, 11, '#fff', `stroke="${INK}" stroke-width="1.4"`) + fossil(ic, px, py, 0.75) + T(px + dx, py + dy, name, { size: 12, anchor, hw: 3.6 }); };
  o += pt(128.8, 37.1, 'trilo', '태백·영월', -16, -8, 'end') + pt(126.75, 37.25, 'egg', '화성', -15, 4, 'end') + pt(128.3, 34.95, 'track', '고성', 0, 28, 'middle') + pt(126.55, 34.65, 'track', '해남', -15, 4, 'end') + pt(129.33, 36.05, 'shell', '포항', 15, 4, 'start');
  const H = K.h;
  o += [['trilo', '고생대'], ['track', '중생대'], ['shell', '신생대']].map(([ic, t], i) => fossil(ic, 40 + i * 92, H + 16, 0.8) + TS(56 + i * 92, H + 20, t, { size: 12.5 })).join('');
  return svg(300, H + 32, o);
};
const i5Steps = () => {
  const s = ['① 관찰하기', '② 형성 과정 추론', '③ 보전 방법 찾기', '④ 지역과 제안'];
  const c = ['#e6f1ea', '#e8eefb', '#fbeedd', '#f2e8f6'];
  let o = '';
  s.forEach((t, i) => { const y = 6 + i * 52; o += box(56, y, 200, 34, { fill: c[i], c: INK, sw: 1.2, rx: 10 }) + T(156, y + 22, t, { size: 14, halo: '' }) + (i < 3 ? A(156, y + 35, 156, y + 50, { c: DEEP, w: 2.4, head: 7 }) : ''); });
  return svg(312, 212, o);
};
const t4Hantan = () => {
  const R = rockDefs(['granite', 'basalt']);
  let o = R.defs;
  o += area([[10, 200], [10, 70], [90, 70], [130, 160], [190, 162], [236, 78], [330, 76], [330, 200]], R.fill('granite'), { w: 1.3 });
  o += area([[90, 70], [118, 70], [128, 156], [138, 160], [184, 162], [196, 76], [236, 78], [190, 162], [130, 160]], R.fill('basalt'), { w: 1.3 });
  o += area([[118, 70], [196, 76], [186, 130], [170, 152], [146, 150], [130, 128]], '#cfe6ef', { w: 1 });
  o += area([[118, 70], [130, 128], [146, 150], [170, 152], [186, 130], [196, 76], [236, 78], [190, 162], [130, 160], [90, 70]], R.fill('basalt'), { w: 1.3 });
  o += smooth([[134, 134], [150, 148], [166, 150], [182, 134]], { c: '#3d85a8', w: 3 });
  for (const [x, a, b] of [[104, 78, 130], [115, 90, 140], [212, 92, 150], [224, 84, 134]]) o += line(x, a, x + 2, b, { c: '#4a4441', w: 1.2 });
  o += tag(108, 46, '㉠', { r: 12, size: 14 }) + line(108, 58, 108, 90, { c: INK, w: 1 });
  o += T(60, 140, '화강암', { size: 13 }) + T(280, 140, '화강암', { size: 13 }) + T(160, 60, '협곡', { size: 13 }) + T(166, 186, '강', { size: 13, fill: COOL }) + line(162, 176, 158, 150, { c: COOL, w: 1 });
  return svg(340, 208, o);
};
const t4Pillow = () => {
  const R = rockDefs(['granite', 'basalt']);
  let o = R.defs + rect(14, 24, 250, 66, R.fill('basalt'), `stroke="${INK}"`) + rect(14, 90, 250, 54, '#b9aea6', `stroke="${INK}"`) + rect(14, 144, 250, 36, R.fill('granite'), `stroke="${INK}"`);
  const pill_ = [[44, 108], [88, 114], [134, 106], [180, 116], [226, 108], [64, 130], [112, 132], [158, 128], [204, 132]];
  for (const [x, y] of pill_) o += `<ellipse cx="${x}" cy="${y}" rx="22" ry="14" fill="#8b8785" stroke="${INK}" stroke-width="1.4"/><ellipse cx="${x}" cy="${y}" rx="14" ry="8" fill="none" stroke="#4a4441" stroke-width=".9"/>`;
  for (let x = 34; x < 260; x += 24) o += line(x, 30, x + 3, 84, { c: '#4a4441', w: 1.2 });
  o += tag(246, 46, '㉠', { r: 12, size: 14 }) + tag(250, 124, '㉢', { r: 12, size: 14 });
  o += T(140, 166, '화강암', { size: 13 });
  return svg(280, 188, o);
};
const t4Site = () => {
  let o = column(46, 150, 110, [{ k: 'lime', h: 44, f: ['trilo'] }, { k: 'sand', h: 26 }, { k: 'shale', h: 26 }, { k: 'tuff', h: 30 }]);
  o += legend(20, 162, ['lime', 'sand'], { gap: 8 }) + legend(20, 182, ['shale', 'tuff'], { gap: 8 });
  return svg(200, 198, o);
};
const t4Coal = () => {
  let o = column(46, 166, 96, [{ k: 'lime', h: 56, f: ['trilo', 'coral'] }, { k: 'shale', h: 34 }, { k: 'coal', h: 26 }, { k: 'sand', h: 28, f: ['fern'] }]);
  o += legend(28, 176, ['lime', 'shale'], { gap: 10 }) + legend(28, 196, ['coal', 'sand'], { gap: 10 });
  return svg(200, 212, o);
};

// ── 융합 읽기
const s0Zircon = () => {
  let o = `<path d="M60 40L120 20L180 40L190 130L126 170L56 130Z" fill="#e8dcf0" stroke="#5b3b72" stroke-width="2"/>` + `<path d="M120 20L126 170M60 40L126 66L180 40M56 130L126 110L190 130" fill="none" stroke="#8b6aa0" stroke-width="1"/>`;
  for (const [x, y, t] of [[90, 76, 'U'], [152, 80, 'U'], [118, 134, 'Pb'], [160, 118, 'Pb']]) o += circ(x, y, 14, t === 'U' ? '#f2b05e' : '#8fb4d8', `stroke="${INK}" stroke-width="1.2"`) + T(x, y + 5, t, { size: 13, halo: '' });
  o += A(208, 76, 290, 76, { c: DEEP, w: 3 }) + T(248, 64, '붕괴', { size: 12.5, fill: DEEP });
  o += T(280, 116, 'U-238 → Pb-206', { size: 12.5 }) + T(280, 134, '반감기 약 45억 년', { size: 11.5, fill: SOFT }) + T(280, 158, 'U-235 → Pb-207', { size: 12.5 }) + T(280, 176, '반감기 약 7억 년', { size: 11.5, fill: SOFT });
  o += T(122, 192, '지르콘 결정', { size: 13 });
  return svg(360, 200, o);
};

export const FIGC = {
  map, l1Uniform, l1Intrude, l1Unconf, l1Correl, l1Grid, l1Curve, l1Age, i1Logs: fitQ(i1Logs, 300), t1Sec: fitQ(t1Sec, 340), t1Correl: fitQ(t1Correl, 340), t1Curve: fitQ(t1Curve, 340), t1Age: fitQ(t1Age, 340),
  l2Bar, l2Range, l2Index, l2Struct, l2Env, l2Climate, l2Proxy, i2Scale: fitQ(i2Scale, 320), t2Clock: fitQ(t2Clock), t2Col: fitQ(t2Col), t2Over: fitQ(t2Over), t2Ice: fitQ(t2Ice),
  l3Melt, l3Rocks, l3Aureole, l3Fold, l3Fault, l3Cycle, i3Melt: fitQ(i3Melt, 320), t3Sub: fitQ(t3Sub, 360), t3Ridge: fitQ(t3Ridge, 360), t3Fault: fitQ(t3Fault), t3Fold: fitQ(t3Fold), t3Cycle: fitQ(t3Cycle),
  l4Map, l4Tuff, l4Cycle, i4Map: fitQ(i4Map, 300), i5Steps: fitQ(i5Steps, 320), t4Hantan: fitQ(t4Hantan, 340), t4Pillow: fitQ(t4Pillow), t4Coal: fitQ(t4Coal), t4Site: fitQ(t4Site), l4Karst, s0Zircon,
};
export { kmapArt, lab, subductArt, eraBar };
