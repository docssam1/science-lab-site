// 3-1 1단원 「힘과 우리 생활」 3D 부품. 수평대·시소·저울은 무거운 쪽이 내려가고, 비기면 정확히 수평이다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { child } from './parts-land.js';
import { ball } from './parts-water.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, asin } = Math;

export const C = { wood: 0xdca96a, woodD: 0xa97440, woodL: 0xeccb96, red: 0xd2553f, green: 0x2f7a56, yellow: 0xe9b13c, teal: 0x3f9a96, plum: 0x8c4a63, stone: 0xb3aca0, steel: 0xc3cbd3, dark: 0x39424c, rope: 0xcdb48a, card: 0xc99a62 };
export const mat2 = { floor: 0xecdfc4 };
export const slab = (p, w, d, c = 0xecdfc4, t = 0.16) => box(p, w, t, d, matte(c), 0, -t / 2, 0, 0.04);
export const wedge = (p, pts, d, mat, x = 0, y = 0, z = 0, bevel = 0.03) => { const s = new THREE.Shape(pts.map(q => new THREE.Vector2(...q))); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return mesh(p, g, mat, x, y, z); };

// 나뭇결이 있는 나무판
export function plank(p, w, h, d, x, y, z, c = C.wood) { const g = grp(p, x, y, z); box(g, w, h, d, matte(c, { roughness: 0.6 }), 0, 0, 0, 0.04); for (let i = 0; i < 4; i++) line(g, [-w / 2 + 0.15 + (i % 2) * 0.5, h / 2 + 0.002, -d * 0.36 + i * d * 0.24], [w / 2 - 0.3 - (i % 3) * 0.4, h / 2 + 0.002, -d * 0.36 + i * d * 0.24], matte(C.woodD), 0.006); return g; }

// 무게가 같은 나무토막(한 개가 1)
export const cube = (p, x, y, z, c = C.red, s = 0.46) => { const g = grp(p, x, y, z); box(g, s, s, s, paint(c), 0, 0, 0, 0.06); box(g, s * 0.6, 0.012, s * 0.6, matte(0xffffff, { transparent: true, opacity: 0.28 }), 0, s / 2 + 0.004, 0, 0.004); return g; };

export const fulcrum = (p, x, h, d = 1.1, c = C.teal, w = 0.9) => wedge(p, [[-w / 2, 0], [w / 2, 0], [0.04, h], [-0.04, h]], d, paint(c), x, 0, 0);

// 수평대. 받침점에서 한 칸 = U. left·right: [칸, 토막 수, 색]의 목록. 기울기는 (무게×칸)으로 정한다.
export const U = 0.7;
export function lever(p, { left = [], right = [], h = 0.86, n = 5, marks = true, force = null } = {}) {
  const sum = a => a.reduce((s, [d, k]) => s + d * k, 0), sl = sum(left), sr = sum(right), L = U * n + 0.3;
  const dir = force ?? (sl === sr ? 0 : sl > sr ? 1 : -1), ang = dir * asin(h / L);
  fulcrum(p, 0, h - 0.09);
  const g = grp(p, 0, h, 0); g.rotation.z = ang;
  plank(g, L * 2, 0.16, 1, 0, 0, 0, C.woodL);
  if (marks) { for (let i = -n; i <= n; i++) line(g, [i * U, 0.083, -0.5], [i * U, 0.083, 0.5], matte(i ? 0x8a6236 : C.red), i ? 0.012 : 0.022); for (let i = -n; i <= n; i++) line(g, [i * U, -0.07, 0.503], [i * U, 0.07, 0.503], matte(i ? 0x8a6236 : C.red), 0.012); }
  const put = (list, s) => list.forEach(([d, k, c, fn]) => { if (fn) { fn(grp(g, s * d * U, 0.08, 0)); return; } for (let i = 0; i < k; i++) cube(g, s * d * U, 0.08 + 0.23 + i * 0.47, 0, c ?? (s < 0 ? C.red : C.green)); });
  put(left, -1); put(right, 1);
  const c = cos(ang), s = sin(ang), at = (x, y, z = 0) => [x * c - y * s, h + x * s + y * c, z], out = { pivot: [0, 0.3, 0.6] };
  for (let i = -n; i <= n; i++) out['m' + (i < 0 ? 'l' + -i : i)] = at(i * U, -0.3, 0.55);
  left.forEach(([d, k, c2, fn], i) => { out['L' + (i || '')] = at(-d * U, fn ? 0.8 : 0.1 + k * 0.47, 0); }); right.forEach(([d, k, c2, fn], i) => { out['R' + (i || '')] = at(d * U, fn ? 0.8 : 0.1 + k * 0.47, 0); });
  out.endL = at(-L, 0); out.endR = at(L, 0);
  return out;
}

