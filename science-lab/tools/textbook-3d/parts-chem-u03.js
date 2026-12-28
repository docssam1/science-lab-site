// 고등 화학 3단원 「화학 평형」 부품: 밀봉한 NO₂ 유리관, 색이 다른 시험관과 나무 걸이, 탄산수·기체가 든 주사기.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, matte, paint } from './parts.js';
import { seed, ball, beaker, pool, ice, steam } from './parts-water.js';
import { od, tr, vessel, syringe } from './parts-gas.js';
const PI = Math.PI, { sin, cos } = Math;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export const NO2 = 0xb04a08;
// 양쪽을 녹여 막은 유리관. a: 갈색 기체의 진하기(0이면 무색)
export function sealedTube(p, x, y, z, { a = 0.55, h = 2.9, r = 0.34, rot = [0, 0, 0] } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot);
  if (a) od(lathe(g, [[0, 0.1], [r * 0.6, 0.14], [r - 0.05, 0.34], [r - 0.05, h - 0.34], [r * 0.6, h - 0.14], [0, h - 0.1]], tr(NO2, a)), 2);
  vessel(g, [[0, 0.02], [r * 0.62, 0.07], [r, 0.3], [r, h - 0.3], [r * 0.62, h - 0.07], [0.08, h], [0.05, h + 0.16], [0.001, h + 0.2]], { o: 0.2, lip: 0.02, rim: false, n: 6 });
  return g;
}
// 비커에 담근 NO₂ 관. kind: ice | room | hot
export function bath(p, x, { kind = 'room', a = 0.5 } = {}) {
  const g = grp(p, x, 0, 0), R = 1.05, lv = 1.9;
  beaker(g, 0, 0, 0, { r: R, h: 2.35, marks: false });
  pool(g, R - 0.07, 0.06, lv, { opacity: 0.34, color: kind === 'ice' ? 0x9fd8f0 : kind === 'hot' ? 0x9fc9e4 : 0x8fd0ee });
  sealedTube(g, 0, 0.2, 0, { a, h: 3.0 });
  if (kind === 'ice') N(5, i => { const q = i * 2.4 + 0.5; ice(g, 0.62 * cos(q), lv - 0.14 + 0.16 * seed(i), 0.6 * sin(q), 0.36, { rot: [seed(i) * 2, seed(i + 1) * 2, 0] }); });
  if (kind === 'hot') { N(14, i => { const q = i * 2.4, k = 0.55 + 0.35 * seed(i), s = 0.04 + 0.04 * seed(i + 5); od(ball(g, k * cos(q), 0.25 + 1.5 * seed(i + 9), k * sin(q), s, s, s, tr(0xffffff, 0.8)), 4); }); }
  return g;
}
// 시험관 하나(액체 색·진하기)
export function testTube(p, x, y, z, { color = 0xd9482f, o = 0.8, level = 1.75, h = 3.0, r = 0.36 } = {}) {
  const g = grp(p, x, y, z);
  od(lathe(g, [[0, 0.07], [r * 0.62, 0.12], [r - 0.05, 0.32], [r - 0.05, level], [0, level]], tr(color, o)), 2);
  od(cyl(g, r - 0.05, r - 0.05, 0.015, tr(0xffffff, 0.55), 0, level, 0), 3);
  vessel(g, [[0, 0.02], [r * 0.62, 0.07], [r, 0.32], [r, h]], { o: 0.18, lip: 0.04, n: 6 });
  return g;
}
// 시험관 걸이. tubes: [{color, o, level}]. 각 시험관 가운데 자리를 돌려준다.
export function rack(p, tubes, { gap = 1.3, x = 0, z = 0 } = {}) {
  const g = grp(p, x, 0, z), n = tubes.length, w = gap * n + 0.3, wood = matte(0xc9975a);
  box(g, w, 0.2, 1.3, wood, 0, 0.1, 0, 0.05);
  for (const k of [-1, 1]) box(g, 0.14, 1.9, 0.5, wood, k * (w / 2 - 0.12), 1.15, -0.35, 0.03);
  box(g, w, 0.14, 0.22, wood, 0, 2.05, -0.55, 0.04);
  return tubes.map((t, i) => { const px = (i - (n - 1) / 2) * gap; testTube(g, px, 0.2, 0.05, t); return [x + px, 1.0, z + 0.45]; });
}
// 색이 든 기체 또는 액체를 넣은 주사기 두 개 이상. list: [{v, fill, bubbles}]
export function syringes(p, list, { gap = 2.6 } = {}) {
  const n = list.length;
  return list.map((q, i) => {
    const x = (i - (n - 1) / 2) * gap, r = syringe(p, x, 0, 0, { v: q.v, fill: q.fill, marks: true, r: 0.66, L: 3.4 });
    if (q.bubbles) N(q.bubbles, k => { const a = k * 2.4, d = 0.5 * Math.sqrt(seed(k + 1)), s = 0.05 + 0.06 * seed(k + 9); od(ball(r.g, d * cos(a), 0.75 + (q.v * 3.4 - 0.25) * seed(k + 4), d * sin(a) + 0.08, s, s, s, tr(0xffffff, 0.85)), 6); });
    return { x, top: r.top, mid: [x, 0.62 + q.v * 3.4 * 0.45, 0.66] };
  });
}
// 첫 장 그림: 가운데 NO₂가 든 주사기, 양옆 앞에 얼음물·뜨거운 물에 담근 NO₂ 관
export function opener(p) {
  const mid = grp(p, 0, 0, -0.9); mid.scale.setScalar(0.86);
  syringe(mid, 0, 0, 0, { v: 0.62, fill: 0xc85a10, marks: true, r: 0.66, L: 3.4 });
  const cold = grp(p, -2.85, 0, 0.7), hot = grp(p, 2.85, 0, 0.7);
  bath(cold, 0, { kind: 'ice', a: 0.1 }); bath(hot, 0, { kind: 'hot', a: 0.8 });
  const air = grp(p); steam(air, 2.85, 3.3, 0.6, 7, 0.55, 0xd8e4ea); air.traverse(o => { o.userData.noShadow = true; });
  return { cold: [-2.85, 2.6, 1.3], hot: [2.85, 2.6, 1.3], syringe: [0, 1.8, 0] };
}
