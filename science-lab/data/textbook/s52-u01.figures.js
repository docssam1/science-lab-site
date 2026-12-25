// 5-2 1단원 「혼합물의 분리」 교재 그림.
// 그림은 모두 3D로 찍은 것(tools/textbook-3d/s52-u01.scenes.js)이고, 이름표와 글자만 여기서 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s52-u01.shots.js';

const put = shots('s52-u01', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${C.ink}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${C.ink}"/>`;
const go = (x1, x2, y) => `<path d="M${x1} ${y}H${x2 - 5}" stroke="${GD}" stroke-width="1.8" fill="none"/><path d="M${x2} ${y}l-7 -4.5v9z" fill="${GD}"/>`;
// 한 줄 카드. [[그림, 이름, 설명]]
const row = (list, { w = 480, h = 118, gap = 10, size = 11.5, sub = 10.4 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 34 : 21; return panel(x, 0, cw, h) + put.fit(name, x + 7, 6, cw - 14, h - foot - 9).g + txt(x + cw / 2, h - (b ? 19 : 7), a, { size, w: 700, fill: C.ink }) + (b ? txt(x + cw / 2, h - 6, b, { size: sub, w: 500, fill: C.soft }) : ''); }).join('')); };
// 화살표로 이어지는 차례 그림. [[그림, 이름]]
const steps = (list, { w = 480, h = 140, gap = 18, size = 11.5 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a], i) => { const x = i * (cw + gap); return panel(x, 0, cw, h) + put.fit(name, x + 5, 6, cw - 10, h - 30).g + label(x + cw / 2, h - 8, a, { size }) + (i < n - 1 ? go(x + cw + 2, x + cw + gap - 2, h / 2) : ''); }).join('')); };
const side = (p, k, x, y, t) => { const a = x < p.at(k)[0] ? 'end' : 'start', dx = a === 'end' ? 4 : -4; return lead(p.at(k), x + dx, y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a }); };
const named = (shot, w, h, box, list) => { const p = put.fit(shot, ...box); return svg(w, h, p.g + list.map(([k, x, y, t]) => side(p, k, x, y, t)).join('')); };
const marked = (shot, w, h, box, list) => { const p = put.fit(shot, ...box); return svg(w, h, p.g + list.map(([k, x, y, t]) => lead(p.at(k), x + (x < p.at(k)[0] ? 9 : -9), y) + tag(x, y, t)).join('')); };
const one = (shot, w, h) => svg(w, h, put.fit(shot, 4, 3, w - 8, h - 6).g);

// 단원 정리 칸의 작은 그림(글자 없음)
const pics = list => svg(300, 66, list.map((n, i) => panel(i * 154, 0, 146, 66) + put.fit(n, i * 154 + 6, 3, 134, 60).g).join(''));

// 거름종이 접는 차례(평면 그림)
const paperFold = () => {
  const fill = '#fffdf6', line = `stroke="#7d7260" stroke-width="1.2"`, dash = 'stroke="#7d7260" stroke-width="1" stroke-dasharray="3 2.4" fill="none"';
  const card = (i, t, body) => { const x = i * 122; return panel(x, 0, 114, 112) + `<g transform="translate(${x} 0)">${body}</g>` + label(x + 57, 104, t, { size: 11 }) + (i < 3 ? go(x + 115, x + 121, 50) : ''); };
  return svg(480, 112,
    card(0, '① 반으로 접기', `<circle cx="57" cy="48" r="34" fill="${fill}" ${line}/><path d="M23 48H91" ${dash}/>`) +
    card(1, '② 다시 반으로', `<path d="M23 32H91A34 34 0 0 1 23 32Z" fill="${fill}" ${line}/><path d="M57 32V66" ${dash}/>`) +
    card(2, '③ 한쪽을 벌리기', `<path d="M40 30H74L57 74Z" fill="${fill}" ${line}/><path d="M57 74L49 30Q57 24 66 30Z" fill="#ece5d3" ${line}/>`) +
    card(3, '④ 깔때기에 넣기', `<path d="M24 24H90L62 64V86H52V64Z" fill="#e3f0f4" stroke="#6f9aab" stroke-width="1.3"/><path d="M31 27H83L57 63Z" fill="${fill}" ${line}/><ellipse cx="57" cy="27" rx="26" ry="5" fill="#ece5d3" ${line}/>`));
};

