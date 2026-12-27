// 고1 통합과학1 3단원 개념 그림과 단원 지도
import { C, svg, SHOTS, put, img, imgW, imgH, r1, T, TS, TE, sub, sup, CO2, line, poly, path, rect, box, circ, dot, tri, A, Q, lead, tag, pill, graph } from './h1-u03.fig-lib.js';

const RED = '#d2372c', BLUE = '#1f66c0', GREEN = '#24804f';

// ── 단원 지도 ──
function map({ blank = false, answer = false } = {}) {
  let o = '';
  const cols = [
    ['지구시스템', '#e6f1ea', '#2e7d52', ['다섯 권역', '에너지원 셋', '물·탄소 순환', ['지진과 화산이 잦은', '판의 경계', '㉠']]],
    ['중력과 운동', '#e8eefb', '#2f5fb0', ['중력', '자유 낙하', '수평 던지기', '원운동']],
    ['힘과 안전', '#fbeedd', '#b4651a', ['관성', '운동량', ['힘 × 시간은', '충격량', '㉡'], '충돌 안전장치']],
    ['생명 시스템', '#f2e8f6', '#7b4a9a', ['세포와 세포막', '물질 이동·효소', 'DNA → RNA 전사', ['RNA → 단백질은', '번역', '㉢']]],
  ];
  const w = 108, gap = 16;
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 206, { fill, c, sw: 1.3, rx: 10 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="10"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, head, { size: 14, fill: '#fff', halo: '' });
    let y = 42;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it;
        o += box(x + 6, y, w - 12, 38, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 14, pre, { size: 11.5, w: 600, halo: '' });
        if (blank) o += box(cx - 36, y + 19, 72, 16, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + (answer ? T(cx, y + 31.5, word, { size: 12, fill: RED, halo: '' }) : T(cx, y + 31.5, mark, { size: 12, fill: C.soft, halo: '' }));
        else o += T(cx, y + 32, word, { size: 12.5, fill: c, halo: '' });
        y += 45;
      } else {
        const long = it.length > 9;
        o += box(x + 6, y, w - 12, 30, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 19.5, it, { size: long ? 10.8 : 12, w: 700, halo: '' });
        y += 37;
      }
    }
    if (i < 3) o += A(x + w + 1, 108, x + w + gap - 1, 108, { c: C.soft, w: 2.4, head: 7 });
  });
  return svg(480, 210, o);
}

// ── 01 ──
function l1Atmos() {
  const G = graph({ x0: 62, y0: 214, w: 270, h: 186, xlo: -100, xm: 100, ym: 110, xticks: [-100, -50, 0, 50, 100], yticks: [0, 11, 50, 85, 110], grid: false, size: 12 });
  const bands = [[0, 11, '#c9e2f7', '대류권'], [11, 50, '#eaf6e4', '성층권'], [50, 85, '#fdf3dc', '중간권'], [85, 110, '#f6e6f4', '열권']];
  let o = bands.map(([a, b, f]) => rect(G.X(-100), G.Y(b), 270, G.Y(a) - G.Y(b), f)).join('');
  o += rect(G.X(-100), G.Y(30), 270, G.Y(20) - G.Y(30), '#cdbcf0', 'opacity="0.75"') + T(G.X(-20), G.Y(25) + 4.5, '오존층', { size: 12, fill: '#4b2f8a' });
  for (const h of [11, 50, 85]) o += line(G.X(-100), G.Y(h), G.X(100), G.Y(h), { c: '#8a7f6a', w: 0.9, dash: '5 4' });
  o += img('cloud', G.X(-92), G.Y(11) + 1, 40, 19).g + img('aurora', G.X(-62), G.Y(108), 70, 34).g;
  o += G.g;
  const pts = [[15, 0], [-56, 11], [-56, 20], [-3, 50], [-3, 55], [-90, 85], [20, 110]].map(([t, h]) => [G.X(t), G.Y(h)]);
  o += poly(pts, { c: RED, w: 2.8 }) + pts.map(p => dot(p[0], p[1], 2.8, RED)).join('');
  for (const [a, b, , name] of bands) o += box(340, (G.Y(a) + G.Y(b)) / 2 - 10, 54, 20, { fill: '#fff', c: '#8a7f6a', sw: 1, rx: 6 }) + T(367, (G.Y(a) + G.Y(b)) / 2 + 4.5, name, { size: 12.5, halo: '' });
  o += TS(8, 14, '높이(km)', { size: 12 }) + TE(346, 247, '기온(℃)', { size: 12 });
  return svg(400, 250, o);
}

function l1Sphere() {
  const e = img('earth-cut', 0, 26, 166, 188);
  let o = e.g;
  const rows = [['crust', 44, '지각', ''], ['mantle', 92, '맨틀', '약 2900 km까지'], ['outer', 146, '외핵(액체)', '약 5100 km까지'], ['inner', 198, '내핵(고체)', '']];
  for (const [a, y, name, depth] of rows) {
    const [x, ay] = e.at(a);
    o += lead(x, ay, 164, y) + TS(167, y + 4.5, name, { size: 13 }) + (depth ? TS(167, y + 19, depth, { size: 11.5, w: 600, fill: C.soft }) : '');
  }
  return svg(260, 240, o);
}

