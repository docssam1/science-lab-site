// 5-2 2단원 「열과 우리 생활」 「G-Science 실험노트」 — 교재와 따로 인쇄하는 책.
// 탐구 제목과 과정은 교재 자료(data/textbook/s52-u02.js)의 탐구에서 그대로 가져오고, 여기에는 적는 칸을 둔다.
// '?답' = 아이가 쓰는 칸(교사용에만 답이 빨간 글씨로 나온다). 그림은 결과가 보이지 않는 「하기 전 모습」만 쓴다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from '../textbook/s52-u02.shots.js';
import { FIG } from '../textbook/s52-u02.figures.js';

const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11, w: 700, fill: C.ink, ...o });
const squares = (x, y, n, gap, s) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * gap}" y="${y}" width="${s}" height="${s}" fill="#fff" stroke="${C.ink}" stroke-width=".8"/>`).join('');
const cup = (x, y, w, h, fill) => `<path d="M${x} ${y}V${y + h - 5}Q${x} ${y + h} ${x + 5} ${y + h}H${x + w - 5}Q${x + w} ${y + h} ${x + w} ${y + h - 5}V${y}" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/>${fill ? `<rect x="${x + 1.5}" y="${y + h * .3}" width="${w - 3}" height="${h * .7 - 4}" fill="${fill}"/>` : ''}`;
// 붙임딱지를 붙인 세 판을 뜨거운 물컵에 걸친 모습(색이 변하기 전)
const plateSet = () => svg(360, 138, `${cup(44, 18, 56, 114, '#f1d3b6')}${[['구리판', '#d9966b'], ['철판', '#aab0b8'], ['유리판', '#d8eef2']].map(([t, c], i) => { const y = 14 + i * 40; return `<rect x="62" y="${y}" width="230" height="22" rx="3" fill="${c}" stroke="${C.ink}" stroke-width=".8"/>${squares(108, y + 5, 7, 26, 12)}${label(328, y + 15, t)}`; }).join('')}${label(22, 80, '뜨거운', { size: 10 })}${label(22, 93, '물', { size: 10 })}`);
const plateDraw = () => svg(160, 54, `<rect x="8" y="14" width="144" height="26" rx="3" fill="#fff" stroke="${C.ink}" stroke-width="1"/>${squares(20, 20, 6, 22, 14)}`);
// 햇볕과 그늘에 같은 온도계 두 개
const therm = x => `<rect x="${x - 7}" y="34" width="14" height="76" rx="7" fill="#eef5f7" stroke="${C.ink}" stroke-width="1"/><rect x="${x - 2.5}" y="78" width="5" height="26" fill="#d8342c"/><circle cx="${x}" cy="104" r="5" fill="#d8342c"/><rect x="${x - 26}" y="112" width="52" height="10" rx="2" fill="#d9b98a" stroke="${C.ink}" stroke-width=".8"/>`;
const sunSet = () => svg(360, 142, `<circle cx="42" cy="28" r="15" fill="#f4c542"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M42 ${28 - 20}V${28 - 26}" stroke="#f4c542" stroke-width="3" stroke-linecap="round" transform="rotate(${a} 42 28)"/>`).join('')}
  ${therm(105)}${therm(268)}<path d="M218 34Q268 -4 318 34Z" fill="#2f6b4a"/><path d="M300 30V122" stroke="${C.ink}" stroke-width="2"/>${label(105, 138, '햇볕')}${label(268, 138, '그늘')}`);
// 색소의 길을 그리는 비커
const tank = () => svg(220, 124, `<path d="M30 8V88Q30 96 38 96H182Q190 96 190 88V8" fill="#fff" stroke="${C.ink}" stroke-width="1.3"/><path d="M31.5 22H188.5" stroke="#8bb3c4" stroke-width="1"/><ellipse cx="62" cy="92" rx="16" ry="3.5" fill="#7b4ba8"/>${cup(46, 98, 32, 22, '#f1d3b6')}<rect x="140" y="98" width="32" height="22" fill="#d9b98a" stroke="${C.ink}" stroke-width=".8"/>`);
// 온도 변화 꺾은선그래프 바탕
const chart = () => svg(520, 124, `${[60, 50, 40, 30, 20, 10].map((v, i) => `<path d="M46 ${12 + i * 18}H496" stroke="#d8ccb0" stroke-width=".9"/>${label(38, 16 + i * 18, v, { size: 11, anchor: 'end' })}`).join('')}${[0, 2, 4, 6, 8, 10].map((v, i) => `<path d="M${46 + i * 88} 12V102" stroke="#e6dcc4" stroke-width=".9"/>${label(46 + i * 88, 118, v, { size: 11 })}`).join('')}<path d="M46 6V102H500" fill="none" stroke="${C.ink}" stroke-width="1.3"/>${label(12, 9, '℃', { size: 11 })}${label(512, 118, '분', { size: 11 })}`);

const read = '?잰 값';

const put = shots('s52-u02', SHOTS);
const contactSet = () => {
  const p = put.fit('contact', 132, 2, 156, 164);
  const lead = (k, x, y) => { const [a, b] = p.at(k); return `<path d="M${a} ${b}L${x} ${y}" stroke="${C.ink}" stroke-width=".9" fill="none"/><circle cx="${a}" cy="${b}" r="1.7" fill="${C.ink}"/>`; };
  const name = (x, y, t, anchor, o = {}) => label(x, y, t, { size: 21, anchor, ...o }), soft = { w: 500, fill: C.soft };
  return svg(420, 170, p.g
    + lead('cold', 126, 112) + name(122, 114, '찬물', 'end') + name(122, 138, '100 mL', 'end', soft)
    + lead('warm', 296, 112) + name(300, 114, '따뜻한 물', 'start') + name(300, 138, '200 mL', 'start', soft)
    + lead('tc0', 126, 22) + name(122, 29, '온도계', 'end') + lead('tw0', 296, 22) + name(300, 29, '온도계', 'start'));
};

export const workbook = {
  unit: 's52-u02', title: 'G-Science 실험노트', lead: '예상하고, 직접 해 보고, 본 대로 적어요.',
  guide: {
    good: [['물이 따뜻하다.', '컵 속의 물은 31 ℃였다.'], ['많이 식었다.', '60 ℃이던 물이 20분 뒤에 41 ℃가 되었다.'], ['예상이 틀려서 지웠다.', '예상과 달랐다. 온도가 10분 동안 거의 변하지 않았다.']],
    meet: { title: '이 단원에서 만나는 단열 물건', fig: 'insuRow' },
    safety: ['뜨거운 물은 선생님이 준비해요. 컵과 판에 함부로 손대지 않아요.', '유리 온도계는 흔들지 않고, 책상 가운데에 눕혀 둬요.', '온도계가 깨지면 손대지 말고 바로 선생님께 말해요.', '해를 눈으로 바로 보지 않아요.'],
  },
  labs: [
    {
      lab: '손은 따뜻함을 정확하게 알까요?', short: '손의 느낌',
      tip: '두 손을 담그는 시간과 빼는 때를 똑같이 맞춰요.',
      kit: ['그릇 3개', '얼음물', '미지근한 물', '따뜻한 물', '수건'],
      safe: '따뜻한 물은 선생님이 준비하고 먼저 확인해요. 얼음물에는 오래 담그지 않아요.',
      fig: FIG.handsLab,
      predict: { q: '두 손을 함께 미지근한 물에 넣으면 두 손의 느낌은 같을까요? 까닭도 써요.', a: '같은 물이어도 두 손의 느낌이 다를 것 같아요.' },
      table: { head: ['', '왼손', '오른손'], rows: [['처음 담근 물', '?얼음물', '?따뜻한 물'], ['처음 담갔을 때 느낌', '?차가워요', '?따뜻해요'], ['미지근한 물에 넣었을 때 느낌', '?따뜻해요', '?차가워요']] },
      ask: [['같은 물인데 두 손의 느낌이 다른 까닭은 무엇인가요?', '두 손이 처음에 담겨 있던 물의 온도가 달랐기 때문이에요.'], ['따뜻하고 차가운 정도를 정확하게 나타내려면 어떻게 해야 하나요?', '온도계로 재어 ℃로 말해요.']],
      learn: '손의 느낌만으로는 정확하지 않아요. 따뜻하고 차가운 정도는 {{온도}}로 나타내요.',
    },
    {
      lab: '두 온도는 시간이 지나며 어떻게 바뀔까요?', short: '두 물의 온도 변화',
      tip: '두 온도계는 벽과 바닥에 닿지 않게 하고 같은 때에 읽어요.',
      kit: ['큰 비커, 작은 비커', '따뜻한 물 200 mL', '찬물 100 mL', '온도계 2개', '초시계'],
      safe: '따뜻한 물은 선생님이 부어 줘요. 유리 온도계로 젓지 않아요.',
      fig: contactSet,
      predict: { q: '시간이 지나면 두 물의 온도는 어떻게 바뀔까요?', a: '찬물은 올라가고 따뜻한 물은 내려가 비슷해질 것 같아요.' },
      draw: { title: '두 물의 온도를 꺾은선그래프로 그려요', boxes: [['색을 달리해서 그려요', chart]] },
      table: { head: ['시간(분)', '0', '2', '4', '6', '8', '10'], rows: [['작은 비커 ℃', read, read, read, read, read, read], ['큰 비커 ℃', read, read, read, read, read, read]] },
      ask: [['열은 어느 물에서 어느 물로 이동했나요?', '따뜻한 물에서 찬물로 이동했어요.'], ['시간이 지날수록 두 온도의 차이는 어떻게 되었나요?', '점점 작아졌어요.']],
      learn: '찬물의 온도는 {{높아지고}}, 따뜻한 물의 온도는 {{낮아져요}}.',
    },
    {
      lab: '판을 따라 열은 어떻게 퍼질까요?', short: '고체에서 열의 이동',
      tip: '세 판을 동시에 걸치고 손대지 않고 지켜봐요.',
      kit: ['구리판, 철판, 유리판', '색이 변하는 붙임딱지', '뜨거운 물컵', '받침'],
      safe: '뜨거운 물은 선생님이 준비해요. 판과 컵에는 손대지 않아요.',
      fig: plateSet,
      predict: { q: '어느 판의 색이 가장 멀리까지 변할까요? 까닭도 써요.', a: '구리판의 색이 가장 멀리까지 변할 것 같아요.' },
      draw: { title: '색이 변한 칸을 칠해요 (왼쪽이 뜨거운 물 쪽)', boxes: [['구리판', plateDraw], ['철판', plateDraw], ['유리판', plateDraw]] },
      table: { head: ['', '구리판', '철판', '유리판'], rows: [['색이 먼저 변한 곳', '?물컵 가까운 칸', '?물컵 가까운 칸', '?물컵 가까운 칸'], ['멀리까지 변한 차례', '?첫째', '?둘째', '?셋째']] },
      ask: [['열은 판의 어느 쪽에서 어느 쪽으로 이동했나요?', '뜨거운 물에 닿은 곳에서 먼 곳으로 이동했어요.'], ['냄비 바닥은 금속, 손잡이는 플라스틱으로 만드는 까닭은 무엇인가요?', '바닥은 열을 빨리 전하고, 손잡이는 늦게 전해야 하기 때문이에요.']],
      learn: '고체에서 열이 고체를 따라 이동하는 것을 {{전도}}라고 해요.',
    },
    {
      lab: '색소를 넣으면 물의 흐름이 보일까요?', short: '액체에서 열의 이동',
      tip: '비커 옆에 눈높이를 맞추고 흰 종이를 뒤에 대요.',
      kit: ['큰 비커', '물', '색소', '따뜻한 물이 든 컵', '받침', '흰 종이'],
      safe: '따뜻한 물컵은 선생님이 놓아요. 큰 비커는 건드리지 않아요.',
      fig: FIG.dyeQ,
      predict: { q: '색소 아래에 따뜻한 물컵을 놓으면 색소는 어떻게 움직일까요?', a: '데워진 곳에서 위로 올라갈 것 같아요.' },
      draw: { title: '색소가 움직인 길을 화살표로 그려요', boxes: [['옆에서 본 모습', tank]] },
      table: { head: ['때', '색소의 모습'], rows: [['컵을 놓기 전', '?바닥에 모여 있어요'], ['조금 뒤', '?위로 올라가요'], ['시간이 더 지난 뒤', '?옆으로 퍼지고 아래로 내려와요']] },
      ask: [['비커를 건드리지 않아야 하는 까닭은 무엇인가요?', '흔들려서 생긴 움직임이 섞이지 않게 하려고요.'], ['난로를 낮은 곳에 놓는 까닭은 무엇인가요?', '데워진 공기가 위로 올라가 방 전체가 고르게 데워져요.']],
      learn: '온도가 높아진 물이 {{위로}} 올라가며 열이 이동하는 것을 {{대류}}라고 해요.',
    },
    {
      lab: '햇볕과 그늘의 온도는 다를까요?', short: '햇볕과 그늘',
      tip: '두 온도계의 처음 온도가 같은지 먼저 확인해요.',
      kit: ['온도계 2개', '받침 2개', '초시계', '연필'],
      safe: '해를 눈으로 바로 보지 않아요. 더운 날에는 모자를 쓰고 물을 마셔요.',
      fig: sunSet,
      predict: { q: '10분 뒤에 어느 온도계의 온도가 더 높을까요? 까닭도 써요.', a: '햇볕을 받는 온도계가 더 높을 것 같아요.' },
      table: { head: ['', '처음', '10분 뒤'], rows: [['햇볕의 온도계 (℃)', read, read], ['그늘의 온도계 (℃)', read, read]] },
      ask: [['온도계 두 개를 바닥에 닿지 않게 받침 위에 놓는 까닭은 무엇인가요?', '바닥의 열이 전해지지 않게 해서 공평하게 견주려고요.'], ['태양의 열은 어떻게 지구까지 오나요?', '다른 물질을 거치지 않고 빛처럼 바로 와요.']],
      learn: '햇볕을 받은 곳의 온도가 더 많이 {{높아져요}}. 이렇게 열이 바로 이동하는 것을 {{복사}}라고 해요.',
    },
  ],

  own: {
    ideas: ['컵의 물질에 따라 물이 식는 정도는 어떻게 다를까?', '얼음을 감싸는 물질을 바꾸면 녹는 데 걸리는 시간은 어떻게 될까?', '컵을 감싼 종이의 색에 따라 햇볕에 둔 물의 온도는 어떻게 다를까?'],
    example: { motive: '햇볕에 세워 둔 검은 가방이 흰 가방보다 더 뜨거웠어요.', question: '컵을 감싼 종이의 색을 바꾸면 햇볕에 둔 컵 속 물의 온도는 어떻게 달라질까?', predict: '검은 종이로 감싼 컵이 더 높을 것 같아요. 검은색이 햇볕의 열을 더 많이 받기 때문이에요.', vars: ['컵을 감싼 종이의 색', '컵의 종류, 물의 양과 처음 온도, 햇볕에 두는 시간', '햇볕에 둔 뒤 물의 온도'] },
  },
};
