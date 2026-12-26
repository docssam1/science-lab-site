// 통합과학2 2단원 개념 그림과 개념 지도.
import { C, svg, txt, SHOTS, INK, SOFT, SUN, IR, VAPOR, WARM, COLD, NAVY, PROD, CONS, DECO, ABIO, r1, T, P, path, line, rect, circle, ellipse, dot, lead, tag, chip, head, arrow, curve, band, img, crop, needle, magnet, sunDisc, cloud } from './h2-u02.fig-kit.js';
import { map as gmap, flow } from './m31-u03.fig-kit.js';

// ── 개념 지도 ─────────────────────────
function map(o = {}) {
  const word = (no, w, x, y) => {
    if (!o.blank) return txt(x, y, w, { size: 12.5, w: 800, fill: '#1d4f91', anchor: 'start' });
    if (o.answer) return txt(x, y, w, { size: 12.5, w: 800, fill: '#c0281e', anchor: 'start' }) + line(x - 2, y + 4, x + w.length * 12.5 + 2, y + 4, { stroke: '#c0281e', width: 1 });
    return txt(x, y, no, { size: 13, w: 800, anchor: 'start' }) + line(x + 15, y + 3, x + 76, y + 3, { stroke: INK, width: 1.2 });
  };
  const box = (x, y, title, color, fill) => rect(x, y, 204, 74, fill, color, 1.8, 10) + rect(x, y, 204, 22, color, color, 1.8, 10) + rect(x, y + 12, 204, 10, color, 'none') + txt(x + 102, y + 16, title, { size: 13, w: 800, fill: '#fff' });
  const s = (x, y, t) => txt(x, y, t, { size: 11.5, w: 600, anchor: 'start' });
  let g = '';
  g += box(4, 4, '생태계와 평형', PROD, '#f1f8ee') + s(14, 42, '생산자 · 소비자 · 분해자') + s(14, 58, '작용 · 반작용 · 상호 작용') + s(14, 72, '먹이 그물이 복잡할수록 안정');
  g += box(272, 4, '지구 환경의 변화', ABIO, '#eef4fb') + s(282, 42, '온실 효과 · 해수 순환 · 엘니뇨') + s(282, 62, '흡수량 = 방출량 →') + word('㉠', '복사 평형', 390, 62);
  g += box(272, 132, '태양 에너지와 발전', '#c07400', '#fff6e4') + s(282, 170, '핵융합에서 나온 태양 에너지') + s(282, 190, '자석·코일 전류 →') + word('㉡', '전자기 유도', 388, 190);
  g += box(4, 132, '에너지 효율', '#8a4fa0', '#f7f0fa') + s(14, 170, '유용한 에너지 ÷ 공급 에너지') + s(14, 190, '→') + word('㉢', '효율', 30, 190) + s(92, 190, '· 신재생 에너지');
  g += arrow(272, 40, 208, 40, { width: 3, color: ABIO }) + T(240, 24, '환경 변화가', { size: 11, w: 700 }) + T(240, 58, '평형을 흔든다', { size: 11, w: 700 });
  g += arrow(374, 132, 374, 80, { width: 3, color: '#c07400' }) + T(428, 101, '대기와 바다를', { size: 11.5 }) + T(428, 117, '움직인다', { size: 11.5 });
  g += arrow(272, 172, 208, 172, { width: 3, color: '#c07400' }) + T(240, 164, '전기를', { size: 11.5 }) + T(240, 188, '만들어 쓴다', { size: 11 });
  g += arrow(106, 132, 106, 80, { width: 3, color: '#8a4fa0' }) + T(52, 101, '낭비를 줄여', { size: 11.5 }) + T(52, 117, '환경을 지킨다', { size: 11.5 });
  return svg(480, 210, g);
}

