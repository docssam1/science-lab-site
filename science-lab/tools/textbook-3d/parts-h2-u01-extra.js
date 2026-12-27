// 고1 통합과학2 1단원: 그림 얹을 때 더 필요해진 물건(변이 예, 곤충 낱개, 생활 속 중화, 부식 막기, 발전소 등).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import * as A from './parts-land.js';
import { seed, ball, cloud } from './parts-water.js';
import * as B from './parts-h2-u01-life.js';
import * as EV from './parts-h2-u01-evo.js';
import * as EC from './parts-h2-u01-eco.js';
import { dog } from './parts-s31-u04.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, exp, hypot, floor, pow } = Math;
const { N, cl, ss, mix, fbm, noise } = A;
const C = c => new THREE.Color(c);
const vcm = (o = {}) => new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.3, clearcoat: 0.8, ...o });

// 무당벌레 한 마리(등딱지 색과 점 무늬는 개체마다 다르게)
export function ladybug(p, x, y, z, s, turn, { base = 0xe4581c, spot = 0x17110d, spots = [] } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  B.sheet(g, 90, 90, (t, u) => {
    const a = t * T2, k = sin(u * H), X = 0.78 * k * cos(a) * (1 - 0.06 * cos(a)), Z = 0.66 * k * sin(a), Y = 0.12 + 0.56 * cos(u * H) ** 0.8;
    let c = C(base).multiplyScalar(0.92 + 0.14 * noise(X * 9, Z * 9));
    for (const [sx, sz, r] of spots) for (const q of [1, -1]) if (hypot(X - sx, Z - q * sz) < r * (1 + 0.08 * sin(a * 7 + sx * 9))) c = C(spot);
    if (abs(Z) < 0.012 && X > -0.55) c = c.multiplyScalar(0.35);
    return [X, Y, Z, c];
  }, vcm({ roughness: 0.16, clearcoat: 1 }));
  const k = matte(0x17110d, { roughness: 0.35 });
  ball(g, -0.68, 0.34, 0, 0.27, 0.23, 0.4, k);
  ball(g, -0.93, 0.27, 0, 0.14, 0.13, 0.2, k);
  for (const q of [-1, 1]) {
    ball(g, -0.78, 0.47, q * 0.22, 0.1, 0.07, 0.11, matte(0xf4efe0));
    ball(g, -1.0, 0.33, q * 0.12, 0.05, 0.05, 0.05, matte(0xf4efe0));
    tube(g, [[-0.99, 0.32, q * 0.1], [-1.14, 0.38, q * 0.2], [-1.24, 0.33, q * 0.3]], 0.022, k, { n: 14 });
    [[-0.45, -0.75], [0.0, 0.02], [0.4, 0.72]].forEach(([a, b]) => tube(g, [[a, 0.2, q * 0.42], [mix(a, b, 0.6), 0.22, q * 0.76], [b, 0.03, q * 0.9]], 0.048, k, { n: 16 }));
  }
  return g;
}

export function ladybugs(p) {
  const orange = [[-0.34, 0.2, 0.09], [-0.1, 0.45, 0.085], [0.16, 0.17, 0.1], [0.34, 0.44, 0.09], [0.52, 0.12, 0.07]];
  const forms = [
    { base: 0xe4581c, spots: orange },
    { base: 0x1b1411, spot: 0xe03818, spots: [[-0.05, 0.34, 0.2]] },
    { base: 0xf2a41c, spots: [] },
    { base: 0x1b1411, spot: 0xf05a1a, spots: [[-0.3, 0.32, 0.17], [0.32, 0.3, 0.15]] },
    { base: 0xd9361a, spots: [[0.05, 0.33, 0.14]] },
    { base: 0xf07818, spots: [[-0.3, 0.22, 0.12], [0.05, 0.45, 0.12], [0.34, 0.2, 0.12]] },
  ];
  B.sheet(p, 60, 80, (t, u) => {
    const x = mix(-4.3, 4.3, t), half = 2.55 * sqrt(max(0, 1 - (x / 4.35) ** 2)) * (1 - 0.16 * ss(1.5, 4.3, x)), z = (u * 2 - 1) * half;
    const vein = abs(z) < 0.05 ? 1 : ss(0.93, 1, cos((x * 2.1 - abs(z) * 1.5) * 2.2));
    return [x, -0.03 + 0.05 * abs(z) * 0.4, z, C(0x57933a).lerp(C(0x6fae47), 0.5 + 1.3 * fbm(x * 0.8, z * 0.8)).lerp(C(0xc4dd8c), vein * 0.75)];
  }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.75 }));
  tube(p, [[4.2, 0, 0], [4.9, 0.02, 0.1], [5.4, 0.02, 0.35]], 0.07, matte(0x7a9a42), { n: 20 });
  const pos = [[-2.6, -0.85], [-0.35, -1.0], [1.95, -0.8], [-2.25, 0.95], [0.1, 0.9], [2.4, 0.8]];
  const at = {};
  pos.forEach(([x, z], i) => { ladybug(p, x, 0.04, z, 0.9, -H + (seed(i + 3) - 0.5) * 1.1, forms[i]); at['b' + (i + 1)] = [x, 0.4, z]; });
  return at;
}

// 햇볕에 탄 팔: 소매에 가려졌던 곳은 그대로, 드러난 곳만 검게
export function tanArm(p) {
  const pale = C(0xf4cdaa), tan = C(0xb9774c);
  const skin = (t, u, v) => pale.clone().lerp(tan, ss(-0.62, -0.5, v.x + 0.02 * sin(u * 25))).multiplyScalar(0.96 + 0.07 * noise(v.x * 14, u * 20));
  const m = vcm({ roughness: 0.62, clearcoat: 0.1 });
  B.taperTube(p, [[-2.3, 0.62, 0], [-1.3, 0.66, 0], [-0.3, 0.62, 0], [0.8, 0.5, 0], [1.55, 0.44, 0]], [0.56, 0.58, 0.52, 0.34, 0.29], 0xf4cdaa, { n: 90, m: 48, mat: m, colorAt: skin });
  B.taperTube(p, [[1.45, 0.45, 0], [1.9, 0.44, 0], [2.3, 0.42, 0]], [0.29, 0.4, 0.34], 0xb9774c, { n: 24, m: 36, flat: 0.62, mat: m, colorAt: skin });
  [[-0.27, 0.86], [-0.09, 0.98], [0.1, 0.94], [0.28, 0.76]].forEach(([z, L], i) => B.taperTube(p, [[2.18, 0.43, z], [2.18 + L * 0.55, 0.42, z * 1.12], [2.18 + L, 0.34, z * 1.2]], [0.11, 0.092, 0.075], 0xb9774c, { n: 22, m: 20, mat: m, colorAt: skin }));
  B.taperTube(p, [[1.75, 0.4, -0.25], [2.15, 0.36, -0.58], [2.55, 0.28, -0.7]], [0.17, 0.12, 0.085], 0xb9774c, { n: 22, m: 20, mat: m, colorAt: skin });
  ball(p, -2.3, 0.62, 0, 0.55, 0.55, 0.55, matte(0x2f6b4a));
  lathe(p, [[0.66, 0], [0.7, 0.05], [0.69, 0.82], [0.63, 0.92], [0.6, 0.84], [0.6, 0.06]], matte(0x2f6b4a, { side: THREE.DoubleSide, roughness: 0.9 }), -2.32, 0.64, 0, 48).rotation.z = -H;
  torus(p, 0.66, 0.05, matte(0x255a3d), -1.42, 0.65, 0).rotation.y = H;
  return { pale: [-1.0, 1.25, 0], tan: [0.3, 1.1, 0], sleeve: [-1.9, 1.35, 0] };
}

