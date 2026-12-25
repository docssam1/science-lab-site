// 3-1 2단원 「동물의 생활」 교재 3D 부품: 관찰 도구, 사는 곳의 단면, 동물의 특징을 빌린 물건.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball } from './parts-water.js';
import { N, mix } from './parts-land.js';
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;

export function extr(p, pts, d, mat, { x = 0, y = 0, z = 0, bevel = 0.04, curve = false } = {}) {
  const s = new THREE.Shape(); s.moveTo(...pts[0]);
  if (curve) s.splineThru(pts.slice(1).map(q => new THREE.Vector2(...q))); else for (const q of pts.slice(1)) s.lineTo(...q);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 40 });
  g.translate(0, 0, -d / 2); return mesh(p, g, mat, x, y, z);
}
export function magnifier(p, x, y, z, { s = 1, rot = 0.785 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); torus(g, 1.05, 0.12, paint(0x2f6b4a), 0, 0, 0); mesh(g, new THREE.CircleGeometry(1.0, 64), glass(0xbfe2ec, 0.4));
  torus(g, 0.93, 0.03, metal(0xd8d2bd), 0, 0, 0.03); const h = grp(g, 0.75, -0.75, 0); h.rotation.z = rot; cyl(h, 0.1, 0.1, 0.3, metal(0xb9c2c0), 0, -0.42, 0); cyl(h, 0.16, 0.19, 1.5, paint(0x2f6b4a), 0, -1.3, 0); ball(h, 0, -2.05, 0, 0.19, 0.12, 0.19, paint(0x2f6b4a)); return g;
}
// 무당벌레(관찰통 속)
export function bug(p, x, y, z, s = 1, turn = 0.4) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  ball(g, 0, 0.12, 0, 0.3, 0.2, 0.26, paint(0xd8481f)); ball(g, 0.3, 0.1, 0, 0.12, 0.11, 0.15, paint(0x25211f)); line(g, [-0.3, 0.3, 0], [0.2, 0.31, 0], matte(0x25211f), 0.012);
  for (const [a, b] of [[-0.12, 0.14], [0.08, 0.15], [-0.02, 0.21], [-0.2, 0.08]]) for (const k of [-1, 1]) ball(g, a, 0.12 + 0.2 * sqrt(Math.max(0.05, 1 - (a / 0.3) ** 2 - (b * k / 0.26) ** 2)), b * k, 0.045, 0.025, 0.045, matte(0x25211f));
  for (const a of [-0.16, 0.02, 0.18]) for (const k of [-1, 1]) tube(g, [[a, 0.08, 0.18 * k], [a + a * 0.4, 0.1, 0.33 * k], [a + a * 0.7, -0.02, 0.4 * k]], 0.016, matte(0x25211f));
  for (const k of [-1, 1]) tube(g, [[0.38, 0.14, 0.06 * k], [0.5, 0.24, 0.12 * k], [0.56, 0.22, 0.18 * k]], 0.012, matte(0x25211f));
  return g;
}
// 뚜껑에 볼록렌즈가 달린 관찰통
export function viewbox(p) {
  const g = grp(p); lathe(g, [[0, 0.02], [1.15, 0.02], [1.2, 0.1], [1.2, 1.55], [1.27, 1.55], [1.22, 0.04], [1.15, 0], [0, 0]], glass(0xc9e6f0, 0.34));
  const rim = torus(g, 1.23, 0.06, paint(0x9fc3cf), 0, 1.56, 0); rim.rotation.x = H;
  cyl(g, 1.27, 1.27, 0.2, glass(0x8fbfb0, 0.3), 0, 1.68, 0); const l = torus(g, 0.82, 0.075, paint(0x2f6b4a), 0, 1.82, 0); l.rotation.x = H;
  ball(g, 0, 1.79, 0, 0.8, 0.17, 0.8, glass(0xd6eef7, 0.28));
  cyl(g, 1.12, 1.12, 0.03, matte(0xf1ead8), 0, 0.06, 0);
  const leafG = new THREE.CircleGeometry(0.75, 40); const lf = mesh(g, leafG, matte(0x6b9c45, { side: THREE.DoubleSide }), -0.05, 0.1, 0.05); lf.rotation.x = -H; lf.scale.set(1.15, 0.65, 1); line(g, [-0.9, 0.12, 0.05], [0.8, 0.12, 0.05], matte(0x9fbe6a), 0.018);
  bug(g, 0.0, 0.14, 0.12, 1.25, -0.5);
  for (const a of [0.3, 1.1, 1.9, 2.7, 3.5, 4.3, 5.1, 5.9]) ball(g, 1.0 * cos(a), 1.7, 1.0 * sin(a), 0.045, 0.11, 0.045, matte(0x3d5d52));
  return { lens: [0.45, 1.95, 0.3], box: [1.2, 0.7, 0.2], bug: [0.1, 0.4, 0.15] };
}
export function penNote(p) {
  const g = grp(p); box(g, 3.0, 0.14, 2.2, paint(0x2f6b4a), 0, 0.07, 0, 0.05); for (const k of [-1, 1]) box(g, 1.38, 0.06, 2.02, matte(0xfdfaf0), k * 0.71, 0.17, 0, 0.02);
  for (let i = 0; i < 6; i++) line(g, [0.18, 0.205, -0.7 + i * 0.28], [1.24, 0.205, -0.7 + i * 0.28], matte(0xb9c9bd), 0.008);
  for (let i = 0; i < 9; i++) ball(g, -1.15 + i * 0.01, 0.21, -0.9 + i * 0.22, 0.035, 0.05, 0.035, metal(0xaab4b2));
  const d = matte(0x4a4a46), q = [[-1.05, 0.21, 0.15], [-0.75, 0.21, -0.15], [-0.45, 0.21, -0.1], [-0.25, 0.21, 0.15], [-0.5, 0.21, 0.35], [-0.85, 0.21, 0.35], [-1.05, 0.21, 0.15]]; tube(g, q, 0.014, d);
  ball(g, -0.19, 0.21, 0.05, 0.11, 0.01, 0.1, d); for (const k of [-0.9, -0.7, -0.5]) { line(g, [k, 0.21, 0.33], [k - 0.12, 0.21, 0.62], d, 0.01); } line(g, [-0.16, 0.21, -0.02], [-0.04, 0.21, -0.3], d, 0.01);
  const pen = grp(g, 0.75, 0.32, 0.5); pen.rotation.set(0, 0.7, H); cyl(pen, 0.09, 0.09, 1.7, paint(0xe0a63a), 0, 0, 0); const t = mesh(pen, new THREE.ConeGeometry(0.09, 0.28, 24), matte(0xe8cfa2), 0, -0.99, 0); t.rotation.x = PI; mesh(pen, new THREE.ConeGeometry(0.03, 0.09, 16), matte(0x33302c), 0, -1.1, 0).rotation.x = PI; cyl(pen, 0.095, 0.095, 0.2, paint(0xd8746a), 0, 0.95, 0);
}

