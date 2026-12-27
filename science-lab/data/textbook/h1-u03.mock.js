// h1-u03 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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
const dot = (x, y, r = 2.8) => circ(x, y, r, INK);
const tri = (x, y, ux, uy, len = 7, half = 3.8) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${INK}"/>`;
const arr = (x1, y1, x2, y2, { w = 1.6 } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(x1, y1, x2 - ux * 5, y2 - uy * 5, { w }) + tri(x2, y2, ux, uy);
};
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

// 1. 두 해역의 깊이에 따른 수온
const mk1 = () => {
  const x0 = 46, x1 = 280, y0 = 40, y1 = 210;
  const X = t => x0 + t / 30 * (x1 - x0), Y = d => y0 + d / 1000 * (y1 - y0);
  let o = '';
  for (const t of [0, 5, 10, 15, 20, 25, 30]) o += line(X(t), y0, X(t), y1, { c: GRID, w: 0.8 }) + line(X(t), y0, X(t), y0 - 3, { w: 1 }) + L(X(t), y0 - 8, String(t), { size: 12, w: 600 });
  for (const d of [0, 200, 400, 600, 800, 1000]) o += line(x0, Y(d), x1, Y(d), { c: GRID, w: 0.8 }) + LE(x0 - 6, Y(d) + 4, String(d), { size: 12, w: 600 });
  o += line(x0, y0, x1 + 6, y0, { w: 1.3 }) + line(x0, y0, x0, y1 + 6, { w: 1.3 });
  o += LE(x1 + 8, 13, '수온(℃)', { size: 12 }) + LS(2, 13, '깊이(m)', { size: 12 });
  const pts = a => a.map(([t, d]) => [X(t), Y(d)]);
  o += path(pts([[15, 0], [15, 200], [11, 320], [7.5, 480], [5, 700], [4, 1000]]), { w: 2.4 });
  o += path(pts([[27, 0], [27, 50], [20, 150], [13, 300], [8, 520], [5, 800], [4, 1000]]), { w: 2.4, dash: '8 4' });
  o += L(X(15) - 12, Y(100) + 4, 'A', { size: 13.5, w: 800 }) + L(X(22.5), Y(192), 'B', { size: 13.5, w: 800 });
  return svg(300, 220, o);
};

// 3. 같은 방향으로 움직이는 세 해양판
const mk3 = () => {
  let o = rect(8, 34, 96, 100, '#efeadd') + rect(104, 34, 96, 100, '#fbf8f0') + rect(200, 34, 92, 100, '#efeadd');
  o += rect(8, 34, 284, 100, 'none', `stroke="${INK}" stroke-width="1.4"`) + line(104, 34, 104, 134, { w: 2.6 }) + line(200, 34, 200, 134, { w: 2.6 });
  const plate = (x, name, v) => {
    const len = v * 11;
    return L(x, 62, `판 ${name}`, { size: 13, w: 800 }) + arr(x - len / 2, 88, x + len / 2, 88, { w: 2.4 }) + L(x, 112, `${v} cm/년`, { size: 12 });
  };
  o += plate(56, 'A', 2) + plate(152, 'B', 5) + plate(246, 'C', 1);
  o += L(104, 26, '경계 ㉠', { size: 12 }) + L(200, 26, '경계 ㉡', { size: 12 });
  o += arr(246, 156, 288, 156) + LE(240, 160, '동쪽', { size: 11.5 });
  return svg(300, 168, o);
};

