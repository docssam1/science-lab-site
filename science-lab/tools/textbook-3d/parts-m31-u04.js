// 교재 그림용 3D 부품: 중3-1 4단원 「운동과 에너지」(롤러코스터, 실험 수레와 레일, 섬광 사진 판, 낙하 관, 말뚝, 진자, 달의 우주인 …)
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { child, tree, grass, land, fbm, N } from './parts-land.js';
import { ball, seed, cloud } from './parts-water.js';
import { hand, blob, cap, ell, chain, join } from './parts-s51-u04.js';
export const PI = Math.PI, H = PI / 2;
const { sin, cos, max, min, abs, hypot, atan2 } = Math;
export const V = (a) => new THREE.Vector3(...a);
export const quiet = m => { m.userData.noShadow = true; return m; };
export const flat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
export const ghost = (c, a = 0.3) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, transparent: true, opacity: a, depthWrite: false });
export const at2 = (g, p) => { g.updateWorldMatrix(true, false); return g.localToWorld(V(p)).toArray(); };

export function sky(p, top = '#8fc6ee', bottom = '#e6f4fb') {
  const c = document.createElement('canvas'); c.width = 8; c.height = 256; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 256);
  q.addColorStop(0, top); q.addColorStop(1, bottom); g.fillStyle = q; g.fillRect(0, 0, 8, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; p.parent.background = t;
}

// ── 롤러코스터 레일: 두 가닥 레일, 굵은 등뼈 관, 갈비살, 기둥과 받침
export function track(p, pts, { gauge = 0.62, color = 0xd2432f, spine = 0xf2b632, post = 0xe9eef2, every = 1.25, ground = 0, supports = true, rail = 0.055, skip = null } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), L = c.getLength(), up = new THREE.Vector3(0, 1, 0);
  const frame = s => { const u = max(0, min(1, s / L)), P = c.getPointAt(u), T = c.getTangentAt(u).normalize(), S = T.clone().cross(up).normalize(), U = S.clone().cross(T).normalize(); return { P, T, S, U }; };
  const n = Math.ceil(L * 9), along = (ds, du) => N(n + 1, i => { const f = frame(i / n * L); return f.P.clone().addScaledVector(f.S, ds).addScaledVector(f.U, du).toArray(); });
  const red = paint(color), yel = paint(spine), m = Math.ceil(L * 14);
  for (const s of [-1, 1]) tube(p, along(s * gauge / 2, 0), rail, red, { n: m });
  tube(p, along(0, -0.3), 0.105, yel, { n: m });
  const nt = Math.floor(L / 0.27);
  N(nt + 1, i => { const f = frame(i / nt * L), a = f.P.clone().addScaledVector(f.S, -gauge / 2), b = f.P.clone().addScaledVector(f.S, gauge / 2), d = f.P.clone().addScaledVector(f.U, -0.3); line(p, a.toArray(), b.toArray(), red, 0.027); line(p, a.toArray(), d.toArray(), red, 0.022); line(p, b.toArray(), d.toArray(), red, 0.022); });
  if (supports) {
    const pm = paint(post), k = Math.floor(L / every), con = matte(0xc4beb2, { roughness: 0.95 }); let prev = null;
    N(k + 1, i => {
      const f = frame(i / k * L * 0.995 + 0.002), t = f.P.clone().addScaledVector(f.U, -0.36), h = t.y - ground;
      if (h < 0.25 || (skip && skip(t))) { prev = null; return; }
      const side = new THREE.Vector3(-f.T.z, 0, f.T.x).normalize(), spread = min(0.9, 0.12 + h * 0.1);
      const feet = h > 2.4 ? [-1, 1].map(s => new THREE.Vector3(t.x + side.x * spread * s, ground, t.z + side.z * spread * s)) : [new THREE.Vector3(t.x, ground, t.z)];
      feet.forEach(q => { line(p, q.toArray(), t.toArray(), pm, h > 2.4 ? 0.062 : 0.07); cyl(p, 0.14, 0.17, 0.14, con, q.x, ground + 0.07, q.z, 24); torus(p, 0.085, 0.022, metal(0x9aa3ad), q.x, ground + 0.16, q.z).rotation.x = H; });
      if (feet.length === 2) for (let y = 1.3; y < h - 0.6; y += 1.4) { const at = (j, yy) => feet[j].clone().lerp(t, (yy - ground) / h).toArray(); line(p, at(0, y), at(1, y), pm, 0.028); line(p, at(0, y - 1.2 < ground ? ground + 0.15 : y - 1.2), at(1, y), pm, 0.018); }
      if (prev && h > 2 && prev.h > 2) { const y = min(h, prev.h) * 0.55 + ground; line(p, [prev.t.x, y, prev.t.z], [t.x, y - 0.7, t.z], pm, 0.02); line(p, [t.x, y, t.z], [prev.t.x, y - 0.7, prev.t.z], pm, 0.02); }
      prev = { t: t.clone(), h };
    });
  }
  const place = (g, s, lift = 0) => { const f = frame(s); g.position.copy(f.P).addScaledVector(f.U, lift); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(f.T, f.U, f.S)); return f; };
  return { curve: c, L, frame, place };
}

const extrude = (g, pts, d, mat, bevel = 0.07, x = 0, y = 0, z = 0) => { const s = new THREE.Shape(); s.moveTo(...pts[0][0]); pts.slice(1).forEach(q => q.length > 1 ? s.quadraticCurveTo(...q[1], ...q[0]) : s.lineTo(...q[0])); const e = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 20 }); e.translate(0, 0, -d / 2); return mesh(g, e, mat, x, y, z); };
export { extrude };

