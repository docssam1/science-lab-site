// 2-1 4단원 「물질의 구성」 개념·탐구·고등·융합 그림과 개념 지도.
import { C, svg, L, LS, img, line, rect, circle, arrowTo, lead, chip, sup, sub, r1, ball, mol, atom, proton, neutron, electronAt, table, SYM, NAME, place } from './m21-u04.figkit.js';

const G = '#2f6b4a', BLUE = '#2f6fd0', RED = '#d23b34';
const FIG = {};
const marks = (name, pos, text, dy = 0, size = 13) => chip(pos[0], pos[1] + dy, text, { size });
const under = (shot, names, y) => Object.entries(names).map(([k, t]) => chip(shot.at(k)[0], y, t)).join('');
const row = (name, names, h = 130, ph = 100) => { const s = img(name, 4, 2, 472, ph); return svg(480, h, s.g + under(s, names, h - 9)); };

FIG.l1Elements = () => {
  const s = img('elements', 4, 2, 472, 88);
  return svg(480, 130, s.g + Object.entries({ au: '금', fe: '철', cu: '구리', al: '알루미늄', s: '황', graphite: '탄소(흑연)', he: '헬륨' }).map(([k, t]) => chip(s.at(k)[0], ['fe', 'au', 'graphite'].includes(k) ? 119 : 100, t, { size: 12.5 })).join(''));
};
FIG.l1Compounds = () => row('compounds', { water: '물', salt: '염화 나트륨', sugar: '설탕', dryice: '이산화 탄소' });

FIG.l1Split = () => svg(480, 130,
  mol(34, 44, 'H2O') + mol(84, 62, 'H2O') + L(59, 118, '물') +
  arrowTo(116, 54, 196, 54) + L(156, 40, '전류') +
  mol(246, 36, 'H2', 1.1) + mol(246, 68, 'H2', 1.1) + L(246, 118, '수소') +
  L(322, 62, '＋', { size: 20 }) + mol(398, 52, 'O2', 1.15) + L(398, 118, '산소') +
  L(59, 100, '(화합물)', { size: 12, fill: C.soft }) + L(322, 118, '(원소 두 가지)', { size: 12, fill: C.soft }));

FIG.l1Atom = () => {
  const cx = 132, cy = 104, a = atom(cx, cy, { p: 3, n: 4, e: 3, nr: 7, r0: 46, dr: 30, er: 6, sign: true });
  const [ex, ey] = electronAt(cx, cy, 46, 30, 1, 0, 1);
  return svg(300, 200, a + lead(cx + 17, cy - 8, 222, 44) + LS(225, 48, '원자핵') + lead(cx + 1, cy + 1, 222, 92) + LS(225, 96, '양성자(+)') +
    lead(cx - 2, cy + 13, 222, 134) + LS(225, 138, '중성자') + lead(ex, ey, 62, 24) + L(36, 20, '전자(−)'));
};

FIG.l1Atoms = () => svg(480, 130, [[1, '수소'], [2, '헬륨'], [3, '리튬'], [6, '탄소']].map(([z, name], i) => { const cx = 60 + i * 120; return atom(cx, 55, { q: `+${z}`, e: z, r0: 27, dr: 15, rn: 14, size: 14 }) + L(cx, 121, name); }).join(''));

FIG.i1Split = () => {
  const s = img('electrolysis', 0, 2, 300, 216), m = s.at('minus'), p = s.at('plus');
  return svg(300, 220, s.g + chip(m[0] - 26, m[1] - 4, '(−)극', { size: 12 }) + chip(p[0] + 27, p[1] - 4, '(+)극', { size: 12 }));
};

// 1~20번 주기율표
FIG.l2Table = () => {
  const t = table({ x: 50, y: 20, cw: 48, ch: 36, periods: 4, gap: 36, size: 12 });
  let o = t.heads() + t.cells((p, g) => p === 4 && g > 2 ? '#fff' : g === 1 ? '#fde9d9' : g === 18 ? '#e3edfa' : '#fff');
  for (let z = 1; z <= 20; z++) { const [p, g] = place(z), x = t.X(g), y = t.Y(p); o += LS(x + 3, y + 10, z, { size: 10, fill: C.soft }) + L(x + 29, y + 17, SYM[z], { size: 15 }) + L(x + 24, y + 31, NAME[z], { size: NAME[z].length > 3 ? 9.5 : 11, w: 600 }); }
  for (let p = 2; p <= 4; p++) o += L(t.X(2) + 48 + 18, t.Y(p) + 23, '⋯', { size: 16 });
  o += L(t.X(2) + 66, t.Y(1) + 23, '3~12족', { size: 10.5, fill: C.soft });
  // 4주기의 13~18족은 이 표에서 비워 둔다
  return svg(480, 170, o + [13, 14, 15, 16, 17, 18].map(g => rect(t.X(g) + 0.6, t.Y(4) + 0.6, 46.8, 34.8, '#fff') + L(t.X(g) + 24, t.Y(4) + 23, '⋯', { size: 14, fill: C.soft })).join(''));
};

