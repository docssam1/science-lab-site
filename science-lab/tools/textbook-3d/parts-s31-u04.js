// 3-1 4단원 「생물의 한살이」 교재 3D 부품: 씨와 강낭콩, 화분, 페트리 접시, 애벌레·번데기, 개, 사육 상자.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball } from './parts-water.js';
import { N, mix } from './parts-land.js';
import { sweep } from './parts-s31-u02.js';
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;
const V = a => new THREE.Vector3(...a);

// 잎: 잎자루 끝(0,0,0)에서 dir 쪽으로 눕는다. rise는 잎끝이 올라가는 정도
export function blade(p, at, len, c, turn = 0, rise = 0.15, wide = 0.66) {
  const g = grp(p, ...at); g.rotation.y = turn; const q = grp(g); q.rotation.z = rise;
  const s = new THREE.Shape(); const w = len * wide / 2;
  s.moveTo(0, 0); s.bezierCurveTo(len * 0.18, w * 1.5, len * 0.7, w * 1.1, len, 0); s.bezierCurveTo(len * 0.7, -w * 1.1, len * 0.18, -w * 1.5, 0, 0);
  const geo = new THREE.ShapeGeometry(s, 32); const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i); pos.setZ(i, Math.abs(y) * 0.28 - 0.12 * len * (x / len) ** 2); }
  geo.computeVertexNormals();
  const m = mesh(q, geo, matte(c, { side: THREE.DoubleSide, roughness: 0.62 })); m.rotation.x = -H;
  tube(q, [[0, 0, 0], [len * 0.5, -0.03 * len, 0], [len * 0.92, -0.1 * len, 0]], Math.max(0.008, len * 0.012), matte(0xc4d98a));
  for (const k of [-1, 1]) for (const t of [0.22, 0.42, 0.62]) tube(q, [[len * t, -0.12 * len * t * t + 0.005, 0], [len * (t + 0.16), -0.12 * len * t * t + w * 0.14, -k * w * 0.5]], 0.007, matte(0xb4cc7c));
  return g;
}

// 강낭콩 씨. 콩팥 모양(한쪽은 둥글고 반대쪽 가운데가 살짝 들어감), 들어간 곳에 흰 배꼽
export function kidneyZ(vx, vz) { return vz >= 0 ? vz * 0.46 : vz * 0.36 + 0.17 * Math.exp(-((vx / 0.34) ** 2)) * Math.min(1, -vz * 1.6); }
export function beanSeed(p, x, y, z, s = 1, { c = 0x8e3b32, turn = 0, tilt = 0, scar = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(tilt, turn, 0);
  const geo = new THREE.SphereGeometry(1, 72, 48); const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i); pos.setXYZ(i, vx * 0.66, vy * 0.27, kidneyZ(vx, vz)); }
  geo.computeVertexNormals(); mesh(g, geo, paint(c, { roughness: 0.3 }));
  if (scar) { ball(g, 0, 0, -0.195, 0.17, 0.085, 0.04, matte(0xfbf3dc)); line(g, [-0.11, 0, -0.232], [0.11, 0, -0.232], matte(0x9a8a6a), 0.008); }
  return g;
}
export function cornSeed(p, x, y, z, s = 1, turn = 0) { const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; ball(g, 0, 0, 0, 0.34, 0.16, 0.4, paint(0xf0b73a)); ball(g, 0, 0.02, 0.28, 0.17, 0.12, 0.2, paint(0xf7df9e)); ball(g, 0, 0.13, -0.02, 0.1, 0.04, 0.22, paint(0xfbe9b8)); return g; }
export function sunSeed(p, x, y, z, s = 1, turn = 0) { const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const geo = new THREE.SphereGeometry(1, 40, 24), pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const vz = pos.getZ(i), k = 0.55 + 0.45 * (vz + 1) / 2; pos.setXYZ(i, pos.getX(i) * 0.26 * k, pos.getY(i) * 0.13 * k, vz * 0.5); } geo.computeVertexNormals(); mesh(g, geo, paint(0x3b3a3c)); for (const k of [-0.11, 0, 0.11]) tube(g, [[k * 0.3, 0.09, -0.4], [k, 0.128, 0], [k * 0.9, 0.11, 0.38]], 0.013, matte(0xe9e5da)); return g; }
export function balsamSeed(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); ball(g, 0, 0, 0, 0.17, 0.14, 0.17, matte(0x6e4a2e)); dotsOn(g, 0.17, 0x4f321d); return g; }
function dotsOn(g, r, c) { for (let i = 0; i < 22; i++) { const a = i * 2.4, b = Math.acos(1 - 2 * (i + 0.5) / 22); ball(g, r * sin(b) * cos(a), r * 0.82 * cos(b), r * sin(b) * sin(a), 0.018, 0.015, 0.018, matte(c)); } }

