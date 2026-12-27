// h2-u01 「변화와 다양성」 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg, txt } from '../../textbook/figures.js';

const bogiA = ['ㄱ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const bogiB = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const bogiC = ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const bogiD = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ'];
const bogiE = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'];
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';

export const MOCK = {
  label: '수능형',
  note: '수능 통합과학의 자료 해석 형식으로 새로 만든 문제이다.',
  toc: '자료 해석 10문항',
  items: [
    { ix: ['T01', 'figure', 3, 'core'], q: `그림은 두 지역 (가), (나)의 지층과 각 층에서 나온 화석이다. 두 지역의 지층은 뒤집힌 적이 없다. ${Q}`, fig: 'mk1',
      bogi: ['(가)에서 암모나이트가 나온 지층은 (나)에서 삼엽충이 나온 지층보다 나중에 쌓였다.', '(가)에서 고사리가 나온 지층은 고생대나 중생대에 쌓였다.', '(가) 지역은 삼엽충이 나온 지층부터 화폐석이 나온 지층까지 쌓이는 동안 줄곧 바다였다.'],
      choices: bogiA, a: 1, wide: true,
      why: '삼엽충은 고생대, 암모나이트는 중생대, 화폐석은 신생대의 표준 화석이다. (가)의 고사리 지층은 삼엽충 지층과 암모나이트 지층 사이에 있으므로 고생대나 중생대에 쌓였다.',
      wrong: ['ㄷ. 고사리는 따뜻하고 습한 육지에서 살았으므로, 그 지층이 쌓일 때 (가) 지역은 육지였다.'] },

    { ix: ['T03', 'graph', 4, 'core'], q: `그림은 동물 무리 A~C의 과의 수를 지질시대에 따라 도형의 폭으로 나타낸 모식도이다. ${Q}`, fig: 'mk2',
      bogi: ['㉠ 시기에 A는 모두 사라지고, B는 과의 수가 크게 줄었다.', '㉡ 시기 뒤에 C가 크게 늘어난 것은 비워진 서식지를 차지한 것과 관련지어 설명할 수 있다.', 'B는 ㉡ 시기의 대멸종을 견디고 신생대에 번성하였다.'],
      choices: bogiD, a: 3, wide: true,
      why: 'A는 ㉠에서 끊기고 B는 ㉠에서 폭이 매우 좁아졌다가 다시 넓어진다. ㉡ 뒤에는 B가 사라지고 C의 폭이 크게 넓어진다. 대멸종으로 비워진 서식지에 살아남은 무리가 퍼져 여러 모습으로 갈라질 수 있다.',
      wrong: ['ㄷ. B는 ㉡에서 끊기므로 신생대에는 살지 않았다.'] },

    { ix: ['T17', 'graph', 3, 'core'], q: `호상 철광층은 바닷물에 녹아 있던 철 이온(Fe^{2+})이 산소와 결합하여 산화 철이 되어 가라앉아 쌓인 지층이다. 그림은 시간에 따른 대기의 산소 양과 호상 철광층이 만들어진 양을 나타낸 모식도이다. ${Q}`, fig: 'mk3',
      bogi: ['호상 철광층은 대부분 선캄브리아 시대에 만들어졌다.', 'Fe^{2+}이 산화 철의 Fe^{3+}이 될 때 전자를 얻는다.', '광합성을 하는 생물이 내놓은 산소가 바닷물 속 철을 산화시키는 데 쓰였다고 설명할 수 있다.'],
      choices: bogiE, a: 3, wide: true,
      why: '호상 철광층은 약 18억 년 전 이전에 많이 만들어졌으므로 선캄브리아 시대의 것이 대부분이다. 남세균의 광합성으로 생긴 산소가 먼저 바닷물의 철 이온을 산화시켜 산화 철로 가라앉혔다.',
      wrong: ['ㄴ. Fe^{2+}이 Fe^{3+}이 될 때는 전자 1개를 잃는다. 곧 산화된다.'] },

    { ix: ['T04', 'design', 4, 'core'], q: '다음은 중금속이 많은 광산의 흙에서도 자라는 풀을 알아보는 탐구이다. 표는 같은 종의 씨를 1000개씩 뿌려 살아남은 비율(%)이다. 이에 대한 설명으로 가장 알맞은 것은?', given: ['(가) 가까운 목초지와 광산에서 자라는 풀의 씨를 각각 받는다.', '(나) 보통 흙과 중금속이 많은 흙에 뿌린다.', '(다) (나)의 중금속 흙에서 살아남은 목초지 풀을 길러 씨를 받고 (나)를 다시 한다.'],
      table: { head: ['뿌린 씨', '보통 흙', '중금속 흙'], rows: [['목초지 풀', '92', '3'], ['광산 풀', '90', '78'], ['(다)의 씨', '90', '72']] },
      choices: ['중금속을 견디는 정도가 다른 유전 변이가 목초지의 풀 집단 안에 있었다.', '중금속을 견디는 성질은 개체가 살면서 얻은 것이라 씨에 전해지지 않는다.', '중금속 흙에서는 견디는 개체와 견디지 못하는 개체가 살아남을 확률이 같다.', '광산의 풀은 보통 흙에서는 거의 자라지 못하는 집단으로 바뀌었다.', '목초지에 중금속이 쌓여도 견디는 개체의 비율은 늘지 않는다.'],
      a: 0,
      why: '목초지 풀의 씨 가운데 3 %가 중금속 흙에서 살아남았고, 그 자손은 72 %가 살아남았다. 견디는 성질이 유전되는 변이이며 목초지 집단 안에 이미 있었다는 뜻이다.',
      wrong: ['②. (다)의 씨가 72 % 살아남았으므로 견디는 성질은 자손에게 전해진다.', '③. 3 %와 72 %, 78 %는 크게 다르다.', '④. 광산 풀의 씨는 보통 흙에서도 90 %가 살아남았다.', '⑤. 중금속이 쌓이면 견디는 개체가 더 많이 살아남아 그 비율이 늘어난다.'] },

    { ix: ['T05', 'graph', 4, 'core'], q: `다음은 구피의 반점을 알아보는 탐구이다. 반점의 수는 유전되며, 반점이 많은 수컷은 짝짓기에 유리하지만 포식자의 눈에도 잘 띈다. 같은 구피 무리를 나누어 포식자가 없는 연못 (가)와 강한 포식자가 있는 연못 (나)에 넣고 수컷의 평균 반점 수를 조사하였다. ${Q}`, fig: 'mk4',
      bogi: ['20개월일 때 수컷의 평균 반점 수는 (가)가 (나)보다 많다.', '(가)에서 반점이 많아진 것은 각 구피가 살면서 반점을 늘려 새끼에게 물려주었기 때문이다.', '20개월 뒤 (가)의 구피를 강한 포식자가 있는 연못에 옮겨 여러 세대를 기르면 평균 반점 수가 줄어들 수 있다.'],
      choices: bogiA, a: 2, wide: true,
      why: '(가)에서는 반점이 많은 수컷이 자손을 더 남기고, (나)에서는 반점이 적은 수컷이 더 많이 살아남는다. 그 결과 집단의 구성이 세대를 거치며 달라진다. 환경이 바뀌면 유리한 변이도 바뀐다.',
      wrong: ['ㄴ. 살면서 얻은 특징은 전해지지 않는다. 반점이 많은 개체의 비율이 늘어난 것이다.'] },

    { ix: ['T07', 'table', 3, 'core'], q: `표는 도로 공사로 나뉜 숲 P~R에서 공사 직후와 10년 뒤에 조사한 새의 종 수이다. P와 R은 처음의 환경과 새의 종류가 같다. ${Q}`,
      table: { head: ['숲', '넓이 (ha)', '생태 통로', '직후', '10년 뒤'], rows: [['P', '2', '없음', '20', '10'], ['Q', '20', '없음', '30', '24'], ['R', '2', '있음', '20', '16']] },
      bogi: ['통로가 없을 때 종 수가 줄어든 비율은 좁은 P가 넓은 Q보다 크다.', '넓이가 같을 때 생태 통로가 있으면 종 수가 줄어든 비율이 작다.', '넓은 숲을 도로로 잘라 좁은 조각으로 나누면 종 다양성이 낮아질 수 있다.'],
      choices: bogiA, a: 4, wide: true,
      why: '종 수가 줄어든 비율은 P 50 %, Q 20 %, R 20 %이다. 숲이 좁게 나뉠수록 살 수 있는 개체 수가 줄어 종이 사라지기 쉽고, 생태 통로는 이를 줄여 준다.' },

    { ix: ['T09', 'graph', 5, 'core'], q: `그림은 묽은 염산에 마그네슘 조각을 조금씩 넣어 모두 반응시킬 때, 반응한 마그네슘 원자 수에 따른 용액 속 이온 수를 나타낸 것이다. (가)~(다)는 H^{+}, Cl^{−}, Mg^{2+}을 순서 없이 나타낸 것이다. ${Q}`, fig: 'mk5',
      bogi: ['(가)는 반응하면서 전자를 얻는다.', '반응이 진행되어도 용액 속 전체 이온 수는 일정하다.', '마그네슘 원자 2N개가 반응했을 때 (가)와 (다)의 수는 같다.'],
      choices: bogiC, a: 2, wide: true,
      why: '수가 줄어드는 (가)는 H^{+}, 그대로인 (나)는 Cl^{−}, 늘어나는 (다)는 Mg^{2+}이다. H^{+}은 전자를 얻어 수소 기체가 된다. 마그네슘 2N개가 반응하면 H^{+}은 6N − 4N = 2N, Mg^{2+}은 2N이다.',
      wrong: ['ㄴ. H^{+} 2개가 없어질 때 Mg^{2+}은 1개 생기므로 전체 이온 수는 줄어든다(12N → 9N).'] },

    { ix: ['T13', 'figure', 5, 'core'], q: `표는 묽은 염산과 수산화 나트륨 수용액을 섞은 용액 (가), (나)의 부피이고, 그림은 (가)에 들어 있는 이온 수의 비율이다. ${Q}`, fig: 'mk6',
      table: { head: ['용액', '묽은 염산 (mL)', 'NaOH 수용액 (mL)'], rows: [['(가)', '10', '10'], ['(나)', '10', '20']] },
      bogi: ['㉠은 Cl^{−}, ㉡은 H^{+}이다.', '같은 부피에 들어 있는 전체 이온 수의 비는 염산 : 수산화 나트륨 수용액 = 3 : 2이다.', '(가)와 (나)를 모두 섞은 용액은 중성이다.'],
      choices: bogiA, a: 4, wide: true,
      why: '염기성이면 Na^{+}이 전체의 절반이어야 하는데 [[1/3]]이므로 (가)는 산성이다. 따라서 ㉠은 Cl^{−}([[1/2]]), ㉡은 H^{+}([[1/6]])이다. Cl^{−} : Na^{+} = 3 : 2이므로 10 mL씩에 든 이온 수의 비도 3 : 2이다. 모두 섞으면 염산 20 mL(H^{+} 6n)와 NaOH 수용액 30 mL(OH^{−} 6n)가 되어 중성이다.' },

    { ix: ['T15', 'graph', 4, 'core'], q: `다음은 제산제의 효과를 알아보는 탐구이다. 같은 부피의 묽은 염산 두 개에 제산제 A, B를 같은 질량씩 넣고 시간에 따른 pH를 재었다. ${Q}`, fig: 'mk7',
      bogi: ['pH가 3에 이르는 데 걸린 시간은 A를 넣었을 때가 B를 넣었을 때보다 짧다.', '30분일 때 용액 속 H^{+}의 수는 A를 넣은 쪽이 B를 넣은 쪽보다 적다.', '30분일 때 B를 넣은 용액에 BTB 용액을 떨어뜨리면 파란색이 된다.'],
      choices: bogiB, a: 0, wide: true,
      why: 'A를 넣으면 약 2분 만에, B를 넣으면 10분쯤에 pH 3에 이른다. 제산제의 염기 성분이 H^{+}을 중화해 pH가 올라간다.',
      wrong: ['ㄴ. 30분일 때 pH는 B 쪽이 더 높으므로 H^{+}의 수는 B 쪽이 더 적다.', 'ㄷ. pH가 7보다 작은 산성이므로 BTB 용액은 노란색이다.'] },

    { ix: ['T16', 'table', 3, 'core'], q: `표는 변화 A~D가 일어나기 전과 후의 온도를 잰 것이다. ${Q}`,
      table: { head: ['변화', '처음 (℃)', '나중 (℃)'], rows: [['A. 질산 암모늄 + 물', '20.0', '12.4'], ['B. 염화 칼슘 + 물', '20.0', '31.5'], ['C. 탄산수소 나트륨 + 식초', '20.0', '16.8'], ['D. 묽은 염산 + NaOH 수용액', '20.0', '26.6']] },
      bogi: ['냉찜질 팩에 가장 알맞은 것은 A이다.', 'B와 D에서는 주위로 에너지가 방출된다.', 'C의 변화는 호흡처럼 주위로 에너지를 내놓는다.'],
      choices: bogiA, a: 1, wide: true,
      why: '온도가 가장 많이 내려간 A가 냉찜질 팩에 알맞다. B와 D는 온도가 올라가므로 에너지를 방출한다. D는 산과 염기의 중화 반응이다.',
      wrong: ['ㄷ. C는 온도가 내려가므로 에너지를 흡수한다. 광합성처럼 에너지를 받아들이는 쪽이다.'] },
  ],
};

