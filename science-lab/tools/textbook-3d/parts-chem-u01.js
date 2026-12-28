// 교재 3D 부품: 고등 화학 1단원 「화학의 언어」(분자 모형, 시약병, 가루 접시, 실험대 칠판).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal } from './parts.js';
import { seed, ball, beaker, pool, dish } from './parts-water.js';
import * as M from './parts-m31-u01.js';
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;
const V = a => new THREE.Vector3(...a);

// ── 분자 모형: 원자 색은 흔히 쓰는 색(H 흰색, C 검정, N 파랑, O 빨강)
export const ATOM = { H: [0.27, 0xf4f4f2], C: [0.43, 0x3a3f45], N: [0.42, 0x2f6fd1], O: [0.42, 0xd8423a] };
const atom = (g, el, at) => { const [r, c] = ATOM[el]; return ball(g, at[0], at[1], at[2], r, r, r, paint(c, { roughness: 0.25 })); };
const bond = (g, a, b, n = 1) => {
  const m = paint(0xb9bfc6, { roughness: 0.3 });
  if (n === 1) return M.rod(g, a, b, 0.085, m);
  const d = V(b).sub(V(a)).normalize(), s = new THREE.Vector3(0, 0, 1).cross(d).normalize();
  if (s.length() < 0.1) s.set(0, 1, 0);
  const off = k => [s.x * k, s.y * k, s.z * k], add = (p, q) => [p[0] + q[0], p[1] + q[1], p[2] + q[2]];
  for (const k of n === 2 ? [-0.12, 0.12] : [-0.17, 0, 0.17]) M.rod(g, add(a, off(k)), add(b, off(k)), n === 2 ? 0.065 : 0.05, m);
};
export function molecule(p, kind, x, y, z, s = 1, rot = [0, 0, 0]) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(...rot);
  const O = [0, 0, 0];
  const put = (el, at, from = O, n = 1) => { atom(g, el, at); bond(g, from, at, n); };
  if (kind === 'H2O') { atom(g, 'O', O); put('H', [-0.66, -0.5, 0]); put('H', [0.66, -0.5, 0]); }
  if (kind === 'NH3') { atom(g, 'N', O); for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + 0.5; put('H', [0.76 * cos(a), -0.36, 0.76 * sin(a)]); } }
  if (kind === 'CH4') { atom(g, 'C', O); put('H', [0, 0.9, 0]); for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + H; put('H', [0.84 * cos(a), -0.3, 0.84 * sin(a)]); } }
  if (kind === 'CO2') { atom(g, 'C', O); put('O', [-1.1, 0, 0], O, 2); put('O', [1.1, 0, 0], O, 2); }
  if (kind === 'N2') { atom(g, 'N', [-0.48, 0, 0]); atom(g, 'N', [0.48, 0, 0]); bond(g, [-0.48, 0, 0], [0.48, 0, 0], 3); }
  if (kind === 'H2') { atom(g, 'H', [-0.34, 0, 0]); atom(g, 'H', [0.34, 0, 0]); bond(g, [-0.34, 0, 0], [0.34, 0, 0]); }
  if (kind === 'O2') { atom(g, 'O', [-0.5, 0, 0]); atom(g, 'O', [0.5, 0, 0]); bond(g, [-0.5, 0, 0], [0.5, 0, 0], 2); }
  return g;
}
// 모형 받침(가는 기둥 + 둥근 판)
export function holder(p, x, z, h) { cyl(p, 0.34, 0.4, 0.1, matte(0x4a4f57), x, 0.05, z, 40); cyl(p, 0.04, 0.04, h, metal(0x8f98a1), x, h / 2, z, 16); }

