// 3-1 1단원 개념·마무리 쪽 그림과 개념 지도.
import { C, svg, L, LS, LE, img, line, rect, circle, box, arrowTo, lead, chip, lcd, fm, ball, mol, mols, graph, RED, BLUE } from './m31-u01.figkit.js';

const FIG = {};

FIG.l1Change = () => {
  const k = 0.62;
  let o = box(2, 2, 255, 190) + box(261, 2, 255, 190) + chip(129, 20, '물리 변화', { size: 13 }) + chip(388, 20, '화학 변화', { size: 13 });
  o += rect(14, 98, 82, 56, '#dceefa', { rx: 5 }) + mols([['H2O', 30, 112, 10], ['H2O', 57, 116, -40], ['H2O', 81, 110, 150], ['H2O', 31, 138, 200], ['H2O', 58, 141, 70], ['H2O', 80, 136, -10]], k);
  o += arrowTo(102, 105, 132, 105) + L(117, 96, '끓음');
  o += mols([['H2O', 158, 52, 20], ['H2O', 228, 46, -60], ['H2O', 194, 86, 130], ['H2O', 150, 122, -20], ['H2O', 232, 108, 200], ['H2O', 204, 142, 60]], k);
  o += L(55, 176, '물(액체)') + L(194, 176, '수증기(기체)');
  o += mols([['H2O', 290, 82, 0], ['H2O', 290, 130, 0]], 0.75);
  o += arrowTo(315, 105, 357, 105) + L(336, 96, '전류');
  o += mols([['H2', 392, 68, 20], ['H2', 396, 136, -25]], 0.75) + mol(458, 102, 'O2', 0.75, 70);
  o += L(294, 176, '물') + L(426, 176, '수소 + 산소');
  return svg(518, 194, o);
};

FIG.l1Particle = () => {
  let o = box(4, 26, 214, 134) + box(300, 26, 214, 134) + L(111, 17, '반응 앞', { size: 13 }) + L(407, 17, '반응 뒤', { size: 13 });
  o += mols([['H2O', 66, 68, -10], ['H2O', 156, 118, 15]], 1.25);
  o += arrowTo(232, 93, 286, 93, { w: 3, head: 12 }) + L(259, 82, '전류', { size: 12 });
  o += mols([['H2', 352, 62, 15], ['H2', 362, 124, -20], ['O2', 452, 93, 75]], 1.15);
  o += L(111, 180, '수소 원자 4개 · 산소 원자 2개') + L(407, 180, '수소 원자 4개 · 산소 원자 2개');
  return svg(518, 194, o);
};

FIG.l1Equation = () => {
  const rows = [['① 화학식으로 쓰기', 1, 1, 'H2 + O2 → H2O', 'H 2 → 2,  O 2 → 1'], ['② 산소 원자 맞추기', 1, 2, 'H2 + O2 → 2H2O', 'H 2 → 4,  O 2 → 2'], ['③ 수소 원자 맞추기', 2, 2, '2H2 + O2 → 2H2O', 'H 4 → 4,  O 2 → 2']];
  let o = '';
  rows.forEach(([name, a, b, eq, count], i) => {
    const y = 2 + i * 61, m = y + 29;
    o += box(2, y, 514, 57) + LS(10, m + 4, name);
    for (let j = 0; j < a; j++) o += mol(142 + j * 24, m + (a > 1 ? (j ? 9 : -9) : 0), 'H2', 0.66);
    o += L(184, m + 5, '+', { size: 15 }) + mol(208, m, 'O2', 0.66) + arrowTo(228, m, 248, m, { head: 7 });
    for (let j = 0; j < b; j++) o += mol(268 + j * 36, m, 'H2O', 0.66);
    o += L(420, m - 4, fm(eq), { size: 13 }) + L(420, m + 18, '원자 수  ' + count, { size: 11.5, fill: i === 2 ? '#1f6a45' : C.soft });
  });
  return svg(518, 186, o);
};