// 흙 상자(앞에서 속이 보인다). 윗면이 y=0
export function soil(p, w = 3, h = 1.5, d = 1.2, { crumbs = 90 } = {}) {
  box(p, w, h, d, matte(0x7a5234), 0, -h / 2, 0, 0.1); box(p, w - 0.04, 0.14, d - 0.04, matte(0x5f3d26), 0, -0.05, 0, 0.06);
  N(crumbs, i => ball(p, (seed(i + 1) - 0.5) * (w - 0.2), -0.12 - seed(i + 9) * (h - 0.25), d / 2 + 0.005, 0.03 + 0.035 * seed(i), 0.026, 0.015, matte([0x8f6440, 0x66442b, 0xa07550][i % 3])));
  N(30, i => ball(p, (seed(i + 33) - 0.5) * (w - 0.2), 0.02, (seed(i + 71) - 0.5) * (d - 0.2), 0.07, 0.04, 0.06, matte(0x6d4830)));
}
export function root(p, from, len, spread = 0.5, n = 6) {
  const m = matte(0xf1e6c8); tube(p, [from, [from[0] + 0.04, from[1] - len * 0.5, from[2]], [from[0] - 0.02, from[1] - len, from[2]]], 0.045, m);
  for (let i = 0; i < n; i++) { const t = (i + 1) / (n + 1), k = i % 2 ? 1 : -1, y = from[1] - len * t * 0.85; tube(p, [[from[0], y, from[2]], [from[0] + k * spread * (1 - t * 0.4) * 0.6, y - 0.08, from[2] + 0.02], [from[0] + k * spread * (1 - t * 0.3), y - 0.26, from[2] + 0.03]], 0.018, m); }
}