// 작은 두더지·개미·지렁이(단면 속)
export function mole(p, x, y, z, s = 1, flip = 1) {
  const g = grp(p, x, y, z); g.scale.set(s * flip, s, s); const f = matte(0x3f3c3e), k = matte(0xe3a397);
  ball(g, 0, 0, 0, 0.52, 0.3, 0.3, f); ball(g, 0.46, -0.02, 0, 0.26, 0.19, 0.2, f); ball(g, 0.73, -0.05, 0, 0.11, 0.07, 0.08, k); ball(g, 0.6, 0.07, 0.17, 0.025, 0.025, 0.02, matte(0x0f0e0e));
  for (const [a, b] of [[0.32, 0.27], [-0.28, 0.22]]) { const h = ball(g, a, -0.22, b, a > 0 ? 0.17 : 0.12, 0.07, 0.12, k); h.rotation.z = -0.35; for (let i = 0; i < 4; i++) ball(g, a + 0.1 + 0.015 * i, -0.25 - 0.015 * i, b - 0.08 + i * 0.055, 0.06, 0.018, 0.018, matte(0xf4e6d8)); }
  tube(g, [[-0.48, 0, 0], [-0.66, 0.04, 0], [-0.76, 0.12, 0]], 0.035, k);
}
export function ant(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.z = turn; const m = paint(0x2a2220);
  ball(g, -0.14, 0, 0, 0.12, 0.085, 0.08, m); ball(g, 0.02, 0.01, 0, 0.065, 0.055, 0.055, m); ball(g, 0.13, 0.03, 0, 0.075, 0.07, 0.065, m);
  for (const a of [-0.04, 0.02, 0.08]) tube(g, [[a, 0, 0.04], [a + (a - 0.02) * 1.2, 0.07, 0.1], [a + (a - 0.02) * 2.4, -0.11, 0.12]], 0.012, m);
  for (const k of [0.03, -0.01]) tube(g, [[0.18, 0.07, k], [0.27, 0.17, k], [0.36, 0.13, k]], 0.009, m);
}
export function worm(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const pts = N(9, i => [-0.8 + i * 0.2, 0.1 * sin(i * 1.45), 0]); tube(g, pts, 0.075, paint(0xd27f78)); ball(g, 0.8, 0.1 * sin(8 * 1.45), 0, 0.085, 0.075, 0.075, paint(0xd27f78)); ball(g, -0.8, 0, 0, 0.07, 0.07, 0.07, paint(0xd27f78)); for (let i = 1; i < 8; i++) { const r = torus(g, 0.077, 0.008, matte(0xb5615c), ...pts[i]); r.rotation.y = H; } }

