// 고1 통합과학1 3단원 문항·유형·평가 그림
import { C, svg, SHOTS, img, imgW, imgH, r1, T, TS, TE, sub, sup, CO2, line, poly, path, rect, box, circ, dot, tri, A, Q, lead, tag, pill, graph } from './h1-u03.fig-lib.js';

const RED = '#d2372c', BLUE = '#1f66c0', GREEN = '#24804f', ORANGE = '#c2691a', INK = C.ink, GRID = '#d9d0bd';
// 3D 그림 안의 자리를 화면 좌표로
const at = (im, k) => im.at(k);
const quake = (x, y, r = 4) => circ(x, y, r, RED, 'stroke="#fff" stroke-width="1.4"');

// ══ 01 지구시스템 ══
function t1Temp() {
  const G = graph({ x0: 46, y0: 186, w: 200, h: 152, xlo: -100, xm: 40, ym: 110, xticks: [-100, -50, 0], yticks: [0, 11, 50, 85, 110], grid: false, size: 13 });
  let o = '';
  const bands = [[0, 11, '#dcecf8', '㉠'], [11, 50, '#f3f1e2', '㉡'], [50, 85, '#e3eef4', '㉢'], [85, 110, '#f4ecf2', '㉣']];
  for (const [a, b, f] of bands) o += rect(46, G.Y(b), 200, G.Y(a) - G.Y(b), f);
  for (const h of [11, 50, 85]) o += line(46, G.Y(h), 246, G.Y(h), { c: '#8a7f6a', w: 1, dash: '5 4' });
  o += G.g;
  const pts = [[15, 0], [-56, 11], [-56, 20], [-3, 50], [-3, 55], [-90, 85], [20, 110]].map(([t, h]) => [G.X(t), G.Y(h)]);
  o += poly(pts, { c: RED, w: 3 });
  for (const [a, b, , n] of bands) o += T(266, (G.Y(a) + G.Y(b)) / 2 + 5.5, n, { size: 16 });
  o += TS(6, 14, '높이(km)', { size: 13 }) + TE(290, 214, '기온(℃)', { size: 13 });
  return svg(300, 220, o);
}

function t1Plate() {
  const p = imgH('plate-subduct-wide', 29, 0, 200);
  let o = p.g;
  const pl = at(p, 'plateL'), pr = at(p, 'plateR');
  o += A(pl[0] - 44, pl[1] - 4, pl[0] + 8, pl[1] + 3, { w: 4, head: 12, halo: true });
  o += A(pr[0] + 26, pr[1] + 26, pr[0] - 26, pr[1] + 32, { w: 4, head: 12, halo: true });
  const names = ['㉠', '㉡', '㉢'];
  ['quake1', 'quake2', 'quake3'].forEach((q, i) => { const [x, y] = at(p, q); const [ox, oy] = [[-46, 16], [-44, 26], [-46, 17]][i]; o += quake(x, y, 5) + lead(x - 3, y + 2, x + ox, y + oy) + tag(x + ox, y + oy, names[i], { r: 12, size: 16 }); });
  return svg(380, 200, o);
}

function d1Five() {
  const f = imgH('five', 37, 0, 130);
  let o = f.g;
  const spot = (k, lx, ly, n) => { const [x, y] = at(f, k); return lead(x, y, lx, ly) + tag(lx, ly, n, { r: 11.5, size: 15 }); };
  o += spot('air', 20, 52, '㉠') + spot('space', 20, 14, '㉤') + spot('sea', 20, 102, '㉢') + spot('forest', 282, 70, '㉣') + spot('ground', 282, 116, '㉡');
  return svg(300, 130, o);
}

// 내신용: 지구를 4분의 1로 자른 단면(깊이 없음). 개념 쪽 입체 그림과 다르게 그린다.
function d1Earth() {
  const cx = 14, cy = 168, R = 158, t = 30 * Math.PI / 180;
  const quarter = (r, fill) => path(`M${cx} ${cy}L${cx} ${r1(cy - r)}A${r} ${r} 0 0 1 ${r1(cx + r)} ${cy}Z`, { c: '#5a3416', w: 1.4, fill });
  const ro = R * 3500 / 6400, ri = R * 1300 / 6400;
  let o = quarter(R, '#7a5232') + quarter(R - 6, '#d9803a') + quarter(ro, '#f2b33d') + quarter(ri, '#fbe08a');
  [[R - 3, 'A', 22], [(R - 6 + ro) / 2, 'B', 66], [(ro + ri) / 2, 'C', 110], [ri * 0.55, 'D', 152]].forEach(([r, n, ty]) => {
    o += lead(r1(cx + r * Math.sin(t)), r1(cy - r * Math.cos(t)), 204, ty) + tag(216, ty, n, { r: 13, size: 17 });
  });
  return svg(240, 176, o);
}
// 평가용: 지구 중심에서 편 부채꼴 단면. 지각은 얇아 두께를 키워 그린다.
function e1Earth() {
  const cx = 150, cy = 232, R = 204, a = 30 * Math.PI / 180;
  const sector = (r, fill) => path(`M${cx} ${cy}L${r1(cx - r * Math.sin(a))} ${r1(cy - r * Math.cos(a))}A${r} ${r} 0 0 1 ${r1(cx + r * Math.sin(a))} ${r1(cy - r * Math.cos(a))}Z`, { c: '#5a3416', w: 1.4, fill });
  const ro = R * 3500 / 6400, ri = R * 1300 / 6400;
  let o = sector(R, '#7a5232') + sector(R - 7, '#d9803a') + sector(ro, '#f2b33d') + sector(ri, '#fbe08a');
  for (const [r, t] of [[R, '0 km'], [ro, '2900 km'], [ri, '5100 km']]) {
    const x = cx - r * Math.sin(a), y = cy - r * Math.cos(a);
    o += line(x - 8, y, x, y, { w: 1.2 }) + TE(x - 11, y + 6, t, { size: 16, w: 600 });
  }
  o += TE(cx - 11, cy + 6, '6400 km', { size: 16, w: 600 }) + line(cx - 8, cy, cx, cy, { w: 1.2 });
  [[R - 3.5, 'A', 20], [(R - 7 + ro) / 2, 'B', 66], [(ro + ri) / 2, 'C', 120], [ri * 0.6, 'D', 182]].forEach(([r, n, ty]) => {
    o += lead(cx + 4, cy - r, 268, ty) + tag(280, ty, n, { r: 13, size: 17 });
  });
  return svg(300, 244, o);
}

function d1Coast() {
  const a = imgH('coast-wave', 6, 2, 104), b = imgH('leaf-sun', 190, 2, 104);
  let o = a.g + b.g;
  const [sx, sy] = at(a, 'swash');
  o += Q(sx + 10, sy + 30, sx + 34, sy + 30, sx + 46, sy + 6, { c: '#6b4a1e', w: 3, head: 10, halo: true });
  const [ax, ay] = at(b, 'air'), [lx, ly] = at(b, 'leaf');
  o += A(ax + 2, ay + 18, lx - 6, ly + 6, { c: '#1d5688', w: 3, head: 10, halo: true }) + pill(ax + 40, ay + 36, '이산화 탄소', { size: 15.5 });
  o += T(80, 124, '(가)', { size: 15.5 }) + T(259, 124, '(나)', { size: 15.5 });
  return svg(340, 128, o);
}

function d1Dust() {
  const d = imgH('dust-sea', 9, 0, 110);
  let o = d.g;
  const [dx, dy] = at(d, 'dustStart'), [ex, ey] = at(d, 'dustEnd');
  o += A(dx + 14, dy - 24, ex - 60, ey - 32, { c: '#7a4a12', w: 3, head: 10, halo: true }) + pill(150, 14, '바람', { size: 15.5 });
  const [fx, fy] = at(d, 'fall');
  o += A(fx - 6, fy - 32, fx - 6, fy - 2, { c: '#7a4a12', w: 3, head: 10, halo: true });
  const [sx, sy] = [fx - 4, fy + 8];
  o += lead(sx, sy, 297, 62) + `<defs><clipPath id="d1dz"><circle cx="322" cy="60" r="31"/></clipPath></defs>` + circ(322, 60, 33, '#cfe8f5', `stroke="${INK}" stroke-width="1.6"`) + `<g clip-path="url(#d1dz)">${img('plankton', 291, 30, 62, 60).g}</g>`;
  o += pill(315, 98, '플랑크톤', { size: 15.5 });
  return svg(360, 110, o);
}

function d1Arrows() {
  let o = '';
  const node = (x, y, n, fill, c) => circ(x, y, 27, fill, `stroke="${c}" stroke-width="2"`) + T(x, y + 5.5, n, { size: 15, fill: c, halo: '' });
  o += node(125, 29, '기권', '#eaf3fb', '#1d5688') + node(36, 114, '지권', '#f8eedf', '#8a5a1e') + node(214, 114, '수권', '#e4f1fb', '#1f66c0');
  o += A(98, 38, 46, 86, { w: 2.4, head: 10 }) + tag(58, 50, '㉠', { r: 12, size: 16.5 });
  o += A(63, 101, 112, 56, { w: 2.4, head: 10 }) + tag(101, 89, '㉡', { r: 12, size: 16.5 });
  o += A(147, 46, 196, 92, { w: 2.4, head: 10 }) + tag(185, 56, '㉢', { r: 12, size: 16.5 });
  return svg(250, 145, o);
}

function d1Cycle() {
  const L = imgH('water-land', 5, 0, 170);
  let o = L.g;
  const arrow = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { c: '#0c3f7a', w: 3, head: 10, halo: true });
  const lab = (x, y, a, b, w = 70) => box(x - w / 2 - 4, y - 18, w + 8, 36, { fill: '#fff', c: '#0c3f7a', sw: 1, rx: 7 }) + T(x, y - 3, a, { size: 13.5, halo: '' }) + T(x, y + 14, b, { size: 15, fill: '#0c3f7a', halo: '' });
  o += arrow(44, 122, 44, 38) + lab(42, 84, '바다 증발', '350', 66);
  o += arrow(112, 36, 112, 120) + lab(120, 64, '바다 강수', '318', 66);
  o += arrow(130, 17, 228, 17) + pill(178, 18, '수증기', { size: 13.5 });
  o += arrow(312, 34, 312, 100) + lab(318, 66, '육지 강수', '100', 66);
  o += arrow(224, 108, 240, 40) + lab(192, 74, '육지 증발', 'B', 62);
  o += arrow(230, 130, 134, 122) + lab(182, 150, '강·지하수', 'A', 70);
  return svg(360, 170, o);
}

function d1Two() {
  const a = imgH('rift', 14, 2, 101), b = imgH('plate-subduct', 204, 2, 101);
  return svg(360, 122, a.g + b.g + T(85, 118, '(가)', { size: 14 }) + T(264, 118, '(나)', { size: 14 }));
}

function d1Depth() {
  const x0 = 64, y0 = 38, w = 254, h = 90;
  const X = v => x0 + v / 600 * w, Y = v => y0 + v / 600 * h;
  let o = '';
  for (const v of [200, 400, 600]) o += line(X(v), y0, X(v), y0 + h, { c: GRID, w: 0.9 }) + line(x0, Y(v), x0 + w, Y(v), { c: GRID, w: 0.9 });
  o += line(x0, y0, x0 + w + 6, y0, { w: 1.4 }) + line(x0, y0, x0, y0 + h + 4, { w: 1.4 });
  for (const v of [0, 200, 400, 600]) { o += line(X(v), y0 - 4, X(v), y0, { w: 1.1 }) + T(X(v), y0 - 8, v, { size: 14.5, w: 600 }); if (v) o += line(x0 - 4, Y(v), x0, Y(v), { w: 1.1 }) + TE(x0 - 7, Y(v) + 5, v, { size: 14.5, w: 600 }); }
  const seed = i => { const s = Math.sin(i * 91.7) * 43758.5; return s - Math.floor(s); };
  for (let i = 0; i < 26; i++) {
    const x = 18 + i * 22.6 + (seed(i) - 0.5) * 14, d = Math.max(8, x * 0.93 + (seed(i + 50) - 0.5) * 60);
    o += circ(X(x), Y(d), 3, RED);
  }
  o += path(`M${X(0) - 7} ${y0 - 1}L${X(0)} ${y0 + 9}L${X(0) + 7} ${y0 - 1}`, { w: 2.2, fill: '#fff' });
  o += lead(X(0) + 6, y0 + 8, X(70), y0 + 24) + TS(X(72), y0 + 28, '해구', { size: 14.5 });
  o += T(x0 - 14, 12, '서', { size: 14 }) + T(x0 + w, 12, '동', { size: 14 }) + T(x0 + w / 2, 12, '가로 거리(km)', { size: 14.5, w: 600 });
  o += `<g transform="rotate(-90 12 ${y0 + h / 2})">${T(12, y0 + h / 2 + 4, '깊이(km)', { size: 14.5, w: 600 })}</g>`;
  return svg(340, 135, o);
}

