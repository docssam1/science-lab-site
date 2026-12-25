// 5-1 4단원 「우리 몸의 구조와 기능」 교재 그림. 3D로 찍은 그림(tools/textbook-3d)에 이름표와 글자만 얹는다.
import { C, svg, txt, tag, shots } from '../../textbook/figures.js';
import { SHOTS } from './s51-u04.shots.js';

const put = shots('s51-u04', SHOTS);
const G = '#2f6b4a', GD = '#1e4631';
const panel = (x, y, w, h, fill = '#f7f2e7') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const label = (x, y, t, o = {}) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, ...o });
const mark = (x, y, t) => txt(x, y, t, { size: 11.5, w: 700, fill: C.ink, anchor: 'start' });
const lead = ([x, y], tx, ty, color = C.ink) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${color}" stroke-width=".9" fill="none"/><circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`;
// 그림 옆 이름표. p.at(k)를 (x, y)의 글자와 잇는다
const side = (p, k, x, y, t, size = 11.5) => { const a = x < p.at(k)[0] ? 'end' : 'start'; return lead(p.at(k), x + (a === 'end' ? 4 : -4), y - 4) + txt(x, y, t, { size, w: 700, fill: C.ink, anchor: a }); };
const tags = (p, list) => list.map(([k, x, y, t]) => lead(p.at(k), x + (x < p.at(k)[0] ? 9 : -9), y) + tag(x, y, t)).join('');
// 이름표 없는 그림 줄(단원 정리)
const pics = (names, { w = 480, h = 100, gap = 10 } = {}) => { const cw = (w - gap * (names.length - 1)) / names.length; return svg(w, h, names.map((n, i) => { const x = i * (cw + gap); return panel(x, 0, cw, h) + put.fit(n, x + 8, 5, cw - 16, h - 10).g; }).join('')); };
// 한 줄 카드. [[그림, 이름]]
const row = (list, { w = 480, h = 118, gap = 8, size = 11.5 } = {}) => { const n = list.length, cw = (w - gap * (n - 1)) / n; return svg(w, h, list.map(([name, a], i) => { const x = i * (cw + gap); return panel(x, 0, cw, h) + put.fit(name, x + 6, 5, cw - 12, h - 30).g + txt(x + cw / 2, h - 8, a, { size, w: 700, fill: C.ink }); }).join('')); };
const two = (a, b, ta, tb, { w = 480, h = 180 } = {}) => { const cw = (w - 10) / 2; return svg(w, h, [[a, ta, 0], [b, tb, cw + 10]].map(([n, t, x]) => panel(x, 0, cw, h) + put.fit(n, x + 8, 6, cw - 16, h - 30).g + label(x + cw / 2, h - 8, t, { size: 15 })).join('')); };