// 눈동자 색이 다른 눈 셋(살갗 판 위)
export function eyes(p) {
  const at = {};
  [[0x5a3217, 0x2c160a], [0x4f86c0, 0x1f4a7a], [0x6f9448, 0x38531f]].forEach(([c1, c2], i) => {
    const x = (i - 1) * 3.1, g = grp(p, x, 1.0, 0);
    box(g, 2.8, 2.1, 0.24, matte(0xf1c5a0, { roughness: 0.7 }), 0, 0, -0.14, 0.11);
    const lid = x0 => 0.56 * (1 - (x0 / 1.02) ** 2), low = x0 => -0.4 * (1 - (x0 / 1.02) ** 2);
    B.sheet(g, 50, 30, (t, u) => { const X = mix(-1.02, 1.02, t), Y = mix(low(X), lid(X), u); return [X, Y, 0.02 + 0.06 * (1 - (X / 1.05) ** 2), C(0xfbf7f2).lerp(C(0xe8b9ae), ss(0.7, 1, abs(X)))]; }, vcm({ roughness: 0.2 }));
    B.sheet(g, 26, 90, (t, u) => {
      const a = u * T2, r = 0.45 * t, X = r * cos(a), Y = max(low(X) + 0.015, min(lid(X) - 0.015, r * sin(a) + 0.04));
      const col = t < 0.42 ? C(0x0e0a08) : C(c1).lerp(C(c2), ss(0.82, 1, t)).multiplyScalar(0.82 + 0.45 * noise(a * 14, t * 5));
      return [X, Y, 0.105, col];
    }, vcm({ roughness: 0.12, clearcoat: 1 }));
    ball(g, 0.14, 0.2, 0.13, 0.07, 0.07, 0.02, paint(0xffffff));
    tube(g, N(30, k => { const X = mix(-1.05, 1.05, k / 29); return [X, lid(X) + 0.03, 0.09]; }), 0.055, matte(0xdca884), { n: 60 });
    tube(g, N(30, k => { const X = mix(-1.02, 1.02, k / 29); return [X, low(X) - 0.02, 0.08]; }), 0.038, matte(0xe0ad8a), { n: 60 });
    tube(g, N(24, k => { const X = mix(-0.95, 0.95, k / 23); return [X, lid(X) + 0.2 + 0.03 * (1 - X * X), 0.02]; }), 0.022, matte(0xd9a07c), { n: 50 });
    N(19, k => { const X = -0.9 + 0.1 * k; tube(g, [[X, lid(X) + 0.06, 0.13], [X * 1.1, lid(X) + 0.17, 0.2], [X * 1.2, lid(X) + 0.26, 0.21]], 0.012, matte(0x2a1c14), { n: 8 }); });
    N(55, k => { const X = -1.0 + 2.0 * (k / 54), Y = 0.86 + 0.14 * (1 - X * X) - 0.04 * X; line(g, [X, Y - 0.05, 0.02], [X + 0.14, Y + 0.05 + 0.02 * sin(k), 0.02], matte(0x4a3424), 0.022); });
    at['e' + (i + 1)] = [x, 0.0, 0.1];
  });
  return at;
}

export function puppies(p) {
  const at = {};
  [[0xc98a4a, 0xf7ead0], [0x2c2622, 0xf2f0ea], [0xe9d3ac, 0xfaf3e4]].forEach(([c, c2], i) => { const x = (i - 1) * 2.35; dog(p, x, 0.25 * (i % 2), 1.0, { pup: true, c, c2, turn: -0.42 - 0.12 * i }); at['d' + (i + 1)] = [x, 0.1, 0.8]; });
  return at;
}

// 가지치기한 나무: 굵은 가지를 짧게 자른 자리와 새로 난 잎, 잘린 가지와 전정가위
export function pruned(p) {
  const bark = matte(0x7a5636, { roughness: 0.95 }), cut = matte(0xe3c28a, { roughness: 0.8 });
  B.taperTube(p, [[0, 0, 0], [0.04, 0.7, 0], [-0.02, 1.4, 0.02], [0, 1.85, 0]], [0.34, 0.25, 0.22, 0.2], 0x7a5636, { n: 40, m: 28, ripple: 0.05, rf: 14 });
  const arms = [[[0, 1.6, 0], [-0.6, 2.05, 0.05], [-1.05, 2.55, 0.1]], [[0, 1.75, 0], [0.55, 2.3, 0], [0.95, 2.75, -0.05]], [[0, 1.8, 0], [0.05, 2.55, 0.05], [-0.08, 3.2, 0.08]], [[0, 1.3, 0], [0.55, 1.6, 0.25], [1.05, 1.85, 0.4]], [[0, 1.45, 0], [-0.5, 1.7, 0.3], [-0.85, 1.95, 0.55]]];
  arms.forEach((a, i) => {
    B.taperTube(p, a, [0.17, 0.12, 0.11], 0x7a5636, { n: 24, m: 20 });
    const [x, y, z] = a[2], d = new THREE.Vector3(x - a[1][0], y - a[1][1], z - a[1][2]).normalize();
    const cap = cyl(p, 0.112, 0.112, 0.035, cut, x + d.x * 0.012, y + d.y * 0.012, z + d.z * 0.012, 24); cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const ring = torus(p, 0.06, 0.008, matte(0xb98f58), x + d.x * 0.034, y + d.y * 0.034, z + d.z * 0.034); ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d);
    N(16, k => { const q = grp(p, x + 0.2 * (seed(i * 20 + k) - 0.5) - d.x * 0.14, y + 0.2 * (seed(i * 20 + k + 1) - 0.5) - d.y * 0.14, z + 0.2 * (seed(i * 20 + k + 2) - 0.5) - d.z * 0.14); q.rotation.set(seed(k) * 3, seed(k + i) * 6, seed(k + 7) * 3); ball(q, 0.13, 0, 0, 0.14, 0.022, 0.085, matte(k % 3 ? 0x5f9a36 : 0x7fb84a)); });
  });
  [[-2.1, 0.7, 0.4], [1.4, 0.95, -0.5], [-1.2, 1.25, 1.2]].forEach(([x, z, r], i) => { const g = grp(p, x, 0.08, z); g.rotation.y = r; B.taperTube(g, [[-0.55, 0, 0], [0, 0.05, 0.05], [0.6, 0.02, -0.05]], [0.07, 0.055, 0.03], 0x7a5636, { n: 18, m: 12 }); tube(g, [[0.1, 0.05, 0], [0.3, 0.2, 0.2], [0.4, 0.18, 0.34]], 0.025, bark, { n: 12 }); N(9, k => ball(g, 0.25 + 0.4 * seed(k + i), 0.1 + 0.1 * seed(k), 0.3 * (seed(k + 3) - 0.3), 0.13, 0.025, 0.08, matte(k % 2 ? 0x6fa83c : 0x8cc055))); ball(g, -0.55, 0, 0, 0.02, 0.07, 0.07, cut); });
  const sh = grp(p, 1.75, 0.08, 1.15); sh.rotation.y = 0.5;
  for (const q of [-1, 1]) { B.taperTube(sh, [[0, 0.02 * q, 0], [0.38, 0.02 * q, q * 0.09], [0.68, 0.02 * q, q * 0.02]], [0.055, 0.05, 0.006], 0xb9c2ca, { n: 16, m: 12, flat: 0.4, mat: metal(0xbfc8d0, { roughness: 0.2 }) }); tube(sh, [[0, 0, 0], [-0.35, 0, -q * 0.14], [-0.8, 0, -q * 0.22]], 0.065, matte(0xc0432c, { roughness: 0.4 }), { n: 18 }); }
  cyl(sh, 0.06, 0.06, 0.14, metal(0x6d757d), 0, 0, 0, 20);
  A.grass(p, [-2.4, 2.4, -1.1, 1.6], { n: 900, size: 0.14, h: () => -0.02, cols: [0x86a94e, 0x6f9440, 0x9dbb62] });
  return { cut: [-1.05, 2.55, 0.1], shears: [1.75, 0.2, 1.15], trunk: [0, 0.8, 0.3] };
}