// 다 자란 강낭콩 그루. h 키, leaves 잎자루 수, flowers 꽃, pods 꼬투리
export function beanPlant(p, x, y, z, { h = 2.2, leaves = 5, flowers = 0, pods = 0, c = 0x4f8f3a, len = 0.62, droop = 0, stem = 0x6fa04a, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn;
  const bend = droop * h * 0.45;
  const at = t => [0.06 * sin(t * 5) + bend * t * t * t, h * t - droop * h * 0.22 * t * t * t, 0];
  tube(g, N(9, i => at(i / 8)), 0.052, matte(stem));
  for (let i = 0; i < leaves; i++) {
    const t = 0.25 + 0.75 * (i + 0.5) / leaves, a = i * 2.4 + 0.4, base = at(t), tip = [base[0] + 0.45 * cos(a), base[1] + 0.22 - droop * 0.7, base[2] - 0.45 * sin(a)];
    tube(g, [base, [(base[0] + tip[0]) / 2, (base[1] + tip[1]) / 2 + 0.1, (base[2] + tip[2]) / 2], tip], 0.024, matte(stem));
    const rise = 0.14 - droop * 1.15;
    blade(g, tip, len, c, a, rise); blade(g, tip, len * 0.8, c, a + 1.5, rise - 0.05); blade(g, tip, len * 0.8, c, a - 1.5, rise - 0.05);
  }
  const top = at(1); blade(g, top, len * 0.5, c, 0.3, 0.6 - droop * 1.7); blade(g, top, len * 0.45, c, 3.3, 0.7 - droop * 1.7);
  for (let i = 0; i < flowers; i++) { const t = 0.4 + 0.5 * i / Math.max(1, flowers - 1 || 1), k = i % 2 ? 1 : -1, b = at(t), f = [b[0] + k * 0.42, b[1] + 0.12, 0.34]; tube(g, [b, [b[0] + k * 0.22, b[1] + 0.16, 0.2], f], 0.016, matte(stem)); flower(g, f, 0.19, 0xfaf6ef, 0xe9c8dd); }
  for (let i = 0; i < pods; i++) { const t = 0.32 + 0.52 * i / pods, k = i % 2 ? 1 : -1, b = at(t), q = [b[0] + k * 0.3, b[1] + 0.02, 0.34]; tube(g, [b, q], 0.018, matte(stem)); pod(g, q, k); }
  return { g, top: [x + top[0], y + top[1], z], mid: [x, y + h * 0.5, z] };
}
export function flower(p, [x, y, z], r, c = 0xffffff, c2 = c) { const g = grp(p, x, y, z); for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5 + 0.3; const m = ball(g, cos(a) * r * 0.7, sin(a) * r * 0.7, 0, r * 0.62, r * 0.42, r * 0.2, matte(i % 2 ? c : c2)); m.rotation.z = a; } ball(g, 0, 0, r * 0.2, r * 0.3, r * 0.3, r * 0.22, matte(0xf1c23c)); return g; }
export function pod(p, [x, y, z], k = 1, c = 0x86b64a) { const pts = [[x, y, z], [x + k * 0.12, y - 0.34, z + 0.03], [x + k * 0.14, y - 0.7, z + 0.04], [x + k * 0.05, y - 0.95, z + 0.02]]; tube(p, pts, 0.085, paint(c, { roughness: 0.45 })); for (let i = 1; i < 6; i++) { const t = i / 6; ball(p, x + k * (0.12 * sin(t * 2.6) + 0.02), y - 0.86 * t - 0.03, z + 0.05, 0.105, 0.085, 0.095, paint(c, { roughness: 0.45 })); } }

export function pot(p, x, z, s = 1, c = 0xc4744a) { const g = grp(p, x, 0, z); g.scale.setScalar(s); lathe(g, [[0, 0], [0.62, 0], [0.82, 1.0], [0.92, 1.0], [0.92, 1.18], [0.78, 1.18], [0.74, 1.05], [0, 1.02]], matte(c)); cyl(g, 0.76, 0.76, 0.05, matte(0x5f3d26), 0, 1.07, 0); N(26, i => { const a = i * 2.4, r = 0.66 * sqrt((i + 0.5) / 26); ball(g, r * cos(a), 1.11, r * sin(a), 0.07, 0.035, 0.06, matte(0x74503a)); }); return g; }

// 솜을 깐 둥근 접시
export function petri(p, x, z, r = 1.35, { wet = false } = {}) {
  const g = grp(p, x, 0, z);
  lathe(g, [[0, 0.02], [r, 0.02], [r + 0.03, 0.08], [r + 0.03, 0.42], [r - 0.02, 0.42], [r - 0.05, 0.08], [0, 0.07]], glass(0xc9e6f0, 0.3));
  torus(g, r + 0.005, 0.025, paint(0x9fc3cf), 0, 0.42, 0).rotation.x = H;
  if (wet) cyl(g, r - 0.08, r - 0.08, 0.16, glass(0x6fc0e8, 0.45), 0, 0.14, 0);
  N(120, i => { const a = i * 2.4, k = (r - 0.3) * sqrt((i + 0.5) / 120); ball(g, k * cos(a), 0.14 + 0.04 * seed(i), k * sin(a), 0.19, 0.1, 0.19, matte(wet ? 0xe4eef0 : 0xfbfaf6)); });
  return g;
}