function l1Web() {
  let o = '';
  const node = (x, y, name, shot, fill, c, h) => box(x, y, 92, 70, { fill, c, sw: 1.5, rx: 12 }) + img(shot, x + 8, y + 4, 76, h ?? 44).g + T(x + 46, y + 63, name, { size: 14, fill: c });
  // 왼쪽 위 기권, 오른쪽 위 생물권, 왼쪽 아래 지권, 오른쪽 아래 수권
  o += node(84, 6, '기권', 'cloud', '#c5def4', '#1d5688') + node(304, 6, '생물권', 'tree-roots', '#eaf6e4', '#2e7d32') + node(84, 144, '지권', 'earth-cut', '#f8eedf', '#8a5a1e') + node(304, 144, '수권', 'coast-wave', '#e4f1fb', '#1f66c0');
  const arrow = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { c: '#6b5a3a', w: 2.6, head: 10 });
  o += arrow(303, 30, 178, 30) + pill(240, 16, '광합성', { size: 12.5 });
  o += arrow(303, 190, 178, 190) + pill(240, 207, '하천의 침식', { size: 12.5 });
  o += arrow(112, 143, 112, 78) + TE(104, 108, '화산 가스', { size: 12.5 }) + TE(104, 123, '분출', { size: 12.5 });
  o += arrow(146, 78, 146, 143) + TS(153, 112, '풍화', { size: 12.5 });
  o += arrow(350, 143, 350, 78) + TS(357, 114, '물 공급', { size: 12.5 });
  o += arrow(174, 70, 308, 148) + pill(268, 100, '바람이 파도를 일으킴', { size: 12.5 });
  return svg(480, 220, o);
}

function l1Water() {
  const L = img('water-land', 14, 0, 452, 220);
  let o = L.g;
  const arrow = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { c: '#0c3f7a', w: 3.2, head: 11, halo: true });
  const lab = (x, y, a, b) => box(x - 45, y - 17, 90, 34, { fill: '#fff', c: '#0c3f7a', sw: 1, rx: 8 }) + T(x, y - 3, a, { size: 12, halo: '' }) + T(x, y + 12, b, { size: 13.5, fill: '#0c3f7a', halo: '' });
  o += arrow(66, 156, 66, 48) + lab(56, 108, '바다 증발', '430');
  o += arrow(142, 48, 142, 150) + lab(152, 82, '바다 강수', '390');
  o += arrow(170, 22, 300, 22) + lab(236, 28, '수증기 육지로', '40');
  o += arrow(410, 48, 410, 128) + lab(422, 96, '육지 강수', '110');
  o += arrow(300, 138, 318, 50) + lab(280, 92, '증발·증산', '70');
  o += arrow(290, 182, 176, 172) + lab(246, 196, '강·지하수', '40');
  return svg(480, 220, o);
}

function l1Bound() {
  const K = 23.4, bottom = 162;
  const place = (name, x) => { const s = SHOTS[name]; return img(name, x, bottom - s.h * K, s.w * K, s.h * K); };
  const a = place('plate-ridge', 2), b = place('plate-subduct', 2 + 6.275 * K + 10), c = place('plate-transform', 2 + (6.275 + 6.42) * K + 20);
  let o = a.g + b.g + c.g;
  const quake = (x, y) => circ(x, y, 3.6, RED, 'stroke="#fff" stroke-width="1.4"');
  const [rx, ry] = a.at('ridge'); o += quake(rx - 8, ry + 9) + quake(rx + 8, ry + 9);
  o += lead(rx, ry - 1, rx, 52) + pill(rx, 45, '해령', { size: 12 });
  const lp = a.at('plateL'), rp = a.at('plateR');
  o += A(lp[0] + 14, lp[1] + 3, lp[0] - 22, lp[1] + 6, { c: C.ink, w: 3, head: 10, halo: true }) + A(rp[0] - 14, rp[1] + 3, rp[0] + 22, rp[1] + 0, { c: C.ink, w: 3, head: 10, halo: true });
  for (const q of ['quake1', 'quake2', 'quake3']) o += quake(...b.at(q));
  const [tx, ty] = b.at('trench'), [vx, vy] = b.at('volcano');
  o += lead(tx, ty, tx - 34, 52) + pill(tx - 36, 46, '해구', { size: 12 }) + lead(vx - 3, vy - 2, vx - 24, 36) + pill(vx - 26, 30, '화산', { size: 12 });
  const sl = b.at('plateL'), sr = b.at('plateR');
  o += A(sl[0] - 20, sl[1] - 2, sl[0] + 18, sl[1] + 4, { w: 3, head: 10, halo: true }) + A(sr[0] + 16, sr[1] + 6, sr[0] - 12, sr[1] + 8, { w: 3, head: 10, halo: true });
  const pl = c.at('plateL'), pr = c.at('plateR'), [fx, fy] = c.at('fault'), [gx, gy] = c.at('faultFront');
  o += quake(fx + (gx - fx) * 0.55, fy + (gy - fy) * 0.55) + quake(fx + (gx - fx) * 0.92, fy + (gy - fy) * 0.92);
  o += A(pl[0] + 18, pl[1] - 12, pl[0] + 10, pl[1] + 22, { w: 3, head: 10, halo: true }) + A(pr[0] - 20, pr[1] + 20, pr[0] - 12, pr[1] - 14, { w: 3, head: 10, halo: true });
  o += lead(fx, fy + 2, fx + 22, 48) + pill(fx + 36, 41, '변환 단층', { size: 12 });
  const mid = [a.at('c')[0], b.at('c')[0], c.at('c')[0]];
  o += pill(78, 12, '발산형', { size: 13.5, fill: '#2f5fb0', c: '#2f5fb0', tc: '#fff' }) + pill(236, 12, '수렴형', { size: 13.5, fill: '#b4512e', c: '#b4512e', tc: '#fff' }) + pill(402, 12, '보존형', { size: 13.5, fill: '#2e7d52', c: '#2e7d52', tc: '#fff' });
  o += quake(372, 173) + TS(381, 177.5, '진원(지진 시작점)', { size: 11.5 });
  return svg(480, 180, o);
}