function d1Temp() {
  const G = graph({ x0: 52, y0: 86, w: 256, h: 62, xlo: -2, xm: 4, ylo: -0.6, ym: 0.2, xticks: [-2, -1, 0, 1, 2, 3, 4], yticks: [-0.5, 0], grid: false, size: 14.5 });
  let o = line(52, G.Y(0), 308, G.Y(0), { c: '#8a7f6a', w: 1, dash: '5 4' }) + G.g;
  const v = [[-2, 0.02], [-1, -0.03], [0, 0.01], [1, -0.5], [2, -0.33], [3, -0.14], [4, -0.02]].map(([x, y]) => [G.X(x), G.Y(y)]);
  o += poly(v, { c: RED, w: 2.8 }) + v.map(p => dot(...p, 3, RED)).join('');
  o += A(G.X(0), 8, G.X(0), G.Y(0.04), { c: INK, w: 2.4, head: 9 }) + TS(G.X(0) + 7, 17, '분출', { size: 15 });
  o += TS(2, 13, '기온 편차(℃)', { size: 14.5 }) + TE(334, 118, '분출한 해를 0으로 한 햇수(년)', { size: 14.5 });
  return svg(336, 126, o);
}

function d1Flat() {
  const f = imgH('tidal-flat', 8, 0, 125);
  let o = f.g;
  const [mx, my] = at(f, 'moon'); o += pill(mx + 34, my, '달', { size: 13.5 });
  const [wx, wy] = at(f, 'worm'); o += lead(wx, wy, wx + 40, wy - 26) + pill(wx + 62, wy - 30, '갯지렁이', { size: 13.5 });
  const [sx, sy] = at(f, 'weed'); o += lead(sx, sy, sx + 14, sy - 30) + pill(sx + 30, sy - 38, '바닷말', { size: 13.5 });
  return svg(330, 125, o);
}

function x1Layers() {
  let o = '';
  const G = graph({ x0: 44, y0: 300, w: 150, h: 258, xlo: -90, xm: 30, ym: 100, xticks: [-60, 0], yticks: [0, 20, 40, 60, 80, 100], grid: false, size: 15 });
  o += rect(44, G.Y(50), 150, G.Y(11) - G.Y(50), '#f6efd4');
  for (const h of [11, 50, 85]) o += line(44, G.Y(h), 194, G.Y(h), { c: '#8a7f6a', w: 1, dash: '5 4' });
  o += G.g;
  const pts = [[15, 0], [-56, 11], [-56, 20], [-3, 50], [-3, 55], [-85, 85], [-40, 100]].map(([t, h]) => [G.X(t), G.Y(h)]);
  o += poly(pts, { c: RED, w: 3 }) + tag(G.X(8), G.Y(32), 'A', { r: 13, size: 17 });
  o += TS(8, 20, '높이(km)', { size: 15 }) + TE(214, 340, '기온(℃)', { size: 15 });
  const x0 = 278, y0 = 42, w = 140, h = 258, X = t => x0 + t / 25 * w, Y = d => y0 + d / 1000 * h;
  o += rect(x0, Y(0), w, Y(200) - Y(0), '#dcecf8') + rect(x0, Y(200), w, Y(700) - Y(200), '#b9d6ee') + rect(x0, Y(700), w, Y(1000) - Y(700), '#93bbe0');
  for (const d of [200, 700]) o += line(x0, Y(d), x0 + w, Y(d), { c: '#3d6a96', w: 1, dash: '5 4' });
  o += A(x0, y0, x0 + w + 10, y0, { w: 1.4 }) + A(x0, y0, x0, y0 + h + 12, { w: 1.4 });
  for (const t of [0, 10, 20]) o += line(X(t), y0 - 4, X(t), y0, { w: 1.1 }) + T(X(t), y0 - 8, t, { size: 15, w: 600 });
  for (const d of [200, 700, 1000]) o += line(x0 - 4, Y(d), x0, Y(d), { w: 1.1 }) + TE(x0 - 7, Y(d) + 5, d, { size: 15, w: 600 });
  o += poly([[X(20), Y(0)], [X(20), Y(200)], [X(14), Y(350)], [X(8), Y(520)], [X(5), Y(700)], [X(3.5), Y(1000)]], { c: BLUE, w: 3 });
  o += tag(X(7), Y(100), 'B', { r: 13, size: 17 }) + tag(X(19), Y(450), 'C', { r: 13, size: 17 });
  o += TS(246, 14, '깊이(m)', { size: 15 }) + TE(436, 20, '수온(℃)', { size: 15 });
  return svg(440, 347, o);
}

function x1Fire() {
  const f = imgH('fire-runoff', 10, 0, 239);
  let o = f.g;
  const arrow = (a, b, c, d, col) => A(a, b, c, d, { c: col, w: 4.5, head: 14, halo: true });
  const [sx, sy] = at(f, 'smoke');
  o += arrow(sx + 52, sy + 66, sx + 68, sy + 14, INK) + tag(sx + 84, sy + 36, '㉠', { r: 14, size: 19 });
  const [bx, by] = at(f, 'bare'), [rx, ry] = at(f, 'river');
  o += arrow(bx - 4, by - 6, rx + 30, ry + 16, '#6b3d12') + tag(bx - 20, by - 14, '㉡', { r: 14, size: 19 });
  const [mx, my] = at(f, 'mudSea'), [cx, cy] = at(f, 'cloud');
  o += Q(mx + 26, my - 22, mx + 16, cy - 10, cx + 58, cy - 6, { c: BLUE, w: 4.5, head: 14, halo: true }) + tag(mx + 18, my - 80, '㉢', { r: 14, size: 19 });
  o += pill(sx + 4, sy + 6, `연기·${CO2}`, { size: 17, w: 72 });
  return svg(480, 239, o);
}

function x1Carbon() {
  let o = '';
  const node = (x, y, w, name, fill, c, shot) => {
    let s = box(x, y, w, 76, { fill, c, sw: 1.8, rx: 12 });
    s += img(shot, x + 8, y + 5, w - 16, 42).g;
    return s + T(x + w / 2, y + 68, name, { size: 16.5, fill: c, halo: '' });
  };
  o += node(148, 4, 144, `대기의 ${CO2}`, '#c3dcf3', '#14466e', 'cloud');
  o += node(4, 110, 144, '생물의 유기물', '#eef6e6', '#2e6b2e', 'tree-roots');
  o += node(292, 110, 144, '바닷물', '#e4f1fb', '#1f66c0', 'coast-wave');
  o += node(124, 231, 144, '화석 연료', '#efe9e2', '#4a3a2a', 'coal');
  o += node(292, 231, 144, '석회암', '#f4efe2', '#7a6a45', 'limestone');
  const ar = (a, b, c, d, t, tx, ty) => A(a, b, c, d, { c: INK, w: 3, head: 12 }) + (t ? tag(tx, ty, t, { r: 13, size: 17 }) : '');
  o += ar(154, 80, 82, 108, 'A', 101, 82);
  o += ar(106, 110, 178, 82, '');
  o += ar(196, 229, 196, 83, 'B', 217, 170);
  o += ar(364, 188, 364, 229, 'C', 386, 208);
  o += ar(342, 108, 274, 82, '') + ar(252, 82, 318, 108, '');
  o += ar(76, 188, 138, 229, '');
  return svg(440, 311, o);
}

function x1ABC() {
  const p = imgH('plate-abc', 20, 2, 236);
  let o = p.g;
  const [rx, ry] = at(p, 'ridge'), [tx, ty] = at(p, 'trench'), [cx, cy] = at(p, 'continent');
  const name = (x, y, t) => tag(x, y, t, { r: 14, size: 18 });
  const lx = 20 + 0.11 * 379, bx = (rx + tx) / 2 + 4;
  o += name(lx, ry - 40, 'A') + name(bx, ry - 40, 'B') + name(cx - 18, cy - 40, 'C');
  const ar = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { w: 4.5, head: 14, halo: true });
  o += ar(lx + 30, ry + 6, lx - 24, ry + 9) + ar(bx - 22, ry + 4, bx + 26, ry + 6) + ar(cx - 4, cy + 4, cx - 54, cy + 9);
  o += lead(rx, ry - 4, rx, 34) + pill(rx, 22, '(가)', { size: 17 }) + lead(tx, ty - 6, tx + 4, 34) + pill(tx + 4, 22, '(나)', { size: 17 });
  return svg(420, 238, o);
}


// ══ 02 중력과 운동 ══
const ball = (name, x, y, r) => img(name, x - r, y - r, 2 * r, 2 * r).g;

function t2Strobe() {
  const k = 3, y0 = 28, Y = v => y0 + v * k, X = v => 108 + v * k;
  let o = '';
  for (let v = 0; v <= 50; v += 10) o += line(40, Y(v), X(60) + 14, Y(v), { c: GRID, w: 1 }) + TE(34, Y(v) + 4.5, v, { size: 13, w: 600 });
  for (let v = 0; v <= 60; v += 10) o += line(X(v), Y(0), X(v), Y(50), { c: GRID, w: 1 });
  o += line(72, Y(0), 72, Y(50), { c: GRID, w: 1 });
  for (const v of [0, 20, 40, 60]) o += T(X(v), Y(50) + 17, v, { size: 13, w: 600 });
  const ys = [0, 4.9, 19.6, 44.1], xs = [0, 20, 40, 60];
  ys.forEach((v, i) => { o += ball('ball-steel', 72, Y(v), 7.5) + ball('ball-steel', X(xs[i]), Y(v), 7.5); });
  o += T(72, 16, '(가)', { size: 15 }) + T(X(30), 16, '(나)', { size: 15 });
  o += TS(8, 16, '(cm)', { size: 12.5 }) + TE(318, 208, '수평 거리(cm)', { size: 12.5 });
  return svg(320, 215, o);
}

// 지구 둘레를 도는 천체에서 뻗은 화살표 넷 (angle: 지구 중심에서 본 방향, 도)
function orbitFig({ W, H, cx, cy, er, R, body, bw, deg = 45, arrows, L = 40, extra = '' }) {
  const a = deg * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), px = cx + R * ux, py = cy + R * uy;
  const dirs = { out: [ux, uy], in: [-ux, -uy], fwd: [uy, -ux], back: [-uy, ux] };
  let o = circ(cx, cy, R, 'none', 'stroke="#6b5a3a" stroke-width="1.4" stroke-dasharray="6 5"');
  o += imgW('globe-atmo', cx - er, cy - er, 2 * er).g;
  // 도는 방향(시계 반대)
  const b = (deg + 150) * Math.PI / 180, bx = cx + R * Math.cos(b), by = cy - R * Math.sin(b);
  o += tri(bx - Math.sin(b) * 8, by - Math.cos(b) * 8, -Math.sin(b), -Math.cos(b), 11, 6, '#6b5a3a');
  for (const [name, dir] of arrows) {
    const [dx, dy] = dirs[dir];
    o += A(px + dx * 12, py + dy * 12, px + dx * (12 + L), py + dy * (12 + L), { w: 2.8, head: 10, halo: true });
    o += T(px + dx * (L + 25), py + dy * (L + 25) + 5, name, { size: 15 });
  }
  const s = SHOTS[body];
  o += img(body, px - bw / 2, py - bw * s.h / s.w / 2, bw, bw * s.h / s.w).g;
  return svg(W, H, o + extra);
}
const t2Orbit = () => orbitFig({ W: 260, H: 240, cx: 112, cy: 140, er: 44, R: 86, body: 'satellite', bw: 46, L: 36, arrows: [['㉠', 'fwd'], ['㉡', 'out'], ['㉢', 'in'], ['㉣', 'back']], extra: TS(190, 100, 'P', { size: 15 }) });