// 배추흰나비 애벌레. 몸마디가 이어진 초록 몸
export function caterpillar(p, pts, r = 0.16, c = 0x8fb83c, head = 0x86a83a) {
  const curve = new THREE.CatmullRomCurve3(pts.map(V)), n = 22;
  for (let i = 0; i <= n; i++) { const q = curve.getPoint(i / n), k = r * (i < 2 ? 0.7 : i > n - 2 ? 0.85 : 1); ball(p, q.x, q.y, q.z, k, k, k, matte(c)); if (i % 2 === 0) ball(p, q.x, q.y - k * 0.8, q.z + k * 0.5, k * 0.28, k * 0.3, k * 0.28, matte(0x6f8c2e)); for (let j = 0; j < 5; j++) { const a = seed(i * 7 + j) * 6.28, b = seed(i * 5 + j + 3) * 1.4; ball(p, q.x + k * sin(b) * cos(a), q.y + k * cos(b), q.z + k * sin(b) * sin(a), 0.012, 0.012, 0.012, matte(0xd9e59a)); } }
  tube(p, N(12, i => { const q = curve.getPoint(i / 11); return [q.x, q.y + r * 0.98, q.z]; }), 0.012, matte(0xd8d85a));
  const e = curve.getPoint(1); ball(p, e.x + r * 0.55, e.y - r * 0.05, e.z, r * 0.72, r * 0.72, r * 0.72, matte(head)); for (const k of [-1, 1]) ball(p, e.x + r * 1.1, e.y + r * 0.12, e.z + k * r * 0.3, r * 0.11, r * 0.11, r * 0.11, matte(0x2e3338));
}

// 장수풍뎅이 번데기(수컷, 뿔 모양이 보인다)
export function beetlePupa(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const c = paint(0xc97a2e, { roughness: 0.42 }), d = paint(0xa85c1f, { roughness: 0.42 });
  ball(g, -0.45, 0, 0, 0.78, 0.45, 0.46, c); for (let i = 0; i < 6; i++) { const t = -1.08 + i * 0.19; const m = torus(g, 0.45 * sqrt(Math.max(0.15, 1 - ((t + 0.45) / 0.78) ** 2)), 0.02, matte(0x8a4a1a), t, 0, 0); m.rotation.y = H; }
  ball(g, 0.3, 0.02, 0, 0.46, 0.48, 0.48, c); ball(g, 0.76, -0.04, 0, 0.3, 0.33, 0.33, d);
  tube(g, [[0.92, -0.08, 0], [1.38, -0.05, 0.02], [1.6, 0.14, 0.02]], 0.085, d); for (const k of [-1, 1]) ball(g, 1.62, 0.17, k * 0.07, 0.075, 0.075, 0.075, d);
  for (const k of [-1, 1]) { tube(g, [[0.55, 0.0, 0.36 * k], [0.2, -0.3, 0.45 * k], [-0.35, -0.34, 0.36 * k]], 0.075, d); tube(g, [[0.4, 0.3, 0.3 * k], [0.0, 0.14, 0.47 * k], [-0.5, -0.04, 0.42 * k]], 0.09, c); }
  return g;
}

// 잠자리 애벌레(물속에서 산다)
export function naiad(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const c = matte(0x7a6a3a), d = matte(0x5a4a28);
  for (let i = 0; i < 9; i++) { const t = i / 8, k = 0.3 * sin(PI * (0.22 + 0.7 * t)); ball(g, -1.0 + 1.0 * t, 0.3, 0, 0.11, k * 0.62, k, i % 2 ? c : matte(0x8a7a46)); }
  ball(g, 0.2, 0.34, 0, 0.3, 0.22, 0.26, c); ball(g, 0.55, 0.36, 0, 0.2, 0.18, 0.3, c);
  for (const k of [-1, 1]) { ball(g, 0.64, 0.44, 0.24 * k, 0.11, 0.11, 0.11, d); tube(g, [[0.7, 0.45, 0.1 * k], [0.95, 0.55, 0.22 * k]], 0.015, d);
    for (const [a, q] of [[0.3, 0.75], [0.12, 0.05], [-0.08, -0.6]]) tube(g, [[a, 0.28, 0.22 * k], [a + (q - a) * 0.4, 0.42, 0.55 * k], [q, 0.02, 0.72 * k]], 0.035, d);
    const w = ball(g, -0.12, 0.48, 0.1 * k, 0.34, 0.035, 0.1, d); w.rotation.y = 0.18 * k; }
  for (const k of [-0.07, 0, 0.07]) tube(g, [[-1.02, 0.3, k], [-1.2, 0.3 + Math.abs(k), k * 1.6]], 0.02, d);
  return g;
}

