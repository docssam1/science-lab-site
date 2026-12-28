// 물리학 3단원 유형·내신·실력·평가 그림
import { C, svg, r1, fitQ, RED, BLUE, GRN, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, dim, graph, tag, pill,
  wave, pulse, fitBig, lensShape, arrowObj, ray, lensRays, bands, wlColor, spectrum, cell, diode, bulb, resistor, wire, acSrc } from './phy-u03.fig-lib.js';
import { lattice, lightClock, rocket } from './phy-u03.fig-c.js';

const DASH = { c: C.soft, w: 1, dash: '4 3' };
const head = (x, y, s, o = {}) => T(x, y, s, { size: 12.5, halo: '', ...o });
const panel = (x, y, w, h) => box(x, y, w, h, { fill: '#fdfbf6', c: C.line, rx: 8 });
const electron = (x, y, r = 5) => circ(x, y, r, BLUE, `stroke="${C.ink}" stroke-width="0.8"`) + T(x, y + 3.2, '−', { size: 10, fill: '#fff', halo: '' });
const earth = (x, y, r = 22) => circ(x, y, r, '#7fc0ee', `stroke="${C.ink}" stroke-width="1.2"`) + path(`M${x - r * 0.6} ${y - r * 0.3}q${r * 0.5} -${r * 0.45} ${r * 0.8} 0q-${r * 0.1} ${r * 0.4} -${r * 0.4} ${r * 0.35}zM${x} ${y + r * 0.25}q${r * 0.55} -${r * 0.2} ${r * 0.5} ${r * 0.25}q-${r * 0.3} ${r * 0.35} -${r * 0.5} -${r * 0.25}z`, { fill: '#7fbf6a', c: 'none', w: 0 });
const person = (x, y, c = BLUE) => circ(x, y - 32, 6, C.skin, `stroke="${C.ink}" stroke-width="1"`) + path(`M${x} ${y - 26}V${y - 10}M${x} ${y - 10}l-7 10M${x} ${y - 10}l7 10M${x - 9} ${y - 20}H${x + 9}`, { w: 2.2, c });

// ── 파동
const pulses = list => {
  const y = 80;
  let o = line(10, y, 370, y, { c: C.soft, w: 1 });
  list.forEach(([cx, h], i) => { o += pulse(10, 370, y, [[cx, 78, h]], { c: i ? RED : BLUE }); });
  return o;
};
const t1Pulse = () => {
  let o = pulses([[105, 45], [275, -15]]);
  o += line(105, 80, 105, 35, DASH) + TS(110, 58, '3 cm', { size: 12.5 }) + line(275, 80, 275, 95, DASH) + T(275, 112, '1 cm', { size: 12.5 });
  o += A(130, 22, 166, 22, { c: BLUE, w: 2.4 }) + A(250, 46, 214, 46, { c: RED, w: 2.4 });
  return svg(380, 120, o);
};
const d1Pulse = () => {
  let o = pulses([[105, 45], [275, 30]]);
  o += line(105, 80, 105, 35, DASH) + TS(110, 60, '3 cm', { size: 12.5 }) + line(275, 80, 275, 50, DASH) + TS(280, 70, '2 cm', { size: 12.5 });
  o += A(130, 22, 166, 22, { c: BLUE, w: 2.4 }) + A(250, 30, 214, 30, { c: RED, w: 2.4 });
  return svg(380, 94, o);
};
const sineGraph = (waves, ym, yt) => {
  const G = graph({ x0: 44, y0: 116, w: 290, h: 74, xm: 4, ym, ylo: -ym, xticks: [1, 2, 3, 4], yticks: yt, xname: 'x(m)', yname: '변위(cm)' });
  let o = G.g;
  waves.forEach(([amp, c, dash]) => { const pts = []; for (let x = 0; x <= 4.001; x += 0.05) pts.push([G.X(x), G.Y(amp * Math.sin(Math.PI * x / 2))]); o += poly(pts, { c, w: 2.4, dash }); });
  return { o, G };
};
const d1Waves = () => {
  const { o, G } = sineGraph([[4, BLUE, ''], [-2, RED, '7 4']], 4.5, [-4, -2, 2, 4]);
  return svg(380, 202, o + TS(G.X(1) + 8, G.Y(4) + 2, '(가)', { size: 13, fill: BLUE }) + TS(G.X(1) + 8, G.Y(-2) + 13, '(나)', { size: 13, fill: RED }));
};
const p1Graph = () => {
  const { o, G } = sineGraph([[2, BLUE, ''], [-1, RED, '7 4']], 2.6, [-2, -1, 1, 2]);
  return svg(380, 202, o + TS(G.X(1) + 6, G.Y(2) - 2, '(가)', { size: 13, fill: BLUE }) + TS(G.X(1) + 6, G.Y(-1) + 14, '(나)', { size: 13, fill: RED }));
};
const e1Pulses = () => {
  let o = panel(2, 2, 376, 66);
  o += line(14, 50, 366, 50, { c: C.soft, w: 1 }) + pulse(14, 366, 50, [[100, 62, 22]]) + pulse(14, 366, 50, [[280, 62, 22]], { c: RED });
  o += line(100, 50, 100, 28, DASH) + TS(106, 42, '2 cm', { size: 12 }) + line(280, 50, 280, 28, DASH) + TS(286, 42, '2 cm', { size: 12 });
  o += A(134, 20, 168, 20, { c: BLUE, w: 2.2 }) + A(246, 20, 212, 20, { c: RED, w: 2.2 });
  const opt = (x, y, name, list) => {
    let s = panel(x, y, 122, 92) + TS(x + 7, y + 17, name, { size: 12.5, halo: '' });
    const m = y + 52;
    s += line(x + 8, m, x + 114, m, { c: C.soft, w: 1 }) + pulse(x + 8, x + 114, m, list, { c: GRN, w: 2.6 });
    for (const v of [4, 2, -4]) s += line(x + 8, m - v * 7, x + 114, m - v * 7, { c: C.line, w: 0.7, dash: '2 4' });
    return s + TE(x + 116, m - 31, '4', { size: 10, fill: C.soft }) + TE(x + 116, m + 25, '−4', { size: 10, fill: C.soft });
  };
  o += opt(2, 74, '(가)', []) + opt(129, 74, '(나)', [[x0(129), 62, 14]]) + opt(256, 74, '(다)', [[x0(256), 62, 28]]);
  o += opt(65, 170, '(라)', [[x0(65), 62, -28]]) + opt(193, 170, '(마)', [[193 + 38, 44, 14], [193 + 86, 44, 14]]);
  return svg(380, 264, o);
  function x0(x) { return x + 61; }
};