// ── 01 생태계와 평형 ───────────────────
function l1Eco() {
  const I = img('eco-forest', 14, 26, 452, 228);
  let g = I.g;
  const [sx, sy] = I.at('sun'); g += sunDisc(sx + 6, Math.max(sy, 18), 11);
  const lab = (x, y, t, color, to) => to.map(([u, v]) => lead(x, y, u, v)).join('') + chip(x, y, t, { size: 12.5, color, stroke: color });
  g += lab(62, 18, '생산자(나무·풀)', PROD, [I.at('tree'), I.at('grass')]);
  g += lab(252, 18, '소비자(여우·토끼·메뚜기)', CONS, [I.at('fox'), I.at('rabbit'), I.at('grasshopper')]);
  // 세균 확대창
  const bx = 396, by = 214;
  g += line(bx - 26, by - 6, I.at('litter')[0] + 30, I.at('litter')[1] + 24, { stroke: DECO, width: 1.4, dash: '4 3' });
  g += circle(bx, by, 29, '#f6efe2', DECO, 2);
  for (const [dx, dy, a] of [[-12, -9, 20], [6, -13, -30], [-4, 5, 70], [13, 2, 10], [-14, 12, -15], [6, 15, 40]]) g += `<rect x="${bx + dx - 7}" y="${by + dy - 3}" width="14" height="6" rx="3" fill="#b88fd0" stroke="#5f3a76" stroke-width="1" transform="rotate(${a} ${bx + dx} ${by + dy})"/>`;
  g += chip(432, 90, '분해자', { size: 12.5, color: DECO, stroke: DECO });
  g += T(432, 112, '(버섯·세균)', { size: 12, fill: DECO });
  const [mx, my] = I.at('mushroom'); g += lead(410, 96, mx + 4, my - 4) + lead(432, 116, bx + 8, by - 28);
  const ab = (x, y, t, to) => (to ? lead(x, y, ...to) : '') + chip(x, y, t, { size: 12.5, color: '#fff', fill: ABIO, stroke: ABIO });
  g += ab(sx - 30, Math.max(sy, 18), '빛');
  g += ab(352, 44, '공기');
  g += ab(452, 172, '물', I.at('stream'));
  g += ab(34, 232, '토양', [I.at('soil')[0] - 50, I.at('soil')[1] - 4]);
  return svg(480, 250, g);
}

function l1Relation() {
  let g = rect(96, 4, 288, 54, '#eaf2fb', ABIO, 1.8, 10);
  g += sunDisc(126, 22, 9) + txt(240, 27, '비생물 요소', { size: 15, w: 800, fill: ABIO }) + `<path d="M354 11c6 8 9 12 9 16a9 9 0 0 1-18 0c0-4 3-8 9-16z" fill="#7cc1ee" stroke="#1f6fc0" stroke-width="1.2"/>`;
  g += txt(240, 49, '빛 · 온도 · 물 · 토양 · 공기', { size: 13, w: 700 });
  g += rect(56, 110, 368, 76, '#f4f9ee', PROD, 1.6, 12, '6 4') + txt(240, 126, '생물 요소', { size: 13, w: 800, fill: PROD });
  const G = img('org-grass', 74, 118, 66, 56), R = img('org-rabbit', 318, 118, 64, 58);
  g += rect(68, 118, 130, 60, '#fff', PROD, 1.4, 8) + G.g + txt(166, 154, '풀', { size: 14, w: 800 });
  g += rect(282, 118, 130, 60, '#fff', CONS, 1.4, 8) + R.g + txt(390, 154, '토끼', { size: 14, w: 800 });
  g += arrow(200, 156, 280, 156, { width: 3, color: '#8a5208' }) + arrow(280, 156, 200, 156, { width: 3, color: '#8a5208', halo: false });
  g += T(240, 147, '상호 작용', { size: 14, w: 800, fill: '#8a5208', bg: '#f4f9ee' }) + T(240, 176, '먹고 먹힘', { size: 12.5, bg: '#f4f9ee' });
  g += arrow(150, 60, 150, 108, { width: 3.4, color: ABIO });
  g += T(138, 81, '작용', { size: 15, w: 800, fill: ABIO, anchor: 'end' }) + T(138, 99, '(예) 단풍', { size: 12.5, anchor: 'end' });
  g += arrow(330, 108, 330, 60, { width: 3.4, color: PROD });
  g += T(342, 81, '반작용', { size: 15, w: 800, fill: PROD, anchor: 'start' }) + T(342, 99, '(예) 흙의 공기 길', { size: 12.5, anchor: 'start' });
  return svg(480, 190, g);
}

function l1Fox() {
  let g = rect(4, 4, 202, 182, '#eef5fc', '#9fb9d6', 1.2, 12) + rect(214, 4, 202, 182, '#fdf3e0', '#d9b47a', 1.2, 12);
  const k = 40;
  const a = SHOTS['fox-arctic'], d = SHOTS['fox-desert'];
  const A = img('fox-arctic', 105 - a.w * k / 2, 170 - a.h * k, a.w * k, a.h * k);
  const D = img('fox-desert', 315 - d.w * k / 2, 170 - d.h * k, d.w * k, d.h * k);
  g += A.g + D.g;
  g += chip(105, 24, '추운 곳', { size: 15, color: '#1d5688', stroke: '#1d5688' }) + chip(315, 24, '더운 곳', { size: 15, color: '#9a5b0c', stroke: '#9a5b0c' });
  return svg(420, 190, g);
}