// 서 있는 개. pup이면 머리가 크고 다리가 짧은 강아지
export function dog(p, x, z, s = 1, { c = 0xc98a4a, c2 = 0xf7ead0, pup = false, turn = 0 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn;
  const m = matte(c), w = matte(c2), k = matte(0x241c17), ear = matte(0x8a5428);
  const by = pup ? 0.72 : 1.18, bx = pup ? 0.62 : 1;
  sweep(g, [[-0.78 * bx, by + 0.03, 0, 0.33], [-0.2 * bx, by - 0.03, 0, 0.33], [0.45 * bx, by + 0.05, 0, 0.43]], m);
  sweep(g, [[-0.3 * bx, by - 0.13, 0.02, 0.24], [0.52 * bx, by - 0.08, 0.02, 0.35]], w);
  const hx = 0.98 * bx + (pup ? 0.1 : 0), hy = by + (pup ? 0.55 : 0.74);
  sweep(g, [[0.52 * bx, by + 0.14, 0, 0.3], [hx - 0.08, hy - 0.12, 0, 0.23]], m);
  const hr = pup ? 0.45 : 0.36;
  ball(g, hx, hy, 0, hr, hr * 0.95, hr * 0.93, m);
  const mz = pup ? 0.42 : 0.62;
  sweep(g, [[hx + 0.18, hy - 0.09, 0, 0.21], [hx + mz, hy - 0.16, 0, 0.13]], w);
  sweep(g, [[hx + 0.2, hy + 0.01, 0, 0.14], [hx + mz - 0.04, hy - 0.1, 0, 0.09]], m);
  ball(g, hx + mz + 0.11, hy - 0.12, 0, 0.085, 0.075, 0.095, k);
  line(g, [hx + 0.3, hy - 0.27, 0.15], [hx + mz + 0.02, hy - 0.24, 0.1], k, 0.014);
  for (const q of [-1, 1]) {
    ball(g, hx + hr * 0.74, hy + 0.08, hr * 0.58 * q, 0.062, 0.072, 0.062, k); ball(g, hx + hr * 0.82, hy + 0.11, hr * 0.62 * q, 0.02, 0.02, 0.02, matte(0xffffff));
    sweep(g, [[hx - 0.08, hy + hr * 0.72, hr * 0.62 * q, 0.1], [hx - 0.12, hy + hr * 0.2, hr * 1.02 * q, 0.15], [hx - 0.08, hy - hr * 0.62, hr * 1.02 * q, 0.09]], ear);
  }
  for (const q of [-1, 1]) {
    const fx = 0.46 * bx, rx = -0.66 * bx;
    sweep(g, [[fx, by - 0.02, 0.25 * q, 0.19], [fx + 0.02, by * 0.45, 0.26 * q, 0.105], [fx + 0.05, 0.13, 0.26 * q, 0.095]], m);
    ball(g, fx + 0.13, 0.09, 0.26 * q, 0.17, 0.09, 0.12, w);
    sweep(g, [[rx, by + 0.02, 0.23 * q, 0.27], [rx + 0.2, by * 0.62, 0.27 * q, 0.15], [rx - 0.14, by * 0.32, 0.27 * q, 0.095], [rx - 0.04, 0.13, 0.27 * q, 0.09]], m);
    ball(g, rx + 0.07, 0.09, 0.27 * q, 0.17, 0.09, 0.12, w);
  }
  sweep(g, [[-0.98 * bx, by + 0.16, 0, 0.13], [-1.32 * bx, by + 0.46, 0, 0.1], [-1.3 * bx, by + (pup ? 0.72 : 0.86), 0, 0.07]], m);
  ball(g, -1.3 * bx, by + (pup ? 0.76 : 0.9), 0, 0.085, 0.085, 0.085, w);
  return g;
}

// 배추흰나비 알: 길쭉한 옥수수 모양, 세로 줄무늬
export function butterflyEgg(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const prof = [[0.001, 0], [0.36, 0.04], [0.52, 0.3], [0.56, 0.72], [0.5, 1.18], [0.38, 1.58], [0.22, 1.86], [0.09, 1.98], [0.001, 2.0]];
  const geo = new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(...q)), 144), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i), a = Math.atan2(vz, vx), k = 1 + 0.11 * (Math.abs(cos(a * 6)) ** 0.5 - 0.6) + 0.012 * sin(vy * 30); pos.setXYZ(i, vx * k, vy, vz * k); }
  geo.computeVertexNormals(); mesh(g, geo, paint(0xf2cf4a, { roughness: 0.38 }));
  return g;
}