// ── 이중 슬릿
const fringes = (x, y, w, h, spacing, color = '#ff3b30') => {
  const cx = x + w / 2; let o = rect(x, y, w, h, '#15171d');
  for (let u = 0; u < w; u += 1.5) { const d = (x + u - cx) / spacing, I = Math.cos(Math.PI * d) ** 2 * Math.exp(-((x + u - cx) ** 2) / (2 * (w * 0.34) ** 2)); if (I > 0.03) o += rect(x + u, y, 1.8, h, color, `opacity="${r1(Math.min(1, I * 1.2) * 10) / 10}"`); }
  return o + rect(x, y, w, h, 'none', `stroke="${C.ink}" stroke-width="1"`);
};
const slitSide = (X, P) => {
  const sx = 60, s1 = 70, s2 = 112;
  let o = rect(sx - 4, 14, 8, s1 - 18, '#39475a') + rect(sx - 4, s1 + 4, 8, s2 - s1 - 8, '#39475a') + rect(sx - 4, s2 + 4, 8, 166 - s2, '#39475a');
  o += rect(X, 10, 7, 164, '#cfd6de', `stroke="${C.ink}" stroke-width="1"`) + line(sx + 4, 91, X, 91, { c: C.soft, w: 1, dash: '6 3' });
  o += line(sx + 4, s1, X, P, { c: '#d9433a', w: 1.8 }) + line(sx + 4, s2, X, P, { c: BLUE, w: 1.8 });
  o += TE(sx - 8, s1 + 5, 'S₁', { size: 13 }) + TE(sx - 8, s2 + 5, 'S₂', { size: 13 });
  o += dot(X, P, 4) + TS(X + 12, P + 5, 'P', { size: 13 }) + dot(X, 91, 3.5) + TS(X + 12, 96, 'O', { size: 13 });
  return o;
};
const t2Path = () => svg(380, 188, slitSide(300, 42) + A(8, 91, 40, 91, { c: '#d9433a', w: 3 }) + T(24, 80, '빛', { size: 12 }) + box(116, 134, 150, 40, { fill: '#fff8e8', c: C.line }) + T(191, 150, '파장 600 nm', { size: 12.5, halo: '' }) + T(191, 167, '경로차 1500 nm', { size: 12.5, halo: '' }));
const t3Fringe = () => {
  let o = rect(8, 34, 62, 22, '#39475a', 'rx="4"') + T(39, 24, '레이저', { size: 12.5 }) + line(70, 45, 130, 45, { c: '#ff3b30', w: 2.6 });
  o += rect(130, 10, 8, 28, '#39475a') + rect(130, 42, 8, 6, '#39475a') + rect(130, 52, 8, 28, '#39475a') + T(134, 96, '이중 슬릿', { size: 12.5 });
  o += line(138, 40, 300, 14, { c: '#ff3b30', w: 1, dash: '4 3' }) + line(138, 50, 300, 76, { c: '#ff3b30', w: 1, dash: '4 3' });
  o += rect(300, 6, 8, 78, '#cfd6de', `stroke="${C.ink}" stroke-width="1"`) + T(304, 96, '스크린', { size: 12.5 });
  o += fringes(70, 108, 240, 26, 22) + TE(62, 126, '무늬', { size: 12.5 });
  return svg(380, 140, o);
};
const d1Screen = () => {
  let o = fringes(40, 34, 300, 54, 44);
  o += T(190, 26, 'O', { size: 14 }) + line(190, 28, 190, 34, { w: 1.6 }) + T(278, 26, 'P', { size: 14 }) + line(278, 28, 278, 34, { w: 1.6 });
  o += T(190, 108, '가운데', { size: 12.5 });
  return svg(380, 116, o);
};
const p1Points = () => {
  let o = fringes(40, 36, 300, 48, 56);
  for (const [x, n] of [[190, 'O'], [218, 'P'], [302, 'Q']]) o += T(x, 24, n, { size: 14 }) + line(x, 28, x, 36, { w: 1.6 });
  return svg(380, 92, o);
};
const e2Two = () => svg(380, 108, TE(44, 34, '(가)', { size: 13, halo: '' }) + fringes(54, 10, 314, 38, 46, '#3fd16a') + TE(44, 88, '(나)', { size: 13, halo: '' }) + fringes(54, 64, 314, 38, 27, '#3fd16a'));

// ── 얇은 막, 코팅
const d1Soap = () => {
  const x = 40, y = 14, w = 190, h = 150;
  const cols = ['#c9b3f0', '#8fc8f4', '#9fe3a6', '#f6e27a', '#f6b07a', '#f09ac4', '#a9a4ee', '#86d4e6', '#b9e88e', '#f9d27a', '#f4a0a0'];
  let o = '';
  let yy = y;
  cols.forEach((c, i) => { const hh = 20 - i * 1.1; o += rect(x, yy, w, hh + 0.6, c, 'opacity=".85"'); yy += hh; });
  o += box(x - 4, y - 4, w + 8, yy - y + 8, { fill: 'none', c: '#39475a', sw: 4, rx: 10 }) + path(`M${x + w / 2} ${yy + 4}v14`, { w: 5, c: '#39475a' });
  o += T(x + w / 2, yy + 34, '정면에서 본 모습', { size: 12.5 });
  o += path(`M296 ${y}L300 ${y}L318 ${yy}L296 ${yy}Z`, { fill: '#cdeaf7', c: '#2f7fa8', w: 1.4 }) + T(307, yy + 34, '옆에서 본 두께', { size: 12.5 });
  o += TS(324, y + 14, '얇다', { size: 12 }) + TS(324, yy - 4, '두껍다', { size: 12 });
  return svg(380, yy + 42, o);
};
const t4Coat = () => {
  let o = rect(20, 74, 340, 16, '#f3dcf4') + rect(20, 90, 340, 56, '#d5eefb') + line(20, 74, 360, 74, { c: '#9a5aa8', w: 1.4 }) + line(20, 90, 360, 90, { c: '#2f7fa8', w: 1.4 });
  o += TS(28, 87, '얇은 막', { size: 12, halo: '' }) + TS(28, 130, '렌즈 유리', { size: 12.5, halo: '' });
  o += ray([[100, 12], [150, 74]], { c: '#e08a00', w: 2.4 }) + ray([[150, 74], [200, 12]], { c: RED, w: 1.8 }) + ray([[150, 74], [163, 90]], { c: '#e08a00', w: 2, heads: [] });
  o += ray([[163, 90], [176, 74], [226, 12]], { c: BLUE, w: 1.8, heads: [1] }) + ray([[163, 90], [208, 146]], { c: '#e08a00', w: 2.4 });
  o += TE(102, 24, '들어온 빛', { size: 12 }) + TS(232, 24, '두 반사광', { size: 12 }) + TS(214, 140, '지나가는 빛', { size: 12 });
  return svg(380, 156, o);
};

