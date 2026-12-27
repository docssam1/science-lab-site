// m32-u01 수능형 문제(자극과 반응). 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg } from '../../textbook/figures.js';

// ── 그림 도구(선 굵기·색은 단원 그림과 같게)
const INK = C.ink, SOFT = C.soft, GRID = '#ddd3bd', FILL = '#d9d4c8';
const r1 = v => +(+v).toFixed(1);
const L = (x, y, s, { size = 11.5, w = 700, fill = INK, anchor = 'middle' } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const LS = (x, y, s, o = {}) => L(x, y, s, { anchor: 'start', ...o });
const LE = (x, y, s, o = {}) => L(x, y, s, { anchor: 'end', ...o });
const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (pts, { c = INK, w = 2, dash = '', fill = 'none' } = {}) =>
  `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const shape = (d, fill = 'none', w = 1.6, c = INK) => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const box = (x, y, w, h, fill = 'none', sw = 1.4, rx = 0) => rect(x, y, w, h, fill, `stroke="${INK}" stroke-width="${sw}" rx="${rx}"`);
const circ = (x, y, r, fill = 'none', o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" ${o}/>`;
const ring = (x, y, r, fill = 'none', sw = 1.4) => circ(x, y, r, fill, `stroke="${INK}" stroke-width="${sw}"`);
const dot = (x, y, r = 2.8) => circ(x, y, r, INK);
const tri = (x, y, ux, uy, len = 7, half = 3.6) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${INK}"/>`;
const arr = (x1, y1, x2, y2, { w = 1.6, both = false, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(both ? x1 + ux * 5 : x1, both ? y1 + uy * 5 : y1, x2 - ux * 5, y2 - uy * 5, { w, dash }) + tri(x2, y2, ux, uy) + (both ? tri(x1, y1, -ux, -uy) : '');
};
// 그래프 틀
const graph = ({ x0, y0, x1, y1, xa, xb, ya, yb, xt = [], yt = [], xname = '', yname = '', nx = 2 }) => {
  const X = v => x0 + (v - xa) / (xb - xa) * (x1 - x0), Y = v => y1 - (v - ya) / (yb - ya) * (y1 - y0);
  let g = '';
  for (const [v, t] of xt) g += line(X(v), y1, X(v), y0, { c: GRID, w: 0.8 }) + line(X(v), y1, X(v), y1 + 3, { w: 1 }) + (t !== '' ? L(X(v), y1 + 15, t, { size: 11, w: 600 }) : '');
  for (const [v, t] of yt) g += line(x0, Y(v), x1, Y(v), { c: GRID, w: 0.8 }) + line(x0 - 3, Y(v), x0, Y(v), { w: 1 }) + (t !== '' ? LE(x0 - 6, Y(v) + 4, t, { size: 11, w: 600 }) : '');
  g += line(x0, y1, x1 + 6, y1, { w: 1.3 }) + line(x0, y1, x0, y0 - 6, { w: 1.3 });
  if (xname) g += LE(x1 + 8, y1 + 29, xname, { size: 11 });
  if (yname) g += LS(nx, y0 - 12, yname, { size: 11 });
  return { g, X, Y };
};
const nums = (list, f = v => String(v).replace('-', '−')) => list.map(v => [v, f(v)]);

const T = (head, ...rows) => ({ head, rows });
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const SET_A = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_B = ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_C = ['ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ'];

// 1. 동공의 지름과 수정체의 두께
const mk1 = () => {
  const panel = (x0, yname, mark, y1v, y2v) => {
    const G = graph({ x0, y0: 30, x1: x0 + 112, y1: 112, xa: 0, xb: 10, ya: 0, yb: 10, nx: x0 - 18 });
    return G.g + LS(x0 - 8, 16, yname, { size: 11 }) + path([[0, y1v], [4, y1v], [5.2, y2v], [10, y2v]].map(([x, y]) => [G.X(x), G.Y(y)]), { w: 2.4 })
      + line(G.X(4), 112, G.X(4), 34, { w: 0.9, dash: '3 2' }) + L(G.X(4), 126, mark, { size: 11.5 }) + LE(x0 + 118, 138, '시간', { size: 11 });
  };
  return svg(300, 142, panel(24, '(가) 동공의 지름', 't_1', 7.5, 3).replace('t_1', 't<tspan font-size="75%" dy="3">1</tspan>') + panel(174, '(나) 수정체의 두께', 't_2', 3, 7.5).replace('t_2', 't<tspan font-size="75%" dy="3">2</tspan>'));
};

// 2. 귀의 구조
const mk2 = () => {
  let o = '';
  // 귓바퀴와 외이도
  o += shape('M44 30C16 18 4 52 12 78C20 108 38 132 52 122C62 114 46 106 52 96L60 90', 'none', 2);
  o += shape('M60 68H122M60 90H122', 'none', 2);
  // 고막, 귓속뼈
  o += shape('M122 64Q130 79 122 94', 'none', 3.2);
  o += shape('M128 79L142 66L150 76L158 74', 'none', 4.4) + circ(142, 66, 4.4, INK) + circ(150, 77, 3.6, INK);
  // 반고리관
  o += shape('M178 62C160 36 176 14 188 26C196 36 190 52 188 62', 'none', 4.2) + shape('M188 62C186 30 214 22 214 40C214 52 204 60 196 66', 'none', 4.2) + shape('M196 66C206 40 236 48 226 62C220 70 210 70 200 72', 'none', 4.2);
  // 전정 기관
  o += `<ellipse cx="182" cy="76" rx="22" ry="14" fill="${FILL}" stroke="${INK}" stroke-width="1.8"/>`;
  // 달팽이관
  let d = 'M' + [0].map(() => '200 82').join('');
  for (let i = 0; i <= 60; i++) { const t = i / 60, a = -2.6 + t * Math.PI * 4.4, r = 23 - 18 * t; d += `L${r1(220 + Math.cos(a) * r)} ${r1(94 + Math.sin(a) * r)}`; }
  o += shape(d, 'none', 3.6);
  // 귀인두관
  o += shape('M134 94Q150 118 196 146M146 92Q162 112 204 136', 'none', 1.8);
  o += L(48, 148, '바깥', { size: 11 });
  const lab = (t, x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 0.9 }) + dot(x1, y1, 2.2) + L(x2, y2 + (y2 < y1 ? -4 : 12), t, { size: 13, w: 800 });
  o += lab('A', 126, 90, 100, 120) + lab('B', 208, 33, 244, 20) + lab('C', 170, 72, 134, 28) + lab('D', 236, 104, 268, 108) + lab('E', 180, 128, 156, 142);
  return svg(300, 162, o);
};

// 3. 반응 경로
const mk3 = () => {
  let o = '';
  // 척수 단면
  o += `<ellipse cx="190" cy="100" rx="52" ry="40" fill="#fbf8f0" stroke="${INK}" stroke-width="2"/>`;
  o += shape('M168 76Q190 92 212 76Q220 80 204 100Q220 120 212 124Q190 108 168 124Q160 120 176 100Q160 80 168 76Z', FILL, 1.2);
  o += L(190, 154, '척수', { size: 11.5 });
  // 뇌
  o += box(148, 4, 84, 26, FILL, 1.6, 12) + L(190, 22, '대뇌', { size: 12, w: 800 });
  o += arr(190, 62, 190, 32, { w: 2 }) + dot(190, 92, 3);
  o += line(190, 92, 190, 62, { w: 2 });
  // 피부(손)와 근육
  o += box(8, 48, 62, 26, '#fff', 1.6, 5) + L(39, 66, '손의 피부', { size: 11.5 });
  o += `<ellipse cx="40" cy="140" rx="32" ry="12" fill="${FILL}" stroke="${INK}" stroke-width="1.6"/>` + L(40, 164, '팔의 근육', { size: 11.5 });
  o += path([[70, 61], [120, 66], [174, 84]], { w: 2.2 }) + tri(176, 85, 0.94, 0.33) + dot(190, 92, 3) + line(176, 85, 190, 92, { w: 2 });
  o += path([[190, 108], [176, 116], [120, 140], [74, 140]], { w: 2.2 }) + tri(73, 140, -1, 0) + line(190, 92, 190, 108, { w: 2 });
  const lab = (t, x, y) => circ(x, y, 9, '#fff', `stroke="${INK}" stroke-width="1.2"`) + L(x, y + 4.5, t, { size: 12.5, w: 800 });
  o += lab('㉠', 110, 65) + lab('㉡', 120, 140) + lab('㉢', 190, 47);
  return svg(300, 170, o);
};

// 4. 혈당량과 인슐린
const mk4 = () => {
  const panel = (top, yname, yb, yt, a, b) => {
    const G = graph({ x0: 40, y0: top, x1: 232, y1: top + 74, xa: 0, xb: 120, ya: 0, yb, xt: nums([0, 30, 60, 90, 120]), yt: nums(yt) });
    return G.g + LS(2, top - 10, yname, { size: 11 }) + path(a.map((v, i) => [G.X(i * 30), G.Y(v)]), { w: 2.4 }) + path(b.map((v, i) => [G.X(i * 30), G.Y(v)]), { w: 2.4, dash: '7 4' })
      + LS(244, G.Y(a[4]) + 4, '갑', { size: 12, w: 800 }) + LS(244, G.Y(b[4]) + 4, '을', { size: 12, w: 800 });
  };
  let o = panel(22, '혈당량(mg/100 mL)', 250, [0, 100, 200], [90, 150, 125, 100, 90], [130, 220, 240, 215, 190]) + panel(140, '혈중 인슐린 농도(상댓값)', 90, [0, 40, 80], [8, 60, 45, 22, 10], [20, 70, 80, 70, 55]);
  o += LE(298, 229, '시간(분)', { size: 11 });
  return svg(300, 240, o);
};

export const FIG = { mk1, mk2, mk3, mk4 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T02', 'graph', 3, 'core'],
      q: `그림 (가)는 어느 사람의 동공의 지름을, (나)는 수정체의 두께를 시간에 따라 나타낸 것이다. t_{1} 때에는 주위의 밝기만, t_{2} 때에는 보는 물체까지의 거리만 달라졌다. ${Q}`,
      fig: 'mk1',
      bogi: ['t_{1} 때 주위가 밝아졌다.', 't_{2} 때 보는 물체가 가까워졌다.', 't_{2} 때 섬모체는 이완하였다.'],
      choices: SET_A, a: 2, wide: true,
      why: '동공이 작아졌으므로 밝아진 것이고, 수정체가 두꺼워졌으므로 가까운 곳을 보는 것이다.',
      wrong: ['ㄷ. 수정체가 두꺼워질 때에는 섬모체가 수축한다.'] },

    { ix: ['T03', 'figure', 3, 'core'],
      q: `그림은 사람의 귀의 구조를 나타낸 것이다. A~E는 고막, 반고리관, 전정 기관, 달팽이관, 귀인두관 가운데 하나이다. ${Q}`,
      fig: 'mk2',
      bogi: ['눈을 감고 회전 의자를 돌리다 멈추어도 계속 도는 것처럼 느끼는 것은 C의 작용이다.', '소리 자극을 받아들이는 청각 세포는 D에 있다.', '높은 산에 올라가 귀가 먹먹할 때 침을 삼키면 E를 통해 고막 안팎의 압력이 같아진다.'],
      choices: SET_A, a: 3, wide: true,
      why: 'A는 고막, B는 반고리관, C는 전정 기관, D는 달팽이관, E는 귀인두관이다.',
      wrong: ['ㄱ. 회전 감각은 반고리관(B)이 받아들인다. 전정 기관(C)은 몸의 기울어짐을 느낀다.'] },

    { ix: ['T04', 'table', 3, 'core'],
      q: `다음은 피부의 감각점 분포를 알아보는 탐구이다. 눈을 가린 사람의 피부에 이쑤시개 두 개를 동시에 대고 간격을 바꾸어 가며, 두 점으로 느끼는 가장 짧은 간격을 재었더니 표와 같았다. 이보다 간격이 짧으면 한 점으로 느꼈다. ${Q}`,
      table: T(['부위', '손가락 끝', '손바닥', '손등', '팔 안쪽'], ['간격(mm)', '2', '10', '25', '35']),
      bogi: ['손가락 끝은 팔 안쪽보다 감각점이 촘촘하게 분포한다.', '간격이 5 mm인 두 이쑤시개를 팔 안쪽에 대면 한 점으로 느낀다.', '네 부위 가운데 감각점이 가장 드물게 분포하는 곳은 팔 안쪽이다.'],
      choices: SET_A, a: 4, wide: true,
      why: '두 점으로 느끼는 가장 짧은 간격이 짧을수록 감각점이 촘촘하다. 팔 안쪽은 35 mm보다 짧은 간격을 한 점으로 느낀다.',
      wrong: [] },

    { ix: ['T09', 'table', 4, 'core'],
      q: `다음은 떨어지는 자를 잡아 반응 시간을 재는 탐구이고, 표는 그 결과이다. 낙하 거리 5, 11, 20, 31, 44 cm는 각각 낙하 시간 0.10, 0.15, 0.20, 0.25, 0.30초에 해당한다. ${Q}`,
      table: T(['조건', '1회(cm)', '2회(cm)', '3회(cm)'], ['보고 잡기', '22', '20', '18'], ['소리 듣고 잡기', '10', '12', '11']),
      bogi: ['소리를 듣고 잡을 때가 눈으로 보고 잡을 때보다 반응이 빠르다.', '눈으로 보고 잡을 때의 평균 반응 시간은 약 0.25초이다.', '자를 보고 잡는 반응의 명령은 척수에서 내려진다.'],
      choices: SET_A, a: 0, wide: true,
      why: '평균 낙하 거리는 보고 잡을 때 20 cm(0.20초), 듣고 잡을 때 11 cm(0.15초)이다. 낙하 거리가 짧을수록 반응이 빠르다.',
      wrong: ['ㄴ. 평균 20 cm이므로 약 0.20초이다.', 'ㄷ. 보고 판단하여 잡는 의식적 반응은 대뇌에서 명령을 내린다.'] },

    { ix: ['T08', 'figure', 4, 'core'],
      q: `그림은 손의 피부에서 받은 뜨거운 자극이 전달되는 경로를 나타낸 것이다. ㉠~㉢ 가운데 한 곳만 끊어진 사람이 뜨거운 물체에 손을 대었다고 하자. ${Q}`,
      fig: 'mk3',
      bogi: ['㉠이 끊어지면 뜨거움을 느끼지 못하고 손도 움츠리지 못한다.', '㉢이 끊어지면 손은 움츠리지만 뜨거움은 느끼지 못한다.', '㉡이 끊어지면 뜨거움을 느끼지 못한다.'],
      choices: SET_C, a: 2, wide: true,
      why: '㉠은 감각 신경, ㉡은 운동 신경, ㉢은 척수에서 대뇌로 올라가는 길이다. 손을 움츠리는 것은 척수가 중추인 무조건 반사이고, 뜨거움은 대뇌에서 느낀다.',
      wrong: ['ㄷ. ㉡이 끊어지면 손은 움츠리지 못하지만 감각 신경과 대뇌로 가는 길은 이어져 있어 뜨거움을 느낀다.'] },

    { ix: ['T11', 'graph', 5, 'core'],
      q: `그림은 정상인 갑과 당뇨병 환자 을이 같은 양의 포도당을 먹은 뒤의 혈당량과 혈중 인슐린 농도를 나타낸 것이다. ${Q}`,
      fig: 'mk4',
      bogi: ['30분부터 90분까지 갑의 간에서는 글리코젠이 포도당으로 분해되어 혈당량이 낮아진다.', '60분일 때 을은 갑보다 혈중 인슐린 농도가 높은데도 혈당량이 높다.', '을의 혈당량이 높은 까닭은 이자에서 인슐린이 분비되지 않기 때문이다.'],
      choices: SET_B, a: 1, wide: true,
      why: '60분일 때 을의 인슐린 농도(80)는 갑(45)보다 높지만 혈당량은 240으로 갑(125)보다 훨씬 높다. 인슐린이 분비되어도 잘 작용하지 않는다.',
      wrong: ['ㄱ. 인슐린은 간에서 포도당을 글리코젠으로 합성하여 혈당량을 낮춘다.', 'ㄷ. 을의 혈중 인슐린 농도는 갑보다 높으므로 분비되지 않는 것이 아니다.'] },
  ],
};
