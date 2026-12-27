// m22-u01 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 얼룩무늬 잎의 일부를 알루미늄 박으로 가린 모습
const mk1 = () => {
  let o = `<path d="M40 80C60 47.5 105 31.25 150 31.25L150 128.75C105 128.75 60 112.5 40 80Z" fill="#b7d3b4"/>`;
  o += `<path d="M40 80C80 15 220 15 260 80C220 145 80 145 40 80Z" fill="none" stroke="${INK}" stroke-width="1.8"/>` + line(150, 31, 150, 129, { w: 1 }) + line(260, 80, 290, 80, { w: 3 });
  // 가린 부분: 빗금과 점선 테두리(아래 색이 보이게)
  for (let x = 30; x < 270; x += 12) { const a = Math.max(x, 30), b = Math.min(x + 56, 270); o += line(a, 136 - (a - x), b, 136 - (b - x), { c: SOFT, w: 0.7 }); }
  o += rect(30, 80, 240, 56, 'none', `stroke="${INK}" stroke-width="1.3" stroke-dasharray="6 3"`);
  o += L(100, 67, 'A', { size: 14 }) + L(200, 67, 'B', { size: 14 }) + L(100, 110, 'C', { size: 14 }) + L(200, 110, 'D', { size: 14 });
  o += L(82, 24, '초록색 부분', { size: 11 }) + L(218, 24, '흰색 부분', { size: 11 }) + L(150, 152, '빗금: 알루미늄 박으로 가린 부분', { size: 11 });
  return svg(300, 158, o);
};

// 2. 눈금실린더의 증산 실험
const mk2 = () => {
  let o = '';
  const leaf = (x, y, a) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="6" fill="#b7d3b4" stroke="${INK}" stroke-width="1.1" transform="rotate(${a} ${x} ${y})"/>`;
  for (const [i, x] of [52, 150, 248].entries()) {
    o += rect(x - 17, 66, 34, 80, '#fff', '') + rect(x - 16, 92, 32, 54, '#e4eef3', '') + rect(x - 16, 86, 32, 6, '#d9c270', `stroke="${INK}" stroke-width="0.8"`);
    o += `<path d="M${x - 17} 60V146H${x + 17}V60" fill="none" stroke="${INK}" stroke-width="1.6"/>` + rect(x - 24, 146, 48, 5, '#d9d4c8');
    for (let k = 0; k < 5; k++) o += line(x + 9, 100 + k * 9, x + 17, 100 + k * 9, { w: 0.8 });
    o += line(x, 24, x, 128, { w: 2.6, c: '#6b5a3a' });
    if (i !== 1) o += line(x, 40, x - 12, 32) + line(x, 52, x + 12, 44) + leaf(x - 22, 28, 30) + leaf(x + 22, 40, -30) + leaf(x, 20, -80) + leaf(x - 20, 50, -20);
    else o += line(x, 40, x - 12, 32, { w: 1.6 }) + line(x, 52, x + 12, 44, { w: 1.6 });
    if (i === 2) o += `<path d="M${x - 14} 62C${x - 52} 50 ${x - 40} 4 ${x} 6C${x + 40} 4 ${x + 52} 50 ${x + 14} 62Z" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 3"/>`;
    o += L(x, 166, ['(가) 잎 있음', '(나) 잎 없음', '(다) 비닐봉지'][i], { size: 11.5 });
  }
  o += line(68, 89, 84, 78, { w: 0.9 }) + LS(82, 76, '식용유', { size: 11 });
  return svg(300, 172, o);
};

// 3. 보온병 속 콩의 온도
const mk3 = () => {
  const G = graph({ x0: 34, y0: 30, x1: 250, y1: 130, xb: 4, ya: 18, yb: 32, xt: [1, 2, 3, 4], yt: [20, 22, 24, 26, 28, 30], xname: '지난 날수(일)', yname: '온도(°C)' });
  const a = [[0, 20], [1, 23], [2, 26], [3, 28], [4, 29]], b = [0, 1, 2, 3, 4].map(x => [x, 20]);
  let o = G.g + path(G.pts(a), { c: RED, w: 2.6 }) + path(G.pts(b), { c: BLU, w: 2.6, dash: '7 4' }) + a.map(([x, y]) => dot(G.X(x), G.Y(y), 3, RED)).join('') + b.map(([x, y]) => rect(G.X(x) - 3, G.Y(y) - 3, 6, 6, BLU, '')).join('');
  o += LS(G.X(4) + 9, G.Y(29) + 4, '(가)', { fill: RED }) + LS(G.X(4) + 9, G.Y(20) + 4, '(나)', { fill: BLU });
  return svg(300, 162, o);
};

