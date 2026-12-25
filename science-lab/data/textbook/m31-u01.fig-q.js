// 3-1 1단원 문항 쪽 그림. viewBox 폭 = 인쇄되는 폭(px)이라 글자 크기가 그대로 찍힌다.
import { C, svg, L, LS, LE, img, line, rect, circle, box, arrowTo, lead, chip, lcd, fm, ball, mol, mols, graph, RED, BLUE } from './m31-u01.figkit.js';

const FIG = {};
const T = (x, y, s, o = {}) => L(x, y, s, { size: 11.5, ...o });
const scene = (x, y, w, h, list, k) => box(x, y, w, h) + mols(list.map(([n, dx, dy, r]) => [n, x + dx, y + dy, r]), k);
const legend = (cx, y, list, gap = 62) => list.map(([el, t], i) => { const x = cx + (i - (list.length - 1) / 2) * gap - 20; return ball(x, y - 4, el, 0.55) + LS(x + 10, y, t, { size: 11.5 }); }).join('');
const COH = [['C', '탄소'], ['H', '수소'], ['O', '산소']];
const Q = (x, y) => L(x, y, '?', { size: 20, fill: C.soft });

// 그래프 한 벌: pts는 선, marks는 점
const G = (w, h, x, y, xl, yl, body, o = {}) => { const g = graph({ w, h, x, y, xl, yl, size: 11.5, ...o }); return g.draw(body(g)); };
const origin = (w, h, x, y, xl, yl, end, marks, o = {}) => G(w, h, x, y, xl, yl, g => g.path([[0, 0], end]) + marks.map(p => g.guide(...p) + g.dot(...p)).join(''), o);

// 부피 눈금이 있는 실린더. step마다 눈금 숫자를 붙인다.
const cyl = (name, x, y, h, { step = 10, max = 70 } = {}) => {
  const w = h * 0.611, p = img(name, x, y, w, h);
  let o = p.g;
  for (let v = step; v <= max; v += step) { const [tx, ty] = p.at('m' + v); o += LS(x + w * 0.73, ty + 4, v, { size: 11, w: 600 }); }
  return o;
};

FIG.n1Boil = () => {
  const k = 0.55;
  let o = T(60, 15, '앞') + T(221, 15, '뒤');
  o += box(2, 24, 116, 172) + box(163, 24, 116, 172);
  o += mols([['H2O', 32, 144, 10], ['H2O', 61, 150, -40], ['H2O', 89, 142, 150], ['H2O', 33, 172, 200], ['H2O', 62, 176, 70], ['H2O', 90, 170, -10]], k);
  o += mols([['H2O', 188, 48, 20], ['H2O', 250, 58, -60], ['H2O', 215, 98, 130], ['H2O', 184, 148, -20], ['H2O', 254, 130, 200], ['H2O', 232, 176, 60]], k);
  o += arrowTo(123, 110, 159, 110, { w: 2.6, head: 10 });
  return svg(281, 248, o.replace(/^/, '<g transform="translate(0 16)">') + '</g>');
};

FIG.n1Product = () => {
  const k = 0.55;
  let o = T(28, 34, '반응 앞') + box(58, 4, 221, 52) + mols([['H2', 92, 22, 15], ['H2', 140, 40, -20], ['O2', 222, 30, 75]], k);
  const cell = (i, x, y, list) => box(x, y, 90, 66) + LS(x + 6, y + 15, `(${'가나다라마'[i]})`, { size: 11.5 }) + mols(list.map(([n, dx, dy, r]) => [n, x + dx, y + dy, r]), k);
  o += cell(0, 2, 60, [['H2O', 46, 40, 0]]) + cell(1, 96, 60, [['H2O2', 32, 30, 0], ['H2O2', 60, 50, 10]]) + cell(2, 190, 60, [['H2O', 32, 32, -15], ['H2O', 62, 48, 20]]);
  o += cell(3, 49, 130, [['H2O', 30, 28, -10], ['H2O', 66, 26, 15], ['H2O', 26, 50, 20], ['H2O', 62, 50, -20]]) + cell(4, 143, 130, [['H2O', 30, 30, -10], ['H2O', 66, 36, 15], ['H2', 44, 54, 10]]);
  return svg(281, 198, o);
};

FIG.n1Methane = () => {
  const k = 0.55;
  let o = T(62, 13, '반응 앞') + T(219, 13, '반응 뒤') + box(2, 20, 120, 84) + box(159, 20, 120, 84);
  o += mol(36, 62, 'CH4', k) + mols([['O2', 90, 42, 10], ['O2', 90, 82, -10]], k);
  o += mol(196, 62, 'CO2', k) + mols([['H2O', 250, 44, 0], ['H2O', 250, 82, 0]], k);
  o += arrowTo(126, 62, 155, 62, { w: 2.4, head: 9 }) + legend(140, 124, COH);
  return svg(281, 131, o);
};