// 개구리의 한살이. 몸 가운데가 (0,0,0), 머리는 +x
export function tadpole(p, { hind = false, front = false, tail = 1 } = {}) {
  const m = matte(0x54583a), belly = matte(0x7d8054), eye = matte(0x15120e);
  sweep(p, [[-0.15, 0.3, 0, 0.3], [0.45, 0.32, 0, 0.42], [0.8, 0.32, 0, 0.3]], m);
  const L = 2.0 * tail;
  const fin = new THREE.Shape(); fin.moveTo(0, -0.24); fin.quadraticCurveTo(-L * 0.55, -0.42, -L, 0); fin.quadraticCurveTo(-L * 0.55, 0.42, 0, 0.24);
  const f = mesh(p, new THREE.ShapeGeometry(fin, 32), matte(0x9a9c70, { side: THREE.DoubleSide, transparent: true, opacity: 0.75 }), -0.2, 0.3, 0); f.rotation.x = -H;
  sweep(p, [[-0.2, 0.3, 0, 0.17], [-0.2 - L * 0.9, 0.3, 0, 0.025]], m, 60);
  for (const q of [-1, 1]) {
    ball(p, 0.86, 0.55, 0.2 * q, 0.1, 0.1, 0.1, belly); ball(p, 0.9, 0.62, 0.21 * q, 0.06, 0.05, 0.06, eye);
    if (hind) { sweep(p, [[-0.1, 0.2, 0.24 * q, 0.11], [0.3, 0.16, 0.72 * q, 0.085], [-0.35, 0.12, 0.82 * q, 0.06], [-0.7, 0.08, 1.02 * q, 0.04]], m, 30); for (const t of [-0.14, 0, 0.14]) sweep(p, [[-0.68, 0.08, 1.0 * q, 0.03], [-0.92, 0.06, 1.05 * q + t, 0.022]], m, 16); }
    if (front) { sweep(p, [[0.62, 0.2, 0.24 * q, 0.085], [0.62, 0.14, 0.62 * q, 0.055], [0.95, 0.07, 0.72 * q, 0.04]], m, 30); for (const t of [-0.1, 0.02, 0.14]) sweep(p, [[0.95, 0.07, 0.72 * q, 0.028], [1.14, 0.05, 0.72 * q + t, 0.02]], m, 12); }
  }
}
export function frog(p) {
  const m = matte(0x5f9a3a), d = matte(0x3f6b28), y = matte(0xd9d79a), k = matte(0x15120e);
  sweep(p, [[-0.55, 0.36, 0, 0.3], [0.05, 0.55, 0, 0.5], [0.6, 0.72, 0, 0.36]], m);
  sweep(p, [[-0.25, 0.3, 0, 0.3], [0.55, 0.52, 0, 0.32]], y);
  ball(p, 0.84, 0.8, 0, 0.4, 0.28, 0.42, m);
  line(p, [1.2, 0.72, -0.16], [1.2, 0.72, 0.16], d, 0.018);
  for (const q of [-1, 1]) {
    ball(p, 0.84, 1.03, 0.26 * q, 0.18, 0.18, 0.18, m); ball(p, 0.94, 1.08, 0.31 * q, 0.11, 0.11, 0.1, matte(0xe7b83a)); ball(p, 1.02, 1.1, 0.34 * q, 0.058, 0.062, 0.05, k);
    sweep(p, [[-0.45, 0.4, 0.34 * q, 0.24], [0.2, 0.44, 0.82 * q, 0.15], [-0.55, 0.15, 0.82 * q, 0.1], [0.05, 0.07, 1.08 * q, 0.06]], m, 30);
    sweep(p, [[0.5, 0.5, 0.3 * q, 0.13], [0.68, 0.24, 0.6 * q, 0.085], [0.92, 0.07, 0.62 * q, 0.055]], m, 30);
    for (const t of [-0.16, 0, 0.16]) { sweep(p, [[0.92, 0.06, 0.62 * q, 0.035], [1.16, 0.04, 0.62 * q + t, 0.026]], m, 14); sweep(p, [[0.05, 0.06, 1.08 * q, 0.035], [0.4, 0.04, 1.1 * q + t, 0.026]], m, 16); }
    for (const [a, b] of [[-0.2, 0.3], [0.2, 0.18]]) ball(p, a, 0.55 + 0.42 * sqrt(Math.max(0.1, 1 - (b / 0.5) ** 2)), b * q, 0.09, 0.03, 0.08, d);
  }
}
export function frogEggs(p) {
  N(26, i => { const a = i * 2.39996, r = 0.34 * sqrt(i + 0.4), x = r * cos(a), z = r * sin(a) * 0.82, y = 0.3 + 0.12 * (i % 3 === 0); ball(p, x, y, z, 0.34, 0.3, 0.34, glass(0xd8eef2, 0.34)); ball(p, x, y + 0.04, z, 0.13, 0.13, 0.13, matte(0x1d1a16)); });
}

