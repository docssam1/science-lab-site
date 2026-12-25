// 6-2 3단원 「전기의 이용」 교재 그림. 3D로 찍은 그림(tools/textbook-3d/s62-u03.scenes.js) 위에 이름표와 글자만 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s62-u03.shots.js';

const put = shots('s62-u03', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const left = (x, y, t, o = {}) => label(x, y, t, { anchor: 'start', ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;

// 여러 칸을 나눠 놓는다. [[장면, 이름]] · cols칸씩
const grid = (list, { w = 480, ch = 110, cols = 3, gap = 8, names = true, marks = null } = {}) => {
  const cw = (w - gap * (cols - 1)) / cols, rows = Math.ceil(list.length / cols), H = rows * ch + (rows - 1) * gap;
  return svg(w, H, list.map(([n, t], i) => {
    const k = Math.floor(i / cols), inRow = Math.min(cols, list.length - k * cols), off = (w - inRow * cw - (inRow - 1) * gap) / 2;
    const x = off + (i % cols) * (cw + gap), y = k * (ch + gap), foot = names && t ? 20 : 0, head = marks ? 17 : 0;
    return panel(x, y, cw, ch, '#f7f2e7') + put.fit(n, x + 6, y + 5 + head, cw - 12, ch - 10 - foot - head).g + (marks ? mark(x + 7, y + 15, marks[i]) : '') + (foot ? label(x + cw / 2, y + ch - 7, t) : '');
  }).join(''));
};
const two = (a, b, ta, tb, { w = 480, h = 138 } = {}) => grid([[a, ta], [b, tb]], { w, ch: h, cols: 2 });
const ab = ['(가)', '(나)', '(다)', '(라)', '(마)'];
const names = (p, list, size = 11.5) => list.map(([k, x, y, t, a = 'start']) => lead(p.at(k), x + (a === 'start' ? -4 : a === 'end' ? 4 : 0), y - 4) + txt(x, y, t, { size, w: 700, fill: C.ink, anchor: a })).join('');
const make = (n) => () => svg(150, 92, put.fit(n, 4, 2, 142, 88).g);
// 도는 방향 화살표
const turnArrow = (cx, cy, r) => { const P = a => [cx + r * Math.cos(a), cy - r * Math.sin(a)], a0 = 2.55, a1 = 0.65, [x0, y0] = P(a0), [x1, y1] = P(a1); const t = [Math.sin(a1), Math.cos(a1)], n = [Math.cos(a1), -Math.sin(a1)]; const pt = (u, v) => `${(x1 + t[0] * u + n[0] * v).toFixed(1)} ${(y1 + t[1] * u + n[1] * v).toFixed(1)}`; return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="#c8322b" stroke-width="3" stroke-linecap="round"/><path d="M${pt(10, 0)}L${pt(-1, 6)}L${pt(-1, -6)}Z" fill="#c8322b"/>`; };

export const FIG = {
  // ── 01 전기 회로
  tryBulb: () => grid([['try-a', ''], ['try-b', ''], ['try-c', ''], ['try-d', '']], { cols: 4, ch: 110, gap: 6, marks: ab }),
  tester: () => { const p = put.fit('tester', 40, 2, 400, 190); return svg(480, 196, `${p.g}${names(p, ['clipA', 'clipB'].map((k, i) => [k, p.at(k)[0] + (i ? -26 : 26), p.at(k)[1] - 24, '집게', 'middle']))}`); },
  parts: () => grid([['part-wire', '집게 달린 전선'], ['part-holder', '전지 끼우개'], ['part-switch', '스위치']], { ch: 108 }),
  brightness: () => two('bri1', 'bri2', '전지 한 개', '전지 두 개', { h: 128 }),
  series: () => { const p = put.fit('series', 8, 20, 214, 68); const [jx, jy] = p.at('jp'); return svg(230, 112, `${p.g}${lead(p.at('l'), p.at('l')[0] + 4, 92)}${label(p.at('l')[0] + 8, 106, '(−)')}${lead(p.at('r'), p.at('r')[0] - 4, 92)}${label(p.at('r')[0] - 8, 106, '(+)')}${lead([jx, jy], jx - 14, 20)}${label(jx - 20, 16, '(+)')}${lead(p.at('jm'), p.at('jm')[0] + 14, 20)}<rect x="${p.at('jm')[0] + 6}" y="5" width="30" height="15" rx="3" fill="#fff" stroke="${C.ink}" stroke-width=".9" stroke-dasharray="3 2"/>`); },
  devices: () => grid([['dev-motor', '전동기'], ['dev-buzzer', '버저'], ['dev-led', '발광 다이오드']], { ch: 124 }),
  circuitsQ: () => svg(300, 278, ['q-plus', 'q-glass', 'q-ok', 'q-broken', 'q-minus'].map((n, i) => { const x = i === 4 ? 76 : (i % 2) * 153, y = Math.floor(i / 2) * 94; return panel(x, y, 147, 90) + put.fit(n, x + 24, y + 3, 119, 84).g + mark(x + 5, y + 15, ab[i]); }).join('')),
  switchQ: () => grid([['bri1', '열었을 때'], ['sw-on', '닫았을 때']], { w: 250, ch: 122, cols: 1 }),
  clipWireQ: () => { const p = put.fit('clip-wire', 14, 34, 332, 80); return svg(360, 124, `${p.g}${[['tip', 40, 16, '㉠'], ['cover', 130, 16, '㉡'], ['copper', 300, 16, '㉢']].map(([k, x, y, t]) => lead(p.at(k), x, y + 8) + tag(x, y, t)).join('')}`); },
  brightnessQ: () => grid([['bri1', ''], ['bri2', '']], { w: 290, ch: 112, cols: 1, gap: 6, marks: ab }),
  motorQ: () => { const p = put.fit('motor-run', 30, 6, 240, 180); const [hx, hy] = p.at('hub'); return svg(300, 192, `${p.g}${turnArrow(hx, hy, 40)}`); },
  flashQ: () => { const p = put.fit('flash', 6, 24, 348, 110); const up = (k, t, dx = 0) => { const [x, y] = p.at(k); return lead([x, y], x + dx, 22) + label(x + dx, 17, t); }; return svg(360, 138, `${p.g}${up('pl', '(−)')}${up('p1', '(+)', -10)}${up('p2', '(+)', 10)}${up('mr', '(−)')}`); },
  ledQ: () => { const p = put.fit('led-wrong', 30, 2, 300, 190); return svg(360, 196, `${p.g}${names(p, [['short', 88, 52, '짧은 다리', 'end'], ['long', 258, 70, '긴 다리']], 14)}${label(34, 168, '(+)')}${lead(p.at('plus'), 44, 162)}${label(326, 168, '(−)')}${lead(p.at('minus'), 316, 162)}`); },
  palace: () => { const p = put.fit('palace', 20, 2, 440, 230); return svg(480, 236, `${p.g}${names(p, [['pav', 214, 16, '향원정', 'end'], ['house', 70, 20, '건청궁', 'end']])}`); },
  // ── 02 전자석
  makeMagnet: () => { const L = [['mm1', '에나멜선 감기'], ['mm2', '사포로 벗기기'], ['mm3', '전지, 스위치와 잇기'], ['mm4', '클립에 대기']]; const at = [[0, 0], [244, 0], [0, 126], [244, 126]]; return svg(480, 246, L.map(([n, t], i) => { const [x, y] = at[i], p = put.fit(n, x + 8, y + 16, 220, 82); return panel(x, y, 236, 120) + p.g + mark(x + 8, y + 15, '①②③④'[i]) + label(x + 118, y + 112, t) + (i === 0 ? names(p, [['bolt', x + 40, y + 16, '볼트'], ['wire', x + 150, y + 94, '에나멜선']]) : ''); }).join('')); },
  onOff: () => grid([['onoff-on', '닫았을 때'], ['onoff-off', '열었을 때']], { w: 240, cols: 2, ch: 122, gap: 6 }),
  strength: () => two('str1', 'str2', '전지 1개', '전지 2개', { h: 168 }),
  poles: () => grid([['pole-first', '처음'], ['pole-second', '바꾼 뒤']], { w: 230, cols: 1, ch: 102, gap: 6 }),
  uses: () => grid([['crane', '전자석 기중기'], ['use-fan', '선풍기'], ['use-speaker', '스피커'], ['use-maglev', '자기 부상 열차'], ['use-lock', '출입문 잠금장치']], { ch: 116 }),
  saving: () => grid([['save-plug', '쓰지 않는 플러그'], ['save-led', '발광 다이오드 전등'], ['save-fridge', '냉장고 문'], ['save-air', '에어컨과 선풍기']], { cols: 4, ch: 116, gap: 6 }),
  onOffQ: () => grid([['onoff-off', ''], ['onoff-closed-bare', '']], { w: 300, cols: 2, ch: 128, gap: 6, marks: ab }),
  compassQ: () => { const p = put.fit('compass-q', 8, 8, 344, 116); const [nx, ny] = p.at('nN'), [sx, sy] = p.at('nS'); return svg(360, 130, `${p.g}${lead([nx, ny], nx - 8, 14)}${label(nx - 12, 11, 'N', { fill: '#c8322b' })}${lead([sx, sy], sx + 8, 14)}${label(sx + 12, 11, 'S')}`); },
  craneQ: () => svg(300, 190, put.fit('crane', 6, 2, 288, 186).g),
  repelQ: () => svg(360, 190, put.fit('repel', 4, 2, 352, 186).g),
  plugQ: () => { const p = put.fit('plugs', 8, 2, 344, 170); return svg(360, 192, `${p.g}${[['heater', '전기난로'], ['kettle', '전기 주전자'], ['iron', '다리미']].map(([k, t]) => label(p.at(k)[0], 188, t, { size: 14 })).join('')}`); },
  telegraph: () => { const p = put.fit('telegraph', 6, 22, 468, 170); return svg(480, 200, `${p.g}${names(p, [['key', 92, 190, '스위치', 'middle'], ['mag', 232, 190, '전자석', 'middle'], ['tape', 392, 156, '종이띠', 'middle']])}`); },
  // ── 창의 탐구와 정리
  make1: make('mm1'), make2: make('mm3'), make3: make('arm'), make4: make('arm-drop'),
  circuitSmall: () => svg(240, 116, put.fit('sw-on', 4, 2, 232, 112).g),
  magnetSmall: () => svg(220, 130, put.fit('onoff-on', 4, 2, 212, 126).g),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    const ys = [8, 50, 92, 134];
    const rows = [['불이 켜지는 조건', '전지의 두 극에 각각, 끊긴 곳 없이', true], ['전지 두 개를 한 줄로 잇기', '직렬연결', true], ['전기가 흐를 때만 자석', '전자석', true], ['전기 쓰기', '아껴 쓰고 안전하게', false]];
    return svg(480, 172, rows.map(([a, b, hide], i) => link(78, 84, 102, ys[i] + 13) + `<path d="M272 ${ys[i] + 13}H290" stroke="#c9bda5" stroke-width="1.4"/>` + node(102, ys[i], 170, a, B) + node(290, ys[i], 188, b, { hide })).join('') + `<circle cx="42" cy="84" r="38" fill="${G}"/>${txt(42, 81, '전기의', { size: 12, w: 700, fill: '#fff' })}${txt(42, 96, '이용', { size: 12, w: 700, fill: '#fff' })}`);
  },
};
