// earth-u03 수능형 문제. 자료 해석 형식으로 새로 만든 문항(기출 아님).
import { C, svg, fitQ, r1, T, TS, TE, line, poly, path, rect, circ, dot, A, graph, dim, RED, BLUE, GRN, PI, PURPLE, earthBall, curve, spectrum, SPEC, hr, MS, band, blob } from './earth-u03.fig-lib.js';

const tb = (head, ...rows) => ({ head, rows });
const Q = '이에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은?';
const K1 = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], K3 = ['ㄱ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], G1 = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
const L = (x, y, t, o = {}) => T(x, y, t, { size: 12.5, hw: 4, ...o });

// 1. 일식 때 두 곳에서 태양이 가려진 비율
const mk1 = () => {
  const G = graph({ x0: 46, y0: 168, w: 270, h: 132, xlo: 9, xm: 12, ym: 110, xticks: [9, 10, 11, 12], yticks: [0, 50, 100], xfmt: v => `${v}시`, xname: '시각', yname: '태양 지름이 가려진 비율(%)' });
  const hump = (a, m, b, h) => t => t <= a || t >= b ? 0 : t < m ? h * Math.sin((t - a) / (m - a) * PI / 2) ** 1.2 : h * Math.sin((b - t) / (b - m) * PI / 2) ** 1.2;
  const o = G.g + curve(G, hump(9.05, 10.2, 11.45, 100), 9, 12, RED, { n: 300 }) + curve(G, hump(9.35, 10.55, 11.85, 60), 9, 12, BLUE, { n: 300, dash: '7 4' });
  return svg(356, 214, o + L(G.X(9.75), G.Y(96), 'X', { size: 14, fill: '#B9352E' }) + L(G.X(11.2), G.Y(52), 'Y', { size: 14, fill: '#205FA6' }));
};
// 2. 금성의 겉보기 지름 변화
const mk2 = () => {
  const G = graph({ x0: 46, y0: 168, w: 270, h: 132, xm: 20, ym: 70, xticks: [], yticks: [0, 20, 40, 60], xname: '시간', yname: '금성의 겉보기 지름(″)' });
  const f = t => 10 + 50 / (1 + ((t - 10) / 2.6) ** 2);
  const o = G.g + curve(G, f, 0, 20, PURPLE, { n: 300 }) + line(G.X(10), 168, G.X(10), G.Y(60), { c: C.soft, w: 1, dash: '4 3' }) + L(G.X(10), 183, 'T', { size: 14 });
  return svg(356, 206, o);
};
// 4. 세 별의 스펙트럼
const mk4 = () => {
  let o = '';
  [['(가)', SPEC.O], ['(나)', SPEC.K], ['(다)', SPEC.A]].forEach(([n, s], i) => { const y = 8 + i * 34; o += TE(38, y + 16, n, { size: 13.5 }) + spectrum(44, y, 290, 22, s); });
  for (const nm of [400, 500, 600, 700]) { const x = 44 + (nm - 380) / 340 * 290; o += line(x, 108, x, 113, { w: 1 }) + T(x, 127, `${nm}`, { size: 12, w: 600 }); }
  return svg(370, 134, o + TE(366, 127, 'nm', { size: 12 }));
};
// 5. 세 성단의 H-R도
const mk5 = () => {
  const G = hr({ x0: 52, y0: 236, w: 290, h: 190, Lmin: -3, Lmax: 5, yt: [-2, 0, 2, 4], spectral: false });
  let o = G.g + poly(MS.map(([t, l]) => [G.X(t), G.Y(Math.max(-3, Math.min(5, l)))]), { c: C.line, w: 1.2, dash: '4 3' });
  const tt = lv => { const i = MS.findIndex(([, l]) => l <= lv), a = MS[i - 1], b = MS[i], u = (lv - a[1]) / (b[1] - a[1]); return a[0] * (b[0] / a[0]) ** u; };
  for (const [lv, c, g, n, dx, dy] of [[3.0, RED, [[9000, 3.7], [4000, 4.0]], 'A', 4, -10], [1.0, GRN, [[6500, 1.3], [5000, 1.3], [3800, 2.5]], 'B', 2, -11], [0.0, BLUE, [[5200, 0.35], [4700, 0.5], [3600, 1.6]], 'C', 14, 18]]) {
    const t = tt(lv);
    o += poly([...g.slice().reverse().map(([a, l]) => [G.X(a), G.Y(l)]), [G.X(t), G.Y(lv)]], { c, w: 3 });
    o += poly([[t, lv], ...MS.filter(([, l]) => l < lv && l > -3)].map(([a, l]) => [G.X(a), G.Y(l)]), { c, w: 3 });
    o += circ(G.X(t), G.Y(lv), 4.5, '#fff', `stroke="${c}" stroke-width="2.4"`) + L(G.X(t) - 16 + (dx > 10 ? 30 : 0), G.Y(lv) + dy + 8, n, { size: 14, fill: c });
  }
  return svg(G.W, G.H, o);
};
// 6. 질량에 따른 진화 흐름
const mk6 = () => {
  const b = (x, y, t, w = 92) => rect(x - w / 2, y - 14, w, 28, '#fff', `rx="7" stroke="${C.ink}" stroke-width="1.2"`) + T(x, y + 5, t, { size: 13, halo: '' });
  const ar = (x1, y1, x2, y2) => A(x1, y1, x2, y2, { w: 1.6, head: 8 });
  let o = b(84, 20, '원시별') + b(216, 20, '주계열성') + ar(131, 20, 168, 20);
  o += ar(196, 35, 100, 76) + ar(216, 35, 216, 76) + L(78, 57, '태양 정도') + L(256, 57, '큰 질량');
  for (const [x, list] of [[84, ['(가)', '(나)', '백색 왜성']], [216, ['초거성', '초신성', '(다)']]]) list.forEach((t, i) => { o += b(x, 92 + i * 48, t) + (i ? ar(x, 92 + i * 48 - 33, x, 92 + i * 48 - 16) : ''); });
  return svg(300, 204, o);
};
// 8. 퀘이사의 밝기 변화
const mk8 = () => {
  const G = graph({ x0: 46, y0: 168, w: 270, h: 132, xm: 90, ym: 2.2, xticks: [0, 30, 60, 90], yticks: [], grid: false, xname: '시간(일)', yname: '상대 밝기' });
  const f = t => 1.1 + 0.6 * Math.exp(-(((t - 44) / 12) ** 2)) + 0.06 * Math.sin(t / 3.1) + 0.03 * Math.sin(t / 1.3);
  return svg(356, 214, G.g + curve(G, f, 0, 90, PURPLE, { n: 400, w: 2.4 }) + dim(G.X(29), G.Y(2.0), G.X(59), G.Y(2.0), '약 30일'));
};
// 9. 한 직선 위의 세 은하
const mk9 = () => {
  const gal = (x, t) => `<ellipse cx="${x}" cy="56" rx="19" ry="9" transform="rotate(-18 ${x} 56)" fill="#8fa8e0" stroke="${C.ink}" stroke-width="1"/>` + circ(x, 56, 4, '#fff3c0') + T(x, 34, t, { size: 13.5 });
  let o = line(20, 56, 350, 56, { c: C.line, w: 1.4, dash: '5 4' }) + gal(44, 'B') + gal(226, '우리은하') + gal(317, 'A');
  o += dim(44, 92, 226, 92, '200 Mpc') + dim(226, 92, 317, 92, '100 Mpc');
  return svg(360, 110, o);
};
// 10. 팽창 방식에 따른 우주의 크기
const mk10 = () => {
  const G = graph({ x0: 40, y0: 180, w: 280, h: 148, xlo: -3.5, xm: 11.5, ym: 6.4, xticks: [], yticks: [], grid: false, xname: '시간', yname: '우주의 크기' });
  const a = t => t < 0 ? NaN : 0.5 * t, b = t => 5 * Math.pow(Math.max(0, t - 10 / 3) / (20 / 3), 2 / 3), c = t => { const u = Math.max(0, t + 3); return 0.474 * Math.pow(u, 2 / 3) + 0.01408 * u * u; };
  let o = G.g + curve(G, a, 0, 11, C.soft, { dash: '7 4' }) + curve(G, b, 10 / 3, 11, BLUE, { n: 400 }) + curve(G, c, -3, 11, RED, { n: 400 });
  o += line(G.X(10), 180, G.X(10), G.Y(5), { c: C.ink, w: 1, dash: '3 3' }) + L(G.X(10), 195, '현재') + circ(G.X(10), G.Y(5), 4, C.ink);
  o += L(G.X(1.9), G.Y(0.4), 'A', { size: 14, fill: C.soft }) + L(G.X(5.3), G.Y(2.2) + 2, 'B', { size: 14, fill: '#205FA6' }) + L(G.X(-1.2), G.Y(1.45) - 4, 'C', { size: 14, fill: '#B9352E' });
  return svg(346, 218, o);
};
// 11. 서로 반대쪽에서 오는 배경 복사
const mk11 = () => {
  const cx = 180, cy = 104;
  let o = circ(cx, cy, 90, '#f1ecfa', `stroke="${PURPLE}" stroke-width="1.6" stroke-dasharray="6 4"`) + earthBall(cx, cy, 12, { night: '' }) + L(cx, cy + 28, '관측자');
  o += dot(cx - 90, cy, 6, RED) + dot(cx + 90, cy, 6, RED) + A(cx - 82, cy, cx - 18, cy, { c: PURPLE, w: 2.4 }) + A(cx + 82, cy, cx + 18, cy, { c: PURPLE, w: 2.4 });
  o += L(cx - 108, cy + 5, 'P', { size: 15 }) + L(cx + 108, cy + 5, 'Q', { size: 15 });
  o += L(cx - 118, cy + 26, '2.73 K') + L(cx + 118, cy + 26, '2.73 K');
  return svg(360, 206, o);
};
// 12. 우주의 성분
const mk12 = () => {
  const cx = 90, cy = 102, r = 80;
  const sector = (a0, a1, c) => { const p = a => [cx + r * Math.sin(a), cy - r * Math.cos(a)], [x0, y0] = p(a0), [x1, y1] = p(a1); return path(`M${cx} ${cy}L${r1(x0)} ${r1(y0)}A${r} ${r} 0 ${a1 - a0 > PI ? 1 : 0} 1 ${r1(x1)} ${r1(y1)}z`, { fill: c, c: '#fff', w: 2 }); };
  const u = 2 * PI / 100;
  let o = sector(0, 68 * u, '#cfc4e6') + sector(68 * u, 95 * u, '#bcd4ea') + sector(95 * u, 100 * u, '#f3d79c');
  o += T(cx + 34, cy + 40, 'A', { size: 16, halo: '' }) + T(cx - 45, cy - 22, 'B', { size: 16, halo: '' }) + L(cx - 8, cy - r - 2, 'C', { size: 15 });
  [['#cfc4e6', 'A 약 68%'], ['#bcd4ea', 'B 약 27%'], ['#f3d79c', 'C 약 5%']].forEach(([c, t], i) => { o += rect(196, 54 + i * 30, 15, 15, c, `rx="3" stroke="${C.ink}" stroke-width=".8"`) + TS(217, 66 + i * 30, t, { size: 13.5 }); });
  return svg(300, 192, o);
};

export const FIG = Object.fromEntries(Object.entries({ mk1, mk2, mk4, mk5, mk6, mk8, mk9, mk10, mk11, mk12 }).map(([k, f]) => [k, fitQ(f, 300)]));

export const MOCK = {
  label: '수능형',
  note: '수능 지구과학의 자료 해석 형식으로 새로 만든 문제이다.',
  toc: '자료 해석 12문항',
  items: [
    { ix: ['T01', 'graph', 4, 'core'], q: `그림은 어느 일식 때 위도가 같은 두 지역 X, Y에서 태양의 지름이 가려진 비율을 나타낸 것이다. ${Q}`, fig: 'mk1', w: '96%',
      bogi: ['X는 달의 본그림자가 지나간 곳이다.', 'X는 Y보다 서쪽에 있다.', 'Y에서는 태양의 코로나를 맨눈으로 볼 수 있다.'], choices: K3, a: 1,
      why: 'X는 태양이 모두 가려졌으므로 본그림자가 지나갔다. 달의 그림자는 서에서 동으로 옮겨 가므로 먼저 시작한 X가 서쪽이다.', wrong: ['ㄷ. Y에서는 부분 일식만 일어나 태양의 밝은 부분이 남으므로 코로나를 볼 수 없다.'], wide: true },
    { ix: ['T03', 'graph', 4, 'core'], q: `그림은 금성의 겉보기 지름을 시간에 따라 나타낸 것이다. 시각 T에 겉보기 지름이 가장 크다. ${Q}`, fig: 'mk2', w: '96%',
      bogi: ['T 무렵 금성은 별자리 사이를 동에서 서로 옮겨 간다.', 'T에서 몇 주 지난 뒤 금성은 해 뜨기 전 동쪽 하늘에서 볼 수 있다.', '겉보기 지름이 가장 작은 때 금성은 가느다란 초승 모양이다.'], choices: G1, a: 2,
      why: 'T는 내합이다. 내합 무렵에는 역행하고, 내합을 지나면 태양의 서쪽으로 옮겨 가 새벽 하늘에 보인다.', wrong: ['ㄷ. 가장 작을 때는 외합 부근이어서 보름달에 가까운 모양이다.'], wide: true },
    { ix: ['T05', 'table', 4, 'core'], q: `표는 흑체로 볼 수 있는 세 별 X, Y, Z의 물리량이다. 태양의 λ_{최대}는 500 nm이다. ${Q}`,
      table: tb(['별', 'X', 'Y', 'Z'], ['λ_{최대}(nm)', '250', '500', '1000'], ['광도(태양 = 1)', '16', '1', '16']),
      bogi: ['표면 온도는 X가 Z의 4배이다.', 'X와 Y의 반지름은 같다.', 'Z의 반지름은 Y의 16배이다.'], choices: K3, a: 4,
      why: '온도는 태양의 2배, 1배, [[1/2]]배이다. R ∝ √L / T^{2}이므로 X는 4 ÷ 4 = 1배, Y는 1배, Z는 4 ÷ [[1/4]] = 16배이다.', wrong: [], wide: true },
    { ix: ['T04', 'figure', 3, 'core'], q: `그림은 별 (가)~(다)의 흡수 스펙트럼이다. (가)에는 이온화된 헬륨, (나)에는 이온화된 칼슘과 금속, (다)에는 수소의 흡수선이 두드러진다. ${Q}`, fig: 'mk4', w: '98%',
      bogi: ['표면 온도는 (가)가 가장 높다.', '(다)는 (가)보다 대기 속 수소의 양이 훨씬 많다.', '(나)는 태양보다 표면 온도가 낮다.'], choices: K1, a: 3,
      why: '(가)는 O형, (나)는 K형, (다)는 A형이다. K형의 표면 온도는 태양(약 5800 K)보다 낮다.', wrong: ['ㄴ. 흡수선의 세기 차이는 주로 표면 온도 때문이며 수소의 양은 별마다 비슷하다.'], wide: true },
    { ix: ['T07', 'figure', 4, 'core'], q: `그림은 성단 A, B, C의 별들이 H-R도에서 차지하는 자리를 간추려 나타낸 것이다. ${Q}`, fig: 'mk5', w: '96%',
      bogi: ['나이는 C가 A보다 많다.', '전환점에 있는 별의 질량은 C가 A보다 크다.', 'B의 주계열에는 광도가 태양의 1000배인 별이 남아 있다.'], choices: K1, a: 0,
      why: '전환점이 낮을수록 나이가 많으므로 C가 가장 오래되었다.', wrong: ['ㄴ. 전환점이 낮은 C의 별이 질량이 더 작다.', 'ㄷ. B는 광도가 태양의 10배보다 밝은 별이 이미 주계열을 떠났다.'], wide: true },
    { ix: ['T08', 'figure', 4, 'core'], q: `그림은 질량이 다른 별의 진화 과정이다. ${Q}`, fig: 'mk6', w: '76%',
      bogi: ['(가)는 백색 왜성보다 평균 밀도가 크다.', '(나)의 단계에서 별의 바깥층이 우주로 흩어진다.', '(다)는 중성자별이나 블랙홀이다.'], choices: G1, a: 3,
      why: '(가)는 적색 거성, (나)는 행성상 성운 단계이다. 초신성 뒤에는 중성자별이나 블랙홀이 남는다.', wrong: ['ㄱ. 적색 거성은 매우 크게 부풀어 평균 밀도가 아주 작다.'], wide: true },
    { ix: ['T11', 'table', 3, 'core'], q: `표는 은하 (가)~(다)를 관측한 결과이다. ${Q}`,
      table: tb(['은하', '(가)', '(나)', '(다)'], ['나선팔', '없다', '있다', '없다'], ['모양', '타원 꼴', '원반 꼴', '불규칙'], ['차가운 기체의 비율', '매우 적다', '보통', '많다']),
      bogi: ['(가)의 별은 (다)의 별보다 평균 색이 붉다.', '새 별이 태어나는 비율은 (가)가 (나)보다 높다.', '(나)는 옆에서 보면 원반에 어두운 띠가 보일 수 있다.'], choices: K3, a: 2,
      why: '(가)는 늙고 붉은 별이 많은 타원 은하이고, (나)는 원반에 티끌이 있는 나선 은하이다.', wrong: ['ㄴ. 차가운 기체가 거의 없는 (가)에서는 새 별이 거의 태어나지 않는다.'], wide: true },
    { ix: ['T12', 'graph', 4, 'core'], q: `그림은 어느 퀘이사의 밝기 변화이다. 이 퀘이사의 흡수선과 방출선은 원래 파장의 16%만큼 긴 쪽에서 관측된다. ${Q}`, fig: 'mk8', w: '96%',
      bogi: ['이 천체는 우리은하 밖에 있다.', '밝기가 변하는 영역의 크기는 약 30광일 이하이다.', '빛은 은하 전체의 별들이 고르게 낸다.'], choices: K1, a: 2,
      why: '적색 편이가 매우 커 아주 먼 외부 천체이다. 밝기가 30일 동안 크게 변하려면 빛나는 영역이 빛이 30일 가는 거리보다 작아야 한다.', wrong: ['ㄷ. 지름이 수만 광년인 은하 전체가 30일 만에 함께 밝아질 수는 없다.'], wide: true },
    { ix: ['T13', 'figure', 4, 'core'], q: `그림은 한 직선 위에 있는 우리은하와 은하 A, B이다. 세 은하는 허블-르메트르 법칙(H_{0} = 70 km/s/Mpc)을 따라 멀어지며 고유 운동은 무시한다. ${Q}`, fig: 'mk9', w: '96%',
      bogi: ['우리은하에서 잰 B의 후퇴 속도는 A의 2배이다.', 'A에서 잰 B의 후퇴 속도는 21000 km/s이다.', 'A와 B가 우리은하에서 멀어지므로 우리은하가 팽창의 중심이다.'], choices: K3, a: 1,
      why: '속도는 거리에 비례하므로 200 Mpc의 B는 100 Mpc의 A의 2배이다. A에서 B까지는 300 Mpc이므로 70 × 300 = 21000 km/s이다.', wrong: ['ㄷ. 어느 은하에서 보아도 다른 은하가 멀어지므로 중심의 증거가 아니다.'], wide: true },
    { ix: ['T15', 'graph', 4, 'core'], q: `그림은 현재의 크기와 팽창 속도가 같은 세 가지 우주 A(일정한 속도), B(감속), C(감속하다가 가속)를 나타낸 것이다. ${Q}`, fig: 'mk10', w: '96%',
      bogi: ['B의 나이는 A보다 적다.', 'C는 현재 팽창 속도가 점점 빨라지고 있다.', '먼 Ⅰa형 초신성의 밝기 관측은 B를 지지한다.'], choices: K3, a: 1,
      why: '감속하는 B는 과거에 더 빨리 팽창해 지금 크기에 이르는 시간이 짧다. C는 현재 가속 중이다.', wrong: ['ㄷ. 먼 Ⅰa형 초신성이 예상보다 어두운 것은 가속 팽창(C)을 지지한다.'], wide: true },
    { ix: ['T14', 'figure', 4, 'core'], q: `그림은 서로 반대 방향의 두 곳 P, Q에서 오는 우주 배경 복사이다. P, Q에서 빛이 출발할 때 두 곳은, 급팽창이 없었다면 그때까지 서로 빛을 주고받을 수 없을 만큼 떨어져 있었다. ${Q}`, fig: 'mk11', w: '92%',
      bogi: ['두 곳의 온도가 거의 같은 것은 급팽창이 없는 빅뱅 우주론으로 쉽게 설명된다.', '급팽창 이론에서는 급팽창 전에 두 곳이 서로 영향을 주고받을 수 있었다고 본다.', '급팽창 이론은 우주 공간이 거의 평평한 것도 설명한다.'], choices: K1, a: 4,
      why: '급팽창 전에 아주 작은 영역에 함께 있어 온도가 같아졌다고 설명하며, 크게 늘어나 평평해졌다.', wrong: ['ㄱ. 빛을 주고받은 적이 없다면 온도가 같아질 까닭이 없다(지평선 문제).'], wide: true },
    { ix: ['T15', 'figure', 3, 'core'], q: `그림은 현재 우주를 이루는 성분의 비율이다. A~C는 암흑 물질, 암흑 에너지, 보통 물질 가운데 하나이다. ${Q}`, fig: 'mk12', w: '86%',
      bogi: ['A는 우주의 팽창을 가속시키는 것으로 본다.', 'B는 빛을 내지 않아 중력의 효과로 존재를 알아낸다.', '별과 행성을 이루는 원자는 C에 속한다.'], choices: G1, a: 4,
      why: 'A는 암흑 에너지, B는 암흑 물질, C는 보통 물질이다.', wrong: [], wide: true },
  ],
};