// ── 그림
const L = (x, y, s, o = {}) => txt(x, y, s, { size: 12, w: 700, ...o });
const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const path = (d, { c = C.ink, w = 1.4, fill = 'none', dash = '' } = {}) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const poly = (pts, o) => path('M' + pts.map(p => `${+p[0].toFixed(1)} ${+p[1].toFixed(1)}`).join('L'), o);
const rect = (x, y, w, h, fill = 'none', { stroke = C.ink, sw = 1.2, rx = 0 } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const circle = (x, y, r, fill, { c = C.ink, w = 1.2 } = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
const head = (x, y, a, c = C.ink, s = 7) => `<path d="M${x} ${y}L${(x - s * Math.cos(a - 0.45)).toFixed(1)} ${(y - s * Math.sin(a - 0.45)).toFixed(1)}L${(x - s * Math.cos(a + 0.45)).toFixed(1)} ${(y - s * Math.sin(a + 0.45)).toFixed(1)}Z" fill="${c}"/>`;
const axes = (x0, y0, x1, y1) => line(x0, y0, x1 + 8, y0, { w: 1.4 }) + head(x1 + 10, y0, 0) + line(x0, y0, x0, y1 - 8, { w: 1.4 }) + head(x0, y1 - 10, -Math.PI / 2);
const halo = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round">${L(x, y, s, o)}</g>`;
const GRID = '#ded4bd';

// 화석 그림(가로 약 30)
const trilobite = (x, y) => {
  let o = path(`M${x - 11} ${y - 3}Q${x - 11} ${y - 13} ${x} ${y - 13}Q${x + 11} ${y - 13} ${x + 11} ${y - 3}Q${x + 9} ${y + 12} ${x} ${y + 13}Q${x - 9} ${y + 12} ${x - 11} ${y - 3}Z`, { fill: '#c9a77a' });
  o += line(x - 11, y - 3, x + 11, y - 3) + line(x - 4, y - 3, x - 3, y + 11) + line(x + 4, y - 3, x + 3, y + 11);
  for (let i = 0; i < 3; i++) o += line(x - 9 + i, y + 1 + i * 3.6, x + 9 - i, y + 1 + i * 3.6, { w: 1 });
  return o + circle(x - 5, y - 8, 1.6, C.ink) + circle(x + 5, y - 8, 1.6, C.ink);
};
const ammonite = (x, y) => {
  const pts = [];
  for (let i = 0; i <= 90; i++) { const t = i / 90 * Math.PI * 4.4, r = 1.5 + 11.5 * i / 90; pts.push([x + r * Math.cos(t), y + r * Math.sin(t)]); }
  let o = circle(x, y, 13.2, '#e3c79c') + poly(pts, { w: 1.2 });
  for (let i = 0; i < 9; i++) { const t = i / 9 * Math.PI * 2; o += line(+(x + 8 * Math.cos(t)).toFixed(1), +(y + 8 * Math.sin(t)).toFixed(1), +(x + 13 * Math.cos(t + 0.25)).toFixed(1), +(y + 13 * Math.sin(t + 0.25)).toFixed(1), { w: 0.8 }); }
  return o;
};
const fern = (x, y) => {
  let o = path(`M${x - 14} ${y + 9}Q${x} ${y + 4} ${x + 15} ${y - 11}`, { w: 1.6, c: '#3d5a2a' });
  for (let i = 0; i < 6; i++) {
    const u = i / 6, px = x - 12 + 25 * u, py = y + 8 - 17 * u, s = 9 - i;
    o += path(`M${px.toFixed(1)} ${py.toFixed(1)}q${-1} ${-s} ${s * 0.3} ${-s - 3}q${s * 0.6} ${s * 0.5} ${-s * 0.3} ${s + 3}Z`, { w: 0.8, fill: '#8fae6a', c: '#3d5a2a' });
    o += path(`M${px.toFixed(1)} ${py.toFixed(1)}q${s} ${-1} ${s + 3} ${s * 0.3}q${-s * 0.5} ${s * 0.6} ${-s - 3} ${-s * 0.3}Z`, { w: 0.8, fill: '#8fae6a', c: '#3d5a2a' });
  }
  return o;
};
const nummulite = (x, y) => circle(x, y, 12, '#d9c39a') + circle(x, y, 8, 'none', { w: 0.9 }) + circle(x, y, 4, 'none', { w: 0.9 }) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const t = i * Math.PI / 4; return line(+(x + 4 * Math.cos(t)).toFixed(1), +(y + 4 * Math.sin(t)).toFixed(1), +(x + 12 * Math.cos(t + 0.3)).toFixed(1), +(y + 12 * Math.sin(t + 0.3)).toFixed(1), { w: 0.8 }); }).join('');