function l1Web() {
  const node = (name, x, y, w, h, label, lx, ly, anchor = 'middle') => img(name, x - w / 2, y - h / 2, w, h).g + T(lx, ly, label, { size: 14, w: 800, anchor });
  const a = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { width: 2.6, color: '#5d4a2c' });
  let g = '';
  g += node('org-grass', 210, 188, 70, 52, '풀', 256, 204);
  g += node('org-hopper', 90, 142, 62, 42, '메뚜기', 46, 170);
  g += node('org-rabbit', 310, 140, 56, 46, '토끼', 352, 168);
  g += node('org-frog', 60, 62, 62, 42, '개구리', 40, 96);
  g += node('org-snake', 172, 66, 92, 28, '뱀', 140, 96);
  g += node('org-fox', 372, 86, 70, 48, '여우', 372, 126);
  g += node('org-hawk', 270, 30, 58, 46, '매', 318, 30);
  g += a(182, 188, 116, 156) + a(238, 184, 284, 158);
  g += a(104, 122, 78, 90);
  g += a(94, 64, 126, 64);
  g += a(286, 128, 208, 80) + a(330, 122, 356, 108);
  g += a(212, 54, 244, 38) + a(300, 118, 276, 58);
  return svg(420, 220, g);
}

function l1Pyramid() {
  const L = [['생산자', '1000', 190, '#cfe8b8'], ['1차 소비자', '100', 148, '#ffe2a8'], ['2차 소비자', '10', 106, '#fcc79a'], ['3차 소비자', '1', 64, '#f2a99a']];
  let g = '';
  L.forEach(([n, v, w, f], i) => {
    const y = 152 - i * 42, x0 = 166 - w / 2;
    g += rect(x0, y, w, 36, f, '#7a5a2a', 1.3, 3) + txt(166, y + 16, n, { size: 12, w: 800 }) + txt(166, y + 31, v, { size: 13, w: 800, fill: '#7a3a10' });
    const xr = x0 + w;
    g += curve(xr + 2, y + 18, xr + 22, y + 2, xr + 40, y + 14, { color: IR, width: 2.2 }) + T(xr + 54, y + 20, '열', { size: 13, fill: IR });
  });
  g += T(10, 14, '에너지양(상댓값)', { size: 11.5, anchor: 'start', fill: SOFT });
  return svg(340, 200, g);
}

function l1Balance() {
  const col = ['#f2a477', '#ffd27a', '#a9d67f'];
  const sets = [['① 평형', [34, 62, 96]], ['② 1차 증가', [34, 88, 96]], ['③ 생산자↓ 2차↑', [52, 88, 70]], ['④ 다시 평형', [34, 62, 96]]];
  let g = '';
  sets.forEach(([name, ws], i) => {
    const cx = 62 + i * 119 + 4;
    ws.forEach((w, j) => {
      const y = 48 + j * 36;
      g += rect(cx - w / 2, y, w, 32, col[j], '#6b4a20', 1.3, 3);
      if (i && sets[0][1][j] !== w) g += rect(cx - sets[0][1][j] / 2, y, sets[0][1][j], 32, 'none', '#333', 1.2, 2, '4 3');
    });
    g += txt(cx, 172, name, { size: 12.5, w: 800 });
    if (i < 3) g += arrow(cx + 52, 98, cx + 66, 98, { width: 3, color: SOFT });
  });
  g += rect(14, 12, 12, 12, col[0], '#6b4a20') + txt(30, 22, '2차 소비자', { size: 12, anchor: 'start' });
  g += rect(108, 12, 12, 12, col[1], '#6b4a20') + txt(124, 22, '1차 소비자', { size: 12, anchor: 'start' });
  g += rect(202, 12, 12, 12, col[2], '#6b4a20') + txt(218, 22, '생산자', { size: 12, anchor: 'start' });
  g += line(286, 18, 310, 18, { width: 1.4, dash: '4 3' }) + txt(316, 22, '처음 평형의 크기', { size: 12, anchor: 'start' });
  return svg(480, 180, g);
}

// ── 02 지구 환경의 변화 ─────────────────
const ground = (x, y, w, h) => `<path d="M${x} ${y + 10}Q${x + w / 2} ${y - 8} ${x + w} ${y + 10}V${y + h}H${x}Z" fill="#c9a36b" stroke="#7a5a2a" stroke-width="1.4"/>`;
function l2Green() {
  let g = '';
  const sunIn = (x) => sunDisc(x, 30, 12) + arrow(x + 10, 46, x + 36, 150, { color: SUN, width: 5 });
  // 대기 없음
  g += rect(4, 4, 222, 192, '#f6f7fb', '#b9c0cf', 1.2, 10) + ground(6, 158, 218, 36) + sunIn(26);
  g += arrow(120, 152, 120, 14, { color: IR, width: 5 }) + T(132, 44, '적외선', { size: 13, fill: IR, anchor: 'start' }) + T(132, 62, '그대로 우주로', { size: 12.5, anchor: 'start' });
  g += T(115, 186, '대기가 없는 지구  −18 ℃', { size: 13.5, w: 800 });
  // 대기 있음
  g += rect(234, 4, 222, 192, '#f6f7fb', '#b9c0cf', 1.2, 10) + rect(236, 58, 218, 58, '#cfe6f8', 'none') + T(440, 72, '대기', { size: 13, fill: '#1d5688', anchor: 'end' }) + ground(236, 158, 218, 36) + sunIn(256);
  g += arrow(316, 152, 316, 92, { color: IR, width: 5 }) + T(304, 138, '적외선', { size: 12.5, fill: IR, anchor: 'end' });
  g += arrow(330, 90, 350, 12, { color: IR, width: 2.4 }) + T(358, 30, '일부만 우주로', { size: 12.5, anchor: 'start' });
  g += arrow(380, 96, 380, 152, { color: IR, width: 4 }) + T(390, 136, '다시 지표로', { size: 12.5, fill: IR, anchor: 'start' });
  g += circle(326, 90, 14, '#fff', IR, 1.4) + txt(326, 95, '흡수', { size: 11.5, w: 800, fill: IR });
  g += T(345, 186, '대기가 있는 지구  15 ℃', { size: 13.5, w: 800 });
  return svg(460, 200, g);
}

