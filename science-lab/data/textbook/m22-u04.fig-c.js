// 「별과 우주」 개념 쪽 그림과 문항 그림(fig-q)이 함께 쓰는 도구. 3D 그림 위에 이름표를 얹고, 모형·그래프는 SVG로 셈해 그린다.
import { C, svg, txt } from '../../textbook/figures.js';
import { SHOTS } from './m22-u04.shots.js';

export const INK = C.ink, RED = '#c2372c', GRN = '#1f6b47', SOFT = C.soft;
export const STAR = { blue: '#6f9bf0', white: '#f4f4ee', pale: '#f6eec4', yellow: '#f0cc4a', orange: '#ee9440', red: '#d9553c' };
export const SUN = '#f4c330', EARTH = '#3f7fd0', ORB = '#8d8a84', NIGHT = '#141b30';
export const r1 = v => +(+v).toFixed(1);
export const rnd = n => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
export const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="${o.halo || '#fff'}" stroke-width="3" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 12, w: 700, ...o })}</g>`;
export const N = (x, y, s, o = {}) => txt(r1(x), r1(y), s, { size: 12, w: 700, ...o });
export const L = (x1, y1, x2, y2, { color = INK, w = 1.2, dash = '' } = {}) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${color}" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const P = (d, { color = INK, w = 1.2, fill = 'none', dash = '' } = {}) => `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="${fill}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export const O = (x, y, r, fill = 'none', stroke = INK, w = 1.2) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
export const R = (x, y, w, h, fill, rx = 6, stroke = 'none', sw = 1.2) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
export const A = (x1, y1, x2, y2, color = INK, width = 1.8) => {
  const a = Math.atan2(y2 - y1, x2 - x1), len = Math.hypot(x2 - x1, y2 - y1), h = Math.min(5 + width * 1.6, len * 0.6), s = h * 0.5, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a);
  return L(x1, y1, bx + Math.cos(a), by + Math.sin(a), { color, w: width }) + `<path d="M${r1(x2)} ${r1(y2)}L${r1(bx - s * Math.sin(a))} ${r1(by + s * Math.cos(a))}L${r1(bx + s * Math.sin(a))} ${r1(by - s * Math.cos(a))}z" fill="${color}"/>`;
};
// 지시선: 흰 테두리를 두른 선이라 검은 그림 위에서도 보인다. (x1,y1) 이름표 쪽, (x2,y2) 가리키는 자리
export const lead = (x1, y1, x2, y2) => L(x1, y1, x2, y2, { color: '#fff', w: 3.2 }) + L(x1, y1, x2, y2, { w: 1.1 }) + O(x2, y2, 2.6, INK, '#fff', 1);
export const pos = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
export const arc = (cx, cy, r, a0, a1, o = {}) => { const [x0, y0] = pos(cx, cy, r, a0), [x1, y1] = pos(cx, cy, r, a1); return P(`M${r1(x0)} ${r1(y0)}A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 0 : 1} ${r1(x1)} ${r1(y1)}`, o); };
export const image = (name, x, y, w, h) => `<image href="https://docssam1.github.io/science-lab-assets/textbook/m22-u04/${name}.webp" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"/>`;
// 왼쪽 위 (x, y)에 너비 w로 놓는 3D 그림. at(자리)로 이름표 좌표를 얻는다.
export const pic = (name, x, y, w) => { const s = SHOTS[name], h = w * s.h / s.w; return { g: image(name, x, y, w, h), h, at: a => [r1(x + s.at[a][0] * w), r1(y + s.at[a][1] * h)] }; };
export const sun = (x, y, r) => O(x, y, r, SUN, '#b97a0c', 1.2);
export const earth = (x, y, r = 7) => O(x, y, r, EARTH, '#1d4a80', 1.2);
export const star = (x, y, r = 5, fill = '#f4c330', stroke = INK) => { let d = ''; for (let i = 0; i < 10; i++) { const [a, b] = pos(x, y, i % 2 ? r * 0.45 : r, 90 + i * 36); d += (i ? 'L' : 'M') + r1(a) + ' ' + r1(b); } return `<path d="${d}z" fill="${fill}" stroke="${stroke}" stroke-width=".9"/>`; };

