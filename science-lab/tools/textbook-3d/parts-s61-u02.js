// 교재 그림용 3D 부품: 6-1 2단원 「물체의 운동」(자전거 탄 아이, 달리는 아이, 건물, 기차, 비행기, 롤러코스터, 에스컬레이터, 케이블카, 종이 자동차, 풍선 자동차, 초시계).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { child, tree, N } from './parts-land.js';
import { ball } from './parts-water.js';
import { car, bike, wheel, extr, quiet } from './parts-s42-u04.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;

// 자전거를 탄 아이(오른쪽으로 달림)
export function rider(p, x = 0, z = 0, { color = 0x2f6b4a, shirt = 0xd9a441, helmet = 0xc8453a } = {}) {
  const g = grp(p, x, 0, z); bike(g, 0, 0, 1, { color });
  child(g, 0, 0, { turn: H, shirt, hip: [0, 1.66, -0.4], chest: [0, 2.14, -0.02], head: [0, 2.66, 0.12], hands: [[-0.28, 1.74, 0.54], [0.28, 1.74, 0.54]], elbows: [[-0.4, 1.84, 0.26], [0.4, 1.84, 0.26]], feet: [[-0.2, 0.34, -0.02], [0.2, 0.86, 0.06]], knees: [[-0.2, 1.04, -0.02], [0.2, 1.36, 0.26]] });
  if (helmet) { const h = mesh(g, new THREE.SphereGeometry(0.47, 40, 20, 0, 2 * PI, 0, PI * 0.46), paint(helmet), 0.1, 2.76, 0); h.rotation.z = -0.12; box(g, 0.3, 0.05, 0.5, paint(helmet), 0.5, 2.82, 0, 0.02); }
  return g;
}
// 걷는 아이, 달리는 아이(오른쪽 방향)
export function walker(p, x = 0, z = 0, { shirt = 0xd9a441, hair = 0x3a2b22 } = {}) {
  return child(p, x, z, { turn: H, shirt, hair, hands: [[-0.45, 1.1, 0.4], [0.45, 1.1, -0.34]], feet: [[-0.16, 0.1, -0.45], [0.16, 0.08, 0.46]], knees: [[-0.16, 0.5, -0.04], [0.16, 0.54, 0.36]] });
}
export function runner(p, x = 0, z = 0, { shirt = 0xc8453a, hair = 0x2a201a } = {}) {
  return child(p, x, z, { turn: H, shirt, hair, hip: [0, 1.04, 0], chest: [0, 1.66, 0.24], head: [0, 2.2, 0.44], hands: [[-0.46, 1.8, 0.78], [0.46, 1.34, -0.42]], elbows: [[-0.5, 1.38, 0.46], [0.5, 1.56, -0.2]], feet: [[-0.16, 0.56, -0.78], [0.16, 0.1, 0.62]], knees: [[-0.16, 0.5, -0.24], [0.16, 0.72, 0.56]] });
}
// 건물
export function tower(p, x, z, { w = 1.8, h = 3.4, d = 1.2, c = 0xd8b98a, roof = 0x8a5a35, shop = 0 } = {}) {
  const g = grp(p, x, 0, z); box(g, w, h, d, matte(c), 0, h / 2, 0, 0.05); box(g, w + 0.16, 0.18, d + 0.16, matte(roof), 0, h + 0.09, 0, 0.03);
  const cols = Math.max(2, Math.round(w / 0.55)), rows = Math.max(1, Math.floor((h - (shop ? 1.2 : 0.4)) / 0.7));
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const wx = -w / 2 + (i + 0.5) * w / cols, wy = (shop ? 1.45 : 0.6) + j * 0.7; box(g, 0.32, 0.4, 0.05, paint(0x9fc9dc), wx, wy, d / 2 + 0.01, 0.02); box(g, 0.4, 0.05, 0.1, matte(0xf6f2e6), wx, wy - 0.23, d / 2 + 0.02, 0.01); }
  if (shop) { box(g, w * 0.86, 0.72, 0.05, paint(0x9fc9dc), 0, 0.46, d / 2 + 0.01, 0.02); N(Math.round(w / 0.3), i => box(g, 0.28, 0.08, 0.42, paint(i % 2 ? shop : 0xfaf4e6), -w / 2 + 0.17 + i * 0.3, 0.98, d / 2 + 0.2, 0.02).rotation.x = 0.3); }
  return g;
}
export function lamp(p, x, z, h = 2.4) { line(p, [x, 0, z], [x, h, z], metal(0x6f7a84), 0.05); line(p, [x, h, z], [x + 0.45, h, z], metal(0x6f7a84), 0.04); ball(p, x + 0.45, h - 0.1, z, 0.13, 0.11, 0.13, paint(0xfff3c4)); }
export function signal(p, x, z, { h = 2.3, on = 2 } = {}) { const g = grp(p, x, 0, z); line(g, [0, 0, 0], [0, h, 0], metal(0x6f7a84), 0.07); box(g, 0.44, 1.1, 0.3, paint(0x2a3646), 0, h + 0.45, 0, 0.1); [0xe5483f, 0xf3bd3a, 0x2f9e6e].forEach((c, i) => { const m = i === on ? new THREE.MeshBasicMaterial({ color: c, toneMapped: false }) : matte(0x5b626b); const l = cyl(g, 0.12, 0.12, 0.05, m, 0, h + 0.79 - i * 0.34, 0.16, 32); l.rotation.x = H; }); return g; }
// 고속 열차(오른쪽이 앞)
export function train(p, x, z, { cars = 3, color = 0xf4f4f0, stripe = 0x2f6b4a } = {}) {
  const g = grp(p, x, 0, z), body = paint(color), L = 3.2;
  for (let i = 0; i < cars; i++) {
    const cx = -i * (L + 0.1), head = i === 0;
    if (head) { extr(g, [[-L / 2, 0.42], [1.9, 0.42], [2.55, 0.6], [2.6, 0.8], [2.1, 1.05], [1.0, 1.55], [0.4, 1.68], [-L / 2, 1.68]].map(q => [q[0] + cx, q[1]]), 1.0, body, 0.1); const w = box(g, 0.95, 0.05, 0.75, paint(0x35546b), cx + 1.55, 1.36, 0, 0.02); w.rotation.z = -0.48; }
    else box(g, L, 1.26, 1.2, body, cx, 1.05, 0, 0.2);
    for (const s of [-1, 1]) { box(g, head ? 2.4 : L - 0.4, 0.34, 0.03, paint(0x35546b), cx - (head ? 0.35 : 0), 1.28, s * 0.61, 0.01); box(g, head ? 3.0 : L - 0.1, 0.12, 0.03, paint(stripe), cx - (head ? 0.1 : 0), 0.82, s * 0.615, 0.01); }
    for (const a of [-1.1, -0.6, 0.6, 1.1]) for (const s of [-1, 1]) wheel(g, cx + a, s * 0.45, 0.22);
  }
  const len = cars * (L + 0.1) + 1.4, mid = 2.6 - len / 2; for (const s of [-1, 1]) box(g, len, 0.08, 0.1, metal(0x8a949e), mid, -0.02, s * 0.45, 0.02); N(Math.floor(len / 0.5), i => box(g, 0.18, 0.06, 1.3, matte(0x8a6a48), mid - len / 2 + 0.25 + i * 0.5, -0.09, 0, 0.01));
  return g;
}
// 여객기(오른쪽이 앞). tilt는 기수를 든 각
export function plane(p, x, y, z, { tilt = 0.22, gear = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = tilt; const body = paint(0xf4f4f0), red = paint(0xc8553f);
  lathe(g, [[0.02, -2.5], [0.16, -2.2], [0.36, -1.4], [0.42, -0.4], [0.42, 1.4], [0.36, 1.9], [0.22, 2.25], [0.02, 2.42]], body, 0, 0, 0, 48).rotation.z = -H;
  for (const s of [-1, 1]) { const w = mesh(g, new THREE.ExtrudeGeometry(new THREE.Shape([[0.55, 0], [-0.25, 0], [-1.25, 2.3], [-0.8, 2.3]].map(q => new THREE.Vector2(q[0], q[1] * s))), { depth: 0.07, bevelEnabled: false }), body, 0, -0.14, 0); w.rotation.x = H; const e = cyl(g, 0.2, 0.17, 0.7, paint(0x8fa6b4), 0.2, -0.42, s * 0.95, 32); e.rotation.z = H; const t = mesh(g, new THREE.ExtrudeGeometry(new THREE.Shape([[-1.7, 0], [-2.2, 0], [-2.6, 0.95], [-2.3, 0.95]].map(q => new THREE.Vector2(q[0], q[1] * s))), { depth: 0.06, bevelEnabled: false }), body, 0, 0.05, 0); t.rotation.x = H; }
  extr(g, [[-1.5, 0.3], [-2.25, 0.25], [-2.75, 1.45], [-2.3, 1.45]], 0.07, red, 0.01);
  for (const s of [-1, 1]) N(9, i => ball(g, -1.1 + i * 0.3, 0.12, s * 0.41, 0.07, 0.09, 0.03, paint(0x35546b))); ball(g, 1.95, 0.17, 0, 0.3, 0.14, 0.25, paint(0x35546b));
  if (gear) for (const [a, b] of [[1.5, 0], [-0.2, 0.5], [-0.2, -0.5]]) { line(g, [a, -0.3, b * 0.6], [a, -0.72, b], metal(), 0.035); wheel(g, a, b, 0.001); const w = cyl(g, 0.15, 0.15, 0.14, matte(0x33383d), a, -0.74, b, 32); w.rotation.x = H; }
  return g;
}
// 롤러코스터 레일과 열차
export function coaster(p) {
  const pts = [[-4.4, 0.5], [-3.6, 1.1], [-2.6, 3.0], [-1.7, 3.6], [-0.9, 2.9], [0, 1.0], [0.9, 0.55], [1.8, 1.3], [2.7, 2.3], [3.5, 1.7], [4.4, 0.7]];
  const c = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(q[0], q[1], 0)));
  for (const s of [-0.32, 0.32]) tube(p, pts.map(q => [q[0], q[1], s]), 0.06, paint(0xc8553f), { n: 200 });
  N(60, i => { const v = c.getPoint(i / 59); box(p, 0.07, 0.05, 0.7, matte(0x8a5a35), v.x, v.y - 0.06, 0, 0.01); });
  N(12, i => { const v = c.getPoint((i + 0.3) / 12); line(p, [v.x, 0, -0.3], [v.x, v.y - 0.08, -0.3], metal(0xdfe4e8), 0.045); line(p, [v.x, 0, 0.3], [v.x, v.y - 0.08, 0.3], metal(0xdfe4e8), 0.045); });
  const at = {};
  [0.40, 0.455, 0.51].forEach((t, i) => { const v = c.getPointAt(t), d = c.getTangentAt(t), g = grp(p, v.x, v.y, 0); g.rotation.z = Math.atan2(d.y, d.x); box(g, 0.5, 0.34, 0.68, paint([0x2f6b4a, 0xd9a441, 0x2f6b4a][i]), 0, 0.26, 0, 0.12); ball(g, -0.04, 0.64, 0, 0.15, 0.16, 0.15, matte(0xf3cda6)); ball(g, -0.07, 0.72, 0, 0.16, 0.12, 0.16, matte(0x3a2b22)); box(g, 0.2, 0.22, 0.34, paint(0x7b3446), -0.04, 0.45, 0, 0.06); at.car = [v.x, v.y + 0.4, 0]; });
  at.top = [-1.7, 3.6, 0]; at.low = [0.9, 0.55, 0]; return at;
}
// 에스컬레이터
export function escalator(p) {
  const n = 11, at = {};
  N(n, i => box(p, 0.46, 0.2, 1.2, metal(0xb9c1c9), -2.1 + i * 0.42, 0.2 + i * 0.26, 0, 0.02));
  N(n, i => box(p, 0.46, 0.03, 1.2, paint(0xf0c23c), -2.1 + i * 0.42, 0.31 + i * 0.26, 0.001, 0.005));
  for (const s of [-0.7, 0.7]) { const sh = grp(p, 0, 0, s); extr(sh, [[-2.5, 0], [-2.2, 0], [2.3, 2.75], [3.3, 2.75], [3.3, 3.0], [2.2, 3.0], [-2.5, 0.35]], 0.08, paint(0x7d8b96), 0.02); tube(p, [[-2.9, 0.95, s], [-2.3, 1.02, s], [2.15, 3.75, s], [3.4, 3.78, s]], 0.07, matte(0x2a2e34), { curve: 'catmullrom' }); for (const [a, b] of [[-2.3, 0.3], [0, 1.7], [2.3, 3.0]]) line(p, [a, b, s], [a, b + 0.72, s], metal(), 0.03); }
  for (const [i, c] of [[2, 0x2f6b4a], [6, 0xc8453a]]) { const k = grp(p, -2.1 + i * 0.42, 0.3 + i * 0.26, 0); k.scale.setScalar(0.62); child(k, 0, 0, { turn: H, shirt: c }); }
  box(p, 1.6, 0.14, 1.6, matte(0xd8cdb6), -3.4, 0.07, 0, 0.02); box(p, 1.4, 2.85, 1.6, matte(0xd8cdb6), 3.9, 1.42, 0, 0.02);
  return at;
}
// 케이블카
export function cablecar(p) {
  const at = {}, y = x => 3.2 + 0.28 * x;
  line(p, [-4.2, y(-4.2), 0], [4.2, y(4.2), 0], matte(0x3a4048), 0.035);
  for (const x of [-3.4, 3.4]) { for (const s of [-0.35, 0.35]) line(p, [x + s, 0, 0], [x, y(x) + 0.05, 0], metal(0x9aa5b0), 0.07); line(p, [x - 0.2, y(x) * 0.5, 0], [x + 0.2, y(x) * 0.5, 0], metal(0x9aa5b0), 0.04); }
  for (const [x, c] of [[-1.3, 0xc8453a], [1.5, 0x2f6b4a]]) { const g = grp(p, x, y(x), 0); torus(g, 0.1, 0.035, metal(), 0, 0, 0); line(g, [0, -0.05, 0], [0, -0.55, 0], metal(), 0.05); box(g, 1.15, 0.95, 0.85, paint(c), 0, -1.08, 0, 0.22); for (const a of [-0.28, 0.28]) box(g, 0.44, 0.38, 0.88, paint(0xbfe0ee), a, -0.96, 0, 0.06); }
  tree(p, -2.2, 0, -0.5, 1.2); tree(p, -1.0, 0, 0.4, 0.8, 1); tree(p, 0.4, 0, -0.4, 1.1, 1); tree(p, 2.3, 0, 0.3, 1.4);
  return at;
}
// 종이 자동차(병뚜껑 바퀴)
export function paperCar(p, x = 0, z = 0, { c = 0x2f8a5b } = {}) {
  const g = grp(p, x, 0, z), m = matte(c);
  extr(g, [[-0.9, 0.22], [0.9, 0.22], [0.9, 0.55], [0.35, 0.6], [0.1, 1.0], [-0.55, 1.0], [-0.7, 0.62], [-0.9, 0.58]], 0.7, m, 0.02);
  for (const s of [-1, 1]) { box(g, 0.34, 0.24, 0.02, matte(0xf6f2e6), -0.28, 0.78, s * 0.38, 0.01); for (const a of [-0.55, 0.55]) { const w = cyl(g, 0.23, 0.23, 0.12, paint(0xd9a441), a, 0.23, s * 0.46, 32); w.rotation.x = H; const h = cyl(g, 0.07, 0.07, 0.14, matte(0x33383d), a, 0.23, s * 0.47, 16); h.rotation.x = H; N(20, i => line(g, [a + 0.225 * cos(i * PI / 10), 0.23 + 0.225 * sin(i * PI / 10), s * 0.4], [a + 0.225 * cos(i * PI / 10), 0.23 + 0.225 * sin(i * PI / 10), s * 0.52], paint(0xb98330), 0.012)); } }
  return g;
}
// 풍선 자동차(바람이 왼쪽으로 빠지고 차는 오른쪽으로)
export function balloonCar(p, x = 0, z = 0, { body = true, straw = true, air = true, wheels = true } = {}) {
  const g = grp(p, x, 0, z);
  if (body) box(g, 2.0, 0.14, 0.85, matte(0xd3a56a), 0, 0.42, 0, 0.03);
  if (wheels) for (const a of [-0.65, 0.65]) { line(g, [a, 0.28, -0.6], [a, 0.28, 0.6], matte(0xc9a06a), 0.045); for (const s of [-1, 1]) { const w = cyl(g, 0.27, 0.27, 0.14, paint(0x2f8a5b), a, 0.28, s * 0.62, 32); w.rotation.x = H; const h = cyl(g, 0.08, 0.08, 0.16, paint(0xf6f2e6), a, 0.28, s * 0.63, 16); h.rotation.x = H; } }
  if (straw) { tube(g, [[-1.45, 0.62, 0], [-0.3, 0.62, 0], [0.15, 0.66, 0], [0.35, 0.9, 0]], 0.065, paint(0xf3efe6)); box(g, 0.14, 0.05, 0.3, matte(0xeeda9a, { transparent: true, opacity: 0.85 }), -0.2, 0.67, 0, 0.01); }
  if (air) { ball(g, 0.55, 1.45, 0, 0.66, 0.6, 0.55, paint(0xd9534a, { roughness: 0.22 })); cyl(g, 0.09, 0.14, 0.2, paint(0xc0453d), 0.37, 0.93, 0, 24).rotation.z = -0.28; for (const [dy, l] of [[0.14, 0.5], [0, 0.75], [-0.14, 0.5]]) quiet(line(g, [-1.62, 0.62 + dy, 0], [-1.62 - l, 0.62 + dy * 1.6, 0], matte(0x8fb9c9), 0.025)); }
  return g;
}
// 초시계(글자 없음)
export function stopwatch(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const face = cyl(g, 0.8, 0.8, 0.24, paint(0x2f6b4a), 0, 0, 0, 64); face.rotation.x = H; const d = cyl(g, 0.66, 0.66, 0.26, matte(0xfbf8ee), 0, 0, 0, 64); d.rotation.x = H; torus(g, 0.73, 0.07, metal(0xd5dade), 0, 0, 0.13);
  N(60, i => { const a = i * PI / 30, r = i % 5 ? 0.57 : 0.51; line(g, [r * sin(a), r * cos(a), 0.14], [0.62 * sin(a), 0.62 * cos(a), 0.14], matte(0x2a3646), i % 5 ? 0.006 : 0.014); });
  line(g, [0, 0, 0.17], [0.42 * sin(2), 0.42 * cos(2), 0.17], paint(0xc8453a), 0.022); ball(g, 0, 0, 0.17, 0.05, 0.05, 0.04, metal(0x555d66));
  cyl(g, 0.09, 0.09, 0.24, metal(0xd5dade), 0, 0.92, 0, 24); cyl(g, 0.17, 0.17, 0.12, metal(0xd5dade), 0, 1.08, 0, 24); const b = cyl(g, 0.08, 0.08, 0.22, metal(0xd5dade), 0.6, 0.66, 0, 20); b.rotation.z = -0.75; return g;
}
export { car, extr, quiet };
