// 중등 1-1 2단원 「생물의 구성과 다양성」 교재 그림용 3D 부품: 세포 단면, 소기관, 여러 세포, 잎 단면, 현미경, 프레파라트, 생물과 생태.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, drop } from './parts-water.js';
import { N, fbm, ss, land, pebble, reeds } from './parts-land.js';
import { blob, pipe, cap, ell, join, chain, flesh, vflesh } from './parts-s51-u04.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, hypot } = Math;
export const V = a => new THREE.Vector3(...a);
export const hush = m => { m.userData.noShadow = true; return m; };
export const soft = (c, o = 0.5, x = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.2, transparent: true, opacity: o, depthWrite: false, clearcoat: 0.8, side: THREE.DoubleSide, ...x });
export function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

// 윗면이 (x, z) 평면에 놓이는 납작한 판. pts = [[x,z]…], y는 윗면 높이
export function slab(p, pts, y, d, mat, { bevel = 0.02, holes = [] } = {}) {
  const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, -z))));
  const g = new THREE.ExtrudeGeometry(s, { depth: max(0.001, d - 2 * bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 24 });
  g.rotateX(-H); return mesh(p, g, mat, 0, y - d + bevel, 0);
}
export const oval = (a, b, n = 80, f = () => 1) => N(n, i => { const u = T2 * i / n, k = f(u); return [a * k * cos(u), b * k * sin(u)]; });
export const capsuleXZ = (L, r, n = 40) => [...N(n + 1, i => { const u = -H + PI * i / n; return [L / 2 + r * cos(u), r * sin(u)]; }), ...N(n + 1, i => { const u = H + PI * i / n; return [-L / 2 + r * cos(u), r * sin(u)]; })];
export const ringXZ = (p, pts, y, r, mat) => tube(p, [...pts, pts[0], pts[1]].map(([x, z]) => [x, y, z]), r, mat, { n: pts.length * 6 });

// ── 세포 소기관(잘린 면이 위)
export function nucleus(p, x, y, z, r = 0.6) {
  const g = grp(p, x, y, z);
  slab(g, oval(r, r * 0.94), 0.16 * r, 0.2 * r + 0.02, flesh(0x7a5aa8), { bevel: 0.04 * r });
  slab(g, oval(r * 0.88, r * 0.82), 0.19 * r, 0.04 * r, flesh(0xb9a0d8), { bevel: 0.008 * r });
  ringXZ(g, oval(r * 0.93, r * 0.87, 60), 0.2 * r, 0.028 * r, flesh(0x5e4190));
  for (let i = 0; i < 9; i++) { const a = i * 2.4, k = r * (0.28 + 0.42 * seed(i + 3)); tube(g, N(10, j => [k * cos(a) + 0.17 * r * sin(j * 1.4 + i), 0.215 * r, k * sin(a) * 0.9 + 0.12 * r * cos(j * 1.9 + i * 2)]), 0.018 * r, flesh(0x8a68b8)); }
  ball(g, 0.14 * r, 0.2 * r, -0.08 * r, 0.27 * r, 0.14 * r, 0.25 * r, flesh(0x55357f));
  return [x, y + 0.3 * r, z];
}
export function mito(p, x, y, z, s = 1, rot = 0) {
  const g = grp(p, x, y, z); g.rotation.y = rot; g.scale.setScalar(s);
  slab(g, capsuleXZ(0.62, 0.25), 0.13, 0.17, flesh(0xc9542f), { bevel: 0.045 });
  slab(g, capsuleXZ(0.62, 0.19), 0.145, 0.03, flesh(0xf6c59b), { bevel: 0.006 });
  const pts = [[-0.45, 0.13]];
  for (let i = 0; i < 6; i++) { const x0 = -0.34 + i * 0.135, up = i % 2 ? 1 : -1; pts.push([x0 - 0.035, up * 0.15], [x0, -up * 0.05], [x0 + 0.035, up * 0.15]); }
  pts.push([0.46, -0.08]);
  tube(g, pts.map(([a, b]) => [a, 0.155, b]), 0.022, flesh(0xc9542f), { n: 260 });
}
export function chloro(p, x, y, z, s = 1, rot = 0) {
  const g = grp(p, x, y, z); g.rotation.y = rot; g.scale.setScalar(s);
  slab(g, oval(0.52, 0.31), 0.14, 0.18, flesh(0x3f8a34), { bevel: 0.05 });
  slab(g, oval(0.45, 0.245), 0.155, 0.03, flesh(0xb8dc7a), { bevel: 0.006 });
  tube(g, N(30, i => [-0.4 + 0.8 * i / 29, 0.165, 0.05 * sin(i * 0.55)]), 0.012, flesh(0x5e9c40));
  for (const [a, b, n] of [[-0.27, -0.04, 3], [-0.08, 0.1, 3], [0.03, -0.1, 3], [0.2, 0.06, 3], [0.32, -0.05, 2]]) for (let k = 0; k < n; k++) slab(g, oval(0.075, 0.03, 24).map(([u, v]) => [u + a, v + b + (k - (n - 1) / 2) * 0.064]), 0.19, 0.04, flesh(0x2f6e2c), { bevel: 0.01 });
}
const bits = (p, list, c, r = 0.012) => list.forEach(([x, z]) => hush(ball(p, x, 0.012, z, r, r * 0.6, r, matte(c))));