// ── 개념 지도
const map = (o = {}) => {
  const { blank = false, answer = false } = o;
  const mark = (tag, word) => blank ? (answer ? { s: word, red: true } : { s: `${tag}(　　)` }) : { s: word };
  const cols = [
    ['별', [[{ s: '거리: 연주 시차' }], [{ s: '밝기: ' }, mark('㉠', '겉보기')], [{ s: '등급·절대 등급' }], [{ s: '색: 표면 온도' }]]],
    ['우리은하', [[{ s: '모양과 크기' }], [{ s: '성단: 산개·' }, mark('㉡', '구상')], [{ s: '성운: 방출·반사' }], [{ s: '·암흑' }]]],
    ['우주', [[mark('㉢', '팽창'), { s: ' 중' }], [{ s: '은하 사이가' }], [{ s: '서로 멀어진다' }], [{ s: '풍선 모형' }]]],
    ['우주 탐사', [[{ s: '망원경·탐사선' }], [{ s: '탐사 로봇' }], [{ s: '생활 속 기술' }], [{ s: '우주 쓰레기' }]]],
  ];
  let g = R(175, 4, 130, 32, '#1f6b47', 16) + N(240, 25, '별과 우주', { size: 14, w: 800, fill: '#fff' });
  cols.forEach(([h, lines], i) => {
    const x = 4 + i * 119.5, cx = x + 56;
    g += P(`M240 36V48H${cx}V58`, { color: C.line, w: 1.4 });
    g += R(x, 58, 112, 26, '#e9f0e8', 8, GRN) + N(cx, 76, h, { size: 13, w: 800 }) + R(x, 90, 112, 92, '#fffdf8', 8, C.line);
    lines.forEach((parts, j) => {
      const spans = parts.map(p => p.red ? `<tspan fill="${RED}" font-weight="800">${p.s}</tspan>` : p.s).join('');
      g += `<text x="${cx}" y="${110 + j * 20}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${INK}" xml:space="preserve">${spans}</text>`;
    });
  });
  return svg(480, 186, g);
};

// ── 01
const l1Finger = () => { const p = pic('l1Finger', 0, 0, 480), h = p.h;
  return svg(480, r1(h + 24), p.g + N(p.at('left')[0], h + 17, '왼쪽 눈으로 볼 때') + N(p.at('right')[0], h + 17, '오른쪽 눈으로 볼 때')); };