// 6. 아이오딘 용액을 떨어뜨린 검정말 잎의 세포
const mk6 = () => {
  let o = '';
  const view = (cx, dark, name) => {
    let s = circ(cx, 66, 60, '#fff');
    const cell = (x, y) => rect(x, y, 44, 26, 'none', `rx="5" stroke="${INK}" stroke-width="1.1"`)
      + [[9, 8], [22, 6], [35, 9], [11, 19], [26, 19], [36, 18]].map(([a, b]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="4.6" ry="3.4" fill="${dark ? '#2f2b55' : '#ead9ab'}" stroke="${INK}" stroke-width="0.9"/>`).join('');
    for (const [dx, dy] of [[-45, -28], [1, -28], [-45, 2], [1, 2]]) s += cell(cx + dx, 66 + dy);
    return s + L(cx, 144, name, { size: 11.5 });
  };
  o += view(78, false, '㉠ 연한 갈색 알갱이') + view(222, true, '㉡ 청람색 알갱이');
  return svg(300, 150, o);
};

export const FIG = { mk1, mk2, mk3, mk6 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T02', 'design', 3, 'core'], q: '다음은 광합성에 필요한 것을 알아보는 탐구이다. 얼룩무늬 잎이 달린 화분을 어두운 곳에 하루 두었다가 그림과 같이 잎의 일부를 알루미늄 박으로 가리고 햇빛을 비추었다. 잎의 엽록소를 없앤 뒤 아이오딘 용액을 떨어뜨렸더니 A에서만 청람색이 나타났다. ' + Q, fig: 'mk1',
      bogi: ['A와 C를 비교하면 광합성에 빛이 필요함을 알 수 있다.', 'B와 D를 비교하면 광합성에 빛이 필요함을 알 수 있다.', '어두운 곳에 하루 둔 것은 잎에 있던 녹말을 없애기 위해서이다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 3,
      why: 'A와 C는 초록색 부분이고 빛을 받았는지만 다르다. 어두운 곳에 두면 잎의 녹말이 다른 곳으로 옮겨 가거나 쓰여 없어지므로, 실험 뒤에 나타난 녹말은 실험 동안 만들어진 것이다.',
      wrong: ['ㄴ. B와 D는 엽록체가 없는 흰색 부분이라 빛을 받아도 녹말이 만들어지지 않는다. 빛의 영향을 알 수 없다.'], wide: true },
    { ix: ['T06', 'table', 4, 'core'], q: '그림과 같이 크기가 비슷한 나뭇가지를 같은 양의 물이 든 눈금실린더 (가)~(다)에 꽂고 물 위에 식용유를 떨어뜨렸다. 표는 햇빛 아래에 5시간 둔 뒤 줄어든 물의 양이다. ' + Q, fig: 'mk2',
      table: T(['눈금실린더', '(가)', '(나)', '(다)'], ['줄어든 물(mL)', '8.4', '1.2', '3.1']),
      bogi: ['식용유는 물이 물 표면에서 바로 증발하는 것을 막는다.', '(가)와 (나)를 비교하면 물이 주로 잎을 통해 빠져나감을 알 수 있다.', '비닐봉지 속의 습도가 높아지면 증산 작용이 더 활발해진다.'],
      choices: ['ㄱ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: '식용유가 물 표면을 덮으므로 줄어든 물은 가지를 통해 나간 것이다. 잎이 있는 (가)에서 잎이 없는 (나)보다 물이 훨씬 많이 줄었다.',
      wrong: ['ㄷ. 잎이 있는 가지에 봉지를 씌운 (다)는 (가)보다 물이 적게 줄었다. 습도가 높으면 증산 작용이 덜 일어난다.'], wide: true },
    { ix: ['T10', 'graph', 3, 'core'], q: '그림은 보온병 (가)에는 싹 트는 콩을, (나)에는 삶은 뒤 소독한 콩을 같은 양 넣고 솜마개로 막은 다음 잰 온도이다. 실험실의 온도는 20 °C로 일정하다. ' + Q, fig: 'mk3',
      bogi: ['(가)의 온도가 오른 것은 콩이 호흡할 때 나온 에너지의 일부가 열로 방출되었기 때문이다.', '(가)의 보온병 속 산소의 양은 늘어난다.', '(나)의 콩에서는 호흡이 일어나지 않는다고 볼 수 있다.'],
      choices: ['ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: '싹 트는 콩은 호흡이 활발하여 열이 나온다. 삶은 콩은 살아 있지 않아 호흡하지 않으므로 온도가 그대로이다.',
      wrong: ['ㄴ. 호흡할 때는 산소를 쓰므로 산소의 양은 줄어든다.'], wide: true },
    { ix: ['T08', 'calc', 5, 'core'], q: '표는 식물 화분을 넣은 투명한 밀폐 용기에서 빛의 조건만 바꾸어 1시간 동안 잰 이산화 탄소의 변화량이다. (단, +는 늘어남, −는 줄어듦을 뜻한다. 식물의 호흡량은 빛의 세기와 관계없이 같고, 화분의 흙은 비닐로 감쌌다.) ' + Q,
      table: T(['빛의 조건', '빛 없음', '약한 빛', '센 빛'], ['CO_{2} 변화량(mg)', '+6', '+2', '−9']),
      bogi: ['약한 빛에서는 광합성이 일어나지 않았다.', '센 빛에서 1시간 동안 광합성에 쓰인 이산화 탄소는 15 mg이다.', '광합성량이 호흡량보다 많은 조건은 센 빛뿐이다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'], a: 4,
      why: '빛이 없을 때의 +6 mg이 호흡으로 나온 양이다. 센 빛에서는 호흡으로 나온 6 mg과 용기에서 줄어든 9 mg이 모두 광합성에 쓰여 15 mg이다. 용기의 이산화 탄소가 줄어든 것은 센 빛뿐이다.',
      wrong: ['ㄱ. 약한 빛에서는 2 mg만 늘었으므로 호흡으로 나온 6 mg 가운데 4 mg이 광합성에 쓰였다.'], wide: true },
    { ix: ['T11', 'table', 3, 'core'], q: '표는 맑은 날 어떤 식물의 잎에 든 녹말의 양과, 줄기의 체관을 흐르는 즙 속 설탕의 농도를 하루 세 번 잰 것이다. ' + Q,
      table: T(['시각', '낮 2시', '밤 8시', '새벽 4시'], ['잎의 녹말(mg/g)', '18', '12', '3'], ['체관 즙의 설탕(%)', '12', '18', '15']),
      bogi: ['낮에 만든 양분의 일부는 녹말 상태로 잎에 저장된다.', '밤에 잎의 녹말이 줄어든 것은 녹말이 그대로 체관을 따라 이동했기 때문이다.', '잎에서 만든 양분은 물관을 따라 다른 기관으로 이동한다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 0,
      why: '낮 2시에는 잎에 녹말이 많이 쌓여 있고, 밤이 되면 녹말은 줄고 체관 즙에 설탕이 많아진다.',
      wrong: ['ㄴ. 녹말은 물에 잘 녹지 않으므로 주로 설탕으로 바뀌어 이동한다.', 'ㄷ. 잎에서 만든 양분은 체관을 따라 이동한다. 물관은 뿌리에서 흡수한 물이 올라가는 길이다.'], wide: true },
    { ix: ['T01', 'observe', 4, 'core'], q: '다음은 광합성이 일어나는 곳을 알아보는 탐구이다. 처리하기 전의 검정말 잎 세포에는 초록색 알갱이인 엽록체가 있었고, 그림의 ㉠, ㉡은 (가)와 (나)의 결과를 순서 없이 나타낸 것이다. ' + Q,
      given: ['① 검정말 (가)는 햇빛이 드는 곳에, (나)는 어두운 곳에 하루 둔다.', '② 잎을 따서 에탄올에 넣고 물중탕한다.', '③ 잎에 아이오딘-아이오딘화 칼륨 용액을 떨어뜨리고 현미경으로 본다.'], fig: 'mk6',
      bogi: ['㉠은 햇빛이 드는 곳에 둔 (가)의 결과이다.', '청람색은 세포 전체가 아니라 알갱이에서 나타난다.', '이 결과로 녹말은 빛을 받은 엽록체에서 만들어짐을 알 수 있다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3,
      why: '청람색은 녹말이 있다는 뜻이며, ㉡에서 청람색은 알갱이(엽록체)에서만 보인다. 빛을 받은 (가)의 결과는 ㉡, 어두운 곳에 둔 (나)의 결과는 ㉠이다.',
      wrong: ['ㄱ. ㉠에는 청람색이 없으므로 녹말이 만들어지지 않은 (나)의 결과이다.'], wide: true },
  ],
};
