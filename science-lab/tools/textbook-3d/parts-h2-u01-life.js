// 고1 통합과학2 1단원 「변화와 다양성」: 지질 시대 생물 (선캄브리아·고생대·중생대·신생대).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal } from './parts.js';
import { fbm, noise, ss, mix, cl, N } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { limb } from './parts-s51-u01.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, exp, hypot, floor } = Math;
const C = c => new THREE.Color(c), V = a => new THREE.Vector3(...a);

export const vcMesh = (p, P, Q, I, mat) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Q, 3)); g.setIndex(I); g.computeVertexNormals(); return mesh(p, g, mat || matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.62 })); };

export function sheet(p, nu, nv, f, mat) {
  const P = [], Q = [], I = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const [x, y, z, c] = f(i / nu, j / nv); P.push(x, y, z); Q.push(c.r, c.g, c.b); if (i < nu && j < nv) { const o = i * (nv + 1) + j; I.push(o, o + nv + 1, o + 1, o + 1, o + nv + 1, o + nv + 2); } }
  return vcMesh(p, P, Q, I, mat);
}

export function taperTube(p, pts, rad, color, { n = 60, m = 18, ripple = 0, rf = 30, flat = 1, mat, colorAt } = {}) {
  const cv = new THREE.CatmullRomCurve3(pts.map(V)), fr = cv.computeFrenetFrames(n), base = C(color);
  return sheet(p, n, m, (t, u) => {
    const i = Math.round(t * n), c = cv.getPointAt(t), k = t * (rad.length - 1), a = min(rad.length - 2, floor(k)), q = k - a;
    const r = mix(rad[a], rad[a + 1], q * q * (3 - 2 * q)) * (1 + ripple * sin(t * rf * PI)), b = u * T2;
    const v = c.clone().addScaledVector(fr.normals[i], r * cos(b)).addScaledVector(fr.binormals[i], r * sin(b) * flat);
    const col = colorAt ? colorAt(t, u, v) : base.clone().multiplyScalar(0.9 + 0.18 * noise(t * 23, u * 17));
    return [v.x, v.y, v.z, col];
  }, mat);
}

export function nautilus(p, x, y, z, s = 1, { turn = 0, tilt = 0, c = 0xf3e8d0, stripe = 0xa5432a } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.rotation.z = tilt; g.scale.setScalar(s);
  const A = 1.5 * PI + 3 * T2, F = 3.0, base = C(c), st = C(stripe);
  const Ro = a => 1.45 * F ** ((a - A) / T2);
  sheet(g, 900, 48, (t, u) => {
    const a = 0.2 + (A - 0.2) * t, R = Ro(a), r0 = R / F, r = (R - r0) / 2 * 1.1, rc = (R + r0) / 2, b = u * T2;
    const ox = -cos(a), oy = sin(a), k = rc + r * cos(b);
    const w = sin(a * 13 + 2.6 * cos(b) + 1.4 * sin(a * 4.3));
    const sm = ss(0.25, 0.55, w) * ss(-0.35, 0.25, cos(b)) * (1 - ss(A - 0.9, A - 0.35, a));
    const grow = 0.035 * ss(0.85, 1, abs(sin(a * 40)));
    const col = base.clone().lerp(st, sm).multiplyScalar(0.95 - grow + 0.07 * noise(a * 9, b * 7));
    return [ox * k, oy * k, r * 0.72 * sin(b), col];
  }, new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.3, clearcoat: 0.5 }));
  const R = Ro(A), r0 = R / F, r = (R - r0) / 2 * 1.1, rc = (R + r0) / 2;
  const sk = matte(0xc9775a, { roughness: 0.55 }), my = -rc;
  const hd = ball(g, 0.02, my - r * 0.02, 0, r * 0.55, r * 0.82, r * 0.6, sk);
  const hood = ball(g, -r * 0.28, my + r * 0.42, 0, r * 0.66, r * 0.38, r * 0.66, matte(0x9c4a34, { roughness: 0.6 }));
  hood.rotation.z = 0.25;
  N(26, i => { const a = seed(i) * T2, b = seed(i + 5) * PI * 0.5; ball(g, -r * 0.28 + cos(a) * cos(b) * r * 0.62, my + r * 0.42 + sin(b) * r * 0.34, sin(a) * cos(b) * r * 0.62, r * 0.05, r * 0.035, r * 0.05, matte(0xe0a27c)); });
  for (const q of [-1, 1]) { ball(g, -r * 0.32, my + r * 0.02, q * r * 0.6, r * 0.24, r * 0.24, r * 0.14, paint(0xf1e2bc)); ball(g, -r * 0.36, my + r * 0.02, q * r * 0.72, r * 0.11, r * 0.13, r * 0.05, paint(0x1c1612)); }
  N(22, i => {
    const a = (i / 22) * T2, ry = sin(a) * r * 0.55, rz = cos(a) * r * 0.45, L = r * (1.25 + 0.55 * seed(i + 3));
    taperTube(g, [[-r * 0.45, my - r * 0.12 + ry * 0.55, rz * 0.6], [-r * 0.45 - L * 0.45, my - r * 0.2 + ry, rz], [-r * 0.45 - L * 0.8, my - r * 0.35 + ry * 1.25 + 0.12 * sin(i * 2.3) * r, rz * 1.15], [-r * 0.45 - L, my - r * 0.28 + ry * 1.3 - 0.16 * r * seed(i), rz * 1.2]], [r * 0.085, r * 0.06, r * 0.03, r * 0.012], i % 3 ? 0xd99a78 : 0xc27a5c, { n: 24, m: 10, ripple: 0.08, rf: 26 });
  });
  return g;
}

