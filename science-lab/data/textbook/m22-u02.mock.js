// m22-u02 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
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

// 1. 셀로판 주머니 실험
const mk1 = () => {
  let o = rect(91, 40, 118, 90, '#e4eef3', '') + line(90, 40, 210, 40, { w: 1 }) + `<path d="M90 20V130H210V20" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  o += `<path d="M138 30C132 60 118 72 122 96C126 122 174 122 178 96C182 72 168 60 162 30Z" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-dasharray="6 3"/>`;
  o += line(135, 30, 165, 30, { w: 3 }) + line(150, 4, 150, 30, { w: 1 }) + L(150, 82, '녹말 용액', { size: 11 }) + L(150, 97, '+ 포도당', { size: 11 });
  o += line(178, 76, 222, 62, { w: 0.9 }) + LS(224, 62, '셀로판', { size: 11 }) + LS(224, 75, '주머니', { size: 11 });
  o += line(100, 112, 76, 112, { w: 0.9 }) + LE(73, 116, '증류수', { size: 11 });
  return svg(300, 136, o);
};

// 3. 원심 분리한 혈액
const mk3 = () => {
  let o = '';
  // 위에서부터 ㉠·㉡·㉢ 층. top 은 ㉢ 층이 시작하는 높이(피 전체는 20~143)
  const one = (x0, top, name, a, c) => {
    const mid = top - 7;
    let s = `<path d="M${x0} 20h46V${mid}h-46Z" fill="#f4e6b4"/><path d="M${x0} ${mid}h46v7h-46Z" fill="#fff"/><path d="M${x0} ${top}h46V120Q${x0 + 46} 143 ${x0 + 23} 143Q${x0} 143 ${x0} 120Z" fill="#c9675f"/>`;
    for (let y = top + 5; y < 137; y += 8) for (let x = x0 + 6; x < x0 + 43; x += 9) { const px = x + ((y - top - 5) % 16 ? 4 : 0); if (px < x0 + 43 && (y < 128 || (px > x0 + 11 && px < x0 + 36))) s += dot(px, y, 1.5); }
    s += line(x0, 20, x0 + 46, 20, { w: 1 }) + line(x0, mid, x0 + 46, mid, { w: 1.2 }) + line(x0, top, x0 + 46, top, { w: 1.2 });
    s += `<path d="M${x0 - 1} 8V120Q${x0 - 1} 144 ${x0 + 23} 144Q${x0 + 47} 144 ${x0 + 47} 120V8" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
    const tag = (y, k, v) => line(x0 + 46, y, x0 + 56, y, { w: 0.9 }) + LS(x0 + 58, y + 4, k, { size: 13 }) + LS(x0 + 73, y + 4, v, { size: 11 });
    return s + tag((20 + mid) / 2, '㉠', a) + tag(mid + 3.5, '㉡', '1 % 미만') + tag((top + 143) / 2, '㉢', c) + L(x0 + 23, 160, name, { size: 12.5 });
  };
  o += one(22, 81, '갑', '약 55 %', '약 45 %') + one(172, 103, '을', '약 70 %', '약 30 %');
  return svg(300, 164, o);
};

// 4. 네프론의 위치별 농도
const mk4 = () => {
  let o = '';
  const panel = (x0, w, dx, name, vals, max) => {
    let s = L(x0 + w / 2, 13, name, { size: 11.5 }) + line(x0, 108, x0 + w, 108, { w: 1.2 }) + line(x0, 108, x0, 24, { w: 1.2 });
    vals.forEach((v, i) => {
      const x = x0 + 5 + i * dx, h = v / max * 66;
      if (v) s += rect(x, 108 - h, 13, Math.max(h, 2), '#b9b2a2', `stroke="${INK}" stroke-width="1.1"`);
      s += L(x + 6.5, 104 - Math.max(h, v ? 2 : 0), String(v), { size: 11 }) + L(x + 6.5, 122, ['㉠', '㉡', '㉢', '㉣'][i], { size: 11.5 });
    });
    return s;
  };
  o += panel(4, 78, 19, '단백질', [7, 0, 0, 0], 7) + panel(94, 82, 20, '포도당', [0.1, 0.1, 0, 0], 0.1) + panel(188, 110, 28, '요소', [0.03, 0.03, 0.1, 2], 2);
  return svg(300, 128, o);
};

export const FIG = { mk1, mk3, mk4 };

