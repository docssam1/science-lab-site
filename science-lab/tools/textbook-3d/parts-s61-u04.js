// 6-1 4단원 「지구의 운동」 부품: 전등, 회전의자, 별자리 판, 돌림판.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { ball, seed } from './parts-water.js';
import { canvasMat, flatMat, noShadow, TILT, D, PI } from './parts-s62-u01.js';
import { CON, fitSky, SEASON } from '../../data/textbook/s61-u04.stars.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh } = P;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export function lamp(p, x, z, h = 1.7, r = 0.34) {
  const g = grp(p, x, 0, z); cyl(g, r * 1.1, r * 1.45, 0.16, matte(0x3f352a), 0, 0.08, 0); cyl(g, 0.08, 0.08, h - 0.4, metal(0x9aa0a8), 0, h / 2 - 0.15, 0); cyl(g, r * 0.55, r * 0.42, 0.26, matte(0x3f352a), 0, h - 0.4, 0);
  noShadow(ball(g, 0, h, 0, r, r * 1.08, r, flatMat(0xffe27a))); noShadow(ball(g, 0, h, 0, r * 1.75, r * 1.85, r * 1.75, flatMat(0xffe27a, { transparent: true, opacity: 0.26, depthWrite: false }))); return g;
}
// 자전축 둘레를 도는 화살표(북극 위에서 볼 때 시계 반대 방향). tilt도 만큼 기운 축.
export function spinArrow(p, center, R, h, { from = 200, to = 340, color = 0xc8452f, tilt = TILT, r = 0.05 } = {}) {
  const g = grp(p, ...center); g.rotation.z = -tilt * D; const q = t => [R * Math.cos(t * D), h, -R * Math.sin(t * D)];
  const n = 40; for (let i = 0; i < n; i++) noShadow(line(g, q(from + (to - from) * i / n), q(from + (to - from) * (i + 1.3) / n), flatMat(color), r));
  const tip = V(...q(to + 17)), back = V(...q(to)), c = mesh(g, new THREE.ConeGeometry(r * 3, tip.distanceTo(back) * 1.3, 20), flatMat(color), ...tip.clone().add(back).multiplyScalar(0.5).toArray()); c.quaternion.setFromUnitVectors(V(0, 1, 0), tip.sub(back).normalize()); noShadow(c); return g;
}
export function swivel(p, x, z) {
  const g = grp(p, x, 0, z), dark = matte(0x3a3f46), seat = matte(0x2f6b4a);
  for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5 + 0.3, e = [0.85 * Math.cos(a), 0.14, 0.85 * Math.sin(a)]; line(g, [0, 0.3, 0], e, metal(0x9aa0a8), 0.07); ball(g, e[0], 0.09, e[2], 0.1, 0.1, 0.1, dark); }
  cyl(g, 0.09, 0.11, 0.6, metal(0xb9c0c8), 0, 0.55, 0); cyl(g, 0.62, 0.55, 0.18, seat, 0, 0.9, 0); line(g, [0, 0.85, -0.45], [0, 1.3, -0.62], dark, 0.06); box(g, 0.95, 0.75, 0.16, seat, 0, 1.75, -0.64, 0.08); return g;
}
// 별자리를 그린 판의 겉면
export function starMat(ids, { w = 512, h = 512, bg = '#1d2440', pad = 60, star = 1 } = {}) {
  return canvasMat(w, h, g => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); const at = fitSky(ids, pad, pad, w - pad * 2, h - pad * 2);
    for (const i of ids) { g.strokeStyle = '#9fb0d8'; g.lineWidth = w / 130; for (const l of CON[i].lines) { g.beginPath(); l.split(' ').forEach((n, k) => g[k ? 'lineTo' : 'moveTo'](...at[i][n])); g.stroke(); } for (const [n, q] of Object.entries(CON[i].stars)) { g.fillStyle = '#fff8e0'; g.beginPath(); g.arc(...at[i][n], (5.6 - q[2]) * w / 260 * star, 0, 7); g.fill(); } }
  });
}
export function card(p, pos, w, h, ids, { turn = 0, frame = 0xc99a5e } = {}) {
  const g = grp(p, ...pos); g.rotation.y = turn; box(g, w + 0.12, h + 0.12, 0.08, matte(frame), 0, 0, 0, 0.03); noShadow(mesh(g, new THREE.PlaneGeometry(w, h), starMat(ids, { w: 512, h: Math.round(512 * h / w) }), 0, 0, 0.045)); return g;
}
// 계절 별자리 돌림판. 밑판: 위 = 봄, 왼쪽 = 여름, 아래 = 가을, 오른쪽 = 겨울(시계 방향으로 돌리면 창에 봄→여름→가을→겨울)
const SLOT = [['spring', 90, '봄'], ['summer', 180, '여름'], ['autumn', 270, '가을'], ['winter', 0, '겨울']];
const faceMat = () => canvasMat(1024, 1024, g => {
  g.fillStyle = '#1d2440'; g.beginPath(); g.arc(512, 512, 505, 0, 7); g.fill();
  for (let i = 0; i < 150; i++) { g.fillStyle = '#8e9bc4'; const a = seed(i) * 6.283, r = 480 * Math.sqrt(seed(i + 41)); g.beginPath(); g.arc(512 + r * Math.cos(a), 512 + r * Math.sin(a), 2.5, 0, 7); g.fill(); }
  for (const [key, deg, name] of SLOT) { g.save(); g.translate(512, 512); g.rotate((90 - deg) * D); const ids = SEASON[key], at = fitSky(ids, -165, -410, 330, 210);
    for (const i of ids) { g.strokeStyle = '#b9c8ee'; g.lineWidth = 6; for (const l of CON[i].lines) { g.beginPath(); l.split(' ').forEach((n, k) => g[k ? 'lineTo' : 'moveTo'](...at[i][n])); g.stroke(); } for (const [n, q] of Object.entries(CON[i].stars)) { g.fillStyle = '#fff8e0'; g.beginPath(); g.arc(...at[i][n], (5.6 - q[2]) * 3, 0, 7); g.fill(); } }
    g.fillStyle = '#ffd36a'; g.font = '800 66px Pretendard'; g.textAlign = 'center'; g.fillText(name, 0, -115); g.restore(); }
});
export function wheelBase(p, y, R = 2) {
  const g = grp(p, 0, y, 0); cyl(g, R, R, 0.06, matte(0xf1ead8), 0, -0.03, 0, 96); const m = mesh(g, new THREE.CircleGeometry(R * 0.98, 96), faceMat(), 0, 0.004, 0); m.rotation.x = -PI / 2; noShadow(m); return g;
}
// 덮개: 위쪽에 부채꼴 창, 아래쪽에 태양 그림
export function wheelCover(p, y, R = 2.05, { cut = true } = {}) {
  const s = new THREE.Shape(); s.absarc(0, 0, R, 0, PI * 2, false);
  const win = () => { const h = new THREE.Path(), a0 = 52 * D, a1 = 128 * D; h.absarc(0, 0, R * 0.9, a0, a1, false); h.absarc(0, 0, R * 0.3, a1, a0, true); h.closePath(); return h; };
  if (cut) s.holes.push(win());
  const g = grp(p, 0, y, 0), m = mesh(g, new THREE.ShapeGeometry(s, 96), matte(0xf3e7c9, { side: THREE.DoubleSide }), 0, 0, 0); m.rotation.x = -PI / 2;
  const sun = canvasMat(256, 256, q => { q.strokeStyle = q.fillStyle = '#f2a900'; q.lineWidth = 11; for (let i = 0; i < 12; i++) { const a = i * PI / 6; q.beginPath(); q.moveTo(128 + 78 * Math.cos(a), 128 + 78 * Math.sin(a)); q.lineTo(128 + 112 * Math.cos(a), 128 + 112 * Math.sin(a)); q.stroke(); } q.beginPath(); q.arc(128, 128, 62, 0, 7); q.fill(); q.fillStyle = '#5a3b00'; q.font = '800 54px Pretendard'; q.textAlign = 'center'; q.fillText('태양', 128, 148); });
  const t = mesh(g, new THREE.PlaneGeometry(R * 0.72, R * 0.72), sun, 0, 0.006, R * 0.56); t.rotation.x = -PI / 2; noShadow(t);
  if (!cut) { const pts = win().getPoints(60); for (let i = 0; i < pts.length; i += 2) line(g, [pts[i].x, 0.012, -pts[i].y], [pts[(i + 1) % pts.length].x, 0.012, -pts[(i + 1) % pts.length].y], flatMat(0x3a3226), 0.016); }
  return g;
}
export const brad = (p, y) => { const g = grp(p, 0, y, 0); cyl(g, 0.13, 0.13, 0.04, metal(0xd2a545), 0, 0.02, 0); ball(g, 0, 0.04, 0, 0.1, 0.06, 0.1, metal(0xd2a545)); return g; };