export function orthocone(p, x, y, z, s = 1, { turn = 0, tilt = 0, c = 0xc9a46e, band = 0x7a5334 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.rotation.z = tilt; g.scale.setScalar(s);
  const L = 3.4, base = C(c), bd = C(band);
  sheet(g, 220, 40, (t, u) => {
    const b = u * T2, r = (0.015 + 0.4 * t ** 0.92) * (1 + 0.035 * ss(0.5, 1, sin(t * 62)));
    const k = ss(0.1, 0.55, sin(t * 62 * 0.5 + 0.6 * sin(b * 3))) * 0.9;
    const col = base.clone().lerp(bd, k).multiplyScalar((0.9 + 0.2 * noise(t * 60, b * 6)) * (1 + 0.18 * max(0, sin(b)) * -0.4));
    return [L / 2 - t * L, r * sin(b), r * cos(b), col];
  }, new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.36, clearcoat: 0.4 }));
  const m = -L / 2, sk = matte(0xcc8a68, { roughness: 0.55 });
  ball(g, m - 0.1, -0.01, 0, 0.3, 0.32, 0.31, sk);
  for (const q of [-1, 1]) { ball(g, m - 0.12, 0.1, q * 0.26, 0.11, 0.11, 0.07, paint(0xf1e2bc)); ball(g, m - 0.13, 0.1, q * 0.32, 0.05, 0.065, 0.03, paint(0x1c1612)); }
  N(12, i => {
    const a = (i / 12) * T2 + 0.2, ry = sin(a) * 0.18, rz = cos(a) * 0.18, len = 0.8 + 0.5 * seed(i + 9);
    taperTube(g, [[m - 0.2, ry, rz], [m - 0.2 - len * 0.45, ry * 1.6, rz * 1.6], [m - 0.2 - len * 0.8, ry * 1.9 - 0.08, rz * 1.8 + 0.1 * sin(i)], [m - 0.2 - len, ry * 1.7 - 0.2, rz * 1.9]], [0.07, 0.05, 0.028, 0.01], 0xdd9f7d, { n: 22, m: 10 });
  });
  return g;
}

export function hornCoral(p, x, y, z, s = 1, { c = 0xc98f5e, lean = 0.5, turn = 0, crown = 0xe9b48a } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const pts = [[0, 0, 0], [lean * 0.1, 0.36, 0], [lean * 0.35, 0.72, 0], [lean * 0.68, 1.03, 0]];
  taperTube(g, pts, [0.05, 0.19, 0.29, 0.34], c, { n: 90, m: 36, ripple: 0.07, rf: 34, colorAt: (t, u) => C(c).multiplyScalar(0.82 + 0.3 * t + 0.1 * sin(u * T2 * 26) - 0.12 * ss(0.6, 1, sin(t * 34 * PI))) });
  const top = grp(g, lean * 0.68, 1.03, 0); top.rotation.z = -lean * 0.55; top.rotation.x = 0.25;
  cyl(top, 0.3, 0.3, 0.02, matte(0x8a5637), 0, -0.01, 0, 48);
  N(22, i => { const a = i / 22 * T2; line(top, [0.05 * cos(a), 0.012, 0.05 * sin(a)], [0.31 * cos(a), 0.035, 0.31 * sin(a)], matte(0xe8c9a0), 0.014); });
  N(28, i => { const a = i / 28 * T2 + 0.1, R = 0.27; taperTube(top, [[R * cos(a), 0, R * sin(a)], [R * 1.2 * cos(a), 0.24, R * 1.2 * sin(a)], [R * 1.65 * cos(a + 0.22), 0.36, R * 1.65 * sin(a + 0.22)]], [0.038, 0.026, 0.009], crown, { n: 12, m: 8 }); });
  return g;
}