// 4. 탁자 끝에서 수평으로 떠나는 구슬
const mk4 = () => {
  const ty = 66, gy = 170, ex = 112;
  let o = line(10, gy, 292, gy, { w: 1.8 });
  for (let x = 16; x < 292; x += 14) o += line(x, gy, x - 7, gy + 7, { w: 0.8, c: SOFT });
  o += rect(14, ty, ex - 14, 9, '#d9d4c8', `stroke="${INK}" stroke-width="1.4"`) + rect(26, ty + 9, 8, gy - ty - 9, '#d9d4c8', `stroke="${INK}" stroke-width="1.2"`) + rect(88, ty + 9, 8, gy - ty - 9, '#d9d4c8', `stroke="${INK}" stroke-width="1.2"`);
  o += `<path d="M18 22L42 50L60 63L74 ${ty}H18z" fill="#efeadd" stroke="none"/>` + line(18, 22, 18, ty, { w: 1 }) + path([[18, 22], [42, 50], [60, 63], [74, ty]], { w: 2.4 }) + circ(29, 24, 7, '#fff', `stroke="${INK}" stroke-width="1.8"`) + LS(40, 24, '빗면', { size: 11.5 });
  const pts = [];
  for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([ex + 130 * u, ty - 7 + (gy - ty) * u * u]); }
  o += path(pts, { w: 1.6, dash: '5 4' }) + circ(ex, ty - 7, 7, '#fff', `stroke="${INK}" stroke-width="1.8"`) + arr(ex + 8, ty - 7, ex + 46, ty - 7) + LS(ex + 50, ty - 3, '속력 v', { size: 12 });
  o += line(ex + 8, ty, 270, ty, { w: 0.8, dash: '3 3', c: SOFT }) + arr(262, (ty + gy) / 2, 262, ty) + arr(262, (ty + gy) / 2, 262, gy) + LE(258, (ty + gy) / 2 + 4, '0.8 m', { size: 12 });
  o += line(ex, gy, ex, gy + 20, { w: 0.9 }) + line(242, gy - 4, 242, gy + 20, { w: 0.9 }) + arr(177, gy + 15, ex, gy + 15) + arr(177, gy + 15, 242, gy + 15) + L(177, gy + 30, '수평 거리 R', { size: 12 });
  return svg(300, 204, o);
};

// 8. 반투과성 막 주머니 실험
const mk8 = () => {
  let o = '';
  const cup = (x, title, inside, fillIn, inkIn) => {
    let g = rect(x + 3, 56, 118, 90, '#d9cfb4') + path([[x, 36], [x, 148], [x + 124, 148], [x + 124, 36]], { w: 2 }) + line(x, 56, x + 124, 56, { w: 1 });
    g += line(x + 62, 30, x + 62, 62, { w: 1.4 }) + line(x + 30, 30, x + 94, 30, { w: 3 });
    g += `<path d="M${x + 50} 62H${x + 74}Q${x + 90} 80 ${x + 86} 112Q${x + 82} 134 ${x + 62} 134Q${x + 42} 134 ${x + 38} 112Q${x + 34} 80 ${x + 50} 62z" fill="${fillIn}" stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 2.5"/>`;
    inside.forEach((t, i) => { g += `<text x="${x + 62}" y="${96 + i * 15}" font-size="11.5" font-weight="700" fill="${inkIn}" text-anchor="middle">${t}</text>`; });
    return g + L(x + 62, 16, title, { size: 12.5, w: 800 });
  };
  o += cup(10, '처음', ['녹말 +', '포도당'], '#fff', INK) + cup(166, '30분 뒤', ['청람색'], '#3d3a5c', '#fff');
  o += arr(138, 92, 162, 92, { w: 2 });
  o += L(72, 166, '바깥: 아이오딘 용액(갈색)', { size: 11 }) + L(228, 166, '바깥: 갈색 그대로', { size: 11 });
  return svg(300, 174, o);
};

