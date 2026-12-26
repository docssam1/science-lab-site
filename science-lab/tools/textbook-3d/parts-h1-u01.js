// 고1 통합과학1 1단원 「과학의 기초」 3D 부품: 크기 사다리의 물체, 측정 도구, 원자시계, 센서, 관측 장비.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball, beaker, pool } from './parts-water.js';
import { N, cl, ss, mix, noise, fbm, child, tree, grass } from './parts-land.js';
import { art, canvas, isHi, field, galaxyFace } from './parts-m22-u04.js';
const { grp, box, cyl, torus, lathe, tube, line, paint, matte, metal, glass, mesh } = P, PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, hypot, exp, max, min, pow, round } = Math;
export { art, canvas };
export const V = q => new THREE.Vector3(...q);
export const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
export const hush = m => { m.userData.noShadow = true; return m; };
export const soft = (c, o, x = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.1, transparent: true, opacity: o, depthWrite: false, clearcoat: 1, ...x });
const od = (m, n) => { m.renderOrder = n; return m; };
const aim = (m, a, b) => { m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(b).sub(V(a)).normalize()); return m; };

// 굵기가 변하는 관. r(t)는 0~1에서의 반지름
export function taper(p, pts, r, mat, { seg = 64, around = 24 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), fr = c.computeFrenetFrames(seg, false), pos = [], idx = [];
  for (let i = 0; i <= seg; i++) { const t = i / seg, o = c.getPointAt(t), q = r(t); for (let k = 0; k <= around; k++) { const a = k / around * 2 * PI, v = o.clone().addScaledVector(fr.normals[i], cos(a) * q).addScaledVector(fr.binormals[i], sin(a) * q); pos.push(v.x, v.y, v.z); } }
  for (let i = 0; i < seg; i++) for (let k = 0; k < around; k++) { const a = i * (around + 1) + k, b = a + around + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return mesh(p, g, mat);
}
// 울퉁불퉁한 구(겉면을 노이즈로 밀어낸다)
export function lumpy(p, x, y, z, r, mat, { amp = 0.05, f = 4, seg = 160, color = null } = {}) {
  const g = new THREE.SphereGeometry(r, seg, round(seg * 0.6)), a = g.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const u = a.getX(i) / r, v = a.getY(i) / r, w = a.getZ(i) / r, n = fbm(u * f + v * 1.7, w * f - v * 2.3) + 0.5 * fbm(v * f * 2.1 + 3, u * f * 2.1 + w), k = 1 + amp * n * 2; a.setXYZ(i, u * r * k, v * r * k, w * r * k); if (color) { const c = color(n, u, v, w); col.push(c.r, c.g, c.b); } }
  if (color) { g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); mat.vertexColors = true; mat.color.set(0xffffff); }
  g.computeVertexNormals(); return mesh(p, g, mat, x, y, z);
}

// ── 수소 원자: 작은 원자핵과 전자 구름(가운데일수록 짙다)
export function atom(p, x, y, z, R = 1.5) {
  const K = 900, q = canvas(K, K, (g, W) => {
    const c = W / 2, v = g.createRadialGradient(c, c, 0, c, c, c);
    v.addColorStop(0, 'rgba(96,128,232,0.78)'); v.addColorStop(0.28, 'rgba(112,146,236,0.55)'); v.addColorStop(0.55, 'rgba(140,170,240,0.27)'); v.addColorStop(0.82, 'rgba(160,188,244,0.1)'); v.addColorStop(1, 'rgba(170,196,246,0)'); g.fillStyle = v; g.fillRect(0, 0, W, W);
    for (let i = 0; i < 5200; i++) { const rr = -0.15 * Math.log(seed(i + 1) * seed(i + 7001) * seed(i + 9001) + 1e-9) * c; if (rr > c * 0.96) continue; const a = 2 * PI * seed(i * 1.7 + 5); g.fillStyle = `rgba(52,76,186,${0.3 + 0.5 * seed(i + 3)})`; g.beginPath(); g.arc(c + rr * cos(a), c + rr * sin(a), 2.0 + 2.2 * seed(i + 11), 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(70,96,190,0.55)'; g.lineWidth = 3; g.setLineDash([14, 14]); g.beginPath(); g.arc(c, c, c * 0.93, 0, 7); g.stroke();
  });
  art(p, q, 2 * R, 2 * R, x, y, z);
  ball(p, x, y, z + 0.1, 0.1, 0.1, 0.1, paint(0xd2402f, { roughness: 0.22 }));
  return { nucleus: [x, y, z + 0.2], cloud: [x + R * 0.55, y + R * 0.3, z], edge: [x + R * 0.93, y, z] };
}
// ── 바이러스(외피와 돌기)
export function virus(p, x, y, z, R = 1.0) {
  const g = grp(p, x, y, z), skin = matte(0x8f6bb0, { roughness: 0.55 });
  lumpy(g, 0, 0, 0, R, skin, { amp: 0.03, f: 6 });
  const stem = matte(0xd4604c, { roughness: 0.5 }), head = matte(0xe2735a, { roughness: 0.45 }), M = 74;
  N(M, i => { const yy = 1 - 2 * (i + 0.5) / M, rr = sqrt(1 - yy * yy), a = i * 2.39996, d = [rr * cos(a), yy, rr * sin(a)], A = d.map(v => v * R * 0.97), B = d.map(v => v * (R + 0.26));
    taper(g, [A, d.map(v => v * (R + 0.13)), B], t => 0.028 + 0.016 * t, stem, { seg: 8, around: 10 });
    const h = grp(g, ...B); aim(h, [0, 0, 0], d); N(3, k => { const q = k * 2.094 + i; ball(h, 0.052 * cos(q), 0.03, 0.052 * sin(q), 0.066, 0.075, 0.066, head); }); });
  N(130, i => { const yy = 1 - 2 * (i + 0.5) / 130, rr = sqrt(1 - yy * yy), a = i * 2.39996 + 1.3; ball(g, rr * cos(a) * R * 1.015, yy * R * 1.015, rr * sin(a) * R * 1.015, 0.035, 0.035, 0.035, matte(i % 3 ? 0xc7a7dc : 0xeac26a)); });
  return { body: [x, y, z + R], spike: [x + R + 0.3, y, z], top: [x, y + R + 0.3, z] };
}
// ── 세균(막대균): 두꺼운 벽, 잔털(선모), 긴 편모
export function bacterium(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const L = 2.6, R = 0.62, bend = t => 0.16 * (1 - (t / (L / 2 + R)) ** 2);
  const geo = new THREE.CapsuleGeometry(R, L - 0.4, 24, 96, 60), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const u = a.getX(i), v = a.getY(i), w = a.getZ(i), n = fbm(u * 4 + w * 3, v * 4) + 0.6 * fbm(v * 9, u * 9 + w * 7), k = 1 + 0.09 * n; a.setXYZ(i, u * k, v * (1 + 0.02 * n), w * k); }
  geo.computeVertexNormals();
  const b = grp(g, 0, 0, 0); const m = mesh(b, geo, matte(0x3f9c7e, { roughness: 0.55 })); m.rotation.z = -H;
  const hm = matte(0x8fcab2);
  N(170, i => { const t = (seed(i + 3) - 0.5) * (L - 0.1), an = 2 * PI * seed(i * 1.9), c = cos(an), sn = sin(an), p0 = [t, R * c * 0.97, R * sn * 0.97], len = 0.14 + 0.14 * seed(i + 8), j = (seed(i + 21) - 0.5) * 0.14; taper(b, [p0, [t + j * 0.4, (R + len * 0.6) * c, (R + len * 0.6) * sn], [t + j, (R + len) * c + j * 0.5, (R + len) * sn]], q => 0.013 * (1 - 0.6 * q), hm, { seg: 8, around: 6 }); });
  const fm = matte(0x2f7a62);
  [[0.22, 0.05, 2.9, 0], [-0.05, 0.3, 3.3, 1.7], [-0.25, -0.2, 2.6, 3.4]].forEach(([oy, oz, len, ph]) => { const pts = N(22, k => { const t = k / 21; return [-(L / 2 + 0.38) - t * len, oy * (1 + t * 2.2) + 0.26 * sin(t * 9 + ph) * ss(0, 0.2, t), oz * (1 + t) + 0.18 * cos(t * 9 + ph) * ss(0, 0.2, t)]; }); taper(g, pts, t => 0.04 * (1 - 0.6 * t), fm, { seg: 110, around: 10 }); });
  return { body: [x, y + R * s, z], wall: [x + 0.8 * s, y - R * s, z], flagellum: [x - 3.4 * s, y + 0.2 * s, z], pili: [x + 0.3 * s, y + (R + 0.2) * s, z] };
}
// ── 적혈구: 가운데가 오목한 원반(Evans–Fung 단면식)
export function redCell(p, x, y, z, R = 1.4) {
  const g = grp(p, x, y, z), half = q => 0.5 * sqrt(max(0, 1 - q * q)) * (0.207 + 2.003 * q * q - 1.123 * q ** 4) * 2 * R;
  const top = N(61, i => { const q = sin(i / 60 * H); return [q * R, half(q)]; });
  const pts = [...[...top].reverse().map(([a, b]) => [a, -b]), ...top.slice()].map(q => new THREE.Vector2(...q));
  const lower = N(61, i => { const q = sin(i / 60 * H); return new THREE.Vector2(q * R, -half(q)); }), upper = N(61, i => { const q = sin((60 - i) / 60 * H); return new THREE.Vector2(q * R, half(q)); });
  const geo = new THREE.LatheGeometry([...lower, ...upper], 160); const a = geo.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const q = hypot(a.getX(i), a.getZ(i)) / R, c = new THREE.Color(0xd8564c).lerp(new THREE.Color(0xa81e22), ss(0.05, 0.72, q)); const n = 1 + 0.06 * fbm(a.getX(i) * 5, a.getZ(i) * 5); col.push(c.r * n, c.g * n, c.b * n); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  mesh(g, geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35, side: THREE.DoubleSide }));
  return { g, center: [x, y, z], rim: [x + R * 0.9, y + 0.2, z] };
}
// ── 일본왕개미 꼴(검은 일개미). 머리가 +x
export function antBig(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const body = new THREE.MeshPhysicalMaterial({ color: 0x221c1c, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.3 }), leg = new THREE.MeshPhysicalMaterial({ color: 0x3a2620, roughness: 0.4, clearcoat: 0.4 }), hair = matte(0xc9a75a);
  const seg = (prof, at, tilt, sc = [1, 1, 1], sm = body) => { const q = grp(g, ...at); q.rotation.z = tilt; const m = lathe(q, prof, sm, 0, 0, 0, 64); m.rotation.z = -H; m.scale.set(sc[0], sc[1], sc[2]); return q; };
  seg([[0.001, -0.72], [0.22, -0.68], [0.44, -0.5], [0.55, -0.2], [0.55, 0.15], [0.45, 0.45], [0.26, 0.64], [0.09, 0.72], [0.001, 0.73]], [-1.35, 0.98, 0], -0.16);
  [-0.34, -0.03, 0.28].forEach((u, i) => { const q = grp(g, -1.35, 0.98, 0); q.rotation.z = -0.16; const t = torus(q, [0.525, 0.56, 0.515][i], 0.016, matte(0x6b5230), u, 0, 0); t.rotation.y = H; });
  N(150, i => { const u = -0.62 + 1.2 * seed(i + 2), an = -0.4 + 3.9 * seed(i * 1.7), rr = 0.55 * sqrt(max(0, 1 - (u / 0.75) ** 2)); const q = grp(g, -1.35, 0.98, 0); q.rotation.z = -0.16; line(q, [u, rr * sin(an), rr * cos(an)], [u - 0.07, (rr + 0.09) * sin(an), (rr + 0.09) * cos(an)], hair, 0.006); });
  ball(g, -0.52, 0.9, 0, 0.13, 0.2, 0.14, body); taper(g, [[-0.74, 0.92, 0], [-0.52, 0.86, 0], [-0.3, 0.94, 0]], () => 0.07, body, { seg: 16 });
  seg([[0.001, -0.62], [0.14, -0.58], [0.25, -0.4], [0.27, -0.12], [0.33, 0.14], [0.36, 0.34], [0.25, 0.54], [0.1, 0.62], [0.001, 0.63]], [0.18, 1.03, 0], 0.08);
  taper(g, [[0.66, 1.08, 0], [0.86, 1.1, 0], [1.0, 1.1, 0]], () => 0.11, body, { seg: 12 });
  seg([[0.001, -0.46], [0.24, -0.44], [0.45, -0.28], [0.47, -0.04], [0.37, 0.24], [0.22, 0.43], [0.1, 0.49], [0.001, 0.5]], [1.36, 1.08, 0], -0.42, [1, 1, 0.95]);
  for (const k of [-1, 1]) {
    ball(g, 1.38, 1.18, k * 0.4, 0.13, 0.15, 0.08, new THREE.MeshPhysicalMaterial({ color: 0x0b0a0c, roughness: 0.08, clearcoat: 1 })); ball(g, 1.42, 1.23, k * 0.47, 0.025, 0.025, 0.02, basic(0xdfe8f2));
    taper(g, [[1.7, 0.86, k * 0.15], [1.93, 0.74, k * 0.2], [2.04, 0.66, k * 0.07]], t => 0.085 * (1 - 0.75 * t), leg, { seg: 24 });
    taper(g, [[1.62, 1.28, k * 0.16], [1.86, 1.62, k * 0.34], [2.02, 1.98, k * 0.52]], () => 0.035, leg, { seg: 24 });
    taper(g, [[2.02, 1.98, k * 0.52], [2.38, 1.82, k * 0.66], [2.72, 1.5, k * 0.74], [2.86, 1.2, k * 0.76]], t => 0.032 + 0.008 * t, leg, { seg: 36 });
    ball(g, 2.02, 1.98, k * 0.52, 0.045, 0.045, 0.045, leg);
    [[[0.48, 0.86], [1.04, 1.25, 0.92], [1.45, 0.34, 1.12], [1.86, 0.03, 1.22]], [[0.18, 0.8], [0.14, 1.2, 1.12], [0.2, 0.3, 1.42], [0.45, 0.03, 1.62]], [[-0.12, 0.84], [-0.86, 1.42, 1.0], [-1.55, 0.42, 1.3], [-2.2, 0.03, 1.45]]].forEach(([hip, knee, shin, foot]) => {
      const A = [hip[0], hip[1], k * 0.24], B = [knee[0], knee[1], k * knee[2]], C = [shin[0], shin[1], k * shin[2]], D = [foot[0], foot[1], k * foot[2]];
      taper(g, [A, [mix(A[0], B[0], 0.5), mix(A[1], B[1], 0.62), mix(A[2], B[2], 0.5)], B], t => 0.055 + 0.028 * sin(PI * t), leg, { seg: 24 }); ball(g, ...B, 0.062, 0.062, 0.062, leg);
      taper(g, [B, C], t => 0.052 - 0.016 * t, leg, { seg: 16 }); ball(g, ...C, 0.042, 0.042, 0.042, leg);
      taper(g, [C, [mix(C[0], D[0], 0.6), mix(C[1], D[1], 0.8), mix(C[2], D[2], 0.6)], D], t => 0.033 - 0.012 * t, leg, { seg: 24 });
      N(3, i => { const t = 0.35 + i * 0.25; ball(g, mix(C[0], D[0], t * 0.9), mix(C[1], D[1], t * 1.15), mix(C[2], D[2], t * 0.9), 0.038, 0.032, 0.038, leg); });
      for (const j of [-1, 1]) line(g, D, [D[0] + 0.11, 0.0, D[2] + j * 0.07], leg, 0.012);
    });
  }
  return { head: [1.36, 1.55, 0], thorax: [0.18, 1.4, 0], abdomen: [-1.4, 1.55, 0], antenna: [2.86, 1.2, 0.76], leg: [1.86, 0.05, 1.22] };
}
// ── 산(정상에 분화구 호수가 있는 넓은 화산: 한라산 꼴)
export function mountain(p, R = 4.2, top = 2.5) {
  const nr = 150, na = 300, pos = [], col = [], idx = [], C = c => new THREE.Color(c);
  const hAt = (r, a) => { const q = r / R, cone = pow(max(0, 1 - q), 1.75), ridge = 1 + 0.22 * fbm(cos(a) * 7 + q * 2, sin(a) * 7) * ss(0.06, 0.35, q) * (1 - ss(0.75, 1, q)); let h = top * 1.1 * cone * ridge + 0.34 * fbm(cos(a) * r * 1.6 + 4, sin(a) * r * 1.6) * (1 - ss(0.7, 1, q)); const rim = 0.15; if (q < rim) h -= 1.15 * (1 - ss(0.25, 1, q / rim)); for (const [ox, oz, or] of [[1.7, 1.3, 0.3], [-2.0, 0.7, 0.26], [0.6, 2.4, 0.22], [2.4, -0.3, 0.2], [-0.9, 1.9, 0.2], [-1.6, -1.6, 0.24]]) { const d = hypot(cos(a) * r - ox, sin(a) * r - oz) / or; if (d < 1.6) h += 0.34 * or * 3 * exp(-d * d * 1.6) - 0.16 * or * 3 * exp(-d * d * 14); } return max(0.0, h) + 0.04; };
  for (let i = 0; i <= nr; i++) for (let j = 0; j <= na; j++) { const r = R * i / nr, a = j / na * 2 * PI, x = cos(a) * r, z = sin(a) * r, h = hAt(r, a); pos.push(x, h, z);
    const n = fbm(x * 3.1, z * 3.1), n2 = noise(x * 16, z * 16) - 0.5; const c = C(0x93ad5c).lerp(C(0x3f6b39), ss(0.2, 0.75, h + n * 0.7)); c.lerp(C(0x7d8a52), ss(1.2, 1.65, h + n * 0.8)); c.lerp(C(0x8f8578), ss(1.65, 2.05, h + n)); if (i / nr < 0.13 && h > 1.6) c.lerp(C(0x6f655c), 0.6); if (n2 > 0.12) c.multiplyScalar(0.82); c.multiplyScalar(1 + 0.16 * n2); col.push(c.r, c.g, c.b); }
  for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + na + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }));
  N(1500, i => { const a = 2 * PI * seed(i + 1), r = R * (0.2 + 0.77 * sqrt(seed(i + 3001))), h = hAt(r, a); if (h > 1.25 + 0.3 * seed(i)) return; const q = 0.045 + 0.05 * seed(i + 9); ball(p, cos(a) * r, h + q * 0.5, sin(a) * r, q, q * 1.15, q, matte([0x35602f, 0x4b7a38, 0x5d8a3f, 0x2f5630][i % 4])); });
  const lake = mesh(p, new THREE.CircleGeometry(R * 0.082, 48), paint(0x4f93b8, { roughness: 0.15 }), 0, hAt(0, 0) + 0.09, 0); lake.rotation.x = -H;
  lathe(p, [[0.001, -0.22], [R * 0.985, -0.22], [R + 0.01, 0.05], [R - 0.02, 0.07]], matte(0x8a6440), 0, 0, 0, 160);
  return { summit: [0, hAt(R * 0.11, H) + 0.1, 0], slope: [1.6, hAt(1.8, 0.6), 0.9], foot: [R * 0.8, 0.15, 1.2] };
}
// ── 은하(정면에 가까운 나선 은하). 둥근 밤하늘 창 안에 그린다
export function galaxy(p, x, y, z, w = 5.4) {
  const K = 260, W = round(w * K), F = field(W, W, [0.035, 0.05, 0.13]);
  for (let i = 0; i < 700; i++) { const a = seed(i + 4) * W, b = seed(i + 904) * W; F.star(a, b, [0.85, 0.9, 1], 0.12 + 0.6 * seed(i + 2) ** 4, 0.9 + 1.8 * seed(i + 9) ** 4, { halo: 0.04 }); }
  galaxyFace(F, W / 2, W / 2, W * 0.415, { bar: 0.2, barAng: 0.5, pitch: 17, arms: [[0, 1], [PI, 1], [H * 1.1, 0.6], [-H * 0.9, 0.5]], spur: true, sd: 5 });
  const src = F.canvas(), q = canvas(W, W, g => { g.drawImage(src, 0, 0); g.globalCompositeOperation = 'destination-in'; const v = g.createRadialGradient(W / 2, W / 2, W * 0.4, W / 2, W / 2, W * 0.5); v.addColorStop(0, '#000'); v.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(0, 0, W, W); });
  art(p, q, w, w, x, y, z);
  return { center: [x, y, z + 0.1], arm: [x + w * 0.22, y + w * 0.16, z + 0.1], edge: [x + w * 0.42, y, z + 0.1] };
}

