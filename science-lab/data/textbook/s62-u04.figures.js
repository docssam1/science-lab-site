// 6-2 4단원 「과학과 나의 진로」 교재 그림.
// 모두 3D로 찍은 그림(tools/textbook-3d)과 선 그림·그래프다. 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './s62-u04.shots.js';

const put = shots('s62-u04', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', OR = '#c8622e';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 6, size = 11.5, sub = 10.4, cols = list.length } = {}) => {
  const rows = Math.ceil(list.length / cols), cw = (w - gap * (cols - 1)) / cols;
  return svg(w, rows * h + (rows - 1) * gap, list.map(([name, a, b], i) => {
    const x = (i % cols) * (cw + gap), y = Math.floor(i / cols) * (h + gap), foot = b ? 34 : a ? 21 : 0;
    return panel(x, y, cw, h) + put.fit(name, x + 3, y + 4, cw - 6, h - foot - 6).g
      + (a ? txt(x + cw / 2, y + h - (b ? 19 : 7), a, { size, w: 700, fill: C.ink }) : '') + (b ? txt(x + cw / 2, y + h - 6, b, { size: sub, w: 500, fill: C.soft }) : '');
  }).join(''));
};
const one = (name, w, h, pw = w - 8) => svg(w, h, put.fit(name, (w - pw) / 2, 2, pw, h - 4).g);
const step = (name, pw = 144) => svg(150, 82, put.fit(name, (150 - pw) / 2, 2, pw, 78).g);
// 막대그래프. [[이름, 값, 예상인지]]
const bars = (data, { max, ticks, unit, w = 320, h = 168 }) => {
  const x0 = 36, y0 = h - 24, top = 22, H = v => (y0 - top) * v / max, cw = (w - x0 - 6) / data.length;
  return svg(w, h, panel(0, 0, w, h) + label(8, 14, unit, { size: 11, anchor: 'start', fill: C.soft })
    + ticks.map(t => `<path d="M${x0} ${y0 - H(t)}H${w - 8}" stroke="#d8ceb8" stroke-width=".8"/>${label(x0 - 5, y0 - H(t) + 4, t, { size: 10.6, anchor: 'end', w: 500 })}`).join('')
    + data.map(([n, v, est], i) => { const x = x0 + cw * i + cw * 0.22, bw = cw * 0.56; return `<rect x="${x}" y="${y0 - H(v)}" width="${bw}" height="${H(v)}" rx="2" fill="${est ? '#e8d9b4' : G}" ${est ? `stroke="${OR}" stroke-width="1.2" stroke-dasharray="4 2.6"` : ''}/>${label(x + bw / 2, y0 - H(v) - 4, unit.includes('%') ? v.toFixed(1) : v)}${label(x + bw / 2, y0 + 15, n, { size: 11 })}`; }).join('')
    + `<path d="M${x0} ${y0}H${w - 8}" stroke="${C.ink}" stroke-width="1"/>`);
};