const bunny = (p, x, z, s, turn, c, patch) => { const g = EC.rabbit(p, x, 0, z, s, turn, c); if (patch) { ball(g, -0.2, 0.62, 0, 0.3, 0.2, 0.365, matte(patch, { roughness: 0.95 })); ball(g, 0.52, 0.86, 0, 0.17, 0.11, 0.205, matte(patch, { roughness: 0.95 })); } return g; };

export function family(p) {
  bunny(p, -2.0, -0.9, 1.45, -0.55, 0x8a6a50);
  bunny(p, 1.55, -1.0, 1.45, PI + 0.6, 0xe9dfd0, 0x8a6a50);
  bunny(p, -2.3, 0.95, 0.72, -0.35, 0x8a6a50, 0xe9dfd0);
  bunny(p, -0.75, 1.2, 0.72, -1.05, 0xb59a80);
  bunny(p, 0.75, 1.15, 0.72, PI + 0.9, 0x4f4038);
  bunny(p, 2.3, 0.9, 0.72, PI + 0.35, 0xe9dfd0);
  A.grass(p, [-3.4, 3.4, -1.9, 1.9], { n: 1500, size: 0.12, h: () => -0.02, cols: [0x86a94e, 0x6f9440, 0x9dbb62] });
  return { parents: [-0.2, 1.6, -0.9], young: [0, 0.2, 1.4] };
}

export function bunnyOne(p) {
  bunny(p, 0, 0, 1.5, -0.5, 0xa8907a);
  A.grass(p, [-1.6, 1.6, -0.9, 0.9], { n: 420, size: 0.14, h: () => -0.02, cols: [0x86a94e, 0x6f9440, 0x9dbb62] });
  return { nose: [1.2, 1.1, 0.6] };
}

// 곤충 낱개(위에서 본 모습). 색만 바꾸어 여러 마리를 늘어놓는다.
export function bug(p, hex) {
  const g = EV.beetle(p, 0, 0, 0, 1.25, -H);
  g.traverse(o => {
    if (!o.isMesh) return;
    const tint = C(hex), col = o.geometry.getAttribute('color');
    if (col && o.material.vertexColors) { for (let i = 0; i < col.count; i++) { const l = cl((col.getY(i) - 0.03) / 0.25, 0.1, 1.15); const q = tint.clone().multiplyScalar(0.45 + 0.6 * l); col.setXYZ(i, q.r, q.g, q.b); } col.needsUpdate = true; }
    else if (o.material.color && o.material.color.g > o.material.color.r) { o.material = o.material.clone(); o.material.color.copy(tint.clone().multiplyScalar(0.55)); }
  });
  return { mid: [0, 0.4, 0] };
}

export function signs(p) {
  const wood = matte(0xa8723f, { roughness: 0.8 }), face = matte(0xf6ecd4, { roughness: 0.9 }), at = {};
  [[-2.05, 0x3f7a44], [2.05, 0x9a5a2c]].forEach(([x, frame], i) => {
    const g = grp(p, x, 0, 0); g.rotation.y = i ? -0.1 : 0.1;
    for (const q of [-1, 1]) { cyl(g, 0.11, 0.13, 1.5, wood, q * 1.35, 0.75, -0.02, 20); ball(g, q * 1.35, 1.5, -0.02, 0.12, 0.08, 0.12, wood); }
    box(g, 3.5, 1.9, 0.2, matte(frame, { roughness: 0.6 }), 0, 2.05, 0, 0.06);
    box(g, 3.14, 1.56, 0.06, face, 0, 2.05, 0.12, 0.02);
    const roof = grp(g, 0, 3.1, 0); for (const q of [-1, 1]) { const r = box(roof, 1.95, 0.13, 0.55, matte(0x7a4f2a), q * 0.92, 0, 0.02, 0.03); r.rotation.z = -q * 0.14; }
    for (const [a, b] of [[-1.45, 2.7], [1.45, 2.7], [-1.45, 1.4], [1.45, 1.4]]) ball(g, a, b, 0.17, 0.035, 0.035, 0.02, metal(0x6d757d));
    at[i ? 'b' : 'a'] = [x, 2.05, 0.2];
  });
  A.grass(p, [-4.2, 4.2, -0.8, 0.9], { n: 1400, size: 0.2, h: () => -0.02, cols: [0x86a94e, 0x6f9440, 0x9dbb62] });
  [[-3.9, 0.3], [-0.15, -0.2], [0.2, 0.45], [3.95, 0.35]].forEach(([x, z], i) => A.boulder(p, x, 0.08, z, 0.14 + 0.08 * seed(i), 0x9a948a));
  return at;
}

// 도금한 수도꼭지와 스테인리스 냄비
export function platedSteel(p) {
  const chrome = paint(0xe6eef4, { roughness: 0.1, metalness: 0.38, clearcoat: 1 }), steel = paint(0xd3dbe2, { roughness: 0.26, metalness: 0.34, clearcoat: 0.8 });
  const f = grp(p, -1.65, 0, 0);
  lathe(f, [[0, 0], [0.62, 0], [0.64, 0.1], [0.5, 0.17], [0.3, 0.2], [0.27, 0.9], [0.31, 0.98], [0.31, 1.42], [0.24, 1.52], [0, 1.54]], chrome, 0, 0, 0, 56);
  tube(f, [[0, 1.15, 0.1], [0, 2.05, 0.25], [0, 2.3, 0.85], [0, 2.02, 1.4], [0, 1.62, 1.5]], 0.155, chrome, { n: 80 });
  cyl(f, 0.19, 0.19, 0.2, chrome, 0, 1.58, 1.5, 32);
  cyl(f, 0.11, 0.11, 0.3, chrome, 0, 1.66, 0, 24);
  const lever = grp(f, 0, 1.82, 0); lever.rotation.z = 0.32; cyl(lever, 0.2, 0.2, 0.12, chrome, 0, 0, 0, 32); tube(lever, [[0, 0.02, 0], [-0.5, 0.08, 0.05], [-0.95, 0.14, 0.08]], 0.07, chrome, { n: 20 }); ball(lever, -0.95, 0.14, 0.08, 0.09, 0.09, 0.09, chrome);
  const g = grp(p, 1.35, 0, 0.1);
  lathe(g, [[0, 0], [1.0, 0], [1.12, 0.08], [1.14, 1.15], [1.2, 1.2], [1.14, 1.23], [1.08, 1.17], [1.06, 0.14], [0, 0.12]], steel, 0, 0, 0, 72);
  lathe(g, [[1.2, 1.24], [1.14, 1.31], [0.75, 1.46], [0.25, 1.55], [0, 1.56]], steel, 0, 0, 0, 72);
  torus(g, 1.17, 0.035, chrome, 0, 1.255, 0).rotation.x = H;
  cyl(g, 0.09, 0.13, 0.16, matte(0x23282e), 0, 1.62, 0, 24); ball(g, 0, 1.75, 0, 0.22, 0.11, 0.22, matte(0x23282e));
  for (const q of [-1, 1]) { tube(g, [[q * 1.12, 0.98, -0.34], [q * 1.48, 1.0, -0.26], [q * 1.54, 1.0, 0], [q * 1.48, 1.0, 0.26], [q * 1.12, 0.98, 0.34]], 0.075, matte(0x23282e), { n: 30 }); }
  return { faucet: [-1.65, 2.0, 0.8], pot: [1.35, 0.7, 1.25] };
}

