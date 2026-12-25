// 4-1 2단원 「물의 상태 변화」 교재 그림.
// 물체와 실험 장치는 3D로 만들어 찍은 그림(tools/textbook-3d)이고, 이름표와 화살표는 여기에서 글자로 얹는다.
// 문제에 쓰는 그림에는 답이 되는 말을 적지 않는다. 저울 숫자는 모두 모형 값이다.
import { C, svg, txt, arrow, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s41-u02.shots.js';

const put = shots('s41-u02', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', R = '#b9352e';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 10.5, w: 600, fill: C.ink, ...o });
const left = (x, y, t, o = {}) => label(x, y, t, { anchor: 'start', ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const cap = (x, y, t, o = {}) => txt(x, y, t, { size: 12, w: 600, fill: C.soft, ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.5" fill="${color}"/>`;
// 저울 화면의 숫자
const lcd = (p, t, size = 11) => { const [x, y] = p.at('lcd'); return txt(x, y + size * 0.36, t, { size, w: 700, fill: '#2a3a24' }); };
// 병을 올린 저울 하나
const weigh = (name, x, y, k, g, size) => { const p = put(name, x, y, k); return { ...p, g: p.g + (g ? lcd(p, g, size) : '') }; };

export const FIG = {
  // 물의 세 가지 상태
  states: () => svg(480, 142, `${[0, 164, 328].map(x => panel(x, 0, 152, 142)).join('')}
    ${put('ice', 76, 92, 38).g}${put('water', 238, 92, 33).g}${put('towel-dry', 398, 96, 20).g}
    ${[[76, '얼음', '단단하고 모양이 일정해요'], [240, '물', '담는 그릇에 따라 모양이 달라져요'], [404, '수증기', '공기 중에 있고 눈에 보이지 않아요']].map(([x, a, b]) => txt(x, 118, a, { size: 13, w: 700, fill: GD }) + txt(x, 133, b, { size: 9.4, w: 500, fill: C.soft })).join('')}`),

  dishes: () => svg(480, 122, `${put('dish-ice', 74, 66, 38).g}${put('dish-water', 240, 66, 38).g}${put('dish-dry', 406, 66, 38).g}
    ${arrow(140, 64, 172, 64, { color: C.soft })}${arrow(306, 64, 338, 64, { color: C.soft })}
    ${cap(74, 116, '얼음을 놓았을 때')}${cap(240, 116, '한참 지난 뒤')}${cap(406, 116, '다음 날')}`),

  dishesQ: () => svg(300, 96, `${put('dish-ice', 46, 52, 25).g}${put('dish-water', 150, 52, 25).g}${put('dish-dry', 254, 52, 25).g}
    ${arrow(88, 50, 106, 50, { color: C.soft, width: 1.8 })}${arrow(192, 50, 210, 50, { color: C.soft, width: 1.8 })}${cap(46, 91, '처음')}${cap(150, 91, '한참 뒤')}${cap(254, 91, '다음 날')}`),

  // 상태 변화 지도. blank이면 낱말을 비운다.
  cycle: ({ blank = false } = {}) => {
    const w = (x, y, t, a) => blank ? tag(x, y - 4, a) : txt(x, y, t, { size: 12, w: 700, fill: R });
    return svg(480, 130, `${put('ice', 62, 82, 32).g}${put('water', 238, 88, 31).g}${put('dish-dry', 416, 72, 26).g}
      ${arrow(104, 46, 188, 46, { color: R })}${arrow(188, 74, 104, 74, { color: G })}${arrow(286, 46, 366, 46, { color: R })}${arrow(366, 74, 286, 74, { color: G })}
      ${w(146, 38, '녹는다', '㉠')}${blank ? tag(146, 88, '㉡') : txt(146, 92, '언다', { size: 12, w: 700, fill: G })}${w(326, 38, '증발한다 · 끓는다', '㉢')}${blank ? tag(326, 88, '㉣') : txt(326, 92, '응결한다', { size: 12, w: 700, fill: G })}
      ${label(62, 122, '얼음', { size: 12, w: 700 })}${label(238, 122, '물', { size: 12, w: 700 })}${label(416, 106, '눈에 보이지 않아요', { size: 9.5, fill: C.soft })}${label(416, 122, '수증기', { size: 12, w: 700 })}`);
  },

  examples: () => svg(480, 122, [['tray', '얼음 얼리기', '물 → 얼음', 50, 62, 17.5], ['icicle-melt', '녹는 고드름', '얼음 → 물', 57, 92, 18], ['towel-wet', '마르는 빨래', '물 → 수증기', 50, 78, 17.5], ['glasses', '김이 서린 안경', '수증기 → 물', 53, 60, 20]].map(([n, t, d, x, y, k], i) =>
    `${panel(i * 122, 0, 114, 122)}${put(n, i * 122 + x, y, k).g}${txt(i * 122 + 57, 100, t, { size: 11, w: 700 })}${txt(i * 122 + 57, 115, d, { size: 10, w: 600, fill: G })}`).join('')),

  exampleQuiz: () => svg(300, 164, [['icicle-melt', '㉠', '고드름이 녹는다', 78, 60, 14, 0, 0], ['towel-wet', '㉡', '빨래가 마른다', 70, 56, 14, 152, 0], ['tray', '㉢', '얼음을 얼린다', 74, 45, 15, 0, 84], ['leaf', '㉣', '풀잎에 이슬이 맺힌다', 72, 58, 16, 152, 84]].map(([n, m, t, x, y, k, ox, oy]) =>
    `${panel(ox, oy, 148, 80)}${put(n, ox + x, oy + y, k).g}${tag(ox + 13, oy + 13, m)}${label(ox + 74, oy + 74, t, { size: 11 })}`).join('')),

  // 얼기 전과 언 뒤
  freeze: () => { const a = weigh('weigh-water', 116, 142, 32, '120 g', 12), b = weigh('weigh-ice', 364, 142, 32, '120 g', 12), m = a.at('mark'), n = b.at('mark'), t = b.at('top'); return svg(480, 178, `${panel(0, 0, 232, 178)}${panel(248, 0, 232, 178)}${mark(12, 20, '(가)')}${mark(260, 20, '(나)')}${a.g}${b.g}
    ${lead([m[0] + 1, m[1]], 158, m[1] - 8)}${left(161, m[1] - 5, '처음 물의 높이', { size: 10 })}${lead([n[0] + 1, n[1]], 406, n[1] + 10)}${left(409, n[1] + 14, '처음 높이', { size: 10 })}${lead(t, 406, t[1] - 10, R)}${left(409, t[1] - 7, '얼음의 높이', { size: 10, w: 700, fill: R })}
    ${cap(116, 170, '얼리기 전')}${cap(364, 170, '완전히 언 뒤')}`); },
  melt: () => { const a = weigh('weigh-ice-only', 116, 142, 32, '120 g', 12), b = weigh('weigh-melted', 364, 142, 32, '120 g', 12), m = a.at('mark'), n = b.at('mark'), t = b.at('top'); return svg(480, 178, `${panel(0, 0, 232, 178)}${panel(248, 0, 232, 178)}${mark(12, 20, '(가)')}${mark(260, 20, '(나)')}${a.g}${b.g}
    ${lead([m[0] + 1, m[1]], 158, m[1] - 8)}${left(161, m[1] - 5, '얼음의 높이', { size: 10 })}${lead([n[0] + 1, n[1]], 406, n[1] - 10)}${left(409, n[1] - 7, '처음 높이', { size: 10 })}${lead(t, 406, t[1] + 10, R)}${left(409, t[1] + 14, '녹은 물의 높이', { size: 10, w: 700, fill: R })}
    ${cap(116, 170, '녹기 전')}${cap(364, 170, '완전히 녹은 뒤')}`); },
  freezeQ: () => { const a = weigh('weigh-water', 66, 120, 28, '150 g', 11), b = weigh('weigh-ice', 206, 120, 28, '( ㉠ ) g', 10.5); return svg(274, 146, `${a.g}${b.g}${arrow(124, 66, 146, 66, { color: C.soft, width: 1.8 })}${cap(66, 142, '얼리기 전')}${cap(206, 142, '언 뒤')}`); },
  freezeSmall: () => { const a = weigh('weigh-water', 54, 104, 24), b = weigh('weigh-ice', 172, 104, 24); return svg(228, 126, `${a.g}${b.g}${arrow(102, 58, 122, 58, { color: C.soft, width: 1.8 })}${cap(54, 122, '물')}${cap(172, 122, '얼음')}`); },
  pipe: () => svg(230, 92, `${put('pipe', 115, 62, 34).g}${label(115, 89, '얼어 터진 수도관', { size: 15, fill: C.soft })}`),
  tubes: () => { const a = put('tube-full', 42, 140, 35), b = put('tube-melt', 126, 140, 35), q = b.at('gap'); return svg(212, 166, `${a.g}${b.g}${arrow(74, 80, 96, 80, { color: C.soft, width: 1.8 })}${lead(q, 158, 42)}${left(160, 40, '빈', { size: 14 })}${left(160, 57, '공간', { size: 14 })}${cap(42, 161, '얼었을 때', { size: 14 })}${cap(126, 161, '녹은 뒤', { size: 14 })}`); },
  floatIce: () => { const p = put('float-ice', 66, 116, 40); return svg(180, 128, `${p.g}${lead(p.at('ice'), 134, 40)}${left(138, 45, '얼음', { size: 15 })}${lead(p.at('water'), 134, 92)}${left(138, 97, '물', { size: 15 })}`); },
  rocks: () => { const a = put('rock-water', 116, 92, 34), b = put('rock-ice', 364, 92, 34); return svg(480, 148, `${panel(0, 0, 232, 148)}${panel(248, 0, 232, 148)}${mark(12, 20, '(가)')}${mark(260, 20, '(나)')}${a.g}${b.g}${cap(116, 140, '바위틈에 물이 스며든 모습')}${cap(364, 140, '추운 겨울이 지난 뒤')}`); },
  seokbinggo: () => { const p = put.fit('seokbinggo', 60, 4, 300, 196); return svg(480, 204, `${p.g}${lead(p.at('vent'), 296, 18)}${left(300, 22, '환기구: 더운 공기가 나가요', { w: 700 })}${lead(p.at('soil'), 372, 70)}${left(376, 74, '흙과 잔디', { w: 700 })}${lead(p.at('straw'), 62, 50)}${label(58, 54, '짚', { anchor: 'end', w: 700 })}${lead(p.at('ice'), 46, 128)}${label(42, 132, '얼음', { anchor: 'end', w: 700 })}${lead(p.at('drain'), 372, 178)}${left(376, 176, '배수로:', { w: 700 })}${left(376, 190, '녹은 물이 나가요', { w: 700 })}`); },

  // 증발과 끓음
  evap: () => { const a = put('evap-start', 116, 104, 28), b = put('evap-end', 364, 104, 28); return svg(480, 146, `${panel(0, 0, 232, 146)}${panel(248, 0, 232, 146)}${txt(116, 20, '처음', { size: 11.5, w: 700, fill: C.soft })}${txt(364, 20, '이틀 뒤', { size: 11.5, w: 700, fill: C.soft })}${a.g}${b.g}
    ${[71, 319].map(x => label(x, 134, '그대로 둔 비커', { size: 10 })).join('')}${[161, 409].map(x => label(x, 134, '덮개를 씌운 비커', { size: 10 })).join('')}`); },
  evapQ: () => { const b = put('evap-end', 138, 96, 32); return svg(276, 134, `${b.g}${tag(87, 122, '㉠')}${tag(189, 122, '㉡')}`); },
  evapLife: () => svg(480, 116, [['towel-wet', '빨래 말리기', 72, 82, 19], ['persimmon', '감 말리기', 74, 82, 18], ['salt', '염전에서 소금 얻기', 76, 62, 24]].map(([n, t, x, y, k], i) => `${panel(i * 164, 0, 152, 116)}${put(n, i * 164 + x, y, k).g}${txt(i * 164 + 76, 106, t, { size: 11.5, w: 700 })}`).join('')),
  boil: () => { const X = [76, 240, 404], a = put('boil-start', X[0], 156, 27), b = put('boil-on', X[1], 156, 27), c = put('boil-after', X[2], 156, 27), m = b.at('mist'), q = b.at('bub'); return svg(480, 192, `${[0, 164, 328].map(x => panel(x, 0, 152, 192)).join('')}${a.g}${b.g}${c.g}
    ${lead(m, 268, 30)}${left(271, 34, '흰 김', { size: 10.5, w: 700 })}${lead(q, 285, 92)}${left(287, 88, '기포', { size: 10.5, w: 700 })}
    ${cap(X[0], 184, '가열한 직후')}${cap(X[1], 184, '물이 끓을 때')}${cap(X[2], 184, '끓인 뒤')}`); },
  compare: () => { const a = put('puddle', 78, 122, 34), b = put('boil-on', 262, 126, 23), t = a.at('top'); return svg(340, 158, `${a.g}${b.g}${[-22, 0, 22].map(d => arrow(t[0] - 7 + d, t[1] - 26, t[0] - 7 + d, t[1] - 48, { color: R, width: 1.8 })).join('')}${cap(78, 152, '(가)')}${cap(262, 152, '(나)')}`); },
  kettle: () => { const p = put('kettle', 78, 142, 34); return svg(270, 156, `${p.g}${lead(p.at('gap'), 190, 124)}${tag(200, 128, '㉠')}${lead(p.at('mist'), 220, 46)}${tag(230, 42, '㉡')}`); },

  // 응결
  dew: () => { const a = weigh('chill-before', 116, 128, 31, '248 g', 11.5), b = weigh('chill-after', 364, 128, 31, '250 g', 11.5), s = b.at('side'); return svg(480, 166, `${panel(0, 0, 232, 166)}${panel(248, 0, 232, 166)}${mark(12, 20, '(가)')}${mark(260, 20, '(나)')}${a.g}${b.g}${lead(s, 410, 74, R)}${left(413, 72, '컵 바깥면의', { size: 10.5, w: 700, fill: R })}${left(413, 86, '물방울', { size: 10.5, w: 700, fill: R })}${cap(116, 158, '얼음물을 담은 직후')}${cap(364, 158, '20분 뒤')}`); },
  dewQ: () => { const p = put('cup-dyed', 74, 108, 40); return svg(230, 128, `${p.g}${lead(p.at('dew'), 140, 66)}${left(144, 62, '컵 바깥면에', { size: 13 })}${left(144, 79, '맺힌 물방울', { size: 13 })}`); },
  cups: () => svg(260, 116, `${put('cup-cold', 66, 86, 32).g}${put('cup-warm', 194, 86, 32).g}${cap(66, 111, '㉠ 얼음물')}${cap(194, 111, '㉡ 교실에 두었던 물')}`),
  dewLife: () => svg(480, 118, [['leaf', '풀잎에 맺힌 이슬', 76, 84, 24], ['pot-lid', '냄비 뚜껑 안쪽', 72, 84, 20], ['glasses', '김이 서린 안경', 72, 66, 26]].map(([n, t, x, y, k], i) => `${panel(i * 164, 0, 152, 118)}${put(n, i * 164 + x, y, k).g}${txt(i * 164 + 76, 108, t, { size: 11.5, w: 700 })}`).join('')),

  // 물 얻는 장치
  collector: () => { const p = put('collector', 212, 142, 58), right = (a, y, t, d) => `${lead(p.at(a), 346, y)}${left(350, y + 1, t, { w: 700, size: 11 })}${left(350, y + 14, d, { size: 9.8, fill: C.soft })}`;
    return svg(480, 164, `${p.g}${right('film', 26, '덮개', '물방울이 맺혀요')}${right('drop', 72, '떨어지는 물', '컵에 모여요')}${right('water', 124, '큰 그릇의 물', '물이 증발해요')}${lead(p.at('ball'), 92, 24)}${label(88, 28, '구슬', { anchor: 'end', w: 700, size: 11 })}${lead(p.at('cup'), 92, 96)}${label(88, 100, '빈 컵', { anchor: 'end', w: 700, size: 11 })}`); },
  collectorQ: () => { const p = put('collector', 142, 128, 47); return svg(300, 142, `${p.g}${[['film', 28, '㉠'], ['drop', 66, '㉡'], ['water', 108, '㉢']].map(([a, y, t]) => lead(p.at(a), 268, y) + tag(279, y, t)).join('')}${lead(p.at('ball'), 26, 14)}${left(0, 17, '구슬', { size: 12 })}`); },
  fognet: () => { const p = put.fit('fognet', 40, 2, 350, 176); return svg(480, 190, `${p.g}${lead(p.at('net'), 372, 36)}${left(376, 40, '촘촘한 그물', { w: 700 })}${lead(p.at('gutter'), 372, 100)}${left(376, 104, '물이 흐르는 홈통', { w: 700 })}${lead(p.at('bucket'), 408, 150)}${left(412, 154, '물통', { w: 700 })}${lead(p.at('fog'), 44, 30)}${label(42, 24, '안개', { w: 700 })}`); },
  make1: () => svg(150, 104, put.fit('col-1', 4, 6, 142, 92).g),
  make2: () => svg(150, 104, put.fit('col-2', 4, 6, 142, 92).g),
  make3: () => svg(150, 104, put.fit('col-3', 4, 6, 142, 92).g),
  make4: () => svg(150, 104, `${put.fit('col-4', 4, 14, 128, 88).g}<g transform="translate(130 18)"><circle r="8" fill="#e6a63c"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -11V-15" stroke="#e6a63c" stroke-width="2" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join('')}</g>`),

  // 개념 지도. blank가 true면 가운데 낱말 몇 개를 빈칸으로 둔다.
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, fill, color, hide = false) => `<rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13" fill="${hide ? '#fff' : fill}" stroke="${hide ? C.ink : 'none'}" stroke-width="1" stroke-dasharray="${hide ? '3 2' : ''}"/>${hide && !answer ? '' : txt(x, y + 4, t, { size: 10.5, w: 700, fill: hide ? '#c8322b' : color })}`;
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${C.line}" stroke-width="1.6"/>`;
    const Y = ['#f7f0dc', '#6d4d08'], E = ['#e9f0e7', GD];
    return svg(480, 190, `${link(240, 95, 110, 40)}${link(240, 95, 110, 95)}${link(240, 95, 110, 150)}${link(240, 95, 370, 40)}${link(240, 95, 370, 95)}${link(240, 95, 370, 150)}
      <circle cx="240" cy="95" r="34" fill="${G}"/>${txt(240, 91, '물의', { size: 12, w: 700, fill: '#fff' })}${txt(240, 106, '상태 변화', { size: 12, w: 700, fill: '#fff' })}
      ${node(110, 40, 164, '세 가지 상태: 얼음, 물, 수증기', ...Y)}${node(110, 95, 164, '얼 때 → 부피가 늘어나요', ...Y, blank)}${node(110, 150, 164, '녹을 때 → 부피가 줄어들어요', ...Y)}
      ${node(370, 40, 174, '증발 · 끓음: 물 → 수증기', ...E, blank)}${node(370, 95, 174, '응결: 수증기 → 물', ...E, blank)}${node(370, 150, 174, '물을 얻는 장치', ...E)}
      ${txt(110, 14, '01 얼음, 물, 수증기', { size: 10, w: 700, fill: C.soft })}${txt(370, 14, '02 증발, 끓음, 응결', { size: 10, w: 700, fill: C.soft })}`);
  },
};