FIG.n1Propane = () => {
  let o = box(2, 2, 277, 108) + mol(140, 57, 'C3H8', 1.12) + T(24, 61, '연료 ㉮', { anchor: 'start' });
  o += legend(140, 132, COH.slice(0, 2), 70);
  return svg(281, 140, o);
};

FIG.d1Two = () => {
  const k = 0.55;
  const row = (y, name, a, b) => T(15, y + 36, name) + box(30, y, 100, 68) + box(179, y, 100, 68) + arrowTo(135, y + 34, 174, y + 34, { w: 2.4, head: 9 }) + mols(a.map(([n, dx, dy, r]) => [n, 30 + dx, y + dy, r]), k) + mols(b.map(([n, dx, dy, r]) => [n, 179 + dx, y + dy, r]), k);
  const o = row(3, '(가)', [['AA', 33, 36, 10], ['AA', 60, 38, -35], ['AA', 36, 54, 160], ['AA', 63, 55, 25]], [['AA', 17, 15, 20], ['AA', 80, 18, -50], ['AA', 40, 40, 100], ['AA', 78, 54, 5]])
    + row(78, '(나)', [['AA', 24, 20, 10], ['AA', 36, 50, -35], ['BB', 70, 24, 60], ['BB', 74, 50, -5]], [['AB', 23, 20, 30], ['AB', 70, 18, -40], ['AB', 34, 50, 170], ['AB', 76, 48, 80]]);
  return svg(281, 173, '<g transform="translate(0 12)">' + o + '</g>');
};

FIG.d1Ammonia = () => {
  const k = 0.55;
  let o = T(60, 13, '반응 앞') + T(221, 13, '반응 뒤') + box(2, 20, 116, 108) + box(163, 20, 116, 108) + arrowTo(123, 74, 159, 74, { w: 2.4, head: 9 });
  o += mols([['N2', 32, 46, 20], ['N2', 80, 92, -40], ['H2', 76, 40, -15], ['H2', 30, 80, 70], ['H2', 48, 112, 0], ['H2', 98, 66, 45]], k);
  o += mols([['NH3', 192, 46, 0], ['NH3', 248, 98, 0], ['N2', 246, 44, 30], ['H2', 190, 100, -25]], k);
  return svg(281, 156, '<g transform="translate(0 12)">' + o + '</g>');
};

const hatch = id => `<defs><pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><rect width="2.6" height="6" fill="#1f6a45"/></pattern></defs>`;
FIG.d1Bar = () => {
  const g = graph({ w: 253, h: 172, x: [0, 8, 8, 100], y: [0, 10, 2], xl: '', yl: '분자 수', size: 11.5, left: 28, bottom: 44, top: 28, grid: false });
  let o = hatch('m31hatchC');
  for (let v = 2; v <= 10; v += 2) o += line(g.X(0), g.Y(v), g.X(8), g.Y(v), { c: '#ddd3bd', w: 0.8 });
  const fill = { 'A2': '#fff', 'B2': '#8a8378', 'C': 'url(#m31hatchC)' };
  [['반응 전', 0.25, [6, 8, 0]], ['반응 후', 4.35, [2, 0, 8]]].forEach(([name, x0, vals]) => {
    vals.forEach((v, i) => { const n = ['A2', 'B2', 'C'][i], x = g.X(x0 + i * 1.15), w = g.X(1.0) - g.X(0); if (v) o += rect(x, g.Y(v), w, g.Y(0) - g.Y(v), fill[n], { s: C.ink, sw: 1.2 }); o += T(x + w / 2, g.Y(0) + 14, fm(n)); });
    o += T(g.X(x0 + 1.65), g.Y(0) + 31, name);
  });
  return svg(253, 172, g.base + o);
};

FIG.d1Water = () => {
  const k = 0.55;
  let o = box(2, 2, 126, 76) + box(153, 2, 126, 76) + arrowTo(132, 40, 149, 40, { w: 2.4, head: 8 });
  o += mols([['H2', 24, 20, 10], ['H2', 58, 30, -30], ['H2', 28, 54, 40], ['H2', 66, 62, -5], ['O2', 104, 24, 70], ['O2', 104, 56, -20]], k);
  o += mols([['H2O', 183, 22, -10], ['H2O', 246, 24, 20], ['H2O', 185, 58, 15], ['H2O', 244, 58, -15]], k);
  o += legend(140, 96, COH.slice(1));
  return svg(281, 101, o);
};

