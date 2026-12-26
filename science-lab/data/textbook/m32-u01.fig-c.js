// 중3-2 1단원 「자극과 반응」 개념·탐구·읽기 그림과 개념 지도. 생김새는 3D 사진, 이름표·길·그래프는 SVG.
import { svg, T, P, path, line, rect, circle, arrow, route, lead, lab, img, crop, scene, card, box, badge, plot, series, put, SHOTS, INK, SOFT, RED, BLUE, GOLD, PURPLE, r1 } from './m32-u01.kit.js';

// ── 눈
const c1Eye = () => {
  const p = img('c1Eye', 92, 6, 340, 258), at = p.at, eye = at('fovea');
  const y0 = at('pupil')[1];
  const R = 392;
  return svg(480, 270, p.g
    + arrow(8, y0, at('cornea')[0] - 2, y0, { color: GOLD, width: 3.4 }) + line(at('cornea')[0], y0, eye[0] - 12, eye[1], { stroke: '#f0a500', width: 2.2, dash: '7 4' })
    + T(10, y0 - 9, '빛', { size: 16, anchor: 'start', fill: GOLD })
    + lab(at('ciliary'), 72, 34, '섬모체', { anchor: 'end', size: 15 })
    + lab(at('iris'), 72, 78, '홍채', { anchor: 'end', size: 15 })
    + lab(at('pupil'), 72, 180, '동공', { anchor: 'end', size: 15 })
    + lab(at('lens'), 72, 220, '수정체', { anchor: 'end', size: 15 })
    + lab([at('cornea')[0] + 5, at('cornea')[1] + 62], 72, 260, '각막', { anchor: 'end', size: 15 })
    + lab(at('choroid'), R, 20, '맥락막', { size: 15 })
    + lab(at('retina'), R + 14, 48, '망막', { size: 15 })
    + T(at('vitreous')[0] - 6, at('vitreous')[1] - 8, '유리체', { size: 15 })
    + lab(at('fovea'), R + 34, 112, '황반', { size: 15 })
    + lab(at('blind'), R + 34, 160, '맹점', { size: 15 })
    + lab(at('nerve'), R + 12, 246, '시각 신경', { size: 15 }));
};
const c1Iris = () => {
  const a = img('c1IrisL', 6, 4, 196, 156), b = img('c1IrisD', 278, 4, 196, 156);
  const m = 240;
  return svg(480, 190, a.g + b.g
    + lead(a.at('iris'), m - 22, 62) + lead([2 * b.at('pupil')[0] - b.at('iris')[0], b.at('iris')[1]], m + 22, 62) + T(m, 67, '홍채', { size: 15 })
    + lead(a.at('pupil'), m - 22, 108) + lead(b.at('pupil'), m + 22, 108) + T(m, 113, '동공', { size: 15 })
    + T(104, 178, '밝을 때: 동공이 작아짐', { size: 15 }) + T(376, 178, '어두울 때: 동공이 커짐', { size: 15 }));
};
const c1Lens = () => {
  const one = (name, x, near) => {
    const p = img(name, x + 84, 4, 100, 144), F = p.at('front'), B = p.at('back'), R = x + 212, cy = F[1];
    const ret = path(`M${R - 6} ${cy - 46}Q${R + 12} ${cy} ${R - 6} ${cy + 46}`, { stroke: '#a3492a', width: 5 });
    const src = near ? [x + 46, cy] : null;
    const rays = [-20, 20].map(d => (near ? line(src[0], src[1], F[0] + 4, cy + d, { stroke: '#e08e00', width: 2 }) : arrow(x + 40, cy + d, x + 78, cy + d, { color: '#e08e00', width: 2, h: 8 }) + line(x + 76, cy + d, F[0] + 4, cy + d, { stroke: '#e08e00', width: 2 }))
      + line(F[0] + 4, cy + d, B[0], cy + d * 0.82, { stroke: '#e08e00', width: 2 }) + line(B[0], cy + d * 0.82, R + 2, cy, { stroke: '#e08e00', width: 2 })).join('') + circle(R + 2, cy, 3.6, '#e08e00', '#fff', 1);
    return p.g + ret + rays + (near ? circle(src[0], cy, 4.5, INK) : '')
      + lab(p.at('ciliary'), x + 76, 20, '섬모체', { anchor: 'end', size: 14 })
      + lead([p.at('lens')[0], p.at('lens')[1] + 24], x + 76, 126) + T(x + 74, 131, '수정체', { size: 14, anchor: 'end' })
      + T(R + 2, cy + 62, '망막', { size: 14 });
  };
  return svg(480, 190, one('c1LensNear', 0, true) + one('c1LensFar', 240, false)
    + line(240, 8, 240, 182, { stroke: '#c9bda2', width: 1.2 })
    + T(120, 166, '가까운 곳을 볼 때', { size: 15 }) + T(120, 185, '섬모체 수축 → 두꺼워짐', { size: 14, w: 600 })
    + T(360, 166, '먼 곳을 볼 때', { size: 15 }) + T(360, 185, '섬모체 이완 → 얇아짐', { size: 14, w: 600 }));
};
// ── 귀
const c1Ear = () => {
  const p = img('c1Ear', 30, 24, 420, 222), at = p.at;
  const go = [[at('pinna')[0] + 26, at('canal')[1] + 6], at('canal'), [at('drum')[0], at('drum')[1] + 2], at('stapes'), [at('cochlea')[0] - 22, at('cochlea')[1] - 6], [at('cochlea')[0] + 2, at('cochlea')[1] + 3], at('hearNerve')];
  return svg(480, 270, p.g + route(go, { color: '#e06a00', width: 3, h: 11, dash: '8 4' })
    + lab([at('pinna')[0] + 8, at('pinna')[1] + 108], 8, 262, '귓바퀴', { size: 15 })
    + lab(at('canal'), 112, 214, '외이도', { size: 15, anchor: 'middle' })
    + lab([at('drum')[0] - 2, at('drum')[1] + 12], 190, 242, '고막', { size: 15, anchor: 'middle' })
    + lab(at('malleus'), 196, 44, '귓속뼈', { size: 15, anchor: 'middle' })
    + lab(at('semi'), 292, 18, '반고리관', { size: 15, anchor: 'middle' })
    + lab(at('vestibule'), 388, 40, '전정 기관', { size: 15 })
    + lab([at('balanceNerve')[0] + 8, at('balanceNerve')[1]], 474, 84, '평형 감각 신경', { size: 15, anchor: 'end' })
    + lab(at('hearNerve'), 474, 214, '청각 신경', { size: 15, anchor: 'end' })
    + lab([at('cochlea')[0] - 6, at('cochlea')[1] + 16], 378, 240, '달팽이관', { size: 15 })
    + lab(at('tube'), 300, 264, '귀인두관', { size: 15, anchor: 'end' }));
};
// ── 코와 혀
const c1Smell = () => {
  const n = img('c1Nose', 0, 30, 100, 118), o = img('c1Olf', 104, 30, 126, 124), tg = img('c1Tongue', 252, 40, 78, 98), bu = img('c1Bud', 340, 30, 136, 124);
  const e = n.at('cells'), t = tg.at('side');
  return svg(480, 220, n.g + o.g + tg.g + bu.g
    + circle(e[0] + 4, e[1], 13, 'none', INK, 1.6) + line(e[0] + 15, e[1] - 6, 110, 34, { stroke: SOFT, width: 1.2, dash: '4 3' }) + line(e[0] + 15, e[1] + 7, 110, 140, { stroke: SOFT, width: 1.2, dash: '4 3' })
    + circle(t[0] - 10, t[1] + 8, 9, 'none', INK, 1.6) + line(t[0] - 3, t[1] + 2, 344, 34, { stroke: SOFT, width: 1.2, dash: '4 3' }) + line(t[0] - 3, t[1] + 15, 344, 144, { stroke: SOFT, width: 1.2, dash: '4 3' })
    + T(115, 18, '코: 냄새를 맡는 곳', { size: 16 }) + T(362, 18, '혀: 맛을 보는 곳', { size: 16 })
    + lab(o.at('cell'), 120, 180, '후각 세포', { size: 15, anchor: 'middle' })
    + lab([o.at('bulb')[0] + 30, o.at('bulb')[1] + 1], 232, 184, '후각 신경', { size: 15, anchor: 'end' })
    + lab(bu.at('cell'), 372, 180, '맛세포', { size: 15, anchor: 'middle' })
    + lab([bu.at('nerve')[0], bu.at('nerve')[1] - 2], 474, 180, '미각 신경', { size: 15, anchor: 'end' })
    + lab(bu.at('bud'), 262, 168, '맛봉오리', { size: 15, anchor: 'middle' })
    + T(115, 213, '기체 상태의 물질', { size: 15, w: 600, fill: '#1c6b45' }) + T(392, 213, '침에 녹은 물질', { size: 15, w: 600, fill: '#1c6b45' }));
};
const c1Skin = () => {
  const p = img('c1Skin', 66, 18, 330, 222), at = p.at;
  return svg(480, 250, p.g
    + lab(at('touch'), 250, 16, '촉점', { size: 15, anchor: 'middle' })
    + lab(at('pain'), 418, 40, '통점', { size: 15 })
    + lab(at('cold'), 418, 96, '냉점', { size: 15 })
    + lab(at('pressure'), 418, 150, '압점', { size: 15 })
    + lab(at('warm'), 244, 246, '온점', { size: 15, anchor: 'middle' })
    + lab([at('nerve')[0] - 8, at('nerve')[1]], 414, 208, '감각 신경', { size: 15 })
    + lab([at('epidermis')[0] - 320 + 12, at('epidermis')[1] + 4], 52, 62, '표피', { size: 14, anchor: 'end', fill: SOFT })
    + lab([at('dermis')[0] - 318 + 12, at('dermis')[1] + 6], 52, 140, '진피', { size: 14, anchor: 'end', fill: SOFT }));
};
// ── 뉴런과 신경계
const c2Neuron = () => {
  const p = img('c2Neuron', 10, 20, 460, 160), at = p.at;
  return svg(480, 200, p.g
    + lab(at('dendrite'), 110, 22, '가지 돌기', { size: 15 })
    + lab([at('soma')[0] + 4, at('soma')[1] + 8], 138, 160, '신경 세포체', { size: 15 })
    + lab(at('nucleus'), 204, 26, '핵', { size: 15 })
    + lab(at('node'), 236, 56, '축삭 돌기', { size: 15, anchor: 'middle' })
    + lab(at('myelin'), 330, 144, '말이집', { size: 15, anchor: 'middle' })
    + lab([at('terminal')[0] - 14, at('terminal')[1]], 476, 46, '축삭 돌기 끝', { size: 15, anchor: 'end' })
    + arrow(190, 184, 430, 184, { color: '#c35a00', width: 3 }) + T(180, 189, '신호의 방향', { size: 15, anchor: 'end', fill: '#a14a00' }));
};
const c2Chain = () => {
  const p = img('c2Chain', 4, 36, 472, 122), at = p.at;
  return svg(480, 200, p.g
    + lab([at('skin')[0] + 10, at('skin')[1] - 6], 4, 176, '피부(감각 기관)', { size: 15 })
    + lab(at('sensory'), 118, 24, '감각 뉴런', { size: 15, anchor: 'middle' })
    + lab(at('inter'), 228, 24, '연합 뉴런', { size: 15, anchor: 'middle' })
    + lab([at('cord')[0] + 22, at('cord')[1] + 12], 312, 24, '척수', { size: 15, anchor: 'middle' })
    + lab(at('motor'), 312, 180, '운동 뉴런', { size: 15, anchor: 'middle' })
    + lab([at('muscle')[0], at('muscle')[1]], 476, 180, '근육(반응 기관)', { size: 15, anchor: 'end' })
    + arrow(24, 194, 456, 194, { color: '#c35a00', width: 2.6 }));
};
const c2System = () => {
  const p = img('c2System', 170, 2, 140, 296), at = p.at;
  return svg(480, 300, p.g
    + T(70, 62, '중추 신경계', { size: 18, fill: RED }) + lab(at('brain'), 112, 24, '뇌', { size: 16, anchor: 'end', fill: RED }) + lab(at('cord'), 112, 112, '척수', { size: 16, anchor: 'end', fill: RED })
    + line(128, 22, 128, 108, { stroke: RED, width: 1.6 }) + line(122, 22, 128, 22, { stroke: RED, width: 1.6 }) + line(122, 108, 128, 108, { stroke: RED, width: 1.6 })
    + T(398, 62, '말초 신경계', { size: 18, fill: BLUE }) + T(398, 90, '감각 신경', { size: 16 }) + T(398, 112, '운동 신경', { size: 16 })
    + lead(at('peripheral'), 348, 96) + lead(at('leg'), 348, 108));
};
const c2Brain = () => {
  const p = img('c2Brain', 122, 4, 236, 264), at = p.at;
  return svg(480, 270, p.g
    + lab(at('cerebrum'), 96, 40, '대뇌', { size: 17, anchor: 'end' })
    + lab([at('diencephalon')[0] - 14, at('diencephalon')[1]], 96, 122, '간뇌', { size: 17, anchor: 'end' })
    + lab(at('midbrain'), 392, 112, '중간뇌', { size: 17 })
    + lab(at('cerebellum'), 392, 164, '소뇌', { size: 17 })
    + lab(at('medulla'), 96, 192, '연수', { size: 17, anchor: 'end' })
    + lab(at('cord'), 96, 238, '척수', { size: 17, anchor: 'end' }));
};
// 반응의 길: 위는 의식적 반응, 아래는 무조건 반사
const c2Reflex = () => {
  const eye = img('c1Eye', 6, 30, 74, 58), br = img('n2Brain', 196, 2, 66, 80), cord = img('n2ThreeInter', 194, 134, 76, 60), skin = img('c1Skin', 4, 176, 90, 60);
  const m = crop('n2ThreeMotor', [0.56, 0.08, 1, 0.94], 388, 38, 86, 58), m2 = crop('n2ThreeMotor', [0.56, 0.08, 1, 0.94], 388, 182, 86, 58);
  const A = '#c35a00', B = BLUE;
  return svg(480, 270, eye.g + br.g + cord.g + skin.g + m.g + m2.g
    + route([[84, 56], [190, 46]], { color: A, width: 3 }) + T(136, 38, '시각 신경', { size: 14, fill: A })
    + route([[252, 74], [254, 132]], { color: A, width: 3 }) + T(245, 112, '명령', { size: 14, anchor: 'end', fill: A })
    + route([[272, 144], [384, 76]], { color: A, width: 3 }) + T(320, 96, '운동 신경', { size: 14, anchor: 'end', fill: A })
    + route([[96, 196], [190, 172]], { color: B, width: 3, dash: '9 4' }) + T(140, 170, '감각 신경', { size: 14, fill: B })
    + route([[272, 176], [384, 208]], { color: B, width: 3, dash: '9 4' }) + T(328, 182, '운동 신경', { size: 14, fill: B })
    + route([[212, 132], [212, 84]], { color: B, width: 2, h: 9, dash: '3 4' }) + T(204, 106, '느낌은 대뇌로', { size: 14, anchor: 'end', fill: B })
    + T(42, 104, '눈', { size: 15 }) + T(164, 18, '대뇌', { size: 15 }) + T(232, 214, '척수', { size: 15 }) + T(49, 252, '손의 피부', { size: 15 }) + T(432, 112, '손의 근육', { size: 15 }) + T(432, 252, '팔의 근육', { size: 15 })
    + T(356, 26, '의식적 반응(실선)', { size: 15, fill: A }) + T(250, 264, '무조건 반사(긴 점선)', { size: 15, fill: B }));
};
// ── 호르몬
const c3Gland = () => {
  const p = crop('c3Gland', [0.1, 0, 0.9, Math.min(1, SHOTS.c3Gland.at.pancreas[1] + 0.09)], 6, 2, 164, 246), at = p.at;
  const row = (y, a, b) => T(182, y, a, { size: 14, anchor: 'start' }) + T(182, y + 17, b, { size: 13, w: 600, anchor: 'start', fill: SOFT });
  return svg(300, 250, p.g + lead(at('pituitary'), 178, 33) + row(38, '뇌하수체', '성장호르몬')
    + lead(at('thyroid'), 178, 83) + row(88, '갑상샘', '티록신')
    + lead(at('pancreas'), 178, 169) + row(174, '이자', '인슐린·글루카곤'));
};
const c3Compare = () => {
  const n = img('n2ThreeMotor', 2, 74, 210, 70);
  const vx = 262, vw = 214;
  let v = rect(vx, 92, vw, 34, '#f6c9c4', '#b5473a', 2, 16);
  for (let i = 0; i < 16; i++) v += circle(vx + 14 + i * 12.6, 101 + (i % 3) * 8, 3.6, '#7b3fa0', '#fff', .8);
  for (let i = 0; i < 6; i++) v += circle(vx + 28 + i * 33, 98 + ((i + 1) % 3) * 11, 4.6, '#d4453a');
  const cell = (x, y, hit) => `<ellipse cx="${x}" cy="${y}" rx="28" ry="20" fill="${hit ? '#ffe7a8' : '#ece7dc'}" stroke="${hit ? '#a86a00' : '#9b927d'}" stroke-width="${hit ? 2.4 : 1.4}"/>` + circle(x, y, 7, hit ? '#c58b2a' : '#b3ab98');
  return svg(480, 230, n.g + v
    + cell(296, 174, true) + cell(369, 180, false) + cell(442, 174, true)
    + [296, 442].map(x => arrow(x, 128, x, 151, { color: '#7b3fa0', width: 2.4, h: 9 })).join('')
    + T(106, 20, '신경', { size: 19 }) + T(370, 20, '호르몬', { size: 19 })
    + T(106, 46, '뉴런을 따라 빠르게', { size: 15, w: 600 }) + T(370, 46, '혈액을 따라 느리게', { size: 15, w: 600 })
    + lab(n.at('soma'), 20, 166, '뉴런', { size: 14 }) + lab([n.at('muscle')[0], n.at('muscle')[1] - 4], 176, 166, '근육', { size: 14, anchor: 'middle' })
    + lab([vx + 26, 93], 282, 76, '혈관', { size: 14, anchor: 'middle' }) + lab([vx + 115, 101], 410, 76, '호르몬', { size: 14, anchor: 'middle' })
    + T(296, 212, '표적 세포', { size: 14 }) + T(442, 212, '표적 세포', { size: 14 }) + T(369, 217, '다른 세포', { size: 13, w: 600, fill: SOFT })
    + line(240, 10, 240, 220, { stroke: '#c9bda2', width: 1.2 }));
};
const c3Sugar = () => {
  const A = '#b5271f', B = '#1f56ad';
  const c = (x, y, w, l, stroke) => card(x, y, w, 46, l, { size: 14, stroke });
  return svg(480, 230,
    card(188, 92, 104, 46, ['혈당량', '일정'], { size: 15, fill: '#fff1c9', stroke: '#a86a00' })
    + c(6, 8, 108, ['혈당량', '높아짐'], A) + c(134, 8, 98, ['이자에서', '인슐린'], A) + c(256, 8, 126, ['간: 포도당', '→ 글리코젠'], A) + c(402, 8, 74, ['세포의', '흡수'], A)
    + arrow(115, 31, 133, 31, { color: A }) + arrow(233, 31, 255, 31, { color: A }) + arrow(383, 31, 401, 31, { color: A })
    + route([[438, 56], [438, 104], [296, 104]], { color: A }) + T(368, 96, '혈당량 낮아짐', { size: 14, fill: A })
    + route([[190, 100], [60, 100], [60, 56]], { color: A, dash: '5 4' }) + T(122, 92, '높아지면', { size: 13, fill: A })
    + c(6, 176, 108, ['혈당량', '낮아짐'], B) + c(134, 176, 98, ['이자에서', '글루카곤'], B) + c(256, 176, 126, ['간: 글리코젠', '→ 포도당'], B)
    + arrow(115, 199, 133, 199, { color: B }) + arrow(233, 199, 255, 199, { color: B })
    + route([[383, 199], [438, 199], [438, 126], [296, 126]], { color: B }) + T(368, 143, '혈당량 높아짐', { size: 14, fill: B })
    + route([[190, 130], [60, 130], [60, 174]], { color: B, dash: '5 4' }) + T(122, 148, '낮아지면', { size: 13, fill: B }));
};
const c3Temp = () => {
  const a = img('tempCold', 4, 34, 230, 172), b = img('tempHot', 246, 34, 230, 172);
  const steps = [['피부에서', '온도를 느낌'], ['간뇌가', '명령'], ['혈관·근육·', '땀샘이 반응'], ['체온', '일정']];
  const flow = steps.map((l, i) => card(6 + i * 122, 262, 100, 46, l, { size: 14, fill: i === 3 ? '#fff1c9' : '#fff', stroke: i === 3 ? '#a86a00' : '#8d836c' }) + (i ? arrow(6 + i * 122 - 21, 285, 6 + i * 122 - 1, 285, { h: 9, width: 2 }) : '')).join('');
  return svg(480, 312, flow + a.g + b.g + T(119, 20, '추울 때', { size: 18, fill: BLUE }) + T(361, 20, '더울 때', { size: 18, fill: RED })
    + lab(a.at('vessel'), 148, 224, '혈관이 좁아짐', { size: 15, anchor: 'middle' })
    + lab(a.at('hair'), 30, 46, '털이 섬', { size: 15 })
    + lab(b.at('vessel'), 396, 224, '혈관이 넓어짐', { size: 15, anchor: 'middle' })
    + lab(b.at('drop'), 270, 46, '땀', { size: 15 })
    + lab(b.at('sweat'), 278, 224, '땀샘', { size: 15, anchor: 'middle' })
    + T(119, 245, '빠져나가는 열이 줄어듦', { size: 14, w: 600 }) + T(361, 245, '빠져나가는 열이 늘어남', { size: 14, w: 600 }));
};
// ── 탐구
const i1Card = () => svg(480, 100, rect(1, 1, 478, 98, '#fff', '#2a241c', 1.6, 6)
  + line(91, 50, 121, 50, { width: 4 }) + line(106, 35, 106, 65, { width: 4 }) + circle(374, 50, 7.5, '#000'));
