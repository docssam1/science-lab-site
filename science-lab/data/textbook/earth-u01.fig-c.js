// 지구과학 1단원 개념·탐구·유형·읽기 그림
import { C, svg, SHOTS, put, fit, imgH, r1, fitQ, RED, BLUE, GRN, WARM, COLD, NAVY, T, TS, TE, line, poly, path, rect, box, circ, dot, A, Q, tag, pill, graph, map, flow, wind,
  tsPlot, depthPlot, chart, region, regionH, satImg, radarOn, DAY1, DAY2, frontSym } from './earth-u01.fig-lib.js';

const HW = { hw: 4 };
const label = (x, y, t, o = {}) => T(x, y, t, { size: 12.5, ...HW, ...o });
const lead = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: '#4a4438', w: 1.1 }) + dot(x2, y2, 2.6, '#4a4438');
const panelName = (x, y, t) => pill(x, y, t, { size: 12.5, fill: '#fff8ea' });

// ── 단원 개념 지도
function cmap({ blank = false, answer = false } = {}) {
  const cols = [
    ['해수의 성질', '#e8eefb', '#2f5fb0', ['수온의 세 층', '염분: 증발−강수', 'T-S도와 밀도', '용존 산소']],
    ['해수의 순환', '#e6f1ea', '#2e7d52', ['표층: 바람', ['심층 순환의 원인', '밀도 차', '㉠'], ['북태평양 해류를 만드는 바람', '편서풍', '㉡'], '열 수송과 기후']],
    ['날씨와 악기상', '#fbeedd', '#a85d16', ['저기압과 전선', '위성·레이더', ['태풍의 에너지원', '숨은열', '㉢'], '뇌우·폭설·황사']],
    ['상호작용과 기후', '#f2e8f6', '#7b4a9a', ['용승과 침강', ['엘니뇨 때 약해지는 바람', '무역풍', '㉣'], '자연적 요인', '감축과 적응']],
  ];
  const w = 108, gap = 16;
  let o = '';
  cols.forEach(([head, fill, c, items], i) => {
    const x = i * (w + gap), cx = x + w / 2;
    o += box(x + 1, 2, w - 2, 234, { fill, c, sw: 1.3, rx: 10 }) + rect(x + 1, 2, w - 2, 30, c, 'rx="10"') + rect(x + 1, 18, w - 2, 14, c) + T(cx, 22, head, { size: 13, fill: '#fff', halo: '' });
    let y = 39;
    for (const it of items) {
      if (Array.isArray(it)) {
        const [pre, word, mark] = it, parts = pre.length > 9 ? [pre.slice(0, pre.lastIndexOf(' ', 10)), pre.slice(pre.lastIndexOf(' ', 10) + 1)] : [pre];
        const h = 30 + parts.length * 14;
        o += box(x + 5, y, w - 10, h, { fill: '#fff', c, sw: 1, rx: 7 }) + parts.map((p, k) => T(cx, y + 14 + k * 13, p, { size: 11.5, w: 600, halo: '' })).join('');
        const yy = y + parts.length * 13 + 9;
        if (blank) o += box(cx - 36, yy, 72, 17, { fill: '#fff9e8', c: C.ink, sw: 0.9, rx: 4 }) + T(cx, yy + 13, answer ? word : mark, { size: 12, fill: answer ? RED : C.soft, halo: '' });
        else o += T(cx, yy + 14, word, { size: 12.5, fill: c, halo: '' });
        y += h + 4;
      } else { o += box(x + 5, y, w - 10, 30, { fill: '#fff', c, sw: 1, rx: 7 }) + T(cx, y + 20, it, { size: 11.5, halo: '' }); y += 34; }
    }
    if (i < 3) o += A(x + w + 1, 110, x + w + gap - 1, 110, { c: C.soft, w: 2.4, head: 7 });
  });
  return svg(480, 238, o);
}

// ── 위도별 연직 수온
const PROF = {
  low: [[28, 0], [27.8, 40], [25, 80], [17, 180], [11, 350], [7, 600], [4.5, 1000]],
  mid: [[18, 0], [18, 150], [14, 230], [10, 380], [7, 600], [4, 1000]],
  high: [[3, 0], [2.8, 200], [2.4, 500], [2, 1000]],
};
const c1Temp = () => {
  const G = depthPlot({ x0: 52, y0: 36, w: 270, h: 190, xr: [0, 30], zmax: 1000, xticks: [0, 10, 20, 30], zticks: [0, 200, 400, 600, 800, 1000], xname: '수온(℃)', size: 12 });
  let o = rect(G.X(0), G.Y(0), 270, G.Y(100) - G.Y(0), 'rgba(120,170,230,.10)');
  o += G.curve(PROF.low, WARM) + G.curve(PROF.mid, '#1f8a5f') + G.curve(PROF.high, COLD);
  o += T(G.X(26.5), G.Y(120), '저위도', { size: 12.5, fill: WARM, anchor: 'start', ...HW }) + T(G.X(19), G.Y(90), '중위도', { size: 12.5, fill: '#1f8a5f', anchor: 'start', ...HW }) + T(G.X(3.6), G.Y(330), '고위도', { size: 12.5, fill: COLD, anchor: 'start', ...HW });
  // 중위도의 층 표시
  const bx = G.X(30) + 8;
  for (const [a, b, n] of [[0, 150, '혼합층'], [150, 600, '수온약층'], [600, 1000, '심해층']]) o += line(bx, G.Y(a) + 2, bx, G.Y(b) - 2, { c: '#1f8a5f', w: 3 }) + T(bx + 7, (G.Y(a) + G.Y(b)) / 2 + 4, n, { size: 12, anchor: 'start', fill: '#1f6a4a' });
  return svg(392, 248, G.g + o);
};

