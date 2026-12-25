// 임시 그림: 3D 사진·SVG가 나오기 전, 쪽 짜임을 보려고 이름마다 회색 상자를 돌려준다. 만들 그림은 작업 기록의 figures.md에 적었다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [220, 200, 'n4Ball exStone'],
  [300, 190, 'n1Scenes n3Work d3Road d4Hills n1Strobe n1Up x4Slope n4Throw'],
  [300, 240, 'x0Bus'],
  [300, 260, 'exFall x1Chase'],
  [300, 290, 'x6Road'],
  [300, 280, 'd2Moon exRun'],
  [300, 380, 'x5Two'],
  [300, 230, 'exSlide exPend exCoaster n2Strobe d1Grid d2Grid n2Graphs'],
  [300, 200, 'd3Stake l2Tube n3Shelf d3House d4Coaster steamMoon l3Pile i3Pile i4Tube i2Balls n4EG'],
  [300, 150, 'n4Bowl t3Carry t4Small t1One t1Two t1Speed t1Brake t4Drop t4Coaster'],
  [300, 170, 'n4Nail n1Line n3Sled n3Speed n3Car d4Damp d1Strobe d4AB n4Coaster'],
  [300, 256, 'n4Pend'],
  [300, 253, 'exVT exRide exDT exMeet'],
  [300, 278, 'exShelf'],
  [300, 220, 'd4Pend d2Tubes d1Meet d1TwoV'],
  [300, 242, 'd2Two'],
  [300, 254, 'exCart'],
  [300, 210, 'd4KEh d1Stop d1Walk'],
  [220, 220, 'n2Throw n3Crane d3Lift d3Nail d4Throw'],
  [220, 266, 'exLift'],
  [220, 264, 'd2Drop'],
  [220, 280, 'exTwo x2Drop'],
  [220, 250, 'exDrop'],
  [480, 110, 'l1Strobe l2Strobe'],
  [300, 130, 'i1Track n3Block n2Paper'],
  [480, 150, 'l1Graph l1Change l3Work l3Cart l4Fall l4Pend l4Coaster'],
  [300, 250, 'n2Tube'],
  [300, 180, 'n1DT n1Robot n1Lift l2Graph n2Area d3Force d3KE l4Graph stepArea stepV'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 13, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
// 개념 지도: blank면 빈칸 ㉠~㉢, answer면 빨간 답
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
