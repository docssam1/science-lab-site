// 6-1 2단원 「물체의 운동」 교재 그림.
// 탈것·사람·장치는 3D로 찍은 그림(tools/textbook-3d/s61-u02.scenes.js), 도로·눈금·그래프·좌표 평면과 글자는 여기서 SVG로 정확히 그린다.
import { C, svg, txt, tag, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './s61-u02.shots.js';

const put = shots('s61-u02', SHOTS);
const G = '#2f6b4a', GD = '#1e4631', RED = '#b4432f', GOLD = '#b9842a';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const small = (x, y, t, o = {}) => txt(x, y, t, { size: 10.2, w: 500, fill: C.soft, ...o });
const line = (x1, y1, x2, y2, color = C.ink, width = 1, dash = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${width}" fill="none" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
const dot = (x, y, color = RED, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#fff" stroke-width="1"/>`;
// 그림을 바닥선 y에, 왼쪽 위치 x(그림 한가운데 바닥)에 놓는다. k는 3D 1단위의 픽셀.
const at = (n, x, y, k) => put(n, x, y, k).g;
const row = (list, { w = 480, h = 118, gap = 10, size = 11.5 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a, extra], i) => { const x = i * (cw + gap), p = put.fit(name, x + 6, 6, cw - 12, h - 30); return panel(x, 0, cw, h) + p.g + (extra ? extra(p) : '') + label(x + cw / 2, h - 8, a, { size }); }).join('')); };
const quad = (list, { w = 300, h = 194 } = {}) => { const cw = (w - 6) / 2, ch = (h - 6) / 2; return svg(w, h, list.map((n, i) => { const x = (i % 2) * (cw + 6), y = Math.floor(i / 2) * (ch + 6); return panel(x, y, cw, ch) + put.fit(n, x + 20, y + 4, cw - 24, ch - 8).g + tag(x + 13, y + 13, '㉠㉡㉢㉣'[i]); }).join('')); };

// 도로 한 장면: 폭 w, 바닥선 y. 눈금은 m마다(0~max m)
const road = (x0, x1, y) => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="7" fill="#8b8d90"/>` + line(x0 + 4, y + 3.5, x1 - 4, y + 3.5, '#fff', 1.2, '9 8');
const ruler = (x0, k, max, step, y, unit = 'm', size = 10.2) => line(x0, y, x0 + max * k, y, C.ink, 1) + Array.from({ length: max / step + 1 }, (_, i) => line(x0 + i * step * k, y - 3, x0 + i * step * k, y + 3, C.ink, 1) + small(x0 + i * step * k, y + 13, i === max / step ? `${i * step} ${unit}` : `${i * step}`, { size })).join('');
// 그림의 앞부분이 x에 오게 놓는다
const front = (n, x, y, k) => { const s = SHOTS[n]; const dx = (s.at.front[0] - s.at.c[0]) * s.w * k; return at(n, x - dx, y, k); };

// 시간-거리 그래프
const graph = ({ w = 300, h = 190, xmax, xstep, ymax, ystep, series = [], xl = '시간(초)', yl = '이동 거리(m)' }) => {
  const L = 34, R = 14, T = 22, B = 30, X = v => L + (w - L - R) * v / xmax, Y = v => h - B - (h - B - T) * v / ymax;
  let s = panel(0, 0, w, h, '#fbf8f0');
  for (let v = 0; v <= xmax; v += xstep) s += line(X(v), Y(0), X(v), Y(ymax), '#ddd3bd', 0.8) + small(X(v), Y(0) + 13, v);
  for (let v = 0; v <= ymax; v += ystep) s += line(X(0), Y(v), X(xmax), Y(v), '#ddd3bd', 0.8) + small(X(0) - 6, Y(v) + 3.5, v, { anchor: 'end' });
  s += line(X(0), Y(0), X(xmax), Y(0), C.ink, 1.3) + line(X(0), Y(0), X(0), Y(ymax), C.ink, 1.3);
  s += txt(w - R, h - 4, xl, { size: 11.5, w: 700, fill: C.ink, anchor: 'end' }) + txt(4, 14, yl, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
  for (const q of series) { s += `<path d="${q.pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0])} ${Y(p[1])}`).join('')}" stroke="${q.color}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`; if (q.dots) s += q.pts.map(p => dot(X(p[0]), Y(p[1]), q.color, 3)).join(''); if (q.name) s += txt(X(q.lx ?? q.pts.at(-1)[0]) - 4, Y(q.ly ?? q.pts.at(-1)[1]) - 6, q.name, { size: 11.5, w: 700, fill: q.color, anchor: 'end' }); }
  return svg(w, h, s);
};