export function tabulate(p, x, y, z, s = 1, { c = 0xd7a25e, sd = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const geo = new THREE.SphereGeometry(1, 260, 140, 0, T2, 0, H * 1.08), a = geo.attributes.position, col = [], base = C(c);
  const hex = (u, v) => { const q = 2 / sqrt(3) * u, r = v - u / sqrt(3); let rq = Math.round(q), rr = Math.round(r), rs = Math.round(-q - r); const dq = abs(rq - q), dr = abs(rr - r), ds = abs(rs + q + r); if (dq > dr && dq > ds) rq = -rr - rs; else if (dr > ds) rr = -rq - rs; const cx = sqrt(3) / 2 * rq, cy = rq / 2 + rr, dx = u - cx, dy = v - cy, A = Math.atan2(dy, dx), m = ((A % (PI / 3)) + PI / 3) % (PI / 3) - PI / 6; return hypot(dx, dy) * cos(m) / 0.5; };
  for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), lon = Math.atan2(Z, X), lat = Math.acos(max(-1, min(1, Y))); const e = hex(X / (0.6 + Y * 0.55) * 7.5, Z / (0.6 + Y * 0.55) * 7.5), wall = ss(0.72, 0.9, e), r = 1 + 0.035 * wall - 0.03 * (1 - ss(0.1, 0.7, e)) + 0.07 * fbm(X * 2 + sd, Z * 2 + Y); a.setXYZ(i, X * r, Y * r * 0.66, Z * r); const k = base.clone().multiplyScalar(0.62 + 0.55 * wall + 0.1 * noise(lon * 9, lat * 9)); col.push(k.r, k.g, k.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  mesh(g, geo, matte(0xffffff, { vertexColors: true, roughness: 0.8 }));
  return g;
}

export function crinoid(p, x, y, z, s = 1, { h = 1.9, lean = 0.3, c = 0xb0503f, arm = 0xd97a58, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const cv = new THREE.CatmullRomCurve3([[0, 0, 0], [lean * 0.3, h * 0.35, 0], [lean * 0.9, h * 0.7, 0], [lean, h, 0]].map(V));
  const seg = Math.round(h * 17);
  N(seg, i => { const t = (i + 0.5) / seg, q = cv.getPointAt(t), d = cv.getTangentAt(t), m = cyl(g, 0.055, 0.055, h / seg * 0.82, matte(i % 2 ? 0xc99a74 : 0xb8825c), q.x, q.y, q.z, 16); m.quaternion.setFromUnitVectors(V([0, 1, 0]), d); });
  N(5, i => { const a = i / 5 * T2; limb(g, [[0, 0.05, 0], [0.18 * cos(a), 0.02, 0.18 * sin(a)], [0.34 * cos(a), 0.01, 0.34 * sin(a)]], [0.05, 0.035, 0.012], matte(0xb8825c), 14); });
  const top = grp(g, lean, h, 0); top.rotation.z = -lean * 0.3;
  lathe(top, [[0.06, -0.02], [0.14, 0.04], [0.19, 0.15], [0.21, 0.25], [0.19, 0.3], [0.05, 0.31], [0, 0.31]], matte(c, { roughness: 0.55 }), 0, 0, 0, 40);
  N(10, i => {
    const a = i / 10 * T2 + 0.15, pts = [[0.16 * cos(a), 0.26, 0.16 * sin(a)], [0.36 * cos(a), 0.55, 0.36 * sin(a)], [0.46 * cos(a), 0.92, 0.46 * sin(a)], [0.4 * cos(a + 0.16), 1.18, 0.4 * sin(a + 0.16)], [0.26 * cos(a + 0.3), 1.27, 0.26 * sin(a + 0.3)]];
    const curve = new THREE.CatmullRomCurve3(pts.map(V));
    taperTube(top, pts, [0.05, 0.04, 0.03, 0.02, 0.012], arm, { n: 30, m: 10, ripple: 0.14, rf: 30 });
    for (let j = 1; j < 20; j++) { const t = j / 20, q = curve.getPointAt(t), d = curve.getTangentAt(t), sd = new THREE.Vector3(-sin(a), 0, cos(a)), up = d.clone().multiplyScalar(0.5); for (const k of [-1, 1]) { const e = q.clone().addScaledVector(sd, k * 0.13 * (1 - t * 0.55)).addScaledVector(up, 0.12 * (1 - t * 0.4)); line(top, q.toArray(), e.toArray(), matte(j % 2 ? 0xf0b088 : arm), 0.01); } }
  });
  return g;
}

export function brachiopod(p, x, y, z, s = 1, { c = 0xb9a58c, turn = 0, tilt = 0.25 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(tilt, turn, 0); g.scale.setScalar(s);
  const base = C(c);
  sheet(g, 60, 90, (t, u) => {
    const a = (u - 0.5) * 2.55, R = t * (0.5 + 0.16 * cos(a * 0.9)), rib = 0.02 * sin(u * PI * 34) * t, hh = 0.2 * sqrt(max(0, 1 - t * t)) * (1 - 0.25 * abs(a) / 1.3) + rib;
    const col = base.clone().multiplyScalar(0.82 + 0.3 * t + 0.14 * sin(u * PI * 34) - 0.18 * ss(0.8, 1, sin(t * 30)));
    return [R * sin(a) * 1.05, max(0, hh) + 0.015, R * cos(a) - 0.25, col];
  }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.55 }));
  return g;
}

export function weed(p, x, y, z, h = 1.6, { c = 0x6f8f3a, w = 0.16, turn = 0, sway = 0.3 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; const base = C(c);
  sheet(g, 60, 8, (t, u) => {
    const q = (u - 0.5) * 2, W = w * (0.3 + 0.7 * sin(PI * min(0.97, t * 0.92 + 0.06)) ** 0.6);
    const xx = sway * sin(t * 3.4 + turn) * t + q * W * cos(t * 2.2), zz = q * W * sin(t * 2.2) + 0.03 * sin(q * 9 + t * 30) * abs(q);
    return [xx, t * h, zz, base.clone().multiplyScalar(0.75 + 0.45 * t + 0.14 * (1 - abs(q)))];
  }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }));
  return g;
}

