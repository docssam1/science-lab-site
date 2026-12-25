// 개념 쪽·탐구·단원 정리·융합 읽기 그림. 물건과 장치는 3D 사진 위에 이름표를, 모형·그래프·개념 지도는 SVG로.
import { C, svg, txt, fit, r1, INK, GRN, RED, BLU, T, TS, TE, line, path, curve, rect, dot, arrow, lead, graph, ball, box16 } from './m21-u01.figkit.js';

// ── 01
const p1Kinds = () => {
  const P = [['AAAAAAAAAAAAAAAA', '순물질', '한 가지 입자'], ['AABAABAAAAABABAA', '균일 혼합물', '고르게 섞여 있다'], ['AAAAAAAAABABBBBB', '불균일 혼합물', '한쪽에 몰려 있다']];
  const names = [['pure-water', '물'], ['mix-seawater', '바닷물'], ['mix-granite', '화강암']];
  let o = '';
  P.forEach(([k, a, b], i) => {
    const x = 8 + i * 160, p = fit(names[i][0], x, 0, 144, 70);
    o += p.g + T(x + 72, 84, names[i][1], { size: 12 }) + box16(x + 22, 90, 100, 90, k, 7) + T(x + 72, 197, a, { size: 13, w: 800 }) + T(x + 72, 213, b, { size: 11.5, fill: C.soft });
  });
  return svg(480, 218, o + line(160, 8, 160, 212, { c: C.line, dash: '3 3' }) + line(320, 8, 320, 212, { c: C.line, dash: '3 3' }));
};
const p2Amount = () => {
  const a = fit('boil-amount', 0, 22, 226, 148);
  const G = graph({ x: 232, y: 0, w: 248, h: 190, l: 34, xm: 12, ym: 120, xs: 2, ys: 20, nums: true, xv: [], yv: [20, 60, 100], xname: '가열 시간', yname: '온도(°C)' });
  const small = G.pts([[0, 20], [4, 100], [11.5, 100]]), big = G.pts([[0, 20], [8, 100], [11.5, 100]]);
  const [ax] = a.at('beakerA'), [bx] = a.at('beakerB');
  return svg(480, 190, a.g + T(a.at('liquidA')[0], 184, '적은 물', { size: 12 }) + T(a.at('liquidB')[0], 184, '2배의 물', { size: 12 })
    + G.g + path(small, { c: BLU, w: 2.6 }) + path(big, { c: RED, w: 2.6, dash: '6 3' })
    + T(G.X(3.2), G.Y(94) - 4, '적은 물', { fill: BLU, anchor: 'end' }) + TS(G.X(6.4), G.Y(56), '2배의 물', { fill: RED })
    + T(G.X(9.5), G.Y(100) - 8, '두 곡선 모두 100 °C'));
};
const p3Melt = () => {
  const A = graph({ x: 0, y: 0, w: 236, h: 172, l: 24, t: 26, xm: 12, ym: 10, xs: 2, ys: 2, nums: false, grid: false, xname: '가열 시간', yname: '온도' });
  const B = graph({ x: 244, y: 0, w: 236, h: 172, l: 24, t: 26, xm: 12, ym: 10, xs: 2, ys: 2, nums: false, grid: false, xname: '식힌 시간', yname: '온도' });
  const up = A.pts([[0, 1], [2, 3], [4.6, 3], [7, 7.5], [10, 7.5], [11.5, 9.5]]), down = B.pts([[0, 9], [3, 5], [6.2, 5], [9, 2], [11.5, 0.8]]);
  const dash = (G, v) => line(G.X(0), G.Y(v), G.X(11.5), G.Y(v), { c: C.soft, w: 0.9, dash: '3 3' });
  return svg(480, 172, A.g + B.g + dash(A, 3) + dash(A, 7.5) + dash(B, 5)
    + path(up, { c: RED, w: 2.8 }) + path(down, { c: BLU, w: 2.8 })
    + TS(A.X(0.3), A.Y(3) - 6, '녹는점') + TS(A.X(0.3), A.Y(7.5) - 6, '끓는점')
    + T(A.X(1.2), A.Y(0.8) - 2, '고체', { fill: C.soft, anchor: 'start' }) + T(A.X(3.3), A.Y(3) + 16, '녹는 중', { fill: RED }) + T(A.X(5.4), A.Y(5.2), '액체', { fill: C.soft, anchor: 'start' }) + T(A.X(8.5), A.Y(7.5) + 16, '끓는 중', { fill: RED })
    + TS(B.X(7.4), B.Y(5) - 6, '어는점') + T(B.X(4.6), B.Y(5) + 16, '어는 중', { fill: BLU }) + T(B.X(2.4), B.Y(8.2), '액체', { fill: C.soft, anchor: 'start' }) + T(B.X(9.6), B.Y(2.8), '고체', { fill: C.soft, anchor: 'start' }));
};
const lineKey = (x, y, a, b) => line(x, y, x + 22, y, { c: BLU, w: 2.6 }) + TS(x + 27, y + 4, a) + line(x + 84, y, x + 106, y, { c: RED, w: 2.6, dash: '6 3' }) + TS(x + 111, y + 4, b);
const p4Boil = () => {
  const G = graph({ w: 240, h: 196, l: 36, t: 24, b: 50, xm: 12, ym: 120, xs: 2, ys: 20, xv: [], yv: [20, 60, 100], xname: '가열 시간', yname: '온도(°C)' });
  return svg(240, 196, G.g + path(G.pts([[0, 20], [5, 100], [11.5, 100]]), { c: BLU, w: 2.6 })
    + path(G.pts([[0, 20], [5, 97], [5.8, 103], [11.5, 113]]), { c: RED, w: 2.6, dash: '6 3' }) + lineKey(32, 184, '물', '소금물'));
};
const p4Cool = () => {
  const G = graph({ w: 240, h: 196, l: 36, t: 24, b: 50, xm: 12, y0: -10, ym: 30, xs: 2, ys: 10, xv: [], yv: [0, 10, 20], xname: '식힌 시간', yname: '온도(°C)' });
  return svg(240, 196, G.g + line(G.X(0), G.Y(0), G.X(11.5), G.Y(0), { c: INK, w: 0.9, dash: '3 3' })
    + path(G.pts([[0, 25], [4, 0], [11.5, 0]]), { c: BLU, w: 2.6 })
    + path(G.pts([[0, 25], [4.6, -3], [11.5, -8]]), { c: RED, w: 2.6, dash: '6 3' }) + lineKey(32, 184, '물', '소금물'));
};
// ── 02
const scale = (p, vals, x) => {
  const y0 = p.at('zero')[1], y5 = p.at('ml50')[1], Y = v => y0 + (y5 - y0) * v / 50;
  return vals.map(v => line(x, Y(v), x + 6, Y(v), { w: 1 }) + TS(x + 9, Y(v) + 4, v, { size: 11 })).join('');
};
const l1Cylinder = () => {
  const a = fit('cyl-before', 20, 8, 90, 190), b = fit('cyl-after', 185, 0, 90, 198);
  const la = a.at('levelR'), lb = b.at('levelR');
  return svg(300, 222, a.g + b.g + scale(a, [10, 20, 30, 40, 50], a.at('zero')[0] + 1) + scale(b, [10, 20, 30, 40, 50], b.at('zero')[0] + 1)
    + T(a.at('level')[0] + 18, 213, '넣기 전 30.0 mL', { size: 12 }) + T(b.at('level')[0] + 24, 213, '넣은 뒤 38.0 mL', { size: 12 })
    + arrow(a.at('level')[0] - 34, a.at('level')[1], a.at('level')[0] - 3, a.at('level')[1], { c: GRN, w: 2 }) + T(a.at('level')[0] - 22, a.at('level')[1] - 8, '눈높이', { fill: GRN, size: 11 })
    + lead(b.at('rock')[0] + 42, b.at('rock')[1] - 6, b.at('rock')) + TS(b.at('rock')[0] + 44, b.at('rock')[1] - 3, '돌'));
};
const l2Graph = () => {
  const G = graph({ w: 300, h: 210, l: 36, xm: 20, ym: 160, xs: 5, ys: 20, xl: 5, yl: 40, xname: '부피(cm³)', yname: '질량(g)' });
  return svg(300, 210, G.g + path(G.pts([[0, 0], [20, 158]]), { c: RED, w: 2.8 }) + path(G.pts([[0, 0], [20, 54]]), { c: BLU, w: 2.8, dash: '7 3' })
    + dot(G.X(10), G.Y(79), 3.2, RED) + dot(G.X(10), G.Y(27), 3.2, BLU) + TE(G.X(10) - 5, G.Y(79) - 3, '(10, 79)', { size: 11 }) + TS(G.X(10) + 4, G.Y(27) + 14, '(10, 27)', { size: 11 })
    + TE(G.X(17) - 4, G.Y(134) - 6, '철', { fill: RED, size: 13 }) + T(G.X(17), G.Y(46) - 9, '알루미늄', { fill: BLU, size: 12 }));
};
const l2Layer = () => {
  const a = fit('ice-water', 2, 4, 92, 108), b = fit('ice-ethanol', 104, 4, 92, 108), c = fit('dropper-oil', 204, 0, 92, 116);
  return svg(300, 160, a.g + b.g + c.g + lead(214, 62, c.at('oil'))
    + T(48, 128, '물 (1.00)') + T(150, 128, '에탄올 (0.79)') + T(250, 128, '식용유 (0.92)')
    + T(48, 145, '얼음이 뜬다', { fill: GRN }) + T(150, 145, '가라앉는다', { fill: RED }) + T(250, 145, '물 위에 뜬다', { fill: GRN })
    + T(150, 158, '얼음의 밀도 0.92 g/cm³', { size: 11, fill: C.soft }));
};
const l3Curve = () => {
  const G = graph({ w: 300, h: 240, l: 36, t: 24, b: 34, x0: 0, xm: 90, ym: 180, xs: 10, ys: 20, xv: [20, 40, 60, 80], yl: 40, xname: '온도(°C)', yname: '용해도(g/물 100 g)' });
  const k = [[20, 32], [40, 63], [60, 109], [80, 170]], n = [[0, 35.6], [20, 36], [40, 36.6], [60, 37.3], [80, 38]];
  return svg(300, 240, G.g + curve(G.pts([[0, 13], ...k]), { c: RED, w: 2.8 }) + curve(G.pts(n), { c: BLU, w: 2.8, dash: '7 3' })
    + k.map(([x, y]) => dot(G.X(x), G.Y(y), 3.2, RED) + TE(G.X(x) - 4, G.Y(y) - 4, y, { size: 11, fill: RED })).join('')
    + TS(G.X(48), G.Y(160), '질산 칼륨', { fill: RED, size: 12.5 }) + T(G.X(66), G.Y(20), '염화 나트륨', { fill: BLU, size: 12.5 }));
};
const l4Gas = () => {
  const a = fit('soda', 0, 0, 480, 180);
  const L = [['A', '얼음물 · 막음', '거의 없다'], ['B', '얼음물 · 열음', '조금'], ['C', '더운물 · 막음', '많다'], ['D', '더운물 · 열음', '가장 많다']];
  return svg(480, 226, a.g + L.map(([k, c, d], i) => { const x = a.at('b' + i)[0]; return T(x, 194, `${k}  ${c}`, { size: 12.5, w: 800 }) + T(x, 211, `기포 ${d}`, { size: 11.5, fill: C.soft }); }).join('')
    + arrow(80, 220, 400, 220, { c: GRN, w: 2 }));
};
// ── 03
const s1Dist = () => {
  const a = fit('distill-simple', 40, 10, 300, 222);
  const L = (x, y, t, key, anchor = 'end') => lead(anchor === 'end' ? x + 3 : x - 3, y - 4, a.at(key)) + (anchor === 'end' ? TE(x, y, t, { size: 12.5 }) : TS(x, y, t, { size: 12.5 }));
  return svg(400, 244, a.g + L(78, 30, '온도계', 'thermo') + L(70, 160, '혼합 액체', 'liquid') + L(70, 205, '끓임쪽', 'stone') + L(312, 40, '고무관', 'hose', 'start') + L(345, 118, '시험관', 'tube', 'start') + L(345, 196, '찬물', 'water', 'start') + L(345, 226, '모인 액체', 'distillate', 'start'));
};
const s1Curve = () => {
  const G = graph({ w: 240, h: 252, l: 36, t: 24, b: 34, xm: 14, ym: 120, xs: 2, ys: 20, xv: [], yv: [20, 78, 100], grid: false, xname: '가열 시간', yname: '온도(°C)' });
  const p = G.pts([[0, 20], [3, 78], [4.5, 82], [8, 88], [9.6, 97], [11, 100], [13.5, 100]]);
  return svg(240, 252, G.g + [78, 100].map(v => line(G.X(0), G.Y(v), G.X(13.5), G.Y(v), { c: C.soft, w: 0.9, dash: '3 3' })).join('') + path(p, { c: RED, w: 2.8 })
    + [3, 9.6].map(x => line(G.X(x), G.Y(0), G.X(x), G.Y(112), { c: C.soft, w: 0.9, dash: '3 3' })).join('')
    + T(G.X(6.3), G.Y(60), '에탄올이', { size: 12, fill: GRN }) + T(G.X(6.3), G.Y(48), '주로 나온다', { size: 12, fill: GRN })
    + T(G.X(11.9), G.Y(60), '물이', { size: 12, fill: BLU }) + T(G.X(11.9), G.Y(48), '주로', { size: 12, fill: BLU }) + T(G.X(11.9), G.Y(36), '나온다', { size: 12, fill: BLU }));
};
const s1Tower = () => {
  const a = fit('oil-tower', 20, 8, 160, 236);
  const N = ['석유 가스', '휘발유', '등유', '경유', '중유', '아스팔트'];
  return svg(240, 252, a.g + N.map((n, i) => { const [x, y] = a.at('o' + i), yy = Math.max(12, y + 4); return line(x - 10, y, 173, yy - 4, { w: 0.8 }) + TS(175, yy, n, { size: 12 }); }).join('')
    + arrow(14, 214, 14, 36, { c: GRN, w: 2 }) + `<g transform="translate(9 130) rotate(-90)">${T(0, 0, '끓는점이 낮다', { size: 11.5, fill: GRN })}</g>`
    + T(a.at('crude')[0] + 18, a.at('crude')[1] - 14, '원유', { size: 12 }));
};
const s2Funnel = () => {
  const a = fit('sep-funnel', 60, 0, 190, 250);
  const L = (x, y, t, key, anchor) => lead(anchor === 'end' ? x + 3 : x - 3, y - 4, a.at(key)) + (anchor === 'end' ? TE(x, y, t, { size: 12.5 }) : TS(x, y, t, { size: 12.5 }));
  return svg(300, 252, a.g + L(232, 16, '마개', 'cap', 'start') + L(232, 74, '식용유', 'oil', 'start') + L(232, 126, '물', 'water', 'start') + L(232, 166, '꼭지', 'tap', 'start') + L(232, 222, '비커', 'beaker', 'start') + L(62, 50, '분별 깔때기', 'funnel', 'end'));
};
const s2Seeds = () => {
  const a = fit('rice', 20, 0, 190, 160);
  return svg(300, 164, a.g + lead(222, 40, a.at('float')) + TS(224, 44, '쭉정이(뜸)') + lead(222, 96, a.at('water')) + TS(224, 100, '소금물') + lead(222, 148, a.at('sink')) + TS(224, 152, '좋은 볍씨'));
};
const filterLabels = (a, list) => list.map(([x, y, t, key, anchor]) => lead(anchor === 'end' ? x + 3 : x - 3, y - 4, a.at(key)) + (anchor === 'end' ? TE(x, y, t, { size: 12.5 }) : TS(x, y, t, { size: 12.5 }))).join('');
const s3Filter = () => {
  const a = fit('filter', 80, 0, 210, 260);
  return svg(400, 264, a.g + filterLabels(a, [[300, 24, '유리 막대', 'rod', 'start'], [300, 66, '모래+소금물', 'mixture', 'start'], [86, 96, '거름종이', 'paper', 'end'], [86, 140, '깔때기', 'funnel', 'end'], [300, 132, '남은 것: 모래', 'residue', 'start'], [300, 236, '거른 액: 소금물', 'filtrate', 'start']]));
};
const s4Chrom = () => {
  const a = fit('chrom-before', 20, 4, 140, 168), b = fit('chrom-after', 232, 4, 140, 168);
  const m = (p, k) => p.at(k);
  return svg(400, 204, a.g + b.g
    + lead(166, 30, m(a, 'paper')) + TS(168, 30, '거름종이', { size: 12 })
    + lead(166, 140, m(a, 'lineR')) + TS(168, 138, '연필 선과', { size: 12 }) + TS(168, 152, '점', { size: 12 })
    + lead(166, 166, m(a, 'level')) + TS(168, 171, '물(용매)', { size: 12 })
    + lead(378, 56, m(b, 'blueA')) + TS(380, 60, '색소', { size: 12 })
    + T(a.at('line')[0] + 34, 192, '처음', { size: 12.5 }) + T(b.at('line')[0] + 34, 192, '물이 올라간 뒤', { size: 12.5 })
    + arrow(194, 100, 224, 100, { c: GRN, w: 2.4 }));
};
const stepBox = (x, y, w, h, t1, t2, fill = C.tint) => rect(x, y, w, h, fill, `rx="8" stroke="${INK}" stroke-width="1.2"`) + txt(x + w / 2, y + (t2 ? h / 2 - 3 : h / 2 + 4), t1, { size: 13, w: 800 }) + (t2 ? txt(x + w / 2, y + h / 2 + 14, t2, { size: 11.5, fill: C.soft }) : '');
const s4Plan = () => svg(400, 116,
  stepBox(2, 20, 112, 64, '① 특성 조사', '녹는가·밀도·끓는점') + stepBox(144, 20, 112, 64, '② 차례 정하기', '쉽게 나뉘는 것부터') + stepBox(286, 20, 112, 64, '③ 실험하기', '결과를 확인')
  + arrow(116, 52, 142, 52, { c: GRN, w: 2.2 }) + arrow(258, 52, 284, 52, { c: GRN, w: 2.2 })
  + txt(200, 106, '결과가 다르면 처음으로 돌아가 다시 따져 본다', { size: 11.5, fill: C.soft }));