const d2Drop = () => svg(150, 210, imgH('cliff-hand', 0, 0, 209).g);

function d2Graph() {
  const G = graph({ x0: 46, y0: 224, w: 248, h: 190, xm: 3, ym: 40, xticks: [0, 1, 2, 3], yticks: [0, 10, 20, 30, 40], size: 16.5 });
  let o = G.g;
  const L = (a, b, n, c, dy = 5) => line(G.X(0), G.Y(a), G.X(3), G.Y(b), { c, w: 2.6 }) + TS(G.X(3) + 8, G.Y(b) + dy, n, { size: 17, fill: c });
  o += L(0, 39, 'A', '#7a4a9a') + L(0, 29.4, 'B', RED) + L(0, 15, 'C', GREEN) + L(9.8, 9.8, 'D', ORANGE) + L(10, 24.7, 'E', BLUE);
  o += TS(6, 14, '속력(m/s)', { size: 16.5 }) + TE(326, 265, '시간(s)', { size: 16.5 });
  return svg(340, 272, o);
}

function d2Tube() {
  const t = imgH('drop-tubes', 24, 2, 134);
  let o = t.g;
  const [a] = at(t, 'tubeA'), [b] = at(t, 'tubeB'), [px, py] = at(t, 'pump');
  o += T(a, 151, '(가)', { size: 16 }) + T(b, 151, '(나)', { size: 16 }) + T(px + 8, 151, '펌프', { size: 16 });
  return svg(230, 155, o);
}

function d2Roof() {
  const bd = imgH('building', 2, 2, 156);
  let o = bd.g;
  const [ex, ey] = at(bd, 'edge'), gy = 2 + 156 * 0.985;
  o += line(ex - 6, gy, 298, gy, { c: '#6b5a3a', w: 2.4 });
  const x1 = ex + 8, y1 = ey - 8, x2 = 250, y2 = gy - 7;
  o += path(`M${r1(x1)} ${r1(y1)}Q${r1((x1 + x2) / 2)} ${r1(y1)} ${x2} ${r1(y2)}`, { c: INK, w: 1.8, dash: '6 5' });
  o += ball('ball-red', x1, y1, 7) + A(x1 + 10, y1, x1 + 52, y1, { w: 2.8, head: 10, halo: true }) + TS(x1 + 58, y1 + 5, '8 m/s', { size: 16 });
  o += ball('ball-red', x2, y2, 7) + pill(232, 108, '1.5초 뒤 닿음', { size: 16 });
  return svg(300, 160, o);
}

function d2AB() {
  const gy = 184, hy = 44;
  let o = line(20, gy, 300, gy, { c: '#6b5a3a', w: 2.6 });
  o += line(30, hy, 196, hy, { c: '#8a7f6a', w: 1, dash: '3 4' });
  o += A(36, (hy + gy) / 2, 36, hy + 2, { w: 1.3, head: 8 }) + A(36, (hy + gy) / 2, 36, gy - 2, { w: 1.3, head: 8 }) + T(36, (hy + gy) / 2 - 8, '같은', { size: 15.5 }) + T(36, (hy + gy) / 2 + 11, '높이', { size: 15.5 });
  o += line(98, hy + 14, 98, hy + 62, { c: INK, w: 1.6, dash: '5 4' });
  o += path(`M166 ${hy}Q198 ${hy} 228 ${hy + 34}`, { c: INK, w: 1.6, dash: '5 4' });
  o += ball('ball-red', 98, hy, 11) + ball('ball-blue', 156, hy, 11);
  o += T(98, 20, 'A', { size: 17 });
  o += T(156, 20, 'B', { size: 17 }) + A(174, hy - 16, 232, hy - 16, { w: 2.8, head: 10 }) + TS(238, hy - 11, '던짐', { size: 16 }) + TE(84, 20, '놓음', { size: 16 });
  return svg(320, 200, o);
}

function d2VxVy() {
  let o = '';
  const G1 = graph({ x0: 40, y0: 134, w: 128, h: 96, xm: 3, ym: 6, yticks: [3], size: 16, grid: false });
  const G2 = graph({ x0: 242, y0: 134, w: 128, h: 96, xm: 3, ym: 6, size: 14, grid: false });
  o += G1.g + G2.g + line(G1.X(0), G1.Y(3), G1.X(3), G1.Y(3), { c: RED, w: 3 }) + line(G2.X(0), G2.Y(0), G2.X(2.8), G2.Y(5.6), { c: BLUE, w: 3 });
  o += TS(4, 16, '속력(m/s)', { size: 16 }) + TS(206, 16, '속력(m/s)', { size: 16 }) + TE(186, 154, '시간(s)', { size: 16 }) + TE(388, 154, '시간(s)', { size: 16 });
  o += T(104, 166, '(가)', { size: 16 }) + T(306, 166, '(나)', { size: 16 }) + T(33, 151, '0', { size: 16, w: 600 }) + T(235, 151, '0', { size: 16, w: 600 });
  return svg(400, 170, o);
}

const d2Moon = () => orbitFig({ W: 240, H: 220, cx: 100, cy: 128, er: 33, R: 76, body: 'moon', bw: 22, L: 34, arrows: [['A', 'fwd'], ['B', 'out'], ['C', 'in'], ['D', 'back']], extra: T(100, 182, '지구', { size: 17 }) + TS(166, 93, '달', { size: 17 }) });

function d2Cannon() {
  const e = imgH('cannon-earth', 58, 2, 180);
  let o = e.g;
  const [mx, my] = at(e, 'muzzle'), [cx, cy] = at(e, 'center'), er = e.at('surfaceRight')[0] - cx;
  const R = Math.hypot(mx - cx, my - cy), a0 = Math.atan2(mx - cx, cy - my);
  const P = (r, t) => [cx + r * Math.sin(t), cy - r * Math.cos(t)];
  const end = a0 + 2 * Math.PI - 0.32;
  const [qx, qy] = P(R, end);
  o += path(`M${r1(mx)} ${r1(my)}A${r1(R)} ${r1(R)} 0 1 1 ${r1(qx)} ${r1(qy)}`, { c: GREEN, w: 2.2, dash: '7 4' }) + tri(...P(R, end + 0.05), Math.cos(end), Math.sin(end), 10, 6, GREEN);
  const [ax, ay] = P(er + 1, 0.72), [bx, by] = P(er + 1, 1.86);
  o += path(`M${r1(mx)} ${r1(my)}Q${r1(ax - 4)} ${r1(my + 6)} ${r1(ax)} ${r1(ay)}`, { c: RED, w: 2.6 });
  o += path(`M${r1(mx)} ${r1(my)}C${r1(mx + 58)} ${r1(my + 4)} ${r1(bx + 22)} ${r1(by - 54)} ${r1(bx)} ${r1(by)}`, { c: BLUE, w: 2.6 });
  o += dot(ax, ay, 4, RED) + dot(bx, by, 4, BLUE);
  o += tag(ax - 14, ay + 2, 'A', { r: 12, size: 16.5, c: RED }) + tag(bx + 15, by + 4, 'B', { r: 12, size: 16.5, c: BLUE }) + tag(...P(R, -1.35), 'C', { r: 12, size: 16.5, c: GREEN });
  return svg(260, 220, o);
}

function d2Sys() {
  let o = imgW('moon', 14, 8, 30).g + imgW('globe-atmo', 6, 52, 92).g;
  o += imgH('coast-wave', 108, 46, 96 * 5 / 7).g.replace('', '');
  o += imgH('tree-roots', 222, 8, 138).g;
  o += T(58, 28, '달', { size: 16 }) + T(52, 164, '지구', { size: 16 }) + T(156, 164, '바다', { size: 16 }) + T(269, 164, '뿌리 내린 나무', { size: 16 });
  return svg(320, 170, o).replace('viewBox="0 0 320 170"', 'viewBox="0 0 320 170"');
}

function x2EarthMoon() {
  const G = graph({ x0: 50, y0: 238, w: 270, h: 204, xm: 3, ym: 30, xticks: [0, 1, 2, 3], yticks: [0, 10, 20, 30], size: 15 });
  let o = G.g;
  o += line(G.X(0), G.Y(0), G.X(3), G.Y(29.4), { c: RED, w: 3 }) + line(G.X(0), G.Y(0), G.X(3), G.Y(4.8), { c: BLUE, w: 3 });
  o += TS(G.X(3) + 8, G.Y(29.4) + 6, 'A', { size: 17, fill: RED }) + TS(G.X(3) + 8, G.Y(4.8) + 4, 'B', { size: 17, fill: BLUE });
  o += TS(6, 14, '속력(m/s)', { size: 15 }) + TE(348, 278, '시간(s)', { size: 15 });
  return svg(360, 282, o);
}

function x2AB() {
  const k = 4, X = v => 48 + v * k, Y = v => 68 + v * k;
  let o = '';
  for (let v = 0; v <= 50; v += 10) o += line(X(0), Y(v), X(92), Y(v), { c: GRID, w: 1.1 }) + TE(X(0) - 9, Y(v) + 5.5, v, { size: 16, w: 600 });
  for (let v = 0; v <= 90; v += 10) o += line(X(v), Y(0), X(v), Y(50), { c: GRID, w: 1.1 }) + T(X(v), Y(50) + 21, v, { size: 16, w: 600 });
  const ys = [0, 4.9, 19.6, 44.1];
  for (const [xs, c] of [[[0, 20, 40, 60], BLUE], [[0, 30, 60, 90], RED]]) o += poly(xs.map((x, i) => [X(x), Y(ys[i])]), { c, w: 1.4, dash: '5 5' });
  for (let i = 1; i < 4; i++) o += ball('ball-blue', X(20 * i), Y(ys[i]), 9) + ball('ball-red', X(30 * i), Y(ys[i]), 9);
  o += ball('ball-steel', X(0), Y(0), 9) + T(X(0) + 4, Y(0) - 16, '출발', { size: 15 });
  o += T(X(60) - 20, Y(44.1) + 6, 'A', { size: 19, fill: BLUE }) + T(X(90) - 20, Y(44.1) + 6, 'B', { size: 19, fill: RED });
  o += TS(6, 26, '낙하 거리(cm)', { size: 15 }) + TE(432, 318, '수평 거리(cm)', { size: 15 }) + TE(432, 26, '0.1초 간격', { size: 15 });
  return svg(440, 327, o);
}

const x2Sat = () => orbitFig({ W: 240, H: 240, cx: 102, cy: 138, er: 42, R: 82, body: 'satellite', bw: 44, L: 36, arrows: [['(가)', 'in'], ['(나)', 'fwd'], ['(다)', 'out']], extra: TS(176, 104, 'P', { size: 15 }) });


// ══ 03 힘과 안전 ══
const frac = (x, y, n, d, after = '', size = 13) => T(x, y - size * 0.55, n, { size: size * 0.92 }) + line(x - size * 0.45, y - size * 0.3, x + size * 0.45, y - size * 0.3, { w: 1.3 }) + T(x, y + size * 0.55, d, { size: size * 0.92 }) + (after ? TS(x + size * 0.65, y + 2, after, { size }) : '');
const ground = (x1, x2, y) => line(x1, y, x2, y, { c: '#6b5a3a', w: 2.6 });

