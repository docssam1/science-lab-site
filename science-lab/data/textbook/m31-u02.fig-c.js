// 중3-1 2단원 개념 쪽 그림과 개념 지도.
import { C, svg, txt, put, INK, SOFT, WARM, COLD, SUN, COOLFILL, WARMFILL, r1, T, TS, TE, P, path, line, rect, circle, dot, lead, head, arrow, band, smoothPts, curve, plot, pts, map, front, oval, spiral } from './m31-u02.fig-kit.js';
import { atmosphere, curveSat, dayGraph, latGraph, cyclone, climate } from './m31-u02.fig-shared.js';

const l1Layers = () => atmosphere({ names: true });
const sun = (x, y, r) => circle(x, y, r, '#f8c02c', '#c8850a', 2) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return line(x + c * (r + 5), y + s * (r + 5), x + c * (r + 13), y + s * (r + 13), { stroke: '#c8850a', width: 2.6 }); }).join('');
const ground = (x, y, w, h = 40) => rect(x, y, w, h, '#b9d69b', INK, 1.4) + rect(x, y + h * 0.55, w, h * 0.45, '#c59a68', 'none');

const l1Balance = () => {
  const k = 0.46;
  return svg(480, 270, rect(0, 70, 480, 162, '#e3f0fa') + ground(0, 232, 480, 38) + sun(46, 40, 24)
    + band(92, 40, 176, 206, 100 * k, '#ffd766')
    + band(186, 196, 224, 46, 30 * k, '#ffeaa8')
    + band(205, 190, 250, 232, 34, '#ffd766', 'none')
    + band(376, 226, 376, 46, 70 * k, '#f49c86')
    + T(150, 30, '들어옴 100') + T(262, 62, '반사 30') + TS(214, 260, '흡수 70') + TS(312, 30, '지구 복사 70')
    + TS(6, 90, '대기', { size: 16, fill: SOFT }) + TS(6, 258, '지표', { size: 16, fill: '#3c4a27' }) + TE(474, 22, '우주', { size: 16, fill: SOFT }));
};
const l1Green = () => {
  const panel = (x, air) => {
    let g = rect(x, 34, 232, 210, '#fbfaf6', '#c9bda2', 1.4, 8) + ground(x + 1, 204, 230, 40) + sun(x + 30, 66, 13) + band(x + 46, 82, x + 80, 202, 22, '#ffd766');
    if (!air) g += band(x + 150, 202, x + 150, 46, 22, '#f49c86') + T(x + 186, 110, '우주로', { size: 17 }) + T(x + 116, 228, '약 −18 ℃', { size: 18 });
    else g += rect(x + 1, 96, 230, 44, 'rgba(120,170,220,.35)') + band(x + 126, 202, x + 126, 122, 22, '#f49c86') + band(x + 176, 132, x + 176, 200, 18, '#f49c86') + band(x + 196, 100, x + 196, 48, 14, '#f49c86')
      + T(x + 104, 124, '온실 기체', { size: 16 }) + T(x + 116, 228, '약 15 ℃', { size: 18 });
    return g;
  };
  return svg(480, 270, panel(4, false) + panel(244, true)
    + T(120, 24, '대기가 없을 때', { size: 18, w: 800 }) + T(360, 24, '대기가 있을 때', { size: 18, w: 800 })
    + T(360, 264, '수증기 · 이산화 탄소 · 메테인', { size: 15 }));
};
const l1Climate = () => svg(480, 250, climate());

const i1Set = () => {
  const a = put.fit('eq-box', 4, 22, 372, 180), L = a.at('gapL'), R = a.at('gapR'), y = Math.min(L[1] + 2, 196);
  const b = a.at('bulb'), th = a.at('thermometer'), c = a.at('cupLeft');
  return svg(380, 230, a.g + lead(56, 40, b[0], b[1]) + T(46, 32, '전등')
    + lead(th[0] - 56, 24, th[0] - 20, th[1]) + TE(th[0] - 56, 30, '온도계')
    + lead(c[0] - 40, c[1] - 84, c[0] + 8, c[1] - 20) + TE(c[0] - 24, c[1] - 90, '검은 알루미늄 컵', { size: 17 })
    + line(L[0], y - 8, L[0], y + 10) + line(R[0], y - 8, R[0], y + 10) + arrow(L[0], y + 2, R[0], y + 2, { width: 1.8, h: 9 }) + arrow(R[0], y + 2, L[0], y + 2, { width: 1.8, h: 9 })
    + T((L[0] + R[0]) / 2, y + 24, '20 cm'));
};