export function armorFish(p, x, y, z, s = 1, { turn = 0, tilt = 0, roll = 0.42, c = 0x8a7a54, belly = 0xd9c9a0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(roll, turn, tilt); g.scale.setScalar(s);
  const base = C(c), bel = C(belly);
  sheet(g, 90, 64, (t, u) => {
    const b = u * T2, xx = -1.25 + t * 1.15;
    const w0 = 0.62 * sqrt(max(0, 1 - ((min(t, 0.8) - 0.86) / 0.9) ** 2)) * ss(0, 0.05, t), wz = mix(w0, 0.25, ss(0.78, 1, t));
    const hu = 0.3 * sqrt(sin(PI * min(0.93, t * 0.62 + 0.04))) * sqrt(ss(0, 0.16, t)) * (1 - 0.14 * ss(0.8, 1, t));
    const sy = sin(b), cz = cos(b), yy = (sy > 0 ? sy * hu : sy * 0.13 * sqrt(ss(0, 0.16, t))) + 0.01, zz = cz * (wz + 0.035);
    const col = bel.clone().lerp(base, ss(-0.3, 0.2, sy)).multiplyScalar(0.86 + 0.22 * noise(t * 34, u * 60) - 0.18 * exp(-(((abs(cz) - 0.62) / 0.05) ** 2)));
    return [xx, yy, zz, col];
  });
  for (const k of [-1, 1]) { taperTube(g, [[-0.3, -0.02, k * 0.5], [0.05, -0.05, k * 0.62], [0.35, -0.06, k * 0.6]], [0.11, 0.06, 0.008], c, { n: 20, m: 10, flat: 0.6 }); ball(g, -0.82, 0.27, k * 0.11, 0.07, 0.06, 0.07, paint(0x221d18)); torus(g, 0.075, 0.018, matte(belly), -0.82, 0.29, k * 0.11).rotation.x = H; }
  sheet(g, 80, 36, (t, u) => {
    const b = u * T2, xx = -0.17 + t * 1.57, r = 0.19 * (1 - t) ** 0.85 + 0.052, yy = 0.055 + 0.17 * ss(0.6, 1, t);
    const sc = abs(sin(t * 70)) < 0.35 ? 0.82 : 1;
    const col = bel.clone().lerp(base, ss(-0.3, 0.3, sin(b))).multiplyScalar(sc * (0.9 + 0.18 * noise(t * 40, u * 30)));
    return [xx, yy + r * sin(b), r * 1.18 * cos(b), col];
  });
  const fin = new THREE.Shape(); fin.moveTo(0, 0.04); fin.bezierCurveTo(0.2, 0.18, 0.45, 0.5, 0.72, 0.66); fin.bezierCurveTo(0.55, 0.28, 0.5, 0.05, 0.55, -0.22); fin.bezierCurveTo(0.32, -0.18, 0.15, -0.1, 0, -0.04);
  mesh(g, new THREE.ExtrudeGeometry(fin, { depth: 0.02, bevelEnabled: false }), matte(0xb9935a, { side: THREE.DoubleSide }), 1.28, 0.2, -0.01);
  N(6, i => line(g, [1.36, 0.2, 0.012], [1.36 + 0.55 * cos(0.95 - i * 0.28), 0.2 + 0.55 * sin(0.95 - i * 0.28), 0.012], matte(0x7a5a36), 0.008));
  return g;
}

export function lepido(p, x, y, z, s = 1, { seedN = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = seedN * 1.7;
  const bark = C(0x7d6a48);
  const scaled = (t, u) => { const a = u * 16 + t * 34, b = u * 16 - t * 34, e = max(abs((a % 1) - 0.5), abs((((b % 1) + 1) % 1) - 0.5)); return bark.clone().multiplyScalar(e > 0.4 ? 0.62 : 0.95 + 0.3 * (0.4 - e)); };
  taperTube(g, [[0, 0, 0], [0.02, 1.2, 0], [0, 2.5, 0]], [0.24, 0.18, 0.15], 0x7d6a48, { n: 260, m: 128, colorAt: scaled });
  const leaves = [], cols = [0x6f9a3c, 0x7fae48, 0x5f8a34];
  const fork = (a, dir, len, r, depth, k) => {
    const b = a.clone().addScaledVector(dir, len);
    taperTube(g, [a.toArray(), a.clone().addScaledVector(dir, len * 0.5).add(new THREE.Vector3(0, len * 0.05, 0)).toArray(), b.toArray()], [r, r * 0.86, r * 0.74], 0x6f6a3e, { n: 24, m: 14 });
    for (let i = 0; i < (depth ? 70 : 240); i++) { const t = depth ? seed(k + i) : 0.25 + 0.75 * seed(k + i), q = a.clone().lerp(b, t), v = new THREE.Vector3(seed(i * 3 + k) - 0.5, seed(i * 5 + k) - 0.25, seed(i * 7 + k) - 0.5).normalize().multiplyScalar(0.32 + 0.14 * seed(i)).add(dir.clone().multiplyScalar(0.18)); leaves.push([q, q.clone().add(v), cols[i % 3]]); }
    if (depth) for (const sgn of [-1, 1]) { const side = new THREE.Vector3(sgn * (k % 2 ? 1 : 0.25), 0.9, sgn * (k % 2 ? 0.25 : 1)).normalize(); fork(b, side, len * 0.78, r * 0.7, depth - 1, k * 2 + sgn + 3); }
  };
  fork(V([0, 2.45, 0]), V([-0.55, 0.85, 0.1]).normalize(), 0.72, 0.12, 2, 7 + seedN);
  fork(V([0, 2.45, 0]), V([0.55, 0.85, -0.1]).normalize(), 0.72, 0.12, 2, 31 + seedN);
  const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.004, 0.014, 1, 5), matte(0xffffff, { roughness: 0.7 }), leaves.length), o = new THREE.Object3D(), c = new THREE.Color();
  leaves.forEach(([a, b, k], i) => { o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V([0, 1, 0]), b.clone().sub(a).normalize()); o.scale.set(1, a.distanceTo(b), 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(k)); });
  g.add(im);
  return g;
}