// ── 위도에 따른 증발−강수와 염분
export const EPS = {
  lat: [-60, -50, -40, -30, -23, -15, -7, 0, 7, 15, 23, 30, 40, 50, 60],
  ep: [-55, -70, -20, 45, 75, 60, -10, -35, -95, 10, 70, 50, -20, -60, -45],
  s: [34.0, 34.1, 34.8, 35.5, 35.8, 35.7, 35.0, 34.9, 34.4, 35.0, 35.5, 35.4, 34.4, 33.4, 33.1],
};
export const saltPlot = (w = 420) => {
  const x0 = 50, x1 = w - 52, y0 = 30, h = 150, X = v => x0 + (v + 60) / 120 * (x1 - x0), Ye = v => y0 + h - (v + 110) / 220 * h, Ys = v => y0 + h - (v - 32.5) / 4 * h;
  let g = rect(x0, y0, x1 - x0, h, '#fff');
  for (const v of [-60, -30, 0, 30, 60]) g += line(X(v), y0, X(v), y0 + h, { c: '#e4ddcc', w: 0.9 }) + T(X(v), y0 + h + 17, v === 0 ? '적도' : (v < 0 ? '남 ' : '북 ') + Math.abs(v) + '°', { size: 12, w: 600 });
  for (const v of [-100, -50, 0, 50, 100]) g += line(x0, Ye(v), x1, Ye(v), { c: v ? '#efe9da' : '#9a917c', w: v ? 0.9 : 1.2 }) + TE(x0 - 6, Ye(v) + 4, v > 0 ? '+' + v : v, { size: 12, w: 600, fill: BLUE });
  for (const v of [33, 34, 35, 36]) g += TS(x1 + 6, Ys(v) + 4, v, { size: 12, w: 600, fill: WARM });
  g += rect(x0, y0, x1 - x0, h, 'none', `stroke="${C.ink}" stroke-width="1.3"`);
  g += poly(EPS.lat.map((l, i) => [X(l), Ye(EPS.ep[i])]), { c: BLUE, w: 2.4, dash: '6 3' }) + poly(EPS.lat.map((l, i) => [X(l), Ys(EPS.s[i])]), { c: WARM, w: 2.8 });
  g += TS(4, 16, '증발−강수(cm/년)', { size: 12, fill: BLUE }) + TE(w - 4, 16, '표층 염분(psu)', { size: 12, fill: WARM });
  g += line(x0 + 30, y0 + h + 34, x0 + 62, y0 + h + 34, { c: BLUE, w: 2.4, dash: '6 3' }) + TS(x0 + 68, y0 + h + 38, '증발량−강수량', { size: 12 }) + line(x0 + 190, y0 + h + 34, x0 + 222, y0 + h + 34, { c: WARM, w: 2.8 }) + TS(x0 + 228, y0 + h + 38, '표층 염분', { size: 12 });
  return g;
};
const c1Salt = () => svg(420, 224, saltPlot(420));

// ── T-S도
const c1TS = () => {
  const G = tsPlot({ x0: 46, y0: 236, w: 290, h: 206, S: [33, 36], Tr: [0, 30] });
  let o = `<ellipse cx="${r1(G.X(34.55))}" cy="${r1(G.Y(5))}" rx="24" ry="15" fill="rgba(47,95,176,.18)" stroke="${BLUE}" stroke-width="1.4"/>`;
  for (const [s, t] of [[34.45, 5.6], [34.55, 4.6], [34.66, 4.2], [34.5, 4.0], [34.62, 5.8]]) o += dot(G.X(s), G.Y(t), 2.4, BLUE);
  o += lead(G.X(34.1) - 4, G.Y(2.6), G.X(34.42), G.Y(4.2)) + T(G.X(34.1) - 6, G.Y(2.6) + 4, '수괴', { size: 12.5, anchor: 'end', ...HW });
  o += A(G.X(33.25), G.Y(27), G.X(33.95), G.Y(19), { c: WARM, w: 2.6 }) + T(G.X(33.55), G.Y(18.4), '밀도 증가', { size: 12.5, fill: WARM, ...HW });
  return svg(354, 274, G.g + o);
};

// ── 용존 산소
const c1O2 = () => {
  const G = depthPlot({ x0: 48, y0: 36, w: 130, h: 200, xr: [0, 7], zmax: 3000, xticks: [0, 2, 4, 6], zticks: [0, 500, 1000, 2000, 3000], xname: '산소(mL/L)', size: 12 });
  let o = G.curve([[6.0, 0], [5.4, 100], [3.6, 300], [1.9, 600], [1.6, 850], [2.2, 1200], [3.3, 2000], [4.0, 3000]], '#1f8a5f', { w: 2.8 });
  for (const [z, t] of [[80, ['대기·광합성']], [800, ['호흡·분해']], [2500, ['극지의 찬', '해수 유입']]]) o += t.map((s, i) => T(G.X(7) + 8, G.Y(z) + 4 + i * 14, s, { size: 12, anchor: 'start' })).join('');
  return svg(268, 262, G.g + o);
};

// ── 북태평양 아열대 순환
export const gyreMap = (w, marks) => {
  const M = map('mapPacific', { x: 0, y: 0, w, h: w * 0.485, lonW: 115, lonE: 255, latMid: 30 }), P = q => q.map(([a, b]) => M.p(a, b)), k = w / 420;
  const f = (pts, color) => flow(P(pts), { color, width: 5 * k, h: 13 * k });
  let g = M.g;
  g += f([[235, 13], [200, 14], [165, 13], [134, 15]], '#b0612a');
  g += f([[127, 18], [126, 25], [132, 31], [142, 36]], WARM);
  g += f([[148, 38], [170, 42], [200, 43], [226, 43]], '#b0612a');
  g += f([[232, 41], [236, 33], [240, 24], [238, 16]], COLD);
  if (marks) marks.forEach(([t, lon, lat]) => { const [x, y] = M.p(lon, lat); g += tag(x, y, t, { r: 11, size: 13 }); });
  return { g, p: M.p, h: w * 0.485 };
};
const c1Gyre = () => {
  const M = gyreMap(420);
  let o = M.g;
  for (const [t, lon, lat, c] of [['북적도 해류', 182, 7, C.ink], ['쿠로시오 해류', 154, 27, WARM], ['북태평양 해류', 185, 50, C.ink], ['캘리포니아 해류', 219, 28, COLD]]) { const [x, y] = M.p(lon, lat); o += label(x, y, t, { fill: c }); }
  return svg(420, 204, o);
};

