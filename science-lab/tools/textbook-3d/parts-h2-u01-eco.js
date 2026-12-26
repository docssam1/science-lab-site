// 고1 통합과학2 1단원: 생태계 풍경, 도로와 생태 통로, 밭, 종자 은행, 알약.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal } from './parts.js';
import * as A from './parts-land.js';
import { seed, ball, cloud } from './parts-water.js';
import * as G from './parts-h1-u03-geo.js';
import * as B from './parts-h2-u01-life.js';
import * as E from './parts-h2-u01.js';
import * as F from './parts-s51-u01.js';
import * as V0 from './parts-h2-u01-evo.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, exp, hypot, floor } = Math;
const { N, cl, ss, mix, fbm, noise } = A;
const C = c => new THREE.Color(c);
const plain = o => { const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, ...o }); m.userData.plain = true; return m; };
const ord = (m, k) => { m.renderOrder = k; m.userData.noShadow = true; return m; };
const vc = o => matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.7, ...o });

export function rabbit(p, x, y, z, s, turn = 0, c = 0xa8907a) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s); const m = matte(c, { roughness: 0.95 });
  B.taperTube(g, [[-0.55, 0.42, 0], [-0.25, 0.5, 0], [0.15, 0.45, 0], [0.4, 0.55, 0]], [0.18, 0.38, 0.27, 0.18], c, { n: 40 });
  ball(g, 0.56, 0.74, 0, 0.24, 0.22, 0.2, m); ball(g, 0.76, 0.69, 0, 0.11, 0.1, 0.12, matte(0xd9c8b4));
  ball(g, -0.62, 0.5, 0, 0.13, 0.13, 0.13, matte(0xf6f0e6));
  for (const q of [-1, 1]) {
    B.taperTube(g, [[0.5, 0.9, q * 0.09], [0.4, 1.2, q * 0.14], [0.26, 1.45, q * 0.18]], [0.07, 0.1, 0.02], c, { n: 16, flat: 0.45 });
    B.taperTube(g, [[0.51, 0.93, q * 0.12], [0.43, 1.17, q * 0.17], [0.32, 1.35, q * 0.2]], [0.02, 0.055, 0.008], 0xd9a69a, { n: 12, flat: 0.3 });
    ball(g, 0.66, 0.8, q * 0.17, 0.035, 0.04, 0.025, paint(0x1a120c));
    B.taperTube(g, [[0.3, 0.42, q * 0.16], [0.42, 0.12, q * 0.17], [0.55, 0.05, q * 0.17]], [0.09, 0.055, 0.05], c, { n: 12 });
    ball(g, -0.3, 0.3, q * 0.25, 0.25, 0.24, 0.12, m); B.taperTube(g, [[-0.4, 0.14, q * 0.28], [-0.05, 0.05, q * 0.28]], [0.07, 0.055], c, { n: 8 });
  }
  return g;
}

export function squirrel(p, x, y, z, s, turn = 0) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s); const c = 0xa8632f;
  B.taperTube(g, [[-0.2, 0.25, 0], [0, 0.45, 0], [0.18, 0.66, 0]], [0.24, 0.26, 0.15], c, { n: 24 });
  ball(g, 0.3, 0.88, 0, 0.19, 0.17, 0.16, matte(c)); ball(g, 0.46, 0.84, 0, 0.07, 0.065, 0.07, matte(0xe8d2b4));
  B.taperTube(g, [[-0.3, 0.2, 0], [-0.75, 0.3, 0], [-0.82, 0.8, 0], [-0.55, 1.15, 0], [-0.3, 1.12, 0]], [0.08, 0.2, 0.26, 0.24, 0.05], 0xb9743a, { n: 50, m: 24, ripple: 0.08, rf: 40 });
  for (const q of [-1, 1]) { B.taperTube(g, [[0.25, 1.0, q * 0.09], [0.22, 1.18, q * 0.11]], [0.055, 0.008], c, { n: 8 }); ball(g, 0.4, 0.93, q * 0.125, 0.03, 0.032, 0.02, paint(0x140e0a)); B.taperTube(g, [[0.15, 0.55, q * 0.14], [0.36, 0.45, q * 0.1]], [0.07, 0.035], c, { n: 8 }); ball(g, -0.05, 0.22, q * 0.19, 0.2, 0.16, 0.08, matte(c)); B.taperTube(g, [[-0.1, 0.07, q * 0.2], [0.22, 0.04, q * 0.2]], [0.055, 0.04], c, { n: 8 }); }
  ball(g, 0.4, 0.45, 0, 0.09, 0.1, 0.09, matte(0x8a6a3a));
  return g;
}

export function heron(p, x, y, z, s, turn = 0, c = 0xc9d2da) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  B.taperTube(g, [[-0.95, 1.15, 0], [-0.55, 1.32, 0], [0, 1.45, 0], [0.32, 1.55, 0]], [0.04, 0.24, 0.27, 0.14], c, { n: 36, flat: 0.75 });
  B.taperTube(g, [[0.25, 1.55, 0], [0.5, 1.85, 0], [0.26, 2.15, 0], [0.36, 2.42, 0], [0.52, 2.46, 0]], [0.12, 0.07, 0.065, 0.075, 0.09], 0xe4e8ec, { n: 40 });
  B.taperTube(g, [[0.56, 2.46, 0], [0.82, 2.4, 0], [1.08, 2.32, 0]], [0.055, 0.03, 0.006], 0xe0a53a, { n: 12 });
  for (const q of [-1, 1]) { ball(g, 0.55, 2.51, q * 0.075, 0.022, 0.022, 0.015, paint(0x15100a)); tube(g, [[-0.1 + q * 0.06, 1.25, q * 0.1], [-0.18 + q * 0.1, 0.7, q * 0.11], [-0.02 + q * 0.12, 0.02, q * 0.11]], 0.028, matte(0x9a7a3c), { n: 20 }); for (const d of [-0.5, 0, 0.5]) line(g, [-0.02 + q * 0.12, 0.02, q * 0.11], [0.2 + q * 0.12, 0.0, q * 0.11 + d * 0.16], matte(0x9a7a3c), 0.018);
    B.sheet(g, 40, 16, (t, u) => { const x = 0.24 - 1.28 * t, w = 2 * u - 1, hh = 0.19 * sin(PI * (0.1 + 0.9 * t)) ** 0.75 * (1 - 0.25 * t) + 0.004, yc = mix(1.5, 1.19, t ** 1.2); return [x, yc - w * hh, q * ((0.275 - 0.2 * t ** 1.6) * sqrt(max(0, 1 - 0.55 * w * w)) + 0.012), C(0x93a1b2).lerp(C(0x3f4a58), ss(0.58, 0.95, t + 0.14 * w)).multiplyScalar(1 - 0.14 * (sin(t * 26 - u * 9) > 0.75 && u > 0.4 ? 1 : 0))]; }, vc()); }
  tube(g, [[0.45, 2.54, 0], [0.2, 2.58, 0], [-0.05, 2.5, 0]], 0.014, matte(0x2a2e34), { n: 16 });
  return g;
}

export function duck(p, x, y, z, s, turn = 0) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  B.taperTube(g, [[-0.65, 0.34, 0], [-0.3, 0.2, 0], [0.15, 0.2, 0], [0.45, 0.28, 0]], [0.04, 0.27, 0.3, 0.14], 0x8a7a68, { n: 30 });
  B.taperTube(g, [[0.34, 0.3, 0], [0.48, 0.55, 0], [0.52, 0.66, 0]], [0.13, 0.085, 0.1], 0xe9e4d8, { n: 14 });
  ball(g, 0.56, 0.72, 0, 0.17, 0.15, 0.14, matte(0x1f5a3c, { roughness: 0.3 }));
  B.taperTube(g, [[0.7, 0.71, 0], [0.92, 0.65, 0]], [0.065, 0.035], 0xe8b032, { n: 8, flat: 1.6 });
  for (const q of [-1, 1]) { ball(g, 0.64, 0.77, q * 0.115, 0.022, 0.022, 0.015, paint(0x100c08)); ball(g, -0.12, 0.34, q * 0.23, 0.4, 0.13, 0.07, matte(0x6a5a48)).rotation.z = 0.14; }
  return g;
}

