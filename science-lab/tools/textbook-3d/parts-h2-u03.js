// 고1 통합과학2 3단원 「과학과 미래 사회」 3D 부품(1): 병원체(세균·바이러스), 진단 도구, 하수 시료, 백신.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { N, cl, ss, mix, fbm, noise } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { blob, cap, ell, join, pipe, flesh, vflesh } from './parts-s51-u04.js';
import { taper, lumpy } from './parts-h1-u01.js';
import { person } from './parts-s62-u04.js';

const { sin, cos, sqrt, abs, max, min, hypot, atan2, floor, PI } = Math, H = PI / 2, GA = 2.39996;
const V = a => new THREE.Vector3(...a), C = c => new THREE.Color(c);
const quiet = m => { m.userData.noShadow = true; return m; };
const od = (m, n) => { m.renderOrder = n; return m; };
const aim = (m, a, b) => { m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(b).sub(V(a)).normalize()); return m; };
export const clear = (c, o, x = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, transparent: true, opacity: o, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide, ...x });
export function hairs(p, n, at, mat, r = 0.008) {
  const geo = new THREE.CylinderGeometry(r * 0.45, r, 1, 6); geo.translate(0, 0.5, 0);
  const im = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const { p: q, d, len } = at(i); o.position.set(...q); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(d).normalize()); o.scale.set(1, len, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
  p.add(im); return im;
}