// 앉은 아이. 앞은 +x. cheer: 두 팔을 번쩍
export function rideKid(g, x, y, z, { s = 0.6, shirt = 0xd9a441, hair = 0x3a2b22, cheer = false, look = 0.45, mouth = true, long = false } = {}) {
  const k = child(g, 0, 0, { turn: H - look, shirt, hair, hip: [0, 0.3, -0.05], chest: [0, 0.92, 0], head: [0, 1.5, 0.05], feet: [[-0.2, 0.2, 0.42], [0.2, 0.2, 0.42]], knees: [[-0.2, 0.36, 0.34], [0.2, 0.36, 0.34]],
    hands: cheer ? [[-0.82, 2.14, 0.08], [0.82, 2.14, 0.08]] : [[-0.22, 0.83, 0.6], [0.22, 0.83, 0.6]], elbows: cheer ? [[-0.68, 1.42, 0.05], [0.68, 1.42, 0.05]] : [[-0.46, 0.8, 0.22], [0.46, 0.8, 0.22]] });
  k.position.set(x, y, z); k.scale.setScalar(s);
  if (mouth) { const m = ball(k, 0, 1.305, 0.405, 0.085, cheer ? 0.082 : 0.056, 0.04, matte(0x7a2b30)); quiet(m); quiet(ball(k, 0, 1.275, 0.432, 0.052, 0.028, 0.016, matte(0xe8777a))); quiet(box(k, 0.09, 0.022, 0.02, matte(0xffffff), 0, 1.352, 0.437, 0.008)); }
  if (long) { const hm = matte(hair); for (const q of [-1, 1]) tube(k, [[q * 0.34, 1.62, -0.18], [q * 0.46, 1.36, -0.34], [q * 0.5, 1.16, -0.55]], 0.11, hm); }
  return k;
}
// 롤러코스터 차 한 량. 원점은 레일 위 가운데, 앞은 +x
export function coasterCar(p, { color = 0x1f7a57, trim = 0xfff4d8, riders = [], nose = false } = {}) {
  const g = grp(p), body = paint(color, { roughness: 0.22, clearcoat: 1 }), dark = matte(0x2a3038), steel = metal(0xc3cbd3);
  for (const x of [-0.45, 0.45]) { box(g, 0.14, 0.08, 1.0, dark, x, 0.13, 0, 0.02); for (const z of [-1, 1]) { const w = cyl(g, 0.11, 0.11, 0.09, dark, x, 0.11, z * 0.31, 32); w.rotation.x = H; cyl(g, 0.05, 0.05, 0.11, steel, x, 0.11, z * 0.31, 20).rotation.x = H; box(g, 0.1, 0.22, 0.04, steel, x, 0.12, z * 0.42, 0.015); } }
  box(g, 1.3, 0.16, 1.0, paint(0x39434c), 0, 0.27, 0, 0.06);
  const side = nose ? [[[-0.72, 0.28]], [[0.66, 0.28]], [[0.98, 0.46], [0.94, 0.28]], [[0.62, 0.7], [0.94, 0.68]], [[0.36, 0.68]], [[0.18, 0.5], [0.24, 0.68]], [[-0.3, 0.5]], [[-0.46, 0.76], [-0.34, 0.74]], [[-0.7, 0.72], [-0.64, 0.84]], [[-0.72, 0.28], [-0.8, 0.46]]] : [[[-0.7, 0.28]], [[0.64, 0.28]], [[0.72, 0.56], [0.76, 0.34]], [[0.48, 0.66], [0.66, 0.68]], [[0.24, 0.5], [0.3, 0.64]], [[-0.3, 0.5]], [[-0.46, 0.76], [-0.34, 0.74]], [[-0.68, 0.72], [-0.64, 0.82]], [[-0.7, 0.28], [-0.77, 0.46]]];
  for (const z of [-0.53, 0.53]) { extrude(g, side, 0.08, body, 0.045, 0, 0, z); tube(g, [[-0.66, 0.42, z * 1.17], [-0.1, 0.4, z * 1.17], [0.62, 0.45, z * 1.17]], 0.032, paint(trim)); ball(g, 0.34, 0.48, z * 1.18, 0.07, 0.07, 0.02, paint(0xf2b632)); }
  box(g, 0.1, 0.42, 1.04, body, nose ? 0.76 : 0.62, 0.46, 0, 0.05); box(g, 0.12, 0.5, 1.04, body, -0.64, 0.5, 0, 0.05); box(g, 1.24, 0.1, 1.0, body, 0, 0.34, 0, 0.03);
  if (nose) { for (const z of [-0.3, 0.3]) { ball(g, 0.95, 0.5, z, 0.06, 0.09, 0.11, flat(0xfff6c4)); torus(g, 0.1, 0.022, steel, 0.95, 0.5, z).rotation.y = H; } }
  for (const z of [-0.26, 0.26]) box(g, 0.16, 0.56, 0.42, paint(0x2b3a55, { roughness: 0.6 }), -0.52, 0.76, z, 0.08);
  riders.forEach((r, i) => rideKid(g, -0.18, 0.2, i ? 0.27 : -0.27, r));
  if (riders.length) { tube(g, [[0.36, 0.5, -0.5], [0.24, 0.7, -0.46], [0.2, 0.71, 0], [0.24, 0.7, 0.46], [0.36, 0.5, 0.5]], 0.042, steel, { curve: 'catmullrom' }); tube(g, [[0.2, 0.71, -0.4], [0.2, 0.71, 0.4]], 0.062, matte(0x20252b)); }
  return g;
}

// ── 놀이공원 배경 물건
export function ferris(p, x, y, z, r = 2.4) {
  const g = grp(p, x, y, z), w = paint(0xf6f7f4), red = paint(0xe0604a);
  for (const dz of [-0.22, 0.22]) { torus(g, r, 0.05, w, 0, 0, dz); torus(g, r * 0.72, 0.028, w, 0, 0, dz); N(16, i => { const a = i * PI / 8; line(g, [0, 0, dz], [r * cos(a), r * sin(a), dz], w, 0.022); }); }
  N(16, i => { const a = i * PI / 8 + 0.1; line(g, [r * cos(a), r * sin(a), -0.22], [r * cos(a), r * sin(a), 0.22], w, 0.025); });
  N(10, i => { const a = i * PI / 5 + 0.2, cx = r * cos(a), cy = r * sin(a), c = [0xe0604a, 0xf2b632, 0x3d9a74, 0x4f86c6, 0xb56bb0][i % 5]; line(g, [cx, cy, 0.3], [cx, cy - 0.2, 0.3], w, 0.018); lathe(g, [[0, -0.34], [0.2, -0.32], [0.27, -0.18], [0.27, -0.06], [0.24, -0.06], [0.24, -0.15], [0, -0.16]], paint(c), cx, cy - 0.3, 0.3, 24); lathe(g, [[0.3, 0], [0.18, 0.1], [0, 0.15]], paint(c), cx, cy - 0.22, 0.3, 24); for (const q of [-1, 1]) line(g, [cx + q * 0.22, cy - 0.38, 0.3], [cx + q * 0.22, cy - 0.22, 0.3], w, 0.014); });
  cyl(g, 0.2, 0.2, 0.7, red, 0, 0, 0, 32).rotation.x = H;
  for (const dz of [-0.45, 0.45]) for (const q of [-1, 1]) line(g, [0, 0, dz], [q * r * 0.55, -y, dz * 1.6], red, 0.09);
}
export function tent(p, x, z, s = 1, c = 0xd8503c) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  cyl(g, 0.9, 0.9, 1.0, matte(0xfbf3df), 0, 0.5, 0, 48);
  N(12, i => { const wall = new THREE.CylinderGeometry(0.915, 0.915, 1.0, 6, 1, true, i * PI / 6, PI / 12); mesh(g, wall, matte(c, { side: THREE.DoubleSide }), 0, 0.5, 0); const roof = new THREE.ConeGeometry(1.14, 0.85, 6, 1, true, i * PI / 6, PI / 6); mesh(g, roof, matte(i % 2 ? c : 0xfbf3df, { side: THREE.DoubleSide }), 0, 1.42, 0); });
  N(24, i => { const a = i * PI / 12; ball(g, 1.12 * sin(a), 0.99, 1.12 * cos(a), 0.1, 0.09, 0.1, matte(i % 2 ? c : 0xf2b632)); });
  box(g, 0.5, 0.7, 0.06, matte(0x6b3a2c), 0, 0.35, 0.9, 0.03); line(g, [0, 1.8, 0], [0, 2.3, 0], metal(), 0.02); extrude(g, [[[0, 0]], [[0.45, 0.13]], [[0, 0.28]]], 0.02, matte(0xf2b632), 0, 0.01, 2.02, 0);
}
export function balloons(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); [[0, 0, 0xe0604a], [0.34, 0.2, 0xf2b632], [-0.3, 0.26, 0x4f86c6], [0.06, 0.48, 0x3d9a74]].forEach(([a, b, c], i) => { const m = lathe(g, [[0, -0.27], [0.04, -0.25], [0.15, -0.14], [0.22, 0.04], [0.18, 0.2], [0.08, 0.27], [0, 0.28]], paint(c, { roughness: 0.16 }), a, b, i * 0.08, 40); quiet(line(g, [a, b - 0.27, i * 0.08], [0.02, -0.95, 0], matte(0x777068), 0.006)); return m; }); }
export function lampPost(p, x, z, h = 2.0) { cyl(p, 0.1, 0.13, 0.12, matte(0x3f4a52), x, 0.06, z, 20); line(p, [x, 0, z], [x, h, z], metal(0x4d5a63), 0.045); lathe(p, [[0, 0], [0.12, 0.02], [0.17, 0.26], [0.19, 0.28], [0.02, 0.4], [0, 0.4]], paint(0xfff0bd, { emissive: 0x8a6a20, emissiveIntensity: 0.35 }), x, h, z, 24); ball(p, x, h + 0.42, z, 0.05, 0.05, 0.05, metal(0x4d5a63)); }
export function fence(p, x0, x1, z, c = 0xf6f2e6) { const m = paint(c), n = Math.round((x1 - x0) / 0.3); N(n + 1, i => { const x = x0 + (x1 - x0) * i / n; box(p, 0.07, 0.5, 0.05, m, x, 0.25, z, 0.02); ball(p, x, 0.52, z, 0.048, 0.05, 0.035, m); }); for (const y of [0.16, 0.38]) box(p, x1 - x0, 0.06, 0.03, m, (x0 + x1) / 2, y, z - 0.035, 0.01); }
export function flowers(p, x0, x1, z0, z1, n = 60) { N(n, i => { const x = x0 + (x1 - x0) * seed(i * 3.1 + x0), z = z0 + (z1 - z0) * seed(i * 5.7 + z0), y = 0.1 + 0.07 * seed(i); line(p, [x, 0, z], [x, y, z], matte(0x4f7f35), 0.008); const c = [0xf2b632, 0xe0604a, 0xf5f1ec, 0xc86bb0][i % 4]; N(5, k => ball(p, x + 0.035 * cos(k * 1.26), y, z + 0.035 * sin(k * 1.26), 0.03, 0.016, 0.03, matte(c))); ball(p, x, y + 0.012, z, 0.022, 0.018, 0.022, matte(0xf4c94a)); }); }
export function tiles(p, x, z, w, d, { s = 0.42, y = 0.012, a = 0xe8dcc3, b = 0xdccbab, rot = 0 } = {}) { const g = grp(p, x, y, z); g.rotation.y = rot; box(g, w, 0.02, d, matte(0xbfae8e), 0, -0.008, 0, 0.002); const nx = Math.round(w / s), nz = Math.round(d / s); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) box(g, w / nx - 0.025, 0.02, d / nz - 0.025, matte(seed(i * 7 + j * 13) > 0.5 ? a : b), -w / 2 + (i + 0.5) * w / nx, 0.004, -d / 2 + (j + 0.5) * d / nz, 0.006); }