export function crab(p, x, y, z, s, turn = 0) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s); const c = 0xb8502e, m = matte(c, { roughness: 0.45 });
  B.sheet(g, 24, 40, (t, u) => { const a = u * T2, b = t * PI - H; return [0.42 * cos(b) * cos(a), 0.3 + 0.17 * sin(b), 0.3 * cos(b) * sin(a) * (1 - 0.15 * cos(a)), C(c).multiplyScalar(0.85 + 0.3 * noise(a * 5, t * 8))]; }, vc({ roughness: 0.4 }));
  for (const q of [-1, 1]) {
    tube(g, [[q * 0.12, 0.4, 0.24], [q * 0.14, 0.56, 0.3]], 0.025, m, { n: 8 }); ball(g, q * 0.14, 0.59, 0.31, 0.045, 0.045, 0.045, paint(0x17100c));
    B.taperTube(g, [[q * 0.3, 0.3, 0.14], [q * 0.56, 0.4, 0.32], [q * 0.44, 0.34, 0.54]], [0.07, 0.065, 0.1], c, { n: 16 });
    B.taperTube(g, [[q * 0.44, 0.38, 0.54], [q * 0.28, 0.42, 0.68], [q * 0.17, 0.36, 0.72]], [0.09, 0.05, 0.01], c, { n: 10 }); B.taperTube(g, [[q * 0.44, 0.3, 0.55], [q * 0.3, 0.24, 0.66], [q * 0.18, 0.3, 0.72]], [0.055, 0.035, 0.008], 0xe8c8a8, { n: 10 });
    [0.02, -0.12, -0.24].forEach((dz, i) => B.taperTube(g, [[q * 0.34, 0.28, dz], [q * (0.66 + 0.03 * i), 0.36, dz - 0.08 * i], [q * (0.82 + 0.04 * i), 0.02, dz - 0.14 * i]], [0.05, 0.035, 0.008], c, { n: 14 }));
  }
  return g;
}

export function butterfly(p, x, y, z, s, c = 0xf0a82c, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0.7, turn, 0);
  B.taperTube(g, [[0, -0.22, 0], [0, 0.1, 0], [0, 0.26, 0]], [0.025, 0.055, 0.035], 0x2a1e14, { n: 10, m: 10 });
  for (const q of [-1, 1]) { for (const [cx, cy, rx, ry, r] of [[0.3, 0.18, 0.33, 0.23, 0.45], [0.22, -0.18, 0.24, 0.19, -0.5]]) B.sheet(g, 10, 40, (t, u) => { const a = u * T2, X = cx + t * (rx * cos(a) * cos(r) - ry * sin(a) * sin(r)), Y = cy + t * (rx * cos(a) * sin(r) + ry * sin(a) * cos(r)); return [q * X, Y, 0.18 * abs(X), C(c).lerp(C(0x241a10), ss(0.8, 0.95, t)).lerp(C(0xfff4d8), t > 0.86 && sin(a * 14) > 0.6 ? 1 : 0)]; }, vc()); line(g, [q * 0.02, 0.26, 0], [q * 0.14, 0.45, 0.02], matte(0x2a1e14), 0.008); }
  return g;
}

export function shrub(p, x, y, z, s, c = 0x4f7f34, sd = 1) {
  const list = []; for (let i = 0; i < 160; i++) { const a = seed(i + sd) * T2, b = seed(i * 3 + sd) * H, r = 0.55 * s * (0.6 + 0.4 * seed(i * 7 + sd)); const d = new THREE.Vector3(cos(a) * cos(b), sin(b) + 0.2, sin(a) * cos(b)).normalize(); list.push([new THREE.Vector3(x, y + 0.08 * s, z).addScaledVector(d, r), d, 0.2 * s + 0.1 * s * seed(i), i % 3]); }
  B.blade(grp(p), list, 0.12 * s, [c, C(c).multiplyScalar(1.18).getHex(), C(c).multiplyScalar(0.82).getHex()]);
}

export function reed(p, x, y, z, h, sd = 1, c = 0x8a9a4a) {
  for (let i = 0; i < 9; i++) { const a = seed(i + sd) * T2, r = 0.12 * seed(i * 3 + sd), X = x + r * cos(a), Z = z + r * sin(a), L = h * (0.65 + 0.45 * seed(i * 5 + sd)), lean = (seed(i * 7 + sd) - 0.5) * 0.45;
    B.taperTube(p, [[X, y, Z], [X + lean * 0.3 * L, y + L * 0.55, Z], [X + lean * L, y + L * 0.95, Z]], [0.022, 0.016, 0.004], c, { n: 12, m: 6 });
    if (i % 3 === 0) B.taperTube(p, [[X + lean * 0.86 * L, y + L * 0.88, Z], [X + lean * L * 1.05, y + L * 1.12, Z]], [0.05, 0.028], 0x8a5a34, { n: 10, m: 10, ripple: 0.2, rf: 16 }); }
}

export function forest(p) {
  G.sky(p, [[0, '#8cc2ea'], [0.45, '#d9edf2'], [1, '#e8efd8']]);
  const stream = (x, z) => ss(0.55, 0.15, abs(x - 2.4 - 0.55 * sin(z * 0.75) + 0.1 * z));
  const top = (x, z) => 0.5 * ss(0.5, -6, z) + 0.16 * fbm(x * 0.6, z * 0.6) - 0.35 * stream(x, z);
  A.land(p, { w: 20, d: 16, n: 380, base: -1.6, h: top, color: (x, z, y) => C(0x6a8a3c).lerp(C(0x8a9a48), cl(0.5 + 2 * fbm(x * 0.9, z * 0.9))).lerp(C(0x8a7050), 0.8 * ss(0.56, 0.7, noise(x * 1.3 + 5, z * 1.3))).lerp(C(0x8f8268), stream(x, z) > 0.25 ? 1 : 0).getHex() });
  const wm = new THREE.MeshPhysicalMaterial({ color: 0x5fa8c8, roughness: 0.08, transparent: true, opacity: 0.78, clearcoat: 1 }); wm.userData.plain = true;
  B.sheet(p, 120, 4, (t, u) => { const z = mix(-6, 7.9, t), x = 2.4 + 0.55 * sin(z * 0.75) - 0.1 * z + (u - 0.5) * 0.76; return [x, 0.5 * ss(0.5, -6, z) - 0.12, z, C(0xffffff)]; }, wm);
  E.mountain(p, -4, -14, 3.2, 5.2, { c: 0x5f7a58, top: 0x6f8a64, sd: 6 }); E.mountain(p, 3.5, -15, 3.8, 6, { c: 0x6a8270, top: 0x7a9280, sd: 9 });
  const gy = (x, z) => top(x, z) - 0.02;
  N(46, i => { const x = -8 + 16 * ((i * 0.618034) % 1), z = -7.2 + 2.6 * seed(i * 3), s = 1.0 + 0.8 * seed(i); A.tree(p, x, gy(x, z), z, s, i % 3 ? 1 : 0); });
  A.tree(p, -4.3, gy(-4.3, -1.6), -1.6, 2.0, 0); A.tree(p, -3.0, gy(-3.0, -3.4), -3.4, 1.7, 1); A.tree(p, 4.4, gy(4.4, -2.4), -2.4, 1.9, 0); A.tree(p, 0.9, gy(0.9, -3.8), -3.8, 1.6, 0); A.tree(p, -1.2, gy(-1.2, -4.2), -4.2, 1.8, 1); A.tree(p, 3.4, gy(3.4, -4.6), -4.6, 1.7, 1);
  E.deer(p, -1.55, gy(-1.55, -1.0), -1.0, 0.82, 0.15);
  rabbit(p, 0.35, gy(0.35, 1.5), 1.5, 0.78, PI - 0.4);
  const stump = grp(p, -3.1, gy(-3.1, 1.4), 1.4); lathe(stump, [[0.52, 0], [0.4, 0.12], [0.36, 0.55], [0.38, 0.62], [0, 0.63]], matte(0x7a5a3a, { roughness: 0.95 }), 0, 0, 0, 24); N(3, i => torus(stump, 0.08 + 0.09 * i, 0.008, matte(0xb99468), 0, 0.635, 0).rotation.x = H);
  squirrel(p, -3.15, gy(-3.1, 1.4) + 0.62, 1.4, 0.72, 0.2);
  duck(p, 2.5 + 0.55 * sin(2.2 * 0.75) - 0.22, -0.2, 2.2, 0.7, -0.6);
  butterfly(p, -0.5, 1.9, 1.0, 0.55, 0xf0a82c, 0.3); butterfly(p, 3.9, 2.3, 0.4, 0.42, 0x6a8ae0, -0.4);
  E.bird(p, -2.3, 2.9, -3, 0.42); E.bird(p, 1.6, 2.5, -4, 0.3);
  shrub(p, -4.6, gy(-4.6, 1.0), 1.0, 1.1, 0x4f7f34, 3); shrub(p, 4.3, gy(4.3, 1.2), 1.2, 1.0, 0x5a8a30, 9); shrub(p, 0.9, gy(0.9, -1.6), -1.6, 0.9, 0x3f6f30, 5); shrub(p, -2.6, gy(-2.6, -1.9), -1.9, 0.8, 0x6a9438, 11);
  A.grass(p, [-7, 7, -5.5, 6], { n: 5200, size: 0.16, h: gy, skip: (x, z) => stream(x, z) > 0.05 });
  [[1.0, 2.2], [1.35, 2.45], [0.75, 2.6], [-1.9, 2.1], [-2.15, 2.4], [3.9, 2.2]].forEach(([x, z], i) => { const g = grp(p, x, gy(x, z), z); const s = 0.6 + 0.3 * seed(i); cyl(g, 0.05 * s, 0.07 * s, 0.26 * s, matte(0xf1e6cc), 0, 0.13 * s, 0); lathe(g, [[0.2 * s, 0.24 * s], [0.17 * s, 0.32 * s], [0.1 * s, 0.38 * s], [0, 0.4 * s]], matte(i % 2 ? 0xa8542e : 0xd8a86a), 0, 0, 0, 24); });
  [[-0.9, 2.0, 0xf4f0e6], [-0.6, 2.35, 0xe86a9a], [-1.15, 2.6, 0xf2d24a], [1.7, 1.3, 0x9a7ad8], [3.6, 1.5, 0xf4f0e6], [-4.0, 2.3, 0xf2d24a]].forEach(([x, z, c], i) => B.flower(p, x, gy(x, z), z, 0.55, { petal: c, turn: i }));
  N(26, i => { const z = -3 + 8 * seed(i), x = 2.4 + 0.55 * sin(z * 0.75) - 0.1 * z + (i % 2 ? 0.52 : -0.52); A.boulder(p, x, gy(x, z) + 0.05, z, 0.08 + 0.12 * seed(i + 2), 0x9a9486, false); });
  return { deer: [-1.55, 2.2, -1.0], rabbit: [0.35, 1.0, 1.5], squirrel: [-3.1, 1.6, 1.4], duck: [2.7, 0.3, 2.2], stream: [2.9, 0.0, 1.0], tree: [-3.8, 2.9, -1.6], butterfly: [-0.5, 1.9, 1.0], bird: [-2.3, 3.7, -3] };
}

