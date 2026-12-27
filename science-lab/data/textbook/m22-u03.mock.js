// m22-u03 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 맞닿은 두 금속구와 대전체
const mk1 = () => {
  let o = '';
  const stand = x => rect(x - 4, 66, 8, 30, '#d9d4c8') + rect(x - 16, 96, 32, 6, '#d9d4c8');
  const ball = (x, k) => stand(x) + circ(x, 46, 21, '#e7e3da') + L(x, 51, k, { size: 14 });
  const rod = x => rect(x, 40, 40, 12, '#b9b2a2', `rx="4" stroke="${INK}" stroke-width="1.3"`) + L(x + 20, 34, '−  −  −', { size: 12 });
  o += rod(2) + ball(68, 'A') + ball(110, 'B');
  o += arr(140, 46, 158, 46, { w: 2 });
  o += rod(164) + ball(230, 'A') + ball(278, 'B');
  o += L(72, 116, '(가) 맞닿은 상태', { size: 11.5 }) + L(232, 116, '(나) B를 떼어 낸 상태', { size: 11.5 });
  return svg(300, 122, o);
};

// 2. 저항에 따른 전류
const mk2 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 270, y1: 150, xb: 70, yb: 0.7, xt: [10, 20, 30, 40, 50, 60], yt: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6], xname: '저항(Ω)', yname: '전류(A)' });
  const c = []; for (let r = 9; r <= 66; r += 1) c.push([r, 6 / r]);
  let o = G.g + path(G.pts(c), { c: RED, w: 2.4 }) + [10, 20, 30, 60].map(r => dot(G.X(r), G.Y(6 / r), 3.8)).join('');
  return svg(300, 182, o);
};

// 3. 직렬 회로와 병렬 회로
const mk3 = () => {
  const battery = (x, y) => rect(x - 9, y - 9, 18, 18, '#fff', '') + line(x - 4, y - 11, x - 4, y + 11, { w: 1.4 }) + line(x + 5, y - 5.5, x + 5, y + 5.5, { w: 3.6 }) + L(x, y + 25, '6 V', { size: 11.5 });
  const res = (x, y, t) => rect(x - 17, y - 8, 34, 16, '#fff') + L(x, y - 12, t, { size: 11.5 });
  let o = path([[16, 40], [134, 40], [134, 104], [16, 104], [16, 40]], { w: 1.5 }) + res(48, 40, '10 Ω') + res(102, 40, '20 Ω') + battery(75, 104);
  o += path([[170, 40], [284, 40], [284, 104], [170, 104], [170, 40]], { w: 1.5 }) + path([[170, 72], [284, 72]], { w: 1.5 }) + dot(170, 72) + dot(284, 72) + res(227, 40, '10 Ω') + res(227, 72, '20 Ω') + battery(227, 104);
  o += L(75, 146, '(가)', { size: 12.5 }) + L(227, 146, '(나)', { size: 12.5 });
  return svg(300, 152, o);
};

// 4. 물의 온도 변화
const mk4 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 260, y1: 150, xb: 5, ya: 20, yb: 55, xt: [1, 2, 3, 4, 5], yt: [25, 30, 35, 40, 45, 50], xname: '전류를 흘린 시간(분)', yname: '물의 온도(°C)' });
  const xs = [0, 1, 2, 3, 4, 5], a = xs.map(x => [x, 20 + 3 * x]), b = xs.map(x => [x, 20 + 6 * x]);
  let o = G.g + path(G.pts(a), { c: RED, w: 2.6 }) + path(G.pts(b), { c: BLU, w: 2.6, dash: '7 4' }) + a.map(([x, y]) => dot(G.X(x), G.Y(y), 3, RED)).join('') + b.map(([x, y]) => rect(G.X(x) - 3, G.Y(y) - 3, 6, 6, BLU, '')).join('');
  o += LS(G.X(5) + 9, G.Y(35) + 4, 'A', { size: 13, fill: RED }) + LS(G.X(5) + 9, G.Y(50) + 4, 'B', { size: 13, fill: BLU });
  return svg(300, 182, o);
};