// ── 동물 세포 단면: 얇은 세포막 한 겹, 핵, 미토콘드리아
export function animalCell(p) {
  const A = 2.15, B = 1.75, D = 0.8, k = u => 1 + 0.06 * sin(3 * u + 0.6) + 0.035 * sin(5 * u + 2);
  const f = (x, y, z) => { const u = Math.atan2(z / B, x / A), q = hypot(x / A / k(u), z / B / k(u), y / D); return max((q - 1) * 0.8, y); };
  blob(p, f, [-2.5, -0.95, -2.1], [2.5, 0.05, 2.1], 0.045, flesh(0xd9799a));
  const out = oval(A, B, 120, k);
  slab(p, out.map(([x, z]) => [x * 0.985, z * 0.985]), 0.012, 0.03, flesh(0xfbe3cf), { bevel: 0.006 });
  ringXZ(p, out.map(([x, z]) => [x * 0.985, z * 0.985]), 0.03, 0.045, flesh(0xc2456f));
  const n = nucleus(p, -0.25, 0.01, 0.05, 0.68);
  const m = [[1.15, -0.55, 0.5], [1.12, 0.62, -0.45], [-1.3, -0.62, -0.7], [-1.25, 0.72, 0.55], [0.15, -1.15, 0.05], [0.35, 1.12, 0.15]];
  m.forEach(([x, z, a]) => mito(p, x, 0.02, z, 0.82, a));
  bits(p, N(90, i => { const a = i * 2.4, q = 0.9 * sqrt((i + 0.5) / 90); return [q * A * 0.93 * cos(a), q * B * 0.93 * sin(a)]; }).filter(([x, z]) => hypot(x + 0.25, z - 0.05) > 0.8 && m.every(([a, b]) => hypot(x - a, z - b) > 0.52)), 0xeeb99c);
  return { membrane: [A * 0.985 * k(0.6) * cos(0.6), 0.05, B * 0.985 * k(0.6) * sin(0.6)], nucleus: n, mito: [1.15, 0.2, -0.55], cytoplasm: [0.62, 0.03, 0.2], nucleolus: [-0.155, 0.22, 0] };
}
// ── 식물 세포 단면: 두꺼운 세포벽, 안쪽 세포막, 핵, 엽록체, 미토콘드리아
const rrect = (w, h, r, n = 16) => [[1, 1, 0], [-1, 1, H], [-1, -1, PI], [1, -1, 3 * H]].flatMap(([sx, sz, a0]) => N(n + 1, i => { const a = a0 + H * i / n; return [sx * (w / 2 - r) + r * cos(a), sz * (h / 2 - r) + r * sin(a)]; }));
export function plantCell(p) {
  const W = 5.3, D = 3.75;
  slab(p, rrect(W, D, 0.6), 0.02, 0.95, flesh(0x86ab4a), { bevel: 0.09, holes: [rrect(W - 0.5, D - 0.5, 0.42)] });
  slab(p, rrect(W - 0.3, D - 0.3, 0.45), -0.55, 0.32, flesh(0x86ab4a), { bevel: 0.06 });
  slab(p, rrect(W - 0.46, D - 0.46, 0.44), -0.03, 0.55, flesh(0xe9f0c2), { bevel: 0.01 });
  ringXZ(p, rrect(W - 0.56, D - 0.56, 0.4), -0.01, 0.042, flesh(0xe08a2c));
  for (const k of [0.12, 0.38]) ringXZ(p, rrect(W - k, D - k, 0.56), 0.025, 0.012, flesh(0x6c9138));
  const y = -0.02, n = nucleus(p, -1.2, y, -0.45, 0.62);
  const c = [[0.25, -1.05, 0.15], [1.65, -0.75, -0.75], [1.8, 0.55, 1.45], [0.75, 0.98, 0.1], [-0.75, 0.92, -0.2], [-1.82, 0.5, 1.3]];
  c.forEach(([x, z, a]) => chloro(p, x, y, z, 0.95, a));
  const m = [[0.35, -0.05, 0.6], [1.0, -0.2, -0.5], [-0.2, -0.1, -1.2]];
  mito(p, 0.7, y, -0.05, 0.7, 0.6); mito(p, -0.3, y, 0.15, 0.7, -0.9); mito(p, 0.1, y, -0.62, 0.7, 0.2);
  bits(p, N(80, i => { const a = i * 2.4, q = 0.95 * sqrt((i + 0.5) / 80); return [q * 2.2 * cos(a), q * 1.45 * sin(a)]; }).filter(([x, z]) => hypot(x + 1.2, z + 0.45) > 0.75 && c.every(([a, b]) => hypot(x - a, z - b) > 0.55) && hypot(x - 0.7, z + 0.05) > 0.4 && hypot(x + 0.3, z - 0.15) > 0.4), 0xcdd995);
  return { wall: [W / 2 - 0.12, 0.05, 0.55], membrane: [W / 2 - 0.28, 0.02, -0.3], nucleus: n, chloro: [1.8, 0.2, 0.55], mito: [0.7, 0.14, -0.05], cytoplasm: [1.0, 0.0, 0.35] };
}
// ── 소기관 단독 컷
export function nucleusCut(p) {
  const R = 1.6;
  blob(p, (x, y, z) => max(hypot(x, y * 1.15, z) - R, y), [-1.9, -1.7, -1.9], [1.9, 0.05, 1.9], 0.06, flesh(0x7a5aa8));
  slab(p, oval(R - 0.03, R - 0.03), 0.02, 0.05, flesh(0x8d6cba), { bevel: 0.008 });
  slab(p, oval(R - 0.14, R - 0.14), 0.04, 0.04, flesh(0xe6d8f2), { bevel: 0.008 });
  slab(p, oval(R - 0.22, R - 0.22), 0.055, 0.04, flesh(0xc3addf), { bevel: 0.008 });
  for (let i = 0; i < 12; i++) { const a = T2 * i / 12 + 0.2; const q = box(p, 0.13, 0.09, 0.19, flesh(0xf3ecfa), (R - 0.13) * cos(a), 0.05, (R - 0.13) * sin(a), 0.03); q.rotation.y = -a + H; }
  for (let i = 0; i < 22; i++) { const a = i * 2.4, k = (R - 0.45) * sqrt((i + 0.6) / 22); tube(p, N(14, j => [k * cos(a) + 0.24 * sin(j * 0.9 + i), 0.08 + 0.015 * sin(j), k * sin(a) + 0.18 * cos(j * 1.3 + i * 2)]), 0.028, flesh(0x7a55ac)); }
  ball(p, 0.3, 0.07, -0.15, 0.48, 0.26, 0.45, flesh(0x55357f));
  return { envelope: [-R + 0.1, 0.06, 0.2], nucleolus: [0.3, 0.33, -0.15], chromatin: [-0.6, 0.1, 0.55], pore: [(R - 0.13) * cos(0.2 + T2 / 12 * 2), 0.1, (R - 0.13) * sin(0.2 + T2 / 12 * 2)] };
}
export function mitoCut(p) {
  const L = 2.0, r = 0.95;
  blob(p, (x, y, z) => max(cap([-L / 2, 0, 0], [L / 2, 0, 0], r)(x, y, z), y), [-2.1, -1.05, -1.1], [2.1, 0.05, 1.1], 0.05, flesh(0xc9542f));
  slab(p, capsuleXZ(L, r - 0.02), 0.02, 0.05, flesh(0xd9683c), { bevel: 0.008 });
  slab(p, capsuleXZ(L, r - 0.14), 0.04, 0.04, flesh(0xfbe6cf), { bevel: 0.008 });
  const up = [], R = r - 0.24, xs = [-1.2, -0.75, -0.3, 0.15, 0.6, 1.05];
  const loop = [[-L / 2 - R, 0.0], [-L / 2 - R * 0.75, -R * 0.66]];
  xs.forEach((x, i) => { if (i % 2 === 0) loop.push([x - 0.09, -R], [x - 0.07, 0.25], [x, 0.3], [x + 0.07, 0.25], [x + 0.09, -R]); });
  loop.push([L / 2 + R * 0.72, -R * 0.68], [L / 2 + R, 0.0], [L / 2 + R * 0.72, R * 0.68]);
  [...xs].reverse().forEach((x, i) => { if (i % 2 === 0) loop.push([x + 0.09, R], [x + 0.07, -0.25], [x, -0.3], [x - 0.07, -0.25], [x - 0.09, R]); });
  loop.push([-L / 2 - R * 0.75, R * 0.66]);
  tube(p, [...loop, loop[0]].map(([x, z]) => [x, 0.09, z]), 0.062, flesh(0xb8441f), { curve: 'catmullrom', n: 700 });
  return { outer: [1.3, 0.05, r - 0.05], inner: [0.65, 0.16, 0.2], matrix: [0.42, 0.05, -0.45] };
}
export function chloroCut(p) {
  const a = 2.1, b = 1.15;
  blob(p, (x, y, z) => max((hypot(x / a, y / 0.8, z / b) - 1) * 0.75, y), [-2.3, -0.95, -1.35], [2.3, 0.05, 1.35], 0.05, flesh(0x3f8a34));
  slab(p, oval(a - 0.02, b - 0.02), 0.02, 0.05, flesh(0x4f9c3c), { bevel: 0.008 });
  slab(p, oval(a - 0.13, b - 0.12), 0.04, 0.04, flesh(0xcfe89a), { bevel: 0.008 });
  const st = [[-1.3, -0.1, 5], [-0.65, -0.45, 4], [-0.45, 0.35, 5], [0.2, -0.15, 5], [0.55, 0.55, 3], [0.85, -0.4, 4], [1.4, 0.1, 4]];
  for (let i = 0; i < st.length - 1; i++) { const [x, z, n] = st[i], [u, w] = st[i + 1]; tube(p, [[x, 0.09, z], [(x + u) / 2, 0.075, (z + w) / 2 + 0.06], [u, 0.09, w]], 0.025, flesh(0x5e9c40)); }
  for (const [x, z, n] of st) for (let k = 0; k < n; k++) slab(p, oval(0.24, 0.24, 28).map(([u, v]) => [u + x, v + z]), 0.1 + k * 0.085, 0.072, flesh(k % 2 ? 0x2f6e2c : 0x397c33), { bevel: 0.02 });
  return { outer: [-1.75, 0.05, 0.55], granum: [0.2, 0.52, -0.15], stroma: [0.95, 0.05, 0.25] };
}