const liqm = (c, o = 0.82) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.08, clearcoat: 1, depthWrite: false });
const clearm = (c = 0xbfe4f2, o = 0.3) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });

export function phItems(p) {
  const X = [-5.0, -3.0, -1.0, 1.0, 3.0, 5.0], at = {};
  const skin = C(0xf6d22c);
  const lemon = (g, x, y, z, s) => { const q = grp(g, x, y, z); q.scale.setScalar(s); B.sheet(q, 40, 60, (t, u) => { const a = u * T2, b = t * PI - H, tip = 1 + 0.16 * exp(-((abs(b) - H) ** 2) / 0.06); return [0.62 * sin(b) * tip, 0.44 * cos(b) * cos(a) * (1 + 0.02 * noise(t * 40, u * 40)), 0.44 * cos(b) * sin(a) * (1 + 0.02 * noise(u * 40, t * 40)), skin.clone().multiplyScalar(0.94 + 0.12 * noise(t * 50, u * 70))]; }, vcm({ roughness: 0.45, clearcoat: 0.4 })); return q; };
  { const g = grp(p, X[0], 0, 0);
    lathe(g, [[0, 0.02], [0.4, 0.02], [0.47, 0.08], [0.55, 1.15], [0.5, 1.15], [0.43, 0.12], [0, 0.1]], clearm(), -0.2, 0, -0.1, 48).renderOrder = 5;
    lathe(g, [[0, 0.11], [0.42, 0.13], [0.47, 0.78], [0, 0.78]], liqm(0xf4e46a, 0.85), -0.2, 0, -0.1, 48);
    lemon(g, 0.35, 0.44, 0.45, 0.95).rotation.y = -0.4;
    const half = grp(g, -0.62, 0.02, 0.5); lathe(half, [[0, 0], [0.22, 0.03], [0.36, 0.14], [0.4, 0.3], [0.37, 0.31], [0, 0.31]], matte(0xf6d22c), 0, 0, 0, 40); cyl(half, 0.33, 0.33, 0.012, matte(0xfbf1b4), 0, 0.318, 0, 40); N(9, i => { const a = i / 9 * T2; const s = ball(half, 0.16 * cos(a), 0.328, 0.16 * sin(a), 0.14, 0.006, 0.042, matte(0xf2d84c)); s.rotation.y = -a; }); ball(half, 0, 0.33, 0, 0.045, 0.01, 0.045, matte(0xfbf6d8)); }
  { const g = grp(p, X[1], 0, 0);
    lathe(g, [[0, 0.02], [0.5, 0.02], [0.56, 0.12], [0.56, 1.45], [0.4, 1.85], [0.2, 2.05], [0.18, 2.45], [0.22, 2.48], [0.2, 2.55], [0.13, 2.55]], clearm(0xd8e8d8, 0.36), 0, 0, 0, 48).renderOrder = 5;
    lathe(g, [[0, 0.08], [0.5, 0.1], [0.51, 1.42], [0.38, 1.74], [0, 1.74]], liqm(0xd8a23c, 0.8), 0, 0, 0, 48);
    cyl(g, 0.21, 0.21, 0.2, matte(0xb03a2a), 0, 2.62, 0, 32); cyl(g, 0.575, 0.575, 0.62, matte(0xf6f1e2), 0, 0.82, 0, 48); cyl(g, 0.58, 0.58, 0.08, matte(0xb03a2a), 0, 1.02, 0, 48); }
  { const g = grp(p, X[2], 0, 0), cer = new THREE.MeshPhysicalMaterial({ color: 0x2f6b4a, roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide });
    cyl(g, 0.95, 0.85, 0.08, matte(0xf4f1ea), 0, 0.04, 0.05, 48);
    lathe(g, [[0, 0.1], [0.55, 0.1], [0.62, 0.18], [0.68, 1.25], [0.63, 1.28], [0.57, 0.25], [0, 0.22]], cer, 0, 0, 0, 56);
    cyl(g, 0.6, 0.6, 0.02, new THREE.MeshPhysicalMaterial({ color: 0x3a1f10, roughness: 0.12, clearcoat: 1 }), 0, 1.1, 0, 48);
    tube(g, [[0.66, 1.05, 0], [1.02, 0.95, 0], [1.02, 0.55, 0], [0.64, 0.42, 0]], 0.085, cer, { n: 30 });
    N(3, i => tube(g, [[-0.22 + 0.22 * i, 1.4, 0], [-0.12 + 0.22 * i, 1.68, 0], [-0.28 + 0.22 * i, 1.96, 0], [-0.18 + 0.22 * i, 2.2, 0]], 0.028, clearm(0xdfe6ea, 0.55), { n: 30 })); }
  const pet = (g, body, liquid, cap, label) => {
    lathe(g, [[0, 0.06], [0.3, 0.02], [0.52, 0.06], [0.58, 0.2], [0.56, 0.5], [0.58, 0.6], [0.56, 0.7], [0.58, 1.6], [0.5, 1.95], [0.22, 2.25], [0.18, 2.42], [0.18, 2.52], [0.12, 2.52]], clearm(body, 0.32), 0, 0, 0, 48).renderOrder = 5;
    lathe(g, [[0, 0.1], [0.5, 0.1], [0.52, 1.58], [0.45, 1.88], [0, 1.88]], liqm(liquid, 0.45), 0, 0, 0, 48);
    cyl(g, 0.2, 0.2, 0.2, matte(cap), 0, 2.6, 0, 32); cyl(g, 0.592, 0.592, 0.55, matte(label), 0, 1.08, 0, 48);
  };
  pet(grp(p, X[3], 0, 0), 0xcfeaf8, 0xbfe6fa, 0x2a6fb0, 0xeaf4fb);
  { const g = grp(p, X[4], 0, 0);
    lathe(g, [[0, 0.02], [0.5, 0.02], [0.6, 0.14], [0.62, 1.3], [0.48, 1.62], [0.24, 1.74], [0.22, 1.9]], new THREE.MeshPhysicalMaterial({ color: 0x74c4a8, roughness: 0.14, clearcoat: 1, transparent: true, opacity: 0.88, side: THREE.DoubleSide }), 0, 0, 0, 48);
    cyl(g, 0.26, 0.26, 0.18, matte(0xf4f4f0), 0, 1.96, 0, 32); cyl(g, 0.08, 0.08, 0.36, matte(0xf4f4f0), 0, 2.2, 0, 20); box(g, 0.62, 0.17, 0.26, matte(0xf4f4f0), 0.16, 2.44, 0, 0.06); box(g, 0.14, 0.14, 0.14, matte(0xf4f4f0), 0.46, 2.33, 0, 0.03); cyl(g, 0.63, 0.63, 0.55, matte(0xfdfaf0), 0, 0.75, 0, 48);
    N(26, i => ball(g, 0.35 + 0.55 * seed(i), 0.08 + 0.2 * seed(i + 3), 0.55 + 0.35 * seed(i + 5), 0.07 + 0.08 * seed(i + 7), 0.07 + 0.08 * seed(i + 7), 0.07 + 0.08 * seed(i + 7), clearm(0xffffff, 0.75))); }
  { const g = grp(p, X[5], 0, 0), wh = new THREE.MeshPhysicalMaterial({ color: 0xf3f5f7, roughness: 0.32, clearcoat: 0.6 });
    lathe(g, [[0, 0.02], [0.55, 0.02], [0.64, 0.14], [0.64, 1.7], [0.52, 2.05], [0.26, 2.22], [0.24, 2.4]], wh, 0, 0, 0, 56);
    cyl(g, 0.29, 0.29, 0.32, matte(0x2a5fae), 0, 2.54, 0, 32); cyl(g, 0.655, 0.655, 0.8, matte(0x3f7fc8), 0, 0.92, 0, 56); cyl(g, 0.662, 0.662, 0.12, matte(0xf3f5f7), 0, 1.16, 0, 56);
    tube(g, [[-0.34, 2.14, 0], [-0.82, 2.02, 0], [-0.86, 1.6, 0], [-0.63, 1.45, 0]], 0.1, wh, { n: 30 }); }
  X.forEach((x, i) => at['i' + (i + 1)] = [x, 0.0, 0.7]);
  return at;
}

