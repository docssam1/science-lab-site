// 임시 그림: 3D 사진과 SVG가 나오기 전, 쪽 짜임을 보려고 이름마다 회색 상자를 돌려준다. 만들 그림은 작업 기록의 figures.md에 적었다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [480, 140, 'l1Cell l1Oxygen l1Factor l2Resp l2Path'],
  [480, 190, 'l1Leaf'],
  [480, 100, 'l1Equation'],
  [480, 130, 'l1Starch'],
  [480, 110, 'l1Stoma'],
  [480, 170, 'l1Transp'],
  [220, 190, 'i1Btb i2Lamp i3Lime'],
  [260, 180, 't1Light t2Girdle'],
  [300, 170, 't1Transp'],
  [300, 255, 'n1Leaf d1LeafFlow d2Jars d2Arrow d2Starch exCO2x n1Cell n2Cell n2Bottles'],
  [300, 175, 'n1Eq exLime exPath'],
  [260, 210, 'n1Foil'],
  [260, 160, 'n1Light'],
  [260, 165, 'n1Temp'],
  [300, 240, 'n1Stoma n2Cycle n2O2'],
  [260, 221, 'd1Funnel d1Cell'],
  [300, 150, 'd1Tubes t2Cycle exLeaf exPlantIn'],
  [300, 280, 'd1Co2'],
  [300, 315, 'd1Branch'],
  [300, 330, 'd1TempLight'],
  [480, 150, 'l2Cycle l2DayNight l2Store'],
  [260, 170, 't2Thermos'],
  [260, 190, 't2CO2'],
  [260, 247, 'n2Parts'],
  [300, 285, 'n2Lime d2Day'],
  [300, 200, 'n2Gas exStoma'],
  [300, 165, 'n2Day n2Store x1CO2 d1Blue x4Vaseline'],
  [300, 120, 'n2Energy n2Path'],
  [300, 340, 'd2Girdle'],
  [480, 270, 'steamJar'],
  [300, 140, 'steamJarQ'],
  [220, 125, 'exIodine'],
  [300, 195, 'exCo2 exEnergy'],
  [300, 225, 'exCycle n1Breath'],
  [220, 100, 'exPlantPath'],
  [300, 180, 'exTemp n1Steps exLamp'],
  [300, 245, 'exBoxes'],
  [300, 215, 'exDay'],
  [300, 135, 'exBtb'],
  [300, 155, 'exFoilKit'],
  [300, 375, 'd2Potato'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 12, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
// 개념 지도: blank면 빈칸 ㉠~㉢, answer면 빨간 답
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