// ── 사람의 여러 세포
const RBC = [[0, -0.09], [0.2, -0.1], [0.45, -0.2], [0.68, -0.27], [0.88, -0.22], [1.0, -0.08], [1.02, 0], [1.0, 0.08], [0.88, 0.22], [0.68, 0.27], [0.45, 0.2], [0.2, 0.1], [0, 0.09]];
export function rbc(p, x, y, z, s = 1, rot = [0, 0, 0]) { const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(...rot); lathe(g, RBC, flesh(0xc62f2c, { clearcoat: 0.6 }), 0, 0, 0, 72); return g; }
export function rbcHalf(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  mesh(g, new THREE.LatheGeometry(RBC.map(q => new THREE.Vector2(...q)), 48, H, PI), flesh(0xc62f2c, { side: THREE.DoubleSide }));
  const half = [...RBC, ...RBC.slice().reverse().map(([a, b]) => [-a, b])];
  mesh(g, new THREE.ShapeGeometry(new THREE.Shape(half.map(q => new THREE.Vector2(...q)))), flesh(0xe8837a, { side: THREE.DoubleSide }), 0, 0, 0.002);
  tube(g, [...half, half[0]].map(([a, b]) => [a, b, 0.012]), 0.022, flesh(0x9c2320), { curve: 'catmullrom', n: 200 });
  return g;
}
export function neuron(p) {
  const C = 0xe7b85a, m = flesh(C), S = [-2.4, 0, 0];
  blob(p, join(0.22, ell(S, [0.62, 0.58, 0.34]), cap(S, [-3.05, 0.5, 0], 0.22, 0.1), cap(S, [-3.1, -0.42, 0], 0.22, 0.1), cap(S, [-2.3, 0.85, 0], 0.22, 0.1), cap(S, [-2.45, -0.85, 0], 0.2, 0.09), cap(S, [-1.6, 0.6, 0], 0.18, 0.08), cap(S, [-1.65, 0, 0], 0.26, 0.11)), [-3.3, -1.1, -0.5], [-1.3, 1.1, 0.5], 0.03, m);
  const br = (a, ang, L, r, d, k) => { const b = [a[0] + L * cos(ang), a[1] + L * sin(ang), 0]; pipe(p, [a, [(a[0] + b[0]) / 2 + 0.07 * sin(k * 7), (a[1] + b[1]) / 2 + 0.07 * cos(k * 5), 0.03], b], t => r * (1 - 0.4 * t), m, { n: 24, m: 10 }); if (d) { br(b, ang - 0.55 - 0.2 * seed(k), L * 0.72, r * 0.6, d - 1, k * 2 + 1); br(b, ang + 0.5 + 0.2 * seed(k + 3), L * 0.66, r * 0.6, d - 1, k * 2 + 2); } };
  br([-3.0, 0.46, 0], 2.45, 0.55, 0.1, 2, 1); br([-3.05, -0.4, 0], 3.6, 0.55, 0.1, 2, 2); br([-2.3, 0.8, 0], 1.65, 0.5, 0.095, 2, 3); br([-2.45, -0.8, 0], 4.6, 0.5, 0.09, 2, 4); br([-1.65, 0.55, 0], 0.85, 0.5, 0.08, 1, 5);
  pipe(p, [[-1.75, 0, 0], [-0.6, -0.08, 0], [0.7, 0.07, 0], [2.2, -0.02, 0]], 0.1, m, { n: 90 });
  for (let i = 0; i < 4; i++) { const x = -1.15 + i * 0.78, y = [-0.06, -0.02, 0.05, 0.04][i]; const q = mesh(p, new THREE.CapsuleGeometry(0.19, 0.42, 10, 24), flesh(0xf3ead2), x, y, 0); q.rotation.z = H + [0.02, 0.1, 0.02, -0.06][i]; }
  for (const [a, L, k] of [[0.75, 0.75, 11], [0.05, 0.9, 12], [-0.7, 0.78, 13]]) { br([2.2, -0.02, 0], a, L, 0.075, 1, k); }
  const ends = []; p.updateMatrixWorld(true);
  for (const [a, L, k] of [[0.75, 0.75, 11], [0.05, 0.9, 12], [-0.7, 0.78, 13]]) { const b = [2.2 + L * cos(a), -0.02 + L * sin(a)]; for (const [d, l] of [[-0.55 - 0.2 * seed(k), 0.72], [0.5 + 0.2 * seed(k + 3), 0.66]]) ends.push([b[0] + L * l * cos(a + d), b[1] + L * l * sin(a + d), 0]); }
  ends.forEach(([x, y]) => ball(p, x, y, 0, 0.085, 0.085, 0.085, m));
  ball(p, -2.42, 0.02, 0.33, 0.25, 0.23, 0.1, flesh(0x8a62a8)); ball(p, -2.36, 0.05, 0.42, 0.08, 0.08, 0.04, flesh(0x55357f));
  return { body: [-2.6, -0.3, 0.35], nucleus: [-2.42, 0.02, 0.45], dendrite: [-3.45, 0.85, 0], axon: [0.62, 0.06, 0.2], end: ends[2] };
}
// 납작한 상피 세포: 보로노이 모양 조각이 빈틈없이 맞닿는다
const clip = (poly, n, c) => { const out = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], da = a[0] * n[0] + a[1] * n[1] - c, db = b[0] * n[0] + b[1] * n[1] - c; if (da <= 0) out.push(a); if ((da < 0) !== (db < 0) && da !== db) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; };
export function epithelium(p, { nx = 5, nz = 4, s = 1.15 } = {}) {
  const S = []; for (let i = -1; i <= nx; i++) for (let j = -1; j <= nz; j++) S.push({ in: i >= 0 && j >= 0 && i < nx && j < nz, q: [(i - (nx - 1) / 2 + (j % 2 ? 0.25 : -0.25) + 0.36 * (seed(i * 7 + j * 13 + 2) - 0.5)) * s, (j - (nz - 1) / 2 + 0.36 * (seed(i * 11 + j * 5 + 9) - 0.5)) * s * 0.95] });
  const out = [];
  S.filter(a => a.in).forEach((a, k) => {
    let poly = [[-9, -9], [9, -9], [9, 9], [-9, 9]];
    for (const b of S) if (b !== a) { const n = [b.q[0] - a.q[0], b.q[1] - a.q[1]], m = [(a.q[0] + b.q[0]) / 2, (a.q[1] + b.q[1]) / 2]; poly = clip(poly, n, n[0] * m[0] + n[1] * m[1]); }
    const inner = poly.map(([x, z]) => [a.q[0] + (x - a.q[0]) * 0.96, a.q[1] + (z - a.q[1]) * 0.96]);
    slab(p, poly, 0.16, 0.2, flesh(0xd98a9a), { bevel: 0.01 });
    slab(p, inner, 0.2 + 0.004 * (k % 3), 0.06, flesh(k % 3 ? 0xf7cfc9 : 0xf3c4c4), { bevel: 0.015 });
    ball(p, a.q[0] + 0.06 * (seed(k) - 0.5), 0.2, a.q[1], 0.17, 0.07, 0.14, flesh(0x8a5aa6));
    out.push(a.q);
  });
  return { cell: [out[6][0] - 0.3, 0.22, out[6][1]], nucleus: [out[9][0], 0.28, out[9][1]] };
}
// 근육 세포(가늘고 양 끝이 뾰족한 모양)와 근육 조직
export function spindle(p, x, y, z, L = 6, r = 0.45, { c = 0xdc7168, nuc = true, rot = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = rot;
  const prof = N(41, i => { const u = i / 40 * 2 - 1; return [max(0.001, r * Math.pow(1 - u * u, 0.8) + 0.015 * (abs(u) < 0.98)), u * L / 2]; });
  const m = lathe(g, prof, flesh(c), 0, 0, 0, 40); m.rotation.z = H;
  if (nuc) { ball(g, 0, r * 0.82, r * 0.42, r * 1.25, r * 0.34, r * 0.42, flesh(0x7c4f9c)); }
  for (const k of [-0.55, -0.15, 0.2]) tube(g, N(20, i => { const u = -0.8 + 1.6 * i / 19, q = r * Math.pow(1 - u * u, 0.8) + 0.018, a = 0.6 + k * 2.4; return [u * L / 2, q * cos(a), q * sin(a)]; }), 0.012, flesh(0xc75a55));
  return { nucleus: [x, y + r * 1.1, z + r * 0.5], tip: [x + L / 2 * cos(rot), y, z - L / 2 * sin(rot)] };
}
export function muscleTissue(p) {
  let k = 0;
  for (const [yy, rows] of [[0.3, [-1.05, -0.35, 0.35, 1.05]], [0.86, [-0.7, 0, 0.7]]]) for (const z of rows) { for (const x of [-2.2, 0.55, 3.3]) { const shift = (k % 2) * 1.2 - 0.6 + 0.4 * seed(k); const a = x + shift; if (a > -3.4 && a < 3.4) spindle(p, a, yy, z, 3.0, 0.32, { c: k % 3 ? 0xdc7168 : 0xd4635f }); k++; } }
  return { cell: [0.4, 1.2, 0.3] };
}

// ── 식물의 세포, 조직, 잎, 식물 전체
export function epiCell(p, x = 0, z = 0, L = 3.6, W = 1.3, { seedN = 1, nuc = true } = {}) {
  const g = grp(p, x, 0, z), pts = [[-L / 2, -W / 2 + 0.12], [-L / 2 + 0.2, -W / 2], [L / 2 - 0.12, -W / 2], [L / 2, -W / 2 + 0.2], [L / 2 - 0.06, W / 2 - 0.1], [L / 2 - 0.3, W / 2], [-L / 2 + 0.1, W / 2], [-L / 2 - 0.04, W / 2 - 0.25]];
  const inner = pts.map(([a, b]) => [a * (1 - 0.13 / L), b * (1 - 0.13 / W)]);
  slab(g, pts, 0.3, 0.34, flesh(0x9dbb62), { bevel: 0.02, holes: [inner] });
  slab(g, inner, 0.18, 0.2, flesh(0xeef3cd), { bevel: 0.005 });
  if (nuc) { const a = (seed(seedN) - 0.5) * L * 0.5, b = (seed(seedN + 4) - 0.5) * W * 0.4; ball(g, a, 0.18, b, 0.26, 0.09, 0.22, flesh(0x9a6fb0)); ball(g, a + 0.05, 0.25, b, 0.08, 0.04, 0.07, flesh(0x6a4288)); }
}
export function epidermis(p) {
  for (let j = 0; j < 5; j++) for (let i = -2; i <= 2; i++) { const x = i * 2.02 + (j % 2 ? 1.0 : 0); if (abs(x) < 4.6) epiCell(p, x, (j - 2) * 0.86, 2.0, 0.86, { seedN: i * 7 + j * 3 }); }
  return { cell: [1.0, 0.32, 0], wall: [0, 0.3, 0.42] };
}
export function leafSection(p) {
  const W = 6.4, D = 2.2, x0 = -W / 2;
  const cell = (x, y, z, rx, ry, rz, c) => ball(p, x, y, z, rx, ry, rz, flesh(c));
  const chl = (x, y, z, rx, ry, n, k) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + k, h = (i + 0.5) / n * 2 - 1, q = sqrt(1 - h * h * 0.8); hush(ball(p, x + rx * q * cos(a), y + ry * h * 0.85, z + rx * q * abs(sin(a)), 0.052, 0.07, 0.04, flesh(0x2f7a2c))); } };
  for (const [y, top] of [[3.05, true], [0.14, false]]) for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) {
    const w = W / 12, x = x0 + w * (i + 0.5), z = -D / 2 + D / 4 * (j + 0.5);
    if (!top && j === 3 && (i === 3 || i === 9)) continue;
    box(p, w - 0.02, 0.27, D / 4 - 0.02, flesh(top ? 0xd9e8b0 : 0xcfe0a2), x, y, z, 0.09);
  }
  box(p, W, 0.06, D, soft(0xf6f8d8, 0.55), 0, 3.24, 0, 0.02);
  for (const i of [3, 9]) { const x = x0 + W / 12 * (i + 0.5), z = D / 2 - D / 8; for (const k of [-1, 1]) cell(x + k * 0.16, 0.12, z, 0.11, 0.15, 0.22, 0x6fa24a); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 17; i++) {
    const x = x0 + 0.19 + i * (W - 0.38) / 16 + (j % 2 ? 0.05 : -0.05), z = -D / 2 + D / 4 * (j + 0.5);
    const m = mesh(p, new THREE.CapsuleGeometry(0.155, 0.72, 8, 20), flesh(0x8cc251), x, 2.34, z);
    if (j === 3) chl(x, 2.34, z, 0.14, 0.45, 14, i);
  }
  const vx = 0.45, vy = 1.0;
  let k = 0;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 13; i++) for (const lv of [0, 1]) {
    k++; const x = x0 + 0.3 + i * (W - 0.6) / 12 + 0.22 * (seed(k) - 0.5) + lv * 0.18, y = 0.62 + lv * 0.72 + 0.2 * (seed(k + 5) - 0.5), z = -D / 2 + D / 4 * (j + 0.5) + 0.12 * (seed(k + 9) - 0.5);
    if (abs(x) > W / 2 - 0.22 || hypot(x - vx, y - vy) < 0.78 || seed(k + 30) < 0.2) continue;
    const r = 0.22 + 0.08 * seed(k + 2); cell(x, y, z, r, r * 0.95, r * 0.92, 0x9bcb5c); if (j === 3) chl(x, y, z, r * 0.92, r * 0.95, 8, k);
  }
  const bun = (c, r, x, y) => { const m = cyl(p, r, r, D, flesh(c), x, y, 0, 24); m.rotation.x = H; };
  bun(0xd9d9a4, 0.62, vx, vy);
  const face = (x, y, r, c) => { torus(p, r, r * 0.3, flesh(c), x, y, D / 2 + 0.012); mesh(p, new THREE.CircleGeometry(r * 0.8, 24), matte(0x5a5a48), x, y, D / 2 + 0.01); };
  for (const [a, b] of [[-0.22, 0.24], [0.02, 0.32], [0.26, 0.22], [-0.12, 0.05], [0.14, 0.06]]) face(vx + a, vy + b, 0.11, 0x4f7ec0);
  for (const [a, b] of [[-0.26, -0.18], [-0.08, -0.25], [0.1, -0.24], [0.28, -0.17], [-0.16, -0.4], [0.02, -0.43], [0.19, -0.39]]) face(vx + a, vy + b, 0.065, 0xd9784a);
  torus(p, 0.62, 0.05, flesh(0xb5b878), vx, vy, D / 2);
  return { upper: [x0 + 0.6, 3.1, D / 2], palisade: [x0 + W - 0.55, 2.34, D / 2], spongy: [x0 + 1.0, 1.2, D / 2], vein: [vx + 0.6, vy, D / 2 + 0.05], lower: [x0 + 0.85, 0.12, D / 2], stoma: [x0 + W / 12 * 9.5, 0.02, D / 2], air: [vx - 0.95, 1.05, D / 2] };
}
// ── 광학 현미경(옆에서 본 모습: 관찰자는 +x 쪽)
export function scope(p) {
  const w = paint(0xf1ede2), d = paint(0x2f3a36), mt = metal(0xc3cbc9), g = grp(p);
  slab(g, rrect(3.0, 2.2, 0.55), 0.36, 0.36, w, { bevel: 0.1 });
  cyl(g, 0.46, 0.52, 0.28, d, 0.55, 0.5, 0); hush(cyl(g, 0.33, 0.33, 0.04, new THREE.MeshBasicMaterial({ color: 0xfff1b8, toneMapped: false }), 0.55, 0.66, 0));
  pipe(g, [[-0.95, 0.3, 0], [-1.3, 1.3, 0], [-1.35, 2.7, 0], [-1.05, 3.7, 0], [-0.35, 4.05, 0]], 0.3, w, { n: 60 });
  box(g, 2.0, 0.14, 1.75, d, 0.45, 2.02, 0, 0.05); box(g, 0.5, 0.34, 0.7, d, -0.75, 1.9, 0, 0.08);
  cyl(g, 0.17, 0.17, 0.15, new THREE.MeshBasicMaterial({ color: 0xfdf6d8 }), 0.55, 2.025, 0);
  box(g, 1.35, 0.035, 0.5, glass(0xcfe8f2, 0.75), 0.55, 2.12, 0, 0.01); box(g, 0.32, 0.03, 0.3, glass(0xe8f7fc, 0.7), 0.55, 2.15, 0, 0.005); hush(ball(g, 0.55, 2.14, 0, 0.09, 0.012, 0.08, matte(0x5e9a3c)));
  for (const k of [-1, 1]) { box(g, 0.1, 0.05, 0.6, mt, 0.55 + k * 0.6, 2.17, -0.3, 0.02); cyl(g, 0.09, 0.09, 0.14, mt, 0.55 + k * 0.6, 2.16, -0.6); }
  cyl(g, 0.42, 0.36, 0.26, d, 0.55, 1.76, 0); torus(g, 0.4, 0.035, mt, 0.55, 1.78, 0).rotation.x = H; line(g, [0.55, 1.72, 0.3], [1.0, 1.66, 0.85], mt, 0.045); ball(g, 1.02, 1.655, 0.87, 0.085, 0.085, 0.085, d);
  const top = [0.55, 3.82, 0];
  box(g, 1.3, 0.5, 0.82, w, 0.1, 4.05, 0, 0.18);
  cyl(g, 0.5, 0.56, 0.18, d, ...top); torus(g, 0.53, 0.03, mt, 0.55, 3.82, 0).rotation.x = H;
  const obj = (a, len, ring, tilt) => { const q = grp(g, 0.55, 3.72, 0); q.rotation.y = a; const o = grp(q, 0, 0, 0); o.rotation.z = tilt; cyl(o, 0.17, 0.17, len * 0.6, mt, 0, -len * 0.3, 0); cyl(o, 0.175, 0.175, 0.09, paint(ring), 0, -len * 0.45, 0); cyl(o, 0.17, 0.08, len * 0.4, mt, 0, -len * 0.8, 0); cyl(o, 0.07, 0.07, 0.04, d, 0, -len - 0.01, 0); };
  obj(0, 1.28, 0xd8372e, 0); obj(2.4, 0.95, 0xe3b330, 0.55); obj(-2.4, 0.75, 0x3f7fc0, 0.55);
  const eye = grp(g, 0.55, 4.25, 0); eye.rotation.z = -0.62; cyl(eye, 0.27, 0.3, 0.3, d, 0, 0.1, 0); cyl(eye, 0.22, 0.22, 1.0, w, 0, 0.65, 0); cyl(eye, 0.28, 0.25, 0.4, d, 0, 1.3, 0); torus(eye, 0.26, 0.035, mt, 0, 1.5, 0).rotation.x = H; cyl(eye, 0.19, 0.19, 0.02, glass(0x9fd0e2, 0.95), 0, 1.51, 0);
  const knob = (x, y, r, t, c) => { for (const k of [-1, 1]) { const z = k * (0.33 + t / 2); const q = cyl(g, r, r, t, d, x, y, z); q.rotation.x = H; for (let i = 0; i < 28; i++) { const a = T2 * i / 28; line(g, [x + r * cos(a), y + r * sin(a), z - t / 2], [x + r * cos(a), y + r * sin(a), z + t / 2], matte(0x1f2724), 0.022); } const c2 = cyl(g, r * 0.55, r * 0.55, 0.06, paint(c), x, y, z + k * (t / 2 + 0.02)); c2.rotation.x = H; } };
  knob(-1.3, 2.62, 0.45, 0.3, 0xc3cbc9); knob(-1.2, 1.45, 0.26, 0.34, 0xc3cbc9);
  eye.updateMatrixWorld(true);
  const e = new THREE.Vector3(0, 1.5, 0).applyMatrix4(eye.matrixWorld);
  return { eyepiece: [e.x, e.y, e.z + 0.2], revolver: [0.95, 3.82, 0.4], objective: [0.55, 3.0, 0.2], stage: [1.35, 2.09, 0.6], diaphragm: [1.02, 1.66, 0.9], lamp: [0.75, 0.66, 0.3], coarse: [-1.3, 2.62, 0.7], fine: [-1.2, 1.45, 0.72], arm: [-1.62, 2.1, 0], clip: [1.15, 2.19, -0.3], base: [1.2, 0.3, 1.0] };
}

