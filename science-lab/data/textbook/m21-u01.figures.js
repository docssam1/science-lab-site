// 임시 그림(회색 상자). 실제 비율은 그림 목록(figures.md)을 따른다.
const box = (w, h, n) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="#ddd9d0" stroke="#999"/><text x="${w / 2}" y="${h / 2}" font-size="12" text-anchor="middle" fill="#666">${n}</text></svg>`;
const SIZES = [
  [480, 190, 'p1Kinds'], [300, 170, 'p2Amount p3Melt p4Boil p4Cool'], [300, 180, 'i1Set i1Graph l1Cylinder l2Graph l2Layer l3Curve l4Gas'],
  [300, 150, 's1Curve s1Tower s2Funnel s2Seeds s3Filter s4Chrom s4Plan s1Dist'],
  [300, 180, 'i2Set i3Set t2Curve t2Melt t2Cool t3Line t3Three t3Curve t5Funnel steamSojutgori'],
  [300, 150, 'q1Models q1Heat q1Melt d1Boil d1Cool q2Cylinder q2Graph q2Lines q2Curves q2Curves2 q2Tubes d2Layer d2Curve'],
  [300, 160, 'q3Dist q3Curve q3Funnel q3Filter q3Sol q3Chrom q3Match d3Curve d3Sol d3Chrom'],
  [300, 150, 'exKinds exCool exHeat exCylinder exPoints exCurve exTower exChrom x3Flow'],
];
export const FIG = Object.fromEntries(SIZES.flatMap(([w, h, names]) => names.split(' ').map(n => [n, () => box(w, h, n)])));
FIG.map = (o = {}) => box(480, 185, o.blank ? (o.answer ? '개념 지도(빈칸+답)' : '개념 지도(빈칸)') : '개념 지도');
