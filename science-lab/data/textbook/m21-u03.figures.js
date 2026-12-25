// 임시 그림: 3D 사진이 나오기 전, 쪽 짜임을 보려고 이름마다 회색 상자를 돌려준다. 만들 그림은 작업 기록의 figures.md에 적었다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [480, 130, 'l1See l2Curved l2Uses l2Glasses'],
  [480, 150, 'l1Angle l1Rough l1Refract l2Plane l4Leaf l4Spring stepSum'],
  [480, 120, 'l2Lens l3Apple l3Pixel'],
  [480, 170, 'l3Mix l4Dist l4Time l4Sound steamDots'],
  [220, 200, 'i1Disc i3Lamp i2Stand i4Tab'],
  [300, 160, 't1Mirror t1Ray38 t1Water t1Glass t4Time t4Dist t4Two t4Low n3Pix exMirror exSee'],
  [220, 190, 't2Clock'],
  [300, 130, 't2Two t3Mix t3Mix2 n3Two n3Toys d3Spot d3Rose x2Cloth exMix exLensView'],
  [300, 170, 'n1Flower n1Points n1Five n1Fish n2Grid n2Road n2Lens n4Water n4Dist n4Time n4Ruler n4Jar exWave exTime exSound x1Mirrors x4Tank'],
  [320, 200, 'n1Board d1Lamp d1Two d1Turn d1Slab d2Body d2Ray d2Peri d3Word d3Pix n4Wave d4Pair d4Sound'],
  [300, 150, 'd2Three d2Mirror d2Text d4Cup d4Bottle d4Wave stepTwo x3Pair'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 12, fill: '#6b6150' }));
export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