// 5. 전기 그네
const mk5 = () => {
  // 비스듬히 본 그림: 뒤로 갈수록 오른쪽 위. 말굽자석의 팔은 가로(왼쪽이 열린 쪽), 도선은 두 팔 사이를 앞뒤로 가로지른다.
  const face = (pts, fill) => `<path d="M${pts.map(p => p[0] + ' ' + p[1]).join('L')}Z" fill="${fill}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>`;
  const F = [133, 130], B = [190, 95], H = 100;   // 도선의 앞 끝은 자석 앞, 뒤 끝은 자석 뒤
  let o = line(B[0], B[1] - H, B[0], B[1], { w: 1.6 });                       // 뒤쪽 줄(자석 뒤)
  const arm = (y, fill) => face([[112, y], [210, y], [232, y - 14], [134, y - 14]], fill) + face([[112, y], [210, y], [210, y + 14], [112, y + 14]], fill);
  o += arm(138, '#b9b2a2') + arm(80, '#e7e3da');
  o += face([[210, 80], [226, 80], [226, 152], [210, 152]], '#d9d4c8') + face([[210, 80], [226, 80], [248, 66], [232, 66]], '#d9d4c8') + face([[226, 80], [248, 66], [248, 138], [226, 152]], '#c9c2b2');
  o += L(160, 91, 'S', { size: 11.5 }) + L(160, 149, 'N', { size: 11.5 }) + LS(251, 112, '말굽자석', { size: 11 });
  o += line(F[0], F[1] - H, F[0], F[1], { w: 1.6 }) + line(F[0], F[1], B[0], B[1], { w: 4.5 });   // 앞쪽 줄, 도선
  o += line(F[0] - 8, F[1] - H + 5, B[0] + 8, B[1] - H - 5, { c: SOFT, w: 5 });                    // 받침대
  o += line(F[0], F[1] - H, 40, F[1] - H, { w: 1.4 }) + line(40, F[1] - H, 40, 62, { w: 1.4 });
  o += rect(18, 62, 44, 24, '#fff', `rx="3" stroke="${INK}" stroke-width="1.3"`) + L(40, 78, '전원', { size: 11 });
  o += path([[40, 86], [40, 192], [282, 192], [282, B[1] - H], [B[0], B[1] - H]], { c: INK, w: 1.4 });
  o += line(146, 122, 100, 116, { w: 0.9 }) + LE(97, 119, '도선', { size: 11 });
  o += arr(118, 172, 80, 172, { w: 1.8 }) + LE(76, 176, '바깥쪽', { size: 11 }) + arr(152, 172, 190, 172, { w: 1.8 }) + LS(194, 176, '안쪽', { size: 11 });
  return svg(300, 214, `<g transform="translate(0 18)">${o}</g>`);
};

