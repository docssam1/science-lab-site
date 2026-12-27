// m21-u04 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg } from '../../textbook/figures.js';

// ── 그림 도구(선 굵기·색은 단원 그림과 같게, 흑백에서도 선 모양·무늬·글자로 구별)
const INK = C.ink, SOFT = C.soft, GRID = '#ddd3bd', RED = '#b4322a', BLU = '#1f55a0', PUR = '#6a3d8f';
const r1 = v => +(+v).toFixed(1);
const L = (x, y, s, { size = 11.5, w = 700, fill = INK, anchor = 'middle' } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const LS = (x, y, s, o = {}) => L(x, y, s, { anchor: 'start', ...o });
const LE = (x, y, s, o = {}) => L(x, y, s, { anchor: 'end', ...o });
const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (pts, { c = INK, w = 2.2, dash = '' } = {}) =>
  `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = `stroke="${INK}" stroke-width="1.3"`) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const circ = (x, y, r, fill = 'none', o = `stroke="${INK}" stroke-width="1.3"`) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" ${o}/>`;
const dot = (x, y, r = 2.8, c = INK) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/>`;
const tri = (x, y, ux, uy, c = INK, len = 7, half = 3.6) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
const arr = (x1, y1, x2, y2, { c = INK, w = 1.6, dash = '' } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(x1, y1, x2 - ux * 5, y2 - uy * 5, { c, w, dash }) + tri(x2, y2, ux, uy, c);
};
// 그래프 틀
const graph = ({ x0, y0, x1, y1, xa = 0, xb, ya = 0, yb, xt = [], yt = [], xname = '', yname = '', W = 300 }) => {
  const X = v => x0 + (v - xa) / (xb - xa) * (x1 - x0), Y = v => y1 - (v - ya) / (yb - ya) * (y1 - y0);
  const num = v => String(v).replace('-', '−');
  let g = '';
  for (const v of xt) g += line(X(v), y1, X(v), y0, { c: GRID, w: 0.8 }) + L(X(v), y1 + 14, num(v), { size: 11, w: 600 });
  for (const v of yt) g += line(x0, Y(v), x1, Y(v), { c: GRID, w: 0.8 }) + LE(x0 - 5, Y(v) + 4, num(v), { size: 11, w: 600 });
  g += arr(x0, y1, x1 + 10, y1, { w: 1.3 }) + arr(x0, y1, x0, y0 - 9, { w: 1.3 });
  if (xname) g += LE(W - 2, y1 + 29, xname, { size: 11 });
  if (yname) g += LS(2, y0 - 14, yname, { size: 11 });
  return { g, X, Y, pts: a => a.map(([u, v]) => [X(u), Y(v)]) };
};
// 순서도 칸
const box = (cx, cy, w, h, lines, { fill = '#fff', rx = 4, size = 11 } = {}) =>
  rect(cx - w / 2, cy - h / 2, w, h, fill, `rx="${rx}" stroke="${INK}" stroke-width="1.3"`)
  + lines.map((t, i) => L(cx, cy + 4 + (i - (lines.length - 1) / 2) * 13, t, { size })).join('');

const T = (head, ...rows) => ({ head, rows });
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';

// 2. 주기율표의 일부
const mk2 = () => {
  const cols = ['1', '2', '13', '14', '15', '16', '17', '18'], W = 32, x0 = 40, y0 = 22, H = 24;
  let o = LS(2, 14, '주기＼족', { size: 11 });
  cols.forEach((c, i) => { o += L(x0 + i * W + W / 2, 16, c, { size: 11 }); });
  for (let r = 0; r < 3; r++) {
    o += L(22, y0 + r * H + 16, String(r + 1), { size: 11 });
    for (let i = 0; i < 8; i++) if (r > 0 || i === 0 || i === 7) o += rect(x0 + i * W, y0 + r * H, W, H, '#fff');
  }
  for (const [r, i, k] of [[1, 0, 'A'], [2, 0, 'B'], [1, 5, 'C'], [1, 7, 'D'], [2, 1, 'E']]) o += rect(x0 + i * W, y0 + r * H, W, H, '#f0e8d4') + L(x0 + i * W + W / 2, y0 + r * H + 17, k, { size: 13 });
  return svg(300, 98, o);
};

// 3. 이온의 이동
const mk3 = () => {
  let o = rect(36, 34, 228, 56, '#fff') + LS(42, 28, '질산 칼륨 수용액을 적신 거름종이', { size: 11 });
  o += rect(22, 30, 18, 64, '#d9d4c8') + rect(260, 30, 18, 64, '#d9d4c8') + L(31, 108, '㉠', { size: 13 }) + L(269, 108, '㉡', { size: 13 });
  o += path([[31, 30], [31, 10], [128, 10]], { w: 1.4 }) + path([[269, 30], [269, 10], [172, 10]], { w: 1.4 }) + rect(128, 1, 44, 18, '#fff', `rx="3" stroke="${INK}" stroke-width="1.3"`) + L(150, 14, '전원', { size: 11 });
  o += circ(150, 62, 9, 'none', `stroke="${INK}" stroke-width="1.1" stroke-dasharray="3 3"`) + L(150, 82, '처음 떨어뜨린 곳', { size: 11 });
  o += `<ellipse cx="90" cy="62" rx="18" ry="11" fill="#cfe3f2" stroke="${INK}" stroke-width="1.3"/>` + L(90, 50, '파란색', { size: 11 }) + arr(138, 62, 112, 62);
  o += `<ellipse cx="210" cy="62" rx="18" ry="11" fill="#b9a0c9" stroke="${INK}" stroke-width="1.3"/>`;
  for (let i = -2; i <= 2; i++) o += line(204 + i * 6, 70, 212 + i * 6, 54, { w: 0.9 });
  o += L(210, 50, '보라색', { size: 11 }) + arr(162, 62, 188, 62);
  return svg(300, 114, o);
};

// 5. 물의 전기 분해
const mk5 = () => {
  let o = path([[40, 58], [40, 138], [260, 138], [260, 58]], { w: 2 });
  o += rect(41, 66, 218, 71, '#e4eef3', '') + line(40, 66, 260, 66, { w: 1 });
  const tube = (x, gas, name, pole) => {
    let s = `<path d="M${x - 20} 126V24Q${x - 20} 10 ${x} 10Q${x + 20} 10 ${x + 20} 24V126" fill="#e4eef3" stroke="${INK}" stroke-width="1.6"/>`;
    s += `<path d="M${x - 19} ${10 + gas}V24Q${x - 19} 11 ${x} 11Q${x + 19} 11 ${x + 19} 24V${10 + gas}Z" fill="#fff"/>` + line(x - 20, 10 + gas, x + 20, 10 + gas, { w: 1.3 });
    s += rect(x - 3, 108, 6, 24, INK, '') + L(x, 22 + gas / 2, name, { size: 13 }) + L(x, 164, pole, { size: 12 });
    return s;
  };
  o += tube(86, 72, 'A', '(−)극') + tube(214, 36, 'B', '(+)극');
  o += path([[86, 132], [86, 150], [58, 150]], { w: 1.2 }) + path([[214, 132], [214, 150], [242, 150]], { w: 1.2 });
  o += L(150, 100, '수산화 나트륨을', { size: 11 }) + L(150, 114, '조금 녹인 물', { size: 11 });
  return svg(300, 170, o);
};

// 6. 입자의 양성자 수와 전자 수
const mk6 = () => {
  const G = graph({ x0: 34, y0: 32, x1: 230, y1: 160, xa: 6, xb: 13, ya: 7, yb: 12, xt: [7, 8, 9, 10, 11, 12], yt: [8, 9, 10, 11], xname: '', yname: '전자 수' });
  let o = G.g + LE(262, 174, '양성자 수', { size: 11 }) + line(G.X(7), G.Y(7), G.X(11.6), G.Y(11.6), { c: SOFT, w: 1.1, dash: '5 4' }) + LS(G.X(11.6) + 3, G.Y(11.6), '두 수가 같은 선', { size: 11 });
  for (const [x, y, k] of [[8, 10, 'A'], [9, 9, 'B'], [10, 10, 'C'], [11, 10, 'D'], [12, 10, 'E']]) o += dot(G.X(x), G.Y(y), 4.5) + L(G.X(x) + (k === 'C' ? 6 : 0), G.Y(y) + (k === 'C' ? 17 : -9), k, { size: 13 });
  return svg(300, 182, o);
};

export const FIG = { mk2, mk3, mk5, mk6 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T04', 'table', 3, 'core'], q: '표는 입자 (가)~(다)를 이루는 입자의 수이다. ' + Q,
      table: T(['입자', '양성자 수', '중성자 수', '전자 수'], ['(가)', '8', '8', '10'], ['(나)', '10', '10', '10'], ['(다)', '11', '12', '10']),
      bogi: ['(가)는 음이온이다.', '(다)는 원자가 양성자 1개를 잃어 생긴 것이다.', '(나)는 전기적으로 중성이다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: '(가)는 전자가 양성자보다 2개 많은 음이온이고, (나)는 양성자 수와 전자 수가 같아 중성이다.',
      wrong: ['ㄴ. (다)는 원자가 전자 1개를 잃어 생긴 양이온이다. 양성자 수는 변하지 않는다.'], wide: true },
    { ix: ['T07', 'figure', 3, 'core'], q: '그림은 주기율표의 1~3주기를 나타낸 것이다. (단, A~E는 임의의 원소 기호이다.) ' + Q, fig: 'mk2',
      bogi: ['C와 E는 모두 비금속 원소이다.', 'A와 B는 화학적 성질이 비슷하다.', 'D의 원자 번호는 10이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3,
      why: 'A와 B는 같은 1족 원소이다. D는 2주기 18족이므로 원자 번호가 10이다.',
      wrong: ['ㄱ. C는 비금속이지만 E는 2족의 금속 원소이다.'], wide: true },
    { ix: ['T13', 'figure', 4, 'core'], q: '그림은 거름종이 가운데에 황산 구리 수용액과 과망가니즈산 칼륨 수용액을 섞어 떨어뜨리고 전류를 흘린 결과이다. 파란색은 구리 이온, 보라색은 과망가니즈산 이온의 색이다. ' + Q, fig: 'mk3',
      bogi: ['㉠은 (−)극이다.', '과망가니즈산 이온은 (−)전하를 띤다.', '색이 없는 칼륨 이온과 황산 이온은 움직이지 않는다.'],
      choices: ['ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: '양이온인 구리 이온이 ㉠ 쪽으로 갔으므로 ㉠은 (−)극이다. 보라색은 (+)극인 ㉡ 쪽으로 갔으므로 음이온이다.',
      wrong: ['ㄷ. 색이 없어 보이지 않을 뿐, 칼륨 이온은 (−)극 쪽으로, 황산 이온은 (+)극 쪽으로 움직인다.'], wide: true },
    { ix: ['T03', 'table', 3, 'core'], q: '표는 물질 (가)~(다)의 분자를 화학식과 개수로 나타낸 것이다. ' + Q,
      table: T(['물질', '(가)', '(나)', '(다)'], ['분자의 표시', '3H_{2}O', '2CO_{2}', '2NH_{3}']),
      bogi: ['원자의 총수는 (가)가 (나)보다 많다.', '수소 원자의 수는 (가)와 (다)가 같다.', '분자의 수는 (가)가 가장 많다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4,
      why: '원자의 총수는 (가) 9개, (나) 6개이다. 수소 원자는 (가)와 (다) 모두 6개이고, 분자 수는 (가)가 3개로 가장 많다.',
      wrong: [], wide: true },
    { ix: ['T01', 'figure', 4, 'core'], q: '그림은 물에 전류를 흘려 두 극에서 기체 A, B를 모은 것이다. A에 성냥불을 가까이 했더니 ‘퍽’ 소리를 내며 탔고, B에 꺼져 가는 불씨를 넣었더니 다시 타올랐다. ' + Q, fig: 'mk5',
      bogi: ['물은 더 이상 분해되지 않는 원소이다.', 'A는 수소이다.', 'B는 한 가지 원소로 이루어진 물질이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 4,
      why: '물이 수소(A)와 산소(B)로 나누어졌다. 산소는 산소 한 가지 원소로 이루어진 물질이다.',
      wrong: ['ㄱ. 물은 수소와 산소로 분해되므로 원소가 아니라 화합물이다.'], wide: true },
    { ix: ['T11', 'graph', 5, 'core'], q: '그림은 원자 또는 이온 A~E의 양성자 수와 전자 수를 나타낸 것이다. (단, A~E는 임의의 기호이다.) ' + Q, fig: 'mk6',
      bogi: ['A는 음이온이다.', 'B가 전자 1개를 얻으면 C와 같은 원소가 된다.', 'E가 띠는 전하의 크기는 D의 2배이다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: 'A는 전자가 양성자보다 2개 많은 −2의 음이온이다. D는 +1, E는 +2의 양이온이다.',
      wrong: ['ㄴ. 원소의 종류는 양성자 수로 정해진다. B는 전자를 얻어도 양성자가 9개인 원소 그대로이다.'], wide: true },
  ],
};