// 앉은 어린이(바닥 판 위에 앉는다)
export function sitter(p, x, y, face, { s = 1, shirt = 0xd2553f, hair } = {}) {
  const g = grp(p, x, y, 0); g.scale.setScalar(s);
  child(g, 0, 0, { turn: face, shirt, hair, hip: [0, 0.2, 0], chest: [0, 0.84, 0.02], head: [0, 1.42, 0.06], hands: [[-0.2, 0.55, 0.5], [0.2, 0.55, 0.5]], knees: [[-0.3, 0.36, 0.55], [0.3, 0.36, 0.55]], feet: [[-0.34, -0.3, 0.72], [0.34, -0.3, 0.72]] });
  return g;
}
// 시소. a·b = { d: 받침점에서 거리, m: 무게, s: 몸 크기, shirt }. 무게×거리가 큰 쪽이 내려간다.
export function seesaw(p, a, b, { h = 1.05, L = 4.1 } = {}) {
  const t = (a?.m * a?.d || 0) - (b?.m * b?.d || 0), ang = Math.abs(t) < 1e-6 ? 0 : (t > 0 ? 1 : -1) * asin((h - 0.12) / L);
  fulcrum(p, 0, h - 0.1, 1.3, C.green, 1.3); cyl(p, 0.1, 0.1, 1.5, metal(C.steel), 0, h - 0.06, 0).rotation.x = H;
  const g = grp(p, 0, h + 0.04, 0); g.rotation.z = ang;
  plank(g, L * 2, 0.16, 0.95, 0, 0, 0, C.yellow);
  const c = cos(ang), s = sin(ang), at = (x, y, z = 0) => [x * c - y * s, h + 0.04 + x * s + y * c, z], out = { pivot: [0, 0.35, 0.8] };
  const seat = (k, side, key) => { if (!k) return; const x = side * k.d; tube(g, [[x - side * 0.62, 0.08, -0.28], [x - side * 0.62, 0.7, -0.28], [x - side * 0.62, 0.7, 0.28], [x - side * 0.62, 0.08, 0.28]], 0.045, metal(C.steel), { curve: 'catmullrom' }); sitter(g, x, 0.08, -side * H, k); out[key] = at(x, 1.9 * (k.s || 1)); out[key + 's'] = at(x, -0.2, 0.5); };
  seat(a, -1, 'A'); seat(b, 1, 'B');
  return out;
}