// 가루 더미(가루 접시 위에 쌓인 알갱이)
export function pile(p, x, y, z, r, h, color, n = 260) {
  const g = grp(p, x, y, z);
  mesh(g, new THREE.ConeGeometry(r * 0.92, h, 48), matte(color, { roughness: 0.9 }), 0, h / 2, 0);
  for (let i = 0; i < n; i++) { const u = sqrt(seed(i + 3)), a = i * 2.4, q = 0.028 + 0.03 * seed(i + 11); ball(g, u * r * cos(a), Math.max(0.02, h * (1 - u)) + 0.01, u * r * sin(a), q, q * 0.8, q, matte(color, { roughness: 0.85 })); }
  return g;
}
// 납작한 사기 접시
export function plate(p, x, y, z, r = 0.9) {
  const g = grp(p, x, y, z);
  lathe(g, [[0, 0], [r * 0.7, 0], [r, 0.12], [r + 0.06, 0.18], [r - 0.02, 0.2], [r * 0.72, 0.07], [0, 0.07]], paint(0xf7f5ef, { roughness: 0.25 }), 0, 0, 0);
  return g;
}
// 알루미늄 덩어리 몇 개
export function alCubes(p, x, y, z) {
  const g = grp(p, x, y, z), m = metal(0xcfd5dc, { roughness: 0.32 });
  [[-0.24, 0.2, 0, 0.3], [0.2, 0.18, 0.12, 0.5], [0.02, 0.56, 0.02, 0.2], [0.05, 0.17, -0.3, 0.8]].forEach(([a, b, c, r]) => { const k = box(g, 0.36, 0.36, 0.36, m, a, b, c, 0.04); k.rotation.y = r; });
  return g;
}
// 갈색 시약병 + 흰 이름표
export function reagent(p, x, z, { h = 2.2, r = 0.62, color = 0x7a4a24 } = {}) {
  const g = grp(p, x, 0, z), m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.12, transparent: true, opacity: 0.82, clearcoat: 1 });
  lathe(g, [[0, 0.02], [r * 0.95, 0.02], [r, 0.1], [r, h * 0.66], [r * 0.82, h * 0.76], [r * 0.38, h * 0.82], [r * 0.36, h * 0.92], [r * 0.44, h * 0.94], [0, h * 0.94]], m, 0, 0, 0);
  cyl(g, r * 0.46, r * 0.46, h * 0.1, paint(0x2f6b4a), 0, h * 0.98, 0, 40);
  cyl(g, r + 0.006, r + 0.006, h * 0.28, matte(0xf6f2e6), 0, h * 0.36, 0, 64);
  return { g, label: [x, h * 0.36, z + r + 0.02] };
}
// 솜 마개
export function cotton(p, x, y, z, r = 0.42) {
  const g = grp(p, x, y, z), m = matte(0xfbfbf7, { roughness: 0.95 });
  for (let i = 0; i < 46; i++) { const u = sqrt(seed(i)) * r * 0.85, a = i * 2.4; ball(g, u * cos(a), (seed(i + 9) - 0.35) * r * 0.7, u * sin(a), r * 0.34, r * 0.3, r * 0.34, m); }
  return g;
}
// 벽에 붙인 칠판(글자를 캔버스로 그려 넣는다)
export function chalkboard(p, x, y, z, w, h, lines) {
  const tex = M.canvasTex(1024, Math.round(1024 * h / w), (c, W, HH) => {
    c.fillStyle = '#24473a'; c.fillRect(0, 0, W, HH);
    c.fillStyle = '#f4f1e6'; c.textBaseline = 'middle';
    for (const [t, u, v, size, color] of lines) { c.font = `700 ${size}px Pretendard, sans-serif`; c.fillStyle = color || '#f4f1e6'; c.textAlign = 'center'; c.fillText(t, u * W, v * HH); }
  });
  box(p, w + 0.24, h + 0.24, 0.12, matte(0xb98a52), x, y, z - 0.04, 0.06);
  const m = mesh(p, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), x, y, z + 0.03);
  m.userData.noShadow = true;
}
export { M, beaker, pool, dish };
