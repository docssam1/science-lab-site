// 교재 그림용 3D 부품: 4-2 2단원 「생물과 환경」(새, 고라니, 물고기, 두더지, 지렁이, 불가사리, 버섯, 공장, 관).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { ball, seed } from './parts-water.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const eyes = (g, x, y, z, r = 0.03) => { for (const s of [-1, 1]) ball(g, x, y, z * s, r, r, r, matte(0x1c2024)); };

// 다리가 긴 새. 오른쪽(+x)을 본다. kind: heron 왜가리, stork 황새, crane 흑두루미
export function wader(p, x, y, z, s = 1, { kind = 'stork', turn = 0, bend = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const c = { heron: [0x8fa3b3, 0xe9eef2, 0x2f3b45, 0xe0a63c, 0xb08a52], stork: [0xf6f4ee, 0xf6f4ee, 0x23262b, 0x2a2d31, 0xc8352f], crane: [0x565c63, 0xf4f3ef, 0x2b2f34, 0xc9a86a, 0x3a3733] }[kind];
  const [body, neck, wing, beak, leg] = c.map(v => matte(v));
  for (const k of [-1, 1]) { tube(g, [[-0.05, 1.0, 0.1 * k], [-0.13, 0.55, 0.12 * k], [0.02 + 0.1 * k, 0.02, 0.13 * k]], 0.028, leg); for (const a of [-0.5, 0, 0.5]) line(g, [0.02 + 0.1 * k, 0.02, 0.13 * k], [0.19 + 0.1 * k, 0.02, 0.13 * k + 0.09 * a], leg, 0.016); }
  const b = ball(g, -0.08, 1.14, 0, 0.5, 0.29, 0.27, body); b.rotation.z = 0.16;
  for (const k of [-1, 1]) { const w = ball(g, -0.18, 1.17, 0.17 * k, 0.42, 0.19, 0.13, kind === 'stork' ? body : wing); w.rotation.z = 0.16; const t = ball(g, -0.52, 1.06, 0.1 * k, 0.3, 0.09, 0.09, wing); t.rotation.z = 0.28; }
  const hx = 0.56 + 0.2 * bend, hy = 1.86 - 1.0 * bend;
  tube(g, [[0.28, 1.24, 0], [0.46 + 0.12 * bend, 1.42 - 0.1 * bend, 0], [0.4 + 0.32 * bend, 1.64 - 0.56 * bend, 0], [hx, hy, 0]], 0.082, neck);
  ball(g, hx + 0.03, hy + 0.02, 0, 0.14, 0.115, 0.11, neck); eyes(g, hx + 0.08, hy + 0.05, 0.1, 0.022);
  const bk = mesh(g, new THREE.ConeGeometry(0.045, 0.5, 14), beak, hx + 0.36, hy - 0.02 - 0.08 * bend, 0); bk.rotation.z = -H - 0.14 - 0.7 * bend;
  if (kind === 'crane') ball(g, hx + 0.05, hy + 0.12, 0, 0.07, 0.035, 0.05, matte(0xc7352c));
  if (kind === 'heron') { tube(g, [[hx + 0.05, hy + 0.1, 0], [hx - 0.1, hy + 0.11, 0], [hx - 0.32, hy + 0.02, 0]], 0.022, wing); }
  if (kind === 'stork') for (const k of [-1, 1]) ball(g, hx + 0.08, hy + 0.05, 0.096 * k, 0.04, 0.03, 0.012, matte(0xc8352f));
  return g;
}
// 고라니: 뿔이 없는 작은 사슴
export function deer(p, x, y, z, s = 1, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const f = matte(0xb0814f), d = matte(0x7a5434), l = matte(0xe9d8bb);
  const b = ball(g, 0, 0.82, 0, 0.6, 0.32, 0.27, f); b.rotation.z = 0.04;
  for (const a of [-0.36, 0.34]) for (const k of [-1, 1]) { tube(g, [[a, 0.75, 0.15 * k], [a + (a < 0 ? -0.08 : 0.03), 0.4, 0.17 * k], [a, 0.04, 0.17 * k]], 0.05, f); ball(g, a + 0.02, 0.045, 0.17 * k, 0.07, 0.045, 0.055, d); }
  tube(g, [[0.42, 0.9, 0], [0.62, 1.16, 0], [0.68, 1.34, 0]], 0.13, f); ball(g, 0.73, 1.42, 0, 0.2, 0.17, 0.17, f); ball(g, 0.9, 1.37, 0, 0.14, 0.1, 0.11, f); ball(g, 1.01, 1.39, 0, 0.045, 0.04, 0.05, matte(0x2a2220));
  for (const k of [-1, 1]) { const e = ball(g, 0.64, 1.63, 0.13 * k, 0.065, 0.17, 0.05, f); e.rotation.x = 0.4 * k; e.rotation.z = 0.15; const i = ball(g, 0.67, 1.63, 0.13 * k, 0.04, 0.12, 0.035, l); i.rotation.x = 0.4 * k; i.rotation.z = 0.15; }
  eyes(g, 0.86, 1.46, 0.13, 0.028); ball(g, -0.58, 0.9, 0, 0.09, 0.11, 0.09, l); return g;
}
export function fish(p, x, y, z, s = 1, { turn = 0, color = 0xc98a3c, belly = 0xf0d9a4, tilt = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0, turn, tilt); const m = paint(color);
  ball(g, 0, 0, 0, 0.34, 0.17, 0.09, m); ball(g, 0.03, -0.05, 0, 0.27, 0.11, 0.095, paint(belly));
  const t = mesh(g, new THREE.ConeGeometry(0.17, 0.24, 3), m, -0.4, 0, 0); t.rotation.z = -H; t.scale.z = 0.25;
  const fn = mesh(g, new THREE.ConeGeometry(0.11, 0.17, 3), m, -0.04, 0.19, 0); fn.scale.z = 0.25; eyes(g, 0.21, 0.035, 0.08, 0.028); return g;
}
export function starfish(p, x, y, z, s = 1, { color = 0xe07a3f, turn = 0.3, tilt = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(tilt, turn, 0);
  N(5, i => { const a = i * 2 * PI / 5, m = mesh(g, new THREE.ConeGeometry(0.11, 0.42, 16), matte(color), 0.19 * cos(a), 0, 0.19 * sin(a)); m.rotation.set(0, -a, -H); m.scale.x = 0.55; }); ball(g, 0, 0.01, 0, 0.13, 0.07, 0.13, matte(color));
  N(14, i => { const a = (i % 5) * 2 * PI / 5, r = 0.06 + 0.07 * Math.floor(i / 5); ball(g, r * cos(a), 0.07 - r * 0.12, r * sin(a), 0.016, 0.016, 0.016, matte(0xf8d9a8)); }); return g;
}
// 넓적한 바닷말(미역)
export function kelp(p, x, y, z, h = 1.4, { color = 0x5d6b2a, ph = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = ph; const m = matte(color, { side: THREE.DoubleSide });
  for (let k = 0; k < 4; k++) { const geo = new THREE.PlaneGeometry(0.3, h * (1 - k * 0.14), 4, 22), a = geo.attributes.position, hh = h * (1 - k * 0.14);
    for (let i = 0; i < a.count; i++) { const t = a.getY(i) / hh + 0.5; a.setX(i, a.getX(i) * (0.25 + sin(t * PI) * (0.85 + 0.2 * sin(t * 19 + k)))) ; a.setZ(i, 0.09 * sin(t * 8 + k * 2)); a.setX(i, a.getX(i) + 0.12 * sin(t * 4 + k) * t); a.setY(i, a.getY(i) + hh / 2); }
    geo.computeVertexNormals(); const l = mesh(g, geo, m, (k - 1.5) * 0.11, 0, (k % 2) * 0.1 - 0.05); l.rotation.y = k * 0.8 - 1.2; l.rotation.z = (1.5 - k) * 0.12; }
  return g;
}
// 물속 풀(검정말)
export function weed(p, x, y, z, h = 0.9, c = 0x3f8f4a) {
  for (let k = 0; k < 3; k++) { const dx = (k - 1) * 0.16, hh = h * (0.75 + 0.25 * seed(x * 3 + k)), pt = t => [x + dx * (0.3 + t) + 0.06 * sin(t * 7 + k), y + hh * t, z + 0.04 * sin(t * 5 + k)];
    tube(p, N(7, i => pt(i / 6)), 0.018, matte(c)); N(9, i => { const q = pt((i + 1) / 10); for (const a of [-1, 1]) { const l = ball(p, q[0] + 0.07 * a, q[1], q[2], 0.08, 0.018, 0.03, matte(c)); l.rotation.z = 0.5 * a; } }); }
}
export function mushroom(p, x, y, z, s = 1, { cap = 0xa8622f } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.z = (seed(x + z) - 0.5) * 0.25;
  lathe(g, [[0, 0], [0.085, 0], [0.065, 0.14], [0.06, 0.3], [0, 0.3]], matte(0xf0e4cd), 0, 0, 0, 24);
  lathe(g, [[0, 0.27], [0.23, 0.26], [0.215, 0.33], [0.14, 0.41], [0, 0.445]], matte(cap), 0, 0, 0, 36); return g;
}
export function log(p, x, y, z, len = 1.8, r = 0.22, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; const b = cyl(g, r, r * 1.06, len, matte(0x6f4c32), 0, r, 0, 24); b.rotation.z = H;
  for (const k of [-1, 1]) { const e = cyl(g, r * 0.86, r * 0.86, 0.04, matte(0xd2ad78), k * (len / 2 + 0.01), r, 0, 24); e.rotation.z = H; const t = torus(g, r * 0.45, 0.012, matte(0x9a7248), k * (len / 2 + 0.035), r, 0); t.rotation.y = H; }
  return g;
}
export function leaf(p, x, y, z, s = 1, c = 0xb9752f, turn = 0, tilt = 0) {
  const sh = new THREE.Shape(); sh.moveTo(-0.3, 0); sh.quadraticCurveTo(-0.08, 0.2, 0.3, 0); sh.quadraticCurveTo(-0.08, -0.2, -0.3, 0);
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(tilt, turn, (seed(x * 9 + z) - 0.5) * 0.35);
  const m = mesh(g, new THREE.ShapeGeometry(sh, 16), matte(c, { side: THREE.DoubleSide }), 0, 0, 0); m.rotation.x = -H; line(g, [-0.33, 0.006, 0], [0.25, 0.006, 0], matte(0x7a5434), 0.007); return g;
}
// 지렁이: 마디가 있는 분홍 갈색 관
export function worm(p, x, y, z, s = 1, { turn = 0, flat = false } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const pts = N(9, i => { const t = i / 8 - 0.5; return flat ? [t * 1.0, 0.05, 0.11 * sin(t * 9)] : [t * 1.0, 0.11 * sin(t * 9), 0.06]; });
  tube(g, pts, 0.055, paint(0xc46f62)); for (const q of [pts[0], pts[8]]) ball(g, ...q, 0.055, 0.055, 0.055, paint(0xc46f62)); ball(g, ...pts[6], 0.066, 0.066, 0.066, paint(0xdb9683)); return g;
}
export function mole(p, x, y, z, s = 1, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const f = matte(0x4d4643), pink = matte(0xe6a89b);
  ball(g, -0.05, 0, 0, 0.42, 0.24, 0.24, f); ball(g, 0.3, -0.01, 0, 0.2, 0.16, 0.16, f);
  const n = mesh(g, new THREE.ConeGeometry(0.085, 0.2, 18), pink, 0.52, -0.03, 0); n.rotation.z = -H; ball(g, 0.62, -0.03, 0, 0.035, 0.035, 0.035, pink); eyes(g, 0.4, 0.06, 0.12, 0.018);
  for (const k of [-1, 1]) { const h = ball(g, 0.26, -0.17, 0.2 * k, 0.12, 0.05, 0.11, pink); h.rotation.y = 0.5 * k; for (let i = 0; i < 3; i++) line(g, [0.3, -0.17, 0.25 * k], [0.45, -0.19, (0.17 + i * 0.07) * k], pink, 0.016); ball(g, -0.3, -0.2, 0.17 * k, 0.09, 0.04, 0.06, pink); }
  tube(g, [[-0.45, -0.02, 0], [-0.55, 0.01, 0], [-0.62, 0.06, 0]], 0.025, pink); return g;
}
// 먼지·연기 덩이
export const puffs = (p, x, y, z, n, s, c = 0x8b8785, { dx = 0.34, dy = 0.3 } = {}) => N(n, i => { const q = s * (0.55 + 0.11 * i), m = ball(p, x + dx * i + 0.06 * sin(i * 3), y + dy * i, z, q, q * 0.82, q, matte(c, { transparent: true, opacity: Math.max(0.45, 0.95 - i * 0.08), roughness: 1 })); m.userData.noShadow = true; });
export function factory(p, x, y, z, s = 1, { smoke = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); box(g, 2.0, 0.85, 1.1, matte(0xcfc8bb), 0, 0.43, 0, 0.03);
  N(3, i => { const sh = new THREE.Shape(); sh.moveTo(-0.32, 0); sh.lineTo(0.32, 0); sh.lineTo(-0.32, 0.34); const m = mesh(g, new THREE.ExtrudeGeometry(sh, { depth: 1.1, bevelEnabled: false }), matte(0x8f5f4a), -0.67 + i * 0.66, 0.85, -0.55); });
  N(4, i => box(g, 0.28, 0.26, 0.03, paint(0x86b4cc), -0.68 + i * 0.45, 0.48, 0.56, 0.01));
  for (const [a, h] of [[0.45, 2.2], [0.9, 1.8]]) { cyl(g, 0.13, 0.17, h, matte(0xb9b1a6), a, h / 2, -0.3, 32); cyl(g, 0.145, 0.145, 0.14, matte(0xa8453a), a, h - 0.12, -0.3, 32); if (smoke) puffs(g, a, h + 0.18, -0.3, 5, 0.2, 0x77726f); }
  return g;
}
// 물을 내보내는 관
export function drain(p, x, y, z, { len = 0.9, r = 0.17, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; const t = cyl(g, r, r, len, matte(0x8d9296), 0, 0, 0, 32); t.rotation.x = H; const a = torus(g, r, 0.035, matte(0x6d7276), 0, 0, len / 2); const b = mesh(g, new THREE.CircleGeometry(r * 0.82, 30), matte(0x25282b), 0, 0, len / 2 + 0.006); return g;
}
export function bottleTrash(p, x, y, z, s = 1, { c = 0x8fd0e0, turn = 0, tip = H - 0.2 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0, turn, tip); const m = paint(c, { transparent: true, opacity: 0.85 });
  lathe(g, [[0, -0.28], [0.12, -0.28], [0.12, 0.12], [0.05, 0.22], [0.05, 0.3], [0, 0.3]], m, 0, 0, 0, 24); cyl(g, 0.058, 0.058, 0.06, paint(0x2f6b4a), 0, 0.31, 0, 20); return g;
}
export function can(p, x, y, z, s = 1, { c = 0xc8453a, turn = 0, tip = H } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0.1, turn, tip); cyl(g, 0.11, 0.11, 0.32, paint(c), 0, 0, 0, 28); for (const k of [-1, 1]) cyl(g, 0.1, 0.1, 0.03, metal(0xcfd6db), 0, 0.17 * k, 0, 28); return g;
}
export function plasticBag(p, x, y, z, s = 1, c = 0xf4f4f0) {
  const g = new THREE.IcosahedronGeometry(1, 2), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); v.multiplyScalar(1 + 0.35 * sin(v.x * 7 + v.y * 5) * cos(v.z * 6)); a.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); const m = mesh(p, g, matte(c, { flatShading: true }), x, y, z); m.scale.set(0.26 * s, 0.17 * s, 0.2 * s); return m;
}