// 작은 물건들
export function apple(p, x, y, z, s = 1, c = 0xcf3b30) { const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, new THREE.SplineCurve([[0.001, 0.06], [0.2, 0.005], [0.36, 0.14], [0.43, 0.4], [0.35, 0.64], [0.18, 0.72], [0.001, 0.64]].map(q => new THREE.Vector2(...q))).getPoints(48).map(v => [Math.max(0.001, v.x), v.y]), paint(c), 0, 0, 0); tube(g, [[0, 0.62, 0], [0.04, 0.82, 0], [0.1, 0.9, 0]], 0.025, matte(0x6b4a2a)); const l = ball(g, 0.2, 0.82, 0, 0.16, 0.03, 0.09, matte(0x4f8f3f)); l.rotation.z = 0.4; return g; }
export function orange(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); ball(g, 0, 0.3, 0, 0.36, 0.31, 0.36, paint(0xef9122, { roughness: 0.6, clearcoat: 0.2 })); cyl(g, 0.05, 0.07, 0.06, matte(0x55742f), 0, 0.62, 0); return g; }
export function ballToy(p, x, y, z, r = 0.45, c = 0x2f7a56) { const g = grp(p, x, y + r, z); ball(g, 0, 0, 0, r, r, r, paint(c)); const t = torus(g, r * 0.985, r * 0.05, paint(0xf6f1e4), 0, 0, 0); t.rotation.x = H - 0.5; return g; }
export function book(p, x, y, z, { c = 0x3f6f9a, w = 1.1, h = 0.26, d = 0.8, turn = 0 } = {}) { const g = grp(p, x, y, z); g.rotation.y = turn; box(g, w, h, d, paint(c), 0, h / 2, 0, 0.03); box(g, w - 0.06, h - 0.08, d, matte(0xf4eedf), 0.06, h / 2, 0.01, 0.01); return g; }
export function tapeRoll(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const t = torus(g, 0.32, 0.13, paint(0xd8b56a), 0, 0.13, 0); t.rotation.x = H; return g; }
export function stapler(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); box(g, 1.05, 0.14, 0.34, metal(0x8d97a2), 0, 0.07, 0, 0.05); const top = box(g, 1.05, 0.2, 0.32, paint(0x2f7a56), 0.02, 0.33, 0, 0.09); top.rotation.z = 0.08; cyl(g, 0.07, 0.07, 0.36, metal(), -0.46, 0.2, 0).rotation.x = H; return g; }
export function melon(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); ball(g, 0, 0.66, 0, 0.7, 0.66, 0.7, paint(0x3f7f3a)); for (let i = 0; i < 8; i++) { const t = torus(g, 0.665, 0.018, matte(0x1f4a22), 0, 0.66, 0); t.scale.set(1.04, 0.995, 1); t.rotation.y = i * PI / 8; } cyl(g, 0.04, 0.06, 0.16, matte(0x6b5a2a), 0, 1.36, 0); return g; }
export function crate(p, x, y, z, s = 1, c = C.card, turn = 0) { const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; box(g, 1, 0.9, 0.9, matte(c), 0, 0.45, 0, 0.05); box(g, 0.2, 0.012, 0.92, matte(0xe4c48f), 0, 0.905, 0, 0.004); box(g, 0.2, 0.9, 0.012, matte(0xe4c48f), 0, 0.45, 0.456, 0.004); return g; }
export function stone(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); box(g, 1.3, 0.85, 1, matte(C.stone, { roughness: 0.95 }), 0, 0.43, 0, 0.16); for (let i = 0; i < 6; i++) ball(g, -0.45 + i * 0.18, 0.2 + (i % 3) * 0.2, 0.5, 0.05, 0.03, 0.012, matte(0x8f887c)); return g; }
// 바퀴
export const wheel = (g, x, y, z, r, t = 0.16) => { const w = cyl(g, r, r, t, matte(0x2f343a), x, y, z, 36); w.rotation.x = H; const c = cyl(g, r * 0.55, r * 0.55, t + 0.02, metal(0xcbd1d7), x, y, z, 28); c.rotation.x = H; cyl(g, r * 0.16, r * 0.16, t + 0.06, matte(0x59616a), x, y, z, 16).rotation.x = H; };
// 손수레(뒤에서 미는 손잡이가 -x쪽). load: 실은 상자 수
export function cart(p, x, z, { load = 0, c = C.green } = {}) {
  const g = grp(p, x, 0, z); box(g, 2.1, 0.16, 1.25, paint(c), 0, 0.6, 0, 0.06);
  for (const s of [-1, 1]) for (const a of [-0.7, 0.7]) wheel(g, a, 0.3, s * 0.66, 0.3);
  tube(g, [[-1.0, 0.65, -0.5], [-1.3, 1.55, -0.5], [-1.35, 1.62, 0], [-1.3, 1.55, 0.5], [-1.0, 0.65, 0.5]], 0.06, metal(C.steel), { curve: 'catmullrom' });
  const spot = [[-0.5, 0.68, 0, 0.95], [0.52, 0.68, 0, 0.95], [-0.45, 1.54, 0, 0.9], [0.45, 1.54, 0, 0.82], [0.02, 2.3, 0, 0.75]];
  spot.slice(0, load).forEach(([a, b, d, s], i) => crate(g, a, b, d, s, i % 2 ? 0xd8ae78 : C.card));
  return g;
}
// 줄로 끄는 작은 수레(손잡이가 +x쪽)
export function wagon(p, x, z, { load = 1 } = {}) {
  const g = grp(p, x, 0, z); box(g, 1.6, 0.1, 0.95, paint(C.red), 0, 0.42, 0, 0.03); for (const s of [-1, 1]) { box(g, 1.6, 0.36, 0.08, paint(C.red), 0, 0.62, s * 0.45, 0.03); box(g, 0.08, 0.36, 0.95, paint(C.red), s * 0.77, 0.62, 0, 0.03); }
  for (const s of [-1, 1]) for (const a of [-0.55, 0.55]) wheel(g, a, 0.25, s * 0.54, 0.25, 0.12);
  if (load) ballToy(g, -0.3, 0.46, 0, 0.36, C.yellow); if (load > 1) crate(g, 0.35, 0.47, 0, 0.55);
  return g;
}
export const PUSH = { hip: [0, 0.93, -0.16], chest: [0, 1.55, 0.12], head: [0, 2.1, 0.26], hands: [[-0.34, 1.52, 0.74], [0.34, 1.52, 0.74]], feet: [[-0.22, 0.08, -0.72], [0.22, 0.08, 0.02]] };
export const HARD = { hip: [0, 0.78, -0.3], chest: [0, 1.28, 0.18], head: [0, 1.76, 0.44], hands: [[-0.36, 1.45, 0.84], [0.36, 1.45, 0.84]], feet: [[-0.22, 0.08, -1.05], [0.22, 0.08, -0.25]], knees: [[-0.24, 0.3, -0.72], [0.22, 0.55, 0.06]] };
export const PULL = { hip: [0, 0.9, 0.1], chest: [0, 1.55, -0.1], head: [0, 2.12, -0.14], hands: [[-0.18, 1.08, 0.66], [0.18, 1.08, 0.66]], feet: [[-0.2, 0.08, 0.5], [0.22, 0.08, -0.1]] };