FIG.l2Group1 = () => {
  const a = img('naStore', 0, 2, 270, 100), b = img('naWaterNa', 282, 0, 196, 104);
  return svg(480, 130, a.g + under(a, { li: '리튬', na: '나트륨', k: '칼륨' }, 120) + b.g + chip(380, 120, '물과 반응하는 나트륨'));
};
FIG.l2Noble = () => { const s = img('noble', 30, 0, 420, 104); return svg(480, 130, s.g + under(s, { he: '헬륨(풍선)', ne: '네온(광고등)', ar: '아르곤(전구)' }, 121)); };
FIG.l2Flame = () => svg(300, 130, [['flameLi', '리튬: 빨강'], ['flameNa', '나트륨: 노랑'], ['flameK', '칼륨: 보라']].map(([n, t], i) => img(n, i * 101, 0, 98, 106).g + L(i * 101 + 49, 123, t.split(': ')[0] + '·' + t.split(': ')[1], { size: 16 })).join(''));
FIG.i2Water = () => {
  const s = img('naWaterBeaker', 20, 0, 260, 158), m = s.at('metal'), b = s.at('bubbles'), g = s.at('goggles');
  return svg(300, 160, s.g + lead(m[0], m[1], 228, m[1] - 34) + LS(230, m[1] - 30, '금속 조각', { size: 12 }) + lead(b[0], b[1] + 2, 48, b[1] - 20) + L(36, b[1] - 24, '거품', { size: 12 }) + L(g[0], g[1] + 30, '보안경', { size: 12 }));
};

FIG.l3Molecules = () => svg(480, 130, [['H2', '수소', 'H', 2], ['O2', '산소', 'O', 2], ['H2O', '물'], ['CO2', '이산화 탄소'], ['NH3', '암모니아'], ['CH4', '메테인']].map(([m, name], i) => {
  const x = [34, 100, 174, 265, 354, 436][i];
  return mol(x, 54, m, 1.15) + L(x, 112, name, { size: 13 });
}).join(''));

FIG.l3Formula = () => svg(480, 120,
  `<text x="118" y="78" font-size="50" font-weight="800" fill="${C.ink}" text-anchor="start"><tspan fill="${RED}">3</tspan><tspan dx="3">H</tspan><tspan font-size="30" dy="9" fill="${BLUE}">2</tspan><tspan dy="-9">O</tspan></text>` +
  lead(131, 62, 90, 40) + L(52, 32, '분자의 수', { fill: RED }) + L(52, 49, '3개', { size: 12 }) +
  lead(163, 45, 150, 22) + L(140, 17, '원자의 종류') +
  lead(195, 84, 213, 101) + LS(216, 108, 'H 원자 2개', { fill: BLUE }) +
  lead(226, 45, 250, 24) + LS(246, 17, 'O 원자 1개(1은 생략)') +
  line(284, 40, 284, 92, { c: C.line }) + mol(326, 66, 'H2O', 1.1) + mol(384, 66, 'H2O', 1.1) + mol(442, 66, 'H2O', 1.1) + L(384, 108, '물 분자 3개'));