function t3Hammer() {
  const h = imgH('hammer', 18, 0, 158);
  let o = h.g;
  o += A(172, 30, 172, 112, { c: RED, w: 5, head: 15, halo: true }) + T(192, 76, '내리침', { size: 12.5 });
  return svg(220, 160, o);
}

function t3Ft() {
  const G = graph({ x0: 58, y0: 160, w: 232, h: 124, xm: 0.002, ym: 4000, xticks: [0, 0.001, 0.002], yticks: [4000], size: 15.5, grid: false });
  let o = poly([[G.X(0), G.Y(0)], [G.X(0.001), G.Y(4000)], [G.X(0.002), G.Y(0)]], { c: RED, w: 2.8, fill: '#f6dcd5' });
  o += line(G.X(0.001), G.Y(0), G.X(0.001), G.Y(4000), { c: '#8a7f6a', w: 1, dash: '4 4' }) + line(G.X(0), G.Y(4000), G.X(0.001), G.Y(4000), { c: '#8a7f6a', w: 1, dash: '4 4' });
  o += G.g + TS(20, 14, '힘(N)', { size: 15.5 }) + TE(338, 197, '시간(s)', { size: 16 });
  return svg(340, 205, o);
}

function d3Scene() {
  const a = imgW('tablecloth', 2, 26, 168), b = imgW('nail-magnet', 176, 44, 140), c = imgH('umbrella-spin', 320, 8, 118);
  let o = a.g + b.g + c.g;
  const [hx, hy] = at(a, 'hand');
  o += A(hx + 2, hy - 14, hx + 40, hy - 14, { c: INK, w: 3.5, head: 12, halo: true });
  const [mx, my] = at(b, 'magnet'), [nx, ny] = at(b, 'nail');
  o += A(nx + 16, ny + 14, mx + 30, my + 20, { c: INK, w: 3, head: 10, halo: true });
  const [ux, uy] = at(c, 'umbrella');
  o += Q(ux - 36, uy + 8, ux, uy - 16, ux + 38, uy + 6, { c: INK, w: 3, head: 10, halo: true });
  o += T(84, 150, '(가)', { size: 16 }) + T(246, 150, '(나)', { size: 16 }) + T(384, 150, '(다)', { size: 16 });
  return svg(440, 160, o);
}

function d3Vt() {
  const G = graph({ x0: 46, y0: 162, w: 260, h: 126, xm: 8.4, ym: 8, xticks: [0, 2, 4, 6, 8], yticks: [2, 4, 6], size: 15.5 });
  const pts = [[0, 0], [2, 6], [5, 6], [6, 0], [8, 0]].map(([x, y]) => [G.X(x), G.Y(y)]);
  let o = G.g + poly(pts, { c: BLUE, w: 3 });
  const lab = [['A', 10, -8], ['B', -4, -10], ['C', 6, -10], ['D', 8, -10], ['E', 0, -10]];
  pts.forEach((p, i) => { o += dot(...p, 3.5, BLUE) + T(p[0] + lab[i][1], p[1] + lab[i][2], lab[i][0], { size: 15 }); });
  o += TS(6, 14, '속력(m/s)', { size: 15.5 }) + TE(338, 198, '시간(s)', { size: 16 });
  return svg(340, 205, o);
}

function d3Car() {
  let o = ground(8, 332, 108);
  const a = imgW('car', 10, 36, 150);
  const b = imgW('car', 180, 36, 150);
  o += a.g + b.g;
  o += A(56, 28, 152, 28, { c: RED, w: 3.5, head: 12 }) + T(104, 17, '20 m/s', { size: 15, fill: RED });
  o += pill(250, 24, '정지', { size: 14 });
  o += T(85, 132, '1200 kg', { size: 15 }) + T(255, 132, '브레이크를 밟아 멈춤', { size: 14 });
  return svg(340, 150, o);
}

function d3Wall() {
  const w = imgH('wall', 268, 4, 132);
  let o = w.g;
  o += TS(8, 24, '부딪히기 전', { size: 14 }) + ball('ball-red', 120, 44, 15) + A(142, 44, 236, 44, { c: INK, w: 3.5, head: 12 }) + T(188, 32, '12 m/s', { size: 15 });
  o += line(8, 74, 250, 74, { c: '#b7ad98', w: 1, dash: '4 4' });
  o += TS(8, 92, '부딪힌 뒤', { size: 14 }) + ball('ball-red', 236, 108, 15) + A(214, 108, 150, 108, { c: INK, w: 3.5, head: 12 }) + T(182, 96, '8 m/s', { size: 15 });
  o += T(70, 50, '0.3 kg', { size: 14 });
  return svg(340, 140, o);
}

function d3Cart() {
  let o = ground(8, 332, 102);
  const c = imgW('cart', 100, 49, 142);
  o += c.g;
  o += A(30, 76, 100, 76, { c: RED, w: 5, head: 15 }) + T(62, 62, '10 N', { size: 15, fill: RED }) + T(62, 122, '3초 동안 밂', { size: 14 });
  o += A(150, 30, 214, 30, { c: INK, w: 3, head: 11 }) + T(182, 19, '2 m/s', { size: 15 }) + T(172, 122, '5 kg', { size: 15 });
  return svg(340, 130, o);
}

function forceSteps(segs, ym, yticks) {
  const G = graph({ x0: 46, y0: 162, w: 256, h: 124, xm: 4.4, ym, xticks: [0, 2, 4], yticks, size: 15.5 });
  let o = G.g;
  for (const [a, b, f] of segs) if (f) o += rect(G.X(a), G.Y(f), G.X(b) - G.X(a), G.Y(0) - G.Y(f), '#f6dcd5', 'stroke="#d2372c" stroke-width="2.6"');
  o += TS(12, 14, '힘(N)', { size: 15.5 }) + TE(338, 198, '시간(s)', { size: 15.5 });
  return svg(340, 205, o);
}
const d3Step = () => forceSteps([[0, 2, 10], [2, 4, 5]], 12, [5, 10]);

function d3Tri() {
  const G = graph({ x0: 46, y0: 162, w: 256, h: 124, xm: 3.3, ym: 14, xticks: [0, 1.5, 3], yticks: [6, 12], size: 15.5 });
  let o = G.g + poly([[G.X(0), G.Y(0)], [G.X(1.5), G.Y(12)], [G.X(3), G.Y(0)]], { c: RED, w: 2.8, fill: '#f6dcd5' });
  o += TS(12, 14, '힘(N)', { size: 15.5 }) + TE(338, 198, '시간(s)', { size: 15.5 });
  return svg(340, 205, o);
}

function d3AB() {
  const x0 = 46, y0 = 162, X = t => x0 + t * 70, Y = f => y0 - f * 16;
  let o = A(x0, y0, 362, y0, { w: 1.4 }) + A(x0, y0, x0, 24, { w: 1.4 });
  o += poly([[X(0), Y(0)], [X(1), Y(8)], [X(2), Y(0)]], { c: RED, w: 3 }) + poly([[X(0), Y(0)], [X(2), Y(4)], [X(4), Y(0)]], { c: BLUE, w: 3, dash: '9 5' });
  o += TS(X(1) + 16, Y(7.4), 'A', { size: 18, fill: RED }) + TS(X(2.6) + 8, Y(3), 'B', { size: 18, fill: BLUE });
  o += TS(12, 15, '힘', { size: 16.5 }) + TE(366, 190, '시간', { size: 16.5 }) + T(x0 - 10, y0 + 17, '0', { size: 16 });
  return svg(380, 200, o);
}

function d3Bag() {
  const a = imgH('airbag', 44, 0, 148);
  let o = a.g;
  const [dx, dy] = at(a, 'dummy');
  o += lead(dx, dy + 10, 62, 120) + pill(40, 124, '60 kg', { size: 14 });
  o += A(10, 36, 86, 36, { c: RED, w: 3.5, head: 12, halo: true }) + T(46, 24, '15 m/s', { size: 15, fill: RED });
  return svg(340, 150, o);
}

function d3Body() {
  const b = imgW('body-guard', 26, 0, 288);
  return svg(340, 178, b.g + T(85, 172, '(가)', { size: 15 }) + T(250, 172, '(나)', { size: 15 }));
}

function x3Carts() {
  let o = ground(8, 332, 98);
  const a = imgH('cart-a', 56, 20, 80), b = imgH('cart-b', 224, 20, 80);
  o += a.g + b.g;
  o += A(10, 72, 58, 72, { c: RED, w: 4.5, head: 14 }) + A(178, 72, 226, 72, { c: RED, w: 4.5, head: 14 });
  o += T(113, 120, 'A (질량 2m)', { size: 16.5 }) + T(281, 120, 'B (질량 m)', { size: 16.5 });
  return svg(340, 128, o);
}

function x3Balls() {
  let o = '';
  const v = 36;
  [['A', 0], ['B', 0.5], ['C', 1]].forEach(([n, k], i) => {
    const x = i * 113, wx = x + 80;
    o += imgH('wall', wx - 11, 22, 90).g;
    const bx = k ? wx - 26 : wx - 8, by = 72;
    o += ball('ball-red', bx, by, 11) + T(bx, by - 18, n, { size: 17 });
    o += A(x + 12, 26, x + 12 + v, 26, { c: '#8a7f6a', w: 2.4, head: 9, dash: '6 4' }) + T(x + 30, 17, 'v', { size: 17 });
    if (k) o += A(bx - 13, by, bx - 13 - v * k, by, { c: INK, w: 3, head: 10 });
    if (k === 1) o += T(bx - 13 - v / 2, by + 23, 'v', { size: 17 });
    if (k === 0.5) o += frac(bx - 29, by + 26, '1', '2', 'v', 17);
    if (!k) o += T(wx - 32, by + 28, '멈춤', { size: 17 });
  });
  o += T(170, 140, '점선: 부딪히기 전, 실선: 부딪힌 뒤', { size: 16, w: 600 });
  return svg(340, 145, o);
}

function x3Ft() {
  const G = graph({ x0: 52, y0: 152, w: 270, h: 118, xm: 0.044, ym: 460, xticks: [0, 0.01, 0.02, 0.03, 0.04], yticks: [200, 400], size: 16 });
  let o = G.g;
  o += poly([[G.X(0), G.Y(0)], [G.X(0.01), G.Y(400)], [G.X(0.02), G.Y(0)]], { c: RED, w: 3 }) + poly([[G.X(0), G.Y(0)], [G.X(0.02), G.Y(200)], [G.X(0.04), G.Y(0)]], { c: BLUE, w: 3, dash: '9 5' });
  o += TS(G.X(0.012) + 4, G.Y(360), '(가)', { size: 15, fill: RED }) + TS(G.X(0.028), G.Y(150) - 4, '(나)', { size: 15, fill: BLUE });
  o += TS(12, 14, '힘(N)', { size: 16 }) + TE(358, 189, '시간(s)', { size: 16 });
  return svg(360, 196, o);
}

function x3Push() {
  const G = graph({ x0: 44, y0: 148, w: 216, h: 110, xm: 4.4, ym: 8, xticks: [0, 1, 2, 3, 4], yticks: [2, 4, 6], size: 16 });
  let o = G.g + rect(G.X(0), G.Y(6), G.X(2) - G.X(0), G.Y(0) - G.Y(6), '#f6dcd5') + line(G.X(0), G.Y(6), G.X(2), G.Y(6), { c: RED, w: 3 }) + line(G.X(2), G.Y(6), G.X(2), G.Y(0), { c: RED, w: 1.4, dash: '4 4' }) + line(G.X(2), G.Y(0), G.X(4), G.Y(0), { c: RED, w: 4 });
  o += TS(10, 14, '힘(N)', { size: 16 }) + TE(298, 183, '시간(s)', { size: 16 });
  return svg(300, 191, o);
}

function x3Quake() {
  const q = imgW('quake-room', 0, 2, 340);
  let o = q.g;
  const y = 344;
  o += A(120, y, 36, y, { c: RED, w: 6, head: 18 }) + A(220, y, 304, y, { c: RED, w: 6, head: 18 }) + T(170, y + 6, '땅의 흔들림', { size: 17 });
  return svg(340, 375, o);
}


