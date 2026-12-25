// 탐구·유형·문항 그림.
import { C, svg, put, crop, T, TS, TE, halo, line, path, rect, box, dot, arrow, curve, lead, sun, graph, BLUE, RED, GREEN, TINT } from './m22-u01.kit.js';

// 사진 속 자리(at)에 기호를 달기: (tx, ty)가 기호 자리
const tag = (p, at, tx, ty, t, o = {}) => { const [x, y] = p.at(at); return lead(x, y, tx + (o.dx || 0), ty - 4 + (o.dy || 0)) + T(tx, ty, t, { size: 13.5, ...o }); };
const under = (p, at, y, t, o = {}) => T(p.at(at)[0], y, t, { size: 12.5, ...o });
// 두 줄 이름표
const two = (x, y, a, b, o = {}) => T(x, y, a, { size: 12.5, ...o }) + T(x, y + 15, b, { size: 12.5, ...o });
const inX = (x, half, w) => Math.max(half + 1, Math.min(w - half - 1, x));
const letters = (p, keys, y, names, o) => keys.map((k, i) => under(p, k, y, names[i], o)).join('');

// ── 탐구
const i1Btb = () => { const p = put.fit('tubesLight', 2, 14, 216, 140); return svg(220, 190, p.g + letters(p, ['a', 'b', 'c'], 170, ['A', 'B', 'C']) + under(p, 'lamp', 170, '전등') + T(110, 186, 'A~C 용액: 노란색', { size: 12 })); };
const i2Lamp = () => { const p = put.fit('lampMid', 2, 2, 216, 108); return svg(220, 125, p.g + ['10', '20', '30', '40'].map((v, i) => T(p.at('cm' + (i + 1) * 10)[0], 122, v, { size: 11.5 })).join('') + TE(219, 122, 'cm', { size: 11.5 })); };
const i3Lime = () => { const p = put.fit('limeRig', 1, 30, 218, 100); return svg(220, 190, p.g + T(inX(p.at('baga')[0], 34, 220), 22, '(가) 시금치', { size: 12.5 }) + T(inX(p.at('bagb')[0], 34, 220), 22, '(나) 빈 봉지', { size: 12.5 }) + T(inX(p.at('limea')[0], 20, 220), 148, '석회수', { size: 12.5 }) + T(inX(p.at('limeb')[0], 20, 220), 148, '석회수', { size: 12.5 }) + T(110, 178, '두 봉지 모두 빛을 가린다', { size: 12 })); };

// ── 유형
function t1Light() {
  const g = graph({ w: 260, h: 180, x1: 10, y1: 10, xt: [0, 2, 4, 5, 6, 8, 10], yt: [2, 4, 6, 8, 10], xname: '빛의 세기(상대값)', yname: '광합성량(상대값)', t: 28, b: 38 });
  return svg(260, 180, g.g + line(g.X(5), g.Y(0), g.X(5), g.Y(8), { dash: '3 3', w: 1 }) + g.poly([[0, 0], [5, 8], [10, 8]], { c: GREEN, w: 2.8 }));
}
const t1Transp = () => { const p = put.fit('branches', 4, 4, 292, 160); return svg(300, 200, p.g + [['basea', '(가)', '잎 그대로'], ['baseb', '(나)', '잎 모두 뗌'], ['basec', '(다)', '비닐봉지']].map(([k, a, b]) => two(p.at(k)[0], 180, a, b)).join('')); };
const t2Thermos = () => { const p = put.fit('thermos', 30, 2, 200, 146); return svg(260, 170, p.g + letters(p, ['flaska', 'flaskb'], 164, ['(가) 싹 트는 콩', '(나) 삶은 콩'])); };
function t2Cycle() {
  const b = (x, t) => box(x, 56, 54, 34, { fill: TINT, sw: 1.8 }) + T(x + 27, 78, t, { size: 14 });
  return svg(300, 150, b(70, '(가)') + b(176, '(나)')
    + curve(98, 54, 150, 10, 202, 54) + T(150, 22, '포도당 + 산소') + curve(202, 92, 150, 138, 98, 92) + T(150, 136, '이산화 탄소 + 물')
    + sun(20, 32, 8) + arrow(32, 42, 66, 62, { c: '#b8860b', w: 2.2 }) + TS(4, 66, '빛에너지', { size: 12 })
    + arrow(232, 74, 264, 74, { c: RED, w: 2.2 }) + TS(248, 96, '에너지', { size: 12 }));
}
function t2CO2() {
  const g = graph({ w: 260, h: 190, l: 30, x1: 10, y0: -3, y1: 9, xt: [2, 4, 6, 8, 10], yt: [-3, 0, 3, 6, 9], xname: '빛의 세기', yname: 'CO₂ 출입량(mg)', t: 30, b: 36 });
  return svg(260, 190, g.g + g.poly([[0, -3], [8, 9], [10, 9]], { c: GREEN, w: 2.8 }) + [[0, -3], [2, 0], [6, 6]].map(([a, b]) => dot(g.X(a), g.Y(b), 3)).join('')
    + TS(g.X(0.3), g.Y(8), '↑ 흡수', { size: 12 }) + TS(g.X(3.2), g.Y(-2.2), '↓ 방출', { size: 12 }));
}
const t2Girdle = () => { const p = put.fit('girdle', 60, 2, 150, 176); return svg(260, 180, p.g + tag(p, 'ring', 232, 100, '벗긴 곳', { size: 12.5 }) + tag(p, 'bigApple', 232, 46, '위 열매', { size: 12.5 }) + tag(p, 'smallApple', 232, 152, '아래 열매', { size: 12.5 })); };