export function mudflat(p) {
  G.sky(p, [[0, '#93c6ea'], [0.45, '#e3eef2'], [1, '#d9d3c4']]);
  const pool = (x, z) => max(ss(1, 0.6, hypot((x + 2.6) / 1.5, (z - 0.6) / 0.8)), ss(1, 0.6, hypot((x - 1.8) / 1.9, (z + 1.7) / 0.9)), ss(0.55, 0.2, abs(x - 0.5 * sin(z * 1.1) - 0.3 - 0.25 * z)) * ss(2.6, -0.5, z));
  const sea = z => ss(-3.6, -5.2, z);
  const top = (x, z) => 0.1 * fbm(x * 0.7, z * 0.7) + 0.02 * sin(x * 5 + 2 * fbm(x, z)) - 0.16 * pool(x, z) - 0.4 * sea(z);
  A.land(p, { w: 20, d: 16, n: 420, base: -1.6, h: top, color: (x, z) => C(0x9a8870).lerp(C(0x7a6a58), cl(0.5 + 2.2 * fbm(x * 0.8, z * 0.8))).lerp(C(0xb2a288), 0.7 * ss(0.58, 0.72, noise(x * 1.5, z * 1.5 + 4))).multiplyScalar(0.95 + 0.1 * sin(z * 9 + 3 * fbm(x * 0.6, z))).getHex(), layers: [0x8a7862, 0x6f604f, 0x7d6c58] });
  const wm = () => { const m = new THREE.MeshPhysicalMaterial({ color: 0x86b4c4, roughness: 0.04, metalness: 0.15, transparent: true, opacity: 0.72, clearcoat: 1 }); m.userData.plain = true; return m; };
  const w1 = mesh(p, new THREE.PlaneGeometry(30, 3.9), wm(), 0, -0.14, -5.55); w1.rotation.x = -H;
  [[-2.6, 0.6, 1.3, 0.7], [1.8, -1.7, 1.7, 0.8]].forEach(([x, z, a, b]) => { const q = mesh(p, new THREE.CircleGeometry(1, 56), wm(), x, -0.055, z); q.rotation.x = -H; q.scale.set(a, b, 1); });
  E.mountain(p, -3.6, -7.9, 0.85, 2.6, { c: 0x5f7a66, top: 0x6f8c78, sd: 12, y: -0.2, peaks: 2 }); E.mountain(p, 3.9, -8.1, 0.65, 2.2, { c: 0x718a82, sd: 15, y: -0.2, peaks: 1 }); E.mountain(p, 0.9, -8.4, 0.34, 1.0, { c: 0x6f8a80, sd: 18, y: -0.2, peaks: 0 });
  cloud(p, -1.6, 0.85, -9, 1.0, 0.95, 0xffffff); cloud(p, 2.4, 1.15, -9, 0.75, 0.95, 0xffffff);
  const gy = (x, z) => top(x, z);
  heron(p, -2.35, -0.14, 0.5, 1.02, -0.25);
  crab(p, 0.6, gy(0.6, 1.9), 1.9, 0.82, -0.2); crab(p, 2.9, gy(2.9, 0.4), 0.4, 0.55, 0.3); crab(p, -0.9, gy(-0.9, -0.9), -0.9, 0.42, -0.4);
  [[1.7, 2.3, 0.3], [2.25, 1.85, -0.6], [-1.0, 2.55, 1.1], [3.4, 2.3, 0.9]].forEach(([x, z, t], i) => { const g = grp(p, x, gy(x, z) - 0.02, z); g.rotation.y = t; F.shell(g, 0.17, { c: [[0x8a7a68, 0xe8ddc8], [0x6a5a50, 0xd9c8a8]][i % 2], n: 100 }); });
  N(26, i => { const x = -5 + 10 * seed(i), z = -2.8 + 5.6 * seed(i + 3); torus(p, 0.055, 0.022, matte(0x6a5a48), x, gy(x, z) + 0.01, z).rotation.x = H; N(5, k => ball(p, x + 0.16 * cos(k * 2.3 + i), gy(x, z) + 0.02, z + 0.14 * sin(k * 1.7 + i), 0.028, 0.02, 0.028, matte(0x87765f))); });
  [[-4.6, -1.8], [-3.9, -2.7], [3.9, -0.6], [4.6, 0.5], [4.3, -2.6], [-4.9, 1.6], [3.5, -3.1], [-2.0, -3.0]].forEach(([x, z], i) => reed(p, x, gy(x, z) - 0.02, z, 0.9 + 0.5 * seed(i), i * 7));
  N(34, i => { const x = -5.5 + 11 * seed(i * 5), z = -3 + 7 * seed(i * 9); if (pool(x, z) < 0.15) { const col = [0xa8483e, 0x8a5a3a, 0x718a3e][i % 3], y = gy(x, z) - 0.02; N(7, k => { const a = k * 2.4 + i, r = k ? 0.05 + 0.05 * seed(i + k) : 0, hh = 0.09 + 0.1 * seed(i * 3 + k); B.taperTube(p, [[x, y, z], [x + r * 0.5 * cos(a), y + hh * 0.6, z + r * 0.5 * sin(a)], [x + r * cos(a), y + hh, z + r * sin(a)]], [0.016, 0.013, 0.007], col, { n: 6, m: 6 }); ball(p, x + r * cos(a), y + hh, z + r * sin(a), 0.015, 0.022, 0.015, matte(col)); ball(p, x + r * 0.55 * cos(a), y + hh * 0.62, z + r * 0.55 * sin(a), 0.018, 0.018, 0.018, matte(col)); }); } });
  E.bird(p, -0.4, 2.2, -4, 0.4); E.bird(p, 0.5, 2.4, -5, 0.3); E.bird(p, 1.6, 2.1, -4, 0.25);
  return { heron: [-2.35, 2.3, 0.5], crab: [0.6, 0.5, 1.9], shell: [1.7, 0.2, 2.3], reed: [4.25, 1.2, 0.5], sea: [0, -0.1, -6], mud: [-0.2, 0.1, 0.4] };
}