// ── 프레파라트와 실험 도구
export function slideGlass(p, x = 0, y = 0, z = 0) { const g = grp(p, x, y, z); hush(box(g, 4.6, 0.12, 1.7, glass(0xbfe0ee, 0.5), 0, 0.07, 0, 0.02)); for (const [a, b] of [[-0.85, -0.85], [-0.85, 0.85]]) line(g, [-2.3, 0.135, b], [2.3, 0.135, b], soft(0x6fa9bc, 0.9), 0.016); for (const a of [-2.3, 2.3]) line(g, [a, 0.135, -0.85], [a, 0.135, 0.85], soft(0x6fa9bc, 0.9), 0.016); box(g, 0.95, 0.02, 1.66, matte(0xf6f7f5), 1.72, 0.14, 0, 0.005); return g; }
export function puddle(p, x, z, r, c = 0x6cc3ec, o = 0.6, y = 0.135) { const m = ball(p, x, y, z, r, 0.09, r * 0.8, soft(c, o, { side: THREE.FrontSide })); hush(m); m.renderOrder = 3; hush(ball(p, x - r * 0.35, y + 0.075, z - r * 0.25, r * 0.16, 0.012, r * 0.1, new THREE.MeshBasicMaterial({ color: 0xffffff }))).renderOrder = 4; }
export const film = (p, x, z, s = 1, c = 0xc9bd62, y = 0.15) => { slab(p, oval(0.5 * s, 0.36 * s, 30, u => 1 + 0.08 * sin(3 * u)).map(([a, b]) => [a + x, b + z]), y, 0.03, soft(c, 0.85), { bevel: 0.006 }).renderOrder = 2; for (let i = -2; i <= 2; i++) line(p, [x - 0.36 * s, y + 0.004, z + i * 0.11 * s], [x + 0.36 * s, y + 0.004, z + i * 0.11 * s], matte(0xa08f3c), 0.006); };
export function pipette(p, x, y, z, { rot = -0.55, fill = 0x6cc3ec, o = 0.65 } = {}) { const g = grp(p, x, y, z); g.rotation.z = rot; const gl = soft(0xcfe9f3, 0.45); lathe(g, [[0.035, 0], [0.05, 0.1], [0.11, 0.55], [0.11, 1.65], [0.14, 1.72]], gl, 0, 0, 0, 32).renderOrder = 6; const l = lathe(g, [[0, 0.03], [0.03, 0.03], [0.085, 0.55], [0.085, 1.0], [0, 1.0]], soft(fill, o), 0, 0, 0, 32); l.renderOrder = 5; torus(g, 0.115, 0.014, soft(0x6fa9bc, 0.9), 0, 1.66, 0).rotation.x = H; for (const k of [-1, 1]) line(g, [k * 0.11, 0.55, 0], [k * 0.11, 1.65, 0], soft(0x6fa9bc, 0.9), 0.012); const rub = flesh(0xb84a3c, { roughness: 0.55 }); cyl(g, 0.15, 0.15, 0.16, rub, 0, 1.8, 0); lathe(g, [[0.12, 1.86], [0.19, 2.0], [0.21, 2.2], [0.16, 2.38], [0, 2.44]], rub, 0, 0, 0, 32); return g; }
export function needle(p, a, b) { const u = V(a), v = V(b), d = v.clone().sub(u).normalize(), m = u.clone().add(d.clone().multiplyScalar(u.distanceTo(v) * 0.55)); line(p, a, m.toArray(), metal(0xaeb9bf), 0.026); line(p, m.toArray(), b, matte(0x2f3a36), 0.085); ball(p, ...b, 0.085, 0.085, 0.085, matte(0x2f3a36)); }
export function cover(p, x, y, z, tilt = 0) { const g = grp(p, x, y, z); g.rotation.z = tilt; hush(box(g, 1.3, 0.035, 1.3, soft(0xd8f1fa, 0.42), 0.65, 0, 0, 0.004)); for (const k of [-1, 1]) line(g, [0, 0.022, k * 0.65], [1.3, 0.022, k * 0.65], soft(0x4f93ab, 0.95), 0.014); for (const a of [0, 1.3]) line(g, [a, 0.022, -0.65], [a, 0.022, 0.65], soft(0x4f93ab, 0.95), 0.014); return g; }
export function filterPaper(p, x, z, stain) { const t = tex(256, 160, (c, w, h) => { c.fillStyle = '#fbf8ee'; c.fillRect(0, 0, w, h); const a = c.createLinearGradient(0, 0, w * 0.55, 0); a.addColorStop(0, stain); a.addColorStop(0.6, stain); a.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = a; c.fillRect(0, 0, w * 0.55, h); for (let i = 0; i < 500; i++) { c.fillStyle = 'rgba(120,110,90,.13)'; c.fillRect(seed(i) * w, seed(i + 9) * h, 3, 1); } }); const m = box(p, 1.5, 0.05, 1.05, new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }), x, 0.185, z, 0.004); for (const k of [-1, 1]) line(p, [x - 0.75, 0.213, z + k * 0.525], [x + 0.75, 0.213, z + k * 0.525], matte(0xa89f88), 0.012); for (const k of [-1, 1]) line(p, [x + k * 0.75, 0.213, z - 0.525], [x + k * 0.75, 0.213, z + 0.525], matte(0xa89f88), 0.012); return m; }
export function reagent(p, x, z, color, { open = false } = {}) {
  const g = grp(p, x, 0, z);
  lathe(g, [[0, 0.1], [0.56, 0.1], [0.58, 0.18], [0.58, 1.2], [0.5, 1.3], [0, 1.3]], soft(color, 0.92, { side: THREE.FrontSide }), 0, 0, 0, 48).renderOrder = 3;
  lathe(g, [[0, 0], [0.6, 0], [0.66, 0.08], [0.66, 1.35], [0.34, 1.62], [0.27, 1.66], [0.27, 1.86], [0.31, 1.9]], soft(0xcfdde0, 0.28), 0, 0, 0, 48).renderOrder = 5;
  if (!open) { cyl(g, 0.33, 0.33, 0.34, paint(0x2f3a36), 0, 2.02, 0, 32); for (let i = 0; i < 36; i++) { const a = T2 * i / 36; line(g, [0.335 * cos(a), 1.87, 0.335 * sin(a)], [0.335 * cos(a), 2.17, 0.335 * sin(a)], matte(0x1f2724), 0.012); } }
  const l = mesh(g, new THREE.CylinderGeometry(0.672, 0.672, 0.62, 48, 1, true, -1.0, 2.0), matte(0xfbf8ee, { side: THREE.DoubleSide }), 0, 0.72, 0); l.renderOrder = 7;
  }