FIG.l1Methane = () => {
  const k = 0.92;
  let o = box(2, 2, 514, 182);
  o += mol(62, 62, 'CH4', k) + L(128, 68, '+', { size: 18 }) + mols([['O2', 180, 40, 0], ['O2', 180, 86, 0]], k);
  o += arrowTo(228, 62, 272, 62, { w: 2.6, head: 10 }) + mol(328, 62, 'CO2', k) + L(394, 68, '+', { size: 18 }) + mols([['H2O', 450, 40, 0], ['H2O', 450, 86, 0]], k);
  [['CH4', 62, 1], ['2O2', 180, 2], ['CO2', 328, 1], ['2H2O', 450, 2]].forEach(([f, x, n]) => { o += L(x, 128, fm(f), { size: 14 }) + L(x, 148, `분자 ${n}개`, { fill: C.soft }); });
  [['C', '탄소', 176], ['H', '수소', 236], ['O', '산소', 296]].forEach(([el, t, x]) => { o += ball(x, 168, el, 0.6) + LS(x + 11, 172, t); });
  return svg(518, 186, o);
};

FIG.l2Closed = () => {
  const a = img('jarSep', 92, 4, 150, 184), b = img('jarMix', 300, 4, 150, 184);
  let o = a.g + b.g + lcd(a, '180.0 g') + lcd(b, '180.0 g') + arrowTo(244, 100, 298, 100, { w: 2.6, head: 10 }) + L(271, 90, '섞기');
  o += lead(...a.at('inner'), 214, 48) + LS(206, 30, '탄산 나트륨') + LS(206, 45, '수용액');
  o += lead(...a.at('outer'), 86, 136) + LE(84, 132, '염화 칼슘') + LE(84, 147, '수용액');
  o += lead(...b.at('precipitate'), 448, 132) + LS(450, 136, '흰 앙금');
  o += L(167, 205, '섞기 전') + L(375, 205, '섞은 뒤');
  return svg(518, 210, o);
};

FIG.l2Lid = () => {
  const a = img('eggClosed', 70, 4, 160, 180), b = img('eggOpen', 318, 14, 160, 172);
  let o = a.g + b.g + lcd(a, '150.0 g') + lcd(b, '148.9 g');
  const [mx, my] = b.at('mouth');
  o += arrowTo(mx + 14, my, mx + 46, my - 6, { c: C.soft }) + LS(mx + 48, my - 2, '이산화 탄소');
  o += lead(...a.at('cork'), 80, 30) + LE(78, 34, '마개');
  o += lead(...a.at('shell'), 82, 112) + LE(80, 110, '달걀 껍데기') + LE(80, 125, '+ 묽은 염산');
  o += L(150, 204, '마개를 닫고 반응시킨 뒤') + L(150, 221, '반응 전에도 150.0 g', { fill: C.soft }) + L(398, 204, '마개를 열고 반응시킨 뒤') + L(398, 221, '반응 전에는 150.0 g', { fill: C.soft });
  return svg(518, 228, o);
};

FIG.l2Steel = () => {
  const a = img('steelEven', 2, 20, 176, 100), b = img('steelTilt', 210, 18, 176, 104);
  let o = a.g + b.g + arrowTo(180, 74, 208, 74, { w: 2.4 });
  o += L(90, 138, '태우기 전') + L(90, 155, '새 강철솜 두 뭉치', { fill: C.soft }) + L(298, 138, '오른쪽만 태운 뒤') + L(298, 155, '태운 쪽이 내려감', { fill: C.soft });
  return svg(388, 164, o);
};

FIG.l2Graph = () => {
  const g = graph({ w: 414, h: 255, x: [0, 4.5, 0.5, 1], y: [0, 1.25, 0.25], xl: '구리의 질량(g)', yl: '결합한 산소의 질량(g)', left: 42, size: 12 });
  return g.draw(g.path([[0, 0], [4.3, 1.075]]) + [[1, 0.25], [2, 0.5], [3, 0.75], [4, 1]].map(p => g.guide(...p) + g.dot(...p, 4.2)).join(''));
};

FIG.l2Bolt = () => {
  const a = img('boltGroup', 6, 6, 292, 138);
  let o = box(2, 2, 302, 186) + a.g;
  o += L(152, 168, 'BN₂ 3개를 만들고 볼트 1개가 남음');
  o += box(310, 2, 206, 186) + mol(354, 55, 'H2O', 1.2) + LS(394, 50, fm('H2O'), { size: 14 }) + LS(394, 70, '수소 : 산소 = 2 : 1', { size: 11.5 });
  o += mol(354, 130, 'H2O2', 1.05) + LS(394, 125, fm('H2O2'), { size: 14 }) + LS(394, 145, '수소 : 산소 = 1 : 1', { size: 11.5 });
  o += L(413, 175, '원자 수의 비가 다른 두 물질', { size: 11.5, fill: C.soft });
  return svg(518, 190, o);
};