// ── 눈금실린더. unit: 1 mL의 높이. v0~v1: 그리는 눈금 범위(확대 그림은 일부만)
export function gradCyl(p, x, { r = 0.55, v0 = 0, v1 = 100, level = 50, unit = 0.042, foot = true, y0 = 0.3, labels = 10, color = 0x4aa6e0, zoom = false } = {}) {
  const g = grp(p, x, 0, 0), Y = v => y0 + (v - v0) * unit, top = Y(v1) + (foot ? 0.45 : 0), bot = foot ? 0.16 : Y(v0) - 0.18;
  const rise = min(r * 0.2, unit * 1.1), cur = a => Y(level) + rise * pow(abs(sin(a)), 4);
  const liq = []; const nA = 160;
  { const pos = [], idx = [], rr = r - 0.035;
    for (let i = 0; i <= nA; i++) { const a = i / nA * 2 * PI; pos.push(rr * sin(a), bot + 0.02, rr * cos(a), rr * sin(a), cur(a), rr * cos(a)); }
    for (let i = 0; i < nA; i++) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 2, k + 3, k + 1); }
    const c0 = pos.length / 3; pos.push(0, Y(level), 0); for (let i = 0; i < nA; i++) idx.push(c0, i * 2 + 1, i * 2 + 3);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    od(hush(mesh(g, geo, soft(color, 0.42, { roughness: 0.2, clearcoat: 0.3 }))), 2);
  }
  const rim = soft(0x6f9fb5, 0.95);
  od(tube(g, N(81, i => { const a = -H + i / 80 * PI; return [(r - 0.02) * sin(a), cur(a), (r - 0.02) * cos(a) + 0.012]; }), zoom ? 0.022 : 0.014, basic(0x16527e), { curve: 'catmullrom', n: 200 }), 9);
  od(tube(g, N(81, i => { const a = H + i / 80 * PI; return [(r - 0.02) * sin(a), cur(a), (r - 0.02) * cos(a)]; }), zoom ? 0.01 : 0.007, soft(0x4f8fb4, 0.55), { curve: 'catmullrom', n: 160 }), 3);
  od(hush(cyl(g, r, r, top - bot, soft(0xd3ecf5, 0.16, { side: THREE.DoubleSide }), 0, (top + bot) / 2, 0)), 5);
  g.children[g.children.length - 1].geometry.dispose(); g.children[g.children.length - 1].geometry = new THREE.CylinderGeometry(r, r, top - bot, 96, 1, true);
  for (const k of [-1, 1]) od(hush(line(g, [k * r, bot, 0], [k * r, top, 0], soft(0x6f9fb5, 0.9), zoom ? 0.022 : 0.016)), 7);
  od(hush(line(g, [-r * 0.78, bot, r * 0.62], [-r * 0.78, top, r * 0.62], soft(0xffffff, 0.75), r * 0.04)), 8);
  const ink = basic(0x24333d), at = {};
  for (let v = Math.ceil(v0); v <= v1 + 1e-6; v++) {
    const major = v % labels === 0, mid = v % 5 === 0, a0 = -0.46, a1 = major ? 0.36 : mid ? 0.08 : -0.18, yy = Y(v), th = (zoom ? 0.0125 : 0.0065) * (major ? 1.45 : mid ? 1.15 : 1);
    od(hush(tube(g, N(16, k => { const a = mix(a0, a1, k / 15); return [(r + 0.008) * sin(a), yy, (r + 0.008) * cos(a)]; }), th, ink, { n: 40 })), 8);
    if (mid) at['v' + v] = [x + (r + 0.008) * sin(a1) + 0.06, yy, (r + 0.008) * cos(a1)];
    if (mid) at['r' + v] = [x + r + 0.08, yy, 0];
  }
  if (foot) {
    const gm = soft(0x9ccbe0, 0.55, { side: THREE.DoubleSide });
    od(cyl(g, r * 1.62, r * 1.75, 0.13, gm, 0, 0.065, 0, 6), 1); od(cyl(g, r * 1.05, r * 1.25, 0.09, gm, 0, 0.17, 0), 1);
    for (let k = 0; k < 6; k++) { const a = k * PI / 3 + PI / 2, b = a + PI / 3; od(line(g, [r * 1.62 * sin(a), 0.135, r * 1.62 * cos(a)], [r * 1.62 * sin(b), 0.135, r * 1.62 * cos(b)], soft(0x6f9fb5, 0.95), 0.014), 7); }
    const lip = N(97, i => { const a = i / 96 * 2 * PI, d = Math.atan2(sin(a + H), cos(a + H)), b = 0.2 * r * exp(-((d / 0.3) ** 2)); return [(r + 0.035 + b) * sin(a), top + b * 0.5, (r + 0.035 + b) * cos(a)]; });
    od(tube(g, lip, 0.028, soft(0x86b7cc, 0.95), { curve: 'catmullrom', n: 240 }), 7);
  }
  return { ...at, level: [x, Y(level), r], levelR: [x + r, Y(level), 0], rim: [x + r, cur(H), 0], water: [x, (bot + Y(level)) / 2, r], top: [x, top, 0], base: [x, 0.05, r * 1.7] };
}

// ── 자: 눈금을 그려 붙인 납작한 자(앞을 보고 선다). cm 범위 0~n, 1 cm = u
export function ruler(p, x0, y, { n = 17, u = 0.6, h = 0.95, mm = true, z = 0, pad = 0.3, color = '#fbe8a6' } = {}) {
  const L = n * u + pad * 2, K = 240, q = canvas(L * K, h * K, (g, W, Hh) => {
    const v = g.createLinearGradient(0, 0, 0, Hh); v.addColorStop(0, '#fff7cf'); v.addColorStop(0.12, color); v.addColorStop(1, '#efd487'); g.fillStyle = v; g.fillRect(0, 0, W, Hh);
    g.strokeStyle = 'rgba(120,90,30,0.55)'; g.lineWidth = 5; g.strokeRect(2.5, 2.5, W - 5, Hh - 5);
    g.fillStyle = '#1f2328';
    const step = mm ? 10 : 1;
    for (let i = 0; i <= n * step; i++) { const xx = (pad + i * u / step) * K, big = i % step === 0, half = mm && i % 5 === 0; const len = big ? Hh * 0.42 : half ? Hh * 0.31 : Hh * 0.21, wd = big ? 6 : half ? 4.6 : 3.4; g.fillRect(xx - wd / 2, 0, wd, len); }
  });
  box(p, L, h, 0.09, matte(0xe8cd7c), x0 - pad + L / 2, y - h / 2, z - 0.05, 0.02);
  art(p, q, L, h, x0 - pad + L / 2, y - h / 2, z + 0.002);
  const at = {}; for (let i = 0; i <= n; i++) at['c' + i] = [x0 + i * u, y - h * 0.68, z];
  return at;
}
// 가로로 누운 육각 연필. 왼쪽 끝 xa, 심 끝 xb
export function pencilX(p, xa, xb, y, { r = 0.19, z = 0.02, color = 0x2f7a56 } = {}) {
  const cylx = (r1, r2, a, b, m, seg = 48) => { const c = cyl(p, r2, r1, b - a, m, (a + b) / 2, y, z, seg); c.rotation.z = -H; return c; };
  const er = min(0.34, (xb - xa) * 0.07), tip = min(0.95, (xb - xa) * 0.17);
  cylx(r * 0.99, r * 0.99, xa, xa + er, matte(0xe08b8b, { roughness: 0.6 }));
  cylx(r * 1.04, r * 1.04, xa + er, xa + er * 1.9, metal(0xc7ced6)); for (const k of [0.3, 0.6]) { const t = torus(p, r * 1.045, 0.012, metal(0x8a929c), xa + er * (1 + 0.9 * k), y, z); t.rotation.y = H; }
  const body = cylx(r, r, xa + er * 1.9, xb - tip, paint(color, { roughness: 0.3, flatShading: true }), 6); body.rotation.x = 0;
  line(p, [xa + er * 1.9, y + r * 0.45, z + r * 0.9], [xb - tip, y + r * 0.45, z + r * 0.9], basic(0x9fd0b4), 0.01);
  cylx(r, r * 0.3, xb - tip, xb - tip * 0.3, matte(0xe3b77c));
  cylx(r * 0.3, 0.004, xb - tip * 0.3, xb, metal(0x34383f, { roughness: 0.45, metalness: 0.5 }));
}