export function river(p, { lake = false } = {}) {
  G.sky(p, [[0, '#8cc2ea'], [0.45, '#dcedf3'], [1, '#e6edd6']]);
  const wat = (x, z) => lake ? ss(1.12, 0.86, hypot((x - 0.2) / 4.3, (z + 0.9) / 2.9) + 0.14 * fbm(x * 0.7, z * 0.7)) : ss(1.75, 1.05, abs(z + 0.5 - 1.1 * sin(x * 0.55 + 0.6)) + 0.3 * fbm(x, z));
  const top = (x, z) => 0.22 + 0.14 * fbm(x * 0.6, z * 0.6) + 0.5 * ss(-2, -6, z) - 0.95 * wat(x, z);
  A.land(p, { w: 20, d: 16, n: 420, base: -1.8, h: top, color: (x, z, y) => y < -0.12 ? C(0x8f8264).lerp(C(0x6f6a52), cl(-y)).getHex() : y < 0.06 ? 0xc7b48a : C(0x6a8a3c).lerp(C(0x92a24c), cl(0.5 + 2 * fbm(x * 0.9, z * 0.9))).lerp(C(0x8f7652), 0.6 * ss(0.6, 0.72, noise(x * 1.2, z * 1.2))).getHex() });
  const wm = new THREE.MeshPhysicalMaterial({ color: lake ? 0x4f93b8 : 0x62a8bc, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.66, clearcoat: 1 }); wm.userData.plain = true;
  const geo = new THREE.PlaneGeometry(20, 16, 200, 160); geo.rotateX(-H); const a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, top(x, z) < 0.02 ? 0.0 + 0.012 * sin(x * 4 + z * 3) : -0.6); }
  geo.computeVertexNormals(); const w = mesh(p, geo, wm, 0, 0, 0); w.userData.noShadow = true; w.renderOrder = 6;
  E.mountain(p, -4.5, -14, lake ? 4.2 : 3.0, 5, { c: 0x5f7a58, top: 0x6f8a64, sd: 21 }); E.mountain(p, 3.6, -15, lake ? 3.4 : 4.0, 6, { c: 0x6a8270, top: 0x7a9280, sd: 23 });
  cloud(p, -1.0, 4.4, -12, 1.1, 0.95, 0xffffff); cloud(p, 4.6, 3.8, -12, 0.8, 0.95, 0xffffff);
  const gy = (x, z) => top(x, z) - 0.02;
  N(40, i => { const x = -8 + 16 * ((i * 0.618034) % 1), z = -7.4 + 2.4 * seed(i * 3); A.tree(p, x, gy(x, z), z, 0.8 + 0.8 * seed(i), i % 3 ? 1 : 0); });
  [[-4.7, -4.0, 1.5, 0], [-3.6, -4.6, 1.2, 1], [4.6, -4.2, 1.6, 0], [3.4, -5.0, 1.3, 1], [-5.2, 1.8, 1.0, 0]].forEach(([x, z, s, k]) => A.tree(p, x, gy(x, z), z, s, k));
  const edge = lake ? [[-3.6, 0.6], [-3.0, 1.4], [3.4, 0.8], [3.8, -0.2], [-4.0, -1.8], [2.6, 1.7], [-1.9, 2.0], [4.1, -2.0]] : [[-4.2, -0.2], [-3.4, 1.9], [-1.2, 1.9], [2.6, 1.0], [3.9, -2.4], [-4.8, -2.5], [1.5, -2.4], [4.6, 1.4]];
  edge.forEach(([x, z], i) => reed(p, x, max(-0.1, gy(x, z)), z, 0.8 + 0.6 * seed(i), i * 11));
  const dz = lake ? 0.2 : -0.5 + 1.1 * sin(0.5 * 0.55 + 0.6);
  duck(p, 0.3, -0.12, dz, 0.75, -0.3); duck(p, -0.55, -0.1, dz - 0.35, 0.55, -0.2);
  heron(p, lake ? -2.9 : -2.4, lake ? -0.3 : -0.35, lake ? 0.55 : 0.6, 0.85, 0.2);
  F.fish(p, lake ? 1.6 : 2.0, -0.16, lake ? 0.9 : 0.7, 0.3, { c: 0x6a7f5a });
  F.fish(p, lake ? 2.3 : -0.9, -0.2, lake ? 0.2 : 0.9, 0.24, { c: 0x6a7f5a });
  [[lake ? -1.4 : 1.4, lake ? 0.9 : -0.1], [lake ? -1.0 : 1.9, lake ? 1.2 : 0.2], [lake ? -1.7 : 1.0, lake ? 1.35 : 0.4], [lake ? 1.0 : -1.8, lake ? -1.6 : -0.1]].forEach(([x, z], i) => { const g = grp(p, x, 0.02, z); const s = new THREE.Shape(); s.absarc(0, 0, 0.26, 0.35, T2 - 0.1); s.lineTo(0, 0); const m = mesh(g, new THREE.ShapeGeometry(s, 32), matte(0x5f9a44, { side: THREE.DoubleSide, roughness: 0.4 })); m.rotation.x = -H; m.rotation.z = i * 2; if (i % 2 === 0) N(9, k => { const t = k / 9 * T2; const q = ball(g, 0.06 * cos(t), 0.07, 0.06 * sin(t), 0.035, 0.1, 0.02, matte(0xf4d8e2)); q.rotation.set(0.6 * sin(t), 0, -0.6 * cos(t)); }); });
  const foam = plain({ color: 0xffffff, opacity: 0.4 });
  if (!lake) { N(46, i => { const x = -6 + 12 * seed(i + 3), z0 = -0.5 + 1.1 * sin(x * 0.55 + 0.6) + (seed(i + 9) - 0.5) * 1.6, L = 0.3 + 0.45 * seed(i + 5); if (top(x, z0) < -0.2) ord(tube(p, N(7, k => { const xx = x + L * k / 6; return [xx, 0.03, z0 + 1.1 * (sin(xx * 0.55 + 0.6) - sin(x * 0.55 + 0.6)) + 0.015 * sin(k * 2)]; }), 0.011, foam, { n: 12 }), 9); });
    N(34, i => { const x = -6 + 12 * seed(i + 41), side = i % 2 ? 1 : -1, z = -0.5 + 1.1 * sin(x * 0.55 + 0.6) + side * (1.22 + 0.35 * seed(i + 43)); A.boulder(p, x, max(-0.02, gy(x, z)) + 0.02, z, 0.09 + 0.17 * seed(i + 47) ** 2, [0x9a9486, 0x877f72, 0xada697][i % 3], false); }); }
  else N(5, i => [0, 1].forEach(j => { const [cx, cz] = [[0.3, 0.2], [-0.55, -0.15], [1.6, -1.6], [-1.6, -1.9], [2.3, -0.3]][i], R = 0.36 + 0.3 * j; const m = ord(mesh(p, new THREE.RingGeometry(R, R + 0.018, 64), plain({ color: 0xffffff, opacity: 0.5 - 0.22 * j })), 9); m.rotation.x = -H; m.position.set(cx, 0.028, cz); m.scale.set(1, 0.7, 1); }));
  butterfly(p, 3.0, 1.6, 1.8, 0.4, 0xf2d24a, -0.3);
  A.grass(p, [-7, 7, -5.5, 6], { n: 4200, size: 0.17, h: gy, skip: (x, z) => top(x, z) < 0.1 });
  N(40, i => { const x = -6 + 12 * seed(i), z = -5 + 10 * seed(i + 7); if (top(x, z) > -0.02 && top(x, z) < 0.12) A.boulder(p, x, gy(x, z) + 0.05, z, 0.08 + 0.14 * seed(i + 2), 0x9a9486, false); });
  E.bird(p, -1.8, 2.6, -3, 0.36);
  return { water: [1.2, 0.05, dz], duck: [0.3, 0.6, dz], heron: [-2.4, 2.0, 0.6], fish: [2.0, -0.1, 0.7], reed: [3.9, 1.0, -2.4], tree: [-3.7, 2.2, -4] };
}

function car(p, x, y, z, s, turn, c) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const body = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.28, clearcoat: 1, metalness: 0.2 });
  box(g, 1.7, 0.36, 0.86, body, 0, 0.4, 0, 0.14);
  const sh = new THREE.Shape(); sh.moveTo(-0.55, 0); sh.lineTo(0.45, 0); sh.quadraticCurveTo(0.25, 0.36, 0.08, 0.38); sh.lineTo(-0.3, 0.38); sh.quadraticCurveTo(-0.5, 0.32, -0.55, 0);
  mesh(g, new THREE.ExtrudeGeometry(sh, { depth: 0.72, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3 }), body, -0.05, 0.57, -0.36);
  for (const q of [-1, 1]) { box(g, 0.34, 0.22, 0.02, matte(0x2c3e50, { roughness: 0.15 }), -0.24, 0.74, q * 0.41, 0.01); box(g, 0.24, 0.22, 0.02, matte(0x2c3e50, { roughness: 0.15 }), 0.14, 0.74, q * 0.41, 0.01);
    for (const k of [-0.55, 0.55]) { const w = cyl(g, 0.22, 0.22, 0.16, matte(0x1d1f22), k, 0.22, q * 0.42); w.rotation.x = H; const h = cyl(g, 0.11, 0.11, 0.17, metal(0xc4c9cf), k, 0.22, q * 0.425); h.rotation.x = H; }
    box(g, 0.04, 0.1, 0.18, paint(0xfff3c0), 0.85, 0.44, q * 0.26, 0.01); box(g, 0.04, 0.09, 0.18, paint(0xd8362c), -0.85, 0.44, q * 0.26, 0.01); }
}

function roadBed(p, top, base = -1.2) {
  const asph = matte(0x4a4e54, { roughness: 0.95 });
  box(p, 24, 0.12, 2.2, asph, 0, 0.0, 0, 0.02);
  for (const q of [-1, 1]) { box(p, 24, 0.04, 0.09, matte(0xf2f2ee), 0, 0.075, q * 0.95, 0.01); box(p, 24, 0.14, 0.2, matte(0xb9b7ae), 0, 0.02, q * 1.2, 0.03); }
  N(16, i => box(p, 0.65, 0.02, 0.09, matte(0xf2c94a), -11.2 + i * 1.5, 0.068, 0, 0.005));
  for (const q of [-1, 1]) { N(24, i => box(p, 0.07, 0.42, 0.07, metal(0x9aa1a8), -11.5 + i, 0.24, q * 1.5, 0.01)); box(p, 24, 0.12, 0.04, metal(0xc4c9cf), 0, 0.42, q * 1.5 + q * 0.04, 0.01); }
}