const l1Parallax = () => {
  const S = [170, 138], E1 = [66, 238], E2 = [274, 238], sunP = [170, 238], yb = 34;
  const ext = E => { const t = (E[1] - yb) / (E[1] - S[1]); return [E[0] + (S[0] - E[0]) * t, yb]; };
  const X1 = ext(E1), X2 = ext(E2);
  let g = R(4, 10, 332, 44, NIGHT, 8);
  [18, 40, 92, 116, 140, 199, 224, 250, 302, 320].forEach((x, i) => { g += star(x, 24 + 20 * rnd(i + 2), 3 + 1.4 * rnd(i), '#fff', '#fff'); });
  g += N(170, 67, '아주 먼 배경 별', { size: 11.5, fill: SOFT });
  g += `<ellipse cx="170" cy="238" rx="104" ry="26" fill="none" stroke="${ORB}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  g += L(E1[0], E1[1], X1[0], X1[1], { color: '#2b5ea0', w: 1.4 }) + L(E2[0], E2[1], X2[0], X2[1], { color: '#2b5ea0', w: 1.4 }) + L(sunP[0], sunP[1], S[0], S[1], { color: ORB, w: 1.2, dash: '4 3' });
  const a2 = Math.atan2(-(E2[1] - S[1]), E2[0] - S[0]) * 180 / Math.PI, a1 = -180 - a2;
  g += arc(S[0], S[1], 56, a1, a2, { w: 1.6 }) + T(118, 160, '시차', { anchor: 'end' }) + lead(120, 156, ...pos(S[0], S[1], 56, a1 + 10));
  g += arc(S[0], S[1], 36, -90, a2, { color: RED, w: 3 }) + T(236, 140, '연주 시차', { anchor: 'start', fill: RED }) + lead(233, 140, ...pos(S[0], S[1], 36, (a2 - 90) / 2));
  g += star(S[0], S[1], 9) + T(186, 122, '가까운 별 S', { anchor: 'start' });
  g += sun(sunP[0], sunP[1], 13) + N(170, 270, '태양') + earth(...E1, 8) + earth(...E2, 8) + N(E1[0], 270, '지구 (1월)') + N(E2[0], 270, '지구 (7월)');
  g += O(X1[0], X1[1], 6, 'none', '#ffd34d', 1.8) + O(X2[0], X2[1], 6, 'none', '#ffd34d', 1.8);
  g += T(X1[0] + 6, 84, '1월에 보이는 방향', { size: 11.5, anchor: 'middle' }) + T(X2[0] - 6, 84, '7월에 보이는 방향', { size: 11.5, anchor: 'middle' });
  return svg(340, 280, g);
};

const l1Screen = () => { const top = 20, p = pic('l1Screen', 0, top, 480), h = p.h;
  let g = p.g + N(p.at('bulb')[0], p.at('bulb')[1] - 30, '전구');
  [['s1', '1칸'], ['s2', '4칸'], ['s3', '9칸']].forEach(([k, s]) => { const [x, y] = p.at(k); g += T(x, y - 7, s, { size: 13 }); });
  ['d1', 'd2', 'd3'].forEach((k, i) => { g += N(p.at(k)[0], top + h + 13, `거리 ${i + 1}`); });
  return svg(480, r1(top + h + 18), g); };

const l1Graph = () => {
  const X = v => 46 + v * 58, Y = v => 188 - v * 4.2;
  let g = '';
  [0, 10, 20, 30, 40].forEach(v => { g += L(46, Y(v), 290, Y(v), { color: C.line, w: 0.8 }) + N(40, Y(v) + 4, v, { size: 11.5, w: 600, anchor: 'end' }); });
  [0, 1, 2, 3, 4].forEach(v => { g += L(X(v), Y(0), X(v), Y(0) + 4, { w: 1 }) + N(X(v), Y(0) + 17, v, { size: 11.5, w: 600 }); });
  g += L(46, 14, 46, Y(0), { w: 1.4 }) + L(46, Y(0), 292, Y(0), { w: 1.4 });
  let d = ''; for (let i = 0; i <= 60; i++) { const v = 0.95 + i * 3.05 / 60; d += (i ? 'L' : 'M') + r1(X(v)) + ' ' + r1(Y(36 / v / v)); }
  g += P(d, { color: '#2b5ea0', w: 2 });
  [[1, 36], [2, 9], [3, 4], [4, 2.25]].forEach(([a, b]) => { g += O(X(a), Y(b), 4, INK, '#fff', 1) + T(a === 4 ? X(a) : X(a) + 8, Y(b) - 9, b, { anchor: a === 4 ? 'middle' : 'start' }); });
  g += N(168, 224, '광원에서의 거리') + `<g transform="translate(14 106) rotate(-90)">${N(0, 0, '밝기')}</g>`;
  return svg(300, 230, g);
};

const l1Scale = () => {
  const X = m => 58 + (m + 1) * 55, y = 66;
  let g = L(X(0.55), y + 22, 458, y + 22, { w: 1.6 }) + L(X(-1) - 8, y + 22, X(0.45), y + 22, { w: 1.6, dash: '4 3' });
  for (let m = -1; m <= 6; m++) g += star(X(m), y, 16 - (m + 1) * 1.65, m < 1 ? '#fbe39a' : '#f4c330') + L(X(m), y + 17, X(m), y + 27) + N(X(m), y + 41, (m < 0 ? '−' + -m : m) + (m === 6 ? '등급' : ''));
  g += P(`M${X(1)} 36V24H${X(6)}V36`, { w: 1.3 }) + T((X(1) + X(6)) / 2, 18, '밝기 약 100배 차이', { size: 12.5 });
  g += P(`M${X(1)} 113V119H${X(2)}V113`, { w: 1.3 }) + N((X(1) + X(2)) / 2, 133, '약 2.5배');
  g += A(X(0.8), 126, X(-1) - 8, 126) + N(X(-0.4), 141, '밝다') + A(X(4), 126, 458, 126) + N(X(5.3), 141, '어둡다');
  return svg(480, 146, g);
};

const l1Stars = () => { const p = pic('l1Stars', 0, 0, 480), h = p.h;
  let g = p.g;
  [['blue', '파란색'], ['white', '흰색'], ['pale', '황백색'], ['yellow', '노란색'], ['orange', '주황색'], ['red', '붉은색']].forEach(([k, s]) => { g += N(p.at(k)[0], h + 17, s); });
  g += A(196, h + 34, 40, h + 34) + A(284, h + 34, 440, h + 34) + N(240, h + 38, '표면 온도') + N(34, h + 38, '높다', { anchor: 'end' }) + N(446, h + 38, '낮다', { anchor: 'start' });
  return svg(480, r1(h + 46), g); };

// ── 02
const l2MilkyWay = () => { const top = 22, p = pic('l2MilkyWay', 0, top, 480);
  const [mx, my] = p.at('milky'), [lx, ly] = p.at('lane');
  return svg(480, r1(top + p.h + 2), p.g + N(330, 14, '은하수(희뿌연 띠)') + lead(330, 19, mx + 40, my - 8) + N(120, 14, '어두운 틈(티끌 구름)') + lead(130, 19, lx, ly)); };

const BIG = { size: 14.5 };
const l2Side = () => { const y0 = 56, p = pic('l2Side', 0, y0, 300), h = p.h;
  const c = p.at('center'), s = p.at('sun'), l = p.at('left'), r = p.at('right'), gl = p.at('globular'), dk = p.at('disk'), bu = p.at('bulge');
  let g = p.g;
  g += N(c[0], 14, '중심부(볼록)', BIG) + lead(c[0], 19, bu[0], bu[1]) + N(s[0] + 8, 36, '태양계', BIG) + lead(s[0] + 4, 41, s[0], s[1] - 3);
  g += N(56, 36, '구상 성단', BIG) + lead(70, 41, gl[0], gl[1]) + N(42, y0 + h + 17, '원반', BIG) + lead(46, y0 + h + 4, dk[0], dk[1] + 2);
  const yd = y0 + h + 30;
  g += L(c[0], y0 + h - 2, c[0], yd - 14, { color: SOFT, w: 0.8, dash: '3 3' }) + L(s[0], y0 + h - 2, s[0], yd - 14, { color: SOFT, w: 0.8, dash: '3 3' });
  g += A(c[0] + 20, y0 + h + 9, c[0], y0 + h + 9) + A(s[0] - 20, y0 + h + 9, s[0], y0 + h + 9) + L(c[0] + 16, y0 + h + 9, s[0] - 16, y0 + h + 9, { w: 1.4 }) + N((c[0] + s[0]) / 2, y0 + h + 24, '약 3만 광년', BIG);
  g += A(150, yd + 10, l[0], yd + 10) + A(150, yd + 10, r[0], yd + 10) + L(l[0], yd + 2, l[0], yd + 18) + L(r[0], yd + 2, r[0], yd + 18) + N(150, yd + 26, '지름 약 10만 광년', BIG);
  return svg(300, r1(yd + 32), g); };

const l2Top = () => { const y0 = 30, p = pic('l2Top', 20, y0, 220), h = p.h;
  const [bx, by] = p.at('bar'), [ax, ay] = p.at('arm'), [sx, sy] = p.at('sun'), [cx, cy] = p.at('center');
  return svg(260, r1(y0 + h + 30), p.g + N(46, 16, '나선팔', BIG) + lead(46, 21, ax, ay) + N(206, 16, '막대 구조', BIG) + lead(204, 21, bx, by) + N(sx, y0 + h + 20, '태양계', BIG) + lead(sx, y0 + h + 6, sx, sy + 3)); };

const under = (name, list, extra = 24) => () => { const p = pic(name, 0, 0, 480), h = p.h;
  return svg(480, r1(h + extra), p.g + list.map(([k, s]) => N(p.at(k)[0], h + 17, s, { size: 12.5 })).join('')); };
const l2Clusters = under('l2Clusters', [['open', '산개 성단'], ['glob', '구상 성단']]);
const l2Nebulae = under('l2Nebulae', [['emission', '방출 성운'], ['reflect', '반사 성운'], ['dark', '암흑 성운']]);

// ── 03
const l3Galaxies = under('l3Galaxies', [['spiral', '나선 은하'], ['barred', '막대 나선 은하'], ['elliptical', '타원 은하']]);
const l3Balloon = () => { const p = pic('l3Balloon', 18, 0, 444), h = p.h;
  let g = p.g;
  const put = (k, dx, dy, s) => { const [x, y] = p.at(k); g += lead(x + dx * 0.55, y + dy * 0.55, x, y) + T(x + dx, y + dy + 4, s, { size: 13 }); };
  put('A1', -30, -18, 'A'); put('B1', 34, -20, 'B'); put('C1', -30, 14, 'C'); put('D1', 34, 16, 'D');
  put('A2', -48, -16, 'A'); put('B2', 50, -20, 'B'); put('C2', -52, 14, 'C'); put('D2', 52, 18, 'D');
  g += A(176, h * 0.5, 232, h * 0.5) + N(204, h * 0.5 - 8, '불기') ;
  g += N(p.at('small')[0], h + 14, '불기 전') + N(p.at('big')[0], h + 14, '분 뒤');
  return svg(480, r1(h + 20), g); };
const l3Probe = under('l3Probe', [['scope', '우주 망원경'], ['orbit', '궤도선'], ['mars', '탐사 로봇'], ['iss', '우주 정거장']]);
const l3Life = () => { const p = pic('l3Life', 0, 0, 480), h = p.h;
  const x = k => p.at(k)[0];
  return svg(480, r1(h + 24), p.g + N(x('pillow'), h + 17, '메모리 폼 베개') + N(x('dish'), h + 17, '위성 방송 수신') + N(x('navi'), h + 17, '위성 위치 확인') + N(x('camera') + 12, h + 17, '휴대 전화 카메라')); };

export const FIGC = { map, l1Finger, l1Parallax, l1Screen, l1Graph, l1Scale, l1Stars, l2MilkyWay, l2Side, l2Top, l2Clusters, l2Nebulae, l3Galaxies, l3Balloon, l3Probe, l3Life };