function l2Budget() {
  let g = rect(2, 34, 476, 132, '#e1eefa', 'none') + rect(2, 196, 476, 52, '#e2c99a', 'none') + line(2, 34, 478, 34, { stroke: '#8fb1d4', width: 1.2, dash: '5 4' }) + line(2, 196, 478, 196, { stroke: '#7a5a2a', width: 1.6 });
  g += txt(470, 26, '우주', { size: 12.5, w: 800, fill: SOFT, anchor: 'end' }) + txt(470, 160, '대기', { size: 13, w: 800, fill: '#1d5688', anchor: 'end' }) + txt(470, 240, '지표', { size: 13, w: 800, fill: '#6b4a1a', anchor: 'end' });
  const k = 0.22, sunf = { fill: '#ffd873', stroke: '#b97800' }, irf = { fill: '#f4a59c', stroke: '#b0352a' }, ev = { fill: '#a9d3f5', stroke: '#1f6fc0' };
  // 태양 100, 반사 30, 대기 흡수 20, 지표 흡수 50
  g += band(74, 4, 74, 58, 100 * k, sunf) + T(60, 24, '태양 100', { size: 13, anchor: 'end' });
  g += band(74, 56, 74, 215, 50 * k, sunf) + T(74, 236, '지표 흡수 50', { size: 12.5 });
  g += band(80, 56, 146, 108, 20 * k, sunf) + T(134, 128, '대기 흡수 20', { size: 12.5 });
  g += band(80, 54, 140, 6, 30 * k, sunf) + T(142, 30, '반사 30', { size: 12.5, anchor: 'start' });
  // 지표 복사 114 = 우주 12 + 대기 102
  g += band(222, 196, 222, 6, Math.max(12 * k, 3), irf) + T(230, 18, '12', { size: 14, anchor: 'start', fill: IR });
  g += band(256, 196, 256, 110, 102 * k, irf) + T(256, 100, '102', { size: 14, fill: IR });
  g += rect(191, 208, 96, 36, '#fff', IR, 1.2, 6) + txt(239, 224, '지표 복사', { size: 12.5, w: 800 }) + txt(239, 239, '114', { size: 13, w: 800, fill: IR });
  g += band(302, 196, 302, 112, 30 * k, ev) + T(302, 90, '증발·대류', { size: 12.5 }) + T(302, 106, '30', { size: 14, fill: VAPOR });
  g += band(368, 100, 368, 196, 94 * k, irf) + T(368, 80, '대기→지표', { size: 12.5 }) + T(368, 96, '94', { size: 14, fill: IR });
  g += band(428, 100, 428, 6, 58 * k, irf) + T(428, 118, '대기→우주', { size: 12.5 }) + T(428, 134, '58', { size: 14, fill: IR });
  return svg(480, 250, g);
}

