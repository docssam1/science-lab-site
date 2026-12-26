// 중3-2 1단원 「자극과 반응」 유형·내신·실력·평가 문항 그림. 문항의 답이 드러나는 말은 넣지 않는다.
import { svg, T, P, path, line, rect, circle, arrow, route, lead, tip, lab, mark, badge, img, crop, scene, card, box, plot, series, SHOTS, INK, SOFT, RED, BLUE, r1 } from './m32-u01.kit.js';

const gn = (x, y, s, size = 17) => T(x, y, s, { size, w: 800 });
// 두 눈 나란히
const eyes = (a, b, W, H, ew, size) => {
  const x1 = (W / 2 - ew) / 2, p = img(a, x1, 2, ew, H - size - 12), q = img(b, W / 2 + x1, 2, ew, H - size - 12);
  return svg(W, H, p.g + q.g + gn(W / 4, H - 4, '(가)', size) + gn(W * 3 / 4, H - 4, '(나)', size));
};
const n1Iris = () => eyes('n1IrisA', 'n1IrisB', 300, 130, 140, 16);
const n1Iris2 = () => {
  const p = img('n1IrisA', 0, 2, 132, 108), q = img('n1IrisB', 168, 2, 132, 108);
  return svg(300, 136, p.g + q.g + arrow(136, 62, 165, 62, { width: 4, h: 13 }) + gn(66, 132, '(가)', 16) + gn(234, 132, '(나)', 16));
};
const e1Iris = () => eyes('e1IrisA', 'e1IrisB', 480, 190, 205, 22);