function woods(p, gy, list) { list.forEach(([x, z, s, k]) => A.tree(p, x, gy(x, z), z, s, k)); }

export function roadScene(p, { bridge = false } = {}) {
  G.sky(p, [[0, '#8cc2ea'], [0.5, '#dcedf3'], [1, '#e6edd6']]);
  const flatZ = z => ss(1.5, 2.3, abs(z));
  const top = (x, z) => flatZ(z) * (0.14 * fbm(x * 0.6, z * 0.6) + 0.03) + 0.5 * ss(-4, -8, z) - 0.04;
  A.land(p, { w: 24, d: 20, n: 400, base: -1.4, h: top, color: (x, z) => abs(z) < 1.75 ? C(0xa89a7c).lerp(C(0x8a8064), cl(0.5 + 2 * fbm(x * 2, z * 2))).getHex() : C(0x668838).lerp(C(0x8a9c46), cl(0.5 + 2 * fbm(x * 0.9, z * 0.9))).lerp(C(0x8a7050), 0.6 * ss(0.58, 0.72, noise(x * 1.2, z * 1.2))).getHex() });
  roadBed(p, top);
  const gy = (x, z) => top(x, z) - 0.02;
  E.mountain(p, -5, -17, 3.4, 5.5, { c: 0x5f7a58, top: 0x6f8a64, sd: 31 }); E.mountain(p, 5, -18, 4.0, 6, { c: 0x6a8270, top: 0x7a9280, sd: 33 });
  const gap = bridge ? 2.6 : 0;
  N(150, i => { const x = -9 + 18 * ((i * 0.618034) % 1), z = -2.5 - 7 * ((i * 0.414214 + 0.1 * seed(i)) % 1), s = 0.75 + 0.6 * seed(i * 3); if (!(bridge && abs(x) < gap && z > -4.6) && !(abs(x) < 3.0 && z > -3.6 && i % 3)) A.tree(p, x, gy(x, z), z, s, i % 4 ? 1 : 0); });
  N(70, i => { const x = -9 + 18 * ((i * 0.618034 + 0.3) % 1), z = 2.6 + 4.5 * ((i * 0.414214) % 1); if (abs(x) > (bridge ? 3.0 : 3.4) || (z > 5.4 && abs(x) > 2)) A.tree(p, x, gy(x, z), z, 0.6 + 0.4 * seed(i * 3), i % 4 ? 1 : 0); });
  N(30, i => { const x = -6 + 12 * seed(i + 41), z = (i % 2 ? 1 : -1) * (1.9 + 2.2 * seed(i + 7)); if (!bridge || abs(x) > 2.4) shrub(p, x, gy(x, z), z, 0.45 + 0.3 * seed(i), [0x4f7f34, 0x6a9438, 0x3f6f30][i % 3], i * 5); });
  A.grass(p, [-8, 8, -5, 6], { n: 4800, size: 0.14, h: gy, skip: (x, z) => abs(z) < 1.75 });
  if (!bridge) {
    car(p, -3.1, 0.06, 0.48, 0.95, 0, 0xc8402e); car(p, 2.6, 0.06, -0.48, 0.95, PI, 0x2f6fb0);
    E.deer(p, 0.4, gy(0.4, -2.4), -2.4, 0.78, -0.95); rabbit(p, -1.35, gy(-1.35, -2.0), -2.0, 0.72, -1.25); squirrel(p, 1.95, gy(1.95, -1.9), -1.9, 0.62, -1.3);
    E.deer(p, 2.0, gy(2.0, 2.9), 2.9, 0.62, 2.0); rabbit(p, -0.55, gy(-0.55, 2.3), 2.3, 0.72, 1.5);
    return { road: [0, 0.1, 0], forestA: [-3, 1.4, -3], forestB: [3, 1.0, 3.5], deer: [0.4, 2.0, -2.4], rabbit: [-0.55, 0.8, 2.3], car: [-3.1, 0.8, 0.5] };
  }
  const conc = matte(0xcac7bd, { roughness: 0.92 }), W = 4.2, hump = z => 1.75 * max(0, 1 - (abs(z) / 4.4) ** 2.6) ** 0.9;
  for (const q of [-1, 1]) {
    const sh = new THREE.Shape(); sh.moveTo(-4.4, 0); for (let i = 0; i <= 60; i++) { const z = mix(-4.4, 4.4, i / 60); sh.lineTo(z, hump(z) + 0.06); } sh.lineTo(1.75, 0); sh.lineTo(1.75, 0.55); sh.quadraticCurveTo(0, 1.75, -1.75, 0.55); sh.lineTo(-1.75, 0); sh.closePath();
    const m = mesh(p, new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, curveSegments: 40 }), conc, q * W / 2 - 0.11, 0, 0); m.rotation.y = -H; m.position.x = q * W / 2 + 0.11;
    tube(p, N(60, i => { const z = mix(-4.4, 4.4, i / 59); return [q * W / 2, hump(z) + 0.5, z]; }), 0.045, matte(0x8a6a44), { n: 120 });
    N(19, i => { const z = -4.05 + i * 0.45; box(p, 0.09, 0.46, 0.09, matte(0x8a6a44), q * W / 2, hump(z) + 0.28, z, 0.015); });
  }
  const arch = z => 0.55 + 0.6 * max(0, 1 - (z / 1.75) ** 2);
  B.sheet(p, 80, 2, (t, u) => { const z = mix(-1.75, 1.75, t); return [mix(-W / 2, W / 2, u / 1), arch(z), z, C(0x9a978c)]; }, vc({ roughness: 0.95 }));
  B.sheet(p, 160, 120, (t, u) => { const z = mix(-4.4, 4.4, t), x = (u - 0.5) * (W - 0.02); return [x, hump(z) + 0.02 + 0.05 * fbm(x * 2, z * 2), z, C(0x668838).lerp(C(0x8a9c46), cl(0.5 + 2 * fbm(x * 1.6, z * 1.6))).lerp(C(0x9a8058), 0.9 * ss(0.62, 0.3, abs(x - 0.5 * sin(z * 0.8)))).multiplyScalar(0.9 + 0.2 * noise(x * 11, z * 11))]; }, vc({ roughness: 0.96 }));
  N(1500, i => { const x = (seed(i) - 0.5) * (W - 0.3), z = -4.2 + 8.4 * seed(i + 9); if (abs(x - 0.5 * sin(z * 0.8)) > 0.55) B.taperTube(p, [[x, hump(z), z], [x + 0.03 * sin(i), hump(z) + 0.1 + 0.08 * seed(i * 3), z]], [0.018, 0.003], [0x6f9438, 0x86a444, 0x5a7f30][i % 3], { n: 3, m: 4 }); });
  [[-1.6, -1.6], [1.65, -0.6], [-1.65, 0.9], [1.55, 1.9], [-1.5, 3.0], [1.6, -3.0], [-1.45, -3.3]].forEach(([x, z], i) => shrub(p, x, hump(z), z, 0.6, [0x4f7f34, 0x6a9438][i % 2], i * 13));
  E.deer(p, 0.15, hump(0.4) + 0.03, 0.4, 0.66, -H - 0.12);
  rabbit(p, -0.55, hump(1.9) + 0.03, 1.9, 0.6, -H); squirrel(p, 0.8, hump(-1.6) + 0.03, -1.6, 0.52, -H);
  car(p, -4.0, 0.06, 0.48, 0.95, 0, 0xc8402e); car(p, 4.1, 0.06, -0.48, 0.95, PI, 0x2f6fb0);
  return { bridge: [0, 1.8, 0], deer: [0.15, 3.0, 0.4], road: [-4.4, 0.1, 0], car: [-4.0, 0.8, 0.5], forestA: [-3.3, 1.5, -3.6], forestB: [3.4, 1.0, 3.4] };
}

export function seedJar(p, x, y, z, s, kind) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const gl = new THREE.MeshPhysicalMaterial({ color: 0xe4f2f6, roughness: 0.05, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 }); gl.userData.plain = true;
  const cols = [0xd8b05c, 0x8a5a30, 0xc8442e, 0x4a3a2a, 0xe8dcb8, 0x6a8a3a, 0xf0c02c][kind % 7];
  const size = [0.05, 0.075, 0.062, 0.04, 0.085, 0.055, 0.046][kind % 7], lv = 0.55 + 0.22 * seed(kind * 3 + x);
  const list = []; const R = 0.33;
  for (let yy = size; yy < lv; yy += size * 1.35) { const n = floor(PI * (R - size) / (size * 0.95)); for (let k = 0; k < n * 2; k++) { const a = k / (n * 2) * T2 + yy * 13, r = R - size; list.push([r * cos(a), yy, r * sin(a), a]); } }
  for (let k = 0; k < 60; k++) { const a = seed(k + x) * T2, r = (R - size) * sqrt(seed(k * 3 + z)); list.push([r * cos(a), lv + 0.02 * seed(k), r * sin(a), a * 3]); }
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), matte(0xffffff, { roughness: 0.5 }), list.length), o = new THREE.Object3D(), c = new THREE.Color();
  list.forEach(([a, b, d, r], i) => { o.position.set(a, b, d); o.scale.set(size, size * 0.72, size * 0.82); o.rotation.set(sin(i), r, cos(i * 2)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(cols).multiplyScalar(0.82 + 0.36 * seed(i))); }); g.add(im);
  const j = lathe(g, [[0, 0.005], [0.33, 0.01], [0.37, 0.06], [0.37, 0.92], [0.27, 1.02], [0.27, 1.1]], gl, 0, 0, 0, 48); j.renderOrder = 5; j.userData.noShadow = true;
  cyl(g, 0.3, 0.3, 0.13, metal(0xb9c0c8, { roughness: 0.3 }), 0, 1.14, 0, 40);
  box(g, 0.3, 0.2, 0.012, matte(0xf6f1e2), 0, 0.42, 0.378, 0.005);
  N(3, i => box(g, 0.2 - 0.04 * i, 0.012, 0.006, matte(0x5a6068), -0.01 * i, 0.47 - 0.045 * i, 0.388, 0.001));
}