export function fishLemon(p) {
  const dish = new THREE.MeshPhysicalMaterial({ color: 0xf4f1ea, roughness: 0.16, clearcoat: 1, side: THREE.DoubleSide });
  const d = grp(p); d.scale.set(1.45, 1, 0.98);
  lathe(d, [[0, 0.03], [1.5, 0.03], [1.95, 0.16], [2.18, 0.3], [2.12, 0.33], [1.88, 0.23], [1.48, 0.12], [0, 0.11]], dish, 0, 0, 0, 80);
  torus(d, 1.98, 0.018, matte(0x2f5f8a), 0, 0.222, 0).rotation.x = H;
  // 옆으로 누운 구운 생선: 몸통 윗면을 반너비 곡선으로 만든다
  const P0 = [[-1.78, 0.02], [-1.66, 0.17], [-1.4, 0.33], [-1.0, 0.48], [-0.45, 0.57], [0.15, 0.53], [0.7, 0.37], [1.1, 0.2], [1.4, 0.12], [1.55, 0.12]];
  const wid = x => { let k = 0; while (k < P0.length - 2 && x > P0[k + 1][0]) k++; const [a, va] = P0[k], [b, vb] = P0[k + 1]; return mix(va, vb, cl((x - a) / (b - a))); };
  const X0 = -1.78, X1 = 1.55, fz = x => 0.06 * sin((x + 1.8) * 1.2);
  const skin = (x, u) => {
    const z = mix(-1, 0.9, u) * wid(x);
    const c = C(0x33423f).lerp(C(0x94601f), ss(0.2, 0.5, u)).lerp(C(0xcfa764), ss(0.72, 0.94, u));
    c.lerp(C(0x5a3008), 0.7 * ss(0.0, 0.4, fbm(x * 3.1 + 2, z * 3.4)));
    c.lerp(C(0x2f3b39), 0.6 * ss(0.6, 0.9, sin(x * 13 + 3 * sin(z * 6))) * (1 - ss(0.14, 0.36, u)));
    if (x > -1.0 && x < 1.05 && u > 0.16 && u < 0.86) { const q = sin((x + z * 0.75) * 8.4); c.lerp(C(0x3a1c08), ss(0.86, 0.96, q)); c.lerp(C(0xf0dcae), ss(0.97, 0.995, q) * 0.8); }
    const g = hypot((x + 1.78) / 1.0, z / 0.85); if (u > 0.14 && u < 0.9 && x > -1.3) c.lerp(C(0x4a2c10), 0.8 * (1 - ss(0.0, 0.035, abs(g - 0.63))));
    if (x < -1.14) c.lerp(C(0x8a6a3a), 0.35);
    return c.multiplyScalar(0.94 + 0.12 * noise(x * 24, z * 24));
  };
  const fm = vcm({ roughness: 0.55, clearcoat: 0.25 });
  B.sheet(p, 150, 40, (t, u) => { const x = mix(X0, X1, t), w = wid(x); return [x, 0.14 + 0.6 * w * pow(max(0, sin(PI * u)), 0.62), mix(-1, 0.9, u) * w + fz(x), skin(x, u)]; }, fm);
  // 꼬리지느러미·등지느러미·가슴지느러미
  const finm = vcm({ roughness: 0.55, clearcoat: 0.2 });
  const finc = (t, u) => C(0x6a4a20).lerp(C(0xc99a4a), t).multiplyScalar(0.8 + 0.3 * ss(0.3, 1, abs(sin(u * 40))));
  B.sheet(p, 14, 40, (t, u) => { const k = u * 2 - 1; return [1.46 + t * (0.42 + 0.36 * abs(k)), 0.2 - 0.04 * t, fz(1.5) + k * (0.11 + 0.5 * t), finc(t, u)]; }, finm);
  B.sheet(p, 6, 50, (t, u) => { const x = mix(-0.6, 0.75, u); return [x + 0.08 * t, 0.2, -wid(x) + fz(x) + 0.04 - t * 0.19 * sin(PI * u), finc(t, u)]; }, finm);
  B.sheet(p, 14, 12, (t, u) => { const k = u * 2 - 1, x = -0.98 + 0.5 * t, z = 0.1 + 0.11 * t + k * 0.14 * sin(PI * (0.15 + 0.8 * t)) ; return [x, 0.14 + 0.62 * wid(x) + 0.02, z, finc(t, u)]; }, finm);
  // 눈과 입
  const ey = 0.14 + 0.6 * wid(-1.45);
  ball(p, -1.43, ey + 0.0, 0.02, 0.095, 0.055, 0.095, matte(0xefe6c8)); ball(p, -1.43, ey + 0.05, 0.03, 0.05, 0.035, 0.05, paint(0x0d0a08));
  tube(p, [[-1.76, 0.17, 0.0], [-1.66, 0.27, 0.06], [-1.54, 0.33, 0.11]], 0.012, matte(0x3a2410), { n: 12 });
  // 레몬 조각(둥근 단면): 생선 위 두 쪽
  const slice = (x, y, z, r, rx, rz) => {
    const g = grp(p, x, y, z); g.rotation.set(rx, 0, rz);
    B.sheet(g, 24, 96, (t, u) => {
      const a = u * T2, q = t * r, k = a / T2 * 9, m = abs(k - floor(k) - 0.5);
      let c = C(0xf7e066).multiplyScalar(0.92 + 0.16 * noise(t * 30, u * 90));
      if (m > 0.44 || t < 0.1) c = C(0xfdf6d0);
      if (t > 0.8) c = C(0xfdf8de);
      if (t > 0.9) c = C(0xf2c218);
      return [q * cos(a), 0, q * sin(a), c];
    }, vcm({ roughness: 0.18 }));
    torus(g, r, 0.028, matte(0xf0bf14, { roughness: 0.4 }), 0, -0.012, 0).rotation.x = H;
  };
  slice(-0.28, 0.6, 0.06, 0.34, 0.12, 0.02);
  slice(0.5, 0.49, 0.02, 0.29, 0.1, -0.14);
  // 접시에 놓은 레몬 반 조각(쐐기)
  const wedge = (x, y, z, s, ry) => {
    const g = grp(p, x, y, z); g.rotation.set(0.0, ry, 0); g.scale.setScalar(s);
    const L = 0.62, kk = X => sqrt(max(0, 1 - (X / 0.63) ** 2));
    B.sheet(g, 40, 30, (t, u) => { const X = mix(-L, L, t), k = kk(X), a = mix(-H, H, u); return [X, 0.4 * k * (1 - cos(a)) * 0.95, 0.4 * k * sin(a), C(0xf3c71c).multiplyScalar(0.92 + 0.16 * noise(t * 40, u * 40))]; }, vcm({ roughness: 0.5, clearcoat: 0.4 }));
    B.sheet(g, 60, 24, (t, u) => { const X = mix(-L, L, t), k = kk(X), v = u * 2 - 1; const a = Math.atan2(abs(v) * 0.42, X), q = a / PI * 5, m = abs(q - floor(q) - 0.5); const c = C(0xf6de55).multiplyScalar(0.9 + 0.18 * noise(t * 60, u * 30)); if (m > 0.43 || hypot(X * 1.2, v * 0.4) < 0.1 || abs(v) > 0.82) c.set(0xfcf4cc); if (abs(v) > 0.93) c.set(0xf2c218); return [X, 0.38 * k + 0.004, 0.4 * k * v, c]; }, vcm({ roughness: 0.16 }));
  };
  wedge(1.75, 0.16, 0.98, 1.0, 0.5);
  wedge(-1.55, 0.15, 1.02, 0.82, -0.25);
  // 생선에 떨어진 레몬즙 방울
  [[-0.72, 0.16], [-0.62, 0.34], [0.12, -0.2], [0.14, 0.3], [0.86, 0.06]].forEach(([x, z]) => { const y = 0.14 + 0.6 * wid(x) * pow(max(0, sin(PI * cl((z / wid(x) + 1) / 1.9))), 0.62) + 0.02; ball(p, x, y, z, 0.05, 0.04, 0.05, liqm(0xfbf08a, 0.9)); });
  N(7, k => ball(p, -2.25 + 0.13 * cos(k * 2.4) + k * 0.05, 0.2, 0.4 + 0.12 * sin(k * 2.4), 0.13, 0.025, 0.075, matte(0x4f8a35)));
  return { fish: [-0.45, 0.75, -0.15], lemon: [1.75, 0.55, 0.98], drop: [0.14, 0.6, 0.3], plate: [-2.8, 0.3, 0.4] };
}