function l1Effect() {
  const v = img('isle-erupt', 0, 40, 152, 70);
  let o = v.g;
  const [cx, cy] = v.at('crater');
  const rows = [
    [24, ['화산재', '햇빛 차단', '기온 하강'], '기권', '#2f6ea8'],
    [66, ['용암', '산·마을 덮음'], '지권·생물권', '#8a5a1e'],
    [108, ['화산 가스', '산성비'], '기권→수권', '#6b4a9a'],
    [150, ['지진', '지진 해일'], '지권→수권', '#1f66c0'],
  ];
  for (const [y, chain, sphere, c] of rows) {
    o += path(`M155 75C170 75 160 ${y} 174 ${y}`, { c: '#6b5a3a', w: 1.8 }) + tri(180, y, 1, 0, 9, 5, '#6b5a3a');
    let x = 182;
    chain.forEach((t, i) => {
      const n = [...t].reduce((s, ch) => s + (ch === ' ' || ch === '·' ? 0.4 : 1), 0), w = n * 12 + 14;
      o += box(x, y - 12, w, 24, { fill: '#fff', c, sw: 1.3, rx: 12 }) + T(x + w / 2, y + 4.4, t, { size: 12, halo: '' });
      x += w;
      if (i < chain.length - 1) { o += A(x + 2, y, x + 14, y, { c: '#6b5a3a', w: 2, head: 7 }); x += 16; }
    });
    o += box(408, y - 11, 70, 22, { fill: c, c, sw: 1, rx: 5 }) + T(443, y + 4.2, sphere, { size: 11.5, fill: '#fff', halo: '' });
  }
  o += TS(8, 24, '큰 화산 분출', { size: 13 });
  return svg(480, 170, o);
}

// ── 01 탐구 ──
function i1Table() {
  const d = img('group-desk', 0, 20, 260, 156);
  let o = d.g;
  const [mx, my] = d.at('map'), [kx, ky] = d.at('card3');
  o += lead(mx, my - 6, mx, 18) + pill(mx, 12, '지도', { size: 12 }) + lead(kx - 4, ky + 6, kx - 14, 176) + pill(kx - 14, 180, '사례 카드', { size: 12 });
  return svg(260, 190, o);
}

// ── 02 ──
function l2Fall() {
  const Y = m => 34 + m * 4.6;
  let o = TE(84, 16, '떨어진 거리', { size: 12.5 }) + T(196, 16, '속력', { size: 12.5 });
  o += line(78, Y(0), 78, Y(44.1) + 4, { w: 1.4 });
  for (let m = 0; m <= 44; m += 4.9) o += line(74, Y(m), 78, Y(m), { c: C.soft, w: 0.8 });
  o += line(128, Y(0), 128, Y(44.1), { c: '#8a7f6a', w: 1, dash: '3 4' });
  [[0, 0, '0 m', '0'], [1, 4.9, '4.9 m', '9.8 m/s'], [2, 19.6, '19.6 m', '19.6 m/s'], [3, 44.1, '44.1 m', '29.4 m/s']].forEach(([t, m, ht, vt], i) => {
    const y = Y(m), v = i * 9.8, len = v * 1.15;
    o += line(70, y, 118, y, { c: '#8a7f6a', w: 0.9, dash: '2 3' }) + line(74, y, 82, y, { w: 2 }) + TE(68, y + 4.5, ht, { size: 12.5 });
    o += img('ball-red', 117, y - 11, 22, 22).g + TS(143, y + 4.5, `${t}초`, { size: 12.5 });
    if (len) o += A(188, y - 3, 188, y - 3 + len, { c: BLUE, w: 3, head: 9 }) + TS(198, y + 9, vt, { size: 12.5, fill: BLUE });
    else o += dot(188, y, 3.2, BLUE) + TS(198, y + 4.5, '0', { size: 12.5, fill: BLUE });
  });
  return svg(300, 280, o);
}