// ── 실험 수레(앞은 +x). 원점은 바퀴 바닥 가운데. 길이 약 1.55
export function labCart(p, x, y, z, { c = 0x2f8a5b, len = 1.5, s = 1, flag = true, load = 0, spring = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const al = metal(0xcfd5da, { roughness: 0.32 }), dk = matte(0x2b3036), L = len;
  box(g, L, 0.24, 0.72, paint(c), 0, 0.33, 0, 0.07); box(g, L * 0.92, 0.05, 0.64, al, 0, 0.47, 0, 0.015);
  for (let i = -2; i <= 2; i++) if (i) cyl(g, 0.028, 0.028, 0.012, dk, i * L * 0.17, 0.5, 0.18, 16);
  for (const a of [-1, 1]) { line(g, [a * L * 0.32, 0.18, -0.44], [a * L * 0.32, 0.18, 0.44], al, 0.025); for (const b of [-1, 1]) { const w = cyl(g, 0.18, 0.18, 0.11, dk, a * L * 0.32, 0.18, b * 0.45, 40); w.rotation.x = H; torus(g, 0.155, 0.018, matte(0x14171a), a * L * 0.32, 0.18, b * 0.5); cyl(g, 0.085, 0.085, 0.13, al, a * L * 0.32, 0.18, b * 0.45, 24).rotation.x = H; cyl(g, 0.028, 0.028, 0.16, dk, a * L * 0.32, 0.18, b * 0.45, 12).rotation.x = H; } }
  box(g, 0.08, 0.2, 0.5, dk, L / 2 + 0.03, 0.33, 0, 0.03);
  if (spring) { cyl(g, 0.045, 0.045, 0.22, al, -L / 2 - 0.08, 0.33, 0, 16).rotation.z = H; cyl(g, 0.11, 0.11, 0.05, dk, -L / 2 - 0.2, 0.33, 0, 20).rotation.z = H; }
  for (let i = 0; i < load; i++) { cyl(g, 0.24, 0.25, 0.17, metal(0xb08d3f, { roughness: 0.3 }), -0.02, 0.59 + i * 0.18, 0, 40); cyl(g, 0.05, 0.05, 0.02, dk, -0.02, 0.68 + i * 0.18, 0, 16); }
  if (flag) { line(g, [0, 0.49, 0], [0, 0.92, 0], al, 0.022); ball(g, 0, 0.98, 0, 0.085, 0.085, 0.085, paint(0xf4b62c, { emissive: 0x9a6a00, emissiveIntensity: 0.45 })); }
  return g;
}
// 알루미늄 레일(두 홈, 끝 멈치, 수평 조절 발). 윗면이 y=0
export function rail(p, x0, x1, { z = 0, y = 0, feet = true, stops = true } = {}) {
  const g = grp(p, 0, y, z), al = metal(0xb9c1c9, { roughness: 0.38 }), L = x1 - x0, cx = (x0 + x1) / 2;
  box(g, L, 0.16, 1.14, al, cx, -0.1, 0, 0.03); for (const q of [-0.57, -0.33, 0.33, 0.57]) box(g, L, 0.06, 0.05, metal(0xdfe4e8), cx, 0, q, 0.012); for (const q of [-0.45, 0.45]) box(g, L - 0.04, 0.008, 0.12, matte(0x555c64), cx, -0.017, q, 0.002);
  box(g, L - 0.3, 0.035, 0.012, matte(0x2f6b4a), cx, -0.1, 0.578, 0.003);
  for (const x of [x0, x1]) { box(g, 0.07, 0.22, 1.2, paint(0x2b3036), x, -0.08, 0, 0.02); if (stops) box(g, 0.1, 0.2, 0.5, paint(0xc8453a), x + (x < cx ? 0.1 : -0.1), 0.1, 0, 0.03); }
  if (feet) for (const x of [x0 + 0.4, x1 - 0.4]) { box(g, 0.24, 0.1, 1.3, paint(0x2b3036), x, -0.22, 0, 0.03); for (const q of [-0.55, 0.55]) { cyl(g, 0.11, 0.13, 0.09, matte(0x2b3036), x, -0.31, q, 24); cyl(g, 0.035, 0.035, 0.12, metal(), x, -0.25, q, 12); } }
  return g;
}
// 속력 측정기(광 게이트): 레일을 건너는 문 모양 + 작은 표시 상자
export function gate(p, x, y, z, { h = 1.25, w = 1.5, box_ = true } = {}) {
  const g = grp(p, x, y, z), m = paint(0x33404c);
  for (const s of [-1, 1]) { box(g, 0.16, h, 0.14, m, 0, h / 2, s * w / 2, 0.04); cyl(g, 0.04, 0.04, 0.03, flat(s > 0 ? 0xff5a48 : 0x40464c), 0, h * 0.66, s * (w / 2 - 0.08), 16).rotation.x = H; box(g, 0.3, 0.08, 0.26, m, 0, 0.02, s * w / 2, 0.02); }
  box(g, 0.2, 0.16, w + 0.14, m, 0, h, 0, 0.05);
  if (box_) { box(g, 0.62, 0.3, 0.2, paint(0xf1ede4), 0, h + 0.24, 0, 0.05); box(g, 0.44, 0.17, 0.02, flat(0x9fd8b4), 0, h + 0.25, 0.11, 0.008); }
  return g;
}
export function woodBlockG(p, x, y, z, w, h, d, c = 0xdba765) { const g = grp(p, x, y, z); box(g, w, h, d, matte(c, { roughness: 0.6 }), 0, h / 2, 0, 0.05); const gr = matte(0xa9713f); for (let i = 0; i < 4; i++) { const zz = -d * 0.34 + i * d * 0.23; tube(g, N(8, k => [-w / 2 + 0.07 + (w - 0.14) * k / 7, h + 0.002, zz + 0.03 * sin(k * 1.4 + i * 2)]), 0.006, gr); const yy = h * (0.18 + i * 0.21); tube(g, N(8, k => [-w / 2 + 0.07 + (w - 0.14) * k / 7, yy + 0.025 * sin(k * 1.1 + i), d / 2 + 0.002]), 0.006, gr); } return g; }
// 자: 가로(x0→x1, 윗면에 눈금)와 세로
export function rulerH(p, x0, y, z, cm, unit, { h = 0.42, over = 0.3 } = {}) { const L = cm * unit; box(p, L + over * 2, h, 0.07, matte(0xf8e9b4, { roughness: 0.5 }), x0 + L / 2, y - h / 2, z, 0.02); const k = matte(0x2a3038); for (let i = 0; i <= cm; i++) box(p, i % 10 ? 0.018 : 0.035, i % 10 ? (i % 5 ? 0.1 : 0.16) : 0.24, 0.006, k, x0 + i * unit, y - (i % 10 ? (i % 5 ? 0.05 : 0.08) : 0.12) - 0.005, z + 0.038, 0.001); }
export function rulerV(p, x, y0, z, cm, unit, { w = 0.42, over = 0.25, flip = false } = {}) { const L = cm * unit; box(p, w, L + over * 2, 0.07, matte(0xf8e9b4, { roughness: 0.5 }), x, y0 - L / 2, z, 0.02); const k = matte(0x2a3038), e = flip ? -1 : 1; for (let i = 0; i <= cm; i++) { const len = i % 10 ? (i % 5 ? 0.1 : 0.16) : 0.26; box(p, len, i % 10 ? 0.018 : 0.032, 0.006, k, x - e * (w / 2 - len / 2 - 0.012), y0 - i * unit, z + 0.038, 0.001); } }
// 섬광 사진 판(어두운 바탕 + 테두리)
export function board(p, x0, x1, y0, y1, z = -0.6) { const w = x1 - x0, h = y1 - y0; quiet(box(p, w, h, 0.2, matte(0x1b2233, { roughness: 1 }), (x0 + x1) / 2, (y0 + y1) / 2, z - 0.1, 0.06)); }
export function steelBall(p, x, y, z, r) { return ball(p, x, y, z, r, r, r, metal(0xdfe5ea, { roughness: 0.2, metalness: 0.75 })); }
export function rubberBall(p, x, y, z, r, c = 0xe2523f) { const g = grp(p, x, y, z); ball(g, 0, 0, 0, r, r, r, matte(c, { roughness: 0.55 })); const t = torus(g, r * 0.985, r * 0.04, matte(0xf6e2c4), 0, 0, 0); t.rotation.set(0.45, 0.35, 0.3); return g; }
export function magnet(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); cyl(g, 0.2, 0.2, 0.3, paint(0x2b3036), 0, 0.17, 0, 32); for (const q of [0.08, 0.14, 0.2, 0.26]) torus(g, 0.2, 0.018, metal(0xc07b3a), 0, q, 0).rotation.x = H; cyl(g, 0.07, 0.05, 0.1, metal(), 0, -0.02, 0, 16); tube(g, [[0, 0.33, 0], [0.05, 0.55, 0], [0.4, 0.55, -0.1]], 0.025, matte(0x20252b)); }