const l2Sun = () => {
  const cx = 110, cy = 224, R = 190, rad = d => d * Math.PI / 180;
  let g = `<path d="M${cx} ${cy - R}A${R} ${R} 0 0 1 ${cx + R} ${cy}L${cx} ${cy}Z" fill="#d5ecf3" stroke="${INK}" stroke-width="1.8"/>`;
  for (const [y0, y1] of [[cy - 44, cy - 4], [cy - 178, cy - 138]]) {
    const p = y => [cx + Math.sqrt(R * R - (cy - y) ** 2), y], a = p(y0), b = p(y1);
    g += rect(b[0] + 2, y0, 436 - b[0], y1 - y0, '#fff0b8');
    g += `<path d="M${r1(a[0])} ${r1(a[1])}A${R} ${R} 0 0 1 ${r1(b[0])} ${r1(b[1])}" fill="none" stroke="#e8701a" stroke-width="9"/>`;
    for (let i = 0; i < 3; i++) { const y = y0 + (y1 - y0) * (i + 0.5) / 3; g += arrow(436, y, p(y)[0] + 6, y, { color: '#b86a00', width: 2.4, h: 9 }); }
  }
  g += TS(314, 162, '저위도') + TS(234, 34, '고위도') + TE(436, 100, '햇빛(같은 폭)', { size: 17, fill: '#8a5208' }) + line(cx, cy, cx + R, cy, { stroke: SOFT, width: 1.2, dash: '5 4' }) + TS(122, 214, '적도', { size: 16, fill: SOFT });
  return svg(440, 240, g);
};
const l2Lat = () => svg(440, 250, latGraph({ a: '흡수', b: '방출', fill: ['남음', '모자람'], legend: true, ticks: [0, 30, 38, 60, 90] }));

