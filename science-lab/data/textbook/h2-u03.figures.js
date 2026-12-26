// 임시 그림: 실제로 그릴 비율의 회색 상자. 그림 내용은 units/h2-u03/figures.md 주문서를 따른다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [480, 165, 'l1Germs l1Test'], [480, 160, 'l1Trace'], [440, 140, 'i1Dna'], [360, 150, 't1Kit'], [360, 165, 't2Spread'],
  [420, 120, 'qGerms'], [420, 100, 'qPcr'], [360, 180, 'qCurve3'], [380, 190, 'qViral'], [380, 180, 'qWaste'],
  [480, 130, 'l2Flow'], [480, 140, 'l2Bias'], [480, 140, 'l2Farm'], [360, 170, 'i3Robot'], [420, 100, 'qFlow'],
  [380, 180, 'qCorr'], [340, 180, 'qRobot'], [420, 120, 'qFarm'], [340, 160, 'qSample'],
  [480, 150, 'l3Arg'], [480, 120, 'l3Ethics'], [440, 140, 'i4Car'], [320, 170, 'qPoll'],
  [380, 180, 'eViral eSpread'], [360, 220, 'eMap'], [340, 160, 'eSample'], [420, 190, 'eHome'], [380, 180, 'eCity'],
  [400, 200, 'stMemory'], [440, 280, 'steamMap'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 13, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