FIG.l3Lattice = () => {
  let fe = '';
  for (let k = 1; k >= 0; k--) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) fe += ball(42 + i * 19 + k * 9, 30 + j * 19 - k * 8, 'M', 1, 10);
  // 다이아몬드 한 칸: 꼭짓점·면 가운데·안쪽 4개, 안쪽 원자마다 이웃 4개와 잇는다.
  const at = [];
  for (const x of [0, 4]) for (const y of [0, 4]) for (const z of [0, 4]) at.push([x, y, z]);
  for (const v of [0, 4]) at.push([v, 2, 2], [2, v, 2], [2, 2, v]);
  const inner = [[1, 1, 1], [3, 3, 1], [3, 1, 3], [1, 3, 3]];
  const P = ([x, y, z]) => [196 + x * 17 + z * 7.5, 99 - y * 17 - z * 6];
  let dia = '';
  const bonded = (a, c) => Math.abs((a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2 + (a[2] - c[2]) ** 2 - 3) < 0.1;
  for (const c of inner) for (const a of at) if (bonded(a, c)) dia += line(...P(a), ...P(c), { c: '#6d727b', w: 2.2 });
  dia += [...at.filter(a => inner.some(c => bonded(a, c))), ...inner].sort((a, b) => b[2] - a[2]).map(a => ball(...P(a), 'C', 1, 6)).join('');
  let salt = '';
  for (let k = 2; k >= 0; k--) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x = 352 + i * 30 + k * 13, y = 36 + j * 28 - k * 11; if (i < 2) salt += line(x, y, x + 30, y, { c: '#8d97a8' }); if (j < 2) salt += line(x, y, x, y + 28, { c: '#8d97a8' }); if (k > 0) salt += line(x, y, x - 13, y + 11, { c: '#8d97a8' }); salt += (i + j + k) % 2 ? ball(x, y, 'Na', 1, 7) : ball(x, y, 'Cl', 1, 11); }
  return svg(480, 130, fe + L(75, 124, '철(Fe)') + dia + L(243, 124, '다이아몬드(C)') + salt + L(390, 124, '염화 나트륨(NaCl)') +
    ball(447, 92, 'Na', 1, 6) + LS(455, 96, sup('Na', '+'), { size: 11 }) + ball(447, 110, 'Cl', 1, 8) + LS(457, 114, sup('Cl', '−'), { size: 11 }));
};

FIG.i3Kit = () => { const s = img('molKit', 0, 0, 300, 180); return svg(300, 180, s.g); };

const ion = (x, y, z, e, label, o = {}) => atom(x, y, { q: `+${z}`, e, r0: 26, dr: 14, rn: 14, ...o }) + L(x, 124, label);
FIG.l4Cation = () => {
  const [ex, ey] = electronAt(78, 58, 26, 14, 1, 0, 1);
  return svg(480, 130, ion(78, 58, 3, 3, '리튬 원자 Li') + arrowTo(ex + 4, ey - 2, 180, 16, { c: BLUE, w: 1.8 }) + circle(188, 14, 4.6, BLUE) + LS(198, 19, '전자 1개를 잃음', { size: 12 }) +
    arrowTo(160, 66, 296, 66, { w: 2.4 }) + ion(390, 58, 3, 2, `리튬 이온 ${sup('Li', '+')}`) + L(228, 88, '(+)전하를 띤다', { size: 12, fill: C.soft }));
};
FIG.l4Anion = () => svg(480, 130, ion(78, 58, 9, 9, '플루오린 원자 F') + circle(188, 16, 4.6, BLUE) + LS(198, 21, '전자 1개를 얻음', { size: 12 }) + arrowTo(182, 20, 130, 34, { c: BLUE, w: 1.8 }) +
  arrowTo(160, 66, 296, 66, { w: 2.4 }) + ion(390, 58, 9, 10, `플루오린화 이온 ${sup('F', '−')}`) + L(228, 88, '(−)전하를 띤다', { size: 12, fill: C.soft }));

FIG.l4Move = () => {
  const water = `<path d="M24 62H276V136Q276 148 264 148H36Q24 148 24 136Z" fill="#d9eefa" stroke="#6fa9c9" stroke-width="1.6"/>`;
  const el = (x, c) => rect(x - 7, 26, 14, 106, '#6b7280', { s: C.ink, rx: 2 }) + line(x, 26, x, 12, { c, w: 3 });
  const na = (x, y) => circle(x, y, 13, '#efe6fc', '#6d46b0', 1.4) + L(x, y + 4.5, sup('Na', '+'), { size: 12 });
  const cl = (x, y) => circle(x, y, 15, '#e2f5df', '#2e7d32', 1.4) + L(x, y + 4.5, sup('Cl', '−'), { size: 12 });
  return svg(300, 170, water + el(52, '#23282e') + el(248, RED) + line(52, 12, 248, 12, { c: C.soft }) + rect(122, 3, 56, 19, '#fff', { s: C.ink, rx: 4 }) + L(150, 17, '전원', { size: 12 }) +
    na(134, 82) + arrowTo(118, 82, 76, 82, { c: '#6d46b0' }) + na(186, 130) + arrowTo(170, 130, 116, 130, { c: '#6d46b0' }) +
    cl(166, 82) + arrowTo(184, 82, 232, 82, { c: '#2e7d32' }) + cl(96, 108) + arrowTo(114, 108, 168, 108, { c: '#2e7d32' }) +
    L(52, 165, '(−)극', { size: 13 }) + L(248, 165, '(+)극', { size: 13 }));
};

