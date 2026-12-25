// 임시 그림: 3D 사진이 나오기 전, 쪽 짜임을 보려고 이름마다 회색 상자를 돌려준다. 만들 그림은 작업 기록의 figures.md에 적었다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [480, 265, 'l4Systems'],
  [480, 212, 'l4Cell'],
  [480, 228, 'l3Exchange'],
  [480, 168, 'l1Route'],
  [360, 270, 'l2Heart'],
  [480, 198, 'l2Blood'],
  [480, 140, 'l1Food l1Bile'],
  [480, 120, 'l1Detect'],
  [300, 260, 'l1Digest'],
  [480, 180, 'l1Enzyme l1Villus l2Vessels l4Form'],
  [480, 150, 'l2Graph l3Motion l3Model'],
  [480, 270, 'l2Circ'],
  [300, 220, 'l3Resp'],
  [480, 170, 'l3Alveoli l4Waste'],
  [300, 200, 'l4Urinary t4Circ'],
  [480, 210, 'l4Nephron'],
  [220, 170, 'i1Detect i2Saliva i3Pulse i4Model i5Three'],
  [300, 120, 't1Tubes n1Tubes d1Surface n3Lime d3Btb'],
  [300, 160, 'd1Route n2Press n2Tube d2Area d2Arm n3Tissue'],
  [300, 224, 'd1Ph d3Vol'],
  [300, 248, 'd1Temp e7Alv n4Neph e10Neph'],
  [300, 310, 'n1Organs d1Duct e1Organs e2Amount e3Villus d3Exch d4Map'],
  [300, 250, 'n1Organs2 n1Villus'],
  [300, 240, 'n2Circ n2Lung'],
  [300, 372, 'd2Circ'],
  [300, 336, 'e6Circ'],
  [300, 130, 't2Where t3Speed t5Press t6Gas n2Cells e4Cell n2Rbc steamBottle'],
  [300, 202, 'd2Tie n4Waste n4Cell'],
  [280, 220, 'n2Heart'],
  [280, 308, 'd2Valve e5Heart'],
  [300, 196, 'e8Model d3Model'],
  [300, 140, 'n3Model'],
  [300, 245, 'x1Clamp'],
  [260, 308, 'n3Resp'],
  [260, 246, 'n3Chest'],
  [300, 280, 'n4Sys'],
  [300, 180, 'n4Urinary'],
  [300, 225, 'n4Graph'],
  [300, 279, 'd4Waste e9Waste'],
  [300, 182, 'd4Flow d4Beans'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 12, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
// 개념 지도: blank면 빈칸 ㉠~㉢, answer면 빨간 답
FIG.map = (o = {}) => box(480, 150, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
