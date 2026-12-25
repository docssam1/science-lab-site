// 6-1 1단원 「산과 염기」 교재 그림에 새로 필요한 3D 부품: 시험관, 홈판, 리트머스 종이, 붉은 양배추, 제비꽃, 돌탑, 생활 물건.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh } from './parts.js';
import { beaker, pool, ball, seed, bubbles } from './parts-water.js';
import { N, tr, od, hush, hoop, vessel } from './parts-gas.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;

// 지시약 색. 붉은 양배추: 센 산성 → 센 염기성
export const CAB = [0xd8204f, 0xc04a96, 0x7a44a0, 0x3d5fbd, 0x2f9a78, 0xcdbb1e];
export const PINK = 0xe0357f, CLEAR = 0xd9ecf2;
export const LIT = { blue: 0x5873c4, red: 0xdb5c64 };

// 리트머스 종이 한 장(눕힘). wet: 젖은 끝의 색
export function strip(p, x, y, z, c, { wet = null, len = 2.4, w = 0.46, rot = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = rot;
  box(g, w, 0.035, len, matte(c, { roughness: 0.9 }), 0, 0, 0, 0.008);
  if (wet !== null) { box(g, w + 0.004, 0.04, len * 0.42, matte(wet, { roughness: 0.45 }), 0, 0.002, len * 0.29, 0.008); }
  return g;
}
// 흰 판(받침)
export const tile = (p, w, d, x = 0, z = 0, c = 0xf6f3ea) => box(p, w, 0.16, d, paint(c, { roughness: 0.25 }), x, 0.08, z, 0.07);
// 액체 한 방울이 고인 모습
export const puddle = (p, x, y, z, r, c, o = 0.8) => { const m = od(ball(p, x, y, z, r, r * 0.22, r, tr(c, o)), 4); m.userData.noShadow = true; return m; };

// 시험관. color가 null이면 빈 관
export function testTube(p, x, y, z, { color = CLEAR, level = 1.5, h = 2.8, r = 0.34, opacity = 0.82 } = {}) {
  const g = grp(p, x, y, z), prof = [[0.001, 0], [r * 0.55, 0.05], [r * 0.9, 0.18], [r, 0.4], [r, h], [r + 0.06, h + 0.06]];
  if (color !== null) {
    const q = r - 0.035; od(lathe(g, [[0.001, 0.04], [q * 0.55, 0.09], [q * 0.9, 0.2], [q, 0.42], [q, level], [0.001, level]], tr(color, opacity, { side: THREE.DoubleSide })), 2);
    od(cyl(g, q, q, 0.012, tr(color, 0.95), 0, level, 0), 3);
  }
  od(lathe(g, prof, tr(0xb9dcea, 0.2, { side: THREE.DoubleSide })), 6);
  for (const k of [-1, 1]) od(tube(g, prof.map(q => [k * q[0], q[1], 0]), 0.016, tr(0x7fb0c5, 0.75), { curve: 'catmullrom', n: 80 }), 7);
  od(hoop(g, 0, h + 0.06, 0, r + 0.06, 0.028, tr(0x7fb0c5, 0.95)), 8);
  return g;
}
// 시험관대(나무). 돌려주는 값: 관마다 x 자리
export function rack(p, n, { gap = 1.05, z = 0 } = {}) {
  const w = n * gap + 0.35, wood = matte(0xd3a368, { roughness: 0.55 }), dk = matte(0xb47f45);
  box(p, w, 0.2, 1.15, wood, 0, 0.1, z, 0.05);
  for (const k of [-1, 1]) box(p, 0.16, 1.55, 0.9, dk, k * (w / 2 - 0.1), 0.95, z, 0.04);
  box(p, w, 0.14, 0.2, wood, 0, 1.55, z - 0.48, 0.04); box(p, w, 0.14, 0.14, wood, 0, 1.55, z + 0.46, 0.04);
  return N(n, i => (i - (n - 1) / 2) * gap);
}
// 홈판(여러 칸 접시). colors는 왼쪽 위부터
export function wells(p, colors, { cols = 4, gap = 1.15, r = 0.44 } = {}) {
  const rows = Math.ceil(colors.length / cols), w = cols * gap + 0.3, d = rows * gap + 0.3;
  box(p, w, 0.34, d, paint(0xf7f5ee, { roughness: 0.2 }), 0, 0.17, 0, 0.12);
  return colors.map((c, i) => { const x = (i % cols - (cols - 1) / 2) * gap, z = (Math.floor(i / cols) - (rows - 1) / 2) * gap;
    cyl(p, r + 0.05, r + 0.05, 0.02, matte(0xd8d4c8), x, 0.345, z);
    od(cyl(p, r, r, 0.025, tr(c, c === CLEAR ? 0.45 : 0.95), x, 0.362, z), 3); hoop(p, x, 0.37, z, r + 0.04, 0.035, paint(0xffffff));
    return [x, 0.4, z]; });
}

// 붉은 양배추: 겹겹 잎과 흰 잎맥
export function cabbage(p, x, z, s = 1, { half = false } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  const skin = matte(0x6d2a6e, { roughness: 0.6 }), vein = matte(0xcfa6cc, { roughness: 0.6 });
  if (half) {
    const m = mesh(g, new THREE.SphereGeometry(1, 56, 36, 0, PI * 2, 0, PI / 2), skin, 0, 0.02, 0); m.scale.set(1.05, 0.9, 1.05);
    const face = cyl(g, 1.04, 1.04, 0.07, matte(0xd9c2dc), 0, 0.05, 0); m.rotation.x = -H; face.rotation.x = H; m.position.set(0, 1.05, 0); face.position.set(0, 1.05, 0.02);
    for (let k = 0; k < 8; k++) { const R = 0.96 - k * 0.11; const pts = N(41, i => { const a = i / 40 * 2 * PI, q = R * (1 + 0.07 * sin(a * (5 + k) + k)); return [q * cos(a), 1.05 + q * sin(a) * 0.9 - (k * 0.02), 0.08]; }); tube(g, pts, 0.042, matte(k % 2 ? 0x8d3f8a : 0x5f1f62), { n: 120 }); }
    for (let k = 0; k < 5; k++) { const a = -H + (k - 2) * 0.55; line(g, [0, 0.25, 0.11], [0.7 * cos(a), 1.05 - 0.75 * sin(a), 0.11], vein, 0.03); }
    return g;
  }
  ball(g, 0, 0.95, 0, 1, 0.95, 1, skin);
  for (let k = 0; k < 6; k++) { const a = k * PI / 3 + 0.3; const leafG = mesh(g, new THREE.SphereGeometry(1.06, 36, 24, -0.55, 1.1, PI * 0.28, PI * 0.56), matte(k % 2 ? 0x7c3479 : 0x5f235f, { side: THREE.DoubleSide, roughness: 0.55 }), 0, 0.95, 0); leafG.rotation.y = a;
    const pts = N(9, i => { const t = PI * 0.82 - i / 8 * PI * 0.5; return [sin(t) * sin(a + H) * 1.08, 0.95 + cos(t) * 1.02, sin(t) * cos(a + H) * 1.08]; }); tube(g, pts, 0.028, vein); for (const sd of [-1, 1]) for (const i of [2, 4, 6]) { const q = pts[i], t = PI * 0.82 - (i + 1.6) / 8 * PI * 0.5, b = a + H + sd * 0.34; tube(g, [q, [sin(t) * sin(b) * 1.085, 0.95 + cos(t) * 1.02, sin(t) * cos(b) * 1.085]], 0.012, vein, { n: 8 }); } }
  const wrap = mesh(g, new THREE.SphereGeometry(1.14, 48, 24, 0, PI * 2, PI * 0.66, PI * 0.2), matte(0x74407a, { side: THREE.DoubleSide }), 0, 0.95, 0); wrap.userData.k = 1;
  return g;
}
// 잘게 썬 양배추 조각 더미
export function shreds(p, x, y, z, r = 0.8, n = 90) {
  for (let i = 0; i < n; i++) { const a = i * 2.39996, k = r * Math.sqrt(seed(i + 1)), px = x + k * cos(a), pz = z + k * sin(a), py = y + seed(i + 9) * 0.32 * (1 - k / r), b = seed(i + 4) * PI;
    const d = [cos(b) * 0.17, (seed(i + 2) - 0.5) * 0.1, sin(b) * 0.17];
    tube(p, [[px - d[0], py - d[1], pz - d[2]], [px, py + 0.07, pz], [px + d[0], py + d[1], pz + d[2]]], 0.028, matte(i % 4 ? 0x772e78 : 0xd8bbd4), { n: 8 }); }
}
// 알(달걀) 껍데기 조각
export function shellPiece(p, x, y, z, { s = 1, rot = [0, 0, 0], color = 0xe9c9a0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot);
  const m = mesh(g, new THREE.SphereGeometry(0.5 * s, 36, 18, 0, 2.1, 0.45, 1.2), paint(color, { side: THREE.DoubleSide, roughness: 0.55, clearcoat: 0.2 }));
  m.position.set(-0.3 * s, 0, -0.2 * s);
  return g;
}
// 대리석 조각(흰 돌)
export function marble(p, x, y, z, s = 0.45, k = 1) {
  const geo = new THREE.IcosahedronGeometry(s, 0), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), q = 1 + 0.35 * sin(X * 11 + k) * cos(Z * 9 + Y * 7); a.setXYZ(i, X * q, Y * q * 0.75, Z * q); }
  geo.computeVertexNormals();
  const m = mesh(p, geo, new THREE.MeshStandardMaterial({ color: 0xe9e6de, roughness: 0.42, flatShading: true }), x, y, z); m.rotation.y = k;
  for (let i = 0; i < 3; i++) line(p, [x - s * 0.6, y + s * (0.3 - i * 0.28), z + s * 0.86], [x + s * 0.5, y + s * (0.12 - i * 0.2), z + s * 0.9], matte(0xaaa69c), 0.01);
  return m;
}
// 거품 방울(고체에서 나오는 기포)
export function fizz(p, x, y0, y1, z, { n = 40, w = 0.5, s = 0.06 } = {}) {
  for (let i = 0; i < n; i++) { const f = seed(i * 3 + 2), y = y0 + (y1 - y0) * f, bx = x + (seed(i) - 0.5) * w * (1 + f), bz = z + 0.15 + (seed(i + 8) - 0.5) * w, r = s * (0.55 + seed(i + 5));
    hush(od(ball(p, bx, y, bz, r, r, r, tr(0xffffff, 0.42)), 5)); hush(od(torus(p, r, 0.009, tr(0x5d93ad, 0.85), bx, y, bz), 6)); }
}
// 두부 모, 삶은 달걀흰자 조각. soft면 모서리가 뭉개지고 부스러기가 떨어진다
export function curd(p, x, y, z, { color = 0xf4edd4, soft = false, egg = false } = {}) {
  const g = grp(p, x, y, z), m = new THREE.MeshPhysicalMaterial({ color, roughness: egg ? 0.22 : 0.7, clearcoat: egg ? 0.8 : 0.1, emissive: color, emissiveIntensity: 0.14 });
  if (egg) { const e = mesh(g, new THREE.SphereGeometry(0.55, 40, 24, 0, PI * 2, 0, PI * 0.62), m, 0, 0, 0); e.scale.set(1.05, soft ? 0.66 : 0.9, soft ? 0.95 : 0.8); e.material.side = THREE.DoubleSide; e.rotation.x = 0.28; }
  else { const b = box(g, soft ? 0.95 : 1.05, soft ? 0.55 : 0.68, 0.85, m, 0, 0, 0, soft ? 0.24 : 0.06); b.rotation.y = 0.4;
    for (let i = 0; i < 22; i++) { const a = i * 2.4; ball(g, 0.42 * cos(a) * seed(i), 0.33 * (soft ? 0.8 : 1.03), 0.34 * sin(a) * seed(i + 3), 0.022, 0.012, 0.022, matte(0xdccfa6)); } }
  if (soft) { g.children[0].geometry = g.children[0].geometry.clone(); const G = g.children[0].geometry, at = G.attributes.position; for (let i = 0; i < at.count; i++) { const x = at.getX(i), y = at.getY(i), z = at.getZ(i), k = 1 + 0.09 * sin(x * 11 + 1) * sin(y * 13 + 2) * sin(z * 9) + 0.04 * sin(x * 23) * sin(z * 19 + y * 17); at.setXYZ(i, x * k, y * k, z * k); } G.computeVertexNormals();
    for (let i = 0; i < 14; i++) { const a = i * 2.39996, k = 0.45 + 0.3 * seed(i + 9); ball(g, k * cos(a), -0.29, k * sin(a) * 0.8, 0.09 + 0.07 * seed(i), 0.035, 0.08, m); } }
  if (soft) for (let i = 0; i < 46; i++) { const a = i * 2.39996, k = 0.55 + 0.32 * seed(i + 2); ball(g, k * cos(a), -0.28 + seed(i + 7) * 0.75, k * sin(a) * 0.8, 0.035 + 0.04 * seed(i), 0.03, 0.035, new THREE.MeshStandardMaterial({ color: 0xfbf6e4, emissive: 0x777260, transparent: true, opacity: 0.85 })); }
  return g;
}
// 뿌연 기운
export function cloudy(p, r, y0, y1, o = 0.16) { od(cyl(p, r, r, y1 - y0, tr(0xfbf8ea, o), 0, (y0 + y1) / 2, 0), 4); }