FIG.i2Scale = () => {
  const a = img('precMix', 6, 4, 90, 110), b = img('gasMix', 102, 4, 90, 110), c = img('gasOpen', 198, 8, 90, 106);
  let o = a.g + b.g + c.g + lcd(a, '', { size: 9, w: 36 }) + lcd(b, '', { size: 9, w: 36 }) + lcd(c, '', { size: 9, w: 36 });
  o += T(51, 128, '① 앙금') + T(147, 128, '② 기체(닫음)') + T(243, 128, '③ 마개 연 뒤');
  return svg(294, 134, o);
};

FIG.t2MgEx = () => origin(281, 158, [0, 6.4, 1], [0, 4.3, 1], '마그네슘(g)', '결합한 산소(g)', [6, 4], [[3, 2]]);
FIG.t2MQ = () => origin(295, 164, [0, 13.5, 3.5], [0, 4.3, 1], '금속 M(g)', '결합한 산소(g)', [12, 24 / 7], [[3.5, 1]]);

FIG.t2Bolt = () => { const a = img('boltsT2', 4, 4, 273, 78); return svg(281, 86, a.g); };
FIG.n2Bolt = () => { const a = img('boltsN2', 6, 4, 269, 108); return svg(281, 116, a.g); };

FIG.n2Closed = () => {
  const a = img('jarSep', 0, 2, 118, 156), b = img('jarMix', 163, 2, 118, 156);
  let o = a.g + b.g + lcd(a, '184.2 g', { size: 11 }) + lcd(b, '?', { size: 12, w: 54 }) + arrowTo(115, 80, 166, 80, { w: 2.6, head: 10 }) + T(140, 70, '섞기');
  o += T(59, 174, '섞기 전') + T(222, 174, '섞은 뒤');
  return svg(281, 180, o);
};

FIG.n2Two = () => G(281, 190, [0, 10, 1], [0, 14.5, 2], '금속의 질량(g)', '산화물의 질량(g)', g => g.path([[0, 0], [8, 10]]) + g.path([[0, 0], [8, 11.2]], { dash: '7 4' }) + g.guide(4, 5) + g.guide(5, 7) + g.dot(4, 5) + g.dot(5, 7) + T(g.X(8) + 14, g.Y(11.4), 'Y', { size: 13 }) + T(g.X(8) + 14, g.Y(9.6), 'X', { size: 13 }));

FIG.d2Silver = () => {
  const a = img('silverBefore', 2, 32, 137, 118), b = img('silverAfter', 142, 32, 137, 118);
  let o = a.g + b.g + lcd(a, '?', { size: 12, w: 46 }) + lcd(b, '?', { size: 12, w: 46 });
  o += T(70, 13, '(가) 섞기 전') + T(211, 13, '(나) 섞은 뒤');
  o += T(a.at('a')[0] - 6, 29, '염화 나트륨', { size: 11 }) + T(a.at('b')[0] + 6, 29, '질산 은', { size: 11 });
  o += T(b.at('a')[0], 29, '흰 앙금', { size: 11 }) + T(b.at('b')[0], 29, '빈 비커', { size: 11 });
  o += T(70, 166, '수용액 두 개') + T(211, 166, '한데 부은 뒤');
  return svg(281, 172, o);
};

FIG.d2Heat = () => {
  const panel = (x, name, up) => {
    const x0 = x + 16, y0 = 122, o = arrowTo(x0, y0, x0 + 106, y0, { w: 1.4, head: 6 }) + arrowTo(x0, y0, x0, 24, { w: 1.4, head: 6 });
    const d = up ? `M${x0} 76C${x0 + 20} 56 ${x0 + 36} 44 ${x0 + 60} 44H${x0 + 98}` : `M${x0} 76C${x0 + 20} 96 ${x0 + 36} 106 ${x0 + 60} 106H${x0 + 98}`;
    return o + `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="2.6"/>` + LS(x + 2, 16, '질량', { size: 11.5 }) + LE(x + 126, 138, '시간', { size: 11.5 }) + T(x + 66, 154, name);
  };
  return svg(281, 188, '<g transform="translate(0 14)">' + panel(4, '(가)', true) + panel(148, '(나)', false) + '</g>');
};

FIG.d2Mg = () => origin(281, 256, [0, 8.2, 3], [0, 6.2, 2], '마그네슘(g)', '결합한 산소(g)', [7.5, 5], [[3, 2], [6, 4]]);
FIG.d2MgLine = () => origin(281, 176, [0, 6.4, 1.5], [0, 4.3, 1], '마그네슘(g)', '결합한 산소(g)', [6, 4], [[1.5, 1], [3, 2], [6, 4]]);