// ── 초시계
export function stopwatch(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const body = metal(0xc3cbd3, { roughness: 0.25 });
  const c = cyl(g, 1.25, 1.25, 0.46, body, 0, 0, 0, 96); c.rotation.x = H; torus(g, 1.2, 0.09, metal(0xe4e9ee, { roughness: 0.15 }), 0, 0, 0.23); torus(g, 1.25, 0.06, metal(0x8a929c), 0, 0, -0.2);
  const K = 800, q = canvas(K, K, (c2, W) => {
    const o = W / 2; c2.fillStyle = '#fbfaf4'; c2.beginPath(); c2.arc(o, o, o - 4, 0, 7); c2.fill(); c2.strokeStyle = '#1f2630';
    for (let i = 0; i < 300; i++) { const a = i / 300 * 2 * PI, big = i % 25 === 0, mid = i % 5 === 0, r1 = o * 0.93, r0 = o * (big ? 0.77 : mid ? 0.83 : 0.88); c2.lineWidth = big ? 8 : mid ? 4.5 : 2; c2.beginPath(); c2.moveTo(o + r0 * sin(a), o - r0 * cos(a)); c2.lineTo(o + r1 * sin(a), o - r1 * cos(a)); c2.stroke(); }
    c2.lineWidth = 3; c2.beginPath(); c2.arc(o, o * 0.64, o * 0.2, 0, 7); c2.stroke(); for (let i = 0; i < 30; i++) { const a = i / 30 * 2 * PI; c2.lineWidth = i % 5 ? 2 : 5; c2.beginPath(); c2.moveTo(o + o * 0.165 * sin(a), o * 0.64 - o * 0.165 * cos(a)); c2.lineTo(o + o * 0.2 * sin(a), o * 0.64 - o * 0.2 * cos(a)); c2.stroke(); }
    c2.lineWidth = 6; c2.beginPath(); c2.moveTo(o, o * 0.64); c2.lineTo(o + o * 0.14, o * 0.58); c2.stroke();
  });
  art(g, q, 2.22, 2.22, 0, 0, 0.245);
  const a = 2.35; line(g, [-0.22 * sin(a), -0.22 * cos(a), 0.3], [0.95 * sin(a), 0.95 * cos(a), 0.3], paint(0xc9302a), 0.024); const cap = cyl(g, 0.09, 0.09, 0.09, paint(0xc9302a), 0, 0, 0.3); cap.rotation.x = H;
  hush(mesh(g, new THREE.CircleGeometry(1.13, 64), soft(0xdff2fb, 0.08), 0, 0, 0.36));
  cyl(g, 0.2, 0.2, 0.26, body, 0, 1.36, 0); cyl(g, 0.3, 0.3, 0.26, metal(0xaab3bd), 0, 1.6, 0); for (let i = 0; i < 20; i++) { const b = i / 20 * 2 * PI; line(g, [0.305 * cos(b), 1.48, 0.305 * sin(b)], [0.305 * cos(b), 1.72, 0.305 * sin(b)], metal(0x7f8893), 0.012); }
  const ring = torus(g, 0.42, 0.055, body, 0, 1.93, 0);
  for (const k of [-1, 1]) { const b = grp(g, 0.98 * k, 1.0, 0); b.rotation.z = -k * 0.78; cyl(b, 0.11, 0.11, 0.24, body, 0, 0.04, 0); cyl(b, 0.19, 0.19, 0.16, paint(k < 0 ? 0x2f7a56 : 0xc9472f), 0, 0.22, 0); }
  return { dial: [x, y, z + 0.4 * s], button: [x + 1.1 * s, y + 1.15 * s, z], crown: [x, y + 1.6 * s, z] };
}
// ── 전자저울(윗접시저울): 화면은 비워 둔다
export function balance(p, x, y, z, s = 1, { load = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const w = paint(0xf1ede4), d = paint(0x2f6b4a);
  box(g, 3.0, 0.6, 2.6, w, 0, 0.36, 0, 0.16); box(g, 3.04, 0.14, 2.64, d, 0, 0.12, 0, 0.06); for (const a of [-1.2, 1.2]) for (const b of [-1, 1]) cyl(g, 0.14, 0.16, 0.1, matte(0x33383d), a, 0.04, b);
  cyl(g, 0.3, 0.34, 0.16, matte(0x9aa3ac), 0, 0.73, -0.15); lathe(g, [[0.001, 0.82], [1.1, 0.82], [1.16, 0.86], [1.18, 0.95], [1.13, 0.95], [1.1, 0.9], [0.001, 0.9]], metal(0xd6dce2, { roughness: 0.3 }), 0, 0, -0.15, 96);
  const slope = grp(g, 0, 0.36, 1.31); box(slope, 1.5, 0.38, 0.05, matte(0x39423f), -0.3, 0, 0, 0.03); box(slope, 1.38, 0.28, 0.03, basic(0xbfe0c4), -0.3, 0, 0.03, 0.01);
  for (const k of [0, 1]) cyl(slope, 0.11, 0.11, 0.06, paint(k ? 0xd9a441 : 0x2f6b4a), 0.78 + k * 0.34, 0, 0.03).rotation.x = H;
  cyl(g, 0.13, 0.13, 0.05, metal(), 1.25, 0.67, 1.02); ball(g, 1.25, 0.7, 1.02, 0.06, 0.02, 0.06, soft(0x9fd66a, 0.9));
  if (load) { const m = metal(0xc9a24a, { roughness: 0.28 }); cyl(g, 0.36, 0.37, 0.7, m, 0, 1.25, -0.15); cyl(g, 0.09, 0.12, 0.14, m, 0, 1.66, -0.15); ball(g, 0, 1.8, -0.15, 0.17, 0.13, 0.17, m); }
  return { pan: [x, y + 0.93 * s, z + 0.9 * s], screen: [x - 0.3 * s, y + 0.36 * s, z + 1.36 * s], level: [x + 1.25 * s, y + 0.72 * s, z + 1.02 * s] };
}
// ── 실험용 전류계: 바늘 눈금판, 단자 셋
export function ammeter(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const body = paint(0x2d3b4d, { roughness: 0.4 });
  box(g, 3.0, 0.7, 2.0, body, 0, 0.35, 0.2, 0.12); box(g, 3.0, 2.2, 0.9, body, 0, 1.6, -0.35, 0.18);
  box(g, 2.66, 1.7, 0.06, matte(0x18222e), 0, 1.72, 0.12, 0.06);
  const q = canvas(1000, 620, (c, W, Hh) => {
    c.fillStyle = '#fbfaf3'; c.fillRect(0, 0, W, Hh); c.strokeStyle = '#202833'; const ox = W / 2, oy = Hh * 0.95, R = Hh * 0.74;
    c.lineWidth = 6; c.beginPath(); c.arc(ox, oy, R, -H - 0.82, -H + 0.82); c.stroke();
    for (let i = 0; i <= 50; i++) { const a = -0.82 + 1.64 * i / 50, big = i % 10 === 0, mid = i % 5 === 0, l = big ? 62 : mid ? 48 : 30; c.lineWidth = big ? 8 : mid ? 5 : 3; c.beginPath(); c.moveTo(ox + R * sin(a), oy - R * cos(a)); c.lineTo(ox + (R + l) * sin(a), oy - (R + l) * cos(a)); c.stroke(); }
    c.lineWidth = 7; c.strokeStyle = '#c0302a'; const a = -0.2; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + (R + 40) * sin(a), oy - (R + 40) * cos(a)); c.stroke(); c.fillStyle = '#202833'; c.beginPath(); c.arc(ox, oy - 4, 30, 0, 7); c.fill();
  });
  art(g, q, 2.46, 1.52, 0, 1.73, 0.16);
  const k = cyl(g, 0.11, 0.11, 0.08, metal(), 0, 0.93, 0.15); k.rotation.x = H; box(g, 0.14, 0.025, 0.02, matte(0x222222), 0, 0.93, 0.2, 0.005);
  const term = (a, c) => { cyl(g, 0.2, 0.22, 0.14, matte(0x1f252e), a, 0.77, 0.75); cyl(g, 0.15, 0.15, 0.26, paint(c), a, 0.96, 0.75); cyl(g, 0.05, 0.05, 0.16, metal(0xc9a24a), a, 1.15, 0.75); };
  term(-0.95, 0x22262b); term(0.25, 0xc9372c); term(0.95, 0xc9372c);
  return { dial: [x, y + 1.9 * s, z + 0.2 * s], needle: [x - 0.18 * s, y + 1.9 * s, z + 0.2 * s], minus: [x - 0.95 * s, y + 1.2 * s, z + 0.75 * s], plus: [x + 0.95 * s, y + 1.2 * s, z + 0.75 * s] };
}
// ── 액체 온도계: 흰 눈금판 위의 유리관
export function liquidThermo(p, x, y, z, s = 1, { level = 0.56 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const q = canvas(300, 1600, (c, W, Hh) => { c.fillStyle = '#fbf6e6'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#2b2a26'; for (let i = 0; i <= 60; i++) { const yy = Hh * (0.84 - 0.76 * i / 60), big = i % 10 === 0, mid = i % 5 === 0; const l = big ? 78 : mid ? 58 : 38, wd = big ? 7 : 4; c.fillRect(W * 0.6, yy - wd / 2, l, wd); c.fillRect(W * 0.4 - l, yy - wd / 2, l, wd); } });
  box(g, 0.78, 4.1, 0.14, matte(0x2f7a56), 0, 2.05, -0.1, 0.06); art(g, q, 0.64, 3.9, 0, 2.05, -0.02);
  const top = 0.66 + 3.9 * 0.76 * level;
  od(cyl(g, 0.11, 0.11, 3.3, soft(0xdff0f8, 0.35, { side: THREE.DoubleSide }), 0, 2.18, 0.1), 5); ball(g, 0, 3.84, 0.1, 0.11, 0.11, 0.11, soft(0xdff0f8, 0.5));
  cyl(g, 0.045, 0.045, top - 0.5, paint(0xd2302a), 0, (top + 0.5) / 2, 0.1); ball(g, 0, 0.46, 0.1, 0.17, 0.2, 0.17, paint(0xd2302a, { roughness: 0.1 }));
  od(hush(line(g, [-0.06, 0.6, 0.2], [-0.06, 3.7, 0.2], soft(0xffffff, 0.7), 0.012)), 8);
  for (const yy of [0.95, 3.6]) box(g, 0.34, 0.08, 0.06, metal(0xc9a24a), 0, yy, 0.19, 0.02);
  torus(g, 0.12, 0.035, metal(), 0, 4.2, -0.1);
  return { column: [x, y + top * s, z + 0.2 * s], bulb: [x, y + 0.46 * s, z + 0.25 * s], scale: [x + 0.3 * s, y + 2.4 * s, z] };
}

// ── 세슘 원자시계: 원자 발생 장치 → 전파를 쬐는 관(진공관 속) → 검출기 → 표시기
export function atomClock(p) {
  const steel = metal(0xc6cdd4, { roughness: 0.22 }), dark = metal(0x56606b, { roughness: 0.35 }), copper = metal(0xc9824a, { roughness: 0.3 }), Y = 1.35;
  box(p, 12.4, 0.26, 2.2, matte(0x6b7580, { roughness: 0.6 }), 0, 0.13, 0, 0.07); for (let i = 0; i < 26; i++) cyl(p, 0.05, 0.05, 0.03, dark, -6 + i * 0.48, 0.27, 0.9);
  for (const x of [-4.9, -1.9, 1.9, 4.0]) { box(p, 0.3, 0.9, 0.9, dark, x, 0.7, 0, 0.05); torus(p, 0.62, 0.07, steel, x, Y, 0).rotation.y = H; }
  const tubeX = (x0, x1, r, m) => { const c = cyl(p, r, r, x1 - x0, m, (x0 + x1) / 2, Y, 0, 64); c.rotation.z = H; return c; };
  const ov = tubeX(-5.7, -4.5, 0.62, steel); tubeX(-5.85, -5.7, 0.7, dark); for (let i = 0; i < 9; i++) torus(p, 0.64, 0.035, copper, -5.55 + i * 0.11, Y, 0).rotation.y = H; tubeX(-4.5, -4.2, 0.18, steel); tubeX(-4.25, -4.18, 0.26, copper);
  od(hush(tubeX(-4.6, 3.9, 0.6, soft(0xcfe8f4, 0.14, { side: THREE.DoubleSide }))), 6); for (const x of [-4.55, 3.85]) torus(p, 0.62, 0.09, steel, x, Y, 0).rotation.y = H;
  for (const k of [-1, 1]) od(hush(line(p, [-4.5, Y + k * 0.57, 0.2], [3.8, Y + k * 0.57, 0.2], soft(0x8fb8cc, 0.8), 0.012)), 7);
  N(120, i => { const t = (i + 0.5) / 120, x = -4.15 + 7.9 * t, spread = 0.02 + 0.07 * t; ball(p, x + 0.03 * seed(i), Y + (seed(i + 7) - 0.5) * spread * 2, (seed(i + 19) - 0.5) * spread * 2, 0.042, 0.042, 0.042, basic(t < 0.5 ? 0xf29a2e : 0xe2632a)); });
  for (const x of [-1.5, 1.5]) { box(p, 0.42, 1.55, 0.14, copper, x, Y, -0.45, 0.03); box(p, 0.42, 0.14, 0.9, copper, x, Y + 0.72, -0.02, 0.03); box(p, 0.42, 0.14, 0.9, copper, x, Y - 0.72, -0.02, 0.03); const t = torus(p, 0.62, 0.045, copper, x, Y, 0); t.rotation.y = H; }
  tube(p, [[-1.5, Y + 0.8, -0.45], [-1.5, Y + 1.3, -0.5], [1.5, Y + 1.3, -0.5], [1.5, Y + 0.8, -0.45]], 0.11, copper, { curve: 'catmullrom', n: 80 });
  box(p, 0.8, 0.45, 0.45, dark, 0, Y + 1.38, -0.5, 0.08); cyl(p, 0.09, 0.09, 0.2, metal(0xc9a24a), 0, Y + 1.68, -0.5);
  box(p, 0.95, 1.5, 1.3, dark, 4.55, Y, 0, 0.12); box(p, 0.12, 0.8, 0.8, steel, 4.05, Y, 0, 0.03); for (const a of [-0.45, 0.45]) for (const b of [-0.45, 0.45]) { const s = cyl(p, 0.05, 0.05, 0.06, steel, 4.55 + a * 0.6, Y + b, 0.67); s.rotation.x = H; }
  box(p, 2.1, 1.35, 1.2, paint(0x2f6b4a), 7.35, 0.68, 0.2, 0.12); box(p, 1.7, 0.7, 0.05, matte(0x0f1a16), 7.35, 0.82, 0.82, 0.04); hush(box(p, 1.56, 0.56, 0.02, basic(0x17352a), 7.35, 0.82, 0.855, 0.01));
  for (let i = 0; i < 3; i++) cyl(p, 0.09, 0.09, 0.08, paint(i ? 0xd8d4c8 : 0xd9a441), 6.75 + i * 0.3, 0.27, 0.83).rotation.x = H;
  tube(p, [[4.9, Y - 0.4, 0.4], [5.6, 0.5, 0.9], [6.0, 0.3, 0.6], [6.32, 0.55, 0.3]], 0.07, matte(0x2a2f35), { n: 60 });
  tube(p, [[0.3, Y + 1.5, -0.6], [1.6, Y + 2.0, -0.9], [5.5, Y + 1.7, -0.9], [7.0, 1.6, -0.2], [7.0, 1.35, 0.1]], 0.05, matte(0x2a2f35), { n: 90 });
  return { oven: [-5.2, Y + 0.65, 0.3], nozzle: [-4.2, Y, 0.3], beam: [-2.9, Y, 0.6], cavity: [-1.5, Y - 0.72, 0.45], cavity2: [1.5, Y - 0.72, 0.45], source: [0, Y + 1.6, -0.3], vacuum: [2.7, Y + 0.6, 0.2], detector: [4.55, Y + 0.75, 0.6], screen: [7.35, 0.82, 0.9], feedback: [4.6, Y + 1.8, -0.9] };
}

// ── 센서가 보이는 기판 부품
function chip(p, x, y, z, w, h, c, { pins = true, t = 0.12 } = {}) {
  box(p, w, t, h, matte(c, { roughness: 0.45 }), x, y + t / 2, z, 0.025);
  if (pins) for (let i = 0; i < 4; i++) for (const k of [-1, 1]) box(p, 0.045, 0.03, 0.1, metal(0xd2b45a), x - w * 0.34 + i * w * 0.227, y + 0.015, z + k * (h / 2 + 0.035), 0.008);
}
function sensorAt(p, kind, x, y, z) {
  if (kind === 'light') { box(p, 0.46, 0.14, 0.3, matte(0x2b3036), x, y + 0.07, z, 0.03); ball(p, x, y + 0.15, z, 0.12, 0.07, 0.1, soft(0xffd45a, 0.85, { roughness: 0.02 })); }
  if (kind === 'mic') { cyl(p, 0.2, 0.2, 0.16, metal(0xc9d0d6), x, y + 0.08, z); torus(p, 0.13, 0.025, metal(0x8a929c), x, y + 0.165, z).rotation.x = H; cyl(p, 0.055, 0.055, 0.02, matte(0x15181c), x, y + 0.17, z); }
  if (kind === 'temp') { chip(p, x, y, z, 0.4, 0.3, 0xb4502f); ball(p, x, y + 0.14, z, 0.07, 0.03, 0.07, metal(0xdfe4ea)); }
  if (kind === 'accel') { chip(p, x, y, z, 0.56, 0.5, 0x23282f, { t: 0.15 }); cyl(p, 0.035, 0.035, 0.01, matte(0xd8dee4), x - 0.18, y + 0.155, z - 0.14); }
  if (kind === 'pressure') { box(p, 0.42, 0.08, 0.42, matte(0xd9d2c2), x, y + 0.04, z, 0.02); cyl(p, 0.17, 0.17, 0.14, metal(0xc3cad2, { roughness: 0.2 }), x, y + 0.14, z); cyl(p, 0.04, 0.04, 0.02, matte(0x15181c), x, y + 0.215, z); }
  if (kind === 'mag') { chip(p, x, y, z, 0.42, 0.42, 0x3f4f7a, { t: 0.13 }); cyl(p, 0.035, 0.035, 0.01, matte(0xd8dee4), x - 0.12, y + 0.135, z - 0.12); }
}
// ── 속이 보이는 스마트폰(가로로 눕힘): 화면을 걷어 내고 본 부품
export function phoneOpen(p) {
  const W = 7.0, D = 3.4, shell = metal(0x3a4552, { roughness: 0.3 });
  const sh = new THREE.Shape(), rr = (s, w, h, r) => { s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.absarc(w / 2 - r, -h / 2 + r, r, -H, 0); s.lineTo(w / 2, h / 2 - r); s.absarc(w / 2 - r, h / 2 - r, r, 0, H); s.lineTo(-w / 2 + r, h / 2); s.absarc(-w / 2 + r, h / 2 - r, r, H, PI); s.lineTo(-w / 2, -h / 2 + r); s.absarc(-w / 2 + r, -h / 2 + r, r, PI, PI * 1.5); };
  const flat = (w, h, r, t, m, y, hole = 0) => { const s = new THREE.Shape(); rr(s, w, h, r); if (hole) { const q = new THREE.Path(); rr(q, w - hole, h - hole, max(0.05, r - hole / 2)); s.holes.push(q); } const geo = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 3, curveSegments: 24 }); geo.rotateX(-H); return mesh(p, geo, m, 0, y, 0); };
  flat(W, D, 0.5, 0.14, shell, 0.03); flat(W, D, 0.5, 0.34, metal(0x9aa5b1, { roughness: 0.22 }), 0.17, 0.26); const inner = 0.19;
  box(p, 1.9, 0.14, D - 0.55, matte(0x2e7b58, { roughness: 0.55 }), -2.25, inner + 0.07, 0, 0.05); box(p, 1.7, 0.14, D - 0.55, matte(0x2e7b58, { roughness: 0.55 }), 2.35, inner + 0.07, 0, 0.05); box(p, 3.0, 0.1, 0.5, matte(0x2e7b58), 0.05, inner + 0.05, -1.12, 0.03);
  box(p, 2.55, 0.24, 2.05, matte(0x9aa1a8, { roughness: 0.5 }), 0.05, inner + 0.12, 0.28, 0.14); box(p, 2.2, 0.01, 1.7, matte(0xb9bfc6), 0.05, inner + 0.245, 0.28, 0.005); box(p, 0.5, 0.06, 0.2, matte(0xd9a441), -0.6, inner + 0.22, -0.82, 0.02);
  const Y = inner + 0.14;
  N(90, i => { const left = i % 2 === 0, x = (left ? -2.25 : 2.35) + (seed(i) - 0.5) * (left ? 1.65 : 1.45), z = (seed(i + 50) - 0.5) * 2.5; box(p, 0.09 + 0.09 * seed(i + 3), 0.045, 0.06, matte([0x33383d, 0xc9a875, 0x8a6a3f, 0xd8d4c8][i % 4]), x, Y + 0.02, z, 0.008); });
  N(14, i => { const left = i % 2 === 0, x = left ? -2.95 + seed(i) * 0.5 : 1.7, z = (seed(i + 77) - 0.5) * 2.3; line(p, [x, Y + 0.004, z], [x + 1.0, Y + 0.004, z + (seed(i + 5) - 0.5) * 0.4], matte(0x8fc9a0), 0.008); });
  const pts = { light: [-2.85, -1.05], mic: [-2.9, 1.02], temp: [-1.75, -0.62], accel: [-1.95, 0.62], pressure: [2.55, 0.7], mag: [2.6, -0.45] };
  for (const [k, [x, z]] of Object.entries(pts)) { box(p, 0.82, 0.02, 0.72, matte(0x1f5c40), x, Y + 0.008, z, 0.01); sensorAt(p, k, x, Y + 0.015, z); }
  for (const [x, z, r] of [[1.85, -0.95, 0.38], [1.85, -0.12, 0.3]]) { cyl(p, r, r, 0.18, metal(0x2b3036), x, Y + 0.09, z); torus(p, r * 0.8, 0.035, metal(0xaab3bd), x, Y + 0.18, z).rotation.x = H; ball(p, x, Y + 0.17, z, r * 0.55, 0.07, r * 0.55, paint(0x22314f, { roughness: 0.02, clearcoat: 1 })); }
  box(p, 0.75, 0.12, 0.42, metal(0xc3cad2), 2.7, Y + 0.06, 1.2 - 0.03, 0.05);
  for (let i = 0; i < 6; i++) cyl(p, 0.045, 0.045, 0.02, matte(0x15181c), -W / 2 + 0.1, 0.42, -0.6 + i * 0.16).rotation.z = H;
  for (const [x, l] of [[1.3, 0.8], [-2.2, 0.55]]) box(p, l, 0.12, 0.1, shell, x, 0.36, -D / 2 - 0.02, 0.04);
  return Object.fromEntries(Object.entries(pts).map(([k, [x, z]]) => [k, [x, Y + 0.18, z]]));
}
// 세워 놓은 스마트폰. screen(g, W, H)로 화면을 그린다. cut이면 아래쪽을 열어 기판이 보이게 한다
export function phoneStand(p, x, y, z, s, screen, { cut = false } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const W = 2.6, Ht = 5.2;
  box(g, W, Ht, 0.3, metal(0x3a4552, { roughness: 0.3 }), 0, Ht / 2, 0, 0.14);
  const sh = cut ? 3.05 : Ht - 0.34, sy = cut ? Ht - 0.17 - sh / 2 : Ht / 2;
  box(g, W - 0.18, sh + 0.14, 0.05, matte(0x0c1015), 0, sy, 0.15, 0.02);
  const K = 220, q = canvas((W - 0.34) * K, sh * K, screen); art(g, q, W - 0.34, sh, 0, sy, 0.18);
  cyl(g, 0.05, 0.05, 0.02, matte(0x26374f), 0.62, Ht - 0.085, 0.16).rotation.x = H; box(g, 0.5, 0.05, 0.02, matte(0x0c1015), 0, Ht - 0.085, 0.16, 0.01);
  for (const k of [3.9, 3.35]) box(g, 0.06, 0.45, 0.14, metal(0x9aa5b1), -W / 2 - 0.02, k, 0, 0.02);
  if (cut) {
    box(g, W - 0.24, 1.62, 0.06, matte(0x2e7b58, { roughness: 0.55 }), 0, 0.95, 0.15, 0.04); torus(g, 0.01, 0.001, metal(), 0, 0, 0);
    const b = grp(g, 0, 0, 0.19);
    const r = grp(b, 0.35, 0.95, 0); r.rotation.x = H; box(r, 0.66, 0.02, 0.66, matte(0x1f5c40), 0, 0, 0, 0.01); sensorAt(r, 'mag', 0, 0, 0); r.scale.setScalar(1.35);
    N(46, i => { let a = (seed(i + 4) - 0.5) * 2.0, c = 0.3 + seed(i + 40) * 1.3; if (abs(a - 0.35) < 0.55 && abs(c - 0.95) < 0.55) a = -0.95 + 0.6 * seed(i + 9); box(b, 0.08 + 0.07 * seed(i), 0.05, 0.04, matte([0x33383d, 0xc9a875, 0x8a6a3f, 0xd8d4c8][i % 4]), a, c, 0, 0.008); });
    chip(grp(b, 0, 0, 0), 0, 0, 0, 0.001, 0.001, 0x000000, { pins: false }); box(b, 0.62, 0.62, 0.09, matte(0x23282f), -0.62, 1.08, 0.02, 0.03);
    for (let i = 0; i < 6; i++) line(b, [-0.2 + i * 0.07, 0.25, 0], [-0.2 + i * 0.07, 0.55, 0], metal(0xd2b45a), 0.012);
  }
  return { top: [x, y + Ht * s, z], screen: [x, y + sy * s, z + 0.3 * s], A: [x + 0.35 * s, y + 0.95 * s, z + 0.45 * s] };
}
export function compassScreen(g, W, Hh) {
  g.fillStyle = '#101923'; g.fillRect(0, 0, W, Hh); const ox = W / 2, oy = Hh * 0.52, R = W * 0.42; g.strokeStyle = '#e8eef4';
  g.lineWidth = 4; g.beginPath(); g.arc(ox, oy, R, 0, 7); g.stroke();
  for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * PI, big = i % 18 === 0, mid = i % 6 === 0; g.lineWidth = big ? 9 : mid ? 5 : 2.5; g.beginPath(); g.moveTo(ox + R * sin(a), oy - R * cos(a)); g.lineTo(ox + R * (big ? 0.8 : mid ? 0.86 : 0.91) * sin(a), oy - R * (big ? 0.8 : mid ? 0.86 : 0.91) * cos(a)); g.stroke(); }
  g.save(); g.translate(ox, oy); g.rotate(-0.5); const tri = (dy, c, w) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, dy); g.lineTo(w, 0); g.lineTo(-w, 0); g.fill(); }; tri(-R * 0.72, '#e2493c', R * 0.13); tri(R * 0.72, '#dfe6ee', R * 0.13); g.fillStyle = '#c9a24a'; g.beginPath(); g.arc(0, 0, R * 0.07, 0, 7); g.fill(); g.restore();
  g.fillStyle = '#e2493c'; g.beginPath(); g.moveTo(ox, oy - R * 1.04); g.lineTo(ox - 16, oy - R * 1.16); g.lineTo(ox + 16, oy - R * 1.16); g.fill();
  g.fillStyle = 'rgba(232,238,244,0.35)'; g.fillRect(W * 0.3, Hh * 0.93, W * 0.4, 8);
}