// 제비꽃
export function violet(p, x, y, z, s = 1, { color = 0x6b45b8, turn = 0, tilt = 0.5 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(tilt, turn, 0, 'YXZ');
  [[0, 0.36, 1], [-0.34, 0.14, 0.92], [0.34, 0.14, 0.92], [-0.2, -0.27, 0.86], [0.2, -0.27, 0.86]].forEach(([px, py, k], i) => { const m = ball(g, px, py, i * 0.006, 0.24 * k, 0.27 * k, 0.055, matte(color, { roughness: 0.5 })); m.rotation.z = -px * 1.6; });
  for (const a of [-1, 0, 1]) line(g, [0, -0.02, 0.07], [a * 0.17, -0.28, 0.07], matte(0xe9defa), 0.013);
  ball(g, 0, 0.0, 0.08, 0.09, 0.09, 0.06, matte(0xf1c232)); ball(g, 0, 0.0, 0.13, 0.035, 0.035, 0.03, matte(0xd9721e));
  return g;
}
export function stemFlower(p, a, b, o = {}) { tube(p, [a, [(a[0] + b[0]) / 2 + 0.06, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b], 0.035, matte(0x4a7b35)); return violet(p, b[0], b[1], b[2] + 0.05, o.s ?? 1, o); }

// 10층 돌탑(대리석). 아래 3층은 십자 모양, 위 7층은 네모 모양
export function pagoda(p, x, z, s = 1, { color = 0xe6e2d8 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  const st = matte(color, { roughness: 0.55 }), rf = matte(0xcfc9bb, { roughness: 0.6 }), dk = matte(0xaaa393);
  const cross = (w, h, y, m) => { box(g, w, h, w * 0.62, m, 0, y + h / 2, 0, 0.015); box(g, w * 0.62, h, w, m, 0, y + h / 2, 0, 0.015); return y + h; };
  let y = 0; for (const w of [3.3, 2.95, 2.6]) { y = cross(w, 0.08, y, rf); y = cross(w - 0.14, 0.26, y, st); for (let i = -2; i <= 2; i++) box(g, 0.16, 0.14, 0.02, dk, i * w * 0.11, y - 0.13, (w - 0.14) / 2 + 0.005, 0.004); }
  y = cross(2.55, 0.08, y, rf);
  for (let f = 0; f < 3; f++) { const w = 2.0 - f * 0.17; y = cross(w, 0.46, y, st); for (let i = -1; i <= 1; i++) box(g, 0.17, 0.28, 0.02, dk, i * w * 0.18, y - 0.22, w / 2 + 0.005, 0.004); y = cross(w + 0.22, 0.07, y, dk); y = cross(w + 0.5, 0.09, y, rf); y = cross(w + 0.14, 0.07, y, st); }
  for (let f = 0; f < 7; f++) { const w = 1.12 - f * 0.085, h = 0.3 - f * 0.012; box(g, w, h, w, st, 0, y + h / 2, 0, 0.012); y += h; for (let i = -1; i <= 1; i++) box(g, 0.1, h * 0.55, 0.02, dk, i * w * 0.27, y - h / 2, w / 2 + 0.005, 0.003);
    const roof = mesh(g, new THREE.CylinderGeometry((w + 0.08) * 0.707, (w + 0.46) * 0.707, 0.13, 4), rf, 0, y + 0.065, 0); roof.rotation.y = PI / 4; y += 0.13; box(g, w * 0.8, 0.05, w * 0.8, st, 0, y + 0.025, 0, 0.008); y += 0.05; }
  cyl(g, 0.16, 0.22, 0.12, rf, 0, y + 0.06, 0); ball(g, 0, y + 0.22, 0, 0.15, 0.13, 0.15, st); cyl(g, 0.05, 0.07, 0.24, rf, 0, y + 0.42, 0); ball(g, 0, y + 0.6, 0, 0.09, 0.09, 0.09, st);
  return y + 0.7;
}
// 유리 보호각
export function shelter(p, x, z, { w = 4.4, h = 8.6 } = {}) {
  const g = grp(p, x, 0, z), fr = metal(0x55636a, { roughness: 0.4 }), gl = tr(0xbfe3ee, 0.13, { side: THREE.DoubleSide }), d = w;
  const bar = (a, b, r = 0.05) => line(g, a, b, fr, r);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) bar([sx * w / 2, 0, sz * d / 2], [sx * w / 2, h, sz * d / 2], 0.06);
  for (const yy of [0.12, h * 0.25, h * 0.5, h * 0.75, h]) for (const s of [-1, 1]) { bar([-w / 2, yy, s * d / 2], [w / 2, yy, s * d / 2], 0.025); bar([s * w / 2, yy, -d / 2], [s * w / 2, yy, d / 2], 0.025); }
  for (const s of [-1, 1]) { bar([s * w / 6, 0, d / 2], [s * w / 6, h, d / 2], 0.025); od(box(g, 0.02, h, d, gl, s * w / 2, h / 2, 0, 0.005), 8); od(box(g, w, h, 0.02, gl, 0, h / 2, s * d / 2, 0.005), 8); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) bar([sx * w / 2, h, sz * d / 2], [0, h + 1.1, 0], 0.035);
  const roof = mesh(g, new THREE.ConeGeometry(w * 0.707, 1.1, 4, 1, true), gl, 0, h + 0.55, 0); roof.rotation.y = PI / 4; od(roof, 9);
  return g;
}

// 분무기
export function spray(p, x, z, { color = 0x57b6e6, s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const k = paint(0x2f6b4a), w = paint(0xf4f1ea);
  od(cyl(g, 0.6, 0.6, 1.5, tr(color, 0.72), 0, 0.82, 0), 2); od(lathe(g, [[0, 0.02], [0.62, 0.02], [0.68, 0.12], [0.68, 1.75], [0.5, 2.05], [0.24, 2.2], [0.24, 2.45]], tr(0xbfe0ee, 0.3, { side: THREE.DoubleSide })), 5);
  for (const q of [-1, 1]) od(line(g, [q * 0.68, 0.12, 0], [q * 0.68, 1.75, 0], tr(0x6fa9c2, 0.8), 0.022), 6);
  od(mesh(g, new THREE.CylinderGeometry(0.695, 0.695, 0.72, 40, 1, true, -0.9, 1.8), matte(0xfffdf6), 0, 0.95, 0), 7);
  cyl(g, 0.29, 0.29, 0.22, k, 0, 2.52, 0); box(g, 0.42, 0.44, 0.42, w, 0, 2.85, 0, 0.1); box(g, 1.2, 0.3, 0.36, w, 0.3, 3.18, 0, 0.12); cyl(g, 0.1, 0.13, 0.24, k, 1.0, 3.18, 0).rotation.z = -H;
  tube(g, [[0.28, 2.98, 0], [0.5, 2.7, 0], [0.62, 2.3, 0]], 0.08, k); line(g, [0, 0.15, 0], [0, 2.5, 0], tr(0xffffff, 0.8), 0.028);
  return g;
}
// 뚜껑 있는 병(불투명). neck: 목이 굽은 세제 통
export function flask(p, x, z, { color = 0x2f6fae, cap = 0xd9a441, bent = false, s = 1, label = 0xfffdf6 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const m = paint(color, { roughness: 0.25, clearcoat: 1 });
  lathe(g, [[0, 0], [0.62, 0], [0.72, 0.12], [0.72, 1.7], [0.6, 2.05], [0.3, 2.3], [0.26, 2.55], [0, 2.55]], m).scale.z = 0.72;
  mesh(g, new THREE.CylinderGeometry(0.735, 0.735, 0.9, 40, 1, true, -0.85, 1.7), matte(label), 0, 0.95, 0).scale.z = 0.72;
  if (bent) { tube(g, [[0, 2.45, 0], [0.02, 2.82, 0], [0.34, 3.12, 0]], 0.22, m, { n: 30 }); const c = cyl(g, 0.17, 0.2, 0.3, paint(cap), 0.47, 3.23, 0); c.rotation.z = -0.83; }
  else cyl(g, 0.3, 0.3, 0.34, paint(cap), 0, 2.72, 0);
  return g;
}
// 좌변기
export function toilet(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const w = paint(0xfbfaf6, { roughness: 0.12, clearcoat: 1 });
  lathe(g, [[0, 0], [0.55, 0], [0.5, 0.25], [0.42, 0.7], [0.75, 1.0], [1.0, 1.5], [1.05, 1.62], [0.86, 1.62], [0.62, 1.25], [0, 1.1]], w).scale.z = 1.12;
  const rim = torus(g, 0.96, 0.13, w, 0, 1.64, 0); rim.rotation.x = H; rim.scale.set(1, 1.12, 0.8);
  od(cyl(g, 0.68, 0.68, 0.02, tr(0x7cc4e6, 0.85), 0, 1.33, 0), 3).scale.z = 1.12;
  box(g, 2.1, 1.6, 0.7, w, 0, 2.35, -1.3, 0.16); box(g, 2.25, 0.2, 0.82, w, 0, 3.22, -1.3, 0.07); box(g, 0.9, 1.0, 0.7, w, 0, 1.1, -1.0, 0.2);
  cyl(g, 0.13, 0.13, 0.1, metal(), -0.6, 3.34, -1.3);
  return g;
}
// 보안경
export function goggles(p, x, y, z, s = 1, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const k = paint(0x2f6b4a), gl = tr(0x9fd6ea, 0.4, { side: THREE.DoubleSide });
  for (const sd of [-1, 1]) { const ring = torus(g, 0.5, 0.09, k, sd * 0.6, 0.55, 0.1 - 0.04); ring.scale.y = 0.82; ring.rotation.y = sd * 0.16; const l = mesh(g, new THREE.CircleGeometry(0.47, 40), gl, sd * 0.6, 0.55, 0.06); l.scale.y = 0.82; l.rotation.y = sd * 0.16; od(l, 4); line(g, [sd * 0.45, 0.72, 0.14], [sd * 0.76, 0.6, 0.16], tr(0xffffff, 0.85), 0.028); }
  tube(g, [[-0.14, 0.7, 0.12], [0, 0.8, 0.14], [0.14, 0.7, 0.12]], 0.07, k);
  tube(g, [[-1.08, 0.58, 0.02], [-1.28, 0.55, -0.5], [-0.8, 0.42, -1.15], [0.8, 0.42, -1.15], [1.28, 0.55, -0.5], [1.08, 0.58, 0.02]], 0.075, matte(0x3a3732), { n: 90 });
  return g;
}
// 실험용 장갑 한 짝(눕힘)
export function mitt(p, x, z, { turn = 0, color = 0x4aa3b8, flip = 1 } = {}) {
  const g = grp(p, x, 0.14, z); g.rotation.y = turn; const m = matte(color, { roughness: 0.5 });
  const palm = ball(g, 0, 0, 0, 0.5, 0.13, 0.55, m);
  [[-0.33, -0.95, 0.12], [-0.11, -1.12, 0.125], [0.12, -1.08, 0.125], [0.34, -0.86, 0.11]].forEach(([fx, fz, r]) => { tube(g, [[fx * 0.8, 0, -0.3], [fx * flip * 1.05, 0, fz]], r, m); ball(g, fx * flip * 1.05, 0, fz, r, r, r, m); });
  tube(g, [[0.3 * flip, 0, 0.1], [0.62 * flip, 0, -0.12], [0.8 * flip, 0, -0.48]], 0.14, m); ball(g, 0.8 * flip, 0, -0.48, 0.14, 0.14, 0.14, m);
  cyl(g, 0.4, 0.45, 0.8, m, 0, 0, 0.75).rotation.x = H; palm.userData.k = 1;
  const c = torus(g, 0.45, 0.05, m, 0, 0, 1.15); c.scale.y = 0.45;
  return g;
}
// 조개껍데기(부채 모양). worn이면 얇아지고 구멍이 난다
export function scallop(p, x, y, z, s = 1, { worn = false, tilt = -1.1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.x = tilt;
  const nA = 120, nR = 30, P = [], C = [], I = [], a = new THREE.Color(worn ? 0xc4764f : 0xd9825a), b = new THREE.Color(worn ? 0xe9c3a0 : 0xf6dcc0);
  for (let j = 0; j <= nR; j++) for (let i = 0; i <= nA; i++) { const u = i / nA, th = (u - 0.5) * 2.3, f = j / nR, rib = sin(u * PI * 17), R = (1.35 + 0.05 * rib * f) * f * (worn ? 1 - 0.2 * Math.max(0, sin(i * 0.33) * sin(i * 0.14 + 1)) * f * f : 1);
    P.push(R * sin(th), R * cos(th), 0.42 * sin(f * PI * 0.85) + 0.055 * rib * f); const q = a.clone().lerp(b, worn ? 0.35 + 0.35 * rib + 0.3 * seed(i * 7 + j * 3) : 0.5 + 0.5 * rib * 0.7 + 0.25 * sin(f * 15)); C.push(q.r, q.g, q.b); }
  const holes = worn ? [[0.36, 0.74, 0.2], [-0.42, 0.62, 0.17], [-0.02, 1.02, 0.14]] : [];
  for (let j = 0; j < nR; j++) for (let i = 0; i < nA; i++) { const k = j * (nA + 1) + i, cx = P[k * 3], cy = P[k * 3 + 1]; if (holes.some(([hx, hy, r]) => Math.hypot(cx - hx, cy - hy) < r)) continue; I.push(k, k + 1, k + nA + 1, k + 1, k + nA + 2, k + nA + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); geo.setIndex(I); geo.computeVertexNormals();
  mesh(g, geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: worn ? 0.75 : 0.35, clearcoat: worn ? 0 : 0.6 }));
  if (worn) { const lift = (x, y) => { const f = Math.min(1, Math.hypot(x, y) / 1.35); return 0.42 * sin(f * PI * 0.85) + 0.08; }; const dark = matte(0x8a4a2c);
    for (const [hx, hy, r] of holes) tube(g, Array.from({ length: 25 }, (_, k) => { const t = k / 24 * PI * 2, q = r * (1.05 + 0.06 * sin(t * 2 + hx * 9) + 0.04 * sin(t * 3 + 1)), x = hx + q * cos(t), y = hy + q * sin(t); return [x, y, lift(x, y)]; }), 0.018, dark, { n: 60 });
    tube(g, Array.from({ length: nA + 1 }, (_, i) => { const k = nR * (nA + 1) + i; return [P[k * 3], P[k * 3 + 1], P[k * 3 + 2] + 0.02]; }), 0.017, dark, { n: 160 }); }
  box(g, 0.66, 0.2, 0.1, matte(worn ? 0xb4684a : 0xc5704c), 0, 0.05, 0.02, 0.05);
  return g;
}
// 잎이 다 떨어진 나무
export function deadTree(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const m = matte(0x8a7766);
  cyl(g, 0.1, 0.2, 2.2, m, 0, 1.1, 0);
  [[1.3, -0.8, 2.3], [1.6, 0.75, 2.6], [2.0, -0.55, 3.0], [2.2, 0.4, 3.15]].forEach(([y0, dx, y1]) => { tube(g, [[0, y0, 0], [dx * 0.6, (y0 + y1) / 2 + 0.05, 0.05], [dx, y1, 0]], 0.055, m); line(g, [dx * 0.6, (y0 + y1) / 2 + 0.05, 0.05], [dx * 0.62, y1 + 0.18, 0.1], m, 0.03); });
  line(g, [0, 2.2, 0], [0.05, 2.95, 0], m, 0.05);
  return g;
}
export function pine(p, x, z, s = 1, c = 0x3c7a48) { const g = grp(p, x, 0, z); g.scale.setScalar(s); cyl(g, 0.12, 0.17, 0.8, matte(0x8a6240), 0, 0.4, 0); [[0.85, 0.7, 1.1], [0.66, 1.35, 1.0], [0.46, 1.95, 0.85]].forEach(([r, y, h]) => cyl(g, 0.02, r, h, matte(c, { flatShading: true }), 0, y + h / 2, 0, 9)); return g; }