FIG.d2Bolt = () => {
  const a = img('boltsD2', 6, 22, 176, 94), b = img('bn2', 196, 44, 78, 50);
  let o = box(2, 2, 186, 122) + box(192, 2, 87, 122) + a.g + b.g + T(95, 17, '처음') + T(235, 17, '화합물 (가)') + T(235, 112, '1개', { fill: C.soft });
  return svg(281, 126, o);
};

FIG.d2Candle = () => {
  const a = img('candleJar', 60, 2, 160, 172);
  let o = a.g + lcd(a, '', { w: 60 });
  o += lead(...a.at('lid'), 210, 22) + LS(212, 26, '마개', { size: 11.5 }) + lead(...a.at('candle'), 210, 100) + LS(212, 104, '양초', { size: 11.5 });
  return svg(281, 176, o);
};

FIG.t3Box = () => boxes(327, [['AA'], ['BB', 'BB', 'BB']], ['?', '?'], ['A_2 1칸', 'B_2 3칸', 'X 2칸']);
FIG.t3XY = () => boxes(281, [['AA'], ['BB']], ['?', '?'], ['X_2 1칸', 'Y_2 1칸', '2칸']);
// 반응 앞 칸(종류별 묶음), 반응 뒤 칸
function boxes(W, left, right, names) {
  const n = left.flat().length + right.length, c = Math.min(42, (W - 66) / n);
  let o = '', x = 3;
  const cell = (x, m) => rect(x, 24, c, c, '#eef5fb', { s: C.ink, sw: 1.2 }) + (m === '?' ? Q(x + c / 2, 24 + c / 2 + 7) : mol(x + c / 2, 24 + c / 2, m, c / 40, -30));
  const sub = s => s.replace(/_(\d)/g, '<tspan font-size="72%" dy="3">$1</tspan><tspan dy="-3">\u200B</tspan>');
  left.forEach((g, i) => { if (i) { o += T(x + 12, 29 + c / 2, '+', { size: 16 }); x += 24; } o += T(x + g.length * c / 2, 16, sub(names[i])); g.forEach(m => { o += cell(x, m); x += c; }); });
  o += arrowTo(x + 6, 24 + c / 2, x + 32, 24 + c / 2, { w: 2.4, head: 9 }); x += 38;
  o += T(x + right.length * c / 2, 16, sub(names[left.length])); right.forEach(m => { o += cell(x, m); x += c; });
  return svg(W, Math.round(c + 32), o);
}
FIG.t3NO = () => {
  const c = 40;
  const cell = (x, m) => rect(x, 24, c, c, '#eef5fb', { s: C.ink, sw: 1.2 }) + mol(x + c / 2, 44, m, 0.95, -30);
  let o = T(47, 16, 'NO 2칸') + cell(7, 'NO') + cell(47, 'NO') + T(99, 49, '+', { size: 16 }) + T(131, 16, fm('O2') + ' 1칸') + cell(111, 'O2');
  o += arrowTo(160, 44, 196, 44, { w: 2.4, head: 9 }) + rect(204, 24, 70, c, 'none', { s: C.ink, sw: 1.2, dash: '5 4' }) + Q(239, 51) + T(239, 16, '반응 뒤');
  return svg(281, 72, o);
};

FIG.n3Cyl = () => {
  let o = cyl('vol30', 2, 2, 160) + cyl('vol25', 96, 2, 160);
  const q = img('volQ', 186, 2, 99, 160);
  o += q.g + Q(q.at('gas')[0], q.at('gas')[1] + 8) + arrowTo(182, 173, 204, 173, { w: 2.4, head: 9 });
  o += T(50, 177, '수소 30 mL') + T(144, 177, '산소 25 mL') + T(235, 177, '반응 뒤');
  return svg(281, 184, o);
};

const satur = (w, h, x, y, xl, yl, pts, marks, note, o = {}) => G(w, h, x, y, xl, yl, g => g.path(pts) + marks.map(p => g.guide(...p) + g.dot(...p)).join('') + LE(w - 8, 16, note, { size: 11.5 }), o);
FIG.n3Line = () => satur(281, 228, [0, 42, 10], [0, 44, 10], '넣은 산소(mL)', '수증기(mL)', [[0, 0], [20, 40], [40, 40]], [[20, 40]], '수소 40 mL');
FIG.n3LineCO = () => satur(281, 212, [0, 31.5, 5], [0, 33, 10], '넣은 산소(mL)', '이산화 탄소(mL)', [[0, 0], [15, 30], [30, 30]], [[15, 30]], '일산화 탄소 30 mL');
FIG.d3Line = () => satur(281, 232, [0, 93, 15], [0, 44, 10], '넣은 수소(mL)', '암모니아(mL)', [[0, 0], [60, 40], [90, 40]], [], '질소 20 mL');