// ── 깃털, 종이
export function feather(p, x, y, z, { len = 1.2, w = 0.34, rot = [0, 0, 0], c = 0xb9956a, tip = 0x6a4c36 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot);
  const spine = t => [0.1 * len * sin(t * PI) , (t - 0.5) * len, 0.04 * sin(t * PI)];
  tube(g, N(12, i => spine(i / 11)), 0.014 * len, matte(0xf1e6cc));
  const n = 46, mats = [matte(c, { side: THREE.DoubleSide, roughness: 0.9 }), matte(tip, { side: THREE.DoubleSide, roughness: 0.9 })];
  for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
    const t = 0.16 + 0.8 * i / (n - 1), a = spine(t), prof = sin(min(1, (t - 0.1) / 0.9) * PI) ** 0.55, L = w * prof * (s > 0 ? 1 : 0.82) * (0.9 + 0.14 * seed(i * 3 + s)), e = [a[0] + s * L, a[1] + L * 0.75, a[2] - 0.02];
    const notch = (i === 13 && s > 0) || (i === 29 && s < 0); if (notch) continue;
    const geo = new THREE.BufferGeometry(), q = len * 0.017; geo.setAttribute('position', new THREE.Float32BufferAttribute([a[0], a[1] - q, a[2], a[0] + s * L * 0.55, a[1] + L * 0.32 - q * 0.7, a[2], e[0], e[1], e[2], a[0] + s * L * 0.5, a[1] + L * 0.5 + q * 0.5, a[2], a[0], a[1] + q, a[2]], 3)); geo.setIndex([0, 1, 3, 0, 3, 4, 1, 2, 3]); geo.computeVertexNormals(); mesh(g, geo, mats[t > 0.7 ? 1 : 0]);
  }
  for (let i = 0; i < 14; i++) { const t = 0.1 + 0.09 * seed(i), a = spine(t), s = i % 2 ? 1 : -1; line(g, a, [a[0] + s * w * (0.25 + 0.3 * seed(i + 4)), a[1] + w * 0.15 * seed(i + 9), a[2]], mats[0], 0.004); }
  return g;
}
export function paperBall(p, x, y, z, r, sd = 3) {
  const geo = new THREE.IcosahedronGeometry(r, 4), a = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const u = v.x / r, w = v.y / r, t = v.z / r; const k = 1 + 0.6 * fbm(u * 1.7 + t * 0.9 + sd, w * 1.7 - t) - 0.11 * abs(sin(u * 5 + w * 3 + sd) * sin(w * 4 - t * 5)); v.multiplyScalar(k); a.setXYZ(i, v.x, v.y, v.z); }
  geo.computeVertexNormals(); const m = mesh(p, geo, matte(0xe9e4d6, { roughness: 0.92, flatShading: true }), x, y, z);
  const e = new THREE.EdgesGeometry(geo, 22), q = e.attributes.position; for (let i = 0; i < q.count; i += 4) quiet(line(p, [x + q.getX(i), y + q.getY(i), z + q.getZ(i)], [x + q.getX(i + 1), y + q.getY(i + 1), z + q.getZ(i + 1)], matte(0xb3ad9e), r * 0.008));
  return m;
}
export function crumple(p, x, y, z, r) {
  const axes = N(16, i => new THREE.Vector3(seed(i * 3.1 + 1) - 0.5, seed(i * 5.7 + 2) - 0.5, seed(i * 7.3 + 3) - 0.5).normalize()), off = N(16, i => (seed(i * 11 + 4) - 0.5) * 1.1);
  const rad = n => { let k = 1 + 0.16 * fbm(n.x * 1.9 + n.z + 4, n.y * 1.9 - n.z); axes.forEach((ax, i) => { const d = abs(n.dot(ax) - off[i]); if (d < 0.17) k -= (i % 3 === 0 ? -0.07 : 0.065) * (1 - d / 0.17); }); return r * k; };
  const geo = new THREE.IcosahedronGeometry(r, 24), a = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); v.multiplyScalar(rad(v.clone())); a.setXYZ(i, v.x, v.y, v.z); }
  geo.computeVertexNormals(); const m = mesh(p, geo, matte(0xf7f4ea, { roughness: 0.8, flatShading: true, emissive: 0x2a2822 }), x, y, z);
  const on = (lat, lon, lift = 1.006) => { const n = new THREE.Vector3(Math.cos(lat) * sin(lon), sin(lat), Math.cos(lat) * Math.cos(lon)), k = rad(n) * lift; return [x + n.x * k, y + n.y * k, z + n.z * k]; };
  const rule = matte(0x6f9cc8);
  for (const [lat, tilt, a0, a1] of [[0.55, 0.35, -1.3, 0.5], [0.3, 0.35, -1.2, 0.3], [0.05, 0.35, -0.9, 0.1], [-0.2, -0.45, -0.2, 1.3], [-0.45, -0.45, -0.3, 1.1]]) quiet(tube(p, N(40, i => { const lon = a0 + (a1 - a0) * i / 39; return on(lat + tilt * (lon - a0) * 0.5, lon); }), r * 0.012, rule, { curve: 'catmullrom', n: 90 }));
  const paper = matte(0xfbf9f1, { side: THREE.DoubleSide, roughness: 0.75, emissive: 0x232119 }), edge = matte(0x8f8a7e);
  for (const [la, lo, tip] of [[0.75, -0.9, [-0.5, 0.42, 0.25]], [-0.15, 1.45, [0.55, 0.05, 0.3]], [-0.7, -0.6, [-0.38, -0.4, 0.3]]]) {
    const b = on(la + 0.3, lo - 0.15, 0.93), c = on(la - 0.3, lo + 0.2, 0.93), base = on(la, lo, 0.9), t = [base[0] + tip[0] * r, base[1] + tip[1] * r, base[2] + tip[2] * r];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...b, ...t, ...c], 3)); g.setIndex([0, 1, 2]); g.computeVertexNormals(); mesh(p, g, paper, 0, 0, 0);
    for (const [s0, s1] of [[b, t], [t, c]]) quiet(line(p, s0, s1, edge, r * 0.01));
  }
  return m;
}
export function paperSheetF(p, x, y, z, w = 1.5, h = 2.0, { rot = [0, 0, 0] } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot);
  const bend = (u, v) => 0.12 * sin(u / w * PI * 1.3) + 0.07 * (v / h) ** 2 * 3;
  const geo = new THREE.PlaneGeometry(w, h, 24, 24), a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, bend(a.getX(i), a.getY(i))); geo.computeVertexNormals(); mesh(g, geo, matte(0xece7da, { side: THREE.DoubleSide, roughness: 0.85 }));
  const edge = [...N(9, i => [-w / 2 + i * w / 8, h / 2]), ...N(8, i => [w / 2, h / 2 - (i + 1) * h / 8]), ...N(8, i => [w / 2 - (i + 1) * w / 8, -h / 2]), ...N(8, i => [-w / 2, -h / 2 + (i + 1) * h / 8])];
  tube(g, edge.map(([u, v]) => [u, v, bend(u, v) + 0.003]), 0.012, matte(0x8f8a7e), { curve: 'catmullrom', n: 200 });
  for (let k = 0; k < 9; k++) { const v = h * 0.34 - k * h * 0.085; tube(g, N(9, i => { const u = -w * 0.38 + i * w * 0.095; return [u, v, bend(u, v) + 0.004]; }), 0.006, matte(0x93b4d4)); }
  tube(g, N(9, i => { const v = -h / 2 + i * h / 8, u = -w * 0.32; return [u, v, bend(u, v) + 0.004]; }), 0.006, matte(0xe59a8f));
  return g;
}