// ── 바다 관측 부표(물 단면)
export function sea(p, lv, w, d, floor, { opacity = 0.34, color = 0x3f9fce, bed = (x) => 0 } = {}) {
  const nx = 90, shape = new THREE.Shape(); shape.moveTo(-w / 2, floor - 0.5); for (let i = 0; i <= nx; i++) { const x = -w / 2 + w * i / nx; shape.lineTo(x, floor + bed(x) + 0.05 * fbm(x * 2.3, 3)); } shape.lineTo(w / 2, floor - 0.5);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }); mesh(p, geo, matte(0xcdb077, { roughness: 1 }), 0, 0, -d / 2);
  N(520, i => { const x = (seed(i + 1) - 0.5) * (w - 0.1), y = max(floor - 0.47, floor + bed(x) - 0.42 * seed(i + 3000)); const m = ball(p, x, y, d / 2 + 0.003, 0.025 + 0.02 * seed(i), 0.018, 0.006, matte([0x9a7d4e, 0xe0c894, 0x7d6a4a][i % 3])); m.userData.noShadow = true; });
  N(70, i => { const x = (seed(i + 11) - 0.5) * (w - 0.4), z = (seed(i + 13) - 0.5) * (d - 0.3), r = 0.05 + 0.08 * seed(i + 17); ball(p, x, floor + bed(x) + r * 0.3, z, r * 1.3, r * 0.6, r, matte([0x9a9187, 0xb5a58a, 0x7f786d][i % 3])); });
  const s2 = new THREE.Shape(); s2.moveTo(-w / 2, lv); for (let i = 0; i <= nx; i++) { const x = -w / 2 + w * i / nx; s2.lineTo(x, floor + bed(x)); } s2.lineTo(w / 2, lv);
  od(hush(mesh(p, new THREE.ExtrudeGeometry(s2, { depth: d - 0.04, bevelEnabled: false }), soft(color, opacity, { roughness: 0.25, clearcoat: 0.2 }), 0, 0, -d / 2 + 0.02)), 4);
  const top = new THREE.PlaneGeometry(w, d, 120, 30), a = top.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.035 * sin(a.getX(i) * 5.5 + a.getY(i) * 2) + 0.02 * sin(a.getX(i) * 11 - a.getY(i) * 7)); top.computeVertexNormals();
  const t = od(hush(mesh(p, top, soft(0x8fd0ea, 0.55, { side: THREE.DoubleSide }), 0, lv, 0)), 5); t.rotation.x = -H;
  od(hush(tube(p, N(120, i => { const x = -w / 2 + w * i / 119; return [x, lv + 0.035 * sin(x * 5.5 - d / 2 * 2) + 0.02 * sin(x * 11 + d / 2 * 7), d / 2]; }), 0.022, basic(0x2f86b4), { n: 400 })), 6);
}
export function buoy(p) {
  const lv = 3.6, steel = metal(0xb9c2cc, { roughness: 0.25 }), Yl = paint(0xf2b21f, { roughness: 0.3 }), dk = matte(0x33404c);
  sea(p, lv, 8.4, 2.4, 0, { bed: x => 0.1 * sin(x * 1.1) });
  lathe(p, [[0.001, lv - 0.75], [0.55, lv - 0.68], [1.02, lv - 0.3], [1.12, lv + 0.05], [1.08, lv + 0.3], [0.85, lv + 0.45], [0.001, lv + 0.5]], Yl, 0, 0, 0);
  torus(p, 1.12, 0.09, dk, 0, lv + 0.08, 0).rotation.x = H; torus(p, 0.86, 0.04, steel, 0, lv + 0.45, 0).rotation.x = H;
  for (let i = 0; i < 4; i++) { const a = i * H + 0.6; line(p, [0.6 * cos(a), lv + 0.45, 0.6 * sin(a)], [0.22 * cos(a), lv + 1.65, 0.22 * sin(a)], steel, 0.045); }
  torus(p, 0.42, 0.03, steel, 0, lv + 1.05, 0).rotation.x = H; cyl(p, 0.34, 0.34, 0.09, steel, 0, lv + 1.68, 0);
  for (const k of [-1, 1]) { const q = grp(p, k * 0.62, lv + 0.95, 0.12); q.rotation.z = -k * 0.55; q.rotation.y = k * 0.3; box(q, 0.06, 0.72, 0.7, steel, 0, 0, 0, 0.015); box(q, 0.02, 0.62, 0.6, paint(0x24437a, { roughness: 0.15 }), k * 0.045, 0, 0, 0.005); for (const j of [-0.2, 0, 0.2]) line(q, [k * 0.06, -0.3, j], [k * 0.06, 0.3, j], metal(0xaab3bd), 0.008); }
  line(p, [0, lv + 1.7, 0], [0, lv + 2.75, 0], steel, 0.05);
  const vane = grp(p, 0, lv + 2.75, 0); vane.rotation.y = -0.15; line(vane, [-0.62, 0, 0], [0.62, 0, 0], dk, 0.035); const tip = mesh(vane, new THREE.ConeGeometry(0.11, 0.26, 24), paint(0xc9472f), 0.72, 0, 0); tip.rotation.z = -H;
  const fin = new THREE.Shape(); fin.moveTo(0, 0); fin.lineTo(-0.4, 0.34); fin.lineTo(-0.56, 0.34); fin.lineTo(-0.44, -0.02); fin.lineTo(-0.56, -0.2); fin.lineTo(-0.36, -0.2); fin.closePath(); mesh(vane, new THREE.ExtrudeGeometry(fin, { depth: 0.04, bevelEnabled: false }), paint(0xc9472f), -0.3, 0, -0.02);
  ball(vane, 0, 0.03, 0, 0.07, 0.07, 0.07, steel);
  const lx = 0.55, ly = lv + 1.82; line(p, [0, lv + 1.7, 0.1], [lx, ly - 0.1, 0.2], steel, 0.035); cyl(p, 0.2, 0.2, 0.14, paint(0xf4f2ea), lx, ly, 0.2); ball(p, lx, ly + 0.07, 0.2, 0.15, 0.13, 0.15, soft(0x8fd0ea, 0.8));
  line(p, [0, lv - 0.7, 0], [0, 1.15, 0], metal(0x6b747e), 0.035); N(22, i => { const t = torus(p, 0.07, 0.022, metal(0x7f8893), 0, 1.05 - i * 0.045, 0.0); if (i % 2) t.rotation.y = H; });
  box(p, 0.75, 0.4, 0.75, matte(0x6f6a62, { roughness: 0.95 }), 0, 0.28, 0, 0.08);
  const ty = 2.05; box(p, 0.16, 0.1, 0.16, dk, 0, ty + 0.35, 0.05, 0.02); line(p, [0, ty + 0.35, 0.05], [0.38, ty + 0.35, 0.2], steel, 0.028); cyl(p, 0.13, 0.13, 0.42, paint(0xf4f2ea), 0.42, ty + 0.14, 0.22); cyl(p, 0.135, 0.135, 0.1, paint(0x2f6b4a), 0.42, ty + 0.32, 0.22); cyl(p, 0.04, 0.04, 0.4, steel, 0.42, ty - 0.27, 0.22); ball(p, 0.42, ty - 0.47, 0.22, 0.05, 0.05, 0.05, steel);
  tube(p, [[0.42, ty + 0.4, 0.22], [0.5, 2.8, 0.3], [0.3, lv - 0.55, 0.35]], 0.022, dk);
  const w = grp(p, -0.28, lv - 0.12, 1.02); w.rotation.y = -0.22; box(w, 0.66, 0.5, 0.14, matte(0x26303a), 0, 0, 0, 0.06); box(w, 0.54, 0.38, 0.03, matte(0x2e7b58), 0, 0, 0.075, 0.01); box(w, 0.22, 0.22, 0.05, matte(0x23282f), 0, 0, 0.11, 0.015); for (let i = 0; i < 4; i++) for (const k of [-1, 1]) box(w, 0.03, 0.05, 0.02, metal(0xd2b45a), -0.075 + i * 0.05, k * 0.135, 0.095, 0.004);
  return { vane: [0.55, lv + 2.75, 0], light: [lx, ly + 0.15, 0.3], temp: [0.42, ty - 0.45, 0.25], accel: [-0.28, lv - 0.12, 1.2], solar: [-0.7, lv + 1.0, 0.45], water: [3.6, lv, 1.2], float: [1.0, lv + 0.3, 0.5] };
}