FIG.n3Same = () => {
  let o = cyl('vol20', 4, 2, 160, { step: 20, max: 60 }) + cyl('vol20', 98, 2, 160, { step: 20, max: 60 }) + cyl('vol60', 192, 2, 160, { step: 20, max: 60 });
  o += T(52, 196, '(가) 수소') + T(146, 196, '(나) 산소') + T(240, 196, '(다) 질소');
  return svg(281, 212, '<g transform="translate(0 8)">' + o + '</g>');
};

FIG.n3HCl = () => {
  const c = 38;
  const cell = (x, y, list) => rect(x, y, c, c, '#eef5fb', { s: C.ink, sw: 1.1 }) + mols(list.map(([n, dx, dy, r]) => [n, x + dx, y + dy, r]), 0.62);
  let o = T(30, 38, '반응 앞') + cell(62, 14, [['H2', 19, 19, 30]]) + T(112, 38, '+', { size: 16 }) + cell(124, 14, [['Cl2', 19, 19, -30]]) + arrowTo(170, 33, 202, 33, { w: 2.4, head: 9 }) + rect(210, 14, c * 1.6, c, 'none', { s: C.ink, sw: 1.1, dash: '5 4' }) + Q(240, 40);
  const opt = (i, x, y, inner) => LS(x, y - 5, `(${'가나다라마'[i]})`, { size: 11.5 }) + inner(x, y);
  o += opt(0, 8, 76, (x, y) => cell(x, y, [['H2', 19, 19, 30]]) + cell(x + c, y, [['Cl2', 19, 19, -30]]));
  o += opt(1, 102, 76, (x, y) => cell(x, y, [['HCl', 18, 19, -20]]));
  o += opt(2, 188, 76, (x, y) => cell(x, y, [['H', 12, 12], ['H', 26, 27]]) + cell(x + c, y, [['Cl', 12, 13], ['Cl', 27, 26]]));
  o += opt(3, 55, 138, (x, y) => cell(x, y, [['HCl', 18, 19, -20]]) + cell(x + c, y, [['HCl', 18, 19, 140]]));
  o += opt(4, 188, 138, (x, y) => cell(x, y, [['HCl', 18, 12, -10], ['HCl', 20, 27, 170]]));
  return svg(281, 204, '<g transform="translate(0 12)">' + o + '</g>');
};

FIG.n3CO = () => {
  let o = cyl('vol30', 80, 2, 184);
  o += T(46, 110, '일산화 탄소') + lead(132, 140, 70, 118);
  return svg(281, 188, o);
};

FIG.n3Mix = () => {
  let o = cyl('vol30', 16, 2, 204) + cyl('vol60', 154, 2, 204);
  o += T(78, 222, '(가) 질소') + T(216, 222, '(나) 수소');
  return svg(281, 228, o);
};

const cells = (y, list, x, c = 34) => list.map((m, i) => rect(x + i * c, y, c, c, '#eef5fb', { s: C.ink, sw: 1.2 }) + mol(x + i * c + c / 2, y + c / 2, m, 0.66)).join('');
FIG.d3Model = () => {
  let o = T(36, 20, fm('A2')) + cells(30, ['H2', 'H2'], 2) + T(78, 52, '+', { size: 16 }) + T(103, 20, fm('B2')) + cells(30, ['C2'], 86) + arrowTo(126, 47, 158, 47, { w: 2.4, head: 9 }) + cells(30, ['A2B', 'A2B'], 166) + T(200, 20, '생성물');
  o += legend(140, 84, [['H', 'A 원자'], ['C', 'B 원자']], 90);
  return svg(281, 90, o);
};
FIG.d3NH3 = () => {
  let o = T(20, 20, '질소') + cells(30, ['N2'], 3) + T(48, 52, '+', { size: 16 }) + T(111, 20, '수소') + cells(30, ['H2', 'H2', 'H2'], 60) + arrowTo(167, 47, 199, 47, { w: 2.4, head: 9 }) + cells(30, ['NH3', 'NH3'], 206) + T(240, 20, '암모니아');
  o += legend(140, 84, [['N', '질소 원자'], ['H', '수소 원자']], 90);
  return svg(281, 90, o);
};

FIG.i4Cool = () => {
  const a = img('coolBag', 30, 4, 234, 162);
  let o = a.g + lead(...a.at('powder'), 40, 130) + LE(38, 128, '흰 가루') + lead(...a.at('thermo'), 188, 18) + LS(190, 22, '온도계', { size: 11.5 }) + lead(...a.at('zip'), 40, 40) + LE(38, 38, '지퍼 백', { size: 11.5 });
  o += T(a.at('beaker')[0] - 24, 162, '물');
  return svg(294, 170, o);
};