// 네 가지 혼합물의 분리 순서도
const flow = () => {
  const cols = [['mix4', '섞인 것'], ['beads', '쇠구슬'], ['bean', '콩'], ['sand', '모래'], ['dish-salt', '소금']];
  const how = ['자석', '체', '녹여 거름', '증발'], X = [0, 101, 196, 291, 386];
  let g = '';
  cols.forEach(([s, t], i) => { g += panel(X[i], 40, 86, 86) + put.fit(s, X[i] + 6, 46, 74, 54).g + label(X[i] + 43, 118, t); });
  how.forEach((t, i) => { const x = X[i + 1] + 43; g += `<rect x="${x - 40}" y="3" width="80" height="24" rx="12" fill="#e8efe6"/>` + label(x, 19, t, { fill: GD }) + `<path d="M${x} 28V38" stroke="${GD}" stroke-width="1.6"/><path d="M${x} 40l-4 -6h8z" fill="${GD}"/>` + go(X[i] + 87, X[i + 1] - 1, 83); });
  return svg(480, 128, g);
};
// 문항용: 세로 순서도. 방법 두 곳을 ㉠ ㉡으로 둔다.
const flowAsk = () => {
  const how = ['㉠', '체', '㉡', '증발'], out = [['beads', '쇠구슬'], ['bean', '콩'], ['sand', '모래'], ['dish-salt', '소금']];
  const down = y => `<path d="M76 ${y}v11" stroke="${GD}" stroke-width="1.8"/><path d="M76 ${y + 15}l-4.5 -6h9z" fill="${GD}"/>`;
  let g = `<rect x="16" y="1" width="120" height="24" rx="4" fill="#f7f2e7"/>` + label(76, 17, '섞인 것');
  how.forEach((t, i) => { const y = 42 + i * 52, ask = i === 0 || i === 2; g += down(y - 16) + `<rect x="16" y="${y}" width="120" height="30" rx="15" fill="${ask ? '#fff' : '#e8efe6'}" ${ask ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>` + label(76, y + 19.5, t, { size: 12.5, fill: ask ? C.ink : GD }) + go(140, 168, y + 15) + panel(172, y - 6, 126, 44) + put.fit(out[i][0], 176, y - 3, 64, 38).g + label(270, y + 20, out[i][1]); });
  return svg(300, 238, g);
};

