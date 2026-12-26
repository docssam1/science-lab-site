// 고1 통합과학2 2단원: 가스보일러, LED, 하이브리드 자동차 속, 열병합 발전, 이중창, 햇빛이 바꾸는 에너지, 석탄이 생기는 과정.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, tube, line, lathe, paint, matte, metal } from './parts.js';
import { N, cl, ss, mix, noise, fbm, land, tree, grass, pebble, boulder, reeds } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { art, canvas } from './parts-m22-u04.js';
import { cloudAt, rainSheet } from './parts-m31-u02.js';
import { duct, pylon, smoke } from './parts-h2-u02-plant.js';
import { lepido, calamite } from './parts-h2-u01-life.js';
import { rock } from './parts-h2-u02.js';
import * as L from './parts-h2-u02-life.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, abs, max, min, sqrt, hypot, floor, pow, exp } = Math;
const C = c => new THREE.Color(c), V = a => new THREE.Vector3(...a);
const stick = (p, a, b, r, mat, n = 20) => { const m = cyl(p, r, r, V(a).distanceTo(V(b)), mat, 0, 0, 0, n); m.position.copy(V(a).add(V(b)).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(b).sub(V(a)).normalize()); return m; };
const prism = (p, pts, z0, z1, mat) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); return mesh(p, g, mat, 0, 0, z0); };
const pane = (p, w, h, d, x, y, z, c = 0xbfe4f4, o = 0.28) => { const m = box(p, w, h, d, new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.03, clearcoat: 1, depthWrite: false }), x, y, z, 0.01); m.userData.noShadow = true; m.material.userData.plain = true; m.renderOrder = 6; return m; };
const glowSprite = (p, x, y, z, s, col = '255,214,70', a = 0.65) => { const c = canvas(128, 128, g => { const gr = g.createRadialGradient(64, 64, 6, 64, 64, 63); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); m.position.set(x, y, z); m.scale.setScalar(s); p.add(m); };

// ── 벽걸이 가스보일러: 가스 → 불꽃 → 데운 물
export function boiler(p) {
  box(p, 8.4, 7.2, 0.24, matte(0xf1ead9), 0, 3.4, -1.0, 0.03); box(p, 8.4, 0.24, 3.0, matte(0xc4bfb4), 0, -0.3, 0.2, 0.04);
  const shell = paint(0xf6f6f2, { roughness: 0.3 });
  for (const s of [-1, 1]) box(p, 0.16, 4.4, 1.2, shell, s * 1.55, 3.9, -0.25, 0.05); box(p, 3.26, 0.2, 1.2, shell, 0, 6.1, -0.25, 0.07); box(p, 3.26, 0.2, 1.2, shell, 0, 1.7, -0.25, 0.07); box(p, 3.0, 4.3, 0.1, paint(0xc9d0d6), 0, 3.9, -0.8, 0.02);
  // 열교환기(불꽃 위의 구불구불한 관)와 버너
  for (let i = 0; i < 17; i++) box(p, 0.05, 0.8, 0.7, metal(0xb9c2cc, { roughness: 0.3 }), -1.12 + i * 0.14, 4.75, -0.3, 0.01);
  duct(p, [[1.0, 1.6, -0.2], [1.0, 4.45, -0.2], [-1.25, 4.45, -0.2], [-1.25, 4.75, 0.12], [1.25, 4.75, 0.12], [1.25, 5.05, -0.2], [-1.0, 5.05, -0.2], [-1.0, 5.5, -0.2]], 0.085, metal(0xc9773f, { roughness: 0.25 }), { bend: 0.12, flange: false });
  box(p, 2.4, 0.28, 0.8, metal(0x4a525c), 0, 2.75, -0.3, 0.05);
  for (let i = 0; i < 9; i++) { const x = -1.0 + i * 0.25; for (const [s, c, o] of [[1, 0x2a6fe8, 0.85], [0.55, 0x9fd4ff, 0.95]]) { const g = new THREE.LatheGeometry([[0, 0], [0.11, 0.06], [0.12, 0.2], [0.07, 0.42], [0.02, 0.6], [0, 0.66]].map(q => new THREE.Vector2(q[0] * s, q[1] * s * (1 + 0.25 * seed(i)))), 20); const m = mesh(p, g, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, toneMapped: false, depthWrite: false }), x, 2.89, -0.15 + (1 - s) * 0.1); m.userData.noShadow = true; m.renderOrder = 4; } }
  pane(p, 2.95, 4.2, 0.04, 0, 3.9, 0.36, 0xdff0f8, 0.07);
  // 배기통, 가스관, 찬물·더운물 관
  duct(p, [[0, 5.5, -0.35], [0, 6.75, -0.35], [2.6, 6.75, -0.35], [3.9, 6.75, -0.35]], 0.3, metal(0xc3ccd6), { bend: 0.4 });
  duct(p, [[0, 2.62, -0.3], [0, 0.9, -0.3], [-0.2, 0.55, -0.3], [-3.6, 0.55, -0.3]], 0.13, paint(0xe0b52c), { bend: 0.2 });
  duct(p, [[1.0, 1.6, -0.2], [1.0, 0.95, -0.2], [3.9, 0.95, -0.2]], 0.13, paint(0x2f7fd0), { bend: 0.2 });
  duct(p, [[-1.0, 5.5, -0.2], [-1.25, 5.5, -0.2], [-1.25, 1.2, -0.2], [-3.9, 1.2, -0.2]], 0.13, paint(0xd8452f), { bend: 0.2 });
  const v = grp(p, -2.6, 0.55, -0.3); ball(v, 0, 0, 0, 0.22, 0.22, 0.22, metal(0xd9b25a)); box(v, 0.55, 0.1, 0.12, paint(0xd8452f), 0.1, 0.26, 0, 0.03);
  box(p, 1.0, 0.4, 0.06, paint(0x2b313a), 0, 1.7, 0.4, 0.03); box(p, 0.4, 0.2, 0.02, new THREE.MeshBasicMaterial({ color: 0x7fe0a8, toneMapped: false }), -0.15, 1.7, 0.44, 0.005);
  return { flame: [0, 3.15, 0.3], exchanger: [0, 4.75, 0.4], gas: [-3.0, 0.55, 0], cold: [3.2, 0.95, 0], hot: [-3.2, 1.2, 0], exhaust: [2.8, 6.75, 0], body: [1.55, 5.6, 0.3] };
}
// ── LED 전구
export function ledBulb(p) {
  box(p, 4.6, 0.24, 3.4, matte(0xd9a766, { roughness: 0.65 }), 0, -0.12, 0, 0.06);
  cyl(p, 0.85, 1.0, 0.4, paint(0x2f6b4a), 0, 0.2, 0, 48); cyl(p, 0.46, 0.46, 0.6, metal(0xc8ced4), 0, 0.65, 0, 40); for (let i = 0; i < 5; i++) torus(p, 0.47, 0.04, metal(0x8a949e), 0, 0.45 + i * 0.1, 0).rotation.x = H;
  lathe(p, [[0.46, 0.9], [0.55, 1.1], [0.8, 1.55], [0.98, 2.0]], paint(0xf4f6f8, { roughness: 0.35 }), 0, 0, 0, 64);
  for (let i = 0; i < 24; i++) { const a = i / 24 * T2; tube(p, [[0.56 * cos(a), 1.12, 0.56 * sin(a)], [0.81 * cos(a), 1.56, 0.81 * sin(a)], [0.97 * cos(a), 1.93, 0.97 * sin(a)]], 0.018, matte(0xc9d0d6), { n: 16 }); }
  const dome = mesh(p, new THREE.SphereGeometry(1.0, 64, 32, 0, T2, 0, H), new THREE.MeshStandardMaterial({ color: 0xfffdf0, emissive: 0xfff0b0, emissiveIntensity: 0.75, roughness: 0.35 }), 0, 2.0, 0); dome.userData.noShadow = true;
  glowSprite(p, 0, 2.55, 0.2, 4.6, '255,226,110', 0.5);
  return { bulb: [0, 2.9, 0.5], base: [0, 0.65, 0.5], heatsink: [0.9, 1.6, 0.4] };
}
// ── 하이브리드 자동차 속: 엔진, 바퀴에 붙은 모터(발전기), 전지
function wheel(p, x, y, z, r = 1.05, open = false) {
  const g = grp(p, x, y, z); torus(g, r - 0.24, 0.26, matte(0x23262b, { roughness: 0.9 }), 0, 0, 0);
  if (open) torus(g, r - 0.45, 0.07, metal(0xc9d1da, { roughness: 0.25 }), 0, 0, 0.06); else cyl(g, r - 0.42, r - 0.42, 0.22, metal(0xc9d1da, { roughness: 0.25 }), 0, 0, 0.0, 48).rotation.x = H;
  for (let i = 0; i < 6; i++) { const b = grp(g, 0, 0, 0.1); b.rotation.z = i / 6 * T2 + 0.3; box(b, 0.11, r - 0.46, 0.06, metal(open ? 0xc9d1da : 0x6f7b86), 0, (r - 0.46) * 0.5, 0, 0.02); }
  cyl(g, 0.16, 0.16, 0.34, metal(0x8a949e), 0, 0, 0.1, 24).rotation.x = H;
}
export function hybrid(p) {
  const ry = 1.05, xs = [-3.6, 3.6], zw = 1.45;
  box(p, 12.4, 0.2, 5.6, matte(0x8a8d92, { roughness: 0.9 }), 0, -0.14, 0, 0.04); for (let x = -5; x <= 5; x += 2) box(p, 0.9, 0.012, 0.1, matte(0xf1ede2), x, -0.03, 2.35, 0.002);
  for (const x of xs) { for (const z of [-zw, zw]) wheel(p, x, ry, z, 1.05, z > 0); stick(p, [x, ry, -zw], [x, ry, zw], 0.11, metal(0x8a949e)); }
  for (const z of [-0.95, 0.95]) box(p, 9.4, 0.18, 0.2, paint(0x39444f), 0.8, ry - 0.15, z, 0.05); for (const x of [-2.4, -0.6, 1.2, 2.6]) box(p, 0.16, 0.12, 1.9, paint(0x39444f), x, ry - 0.18, 0, 0.03);
  // 앞: 엔진과 연료통은 뒤
  const e = grp(p, -3.4, ry + 0.2, 0); box(e, 1.4, 0.85, 1.2, metal(0x8f99a6, { roughness: 0.4 }), 0, 0.35, 0, 0.14); for (let i = 0; i < 4; i++) { box(e, 0.24, 0.28, 0.8, metal(0x6f7b86), -0.48 + i * 0.32, 0.9, 0, 0.07); cyl(e, 0.07, 0.07, 0.18, paint(0xf1ead9), -0.48 + i * 0.32, 1.1, 0, 12); }
  box(p, 1.0, 0.6, 1.4, paint(0x4a525c, { roughness: 0.5 }), 5.0, ry + 0.15, 0, 0.18);
  // 뒤 바퀴 축 옆의 모터(발전기): 톱니바퀴로 축에 이어지고 속의 코일과 자석이 보인다
  const mx = 2.15, m = grp(p, mx, ry, 0.35); const shell = mesh(m, new THREE.CylinderGeometry(0.66, 0.66, 0.95, 48, 1, true, PI, PI), paint(0x2f8a63, { side: THREE.DoubleSide }), 0, 0, 0); shell.rotation.x = H; for (const z of [-0.47, 0.47]) torus(m, 0.66, 0.055, paint(0x1f6a4a), 0, 0, z);
  for (let i = 0; i < 12; i++) { const a = i / 12 * T2, c = grp(m, 0.48 * cos(a), 0.48 * sin(a), 0); c.rotation.z = a; box(c, 0.16, 0.14, 0.8, metal(0xc9773f, { roughness: 0.25 }), 0, 0, 0, 0.05); }
  cyl(m, 0.29, 0.29, 0.85, paint(0xd8382c), 0, 0, 0, 32).rotation.x = H; box(m, 0.6, 0.29, 0.86, paint(0x1f6fd0), 0, -0.135, 0.0, 0.06);
  const gear = (x, r, z) => { const g = grp(p, x, ry, z), mm = metal(0xd9b25a, { roughness: 0.3 }); cyl(g, r, r, 0.16, mm, 0, 0, 0, 48).rotation.x = H; const n = Math.round(r * 30); for (let i = 0; i < n; i++) { const a = i / n * T2, t = box(g, 0.11, 0.11, 0.16, mm, (r + 0.035) * cos(a), (r + 0.035) * sin(a), 0, 0.015); t.rotation.z = a; } cyl(g, 0.11, 0.11, 0.24, metal(0x6f7b86), 0, 0, 0, 20).rotation.x = H; };
  const r1 = 0.27, r2 = 3.6 - mx - r1 - 0.09; gear(mx, r1, 1.0); gear(3.6, r2, 1.0); stick(p, [mx, ry, 0.4], [mx, ry, 1.0], 0.07, metal(0x8a949e));
  // 전지 묶음
  const b = grp(p, 0.3, ry + 0.05, 0); box(b, 2.5, 0.22, 1.6, paint(0x39444f), 0, 0, 0, 0.05); for (let i = 0; i < 8; i++) { box(b, 0.26, 0.6, 1.35, paint(0x4a7fbf, { roughness: 0.3 }), -0.98 + i * 0.28, 0.42, 0, 0.04); cyl(b, 0.05, 0.05, 0.09, metal(0xd9b25a), -0.98 + i * 0.28, 0.77, 0.45, 10); cyl(b, 0.05, 0.05, 0.09, metal(0xc9d1da), -0.98 + i * 0.28, 0.77, -0.45, 10); }
  duct(p, [[0.9, ry + 0.85, 0.5], [1.15, ry + 1.25, 0.6], [1.95, ry + 1.25, 0.6], [2.1, ry + 0.66, 0.6]], 0.075, paint(0xf08a2a), { bend: 0.3, flange: false });
  // 브레이크 원판과 페달
  for (const x of [-3.6]) { const d = cyl(p, 0.52, 0.52, 0.08, metal(0xaab3bd, { roughness: 0.3 }), x, ry, zw - 0.3, 40); d.rotation.x = H; box(p, 0.28, 0.45, 0.22, paint(0xd8382c), x - 0.42, ry + 0.18, zw - 0.3, 0.08); }
  stick(p, [-1.9, 2.75, 1.0], [-1.7, 1.75, 1.0], 0.07, metal(0x6f7b86)); const pd = box(p, 0.16, 0.55, 0.45, matte(0x2b313a), -1.66, 1.6, 1.0, 0.05); pd.rotation.z = 0.2; stick(p, [-1.9, 2.75, 0.7], [-1.9, 2.75, 1.3], 0.06, metal(0x8a949e));
  tube(p, [[-1.85, 2.4, 1.0], [-2.6, 2.1, 1.3], [-3.4, 1.7, 1.2], [-3.9, 1.35, 1.2]], 0.035, matte(0x2b313a), { n: 50 });
  return { wheel: [3.6, ry + 1.0, zw], motor: [mx, ry + 0.45, 0.9], gear: [3.6, ry - 0.4, 1.1], battery: [0.3, ry + 0.95, 0.7], cable: [1.55, ry + 1.3, 0.6], engine: [-3.4, ry + 1.4, 0.4], tank: [5.0, ry + 0.45, 0.6], brake: [-3.6, ry, zw], pedal: [-1.66, 1.6, 1.25], front: [-5.4, ry, 0] };
}
// ── 열병합 발전: 전기를 만들고 남은 열로 아파트를 데운다
export function cogen(p) {
  box(p, 14, 0.4, 5.4, matte(0xc4bfb4), 0, -0.2, 0, 0.05); box(p, 14.1, 0.34, 5.5, matte(0x9b7a55), 0, -0.55, 0, 0.03);
  // 발전소: 뒤벽과 지붕, 속의 터빈과 발전기
  box(p, 5.2, 3.0, 0.16, matte(0xe6ddc8), -3.9, 1.5, -1.4, 0.03); box(p, 5.4, 0.2, 2.6, paint(0x2f6b4a), -3.9, 3.1, -0.2, 0.05); for (const s of [-1, 1]) box(p, 0.14, 3.0, 0.14, matte(0x8d8a84), -3.9 + s * 2.55, 1.5, 0.95, 0.02);
  cyl(p, 0.3, 0.4, 5.0, matte(0xd8d4cc), -6.0, 2.5, -2.0, 32); cyl(p, 0.34, 0.34, 0.3, matte(0xc4483a), -6.0, 4.6, -2.0, 32); smoke(p, [[-5.9, 5.3, -2.0, 0.8], [-5.6, 5.7, -2.0, 1.1], [-5.2, 6.0, -2.0, 1.0]]);
  const tb = grp(p, -4.6, 1.3, 0); stick(tb, [-0.9, 0, 0], [1.35, 0, 0], 0.09, metal(0xb9c2cc)); [0.42, 0.55, 0.68].forEach((r, i) => { for (let k = 0; k < 22; k++) { const b = grp(tb, -0.45 + i * 0.34, 0, 0); b.rotation.x = k / 22 * T2; box(b, 0.045, r - 0.14, 0.11, metal(0xd9a441), 0, (r + 0.14) / 2, 0, 0.01).rotation.y = 0.6; } }); box(p, 1.6, 0.55, 0.8, matte(0x6e7884), -4.6, 0.3, -0.2, 0.05);
  const g = cyl(p, 0.65, 0.65, 1.15, paint(0x4a7fbf), -2.75, 1.3, 0, 48); g.rotation.z = H; for (const x of [-3.35, -2.15]) torus(p, 0.65, 0.055, paint(0x2b4a70), x, 1.3, 0).rotation.y = H; box(p, 1.0, 0.65, 0.8, matte(0x6e7884), -2.75, 0.35, -0.1, 0.05);
  // 아파트: 창과 난방 관
  const apt = (x, h, c) => { box(p, 2.2, h, 1.4, matte(c), x, h / 2, -0.8, 0.05); box(p, 2.34, 0.16, 1.54, matte(0x8d8880), x, h + 0.06, -0.8, 0.03); for (let j = 0; j < floor((h - 0.5) / 0.72); j++) for (let i = 0; i < 3; i++) { box(p, 0.5, 0.44, 0.04, matte(0xf7f5ee), x - 0.68 + i * 0.68, 0.72 + j * 0.72, -0.09, 0.012); box(p, 0.42, 0.36, 0.03, paint((i + j) % 3 ? 0x7fa8c4 : 0xffdc8a, { roughness: 0.15 }), x - 0.68 + i * 0.68, 0.72 + j * 0.72, -0.065, 0.008); } };
  apt(3.0, 4.6, 0xe6c9a4); apt(5.5, 3.9, 0xc9d2cc);
  duct(p, [[-4.3, 0.7, 0.4], [-4.3, 0.28, 1.4], [2.3, 0.28, 1.4], [2.3, 0.28, 0.2], [2.3, 0.8, 0.1]], 0.16, paint(0xd8452f), { bend: 0.3 });
  duct(p, [[3.7, 0.8, 0.1], [3.7, 0.28, 0.2], [3.7, 0.28, 2.1], [-4.9, 0.28, 2.1], [-4.9, 0.28, 0.4], [-4.9, 0.7, 0.3]], 0.16, paint(0x2f7fd0), { bend: 0.3 });
  const t = pylon(p, 0.3, -1.3, 4.2);
  for (let k = 0; k < 3; k++) { tube(p, [[-2.75, 1.95, -0.1 - k * 0.1], [-1.8, 3.5, -0.6], t[[0, 2, 1][k]]], 0.024, matte(0x2a2f36), { n: 40 }); tube(p, [t[[0, 2, 1][k]], [1.2, 3.0 - k * 0.15, -0.9], [1.9 + 0.05, 3.3 - k * 0.15, -0.6]], 0.024, matte(0x2a2f36), { n: 40 }); }
  for (const x of [-7.0 + 0.4, 6.8]) tree(p, x, 0, 1.6, 0.6, 0);
  return { turbine: [-4.6, 2.05, 0.3], generator: [-2.75, 2.05, 0.4], plant: [-3.9, 3.3, 0.9], chimney: [-6.0, 4.8, -2], hot: [-0.8, 0.45, 1.4], cold: [-0.8, 0.45, 2.1], homes: [3.0, 4.8, -0.2], power: [0.3, 4.2, -1.3] };
}
// ── 이중창 단면: 유리 두 장 사이의 갇힌 기체
export function windowCut(p) {
  box(p, 7.4, 0.3, 4.6, matte(0xc4bfb4), 0, -0.45, 0, 0.05);
  const wall = matte(0xd8b48a), frame = paint(0xf4f4f0, { roughness: 0.35 });
  box(p, 1.4, 1.25, 3.2, wall, 0, 0.33, -0.2, 0.04); for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) box(p, 0.012, 0.27, 0.42, matte([0xb4654a, 0xa85a42, 0xc07256][floor(seed(i * 5 + j) * 3)]), 0.71, -0.13 + j * 0.31, -1.62 + i * 0.47 + (j % 2) * 0.12, 0.004);
  box(p, 1.75, 0.16, 3.45, matte(0x9aa0a6), 0, 1.04, -0.15, 0.04);
  // 창틀(잘린 면에 속의 칸이 보인다)
  for (const y of [1.35, 5.45]) { box(p, 1.0, 0.45, 2.9, frame, 0, y, -0.25, 0.06); for (const x of [-0.24, 0.24]) box(p, 0.28, 0.22, 0.03, matte(0x6e7884), x, y, 1.21, 0.02); }
  box(p, 1.0, 4.55, 0.4, frame, 0, 3.4, -1.55, 0.06);
  for (const x of [-0.27, 0.27]) pane(p, 0.1, 3.65, 2.55, x, 3.4, -0.08, 0x9fd8ee, 0.42);
  for (const x of [-0.27, 0.27]) { for (const y of [1.6, 5.2]) line(p, [x, y, 1.2], [x, y, -1.35], matte(0x3f8fb0), 0.05); line(p, [x, 1.6, 1.2], [x, 5.2, 1.2], matte(0x3f8fb0), 0.05); }
  for (const y of [1.66, 5.14]) box(p, 0.44, 0.14, 2.55, metal(0x9aa4b0), 0, y, -0.08, 0.02);
  return { paneIn: [0.33, 3.9, 1.2], paneOut: [-0.33, 3.9, 1.2], gap: [0, 3.0, 1.2], frame: [0, 5.45, 1.25], spacer: [0, 1.66, 1.2], inside: [2.6, 3.2, 0], outside: [-2.6, 3.2, 0], wall: [0.7, 0.4, 1.0] };
}

