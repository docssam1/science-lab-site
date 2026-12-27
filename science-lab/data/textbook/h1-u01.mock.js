// h1-u01 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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
const tri = (x, y, ux, uy, len = 7, half = 3.6) =>
  `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${INK}"/>`;
const arr = (x1, y1, x2, y2, { w = 1.6, both = false } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(both ? x1 + ux * 5 : x1, both ? y1 + uy * 5 : y1, x2 - ux * 5, y2 - uy * 5, { w }) + tri(x2, y2, ux, uy) + (both ? tri(x1, y1, -ux, -uy) : '');
};
const P10 = e => `10<tspan dy="-4.5" font-size="74%">${String(e).replace('-', '−')}</tspan><tspan dy="4.5">&#8203;</tspan>`;
// 그래프 틀
const graph = ({ x0, y0, x1, y1, xa, xb, ya, yb, xt = [], yt = [], xname = '', yname = '', minor = [] }) => {
  const X = v => x0 + (v - xa) / (xb - xa) * (x1 - x0), Y = v => y1 - (v - ya) / (yb - ya) * (y1 - y0);
  let g = '';
  for (const v of minor) g += line(x0, Y(v), x1, Y(v), { c: '#eee8da', w: 0.7 });
  for (const [v, t] of xt) g += line(X(v), y1, X(v), y0, { c: GRID, w: 0.8 }) + line(X(v), y1, X(v), y1 + 3, { w: 1 }) + (t !== '' ? L(X(v), y1 + 15, t, { size: 11, w: 600 }) : '');
  for (const [v, t] of yt) g += line(x0, Y(v), x1, Y(v), { c: GRID, w: 0.8 }) + line(x0 - 3, Y(v), x0, Y(v), { w: 1 }) + (t !== '' ? LE(x0 - 6, Y(v) + 4, t, { size: 11, w: 600 }) : '');
  g += line(x0, y1, x1 + 6, y1, { w: 1.3 }) + line(x0, y1, x0, y0 - 6, { w: 1.3 });
  if (xname) g += LE(x1 + 6, y1 + 30, xname, { size: 11 });
  if (yname) g += LS(2, y0 - 12, yname, { size: 11 });
  return { g, X, Y };
};

// 1. 관찰 도구가 구별할 수 있는 크기
const mk1 = () => {
  const X = e => 24 + (e + 10) / 8 * 252;
  let o = '';
  const bar = (lim, y, t) => line(X(lim), y - 6, X(lim), y + 6, { w: 1.8 }) + arr(X(lim), y, 292, y, { w: 2.2 }) + LE(290, y - 7, t, { size: 11 });
  o += bar(Math.log10(2e-10), 20, '전자 현미경: 약 0.2 nm 이상');
  o += bar(Math.log10(2e-7), 46, '광학 현미경: 약 0.2 μm 이상');
  o += bar(-4, 72, '맨눈: 약 0.1 mm 이상');
  o += line(14, 132, 286, 132, { w: 1.4 }) + tri(292, 132, 1, 0);
  for (let e = -10; e <= -2; e++) o += line(X(e), 132, X(e), 137, { w: 1 });
  for (const e of [-10, -8, -6, -4, -2]) o += L(X(e), 151, P10(e), { size: 12 });
  o += LE(294, 166, '크기(m)', { size: 11 });
  const obj = (e, y, t, anchor = 'middle', dx = 0) => line(X(e), y + 3, X(e), 132, { w: 0.9, c: SOFT, dash: '3 2' }) + dot(X(e), 132, 3.2) + L(X(e) + dx, y, t, { size: 11, anchor });
  o += obj(Math.log10(2e-9), 116, 'DNA 굵기 2 nm');
  o += obj(-7, 98, '바이러스 100 nm');
  o += obj(Math.log10(8e-6), 116, '적혈구 8 μm');
  o += obj(Math.log10(5e-4), 98, '모래알 0.5 mm');
  return svg(300, 170, o);
};