// ── 세균 1: 막대 모양. 겉의 잔털과 긴 편모
const capPoint = (i, n, half, R) => {
  const u = (i + 0.5) / n, a = i * GA, total = 2 * half + 2 * R, x0 = -half - R + u * total, over = abs(x0) - half;
  if (over <= 0) return { p: [x0, R * cos(a), R * sin(a)], d: [0, cos(a), sin(a)] };
  const k = cl(over / R), s = sqrt(1 - k * k), x = (x0 < 0 ? -1 : 1) * (half + k * R);
  return { p: [x, R * s * cos(a), R * s * sin(a)], d: [(x0 < 0 ? -1 : 1) * k, s * cos(a), s * sin(a)] };
};
const skinNoise = (x, y, z) => 0.022 * fbm(x * 3.1 + z * 2, y * 3.4) + 0.012 * fbm(y * 8 + x, z * 8);
const germColor = (a, b) => { const c1 = C(a), c2 = C(b); return (x, y, z) => c1.clone().lerp(c2, cl(0.5 + 2.2 * fbm(x * 1.6 + z, y * 2.2 - z))).getHex(); };
export function rodGerm(p, x, y, z) {
  const g = grp(p, x, y, z), half = 1.15, R = 0.66, f0 = cap([-half, 0, 0], [half, 0, 0], R);
  blob(g, (a, b, c) => f0(a, b, c) - skinNoise(a, b, c), [-1.9, -0.75, -0.75], [1.9, 0.75, 0.75], 0.028, vflesh({ roughness: 0.56, clearcoat: 0.3 }), germColor(0x6fae3f, 0x9ccb52));
  hairs(g, 420, i => { const q = capPoint(i, 420, half, R - 0.015); return { p: q.p, d: [q.d[0] + 0.35 * (seed(i) - 0.5), q.d[1] + 0.35 * (seed(i + 9) - 0.5), q.d[2] + 0.35 * (seed(i + 5) - 0.5)], len: 0.14 + 0.13 * seed(i + 3) }; }, matte(0xb4d67e), 0.011);
  const fm = matte(0x55933a, { roughness: 0.6 });
  [[0.16, 0.06, 3.0, 0], [-0.12, 0.26, 3.4, 1.9], [-0.2, -0.2, 2.7, 3.7]].forEach(([oy, oz, len, ph]) => { const pts = N(30, k => { const t = k / 29, w = ss(0, 0.16, t); return [-(half + R - 0.05) - t * len, oy * (1 + t * 2.6) + 0.27 * sin(t * 11 + ph) * w, oz * (1 + t) + 0.2 * cos(t * 11 + ph) * w]; }); taper(g, pts, t => 0.05 * (1 - 0.55 * t), fm, { seg: 110, around: 10 }); });
  return { body: [x, y + R, z], wall: [x + 0.9, y - R * 0.95, z + 0.2], flagellum: [x - 3.6, y + 0.15, z], pili: [x + 0.5, y + R + 0.16, z] };
}
// ── 세균 1-단면: 앞 반을 자른 막대균. 세포벽·세포막·세포질·핵산·플라스미드
export function rodGermCut(p, x, y, z) {
  const g = grp(p, x, y, z), half = 1.2, f = r => cap([-half, 0, 0], [half, 0, 0], r), lo = [-2.0, -0.8, -0.8], hi = [2.0, 0.8, 0.1];
  const wall = f(0.7), wallIn = f(0.6), mem = f(0.6), memIn = f(0.545), cyt = f(0.545);
  blob(g, (a, b, c) => max(wall(a, b, c) - skinNoise(a, b, c), -wallIn(a, b, c), c), lo, hi, 0.022, vflesh({ roughness: 0.55, clearcoat: 0.3 }), (a, b, c) => c > -0.014 ? 0x4f8a34 : germColor(0x6fae3f, 0x96c64e)(a, b, c));
  blob(g, (a, b, c) => max(mem(a, b, c), -memIn(a, b, c), c + 0.01), lo, hi, 0.018, vflesh({ roughness: 0.5 }), () => 0xf1d35e);
  blob(g, (a, b, c) => max(cyt(a, b, c), c + 0.14), lo, hi, 0.022, vflesh({ roughness: 0.7, clearcoat: 0.1 }), (a, b, c) => C(0xd3e79a).lerp(C(0xbdd978), cl(0.5 + 2.4 * fbm(a * 4, b * 4))).getHex());
  N(230, i => { const u = seed(i * 1.3 + 4) * 2 - 1, w = seed(i * 2.9 + 1) * 2 - 1, a = u * (half + 0.42), b = w * 0.47; if (cap([-half, 0, 0], [half, 0, 0], 0.49)(a, b, 0) > 0) return; const q = ball(g, a, b, -0.13, 0.027, 0.027, 0.027, matte(i % 3 ? 0x8aad45 : 0x6f9538)); q.userData.noShadow = true; });
  const loop = N(46, i => { const t = i / 46 * 2 * PI; return V([0.86 * cos(t) + 0.2 * sin(t * 5 + 1) + 0.12 * (seed(i + 40) - 0.5), 0.26 * sin(t) + 0.13 * sin(t * 7) + 0.14 * (seed(i + 70) - 0.5), -0.075 + 0.07 * sin(t * 9 + 2)]); });
  mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loop, true), 600, 0.027, 10, true), paint(0xd8563a, { roughness: 0.4 }));
  for (const [a, b] of [[1.25, 0.2], [-1.28, -0.17]]) torus(g, 0.11, 0.022, paint(0xb5388a), a, b, -0.1);
  hairs(g, 240, i => { const q = capPoint(i, 240, half, 0.685); const s = q.p[2] > 0 ? -1 : 1; return { p: [q.p[0], q.p[1], q.p[2] * s - 0.03], d: [q.d[0] + 0.3 * (seed(i) - 0.5), q.d[1] + 0.3 * (seed(i + 9) - 0.5), q.d[2] * s - 0.1], len: 0.12 + 0.12 * seed(i + 3) }; }, matte(0xb4d67e), 0.011);
  const fm = matte(0x55933a, { roughness: 0.6 });
  [[0.14, -0.12, 2.3, 0.4], [-0.16, -0.2, 2.6, 2.6]].forEach(([oy, oz, len, ph]) => { const pts = N(26, k => { const t = k / 25, w = ss(0, 0.18, t); return [-(half + 0.66) - t * len, oy * (1 + t * 2.4) + 0.24 * sin(t * 10 + ph) * w, oz - 0.1 * t + 0.1 * cos(t * 10 + ph) * w]; }); taper(g, pts, t => 0.046 * (1 - 0.55 * t), fm, { seg: 90, around: 10 }); });
  return { wall: [x + 0.6, y + 0.66, z], membrane: [x + 0.9, y - 0.57, z], cytoplasm: [x + 1.35, y - 0.25, z - 0.14], dna: [x - 0.45, y + 0.2, z], plasmid: [x + 1.25, y + 0.2, z - 0.1], flagellum: [x - 3.3, y + 0.2, z] };
}
// ── 세균 2: 공 모양이 무리 지은 것. 둘로 갈라지는 세포도 있다
export function cocci(p, x, y, z) {
  const g = grp(p, x, y, z), cols = [0x8fbf42, 0xa3c94c, 0x7fb040, 0xb3d25a];
  const one = (q, r, c, i) => { const m = lumpy(g, q[0], q[1], q[2], r, flesh(c, { roughness: 0.55, clearcoat: 0.3 }), { amp: 0.022, f: 5, seg: 96 }); m.rotation.set(i * 1.3, i * 2.1, 0); for (let k = 0; k < 60; k++) { const yy = 1 - 2 * (k + 0.5) / 60, rr = sqrt(1 - yy * yy), a = k * GA + i; quiet(ball(g, q[0] + r * rr * cos(a), q[1] + r * yy, q[2] + r * rr * sin(a), 0.022, 0.022, 0.022, matte(k % 2 ? 0xc3dc7a : 0x6f9c36))); } };
  const R = 0.5;
  [[-1.15, 0.5, 0.05], [-0.28, 0.5, 0.42], [0.62, 0.5, 0.18], [-0.72, 0.5, -0.66], [0.22, 0.5, -0.56], [1.12, 0.5, -0.62], [-0.55, 1.24, -0.04], [0.3, 1.27, -0.06], [-0.12, 1.22, -0.72], [0.82, 1.18, -0.16], [-0.1, 1.95, -0.3], [-1.45, 0.5, -0.82], [0.55, 0.5, 1.0]].forEach((q, i) => one(q, R * (0.93 + 0.13 * seed(i + 2)), cols[i % 4], i));
  const two = (a, b, r) => { const f = join(0.09, ell(a, [r, r, r]), ell(b, [r, r, r])), lo = [0, 1, 2].map(i => min(a[i], b[i]) - r - 0.1), hi = [0, 1, 2].map(i => max(a[i], b[i]) + r + 0.1); blob(g, (u, v, w) => f(u, v, w) - 0.009 * fbm(u * 9 + w * 3, v * 9), lo, hi, 0.026, flesh(0x9cc74a, { roughness: 0.55, clearcoat: 0.3 })); };
  two([1.5, 0.45, 0.62], [2.14, 0.45, 0.82], 0.44); two([-2.05, 0.43, 0.5], [-1.62, 0.43, 0.98], 0.42);
  return { cell: [x - 0.1, y + 2.38, z - 0.3], dividing: [x + 1.85, y + 0.9, z + 0.75], cluster: [x + 0.3, y + 0.5, z + 0.6] };
}
// ── 세균 3: 나선 모양. 양 끝에 편모 다발
export function spiral(p, x, y, z) {
  const g = grp(p, x, y, z), L = 4.2, A = 0.42, turns = 2.6;
  const at = t => [-L / 2 + t * L, A * cos(t * turns * 2 * PI), A * sin(t * turns * 2 * PI)];
  const pts = N(90, i => at(i / 89)), r = t => 0.3 * min(1, 0.34 + 0.66 * sqrt(max(0, min(t, 1 - t)) / 0.09)) * (1 + 0.035 * sin(t * 95) + 0.03 * sin(t * 41 + 1));
  pipe(g, pts, r, flesh(0x6aae48, { roughness: 0.52, clearcoat: 0.35 }), { n: 420, m: 34 });
  const fm = matte(0x4c8a34);
  for (const end of [0, 1]) { const o = at(end), s = end ? 1 : -1; for (let k = 0; k < 4; k++) { const ph = k * 1.6 + end, dy = (k - 1.5) * 0.3, len = 1.25 + 0.35 * seed(k + end * 5); taper(g, N(20, i => { const t = i / 19, w = ss(0, 0.2, t); return [o[0] + s * t * len, o[1] + dy * t * 1.5 + 0.16 * sin(t * 12 + ph) * w, o[2] + 0.14 * cos(t * 12 + ph) * w]; }), t => 0.034 * (1 - 0.6 * t), fm, { seg: 70, around: 8 }); } }
  return { body: [x + at(0.385)[0], y + A + 0.3, z], flagellum: [x + L / 2 + 1.2, y + 0.4, z], end: [x - L / 2, y + A, z] };
}

