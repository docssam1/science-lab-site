// 임시 그림: 만들 그림은 작업 기록의 figures.md에 적었다. 이름마다 실제로 만들 비율의 회색 상자를 돌려준다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [480, 190, 'l1Spread'],
  [480, 120, 'l1Data'],
  [480, 170, 'l2Wind l2Frame l2Force'],
  [480, 150, 'l2Wash l2Belt'],
  [300, 180, 'i1Work i2Poster'],
  [300, 190, 'i1Bars'],
  [300, 150, 't1Curve t2Egg'],
  [300, 150, 't2Wind'],
  [300, 170, 'qWindNS'],
  [300, 180, 'eWind'],
  [300, 160, 'qRoutes'],
  [300, 170, 'qCurves'],
  [300, 180, 'eForce'],
  [300, 180, 'qForce'],
  [300, 180, 'qShelter'],
  [300, 160, 'steamQuake'],
  [300, 330, 'xTown'],
  [300, 320, 'xDummy'],
  [300, 150, 'qScene qTank qHands qMat qJump qFlood qVolcano qStorm qGarage qBelt qBag'],
  [300, 90, 'qChain'],
  [300, 170, 'qRoom'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 13, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