// 9. 방사성 아미노산이 지나간 소기관
const mk9 = () => {
  const G = graph({ x0: 36, y0: 54, x1: 282, y1: 192, xa: 0, xb: 80, ya: 0, yb: 100, xt: [0, 10, 20, 30, 40, 50, 60, 70, 80].map(v => [v, String(v)]), yt: [0, 25, 50, 75, 100].map(v => [v, String(v)]), xname: '시간(분)', yname: '방사능의 세기(상댓값)' });
  const d = {
    A: [[0, 0], [5, 80], [10, 55], [20, 25], [40, 8], [60, 4], [80, 3]],
    B: [[0, 0], [5, 10], [10, 38], [20, 65], [40, 25], [60, 10], [80, 5]],
    C: [[0, 0], [5, 1], [10, 3], [20, 14], [40, 50], [60, 68], [80, 45]],
  };
  const style = { A: '', B: '8 4', C: '2 3.5' };
  let o = G.g;
  for (const k of ['A', 'B', 'C']) o += path(d[k].map(([x, y]) => [G.X(x), G.Y(y)]), { w: 2.3, dash: style[k] });
  o += L(G.X(5) + 12, G.Y(80) - 2, 'A', { size: 13.5, w: 800 }) + L(G.X(20) + 8, G.Y(65) - 7, 'B', { size: 13.5, w: 800 }) + L(G.X(60), G.Y(68) - 8, 'C', { size: 13.5, w: 800 });
  ['A', 'B', 'C'].forEach((k, i) => { const x = 160 + i * 46; o += line(x, 24, x + 22, 24, { w: 2.3, dash: style[k] }) + LS(x + 27, 28, k, { size: 12 }); });
  return svg(300, 228, o);
};

// 10. 감자즙에 의한 과산화 수소 분해
const mk10 = () => {
  const G = graph({ x0: 36, y0: 34, x1: 278, y1: 174, xa: 0, xb: 240, ya: 0, yb: 24, xt: [0, 60, 120, 180, 240].map(v => [v, String(v)]), yt: [0, 5, 10, 15, 20].map(v => [v, String(v)]), xname: '시간(초)', yname: '발생한 산소의 부피(mL)' });
  const curve = (k, end) => { const p = []; for (let t = 0; t <= 240; t += 4) p.push([G.X(t), G.Y(t >= end ? 20 : 20 * (1 - (1 - t / end) ** 2.2))]); return p; };
  let o = G.g + path(curve(1, 190), { w: 2.3 }) + path(curve(2, 95), { w: 2.3, dash: '8 4' }) + path([[G.X(0), G.Y(0)], [G.X(240), G.Y(0.4)]], { w: 2.6, dash: '2 3.5' });
  o += L(G.X(44), G.Y(19), '(나)', { size: 12.5, w: 800 }) + L(G.X(100), G.Y(13), '(가)', { size: 12.5, w: 800 }) + L(G.X(200), G.Y(0.4) - 8, '(다)', { size: 12.5, w: 800 });
  return svg(300, 208, o);
};

export const FIG = { mk1, mk3, mk4, mk8, mk9, mk10 };

const T = (head, ...rows) => ({ head, rows });
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const SET_A = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_B = ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const SET_C = ['ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ'];