export function seedbank(p) {
  const wall = E.tex(512, 512, g => { g.fillStyle = '#cfdde4'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(90,120,140,.35)'; g.lineWidth = 3; for (let x = 0; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(255,255,255,${0.25 * seed(i)})`; g.fillRect(512 * seed(i * 3), 512 * seed(i * 5), 3, 3); } });
  wall.wrapS = THREE.RepeatWrapping; wall.repeat.set(3, 1);
  mesh(p, new THREE.PlaneGeometry(18, 9), new THREE.MeshStandardMaterial({ map: wall, roughness: 0.85 }), 0, 3, -1.4);
  mesh(p, new THREE.PlaneGeometry(18, 6), matte(0x8c969c, { roughness: 0.6 }), 0, -0.12, 1.4).rotation.x = -H;
  const st = metal(0xaab4bc, { roughness: 0.35 });
  [0.55, 2.15, 3.75].forEach((y, r) => { box(p, 9.6, 0.11, 1.15, st, 0, y - 0.06, -0.6, 0.02); box(p, 9.6, 0.09, 0.05, metal(0xc9d0d6), 0, y - 0.09, 0, 0.01);
    N(9, i => seedJar(p, -3.84 + i * 0.96, y, -0.55, 0.98 + 0.08 * seed(i + r), i * 3 + r * 2)); });
  for (const x of [-4.75, 0, 4.75]) box(p, 0.11, 5.6, 0.11, metal(0x7f8a93), x, 2.6, -1.1, 0.02);
  const door = grp(p, 5.65, 0, -1.2); box(door, 1.5, 4.6, 0.2, metal(0xb4bec6, { roughness: 0.42 }), 0, 2.3, 0, 0.06); box(door, 1.28, 4.36, 0.05, metal(0xc8d0d7, { roughness: 0.4 }), 0, 2.3, 0.12, 0.04); torus(door, 0.3, 0.05, metal(0x6f7a83), -0.2, 2.3, 0.22); N(3, i => line(door, [-0.2, 2.3, 0.22], [-0.2 + 0.3 * cos(i * T2 / 3 + 0.5), 2.3 + 0.3 * sin(i * T2 / 3 + 0.5), 0.22], metal(0x6f7a83), 0.03));
  return { jars: [0, 2.8, 0], shelf: [-4.6, 2.1, 0], door: [5.6, 2.6, -1] };
}

function cropPlant(p, x, z, sick, sd) {
  const g = grp(p, x, 0.0, z); g.rotation.y = seed(sd) * T2;
  const green = sick ? [0x9a9a3a, 0x8a8a30, 0xa89a3c] : [0x4f8a34, 0x5f9a3c, 0x44782e];
  B.taperTube(g, [[0, 0, 0], [0.02, 0.45, 0], [0, 0.85, 0]], [0.045, 0.032, 0.018], sick ? 0x8a8a40 : 0x5a8a38, { n: 10, m: 8 });
  N(9, i => { const a = i * 2.4 + sd, y = 0.15 + i * 0.08, L = 0.5 - 0.022 * i; B.sheet(g, 16, 8, (t, u) => { const w = (u - 0.5) * 0.3 * sin(PI * min(1, t * 0.9 + 0.06)), r = L * t, yy = y + 0.3 * t - 0.34 * t * t; const spot = sick && noise(t * 14 + i * 3 + sd, u * 9) > 0.64; return [r * cos(a) - w * sin(a), yy + 0.06 * abs(u - 0.5), r * sin(a) + w * cos(a), C(spot ? 0x5a3a1a : green[i % 3]).lerp(C(0xd9c44a), sick && !spot ? ss(0.55, 0.75, noise(t * 5 + sd, u * 4 + i)) : 0).multiplyScalar(abs(u - 0.5) < 0.04 ? 1.25 : 1)]; }, vc({ roughness: 0.55 })); });
}

export function farm(p) {
  G.sky(p, [[0, '#8cc2ea'], [0.45, '#e0eef2'], [1, '#e8e4cc']]);
  const ridge = z => 0.14 * cos(z / 1.05 * T2);
  A.land(p, { w: 20, d: 17, n: 340, base: -1.6, h: (x, z) => (z > -5.6 ? ridge(z) : 0.05) + 0.02 * fbm(x * 3, z * 3), color: (x, z) => C(0x8a623e).lerp(C(0x6e4c30), cl(0.5 + 2.2 * fbm(x * 2.2, z * 2.2))).lerp(C(0x6a8a3c), z < -5.6 ? 1 : 0).getHex() });
  E.mountain(p, -4.5, -15, 2.6, 5, { c: 0x5f7a58, top: 0x6f8a64, sd: 41 }); E.mountain(p, 4, -16, 3.2, 6, { c: 0x6a8270, top: 0x7a9280, sd: 43 });
  cloud(p, -2.2, 4.0, -12, 1.1, 0.95, 0xffffff); cloud(p, 3.4, 4.4, -12, 0.8, 0.95, 0xffffff);
  N(30, i => { const x = -8 + 16 * ((i * 0.618034) % 1); A.tree(p, x, 0.02, -6.4 - 1.4 * seed(i), 0.8 + 0.5 * seed(i * 3), i % 3 ? 1 : 0); });
  let k = 0;
  for (let r = -5; r <= 4; r++) for (let c = -12; c <= 12; c++) { const z = r * 1.05, x = c * 0.5 + (r % 2) * 0.2 + 0.06 * seed(k); k++; const sick = hypot((x + 1.6) / 1.5, (z - 1.6) / 1.4) < 1 || hypot((x - 2.6) / 1.2, (z + 1.2) / 1.3) < 1; cropPlant(grp(p, 0, ridge(z) - 0.02, 0), x, z, sick && seed(k * 7) > 0.12, k); }
  return { sick: [-1.6, 1.1, 1.6], sickFar: [2.6, 1.0, -1.2], healthy: [2.2, 1.0, 2.1], field: [0, 0.6, 0] };
}

function banana(p, x, z, sick, sd) {
  const g = grp(p, x, 0, z);
  B.taperTube(g, [[0, 0, 0], [0.02, 0.9, 0], [0, 1.75, 0]], [0.19, 0.15, 0.11], 0x8a9a4a, { n: 30, ripple: 0.04, rf: 24, colorAt: (t, u) => C(0x8a9a4a).lerp(C(0x7a5a38), ss(0.5, 0.75, noise(u * 7 + sd, t * 9))).multiplyScalar(0.9 + 0.2 * noise(u * 30, t * 4)) });
  N(9, i => {
    const a = i / 9 * T2 + 0.35 + (i % 2) * 0.15, up = 0.55 + 0.6 * ((i * 0.618) % 1), L = 1.55, bad = sick && i % 2 === 0;
    const base = [0, 1.68 + 0.04 * i, 0], mid = t => [cos(a) * L * t, base[1] + up * 1.25 * t - 1.35 * t * t, sin(a) * L * t];
    tube(g, N(16, k => mid(k / 15 * 0.95)), 0.025, matte(bad ? 0xa89a4a : 0x9ab84a), { n: 30 });
    B.sheet(g, 60, 16, (t, u) => {
      const s = 0.14 + 0.86 * t, c = mid(s), w = (u - 0.5) * 0.62 * sin(PI * min(1, t * 0.86 + 0.07)) ** 0.7, tear = abs(sin(t * 19 + i * 3 + (u > 0.5 ? 1.7 : 0))) > 0.985 && abs(u - 0.5) > 0.14 ? 0.55 : 1;
      let col = C(i % 2 ? 0x4f9a36 : 0x5faa3e);
      if (bad) { const n = noise(t * 13 + i, u * 6 + sd); col = C(0xb8b23c).lerp(C(0x6a4420), ss(0.55, 0.66, n)).lerp(C(0x6a4420), ss(0.3, 0.48, abs(u - 0.5))); }
      col.multiplyScalar(0.9 + 0.16 * sin(t * 80 + abs(u - 0.5) * 40) * 0.5 + 0.1 * noise(t * 9, u * 7));
      return [c[0] - w * tear * sin(a), c[1] - 0.22 * abs(w), c[2] + w * tear * cos(a), col];
    }, vc({ roughness: 0.45 }));
  });
  const bunch = grp(g, 0.3, 1.55, 0.2);
  tube(g, [[0, 1.8, 0], [0.28, 1.86, 0.18], [0.33, 1.35, 0.22], [0.33, 0.95, 0.22]], 0.035, matte(0x6a8a34), { n: 24 });
  for (let r = 0; r < 3; r++) N(7, i => { const t = i / 7 * T2 + r * 0.5, R = 0.11, y = -0.02 - r * 0.17; B.taperTube(bunch, [[R * cos(t) * 0.5, y, R * sin(t) * 0.5], [R * cos(t) * 1.35, y + 0.015, R * sin(t) * 1.35], [R * cos(t) * 1.55, y + 0.14, R * sin(t) * 1.55]], [0.035, 0.045, 0.014], 0xa8b83a, { n: 10, m: 8 }); });
  const bud = ball(g, 0.33, 0.86, 0.22, 0.085, 0.15, 0.085, matte(0x7a2e3c, { roughness: 0.5 })); bud.rotation.z = 0.06;
}

export function bananaFarm(p) {
  G.sky(p, [[0, '#8cc2ea'], [0.45, '#e0eef2'], [1, '#e8e4cc']]);
  A.land(p, { w: 22, d: 17, n: 260, base: -1.6, h: (x, z) => 0.05 * fbm(x, z), color: (x, z) => C(0x9a6e46).lerp(C(0x7a5434), cl(0.5 + 2.2 * fbm(x * 1.6, z * 1.6))).lerp(C(0x6a8a3c), ss(0.56, 0.7, noise(x * 1.4, z * 1.4))).getHex() });
  E.mountain(p, -5, -16, 3.0, 6, { c: 0x5f7a58, top: 0x6f8a64, sd: 51 }); E.mountain(p, 5, -17, 3.6, 6, { c: 0x6a8270, top: 0x7a9280, sd: 53 });
  A.land(grp(p, 0, 0, -13.2), { w: 34, d: 9.8, n: 200, base: -1.6, h: (x, z) => 0.02 + 0.3 * max(0, fbm(x * 0.35, z * 0.35)), color: (x, z) => C(0x6f9444).lerp(C(0x8aa656), cl(0.5 + 2.4 * fbm(x * 0.6, z * 0.6))).lerp(C(0x9a7a4c), ss(0.62, 0.76, noise(x * 0.7, z * 1.3))).getHex() });
  N(34, i => { const x = -9 + 18 * ((i * 0.618034) % 1); A.tree(p, x, 0.02, -6.6 - 3.4 * seed(i), 0.8 + 0.6 * seed(i * 3), i % 3 ? 1 : 0); });
  [[-5.4, -5], [-1.8, -5], [1.8, -5], [5.4, -5]].forEach(([x, z], i) => banana(p, x, z, false, i + 9));
  [[-4.2, -2.4], [-0.9, -2.4], [2.4, -2.4], [5.7, -2.4]].forEach(([x, z], i) => banana(p, x, z, i === 2, i + 5));
  [[-2.55, 0.8], [0.9, 0.8], [4.35, 0.8]].forEach(([x, z], i) => banana(p, x, z, i < 2, i + 1));
  A.grass(p, [-7, 7, -5, 4], { n: 900, size: 0.14, h: (x, z) => 0.05 * fbm(x, z) });
  return { sick: [-2.55, 2.6, 0.8], healthy: [4.35, 2.8, 0.8], tree: [0.9, 1.0, 0.8], bunch: [1.2, 1.4, 1.0] };
}

function smoothRock(p, x, y, z, s, c, sd = 1) {
  const geo = new THREE.SphereGeometry(1, 56, 36), a = geo.attributes.position, col = [], base = C(c), v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); const k = 1 + 0.42 * fbm(v.x * 1.5 + sd, v.y * 1.5 + v.z) + 0.16 * fbm(v.z * 3.6 + sd, v.x * 3.6 + v.y) + 0.05 * fbm(v.x * 11 + v.z * 7, v.y * 11 + sd); a.setXYZ(i, v.x * k * 1.15, v.y * k * 0.78, v.z * k); const cc = base.clone().multiplyScalar(0.82 + 0.26 * noise(v.x * 4 + sd, v.y * 4 + v.z * 3) + 0.14 * noise(v.x * 15 + v.z * 9, v.y * 15)); col.push(cc.r, cc.g, cc.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = mesh(p, geo, matte(0xffffff, { vertexColors: true, roughness: 0.92 }), x, y, z); m.scale.setScalar(s); m.rotation.y = sd * 2.1; return m;
}

export function lizardPlace(p, kind) {
  if (kind === 'mtn') {
    const top = (x, z) => 0.1 * fbm(x * 1.4, z * 1.4);
    A.land(p, { w: 6.2, d: 4.2, n: 200, base: -0.55, h: top, color: (x, z) => C(0x7a7264).lerp(C(0x5a544a), cl(0.5 + 2.2 * fbm(x * 2, z * 2))).lerp(C(0x6a8038), ss(0.55, 0.68, noise(x * 1.5 + 3, z * 1.5))).getHex(), layers: [0x8a8072, 0x6f665a, 0x7d7466] });
    smoothRock(p, -0.2, 0.2, -0.45, 0.85, 0x8a867c, 3); smoothRock(p, 0.6, 0.12, -0.6, 0.55, 0x7d786e, 6); smoothRock(p, -2.2, 0.15, -1.1, 0.5, 0x969086, 9); smoothRock(p, 2.3, 0.1, -1.2, 0.45, 0x87827a, 12);
    [[-2.5, 0.9], [2.4, 0.7], [-1.9, 1.5], [1.9, -1.0], [-1.1, -1.6]].forEach(([x, z], i) => shrub(p, x, top(x, z), z, 0.45, [0x4f6f34, 0x6a8438][i % 2], i * 3 + 2));
    N(30, i => { const x = -2.8 + 5.6 * seed(i), z = -1.8 + 3.6 * seed(i + 5); A.boulder(p, x, top(x, z) + 0.03, z, 0.04 + 0.08 * seed(i + 2), 0x8f8a7e); });
    A.grass(p, [-2.9, 2.9, -1.9, 1.9], { n: 260, size: 0.16, h: top, skip: (x, z) => abs(z - 0.7) < 0.7 && abs(x) < 1.8 });
    V0.lizard(p, 0.05, 0.02, 0.75, 1.05, -0.12, { c: 0x4a5a34, c2: 0x23241a, belly: 0xa89a6a, crest: true, fat: 1.12, leg: 1.25, tail: 0.9 });
  } else if (kind === 'beach') {
    const top = (x, z) => 0.025 * sin(x * 4 + z * 3 + 2 * fbm(x, z)) + 0.06 * fbm(x, z) - 0.35 * ss(-0.9, -1.8, z);
    A.land(p, { w: 6.2, d: 4.2, n: 240, base: -0.55, h: top, color: (x, z) => C(0xe4cc94).lerp(C(0xcfae74), cl(0.5 + 2.2 * fbm(x * 2, z * 2))).lerp(C(0xf0e2bc), ss(0.62, 0.75, noise(x * 4, z * 4))).getHex(), layers: [0xd9bd86, 0xc2a06a, 0xcfb078] });
    const wm = new THREE.MeshPhysicalMaterial({ color: 0x3fa6c4, roughness: 0.06, transparent: true, opacity: 0.8, clearcoat: 1 }); wm.userData.plain = true;
    const w = mesh(p, new THREE.PlaneGeometry(6.2, 1.1), wm, 0, -0.1, -1.55); w.rotation.x = -H;
    tube(p, N(60, i => { const x = -3.05 + i * 0.103; return [x, -0.07, -1.02 + 0.09 * sin(x * 3.1) + 0.04 * sin(x * 7)]; }), 0.022, matte(0xf4fbff), { n: 120 });
    smoothRock(p, -2.2, 0.12, -0.8, 0.45, 0x4a4844, 15); smoothRock(p, 2.35, 0.08, -0.95, 0.36, 0x54524c, 18);
    [[-1.9, 1.3, 0.3], [2.1, 1.1, -0.7], [1.6, 1.55, 1.2]].forEach(([x, z, t]) => { const g = grp(p, x, top(x, z), z); g.rotation.y = t; F.shell(g, 0.14, { n: 90 }); });
    A.grass(p, [1.9, 2.9, -0.2, 0.8], { n: 90, size: 0.3, h: top, cols: [0x8aa04a, 0x9aae5a] });
    A.grass(p, [-2.9, -2.1, 0.3, 1.3], { n: 80, size: 0.28, h: top, cols: [0x8aa04a, 0x9aae5a] });
    N(60, i => { const x = -2.9 + 5.8 * seed(i), z = -0.8 + 2.7 * seed(i + 5); A.pebble(p, x, top(x, z) + 0.01, z, 0.02 + 0.035 * seed(i + 2), [0xb9a98e, 0xd8cbb0, 0x8f8272][i % 3]); });
    V0.lizard(p, 0.05, 0.0, 0.45, 1.05, -0.12, { c: 0xc9a86a, c2: 0x8a6a3c, belly: 0xf0e4c0, fat: 0.85, leg: 0.85, tail: 1.08 });
  } else {
    const top = (x, z) => 0.08 * fbm(x * 1.4, z * 1.4);
    A.land(p, { w: 6.2, d: 4.2, n: 200, base: -0.55, h: top, color: (x, z) => C(0x9a7a4c).lerp(C(0x7a5c38), cl(0.5 + 2.2 * fbm(x * 2, z * 2))).lerp(C(0x6a8a3c), ss(0.5, 0.64, noise(x * 1.3, z * 1.3))).getHex() });
    smoothRock(p, -1.9, 0.14, -1.0, 0.5, 0x8a867c, 21); [[2.3, -1.0], [-2.4, 1.1], [1.5, -1.4]].forEach(([x, z], i) => shrub(p, x, top(x, z), z, 0.5, 0x5a7f34, i + 4));
    A.grass(p, [-2.9, 2.9, -1.9, 1.9], { n: 420, size: 0.17, h: top, skip: (x, z) => abs(z - 0.6) < 0.7 && abs(x) < 1.8 });
    V0.lizard(p, 0.05, 0.02, 0.6, 1.05, -0.12, { c: 0x8a7a44, c2: 0x4f4426, belly: 0xd8c890 });
  }
  return { lizard: [-0.1, 0.95, 0.75], head: [-1.45, 0.95, 0.75], tail: [2.0, 0.2, 1.6] };
}

export function clam(p, x, y, z, s, turn, kind) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const pal = [[0xe9dcc0, 0x5a4434], [0xd9c49a, 0x8a5a34], [0x8f8270, 0x2f2620], [0xf0e6d2, 0x9a7a54], [0xc7a877, 0x4a3222], [0xb9b0a0, 0x54504a], [0xe4cfa8, 0xa8643c], [0x6e5a48, 0xd8c8a8]][kind % 8];
  B.sheet(g, 110, 200, (t, u) => {
    const a = u * T2, rx = 1.0 * (1 + 0.08 * cos(a)), rz = 0.76 * (1 + 0.1 * sin(a) * (sin(a) > 0 ? 1 : 0.3));
    const x0 = rx * cos(a) * t, z0 = -0.5 + (0.5 + rz * sin(a)) * t;
    const yy = 0.38 * sqrt(max(0, 1 - t * t)) * min(1, t * 3 + 0.45) + 0.02 + 0.006 * sin(t * 90);
    const k = kind % 8;
    let m = 0;
    if (k === 0) m = ss(0.3, 0.7, sin(t * 26));
    else if (k === 1) m = ss(0.55, 0.8, sin(a * 17)) * ss(0.2, 0.5, t);
    else if (k === 2) m = ss(0.35, 0.65, noise(a * 9, t * 9));
    else if (k === 3) m = ss(0.55, 0.75, sin((x0 + abs(sin(x0 * 9)) * 0.12) * 0 + t * 22 + 2.6 * abs(((a * 7) % 2) - 1)));
    else if (k === 4) m = max(ss(0.6, 0.85, sin(a * 5 + 1)), ss(0.8, 0.95, sin(t * 34)));
    else if (k === 5) m = ss(0.62, 0.72, noise(x0 * 9, z0 * 9));
    else if (k === 6) m = ss(0.4, 0.75, sin(t * 11)) ;
    else m = ss(0.2, 0.6, sin(a * 3 + t * 8));
    const col = C(pal[0]).lerp(C(pal[1]), m).multiplyScalar(0.9 + 0.14 * noise(a * 30, t * 40) + 0.08 * sin(t * 90));
    return [x0, yy, z0, col];
  }, new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.34, clearcoat: 0.5 }));
}