// ── 바이러스: 가시(돌기) 하나
const SKINV = 0x86336f, SPIKE = 0xe8999a;
export function spike(g, d, R, k = 1, q = 0) {
  const u = V(d).normalize(), A = u.clone().multiplyScalar(R * 0.97).toArray(), B = u.clone().multiplyScalar(R + 0.27 * k).toArray();
  taper(g, [A, u.clone().multiplyScalar(R + 0.13 * k).toArray(), B], t => (0.026 + 0.022 * t) * k, matte(0xd7848d, { roughness: 0.55 }), { seg: 6, around: 10 });
  const h = grp(g, ...B); aim(h, [0, 0, 0], u.toArray()); N(3, i => { const a = i * 2.094 + q; ball(h, 0.05 * cos(a) * k, 0.04 * k, 0.05 * sin(a) * k, 0.064 * k, 0.082 * k, 0.064 * k, flesh(SPIKE, { roughness: 0.5 })); });
}
export function virusSpike(p, x, y, z, R = 1.15) {
  const g = grp(p, x, y, z);
  lumpy(g, 0, 0, 0, R, flesh(SKINV, { roughness: 0.6, clearcoat: 0.25 }), { amp: 0.022, f: 6 });
  const M = 62; N(M, i => { const yy = 1 - 2 * (i + 0.5) / M, rr = sqrt(1 - yy * yy), a = i * GA; spike(g, [rr * cos(a), yy, rr * sin(a)], R, 1, i); });
  N(260, i => { const yy = 1 - 2 * (i + 0.5) / 260, rr = sqrt(1 - yy * yy), a = i * GA + 1.3; ball(g, rr * cos(a) * R * 1.01, yy * R * 1.01, rr * sin(a) * R * 1.01, 0.034, 0.034, 0.034, matte(i % 4 ? 0xb4649c : 0xd6a2c2)); });
  return { body: [x, y, z + R], spike: [x + R + 0.3, y, z], top: [x, y + R + 0.3, z] };
}
// 반 자른 바이러스: 바깥 단백질 껍질(낱낱의 단백질이 모인 것)과 안의 유전 물질
export function virusCut(p, x, y, z) {
  const g = grp(p, x, y, z), R = 1.28, Ri = 0.96, cells = 26;
  const unit = (a, b) => { const t = atan2(b, a) / (2 * PI) * cells; return t - floor(t); };
  blob(g, (a, b, c) => { const d = hypot(a, b, c), bump = 0.03 * sin(a * 13) * sin(b * 13) * sin(c * 13 + 1) + 0.012 * fbm(a * 7 + c, b * 7); const front = c > -0.05 ? 0.03 * (abs(unit(a, b) - 0.5) - 0.25) : 0; return max(d - R - bump + front, Ri - d - front, c); }, [-1.4, -1.4, -1.4], [1.4, 1.4, 0.08], 0.022, vflesh({ roughness: 0.55, clearcoat: 0.3 }), (a, b, c) => { const d = hypot(a, b, c); if (c > -0.025) { const k = unit(a, b); return k < 0.1 || k > 0.9 ? 0x8e3d74 : d > (R + Ri) / 2 ? 0xc96ba8 : 0xe3a0ca; } return d < (R + Ri) / 2 ? 0x6b2959 : SKINV; });
  mesh(g, new THREE.SphereGeometry(Ri + 0.01, 96, 48, 0, 2 * PI, 0, PI), matte(0x5c2450, { side: THREE.BackSide }), 0, 0, 0).geometry.scale(1, 1, 1);
  const clip = new THREE.SphereGeometry(Ri - 0.005, 96, 48, PI, PI); mesh(g, clip, matte(0x6e2c5e, { side: THREE.DoubleSide, roughness: 0.9 }));
  g.children[g.children.length - 2].visible = false;
  const pts = N(70, i => { const t = i / 69, a = t * 31, b = t * 13.5 + 0.6, r = 0.3 + 0.36 * abs(sin(t * 17)); return V([r * cos(a) * sin(b) * 1.02, r * cos(b) * 1.05, -0.1 + 0.3 * r * sin(a) * sin(b)]); });
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  mesh(g, new THREE.TubeGeometry(curve, 900, 0.038, 12, false), paint(0xf09a2c, { roughness: 0.38 }));
  N(150, i => { const q = curve.getPointAt(i / 149); ball(g, q.x, q.y, q.z, 0.056, 0.056, 0.056, flesh(0xf6bb55, { roughness: 0.5 })); });
  const M = 62; N(M, i => { const yy = 1 - 2 * (i + 0.5) / M, rr = sqrt(1 - yy * yy), a = i * GA, d = [rr * cos(a), yy, rr * sin(a)]; if (d[2] < 0.02) spike(g, d, R, 1, i); });
  N(16, i => { const a = i / 16 * 2 * PI + 0.18; spike(g, [cos(a), sin(a), -0.07], R, 1, i); });
  return { spike: [x + (R + 0.3) * cos(0.575), y + (R + 0.3) * sin(0.575), z - 0.1], shell: [x - (R + Ri) / 2 * 0.72, y - (R + Ri) / 2 * 0.7, z], genome: [x + 0.1, y + 0.1, z + 0.15], inside: [x + 0.55, y - 0.45, z - 0.2] };
}
// ── 바이러스: 정이십면체 머리와 꼬리(세균을 감염시키는 바이러스)
export function phage(p, x, z) {
  const g = grp(p, x, 0, z), hy = 3.75, R = 1.0;
  const head = grp(g, 0, hy, 0), base = new THREE.IcosahedronGeometry(R, 0), pa = base.attributes.position, verts = N(pa.count, i => V([pa.getX(i), pa.getY(i), pa.getZ(i)]));
  let top = verts[0]; verts.forEach(v => { if (v.y > top.y) top = v; });
  const q = new THREE.Quaternion().setFromUnitVectors(top.clone().normalize(), new THREE.Vector3(0, 1, 0));
  const S = v => v.clone().applyQuaternion(q).multiply(new THREE.Vector3(1, 1.18, 1));
  const W = verts.map(S), tri = new THREE.BufferGeometry().setFromPoints(W); tri.computeVertexNormals();
  mesh(head, tri, flesh(0x9c2f66, { roughness: 0.5, flatShading: true }));
  const bump = flesh(0xb8427c, { roughness: 0.5 }), edge = flesh(0xd36a9a, { roughness: 0.45 }), seen = new Set();
  for (let f = 0; f < W.length; f += 3) {
    const [a, b, c] = [W[f], W[f + 1], W[f + 2]], n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(), m = 6;
    for (let i = 1; i < m; i++) for (let j = 1; j < m - i; j++) { const u = i / m, v = j / m, pt = a.clone().multiplyScalar(1 - u - v).addScaledVector(b, u).addScaledVector(c, v); const s = ball(head, pt.x, pt.y, pt.z, 0.082, 0.042, 0.082, bump); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); }
    for (const [s, t] of [[a, b], [b, c], [c, a]]) { const key = [s, t].map(v => v.toArray().map(k => k.toFixed(2)).join()).sort().join(); if (seen.has(key)) continue; seen.add(key); line(head, s.toArray(), t.toArray(), edge, 0.046); N(5, i => { const pt = s.clone().lerp(t, (i + 0.5) / 5); ball(head, pt.x, pt.y, pt.z, 0.066, 0.066, 0.066, edge); }); }
  }
  for (const v of W) ball(head, v.x, v.y, v.z, 0.09, 0.09, 0.09, edge);
  const bottom = hy - 1.18 * R;
  const dark = flesh(0x6f2456, { roughness: 0.5 }), mid = flesh(0x8d3170, { roughness: 0.48 });
  cyl(g, 0.17, 0.17, 0.3, dark, 0, bottom - 0.02, 0, 24); cyl(g, 0.34, 0.34, 0.09, mid, 0, bottom - 0.17, 0, 32);
  N(10, i => { const a = i / 10 * 2 * PI; tube(g, [[0.3 * cos(a), bottom - 0.17, 0.3 * sin(a)], [0.46 * cos(a), bottom - 0.3, 0.46 * sin(a)], [0.5 * cos(a), bottom - 0.46, 0.5 * sin(a)]], 0.014, dark); });
  const y1 = 1.02, y2 = bottom - 0.24, n = 13;
  cyl(g, 0.17, 0.17, y2 - y1, dark, 0, (y1 + y2) / 2, 0, 32);
  N(n, i => { const yy = y1 + (i + 0.5) * (y2 - y1) / n; N(12, k => { const a = k / 12 * 2 * PI + i * 0.26, s = ball(g, 0.21 * cos(a), yy, 0.21 * sin(a), 0.085, 0.056, 0.085, i % 2 ? mid : flesh(0xa13c80, { roughness: 0.48 })); s.rotation.y = -a; }); });
  cyl(g, 0.56, 0.5, 0.17, mid, 0, 0.93, 0, 6); cyl(g, 0.3, 0.36, 0.1, dark, 0, 1.06, 0, 6);
  N(6, i => { const a = i / 3 * PI; taper(g, [[0.4 * cos(a), 0.86, 0.4 * sin(a)], [0.42 * cos(a), 0.62, 0.42 * sin(a)]], t => 0.06 * (1 - 0.85 * t), dark, { seg: 8, around: 8 }); });
  const leg = flesh(0xcf5b7e, { roughness: 0.5 });
  N(6, i => { const a = i / 3 * PI + PI / 6, c = cos(a), s = sin(a); taper(g, [[0.46 * c, 0.95, 0.46 * s], [0.95 * c, 1.24, 0.95 * s], [1.48 * c, 1.5, 1.48 * s]], () => 0.052, leg, { seg: 26, around: 10 }); ball(g, 1.48 * c, 1.5, 1.48 * s, 0.085, 0.085, 0.085, mid); taper(g, [[1.48 * c, 1.5, 1.48 * s], [1.74 * c, 0.85, 1.74 * s], [1.86 * c, 0.1, 1.86 * s]], t => 0.05 - 0.018 * t, leg, { seg: 26, around: 10 }); ball(g, 1.87 * c, 0.05, 1.87 * s, 0.055, 0.055, 0.055, leg); });
  return { head: [x + 0.55, hy + 0.55, z + 0.6], collar: [x + 0.36, bottom - 0.17, z + 0.1], tail: [x + 0.3, (y1 + y2) / 2, z], plate: [x + 0.55, 0.93, z + 0.2], fiber: [x + 1.28, 1.5, z + 0.74] };
}
// ── 바이러스: 막대 모양(담배 모자이크 바이러스 꼴). 단백질이 나선으로 쌓이고 끝에 유전 물질이 보인다
export function rodVirus(p, x, y, z) {
  const g = grp(p, x, y, z), inner = grp(g, 0, 0, 0); inner.rotation.z = -H;
  const per = 14.3, pitch = 0.21, turns = 17, R = 0.6, n = floor(per * turns), y0 = -pitch * turns / 2;
  const geo = new THREE.SphereGeometry(1, 24, 16), mats = [0xa93a78, 0xb84884, 0x99326c].map(c => flesh(c, { roughness: 0.5, clearcoat: 0.3 }));
  N(n, i => { const a = i / per * 2 * PI, h = y0 + i / per * pitch; if (i > n - per * 2.2 && seed(i) < (i - (n - per * 2.2)) / (per * 2.4)) return; const m = mesh(inner, geo, mats[i % 3], 0.44 * cos(a), h, 0.44 * sin(a)); m.scale.set(0.245, 0.112, 0.128); m.rotation.y = -a; });
  cyl(inner, 0.2, 0.2, pitch * (turns - 1.6), matte(0x4a1d40), 0, y0 + pitch * (turns - 1.6) / 2, 0, 32);
  const rna = N(220, i => { const t = i / 219, h = -y0 - 1.0 + t * 2.0, a = (h - y0) / pitch * 2 * PI + 0.3, r = 0.36 + 0.02 * t; return V([r * cos(a), h, r * sin(a)]); });
  mesh(inner, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rna), 700, 0.042, 12, false), paint(0xf09a2c, { roughness: 0.38 }));
  const rc = new THREE.CatmullRomCurve3(rna); N(120, i => { const q = rc.getPointAt(i / 119); ball(inner, q.x, q.y, q.z, 0.064, 0.064, 0.064, flesh(0xf6bb55, { roughness: 0.5 })); });
  return { coat: [x - 0.3, y + R, z], genome: [x - y0 + 0.78, y + 0.34, z + 0.1], end: [x + y0, y, z + 0.5] };
}