// ── 대서양 심층 순환 단면
export const atlantic = (names) => {
  const X = lat => 34 + (lat + 75) / 150 * 418, Y = z => 26 + z / 5000 * 170;
  let g = rect(X(-75), Y(0), X(75) - X(-75), 170, '#d8ecf7');
  g += path(`M${X(-75)} ${Y(900)}L${X(-70)} ${Y(600)}L${X(-64)} ${Y(3200)}C${X(-55)} ${Y(5000)} ${X(-30)} ${Y(4600)} ${X(-5)} ${Y(4800)}S${X(45)} ${Y(4700)} ${X(58)} ${Y(3400)}L${X(66)} ${Y(600)}L${X(75)} ${Y(500)}V${Y(5000)}H${X(-75)}Z`, { fill: '#b59c7c', c: '#8a7356', w: 1 });
  g += rect(X(-75), Y(0) - 7, X(-66) - X(-75), 12, '#fff', `stroke="#8aa3b8" stroke-width="1"`) + rect(X(64), Y(0) - 7, X(75) - X(64), 12, '#fff', `stroke="#8aa3b8" stroke-width="1"`);
  const f = (pts, color, width = 6) => flow(pts.map(([a, z]) => [X(a), Y(z)]), { color, width, h: 13 });
  g += f([[-25, 120], [5, 100], [35, 110], [54, 160]], WARM, 5);
  g += f([[60, 250], [52, 1800], [30, 2700], [-5, 2900], [-45, 2500]], '#2e7d52');
  g += f([[-60, 500], [-62, 3300], [-45, 4350], [-10, 4450], [22, 4400]], '#1b3f8b');
  g += f([[-50, 120], [-43, 750], [-25, 1100], [5, 1150]], '#6f54a8');
  for (const [a, t] of [[-60, '60°S'], [-30, '30°S'], [0, '0°'], [30, '30°N'], [60, '60°N']]) g += T(X(a), Y(5000) + 15, t, { size: 12, w: 600 });
  g += TE(X(-75) - 3, Y(0) + 4, '0', { size: 12 }) + TE(X(-75) - 3, Y(2000) + 4, '2', { size: 12 }) + TE(X(-75) - 3, Y(4000) + 4, '4', { size: 12 }) + TS(2, 14, '깊이(km)', { size: 12 });
  g += T(X(-40), 14, '남극 쪽', { size: 12 }) + T(X(60), 14, '북대서양', { size: 12 });
  for (const [t, a, z, o] of names) g += o === 'tag' ? tag(X(a), Y(z), t, { r: 11, size: 13 }) : label(X(a), Y(z), t, { size: 12 });
  return g;
};
const c1Deep = () => svg(462, 214, atlantic([['표층 난류', 12, 550], ['남극 중층수', -15, 1650], ['북대서양 심층수', 14, 2350], ['남극 저층수', 2, 3850]]));

// ── 저기압·고기압의 지상 바람
const c2HL = () => {
  const one = (cx, low) => {
    let o = '';
    for (const r of [24, 46, 68]) o += circ(cx, 92, r, 'none', `stroke="#9a917c" stroke-width="1.1"`);
    for (let i = 0; i < 6; i++) {
      const t = i * Math.PI / 3 + 0.3, rr = 57;
      const px = cx + rr * Math.cos(t), py = 92 - rr * Math.sin(t);
      // 저기압: 반시계 + 안쪽, 고기압: 시계 + 바깥쪽
      const tx = low ? -Math.sin(t) : Math.sin(t), ty = low ? Math.cos(t) : -Math.cos(t), rx = low ? -Math.cos(t) : Math.cos(t), ry = low ? -Math.sin(t) : Math.sin(t);
      const dx = tx * 0.82 + rx * 0.57, dy = ty * 0.82 + ry * 0.57;
      o += A(px - dx * 15, py + dy * 15, px + dx * 15, py - dy * 15, { c: low ? WARM : COLD, w: 3, head: 10 });
    }
    o += T(cx, 99, low ? '저' : '고', { size: 21, fill: low ? WARM : COLD, w: 800 });
    o += T(cx, 180, low ? '저기압: 반시계, 상승' : '고기압: 시계, 하강', { size: 13, halo: '' }) + T(cx, 196, low ? '구름이 생기고 흐림' : '구름이 없고 맑음', { size: 12, w: 600, fill: C.soft, halo: '' });
    return o;
  };
  return svg(394, 204, one(98, true) + one(296, false));
};

// ── 전선 단면(3D)
export const frontFig = (kind, w, { names = true, title = '' } = {}) => {
  const name = 'front-' + kind, h = imgH(name, w), P = fit(name, 0, 0, w, h);
  let o = P.g;
  const [cx, cy] = P.at('cold'), [wx, wy] = P.at('warm');
  o += label(cx, cy, '찬 공기', { fill: COLD }) + label(wx, wy - 4, '따뜻한 공기', { fill: '#a5460f' });
  if (kind === 'warm') { const [a, b] = P.at('lift'); o += A(a - 20, b + 8, a + 44, b - 16, { c: WARM, w: 3 }); }
  else { const [a, b] = P.at('under'); o += A(a - 52, b + 6, a - 4, b + 6, { c: COLD, w: 3 }) + A(a + 12, b + 4, a + 26, b - 34, { c: WARM, w: 3 }); }
  if (title) o += panelName(50, 16, title);
  return { g: o, h, P };
};
const c2Front = () => {
  const a = frontFig('warm', 236, { title: '온난 전선' }), b = frontFig('cold', 236, { title: '한랭 전선' });
  return svg(480, r1(a.h + 4), a.g + `<g transform="translate(244 0)">${b.g}</g>`);
};

// ── 가시·적외 영상
export const satPair = (marks, r = 9.5) => {
  const w = 232;
  const panel = (x, name, t) => {
    const M = satImg(name, x, 20, w);
    let o = M.g + T(x + w / 2, 14, t, { size: 13, halo: '' });
    if (marks) for (const [m, lon, lat, dx, dy] of marks) { const [px, py] = M.p(lon, lat); o += circ(px, py, 15, 'none', 'stroke="#ffe14a" stroke-width="2" stroke-dasharray="4 2"') + tag(px + dx, py + dy, m, { r, size: 13, fill: '#fff8c4' }); }
    return o;
  };
  return svg(480, r1(regionH(w) + 24), panel(0, 'satVis', '가시 영상') + panel(248, 'satIR', '적외 영상'));
};
export const MARKS = [['㉠', 136.2, 40.3, 4, -25], ['㉡', 124.3, 29.4, -24, 12], ['㉢', 119.2, 32.6, -20, -18]];
const c2Sat = () => satPair();

// ── 태풍 단면(3D)
export const tyFig = (w, names = true, marks = null) => {
  const h = imgH('ty-cut', w), P = fit('ty-cut', 0, 18, w, h);
  let o = P.g;
  if (marks) for (const [t, a, dy = 0, dx = 0] of marks) { const [x, y] = P.at(a); o += tag(x + dx, y + dy, t, { r: 13.5, size: 14 }); }
  if (names) {
    const [ex, ey] = P.at('eye'), [wx, wy] = P.at('wallR'), [bx, by] = P.at('band'), [il, iy] = P.at('inL'), [ir] = P.at('inR'), [ol, oy] = P.at('outL'), [or] = P.at('outR');
    o += label(ex, ey - 8, '태풍의 눈') + A(ex, ey + 2, ex, ey + 38, { c: COLD, w: 2.6 });
    o += lead(wx + 30, 12, wx + 2, wy - 20) + label(wx + 36, 14, '눈벽', { anchor: 'start' }) + label(bx + 2, by + 4, '나선 구름띠', { size: 12 });
    o += A(il - 6, iy, il + 42, iy, { c: WARM, w: 3 }) + A(ir + 6, iy, ir - 42, iy, { c: WARM, w: 3 });
    o += A(ol + 36, oy + 6, ol - 8, oy + 10, { c: NAVY, w: 2.4 }) + A(or - 36, oy + 6, or + 8, oy + 10, { c: NAVY, w: 2.4 });
  }
  return { g: o, h: h + 18, P };
};
const c2Ty = () => { const a = tyFig(480); return svg(480, r1(a.h + 2), a.g); };

