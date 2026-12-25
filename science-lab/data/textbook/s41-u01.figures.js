// 4-1 1단원 「자석의 이용」 교재 그림.
// 물체와 실험 장치는 3D로 만들어 찍은 그림(tools/textbook-3d)이고, 이름표와 화살표는 여기에서 글자로 얹는다.
// 극을 물어보는 그림에서는 답이 되는 극을 색으로도 드러내지 않는다.
import { C, svg, txt, arrow, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s41-u01.shots.js';

const put = shots('s41-u01', SHOTS);
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 10.5, w: 600, fill: C.ink, ...o });
const left = (x, y, t, o = {}) => label(x, y, t, { anchor: 'start', ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 800, fill: C.ink, anchor: 'start' });
const cap = (x, y, t, o = {}) => txt(x, y, t, { size: 12, w: 600, fill: C.soft, ...o });
// 이름표 선: 그림 안 자리에서 글자 앞까지
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.5" fill="${color}"/>`;
const pull = '#2f6b4a';
// 막대자석 두 개를 나란히. a·b는 그림 이름, gap은 사이 간격
const pair = (cx, y, k, gap, a, b) => put(a, cx - gap / 2 - 1.6 * k, y, k).g + put(b, cx + gap / 2 + 1.6 * k, y, k).g;

// 자석과 클립 사이의 틈 표시
function gapMark(p) { const [x, a] = p.at('gapT'), b = p.at('gapB')[1]; return `<path d="M${x + 13} ${a + 1.5}V${b - 1.5}M${x + 10} ${a + 1.5}h6M${x + 10} ${b - 1.5}h6" stroke="${C.nd}" stroke-width="1.1"/>${txt(x + 20, (a + b) / 2 + 3.5, '틈', { size: 9.5, w: 800, fill: C.nd, anchor: 'start' })}`; }