// ── 기상 관측 장비: 백엽상, 풍속계·풍향계, 우량계, 기록 장치
export function station(p) {
  const white = paint(0xf6f4ec, { roughness: 0.45 }), steel = metal(0xb9c2cc, { roughness: 0.28 });
  lathe(p, [[0.001, -0.34], [4.55, -0.34], [4.6, -0.04], [4.5, 0], [0.001, 0]], matte(0x8fae60), 0, 0, 0, 160); grass(p, [-4.3, 4.3, -2.0, 2.0], { n: 1500, size: 0.12, skip: (x, z) => hypot(x, z) > 4.35 || (abs(x + 1.9) < 1.0 && abs(z) < 0.8) });
  const g = grp(p, -1.9, 0, 0); g.rotation.y = 0.28;
  for (const a of [-0.75, 0.75]) for (const b of [-0.55, 0.55]) { box(g, 0.12, 1.5, 0.12, white, a, 0.75, b, 0.02); box(g, 0.22, 0.08, 0.22, matte(0x9a958a), a, 0.04, b, 0.02); }
  for (const b of [-0.55, 0.55]) { line(g, [-0.75, 0.25, b], [0.75, 0.95, b], white, 0.022); line(g, [0.75, 0.25, b], [-0.75, 0.95, b], white, 0.022); }
  box(g, 1.75, 0.1, 1.35, white, 0, 1.55, 0, 0.02); box(g, 1.45, 1.25, 1.05, matte(0x55606a), 0, 2.22, 0, 0.02);
  for (let i = 0; i < 10; i++) { const y = 1.68 + i * 0.12; for (const k of [-1, 1]) { const s = box(g, 1.6, 0.035, 0.14, white, 0, y, k * 0.58, 0.01); s.rotation.x = k * 0.65; const t = box(g, 0.14, 0.035, 1.12, white, k * 0.78, y, 0, 0.01); t.rotation.z = -k * 0.65; } }
  for (const a of [-0.8, 0, 0.8]) box(g, 0.09, 1.3, 0.09, white, a, 2.22, 0.62, 0.02); for (const a of [-0.8, 0.8]) box(g, 0.09, 1.3, 0.09, white, a, 2.22, -0.6, 0.02);
  ball(g, 0.12, 2.22, 0.69, 0.035, 0.035, 0.035, metal(0xc9a24a));
  box(g, 1.95, 0.1, 1.55, white, 0, 2.95, 0, 0.03); box(g, 1.75, 0.14, 1.35, white, 0, 3.06, 0, 0.05);
  const px = 0.55; cyl(p, 0.24, 0.3, 0.1, steel, px, 0.05, -0.2); line(p, [px, 0, -0.2], [px, 4.2, -0.2], steel, 0.06); for (const [a, b] of [[-0.9, 0.5], [0.9, 0.5], [0, -1.1]]) line(p, [px, 2.6, -0.2], [px + a, 0, -0.2 + b], metal(0x8a929c), 0.012);
  line(p, [px - 0.72, 4.0, -0.2], [px + 0.72, 4.0, -0.2], steel, 0.04);
  const cup = grp(p, px - 0.72, 4.32, -0.2); line(p, [px - 0.72, 4.0, -0.2], [px - 0.72, 4.34, -0.2], steel, 0.03); cyl(cup, 0.07, 0.07, 0.12, matte(0x33404c), 0, 0, 0);
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, e = [0.5 * cos(a), 0, 0.5 * sin(a)]; line(cup, [0, 0, 0], e, steel, 0.018); const c = mesh(cup, new THREE.SphereGeometry(0.17, 32, 20, 0, 2 * PI, 0, H), paint(0x2b3a48, { side: THREE.DoubleSide }), ...e); c.rotation.order = 'YXZ'; c.rotation.y = -a; c.rotation.x = H; }
  line(p, [px + 0.72, 4.0, -0.2], [px + 0.72, 4.3, -0.2], steel, 0.03); const v = grp(p, px + 0.72, 4.32, -0.2); v.rotation.y = 0.35; line(v, [-0.45, 0, 0], [0.45, 0, 0], matte(0x33404c), 0.025); const tip = mesh(v, new THREE.ConeGeometry(0.08, 0.2, 20), paint(0xc9472f), 0.52, 0, 0); tip.rotation.z = -H; box(v, 0.26, 0.3, 0.02, paint(0xc9472f), -0.46, 0.08, 0, 0.005);
  const r = grp(p, 2.05, 0, 0.5); cyl(r, 0.07, 0.07, 0.6, steel, 0, 0.3, 0); lathe(r, [[0.001, 0.6], [0.42, 0.6], [0.45, 0.66], [0.45, 1.55], [0.52, 1.75], [0.55, 1.92], [0.5, 1.92], [0.46, 1.78], [0.12, 1.55], [0.001, 1.53]], metal(0xd3d9df, { roughness: 0.22, side: THREE.DoubleSide }), 0, 0, 0); torus(r, 0.52, 0.035, metal(0xc9a24a), 0, 1.92, 0).rotation.x = H; torus(r, 0.455, 0.018, steel, 0, 1.0, 0).rotation.x = H;
  const d = grp(p, 3.45, 0, -0.35); d.rotation.y = -0.2; line(d, [0, 0, 0], [0, 1.2, 0], steel, 0.06); box(d, 1.35, 1.15, 0.45, paint(0xdfe3e6), 0, 1.75, 0, 0.09); box(d, 1.1, 0.55, 0.04, matte(0x1b2a24), 0, 1.92, 0.23, 0.03); hush(box(d, 0.98, 0.43, 0.02, basic(0xc4e2c8), 0, 1.92, 0.255, 0.008)); for (let i = 0; i < 3; i++) cyl(d, 0.07, 0.07, 0.05, paint([0x2f6b4a, 0xd9a441, 0x6b7580][i]), -0.32 + i * 0.32, 1.42, 0.23).rotation.x = H;
  const s = grp(d, 0, 2.55, -0.1); s.rotation.x = -0.5; box(s, 1.2, 0.05, 0.75, steel, 0, 0, 0, 0.01); box(s, 1.1, 0.02, 0.65, paint(0x24437a, { roughness: 0.15 }), 0, 0.035, 0, 0.004); line(d, [0, 2.3, -0.1], [0, 2.53, -0.1], steel, 0.03);
  return { shelter: [-1.9, 3.1, 0.4], cups: [px - 0.72, 4.5, -0.2], vane: [px + 0.72, 4.4, -0.2], gauge: [2.05, 1.95, 0.5], screen: [3.45, 1.92, -0.05], logger: [3.45, 2.35, -0.1] };
}