// ── 내신
const n1Cell = () => { const p = put.fit('cellLeaf', 50, 4, 200, 246); return svg(300, 255, p.g + tag(p, 'chl', 272, 62, '㉠', { size: 16 })); };
function n1Leaf() {
  const p = put.fit('leafPlain', 34, 46, 262, 160);
  return svg(300, 255, p.g + tag(p, 'upper', 14, 48, '㉠', { dx: 10 }) + tag(p, 'pali', 14, 112, '㉡', { dx: 10 }) + tag(p, 'spongy', 14, 170, '㉢', { dx: 10 })
    + tag(p, 'lower', 70, 238, '㉣', { dy: -10 }) + tag(p, 'xylem', 180, 24, '㉤', { dy: 12 }));
}
function n1Eq() {
  const node = (x, y, t) => box(x, y, 46, 32, { fill: TINT }) + T(x + 23, y + 21, t, { size: 14 });
  return svg(300, 175, node(30, 42, '(가)') + node(30, 116, '(나)') + node(224, 42, '(다)') + node(224, 116, '(라)')
    + `<ellipse cx="150" cy="95" rx="50" ry="38" fill="#cfe6b4" stroke="${GREEN}" stroke-width="2"/>` + T(150, 100, '엽록체', { size: 13 })
    + arrow(80, 64, 106, 80) + arrow(80, 128, 106, 110) + arrow(194, 80, 220, 64) + arrow(194, 110, 220, 128)
    + sun(150, 16, 8) + arrow(150, 34, 150, 54, { c: '#b8860b', w: 2.2 }) + TS(166, 22, '빛에너지', { size: 12 })
    + TS(14, 32, '기공으로 들어옴', { size: 12 }) + TS(14, 166, '물관으로 올라옴', { size: 12 }));
}
const n1Foil = () => { const p = put.fit('foilLamp', 2, 8, 256, 170); return svg(260, 210, p.g + tag(p, 'foil', 222, 200, '은박지 띠', { size: 12.5, dy: -10 }) + under(p, 'lamp', 196, '전등')); };
function n1Steps() {
  let g = '';
  const cells = [['bathLeaf', '㉠', '에탄올에 넣어 중탕', 0, 0], ['darkPot', '㉡', '어두운 곳에 두기', 150, 0], ['iodDrop', '㉢', '아이오딘 용액', 0, 90], ['foilLamp', '㉣', '은박지로 가리고 빛', 150, 90]];
  for (const [n, m, t, x, y] of cells) g += put.fit(n, x + 20, y + 2, 112, 66).g + TS(x + 4, y + 16, m, { size: 14 }) + T(x + 75, y + 82, t, { size: 12 });
  return svg(300, 180, g + line(150, 4, 150, 176, { c: '#ccc' }) + line(4, 90, 296, 90, { c: '#ccc' }));
}
function n1Breath() {
  const p = put.fit('breathSteps', 2, 20, 296, 150);
  const [b] = p.at('blue'), [y] = p.at('yellow'), [g] = p.at('plant');
  return svg(300, 225, p.g + two(b, 188, '(가) 날숨 불기', '파란색') + two(y, 188, '(나)', '노란색') + two(inX(g, 44, 300), 188, '(다) 검정말', '노란색')
    + arrow(b + 46, 184, y - 18, 184) + arrow(y + 18, 184, inX(g, 44, 300) - 40, 184));
}
function n1Light() {
  const g = graph({ w: 260, h: 160, x1: 8, y1: 10, xt: [0, 2, 4, 6, 8], xname: '빛의 세기', yname: '광합성량', t: 24, b: 34, l: 24 });
  return svg(260, 160, g.g + line(g.X(4), g.Y(0), g.X(4), g.Y(8), { dash: '3 3', w: 1 }) + g.poly([[0, 0], [4, 8], [8, 8]], { c: GREEN, w: 2.8 }));
}
function n1Temp() {
  const g = graph({ w: 260, h: 165, x1: 50, y1: 10, xt: [0, 10, 20, 30, 40, 50], xname: '온도(℃)', yname: '광합성량', t: 24, b: 36, l: 24 });
  return svg(260, 165, g.g + g.curve([[5, 0.8], [10, 2], [20, 4.8], [30, 7.8], [35, 8.6], [40, 6], [45, 2], [50, 0.4]], { c: GREEN, w: 2.8 }));
}
const n1Stoma = () => { const p = put.fit('stomaTwoV', 40, 4, 240, 232); return svg(300, 240, p.g + T(26, p.at('cO')[1] + 5, '(가)', { size: 14 }) + T(26, p.at('cC')[1] + 5, '(나)', { size: 14 })); };