const globeArrows = (cx, cy, R) => {
  const rad = d => d * Math.PI / 180, t = rad(25);
  const proj = (lat, lon) => { const f = rad(lat), l = rad(lon); return [cx + R * Math.cos(f) * Math.sin(l), cy - R * (Math.sin(f) * Math.cos(t) - Math.cos(f) * Math.cos(l) * Math.sin(t))]; };
  const latLine = lat => { const q = []; for (let lon = -100; lon <= 100; lon += 2) { const f = rad(lat), l = rad(lon); if (Math.sin(f) * Math.sin(t) + Math.cos(f) * Math.cos(l) * Math.cos(t) >= 0) q.push(proj(lat, lon)); } return path(P(q), { stroke: '#fff', width: 2.6, dash: '7 5' }); };
  const wind = (a, b) => { const p = proj(...a), q = proj(...b), ang = Math.atan2(q[1] - p[1], q[0] - p[0]); return path(P([p, q]), { stroke: '#fff', width: 7 }) + arrow(p[0], p[1], q[0] + 3 * Math.cos(ang), q[1] + 3 * Math.sin(ang), { color: '#c92f27', width: 3.6, h: 11 }); };
  let g = latLine(0) + latLine(30) + latLine(60);
  const blow = (lat, lon, dx, dy, L = 30) => { const [x, y] = proj(lat, lon), k = L / Math.hypot(dx, dy) / 2, ax = x - dx * k, ay = y - dy * k, bx = x + dx * k, by = y + dy * k; return path(P([[ax, ay], [bx, by]]), { stroke: '#fff', width: 7 }) + arrow(ax, ay, bx + dx * k * 0.15, by + dy * k * 0.15, { color: '#c92f27', width: 3.6, h: 11 }); };
  for (const l of [-38, 4, 46]) g += blow(15, l, -1, 0.85);
  for (const l of [-40, 6, 50]) g += blow(45, l, 1, -0.85);
  for (const l of [-42, 36]) g += blow(73, l, -1, 0.65);
  return { g, proj };
};
// 옆에서 본 순환 고리: x0(적도)~x1(극), 위 yt, 아래 yb
export const cellStrip = (x0, x1, yt, yb, { color = '#35507a', width = 2.6 } = {}) => {
  const w = (x1 - x0) / 3, h = yb - yt;
  return [0, 1, 2].map(i => {
    const a = x0 + w * i + 9, b = x0 + w * (i + 1) - 9, rising = i !== 1, r = 14;
    const loop = `M${a + r} ${yt}H${b - r}Q${b} ${yt} ${b} ${yt + r}V${yb - r}Q${b} ${yb} ${b - r} ${yb}H${a + r}Q${a} ${yb} ${a} ${yb - r}V${yt + r}Q${a} ${yt} ${a + r} ${yt}Z`;
    const mx = (a + b) / 2, my = (yt + yb) / 2;
    const cw = i !== 1; // 화면에서 1·3번 고리는 왼쪽이 올라가고 위가 오른쪽
    let g = path(loop, { stroke: color, width });
    g += cw ? head(mx + 8, yt, 0, 12, color) + head(mx - 8, yb, Math.PI, 12, color) : head(mx - 8, yt, Math.PI, 12, color) + head(mx + 8, yb, 0, 12, color);
    g += cw ? head(a, my - 8, -Math.PI / 2, 12, color) + head(b, my + 8, Math.PI / 2, 12, color) : head(a, my + 8, Math.PI / 2, 12, color) + head(b, my - 8, -Math.PI / 2, 12, color);
    return g;
  }).join('');
};
const l2Globe = () => {
  const a = put.fit('globe', 85, 2, 230, 230), c = a.at('center'), R = a.at('right')[0] - c[0];
  const G = globeArrows(c[0], c[1], R);
  const tag = (lat, lon, x, y, s, anchor) => { const q = G.proj(lat, lon); return lead(x + (anchor === 'start' ? -4 : 4), y - 6, q[0], q[1]) + (anchor === 'start' ? TS : TE)(x, y, s); };
  let g = a.g + G.g + tag(14, 52, 322, 178, '무역풍', 'start') + tag(48, 52, 322, 82, '편서풍', 'start') + tag(72, -40, 92, 17, '극동풍', 'end');
  for (const [lat, s] of [[0, '0°'], [30, '30°'], [60, '60°']]) { const q = G.proj(lat, -82); g += TE(c[0] - R - 6, q[1] + 6, s, { size: 16 }); }
  g += line(40, 334, 380, 334, { stroke: '#8a6b3f', width: 3 }) + cellStrip(40, 380, 262, 322);
  for (const [i, s] of [[0, '0°'], [1, '30°'], [2, '60°'], [3, '90°']]) g += T(40 + 340 / 3 * i, 355, s, { size: 16 });
  g += TS(2, 254, '옆에서 본 순환', { size: 16, fill: SOFT });
  return svg(400, 362, g);
};
const l2Role = () => {
  const box = (x, name) => rect(x, 36, 148, 180, '#fbfaf6', '#c9bda2', 1.4, 8) + T(x + 74, 24, name, { w: 800 });
  const sea = (x, w, y) => path(`M${x} ${y}q${w / 8} -7 ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0V215H${x}Z`, { fill: '#a9d4ea', stroke: '#3f7fa6', width: 1.4 });
  const ns = put.fit('cloud-ns', 232, 58, 100, 70), cu = put.fit('cloud-cu', 164, 48, 76, 42);
  return svg(460, 220, box(4, '열') + box(156, '수증기') + box(308, '표층 해류')
    + rect(5, 130, 146, 85, '#f5e3c8') + band(78, 196, 78, 58, 34, '#f49c86') + TS(12, 208, '저위도', { size: 16 }) + TS(12, 58, '고위도', { size: 16 })
    + sea(157, 62, 180) + path('M219 180L244 160Q270 146 303 152V215H219Z', { fill: '#b9d69b', stroke: '#5d7b3c', width: 1.4 }) + cu.g + ns.g + arrow(206, 160, 208, 100, { color: '#3f7fa6', dash: '6 4' }) + arrow(214, 76, 250, 84, { color: '#3f7fa6' })
    + T(190, 206, '바다', { size: 16 }) + T(272, 196, '육지', { size: 16 })
    + sea(309, 146, 148) + arrow(322, 96, 436, 96, { color: '#35507a', width: 3.4, h: 13 }) + arrow(334, 120, 424, 120, { color: '#35507a', width: 3.4, h: 13 }) + T(382, 80, '바람', { size: 16 }) + arrow(330, 176, 434, 176, { color: COLD, width: 4.6, h: 14 }) + T(382, 204, '바닷물', { size: 16 }));
};