export function toothpick(p, a, b) { const u = V(a), v = V(b), d = v.clone().sub(u), m = cyl(p, 0.06, 0.012, d.length(), matte(0xe0bd82), 0, 0, 0, 12); m.position.copy(u).add(v).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; }

// ── 바지락: 꼭지(각정)에서 퍼지는 성장선과 저마다 다른 무늬
export function clam(p, x, z, kind, s = 1, rot = 0) {
  const g = grp(p, x, 0, z); g.rotation.y = rot; g.scale.setScalar(s);
  const U = [-0.28, -0.62], edge = t => { const c = cos(t), q = sin(t); return [1.18 * c * (1 + 0.05 * c), 0.82 * q * (1 - 0.1 * c) + 0.08]; };
  const E = N(97, i => edge(T2 * i / 96));
  const P = (i, v) => { const [ex, ez] = E[i]; return [U[0] + (ex - U[0]) * v, 0.5 * sqrt(max(0, 1 - v ** 2.4)) * (0.35 + 0.65 * sqrt(v)) + 0.006 * sin(v * 110) * (v < 0.97), U[1] + (ez - U[1]) * v]; };
  const nu = 96, nv = 60, pos = [], uv = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { pos.push(...P(i, j / nv)); uv.push(i / nu, 1 - j / nv); if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 1, o + 1, o + nu + 2, o + nu + 1); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(ix); geo.computeVertexNormals();
  const base = ['#e8d9b8', '#d9c7a4', '#b9a07c', '#efe3c6', '#c9b58e', '#8d7b64', '#d8d2c2', '#c48f5c'][kind], ink = ['#6b4a32', '#8a6a48', '#3f2e22', '#9a6c40', '#4d4038', '#e9ddc0', '#59616a', '#f0e0c0'][kind];
  const map = tex(512, 512, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h); c.fillStyle = ink; c.strokeStyle = ink;
    if (kind === 0) for (const a of [0.05, 0.2, 0.31, 0.45, 0.6, 0.83]) { c.beginPath(); c.moveTo(a * w, h); c.lineTo(a * w + 4, 0); c.lineTo(a * w + 34, 0); c.lineTo(a * w + 8, h); c.fill(); }
    if (kind === 1) { c.lineWidth = 16; for (let y = 60; y < h; y += 90) { c.beginPath(); for (let k = 0; k <= 24; k++) c[k ? 'lineTo' : 'moveTo'](k * w / 24, y + (k % 2 ? -26 : 26)); c.stroke(); } }
    if (kind === 2) for (let k = 0; k < 130; k++) { c.beginPath(); c.arc(seed(k) * w, seed(k + 200) * h, 6 + 15 * seed(k + 400), 0, T2); c.fill(); }
    if (kind === 3) for (const [y, t] of [[0.18, 30], [0.42, 56], [0.7, 24], [0.86, 40]]) c.fillRect(0, h * y, w, t);
    if (kind === 4) for (let k = 0; k < 9; k++) { c.beginPath(); c.ellipse(seed(k + 3) * w, seed(k + 33) * h, 30 + 50 * seed(k + 5), 40 + 90 * seed(k + 8), 0, 0, T2); c.fill(); }
    if (kind === 5) for (let k = 0; k < 40; k++) { const x0 = seed(k + 1) * w, y0 = seed(k + 61) * h; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 - 16, y0 + 46); c.lineTo(x0 + 16, y0 + 46); c.fill(); }
    if (kind === 6) { c.lineWidth = 9; for (let x = -h; x < w; x += 70) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + h * 0.5, h); c.stroke(); c.beginPath(); c.moveTo(x + h * 0.5, 0); c.lineTo(x, h); c.stroke(); } }
    if (kind === 7) { for (const [a, t] of [[0.22, 0.09], [0.66, 0.13]]) c.fillRect(a * w, 0, t * w, h); for (let k = 0; k < 24; k++) { c.beginPath(); c.arc(seed(k + 7) * w, seed(k + 77) * h, 7, 0, T2); c.fill(); } }
    c.strokeStyle = 'rgba(60,40,24,.28)'; c.lineWidth = 3; for (let y = 8; y < h; y += 17) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    const a = c.createLinearGradient(0, h, 0, 0); a.addColorStop(0, 'rgba(70,45,30,.45)'); a.addColorStop(0.35, 'rgba(70,45,30,0)'); c.fillStyle = a; c.fillRect(0, 0, w, h);
  });
  mesh(g, geo, new THREE.MeshPhysicalMaterial({ map, roughness: 0.42, clearcoat: 0.45, side: THREE.DoubleSide }));
  tube(g, E.map(([a, b]) => [a, 0.012, b]), 0.022, flesh(0x9b8260), { n: 200 });
}

