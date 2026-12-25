// 교재 3D 부품: 식물의 구조와 기능(잎·뿌리·줄기·꽃·열매).
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, drop } from './parts-water.js';
import { soft, hoop, tex, dots } from './parts-life.js';
import { N, mix, cl } from './parts-land.js';
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;
export const GREEN = 0x5d9a3c, STEM = 0x86ad52, ROOT = 0xe9ddbc, SOIL = 0x8a5f3c;

// ── 잎. 잎맥과 무늬를 그림으로 입힌다. paintOn(g, X, Y)은 잎 좌표(x -0.7~0.7, y 0~1.6)를 화면 자리로 바꿔 덧칠한다.
export function blade(p, x, y, z, s, color = '#5d9a3c', { rot = [0, 0, 0], vein = '#b5d08a', paintOn = null, stalk = true, cup = 0.18, wid = 1 } = {}) {
  const sh = new THREE.Shape(); sh.moveTo(0, 0.02); sh.bezierCurveTo(0.34 * wid, 0.1, 0.64 * wid, 0.46, 0.54 * wid, 0.82); sh.bezierCurveTo(0.45 * wid, 1.18, 0.14 * wid, 1.32, 0, 1.64); sh.bezierCurveTo(-0.14 * wid, 1.32, -0.45 * wid, 1.18, -0.54 * wid, 0.82); sh.bezierCurveTo(-0.64 * wid, 0.46, -0.34 * wid, 0.1, 0, 0.02);
  const geo = new THREE.ShapeGeometry(sh, 48), a = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i); uv.setXY(i, (X + 0.8) / 1.6, Y / 1.7); a.setZ(i, cup * X * X - 0.05 * Y * Y); }
  geo.computeVertexNormals();
  const t = tex(512, 544, (g, W, Ht) => {
    const X = v => (v + 0.8) / 1.6 * W, Y = v => (1 - v / 1.7) * Ht;
    g.fillStyle = color; g.fillRect(0, 0, W, Ht);
    if (paintOn) paintOn(g, X, Y);
    g.strokeStyle = vein; g.lineCap = 'round';
    g.lineWidth = 9; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(0), Y(1.45)); g.stroke();
    for (const k of [-1, 1]) for (let i = 0; i < 5; i++) { const y0 = 0.18 + i * 0.23; g.lineWidth = 5 - i * 0.6; g.beginPath(); g.moveTo(X(0), Y(y0)); g.quadraticCurveTo(X(k * 0.22 * wid), Y(y0 + 0.14), X(k * (0.52 - i * 0.07) * wid), Y(y0 + 0.3)); g.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  const gr = grp(p, x, y, z); gr.scale.setScalar(s); gr.rotation.set(...rot);
  mesh(gr, geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.62, side: THREE.DoubleSide }));
  if (stalk) tube(gr, [[0, -0.32, -0.01], [0, -0.1, 0.01], [0, 0.12, 0]], 0.035, matte(STEM));
  return gr;
}
// 잎자루로 줄기에 달린 잎. 줄기 위 점에서 방향 a(도), 길이 L
export function sprig(p, at, { a = 0, s = 0.8, tilt = 0.9, lift = 0.25, color, len = 0.45, roll = 0.75 } = {}) {
  const r = a * PI / 180, end = [at[0] + cos(r) * len, at[1] + lift, at[2] - sin(r) * len];
  tube(p, [at, [(at[0] + end[0]) / 2, at[1] + lift * 0.9, (at[2] + end[2]) / 2], end], 0.035, matte(STEM));
  const g = grp(p, ...end); g.rotation.y = r - H; const q = grp(g); q.rotation.x = H - (H - tilt) * 0.55; blade(q, 0, 0, 0, s, color, { stalk: false, rot: [0, cos(r) >= 0 ? roll : -roll, 0] });
  return [end[0] + cos(r) * s * 0.9, end[1] + 0.1, end[2] - sin(r) * s * 0.9];
}
// 가는 뿌리 다발. 위 점에서 아래로 구불구불
export function roots(p, x, y, z, { n = 16, len = 1.2, spread = 0.6, r = 0.022, col = ROOT, sd = 0, depth = 0.6, hairs = false } = {}) {
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n * 2 - 1, L = len * (0.65 + 0.4 * seed(i + sd)), dz = (seed(i + sd + 3) - 0.5) * depth;
    const pts = N(6, j => { const t = j / 5; return [x + k * 0.12 + k * spread * t * (0.6 + 0.4 * t) + (seed(i * 7 + j + sd) - 0.5) * 0.12 * t, y - L * t, z + dz * t + (seed(i * 11 + j) - 0.5) * 0.08 * t]; });
    tube(p, pts, r, matte(col));
    if (hairs) N(26, h => { const q = pts[1 + (h % 4)], b = pts[2 + (h % 4)] || q, t = seed(h + i * 31); const c = q.map((v, m) => mix(v, b[m], t)), a = h * 2.4; line(p, c, [c[0] + cos(a) * 0.09, c[1] - 0.03, c[2] + sin(a) * 0.09], matte(col), r * 0.22); });
  }
}
// 굵은 뿌리(당근·무·고구마). 모양 점 목록으로 돌려 깎는다
export const spindle = (p, x, y, z, pts, mat, rot = [0, 0, 0]) => { const g = grp(p, x, y, z); g.rotation.set(...rot); lathe(g, new THREE.SplineCurve(pts.map(q => new THREE.Vector2(...q))).getPoints(48).map(v => [Math.max(0, v.x), v.y]), mat, 0, 0, 0, 64); return g; };
export const rings = (g, list, col) => list.forEach(([y, r, a]) => { const t = torus(g, r, 0.008, matte(col), 0, y, 0); t.rotation.x = H + a; });
export function carrot(p, x, y, z, s = 1, rot = [0, 0, 0]) {
  const g = spindle(p, x, y, z, [[0, -2.3], [0.05, -2.2], [0.2, -1.6], [0.36, -0.8], [0.46, -0.15], [0.4, 0], [0, 0.05]], matte(0xe2741f), rot); g.scale.setScalar(s);
  rings(g, [[-0.35, 0.435, 0.04], [-0.75, 0.37, -0.03], [-1.15, 0.29, 0.05], [-1.55, 0.21, 0]], 0xbf5c12);
  N(10, i => { const a = i * 2.4, yy = -0.4 - seed(i) * 1.3, rr = 0.46 * (1 + yy / 2.4); line(g, [cos(a) * rr, yy, sin(a) * rr], [cos(a) * (rr + 0.3), yy - 0.18, sin(a) * (rr + 0.3)], matte(0xd9a26a), 0.008); });
  N(7, i => { const a = i * 0.9, lean = 0.25 + 0.3 * seed(i), top = [cos(a) * lean * 1.3, 1.1 + 0.4 * seed(i + 9), sin(a) * lean]; tube(g, [[0, 0, 0], [top[0] * 0.4, top[1] * 0.6, top[2] * 0.4], top], 0.04, matte(0x6e9c40)); N(9, j => { const t = 0.45 + j * 0.065, q = top.map(v => v * t); ball(g, q[0] + (j % 2 ? 0.1 : -0.1), q[1] + 0.02, q[2], 0.1, 0.035, 0.06, matte(0x559038)); }); });
  return g;
}
export function sweetpotato(p, x, y, z, s = 1, rot = [0, 0, 0]) {
  const g = spindle(p, x, y, z, [[0, -1.05], [0.12, -0.98], [0.36, -0.6], [0.47, -0.05], [0.4, 0.55], [0.18, 0.95], [0, 1.05]], matte(0x97405a), rot); g.scale.setScalar(s);
  N(26, i => { const a = i * 2.4, yy = -0.8 + 1.6 * seed(i + 2), rr = 0.46 * sqrt(Math.max(0.05, 1 - (yy / 1.1) ** 2)); ball(g, cos(a) * rr, yy, sin(a) * rr, 0.035, 0.012, 0.035, matte(0x74304a)); });
  return g;
}
export function potato(p, x, y, z, s = 1, sprout = true) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const A = 1.0, B = 0.72, C = 0.76; ball(g, 0, 0, 0, A, B, C, matte(0xd2aa68));
  [[-0.5, 0.62, 0.62, 1], [0.42, 0.4, 0.84, 1], [0.86, 0.45, 0.2, 1], [-0.15, -0.25, 0.96, 0], [0.1, 0.99, 0.1, 0], [-0.9, -0.05, 0.42, 0], [0.55, -0.4, 0.74, 0]].forEach(([dx, dy, dz, bud]) => {
    const L = Math.hypot(dx, dy, dz), at = [A * dx / L, B * dy / L, C * dz / L], n = new THREE.Vector3(at[0] / A / A, at[1] / B / B, at[2] / C / C).normalize();
    const e = grp(g, ...at); e.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    // 움푹 파인 눈: 짙은 바닥과 둘레의 도톰한 턱
    ball(e, 0, -0.002, 0, 0.105, 0.012, 0.062, matte(0xa47a40));
    const brow = mesh(e, new THREE.TorusGeometry(0.13, 0.024, 12, 48, PI * 1.15), matte(0xc59a57), 0, 0.004, 0.005); brow.rotation.set(-H, 0, -0.07 * PI);
    if (sprout && bud) [[-0.02, 0, 0.34, 0.085, 0.12], [0.085, 0.02, 0.19, 0.055, -0.5]].forEach(([u, w, h, r, tilt]) => { const k = grp(e, u, 0, w); k.rotation.z = tilt; lathe(k, [[r * 0.8, 0], [r, h * 0.4], [r * 0.78, h * 0.75], [r * 0.3, h * 0.97], [0, h]], matte(0xc3da7c)); ball(k, 0, h * 0.95, 0, r * 0.42, r * 0.62, r * 0.42, matte(0x7fa83f)); ball(k, r * 0.7, h * 0.68, 0, r * 0.26, r * 0.42, r * 0.26, matte(0x8fb84c)); });
  });
  return g;
}
// 양파. 뿌리가 있으면 roots 길이만큼
export function onion(p, x, y, z, s = 1, { root = 0, leaves = true, stub = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  lathe(g, [[0, -0.55], [0.28, -0.55], [0.62, -0.38], [0.8, 0], [0.7, 0.42], [0.36, 0.7], [0.12, 0.92], [0.09, 1.05], [0, 1.05]], paint(0xc98a3e, { roughness: 0.5 }));
  N(16, i => { const a = i * PI / 8; tube(g, [[0.3, -0.54], [0.63, -0.37], [0.81, 0], [0.71, 0.42], [0.37, 0.7], [0.12, 0.93]].map(([r, h]) => [cos(a) * r * 1.004, h, sin(a) * r * 1.004]), 0.007, matte(0x9c6428)); });
  cyl(g, 0.27, 0.22, 0.09, matte(0xa58a62), 0, -0.58, 0);
  if (root) roots(g, 0, -0.6, 0, { n: 22, len: root, spread: 0.3, r: 0.02, depth: 0.5 }); else if (stub) N(12, i => line(g, [cos(i) * 0.15, -0.6, sin(i) * 0.15], [cos(i) * 0.17, -0.67, sin(i) * 0.17], matte(ROOT), 0.022));
  if (leaves) [[-0.06, 1.55, 0.04], [0.14, 1.4, -0.05]].forEach(([dx, h, dz]) => tube(g, [[0, 0.9, 0], [dx * 0.5, 1.25, dz], [dx * 1.8, h + 0.15, dz]], 0.05, matte(0x8db84e)));
  return g;
}
// 유리컵(비커)에 담긴 액체. 물 높이 표시 고무줄(mark)
export function liquid(p, x, z, r, h, color = 0x8fd0ee, o = 0.55, y = 0.05) {
  cyl(p, r, r, h, soft(color, o), x, y + h / 2, z).renderOrder = 2; cyl(p, r, r, 0.015, soft(color, 0.9), x, y + h, z).renderOrder = 3;
}
export const band = (p, x, y, z, r, col = 0xd2352b) => { const t = hoop(p, x, y, z, r, 0.035, paint(col)); return t; };
// 줄기 자른 면(가로). dots가 있으면 물든 점
export function slice(p, x, y, z, r, h, list, { skin = 0x86ad52, core = 0xdbe8b6, dot = 0xc8303c, dr = 0.09 } = {}) {
  cyl(p, r, r, h, matte(skin), x, y + h / 2, z); cyl(p, r * 0.93, r * 0.93, 0.02, matte(core), x, y + h + 0.002, z);
  list.forEach(([a, b]) => { cyl(p, dr * 1.45, dr * 1.45, 0.012, matte(0xc6dc9a), x + a * r, y + h + 0.014, z + b * r, 32); cyl(p, dr, dr, 0.014, matte(dot), x + a * r, y + h + 0.02, z + b * r, 32); });
}
export const LILY_DOTS = [[0, 0.02], [0.34, 0.12], [-0.28, 0.3], [-0.3, -0.24], [0.18, -0.36], [0.68, -0.14], [0.46, 0.52], [-0.02, 0.7], [-0.57, 0.42], [-0.72, -0.08], [-0.42, -0.58], [0.1, -0.72], [0.55, -0.48], [0.14, 0.38]];
// 셀러리 가로 단면(초승달 모양) 도형
export function celeryShape(R = 1.3) {
  const s = new THREE.Shape(); s.absarc(0, 0, R, PI * 0.08, PI * 0.92, false); s.quadraticCurveTo(-R * 0.6, R * 0.0, -R * 0.42, R * 0.34); s.absarc(0, 0, R * 0.58, PI * 0.78, PI * 0.22, true); s.quadraticCurveTo(R * 0.6, R * 0.0, R * cos(PI * 0.08), R * sin(PI * 0.08)); return s;
}
export function celeryBlock(p, x, y, z, h, { dotsOn = true, R = 1.3 } = {}) {
  const g = grp(p, x, y, z), geo = new THREE.ExtrudeGeometry(celeryShape(R), { depth: h, bevelEnabled: false, curveSegments: 48 }); geo.rotateX(-H);
  mesh(g, geo, matte(0xbcd68a));
  if (dotsOn) N(9, i => { const a = PI * (0.14 + 0.72 * i / 8), r = R * 0.87; cyl(g, 0.085, 0.085, 0.02, matte(0xc8303c), cos(a) * r, h + 0.01, -sin(a) * r, 32); });
  N(13, i => { const a = PI * (0.11 + 0.78 * i / 12); line(g, [cos(a) * R, 0, -sin(a) * R], [cos(a) * R, h, -sin(a) * R], matte(0x8fb455), 0.028); });
  return g;
}
// 꽃잎 하나: 밑에서 바깥으로 휘는 넓적한 판
export function petal(p, len, wid, curl, mat, { a = 0, y = 0, open = 0.9, spot = null } = {}) {
  const geo = new THREE.PlaneGeometry(1, 1, 16, 24), at = geo.attributes.position;
  for (let i = 0; i < at.count; i++) { const u = at.getX(i), v = at.getY(i) + 0.5, w = wid * Math.sin(Math.PI * Math.min(0.97, v * 0.86 + 0.06)) ** 0.8; at.setXYZ(i, u * w, v * len, curl * v * v * len + 0.5 * u * u * w); }
  geo.computeVertexNormals();
  const g = grp(p, 0, y, 0); g.rotation.y = a; const q = grp(g); q.rotation.x = open; const m = mesh(q, geo, mat); return m;
}
export const petalMat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, side: THREE.DoubleSide });
// 동박새: 연두색 등, 노란 목, 흰 눈테
export function whiteeye(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const back = matte(0x88a53c), belly = matte(0xe9e6da), throat = matte(0xe3cf45), dark = matte(0x3b3a30);
  const b = ball(g, 0, 0, 0, 0.62, 0.42, 0.4, back); b.rotation.z = 0.35; const bl = ball(g, 0.08, -0.12, 0, 0.5, 0.32, 0.37, belly); bl.rotation.z = 0.35;
  ball(g, 0.46, 0.36, 0, 0.3, 0.29, 0.28, back); ball(g, 0.53, 0.22, 0, 0.24, 0.2, 0.25, throat);
  for (const k of [-1, 1]) { torus(g, 0.085, 0.026, matte(0xffffff), 0.56, 0.42, k * 0.265); ball(g, 0.565, 0.42, k * 0.26, 0.055, 0.055, 0.04, matte(0x141210)); const w = ball(g, -0.16, 0.06, k * 0.35, 0.46, 0.2, 0.09, matte(0x6d8233)); w.rotation.z = 0.28; line(g, [0.05, -0.35, k * 0.14], [0.14, -0.72, k * 0.14], dark, 0.028); }
  tube(g, [[0.7, 0.36, 0], [0.92, 0.3, 0], [1.08, 0.2, 0]], 0.04, dark);
  const t = box(g, 0.7, 0.07, 0.24, matte(0x6d8233), -0.8, -0.3, 0, 0.03); t.rotation.z = 0.5;
  return g;
}
// 사과 반쪽 자른 것(씨가 보인다)
export function appleHalf(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const prof = [[0, -0.9], [0.35, -1.0], [0.82, -0.72], [1.08, 0], [0.96, 0.66], [0.55, 0.94], [0.18, 0.86], [0, 0.72]];
  mesh(g, new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(...q)), 64, H, PI), paint(0xc8332b, { side: THREE.DoubleSide }));
  const sh = new THREE.Shape(); const full = [...prof, ...prof.slice().reverse().map(([a, b]) => [-a, b])]; sh.moveTo(...full[0]); sh.splineThru(full.slice(1).map(q => new THREE.Vector2(...q)));
  mesh(g, new THREE.ShapeGeometry(sh, 48), matte(0xfbefcf, { side: THREE.DoubleSide }), 0, 0, 0.004);
  const line2 = (pts, c, r) => tube(g, pts.map(([a, b]) => [a, b, 0.012]), r, matte(c));
  line2([[0, -0.66], [-0.46, -0.28], [-0.34, 0.24], [0, 0.42], [0.34, 0.24], [0.46, -0.28], [0, -0.66]], 0xd9bf85, 0.014);
  for (const k of [-1, 1]) { const m = ball(g, k * 0.2, -0.08, 0.02, 0.085, 0.17, 0.05, matte(0x5c3318)); m.rotation.z = k * 0.4; }
  tube(g, [[0, 0.72, 0], [0.04, 1.0, 0], [0.16, 1.22, 0]], 0.05, matte(0x6b4a2a));
  tube(g, [[0, -0.9, 0], [0, -1.08, 0]], 0.07, matte(0x6b4a2a));
  blade(g, 0.14, 1.12, 0, 0.55, '#5d9a3c', { rot: [0, 0, -1.25], stalk: false });
  return g;
}
// 솜털 뭉치
export const fluff = (p, x, y, z, r, n = 90, sd = 0) => { ball(p, x, y, z, r * 0.8, r * 0.72, r * 0.8, matte(0xfbfaf6, { roughness: 1 })); N(n, i => { const a = i * 2.4, f = 1 - 2 * (i + 0.5) / n, q = sqrt(1 - f * f), k = r * (0.62 + 0.16 * seed(i + sd)); ball(p, x + cos(a) * q * k, y + f * k * 0.85, z + sin(a) * q * k, r * 0.3, r * 0.27, r * 0.3, matte(0xf8f6ef, { roughness: 1 })); }); };
export { blade as leafOf, soft, hoop, dots };
