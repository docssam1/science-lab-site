// 교재 3D 부품: 용해와 용액 단원(약포지, 약숟가락, 가루, 녹는 모습, 눈금실린더, 메추리알, 방울토마토, 빨대 비중계, 생활 용액).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal } from './parts.js';
import { seed, ball, pool, beaker } from './parts-water.js';
import { tr, od, hush, hoop, vessel } from './parts-gas.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const flatMat = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });

export const POWDER = { salt: 0xfbfbf7, sugar: 0xf7efdc, brown: 0xb9793a, soda: 0xffffff, flour: 0xf1e6cc, anchovy: 0x9a7b52, alum: 0xeef6fb };
// 가루 더미. kind에 따라 알갱이 크기와 모양이 다르다.
export function heap(p, x, y, z, { r = 0.6, h = 0.3, color = POWDER.salt, grain = 0.05, n = 160, cube = false, core = true } = {}) {
  const g = grp(p, x, y, z), m = matte(color, { roughness: 0.55, emissive: color, emissiveIntensity: 0.14 });
  if (core) { const c = mesh(g, new THREE.SphereGeometry(1, 40, 14, 0, 2 * PI, 0, H), m); c.scale.set(r * 0.82, h * 0.78, r * 0.82); }
  N(n, i => { const a = i * 2.39996, k = r * Math.sqrt((i + 0.5) / n), yy = Math.max(0.015, h * (1 - (k / r) ** 1.6) * 0.9 + (seed(i + 5) - 0.5) * grain);
    const s = grain * (0.6 + 0.8 * seed(i)); if (cube) { const q = box(g, s * 1.5, s * 1.5, s * 1.5, m, k * cos(a), yy, k * sin(a), s * 0.2); q.rotation.set(seed(i) * 3, seed(i + 1) * 3, seed(i + 2) * 3); } else ball(g, k * cos(a), yy, k * sin(a), s, s * 0.8, s, m); });
  return g;
}
// 약포지(네 귀퉁이가 살짝 들린 흰 종이)
export function paperSheet(p, x, y, z, s = 1.3, color = 0xfffdf4) {
  const geo = new THREE.PlaneGeometry(s, s, 12, 12), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), d = Math.max(0, (Math.hypot(X, Y) / (s * 0.7)) - 0.55); a.setZ(i, d * d * s * 0.34 + Math.abs(X - Y) * 0.004); }
  geo.computeVertexNormals(); const m = mesh(p, geo, matte(color, { side: THREE.DoubleSide, roughness: 0.7 }), x, y, z); m.rotation.x = -H; m.rotation.z = 0.5;
  for (const k of [-1, 1]) line(p, [x - 0.5 * s * cos(0.5) * k, y + 0.012, z], [x + 0.5 * s * cos(0.5) * k, y + 0.012, z], matte(0xd8d2c2), 0.004);
  return m;
}
// 약숟가락(손잡이 + 오목한 머리). load면 가루를 뜬다.
export function spoon(p, x, y, z, { rot = [0, 0, 0], len = 2.0, load = null, s = 1, grain = 0.04 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot); g.scale.setScalar(s); const m = metal(0xbcc4cc, { roughness: 0.22 });
  lathe(g, [[0.001, 0], [0.2, 0.02], [0.3, 0.1], [0.33, 0.17], [0.3, 0.17], [0.26, 0.1], [0.17, 0.05], [0.001, 0.035]], m, 0, 0, 0);
  tube(g, [[0.28, 0.14, 0], [0.7, 0.16, 0], [1.0, 0.12, 0], [len, 0.12, 0]], 0.055, m, { n: 30 }); box(g, 0.55, 0.09, 0.2, m, len + 0.15, 0.12, 0, 0.04);
  if (load != null) heap(g, 0, 0.1, 0, { r: 0.27, h: 0.22, color: load, grain, n: 60 });
  return g;
}
// 유리 막대
export function rodStick(p, a, b, r = 0.05) { const V = q => new THREE.Vector3(...q); od(line(p, a, b, tr(0x9fd0e2, 0.72), r), 9); od(line(p, [a[0] - r * 0.4, a[1], a[2] + r], [b[0] - r * 0.4, b[1], b[2] + r], tr(0xffffff, 0.9), r * 0.18), 10); for (const q of [a, b]) od(ball(p, ...q, r, r, r, tr(0x7fb0c5, 0.8)), 9); }
// 떨어지는 알갱이
export const falling = (p, x, y0, y1, n = 24, color = POWDER.salt, w = 0.3, s = 0.04) => N(n, i => { const f = i / n; ball(p, x + (seed(i) - 0.5) * w * (0.4 + f), y1 - (y1 - y0) * f, (seed(i + 9) - 0.5) * w * 0.6, s * (0.7 + seed(i + 2) * 0.7), s, s, matte(color)); });
// 녹으면서 아지랑이처럼 풀리는 모습: 바닥의 가루에서 구불구불 위로 퍼지는 옅은 줄기
export function haze(p, r, y0, y1, { n = 7, color = 0xffffff, o = 0.34 } = {}) {
  N(n, i => { const a = i * 2.39996 + 0.3, k = r * (0.12 + 0.5 * seed(i + 3)), x = k * cos(a), z = k * sin(a) * 0.7, top = y0 + (y1 - y0) * (0.45 + 0.55 * seed(i + 8));
    const pts = N(7, j => { const f = j / 6; return [x + sin(f * 7 + i) * 0.16 * f + x * f * 0.25, y0 + (top - y0) * f, z + cos(f * 6 + i) * 0.1 * f]; });
    for (const [rad, op] of [[0.12, o * 0.14], [0.07, o * 0.24], [0.026, o * 0.4]]) hush(od(tube(p, pts, rad, tr(color, op, { clearcoat: 0, roughness: 1 }), { n: 50 }), 4)); });
}
// 물이 든 비커. 돌려주는 g 안 좌표에서 수면 높이는 level
export function solution(p, x, z, { level = 1.55, color = 0x5fb9e4, top = 0xa6ddf3, opacity = 0.45, r = 1, h = 2.4, marks = true, y = 0 } = {}) {
  const b = beaker(p, x, y, z, { r, h, marks }); pool(b, r - 0.06, 0.07, level, { color, top, opacity }); return b;
}
// 눈금실린더
export function cylinder(p, x, z, { r = 0.42, h = 3.4, level = 2.2, color = 0x5fb9e4 } = {}) {
  const g = grp(p, x, 0, z); cyl(g, r * 1.55, r * 1.7, 0.14, tr(0xb9dcea, 0.75), 0, 0.07, 0); hoop(g, 0, 0.14, 0, r * 1.55, 0.025, tr(0x7fb0c5, 0.9));
  pool(g, r - 0.05, 0.16, level, { color, opacity: 0.55 }); vessel(g, [[0.001, 0.15], [r, 0.15], [r, h], [r + 0.08, h + 0.1]], { o: 0.18 });
  for (let i = 1; i < 20; i++) { const yy = 0.16 + i * (h - 0.3) / 20, a = i % 5 ? 0.22 : 0.45; const q = N(6, k => { const u = a * (k / 5) - 0.1; return [sin(u) * (r + 0.01), yy, cos(u) * (r + 0.01)]; }); od(tube(g, q, 0.011, matte(0x3c5a6e)), 8); }
  return g;
}
// 메추리알(얼룩무늬)
let eggMap;
function speck() { if (eggMap) return eggMap; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#e8d9b8'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 70; i++) { g.fillStyle = ['#5a3f22', '#7a5a30', '#3d2c19', '#a5824e'][i % 4]; g.beginPath(); g.ellipse(seed(i) * 256, seed(i + 77) * 256, 2 + seed(i + 3) * 14, 2 + seed(i + 5) * 9, seed(i + 9) * 3, 0, 2 * PI); g.fill(); } eggMap = new THREE.CanvasTexture(c); eggMap.colorSpace = THREE.SRGBColorSpace; return eggMap; }
export function quailEgg(p, x, y, z, s = 1, tilt = 1.2) { const g = grp(p, x, y, z); g.rotation.z = tilt; const m = mesh(g, new THREE.SphereGeometry(0.34 * s, 40, 28), new THREE.MeshPhysicalMaterial({ map: speck(), roughness: 0.4, clearcoat: 0.4, emissive: 0x6b5a36, emissiveMap: speck(), emissiveIntensity: 0.35 })); m.scale.set(0.95, 1.28, 0.95); return g; }
export function tomato(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const m = paint(0xd63a24, { roughness: 0.18, clearcoat: 1 }); ball(g, 0, 0, 0, 0.36, 0.34, 0.36, m); const L = matte(0x3f7d2a); N(5, i => { const a = i * 2 * PI / 5; tube(g, [[0, 0.33, 0], [cos(a) * 0.12, 0.37, sin(a) * 0.12], [cos(a) * 0.24, 0.32, sin(a) * 0.24]], 0.022, L, { n: 12 }); }); line(g, [0, 0.33, 0], [0.02, 0.5, 0], L, 0.028); return g; }
// 빨대 비중계. bottom: 아래 끝 높이
export function hydro(p, x, bottom, z, { len = 3.0, marks = 7, clay = true } = {}) {
  const g = grp(p, x, bottom, z), r = 0.12;
  od(cyl(g, r, r, len, tr(0xfaf3dc, 0.82), 0, len / 2 + 0.1, 0), 6);
  for (let i = 0; i < len / 0.34; i++) od(hoop(g, 0, 0.45 + i * 0.34, 0, r + 0.004, 0.016, matte(i % 3 === 0 ? 0xd0392b : 0x3b6ea5)), 8);
  if (clay) { const c = ball(g, 0, 0.14, 0, 0.27, 0.24, 0.27, matte(0x3f9a63, { roughness: 0.9 })); c.userData.k = 1; }
  return g;
}
// 눈금 띠를 붙인 온도계는 parts-s62-u01의 thermometer를 쓴다.
// 결정(백반): 정팔면체 알갱이
export function crystals(p, x, y, z, { r = 0.6, n = 20, s = 0.12 } = {}) {
  const g = grp(p, x, y, z), m = new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.04, metalness: 0.05, transparent: true, opacity: 0.93, clearcoat: 1, flatShading: true });
  N(n, i => { const a = i * 2.39996, k = r * Math.sqrt((i + 0.5) / n), q = s * (0.6 + 0.9 * seed(i + 4)); const c = mesh(g, new THREE.OctahedronGeometry(q), m, k * cos(a), q * 0.6 + seed(i) * 0.05, k * sin(a)); c.rotation.set(seed(i) * 3, seed(i + 1) * 3, seed(i + 2) * 3); const e = new THREE.LineSegments(new THREE.EdgesGeometry(c.geometry), new THREE.LineBasicMaterial({ color: 0x7fa9bc })); c.add(e); });
  return g;
}
// 생활 용액 용기
export function ionBottle(p, x, z) { const g = grp(p, x, 0, z); pool(g, 0.62, 0.08, 1.9, { color: 0xcfe7ef, top: 0xe9f6fa, opacity: 0.7 }); vessel(g, [[0.001, 0.04], [0.66, 0.04], [0.68, 0.14], [0.68, 2.0], [0.55, 2.4], [0.26, 2.72], [0.26, 2.9]], { o: 0.2 }); cyl(g, 0.3, 0.3, 0.24, paint(0x2f7dd1), 0, 3.0, 0); const l = od(mesh(g, new THREE.CylinderGeometry(0.695, 0.695, 0.9, 48, 1, true), matte(0x2f7dd1, { side: THREE.DoubleSide }), 0, 1.15, 0), 7); od(mesh(g, new THREE.CylinderGeometry(0.7, 0.7, 0.18, 48, 1, true), matte(0xffffff, { side: THREE.DoubleSide }), 0, 1.3, 0), 8); return g; }
export function ringer(p, x, z) { const g = grp(p, x, 0, z), m = metal(0x9aa5af); cyl(g, 0.75, 0.8, 0.14, paint(0x46534c), 0, 0.07, 0); line(g, [0, 0.1, 0], [0, 5.3, 0], m, 0.06); line(g, [-0.55, 5.3, 0], [0.55, 5.3, 0], m, 0.05); const bag = grp(g, 0.45, 4.0, 0.12); box(bag, 1.0, 1.9, 0.34, tr(0xdfeef5, 0.45), 0, 0, 0, 0.2); od(box(bag, 0.9, 1.3, 0.26, tr(0xa8dbf0, 0.55), 0, -0.22, 0, 0.14), 3); box(bag, 0.62, 0.55, 0.02, matte(0xfffdf6), 0, 0.2, 0.19, 0.03); for (const y of [0.3, 0.18]) box(bag, 0.42, 0.04, 0.01, matte(0x3f8f86), 0, y, 0.205, 0.005); line(g, [0.45, 5.0, 0.12], [0.45, 5.3, 0], m, 0.02); cyl(g, 0.1, 0.1, 0.4, tr(0xbfe2ee, 0.7), 0.45, 2.85, 0.12); tube(g, [[0.45, 2.7, 0.12], [0.5, 2.0, 0.2], [0.9, 1.4, 0.3], [1.5, 1.2, 0.35], [1.85, 1.25, 0.4]], 0.035, tr(0x9fd0e2, 0.85), { n: 60 }); return g; }
export function vinegar(p, x, z) { const g = grp(p, x, 0, z); pool(g, 0.55, 0.08, 1.8, { color: 0xe3b960, top: 0xf2d99a, opacity: 0.72 }); vessel(g, [[0.001, 0.04], [0.6, 0.04], [0.6, 1.9], [0.45, 2.25], [0.2, 2.55], [0.2, 2.9]], { o: 0.2 }); cyl(g, 0.24, 0.24, 0.22, paint(0xb0392f), 0, 2.96, 0); od(mesh(g, new THREE.CylinderGeometry(0.615, 0.615, 0.7, 48, 1, true, -1.1, 2.2), matte(0xfffaf0), 0, 1.0, 0), 7); return g; }
export function detergent(p, x, z) { const g = grp(p, x, 0, z), m = paint(0x3f8f86, { roughness: 0.3 }); box(g, 1.25, 2.1, 0.75, m, 0, 1.07, 0, 0.26); box(g, 0.34, 0.45, 0.34, m, -0.26, 2.28, 0, 0.1); cyl(g, 0.22, 0.22, 0.3, paint(0xf3bd3a), -0.26, 2.62, 0); tube(g, [[0.1, 2.05, 0], [0.5, 2.55, 0], [0.62, 2.1, 0], [0.62, 1.6, 0]], 0.1, m, { n: 40 }); box(g, 0.8, 0.95, 0.03, matte(0xfffdf6), 0, 1.0, 0.39, 0.08); N(5, i => ball(g, -0.2 + i * 0.1, 0.85 + (i % 2) * 0.16, 0.42, 0.08, 0.08, 0.02, paint(0x9fd0e2))); return g; }
export function seaJar(p, x, z) { const g = grp(p, x, 0, z); pool(g, 0.9, 0.08, 1.3, { color: 0x3c86b3, top: 0x8fc4de, opacity: 0.7 }); vessel(g, [[0.001, 0.04], [0.96, 0.04], [0.98, 1.7], [0.78, 1.95], [0.78, 2.1]], { o: 0.2 }); heap(g, 0, 0.06, 0, { r: 0.7, h: 0.12, color: 0xd9bd8a, grain: 0.045, n: 90 }); const s = ball(g, 0.2, 0.24, 0.3, 0.2, 0.09, 0.17, paint(0xf0d6c0)); cyl(g, 0.82, 0.82, 0.2, paint(0x8a7f6c), 0, 2.18, 0); return g; }
// 손 소독제: 투명한 젤이 든 통과 누름 꼭지
export function sanitizer(p, x, z) { const g = grp(p, x, 0, z), white = paint(0xf6f4ee); pool(g, 0.7, 0.08, 1.7, { color: 0xbfe8e2, top: 0xe0f5f1, opacity: 0.75 }); vessel(g, [[0.001, 0.04], [0.76, 0.04], [0.78, 0.16], [0.78, 2.0], [0.6, 2.35], [0.28, 2.5], [0.28, 2.62]], { o: 0.2 }); N(16, i => ball(g, (seed(i) - 0.5) * 0.9, 0.3 + seed(i + 4) * 1.2, 0.25, 0.03, 0.03, 0.03, tr(0xffffff, 0.9))); cyl(g, 0.33, 0.33, 0.28, white, 0, 2.72, 0); cyl(g, 0.09, 0.09, 0.45, metal(0xc4ccd4), 0, 3.05, 0); box(g, 0.62, 0.24, 0.36, white, 0.1, 3.38, 0, 0.1); box(g, 0.62, 0.12, 0.18, white, 0.64, 3.4, 0, 0.05); od(mesh(g, new THREE.CylinderGeometry(0.795, 0.795, 0.95, 48, 1, true, -1.0, 2.0), matte(0xfffdf6, { side: THREE.DoubleSide }), 0, 1.05, 0), 7); const d = grp(g, 0, 1.0, 0.82); ball(d, 0, 0, 0, 0.17, 0.2, 0.03, paint(0x2f8f86)); const c = mesh(d, new THREE.ConeGeometry(0.14, 0.24, 20), paint(0x2f8f86), 0, 0.22, 0); c.scale.z = 0.2; return g; }