// ── 실력
const d1Funnel = () => { const p = put.fit('funnel', 4, 4, 252, 213); return svg(260, 221, p.g); };
function d1Tubes() {
  const p = put.fit('tubesFour', 2, 2, 296, 128);
  return svg(300, 150, p.g + letters(p, ['a', 'b', 'c', 'd'], 144, ['A', 'B', 'C', 'D'], { size: 13.5 }) + under(p, 'lamp', 144, '전등'));
}
function d1LeafFlow() {
  const p = put.fit('leafCut', 20, 52, 262, 156);
  const [xx, xy] = p.at('xylem'), [sx, sy] = p.at('stoma'), [tx, ty] = p.at('stoma2');
  return svg(300, 255, p.g + sun(40, 22, 9) + arrow(58, 30, 96, 52, { c: '#b8860b', w: 2.2 }) + TS(64, 22, '빛', { size: 13 })
    + arrow(280, xy, xx + 8, xy, { c: BLUE, w: 2.6 }) + T(290, xy + 5, 'A', { size: 16 })
    + arrow(sx - 24, sy + 46, sx - 2, sy + 4, { w: 2.4 }) + T(sx - 34, sy + 52, 'B', { size: 16 })
    + arrow(tx + 2, ty + 4, tx + 28, ty + 44, { w: 2.4, dash: '5 3' }) + T(tx + 40, ty + 50, 'C', { size: 16 }));
}
function d1Co2() {
  const g = graph({ w: 300, h: 280, x1: 0.2, y1: 80, xt: [0, 0.02, 0.05, 0.1, 0.15, 0.2], yt: [20, 40, 60, 80], xname: '이산화 탄소 농도(%)', yname: '광합성량(상대값)', t: 30, b: 40 });
  return svg(300, 280, g.g + g.curve([[0, 0], [0.02, 20], [0.05, 48], [0.1, 70], [0.15, 72], [0.2, 72]], { c: GREEN, w: 2.8 }) + g.curve([[0, 0], [0.02, 20], [0.05, 34], [0.1, 40], [0.15, 40], [0.2, 40]], { c: '#a5492f', w: 2.8, dash: '7 4' })
    + T(g.X(0.16), g.Y(72) - 9, '(가) 빛이 센 곳') + T(g.X(0.16), g.Y(40) - 9, '(나) 빛이 약한 곳'));
}
const d1Branch = () => { const p = put.fit('branches', 4, 4, 292, 170); return svg(300, 210, p.g + [['basea', '(가)', '잎 그대로'], ['baseb', '(나)', '잎 모두 뗌'], ['basec', '(다)', '비닐봉지']].map(([k, a, b]) => two(p.at(k)[0], 190, a, b)).join('')); };
const d1Cell = () => { const p = put.fit('cellChl', 2, 34, 256, 150); return svg(260, 221, p.g + tag(p, 'b_outer', 232, 24, '㉠', { size: 16 }) + tag(p, 'chl', 44, 206, '㉠', { size: 16, dy: -10 })); };
function d1TempLight() {
  const g = graph({ w: 300, h: 330, x1: 10, y1: 70, xt: [0, 2, 4, 6, 8, 10], yt: [10, 20, 30, 40, 50, 60, 70], xname: '빛의 세기', yname: '광합성량(상대값)', t: 30, b: 40 });
  return svg(300, 330, g.g + line(g.X(2), g.Y(0), g.X(2), g.Y(62), { dash: '3 3', w: 1 }) + line(g.X(8), g.Y(0), g.X(8), g.Y(62), { dash: '3 3', w: 1 })
    + g.curve([[0, 0], [2, 20], [4, 38], [6, 52], [8, 60], [10, 60]], { c: '#a5492f', w: 2.8 }) + g.curve([[0, 0], [2, 19], [4, 30], [6, 35], [8, 36], [10, 36]], { c: BLUE, w: 2.8, dash: '7 4' })
    + T(g.X(9), g.Y(60) - 9, '25 ℃') + T(g.X(9), g.Y(36) - 9, '10 ℃'));
}
function d1Blue() { const p = put.fit('tubeBlue', 80, 2, 160, 160); const [x, y] = p.at('liqa'); return svg(300, 165, p.g + two(52, 92, '파란색 BTB', '용액 + 검정말') + lead(x - 4, y, 100, 92) + T(262, 34, '햇빛', { size: 12.5 })); }
function d2Jars() {
  const p = put.fit('bottlesBean', 2, 40, 296, 160);
  return svg(300, 255, p.g + letters(p, ['jara', 'jarb'], 26, ['(가) 싹 트는 콩', '(나) 삶은 콩']) + tag(p, 'limea', 52, 232, '석회수', { size: 12.5, dy: -10 }) + tag(p, 'limeb', 204, 232, '석회수', { size: 12.5, dy: -10 }));
}
const DAY = [[0, 500], [3, 550], [6, 590], [9, 480], [12, 380], [15, 320], [18, 290], [21, 370], [24, 450]];
function dayGraph(w, h, marks) {
  const g = graph({ w, h, l: 34, x1: 24, y0: 200, y1: 650, xt: [0, 3, 6, 9, 12, 15, 18, 21, 24], yt: [300, 400, 500, 600], xname: '시각(시)', yname: '이산화 탄소 농도(상대값)', t: 26, b: 34 });
  return g.g + (marks ? [6, 12, 18].map(t => line(g.X(t), g.Y(200), g.X(t), g.Y(640), { dash: '5 4', w: 1.3, c: RED })).join('') : '') + g.curve(DAY, { c: GREEN, w: 2.8 });
}
const n2Day = () => svg(300, 165, dayGraph(300, 165, false));
const CLOUDY = [[0, 500], [3, 550], [6, 590], [9, 560], [12, 520], [15, 490], [18, 470], [21, 520], [24, 570]];
function d2Day() {
  const g = graph({ w: 300, h: 270, l: 34, x1: 24, y0: 200, y1: 650, xt: [0, 3, 6, 9, 12, 15, 18, 21, 24], yt: [300, 400, 500, 600], xname: '시각(시)', yname: '이산화 탄소 농도(상대값)', t: 26, b: 34 });
  return svg(300, 270, g.g + [6, 18].map(t => line(g.X(t), g.Y(200), g.X(t), g.Y(640), { dash: '5 4', w: 1.3, c: RED })).join('') + g.curve(DAY, { c: GREEN, w: 2.8 }) + g.curve(CLOUDY, { c: BLUE, w: 2.8, dash: '7 4' })
    + T(g.X(12), g.Y(330), 'A 맑은 날') + T(g.X(12), g.Y(550), 'B 흐린 날'));
}
function d2Arrow() {
  const leaf = (y) => `<path d="M80 ${y}C116 ${y - 56} 196 ${y - 50} 228 ${y}C196 ${y + 50} 116 ${y + 56} 80 ${y}Z" fill="#dcefc8" stroke="${GREEN}" stroke-width="1.8"/>` + line(80, y, 214, y, { c: GREEN, w: 1.2 });
  const panel = (y, mark, a, b, w) => leaf(y) + TS(4, y - 46, mark, { size: 14 }) + arrow(24, y - 16, 98, y - 6, { w }) + TS(14, y - 24, a, { size: 12 }) + arrow(206, y + 6, 280, y + 16, { w }) + TE(298, y + 36, b, { size: 12 });
  return svg(300, 255, panel(66, '(가)', '이산화 탄소', '산소', 5.4) + panel(190, '(나)', '산소', '이산화 탄소', 1.6) + line(6, 128, 294, 128, { c: '#bbb', dash: '4 4' }));
}
function d2Girdle() {
  const p = put.fit('girdlePair', 0, 40, 300, 200);
  const [rx, ry] = p.at('ringa');
  return svg(300, 340, `<g transform="translate(0 20)">${p.g}</g>` + letters(p, ['barka', 'barkb'], 290, ['(가) 벗김', '(나) 그대로'], { size: 13.5 }) + lead(rx, ry + 20, rx + 44, ry + 34) + TS(rx + 46, ry + 38, '벗긴 곳', { size: 12.5 }));
}
function d2Starch() {
  const g = graph({ w: 300, h: 255, l: 30, x1: 24, y1: 12, yt: [2, 4, 6, 8, 10, 12], xname: '시각(시)', yname: '잎의 녹말 양(상대값)', t: 30, b: 40 });
  const X = g.X, Y = g.Y;
  return svg(300, 255, rect(X(12), Y(12), X(24) - X(12), Y(0) - Y(12), '#dfe3ee') + g.g + T(X(18), Y(11.2), '밤', { size: 13 }) + T(X(6), Y(11.2), '낮', { size: 13 })
    + g.poly([[0, 2], [12, 10], [24, 2]], { c: GREEN, w: 2.8 }) + [6, 12, 18, 24, 6].map((t, i) => T(X(i * 6), Y(0) + 15, String(t), { size: 11.5, w: 600 })).join(''));
}
const d2Potato = () => { const p = put.fit('potatoPlant', 2, 30, 296, 320); return svg(300, 375, sun(268, 30, 11) + p.g + tag(p, 'leaf', 40, 40, '잎') + tag(p, 'tuber', 262, 366, '감자', { dy: -12 })); };