// ── 햇빛에서 시작하는 에너지: 식물, 증발·구름·비·산 위 호수, 데워진 땅의 공기
export function sunFlow(p) {
  const mount = (x, z) => 3.0 * exp(-pow((x - 4.6) / 2.0, 2) - pow((z + 1.4) / 2.0, 2));
  const lake = (x, z) => exp(-pow((x - 4.0) / 0.95, 2) - pow((z + 0.6) / 0.75, 2));
  const h = (x, z) => { const m = mount(x, z), bowl = lake(x, z); return 0.05 * fbm(x * 1.2, z * 1.2) + mix(m, 1.75, min(1, bowl * 1.6)) * (m > 0.05 ? 1 : 0) - 0.3 * min(1, bowl * 1.8) - 0.9 * ss(1.2, 2.4, z + 0.3 * fbm(x, z)) * ss(-0.6, 0.8, x); };
  land(p, { w: 14, d: 8.4, n: 360, h, base: -1.3,
    color: (x, z, y) => { const dry = ss(-2.3, -1.6, x + 0.5 * fbm(z, x)) * ss(1.9, 1.2, x + 0.5 * fbm(z * 1.3, 2)); let c = C(0x86ad52).lerp(C(0x5f8a38), cl(0.5 + 2 * fbm(x * 1.2, z * 1.2))); c.lerp(C(0xcaa368).multiplyScalar(0.9 + 0.2 * noise(x * 8, z * 8)), dry); if (mount(x, z) > 1.7) c.lerp(C(0x8a8076), ss(2.1, 2.7, y)); if (y < -0.1) c.set(0xc9b084); return c; },
    water: (x, z) => x > -0.4 && z > 0.6 ? -0.18 : lake(x, z) > 0.34 ? 1.72 : -9 });
  // 식물: 큰 잎 포기와 나무
  tree(p, -5.6, 0, -1.8, 1.7, 0);
  const leafy = grp(p, -4.0, 0, 1.3); leafy.scale.setScalar(1.55); pipe2(leafy);
  grass(p, [-6.8, -2.4, -3.8, 3.8], { n: 900, size: 0.13, h });
  for (let i = 0; i < 46; i++) { const x = 2.0 + 4.8 * seed(i * 1.7), z = -4.0 + 4.6 * seed(i * 2.9), y = h(x, z); if (lake(x, z) > 0.2 || y > 2.3 || y < -0.05) continue; tree(p, x, y - 0.05, z, 0.32 + 0.22 * seed(i), 1); }
  // 데워진 땅: 아지랑이
  for (let i = 0; i < 7; i++) { const x = -1.5 + i * 0.48, z = -0.9 + 1.4 * seed(i * 3); const m = tube(p, N(26, k => [x + 0.1 * sin(k * 0.7), 0.15 + k * 0.05, z]), 0.022, new THREE.MeshBasicMaterial({ color: 0xff9a4a, transparent: true, opacity: 0.55, depthWrite: false }), { n: 60 }); m.userData.noShadow = true; }
  // 해
  const sun = grp(p, -1.6, 5.7, -2.6); ball(sun, 0, 0, 0, 0.62, 0.62, 0.62, new THREE.MeshBasicMaterial({ color: 0xffc62a, toneMapped: false }), 40); ball(sun, -0.1, 0.1, 0.35, 0.34, 0.34, 0.34, new THREE.MeshBasicMaterial({ color: 0xffe47a, toneMapped: false }), 32); glowSprite(p, -1.6, 5.7, -1.9, 3.2, '255,190,40', 0.75);
  // 바다 위의 김, 구름, 산에 내리는 비
  for (let i = 0; i < 5; i++) { const x = 0.6 + i * 0.55, z = 2.3 + 0.9 * seed(i); const m = tube(p, N(22, k => [x + 0.09 * sin(k * 0.75), -0.05 + k * 0.055, z]), 0.024, new THREE.MeshBasicMaterial({ color: 0x8fc8ea, transparent: true, opacity: 0.8, depthWrite: false }), { n: 50 }); m.userData.noShadow = true; }
  cloudAt(p, 'cu', 1.8, 3.9, 0.2, 2.6, { sd: 4 });
  cloudAt(p, 'cu', 4.4, 4.7, -0.9, 3.4, { sd: 6, o: { lit: [0.86, 0.88, 0.92], shade: [0.62, 0.67, 0.76], dark: [0.42, 0.47, 0.57] } }); rainSheet(p, 4.3, 3.6, -0.7, 2.6, 2.4, { n: 150, col: '70,100,150', a: 0.8, veil: 0.1 });
  return { sun: [-1.6, 5.7, -2.6], ray: [-2.8, 3.8, -1], plant: [-4.0, 2.5, 1.3], leaf: [-3.0, 2.0, 1.6], land: [-0.2, 0.1, 0.6], air: [-0.2, 1.7, -0.3], sea: [2.6, -0.18, 3.4], vapor: [1.7, 0.9, 2.6], cloud: [1.8, 4.6, 0.2], rain: [4.3, 3.4, -0.6], lake: [4.0, 1.75, -0.4], mountain: [5.6, 2.7, -1.6] };
}
// 넓은 잎 식물
function pipe2(g) {
  const stemM = matte(0x4f7f30); tube(g, [[0, 0, 0], [0.03, 0.7, 0], [0, 1.45, 0.02]], 0.07, stemM, { n: 20 });
  const leafShape = new THREE.Shape(); leafShape.moveTo(0, 0); leafShape.bezierCurveTo(0.2, 0.36, 0.68, 0.34, 1.0, 0); leafShape.bezierCurveTo(0.68, -0.34, 0.2, -0.36, 0, 0);
  [[0.45, 0.2, 0.35, 1.0], [0.7, 3.3, 0.3, 0.95], [1.0, 1.7, 0.45, 0.85], [1.2, 4.9, 0.4, 0.8], [1.4, 0.7, 0.75, 0.65], [1.42, 3.9, 0.7, 0.6]].forEach(([y, an, tilt, s], i) => { const h = grp(g, 0, y, 0); h.rotation.y = an; const q = grp(h); q.rotation.z = tilt; const geo = new THREE.ShapeGeometry(leafShape, 20), a = geo.attributes.position; for (let k = 0; k < a.count; k++) { const x = a.getX(k), yy = a.getY(k); a.setXYZ(k, x, 0.22 * abs(yy) - 0.2 * x * x + 0.1 * x, yy); } geo.computeVertexNormals(); const m = mesh(q, geo, matte([0x6fa83a, 0x5c9632, 0x7fb844][i % 3], { side: THREE.DoubleSide, roughness: 0.6 }), 0, 0, 0); m.scale.setScalar(s * 1.15); tube(q, [[0, 0.01, 0], [0.5 * s, 0.05 * s, 0], [1.0 * s, -0.11 * s, 0]], 0.018, matte(0xa8c86a), { n: 16 }); });
}

