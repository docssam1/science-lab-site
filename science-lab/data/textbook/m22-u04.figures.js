// 임시 그림: 3D 사진과 SVG가 나오기 전, 쪽 짜임을 보려고 이름마다 회색 상자를 돌려준다. 만들 그림은 작업 기록의 figures.md에 적었다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [480, 170, 'l1Finger l1Screen l3Probe'],
  [300, 210, 'l1Parallax'],
  [300, 190, 'l1Graph'],
  [480, 130, 'l1Scale l1Stars'],
  [220, 190, 'i1Light i3Balloon'],
  [300, 195, 't1Sky n1Shift'],
  [300, 230, 'n1Screen n1Lamps'],
  [300, 175, 'n1Stars'],
  [300, 260, 'd1Chart'],
  [480, 160, 'l2MilkyWay'],
  [300, 260, 'l2Top'],
  [220, 120, 'l2Side'],
  [480, 245, 'l2Clusters'],
  [480, 235, 'l2Nebulae'],
  [300, 210, 'exShift'],
  [260, 140, 'n2Dark'],
  [320, 330, 'd2Sky'],
  [260, 135, 'n3Moon'],
  [400, 170, 'l3Galaxies'],
  [300, 130, 'n2Side'],
  [220, 210, 'n2Top'],
  [300, 170, 'n2Neb'],
  [300, 155, 'n2Season'],
  [300, 240, 'd2Bars'],
  [300, 140, 'exClusters'],
  [480, 190, 'l3Balloon'],
  [300, 145, 'n3Raisin n3Balloon'],
  [300, 178, 'n3Probes'],
  [480, 190, 'l3Life'],
  [220, 220, 'xGrid'],
  [300, 125, 'exBalloon'],
  [300, 130, 'exDist'],
  [300, 200, 'exNeb'],
  [300, 232, 'd2Map'],
  [300, 290, 'd3Band'],
  [300, 272, 'd1Triangle'],
  [300, 230, 'd1Bars'],
  [300, 230, 'd3Balloon'],
  [480, 240, 'steamVoyager'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 12, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
// 개념 지도: blank면 빈칸 ㉠~㉢, answer면 빨간 답
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
