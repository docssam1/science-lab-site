// 3-1 3단원 「식물의 생활」 전용 부품: 잎, 부레옥잠, 물가 단면, 선인장, 가시 열매.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball } from './parts-water.js';
const { grp, mesh, line, matte, paint, tube } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs } = Math;
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const V = a => new THREE.Vector3(...a);
export const GREEN = 0x5f9e3e, VEIN = 0xcfe39a, STALK = 0x8fb34e;

// ── 잎몸 윤곽(길이 방향 +y)
const side = (n, len, wid, fn) => N(n + 1, i => { const t = i / n; return [wid * fn(t), len * t]; });
const mirror = pts => [...pts, ...pts.slice(1, -1).reverse().map(([x, y]) => [-x, y])];
const oval = t => sin(PI * t ** 0.78) ** 0.85 * (1 - 0.12 * t);
const palmShape = (R, lobes) => { const span = (lobes >= 7 ? 0.74 : 0.66) * PI, angs = N(lobes, i => -span + i * 2 * span / (lobes - 1)); return { c: [0, 0.3 * R], angs, lens: angs.map(a => R * (1.04 - 0.55 * (abs(a) / span) ** 1.7)) }; };
export const OUT = {
  oval: (len = 3, wid = 0.95) => mirror(side(80, len, wid, oval)),
  tooth: (len = 3, wid = 0.95, k = 15) => mirror(side(k * 8, len, wid, t => { const s = (t * k) % 1; return oval(t) * (t < 0.08 || t > 0.95 ? 1 : 0.9 + 0.16 * (s < 0.78 ? s / 0.78 : (1 - s) / 0.22)); })),
  long: (len = 4.2, wid = 0.36) => mirror(side(60, len, wid, t => sin(PI * t ** 0.62) ** 0.7 * (1 - 0.35 * t))),
  // 손바닥 모양 잎: 넓은 잎몸 한 장이 5~7갈래. 갈래 아래쪽은 이어지고 가장자리에 작은 톱니가 있다.
  palm: (R = 1.7, lobes = 7, teeth = true) => {
    const { c, angs, lens } = palmShape(R, lobes), at = (a, r) => [c[0] + sin(a) * r, c[1] + cos(a) * r];
    const sinus = angs.slice(1).map((a, i) => at((a + angs[i]) / 2, 0.47 * Math.min(lens[i], lens[i + 1])));
    const base = [0, 0.06], out = [base];
    // 골(S)에서 갈래 끝(T)까지. 가운데가 볼록하고 끝이 뾰족하다.
    const edge = (S, T, sign, L) => { const dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy), nx = sign * -dy / d, ny = sign * dx / d;
      return N(25, j => { const f = (j + 1) / 26, t = (f * 6) % 1, saw = teeth && f > 0.1 && f < 0.92 ? 0.03 * R * (t < 0.75 ? t / 0.75 : (1 - t) / 0.25) : 0, w = 0.095 * L * sin(PI * f ** 0.6) * (1 - 0.35 * f) + saw * (1 - 0.4 * f); return [S[0] + dx * f + nx * w, S[1] + dy * f + ny * w]; }); };
    angs.forEach((a, i) => { const L = lens[i], T = at(a, L), S0 = i ? sinus[i - 1] : base, S1 = i < lobes - 1 ? sinus[i] : base;
      out.push(...edge(S0, T, 1, L), T, ...edge(S1, T, -1, L).reverse()); if (i < lobes - 1) out.push(S1); });
    return out;
  },
  fan: (R = 2.5) => { const out = [[0, 0]]; for (let i = 0; i <= 60; i++) { const t = i / 60, a = -0.34 * PI + 0.68 * PI * t, notch = 1 - 0.22 * Math.exp(-(((t - 0.5) / 0.045) ** 2)), r = R * (0.95 + 0.04 * sin(t * 43)) * notch; out.push([sin(a) * r, cos(a) * r]); } return out; },
};
export const VEINS = {
  net: (len = 3, wid = 0.95) => [[[0, 0], [0, len * 0.95]], ...[-1, 1].flatMap(k => N(5, i => { const y = len * (0.1 + i * 0.15), w = wid * oval((y + len * 0.17) / len); return [[0, y], [k * w * 0.45, y + len * 0.08], [k * w * 0.86, y + len * 0.2]]; }))],
  netFine: (len = 3, wid = 0.95) => [...VEINS.net(len, wid), ...[-1, 1].flatMap(k => N(8, i => { const y = len * (0.14 + i * 0.09), x = k * wid * (0.2 + 0.28 * seed(i + k + 3)); return [[x * 0.6, y], [x, y + len * 0.06], [x * 1.35, y + len * 0.075]]; }))],
  para: (len = 4.2, wid = 0.36) => [-0.62, -0.31, 0, 0.31, 0.62].map(k => N(12, i => { const t = 0.02 + 0.93 * i / 11; return [k * wid * sin(PI * t ** 0.62) ** 0.7 * (1 - 0.35 * t), len * t]; })),
  palm: (R = 1.7, lobes = 7) => { const { c, angs, lens } = palmShape(R, lobes); return [[[0, 0], c], ...angs.map((a, i) => [c, [sin(a) * lens[i] * 0.5, c[1] + cos(a) * lens[i] * 0.5], [sin(a) * lens[i] * 0.95, c[1] + cos(a) * lens[i] * 0.95]])]; },
  fan: (R = 2.5) => N(13, i => { const a = -0.3 * PI + 0.6 * PI * i / 12; return [[0, 0], [sin(a) * R * 0.45, cos(a) * R * 0.45], [sin(a) * R * 0.86, cos(a) * R * 0.86]]; }),
};
// 잎 한 장. 잎자루는 -y, 잎은 XY 평면(앞을 봄)
export function blade(p, outline, veins, { color = GREEN, vein = VEIN, stalk = 0.9, cup = 0.05, vr = 0.022, x = 0, y = 0, z = 0, s = 1, rz = 0, rx = 0, ry = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(rx, ry, rz);
  const sh = new THREE.Shape(); outline.forEach(([a, b], i) => i ? sh.lineTo(a, b) : sh.moveTo(a, b)); sh.closePath();
  const bend = (a, b) => cup * a * a - 0.015 * (b - 1.4) ** 2;
  let geo = new THREE.ExtrudeGeometry(sh, { depth: 0.025, bevelEnabled: false, curveSegments: 4 });
  // 굽힘이 보이도록 삼각형을 잘게 나눈다
  geo = subdivide(geo, 0.22);
  const a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, a.getZ(i) + bend(a.getX(i), a.getY(i)));
  geo.computeVertexNormals(); mesh(g, geo, matte(color, { side: THREE.DoubleSide, roughness: 0.62 }));
  for (const v of veins) { const pts = v.map(([a, b]) => [a, b, bend(a, b) + 0.045]); tube(g, pts.length === 2 ? [pts[0], [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2, bend((pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2) + 0.045], pts[1]] : pts, vr, matte(vein), { n: 30 }); }
  if (stalk) tube(g, [[0, -stalk, -0.02], [0.03, -stalk * 0.5, 0.02], [0, 0.04, bend(0, 0) + 0.02]], 0.055, matte(STALK), { n: 24 });
  return { g, at: (a, b) => [a, b, bend(a, b) + 0.06] };
}
function subdivide(geo, max) {
  const g = geo.index ? geo.toNonIndexed() : geo, a = g.attributes.position, out = [];
  const rec = (p, q, r, d) => { const l = [p.distanceTo(q), q.distanceTo(r), r.distanceTo(p)], m = Math.max(...l); if (m < max || d > 9) { out.push(p, q, r); return; } if (l[0] === m) { const c = p.clone().lerp(q, 0.5); rec(p, c, r, d + 1); rec(c, q, r, d + 1); } else if (l[1] === m) { const c = q.clone().lerp(r, 0.5); rec(p, q, c, d + 1); rec(p, c, r, d + 1); } else { const c = r.clone().lerp(p, 0.5); rec(p, q, c, d + 1); rec(c, q, r, d + 1); } };
  for (let i = 0; i < a.count; i += 3) rec(new THREE.Vector3().fromBufferAttribute(a, i), new THREE.Vector3().fromBufferAttribute(a, i + 1), new THREE.Vector3().fromBufferAttribute(a, i + 2), 0);
  return new THREE.BufferGeometry().setFromPoints(out);
}
// 바늘잎 묶음
export function needles(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const wood = matte(0x8a6a44);
  tube(g, [[-0.9, -0.2, 0], [0, 0.35, 0], [0.55, 1.5, 0]], 0.09, wood);
  [[-0.55, 0.02, -0.5], [-0.05, 0.33, 0.55], [0.14, 0.68, -0.75], [0.3, 0.95, 0.7], [0.45, 1.25, -0.3], [0.55, 1.5, 0.1]].forEach(([a, b, t], i) => N(5, k => { const an = t + (k - 2) * 0.13; line(g, [a, b, 0.02 * k], [a + sin(an) * 1.5, b + cos(an) * 1.5, 0.05 * k + 0.1 * seed(i)], matte(k % 2 ? 0x3f7d3c : 0x54934a), 0.022); }));
}
// 여러 작은 잎이 달린 겹잎
export function compound(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); tube(g, [[0, -0.6, 0], [0.04, 1.4, 0], [0, 3.3, 0]], 0.04, matte(STALK));
  const one = (a, b, r) => blade(g, OUT.oval(1.05, 0.34), VEINS.net(1.05, 0.34), { x: a, y: b, z: 0.02, rz: r, stalk: 0.08, vr: 0.012, color: 0x6aa844 });
  N(5, i => { one(-0.08, 0.35 + i * 0.6, H - 0.25); one(0.08, 0.35 + i * 0.6, -H + 0.25); }); one(0, 3.25, 0);
}
// 부레옥잠 한 포기. 물 위 높이 0
export function hyacinth(p, x, y, z, s = 1, { flower = false, roots = true, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const leafM = matte(0x4f9440, { roughness: 0.45, side: THREE.DoubleSide }), bulb = paint(0x86b84a, { roughness: 0.42 });
  const at = {};
  N(7, i => { const a = i * 2 * PI / 7 + 0.35, hi = i % 2, q = grp(g, 0, 0.02, 0); q.rotation.y = a;
    const tip = [0, 0.62 + 0.38 * hi, 0.72 - 0.2 * hi];
    tube(q, [[0, 0, 0], [0, 0.18, 0.28], [0, 0.32 + 0.2 * hi, 0.52], tip], 0.055, bulb);
    const b = ball(q, 0, 0.2 + 0.05 * hi, 0.34, 0.17, 0.33, 0.17, bulb); b.rotation.x = 0.85;
    const sh = new THREE.SphereGeometry(1, 36, 18); const bl = mesh(q, sh, leafM, 0, tip[1] + 0.16, tip[2] + 0.1); bl.scale.set(0.36, 0.3, 0.05); bl.rotation.x = 0.5;
    for (const k of [-0.14, 0, 0.14]) line(q, [0, tip[1] - 0.06, tip[2] + 0.11], [k, tip[1] + 0.36, tip[2] + 0.22], matte(0x8fbf66), 0.006);
    if (i === 0) at.petiole = a; });
  if (roots) N(34, i => { const a = i * 2.4, r = 0.18 * sqrt(seed(i + 2)), d = 0.7 + 0.55 * seed(i + 5); const pts = [[r * cos(a), -0.02, r * sin(a)], [r * cos(a) * 1.7, -d * 0.5, r * sin(a) * 1.7], [r * cos(a) * 2.1 + 0.06 * sin(i), -d, r * sin(a) * 1.9]]; tube(g, pts, 0.012, matte(0x4a3550), { n: 14 }); N(3, k => line(g, pts[1], [pts[1][0] + (seed(i + k) - 0.5) * 0.24, pts[1][1] - 0.1 - 0.1 * k, pts[1][2] + (seed(i + k + 8) - 0.5) * 0.2], matte(0x6a5170), 0.005)); });
  if (flower) { line(g, [0, 0, 0], [0.05, 1.45, 0], matte(0x86b84a), 0.04); N(7, i => { const yy = 1.05 + i * 0.1, a = i * 2.4; N(6, k => { const t = k * PI / 3; const m = ball(g, 0.05 + 0.14 * cos(a) + 0.09 * cos(t), yy + 0.09 * sin(t), 0.14 * sin(a), 0.07, 0.07, 0.03, matte(0xb7a0dc)); }); ball(g, 0.05 + 0.14 * cos(a), yy, 0.14 * sin(a) + 0.03, 0.035, 0.035, 0.035, matte(0xf2cf4a)); }); }
  return g;
}
// 부레옥잠 잎자루를 자른 면(앞을 봄)
export function petioleFace(p, x, y, z, r = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(r);
  mesh(g, new THREE.CircleGeometry(1, 72), matte(0xeef3d8), 0, 0, 0);
  const wall = matte(0xa9c57a);
  const cells = [[0, 0, 0.17]]; N(7, i => { const a = i * 2 * PI / 7; cells.push([0.36 * cos(a), 0.36 * sin(a), 0.17]); }); N(13, i => { const a = i * 2 * PI / 13 + 0.2; cells.push([0.71 * cos(a), 0.71 * sin(a), 0.165]); });
  for (const [a, b, c] of cells) { mesh(g, new THREE.CircleGeometry(c, 7), matte(0x7c9758), a, b, 0.012); mesh(g, new THREE.TorusGeometry(c, 0.026, 8, 7), wall, a, b, 0.02); }
  N(60, i => { const a = i * 2.4, k = 0.96 * sqrt(seed(i + 3)); ball(g, k * cos(a), k * sin(a), 0.015, 0.022, 0.022, 0.012, matte(0xd9e6b4)); });
  mesh(g, new THREE.TorusGeometry(1, 0.075, 14, 90), matte(0x6fa33f), 0, 0, 0);
}
// 선인장(기둥 꼴, 골과 가시)
export function cactus(p, x, y, z, h = 2.6, r = 0.42, { arms = true, spines = true, color = 0x4f8f52 } = {}) {
  const g = grp(p, x, y, z);
  const ribbed = (par, len, rad) => {
    const geo = new THREE.CylinderGeometry(rad, rad, len, 120, 24, true), a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) { const X = a.getX(i), Z = a.getZ(i), an = Math.atan2(Z, X), k = 1 + 0.09 * abs(cos(an * 6)) - 0.05; a.setX(i, X * k); a.setZ(i, Z * k); }
    geo.computeVertexNormals(); const m = matte(color, { roughness: 0.55 }); mesh(par, geo, m, 0, len / 2, 0); ball(par, 0, len, 0, rad * 1.03, rad * 0.8, rad * 1.03, m);
    if (spines) N(12, i => { const an = i * PI / 6, ex = cos(an), ez = sin(an); N(Math.floor(len / 0.22), k => { const yy = 0.16 + k * 0.22, q = rad * 1.04; ball(par, ex * q, yy, ez * q, 0.028, 0.028, 0.028, matte(0xd9c99a)); for (const d of [-0.11, 0, 0.11]) line(par, [ex * q, yy, ez * q], [ex * (q + 0.16) - ez * d, yy + 0.05 - abs(d) * 0.3, ez * (q + 0.16) + ex * d], matte(0xf1e6c4), 0.006); }); });
  };
  ribbed(g, h, r);
  if (arms) for (const [s, at, len] of [[-1, 0.46, 0.85], [1, 0.62, 0.62]]) { tube(g, [[0, h * at, 0], [s * r * 1.8, h * at + 0.02, 0], [s * r * 2.3, h * at + 0.3, 0]], r * 0.46, matte(color)); const q = grp(g, s * r * 2.3, h * at + 0.26, 0); ribbed(q, len, r * 0.5); }
  return g;
}
// 갈고리 가시가 난 도꼬마리 열매
export function burr(p, x, y, z, s = 1, { rz = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.z = rz;
  ball(g, 0, 0, 0, 0.62, 1.05, 0.62, matte(0x93a44a));
  const m = matte(0x7f8a38), tipM = matte(0x9a6a34);
  N(110, i => { const u = 1 - 2 * (i + 0.5) / 110, q = sqrt(1 - u * u), a = i * 2.39996, d = [q * cos(a), u, q * sin(a)];
    const base = [d[0] * 0.6, d[1] * 1.02, d[2] * 0.6], n = [d[0], d[1] * 0.62, d[2]], l = Math.hypot(...n), nn = n.map(v => v / l);
    const mid = base.map((v, k) => v + nn[k] * 0.3), up = [-nn[1] * nn[0], 1 - nn[1] * nn[1], -nn[1] * nn[2]], ul = Math.hypot(...up) || 1;
    const u1 = mid.map((v, k) => v + nn[k] * 0.07 + up[k] / ul * 0.07), u2 = mid.map((v, k) => v + up[k] / ul * 0.13);
    tube(g, [base, mid], 0.028, m, { n: 6 }); tube(g, [mid, u1, u2], 0.018, tipM, { n: 12 }); });
  return g;
}
// 옆에서 본 땅 단면(윤곽을 밀어서 만듦)
export function slab(p, pts, depth, mat, z = 0) {
  const sh = new THREE.Shape(); pts.forEach(([a, b], i) => i ? sh.lineTo(a, b) : sh.moveTo(a, b)); sh.closePath();
  return mesh(p, new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }), mat, 0, 0, z - depth / 2);
}
export const water = (p, pts, depth, z = 0, color = 0x63bfe0, o = 0.3) => { const m = slab(p, pts, depth, new THREE.MeshPhysicalMaterial({ color, roughness: 0.1, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide }), z); m.userData.noShadow = true; m.renderOrder = 4; return m; };
