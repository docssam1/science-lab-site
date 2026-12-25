// 임시 그림: 그림이 나오기 전, 쪽 짜임을 보려고 이름마다 회색 상자를 돌려준다. 만들 그림은 작업 기록의 figures.md에 적었다.
import { svg, txt } from '../../textbook/figures.js';

const SIZES = [
  [300, 80, 't4Compass'],
  [480, 190, 'steamRot'],
  [300, 100, 't1Balloon'],
  [300, 150, 'x8Speaker n1AB n1Turn n1Rod n1Spheres n3Bright t2Line t2Two t2Swap n3Points n3Volts n3Appl n3Home n4Bar n4Coil n4Clips n4Force1 n4Swing n4Fan n4Motor'],
  [300, 82, 't4Under t4Vert t4Coil t4Force t4Rev t3Kettle'],
  [300, 140, 'd2Tester d3Deco'],
  [300, 172, 'd1RodPlus d1ScopeNeg d2TwoBulbs d2Long d2Meters'],
  [300, 205, 'n2Circuits'],
  [300, 186, 'n3Circuits'],
  [300, 126, 'n4Angles'],
  [260, 190, 'i2Circuit'],
  [240, 175, 'i2Graph'],
  [480, 130, 'l1Atom l1Rub l1Force'],
  [480, 150, 'l1Induce l1Scope l1ScopeSign l2Electrons l2Direction l3Series l3Parallel l4Wire l4Coil l4Motor'],
  [480, 160, 'l2Water l2Connect l4Swing l4Magnet'],
  [480, 140, 'l2Scale l2Ohm l3Energy l4Hand l4Uses stepRes'],
  [220, 200, 'i1Scope i3Boards i4Coil'],
  [300, 115, 't2Glass t2Plus t3Series t3Para t3Amps'],
  [240, 120, 'n1Balloons n1Can n1ScopeSimple n1ScopeMore n1Ball n3Switch n3Tap'],
  [240, 138, 'd1Repel d1Foil d1Water d1Straw d2Phone'],
  [300, 190, 'd1Touch'],
  [300, 165, 'n2Wire n2Pipe n2Things n2Fold d4Swing d4Coils d4Comm d4Setup d4MotorV d4Rot d4Crane'],
  [300, 222, 'd3Para d3Unknown'],
  [240, 132, 'n2Amp n2Volt n2Cable'],
  [240, 178, 'd3Lamps'],
  [300, 218, 'n2Graph'],
  [300, 228, 'd2Graph'],
  [240, 168, 'n4Round n4Field'],
  [300, 130, 'stepSeries'],
  [240, 164, 'e2Balls e3Rod e4Scope e5Circuit e6Volt e20Setup'],
  [240, 146, 'e9Tools e10Series e11Para e13Plug e14Coil e19Comb'],
  [260, 210, 'e8Graph'],
  [300, 160, 'x1Steps x6Oersted x2Graph x3Switch x4Motor x5Pingpong'],
  [220, 134, 'e15Wire e16Force'],
];
const box = (w, h, name) => svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="#e4e1da" stroke="#aaa59a"/>` + txt(w / 2, h / 2 + 4, name, { size: 12, fill: '#6b6150' }));

export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
FIG.map = (o = {}) => box(480, 170, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