function l2Circ() {
  const I = img('globe-circ', 74, 10, 272, 280);
  const [cx, cy] = I.at('center'), R = I.at('lat0')[0] - cx;
  let g = I.g;
  const lat = d => cy - R * Math.sin(d * Math.PI / 180);
  g += `<clipPath id="h2u02c1"><circle cx="${cx}" cy="${cy}" r="${r1(R)}"/></clipPath><g clip-path="url(#h2u02c1)">${[30, -30].map(d => rect(cx - R, lat(d + 6), 2 * R, lat(d - 6) - lat(d + 6), 'rgba(236,176,60,.62)')).join('')}</g>`;
  for (const d of [60, 30, 0, -30, -60]) {
    const half = R * Math.cos(d * Math.PI / 180);
    g += line(cx - half - 4, lat(d), cx + half, lat(d), { stroke: '#fff', width: 1.4, dash: '5 4' });
    g += T(cx - half - 8, lat(d) + 5, `${Math.abs(d)}°`, { size: 14, anchor: 'end' });
  }
  const w = (name, dx, dy) => { const [x, y] = I.at(name); return arrow(x - dx + 4, y - dy, x + dx + 4, y + dy, { color: '#c0281e', width: 4.5 }); };
  // 북반구: 무역풍은 남서쪽, 편서풍은 북동쪽, 극동풍은 남서쪽. 남반구는 거울상.
  g += w('wind15N', -20, 12) + w('wind45N', 20, -10) + w('wind75N', -16, 6);
  g += w('wind15S', -20, -12) + w('wind45S', 20, 10) + w('wind75S', -16, -6);
  const nm = (d, t) => T(cx + 46, lat(d) + 5, t, { size: 13.5, w: 800 });
  g += nm(45, '편서풍') + nm(14, '무역풍') + nm(-14, '무역풍') + nm(-45, '편서풍') + T(cx - 58, lat(72) + 2, '극동풍', { size: 12.5, w: 800 });
  g += T(cx - 4, cy - 2, '비가 많다', { size: 12.5, fill: VAPOR }) + T(cx - R - 40, lat(30) - 8, '사막', { size: 13, fill: '#9a5b0c' }) + T(cx - R - 36, lat(-30) - 8, '사막', { size: 13, fill: '#9a5b0c' });
  g += cloud(cx - 66, cy - 2, 0.55) + cloud(cx + 22, lat(60) - 2, 0.5) + cloud(cx + 22, lat(-60) + 2, 0.5);
  // 순환 고리의 도는 방향: 안쪽(지표)은 지표 바람 쪽, 바깥(상공)은 그 반대쪽. Lo→Hi 가 고위도 방향.
  const head = (name, to, color) => {
    const [x, y] = I.at(name), a = I.at(name.replace(/(In|Out)$/, 'Lo')), b = I.at(name.replace(/(In|Out)$/, 'Hi'));
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L * to, uy = (b[1] - a[1]) / L * to;
    const q = (f, s) => `${r1(x + ux * f - uy * s)} ${r1(y + uy * f + ux * s)}`;
    return `<path d="M${q(7, 0)}L${q(-5, 6.5)}L${q(-5, -6.5)}Z" fill="${color}" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>`;
  };
  for (const h of ['N', 'S']) for (const [cell, surface, color] of [['hadley', -1, '#8a3f08'], ['ferrel', 1, '#2d5f1c'], ['polar', -1, '#0f447a']]) g += head(`${cell}${h}In`, surface, color) + head(`${cell}${h}Out`, -surface, color);
  return svg(360, 300, g);
}

function l2Current() {
  const M = gmap('mapPacific', { w: 440, h: 230, lonW: 112, lonE: 252, latMid: 30 });
  const f = (pts, color) => flow(M.pts(pts), { color, width: 4.5, h: 13 });
  let g = M.g;
  g += f([[238, 13], [205, 12], [170, 12], [136, 13]], NAVY);
  g += f([[127, 17], [123, 24], [130, 30], [141, 35], [152, 38]], WARM);
  g += f([[154, 40], [178, 43], [204, 44], [228, 45]], NAVY);
  g += f([[234, 42], [236, 33], [240, 24], [240, 17]], COLD);
  g += f([[127.6, 31.5], [129.4, 34.6], [130.4, 37.8]], WARM);
  const lab = (lon, lat, t, o = {}) => { const [x, y] = M.p(lon, lat); return T(x, y, t, { size: 13, ...o }); };
  g += lab(188, 5.5, '북적도 해류') + lab(152, 29, '쿠로시오 해류', { fill: WARM }) + lab(188, 50.5, '북태평양 해류') + lab(226, 26, '캘리포니아 해류', { fill: COLD, anchor: 'end' });
  const [kx, ky] = M.p(130.4, 37.4); g += lead(kx + 36, ky - 26, kx + 1, ky - 1) + T(kx + 62, ky - 30, '동한 난류', { size: 12.5, fill: WARM });
  return svg(440, 230, g);
}