// ── 석탄이 생기는 과정: 1 늪의 식물 → 2 땅속에 묻힘 → 3 석탄·석유
export function coalStage(p, k) {
  const D = 4.4, zf = D / 2, zb = -D / 2;
  const slabL = (y0, y1, hex, wav = 0.12, sd = 1) => { const pts = [[-5, y0], [5, y0]]; for (let i = 20; i >= 0; i--) { const x = -5 + i / 2; pts.push([x, y1 + wav * sin(x * 0.9 + sd) * 0.7 + wav * fbm(x, sd)]); } prism(p, pts, zb, zf, matte(hex, { roughness: 1 })); for (let i = 0; i < 40; i++) pebble(p, -4.8 + 9.6 * seed(i * 1.7 + sd), y0 + (y1 - y0 - 0.2) * seed(i * 2.3 + sd) + 0.05, zf, 0.03 + 0.06 * seed(i + sd) ** 2, C(hex).multiplyScalar(seed(i) > 0.5 ? 1.35 : 0.75).getHex()); };
  const debris = (y, n, spread, col) => { for (let i = 0; i < n; i++) { const x = -4.7 + 9.4 * seed(i * 3.1), yy = y + spread * (seed(i * 5.7) - 0.5); const g = grp(p, x, yy, zf + 0.02); g.rotation.z = (seed(i) - 0.5) * 0.7; const len = 0.3 + 0.7 * seed(i * 2); box(g, len, 0.05 + 0.04 * seed(i * 4), 0.04, matte(col[i % col.length]), 0, 0, 0, 0.015); if (i % 3 === 0) for (let j = -2; j <= 2; j++) line(g, [j * len * 0.18, 0.02, 0.03], [j * len * 0.18 + 0.08, 0.12, 0.03], matte(col[(i + 1) % col.length]), 0.014); } };
  if (k === 1) {
    const h = (x, z) => -0.05 + 0.3 * fbm(x * 0.8, z * 0.8) + 0.12 * fbm(x * 2, z * 2);
    land(p, { w: 10, d: D, n: 280, h, base: -1.9, layers: [0x7a6248, 0x6a543e, 0x8a7254], color: (x, z, y) => C(0x5a5a34).lerp(C(0x6f8a3c), ss(-0.02, 0.12, y)).multiplyScalar(0.85 + 0.3 * noise(x * 7, z * 7)) });
    const mire = box(p, 9.98, 0.3, D - 0.02, new THREE.MeshPhysicalMaterial({ color: 0x4c6b3e, transparent: true, opacity: 0.72, roughness: 0.06, clearcoat: 1, depthWrite: false }), 0, -0.18, 0, 0.005); mire.userData.noShadow = true; mire.material.userData.plain = true; mire.renderOrder = 3;
    for (const [x, z, s, sd] of [[-4.0, -1.2, 1.35, 1], [-2.3, -1.6, 1.0, 2], [0.4, -1.3, 1.5, 3], [2.8, -1.5, 1.15, 4], [4.2, 0.2, 0.9, 5]]) lepido(p, x, h(x, z) - 0.05, z, s, { seedN: sd });
    for (const [x, z, s, sd] of [[-3.3, 0.7, 1.0, 1], [-1.3, -0.3, 0.85, 2], [1.8, 0.2, 1.05, 3], [3.3, 1.2, 0.8, 4]]) calamite(p, x, h(x, z) - 0.05, z, s, { seedN: sd });
    const lg = grp(p, -0.3, 0.08, 1.2); lg.rotation.y = 0.35; cyl(lg, 0.16, 0.19, 2.4, matte(0x6a5238), 0, 0, 0, 16).rotation.z = H; for (let i = 0; i < 40; i++) ball(lg, -1.1 + 2.2 * seed(i), 0.15 * cos(i), 0.15 * sin(i), 0.05, 0.03, 0.04, matte(0x8a7450), 6);
    reeds(p, 4.0, 0, 1.5, { n: 26, h: 0.7, spread: 0.7, w: 0.025 }); reeds(p, -4.3, 0, 1.6, { n: 22, h: 0.6, spread: 0.6, w: 0.025 });
    debris(-0.45, 46, 0.5, [0x3f3424, 0x574326, 0x2f2a1c]);
    return { plants: [-4.0, 4.2, -1.2], reed: [1.8, 2.2, 0.2], swamp: [1.2, -0.02, 1.9], dead: [-0.3, 0.3, 1.2], layer: [1.0, -0.5, zf] };
  }
  if (k === 2) {
    slabL(-1.9, -1.1, 0x8a7254, 0.1, 3); slabL(-1.1, -0.35, 0x34281a, 0.1, 5); debris(-0.75, 120, 0.55, [0x5a4628, 0x1f1a10, 0x6a5430, 0x3a2e1c]);
    slabL(-0.35, 0.65, 0xa8895f, 0.14, 2); slabL(0.65, 1.55, 0x8f7456, 0.16, 7); slabL(1.55, 2.2, 0xbfa070, 0.1, 4);
    const top = box(p, 10, 0.06, D, water3(), 0, 2.75, 0, 0.01); top.userData.noShadow = true; top.material.userData.plain = true; const w = box(p, 10, 0.55, D - 0.02, water3(0.45), 0, 2.47, 0, 0.01); w.userData.noShadow = true; w.material.userData.plain = true;
    for (let i = 0; i < 90; i++) ball(p, -4.8 + 9.6 * seed(i * 6.1), 2.35 + 0.35 * seed(i * 8.3), zf + 0.02, 0.03, 0.022, 0.02, matte([0xd9c28c, 0xb89a6a][i % 2]), 6);
    return { water: [-3.0, 2.6, zf], sediment: [2.5, 1.1, zf], buried: [-1.0, -0.75, zf], top: [0, 2.75, 0], press: [0, 3.3, 0] };
  }
  slabL(-2.6, -1.9, 0x6a5640, 0.1, 3);
  // 석유와 가스가 모인 둥근 지층(배사)
  const arch = (x, y) => y + 1.15 * exp(-pow((x - 1.9) / 1.6, 2));
  const band = (y0, y1, hex, sd) => { const pts = []; for (let i = 0; i <= 40; i++) { const x = -5 + i / 4; pts.push([x, y0 === null ? -2.0 : arch(x, y0)]); } for (let i = 40; i >= 0; i--) { const x = -5 + i / 4; pts.push([x, arch(x, y1) + 0.03 * fbm(x * 2, sd)]); } prism(p, pts, zb, zf - 0.001 * sd, matte(hex, { roughness: 1 })); };
  band(null, -1.25, 0x7a634a, 1); band(-1.25, -0.75, 0xc9a86a, 2); band(-0.75, -0.3, 0x6a6058, 3); band(-0.3, 0.55, 0x9a7a56, 4); band(0.55, 1.05, 0x141210, 5); band(1.05, 1.75, 0x8f7456, 6); band(1.75, 2.25, 0xbfa070, 7);
  const oil = (y0, y1, hex, z) => { const lo = [], hi = []; for (let i = 0; i <= 130; i++) { const x = 0.6 + 2.6 * i / 130, b = max(y0, arch(x, -1.25) + 0.03), t = min(y1, arch(x, -0.75) - 0.02); if (t - b > 0.004) { lo.push([x, b]); hi.unshift([x, t]); } } prism(p, lo.concat(hi), z - 0.05, z, matte(hex, { roughness: 0.3 })); };
  oil(-0.3, 0.12, 0x2b1c0e, zf + 0.03); oil(0.12, 0.5, 0xd9e8f0, zf + 0.031);
  for (let i = 0; i < 70; i++) { const x = -4.8 + 9.6 * seed(i * 2.2), y = arch(x, 0.62 + 0.36 * seed(i * 4.4)); const m = ball(p, x, y, zf + 0.01, 0.05, 0.025, 0.02, paint(0x4a4a52, { roughness: 0.2, metalness: 0.5 }), 8); m.userData.noShadow = true; }
  const g = arch; box(p, 10, 0.12, D + 0.02, matte(0x86ad52), 0, 2.3, 0, 0.02);
  for (let i = 0; i < 40; i++) { const x = -5 + i / 4; prism(p, [[x, 2.25], [x + 0.26, 2.25], [x + 0.26, arch(x + 0.25, 2.25) + 0.02], [x, arch(x, 2.25) + 0.02]], zb, zf - 0.02, matte(0xbfa070)); prism(p, [[x, arch(x, 2.25)], [x + 0.26, arch(x + 0.25, 2.25)], [x + 0.26, arch(x + 0.25, 2.25) + 0.12], [x, arch(x, 2.25) + 0.12]], zb, zf, matte(0x86ad52)); }
  // 갱도와 탑(석탄), 시추탑(석유)
  const dk = matte(0x2a2420); box(p, 0.5, 1.9, 0.04, dk, -3.0, 1.45, zf + 0.04, 0.02); box(p, 2.0, 0.4, 0.04, dk, -2.3, 0.62, zf + 0.05, 0.02);
  for (const x of [-3.0, -2.4, -1.8]) { stick(p, [x - 0.18, 0.44, zf + 0.1], [x - 0.18, 0.82, zf + 0.1], 0.035, matte(0x8a6238), 8); stick(p, [x + 0.18, 0.44, zf + 0.1], [x + 0.18, 0.82, zf + 0.1], 0.035, matte(0x8a6238), 8); stick(p, [x - 0.22, 0.82, zf + 0.1], [x + 0.22, 0.82, zf + 0.1], 0.035, matte(0x8a6238), 8); }
  box(p, 0.5, 0.26, 0.2, paint(0xd8a02c), -1.7, 0.6, zf + 0.12, 0.04); for (const x of [-1.85, -1.55]) cyl(p, 0.07, 0.07, 0.22, dk, x, 0.47, zf + 0.12, 12).rotation.x = H; for (let i = 0; i < 6; i++) rock(p, -1.88 + 0.08 * i, 0.76 + 0.03 * (i % 2), zf + 0.14, 0.07, 0x1c1a18, i, 0.9);
  const tower = (x, y, h, w) => { const m = metal(0x6f7b86, { roughness: 0.45 }); for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) stick(p, [x + sx * w, y, zf - 0.6 + sz * w], [x + sx * w * 0.25, y + h, zf - 0.6 + sz * w * 0.25], 0.04, m, 8); for (let i = 1; i <= 4; i++) { const t = i / 5, q = w * (1 - 0.75 * t); for (const s of [-1, 1]) { stick(p, [x - q, y + h * t, zf - 0.6 + s * q], [x + q, y + h * t, zf - 0.6 + s * q], 0.022, m, 6); stick(p, [x + s * q, y + h * t, zf - 0.6 - q], [x + s * q, y + h * t, zf - 0.6 + q], 0.022, m, 6); } } box(p, w * 0.8, 0.14, w * 0.8, paint(0xd8452f), x, y + h + 0.05, zf - 0.6, 0.03); };
  tower(-3.0, 2.36, 1.3, 0.45); torus(p, 0.22, 0.04, metal(0x4a525c), -3.0, 3.85, zf - 0.6);
  const ty = arch(1.9, 2.25) + 0.12; tower(1.9, ty, 1.7, 0.5); stick(p, [1.9, ty + 1.6, zf - 0.6], [1.9, ty, zf - 0.6], 0.04, metal(0x4a525c), 8); stick(p, [1.9, ty + 0.1, zf + 0.06], [1.9, 0.1, zf + 0.06], 0.045, metal(0x9aa4b0), 10); stick(p, [1.9, ty + 0.05, zf - 0.6], [1.9, ty + 0.05, zf + 0.06], 0.045, metal(0x9aa4b0), 10);
  tree(p, -4.4, 2.36, -0.6, 0.7, 0); tree(p, 4.3, 2.36 + 0.1, -0.8, 0.7, 1);
  return { coal: [-3.9, arch(-3.9, 0.8), zf], oil: [1.9, -0.1 + 0.15, zf], gas: [1.9, 0.32, zf], rock: [1.9, arch(1.9, 0.8), zf], mine: [-3.0, 3.8, zf - 0.6], tunnel: [-2.3, 0.62, zf], derrick: [1.9, ty + 1.7, zf - 0.6] };
}
function water3(o = 0.7) { return new THREE.MeshPhysicalMaterial({ color: 0x3f9fd2, roughness: 0.08, transparent: true, opacity: o, clearcoat: 1, depthWrite: false }); }