// ── 북쪽으로 가는 태풍의 위험·안전 반원(위에서 본 모습)
const c2Half = () => {
  const cx = 170, cy = 118, R = 88;
  let o = path(`M${cx} ${cy - R}A${R} ${R} 0 0 1 ${cx} ${cy + R}Z`, { fill: '#fbdcd4', c: '#c92f27', w: 1.4 }) + path(`M${cx} ${cy - R}A${R} ${R} 0 0 0 ${cx} ${cy + R}Z`, { fill: '#dce9fa', c: '#1f56ad', w: 1.4 });
  for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2 + Math.PI / 4, r = 58; const a0 = t - 0.45, a1 = t + 0.45; o += path(`M${r1(cx + r * Math.cos(a0))} ${r1(cy - r * Math.sin(a0))}A${r} ${r} 0 0 0 ${r1(cx + r * Math.cos(a1))} ${r1(cy - r * Math.sin(a1))}`, { c: NAVY, w: 2.6 }); const ex = cx + r * Math.cos(a1), ey = cy - r * Math.sin(a1); o += A(ex + Math.sin(a1) * 3, ey + Math.cos(a1) * 3, ex - Math.sin(a1) * 9, ey - Math.cos(a1) * 9, { c: NAVY, w: 2.4, head: 9 }); }
  o += circ(cx, cy, 9, '#fff', `stroke="${C.ink}" stroke-width="1.4"`);
  o += A(cx, cy - R - 4, cx, cy - R - 26, { c: C.ink, w: 4, head: 12 }) + label(cx + 10, cy - R - 14, '태풍의 진행 방향', { anchor: 'start' });
  o += label(cx + 46, cy + 6, '위험', { fill: WARM, size: 14 }) + label(cx + 46, cy + 23, '반원', { fill: WARM, size: 14 }) + label(cx - 46, cy + 6, '안전', { fill: COLD, size: 14 }) + label(cx - 46, cy + 23, '반원', { fill: COLD, size: 14 });
  o += A(cx + R + 22, cy + 24, cx + R + 22, cy - 34, { c: WARM, w: 3 }) + label(cx + R + 30, cy - 4, ['회전'][0], { anchor: 'start', size: 12 }) + label(cx + R + 30, cy + 11, '+ 이동', { anchor: 'start', size: 12 });
  o += A(cx - R - 22, cy - 24, cx - R - 22, cy + 8, { c: COLD, w: 3 }) + label(cx - R - 30, cy - 10, '회전', { anchor: 'end', size: 12 }) + label(cx - R - 30, cy + 5, '− 이동', { anchor: 'end', size: 12 });
  return svg(340, 214, o);
};

// ── 뇌우의 세 단계(3D)
export const cells = (list) => {
  const w = 150, gap = 15, H = w * SHOTS['cell-grow'].h / SHOTS['cell-grow'].w;
  let o = '';
  list.forEach(([name, t, air], i) => {
    const x = i * (w + gap), P = put(name, x + w / 2, 4 + SHOTS[name].at.c[1] * SHOTS[name].h * w / SHOTS['cell-grow'].w + (H - SHOTS[name].h * w / SHOTS['cell-grow'].w), w / SHOTS['cell-grow'].w);
    o += P.g;
    const y = H * 0.68;
    if (air === 'up') o += A(x + 24, y + 22, x + 24, y - 22, { c: WARM, w: 4, head: 11 }) + A(x + w - 24, y + 22, x + w - 24, y - 22, { c: WARM, w: 4, head: 11 });
    if (air === 'both') o += A(x + 18, y + 22, x + 18, y - 22, { c: WARM, w: 4, head: 11 }) + A(x + w - 18, y - 22, x + w - 18, y + 22, { c: COLD, w: 4, head: 11 });
    if (air === 'down') o += A(x + 22, y - 22, x + 22, y + 22, { c: COLD, w: 4, head: 11 }) + A(x + w - 22, y - 22, x + w - 22, y + 22, { c: COLD, w: 4, head: 11 });
    o += T(x + w / 2, H + 22, t, { size: 13, halo: '' });
  });
  return svg(480, r1(H + 30), o);
};
const c2Cell = () => cells([['cell-grow', '적운 단계', 'up'], ['cell-mature', '성숙 단계', 'both'], ['cell-old', '소멸 단계', 'down']]);

// ── 겨울 눈구름(3D)
export const snowFig = (w = 480) => {
  const h = imgH('snow-sea', w), P = fit('snow-sea', 0, 14, w, h);
  let o = P.g;
  const [w1x, w1y] = P.at('w1'), [w2x, w2y] = P.at('w2'), [w3x] = P.at('w3'), [lx, ly] = P.at('land'), [sx, sy] = P.at('sea'), [mx, my] = P.at('mount');
  o += wind(w1x - 8, w1y, w1x + 44, w1y, 14) + label(w1x + 6, w1y - 16, '차고 건조한', { size: 12 }) + label(w1x + 6, w1y - 2 - 27, '북서풍', { size: 12, fill: COLD });
  for (const dx of [-52, -12, 28]) o += A(sx + dx, sy - 18, sx + dx, sy - 48, { c: WARM, w: 2.6 });
  o += label(sx - 12, sy - 58, '열·수증기', { size: 12, fill: WARM });
  o += label(lx, ly + 4, '대륙', { size: 12 }) + label(sx, sy + 8, '따뜻한 황해', { size: 12, fill: NAVY }) + label(mx - 12, my - 40, '눈', { size: 13, fill: COLD }) + label(w3x, P.at('big')[1] - 12, '눈구름', { size: 12.5 });
  return { g: o, h: h + 18, P };
};
const c2Snow = () => { const a = snowFig(); return svg(480, r1(a.h), a.g); };
const c2Dust = () => {
  const h = imgH('dust', 280), P = fit('dust', 0, 10, 280, h);
  const [wx, wy] = P.at('wind'), [sx, sy] = P.at('sand');
  return svg(280, r1(h + 14), P.g + A(wx, wy + 14, wx, wy - 26, { c: WARM, w: 3 }) + label(wx - 10, wy - 30, '상승 기류', { anchor: 'end', size: 12, fill: WARM }) + label(sx, sy + 20, '건조한 땅', { size: 12 }));
};