function l2Graph() {
  const G = graph({ x0: 62, y0: 206, w: 290, h: 172, xm: 3, ym: 32, xticks: [0, 1, 2, 3], yticks: [0, 9.8, 19.6, 29.4], grid: false, size: 13 });
  let o = poly([[G.X(0), G.Y(0)], [G.X(3), G.Y(29.4)], [G.X(3), G.Y(0)]], { c: 'none', w: 0, fill: '#cfe1f7' });
  for (const [t, v] of [[1, 9.8], [2, 19.6], [3, 29.4]]) o += line(G.X(0), G.Y(v), G.X(t), G.Y(v), { c: '#8a7f6a', w: 1, dash: '4 3' }) + line(G.X(t), G.Y(v), G.X(t), G.Y(0), { c: '#8a7f6a', w: 1, dash: '4 3' });
  o += G.g + poly([[G.X(0), G.Y(0)], [G.X(3), G.Y(29.4)]], { c: BLUE, w: 3 }) + [1, 2, 3].map(t => dot(G.X(t), G.Y(9.8 * t), 3.4, BLUE)).join('');
  o += T(G.X(2.12), G.Y(6), '넓이 = 44.1 m', { size: 14 }) + T(G.X(2.12), G.Y(2.2), '(3초 동안 떨어진 거리)', { size: 12, w: 600 });
  o += TS(10, 16, '속력(m/s)', { size: 13 }) + TE(378, 244, '시간(s)', { size: 13 });
  return svg(400, 250, o);
}

function l2Proj() {
  const s = 2.45, x0 = 152, y0 = 40, X = cm => x0 + cm * s, Y = cm => y0 + cm * s;
  let o = '';
  for (let cm = 0; cm <= 80; cm += 10) o += line(X(cm) , Y(0), X(cm), Y(78.4), { c: '#e3dccb', w: 0.9 }) + line(X(0) - 34, Y(cm), X(80), Y(cm), { c: '#e3dccb', w: 0.9 });
  const ys = [0, 4.9, 19.6, 44.1, 78.4];
  const ax = x0 - 22;
  ys.forEach((h, i) => {
    o += line(ax, Y(h), X(i * 20), Y(h), { c: '#6b6150', w: 1.1, dash: '4 3' });
    o += TE(ax - 36, Y(h) + 4.5, h === 0 ? '0' : String(h), { size: 12.5 }) + line(ax - 30, Y(h), ax - 22, Y(h), { w: 1.4 });
    o += TS(X(80) + 18, Y(h) + 4.5, `${(i / 10).toFixed(1).replace('0.0', '0')}초`, { size: 12.5 });
  });
  o += line(ax - 26, Y(0), ax - 26, Y(78.4), { w: 1.2 }) + TS(4, 16, '떨어진 거리(cm)', { size: 12.5 });
  for (let i = 0; i <= 4; i++) {
    o += img('ball-red', ax - 10, Y(ys[i]) - 10, 20, 20).g + img('ball-blue', X(i * 20) - 10, Y(ys[i]) - 10, 20, 20).g;
    o += line(X(i * 20), Y(78.4) + 6, X(i * 20), Y(78.4) + 12, { w: 1.2 }) + T(X(i * 20), Y(78.4) + 26, i * 20, { size: 12.5 });
  }
  o += TS(X(80) + 14, Y(78.4) + 26, '수평 거리(cm)', { size: 12, w: 600 });
  o += T(ax, Y(0) - 14, 'A', { size: 14, fill: RED }) + T(X(20), Y(4.9) - 14, 'B', { size: 14, fill: BLUE });
  return svg(440, 270, o);
}

function l2Cannon() {
  const w = 168, E = img('cannon-earth', 76, 7, w, w * 1.25);
  const [cx, cy] = E.at('center'), [mx, my] = E.at('muzzle');
  const R = E.at('surfaceRight')[0] - cx, r = Math.hypot(mx - cx, my - cy), th0 = Math.atan2(mx - cx, cy - my);
  const P = (t, rr) => [cx + rr * Math.sin(t), cy - rr * Math.cos(t)];
  const arc = (t1, end, k) => Array.from({ length: 40 }, (_, i) => { const u = i / 39; return P(th0 + (t1 - th0) * u, r - (r - end) * u ** k); });
  let o = E.g;
  o += circ(cx, cy, r, 'none', `stroke="${GREEN}" stroke-width="2.4" stroke-dasharray="7 5"`);
  o += poly(arc(0.66, R, 1.7), { c: RED, w: 2.6 }) + poly(arc(1.62, R, 1.9), { c: BLUE, w: 2.6 });
  for (const [t, c] of [[0.66, RED], [1.62, BLUE]]) o += circ(...P(t, R), 4, c, 'stroke="#fff" stroke-width="1.5"');
  const d = P(1.95, r); o += tri(d[0], d[1], Math.cos(1.95), Math.sin(1.95), 11, 6, GREEN);
  for (const t of [2.55, 3.85, 5.15]) {
    const [x1, y1] = P(t, r), [x2, y2] = P(t, r - 30);
    o += dot(x1, y1, 3.6, C.ink) + A(x1, y1, x2, y2, { c: C.ink, w: 2.4, head: 9, halo: true });
  }
  const g = P(5.15, r - 30); o += T(g[0] + 6, g[1] - 8, '중력', { size: 12.5 });
  o += lead(...P(0.45, r - (r - R) * ((0.45 - th0) / (0.66 - th0)) ** 1.7), 266, 40) + TS(240, 26, '느리면 가까이', { size: 12 });
  o += lead(...P(1.3, r - (r - R) * ((1.3 - th0) / (1.62 - th0)) ** 1.9), 278, 96) + TS(262, 110, '더 빠르면', { size: 12 }) + TS(262, 124, '더 멀리', { size: 12 });
  o += lead(...P(2.25, r), 262, 222) + TS(246, 238, '충분히 빠르면', { size: 12 }) + TS(246, 252, '한 바퀴', { size: 12 });
  return svg(320, 260, o);
}

