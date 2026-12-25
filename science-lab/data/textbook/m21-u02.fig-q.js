// 문항·예제 그림. 기호만 쓰고 이름·상태·성질은 쓰지 않는다.
import { C, svg, txt, fit, cover, map, atlantic, bounds, quakes, volcanoes, INK, GRN, RED, BLU, GRID, T, TS, TE, line, path, d, rect, box, dot, arrow, lead, tri, volcano, rnd, mark, r1 } from './m21-u02.figkit.js';
import { magmaSection } from './m21-u02.fig-c.js';

// ── 01
const t1Ruler = () => {
  const X = km => 14 + km / 6400 * 264;
  let o = rect(14, 24, 264, 18, '#f1e7d3', `stroke="${INK}"`);
  for (let k = 0; k <= 6400; k += 500) o += line(X(k), 24, X(k), 30, { w: 0.8 });
  [0, 2900, 5100, 6400].forEach(k => o += line(X(k), 20, X(k), 46, { w: 1.6 }) + txt(X(k), 60, String(k), { size: 12, w: 800 }));
  return svg(300, 70, o + txt(14, 14, '지표', { size: 12, anchor: 'start' }) + txt(278, 14, '중심', { size: 12 }) + txt(297, 37, 'km', { size: 11.5, anchor: 'end', fill: C.soft }));
};
const n1Rock = () => svg(220, 170, cover('mushroom-rock', 0, 0, 220, 170, { ax: 0.55 }).g);
const n1Arrows = () => {
  const n = (x, y, s) => box(x, y, 84, 34, C.tint, GRN) + txt(x + 42, y + 22, s, { size: 14, w: 800 });
  return svg(300, 150, n(108, 6, '기권') + n(108, 108, '지권') + n(8, 57, '수권') + n(208, 57, '생물권') + arrow(150, 106, 150, 43, { c: RED, w: 3.4 }) + txt(168, 80, '㉠', { size: 17, w: 800, fill: RED }));
};
const quarter = (cx, cy, r, f) => `<path d="M${cx} ${cy}L${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z" fill="${f}" stroke="#4a2410" stroke-width="1"/>`;
const n1Section = () => {
  const cx = 30, cy = 188, A = 0.9;
  let o = quarter(cx, cy, 176, '#8a6a52') + quarter(cx, cy, 164, '#d9883f') + quarter(cx, cy, 100, '#f4bb55') + quarter(cx, cy, 46, '#fbe9a2');
  [['A', 170], ['B', 132], ['C', 73], ['D', 24]].forEach(([s, r]) => o += mark(cx + r * Math.cos(A), cy - r * Math.sin(A), s, { r: s === 'A' ? 9 : 11 }));
  return svg(280, 200, o);
};
const n1Wedge = () => {
  const cx = 96, cy = 192, R = 182, a0 = 1.14, a1 = 2.0;
  const P = (r, a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  const sec = (r, f) => d(`M${cx} ${cy}L${P(r, a1).map(r1).join(' ')}A${r1(r)} ${r1(r)} 0 0 1 ${P(r, a0).map(r1).join(' ')}Z`, { fill: f, c: '#4a2410', w: 1 });
  let o = sec(R, '#8a6a52') + sec(R - 4, '#d9883f') + sec(R * 3500 / 6400, '#f4bb55') + sec(R * 1300 / 6400, '#fbe9a2');
  [['A', R - 2, 174, 26], ['B', R * 0.77, 184, 68], ['C', R * 0.38, 174, 122], ['D', R * 0.11, 164, 168]].forEach(([s, r, x, y]) => { const q = P(r, a0 + 0.14); o += line(q[0], q[1], x - 10, y, { c: '#fff', w: 3 }) + line(q[0], q[1], x - 10, y, { w: 1 }) + dot(q[0], q[1], 2.4) + mark(x, y, s, { r: 11, size: 14 }); });
  return svg(210, 200, o);
};
const d1State = () => {
  const X = km => 58 + km / 6400 * 220, o_ = [];
  o_.push(line(58, 12, 58, 94), line(58, 94, 290, 94));
  o_.push(txt(52, 34, '액체', { size: 11.5, anchor: 'end' }), txt(52, 74, '고체', { size: 11.5, anchor: 'end' }), txt(6, 11, '상태', { size: 11.5, anchor: 'start', w: 800 }));
  [0, 2900, 5100, 6400].forEach(k => o_.push(line(X(k), 94, X(k), 99), txt(X(k), 111, String(k), { size: 11 })));
  [2900, 5100].forEach(k => o_.push(line(X(k), 30, X(k), 94, { dash: '3 3', w: 0.9 })));
  o_.push(path([[X(0), 70], [X(2900), 70]], { c: BLU, w: 4 }), path([[X(2900), 30], [X(5100), 30]], { c: BLU, w: 4 }), path([[X(5100), 70], [X(6400), 70]], { c: BLU, w: 4 }));
  o_.push(txt(X(1450), 62, '(가)', { size: 12, w: 800 }), txt(X(4000), 22, '(나)', { size: 12, w: 800 }), txt(X(5750), 62, '(다)', { size: 12, w: 800 }));
  o_.push(txt(175, 126, '깊이(km)', { size: 11.5, w: 800 }));
  return svg(300, 130, o_.join(''));
};
const d1Crust = () => {
  const sec = (x, top, base, sea) => rect(x, 8, 134, 92, '#dcecf7') + (sea ? rect(x, 36, 134, 14, '#7fb6dd') : '')
    + d(`M${x} ${top[0][1]}${top.map(([a, b]) => `L${x + a} ${b}`).join('')}L${x + 134} 100L${x} 100Z`, { fill: '#b08a62', c: '#4a2f16' })
    + d(`M${x} ${base[0][1]}${base.map(([a, b]) => `L${x + a} ${b}`).join('')}L${x + 134} 100L${x} 100Z`, { fill: '#d9702f', c: '#4a2f16' }) + rect(x, 8, 134, 92, 'none', `stroke="${C.line}"`);
  return svg(300, 120, sec(6, [[0, 40], [28, 38], [52, 14], [68, 30], [84, 18], [106, 40], [134, 40]], [[0, 72], [28, 74], [62, 92], [90, 86], [106, 72], [134, 72]], false)
    + sec(160, [[0, 50], [40, 52], [90, 49], [134, 51]], [[0, 62], [60, 63], [134, 62]], true)
    + txt(73, 116, '(가)', { size: 13, w: 800 }) + txt(227, 116, '(나)', { size: 13, w: 800 }));
};
// ── 02
const i3Samples = () => {
  const L = [['gabbro', '㉠'], ['rhyolite', '㉡'], ['sandstone-bed', '㉢'], ['limestone-fossil', '㉣'], ['gneiss', '㉤'], ['marble', '㉥']];
  return svg(220, 200, L.map(([n, s], i) => { const x = (i % 2) * 110 + 4, y = Math.floor(i / 2) * 66 + 2; return fit(n, x + 16, y, 86, 62).g + mark(x + 9, y + 11, s, { r: 9, size: 12.5 }); }).join(''));
};
const t2Flow = () => {
  const dia = (cx, cy, s) => d(`M${cx - 58} ${cy}L${cx} ${cy - 27}L${cx + 58} ${cy}L${cx} ${cy + 27}Z`, { fill: C.tint, c: GRN, w: 1.6 }) + txt(cx, cy + 5, s, { size: 14, w: 800 });
  const res = (x, y, s) => box(x, y, 96, 32) + txt(x + 48, y + 21, s, { size: 13.5, w: 800 });
  return svg(420, 180, box(88, 4, 184, 30, '#fff', GRN) + txt(180, 24, '석영 · 방해석 · 자철석', { size: 13.5, w: 800 })
    + arrow(180, 34, 180, 48) + dia(180, 76, '(가)') + arrow(238, 76, 304, 76) + txt(268, 69, '예', { size: 13, w: 700 }) + res(306, 60, '자철석')
    + arrow(180, 103, 180, 115) + txt(192, 113, '아니요', { size: 12.5, anchor: 'start', w: 700 }) + dia(180, 143, '(나)')
    + arrow(238, 143, 304, 143) + txt(268, 136, '예', { size: 13, w: 700 }) + res(306, 127, '방해석')
    + arrow(122, 143, 102, 143) + txt(112, 170, '아니요', { size: 12.5, w: 700 }) + res(4, 127, '석영'));
};
const pie = data => {
  const cx = 140, cy = 84, R = 52;
  const fills = ['#f3d9a4', '#b9d7ee', '#cfe6c4', '#f2c3c0', '#dccdf0', '#f7efb8', '#dedede'];
  let a = -Math.PI / 2, o = '';
  const total = data.reduce((s, x) => s + x[1], 0), side = { L: [], R: [] };
  data.forEach(([name, v], i) => {
    const b = a + v / total * Math.PI * 2, m = (a + b) / 2, P = (r, t) => `${r1(cx + r * Math.cos(t))} ${r1(cy + r * Math.sin(t))}`;
    o += d(`M${cx} ${cy}L${P(R, a)}A${R} ${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${P(R, b)}Z`, { fill: fills[i], c: INK, w: 1 });
    side[Math.cos(m) >= 0 ? 'R' : 'L'].push({ s: `${name} ${v}%`, x: cx + (R - 6) * Math.cos(m), y: cy + (R - 6) * Math.sin(m) });
    a = b;
  });
  for (const k of ['L', 'R']) {
    const list = side[k].sort((p, q) => p.y - q.y), gap = 20;
    let prev = -1e9;
    list.forEach(it => { it.ly = Math.max(it.y, prev + gap, 16); prev = it.ly; });
    const over = prev - 160;
    if (over > 0) for (let i = list.length - 1, lim = 160; i >= 0; i--) { list[i].ly = Math.min(list[i].ly, lim); lim = list[i].ly - gap; }
    const x = k === 'R' ? cx + R + 14 : cx - R - 14;
    list.forEach(it => { o += line(it.x, it.y, x, it.ly, { w: 0.9 }) + dot(it.x, it.y, 2) + txt(r1(x + (k === 'R' ? 2 : -2)), r1(it.ly + 4.5), it.s, { size: 14, w: 800, anchor: k === 'R' ? 'start' : 'end' }); });
  }
  return svg(286, 170, o);
};
const t2Pie = () => pie([['장석', 51], ['석영', 12], ['각섬석', 5], ['휘석', 11], ['감람석', 3], ['기타', 13], ['흑운모', 5]]);
const n2Pie = () => pie([['휘석', 40], ['감람석', 20], ['각섬석', 5], ['장석', 35]]);
const t3Rocks = () => {
  const a = fit('granite', 30, 4, 150, 104), b = fit('zoom-granite', 270, 6, 98, 98);
  return svg(400, 110, a.g + b.g + arrow(190, 56, 256, 56, { c: GRN, w: 2.4 }) + txt(223, 46, '확대', { size: 12.5, w: 700 }) + mark(24, 18, '가', { r: 11 }));
};
const t4Cycle = () => {
  const n = (x, y, s) => box(x, y, 84, 36, C.tint, GRN) + txt(x + 42, y + 24, s, { size: 15, w: 800 });
  const lb = (x, y, s) => T(x, y, s, { size: 16, fill: RED, w: 800 });
  return svg(420, 190, n(8, 26, '암석') + arrow(94, 44, 164, 44, { c: GRN, w: 2.6 }) + lb(128, 34, '㉠') + n(168, 26, 'X')
    + arrow(254, 44, 324, 44, { c: GRN, w: 2.6 }) + T(290, 32, '다져지고 굳음', { size: 11.5 }) + n(328, 26, 'Y')
    + arrow(370, 64, 370, 122, { c: GRN, w: 2.6 }) + lb(390, 100, '㉡') + n(328, 124, 'Z') + arrow(326, 142, 258, 142, { c: GRN, w: 2.6 }) + lb(292, 130, '㉢') + n(170, 124, 'W'));
};
const n2Streak = () => { const p = fit('streak-one', 66, 0, 96, 120); return svg(260, 120, p.g + lead(188, 28, p.at('min1')) + mark(198, 26, 'P', { r: 11 })); };
const n2Magma = () => svg(300, 150, magmaSection(10, 2, 280, 146) + mark(206, 52, 'A', { r: 11 }) + mark(150, 122, 'B', { r: 11 }));
const n2Meta = () => svg(300, 110, fit('schist', 4, 6, 142, 82).g + fit('gneiss', 154, 6, 142, 82).g + txt(75, 104, '(가)', { size: 13, w: 800 }) + txt(225, 104, '(나)', { size: 13, w: 800 }));
const n2Cycle = () => {
  const n = (x, y, s, f = C.tint) => box(x, y, 68, 30, f, GRN) + txt(x + 34, y + 20, s, { size: 13, w: 800 });
  const ar = (a, b, c, e) => arrow(a, b, c, e, { c: GRN, w: 2 });
  return svg(300, 160, n(4, 6, '화성암') + n(130, 6, '퇴적물') + n(228, 6, '퇴적암') + n(228, 124, '변성암') + n(4, 124, 'A', '#fff')
    + ar(74, 21, 126, 21) + ar(200, 21, 224, 21) + ar(262, 38, 262, 120) + ar(226, 139, 76, 139) + ar(38, 122, 38, 40) + ar(72, 36, 228, 120)
    + T(101, 50, '풍화·침식', { size: 13.5 }) + T(214, 50, '굳음', { size: 13.5 }) + T(266, 82, '열·압력', { size: 13.5, anchor: 'end' }) + T(150, 153, '녹음', { size: 13.5 }) + T(42, 84, '식음', { size: 13.5, anchor: 'start' }) + T(150, 90, '열·압력', { size: 13.5 }));
};
const d2Grain = () => svg(300, 154, fit('zoom-granite', 12, 2, 132, 132).g + fit('zoom-rhyolite', 156, 2, 132, 132).g + txt(78, 150, '(가)', { size: 13, w: 800 }) + txt(222, 150, '(나)', { size: 13, w: 800 }));
const d2Path = () => {
  const n = (x, s) => box(x, 28, 44, 36, C.tint, GRN) + txt(x + 22, 52, s, { size: 17, w: 800 });
  return svg(300, 90, n(6, 'A') + arrow(54, 46, 122, 46, { c: GRN, w: 2.4 }) + n(128, 'B') + arrow(176, 46, 244, 46, { c: GRN, w: 2.4 }) + n(250, 'C')
    + txt(89, 18, '부서져 쌓이고', { size: 11.5 }) + txt(89, 33, '다져짐', { size: 11.5 }) + txt(211, 33, '열·압력', { size: 11.5 }));
};
// ── 03
const t5Cube = () => {
  const cube = (x, y, s, cut) => {
    const k = 0.45, q = 0.3;
    let o = d(`M${x} ${y}h${s}v${s}h${-s}Z`, { fill: '#cdbfa8' }) + d(`M${x} ${y}l${s * k} ${-s * q}h${s}l${-s * k} ${s * q}Z`, { fill: '#e7dcc8' }) + d(`M${x + s} ${y}l${s * k} ${-s * q}v${s}l${-s * k} ${s * q}Z`, { fill: '#ab9b84' });
    if (cut) { const h = s / 2; o += [line(x + h, y, x + h, y + s, { dash: '4 3' }), line(x, y + h, x + s, y + h, { dash: '4 3' }), line(x + h, y, x + h + s * k, y - s * q, { dash: '4 3' }), line(x + s * k / 2, y - s * q / 2, x + s + s * k / 2, y - s * q / 2, { dash: '4 3' }), line(x + s, y + h, x + s + s * k, y + h - s * q, { dash: '4 3' }), line(x + s + s * k / 2, y - s * q / 2, x + s + s * k / 2, y + s - s * q / 2, { dash: '4 3' })].join(''); }
    return o;
  };
  return svg(320, 140, cube(18, 40, 72, true) + txt(54, 130, '6 cm', { size: 13, w: 800 }) + arrow(132, 70, 180, 70, { c: GRN, w: 2.6 })
    + [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => cube(196 + i * 50, 36 + j * 46, 32, false)).join('') + txt(212, 130, '3 cm', { size: 13, w: 800 }) + txt(278, 130, '조각 8개', { size: 12 }));
};
const soilLetters = () => {
  const p = fit('soil-a', 2, 30, 164, 140);
  return svg(200, 200, p.g + [['topsoil', 'A'], ['subsoil', 'B'], ['parent', 'C'], ['bedrock', 'D']].map(([k, s]) => { const q = p.at(k); return lead(178, q[1], q) + mark(186, q[1], s, { r: 10 }); }).join(''));
};
const n3Freeze = () => svg(300, 100, ['freeze-1', 'freeze-2', 'freeze-3'].map((n, i) => fit(n, i * 102, 0, 94, 82).g + txt(i * 102 + 47, 97, ['(가)', '(나)', '(다)'][i], { size: 13, w: 800 })).join('') + arrow(92, 42, 106, 42, { c: GRN, w: 2.4 }) + arrow(194, 42, 208, 42, { c: GRN, w: 2.4 }));
const n3Dome = () => svg(280, 170, cover('dome', 0, 0, 280, 170, { ax: 0.52, ay: 0.3 }).g);
const n3Bars = () => {
  const Y = v => 102 - v * 2;
  let o = line(48, 14, 48, 102) + line(48, 102, 294, 102) + txt(4, 11, '걸린 시간(분)', { size: 13, anchor: 'start', w: 800 });
  for (let v = 0; v <= 40; v += 10) o += line(48, Y(v), 294, Y(v), { c: v ? GRID : INK, w: 0.8 }) + txt(42, Y(v) + 4, String(v), { size: 13, anchor: 'end' });
  [['(가) 한 덩어리', 40, '#8a8070'], ['(나) 8조각', 20, '#a89e8e'], ['(다) 가루', 8, '#c6bdae']].forEach(([s, v, f], i) => { const x = 70 + i * 80; o += rect(x, Y(v), 40, 102 - Y(v), f, `stroke="${INK}"`) + txt(x + 20, Y(v) - 4, String(v), { size: 13, w: 800 }) + txt(x + 20, 118, s, { size: 13, w: 700 }); });
  return svg(300, 130, o);
};
const d3Temp = () => {
  const P = [-2, 1, -1, 6, 12, 17, 21, 20, 14, 8, 1, -1], Q = [6, 7, 10, 14, 18, 22, 26, 26, 22, 17, 12, 8];
  const X = i => 46 + i * 20.5, Y = v => 108 - (v + 5) * 2.55;
  let o = line(38, 8, 38, Y(-5)) + line(38, Y(-5), 282, Y(-5)) + txt(2, 9, '기온(°C)', { size: 11, anchor: 'start', w: 800 });
  [0, 10, 20, 30].forEach(v => o += line(38, Y(v), 282, Y(v), { c: v ? GRID : INK, w: v ? 0.8 : 1.2, dash: v ? '' : '4 3' }) + txt(32, Y(v) + 4, String(v), { size: 11, anchor: 'end' }));
  o += path(P.map((v, i) => [X(i), Y(v)]), { c: BLU, w: 2.2 }) + P.map((v, i) => dot(X(i), Y(v), 2.6, BLU)).join('');
  o += path(Q.map((v, i) => [X(i), Y(v)]), { c: RED, w: 2.2, dash: '6 3' }) + Q.map((v, i) => rect(X(i) - 2.4, Y(v) - 2.4, 4.8, 4.8, RED)).join('');
  o += TS(276, Y(8) - 4, 'Q', { size: 13, fill: RED }) + TS(276, Y(-1) + 4, 'P', { size: 13, fill: BLU });
  for (let i = 0; i < 12; i++) o += txt(X(i), 135, String(i + 1), { size: 11 });
  return svg(300, 150, o + txt(294, 148, '(월)', { size: 11, anchor: 'end' }));
};
const d3Stages = () => svg(300, 110, ['soil-a', 'soil-b', 'soil-c'].map((n, i) => fit(n, i * 101, 2, 96, 88).g + txt(i * 101 + 44, 106, ['(가)', '(나)', '(다)'][i], { size: 13, w: 800 })).join(''));
const d3Stone = () => svg(260, 160, fit('stele-marble', 14, 2, 108, 136).g + fit('stele-granite', 138, 2, 108, 136).g + txt(68, 154, '(가)', { size: 13, w: 800 }) + txt(192, 154, '(나)', { size: 13, w: 800 }));
const d3Scree = () => svg(300, 160, cover('scree', 0, 0, 300, 160, { ay: 0.55 }).g);
// ── 04
const fossil = (x, y, s = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><ellipse rx="10" ry="8" fill="#fff" stroke="${INK}" stroke-width="1"/><path d="M-7 1C-3 -3 3 -3 7 1M-4 -1L-5 -5M0 -2V-6M4 -1L5 -5M-4 0L-5 5M0 0V5M4 0L5 5M7 1l2 -2M7 1l2 2" fill="none" stroke="${INK}" stroke-width="1.1"/></g>`;
const leaf = (x, y, s = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><ellipse rx="10" ry="8" fill="#fff" stroke="${INK}" stroke-width="1"/><path d="M-6 3C-4 -4 2 -6 7 -4C6 2 0 6 -6 3ZM-7 4L5 -3" fill="#7d6a4a" stroke="${INK}" stroke-width=".8"/></g>`;
const t7Fossil = () => {
  const m = atlantic(0, 0, 300, { lon: [-86, 50], lat: [14, -48] });
  return svg(300, m.h, m.g + fossil(...m.P(-42, -13), 1) + fossil(...m.P(15, -12), 1) + T(...m.P(-60, -15), 'A', { size: 20 }) + T(...m.P(24, 5), 'B', { size: 20 }));
};
const d4Fossil = () => {
  const m = atlantic(0, 0, 300, { lon: [-86, 50], lat: [14, -46] });
  const tag = (l, t, s) => { const [x, y] = m.P(l, t); return mark(x, y, s, { r: 9, size: 13 }); };
  return svg(300, m.h, m.g + tag(-42, -10, 'X') + tag(-49, -24, 'X') + tag(12, -6, 'X') + tag(17, -22, 'X') + tag(-66, -36, 'Y') + tag(-62, -5, 'Y') + T(...m.P(-55, -18), '남아메리카', { size: 12 }) + T(...m.P(24, 7), '아프리카', { size: 12 }));
};
const blobA = (dx, dy) => d(`M${dx + 40} ${dy + 20}C${dx + 70} ${dy + 4} ${dx + 112} ${dy + 10} ${dx + 128} ${dy + 34}L${dx + 112} ${dy + 52}L${dx + 126} ${dy + 76}L${dx + 100} ${dy + 98}L${dx + 106} ${dy + 122}C${dx + 74} ${dy + 140} ${dx + 44} ${dy + 116} ${dx + 30} ${dy + 92}C${dx + 8} ${dy + 72} ${dx + 16} ${dy + 34} ${dx + 40} ${dy + 20}Z`, { fill: '#ead9a8', c: '#6b5530' });
const blobB = (dx, dy) => d(`M${dx + 128} ${dy + 34}C${dx + 160} ${dy + 14} ${dx + 210} ${dy + 18} ${dx + 222} ${dy + 46}C${dx + 240} ${dy + 76} ${dx + 214} ${dy + 100} ${dx + 190} ${dy + 104}C${dx + 172} ${dy + 130} ${dx + 130} ${dy + 138} ${dx + 106} ${dy + 122}L${dx + 100} ${dy + 98}L${dx + 126} ${dy + 76}L${dx + 112} ${dy + 52}Z`, { fill: '#ead9a8', c: '#6b5530' });
const e3Fossil = () => svg(196, 104, rect(0, 0, 196, 104, '#cfe6f6', 'rx="6"') + `<g transform="translate(2 0) scale(.66)">` + blobA(4, 8) + blobB(62, 8) + fossil(86, 58, 1.5) + fossil(92, 106, 1.5) + fossil(204, 62, 1.5) + fossil(192, 104, 1.5) + '</g>' + T(36, 58, 'A', { size: 19 }) + T(160, 57, 'B', { size: 19 }));
const range = (pts) => path(pts, { c: '#6e4a24', w: 1.4 }) + pts.slice(0, -1).map(([x, y], i) => { const [u, v] = pts[i + 1]; return [0.2, 0.7].map(t => volcanoShape(x + (u - x) * t, y + (v - y) * t)).join(''); }).join('');
const volcanoShape = (x, y) => d(`M${r1(x - 7)} ${r1(y + 3)}L${r1(x)} ${r1(y - 8)}L${r1(x + 7)} ${r1(y + 3)}Z`, { fill: '#a5774a', c: '#4d3014', w: 1 });
const n4Ranges = () => svg(300, 150, rect(0, 0, 300, 150, '#cfe6f6', 'rx="6"') + blobA(2, 4) + blobB(64, 4) + range([[52, 62], [78, 74], [104, 82], [122, 86]]) + range([[172, 92], [200, 98], [222, 92], [246, 82]]) + T(76, 58, 'P', { size: 16 }) + T(214, 78, 'Q', { size: 16 }));
const n4Order = () => svg(300, 100, ['globe-pangaea', 'globe-now', 'globe-split'].map((n, i) => fit(n, i * 101 + 7, 0, 84, 84).g + txt(i * 101 + 49, 98, ['(가)', '(나)', '(다)'][i], { size: 13, w: 800 })).join(''));
// 판의 경계를 얹은 세계 지도와 지점 기호
const plateMap = (w, h, pts, { q = false, lines = true, r = 9 } = {}) => {
  const m = map('world-base', 0, 0, w), b = [0, 0, w, m.h];
  return svg(w, m.h, m.g + (lines ? bounds(m, b) : '') + (q ? quakes(m, b, { r: 1.5, step: 3.4 }) : '') + pts.map(([s, lo, la, dx = 0, dy = 0]) => { const [x, y] = m.P(lo, la); return (dx || dy ? lead(x + dx, y + dy, [x, y]) : '') + mark(x + dx, y + dy, s, { r, size: r > 12 ? 21 : r + 3.5 }); }).join(''));
};
const t8Map = () => plateMap(420, 0, [['A', 90, 55], ['B', 142, 37], ['C', 22, 2]], { r: 11 });
const n4Plates = () => plateMap(300, 0, [['A', 68, 58], ['B', 260, 46], ['C', 20, 3], ['D', 134, -25], ['E', 305, -12]]);
const n4Zones = () => plateMap(300, 0, [['㉠', 142, 37], ['㉡', 288, -30], ['㉢', -30, 60], ['㉣', 134, -25], ['㉤', 110, -10]]);
const e6Quake = () => plateMap(300, 0, [['㉠', 85, 50], ['㉡', 145, 42]], { q: true, r: 15 });
const x2Quake = () => plateMap(300, 0, [['㉠', 142, 37], ['㉡', 134, -25], ['㉢', 288, -30]], { lines: false, r: 10 });
const d4Two = () => {
  const o = { lon: [60, 190], lat: [55, -50] };
  const a = map('world-base', 0, 0, 146, o), b = map('world-base', 154, 0, 146, o);
  return svg(300, a.h + 16, a.g + b.g + volcanoes(a, [0, 0, 146, a.h], { r: 3.4 }) + quakes(b, [154, 0, 146, b.h], { r: 1.6, step: 3.2 }) + txt(73, a.h + 13, '(가) 화산', { size: 12.5, w: 800 }) + txt(227, a.h + 13, '(나) 지진', { size: 12.5, w: 800 }));
};
const d4Himal = () => {
  const m = map('world-base', 0, 0, 300, { lon: [55, 185], lat: [55, -48] }), b = [0, 0, 300, m.h];
  const area = (lo0, la0, lo1, la1, s) => { const [x, y] = m.P(lo0, la0), [u, v] = m.P(lo1, la1); return rect(x, y, u - x, v - y, 'none', `stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 3"`) + T(x + 9, y + 14, s, { size: 14 }); };
  return svg(300, m.h, m.g + quakes(m, b, { r: 1.8, step: 3.2 }) + volcanoes(m, b, { r: 3.4 }) + area(68, 41, 100, 22, 'P') + area(124, 47, 153, 25, 'Q') + area(115, -17, 148, -34, 'R'));
};
// ── 마무리
const e1Section = () => {
  const cx = 30, cy = 156, A = 0.85;
  let o = quarter(cx, cy, 146, '#8a6a52') + quarter(cx, cy, 140, '#d9883f') + quarter(cx, cy, 78, '#f4bb55');
  [['A', 143, 178, 30], ['B', 110], ['C', 40]].forEach(([s, r, x, y]) => { const q = [cx + r * Math.cos(A), cy - r * Math.sin(A)]; o += x ? lead(x, y, q) + mark(x, y, s, { r: 14, size: 19 }) : mark(q[0], q[1], s, { r: 14, size: 19 }); });
  return svg(194, 165, o);
};
const e2Magma = () => svg(300, 150, magmaSection(10, 2, 280, 146) + mark(206, 52, '가', { r: 15, size: 21 }) + mark(150, 122, '나', { r: 15, size: 21 }));
const e4Cycle = () => {
  const n = (x, y, w, s, f = C.tint) => box(x, y, w, 30, f, GRN) + txt(x + w / 2, y + 20, s, { size: 16, w: 800 });
  const ar = (a, b, c, e) => arrow(a, b, c, e, { c: GRN, w: 2.2 });
  return svg(300, 125, n(4, 22, 62, '퇴적물') + ar(68, 37, 130, 37) + T(99, 14, '다져지고', { size: 14 }) + T(99, 29, '굳음', { size: 14 }) + n(132, 22, 44, 'A') + ar(178, 37, 248, 37) + T(214, 28, '열·압력', { size: 14 }) + n(250, 22, 44, 'B')
    + n(4, 82, 62, '마그마') + ar(68, 97, 130, 97) + T(99, 90, '(가)', { size: 16, fill: RED }) + n(132, 82, 66, '화성암'));
};
const e5Plate = () => svg(240, 130, rect(0, 0, 240, 130, '#cfe6f6') + d('M0 48H50L86 26L112 44L136 24L170 48H240V130H0Z', { fill: '#b98f62', c: '#4a2f16' }) + rect(0, 62, 240, 42, '#8d7a68', `stroke="#4a2f16"`) + rect(0, 104, 240, 26, '#d9702f') + line(0, 104, 240, 104, { c: '#3b1606', w: 2.6 })
  + d('M192 30h10v72h-10', { w: 1.8 }) + TS(208, 70, '판', { size: 15 }) + mark(100, 52, '가', { r: 10 }) + mark(100, 84, '나', { r: 10 }));
const e9Bed = () => svg(240, 160, fit('sandstone-bed', 0, 0, 240, 160).g);
const e10Split = () => svg(250, 100, cubes(14, 28, 62, 1) + arrow(116, 56, 144, 56, { c: GRN, w: 3 }) + cubes(158, 28, 62, 2));
const e11Streak = () => { const p = fit('streak-dark', 0, 0, 220, 130); return svg(220, 150, p.g + ['A', 'B'].map((s, i) => mark(p.at('min' + (i + 1))[0], 139, s, { r: 10 })).join('')); };
const e7Cube = () => svg(190, 144, cubes(30, 34, 84, 3) + txt(72, 138, '3 cm', { size: 15, w: 800 }));
const e8Ring = () => { const m = map('world-base', 0, 0, 300), b = [0, 0, 300, m.h]; return svg(300, m.h, m.g + quakes(m, b, { r: 1.5, step: 3.4 }) + volcanoes(m, b, { r: 3 })); };
const x1Section = () => {
  const id = 'm21u2x';
  const defs = `<defs><pattern id="${id}s" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#eed9a2"/><circle cx="2" cy="2" r="1.1" fill="#8a6a2c"/><circle cx="5.5" cy="5" r="0.9" fill="#8a6a2c"/></pattern>
<pattern id="${id}l" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#dfe4e8"/><path d="M0 0H16M0 5H16M4 0V5M12 5V10" stroke="#6b7680" stroke-width=".8" fill="none"/></pattern>
<pattern id="${id}b" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#f6e4e0"/><path d="M2 3l4 -1l2 4l-4 2zM9 8l4 1l-2 4l-3 -2z" fill="#c78f88"/><path d="M10 2l3 2l-3 1zM3 10l3 1l-2 3z" fill="#4a4540"/></pattern>
<pattern id="${id}c" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#fbf3dc"/><path d="M0 3L3 0L6 3L3 6ZM5 7L7 5L9 7L7 9Z" fill="none" stroke="#9a7a3a" stroke-width=".9"/></pattern></defs>`;
  const layer = (y, h, f) => rect(6, y, 248, h, f, `stroke="#5a4426"`);
  const shell = (x, y) => `<path d="M${x} ${y + 6}c-10 -3 -9 -12 0 -12s10 9 0 12zM${x} ${y + 6}l-4 -10M${x} ${y + 6}v-11M${x} ${y + 6}l4 -10" fill="#fff" stroke="#3c3020" stroke-width="1"/>`;
  const B = 'M150 161C146 120 156 96 172 80C186 64 210 60 226 76C242 94 236 130 246 161Z';
  let o = defs + layer(24, 26, '#b7a58e') + layer(50, 30, `url(#${id}s)`) + layer(80, 28, `url(#${id}l)`) + layer(108, 26, '#a98a68') + layer(134, 27, '#8a7f74');
  o += shell(40, 37) + shell(72, 94) + shell(36, 121) + shell(100, 37);
  o += `<path d="M126 50H158C154 60 154 70 160 80H126ZM254 50H218C226 58 232 68 234 80H254Z" fill="url(#${id}c)" stroke="#5a4426"/>`;
  o += `<path d="${B}" fill="none" stroke="#fbf3dc" stroke-width="15" opacity=".75"/>`; // 마그마에 닿아 변한 띠
  o += d(B, { fill: `url(#${id}b)`, c: '#7a3b30', w: 1.8 });
  o += mark(198, 124, 'B', { r: 11 }) + lead(276, 40, [140, 66]) + mark(284, 36, 'C', { r: 11 });
  // A는 지층 전체를 묶어 가리킨다
  return svg(322, 165, defs + `<g transform="translate(22 0)">${o.slice(defs.length)}</g>` + d('M24 24h-6v137h6', { c: INK, w: 1.8 }) + mark(10, 92, 'A', { r: 10 }));
};

const x3Strata = () => {
  const id = 'm21u2y';
  const defs = `<defs><pattern id="${id}a" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#eed9a2"/><circle cx="2" cy="2" r="1.1" fill="#8a6a2c"/><circle cx="6" cy="6" r=".9" fill="#8a6a2c"/></pattern>
<pattern id="${id}b" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#dfe4e8"/><path d="M0 0H16M0 5H16M4 0V5M12 5V10" stroke="#6b7680" stroke-width=".8" fill="none"/></pattern>
<pattern id="${id}c" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#a98a68"/><path d="M0 9L9 0" stroke="#5a4426" stroke-width="1"/></pattern></defs>`;
  const col = (x, top, name) => {
    let y = 20, o = '';
    top.forEach(([h, f, mk]) => { o += rect(x, y, 92, h, f, 'stroke="#4a3a22"'); if (mk) o += TS(x + 98, y + h / 2 + 5, mk, { size: 14 }); if (mk === '㉡') o += fossil(x + 26, y + h / 2, 1.1) + fossil(x + 64, y + h / 2, 1.1); y += h; });
    return o + txt(x + 46, 14, name, { size: 14, w: 800 });
  };
  return svg(300, 200, defs + col(28, [[28, '#8a7f74'], [36, `url(#${id}b)`, '㉠'], [44, `url(#${id}a)`, '㉡'], [36, `url(#${id}c)`, '㉢'], [28, '#b7a58e']], 'P')
    + col(176, [[48, '#c9bda8'], [36, `url(#${id}b)`, '㉠'], [44, `url(#${id}a)`, '㉡'], [36, `url(#${id}c)`, '㉢'], [8, '#8a7f74']], 'Q'));
};
const post = (x, y, s) => d(`M${x - 9} ${y}L${x} ${y - 34}L${x + 9} ${y}Z`, { fill: '#e8e2d4', w: 1.3 }) + d(`M${x - 8} ${y - 36}Q${x} ${y - 26} ${x + 8} ${y - 36}`, { w: 2 }) + mark(x, y - 52, s, { r: 11 });
const x4Station = () => svg(300, 140, rect(0, 0, 300, 140, '#dcecf7', 'rx="6"') + d('M0 96L60 88L138 96L150 108L162 96L232 86L300 94V140H0Z', { fill: '#b98f62', c: '#4a2f16' }) + line(150, 108, 150, 140, { c: RED, w: 2.4, dash: '6 3' }) + T(150, 80, '판의 경계', { size: 12.5, fill: RED }) + post(64, 89, 'A') + post(236, 87, 'B') + arrow(120, 124, 40, 124, { c: INK, w: 3, halo: true }) + arrow(180, 124, 260, 124, { c: INK, w: 3, halo: true }));
const cubes = (x, y, s, n) => { const u = s / n, k = 0.45, q = 0.3; let o = d(`M${x} ${y}h${s}v${s}h${-s}Z`, { fill: '#cdbfa8' }) + d(`M${x} ${y}l${s * k} ${-s * q}h${s}l${-s * k} ${s * q}Z`, { fill: '#e7dcc8' }) + d(`M${x + s} ${y}l${s * k} ${-s * q}v${s}l${-s * k} ${s * q}Z`, { fill: '#ab9b84' }); for (let i = 1; i < n; i++) o += line(x + i * u, y, x + i * u, y + s) + line(x, y + i * u, x + s, y + i * u) + line(x + i * u, y, x + i * u + s * k, y - s * q) + line(x + s, y + i * u, x + s + s * k, y + i * u - s * q) + line(x + s + i * u * k, y - i * u * q, x + s + i * u * k, y - i * u * q + s) + line(x + i * u * k, y - i * u * q, x + s + i * u * k, y - i * u * q); return o; };
const x5Cube = () => svg(300, 110, cubes(14, 32, 54, 1) + cubes(116, 32, 54, 4) + cubes(218, 32, 54, 2) + [[41, '(가)·(라)'], [143, '(나)'], [245, '(다)']].map(([x, s]) => txt(x, 104, s, { size: 13, w: 800 })).join(''));
export const FIGQ = { x4Station, x5Cube, x3Strata, t1Ruler, n1Rock, n1Arrows, n1Section, n1Wedge, d1State, d1Crust, i3Samples, t2Flow, t2Pie, t3Rocks, t4Cycle, n2Pie, n2Streak, n2Magma, n2Meta, n2Cycle, d2Grain, d2Path, t5Cube, t6Soil: soilLetters, n3Soil: soilLetters, n3Freeze, n3Dome, n3Bars, d3Temp, d3Stages, d3Stone, d3Scree, t7Fossil, t8Map, n4Order, n4Ranges, n4Plates, n4Zones, d4Fossil, d4Two, d4Himal, e1Section, e2Magma, e3Fossil, e4Cycle, e5Plate, e6Quake, e7Cube, e8Ring, e9Bed, e10Split, e11Streak, x1Section, x2Quake };