// ── 긴 유리관(두께, 고무마개, 금속 테). 바닥 y0에서 길이 h
export function longTube(p, x, z, y0, h, r = 0.55, { valve = false } = {}) {
  const g = grp(p, x, y0, z);
  quiet(lathe(g, [[r, 0.2], [r, h - 0.2]], glass(0xcfe9f5, 0.16), 0, 0, 0, 64));
  for (const y of [0.22, h - 0.22]) torus(g, r, 0.022, glass(0x9cc8dd, 0.85), 0, y, 0).rotation.x = H;
  for (const q of [-0.9, 2.15]) quiet(line(g, [r * sin(q), 0.3, r * cos(q)], [r * sin(q), h - 0.3, r * cos(q)], glass(0xffffff, 0.45), 0.016));
  const rub = matte(0x33383d, { roughness: 0.8 }), st = metal(0xc3cbd2, { roughness: 0.3 });
  for (const [y, d] of [[0, 1], [h, -1]]) { cyl(g, r + 0.07, r + 0.07, 0.2, st, 0, y + d * 0.1, 0, 64); cyl(g, r - 0.03, r - 0.05, 0.14, rub, 0, y + d * 0.24, 0, 64); torus(g, r + 0.07, 0.025, st, 0, y + d * 0.2, 0).rotation.x = H; N(6, i => { const a = i * PI / 3; cyl(g, 0.035, 0.035, 0.06, metal(0x7d8791), (r + 0.01) * sin(a), y + d * 0.1 + d * 0.11, (r + 0.01) * cos(a), 12); }); }
  if (valve) { cyl(g, 0.08, 0.08, 0.34, st, r + 0.22, 0.1, 0, 20).rotation.z = H; cyl(g, 0.035, 0.035, 0.24, st, r + 0.24, 0.26, 0, 12); box(g, 0.3, 0.06, 0.08, paint(0xc8453a), r + 0.24, 0.39, 0, 0.02); }
  return g;
}
export function tubeBase(p, x, z, r = 0.95, h = 0.3) { cyl(p, r, r + 0.08, h, paint(0x2f4a5a), x, h / 2, z, 64); torus(p, r - 0.02, 0.025, metal(), x, h, z).rotation.x = H; return h; }
export function pump(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const body = paint(0x2f6b4a), dk = matte(0x2b3036), st = metal(0xc3cbd2);
  box(g, 1.7, 0.14, 0.95, dk, 0, 0.07, 0, 0.05); for (const a of [-0.7, 0.7]) for (const b of [-0.36, 0.36]) cyl(g, 0.07, 0.08, 0.06, matte(0x14171a), a, 0.02, b, 16);
  cyl(g, 0.36, 0.36, 0.78, metal(0x7c8894, { roughness: 0.45 }), -0.36, 0.5, 0, 48).rotation.z = H; N(9, i => torus(g, 0.37, 0.022, metal(0x99a4ae), -0.68 + i * 0.08, 0.5, 0).rotation.y = H); cyl(g, 0.2, 0.2, 0.12, dk, -0.81, 0.5, 0, 32).rotation.z = H;
  box(g, 0.72, 0.6, 0.68, body, 0.4, 0.45, 0, 0.1); cyl(g, 0.09, 0.09, 0.24, st, 0.5, 0.86, 0, 24); cyl(g, 0.05, 0.05, 0.3, st, 0.2, 0.86, 0, 16);
  const f = grp(g, 0.2, 1.18, 0); cyl(f, 0.24, 0.24, 0.12, st, 0, 0, 0, 40).rotation.x = H; cyl(f, 0.2, 0.2, 0.02, matte(0xfdfbf4), 0, 0, 0.065, 40).rotation.x = H; N(9, i => { const a = PI * 1.25 - i * PI * 1.5 / 8; line(f, [0.14 * cos(a), 0.14 * sin(a), 0.08], [0.18 * cos(a), 0.18 * sin(a), 0.08], dk, 0.006); }); line(f, [0, 0, 0.085], [-0.12, -0.08, 0.085], paint(0xc8453a), 0.01); ball(f, 0, 0, 0.085, 0.025, 0.025, 0.02, dk);
  tube(g, [[-0.5, 0.84, 0], [-0.4, 1.0, 0], [-0.1, 1.02, 0], [0.05, 0.9, 0]], 0.035, dk); box(g, 0.14, 0.1, 0.04, paint(0xc8453a), 0.58, 0.5, 0.35, 0.02);
  return { nozzle: [x + 0.5 * s, 0.98 * s, z] };
}