function mk1() {
  const ROCK = [['#f4ecd8', 'dot'], ['#e6dcc4', 'dash'], ['#efe6cc', 'none'], ['#d9cfb8', 'brick']];
  const tex = (x, y, w, h, kind) => {
    let o = '';
    if (kind === 'dot') for (let i = 0; i < 14; i++) o += circle(x + 8 + (i * 37) % (w - 14), y + 6 + (i * 13) % (h - 10), 1, '#8a7c60', { c: 'none', w: 0 });
    if (kind === 'dash') for (let i = 0; i < 9; i++) { const px = x + 6 + (i * 41) % (w - 20), py = y + 7 + (i * 11) % (h - 11); o += line(px, py, px + 9, py, { c: '#8a7c60', w: 1 }); }
    if (kind === 'brick') { o += line(x, y + h / 2, x + w, y + h / 2, { c: '#9c8e70', w: 0.9 }); for (let i = 1; i < 4; i++) o += line(x + i * w / 4, y, x + i * w / 4, y + h / 2, { c: '#9c8e70', w: 0.9 }) + line(x + i * w / 4 - w / 8, y + h / 2, x + i * w / 4 - w / 8, y + h, { c: '#9c8e70', w: 0.9 }); }
    return o;
  };
  const column = (x, title, layers) => {
    let o = L(x + 62, 14, title, { size: 13 });
    layers.forEach(([name, draw, rock], i) => {
      const y = 22 + i * 40, [fill, kind] = ROCK[rock];
      o += rect(x, y, 124, 40, fill) + tex(x, y, 124, 40, kind) + draw(x + 30, y + 20) + halo(x + 84, y + 25, name, { size: 12.5 });
    });
    return o;
  };
  return svg(320, 188, column(14, '(가)', [['화폐석', nummulite, 0], ['암모나이트', ammonite, 1], ['고사리', fern, 2], ['삼엽충', trilobite, 3]])
    + column(182, '(나)', [['화폐석', nummulite, 0], ['암모나이트', ammonite, 1], ['삼엽충', trilobite, 3]])
    + L(244, 164, '아래 지층은', { size: 11, w: 600 }) + L(244, 178, '조사하지 못함', { size: 11, w: 600 }));
}