// 2. 항공 레이저 측량
const mk2 = () => {
  const G = graph({ x0: 34, y0: 34, x1: 280, y1: 176, xa: 0, xb: 500, ya: 0, yb: 4.6, xt: [0, 100, 200, 300, 400, 500].map(v => [v, String(v)]), yt: [0, 1, 2, 3, 4].map(v => [v, String(v)]), xname: '수평 위치(m)', yname: '왕복 시간(μs)' });
  const d = [[0, 3.0], [100, 2.6], [200, 2.0], [300, 3.4], [400, 4.0], [500, 3.6]];
  let o = G.g + path(d.map(([x, t]) => [G.X(x), G.Y(t)]));
  d.forEach(([x, t], i) => { o += dot(G.X(x), G.Y(t)) + L(G.X(x) + (i === 0 ? 14 : 0), G.Y(t) + (t < 2.5 || i === 1 ? 17 : -8), t.toFixed(1), { size: 11 }); });
  return svg(300, 210, o);
};

// 3. 비를 받은 두 그릇
const mk3 = () => {
  let o = '';
  for (let i = 0; i < 26; i++) { const x = 18 + (i * 47) % 268, y = 8 + (i * 29) % 46; o += line(x, y, x - 3, y + 9, { c: SOFT, w: 1 }); }
  const cup = (x, w, name, area) => {
    const top = 66, bot = 140, wy = bot - 33;
    return rect(x, wy, w, bot - wy, '#d9d4c8') + line(x, wy, x + w, wy, { w: 1.4 }) + path([[x, top], [x, bot], [x + w, bot], [x + w, top]], { w: 2 })
      + L(x + w / 2, 158, name, { size: 12.5, w: 800 }) + L(x + w / 2, 174, `바닥 넓이 ${area} cm²`, { size: 11 })
      + arr(x + w + 10, wy, x + w + 10, bot, { both: true, w: 1.1 }) + LS(x + w + 15, wy + 20, '30 mm', { size: 11 });
  };
  o += cup(44, 46, 'A', 100) + cup(150, 92, 'B', 400);
  return svg(300, 180, o);
};

// 4. 현미경으로 본 양파 표피 세포(눈금 막대 40 = 100 μm, 세포의 긴 쪽 80 = 200 μm)
const mk4 = () => {
  const cx = 150, cy = 104, R = 98, H = 26;
  let cells = '';
  for (let row = -4; row <= 4; row++) {
    const y = cy - H / 2 + row * H, off = ((row % 2) + 2) % 2 ? 40 : 0;
    for (let k = -3; k <= 3; k++) {
      const x = cx - 40 + off + k * 80;
      cells += rect(x, y, 80, H, '#fbf8f0', `stroke="${INK}" stroke-width="1.6"`) + circ(x + 24 + ((row + k + 8) % 3) * 14, y + H / 2, 4, '#b9b09c');
    }
  }
  let o = `<defs><clipPath id="u1mk4c">${circ(cx, cy, R, '#000')}</clipPath></defs><g clip-path="url(#u1mk4c)">${cells}</g>` + circ(cx, cy, R, 'none', `stroke="${INK}" stroke-width="3"`);
  o += rect(cx - 40, cy - H / 2, 80, H, 'none', `stroke="${INK}" stroke-width="3.6"`) + L(cx - 16, cy + 5, 'A', { size: 15, w: 800 });
  o += rect(cx - 30, 164, 60, 28, '#fff', `stroke="${INK}" stroke-width="1" rx="4"`)
    + line(cx - 20, 184, cx + 20, 184, { w: 3 }) + line(cx - 20, 179, cx - 20, 189, { w: 1.6 }) + line(cx + 20, 179, cx + 20, 189, { w: 1.6 }) + L(cx, 176, '100 μm', { size: 11 });
  return svg(300, 208, o);
};