// ── 내신 2
function n2Parts() {
  const p = put.fit('plantParts', 50, 2, 200, 243);
  return svg(260, 247, p.g + tag(p, 'flower', 34, 46, '㉠') + tag(p, 'leaf', 34, 122, '㉡') + tag(p, 'stem', 228, 150, '㉢') + tag(p, 'root', 34, 224, '㉣'));
}
function n2Lime() {
  const p = put.fit('limeThree', 6, 80, 288, 140);
  const bag = (x, a, b) => box(x, 4, 92, 46, { fill: TINT }) + T(x + 46, 23, a, { size: 12 }) + T(x + 46, 41, b, { size: 11.5, w: 600 });
  return svg(300, 250, bag(4, 'A 시금치', '어두운 곳') + bag(104, 'B 빈 봉지', '어두운 곳') + bag(204, 'C 시금치', '햇빛') + T(150, 70, '석회수에 통과시킨 결과(순서는 섞임)', { size: 12 }) + p.g + letters(p, ['a', 'b', 'c2'], 240, ['㉠', '㉡', '㉢'], { size: 15 }));
}
function n2Cell() { const p = put.fit('cellLeaf', 50, 4, 200, 246); return svg(300, 255, p.g + tag(p, 'chl', 272, 62, '㉠', { size: 16 }) + tag(p, 'mito', 272, 206, '㉡', { size: 16 })); }
function n2Cycle() {
  const chl = `<ellipse cx="70" cy="120" rx="30" ry="17" fill="#cfe6b4" stroke="${GREEN}" stroke-width="1.8"/>` + [-16, -3, 10].map(d => [0, 1].map(k => rect(70 + d, 113 + k * 8, 9, 5, '#3f7f2c', 'rx="2"')).join('')).join('');
  const mito = `<ellipse cx="230" cy="120" rx="30" ry="17" fill="#f6d2b8" stroke="#a5492f" stroke-width="1.8"/><path d="M208 116q5 -13 10 0q5 13 10 0q5 -13 10 0q5 13 10 0" fill="none" stroke="#a5492f" stroke-width="1.8"/>`;
  return svg(300, 240, box(20, 78, 100, 78, { fill: '#fff' }) + box(180, 78, 100, 78, { fill: '#fff' }) + T(70, 96, '광합성') + T(230, 96, '호흡') + chl + mito
    + curve(72, 76, 150, 4, 228, 76, { w: 2.4 }) + T(150, 28, '㉠', { size: 16 }) + curve(228, 158, 150, 230, 72, 158, { w: 2.4 }) + T(150, 218, '㉡', { size: 16 })
    + arrow(122, 108, 178, 108, { w: 1.6 }) + T(150, 101, '포도당', { size: 12 }) + arrow(178, 134, 122, 134, { w: 1.6 }) + T(150, 150, '물', { size: 12 }));
}
function n2Gas() {
  const leaf = (x) => `<path d="M${x} 46C${x - 40} 78 ${x - 36} 128 ${x} 156C${x + 36} 128 ${x + 40} 78 ${x} 46Z" fill="#dcefc8" stroke="${GREEN}" stroke-width="1.8"/>` + line(x, 58, x, 170, { c: GREEN, w: 1.6 });
  const io = (x, a, b) => arrow(x, 16, x, 54, { w: 3.6 }) + T(x, 12, a, { size: 12 }) + arrow(x, 150, x, 180, { w: 3.6 }) + T(x, 195, b, { size: 12 });
  return svg(300, 200, leaf(52) + leaf(150) + leaf(248) + io(52, '이산화 탄소', '산소') + io(248, '산소', '이산화 탄소')
    + T(52, 106, '(가)', { size: 14 }) + T(150, 106, '(나)', { size: 14 }) + T(248, 106, '(다)', { size: 14 }));
}
function n2Energy() {
  const n = (x, w, a, b) => box(x, 40, w, 42, { fill: TINT }) + T(x + w / 2, b ? 58 : 66, a, { size: 12.5 }) + (b ? T(x + w / 2, 75, b, { size: 11.5, w: 600 }) : '');
  return svg(300, 120, n(2, 58, '빛에너지') + arrow(62, 61, 108, 61, { w: 2.4 }) + T(85, 50, '(가)', { size: 14 }) + n(110, 82, '포도당', '에너지 저장') + arrow(194, 61, 236, 61, { w: 2.4 }) + T(215, 50, '(나)', { size: 14 }) + box(238, 40, 60, 42, { fill: TINT }) + T(268, 58, '생명 활동', { size: 11.5 }) + T(268, 75, '에너지', { size: 11.5 }));
}
function pathFig(endShot, endName) {
  const p = put.fit(endShot, 236, 16, 60, 70);
  return `<path d="M4 58C24 24 72 24 94 56C72 90 28 92 4 58Z" fill="#dcefc8" stroke="${GREEN}" stroke-width="1.8"/>` + T(48, 54, '잎', { size: 12.5 }) + T(48, 72, '녹말', { size: 12.5 })
    + arrow(96, 58, 118, 58, { w: 2.2 }) + box(120, 42, 32, 32, { fill: TINT }) + T(136, 63, '㉠', { size: 15 })
    + rect(154, 48, 62, 20, '#eadfb8', `stroke="#7a5a3c" stroke-width="1.4"`) + arrow(158, 58, 212, 58, { w: 2.2 }) + T(185, 40, '㉡', { size: 15 }) + T(185, 90, '줄기 속 통로', { size: 11.5, w: 600 })
    + arrow(218, 58, 234, 58, { w: 2.2 }) + p.g + T(266, 104, endName, { size: 12.5 });
}
const n2Path = () => svg(300, 120, pathFig('storePotato', '감자'));
const exPath = () => svg(300, 175, `<g transform="translate(0 30)">${pathFig('storeGrape', '열매')}</g>`);
function n2Store() {
  const items = [['storePotato', '(가) 감자', 2, 0], ['storeSweetpotato', '(나) 고구마', 152, 0], ['storeSugarcane', '(다) 사탕수수', 2, 82], ['storeRice', '(라) 벼 이삭', 152, 82]];
  return svg(300, 165, items.map(([n, t, x, y]) => put.fit(n, x + 24, y + 2, 98, 62).g + T(x + 73, y + 78, t, { size: 12.5 })).join(''));
}
function n2O2() {
  const one = (y, mark, pts) => { const g = graph({ w: 300, h: 118, l: 24, x1: 10, y1: 10, xname: '시간', yname: '산소 농도', t: 22, b: 22 }); return `<g transform="translate(0 ${y})">${g.g}${g.poly(pts, { c: GREEN, w: 2.8 })}${T(150, 16, mark, { size: 14 })}</g>`; };
  return svg(300, 240, one(0, '(가)', [[0, 3], [10, 8.5]]) + one(122, '(나)', [[0, 7], [10, 2]]));
}
const n2Bottles = () => { const p = put.fit('bottlesPlantV', 50, 4, 200, 246); return svg(300, 255, p.g + T(30, p.at('leaves')[1], '(가)', { size: 14 }) + T(30, p.at('leaves')[1] + 18, '초록 잎', { size: 12 }) + T(30, p.at('roots')[1], '(나)', { size: 14 }) + T(30, p.at('roots')[1] + 18, '씻은 뿌리', { size: 12 })); };

