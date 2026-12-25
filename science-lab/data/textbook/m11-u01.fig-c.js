// 개념 쪽 그림(l1…, l2…)과 개념 지도. 사물은 3D 그림 위에 이름표와 화살표를 얹고, 흐름과 관계는 SVG로 그린다.
import { C, svg, txt, arrow, shots } from '../../textbook/figures.js';
import { SHOTS } from './m11-u01.shots.js';

const put = shots('m11-u01', SHOTS);
export const fit = (name, x, y, w, h) => put.fit(name, x, y, w, h);
const GRN = '#1f7a52', RED = '#d23b31';
export const r1 = v => +v.toFixed(1);
// 글자(그림 위에서도 읽히게 흰 테두리)
export const T = (x, y, s, o = {}) => `<g style="paint-order:stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round">${txt(r1(x), r1(y), s, { size: 11.5, w: 700, ...o })}</g>`;
export const lead = (x1, y1, x2, y2) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${C.soft}" stroke-width=".9" fill="none"/><circle cx="${r1(x2)}" cy="${r1(y2)}" r="2" fill="${C.soft}"/>`;
export const box = (x, y, w, h, lines, { fill = '#fff', stroke = C.line, weight = 700, size = 11.5 } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`
  + lines.map((s, i) => txt(x + w / 2, y + h / 2 + 4 + (i - (lines.length - 1) / 2) * 14.5, s, { size, w: weight })).join('');
const to = (x1, y1, x2, y2, o = {}) => arrow(x1, y1, x2, y2, { color: C.soft, width: 1.6, ...o });

const l1Observe = () => {
  const a = fit('ice-two', 90, 2, 300, 114), p = a.at('a'), q = a.at('b');
  return svg(480, 120, a.g + T(p[0] - 66, 60, '(가) 빨리 녹음', { anchor: 'end' }) + T(q[0] + 66, 60, '(나) 천천히 녹음', { anchor: 'start' }));
};
const l1Flow = () => {
  const names = [['문제 인식'], ['가설 설정'], ['탐구 설계', '및 수행'], ['자료 해석'], ['결론 도출']];
  let g = names.map((n, i) => box(6 + i * 96, 12, 84, 42, n, { fill: C.tint }) + (i ? to(6 + i * 96 - 11, 33, 6 + i * 96 - 1, 33) : '')).join('');
  g += `<path d="M432 54V78H144V66" fill="none" stroke="${GRN}" stroke-width="1.6" stroke-dasharray="5 3"/>` + arrow(144, 68, 144, 57, { color: GRN, width: 1.6 })
    + txt(288, 95, '결론이 가설과 다르면 가설을 고쳐 다시 탐구한다', { size: 11.5, fill: GRN, w: 700 });
  return svg(480, 102, g);
};
const l1Sugar = () => {
  const a = fit('sugar', 90, 0, 300, 160), p = a.at('a'), q = a.at('b'), s = a.at('as');
  return svg(480, 178, a.g + T(p[0], 174, '찬물 20 ℃') + T(q[0], 174, '따뜻한 물 60 ℃') + lead(84, 132, s[0] - 12, s[1]) + T(80, 136, '각설탕 3개', { anchor: 'end' })
    + lead(394, 34, a.at('bt')[0] + 3, a.at('bt')[1] + 20) + T(398, 34, '온도계', { anchor: 'start' }));
};
const l1Sprout = () => {
  const a = fit('sprouts', 20, 0, 340, 126), p = a.at('a'), q = a.at('b'), b = a.at('box');
  return svg(480, 146, a.g + T(p[0], 141, '빛을 받게 둔 접시') + T(q[0] + 24, 141, '상자를 덮어 빛을 가릴 접시') + lead(372, b[1], b[0] + 26, b[1]) + T(376, b[1] + 4, '빛을 가리는 상자', { anchor: 'start' }));
};
const l1Solve = () => {
  const names = [['문제 발견', '도시락이 상함'], ['원인 생각', '따뜻하면 세균↑'], ['방안 세우기', '얼음 팩 넣기'], ['시험하기', '온도 재기'], ['고치기', '팩 위치 바꿈']];
  let g = names.map(([h, s], i) => `<rect x="${4 + i * 97}" y="6" width="84" height="50" rx="8" fill="${i % 2 ? '#fff' : C.tint}" stroke="${C.line}" stroke-width="1.2"/>`
    + txt(46 + i * 97, 27, h, { size: 12, w: 800, fill: GRN }) + txt(46 + i * 97, 45, s, { size: 11.5, w: 600 }) + (i ? to(4 + i * 97 - 12, 31, 4 + i * 97 - 1, 31) : '')).join('');
  g += `<path d="M434 56V72H240" fill="none" stroke="${C.soft}" stroke-width="1.4" stroke-dasharray="5 3"/>` + to(242, 72, 240, 59, { dash: '5 3' }) + txt(337, 87, '효과가 모자라면 다시', { size: 11.5, fill: C.soft });
  return svg(480, 92, g);
};
const l2History = () => {
  const items = [['press', '인쇄술'], ['loco', '증기 기관차'], ['scope', '현미경'], ['medicine', '항생제와 백신']];
  return svg(480, 158, items.map(([n, label], i) => fit(n, 2 + i * 119, 2, 118, 134).g + T(61 + i * 119, 153, label)).join(''));
};
const l2Tech = () => {
  const a = fit('self-car', 2, 34, 190, 90), b = fit('robot', 188, 18, 114, 110), c = fit('farm', 300, 22, 180, 108), l = a.at('lidar'), s = c.at('sensor');
  return svg(480, 148, a.g + b.g + c.g + lead(l[0] + 30, 18, l[0] + 4, l[1] + 2) + T(l[0] + 34, 20, '감지기', { anchor: 'start' })
    + lead(s[0] + 4, 18, s[0], s[1] - 2) + T(s[0] + 4, 14, '감지기')
    + T(96, 143, '자율 주행 자동차') + T(245, 143, '배달 로봇') + T(392, 143, '사물 인터넷 농장'));
};
const l2Three = () => {
  const O = (x, y, c) => `<circle cx="${x}" cy="${y}" r="62" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="1.6"/>`;
  return svg(480, 188, O(240, 66, '#2E9E6B') + O(201, 122, '#d99a2b') + O(279, 122, '#b4512e')
    + T(240, 34, '환경', { size: 13.5, w: 800 }) + T(174, 142, '경제', { size: 13.5, w: 800 }) + T(306, 142, '사회', { size: 13.5, w: 800 })
    + T(240, 104, '지속가능', { size: 11.5, w: 800 }) + T(240, 119, '발전', { size: 11.5, w: 800 })
    + lead(150, 32, 196, 52) + txt(144, 30, '자연과 자원 지키기', { size: 11.5, anchor: 'end' })
    + lead(122, 172, 166, 154) + txt(116, 178, '일자리와 살림', { size: 11.5, anchor: 'end' })
    + lead(358, 172, 314, 154) + txt(364, 178, '모두의 건강과 안전', { size: 11.5, anchor: 'start' }));
};
const l2Energy = () => {
  const a = fit('energy', 62, 0, 356, 198), w = a.at('wind'), s = a.at('sun');
  return svg(480, 202, a.g + lead(70, 34, w[0] - 6, w[1] + 4) + T(68, 30, '풍력 발전기', { anchor: 'end' }) + lead(410, 170, s[0] + 30, s[1] + 4) + T(414, 174, '태양 전지판', { anchor: 'start' }));
};
const map = ({ blank, answer } = {}) => {
  const slot = (x, y, w, mark, word) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="6" fill="#fff8e6" stroke="#b98b2e" stroke-width="1.3"/>`
    + txt(x + w / 2, y + 17.5, blank ? (answer ? word : mark) : word, { size: 12, w: 800, fill: blank && answer ? RED : C.ink });
  const green = { fill: '#eaf1ec', stroke: GRN, weight: 800, size: 12.5 };
  let g = box(4, 22, 82, 46, ['과학적', '탐구'], green) + box(4, 122, 82, 46, ['과학과', '미래'], green);
  g += to(87, 45, 97, 45) + box(99, 30, 74, 30, ['문제 인식']) + to(174, 45, 184, 45) + slot(186, 32, 72, '㉠', '가설') + to(259, 45, 269, 45)
    + box(271, 30, 90, 30, ['설계와 수행']) + to(362, 45, 372, 45) + box(374, 30, 102, 30, ['해석과 결론']);
  g += `<path d="M316 61V74" stroke="${C.soft}" stroke-width="1.1"/>` + slot(186, 76, 72, '㉡', '조작') + txt(262, 93, '변인만 바꾸고,', { size: 11.5, anchor: 'start' }) + txt(352, 93, '통제 변인은 같게', { size: 11.5, anchor: 'start' });
  g += to(87, 137, 97, 128) + box(99, 112, 96, 30, ['과학의 발전']) + to(196, 127, 208, 127) + box(210, 112, 118, 30, ['문명의 변화']) + to(329, 127, 341, 127) + box(343, 112, 133, 30, ['첨단 과학기술']);
  g += to(87, 153, 97, 164) + (blank ? slot(99, 154, 96, '㉢', '지속가능') + txt(200, 171, '발전', { size: 12, w: 800, anchor: 'start' }) : slot(99, 154, 130, '', '지속가능발전')) + to(232, 167, 246, 167)
    + box(248, 152, 104, 30, ['개인의 실천']) + box(360, 152, 116, 30, ['사회의 제도']);
  return svg(480, 186, g);
};

export const FIGC = { l1Observe, l1Flow, l1Sugar, l1Sprout, l1Solve, l2History, l2Tech, l2Three, l2Energy, map };