// 6. 전류계와 전압계의 눈금
const mk6 = () => {
  const dial = (cx, name, max, step, minor, val, term) => {
    let s = rect(cx - 68, 4, 136, 118, '#fff', `rx="8" stroke="${INK}" stroke-width="1.4"`);
    const cy = 92, R = 60, P = (v, r) => { const a = (150 - v / max * 120) * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
    for (let v = 0; v <= max + 1e-6; v += minor) { const big = Math.abs(v / step - Math.round(v / step)) < 1e-6, [x1, y1] = P(v, R), [x2, y2] = P(v, R - (big ? 9 : 5)); s += line(x1, y1, x2, y2, { w: big ? 1.4 : 0.8 }); if (big) { const [tx, ty] = P(v, R + 10); s += L(tx, ty + 3, String(v), { size: 10.5, w: 600 }); } }
    const [nx, ny] = P(val, R - 4);
    s += line(cx, cy, nx, ny, { c: RED, w: 2 }) + dot(cx, cy, 4) + L(cx + 28, 96, name, { size: 14 });
    return s + L(cx, 114, term, { size: 11 });
  };
  return svg(300, 128, dial(76, 'mA', 500, 100, 20, 300, '(−)단자: 500 mA') + dial(224, 'V', 15, 5, 1, 6, '(−)단자: 15 V'));
};

export const FIG = { mk1, mk2, mk3, mk4, mk5, mk6 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T03', 'figure', 3, 'core'], q: '그림 (가)와 같이 대전되지 않은 금속구 A, B를 맞닿게 놓고 A 쪽에 (−)대전체를 가까이 한 다음, (나)와 같이 대전체를 그대로 둔 채 B를 떼어 내었다. 그 뒤에 대전체를 치웠다. ' + Q, fig: 'mk1',
      bogi: ['(가)에서 전자는 A에서 B로 이동한다.', '대전체를 치운 뒤 A는 (+)전하를 띤다.', '대전체를 치운 뒤 A와 B 사이에는 서로 밀어내는 힘이 작용한다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 3,
      why: '(−)대전체가 전자를 밀어 전자가 A에서 B로 옮겨 간다. 이 상태에서 떼어 내면 A는 (+)전하, B는 (−)전하를 띤 채로 남는다.',
      wrong: ['ㄷ. A와 B는 서로 다른 종류의 전하를 띠므로 끌어당기는 힘이 작용한다.'], wide: true },
    { ix: ['T08', 'graph', 4, 'core'], q: '그림은 전압이 일정한 전원에 저항값이 다른 저항을 하나씩 연결하고 잰 전류이다. ' + Q, fig: 'mk2',
      bogi: ['전원의 전압은 6 V이다.', '저항이 2배가 되면 전류는 [[1/2]]배가 된다.', '저항이 15 Ω이면 전류는 0.45 A이다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: '10 Ω일 때 0.6 A이므로 전압은 0.6 × 10 = 6 V이다. 전압이 일정하면 전류는 저항에 반비례한다.',
      wrong: ['ㄷ. 6 V ÷ 15 Ω = 0.4 A이다.'], wide: true },
    { ix: ['T10', 'calc', 5, 'core'], q: '그림 (가), (나)는 저항값이 10 Ω, 20 Ω인 저항을 6 V인 전원에 직렬과 병렬로 연결한 것이다. (단, 소비 전력은 저항에 걸린 전압과 흐르는 전류의 곱이다.) ' + Q, fig: 'mk3',
      bogi: ['(가)에서 10 Ω인 저항에 걸리는 전압은 2 V이다.', '전원에서 나오는 전류의 세기는 (나)가 (가)의 4.5배이다.', '10 Ω인 저항의 소비 전력은 (나)에서가 (가)에서의 9배이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4,
      why: '(가)의 전류는 6 V ÷ 30 Ω = 0.2 A이고 10 Ω에는 2 V가 걸린다. (나)의 전류는 0.6 A + 0.3 A = 0.9 A이다. 10 Ω의 소비 전력은 (가) 2 V × 0.2 A = 0.4 W, (나) 6 V × 0.6 A = 3.6 W이다.',
      wrong: [], wide: true },
    { ix: ['T11', 'graph', 3, 'core'], q: '그림은 전열기 A, B로 같은 양의 물을 데울 때의 온도이다. A의 소비 전력은 100 W이고, 전열기에서 나온 열은 모두 물에 전달된다. ' + Q, fig: 'mk4',
      bogi: ['전열기에서는 전기 에너지가 주로 빛에너지로 전환된다.', 'B의 소비 전력은 200 W이다.', 'A를 2분 동안 켤 때와 B를 1분 동안 켤 때 사용한 전기 에너지는 같다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3,
      why: '같은 시간에 B의 온도 변화가 A의 2배이므로 B의 소비 전력은 200 W이다. A의 2분과 B의 1분에는 물의 온도가 똑같이 6 °C 오른다.',
      wrong: ['ㄱ. 전열기는 전기 에너지를 주로 열에너지로 전환한다.'], wide: true },
    { ix: ['T13', 'table', 4, 'core'], q: '표는 그림의 전기 그네에서 전류의 세기와 자석의 수를 바꾸며 도선이 움직이는 방향과 각도를 잰 것이다. 자석을 2개로 할 때는 같은 극끼리 같은 쪽을 향하게 겹쳐 놓았다. 바깥쪽은 말굽자석의 열린 쪽, 안쪽은 그 반대쪽이다. ' + Q, fig: 'mk5',
      table: T(['실험', '전류(A)', '자석 수', '움직인 방향', '각도'], ['(가)', '1', '1개', '바깥쪽', '10°'], ['(나)', '2', '1개', '바깥쪽', '20°'], ['(다)', '1', '2개', '바깥쪽', '18°']),
      bogi: ['(가)와 (나)를 비교하면 전류가 셀수록 도선이 받는 힘이 큼을 알 수 있다.', '(가)에서 전류의 방향만 반대로 하면 도선은 안쪽으로 움직인다.', '(가)에서 전류의 방향과 자석의 극을 모두 반대로 하면 도선은 안쪽으로 움직인다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: '자석 수가 같고 전류만 센 (나)의 각도가 크다. 전류나 자석의 극 가운데 하나만 반대로 하면 힘의 방향이 반대가 된다.',
      wrong: ['ㄷ. 둘을 모두 반대로 하면 힘의 방향은 처음과 같아 바깥쪽으로 움직인다.'], wide: true },
    { ix: ['T06', 'figure', 3, 'core'], q: '그림은 저항 R에 전류계와 전압계를 바르게 연결했을 때의 눈금이다. ' + Q, fig: 'mk6',
      bogi: ['R에 흐르는 전류는 150 mA이다.', 'R의 저항값은 20 Ω이다.', '전압계는 R에 직렬로 연결하였다.'],
      choices: ['ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 0,
      why: '전류계는 500 mA 단자의 눈금이므로 300 mA = 0.3 A이고, 전압계는 6 V이다. 저항값은 6 V ÷ 0.3 A = 20 Ω이다.',
      wrong: ['ㄱ. 500 mA 단자에 연결했으므로 바늘이 가리키는 값은 300 mA이다.', 'ㄷ. 전압계는 저항에 병렬로 연결한다.'], wide: true },
  ],
};