// ── 굴절, 렌즈
const t5Slab = () => {
  let o = box(40, 62, 300, 66, { fill: '#d5eefb', c: '#2f7fa8', sw: 1.6, rx: 2 }) + TS(52, 100, '유리', { size: 13, halo: '' }) + TS(52, 30, '공기', { size: 12.5, fill: C.soft, halo: '' }) + TS(52, 160, '공기', { size: 12.5, fill: C.soft, halo: '' });
  o += ray([[96, 8], [160, 62]], { c: '#d9433a', w: 2.6 }) + line(160, 26, 160, 98, DASH);
  o += line(160, 62, 236, 126, { c: C.soft, w: 1.2, dash: '5 4' }) + T(286, 156, '?', { size: 18, fill: '#d9433a' }) + T(214, 84, '?', { size: 16, fill: '#d9433a' });
  o += TS(166, 36, '법선', { size: 12 });
  return svg(380, 172, o);
};
const t6Rays = () => {
  let o = lensRays({ L: 222, y: 80, f: 48, u: 144, h: 46, x0: 14, x1: 372, lh: 62, rays: '', showImage: false });
  o += T(78, 24, '물체', { size: 12.5 }) + dim(78, 132, 222, 132, '30 cm', { size: 12.5, below: true }) + T(318, 24, '초점 거리 10 cm', { size: 12.5 });
  return svg(380, 152, o);
};
const t7Move = () => {
  const L = 250, y = 86, f = 40;
  let o = line(8, y, 372, y, { c: C.soft, w: 1, dash: '6 3' }) + lensShape(L, y, 46);
  for (const [d, t] of [[-2, '2F'], [-1, 'F'], [1, 'F'], [2, '2F']]) o += dot(L + d * f, y, 3) + T(L + d * f, y + 17, t, { size: 12 });
  const candle = (x, ghost) => rect(x - 6, y - 30, 12, 30, ghost ? '#f3efe2' : '#efe6c4', `stroke="${C.ink}" stroke-width="1"${ghost ? ' stroke-dasharray="3 2"' : ''}`) + path(`M${x} ${y - 46}q9 10 0 16q-9 -6 0 -16z`, { fill: ghost ? '#ffe0a8' : '#ffab2e', c: '#e08a00', w: 1 });
  o += candle(40, true) + candle(L - 2 * f, false) + A(56, y - 58, 154, y - 58, { c: GRN, w: 2.6 }) + T(104, y - 66, '촛불을 옮긴다', { size: 12.5, fill: GRN });
  return svg(380, 138, o);
};
const t8Mask = () => {
  let o = '';
  for (const x of [120, 160, 200, 240]) o += A(x, 6, x, 30, { c: '#8a4fc4', w: 2.2 });
  o += TS(256, 22, '빛(자외선)', { size: 12.5 });
  o += rect(96, 34, 168, 12, '#e9eef6', `stroke="${C.ink}" stroke-width="1"`) + [110, 150, 198, 232].map((x, i) => rect(x, 34, i % 2 ? 26 : 18, 12, '#23272e')).join('') + TS(272, 45, '마스크', { size: 12.5 });
  o += path('M110 92Q180 72 250 92Q180 112 110 92z', { fill: '#d5eefb', c: '#2f7fa8', w: 1.6 }) + TS(272, 97, '렌즈', { size: 12.5 });
  o += line(98, 46, 210, 156, { c: '#c9a9e6', w: 1.1 }) + line(262, 46, 150, 156, { c: '#c9a9e6', w: 1.1 });
  o += rect(108, 156, 144, 8, '#7ec27a', `stroke="${C.ink}" stroke-width="0.8"`) + rect(108, 164, 144, 8, '#e2a23c', `stroke="${C.ink}" stroke-width="0.8"`) + rect(108, 172, 144, 14, '#8b95a8', `stroke="${C.ink}" stroke-width="0.8"`);
  o += TS(272, 164, '감광액', { size: 12.5 }) + TS(272, 184, '웨이퍼', { size: 12.5 });
  return svg(380, 192, o);
};
const d2Refract = () => {
  const ox = 190, oy = 90, L = 90;
  let o = rect(30, oy, 320, 82, '#eef4fb') + line(30, oy, 350, oy, { w: 1.8 }) + line(ox, 6, ox, 172, DASH) + TS(ox + 6, 16, '법선', { size: 12, halo: '' });
  const i = Math.PI / 6, r = Math.PI / 4;
  o += ray([[ox - L * Math.sin(i), oy - L * Math.cos(i)], [ox, oy]], { c: '#d9433a', w: 2.6 }) + ray([[ox, oy], [ox + L * 0.95 * Math.sin(r), oy + L * 0.95 * Math.cos(r)]], { c: '#d9433a', w: 2.6 });
  const arc = (R, a0, a1) => path(`M${r1(ox + R * Math.sin(a0))} ${r1(oy - R * Math.cos(a0))}A${R} ${R} 0 0 1 ${r1(ox + R * Math.sin(a1))} ${r1(oy - R * Math.cos(a1))}`, { w: 1.3 });
  o += arc(30, -i, 0) + T(ox - 56 * Math.sin(i / 2), oy - 52 * Math.cos(i / 2), '30°', { size: 12.5 });
  o += arc(28, Math.PI - r, Math.PI) + T(ox + 46 * Math.sin(r / 2), oy + 48 * Math.cos(r / 2) + 6, '45°', { size: 12.5 });
  o += TS(40, oy - 12, '매질 (가)', { size: 13, halo: '' }) + TS(40, oy + 24, '매질 (나)', { size: 13, halo: '' });
  return svg(380, 174, o);
};
const d2Rays = () => {
  const L = 160, y = 96, f = 46, u = 112, h = 40, x1 = 342;
  const v = u * f / (u - f), hi = h * v / u, ox = L - u, tip = [ox, y - h], img = [L + v, y + hi];
  let o = line(14, y, 372, y, { c: C.soft, w: 1, dash: '6 3' }) + lensShape(L, y, 82, { bulge: 12 });
  for (const d of [-1, 1]) o += dot(L + d * f, y, 3) + T(L + d * f, y + 17, 'F', { size: 12 });
  const through = (ly, name) => { const k = (img[1] - ly) / (img[0] - L), ex = k > 0 ? Math.min(x1, L + (212 - ly) / k) : x1, ey = ly + k * (ex - L); return ray([tip, [L, ly], [ex, ey]], { c: '#2f5fb0', w: 1.4, heads: [0] }) + TS(ex + 6, ey + 4, name, { size: 12.5 }); };  // 아래로 나가는 광선은 그림 안에서 끝낸다
  o += through(y - h, 'A');                        // 나란히 온 빛 → 뒤 초점
  o += through(y + hi, 'B');                       // 앞 초점을 지나 온 빛 → 나란히
  o += through(y - 72, 'C') + through(y + 72, 'E');
  // D: 중심을 지나는데 꺾여 버린 잘못된 광선
  o += ray([tip, [L, y], [x1, y + 12]], { c: '#2f5fb0', w: 1.4, heads: [0] }) + TS(x1 + 6, y + 14, 'D', { size: 12.5 });
  o += arrowObj(ox, y, h) + T(ox, y + 17, '물체', { size: 12 });
  return svg(380, 234, o);
};
const d2Letter = () => {
  let o = line(20, 96, 362, 96, { c: C.soft, w: 1, dash: '6 3' });
  o += path('M44 44L96 36L96 130L44 142Z', { fill: '#23272e', w: 1.2 }) + path('M54 64L84 59L84 118L76 120L76 72L54 76Z', { fill: '#ffd24d', c: '#e08a00', w: 1 }) + T(70, 164, '‘ㄱ’자 광원', { size: 12.5 });
  o += lensShape(186, 96, 62, { bulge: 12 }) + T(186, 180, '볼록 렌즈', { size: 12.5 });
  o += path('M290 40L338 50L338 140L290 148Z', { fill: '#fbfaf5', w: 1.4 }) + T(314, 104, '?', { size: 22, fill: C.soft }) + T(314, 170, '스크린', { size: 12.5 });
  o += A(150, 30, 100, 36, { c: C.ink, w: 1.6, head: 7 }) + T(206, 26, '렌즈 뒤에서 보는 방향', { size: 12 });
  return svg(380, 188, o);
};
const d2Two = () => {
  const one = (y, name, u, h) => {
    let o = lensRays({ L: 170, y, f: 40, u, h, x0: 8, x1: 372, lh: 46, rays: 'pc' });
    return o + T(170 - u, y - h - 8, name, { size: 14 });
  };
  return svg(380, 232, one(62, 'A', 130, 34) + line(10, 118, 370, 118, { c: C.line, w: 1 }) + one(168, 'B', 62, 26));
};
const d2Focus = () => {
  const L = 160, y = 80, f = 90;
  let o = line(12, y, 368, y, { c: C.soft, w: 1, dash: '6 3' }) + lensShape(L, y, 66, { bulge: 13 });
  for (const dy of [-46, -24, 24, 46]) o += ray([[24, y + dy], [L, y + dy], [L + f, y], [L + f + 72, y - dy * 72 / f]], { c: '#d9433a', w: 1.6 });
  o += dot(L + f, y, 4) + T(L + f, y + 20, 'F', { size: 13 }) + T(54, 16, '나란한 빛', { size: 12.5 });
  return svg(380, 160, o);
};
const p2Graph = () => {
  const G = graph({ x0: 52, y0: 196, w: 280, h: 152, xm: 45, ym: 45, xticks: [10, 20, 30, 40], yticks: [10, 20, 30, 40], xname: '물체 거리(cm)', yname: '상 거리(cm)' });
  const pts = []; for (let u = 12.9; u <= 42.01; u += 0.5) pts.push([G.X(u), G.Y(10 * u / (u - 10))]);
  let o = G.g + poly(pts, { c: BLUE, w: 2.6 }) + line(G.X(20), G.Y(0), G.X(20), G.Y(20), DASH) + line(G.X(0), G.Y(20), G.X(20), G.Y(20), DASH) + dot(G.X(20), G.Y(20), 4, RED);
  return svg(380, 244, o);
};
const p2Mask = () => {
  const W = 150, film = (x, y) => rect(x, y, W, 12, '#e2a23c', `stroke="${C.ink}" stroke-width="1"`) + rect(x, y + 12, W, 16, '#8b95a8', `stroke="${C.ink}" stroke-width="1"`);
  const res = (x, y, list, hh = 12) => list.map(([a, b]) => rect(x + a, y - hh, b - a, hh, '#7ec27a', `stroke="${C.ink}" stroke-width="1"`)).join('');
  const blk = [[24, 54], [94, 124]];
  let o = panel(2, 2, 376, 104);
  for (const x of [60, 100, 140, 180, 220]) o += A(x, 8, x, 30, { c: '#8a4fc4', w: 1.8, head: 6 });
  const mx = 66;
  o += rect(mx, 34, W, 9, '#e9eef6', `stroke="${C.ink}" stroke-width="1"`) + blk.map(([a, b]) => rect(mx + a, 34, b - a, 9, '#23272e')).join('') + TS(mx + W + 10, 43, '마스크', { size: 12 });
  o += film(mx, 70) + res(mx, 70, [[0, W]]) + TS(mx + W + 10, 68, '감광액', { size: 12 }) + TS(mx + W + 10, 90, '막·웨이퍼', { size: 12 });
  const opt = (x, y, name, list, hh) => panel(x, y, 184, 66) + TS(x + 6, y + 18, name, { size: 12.5, halo: '' }) + film(x + 28, y + 30) + res(x + 28, y + 30, list, hh);
  o += opt(2, 112, '(가)', [[0, 24], [54, 94], [124, 150]]) + opt(194, 112, '(나)', blk) + opt(2, 182, '(다)', [[0, 150]]) + opt(194, 182, '(라)', []);
  o += opt(98, 252, '(마)', [[18, 30], [48, 60], [88, 100], [118, 130]]);
  return svg(380, 320, o);
};
const e5Image = () => {
  const L = 140, y = 74, f = 66.7, u = 100, h = 28;
  let o = line(12, y, 368, y, { c: C.soft, w: 1, dash: '6 3' }) + lensShape(L, y, 66, { bulge: 12 });
  o += arrowObj(L - u, y, h) + T(L - u, y - h - 8, '물체', { size: 12.5 });
  o += rect(L + 200, 6, 6, 136, '#cfd6de', `stroke="${C.ink}" stroke-width="1"`) + arrowObj(L + 198, y, -56, { c: BLUE }) + TE(L + 190, y + 48, '상', { size: 12.5, fill: BLUE }) + TE(L + 194, 16, '스크린', { size: 12 });
  o += dim(L - u, 156, L, 156, '15 cm', { size: 12.5 }) + dim(L, 156, L + 200, 156, '30 cm', { size: 12.5 });
  return svg(380, 168, o);
};
const x5Lens = () => {
  const one = (y, name, sx, u) => {
    let o = panel(2, y - 56, 376, 112) + TS(10, y - 38, name, { size: 13, halo: '' });
    const L = 140;
    o += line(14, y, 366, y, { c: C.soft, w: 1, dash: '6 3' }) + lensShape(L, y, 44, { bulge: 10 }) + arrowObj(L - u, y, 24);
    o += rect(sx, y - 46, 5, 92, '#cfd6de', `stroke="${C.ink}" stroke-width="1"`) + TE(sx - 4, y - 34, '스크린', { size: 11.5 });
    o += dim(L - u, y + 34, L, y + 34, '24 cm', { size: 12, below: false });
    return o;
  };
  const f = 40, L = 140;
  let a = one(58, '렌즈 A', L + 68, 96);
  for (const d of [-2, -1, 1, 2]) a += dot(L + d * f, 58, 2.6) + T(L + d * f, 74, Math.abs(d) === 2 ? '2F' : 'F', { size: 11.5 });
  return svg(380, 234, a + arrowObj(L + 68, 58, -17, { c: BLUE }) + one(176, '렌즈 B', 350, 96) + arrowObj(348, 176, -42, { c: BLUE }));
};

