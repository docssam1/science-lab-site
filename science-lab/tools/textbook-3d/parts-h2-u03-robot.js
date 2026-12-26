// 고1 통합과학2 3단원 3D 부품(2): 로봇 팔, 배달·청소·돌봄·수술 로봇, 자율 주행차와 화물차, 도로.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { N, mix, ss, fbm, child } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { taper } from './parts-h1-u01.js';
import { person, quiet } from './parts-s62-u04.js';
import { slab, clear, hairs, tubeStrip } from './parts-h2-u03.js';

const { sin, cos, sqrt, abs, max, min, atan2, PI } = Math, H = PI / 2, GA = 2.39996;
const V = a => new THREE.Vector3(...a);
const od = (m, n) => { m.renderOrder = n; return m; };
const WHITE = () => paint(0xf2f3f0, { roughness: 0.3 }), GREEN = () => paint(0x2f6b4a, { roughness: 0.34 }), DARK = () => paint(0x2a3036, { roughness: 0.4 });
const rubber = () => matte(0x24282c, { roughness: 0.92 });
const lamp = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
const orient = (m, from, to) => { m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(to).sub(V(from)).normalize()); return m; };

// 관절: 둥근 몸통 + 양쪽 덮개와 나사
export function joint(p, at, r, len, axis = [0, 0, 1], { body = WHITE(), capm = GREEN() } = {}) {
  const g = grp(p, ...at); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(axis).normalize());
  lathe(g, [[0, -len / 2], [r * 0.82, -len / 2], [r, -len / 2 + r * 0.18], [r, len / 2 - r * 0.18], [r * 0.82, len / 2], [0, len / 2]], body, 0, 0, 0, 48);
  for (const s of [-1, 1]) {
    lathe(g, [[0, 0], [r * 0.72, 0], [r * 0.68, r * 0.12], [r * 0.3, r * 0.17], [0, r * 0.17]], capm, 0, s * len / 2, 0, 40).scale.y = s;
    for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI; cyl(g, r * 0.05, r * 0.05, 0.02, metal(), r * 0.54 * cos(a), s * (len / 2 + r * 0.14), r * 0.54 * sin(a), 12); }
    torus(g, r * 1.005, r * 0.03, DARK(), 0, s * (len / 2 - r * 0.2), 0).rotation.x = H;
  }
  return g;
}
// 팔 마디: 두 점 사이를 잇는 부드러운 몸통
export function link(p, a, b, r1, r2, mat = WHITE()) {
  const A = V(a), B = V(b), M = A.clone().lerp(B, 0.5);
  return taper(p, [a, A.clone().lerp(B, 0.25).toArray(), M.toArray(), A.clone().lerp(B, 0.75).toArray(), b], t => mix(r1, r2, t) * (1 + 0.1 * (1 - abs(t - 0.5) * 2) * -0.6), mat, { seg: 30, around: 28 });
}
// 집게: at 손목, dir 방향. gap 벌린 폭
export function gripper(p, at, dir = [0, -1, 0], gap = 0.2, s = 1) {
  const g = grp(p, ...at); g.scale.setScalar(s); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), V(dir).normalize());
  cyl(g, 0.2, 0.2, 0.14, metal(0x9aa5ad), 0, -0.07, 0, 32); box(g, gap * 2 + 0.22, 0.2, 0.3, DARK(), 0, -0.24, 0, 0.05);
  for (const k of [-1, 1]) { box(g, 0.09, 0.56, 0.2, metal(0xbfc6cc), k * (gap + 0.05), -0.6, 0, 0.03); box(g, 0.035, 0.26, 0.18, rubber(), k * (gap - 0.012), -0.74, 0, 0.012); cyl(g, 0.045, 0.045, 0.34, metal(0x6d767e), k * gap * 0.8, -0.3, 0, 16).rotation.x = H; }
  return g;
}
// ── 실험실 로봇 팔. reach: 손목이 갈 자리
export function labArm(p, x, z, { wrist = [1.6, 2.1, 0.3], tubeIn = true, s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  lathe(g, [[0, 0], [0.85, 0], [0.92, 0.06], [0.9, 0.2], [0.66, 0.26], [0.55, 0.5], [0, 0.5]], WHITE(), 0, 0, 0, 56);
  torus(g, 0.9, 0.03, DARK(), 0, 0.14, 0).rotation.x = H;
  for (let i = 0; i < 4; i++) { const a = i * H + PI / 4; cyl(g, 0.07, 0.07, 0.06, metal(), 0.76 * cos(a), 0.25, 0.76 * sin(a), 16); }
  cyl(g, 0.05, 0.05, 0.02, lamp(0x6fe0a8), 0, 0.4, 0.56, 16).rotation.x = H;
  const sh = [0, 1.0, 0], [wx, wy, wz] = wrist, el = [wx * 0.14 - 0.25, 3.05, wz * 0.3], wr = [wx, wy + 0.55, wz];
  cyl(g, 0.45, 0.5, 0.45, WHITE(), 0, 0.66, 0, 48);
  const ax = V(el).sub(V(sh)).cross(V(wr).sub(V(el))).normalize(); if (ax.z < 0) ax.negate(); const n = ax.toArray();
  const off = (q, k) => V(q).addScaledVector(ax, k).toArray();
  joint(g, sh, 0.42, 0.95, n); link(g, off(sh, 0.42), off(el, 0.42), 0.27, 0.21); joint(g, off(el, 0.3), 0.33, 0.8, n); link(g, off(el, -0.02), off(wr, -0.02), 0.2, 0.15); joint(g, wr, 0.23, 0.56, n);
  cyl(g, 0.15, 0.15, 0.3, WHITE(), wx, wy + 0.3, wz, 32);
  gripper(g, [wx, wy + 0.2, wz], [0, -1, 0], 0.2, 1);
  tube(g, [off(sh, 0.62), off([sh[0] - 0.55, 2.1, sh[2]], 0.62), off(el, 0.72)], 0.035, DARK());
  tube(g, [off(el, 0.66), off(V(el).lerp(V(wr), 0.5).add(new THREE.Vector3(0, 0.45, 0)).toArray(), 0.3), off(wr, 0.3)], 0.03, DARK());
  if (tubeIn) testTube(g, wx, wy - 1.45, wz);
  return { shoulder: [x + sh[0] * s, sh[1] * s, z + 0.5 * s], elbow: [x + el[0] * s, (el[1] + 0.3) * s, z + el[2] * s], wrist: [x + wr[0] * s, wr[1] * s, z + wr[2] * s], gripper: [x + (wx + 0.3) * s, (wy - 0.45) * s, z + wz * s], tube: [x + wx * s, (wy - 1.1) * s, z + wz * s], base: [x + 0.8 * s, 0.2 * s, z + 0.4 * s] };
}
export function testTube(p, x, y, z, { liquid = 0xf08aa6, level = 0.55, cap: c = 0x2f6b4a, h = 1.05 } = {}) {
  const g = grp(p, x, y, z);
  od(lathe(g, [[0, 0], [0.09, 0.02], [0.14, 0.1], [0.15, 0.2], [0.15, h]], clear(0xd5e8f3, 0.34), 0, 0, 0, 32), 3);
  od(lathe(g, [[0, 0.02], [0.08, 0.04], [0.125, 0.11], [0.132, 0.2], [0.132, level], [0, level]], clear(liquid, 0.8), 0, 0, 0, 32), 2);
  for (const k of [-1, 1]) quiet(line(g, [0.15 * k, 0.18, 0], [0.15 * k, h, 0], clear(0x7fa9bd, 0.8), 0.01));
  lathe(g, [[0, h - 0.04], [0.18, h - 0.04], [0.18, h + 0.16], [0.14, h + 0.2], [0, h + 0.2]], paint(c), 0, 0, 0, 32);
  return g;
}
export function rack(p, x, y, z, { n = 6, rows = 2, colors = [0xf08aa6, 0xf2c14e, 0x6fbf8f, 0x6fa8dc], skip = [] } = {}) {
  const g = grp(p, x, y, z), w = n * 0.46 + 0.2, d = rows * 0.5 + 0.14, m = WHITE();
  slab(g, w, d, 0.12, 0.1, m, 0, 0, 0, 0.03);
  for (const a of [-1, 1]) box(g, 0.1, 0.55, d - 0.1, m, a * (w / 2 - 0.08), 0.38, 0, 0.03);
  for (let j = 0; j <= rows; j++) box(g, w - 0.1, 0.09, 0.07, m, 0, 0.62, -d / 2 + 0.08 + j * (d - 0.16) / rows, 0.02);
  for (let i = 0; i <= n; i++) box(g, 0.06, 0.09, d - 0.1, m, -w / 2 + 0.11 + i * (w - 0.22) / n, 0.62, 0, 0.02);
  N(n, i => N(rows, j => { if (skip.includes(i + j * n)) return; testTube(g, -w / 2 + 0.11 + (i + 0.5) * (w - 0.22) / n, 0.13, -d / 2 + 0.08 + (j + 0.5) * (d - 0.16) / rows, { liquid: colors[(i + j * 2) % colors.length], level: 0.4 + 0.3 * seed(i * 7 + j) }); }));
  return g;
}

// ── 바퀴(타이어 홈, 휠)
export function wheel(p, x, y, z, r, w, { spokes = 6, rim = 0xc9ced3 } = {}) {
  const g = grp(p, x, y, z); g.rotation.x = H;
  lathe(g, [[r * 0.6, -w / 2], [r * 0.9, -w / 2], [r, -w / 2 + r * 0.12], [r, w / 2 - r * 0.12], [r * 0.9, w / 2], [r * 0.6, w / 2]], rubber(), 0, 0, 0, 48);
  for (let i = 0; i < 28; i++) { const a = i / 28 * 2 * PI; const t = box(g, r * 0.05, w * 0.7, r * 0.09, matte(0x15181b), r * 1.0 * cos(a), 0, r * 1.0 * sin(a), 0.006); t.rotation.y = -a; }
  cyl(g, r * 0.62, r * 0.62, w * 0.72, metal(0x6d767e), 0, 0, 0, 40);
  for (const s of [-1, 1]) { torus(g, r * 0.6, r * 0.045, metal(rim), 0, s * w * 0.42, 0).rotation.x = H; for (let i = 0; i < spokes; i++) { const a = i / spokes * 2 * PI; const q = box(g, r * 0.52, w * 0.08, r * 0.13, metal(rim), r * 0.3 * cos(a), s * w * 0.4, r * 0.3 * sin(a), 0.01); q.rotation.y = -a; } cyl(g, r * 0.17, r * 0.17, w * 0.18, GREEN(), 0, s * w * 0.42, 0, 24); }
  return g;
}

// ── 배달 로봇(바퀴 여섯, 짐칸)
export function delivery(p, x, z, { s = 1, turn = 0, open = false, parcel = true } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn;
  const side = sh => { for (const a of [-0.78, 0, 0.78]) { wheel(g, a, 0.34, sh * 0.72, 0.34, 0.22); const f = torus(g, 0.4, 0.05, DARK(), a, 0.34, sh * 0.66); f.geometry.dispose(); f.geometry = new THREE.TorusGeometry(0.4, 0.05, 10, 40, PI); } line(g, [-0.78, 0.36, sh * 0.56], [0.78, 0.36, sh * 0.56], metal(0x6d767e), 0.06); };
  side(-1); side(1);
  box(g, 2.0, 0.22, 1.02, DARK(), 0, 0.52, 0, 0.08);
  const body = (dx, y, w, h, d, m, r) => slab(g, w, d, h, r, m, dx, y, 0, 0.12);
  body(0, 0.62, 2.3, 0.5, 1.34, WHITE(), 0.34);
  const wall = (cx, cz, w, d) => box(g, w, 0.56, d, WHITE(), cx, 1.36, cz, 0.06);
  wall(-0.1, 0.58, 1.86, 0.14); wall(-0.1, -0.58, 1.86, 0.14); wall(-1.0, 0, 0.14, 1.1); wall(0.79, 0, 0.14, 1.1);
  box(g, 1.7, 0.04, 1.02, matte(0x3a4248), -0.1, 1.12, 0, 0.01);
  if (parcel) { const b = grp(g, -0.3, 1.14, 0); box(b, 0.8, 0.46, 0.7, matte(0xd9b47a), 0, 0.23, 0, 0.03); box(b, 0.14, 0.47, 0.71, matte(0xc99a54), 0, 0.232, 0, 0.012); box(b, 0.24, 0.015, 0.2, matte(0xfbfaf5), 0.24, 0.468, 0.16, 0.004); const c = grp(g, 0.42, 1.14, 0.05); lathe(c, [[0, 0], [0.19, 0], [0.24, 0.42], [0.25, 0.45], [0, 0.45]], matte(0xfbfaf5), 0, 0, 0, 32); cyl(c, 0.26, 0.26, 0.05, GREEN(), 0, 0.47, 0, 32); }
  const lid = grp(g, -1.07, 1.66, 0); lid.rotation.z = open ? 1.5 : 0;
  slab(lid, 1.98, 1.32, 0.17, 0.22, GREEN(), 0.99, 0, 0, 0.06); box(lid, 0.5, 0.06, 0.1, metal(), 1.72, 0.19, 0, 0.02);
  const nose = grp(g, 1.04, 0.62, 0); slab(nose, 0.5, 1.2, 0.86, 0.22, WHITE(), 0, 0, 0, 0.12);
  box(nose, 0.06, 0.34, 0.92, paint(0x161d24, { roughness: 0.08, clearcoat: 1 }), 0.25, 0.5, 0, 0.025);
  for (const a of [-0.24, 0.24]) { const e = grp(nose, 0.29, 0.5, a); e.rotation.z = -H; cyl(e, 0.11, 0.12, 0.05, metal(0x9aa5ad), 0, 0, 0, 32); cyl(e, 0.075, 0.075, 0.07, paint(0x24415c, { roughness: 0.05, clearcoat: 1 }), 0, 0.01, 0, 32); ball(e, 0.025, 0.05, -0.025, 0.016, 0.016, 0.016, lamp(0xdff3ff)); }
  for (const a of [-0.46, 0.46]) box(nose, 0.05, 0.08, 0.18, lamp(0xffe9a8), 0.25, 0.22, a, 0.02);
  for (const a of [-1.14, 1.14]) box(g, 0.04, 0.1, 0.9, lamp(a < 0 ? 0xe25b4a : 0x8fe8c0), a < 0 ? -1.16 : 1.34, 0.72, 0, 0.012);
  const top = grp(g, open ? 0.98 : 0.55, 1.62, open ? 0.45 : 0.36); if (!open) top.position.set(0.5, 1.83, 0); else top.position.set(0.98, 1.64, 0.42);
  lathe(top, [[0, 0], [0.22, 0], [0.22, 0.07], [0.1, 0.1], [0.08, 0.2], [0.21, 0.23], [0.22, 0.42], [0.18, 0.47], [0, 0.47]], WHITE(), 0, 0, 0, 40);
  cyl(top, 0.225, 0.225, 0.13, paint(0x161d24, { roughness: 0.08, clearcoat: 1 }), 0, 0.325, 0, 40);
  line(g, [-0.98, 1.6, -0.56], [-0.98, 2.9, -0.56], metal(), 0.024); box(g, 0.42, 0.26, 0.025, paint(0xe2a33a), -0.76, 2.78, -0.56, 0.008);
  const w = q => { const v = V(q).multiplyScalar(s).applyAxisAngle(new THREE.Vector3(0, 1, 0), turn); return [v.x + x, v.y, v.z + z]; };
  return { sensor: w([open ? 0.98 : 0.5, open ? 2.0 : 2.2, open ? 0.62 : 0.2]), camera: w([1.35, 1.12, 0.3]), wheel: w([0.78, 0.34, 0.86]), cargo: w(open ? [-0.3, 1.55, 0.2] : [-0.5, 1.5, 0.68]), lid: w(open ? [-1.2, 2.8, 0.3] : [-0.1, 1.84, 0.4]), flag: w([-0.76, 2.9, -0.56]) };
}

// ── 청소 로봇. open: 윗덮개를 들어 올려 안을 보인다
export function cleaner(p, x, z, { open = false } = {}) {
  const g = grp(p, x, 0, z), R = 1.7, at = {};
  for (const k of [-1, 1]) { wheel(g, -0.1, 0.32, k * 1.16, 0.32, 0.26, { spokes: 5 }); }
  cyl(g, 0.16, 0.16, 0.2, rubber(), -1.25, 0.16, 0, 24);
  const side = grp(g, 0.98, 0.1, 1.2); cyl(side, 0.16, 0.18, 0.12, DARK(), 0, 0.03, 0, 32);
  for (let k = 0; k < 3; k++) { const a = k / 3 * 2 * PI + 0.5; hairs(side, 90, i => { const t = (i % 30) / 30, q = a + (seed(i + k * 90) - 0.5) * 0.32; return { p: [0.14 * cos(q), 0.03, 0.14 * sin(q)], d: [cos(q + 0.25 * seed(i)), -0.075 + 0.02 * seed(i + 3), sin(q + 0.25 * seed(i))], len: 0.55 + 0.34 * seed(i * 3 + k) }; }, matte(0x2f6b4a), 0.014); line(side, [0, 0.03, 0], [0.22 * cos(a), 0.01, 0.22 * sin(a)], DARK(), 0.045); }
  lathe(g, [[0, 0.24], [R - 0.12, 0.24], [R - 0.02, 0.3], [R, 0.42], [R, 0.56], [R - 0.06, 0.58], [R - 0.2, 0.52], [0, 0.52]], open ? DARK() : WHITE(), 0, 0, 0, 96);
  const bumper = mesh(g, new THREE.TorusGeometry(R + 0.04, 0.11, 16, 80, PI * 1.02), DARK(), 0, 0.43, 0); bumper.rotation.set(H, 0, -H * 1.02); bumper.scale.z = 1.3;
  const sens = grp(g, R + 0.1, 0.44, 0); box(sens, 0.14, 0.2, 0.66, paint(0x10161c, { roughness: 0.08, clearcoat: 1 }), 0, 0, 0, 0.05); for (const a of [-0.17, 0.17]) { const e = cyl(sens, 0.065, 0.065, 0.04, paint(0x3b6c92, { roughness: 0.05, clearcoat: 1 }), 0.08, 0, a, 24); e.rotation.z = H; torus(sens, 0.072, 0.012, metal(), 0.1, 0, a).rotation.y = H; }
  at.sensor = [x + R + 0.22, 0.5, z]; if (open) at.wheel = [x - 0.1, 0.62, z + 1.18]; at.brush = [x + 1.5, 0.16, z + 1.75];
  const top = grp(g, open ? -1.55 : 0, open ? 1.9 : 0.56, open ? -0.9 : 0); if (open) top.rotation.set(0.0, 0, 0.92);
  lathe(top, [[0, 0], [R - 0.08, 0], [R - 0.08, 0.12], [R - 0.2, 0.26], [R - 0.5, 0.3], [0, 0.32]], WHITE(), 0, 0, 0, 96);
  torus(top, R - 0.34, 0.018, metal(0xb9c1c8), 0, 0.29, 0).rotation.x = H;
  lathe(top, [[0, 0.3], [0.5, 0.3], [0.52, 0.34], [0.46, 0.38], [0, 0.38]], GREEN(), 0, 0, 0, 56);
  cyl(top, 0.14, 0.14, 0.05, metal(0xd5dae0), 0, 0.4, 0, 32);
  for (const a of [-0.22, 0.22]) cyl(top, 0.04, 0.04, 0.02, lamp(0x6fe0a8), 0.82, 0.31, a, 16);
  if (open) {
    const bd = grp(g, 0.5, 0.54, -0.1); box(bd, 1.0, 0.08, 1.35, paint(0x1f7a4d), 0, 0.04, 0, 0.03);
    box(bd, 0.4, 0.14, 0.4, DARK(), -0.05, 0.15, -0.2, 0.03); for (let i = 0; i < 9; i++) for (const k of [-1, 1]) { box(bd, 0.025, 0.02, 0.09, metal(0xd5dae0), -0.22 + i * 0.043, 0.09, -0.2 + k * 0.245, 0.005); }
    for (let i = 0; i < 6; i++) box(bd, 0.12, 0.09, 0.08, matte(i % 2 ? 0x3a3f45 : 0xc9975a), 0.3, 0.125, -0.5 + i * 0.2, 0.015);
    for (let i = 0; i < 4; i++) { cyl(bd, 0.07, 0.07, 0.18, metal(0xbfc6cc), -0.3 + i * 0.15, 0.17, 0.42, 20); cyl(bd, 0.072, 0.072, 0.03, DARK(), -0.3 + i * 0.15, 0.25, 0.42, 20); }
    for (const [a, b] of [[-0.3, 0.1], [-0.3, 0.18], [0.1, 0.05]]) line(bd, [a, 0.085, b], [a + 0.4, 0.085, b + 0.06], metal(0xe4b13a), 0.008);
    const bat = grp(g, -0.82, 0.52, 0.28); for (let i = 0; i < 4; i++) { const c = cyl(bat, 0.17, 0.17, 0.92, paint(0x3f8fcf), 0, 0.18, -0.54 + i * 0.355, 32); c.rotation.z = H; cyl(bat, 0.075, 0.075, 0.08, metal(0xd5dae0), 0.5, 0.18, -0.54 + i * 0.355, 20).rotation.z = H; torus(bat, 0.172, 0.012, matte(0xf2f3f0), -0.3, 0.18, -0.54 + i * 0.355).rotation.y = H; }
    box(bat, 0.12, 0.06, 1.45, DARK(), -0.02, 0.37, 0, 0.02);
    tube(g, [[-0.3, 0.72, 0.6], [-0.05, 0.92, 0.55], [0.12, 0.62, 0.42]], 0.028, paint(0xd8574a)); tube(g, [[-0.3, 0.72, -0.2], [-0.05, 0.86, -0.3], [0.15, 0.62, -0.35]], 0.028, DARK());
    for (const k of [-1, 1]) { const m = grp(g, -0.1, 0.66, k * 0.86); const c = cyl(m, 0.17, 0.17, 0.4, metal(0xaab3ba), 0, 0, 0, 32); c.rotation.x = H; cyl(m, 0.185, 0.185, 0.12, GREEN(), 0, 0, -k * 0.12, 32).rotation.x = H; tube(g, [[-0.1, 0.8, k * 0.72], [0.1, 0.92, k * 0.55], [0.22, 0.62, k * 0.42]], 0.02, matte(0xe2a33a)); }
    tube(g, [[R - 0.06, 0.5, 0.12], [1.4, 0.78, 0.2], [0.98, 0.66, 0.1]], 0.025, matte(0x6fa8dc));
    at.control = [x + 0.45, 0.72, z - 0.3]; at.battery = [x - 0.82, 0.9, z + 0.5]; at.cover = [x - 2.3, 2.6, z - 0.9]; at.motor = [x - 0.1, 0.86, z + 0.88];
  } else at.top = [x, 0.96, z];
  return at;
}
export function crumbs(p, x, z, n = 60, r = 0.9) { N(n, i => { const a = i * GA, k = sqrt(seed(i + 3)) * r; const s = 0.025 + 0.045 * seed(i * 3); const m = mesh(p, new THREE.IcosahedronGeometry(s, 0), matte([0xd9a05b, 0xb8793f, 0x8f8a80, 0xcfc3ae][i % 4]), x + k * cos(a), s * 0.6, z + k * sin(a) * 0.7); m.rotation.set(i, i * 2, 0); }); }
export function woodFloor(p, w, d, { x = 0, z = 0, y = -0.14 } = {}) {
  const n = Math.round(d / 0.52), dd = d / n;
  for (let i = 0; i < n; i++) { let a = -w / 2; let k = 0; while (a < w / 2 - 0.01) { const L = min(w / 2 - a, 2.1 + 2.2 * seed(i * 13 + k)); box(p, L - 0.012, 0.14, dd - 0.012, matte([0xd9a766, 0xc9975a, 0xdfae70][(i + k) % 3]), x + a + L / 2, y + 0.07, z - d / 2 + dd * (i + 0.5), 0.01); a += L; k++; } }
}

// ── 돌봄 로봇(화면 얼굴, 두 팔) + 의자에 앉은 어르신
export function careBot(p, x, z, { turn = 0, tray = true } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn;
  lathe(g, [[0, 0.08], [0.72, 0.08], [0.82, 0.18], [0.8, 0.4], [0.6, 0.56], [0.36, 0.62], [0, 0.62]], WHITE(), 0, 0, 0, 64);
  torus(g, 0.8, 0.05, GREEN(), 0, 0.3, 0).rotation.x = H; for (const [a, b] of [[0.5, 0.5], [-0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]]) ball(g, a, 0.1, b, 0.13, 0.11, 0.13, rubber());
  lathe(g, [[0, 0.6], [0.3, 0.6], [0.28, 0.9], [0.27, 1.25], [0, 1.3]], paint(0xd8dcd8), 0, 0, 0, 40);
  lathe(g, [[0, 1.16], [0.34, 1.18], [0.46, 1.4], [0.58, 1.95], [0.6, 2.3], [0.5, 2.55], [0.3, 2.66], [0, 2.68]], WHITE(), 0, 0, 0, 56);
  box(g, 0.44, 0.3, 0.06, paint(0x2f6b4a), 0, 2.08, 0.56, 0.1); ball(g, 0, 2.08, 0.6, 0.05, 0.05, 0.03, lamp(0x9ff0c8));
  cyl(g, 0.15, 0.17, 0.2, DARK(), 0, 2.74, 0, 32);
  const hd = grp(g, 0, 3.3, 0.02); slab(hd, 1.3, 0.62, 0.95, 0.26, WHITE(), 0, -0.48, 0, 0.14);
  box(hd, 1.06, 0.7, 0.04, paint(0x14212c, { roughness: 0.06, clearcoat: 1 }), 0, 0, 0.32, 0.18);
  for (const a of [-0.22, 0.22]) ball(hd, a, 0.06, 0.345, 0.075, 0.1, 0.015, lamp(0x8fe8ff));
  const sm = mesh(hd, new THREE.TorusGeometry(0.17, 0.028, 10, 30, PI * 0.8), lamp(0x8fe8ff), 0, -0.1, 0.345); sm.rotation.z = -PI * 0.9;
  for (const k of [-1, 1]) { cyl(hd, 0.14, 0.14, 0.12, GREEN(), k * 0.69, 0, 0, 32).rotation.z = H; }
  line(hd, [0, 0.46, 0], [0, 0.64, 0], metal(), 0.025); ball(hd, 0, 0.68, 0, 0.06, 0.06, 0.06, lamp(0xffc857));
  for (const k of [-1, 1]) {
    const sh = [k * 0.68, 2.34, 0], el = [k * 0.86, 1.72, 0.3], hn = [k * 0.42, 1.86, 1.02];
    joint(g, sh, 0.17, 0.26, [1, 0, 0]); link(g, sh, el, 0.13, 0.11); ball(g, ...el, 0.14, 0.14, 0.14, GREEN()); link(g, el, hn, 0.11, 0.09);
    const h = grp(g, ...hn); h.rotation.y = -k * 0.35; ball(h, 0, 0, 0.06, 0.1, 0.08, 0.12, DARK()); for (const [a, b] of [[-0.09, 0.05], [0, 0.09], [0.09, 0.05]]) tube(h, [[a, 0.0, 0.1], [a * 1.15 - k * 0.03, b - 0.04, 0.28], [a * 0.9 - k * 0.09, b - 0.09, 0.36]], 0.034, WHITE()); tube(h, [[-k * 0.08, -0.04, 0.05], [-k * 0.2, -0.08, 0.18], [-k * 0.19, -0.1, 0.3]], 0.038, WHITE());
  }
  if (tray) { const t = grp(g, 0, 1.78, 1.3); slab(t, 1.25, 0.72, 0.09, 0.2, matte(0xc9975a), 0, 0, 0, 0.03); od(lathe(t, [[0, 0.1], [0.15, 0.1], [0.19, 0.52], [0.195, 0.54]], clear(0xdbeef8, 0.4), -0.3, 0, 0, 32), 3); od(cyl(t, 0.165, 0.145, 0.26, clear(0xaed9ef, 0.6), -0.3, 0.25, 0, 32), 2); lathe(t, [[0, 0.09], [0.16, 0.09], [0.19, 0.2], [0.175, 0.21], [0.15, 0.13], [0, 0.13]], WHITE(), 0.25, 0, 0.03, 32); for (let i = 0; i < 3; i++) { const q = grp(t, 0.21 + i * 0.05, 0.19, 0.0 + 0.05 * (i % 2)); q.rotation.y = i; const c = cyl(q, 0.035, 0.035, 0.09, paint([0xe25b4a, 0xf2c14e, 0x6fa8dc][i]), 0, 0, 0, 12); c.rotation.z = H; } }
  const w = (a, b, c) => [x + a * cos(turn) + c * sin(turn), b, z - a * sin(turn) + c * cos(turn)];
  return { face: w(0, 3.36, 0.36), arm: w(0.86, 1.72, 0.32), tray: w(0.45, 1.9, 1.5), base: w(0.5, 0.36, 0.55) };
}
export function armchair(p, x, z, { turn = 0, c = 0x8a9a5b } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const m = matte(c, { roughness: 0.95 }), w = matte(0xa8723f);
  for (const [a, b] of [[-0.72, -0.62], [0.72, -0.62], [-0.72, 0.62], [0.72, 0.62]]) cyl(g, 0.08, 0.06, 0.36, w, a, 0.18, b, 16);
  slab(g, 1.75, 1.55, 0.36, 0.2, m, 0, 0.34, 0, 0.08); slab(g, 1.32, 1.28, 0.24, 0.2, matte(0x9cab6e), 0, 0.66, 0.1, 0.09);
  const back = grp(g, 0, 0.7, -0.62); back.rotation.x = -0.14; box(back, 1.6, 1.75, 0.34, m, 0, 0.82, 0, 0.17); box(back, 1.2, 1.2, 0.14, matte(0x9cab6e), 0, 0.86, 0.19, 0.07);
  for (const k of [-1, 1]) { box(g, 0.3, 0.55, 1.45, m, k * 0.86, 0.94, 0.02, 0.12); cyl(g, 0.19, 0.19, 1.5, m, k * 0.86, 1.23, 0.02, 24).rotation.x = H; }
  return g;
}
export function elder(p, x, z, { turn = 0 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn;
  person(g, 0, 0, { hair: 0xd9d7d2, shirt: 0xb9815a, glasses: true, hairStyle: 'short', hip: [0, 1.08, -0.12], chest: [0, 1.72, -0.08], head: [0, 2.34, 0.04], knees: [[-0.24, 1.0, 0.55], [0.24, 1.0, 0.55]], feet: [[-0.26, 0.13, 0.72], [0.26, 0.13, 0.72]], elbows: [[-0.55, 1.42, 0.14], [0.55, 1.42, 0.2]], hands: [[-0.42, 1.2, 0.5], [0.3, 1.66, 0.66]] });
  return g;
}

// ── 수술 로봇 팔 셋과 수술대
export function surgery(p) {
  const at = {}, tab = grp(p, 0, 0, 0);
  slab(tab, 1.5, 1.1, 0.18, 0.2, DARK(), 0, 0, 0, 0.05); cyl(tab, 0.3, 0.42, 1.1, metal(0xb9c1c8), 0, 0.72, 0, 40);
  slab(tab, 5.0, 1.5, 0.24, 0.22, metal(0xc6ccd2), 0, 1.26, 0, 0.06); slab(tab, 4.9, 1.42, 0.2, 0.3, matte(0x4f5b66), 0, 1.5, 0, 0.08);
  const dr = new THREE.PlaneGeometry(4.0, 2.3, 120, 80); dr.rotateX(-H); const a = dr.attributes.position;
  for (let i = 0; i < a.count; i++) { const u = a.getX(i), w = a.getZ(i); const body = max(0, 1 - (w / 0.66) ** 2); const h = 0.5 * sqrt(body) * (1 - ss(1.4, 2.0, abs(u))) * (0.85 + 0.15 * cos(u * 2.2)); const over = max(0, abs(w) - 0.7); a.setY(i, over > 0 ? 0.02 - min(0.62, over * 2.2) + 0.03 * sin(u * 9) * min(1, over * 4) : h + 0.02 + 0.014 * fbm(u * 3, w * 3)); if (over > 0) a.setZ(i, (w < 0 ? -1 : 1) * (0.78 + min(0.14, over * 0.4) + 0.028 * sin(u * 7 + 1) * min(1, over * 4))); else if (abs(w) > 0.6) a.setZ(i, w * 1.1); }
  dr.computeVertexNormals(); mesh(tab, dr, matte(0x4f9a86, { side: THREE.DoubleSide, roughness: 0.95 }), -0.25, 1.72, 0);
  box(tab, 0.7, 0.03, 0.55, matte(0x2f6b5c), 0.1, 2.255, 0, 0.006); box(tab, 0.46, 0.035, 0.32, matte(0xf0c6a0), 0.1, 2.262, 0, 0.006);
  const sc = grp(p, 2.55, 1.75, 0); box(sc, 0.06, 1.1, 1.6, matte(0x4f9a86), 0, 0.7, 0, 0.02); for (const k of [-1, 1]) line(sc, [0, -0.1, k * 0.78], [0, 1.34, k * 0.78], metal(), 0.03); line(sc, [0, 1.34, -0.78], [0, 1.34, 0.78], metal(), 0.03);
  const post = grp(p, -0.3, 0, -2.0);
  slab(post, 1.6, 1.2, 0.3, 0.3, WHITE(), 0, 0.14, 0, 0.1); for (const [u, w] of [[-0.6, -0.4], [0.6, -0.4], [-0.6, 0.4], [0.6, 0.4]]) ball(post, u, 0.13, w, 0.13, 0.13, 0.13, rubber());
  lathe(post, [[0, 0.4], [0.42, 0.4], [0.36, 0.8], [0.3, 3.6], [0.34, 4.0], [0, 4.05]], WHITE(), 0, 0, 0, 48); torus(post, 0.33, 0.035, GREEN(), 0, 2.4, 0).rotation.x = H;
  joint(p, [-0.3, 4.25, -2.0], 0.36, 0.6, [0, 1, 0]); link(p, [-0.3, 4.4, -2.0], [-0.1, 4.5, -0.75], 0.28, 0.24); joint(p, [-0.1, 4.5, -0.75], 0.3, 0.45, [0, 1, 0]);
  box(p, 2.9, 0.3, 0.6, WHITE(), -0.1, 4.55, -0.72, 0.14);
  const port = [0.1, 2.3, 0];
  [[-1.35, -0.34, -0.04], [-0.1, 0.06, -0.14], [1.15, 0.5, 0.06]].forEach(([mx, tx, tz], i) => {
    const s0 = [mx, 4.35, -0.66], el = [mx * 1.32, 3.75, 0.25 - 0.1 * i], wr = [mx * 0.62 + tx * 0.4, 3.22 + 0.06 * (i % 2), 0.12];
    joint(p, s0, 0.2, 0.4, [1, 0, 0]); link(p, s0, el, 0.14, 0.12); joint(p, el, 0.17, 0.34, [0.2, 0.2, 1]); link(p, el, wr, 0.11, 0.09); joint(p, wr, 0.13, 0.28, [0.2, 0.2, 1]);
    const end = [port[0] + tx * 0.34, 2.28, tz], d = V(end).sub(V(wr)).normalize(), m = V(wr).addScaledVector(d, 0.45);
    line(p, wr, m.toArray(), DARK(), 0.085); line(p, m.toArray(), V(end).addScaledVector(d, -0.14).toArray(), metal(0xd5dae0, { roughness: 0.18 }), 0.036);
    if (i !== 1) for (const k of [-1, 1]) line(p, V(end).addScaledVector(d, -0.14).toArray(), [end[0] + k * 0.035, end[1] + 0.02, end[2]], metal(0xbfc6cc), 0.014);
    else { const c = cyl(p, 0.05, 0.05, 0.14, DARK(), ...V(end).addScaledVector(d, -0.1).toArray(), 20); orient(c, wr, end); ball(p, ...V(end).addScaledVector(d, -0.02).toArray(), 0.028, 0.028, 0.028, lamp(0xfff6c8)); }
    if (i === 0) at.arm = [el[0] - 0.15, el[1], el[2]]; if (i === 2) at.tool = [m.x, m.y - 0.3, m.z];
    if (i === 1) at.camera = [V(end).addScaledVector(d, -0.45).x, V(end).addScaledVector(d, -0.45).y, tz];
  });
  const mon = grp(p, -3.3, 0, -0.9); mon.rotation.y = 0.5; cyl(mon, 0.45, 0.55, 0.14, DARK(), 0, 0.07, 0, 40); line(mon, [0, 0.1, 0], [0, 2.5, 0], metal(), 0.08); box(mon, 1.7, 1.15, 0.14, DARK(), 0, 2.95, 0, 0.06); box(mon, 1.55, 1.0, 0.02, paint(0x1d3b4e, { roughness: 0.07, clearcoat: 1 }), 0, 2.95, 0.08, 0.01);
  ball(mon, 0.05, 2.9, 0.085, 0.46, 0.3, 0.012, matte(0xb5564f)); ball(mon, -0.22, 3.0, 0.092, 0.2, 0.15, 0.01, matte(0xd98a72)); line(mon, [-0.6, 3.3, 0.11], [-0.08, 2.98, 0.11], metal(0xd5dae0), 0.022); line(mon, [0.66, 3.25, 0.11], [0.16, 2.9, 0.11], metal(0xd5dae0), 0.022);
  at.table = [-1.8, 1.5, 0.75]; at.drape = [-1.2, 2.2, 0.5]; at.monitor = [-3.3, 3.55, -0.9]; at.column = [-0.3, 3.1, -1.68];
  return at;
}

// ── 승용차 몸(자율 주행차). +x가 앞
const profile = pts => { const s = new THREE.Shape(); s.moveTo(...pts[0]); for (const q of pts.slice(1)) q.length === 4 ? s.quadraticCurveTo(...q) : q.length === 5 ? s.absarc(q[0], q[1], q[2], q[3], q[4], true) : s.lineTo(...q); return s; };
export function extrudeSide(p, shape, depth, mat, x = 0, y = 0, z = 0, bev = 0.12) {
  const geo = new THREE.ExtrudeGeometry(shape, { depth: depth - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.7, bevelSegments: 6, curveSegments: 32 }); geo.translate(0, 0, -(depth - 2 * bev) / 2);
  return mesh(p, geo, mat, x, y, z);
}
export function car(p, x, z, { turn = 0, s = 1, sensor = true, color = 0xf0f2ef } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn; const body = paint(color, { roughness: 0.22, clearcoat: 1 });
  const b = new THREE.Shape(); b.moveTo(-2.05, 0.42); b.lineTo(-1.83, 0.42); b.absarc(-1.3, 0.46, 0.53, PI, 0, true); b.lineTo(0.82, 0.42); b.absarc(1.36, 0.46, 0.53, PI, 0, true); b.lineTo(2.05, 0.44); b.quadraticCurveTo(2.3, 0.5, 2.27, 0.82); b.quadraticCurveTo(2.2, 1.12, 1.55, 1.2); b.lineTo(0.9, 1.3); b.lineTo(-1.75, 1.36); b.quadraticCurveTo(-2.22, 1.3, -2.2, 0.9); b.quadraticCurveTo(-2.2, 0.5, -2.05, 0.42);
  extrudeSide(g, b, 1.86, body, 0, 0, 0, 0.16);
  const c = new THREE.Shape(); c.moveTo(-1.66, 1.3); c.quadraticCurveTo(-1.3, 2.02, -0.55, 2.08); c.lineTo(0.2, 2.06); c.quadraticCurveTo(0.55, 1.98, 1.16, 1.28); c.lineTo(-1.66, 1.3);
  extrudeSide(g, c, 1.66, paint(0x22333f, { roughness: 0.05, clearcoat: 1, metalness: 0.2 }), 0, 0, 0, 0.14);
  const r = new THREE.Shape(); r.moveTo(-1.25, 1.86); r.quadraticCurveTo(-0.98, 2.09, -0.55, 2.13); r.lineTo(0.2, 2.11); r.quadraticCurveTo(0.45, 2.07, 0.68, 1.9); r.lineTo(0.6, 1.87); r.quadraticCurveTo(0.42, 2.02, 0.2, 2.04); r.lineTo(-0.55, 2.05); r.quadraticCurveTo(-0.95, 2.02, -1.25, 1.86);
  extrudeSide(g, r, 1.6, body, 0, 0.03, 0, 0.09);
  for (const k of [-1, 1]) {
    line(g, [-0.38, 1.33, k * 0.852], [-0.4, 2.03, k * 0.8], DARK(), 0.028);
    for (const a of [-1.3, 1.36]) { wheel(g, a, 0.46, k * 0.86, 0.46, 0.3, { spokes: 5 }); const f = mesh(g, new THREE.TorusGeometry(0.54, 0.055, 10, 40, PI), DARK(), a, 0.46, k * 0.94); }
    line(g, [-0.42, 0.55, k * 0.94], [-0.42, 1.3, k * 0.935], matte(0xaab0b4), 0.008); line(g, [0.78, 0.55, k * 0.94], [0.9, 1.26, k * 0.93], matte(0xaab0b4), 0.008);
    for (const a of [-0.15, -1.15]) box(g, 0.26, 0.06, 0.04, metal(0xd5dae0), a, 1.12, k * 0.945, 0.018);
    box(g, 3.9, 0.09, 0.04, GREEN(), 0.02, 0.82, k * 0.945, 0.015);
    const mr = grp(g, 0.92, 1.42, k * 0.98); ball(mr, 0, 0, k * 0.08, 0.14, 0.1, 0.17, body); box(mr, 0.03, 0.12, 0.2, paint(0x22333f, { roughness: 0.05 }), -0.12, 0, k * 0.08, 0.01);
    box(g, 0.12, 0.2, 0.44, lamp(0xfff0b0), 2.33, 0.88, k * 0.52, 0.06); box(g, 0.1, 0.19, 0.4, lamp(0xd8402f), -2.3, 1.04, k * 0.56, 0.05);
    ball(g, 2.14, 0.64, k * 0.82, 0.07, 0.07, 0.07, DARK()); ball(g, -2.12, 0.66, k * 0.82, 0.07, 0.07, 0.07, DARK());
  }
  box(g, 0.12, 0.22, 0.95, DARK(), 2.34, 0.6, 0, 0.05); box(g, 0.06, 0.2, 0.55, matte(0xfbfaf5), -2.33, 0.74, 0, 0.02);
  if (sensor) {
    const cm = grp(g, 0.6, 1.98, 0); cm.rotation.z = -0.3; slab(cm, 0.22, 0.34, 0.13, 0.05, DARK(), 0, 0, 0, 0.02); cyl(cm, 0.045, 0.045, 0.04, paint(0x3f6f9a, { roughness: 0.05, clearcoat: 1 }), 0.12, 0.07, 0, 20).rotation.z = H;
    const t = grp(g, -0.36, 2.14, 0); slab(t, 0.8, 0.9, 0.1, 0.14, DARK(), 0, 0, 0, 0.03); lathe(t, [[0, 0.1], [0.3, 0.1], [0.3, 0.16], [0.2, 0.2], [0, 0.2]], WHITE(), 0, 0, 0, 48); cyl(t, 0.27, 0.27, 0.22, paint(0x10161c, { roughness: 0.05, clearcoat: 1 }), 0, 0.31, 0, 48); lathe(t, [[0, 0.42], [0.3, 0.42], [0.28, 0.5], [0.16, 0.54], [0, 0.55]], WHITE(), 0, 0, 0, 48);
    box(g, 0.12, 0.1, 0.34, DARK(), 0.55, 1.93, 0, 0.03); for (const a of [-0.08, 0.08]) ball(g, 0.62, 1.93, a, 0.03, 0.035, 0.035, paint(0x3b6c92, { roughness: 0.05 }));
    box(g, 0.1, 0.11, 0.34, paint(0x10161c), 2.36, 0.96, 0, 0.03); for (const k of [-1, 1]) box(g, 0.14, 0.09, 0.1, paint(0x10161c), 2.1, 0.66, k * 0.95, 0.025);
  }
  const w = q => { const v = V(q).multiplyScalar(s).applyAxisAngle(new THREE.Vector3(0, 1, 0), turn); return [v.x + x, v.y, v.z + z]; };
  return { sensor: w([-0.36, 2.66, 0]), camera: w([0.66, 2.04, 0.08]), front: w([2.34, 0.95, 0.1]), wheel: w([1.36, 0.46, 1.04]), side: w([2.1, 0.66, 1.0]) };
}
// ── 도로 한 구간. crossing: 횡단보도 x자리
export function road(p, { w = 16, d = 5, z = 0, crossing = null, lanes = 2, walk = 1.3, median = true } = {}) {
  box(p, w, 0.3, d, matte(0x5d646b, { roughness: 0.96 }), 0, -0.15, z, 0.02);
  N(Math.round(w * d * 7), i => quiet(ball(p, (seed(i * 1.1) - 0.5) * (w - 0.1), 0.002, z + (seed(i * 1.7 + 2) - 0.5) * (d - 0.1), 0.025, 0.006, 0.025, matte(i % 2 ? 0x737a81 : 0x4a5056))));
  const white = matte(0xf1f0ea), yellow = matte(0xe8b93a);
  for (const k of [-1, 1]) box(p, w, 0.014, 0.09, white, 0, 0.008, z + k * (d / 2 - 0.22), 0.004);
  if (median) for (let a = -w / 2 + 0.6; a < w / 2; a += 1.8) if (crossing === null || abs(a - crossing) > 1.5) box(p, 0.9, 0.014, 0.1, lanes > 2 ? white : yellow, a, 0.008, z, 0.004);
  if (crossing !== null) { for (let i = 0; i < 8; i++) box(p, 1.5, 0.016, d / 8 - 0.22, white, crossing, 0.009, z - d / 2 + (i + 0.5) * d / 8, 0.004); box(p, 0.14, 0.016, d / 2 - 0.35, white, crossing - 1.2, 0.009, z + d / 4, 0.004); }
  if (walk) for (const k of [-1, 1]) { box(p, w, 0.24, 0.16, matte(0xc9c6bd), 0, 0.02, z + k * (d / 2 + 0.08), 0.03); for (let a = -w / 2 + 0.3, i = 0; a < w / 2; a += 0.6, i++) for (let j = 0; j < Math.round(walk / 0.44); j++) box(p, 0.58, 0.2, 0.42, matte([0xdcc9a8, 0xd2bd9a, 0xe4d4b6][(i + j * 2) % 3]), a, 0.02, z + k * (d / 2 + 0.38 + j * 0.44), 0.015); }
}
export function signalPole(p, x, z, { turn = 0, on = 2 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; cyl(g, 0.2, 0.26, 0.2, matte(0x9aa0a4), 0, 0.22, 0, 24); line(g, [0, 0.2, 0], [0, 2.9, 0], metal(0x8d979f), 0.08);
  box(g, 0.5, 0.95, 0.34, DARK(), 0, 3.1, 0, 0.12);
  [[3.32, 0xd8402f], [2.9, 0x35c27a]].forEach(([y, c], i) => { const m = cyl(g, 0.15, 0.15, 0.06, i + 1 === on ? lamp(c) : matte(i ? 0x214a36 : 0x5a2622), 0, y, 0.18, 32); m.rotation.x = H; torus(g, 0.17, 0.025, DARK(), 0, y, 0.2); mesh(g, new THREE.CylinderGeometry(0.19, 0.19, 0.22, 24, 1, true, H, PI), matte(0x2a3036, { side: THREE.DoubleSide }), 0, y, 0.28).rotation.x = H; });
  return g;
}
// ── 화물차
export function cargo(p, x, z, { turn = 0, s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn;
  box(g, 6.0, 0.22, 1.2, DARK(), -0.4, 0.82, 0, 0.05);
  const cab = new THREE.Shape(); cab.moveTo(1.55, 0.7); cab.lineTo(1.82, 0.7); cab.absarc(2.45, 0.6, 0.64, PI - 0.16, 0.16, true); cab.lineTo(3.45, 0.72); cab.quadraticCurveTo(3.62, 0.8, 3.6, 1.2); cab.lineTo(3.52, 1.95); cab.quadraticCurveTo(3.34, 2.9, 2.9, 3.0); cab.lineTo(1.75, 3.02); cab.quadraticCurveTo(1.55, 3.0, 1.55, 2.8); cab.lineTo(1.55, 0.7);
  extrudeSide(g, cab, 2.1, GREEN(), 0, 0, 0, 0.16);
  const gl = paint(0x22333f, { roughness: 0.05, clearcoat: 1 });
  for (const k of [-1, 1]) { const wd = new THREE.Shape(); wd.moveTo(2.25, 1.95); wd.lineTo(3.34, 1.95); wd.quadraticCurveTo(3.2, 2.72, 2.85, 2.76); wd.lineTo(2.25, 2.76); wd.lineTo(2.25, 1.95); extrudeSide(g, wd, 0.06, gl, 0, 0, k * 1.06, 0.015); line(g, [2.12, 0.9, k * 1.075], [2.12, 2.85, k * 1.075], matte(0x21503a), 0.012); box(g, 0.24, 0.07, 0.04, metal(), 2.32, 1.7, k * 1.08, 0.02); line(g, [3.4, 2.1, k * 1.05], [3.62, 2.3, k * 1.28], metal(0x6d767e), 0.03); box(g, 0.1, 0.55, 0.22, DARK(), 3.62, 2.2, k * 1.3, 0.05); box(g, 0.1, 0.22, 0.36, lamp(0xfff3c4), 3.72, 0.98, k * 0.7, 0.05); }
  const ws = grp(g, 3.58, 2.38, 0); ws.rotation.z = 0.2; box(ws, 0.08, 0.86, 1.82, gl, 0, 0, 0, 0.03);
  box(g, 0.12, 0.42, 1.5, DARK(), 3.73, 1.35, 0, 0.04); for (let i = 0; i < 3; i++) box(g, 0.14, 0.05, 1.3, metal(), 3.74, 1.22 + i * 0.13, 0, 0.01); box(g, 0.3, 0.32, 2.16, matte(0x3a4248), 3.66, 0.72, 0, 0.1);
  const t = grp(g, 2.2, 3.06, 0); slab(t, 0.7, 1.6, 0.14, 0.18, DARK(), 0, 0, 0, 0.04); cyl(t, 0.22, 0.22, 0.2, paint(0x10161c, { roughness: 0.05 }), 0.05, 0.22, 0, 32); cyl(t, 0.24, 0.24, 0.07, WHITE(), 0.05, 0.35, 0, 32);
  box(g, 4.6, 2.35, 2.2, paint(0xeef0ec, { roughness: 0.4 }), -1.05, 2.12, 0, 0.1);
  for (const k of [-1, 1]) { for (let i = 0; i < 9; i++) box(g, 0.05, 2.16, 0.03, matte(0xd0d5d2), -3.1 + i * 0.5, 2.12, k * 1.11, 0.012); box(g, 4.5, 0.14, 0.05, GREEN(), -1.05, 1.12, k * 1.12, 0.012); }
  for (const a of [-3.0, -1.9, 2.45]) for (const k of [-1, 1]) { wheel(g, a, 0.6, k * 0.96, 0.6, 0.42, { spokes: 6 }); const f = mesh(g, new THREE.TorusGeometry(0.7, 0.06, 10, 40, PI), DARK(), a, 0.6, k * 1.02); }
  for (const k of [-1, 1]) box(g, 0.06, 0.18, 0.3, lamp(0xd8402f), -3.4, 0.95, k * 0.9, 0.03);
  const w = q => { const v = V(q).multiplyScalar(s).applyAxisAngle(new THREE.Vector3(0, 1, 0), turn); return [v.x + x, v.y, v.z + z]; };
  return { sensor: w([2.25, 3.5, 0]), front: w([3.68, 1.35, 0.5]), cargo: w([-1.05, 3.3, 0.8]), wheel: w([2.45, 0.6, 1.2]), cab: w([2.7, 2.4, 1.15]) };
}
