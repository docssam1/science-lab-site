// 임시 그림: 만들 그림은 작업 기록의 figures.md에 적었다. 이름마다 실제로 만들 비율의 회색 상자를 돌려준다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [480, 165, 'l1Ladder'],
  [480, 150, 'l1Gps l2Read'],
  [480, 185, 'l3Signal'],
  [480, 100, 'l2Tools'],
  [480, 140, 'l3Phone'],
  [300, 170, 'i1Cards i2Walk'],
  [300, 240, 'qBuoy qForecast eSonar eRecord qSatellite xTimes eNerve eTyphoon qRuler eSignal qHeart qPhone'],
  [300, 120, 't1Laser t1Sonar qParallax'],
  [300, 210, 'qLaser qFlow'],
  [300, 180, 'i3Temp'],
  [150, 200, 't2Cyl eCyl'],
  [300, 241, 'qLadder qSonar qParallax2 qMicro'],
  [300, 253, 'xGps qSample qQuake xQuake'],
  [300, 230, 'qCyl qSignal qGuess qBeaker qWalk'],
  [300, 150, 'qTwoRulers'],
  [480, 190, 'steamMeter'],
  [480, 120, 'stepClock'],
  [300, 161, 'qSun qFaucet qStation'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 13, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