// ── 빛과 물질
const metal = (x, y, w) => rect(x, y, w, 20, '#c9ced6', `stroke="${C.ink}" stroke-width="1.2"`);
const zigzag = (x, y, c) => { let d = `M${x} ${y}`; for (let i = 1; i <= 7; i++) d += `q${5 + (i % 2 ? 3 : -3)} ${5 - (i % 2 ? 3 : -3)} 7 8`; return path(d, { c, w: 1.8 }) + A(x + 47, y + 52, x + 55, y + 64, { c, w: 1.8, head: 7 }); };
const t9Photo = () => {
  let o = panel(2, 2, 184, 134) + panel(194, 2, 184, 134) + head(94, 20, '빨간 빛') + head(286, 20, '자외선');
  o += metal(22, 100, 144) + zigzag(30, 34, '#d9433a') + zigzag(72, 34, '#d9433a') + T(150, 78, '전자가', { size: 11.5 }) + T(150, 93, '안 나옴', { size: 11.5 });
  o += metal(214, 100, 144) + zigzag(222, 34, '#6a4fd0') + zigzag(252, 34, '#6a4fd0');
  for (const [x, y] of [[334, 68], [354, 44], [312, 44]]) o += A(x - 12, y + 22, x - 2, y + 5, { c: BLUE, w: 1.4, head: 6 }) + electron(x, y);
  o += T(94, 132, '금속판', { size: 12 }) + T(286, 132, '같은 금속판', { size: 12 });
  return svg(380, 138, o);
};
const t10Work = () => {
  const y0 = 150, k = 30;
  let o = line(40, y0, 340, y0, { w: 2 }) + rect(40, y0, 300, 20, '#c9ced6', `stroke="${C.ink}" stroke-width="1"`) + T(190, y0 + 15, '금속', { size: 12.5, halo: '' });
  o += line(40, y0 - 2.3 * k, 340, y0 - 2.3 * k, { c: RED, w: 1.6, dash: '7 4' }) + TS(228, y0 - 2.3 * k - 7, '금속 밖으로 나가는 선', { size: 12, fill: RED });
  o += dim(62, y0 - 2.3 * k, 62, y0, '2.3 eV', { size: 12.5 });
  o += electron(150, y0 - 6, 6) + A(150, y0 - 14, 150, y0 - 3.0 * k, { c: '#6a4fd0', w: 3 }) + TE(144, y0 - 3.0 * k + 8, '3.0 eV', { size: 12.5, fill: '#5a3fb8' });
  o += electron(250, y0 - 6, 6) + A(250, y0 - 14, 250, y0 - 1.9 * k, { c: '#e08a00', w: 3 }) + TS(258, y0 - 1.9 * k + 12, '1.9 eV', { size: 12.5, fill: '#a86400' });
  o += T(190, 20, '광자에게서 받는 에너지(화살표)', { size: 12.5 });
  return svg(380, 176, o);
};
const t11Waves = () => {
  let o = '';
  for (const [y, name, len, lab] of [[30, '전자 A', 60, 'v'], [80, '전자 B', 120, '2v']]) o += TE(84, y + 5, name, { size: 13, halo: '' }) + electron(108, y, 8) + A(120, y, 120 + len, y, { c: BLUE, w: 2.6 }) + TS(128 + len, y + 5, lab, { size: 13, fill: BLUE });
  return svg(380, 104, o);
};
const hLevels = (arrows, { eV = true, electronAt = 0, ns = [1, 2, 3, 4] } = {}) => {
  const Y = { 1: 168, 2: 92, 3: 54, 4: 26 }, E = { 1: '−13.6 eV', 2: '−3.40 eV', 3: '−1.51 eV', 4: '−0.85 eV' };
  let o = '';
  for (const n of ns) o += line(52, Y[n], 278, Y[n], { w: 1.8 }) + TE(46, Y[n] + 4, `n=${n}`, { size: 12, halo: '' }) + (eV ? TS(286, Y[n] + 4, E[n], { size: 12, halo: '' }) : '');
  arrows.forEach(([x, a, b, name, ly]) => { o += A(x, Y[a], x, Y[b], { c: '#c2452d', w: 2.2, head: 8 }) + (name ? TS(x + 6, ly ?? (Y[a] + Y[b]) / 2 + 5, name, { size: 12.5 }) : ''); });
  if (electronAt) o += electron(150, Y[electronAt] - 7, 6.5);
  return o;
};
const t12Levels = () => svg(380, 180, hLevels([[88, 3, 2, '(가)', 78], [160, 4, 2, '(나)', 78], [224, 2, 1, '(다)']]));
const x11Levels = () => svg(380, 180, hLevels([], { electronAt: 4 }) + A(186, 36, 186, 80, { c: C.soft, w: 2, dash: '4 3' }) + TS(194, 74, '낮은 상태로', { size: 12 }));
const linePlot = (lines, { xlab = true, marks = [] } = {}) => {
  const G = graph({ x0: 52, y0: 166, w: 270, h: 122, xm: 10, ym: 10, xticks: [], yticks: [], xname: '빛의 진동수', yname: '최대 운동 에너지', grid: false });
  return { G, o: G.g + lines.map(([x0, k, name, c, dash]) => { const xe = 9.4; return line(G.X(x0), G.Y(0), G.X(xe), G.Y((xe - x0) * k), { c, w: 2.6, dash }) + TS(G.X(xe) + 6, G.Y((xe - x0) * k) + 4, name, { size: 13, fill: c }); }).join('') };
};
const d3Graph = () => {
  const { G, o } = linePlot([[2.4, 1.15, '㉠', BLUE], [4.6, 1.15, '㉡', RED]]);
  const fx = 7;
  return svg(380, 200, o + line(G.X(fx), G.Y(0), G.X(fx), G.Y((fx - 2.4) * 1.15), DASH) + T(G.X(fx), G.Y(0) + 17, 'f', { size: 13 }) + TE(G.X(0) - 6, G.Y(0) + 5, '0', { size: 12 }));
};
const x7Graph = () => {
  const G = graph({ x0: 52, y0: 166, w: 270, h: 122, xm: 2, ym: 3.2, xticks: [], yticks: [], xname: '빛의 진동수', yname: '최대 운동 에너지', grid: false });
  const X = G.X, Y = G.Y;
  let o = G.g;
  for (const [x0, name, c] of [[1, '㉠', BLUE], [1.25, '㉡', RED]]) o += line(X(x0), Y(0), X(1.72), Y((1.72 - x0) * 4), { c, w: 2.6 }) + TS(X(1.72) + 5, Y((1.72 - x0) * 4) + 4, name, { size: 13, fill: c });
  o += line(X(1.5), Y(0), X(1.5), Y(2), DASH) + line(X(0), Y(2), X(1.5), Y(2), DASH) + line(X(0), Y(1), X(1.5), Y(1), DASH) + dot(X(1.5), Y(2), 3.4, BLUE) + dot(X(1.5), Y(1), 3.4, RED);
  o += TE(X(0) - 8, Y(2) + 4, '2E', { size: 12.5 }) + TE(X(0) - 8, Y(1) + 4, 'E', { size: 12.5 }) + TE(X(0) - 6, Y(0) + 5, '0', { size: 12 }) + T(X(1.5) + 6, Y(0) + 17, '1.5f', { size: 12.5 });
  return svg(380, 200, o);
};
const spec = (rows, x = 66, w = 304) => {
  let o = '';
  rows.forEach(([name, kind, lines], i) => { const y = 8 + i * 40; o += TE(x - 8, y + 20, name, { size: 12.5, halo: '' }) + spectrum(x, y, w, 28, { kind, lines }); });
  return o;
};
const d3Spectra = () => svg(380, 182, spec([['별 X', 'abs', [434, 486, 502, 588, 656]]]) + line(10, 46, 370, 46, { c: C.line, w: 1 })
  + [['(가)', [434, 486, 656]], ['(나)', [447, 540, 610]], ['(다)', [502, 588]]].map(([n, l], i) => { const y = 56 + i * 42; return TE(58, y + 20, n, { size: 12.5, halo: '' }) + spectrum(66, y, 304, 28, { kind: 'emit', lines: l }); }).join(''));