// ── 연안 용승(3D)
const c3Up = () => {
  const h = imgH('upwell', 460), P = fit('upwell', 10, 34, 460, h);
  let o = P.g;
  const [wx, wy] = P.at('warm'), [cx, cy] = P.at('cold'), [ux, uy] = P.at('up'), [ox, oy] = P.at('off'), [tx, ty] = P.at('top');
  o += label(wx, wy + 4, '따뜻한 표층 해수', { fill: '#7a2a12' }) + label(cx, cy + 4, '차가운 해수', { fill: '#08304a' });
  o += Q(cx + 70, cy - 4, ux + 6, uy + 14, ux + 34, uy - 30, { c: '#fff', w: 5, head: 13 }) + label(ux - 8, uy + 30, '용승', { size: 14, fill: COLD });
  o += A(ox + 70, oy - 8, ox - 10, oy - 4, { c: NAVY, w: 4, head: 13 }) + label(ox + 40, oy - 20, '표층 해수의 이동(서)', { size: 12.5 });
  const [sx, sy] = [P.at('surf')[0] - 40, 20];
  o += circ(sx, sy, 10, '#fff', `stroke="${C.ink}" stroke-width="1.6"`) + dot(sx, sy, 3.4) + label(sx + 16, sy + 4, '북풍(지면에서 앞으로)', { anchor: 'start' });
  o += label(P.at('land')[0] + 14, P.at('land')[1] - 6, '대륙', { size: 13 });
  return svg(480, r1(h + 40), o);
};

// ── 적도 태평양 단면(3D)
export const ensoFig = (kind, w, title, { words = true } = {}) => {
  const name = 'enso-' + kind, h = imgH(name, w), P = fit(name, 0, 0, w, h);
  let o = P.g;
  const [ex, ey] = P.at('airE'), [ax, ay] = P.at('airW'), mid = (ex + ax) / 2;
  const len = kind === 'elnino' ? 0.28 : kind === 'lanina' ? 0.92 : 0.6, ww = kind === 'elnino' ? 8 : kind === 'lanina' ? 17 : 12;
  o += wind(mid + (ex - ax) * len / 2, ey + 8, mid - (ex - ax) * len / 2, ay + 8, ww);
  if (words) o += label(mid, ey - 4, '무역풍', { size: 12 });
  const [ix, iy] = P.at('indonesia'), [px, py] = P.at('peru');
  if (words) o += label(Math.max(34, ix), h - 6, '서태평양', { size: 12 }) + label(Math.min(w - 34, px), h - 6, '동태평양', { size: 12 });
  if (title) o += panelName(w / 2, 14, title);
  return { g: o, h, P };
};
export const ensoStack = (list, w = 400, opt) => {
  let y = 0, o = '';
  for (const [kind, t] of list) { const a = ensoFig(kind, w, t, opt); o += `<g transform="translate(0 ${r1(y)})">${a.g}</g>`; y += a.h + 8; }
  return svg(w, r1(y), o);
};
const c3Enso = () => ensoStack([['normal', '평상시'], ['elnino', '엘니뇨'], ['lanina', '라니냐']], 340);

// ── 수온 편차와 남방 진동 지수
export const series2 = [0.1, 0.0, -0.4, -0.9, -1.2, -0.8, -0.2, 0.4, 1.1, 1.8, 2.1, 1.4, 0.5, -0.1, -0.5, -0.3, 0.2, 0.8, 1.2, 0.7, 0.1, -0.6, -1.0, -0.5, 0.0];
export const anomaly = ({ x0 = 44, y0 = 16, w = 330, h = 92, vals, ym = 2.5, name, pos = WARM, neg = COLD, ticks = [-2, -1, 0, 1, 2], lines = [], xname = '' }) => {
  const X = i => x0 + i / (vals.length - 1) * w, Y = v => y0 + h / 2 - v / ym * h / 2;
  let g = rect(x0, y0, w, h, '#fff');
  for (const v of ticks) g += line(x0, Y(v), x0 + w, Y(v), { c: v ? '#e8e2d2' : '#8b836f', w: v ? 0.9 : 1.3 }) + TE(x0 - 6, Y(v) + 4, v > 0 ? '+' + v : String(v).replace('-', '−'), { size: 12, w: 600 });
  for (const sgn of [1, -1]) {
    let d = `M${r1(X(0))} ${r1(Y(0))}`;
    vals.forEach((v, i) => { d += `L${r1(X(i))} ${r1(Y(Math.max(0, v * sgn) * sgn))}`; });
    d += `L${r1(X(vals.length - 1))} ${r1(Y(0))}Z`;
    g += path(d, { fill: sgn > 0 ? pos : neg, c: 'none', w: 0 }).replace('/>', ' fill-opacity=".55"/>');
  }
  g += poly(vals.map((v, i) => [X(i), Y(v)]), { c: C.ink, w: 1.4 });
  for (const v of lines) g += line(x0, Y(v), x0 + w, Y(v), { c: '#555', w: 1, dash: '5 3' });
  g += rect(x0, y0, w, h, 'none', `stroke="${C.ink}" stroke-width="1.2"`) + TS(x0, y0 - 6, name, { size: 12.5 });
  if (xname) g += TE(x0 + w, y0 + h + 16, xname, { size: 12 });
  return { g, X, Y };
};
const c3SOI = () => {
  const a = anomaly({ vals: series2, name: '동태평양 수온 편차(℃)', y0: 20, w: 366 }), b = anomaly({ vals: series2.map((v, i) => -v * 0.85 + 0.15 * Math.sin(i * 2.3)), name: '남방 진동 지수', y0: 138, w: 366, xname: '시간 →' });
  let o = a.g + b.g;
  for (const [i, t, c] of [[10, '엘니뇨', WARM], [4, '라니냐', COLD]]) o += line(a.X(i), 20, a.X(i), 230, { c: C.soft, w: 1, dash: '4 3' }) + label(a.X(i), i === 4 ? 36 : 106, t, { fill: c, size: 12 });
  return svg(420, 252, o);
};

