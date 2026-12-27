// h2-u03 「과학과 미래 사회」 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg, txt } from '../../textbook/figures.js';

const bogiA = ['ㄱ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const bogiC = ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const bogiD = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ'];
const bogiE = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'];
const bogiF = ['ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'];
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';

export const MOCK = {
  label: '수능형',
  note: '수능 통합과학의 자료 해석 형식으로 새로 만든 문제이다.',
  toc: '자료 해석 10문항',
  items: [
    { ix: ['T01', 'table', 3, 'core'], q: `다음은 병원체 X, Y를 알아보는 탐구이다. X와 Y는 세균과 바이러스를 순서 없이 나타낸 것이다. 표는 같은 수의 X, Y를 세 조건에 두고 하루 뒤에 수가 늘었는지 조사한 결과이다. ${Q}`,
      table: { head: ['조건', 'X', 'Y'], rows: [['영양 배지', '늘었다', '늘지 않았다'], ['영양 배지 + 항생제', '늘지 않았다', '늘지 않았다'], ['살아 있는 동물 세포', '늘었다', '늘었다']] },
      bogi: ['X는 세포로 이루어진 생물이다.', 'Y는 영양분만 있으면 스스로 물질대사를 하여 늘어난다.', 'Y가 일으키는 감염병은 이 항생제로 치료하기 어렵다.'],
      choices: bogiC, a: 2, wide: true,
      why: '영양분만 있는 배지에서 늘어난 X는 세균, 살아 있는 세포 안에서만 늘어난 Y는 바이러스이다. 항생제는 세균에 작용하며 바이러스에는 작용하지 않는다.',
      wrong: ['ㄴ. Y는 영양 배지에서 늘지 않았다. 바이러스는 살아 있는 세포의 도움을 받아야 늘어난다.'] },

    { ix: ['T02', 'graph', 5, 'core'], q: '다음은 세 사람의 시료로 핵산 검사를 한 결과이다. 증폭 주기를 한 번 거칠 때마다 찾는 핵산의 양은 2배가 되며, 형광의 세기가 기준선에 이를 때의 핵산 양은 시료마다 같다. 이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?', fig: 'mk2',
      bogi: ['처음 시료에 들어 있던 찾는 핵산의 양은 A가 B보다 많다.', '처음 시료에 들어 있던 찾는 핵산의 양은 A가 B의 약 8배이다.', 'C를 낸 사람은 병원체에 감염되지 않은 것이 확실하다.'],
      choices: bogiA, a: 1, wide: true,
      why: '기준선에 이르는 주기는 A가 18, B가 21이다. A가 3주기 먼저 이르므로 처음 양은 2 × 2 × 2 = 8배이다.',
      wrong: ['ㄷ. 시료를 잘못 뜨거나 감염 초기라 핵산이 아주 적으면 감염되어도 음성이 나올 수 있다.'] },

    { ix: ['T03', 'calc', 4, 'core'], q: `그림은 어느 감염병에서 백신 접종 비율에 따라 환자 한 명이 병원체를 옮기는 평균 사람 수가 달라지는 모습을, 표는 그 값을 나타낸 것이다. 새 환자 수는 옮겨 갈 때마다 앞 단계의 새 환자 수에 이 값을 곱한 만큼이라고 가정한다. ${Q}`, fig: 'mk3',
      table: { head: ['접종 비율 (%)', '0', '50', '80'], rows: [['한 명이 옮기는 평균 사람 수', '4', '2', '0.8']] },
      bogi: ['접종 비율이 0 %이면 환자 1명에서 시작해 3번 옮겨 갔을 때 새 환자는 64명이다.', '접종 비율이 50 %이면 옮겨 가도 새 환자 수는 늘지 않는다.', '접종 비율이 80 %이면 옮겨 갈수록 새 환자 수가 줄어든다.'],
      choices: bogiE, a: 3, wide: true,
      why: '0 %이면 1 → 4 → 16 → 64명이다. 80 %이면 옮길 때마다 0.8배가 되어 줄어든다. 면역을 가진 사람이 많으면 접종하지 않은 사람도 덜 걸린다.',
      wrong: ['ㄴ. 50 %이면 옮길 때마다 2배가 되어 1 → 2 → 4 → 8로 늘어난다.'] },

    { ix: ['T04', 'figure', 3, 'core'], q: `그림은 밤에 휴대 전화 위치 자료를 모아 구역별 이동 인구를 나타낸 것과, 새 심야 버스 노선의 후보 (가), (나)이다. ${Q}`, fig: 'mk4',
      bogi: ['노선이 지나는 구역의 이동 인구 합은 (가)가 (나)보다 많다.', '휴대 전화를 쓰지 않는 사람의 이동은 이 자료에 담기지 않을 수 있다.', '노선을 정하려면 누가 어디로 갔는지 이름까지 알 수 있는 자료가 있어야 한다.'],
      choices: bogiE, a: 2, wide: true,
      why: '(가)가 지나는 구역의 합은 75, (나)는 45(천 명)이다. 어디에 사람이 많이 다니는지는 누구인지 알 수 없게 한 자료로도 알 수 있다.',
      wrong: ['ㄷ. 노선을 정하는 데에는 구역별 인원이면 충분하며, 개인을 알아볼 수 없게 모아야 한다.'] },

    { ix: ['T05', 'graph', 4, 'core'], q: `그림은 초등학교 1학년, 4학년, 중학교 1학년 학생의 발 길이와 같은 독해 시험의 점수를 점으로 나타낸 것이다. ${Q}`, fig: 'mk5',
      bogi: ['조사한 학생 전체로 보면 발이 긴 학생일수록 독해 점수가 높은 경향이 있다.', '같은 학년 안에서도 발이 긴 학생일수록 독해 점수가 뚜렷하게 높다.', '학년이 발 길이와 점수에 모두 영향을 주어 둘이 관계있는 것처럼 보일 수 있다.'],
      choices: bogiD, a: 4, wide: true,
      why: '학년이 올라가면 발도 자라고 읽기 능력도 는다. 그래서 전체로는 함께 커지는 것처럼 보이지만 같은 학년 안에서는 뚜렷한 경향이 없다. 상관관계가 있다고 원인과 결과인 것은 아니다.',
      wrong: ['ㄴ. 같은 모양의 점끼리 보면 발이 길다고 점수가 높아지는 경향이 없다.'] },

    { ix: ['T06', 'graph', 4, 'core'], q: `다음은 교통 표지판을 알아보는 인공지능의 정확도를 조사한 탐구이다. 학습에는 낮에 찍은 사진만 썼다. 그림은 학습 사진 수에 따라 낮 사진과 밤 사진을 시험한 정확도이다. ${Q}`, fig: 'mk6',
      bogi: ['학습 사진을 늘리면 밤 사진의 정확도도 낮 사진만큼 높아진다.', '밤 사진의 정확도가 낮은 것은 학습 자료가 실제로 쓰는 환경을 고루 담지 못한 것과 관련이 있다.', '밤에 찍은 사진을 학습 자료에 더하고 다시 시험해 볼 필요가 있다.'],
      choices: bogiE, a: 4, wide: true,
      why: '낮 사진의 정확도는 학습 사진이 늘수록 96 %까지 높아지지만 밤 사진은 62 % 정도에 머문다. 학습에 없던 조건에서는 잘못 판단하기 쉬우므로 자료를 보태고 다시 확인해야 한다.',
      wrong: ['ㄱ. 학습 사진이 20000장이 되어도 밤 사진의 정확도는 낮 사진보다 훨씬 낮다.'] },

    { ix: ['T07', 'graph', 4, 'core'], q: `그림은 사물인터넷 장치를 단 냉장 창고의 온도와 냉각기가 켜진 때를 나타낸 것이다. 이 장치는 온도가 5 ℃가 되면 냉각기를 켜고, 2 ℃가 되면 끈다. ${Q}`, fig: 'mk7',
      bogi: ['온도가 3.5 ℃일 때 냉각기는 항상 켜져 있다.', '㉠ 구간에서 온도가 더 빠르게 오른 것은 바깥의 열이 더 많이 들어왔기 때문일 수 있다.', '켜는 온도를 4 ℃, 끄는 온도를 3 ℃로 바꾸면 냉각기를 켜고 끄는 횟수가 줄어든다.'],
      choices: bogiF, a: 0, wide: true,
      why: '㉠ 구간의 온도 그래프는 다른 때보다 가파르다. 창고 문이 열려 따뜻한 공기가 들어오는 것과 같은 일이 있었을 수 있다.',
      wrong: ['ㄱ. 3.5 ℃라도 온도가 오르는 중이면 꺼져 있고, 내려가는 중이면 켜져 있다.', 'ㄷ. 켜는 온도와 끄는 온도의 간격이 좁아지면 더 자주 켜고 끄게 된다.'] },

    { ix: ['T08', 'apply', 3, 'core'], q: `표는 기숙사의 감염병 감시 방법을 두고 나눈 토론을 정리한 것이다. ${Q}`,
      table: { head: ['구분', '내용'], rows: [['주장', '기숙사 건물마다 하수를 정기적으로 검사하자.'], ['근거 ㉠', '하수 속 병원체의 핵산은 환자가 늘기 며칠 전부터 늘었다는 조사 결과가 있다.'], ['반론 ㉡', '건물 이름이 알려지면 거기 사는 학생이 따돌림을 받을 수 있다.'], ['반박 ㉢', '결과는 보건 담당자만 보고, 건물 이름은 공개하지 않는다.']] },
      bogi: ['㉠은 조사로 확인할 수 있는 사실을 들어 주장을 뒷받침한다.', '㉡은 감염을 빨리 찾는 이익과 개인 정보 보호가 부딪칠 수 있음을 보여 준다.', '㉢은 ㉡의 걱정을 줄이는 조건을 내놓아 주장을 지키는 반박이다.'],
      choices: bogiA, a: 4, wide: true,
      why: '근거는 확인할 수 있는 자료로 주장을 받쳐 주고, 반론은 주장 때문에 생길 수 있는 문제를 짚으며, 반박은 그 문제를 줄일 방법을 내놓는다.' },

    { ix: ['T09', 'graph', 3, 'core'], q: `그림은 두 비료를 준 식물의 평균 키를 조사한 한 가지 결과를 두 그래프 (가), (나)로 나타낸 것이다. ${Q}`, fig: 'mk9',
      bogi: ['(가)와 (나)가 나타내는 평균 키의 값은 같다.', '(나)는 (가)보다 두 비료의 차이가 크게 보인다.', '(나)에서 B의 막대가 A의 3배이므로 B를 준 식물의 키는 A를 준 식물의 3배이다.'],
      choices: bogiA, a: 1, wide: true,
      why: '두 그래프 모두 A는 20.0 cm, B는 21.0 cm이다. (나)는 세로축이 19.5 cm에서 시작하여 1.0 cm의 차이가 크게 보인다. 결과를 알릴 때에는 읽는 사람이 잘못 알지 않게 나타내야 한다.',
      wrong: ['ㄷ. 세로축이 0에서 시작하지 않으므로 막대 길이의 비는 키의 비가 아니다.'] },

    { ix: ['T10', 'graph', 5, 'core'], q: `어느 감염병 접촉 알림 앱은 만난 두 사람이 모두 앱을 설치했을 때만 그 만남을 기록한다. 그림은 앱을 설치한 주민의 비율에 따라 전체 만남 가운데 기록되는 만남의 비율을 나타낸 것이다. 설치한 사람은 주민 가운데 고르게 섞여 있다. ${Q}`, fig: 'mk10',
      bogi: ['설치 비율이 60 %일 때에도 만남의 절반 이상은 기록되지 않는다.', '설치 비율이 40 %에서 80 %로 2배가 되면 기록되는 만남의 비율도 2배가 된다.', '설치 비율이 60 %를 넘으면 접촉자를 찾는 다른 조사는 하지 않아도 된다.'],
      choices: bogiA, a: 0, wide: true,
      why: '두 사람이 모두 설치해야 하므로 기록 비율은 설치 비율을 두 번 곱한 값이다. 60 %이면 0.6 × 0.6 = 36 %만 기록된다.',
      wrong: ['ㄴ. 40 %이면 16 %, 80 %이면 64 %로 4배가 된다.', 'ㄷ. 60 %이면 36 %만 기록되므로 면담 같은 다른 조사가 필요하다.'] },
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

function mk2() {
  const X = n => 46 + n / 40 * 256, Y = v => 168 - v / 100 * 138;
  let o = L(4, 14, '형광의 세기(상댓값)', { anchor: 'start', size: 11.5 });
  [50, 100].forEach(v => { o += line(46, Y(v), 302, Y(v), { c: GRID, w: 0.9 }) + L(40, Y(v) + 4, v, { anchor: 'end', size: 11 }); });
  [0, 6, 12, 18, 21, 24, 30, 36].forEach(n => { o += line(X(n), 168, X(n), 172) + L(X(n), 185, n, { size: 11 }); });
  o += axes(46, 168, 302, Y(100)) + L(40, 172, '0', { anchor: 'end', size: 11 });
  const curve = ct => Array.from({ length: 81 }, (_, i) => [X(i / 2), Y(100 / (1 + Math.exp(-(i / 2 - (ct + 1.6 * Math.log(4))) / 1.6)))]);
  o += poly(curve(18), { w: 2.6 }) + poly(curve(21), { w: 2.6, dash: '8 4' }) + poly([[X(0), Y(1.5)], [X(40), Y(1.5)]], { w: 2.6, dash: '2 4' });
  o += line(46, Y(20), 302, Y(20), { w: 1.4, c: '#c92f27', dash: '5 3' }) + halo(50, Y(20) - 6, '기준선', { anchor: 'start', size: 11 });
  [18, 21].forEach(n => { o += line(X(n), Y(20), X(n), 168, { w: 0.9, dash: '3 3' }) + circle(X(n), Y(20), 2.6, C.ink); });
  o += halo(X(18.6), Y(70), 'A', { size: 13 }) + halo(X(28.6), Y(60), 'B', { size: 13 }) + halo(X(36), Y(1.5) - 6, 'C', { size: 13 });
  o += L(316, 202, '증폭 주기(번)', { anchor: 'end', size: 11 });
  return svg(320, 206, o);
}

function mk3() {
  const person = (x, y, kind) => {
    const fill = kind === 'sick' ? '#4a4234' : '#fff';
    let o = circle(x, y - 6, 4.2, fill) + path(`M${x - 7} ${y + 8}Q${x - 7} ${y - 1} ${x} ${y - 1}Q${x + 7} ${y - 1} ${x + 7} ${y + 8}Z`, { fill, w: 1.2 });
    if (kind === 'vac') o += rect(x - 10, y - 13, 20, 24, 'none', { rx: 7, sw: 1.3 });
    return o;
  };
  const panel = (cx, title, kinds) => {
    let o = L(cx, 14, title, { size: 12 }) + person(cx, 38, 'sick');
    kinds.forEach((k, i) => {
      const x = cx - 45 + i * 30;
      if (k === 'sick') o += line(cx + (x - cx) * 0.25, 50, x, 74, { w: 1.4 }) + head(x, 76, Math.atan2(24, (x - cx) * 0.75), C.ink, 6);
      o += person(x, 92, k);
    });
    return o;
  };
  let o = panel(80, '접종 비율 0 %', ['sick', 'sick', 'sick', 'sick']) + panel(240, '접종 비율 50 %', ['sick', 'vac', 'sick', 'vac']);
  o += line(160, 6, 160, 104, { c: GRID, w: 1.2 });
  o += person(70, 124, 'sick') + L(82, 128, '환자', { anchor: 'start', size: 11 }) + person(140, 124, 'well') + L(152, 128, '건강한 사람', { anchor: 'start', size: 11 }) + person(236, 124, 'vac') + L(251, 128, '접종한 사람', { anchor: 'start', size: 11 });
  return svg(320, 140, o);
}

function mk4() {
  const V = [[2, 3, 1, 4, 2], [5, 12, 14, 9, 3], [4, 6, 15, 11, 8], [1, 2, 3, 5, 10]];
  const W = 56, H = 44, x0 = 20, y0 = 8;
  const cx = c => x0 + c * W + W / 2, cy = r => y0 + r * H + H / 2;
  let o = '';
  V.forEach((row, r) => row.forEach((v, c) => { o += rect(x0 + c * W, y0 + r * H, W, H, v >= 11 ? '#b9ae93' : v >= 7 ? '#d3cab2' : v >= 4 ? '#e9e3d2' : '#fbf9f3', { sw: 0.9, stroke: '#8a7c60' }); }));
  const route = (cells, dy, st) => poly(cells.map(([r, c]) => [cx(c), cy(r) + dy]), st);
  o += route([[1, 0], [1, 1], [1, 2], [2, 2], [2, 3], [2, 4], [3, 4]], 8, { w: 3 });
  o += route([[1, 0], [0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4]], -2, { w: 2.6, dash: '6 5' });
  V.forEach((row, r) => row.forEach((v, c) => { o += halo(x0 + c * W + 14, y0 + r * H + 16, v, { size: 12 }); }));
  [[1, 0, '출발'], [3, 4, '도착']].forEach(([r, c, n]) => { o += circle(cx(c), cy(r) + 4, 6, '#fff', { w: 2 }) + halo(cx(c), cy(r) + 21, n, { size: 11 }); });
  o += line(24, 200, 56, 200, { w: 3 }) + L(62, 204, '(가)', { anchor: 'start', size: 11.5 }) + line(98, 200, 130, 200, { w: 2.6, dash: '6 5' }) + L(136, 204, '(나)', { anchor: 'start', size: 11.5 });
  o += L(300, 204, '칸의 수: 이동 인구(천 명)', { anchor: 'end', size: 11 });
  return svg(320, 212, o);
}

function mk5() {
  const X = v => 46 + (v - 17) / 11 * 256, Y = v => 184 - v / 100 * 148;
  let o = L(4, 14, '독해 점수(점)', { anchor: 'start', size: 11.5 });
  [20, 40, 60, 80, 100].forEach(v => { o += line(46, Y(v), 302, Y(v), { c: GRID, w: 0.9 }) + L(40, Y(v) + 4, v, { anchor: 'end', size: 11 }); });
  [18, 20, 22, 24, 26].forEach(v => { o += line(X(v), 184, X(v), 188) + L(X(v), 201, v, { size: 11 }); });
  o += axes(46, 184, 302, Y(100)) + L(40, 188, '0', { anchor: 'end', size: 11 });
  const off = [[-1, 6], [-0.6, -7], [0, 1], [0.6, 8], [1, -5], [-0.3, 3], [0.3, -3], [0, -8], [-1, -2], [1, 4]];
  const shapes = [
    (x, y) => circle(x, y, 3.6, '#fff', { w: 1.6 }),
    (x, y) => path(`M${x} ${y - 4.5}L${x + 4.5} ${y + 3.5}L${x - 4.5} ${y + 3.5}Z`, { fill: '#8a7c60', w: 1.2 }),
    (x, y) => rect(x - 3.6, y - 3.6, 7.2, 7.2, C.ink),
  ];
  [[19, 40], [22, 60], [25, 77]].forEach(([mx, my], g) => off.forEach(([dx, dy]) => { o += shapes[g](+X(mx + dx).toFixed(1), +Y(my + dy).toFixed(1)); }));
  o += shapes[0](62, 34) + L(70, 38, '초1', { anchor: 'start', size: 11 }) + shapes[1](102, 34) + L(110, 38, '초4', { anchor: 'start', size: 11 }) + shapes[2](142, 34) + L(150, 38, '중1', { anchor: 'start', size: 11 });
  o += L(316, 218, '발 길이(cm)', { anchor: 'end', size: 11 });
  return svg(320, 222, o);
}

function mk6() {
  const X = v => 46 + v / 20 * 250, Y = v => 172 - (v - 40) / 60 * 142;
  let o = L(4, 14, '정확도(%)', { anchor: 'start', size: 11.5 });
  [40, 60, 80, 100].forEach(v => { o += line(46, Y(v), 296, Y(v), { c: GRID, w: 0.9 }) + L(40, Y(v) + 4, v, { anchor: 'end', size: 11 }); });
  [1, 5, 10, 15, 20].forEach(v => { o += line(X(v), 172, X(v), 176) + L(X(v), 189, v, { size: 11 }); });
  o += axes(46, 172, 296, Y(100));
  const day = [[1, 70], [2, 80], [5, 89], [10, 94], [20, 96]], night = [[1, 55], [2, 58], [5, 61], [10, 62], [20, 62]];
  o += poly(day.map(([x, y]) => [X(x), Y(y)]), { w: 2.6 }) + poly(night.map(([x, y]) => [X(x), Y(y)]), { w: 2.6, dash: '8 4' });
  day.forEach(([x, y]) => { o += circle(X(x), Y(y), 3, C.ink); });
  night.forEach(([x, y]) => { o += circle(X(x), Y(y), 3, '#fff', { w: 1.6 }); });
  o += halo(X(14), Y(95) + 20, '낮 사진', { size: 11.5 }) + halo(X(14), Y(62) - 9, '밤 사진', { size: 11.5 });
  o += L(316, 206, '학습 사진 수(천 장)', { anchor: 'end', size: 11 });
  return svg(320, 210, o);
}

function mk7() {
  const X = t => 46 + t / 46 * 256, Y = v => 150 - (v - 1) / 5 * 120;
  let o = L(4, 14, '온도(℃)', { anchor: 'start', size: 11.5 });
  [1, 2, 3, 4, 5, 6].forEach(v => { o += line(46, Y(v), 302, Y(v), { c: GRID, w: 0.9 }) + L(40, Y(v) + 4, v, { anchor: 'end', size: 11 }); });
  [2, 5].forEach(v => { o += line(46, Y(v), 302, Y(v), { dash: '5 4', w: 1.1 }); });
  o += axes(46, 150, 302, Y(6));
  o += poly([[0, 3], [8, 5], [14, 2], [26, 5], [32, 2], [37, 5], [44, 2], [46, 2.5]].map(([t, v]) => [X(t), Y(v)]), { w: 2.6 });
  o += line(X(32), Y(2), X(32), 150, { w: 1, dash: '3 3' }) + line(X(37), Y(5), X(37), 150, { w: 1, dash: '3 3' });
  o += halo(X(34.5), Y(5) - 8, '㉠', { size: 13 });
  o += line(X(32), Y(5) - 3, X(37), Y(5) - 3, { w: 1.4 });
  o += L(40, 170, '냉각기', { anchor: 'end', size: 11 }) + rect(46, 160, 256, 14, '#fff', { sw: 1 });
  [[8, 14], [26, 32], [37, 44]].forEach(([a, b]) => { o += rect(+X(a).toFixed(1), 160, +(X(b) - X(a)).toFixed(1), 14, '#6b6150') + L(+((X(a) + X(b)) / 2).toFixed(1), 171, '켜짐', { size: 11, fill: '#fff' }); });
  o += L(316, 192, '시간', { anchor: 'end', size: 11 });
  return svg(320, 196, o);
}

function mk9() {
  const panel = (x0, name, lo, hi, ticks) => {
    const Y = v => 156 - (v - lo) / (hi - lo) * 116;
    let o = L(x0 + 58, 14, name, { size: 12.5 }) + L(x0 - 26, 30, '키(cm)', { anchor: 'start', size: 11 });
    ticks.forEach(v => { o += line(x0, Y(v), x0 + 116, Y(v), { c: GRID, w: 0.9 }) + L(x0 - 5, Y(v) + 4, lo > 0 ? v.toFixed(1) : v, { anchor: 'end', size: 11 }); });
    [['A', 20], ['B', 21]].forEach(([n, v], i) => {
      const x = x0 + 18 + i * 54;
      o += rect(x, +Y(v).toFixed(1), 28, +(156 - Y(v)).toFixed(1), i ? '#8a7c60' : '#e3dccb') + L(x + 14, +Y(v).toFixed(1) - 5, v.toFixed(1), { size: 11 }) + L(x + 14, 171, n, { size: 12 });
    });
    return o + line(x0, 156, x0 + 120, 156, { w: 1.4 }) + line(x0, 156, x0, 36, { w: 1.4 });
  };
  return svg(320, 190, panel(30, '(가)', 0, 24, [0, 8, 16, 24]) + panel(192, '(나)', 19.5, 21.5, [19.5, 20, 20.5, 21, 21.5]) + L(160, 187, '비료', { size: 11 }));
}

function mk10() {
  const X = v => 46 + v / 100 * 250, Y = v => 178 - v / 100 * 148;
  let o = L(4, 14, '기록되는 만남의 비율(%)', { anchor: 'start', size: 11.5 });
  [20, 40, 60, 80, 100].forEach(v => {
    o += line(46, Y(v), 296, Y(v), { c: GRID, w: 0.9 }) + L(40, Y(v) + 4, v, { anchor: 'end', size: 11 });
    o += line(X(v), 178, X(v), Y(100), { c: GRID, w: 0.9 }) + L(X(v), 194, v, { size: 11 });
  });
  o += axes(46, 178, 296, Y(100)) + L(40, 182, '0', { anchor: 'end', size: 11 });
  o += poly(Array.from({ length: 51 }, (_, i) => [X(i * 2), Y((i * 2) ** 2 / 100)]), { w: 2.8 });
  o += L(316, 212, '앱을 설치한 주민의 비율(%)', { anchor: 'end', size: 11 });
  return svg(320, 216, o);
}

export const FIG = { mk2, mk3, mk4, mk5, mk6, mk7, mk9, mk10 };