const e10Hydro = () => {
  const x = 30, w = 330; let o = spectrum(x, 24, w, 44, { kind: 'emit', lines: [410, 434, 486, 656] });
  const X = nm => x + (nm - 390) / 310 * w;
  for (const [nm, name, dx] of [[656, '(가)', 0], [486, '(나)', 4], [434, '(다)', 2], [410, '(라)', -8]]) o += T(X(nm) + dx, 16, name, { size: 12.5 }) + T(X(nm) + dx * 1.6, 84, `${nm}`, { size: 12, w: 600 });
  o += T(x + w - 8, 100, '파장(nm)', { size: 12, anchor: 'end' });
  return svg(380, 104, o);
};
const d3Levels = () => {
  const Y = [22, 62, 142];
  let o = '';
  Y.forEach((y, i) => { o += line(46, y, 300, y, { w: 1.8 }) + TS(308, y + 4, ['−2 eV', '−4 eV', '−8 eV'][i], { size: 12.5, halo: '' }); });
  for (const [x, a, b, n] of [[100, 0, 2, '㉠'], [180, 1, 2, '㉡'], [252, 0, 1, '㉢']]) o += A(x, Y[a], x, Y[b], { c: '#c2452d', w: 2.4, head: 9 }) + TS(x + 8, (Y[a] + Y[b]) / 2 + (n === '㉠' ? -4 : 5), n, { size: 14 });
  o += A(20, 150, 20, 14, { w: 1.6 }) + T(20, 166, '에너지', { size: 12 });
  return svg(380, 172, o);
};
const e10Levels = () => {
  const Y = { 3: 24, 2: 56, 1: 134 };
  let o = '';
  for (const n of [1, 2, 3]) o += line(70, Y[n], 300, Y[n], { w: 1.8 }) + TE(62, Y[n] + 4, ['', 'E₁', 'E₂', 'E₃'][n], { size: 13.5, halo: '' });
  o += A(140, Y[3], 140, Y[1], { c: '#c2452d', w: 2.4 }) + TE(132, 96, 'λ₃₁', { size: 13.5 }) + A(230, Y[3], 230, Y[2], { c: '#2f5fb0', w: 2.4 }) + TS(240, 45, 'λ₃₂', { size: 13.5 });
  return svg(380, 148, o);
};
const e7Graphs = () => {
  const one = (x, y, name, fn, from = 0) => {
    const x0 = x + 26, y0 = y + 84, w = 82, h = 62;
    let o = panel(x, y, 122, 104) + TS(x + 6, y + 16, name, { size: 12.5, halo: '' }) + A(x0, y0, x0 + w + 8, y0, { w: 1.2, head: 6 }) + A(x0, y0, x0, y0 - h - 8, { w: 1.2, head: 6 });
    o += TE(x0 - 3, y + 34, '광', { size: 10.5 }) + TE(x0 - 3, y + 47, '전', { size: 10.5 }) + TE(x0 - 3, y + 60, '류', { size: 10.5 }) + T(x0 + w - 18, y0 + 14, '빛의 세기', { size: 10.5 }) + TE(x0 - 3, y0 + 9, '0', { size: 10.5 });
    const pts = []; for (let t = from; t <= 1.001; t += 0.02) { const v = fn(t); if (v <= 1.02) pts.push([x0 + t * w, y0 - v * h]); }
    return o + poly(pts, { c: BLUE, w: 2.4 });
  };
  return svg(380, 212, one(2, 2, '(가)', t => 0.95 * t) + one(129, 2, '(나)', () => 0.55) + one(256, 2, '(다)', t => 0.18 / t, 0.18)
    + one(65, 108, '(라)', t => (t - 0.35) * 1.4, 0.35) + one(193, 108, '(마)', t => 0.85 * (1 - Math.exp(-5 * t))));
};