function ensoPanel(name, x, title, windLen) {
  const I = img(name, x + 2, 30, 232, 136);
  let g = rect(x, 2, 236, 196, '#fbfaf6', '#c9bda2', 1.2, 10) + txt(x + 118, 20, title, { size: 14, w: 800 }) + I.g;
  const [ex] = I.at('airE'), [wx, wy] = I.at('airW');
  const y = I.at('cloud')[1] - 6 + 26;
  g += arrow(ex + 8, y, ex + 8 - windLen, y, { color: '#c9781a', width: 5 }) + T(ex + 8 - windLen / 2, y - 9, '무역풍', { size: 12.5, fill: '#8a5208' });
  const [wwx, wwy] = I.at('warmW'); g += T(Math.max(wwx + 26, x + 66), wwy + 4, '따뜻한 물', { size: 12.5 });
  const [ux, uy] = I.at('upwell'); g += arrow(ux, uy + 10, ux, uy - (name === 'enso-normal' ? 16 : 6), { color: '#fff', width: name === 'enso-normal' ? 5 : 3, halo: false }) + T(ux - 4, uy + 26, name === 'enso-normal' ? '용승' : '용승 약해짐', { size: 12.5 });
  g += T(x + 40, 190, '서: 인도네시아', { size: 12.5 }) + T(x + 204, 190, '동: 페루', { size: 12.5 });
  return g;
}
function l2Enso() {
  return svg(480, 200, ensoPanel('enso-normal', 2, '평상시', 122) + ensoPanel('enso-elnino', 242, '엘니뇨 때', 56));
}

function l2Desert() {
  const I = img('dry-dust', 128, 46, 148, 86);
  const box = (x, y, w, t) => rect(x - w / 2, y - 16, w, 32, '#fdf0dc', '#a8651c', 1.6, 8) + txt(x, y + 5, t, { size: 13.5, w: 800 });
  let g = I.g;
  g += box(200, 26, 130, '식생이 줄어든다') + box(322, 158, 140, '흙이 마르고 쓸린다') + box(78, 158, 146, '식물이 자라기 어렵다');
  const a = (p) => curve(...p, { color: '#a8651c', width: 3.2 });
  g += a([270, 28, 350, 46, 340, 138]) + a([250, 162, 202, 182, 155, 162]) + a([58, 138, 46, 44, 130, 26]);
  return svg(400, 180, g);
}

// ── 03 태양 에너지와 발전 ─────────────
const proton = (x, y, r = 11, t = true) => circle(x, y, r, '#e5574e', '#8e231c', 1.3) + (t ? txt(x, y + 4.5, '+', { size: 13, w: 800, fill: '#fff' }) : '');
const neutron = (x, y, r = 11) => circle(x, y, r, '#b9b3a6', '#5c574c', 1.3);
function l3Sun() {
  const I = img('sun-cut', 2, 16, 190, 190);
  const [kx, ky] = I.at('core');
  let g = I.g + circle(kx, ky, 9, 'none', INK, 1.6);
  g += line(kx + 6, ky - 7, 214, 34, { width: 1.2, dash: '4 3' }) + line(kx + 6, ky + 7, 214, 190, { width: 1.2, dash: '4 3' });
  g += rect(206, 20, 230, 180, '#fff8e6', '#d9a441', 1.4, 14) + txt(321, 40, '중심부의 수소 핵융합', { size: 14, w: 800 });
  [[232, 78], [258, 96], [230, 116], [262, 132]].forEach(([x, y]) => { g += proton(x, y, 11); });
  g += txt(246, 168, '수소 원자핵', { size: 12.5, w: 700 }) + txt(246, 184, '4개', { size: 12.5, w: 700 });
  g += arrow(282, 106, 326, 106, { color: '#a05f00', width: 4 });
  g += proton(350, 96) + neutron(368, 104) + neutron(348, 116) + proton(366, 122);
  g += txt(358, 168, '헬륨 원자핵', { size: 12.5, w: 700 }) + txt(358, 184, '1개', { size: 12.5, w: 700 });
  for (let i = 0; i < 9; i++) { const a = -1.25 + i * 0.3; g += line(392 + 6 * Math.cos(a), 104 + 6 * Math.sin(a), 392 + 24 * Math.cos(a), 104 + 24 * Math.sin(a), { stroke: SUN, width: 2.4 }); }
  g += T(402, 68, '질량 감소', { size: 13, fill: '#8a4a00' }) + T(406, 150, '→ 에너지', { size: 13, fill: '#8a4a00' });
  return svg(440, 220, g);
}

function l3Flow() {
  let g = sunDisc(36, 92, 20) + txt(36, 134, '태양', { size: 14, w: 800 });
  const row = (y, a, b) => arrow(64, 92, 92, y, { color: SUN, width: 3 }) + rect(94, y - 17, 110, 34, '#fff3d2', '#b97800', 1.3, 8) + txt(149, y + 5, a, { size: 13, w: 800 }) + arrow(206, y, 232, y, { color: '#6b6150', width: 2.6 }) + rect(234, y - 17, 154, 34, '#fff', '#6b6150', 1.3, 8) + txt(311, y + 5, b, { size: 12.5, w: 700 });
  g += row(22, '광합성', '화석 연료(화학 에너지)') + row(66, '물의 증발과 비', '댐 물의 위치 에너지') + row(110, '지표의 가열', '바람의 운동 에너지') + row(154, '태양 전지', '전기 에너지');
  g += img('coal-3', 392, 2, 84, 42).g + img('dam-hydro', 392, 46, 84, 42).g + img('region-wind', 392, 88, 84, 46).g + img('solar-house', 392, 136, 84, 42).g;
  g += rect(8, 188, 464, 36, '#eef1f6', '#7b8aa3', 1.3, 8) + txt(18, 211, '다른 근원 :', { size: 13, w: 800, anchor: 'start' }) + txt(100, 211, '지열(지구 속의 열), 조력(달과 태양이 당기는 힘)', { size: 13, w: 700, anchor: 'start' });
  return svg(480, 230, g);
}