// ── 물속·땅의 생물
export function moss(p) {
  blob(p, (x, y, z) => max((hypot(x / 2.1, y / 0.85, z / 1.5) - 1) * 0.8 + 0.09 * fbm(x * 2.3, z * 2.3 + y), -y), [-2.4, -0.1, -1.8], [2.4, 1.15, 1.8], 0.06, matte(0x7c766c));
  const geo = new THREE.ConeGeometry(0.022, 0.15, 5), n = 2600, im = new THREE.InstancedMesh(geo, matte(0xffffff), n), o = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) { const a = i * 2.39996, q = sqrt((i + 0.5) / n) * 0.86, x = 1.9 * q * cos(a) + 0.08 * (seed(i) - 0.5), z = 1.35 * q * sin(a), y = 0.84 * sqrt(max(0, 1 - (x / 2.1) ** 2 - (z / 1.5) ** 2)) + 0.03;
    for (const [j, m] of [[0, 1]]) { o.position.set(x, y, z); o.rotation.set((seed(i + j + 1) - 0.5) * 1.2 + z * 0.4, 0, (seed(i + j + 7) - 0.5) * 1.2 - x * 0.35); o.scale.setScalar(0.8 + 0.7 * seed(i + 9)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set([0x4f8a2c, 0x63a03a, 0x7cb545, 0x3f7426][Math.floor(4 * seed(i + 21))])); } }
  p.add(im);
  for (let i = 0; i < 22; i++) { const a = i * 2.4, q = 0.65 * sqrt((i + 0.5) / 22), x = 1.8 * q * cos(a), z = 1.3 * q * sin(a), y = 0.84 * sqrt(max(0, 1 - (x / 2.1) ** 2 - (z / 1.5) ** 2)), t = [x + 0.25 * (seed(i) - 0.5), y + 0.55 + 0.3 * seed(i + 2), z + 0.15 * (seed(i + 4) - 0.5)]; pipe(p, [[x, y, z], [(x + t[0]) / 2, (y + t[1]) / 2 + 0.05, (z + t[2]) / 2], t], 0.012, matte(0xb5722f), { n: 10, m: 6 }); const k = mesh(p, new THREE.CapsuleGeometry(0.032, 0.08, 6, 12), flesh(0x9a5a24), ...t); k.rotation.z = (seed(i + 8) - 0.5) * 1.6; }
  return { leaf: [-1.0, 0.85, 0.6], spore: [0.15, 1.45, 0], rock: [1.9, 0.2, 0.7] };
}
const boulderish = (p, x, y, z, s) => blob(grp(p, x, y, z), (a, b, c) => max((hypot(a / 1.0, b / 0.62, c / 0.85) - 1) * 0.6 + 0.12 * fbm(a * 2.5 + b, c * 2.5), -b), [-1.4, -0.1, -1.2], [1.4, 0.9, 1.2], 0.06, matte(0x8a857c)).scale.setScalar(s);
export { boulderish };
export function jellyfish(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const prof = N(30, i => { const a = H * 1.12 * i / 29; return [1.6 * sin(a), 1.0 * cos(a)]; });
  hush(lathe(g, prof, soft(0xa9cfee, 0.34), 0, 0, 0, 72)).renderOrder = 6;
  hush(lathe(g, prof.map(([a, b]) => [a * 0.9, b * 0.82 - 0.04]), soft(0xbcd8f2, 0.22), 0, 0, 0, 72)).renderOrder = 5;
  const rim = prof[prof.length - 1];
  torus(g, rim[0], 0.04, flesh(0x8fb4dc), 0, rim[1], 0).rotation.x = H;
  for (let i = 0; i < 4; i++) { const a = H * i + PI / 4, cx = 0.52 * cos(a), cz = 0.52 * sin(a); tube(g, N(20, j => { const t = a + PI * 0.3 + PI * 1.4 * j / 19; return [cx + 0.32 * cos(t), 0.68, cz + 0.32 * sin(t)]; }), 0.085, flesh(0xc77ab4)); }
  for (let i = 0; i < 70; i++) { const a = T2 * i / 70, r = rim[0]; pipe(g, N(5, j => { const t = j / 4; return [(r + 0.22 * t + 0.07 * sin(t * 7 + i)) * cos(a), rim[1] - (0.55 + 0.25 * seed(i)) * t, (r + 0.22 * t) * sin(a)]; }), 0.012, matte(0x9fc0e4), { n: 12, m: 5, ends: false }); }
  for (let i = 0; i < 4; i++) { const a = H * i; pipe(g, N(7, j => { const t = j / 6; return [(0.15 + 0.75 * t) * cos(a) + 0.16 * sin(t * 9 + i), 0.15 - 1.75 * t, (0.15 + 0.75 * t) * sin(a) + 0.12 * cos(t * 8)]; }), t => 0.15 * (1 - 0.85 * t), flesh(0xc3d6f2), { n: 40, m: 10 }); }
  return { bell: [x - s * 1.3, y + s * 0.45, z + s * 0.5], gonad: [x + s * 0.4, y + s * 0.75, z + s * 0.6], arm: [x, y - s * 1.0, z + s * 0.6], tentacle: [x + s * 1.65, y - s * 0.45, z] };
}
export function fish(p, x, y, z, s = 1, c = 0x8fa9bd, rot = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = rot;
  blob(g, join(0.1, ell([0.05, 0, 0], [0.5, 0.22, 0.12]), cap([-0.3, 0, 0], [-0.55, 0, 0], 0.09, 0.05)), [-0.7, -0.35, -0.2], [0.65, 0.35, 0.2], 0.03, flesh(c, { metalness: 0.25 }));
  const t = new THREE.Shape(); t.moveTo(-0.5, 0); t.lineTo(-0.82, 0.22); t.quadraticCurveTo(-0.7, 0, -0.82, -0.22); t.closePath(); mesh(g, new THREE.ShapeGeometry(t), flesh(c, { side: THREE.DoubleSide }));
  const f = new THREE.Shape(); f.moveTo(0.15, 0.19); f.lineTo(-0.2, 0.36); f.lineTo(-0.18, 0.18); f.closePath(); mesh(g, new THREE.ShapeGeometry(f), flesh(c, { side: THREE.DoubleSide }));
  for (const k of [-1, 1]) { ball(g, 0.36, 0.05, k * 0.085, 0.045, 0.045, 0.02, flesh(0xffffff)); ball(g, 0.37, 0.05, k * 0.105, 0.025, 0.025, 0.012, flesh(0x151515)); }
  return g;
}

// ── 생태 장면
const C = c => new THREE.Color(c);
const roundTree = (p, x, y, z, s, k) => { const g = grp(p, x, y, z); g.scale.setScalar(s); cyl(g, 0.06, 0.09, 0.55, matte(0x7b5535), 0, 0.25, 0, 8); if (k) for (let i = 0; i < 3; i++) mesh(g, new THREE.ConeGeometry(0.42 - i * 0.09, 0.55, 10), matte([0x2f6438, 0x3a7442, 0x47864c][i], { flatShading: true }), 0, 0.6 + i * 0.3, 0); else for (let i = 0; i < 7; i++) { const a = i * 2.4; ball(g, 0.24 * cos(a) * (i < 6), 0.68 + 0.1 * (i % 3) + (i === 6 ? 0.22 : 0), 0.24 * sin(a) * (i < 6), 0.27, 0.25, 0.27, matte([0x5b8f42, 0x6da24e, 0x4c7f3a][i % 3])); } };
export { roundTree };
export function car(p, x, z, c, turn = 0) { const g = grp(p, x, 0.08, z); g.rotation.y = turn; box(g, 0.72, 0.32, 1.35, paint(c), 0, 0.3, 0, 0.12); box(g, 0.66, 0.3, 0.72, paint(c), 0, 0.57, -0.06, 0.12); box(g, 0.67, 0.2, 0.6, glass(0x3b5566, 0.9), 0, 0.6, -0.06, 0.06); for (const sx of [-1, 1]) { for (const sz of [-0.42, 0.42]) { const w = cyl(g, 0.16, 0.16, 0.12, matte(0x22272c), sx * 0.36, 0.17, sz, 20); w.rotation.z = H; const h = cyl(g, 0.07, 0.07, 0.13, metal(), sx * 0.37, 0.17, sz, 12); h.rotation.z = H; } ball(g, sx * 0.22, 0.34, 0.68, 0.07, 0.05, 0.03, new THREE.MeshBasicMaterial({ color: 0xfff6c8 })); } }
export function ecoBridge(p) {
  box(p, 22, 0.3, 18, matte(0x8fb566), 0, -0.16, -2, 0.02);
  box(p, 4.4, 0.04, 18, matte(0x5d6066), 0, 0.02, -2, 0.01);
  for (let i = -10; i < 8; i++) box(p, 0.07, 0.01, 0.55, matte(0xf4f1e6), 1.08, 0.05, i * 0.9 + 0.3, 0.003), box(p, 0.07, 0.01, 0.55, matte(0xf4f1e6), -1.08, 0.05, i * 0.9 + 0.3, 0.003);
  for (const x of [-0.06, 0.06]) box(p, 0.05, 0.01, 18, matte(0xf0bc3c), x, 0.05, -2, 0.003);
  const T = 2.55, s = new THREE.Shape(); s.moveTo(-7.4, 0); s.lineTo(-2.15, 0); s.lineTo(-2.15, 0.7); s.absarc(-1.12, 0.7, 1.03, PI, 0, true); s.lineTo(-0.09, 0); s.lineTo(0.09, 0); s.lineTo(0.09, 0.7); s.absarc(1.12, 0.7, 1.03, PI, 0, true); s.lineTo(2.15, 0); s.lineTo(7.4, 0); s.lineTo(4.0, T); s.lineTo(-4.0, T); s.closePath();
  mesh(p, new THREE.ExtrudeGeometry(s, { depth: 2.3, bevelEnabled: false, curveSegments: 40 }), matte(0x7fa556), 0, 0, -1.15);
  for (const x of [-1.12, 1.12]) { const a = mesh(p, new THREE.TorusGeometry(1.13, 0.13, 12, 48, PI), matte(0xd8d3c6), x, 0.7, 1.17); for (const k of [-1, 1]) box(p, 0.24, 0.72, 0.16, matte(0xd8d3c6), x + k * 1.13, 0.35, 1.15, 0.03); }
  box(p, 8.0, 0.16, 2.34, matte(0x97bd62), 0, T + 0.04, 0, 0.04);
  for (const z of [-1.1, 1.1]) { for (let i = 0; i <= 20; i++) box(p, 0.07, 0.42, 0.07, matte(0x8a6038), -4 + i * 0.4, T + 0.32, z, 0.01); for (const y of [0.3, 0.48]) box(p, 8.0, 0.055, 0.045, matte(0x9a6e42), 0, T + y, z, 0.01); }
  for (let i = 0; i < 46; i++) { const x = -3.8 + 7.6 * seed(i), z = -0.85 + 1.7 * seed(i + 80); if (abs(z) > 0.32) roundTree(p, x, T + 0.1, z, 0.32 + 0.34 * seed(i + 3), i % 4 === 0); else ball(p, x, T + 0.17, z * 1.4, 0.16, 0.1, 0.16, matte(0x6d9a44)); }
  const deer = grp(p, 0.55, T + 0.12, 0.62); deer.scale.setScalar(0.46); equineLite(deer);
  for (let i = 0; i < 130; i++) { const k = i % 2 ? 1 : -1, x = k * (3.3 + 6.6 * seed(i + 7)), z = -9 + 12.5 * seed(i + 31); const u = abs(x), y = u < 4 ? T : max(0, T * (7.4 - u) / 3.4); if (abs(z) < 1.15) { roundTree(p, x, y - 0.05, z * 0.9, 0.55 + 0.4 * seed(i), i % 3 === 0); } else roundTree(p, x, 0, z, 0.85 + 0.55 * seed(i), i % 3 === 0); }
  for (let i = 0; i < 40; i++) roundTree(p, -6 + 12 * seed(i + 500), 0, -9.5 - 1.6 * seed(i + 600), 1.3 + 0.5 * seed(i), i % 2);
  car(p, 1.08, 2.7, 0xd2483a); car(p, -1.1, 4.4, 0x3f6f9f, PI); car(p, -1.1, -3.4, 0xf0bc3c, PI);
  return { bridge: [2.9, T + 0.6, 1.15], tunnel: [-1.12, 0.9, 1.2], road: [1.1, 0.05, 4.2], forestL: [-5.2, 1.4, 1.5], forestR: [5.2, 1.4, 1.5], animal: [0.55, T + 1.0, 0.7] };
}
function equineLite(g) { const m = matte(0xa56a38); ball(g, 0, 1.3, 0, 0.9, 0.5, 0.36, m); for (const x of [-0.6, 0.55]) for (const z of [-0.2, 0.2]) line(g, [x, 1.2, z], [x, 0, z], m, 0.11); line(g, [0.6, 1.5, 0], [1.05, 2.15, 0], m, 0.2); ball(g, 1.22, 2.22, 0, 0.36, 0.23, 0.2, m); for (const z of [-0.14, 0.14]) line(g, [1.05, 2.35, z], [0.95, 2.8, z * 1.6], m, 0.06); ball(g, -0.9, 1.45, 0, 0.14, 0.18, 0.12, matte(0xf3ead8)); }