// ── 반도체
const t13Band = () => {
  let o = '';
  o += bands(66, 104, -12, { electrons: 0 }) + [36, 56, 76, 96].map(x => circ(x, 96, 3.8, BLUE)).join('');
  o += bands(190, 112, 22) + bands(314, 122, 62);
  for (const [x, n] of [[66, '(가)'], [190, '(나)'], [314, '(다)']]) o += T(x, 176, n, { size: 13.5, halo: '' });
  return svg(380, 180, o + T(190, 16, '파란 칸: 원자가 띠 / 노란 칸: 전도띠', { size: 12, w: 600 }));
};
const d4Bands = () => {
  let o = bands(120, 106, 24) + bands(260, 116, 64);
  o += T(120, 164, 'X', { size: 14, halo: '' }) + T(260, 164, 'Y', { size: 14, halo: '' }) + TE(68, 70, '전도띠', { size: 12 }) + TE(68, 126, '원자가 띠', { size: 12 });
  return svg(380, 170, o);
};
const d4Gap = () => {
  let o = bands(170, 118, 62, { w: 150, electrons: 0 });
  for (let i = 0; i < 7; i++) o += circ(106 + i * 21.5, 128, 4, BLUE);
  o += dim(266, 56, 266, 118, '띠틈 2.0 eV', { size: 12.5 }) + TE(86, 46, '전도띠', { size: 12.5 }) + TE(86, 140, '원자가 띠', { size: 12.5 });
  return svg(380, 160, o);
};
const d4Doping = () => svg(380, 166, `<g transform="scale(.92)">${lattice(46, 22, 'A', 'n', { label: false }) + lattice(252, 22, 'B', 'p', { label: false })}</g>` + T(96, 160, '(가)', { size: 13.5 }) + T(286, 160, '(나)', { size: 13.5 }));
const holeC = (x, y) => circ(x, y, 5, '#fff', `stroke="${RED}" stroke-width="1.8"`) + T(x, y + 3.2, '+', { size: 9.5, fill: RED, halo: '' });
const pnBlock = (x, y, w, h, leftP, { car = false } = {}) => {
  let o = rect(x, y, w / 2, h, leftP ? '#fde3df' : '#dde9fa', `stroke="${C.ink}" stroke-width="1.3"`) + rect(x + w / 2, y, w / 2, h, leftP ? '#dde9fa' : '#fde3df', `stroke="${C.ink}" stroke-width="1.3"`);
  o += T(x + 10, y + h - 6, leftP ? 'p' : 'n', { size: 13, halo: '' }) + T(x + w - 10, y + h - 6, leftP ? 'n' : 'p', { size: 13, halo: '' });
  if (car) for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const cy = y + 12 + j * 18; o += holeC(x + 16 + i * (w / 2 - 28) / 2, cy) + electron(x + w - 16 - i * (w / 2 - 28) / 2, cy); }
  return o;
};
const d4PN = () => {
  let o = pnBlock(100, 16, 180, 56, true, { car: true });
  o += wire([[100, 44], [60, 44], [60, 108], [320, 108], [320, 44], [280, 44]]) + cell(190, 108, { plusRight: false, label: true });
  return svg(380, 132, o);
};
const d4Wave = () => {
  let o = A(56, 100, 348, 100, { w: 1.4, head: 8 }) + A(56, 150, 56, 14, { w: 1.4, head: 8 });
  const pts = []; for (let x = 56; x <= 330; x += 2) pts.push([x, 100 - Math.max(0, Math.sin((x - 56) / 110 * 2 * Math.PI)) * 62]);
  o += poly(pts, { c: RED, w: 2.6 }) + TS(62, 20, '전류', { size: 12.5 }) + TS(332, 118, '시간', { size: 12.5 }) + TE(48, 105, '0', { size: 12 });
  return svg(380, 156, o);
};
const t14Circuit = () => {
  let o = wire([[60, 40], [60, 150], [320, 150], [320, 40]]) + wire([[60, 40], [320, 40]]) + wire([[60, 96], [320, 96]]) + dot(60, 96, 3) + dot(320, 96, 3);
  o += diode(140, 40, { right: true }) + T(140, 22, 'D₁', { size: 13 }) + bulb(240, 40, 'A') + diode(140, 96, { right: false }) + T(140, 78, 'D₂', { size: 13 }) + bulb(240, 96, 'B');
  o += cell(190, 150, { plusRight: false, n: 2, label: true });
  return svg(380, 172, o);
};
const e14Bridge = () => {
  let o = wire([[60, 34], [60, 186], [320, 186], [320, 34]]) + wire([[60, 34], [320, 34]]) + wire([[60, 84], [320, 84]]) + wire([[60, 134], [320, 134]]);
  for (const y of [84, 134]) o += dot(60, y, 3) + dot(320, y, 3);
  [[34, true, 'D₁', 'A'], [84, false, 'D₂', 'B'], [134, true, 'D₃', 'C']].forEach(([y, right, d, b]) => { o += diode(140, y, { right }) + T(140, y - 16, d, { size: 13 }) + bulb(240, y, '') + T(266, y - 9, b, { size: 13 }); });
  o += cell(190, 186, { plusRight: false, n: 2, label: true });
  return svg(380, 208, o);
};
const p4Switch = () => {
  let o = wire([[60, 36], [320, 36]]) + wire([[60, 92], [320, 92]]) + wire([[60, 36], [60, 150]]) + wire([[320, 36], [320, 196]]) + dot(60, 92, 3) + dot(320, 92, 3);
  o += diode(140, 36, { right: true }) + T(140, 19, 'D₁', { size: 13 }) + bulb(240, 36, 'A') + diode(140, 92, { right: false }) + T(140, 75, 'D₂', { size: 13 }) + bulb(240, 92, 'B');
  o += dot(60, 150, 3.4) + line(60, 150, 92, 146, { w: 2.2 }) + circ(100, 140, 3.4, '#fff', `stroke="${C.ink}" stroke-width="1.4"`) + circ(100, 180, 3.4, '#fff', `stroke="${C.ink}" stroke-width="1.4"`);
  o += T(100, 130, 'a', { size: 13 }) + T(100, 198, 'b', { size: 13 }) + T(64, 170, 'S', { size: 13 });
  o += wire([[104, 140], [320, 140]]) + cell(200, 140, { plusRight: false, label: true }) + wire([[104, 180], [320, 180]]) + cell(200, 180, { plusRight: true, label: true }) + dot(320, 140, 3);
  return svg(380, 204, o);
};
const p4IV = () => {
  let o = A(30, 120, 350, 120, { w: 1.4, head: 8 }) + A(190, 168, 190, 14, { w: 1.4, head: 8 });
  const pts = []; for (let x = 40; x <= 280; x += 3) { const v = (x - 190) / 62; pts.push([x, 120 - (v <= 0 ? -1.2 * Math.min(1, -v * 6) : Math.min(96, 1.3 * Math.expm1(v * 2.95)))]); }
  o += poly(pts, { c: BLUE, w: 2.8 }) + TS(196, 22, '전류', { size: 12.5 }) + TS(318, 138, '전압', { size: 12.5 }) + TE(184, 136, '0', { size: 12 });
  o += T(290, 70, 'A', { size: 15 }) + T(96, 104, 'B', { size: 15 });
  return svg(380, 172, o);
};
const x13Bridge = () => {
  const Lx = 130, Rx = 250, cy = 100, Tx = 190, Ty = 40, By = 160;
  let o = wire([[Lx, cy], [Tx, Ty], [Rx, cy], [Tx, By], [Lx, cy]]);
  const dio = (a, b) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return `<g transform="translate(${r1(mx)} ${r1(my)}) rotate(${r1(ang)})">${diode(0, 0, { right: true })}</g>`; };
  o += dio([Lx, cy], [Tx, Ty]) + dio([Rx, cy], [Tx, Ty]) + dio([Tx, By], [Lx, cy]) + dio([Tx, By], [Rx, cy]);
  // 교류 전원: 왼쪽·오른쪽 점
  o += wire([[Lx, cy], [60, cy], [60, 192], [272, 192], [272, cy], [Rx, cy]]) + acSrc(166, 192) + T(166, 214, '교류 전원', { size: 12.5 });
  // 저항: 위·아래 점
  o += wire([[Tx, Ty], [Tx, 18], [338, 18], [338, By + 16], [Tx, By + 16], [Tx, By]]) + rect(330, 68, 16, 44, '#fff', `stroke="${C.ink}" stroke-width="1.5"`) + TS(352, 95, 'R', { size: 14 });
  for (const [x, y] of [[Lx, cy], [Rx, cy], [Tx, Ty], [Tx, By]]) o += dot(x, y, 3.4);
  return svg(380, 222, o);
};
const e13Three = () => {
  const one = (x, name, leftP, plusLeft) => {
    let o = panel(x, 2, 122, 116) + head(x + 61, 19, name) + pnBlock(x + 23, 30, 76, 30, leftP);
    o += wire([[x + 23, 45], [x + 10, 45], [x + 10, 96], [x + 112, 96], [x + 112, 45], [x + 99, 45]]) + cell(x + 61, 96, { plusRight: !plusLeft, label: true });
    return o;
  };
  return svg(380, 120, one(2, '(가)', true, true) + one(129, '(나)', false, true) + one(256, '(다)', true, false));
};

