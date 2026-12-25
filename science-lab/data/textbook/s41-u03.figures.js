// 4-1 3단원 「땅의 변화」 교재 그림.
// 땅과 물체는 3D로 만들어 찍은 그림(tools/textbook-3d)이고, 이름표와 화살표는 여기에서 글자로 얹는다. 문제에 쓰는 그림에는 답이 되는 말을 적지 않는다.
import { C, svg, txt, arrow, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s41-u03.shots.js';

const put = shots('s41-u03', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', R = '#b9352e';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 10.5, w: 600, fill: C.ink, ...o });
const left = (x, y, t, o = {}) => label(x, y, t, { anchor: 'start', ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const cap = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 600, fill: C.soft, ...o });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.6" fill="${color}"/>`;
// 그림 위에 얹는 이름표(흰 바탕)
const chip = (x, y, t, o = {}) => { const { size = 10.5, fill = GD, w = t.length * size * 0.94 + 10 } = o; return `<rect x="${x - w / 2}" y="${y - size * 0.95}" width="${w}" height="${size * 1.6}" rx="${size * 0.8}" fill="#fff" stroke="${fill}" stroke-width=".7"/>${txt(x, y + size * 0.22, t, { size, w: 700, fill })}`; };
// 칸 여러 개에 그림 하나씩
const row = (list, { w = 480, h = 118, gap = 10, size = 11, sub = 9.4 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, b], i) => { const x = i * (cw + gap), foot = b ? 32 : 20; return panel(x, 0, cw, h) + put.fit(name, x + 7, 6, cw - 14, h - foot - 9).g + txt(x + cw / 2, h - (b ? 17 : 7), a, { size, w: 700, fill: C.ink }) + (b ? txt(x + cw / 2, h - 5, b, { size: sub, w: 500, fill: C.soft }) : ''); }).join('')); };
const pair = (a, b, { w = 300, h = 128, ma = '(가)', mb = '(나)' } = {}) => { const cw = (w - 8) / 2; return svg(w, h, [[a, ma, 0], [b, mb, cw + 8]].map(([n, m, x]) => panel(x, 0, cw, h) + put.fit(n, x + 6, 20, cw - 12, h - 27).g + mark(x + 7, 15, m)).join('')); };
const quad = (list, { w = 300, h = 176, size = 11.5 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map(([n, t], i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + put.fit(n, x + 24, y + 5, cw - 34, ch - (t ? 24 : 10)).g + tag(x + 12, y + 13, '㉠㉡㉢㉣'[i]) + (t ? label(x + cw / 2, y + ch - 7, t, { size }) : ''); }).join('')); };

