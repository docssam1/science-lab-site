// 중3-2 3단원 「재해·재난과 안전」 개념 쪽 그림과 개념 지도. 사물·장면은 3D 그림 위에 이름표·화살표만 얹는다.
import { C, svg, txt } from '../../textbook/figures.js';
import { r1, G, GREY, L, LS, LE, img, line, rect, dot, arrow, lead, chip, tri, path, compass, wind, windArea, place, goArrow } from './m32-u03.kit.js';

// ── 01
const l1Spread = () => {
  const cell = (i, name, t) => { const x = (i % 2) * 241, y = Math.floor(i / 2) * 128; return rect(x + 1, y + 1, 236, 122, C.tint, 'rx="7"') + img(name, x + 6, y + 5, 226, 92).g + L(x + 119, y + 115, t, { size: 14 }); };
  return svg(478, 252, cell(0, 'sp-cough', '침방울') + cell(1, 'sp-touch', '만진 물건') + cell(2, 'sp-water', '물·음식') + cell(3, 'sp-mosquito', '모기'));
};
const l1Data = () => {
  const cell = (i, name, t) => { const x = i * 123; return rect(x + 1, 1, 108, 118, C.tint, 'rx="7"') + img(name, x + 5, 6, 100, 82).g + L(x + 55, 108, t, { size: 12.5 }) + (i < 3 ? arrow(x + 110, 60, x + 123, 60, { c: G, w: 2.6 }) : ''); };
  return svg(478, 120, cell(0, 'rain-flood', '자료 모으기') + cell(1, 'data-desk', '분석') + cell(2, 'flood-village', '위험한 곳 찾기') + cell(3, 'st-drain', '점검·경보'));
};

// ── 02
const l2Wind = () => {
  const O = [236, 92], P = [360, 92], Q = [112, 92];
  let o = rect(1, 1, 478, 178, '#f4f1e8', 'rx="8"') + windArea(O[0], O[1], 476, 44, 140);
  for (const y of [24, 160]) for (const x of [48, 200, 352]) o += wind(x, y, x + 62, y);
  o += L(79, 16, '바람', { size: 12, fill: GREY });
  o += place(O, '사고 지점', { dy: 26 });
  o += dot(P[0], P[1], 6, G) + goArrow(P[0], P[1] - 9, P[0], 46) + goArrow(P[0], P[1] + 9, P[0], 138);
  o += dot(Q[0], Q[1], 6, G) + goArrow(Q[0] - 9, Q[1], 40, Q[1]);
  o += LS(P[0] + 12, 74, '바람에', { size: 12 }) + LS(P[0] + 12, 89, '직각으로', { size: 12 }) + L(76, 80, '바람을 거슬러', { size: 12 });
  o += L(76, 132, '불어오는 쪽', { size: 13.5, fill: G }) + L(428, 132, '불어 가는 쪽', { size: 13.5, fill: G });
  return svg(480, 180, o);
};
const l2Wash = () => {
  const a = img('wash-close', 30, 4, 170, 122), b = img('sleeve-other', 280, 4, 170, 122);
  return svg(480, 148, rect(1, 1, 236, 146, C.tint, 'rx="7"') + rect(243, 1, 236, 146, C.tint, 'rx="7"') + a.g + b.g
    + L(119, 141, '흐르는 물에 비누로 30초 이상', { size: 12.5 }) + L(361, 141, '옷소매로 가리고 기침하기', { size: 12.5 }));
};
const l2Frame = () => {
  const k = 26.5;
  const a = img('frame-brace', 36, 2, 186, 150), b = img('frame-iso', 258, 2, 186, 160);
  const shake = (p, y) => arrow(p - 24, y, p + 24, y, { c: C.n, w: 2.4, both: true });
  const br = a.at('brace'), bs = b.at('base');
  let o = a.g + b.g + shake(a.at('table')[0] + 30, 160) + shake(b.at('table')[0] + 30, 170);
  o += lead(br[0], br[1], 46, 40) + LE(70, 24, '대각선', { size: 12.5 }) + LE(70, 39, '보강', { size: 12.5 });
  o += lead(bs[0] - 4, bs[1], 448, bs[1]) + LS(451, bs[1] + 4.5, '받침', { size: 12.5 });
  o += LS(204, 156, '바닥의', { size: 11.5, fill: GREY }) + LS(204, 170, '흔들림', { size: 11.5, fill: GREY });
  return svg(480, 178, o);
};
const l2Force = () => {
  const one = (x0, title, tEnd, peak, fill) => {
    const X = t => x0 + t * 40, Y = f => 138 - f * 24;
    return path([[X(0), Y(0)], [X(tEnd / 2), Y(peak)], [X(tEnd), Y(0)]], { c: G, w: 2.4, fill })
      + arrow(x0, 138, x0 + 196, 138, { w: 1.4 }) + arrow(x0, 138, x0, 18, { w: 1.4 })
      + LE(x0 - 5, 26, '힘', { size: 12.5 }) + LE(x0 + 196, 156, '시간', { size: 12.5 }) + L(x0 + 98, 168, title, { size: 12.5 });
  };
  return svg(480, 172, one(30, '(가) 단단한 곳: 짧은 시간, 큰 힘', 1, 4, '#cfe0d4') + one(270, '(나) 푹신한 곳: 긴 시간, 작은 힘', 4, 1, '#cfe0d4'));
};
const l2Belt = () => {
  const a = img('belt-airbag', 92, 2, 296, 142), b = a.at('belt'), g = a.at('airbag');
  return svg(480, 148, a.g + lead(b[0], b[1], 86, 40) + LE(82, 38, '안전띠', { size: 13.5 }) + lead(g[0] + 4, g[1], 400, 24) + LS(404, 28, '에어백', { size: 13.5 }));
};

// ── 개념 지도: blank면 빈칸 ㉠~㉢, answer면 빨간 답
const map = (o = {}) => {
  const gap = (mark, ans) => o.blank ? (o.answer ? `<tspan fill="${C.n}" font-weight="800">${ans}</tspan>` : `( ${mark} )`) : ans;
  const node = (x, y, w, h, lines, { fill = '#fff', size = 12.5, color = C.ink, weight = 700 } = {}) =>
    rect(x, y, w, h, fill, `rx="8" stroke="${G}" stroke-width="1.3"`) + lines.map((t, i) => txt(x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * (size + 4.5) + size * 0.36, t, { size, w: weight, fill: color })).join('');
  const link = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: '#9db8a8', w: 1.6 });
  let b = link(188, 92, 160, 40) + link(292, 92, 320, 40) + link(240, 108, 240, 134);
  b += node(188, 78, 104, 30, ['재해·재난'], { fill: G, color: '#fff', size: 14, weight: 800 });
  b += node(4, 6, 218, 62, ['자연 재난: 지진, 태풍', `${gap('㉠', '사회')} 재난: 감염병,`, '화학 물질 유출'], { fill: '#f1f6f2' });
  b += node(258, 6, 218, 62, ['대비·대처', `유독 기체: 바람 방향에 ${gap('㉡', '직각')}`, o.blank ? '지진: 탁자 아래로' : '지진: 계단으로 대피'], { fill: '#f1f6f2' });
  b += node(108, 134, 264, 46, ['충돌과 안전', o.blank ? `받는 힘은 멈추는 ${gap('㉢', '시간')}에 따라 다름` : '멈추는 시간을 늘리면 힘이 작아짐'], { fill: '#f1f6f2' });
  return svg(480, 185, b);
};

export const FIGC = { l1Spread, l1Data, l2Wind, l2Wash, l2Frame, l2Force, l2Belt, map };