export const FIG = {
  // ── 01
  gimbapLab: () => row([['gimbap', '김밥의 단면'], ['gimbap-parts', '따로 놓은 재료']], { h: 126 }),
  mixRow: () => row([['gimbap', '김밥'], ['japgok', '잡곡'], ['saltwater', '소금물']], { h: 126 }),
  gimbapQ: () => one('gimbap', 250, 176),
  grainsLab: () => row([['bean', '콩'], ['azuki', '팥'], ['millet', '좁쌀']], { h: 116 }),
  sieveSteps: () => steps([['grains-mix', '세 가지 곡식'], ['sieve-1', '눈이 큰 체'], ['sieve-2', '눈이 작은 체']], { h: 146 }),
  grainSizeQ: () => { const p = put.fit('grain-size', 2, 2, 296, 132); return svg(300, 136, p.g + [['bean', '콩'], ['azuki', '팥'], ['millet', '좁쌀']].map(([k, t]) => txt(p.at(k)[0], p.at(k)[1] + 5, t, { size: 15, w: 700, fill: C.ink })).join('')); },
  sieveQ: () => row([['grains-mix', '혼합물'], ['sieve-big', '눈이 큰 체']], { w: 330, h: 128 }),
  sgLab: () => steps([['sandgravel', '모래와 자갈'], ['sg-sieve', '체로 치기'], ['sand', '빠져나온 것']], { h: 146 }),
  lifeSieve: () => row([['screen', '공사장의 체'], ['beach', '모래사장 청소'], ['strainer', '국수 건지기']], { h: 116 }),
  oilLab: () => row([['oilwater', '잠시 둔 모습'], ['oil-drop', '스포이트로 덜기']], { h: 156 }),
  sepSteps: () => steps([['sep-1', '(가) 층 나누기'], ['sep-2', '(나) 아래층 받기'], ['sep-3', '(다) 꼭지 잠그기']], { h: 186 }),
  oilQ: () => marked('oilwater', 240, 166, [52, 4, 150, 158], [['oil', 222, 56, '㉠'], ['water', 222, 120, '㉡']]),
  sepQ: () => one('sep-empty', 200, 176),
  sepQ3: () => row([['sep-1', '(가)'], ['sep-2', '(나)'], ['sep-3', '(다)']], { w: 330, h: 176 }),
  boomQ: () => one('boom', 330, 196),
  goldpan: () => named('goldpan', 420, 208, [46, 2, 308, 204], [['gold', 356, 190, '금 알갱이'], ['sand', 46, 32, '모래']]),

  // ── 02
  foldSteps: paperFold,
  filterMain: () => named('filter', 390, 300, [70, 4, 210, 292], [['rod', 62, 42, '유리 막대'], ['paper', 308, 156, '거름종이'], ['funnel', 62, 150, '깔때기'], ['tip', 308, 200, '깔때기 끝'], ['beaker', 62, 246, '비커'], ['stand', 62, 82, '스탠드']]),
  filterQ: () => marked('filter', 250, 240, [28, 2, 190, 236], [['paper', 228, 118, '㉠'], ['water', 228, 210, '㉡']]),
  evapMain: () => named('evap', 300, 206, [20, 2, 208, 202], [['dish', 232, 106, '증발 접시'], ['plate', 232, 178, '가열 장치'], ['salt', 232, 62, '소금']]),
  sunDry: () => { const p = put.fit('window', 10, 2, 360, 216); return svg(380, 222, p.g); },
  evapQ: () => one('dish-water', 220, 150),
  mixFour: () => named('mix4', 340, 172, [66, 2, 208, 168], [['bean', 56, 40, '콩'], ['sand', 56, 142, '모래'], ['bead', 284, 40, '쇠구슬'], ['salt', 284, 142, '소금']]),
  mixFourQ: () => one('mix4', 260, 170),
  mixsaltQ: () => one('mixsalt', 240, 140),
  flowFour: () => flow(),
  flowQ: () => flowAsk(),
  sumMix: () => pics(['japgok', 'saltwater']),
  sumSize: () => pics(['sieve-1', 'sep-2']),
  sumFilter: () => pics(['filter', 'dish-salt']),
  sumDevice: () => pics(['recycle', 'purifier']),
  recycle: () => named('recycle', 370, 188, [40, 2, 290, 184], [['drum', 290, 24, '자석 통'], ['bin', 320, 140, '철 캔'], ['pet', 40, 62, '페트병'], ['belt', 40, 138, '운반 띠']]),
  devices: () => { const cell = (shot, t, x, y, w, h) => panel(x, y, w, h) + put.fit(shot, x + 4, y + 3, w - 8, h - 23).g + label(x + w / 2, y + h - 7, t); return svg(480, 250, cell('sewage', '하수 처리 시설', 0, 0, 480, 118) + cell('desal', '바닷물 정수 장치', 0, 126, 292, 124) + cell('purifier', '공기 청정기 속', 302, 126, 178, 124)); },
  hanji: () => one('hanji', 330, 206),

  // ── 창의 탐구
  pf1: () => one('pf-1', 150, 130), pf2: () => one('pf-2', 150, 130), pf3: () => one('pf-3', 150, 130), pf4: () => one('pf-4', 150, 130),

  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    const R = [[24, '알갱이 크기', '체', true], [56, '섞이지 않는 층', '분별 깔때기', true], [96, '녹지 않는 성질', '거름', false], [128, '물만 날아감', '증발', true], [160, '자석에 붙음', '자석', false]];
    let g = label(208, 14, '이용하는 성질', { fill: C.soft, size: 11 }) + label(398, 14, '분리하는 방법', { fill: C.soft, size: 11 });
    R.forEach(([y, a, b, hide]) => { g += link(104, 106, 140, y + 13) + link(276, y + 13, 330, y + 13) + node(140, y, 136, a, B) + node(330, y, 136, b, { hide }); });
    g += `<circle cx="56" cy="106" r="50" fill="${G}"/>` + label(56, 102, '혼합물의', { fill: '#fff', size: 12.5 }) + label(56, 120, '분리', { fill: '#fff', size: 12.5 });
    return svg(480, 190, g);
  },
};