// ── 공전 궤도와 자전축
export const orbit = ({ x = 0, lean = -1, season = true, title = '' } = {}) => {
  const cx = x + 165, cy = 92, rx = 112, ry = 52, sx = cx - 16;
  let o = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#8b836f" stroke-width="1.3" stroke-dasharray="5 4"/>`;
  o += circ(sx, cy, 17, '#ffcf3f', 'stroke="#c98a10" stroke-width="1.5"') + T(sx, cy + 4, '태양', { size: 12, halo: '' });
  const earth = (px, sunRight) => {
    const tilt = lean * 0.42; // 위쪽이 왼쪽(−) 또는 오른쪽(+)으로 기운다
    const nx = Math.sin(tilt), ny = -Math.cos(tilt);
    let e = circ(px, cy, 17, '#2f79c4', 'stroke="#1d4f86" stroke-width="1.2"');
    e += path(sunRight ? `M${px} ${cy - 17}A17 17 0 0 0 ${px} ${cy + 17}Z` : `M${px} ${cy - 17}A17 17 0 0 1 ${px} ${cy + 17}Z`, { fill: '#16345c', c: 'none', w: 0 }).replace('/>', ' fill-opacity=".62"/>');
    e += line(px - nx * 29, cy - ny * 29, px + nx * 29, cy + ny * 29, { c: C.ink, w: 1.8 }) + T(px + nx * 38, cy + ny * 38 + 4, 'N', { size: 12.5 });
    e += line(px + ny * 19, cy - nx * 19, px - ny * 19, cy + nx * 19, { c: '#fff', w: 1.2 });
    return e;
  };
  o += earth(cx - rx, true) + earth(cx + rx, false);
  o += T(cx - rx, cy + 62, season ? '근일점(1월)' : '근일점', { size: 12.5, halo: '' }) + T(cx + rx, cy + 62, season ? '원일점(7월)' : '원일점', { size: 12.5, halo: '' });
  if (season) o += T(cx - rx, cy + 79, '북반구 겨울', { size: 12, fill: COLD, halo: '' }) + T(cx + rx, cy + 79, '북반구 여름', { size: 12, fill: WARM, halo: '' });
  if (title) o += panelName(cx, 16, title);
  return o;
};
const c3Orbit = () => svg(330, 178, orbit({ lean: -1 }));

// ── 관측 기온과 모형
export const OBS = [[1850, 0], [1870, 0.02], [1885, -0.08], [1905, -0.12], [1920, 0.0], [1942, 0.24], [1955, 0.18], [1970, 0.16], [1982, 0.36], [1995, 0.6], [2005, 0.85], [2015, 1.1], [2020, 1.2]];
export const NAT = [[1850, 0], [1875, 0.04], [1885, -0.14], [1895, 0.0], [1903, -0.1], [1915, 0.0], [1945, 0.06], [1964, -0.12], [1975, 0.02], [1983, -0.1], [1988, 0.02], [1992, -0.15], [2000, 0.03], [2010, -0.02], [2020, 0.02]];
export const BOTH = [[1850, 0], [1885, -0.1], [1905, -0.08], [1920, 0.02], [1945, 0.2], [1964, 0.08], [1975, 0.22], [1983, 0.3], [1992, 0.38], [2000, 0.72], [2010, 0.92], [2020, 1.18]];
export const obsPlot = ({ w = 390, both = true, natural = true } = {}) => {
  const G = graph({ x0: 46, y0: 180, w: w - 90, h: 150, xlo: 1850, xm: 2020, ylo: -0.5, ym: 1.5, xticks: [], yticks: [-0.5, 0, 0.5, 1, 1.5], yname: '기온 변화(℃)', yfmt: v => String(v).replace('-', '−') });
  const P = l => l.map(([a, b]) => [G.X(a), G.Y(b)]);
  let o = G.g + [1850, 1900, 1950, 2000].map(v => line(G.X(v), 180, G.X(v), 184, { w: 1.1 }) + T(G.X(v), 198, v, { size: 12, w: 600 })).join('') + TE(G.X(2020) + 20, 198, '연도', { size: 12 });
  if (natural) o += poly(P(NAT), { c: BLUE, w: 2.2, dash: '6 3' });
  if (both) o += poly(P(BOTH), { c: WARM, w: 2.2, dash: '2 3' });
  o += poly(P(OBS), { c: C.ink, w: 2.8 });
  const L = [['관측', C.ink, ''], ...(both ? [['자연 + 인위 요인', WARM, '2 3']] : []), ...(natural ? [['자연적 요인만', BLUE, '6 3']] : [])];
  L.forEach(([t, c, d], i) => { o += line(60, 34 + i * 17, 90, 34 + i * 17, { c, w: 2.6, dash: d }) + TS(96, 38 + i * 17, t, { size: 12, fill: c }); });
  return o;
};
const c3Obs = () => svg(390, 216, obsPlot());

// ── 탐구 1: 아르고 플로트의 한 주기
const i1Kit = () => {
  let o = rect(0, 46, 320, 160, '#d8ecf7') + rect(0, 206, 320, 12, '#b59c7c');
  o += path('M0 46q20-6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0', { c: '#2f79c4', w: 2 });
  const flt = (x, y) => rect(x - 6, y - 13, 12, 26, '#f2b91d', `rx="5" stroke="${C.ink}" stroke-width="1.1"`) + line(x, y - 13, x, y - 23, { w: 1.4 });
  o += flt(34, 56) + A(46, 66, 74, 118, { c: NAVY, w: 2.2 }) + flt(84, 130) + A(98, 130, 150, 130, { c: NAVY, w: 2.2, dash: '5 3' }) + flt(164, 130) + A(174, 142, 192, 178, { c: NAVY, w: 2.2 }) + flt(202, 186) + A(212, 176, 262, 70, { c: WARM, w: 3 }) + flt(276, 56);
  o += `<g transform="translate(286 18) rotate(-18)">${rect(-7, -7, 14, 14, '#c99a2a', `stroke="${C.ink}"`)}${rect(-27, -5, 17, 10, '#23477a')}${rect(10, -5, 17, 10, '#23477a')}</g>`;
  o += path('M276 34l6-6l-2 8l7-7', { c: WARM, w: 1.8 });
  o += TS(6, 16, '해수면에서 출발', { size: 12.5 }) + TE(256, 22, '위성으로 전송', { size: 12.5 }) + T(120, 112, '약 1000 m에서 떠다님', { size: 12.5 }) + T(216, 204, '약 2000 m', { size: 12.5 }) + TS(226, 118, '올라오며', { size: 12.5, fill: WARM }) + TS(226, 134, '수온·염분', { size: 12.5, fill: WARM }) + TS(226, 150, '측정', { size: 12.5, fill: WARM });
  o += T(160, 236, '한 주기는 약 10일', { size: 12.5, fill: C.soft });
  return svg(320, 242, o);
};
const i1Prof = () => {
  const G = depthPlot({ x0: 52, y0: 36, w: 220, h: 170, xr: [0, 30], zmax: 1000, xticks: [0, 10, 20, 30], zticks: [0, 200, 500, 1000], xname: '수온(℃)' });
  const z = [0, 50, 100, 200, 500, 1000];
  const a = [28, 27.8, 24, 14.5, 8.5, 5], b = [13, 13, 12.9, 10.5, 7, 4];
  let o = G.curve(a.map((t, i) => [t, z[i]]), WARM) + G.curve(b.map((t, i) => [t, z[i]]), COLD);
  o += a.map((t, i) => dot(G.X(t), G.Y(z[i]), 3, WARM)).join('') + b.map((t, i) => dot(G.X(t), G.Y(z[i]), 3, COLD)).join('');
  o += T(G.X(23), G.Y(230), 'A', { size: 14, fill: WARM }) + T(G.X(13) + 12, G.Y(60), 'B', { size: 14, fill: COLD });
  return svg(300, 232, G.g + o);
};