// 굴뚝 배기가스를 석회수 분무 탑에 통과시켜 내보내는 설비
export function chimney(p) {
  const conc = matte(0xc9c4ba, { roughness: 0.9 }), pipe = metal(0x9aa6b0, { roughness: 0.35 }), brick = matte(0xa8583f, { roughness: 0.9 });
  box(p, 9.6, 0.25, 4.2, matte(0x8d9488), 0.2, -0.12, 0, 0.05);
  const bl = grp(p, -3.0, 0, -0.2);
  box(bl, 2.4, 2.1, 2.0, brick, 0, 1.05, 0, 0.04);
  N(11, i => box(bl, 2.42, 0.012, 2.02, matte(0x8a4330), 0, 0.18 * (i + 1), 0, 0.001));
  for (const x of [-0.7, 0.1]) { box(bl, 0.55, 0.6, 0.06, matte(0x23282e), x, 1.25, 1.01, 0.02); box(bl, 0.45, 0.5, 0.04, matte(0xf2a63a, { emissive: 0xc86a10, emissiveIntensity: 0.5 }), x, 1.25, 1.04, 0.01); line(bl, [x, 1.0, 1.07], [x, 1.5, 1.07], matte(0x23282e), 0.02); }
  box(bl, 0.6, 0.95, 0.06, matte(0x5a3a28), 0.8, 0.48, 1.01, 0.02);
  box(bl, 2.6, 0.18, 2.2, matte(0x6a5a50), 0, 2.19, 0, 0.04);
  tube(p, [[-2.8, 2.2, -0.2], [-2.8, 3.0, -0.2], [-2.0, 3.25, -0.1], [-1.0, 3.0, 0], [-0.55, 1.2, 0.1], [0.0, 0.85, 0.1]], 0.24, pipe, { n: 100 });
  const tw = grp(p, 0.75, 0, 0.1), shell = metal(0xc3ccd3, { roughness: 0.34, metalness: 0.7, side: THREE.DoubleSide });
  const prof = [[0.98, 0], [0.98, 0.2], [0.86, 0.26], [0.86, 3.1], [0.74, 3.35], [0.34, 3.55], [0.3, 3.8]].map(([r, y]) => new THREE.Vector2(r, y));
  mesh(tw, new THREE.LatheGeometry(prof, 72, PI * 0.33, PI * 1.34), shell);
  for (const y of [0.26, 3.1]) torus(tw, 0.875, 0.035, shell, 0, y, 0).rotation.x = H;
  cyl(tw, 0.83, 0.83, 0.5, liqm(0xf2f0e4, 0.96), 0, 0.5, 0, 64);
  cyl(tw, 0.83, 0.83, 0.05, matte(0xfbfaf2), 0, 0.76, 0, 64);
  line(tw, [-0.86, 2.55, 0], [0.55, 2.55, 0], pipe, 0.07);
  for (const x of [-0.45, 0.0, 0.45]) { cyl(tw, 0.05, 0.1, 0.14, pipe, x, 2.44, 0, 20); N(46, i => { const t = 0.12 + 1.45 * seed(i * 3 + x * 10), a = seed(i + x * 7) * T2, r = 0.05 + 0.2 * t * sqrt(seed(i + 2)); ball(tw, x + r * cos(a), 2.36 - t, r * sin(a), 0.022, 0.04, 0.022, matte(0xffffff, { emissive: 0x8aa0b0, emissiveIntensity: 0.25 })); }); }
  const lt = grp(p, -0.55, 0, 1.45);
  lathe(lt, [[0, 0.02], [0.52, 0.02], [0.56, 0.1], [0.56, 0.85], [0.6, 0.9], [0.52, 0.9], [0.5, 0.14], [0, 0.12]], metal(0x8f9ba5, { side: THREE.DoubleSide, roughness: 0.4 }), 0, 0, 0, 48);
  cyl(lt, 0.5, 0.5, 0.03, matte(0xfbfaf2), 0, 0.76, 0, 48);
  tube(p, [[-0.55, 0.8, 1.45], [-0.55, 2.3, 1.3], [-0.2, 2.65, 0.6], [-0.11, 2.55, 0.1]], 0.075, pipe, { n: 60 });
  const ch = grp(p, 3.55, 0, -0.3);
  lathe(ch, [[0.62, 0], [0.62, 0.15], [0.52, 0.22], [0.36, 4.7], [0.42, 4.75], [0.42, 4.9], [0.3, 4.9]], conc, 0, 0, 0, 56);
  for (const [y, r] of [[3.6, 0.405], [4.25, 0.385]]) cyl(ch, r - 0.008, r + 0.008, 0.3, matte(0xc0432c), 0, y, 0, 48);
  tube(p, [[0.75, 3.75, 0.1], [0.75, 4.2, 0.1], [1.45, 4.3, 0], [2.3, 3.0, -0.1], [2.75, 1.0, -0.3], [3.1, 0.75, -0.3]], 0.22, pipe, { n: 100 });
  for (let i = 0; i < 9; i++) cloud(p, 3.55 + 0.16 * i + 0.08 * sin(i * 2.3), 5.1 + 0.17 * i, -0.3, 0.2 + 0.038 * i, 0.9 - 0.05 * i, 0xc3ced6);
  return { gas: [-2.0, 3.25, -0.1], tank: [0.75, 1.6, 0.95], furnace: [-3.0, 1.2, 0.85], lime: [-0.55, 0.9, 1.9], stack: [3.55, 3.0, 0.2] };
}