// ── 탐구
const i1Set = () => {
  const a = fit('boil-beakers', 0, 4, 236, 150), b = fit('cool-pair', 246, 4, 232, 150);
  return svg(480, 196, a.g + b.g + line(241, 8, 241, 180, { c: C.line, dash: '3 3' })
    + T(a.at('liquidA')[0] + 8, 171, '(가) 물', { size: 16 }) + T(a.at('liquidB')[0] + 8, 171, '(나) 소금물', { size: 16 })
    + T(b.at('liquidA')[0] + 6, 171, '(가) 물', { size: 16 }) + T(b.at('liquidB')[0] + 6, 171, '(나) 소금물', { size: 16 })
    + T(118, 191, '가열하기', { size: 16, fill: GRN, w: 800 }) + T(362, 191, '식히기(얼음+소금)', { size: 16, fill: GRN, w: 800 }));
};
const i1Graph = () => {
  const G = graph({ w: 300, h: 200, l: 36, t: 24, xm: 12, y0: -10, ym: 30, xs: 2, ys: 10, xl: 2, yv: [0, 10, 20], xname: '시간(분)', yname: '온도(°C)' });
  return svg(300, 200, G.g + line(G.X(0), G.Y(0), G.X(12), G.Y(0), { c: INK, w: 0.9, dash: '3 3' })
    + path(G.pts([[0, 22], [4, 0], [11.4, 0]]), { c: BLU, w: 2.8 }) + path(G.pts([[0, 22], [4.8, -3.5], [11.4, -8]]), { c: RED, w: 2.8, dash: '7 3' })
    + T(G.X(10), G.Y(0) - 7, '㉠', { size: 13, fill: BLU }) + T(G.X(10), G.Y(-7) - 8, '㉡', { size: 13, fill: RED }));
};
const i2Set = () => {
  const a = fit('weigh', 0, 46, 190, 110), b = fit('cyl-before', 214, 0, 80, 160), c = fit('cyl-after', 344, 0, 80, 160);
  return svg(480, 186, a.g + b.g + c.g + arrow(184, 100, 222, 100, { c: GRN, w: 2.4 }) + arrow(304, 100, 340, 100, { c: GRN, w: 2.4 })
    + T(95, 178, '① 질량 재기', { size: 16 }) + T(258, 178, '② 처음 눈금 읽기', { size: 16 }) + T(400, 178, '③ 넣고 눈금 읽기', { size: 16 }));
};
const i3Set = () => {
  const a = fit('styro', 4, 10, 130, 142), b = fit('filter', 178, 0, 118, 156), c = fit('evap', 340, 30, 136, 120);
  return svg(480, 182, a.g + b.g + c.g + arrow(138, 90, 176, 90, { c: GRN, w: 2.4 }) + arrow(302, 90, 340, 90, { c: GRN, w: 2.4 })
    + T(68, 174, '① 물에 넣고 젓기', { size: 16 }) + T(238, 174, '② 거르기', { size: 16 }) + T(408, 174, '③ 증발시키기', { size: 16 }));
};
// ── 융합 읽기
const steamSojutgori = () => {
  const a = fit('sojut-cut', 92, 0, 210, 224);
  const L = (x, y, t, key, anchor) => lead(anchor === 'end' ? x + 3 : x - 3, y - 4, a.at(key)) + (anchor === 'end' ? TE(x, y, t, { size: 12.5 }) : TS(x, y, t, { size: 12.5 }));
  return svg(400, 228, a.g + L(96, 26, '찬물', 'water', 'end') + L(96, 62, '맺힌 방울', 'drop', 'end') + L(96, 100, '올라가는 기체', 'vapor', 'end') + L(96, 140, '소줏고리', 'gori', 'end') + L(96, 178, '발효한 술', 'mash', 'end') + L(96, 215, '불', 'fire', 'end')
    + L(306, 96, '주둥이', 'spout', 'start') + L(306, 150, '받는 사발', 'bowl', 'start') + L(306, 196, '가마솥', 'pot', 'start'));
};
// ── 개념 지도
const node = (x, y, w, t, fill, o = {}) => rect(x, y, w, 26, fill, `rx="7" stroke="${INK}" stroke-width="1.1"`) + txt(x + w / 2, y + 17.5, t, { size: 12.5, w: 700, ...o });
const map = (o = {}) => {
  const blank = o.blank, ans = o.answer;
  const B = (x, y, w, mark, word, fill = '#fff') => blank ? node(x, y, w, ans ? `${mark} ${word}` : mark, '#fff', ans ? { fill: RED } : {}) : node(x, y, w, word, fill);
  const h = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: GRN, w: 1.5 });
  return svg(480, 196,
    node(188, 6, 104, '우리 주변의 물질', C.tint)
    + h(240, 32, 240, 44) + h(120, 44, 360, 44) + h(120, 44, 120, 54) + h(360, 44, 360, 54)
    + B(68, 54, 104, '㉠', '순물질', C.tint) + node(308, 54, 104, '혼합물', C.tint)
    + h(120, 80, 120, 92) + node(36, 92, 168, '특성으로 구별한다', '#e6efe6')
    + h(360, 80, 360, 92) + node(276, 92, 168, '특성 차이로 분리한다', '#e6efe6')
    + h(120, 118, 120, 130) + h(34, 130, 206, 130) + [34, 90, 148, 206].map(x => h(x, 130, x, 140)).join('')
    + node(5, 140, 58, '녹는점', '#fff') + node(66, 140, 52, '끓는점', '#fff', {}) + node(122, 140, 48, '밀도', '#fff') + B(174, 140, 62, '㉡', '용해도')
    + h(360, 118, 360, 130) + h(262, 130, 450, 130) + [262, 321, 388, 450].map(x => h(x, 130, x, 140)).join('')
    + B(240, 140, 44, '㉢', '증류') + node(287, 140, 68, '분별 깔때기', '#fff') + node(358, 140, 60, '거름', '#fff') + node(421, 140, 58, '크로마토', '#fff')
    + [[262, '끓는점 차'], [321, '밀도 차'], [388, '용해도 차'], [450, '이동 차']].map(([x, t]) => txt(x, 184, t, { size: 11.5, fill: C.soft })).join(''));
};
export const FIGC = { p1Kinds, p2Amount, p3Melt, p4Boil, p4Cool, l1Cylinder, l2Graph, l2Layer, l3Curve, l4Gas, s1Dist, s1Curve, s1Tower, s2Funnel, s2Seeds, s3Filter, s4Chrom, s4Plan, i1Set, i1Graph, i2Set, i3Set, steamSojutgori, map };