export const MOCK = {
  label: '수능형',
  note: '수능의 자료 해석 형식으로 중학 과학 범위에서 새로 만든 문제이다.',
  toc: '자료 해석 6문항',
  items: [
    { ix: ['T04', 'observe', 3, 'core'], q: '그림과 같이 녹말 용액과 포도당의 혼합액을 넣은 셀로판 주머니를 증류수에 담갔다. 표는 30분 뒤 주머니 바깥의 물을 검사한 결과이다. ' + Q, fig: 'mk1',
      table: T(['검사', '아이오딘 반응', '베네딕트 반응(가열)'], ['바깥 물', '변화 없음', '황적색']),
      bogi: ['바깥 물에는 녹말이 나오지 않았다.', '포도당은 셀로판의 구멍을 통과할 만큼 작다.', '녹말은 소화되지 않아도 소장의 융털에서 흡수된다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 2,
      why: '바깥 물에서 아이오딘 반응은 없고 베네딕트 반응은 나타났으므로 포도당만 빠져나왔다.',
      wrong: ['ㄷ. 녹말은 분자가 커서 세포막을 지나지 못한다. 포도당으로 소화되어야 흡수된다.'], wide: true },
    { ix: ['T08', 'table', 3, 'core'], q: '표의 (가), (나)는 어떤 사람의 들숨과 날숨에 들어 있는 기체의 부피 비율을 순서 없이 나타낸 것이다. ' + Q,
      table: T(['기체(%)', '산소', '이산화 탄소', '질소', '수증기 등'], ['(가)', '16', '4', '75', '5'], ['(나)', '21', '0.04', '78', '1']),
      bogi: ['(가)는 들숨이다.', '폐에서 산소는 폐포에서 모세 혈관의 혈액으로 이동한다.', '숨을 한 번 쉴 때 500 mL를 들이마시고 500 mL를 내쉰다면, 몸속으로 흡수되는 산소는 약 25 mL이다.'],
      choices: ['ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 3,
      why: '산소가 적고 이산화 탄소가 많은 (가)가 날숨, (나)가 들숨이다. 산소의 비율이 21 %에서 16 %로 줄었으므로 500 mL의 5 %인 약 25 mL가 몸속으로 흡수된다.',
      wrong: ['ㄱ. (가)는 이산화 탄소의 비율이 높으므로 날숨이다.'], wide: true },
    { ix: ['T05', 'figure', 3, 'core'], q: '그림은 건강한 사람 갑과 어떤 사람 을의 혈액을 같은 양씩 원심 분리하여 세 층 ㉠~㉢으로 나눈 것이다. ' + Q, fig: 'mk3',
      bogi: ['㉠은 대부분 물이며 영양소와 노폐물을 운반한다.', '산소를 운반하는 혈구가 모인 층이 차지하는 비율은 을이 갑보다 크다.', '을은 갑보다 온몸의 조직 세포에 산소를 충분히 보내기 어려울 수 있다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], a: 3,
      why: '㉠은 혈장, ㉡은 백혈구와 혈소판, ㉢은 적혈구가 모인 층이다. 을은 ㉢이 약 30 %로 갑의 약 45 %보다 적으므로 산소를 운반하는 능력이 떨어진다.',
      wrong: ['ㄴ. 산소를 운반하는 적혈구가 모인 ㉢의 비율은 을이 갑보다 작다.'], wide: true },
    { ix: ['T11', 'graph', 4, 'core'], q: '그림은 네프론의 ㉠~㉣에서 잰 액체 속 단백질, 포도당, 요소의 농도(g/100 mL)이다. ㉠은 사구체의 혈액, ㉡은 보먼주머니, ㉢은 세뇨관의 중간, ㉣은 오줌이다. ' + Q, fig: 'mk4',
      bogi: ['단백질은 사구체에서 보먼주머니로 여과되지 않는다.', '포도당은 사구체에서 보먼주머니로 여과되지 않는다.', '요소의 농도가 ㉣에서 크게 높아진 것은 물이 재흡수되었기 때문이다.'],
      choices: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ'], a: 4,
      why: '단백질은 보먼주머니에 없다. 요소도 일부 재흡수되지만 물이 훨씬 많이 재흡수되어 농도가 높아진다.',
      wrong: ['ㄴ. 포도당은 ㉡에 있으므로 여과되었고, 세뇨관에서 모두 재흡수되었다.'], wide: true },
    { ix: ['T13', 'table', 4, 'core'], q: '표는 식사한 뒤 혈액이 기관 X~Z를 지나기 전과 지난 뒤에 혈액 100 mL에 든 물질의 양이다. X~Z는 폐, 콩팥, 소장 가운데 하나씩이다. ' + Q,
      table: T(['기관', '산소(mL)', '요소(mg)', '포도당(mg)'], ['X', '15 → 20', '30 → 30', '100 → 100'], ['Y', '20 → 17', '30 → 27', '100 → 100'], ['Z', '20 → 15', '30 → 30', '100 → 150']),
      bogi: ['X는 폐이다.', 'Y는 콩팥이다.', 'Z에서 흡수한 포도당은 심장을 먼저 거친 뒤 간으로 간다.'],
      choices: ['ㄱ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 1,
      why: '산소가 늘어난 X는 폐, 요소가 줄어든 Y는 콩팥, 포도당이 늘어난 Z는 소장이다.',
      wrong: ['ㄷ. 소장의 융털에서 모세 혈관으로 흡수된 포도당은 간을 거쳐 심장으로 간다.'], wide: true },
    { ix: ['T06', 'calc', 5, 'core'], q: '표는 어떤 사람이 안정할 때와 운동할 때의 맥박 수와, 좌심실이 한 번 수축할 때 내보내는 혈액의 양이다. (단, 맥박이 한 번 뛸 때 좌심실은 한 번 수축한다.) ' + Q,
      table: T(['상태', '1분 동안 맥박 수(회)', '한 번에 내보내는 양(mL)'], ['안정', '70', '70'], ['운동', '140', '100']),
      bogi: ['안정할 때 좌심실이 1분 동안 내보내는 혈액은 4.9 L이다.', '좌심실이 1분 동안 내보내는 혈액은 운동할 때가 안정할 때의 2배보다 많다.', '운동할 때는 근육 세포로 산소와 영양소가 더 많이 운반된다.'],
      choices: ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], a: 4,
      why: '안정할 때는 70 × 70 mL = 4900 mL, 운동할 때는 140 × 100 mL = 14000 mL이다. 14 L는 4.9 L의 2배보다 많으며, 흐르는 혈액이 많아지면 산소와 영양소를 더 많이 나른다.',
      wrong: [], wide: true },
  ],
};