// 5. 같은 그림을 칸의 수를 다르게 하여 저장
const mk5 = () => {
  const S = 80, top = 8;
  const panel = (x, n, name) => {
    let o = rect(x, top, S, S, '#fff', `stroke="${INK}" stroke-width="1.4"`);
    if (!n) return o + circ(x + S / 2, top + S / 2, S * 0.42, INK) + L(x + S / 2, top + S + 18, name, { size: 12, w: 800 });
    const s = S / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (Math.hypot((i + 0.5) / n - 0.5, (j + 0.5) / n - 0.5) <= 0.42) o += rect(x + i * s, top + j * s, s, s, INK);
    for (let i = 1; i < n; i++) o += line(x + i * s, top, x + i * s, top + S, { c: '#a99f8a', w: 0.8 }) + line(x, top + i * s, x + S, top + i * s, { c: '#a99f8a', w: 0.8 });
    return o + rect(x, top, S, S, 'none', `stroke="${INK}" stroke-width="1.4"`) + L(x + S / 2, top + S + 18, name, { size: 12, w: 800 });
  };
  return svg(300, 114, panel(6, 0, '원래 그림') + panel(110, 4, '(가)') + panel(214, 8, '(나)'));
};

// 6. 바다 밑 압력 센서로 잰 수위 차
const mk6 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 280, y1: 184, xa: 0, xb: 20, ya: -8, yb: 10, xt: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map(v => [v, String(v)]), yt: [-8, -4, 0, 4, 8].map(v => [v, String(v).replace('-', '−')]), xname: '시간(분)', yname: '수위 차(cm)' });
  const d = [0.2, -0.3, 0.1, 0.4, 1.2, 4.8, 8.5, 3.6, -3.9, -6.2, -1.5].map((v, i) => [2 * i, v]);
  let o = G.g;
  for (const v of [3, -3]) o += line(34, G.Y(v), 280, G.Y(v), { w: 1.3, dash: '6 3' });
  o += LS(40, G.Y(3) - 5, '경보 기준 +3 cm', { size: 11 }) + LS(40, G.Y(-3) + 14, '경보 기준 −3 cm', { size: 11 });
  o += path(d.map(([x, v]) => [G.X(x), G.Y(v)])) + d.map(([x, v]) => dot(G.X(x), G.Y(v))).join('');
  return svg(300, 218, o);
};

// 7. 별의 밝기 변화
const mk7 = () => {
  const G = graph({ x0: 44, y0: 30, x1: 280, y1: 140, xa: 0, xb: 16, ya: 98.5, yb: 100.3, xt: [0, 2, 4, 6, 8, 10, 12, 14, 16].map(v => [v, String(v)]), yt: [[99, '99.0'], [99.5, '99.5'], [100, '100.0']], xname: '시간(일)', yname: '별의 밝기(%)' });
  const pts = [[0, 100]];
  for (const t of [2, 8, 14]) pts.push([t - 0.4, 100], [t - 0.2, 99], [t + 0.2, 99], [t + 0.4, 100]);
  pts.push([16, 100]);
  return svg(300, 174, G.g + path(pts.map(([x, v]) => [G.X(x), G.Y(v)]), { w: 2.2 }));
};

// 8. 탐사선과 지구
const mk8 = () => {
  let o = circ(34, 46, 20, '#d9d4c8', `stroke="${INK}" stroke-width="1.6"`) + `<ellipse cx="34" cy="46" rx="8.5" ry="20" fill="none" stroke="${INK}" stroke-width="1"/>` + line(14, 46, 54, 46, { w: 1 }) + line(17, 36, 51, 36, { w: 1 }) + line(17, 56, 51, 56, { w: 1 }) + L(34, 84, '지구', { size: 12 });
  // 탐사선: 몸체와 접시 안테나
  o += rect(252, 38, 22, 20, '#fff', `stroke="${INK}" stroke-width="1.6"`)
    + `<path d="M250 32Q232 48 250 64Z" fill="#d9d4c8" stroke="${INK}" stroke-width="1.6"/>`
    + line(274, 48, 294, 48, { w: 1.4 }) + line(294, 40, 294, 56, { w: 3 }) + L(264, 84, '탐사선', { size: 12 });
  o += arr(58, 46, 232, 46, { both: true }) + L(145, 38, '거리 30 천문단위', { size: 12, w: 800 });
  o += L(145, 66, '전파의 속력 3.0 × 10⁸ m/s', { size: 11 });
  o += rect(20, 96, 260, 42, '#fff', `rx="6" stroke="${INK}" stroke-width="1"`) + L(150, 113, '1 천문단위 = 1.5 × 10¹¹ m', { size: 11.5 }) + L(150, 130, '사진 1장 = 8 × 10⁶ 비트, 1초에 1000 비트 전송', { size: 11 });
  return svg(300, 144, o);
};