// 좌표 평면: 가로 0~6, 세로 0~4
const plane = ({ w = 240, h = 176, pts = [], labels = [] }) => {
  const L = 30, B = 30, T = 16, R = 16, X = v => L + (w - L - R) * v / 6, Y = v => h - B - (h - B - T) * v / 4;
  let s = panel(0, 0, w, h, '#fbf8f0');
  for (let i = 0; i <= 6; i++) s += line(X(i), Y(0), X(i), Y(4), '#d6cbb2', 0.9) + small(X(i), Y(0) + 13, i);
  for (let j = 0; j <= 4; j++) s += line(X(0), Y(j), X(6), Y(j), '#d6cbb2', 0.9) + (j ? small(X(0) - 7, Y(j) + 3.5, j) : '');
  s += line(X(0), Y(0), X(6), Y(0), C.ink, 1.3) + line(X(0), Y(0), X(0), Y(4), C.ink, 1.3) + txt(w - 8, h - 4, '가로', { size: 11.5, w: 700, fill: C.ink, anchor: 'end' }) + txt(6, 11, '세로', { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
  for (const [x, y, t, dx = 0, dy = -8, color = RED] of pts) s += dot(X(x), Y(y), color, 4.6) + txt(X(x) + dx, Y(y) + dy, t, { size: 11.5, w: 700, fill: C.ink });
  return svg(w, h, s);
};

// 1초마다 찍은 점 줄. list: [이름, [위치 m…], 색]
const strobeRows = (list, { w = 480, x0 = 52, max = 32, rowH = 48, car = true, times = true }) => {
  const k = (w - x0 - 26) / max;
  return svg(w, list.length * rowH + 14, list.map(([name, pos, color = RED], r) => { const y = r * rowH + 30; return (name ? txt(4, y + 4, name, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' }) : '') + line(x0, y, x0 + max * k, y, '#b9ac8f', 2) + pos.map((p, i) => dot(x0 + p * k, y, color, 4.4) + (times ? small(x0 + p * k, y + 16, `${i}초`) : '')).join('') + (car ? at('car-red', x0 + pos.at(-1) * k, y - 5, 9) : ''); }).join(''));
};

const frame = (y, list) => road(4, 476, y) + list.map(([n, x, k]) => at(n, x, y + 1, k)).join('');
const signText = p => { const [x, y] = p.at('sign'); return txt(x, y + 3.6, '30', { size: 10.5, w: 800, fill: '#2a241c' }); };

export const FIG = {
  street: () => { const bg = [['house', 376, 15], ['tree', 446, 16]]; return svg(480, 176, `${panel(0, 0, 480, 176, '#eef3ea')}${label(10, 16, '처음', { anchor: 'start' })}${frame(68, [...bg, ['car-red', 46, 18], ['cyclist', 160, 14], ['walker', 268, 13]])}${label(10, 98, '1초 뒤', { anchor: 'start' })}${frame(150, [...bg, ['car-red', 112, 18], ['cyclist', 208, 14], ['walker', 282, 13]])}${ruler(16, 14.5, 30, 5, 160, 'm')}`); },
  streetQ: () => { const fr = (y, a, b) => road(4, 296, y) + at('car-green', 36, y + 1, 15) + at('car-red', a, y + 1, 15) + at('walker', b, y + 1, 12) + at('tree', 276, y + 1, 12) + line(4, y + 9, 4, y + 9); const xs = Array.from({ length: 12 }, (_, i) => line(18 + i * 24, 66, 18 + i * 24, 70, C.soft, 1) + line(18 + i * 24, 140, 18 + i * 24, 144, C.soft, 1)).join(''); return svg(300, 148, `${panel(0, 0, 300, 72, '#eef3ea')}${panel(0, 76, 300, 72, '#eef3ea')}${fr(58, 102, 212)}${fr(132, 168, 234)}${xs}${tag(36, 16, '㉠')}${tag(102, 16, '㉡')}${tag(212, 11, '㉢')}${tag(276, 11, '㉣')}${small(156, 90, '1초 뒤')}${small(156, 14, '처음')}`); },
  posline: () => { const X = v => 150 + v * 6.2; return svg(480, 112, `${panel(0, 0, 480, 112, '#eef3ea')}${road(10, 470, 70)}${at('school', X(0), 70, 17)}${at('shop', X(-18), 70, 17)}${at('tree', X(20), 70, 14)}${at('house', X(40), 70, 17)}${[[-18, '서쪽 18 m'], [0, '기준: 학교 정문'], [20, '동쪽 20 m'], [40, '동쪽 40 m']].map(([v, t]) => dot(X(v), 80, v ? G : RED, 4) + label(X(v), 98, t)).join('')}${arrow(404, 18, 446, 18, { color: C.ink, width: 1.6 })}${label(462, 22, '동')}${arrow(76 - 20, 18, 14, 18, { color: C.ink, width: 1.6 })}${label(68, 22, '서')}`); },
  grid: () => plane({ w: 244, h: 180, pts: [[1, 1, '처음', 2, -9, G], [5, 3, '나중', 0, -9, RED]] }),
  gridQ: () => plane({ w: 300, h: 200, pts: [[1, 3, '학교'], [3, 2, '병원'], [1, 4, '도서관', 24, 3], [4, 1, '놀이터'], [5, 3, '우체국']] }),
  gridBlank: () => plane({ w: 300, h: 190 }),
  change: () => row([['coaster', '롤러코스터'], ['takeoff', '이륙하는 비행기'], ['bus', '정류장에 서는 버스']], { h: 100 }),
  steady: () => row([['escalator', '자동계단'], ['cablecar', '케이블카']], { h: 100 }),
  strobe: () => strobeRows([['빨라짐', [0, 2, 8, 18, 32]], ['일정함', [0, 8, 16, 24, 32], G]], { x0: 56, rowH: 46 }),
  strobeQ: () => strobeRows([['(가)', [0, 4, 10, 18, 28]], ['(나)', [0, 7, 14, 21, 28]]], { w: 300, x0: 36, max: 30, rowH: 46 }),
  strobeSum: () => strobeRows([['', [0, 8, 16, 24, 32], G]], { x0: 20, rowH: 46 }),
  race: () => svg(480, 156, [['소윤', '9초', 'runner'], ['준호', '10초', 'runner'], ['지민', '8초', 'runner'], ['민서', '11초', 'runner']].map(([n, t, s], i) => { const x = i * 121, best = i === 2; return panel(x, 0, 117, 156, best ? '#e8efe6' : '#f7f2e7') + put.fit(s, x + 24, 6, 70, 96).g + label(x + 58, 122, n) + label(x + 58, 142, t, { size: 14, fill: best ? GD : C.ink }); }).join('')),
  tenQ: () => { const X = v => 46 + v * 0.9; return svg(300, 150, `${panel(0, 0, 300, 150, '#fbf8f0')}${[['(가)', 80, 'papercar-gold'], ['(나)', 250, 'papercar-red'], ['(다)', 160, 'papercar-side']].map(([n, v, s], i) => { const y = 34 + i * 34; return line(X(0), y, X(260), y, '#c9bda2', 1) + label(16, y - 4, n) + front(s, X(v), y, 17); }).join('')}${line(X(0), 8, X(0), 118, RED, 1.6, '4 3')}${ruler(X(0), 0.9, 250, 50, 124, 'cm')}`); },
  vsQ: () => svg(300, 110, `${panel(0, 0, 300, 110, '#eef3ea')}${road(8, 292, 46)}${road(8, 292, 96)}${at('car-red', 200, 47, 17)}${at('cyclist', 96, 97, 14)}${label(70, 36, '100 m 이동')}${arrow(30, 42, 152, 42, { color: RED, width: 1.6 })}${label(190, 86, '40 m 이동')}${arrow(128, 92, 240, 92, { color: GD, width: 1.6 })}`),
  coasterQ: () => { const p = put.fit('coaster', 20, 6, 260, 164); const [tx, ty] = p.at('top'), [lx, ly] = p.at('low'); return svg(300, 174, `${p.g}${tag(tx - 24, ty + 4, '㉠')}${tag(lx, ly - 30, '㉡')}${line(tx - 15, ty + 4, tx - 2, ty + 4, C.ink, 1)}${line(lx, ly - 21, lx, ly - 4, C.ink, 1)}`); },
  ktxtime: () => { const L = [['새마을호 (2004년 이전)', 250, '약 4시간 10분', '#b9ac8f'], ['KTX (2004년)', 160, '약 2시간 40분', '#5d8f70'], ['KTX (2010년 이후)', 138, '약 2시간 20분', G]]; return svg(480, 190, `${panel(0, 0, 480, 190)}${put.fit('train', 130, 2, 220, 70).g}${L.map(([n, m, t, c], i) => { const y = 86 + i * 34; return txt(150, y + 14, n, { size: 11.5, w: 700, fill: C.ink, anchor: 'end' }) + `<rect x="160" y="${y}" width="${m * 0.86}" height="20" rx="4" fill="${c}"/>` + txt(166 + m * 0.86, y + 14, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' }); }).join('')}`); },

  formula: () => svg(480, 62, `<rect x="0" y="0" width="480" height="62" rx="8" fill="#e8efe6"/>${txt(58, 38, '속력', { size: 18, w: 800, fill: GD })}${txt(112, 38, '=', { size: 18, w: 700 })}${[[134, '이동 거리'], [322, '걸린 시간']].map(([x, t]) => `<rect x="${x}" y="14" width="132" height="34" rx="6" fill="#fff" stroke="${G}" stroke-width="1.4"/>` + txt(x + 66, 37, t, { size: 15, w: 700, fill: C.ink })).join('')}${txt(294, 39, '÷', { size: 22, w: 700 })}`),
  labRun: () => { const p = put.fit('lab-run', 60, 4, 360, 140); const [sx, sy] = p.at('start'), [ex, ey] = p.at('end'), [wx, wy] = p.at('watch'), [cx, cy] = p.at('car'); return svg(480, 172, `${p.g}${label(sx, sy + 18, '출발선')}${label(ex, ey + 18, '도착선')}${arrow(sx + 26, sy + 14, ex - 26, ey + 14, { color: C.ink, width: 1.4 })}${label((sx + ex) / 2, (sy + ey) / 2 + 30, '3 m')}${line(wx, wy, 438, 30)}${label(446, 24, '초시계')}${line(cx + 6, cy - 4, cx + 62, 24)}${label(cx + 66, 22, '종이 자동차', { anchor: 'start' })}`); },
  bars: () => { const L = [['walker', '걷는 사람', 1, '약 1 m/s'], ['cyclist', '자전거', 4, '약 4 m/s'], ['runner', '단거리 선수', 10, '약 10 m/s']]; return svg(480, 150, L.map(([n, t, v, u], i) => { const y = i * 50; return panel(0, y, 480, 46) + put.fit(n, 6, y + 2, 46, 42).g + label(62, y + 28, t, { anchor: 'start' }) + `<rect x="150" y="${y + 13}" width="${v * 24}" height="20" rx="4" fill="${[C.soft, '#5d8f70', G][i]}"/>` + label(158 + v * 24, y + 28, u, { anchor: 'start' }); }).join('')); },
  graph: () => graph({ w: 360, h: 196, xmax: 10, xstep: 2, ymax: 40, ystep: 8, series: [{ pts: [[0, 0], [2, 8], [4, 16], [6, 24], [8, 32], [10, 40]], color: G, dots: true, name: '자전거', lx: 7.4, ly: 33 }, { pts: [[0, 0], [2, 4], [4, 8], [6, 12], [8, 16], [10, 20]], color: GOLD, dots: true, name: '걷는 아이', lx: 10, ly: 22 }] }),
  graph2: () => graph({ w: 360, h: 180, xmax: 30, xstep: 5, ymax: 100, ystep: 20, series: [{ pts: [[0, 0], [10, 60], [20, 60], [30, 100]], color: G, dots: true, name: '버스', lx: 27, ly: 92 }] }),
  graphQ: () => graph({ w: 300, h: 180, xmax: 10, xstep: 1, ymax: 50, ystep: 10, series: [{ pts: [[0, 0], [10, 50]], color: G, name: 'A', lx: 9.4, ly: 49 }, { pts: [[0, 0], [10, 20]], color: GOLD, name: 'B' }] }),
  robotQ: () => graph({ w: 300, h: 180, xmax: 8, xstep: 1, ymax: 18, ystep: 3, series: [{ pts: [[0, 0], [4, 12], [6, 12], [8, 18]], color: G, dots: true }] }),
  graphBlank: () => graph({ w: 300, h: 190, xmax: 5, xstep: 1, ymax: 10, ystep: 2 }),
  stop: () => { const lane = (y, n, t, len, color) => road(8, 472, y) + at(n, 96, y + 1, 18) + line(132, y - 32, 132, y + 7, RED, 1.6, '4 3') + `<rect x="132" y="${y - 12}" width="${len}" height="9" fill="${color}" opacity=".85"/>` + line(132 + len, y - 28, 132 + len, y + 7, C.ink, 1.6) + label(132 + len + 6, y - 14, '멈춤', { anchor: 'start' }) + label(140, y - 20, t, { anchor: 'start' }); return svg(480, 140, `${panel(0, 0, 480, 140, '#eef3ea')}${lane(52, 'car-green', '속력이 작을 때', 110, G)}${lane(112, 'car-red', '속력이 클 때', 270, RED)}${label(132, 134, '브레이크를 밟은 곳', { size: 10.5, fill: C.soft })}`); },
  devices: () => row([['belt', '안전띠'], ['airbag', '에어백'], ['bump', '과속 방지 턱'], ['zone', '어린이 보호 구역', signText]], { h: 120, size: 11.5 }),
  devicesQ: () => quad(['belt', 'bump', 'airbag', 'helmet']),
  belt: () => { const p = put.fit('belt', 68, 2, 160, 170); const [sx, sy] = p.at('shoulder'), [lx, ly] = p.at('lap'); return svg(300, 176, `${p.g}${line(sx, sy, 222, sy - 8)}${label(226, sy - 4, '어깨띠', { anchor: 'start' })}${line(lx, ly, 222, ly + 8)}${label(226, ly + 12, '허리띠', { anchor: 'start' })}`); },
  sprint: () => { const p = put.fit('sprint', 40, 2, 400, 196); const [cx, cy] = p.at('cam'), [fx, fy] = p.at('finish'); return svg(480, 214, `${p.g}${line(cx, cy, cx + 34, cy - 2)}${label(cx + 38, cy + 2, '사진 판정 카메라', { anchor: 'start' })}${line(fx, fy, fx - 14, 196)}${label(fx - 14, 210, '결승선')}`); },

  make1: () => svg(150, 92, put.fit('make1', 14, 2, 122, 88).g), make2: () => svg(150, 92, put.fit('make2', 10, 2, 130, 88).g), make3: () => svg(150, 92, put.fit('make3', 4, 2, 142, 88).g), make4: () => svg(150, 92, put.fit('make4', 2, 2, 146, 88).g),
  // ── 단원 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '물체의', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '운동', { size: 12, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 운동 나타내기', { fill: C.soft, size: 11 })}${label(393, 14, '02 속력과 교통안전', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '운동: 위치가 바뀜', { ...B, hide: true })}${node(0, 83, 168, '빠르기: 일정함, 변함', B)}${node(0, 139, 168, '비교: 거리나 시간을 같게', B)}
      ${node(306, 27, 174, '속력 = 이동 거리 ÷ 시간', { hide: true })}${node(306, 83, 174, '단위: m/s, km/h')}${node(306, 139, 174, '안전띠·에어백·방지 턱', { hide: true })}`);
  },
};