function l2Effect() {
  let o = '';
  const cell = (i, name, inner) => { const x = i * 97 + 1; return box(x, 22, 91, 118, { fill: '#f4f8fd', c: '#b7c6da', sw: 1, rx: 10 }) + inner(x) + T(x + 45.5, 159, name, { size: 12.5 }); };
  const crop = (x, y, w, h, name, fx, fy, fw, fh) => { const s = SHOTS[name]; return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${r1(fx * s.w * 100)} ${r1(fy * s.h * 100)} ${r1(fw * s.w * 100)} ${r1(fh * s.h * 100)}" preserveAspectRatio="xMidYMid slice"><image href="https://docssam1.github.io/science-lab-assets/textbook/h1-u03/${name}.webp" x="0" y="0" width="${s.w * 100}" height="${s.h * 100}"/></svg>`; };
  const down = (x, y, len = 34) => A(x, y, x, y + len, { c: RED, w: 3, head: 9, halo: true });
  o += cell(0, '대기를 붙잡음', x => img('globe-atmo', x + 8, 40, 76, 76).g + A(x + 45, 24, x + 45, 46, { c: RED, w: 2.6, head: 8, halo: true }) + A(x + 45, 138, x + 45, 112, { c: RED, w: 2.6, head: 8, halo: true }) + A(x + 3, 78, x + 25, 78, { c: RED, w: 2.6, head: 8, halo: true }) + A(x + 89, 78, x + 67, 78, { c: RED, w: 2.6, head: 8, halo: true }));
  o += cell(1, '비와 강물', x => crop(x + 4, 27, 83, 108, 'water-land', 0.53, 0.08, 0.38, 0.84) + down(x + 16, 46));
  o += cell(2, '산사태', x => img('landslide', x + 3, 34, 85, 90).g + down(x + 76, 38));
  o += cell(3, '아래로 뻗는 뿌리', x => img('tree-roots', x + 4, 26, 83, 110).g + down(x + 16, 82));
  o += cell(4, '몸을 버티는 뼈', x => img('bones', x + 20, 26, 50, 110).g + down(x + 76, 50));
  o += T(240, 14, '중력(빨간 화살표: 지구 중심 쪽)이 지구시스템과 생명 시스템에 주는 영향', { size: 12.5 });
  return svg(480, 170, o);
}

function i2Kit() {
  const k = img('drop-kit', 0, 6, 300, 214);
  let o = k.g;
  const [lx, ly] = k.at('launcher'), [bx, by] = k.at('board'), [tx, ty] = k.at('tablet'), [sx, sy] = k.at('balls');
  o += lead(lx, ly, 34, 18) + pill(38, 13, '발사 장치', { size: 12 });
  o += lead(bx + 20, by - 12, 196, 40) + pill(214, 34, '눈금판', { size: 12 });
  o += lead(tx, ty - 16, tx, 84) + pill(tx - 2, 76, '태블릿(촬영)', { size: 12 });
  o += lead(sx, sy, sx + 6, 200) + pill(sx + 6, 208, '쇠구슬', { size: 12 });
  return svg(300, 220, o);
}

// ── 03 ──
function l3Inertia() {
  let o = '';
  const cells = [['bus-start', '급출발: 몸이 뒤로', 2, 1], ['bus-stop', '급정지: 몸이 앞으로', 163, -1], ['bus-turn', '왼쪽 회전: 몸이 오른쪽으로', 324, 0]];
  for (const [name, title, x, k] of cells) {
    const b = img(name, x, 0, 154, 134);
    o += b.g;
    const [hx, hy] = b.at('head');
    if (k === 1) o += A(hx - 4, hy - 22, hx - 34, hy - 22, { c: RED, w: 3.4, head: 10, halo: true });
    else if (k === -1) o += A(hx + 2, hy - 22, hx + 32, hy - 22, { c: RED, w: 3.4, head: 10, halo: true });
    else o += A(hx + 2, hy - 22, hx + 32, hy - 22, { c: RED, w: 3.4, head: 10, halo: true });
    if (k) o += A(x + 56, 123, x + 104, 123, { c: C.ink, w: 3, head: 10, halo: true }) + TE(x + 52, 127, '버스', { size: 12 });
    else o += Q(x + 58, 66, x + 58, 34, x + 20, 30, { c: C.ink, w: 3, head: 10, halo: true }) + TS(x + 8, 20, '버스의 회전', { size: 12 });
    o += T(x + 77, 147, title, { size: 12.5 });
  }
  return svg(480, 150, o);
}

function l3Momentum() {
  const W = img('wall', 312, 4, 82, 162);
  let o = W.g;
  o += A(16, 16, 66, 16, { c: C.ink, w: 2, head: 8 }) + TS(72, 21, '(+) 방향', { size: 13 });
  const ball = (x, y) => img('ball-red', x - 15, y - 15, 30, 30).g;
  o += TS(12, 64, '부딪히기 전', { size: 13.5 }) + ball(156, 60) + A(176, 60, 266, 60, { c: BLUE, w: 3.6, head: 11 }) + T(222, 50, '10 m/s', { size: 14, fill: BLUE });
  o += TS(12, 132, '부딪힌 뒤', { size: 13.5 }) + ball(266, 128) + A(246, 128, 174, 128, { c: RED, w: 3.6, head: 11 }) + T(208, 118, '8 m/s', { size: 14, fill: RED });
  o += T(156, 92, '공 0.2 kg', { size: 13 }) + T(404, 90, '벽', { size: 13.5 });
  return svg(420, 170, o);
}

function l3Ft() {
  const G = graph({ x0: 70, y0: 178, w: 280, h: 140, xm: 0.0022, ym: 6600, xticks: [0, 0.001, 0.002], yticks: [0, 3000, 6000], grid: true, size: 13 });
  const pts = [[G.X(0), G.Y(0)], [G.X(0.001), G.Y(6000)], [G.X(0.002), G.Y(0)]];
  let o = G.g + poly(pts, { c: BLUE, w: 3, fill: '#cfe1f7' });
  o += T(G.X(0.001), G.Y(1500), '넓이 = 충격량', { size: 14 }) + T(G.X(0.001), G.Y(580), '6 N·s', { size: 14 });
  o += TS(10, 18, '힘(N)', { size: 13 }) + TE(392, 216, '시간(s)', { size: 13 });
  return svg(400, 220, o);
}

function l3Time() {
  const x0 = 58, y0 = 180, X = t => x0 + t * 58, Y = f => y0 - f * 17;
  let o = poly([[X(0.3), Y(0)], [X(0.8), Y(8)], [X(1.3), Y(0)]], { c: RED, w: 2.8, fill: '#f8d5d0' });
  o += poly([[X(1.8), Y(0)], [X(3.8), Y(2)], [X(5.8), Y(0)]], { c: BLUE, w: 2.8, fill: '#cfe1f7' });
  o += A(x0, y0, 410, y0, { w: 1.5, head: 9 }) + A(x0, y0, x0, 18, { w: 1.5, head: 9 }) + TS(12, 16, '힘', { size: 14 }) + TE(412, 200, '시간', { size: 14 });
  o += T(X(0.8), Y(2), 'A', { size: 16, fill: RED }) + T(X(3.8), Y(0.55), 'B', { size: 16, fill: BLUE });
  o += TS(X(1.22), Y(6.6), 'A: 짧은 시간, 큰 힘', { size: 13, fill: RED }) + TS(X(2.9), Y(3.1), 'B: 긴 시간, 작은 힘', { size: 13, fill: BLUE });
  o += T(236, 214, '색칠한 두 넓이(충격량)는 같다', { size: 13 });
  return svg(420, 220, o);
}

function l3Device() {
  let o = '';
  const cell = (x, y, name, label, w) => { const s = SHOTS[name]; const k = Math.min(w / s.w, 74 / s.h), iw = s.w * k; const p = img(name, x + 236 - iw - 6, y + 2, iw, 74); return box(x + 2, y + 1, 236, 77, { fill: '#f4f8fd', c: '#b7c6da', sw: 1, rx: 10 }) + p.g + label.map((t, i) => TS(x + 10, y + 22 + i * 17, t, { size: i ? 12 : 14, w: i ? 600 : 700, fill: i ? C.soft : C.ink, halo: '' })).join(''); };
  o += cell(0, 0, 'airbag', ['에어백', '공기 주머니'], 150);
  o += cell(240, 0, 'helmet-cut', ['안전모', '속 스타이로폼'], 130);
  o += cell(0, 80, 'jump-mat', ['매트', '푹신한 착지'], 164);
  o += cell(240, 80, 'crash-car', ['차체 앞부분', '찌그러짐'], 150);
  return svg(480, 160, o);
}

function i3Egg() {
  const e = img('egg-designs', 0, 34, 280, 130);
  let o = e.g;
  const [cx] = e.at('cotton'), [sx] = e.at('straw'), [px] = e.at('parachute');
  o += pill(Math.max(34, cx + 6), 178, '솜 상자', { size: 12.5 }) + pill(sx, 178, '빨대 틀', { size: 12.5 }) + pill(px, 178, '낙하산 컵', { size: 12.5 });
  o += T(140, 20, '달걀 보호 장치 설계의 보기', { size: 12.5 });
  return svg(280, 200, o);
}

// ── 04 ──
function l4Cell() {
  const a = img('cell-animal', 6, 34, 206, 132), p = img('cell-plant', 262, 34, 212, 135);
  let o = a.g + p.g;
  const lab = (pic, key, x, y, t, dx = 0) => { const [px, py] = pic.at(key); return lead(px, py, x + dx, y < 100 ? y + 6 : y - 14) + pill(x, y, t, { size: 12 }); };
  o += lab(a, 'nucleus', 30, 18, '핵') + lab(a, 'er', 92, 18, '소포체') + lab(a, 'mito', 180, 18, '미토콘드리아', -14);
  o += lab(a, 'membrane', 190, 180, '세포막', -6) + lab(a, 'golgi', 132, 180, '골지체') + lab(a, 'ribosome', 236, 102, '리보솜', -20);
  o += lab(p, 'vacuole', 330, 18, '액포') + lab(p, 'wall', 444, 18, '세포벽') + lab(p, 'chloro', 420, 180, '엽록체');
  o += T(44, 184, '동물 세포', { size: 13.5, fill: '#7b4a9a' }) + T(304, 184, '식물 세포', { size: 13.5, fill: '#2e7d32' });
  return svg(480, 200, o);
}

function l4Membrane() {
  const m = img('membrane', 72, 50, 340, 100);
  let o = m.g;
  o += TS(6, 18, '세포 밖', { size: 13.5 }) + TS(6, 194, '세포 안(세포질)', { size: 13.5 });
  const hex = (x, y) => path(`M${x - 8} ${y}l4 -7h8l4 7l-4 7h-8z`, { c: '#7a4a10', w: 1.2, fill: '#f6c445' });
  const o2 = (x, y) => circ(x - 4, y, 5, '#e5483f', 'stroke="#7d1d18" stroke-width="0.9"') + circ(x + 4, y, 5, '#e5483f', 'stroke="#7d1d18" stroke-width="0.9"');
  const [lx, ly] = m.at('lipidTop'), [, lyb] = m.at('lipidBottom');
  o += o2(lx, 24) + A(lx, 33, lx, 172, { c: '#b8261c', w: 2.6, head: 10, halo: true }) + o2(lx, 184) + TS(lx + 14, 28, '산소', { size: 12.5 });
  const [px, py] = m.at('poreTop');
  o += hex(px, 24) + A(px, 34, px, 170, { c: '#8a5a00', w: 2.6, head: 10, halo: true }) + hex(px, 184) + TS(px + 14, 28, '포도당', { size: 12.5 });
  const [hx, hy] = m.at('head'), [qx, qy] = m.at('protein');
  o += lead(hx, hy - 2, hx + 34, 34) + pill(hx + 34, 26, '인지질', { size: 12.5 });
  o += lead(qx, qy + 4, qx + 16, 36) + pill(qx + 18, 28, '막단백질', { size: 12.5 });
  const bt = m.at('head')[1] - 3, bb = m.at('bilayer')[1] + 34;
  o += path(`M416 ${bt}h7v${r1(bb - bt)}h-7`, { c: C.ink, w: 1.4 }) + TS(427, (bt + bb) / 2 - 4, '인지질', { size: 12.5 }) + TS(427, (bt + bb) / 2 + 12, '2중층', { size: 12.5 });
  return svg(480, 200, o);
}

function l4Osmosis() {
  let o = '';
  const cx = [134, 266, 398];
  ['옅은 용액', '같은 농도 용액', '진한 용액'].forEach((t, i) => o += box(cx[i] - 58, 2, 116, 22, { fill: ['#e8f4fd', '#dcecf9', '#c3dcf2'][i], c: '#6b8bb0', sw: 1, rx: 6 }) + T(cx[i], 17.5, t, { size: 13, halo: '' }));
  o += T(34, 70, '적혈구', { size: 13.5 }) + T(34, 160, '식물 세포', { size: 13.5 });
  const place = (name, x, y, k) => { const s = SHOTS[name]; return img(name, x - s.w * k / 2, y - s.h * k / 2, s.w * k, s.h * k).g; };
  ['rbc-swollen', 'rbc-normal', 'rbc-shrunk'].forEach((n, i) => o += place(n, cx[i], 64, 33));
  ['plant-turgid', 'plant-normal', 'plant-plasmo'].forEach((n, i) => o += place(n, cx[i], 154, 22));
  const water = (x, y, half, kind) => {
    const c = BLUE, W = { c, w: 3, head: 9, halo: true };
    if (kind === 'in') return A(x - half - 24, y, x - half + 2, y, W) + A(x + half + 24, y, x + half - 2, y, W);
    if (kind === 'out') return A(x - half + 4, y, x - half - 22, y, W) + A(x + half - 4, y, x + half + 22, y, W);
    return A(x - half - 24, y - 6, x - half + 2, y - 6, W) + A(x - half + 2, y + 6, x - half - 24, y + 6, W) + A(x + half + 24, y - 6, x + half - 2, y - 6, W) + A(x + half - 2, y + 6, x + half + 24, y + 6, W);
  };
  o += water(cx[0], 64, 38, 'in') + water(cx[1], 64, 34, 'both') + water(cx[2], 64, 31, 'out');
  o += water(cx[0], 154, 40, 'in') + water(cx[1], 154, 37, 'both') + water(cx[2], 154, 35, 'out');
  o += T(cx[0] - 52, 52, '물', { size: 12.5, fill: BLUE });
  ['부푼다(터질 수 있음)', '그대로', '쪼그라든다'].forEach((t, i) => o += T(cx[i], 110, t, { size: 12.5 }));
  ['팽팽해진다', '그대로', '원형질 분리'].forEach((t, i) => o += T(cx[i], 210, t, { size: 12.5 }));
  return svg(480, 220, o);
}

function l4Activation() {
  const x0 = 50, y0 = 200;
  let o = A(x0, y0, 380, y0, { w: 1.5, head: 9 }) + A(x0, y0, x0, 14, { w: 1.5, head: 9 }) + TS(8, 14, '에너지', { size: 13 }) + TE(382, 220, '반응의 진행', { size: 13 });
  const re = 130, pr = 170;
  o += line(x0, re, 120, re, { w: 3 }) + line(282, pr, 370, pr, { w: 3 });
  o += path(`M120 ${re}C150 ${re} 165 28 200 28S250 ${pr} 282 ${pr}`, { c: RED, w: 2.8 });
  o += path(`M120 ${re}C152 ${re} 170 84 200 84S252 ${pr} 282 ${pr}`, { c: BLUE, w: 2.8, dash: '8 5' });
  o += line(x0, re, 250, re, { c: '#8a7f6a', w: 1, dash: '3 4' }) + line(96, 28, 200, 28, { c: '#8a7f6a', w: 1, dash: '3 4' }) + line(140, 84, 200, 84, { c: '#8a7f6a', w: 1, dash: '3 4' });
  o += A(104, re, 104, 30, { c: RED, w: 2, head: 8 }) + A(152, re, 152, 86, { c: BLUE, w: 2, head: 8 });
  o += TE(98, 72, '활성화', { size: 12, fill: RED }) + TE(98, 87, '에너지', { size: 12, fill: RED });
  o += TS(226, 40, '효소가 없을 때', { size: 13, fill: RED }) + lead(212, 34, 224, 38, { c: RED });
  o += TS(246, 92, '효소가 있을 때', { size: 13, fill: BLUE }) + lead(228, 108, 246, 94, { c: BLUE });
  o += T(84, re + 18, '반응물', { size: 13 }) + T(330, pr + 18, '생성물', { size: 13 });
  return svg(400, 230, o);
}

function l4Gene() {
  const g = img('gene', 4, 22, 472, 118);
  let o = g.g;
  const [cx] = g.at('chromosome'), [dx] = g.at('dna'), [px] = g.at('protein'), [g1x, g1y] = g.at('gene1'), [g2x] = g.at('gene2');
  const by = g1y + 14;
  for (const [x, hw] of [[g1x, 16], [g2x, 20]]) o += path(`M${r1(x - hw)} ${r1(by - 5)}v5h${2 * hw}v-5`, { c: '#9a6a00', w: 1.6 });
  o += T(g1x, by + 16, '유전자', { size: 13, fill: '#8a5a00' }) + T(g2x, by + 16, '유전자', { size: 13, fill: '#8a5a00' });
  o += T(cx + 6, 160, '염색체', { size: 13.5 }) + T(dx, 30, 'DNA', { size: 13.5 }) + T(px - 6, 160, '단백질', { size: 13.5 });
  o += pill((g1x + g2x) / 2, 160, '염기 순서 ··· A T G G C ···', { size: 12 });
  return svg(480, 170, o);
}

function l4Flow() {
  const f = img('cell-flow', 2, 0, 476, 200);
  let o = f.g;
  const [nx, ny] = f.at('nucleus'), [dx, dy] = f.at('dna'), [mx, my] = f.at('mrna'), [ox, oy] = f.at('pore'), [rx, ry] = f.at('ribosome'), [hx, hy] = f.at('chain');
  o += pill(nx + 8, ny, '핵', { size: 13 }) + lead(dx, dy - 8, dx + 16, 20) + pill(dx + 20, 16, 'DNA', { size: 13 });
  o += Q(dx + 10, dy + 16, dx + 8, my + 6, dx + 52, my + 6, { c: RED, w: 3, head: 10, halo: true }) + pill(dx + 6, my + 30, '전사', { size: 13, fill: RED, c: RED, tc: '#fff' });
  o += lead(mx + 14, my + 3, mx + 8, 174) + pill(mx + 8, 180, 'RNA', { size: 13 });
  o += lead(ox - 2, oy - 14, ox + 14, 56) + pill(ox + 26, 50, '핵 구멍', { size: 12.5 });
  o += lead(rx + 8, ry + 18, rx + 40, 178) + pill(rx + 50, 182, '리보솜', { size: 13 });
  o += Q(rx + 34, ry - 4, rx + 62, ry - 18, rx + 60, ry - 50, { c: BLUE, w: 3, head: 10, halo: true }) + pill(rx + 84, ry - 4, '번역', { size: 13, fill: BLUE, c: BLUE, tc: '#fff' });
  o += lead(hx + 14, hy + 4, hx + 40, hy + 28) + pill(hx + 54, hy + 34, '아미노산 사슬', { size: 12.5 });
  return svg(480, 200, o);
}

export const FIGC = { map, l1Atmos, l1Sphere, l1Web, l1Water, l1Bound, l1Effect, i1Table, l2Fall, l2Graph, l2Proj, l2Cannon, l2Effect, i2Kit, l3Inertia, l3Momentum, l3Ft, l3Time, l3Device, i3Egg, l4Cell, l4Membrane, l4Osmosis, l4Activation, l4Gene, l4Flow };