// ── 상대성
const t15Ship = () => {
  let o = rocket(196, 54, 190, { h: 46 }) + A(302, 54, 366, 54, { w: 2.4 }) + T(334, 44, '빠르게', { size: 12.5 });
  o += path('M180 46c-5 -9 -18 -3 -12 6l12 11 12 -11c6 -9 -7 -15 -12 -6z', { fill: '#e8605a', c: C.ink, w: 1 }) + T(184, 20, '우주인이 잰 심장 간격: 1초', { size: 12.5 });
  o += earth(70, 132) + person(116, 154) + T(232, 140, '지구의 관찰자가 잰 간격은?', { size: 12.5 });
  return svg(380, 162, o);
};
const t16Star = () => {
  let o = earth(40, 74) + path('M344 52l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z', { fill: '#ffd24d', c: '#e08a00', w: 1.2 });
  o += rocket(180, 74, 90, { h: 24 }) + A(236, 74, 280, 74, { w: 2.2 });
  o += T(40, 116, '지구', { size: 12.5 }) + T(344, 116, '별', { size: 12.5 }) + dim(40, 134, 344, 134, '지구에서 잰 거리 4광년', { size: 12.5, below: true });
  o += T(180, 36, '고유 길이 100 m', { size: 12.5 });
  return svg(380, 156, o);
};
const d5Beams = () => {
  let o = rocket(190, 62, 140, { h: 32 }) + A(268, 30, 330, 30, { w: 2.2 }) + T(300, 20, '0.5c', { size: 12.5 });
  o += A(262, 62, 340, 62, { c: '#e0a100', w: 3.4 }) + T(352, 67, 'A', { size: 14 }) + A(100, 62, 30, 62, { c: '#e0a100', w: 3.4 }) + T(18, 67, 'B', { size: 14 });
  o += T(190, 24, '우주선', { size: 12.5 }) + person(190, 132, '#2e7d52') + line(150, 132, 230, 132, { w: 2 }) + TS(204, 122, '지구의 관찰자', { size: 12.5 });
  return svg(380, 140, o);
};
const d5Two = () => {
  let o = rocket(130, 34, 120, { h: 26 }) + T(48, 30, 'X', { size: 15 }) + A(200, 34, 250, 34, { w: 2.2 });
  o += rocket(130, 90, 120, { h: 26 }) + T(48, 86, 'Y', { size: 15 }) + A(200, 90, 320, 90, { w: 2.2 }) + TS(204, 108, 'X보다 빠르다', { size: 12 });
  o += person(344, 140, '#2e7d52') + TE(332, 136, '지구의 관찰자', { size: 12.5 }) + TS(20, 136, '길이는 비율대로 그리지 않음', { size: 11.5, fill: C.soft });
  return svg(380, 146, o);
};
const d5Trip = () => {
  let o = earth(38, 66) + circ(344, 66, 22, '#d9a066', `stroke="${C.ink}" stroke-width="1.2"`) + path('M326 58q18 6 36 0M324 72q20 8 40 0', { c: '#a86a34', w: 3 });
  o += rocket(176, 66, 96, { h: 24 }) + A(236, 66, 290, 66, { w: 2.4 }) + T(38, 108, '지구', { size: 12.5 }) + T(344, 108, '행성', { size: 12.5 }) + T(176, 36, '우주선', { size: 12.5 });
  o += line(62, 66, 110, 66, DASH);
  return svg(380, 116, o);
};
const d5Clock = () => {
  let o = path('M40 34H290Q350 40 356 96Q350 150 290 156H40z', { fill: '#e9edf2', w: 1.6 });
  o += lightClock(160, { top: 56, bot: 134, w: 56 }) + T(236, 100, '빛 시계', { size: 12.5 }) + person(86, 134) + T(86, 90, '우주인', { size: 12 });
  o += A(300, 18, 366, 18, { w: 2.4 }) + TE(292, 22, '빠르게', { size: 12.5 }) + person(40, 206, '#2e7d52') + TS(56, 200, '정지한 관찰자', { size: 12.5 }) + line(10, 206, 370, 206, { w: 1.6 });
  return svg(380, 212, o);
};
const p5Speed = () => {
  const one = (x, y, name, fn) => {
    const x0 = x + 28, y0 = y + 82, w = 80, h = 60;
    let o = panel(x, y, 122, 102) + TS(x + 6, y + 16, name, { size: 12.5, halo: '' }) + A(x0, y0, x0 + w + 8, y0, { w: 1.2, head: 6 }) + A(x0, y0, x0, y0 - h - 8, { w: 1.2, head: 6 });
    o += TE(x0 - 4, y0 - 30 + 4, 'c', { size: 12 }) + line(x0 - 2, y0 - 30, x0 + 2, y0 - 30, { w: 1.4 }) + T(x0 + w, y0 + 14, 'v', { size: 12 }) + TE(x0 - 3, y0 + 9, '0', { size: 10.5 }) + TS(x0 + 6, y + 16, '빛의 속력', { size: 10.5 });
    const pts = []; for (let t = 0; t <= 1.001; t += 0.04) pts.push([x0 + t * w, y0 - fn(t) * 30]);
    return o + poly(pts, { c: BLUE, w: 2.4 });
  };
  return svg(380, 208, one(2, 2, '(가)', t => 1 + 0.9 * t) + one(129, 2, '(나)', () => 1) + one(256, 2, '(다)', t => 1 - 0.8 * t)
    + one(65, 106, '(라)', t => 1 + 0.9 * t * t) + one(193, 106, '(마)', t => 1.8 * t));
};
const e16Two = () => {
  let o = rocket(160, 32, 108, { h: 26 }) + T(56, 36, 'A', { size: 15 }) + dim(106, 60, 214, 60, '60 m', { size: 12.5 });
  o += rocket(178, 98, 144, { h: 26 }) + T(56, 102, 'B', { size: 15 }) + dim(106, 126, 250, 126, '80 m', { size: 12.5 });
  o += A(268, 32, 320, 32, { w: 2.2 }) + A(268, 98, 320, 98, { w: 2.2 }) + TS(10, 150, '지구에서 잰 길이(두 우주선의 고유 길이는 100 m)', { size: 12, w: 600 });
  return svg(380, 156, o);
};