function l3Induce() {
  let g = '';
  [['coil-near', '자석을 가까이', 'right', '바늘이 오른쪽'], ['coil-still', '자석을 가만히', 'tip', '바늘이 0'], ['coil-away', '자석을 멀리', 'left', '바늘이 왼쪽']].forEach(([n, a, pos, b], i) => {
    const y = 4 + i * 94;
    const I = img(n, 108, y, 292, 88);
    g += rect(2, y, 476, 90, i % 2 ? '#fff' : '#f8f5ee', '#d8cfba', 1, 8) + I.g + needle(I, pos, 1.8);
    g += txt(12, y + 50, a, { size: 13.5, w: 800, anchor: 'start' });
    g += txt(470, y + 50, b, { size: 13.5, w: 800, anchor: 'end', fill: '#a3241b' });
    const [mx, my] = I.at('magTop');
    if (n === 'coil-near') g += arrow(mx - 14, my - 3, mx + 28, my - 3, { color: '#1d5688', width: 3.6 });
    if (n === 'coil-away') g += arrow(mx + 30, my - 3, mx - 12, my - 3, { color: '#1d5688', width: 3.6 });
  });
  return svg(480, 286, g);
}

function l3Gen() {
  const I = img('gen-coil', 34, 2, 356, 194);
  let g = I.g;
  const [ax, ay] = I.at('handle');
  g += curve(ax - 18, ay - 22, ax + 30, ay - 14, ax + 10, ay + 22, { color: '#1d5688', width: 3.4 }) + T(ax + 40, ay + 24, '코일 회전', { size: 13.5, fill: '#1d5688', anchor: 'start' });
  const lab = (x, y, t, to) => lead(x, y, ...to) + T(x, y - 7, t, { size: 13.5 });
  g += lab(36, 46, '자석 N극', I.at('N'));
  g += lab(300, 26, '자석 S극', I.at('S'));
  g += lab(130, 20, '코일', I.at('sideB'));
  g += lab(360, 128, '전구', I.at('bulb'));
  return svg(400, 200, g);
}

function l3Plant() {
  let g = rect(2, 2, 476, 178, '#fbfaf6', '#c9bda2', 1.2, 10) + rect(2, 186, 476, 142, '#fbfaf6', '#c9bda2', 1.2, 10);
  const A = img('plant-thermal', 130, 6, 344, 170), B = img('plant-nuclear', 130, 192, 344, 130);
  g += A.g + B.g;
  const lab = (x, y, t, to) => lead(x, y + 4, ...to) + T(x, y, t, { size: 13 });
  g += lab(206, 26, '보일러', A.at('boilerTop')) + lab(272, 40, '터빈', A.at('turbine')) + lab(344, 28, '발전기', A.at('generator'));
  g += lab(184, 202, '원자로', B.at('reactor')) + lab(248, 202, '증기 발생기', B.at('steamGen')) + lab(304, 214, '터빈', B.at('turbine')) + lab(380, 204, '발전기', B.at('generator'));
  const side = (y, title, a) => txt(14, y, title, { size: 15, w: 800, anchor: 'start' }) + a.map((t, i) => txt(20, y + 24 + i * 22, t, { size: 13, w: 700, anchor: 'start' })).join('');
  g += side(36, '화력 발전', ['화학 에너지', '→ 열에너지', '→ 운동 에너지', '→ 전기 에너지']);
  g += side(212, '핵발전', ['핵에너지', '→ 열에너지', '→ 운동 에너지', '→ 전기 에너지']);
  return svg(480, 330, g);
}

// ── 04 에너지 효율 ─────────────────
function l4Forms() {
  const card = (x, y, name, title, flow) => rect(x, y, 236, 110, '#fbfaf6', '#c9bda2', 1.2, 10) + img(name, x + 6, y + 8, 96, 94).g + txt(x + 168, y + 38, title, { size: 15, w: 800 }) + txt(x + 168, y + 66, flow[0], { size: 13.5, w: 700 }) + arrow(x + 168, y + 72, x + 168, y + 84, { width: 2.6, color: SOFT }) + txt(x + 168, y + 100, flow[1], { size: 13.5, w: 800, fill: '#a3241b' });
  return svg(480, 230, card(2, 2, 'fan', '선풍기', ['전기 에너지', '운동 에너지']) + card(242, 2, 'iron', '다리미', ['전기 에너지', '열에너지']) + card(2, 118, 'charger', '휴대 전화 충전', ['전기 에너지', '화학 에너지']) + card(242, 118, 'gas-boiler', '가스보일러', ['화학 에너지', '열에너지']));
}

