// 임시 그림: 3D 사진이 나오기 전, 쪽 짜임을 보려고 이름마다 회색 상자를 돌려준다. 만들 그림은 작업 기록의 figures.md에 적었다.
import { svg, txt } from '../../textbook/figures.js';
import { FIGQ } from './m12-u01.fig-q.js';
import { FIGC } from './m12-u01.fig-c.js';

const SIZES = [
  [300, 130, 'd1Cart d1Ring n3Blocks n3Boat'],
  [300, 170, 'd2Pulls d3Floors t1Grid n4Strobe'],
  [220, 220, 'd4Two'],
  [480, 120, 'l1Effect l1Contact l3Dir l3Pull l3Exp l3Use l4Zero l4Speed'],
  [480, 140, 'l1Arrow l4Three l4Design'],
  [480, 110, 'l1Scale l1Same l1Oppo l2Fall stepSeesaw'],
  [480, 100, 'l1Balance l1NotBalance'],
  [220, 190, 'i1Card i3Water'],
  [300, 190, 'n2Scale n2Spring d2Press'],
  [300, 110, 't1Cart n1Push n1Three n1Tug'],
  [300, 200, 'n1Scenes n1Grid d1Students d4Throw d4Coaster'],
  [300, 180, 'n1Cards d1Pulley d2Moon d2Kitchen d3Balls d4Desk d4Scale d4Park x1Beaker'],
  [300, 140, 'n1Point'],
  [300, 220, 'd1Vectors n2Graph d3Graph'],
  [300, 210, 'd1Graph'],
  [300, 240, 'l2Globe'],
  [480, 130, 'l2Balance l2Moon l2Spring'],
  [230, 180, 'l2Graph'],
  [220, 200, 'i2Spring i4Toys'],
  [260, 180, 't2Graph'],
  [260, 270, 'n2Globe'],
  [300, 230, 'd2Graph'],
  [480, 150, 'l3Buoy l3Float l3Ship l4Circle l4Throw'],
  [260, 170, 't3Stone exBow'],
  [300, 100, 'n3Slide n3Still'],
  [300, 160, 'n3Slope n3Depth n3Three d3Ice d3Foil exEggs'],
  [240, 180, 't4Bag n4Pendulum'],
  [300, 120, 'n4Three n4Cart'],
  [200, 180, 'n4Lamp'],
  [260, 140, 'n4Books'],
  [220, 230, 'n4Balloon'],
  [300, 85, 'stepBar'],
  [480, 210, 'steamMark'],
  [300, 150, 'exArrows exMoon exStone'],
  [300, 90, 'exRing exStill'],
  [260, 190, 'exGraph'],
  [220, 210, 'exHang'],
  [200, 260, 'x2Series'],
  [260, 200, 'x4Balloon'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 12, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
// 개념 지도: blank면 빈칸 ㉠~㉢, answer면 빨간 답
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
// 덮어쓰는 차례: 회색 상자 → 문항·탐구·유형 그림(FIGQ) → 개념 그림(FIGC)
Object.assign(FIG, FIGQ, FIGC);