const RAW = {
  t1Pulse, d1Pulse, d1Waves, p1Graph, e1Pulses, t2Path, t3Fringe, d1Screen, p1Points, e2Two, d1Soap, t4Coat,
  t5Slab, t6Rays, t7Move, t8Mask, d2Refract, d2Rays, d2Letter, d2Two, d2Focus, p2Graph, p2Mask, e5Image, x5Lens,
  t9Photo, t10Work, t11Waves, t12Levels, x11Levels, d3Graph, x7Graph, d3Spectra, e10Hydro, d3Levels, e10Levels, e7Graphs,
  t13Band, d4Bands, d4Gap, d4Doping, d4PN, d4Wave, t14Circuit, e14Bridge, p4Switch, p4IV, x13Bridge, e13Three,
  t15Ship, t16Star, d5Beams, d5Two, d5Trip, d5Clock, p5Speed, e16Two,
};
const BIG = new Set(['t3Fringe', 'd1Pulse', 'd1Soap', 't5Slab', 't8Mask', 'd2Refract', 't10Work', 't12Levels', 'd3Graph', 'x7Graph', 'd4Bands', 'd4Doping', 'd4PN', 'd4Wave', 'p4IV']);
export const FIGQ = Object.fromEntries(Object.entries(RAW).map(([k, f]) => [k, (BIG.has(k) ? fitBig : fitQ)(f)]));