// ── 말뚝, 추
export function weight(p, x, y, z, { r = 0.42, h = 0.6, c = 0xb08d3f } = {}) { const g = grp(p, x, y, z), m = metal(c, { roughness: 0.3 }); lathe(g, [[0, 0], [r - 0.04, 0], [r, 0.05], [r, h - 0.08], [r - 0.07, h - 0.02], [r * 0.35, h], [r * 0.2, h + 0.06], [r * 0.2, h + 0.12], [0, h + 0.13]], m, 0, 0, 0, 56); torus(g, r + 0.004, 0.012, metal(0x8a6d2c), 0, h * 0.25, 0).rotation.x = H; torus(g, r + 0.004, 0.012, metal(0x8a6d2c), 0, h * 0.75, 0).rotation.x = H; const t = torus(g, 0.11, 0.032, metal(), 0, h + 0.22, 0); return g; }
export function stakeG(p, x, y, z, { len = 1.9, r = 0.2 } = {}) { const g = grp(p, x, y, z); lathe(g, [[0, 0], [r * 0.3, 0.12], [r, 0.42], [r, len - 0.06], [r - 0.02, len]], matte(0xc48a4e, { roughness: 0.7 }), 0, 0, 0, 32); cyl(g, r + 0.025, r + 0.025, 0.14, metal(0x8d969f, { roughness: 0.4 }), 0, len - 0.06, 0, 40); for (const a of [-0.5, 0.35, 1.0]) tube(g, N(6, i => [(r + 0.002) * sin(a + 0.05 * sin(i * 2)), 0.5 + i * (len - 0.75) / 5, (r + 0.002) * cos(a + 0.05 * sin(i * 2))]), 0.006, matte(0x8a5a30)); return g; }
export function sandBox(p, x, z, w, h, d) {
  const g = grp(p, x, 0, z), wood = matte(0xa8723f); box(g, w + 0.16, 0.12, d + 0.16, wood, 0, 0.06, 0, 0.03);
  for (const s of [-1, 1]) for (const t of [-1, 1]) box(g, 0.1, h + 0.14, 0.1, wood, s * (w / 2 + 0.03), h / 2 + 0.07, t * (d / 2 + 0.03), 0.02);
  box(g, w, h - 0.12, d * 0.55, matte(0xd9bd85, { roughness: 1 }), 0, h / 2 + 0.05, -d * 0.2, 0.02);
  N(700, i => ball(g, (seed(i + x) - 0.5) * (w - 0.06), 0.14 + (h - 0.2) * seed(i * 1.7 + 3), d * 0.08 + 0.01, 0.016, 0.014, 0.01, matte([0xc7a468, 0xe8d3a4, 0xa98c58][i % 3])));
  N(500, i => ball(g, (seed(i + x + 9) - 0.5) * (w - 0.06), h - 0.01, (seed(i * 2.3) - 0.5) * (d - 0.06), 0.02, 0.014, 0.02, matte([0xc7a468, 0xe8d3a4, 0xb89a62][i % 3])));
  quiet(box(g, w, h, 0.03, glass(0xd8eef6, 0.14), 0, h / 2 + 0.07, d / 2 + 0.03, 0.008));
  for (const t of [-1, 1]) { box(g, w + 0.12, 0.05, 0.05, wood, 0, h + 0.12, t * (d / 2 + 0.03), 0.012); }
  return g;
}

// ── 진자 받침대: 두 기둥과 가로대
export function pendStand(p, { w = 5.6, h = 5.2, z = -0.45, one = false } = {}) {
  const st = metal(0xaab3bd, { roughness: 0.3 }), dk = paint(0x2a3646);
  for (const x of one ? [-w / 2] : [-w / 2, w / 2]) { box(p, 1.1, 0.2, 1.7, dk, x, 0.1, z + 0.3, 0.06); cyl(p, 0.085, 0.085, h + 0.35, st, x, (h + 0.35) / 2, z, 32); ball(p, x, h + 0.37, z, 0.1, 0.08, 0.1, st); box(p, 0.3, 0.3, 0.3, dk, x, h, z, 0.06); cyl(p, 0.05, 0.05, 0.22, st, x, h, z + 0.22, 12).rotation.x = H; }
  cyl(p, 0.07, 0.07, w + 0.4, st, 0, h, z, 32).rotation.z = H;
  box(p, 0.3, 0.26, 0.26, dk, 0, h, z, 0.05); line(p, [0, h - 0.04, z], [0, h - 0.04, 0.02], st, 0.04); ball(p, 0, h - 0.05, 0.02, 0.07, 0.07, 0.07, dk);
  return [0, h - 0.05, 0.02];
}
export function bob(p, pivot, len, ang, { r = 0.3, a = 1, c = 0xc9a24a, string = true } = {}) {
  const pos = [pivot[0] + len * sin(ang), pivot[1] - len * cos(ang), pivot[2]], g = grp(p, ...pos); g.rotation.z = ang;
  const m = a < 1 ? ghost(c, a) : metal(c, { roughness: 0.24 }), s = a < 1 ? ghost(0x55606c, a) : matte(0x3c434b);
  const a1 = ball(g, 0, 0, 0, r, r, r, m); const a2 = cyl(g, r * 0.22, r * 0.3, r * 0.3, m, 0, r * 1.05, 0, 20); if (a < 1) { quiet(a1); quiet(a2); }
  if (string) quiet(line(p, pivot, [pivot[0] + (len - r * 1.2) * sin(ang), pivot[1] - (len - r * 1.2) * cos(ang), pivot[2]], s, 0.014));
  return pos;
}