const temp = (w, h, x, y, series, o = {}) => G(w, h, x, y, '시간(분)', '온도(°C)', g => series.map(([pts, name, lx, ly, dash]) => g.curve(pts, { dash: dash || '' }) + pts.map(p => g.dot(...p, 3)).join('') + (name ? T(g.X(lx), g.Y(ly), name, { size: 12 }) : '')).join(''), o);
FIG.t4GraphEx = () => temp(281, 171, [0, 4.3, 1], [0, 52, 5, 10], [[[[0, 20], [1, 34], [2, 43], [3, 45], [4, 44]], '(가)', 2.4, 50], [[[0, 20], [1, 15], [2, 12], [3, 13], [4, 14]], '(나)', 2.4, 6, '8 4']], { left: 28 });
FIG.t4GraphQ = () => temp(294, 181, [0, 5.3, 1], [20, 44, 2, 4], [[[[0, 22], [1, 34], [2, 40], [3, 39], [4, 37], [5, 35]]]], { left: 28 });
FIG.n4Graph = () => temp(281, 180, [0, 4.3, 1], [10, 26, 1, 2], [[[[0, 24], [1, 18], [2, 15], [3, 16], [4, 17]]]], { left: 28 });
FIG.d4XY = () => temp(281, 264, [0, 4.3, 1], [5, 45, 5], [[[[0, 25], [1, 35], [2, 40], [3, 39], [4, 38]], 'X', 3.5, 43], [[[0, 25], [1, 15], [2, 10], [3, 11], [4, 12]], 'Y', 3.5, 15.5, '8 4']], { left: 28 });
FIG.d4Curve = () => temp(281, 256, [0, 10.6, 2], [10, 40, 5], [[[[0, 15], [2, 35], [4, 32], [6, 29], [8, 27], [10, 25]]]], { left: 28 });
FIG.d4AB = () => temp(281, 180, [0, 4.3, 1], [12, 30, 2], [[[[0, 20], [1, 25], [2, 28], [3, 27], [4, 26]], 'A', 3.5, 29], [[[0, 20], [1, 16], [2, 14], [3, 15], [4, 16]], 'B', 3.5, 17.4, '8 4']], { left: 28 });

FIG.n4Board = () => {
  const a = img('boardFlask', 56, 3, 200, 152);
  let o = a.g + lead(...a.at('powder'), 64, 70) + LE(62, 64, '흰 가루') + LE(62, 79, '두 가지');
  o += lead(...a.at('board'), 64, 114) + LE(62, 112, '물 묻은') + LE(62, 127, '나무판');
  return svg(281, 158, o);
};

FIG.n4Warmer = () => {
  const a = img('warmerCut', 10, 3, 190, 128);
  const lab = (at, y, s) => lead(...a.at(at), 208, y - 4) + LS(210, y, s, { size: 11.5 });
  return svg(281, 136, a.g + lab('hole', 22, '(가)') + lab('iron', 52, '(나) 철가루') + lab('carbon', 82, '(다) 활성탄') + lab('salt', 112, '(라) 소금'));
};

FIG.n4Arrow = () => {
  let o = rect(10, 24, 90, 56, '#f4efe2', { s: C.ink, sw: 1.4, rx: 10 }) + T(55, 57, '주위', { size: 13 });
  o += rect(181, 24, 90, 56, '#fff', { s: C.ink, sw: 1.4, rx: 28 }) + T(226, 57, '반응 물질', { size: 13 });
  o += arrowTo(108, 52, 174, 52, { w: 6, head: 18 }) + T(140, 34, '에너지');
  return svg(281, 88, o);
};

FIG.n4Lunch = () => {
  const a = img('lunch', 20, 4, 236, 164);
  let o = a.g + lead(...a.at('pack'), 30, 148) + LE(28, 152, '(가)') + lead(...a.at('steam'), 30, 36) + LE(28, 40, '(나)') + lead(...a.at('string'), 254, 70) + LS(256, 74, '(다)', { size: 11.5 });
  return svg(281, 172, o);
};

FIG.n4Therm = () => {
  const p = img('therms', 92, 2, 96, 180);
  let o = p.g;
  for (const k of ['a', 'b']) for (let v = 0; v <= 30; v += 5) { const [x, y] = p.at(k + v); o += LE(x - 12, y + 4, v, { size: 11, w: 600 }); }
  o += T(62, 100, '(가)', { size: 12 }) + T(62, 117, '반응 전') + T(226, 100, '(나)', { size: 12 }) + T(226, 117, '반응 뒤') + T(140, 196, '단위: °C', { fill: C.soft });
  return svg(281, 202, o);
};