const parcelPath = (x, y, r, fill) => circle(x, y, r, fill, '#35507a', 1.8);
const l3Curve = () => svg(440, 270, curveSat({ w: 440, h: 270, ex: true }));
const l3Day = () => svg(440, 240, dayGraph({ w: 440, h: 240, T: [15, 12, 10, 15, 20, 25, 20, 15, 15], H: [73, 87, 100, 73, 54, 41, 54, 73, 73], dew: 10, names: ['기온', '상대 습도', '이슬점'] }));
const l3Rise = () => {
  const s = put.fit('slope', 0, 118, 420, 182), at = k => s.at(k);
  const st = at('start'), mi = at('mid'), up = at('upper'), cb = at('cloudBase');
  const cl = put.fit('cloud-cu', cb[0] - 80, cb[1] - 74, 196, 76);
  return svg(420, 300, rect(0, 0, 420, 300, '#eaf4fb') + s.g + cl.g
    + line(120, cb[1] + 2, 420, cb[1] + 2, { stroke: COLD, width: 1.8, dash: '7 5' }) + TE(416, cb[1] + 22, '이슬점 높이', { size: 17, fill: COLD })
    + parcelPath(st[0] + 16, st[1] - 24, 14, '#f5a65b') + parcelPath(mi[0] + 4, mi[1] - 44, 20, '#f8c795') + parcelPath(up[0] - 4, up[1] - 54, 26, '#fbe6d2') + parcelPath(cb[0] + 2, cb[1] - 8, 30, 'rgba(255,255,255,.55)')
    + arrow(st[0] + 34, st[1] - 34, mi[0] - 14, mi[1] - 50, { width: 2.4 }) + arrow(mi[0] + 24, mi[1] - 62, up[0] - 28, up[1] - 58, { width: 2.4 }) + arrow(up[0] + 6, up[1] - 84, cb[0] - 14, cb[1] + 22, { width: 2.4 })
    + arrow(30, 190, 30, 40, { width: 3, h: 13 }) + TS(12, 24, '올라갈수록', { size: 17 }) + TS(40, 92, '기압 낮아짐', { size: 17 }) + TS(40, 116, '→ 팽창', { size: 17 })
    + TS(cb[0] + 44, cb[1] - 36, '응결 → 구름', { size: 17 }));
};
const drop = (x, y, r) => circle(x, y, r, '#78b7ea', '#1f5f96', 1.2);
const cloudShape = (x, y, w, h) => path(`M${x + w * .12} ${y + h}C${x - w * .06} ${y + h} ${x - w * .03} ${y + h * .66} ${x + w * .15} ${y + h * .65}C${x + w * .02} ${y + h * .36} ${x + w * .24} ${y + h * .22} ${x + w * .34} ${y + h * .3}C${x + w * .34} ${y - h * .03} ${x + w * .72} ${y - h * .06} ${x + w * .72} ${y + h * .25}C${x + w * .95} ${y + h * .18} ${x + w * 1.04} ${y + h * .55} ${x + w * .88} ${y + h * .65}C${x + w * 1.06} ${y + h * .72} ${x + w * 1.02} ${y + h} ${x + w * .86} ${y + h}Z`, { fill: '#eef2f6', stroke: '#67788c', width: 1.6 });
const ice = (x, y, s = 18) => put.fit('ice-hex', x - s / 2, y - s / 2, s, s).g;
const l3Rain = () => {
  const rainLines = (x, y) => [0, 1, 2, 3, 4].map(i => line(x + i * 22, y, x + i * 22 - 5, y + 16, { stroke: '#2f7dd1', width: 2.4 })).join('');
  let g = rect(2, 30, 236, 216, '#dcecf8', '#c9bda2', 1.2, 8) + rect(242, 30, 236, 216, '#dcecf8', '#c9bda2', 1.2, 8)
    + cloudShape(44, 42, 180, 156) + cloudShape(272, 116, 180, 82);
  for (const [x, y] of [[96, 84], [134, 72], [170, 90], [120, 100]]) g += ice(x, y);
  g += line(46, 146, 236, 146, { stroke: COLD, width: 1.6, dash: '6 4' });
  g += ice(118, 126, 26) + drop(78, 126, 5) + drop(162, 126, 5) + drop(178, 112, 4) + drop(62, 110, 4) + arrow(84, 126, 101, 126, { color: '#35507a', width: 2, h: 8 }) + arrow(155, 126, 137, 126, { color: '#35507a', width: 2, h: 8 });
  g += rainLines(94, 206) + drop(96, 164, 4) + ice(132, 164, 14);
  for (const [x, y, r] of [[306, 150, 5], [330, 138, 4], [398, 140, 4], [420, 166, 5], [318, 174, 4], [404, 182, 4]]) g += drop(x, y, r);
  g += drop(362, 156, 13) + drop(344, 176, 4) + drop(381, 174, 5) + arrow(362, 172, 362, 194, { width: 2.2, h: 9 }) + rainLines(318, 208);
  g += T(120, 22, '빙정설', { w: 800 }) + T(360, 22, '병합설', { w: 800 })
    + TS(8, 62, '−40 ℃', { size: 16 }) + TS(8, 151, '0 ℃', { size: 16, fill: COLD }) + T(172, 62, '얼음', { size: 16 }) + T(196, 142, '물방울', { size: 16 }) + T(118, 118, '', { size: 1 })
    + T(120, 242, '눈·비', { size: 17 }) + T(360, 104, '0 ℃보다 높은 구름', { size: 16 }) + T(360, 242, '비', { size: 17 });
  return svg(480, 250, g);
};
const i3Set = () => {
  const b = put.fit('bottle-a', 160, 6, 120, 222), at = k => b.at(k), inc = put.fit('incense', 330, 30, 60, 190);
  return svg(440, 230, b.g + inc.g + lead(120, 30, at('pump')[0] - 6, at('pump')[1] + 4) + TE(116, 30, '간이 가압기')
    + lead(120, 112, at('strip')[0] - 4, at('strip')[1]) + TE(116, 116, '액정 온도계')
    + lead(120, 196, at('water')[0] - 16, at('water')[1] - 2) + TE(116, 200, '물')
    + lead(318, 26, inc.at('smoke')[0], inc.at('smoke')[1]) + TS(298, 18, '향 연기'));
};