export const FIG = {
  // ── 흐르는 물
  hill: () => { const a = put.fit('hill-pour', 6, 4, 224, 126), b = put.fit('hill-after', 250, 22, 224, 104); return svg(480, 148, `${panel(0, 0, 234, 148)}${panel(246, 0, 234, 148)}${a.g}${b.g}
    ${mark(8, 15, '(가)')}${mark(254, 15, '(나)')}${lead(b.at('sand'), 296, 16)}${left(299, 17, '색 모래', { size: 9.8 })}${lead(b.at('mid'), 350, 22, R)}${left(353, 23, '깎인 곳', { size: 9.8, fill: R })}${lead(b.at('low'), 424, 32, R)}${left(427, 33, '쌓인 곳', { size: 9.8, fill: R })}${cap(117, 142, '물을 흘려보낼 때', { size: 10.5 })}${cap(363, 142, '물을 흘려보낸 뒤', { size: 10.5 })}`); },
  hillQ: () => { const b = put.fit('hill-after', 4, 34, 292, 128); return svg(300, 164, `${b.g}${[['top', 128, 14, '㉠'], ['mid', 188, 22, '㉡'], ['low', 250, 34, '㉢']].map(([k, x, y, t]) => lead(b.at(k), x, y + 8) + tag(x, y, t)).join('')}`); },
  works: () => { const p = put.fit('course', 4, 2, 332, 200); return svg(340, 204, `${p.g}${[['up', '침식', -4, -40], ['midw', '운반', 12, -44], ['down', '퇴적', 6, 34]].map(([k, t, dx, dy]) => { const q = p.at(k); return lead(q, q[0] + dx, q[1] + dy + (dy < 0 ? 6 : -9)) + chip(q[0] + dx, q[1] + dy, t, { size: 12 }); }).join('')}`); },
  courseUD: () => { const p = put.fit('course', 4, 2, 332, 200); return svg(340, 204, `${p.g}${chip(...(q => [q[0] - 6, q[1] - 36])(p.at('up')), '강 상류', { size: 12 })}${chip(...(q => [q[0] + 4, q[1] + 32])(p.at('down')), '강 하류', { size: 12 })}${arrow(196, 44, 282, 62, { color: C.soft, width: 2 })}${label(262, 40, '물이 흐르는 방향', { size: 10.5, fill: C.soft })}`); },
  updown: () => svg(480, 156, `${panel(0, 0, 234, 156)}${panel(246, 0, 234, 156)}${put.fit('upstream', 30, 6, 174, 128).g}${put.fit('downstream', 256, 12, 214, 118).g}${label(117, 150, '강 상류', { size: 12, w: 700 })}${label(363, 150, '강 하류', { size: 12, w: 700 })}`),
  updownQ: () => pair('downstream', 'upstream', { h: 116 }),
  bend: () => { const p = put.fit('bend', 78, 4, 322, 220), o = p.at('out'), i = p.at('in'); return svg(480, 230, `${p.g}${lead(p.at('out'), 420, o[1] + 34)}${left(412, o[1] + 47, '바깥쪽', { w: 700, size: 11.5, fill: R })}${left(412, o[1] + 61, '깎여요', { size: 10.5, fill: C.soft })}${lead(p.at('in'), 408, i[1] - 26)}${left(412, i[1] - 28, '안쪽', { w: 700, size: 11.5, fill: G })}${left(412, i[1] - 14, '모래가 쌓여요', { size: 10.5, fill: C.soft })}${lead(p.at('out2'), 74, p.at('out2')[1] - 14)}${label(70, p.at('out2')[1] - 16, '바깥쪽', { w: 700, size: 11.5, fill: R, anchor: 'end' })}${lead(p.at('in2'), 74, p.at('in2')[1] + 12)}${label(70, p.at('in2')[1] + 15, '안쪽', { w: 700, size: 11.5, fill: G, anchor: 'end' })}`); },
  bendQ: () => { const p = put.fit('bend', 6, 4, 288, 190); return svg(300, 196, `${p.g}${[['out', '㉠', 14], ['in', '㉡', -14]].map(([k, t, d]) => { const q = p.at(k); return `<circle cx="${q[0]}" cy="${q[1]}" r="1.8" fill="${C.ink}"/>` + tag(q[0] + 2, q[1] + d, t); }).join('')}`); },
  slopes: () => svg(480, 158, `${panel(0, 0, 234, 158)}${panel(246, 0, 234, 158)}${put.fit('slope-bare', 28, 8, 178, 126).g}${put.fit('slope-green', 280, 6, 166, 128).g}${label(117, 151, '풀과 나무가 없는 비탈', { size: 11, w: 700 })}${label(363, 151, '풀과 나무가 자라는 비탈', { size: 11, w: 700 })}`),
  slopesQ: () => pair('slope-bare', 'slope-green', { h: 128 }),
  levee: () => { const p = put.fit('levee', 4, 4, 172, 118); return svg(180, 124, p.g); },
  steepQ: () => { const w = 300; return svg(w, 116, `${panel(0, 0, 146, 116)}${panel(154, 0, 146, 116)}${put.fit('hill-start', 6, 44, 134, 66).g}${put.fit('hill-steep', 160, 24, 134, 86).g}${mark(7, 15, '(가) 완만한 언덕')}${mark(161, 15, '(나) 가파른 언덕')}`); },
  hillPlan: () => svg(480, 116, `${panel(0, 0, 234, 116)}${panel(246, 0, 234, 116)}${put.fit('hill-before', 20, 4, 196, 92).g}${mark(8, 15, '처음')}${put.fit('hill-pour', 266, 4, 196, 92).g}${mark(254, 15, '물 붓기')}`),
  hahoe: () => { const p = put.fit('hahoe', 92, 2, 280, 218); const side = (k, x, y, t, s) => lead(p.at(k), x + (x < 200 ? 4 : -4), y) + txt(x, y + 4, t, { size: 11.5, w: 700, fill: C.ink, anchor: x < 200 ? 'end' : 'start' }) + txt(x, y + 18, s, { size: 10, w: 500, fill: C.soft, anchor: x < 200 ? 'end' : 'start' }); return svg(480, 224, `${p.g}${side('cliff', 388, p.at('cliff')[1] - 6, '절벽', '바깥쪽')}${side('sand', 388, p.at('sand')[1] + 14, '모래밭', '안쪽')}${side('town', 84, p.at('town')[1] - 6, '하회마을', '')}`); },

  // ── 화산
  cut: () => { const p = put.fit('cut', 132, 2, 216, 226); const s = (k, x, y, t, d) => { const a = x < 200 ? 'end' : 'start'; return lead(p.at(k), x + (x < 200 ? 4 : -4), y - 4) + txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: a }) + (d ? txt(x, y + 14, d, { size: 10, w: 500, fill: C.soft, anchor: a }) : ''); }; return svg(480, 232, `${p.g}${s('crater', 126, 74, '분화구', '분출물이 나오는 곳')}${s('lava', 126, 128, '용암', '')}${s('magma', 354, 208, '마그마', '땅속에서 암석이 녹은 것')}${s('ash', 354, 34, '화산재와 화산 가스', '')}`); },
  mountains: () => svg(480, 146, `${[0, 164, 328].map(x => panel(x, 0, 152, 146)).join('')}${put.fit('erupt', 12, 4, 128, 116).g}${put.fit('crater-lake', 172, 22, 136, 92).g}${put.fit('mountain', 336, 30, 136, 84).g}${label(76, 138, '분출하고 있는 화산', { size: 11, w: 700 })}${label(240, 138, '분화구에 물이 고인 화산', { size: 11, w: 700 })}${label(404, 138, '화산이 아닌 산', { size: 11, w: 700 })}`),
  mountainsQ: () => pair('mountain', 'crater-lake', { h: 104 }),
  outputs: () => row([['gas', '화산 가스', '기체'], ['lava', '용암', '액체'], ['ash', '화산재', '고체'], ['bomb', '화산 암석 조각', '고체']], { h: 126, size: 11.5, sub: 10.5 }),
  eruptQ: () => { const p = put.fit('erupt', 34, 2, 232, 196); return svg(300, 202, `${p.g}${[['gas', 276, 24, '㉠'], ['bomb', 22, 46, '㉡'], ['lava', 24, 138, '㉢']].map(([k, x, y, t]) => { const q = p.at(k); return lead(q, x + (q[0] < x ? -11 : 11), y) + tag(x, y, t); }).join('')}`); },
  model: () => { const at = [['model-before', 0, 118, '가열하기 전'], ['model-heat', 164, 134, '가열할 때'], ['model-cool', 328, 118, '식은 뒤']]; const ps = at.map(([n, x]) => put(n, x + 74, 122, 28)); return svg(480, 172, `${at.map(([, x, , t]) => panel(x, 0, 152, 172) + label(x + 76, 165, t, { size: 11, w: 700 })).join('')}${ps.map(p => p.g).join('')}`); },
  modelQ: () => { const p = put.fit('model-heat', 20, 2, 170, 170); return svg(300, 176, `${p.g}${[['smoke', 34, '㉠ 연기'], ['flow', 104, '㉡ 흘러나온 마시멜로']].map(([k, y, t]) => lead(p.at(k), 194, y) + left(197, y + 4, t.split(' ')[0], { size: 12, w: 700 }) + left(212, y + 4, t.slice(2), { size: 11.5 })).join('')}`.replace('흘러나온 마시멜로', '녹은 마시멜로')); },
  // 암석
  rocks: () => svg(480, 158, `${panel(0, 0, 234, 158)}${panel(246, 0, 234, 158)}${put.fit('basalt', 40, 8, 154, 124).g}${put.fit('granite', 286, 8, 154, 124).g}${label(117, 151, '현무암', { size: 12.5, w: 700 })}${label(363, 151, '화강암', { size: 12.5, w: 700 })}`),
  rocksSmall: () => svg(240, 92, `${panel(0, 0, 116, 92)}${panel(124, 0, 116, 92)}${put.fit('basalt', 18, 4, 80, 66).g}${put.fit('granite', 142, 4, 80, 66).g}${label(58, 85, '현무암', { size: 12.5, w: 700 })}${label(182, 85, '화강암', { size: 12.5, w: 700 })}`),
  rocksQ: () => pair('granite', 'basalt', { h: 134 }),
  basaltQ: () => svg(300, 130, put.fit('basalt', 70, 4, 160, 122).g),
  rockUse: () => svg(300, 158, `${panel(0, 0, 146, 158)}${panel(154, 0, 146, 158)}${put.fit('harubang', 24, 8, 98, 124).g}${put.fit('pagoda', 172, 8, 112, 124).g}${label(73, 150, '현무암으로 만든 돌하르방', { size: 10.8 })}${label(227, 150, '화강암으로 만든 석탑', { size: 10.8 })}`),
  // 생활에 주는 영향
  effects: () => row([['ash-field', '화산재가 덮인 밭'], ['spring', '온천'], ['geothermal', '지열 발전'], ['fertile', '기름진 땅']], { h: 104 }),
  effectsQ: () => quad([['spring', '온천'], ['ash-field', '화산재가 덮인 밭'], ['geothermal', '지열 발전소'], ['quake-road', '갈라진 도로']], { h: 184 }),
  quake: () => svg(480, 126, `${panel(0, 0, 234, 126)}${panel(246, 0, 234, 126)}${put.fit('quake-road', 34, 6, 166, 98).g}${put.fit('quake-house', 282, 6, 162, 98).g}${label(117, 119, '끊어지고 갈라진 도로', { size: 11, w: 700 })}${label(363, 119, '금이 가고 기울어진 집', { size: 11, w: 700 })}`),
  acts: () => svg(480, 148, `${[0, 164, 328].map((x, i) => panel(x, 0, 152, 148) + tag(x + 13, 14, '①②③'[i])).join('')}${put.fit('act-desk', 14, 22, 124, 84).g}${put.fit('act-stairs', 184, 8, 112, 100).g}${put.fit('act-yard', 338, 22, 132, 86).g}${[[76, '흔들릴 때', '책상 아래에서 몸을 보호해요'], [240, '흔들림이 멈추면', '계단으로 대피해요'], [404, '밖으로 나오면', '건물에서 멀리 떨어져요']].map(([x, a, b]) => txt(x, 125, a, { size: 11, w: 700, fill: GD }) + txt(x, 140, b, { size: 9.8, w: 500, fill: C.ink })).join('')}`),
  actsQ: () => quad([['act-lift', ''], ['act-desk', ''], ['act-stairs', ''], ['act-yard', '']], { h: 190 }),
  pompeii: () => { const p = put.fit('pompeii', 54, 4, 336, 184); return svg(480, 194, `${p.g}${lead(p.at('ground'), 50, 26)}${label(46, 24, '지금의 땅', { w: 700, anchor: 'end', size: 11 })}${lead(p.at('ash'), 50, 92)}${label(46, 90, '쌓인', { w: 700, anchor: 'end', size: 11 })}${label(46, 104, '화산재', { w: 700, anchor: 'end', size: 11 })}${lead(p.at('street'), 396, 168)}${left(400, 172, '옛 도시의 길', { w: 700, size: 11 })}${lead(p.at('roof'), 396, 58)}${left(400, 62, '묻혀 있던 집', { w: 700, size: 11 })}`); },

  make1: () => svg(150, 92, put.fit('make1', 14, 14, 122, 66).g), make2: () => svg(150, 92, put.fit('make2', 40, 2, 74, 88).g), make3: () => svg(150, 92, put.fit('make3', 40, 2, 74, 88).g), make4: () => svg(150, 92, put.fit('make4', 2, 4, 146, 84).g),
  frames: () => pair('frame-plain', 'frame-brace', { w: 300, h: 150 }),

  // 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 162, 40)}${link(206, 96, 162, 96)}${link(206, 96, 162, 152)}${link(274, 96, 312, 40)}${link(274, 96, 312, 96)}${link(274, 96, 312, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '땅의', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '변화', { size: 12, w: 700, fill: '#fff' })}
      ${label(80, 14, '01 흐르는 물', { fill: C.soft })}${label(396, 14, '02 화산과 지진', { fill: C.soft })}
      ${node(0, 27, 162, '침식 · 운반 · 퇴적', B)}${node(0, 83, 162, '강 상류: 침식이 활발', { ...B, hide: true })}${node(0, 139, 162, '강 하류: 퇴적이 활발', B)}
      ${node(312, 27, 168, '화산 분출물: 고체·액체·기체')}${node(312, 83, 168, '화성암: 현무암과 화강암', { hide: true })}${node(312, 139, 168, '지진: 몸을 보호하고 대피', { hide: true })}`);
  },
};