// ── 휴대용 레이저 거리 측정기와 벽
export function meter(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const Yl = paint(0xf2b21f, { roughness: 0.35 }), dk = matte(0x2b3036, { roughness: 0.6 });
  box(g, 3.4, 0.62, 1.5, dk, 0, 0.36, 0, 0.26); box(g, 3.1, 0.3, 1.36, Yl, 0, 0.62, 0, 0.13);
  box(g, 1.55, 0.06, 1.1, dk, 0.42, 0.79, 0, 0.03); const q = canvas(560, 380, (c, W, Hh) => { c.fillStyle = '#cfe6cf'; c.fillRect(0, 0, W, Hh); c.strokeStyle = '#46634a'; c.lineWidth = 7; c.strokeRect(14, 14, W - 28, Hh - 28); c.beginPath(); c.moveTo(14, 90); c.lineTo(W - 14, 90); c.stroke(); c.fillStyle = '#46634a'; c.fillRect(44, 40, 60, 28); c.fillRect(106, 48, 9, 12); c.beginPath(); c.moveTo(W - 140, 56); c.lineTo(W - 50, 56); c.moveTo(W - 75, 38); c.lineTo(W - 48, 56); c.lineTo(W - 75, 74); c.stroke(); });
  const scr = art(g, q, 1.4, 0.95, 0.42, 0.83, 0); scr.rotation.x = -H;
  for (const [a, b, c] of [[-0.85, 0, 0xc9472f], [-1.25, -0.36, 0x4b5560], [-1.25, 0.36, 0x4b5560]]) { cyl(g, a === -0.85 ? 0.27 : 0.16, a === -0.85 ? 0.29 : 0.17, 0.14, paint(c), a, 0.8, b); }
  box(g, 0.14, 0.62, 1.2, dk, 1.72, 0.45, 0, 0.05); const lens = (zz, r, c) => { const t = torus(g, r, 0.04, metal(0xc3cad2), 1.8, 0.45, zz); t.rotation.y = H; const l = cyl(g, r, r, 0.03, paint(c, { roughness: 0.03 }), 1.8, 0.45, zz); l.rotation.z = H; };
  lens(-0.28, 0.13, 0xc4332c); lens(0.26, 0.21, 0x3a5a86);
  return { lens: [x + 1.82 * s, y + 0.45 * s, z - 0.28 * s], screen: [x + 0.42 * s, y + 0.86 * s, z] };
}
export function wall(p, x, y, z, h = 3.4, d = 2.6) {
  box(p, 0.5, h, d, matte(0xe6ded0, { roughness: 0.95 }), x, y + h / 2, z, 0.03);
  for (let i = 0; i < 10; i++) { const yy = y + 0.17 + i * (h / 10); for (let j = 0; j < 4; j++) { const zz = z - d / 2 + (j + (i % 2) * 0.5) * d / 4; const w = min(d / 4 - 0.05, z + d / 2 - zz - 0.03); if (w > 0.1) box(p, 0.04, h / 10 - 0.05, w, matte([0xb8664a, 0xc4735a, 0xa85a41][(i + j) % 3], { roughness: 0.95 }), x - 0.26, yy, zz + w / 2, 0.008); if (i % 2 && j === 0) box(p, 0.04, h / 10 - 0.05, d / 8 - 0.05, matte(0xb8664a), x - 0.26, yy, z - d / 2 + d / 16, 0.008); } }
}
// ── 달에 놓은 레이저 반사경(반사 거울 100개)
export function reflector(p) {
  lumpySoil(p, 3.4);
  const g = grp(p, 0, 0.35, 0); for (const k of [-1.3, 1.3]) { box(g, 0.14, 0.14, 2.4, metal(0xb9c2cc), k, -0.12, 0.1, 0.03); for (const b of [-0.9, 1.2]) cyl(g, 0.16, 0.2, 0.08, metal(0xaab3bd), k, -0.25, b); }
  const t = grp(g, 0, 0.75, -0.15); t.rotation.x = 0.72;
  box(t, 3.3, 0.34, 3.3, metal(0xc9d0d6, { roughness: 0.3 }), 0, -0.1, 0, 0.08); box(t, 3.08, 0.06, 3.08, metal(0xd2b45a, { roughness: 0.4 }), 0, 0.09, 0, 0.02);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const a = -1.37 + i * 0.304, b = -1.37 + j * 0.304; torus(t, 0.125, 0.022, metal(0x59636f), a, 0.125, b).rotation.x = H; const c = cyl(t, 0.112, 0.112, 0.02, metal(0xa9c4e0, { roughness: 0.04, metalness: 1 }), a, 0.12, b, 40); for (let k = 0; k < 3; k++) line(t, [a, 0.135, b], [a + 0.11 * cos(k * 2.094 + 0.5), 0.135, b + 0.11 * sin(k * 2.094 + 0.5)], basic(0x44546a), 0.006); }
  for (const k of [-1.3, 1.3]) line(g, [k, -0.05, -0.9], [k, 1.55, -0.85], metal(0x8a929c), 0.05);
  return { panel: [0, 2.0, -0.2], mirror: [0.6, 1.75, 0.2], leg: [1.3, 0.15, 1.2] };
}
export function lumpySoil(p, R, color = 0xa8a6a1) {
  const holes = [[1.9, 1.4, 0.55], [-2.2, 1.2, 0.4], [-1.6, -1.9, 0.6], [2.4, -1.0, 0.35], [0.3, 2.5, 0.3]];
  const g = new THREE.CircleGeometry(R, 160, 0, 2 * PI), rg = new THREE.RingGeometry(0.001, R, 160, 90); rg.rotateX(-H); const a = rg.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), edge = 1 - ss(0.85, 1, hypot(x, z) / R); let h = 0.08 * fbm(x * 1.7, z * 1.7) + 0.03 * fbm(x * 7, z * 7); for (const [cx, cz, r] of holes) { const d = hypot(x - cx, z - cz) / r; h += -0.14 * exp(-d * d * 2.4) + 0.08 * exp(-(((d - 1) / 0.25) ** 2)); } a.setY(i, 0.02 + h * edge); const n = noise(x * 19, z * 19) - 0.5, c = new THREE.Color(color).multiplyScalar(1 + 0.25 * n + 0.9 * min(0, h) + 0.5 * fbm(x * 3, z * 3)); col.push(c.r, c.g, c.b); }
  rg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); rg.computeVertexNormals(); g.dispose(); mesh(p, rg, matte(0xffffff, { vertexColors: true, roughness: 1 }));
  lathe(p, [[0.001, -0.3], [R * 0.98, -0.3], [R, 0.02]], matte(0x7c7a76), 0, 0, 0, 160);
  N(150, i => { const an = 2 * PI * seed(i), r = R * 0.94 * sqrt(seed(i + 500)), q = 0.02 + 0.07 * seed(i + 9) ** 3; ball(p, r * cos(an), q * 0.5, r * sin(an), q * 1.3, q * 0.8, q, matte(0x97958f)); });
}
// ── 음파를 보내는 조사선
export function ship(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const hull = (y0, y1, m, k) => { const sh = new THREE.Shape(); sh.moveTo(-1.6 * k, -0.52 * k); sh.lineTo(0.8 * k, -0.52 * k); sh.quadraticCurveTo(1.55 * k, -0.4 * k, 1.95 * k, 0); sh.quadraticCurveTo(1.55 * k, 0.4 * k, 0.8 * k, 0.52 * k); sh.lineTo(-1.6 * k, 0.52 * k); sh.quadraticCurveTo(-1.75 * k, 0, -1.6 * k, -0.52 * k); const geo = new THREE.ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 24 }); geo.rotateX(-H); mesh(g, geo, m, 0, y0, 0); };
  hull(-0.34, -0.1, paint(0xa8392b), 0.92); hull(-0.1, 0.38, paint(0x24425f), 1); hull(0.38, 0.44, paint(0xf2efe6), 1.02); hull(0.44, 0.47, matte(0xc9a875), 0.95);
  box(g, 1.2, 0.56, 0.78, paint(0xf6f4ec), -0.55, 0.74, 0, 0.07); box(g, 0.75, 0.42, 0.66, paint(0xf6f4ec), -0.42, 1.22, 0, 0.07); box(g, 0.85, 0.07, 0.76, paint(0xd9702f), -0.42, 1.47, 0, 0.02);
  for (let i = 0; i < 4; i++) box(g, 0.16, 0.17, 0.02, paint(0x3f6f96, { roughness: 0.05 }), -0.97 + i * 0.29, 0.76, 0.4, 0.008); box(g, 0.6, 0.18, 0.02, paint(0x3f6f96, { roughness: 0.05 }), -0.42, 1.24, 0.34, 0.008);
  line(g, [-0.6, 1.5, 0], [-0.6, 2.15, 0], metal(), 0.03); line(g, [-0.82, 1.9, 0], [-0.38, 1.9, 0], metal(), 0.018); cyl(g, 0.12, 0.14, 0.09, paint(0xf6f4ec), -0.22, 1.56, 0); cyl(g, 0.13, 0.13, 0.36, paint(0xd9702f), -1.1, 1.2, 0);
  for (let i = 0; i < 12; i++) { const a = -1.5 + i * 0.22; line(g, [a, 0.47, 0.49], [a, 0.72, 0.49], metal(), 0.012); } line(g, [-1.5, 0.72, 0.49], [0.95, 0.72, 0.49], metal(), 0.018); torus(g, 0.13, 0.04, paint(0xd9702f), 0.45, 0.2, 0.57);
  const t = cyl(g, 0.17, 0.2, 0.12, metal(0x8a929c), 0.1, -0.42, 0); torus(g, 0.19, 0.025, metal(0xc9a24a), 0.1, -0.47, 0).rotation.x = H;
  return { keel: [x + 0.1 * s, y - 0.5 * s, z], deck: [x, y + 0.5 * s, z] };
}
export function sonarScene(p, { two = false } = {}) {
  const lv = 4.2, bed = two ? x => 1.45 * (1 - ss(-1.3, 0.9, x)) + 0.12 * sin(x * 2.1) : x => 0.22 * sin(x * 0.9 + 1) + 0.1 * sin(x * 2.7);
  sea(p, lv, two ? 10 : 7.4, 1.9, 0, { bed });
  const xs = two ? [-2.9, 2.9] : [0], out = { water: [two ? 4.9 : 3.6, lv, 0.95] };
  xs.forEach((x, i) => { const sh = ship(p, x, lv + 0.02, 0, 0.95), k = two ? 'AB'[i] : ''; out['keel' + k] = [x + 0.095, lv - 0.47, 0.95]; out['floor' + k] = [x + 0.095, bed(x + 0.095), 0.95]; });
  for (const [x, k] of [[-3.3, 1], [3.1, 0.8]]) { const y = bed(x); N(5, i => tube(p, [[x + i * 0.11 - 0.2, y, 0.5], [x + i * 0.11 - 0.25 + 0.1 * sin(i), y + 0.3 * k, 0.55], [x + i * 0.11 - 0.18 - 0.08 * sin(i), y + (0.55 + 0.1 * i % 3) * k, 0.5]], 0.028, matte(0x3f8a5b))); }
  return out;
}
// ── 지진계: 틀에 매단 무거운 추, 펜, 회전 원통 기록지
export function quakeTrace(g, W, Hh, { p = 0.3, s = 0.58, rows = 1 } = {}) {
  g.fillStyle = '#fbf8ec'; g.fillRect(0, 0, W, Hh); g.strokeStyle = 'rgba(190,120,90,0.35)'; g.lineWidth = 2; for (let x = 0; x < W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, Hh); g.stroke(); } for (let y = 0; y < Hh; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.strokeStyle = '#1d2a4a'; g.lineWidth = 4; g.lineJoin = 'round';
  for (let k = 0; k < rows; k++) { const y0 = Hh * (k + 0.5) / rows; g.beginPath(); for (let x = 0; x <= W; x += 3) { const t = x / W; let a = 0.02; if (t > p) a += 0.14 * exp(-(t - p) * 4); if (t > s) a += 0.4 * exp(-(t - s) * 5); const y = y0 + a * Hh / rows * sin(x * 0.19 + k) * (0.6 + 0.8 * seed(x + k * 999)); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
}
export function seismograph(p) {
  const steel = metal(0xb9c2cc, { roughness: 0.25 }), brass = metal(0xc9a24a, { roughness: 0.28 }), dk = matte(0x2b3036);
  box(p, 6.2, 0.34, 2.8, matte(0x8a5a35), 0, 0.17, 0, 0.09); for (const a of [-2.8, 2.8]) for (const b of [-1.1, 1.1]) cyl(p, 0.18, 0.2, 0.1, dk, a, -0.01, b);
  for (const z of [-0.95, 0.35]) box(p, 0.22, 3.2, 0.22, paint(0x2f6b4a), -2.45, 1.9, z, 0.04); box(p, 1.5, 0.22, 1.6, paint(0x2f6b4a), -1.85, 3.5, -0.3, 0.06);
  line(p, [-1.2, 3.4, -0.3], [-1.2, 2.55, -0.3], steel, 0.015); const coil = N(100, i => { const t = i / 99, a = t * 2 * PI * 12; return [-1.2 + 0.11 * cos(a), 3.3 - t * 0.7, -0.3 + 0.11 * sin(a)]; }); tube(p, coil, 0.022, steel, { n: 420 });
  cyl(p, 0.5, 0.5, 0.85, brass, -1.2, 2.05, -0.3); torus(p, 0.5, 0.035, metal(0xb08a3a), -1.2, 2.45, -0.3).rotation.x = H; torus(p, 0.5, 0.035, metal(0xb08a3a), -1.2, 1.65, -0.3).rotation.x = H; cyl(p, 0.1, 0.1, 0.14, steel, -1.2, 2.54, -0.3);
  line(p, [-0.75, 2.05, -0.3], [0.32, 2.05, 0.05], dk, 0.028); const tip = mesh(p, new THREE.ConeGeometry(0.06, 0.2, 16), metal(0x33383d), 0.42, 2.05, 0.08); tip.rotation.z = -H;
  const dx = 1.45, R = 0.95; const drum = cyl(p, R, R, 2.3, matte(0xf4f0e4), dx, 1.75, -0.3, 96);
  for (const k of [-1, 1]) { cyl(p, R + 0.05, R + 0.05, 0.1, steel, dx, 1.75 + k * 1.18, -0.3); }
  const q = canvas(1400, 900, (g, W, Hh) => quakeTrace(g, W, Hh, { p: 0.22, s: 0.56, rows: 4 }));
  const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const paper = mesh(p, new THREE.CylinderGeometry(R + 0.008, R + 0.008, 2.05, 128, 1, true, -1.7, 3.4), matte(0xffffff, { map: t, roughness: 0.9 }), dx, 1.75, -0.3); paper.userData.noShadow = true;
  cyl(p, 0.09, 0.09, 3.0, steel, dx, 1.8, -0.3); box(p, 1.2, 0.2, 0.7, dk, dx, 0.44, -0.3, 0.05); box(p, 1.5, 0.18, 0.5, dk, dx, 3.34, -0.3, 0.04); box(p, 0.18, 3.1, 0.3, paint(0x2f6b4a), 2.75, 1.85, -0.3, 0.03); box(p, 0.9, 0.16, 0.3, paint(0x2f6b4a), 2.35, 3.34, -0.3, 0.03);
  const kn = cyl(p, 0.24, 0.24, 0.14, brass, dx, 0.62, -0.3); 
  return { mass: [-1.2, 2.05, 0.25], spring: [-1.2, 3.0, -0.1], pen: [0.45, 2.05, 0.15], drum: [dx + 0.5, 2.2, 0.55], base: [-0.5, 0.2, 1.4] };
}

// ── 책상 컴퓨터(화면은 draw로 그린다)
export function computer(p, x, y, z, s, draw) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const al = metal(0xc6ccd3, { roughness: 0.3 }), dk = matte(0x20262d);
  box(g, 1.3, 0.09, 0.95, al, 0, 0.045, -0.3, 0.04); const neck = box(g, 0.34, 1.1, 0.1, al, 0, 0.62, -0.5, 0.04); neck.rotation.x = -0.1;
  box(g, 3.7, 2.35, 0.17, dk, 0, 2.05, -0.35, 0.07); box(g, 3.7, 0.22, 0.19, al, 0, 0.99, -0.345, 0.04);
  art(g, canvas(1400, 800, draw), 3.46, 1.98, 0, 2.14, -0.255);
  box(g, 2.7, 0.09, 0.95, al, -0.2, 0.05, 0.85, 0.04); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) box(g, 0.17, 0.05, 0.16, matte(0xf2f0ea), -1.39 + i * 0.217, 0.115, 0.55 + j * 0.2, 0.025);
  ball(g, 1.62, 0.1, 0.9, 0.22, 0.11, 0.32, al); line(g, [1.62, 0.2, 0.62], [1.62, 0.2, 0.82], dk, 0.025);
  return { screen: [x, y + 2.14 * s, z - 0.2 * s] };
}
export function weatherScreen(g, W, Hh) {
  g.fillStyle = '#eaf4fb'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#2f6b4a'; g.fillRect(0, 0, W, 84);
  const sun = (x, y, r) => { g.fillStyle = '#f2b21f'; g.strokeStyle = '#f2b21f'; g.lineWidth = 12; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); for (let i = 0; i < 8; i++) { const a = i * PI / 4; g.beginPath(); g.moveTo(x + r * 1.35 * cos(a), y + r * 1.35 * sin(a)); g.lineTo(x + r * 1.75 * cos(a), y + r * 1.75 * sin(a)); g.stroke(); } };
  const cld = (x, y, k, c) => { g.fillStyle = c; for (const [a, b, r] of [[-55, 12, 40], [0, -14, 56], [58, 10, 42], [0, 20, 48]]) { g.beginPath(); g.arc(x + a * k, y + b * k, r * k, 0, 7); g.fill(); } };
  [0, 1, 2, 3].forEach(i => { const x = 40 + i * 340; g.fillStyle = '#ffffff'; g.fillRect(x, 120, 300, 330); if (i === 0) sun(x + 150, 260, 60); if (i === 1) { sun(x + 190, 230, 46); cld(x + 135, 295, 1, '#aebccb'); } if (i === 2) cld(x + 150, 270, 1.25, '#8fa0b4'); if (i === 3) { cld(x + 150, 240, 1.15, '#6f8298'); g.strokeStyle = '#2f86c4'; g.lineWidth = 13; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x + 90 + k * 40, 320); g.lineTo(x + 70 + k * 40, 390); g.stroke(); } } });
  g.fillStyle = '#ffffff'; g.fillRect(40, 490, 1320, 270); g.strokeStyle = '#d5dde5'; g.lineWidth = 3; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(40, 490 + k * 67); g.lineTo(1360, 490 + k * 67); g.stroke(); }
  g.strokeStyle = '#d2483a'; g.lineWidth = 11; g.beginPath(); for (let i = 0; i <= 60; i++) { const x = 70 + i * 21, y = 660 - 105 * sin(PI * cl((i - 8) / 46)) + 14 * sin(i * 0.7); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
}
export function graphScreen(g, W, Hh) {
  g.fillStyle = '#f7fafc'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#2b3a48'; g.fillRect(0, 0, W, 70);
  g.strokeStyle = '#d5dde5'; g.lineWidth = 3; for (let x = 80; x < W; x += 120) { g.beginPath(); g.moveTo(x, 110); g.lineTo(x, 740); g.stroke(); } for (let y = 120; y < Hh; y += 100) { g.beginPath(); g.moveTo(60, y); g.lineTo(1340, y); g.stroke(); }
  g.strokeStyle = '#1d4f86'; g.lineWidth = 7; g.beginPath(); for (let x = 80; x <= 1320; x += 4) { const t = (x - 80) / 1240; let a = 8; if (t > 0.25) a += 70 * exp(-(t - 0.25) * 6); if (t > 0.55) a += 230 * exp(-(t - 0.55) * 5); const y = 420 + a * sin(x * 0.09) * (0.55 + 0.8 * seed(x)); x > 80 ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
}

// ── 미터 원기: X자 단면의 백금·이리듐 막대
export function prototype(p) {
  const m = metal(0xd5dade, { roughness: 0.2 });
  const g = grp(p, 0, 0.62, 0), sh = new THREE.Shape(), a = 0.5, t = 0.13;
  sh.moveTo(-a, a); sh.lineTo(-a + t * 1.3, a); sh.lineTo(-t, 0.09); sh.lineTo(t, 0.09); sh.lineTo(a - t * 1.3, a); sh.lineTo(a, a); sh.lineTo(t * 1.6, 0); sh.lineTo(a, -a); sh.lineTo(a - t * 1.3, -a); sh.lineTo(t, -0.09); sh.lineTo(-t, -0.09); sh.lineTo(-a + t * 1.3, -a); sh.lineTo(-a, -a); sh.lineTo(-t * 1.6, 0); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 7.2, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 2 }); geo.translate(0, 0, -3.6); geo.rotateY(H); mesh(g, geo, m);
  for (const x of [-3.25, 3.25]) { for (let i = -1; i <= 1; i++) line(g, [x + i * 0.07, 0.1, -0.13], [x + i * 0.07, 0.1, 0.13], basic(0x2b3036), i ? 0.008 : 0.012); }
  box(p, 8.2, 0.24, 1.9, matte(0x8a5a35), 0, -0.12, 0, 0.07); for (const x of [-2.3, 2.3]) { box(p, 0.5, 0.14, 1.2, matte(0x6b2f3a), x, 0.07, 0, 0.04); cyl(p, 0.09, 0.09, 1.0, metal(0xc9a24a), x, 0.2, 0).rotation.x = H; }
  return { bar: [0, 1.1, 0], markL: [-3.25, 0.75, 0.15], markR: [3.25, 0.75, 0.15] };
}
// ── 방전관 램프(크립톤)와 레이저 장치
export function dischargeLamp(p) {
  const glow2 = c => basic(c, { transparent: true, opacity: 0.34, depthWrite: false });
  box(p, 4.6, 0.3, 1.5, matte(0x2b3036), 0, 0.15, 0, 0.08);
  for (const x of [-1.85, 1.85]) { box(p, 0.55, 1.3, 0.8, paint(0x46535f), x, 0.95, 0, 0.1); cyl(p, 0.2, 0.2, 0.36, metal(0xc9d0d6), x * 0.84, 1.45, 0).rotation.z = H; cyl(p, 0.09, 0.09, 0.14, metal(0xc9a24a), x, 1.68, 0); }
  const x1 = (r, l, m) => { const c = hush(cyl(p, r, r, l, m, 0, 1.45, 0, 48)); c.rotation.z = H; return c; };
  x1(0.075, 2.6, basic(0xffd9a0)); od(x1(0.15, 2.7, glow2(0xf2702a)), 3); od(x1(0.25, 2.8, glow2(0xf08a40)), 4); od(x1(0.3, 2.95, soft(0xd8ecf8, 0.28, { side: THREE.DoubleSide })), 6);
  od(hush(line(p, [-1.4, 1.72, 0.12], [1.4, 1.72, 0.12], soft(0xffffff, 0.75), 0.014)), 8);
  tube(p, [[-1.85, 0.6, 0.4], [-1.5, 0.34, 0.8], [1.2, 0.34, 0.85], [1.85, 0.6, 0.4]], 0.04, matte(0xa8392b));
  return { tube: [0, 1.75, 0.3], base: [0, 0.3, 0.75] };
}
export function laserHead(p, x, y, z, s = 1, { beam = 2.6, color = 0xe23a2c } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  box(g, 2.4, 0.2, 1.3, matte(0x2b3036), 0, 0.1, 0, 0.05); for (const a of [-0.7, 0.7]) box(g, 0.25, 0.55, 0.8, metal(0x8a929c), a, 0.45, 0, 0.05);
  box(g, 2.2, 0.75, 0.9, paint(0x2f6b4a), 0, 1.05, 0, 0.14); for (let i = 0; i < 6; i++) box(g, 0.07, 0.04, 0.7, matte(0x1f4a33), -0.75 + i * 0.16, 1.44, 0, 0.01);
  const c = cyl(g, 0.24, 0.27, 0.35, metal(0xc9d0d6), 1.25, 1.05, 0); c.rotation.z = -H; const l = cyl(g, 0.15, 0.15, 0.05, paint(0x7a1f1a, { roughness: 0.03 }), 1.43, 1.05, 0); l.rotation.z = H;
  if (beam) { const b = (r, o) => { const t = hush(cyl(g, r, r, beam, basic(color, { transparent: true, opacity: o, depthWrite: false }), 1.45 + beam / 2, 1.05, 0, 16)); t.rotation.z = H; t.renderOrder = 4; }; b(0.035, 1); b(0.09, 0.22); }
  return { exit: [x + 1.45 * s, y + 1.05 * s, z], beamEnd: [x + (1.45 + beam) * s, y + 1.05 * s, z] };
}
// ── 신경 세포
export function neuron(p) {
  const body = matte(0xe8a07c, { roughness: 0.55 }), sheath = matte(0xf2e0a8, { roughness: 0.5 }), dk = matte(0x9a4a6a);
  lumpy(p, -3.2, 0, 0, 0.72, body, { amp: 0.14, f: 2.2 }); ball(p, -3.22, 0.05, 0.62, 0.27, 0.27, 0.2, dk); ball(p, -3.16, 0.1, 0.8, 0.08, 0.08, 0.05, matte(0x6f2f4a));
  [[2.5, 0], [2.0, 0.3], [3.05, -0.1], [3.7, 0.2], [4.3, -0.2], [1.45, 0]].forEach(([a, z], i) => { const d = [cos(a), sin(a)], P = (r, o) => [-3.2 + d[0] * r - d[1] * o, d[1] * r + d[0] * o, z * r * 0.5];
    taper(p, [P(0.55, 0), P(1.05, 0.12 * (i % 2 ? 1 : -1)), P(1.6, -0.05)], t => 0.17 * (1 - t) + 0.05, body, { seg: 30 });
    for (const k of [-1, 1]) taper(p, [P(1.05, 0.11 * (i % 2 ? 1 : -1)), P(1.38, 0.3 * k), P(1.72, 0.45 * k)], t => 0.07 * (1 - t) + 0.02, body, { seg: 24 });
  });
  const path = [[-2.6, -0.05, 0], [-1.6, -0.3, 0], [0, 0.05, 0], [1.6, 0.2, 0], [2.9, -0.05, 0]], c = new THREE.CatmullRomCurve3(path.map(V));
  taper(p, path, t => 0.11 + 0.08 * exp(-t * 16), body, { seg: 120 });
  for (let i = 0; i < 5; i++) { const t0 = 0.14 + i * 0.172; taper(p, N(8, k => c.getPointAt(t0 + 0.14 * k / 7).toArray()), t => 0.14 + 0.16 * pow(sin(PI * cl(t * 0.9 + 0.05)), 0.45), sheath, { seg: 36 }); }
  [[0.55, 0.3], [0.1, -0.35], [-0.5, 0.15], [0.85, -0.3]].forEach(([y, z], i) => { const e = [3.95 + 0.15 * (i % 2), y, z]; taper(p, [[2.85, -0.05, 0], [3.35, y * 0.4, z * 0.4], e], t => 0.09 * (1 - t) + 0.04, body, { seg: 30 }); ball(p, ...e, 0.13, 0.13, 0.13, matte(0xd9785a)); });
  return { soma: [-3.2, 0.75, 0.3], dendrite: [-4.3, 0.95, 0], axon: [0.55, 0.45, 0.2], end: [4.1, 0.55, 0.3], start: [-2.5, -0.1, 0.2] };
}
// ── 광섬유: 피복, 클래딩, 코어를 단계로 벗기고 속의 빛이 꺾이며 간다
export function fiber(p) {
  const along = (x0, x1, r, m) => { const c = cyl(p, r, r, x1 - x0, m, (x0 + x1) / 2, 0, 0, 72); c.rotation.z = H; return c; };
  along(-4.4, -1.9, 0.78, paint(0x2f6b4a, { roughness: 0.35 })); torus(p, 0.78, 0.03, matte(0x1f4a33), -4.4, 0, 0).rotation.y = H;
  along(-1.9, -0.6, 0.6, paint(0xf2b21f));
  od(hush(along(-0.6, 4.2, 0.46, soft(0xcfeaf6, 0.34, { side: THREE.DoubleSide }))), 6); od(hush(along(-0.6, 4.2, 0.2, soft(0x8fd0ee, 0.3))), 4);
  for (const [x, r] of [[4.2, 0.46], [4.2, 0.2], [-0.6, 0.46]]) torus(p, r, 0.014, basic(0x3f86a8), x, 0, 0).rotation.y = H;
  for (const k of [-1, 1]) od(hush(line(p, [-0.6, k * 0.2, 0], [4.2, k * 0.2, 0], basic(0x5aa6c8), 0.01)), 7);
  const zz = []; for (let i = 0; i <= 8; i++) zz.push([-0.6 + i * 0.6, i % 2 ? 0.19 : (i ? -0.19 : 0), 0.01]);
  for (let i = 0; i < 8; i++) { od(hush(line(p, zz[i], zz[i + 1], basic(0xf0372a), 0.035)), 9); od(hush(line(p, zz[i], zz[i + 1], basic(0xf0372a, { transparent: true, opacity: 0.25, depthWrite: false }), 0.085)), 9); }
  hush(ball(p, 4.25, -0.19, 0.01, 0.13, 0.13, 0.13, basic(0xff8a6a, { transparent: true, opacity: 0.6 }))); ball(p, 4.22, -0.19, 0.01, 0.06, 0.06, 0.06, basic(0xfff2e8));
  return { core: [2.4, 0.2, 0.2], clad: [3.4, 0.46, 0], jacket: [-3.2, 0.78, 0], light: [1.2, -0.0, 0.1], end: [4.25, -0.19, 0] };
}
// ── 개구리: 긴 혀로 파리를 잡는 순간
export function frog(p) {
  const g = grp(p, 0, 0, 0), green = new THREE.MeshPhysicalMaterial({ color: 0x5f9e3f, roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.35 }), dark = matte(0x35602a), cream = matte(0xe6e2a8, { roughness: 0.5 });
  const geo = new THREE.SphereGeometry(1, 200, 130), a = geo.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i); const head = ss(0.2, 1, x); let X = x * 1.25, Y = y * 0.66 * (1 - 0.22 * head) + 0.12 * head - 0.1 * ss(0.3, 1, -x), Z = z * 0.82 * (1 - 0.28 * head * head);
    X += 0.0; a.setXYZ(i, X, Y, Z);
    const n = fbm(x * 4 + z * 3, y * 4 + z), spot = ss(0.06, 0.16, fbm(x * 3.2 + 7, z * 3.2 + y)), stripe = exp(-((z / 0.09) ** 2)) * ss(0.2, 0.6, y); let c = new THREE.Color(0x6aa843).multiplyScalar(1 + 0.3 * n); c.lerp(new THREE.Color(0x2f5a26), spot * ss(-0.1, 0.35, y)); c.lerp(new THREE.Color(0xc9d86a), stripe); c.lerp(new THREE.Color(0xe9e4ac), ss(-0.02, -0.4, y)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const gm = green.clone(); gm.color.set(0xffffff); gm.vertexColors = true; const b = grp(g, 0, 0.95, 0); b.rotation.z = 0.3; mesh(b, geo, gm);
  for (const k of [-1, 1]) {
    ball(b, 0.66, 0.5, k * 0.36, 0.27, 0.27, 0.25, green); ball(b, 0.74, 0.54, k * 0.5, 0.17, 0.17, 0.12, new THREE.MeshPhysicalMaterial({ color: 0xd9a92a, roughness: 0.08, clearcoat: 1 })); ball(b, 0.76, 0.54, k * 0.6, 0.11, 0.075, 0.04, paint(0x0d0d0d, { roughness: 0.03 })); ball(b, 0.8, 0.58, k * 0.635, 0.025, 0.025, 0.015, basic(0xffffff));
    torus(b, 0.1, 0.03, matte(0x6b5a2a), 0.3, 0.26, k * 0.7).rotation.y = k * 0.25;
    ball(b, 1.16, 0.2, k * 0.14, 0.03, 0.025, 0.03, dark);
    tube(b, [[1.2, 0.06, 0], [0.95, -0.05, k * 0.4], [0.5, -0.1, k * 0.66]], 0.02, dark);
    taper(g, [[-0.6, 0.85, k * 0.55], [-0.1, 0.82, k * 1.15], [0.15, 0.6, k * 1.28]], t => 0.3 - 0.1 * t, green, { seg: 40 });
    taper(g, [[0.15, 0.6, k * 1.28], [-0.45, 0.3, k * 1.15], [-1.1, 0.2, k * 0.9]], t => 0.19 - 0.08 * t, green, { seg: 40 }); ball(g, 0.15, 0.6, k * 1.28, 0.2, 0.2, 0.2, green);
    taper(g, [[-1.1, 0.2, k * 0.9], [-0.55, 0.08, k * 1.25], [-0.15, 0.06, k * 1.45]], t => 0.1 - 0.04 * t, green, { seg: 30 });
    [[0.55, 1.5], [0.5, 1.72], [0.22, 1.85], [-0.12, 1.82]].forEach(([x, z]) => { taper(g, [[-0.15, 0.06, k * 1.45], [(x - 0.15) / 2, 0.05, k * (1.45 + z) / 2], [x, 0.04, k * z]], () => 0.035, green, { seg: 16 }); ball(g, x, 0.045, k * z, 0.055, 0.045, 0.055, green); });
    taper(g, [[0.55, 0.85, k * 0.55], [0.75, 0.5, k * 0.85], [0.85, 0.3, k * 0.85]], t => 0.17 - 0.05 * t, green, { seg: 30 }); taper(g, [[0.85, 0.3, k * 0.85], [1.05, 0.14, k * 0.8], [1.18, 0.07, k * 0.76]], t => 0.11 - 0.05 * t, green, { seg: 30 });
    [[1.55, 0.95], [1.62, 0.72], [1.5, 0.5]].forEach(([x, z]) => { taper(g, [[1.18, 0.07, k * 0.76], [x, 0.04, k * z]], () => 0.033, green, { seg: 12 }); ball(g, x, 0.045, k * z, 0.05, 0.04, 0.05, green); });
  }
  const tongue = matte(0xe57a86, { roughness: 0.35 }); const tg = taper(g, [[1.18, 1.34, 0], [1.9, 1.95, 0], [2.7, 2.2, 0], [3.35, 2.25, 0]], t => 0.11 - 0.05 * t, tongue, { seg: 80 }); tg.userData.noShadow = true; ball(g, 3.4, 2.25, 0, 0.17, 0.13, 0.14, tongue);
  const f = grp(g, 3.68, 2.33, 0); f.name = 'fly'; ball(f, 0, 0, 0, 0.17, 0.11, 0.11, paint(0x2b2f36)); ball(f, 0.19, 0.02, 0, 0.09, 0.09, 0.09, paint(0x2b2f36)); for (const k of [-1, 1]) { ball(f, 0.23, 0.05, k * 0.065, 0.05, 0.05, 0.04, paint(0x8a2a22)); const w = ball(f, -0.1, 0.16, k * 0.12, 0.2, 0.012, 0.09, soft(0xcfe2ee, 0.75)); w.rotation.z = -0.5; w.rotation.x = k * 0.5; for (let i = 0; i < 3; i++) line(f, [0.06 - i * 0.09, -0.05, k * 0.08], [0.1 - i * 0.14, -0.2, k * 0.17], matte(0x1d2025), 0.012); }
  const leafm = matte(0x3f7d3a, { side: THREE.DoubleSide }); const pad = lathe(g, [[0.001, -0.02], [2.2, -0.02], [2.35, 0.0], [2.2, 0.015], [0.001, 0.015]], leafm, 0, 0, 0, 96); pad.scale.set(1.05, 1, 0.9); for (let i = 0; i < 11; i++) { const an = i * 0.571; line(g, [0, 0.02, 0], [2.1 * cos(an), 0.02, 1.85 * sin(an)], matte(0x6da24e), 0.014); }
  f.traverse(o => { o.userData.noShadow = true; }); return { tongue: [2.5, 2.2, 0.1], fly: [3.7, 2.4, 0], head: [0.95, 1.95, 0.4] };
}
// ── 지층이 드러난 산
export function strata(p) {
  const layers = [[0.0, 0.55, 0x8a6a4a], [0.55, 0.95, 0xc9a36a], [0.95, 1.2, 0x6f665e], [1.2, 1.75, 0xd8bd8a], [1.75, 2.1, 0xa8663f], [2.1, 2.55, 0xb9ab93], [2.55, 2.85, 0x857060]];
  const top = (x, z) => max(0.35, 3.15 * exp(-pow(abs(x + 0.4) / 2.9, 2.4)) + 0.4 * fbm(x * 1.3 + z, z * 1.7) - 0.28 * pow(abs(min(0, z)) , 1.2));
  const wave = x => 0.22 * sin(x * 0.75 + 0.6) + 0.05 * sin(x * 2.9);
  const nx = 220, nz = 60, X = i => -4.2 + 8.4 * i / nx, Z = j => -2.2 + 2.2 * j / nz;
  { const pos = [], col = [], idx = [], ny = 90;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = X(i), y = top(x, 0) * j / ny, v = y - wave(x) * cl(y * 1.5); let c = layers[layers.length - 1][2]; for (const [a, b, q] of layers) if (v < b) { c = q; break; } const n = noise(x * 21, y * 21) - 0.5, band = 0.08 * sin(v * 38 + noise(x * 2, v * 3) * 4); const C = new THREE.Color(c).multiplyScalar(1 + 0.28 * n + band); const edge = layers.some(([a, b]) => abs(v - b) < 0.022); if (edge) C.multiplyScalar(0.66); col.push(C.r, C.g, C.b); pos.push(x, y, 0.02 * fbm(x * 6, y * 9)); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 0.95 })); }
  { const pos = [], col = [], idx = [];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = X(i), z = Z(j), h = j === nz ? top(x, 0) : top(x, z); pos.push(x, h, z); const c = new THREE.Color(0x7da34e).lerp(new THREE.Color(0x4c7a3a), cl(0.5 + 2.2 * fbm(x * 2.2, z * 2.2))).multiplyScalar(1 + 0.2 * (noise(x * 14, z * 14) - 0.5)); col.push(c.r, c.g, c.b); }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 0.95, side: THREE.DoubleSide })); }
  tube(p, N(120, i => { const x = X(i / 119 * nx); return [x, top(x, 0), 0.01]; }), 0.05, matte(0x5f8d42), { n: 300 });
  N(46, i => { const x = (seed(i + 2) - 0.5) * 7.8, z = -0.25 - 1.6 * seed(i + 30); tree(p, x, top(x, z) - 0.05, z, 0.42 + 0.3 * seed(i + 8), i % 3 === 0 ? 1 : 0); });
  box(p, 8.6, 0.25, 2.5, matte(0x6b5138), 0, -0.12, -1.05, 0.04);
  return { top: [-0.4, top(-0.4, 0), 0], old: [1.5, 0.3, 0.05], young: [-0.2, 2.6, 0.05] };
}