// ── 항원 검사 키트. lines: 'c', 'ct', 't', ''
const roundRect = (w, l, r) => { const s = new THREE.Shape(), x = w / 2, y = l / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return s; };
export function slab(p, w, l, h, r, mat, x, y, z, bev = 0.04, hole = null) {
  const s = roundRect(w - 2 * bev, l - 2 * bev, r); if (hole) s.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(s, { depth: h - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 5, curveSegments: 40 }); geo.rotateX(-H); geo.translate(0, bev, 0);
  return mesh(p, geo, mat, x, y, z);
}
export function antigenKit(p, x, z, lines = 'c') {
  const g = grp(p, x, 0, z), white = paint(0xf4f5f2, { roughness: 0.3 }), T = 0.34;
  slab(g, 1.36, 4.1, T, 0.46, white, 0, 0, 0, 0.09);
  line(g, [-0.62, 0.17, -1.55], [-0.62, 0.17, 1.55], matte(0xcfd3cf), 0.008); line(g, [0.62, 0.17, -1.55], [0.62, 0.17, 1.55], matte(0xcfd3cf), 0.008);
  const wz = -0.55, hole = new THREE.Path(); hole.absellipse(0, 0, 0.01, 0.01, 0, 2 * PI);
  const frame = roundRect(0.82, 1.82, 0.16), inner = roundRect(0.52, 1.52, 0.07); frame.holes.push(inner);
  const fg = new THREE.ExtrudeGeometry(frame, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.022, bevelSegments: 3, curveSegments: 24 }); fg.rotateX(-H); mesh(g, fg, paint(0xe4e7e3, { roughness: 0.34 }), 0, T, wz);
  box(g, 0.56, 0.012, 1.56, matte(0xfffdf8, { roughness: 0.92 }), 0, T + 0.004, wz, 0.003);
  box(g, 0.56, 0.008, 0.1, matte(0xf1ece2), 0, T + 0.008, wz + 0.68, 0.001);
  const ink = matte(0xb0275a, { roughness: 0.8 }), cz = wz - 0.33, tz = wz + 0.22;
  if (lines.includes('c')) box(g, 0.52, 0.012, 0.085, ink, 0, T + 0.012, cz, 0.002);
  if (lines.includes('t')) box(g, 0.52, 0.012, 0.085, ink, 0, T + 0.012, tz, 0.002);
  const well = grp(g, 0, T - 0.02, 1.2);
  lathe(well, [[0.34, 0], [0.42, 0.02], [0.44, 0.1], [0.4, 0.14], [0.34, 0.12], [0.24, 0.05], [0.17, 0.035]], white, 0, 0, 0, 64).scale.set(1, 1, 1.18);
  const disc = cyl(well, 0.19, 0.19, 0.02, matte(0xe9e3d4, { roughness: 1 }), 0, 0.035, 0, 48); disc.scale.z = 1.18;
  for (let i = 0; i < 4; i++) box(g, 0.66, 0.02, 0.035, matte(0xd7dbd7), 0, T + 0.002, 1.74 + i * 0.07, 0.006);
  return { cLine: [x + 0.42, T, z + cz], tLine: [x + 0.42, T, z + tz], cLeft: [x - 0.42, T, z + cz], tLeft: [x - 0.42, T, z + tz], window: [x, T + 0.05, z + wz - 0.92], well: [x, T + 0.12, z + 1.2], end: [x, T, z - 2.05] };
}
// 검사액 통(눌러서 떨어뜨리는 관)
export function extractTube(p, x, y, z, { level = 0.65, tilt = 0, cap: capped = true, inverted = false } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = tilt;
  od(lathe(g, [[0, 0.02], [0.17, 0.03], [0.24, 0.14], [0.27, 0.4], [0.27, 1.5], [0.31, 1.53], [0.31, 1.62]], clear(0xdbeaf2, 0.3), 0, 0, 0, 48), 3);
  od(lathe(g, inverted ? [[0, level], [0.245, level], [0.245, 1.55], [0.28, 1.6], [0, 1.6]] : [[0, 0.05], [0.16, 0.06], [0.22, 0.16], [0.245, 0.4], [0.245, level], [0, level]], clear(0xf0a8bc, 0.66), 0, 0, 0, 48), 2);
  for (const k of [-1, 1]) quiet(line(g, [0.27 * k, 0.4, 0], [0.27 * k, 1.5, 0], clear(0x7fa9bd, 0.7), 0.012));
  if (capped) { lathe(g, [[0, 1.62], [0.34, 1.62], [0.34, 1.78], [0.2, 1.84], [0.12, 2.02], [0.07, 2.1], [0, 2.1]], paint(0x2f6b4a), 0, 0, 0, 48); N(22, i => { const a = i / 22 * 2 * PI; line(g, [0.34 * cos(a), 1.64, 0.34 * sin(a)], [0.34 * cos(a), 1.77, 0.34 * sin(a)], paint(0x255a3d), 0.014); }); }
  return g;
}
export function kitDrop(p) {
  const at = antigenKit(p, 0, 0, '');
  const g = grp(p, 1.02, 1.65, 1.2); g.rotation.z = 2.55;
  extractTube(g, 0, -0.72, 0, { level: 0.82, inverted: true });
  const tip = [1.02 - 1.38 * sin(2.55), 1.65 + 1.38 * cos(2.55), 1.2];
  const dr = clear(0xf08fac, 0.85); od(ball(p, tip[0] - 0.02, tip[1] - 0.2, tip[2], 0.075, 0.1, 0.075, dr), 5); od(ball(p, tip[0] - 0.02, tip[1] - 0.45, tip[2], 0.055, 0.075, 0.055, dr), 5);
  return { ...at, drop: [tip[0], tip[1] - 0.25, tip[2]], tube: [1.5, 2.2, 1.2] };
}
// ── 검체 채취 면봉과 보존액 통
export function swab(p, x, y, z, { ry = 0, rz = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(0, ry, rz);
  const white = paint(0xf2f1ea, { roughness: 0.42 });
  pipe(g, [[-2.1, 0, 0], [-1.0, 0, 0], [0.2, 0, 0], [1.6, 0, 0]], t => 0.06 * (t > 0.6 ? mix(1, 0.62, (t - 0.6) / 0.4) : 1), white, { n: 120 });
  for (const a of [-1.95, -1.82, -1.69, -1.56]) torus(g, 0.062, 0.012, white, a, 0, 0).rotation.y = H;
  torus(g, 0.062, 0.016, paint(0xd8574a), -0.25, 0, 0).rotation.y = H;
  const fz = cap([1.56, 0, 0], [2.0, 0, 0], 0.1, 0.12); blob(g, (a, b, c) => fz(a, b, c) - 0.012 * fbm(a * 30 + c * 7, b * 30), [1.4, -0.18, -0.18], [2.18, 0.18, 0.18], 0.01, matte(0xfbf6ea, { roughness: 1 }));
  hairs(g, 900, i => { const u = seed(i * 1.7), a = i * GA, x0 = 1.55 + u * 0.56, k = x0 > 2.0 ? (x0 - 2.0) / 0.12 : 0, s = sqrt(max(0, 1 - k * k)); return { p: [x0, 0.1 * s * cos(a), 0.1 * s * sin(a)], d: [k * 1.4 + 0.3, cos(a), sin(a)], len: 0.045 }; }, matte(0xf3eddd, { roughness: 1 }), 0.006);
  return g;
}
export function swabKit(p) {
  const s = grp(p, 0.2, 0.14, 0.95); s.rotation.y = 0.16; swab(s, 0, 0, 0);
  const t = grp(p, -0.9, 0, -0.35);
  od(lathe(t, [[0, 0.03], [0.2, 0.06], [0.34, 0.22], [0.36, 0.45], [0.36, 2.05], [0.4, 2.08], [0.4, 2.15]], clear(0xd7e9f2, 0.3), 0, 0, 0, 56), 3);
  od(lathe(t, [[0, 0.07], [0.18, 0.1], [0.31, 0.24], [0.33, 0.45], [0.33, 0.95], [0, 0.95]], clear(0xe2607a, 0.66), 0, 0, 0, 56), 2);
  for (let i = 0; i < 4; i++) torus(t, 0.375, 0.014, clear(0x8fb6c8, 0.8), 0, 1.84 + i * 0.065, 0).rotation.x = H;
  od(lathe(t, [[0.362, 1.05], [0.366, 1.6]], matte(0xfbfaf5, { side: THREE.DoubleSide }), 0, 0, 0, 56), 1);
  const c = grp(p, 0.55, 0, -0.55); lathe(c, [[0, 0], [0.43, 0], [0.45, 0.05], [0.45, 0.36], [0.4, 0.42], [0, 0.42]], paint(0x2f6b4a), 0, 0, 0, 56); N(32, i => { const a = i / 32 * 2 * PI; line(c, [0.452 * cos(a), 0.06, 0.452 * sin(a)], [0.452 * cos(a), 0.34, 0.452 * sin(a)], paint(0x255a3d), 0.015); });
  return { tip: [0.2 + 1.8 * cos(0.16), 0.26, 0.95 - 1.8 * sin(0.16)], stick: [-0.2, 0.2, 1.0], tube: [-0.9 - 0.36, 1.5, -0.35], medium: [-0.9, 0.6, 0], cap: [0.55, 0.45, -0.55] };
}
// ── 작은 시험관 8개 줄
export function tubeStrip(p, x, y, z, { liquid = 0xf2b4c6, s = 1, caps = true, rack = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const gap = 0.56, at = {};
  if (rack) {
    const hole = i => (i - 3.5) * gap, body = paint(0x2f7d72, { roughness: 0.4 });
    slab(g, 5.1, 1.2, 0.18, 0.16, body, 0, 0, 0, 0.05);
    const sh = roundRect(4.94, 1.04, 0.14); N(8, i => { const c = new THREE.Path(); c.absarc(hole(i), 0, 0.2, 0, 2 * PI, true); sh.holes.push(c); });
    const top = new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 32 }); top.rotateX(-H); mesh(g, top, body, 0, 0.44, 0);
    for (const k of [-1, 1]) box(g, 0.14, 0.46, 1.06, body, k * 2.4, 0.36, 0, 0.05);
  }
  const y0 = rack ? 0.2 : 0;
  N(8, i => {
    const q = grp(g, (i - 3.5) * gap, y0, 0);
    od(lathe(q, [[0, 0], [0.055, 0.015], [0.17, 0.42], [0.195, 0.7], [0.195, 0.98], [0.23, 1.0], [0.23, 1.04]], clear(0xd5e8f3, 0.32), 0, 0, 0, 40), 3);
    od(lathe(q, [[0, 0.02], [0.045, 0.035], [0.15, 0.4], [0.165, 0.52], [0, 0.52]], clear(liquid, 0.74), 0, 0, 0, 40), 2);
    torus(q, 0.215, 0.018, clear(0x86aec2, 0.85), 0, 1.02, 0).rotation.x = H;
    for (const k of [-1, 1]) quiet(line(q, [0.17 * k, 0.45, 0], [0.195 * k, 0.98, 0], clear(0x86aec2, 0.7), 0.01));
    if (caps) { od(lathe(q, [[0, 1.05], [0.24, 1.05], [0.24, 1.11], [0.17, 1.14], [0.16, 1.2], [0, 1.22]], clear(0xc9e2f0, 0.75), 0, 0, 0, 40), 4); if (i < 7) box(g, gap - 0.4, 0.04, 0.14, clear(0xc9e2f0, 0.8), (i - 3) * gap, y0 + 1.07, 0, 0.01); }
  });
  at.first = [x - 3.5 * gap * s, y + (y0 + 1.22) * s, z]; at.last = [x + 3.5 * gap * s, y + (y0 + 1.22) * s, z]; at.liquid = [x + 3.5 * gap * s, y + (y0 + 0.3) * s, z + 0.2 * s]; at.rack = [x, y + 0.3 * s, z + 0.6 * s];
  return at;
}
// ── 유전 물질 증폭 장치(뚜껑 연 것)
export function pcr(p, x, z, { open = true } = {}) {
  const g = grp(p, x, 0, z), white = paint(0xeef0ee, { roughness: 0.3 }), dk = paint(0x25444a, { roughness: 0.35 }), k = matte(0x2a3036);
  slab(g, 3.7, 3.3, 1.2, 0.3, white, 0, 0.1, 0, 0.1);
  for (const [a, b] of [[-1.5, -1.3], [1.5, -1.3], [-1.5, 1.3], [1.5, 1.3]]) cyl(g, 0.17, 0.19, 0.12, k, a, 0.06, b, 24);
  slab(g, 3.72, 3.32, 0.16, 0.3, paint(0x2f6b4a), 0, 0.3, 0, 0.04);
  const f = grp(g, 0, 0.84, 1.66); box(f, 1.62, 0.62, 0.06, dk, -0.55, 0, 0, 0.05); box(f, 1.44, 0.48, 0.02, paint(0x1d3b4e, { roughness: 0.08, clearcoat: 1 }), -0.55, 0, 0.035, 0.01);
  for (let i = 0; i < 3; i++) { const b = cyl(f, 0.1, 0.1, 0.07, paint(i ? 0x9aa5ae : 0x2f9e6e), 0.62 + i * 0.34, 0, 0.02, 24); b.rotation.x = H; torus(f, 0.12, 0.018, metal(), 0.62 + i * 0.34, 0, 0.02); }
  for (const s of [-1, 1]) for (let i = 0; i < 7; i++) box(g, 0.03, 0.46, 0.09, k, s * 1.85, 0.82, -0.8 + i * 0.22, 0.01);
  slab(g, 3.0, 2.2, 0.14, 0.12, paint(0xc6ccd2, { metalness: 0.4 }), 0, 1.28, 0.2, 0.03);
  box(g, 2.6, 0.1, 1.82, metal(0xaab2ba, { roughness: 0.34 }), 0, 1.45, 0.2, 0.03);
  const ring = metal(0xd5dae0, { roughness: 0.22 }), hole = matte(0x3c454e, { roughness: 0.5 });
  for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { const a = (i - 5.5) * 0.205, b = 0.2 + (j - 3.5) * 0.205; cyl(g, 0.072, 0.072, 0.012, hole, a, 1.503, b, 20); torus(g, 0.078, 0.014, ring, a, 1.505, b).rotation.x = H; }
  for (let i = 0; i < 8; i++) { const b = 0.2 + (i - 3.5) * 0.205; od(cyl(g, 0.08, 0.06, 0.26, clear(0xd5e8f3, 0.5), -0.1025, 1.63, b, 20), 3); quiet(cyl(g, 0.066, 0.056, 0.12, clear(0xe86f92, 0.85), -0.1025, 1.57, b, 16)); cyl(g, 0.096, 0.096, 0.06, clear(0x9fcbe6, 0.9), -0.1025, 1.78, b, 20); }
  cyl(g, 0.09, 0.09, 3.2, metal(0x8d979f), 0, 1.36, -1.48, 24).rotation.z = H;
  const lid = grp(g, 0, 1.38, -1.48); lid.rotation.x = open ? -1.84 : 0;
  const body = grp(lid, 0, 0, 1.45); slab(body, 3.4, 2.85, 0.56, 0.3, white, 0, 0.04, 0, 0.1);
  box(body, 2.86, 0.08, 2.14, matte(0x2c3338, { roughness: 0.8 }), 0, 0.0, -0.12, 0.04); box(body, 2.56, 0.08, 1.84, paint(0xdfe3e2, { roughness: 0.5 }), 0, -0.03, -0.12, 0.03);
  box(body, 2.3, 0.1, 1.58, metal(0xbfc7ce, { roughness: 0.3 }), 0, -0.06, -0.12, 0.05);
  for (const a of [-1.2, 1.2]) for (const b of [-0.92, 0.68]) { const s2 = cyl(body, 0.07, 0.07, 0.03, metal(0x8d979f), a, -0.08, b, 16); quiet(s2); }
  box(body, 1.2, 0.2, 0.2, paint(0x2f6b4a), 0, 0.3, 1.48, 0.08); box(body, 0.22, 0.12, 0.16, metal(0x8d979f), 0, -0.05, 1.3, 0.03);
  return { block: [x + 1.1, 1.5, z + 0.9], strip: [x - 0.1, 1.72, z + 0.2], lid: [x + 1.6, 3.7, z - 2.1], screen: [x - 0.55, 0.84, z + 1.72], heat: [x + 0.6, 2.9, z - 1.7] };
}