// 양팔저울. tilt: 1이면 왼쪽이 무거워 내려감, -1이면 오른쪽. 접시는 늘 평평하다.
export function balance(p, x, z, { tilt = 0, left, right, arm = 1.9, top = 3.1 } = {}) {
  const g = grp(p, x, 0, z), m = metal(0xbfc7cf), w = paint(C.wood);
  box(g, 1.7, 0.22, 1.0, w, 0, 0.11, 0, 0.08); cyl(g, 0.09, 0.13, top, metal(0x9aa4af), 0, top / 2, 0);
  const a = tilt * 0.17, b = grp(g, 0, top, 0.14); b.rotation.z = a; box(b, arm * 2 + 0.2, 0.13, 0.13, w, 0, 0, 0, 0.05); cyl(b, 0.11, 0.11, 0.22, m, 0, 0, 0).rotation.x = H;
  line(g, [0, top, 0.24], [0, top - 0.7, 0.24], paint(C.red), 0.022); box(g, 0.34, 0.14, 0.04, paint(0xf4eedf), 0, top - 0.82, 0.22, 0.02); line(g, [0, top - 0.75, 0.25], [0, top - 0.9, 0.25], matte(C.dark), 0.012);
  const out = {};
  [[-1, left, 'left'], [1, right, 'right']].forEach(([s, fill, key]) => {
    const ex = s * arm * cos(a), ey = top + s * arm * sin(a), py = ey - 1.75, pan = grp(g, ex, py, 0.14);
    cyl(pan, 0.82, 0.78, 0.07, metal(0xd4dbe1, { roughness: 0.35 }), 0, 0, 0); torus(pan, 0.81, 0.035, m, 0, 0.04, 0).rotation.x = H;
    for (let i = 0; i < 3; i++) { const t = i * 2 * PI / 3 + H; line(pan, [0.78 * cos(t), 0.04, 0.78 * sin(t)], [0, 1.75, 0], matte(0x8a7f6c), 0.014); }
    torus(pan, 0.06, 0.018, m, 0, 1.72, 0);
    if (fill) fill(pan, 0.04);
    out[key] = [x + ex, py + 0.3, z + 0.3]; out[key + 'Low'] = [x + ex, py - 0.25, z + 0.3];
  });
  out.pivot = [x, top + 0.2, z + 0.2];
  return out;
}
export const beads = (n, c = 0x2e3338) => (p, y) => { let i = 0; for (const [r, k, lv] of [[0, 1, 0], [0.24, 6, 0], [0.48, 11, 0], [0.14, 3, 1], [0.34, 8, 1], [0, 1, 2], [0.2, 4, 2]]) for (let j = 0; j < k && i < n; j++, i++) { const t = j * 2 * PI / k + r * 3; ball(p, r * cos(t), y + 0.07 + lv * 0.11, r * sin(t), 0.12, 0.065, 0.12, paint(c)); } };