// ── 어른(키 약 1.7 m 비례: 머리 길이의 7배쯤). 키 H
export function adultMan(p, x, z, H0 = 5.2) {
  const g = grp(p, x, 0, z); g.scale.setScalar(H0 / 5.2);
  const skin = matte(0xeebd98, { roughness: 0.7 }), shirt = matte(0x2f6b4a), pants = matte(0x39455a), shoe = paint(0x3a2a20), hair = matte(0x2e231d, { side: THREE.DoubleSide });
  for (const s of [-1, 1]) {
    taper(g, [[0.2 * s, 2.65, 0], [0.22 * s, 1.45, 0.03], [0.23 * s, 0.22, 0]], t => 0.2 - 0.09 * t, pants, { seg: 40 });
    ball(g, 0.23 * s, 0.13, 0.11, 0.15, 0.12, 0.3, shoe); box(g, 0.29, 0.05, 0.58, matte(0x1d1612), 0.23 * s, 0.03, 0.11, 0.02);
    ball(g, 0.5 * s, 3.92, 0, 0.17, 0.17, 0.17, shirt);
    taper(g, [[0.52 * s, 3.95, 0], [0.66 * s, 3.2, 0], [0.71 * s, 2.55, 0.08]], t => 0.15 - 0.06 * t, shirt, { seg: 40 });
    taper(g, [[0.71 * s, 2.55, 0.08], [0.72 * s, 2.4, 0.1]], () => 0.07, skin, { seg: 8 }); ball(g, 0.725 * s, 2.25, 0.11, 0.08, 0.17, 0.1, skin); ball(g, 0.66 * s, 2.34, 0.17, 0.035, 0.09, 0.035, skin);
  }
  const torso = lathe(g, [[0.001, 2.45], [0.3, 2.47], [0.4, 2.65], [0.37, 3.0], [0.45, 3.45], [0.55, 3.85], [0.5, 4.08], [0.3, 4.18], [0.14, 4.22], [0.001, 4.23]], shirt, 0, 0, 0, 64); torso.scale.z = 0.62;
  const belt = lathe(g, [[0.385, 2.6], [0.41, 2.62], [0.4, 2.75], [0.38, 2.77]], matte(0x2a2018), 0, 0, 0, 64); belt.scale.z = 0.66; box(g, 0.14, 0.12, 0.05, metal(0xc9a24a), 0, 2.69, 0.27, 0.01);
  for (let i = 0; i < 5; i++) ball(g, 0, 2.95 + i * 0.23, 0.6 * (0.37 + 0.14 * ss(3.0, 3.85, 2.95 + i * 0.23)) + 0.015, 0.025, 0.025, 0.012, matte(0xf3f0e6));
  for (const s of [-1, 1]) { const c = box(g, 0.22, 0.12, 0.05, matte(0xf3f0e6), 0.11 * s, 4.12, 0.2, 0.02); c.rotation.set(-0.5, 0, -0.45 * s); }
  cyl(g, 0.14, 0.16, 0.3, skin, 0, 4.3, 0);
  const hd = grp(g, 0, 4.75, 0.02); lathe(hd, [[0.001, -0.45], [0.14, -0.42], [0.26, -0.28], [0.33, -0.05], [0.35, 0.14], [0.31, 0.32], [0.19, 0.44], [0.001, 0.47]], skin, 0, 0, 0, 64);
  const cap = new THREE.SphereGeometry(1, 96, 48), a = cap.attributes.position, uv = cap.attributes.uv;
  for (let i = 0; i < a.count; i++) { const az = uv.getX(i) * 2 * PI, t = 1 - uv.getY(i), fr = cos(az), lim = fr > 0.5 ? 0.95 + 0.06 * sin(az * 11) : fr > 0 ? mix(1.6, 0.95, fr * 2) : 1.6 + 0.5 * -fr; const th = t * lim; a.setXYZ(i, sin(th) * sin(az) * 0.415, cos(th) * 0.5 + 0.04, sin(th) * fr * 0.415 - 0.015); }
  cap.computeVertexNormals(); mesh(hd, cap, hair);
  for (const s of [-1, 1]) { ball(hd, 0.345 * s, -0.02, 0, 0.055, 0.11, 0.07, skin); ball(hd, 0.12 * s, 0.02, 0.325, 0.038, 0.045, 0.03, paint(0x22180f)); line(hd, [0.06 * s, 0.13, 0.345], [0.2 * s, 0.135, 0.32], matte(0x2e231d), 0.02); }
  ball(hd, 0, -0.09, 0.345, 0.05, 0.085, 0.06, skin); tube(hd, [[-0.09, -0.24, 0.3], [0, -0.265, 0.32], [0.09, -0.24, 0.3]], 0.016, matte(0xb0615a));
  return { head: [x, 5.2 * H0 / 5.2, z + 0.35], body: [x, 3.3 * H0 / 5.2, z + 0.4], foot: [x + 0.25, 0.1, z + 0.4] };
}
// ── 큰 나무(굵은 줄기, 가지, 잎 덩이 여러 개)
export function bigTree(p) {
  const bark = matte(0x76533a, { roughness: 0.95 });
  taper(p, [[0, 0, 0], [0.04, 0.7, 0], [-0.04, 1.5, 0], [0.02, 2.4, 0]], t => 0.42 - 0.22 * t + 0.2 * exp(-t * 14), bark, { seg: 50 });
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.2; taper(p, [[0.1 * cos(a), 0.3, 0.1 * sin(a)], [0.55 * cos(a), 0.09, 0.55 * sin(a)], [(0.9 + 0.3 * seed(i)) * cos(a), 0.03, (0.9 + 0.3 * seed(i)) * sin(a)]], t => 0.15 * (1 - t) + 0.02, bark, { seg: 24 }); }
  const clumps = [[0, 4.6, 0, 1.05], [-1.25, 3.9, 0.2, 0.9], [1.3, 3.95, 0.1, 0.92], [-0.6, 4.5, -0.6, 0.85], [0.75, 4.55, -0.5, 0.85], [-1.7, 3.1, -0.1, 0.68], [1.75, 3.15, -0.2, 0.7], [-0.5, 3.4, 0.85, 0.75], [0.65, 3.3, 0.8, 0.72], [0.1, 3.9, 0.8, 0.8], [0, 3.4, -0.9, 0.9]];
  clumps.forEach(([x, y, z, r], i) => { taper(p, [[0, 1.6 + 0.07 * i, 0], [x * 0.35, mix(1.9, y, 0.5), z * 0.35], [x * 0.85, y - r * 0.25, z * 0.85]], t => 0.14 * (1 - t) + 0.035, bark, { seg: 24 }); lumpy(p, x, y, z, r * 0.74, matte([0x35602c, 0x3f6e31, 0x2f5628][i % 3]), { amp: 0.14, f: 2.6, seg: 64 }); });
  const n = 6200, lg = new THREE.SphereGeometry(1, 8, 6); lg.scale(0.105, 0.022, 0.062);
  const im = new THREE.InstancedMesh(lg, matte(0xffffff, { roughness: 0.75 }), n), o = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) { const [x, y, z, r] = clumps[i % clumps.length], yy = 1 - 2 * seed(i + 0.3), rr = sqrt(1 - yy * yy), a = 6.283 * seed(i * 1.7 + 9), q = r * (0.76 + 0.34 * seed(i * 2.3 + 4)); o.position.set(x + rr * cos(a) * q, y + yy * q * 0.85, z + rr * sin(a) * q); o.rotation.set((seed(i + 11) - 0.5) * 1.6, seed(i + 12) * 6.3, (seed(i + 13) - 0.5) * 1.6); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set([0x5b9440, 0x6fa84c, 0x4c8236, 0x7fb558, 0x447a32][i % 5]).multiplyScalar(0.85 + 0.25 * ss(-1, 1, yy))); }
  im.castShadow = true; p.add(im);
  return { trunk: [0, 1.2, 0.35], crown: [0.1, 4.2, 1.5], root: [0.9, 0.08, 0.6] };
}