// ── 하수 시료: 긴 손잡이 컵과 채수병
export const DIRTY = 0x9b8c68;
export function dipper(p, a, b, { water = true, up = true } = {}) {
  const g = grp(p, 0, 0, 0), al = metal(0xc2cad2, { roughness: 0.24 }), A = V(a), B = V(b), d = B.clone().sub(A), L = d.length(); d.normalize();
  const P = t => A.clone().addScaledVector(d, t * L).toArray();
  line(g, P(0), P(0.56), al, 0.075); line(g, P(0.56), P(0.98), al, 0.056);
  line(g, P(-0.005), P(0.14), matte(0x2a3036, { roughness: 0.9 }), 0.11); for (let i = 1; i < 9; i++) { const c = grp(g, ...P(i * 0.0155)); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); torus(c, 0.112, 0.012, matte(0x1c2126), 0, 0, 0).rotation.x = H; }
  for (const t of [0.56, 0.98]) line(g, P(t - 0.022), P(t + 0.008), paint(0x2f6b4a), 0.095);
  const c = grp(g, b[0] + 0.56, b[1] - 0.28, b[2]);
  od(lathe(c, [[0, 0], [0.36, 0], [0.42, 0.06], [0.5, 0.7], [0.55, 0.72], [0.55, 0.76], [0.47, 0.76], [0.4, 0.09], [0, 0.07]], paint(0xf3f3ee, { side: THREE.DoubleSide }), 0, 0, 0, 56), 1);
  if (water) { cyl(c, 0.44, 0.42, 0.02, paint(DIRTY, { roughness: 0.12, clearcoat: 1 }), 0, 0.56, 0, 48); }
  torus(c, 0.5, 0.04, al, 0, 0.45, 0).rotation.x = H; line(g, P(0.99), [b[0] + 0.08, b[1] + 0.17, b[2]], al, 0.05);
  return { grip: P(0.07), pole: P(0.45), cup: [b[0] + 0.56, b[1] + 0.5, b[2]] };
}
export function sampleBottle(p, x, y, z, { level = 1.0, capOn = false } = {}) {
  const g = grp(p, x, y, z);
  od(lathe(g, [[0, 0.02], [0.5, 0.02], [0.57, 0.1], [0.57, 1.45], [0.5, 1.6], [0.36, 1.68], [0.36, 1.9], [0.4, 1.92], [0.4, 1.95]], clear(0xdfeef5, 0.3), 0, 0, 0, 64), 3);
  if (level) { od(lathe(g, [[0, 0.06], [0.48, 0.06], [0.53, 0.12], [0.53, level], [0, level]], clear(DIRTY, 0.8, { side: THREE.FrontSide }), 0, 0, 0, 64), 2); }
  for (const k of [-1, 1]) quiet(line(g, [0.57 * k, 0.1, 0], [0.57 * k, 1.45, 0], clear(0x86aec2, 0.6), 0.016));
  torus(g, 0.4, 0.02, clear(0x86aec2, 0.9), 0, 1.93, 0).rotation.x = H; for (let i = 0; i < 2; i++) torus(g, 0.375, 0.016, clear(0x86aec2, 0.8), 0, 1.74 + i * 0.08, 0).rotation.x = H;
  od(lathe(g, [[0.576, 0.55], [0.576, 1.2]], matte(0xfbfaf5, { side: THREE.DoubleSide }), 0, 0, 0, 64), 1);
  if (capOn) screwCap(g, 0, 1.86, 0);
  return g;
}
export function screwCap(p, x, y, z) {
  const g = grp(p, x, y, z); lathe(g, [[0, 0], [0.45, 0], [0.45, 0.26], [0.4, 0.31], [0, 0.31]], paint(0x2f6b4a), 0, 0, 0, 56);
  N(36, i => { const a = i / 36 * 2 * PI; line(g, [0.455 * cos(a), 0.03, 0.455 * sin(a)], [0.455 * cos(a), 0.24, 0.455 * sin(a)], paint(0x255a3d), 0.015); }); return g;
}
export function sewageKit(p) {
  const at = dipper(p, [-3.6, 0.15, 0.6], [0.5, 0.42, -0.9]);
  sampleBottle(p, 1.6, 0, 0.8, { level: 1.25 }); screwCap(p, 2.8, 0, 1.4);
  return { grip: at.grip, pole: at.pole, cup: at.cup, bottle: [1.6, 1.5, 1.35], cap: [2.8, 0.35, 1.4] };
}
// ── 백신 병과 주사기
export function vaccine(p) {
  const v = grp(p, -1.0, 0, -0.3);
  od(lathe(v, [[0, 0.02], [0.6, 0.02], [0.68, 0.1], [0.68, 1.3], [0.62, 1.46], [0.36, 1.62], [0.33, 1.78], [0.4, 1.82], [0.4, 1.9]], clear(0xdcecf4, 0.32), 0, 0, 0, 72), 3);
  od(lathe(v, [[0, 0.07], [0.58, 0.07], [0.63, 0.13], [0.63, 0.86], [0, 0.86]], clear(0xeef4f6, 0.62, { side: THREE.FrontSide }), 0, 0, 0, 72), 2);
  torus(v, 0.63, 0.012, clear(0x8fb6c8, 0.9), 0, 0.86, 0).rotation.x = H;
  for (const k of [-1, 1]) quiet(line(v, [0.68 * k, 0.1, 0], [0.68 * k, 1.3, 0], clear(0x86aec2, 0.6), 0.018));
  cyl(v, 0.3, 0.3, 0.14, matte(0x8d8f93), 0, 1.86, 0, 40);
  lathe(v, [[0.42, 1.76], [0.43, 1.96], [0.39, 2.0], [0.14, 2.0]], metal(0xd2d8de, { roughness: 0.3, side: THREE.DoubleSide }), 0, 0, 0, 56);
  lathe(v, [[0, 1.99], [0.36, 1.99], [0.37, 2.07], [0.33, 2.1], [0, 2.1]], paint(0x2f6b4a), 0, 0, 0, 56);
  od(lathe(v, [[0.686, 0.34], [0.686, 1.1]], matte(0xfbfaf5, { side: THREE.DoubleSide }), 0, 0, 0, 72), 1);
  const s = grp(p, 0.9, 0.3, 0.7); s.rotation.y = 0.42;
  const barrel = grp(s); barrel.rotation.z = -H;
  od(cyl(barrel, 0.23, 0.23, 2.3, clear(0xdcecf4, 0.3), 0, 0, 0, 48), 3);
  od(cyl(barrel, 0.19, 0.19, 0.9, clear(0xeef4f6, 0.6), 0, 0.65, 0, 48), 2);
  cyl(barrel, 0.195, 0.195, 0.12, matte(0x34393f), 0, 0.14, 0, 40);
  for (let i = 0; i <= 14; i++) { const big = i % 5 === 0, a = big ? 1.5 : 0.8, m = mesh(s, new THREE.TorusGeometry(0.236, big ? 0.011 : 0.008, 8, 32, a), matte(0x3b4248), -0.75 + i * 0.12, 0, 0); m.rotation.y = -H; m.rotation.x = 0; m.rotateZ(0.55 - a / 2); }
  for (const k of [-1, 1]) quiet(line(s, [-1.15, 0.225 * k, 0], [1.15, 0.225 * k, 0], clear(0x86aec2, 0.6), 0.012));
  line(s, [-2.15, 0, 0], [0.14, 0, 0], paint(0xf0f1ee), 0.085); box(s, 0.12, 0.7, 0.34, paint(0xf0f1ee), -2.18, 0, 0, 0.05); box(s, 0.12, 0.96, 0.42, clear(0xc9dbe6, 0.8), -1.2, 0, 0, 0.05);
  const hub = grp(s, 1.34, 0, 0); hub.rotation.z = -H; cyl(hub, 0.09, 0.15, 0.36, paint(0x2f9e6e), 0, 0, 0, 32); cyl(hub, 0.017, 0.017, 0.95, metal(0xc7cdd4), 0, 0.62, 0, 12); const tip = mesh(hub, new THREE.ConeGeometry(0.018, 0.1, 10), metal(0xc7cdd4), 0, 1.14, 0); tip.scale.x = 0.6;
  return { vial: [-1.68, 1.0, -0.3], liquid: [-1.0, 0.5, 0.4], stopper: [-1.0, 2.1, -0.3], syringe: [0.9, 0.55, 0.7], needle: [0.9 + 2.2 * cos(0.42), 0.3, 0.7 - 2.2 * sin(0.42)], plunger: [0.9 - 2.15 * cos(0.42), 0.6, 0.7 + 2.15 * sin(0.42)] };
}