export const FIG = {
  // ── 뼈와 근육
  skel: () => { const p = put.fit('skeleton', 50, 2, 134, 320); return svg(234, 326, `${p.g}${[['skull', 172, 24, '머리뼈'], ['ribs', 42, 104, '갈비뼈'], ['humerus', 184, 92, '팔뼈'], ['spine', 184, 144, '척추뼈'], ['pelvis', 40, 158, '골반뼈'], ['femur', 42, 214, '다리뼈']].map(([k, x, y, t]) => side(p, k, x, y, t)).join('')}`); },
  skelQ: () => { const p = put.fit('skeleton', 62, 2, 112, 270); return svg(236, 276, `${p.g}${tags(p, [['skull', 200, 24, '㉠'], ['ribs', 36, 74, '㉡'], ['spine', 204, 130, '㉢'], ['femur', 40, 184, '㉣']])}`); },
  bones: () => row([['b-skull', '머리뼈'], ['b-ribs', '갈비뼈'], ['b-spine', '척추뼈'], ['b-arm', '팔뼈'], ['b-leg', '다리뼈']], { h: 128 }),
  boneQ: () => { const L = ['b-spine', 'b-skull', 'b-ribs', 'b-leg']; return svg(480, 162, L.map((n, i) => { const x = i * 122; return panel(x, 0, 114, 162) + put.fit(n, x + 8, 22, 98, 134).g + tag(x + 14, 14, '㉠㉡㉢㉣'[i]); }).join('')); },
  armMove: () => { const a = put.fit('arm-straight', 72, 4, 100, 196), b = put.fit('arm-bent', 306, 4, 160, 196); return svg(480, 222, `${panel(0, 0, 234, 222)}${panel(246, 0, 234, 222)}${a.g}${b.g}${side(a, 'bicep', 188, 58, '안쪽 근육')}${side(a, 'tricep', 54, 90, '바깥쪽 근육')}${side(a, 'elbow', 188, 124, '관절')}${side(b, 'bicep', 420, 40, '안쪽 근육')}${side(b, 'tricep', 296, 98, '바깥쪽 근육')}${side(b, 'elbow', 296, 176, '관절')}${label(117, 216, '팔을 폈을 때')}${label(363, 216, '팔을 굽혔을 때')}`); },
  armQ: () => { const p = put.fit('arm-straight', 100, 4, 120, 244); return svg(300, 252, `${p.g}${tags(p, [['bicep', 232, 66, '㉠'], ['tricep', 68, 96, '㉡']])}`); },
  armModel: () => { const a = put.fit('model-flat', 4, 24, 230, 82), b = put.fit('model-blown', 250, 8, 226, 108); return svg(480, 150, `${panel(0, 0, 236, 150)}${panel(244, 0, 236, 150)}${a.g}${b.g}${side(a, 'bag', 100, 18, '비닐봉지(근육)', 14.5)}${side(a, 'card', 74, 124, '종이 띠(뼈)', 14.5)}${side(b, 'joint', 396, 124, '누름 못(관절)', 14.5)}${label(118, 142, '공기를 넣기 전', { size: 14.5 })}${label(362, 142, '공기를 넣은 뒤', { size: 14.5 })}`); },
  armModelQ: () => two('model-flat', 'model-blown', '(가)', '(나)', { w: 300, h: 100 }),
  armBonesQ: () => svg(150, 194, put.fit('b-arm', 37, 2, 76, 188).g),
  // ── 소화
  digest: () => { const p = put.fit('digest', 38, 2, 132, 330); return svg(226, 338, `${p.g}${[['mouth', 166, 42, '입'], ['eso', 166, 106, '식도'], ['liver', 36, 190, '간'], ['stomach', 174, 190, '위'], ['gall', 36, 216, '쓸개'], ['panc', 174, 222, '이자'], ['large', 36, 254, '큰창자'], ['small', 174, 270, '작은창자'], ['anus', 166, 314, '항문']].map(([k, x, y, t]) => side(p, k, x, y, t)).join('')}`); },
  digestQ: () => { const p = put.fit('digest', 66, 2, 104, 262); return svg(236, 268, `${p.g}${tags(p, [['stomach', 202, 130, '㉠'], ['liver', 30, 136, '㉡'], ['large', 30, 190, '㉢'], ['small', 202, 200, '㉣']])}`); },
  helpers: () => { const p = put.fit('o-helpers', 34, 8, 152, 130); return svg(214, 146, `${p.g}${side(p, 'liver', 28, 24, '간')}${side(p, 'gall', 28, 108, '쓸개')}${side(p, 'panc', 188, 120, '이자')}`); },
  helpersQ: () => { const p = put.fit('o-helpers', 40, 6, 200, 160); return svg(300, 172, `${p.g}${side(p, 'liver', 30, 30, '간')}${side(p, 'panc', 262, 146, '이자')}`); },
  mouthS: () => svg(300, 92, put.fit('o-mouth', 90, 2, 120, 88).g),
  organs: () => row([['o-mouth', '입'], ['o-eso', '식도'], ['o-stomach', '위'], ['o-small', '작은창자'], ['o-large', '큰창자']], { h: 106 }),
  sumBone: () => pics(['skeleton', 'arm-straight', 'arm-bent']),
  sumDig: () => pics(['digest', 'o-stomach', 'o-helpers']),
  sumResp: () => pics(['resp', 'circ', 'o-heart']),
  sumEx: () => pics(['excrete', 'o-kidney', 'h-water']),
  // ── 호흡
  resp: () => { const p = put.fit('resp', 40, 2, 140, 232); return svg(214, 240, `${p.g}${[['nose', 176, 46, '코'], ['trachea', 176, 90, '기관'], ['bronchus', 38, 128, '기관지'], ['lungR', 38, 180, '폐'], ['lungL', 176, 164, '폐']].map(([k, x, y, t]) => side(p, k, x, y, t)).join('')}`); },
  respQ: () => { const p = put.fit('resp', 60, 2, 140, 232); return svg(264, 240, `${p.g}${tags(p, [['nose', 224, 44, '㉠'], ['trachea', 224, 92, '㉡'], ['bronchus', 36, 130, '㉢'], ['lungL', 228, 168, '㉣']])}`); },
  breath: () => { const a = put.fit('breath-in', 70, 4, 100, 190), b = put.fit('breath-out', 312, 4, 100, 190); return svg(480, 224, `${panel(0, 0, 234, 224)}${panel(246, 0, 234, 224)}${a.g}${b.g}${side(a, 'rib', 56, 60, '갈비뼈', 15)}${side(a, 'lung', 196, 78, '폐', 15)}${side(a, 'dia', 56, 168, '가로막', 15)}${side(b, 'dia', 424, 168, '가로막', 15)}${label(117, 216, '들이쉴 때', { size: 15 })}${label(363, 216, '내쉴 때', { size: 15 })}`); },
  breathQ: () => two('breath-in', 'breath-out', '(가)', '(나)', { w: 300, h: 150 }),
  // ── 순환
  circ: () => { const p = put.fit('circ', 36, 2, 110, 262); return svg(170, 268, `${p.g}${side(p, 'heart', 128, 92, '심장')}${side(p, 'vessel', 34, 70, '혈관')}`); },
  heartS: () => { const p = put.fit('o-heart', 52, 4, 82, 150); return svg(224, 158, `${p.g}${side(p, 'heart', 146, 108, '심장')}${side(p, 'red', 146, 26, '동맥(나가는 피)')}${side(p, 'blue', 46, 26, '정맥')}`); },
  pump: () => { const p = put.fit('pump', 8, 20, 344, 146); return svg(360, 176, `${p.g}${side(p, 'bulb', 232, 16, '펌프(심장)')}${side(p, 'tube', 296, 46, '관(혈관)')}${label(62, 172, '붉은 물(혈액)', { size: 11 })}`); },
  pumpQ: () => { const p = put.fit('pump', 8, 20, 344, 146); return svg(360, 172, `${p.g}${tags(p, [['tube', 306, 34, '㉠'], ['from', 22, 160, '㉡'], ['bulb', 218, 14, '㉢']])}`); },
  // ── 배설
  excrete: () => { const p = put.fit('excrete', 40, 2, 130, 200); return svg(208, 208, `${p.g}${side(p, 'kidney', 36, 74, '콩팥')}${side(p, 'ureter', 170, 130, '오줌관')}${side(p, 'bladder', 170, 168, '방광')}`); },
  excreteQ: () => { const p = put.fit('excrete', 76, 2, 128, 200); return svg(280, 208, `${p.g}${tags(p, [['ureter', 244, 124, '㉠'], ['kidney', 34, 66, '㉡'], ['bladder', 244, 170, '㉢']])}`); },
  kidney: () => { const p = put.fit('o-kidney', 44, 2, 132, 120); return svg(214, 128, `${p.g}${side(p, 'kidney', 38, 24, '콩팥')}${side(p, 'vessel', 180, 40, '혈관')}${side(p, 'ureter', 180, 104, '오줌관')}`); },
  // ── 운동과 건강
  exercise: () => row([['ex-rest', '① 운동 전'], ['ex-rope', '② 운동 직후'], ['pulse', '맥박 재기'], ['thermo', '체온 재기']], { h: 114, size: 14.5 }),
  habits: () => row([['h-wash', '손 씻기'], ['h-veg', '골고루 먹기'], ['h-water', '물 마시기'], ['ex-run', '꾸준히 운동']], { h: 110, size: 15 }),
  pathQ: () => svg(170, 234, put.fit('all', 15, 2, 140, 228).g),
  // ── 융합·만들기
  vesalius: () => svg(480, 310, put.fit('vesalius', 20, 4, 440, 302).g),
  harvey: () => { const p = put.fit('harvey', 4, 16, 472, 118); return svg(480, 156, `${p.g}${side(p, 'band', 90, 16, '묶은 끈')}${side(p, 'vein', 250, 16, '혈관(정맥)')}${side(p, 'valve', 368, 16, '볼록한 곳(판막)')}`); },
  make1: () => svg(150, 108, put.fit('make1', 4, 2, 142, 104).g), make2: () => svg(150, 108, put.fit('make2', 40, 2, 70, 104).g),
  make3: () => svg(150, 108, put.fit('make3', 36, 2, 78, 104).g), make4: () => svg(150, 108, put.fit('make4', 36, 2, 78, 104).g),
  // ── 개념 지도
  map: ({ blank = false, answer = false } = {}) => {
    const node = (x, y, w, t, { fill = '#e8efe6', color = GD, hide = false } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${blank && hide ? '#fff' : fill}" ${blank && hide ? `stroke="${C.ink}" stroke-width="1" stroke-dasharray="3 2.4"` : ''}/>${blank && hide && !answer ? '' : txt(x + w / 2, y + 17, t, { size: 11.5, w: 700, fill: blank && hide ? '#c8322b' : color })}`;
    const B = { fill: '#f7eed3', color: '#6b4a08' };
    const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="#c9bda5" stroke-width="1.4"/>`;
    return svg(480, 176, `${link(206, 96, 168, 40)}${link(206, 96, 168, 96)}${link(206, 96, 168, 152)}${link(274, 96, 306, 40)}${link(274, 96, 306, 96)}${link(274, 96, 306, 152)}
      <circle cx="240" cy="96" r="34" fill="${G}"/>${txt(240, 93, '우리', { size: 12, w: 700, fill: '#fff' })}${txt(240, 108, '몸', { size: 12, w: 700, fill: '#fff' })}
      ${label(84, 14, '01 움직이고 소화하기', { fill: C.soft, size: 11 })}${label(393, 14, '02 숨 쉬고 나르기', { fill: C.soft, size: 11 })}
      ${node(0, 27, 168, '뼈와 근육: 몸 움직이기', B)}${node(0, 83, 168, '소화 기관', { ...B, hide: true })}${node(0, 139, 168, '간·쓸개·이자: 소화 돕기', B)}
      ${node(306, 27, 174, '호흡 기관: 산소 받기')}${node(306, 83, 174, '순환 기관', { hide: true })}${node(306, 139, 174, '콩팥: 노폐물 거르기', { hide: true })}`);
  },
};