// ── 탐구 2: 하루 간격의 일기도와 영상
const SEOUL = [['서울', 126.98, 37.57, 7, -5]];
const i2Four = () => {
  const w = 117, h = regionH(w), x = k => k * 121, y = 17, sat = satImg('satIR', x(2), y, w), rad = region(x(3), y, w);
  const [ax, ay] = sat.p(126.98, 37.57), [bx, by] = rad.p(126.98, 37.57);
  return svg(480, r1(h + y + 2), chart(DAY1, x(0), y, w, { stations: SEOUL, values: false }) + chart(DAY2, x(1), y, w, { stations: SEOUL, values: false }) + sat.g + rad.g + radarOn(x(3), y, w)
    + dot(ax, ay, 3, '#ffe14a') + dot(bx, by, 3) + ['(가)', '(나)', '(다)', '(라)'].map((t, k) => T(x(k) + w / 2, 12, t, { size: 12, halo: '' })).join(''));
};
const i3Obs = () => svg(390, 216, obsPlot());

// ── 유형 익히기 그림
const t1Prof = () => {
  const G = depthPlot({ x0: 50, y0: 36, w: 250, h: 160, xr: [0, 30], zmax: 500, xticks: [0, 10, 20, 30], zticks: [0, 100, 200, 300, 400, 500], xname: '수온(℃)' });
  let o = G.curve([[9, 0], [9, 150], [6.5, 220], [4.5, 320], [3, 500]], COLD) + G.curve([[24, 0], [24, 30], [16, 70], [8, 150], [5, 300], [3, 500]], WARM, { dash: '7 3' });
  o += T(G.X(10.5), G.Y(60), '2월', { size: 13, fill: COLD, anchor: 'start' }) + T(G.X(22), G.Y(70), '8월', { size: 13, fill: WARM, anchor: 'start' });
  return svg(330, 222, G.g + o);
};
export const tsPts = (list, opt) => {
  const G = tsPlot({ x0: 46, y0: 224, w: 250, h: 194, ...opt });
  return { G, g: G.g + list.map(([n, s, t, dx = 9, dy = -7]) => dot(G.X(s), G.Y(t), 4.2, WARM) + T(G.X(s) + dx, G.Y(t) + dy, n, { size: 14, fill: C.ink, hw: 4 })).join('') };
};
const t2TS = () => svg(316, 262, tsPts([['A', 34, 20], ['B', 35, 20], ['C', 35, 10], ['D', 34, 10]], { S: [33.5, 35.5], Tr: [0, 25], iso: [23, 24, 25, 26, 27], isoAt: 0.9, sticks: [33.5, 34, 34.5, 35, 35.5], tticks: [0, 5, 10, 15, 20, 25] }).g);
const t4Melt = () => {
  let o = rect(0, 54, 420, 118, '#cfe7f5') + path('M0 172h420v14H0z', { fill: '#b59c7c', c: '#b59c7c' });
  o += path('M290 54l18-30l26 8l24-22l30 20l32-6v30z', { fill: '#f4f8fc', c: '#8aa3b8', w: 1.4 });
  o += path('M290 54h130v30q-40 8-70 0t-60-10z', { fill: '#eaf3fb', c: '#8aa3b8', w: 1 });
  for (const [x, y] of [[292, 44], [272, 52], [252, 58]]) o += path(`M${x} ${y - 8}q7 9 0 13q-7-4 0-13z`, { fill: '#3f9bd8', c: '#1f6aa8', w: 1 });
  o += A(322, 74, 236, 68, { c: '#3f9bd8', w: 3 }) + label(352, 102, '녹은 민물', { fill: '#1f6aa8' });
  o += flow([[16, 72], [80, 66], [150, 68], [204, 78]], { color: WARM, width: 7 }) + label(84, 92, '표층의 난류', { fill: WARM });
  o += flow([[214, 80], [224, 120], [204, 146], [150, 154], [60, 154]], { color: '#1b3f8b', width: 7 }) + label(262, 126, '침강', { fill: '#1b3f8b' }) + label(96, 138, '심층 해류', { fill: '#1b3f8b' });
  o += T(358, 40, '빙하', { size: 13 }) + T(40, 24, '남쪽(저위도)', { size: 12.5, halo: '' }) + T(250, 24, '북대서양 고위도', { size: 12.5, halo: '' });
  return svg(420, 190, o);
};
export const cyclone = (marks) => {
  let o = '';
  for (const [rx, ry] of [[30, 22], [64, 47], [100, 74]]) o += `<ellipse cx="170" cy="78" rx="${rx}" ry="${ry}" fill="none" stroke="#a89f8a" stroke-width="1.1"/>`;
  o += fs([[170, 78], [204, 86], [238, 102], [274, 132]], 'warm') + fs([[170, 78], [156, 104], [132, 134], [96, 166]], 'cold');
  o += T(170, 85, '저', { size: 20, fill: WARM, w: 800 });
  o += marks.map(([t, x, y]) => tag(x, y, t, { r: 11, size: 13.5 })).join('');
  o += A(330, 44, 330, 14, { w: 2 }) + T(330, 58, '북', { size: 12.5 });
  return o;
};
const fs = (pts, kind) => frontSym(pts, kind, { size: 7, gap: 26 });
export const CYC = [['A', 236, 66], ['B', 188, 148], ['C', 92, 104]];
const t5Low = () => svg(350, 182, cyclone(CYC));
const t7Track = () => {
  let o = line(160, 188, 160, 22, { c: NAVY, w: 3, dash: '8 5' }) + A(160, 40, 160, 14, { c: NAVY, w: 3, head: 13 });
  o += circ(160, 128, 34, '#e8eefb', `stroke="${NAVY}" stroke-width="1.4"`) + path('M160 108c16 0 22 16 12 24M160 148c-16 0-22-16-12-24', { c: NAVY, w: 3 }) + circ(160, 128, 6, '#fff', `stroke="${NAVY}" stroke-width="1.6"`);
  o += dot(246, 66, 5) + T(246, 52, 'P', { size: 15 }) + dot(74, 66, 5) + T(74, 52, 'Q', { size: 15 });
  o += label(172, 182, '태풍의 진로', { anchor: 'start' }) + A(296, 158, 296, 128, { w: 2 }) + T(296, 172, '북', { size: 12.5 });
  return svg(320, 194, o);
};
const t8Snow = () => {
  const h = imgH('snow-sea', 300), P = fit('snow-sea', 0, 16, 300, h), [w1x, w1y] = P.at('w1'), [sx, sy] = P.at('sea'), [mx, my] = P.at('mount'), [lx, ly] = P.at('land'), [bx, by] = P.at('big');
  let o = P.g + wind(w1x - 6, w1y, w1x + 30, w1y, 10) + label(w1x + 12, w1y - 14, '북서풍', { fill: COLD });
  for (const dx of [-30, 0, 30]) o += A(sx + dx, sy - 10, sx + dx, sy - 30, { c: WARM, w: 2.2, head: 7 });
  o += label(lx, ly + 16, '대륙') + label(sx, sy + 16, '황해', { fill: NAVY }) + label(mx - 4, my + 46, '서해안') + label(bx - 10, by - 16, '눈구름');
  return svg(300, r1(h + 34), o);
};
export const coast = ({ landRight = true, wind: dir = 'S', title = '' } = {}) => {
  // dir: 바람이 「가는」 쪽
  const lx = landRight ? 190 : 20, sx = landRight ? 20 : 120;
  let o = rect(20, 16, 270, 168, '#cfe7f5', 'rx="6"') + path(landRight ? 'M198 16q-14 40 2 80t-4 88H290V16z' : 'M112 16q14 40-2 80t4 88H20V16z', { fill: '#e6dcb8', c: '#8a7a50', w: 1.6 });
  o += T(landRight ? 248 : 66, 104, '육지', { size: 14 }) + T(landRight ? 70 : 240, 172, '바다', { size: 14, fill: NAVY });
  const xs = landRight ? [70, 130] : [170, 232];
  for (const x of xs) o += dir === 'S' ? wind(x, 46, x, 128, 17) : wind(x, 128, x, 46, 17);
  o += label((xs[0] + xs[1]) / 2, 36, dir === 'S' ? '북풍' : '남풍', { size: 13 });
  o += A(308, 52, 308, 22, { w: 2 }) + T(308, 66, '북', { size: 12.5 });
  return o;
};
const t9Coast = () => svg(322, 192, coast({ landRight: true, wind: 'S' }));
const t10SST = () => {
  const a = anomaly({ vals: [0.1, 0.3, 0.9, 1.6, 2.1, 1.8, 0.9, 0.2, -0.3, -0.8, -1.2, -1.1, -0.6, -0.1, 0.2], name: '동태평양 수온 편차(℃)', y0: 22, h: 108, w: 350, lines: [0.5, -0.5], xname: '시간 →' });
  return svg(410, 152, a.g + tag(a.X(4), a.Y(2.1) + 18, 'A', { r: 10 }) + tag(a.X(10), a.Y(-1.2) + 14, 'B', { r: 10 }));
};
const t12Ice = () => {
  let o = rect(0, 108, 440, 52, '#1d4f78') + path('M0 108h200l-10 18H8z', { fill: '#f4f8fc', c: '#8aa3b8', w: 1.4 });
  o += circ(46, 34, 20, '#ffcf3f', 'stroke="#c98a10" stroke-width="1.5"');
  o += A(72, 40, 116, 104, { c: '#d9870f', w: 4, head: 12 }) + A(128, 104, 168, 46, { c: '#d9870f', w: 4, head: 12 }) + label(196, 38, '많이 반사', { fill: '#a85d16' });
  o += A(246, 28, 298, 104, { c: '#d9870f', w: 4, head: 12 }) + A(310, 104, 326, 82, { c: '#d9870f', w: 2, head: 8 }) + A(302, 112, 326, 146, { c: '#ffb257', w: 4, head: 12 }) + label(364, 84, '적게 반사', { fill: '#a85d16' }) + T(384, 140, '흡수', { size: 13, fill: '#fff', halo: '' });
  o += T(96, 146, '해빙', { size: 13, fill: '#fff', halo: '' }) + T(244, 146, '드러난 바다', { size: 13, fill: '#fff', halo: '' });
  return svg(440, 162, o);
};