// ── 대단원 평가
function exPlantIn() {
  const p = put.fit('plantSun', 60, 2, 196, 180);
  const [rx, ry] = p.at('root'), [lx, ly] = p.at('leaf');
  return svg(300, 185, p.g + arrow(34, ry, rx - 6, ry, { w: 2.6 }) + T(22, ry + 5, 'A', { size: 15 })
    + arrow(46, ly + 46, lx - 4, ly + 6, { w: 2.6 }) + T(36, ly + 55, 'B', { size: 15 }) + arrow(lx + 62, ly + 24, 272, ly + 40, { w: 2.6 }) + T(286, ly + 45, 'C', { size: 15 }));
}
function exLeaf() {
  const p = put.fit('leafPlain', 34, 14, 232, 156);
  return svg(300, 180, p.g + tag(p, 'upper', 14, 30, '㉠', { dx: 10 }) + tag(p, 'pali', 14, 88, '㉡', { dx: 10 }) + tag(p, 'spongy', 14, 150, '㉢', { dx: 10 })
    + tag(p, 'xylem', 286, 30, '㉣', { dx: -10 }) + tag(p, 'lower', 286, 164, '㉤', { dx: -10 }));
}
const exIodine = () => svg(220, 125, put.fit('iodLeaf', 24, 4, 172, 118).g);
function exCo2() {
  const g = graph({ w: 300, h: 235, l: 24, x1: 0.4, y1: 10, xt: [0, 0.1, 0.2, 0.3, 0.4], xname: '이산화 탄소 농도(%)', yname: '광합성량', t: 26, b: 38 });
  return svg(300, 235, g.g + [0.02, 0.04, 0.06, 0.08].map(v => line(g.X(v), g.Y(0), g.X(v), g.Y(0) - 4, { w: 1 })).join('') + g.poly([[0, 0], [0.02, 2.6], [0.05, 5.6], [0.08, 7.5], [0.1, 8], [0.4, 8]], { c: GREEN, w: 2.8 }));
}
function exStoma() {
  const p = put.fit('stomaOpen', 34, 6, 232, 162);
  return svg(300, 200, p.g + tag(p, 'wall', 22, 188, '㉠', { size: 16, dy: -10 }) + tag(p, 'wallOut', 278, 188, '㉡', { size: 16, dy: -10 }));
}
function exLime() {
  const p = put.fit('limeRig', 2, 30, 296, 120);
  return svg(300, 175, p.g + T(inX(p.at('baga')[0], 36, 300), 20, '(가) 시금치', { size: 12.5 }) + T(inX(p.at('bagb')[0], 36, 300), 20, '(나) 빈 봉지', { size: 12.5 }) + T(inX(p.at('limea')[0], 22, 300), 170, '석회수', { size: 12.5 }) + T(inX(p.at('limeb')[0], 22, 300), 170, '석회수', { size: 12.5 }));
}
function exCycle() {
  const row = (y, mark, a, b) => box(4, y, 108, 46, { fill: TINT }) + arrow(114, y + 23, 186, y + 23, { w: 2.4 }) + T(150, y + 15, mark, { size: 14 }) + box(188, y, 108, 46, { fill: TINT })
    + a.map((t, i) => T(58, y + (a.length > 1 ? 19 + i * 18 : 28), t, { size: 12.5 })).join('') + b.map((t, i) => T(242, y + (b.length > 1 ? 19 + i * 18 : 28), t, { size: 12.5 })).join('');
  return svg(300, 225, row(46, '(가)', ['이산화 탄소', '+ 물'], ['포도당', '+ 산소']) + row(150, '(나)', ['포도당', '+ 산소'], ['이산화 탄소', '+ 물'])
    + sun(150, 14, 8) + arrow(150, 30, 150, 46, { c: '#b8860b', w: 2.2 }) + TS(166, 20, '빛에너지', { size: 12 }) + arrow(150, 180, 150, 210, { c: RED, w: 2.2 }) + TS(158, 210, '에너지', { size: 12 }));
}
function exCO2x() {
  const g = graph({ w: 300, h: 255, l: 30, x1: 10, y0: -3, y1: 9, xname: '빛의 세기', yname: '이산화 탄소 출입량', t: 30, b: 28 });
  return svg(300, 255, g.g + g.curve([[0, -3], [1, -1.5], [2, 0], [4, 3], [6, 5.4], [8, 6.6], [10, 6.6]], { c: GREEN, w: 2.8 })
    + dot(g.X(0), g.Y(-3), 3.6) + T(g.X(0) + 14, g.Y(-3) + 4, 'A', { size: 14 }) + dot(g.X(2), g.Y(0), 3.6) + T(g.X(2) + 8, g.Y(0) + 18, 'B', { size: 14 }) + dot(g.X(9), g.Y(6.6), 3.6) + T(g.X(9), g.Y(6.6) - 9, 'C', { size: 14 })
    + TS(g.X(0.3), g.Y(7.8), '↑ 흡수', { size: 12 }) + TS(g.X(5), g.Y(-2), '↓ 방출', { size: 12 }));
}
function exEnergy() {
  const n = (x, y, w, t) => box(x, y, w, 32, { fill: TINT }) + T(x + w / 2, y + 21, t, { size: 13.5 });
  return svg(300, 195, n(12, 38, 66, '포도당') + n(12, 122, 66, '(가)') + box(114, 68, 72, 58, { fill: '#f6d2b8', c: '#a5492f', sw: 1.8 }) + T(150, 102, '호흡', { size: 14 })
    + arrow(80, 60, 112, 84) + arrow(80, 134, 112, 112) + n(226, 24, 62, '(나)') + n(226, 81, 62, '물') + n(226, 138, 62, '(다)')
    + arrow(188, 80, 224, 44) + arrow(188, 97, 224, 97) + arrow(188, 114, 224, 150) + `<path d="M262 171l-12 0l6 -1l-8 20l20 -15l-9 0l8 -10z" fill="#f6c445" stroke="#b8860b"/>`);
}
function exPlantPath() {
  const p = put.fit('plantPath', 34, 2, 182, 206);
  const [vx, vy] = p.at('vessel');
  return svg(220, 210, p.g + arrow(vx + 14, vy + 34, vx + 14, vy - 30, { c: BLUE, w: 2.6 }) + tag(p, 'root', 20, 196, '㉠', { size: 16, dx: 10 }) + tag(p, 'vessel', 20, vy + 5, '㉡', { size: 16, dx: 10 }));
}
function exTemp() {
  const g = graph({ w: 300, h: 225, l: 24, x1: 45, y1: 10, xt: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45], xname: '온도(℃)', yname: '광합성량', t: 24, b: 36 });
  return svg(300, 225, g.g + g.curve([[5, 0.8], [10, 1.8], [20, 4.6], [30, 7.8], [35, 8.8], [40, 4.6], [45, 0.8]], { c: GREEN, w: 2.8 }));
}
function exBoxes() {
  const p = put.fit('airBoxes', 2, 4, 296, 122);
  return svg(300, 150, p.g + under(p, 'boxa', 144, 'A 전등을 켬') + T(inX(p.at('boxb')[0], 54, 300), 144, 'B 검은 천을 덮음', { size: 12.5 }));
}
function exLamp() {
  const p = put.fit('lampNear', 2, 2, 296, 140);
  return svg(300, 165, p.g + ['10', '20', '30', '40'].map((v, i) => T(p.at('cm' + (i + 1) * 10)[0], 158, v, { size: 11.5 })).join('') + TE(298, 158, 'cm', { size: 11.5 }));
}
// 하루 동안의 이산화 탄소 출입: 밤에는 호흡만(−2), 낮에는 광합성량이 더 커 흡수
function exDay() {
  const g = graph({ w: 300, h: 265, l: 30, x1: 24, y0: -4, y1: 10, xt: [6, 12, 18, 24], yt: [0], xname: '시각(시)', yname: '이산화 탄소 출입량', t: 30, b: 40 });
  const X = g.X, Y = g.Y;
  return svg(300, 265, rect(X(0), Y(10), X(6) - X(0), Y(-4) - Y(10), '#e4e7f0') + rect(X(18), Y(10), X(24) - X(18), Y(-4) - Y(10), '#e4e7f0') + g.g
    + g.curve([[0, -2], [3, -2], [6, -2], [7, 0], [9, 5], [12, 8], [15, 5], [17, 0], [18, -2], [21, -2], [24, -2]], { c: GREEN, w: 2.8 })
    + T(X(3), Y(8.6), '밤', { size: 13 }) + T(X(21), Y(8.6), '밤', { size: 13 }) + sun(X(12), Y(10) - 2, 5) + TS(X(0.4), Y(2), '↑ 흡수', { size: 12 }) + TS(X(9.4), Y(-3), '↓ 방출', { size: 12 }));
}
const exBtb = () => { const p = put.fit('tubeYellowLamp', 50, 2, 200, 120); const [x, y] = p.at('liqa'); return svg(300, 135, p.g + two(252, 56, '노란색 BTB', '+ 검정말') + lead(x + 3, y, 214, 58) + under(p, 'lamp', 133, '전등')); };
function exFoilKit() {
  const p = put.fit('foilKit', 2, 16, 296, 168);
  return svg(300, 208, p.g + under(p, 'plant', 202, '화분', { size: 12 }) + T(p.at('foil')[0] - 26, 202, '은박지 띠', { size: 12 }) + under(p, 'ethanol', 56, '에탄올', { size: 12 }) + T(inX(p.at('iodine')[0], 36, 300), 202, '아이오딘 용액', { size: 12 }));
}
function x1CO2() {
  const g = graph({ w: 300, h: 165, l: 30, x1: 10, y0: -4, y1: 12, xt: [2, 4, 6, 8, 10], yt: [-4, 0, 4, 8, 12], xname: '빛의 세기', yname: 'CO₂ 출입량(mg)', t: 24, b: 32 });
  return svg(300, 165, g.g + g.poly([[0, -4], [8, 12], [10, 12]], { c: GREEN, w: 2.8 }) + TS(g.X(0.4), g.Y(10), '흡수 +', { size: 12 }) + TS(g.X(3.4), g.Y(-3), '방출 −', { size: 12 }));
}
function x6TempLight() {
  const g = graph({ w: 300, h: 190, l: 24, x1: 50, y1: 80, xt: [0, 10, 20, 30, 40, 50], xname: '온도(℃)', yname: '광합성량', t: 24, b: 36 });
  return svg(300, 190, g.g + g.curve([[5, 6], [10, 17], [20, 40], [30, 62], [35, 70], [40, 44], [45, 14]], { c: '#a5492f', w: 2.8 }) + g.curve([[5, 6], [10, 16], [15, 25], [20, 28], [30, 29], [35, 29], [40, 22], [45, 9]], { c: BLUE, w: 2.8, dash: '7 4' })
    + TE(g.X(27), g.Y(64), '센 빛') + T(g.X(25), g.Y(18), '약한 빛'));
}
// 끈에 매단 잎과 바셀린을 바른 면
function x4Vaseline() {
  const p = put.fit('vaseline', 52, 2, 246, 104);
  const xs = ['clipa', 'clipb', 'clipc', 'clipd'].map(k => p.at(k)[0]);
  let g = p.g;
  xs.forEach((x, i) => { g += T(x, 118, 'ABCD'[i], { size: 14 }) + T(x, 139, ['×', '○', '×', '○'][i], { size: 14 }) + T(x, 159, ['×', '×', '○', '○'][i], { size: 14 }); });
  return svg(300, 165, g + TS(2, 139, '윗면', { size: 12.5 }) + TS(2, 159, '아랫면', { size: 12.5 }) + [125, 145].map(y => line(2, y, 298, y, { c: '#cfc7b2', w: 1 })).join('') + T(24, 116, '바셀린', { size: 12 }));
}

