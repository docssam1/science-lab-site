// 교재 그림용 3D 부품: 3-2 3단원 「소리의 성질」(작은북, 소리굽쇠, 스피커, 트라이앵글, 고무줄 상자, 자, 실로폰, 팬파이프, 실 전화기, 종, 고래, 방음벽)
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { N } from './parts-land.js';
import { ball, seed } from './parts-water.js';
import { paperCup } from './parts-s51-u01.js';
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;
export const ghost = (c = 0x8fa7b8, o = 0.28) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false });
const quiet = m => { m.userData.noShadow = true; return m; };

// 작은북. bits: 종잇조각 튀는 높이(0이면 가만히)
export function drum(p, x, y, z, { r = 1.15, h = 0.9, bits = null, body = 0x2f6b4a } = {}) {
  const g = grp(p, x, y, z);
  cyl(g, r, r, h, paint(body), 0, h / 2, 0);
  cyl(g, r * 1.005, r * 1.005, h * 0.22, paint(0xf4efe2), 0, h / 2, 0);
  for (const v of [0.05, h - 0.05]) torus(g, r + 0.02, 0.07, metal(0xc9d0d8), 0, v, 0).rotation.x = H;
  N(8, i => { const a = i * PI / 4 + 0.2; line(g, [cos(a) * (r + 0.07), 0.05, sin(a) * (r + 0.07)], [cos(a) * (r + 0.07), h - 0.05, sin(a) * (r + 0.07)], metal(0xc9d0d8), 0.035); });
  cyl(g, r - 0.02, r - 0.02, 0.04, matte(0xf2e8cf, { roughness: 0.55 }), 0, h + 0.02, 0);
  if (bits !== null) N(34, i => { const a = seed(i) * 2 * PI, k = sqrt(seed(i + 31)) * r * 0.72, up = bits * (0.25 + seed(i + 7)); const m = box(g, 0.15, 0.018, 0.11, matte([0xd2553f, 0xe9b13c, 0x2f7a56, 0x8c4a63][i % 4]), cos(a) * k, h + 0.06 + up, sin(a) * k, 0.004); m.rotation.set(bits ? (seed(i + 3) - 0.5) * 1.6 : 0, seed(i + 9) * 6, bits ? (seed(i + 13) - 0.5) * 1.6 : 0); });
  return g;
}
// 북채. 끝이 (x, y, z), a는 손잡이가 누운 각
export function stick(p, x, y, z, { a = 0.5, len = 1.8, turn = 0, head = 0xe2b878 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn;
  const e = [cos(a) * len, sin(a) * len, 0]; quiet(line(g, [0, 0, 0], e, matte(0xd9a866, { roughness: 0.6 }), 0.06)); quiet(ball(g, 0, 0, 0, 0.13, 0.13, 0.13, matte(head))); return g;
}
export function mallet(p, x, y, z, { a = 0.6, len = 1.6, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; quiet(line(g, [0, 0, 0], [cos(a) * len, sin(a) * len, 0], matte(0xd9a866), 0.065));
  const h = cyl(g, 0.2, 0.2, 0.55, matte(0x3a3a40, { roughness: 0.65 }), 0, 0, 0); h.rotation.z = a; quiet(h); return g;
}
// 소리굽쇠. (x, y, z)는 손잡이 아래 끝. shake면 떨리는 모습(옅은 갈래)
export function fork(p, x, y, z, { s = 1, shake = false, rz = 0, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0, turn, rz);
  const m = metal(0xc6cdd6, { roughness: 0.22 });
  cyl(g, 0.11, 0.11, 0.95, m, 0, 0.56, 0); ball(g, 0, 0.1, 0, 0.19, 0.16, 0.19, m);
  const prong = (s2, mt, dx = 0) => tube(g, [[s2 * 0.03, 1.05, 0], [s2 * 0.24, 1.14, 0], [s2 * 0.34, 1.4, 0], [s2 * 0.34 + dx * 0.4, 2.2, 0], [s2 * 0.34 + dx, 3.1, 0]], 0.095, mt, { n: 90 });
  for (const s2 of [-1, 1]) { prong(s2, m); ball(g, s2 * 0.34, 3.1, 0, 0.095, 0.095, 0.095, m); if (shake) for (const d of [-0.15, 0.15]) quiet(prong(s2, ghost(0x7f93a6, 0.3), d)); }
  return g;
}
// 물 튐
export function splash(p, x, y, z, s = 1) {
  const m = paint(0x8fd0ee, { transparent: true, opacity: 0.9 });
  N(22, i => { const a = i * 2.399, k = (0.28 + 0.62 * seed(i + 2)) * s, up = (0.12 + 0.75 * seed(i + 11)) * s; quiet(ball(p, x + cos(a) * k, y + up, z + sin(a) * k * 0.6, 0.032 * s, 0.05 * s, 0.032 * s, m)); });
}
export const ripple = (p, x, y, z, r, o = 0.9) => quiet(torus(p, r, 0.022, paint(0xf2fbff, { transparent: true, opacity: o }), x, y, z)).rotation.x = H;
// 눕혀 놓은 스피커와 좁쌀
export function speaker(p, x, y, z, { jump = 0 } = {}) {
  const g = grp(p, x, y, z);
  box(g, 3.1, 0.7, 3.1, paint(0x3a3f45), 0, 0.35, 0, 0.16);
  torus(g, 1.22, 0.11, matte(0x23262a), 0, 0.72, 0).rotation.x = H;
  lathe(g, [[0, 0.71], [0.3, 0.72], [1.15, 0.77], [1.18, 0.72]], matte(0x565c63, { side: THREE.DoubleSide, roughness: 0.55 }), 0, 0, 0);
  ball(g, 0, 0.72, 0, 0.3, 0.1, 0.3, paint(0x2b2e33));
  N(120, i => { const a = seed(i) * 2 * PI, k = sqrt(seed(i + 57)) * 1.0, base = 0.8 + 0.04 * k + (k < 0.3 ? 0.07 : 0); ball(g, cos(a) * k, base + jump * seed(i + 5) * seed(i + 8) * 1.5, sin(a) * k, 0.045, 0.04, 0.045, matte(0xf0c043)); });
  return g;
}
// 트라이앵글(위 꼭짓점이 (x, y, z))
export function triangle(p, x, y, z, { s = 1, shake = false } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = metal(0xcdd4dc, { roughness: 0.2 });
  const tri = (dx, mt) => tube(g, [[0.55 + dx, -1.62, 0], [0.98 + dx, -1.62, 0], [0 + dx, 0, 0], [-0.98 + dx, -1.62, 0], [0.3 + dx, -1.62, 0]].map(q => new THREE.Vector3(...q)), 0.085, mt, { curve: 'catmullrom', n: 140 });
  const c = new THREE.CurvePath(); const V = (a, b) => new THREE.Vector3(a, b, 0);
  const pts = [V(0.55, -1.62), V(0.98, -1.62), V(0, 0), V(-0.98, -1.62), V(0.3, -1.62)];
  for (let i = 0; i < 4; i++) c.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
  mesh(g, new THREE.TubeGeometry(c, 300, 0.085, 14, false), m);
  for (const q of pts) ball(g, q.x, q.y, 0, 0.085, 0.085, 0.085, m);
  if (shake) for (const d of [-0.11, 0.11]) { const h = quiet(mesh(g, new THREE.TubeGeometry(c, 300, 0.075, 10, false), ghost(0x7f93a6, 0.26), d, d * 0.5, 0)); }
  line(g, [0, 0.05, 0], [0, 0.6, 0], matte(0x8c4a63), 0.03); torus(g, 0.16, 0.03, matte(0x8c4a63), 0, 0.76, 0);
  return g;
}
export const beater = (p, x, y, z, a = 0.4, len = 1.3) => { const g = grp(p, x, y, z); line(g, [0, 0, 0], [cos(a) * len, sin(a) * len, 0], metal(0xaeb8c3), 0.055); ball(g, 0, 0, 0, 0.075, 0.075, 0.075, metal(0xaeb8c3)); return g; };
// 빈 상자에 고무줄을 건 악기
export function bandBox(p, x, y, z, { shake = 1 } = {}) {
  const g = grp(p, x, y, z), c = matte(0xd9a866, { roughness: 0.8 });
  box(g, 4.2, 0.95, 2.3, c, 0, 0.475, 0, 0.06);
  box(g, 2.0, 0.03, 1.5, matte(0x5e4326), 0, 0.96, 0, 0.3);
  const cols = [0xd2553f, 0x2f7a56, 0x8c4a63, 0x3f9a96];
  N(4, i => { const zz = -0.55 + i * 0.37; const bow = i === shake ? 0.2 : 0; const path = (d, mt) => tube(g, [[-2.13, 0.3, zz], [-2.13, 1.02, zz], [0, 1.04, zz + d], [2.13, 1.02, zz], [2.13, 0.3, zz]], 0.04, mt, { curve: 'catmullrom', n: 120 }); path(0, matte(cols[i])); if (bow) for (const d of [-bow, bow]) quiet(path(d, ghost(cols[i], 0.4))); });
  return g;
}
// 책상 모서리에 자를 걸치고 책으로 누른 모습. len: 밖으로 내민 길이
export function rulerDesk(p, { len = 2.6, amp = 0.34, shake = true } = {}) {
  const top = 1.9, w = matte(0xd3a066), d = matte(0xb98553);
  box(p, 2.1, 0.24, 1.9, w, -1.05, top - 0.12, 0, 0.05);
  for (const x of [-1.9, -0.22]) for (const z of [-0.72, 0.72]) box(p, 0.2, top - 0.2, 0.2, d, x, (top - 0.2) / 2, z, 0.04);
  const inner = 1.5, ym = paint(0xf2cf5b), gm = () => ghost(0xd98a12, 0.55);
  const bar = (x0, x1, a, mt) => { const g = grp(p, x0, top + 0.045, 0.55); g.rotation.z = a; box(g, x1 - x0, 0.12, 0.5, mt, (x1 - x0) / 2, 0, 0, 0.02); return g; };
  bar(-inner, 0, 0, ym); const free = bar(0, len, 0, ym);
  N(Math.floor((inner + len) / 0.2), i => { const x = -inner + 0.1 + i * 0.2; box(p, 0.02, 0.004, i % 5 ? 0.14 : 0.24, matte(0x6b5418), x, top + 0.094, 0.3 + (i % 5 ? 0.07 : 0.12), 0.001); });
  if (shake) for (const s of [-1, 1]) quiet(bar(0, len, s * amp / Math.max(len, 1.0), gm()));
  const b = grp(p, -0.75, top + 0.09, 0.45); b.rotation.y = 0.06; box(b, 1.3, 0.5, 1.15, paint(0x2f6b4a), 0, 0.25, 0, 0.05); box(b, 1.2, 0.34, 1.17, matte(0xfbf6e8), 0.08, 0.25, 0, 0.02);
  return { tip: [len, top + 0.06, 0.55], edge: [0, top + 0.1, 0.8], book: [-0.75, top + 0.75, 0.45] };
}
// 실로폰. 왼쪽이 긴 음판
export function xylophone(p, x, y, z, { n = 8 } = {}) {
  const g = grp(p, x, y, z), cols = [0xd2553f, 0xef8434, 0xe9b13c, 0x7ba148, 0x3f9a96, 0x4a78a8, 0x6b5b95, 0x8c4a63];
  for (const s of [-1, 1]) line(g, [-2.45, 0.3, s * 0.95], [2.45, 0.3, s * 0.42], matte(0xb97f45, { roughness: 0.6 }), 0.13);
  for (const xx of [-2.4, 2.4]) box(g, 0.26, 0.3, xx < 0 ? 2.2 : 1.15, matte(0xa9713c), xx, 0.15, 0, 0.05);
  const at = {};
  N(n, i => { const u = i / (n - 1), L = 2.55 - 1.3 * u, xx = -1.95 + i * 0.56; box(g, 0.42, 0.14, L, paint(cols[i]), xx, 0.5, 0, 0.05); for (const s of [-1, 1]) ball(g, xx, 0.58, s * (L / 2 - 0.2), 0.055, 0.04, 0.055, metal(0xd5dae0)); at['b' + i] = [x + xx, y + 0.6, z]; });
  return at;
}
// 팬파이프. 왼쪽이 긴 관. 위 끝을 가지런히 맞춘다.
export function panpipe(p, x, y, z, { n = 7, top = 3.6 } = {}) {
  const g = grp(p, x, y, z), at = {};
  N(n, i => { const L = 3.2 - i * 0.33, xx = -(n - 1) * 0.2 + i * 0.4; const m = cyl(g, 0.18, 0.18, L, matte(0xd9a866, { roughness: 0.55 }), xx, top - L / 2, 0); cyl(g, 0.19, 0.19, 0.1, matte(0x9b6a3a), xx, top - L, 0); torus(g, 0.14, 0.04, matte(0x9b6a3a), xx, top, 0).rotation.x = H; cyl(g, 0.12, 0.12, 0.02, matte(0x3a2a1a), xx, top + 0.005, 0); at['p' + i] = [x + xx, y + top - L / 2, z]; });
  box(g, n * 0.4 + 0.14, 0.24, 0.44, paint(0x2f6b4a), 0, top - 0.55, 0.02, 0.05);
  return at;
}
// 실 전화기 컵: 입구가 dir(+1 오른쪽, -1 왼쪽)의 반대쪽을 본다. (x, y, z)는 바닥(실이 나오는 곳)
export function phoneCup(p, x, y, z, dir, s = 0.62) {
  const g = grp(p, x, y, z); g.rotation.z = dir * H; paperCup(g, 0, 0, 0, s); return g;
}
export function clipPin(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); tube(g, [[-0.3, 0, -0.08], [0.3, 0, -0.08], [0.34, 0, 0], [0.3, 0, 0.08], [-0.24, 0, 0.08], [-0.28, 0, 0.02], [0.2, 0, 0]], 0.025, metal(0xaeb8c3), { n: 80 }); return g; }
// 성덕 대왕 신종과 종 걸이
export function bigBell(p, x, z, { log = true } = {}) {
  const g = grp(p, x, 0, z), bronze = new THREE.MeshStandardMaterial({ color: 0x5f7a66, roughness: 0.42, metalness: 0.65 }), dk = new THREE.MeshStandardMaterial({ color: 0x3f5546, roughness: 0.45, metalness: 0.65 }), lt = new THREE.MeshStandardMaterial({ color: 0x8aa087, roughness: 0.4, metalness: 0.6 });
  lathe(g, [[1.42, 0.95], [1.5, 1.05], [1.48, 1.35], [1.45, 2.2], [1.36, 3.0], [1.18, 3.65], [0.85, 4.05], [0.4, 4.2], [0, 4.22]], bronze, 0, 0, 0);
  lathe(g, [[1.3, 0.97], [1.42, 0.95]], dk, 0, 0, 0); cyl(g, 1.3, 1.3, 0.02, matte(0x1d2620), 0, 0.98, 0);
  for (const [yy, r] of [[1.12, 1.505], [1.4, 1.495], [3.15, 1.34], [3.45, 1.255]]) torus(g, r, 0.035, lt, 0, yy, 0).rotation.x = H;
  N(40, i => { const a = i * PI / 20; ball(g, cos(a) * 1.5, 1.26, sin(a) * 1.5, 0.055, 0.075, 0.055, lt); });
  for (const a0 of [H - 0.85, H + 0.85]) { const q = grp(g, cos(a0) * 1.2, 3.02, sin(a0) * 1.2); q.rotation.y = H - a0; box(q, 0.65, 0.55, 0.06, dk, 0, 0, 0.1, 0.02); N(9, i => ball(q, -0.2 + (i % 3) * 0.2, -0.16 + Math.floor(i / 3) * 0.16, 0.15, 0.05, 0.05, 0.04, lt)); }
  for (const a0 of [H]) { const q = grp(g, 0, 1.9, 1.47); torus(q, 0.33, 0.05, lt, 0, 0, 0); ball(q, 0, 0, 0, 0.2, 0.2, 0.07, lt); N(8, i => ball(q, cos(i * PI / 4) * 0.22, sin(i * PI / 4) * 0.22, 0.02, 0.07, 0.07, 0.04, lt)); }
  for (const s of [-1, 1]) { const f = grp(g, s * 0.92, 2.2, 1.14); f.rotation.y = s * 0.68; ball(f, 0, 0.18, 0, 0.09, 0.1, 0.05, lt); ball(f, 0, -0.08, 0, 0.12, 0.2, 0.05, lt); tube(f, [[-0.24, -0.34, 0], [0, -0.26, 0.02], [0.26, -0.3, 0]], 0.045, lt); tube(f, [[s * 0.06, 0, 0], [s * 0.32, 0.18, 0], [s * 0.2, 0.5, 0], [s * 0.34, 0.66, 0]], 0.028, lt); }
  cyl(g, 0.17, 0.17, 0.8, bronze, -0.18, 4.6, 0); for (const v of [4.35, 4.6, 4.85, 5.02]) torus(g, 0.18, 0.04, lt, -0.18, v, 0).rotation.x = H;
  tube(g, [[0.05, 4.15, 0], [0.12, 4.7, 0], [0.36, 4.85, 0], [0.56, 4.6, 0], [0.5, 4.2, 0]], 0.13, bronze);
  const wood = matte(0x8a3f2c, { roughness: 0.65 });
  for (const s of [-1, 1]) { box(g, 0.36, 5.4, 0.36, wood, s * 2.45, 2.7, 0, 0.05); box(g, 0.75, 0.3, 0.75, matte(0xb3aca0), s * 2.45, 0.15, 0, 0.06); }
  box(g, 5.7, 0.4, 0.5, wood, 0, 5.45, 0, 0.06); box(g, 6.0, 0.14, 0.62, matte(0x2f6b4a), 0, 5.72, 0, 0.04);
  line(g, [0.2, 4.75, 0], [0.2, 5.3, 0], metal(0x4a4f55), 0.1);
  if (log) { const l = cyl(g, 0.17, 0.17, 1.9, matte(0xb97f45, { roughness: 0.7 }), 0, 1.9, 2.85, 24); l.rotation.x = H; for (const zz of [2.4, 3.4]) line(g, [0, 2.06, zz], [0, 5.3, zz * 0.12], matte(0xd9c9a8), 0.028); }
}
// 혹등고래(머리가 +x)
export function whale(p, x, y, z, { s = 1, turn = 0, tilt = 0, color = 0x3f5f78, belly = 0xd9e3e6 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0, turn, tilt);
  const geo = new THREE.SphereGeometry(1, 96, 64), a = geo.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), t = (X + 1) / 2, k = 0.22 + 0.78 * Math.pow(Math.min(1, t * 1.35), 0.8); const yy = Y * 0.62 * k + 0.16 * (1 - t) * (1 - t); a.setXYZ(i, X * 2.3, yy, Z * 0.66 * k); const c = new THREE.Color(Y < -0.12 && X > -0.35 ? belly : color); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  mesh(g, geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.5 }), 0, 0, 0);
  const flat = (pts, th, mt) => { const sh = new THREE.Shape(); sh.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) sh.lineTo(...pts[i]); return new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.04, bevelSegments: 3 }); };
  const tail = mesh(g, flat([[0, 0], [-0.55, 0.85], [-0.85, 0.9], [-0.62, 0.08], [-0.66, 0], [-0.62, -0.08], [-0.85, -0.9], [-0.55, -0.85]], 0.05, null), paint(color), -2.12, 0.18, 0); tail.rotation.x = H - 0.8;
  for (const sd of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.55, -0.1, 0.45, -0.45); for (let i = 1; i <= 6; i++) { const u = i / 6; sh.quadraticCurveTo(0.45 - u * 1.25 + 0.2, -0.45 - u * 1.15 + 0.02, 0.45 - u * 1.4, -0.45 - u * 1.25); } sh.quadraticCurveTo(-1.3, -1.85, -1.1, -1.5); sh.quadraticCurveTo(-0.45, -0.9, -0.45, -0.1); sh.closePath();
    const f = mesh(g, new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 4 }), paint(sd > 0 ? 0x5f86a3 : 0x2f4c63), 0.75, -0.25, sd * 0.56); f.rotation.x = -sd * 0.38; }
  for (const yy of [-0.34, -0.42, -0.49, -0.55]) for (const sd of [-1, 1]) { const pts = []; for (let i = 0; i <= 10; i++) { const X = -0.15 + i * 0.094, t = (X + 1) / 2, k = 0.22 + 0.78 * Math.pow(Math.min(1, t * 1.35), 0.8), hh = 0.62 * k, lift = 0.16 * (1 - t) * (1 - t), v = Math.max(-0.97, (yy * (1 - 0.35 * i / 10)) / 0.62), rr = Math.sqrt(1 - X * X); const yn = Math.max(-rr * 0.99, v * rr * 1.25); pts.push([X * 2.3, yn * hh + lift, sd * Math.sqrt(Math.max(0, 1 - X * X - yn * yn)) * 0.66 * k * 1.012]); } tube(g, pts, 0.017, matte(0x6d8a9c)); }
  for (const [X, Y, Z] of [[0.86, 0.3, 0.12], [0.9, 0.24, 0.24], [0.945, 0.16, 0.1], [0.8, 0.37, 0.08], [0.93, 0.12, 0.26], [0.975, 0.04, 0.14]]) for (const sd of [-1, 1]) { const t = (X + 1) / 2, k = 0.22 + 0.78 * Math.pow(Math.min(1, t * 1.35), 0.8); const n = Math.min(1, 0.995 / Math.hypot(X, Y, Z)); ball(g, X * n * 2.3, Y * n * 0.62 * k + 0.16 * (1 - t) * (1 - t) + 0.04, sd * Z * n * 0.66 * k, 0.09, 0.075, 0.09, paint(0x8fb0c6)); }
  const fin = mesh(g, flat([[0, 0], [0.55, 0], [0.05, 0.3]], 0.05, null), paint(color), -0.85, 0.34, -0.02);
  for (const sd of [-1, 1]) { ball(g, 1.55, -0.02, sd * 0.55, 0.075, 0.075, 0.05, paint(0x15181c)); ball(g, 1.57, 0.0, sd * 0.595, 0.022, 0.022, 0.012, matte(0xffffff)); tube(g, [[1.05, -0.2, sd * 0.62], [1.7, -0.16, sd * 0.5], [2.15, 0.0, sd * 0.2]], 0.018, matte(0x23384a)); }
  return g;
}
// 방음벽
export function soundWall(p, x, z, { n = 6, h = 2.1 } = {}) {
  for (let i = 0; i <= n; i++) box(p, 0.16, h + 0.15, 0.2, metal(0x7d8792), x - n * 0.6 + i * 1.2, (h + 0.15) / 2, z, 0.02);
  for (let i = 0; i < n; i++) { const xx = x - n * 0.6 + 0.6 + i * 1.2; box(p, 1.06, h * 0.55, 0.1, matte(0x6d9a7e), xx, h * 0.275, z, 0.02); const m = box(p, 1.06, h * 0.42, 0.05, glass(0xbfe0ee, 0.45), xx, h * 0.77, z, 0.01); m.userData.noShadow = true; box(p, 1.1, 0.08, 0.14, metal(0x7d8792), xx, h, z, 0.02); }
}