export const FIG = { mk1, mk2, mk3, mk4, mk5, mk6, mk7, mk8 };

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
    { ix: ['T01', 'figure', 3, 'core'],
      q: `그림은 여러 대상의 크기와, 맨눈·광학 현미경·전자 현미경이 모양을 구별할 수 있는 크기의 범위를 10의 거듭제곱 눈금에 나타낸 것이다. ${Q}`,
      fig: 'mk1',
      bogi: ['적혈구는 맨눈으로 구별할 수 없지만 광학 현미경으로는 구별할 수 있다.', '광학 현미경이 구별할 수 있는 가장 작은 길이는 맨눈의 [[1/500]]이다.', '지름이 100 nm인 바이러스의 모양은 광학 현미경으로 자세히 볼 수 있다.'],
      choices: SET_A, a: 2, wide: true,
      why: '적혈구(8 μm)는 0.1 mm보다 작고 0.2 μm보다 크다. 또 0.2 μm ÷ 0.1 mm = (2 × 10^{−7}) ÷ (1 × 10^{−4}) = [[1/500]]이다.',
      wrong: ['ㄷ. 100 nm = 0.1 μm는 광학 현미경이 구별할 수 있는 0.2 μm보다 작으므로 전자 현미경을 써야 한다.'] },

    { ix: ['T04', 'table', 3, 'core'],
      q: `표는 어느 하천의 두 지점 (가), (나)에서 잰 값이다. 물이 흐르는 단면은 직사각형으로 보며, 유량은 1초 동안 단면을 지나는 물의 부피(= 단면의 넓이 × 유속)이다. ${Q}`,
      table: T(['지점', '폭', '깊이', '유속'], ['(가)', '20 m', '1.5 m', '1.8 km/h'], ['(나)', '8 m', '1.0 m', '2.0 m/s']),
      bogi: ['유량은 SI의 기본량이다.', '(가)의 유속은 0.5 m/s이다.', '1분 동안 단면을 지나는 물의 부피는 (나)가 (가)보다 60 m^{3} 많다.'],
      choices: SET_B, a: 3, wide: true,
      why: '1.8 km/h = 1800 m ÷ 3600 s = 0.5 m/s이다. 유량은 (가) 20 × 1.5 × 0.5 = 15 m^{3}/s, (나) 8 × 1.0 × 2.0 = 16 m^{3}/s이므로 1분에는 900 m^{3}와 960 m^{3}이다.',
      wrong: ['ㄱ. 유량은 부피(길이를 세 번 곱한 양)를 시간으로 나눈 유도량이며 단위는 m^{3}/s이다.'] },

    { ix: ['T08', 'graph', 5, 'core'],
      q: `그림은 어느 별의 밝기를 빛 센서로 잰 기록이다. 밝기는 행성이 별 앞을 지날 때마다 줄어들며, 줄어든 비율은 별의 원 모양 겉보기 넓이 가운데 행성이 가린 넓이의 비율과 같다. 별 앞을 지나는 행성은 하나이다. ${Q}`,
      fig: 'mk7',
      bogi: ['이 행성의 공전 주기는 6일이다.', '이 행성의 지름은 별 지름의 [[1/10]]이다.', '같은 별 앞을 지름이 이 행성의 2배인 행성이 지난다면 밝기는 약 4 % 줄어든다.'],
      choices: SET_B, a: 4, wide: true,
      why: '밝기가 2일, 8일, 14일에 줄어들므로 주기는 6일이다. 밝기가 1 %(= [[1/100]]) 줄었으므로 지름의 비는 [[1/10]]이다. 지름이 2배면 가리는 넓이가 4배가 되어 약 4 % 줄어든다. 별빛의 변화(신호)를 분석하여 행성의 정보를 얻는 것이다.',
      wrong: [] },

    { ix: ['T07', 'table', 4, 'core'],
      q: `표는 시장의 저울 (가), (나)를 검사하려고 질량이 1000 g인 표준 분동을 세 번씩 올려 잰 결과이다. ${Q}`,
      table: T(['저울', '1회', '2회', '3회'], ['(가)', '1021 g', '1019 g', '1020 g'], ['(나)', '986 g', '1015 g', '999 g']),
      bogi: ['(가)는 질량을 실제보다 크게 나타낸다.', '(가)에서 1020 g으로 나타난 과일의 실제 질량은 약 1040 g이다.', '(나)는 세 값의 평균이 1000 g이지만, 한 번만 잰 값은 실제 질량과 10 g 넘게 다를 수 있다.'],
      choices: SET_C, a: 3, wide: true,
      why: '(가)는 1000 g을 늘 약 1020 g으로 나타낸다. (나)의 평균은 (986 + 1015 + 999) ÷ 3 = 1000 g이지만 986 g, 1015 g처럼 10 g 넘게 벗어난 값이 있다.',
      wrong: ['ㄴ. (가)는 약 20 g 크게 나타내므로 1020 g으로 나타난 과일의 실제 질량은 약 1000 g이다.'] },

    { ix: ['T11', 'calc', 5, 'core'],
      q: `그림은 지구에서 30 천문단위 떨어진 곳의 탐사선이 지구와 전파로 통신하는 상황이다. ${Q}`,
      fig: 'mk8',
      bogi: ['지구에서 보낸 명령이 탐사선에 닿는 데 약 4시간 10분이 걸린다.', '지구에서 명령을 보낸 순간부터 탐사선의 응답을 받기까지 약 4시간 10분이면 된다.', '탐사선이 사진 1장을 보내기 시작한 때부터 지구에서 다 받을 때까지 약 2시간 13분이 걸린다.'],
      choices: SET_A, a: 0, wide: true,
      why: '거리는 30 × 1.5 × 10^{11} = 4.5 × 10^{12} m이고, 전파가 가는 시간은 4.5 × 10^{12} ÷ (3.0 × 10^{8}) = 15,000초, 약 4시간 10분이다.',
      wrong: ['ㄴ. 명령이 가고 응답이 돌아와야 하므로 최소 약 8시간 20분이 걸린다.', 'ㄷ. 보내는 데 8,000초(약 2시간 13분), 마지막 신호가 날아오는 데 15,000초가 더 걸려 약 6시간 23분이다.'] },

    { ix: ['T09', 'figure', 4, 'core'],
      q: `그림은 흑백 그림을 (가)는 가로 4칸 × 세로 4칸, (나)는 가로 8칸 × 세로 8칸으로 나누어 저장한 것이다. 한 칸은 흰색과 검은색의 2단계(1비트)로 저장한다. ${Q}`,
      fig: 'mk5',
      bogi: ['(나)에서 저장하는 칸의 수는 (가)의 2배이다.', '(나)처럼 칸의 수를 늘리면 원래 그림의 모든 점의 밝기를 빠짐없이 저장할 수 있다.', '(가)의 각 칸을 4단계 밝기(2비트)로 저장해도 자료의 양은 (나)보다 적다.'],
      choices: SET_A, a: 1, wide: true,
      why: '(가)를 2비트로 저장하면 16 × 2 = 32비트이고, (나)는 64 × 1 = 64비트이다.',
      wrong: ['ㄱ. (가)는 16칸, (나)는 64칸이므로 4배이다.', 'ㄴ. 칸을 늘리면 원래 그림에 가까워지지만 한 칸 안의 차이는 여전히 저장되지 않는다.'] },

    { ix: ['T05', 'figure', 3, 'core'],
      q: `그림은 바닥 넓이가 다른 원통 모양 그릇 A, B를 같은 곳에 두고 같은 시간 동안 비를 받은 결과이다. 강수량은 고인 빗물의 높이(mm)로 나타낸다. ${Q}`,
      fig: 'mk3',
      bogi: ['받은 빗물의 부피는 B가 A의 4배이다.', 'B로 잰 강수량은 A로 잰 강수량의 4배이다.', '넓이 80 m^{2}의 평평한 지붕에 같은 비가 내리면 빗물의 부피는 2.4 m^{3}이다.'],
      choices: SET_B, a: 2, wide: true,
      why: '부피는 A가 100 cm^{2} × 3 cm = 300 mL, B가 400 cm^{2} × 3 cm = 1200 mL이다. 지붕에는 80 m^{2} × 0.030 m = 2.4 m^{3}이 내린다.',
      wrong: ['ㄴ. 강수량은 고인 물의 높이이므로 두 그릇에서 30 mm로 같다.'] },

    { ix: ['T06', 'figure', 3, 'core'],
      q: '그림은 현미경으로 양파의 표피를 관찰한 모습과 같은 배율의 눈금 막대이다. 세포 A의 긴 쪽 길이를 어림한 값과, 크기가 A와 같은 세포를 긴 쪽끼리 한 줄로 이어 1 cm를 채울 때 필요한 세포의 수를 옳게 짝 지은 것은?',
      fig: 'mk4',
      choices: ['100 μm, 100개', '200 μm, 50개', '200 μm, 500개', '400 μm, 25개', '400 μm, 250개'], a: 1,
      why: 'A의 긴 쪽은 100 μm 눈금 막대의 약 2배이므로 약 200 μm이다. 1 cm = 10,000 μm이므로 10,000 ÷ 200 = 50개이다.' },

    { ix: ['T02', 'graph', 4, 'core'],
      q: `다음은 항공 레이저 측량으로 지형을 조사하는 탐구이다. 해수면에서 600 m 높이를 수평으로 나는 비행기에서 바로 아래로 레이저를 쏘아, 지면에서 되돌아올 때까지의 시간을 잰 결과가 그림과 같다. 빛의 속력은 3.0 × 10^{8} m/s이다. ${Q}`,
      fig: 'mk2',
      bogi: ['조사한 여섯 지점 가운데 지면이 가장 높은 곳은 수평 위치가 200 m인 곳이다.', '수평 위치가 0 m인 곳의 지면은 해수면에서 450 m 높이에 있다.', '수평 위치가 300 m인 곳과 400 m인 곳의 지면 높이 차는 180 m이다.'],
      choices: SET_A, a: 0, wide: true,
      why: '비행기와 지면 사이의 거리는 빛의 속력 × 왕복 시간 ÷ 2이므로 1 μs마다 150 m이다. 왕복 시간이 짧을수록 지면이 높으므로 2.0 μs인 200 m 지점이 가장 높다.',
      wrong: ['ㄴ. 450 m는 비행기에서 지면까지의 거리이다. 지면의 높이는 600 − 450 = 150 m이다.', 'ㄷ. 두 지점까지의 거리는 510 m와 600 m이므로 높이 차는 90 m이다.'] },

    { ix: ['T10', 'graph', 4, 'core'],
      q: `다음은 지진 해일을 감시하는 장치에 대한 자료이다. 바다 밑의 압력 센서가 잰 값으로 예상 수위와의 차이를 2분마다 계산하여 해안의 관측소로 보내며, 차이의 크기가 3 cm 이상이면 경보를 낸다. 그림은 어느 날의 기록이다. ${Q}`,
      fig: 'mk6',
      bogi: ['처음으로 경보 기준에 이른 값은 10분에 잰 값이다.', '0분부터 10분 간격으로만 값을 뽑았다면 수위 차가 가장 컸던 값은 기록되지 않는다.', '압력 센서는 바닷물 높이의 변화에 따른 압력 변화를 전기 신호로 바꾼다.'],
      choices: SET_A, a: 4, wide: true,
      why: '8분의 값(약 1 cm)까지는 3 cm보다 작고 10분에 약 5 cm가 된다. 가장 큰 값은 12분의 값인데 0, 10, 20분만 뽑으면 빠진다. 센서는 변화를 받아 전기 신호로 바꾼다.',
      wrong: [] },
  ],
};