const n1Eye = () => {
  const p = img('n1Eye', 36, 6, 250, 198), at = p.at;
  return svg(300, 210, p.g + mark([at('cornea')[0] + 3, at('cornea')[1] + 28], 17, 168, '㉠') + mark(at('iris'), 24, 32, '㉡') + mark([at('lens')[0], at('lens')[1] + 18], 62, 192, '㉢') + mark(at('retina'), 270, 22, '㉣') + mark(at('nerve'), 282, 196, '㉤'));
};
const e1Eye = () => {
  const p = img('e1Eye', 14, 6, 250, 198), at = p.at, f = at('fovea'), b = at('blind');
  return svg(300, 210, p.g + mark(f, f[0] + 56, f[1] - 40, '㉠') + mark(b, b[0] + 58, b[1] + 34, '㉡') + mark(at('iris'), 282, 26, '㉢'));
};
const x1Eye = () => {
  const p = img('x1Eye', 32, 34, 250, 206), at = p.at, f = at('fovea'), b = at('blind'), r = at('retina');
  return svg(300, 250, p.g + mark(at('choroid'), 76, 20, '㉠', 16) + mark(r, r[0] - 58, r[1] + 44, '㉡', 16) + mark(f, f[0] - 62, f[1] - 6, '㉢', 16) + mark(b, b[0] - 56, b[1] + 40, '㉣', 16));
};
const x0Light = () => {
  const p = img('x0Light', 44, 2, 250, 176), y = p.at('pupil')[1];
  return svg(300, 180, p.g + arrow(4, y, p.at('cornea')[0] - 3, y, { color: '#d98e04', width: 5, h: 15 }) + T(24, y - 12, '빛', { size: 16 }));
};
// ── 귀
const n1Ear = () => {
  const p = img('n1Ear', 14, 14, 452, 248), at = p.at;
  return svg(480, 280, p.g + mark([at('drum')[0] - 2, at('drum')[1] + 10], 180, 240, '㉠', 22) + mark(at('ossicles'), 222, 34, '㉡', 22) + mark(at('semi'), 392, 24, '㉢', 22) + mark(at('cochlea'), 448, 222, '㉣', 22) + mark(at('tube'), 300, 262, '㉤', 22));
};
const e1Ear = () => svg(480, 300, img('e1Ear', 4, 4, 472, 292).g);
const x0Ear = () => svg(300, 194, img('x0Ear', 2, 2, 296, 190).g);
const e1Ear2 = () => {
  const p = img('e1Ear2', 20, 26, 440, 270), at = p.at;
  const bx = at('semi')[0] - 38, by = at('semi')[1] - 34, bw = at('cochlea')[0] - bx + 40, bh = at('cochlea')[1] - by + 30;
  return svg(480, 590, p.g + rect(bx, by, bw, bh, 'none', INK, 2, 6)
    + line(bx, by + bh, 40, 326, { stroke: SOFT, width: 1.5, dash: '6 5' }) + line(bx + bw, by + bh, 440, 326, { stroke: SOFT, width: 1.5, dash: '6 5' })
    + rect(40, 326, 400, 260, 'none', SOFT, 1.5, 10) + img('e1Ear2in', 90, 330, 300, 252).g
    + mark([at('drum')[0] - 2, at('drum')[1] + 12], 182, 274, '㉠', 24) + mark(at('ossicles'), 214, 32, '㉡', 24)
    + inner());
  function inner() { const s = img('e1Ear2in', 90, 330, 300, 252).at; return mark(s('semi').map((v, i) => i ? v + 8 : v - 6), 92, 360, '㉢', 24) + mark(img('e1Ear2in', 90, 330, 300, 252).uv(0.415, 0.90), 118, 552, '㉣', 24) + mark(s('vestibule'), 70, 458, '㉤', 24); }
};
// ── 냄새의 길
const t2Smell = () => {
  const p = img('t2Smell', 62, 2, 176, 174), at = p.at;
  return svg(300, 180, p.g + lab(at('gas'), 4, 160, '기체 물질', { size: 14 })
    + lab(at('cells'), 4, 42, '후각 세포', { size: 14 })
    + mark(at('nerve'), 262, 70, '㉠', 16)
    + lab(at('brain'), 252, 26, '대뇌', { size: 14 }));
};
// ── 눈에서 대뇌까지
const n1Path = () => {
  const p = img('c1Eye', 0, 24, 180, 142), br = img('n2Brain', 224, 34, 74, 90), at = p.at, n = at('nerve');
  return svg(300, 200, p.g + br.g + route([[n[0] + 6, n[1] + 4], [228, 112]], { width: 3, h: 11 })
    + mark(at('retina'), 150, 16, '㉠') + mark([n[0] - 4, n[1]], 180, 182, '㉡') + T(262, 146, '대뇌', { size: 15 })
    + T(84, 192, '눈', { size: 15 }));
};
// ── 감각 경로 두 가지
const x7Sense = () => {
  const ear = crop('c1Ear', [0, 0.08, 0.5, 0.94], 4, 24, 188, 128), eye = crop('c1Eye', [0, 0.08, 0.42, 0.92], 40, 228, 108, 126);
  const c = (x, y, w, l) => card(x, y, w, 44, l, { size: 14, fill: '#fff' });
  return svg(300, 388, box(1, 1, 298, 188, '#fbfaf6', '#c9bda2') + box(1, 197, 298, 190, '#fbfaf6', '#c9bda2')
    + gn(24, 22, '(가)', 16) + gn(24, 218, '(나)', 16) + ear.g + eye.g
    + T(58, 20, '소리', { size: 15, anchor: 'start' })
    + c(218, 40, 72, ['귀 속']) + c(218, 122, 72, ['청각', '세포']) + arrow(188, 86, 216, 68, { width: 2.4 }) + arrow(254, 86, 254, 120, { width: 2.4 })
    + lab(ear.at('pinna'), 6, 178, '귓바퀴', { size: 14 }) + lab(ear.at('drum'), 152, 178, '고막', { size: 14, anchor: 'middle' })
    + T(58, 216, '빛', { size: 15, anchor: 'start' }) + arrow(6, eye.at('pupil')[1], eye.at('cornea')[0] - 2, eye.at('pupil')[1], { color: '#d98e04', width: 3.5 })
    + c(206, 268, 86, ['망막의', '시각 세포']) + arrow(150, 290, 203, 290, { width: 2.4 })
    + lab(eye.at('cornea'), 26, 374, '각막', { size: 14, anchor: 'middle' }) + lab(eye.at('lens'), 140, 374, '수정체', { size: 14, anchor: 'middle' }));
};
// ── 뉴런
// 뉴런을 세로로 세워 놓는다. deg가 -90이면 오른쪽 끝이 위로, 90이면 왼쪽 끝이 위로 간다.
const upright = (name, len, cx, cy, deg) => {
  const p = img(name, -len / 2, -len / 2, len, len);
  const rot = ([x, y]) => deg === -90 ? [r1(cx + y), r1(cy - x)] : [r1(cx - y), r1(cy + x)];
  return { g: `<g transform="translate(${cx} ${cy}) rotate(${deg})">${p.g}</g>`, at: a => rot(p.at(a)), uv: (u, v) => rot(p.uv(u, v)) };
};
const n2Neuron = () => {
  const p = upright('n2Neuron', 308, 150, 158, -90), at = p.at;
  return svg(300, 315, p.g + mark(p.uv(0.865, 0.19), 46, 34, '㉠', 17) + mark(at('soma'), 254, 74, '㉡', 17) + mark(at('axonEnd'), 62, 236, '㉢', 17));
};
const x0Sheath = () => {
  const p = upright('x0Sheath', 258, 118, 132, 90), at = p.at;
  return svg(300, 264, p.g + lab(at('myelin'), 206, 176, '말이집', { size: 16 }));
};
const x0Sheath2 = () => {
  const p = img('x0Sheath2', 4, 26, 292, 190), at = p.at;
  return svg(300, 236, p.g + T(6, 18, '정상 뉴런', { size: 15, anchor: 'start' }) + T(6, 230, '말이집이 손상된 뉴런', { size: 15, anchor: 'start' })
    + lab(at('normal'), 262, 26, '말이집', { size: 15, anchor: 'middle' }));
};
const n2Three = () => {
  const a = img('n2ThreeMotor', 30, 6, 266, 84), b = img('n2ThreeSensory', 34, 108, 258, 84), c = img('n2ThreeInter', 70, 210, 180, 102);
  return svg(300, 315, a.g + b.g + c.g + gn(18, 26, '(가)', 16) + gn(18, 126, '(나)', 16) + gn(18, 228, '(다)', 16)
    + line(4, 100, 296, 100, { stroke: '#c9bda2' }) + line(4, 202, 296, 202, { stroke: '#c9bda2' })
    + lab([a.at('muscle')[0] + 8, a.at('muscle')[1]], 296, 92, '근육', { size: 14, anchor: 'end' })
    + lab(b.at('skin').map((v, i) => i ? v - 14 : v + 8), 90, 122, '피부', { size: 14 })
    + lab(c.at('cord'), 252, 228, '척수', { size: 14 }));
};
const e2Neuron = () => {
  const p = img('e2Neuron', 2, 32, 296, 80), at = p.at;
  return svg(300, 146, p.g + lead(p.uv(0.83, 0.45), 262, 26) + lead(at('inter'), 152, 26) + lead(p.uv(0.32, 0.70), 62, 26)
    + gn(262, 22, '(가)', 16) + gn(152, 22, '(나)', 16) + gn(62, 22, '(다)', 16)
    + lab([at('muscle')[0] - 8, at('muscle')[1] + 4], 4, 138, '근육', { size: 14 })
    + lab([at('cord')[0], at('motor')[1] + 6], 150, 138, '척수', { size: 14, anchor: 'middle' })
    + lab([at('skin')[0] - 4, at('skin')[1] + 4], 296, 138, '피부', { size: 14, anchor: 'end' }));
};
const x2Neuron = () => {
  const p = img('x2Neuron', 14, 2, 272, 192), at = p.at;
  return svg(300, 212, p.g + gn(at('sensory')[0] + 30, at('sensory')[1] + 16, '(가)', 16) + lead(at('inter'), at('inter')[0] + 4, at('inter')[1] + 42) + gn(at('inter')[0] + 4, at('inter')[1] + 56, '(나)', 16) + gn(at('motor')[0] + 30, at('motor')[1] - 8, '(다)', 16)
    + T(at('skin')[0] + 24, 208, '피부', { size: 14 }) + T(at('muscle')[0] - 4, 208, '근육', { size: 14 }) + T(at('cord')[0] + 92, 20, '척수', { size: 14 }));
};
const n2Brain = () => {
  const p = img('n2Brain', 36, 6, 232, 328), at = p.at;
  return svg(300, 340, p.g + mark(at('cerebrum'), 24, 24, 'A', 17) + mark([at('diencephalon')[0] - 8, at('diencephalon')[1]], 22, 176, 'B', 17) + mark(at('midbrain'), 284, 110, 'C', 17) + mark(at('cerebellum'), 282, 244, 'D', 17) + mark(at('medulla'), 56, 250, 'E', 17));
};
// ── 신호가 지나는 길 A~E
const cordShape = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#e6dcc8" stroke="#8d7a55" stroke-width="1.8"/>`
  + path(`M${cx - rx * .55} ${cy - ry * .72}Q${cx - rx * .2} ${cy - ry * .2} ${cx} ${cy - ry * .12}Q${cx + rx * .2} ${cy - ry * .2} ${cx + rx * .55} ${cy - ry * .72}Q${cx + rx * .5} ${cy - ry * .1} ${cx + rx * .28} ${cy}Q${cx + rx * .62} ${cy + ry * .3} ${cx + rx * .45} ${cy + ry * .7}Q${cx + rx * .1} ${cy + ry * .15} ${cx} ${cy + ry * .15}Q${cx - rx * .1} ${cy + ry * .15} ${cx - rx * .45} ${cy + ry * .7}Q${cx - rx * .62} ${cy + ry * .3} ${cx - rx * .28} ${cy}Q${cx - rx * .5} ${cy - ry * .1} ${cx - rx * .55} ${cy - ry * .72}Z`, { fill: '#b9998f', stroke: '#8d6a60', width: 1.2 });