// 배가 끄는 바닥 그물(바다를 잘라 본 모습)
export function trawl(p) {
  const W = 12, Y = 4.6;
  const sand = land(p, { w: W, d: 3.4, n: 180, h: (x, z) => 0.12 * fbm(x * 1.1, z * 1.1) + 0.04, base: -0.8, layers: [0xc9ac78, 0xae9060], color: (x, z) => C(0xe6cf9c).lerp(C(0xc3a874), 0.5 + 1.6 * fbm(x * 3, z * 3)) });
  const water = new THREE.MeshBasicMaterial({ color: 0x8fd0ee, transparent: true, opacity: 0.42, depthWrite: false, toneMapped: false });
  hush(box(p, W, Y - 0.1, 0.02, water, 0, Y / 2 + 0.05, -1.7, 0.005)).renderOrder = 1;
  hush(box(p, W, 0.06, 3.4, soft(0x5fb4e4, 0.3), 0, Y, 0, 0.005)).renderOrder = 8;
  line(p, [-W / 2, Y, 1.7], [W / 2, Y, 1.7], matte(0xf2fbff), 0.035);
  const hull = new THREE.Shape([[-1.5, 0], [1.2, 0], [1.9, 0.75], [-1.75, 0.75]].map(q => new THREE.Vector2(...q)));
  const bg = grp(p, 2.9, Y - 0.25, 0); mesh(bg, new THREE.ExtrudeGeometry(hull, { depth: 1.0, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 3 }), paint(0x2f5f8a), 0, 0, -0.5);
  box(bg, 3.5, 0.1, 1.2, matte(0xc99a62), 0.07, 0.82, 0, 0.02); box(bg, 1.0, 0.75, 0.8, paint(0xf6f3ea), 0.45, 1.25, 0, 0.08); box(bg, 0.78, 0.25, 0.82, glass(0x3b5566, 0.9), 0.47, 1.34, 0, 0.03); box(bg, 1.15, 0.1, 0.95, paint(0xd2483a), 0.45, 1.67, 0, 0.03); line(bg, [-1.0, 0.85, 0], [-1.0, 2.1, 0], metal(), 0.045); line(bg, [-1.0, 2.1, 0], [-1.75, 1.5, 0], metal(), 0.04);
  const rope = matte(0x4a4438), M0 = [-0.3, 1.55], tail = [-4.6, 0.6];
  for (const z of [-0.85, 0.85]) tube(p, [[1.2, Y + 1.25, 0], [0.9, Y - 0.6, z * 0.5], [M0[0], M0[1] + 0.75, z]], 0.028, rope);
  const net = matte(0x3f6a5a), R = t => [mix(0.95, 0.16, t), mix(1.05, 0.2, t)], P = (t, a) => { const [rz, ry] = R(t); return [mix(M0[0], tail[0], t), max(0.14, mix(M0[1], tail[1], t) + ry * sin(a)), rz * cos(a)]; };
  for (let i = 0; i < 26; i++) { const a = T2 * i / 26; tube(p, N(20, j => P(j / 19, a + 2.2 * j / 19)), 0.011, net); tube(p, N(20, j => P(j / 19, a - 2.2 * j / 19)), 0.011, net); }
  tube(p, N(49, i => P(0, T2 * i / 48)), 0.045, rope);
  for (let i = 0; i < 12; i++) { const a = PI * 0.12 + PI * 0.76 * i / 11; ball(p, ...P(0, a), 0.085, 0.085, 0.085, paint(0xef8434)); }
  for (let i = 0; i < 15; i++) { const t = 0.22 + 0.72 * seed(i + 3), [rz, ry] = R(t); fish(p, mix(M0[0], tail[0], t), mix(M0[1], tail[1], t) + ry * 0.75 * (seed(i + 9) - 0.6), rz * 0.6 * (seed(i + 17) - 0.5) * 2, 0.55 + 0.2 * seed(i), [0x8fa9bd, 0xc9a06a, 0x6f8fa8][i % 3], (seed(i + 5) - 0.5) * 1.4); }
  const tu = grp(p, -1.25, 1.45, 0.25); tu.rotation.z = 0.25; blob(tu, (x, y, z) => max((hypot(x / 0.55, y / 0.24, z / 0.42) - 1) * 0.2, -y - 0.06), [-0.7, -0.15, -0.5], [0.7, 0.3, 0.5], 0.025, flesh(0x5a6a34)); ball(tu, 0.62, 0.03, 0, 0.17, 0.13, 0.13, flesh(0x8a9a5a)); for (const [x, z, a] of [[0.3, 0.45, -0.7], [0.3, -0.45, 0.7], [-0.35, 0.38, 0.7], [-0.35, -0.38, -0.7]]) { const f = ball(tu, x, -0.04, z, 0.3, 0.05, 0.12, flesh(0x7a8a4a)); f.rotation.y = a; } ball(tu, 0.7, 0.08, 0.1, 0.028, 0.028, 0.02, flesh(0x111111));
  for (const [x, y, z, s, r] of [[2.0, 2.4, 0.3, 0.8, 0.1], [2.8, 2.7, -0.4, 0.7, 0.0], [1.2, 3.1, -0.5, 0.65, -0.1], [3.9, 1.6, 0.5, 0.75, PI], [4.7, 2.0, 0.1, 0.65, PI - 0.2]]) fish(p, x, y, z, s, 0x7f9fbc, r);
  for (let i = 0; i < 7; i++) { const x = 1.2 + i * 0.72, z = -0.7 + 1.4 * seed(i + 2); if (i % 2) for (let k = 0; k < 4; k++) tube(p, [[x + k * 0.09, 0, z], [x + k * 0.09 + 0.12 * sin(k), 0.55, z], [x + k * 0.13 - 0.1, 1.0 + 0.3 * seed(k + i), z]], 0.035, matte(0x4f9a4a)); else for (let k = 0; k < 5; k++) pipe(p, [[x, 0.05, z], [x + (k - 2) * 0.13, 0.4, z], [x + (k - 2) * 0.24, 0.6 + 0.2 * seed(k), z]], 0.05, flesh(0xe0705a), { n: 8, m: 8 }); }
  for (let i = 0; i < 26; i++) { const x = -5.6 + 4.6 * seed(i + 40), z = 0.9 + 0.7 * seed(i + 70); const c = cyl(p, 0.04, 0.055, 0.2 + 0.25 * seed(i), flesh(i % 2 ? 0xd9a090 : 0x9a8a6a), x, 0.12, z, 8); c.rotation.z = H * (0.7 + 0.6 * seed(i + 3)); }
  return { boat: [2.9, Y + 1.0, 0.6], rope: [0.6, Y - 1.2, 0.5], net: [-3.0, 1.7, 0.6], caught: [-2.4, 1.0, 0.6], turtle: [-1.25, 1.65, 0.6], bottom: [-4.9, 0.15, 1.3], surface: [-4.0, Y, 1.7] };
}
const mix = (a, b, t) => a + (b - a) * t;