// ══ 04 생명 시스템 ══
function t4Blood() {
  const k = 40;
  const n = SHOTS['rbc-normal'], s2 = SHOTS['rbc-shrunk'];
  let o = img('rbc-normal', 8, 58, n.w * k, n.h * k).g + img('rbc-shrunk', 300 - 8 - s2.w * k, 60, s2.w * k, s2.h * k).g;
  o += A(100, 88, 214, 88, { c: INK, w: 3.5, head: 13 }) + pill(157, 66, '어떤 용액에 넣음', { size: 13.5 });
  o += T(50, 148, '처음', { size: 15 }) + T(254, 148, '나중', { size: 15 });
  return svg(300, 170, o);
}

// 반응 에너지 곡선 둘. ea: 반응물, eb: 생성물, hi/lo: 봉우리(화면 y)
function energy({ W, H, x0, y0, rY, pY, hiY, loY, x1, x2, x3 }) {
  const mid = (x1 + x2) / 2, c = d => `M${x0 + 4} ${rY}L${x1} ${rY}C${x1 + (mid - x1) * 0.55} ${rY} ${mid - (mid - x1) * 0.45} ${d} ${mid} ${d}C${mid + (x2 - mid) * 0.45} ${d} ${x2 - (x2 - mid) * 0.55} ${pY} ${x2} ${pY}L${x3} ${pY}`;
  let o = A(x0, y0, x3 + 16, y0, { w: 1.4 }) + A(x0, y0, x0, 24, { w: 1.4 });
  o += line(x0, rY, x3, rY, { c: '#8a7f6a', w: 1, dash: '4 4' });
  o += path(c(hiY), { c: INK, w: 2.8 }) + path(c(loY), { c: RED, w: 2.8, dash: '9 5' });
  return { o, mid };
}

function t4Graph() {
  const E = energy({ W: 360, H: 220, x0: 30, y0: 190, rY: 128, pY: 164, hiY: 40, loY: 86, x1: 92, x2: 266, x3: 330 });
  let o = E.o;
  o += A(E.mid - 14, 128, E.mid - 14, 42, { c: INK, w: 1.6, head: 8 }) + tag(E.mid - 30, 66, 'A', { r: 11, size: 15 });
  o += A(E.mid + 10, 128, E.mid + 10, 88, { c: RED, w: 1.6, head: 8 }) + tag(E.mid + 26, 108, 'B', { r: 11, size: 15, c: RED });
  o += A(312, 128, 312, 162, { c: BLUE, w: 1.6, head: 8 }) + A(312, 162, 312, 130, { c: BLUE, w: 1.6, head: 8 }) + tag(330, 146, 'C', { r: 11, size: 15, c: BLUE });
  o += T(62, 147, '반응물', { size: 13 }) + T(290, 182, '생성물', { size: 13 });
  o += TS(8, 14, '에너지', { size: 14 }) + TE(350, 211, '반응의 진행', { size: 14 });
  return svg(360, 220, o);
}

function i4Potato() {
  const p = imgH('potato-kit', 0, 40, 134);
  let o = p.g;
  ['base1', 'base2', 'base3', 'base4'].forEach((k, i) => { const [x] = at(p, k); o += pill(x, 22, ['증류수', '0.5 %', '1.0 %', '5 %'][i], { size: 13 }); });
  o += T(48, 187, '전자저울', { size: 12.5 }) + T(160, 187, '감자 막대', { size: 12.5 }) + T(236, 187, '감자', { size: 12.5 });
  return svg(280, 190, o);
}

function i4Tube() {
  const t = imgH('tubes', 0, 20, 137);
  let o = t.g;
  ['baseA', 'baseB', 'baseC', 'baseD'].forEach((k, i) => { const [x] = at(t, k); o += tag(x, 172, 'ABCD'[i], { r: 11, size: 14 }); });
  return svg(280, 190, o);
}

function d4Cell() {
  const c = imgW('cell-animal-tall', 20, 44, 300);
  let o = c.g;
  const spot = (k, lx, ly, n) => { const [x, y] = at(c, k); return lead(x, y, lx, ly) + tag(lx, ly, n, { r: 14, size: 18 }); };
  o += spot('nucleus', 26, 376, 'A') + spot('mito', 22, 52, 'B') + spot('ribosome', 140, 22, 'C') + spot('golgi', 290, 30, 'D') + spot('membrane', 322, 132, 'E');
  return svg(340, 402, o);
}

function d4Mem() {
  let o = rect(0, 0, 360, 156, '#e3f1fb') + rect(0, 156, 360, 157, '#fbf2da');
  const m = imgW('membrane', 4, 104, 352);
  o += m.g;
  const lx = m.at('c')[0] - 0.39 * 352, [cx] = at(m, 'pore');
  o += A(lx, 46, lx, 262, { c: INK, w: 5, head: 16, halo: true }) + tag(lx + 27, 62, '㉠', { r: 16, size: 21 });
  o += A(cx, 46, cx, 262, { c: RED, w: 5, head: 16, halo: true }) + tag(cx + 28, 62, '㉡', { r: 16, size: 21, c: RED });
  o += TS(10, 30, '세포 밖', { size: 17 }) + TS(10, 296, '세포 안', { size: 17 });
  return svg(360, 313, o);
}

function d4Tube() {
  const u = imgW('utube', 6, 0, 268);
  let o = u.g;
  const [ax, ay] = at(u, 'a'), [bx, by] = at(u, 'b'), [mx, my] = at(u, 'membrane');
  o += lead(ax, ay + 30, 30, ay + 46) + tag(24, ay + 50, 'A', { r: 13, size: 17 }) + lead(bx + 4, by + 30, 252, by + 46) + tag(258, by + 50, 'B', { r: 13, size: 17 });
  o += lead(mx, my - 30, mx, my - 80) + pill(mx, my - 92, '막', { size: 15 });
  return svg(280, 264, o);
}

function d4Act() {
  const E = energy({ W: 360, H: 283, x0: 30, y0: 252, rY: 162, pY: 214, hiY: 40, loY: 102, x1: 90, x2: 266, x3: 326 });
  let o = E.o;
  o += A(E.mid - 16, 162, E.mid - 16, 42, { w: 1.8, head: 9 }) + T(E.mid - 30, 96, 'a', { size: 18 });
  o += A(E.mid + 12, 162, E.mid + 12, 104, { c: RED, w: 1.8, head: 9 }) + T(E.mid + 26, 138, 'b', { size: 18, fill: RED });
  o += line(266, 214, 326, 214, { c: '#8a7f6a', w: 1, dash: '4 4' }) + A(310, 164, 310, 212, { c: BLUE, w: 1.8, head: 9 }) + T(324, 192, 'c', { size: 18, fill: BLUE });
  o += TS(E.mid + 28, 46, '(가)', { size: 17 }) + lead(E.mid + 6, 41, E.mid + 26, 41);
  o += lead(E.mid + 34, 116, E.mid + 58, 98) + TS(E.mid + 60, 96, '(나)', { size: 17, fill: RED });
  o += T(60, 184, '반응물', { size: 15 }) + T(292, 236, '생성물', { size: 15 });
  o += TS(8, 14, '에너지', { size: 16 }) + TE(352, 276, '반응의 진행', { size: 16 });
  return svg(360, 283, o);
}

const BASE = { A: '#e2654a', T: '#f0b932', G: '#3f9b5f', C: '#3f78d2', U: '#8d5aa8' };
// 염기 한 칸. ch가 비면 빈칸
const baseCell = (x, y, ch, w = 30, h = 34, size = 18) => box(x - w / 2, y, w, h, { fill: ch ? BASE[ch] : '#fff', c: ch ? BASE[ch] : INK, sw: 1.4, rx: 6 }) + (ch ? T(x, y + h / 2 + size * 0.36, ch, { size, fill: ch === 'T' ? INK : '#fff', halo: '' }) : '');

function d4DNA() {
  const X = i => 62 + i * 42;
  let o = line(X(0) - 20, 40, X(6) + 20, 40, { c: '#1f5c43', w: 7 }) + line(X(0) - 20, 156, X(6) + 20, 156, { c: '#1f5c43', w: 7 });
  [...'AATGGCT'].forEach((ch, i) => { o += line(X(i), 44, X(i), 86, { c: '#8a7f6a', w: 2.4 }) + line(X(i), 112, X(i), 152, { c: '#8a7f6a', w: 2.4 }) + baseCell(X(i), 54, ch) + baseCell(X(i), 108, '') + line(X(i), 90, X(i), 104, { c: INK, w: 1.2, dash: '2 3' }); });
  o += T(180, 22, '위 가닥', { size: 15 }) + T(180, 184, '아래 가닥', { size: 15 });
  return svg(360, 196, o);
}

function d4Flow() {
  const f = imgW('cell-flow', 2, 2, 416);
  let o = f.g;
  const [dx, dy] = at(f, 'dna'), [rx, ry] = at(f, 'rna'), [px, py] = at(f, 'pore'), [bx, by] = at(f, 'ribosome'), [cx, cy] = at(f, 'chain');
  const ar = (a, b, c, d, e, g) => Q(a, b, c, d, e, g, { c: INK, w: 3.4, head: 12, halo: true });
  o += ar(dx + 22, dy + 6, rx + 16, dy + 24, rx + 2, ry - 8);
  o += ar(px + 10, py + 34, (px + bx) / 2, py + 52, bx - 30, by + 30);
  o += ar(bx + 22, by - 22, cx + 46, by - 46, cx + 30, cy + 16);
  const stepY = 232, w = 100;
  const node = (x, t, c) => box(x - w / 2, stepY - 22, w, 44, { fill: '#fff', c, sw: 2, rx: 12 }) + T(x, stepY + 7, t, { size: 19, fill: c, halo: '' });
  o += node(64, 'DNA', '#1f5c43') + node(210, 'RNA', '#b4651a') + node(356, '단백질', '#7b4a9a');
  o += A(117, stepY, 156, stepY, { w: 3.5, head: 12 }) + A(263, stepY, 302, stepY, { w: 3.5, head: 12 });
  o += T(210, 281, '유전 정보의 흐름', { size: 16 });
  return svg(420, 293, o);
}

function x4Diff() {
  const G = graph({ x0: 44, y0: 226, w: 262, h: 186, xm: 10, ym: 10, size: 15, grid: false });
  let o = G.g;
  o += line(G.X(0), G.Y(0), G.X(9.4), G.Y(9.6), { c: RED, w: 3 });
  o += path(`M${G.X(0)} ${G.Y(0)}C${G.X(1)} ${G.Y(3.6)} ${G.X(2.4)} ${G.Y(5.6)} ${G.X(5)} ${G.Y(5.8)}L${G.X(9.6)} ${G.Y(5.85)}`, { c: BLUE, w: 3, dash: '10 5' });
  o += TS(G.X(9.4) + 6, G.Y(9.6) + 4, 'A', { size: 18, fill: RED }) + TS(G.X(9.6) + 6, G.Y(5.85) + 6, 'B', { size: 18, fill: BLUE });
  o += TS(6, 16, '들어오는 속도', { size: 15 }) + TE(334, 254, '바깥 농도', { size: 15 }) + T(36, 244, '0', { size: 15 });
  return svg(340, 265, o);
}

function x4Blood() {
  const k = 52;
  let o = '';
  const cell = (cx, cy, name, n) => { const s = SHOTS[name]; return circ(cx, cy, 66, '#fbeeea', 'stroke="#8a7f6a" stroke-width="1.6"') + img(name, cx - s.w * k / 2, cy - s.h * k / 2, s.w * k, s.h * k).g + tag(cx - 58, cy - 48, n, { r: 14, size: 18 }); };
  o += cell(98, 70, 'rbc-swollen', 'A') + cell(304, 70, 'rbc-normal', 'B') + cell(201, 204, 'rbc-shrunk', 'C');
  return svg(400, 274, o);
}