const l4Mercury = () => {
  const k = 34, base = 268, a = put('mercury-a', 72, base, k), b = put('mercury-b', 190, base, k), c = put('mercury-c', 320, base, k);
  const top = a.at('top')[1], sur = a.at('surface')[1], x = 104;
  let g = a.g + b.g + c.g + line(70, top, x + 8, top, { dash: '4 3', width: 1.2 }) + line(a.at('surface')[0], sur, x + 8, sur, { dash: '4 3', width: 1.2 })
    + arrow(x, (top + sur) / 2, x, top, { width: 1.8, h: 9 }) + arrow(x, (top + sur) / 2, x, sur, { width: 1.8, h: 9 }) + TS(x + 6, (top + sur) / 2 + 6, '76 cm');
  const v = a.at('vacuum');
  g += lead(v[0] + 36, v[1] - 6, v[0] + 2, v[1]) + TS(v[0] + 38, v[1] - 6, '진공');
  for (const p of [a, b, c]) { const q = p.at('surfaceL'); g += arrow(q[0] + 4, q[1] - 40, q[0] + 4, q[1] - 2, { color: '#35507a', width: 3, h: 11 }); }
  const q = a.at('surfaceL'); g += T(q[0] - 2, q[1] - 46, '기압');
  return svg(420, 280, g);
};
const l4Breeze = () => {
  const panel = (name, x, day) => {
    const a = put.fit(name, x, 40, 232, 130), at = k => a.at(k);
    const sa = at('seaAir'), la = at('landAir'), sh = at('seaHigh'), lh = at('landHigh'), col = day ? '#a2341f' : '#fff', o = { color: col, width: 3.6, h: 12 };
    let g = a.g;
    if (day) g += arrow(sa[0] - 4, sa[1], la[0] - 6, la[1], o) + arrow(la[0] + 12, la[1] - 4, lh[0] + 12, lh[1] + 8, o) + arrow(lh[0] - 4, lh[1], sh[0] + 6, sh[1], o) + arrow(sh[0] - 14, sh[1] + 8, sa[0] - 14, sa[1] - 6, o);
    else g += arrow(la[0] + 4, la[1], sa[0] + 6, sa[1], o) + arrow(sa[0] - 12, sa[1] - 4, sh[0] - 12, sh[1] + 8, o) + arrow(sh[0] + 4, sh[1], lh[0] - 6, lh[1], o) + arrow(lh[0] + 14, lh[1] + 8, la[0] + 14, la[1] - 6, o);
    g += T((sa[0] + la[0]) / 2, sa[1] - 9, day ? '해풍' : '육풍', { size: 19, w: 800 }) + T(x + 116, 30, day ? '낮' : '밤', { w: 800 }) + T(x + 164, 190, day ? '육지 저기압' : '육지 고기압', { size: 17 });
    return g;
  };
  return svg(480, 200, panel('coast-day', 4, true) + panel('coast-night', 244, false));
};
export const massMap = ({ labels, colors = true }) => {
  const m = map('mapKoreaWide', { w: 400, h: 320, lonW: 111, lonE: 147, latMid: 38.5, fade: 0.35 });
  const K = m.p(127.3, 37.2);
  let g = m.g;
  const at = [[118, 45.5], [117, 31.5], [139.3, 46], [139.5, 31.5]];
  const tones = colors ? ['#cfe2f7', '#fbe0b8', '#cdeeea', '#f9cfc4'] : ['#e4e1da', '#e4e1da', '#e4e1da', '#e4e1da'];
  at.forEach(([lon, lat], i) => {
    const [x, y] = m.p(lon, lat), a = Math.atan2(K[1] - y, K[0] - x), d = Math.hypot(K[1] - y, K[0] - x);
    g += `<ellipse cx="${x}" cy="${y}" rx="68" ry="36" fill="${tones[i]}" fill-opacity=".86" stroke="#514a3c" stroke-width="1.8"/>`;
    g += arrow(x + Math.cos(a) * 56, y + Math.sin(a) * 36, x + Math.cos(a) * (d - 18), y + Math.sin(a) * (d - 18), { width: 4, h: 14, color: '#3d3528' });
    const [l1, l2] = [].concat(labels[i]);
    g += l2 ? T(x, y - 2, l1, { size: 22, w: 800 }) + T(x, y + 22, l2, { size: 21 }) : T(x, y + 8, l1, { size: 23, w: 800 });
  });
  g += dot(K[0], K[1], 6, '#c92f27');
  return svg(400, 320, g);
};
const l4Mass = () => massMap({ labels: [['시베리아', '기단'], ['양쯔강', '기단'], ['오호츠크해', '기단'], ['북태평양', '기단']] });
const l4Fronts = () => {
  const a = put.fit('front-cold', 2, 4, 236, 140), b = put.fit('front-warm', 242, 4, 236, 140);
  const lab = (p, mx, name, type, coldX, warmX) => {
    const c = p.at('cold'), w = p.at('warm'), s = p.at('surface'), f = p.at('front');
    return p.g + T(coldX, c[1] + 4, '찬 공기', { size: 17 }) + T(warmX, w[1] - (type === 'warm' ? 34 : 0), '따뜻한 공기', { size: 17 })
      + (type === 'cold' ? lead(s[0] - 34, s[1] - 30, s[0], s[1]) + T(s[0] - 44, s[1] - 36, '전선면', { size: 16 }) : lead(s[0] + 26, s[1] + 26, s[0], s[1]) + T(s[0] + 48, s[1] + 38, '전선면', { size: 16 }))
      + front([[mx - 22, 146], [mx - 22, 204]], type, -1, { r: 8, step: 20 }) + arrow(mx + 2, 175, mx + 44, 175, { width: 3, h: 12 }) + T(mx, 223, name, { w: 800 }) + lead(f[0] + 4, 150, f[0], f[1]) + T(f[0] + (type === 'cold' ? 22 : 26), 164, '전선', { size: 16 });
  };
  return svg(480, 230, lab(a, 120, '한랭 전선', 'cold', 46, 196) + lab(b, 360, '온난 전선', 'warm', 436, 292));
};
const l4HL = () => {
  const one = (cx, H) => oval(cx, 106, 78, 78, 0, { stroke: '#b9ad93' }) + oval(cx, 106, 45, 45, 0, { stroke: '#b9ad93' }) + spiral(cx, 106, 30, 90, { inward: !H, n: 5 })
    + T(cx, 104, H ? 'H' : 'L', { size: 30, w: 800, fill: H ? COLD : WARM }) + T(cx, 126, H ? '내려감' : '올라감', { size: 15 }) + T(cx, 207, H ? '고기압 · 맑음' : '저기압 · 흐림', { size: 18, w: 800 });
  return svg(440, 210, one(112, true) + one(328, false) + TS(188, 16, '북반구', { size: 16, fill: SOFT }));
};
const l4Cyclone = () => cyclone({ names: ['A', 'B', 'C'], order: 'EMW', shade: true, winds: true });