function mk2() {
  // 아래가 오래된 시대. 고생대 210→112, 중생대 112→52, 신생대 52→14
  let o = rect(46, 14, 270, 196, '#fff', { stroke: GRID, sw: 1 });
  o += L(23, 36, '신생대', { size: 11.5 }) + L(23, 86, '중생대', { size: 11.5 }) + L(23, 165, '고생대', { size: 11.5 });
  o += line(2, 52, 316, 52, { dash: '6 4', w: 1.3 }) + line(2, 112, 316, 112, { dash: '6 4', w: 1.3 });
  const spindle = (cx, pts, fill) => path('M' + pts.map(([y, w]) => `${cx - w} ${y}`).join('L') + 'L' + pts.slice().reverse().map(([y, w]) => `${cx + w} ${y}`).join('L') + 'Z', { fill, w: 1.4 });
  o += spindle(102, [[208, 6], [196, 30], [180, 32], [164, 20], [146, 14], [130, 8], [118, 4], [112, 2]], '#d8cfba');
  o += spindle(188, [[172, 1], [158, 12], [142, 24], [128, 18], [116, 8], [112, 3], [108, 5], [96, 26], [80, 20], [68, 30], [58, 14], [52, 2]], '#b9b2a2');
  o += spindle(270, [[108, 1], [96, 3], [80, 4], [60, 6], [52, 5], [46, 16], [36, 30], [24, 36], [16, 34]], '#efe9da');
  o += halo(102, 186, 'A', { size: 14 }) + halo(188, 145, 'B', { size: 14 }) + halo(270, 30, 'C', { size: 14 });
  o += halo(304, 126, '㉠', { size: 14 }) + halo(304, 66, '㉡', { size: 14 });
  o += L(181, 226, '과의 수(도형의 폭). 시대의 길이는 비례하지 않는다.', { size: 11, w: 600 });
  return svg(320, 232, o);
}