export function pills(p) {
  const film = () => { const m = new THREE.MeshPhysicalMaterial({ color: 0xf6fbff, roughness: 0.12, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 }); m.userData.plain = true; return m; };
  const pill = (q, x, y, z, k, r) => {
    if (k === 0) { const g = grp(q, x, y, z); g.rotation.y = r; const m = lathe(g, [[0, -0.07], [0.15, -0.06], [0.18, -0.02], [0.18, 0.03], [0.15, 0.065], [0, 0.085]], matte(0xfaf8f2, { roughness: 0.45 }), 0, 0, 0, 32); box(g, 0.3, 0.008, 0.016, matte(0xd8d4c8), 0, 0.084, 0, 0.002); }
    else if (k === 1) { const g = grp(q, x, y, z); g.rotation.set(0, r, H); for (const [s, c] of [[1, 0xd8483a], [-1, 0xf2efe4]]) { const h = mesh(g, new THREE.CylinderGeometry(0.1, 0.1, 0.17, 24, 1, true), new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.22, clearcoat: 1 }), 0, s * 0.085, 0); ball(g, 0, s * 0.17, 0, 0.1, 0.1, 0.1, h.material); } }
    else if (k === 2) { const g = grp(q, x, y, z); g.rotation.y = r; const m = mesh(g, new THREE.SphereGeometry(1, 28, 18), new THREE.MeshPhysicalMaterial({ color: 0xf0b83a, roughness: 0.2, clearcoat: 1 })); m.scale.set(0.24, 0.085, 0.13); }
    else { const g = grp(q, x, y, z); const m = mesh(g, new THREE.SphereGeometry(1, 28, 18), matte(0xf3a9b4, { roughness: 0.4 })); m.scale.set(0.13, 0.08, 0.13); }
  };
  const strip = grp(p, -0.55, 0.05, -0.55); strip.rotation.y = 0.16;
  N(3, i => {
    const g = grp(strip, (i - 1) * 1.45, 0, 0);
    const paper = mesh(g, new THREE.BoxGeometry(1.4, 0.02, 1.75), matte(0xfdfcf6, { roughness: 0.6 }), 0, 0, 0);
    box(g, 1.4, 0.012, 0.3, matte(0x8fc0a8), 0, 0.016, -0.72, 0.002); N(3, k => box(g, 0.8 - 0.18 * k, 0.006, 0.035, matte(0x6f7880), -0.2 - 0.09 * k, 0.026, -0.42 + 0.11 * k, 0.001));
    pill(g, -0.3, 0.11, 0.2, 0, 0.5 + i); pill(g, 0.25, 0.14, 0.35, 1, 0.3 - i); pill(g, 0.1, 0.11, 0.66, 2, 0.9 * i); pill(g, -0.35, 0.1, 0.6, 3, 0);
    B.sheet(g, 30, 30, (t, u) => { const X = (t - 0.5) * 1.38, Z = -0.1 + (u - 0.5) * 1.5, b = sin(PI * t) ** 0.5 * sin(PI * u) ** 0.5; return [X, 0.03 + 0.26 * b + 0.008 * sin(t * 40 + u * 23), Z, C(0xffffff)]; }, film()).renderOrder = 7;
    for (const q of [-1, 1]) N(22, k => box(g, 0.012, 0.012, 0.045, matte(0xc9c6ba), q * 0.7, 0.016, -0.83 + k * 0.078, 0.001));
  });
  [[-1.9, 1.0, 0, 0.4], [-1.35, 1.35, 1, 1.2], [-0.6, 0.95, 2, -0.4], [-0.05, 1.4, 0, 2], [0.55, 1.05, 3, 0], [1.1, 1.45, 1, -0.6], [1.75, 0.95, 2, 0.8], [2.2, 1.35, 0, 1.3], [-0.95, 1.6, 3, 0], [2.35, 0.55, 1, 0.3]].forEach(([x, z, k, r]) => pill(p, x, 0.1, z, k, r));
  const bag = grp(p, 2.35, 0.0, -0.75); bag.rotation.y = -0.35;
  B.sheet(bag, 40, 40, (t, u) => { const X = (t - 0.5) * 1.5, Y = u * 1.9, Z = 0.24 * sin(PI * t) ** 0.6 * sin(PI * min(1, u * 0.8 + 0.1)) + 0.012 * fbm(t * 8, u * 8); return [X * (1 - 0.06 * u), Y, Z, C(0xf4efe2).multiplyScalar(0.94 + 0.08 * noise(t * 20, u * 20))]; }, vc({ roughness: 0.7 }));
  B.sheet(bag, 10, 10, (t, u) => [(t - 0.5) * 1.5 * (1 - 0.06 * u), u * 1.9, -0.02, C(0xe8e2d2)], vc());
  box(bag, 1.42, 0.22, 0.3, matte(0xf4efe2), 0, 2.0, 0.08, 0.04).rotation.x = 0.55;
  box(bag, 0.5, 0.12, 0.02, matte(0x4fa078), 0, 1.15, 0.255, 0.01); box(bag, 0.12, 0.5, 0.02, matte(0x4fa078), 0, 1.15, 0.254, 0.01);
  return { strip: [-0.55, 0.4, -0.3], left: [1.1, 0.2, 1.45], bag: [2.35, 1.6, -0.6] };
}