// 칸마다 앞 4개 · 뒤 4개. 앞의 자리는 (x, y), 뒤의 자리는 칸 가운데 화살표 오른쪽(75)부터 잰다.
FIG.exChange = () => {
  const k = 0.6;
  const cell = (i, x, y, a, b) => box(x, y, 137, 64) + LS(x + 4, y + 13, `(${'가나다라마'[i]})`, { size: 11.5 }) + mols(a.map(([n, dx, dy, r]) => [n, x + dx, y + dy, r]), k) + arrowTo(x + 62, y + 36, x + 76, y + 36, { w: 1.8, head: 6 }) + mols(b.map(([n, dx, dy, r]) => [n, x + 75 + dx, y + dy, r]), k);
  let o = cell(0, 2, 2, [['AA', 36, 17, 0], ['AA', 15, 33, 40], ['AA', 44, 38, -30], ['AA', 22, 54, 10]], [['AA', 16, 14, 20], ['AA', 45, 21, -50], ['AA', 15, 48, 80], ['AA', 44, 54, 5]]);
  o += cell(1, 142, 2, [['AA', 40, 14, 20], ['AA', 14, 32, -50], ['AA', 46, 40, 80], ['AA', 18, 55, 5]], [['AA', 19, 39, 0], ['AA', 43, 42, 30], ['AA', 18, 55, -20], ['AA', 42, 57, 10]]);
  o += cell(2, 2, 68, [['AA', 16, 29, 0], ['AA', 16, 51, 20], ['BB', 45, 25, 10], ['BB', 44, 50, -20]], [['AA', 15, 16, 30], ['BB', 44, 20, -30], ['BB', 17, 49, 60], ['AA', 45, 52, -10]]);
  o += cell(3, 142, 68, [['AA', 40, 15, 40], ['AA', 15, 31, -30], ['AA', 42, 41, 80], ['AA', 18, 55, 15]], [['AA', 17, 26, 0], ['AA', 44, 26, 0], ['AA', 17, 44, 0], ['AA', 44, 44, 0]]);
  o += cell(4, 72, 134, [['AA', 40, 15, 20], ['AA', 17, 34, -30], ['BB', 45, 40, 60], ['BB', 18, 55, -10]], [['AB', 15, 17, 30], ['AB', 45, 21, -40], ['AB', 17, 49, 170], ['AB', 44, 52, 80]]);
  return svg(281, 200, o);
};

FIG.exClosed = () => {
  const a = img('jarSep', 24, 2, 80, 100), b = img('jarMix', 177, 2, 80, 100);
  let o = a.g + b.g + lcd(a, '250.0 g', { size: 11 }) + lcd(b, '?', { size: 12, w: 46 }) + arrowTo(120, 52, 162, 52, { w: 2.6, head: 10 }) + T(141, 42, '섞기');
  o += T(64, 116, '섞기 전') + T(217, 116, '섞은 뒤');
  return svg(281, 122, o);
};

FIG.exHeat = () => {
  const a = img('whiteHeat', 80, 2, 120, 118);
  let o = a.g + lead(...a.at('sample'), 76, 30) + LE(74, 34, '탄산 칼슘') + arrowTo(a.at('mouth')[0] + 20, 36, a.at('mouth')[0] + 50, 10, { c: C.soft }) + LS(a.at('mouth')[0] + 54, 14, '기체', { size: 11.5 });
  return svg(281, 122, o);
};

FIG.exMg = () => {
  const a = img('mgOpen', 68, 2, 174, 102);
  let o = a.g + lead(...a.at('crucible'), 56, 54) + LE(54, 50, '열린') + LE(54, 65, '도가니');
  return svg(281, 106, o);
};

FIG.exGraph = () => origin(281, 214, [0, 12.6, 4], [0, 9.6, 3], 'A의 질량(g)', 'B의 질량(g)', [12, 9], [[8, 6]]);
FIG.exBolt = () => { const a = img('boltsEx', 4, 4, 273, 108); return svg(281, 116, a.g); };

FIG.exLeft = () => {
  const k = 0.55;
  let o = T(60, 13, '반응 앞') + T(221, 13, '반응 뒤') + box(2, 20, 116, 80) + box(163, 20, 116, 80) + arrowTo(123, 60, 159, 60, { w: 2.4, head: 9 });
  o += mols([['H2', 30, 42, 15], ['H2', 40, 78, -25], ['O2', 88, 44, 60], ['O2', 82, 80, -10]], k);
  o += mols([['H2O', 194, 42, -10], ['H2O', 204, 80, 15], ['O2', 250, 62, 70]], k);
  o += legend(140, 116, COH.slice(1));
  return svg(281, 122, o);
};

FIG.exTemp = () => temp(281, 198, [0, 5.3, 1], [0, 30, 2, 4], [[[[0, 22], [1, 14], [2, 10], [3, 11], [4, 13], [5, 15]]]], { left: 28 });