// ── 융합 읽기: 태풍이 지난 뒤의 표층 수온
const st1Wake = () => {
  const w = 380, M = region(0, 0, w), P = (a, b) => M.p(a, b);
  const track = [[137, 24], [131, 27], [127, 30.5], [126.5, 34], [129, 37.5], [134, 41]];
  let o = M.g;
  const d = track.map(q => P(...q));
  const off = d.map(([x, y], i) => [x + 9, y + 3]);
  let band = `M${off[0][0]} ${off[0][1]}`;
  for (let i = 1; i < 3; i++) band += `L${off[i][0]} ${off[i][1]}`;
  o += path(band, { c: '#2f79c4', w: 30 }).replace('/>', ' stroke-opacity=".32"/>') + path(band, { c: '#1f56ad', w: 14 }).replace('/>', ' stroke-opacity=".45"/>');
  o += flow(d, { color: NAVY, width: 2.6, dash: '7 4', h: 11 });
  const [ex, ey] = P(128.6, 33);
  o += lead(P(134, 28.6)[0] + 4, P(134, 28.6)[1] + 10, off[1][0] + 6, off[1][1] + 6) + label(P(134, 28.6)[0] + 8, P(134, 28.6)[1] + 14, '수온이 낮아진 띠', { anchor: 'start' });
  o += label(P(135.5, 42.4)[0], P(135.5, 42.4)[1], '태풍의 경로', {});
  return svg(380, r1(regionH(w)), o);
};

export const FIGC = {
  map: cmap, c1Temp, c1Salt, c1TS, c1O2, c1Gyre, c1Deep, c2HL, c2Front, c2Sat, c2Ty, c2Half, c2Cell, c2Snow, c2Dust, c3Up, c3Enso, c3SOI, c3Orbit, c3Obs,
  i1Kit: fitQ(i1Kit, 320), i1Prof: fitQ(i1Prof, 300), i2Four, i3Obs,
  t1Prof: fitQ(t1Prof, 340), t2TS: fitQ(t2TS, 340), t4Melt: fitQ(t4Melt, 340), t5Low: fitQ(t5Low, 340), t7Track: fitQ(t7Track, 340), t8Snow: fitQ(t8Snow, 340), t9Coast: fitQ(t9Coast, 340), t10SST: fitQ(t10SST, 340), t12Ice: fitQ(t12Ice, 340), st1Wake,
};