// ── 달의 우주인. 두 팔을 앞옆으로 벌려 같은 높이에서 물건을 놓는다.
export function moonWalker(p, x, z) {
  const g = grp(p, x, 0, z), suit = matte(0xf0eee8, { roughness: 0.62 }), band = matte(0xaab0b6), dk = matte(0x4a5058), boot = matte(0xc9c7c0);
  const limb = (pts, r) => { blob(g, join(0.07, ...pts.slice(1).map((q, i) => cap(pts[i], q, r[i], r[i + 1]))), [min(...pts.map(q => q[0])) - 0.4, min(...pts.map(q => q[1])) - 0.4, min(...pts.map(q => q[2])) - 0.4], [max(...pts.map(q => q[0])) + 0.4, max(...pts.map(q => q[1])) + 0.4, max(...pts.map(q => q[2])) + 0.4], 0.028, suit); };
  const ring = (a, b, t, r, m = band) => { const q = a.map((v, i) => v + (b[i] - v) * t), o = torus(g, r, 0.028, m, ...q); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), V(b).sub(V(a)).normalize()); };
  for (const s of [-1, 1]) {
    const hip = [s * 0.22, 1.2, 0], knee = [s * 0.3, 0.72, 0.06], ank = [s * 0.34, 0.26, 0.02];
    limb([hip, knee, ank], [0.23, 0.19, 0.17]); ring(hip, knee, 0.95, 0.195); ring(knee, ank, 0.9, 0.172, dk);
    blob(g, join(0.1, ell([s * 0.34, 0.14, 0.1], [0.2, 0.13, 0.34]), ell([s * 0.34, 0.25, -0.02], [0.18, 0.17, 0.19])), [s * 0.34 - 0.3, -0.05, -0.4], [s * 0.34 + 0.3, 0.5, 0.55], 0.024, boot); box(g, 0.4, 0.07, 0.66, dk, s * 0.34, 0.04, 0.1, 0.03);
    const sh = [s * 0.42, 1.98, 0], el = [s * 0.94, 1.83, 0.16], wr = [s * 1.34, 2.12, 0.38];
    limb([sh, el, wr], [0.2, 0.155, 0.13]); ring(sh, el, 0.35, 0.185); ring(el, wr, 0.88, 0.14, dk);
  }
  blob(g, join(0.16, ell([0, 1.72, 0], [0.5, 0.5, 0.36]), ell([0, 1.27, 0], [0.4, 0.3, 0.3])), [-0.7, 0.8, -0.55], [0.7, 2.35, 0.55], 0.028, suit);
  torus(g, 0.37, 0.04, band, 0, 1.3, 0).rotation.x = H;
  box(g, 0.82, 1.08, 0.42, matte(0xdedbd2), 0, 1.82, -0.46, 0.14); for (const s of [-1, 1]) { cyl(g, 0.11, 0.11, 0.82, band, s * 0.22, 1.85, -0.72, 24); tube(g, [[s * 0.3, 1.42, -0.5], [s * 0.52, 1.36, -0.1], [s * 0.3, 1.5, 0.28], [s * 0.16, 1.62, 0.36]], 0.04, dk); }
  box(g, 0.44, 0.3, 0.14, matte(0xc4c8cc), 0, 1.72, 0.37, 0.05); ball(g, -0.11, 1.76, 0.45, 0.04, 0.04, 0.025, paint(0xc8453a)); ball(g, 0, 1.76, 0.45, 0.04, 0.04, 0.025, paint(0x3d9a74)); box(g, 0.24, 0.05, 0.02, dk, 0, 1.65, 0.45, 0.008);
  torus(g, 0.34, 0.075, band, 0, 2.2, 0.01).rotation.x = H;
  ball(g, 0, 2.62, 0, 0.5, 0.49, 0.47, paint(0xf4f2ec));
  const visor = mesh(g, new THREE.SphereGeometry(0.43, 64, 40), new THREE.MeshPhysicalMaterial({ color: 0xc89430, metalness: 0.95, roughness: 0.09, clearcoat: 1 }), 0, 2.6, 0.13); visor.scale.set(0.95, 0.84, 0.92);
  const rim = torus(g, 0.4, 0.034, band, 0, 2.6, 0.33); rim.scale.set(1, 0.88, 1);
  for (const s of [-1, 1]) { cyl(g, 0.1, 0.1, 0.1, band, s * 0.49, 2.62, 0, 24).rotation.z = H; }
  return g;
}
// 우주인 장갑: 손바닥이 아래, 손가락을 편 모습
export function glove(p, x, y, z, side) {
  const g = grp(p, x, y, z), m = matte(0xd6d3ca, { roughness: 0.7 }), tip = matte(0x6f777f);
  const f = [ell([0, 0, 0], [0.17, 0.11, 0.17])];
  [-0.11, -0.035, 0.04, 0.115].forEach((dz, i) => f.push(chain([[side * 0.08, 0, dz, 0.052], [side * 0.22, 0.015, dz * 1.15, 0.046], [side * 0.31, -0.02 - 0.01 * i, dz * 1.3, 0.04]], 0.02)));
  f.push(chain([[0, -0.03, 0.12, 0.07], [side * 0.08, -0.1, 0.22, 0.05], [side * 0.16, -0.13, 0.25, 0.043]], 0.025));
  blob(g, join(0.035, ...f), [-0.5, -0.3, -0.35], [0.5, 0.25, 0.45], 0.016, m);
  const c = torus(g, 0.13, 0.035, tip, -side * 0.13, 0, 0); c.rotation.y = H;
  return g;
}
export function geoHammer(p, x, y, z, { rot = 0 } = {}) { const g = grp(p, x, y, z); g.rotation.z = rot; const st = metal(0x8d969f, { roughness: 0.38 }); cyl(g, 0.045, 0.055, 0.9, matte(0xc48a4e), 0, -0.1, 0, 24); cyl(g, 0.066, 0.066, 0.36, matte(0x2b3036, { roughness: 0.9 }), 0, -0.4, 0, 24); box(g, 0.24, 0.17, 0.15, st, 0.05, 0.38, 0, 0.025); cyl(g, 0.085, 0.085, 0.12, st, 0.2, 0.38, 0, 8).rotation.z = H; lathe(g, [[0.001, 0], [0.04, 0.12], [0.078, 0.3]], st, -0.36, 0.38, 0, 4).rotation.z = -H; return g; }