function mk3() {
  const X = v => 40 + (40 - v) / 40 * 256; // v: 억 년 전
  let o = L(4, 12, '대기의 산소 양(현재=100)', { anchor: 'start', size: 11.5 });
  const Y1 = v => 96 - v / 100 * 68;
  [50, 100].forEach(v => { o += line(40, Y1(v), 296, Y1(v), { c: GRID, w: 0.9 }) + L(35, Y1(v) + 4, v, { anchor: 'end', size: 11 }); });
  o += axes(40, 96, 296, 24) + L(35, 100, '0', { anchor: 'end', size: 11 });
  o += poly([[40, 0], [30, 0], [25, 0.2], [23.5, 8], [20, 9], [10, 9], [8, 12], [6, 55], [4, 95], [3, 110], [2, 85], [0, 100]].map(([t, v]) => [X(t), Y1(Math.min(v, 100))]), { w: 2.4 });
  o += L(4, 124, '호상 철광층이 만들어진 양(상댓값)', { anchor: 'start', size: 11.5 });
  o += axes(40, 196, 296, 136);
  [[38, 18], [35, 24], [32, 28], [29, 40], [26, 54], [23, 36], [20, 30], [17, 10]].forEach(([t, h]) => { o += rect(X(t) - 7, 196 - h, 14, h, '#8c6a58', { sw: 1 }); });
  [40, 30, 20, 10, 0].forEach(t => { o += line(X(t), 196, X(t), 200) + L(X(t), 213, t === 0 ? '현재' : t, { size: 11 }) + line(X(t), 96, X(t), 100); });
  o += L(316, 228, '시간(억 년 전)', { anchor: 'end', size: 11 });
  o += line(X(5.4), 30, X(5.4), 196, { dash: '5 4' }) + halo(X(5.4) - 4, 150, '선캄브리아 시대 끝', { anchor: 'end', size: 11 });
  return svg(320, 232, o);
}