// 굵기가 바뀌는 부드러운 몸통: [x, y, z, 반지름] 점을 차례로 잇는다
export function sweep(p, pts, mat, n = 26) {
  for (let k = 0; k < pts.length - 1; k++) { const a = pts[k], b = pts[k + 1];
    for (let i = 0; i <= n; i++) { const t = i / n, r = mix(a[3], b[3], t); ball(p, mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t), r, r, r, mat); } }
}
// 여우. arctic이면 작고 둥근 귀, 짧은 주둥이, 두꺼운 털
export function fox(p, { arctic = false } = {}) {
  const g = grp(p), m = matte(arctic ? 0xeef1f1 : 0xdcae6a), w = matte(arctic ? 0xfbfcfc : 0xf7ecd6), d = matte(0x241d1a), f = arctic ? 1.32 : 1, up = arctic ? -0.16 : 0.08;
  sweep(g, [[-0.72, 1.14 + up, 0, 0.33 * f], [-0.15, 1.12 + up, 0, 0.32 * f], [0.42, 1.16 + up, 0, 0.36 * f]], m);
  sweep(g, [[0.42, 1.2 + up, 0, 0.3 * f], [0.74, 1.55 + up, 0.04, 0.23 * f], [0.9, 1.75 + up, 0.08, 0.2 * f]], m);
  sweep(g, [[0.52, 1.04 + up, 0.1, 0.25 * f], [0.78, 1.42 + up, 0.16, 0.14 * f]], w);
  const top = 1.0 + up;
  for (const [x, z, front] of [[0.5, 0.2, 1], [0.34, -0.22, 1], [-0.72, 0.22, 0], [-0.56, -0.22, 0]]) {
    const t = arctic ? 1.45 : 1;
    if (front) sweep(g, [[x, top, z, 0.15 * t], [x + 0.02, 0.55, z, 0.085 * t], [x + 0.04, 0.13, z, 0.07 * t]], m);
    else sweep(g, [[x, top + 0.08, z * 0.9, 0.23 * t], [x + 0.14, 0.72, z, 0.12 * t], [x - 0.1, 0.42, z, 0.075 * t], [x - 0.02, 0.13, z, 0.068 * t]], m);
    ball(g, x + (front ? 0.11 : 0.05), 0.09, z, 0.15 * t, 0.09, 0.11 * t, arctic ? w : m);
  }
  sweep(g, [[-0.9, 1.2 + up, 0, 0.14 * f], [-1.28, 1.12 + up, 0.05, 0.27 * f], [-1.68, 0.82 + up, 0.12, 0.3 * f], [-1.98, 0.55 + up, 0.18, 0.2 * f]], m);
  sweep(g, [[-1.95, 0.58 + up, 0.175, 0.215 * f], [-2.2, 0.42 + up, 0.22, 0.05]], w);
  const h = grp(g, 0.98, 1.9 + up, 0.1); h.rotation.y = -0.72;
  const R = arctic ? 0.43 : 0.34, L = arctic ? 0.56 : 0.66;
  ball(h, 0, 0, 0, R * 0.95, R * 0.92, R * 1.02, m);
  sweep(h, [[0.08, -0.07, 0, R * 0.66], [L * 0.68, -0.13, 0, R * 0.3], [L, -0.14, 0, 0.055]], m);
  sweep(h, [[0.08, -0.16, 0, R * 0.58], [L * 0.66, -0.18, 0, R * 0.22], [L * 0.94, -0.17, 0, 0.035]], w);
  ball(h, L + 0.05, -0.12, 0, 0.075, 0.062, 0.078, d);
  for (const k of [-1, 1]) {
    const ex = R * 0.83, ey = 0.06, ez = 0.17 * k;
    ball(h, ex, ey, ez, 0.06, 0.07, 0.06, d); ball(h, ex + 0.048, ey + 0.028, ez + 0.012 * k, 0.018, 0.018, 0.018, matte(0xffffff));
    sweep(h, [[-0.02, -0.14, R * 0.7 * k, R * 0.36], [-0.16, -0.25, R * 1.08 * k, 0.03]], w, 14);
    const e = grp(h, -0.06, R * 0.66, R * 0.62 * k); e.rotation.x = k * (arctic ? 0.42 : 0.5); const q = grp(e); q.rotation.y = H;
    if (arctic) { extr(q, [[-0.15, 0], [-0.16, 0.16], [-0.09, 0.27], [0, 0.3], [0.09, 0.27], [0.16, 0.16], [0.15, 0]], 0.07, m, { bevel: 0.035, curve: true }); extr(q, [[-0.08, 0.05], [-0.085, 0.15], [0, 0.22], [0.085, 0.15], [0.08, 0.05]], 0.02, matte(0xd9b4ac), { z: 0.07, bevel: 0.01, curve: true }); }
    else { extr(q, [[-0.25, 0], [-0.3, 0.4], [-0.2, 0.82], [0, 1.14], [0.2, 0.82], [0.3, 0.4], [0.25, 0]], 0.05, m, { bevel: 0.03, curve: true }); extr(q, [[-0.15, 0.1], [-0.19, 0.42], [-0.11, 0.74], [0, 0.93], [0.11, 0.74], [0.19, 0.42], [0.15, 0.1]], 0.02, matte(0xe3a596), { z: 0.055, bevel: 0.01, curve: true }); }
  }
  return {};
}
// 오리의 발: 발가락 사이에 물갈퀴
export function duckfoot(p) {
  const o = paint(0xe8862a), o2 = paint(0xf0a14a), tips = [[-1.5, 1.05], [0, 1.9], [1.5, 1.05]];
  const web = grp(p, 0, 0.09, 0); web.rotation.x = -H;
  extr(web, [[0, -0.1], [-0.55, 0.3], tips[0], [-0.78, 1.02], [-0.45, 1.28], tips[1], [0.45, 1.28], [0.78, 1.02], tips[2], [0.55, 0.3]], 0.07, o2, { bevel: 0.015 });
  for (const [x, y] of tips) { sweep(p, [[0, 0.17, 0, 0.2], [x * 0.55, 0.15, -y * 0.55, 0.13], [x, 0.13, -y, 0.085]], o); const c = mesh(p, new THREE.ConeGeometry(0.075, 0.28, 20), matte(0x6b3a1c), x * 1.06, 0.12, -y * 1.06); c.rotation.set(-H, 0, -Math.atan2(x, y)); c.rotation.order = 'YXZ'; c.rotation.set(-H, -Math.atan2(x, y), 0); }
  sweep(p, [[0, 0.2, 0.02, 0.23], [0.02, 0.8, 0.14, 0.17], [0, 1.55, 0.1, 0.2]], o);
  return { web: [0.72, 0.12, -0.9] };
}
// 수리의 발: 굽은 발톱으로 나뭇가지를 움켜쥔 모습
export function talon(p) {
  const y = paint(0xe2b02c), k = paint(0x2b2624), br = matte(0x8a6440);
  const b = grp(p, 0, 0.55, 0); b.rotation.z = H; cyl(b, 0.46, 0.5, 4.2, br, 0, 0, 0); for (const e of [-1, 1]) cyl(b, 0.45, 0.45, 0.03, matte(0xc9a06a), 0, e * 2.11, 0);
  sweep(p, [[0, 1.4, 0, 0.3], [0.05, 2.0, -0.08, 0.2], [0, 2.55, -0.1, 0.27]], y);
  for (let i = 0; i < 26; i++) ball(p, 0.3 * cos(i * 2.4) * seed(i + 1), 2.62 + 0.35 * seed(i + 9), -0.1 + 0.3 * sin(i * 2.4) * seed(i + 4), 0.2, 0.3, 0.2, matte([0x6e4a2a, 0x835c36, 0x59391f][i % 3]));
  const toe = (dx, dir) => {
    sweep(p, [[dx * 0.2, 1.4, dir * 0.08, 0.22], [dx * 0.75, 1.27, dir * 0.42, 0.17], [dx, 0.85, dir * 0.62, 0.14], [dx * 1.02, 0.55, dir * 0.66, 0.12]], y);
    sweep(p, [[dx * 1.02, 0.55, dir * 0.66, 0.11], [dx * 1.04, 0.24, dir * 0.6, 0.075], [dx * 1.02, 0.08, dir * 0.4, 0.03], [dx, 0.06, dir * 0.22, 0.008]], k);
  };
  toe(-0.75, 1); toe(0, 1); toe(0.75, 1); toe(0.1, -1);
  return { claw: [0, 0.2, 0.6] };
}