function x4Flow() {
  let o = '';
  const rows = [[2, 'dna', '(가)'], [118, 'rna', '(나)'], [234, 'protein', '(다)']];
  for (const [y, shot, n] of rows) o += box(30, y, 340, 78, { fill: '#fdfaf2', c: '#8a7f6a', sw: 1.6, rx: 12 }) + img(shot, 96, y + 6, 262, 66).g + T(63, y + 45, n, { size: 18 });
  o += A(200, 83, 200, 115, { w: 4, head: 13 }) + T(226, 106, '㉠', { size: 20 }) + A(200, 199, 200, 231, { w: 4, head: 13 }) + T(226, 222, '㉡', { size: 20 });
  return svg(400, 314, o);
}

function x4Root() {
  const a = imgH('root-hair', 126, 2, 128);
  let o = a.g;
  const [wx, wy] = at(a, 'water'), [rx, ry] = at(a, 'root');
  o += A(wx + 24, wy + 16, rx + 6, ry + 16, { c: '#fff', w: 4, head: 12, halo: false }) + T(96, 70, '(가)', { size: 18 });
  const b = imgH('water-land', 60, 146, 142);
  o += b.g;
  const [cx, cy] = at(b, 'cloudLand'), [gx, gy] = at(b, 'groundwater'), [sx, sy] = at(b, 'seaFront');
  const ar = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { c: '#0c3f7a', w: 3.4, head: 11, halo: true });
  o += ar(cx - 4, cy + 14, cx - 4, gy - 16) + ar(gx + 20, gy, sx + 50, sy - 2) + T(30, 222, '(나)', { size: 18 });
  return svg(400, 291, o);
}

// ── 선택 과목 · 융합 ──
function stBalls() {
  const a = imgH('billiard-before', 100, 14, 50), b = imgH('billiard-after', 100, 76, 50);
  let o = a.g + b.g;
  const v = (im, k, n, t) => { const [x, y] = at(im, k); return A(x, y - 1, x + n * 12, y - 1, { c: RED, w: 3, head: Math.min(9, n * 7 + 3), halo: true }) + T(x + Math.max(n * 6, 14), y - 8, t, { size: 12.5 }); };
  const [bx, by] = at(a, 'bTop');
  o += v(a, 'aTop', 5, '5 m/s') + T(bx + 6, by - 8, '정지', { size: 12.5 }) + v(b, 'aTop', 1, '1 m/s') + v(b, 'bTop', 4, '4 m/s');
  for (const [im, n, k] of [[a, 'A', 'a'], [a, 'B', 'b'], [b, 'A', 'a'], [b, 'B', 'b']]) { const [x, y] = at(im, k); o += T(x, y + 24, n, { size: 12.5 }); }
  o += TS(6, 43, '부딪히기 전', { size: 13 }) + TS(6, 105, '부딪힌 뒤', { size: 13 }) + TS(6, 124, '(공 질량 1 kg)', { size: 11.5, w: 600 });
  return svg(400, 130, o);
}

const steamIsle = () => svg(480, 200, imgH('isle', 20, 0, 200).g);


// ══ 대단원 평가 ══
function e1Wave() {
  const t = imgH('tsunami', 7, 0, 115);
  let o = t.g;
  const [ex, ey] = at(t, 'epicenter'), [wx, wy] = at(t, 'wave');
  o += path(`M${r1(ex - 8)} ${r1(ey)}l4-7 3 9 4-11 3 13 4-9 3 5`, { c: '#fff', w: 4 }) + path(`M${r1(ex - 8)} ${r1(ey)}l4-7 3 9 4-11 3 13 4-9 3 5`, { c: RED, w: 2 });
  o += A(wx - 22, wy - 2, wx + 36, wy + 4, { c: '#0c3f7a', w: 4, head: 13, halo: true });
  return svg(340, 115, o);
}

function e1Carbon() {
  let o = '';
  o += box(156, 36, 128, 118, { fill: '#c3dcf3', c: '#14466e', sw: 2, rx: 16 }) + img('cloud', 178, 46, 84, 60).g + T(220, 134, '대기', { size: 19, fill: '#14466e', halo: '' });
  const inArrow = (y, t, n) => A(20, y, 152, y, { c: INK, w: 3.4, head: 13 }) + T(84, y - 8, `${t} ${n}`, { size: 17 });
  const outArrow = (y, t, n) => A(288, y, 420, y, { c: INK, w: 3.4, head: 13 }) + T(354, y - 8, `${t} ${n}`, { size: 17 });
  o += inArrow(44, '호흡·분해', 1200) + inArrow(100, '해양 방출', 800) + inArrow(156, '화석 연료', 95);
  o += outArrow(62, '광합성', 1230) + outArrow(136, '해양 흡수', 825);
  o += TE(434, 183, '(단위: 억 t/년)', { size: 17, w: 600 });
  return svg(440, 190, o);
}

function e1Bound() {
  const K = 20.6, bottom = 118;
  const place = (name, x) => { const s = SHOTS[name]; return img(name, x, bottom - s.h * K, s.w * K, s.h * K); };
  const a = place('plate-ridge', 3), b = place('plate-subduct', 3 + 6.275 * K + 8), c = place('plate-transform', 3 + (6.275 + 6.42) * K + 16);
  let o = a.g + b.g + c.g;
  const q = (x, y) => quake(x, y, 3.4);
  const [rx, ry] = at(a, 'ridge'); o += q(rx - 8, ry + 8) + q(rx + 8, ry + 8);
  const ar = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { w: 3, head: 10, halo: true });
  const lp = at(a, 'plateL'), rp = at(a, 'plateR');
  o += ar(lp[0] + 14, lp[1] + 3, lp[0] - 20, lp[1] + 6) + ar(rp[0] - 14, rp[1] + 3, rp[0] + 20, rp[1]);
  for (const k of ['quake1', 'quake2', 'quake3']) o += q(...at(b, k));
  const sl = at(b, 'plateL'), sr = at(b, 'plateR');
  o += ar(sl[0] - 18, sl[1] - 2, sl[0] + 16, sl[1] + 4) + ar(sr[0] + 14, sr[1] + 6, sr[0] - 12, sr[1] + 8);
  const [fx, fy] = at(c, 'fault'), [gx, gy] = at(c, 'faultFront');
  o += q(fx + (gx - fx) * 0.2, fy + (gy - fy) * 0.2 + 3) + q(fx + (gx - fx) * 0.5, fy + (gy - fy) * 0.5 + 2);
  const pl = at(c, 'plateL'), pr = at(c, 'plateR');
  o += ar(pl[0] + 16, pl[1] - 10, pl[0] + 9, pl[1] + 20) + ar(pr[0] - 18, pr[1] + 18, pr[0] - 11, pr[1] - 12);
  o += T(3 + 6.275 * K / 2, 134, '㉠', { size: 17 }) + T(3 + 6.275 * K + 8 + 6.42 * K / 2, 134, '㉡', { size: 17 }) + T(3 + (6.275 + 6.42) * K + 16 + 6.6 * K / 2, 134, '㉢', { size: 17 });
  return svg(420, 140, o);
}

function e1Tsunami() {
  const t = imgH('tsunami', 9, 0, 135);
  let o = t.g;
  const [ex, ey] = at(t, 'epicenter'), [wx, wy] = at(t, 'wave'), [vx, vy] = at(t, 'village');
  const zz = `M${r1(ex - 8)} ${r1(ey)}l4-7 3 9 4-11 3 13 4-9 3 5`;
  o += path(zz, { c: '#fff', w: 4 }) + path(zz, { c: RED, w: 2 });
  o += pill(ex + 62, ey - 3, '해저 지진', { size: 14 });
  o += A(wx - 26, wy - 2, wx + 40, wy + 4, { c: '#0c3f7a', w: 4.5, head: 14, halo: true }) + pill(wx - 8, wy - 2 + 0, '해일', { size: 14 });
  o += pill(Math.min(vx, 350), vy - 20 < 12 ? 14 : vy - 20, '해안 마을', { size: 14 });
  return svg(400, 135, o);
}

function e2Graph() {
  const G = graph({ x0: 46, y0: 162, w: 256, h: 124, xm: 3.3, ym: 34, xticks: [0, 1, 2, 3], yticks: [10, 20, 30], size: 15.5 });
  let o = G.g + line(G.X(0), G.Y(0), G.X(3), G.Y(30), { c: RED, w: 3 }) + dot(G.X(3), G.Y(30), 3.8, RED);
  o += TS(6, 14, '속력(m/s)', { size: 15.5 }) + TE(338, 198, '시간(s)', { size: 15.5 });
  return svg(340, 205, o);
}

function e2Land() {
  const gy = 108, th = 74, D = 1.3;
  let o = line(4, gy, 396, gy, { c: '#6b5a3a', w: 2.4 });
  const one = (x, d, n, col) => {
    const t = imgH('table', x, gy - th * 0.975, th);
    const [ex, ey] = at(t, 'topR'), fx = ex + d * D;
    let s = t.g + path(`M${r1(ex - 4)} ${r1(ey - 5)}Q${r1((ex + fx) / 2)} ${r1(ey - 5)} ${r1(fx)} ${r1(gy - 6)}`, { c: INK, w: 1.6, dash: '6 4' });
    s += ball(col, ex - 6, ey - 6, 6) + ball(col, fx, gy - 6, 6);
    s += line(ex, gy + 2, ex, gy + 10, { w: 1 }) + line(fx, gy + 2, fx, gy + 10, { w: 1 }) + A((ex + fx) / 2, gy + 6, ex, gy + 6, { w: 1, head: 6 }) + A((ex + fx) / 2, gy + 6, fx, gy + 6, { w: 1, head: 6 });
    s += T((ex + fx) / 2, gy + 22, `${d} cm`, { size: 16.5 }) + TS(ex + 4, ey - 14, n, { size: 17 });
    return s;
  };
  o += one(2, 30, 'A', 'ball-red') + one(196, 60, 'B', 'ball-blue');
  return svg(400, 137, o);
}

function e2Sat() {
  const cx = 100, cy = 84, R = 62;
  let o = circ(cx, cy, R, 'none', 'stroke="#6b5a3a" stroke-width="1.4" stroke-dasharray="6 5"') + imgW('globe-atmo', cx - 36, cy - 36, 72).g;
  const px = cx + R * 0.707, py = cy - R * 0.707, s = SHOTS.satellite, w = 46;
  o += img('satellite', px - w / 2, py - w * s.h / s.w / 2, w, w * s.h / s.w).g + TS(px + 14, py + 20, '위성', { size: 14.5 });
  return svg(200, 160, o);
}

function e3Bus() {
  const b = imgH('bus-stop', 18, 0, 130);
  let o = b.g;
  o += A(190, 56, 272, 56, { c: RED, w: 4.5, head: 15 }) + T(232, 40, '버스의 진행 방향', { size: 13 }) + T(232, 82, '급정거', { size: 15, fill: RED });
  return svg(300, 130, o);
}

function e3Bat() {
  const b = imgH('bat-ball', 170, 2, 116);
  let o = b.g;
  const [bx, by] = at(b, 'ball');
  o += A(bx - 138, by - 2, bx - 16, by - 2, { w: 3.5, head: 12 }) + T(bx - 78, by - 10, '10 m/s로 날아옴', { size: 13.5 });
  o += A(bx - 16, by + 48, bx - 138, by + 48, { c: RED, w: 3.5, head: 12 }) + T(bx - 78, by + 70, '15 m/s로 날아감', { size: 13.5, fill: RED });
  o += TS(228, 108, '공 0.2 kg', { size: 13.5 });
  return svg(300, 120, o);
}

