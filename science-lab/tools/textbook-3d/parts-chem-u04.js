// 고등 화학 4단원 「역동적인 화학 반응」 부품: 뷰렛과 스탠드, 부피 플라스크, 피펫과 필러, 삼각 플라스크, 씻기병, pH 미터, 지시약 시험관.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal } from './parts.js';
import { ball, beaker, pool } from './parts-water.js';
import { od, hush, tr, hoop, vessel, G } from './parts-gas.js';
import { erlen, flR } from './parts-m31-u01.js';
import { funnel } from './parts-gas.js';
import * as T22 from './parts-m22-u02.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export { erlen, beaker, pool };

export const PINK = 0xf06aa8, PALE = 0xf7b6d2, BLUE = 0x3f93e0, CLEAR = 0xd7eef7;
const dark = () => paint(0x3f4a45, { roughness: 0.4 });

// 뷰렛: 아래 끝이 (x, yTip, z). len은 눈금관 길이, level은 액체가 찬 비율(0~1).
export function burette(p, x, yTip, z, { len = 4.4, r = 0.2, level = 0.85, color = 0xcde9f6, o = 0.55 } = {}) {
  const g = grp(p, x, yTip, z), y0 = 0.95, y1 = y0 + len;
  // 끝 관
  od(lathe(g, [[0.028, 0], [0.05, 0.05], [0.07, 0.45], [0.075, 0.6]], tr(G.glass, 0.45, { side: THREE.DoubleSide })), 7);
  od(cyl(g, 0.035, 0.022, 0.55, tr(color, 0.8), 0, 0.3, 0, 16), 3);
  // 꼭지
  const k = cyl(g, 0.14, 0.14, 0.42, matte(0xf1efe8), 0, 0.74, 0, 32); k.rotation.x = H;
  box(g, 0.62, 0.13, 0.11, paint(0x2f6b9a), 0, 0.74, 0.27, 0.05);
  // 눈금관
  od(lathe(g, [[0.075, 0.9], [r, 1.12], [r, y1]], tr(G.glass, 0.2, { side: THREE.DoubleSide })), 6);
  for (const s of [-1, 1]) od(line(g, [s * r, 1.12, 0], [s * r, y1, 0], tr(G.rim, 0.85), 0.018), 7);
  od(hoop(g, 0, y1, 0, r + 0.01, 0.03, tr(G.rim, 0.95)), 8);
  const top = y0 + 0.3 + (len - 0.3) * level;
  od(cyl(g, r - 0.03, r - 0.03, top - 1.1, tr(color, o), 0, (top + 1.1) / 2, 0, 40), 3);
  od(cyl(g, r - 0.03, r - 0.03, 0.014, tr(0xffffff, 0.9), 0, top, 0, 40), 4);
  const n = Math.round((len - 0.5) / 0.14);
  N(n, i => { const yy = y1 - 0.2 - i * 0.14, w = i % 5 ? 0.5 : 0.95; od(hush(tube(g, N(8, j => { const u = -w / 2 + w * j / 7; return [sin(u) * (r + 0.008), yy, cos(u) * (r + 0.008)]; }), i % 5 ? 0.007 : 0.011, matte(0x22333f))), 9); });
  od(tube(g, [[-r * 0.55, 1.3, r * 0.84], [-r * 0.55, y1 - 0.15, r * 0.84]], 0.018, tr(0xffffff, 0.7)), 10);
  return { tip: [x, yTip, z], cock: [x + 0.3, yTip + 0.74, z + 0.3], mid: [x + r, yTip + y0 + len * 0.55, z], top: [x, yTip + y1, z], level: [x + r, yTip + top, z] };
}
// 뷰렛 스탠드: 받침 + 봉 + 집게. 뷰렛 위치 (x, z), 집게 높이 list
export function bstand(p, x, z, { h = 7, clamps = [4.6, 6.2], back = 1.25 } = {}) {
  const g = grp(p, x, 0, z), m = metal(0x9aa5af);
  box(g, 2.6, 0.22, 2.4, dark(), 0, 0.11, -back + 0.45, 0.07);
  cyl(g, 0.085, 0.085, h, m, 0, h / 2 + 0.2, -back);
  ball(g, 0, h + 0.22, -back, 0.1, 0.1, 0.1, m);
  for (const y of clamps) {
    box(g, 0.36, 0.34, 0.36, dark(), 0, y, -back, 0.06);
    line(g, [0, y, -back + 0.1], [0, y, -0.26], m, 0.055);
    hoop(g, 0, y, 0, 0.27, 0.055, dark());
    for (const s of [-1, 1]) box(g, 0.1, 0.22, 0.24, matte(0xc7a06a), s * 0.25, y, 0.02, 0.04);
  }
  g.traverse(o => { if (o.isMesh && o.position.y > 1) o.userData.noShadow = true; }); // 높은 곳의 집게 그림자는 뒤쪽에 고리 모양으로 떨어져 지저분하다
  g.traverse(o => { if (o.isMesh && o.geometry.type === 'TorusGeometry') o.userData.noShadow = true; });
}
// 흰 타일(색 변화를 보기 위한 바닥)
export const tile = (p, x, z, w = 2.9, d = 2.9) => box(p, w, 0.12, d, paint(0xfbfaf6, { roughness: 0.3 }), x, 0.06, z, 0.04);
// 삼각 플라스크 + 안의 액체. color가 null이면 무색
export function flaskA(p, x, y, z, { color = null, level = 1.0, s = 1, o } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  erlen(g, 0, 0, 0, { level, color: color ?? CLEAR, o: o ?? (color === null ? 0.42 : 0.66), marks: true });
  return g;
}
// 부피 플라스크: 배가 둥글고 바닥이 평평하며 긴 목에 눈금선 하나.
const VF = [[0.001, 0.02], [0.62, 0.02], [0.82, 0.08], [1.02, 0.36], [1.1, 0.72], [1.02, 1.12], [0.78, 1.45], [0.45, 1.68], [0.27, 1.85], [0.23, 2.05], [0.23, 3.55], [0.27, 3.62]];
const vfR = y => { for (let i = 1; i < VF.length; i++) { const [r0, a] = VF[i - 1], [r1, b] = VF[i]; if (y <= b) return b === a ? r1 : r0 + (r1 - r0) * (y - a) / (b - a); } return 0.23; };
export const MARK = 2.9;
export function volFlask(p, x, y, z, { level = MARK, color = null, o, s = 1, stop = true, mark = MARK } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  if (level > 0) {
    const ys = [0.06, 0.1, 0.36, 0.72, 1.12, 1.45, 1.68, 1.85, 2.05].filter(v => v < level);
    const prof = [[0, 0.06], ...ys.map(v => [Math.max(vfR(v) - 0.05, 0.05), v]), [vfR(level) - 0.045, level], [0, level]];
    od(lathe(g, prof, tr(color ?? CLEAR, o ?? (color === null ? 0.45 : 0.72), { side: THREE.DoubleSide })), 2);
    od(cyl(g, vfR(level) - 0.045, vfR(level) - 0.045, 0.014, tr(0xffffff, 0.92), 0, level, 0, 40), 4);
  }
  vessel(g, VF, { o: 0.14, lip: 0.035 });
  od(hoop(g, 0, mark, 0, 0.238, 0.016, matte(0x22333f)), 9);
  od(tube(g, [[-0.6, 0.35, 0.82], [-0.66, 0.95, 0.83], [-0.45, 1.4, 0.68]], 0.025, tr(0xffffff, 0.75)), 10);
  if (stop) lathe(g, [[0, 3.42], [0.19, 3.42], [0.22, 3.64], [0.36, 3.68], [0.36, 3.9], [0.3, 3.96], [0, 3.96]], paint(0x2f6b9a, { roughness: 0.35 }));
  return g;
}
// 피펫(홀 피펫)과 고무 필러. 아래 끝이 (x, y, z)
export function pipette(p, x, y, z, { color = CLEAR, filler = true, s = 1, full = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  od(lathe(g, [[0.028, 0], [0.05, 0.08], [0.07, 0.5], [0.07, 1.25], [0.19, 1.6], [0.24, 2.0], [0.19, 2.4], [0.07, 2.75], [0.07, 4.1]], tr(G.glass, 0.32, { side: THREE.DoubleSide })), 6);
  if (full) od(lathe(g, [[0.001, 0.04], [0.03, 0.08], [0.045, 0.5], [0.045, 1.25], [0.16, 1.62], [0.21, 2.0], [0.16, 2.38], [0.045, 2.72], [0.045, 3.45], [0.001, 3.45]], tr(color, 0.7, { side: THREE.DoubleSide })), 3);
  for (const k of [-1, 1]) od(tube(g, [[k * 0.05, 0.08, 0], [k * 0.07, 0.6, 0], [k * 0.07, 1.25, 0], [k * 0.22, 1.75, 0], [k * 0.24, 2.0, 0], [k * 0.21, 2.3, 0], [k * 0.07, 2.75, 0], [k * 0.07, 4.1, 0]], 0.014, tr(G.rim, 0.85)), 7);
  od(hoop(g, 0, 3.45, 0, 0.074, 0.012, matte(0x22333f)), 9);
  if (filler) {
    const red = matte(0xb8442f, { roughness: 0.45 });
    cyl(g, 0.12, 0.09, 0.32, red, 0, 4.22, 0, 24);
    ball(g, 0, 4.82, 0, 0.45, 0.52, 0.45, red);
    cyl(g, 0.09, 0.11, 0.28, red, 0, 5.4, 0, 24);
    const side = cyl(g, 0.085, 0.085, 0.42, red, 0.24, 4.2, 0, 24); side.rotation.z = H;
    ball(g, 0.48, 4.2, 0, 0.14, 0.14, 0.14, red);
  }
  return { tip: [x, y, z], mark: [x + 0.1 * s, y + 3.45 * s, z], bulb: [x + 0.26 * s, y + 2.0 * s, z], filler: [x + 0.4 * s, y + 4.9 * s, z] };
}
// 씻기병
export function washBottle(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const body = tr(0xf3f6f2, 0.86, { roughness: 0.5 });
  od(lathe(g, [[0, 0.02], [0.55, 0.02], [0.68, 0.14], [0.68, 1.7], [0.55, 2.0], [0.24, 2.14], [0.24, 2.3]], body), 4);
  od(cyl(g, 0.64, 0.64, 1.2, tr(0xbfe2f0, 0.55), 0, 0.68, 0, 48), 3);
  cyl(g, 0.3, 0.3, 0.32, paint(0x2f6b4a), 0, 2.42, 0, 40);
  tube(g, [[0, 2.55, 0], [0.02, 2.95, 0], [0.3, 3.15, 0], [0.82, 2.9, 0], [1.05, 2.55, 0]], 0.055, matte(0xe6e9e4), { n: 60 });
  return [x + 1.05 * s, y + 2.55 * s, z];
}
// 물방울(뷰렛 끝에서 떨어지는 방울)
export const drop = (p, x, y, z, color = 0xcde9f6, s = 0.065) => od(hush(ball(p, x, y, z, s, s * 1.35, s, tr(color, 0.95))), 8);
// 눈금실린더형 pH 미터: 본체 + 화면 + 전극
export function phMeter(p, x, z, { probe = [0, 0] } = {}) {
  const g = grp(p, x, 0, z), body = paint(0xeeece6, { roughness: 0.36 });
  box(g, 2.6, 1.5, 1.3, body, 0, 0.75, 0, 0.16);
  const face = grp(g, 0, 0.92, 0.66);
  box(face, 2.0, 0.78, 0.05, paint(0x39424a), 0, 0.02, 0, 0.06);
  hush(box(face, 1.82, 0.62, 0.02, new THREE.MeshBasicMaterial({ color: 0xcfe0c4, toneMapped: false }), 0, 0.02, 0.035, 0.03));
  for (const [k, c] of [[-0.6, 0x2f6b4a], [0, 0x8f979d], [0.6, 0x8f979d]]) { const b = cyl(g, 0.13, 0.14, 0.1, paint(c), k, 0.3, 0.68, 32); b.rotation.x = H; }
  const lcd = [x, 0.94, z + 0.72];
  // 전극과 선
  const [px, pz] = probe;
  cyl(p, 0.11, 0.11, 1.9, paint(0x3f6f88), px, 2.2, pz, 32);
  od(cyl(p, 0.085, 0.085, 0.75, tr(G.glass, 0.6), px, 0.92, pz, 32), 7);
  od(ball(p, px, 0.55, pz, 0.14, 0.16, 0.14, tr(0xbfe6f4, 0.7)), 7);
  tube(p, [[x + 1.0, 1.5, z], [x + 1.2, 2.6, z + 0.1], [(x + px) / 2 + 0.4, 3.9, pz], [px, 3.5, pz], [px, 3.15, pz]], 0.04, paint(0x2b3138), { n: 80 });
  return { lcd, probe: [px + 0.14, 0.6, pz] };
}
// 지시약을 넣은 시험관 줄. list: [색, …]
export function tubes(p, list, { level = 1.7, x = 0, z = 0 } = {}) {
  const g = grp(p, x, 0, z), xs = T22.rack(g, list.length, 1.0), at = {};
  list.forEach((c, i) => {
    const t = T22.testTube(g, xs[i], 0.2, 0, { color: c, level });
    t.traverse(o => { if (!o.isMesh) return; const m = o.material; if (!m.transparent && m.color.getHex() === c) o.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(0.7), emissive: c, emissiveIntensity: 0.3, roughness: 0.9 }); });
    at['t' + (i + 1)] = [x + xs[i], 0.2 + level, z + 0.36];
  });
  return at;
}
export const UNIV = [0xd8262a, 0xe8622a, 0xf2b42c, 0x58a840, 0x2a9a8a, 0x3a64b8, 0x5a3a96];
export { funnel, flR };