// 산성이 된 밭에 석회 가루 뿌리기: 고랑, 흰 가루, 포대, 살포기
export function limeField(p) {
  const soilY = (x, z) => 0.1 * sin(z * 4.6) + 0.04 * fbm(x * 2, z * 2);
  const lime = (x, z) => ss(0.35, -0.35, x + 0.9 + 0.5 * fbm(x * 1.6, z * 1.6));
  A.land(p, { w: 10.4, d: 5.6, n: 300, base: -0.9, h: (x, z) => soilY(x, z), color: (x, z) => C(0x7a5232).lerp(C(0x5e3d26), cl(0.5 + 2.2 * fbm(x * 2.2, z * 2.2))).lerp(C(0x94683f), ss(0.3, 0.9, sin(z * 4.6)) * 0.6).lerp(C(0xf4f2ea), lime(x, z) * ss(-0.5, 0.25, fbm(x * 5 + 2, z * 5) + 0.3 * sin(z * 4.6))).getHex() });
  N(1400, i => { const x = -5.1 + 4.4 * seed(i), z = -2.7 + 5.4 * seed(i + 1); if (seed(i + 2) < lime(x, z) * 0.9) ball(p, x, soilY(x, z) + 0.015, z, 0.02 + 0.025 * seed(i + 3) ** 2, 0.014, 0.02 + 0.02 * seed(i + 4), matte(0xfaf9f2, { roughness: 0.95 })); });
  N(500, i => { const x = -5.1 + 10.2 * seed(i + 9), z = -2.7 + 5.4 * seed(i + 10); A.pebble(p, x, soilY(x, z), z, 0.025 + 0.04 * seed(i) ** 3, lime(x, z) > 0.5 ? 0xd9d2c2 : 0x6a4830); });
  const sp = grp(p, 0.3, 0.12, 0.3); sp.rotation.y = 0.12;
  const green = paint(0x2f7a4a), dark = matte(0x23282e), steel = metal(0xaab3bd);
  const hop = mesh(sp, new THREE.CylinderGeometry(0.95, 0.5, 0.95, 4, 1, true), paint(0x2f7a4a, { side: THREE.DoubleSide }), 0, 1.25, 0); hop.rotation.y = PI / 4;
  const rim = mesh(sp, new THREE.TorusGeometry(0.95, 0.055, 8, 4), green, 0, 1.73, 0); rim.rotation.set(H, 0, PI / 4);
  N(420, i => { const x = -0.6 + 1.2 * seed(i), z = -0.6 + 1.2 * seed(i + 5), y = 1.56 + 0.2 * (1 - (x * x + z * z) / 0.72) + 0.03 * seed(i + 8); ball(sp, x, y, z, 0.075, 0.05, 0.075, matte(0xfaf9f2, { roughness: 0.96 })); });
  box(sp, 1.16, 0.08, 1.16, matte(0xfaf9f2), 0, 1.56, 0, 0.02);
  cyl(sp, 0.55, 0.45, 0.14, dark, 0, 0.6, 0, 40);
  for (const q of [-1, 1]) { const w = grp(sp, 0.05, 0.42, q * 0.82); torus(w, 0.36, 0.09, dark, 0, 0, 0); cyl(w, 0.24, 0.24, 0.1, metal(0xd9a441), 0, 0, 0, 30).rotation.x = H; N(6, i => line(w, [0, 0, 0], [0.34 * cos(i * PI / 3), 0.34 * sin(i * PI / 3), 0], steel, 0.022)); }
  line(sp, [0.05, 0.42, -0.82], [0.05, 0.42, 0.82], steel, 0.04); line(sp, [0.05, 0.42, 0], [0, 0.85, 0], steel, 0.05);
  for (const q of [-1, 1]) { tube(sp, [[0.45, 0.85, q * 0.4], [1.15, 1.25, q * 0.48], [1.95, 1.62, q * 0.5]], 0.05, steel, { n: 40 }); cyl(sp, 0.085, 0.085, 0.34, dark, 2.02, 1.66, q * 0.5, 20).rotation.z = 1.1; line(sp, [0.45, 0.85, q * 0.4], [0.05, 0.42, q * 0.55], steel, 0.04); }
  line(sp, [1.95, 1.62, -0.5], [1.95, 1.62, 0.5], steel, 0.035);
  N(300, i => { const t = seed(i), a = seed(i + 3) * T2; ball(sp, -0.1 - 1.5 * t * abs(cos(a)) , 0.55 - 0.55 * t * t, 1.0 * t * sin(a), 0.016, 0.016, 0.016, matte(0xfdfcf6, { emissive: 0x777770, emissiveIntensity: 0.25 })); });
  const sack = (x, z, rz, ry) => { const g = grp(p, x, 0.42, z); g.rotation.set(0, ry, rz); B.sheet(g, 40, 48, (t, u) => { const a = u * T2, v = t * 2 - 1, k = (1 - abs(v) ** 6) ** 0.45; return [0.45 * k * cos(a) * (1 + 0.05 * sin(v * 9 + a * 3)) + 0.02 * fbm(a * 3, v * 4), 0.68 * v, 0.3 * k * sin(a) * (1 + 0.04 * fbm(a * 4, v * 4)) , C(0xe9e2ce).multiplyScalar(0.92 + 0.12 * noise(a * 20, v * 30)).lerp(C(0x3f7a5a), ss(0.16, 0.14, abs(v + 0.05)) * 0.9)]; }, vcm({ roughness: 0.8, clearcoat: 0.1 })); };
  sack(3.5, -0.9, 0.04, -0.3); sack(4.4, -0.3, -0.12, 0.4);
  const fallen = grp(p, 2.6, 0.12, 1.5); fallen.rotation.set(0, -0.6, H - 0.12); B.sheet(fallen, 40, 48, (t, u) => { const a = u * T2, v = t * 2 - 1, k = v < -0.9 ? 0.55 : (1 - abs(v) ** 6) ** 0.45; return [0.36 * k * cos(a), 0.6 * v, 0.28 * k * sin(a), C(0xe9e2ce).multiplyScalar(0.92 + 0.12 * noise(a * 20, v * 30))]; }, vcm({ roughness: 0.8, clearcoat: 0.1 }));
  B.sheet(p, 20, 48, (t, u) => { const a = u * T2; return [1.62 + 0.62 * t * cos(a), 0.1 + 0.28 * (1 - t * t) + 0.02 * fbm(t * 9, a * 4), 2.02 + 0.45 * t * sin(a), C(0xfaf9f2)]; }, vcm({ roughness: 0.95, clearcoat: 0 }));
  A.grass(p, [-5.2, 5.2, -2.8, -2.45], { n: 500, size: 0.22, h: (x, z) => soilY(x, z) - 0.03, cols: [0x86a94e, 0x9dbb62] });
  return { lime: [-3.0, 0.2, 0.8], spreader: [0.3, 1.9, 0.3], sack: [3.9, 1.1, -0.4] };
}