function mk4() {
  const X = m => 40 + m / 20 * 252, Y = v => 180 - v / 12 * 142;
  let o = L(4, 12, '평균 반점 수(개)', { anchor: 'start', size: 11.5 });
  [2, 4, 6, 8, 10, 12].forEach(v => { o += line(40, Y(v), 292, Y(v), { c: GRID, w: 0.9 }) + L(34, Y(v) + 4, v, { anchor: 'end', size: 11 }); });
  [0, 5, 10, 15, 20].forEach(m => { o += line(X(m), 180, X(m), 184) + L(X(m), 197, m, { size: 11 }); });
  o += axes(40, 180, 292, Y(12)) + L(316, 212, '시간(개월)', { anchor: 'end', size: 11 }) + L(34, 184, '0', { anchor: 'end', size: 11 });
  o += poly([[0, 6], [5, 7.2], [10, 8.6], [15, 9.6], [20, 10]].map(([m, v]) => [X(m), Y(v)]), { w: 2.6 });
  o += poly([[0, 6], [5, 5.3], [10, 4.6], [15, 4.2], [20, 4]].map(([m, v]) => [X(m), Y(v)]), { w: 2.6, dash: '8 4' });
  o += halo(X(14), Y(9.4) - 9, '(가) 포식자 없음', { size: 11.5 }) + halo(X(14), Y(4.3) + 20, '(나) 강한 포식자', { size: 11.5 });
  return svg(320, 216, o);
}