// 망으로 만든 사육 상자 틀
export function cage(p, w = 3.4, h = 2.8, d = 2.2) {
  const f = paint(0x2f6b4a), t = 0.1;
  for (const x of [-1, 1]) for (const z of [-1, 1]) box(p, t, h, t, f, x * w / 2, h / 2, z * d / 2, 0.02);
  for (const y of [0.05, h]) { for (const z of [-1, 1]) box(p, w + t, t, t, f, 0, y, z * d / 2, 0.02); for (const x of [-1, 1]) box(p, t, t, d, f, x * w / 2, y, 0, 0.02); }
  const m = matte(0xbdc9c2, { transparent: true, opacity: 0.55 });
  for (let i = 1; i < 12; i++) { const x = -w / 2 + i * w / 12; line(p, [x, 0.05, -d / 2], [x, h, -d / 2], m, 0.008); }
  for (let j = 1; j < 10; j++) { const y = j * h / 10; line(p, [-w / 2, y, -d / 2], [w / 2, y, -d / 2], m, 0.008); for (const x of [-1, 1]) line(p, [x * w / 2, y, -d / 2], [x * w / 2, y, d / 2], m, 0.008); }
  for (let i = 1; i < 8; i++) for (const x of [-1, 1]) line(p, [x * w / 2, 0.05, -d / 2 + i * d / 8], [x * w / 2, h, -d / 2 + i * d / 8], m, 0.008);
  box(p, w, 0.08, d, matte(0xf1ead8), 0, 0.02, 0, 0.02);
}

export function ruler(p, x, y, z, len = 4, { marks = 5 } = {}) { const g = grp(p, x, y, z); box(g, len, 0.06, 0.6, paint(0xf4d672), 0, 0, 0, 0.02); const u = (len - 0.3) / marks, k = matte(0x2b3340); for (let i = 0; i <= marks * 5; i++) { const big = i % 5 === 0, xx = -len / 2 + 0.15 + i * u / 5; box(g, 0.018, 0.012, big ? 0.24 : 0.13, k, xx, 0.035, -0.3 + (big ? 0.13 : 0.08), 0.002); } return g; }