const chip = (x, y, w, t, o = {}) => rect(x, y - 15, w, 30, o.fill || '#fff', o.stroke || '#6b6150', 1.6, 7) + txt(x + w / 2, y + 6, t, { size: o.size || 17, w: 700, fill: o.color || INK });
const conceptMap = ({ blank = false, answer = false } = {}) => {
  const hole = (x, y, w, mark, word) => chip(x, y, w, blank ? (answer ? word : mark) : word, blank ? { stroke: answer ? '#c92f27' : '#3f3a30', fill: '#fffaf0', color: answer ? '#c92f27' : INK } : {});
  const groups = [[38, '대기권·', '복사 평형'], [100, '대기', '대순환'], [162, '구름과', '강수'], [242, '기압과', '날씨']];
  let g = '';
  for (const [y] of groups) g += path(`M76 140C100 140 78 ${y} 98 ${y}`, { stroke: '#8a7d62', width: 1.8 }) + line(210, y, 230, y, { stroke: '#8a7d62', width: 1.8 });
  g += rect(2, 111, 74, 58, '#2a241c', 'none', 0, 10) + txt(39, 136, '날씨와', { size: 17, w: 800, fill: '#fff' }) + txt(39, 157, '기후변화', { size: 17, w: 800, fill: '#fff' });
  for (const [y, a, b] of groups) g += rect(98, y - 25, 112, 50, '#f0e8d6', '#6b6150', 1.6, 8) + txt(154, y - 4, a, { size: 17, w: 800 }) + txt(154, y + 17, b, { size: 17, w: 800 });
  g += chip(232, 20, 120, '대류권~열권', { size: 15 }) + hole(232, 56, 100, '㉠', '온실 효과') + arrow(335, 56, 355, 56, { width: 1.8, h: 8 }) + chip(358, 56, 122, '지구 온난화');
  g += chip(232, 100, 76, '무역풍') + hole(318, 100, 76, '㉡', '편서풍') + chip(404, 100, 76, '극동풍');
  g += chip(232, 144, 106, '상대 습도', { size: 16 }) + chip(352, 144, 106, '단열 팽창', { size: 16 }) + hole(232, 180, 80, '㉢', '이슬점') + arrow(315, 180, 333, 180, { width: 1.8, h: 8 }) + chip(336, 180, 144, '빙정설·병합설', { size: 16 });
  g += chip(232, 224, 106, '바람') + chip(352, 224, 106, '기단·전선', { size: 16 }) + chip(232, 260, 106, '고기압') + chip(352, 260, 106, '저기압');
  return blank ? svg(540, 278, `<g transform="translate(29 0)">${g}</g>`) : svg(482, 278, g);
};

export const FIGC = { l1Layers, l1Balance, l1Green, l1Climate, i1Set, l2Sun, l2Lat, l2Globe, l2Role, l3Curve, l3Day, l3Rise, l3Rain, i3Set, l4Mercury, l4Breeze, l4Mass, l4Fronts, l4HL, l4Cyclone, map: conceptMap };