function l4Flow() {
  const one = (x, name, light, heat) => {
    const W = 56, lw = W * light / 100, hw = W * heat / 100, y0 = 70;
    let g = txt(x + 108, 18, name, { size: 14, w: 800 });
    g += txt(x + 6, y0 - 8, '전기 100', { size: 13, w: 800, anchor: 'start' });
    g += rect(x + 6, y0, 66, W, '#ffe08a', '#a06a00', 1.1);
    g += `<path d="M${x + 72} ${y0}C${x + 110} ${y0} ${x + 110} ${y0 - 24} ${x + 140} ${y0 - 24}L${x + 140} ${r1(y0 - 24 + lw)}C${x + 110} ${r1(y0 - 24 + lw)} ${x + 110} ${r1(y0 + lw)} ${x + 72} ${r1(y0 + lw)}Z" fill="#ffd043" stroke="#a06a00" stroke-width="1.1"/>`;
    g += `<path d="M${x + 72} ${r1(y0 + lw)}C${x + 110} ${r1(y0 + lw)} ${x + 110} ${r1(y0 + lw + 30)} ${x + 140} ${r1(y0 + lw + 30)}L${x + 140} ${r1(y0 + lw + 30 + hw)}C${x + 110} ${r1(y0 + lw + 30 + hw)} ${x + 110} ${y0 + W} ${x + 72} ${y0 + W}Z" fill="#f08b7a" stroke="#a5372a" stroke-width="1.1"/>`;
    g += txt(x + 146, y0 - 18, `빛 ${light}`, { size: 13.5, w: 800, anchor: 'start', fill: '#8a5a00' });
    g += txt(x + 146, y0 + lw + 30 + hw / 2 + 5, `열 ${heat}`, { size: 13.5, w: 800, anchor: 'start', fill: '#a5372a' });
    return g;
  };
  return svg(440, 180, one(6, '전구 A', 5, 95) + line(220, 24, 220, 170, { stroke: '#c9bda2', dash: '5 4' }) + one(228, '전구 B', 35, 65));
}

function l4Tech() {
  const card = (x, name, title, a, b) => rect(x, 2, 116, 186, '#fbfaf6', '#c9bda2', 1.2, 10) + img(name, x + 6, 8, 104, 96).g + txt(x + 58, 124, title, { size: 13.5, w: 800 }) + txt(x + 58, 150, a, { size: 12.5, w: 700 }) + txt(x + 58, 170, b, { size: 12.5, w: 700 });
  return svg(480, 190, card(2, 'led', 'LED 전구', '열로 새는', '에너지가 적다') + card(122, 'hybrid', '하이브리드차', '멈출 때 전기를', '다시 모은다') + card(242, 'cogen', '열병합 발전', '버릴 열로', '난방을 한다') + card(362, 'window', '이중 유리창', '빠져나가는', '열을 줄인다'));
}

function l4Renew() {
  const card = (x, y, w, name, title) => rect(x, y, w, 96, '#fbfaf6', '#c9bda2', 1.2, 10) + img(name, x + 4, y + 3, w - 8, 70).g + txt(x + w / 2, y + 89, title, { size: 13.5, w: 800 });
  return svg(480, 200, card(2, 2, 156, 'solar-house', '태양광') + card(162, 2, 156, 'region-wind', '풍력') + card(322, 2, 156, 'tidal', '조력') + card(72, 102, 166, 'geothermal', '지열') + card(242, 102, 166, 'fuel-cell', '연료 전지'));
}

function l4Map() {
  const card = (x, name, mark, a, b) => rect(x, 2, 156, 186, '#fbfaf6', '#c9bda2', 1.2, 10) + img(name, x + 4, 24, 148, 104).g + tag(x + 18, 18, mark, { size: 14 }) + txt(x + 78, 154, a, { size: 13, w: 800 }) + txt(x + 78, 176, b, { size: 13, w: 800 });
  return svg(480, 190, card(2, 'region-plain', '㉮', '넓은 평야', '맑은 날이 많다') + card(162, 'region-wind', '㉯', '해안의 언덕', '센 바람이 자주 분다') + card(322, 'region-tide', '㉰', '넓은 갯벌', '밀물·썰물 차가 크다'));
}

export const FIGC = { map, l1Eco, l1Relation, l1Fox, l1Web, l1Pyramid, l1Balance, l2Green, l2Budget, l2Circ, l2Current, l2Enso, l2Desert, l3Sun, l3Flow, l3Induce, l3Gen, l3Plant, l4Forms, l4Flow, l4Tech, l4Renew, l4Map };