// 대단원 평가는 네 쪽에 담느라 그림을 줄여 싣는다 — 글자는 그만큼 키운다.
const small = f => () => f().replace(/font-size="([\d.]+)"/g, (m, v) => `font-size="${+(v * 1.2).toFixed(1)}"`);

export const FIGQ = { i1Btb, i2Lamp, i3Lime, t1Light, t1Transp, t2Thermos, t2Cycle, t2CO2, t2Girdle, n1Cell, n1Leaf, n1Eq, n1Foil, n1Steps, n1Breath, n1Light, n1Temp, n1Stoma,
  d1Funnel, d1Tubes, d1LeafFlow, d1Co2, d1Branch, d1Cell, d1TempLight, d1Blue, d2Jars, d2Day, d2Arrow, d2Girdle, d2Starch, d2Potato,
  n2Parts, n2Lime, n2Cell, n2Cycle, n2Gas, n2Day, n2Energy, n2Path, n2Store, n2O2, n2Bottles,
  exPlantIn: small(exPlantIn), exLeaf: small(exLeaf), exIodine: small(exIodine), exCo2: small(exCo2), exStoma: small(exStoma), exLime: small(exLime), exCycle: small(exCycle), exCO2x: small(exCO2x), exEnergy: small(exEnergy), exPlantPath: small(exPlantPath), exPath: small(exPath), exTemp: small(exTemp), exBoxes: small(exBoxes), exLamp: small(exLamp), exDay: small(exDay), exBtb: small(exBtb), exFoilKit: small(exFoilKit), x1CO2, x4Vaseline, x6TempLight };