// 덩굴 식물이 덮은 하천 가
export function vineLeaf(c = 0x6fae3c) { const s = new THREE.Shape(); s.moveTo(0, -0.5); s.quadraticCurveTo(0.22, -0.66, 0.55, -0.34); s.lineTo(0.34, -0.14); s.lineTo(0.62, 0.2); s.lineTo(0.22, 0.2); s.lineTo(0, 0.62); s.lineTo(-0.22, 0.2); s.lineTo(-0.62, 0.2); s.lineTo(-0.34, -0.14); s.lineTo(-0.55, -0.34); s.quadraticCurveTo(-0.22, -0.66, 0, -0.5); return new THREE.ShapeGeometry(s); }
export function scatterLeaves(p, list, colors) { const geo = vineLeaf(), im = new THREE.InstancedMesh(geo, matte(0xffffff, { side: THREE.DoubleSide }), list.length), o = new THREE.Object3D(), c = new THREE.Color(); list.forEach(([x, y, z, s], i) => { o.position.set(x, y, z); o.rotation.set(-H + (seed(i) - 0.3) * 1.3, (seed(i + 5) - 0.5) * 1.0, seed(i + 9) * 6.28); o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(colors[Math.floor(seed(i + 13) * colors.length)])); }); p.add(im); return im; }
export function invadedRiver(p) {
  const river = z => 0.5 * sin(z * 0.55);
  const h = (x, z) => { const d = abs(x - river(z)); return -0.45 + 0.85 * ss(1.1, 2.1, d) + 0.1 * fbm(x, z); };
  land(p, { w: 12, d: 8, n: 220, h, base: -0.9, water: () => -0.12, wcolor: (x, z) => C(0x4f9fc4).lerp(C(0x7cc0dc), 0.5 + 2 * fbm(x * 2, z * 0.7)), color: (x, z, y) => y < 0.15 ? C(0xbfae86) : C(0x8fb566).lerp(C(0x739c4c), 0.5 + 2 * fbm(x * 2, z * 2)) });
  const L = [];
  const mounds = [[-4.6, -2.4, 1.7, 1.9], [-3.0, -0.8, 1.4, 1.2], [-4.4, 1.0, 1.7, 1.5], [-2.6, 2.4, 1.2, 0.8], [-5.2, 3.0, 1.2, 1.0], [-2.4, -2.9, 1.1, 0.9], [-1.4, 0.4, 0.8, 0.45], [-1.5, -1.9, 0.8, 0.5]];
  mounds.forEach(([x, z, r, ht], k) => { ball(p, x, 0.3, z, r * 0.82, ht * 0.82, r * 0.78, matte(0x4f7f2c)); for (let i = 0; i < 340 * r; i++) { const a = i * 2.4, q = sqrt((i + 0.5) / (340 * r)), dx = r * q * cos(a), dz = r * 0.95 * q * sin(a); L.push([x + dx, max(0.36, 0.3 + ht * sqrt(max(0, 1 - q * q * 0.95))) + 0.1 * seed(i + k), z + dz, 0.2 + 0.1 * seed(i * 3 + k)]); } });
  for (let i = 0; i < 900; i++) { const z = -3.9 + 7.8 * seed(i + 1), x = river(z) - 1.0 - 4.6 * seed(i + 2000); L.push([x, max(h(x, z), -0.08) + 0.08 + 0.1 * seed(i), z, 0.18 + 0.12 * seed(i + 7)]); }
  scatterLeaves(p, L, [0x6fae3c, 0x83bd4a, 0x5c9a33, 0x97c95a]);
  for (const [x, z] of [[-4.8, -2.6], [-3.4, -3.2]]) { cyl(p, 0.09, 0.13, 2.9, matte(0x8a7a68), x, 1.6, z, 8); for (const k of [-1, 1, 0.5]) line(p, [x, 2.5 + 0.2 * k, z], [x + k * 0.8, 3.1 + 0.25 * abs(k), z], matte(0x8a7a68), 0.045); }
  for (const [x, z] of [[-4.8, -2.6], [-3.4, -3.2]]) { const V0 = N(60, i => { const t = i / 59, a = t * 14; return [x + 0.15 * cos(a), 1.2 + 1.55 * t, z + 0.15 * sin(a)]; }); tube(p, V0, 0.028, matte(0x4f7a2a), { n: 240 }); scatterLeaves(p, V0.filter((_, i) => i % 3 === 0).map(([a, b, c]) => [a, b, c + 0.03, 0.15]), [0x6fae3c, 0x83bd4a]); }
  for (let i = 0; i < 190; i++) { const z = -3.8 + 7.6 * seed(i + 90), x = river(z) + 1.55 + 4.1 * seed(i + 190); const y = h(x, z); if (i % 5 === 0) roundTree(p, x + 0.6, y - 0.05, z, 0.7 + 0.5 * seed(i), i % 10 === 0); else if (i % 2) { line(p, [x, y, z], [x, y + 0.26, z], matte(0x5f8d42), 0.014); ball(p, x, y + 0.3, z, 0.07, 0.05, 0.07, matte([0xf7f2e4, 0xf2c22e, 0xc77ab4, 0xf4f1ea][i % 4])); } else for (let k = 0; k < 4; k++) line(p, [x, y, z], [x + 0.12 * (k - 1.5), y + 0.2 + 0.12 * seed(i + k), z + 0.05 * k], matte(0x6f9c3c), 0.012); }
  for (let i = 0; i < 34; i++) { const z = -3.8 + 7.6 * seed(i + 300), k = i % 2 ? 1 : -1; if (k > 0) pebble(p, river(z) + 1.45 * k, h(river(z) + 1.45 * k, z) + 0.02, z, 0.09 + 0.08 * seed(i)); }
  return { vine: [-4.4, 1.9, 1.0], covered: [-2.6, 1.0, 2.4], dead: [-4.8, 3.1, -2.6], river: [river(2.5), -0.1, 2.5], other: [3.4, 0.6, 1.5] };
}

// 온실 생태 정원(여는 그림)
export function frog(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const gr = 0x5fae34;
  coat2(g, join(0.16, ell([0, 0.32, -0.05], [0.42, 0.3, 0.5]), ell([0, 0.5, 0.33], [0.34, 0.22, 0.28])), [-0.6, -0.05, -0.7], [0.6, 0.9, 0.75], gr);
  for (const k of [-1, 1]) { coat2(g, join(0.1, chain([[k * 0.3, 0.3, -0.25, 0.17], [k * 0.66, 0.34, 0.04, 0.13], [k * 0.52, 0.1, -0.4, 0.09], [k * 0.72, 0.05, -0.05, 0.055]], 0.06)), [k * 0.55 - 0.55, -0.1, -0.8], [k * 0.55 + 0.55, 0.7, 0.45], gr); pipe(g, [[k * 0.25, 0.3, 0.28], [k * 0.38, 0.06, 0.45]], 0.07, flesh(gr), { n: 6, m: 10 }); for (const a of [-0.4, 0, 0.4]) line(g, [k * 0.38, 0.05, 0.45], [k * 0.38 + 0.17 * sin(a + k * 0.3), 0.03, 0.45 + 0.17 * cos(a)], flesh(gr), 0.028); ball(g, k * 0.19, 0.68, 0.36, 0.13, 0.13, 0.13, flesh(gr)); ball(g, k * 0.21, 0.7, 0.45, 0.085, 0.085, 0.05, flesh(0xf2c22e)); ball(g, k * 0.215, 0.7, 0.495, 0.045, 0.035, 0.02, flesh(0x151515)); }
  tube(g, [[-0.25, 0.47, 0.54], [0, 0.44, 0.63], [0.25, 0.47, 0.54]], 0.013, matte(0x2f5a1c)); ball(g, 0, 0.34, 0.3, 0.27, 0.16, 0.24, matte(0xe8efc0));
}
const coat2 = (p, f, lo, hi, c) => blob(p, f, lo, hi, 0.03, flesh(c));
export function dragonfly(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0.35, turn, 0);
  ball(g, 0, 0, 0, 0.26, 0.17, 0.17, flesh(0xc4452c)); pipe(g, [[-0.15, 0, 0], [-0.75, 0.02, 0], [-1.35, 0.0, 0]], u => 0.085 - 0.04 * u, flesh(0xd2483a), { n: 20, m: 10 }); for (let i = 1; i < 7; i++) torus(g, 0.082 - i * 0.005, 0.014, flesh(0x7a2418), -0.2 - i * 0.165, 0.01, 0).rotation.y = H;
  ball(g, 0.3, 0.02, 0, 0.13, 0.12, 0.14, flesh(0x8a3a20)); for (const k of [-1, 1]) ball(g, 0.34, 0.07, k * 0.09, 0.1, 0.1, 0.1, flesh(0x5a1f14, { clearcoat: 1 }));
  for (const [x0, sw] of [[0.08, 0.25], [-0.16, -0.2]]) for (const k of [-1, 1]) { const w = hush(mesh(g, new THREE.CircleGeometry(0.5, 40), soft(0xcfe6f2, 0.55), x0 + sw * 0.55, 0.1, k * 0.68)); w.scale.set(0.36, 1.45, 1); w.rotation.set(H, 0, k * sw); tube(g, [[x0, 0.11, k * 0.08], [x0 + sw * 0.7, 0.11, k * 0.8], [x0 + sw * 1.2, 0.11, k * 1.38]], 0.011, matte(0x6a5a4a)); }
}
export function fern(p, x, y, z, s = 1, q = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const leaves = [];
  for (let i = 0; i < 9; i++) { const a = T2 * i / 9 + q, L = 1.25 + 0.45 * seed(i + q), H0 = 1.1 + 0.6 * seed(i + 7 + q); const at = u => [L * u * cos(a), H0 * sin(PI * 0.72 * u), L * u * sin(a)]; pipe(g, N(8, j => at(j / 7)), u => 0.03 * (1 - 0.7 * u), matte(0x5f8a2c), { n: 20, m: 6 });
    for (let j = 1; j < 17; j++) { const u = j / 17, [px, py, pz] = at(u), w = 0.34 * (1 - u * 0.75); for (const k of [-1, 1]) { const m = ball(g, px - k * sin(a) * w * 0.5 + cos(a) * 0.04, py + 0.02, pz + k * cos(a) * w * 0.5 + sin(a) * 0.04, w * 0.52, 0.016, 0.055, matte([0x4f9a34, 0x62ac3c, 0x3f8a2e][i % 3])); m.rotation.y = -(a + k * 1.25); m.rotation.x = k * 0.25; } } }
}
export function lilyPad(p, x, y, z, r, a = 0) { const s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, r, 0.3 + a, T2 - 0.1 + a, false); s.closePath(); const m = mesh(p, new THREE.ShapeGeometry(s, 36), matte(0x4f9a44, { side: THREE.DoubleSide }), x, y, z); m.rotation.x = -H; }