export const MOCK = {
  label: '수능형',
  note: '수능 통합과학의 자료 해석 형식으로 새로 만든 문제이다.',
  toc: '자료 해석 10문항',
  items: [
    { ix: ['T08', 'table', 3, 'core'],
      q: `표는 지구 둘레를 원에 가까운 궤도로 도는 물체에 대한 자료이다. 원의 둘레는 2 × 3.14 × 반지름이다. ${Q}`,
      table: T(['물체', '지구 중심에서의 거리', '한 바퀴 도는 시간'], ['국제 우주 정거장', '6800 km', '약 1.5시간'], ['위치 확인 위성', '26600 km', '약 12시간'], ['정지 궤도 위성', '42000 km', '약 24시간'], ['달', '380000 km', '약 27일']),
      bogi: ['지구에서 먼 곳을 도는 물체일수록 속력이 느리다.', '달이 지구 둘레를 도는 것은 지구의 중력을 받기 때문이다.', '국제 우주 정거장 안의 물체가 떠 보이는 것은 지구의 중력이 작용하지 않기 때문이다.'],
      choices: SET_A, a: 2, wide: true,
      why: '속력 = 둘레 ÷ 시간으로 구하면 시속 약 28000 km, 14000 km, 11000 km, 3700 km로 멀수록 느리다.',
      wrong: ['ㄷ. 우주 정거장과 그 안의 물체에는 중력이 작용한다. 함께 지구 쪽으로 떨어지며 돌기 때문에 떠 보인다.'] },

    { ix: ['T14', 'design', 3, 'core'],
      q: `다음은 물질이 막을 통해 이동하는 것을 알아보는 탐구이다. 작은 분자만 통과하는 반투과성 막 주머니에 녹말과 포도당 용액을 넣어 아이오딘 용액에 30분 동안 담갔다. 녹말은 아이오딘과 만나면 청람색이 되며, 30분 뒤 바깥 용액에서 포도당이 검출되었다. ${Q}`,
      fig: 'mk8', w: '90%',
      bogi: ['아이오딘은 막을 통과하여 주머니 안으로 이동하였다.', '녹말은 막을 통과하여 주머니 바깥으로 이동하였다.', '포도당은 농도가 낮은 쪽에서 높은 쪽으로 확산하였다.'],
      choices: SET_A, a: 0, wide: true,
      why: '주머니 안이 청람색이 되었으므로 아이오딘이 안으로 들어가 녹말과 만났다.',
      wrong: ['ㄴ. 녹말이 밖으로 나갔다면 바깥 용액도 청람색이 되어야 하는데 갈색 그대로이다.', 'ㄷ. 포도당은 농도가 높은 주머니 안에서 낮은 바깥으로 확산하였다.'] },

    { ix: ['T01', 'graph', 3, 'core'],
      q: `그림은 두 해역 A, B의 깊이에 따른 수온이다. 혼합층은 바람이 강할수록 두껍고, 표층 수온은 해수면에 도달하는 태양 에너지가 많을수록 높다. 두 해역은 이 밖의 조건이 같다. ${Q}`,
      fig: 'mk1', w: '80%',
      bogi: ['A는 B보다 바람이 강하다.', 'A의 깊이 300 m 부근에서는 위아래의 바닷물이 활발하게 섞인다.', '해수면에 도달하는 태양 에너지는 A가 B보다 많다.'],
      choices: SET_A, a: 0, wide: true,
      why: '수온이 일정한 혼합층의 두께가 A는 약 200 m, B는 약 50 m이므로 A의 바람이 더 강하다.',
      wrong: ['ㄴ. 깊이 300 m 부근은 수온 약층으로, 위의 물이 더 따뜻하고 가벼워 위아래가 잘 섞이지 않는다.', 'ㄷ. 표층 수온이 A는 15 ℃, B는 27 ℃이므로 B에 도달하는 태양 에너지가 더 많다.'] },

    { ix: ['T03', 'table', 3, 'core'],
      q: `표는 지구시스템의 에너지원 (가)~(다)가 지구에 공급하는 에너지의 양이다. (가)~(다)는 각각 태양 에너지, 지구 내부 에너지, 조력 에너지 가운데 하나이며, 공급량은 (가) > (나) > (다)이다. ${Q}`,
      table: T(['에너지원', '1초 동안 공급하는 에너지의 양(J)'], ['(가)', '1.7 × 10^{17}'], ['(나)', '4.7 × 10^{13}'], ['(다)', '3.7 × 10^{12}']),
      bogi: ['물의 순환을 일으키는 주된 에너지원은 (가)이다.', '판의 운동은 주로 (나)에 의해 일어난다.', '(가)의 양은 (나)와 (다)를 합한 양의 3000배가 넘는다.'],
      choices: SET_A, a: 4, wide: true,
      why: '(가)는 태양 에너지, (나)는 지구 내부 에너지, (다)는 조력 에너지이다. 1.7 × 10^{17} ÷ (5.07 × 10^{13}) ≒ 3350이다.',
      wrong: [] },

    { ix: ['T04', 'figure', 4, 'core'],
      q: `그림은 서로 맞닿은 해양판 A~C가 모두 동쪽으로 움직이는 빠르기를 나타낸 것이다. 각 판의 빠르기는 일정하다. ${Q}`,
      fig: 'mk3',
      bogi: ['㉠에서는 새로운 해양 지각이 만들어질 수 있다.', '㉡에서는 두 판이 서로 멀어진다.', '㉠의 양쪽에서 동서 방향으로 마주 보는 두 지점은 100만 년 동안 30 km 더 멀어진다.'],
      choices: SET_C, a: 3, wide: true,
      why: '㉠에서는 앞쪽의 B가 A보다 매년 3 cm 더 빠르므로 두 판이 벌어지는 발산형 경계이다. 3 cm × 100만 = 30 km이다.',
      wrong: ['ㄴ. 뒤쪽의 B가 C보다 매년 4 cm 더 빠르므로 ㉡에서는 두 판이 서로 가까워지는 수렴형 경계가 된다.'] },

    { ix: ['T10', 'calc', 5, 'core'],
      q: `표는 질량이 0.5 kg인 물체를 가만히 놓아 떨어뜨릴 때, 바닥의 종류에 따라 바닥에 닿은 순간부터 멈출 때까지 걸린 시간이며, 이 시간은 떨어뜨리는 높이에 관계없이 같다. 물체는 튀어 오르지 않으며, 중력 가속도는 10 m/s^{2}이고 공기 저항은 무시한다. ${Q}`,
      table: T(['바닥', '멈출 때까지 걸린 시간'], ['딱딱한 바닥', '0.02초'], ['푹신한 매트', '0.1초']),
      bogi: ['바닥에 닿기 직전 운동량의 크기는 20 m 높이에서 떨어뜨릴 때가 5 m 높이에서 떨어뜨릴 때의 4배이다.', '5 m 높이에서 딱딱한 바닥에 떨어뜨리면, 멈추는 동안 물체가 받는 평균 알짜힘의 크기는 250 N이다.', '멈추는 동안의 평균 알짜힘은 20 m에서 매트에 떨어뜨릴 때가 5 m에서 딱딱한 바닥에 떨어뜨릴 때보다 크다.'],
      choices: SET_B, a: 1, wide: true,
      why: '5 m를 떨어지면 속력이 10 m/s이므로 운동량은 5 kg·m/s이고, 평균 알짜힘은 5 ÷ 0.02 = 250 N이다.',
      wrong: ['ㄱ. 20 m를 떨어지면 속력이 20 m/s이므로 운동량은 10 kg·m/s로 2배이다.', 'ㄷ. 20 m에서 매트에 떨어뜨리면 10 ÷ 0.1 = 100 N으로 250 N보다 작다.'] },

    { ix: ['T07', 'table', 5, 'core'],
      q: `다음은 수평으로 던진 물체의 운동을 알아보는 탐구이다. 그림처럼 빗면을 내려온 구슬이 높이 0.8 m인 탁자 끝을 수평 속력 v로 떠나게 하고 수평 거리 R를 재었더니 표와 같았다. (중력 가속도는 10 m/s^{2}이고 공기 저항은 무시한다.) ${Q}`,
      fig: 'mk4', w: '85%',
      table: T(['v(m/s)', '1', '2', '3'], ['R(m)', '0.4', '0.8', '1.2']),
      bogi: ['구슬이 탁자를 떠나 바닥에 닿을 때까지 걸린 시간은 v에 관계없이 0.4초이다.', 'v가 클수록 바닥에 닿기 직전의 연직 방향 속력이 크다.', '탁자의 높이를 3.2 m로 하고 v를 2 m/s로 하면 R는 1.6 m이다.'],
      choices: SET_B, a: 2, wide: true,
      why: '시간 = 수평 거리 ÷ 수평 속력 = 0.4초로 세 경우가 같다. 높이가 4배가 되면 낙하 거리는 시간의 제곱에 비례하므로 시간은 2배인 0.8초이고, R = 2 × 0.8 = 1.6 m이다.',
      wrong: ['ㄴ. 연직 방향 운동은 자유 낙하와 같으므로 바닥에 닿기 직전의 연직 방향 속력은 v에 관계없이 4 m/s이다.'] },

    { ix: ['T13', 'graph', 4, 'core'],
      q: `다음은 단백질을 만들어 세포 밖으로 내보내는 세포에 대한 탐구이다. 방사성 아미노산을 3분 동안만 공급한 뒤, 세 구조 A~C에서 방사능의 세기를 시간에 따라 재었다. A~C는 각각 소포체, 골지체, 분비 소낭(골지체에서 떨어져 나와 세포막으로 가는 작은 주머니) 가운데 하나이다. ${Q}`,
      fig: 'mk9', w: '85%',
      bogi: ['A는 리보솜에서 만들어진 단백질을 받아 옮기는 소포체이다.', '만들어진 단백질은 A → B → C의 순서로 이동한다.', 'A~C는 모두 막으로 둘러싸인 구조이다.'],
      choices: SET_A, a: 4, wide: true,
      why: '방사능이 A, B, C의 차례로 가장 세지므로 A는 소포체, B는 골지체, C는 분비 소낭이다. 세 구조는 모두 막으로 둘러싸여 있다.',
      wrong: [] },

    { ix: ['T15', 'graph', 4, 'core'],
      q: `다음은 효소의 작용을 알아보는 탐구이다. 같은 양의 과산화 수소수에 (가) 감자즙 1 mL, (나) 감자즙 2 mL, (다) 끓였다 식힌 감자즙 2 mL를 각각 넣고 발생한 산소의 부피를 재었다. ${Q}`,
      fig: 'mk10', w: '85%',
      bogi: ['반응이 끝날 때까지 발생한 산소의 양은 (나)가 (가)의 2배이다.', '(가)의 반응이 끝난 뒤 과산화 수소수를 더 넣으면 산소가 다시 발생한다.', '(나)의 반응이 (가)보다 빠른 것은 (나)에서 활성화 에너지가 더 많이 낮아지기 때문이다.'],
      choices: SET_B, a: 1, wide: true,
      why: '효소는 반응에서 소모되지 않으므로 과산화 수소(반응물)를 더 넣으면 다시 분해한다.',
      wrong: ['ㄱ. 과산화 수소의 양이 같으므로 최종 산소의 양은 20 mL로 같다.', 'ㄷ. 같은 효소이므로 낮아지는 활성화 에너지의 크기는 같다. 효소가 많아 한꺼번에 반응하는 분자가 많아 빠르다.'] },

    { ix: ['T17', 'table', 4, 'core'],
      q: `다음은 어떤 유전자의 전사 가닥 일부와, 그 유전자에서 염기 하나가 바뀐 변이 유전자의 같은 부분이다. 표는 코돈이 지정하는 아미노산의 일부이며, 왼쪽부터 3개씩 차례로 읽는다. ${Q}`,
      given: ['정상 유전자:  TAC GGA CTC', '변이 유전자:  TAC GGA CAC'],
      table: T(['코돈', '아미노산', '코돈', '아미노산'], ['AUG', '메싸이오닌', 'GUG', '발린'], ['CCU', '프롤린', 'CUC', '류신'], ['GAG', '글루탐산', 'CAC', '히스티딘']),
      bogi: ['정상 유전자에서 전사된 RNA의 세 번째 코돈은 CUC이다.', '두 유전자에서 전사된 RNA는 염기 하나가 다르다.', '변이 유전자에서 번역된 세 번째 아미노산은 발린이다.'],
      choices: SET_A, a: 3, wide: true,
      why: '전사 가닥에 짝이 되게 RNA를 만들면 정상은 AUG CCU GAG, 변이는 AUG CCU GUG이다. 세 번째 아미노산이 글루탐산에서 발린으로 바뀐다.',
      wrong: ['ㄱ. CUC는 전사 가닥의 염기를 T만 U로 바꾸어 읽은 것이다. RNA의 코돈은 전사 가닥과 짝을 이루는 GAG이다.'] },
  ],
};