export function calamite(p, x, y, z, s = 1, { seedN = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = seedN;
  const n = 9;
  N(n, i => { const h = 0.34, r = 0.1 * (1 - i / n * 0.6); cyl(g, r * 0.92, r, h - 0.015, matte(i % 2 ? 0x7f9443 : 0x8aa04c), 0, i * h + h / 2, 0, 20); torus(g, r, 0.015, matte(0x55602c), 0, (i + 1) * h, 0).rotation.x = H; if (i > 1) N(14, j => { const a = j / 14 * T2 + i * 0.3, L = 0.55 * (1 - (i - 2) / n * 0.6); taperTube(g, [[r * cos(a), (i + 1) * h, r * sin(a)], [(r + L * 0.55) * cos(a), (i + 1) * h + L * 0.28, (r + L * 0.55) * sin(a)], [(r + L * 0.82) * cos(a), (i + 1) * h + L * 0.62, (r + L * 0.82) * sin(a)]], [0.012, 0.01, 0.003], 0x76a345, { n: 8, m: 6 }); }); });
  return g;
}

export function cycad(p, x, y, z, s = 1, { h = 1.1, seedN = 1, n = 13 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = seedN * 2.1;
  const bark = C(0x8a6a44);
  taperTube(g, [[0, 0, 0], [0.01, h * 0.5, 0], [0, h, 0]], [0.3, 0.27, 0.22], 0x8a6a44, { n: 90, m: 70, colorAt: (t, u) => { const a = u * 12 + t * 9 * h, b = u * 12 - t * 9 * h; const e = max(abs((a % 1) - 0.5), abs((((b % 1) + 1) % 1) - 0.5)); return bark.clone().multiplyScalar(e > 0.36 ? 0.55 : 1.05 - e * 0.5); } });
  const leaflets = [];
  N(n, i => {
    const a = i / n * T2 + 0.3 * seed(i + seedN), up = i % 2 ? 0.95 : 0.45, L = 1.55 + 0.25 * seed(i);
    const pts = [[0, h, 0], [L * 0.35 * cos(a), h + L * up * 0.45, L * 0.35 * sin(a)], [L * 0.72 * cos(a), h + L * up * 0.55, L * 0.72 * sin(a)], [L * cos(a), h + L * up * 0.3, L * sin(a)]];
    const cv = new THREE.CatmullRomCurve3(pts.map(V));
    taperTube(g, pts, [0.035, 0.025, 0.015, 0.006], 0x6d8b34, { n: 24, m: 8 });
    for (let j = 2; j < 30; j++) { const t = j / 30, q = cv.getPointAt(t), d = cv.getTangentAt(t), side = new THREE.Vector3(-sin(a), 0, cos(a)); for (const k of [-1, 1]) { const e = side.clone().multiplyScalar(k).add(d.clone().multiplyScalar(0.55)).add(V([0, 0.25, 0])).normalize(); leaflets.push([q, e, 0.36 * sin(PI * (0.12 + 0.82 * t)) ** 0.7, j % 3]); } }
  });
  blade(g, leaflets, 0.045, [0x4f7d2c, 0x5d8f33, 0x6a9c3a]);
  return g;
}

export function blade(g, list, w, cols, shape) {
  const geo = shape || new THREE.PlaneGeometry(1, 1, 1, 6), a = geo.attributes.position;
  if (!shape) { for (let i = 0; i < a.count; i++) { const t = a.getY(i) + 0.5; a.setXYZ(i, a.getX(i) * sin(PI * (0.1 + 0.85 * t)), t, -0.1 * t * t); } geo.computeVertexNormals(); }
  const im = new THREE.InstancedMesh(geo, matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.62 }), list.length), o = new THREE.Object3D(), c = new THREE.Color();
  list.forEach(([q, d, len, k], i) => { o.position.copy(q); o.quaternion.setFromUnitVectors(V([0, 1, 0]), d.clone().normalize()); o.rotateY(seed(i * 2.3) * 0.8 - 0.4); o.scale.set(w * (shape ? len / w : 1), len, len); if (!shape) o.scale.set(w, len, len); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(cols[k % cols.length]).multiplyScalar(0.9 + 0.2 * seed(i))); });
  g.add(im); return im;
}