export function fin(p, x, z, color = 0x2f8a6b, turn = 0) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const f = grp(g); f.rotation.x = -H;
  extr(f, [[-0.34, -0.2], [-0.62, 0.7], [-0.86, 1.95], [-0.4, 2.05], [0, 1.88], [0.4, 2.05], [0.86, 1.95], [0.62, 0.7], [0.34, -0.2]], 0.1, paint(color), { z: 0.08 });
  for (const k of [-1, 0, 1]) tube(g, [[k * 0.2, 0.17, -0.25], [k * 0.4, 0.17, -1.0], [k * 0.55, 0.17, -1.85]], 0.045, paint(0x1f5f49));
  const pk = lathe(g, [[0.2, 0], [0.42, 0.05], [0.44, 0.5], [0.34, 0.92], [0.26, 0.9], [0.34, 0.45], [0.2, 0.1]], paint(0x2b3330), 0, 0.3, 0.72); pk.rotation.x = -H; pk.scale.z = 0.65;
  torus(g, 0.36, 0.055, paint(0x2b3330), 0, 0.3, 0.86).scale.y = 0.7;
}
export function suction(p) {
  box(p, 5, 3.6, 0.2, paint(0xdfe9e2), 0, 1.8, -0.5, 0.03); for (let i = -2; i <= 2; i++) line(p, [i * 1.25 + 0.6, 0, -0.39], [i * 1.25 + 0.6, 3.6, -0.39], matte(0xc3d0c8), 0.015); for (let j = 1; j < 3; j++) line(p, [-2.5, j * 1.2, -0.39], [2.5, j * 1.2, -0.39], matte(0xc3d0c8), 0.015);
  const g = grp(p, -0.55, 2.3, -0.4); const q = grp(g); q.rotation.x = H; lathe(q, [[1.0, 0], [0.98, 0.07], [0.6, 0.24], [0.3, 0.46], [0.16, 0.5], [0, 0.5]], new THREE.MeshPhysicalMaterial({ color: 0xbfdcd2, roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.82, side: THREE.DoubleSide }));
  torus(g, 0.99, 0.045, paint(0x86b5a5), 0, 0, 0.03); tube(g, [[0, 0, 0.45], [0, -0.1, 0.8], [0, -0.75, 0.82], [0, -0.95, 1.05], [0, -0.75, 1.2]], 0.09, metal(0xc9cfce));
  const cup2 = grp(p, 1.45, 1.45, -0.1); cup2.rotation.set(0.1, -1.0, 0); const q2 = grp(cup2); q2.rotation.x = H; lathe(q2, [[0.72, 0], [0.7, 0.06], [0.42, 0.18], [0.2, 0.34], [0.1, 0.6], [0.2, 0.68], [0, 0.7]], paint(0x2f6b4a, { side: THREE.DoubleSide }));
  return { cup: [0.4, 2.55, -0.2], hook: [-0.55, 1.4, 0.7], under: [1.2, 1.5, 0.2] };
}
export function wheel(p, x, z, r = 0.45) { const w = grp(p, x, r, z); w.rotation.x = H; cyl(w, r, r, 0.34, matte(0x2c3032), 0, 0, 0); cyl(w, r * 0.55, r * 0.55, 0.36, metal(0xc4cbc9), 0, 0, 0); cyl(w, r * 0.16, r * 0.16, 0.4, paint(0x55605c), 0, 0, 0); for (let i = 0; i < 5; i++) ball(w, r * 0.34 * cos(i * 1.257), 0.18, r * 0.34 * sin(i * 1.257), 0.04, 0.04, 0.04, matte(0x4a524f)); }
export function grapple(p) {
  const y = paint(0xe2a52a), s = metal(0x8b9592), d = paint(0x2b3330);
  box(p, 4.6, 0.3, 1.4, d, -0.3, 0.75, 0, 0.08); for (const x of [-2.1, -1.1, 1.4]) for (const k of [-1, 1]) wheel(p, x, k * 0.82);
  box(p, 1.25, 1.35, 1.55, y, 1.45, 1.6, 0, 0.18); box(p, 0.06, 0.62, 1.2, paint(0xa8d2e3), 2.08, 1.85, 0, 0.03); box(p, 0.8, 0.6, 0.04, paint(0xa8d2e3), 1.5, 1.85, 0.79, 0.03);
  box(p, 2.5, 0.12, 1.55, y, -1.35, 0.95, 0, 0.04); for (const k of [-1, 1]) box(p, 2.5, 0.55, 0.1, y, -1.35, 1.27, k * 0.74, 0.04); box(p, 0.1, 0.55, 1.55, y, -2.6, 1.27, 0, 0.04);
  cyl(p, 0.26, 0.3, 1.5, y, 0.35, 1.6, 0); const boom = [[0.35, 2.35, 0], [-0.9, 3.9, 0], [-2.5, 3.55, 0]]; line(p, boom[0], boom[1], y, 0.17); line(p, boom[1], boom[2], y, 0.14); line(p, [0.35, 1.8, 0.2], [-0.45, 3.2, 0.2], s, 0.06); for (const q of boom) ball(p, ...q, 0.19, 0.19, 0.19, d);
  line(p, [-2.5, 3.55, 0], [-2.5, 2.9, 0], s, 0.07); cyl(p, 0.28, 0.28, 0.22, d, -2.5, 2.8, 0);
  for (const k of [-1, 1]) for (const z of [-0.28, 0.28]) { tube(p, [[-2.5 + 0.18 * k, 2.75, z], [-2.5 + 0.78 * k, 2.45, z], [-2.5 + 0.74 * k, 1.95, z], [-2.5 + 0.34 * k, 1.68, z]], 0.075, d); ball(p, -2.5 + 0.34 * k, 1.68, z, 0.085, 0.085, 0.085, s); }
  for (const [a, b, c] of [[-2.7, 2.02, 0], [-2.3, 2.05, 0.05], [-2.5, 2.38, 0]]) { const l = grp(p, a, b, c); l.rotation.x = H; cyl(l, 0.2, 0.2, 1.7, matte(0x8d6238), 0, 0, 0); for (const e of [-1, 1]) cyl(l, 0.16, 0.16, 0.02, matte(0xd9b47c), 0, e * 0.86, 0); }
  return { claw: [-3.15, 2.1, 0.3], arm: [-0.9, 3.9, 0], truck: [1.5, 2.1, 0.8] };
}
export function bullet(p) {
  // 앞코가 긴 고속 열차. 머리는 왼쪽.
  const L = 7.4, sec = 48, seg = 80, pos = [], col = [], ix = [], white = new THREE.Color(0xf1f2ee), blue = new THREE.Color(0x35507a), grey = new THREE.Color(0x9aa3a6);
  for (let i = 0; i <= seg; i++) { const t = i / seg, x = -L / 2 + t * L, k = Math.min(1, t / 0.62), r = 0.04 + 0.96 * Math.pow(Math.sin(k * H), 0.85);
    for (let j = 0; j <= sec; j++) { const a = j / sec * PI * 2, c = cos(a), s = sin(a), yy = 0.34 + 0.72 * r + 0.72 * r * Math.sign(s) * Math.pow(Math.abs(s), 0.8), zz = 0.82 * Math.pow(r, 0.8) * Math.sign(c) * Math.pow(Math.abs(c), 0.8);
      pos.push(x, yy, zz); const cc = s < -0.55 ? grey : (s > -0.12 && s < 0.14) ? blue : white; col.push(cc.r, cc.g, cc.b); if (i < seg && j < sec) { const q = i * (sec + 1) + j; ix.push(q, q + 1, q + sec + 1, q + 1, q + sec + 2, q + sec + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals();
  mesh(p, g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.25, clearcoat: 0.7 }));
  const end = mesh(p, new THREE.CircleGeometry(1, 48), matte(0x59625f), L / 2 - 0.01, 1.06, 0); end.rotation.y = H; end.scale.set(0.78, 0.68, 1);
  for (let i = 0; i < 4; i++) box(p, 0.42, 0.26, 0.05, paint(0x2b3b4c), 1.35 + i * 0.6, 1.45, 0.775, 0.07);
  const wd = ball(p, -0.55, 1.55, 0, 0.55, 0.19, 0.42, paint(0x2b3b4c)); wd.rotation.z = 0.3;
  for (const z of [-0.5, 0.5]) line(p, [-4.3, 0.05, z], [4.3, 0.05, z], metal(0x8b9592), 0.05); for (let i = 0; i < 17; i++) box(p, 0.22, 0.05, 1.5, matte(0x8a6a4a), -4 + i * 0.5, 0.0, 0, 0.01);
  return { nose: [-3.4, 0.75, 0.2] };
}

// 빌린 집게 손
const claw = [[0, 0.16], [1.0, 0.34], [1.7, 0.92], [2.5, 0.9], [3.05, 0.34], [2.95, 0.2], [2.45, 0.5], [1.9, 0.48], [1.15, -0.1], [0, -0.18], [-2.0, -0.2], [-2.1, 0.14]];
export function grabber(p, { open = 0.22, joined = true, band = false, hold = false, y = 0.14 } = {}) {
  const c = [0xc99a5b, 0xb98a4e];
  [1, -1].forEach((k, i) => { const g = grp(p, 0, y + i * 0.13, joined ? 0 : k * 1.15); g.rotation.y = joined ? k * open : 0; const f = grp(g); f.rotation.x = -H; f.scale.y = k; extr(f, claw, 0.09, matte(c[i]), { bevel: 0.012 }); });
  if (joined) { cyl(p, 0.17, 0.17, 0.08, metal(0xc9a84c), 0, y + 0.24, 0); ball(p, 0, y + 0.28, 0, 0.14, 0.07, 0.14, metal(0xd9b85a)); }
  if (band) { const m = matte(0xc4463a), w = 1.55 * sin(open) + 0.3; for (const dx of [0, 0.11]) tube(p, N(33, i => { const t = i / 32 * PI * 2; return [-1.55 + dx, y + 0.11 + 0.24 * sin(t), w * cos(t)]; }), 0.045, m); }
  if (hold) ball(p, 2.72, y + 0.2, 0, 0.3, 0.3, 0.3, paint(0x2f8a6b));
}

// 나비(표본)
export function butterfly(p, x, y, z, s = 1, { c = 0xf6f4ea, tip = 0x4a4744, rot = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = rot; const q = grp(g); q.rotation.x = -H;
  for (const k of [-1, 1]) { const w = grp(q); w.scale.x = k;
    extr(w, [[0.05, 0.12], [0.55, 0.78], [1.15, 0.92], [1.1, 0.45], [0.7, 0.1], [0.08, 0]], 0.03, matte(c), { curve: true, bevel: 0.008 });
    extr(w, [[0.06, -0.02], [0.66, -0.06], [0.88, -0.42], [0.6, -0.72], [0.28, -0.66], [0.07, -0.18]], 0.025, matte(c), { curve: true, bevel: 0.008 });
    extr(w, [[0.82, 0.83], [1.15, 0.92], [1.11, 0.62]], 0.045, matte(tip), { bevel: 0.006 }); ball(w, 0.66, 0.48, 0.03, 0.08, 0.08, 0.012, matte(tip)); }
  ball(g, 0, 0.05, 0.05, 0.07, 0.07, 0.46, matte(0x3a3532)); ball(g, 0, 0.07, -0.46, 0.09, 0.09, 0.09, matte(0x3a3532)); for (const k of [-1, 1]) { line(g, [0.02 * k, 0.09, -0.5], [0.3 * k, 0.09, -1.0], matte(0x3a3532), 0.012); ball(g, 0.3 * k, 0.09, -1.0, 0.035, 0.035, 0.05, matte(0x3a3532)); }
  cyl(g, 0.035, 0.035, 0.26, metal(0xb9c2c0), 0, 0.16, 0); ball(g, 0, 0.3, 0, 0.055, 0.055, 0.055, metal(0x8b9592));
}