function e3Ft() {
  const G = graph({ x0: 46, y0: 146, w: 256, h: 108, xm: 4.4, ym: 10, xticks: [0, 2, 4], yticks: [4, 8], size: 15.5 });
  let o = G.g;
  for (const [a, b, f] of [[0, 2, 8], [2, 4, 4]]) o += rect(G.X(a), G.Y(f), G.X(b) - G.X(a), G.Y(0) - G.Y(f), '#f6dcd5', 'stroke="#d2372c" stroke-width="2.6"');
  o += TS(12, 14, '힘(N)', { size: 15.5 }) + TE(338, 178, '시간(s)', { size: 15.5 });
  return svg(340, 186, o);
}

function e4Cell() {
  const c = imgW('cell-plant', 0, 2, 232);
  let o = c.g;
  const [x, y] = at(c, 'chloro');
  o += lead(x, y, 222, 156) + tag(227, 156, '㉠', { r: 12, size: 17 });
  return svg(240, 170, o);
}

function e4Vol() {
  const G = graph({ x0: 44, y0: 116, w: 228, h: 84, xm: 10, ym: 1.15, ylo: 0.5, yticks: [0.7, 1.0], size: 13, grid: false, yfmt: v => v.toFixed(1) });
  let o = line(44, G.Y(1), 272, G.Y(1), { c: '#8a7f6a', w: 1, dash: '4 4' }) + line(44, G.Y(0.7), 272, G.Y(0.7), { c: '#8a7f6a', w: 1, dash: '4 4' }) + G.g;
  o += path(`M${G.X(0)} ${G.Y(1)}C${G.X(1.6)} ${G.Y(0.78)} ${G.X(2.8)} ${G.Y(0.7)} ${G.X(5)} ${G.Y(0.7)}L${G.X(9.6)} ${G.Y(0.7)}`, { c: RED, w: 3 });
  o += TS(4, 13, '세포의 부피', { size: 13 }) + TE(292, 136, '시간', { size: 13 });
  return svg(300, 142, o);
}

function e4Mem() {
  const m = imgW('membrane', 0, 6, 336);
  let o = m.g;
  const [hx, hy] = at(m, 'head'), [px, py] = at(m, 'protein');
  o += lead(hx, hy, 362, 20) + pill(378, 20, '(가)', { size: 15 }) + lead(px + 4, py + 40, 358, 90) + pill(378, 90, '(나)', { size: 15 });
  return svg(400, 107, o);
}

function e4Act() {
  const E = energy({ W: 360, H: 157, x0: 30, y0: 140, rY: 90, pY: 120, hiY: 30, loY: 60, x1: 90, x2: 262, x3: 322 });
  let o = E.o;
  o += A(E.mid + 14, 90, E.mid + 14, 62, { c: RED, w: 1.8, head: 8 }) + tag(E.mid + 30, 77, '㉠', { r: 11, size: 15, c: RED });
  o += A(E.mid - 14, 90, E.mid - 14, 32, { w: 1.8, head: 8 }) + tag(E.mid - 32, 46, '㉡', { r: 11, size: 15 });
  o += A(306, 92, 306, 118, { c: BLUE, w: 1.8, head: 8 }) + A(306, 118, 306, 92, { c: BLUE, w: 1.8, head: 8 }) + tag(326, 105, '㉢', { r: 11, size: 15, c: BLUE });
  o += T(62, 108, '반응물', { size: 15.5 }) + T(280, 114, '생성물', { size: 15.5 });
  o += TS(6, 13, '에너지', { size: 15.5 }) + TE(356, 155, '반응의 진행', { size: 15.5 });
  return svg(360, 162, o);
}

function e4DNA() {
  const X = i => 50 + i * 48;
  let o = line(X(0) - 22, 36, X(5) + 22, 36, { c: '#1f5c43', w: 8 }) + line(X(0) - 22, 164, X(5) + 22, 164, { c: '#1f5c43', w: 8 });
  const pairs = [['G', 'C'], ['A', 'T'], ['T', 'A'], ['C', 'G'], ['A', 'T'], ['C', 'G']];
  pairs.forEach(([a, b], i) => { o += line(X(i), 40, X(i), 160, { c: '#8a7f6a', w: 2.4 }) + baseCell(X(i), 52, a, 34, 46, 20) + baseCell(X(i), 102, b, 34, 46, 20); });
  o += T(170, 18, 'DNA 이중 나선을 펼친 모습', { size: 14 }) + T(170, 190, '마주 보는 두 염기가 쌍을 이룬다', { size: 13, w: 600 });
  return svg(340, 205, o);
}

function e1Box() {
  const b = imgW('parcel-box', 4, 34, 252);
  let o = b.g;
  const [bx, by] = at(b, 'bottle'), [px, py] = at(b, 'pouch');
  o += lead(bx, by, 190, 204) + pill(202, 204, '유리병', { size: 15.5 });
  o += lead(px, py + 16, 62, 204) + pill(62, 204, '공기 주머니', { size: 15.5 });
  return svg(260, 217, o);
}

function e1Isle() {
  const a = imgH('isle-erupt', 13, 0, 170);
  return svg(400, 170, a.g);
}

// ══ 최상위 도전 ══
function x5Carbon() {
  let o = '';
  const node = (x, y, w, name, fill, c, shot) => box(x, y, w, 78, { fill, c, sw: 1.8, rx: 14 }) + img(shot, x + 8, y + 5, w - 16, 44).g + T(x + w / 2, y + 69, name, { size: 17, fill: c, halo: '' });
  o += node(156, 6, 128, '대기', '#c3dcf3', '#14466e', 'cloud') + node(6, 204, 128, '생물', '#eef6e6', '#2e6b2e', 'tree-roots') + node(306, 204, 128, '바다', '#e4f1fb', '#1f66c0', 'coast-wave');
  o += box(6, 16, 96, 58, { fill: '#efe9e2', c: '#4a3a2a', sw: 1.8, rx: 14 }) + T(54, 41, '화석', { size: 16, halo: '' }) + T(54, 61, '연료', { size: 16, halo: '' });
  const ar = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { w: 3.2, head: 12 });
  const lab = (x, y, a, b) => T(x, y, a, { size: 15 }) + T(x, y + 18, b, { size: 15, fill: BLUE });
  o += ar(104, 45, 152, 45) + T(128, 34, '95', { size: 16, fill: BLUE });
  o += ar(48, 202, 160, 88) + lab(62, 122, '호흡·분해', '1180');
  o += ar(198, 87, 100, 202) + lab(186, 164, '광합성', '1215');
  o += ar(342, 202, 242, 87) + lab(256, 164, '해양 방출', '790');
  o += ar(280, 88, 392, 202) + lab(380, 122, '해양 흡수', '815');
  o += TE(300, 284, '(단위: 억 t/년)', { size: 15.5, w: 600 });
  return svg(440, 288, o);
}

function x5Arc() {
  const X = km => 62 + km * 0.62;
  let o = rect(0, 0, 330, 260, '#cfe6f6');
  o += path(`M150 0C140 40 162 80 148 130C138 180 160 215 150 260L330 260L330 0Z`, { c: '#b59b6a', w: 2, fill: '#efe3c2' });
  o += line(X(0), 8, X(0), 252, { c: '#12365c', w: 7 }) + line(X(0), 8, X(0), 252, { c: '#4f86b8', w: 2 });
  const vol = (x, y) => `<path d="M${x - 11} ${y + 9}L${x - 3} ${y - 8}H${x + 3}L${x + 11} ${y + 9}Z" fill="#8a3f22" stroke="#fff" stroke-width="1.4"/>` + dot(x, y - 8, 3.2, RED);
  [[262, 34], [285, 68], [258, 102], [292, 140], [268, 176], [280, 212], [255, 238]].forEach(([km, y]) => { o += vol(X(km), y); });
  o += pill(X(0) + 28, 130, '해구', { size: 15 }) + pill(X(275) + 40, 120, '화산', { size: 15 });
  o += T(24, 24, '서', { size: 18 }) + T(308, 24, '동', { size: 18 });
  const sy = 282;
  o += line(X(0), sy, X(400), sy, { w: 1.6 });
  for (const km of [0, 100, 200, 300, 400]) o += line(X(km), sy - 6, X(km), sy + 6, { w: 1.4 }) + T(X(km), sy + 22, km, { size: 16, w: 600 });
  o += TS(6, sy + 4, '거리', { size: 16 }) + TE(X(400) + 4, sy - 10, '(km)', { size: 16, w: 600 });
  return svg(330, 315, o);
}

function x5Throw() {
  const U = 38;
  let o = '';
  const stand = (name, n, gy) => { const s = SHOTS[name], span = s.at.base[1] - s.at.top[1], H = (n + 0.02) * U / span; return img(name, 24, gy - H * s.at.base[1], H * s.w / s.h, H); };
  // 위: 높이 h
  const g1 = 84, g2 = 344;
  const a = stand('block1', 1, g1), b = stand('block4', 4, g2);
  o += line(10, g1, 350, g1, { c: '#6b5a3a', w: 2.4 }) + line(10, g2, 350, g2, { c: '#6b5a3a', w: 2.4 }) + a.g + b.g;
  const [ax, ay] = at(a, 'edge'), [bx, by] = at(b, 'edge');
  const d = 92;
  o += path(`M${r1(ax)} ${r1(ay - 6)}Q${r1(ax + d / 2)} ${r1(ay - 6)} ${r1(ax + d)} ${g1 - 6}`, { w: 1.7, dash: '6 4' }) + ball('ball-red', ax - 4, ay - 7, 7) + ball('ball-red', ax + d, g1 - 7, 7);
  o += A(ax + 6, ay - 7, ax + 40, ay - 7, { c: RED, w: 3, head: 10, halo: true }) + T(ax + 30, ay - 16, 'v', { size: 17, fill: RED });
  o += A(ax + d / 2, g1 + 10, ax, g1 + 10, { w: 1.2, head: 7 }) + A(ax + d / 2, g1 + 10, ax + d, g1 + 10, { w: 1.2, head: 7 }) + T(ax + d / 2, g1 + 27, 'd', { size: 18 });
  o += A(12, (g1 + ay) / 2, 12, ay, { w: 1.2, head: 6 }) + A(12, (g1 + ay) / 2, 12, g1, { w: 1.2, head: 6 }) + T(12, ay - 7, 'h', { size: 17 });
  o += path(`M${r1(bx)} ${r1(by - 6)}Q${r1(bx + 90)} ${r1(by - 6)} ${r1(bx + 150)} ${r1(by + 90)}`, { w: 1.7, dash: '6 4' }) + ball('ball-red', bx - 4, by - 7, 7);
  o += A(bx + 6, by - 7, bx + 74, by - 7, { c: RED, w: 3, head: 10, halo: true }) + T(bx + 52, by - 16, '2v', { size: 17, fill: RED });
  o += A(12, (g2 + by) / 2, 12, by, { w: 1.2, head: 6 }) + A(12, (g2 + by) / 2, 12, g2, { w: 1.2, head: 6 }) + T(14, by - 8, '4h', { size: 17 });
  const zig = (x, y) => path(`M${r1(x - 4)} ${r1(y + 9)}l8-18M${r1(x + 4)} ${r1(y + 9)}l8-18`, { w: 1.6 });
  o += zig(bx + 156, by + 96) + A(bx + 90, g2 + 11, bx, g2 + 11, { w: 1.2, head: 7 }) + line(bx + 90, g2 + 11, bx + 168, g2 + 11, { w: 1.2 }) + zig(bx + 174, g2 + 11) + A(bx + 188, g2 + 11, bx + 260, g2 + 11, { w: 1.2, head: 7 }) + T(bx + 130, g2 - 8, '?', { size: 24, fill: RED });
  return svg(360, 360, o);
}

function x5Ft() {
  const G = graph({ x0: 58, y0: 222, w: 340, h: 184, xm: 0.065, ym: 900, xticks: [0, 0.02, 0.04, 0.06], yticks: [200, 400, 600, 800], size: 16 });
  let o = G.g;
  o += poly([[G.X(0), G.Y(0)], [G.X(0.01), G.Y(800)], [G.X(0.02), G.Y(0)]], { c: RED, w: 3 }) + poly([[G.X(0), G.Y(0)], [G.X(0.03), G.Y(200)], [G.X(0.06), G.Y(0)]], { c: BLUE, w: 3, dash: '10 5' });
  o += TS(G.X(0.0125) + 6, G.Y(680), '(가) 벽', { size: 17, fill: RED }) + T(G.X(0.043), G.Y(200) - 4, '(나) 푹신한 판', { size: 17, fill: BLUE });
  o += TS(12, 16, '힘(N)', { size: 16 }) + TE(434, 260, '시간(s)', { size: 16 });
  return svg(440, 265, o);
}