export function ginkgo(p, x, y, z, s = 1, { seedN = 1, cols = [0x9bbd45, 0x86ad3a, 0xb2c94e] } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = seedN;
  const bark = 0x8a7458;
  taperTube(g, [[0, 0, 0], [0.04, 0.9, 0], [0, 1.9, 0.02]], [0.18, 0.11, 0.05], bark, { n: 40, m: 20 });
  const spots = [[0, 2.05, 0, 0.48], [-0.5, 1.5, 0.1, 0.42], [0.52, 1.6, -0.1, 0.42], [-0.2, 1.75, -0.45, 0.4], [0.22, 1.35, 0.45, 0.38], [0, 2.45, 0, 0.32]];
  spots.forEach(([a, b, c]) => taperTube(g, [[0.02, b * 0.62, 0], [a * 0.55, b * 0.88, c * 0.55], [a, b, c]], [0.05, 0.03, 0.012], bark, { n: 16, m: 10 }));
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(-0.45, 0.35, -0.55, 0.85); sh.quadraticCurveTo(-0.28, 1.08, -0.06, 0.9); sh.quadraticCurveTo(0, 0.74, 0.06, 0.9); sh.quadraticCurveTo(0.28, 1.08, 0.55, 0.85); sh.quadraticCurveTo(0.45, 0.35, 0, 0);
  const geo = new THREE.ShapeGeometry(sh, 8), list = [];
  spots.forEach(([a, b, c, r], bi) => { for (let i = 0; i < 260 * r / 0.4; i++) { const yy = 1 - 2 * seed(i + bi * 71), q = sqrt(max(0, 1 - yy * yy)), t = seed(i * 3 + bi) * T2, d = new THREE.Vector3(q * cos(t), yy * 0.8, q * sin(t)), rr = r * (0.55 + 0.5 * seed(i * 5)); list.push([new THREE.Vector3(a + d.x * rr, b + d.y * rr, c + d.z * rr), d.clone().add(V([0, -0.3, 0.6])), 0.13 + 0.05 * seed(i * 9), i % 3]); } });
  const im = new THREE.InstancedMesh(geo, matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.6 }), list.length), o = new THREE.Object3D(), c = new THREE.Color();
  list.forEach(([q, d, len, k], i) => { o.position.copy(q); o.quaternion.setFromUnitVectors(V([0, 1, 0]), d.normalize()); o.rotateY((seed(i * 2.3) - 0.5) * 1.4); o.scale.setScalar(len); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(cols[k]).multiplyScalar(0.85 + 0.25 * seed(i))); });
  g.add(im);
  return g;
}

const hair = (p, shells, n, len, cols, w = 0.012) => {
  const geo = new THREE.ConeGeometry(1, 1, 4, 3), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const t = a.getY(i) + 0.5; a.setX(i, a.getX(i) + 1.6 * t * t); }
  geo.translate(0, 0.5, 0); geo.computeVertexNormals();
  const im = new THREE.InstancedMesh(geo, matte(0xffffff, { roughness: 0.88 }), n), o = new THREE.Object3D(), c = new THREE.Color();
  const tot = shells.reduce((v, q) => v + q[3] * q[4] + q[4] * q[5], 0); let k = 0;
  shells.forEach(([x, y, z, rx, ry, rz, low = -0.9], si) => { const m = si === shells.length - 1 ? n - k : Math.round(n * (rx * ry + ry * rz) / tot);
    for (let i = 0; i < m && k < n; i++) { const yy = low + (1 - low) * seed(i * 1.3 + si * 17), q = sqrt(max(0, 1 - yy * yy)), t = seed(i * 2.7 + si) * T2, d = new THREE.Vector3(q * cos(t), yy, q * sin(t));
      o.position.set(x + d.x * rx, y + d.y * ry, z + d.z * rz);
      const nm = new THREE.Vector3(d.x / rx, d.y / ry, d.z / rz).normalize(), down = V([0, -1, 0]).addScaledVector(nm, nm.y).normalize(), dir = down.multiplyScalar(0.92).addScaledVector(nm, 0.38).add(V([(seed(i * 5) - 0.5) * 0.35, 0, (seed(i * 7) - 0.5) * 0.35])).normalize();
      o.quaternion.setFromUnitVectors(V([0, 1, 0]), dir); o.rotateY(seed(i * 11) * T2); const L = len * (0.6 + 0.8 * seed(i * 3 + si)) * (yy < -0.3 ? 1.5 : 1); o.scale.set(w, L, w); o.updateMatrix(); im.setMatrixAt(k, o.matrix); im.setColorAt(k, c.set(cols[floor(seed(i * 13 + si) * cols.length)])); k++; } });
  im.count = k; p.add(im); return im;
};