FIG.exWarmer = () => {
  const a = img('warmerZip', 40, 2, 200, 108);
  let o = a.g + lead(...a.at('pack'), 236, 16) + LS(238, 20, '손난로', { size: 11.5 }) + lead(...a.at('zip'), 30, 112) + LS(2, 126, '지퍼 봉지(밀봉)', { size: 11.5 });
  return svg(281, 132, o);
};

FIG.xCu = () => origin(281, 214, [0, 8.4, 2], [0, 10.5, 1], '구리의 질량(g)', '산화물 X의 질량(g)', [8, 10], [[4, 5]]);
FIG.xMass = () => G(281, 214, [0, 6.4, 1], [161, 165, 0.2, 1], '시간(분)', '전체 질량(g)', g => g.curve([[0, 164.2], [1, 162.9], [2, 162.3], [3, 162.0], [4, 162.0], [5, 162.0], [6, 162.0]]) + g.guide(3, 162) + g.dot(0, 164.2) + g.dot(3, 162) + T(g.X(0.9), g.Y(164.25), '164.2 g') + T(g.X(5), g.Y(162.2), '162.0 g'), { left: 36 });

FIG.xSteel = () => {
  const burn = img('steelBurn', 76, 16, 130, 132), a = img('steelNew', 6, 162, 125, 94), b = img('steelDone', 150, 162, 125, 94);
  let o = burn.g + T(140, 13, '열린 저울 위에서 태우기') + a.g + b.g + lcd(a, '5.0 g') + lcd(b, '5.6 g');
  o += T(68, 272, '태우기 전') + T(212, 272, '태운 뒤');
  return svg(281, 278, o);
};

FIG.xDissolve = () => {
  const a = img('dissolve', 36, 2, 210, 212);
  let o = a.g + lead(...a.at('spoon'), 210, 16) + LS(212, 20, '흰 고체', { size: 11.5 }) + lead(...a.at('thermo'), 80, 16) + LE(78, 20, '온도계') + lead(...a.at('rod'), 40, 60) + LE(38, 58, '유리') + LE(38, 73, '막대') + lead(...a.at('water'), 236, 160) + LS(238, 164, '물', { size: 11.5 });
  [['0분', '22'], ['1분', '17'], ['2분', '15'], ['3분', '16']].forEach(([t, v], i) => { const x = 36 + i * 70; o += rect(x - 31, 222, 62, 38, '#fff', { s: C.line, rx: 6 }) + T(x, 237, t, { fill: C.soft }) + T(x, 254, v + ' °C', { size: 12 }); });
  return svg(281, 266, o);
};

FIG.xGas = () => {
  let o = cyl('vol10', 2, 2, 140, { step: 10, max: 60 }) + cyl('vol30', 96, 2, 140, { step: 10, max: 60 }) + cyl('vol20', 190, 2, 140, { step: 10, max: 60 });
  o += T(48, 157, fm('A2')) + T(142, 157, fm('B2')) + T(236, 157, 'C') + T(95, 76, '+', { size: 16 }) + arrowTo(178, 76, 196, 76, { w: 2.4, head: 9 }) + T(95, 174, '반응 전') + T(236, 174, '반응 뒤');
  return svg(281, 180, o);
};

FIG.i1Mg = () => {
  const a = img('mgBurn', 0, 0, 295, 170);
  const tag = (at, x2, y2, x, y, s) => lead(...a.at(at), x2, y2, '#fff') + L(x, y, s, { size: 11.5, fill: '#fff' });
  return svg(295, 170, a.g + tag('tongs', 52, 86, 46, 100, '도가니 집게') + tag('ribbon', 208, 34, 248, 38, '마그네슘 리본') + tag('dish', 260, 112, 262, 104, '증발 접시'));
};

FIG.i3Tube = () => {
  const a = img('eudio', 56, 2, 186, 174);
  let o = a.g;
  for (let v = 0; v <= 60; v += 10) { const [x, y] = a.at('m' + v); o += LS(x + 7, y + 4, v, { size: 10.5, w: 600 }); }
  o += LS(a.at('m60')[0] + 7, a.at('m60')[1] + 18, 'mL', { size: 10.5 });
  o += lead(...a.at('spark'), 76, 16) + LE(74, 20, '점화 불꽃') + lead(...a.at('gas'), 76, 66) + LE(74, 70, '기체') + lead(...a.at('water'), 76, 106) + LE(74, 110, '물') + lead(...a.at('igniter'), 250, 134) + L(262, 122, '점화기', { size: 11.5 });
  return svg(296, 178, o);
};

export const FIGQ = FIG;