function mk5() {
  const X = v => 46 + v / 3 * 232, Y = v => 176 - v / 6 * 148;
  let o = L(4, 14, '용액 속 이온 수', { anchor: 'start', size: 11.5 });
  for (let v = 1; v <= 6; v++) o += line(46, Y(v), X(3), Y(v), { c: GRID, w: 0.9 }) + L(40, Y(v) + 4, `${v === 1 ? '' : v}N`, { anchor: 'end', size: 11 });
  for (let v = 1; v <= 3; v++) o += line(X(v), 176, X(v), Y(6), { c: GRID, w: 0.9 }) + L(X(v), 192, `${v === 1 ? '' : v}N`, { size: 11 });
  o += axes(46, 176, X(3), Y(6)) + L(40, 190, '0', { anchor: 'end', size: 11 });
  o += line(X(0), Y(6), X(3), Y(0), { w: 2.6 }) + line(X(0), Y(6), X(3), Y(6), { w: 2.6, dash: '9 4' }) + line(X(0), Y(0), X(3), Y(3), { w: 2.6, dash: '2 4' });
  o += halo(X(0.62), Y(4.75) + 16, '(가)', { size: 12.5 }) + halo(X(1.5), Y(6) - 7, '(나)', { size: 12.5 }) + halo(X(2.72), Y(2.72) - 10, '(다)', { size: 12.5 });
  o += L(316, 210, '반응한 마그네슘 원자 수', { anchor: 'end', size: 11 });
  return svg(320, 214, o);
}

function mk6() {
  const cx = 130, cy = 78, r = 64;
  const P = f => [+(cx + r * Math.sin(f * 2 * Math.PI)).toFixed(1), +(cy - r * Math.cos(f * 2 * Math.PI)).toFixed(1)];
  const slice = (a, b, fill) => { const [x0, y0] = P(a), [x1, y1] = P(b); return path(`M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${x1} ${y1}Z`, { fill, w: 1.4 }); };
  const at = (f, k) => [+(cx + r * k * Math.sin(f * 2 * Math.PI)).toFixed(1), +(cy - r * k * Math.cos(f * 2 * Math.PI)).toFixed(1)];
  let o = slice(0, 1 / 2, '#d9d2c0') + slice(1 / 2, 5 / 6, '#fff') + slice(5 / 6, 1, '#a89f8c');
  const tag = (f, k, a, b) => { const [x, y] = at(f, k); return halo(x, y - 2, a, { size: 14 }) + halo(x, y + 14, b, { size: 11.5 }); };
  o += tag(0.25, 0.56, '㉠', '1/2') + tag(2 / 3, 0.56, 'Na⁺', '1/3') + tag(11 / 12, 0.66, '㉡', '1/6');
  o += L(262, 76, '(가)의', { size: 12.5 }) + L(262, 94, '이온 수 비율', { size: 12.5 });
  return svg(320, 150, o);
}

function mk7() {
  const X = m => 40 + m / 30 * 252, Y = v => 172 - (v - 1) / 6 * 148;
  let o = L(8, 14, 'pH', { anchor: 'start', size: 12 });
  for (let v = 1; v <= 7; v++) o += line(40, Y(v), 292, Y(v), { c: GRID, w: 0.9 }) + L(34, Y(v) + 4, v, { anchor: 'end', size: 11 });
  [0, 5, 10, 15, 20, 25, 30].forEach(m => { o += line(X(m), 172, X(m), Y(7), { c: GRID, w: 0.7 }) + L(X(m), 188, m, { size: 11 }); });
  o += axes(40, 172, 292, Y(7));
  o += poly([[0, 1.5], [1, 2.5], [2, 3.3], [3, 3.7], [5, 4], [10, 4.1], [20, 4.1], [30, 4.1]].map(([m, v]) => [X(m), Y(v)]), { w: 2.6 });
  o += poly([[0, 1.5], [5, 2.2], [10, 3], [15, 3.6], [20, 4.2], [25, 4.6], [30, 4.8]].map(([m, v]) => [X(m), Y(v)]), { w: 2.6, dash: '8 4' });
  o += halo(X(6), Y(4.1) - 8, 'A', { size: 13 }) + halo(X(27), Y(4.75) - 9, 'B', { size: 13 });
  o += L(316, 206, '시간(분)', { anchor: 'end', size: 11 });
  return svg(320, 210, o);
}

export const FIG = { mk1, mk2, mk3, mk4, mk5, mk6, mk7 };
