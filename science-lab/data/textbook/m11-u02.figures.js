// 임시 그림: 3D 사진과 SVG 그림이 나오기 전, 쪽 짜임을 보려고 이름마다 회색 상자를 돌려준다. 만들 그림은 작업 기록의 figures.md에 적었다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [480, 130, 'l1Unit l3Two l3Fox l4Use'],
  [480, 190, 'l1Cells l1Shapes'],
  [300, 200, 'l1Scope'],
  [480, 120, 'l2Animal l3Three l3Variation l4Web'],
  [300, 180, 'l2Stomach l2Leaf'],
  [200, 140, 'l3Mule'],
  [480, 160, 'l3Five l4Threat'],
  [300, 150, 'l4Corridor'],
  [220, 170, 'i1View i3Key i4Web'],
  [220, 120, 'i1Slide'],
  [300, 120, 'i2Cards i3Cards'],
  [300, 190, 't1Cell'],
  [180, 180, 't2View'],
  [300, 130, 't3Animal t4Finch t5Four t6Road'],
  [260, 190, 'n1Plant'],
  [300, 120, 'n1Shapes n1Letter n3Finch'],
  [300, 160, 'n1Scope n1Two n2Leaf n2Steps n3Key n3Photos'],
  [220, 160, 'n2Heart'],
  [260, 200, 'n3Ladder'],
  [300, 180, 'n4Web n4Graph'],
  [300, 140, 'n4Corridor'],
  [300, 130, 'd1Three d1Villi'],
  [260, 180, 'd1Graph d3Graph d4Graph'],
  [300, 180, 'd2Wall d2Systems d2Plant'],
  [220, 190, 'd2Dye'],
  [300, 210, 'd3Kingdom'],
  [300, 170, 'd4Frag'],
  [300, 170, 'steamPotato'],
  [260, 190, 'exCell'],
  [300, 160, 'exLevels exKey exTwo'],
  [300, 130, 'exFox'],
  [260, 180, 'exGraph'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 12, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
// 개념 지도: blank면 빈칸 ㉠~㉢, answer면 빨간 답
FIG.map = (o = {}) => box(480, 190, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