FIG.l4Three = () => svg(480, 120, atom(80, 50, { q: '+8', e: 8, r0: 22, dr: 14, rn: 13, size: 13 }) + L(80, 114, '원자 O') +
  mol(240, 50, 'O2', 1.5) + L(240, 114, `분자 ${sub('O', '2')}`) +
  atom(400, 50, { q: '+8', e: 10, r0: 22, dr: 14, rn: 13, size: 13 }) + L(400, 114, `이온 ${sup('O', '2−')}`));

FIG.l4Precip = () => {
  const s = img('precip', 40, 0, 220, 100), a = s.at('ppt0'), b = s.at('ppt1');
  return svg(300, 120, s.g + chip(a[0] - 40, 108, '염화 은', { size: 16 }) + chip(b[0] + 40, 108, '아이오딘화 납', { size: 16 }));
};

const ionShot = (name, w, h, extra = () => '') => {
  const s = img(name, 0, 4, w, h - 8), m = s.at('minus'), p = s.at('plus');
  return svg(w, h, s.g + chip(m[0], m[1] + 34, '(−)극', { size: 12 }) + chip(p[0], p[1] + 34, '(+)극', { size: 12 }) + extra(s));
};
FIG.i4Setup = () => ionShot('ionMove0', 300, 170, s => { const b = s.at('blue'), v = s.at('purple'); return lead(b[0] - 3, b[1], b[0] - 44, b[1] - 8) + L(b[0] - 62, b[1] - 5, '파란 점', { size: 11.5 }) + lead(v[0] + 3, v[1], v[0] + 44, v[1] + 10) + L(v[0] + 64, v[1] + 16, '보라 점', { size: 11.5 }); });
FIG.i4After = () => ionShot('ionMove1', 300, 138, s => { const b = s.at('blue'), v = s.at('purple'); return arrowTo(b[0] + 6, b[1] - 9, b[0] - 30, b[1] - 9, { c: BLUE, head: 7 }) + arrowTo(v[0] - 6, v[1] + 10, v[0] + 30, v[1] + 10, { c: '#9a2fa8', head: 7 }); });

// 고등: 전자 껍질
FIG.stepShell = () => svg(480, 140, [[3, 'Li (2, 1)', 85], [11, 'Na (2, 8, 1)', 225], [19, 'K (2, 8, 8, 1)', 390]].map(([z, t, x]) => atom(x, 62, { q: `+${z}`, e: z, shells: z === 3 ? [2, 1] : z === 11 ? [2, 8, 1] : [2, 8, 8, 1], r0: 19, dr: 12, rn: 12, er: 3.6, size: 11.5 }) + L(x, 136, t, { size: 13 })).join(''));
FIG.steamCards = () => svg(380, 170, img('steamCards', 0, 0, 380, 170).g);

// 개념 지도
FIG.map = (o = {}) => {
  const fill = (k, word) => o.blank ? (o.answer ? `<tspan fill="${C.nd}">${k} ${word}</tspan>` : k + ' (　　)') : word;
  const node = (x, y, title, s) => rect(x, y, 150, 48, '#fff', { s: G, sw: 1.6, rx: 9 }) + L(x + 75, y + 20, title, { size: 14 }) + L(x + 75, y + 39, s, { size: 12.5, w: 600 });
  const link = (x, y) => line(240, 93, x, y, { c: '#8fae9d', w: 2 });
  return svg(480, 185, link(84, 30) + link(240, 30) + link(396, 30) + link(124, 156) + link(356, 156) +
    rect(172, 74, 136, 38, G, { rx: 19 }) + L(240, 98, '물질의 구성', { size: 15, fill: '#fff' }) +
    node(8, 6, '원소·화합물', '한 가지 · 두 가지 이상') + node(165, 6, '원자', `원자핵 · ${fill('㉠', '전자')}`) + node(322, 6, '주기율표', `주기 · ${fill('㉡', '족')}`) +
    node(49, 132, '분자와 화학식', '원소 기호 · 개수') + node(281, 132, '이온', `양이온 · ${fill('㉢', '음이온')}`));
};

export { FIG as FIGC };