const NAMES = ['A', 'B', 'C', 'D', 'E'];
// 가로 배치: 왼쪽 피부·근육, 가운데 척수, 오른쪽 뇌
const wide = (letters, { H = 180, skinName = '손의 피부', musName = '팔 근육', size = 15 } = {}) => {
  const [A, B, C, D, E] = letters, dy = (H - 180) / 2;
  const sk = img('c1Skin', 2, 8 + dy * .3, 74, 52), mu = crop('n2ThreeMotor', [0.56, 0.08, 1, 0.94], 2, H - 72 - dy * .3, 74, 48), br = img('n2Brain', 224, H / 2 - 48, 72, 84);
  const cx = 134, cy = H / 2, top = [cx - 24, cy - 20], bot = [cx - 24, cy + 20];
  const sy = 34 + dy * .3, my = H - 48 - dy * .3;
  return svg(300, H, sk.g + mu.g + br.g + cordShape(cx, cy, 38, 40)
    + route([[78, sy], [top[0], top[1]]], { width: 2.6, h: 9 }) + route([[bot[0], bot[1]], [78, my]], { width: 2.6, h: 9 })
    + route([[top[0], top[1]], [bot[0], bot[1]]], { width: 2.4, h: 8 })
    + route([[cx + 16, cy - 30], [190, cy - 48], [236, cy - 34]], { width: 2.6, h: 9 }) + route([[236, cy + 22], [190, cy + 48], [cx + 16, cy + 30]], { width: 2.6, h: 9 })
    + circle(top[0], top[1], 3.2, INK) + circle(bot[0], bot[1], 3.2, INK)
    + badge(96, sy - 8 + 2, A, size) + badge(188, cy - 56, B, size) + badge(188, cy + 56, C, size) + badge(96, my + 8, D, size) + badge(cx - 2, cy, E, size)
    + T(40, sy + 40, skinName, { size: 14 }) + T(40, my + 40, musName, { size: 14 }) + T(cx, cy + 58, '척수', { size: 14 }) + T(262, H / 2 + 54, '뇌', { size: 14 }));
};
const t2Path8 = () => wide(NAMES, { H: 180 });
const n2Path = () => wide(NAMES, { H: 250 });
const x5Damage = () => {
  const br = img('n2Brain', 108, 2, 84, 98), sk = img('c1Skin', 6, 232, 104, 68), mu = crop('n2ThreeMotor', [0.56, 0.08, 1, 0.94], 194, 232, 100, 66);
  return svg(300, 320, br.g + sk.g + mu.g + tracks(['㉠', '㉡', '㉢', '㉣', '㉤']) + T(58, 314, '왼손 손가락', { size: 14 }) + T(244, 314, '손의 근육', { size: 14 }) + T(150, 222, '척수', { size: 14 }) + T(212, 34, '뇌', { size: 15 }));
};
// 세로 배치: 뇌 위, 척수 가운데, 피부·근육 아래
function tracks(letters) {
  const [A, B, C, D, E] = letters, cx = 150, cy = 170, l = [cx - 22, cy + 6], r = [cx + 22, cy + 6];
  return cordShape(cx, cy, 46, 36)
    + route([[58, 232], [58, 190], l], { width: 2.6, h: 9 }) + route([r, [242, 190], [242, 230]], { width: 2.6, h: 9 })
    + route([l, r], { width: 2.4, h: 8 })
    + route([[cx - 24, cy - 26], [cx - 46, 108], [cx - 34, 66]], { width: 2.6, h: 9 }) + route([[cx + 34, 66], [cx + 46, 108], [cx + 24, cy - 26]], { width: 2.6, h: 9 })
    + circle(l[0], l[1], 3.2, INK) + circle(r[0], r[1], 3.2, INK)
    + badge(38, 204, A) + badge(cx - 68, 106, B) + badge(cx + 68, 106, C) + badge(262, 204, D) + badge(cx, cy - 12, E);
}
const e2Path = () => {
  const br = img('n2Brain', 108, 2, 84, 98), sk = img('c1Skin', 6, 232, 104, 68), mu = crop('n2ThreeMotor', [0.56, 0.08, 1, 0.94], 194, 232, 100, 66);
  return svg(300, 320, br.g + sk.g + mu.g + tracks(NAMES) + T(58, 314, '손의 피부', { size: 14 }) + T(244, 314, '팔 근육', { size: 14 }) + T(150, 222, '척수', { size: 14 }) + T(212, 34, '뇌', { size: 15 }));
};
const x3Arc = () => {
  const br = img('n2Brain', 110, 2, 80, 94), sk = img('c1Skin', 6, 236, 104, 66), mu = crop('n2ThreeMotor', [0.56, 0.08, 1, 0.94], 194, 236, 100, 64), A = '#c35a00', B = '#1f56ad';
  return svg(300, 320, br.g + sk.g + mu.g + cordShape(150, 172, 48, 36)
    + route([[66, 234], [66, 196], [120, 182], [180, 182], [234, 196], [234, 234]], { color: A, width: 3.4, h: 11 })
    + route([[48, 234], [48, 172], [126, 156], [112, 96], [126, 66]], { color: B, width: 3, h: 10, dash: '8 5' })
    + route([[174, 66], [190, 98], [176, 156], [252, 172], [252, 234]], { color: B, width: 3, h: 10, dash: '8 5' })
    + T(150, 200, '(가)', { size: 16, fill: A }) + T(86, 112, '(나)', { size: 16, fill: B })
    + T(58, 316, '발의 피부', { size: 14 }) + T(244, 316, '다리 근육', { size: 14 }) + T(150, 226, '척수', { size: 14 }) + T(212, 34, '뇌', { size: 15 }));
};
const x1Path = () => {
  const eye = img('c1Eye', 40, 6, 110, 88), ear = crop('e1Ear2in', [0.25, 0.45, 0.85, 1], 48, 112, 100, 90), sk = img('c1Skin', 34, 222, 122, 84), br = [6, 112, 222].map(y => img('n2Brain', 404, y - 2, 66, 82));
  const row = (y, k, organ, part) => gn(18, y + 8, organ, 18) + route([[164, y], [392, y]], { width: 3, h: 12 }) + badge(278, y, k, 19) + T(194, y + 30, part, { size: 18, anchor: 'start', w: 600 });
  return svg(480, 320, eye.g + ear.g + sk.g + br.map(b => b.g).join('')
    + row(46, '㉠', '(가)', '눈의 망막') + row(152, '㉡', '(나)', '귀의 달팽이관') + row(258, '㉢', '(다)', '피부의 감각점')
    + line(8, 104, 472, 104, { stroke: '#c9bda2' }) + line(8, 212, 472, 212, { stroke: '#c9bda2' })
    + T(436, 100, '대뇌', { size: 18 }) + T(436, 207, '대뇌', { size: 18 }) + T(436, 316, '대뇌', { size: 18 }));
};
// ── 회전 감각
const x6Spin = () => {
  const a = scene('x6Spin', 4, 2, 292, 196), b = img('x6Canals', 88, 208, 164, 188);
  const h = a.at('ear');
  return svg(300, 400, a.g + path(`M84 28Q150 -2 216 28`, { stroke: '#fff', width: 6 }) + path(`M84 28Q150 -2 214 26`, { stroke: RED, width: 3 }) + arrow(208, 23, 222, 34, { color: RED, width: 3, h: 12 })
    + circle(h[0], h[1], 7, 'none', INK, 2) + line(h[0], h[1] + 7, 214, 208, { stroke: SOFT, width: 1.4, dash: '5 4' }) + rect(70, 204, 200, 194, 'none', SOFT, 1.4, 10) + b.g
    + T(10, 226, '귀 속', { size: 15, anchor: 'start' }) + T(10, 245, '일부', { size: 15, anchor: 'start' }));
};
// ── 내분비샘
const cutOf = name => Math.min(1, SHOTS[name].at.pancreas[1] + 0.09);
const gland = (name, W, H, x, w, size) => {
  const p = crop(name, [0.06, 0, 0.94, cutOf(name)], x, 2, w, H - 4);
  // 뇌하수체는 아주 작아 점이 가리지 않게 가장자리에 댄다(기호는 왼쪽).
  const m = (a, lx, ly, t) => a === 'pituitary' ? tip([p.at(a)[0] - 6, p.at(a)[1]], lx, ly) + badge(lx, ly, t, size) : mark(p.at(a), lx, ly, t, size);
  return { p, m };
};
const n3Gland2 = () => {
  const { p, m } = gland('n3Gland2', 260, 336, 30, 200, 17);
  return svg(260, 336, p.g + m('pituitary', 30, 38, '㉠') + m('thyroid', 232, 106, '㉡') + m('pancreas', 236, 280, '㉢'));
};
const n3Gland = () => {
  const { p, m } = gland('n3Gland', 200, 246, 16, 168, 15);
  return svg(200, 246, p.g + m('pituitary', 18, 30, '㉠') + m('thyroid', 184, 76, '㉡') + m('pancreas', 184, 200, '㉢'));
};
const x0Gland = () => {
  const { p, m } = gland('x0Gland', 300, 235, 40, 220, 15);
  return svg(300, 235, p.g + m('pituitary', 52, 26, '㉠') + m('thyroid', 248, 74, '㉡') + m('pancreas', 248, 186, '㉢'));
};
// ── 혈당 조절
const t3Sugar = () => {
  const c = (x, w, l, o = {}) => card(x, 48, w, 48, l, { size: 13, fill: '#fff', ...o });
  return svg(300, 100, `<g transform="translate(0 -30)">` + c(2, 62, ['혈당량', '낮음']) + c(88, 54, ['이자']) + c(166, 30, ['㉠'], { fill: '#fff1c9' }) + c(218, 80, ['간:', '글리코젠', '→ 포도당'], {})
    + arrow(65, 72, 87, 72) + arrow(143, 72, 165, 72) + arrow(197, 72, 217, 72) + route([[258, 97], [258, 114], [176, 114]]) + T(140, 119, '혈당량 ↑', { size: 14 }) + '</g>');
};
const loop = (H, top, bottom, mid) => {
  const c = (x, y, w, h, l, o = {}) => card(x, y, w, h, l, { size: 14, fill: '#fff', ...o });
  return c(106, H / 2 - 26, 98, 52, mid, { fill: '#fff1c9', stroke: '#a86a00' }) + top(c) + bottom(c);
};
const n3Sugar = () => svg(300, 276, loop(276, c => c(4, 8, 92, 44, ['혈당량', '높음']) + c(122, 8, 50, 44, ['㉠'], { fill: '#e3efe6' }) + c(198, 8, 98, 44, ['간:', '글리코젠 저장'])
    + arrow(97, 30, 120, 30) + arrow(173, 30, 196, 30) + route([[248, 53], [248, 124], [205, 124]]) + route([[106, 124], [50, 124], [50, 54]], { dash: '5 4' }),
  c => c(4, 224, 92, 44, ['혈당량', '낮음']) + c(122, 224, 50, 44, ['㉡'], { fill: '#e3efe6' }) + c(198, 224, 98, 44, ['간:', '글리코젠 분해'])
    + arrow(97, 246, 120, 246) + arrow(173, 246, 196, 246) + route([[248, 223], [248, 152], [205, 152]]) + route([[106, 152], [50, 152], [50, 222]], { dash: '5 4' }), ['혈당량', '일정'])
  + T(78, 117, '높아지면', { size: 13 }) + T(78, 170, '낮아지면', { size: 13 }));