export const FIG = {
  // ── 01 미래 사회의 문제와 과학
  popGraph: () => {
    const D = [[2025, 5182], [2030, 5194], [2046, 4975], [2075, 3691]], x = v => 62 + (v - 2025) * 7.6, y = v => 140 - v * 0.0196;
    const path = (a, dash) => `<path d="M${a.map(([u, v]) => `${x(u)} ${y(v)}`).join('L')}" fill="none" stroke="${dash ? OR : G}" stroke-width="2.4" stroke-linejoin="round" ${dash ? 'stroke-dasharray="6 3.6"' : ''}/>`;
    return svg(480, 164, panel(0, 0, 480, 164) + label(8, 15, '인구(만 명)', { size: 11, anchor: 'start', fill: C.soft })
      + [0, 2000, 4000, 6000].map(t => `<path d="M46 ${y(t)}H470" stroke="#d8ceb8" stroke-width=".8"/>${label(42, y(t) + 4, t, { size: 10.6, anchor: 'end', w: 500 })}`).join('')
      + path(D.slice(0, 2)) + path(D.slice(1), true)
      + D.map(([u, v], i) => `<circle cx="${x(u)}" cy="${y(v)}" r="3.4" fill="${i < 2 ? G : OR}"/>${label(x(u) + (i === 0 ? -2 : i === 1 ? 6 : 0), y(v) - 9, v)}${label(x(u) + (i === 0 ? -8 : i === 1 ? 14 : 0), 156, u + '년', { size: 11 })}`).join('')
      + label(392, 26, '점선: 예상', { size: 11, fill: OR }));
  },
  problems: () => row([['pb-heat', '기후', ''], ['pb-food', '식량', ''], ['pb-water', '물', ''], ['pb-trash', '쓰레기', ''], ['pb-mask', '감염병', '']], { h: 108 }),
  research: () => one('research', 320, 138, 300),
  sciHelps: () => row([['sh-robot', '입는 로봇', ''], ['sh-energy', '햇빛과 바람', ''], ['sh-farm', '스마트 농장', ''], ['sh-desal', '마실 물 만들기', ''], ['sh-bag', '분해되는 봉지', '']], { h: 104, size: 11.5 }),
  discuss: () => one('discuss', 320, 140, 300),
  together: () => row([['tg-lab', '과학이 하는 일', '분해되는 플라스틱 만들기'], ['tg-sort', '사람들이 함께할 일', '바르게 나누어 버리기']], { w: 440, h: 156, gap: 8 }),
  agingQ: () => one('agingQ', 320, 112),
  worldGraphQ: () => bars([['1960년', 30], ['1990년', 53], ['2020년', 79], ['2050년(예상)', 97, true]], { max: 108, ticks: [0, 25, 50, 75, 100], unit: '세계 인구(억 명)' }),
  farmQ: () => one('farmQ', 300, 160),
  desalQ: () => { const p = put.fit('sh-desal', 4, 16, 312, 118); return svg(320, 162, `${p.g}${lead(p.at('sea'), 60, 144)}${label(60, 157, '바닷물')}${lead(p.at('clean'), 272, 144)}${label(272, 157, '마실 물')}`); },
  robotQ: () => one('robotQ', 250, 176),
  seedVault: () => { const p = put.fit('seedVault', 6, 24, 308, 172); return svg(320, 200, `${p.g}${lead(p.at('door'), 34, 78)}${label(34, 71, '입구')}${lead(p.at('room'), 240, 18)}${label(240, 13, '씨앗 방')}`); },
  // ── 02 나의 진로와 과학
  jobs: () => row([['job-cook', '요리사', ''], ['job-athlete', '운동선수', ''], ['job-creator', '크리에이터', ''], ['job-hair', '미용사', ''], ['job-painter', '화가', '']], { h: 112 }),
  baker: () => row([['bk-weigh', '① 재료 재기', ''], ['bk-rise', '② 반죽 부풀리기', ''], ['bk-oven', '③ 오븐에 굽기', ''], ['bk-pack', '④ 식혀 포장하기', '']], { h: 126, size: 11.5 }),
  dough: () => svg(220, 144, [['dough-10', 0, '10 ℃'], ['dough-30', 113, '30 ℃']].map(([n, x, t]) => panel(x, 0, 107, 144) + put.fit(n, x + 3, 4, 101, 118).g + label(x + 53.5, 137, t)).join('')),
  change: () => row([['ch-before', '전에', '논을 걸어 다니며 살펴요'], ['ch-now', '요즘', '드론으로 논을 살펴요']], { w: 420, h: 152, gap: 8 }),
  myCard: () => {
    const p = put.fit('card-pic', 16, 34, 138, 122);
    const field = (y, k, v) => `<rect x="168" y="${y}" width="296" height="36" rx="6" fill="#f3eee0"/>${label(178, y + 14, k, { size: 11, anchor: 'start', fill: G })}${label(178, y + 29, v, { size: 12, anchor: 'start', w: 600 })}`;
    return svg(480, 168, `<rect x="1.5" y="1.5" width="477" height="165" rx="10" fill="#fffdf8" stroke="${G}" stroke-width="1.6"/>${label(18, 23, '소윤이의 진로 카드', { size: 13, anchor: 'start', fill: GD })}${p.g}${field(34, '하고 싶은 일', '동물원의 사육사')}${field(76, '관련된 과학', '동물의 몸과 먹이, 먹이의 양 재기')}${field(118, '지금 할 일', '어항의 물 온도를 날마다 적기')}`);
  },
  grillQ: () => one('grillQ', 250, 188),
  studioQ: () => one('studioQ', 300, 186),
  droneQ: () => one('droneQ', 320, 176),
  jobGraphQ: () => bars([['운동선수', 14.7], ['의사', 6.0], ['크리에이터', 4.5], ['교사', 4.2], ['요리사', 4.1]], { max: 17, ticks: [0, 5, 10, 15], unit: '비율(%)' }),
  vest: () => { const p = put.fit('vest', 76, 6, 128, 168); return svg(300, 180, `${panel(0, 0, 300, 180)}${p.g}${lead(p.at('device'), 222, 58)}${label(226, 62, '측정 장치', { anchor: 'start' })}`); },
  // ── 창의 탐구
  make1: () => step('make1'), make2: () => step('make2'), make3: () => step('make3', 120), make4: () => step('make4', 130),
  // ── 단원 정리
  helpSmall: () => row([['sh-farm', '스마트 농장', ''], ['sh-robot', '입는 로봇', ''], ['sh-energy', '햇빛과 바람', '']], { w: 300, h: 90, gap: 5 }),
  jobSmall: () => one('cook-temp', 180, 118, 150),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { cap = '', fill = '#e8efe6', color = GD, hide = false } = {}) => (cap ? label(x + w / 2, y - 4, cap, { size: 10.6, w: 500, fill: C.soft }) : '')
      + `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 188, `${link(206, 108, 170, 48)}${link(206, 108, 170, 104)}${link(206, 108, 170, 162)}${link(274, 108, 310, 48)}${link(274, 108, 310, 104)}${link(274, 108, 310, 162)}
      <circle cx="240" cy="108" r="36" fill="${G}"/>${txt(240, 104, '과학과', { size: 12, w: 700, fill: '#fff' })}${txt(240, 119, '나의 진로', { size: 12, w: 700, fill: '#fff' })}
      ${label(85, 13, '01 미래 사회의 문제와 과학', { fill: C.soft, size: 11 })}${label(395, 13, '02 나의 진로와 과학', { fill: C.soft, size: 11 })}
      ${node(0, 35, 170, '지금의 자료', { ...B, cap: '미래의 문제를 예상하는 근거', hide: true })}${node(0, 91, 170, '입는 로봇, 스마트 농장', { ...B, cap: '과학이 돕는 방법' })}${node(0, 149, 170, '사람들의 실천과 약속', { ...B, cap: '과학과 함께 필요한 것', hide: true })}
      ${node(310, 35, 170, '지식, 도구, 탐구 방법', { cap: '직업 속의 과학적 요소', hide: true })}${node(310, 91, 170, '드론, 로봇', { cap: '직업을 바꾸는 과학 기술' })}${node(310, 149, 170, '과학과 이어 설명하기', { cap: '나의 진로' })}`);
  },
};