// 100 m 달리기 트랙(레인 셋). 0 m·50 m·100 m 자리를 돌려준다.
export function track100(p) {
  const L = 12;
  box(p, L + 2.0, 0.14, 2.9, matte(0xc2523a, { roughness: 0.95 }), 0, 0.07, 0, 0.03);
  box(p, L + 2.0, 0.08, 3.5, matte(0x6f9a48, { roughness: 0.95 }), 0, 0.04, 0, 0.02);
  for (const z of [-1.35, -0.45, 0.45, 1.35]) box(p, L + 1.9, 0.012, 0.05, matte(0xfbf7ee), 0, 0.146, z, 0.004);
  for (const x of [-L / 2, L / 2]) box(p, 0.09, 0.014, 2.75, matte(0xfbf7ee), x, 0.148, 0, 0.004);
  for (const z of [-0.9, 0, 0.9]) { const b = grp(p, -L / 2 - 0.3, 0.14, z); box(b, 0.34, 0.06, 0.3, metal(0x6d757d), 0, 0.03, 0, 0.015); for (const q of [-1, 1]) { const f = box(b, 0.14, 0.2, 0.1, matte(0x2f3640), -0.02, 0.12, q * 0.09, 0.02); f.rotation.z = -0.5; } }
  for (let i = 0; i < 2; i++) { const z = i ? 1.6 : -1.6; cyl(p, 0.05, 0.05, 1.5, metal(0xdfe4e8), L / 2, 0.75, z, 16); ball(p, L / 2, 1.53, z, 0.08, 0.08, 0.08, paint(0xf2b91d)); }
  N(14, i => box(p, 0.3, 0.012, 0.22, matte(i % 2 ? 0x23282e : 0xfbf7ee), L / 2 + 0.28 + 0.3 * (i % 2 ? 0 : 0), 0.152, -1.3 + 0.2 * i, 0.002));
  A.grass(p, [-7, 7, -1.75, -1.55], { n: 700, size: 0.2, h: () => 0.06 });
  A.grass(p, [-7, 7, 1.55, 1.75], { n: 700, size: 0.14, h: () => 0.06 });
  return { start: [-L / 2, 0.15, 0], mid: [0, 0.15, 0], end: [L / 2, 0.15, 0], post: [L / 2, 1.6, -1.6] };
}

// 화력 발전소: 석탄 더미, 운반 벨트, 보일러 건물, 굴뚝, 냉각탑, 송전선
export function coalPlant(p) {
  const conc = matte(0xcfcac0, { roughness: 0.9 }), wall = matte(0xb9c2c8, { roughness: 0.75 }), roof = matte(0x66747f), steel = metal(0x8d98a2), coal = matte(0x1b1c20, { roughness: 0.35, metalness: 0.3, flatShading: true });
  box(p, 11.6, 0.3, 4.6, matte(0x9a9c8e), 0, -0.15, 0, 0.05);
  N(420, i => { const a = seed(i) * T2, q = sqrt(seed(i + 2)), x = -3.9 + 1.55 * q * cos(a), z = 0.5 + 1.15 * q * sin(a), y = 0.1 + 1.25 * (1 - q) * (0.85 + 0.3 * seed(i + 4)); A.boulder(p, x, y, z, 0.13 + 0.1 * seed(i + 5), [0x191a1e, 0x24262b, 0x101114][i % 3]); });
  lathe(p, [[1.5, 0], [0.9, 0.55], [0.35, 1.02], [0, 1.2]], coal, -3.9, 0, 0.5, 40);
  const belt = grp(p, -2.35, 1.55, 0.1); belt.rotation.z = 0.42; box(belt, 3.0, 0.16, 0.45, matte(0x2f3640), 0, 0, 0, 0.04); box(belt, 3.0, 0.06, 0.55, steel, 0, -0.11, 0, 0.02); N(17, i => A.boulder(belt, -1.35 + 0.17 * i, 0.15, 0.05 * sin(i * 3), 0.085, 0x191a1e));
  for (const [x, h] of [[-3.0, 1.0], [-2.0, 1.55]]) for (const z of [-0.12, 0.32]) line(p, [x, 0, z], [x + 0.15, h, z], steel, 0.04);
  const b = grp(p, -0.3, 0, -0.1);
  box(b, 2.3, 2.9, 2.1, wall, 0, 1.45, 0, 0.04); box(b, 2.45, 0.16, 2.25, roof, 0, 2.98, 0, 0.03);
  for (const y of [0.85, 1.75, 2.45]) for (let i = 0; i < 4; i++) box(b, 0.3, 0.32, 0.04, matte(0x35586f, { roughness: 0.2 }), -0.75 + 0.5 * i, y, 1.06, 0.01);
  box(b, 0.5, 0.55, 0.05, matte(0x46535c), 0.5, 0.28, 1.06, 0.01);
  box(p, 1.9, 1.3, 1.7, wall, 1.9, 0.65, 0.15, 0.04); box(p, 2.0, 0.12, 1.8, roof, 1.9, 1.36, 0.15, 0.03);
  for (let i = 0; i < 5; i++) box(p, 0.22, 0.42, 0.04, matte(0x35586f, { roughness: 0.2 }), 1.2 + 0.36 * i, 0.72, 1.02, 0.01);
  lathe(p, [[0.42, 0], [0.34, 1.0], [0.26, 5.1], [0.31, 5.15], [0.31, 5.3], [0.2, 5.3]], conc, 0.95, 0, -1.3, 48);
  for (const [y, r] of [[4.0, 0.285], [4.7, 0.27]]) cyl(p, r - 0.005, r + 0.008, 0.32, matte(0xc0432c), 0.95, y, -1.3, 48);
  for (let i = 0; i < 10; i++) cloud(p, 0.95 + 0.22 * i + 0.1 * sin(i * 2.1), 5.5 + 0.13 * i, -1.3, 0.2 + 0.04 * i, 0.75 - 0.045 * i, 0x9a9a9c);
  lathe(p, [[1.3, 0], [1.02, 0.8], [0.82, 1.9], [0.86, 2.4], [0.98, 2.95], [0.9, 2.95], [0.78, 2.4]], conc, 4.25, 0, -0.5, 64);
  for (let i = 0; i < 6; i++) cloud(p, 4.25 + 0.2 * i, 3.15 + 0.22 * i, -0.5, 0.34 + 0.05 * i, 0.9 - 0.07 * i, 0xffffff);
  const tower = (x, z) => { for (const q of [-1, 1]) line(p, [x + q * 0.32, 0, z], [x + q * 0.08, 2.1, z], steel, 0.028); for (let i = 0; i < 5; i++) { const y = 0.2 + 0.4 * i, w = 0.32 - 0.114 * y; line(p, [x - w, y, z], [x + w, y + 0.4, z], steel, 0.014); line(p, [x + w, y, z], [x - w, y + 0.4, z], steel, 0.014); } line(p, [x - 0.45, 2.1, z], [x + 0.45, 2.1, z], steel, 0.035); };
  tower(3.1, 1.65); tower(5.2, 1.65);
  for (const q of [-0.4, 0.4]) tube(p, [[2.85, 1.35, 1.0], [3.1 + q, 2.1, 1.65], [4.15 + q, 1.82, 1.65], [5.2 + q, 2.1, 1.65]], 0.012, matte(0x2f3640), { n: 50 });
  return { coal: [-3.9, 0.9, 1.6], boiler: [-0.3, 2.0, 1.1], stack: [0.95, 4.4, -1.3], tower: [4.25, 1.6, 0.4], belt: [-2.35, 1.6, 0.3] };
}