export function mammoth(p, x, y, z, s = 1, turn = 0, { c = 0x6a4428 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const fur = matte(c, { roughness: 0.95 }), cols = [0x8a5a34, 0x6e4626, 0x573520, 0x9a6a3e, 0x4a2e1c];
  const shells = [];
  const blob = (bx, by, bz, a, b, cc, low, hairy = true) => { ball(g, bx, by, bz, a, b, cc, fur); if (hairy) shells.push([bx, by, bz, a * 1.01, b * 1.01, cc * 1.01, low]); };
  blob(-0.2, 1.75, 0, 1.15, 0.92, 0.74, -0.75);
  blob(0.45, 2.1, 0, 0.82, 0.86, 0.68, -0.5);
  blob(-0.95, 1.52, 0, 0.66, 0.7, 0.62, -0.7);
  blob(1.3, 2.18, 0, 0.56, 0.68, 0.5, -0.6);
  blob(1.42, 2.68, 0, 0.38, 0.34, 0.36, -0.3);
  const legs = [[0.62, 0.46], [0.5, -0.46], [-0.82, 0.42], [-1.0, -0.42]];
  legs.forEach(([lx, lz], i) => { const lean = i % 2 ? -0.1 : 0.06; taperTube(g, [[lx, 1.5, lz * 0.85], [lx + lean * 0.5, 0.9, lz], [lx + lean, 0.34, lz], [lx + lean, 0.06, lz]], [0.36, 0.25, 0.2, 0.24], c, { n: 30, m: 22 }); shells.push([lx + lean * 0.3, 1.0, lz, 0.3, 0.55, 0.3, -0.8]); ball(g, lx + lean, 0.08, lz, 0.25, 0.1, 0.25, matte(0x4a3424)); N(4, j => ball(g, lx + lean + 0.21 * cos((j - 1.5) * 0.45), 0.07, lz + 0.21 * sin((j - 1.5) * 0.45), 0.05, 0.065, 0.055, matte(0xcdbb9a))); });
  const trunk = [[1.66, 2.1, 0], [1.98, 1.7, 0], [2.06, 1.15, 0], [2.02, 0.65, 0.02], [2.12, 0.36, 0.05], [2.34, 0.34, 0.08], [2.42, 0.5, 0.1]];
  taperTube(g, trunk, [0.32, 0.22, 0.16, 0.12, 0.095, 0.08, 0.065], 0x5c3b24, { n: 90, m: 24, ripple: 0.045, rf: 60 });
  for (const q of [-1, 1]) {
    taperTube(g, [[1.55, 1.9, q * 0.28], [1.95, 1.2, q * 0.46], [2.45, 0.78, q * 0.62], [2.98, 0.86, q * 0.56], [3.2, 1.34, q * 0.3], [3.02, 1.68, q * 0.14]], [0.13, 0.115, 0.098, 0.078, 0.05, 0.016], 0xf0e6c8, { n: 80, m: 20, mat: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.35, clearcoat: 0.4, side: THREE.DoubleSide }), colorAt: t => C(0xd9c394).lerp(C(0xf7efd6), ss(0, 0.6, t)) });
    ball(g, 1.66, 2.34, q * 0.45, 0.075, 0.062, 0.05, paint(0x17100c));
    torus(g, 0.085, 0.022, matte(0x4a2e1c), 1.66, 2.34, q * 0.45).rotation.y = q * 0.35;
    const ear = ball(g, 1.08, 2.26, q * 0.56, 0.2, 0.34, 0.07, matte(0x5a3822)); ear.rotation.z = -0.18; ear.rotation.y = q * 0.3; shells.push([1.08, 2.28, q * 0.58, 0.2, 0.32, 0.09, -0.6]);
  }
  taperTube(g, [[-1.55, 1.75, 0], [-1.78, 1.45, 0], [-1.82, 1.0, 0]], [0.14, 0.09, 0.05], c, { n: 20, m: 12 });
  shells.push([-1.8, 1.05, 0, 0.1, 0.24, 0.1, -1]);
  hair(g, shells, 9000, 0.3, cols, 0.018);
  hair(g, [[0.45, 2.55, 0, 0.55, 0.4, 0.55, 0], [1.42, 2.8, 0, 0.34, 0.24, 0.32, 0]], 800, 0.2, [0x8a5a34, 0x9a6a3e, 0x6e4626], 0.014);
  return g;
}

