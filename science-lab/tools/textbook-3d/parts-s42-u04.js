// 교재 그림용 3D 부품: 4-2 4단원 「기후변화와 우리 생활」(차, 버스, 풍력 발전기, 태양광 판, 해수면 수조, 물에 뜨는 집, 씨앗 저장고).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { land, tree, house, boulder, fbm, noise, ss, mix, cl, N } from './parts-land.js';
import { seed, ball, cloud } from './parts-water.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
export const lerpC = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), cl(t));
const quiet = m => { m.userData.noShadow = true; return m; };
export const slab = (p, w, d, c = 0xeadfc9, t = 0.14) => box(p, w, t, d, matte(c), 0, -t / 2, 0, 0.03);

// 바퀴와 차
const wheel = (g, x, z, r) => { const w = cyl(g, r, r, 0.2, matte(0x33383d), x, r, z, 32); w.rotation.x = H; const c = cyl(g, r * 0.5, r * 0.5, 0.21, metal(0xc8ced4), x, r, z, 24); c.rotation.x = H; };
const extr = (g, pts, d, mat, bevel = 0.06) => { const s = new THREE.Shape(pts.map(q => new THREE.Vector2(...q))); const e = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3 }); e.translate(0, 0, -d / 2); return mesh(g, e, mat); };
export function car(p, x, y, z, s = 1, { color = 0xd08b2e, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const d = 1.25;
  extr(g, [[-1.6, 0.35], [1.6, 0.35], [1.62, 0.72], [1.0, 0.92], [-1.55, 0.95]], d, paint(color));
  extr(g, [[-1.25, 0.95], [0.95, 0.95], [0.5, 1.45], [-0.95, 1.48]], d - 0.14, paint(0x9cc6d8));
  box(g, 1.5, 0.08, d - 0.02, paint(color), -0.22, 1.52, 0, 0.03); for (const a of [-0.1]) box(g, 0.1, 0.52, d + 0.02, paint(color), a, 1.22, 0, 0.02);
  for (const a of [-1, 0.98]) for (const b of [-1, 1]) wheel(g, a, b * 0.62, 0.32);
  for (const b of [-1, 1]) ball(g, 1.64, 0.62, b * 0.42, 0.05, 0.1, 0.13, paint(0xfff3c4)); return g;
}
export function bus(p, x, y, z, s = 1, { color = 0x2f8a5b, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  box(g, 5.4, 1.95, 1.7, paint(color), 0, 1.4, 0, 0.18); box(g, 5.42, 0.36, 1.72, paint(0xf5f1e6), 0, 0.85, 0, 0.1);
  N(5, i => box(g, 0.72, 0.72, 0.04, paint(0xa8d2e3), -2.1 + i * 0.85, 1.75, 0.86, 0.05)); box(g, 0.62, 1.45, 0.04, paint(0xa8d2e3), 2.15, 1.35, 0.86, 0.05); line(g, [2.15, 0.65, 0.89], [2.15, 2.05, 0.89], matte(0x2a3646), 0.018);
  box(g, 0.05, 0.95, 1.4, paint(0xa8d2e3), 2.7, 1.7, 0, 0.05); for (const a of [-1.7, 1.45]) for (const b of [-1, 1]) wheel(g, a, b * 0.78, 0.42);
  box(g, 1.8, 0.16, 1.1, paint(0xf5f1e6), -0.6, 2.44, 0, 0.06); return g;
}
export function bike(p, x, z, s = 1, { turn = 0, color = 0xb4512e } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn; const f = paint(color), k = matte(0x33383d);
  for (const a of [-0.95, 0.95]) { torus(g, 0.55, 0.05, k, a, 0.6, 0); N(8, i => line(g, [a, 0.6, 0], [a + 0.53 * cos(i * PI / 4), 0.6 + 0.53 * sin(i * PI / 4), 0], metal(0xb7c0c8), 0.008)); }
  const q = { b: [-0.95, 0.6, 0], c: [-0.15, 0.5, 0], s: [-0.38, 1.35, 0], h: [0.66, 1.4, 0], f: [0.95, 0.6, 0] };
  for (const [a, b] of ['bc', 'bs', 'cs', 'ch', 'sh', 'hf']) line(g, q[a], q[b], f, 0.045); line(g, [-0.38, 1.35, 0], [-0.42, 1.55, 0], f, 0.035); box(g, 0.45, 0.1, 0.22, k, -0.44, 1.6, 0, 0.05);
  tube(g, [[0.66, 1.4, 0], [0.62, 1.68, 0], [0.55, 1.72, 0.3]], 0.03, metal()); tube(g, [[0.62, 1.68, 0], [0.55, 1.72, -0.3]], 0.03, metal()); torus(g, 0.16, 0.03, metal(), -0.15, 0.5, 0.05); line(g, [-0.15, 0.5, 0.05], [0.02, 0.32, 0.12], metal(), 0.025); box(g, 0.2, 0.05, 0.12, k, 0.03, 0.3, 0.16, 0.02);
  const bk = grp(g, 1.0, 1.42, 0); box(bk, 0.42, 0.34, 0.5, matte(0xcda36a), 0, 0, 0, 0.05); return g;
}
// 풍력 발전기와 태양광 판
export function turbine(p, x, y, z, s = 1, { spin = 0.3, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const w = paint(0xf7f8f6); cyl(g, 0.055, 0.11, 3.2, w, 0, 1.6, 0, 32); box(g, 0.2, 0.2, 0.5, w, 0, 3.25, 0.05, 0.07); ball(g, 0, 3.25, 0.36, 0.12, 0.12, 0.14, w);
  N(3, i => { const b = grp(g, 0, 3.25, 0.36); b.rotation.z = spin + i * 2 * PI / 3; extr(b, [[-0.03, 0.05], [0.06, 0.12], [0.1, 0.4], [0.02, 1.55], [-0.03, 1.55]], 0.02, w, 0.012); }); return g;
}
export function solar(p, x, y, z, s = 1, { turn = 0, tilt = 0.6, leg = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const t = grp(g, 0, leg ? 0.62 : 0, 0); t.rotation.x = tilt; box(t, 1.7, 0.06, 1.0, metal(0xcfd6db), 0, 0, 0, 0.02);
  N(8, i => box(t, 0.38, 0.03, 0.44, paint(0x28406e, { roughness: 0.18 }), -0.6 + (i % 4) * 0.4, 0.04, -0.235 + 0.47 * Math.floor(i / 4), 0.015)); if (leg) for (const a of [-0.6, 0.6]) { line(g, [a, 0, 0.28], [a, 0.45, 0.28], metal(), 0.03); line(g, [a, 0, -0.25], [a, 0.8, -0.25], metal(), 0.03); } return g;
}
// 우산·양산·그늘막
export function parasol(p, x, y, z, r = 1.2, c = 0xe9b949, { h = 2.6 } = {}) { const g = grp(p, x, y, z); line(g, [0, 0, 0], [0, h, 0], metal(0xcfd6db), 0.04); N(8, i => { const s = new THREE.SphereGeometry(r, 10, 14, i * PI / 4, PI / 4, 0, PI * 0.36); const m = mesh(g, s, matte(i % 2 ? c : 0xfaf4e6, { side: THREE.DoubleSide }), 0, h - r * 0.86, 0); m.scale.y = 0.86; }); ball(g, 0, h + 0.03, 0, 0.05, 0.07, 0.05, metal()); return g; }

// ── 해수면 수조. 1 cm = 0.3. 눈금자는 앞 왼쪽 벽에 붙어 있다. level: 물높이(cm)
export const CM = 0.3;
export const seaH = (x, z) => { // 땅 높이(cm): 왼쪽은 바다 바닥, 오른쪽으로 계단처럼 높아진다
  const coast = 0.18 * sin(z * 1.7 + 0.6), u = x + coast; let y = 0.35 + 2.75 * ss(-1.7, -0.75, u) + 2.1 * ss(0.15, 1.0, u) + 2.3 * ss(1.35, 2.25, u); return y + 0.18 * fbm(x * 3, z * 3) * ss(-1.6, -1, u); };
export function seaTray(p, level = 0, { wall = false, road = true, houses = true } = {}) {
  const w = 6.4, d = 3.6, h = 9.2 * CM, g = grp(p, 0, 0.09, 0); quiet(box(p, w + 0.18, 0.09, d + 0.18, glass(0xb9dcea, 0.5), 0, 0.045, 0, 0.03));
  const H1 = (x, z) => seaH(x, z) * CM, y0 = level * CM, W0 = wall ? (x => -0.98) : null, dry = (x, z) => level && H1(x, z) < y0 && !(wall && x > -0.98 - 0.0);
  land(g, { w, d, n: 220, h: H1, base: 0, layers: [0xc8996a, 0xbd8d5e], water: level ? (x, z) => dry(x, z) || (!wall && H1(x, z) < y0 + 0.06) ? y0 : -9 : null, wcolor: (x, z, dep) => lerpC(0x9fdcf0, 0x4aa3d6, dep * 1.5), color: (x, z, y, sl) => lerpC(0xe2c08d, 0x8fb566, ss(3.0, 3.4, y / CM + 0.5 * fbm(x * 4, z * 4))).lerp(new THREE.Color(0xb98a58), ss(0.55, 1.0, sl)) });
  const on = (x, z) => [x, H1(x, z) + 0.01, z], at = {};
  if (road) { const q = N(24, i => { const z = -1.7 + 3.4 * i / 23; return [1.12 - 0.18 * sin(z * 1.7 + 0.6), 0, z]; }); q.forEach((v, i) => { if (i % 1 === 0 && i < 23) { const n = q[i + 1], b = box(g, 0.34, 0.04, 0.17, matte(0x6b6e72), (v[0] + n[0]) / 2, H1(v[0], v[2]) + 0.025, (v[2] + n[2]) / 2, 0.008); b.rotation.y = Math.atan2(n[0] - v[0], n[2] - v[2]); if (i % 3 === 0) { const l = box(g, 0.035, 0.012, 0.1, matte(0xf6f2e6), (v[0] + n[0]) / 2, H1(v[0], v[2]) + 0.05, (v[2] + n[2]) / 2, 0.004); l.rotation.y = b.rotation.y; } } }); at.road = [1.12, H1(1.12, 1.2) + 0.13, 1.2]; }
  if (houses) { const b = [-0.38, 0.35], a = [2.5, 0.1]; house(g, ...on(...b), 0.62, { turn: 0.15, roof: 0xe08a2c }); house(g, ...on(...a), 0.62, { turn: 0.1, roof: 0x7b3446 }); at.low = [b[0], H1(...b) + 0.75, b[1]]; at.high = [a[0], H1(...a) + 0.75, a[1]]; }
  if (wall) { N(9, i => box(g, 0.2, 5.6 * CM, 0.42, matte(i % 2 ? 0xa9a69f : 0xb7b4ac), -0.98, 2.8 * CM, -1.6 + i * 0.4, 0.02)); at.wall = [-0.98, 5.6 * CM + 0.09, 0.9]; }
  // 통 벽과 테두리
  const gl = o => glass(0xbfe0ee, o); for (const s of [-1, 1]) { quiet(box(g, w + 0.1, h, 0.05, gl(s > 0 ? 0.1 : 0.26), 0, h / 2, s * (d / 2 + 0.03), 0.01)); quiet(box(g, 0.05, h, d + 0.1, gl(0.2), s * (w / 2 + 0.03), h / 2, 0, 0.01)); }
  const rim = paint(0x8fb9cc), c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [a * (w / 2 + 0.03), h, b * (d / 2 + 0.03)]); c.forEach((v, i) => { line(g, v, c[(i + 1) % 4], rim, 0.035); line(g, [v[0], 0, v[2]], v, rim, 0.025); line(g, [v[0], 0, v[2]], [c[(i + 1) % 4][0], 0, c[(i + 1) % 4][2]], rim, 0.02); });
  // 자
  const r = grp(g, -2.72, 0, d / 2 + 0.09); box(r, 0.46, 9 * CM, 0.03, paint(0xfdf6dc), 0, 4.5 * CM, 0, 0.01); N(19, i => { const y = i / 2 * CM; if (y < 9 * CM) box(r, i % 2 ? 0.12 : 0.22, 0.018, 0.012, matte(0x2a3646), 0.23 - (i % 2 ? 0.06 : 0.11), y, 0.02, 0.003); });
  for (const k of [2, 4, 6, 8]) at['c' + k] = [-2.83, k * CM + 0.09, d / 2 + 0.11]; at.sea = [-2.2, Math.max(y0, 0.1) + 0.09, 0.4]; at.level = [-2.4, y0 + 0.09, d / 2 + 0.11]; return at;
}

// 물에 뜨는 집: 두 기둥 사이에서 물높이를 따라 오르내린다. y: 물 표면
export function floatHouse(p, x, z, y, { top = 3.4, base = -1, up = 0 } = {}) {
  for (const s of [-1, 1]) { cyl(p, 0.13, 0.13, top - base, paint(0x8a5a35), x + s * 1.28, (top + base) / 2, z - 0.35, 32); torus(p, 0.2, 0.05, metal(), x + s * 1.28, y + 0.24, z - 0.35).rotation.x = H; }
  const g = grp(p, x, y, z); box(g, 2.2, 0.5, 1.7, matte(0xb9b6ae), 0, 0.02, 0, 0.05); box(g, 2.3, 0.08, 1.8, matte(0xc99a63), 0, 0.3, 0, 0.02); house(g, 0, 0.34, -0.1, 1.35, { roof: 0x2f6b4a }); return [x, y + 0.9, z + 0.4];
}
// 옷걸이와 옷
export function hanger(p, x, y, z, s, c, { long = 0.95, sleeve = 0.6, hood = false } = {}) { const g = grp(p, x, y, z); g.scale.setScalar(s); const m = matte(c); extr(g, [[-0.42, 0], [0.42, 0], [0.4, long], [0.2, long + 0.1], [-0.2, long + 0.1], [-0.4, long]].map(q => [q[0], q[1] - long]), 0.2, m, 0.05); for (const k of [-1, 1]) tube(g, [[0.36 * k, -0.02, 0], [0.55 * k, -0.25 * sleeve / 0.6, 0], [0.62 * k, -sleeve, 0]], 0.13, m); if (hood) ball(g, 0, 0.14, -0.02, 0.26, 0.26, 0.2, m); tube(g, [[0, 0.1, 0], [0, 0.32, 0], [0.12, 0.42, 0], [0.12, 0.54, 0], [0, 0.58, 0], [-0.08, 0.52, 0]], 0.022, metal()); return g; }
// 모래주머니
export const bagOf = (p, x, y, z, r = 0) => { const b = ball(p, x, y, z, 0.42, 0.17, 0.26, matte(0xd8c08e)); b.rotation.y = r; const t = ball(p, x + 0.4 * cos(r), y, z - 0.4 * sin(r), 0.09, 0.07, 0.12, matte(0xc6ab76)); t.rotation.y = r; return b; };
// 갈라진 땅 무늬
const cell = (x, z) => { let a = 9, b = 9; const X = Math.floor(x), Z = Math.floor(z); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const u = X + i, v = Z + j, q = Math.hypot(u + 0.15 + 0.7 * seed(u * 3.1 + v * 7.7) - x, v + 0.15 + 0.7 * seed(u * 5.3 + v * 2.9 + 4) - z); if (q < a) { b = a; a = q; } else if (q < b) b = q; } return b - a; };
export const crack = (x, z, k = 1.7) => ss(0.14, 0.03, cell(x * k + 0.25 * fbm(x * 3, z * 3), z * k));
export { quiet, extr, wheel };