// 용수철저울(눈금 글자는 책에서 얹는다). y는 손잡이 고리 높이
export function springScale(p, x, y, z, { pull = 0.3, hang } = {}) {
  const g = grp(p, x, y, z); torus(g, 0.17, 0.04, metal(), 0, -0.14, 0); box(g, 0.62, 1.7, 0.3, paint(C.yellow), 0, -1.16, 0, 0.12); box(g, 0.36, 1.36, 0.04, paint(0xfbf8ee), 0, -1.18, 0.15, 0.02);
  for (let i = 0; i <= 10; i++) line(g, [-0.14, -0.6 - i * 0.116, 0.175], [i % 5 ? -0.05 : 0.04, -0.6 - i * 0.116, 0.175], matte(C.dark), 0.007);
  box(g, 0.34, 0.05, 0.05, paint(C.red), 0, -0.6 - pull, 0.19, 0.012);
  const rodY = -2.01 - pull; line(g, [0, -2.0, 0], [0, rodY - 0.2, 0], metal(), 0.035); torus(g, 0.11, 0.028, metal(), 0, rodY - 0.3, 0);
  if (hang) { const h = grp(g, 0, rodY - 0.38, 0); hang(h); }
  return { ring: [x, y - 0.14, z], screw: [x + 0.2, y - 0.4, z + 0.2], face: [x + 0.1, y - 1.1, z + 0.2], mark: [x + 0.16, y - 0.6 - pull, z + 0.2], hook: [x, y + rodY - 0.3, z], obj: [x, y + rodY - 1.0, z + 0.3] };
}
export const net = (fill) => h => { for (const s of [-1, 1]) line(h, [0, 0.02, 0], [s * 0.34, -0.55, 0], matte(C.dark), 0.012); const g = grp(h, 0, -1.3, 0); fill(g); };
export function frame(p, x, z, { h = 4.6, w = 2.4 } = {}) { const g = grp(p, x, 0, z), m = metal(0x8f99a4); box(g, 1.6, 0.14, 1.0, matte(0x4a535c), -w / 2, 0.07, 0, 0.04); cyl(g, 0.07, 0.07, h, m, -w / 2, h / 2, 0); line(g, [-w / 2, h, 0], [0.1, h, 0], m, 0.05); torus(g, 0.09, 0.025, m, 0, h - 0.1, 0); return g; }

// 지레: 막대 + 받침 + 물체. 받침은 x=0, 물체는 왼쪽, 힘을 주는 곳은 오른쪽.
export function crowbar(p, { load = 1.3, reach = 2.9, h = 0.8, down = true, fill = q => stone(q, 0, 0, 0, 0.9) } = {}) {
  const ang = (down ? -1 : 1) * asin((h - 0.1) / (down ? reach : load + 0.5));
  fulcrum(p, 0, h - 0.08, 1.1, C.teal, 0.8);
  const g = grp(p, 0, h, 0); g.rotation.z = ang;
  plank(g, load + reach + 0.9, 0.16, 0.7, (reach - load) / 2 - 0.05, 0, 0, C.woodL);
  const q = grp(g, -load, 0.08, 0); fill(q);
  const c = cos(ang), s = sin(ang), at = (x, y, z = 0) => [x * c - y * s, h + x * s + y * c, z];
  return { load: at(-load, 0.75), pivot: [0, 0.25, 0.6], push: at(reach, 0.1, 0.1), end: at(reach, 0, 0) };
}
// 빗면: 왼쪽 아래 → 오른쪽 위
export function ramp(p, x0, x1, h, d = 1.6, c = C.woodL, z = 0) { wedge(p, [[x0, 0], [x1, 0], [x1, h]], d, matte(c, { roughness: 0.65 }), 0, 0, z); const ang = Math.atan2(h, x1 - x0); return { ang, y: x => (x - x0) * h / (x1 - x0) }; }
export const onSlope = (p, r, x, z = 0) => { const g = grp(p, x, r.y(x) + 0.03, z); g.rotation.z = r.ang; return g; };

export function opener(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); return g; }
export function bottle2(p, x, y, z, { cap = true, c = 0x6aa56a } = {}) { lathe(p, [[0, 0], [0.55, 0], [0.62, 0.12], [0.62, 1.55], [0.5, 1.95], [0.26, 2.35], [0.22, 2.75], [0.27, 2.82], [0, 2.82]], glass(c, 0.62), x, y, z); cyl(p, 0.63, 0.63, 0.7, matte(0xf1e6cb), x, y + 0.95, z); if (cap) { cyl(p, 0.29, 0.31, 0.16, metal(0xc9a548), x, y + 2.88, z); } return [x, y + 2.9, z]; }