function x5Vol() {
  const G = graph({ x0: 48, y0: 176, w: 244, h: 140, xm: 10, ym: 1.45, ylo: 0.55, yticks: [0.7, 1.0, 1.3], size: 14, grid: false, yfmt: v => v.toFixed(1) });
  let o = G.g;
  const curve = (to, c, dash) => path(`M${G.X(0)} ${G.Y(1)}C${G.X(1.6)} ${G.Y(1 + (to - 1) * 0.72)} ${G.X(2.8)} ${G.Y(to)} ${G.X(5)} ${G.Y(to)}L${G.X(9.6)} ${G.Y(to)}`, { c, w: 3, dash });
  for (const v of [0.7, 1.3]) o += line(48, G.Y(v), 292, G.Y(v), { c: '#8a7f6a', w: 1, dash: '3 5' });
  o += curve(1.3, RED, '') + curve(1.0, GREEN, '10 5') + curve(0.7, BLUE, '3 5');
  o += TS(G.X(9.6) + 6, G.Y(1.3) + 6, 'X', { size: 17, fill: RED }) + TS(G.X(9.6) + 6, G.Y(1) + 6, 'Y', { size: 17, fill: GREEN }) + TS(G.X(9.6) + 6, G.Y(0.7) + 6, 'Z', { size: 17, fill: BLUE });
  o += TS(4, 14, '적혈구의 부피', { size: 14 }) + TE(330, 200, '시간', { size: 14 });
  return svg(340, 210, o);
}

function x5DNA() {
  const X = i => 108 + i * 42;
  let o = '';
  const strand = (seq, y, label, backTop) => {
    let s = line(X(0) - 18, backTop ? y - 6 : y + 46, X(5) + 18, backTop ? y - 6 : y + 46, { c: '#1f5c43', w: 7 });
    [...seq].forEach((ch, i) => { s += baseCell(X(i), y + 2, ch, 32, 36, 19); });
    return s + T(42, y + 27, label, { size: 18 });
  };
  o += strand('ATGGGC', 18, '(가)', true) + strand('TACCCG', 66, '(나)', false);
  for (let i = 0; i < 6; i++) o += line(X(i), 57, X(i), 66, { w: 1.4, dash: '2 2' });
  o += line(20, 152, 340, 152, { c: '#b7ad98', w: 1.2, dash: '5 4' });
  o += line(X(0) - 18, 230, X(5) + 18, 230, { c: '#b4651a', w: 7 });
  [...'AUGGGC'].forEach((ch, i) => { o += baseCell(X(i), 190, ch, 32, 36, 19); });
  o += T(42, 215, 'RNA', { size: 18, fill: '#b4651a' }) + T(180, 176, '전사되어 만들어진 RNA의 처음 부분', { size: 14 }) + T(180, 258, '…', { size: 18 });
  return svg(360, 269, o);
}

function x5Bike() {
  const k = imgH('bike-fall', 2, 0, 184);
  let o = k.g;
  const z = imgW('cell-flow', 144, 186, 270);
  const [hx, hy] = at(k, 'hands');
  o += path(`M${r1(hx + 4)} ${r1(hy + 6)}C${r1(hx + 90)} ${r1(hy + 40)} 390 110 380 186`, { c: INK, w: 1.6, dash: '6 4' }) + circ(hx, hy, 9, 'none', `stroke="${RED}" stroke-width="2.6"`);
  o += z.g + rect(144, 186, 270, 270 / SHOTS['cell-flow'].w * SHOTS['cell-flow'].h, 'none', `rx="6" stroke="${INK}" stroke-width="2"`);
  o += T(72, 250, '다친 곳의', { size: 17 }) + T(72, 272, '세포 속', { size: 17 });
  return svg(420, 300, o);
}

// ── 유형 익히기·실력 높이기에 더한 자료
function x4Cell() {
  const a = imgW('cell-animal', 2, 14, 178), b = imgW('cell-plant', 190, 14, 186);
  let o = a.g + b.g;
  const spot = (pic, k, lx, ly, n) => { const [x, y] = at(pic, k); return lead(x, y, lx, ly) + tag(lx, ly, n, { r: 12, size: 16 }); };
  o += spot(a, 'mito', 168, 14, '㉠') + spot(b, 'mito', 196, 14, '㉠') + spot(b, 'chloro', 356, 146, '㉡');
  o += T(70, 150, '(가)', { size: 16 }) + T(268, 150, '(나)', { size: 16 });
  return svg(380, 164, o);
}

function t1Root() {
  return svg(320, 200, imgH('root-rock', 34, 2, 196).g);
}

function t2Vt() {
  const G = graph({ x0: 46, y0: 162, w: 256, h: 124, xm: 4.4, ym: 46, xticks: [0, 1, 2, 3, 4], yticks: [10, 20, 30], size: 15.5 });
  let o = G.g + line(G.X(0), G.Y(0), G.X(3), G.Y(30), { c: BLUE, w: 3.5 }) + line(G.X(3), G.Y(30), G.X(4), G.Y(40), { c: BLUE, w: 3, dash: '6 5' });
  for (const t of [1, 2, 3]) o += dot(G.X(t), G.Y(10 * t), 4.5, BLUE);
  o += circ(G.X(4), G.Y(40), 6, '#fff', `stroke="${BLUE}" stroke-width="2.4"`) + T(G.X(4) + 16, G.Y(40) + 6, '?', { size: 17, fill: RED });
  o += TS(6, 14, '속력(m/s)', { size: 15.5 }) + TE(338, 198, '시간(s)', { size: 16 });
  return svg(340, 205, o);
}

function x2Throw() {
  const G = graph({ x0: 52, y0: 162, w: 250, h: 122, xm: 6.6, ym: 35, xticks: [0, 1, 2, 3, 4, 5, 6], yticks: [9.8, 19.6, 29.4], size: 15.5 });
  let o = G.g + line(G.X(0), G.Y(29.4), G.X(3), G.Y(0), { c: BLUE, w: 3.5 }) + line(G.X(3), G.Y(0), G.X(6), G.Y(29.4), { c: BLUE, w: 3.5 });
  o += line(G.X(6), G.Y(29.4), G.X(6), G.Y(0), { c: '#8a8272', w: 1.2, dash: '4 4' });
  o += TS(6, 16, '속력(m/s)', { size: 15.5 }) + TE(346, 198, '시간(s)', { size: 16 });
  return svg(350, 205, o);
}

function t3Wall() {
  const w = imgH('wall', 268, 4, 132);
  let o = w.g;
  o += TS(8, 24, '부딪히기 전', { size: 15 }) + ball('ball-red', 120, 44, 15) + A(142, 44, 236, 44, { c: INK, w: 3.5, head: 12 }) + T(188, 32, '6 m/s', { size: 16 });
  o += line(8, 74, 250, 74, { c: '#b7ad98', w: 1, dash: '4 4' });
  o += TS(8, 92, '부딪힌 뒤', { size: 15 }) + ball('ball-red', 236, 108, 15) + A(214, 108, 150, 108, { c: INK, w: 3.5, head: 12 }) + T(182, 96, '4 m/s', { size: 16 });
  o += T(70, 50, '0.5 kg', { size: 15 });
  return svg(340, 140, o);
}

function t3Cup() {
  const a = imgW('cup-floor', 6, 26, 150), b = imgW('cup-cushion', 184, 20, 150);
  let o = a.g + b.g;
  o += T(81, 16, '(가) 시멘트 바닥', { size: 14.5 }) + T(259, 16, '(나) 방석', { size: 14.5 });
  o += pill(81, 140, '0.01초 만에 멈춤', { size: 14 }) + pill(259, 140, '0.2초 만에 멈춤', { size: 14 });
  return svg(340, 156, o);
}

function t4DNA() {
  const col = { A: '#d9534f', T: '#3f7fc4', G: '#3d9a63', C: '#d99426', U: '#8a5bb5' };
  const seq = 'TACGGCAAA';
  let o = TS(4, 34, 'DNA', { size: 15 }) + TS(4, 98, 'RNA', { size: 15 });
  seq.split('').forEach((c, i) => {
    const x = 56 + i * 31 + Math.floor(i / 3) * 8;
    o += rect(x, 14, 27, 30, col[c], 'rx="5"') + T(x + 13.5, 35, c, { size: 16, fill: '#fff', halo: '' });
    o += line(x + 13.5, 46, x + 13.5, 74, { c: '#8a8272', w: 1.4, dash: '3 4' });
    o += rect(x, 78, 27, 30, '#fff', `rx="5" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 3"`) + T(x + 13.5, 99, '?', { size: 15, fill: '#8a8272' });
  });
  return svg(360, 116, o);
}

function t4Gland() {
  const c = imgW('cell-animal', 30, 18, 280);
  let o = c.g;
  const spot = (k, lx, ly, n) => { const [x, y] = at(c, k); return lead(x, y, lx, ly) + tag(lx, ly, n, { r: 13, size: 17 }); };
  o += spot('golgi', 324, 116, '㉠') + spot('nucleus', 18, 96, '㉡') + spot('membrane', 290, 188, '㉢') + spot('er', 236, 16, '㉣') + spot('ribosome', 324, 70, '㉤');
  return svg(340, 204, o);
}

function x2Planet() {
  const G = graph({ x0: 46, y0: 150, w: 252, h: 114, xm: 3.3, ym: 33, xticks: [0, 1, 2, 3], yticks: [10, 20, 30], size: 15.5 });
  let o = G.g;
  for (const [g, n, c, dash] of [[9.8, 'A', RED, ''], [3.7, 'B', GREEN, '8 4'], [1.6, 'C', BLUE, '3 4']]) o += line(G.X(0), G.Y(0), G.X(3), G.Y(3 * g), { c, w: 3, dash }) + TS(G.X(3) + 8, G.Y(3 * g) + 6, n, { size: 16.5, fill: c });
  o += TS(6, 14, '속력(m/s)', { size: 15.5 }) + TE(338, 186, '시간(s)', { size: 16 });
  return svg(340, 190, o);
}

export const FIGQ = { x2Planet, x4Cell, t1Root, t2Vt, x2Throw, t3Wall, t3Cup, t4DNA, t4Gland, t1Temp, t1Plate, d1Five, d1Earth, d1Coast, d1Dust, d1Arrows, d1Cycle, d1Two, d1Depth, d1Temp, d1Flat, x1Layers, x1Fire, x1Carbon, x1ABC, e1Earth,
  t2Strobe, t2Orbit, d2Drop, d2Graph, d2Tube, d2Roof, d2AB, d2VxVy, d2Moon, d2Cannon, d2Sys, x2EarthMoon, x2AB, x2Sat,
  t3Hammer, t3Ft, d3Scene, d3Vt, d3Car, d3Wall, d3Cart, d3Step, d3Tri, d3AB, d3Bag, d3Body, x3Carts, x3Balls, x3Ft, x3Push, x3Quake,
  t4Blood, t4Graph, i4Potato, i4Tube, d4Cell, d4Mem, d4Tube, d4Act, d4DNA, d4Flow, x4Diff, x4Blood, x4Flow, x4Root, stBalls, steamIsle,
  e1Wave, e1Carbon, e1Bound, e1Tsunami, e2Graph, e2Land, e2Sat, e3Bus, e3Bat, e3Ft, e4Cell, e4Vol, e4Mem, e4Act, e4DNA, e1Box, e1Isle,
  x5Carbon, x5Arc, x5Throw, x5Ft, x5Vol, x5DNA, x5Bike };