const i4Pupil = () => {
  const p = scene('i4Pupil', 0, 0, 300, 210);
  return svg(300, 210, p.g + lab(p.at('mirror'), 6, 48, '손거울', { size: 15 }) + lab([p.at('ruler')[0] + 34, p.at('ruler')[1]], 186, 40, '투명한 자', { size: 15, anchor: 'middle' }));
};
const i2Ruler = () => {
  const p = scene('i2Ruler', 2, 8, 336, 130), k = scene('kneeTap', 344, 30, 134, 104);
  return svg(480, 170, p.g + k.g
    + lab([p.at('ruler')[0], p.at('ruler')[1] - 8], 224, 32, '자', { size: 15 })
    + lab(p.at('zero'), 222, 96, '0 눈금', { size: 15 })
    + lab(k.at('tap'), 420, 56, '고무망치', { size: 16, anchor: 'middle' })
    + T(170, 160, '떨어지는 자 잡기', { size: 15 }) + T(411, 160, '무릎 반사', { size: 15 }));
};
const i3Graph = () => {
  const xs = [0, 30, 60, 90, 120, 180], g = [90, 130, 140, 120, 100, 90], ins = [10, 40, 55, 35, 20, 10];
  // 표: 이 그래프의 값
  const rows = [['시간(분)', xs, '#e8ece0'], ['혈당량(mg/100 mL)', g, '#fff'], ['인슐린(상댓값)', ins, '#fff']];
  const tab = rows.map(([h, v, fill], r) => { const y = 2 + r * 26; return rect(2, y, 152, 26, '#f1ede2', '#8d836c', 1) + T(78, y + 18, h, { size: 13, halo: 0 }) + v.map((n, i) => rect(154 + i * 54, y, 54, 26, fill, '#8d836c', 1) + T(181 + i * 54, y + 18, n, { size: 13, w: r ? 500 : 700, halo: 0 })).join(''); }).join('');
  const top = 112, ht = 160;
  const G = plot({ x: 46, y: top, w: 372, h: ht, xr: [0, 180], yr: [60, 160], xt: [0, 30, 60, 90, 120, 150, 180], yt: [60, 80, 100, 120, 140, 160], size: 13 });
  const Y2 = v => r1(top + ht - v / 100 * ht);
  const q = xs.map((v, i) => [G.X(v), Y2(ins[i])]);
  return svg(480, 312, tab + G.g + [0, 20, 40, 60, 80, 100].map(v => line(418, Y2(v), 422, Y2(v)) + T(426, Y2(v) + 4.6, v, { size: 13, w: 600, anchor: 'start', halo: 0 })).join('') + line(418, top, 418, top + ht, { width: 1.8 })
    + series(G, xs, g, { color: RED }) + path(P(q), { stroke: BLUE, width: 2.6, dash: '8 5' }) + q.map(([a, b]) => rect(a - 3.5, b - 3.5, 7, 7, BLUE, '#fff', 1)).join('')
    + T(G.X(60), G.Y(140) - 10, '혈당량', { size: 14, fill: RED }) + T(G.X(62) + 8, Y2(55) + 2, '인슐린', { size: 14, fill: BLUE, anchor: 'start' })
    + T(4, top - 14, '혈당량(mg/100 mL)', { size: 13, anchor: 'start', fill: RED }) + T(476, top - 14, '인슐린(상댓값)', { size: 13, anchor: 'end', fill: BLUE })
    + T(232, 308, '시간(분)', { size: 13 }));
};
const steamInsulin = () => {
  const p = scene('steamInsulin', 0, 0, 480, 200);
  return svg(480, 200, p.g + lab(p.at('bottle'), 196, 40, '이자에서 뽑은 액', { size: 16, anchor: 'end' }));
};
// ── 개념 지도
const map = ({ blank = false, answer = false } = {}) => {
  const slot = (x, y, w, h, word, key, size = 13) => !blank ? card(x, y, w, h, [word], { size, fill: '#fff' })
    : box(x, y, w, h, answer ? '#fff' : '#ececec', '#777') + T(x + w / 2, y + h / 2 + size * 0.36, answer ? `${key} ${word}` : key, { size, halo: 0, fill: answer ? '#c21b1b' : INK });
  const head = (x, y, w, h, l) => card(x, y, w, h, l, { size: 14, fill: '#e3efe6', stroke: '#2f6b4a' });
  const small = (x, y, w, s) => T(x + w / 2, y, s, { size: 12, w: 600, halo: 0, fill: SOFT });
  return svg(480, 150,
    head(4, 14, 48, 34, ['자극']) + head(70, 14, 84, 34, ['감각 기관']) + slot(172, 14, 82, 34, '감각 뉴런', '㉠') + head(272, 14, 74, 34, ['뇌·척수']) + card(364, 14, 66, 34, ['운동 뉴런'], { size: 12, fill: '#fff' }) + head(442, 14, 34, 34, ['반응'])
    + [[52, 70], [154, 172], [254, 272], [346, 364], [430, 442]].map(([a, b]) => arrow(a + 1, 31, b - 1, 31, { h: 8, width: 1.8 })).join('')
    + small(70, 62, 84, '눈 · 귀 · 코') + small(70, 77, 84, '혀 · 피부')
    + line(309, 48, 309, 64, { width: 1.4 }) + line(222, 64, 436, 64, { width: 1.4 })
    + [['대뇌', 222], ['소뇌', 266], ['간뇌', 310], ['중간뇌', 354], ['연수', 402]].map(([s, x], i) => { const w = i === 3 ? 44 : 40, xx = x; return line(xx + w / 2, 64, xx + w / 2, 72, { width: 1.4 }) + (s === '소뇌' ? slot(xx, 72, w, 28, s, '㉡', 12) : card(xx, 72, w, 28, [s], { size: 12, fill: '#fff' })); }).join('')
    + head(4, 108, 68, 34, ['호르몬']) + card(90, 108, 80, 34, ['성장호르몬'], { size: 12, fill: '#fff' }) + card(176, 108, 54, 34, ['티록신'], { size: 12, fill: '#fff' }) + slot(236, 108, 60, 34, '인슐린', '㉢', 12) + card(302, 108, 58, 34, ['글루카곤'], { size: 12, fill: '#fff' }) + head(402, 108, 72, 34, ['항상성'])
    + arrow(73, 125, 89, 125, { h: 8, width: 1.8 }) + arrow(362, 125, 400, 125, { h: 8, width: 1.8 }));
};

export const FIGC = { map, c1Eye, c1Iris, c1Lens, c1Ear, c1Smell, c1Skin, c2Neuron, c2Chain, c2System, c2Brain, c2Reflex, c3Gland, c3Compare, c3Sugar, c3Temp, i1Card, i4Pupil, i2Ruler, i3Graph, steamInsulin };