export function stego(p, x, y, z, s = 1, turn = 0, { c = 0x6f7f4a } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const base = C(c), dark = C(0x4a5832), belly = C(0xc2b98a);
  const skinAt = (t, u, v) => { const k = ss(-0.1, 0.45, v.y - 1.15); return belly.clone().lerp(base, k).lerp(dark, 0.55 * ss(0.55, 0.75, noise(v.x * 5 + 3, v.z * 5 + v.y * 3)) * k).multiplyScalar(0.92 + 0.14 * noise(v.x * 22, v.y * 22 + v.z * 13)); };
  const spine = [[-2.7, 1.35, 0], [-1.8, 1.25, 0], [-0.9, 1.45, 0], [0.0, 1.68, 0], [0.75, 1.45, 0], [1.22, 1.08, 0], [1.56, 0.94, 0], [1.86, 0.88, 0]];
  taperTube(g, spine, [0.045, 0.14, 0.45, 0.68, 0.52, 0.27, 0.19, 0.13], c, { n: 140, m: 40, colorAt: skinAt });
  ball(g, 1.95, 0.9, 0, 0.3, 0.17, 0.16, matte(c));
  ball(g, 2.17, 0.85, 0, 0.14, 0.09, 0.1, matte(0x9a9870));
  for (const q of [-1, 1]) ball(g, 2.0, 0.99, q * 0.13, 0.038, 0.038, 0.024, paint(0x17100c));
  [[0.72, 0.44, 1.15, 0.2], [0.6, -0.44, 1.15, 0.2], [-0.7, 0.55, 1.55, 0.28], [-0.95, -0.55, 1.55, 0.28]].forEach(([lx, lz, hh, r]) => { taperTube(g, [[lx, hh, lz * 0.55], [lx + 0.1, hh * 0.62, lz], [lx - 0.03, hh * 0.3, lz], [lx + 0.04, 0.05, lz]], [r * 1.35, r, r * 0.72, r * 0.82], c, { n: 30, m: 20, colorAt: (t, u, v) => base.clone().lerp(dark, 0.45 * ss(0.55, 0.75, noise(v.x * 5 + 3, v.z * 5 + v.y * 3))).lerp(belly, 0.25 * ss(0.6, 1, t)).multiplyScalar(0.92 + 0.14 * noise(v.x * 22, v.y * 22 + v.z * 13)) }); N(3, j => ball(g, lx + 0.04 + r * 0.75, 0.05, lz + (j - 1) * r * 0.45, 0.05, 0.05, 0.045, matte(0x3a3428))); });
  const curve = new THREE.CatmullRomCurve3(spine.map(V));
  const rad = t => { const R = [0.045, 0.14, 0.45, 0.68, 0.52, 0.27, 0.19, 0.13], k = t * 7, a = min(6, floor(k)), q = k - a; return mix(R[a], R[a + 1], q * q * (3 - 2 * q)); };
  N(17, i => { const t = 0.13 + i * 0.041, q = curve.getPointAt(t), d = curve.getTangentAt(t), h = 0.2 + 0.68 * sin(PI * cl((t - 0.08) / 0.75)) ** 1.6, side = i % 2 ? 0.11 : -0.11;
    const sh = new THREE.Shape(); sh.moveTo(-h * 0.3, 0); sh.quadraticCurveTo(-h * 0.56, h * 0.45, -h * 0.05, h); sh.quadraticCurveTo(h * 0.02, h * 1.05, h * 0.09, h * 0.96); sh.quadraticCurveTo(h * 0.52, h * 0.42, h * 0.3, 0); sh.lineTo(-h * 0.3, 0);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 18 }), a = geo.attributes.position, col = [];
    for (let k = 0; k < a.count; k++) { const yy = a.getY(k) / h, cc = C(0x8a5a34).lerp(C(0xd9853f), ss(0.2, 0.75, yy)).multiplyScalar(0.9 + 0.2 * noise(a.getX(k) * 14, yy * 9)); col.push(cc.r, cc.g, cc.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const m = mesh(g, geo, matte(0xffffff, { vertexColors: true, roughness: 0.6 }), q.x, q.y + rad(t) * 0.86, side);
    m.rotation.z = Math.atan2(d.y, d.x); m.rotation.x = i % 2 ? 0.14 : -0.14; });
  for (const [tx, ty] of [[-2.52, 1.36], [-2.18, 1.34]]) for (const q of [-1, 1]) taperTube(g, [[tx, ty, q * 0.06], [tx - 0.12, ty + 0.3, q * 0.34], [tx - 0.3, ty + 0.56, q * 0.56]], [0.075, 0.048, 0.006], 0xd9cba2, { n: 16, m: 12 });
  return g;
}

export function flower(p, x, y, z, s = 1, { petal = 0xf4f0e6, eye = 0xf0b62c, n = 6, h = 0.6, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  taperTube(g, [[0, 0, 0], [0.04, h * 0.55, 0], [0.02, h, 0.03]], [0.022, 0.018, 0.015], 0x5a8a34, { n: 14, m: 8 });
  const lv = []; for (const [k, hh] of [[1, 0.25], [-1, 0.45]]) lv.push([V([0.02, h * hh, 0]), V([k, 0.6, 0.3]).normalize(), 0.3, 0]);
  blade(g, lv, 0.11, [0x5d9438]);
  const head = grp(g, 0.02, h, 0.03); head.rotation.x = 0.55;
  const geo = new THREE.SphereGeometry(1, 18, 12);
  N(n, i => { const a = i / n * T2, m = mesh(head, geo, matte(petal, { roughness: 0.55 }), 0.11 * cos(a), 0.012, 0.11 * sin(a)); m.scale.set(0.12, 0.022, 0.072); m.rotation.y = -a; m.rotation.z = 0.28; });
  ball(head, 0, 0.035, 0, 0.055, 0.04, 0.055, matte(eye));
  return g;
}