// ── 손에 드는 디지털 초시계(글자 없음). 화면 가운데를 돌려준다.
export function digiWatch(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const body = paint(0x2f6b4a); lathe(g, [[0, -0.16], [0.7, -0.16], [0.8, -0.08], [0.8, 0.08], [0.7, 0.16], [0, 0.16]], body, 0, 0, 0, 64).rotation.x = H; torus(g, 0.7, 0.035, metal(), 0, 0, 0.17); box(g, 1.04, 0.52, 0.05, matte(0x22282e), 0, 0.08, 0.17, 0.03); box(g, 0.94, 0.42, 0.03, flat(0xbfd8b4), 0, 0.08, 0.2, 0.01); for (const a of [-0.26, 0.26]) cyl(g, 0.11, 0.11, 0.07, paint(a < 0 ? 0xf2b632 : 0xc8453a), a, -0.42, 0.18, 24).rotation.x = H; for (const [a, b] of [[0, 0], [0.5, -0.55], [-0.5, 0.55]]) { const k = grp(g, sin(a) * 0.86, cos(a) * 0.86, 0); k.rotation.z = -a; cyl(k, 0.1, 0.1, 0.2, metal(), 0, 0, 0, 24); cyl(k, 0.12, 0.12, 0.06, metal(0x8d959c), 0, 0.12, 0, 24); } torus(g, 0.16, 0.035, metal(), 0, 1.08, 0); return [x, y + 0.08 * s, z + 0.22 * s]; }
export function stone(p, x, y, z, r, c = 0x8f877b) { const geo = new THREE.IcosahedronGeometry(r, 4), a = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.55 * fbm(v.x / r * 1.6 + v.z / r, v.y / r * 1.6 + 3); v.multiplyScalar(k); a.setXYZ(i, v.x * 1.18, v.y * 0.82, v.z); } geo.computeVertexNormals(); const g = grp(p, x, y, z); mesh(g, geo, matte(c, { roughness: 0.92, flatShading: true })); N(40, i => { const q = i * 2.4, t = -0.9 + 1.8 * seed(i), k = Math.sqrt(1 - t * t); ball(g, r * 1.08 * k * cos(q), r * 0.76 * t, r * 0.94 * k * sin(q), r * 0.05, r * 0.05, r * 0.05, matte(i % 2 ? 0x5f584e : 0xc4bcae)); }); return g; }
export { child, tree, grass, land, fbm, N, ball, seed, cloud, hand, blob, cap, ell, chain, join, grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, THREE };

// ── 에스컬레이터(앞이 +x로 올라감)와 무빙워크
export function escalatorG(p, x, y, z, { steps = 9, sw = 0.55, sh = 0.34, w = 1.5 } = {}) {
  const g = grp(p, x, y, z), L = steps * sw, H_ = steps * sh, dark = matte(0x59616b), edge = matte(0xf2c12e), side = paint(0xaab4bd, { metalness: 0.45, roughness: 0.35 });
  N(steps, i => { box(g, sw, sh * (i + 1), w, dark, i * sw + sw / 2, sh * (i + 1) / 2, 0, 0.02); box(g, 0.05, 0.02, w - 0.04, edge, i * sw + 0.03, sh * (i + 1) + 0.008, 0, 0.004); N(6, k => box(g, sw - 0.1, 0.012, 0.035, matte(0x444b54), i * sw + sw / 2 + 0.02, sh * (i + 1) + 0.004, -w / 2 + 0.14 + k * (w - 0.28) / 5, 0.003)); });
  box(g, 1.1, sh, w, metal(0x8d969f, { roughness: 0.4 }), -0.55, sh / 2, 0, 0.02); box(g, 1.1, H_, w, dark, L + 0.55, H_ / 2, 0, 0.02);
  for (const q of [-1, 1]) {
    const zz = q * (w / 2 + 0.09);
    extrude(g, [[[-1.1, 0]], [[L + 1.1, 0]], [[L + 1.1, H_ + 0.32]], [[L, H_ + 0.32]], [[0, sh + 0.32]], [[-1.1, sh + 0.32]]], 0.1, side, 0.03, 0, 0, zz);
    if (q < 0) { extrude(g, [[[-1.0, sh + 0.34]], [[0, sh + 0.34]], [[L, H_ + 0.34]], [[L + 1.0, H_ + 0.34]], [[L + 1.0, H_ + 1.02]], [[L, H_ + 1.02]], [[0, sh + 1.02]], [[-1.0, sh + 1.02]]], 0.04, glass(0xbfe0ee, 0.32), 0, 0, 0, zz); }
    const top = q < 0 ? 1.08 : 0.4; tube(g, [[-1.15, sh + top - 0.3, zz], [-1.0, sh + top, zz], [0, sh + top, zz], [L, H_ + top, zz], [L + 1.0, H_ + top, zz], [L + 1.15, H_ + top - 0.3, zz]], 0.075, matte(0x2a2f36), { n: 120 });
  }
  return g;
}
export function walkway(p, x0, x1, y = 0, w = 1.6) {
  const L = x1 - x0, cx = (x0 + x1) / 2, side = paint(0xaab4bd, { metalness: 0.45, roughness: 0.35 });
  box(p, L, 0.3, w, matte(0x59616b), cx, y + 0.15, 0, 0.03); N(Math.floor(L / 0.16), i => box(p, 0.03, 0.012, w - 0.06, matte(0x3d444d), x0 + 0.1 + i * 0.16, y + 0.302, 0, 0.003));
  for (const e of [x0 + 0.12, x1 - 0.12]) box(p, 0.3, 0.025, w, matte(0xf2c12e), e, y + 0.306, 0, 0.005);
  for (const q of [-1, 1]) { const zz = q * (w / 2 + 0.1); box(p, L + 0.7, 0.46, 0.14, side, cx, y + 0.23, zz, 0.05); if (q < 0) quiet(box(p, L + 0.3, 0.62, 0.05, glass(0xbfe0ee, 0.34), cx, y + 0.77, zz, 0.01)); const top = q < 0 ? 1.14 : 0.52; tube(p, [[x0 - 0.3, y + top - 0.3, zz], [x0 - 0.16, y + top, zz], [x1 + 0.16, y + top, zz], [x1 + 0.3, y + top - 0.3, zz]], 0.075, matte(0x2a2f36), { n: 100 }); }
}
// 버스 정류장 표지(글자 없음)
export function stopSign(p, x, z, h = 2.6) { line(p, [x, 0, z], [x, h, z], metal(0x8a949e), 0.05); box(p, 0.7, 0.55, 0.07, paint(0x2f6b4a), x, h + 0.1, z, 0.08); box(p, 0.42, 0.2, 0.02, paint(0xfaf6ea), x, h + 0.14, z + 0.045, 0.04); for (const a of [-0.11, 0.11]) cyl(p, 0.045, 0.045, 0.02, paint(0x22282e), x + a, h + 0.04, z + 0.055, 12).rotation.x = H; cyl(p, 0.14, 0.18, 0.1, matte(0x59616b), x, 0.05, z, 20); }
export function snowPine(p, x, y, z, s) { const g = grp(p, x, y, z); g.scale.setScalar(s); cyl(g, 0.1, 0.13, 0.5, matte(0x6b4a2a), 0, 0.25, 0, 12); for (const [r, h, yy] of [[0.75, 0.8, 0.8], [0.6, 0.7, 1.25], [0.44, 0.65, 1.68]]) { lathe(g, [[0, yy - h * 0.4], [r, yy - h * 0.42], [r * 0.86, yy - h * 0.28], [r * 0.3, yy + h * 0.3], [0, yy + h * 0.55]], matte(0x3f7a52), 0, 0, 0, 24); lathe(g, [[r * 0.55, yy + h * 0.02], [r * 0.33, yy + h * 0.3], [0.001, yy + h * 0.58]], matte(0xf7fafc), 0, 0, 0, 24); } }
export function sled(p, x, y, z, c = 0xc8453a) { const g = grp(p, x, y, z), w = matte(0xd9a766), r = paint(c); for (const q of [-0.36, 0.36]) { tube(g, [[-0.75, 0.05, q], [0.55, 0.05, q], [0.82, 0.12, q], [0.9, 0.3, q], [0.76, 0.42, q]], 0.04, r, { curve: 'catmullrom' }); for (const xx of [-0.5, 0.35]) line(g, [xx, 0.05, q], [xx, 0.27, q], r, 0.035); } N(4, i => box(g, 1.35, 0.06, 0.17, w, -0.08, 0.3, -0.3 + i * 0.2, 0.02)); return g; }