export const FIG = {
  kinds: () => svg(480, 116,
    `${put('bar', 58, 76, 30).g}${put('horseshoe', 158, 78, 24).g}${put('rod', 248, 77, 27).g}${put('coin', 344, 74, 36).g}${put('ring', 432, 74, 34).g}
     ${label(58, 108, '막대자석')}${label(158, 108, '말굽자석')}${label(248, 108, '둥근기둥 모양 자석')}${label(344, 108, '동전 모양 자석')}${label(432, 108, '고리 자석')}`),

  sort: () => {
    const row = (list, x0) => list.map(([n, t, k, dy = 0], i) => put(n, x0 + i * 56, 80 + dy, k).g + label(x0 + i * 56, 104, t, { size: 10 })).join('');
    return svg(480, 114, `${panel(0, 0, 232, 114, '#f8e9e1')}${panel(248, 0, 232, 114, '#f7f2e7')}
      ${txt(116, 20, '자석에 붙는 물체', { size: 11.5, w: 800, fill: C.nd })}${txt(364, 20, '자석에 붙지 않는 물체', { size: 11.5, w: 800, fill: C.soft })}
      ${row([['o-clip', '철 클립', 24, -16], ['o-nail', '철 못', 23, -16], ['o-binder', '철 집게', 24, 0], ['o-steel-can', '철 캔', 31, 2]], 32)}
      ${row([['o-glass', '유리컵', 28, 2], ['o-eraser', '지우개', 24, -10], ['o-chopsticks', '나무젓가락', 18, -16], ['o-alu-can', '알루미늄 캔', 30, 2]], 280)}`);
  },

  scissors: () => { const p = put('scissors', 104, 58, 38); return svg(250, 112, `${p.g}${lead(p.at('blade'), 186, 26)}${tag(196, 24, '㉡')}${left(209, 28, '날', { size: 13 })}${lead(p.at('handle'), 92, 102)}${tag(103, 102, '㉠')}${left(116, 106, '손잡이', { size: 13 })}`); },

  floatClip: () => { const p = put('float', 74, 176, 27); return svg(230, 190, `${p.g}${lead(p.at('mag'), 146, 50)}${left(150, 54, '자석', { size: 13 })}${gapMark(p)}${lead(p.at('clip'), 146, 112)}${left(150, 116, '철 클립', { size: 13 })}${lead(p.at('thread'), 146, 146)}${left(150, 150, '실', { size: 13 })}`); },

  floatPair: () => { const a = put('float', 116, 176, 25), b = put('float-far', 360, 176, 25), m = b.at('mag'); return svg(480, 206,
    `${panel(0, 0, 232, 206)}${panel(248, 0, 232, 206)}${mark(12, 20, '(가)')}${mark(260, 20, '(나)')}${a.g}${b.g}${gapMark(a)}
     ${cap(116, 199, '자석이 가까이 있을 때')}${cap(364, 199, '자석을 멀리 했을 때')}${arrow(m[0] + 20, m[1] + 22, m[0] + 20, m[1] - 14, { color: C.soft, width: 1.8 })}`); },

  floatSheet: () => svg(480, 196, [['paper', '종이를', 0], ['plastic', '플라스틱 판을', 162], ['glass', '유리판을', 324]].map(([n, t, x]) =>
    `${panel(x, 0, 156, 196)}${put('float-' + n, x + 72, 168, 24.5).g}${cap(x + 78, 189, t + ' 넣었을 때')}`).join('')),

  poles: () => svg(480, 156,
    `${put('pole-bar', 122, 98, 31).g}${put('pole-horseshoe', 306, 120, 26).g}${put('pole-coin', 422, 108, 32).g}
     ${label(38, 124, '많이 붙어요', { size: 10, w: 700, fill: C.nd })}${label(122, 124, '거의 안 붙어요', { size: 10, fill: C.soft })}${label(206, 124, '많이 붙어요', { size: 10, w: 700, fill: C.nd })}
     ${label(122, 148, '막대자석')}${label(306, 148, '말굽자석')}${label(422, 148, '동전 모양 자석')}`),

  barClips: () => svg(300, 104, put.fit('pole-bar', 2, 2, 296, 100).g),

  barTags: () => { const p = put('bar-plain', 130, 44, 62); return svg(260, 76, `${p.g}${[['l', '㉠'], ['m', '㉡'], ['r', '㉢']].map(([k, t]) => { const [x, y] = p.at(k); return `<line x1="${x}" y1="${y + 6}" x2="${x}" y2="54" stroke="${C.ink}" stroke-width=".9"/>${tag(x, 64, t)}`; }).join('')}`); },

  cut: () => svg(230, 94,
    `${put('bar', 115, 32, 40).g}<path d="M115 2v42" stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2"/>${arrow(115, 46, 115, 60, { color: C.soft, width: 1.8 })}
     ${put('bar-half', 68, 82, 40).g}${put('bar-half', 162, 82, 40).g}`),

  water: () => { const p = put('water', 86, 92, 30); return svg(230, 176, `${p.g}<g transform="translate(198 88)"><path d="M0 46V-40" stroke="${C.soft}" stroke-width="1.2"/><path d="M-4 -36L0 -46L4 -36z" fill="${C.nd}"/><path d="M-12 0H12" stroke="${C.soft}" stroke-width="1.2"/>
     ${txt(0, -52, '북', { size: 12, w: 800, fill: C.nd })}${txt(0, 60, '남', { size: 12, w: 800, fill: C.sd })}${txt(-20, 4, '서', { size: 10, fill: C.soft })}${txt(20, 4, '동', { size: 10, fill: C.soft })}</g>`); },

  compassBig: () => { const p = put('compass', 74, 78, 37); return svg(240, 152, `${p.g}${lead(p.at('n'), 147, 28)}${left(151, 26, '바늘의 N극', { fill: C.nd, w: 700, size: 12.5 })}${left(151, 41, '북쪽을 가리켜요', { size: 11.5, fill: C.soft })}
     ${lead(p.at('s'), 147, 122)}${left(151, 120, '바늘의 S극', { fill: C.sd, w: 700, size: 12.5 })}${left(151, 135, '남쪽을 가리켜요', { size: 11.5, fill: C.soft })}`); },

  deskLeg: () => { const p = put('desk-leg', 86, 136, 26), m = p.at('pull'); return svg(256, 150, `${p.g}${left(0, 74, '철로 된', { size: 12 })}${left(0, 89, '책상 다리', { size: 12 })}
     ${lead(p.at('thread'), 204, 50)}${left(208, 54, '실', { size: 13 })}${lead(p.at('magnet'), 204, 92)}${left(208, 96, '자석', { size: 13 })}${arrow(m[0] + 14, m[1], m[0] - 18, m[1], { color: C.nd })}`); },

  sand: () => svg(230, 150, `${put('sand', 114, 98, 35).g}${put('bar', 108, 22, 32).g}${arrow(108, 34, 108, 54, { color: C.soft })}`),

  glassCleaner: () => { const p = put('glass-cleaner', 74, 138, 30); return svg(244, 150, `${p.g}${lead(p.at('inn'), 146, 100)}${left(150, 104, '집 안쪽', { w: 700, size: 15 })}${left(150, 119, '손으로 움직여요', { size: 12.5, fill: C.soft })}
     ${lead(p.at('outt'), 146, 40)}${left(150, 42, '집 바깥쪽', { w: 700, size: 15 })}${left(150, 57, '따라 움직여요', { size: 12.5, fill: C.soft })}`); },

  pairs: () => {
    const two = (x, a, b, dir, color) => pair(x, 56, 19, dir > 0 ? 14 : 20, a, b) + arrow(x - (dir > 0 ? 34 : 14), 78, x - (dir > 0 ? 10 : 38), 78, { color, width: 2.6 }) + arrow(x + (dir > 0 ? 34 : 14), 78, x + (dir > 0 ? 10 : 38), 78, { color, width: 2.6 });
    return svg(480, 116, `${panel(0, 0, 152, 116, '#e9f0e7')}${panel(164, 0, 152, 116, '#f8e9e1')}${panel(328, 0, 152, 116, '#f8e9e1')}
     ${txt(76, 22, '다른 극끼리', { size: 11.5, w: 800, fill: pull })}${txt(240, 22, '같은 극끼리 (N극과 N극)', { size: 11, w: 800, fill: C.nd })}${txt(404, 22, '같은 극끼리 (S극과 S극)', { size: 11, w: 800, fill: C.nd })}
     ${two(76, 'bar', 'bar', 1, pull)}${two(240, 'bar-flip', 'bar', -1, C.nd)}${two(404, 'bar', 'bar-flip', -1, C.nd)}
     ${label(76, 104, '서로 끌어당겨요', { size: 11, w: 700 })}${label(240, 104, '서로 밀어 내요', { size: 11, w: 700 })}${label(404, 104, '서로 밀어 내요', { size: 11, w: 700 })}`);
  },

  roller: () => { const p = put('roller', 106, 66, 27), m = p.at('move'), l = p.at('left'); return svg(230, 108, `${p.g}${arrow(m[0] + 16, m[1] - 2, m[0] - 18, m[1] - 2, { color: C.soft, width: 1.8 })}${label(m[0] - 6, m[1] - 11, '가까이 가져가요', { size: 13, fill: C.soft })}${label(l[0] + 8, 104, '둥근 연필 위의 자석', { size: 13, fill: C.soft })}`); },

  pairChoice: () => svg(308, 100, [['(가)', 0, 0, 'bar', 'bar'], ['(나)', 157, 0, 'bar-flip', 'bar'], ['(다)', 0, 52, 'bar', 'bar-flip'], ['(라)', 157, 52, 'bar-flip', 'bar-flip']].map(([n, x, y, a, b]) => mark(x + 2, y + 30, n) + pair(x + 87, y + 31, 18, 5, a, b)).join('')),

  towers: () => svg(480, 196, [['a', '(가)', '모두 떠 있는 탑', 0], ['b', '(나)', '모두 붙은 탑', 164], ['c', '(다)', '두 군데만 뜬 탑', 328]].map(([n, m, t, x]) => {
    const p = put('tower-' + n, x + 74, 156, 31); return `${panel(x, 0, 152, 196)}${mark(x + 10, 22, m)}${p.g}${cap(x + 76, 188, t)}
      ${[1, 2, 3].filter(i => p.has('gap' + i)).map(i => { const [gx, gy] = p.at('gap' + i); return `<path d="M${gx + 5} ${gy - 5}v10" stroke="${C.nd}" stroke-width="1.6"/><path d="M${gx + 2} ${gy - 5}h6M${gx + 2} ${gy + 5}h6" stroke="${C.nd}" stroke-width="1.2"/>`; }).join('')}`; }).join('')),

  ring2: () => { const p = put('tower-two', 66, 112, 36), a = p.at('r1'), b = p.at('r0'); return svg(250, 146, `${p.g}${lead([a[0] - 12, a[1] + 9], 126, 62)}${left(130, 66, '㉠ 위 자석의 아랫면', { size: 11.5, w: 700 })}${lead([b[0] - 12, b[1] - 7], 126, 90)}${left(130, 94, '㉡ 아래 자석의 윗면', { size: 11.5, w: 700 })}`); },

  ring3: () => { const p = put('tower-three', 60, 122, 32), r = i => { const [x, y] = p.at('r' + i); return [x - 10, y - 6]; }; return svg(264, 150, `${p.g}${lead(r(2), 112, 38)}${left(116, 42, '맨 위 자석의 윗면: ( ㉡ )', { size: 11.5, w: 700 })}${lead(r(1), 112, 70)}${left(116, 74, '가운데 자석의 윗면: ( ㉠ )', { size: 11.5, w: 700 })}${lead(r(0), 112, 100, C.nd)}${left(116, 104, '맨 아래 자석의 윗면: N극', { size: 11.5, w: 700, fill: C.nd })}`); },

  ringFloat: () => svg(150, 128, put('tower-two', 70, 98, 38).g),

  unknown: () => { const a = put('bar-plain', 60, 42, 30), r = a.at('r'); return svg(230, 92, `${a.g}<line x1="${r[0]}" y1="${r[1] - 6}" x2="${r[0]}" y2="22" stroke="${C.ink}" stroke-width=".9"/>${tag(r[0], 13, '㉠')}${put('bar', 172, 42, 30).g}
     ${arrow(76, 64, 44, 64, { color: C.nd, width: 2.6 })}${label(60, 87, '밀려나요', { size: 13, w: 700, fill: C.soft })}${label(172, 70, '극을 아는 자석', { size: 13, fill: C.soft })}`); },

  compassNear: () => svg(230, 110, `${put('compass-near', 76, 50, 34).g}${label(115, 106, '막대자석의 S극을 가까이 한 모습', { size: 13, fill: C.soft })}`),

  compassAround: () => svg(480, 190, `${put.fit('compass-around', 30, 2, 340, 186).g}${left(380, 84, '바늘의 빨간 끝이', { size: 11.5, fill: C.soft })}${left(380, 101, 'N극이에요', { size: 11.5, w: 700, fill: C.nd })}`),

  life: () => svg(480, 136, [['life-case', '자석 필통', '뚜껑이 잘 닫혀요', 52, 72, 22], ['life-fridge', '냉장고 문', '문이 꼭 닫혀요', 60, 90, 15], ['life-driver', '자석 드라이버', '나사가 붙어 있어요', 57, 62, 18.5], ['clip-jar', '자석 클립 통', '클립이 쏟아지지 않아요', 52, 86, 27]].map(([n, t, d, x, y, k], i) =>
    `${panel(i * 122, 0, 114, 136)}${put(n, i * 122 + x, y, k).g}${txt(i * 122 + 57, 113, t, { size: 11, w: 800 })}${txt(i * 122 + 57, 128, d, { size: 9, w: 500, fill: C.soft })}`).join('')),

  clipHolder: () => { const p = put('clip-jar', 62, 112, 38); return svg(230, 134, `${p.g}${lead(p.at('rim'), 146, 36)}${left(150, 34, '구멍 둘레에', { size: 12.5 })}${left(150, 50, '자석이 있어요', { size: 12.5 })}`); },

  recycle: () => { const p = put.fit('recycle', 20, 2, 350, 172), k = p.at('belt'); return svg(480, 196, `${p.g}${lead(p.at('magnet'), 290, 24)}${left(294, 28, '큰 자석', { size: 11.5, w: 800 })}${lead(p.at('steel'), 118, 50)}${label(114, 42, '자석에 붙은 철 캔', { anchor: 'end', w: 700, fill: C.nd })}
     ${arrow(k[0] - 6, 186, k[0] + 52, 186, { color: C.soft, width: 1.8 })}${left(k[0] + 58, 190, '벨트가 움직이는 방향', { size: 11, fill: C.soft })}${left(382, 128, '벨트 끝에서 떨어진', { size: 11, w: 700, fill: C.soft })}${left(382, 141, '알루미늄 캔', { size: 11, w: 700, fill: C.soft })}`); },

  maglev: () => { const p = put('maglev', 196, 148, 32); return svg(480, 176, `${p.g}${lead(p.at('tmag'), 400, 72)}${left(404, 76, '열차의 자석', { w: 700 })}${lead(p.at('gap'), 34, 58, C.nd)}${left(8, 52, '떠 있는 틈', { w: 700, fill: C.nd })}${left(404, 108, '선로의 자석', { w: 700 })}${lead(p.at('rmag'), 400, 104)}`); },

  make1: () => svg(150, 104, put.fit('make1', 8, 3, 134, 98).g),
  make2: () => svg(150, 104, put.fit('make2', 8, 3, 134, 98).g),
  make3: () => svg(150, 104, put.fit('make3', 3, 2, 144, 100).g),
  make4: () => svg(150, 104, `${put.fit('make4', 22, 2, 110, 100).g}${arrow(104, 24, 92, 40, { color: C.soft, width: 1.4 })}`),

  // 개념 지도. blank가 true면 가운데 낱말 몇 개를 빈칸으로 둔다.
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, fill, color = C.ink, hide = false) =>
      `<rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13" fill="${hide ? '#fff' : fill}" stroke="${hide ? C.ink : 'none'}" stroke-width="1" stroke-dasharray="${hide ? '3 2' : ''}"/>${hide && !answer ? '' : txt(x, y + 4, t, { size: 10.5, w: 700, fill: hide ? '#c8322b' : color })}`;
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${C.line}" stroke-width="1.6"/>`;
    return svg(480, 190,
      `${link(240, 95, 110, 40)}${link(240, 95, 110, 95)}${link(240, 95, 110, 150)}${link(240, 95, 370, 40)}${link(240, 95, 370, 95)}${link(240, 95, 370, 150)}
       <circle cx="240" cy="95" r="34" fill="#2f6b4a"/>${txt(240, 91, '자석의', { size: 12, w: 800, fill: '#fff' })}${txt(240, 106, '이용', { size: 12, w: 800, fill: '#fff' })}
       ${node(110, 40, 150, '자석에 붙는 물체 → 철', '#f7f0dc', '#6d4d08', blank)}${node(110, 95, 150, '떨어져 있어도 끌어당겨요', '#f7f0dc', '#6d4d08')}${node(110, 150, 150, '자석의 극 → N극, S극', '#f7f0dc', '#6d4d08', blank)}
       ${node(370, 40, 170, '같은 극끼리는 밀어 내요', '#e9f0e7', '#1e4631', blank)}${node(370, 95, 170, '다른 극끼리는 끌어당겨요', '#e9f0e7', '#1e4631')}${node(370, 150, 170, '나침반 · 생활 속 자석', '#e9f0e7', '#1e4631')}
       ${txt(110, 14, '01 자석과 물체', { size: 10, w: 800, fill: C.soft })}${txt(370, 14, '02 자석과 자석', { size: 10, w: 800, fill: C.soft })}`);
  },
};
