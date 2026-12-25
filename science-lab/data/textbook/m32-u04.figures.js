// 임시 그림: 만들 그림은 작업 기록의 figures.md에 적었다. 이름마다 실제로 만들 비율의 회색 상자를 돌려준다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [480, 160, 'l1Link'],
  [480, 120, 'l1Plan'],
  [300, 180, 'i1Chef i2Talk'],
  [300, 200, 't1Jobs'],
  [300, 210, 'qLight qScan eCoach eDrone'],
  [300, 160, 'steamStage'],
  [300, 230, 'qGrow eJobs'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 13, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
