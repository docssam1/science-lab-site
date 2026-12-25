// 개념 쪽 그림(l1~l4)·개념 지도·읽을거리 그림.
import { C, svg, put, T, TS, TE, halo, line, path, rect, dot, head, eye, ray, arrow, P, arc, normal, mirrorH, crop, graph, wave, trace, r1, RAY, GRN, WATER } from './m21-u03.kit.js';

const l1See = () => {
  const a = put.fit('see-candle', 0, 22, 232, 108), b = put.fit('see-apple', 248, 22, 232, 108);
  const f = a.at('flame'), e = a.at('eye'), bu = b.at('bulb'), ob = b.at('obj'), e2 = b.at('eye');
  return svg(480, 136, a.g + b.g + ray([[f[0] + 6, f[1]], [e[0] - 3, e[1]]]) + ray([[bu[0], bu[1]], [ob[0], ob[1]], [e2[0] - 3, e2[1]]])
    + T(116, 14, '광원을 볼 때', { size: 13 }) + T(364, 14, '광원이 아닌 물체를 볼 때', { size: 13 }) + halo(f[0] + 26, f[1] - 6, '광원', { size: 12.5 }) + halo(ob[0] + 4, ob[1] + 40, '물체', { size: 12.5 }));
};
const l1Angle = () => {
  const O = [240, 122], i = P(...O, 112, 140), r = P(...O, 112, 40);
  return svg(480, 150, mirrorH(100, 380, O[1]) + normal(O[0], 12, O[1]) + ray([i, O]) + ray([O, r])
    + arc(...O, 38, 90, 140) + arc(...O, 44, 40, 90) + T(204, 66, '입사각', { size: 13 }) + T(278, 66, '반사각', { size: 13 })
    + TE(i[0] - 6, i[1] + 2, '입사 광선', { size: 13 }) + TS(r[0] + 6, r[1] + 2, '반사 광선', { size: 13 }) + T(240, 10, '법선', { size: 13 }) + TS(388, 127, '거울면', { size: 13 }));
};
const l1Rough = () => {
  let o = mirrorH(20, 220, 112);
  for (const x of [66, 106, 146]) o += ray([P(x, 112, 84, 130), [x, 112], P(x, 112, 84, 50)], { w: 1.8, at: 0.4 });
  // 거친 면: 점마다 법선이 기운 각 tilt. 들어오는 빛은 나란하고 각 점에서 반사 법칙을 따른다.
  const pts = [[258, 112], [292, 104], [322, 116], [354, 108], [386, 117], [416, 106], [444, 114], [468, 108]];
  o += path(pts, { w: 2.4 });
  for (const [a, b] of [[0, 1], [2, 3], [3, 4], [5, 6]]) {
    const [p, q] = [pts[a], pts[b]], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    const tilt = Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180 / Math.PI, inDeg = 115, out = 2 * (90 + tilt) - inDeg;
    o += ray([P(mx, my, 80 - (112 - my), inDeg), [mx, my], P(mx, my, 62, out)], { w: 1.8, at: 0.4 }) + line(...P(mx, my, 0, 0), ...P(mx, my, 30, 90 + tilt), { dash: '3 3', w: 0.9 });
  }
  return svg(480, 148, o + T(120, 140, '매끈한 면: 한쪽으로 나란히 반사', { size: 13 }) + T(364, 140, '거친 면: 여러 방향으로 반사', { size: 13 }));
};
const l1Refract = () => {
  const one = (x0, up) => {
    const O = [x0 + 108, 82];
    let o = rect(x0 + 8, 82, 200, 68, WATER) + line(x0 + 8, 82, x0 + 208, 82, { w: 1.6 }) + normal(O[0], 12, 150);
    if (up) { const a = P(...O, 88, 135), b = P(...O, 76, -58), rf = P(...O, 66, 45); o += ray([a, O, b]) + ray([O, rf], { w: 1, c: '#e58a80' }) + arc(...O, 26, 90, 135) + arc(...O, 24, 270, 302) + T(O[0] - 20, 46, '45°', { size: 12.5 }) + T(O[0] + 12, 136, '32°', { size: 12.5 }); }
    else { const a = P(...O, 76, -122), b = P(...O, 88, 45), rf = P(...O, 66, -58); o += ray([a, O, b]) + ray([O, rf], { w: 1, c: '#e58a80' }) + arc(...O, 24, 238, 270) + arc(...O, 26, 90, 45) + T(O[0] - 12, 136, '32°', { size: 12.5 }) + T(O[0] + 20, 46, '45°', { size: 12.5 }); }
    return o + TS(x0 + 12, 74, '공기', { size: 13 }) + TS(x0 + 12, 100, '물', { size: 13 });
  };
  return svg(480, 172, one(10, true) + one(254, false) + T(118, 167, '공기 → 물: 법선 쪽으로', { size: 13 }) + T(362, 167, '물 → 공기: 법선에서 멀게', { size: 13 }));
};
const l2Plane = () => {
  const s = put('mirror-side-image', 232, 166, 46);
  const m = s.at('mirrorMid'), o = s.at('dollTop'), q = s.at('imageTop'), E = [o[0] - 74, o[1] - 26];
  let g = s.g;
  for (const [ex, ey] of [[E[0], E[1] - 7], [E[0] + 2, E[1] + 9]]) { const t = (m[0] - q[0]) / (ex - q[0]), M = [m[0], q[1] + t * (ey - q[1])]; g += ray([o, M, [ex, ey]], { w: 1.7 }) + line(M[0], M[1], q[0], q[1], { c: RAY, w: 1.3, dash: '5 4' }); }
  g += eye(E[0] - 8, E[1] + 1, 0);
  return svg(480, 198, g + T(o[0] + 2, 194, '물체', { size: 13 }) + T(q[0] - 2, 194, '상', { size: 13 }) + T(m[0], 194, '평면거울', { size: 13 }) + TE(E[0] - 24, E[1] + 5, '눈', { size: 13 })
    + TS(372, 30, '점선: 반사 광선을', { size: 12 }) + TS(372, 46, '거울 뒤로 늘인 선', { size: 12 }));
};
const l2Curved = () => {
  const a = put.fit('cv-far', 0, 0, 238, 132), b = put.fit('makeup-mirror', 252, 0, 228, 132);
  return svg(480, 152, a.g + b.g + T(119, 147, '볼록 거울: 작고 바로', { size: 13 }) + T(366, 147, '오목 거울(가까이): 크고 바로', { size: 13 }));
};
const l2Uses = () => {
  const a = put.fit('road-mirror', 0, 0, 260, 134), b = put.fit('flashlight-cut', 278, 8, 202, 122);
  return svg(480, 154, a.g + b.g + T(130, 149, '굽은 길의 반사경(볼록 거울)', { size: 13 }) + T(378, 149, '손전등의 반사판(오목 거울)', { size: 13 }));
};
const l2Lens = () => {
  const one = (cx, convex) => {
    const cy = 62, H = 48, lens = convex ? `M${cx} ${cy - H}Q${cx + 24} ${cy} ${cx} ${cy + H}Q${cx - 24} ${cy} ${cx} ${cy - H}z` : `M${cx - 13} ${cy - H}H${cx + 13}Q${cx - 4} ${cy} ${cx + 13} ${cy + H}H${cx - 13}Q${cx + 4} ${cy} ${cx - 13} ${cy - H}z`;
    let o = `<path d="${lens}" fill="#cfeaf6" stroke="${C.ink}" stroke-width="1.5"/>` + line(cx - 112, cy, cx + 112, cy, { dash: '5 4', w: 0.9 });
    const f = 74;
    for (const dy of [-30, -14, 14, 30]) {
      o += ray([[cx - 108, cy + dy], [cx, cy + dy]], { w: 1.8 });
      if (convex) o += ray([[cx, cy + dy], [cx + f, cy], [cx + f + 34, cy - dy * 34 / f]], { w: 1.8, at: 0.45 });
      else o += ray([[cx, cy + dy], [cx + 100, cy + dy + dy * 100 / f * 0.62]], { w: 1.8 }) + line(cx, cy + dy, cx - f / 0.62, cy, { c: RAY, w: 0.8, dash: '3 3' });
    }
    return o;
  };
  return svg(480, 140, one(122, true) + one(370, false) + T(122, 134, '볼록 렌즈: 빛이 모인다', { size: 13 }) + T(370, 134, '오목 렌즈: 빛이 퍼진다', { size: 13 }));
};
const l2Glasses = () => {
  const a = put.fit('glasses-far', 30, 0, 190, 112), b = put.fit('glasses-near', 260, 0, 190, 112);
  return svg(480, 132, a.g + b.g + T(125, 127, '원시: 볼록 렌즈 안경', { size: 13 }) + T(355, 127, '근시: 오목 렌즈 안경', { size: 13 }));
};
const l3Mix = () => {
  const s = put.fit('rgb-torch', 116, 0, 248, 210), L = (key, x, y, t) => { const p = s.at(key); return line(p[0], p[1], x + (x < 240 ? 4 : -4), y - 4, { w: 1 }) + dot(p[0], p[1], 2.2) + (x < 240 ? TE(x, y, t, { size: 13 }) : TS(x, y, t, { size: 13 })); };
  return svg(480, 212, s.g + L('yellow', 108, 60, '노랑(빨강+초록)') + L('magenta', 372, 60, '자홍(빨강+파랑)') + L('cyan', 108, 196, '청록(초록+파랑)') + L('white', 372, 196, '흰색(세 빛 모두)')
    + TS(s.at('torchRed')[0] + 24, s.at('torchRed')[1] - 8, '빨간 빛', { size: 12.5 }) + TE(s.at('torchGreen')[0] - 2, s.at('torchGreen')[1] + 42, '초록 빛', { size: 12.5 }) + TS(s.at('torchBlue')[0] + 2, s.at('torchBlue')[1] + 42, '파란 빛', { size: 12.5 }));
};
const l3Apple = () => svg(480, 128, [['light-white', '흰 빛: 빨갛게'], ['light-red', '빨간 빛: 빨갛게'], ['light-green', '초록 빛: 검게']].map(([n, t], i) => crop(n, [0.035, 0.36, 0.245, 0.86], 40 + i * 140, 0, 120, 108) + T(100 + i * 140, 124, t, { size: 13 })).join(''));
const l3Pixel = () => {
  const a = put.fit('monitor', 30, 0, 180, 110), b = put.fit('pixels', 278, 4, 172, 106), s = a.at('spot');
  return svg(480, 130, a.g + line(s[0] + 7, s[1] - 7, 278, 8, { w: 0.9 }) + line(s[0] + 7, s[1] + 7, 278, 104, { w: 0.9 }) + b.g + T(120, 126, '화면', { size: 13 }) + T(364, 126, '확대한 화소: 빨강·초록·파랑 빛', { size: 13 }));
};
const l4Leaf = () => {
  const s = put.fit('ripple-tank', 44, 2, 300, 144), c = s.at('cork'), src = s.at('source');
  return svg(480, 164, s.g + arrow(c[0] + 17, c[1] - 24, c[0] + 17, c[1] + 18, { both: true, w: 2 }) + arrow(src[0] + 36, src[1] + 30, src[0] + 132, src[1] + 24, { w: 2 })
    + halo(src[0] + 84, src[1] + 46, '물결의 진행 방향', { size: 12 }) + line(c[0] + 21, c[1] - 20, 348, 30, { w: 0.9 }) + TS(350, 28, '코르크는 제자리에서', { size: 12.5 }) + TS(350, 44, '위아래로 움직인다', { size: 12.5 }));
};
const l4Spring = () => {
  const s = put.fit('slinky', 60, 14, 360, 112), rb = s.at('ribbon'), l = s.at('left'), r = s.at('right');
  return svg(480, 150, s.g + arrow(l[0] - 22, l[1] - 26, l[0] - 22, l[1] + 34, { both: true, w: 2 }) + TE(l[0] - 28, l[1] + 6, '흔든다', { size: 13 })
    + arrow(170, 14, 310, 14, { w: 2 }) + T(240, 10, '파동의 진행 방향', { size: 12.5 }) + arrow(rb[0] + 14, rb[1] - 28, rb[0] + 14, rb[1] + 28, { both: true }) + line(rb[0], rb[1] + 22, rb[0] + 4, 136, { w: 0.9 }) + TS(rb[0] - 40, 148, '리본(매질의 한 점)', { size: 12.5 }));
};
const l4Dist = () => {
  const G = graph({ x: 20, w: 440, h: 170, l: 46, r: 56, t: 26, b: 26, xm: 8, ym: 1.5, xs: 0.5, ys: 0.5, xl: 0, yl: 0 });
  const y1 = G.Y(1), ym = G.Y(-1);
  return svg(480, 176, G.g + wave(G, 1, 4, 8, { c: GRN, w: 2.8 }) + TS(24, 13, '변위', { size: 13 }) + TE(466, G.Y(0) + 17, '거리', { size: 13 })
    + TE(G.X(1) - 8, y1 - 6, '마루', { size: 13 }) + T(G.X(3), ym + 16, '골', { size: 13 })
    + arrow(G.X(1), y1 - 1, G.X(1), G.Y(0), { both: true }) + TS(G.X(1) + 5, G.Y(0.45), '진폭', { size: 13 })
    + line(G.X(5), y1, G.X(5), y1 - 14, { w: 0.9 }) + line(G.X(1), y1 - 22, G.X(1), y1 - 14, { w: 0.9 }) + arrow(G.X(1) + 18, y1 - 14, G.X(5), y1 - 14, { both: true }) + T(G.X(3), y1 - 19, '파장', { size: 13 }));
};
const l4Time = () => {
  const G = graph({ x: 20, w: 440, h: 170, l: 46, r: 56, t: 26, b: 26, xm: 2, ym: 1.5, xs: 0.25, ys: 0.5, xl: 0.5, yl: 0 });
  const y1 = G.Y(1);
  return svg(480, 176, G.g + wave(G, 1, 1, 2, { c: GRN, w: 2.8 }) + TS(24, 13, '변위', { size: 13 }) + TE(470, G.Y(0) - 6, '시간(초)', { size: 13 })
    + line(G.X(0.25), y1, G.X(0.25), y1 - 16, { w: 0.9 }) + line(G.X(1.25), y1, G.X(1.25), y1 - 16, { w: 0.9 }) + arrow(G.X(0.25), y1 - 12, G.X(1.25), y1 - 12, { both: true }) + T(G.X(0.75), y1 - 17, '주기(한 번 진동하는 시간)', { size: 13 }));
};
const l4Sound = () => {
  const rows = [['진폭이 다르다(소리의 크기)', [0.9, 3, 0], [0.4, 3, 0]], ['진동수가 다르다(높낮이)', [0.75, 2, 0], [0.75, 4, 0]], ['파형이 다르다(음색)', [0.75, 3, 0], [0.75, 3, 0.35]]];
  return svg(480, 170, rows.map(([t, a, b], i) => { const x = 8 + i * 160; return T(x + 72, 14, t, { size: 12 }) + trace(x, 26, 144, 62, a[0], a[1], { extra: a[2] }) + trace(x, 100, 144, 62, b[0], b[1], { extra: b[2] }); }).join(''));
};
const steamDots = () => {
  const rnd = i => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5; return v - Math.floor(v); };
  const row = (y, bg, c1, c2, far, name) => {
    let o = rect(70, y, 140, 112, bg);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) o += dot(77 + i * 14 + (rnd(i + j * 11) - 0.5) * 2, y + 7 + j * 14 + (rnd(i * 7 + j) - 0.5) * 2, 6.2, (i + j) % 2 ? c1 : c2);
    return o + arrow(225, y + 56, 300, y + 56, { w: 2 }) + T(262, y + 46, '멀리서', { size: 13 }) + rect(315, y + 21, 70, 70, far) + TE(58, y + 61, name, { size: 14 });
  };
  return svg(480, 300, row(4, '#fdf9ee', '#e8362a', '#f7d11e', '#ef822a', '(가)') + row(128, '#101216', '#ff2a1c', '#14e23a', '#c9c400', '(나)') + T(140, 262, '가까이에서 본 점', { size: 13 }) + T(350, 262, '멀리서 본 색', { size: 13 })).replace('viewBox="0 0 480 300"', 'viewBox="0 0 480 268"');
};
const map = ({ blank, answer } = {}) => {
  const box = (x, y, w, h, lines, { fill = '#fff', size = 12.5, wt = 700 } = {}) => rect(x, y, w, h, fill, `rx="6" stroke="${C.ink}" stroke-width="1.2"`) + lines.map((s, i) => T(x + w / 2, y + h / 2 + 4.5 + (i - (lines.length - 1) / 2) * 16, s, { size, w: wt })).join('');
  const word = (k, v) => !blank ? v : answer ? `${k} ${v}` : `${k} (      )`;
  const cols = [[6, ['빛의 경로'], ['반사', word('㉠', '굴절')]], [125, ['거울과 렌즈의 상'], ['거울: 반사', '렌즈: 굴절']], [244, ['색'], ['빛의 ' + word('㉡', '합성'), '물체의 색']], [363, ['파동'], ['진폭, 파장', word('㉢', '진동수')]]];
  let o = box(180, 6, 120, 34, ['빛과 파동'], { fill: '#e3eee4', size: 14, wt: 800 }) + line(240, 40, 240, 56) + line(61, 56, 418, 56);
  for (const [x, a, b] of cols) o += line(x + 55, 56, x + 55, 70) + box(x, 70, 111, 34, a, { fill: '#fbf3df' }) + line(x + 55, 104, x + 55, 116) + box(x, 116, 111, 56, b, { size: 12 });
  return svg(480, 180, o);
};
export const FIGC = { l1See, l1Angle, l1Rough, l1Refract, l2Plane, l2Curved, l2Uses, l2Lens, l2Glasses, l3Mix, l3Apple, l3Pixel, l4Leaf, l4Spring, l4Dist, l4Time, l4Sound, steamDots, map };
