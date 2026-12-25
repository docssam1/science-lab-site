// 중등 1-2 2단원 「기체의 성질」 교재 그림 부품: 스펀지와 벽돌, 신발과 발자국 땅, 못 판, 타이어·공 단면, 감압 용기, 압력 센서 주사기, 추 실린더, 손, 생활 속 기체.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal } from './parts.js';
import { seed, W, ball, cloud } from './parts-water.js';
import * as G from './parts-gas.js';
import { land, fbm } from './parts-land.js';
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, max, min, exp, hypot } = Math;
const { N, tr, flat, od, hush, hoop, vessel } = G;
const V = a => new THREE.Vector3(...a);
const cl = v => max(0, min(1, v)), ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const SKIN = 0xf0c8a0;

export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const speck = (base, dots, n, r = 4, seedk = 1) => canvasTex(512, 512, (k, w, h) => { k.fillStyle = base; k.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { k.fillStyle = dots[i % dots.length]; k.beginPath(); k.ellipse(seed(i + seedk) * w, seed(i * 3 + seedk + 7) * h, r * (0.4 + seed(i + 5)), r * (0.3 + 0.8 * seed(i + 11)), seed(i) * 3, 0, 7); k.fill(); } });
const smooth = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.45, ...o });

// 스펀지. loads: [{x, z, hw, hd, depth, round}] 누르는 자리와 깊이. 윗면이 그만큼 꺼진다.
export const dipAt = (loads, x, z, soft = 0.42) => loads.reduce((v, l) => { const dx = max(0, abs(x - l.x) - l.hw), dz = max(0, abs(z - (l.z || 0)) - (l.hd ?? l.hw)), d = l.round ? max(0, hypot(x - l.x, z - (l.z || 0)) - l.hw) : hypot(dx, dz); return max(v, l.depth * (1 - ss(0, soft, d))); }, 0);
export function sponge(p, { w = 4.2, h = 1.1, d = 1.5, loads = [] } = {}) {
  const tex = speck('#f2cf4e', ['#d7a927', '#c9981f', '#e6bd38', '#fbe27e'], 2600, 5); tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  const geo = new THREE.BoxGeometry(w, h, d, 200, 24, 56), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i) + h / 2, z = a.getZ(i), k = y / h, q = dipAt(loads, x, z); a.setXYZ(i, x, y - q * k, z + (z > 0 ? 1 : -1) * 0.0 * q); }
  geo.computeVertexNormals(); mesh(p, geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
  for (const zz of [d / 2 + 0.006, -d / 2 - 0.006]) tube(p, N(120, i => { const x = -w / 2 + w * i / 119; return [x, h - dipAt(loads, x, zz), zz]; }), 0.014, matte(0xb0861a), { n: 240 });
  line(p, [-w / 2, h, d / 2], [-w / 2, h, -d / 2], matte(0xb0861a), 0.012); line(p, [w / 2, h, d / 2], [w / 2, h, -d / 2], matte(0xb0861a), 0.012);
  N(90, i => { const x = (seed(i + 1) - 0.5) * (w - 0.15), y = 0.08 + seed(i + 50) * (h - 0.16); if (y < h - dipAt(loads, x, d / 2) - 0.06) ball(p, x, y, d / 2 + 0.002, 0.02 + 0.035 * seed(i + 9), 0.015 + 0.025 * seed(i + 3), 0.008, matte(0xb58a1c)); });
  return { h };
}
// 벽돌(가로 2, 높이 0.5, 세로 1의 단단한 붉은 벽돌)
export function brick(p, x, y, z, w = 2, h = 0.5, d = 1) {
  const g = grp(p, x, y, z), tex = speck('#b4523a', ['#96402e', '#c96a4c', '#a2442f', '#d58866'], 1800, 4, 9);
  box(g, w, h, d, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), 0, h / 2, 0, 0.035);
  for (let i = 0; i < 26; i++) ball(g, (seed(i + 2) - 0.5) * (w - 0.1), seed(i + 31) * (h - 0.1) + 0.05, d / 2 + 0.001, 0.014, 0.011, 0.006, matte(0x7a3424));
  return g;
}
// 물이 든 둥근 페트병(뚜껑은 위). flip이면 뚜껑으로 선다. 높이 2.7, 몸통 반지름 0.62
export function pet(p, x, y, z, { flip = false, level = 1.55, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const b = grp(g, 0, flip ? 2.93 : 0, 0); if (flip) b.rotation.z = PI;
  const r = 0.62, prof = [[0, 0.1], [0.4, 0.03], [0.56, 0.05], [r, 0.22], [r, 0.85], [0.57, 0.95], [r, 1.05], [r, 1.85], [0.55, 2.12], [0.34, 2.4], [0.2, 2.56], [0.2, 2.72]];
  const wat = tr(W.water, 0.72);
  if (!flip) { od(lathe(b, [[0, 0.11], [0.52, 0.08], [r - 0.05, 0.23], [r - 0.05, level], [0, level]], wat), 2); od(cyl(b, r - 0.05, r - 0.05, 0.015, tr(W.top, 0.95), 0, level, 0), 3); }
  else { const lv = 2.93 - 1.62; od(lathe(b, [[0, lv], [r - 0.05, lv], [r - 0.05, 1.85], [0.5, 2.1], [0.3, 2.38], [0.16, 2.54], [0.16, 2.7], [0, 2.7]], wat), 2); od(cyl(b, r - 0.05, r - 0.05, 0.015, tr(W.top, 0.95), 0, lv, 0), 3); }
  vessel(b, prof, { o: 0.2, rim: false }); for (const q of [0.3, 0.85, 1.05, 1.78]) od(hoop(b, 0, q, 0, r - 0.01, 0.014, tr(G.G.rim, 0.55)), 6);
  cyl(b, 0.25, 0.25, 0.22, paint(0x2f6b4a), 0, 2.82, 0); N(20, i => box(b, 0.022, 0.18, 0.022, paint(0x22543d), 0.25 * cos(i * PI / 10), 2.82, 0.25 * sin(i * PI / 10), 0.005)); od(hoop(b, 0, 2.68, 0, 0.26, 0.022, paint(0x2f6b4a)), 6);
  return g;
}
// 압정: 넓은 머리와 뾰족한 끝(길이 방향 +x)
export function tack(p, x, y, z) {
  const g = grp(p, x, y, z), m = metal(0xd1a94c, { roughness: 0.3 });
  cyl(g, 0.62, 0.62, 0.14, m, 0, 0, 0).rotation.z = H; cyl(g, 0.5, 0.56, 0.05, m, -0.09, 0, 0).rotation.z = H; torus(g, 0.6, 0.035, m, -0.07, 0, 0).rotation.y = H;
  cyl(g, 0.16, 0.24, 0.14, m, 0.13, 0, 0).rotation.z = H; cyl(g, 0.075, 0.075, 0.95, metal(0xb9c2cb), 0.65, 0, 0).rotation.z = H;
  mesh(g, new THREE.ConeGeometry(0.075, 0.34, 24), metal(0xb9c2cb), 1.29, 0, 0).rotation.z = -H; return g;
}
// 손가락 끝(둥근 마디와 손톱). a에서 b로
export function finger(p, a, b, r = 0.3, { nail = [0, 1, 0] } = {}) {
  const m = matte(SKIN, { roughness: 0.65 }), d = V(b).sub(V(a)), L = d.length(); const c = mesh(p, new THREE.CapsuleGeometry(r, L, 12, 32), m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); c.quaternion.setFromUnitVectors(V([0, 1, 0]), d.clone().normalize());
  if (nail) { const u = d.clone().normalize(), n = V(nail).normalize(), q = V(b).addScaledVector(u, -r * 0.55).addScaledVector(n, r * 0.86); const k = ball(p, q.x, q.y, q.z, r * 0.62, r * 0.18, r * 0.5, paint(0xf7d9cb, { roughness: 0.2 })); k.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, n, u.clone().cross(n))); }
  return c;
}
// 병이나 관을 감싸 쥔 손. 감싸는 원의 중심 (0,y,0), 반지름 R. side: +1 오른손(오른쪽에서), -1 왼손
export function wrapHand(p, y, R, side = 1, { t = 0.17, n = 4, sleeve = 0x2f6b4a, gap = 0.34, sweep = 2.3, back = true } = {}) {
  const m = matte(SKIN, { roughness: 0.68 }), at = (a, rr, yy) => [side * rr * sin(a), yy, rr * cos(a)];
  for (let i = 0; i < n; i++) { const yy = y - gap * i + gap * (n - 1) / 2, k = i === 0 || i === n - 1 ? 0.92 : 1, a0 = 1.75, a1 = a0 - sweep * k; const pts = N(12, j => at(a0 + (a1 - a0) * j / 11, R + t * 0.85, yy - 0.05 * j / 11)); tube(p, pts, t * k, m, { n: 40 }); ball(p, ...pts[11], t * k, t * k, t * k, m); ball(p, ...at(a0 - sweep * k * 0.45, R + t * 1.15, yy), t * 1.04, t, t * 1.04, m); }
  const behind = N(9, j => at(1.6 + 1.7 * j / 8, R + t * 0.9, y - 0.05)); if (back) tube(p, behind, t * 0.9, m);
  const palm = ball(p, ...at(1.95, R + t * 1.3, y - 0.05), t * 1.7, gap * n * 0.55, t * 2.2, m); palm.rotation.y = side * 0.35;
  const th = N(8, j => at(2.5 + 0.9 * j / 7, R + t * 0.9, y + gap * n * 0.55 - 0.25 * (1 - j / 7))); if (back) { tube(p, th, t * 1.05, m); ball(p, ...th[7], t * 1.05, t * 1.05, t * 1.05, m); }
  const w0 = at(1.9, R + t * 1.6, y - gap * n * 0.35), w1 = at(1.75, R + 1.5, y - gap * n * 0.8 - 0.75); tube(p, [w0, [(w0[0] + w1[0]) / 2 + side * 0.15, (w0[1] + w1[1]) / 2 - 0.1, (w0[2] + w1[2]) / 2], w1], t * 2.05, m, { n: 40 });
  const s1 = [w1[0] + side * 0.75, w1[1] - 0.6, w1[2] - 0.1]; tube(p, [w1, s1], t * 2.6, matte(sleeve), { n: 20 });
}
// 신발 옆모양을 밀어 만든 입체. pts는 [x,y]
export function extr(p, pts, depth, mat, x = 0, y = 0, z = 0, bevel = 0.08, curve = false) {
  const s = new THREE.Shape(); s.moveTo(...pts[0]); if (curve) s.splineThru(pts.slice(1).map(q => new THREE.Vector2(...q))); else pts.slice(1).forEach(q => s.lineTo(...q));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 40 }); g.translate(0, 0, -depth / 2); g.computeVertexNormals(); return mesh(p, g, mat, x, y, z);
}
// 가로 단면(둥근 네모)을 x를 따라 이어 만든 매끈한 덩어리. st = [[x, 아래 y, 위 y, 반너비], …]
export function loft(p, st, mat, x = 0, y = 0, z = 0, { e = 0.7, n = 80, m = 48 } = {}) {
  const cr = new THREE.CatmullRomCurve3(st.map(q => V([q[0], q[1], q[2]])), false, 'centripetal'), cw = new THREE.CatmullRomCurve3(st.map(q => V([q[0], q[3], 0])), false, 'centripetal');
  const P = [], I = [];
  for (let i = 0; i <= n; i++) { const t = i / n, a = cr.getPoint(t), w = max(0.002, cw.getPoint(t).y), y0 = a.y, y1 = max(a.y + 0.002, a.z); for (let k = 0; k <= m; k++) { const u = k / m * 2 * PI, c = cos(u), q = sin(u); P.push(a.x, (y0 + y1) / 2 + (y1 - y0) / 2 * Math.sign(c) * abs(c) ** e, w * Math.sign(q) * abs(q) ** e); } }
  for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const a = i * (m + 1) + k, b = a + m + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  for (const i of [0, n]) { const base = i * (m + 1), c = P.length / 3; let cy = 0; for (let k = 0; k < m; k++) cy += P[(base + k) * 3 + 1] / m; P.push(P[base * 3], cy, 0); for (let k = 0; k < m; k++) i ? I.push(c, base + k + 1, base + k) : I.push(c, base + k, base + k + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return mesh(p, g, mat, x, y, z);
}
export function highHeel(p, x, y, z, color = 0xb23a48) {
  const g = grp(p, x, y, z), m = paint(color, { roughness: 0.25, side: THREE.DoubleSide }), inner = matte(0x5e1f2a, { side: THREE.DoubleSide });
  loft(g, [[-1.3, 0.92, 1.04, 0.05], [-1.1, 0.88, 1.05, 0.3], [-0.7, 0.82, 0.98, 0.32], [-0.2, 0.55, 0.7, 0.24], [0.3, 0.14, 0.3, 0.26], [0.75, 0.04, 0.18, 0.38], [1.2, 0.05, 0.19, 0.34], [1.6, 0.1, 0.2, 0.08]], matte(0x2a1d1d));
  loft(g, [[0.2, 0.3, 0.42, 0.2], [0.5, 0.18, 0.6, 0.36], [0.85, 0.14, 0.62, 0.42], [1.25, 0.15, 0.48, 0.33], [1.6, 0.16, 0.3, 0.12], [1.68, 0.18, 0.24, 0.01]], m);
  loft(g, [[-1.36, 1.1, 1.45, 0.02], [-1.25, 0.98, 1.66, 0.22], [-1.05, 0.96, 1.5, 0.34], [-0.75, 0.92, 1.18, 0.34], [-0.45, 0.76, 0.94, 0.27], [-0.15, 0.55, 0.72, 0.2]], m);
  tube(g, [[-0.4, 0.9, 0.27], [0.1, 0.55, 0.3], [0.55, 0.56, 0.36]], 0.045, m); tube(g, [[-0.4, 0.9, -0.27], [0.1, 0.55, -0.3], [0.55, 0.56, -0.36]], 0.045, m);
  tube(g, [[-1.0, 1.42, 0.3], [-0.9, 1.75, 0.32], [-0.85, 1.85, 0.0], [-0.9, 1.75, -0.32], [-1.0, 1.42, -0.3]], 0.04, m, { n: 60 }); ball(g, -0.91, 1.74, 0.33, 0.07, 0.07, 0.04, metal(0xd9b977));
  const hl = lathe(g, [[0, 0.02], [0.085, 0.02], [0.065, 0.3], [0.09, 0.6], [0.2, 0.98], [0, 0.98]], m); hl.position.set(-1.12, 0, 0); cyl(g, 0.092, 0.092, 0.06, matte(0x221a18), -1.12, 0.03, 0);
  return g;
}
export function sneaker(p, x, y, z, color = 0x2f6b9f) {
  const g = grp(p, x, y, z), sole = matte(0xf4f1ea, { roughness: 0.6 }), up = matte(color, { roughness: 0.75 });
  loft(g, [[-1.56, 0.12, 0.3, 0.05], [-1.42, 0.03, 0.42, 0.42], [-0.9, 0.02, 0.44, 0.54], [0.0, 0.02, 0.4, 0.5], [0.9, 0.03, 0.4, 0.6], [1.4, 0.08, 0.4, 0.46], [1.66, 0.2, 0.34, 0.05]], sole, 0, 0, 0, { e: 0.5 });
  loft(g, [[-1.5, 0.45, 0.8, 0.05], [-1.36, 0.34, 1.34, 0.36], [-1.05, 0.34, 1.2, 0.48], [-0.6, 0.34, 1.16, 0.47], [-0.15, 0.34, 1.26, 0.43], [0.35, 0.34, 1.05, 0.46], [0.85, 0.34, 0.82, 0.54], [1.3, 0.34, 0.7, 0.42], [1.58, 0.33, 0.45, 0.05]], up, 0, 0, 0, { e: 0.75 });
  const open = torus(g, 0.34, 0.085, matte(0x23507a), -0.82, 1.17, 0); open.rotation.x = H; open.scale.set(1.35, 0.95, 1);
  const hole = ball(g, -0.82, 1.14, 0, 0.42, 0.06, 0.29, matte(0x1c2b3a)); hole.userData.k = 1;
  loft(g, [[-0.42, 1.14, 1.3, 0.14], [0.1, 1.04, 1.24, 0.2], [0.6, 0.86, 1.03, 0.22], [0.95, 0.74, 0.86, 0.18]], matte(0x3a80b8));
  for (let i = 0; i < 5; i++) { const xx = 0.66 - i * 0.22, yy = 1.02 + i * 0.062; tube(g, [[xx + 0.07, yy - 0.1, -0.3], [xx, yy + 0.03, -0.12], [xx - 0.03, yy + 0.07, 0], [xx, yy + 0.03, 0.12], [xx + 0.07, yy - 0.1, 0.3]], 0.034, sole); }
  tube(g, [[-0.34, 1.34, 0], [-0.5, 1.5, 0.22], [-0.28, 1.46, 0.28], [-0.34, 1.34, 0], [-0.08, 1.42, -0.2], [0.02, 1.28, 0.36], [0.12, 1.08, 0.48]], 0.028, sole, { n: 80 });
  tube(g, [[-1.15, 0.62, 0.5], [-0.45, 0.6, 0.5], [0.3, 0.72, 0.5], [0.95, 0.66, 0.54]], 0.04, sole); tube(g, [[-0.75, 0.44, 0.515], [0.0, 0.55, 0.49], [0.45, 0.92, 0.41]], 0.04, sole);
  for (let i = 0; i < 14; i++) box(g, 0.09, 0.06, 1.0, matte(0xb9b4aa), -1.25 + i * 0.19, 0.03, 0, 0.02);
  return g;
}
// 발자국이 남는 무른 땅(진흙·모래). prints: [{x,z,rx,rz,d}]
export function softGround(p, { w = 5, d = 3.6, prints = [], color = 0xc9a372, deep = 0x8f6c45 } = {}) {
  const q = (x, z) => prints.reduce((v, o) => { const r = hypot((x - o.x) / o.rx, (z - o.z) / o.rz); return max(v, o.d * (1 - ss(0.82, 1.12, r))); }, 0);
  const rimH = (x, z) => prints.reduce((v, o) => { const r = hypot((x - o.x) / o.rx, (z - o.z) / o.rz); return v + 0.05 * exp(-(((r - 1.22) / 0.16) ** 2)); }, 0);
  land(p, { w, d, n: 260, base: -0.55, h: (x, z) => 0.012 * fbm(x * 5, z * 5) + rimH(x, z) - q(x, z), color: (x, z) => new THREE.Color(color).lerp(new THREE.Color(deep), cl(q(x, z) * 6)), layers: [0xbd9668, 0xa98256, 0xb58e60, 0x9a764e] });
}
// 눈밭
export function snowField(p, { w = 9, d = 6, prints = [] } = {}) {
  const q = (x, z) => prints.reduce((v, o) => { const r = hypot((x - o.x) / o.rx, (z - o.z) / o.rz); return max(v, o.d * (1 - ss(0.85, 1.15, r))); }, 0);
  land(p, { w, d, n: 220, base: -1.6, h: (x, z) => 0.05 * fbm(x * 1.3, z * 1.3) + 0.012 * fbm(x * 6, z * 6) - q(x, z), color: (x, z) => new THREE.Color(0xfbfdff).lerp(new THREE.Color(0xb9cbe0), cl(q(x, z) * 2.2)), layers: [0xeef4fb, 0xdfe9f4, 0xf2f6fc, 0xd5e2f0] });
}
// 못 판. nx*nz개의 못
export function nailBed(p, { nx = 11, nz = 7, s = 0.3, len = 0.62 } = {}) {
  const w = nx * s + 0.5, d = nz * s + 0.5; box(p, w, 0.34, d, matte(0xc7955c, { roughness: 0.65 }), 0, 0.17, 0, 0.05);
  for (let i = 0; i < 5; i++) tube(p, N(12, k => [-w / 2 + 0.1 + k * (w - 0.2) / 11, 0.344, -d / 2 + 0.2 + i * (d - 0.4) / 4 + 0.03 * sin(k + i)]), 0.007, matte(0x99663a));
  const m = metal(0xa7b0ba, { roughness: 0.3 });
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const x = (i - (nx - 1) / 2) * s, z = (k - (nz - 1) / 2) * s; cyl(p, 0.032, 0.032, len - 0.12, m, x, 0.34 + (len - 0.12) / 2, z, 12); mesh(p, new THREE.ConeGeometry(0.032, 0.12, 12), m, x, 0.34 + len - 0.06, z); }
  return 0.34 + len;
}
// 바닥이 눌려 납작해진 풍선(못 판 위)
export function seatBalloon(p, x, y, z, { r = 1.25, color = 0xe4572e, flatK = 0.8, tail = true } = {}) {
  const geo = new THREE.SphereGeometry(r, 96, 72), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { let X = a.getX(i), Y = a.getY(i), Z = a.getZ(i); const cut = -r * flatK; if (Y < cut) { const k = 1 + 0.18 * (cut - Y) / (r - r * flatK); X *= k; Z *= k; Y = cut; } a.setXYZ(i, X * 1.06, Y, Z); }
  geo.computeVertexNormals(); mesh(p, geo, paint(color, { roughness: 0.2, transparent: true, opacity: 0.95 }), x, y + r * flatK, z);
  const h = ball(p, x - r * 0.45, y + r * flatK + r * 0.45, z + r * 0.76, r * 0.1, r * 0.2, r * 0.05, flat(0xffffff, { transparent: true, opacity: 0.75 })); h.rotation.z = -0.5;
  if (tail) { const c = mesh(p, new THREE.ConeGeometry(0.14, 0.24, 20), paint(color), x + r * 1.08, y + r * flatK, z); c.rotation.z = H; torus(p, 0.085, 0.03, paint(color), x + r * 1.18, y + r * flatK, z).rotation.y = H; }
}
// 바퀴 단면 조각: 축 둘레로 ang만큼. 단면은 타이어(고무)+속 튜브+공기+금속 테.
export function tireCut(p, { R = 5.2, a0 = -0.62, a1 = 0.1 } = {}) {
  const g = grp(p, 0, 0, 0), at = (u, v, a) => [(R + v) * sin(a), (R + v) * cos(a) - R, u];
  const arc = (rr, t0, t1, n = 48) => N(n + 1, i => { const t = t0 + (t1 - t0) * i / n; return [rr * sin(t), rr * cos(t)]; });
  const solid = (outline, mat) => { const n = outline.length, m = 60, P = [], I = []; for (let j = 0; j <= m; j++) { const a = a0 + (a1 - a0) * j / m; outline.forEach(([u, v]) => P.push(...at(u, v, a))); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = j * n + i, q = j * n + (i + 1) % n; I.push(k, q, k + n, q, q + n, k + n); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setIndex(I); geo.computeVertexNormals(); mat.side = THREE.DoubleSide; mesh(g, geo, mat);
    for (const a of [a0, a1]) { const s = new THREE.Shape(outline.map(q => new THREE.Vector2(...q))), c = new THREE.ShapeGeometry(s), pa = c.attributes.position; for (let i = 0; i < pa.count; i++) { const u = pa.getX(i), v = pa.getY(i); pa.setXYZ(i, ...at(u, v, a)); } c.computeVertexNormals(); const cm = mat.clone(); cm.side = THREE.DoubleSide; mesh(g, c, cm);
      if (a === a1) tube(g, [...outline, outline[0]].map(([u, v]) => at(u, v, a)), 0.014, matte(0x15140f), { n: 300, curve: 'catmullrom' }); } };
  solid([...arc(1.2, -2.35, 2.35), ...arc(0.9, 2.35, -2.35)], smooth(0x35363a, { roughness: 0.7 }));
  solid([...arc(0.9, -PI, PI, 72), ...arc(0.76, PI, -PI, 72)], smooth(0x9b4a3c, { roughness: 0.6 }));
  solid([[-1.06, -0.5], [-1.2, -0.66], [-1.02, -1.55], [-0.62, -1.82], [0.62, -1.82], [1.02, -1.55], [1.2, -0.66], [1.06, -0.5], [0.8, -0.62], [0.66, -1.12], [0.3, -1.3], [-0.3, -1.3], [-0.66, -1.12], [-0.8, -0.62]], metal(0xc3cbd3, { roughness: 0.3 }));
  for (let k = 1; k < 12; k++) { const a = a0 + (a1 - a0) * k / 12; tube(g, arc(1.215, -1.0, 1.0, 20).map(([u, v], i) => at(u, v, a + 0.028 * abs(i - 10) / 10)), 0.028, matte(0x1f2022)); }
  for (const u of [-0.45, 0.45]) tube(g, N(40, i => at(u, sqrt(1.2 * 1.2 - u * u) + 0.012, a0 + (a1 - a0) * i / 39)), 0.028, matte(0x1f2022));
  for (const t of [-1.75, 1.75]) tube(g, N(40, i => at(1.21 * sin(t), 1.21 * cos(t), a0 + (a1 - a0) * i / 39)), 0.035, matte(0xd9b977));
  for (const k of [0.4]) { const a = a0 + (a1 - a0) * k; line(g, at(0, -1.82, a), at(0, -2.3, a), metal(0xb9c2cb), 0.045); cyl(g, 0.09, 0.09, 0.28, metal(0x9aa4ae), ...at(0, -1.93, a)).rotation.z = -a; }
  return { at };
}
// 감압 용기(유리 종 + 받침판 + 손 펌프로 가는 관)
export function bell(p, { R = 2.2, h = 3.9 } = {}) {
  cyl(p, R + 0.45, R + 0.5, 0.34, paint(0x46534c), 0, 0.17, 0); torus(p, R + 0.02, 0.09, matte(0x2c2b29), 0, 0.36, 0).rotation.x = H; cyl(p, 0.22, 0.22, 0.06, metal(0xb7c0c8), R - 0.45, 0.36, 0.7);
  const prof = [[R, 0.36], [R, h * 0.62], [R * 0.95, h * 0.76], [R * 0.8, h * 0.89], [R * 0.52, h * 0.985], [R * 0.16, h * 1.03], [0.001, h * 1.035]];
  od(lathe(p, new THREE.SplineCurve(prof.map(q => new THREE.Vector2(...q))).getPoints(60).map(v => [v.x, v.y]), tr(G.G.glass, 0.13, { side: THREE.DoubleSide })), 8);
  const edge = new THREE.SplineCurve(prof.map(q => new THREE.Vector2(...q))).getPoints(60);
  for (const k of [-1, 1]) od(tube(p, edge.map(v => [k * v.x, v.y, 0]), 0.028, tr(G.G.rim, 0.85), { n: 120 }), 9);
  od(hoop(p, 0, 0.42, 0, R, 0.04, tr(G.G.rim, 0.95)), 9); od(tube(p, [[-R * 0.78, 1.0, R * 0.62], [-R * 0.8, h * 0.6, R * 0.6], [-R * 0.62, h * 0.82, R * 0.55]], 0.045, flat(0xffffff, { transparent: true, opacity: 0.7 })), 10);
  od(ball(p, 0, h * 1.035 + 0.22, 0, 0.3, 0.26, 0.3, tr(G.G.rim, 0.75)), 9);
  tube(p, [[R + 0.35, 0.2, 0.3], [R + 1.0, 0.25, 0.6], [R + 1.3, 0.55, 0.6]], 0.11, matte(0x6b4a3a));
  const q = grp(p, R + 1.55, 0, 0.6); box(q, 1.0, 0.24, 0.9, paint(0x46534c), 0, 0.12, 0, 0.07); cyl(q, 0.3, 0.3, 1.5, paint(0xd9732e), 0, 1.0, 0); cyl(q, 0.34, 0.34, 0.12, paint(0x46534c), 0, 1.8, 0); cyl(q, 0.07, 0.07, 0.7, metal(0xb7c0c8), 0, 2.2, 0); box(q, 1.1, 0.2, 0.26, paint(0x2c2b29), 0, 2.6, 0, 0.09);
}
// 묶은 작은 풍선(받침 고리 위)
export function tiedBalloon(p, x, y, z, r, color = 0x3f8f86) {
  torus(p, 0.34, 0.07, matte(0x8a7f6c), x, y + 0.07, z).rotation.x = H;
  const cy = y + 0.3 + r * 1.12; od(ball(p, x, cy, z, r, r * 1.12, r, paint(color, { roughness: 0.2, transparent: true, opacity: 0.94 })), 3);
  mesh(p, new THREE.ConeGeometry(0.1, 0.18, 16), paint(color), x, y + 0.22, z); od(ball(p, x - r * 0.4, cy + r * 0.45, z + r * 0.8, r * 0.1, r * 0.2, r * 0.05, flat(0xffffff)), 4);
}
// 압력 센서 장치: 스탠드에 세운 눈금 주사기 + 관 + 센서 + 화면. ml은 속 기체 부피
export const ML = 0.058;
export function sensorRig(p, ml) {
  const y0 = 1.55, L = 75 * ML + 0.15, r = 0.66;
  box(p, 2.3, 0.2, 1.7, paint(0x46534c), 0, 0.1, -0.2, 0.06); cyl(p, 0.08, 0.08, y0 + L + 0.3, metal(0xa9b4c0), -1.02, (y0 + L + 0.3) / 2, -0.55);
  for (const yy of [y0 + 0.35, y0 + L - 0.4]) { box(p, 0.3, 0.3, 0.3, paint(0x2c3338), -1.02, yy, -0.55, 0.05); line(p, [-1.02, yy, -0.55], [-0.4, yy, -0.45], metal(), 0.055); torus(p, r + 0.09, 0.05, matte(0x2c3338), 0, yy, 0).rotation.x = H; }
  const s = G.syringe(p, 0, y0, 0, { v: ml * ML / L, block: false, r, L, marks: false });
  const marks = {};
  for (let v = 0; v <= 70; v += 2) { const big = v % 10 === 0, mid = v % 10 !== 0 && v % 5 === 0, a0 = 0.02, a1 = big ? 0.62 : 0.34, yy = y0 + v * ML; od(tube(p, N(8, k => { const u = a0 + (a1 - a0) * k / 7; return [sin(u) * (r + 0.012), yy, cos(u) * (r + 0.012)]; }), big ? 0.017 : 0.01, matte(0x1f3340)), 9); if (big) marks['n' + v] = [sin(0.86) * r, yy, cos(0.86) * r]; }
  tube(p, [[0, y0 - 0.35, 0], [0, y0 - 0.75, 0.05], [0.25, 0.55, 0.5], [0.9, 0.34, 0.8], [1.6, 0.4, 0.55], [1.85, 0.55, 0.3]], 0.1, tr(0xcfe2ea, 0.85), { n: 100 });
  cyl(p, 0.14, 0.17, 0.3, paint(0xf1ede4), 0, y0 - 0.45, 0);
  const sx = 2.45; box(p, 1.2, 0.72, 0.8, paint(0x2f6b4a), sx, 0.56, 0.3, 0.12); box(p, 1.3, 0.2, 0.9, paint(0x25563b), sx, 0.1, 0.3, 0.05); cyl(p, 0.13, 0.13, 0.26, metal(0xb7c0c8), sx - 0.68, 0.56, 0.3).rotation.z = H; cyl(p, 0.09, 0.09, 0.04, paint(0xf3bd3a), sx, 0.56, 0.71).rotation.x = H;
  tube(p, [[sx + 0.6, 0.56, 0.3], [sx + 1.1, 0.4, 0.5], [sx + 1.0, 0.12, 0.9], [sx + 0.2, 0.1, 0.95], [sx + 1.2, 0.3, -0.3], [4.2, 0.6, -0.2]], 0.045, matte(0x2c2b29), { n: 120 });
  const t = grp(p, 4.6, 0, -0.2); t.rotation.y = -0.18; box(t, 1.0, 0.14, 0.7, paint(0x46534c), 0, 0.07, 0, 0.05); cyl(t, 0.09, 0.09, 1.0, metal(), 0, 0.6, -0.1); box(t, 2.3, 1.55, 0.16, paint(0x2c3338), 0, 1.75, 0, 0.09); box(t, 2.04, 1.28, 0.02, matte(0xe4efe2), 0, 1.75, 0.09, 0.02);
  return { ...marks, piston: [r, y0 + ml * ML, 0], gas: [0, y0 + ml * ML / 2, r], top: [0, s.handle + y0 + 0.1, 0], sensor: [sx, 0.95, 0.5], hose: [0.9, 0.34, 0.8], lcd: [4.62, 1.75, -0.08], syringe: [-r, y0 + L - 0.9, 0], nozzle: [0, y0 - 0.45, 0.15] };
}
// 추를 올린 실린더. hgas: 속 기체 높이, n: 추의 수
export function pistonCyl(p, hgas, n) {
  const R = 1.25, y0 = 0.4;
  box(p, 3.2, 0.4, 2.5, paint(0x46534c), 0, 0.2, 0, 0.08);
  vessel(p, [[0.001, y0], [R, y0], [R, y0 + 4.2]], { o: 0.16, lip: 0.06, t: 0.03 });
  od(cyl(p, R - 0.05, R - 0.05, hgas, tr(0xbfe2f2, 0.2), 0, y0 + hgas / 2, 0), 2);
  const py = y0 + hgas; cyl(p, R - 0.04, R - 0.04, 0.24, metal(0xaab4be, { roughness: 0.4 }), 0, py + 0.12, 0); for (const q of [0.05, 0.19]) torus(p, R - 0.035, 0.028, matte(0x2c2b29), 0, py + q, 0).rotation.x = H;
  cyl(p, 0.09, 0.09, 0.12, metal(), 0, py + 0.3, 0);
  for (let i = 0; i < n; i++) { const yy = py + 0.36 + i * 0.36; cyl(p, 0.74, 0.74, 0.32, metal(0xc9a24a, { roughness: 0.34 }), 0, yy + 0.16, 0); torus(p, 0.72, 0.02, metal(0x9a7b32), 0, yy + 0.32, 0).rotation.x = H; cyl(p, 0.16, 0.16, 0.04, matte(0x6b5626), 0, yy + 0.34, 0); }
  return { gasL: [-R, y0, 0], gasR: [R, y0, 0], topL: [-R, py, 0], topR: [R, py, 0], gas: [0, y0 + hgas / 2, R], weight: [0.74, py + 0.36 + n * 0.18, 0], piston: [R, py + 0.12, 0] };
}
// 온도계(액체 기둥 frac 0~1)
export function thermo(p, x, y, z, frac, h = 4.2) {
  const g = grp(p, x, y, z); od(cyl(g, 0.13, 0.13, h, tr(0xeef6fa, 0.6), 0, h / 2, 0), 6); box(g, 0.16, h - 0.3, 0.02, matte(0xfffdf6), 0, h / 2 + 0.1, -0.1, 0.005);
  ball(g, 0, 0, 0, 0.19, 0.24, 0.19, paint(0xc9301f)); od(cyl(g, 0.055, 0.055, 0.2 + frac * (h - 0.5), flat(0xc9301f), 0, (0.2 + frac * (h - 0.5)) / 2, 0.06), 9);
  for (let i = 0; i <= 10; i++) box(g, i % 5 ? 0.09 : 0.15, 0.022, 0.02, matte(0x2c3338), -0.01, 0.35 + i * (h - 0.65) / 10, 0.125, 0.003);
  ball(g, 0, h, 0, 0.13, 0.13, 0.13, tr(0xbfdbe6, 0.8)); return g;
}
// 컵(뒤집을 수 있다). 높이 h, 입 반지름 r
export function glassCup(p, x, y, z, { r = 0.8, h = 1.9, inv = false, o = 0.18 } = {}) {
  const g = grp(p, x, y, z), b = grp(g, 0, inv ? h : 0, 0); if (inv) b.rotation.x = PI;
  vessel(b, [[0.001, 0.04], [r * 0.8, 0.04], [r * 0.86, 0.14], [r, h]], { o, lip: 0.04, t: 0.028 }); return g;
}
