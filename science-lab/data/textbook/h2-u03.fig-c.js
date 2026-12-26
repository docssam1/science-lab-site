// 통합과학2 3단원 「과학과 미래 사회」 개념·개념 지도 그림. 물건·생물은 3D(tools/textbook-3d/h2-u03.scenes.js),
// 화살표·이름표·그래프·모형만 SVG. 여기의 도움 함수는 fig-q.js도 함께 쓴다.
import { C, svg, txt, shots } from '../../textbook/figures.js';
import { SHOTS } from './h2-u03.shots.js';

export const put = shots('h2-u03', SHOTS);
export const img = (name, x, y, w, h) => put.fit(name, x, y, w, h);
export const G = '#2f6b4a', OR = '#c8611a', GRID = '#ddd3bd';
export const r1 = v => +v.toFixed(1);
export const L = (x, y, t, o = {}) => txt(r1(x), r1(y), t, { size: 12.5, w: 700, fill: C.ink, ...o });
export const LS = (x, y, t, o = {}) => L(x, y, t, { anchor: 'start', ...o });
export const LE = (x, y, t, o = {}) => L(x, y, t, { anchor: 'end', ...o });
// 그림·선 위에 겹칠 수 있는 글자는 흰 테두리를 두른다.
export const H = s => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3.4" stroke-linejoin="round">${s}</g>`;
export const line = (x1, y1, x2, y2, { c = C.ink, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const rect = (x, y, w, h, fill = 'none', o = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${o}/>`;
export const card = (x, y, w, h, fill = '#fff', stroke = C.line) => rect(x, y, w, h, fill, `rx="9" stroke="${stroke}" stroke-width="1.3"`);
export const dot = (x, y, r = 2.6, c = C.ink, o = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}" ${o}/>`;
export const tri = (x, y, ux, uy, len, half, c) => `<path d="M${r1(x)} ${r1(y)}L${r1(x - ux * len - uy * half)} ${r1(y - uy * len + ux * half)}L${r1(x - ux * len + uy * half)} ${r1(y - uy * len - ux * half)}z" fill="${c}"/>`;
export const A = (x1, y1, x2, y2, { c = C.ink, w = 1.8, dash = '', head = 8 } = {}) => {
  const n = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / n, uy = (y2 - y1) / n;
  return line(x1, y1, x2 - ux * head * 0.8, y2 - uy * head * 0.8, { c, w, dash }) + tri(x2, y2, ux, uy, head, head * 0.52, c);
};
// 휜 화살표: (x1,y1)에서 조절점 (qx,qy)를 지나 (x2,y2)까지
export const Q = (x1, y1, qx, qy, x2, y2, { c = OR, w = 2.2, dash = '', head = 9 } = {}) => {
  const n = Math.hypot(x2 - qx, y2 - qy), ux = (x2 - qx) / n, uy = (y2 - qy) / n;
  return `<path d="M${r1(x1)} ${r1(y1)}Q${r1(qx)} ${r1(qy)} ${r1(x2 - ux * head * 0.7)} ${r1(y2 - uy * head * 0.7)}" stroke="${c}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` + tri(x2, y2, ux, uy, head, head * 0.52, c);
};
// 이름표 선: (x,y)가 물건 위의 점, (tx,ty)가 글자 쪽
export const lead = (x, y, tx, ty) => H(line(x, y, tx, ty, { w: 1 })) + dot(x, y, 2.4, C.ink, 'stroke="#fff" stroke-width="1"');
export const mark = (x, y, t, o = {}) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${o.r || 10.5}" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/>` + L(x, y + (o.r ? o.r * 0.42 : 4.6), t, { size: o.size || 13.5 });
export const path = (pts, { c = C.ink, w = 2, dash = '', fill = 'none' } = {}) => `<path d="M${pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
// 점들을 지나며 넘치지 않는 매끈한 곡선(단조 3차)
export function pchip(pts) {
  const n = pts.length, x = pts.map(p => p[0]), y = pts.map(p => p[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d[i] = (y[i + 1] - y[i]) / (x[i + 1] - x[i]);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  return v => {
    let i = 0; while (i < n - 2 && v > x[i + 1]) i++;
    const h = x[i + 1] - x[i], t = (v - x[i]) / h, t2 = t * t, t3 = t2 * t;
    return y[i] * (2 * t3 - 3 * t2 + 1) + m[i] * h * (t3 - 2 * t2 + t) + y[i + 1] * (-2 * t3 + 3 * t2) + m[i + 1] * h * (t3 - t2);
  };
}
export const curve = (f, a, b, X, Y, o) => path(Array.from({ length: 121 }, (_, i) => { const v = a + (b - a) * i / 120; return [X(v), Y(f(v))]; }), o);
// 그래프 틀. xs·ys는 눈금 간격(0이면 눈금 없음)
export function graph({ w, h, l = 44, r = 14, t = 28, b = 34, xm, ym, x0 = 0, xs = 0, ys = 0, xname, yname, fs = 12.5, grid = true }) {
  const X = v => l + (v - x0) / (xm - x0) * (w - l - r), Y = v => h - b - v / ym * (h - t - b);
  let o = '';
  if (xs) for (let v = x0; v <= xm + 1e-9; v += xs) { if (grid) o += line(X(v), Y(0), X(v), Y(ym), { c: GRID, w: 0.8 }); o += line(X(v), Y(0), X(v), Y(0) + 4) + L(X(v), Y(0) + 17, v, { size: fs, w: 600 }); }
  if (ys) for (let v = ys; v <= ym + 1e-9; v += ys) { if (grid) o += line(X(x0), Y(v), X(xm), Y(v), { c: GRID, w: 0.8 }); o += line(X(x0) - 4, Y(v), X(x0), Y(v)) + LE(X(x0) - 7, Y(v) + 4.5, v, { size: fs, w: 600 }); }
  o += A(X(x0), Y(0), X(xm) + 10, Y(0), { w: 1.4, head: 7 }) + A(X(x0), Y(0), X(x0), Y(ym) - 10, { w: 1.4, head: 7 });
  if (xname) o += LE(w - 2, h - 3, xname, { size: fs });
  if (yname) o += LS(4, 13, yname, { size: fs });
  return { g: o, X, Y };
}

// ── 감염병: 세균과 바이러스
function l1Germs() {
  let o = card(2, 2, 284, 160, '#f4f8f1', '#cfdcc6') + card(292, 2, 186, 160, '#f7f2f8', '#dccfe0');
  o += L(144, 18, '세균', { size: 14.5 }) + L(385, 18, '바이러스', { size: 14.5 });
  const rod = img('germ-rod-cut', 62, 24, 184, 52), coc = img('germ-cocci', 20, 90, 92, 52), spi = img('germ-spiral', 118, 100, 160, 42);
  o += rod.g + coc.g + spi.g;
  const [dx, dy] = rod.at('dna');
  o += lead(dx, dy, 214, 82) + H(L(226, 93, '유전 물질'));
  o += H(L(34, 52, '막대 모양')) + L(66, 156, '둥근 모양') + L(198, 156, '나선 모양');
  const v1 = img('virus-spike', 298, 28, 82, 84), v2 = img('virus-cut', 388, 28, 86, 86);
  o += v1.g + v2.g + L(339, 127, '겉모습', { fill: C.soft }) + L(431, 127, '잘라 본 모습', { fill: C.soft });
  const [gx, gy] = v2.at('genome'), [sx, sy] = v2.at('shell');
  o += lead(gx, gy, 446, 141) + L(448, 155, '유전 물질') + lead(sx, sy, 384, 141) + L(374, 155, '껍질');
  // 크기 견주기: 1 μm = 1000 nm를 같은 자로
  o += LS(4, 182, '크기 견주기');
  o += rect(92, 171, 200, 12, '#8fb67a', `rx="3"`) + LS(300, 182, '세균 약 1 μm(1000 nm)');
  o += rect(92, 191, 20, 12, '#a0649a', `rx="3"`) + LS(120, 202, '바이러스 약 100 nm');
  return svg(480, 208, o);
}
// ── 핵산 검사의 흐름과 항원 검사 키트
function l1Test() {
  let o = LS(4, 14, '핵산 검사', { size: 14, fill: G });
  const sw = img('swab', 2, 24, 100, 68), tb = img('tube-strip', 122, 30, 104, 56), pc = img('pcr', 260, 20, 66, 78);
  o += sw.g + tb.g + pc.g;
  o += card(372, 24, 104, 68);
  const f = pchip([[0, 0.04], [0.35, 0.07], [0.55, 0.4], [0.72, 0.86], [1, 0.95]]);
  o += line(382, 84, 468, 84) + line(382, 84, 382, 32) + curve(f, 0, 1, v => 382 + v * 84, v => 84 - v * 46, { c: G, w: 2.4 });
  o += A(104, 58, 120, 58) + A(232, 58, 252, 58) + A(336, 58, 364, 58);
  o += L(52, 112, '① 시료 뜨기') + L(174, 112, '② 핵산 뽑기') + L(293, 112, '③ 증폭') + L(424, 112, '④ 서열 확인');
  o += line(4, 122, 476, 122, { c: C.line, w: 1, dash: '4 4' });
  o += LS(4, 140, '항원 검사', { size: 14, fill: G });
  const drop = img('kit-drop', 24, 138, 116, 90), kit = img('kit-ct', 220, 128, 72, 102);
  o += drop.g + kit.g + A(160, 184, 204, 184) + H(L(182, 174, '수십 분', { size: 12, fill: C.soft }));
  const [wx, wy] = drop.at('well'); o += lead(wx, wy, 130, 221) + LS(132, 232, '시료 넣는 곳');
  const [cx, cy] = kit.at('cLine'), [tx, ty] = kit.at('tLine');
  o += lead(cx, cy, 318, cy - 6) + LS(322, cy - 2, 'C 대조선: 검사 확인') + lead(tx, ty, 318, ty + 6) + LS(322, ty + 10, 'T 검사선: 항원 확인');
  return svg(480, 236, o);
}
// ── 방역 조치를 한 때와 안 한 때
function l1Trace() {
  const g = graph({ w: 480, h: 170, l: 30, r: 18, t: 24, b: 26, xm: 1, ym: 1, xname: '날짜', yname: '하루 새 환자 수' });
  const none = pchip([[0, 0.03], [0.14, 0.1], [0.28, 0.27], [0.4, 0.72], [0.49, 0.96], [0.58, 0.76], [0.7, 0.32], [0.84, 0.1], [1, 0.04]]);
  const act = pchip([[0, 0.03], [0.14, 0.1], [0.28, 0.27], [0.42, 0.37], [0.56, 0.43], [0.66, 0.45], [0.8, 0.36], [1, 0.17]]);
  const mx = 0.28;
  let o = g.g + line(g.X(mx), g.Y(0), g.X(mx), g.Y(0.86), { c: C.soft, w: 1.3, dash: '5 4' }) + L(g.X(mx), g.Y(0.9), '조치 시작', { fill: C.soft });
  o += curve(none, 0, 1, g.X, g.Y, { c: C.n, w: 2.8 }) + curve(act, mx, 1, g.X, g.Y, { c: C.s, w: 2.8 }) + curve(none, 0, mx, g.X, g.Y, { c: C.ink, w: 2.8 });
  o += H(LS(g.X(0.57), g.Y(0.88), '조치를 하지 않았을 때', { fill: C.nd })) + H(LS(g.X(0.73), g.Y(0.53), '조치를 했을 때', { fill: C.sd }));
  return svg(480, 170, o);
}
// ── 데이터가 쓰이기까지
function l2Flow() {
  let o = '';
  const w = img('watch', 4, 26, 62, 56), s = img('sensor-open', 56, 22, 52, 60), sv = img('server', 136, 14, 98, 72);
  o += w.g + s.g + sv.g;
  o += card(262, 18, 92, 66);
  [18, 26, 22, 36, 42].forEach((h, i) => { o += rect(272 + i * 15, 74 - h, 9, h, '#a9c3b4', `rx="1.5"`); });
  o += path([[276, 56], [291, 50], [306, 51], [321, 37], [336, 30]], { c: OR, w: 2.4 }) + [[276, 56], [291, 50], [306, 51], [321, 37], [336, 30]].map(p => dot(...p, 2.6, OR)).join('');
  const ph = put.fit('phone', 390, 4, 76, 94); o += ph.g;
  // 휴대 전화 화면 속 지도와 알림
  const [px, py] = ph.at('screen');
  o += rect(px - 17, py - 27, 34, 54, '#eef4ea', `rx="3"`) + path([[px - 17, py - 6], [px - 2, py - 10], [px + 17, py + 4]], { c: '#c9bda2', w: 4 }) + path([[px - 6, py - 27], [px - 2, py - 10], [px + 3, py + 27]], { c: '#c9bda2', w: 4 }) + path([[px - 2, py - 10], [px + 17, py + 4]], { c: C.n, w: 4 });
  o += tri(px + 7, py - 8, 0, -1, 15, 8.5, '#e5a100') + L(px + 7, py - 10, '!', { size: 11, fill: '#fff' });
  o += A(112, 50, 134, 50) + A(238, 50, 258, 50) + A(360, 50, 384, 50);
  o += L(55, 112, '① 수집', { size: 14 }) + L(185, 112, '② 저장', { size: 14 }) + L(308, 112, '③ 분석', { size: 14 }) + L(428, 112, '④ 활용', { size: 14 });
  o += L(55, 129, '센서·손목시계', { fill: C.soft }) + L(185, 129, '서버', { fill: C.soft }) + L(308, 129, '경향과 규칙', { fill: C.soft }) + L(428, 129, '지도·알림', { fill: C.soft });
  return svg(480, 134, o);
}
// ── 전체와 뽑아 모은 자료
const P1 = '#2f6b4a', P2 = '#d9822b';
function l2Bias() {
  let o = card(4, 4, 196, 118, '#fbf9f4') + card(302, 24, 174, 78, '#fbf9f4');
  for (let i = 0; i < 60; i++) {
    const cx = 20 + (i % 10) * 18.2 + ((i * 7) % 5) - 2, cy = 19 + Math.floor(i / 10) * 17.6 + ((i * 11) % 5) - 2;
    o += dot(cx, cy, 5.6, ((i * 37 + 11) % 60) < 30 ? P1 : P2);
  }
  for (let i = 0; i < 12; i++) o += dot(324 + (i % 6) * 26, 48 + Math.floor(i / 6) * 30, 7, i === 8 ? P2 : P1);
  o += A(208, 63, 294, 63, { w: 2.4, head: 11 }) + L(251, 52, '뽑기', { size: 14 });
  o += L(102, 139, '전체') + L(389, 139, '뽑아 모은 자료');
  o += dot(218, 94, 5.6, P1) + LS(229, 98, '집단 ①') + dot(218, 112, 5.6, P2) + LS(229, 116, '집단 ②');
  return svg(480, 144, o);
}
// ── 사물인터넷 농장
function l2Farm() {
  let o = '';
  const f = put.fit('farm-water', 96, 2, 288, 182); o += f.g;
  const [sx, sy] = f.at('sensor'), [rx, ry] = f.at('repeater'), [px, py] = f.at('phone'), [vx, vy] = f.at('valve');
  o += Q(sx + 4, sy - 12, sx + 10, ry - 8, rx - 13, ry, { w: 2.6 }) + Q(rx + 8, ry + 14, px - 30, ry + 26, px - 8, py + 7, { w: 2.6 }) + Q(px - 6, py + 18, px - 28, py + 22, vx - 3, vy - 9, { w: 2.6 });
  o += lead(sx - 8, sy, 92, sy - 6) + LE(88, sy - 8, '① 흙 센서') + LE(88, sy + 9, '수분을 잰다', { fill: C.soft });
  o += lead(rx + 6, ry - 10, 388, 15) + LS(392, 18, '② 통신 장치') + LS(392, 35, '값을 전한다', { fill: C.soft });
  o += lead(px + 2, py + 9, 388, py + 6) + LS(392, py + 8, '③ 판단 기기') + LS(392, py + 25, '기준과 견준다', { fill: C.soft });
  o += lead(vx + 6, vy, 388, vy + 28) + LS(392, vy + 30, '④ 물 밸브') + LS(392, vy + 47, '열어 물 주기', { fill: C.soft });
  return svg(480, 186, o);
}
// ── 논증의 짜임
function l3Arg() {
  const box = (x, y, w, t, s, fill, stroke) => card(x, y, w, 48, fill, stroke) + L(x + w / 2, y + 21, t, { size: 15 }) + L(x + w / 2, y + 39, s, { size: 12, w: 600, fill: C.soft });
  let o = box(6, 20, 128, '근거', '자료와 사실', '#eef4fb', '#b9cde6') + box(198, 20, 128, '주장', '내가 내세우는 것', '#eef6f0', '#a9c9b4');
  o += box(96, 98, 140, '까닭', '근거가 왜 뒷받침하나', '#fbf6e8', '#e0cd9c');
  o += A(136, 44, 196, 44, { w: 2.2 }) + line(166, 98, 166, 48, { w: 1.4, dash: '4 3' }) + dot(166, 44, 3.4);
  o += box(372, 20, 102, '반론', '반대 의견', '#fbeeea', '#e3bcb0') + box(372, 98, 102, '반박', '반론에 대답', '#eef6f0', '#a9c9b4');
  o += A(370, 44, 328, 44, { c: C.nd, w: 2.2 }) + A(423, 96, 423, 70, { c: G, w: 2.2 });
  return svg(480, 150, o);
}
// ── 연구의 흐름에서 지킬 것
function l3Ethics() {
  const S = [['계획', '동의 받기'], ['자료 모으기', '정직하게 기록'], ['분석', '값을 고치지 않기'], ['발표', '출처 밝히기']];
  let o = '';
  S.forEach(([t, s], i) => {
    const x = 4 + i * 122;
    o += card(x, 6, 106, 80, '#fff', '#a9c9b4') + rect(x, 6, 106, 32, '#e7f1ea', 'rx="9"') + L(x + 53, 27, t, { size: 14.5 }) + L(x + 53, 66, s, { size: 12.5 });
    if (i < 3) o += A(x + 108, 46, x + 120, 46, { w: 2, head: 7 });
  });
  return svg(480, 92, o);
}
// ── 개념 지도(채움 / 빈칸 / 교사용 답)
function map({ blank = false, answer = false } = {}) {
  let o = card(160, 4, 160, 34, '#2f6b4a', '#2f6b4a') + L(240, 26, '과학과 미래 사회', { size: 15, fill: '#fff' });
  const gap = (k, word, x, y, w = 60) => blank
    ? rect(x, y - 13, w, 18, '#fff', `rx="4" stroke="${C.ink}" stroke-width="1.1"`) + (answer ? L(x + w / 2, y, word, { fill: '#c0392b' }) : L(x + w / 2, y, k))
    : L(x + w / 2, y, word, { fill: G, w: 800 });
  const col = (x, head, fill, stroke) => path([[240, 38], [240, 50], [x + 74, 50], [x + 74, 62]], { c: C.line, w: 1.6 }) + card(x + 8, 62, 132, 28, fill, stroke) + L(x + 74, 81, head, { size: 13.5 }) + rect(x, 96, 148, 86, '#fff', `rx="9" stroke="${stroke}" stroke-width="1.2"`);
  o += col(6, '감염병', '#eef6f0', '#a9c9b4') + col(166, '빅데이터·인공지능', '#eef4fb', '#b9cde6') + col(326, '과학 윤리', '#fbf6e8', '#e0cd9c');
  const row = i => 118 + i * 26;
  o += LS(16, row(0), '진단:') + gap('㉠', '핵산', 50, row(0)) + LS(114, row(0), '증폭') + LS(16, row(1), '추적: 접촉자·유전체') + LS(16, row(2), '예방: 감염 경로·백신');
  o += LS(176, row(0), '표본:') + gap('㉡', '치우침', 210, row(0)) + LS(176, row(1), '로봇: 감지→판단→동작') + LS(176, row(2), '사물인터넷: 통신·조절');
  o += LS(336, row(0), '논증:') + gap('㉢', '근거', 372, row(0), 50) + LS(426, row(0), '→ 주장') + LS(336, row(1), '연구 윤리: 정직·동의') + LS(336, row(2), '이용 윤리: 존중·확인');
  return svg(480, 186, o);
}

// ── 생활 속 과학: 손 씻기
function l1Wash() {
  return svg(200, 156, img('handwash', 0, 0, 200, 156).g);
}

export const FIGC = { l1Wash, l1Germs, l1Test, l1Trace, l2Flow, l2Bias, l2Farm, l3Arg, l3Ethics, map };