FIG.l3Cyl = () => {
  let o = '';
  const list = [['cyl2', 70, 'H2', 2, '수소 2칸'], ['cyl1', 220, 'O2', 1, '산소 1칸'], ['cyl2', 420, 'H2O', 2, '수증기 2칸']];
  for (const [n, x, m, cells, name] of list) {
    const p = img(n, x - 60, 2, 120, 184); o += p.g;
    for (let i = 1; i <= cells; i++) o += mol(...p.at('c' + i), m, 0.8);
    o += L(x, 204, name, { size: 13 });
  }
  o += L(145, 116, '+', { size: 22 }) + arrowTo(292, 110, 346, 110, { w: 2.8, head: 11 });
  return svg(518, 210, o);
};

FIG.l3Model = () => {
  const cell = (x, y, name) => rect(x, y, 66, 66, '#eef5fb', { s: C.ink, sw: 1.3 }) + mol(x + 33, y + 33, name, 1);
  let o = cell(14, 62, 'N2') + L(100, 102, '+', { size: 22 }) + [0, 1, 2].map(i => cell(120 + i * 66, 62, 'H2')).join('') + arrowTo(328, 95, 366, 95, { w: 2.8, head: 11 }) + cell(378, 62, 'NH3') + cell(444, 62, 'NH3');
  o += L(47, 40, '질소 1칸', { size: 13 }) + L(219, 40, '수소 3칸', { size: 13 }) + L(444, 40, '암모니아 2칸', { size: 13 });
  o += L(47, 156, fm('N2'), { size: 14 }) + L(219, 156, fm('3H2'), { size: 14 }) + L(444, 156, fm('2NH3'), { size: 14 });
  o += L(259, 190, '부피비  1 : 3 : 2  =  계수의 비', { size: 13, fill: '#1f6a45' });
  return svg(518, 210, o);
};

FIG.l4Arrow = () => {
  const panel = (x, name, out) => {
    const c = out ? RED : BLUE, cx = x + 127, cy = 108;
    let o = box(x + 2, 2, 251, 203) + L(cx, 24, name, { size: 14, fill: c });
    o += circle(cx, cy, 36, '#fff', C.ink, 1.5) + L(cx, cy - 2, '반응') + L(cx, cy + 14, '물질');
    for (const a of [0, 60, 120, 180, 240, 300]) { const t = a * Math.PI / 180, p = r => [cx + Math.cos(t) * r, cy + Math.sin(t) * r * 0.82]; o += out ? arrowTo(...p(41), ...p(72), { c, w: 3, head: 10 }) : arrowTo(...p(72), ...p(39), { c, w: 3, head: 10 }); }
    o += L(x + 34, 58, '주위', { fill: C.soft }) + L(x + 222, 58, '주위', { fill: C.soft });
    return o + L(cx, 193, out ? '열을 내놓음 → 주위 온도 올라감' : '열을 흡수 → 주위 온도 내려감');
  };
  return svg(518, 207, panel(0, '발열 반응', true) + panel(263, '흡열 반응', false));
};

FIG.l4Graph = () => {
  const g = graph({ w: 518, h: 319, x: [0, 4.4, 1], y: [0, 50, 5, 10], xl: '시간(분)', yl: '온도(°C)', left: 40, size: 13 });
  const a = [[0, 21], [1, 34], [2, 46], [3, 44], [4, 41]], b = [[0, 21], [1, 13], [2, 8], [3, 10], [4, 13]];
  return g.draw(g.curve(a, { c: RED, sw: 3 }) + g.curve(b, { c: BLUE, sw: 3, dash: '8 4' }) + a.map(p => g.dot(...p, 4.4, RED)).join('') + b.map(p => g.dot(...p, 4.4, BLUE)).join('') + L(g.X(2.5), g.Y(49), '(가) 발열 반응', { size: 13, fill: RED }) + L(g.X(3), g.Y(3.5), '(나) 흡열 반응', { size: 13, fill: BLUE }));
};

FIG.l4Packs = () => {
  const a = img('warmer', 10, 22, 148, 116), b = img('coldPack', 182, 22, 148, 116), c = img('lunch', 356, 6, 158, 148);
  return svg(518, 194, a.g + b.g + c.g + L(84, 172, '손난로', { size: 13 }) + L(256, 172, '냉각 주머니', { size: 13 }) + L(435, 172, '발열 도시락', { size: 13 }) + L(84, 190, '발열', { fill: RED }) + L(256, 190, '흡열', { fill: BLUE }) + L(435, 190, '발열', { fill: RED }));
};

