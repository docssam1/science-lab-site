// h1-u02 모평형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg } from '../../textbook/figures.js';

// ── 그림 도구(선 굵기·색은 단원 그림과 같게)
const INK = C.ink, SOFT = C.soft, GRID = '#ddd3bd';
const r1 = v => +(+v).toFixed(1);
const L = (x, y, s, { size = 11.5, w = 700, fill = INK, anchor = 'middle' } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const LS = (x, y, s, o = {}) => L(x, y, s, { anchor: 'start', ...o });
const LE = (x, y, s, o = {}) => L(x, y, s, { anchor: 'end', ...o });
const line = (x1, y1, x2, y2, { c = INK, w = 1.2, dash = '' } = {}) =>
  `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (pts, { c = INK, w = 2, dash = '' } = {}) =>
  `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
const circ = (x, y, r, fill = 'none', o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" ${o}/>`;
const dot = (x, y, r = 3) => circ(x, y, r, INK);
const P10 = e => `10<tspan dy="-4.5" font-size="74%">${String(e).replace('-', '−')}</tspan><tspan dy="4.5">&#8203;</tspan>`;
const graph = ({ x0, y0, x1, y1, xa, xb, ya, yb, xt = [], yt = [], xname = '', yname = '' }) => {
  const X = v => x0 + (v - xa) / (xb - xa) * (x1 - x0), Y = v => y1 - (v - ya) / (yb - ya) * (y1 - y0);
  let g = '';
  for (const [v, t] of xt) g += line(X(v), y1, X(v), y0, { c: GRID, w: 0.8 }) + line(X(v), y1, X(v), y1 + 3, { w: 1 }) + (t !== '' ? L(X(v), y1 + 15, t, { size: 11, w: 600 }) : '');
  for (const [v, t] of yt) g += line(x0, Y(v), x1, Y(v), { c: GRID, w: 0.8 }) + line(x0 - 3, Y(v), x0, Y(v), { w: 1 }) + (t !== '' ? LE(x0 - 6, Y(v) + 4, t, { size: 11, w: 600 }) : '');
  g += line(x0, y1, x1 + 6, y1, { w: 1.3 }) + line(x0, y1, x0, y0 - 6, { w: 1.3 });
  if (xname) g += LE(x1 + 6, y1 + 30, xname, { size: 11 });
  if (yname) g += LS(2, y0 - 12, yname, { size: 11 });
  return { g, X, Y };
};

// 1. 별빛의 흡수선과 원소의 방출선
const mk1 = () => {
  const x0 = 36, W = 252, X = nm => x0 + (nm - 400) / 300 * W;
  const H = [410, 434, 486, 656];
  const bar = (y, name, lines, emit) => {
    let o = rect(x0, y, W, 20, emit ? '#2a241c' : '#efeadd', `stroke="${INK}" stroke-width="1.1"`);
    for (const nm of lines) o += line(X(nm), y + 1, X(nm), y + 19, { c: emit ? '#fff' : '#111', w: 2 });
    return o + LE(x0 - 7, y + 14, name, { size: 12, w: 800 });
  };
  let o = bar(6, '(가)', H, false) + bar(32, '(나)', [...H, 589], false);
  o += line(2, 62, 296, 62, { c: SOFT, w: 0.9, dash: '4 3' });
  o += bar(72, 'X', H, true) + bar(98, 'Y', [589], true) + bar(124, 'Z', [447, 502, 588, 668], true);
  o += line(x0, 152, x0 + W, 152, { w: 1.1 });
  for (let nm = 400; nm <= 700; nm += 50) o += line(X(nm), 152, X(nm), 156, { w: 1 }) + L(X(nm), 168, String(nm), { size: 11, w: 600 });
  o += LE(x0 + W + 8, 183, '파장(nm)', { size: 11 });
  return svg(300, 188, o);
};

// 2. 우주의 나이와 온도(T ≈ 10¹⁰ K ÷ √t)
const mk2 = () => {
  const G = graph({ x0: 44, y0: 30, x1: 286, y1: 186, xa: -6, xb: 14, ya: 3, yb: 13, xt: [-6, -2, 2, 6, 10, 14].map(e => [e, P10(e)]), yt: [3, 5, 7, 9, 11, 13].map(e => [e, P10(e)]), xname: '빅뱅 뒤 지난 시간(초)', yname: '우주의 온도(K)' });
  let o = G.g + path([[G.X(-6), G.Y(13)], [G.X(14), G.Y(3)]], { w: 2.2 });
  const pt = (lt, name, note, dx, dy, anchor) => {
    const x = G.X(lt), y = G.Y(10 - lt / 2);
    return dot(x, y, 3.6) + L(x + dx, y + dy, `${name} ${note}`, { size: 11.5, anchor });
  };
  o += pt(-6, '㉠', `${P10(-6)}초`, 17, 5, 'start');
  o += pt(Math.log10(180), '㉡', '약 3분', 7, -6, 'start');
  o += pt(Math.log10(1.2e13), '㉢', '약 38만 년', -14, 3, 'end');
  return svg(300, 222, o);
};

// 3. 다이오드와 전구 회로
const mk3 = () => {
  const top = 24, bot = 156, xb = 46, x1 = 148, x2 = 238;
  let o = path([[xb, 80], [xb, top], [x2, top], [x2, 90]], { w: 1.6 }) + path([[xb, 96], [xb, bot], [x2, bot], [x2, 122]], { w: 1.6 });
  o += line(xb - 16, 80, xb + 16, 80, { w: 2.2 }) + line(xb - 8, 96, xb + 8, 96, { w: 5 }) + LE(xb - 20, 84, '+', { size: 14 }) + LE(xb - 20, 101, '−', { size: 14 }) + LS(xb + 22, 92, '전지', { size: 11.5 });
  // 다이오드(아래로 흐를 수 있는 방향)와 전구
  o += line(x1, top, x1, 52, { w: 1.6 }) + `<path d="M${x1 - 11} 52H${x1 + 11}L${x1} 70z" fill="${INK}"/>` + line(x1 - 11, 70, x1 + 11, 70, { w: 2.6 }) + line(x1, 70, x1, 90, { w: 1.6 }) + line(x1, 122, x1, bot, { w: 1.6 });
  o += LS(x1 + 16, 65, '다이오드', { size: 11.5 });
  const bulb = (x, name) => circ(x, 106, 16, '#fff', `stroke="${INK}" stroke-width="1.8"`) + line(x - 11.3, 94.7, x + 11.3, 117.3, { w: 1.4 }) + line(x + 11.3, 94.7, x - 11.3, 117.3, { w: 1.4 }) + LS(x + 21, 111, name, { size: 13, w: 800 });
  o += bulb(x1, 'A') + bulb(x2, 'B') + dot(x1, top) + dot(x1, bot);
  return svg(300, 166, o);
};

// 4. 원시 태양계 원반의 온도(T = 500 K ÷ 거리)
const mk4 = () => {
  const G = graph({ x0: 44, y0: 30, x1: 284, y1: 190, xa: 0, xb: 6, ya: 0, yb: 1600, xt: [0, 1, 2, 3, 4, 5, 6].map(v => [v, String(v)]), yt: [0, 400, 800, 1200, 1600].map(v => [v, String(v)]), xname: '태양에서의 거리(천문단위)', yname: '온도(K)' });
  const pts = [];
  for (let r = 0.32; r <= 6.001; r += 0.04) pts.push([G.X(r), G.Y(500 / r)]);
  let o = G.g;
  o += line(44, G.Y(1400), 284, G.Y(1400), { w: 1.3, dash: '7 3' }) + LE(284, G.Y(1400) - 5, '암석·금속이 고체가 되는 온도(1400 K)', { size: 11 });
  o += line(44, G.Y(170), 284, G.Y(170), { w: 1.3, dash: '2 3' }) + LE(284, G.Y(170) - 31, '물이 얼음이 되는 온도(170 K)', { size: 11 })
    + line(200, G.Y(170) - 27, 200, G.Y(170) - 5, { w: 1 }) + `<path d="M200 ${r1(G.Y(170) - 1)}l-3.2 -6.5h6.4z" fill="${INK}"/>`;
  o += path(pts, { w: 2.3 });
  for (const [r, n, dy] of [[0.4, '수성', -9], [1, '지구', -12], [5.2, '목성', -10]]) {
    const x = G.X(r), y = G.Y(500 / r);
    o += dot(x, y, 3.6) + L(x + (r < 1.5 ? 17 : 0), y + (r < 1.5 ? 0 : dy), n, { size: 11.5 });
  }
  return svg(300, 226, o);
};

// 6. 원자 번호와 원자가 전자 수
const mk6 = () => {
  const G = graph({ x0: 36, y0: 30, x1: 286, y1: 176, xa: 2, xb: 19, ya: -0.6, yb: 7.6, xt: [3, 5, 7, 9, 11, 13, 15, 17].map(v => [v, String(v)]), yt: [0, 1, 2, 3, 4, 5, 6, 7].map(v => [v, String(v)]), xname: '원자 번호', yname: '원자가 전자 수' });
  const val = z => { const e = z <= 10 ? z - 2 : z - 10; return e === 8 ? 0 : e; };
  let o = G.g;
  for (const [a, b] of [[3, 9], [11, 17]]) o += path(Array.from({ length: b - a + 1 }, (_, i) => [G.X(a + i), G.Y(val(a + i))]), { w: 1, c: SOFT });
  for (let z = 3; z <= 18; z++) o += dot(G.X(z), G.Y(val(z)), 3);
  for (const [z, n] of [[3, 'A'], [8, 'B'], [12, 'C'], [17, 'D']]) o += circ(G.X(z), G.Y(val(z)), 6.5, 'none', `stroke="${INK}" stroke-width="1.6"`) + L(G.X(z), G.Y(val(z)) - 11, n, { size: 13, w: 800 });
  return svg(300, 212, o);
};

// 9. 규산염 사면체를 위에서 본 모습
const mk9 = () => {
  const s = 46, h = 40;
  const tet = (ax, ay, up) => {
    const apex = [ax + s / 2, ay + (up ? -h : h)];
    return `<path d="M${r1(ax)} ${ay}H${r1(ax + s)}L${r1(apex[0])} ${apex[1]}z" fill="#efeadd" stroke="${INK}" stroke-width="1.4"/>`;
  };
  const O = (x, y, shared) => circ(x, y, 7, shared ? INK : '#fff', `stroke="${INK}" stroke-width="1.6"`);
  const center = (ax, ay, up) => { const x = ax + s / 2, y = ay + (up ? -h : h) / 3; return circ(x, y, 7, '#fff', `stroke="${INK}" stroke-width="1.6"`) + circ(x, y, 2.6, INK); };
  // (가)
  let o = tet(10, 66, true) + O(10, 66) + O(10 + s, 66) + O(10 + s / 2, 66 - h) + center(10, 66, true);
  o += L(10 + s / 2, 128, '(가)', { size: 12.5, w: 800 });
  // (나) 한 줄로 이어진 모습
  const x0 = 92;
  for (let i = 0; i < 4; i++) o += tet(x0 + i * s, 66, i % 2 === 0);
  for (let i = 0; i < 4; i++) { const up = i % 2 === 0; o += O(x0 + i * s + s / 2, 66 + (up ? -h : h)) + center(x0 + i * s, 66, up); }
  for (let i = 0; i <= 4; i++) o += O(x0 + i * s, 66, true);
  o += L(x0 - 16, 70, '…', { size: 13 }) + L(x0 + 4 * s + 17, 70, '…', { size: 13 });
  o += L(x0 + 2 * s, 128, '(나)', { size: 12.5, w: 800 });
  o += O(20, 147) + LS(31, 151, '산소', { size: 11 }) + O(86, 147, true) + LS(97, 151, '함께 쓰는 산소', { size: 11 }) + circ(206, 147, 7, '#fff', `stroke="${INK}" stroke-width="1.6"`) + circ(206, 147, 2.6, INK) + LS(217, 151, '산소 아래 규소', { size: 11 });
  return svg(300, 160, o);
};

export const FIG = { mk1, mk2, mk3, mk4, mk6, mk9 };

const T = (head, ...rows) => ({ head, rows });
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const SET_A = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_B = ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_C = ['ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ'];

export const MOCK = {
  label: '모평형',
  note: '수능 통합과학의 자료 해석 형식으로 새로 만든 문제이다.',
  toc: '자료 해석 10문항',
  items: [
    { ix: ['T02', 'figure', 3, 'core'],
      q: `그림의 (가)는 행성이 별 앞에 있지 않을 때, (나)는 행성이 별 앞을 지날 때 관측한 별빛의 흡수 스펙트럼이다. (나)의 별빛 일부는 행성의 대기를 지나왔다. X~Z는 세 원소의 방출 스펙트럼이다. ${Q}`,
      fig: 'mk1',
      bogi: ['별의 대기에는 X가 있다.', '행성의 대기에는 Y가 있다.', '행성의 대기에는 Z가 있다.'],
      choices: SET_A, a: 2, wide: true,
      why: '(가)의 흡수선은 X의 방출선과 파장이 모두 같다. (나)에서 새로 생긴 589 nm의 선은 행성 대기를 지나며 생긴 것으로 Y의 방출선과 같다.',
      wrong: ['ㄷ. Z는 588 nm의 선이 비슷해 보이지만 447 nm, 502 nm, 668 nm의 흡수선이 (나)에 없다.'] },

    { ix: ['T12', 'table', 4, 'core'],
      q: `표는 2주기 원소 X~Z와 수소(H)로 이루어진 분자 (가)~(라)에 대한 자료이다. 분자 안의 X~Z는 가장 바깥 전자 껍질에 전자 8개를 가진다. X~Z는 임의의 원소 기호이다. ${Q}`,
      table: T(['분자', '분자식', '공유 전자쌍 수'], ['(가)', 'X_{2}', '3'], ['(나)', 'Y_{2}', '2'], ['(다)', 'XH_{3}', '3'], ['(라)', 'ZY_{2}', '4']),
      bogi: ['원자가 전자 수는 Y > X > Z이다.', 'ZH_{4}의 공유 전자쌍 수는 (라)와 같다.', 'H_{2}Y의 공유 전자쌍 수는 (나)와 같다.'],
      choices: SET_A, a: 4, wide: true,
      why: 'X_{2}의 공유 전자쌍이 3개이므로 X는 질소, Y_{2}가 2개이므로 Y는 산소, ZY_{2}에서 Z는 탄소이다. 원자가 전자 수는 Y 6개, X 5개, Z 4개이다. CH_{4}는 4쌍, H_{2}O는 2쌍이다.',
      wrong: [] },

    { ix: ['T18', 'apply', 3, 'core'],
      q: `그림은 다이오드와 전구 A, B를 전지에 연결한 회로이다. 이 상태에서 A와 B는 모두 켜져 있다. ${Q}`,
      fig: 'mk3',
      bogi: ['전지의 두 극을 바꾸어 연결하면 A는 꺼지고 B는 켜진다.', '다이오드를 구리선으로 바꾸면 전지의 두 극을 바꾸어 연결할 때 A는 꺼진다.', '전지의 두 극을 바꾸고 다이오드의 방향도 뒤집어 연결하면 A와 B가 모두 켜진다.'],
      choices: SET_B, a: 2, wide: true,
      why: '다이오드는 한쪽 방향으로만 전류를 흐르게 한다. B가 있는 길에는 다이오드가 없으므로 B는 전지의 방향에 관계없이 켜진다.',
      wrong: ['ㄴ. 구리선은 도체이므로 두 방향 모두 전류가 흐른다. A는 켜진다.'] },

    { ix: ['T11', 'table', 5, 'core'],
      q: `표는 원소 X, Y, Z, W로 이루어진 이온 결합 물질에 대한 자료이다. 화학식은 양이온을 앞에 쓰며, 모든 이온의 전자 배치는 네온(Ne) 또는 아르곤(Ar)과 같다. X~W는 임의의 원소 기호이다. ${Q}`,
      table: T(['화학식', '양이온 1개의 전자 수', '음이온 1개의 전자 수'], ['X_{2}Y', '10', '10'], ['ZY', '10', '10'], ['XW', '10', '18']),
      bogi: ['X와 Z는 서로 다른 주기의 원소이다.', '원자가 전자 수는 Y가 W보다 크다.', 'Z와 W로 이루어진 화합물에서, 화학식에 나타낸 이온들의 전자 수를 모두 더하면 46이다.'],
      choices: SET_A, a: 1, wide: true,
      why: 'X_{2}Y와 XW에서 X는 나트륨, Y는 산소, W는 염소이고, ZY에서 Z는 마그네슘이다. Z와 W의 화합물은 ZW_{2}이므로 전자 수 합은 10 + 18 × 2 = 46이다.',
      wrong: ['ㄱ. 나트륨과 마그네슘은 모두 3주기 원소이다.', 'ㄴ. 원자가 전자 수는 Y(산소)가 6, W(염소)가 7이다.'] },

    { ix: ['T09', 'graph', 3, 'core'],
      q: `그림은 원자 번호가 3~18인 원소의 원자가 전자 수를 나타낸 것이다. A~D는 임의의 원소 기호이다. ${Q}`,
      fig: 'mk6',
      bogi: ['A는 물과 반응하여 수소 기체를 발생시킨다.', 'B와 C는 전자쌍을 함께 나누는 공유 결합을 한다.', 'C와 D로 이루어진 화합물의 화학식은 CD이다.'],
      choices: SET_A, a: 0, wide: true,
      why: 'A는 1족의 금속인 리튬이므로 물과 반응하여 수소 기체를 낸다. B는 산소, C는 마그네슘, D는 염소이다.',
      wrong: ['ㄴ. 금속 C와 비금속 B는 전자를 주고받아 이온 결합을 한다.', 'ㄷ. C는 C^{2+}, D는 D^{−}가 되므로 화학식은 CD_{2}이다.'] },

    { ix: ['T05', 'table', 5, 'core'],
      q: `표는 우리은하의 두 별 (가), (나)의 대기를 이루는 원소의 질량 비율이다. 두 별의 대기는 각 별이 만들어질 때 모인 기체의 성분을 거의 그대로 지닌다. ${Q}`,
      table: T(['별', '수소', '헬륨', '그 밖의 원소'], ['(가)', '75.2 %', '24.79 %', '0.01 %'], ['(나)', '71.6 %', '27.0 %', '1.4 %']),
      bogi: ['(가)는 (나)보다 먼저 만들어진 별로 볼 수 있다.', '(나)의 대기에 있는 철은 (나)의 중심에서 핵융합으로 만들어진 것이다.', '(가)와 (나)의 헬륨은 대부분 초기 우주에서 만들어진 것이다.'],
      choices: SET_C, a: 3, wide: true,
      why: '별이 태어나고 죽기를 거듭할수록 우주에는 무거운 원소가 늘어난다. 무거운 원소가 거의 없는 (가)는 그런 일이 적게 일어난 때의 기체로 만들어졌다. 두 별의 헬륨 비율(약 25 %, 27 %)은 초기 우주의 헬륨 비율(수소 : 헬륨 = 3 : 1, 약 25 %)과 크게 다르지 않으므로 대부분 초기 우주에서 만들어진 것이다.',
      wrong: ['ㄴ. 대기의 성분은 별이 만들어질 때 모은 기체의 것이다. 이 철은 앞선 세대의 무거운 별이 만들어 흩뿌린 것이다.'] },

    { ix: ['T03', 'graph', 4, 'core'],
      q: `그림은 빅뱅 뒤 시간에 따른 우주의 온도를 나타낸 것이다. ㉠~㉢은 각각 양성자와 중성자, 헬륨 원자핵, 원자 가운데 하나가 만들어진 때이다. ${Q}`,
      fig: 'mk2', w: '85%',
      bogi: ['㉠ 무렵에 양성자와 중성자가 결합하여 헬륨 원자핵이 만들어졌다.', '㉡과 ㉢ 사이에는 전자가 원자핵에 붙잡히지 않은 채 돌아다녔다.', '우주 배경 복사는 우주의 온도가 태양의 표면 온도(약 5800 K)보다 낮아진 뒤에 퍼지기 시작하였다.'],
      choices: SET_A, a: 3, wide: true,
      why: '㉠은 양성자와 중성자, ㉡은 헬륨 원자핵, ㉢은 원자가 만들어진 때이다. 원자가 만들어진 ㉢(약 3000 K) 무렵에 빛이 곧게 퍼져 우주 배경 복사가 되었다.',
      wrong: ['ㄱ. 가장 이른 ㉠에는 쿼크가 결합하여 양성자와 중성자가 만들어졌다. 헬륨 원자핵은 ㉡에 만들어졌다.'] },

    { ix: ['T16', 'table', 4, 'core'],
      q: `표는 바이러스 (가)~(다)의 유전 물질(핵산)을 이루는 염기의 비율(%)이다. 이중 가닥이면 서로 짝을 이루는 염기의 비율이 같다. ${Q}`,
      table: T(['바이러스', 'A', 'G', 'C', 'T', 'U'], ['(가)', '24', '26', '26', '24', '0'], ['(나)', '24', '23', '22', '31', '0'], ['(다)', '23', '26', '22', '0', '29']),
      bogi: ['(가)~(다)의 유전 물질은 모두 DNA이다.', '(나)의 유전 물질은 두 가닥의 염기가 모두 짝을 이룬 구조가 아니다.', '(다)의 유전 물질을 이루는 당은 (가)와 같다.'],
      choices: SET_B, a: 1, wide: true,
      why: 'T가 있는 (가), (나)는 DNA, U가 있는 (다)는 RNA이다. (나)는 A와 T의 비율이 24 %와 31 %로 달라 이중 가닥이 아니다.',
      wrong: ['ㄱ. (다)는 T 대신 U가 있으므로 RNA이다.', 'ㄷ. (다)의 당은 리보스, (가)의 당은 디옥시리보스이다.'] },

    { ix: ['T07', 'graph', 4, 'core'],
      q: `그림은 태양계가 만들어질 때 원시 태양계 원반의 온도를 태양에서의 거리에 따라 나타낸 것이다. 온도가 각 점선보다 낮은 곳에서 그 물질이 고체가 된다. ${Q}`,
      fig: 'mk4',
      bogi: ['수성이 만들어진 곳에서는 암석과 금속 성분이 고체가 될 수 없었다.', '목성이 만들어진 곳은 지구가 만들어진 곳보다 고체가 될 수 있는 물질의 종류가 많았다.', '물이 얼음이 될 수 있는 곳은 태양에서 약 1.5 천문단위부터이다.'],
      choices: SET_C, a: 0, wide: true,
      why: '지구가 있는 곳은 170 K보다 뜨거워 암석과 금속만 고체가 되었고, 목성이 있는 곳은 170 K보다 차가워 얼음까지 고체가 되었다.',
      wrong: ['ㄱ. 수성이 있는 곳의 온도(약 1250 K)는 1400 K보다 낮아 암석과 금속이 고체가 될 수 있었다.', 'ㄷ. 온도가 170 K가 되는 곳은 약 3 천문단위이다.'] },

    { ix: ['T14', 'figure', 3, 'core'],
      q: `그림의 (가), (나)는 규산염 광물의 사면체가 이어진 모습이고, 표는 네 광물의 결합 구조를 비교한 것이다. (다)는 얇은 판 모양, (라)는 입체 그물 모양으로 이어진 구조이다. ${Q}`,
      fig: 'mk9',
      table: T(['구조', '(가)', '(나)', '(다)', '(라)'], ['사면체 1개가 함께 쓰는 산소 수', '0', '2', '3', '4'], ['규소 1개당 산소 수', '4', '3', '2.5', '2']),
      bogi: ['함께 쓰는 산소가 많은 구조일수록 규소 1개당 산소 수가 적다.', '흑운모는 (다)와 같은 구조를 가져 얇은 판으로 떼어진다.', '(라)를 이루는 규소와 산소의 원자 수의 비는 1 : 2이다.'],
      choices: SET_A, a: 4, wide: true,
      why: '함께 쓰는 산소는 두 사면체가 나누어 가지므로, 많이 함께 쓸수록 규소 1개당 산소 수가 4에서 2까지 줄어든다. 흑운모는 판상 구조이고, (라)는 규소 1개에 산소 2개의 비이다.',
      wrong: [] },
  ],
};