const d3Sugar = () => {
  const c = (x, y, w, h, l, o = {}) => card(x, y, w, h, l, { size: 14, fill: '#fff', ...o });
  const col = (x, a, b, k) => c(x, 62, 118, 44, a) + c(x + 22, 144, 74, 44, ['이자']) + c(x + 36, 226, 46, 40, [k], { fill: '#e3efe6' }) + c(x + 22, 306, 74, 44, ['간'])
    + arrow(x + 59, 107, x + 59, 142) + arrow(x + 59, 189, x + 59, 224) + arrow(x + 59, 267, x + 59, 304);
  return svg(300, 420, c(92, 6, 116, 36, ['정상 혈당량'], { fill: '#fff1c9', stroke: '#a86a00' }) + col(8, ['혈당량이', '높아짐'], '', '㉠') + col(174, ['혈당량이', '낮아짐'], '', '㉡')
    + route([[92, 24], [67, 24], [67, 60]]) + route([[208, 24], [233, 24], [233, 60]])
    + c(92, 372, 116, 44, ['혈당량 변화'], { fill: '#fff1c9', stroke: '#a86a00' }) + route([[67, 351], [67, 394], [90, 394]]) + route([[233, 351], [233, 394], [210, 394]])
    + route([[150, 371], [150, 44]], { dash: '6 5' }));
};
// ── 그래프
const g2Practice = () => {
  const G = plot({ x: 42, y: 30, w: 240, h: 150, xr: [0.4, 5.6], yr: [0, 35], xt: [], yt: [0, 5, 10, 15, 20, 25, 30, 35], size: 13 });
  const v = [30, 26, 22, 18, 15];
  return svg(300, 220, G.g + v.map((h, i) => rect(G.X(i + 1) - 13, G.Y(h), 26, G.Y(0) - G.Y(h), '#9db9a6', INK, 1.3) + T(G.X(i + 1), G.Y(h) - 6, h, { size: 13 }) + T(G.X(i + 1), G.Y(0) + 17, `${i + 1}일`, { size: 13, w: 600, halo: 0 })).join('')
    + T(3, 17, '평균 거리(cm)', { size: 13, anchor: 'start' }) + T(282, 216, '연습한 날', { size: 13, anchor: 'end' }));
};
const XS = [0, 30, 60, 90, 120, 180];
const sugarPlot = (h, o) => plot({ x: 42, y: 30, w: 244, h: h - 76, xr: [0, 180], xt: [0, 30, 60, 90, 120, 180], size: 12, xlab: '시간(분)', ...o });
const g3AB = () => {
  const G = sugarPlot(200, { yr: [0, 120], yt: [0, 20, 40, 60, 80, 100, 120], ylab: '호르몬의 양(상댓값)' });
  return svg(300, 200, G.g + series(G, XS, [10, 40, 55, 35, 20, 10]) + series(G, XS, [100, 80, 65, 75, 90, 100], { dash: '8 5', shape: 'sq' })
    + T(G.X(60), G.Y(55) + 22, 'A', { size: 17 }) + T(G.X(60), G.Y(65) - 11, 'B', { size: 17 }));
};
const g3Two = () => {
  const G = sugarPlot(200, { yr: [0, 320], yt: [0, 80, 160, 240, 320], ylab: '혈당량(mg/100 mL)' });
  return svg(300, 200, G.g + series(G, XS, [90, 130, 140, 120, 100, 90]) + series(G, XS, [190, 260, 290, 280, 270, 240], { dash: '8 5', shape: 'sq' })
    + T(G.X(150), G.Y(95) - 14, '(가)', { size: 15 }) + T(G.X(150), G.Y(255) - 12, '(나)', { size: 15 }));
};
const g3Curve = () => {
  const G = plot({ x: 42, y: 46, w: 244, h: 148, xr: [0, 180], yr: [60, 160], xt: [0, 60, 120, 180], yt: [60, 80, 100, 120, 140, 160], size: 13, xlab: '시간(분)' });
  return svg(300, 240, G.g + [60, 120].map(v => line(G.X(v), 46, G.X(v), 194, { stroke: SOFT, width: 1.6, dash: '6 4' })).join('')
    + series(G, XS, [90, 130, 140, 120, 100, 90], { width: 3 }) + ['(가)', '(나)', '(다)'].map((s, i) => T(G.X(30 + i * 60), 40, s, { size: 15 })).join('') + T(3, 16, '혈당량(mg/100 mL)', { size: 13, anchor: 'start' }));
};
const lines2 = (y1, y2, n1, n2, ylab, H, p1, p2) => {
  const G = plot({ x: 30, y: 30, w: 256, h: H - 76, xr: [0, 30], yr: [0, 100], xt: [0, 5, 10, 15, 20, 25, 30], yt: [], size: 12, xlab: '시간(분)' });
  const xs = [0, 5, 10, 15, 20, 25, 30];
  return svg(300, H, G.g + line(G.X(5), 30, G.X(5), H - 46, { stroke: SOFT, width: 1.6, dash: '3 4' }) + T(G.X(5) + 4, 43, '옮김', { size: 13, anchor: 'start' })
    + series(G, xs, y1) + series(G, xs, y2, { dash: '8 5', shape: 'sq' }) + T(G.X(p1[0]), G.Y(p1[1]), n1, { size: 14 }) + T(G.X(p2[0]), G.Y(p2[1]), n2, { size: 14 }) + T(3, 18, ylab, { size: 13, anchor: 'start' }));
};
const g3Cold = () => lines2([70, 70, 42, 30, 26, 25, 25], [30, 30, 48, 62, 70, 73, 74], 'A', 'B', '상댓값', 200, [27, 14], [27, 84]);
const g3Heat = () => lines2([44, 44, 60, 68, 72, 74, 74], [10, 10, 32, 54, 66, 72, 76], '피부 온도', '땀의 양', '상댓값', 250, [13, 80], [21, 46]);
const g3Twin = () => {
  const panel = (y, k, g, ins) => {
    const G = plot({ x: 38, y, w: 222, h: 76, xr: [0, 180], yr: [0, 320], xt: [0, 60, 120, 180], yt: [0, 100, 200, 300], size: 12 });
    const Y2 = v => r1(y + 76 - v / 64 * 76), q = XS.map((v, i) => [G.X(v), Y2(ins[i])]);
    return G.g + [0, 20, 40, 60].map(v => T(265, Y2(v) + 4, v, { size: 12, w: 600, anchor: 'start', halo: 0 })).join('') + line(260, y, 260, y + 76, { width: 1.8 })
      + series(G, XS, g) + path(P(q), { stroke: INK, width: 2.2, dash: '6 4' }) + q.map(([a, b]) => rect(a - 3.2, b - 3.2, 6.4, 6.4, '#fff', INK, 1.6)).join('') + T(G.X(150), y + (k === '(가)' ? 16 : 56), k, { size: 15 });
  };
  return svg(300, 252, line(8, 10, 32, 10, { width: 2.6 }) + circle(20, 10, 3.6, INK) + T(37, 15, '혈당량(왼쪽)', { size: 12, anchor: 'start' })
    + line(150, 10, 176, 10, { width: 2.2, dash: '6 4' }) + rect(160, 7, 6.4, 6.4, '#fff', INK, 1.6) + T(181, 15, '인슐린(오른쪽)', { size: 12, anchor: 'start' })
    + panel(30, '(가)', [90, 130, 140, 120, 100, 90], [10, 40, 55, 35, 20, 10]) + panel(146, '(나)', [190, 260, 290, 280, 270, 240], [10, 12, 14, 14, 12, 10]) + T(150, 249, '시간(분)', { size: 12 }));
};
const x4Liver = () => {
  const bead = (x, y) => circle(x, y, 4.3, '#fff', INK, 1.5);
  const chain = (x, y, n, dy) => { const q = Array.from({ length: n }, (_, i) => [x + i * 9.4, y + (i % 2 ? dy : 0)]); return path(P(q), { width: 1.8 }) + q.map(p => circle(p[0], p[1], 4.3, '#8a8170', INK, 1.3)).join(''); };
  const free = list => list.map(([a, b]) => bead(a, b)).join('');
  const cell = x => `<path d="M${x + 34} 14H${x + 108}L${x + 138} 104L${x + 108} 194H${x + 34}L${x + 6} 104Z" fill="#fbf1ea" stroke="#8d5c48" stroke-width="2.4" stroke-linejoin="round"/>`;
  const A = [[40, 30], [58, 36], [78, 28], [98, 34], [34, 50], [52, 56], [72, 48], [92, 54], [112, 50], [26, 74], [46, 78], [66, 72], [88, 80], [110, 74], [122, 92], [20, 96], [38, 100], [58, 94], [102, 100], [30, 120], [50, 124], [72, 114], [94, 122], [116, 116], [34, 142], [56, 146], [76, 138], [100, 146], [116, 138], [42, 164], [64, 168], [86, 160], [102, 172], [44, 182], [68, 184], [88, 180]];
  const B = [[44, 30], [96, 32], [24, 98], [122, 108], [46, 176], [98, 178]];
  return svg(300, 235, cell(2) + cell(154) + free(A.map(([a, b]) => [a + 2, b])) + chain(52, 110, 6, -9) + chain(46, 88, 6, 8)
    + free(B.map(([a, b]) => [a + 154, b])) + [[188, 46, 7, 8], [208, 68, 7, -8], [178, 92, 7, 8], [214, 116, 7, -8], [180, 138, 7, 8], [196, 164, 7, -8]].map(([x, y, n, d]) => chain(x, y, n, d)).join('')
    + gn(74, 218, '(가)', 16) + gn(226, 218, '(나)', 16));
};
const n3Skin = () => {
  const a = img('n3SkinA', 2, 6, 145, 170), b = img('n3SkinB', 153, 6, 145, 170);
  return svg(300, 202, a.g + b.g + gn(74, 196, '(가)', 16) + gn(226, 196, '(나)', 16));
};

export const FIGQ = { n1Iris, n1Iris2, e1Iris, n1Eye, e1Eye, x1Eye, x0Light, n1Ear, e1Ear, x0Ear, e1Ear2, t2Smell, n1Path, x7Sense, n2Neuron, x0Sheath, x0Sheath2, n2Three, e2Neuron, x2Neuron, n2Brain, t2Path8, n2Path, e2Path, x3Arc, x5Damage, x1Path, x6Spin, n3Gland2, n3Gland, x0Gland, t3Sugar, n3Sugar, d3Sugar, g2Practice, g3AB, g3Two, g3Curve, g3Cold, g3Heat, g3Twin, x4Liver, n3Skin };