FIG.stepMole = () => {
  const col = (x, w, name, m, n, mole, mass) => { let o = box(x, 6, w, 243) + L(x + w / 2, 34, fm(name), { size: 17 }); for (let i = 0; i < n; i++) o += mol(x + w / 2, n === 1 ? 108 : 78 + i * 60, m, 1.45); return o + L(x + w / 2, 196, mole, { size: 15 }) + chip(x + w / 2, 230, mass, { size: 15 }); };
  return svg(680, 255, col(4, 176, '2H2', 'H2', 2, '2몰', '4 g') + L(200, 114, '+', { size: 26 }) + col(220, 176, 'O2', 'O2', 1, '1몰', '32 g') + arrowTo(410, 108, 470, 108, { w: 3.4, head: 14 }) + col(486, 190, '2H2O', 'H2O', 2, '2몰', '36 g'));
};

FIG.steamHaber = () => {
  let o = box(4, 24, 118, 62) + L(63, 16, '공기 속 질소') + mol(63, 55, 'N2', 1.1);
  o += box(4, 118, 118, 62) + L(63, 198, '수소') + mol(42, 138, 'H2', 1.1) + mol(84, 152, 'H2', 1.1) + mol(46, 165, 'H2', 1.1);
  o += arrowTo(124, 62, 190, 90, { w: 2.6, head: 10 }) + arrowTo(124, 148, 190, 116, { w: 2.6, head: 10 });
  o += rect(194, 62, 128, 84, '#e6ebef', { s: C.ink, sw: 2, rx: 26 }) + L(258, 90, '반응통', { size: 14 }) + L(258, 111, '높은 압력·온도') + L(258, 130, '촉매(철)');
  o += arrowTo(326, 104, 388, 104, { w: 2.6, head: 10 });
  o += box(392, 62, 122, 84) + mol(453, 92, 'NH3', 1.15) + L(453, 134, '암모니아', { size: 13 });
  o += `<path d="M453 148V180H258V158" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-dasharray="7 4"/>` + arrowTo(258, 162, 258, 148, { w: 2.2, head: 9 });
  o += L(356, 198, '남은 질소와 수소는 다시 반응통으로');
  return svg(518, 210, o);
};

// 개념 지도. 문제용은 ㉠㉡㉢, 교사용은 빨간 답.
// 2쪽(옵션 없음)은 다 채운 지도, 단원 정리(blank)는 학생용 빈칸, 교사용(answer)은 빨간 답
FIG.map = opt => {
  const node = (x, y, w, lines, fill = '#fff') => rect(x - w / 2, y, w, lines.length * 16 + 12, fill, { s: C.ink, sw: 1.2, rx: 8 }) + lines.map((s, i) => L(x, y + 20 + i * 16, s, { size: 12.5 })).join('');
  const blank = (k, a) => !opt?.blank ? a : opt.answer ? `<tspan fill="#c8382b">${a}</tspan>` : `( ${k} )`;
  let o = node(340, 4, 130, ['화학 반응'], '#e3efe6');
  const xs = [68, 204, 340, 476, 612];
  o += line(340, 32, 340, 48) + line(68, 48, 612, 48) + xs.map(x => line(x, 48, x, 64)).join('');
  o += node(xs[0], 64, 128, ['물리·화학 변화']) + node(xs[1], 64, 128, ['질량 보존 법칙']) + node(xs[2], 64, 128, ['일정 성분비 법칙']) + node(xs[3], 64, 128, ['기체 반응 법칙']) + node(xs[4], 64, 128, ['에너지의 출입']);
  o += xs.map(x => arrowTo(x, 93, x, 122, { head: 7, w: 1.4 })).join('');
  o += node(xs[0], 122, 128, ['새 물질이 생기면', '화학 변화']) + node(xs[1], 122, 128, ['반응 전후에', blank('㉠', '원자') + '의 종류와', '수가 같다']) + node(xs[2], 122, 128, ['화합물의 성분', blank('㉡', '질량비') + '가', '일정하다']) + node(xs[3], 122, 128, ['기체의 부피비', '= 계수의 비']) + node(xs[4], 122, 128, ['발열: 열을 내놓음', blank('㉢', '흡열') + ': 주위의', '열을 흡수']);
  o += line(68, 166, 68, 196) + node(68, 196, 128, ['화학 반응식', '원자 수를 맞춤']);
  return svg(680, 246, o);
};

export const FIGC = FIG;
