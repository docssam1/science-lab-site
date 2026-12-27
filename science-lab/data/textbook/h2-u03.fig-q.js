// 통합과학2 3단원 탐구·유형·내신·실력·평가·고등·읽기 그림.
import { C, svg } from '../../textbook/figures.js';
import { put, img, G, OR, GRID, r1, L, LS, LE, H, line, rect, card, dot, tri, A, Q, lead, mark, path, pchip, curve, graph } from './h2-u03.fig-c.js';

const PC = '#2f6b4a';
const GA = '#c0392b', NA = '#2366a8'; // 두 곡선의 색(글자로도 구별한다)
// 3D 그림의 일부만 잘라 쓴다(자리는 0~1).
const crop = (name, iw, ih, [x0, y0, x1, y1], x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${r1(x0 * iw)} ${r1(y0 * ih)} ${r1((x1 - x0) * iw)} ${r1((y1 - y0) * ih)}" preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href="https://docssam1.github.io/science-lab-assets/textbook/h2-u03/${name}.webp" width="${iw}" height="${ih}"/></svg>`;

// ── 탐구 1: 탐지 조각과 서열의 짝
function i1Dna() {
  const col = { A: '#4f8fd0', T: '#e0903c', G: '#5aa56f', C: '#b4679a' };
  const base = (x, y, b) => rect(x - 17, y - 17, 34, 34, col[b], 'rx="6"') + L(x, y + 6.5, b, { size: 19, fill: '#fff' });
  let o = LS(4, 16, '시료의 서열', { size: 15 }) + LS(4, 148, '탐지 조각', { size: 15 });
  const s = 'ATGCCA', p = 'TACGGT';
  o += line(24, 46, 296, 46, { c: C.soft, w: 3 }) + line(24, 108, 296, 108, { c: C.soft, w: 3 });
  [...s].forEach((b, i) => {
    const x = 50 + i * 44;
    o += line(x, 63, x, 91, { c: C.ink, w: 2, dash: '4 3' }) + base(x, 46, b) + base(x, 108, p[i]);
  });
  o += LE(316, 148, 'A와 T, G와 C가 짝', { size: 14, fill: C.soft });
  return svg(320, 154, o);
}
// ── 유형 1: 키트 세 개
function t1Kit() {
  let o = '';
  [['kit-c', '(가)'], ['kit-ct', '(나)'], ['kit-t', '(다)']].forEach(([n, t], i) => {
    const k = img(n, 28 + i * 118, 2, 88, 124); o += k.g;
    const [cx, cy] = k.at('cLeft'), [tx, ty] = k.at('tLeft');
    o += H(L(cx - 4, cy + 4, 'C', { size: 13 }) + L(tx - 4, ty + 4, 'T', { size: 13 }));
    o += L(72 + i * 118, 146, t, { size: 13.5 });
  });
  return svg(360, 152, o);
}
// ── 유형 2: 두 지역의 확산
function t2Spread() {
  const g = graph({ w: 360, h: 190, l: 36, r: 16, t: 30, b: 36, xm: 40, ym: 440, xs: 10, ys: 100, xname: '날짜(일)', yname: '하루 새 환자 수(명)', fs: 13 });
  const a = t => 400 * Math.exp(-(((t - 20) / 8) ** 2)), b = t => 150 * Math.exp(-(((t - 16) / 7) ** 2));
  let o = g.g + curve(a, 0, 40, g.X, g.Y, { c: GA, w: 2.6 }) + curve(b, 0, 40, g.X, g.Y, { c: NA, w: 2.6, dash: '7 3' });
  o += line(g.X(10), g.Y(0), g.X(10), g.Y(230), { c: C.ink, w: 1.2, dash: '3 3' }) + H(L(g.X(9), g.Y(248), '(나) 조치 시작', { size: 13.5 }));
  o += H(LS(g.X(23), g.Y(385), '(가)', { size: 13.5, fill: GA })) + H(LS(g.X(23.5), g.Y(75), '(나)', { size: 13.5, fill: NA }));
  return svg(360, 190, o);
}
// ── 내신: 병원체 다섯
function qGerms() {
  const a = img('germ-rod-cut', 4, 10, 196, 58), b = img('virus-cut', 222, 2, 76, 76), c = img('germ-cocci', 310, 8, 106, 66);
  const d = img('virus-phage', 62, 94, 62, 88), e = img('germ-spiral', 172, 108, 226, 60);
  let o = a.g + b.g + c.g + d.g + e.g;
  o += L(104, 94, '(가)', { size: 14 }) + L(260, 94, '(나)', { size: 14 }) + L(363, 94, '(다)', { size: 14 }) + L(93, 198, '(라)', { size: 14 }) + L(285, 198, '(마)', { size: 14 });
  return svg(420, 204, o);
}
// ── 내신: 핵산 검사의 과정
function qPcr() {
  const sw = img('swab', 2, 22, 88, 66), tb = img('tube-strip', 108, 30, 90, 52);
  let o = sw.g + tb.g + card(218, 10, 116, 88, '#fbf9f4');
  const strand = (x, y) => line(x, y - 2.6, x + 17, y - 2.6, { c: PC, w: 1.8 }) + line(x, y + 2.6, x + 17, y + 2.6, { c: OR, w: 1.8 }) + [3, 8.5, 14].map(d => line(x + d, y - 2.6, x + d, y + 2.6, { c: C.soft, w: 1 })).join('');
  [[1, 224], [2, 252], [4, 280], [8, 308]].forEach(([n, x]) => { for (let i = 0; i < n; i++) o += strand(x, 54 + (i - (n - 1) / 2) * 10); });
  [243, 271, 299].forEach(x => { o += tri(x + 7, 54, 1, 0, 6, 3.6, C.soft); });
  o += card(352, 22, 66, 66);
  const f = pchip([[0, 0.04], [0.35, 0.07], [0.55, 0.4], [0.72, 0.86], [1, 0.95]]);
  o += line(360, 80, 412, 80) + line(360, 80, 360, 30) + curve(f, 0, 1, v => 360 + v * 50, v => 80 - v * 46, { c: PC, w: 2.2 });
  o += A(90, 56, 106, 56) + A(200, 56, 216, 56) + A(336, 56, 350, 56);
  o += L(46, 118, '시료 뜨기', { size: 14 }) + L(153, 118, '핵산 뽑기', { size: 14 }) + L(276, 118, '㉠', { size: 17 }) + L(385, 118, '결과 확인', { size: 14 });
  return svg(420, 124, o);
}
// ── 내신: 확산 곡선의 구간
function qCurve3() {
  const g = graph({ w: 360, h: 190, l: 22, r: 16, t: 34, b: 24, xm: 10, ym: 1, xname: '날짜', yname: '하루 새 환자 수', fs: 12.5 });
  const f = pchip([[0, 0.09], [1, 0.1], [2, 0.14], [3, 0.44], [4, 0.74], [5, 0.84], [6, 0.76], [7, 0.45], [8, 0.18], [9, 0.11], [10, 0.09]]);
  let o = g.g;
  [2, 4, 6, 8].forEach(x => { o += line(g.X(x), g.Y(0), g.X(x), g.Y(1), { c: C.soft, w: 1, dash: '4 4' }); });
  ['㉠', '㉡', '㉢', '㉣', '㉤'].forEach((t, i) => { o += L(g.X(2 * i + 1), g.Y(0.94), t, { size: 15 }); });
  o += curve(f, 0, 10, g.X, g.Y, { c: GA, w: 2.8 });
  return svg(360, 190, o);
}
// ── 실력: 병원체의 양과 두 검사의 최소 양
const viralAxes = (w, h, ym, r = 14) => graph({ w, h, l: 24, r, t: 26, b: 34, xm: 14, ym, xs: 2, xname: '감염 뒤 날수(일)', yname: '병원체의 양', fs: 13, grid: false });
function qViral() {
  const g = viralAxes(380, 200, 9);
  const f = pchip([[0, 0], [1, 0.3], [2, 1.2], [3, 4], [4, 6.2], [5, 7], [6, 6.4], [7, 5.3], [8, 4], [10, 2.5], [13, 1.2], [14, 1]]);
  let o = g.g;
  for (let v = 1; v <= 14; v++) o += line(g.X(v), g.Y(0), g.X(v), g.Y(8.4), { c: GRID, w: v % 2 ? 0.6 : 0.9 });
  o += line(g.X(0), g.Y(4), g.X(14), g.Y(4), { c: C.ink, w: 1.3, dash: '6 4' }) + line(g.X(0), g.Y(1.2), g.X(14), g.Y(1.2), { c: C.ink, w: 1.3, dash: '6 4' });
  o += curve(f, 0, 14, g.X, g.Y, { c: GA, w: 2.8 });
  o += H(LE(g.X(14), g.Y(4) - 6, '항원 검사의 최소 양', { size: 13 })) + H(LE(g.X(12.6), g.Y(1.2) + 15, '핵산 검사의 최소 양', { size: 13 }));
  return svg(380, 200, o);
}
// ── 실력: 하수 속 핵산 양과 새 환자 수
function qWaste() {
  const g = graph({ w: 380, h: 190, l: 22, r: 14, t: 46, b: 36, xm: 10.6, ym: 10, x0: 0.4, xname: '주', fs: 12.5 });
  const nu = [1, 2, 3.8, 6.8, 9, 7.8, 5.8, 4, 2.8, 2], ca = [0.6, 0.9, 1.4, 2.4, 4.2, 6.2, 7.6, 6.2, 4.4, 2.8];
  let o = g.g + LS(4, 13, '상댓값', { size: 12.5 });
  ca.forEach((v, i) => { o += rect(g.X(i + 1) - 10, g.Y(v), 20, g.Y(0) - g.Y(v), '#b9cde6', 'stroke="#2366a8" stroke-width="1"'); });
  o += path(nu.map((v, i) => [g.X(i + 1), g.Y(v)]), { c: GA, w: 2.6 }) + nu.map((v, i) => dot(g.X(i + 1), g.Y(v), 3.4, GA)).join('');
  for (let i = 1; i <= 10; i++) o += L(g.X(i), g.Y(0) + 17, i, { size: 12.5, w: 600 });
  o += line(72, 9, 96, 9, { c: GA, w: 2.6 }) + dot(84, 9, 3.4, GA) + LS(101, 13, '하수 속 핵산 양', { size: 12.5 });
  o += rect(230, 3, 14, 12, '#b9cde6', 'stroke="#2366a8" stroke-width="1"') + LS(250, 13, '하루 새 환자 수', { size: 12.5 });
  return svg(380, 190, o);
}
// ── 탐구 3: 배달 로봇
function i3Robot() {
  const r = img('robot-delivery-open', 66, 2, 148, 194);
  let o = r.g;
  const pin = (key, t, x, y) => { const [ax, ay] = r.at(key); return lead(ax, ay, x, y) + mark(x, y, t, { r: 13, size: 16 }); };
  o += pin('sensor', '㉠', 248, 80) + pin('camera', '㉡', 252, 128) + pin('wheel', '㉢', 244, 180);
  return svg(280, 198, o);
}
// ── 내신: 데이터가 쓰이는 단계
function qFlow() {
  const s = img('sensor-open', 6, 14, 76, 76), sv = img('server', 108, 18, 94, 68);
  let o = s.g + sv.g + card(232, 16, 86, 70);
  o += line(242, 76, 310, 76) + line(242, 76, 242, 24) + path([[246, 70], [258, 62], [270, 63], [282, 48], [294, 44], [306, 30]], { c: OR, w: 2.6 });
  const ph = img('phone', 346, 4, 72, 94); o += ph.g;
  const [px, py] = ph.at('screen');
  o += rect(px - 16, py - 27, 32, 54, '#dcebf7', 'rx="3"');
  o += `<path d="M${px - 11} ${py - 2}a7 7 0 0 1 2-13a9 9 0 0 1 16 2a6 6 0 0 1 1 11z" fill="#fff" stroke="#7d93ad" stroke-width="1.2"/>`;
  o += [-7, 1, 9].map(d => line(px + d, py + 4, px + d - 4, py + 14, { c: '#2366a8', w: 1.8 })).join('');
  o += A(86, 52, 104, 52) + A(206, 52, 226, 52) + A(322, 52, 342, 52);
  o += L(44, 118, '㉠', { size: 17 }) + L(155, 118, '㉡', { size: 17 }) + L(275, 118, '㉢', { size: 17 }) + L(380, 118, '㉣', { size: 17 });
  return svg(420, 124, o);
}
// ── 내신: 아이스크림 판매량과 물놀이 사고
function qCorr() {
  const g = graph({ w: 380, h: 190, l: 22, r: 16, t: 46, b: 36, xm: 10.6, ym: 10, x0: 3.4, xname: '월', fs: 12.5 });
  const ice = [2, 3.4, 5.6, 8, 9.4, 6, 3.4], acc = [0.8, 1.5, 3, 5.4, 7.2, 2.8, 1.1];
  let o = g.g + LS(4, 13, '상댓값', { size: 12.5 });
  ice.forEach((v, i) => { o += rect(g.X(i + 4) - 13, g.Y(v), 26, g.Y(0) - g.Y(v), '#f3d9a4', 'stroke="#b98a2c" stroke-width="1"') + L(g.X(i + 4), g.Y(0) + 17, i + 4, { size: 12.5, w: 600 }); });
  o += path(acc.map((v, i) => [g.X(i + 4), g.Y(v)]), { c: NA, w: 2.6 }) + acc.map((v, i) => dot(g.X(i + 4), g.Y(v), 3.6, NA)).join('');
  o += rect(72, 3, 14, 12, '#f3d9a4', 'stroke="#b98a2c" stroke-width="1"') + LS(92, 13, '아이스크림 판매량', { size: 12.5 });
  o += line(232, 9, 256, 9, { c: NA, w: 2.6 }) + dot(244, 9, 3.6, NA) + LS(262, 13, '물놀이 사고 수', { size: 12.5 });
  return svg(380, 190, o);
}
// ── 내신: 청소 로봇
function qRobot() {
  const r = img('robot-clean-open', 52, 4, 230, 190);
  let o = r.g;
  const pin = (key, t, x, y) => { const [ax, ay] = r.at(key); return lead(ax, ay, x, y) + mark(x, y, t, { r: 11.5, size: 14.5 }); };
  o += pin('sensor', '㉠', 320, 92) + pin('wheel', '㉡', 188, 206) + pin('control', '㉢', 300, 40) + pin('brush', '㉣', 322, 190) + pin('battery', '㉤', 56, 190);
  return svg(340, 220, o);
}
// ── 내신: 스마트 농장의 세 단계
function qFarm() {
  const s = img('soil-sensor', 4, 8, 96, 92);
  let o = s.g;
  const ph = img('phone', 162, 2, 80, 100); o += ph.g;
  const [px, py] = ph.at('screen');
  o += rect(px - 18, py - 30, 36, 60, '#f7f2e7', 'rx="3"') + rect(px - 7, py + 4, 14, 20, '#7fb3d8', 'rx="1.5"') + line(px - 15, py - 6, px + 15, py - 6, { c: C.n, w: 1.8, dash: '4 2.5' }) + L(px, py - 11, '기준', { size: 13.5, fill: C.nd }) + line(px - 15, py + 24, px + 15, py + 24, { w: 1 });
  o += crop('farm-water', 1810, 1105, [0.665, 0.47, 0.805, 0.66], 300, 18, 56, 72) + crop('farm-water', 1810, 1105, [0.13, 0.4, 0.33, 0.68], 362, 18, 56, 72);
  o += A(108, 52, 152, 52, { w: 2.2 }) + A(246, 52, 292, 52, { w: 2.2 });
  o += L(52, 122, '㉠', { size: 17 }) + L(196, 122, '㉡', { size: 17 }) + L(358, 122, '㉢', { size: 17 });
  return svg(420, 128, o);
}
// ── 실력: 전체와 뽑은 자료
function qSample() {
  const fill = (x, y) => dot(x, y, 4.6, C.ink), open = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>`;
  let o = card(4, 4, 140, 140, '#fbf9f4') + card(198, 46, 138, 56, '#fbf9f4');
  // 100명 가운데 ○가 정확히 50명
  for (let i = 0; i < 100; i++) { const x = 16 + (i % 10) * 13, y = 16 + Math.floor(i / 10) * 13; o += ((i * 37 + 11) % 100) < 50 ? open(x, y) : fill(x, y); }
  for (let i = 0; i < 20; i++) { const x = 213 + (i % 10) * 12, y = 63 + Math.floor(i / 10) * 20; o += (i === 6 || i === 15) ? open(x, y) : fill(x, y); }
  o += A(150, 74, 192, 74, { w: 2.2 }) + L(171, 63, '뽑기', { size: 12.5 });
  o += L(74, 162, '전체') + L(267, 162, '뽑은 자료');
  return svg(340, 168, o);
}
// ── 탐구 4: 화물 자율 주행
function i4Car() {
  const t = img('truck-highway', 2, 14, 356, 122);
  const [sx, sy] = t.at('sensor'), [ax, ay] = t.at('ahead');
  let o = t.g;
  o += `<path d="M${sx} ${sy}L${ax + 4} ${ay - 22}Q${ax + 20} ${ay} ${ax + 4} ${ay + 24}z" fill="#9fd4ff" fill-opacity=".55" stroke="#e6f4ff" stroke-width="2" stroke-dasharray="5 3"/>`;
  o += lead((sx + ax) / 2 + 6, (sy + ay) / 2 - 6, 248, 16) + H(LS(252, 17, '감지하는 범위', { size: 14.5 }));
  o += lead(sx, sy, 118, 16) + H(LE(114, 17, '감지기', { size: 14.5 }));
  return svg(360, 140, o);
}
// ── 내신: 설문 결과
function qPoll() {
  const g = graph({ w: 320, h: 180, l: 34, r: 10, t: 28, b: 30, xm: 3, ym: 50, ys: 10, yname: '응답 비율(%)' });
  let o = g.g;
  [['찬성', 40], ['조건부 찬성', 45], ['반대', 15]].forEach(([t, v], i) => {
    const x = g.X(i + 0.5);
    o += rect(x - 24, g.Y(v), 48, g.Y(0) - g.Y(v), ['#a9c3b4', '#d9c78f', '#e3b3a5'][i], `stroke="${C.ink}" stroke-width="1"`) + L(x, g.Y(v) - 6, `${v} %`) + L(x, g.Y(0) + 18, t);
  });
  return svg(320, 180, o);
}
// ── 고등: 항원이 두 번 들어왔을 때의 항체 양
function stMemory() {
  const g = graph({ w: 400, h: 210, l: 24, r: 16, t: 28, b: 46, xm: 14, ym: 8, xname: '시간', yname: '항체의 양', fs: 12.5 });
  const f = pchip([[0, 0.15], [1, 0.15], [2.5, 0.7], [4.2, 2.1], [5.6, 1.4], [7, 0.75], [8, 0.65], [8.6, 2.6], [9.5, 6.6], [10.6, 6.2], [12, 4.8], [14, 3.4]]);
  let o = g.g + curve(f, 0, 14, g.X, g.Y, { c: PC, w: 2.8 });
  [[1, '1차 침입'], [8, '2차 침입']].forEach(([x, t]) => { o += line(g.X(x), g.Y(0), g.X(x), g.Y(7.4), { c: C.soft, w: 1, dash: '4 4' }) + A(g.X(x), g.Y(0) + 22, g.X(x), g.Y(0) + 3, { c: OR, w: 2.4 }) + L(g.X(x), g.Y(0) + 37, t); });
  return svg(400, 210, o);
}
// ── 읽기: 펌프와 환자의 지도
function steamMap() {
  let o = rect(2, 2, 436, 276, '#f4efe3', `rx="8" stroke="${C.line}" stroke-width="1.2"`);
  const street = (pts, w = 17) => path(pts, { c: '#fff', w });
  o += street([[4, 74], [160, 84], [300, 70], [436, 82]]) + street([[4, 168], [130, 158], [240, 164], [436, 150]], 20) + street([[4, 248], [200, 236], [436, 244]]);
  o += street([[76, 4], [88, 120], [70, 276]]) + street([[212, 4], [220, 150], [206, 276]]) + street([[356, 4], [346, 130], [368, 276]]) + street([[96, 276], [214, 164], [320, 4]], 13);
  const pumps = [['㉠', 217, 164], ['㉡', 80, 77], ['㉢', 350, 76], ['㉣', 362, 243]];
  // ㉠ 둘레의 길을 따라 30곳, 나머지 펌프 둘레에는 4·2·1곳
  const d0 = [[196, 160], [186, 166], [176, 157], [164, 164], [200, 172], [190, 156], [238, 160], [248, 168], [262, 158], [276, 165], [232, 170], [214, 142], [222, 134], [212, 124], [224, 116], [215, 184], [206, 192], [218, 200], [204, 210], [200, 180], [184, 196], [170, 207], [232, 146], [240, 134], [250, 120], [152, 160], [254, 162], [210, 152], [228, 182], [180, 170]];
  const rest = [[60, 72], [90, 96], [102, 80], [78, 52], [330, 72], [346, 104], [340, 241]];
  o += [...d0, ...rest].map(([x, y]) => dot(x, y, 4, C.ink)).join('');
  o += rect(256, 176, 64, 44, '#c9a68a', `rx="4" stroke="#8b6a50" stroke-width="1.5"`) + L(288, 203, '양조장');
  pumps.forEach(([t, x, y]) => { o += `<circle cx="${x}" cy="${y}" r="10" fill="#2366a8" stroke="#fff" stroke-width="2"/>` + L(x, y + 4.5, 'P', { size: 13, fill: '#fff' }); });
  o += H(L(236, 192, '㉠', { size: 16 }) + L(58, 98, '㉡', { size: 16 }) + L(374, 58, '㉢', { size: 16 }) + L(388, 266, '㉣', { size: 16 }));
  o += rect(10, 182, 116, 46, '#fff', `rx="6" stroke="${C.ink}" stroke-width="1"`) + dot(24, 195, 4) + LS(36, 200, '숨진 사람의 집') + `<circle cx="24" cy="215" r="8" fill="#2366a8"/>` + L(24, 219, 'P', { size: 11.5, fill: '#fff' }) + LS(36, 220, '펌프');
  return svg(440, 280, o);
}
// ── 평가: 두 사람의 병원체 양
function eViral() {
  const g = viralAxes(400, 200, 10, 78);
  const a = pchip([[0, 0], [1, 0.6], [2, 2.4], [3, 5], [5, 8], [6, 8.3], [7, 7.6], [9, 5], [11, 2.8], [13, 1.3], [14, 0.9]]);
  const b = pchip([[0, 0], [1, 0.25], [2, 0.8], [3, 1.9], [5, 3.4], [6, 3.6], [8, 3.0], [10, 1.8], [12, 1.0], [14, 0.5]]);
  let o = g.g;
  for (let v = 1; v <= 14; v++) o += line(g.X(v), g.Y(0), g.X(v), g.Y(9.4), { c: GRID, w: v % 2 ? 0.6 : 0.9 });
  o += line(g.X(0), g.Y(5), g.X(14), g.Y(5), { c: C.ink, w: 1.3, dash: '6 4' }) + line(g.X(0), g.Y(2), g.X(14), g.Y(2), { c: C.ink, w: 1.3, dash: '6 4' });
  o += curve(a, 0, 14, g.X, g.Y, { c: GA, w: 2.8 }) + curve(b, 0, 14, g.X, g.Y, { c: NA, w: 2.8, dash: '8 3' });
  o += H(LS(g.X(7.6), g.Y(8), '(가)', { size: 13.5, fill: GA })) + H(L(g.X(7.8), g.Y(3.7), '(나)', { size: 13.5, fill: NA }));
  [[5, '항원 검사의'], [2, '핵산 검사의']].forEach(([v, t]) => { o += LS(g.X(14) + 13, g.Y(v) - 2, t, { size: 13 }) + LS(g.X(14) + 13, g.Y(v) + 13, '최소 양', { size: 13 }); });
  return svg(400, 200, o);
}
// ── 평가: 두 지역의 확산
function eSpread() {
  const g = graph({ w: 380, h: 230, l: 36, r: 16, t: 30, b: 36, xm: 40, ym: 330, xs: 5, ys: 100, xname: '날짜(일)', yname: '하루 새 환자 수(명)', fs: 13 });
  const a = t => 300 * Math.exp(-(((t - 15) / 7) ** 2)), b = t => 100 * Math.exp(-(((t - 25) / 11) ** 2));
  let o = g.g + curve(a, 0, 40, g.X, g.Y, { c: GA, w: 2.8 }) + curve(b, 0, 40, g.X, g.Y, { c: NA, w: 2.8, dash: '8 3' });
  o += H(LS(g.X(18.5), g.Y(285), '(가)', { size: 13.5, fill: GA })) + H(LS(g.X(29), g.Y(108), '(나)', { size: 13.5, fill: NA }));
  return svg(380, 230, o);
}
// ── 평가: 환자가 난 집 지도
function eMap() {
  let o = rect(2, 2, 356, 216, '#f4efe3', `rx="8" stroke="${C.line}" stroke-width="1.2"`);
  const road = (pts, w = 15) => path(pts, { c: '#fff', w });
  o += road([[4, 112], [356, 104]], 18) + road([[118, 4], [130, 216]]) + road([[264, 4], [254, 216]]) + road([[130, 56], [256, 50]], 11);
  const house = (x, y, sick) => rect(x - 7, y - 4, 14, 11, '#e2d8c2', 'stroke="#8b7b5e" stroke-width=".9"') + `<path d="M${x - 9} ${y - 4}L${x} ${y - 12}L${x + 9} ${y - 4}z" fill="#b98a6a"/>` + (sick ? dot(x, y + 1.5, 3.8, C.ink) : '');
  const sick = [[34, 74], [62, 66], [92, 76], [30, 138], [62, 146], [96, 136], [148, 84], [30, 104], [152, 140]];
  const sickOnce = [[310, 140], [190, 186]];
  const well = [[34, 30], [88, 26], [166, 26], [222, 26], [296, 30], [334, 62], [298, 76], [224, 80], [186, 86], [296, 180], [334, 196], [168, 150], [228, 146], [34, 190], [92, 192]];
  o += sick.filter(p => p[1] !== 104).map(p => house(...p, true)).join('') + sickOnce.map(p => house(...p, true)).join('') + well.map(p => house(...p, false)).join('');
  const place = (x, y, t, s) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>` + L(x, y + 5.5, t, { size: 15 }) + H(L(x, y + 27, s, { size: 12.5 }));
  o += place(64, 106, '㉠', '우물') + place(312, 106, '㉡', '시장') + place(192, 118, '㉢', '학교');
  o += rect(146, 196, 160, 18, '#fff', `rx="5" stroke="${C.ink}" stroke-width=".9"`) + dot(158, 205, 3.8) + LS(168, 209.5, '설사 환자가 난 집', { size: 12.5 });
  return svg(360, 220, o);
}
// ── 평가: 주민과 설문 참여자의 나이 비율
function eSample() {
  const col = ['#a9c3b4', '#d9c78f', '#c9b0d0'], names = ['청년', '중년', '노년'];
  let o = names.map((t, i) => rect(96 + i * 72, 6, 14, 14, col[i], `stroke="${C.ink}" stroke-width=".8"`) + LS(116 + i * 72, 18, t)).join('');
  const bar = (y, label, vals) => {
    let x = 76, s = LE(70, y + 21, label);
    vals.forEach((v, i) => { const w = v * 2.3; s += rect(x, y, w, 32, col[i], `stroke="${C.ink}" stroke-width="1"`) + (v >= 15 ? L(x + w / 2, y + 21, `${v} %`) : LS(x + w + 4, y + 21, `${v} %`)); x += w; });
    return s;
  };
  o += bar(36, '주민', [30, 35, 35]) + bar(92, '참여자', [70, 25, 5]);
  return svg(340, 136, o);
}
// ── 평가: 문이 열리면 켜지는 집
function eHome() {
  const h = img('iot-house-away', 6, 6, 408, 206);
  const [dx, dy] = h.at('door'), [rx, ry] = h.at('router'), [px, py] = h.at('phone'), [lx, ly] = h.at('lamp');
  let o = h.g;
  const sig = { c: '#1f63c0', dash: '6 3', w: 2.4 };
  o += H(Q(dx + 8, dy + 6, (dx + rx) / 2, dy + 62, rx - 14, ry + 6, sig));
  o += H(Q(rx - 10, ry - 12, (rx + lx) / 2 + 16, ly - 36, lx + 14, ly - 8, sig));
  o += H(Q(rx - 14, ry + 16, (rx + px) / 2 + 10, py + 66, px + 6, py + 16, sig));
  const pin = (x, y, t, tx, ty) => lead(x, y, tx, ty) + mark(tx, ty, t, { r: 12, size: 15 });
  o += pin(dx, dy, '㉠', 40, 40) + pin(rx + 4, ry, '㉡', 272, 122) + pin(px - 4, py, '㉢', 16, 116) + pin(lx - 4, ly - 6, '㉣', 112, 14);
  return svg(420, 214, o);
}
// ── 평가: 하루의 기온과 전력 사용량
function eCity() {
  const g = graph({ w: 380, h: 195, l: 22, r: 16, t: 46, b: 36, xm: 24, ym: 10, xs: 6, xname: '시각(시)', fs: 12.5 });
  const temp = pchip([[0, 2.6], [5, 1.8], [9, 4.4], [12, 6.4], [15, 7.6], [18, 6.2], [21, 4.2], [24, 3]]);
  const use = pchip([[0, 3.6], [5, 3], [9, 6.2], [12, 7.8], [15, 9.2], [18, 8], [21, 6.2], [24, 4.4]]);
  let o = g.g + LS(4, 13, '상댓값', { size: 12.5 }) + curve(temp, 0, 24, g.X, g.Y, { c: GA, w: 2.8 }) + curve(use, 0, 24, g.X, g.Y, { c: NA, w: 2.8, dash: '8 3' });
  o += line(96, 9, 120, 9, { c: GA, w: 2.8 }) + LS(126, 13, '기온', { size: 12.5 }) + line(190, 9, 218, 9, { c: NA, w: 2.8, dash: '8 3' }) + LS(224, 13, '전력 사용량', { size: 12.5 });
  return svg(380, 195, o);
}

// ── 실력: 약 후보 물질의 점수
function qDrug() {
  const g = graph({ w: 340, h: 196, l: 36, r: 8, t: 44, b: 30, xm: 4, ym: 100, ys: 20, fs: 13 });
  let o = g.g;
  [['(가)', 90, 70], ['(나)', 40, 10], ['(다)', 85, 15], ['(라)', 20, 5]].forEach(([t, a, b], i) => {
    const x = g.X(i + 0.5);
    [[x - 27, a, '#a9c3b4'], [x + 1, b, '#e3b3a5']].forEach(([x0, v, c]) => { o += rect(x0, g.Y(v), 26, g.Y(0) - g.Y(v), c, `stroke="${C.ink}" stroke-width="1"`) + L(x0 + 13, g.Y(v) - 5, v, { size: 12.5 }); });
    o += L(x, g.Y(0) + 19, t, { size: 13.5 });
  });
  o += rect(70, 3, 15, 13, '#a9c3b4', `stroke="${C.ink}" stroke-width="1"`) + LS(91, 14, '결합 점수', { size: 13 }) + rect(190, 3, 15, 13, '#e3b3a5', `stroke="${C.ink}" stroke-width="1"`) + LS(211, 14, '독성 점수', { size: 13 });
  return svg(340, 196, o);
}
// 시각마다의 조건을 그래프 아래 표처럼 적는다.
const under = (g, xs, rows, y0) => rows.map(([name, vals], j) => { const y = y0 + j * 21; return rect(2, y - 14, 336, 20, j % 2 ? '#fff' : '#f7f2e7') + LS(6, y + 1, name, { size: 12.5 }) + vals.map((v, i) => L(xs[i], y + 1, v, { size: 12.5, w: 600 })).join(''); }).join('');
// ── 실력: 온실의 이산화 탄소
function qGreen() {
  const g = graph({ w: 340, h: 176, l: 70, r: 14, t: 28, b: 28, xm: 4, ym: 700, ys: 200, fs: 12.5 });
  const xs = [0, 1, 2, 3].map(i => g.X(i + 0.5)), v = [600, 380, 330, 450];
  let o = g.g + LS(4, 13, 'CO₂ 농도(ppm)', { size: 13 }) + path(v.map((y, i) => [xs[i], g.Y(y)]), { c: PC, w: 2.6 });
  v.forEach((y, i) => { o += dot(xs[i], g.Y(y), 3.8, PC) + H(L(xs[i], g.Y(y) - 9, y, { size: 13 })) + L(xs[i], g.Y(0) + 19, ['6시', '10시', '14시', '18시'][i], { size: 13 }); });
  o += under(g, xs, [['빛의 세기', ['약', '강', '강', '약']]], 192);
  return svg(340, 200, o);
}
// ── 실력: 도시의 미세 먼지
function qDust() {
  const g = graph({ w: 340, h: 176, l: 70, r: 14, t: 28, b: 28, xm: 4, ym: 60, ys: 20, fs: 12.5 });
  const xs = [0, 1, 2, 3].map(i => g.X(i + 0.5));
  let o = g.g + LS(4, 13, '미세 먼지(㎍/m³)', { size: 13 });
  [48, 20, 52, 45].forEach((v, i) => { o += rect(xs[i] - 18, g.Y(v), 36, g.Y(0) - g.Y(v), '#c9bda2', `stroke="${C.ink}" stroke-width="1"`) + L(xs[i], g.Y(v) - 5, v, { size: 13 }) + L(xs[i], g.Y(0) + 19, ['8시', '12시', '18시', '22시'][i], { size: 13 }); });
  o += under(g, xs, [['교통량', ['많음', '보통', '많음', '적음']], ['바람', ['약함', '강함', '약함', '약함']]], 192);
  return svg(340, 221, o);
}
// ── 실력: 예상값과 측정값
function qExpect() {
  const g = graph({ w: 340, h: 176, l: 34, r: 8, t: 40, b: 30, xm: 3, ym: 35, ys: 10, fs: 13 });
  let o = g.g;
  [['1번', 10, 10], ['2번', 20, 21], ['3번', 30, 22]].forEach(([t, a, b], i) => {
    const x = g.X(i + 0.5);
    [[x - 31, a, '#fff'], [x + 1, b, '#7fa892']].forEach(([x0, v, c]) => { o += rect(x0, g.Y(v), 30, g.Y(0) - g.Y(v), c, `stroke="${C.ink}" stroke-width="1.1"`) + L(x0 + 15, g.Y(v) - 5, v, { size: 12.5 }); });
    o += L(x, g.Y(0) + 19, t, { size: 13.5 });
  });
  o += rect(78, 3, 15, 13, '#fff', `stroke="${C.ink}" stroke-width="1.1"`) + LS(99, 14, '예상값', { size: 13 }) + rect(190, 3, 15, 13, '#7fa892', `stroke="${C.ink}" stroke-width="1.1"`) + LS(211, 14, '측정값', { size: 13 });
  return svg(340, 176, o);
}
// ── 평가: 병원체를 잘라 본 모습
function eGerm() {
  const r = img('germ-rod-cut', 4, 4, 332, 92);
  return svg(340, 100, r.g);
}
// ── 평가: 감염병이 옮는 길
function eRoutes() {
  const c = img('cough', 2, 4, 114, 92), p = img('pump', 122, 4, 114, 92);
  let o = c.g + p.g + `<svg x="244" y="4" width="112" height="92" viewBox="0 0 1100 902" preserveAspectRatio="xMidYMid slice"><image href="https://docssam1.github.io/science-lab-assets/textbook/h2-u03/ph-mosquito.jpg" width="1100" height="902"/></svg>`;
  o += L(59, 115, 'A 침방울', { size: 13 }) + L(179, 115, 'B 오염된 물', { size: 13 }) + L(300, 115, 'C 모기', { size: 13 });
  return svg(360, 120, o);
}
// ── 평가: 세 사람의 항원 검사 키트
function eKits() {
  let o = '';
  [['kit-c', 'P'], ['kit-ct', 'Q'], ['kit-c', 'R']].forEach(([n, t], i) => {
    const k = img(n, 30 + i * 112, 2, 82, 116); o += k.g;
    const [cx, cy] = k.at('cLeft'), [tx, ty] = k.at('tLeft');
    o += H(L(cx - 4, cy + 4, 'C', { size: 13 }) + L(tx - 4, ty + 4, 'T', { size: 13 })) + L(71 + i * 112, 136, t, { size: 14 });
  });
  return svg(340, 142, o);
}
// ── 평가: 관측 지점 수와 위치 오차
function eObs() {
  const g = graph({ w: 340, h: 180, l: 40, r: 8, t: 28, b: 36, xm: 3, ym: 200, ys: 50, xname: '관측 지점', yname: '위치 오차(km)', fs: 13 });
  let o = g.g;
  [['10곳', 180], ['100곳', 120], ['1000곳', 80]].forEach(([t, v], i) => {
    const x = g.X(i + 0.5);
    o += rect(x - 24, g.Y(v), 48, g.Y(0) - g.Y(v), '#b9cde6', `stroke="${C.ink}" stroke-width="1"`) + L(x, g.Y(v) - 6, v, { size: 13 }) + L(x, g.Y(0) + 18, t, { size: 13 });
  });
  return svg(340, 180, o);
}
// ── 평가: 우산 판매와 교통사고
function eRain() {
  let o = '';
  const days = ['1일', '2일', '3일'], sky = ['맑음', '비', '비'];
  [[0, '우산 판매(개)', [2, 40, 35], 50, '#d9c78f'], [182, '교통사고(건)', [3, 9, 8], 10, '#e3b3a5']].forEach(([x0, name, vals, max, col]) => {
    o += L(x0 + 89, 14, name, { size: 13.5 }) + line(x0 + 10, 130, x0 + 172, 130, { w: 1.4 });
    vals.forEach((v, i) => { const x = x0 + 38 + i * 52, h = v / max * 92; o += rect(x - 17, 130 - h, 34, h, col, `stroke="${C.ink}" stroke-width="1"`) + L(x, 125 - h, v, { size: 13 }) + L(x, 147, days[i], { size: 13 }) + L(x, 164, sky[i], { size: 13, w: 600 }); });
  });
  return svg(360, 172, o);
}
// ── 평가: 세 로봇
function eRobots() {
  const a = img('robot-delivery', 6, 2, 100, 102), b = img('robot-clean', 116, 14, 130, 86), c = img('robot-surgery', 252, 4, 122, 100);
  let o = a.g + b.g + c.g + L(56, 121, '(가)', { size: 14 }) + L(181, 121, '(나)', { size: 14 }) + L(313, 121, '(다)', { size: 14 });
  return svg(380, 126, o);
}

export const FIGQ = { qDrug, qGreen, qDust, qExpect, eGerm, eRoutes, eKits, eObs, eRain, eRobots, i1Dna, t1Kit, t2Spread, qGerms, qPcr, qCurve3, qViral, qWaste, i3Robot, qFlow, qCorr, qRobot, qFarm, qSample, i4Car, qPoll, stMemory, steamMap, eViral, eSpread, eMap, eSample, eHome, eCity };
