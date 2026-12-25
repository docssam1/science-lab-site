// 교재 3D 부품: 작은 생물과 생활. 버섯·곰팡이·해캄·짚신벌레·세균의 모양 계산은 anssaem-julgi-science-advisor js/lab.js에서 옮겨 인쇄용으로 다시 짰다.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, bubbles } from './parts-water.js';
import { N, cl, mix } from './parts-land.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt } = Math;
const V = a => new THREE.Vector3(...a);
export const hoop = (p, x, y, z, r, t, mat) => { const m = torus(p, r, t, mat, x, y, z); m.rotation.x = H; return m; };
export const soft = (c, o = 0.4) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.25, transparent: true, opacity: o, depthWrite: false, clearcoat: 0.6, side: THREE.DoubleSide });
export const wire = (p, pts, r, mat, n = 40) => mesh(p, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V)), n, r, 8), mat);
export function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
// 작은 알갱이 여러 개를 한 번에. list = [[x,y,z,rx,ry,rz,색,회전]]
export function dots(p, list, mat = matte(0xffffff), detail = 2) { const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, detail), mat, list.length), o = new THREE.Object3D(), c = new THREE.Color(); list.forEach(([x, y, z, a, b, d, k, r = 0], i) => { o.position.set(x, y, z); o.scale.set(a, b ?? a, d ?? a); o.rotation.set(0, 0, r); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(k)); }); m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); p.add(m); return m; }

// 고르게 흩어진 자리(소용돌이 무늬가 보이지 않게 흔든다): [각, 반지름 비율]
export const scat = (i, n, q = 0) => [i * 2.39996 + 1.5 * (seed(i + q + 0.3) - 0.5), Math.sqrt((i + 0.15 + 0.8 * seed(i + q + 5.7)) / (n + 0.2))];

// ── 버섯. cap 갓 색 두 가지, flat이면 갓이 납작하다
export function shroom(p, x, y, z, s = 1, { cap = ['#6b3a22', '#c08a56'], stem = 0xf1dfbd, tall = 1, flat = 0.62, tilt = [0, 0, 0], spots = 0, seedN = 1, r = 1.3 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(...tilt);
  const h = 1.75 * tall, t = tex(512, 256, (c, w, hh) => { const a = c.createLinearGradient(0, 0, 0, hh); a.addColorStop(0, cap[0]); a.addColorStop(0.55, cap[0]); a.addColorStop(1, cap[1]); c.fillStyle = a; c.fillRect(0, 0, w, hh); for (let i = 0; i < 1500; i++) { c.fillStyle = i % 2 ? 'rgba(255,225,180,.16)' : 'rgba(50,20,8,.14)'; c.fillRect(w * seed(i + seedN), hh * seed(i + 8.3), 1 + 2 * seed(i + 3), 2 + 5 * seed(i + 7)); } });
  const top = mesh(g, new THREE.SphereGeometry(r, 72, 30, 0, T2, 0, H + 0.12), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.55, clearcoat: 0.25, side: THREE.DoubleSide }), 0, h, 0); top.scale.y = flat;
  lathe(g, [[0, 0], [0.34, 0.02], [0.37, 0.2], [0.27, 0.6], [0.25, h - 0.35], [0.34, h - 0.08], [0.5, h + 0.02]], matte(stem));
  ball(g, 0, h - 0.02, 0, r * 0.97, 0.09, r * 0.97, matte(0xcfa06c));
  for (let i = 0; i < 84; i++) { const a = i * T2 / 84, m = mesh(g, new THREE.SphereGeometry(1, 8, 6), matte(i % 2 ? 0xf3dcb4 : 0xe0b985), r * 0.62 * sin(a), h - 0.08, r * 0.62 * cos(a)); m.scale.set(0.018, 0.085, r * 0.36); m.rotation.y = a; }
  if (spots) for (let i = 0; i < spots; i++) { const a = i * 2.4, b = 0.18 + 1.12 * sqrt((i + 0.5) / spots); ball(g, r * sin(b) * cos(a), h + r * flat * cos(b), r * sin(b) * sin(a), 0.1 + 0.07 * seed(i), 0.05, 0.1 + 0.07 * seed(i), matte(0xfbf3df)); }
  return { g, cap: [x + s * r * 0.55, y + s * (h + r * flat * 0.75), z + s * 0.5], under: [x + s * r * 0.6, y + s * (h - 0.05), z + s * r * 0.55], stem: [x + s * 0.27, y + s * h * 0.5, z + s * 0.1] };
}
export function log(p, len = 6, r = 0.85, { y = 0 } = {}) {
  const bark = tex(512, 512, (c, w, h) => { c.fillStyle = '#6e4c33'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = ['rgba(40,24,14,.45)', 'rgba(160,118,80,.35)', 'rgba(92,64,42,.6)'][i % 3]; c.fillRect(w * seed(i), h * seed(i + 5), 2 + 5 * seed(i + 2), 14 + 60 * seed(i + 9)); } }); bark.repeat.set(3, 2);
  const g = grp(p, 0, y + r, 0), m = cyl(g, r, r, len, new THREE.MeshStandardMaterial({ map: bark, roughness: 0.95 }), 0, 0, 0); m.rotation.z = H;
  for (const k of [-1, 1]) { const e = cyl(g, r * 0.93, r * 0.93, 0.05, matte(0xd9b07c), k * len / 2, 0, 0); e.rotation.z = H; for (const q of [0.25, 0.45, 0.65]) { const t = torus(g, r * q * 1.25, 0.012, matte(0xb98553), k * (len / 2 + 0.028), 0, 0); t.rotation.y = H; } }
  return g;
}

// ── 현미경으로 본 둥근 시야(정면에서 찍는다)
export function field(p, r = 2, c = 0xf6f0df) { mesh(p, new THREE.CircleGeometry(r, 96), new THREE.MeshBasicMaterial({ color: c, toneMapped: false }), 0, 0, -0.9); torus(p, r + 0.05, 0.1, paint(0x2c332f), 0, 0, 0); torus(p, r + 0.14, 0.03, metal(0x9aa79f), 0, 0, 0.05); }
const inR = (x, y, r) => x * x + y * y < r * r;
export function hyphae(p, r = 1.9, n = 13, c = [0xbfa578, 0xa88a5e]) { for (let i = 0; i < n; i++) { const a = PI * seed(i + 2), o = (seed(i + 41) - 0.62) * 1.5, L = sqrt(Math.max(0.3, r * r - o * o)) * 0.97; wire(p, N(9, j => { const t = mix(-L, L, j / 8), w = 0.12 * sin(j * 1.7 + i) * (j % 8 ? 1 : 0); return [t * cos(a * 0.35 - 0.3) - (o + w) * sin(a * 0.35 - 0.3), t * sin(a * 0.35 - 0.3) + (o + w) * cos(a * 0.35 - 0.3), -0.5 + 0.3 * seed(i)]; }), 0.028, matte(c[i % 2]), 50); } }
export function moldField(p) {
  field(p); hyphae(p); const heads = [[-1.15, 0.62, 0.23], [-0.5, 1.2, 0.27], [0.28, 0.5, 0.25], [0.88, 1.08, 0.24], [1.35, 0.2, 0.2], [-0.35, -0.2, 0.18]];
  heads.forEach(([x, y, q], i) => { wire(p, [[x * 0.75, -1.05 + 0.2 * (i % 2), 0], [x * 0.85 - 0.08, (y - 1) / 2, 0.1], [x, y, 0.2]], 0.036, matte(0x8f7147), 30); ball(p, x, y, 0.25, q, q, q, matte(0x33292e)); dots(p, N(90, j => { const a = j * 2.4, b = Math.acos(1 - 2 * (j + 0.5) / 90); return [x + q * sin(b) * cos(a), y + q * cos(b), 0.25 + q * sin(b) * sin(a), 0.034, 0.034, 0.034, j % 3 ? 0x2b2226 : 0x6b565b]; })); });
  dots(p, N(26, i => { const a = i * 2.4, k = 1.75 * sqrt(seed(i + 3)); return [k * cos(a), k * sin(a), 0.35, 0.034, 0.034, 0.034, 0x3a2f33]; }));
  return { head: [-0.5, 1.2, 0.5], thread: [-0.55, -0.72, 0] };
}
// 해캄: 마디로 이어진 투명한 실 안에 초록 띠가 나선으로 감겨 있다
export function strand(p, x, y, z, w, r, rot = 0, turns = 1.2) {
  const g = grp(p, x, y, z); g.rotation.z = rot; const n = Math.max(1, Math.round(w / (r * 3.6)));
  const c = cyl(g, r, r, w, soft(0xbfe08a, 0.42), 0, 0, 0); c.rotation.z = H; c.renderOrder = 1; for (let i = 0; i <= n; i++) { const q = torus(g, r * 0.98, r * 0.055, matte(0x6d9a3a), -w / 2 + w * i / n, 0, 0); q.rotation.y = H; }
  for (const k of [-1, 1]) line(g, [-w / 2, k * r, 0], [w / 2, k * r, 0], matte(0x7fab4a), r * 0.045);
  const at = u => [-w / 2 + u * w, 0.74 * r * cos(u * T2 * n * turns), 0.74 * r * sin(u * T2 * n * turns)];
  wire(g, N(n * 30 + 1, i => at(i / (n * 30))), r * 0.15, matte(0x3f8f2a), n * 60); dots(g, N(n * 9, i => { const [a, b, d] = at((i + 0.5) / (n * 9)); return [a, b, d, r * 0.19, r * 0.19, r * 0.19, 0x2d6f1e]; })); return g;
}
const OV = { shoe: ([x, y, z]) => [x * 1.62, y * (0.6 + 0.1 * x) - 0.1 * x * x + 0.12 * Math.exp(-((x - 0.2) ** 2) * 16) * Math.max(0, -y), z * 0.5], eye: ([x, y, z]) => [x * 1.5, y * 0.42 * (1 + 0.45 * x), z * 0.36 * (1 + 0.4 * x)] };
const oval = (p, f, mat, k = 1) => { const geo = new THREE.SphereGeometry(1, 90, 40), a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setXYZ(i, ...f([a.getX(i) * k, a.getY(i) * k, a.getZ(i) * k])); geo.computeVertexNormals(); const m = mesh(p, geo, mat); m.renderOrder = 2; return m; };
// 짚신벌레
export function shoe(p, x, y, z, s = 1, rot = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.z = rot; const f = OV.shoe; oval(g, f, soft(0x9ccfcf, 0.5)); oval(g, f, soft(0xd8eeea, 0.35), 0.93);
  for (let i = 0; i < 130; i++) { const a = i * T2 / 130, [X, Y] = f([cos(a), sin(a), 0]), w = Math.atan2(1.8 * sin(a), cos(a)) + 0.25 * cos(i * 0.9), q = 0.13 + 0.025 * sin(i * 2.1); line(g, [X, Y, 0], [X + q * cos(w), Y + q * sin(w), 0], matte(0x4d8080), 0.0085); }
  ball(g, -0.12, 0.02, 0, 0.32, 0.21, 0.18, matte(0x6f7f9b)).rotation.z = -0.3; ball(g, 0.16, -0.14, 0.1, 0.09, 0.08, 0.08, matte(0x4d5b78));
  for (const [a, b] of [[-0.95, 0.03], [0.92, 0.05]]) { ball(g, a, b, 0.1, 0.15, 0.15, 0.1, soft(0xf6fffd, 0.95)); torus(g, 0.15, 0.014, matte(0x5f9a9a), a, b, 0.12); for (let j = 0; j < 7; j++) { const t = j * T2 / 7; line(g, [a + 0.17 * cos(t), b + 0.17 * sin(t), 0.12], [a + 0.27 * cos(t), b + 0.27 * sin(t), 0.12], matte(0x7fb5b5), 0.012); } }
  dots(g, N(70, i => { const u = seed(i + 6) * 1.8 - 0.9, v = (seed(i + 13) * 1.6 - 0.8) * sqrt(1 - u * u), [X, Y] = f([u * 0.9, v * 0.85, 0]), r = 0.016 + 0.035 * seed(i + 48); return [X, Y, 0.18, r, r, r, [0xb88a55, 0x7a9d6a, 0x8d7390, 0xd0b277][i % 4]]; }));
  wire(g, [[0.55, -0.42, 0.3], [0.3, -0.28, 0.35], [0.08, -0.12, 0.35]], 0.03, matte(0x5a8d8d)); return g;
}
export function euglena(p, x, y, z, s = 1, rot = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.z = rot; const f = OV.eye; oval(g, f, soft(0xb9dc7a, 0.55)); dots(g, N(34, i => { const u = (i * 0.721 % 1) * 1.6 - 0.8, v = (0.25 + 0.5 * seed(i + 14)) * (i % 2 ? 1 : -1) * sqrt(1 - u * u), [X, Y] = f([u, v, 0]); return [X, Y, 0.12, 0.13, 0.07, 0.06, i % 2 ? 0x4f9a2a : 0x6fb53a, 0.9 * sin(6 * i)]; })); ball(g, -0.2, 0, 0.15, 0.17, 0.14, 0.1, matte(0xd9e6b0)); ball(g, 1.12, 0.12, 0.3, 0.075, 0.075, 0.06, matte(0xd0452a));
  wire(g, [[1.45, 0.05, 0], [1.75, 0.2, 0], [2.05, -0.05, 0], [2.4, 0.22, 0]], 0.022, matte(0x5f8a2c)); return g;
}
export function amoeba(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const f = ([a, b, c]) => { const t = Math.atan2(b, a), r = 1.02 + 0.2 * sin(5 * t + 0.6) + 0.17 * cos(3 * t - 1) + 0.09 * sin(9 * t); return [a * r, b * r, c * 0.35]; }; oval(g, f, soft(0xb7add6, 0.55)); oval(g, f, soft(0xe6e0f3, 0.35), 0.88); ball(g, -0.15, 0.05, 0.1, 0.25, 0.21, 0.15, matte(0x7a6aa0));
  dots(g, N(60, i => { const a = i * 2.4, k = 0.72 * sqrt(seed(i + 3)), r = 0.018 + 0.035 * seed(i); return [k * cos(a), k * sin(a), 0.2, r, r, r, [0x9b8a6a, 0x7f9e63, 0x8f7fae][i % 3]]; })); ball(g, 0.45, -0.2, 0.15, 0.14, 0.14, 0.1, soft(0xffffff, 0.9)); return g;
}
export function bell(p, x, y, z, s = 1) { // 종벌레
  const g = grp(p, x, y, z); g.scale.setScalar(s); for (const [a, h, t] of [[-0.75, 0.55, 0.18], [0.05, 1.0, -0.06], [0.8, 0.45, -0.25]]) { wire(g, N(9, i => [mix(0, a, i / 8) + 0.05 * sin(i * 1.7), mix(-1.5, h - 0.5, i / 8), 0]), 0.026, matte(0x7a9a86), 40); const b = grp(g, a, h - 0.5, 0); b.rotation.z = t; const c = lathe(b, [[0.03, 0], [0.22, 0.1], [0.34, 0.35], [0.33, 0.62], [0.42, 0.78], [0.36, 0.83], [0, 0.86]], soft(0x9cc9b1, 0.62)); c.renderOrder = 2; ball(b, 0, 0.35, 0, 0.14, 0.12, 0.1, matte(0x6f8f9b)); for (let i = 0; i < 18; i++) { const q = -0.42 + 0.84 * i / 17; line(b, [q, 0.8, 0.05], [q * 1.12, 0.98 + 0.03 * (i % 2), 0.05], matte(0x4d7f66), 0.011); } } return g;
}
// 세균. kind = 'round' | 'rod' | 'spiral'
export const TONE = { round: 0x9a6bb8, rod: 0xdd9a3c, spiral: 0x7fb04a };
const capsule = (p, x, y, z, r, len, c, rot) => { const m = mesh(p, new THREE.CapsuleGeometry(r, len, 14, 28), new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.3 }), x, y, z); m.rotation.z = rot; return m; };
const whip = (p, x, y, a, L, c, k = 0) => wire(p, N(12, i => { const t = i / 11 * L, w = 0.07 * sin(t * 9 + k); return [x + t * cos(a) - w * sin(a), y + t * sin(a) + w * cos(a), 0]; }), 0.017, matte(c), 50);
export function germs(p, kind, { s = 1, n = 9, x = 0, y = 0 } = {}) {
  const g = grp(p, x, y, 0); g.scale.setScalar(s);
  if (kind === 'round') [[0, 0], [0.5, 0.12], [0.2, 0.5], [-0.32, 0.42], [-0.5, -0.1], [-0.12, -0.5], [0.42, -0.42], [0.72, 0.62], [-0.82, 0.58], [0.98, 0.1], [-0.95, -0.55], [-0.6, -0.98], [0.1, 1.02]].slice(0, n + 4).forEach(([a, b], i) => ball(g, a, b, 0.12 * cos(i * 2.2), 0.275, 0.275, 0.275, new THREE.MeshPhysicalMaterial({ color: i % 3 ? TONE.round : 0xb086cb, roughness: 0.45, clearcoat: 0.3 })));
  if (kind === 'rod') for (const [a, b, r] of [[0, 0.1, 0.5], [-0.95, 0.75, -0.6], [0.9, 0.85, 1.2], [0.85, -0.75, 0.2], [-0.8, -0.8, 1.0]]) { capsule(g, a, b, 0, 0.23, 0.62, TONE.rod, r); const e = r + H, q = [a - 0.5 * cos(e), b - 0.5 * sin(e)]; for (const d of [-0.35, 0, 0.35]) whip(g, q[0], q[1], e + PI + d, 0.62, 0xb9782a, d * 9); }
  if (kind === 'spiral') for (const [a, b, r, k] of [[-0.05, 0.72, -0.25, 1], [0.1, -0.12, 0.2, 1], [-0.1, -0.95, -0.12, 0.9]]) { const q = grp(g, a, b, 0); q.rotation.z = r; q.scale.setScalar(k); wire(q, N(40, i => [mix(-0.95, 0.95, i / 39), 0.15 * sin(i / 39 * PI * 5), 0.15 * cos(i / 39 * PI * 5)]), 0.095, new THREE.MeshPhysicalMaterial({ color: TONE.spiral, roughness: 0.42, clearcoat: 0.3 }), 120); for (const w of [0, 39]) ball(q, mix(-0.95, 0.95, w / 39), 0.15 * sin(w / 39 * PI * 5), 0.15 * cos(w / 39 * PI * 5), 0.095, 0.095, 0.095, matte(TONE.spiral)); whip(q, 1.0, 0, 0.2, 0.45, 0x5c8a2e); whip(q, 1.0, 0, -0.25, 0.45, 0x5c8a2e, 2); }
  return g;
}
export function yeast(p, x, y, z, r, bud = 0, rot = 0) { const g = grp(p, x, y, z); g.rotation.z = rot; const m = new THREE.MeshPhysicalMaterial({ color: 0xefe0ba, roughness: 0.5, clearcoat: 0.3 }); ball(g, 0, 0, 0, r, r * 1.22, r, m); ball(g, r * 0.2, r * 0.1, r * 0.72, r * 0.34, r * 0.36, r * 0.3, matte(0xd8c08a)); if (bud) ball(g, r * 0.62, r * 1.14, 0, bud, bud * 1.1, bud, m); return g; }

// ── 광학 현미경
export function microscope(p) {
  const w = paint(0xf2eee4), d = paint(0x2f3a36), g = grp(p);
  box(g, 2.3, 0.34, 3.0, w, 0, 0.17, 0.1, 0.14); cyl(g, 0.42, 0.5, 0.26, d, 0, 0.46, 0.55); const lamp = cyl(g, 0.3, 0.3, 0.03, new THREE.MeshBasicMaterial({ color: 0xfff1b8 }), 0, 0.6, 0.55);
  tube(g, [[0, 0.3, -1.05], [0, 1.3, -1.25], [0, 2.7, -1.05], [0, 3.5, -0.45]], 0.3, w); box(g, 0.62, 2.4, 0.5, w, 0, 1.5, -1.05, 0.16);
  box(g, 1.95, 0.13, 1.7, d, 0, 1.5, 0.45, 0.05); cyl(g, 0.17, 0.17, 0.135, matte(0xf8f3df), 0, 1.505, 0.55); box(g, 1.25, 0.03, 0.42, glass(0xcfe8f2, 0.8), 0, 1.585, 0.55, 0.01); box(g, 0.3, 0.035, 0.3, soft(0x5f9f3a, 0.9), 0, 1.6, 0.55, 0.01); for (const k of [-1, 1]) box(g, 0.12, 0.05, 0.6, metal(0xb9c2c0), k * 0.62, 1.61, 0.4, 0.02);
  const head = grp(g, 0, 3.3, 0.35); cyl(head, 0.52, 0.42, 0.34, w, 0, 0.1, 0); box(head, 0.75, 0.5, 1.2, w, 0, 0.3, -0.2, 0.16); cyl(head, 0.5, 0.5, 0.16, d, 0, -0.12, 0);
  for (const [a, L, c] of [[0, 0.95, 0xd8372e], [2.2, 0.7, 0xe3b330], [-2.2, 0.55, 0x3f7fc0]]) { const q = grp(head, 0.27 * sin(a), -0.2, 0.2 + 0.27 * cos(a) - 0.22); q.rotation.set(a ? -0.35 * cos(a) : 0, 0, a ? 0.45 * Math.sign(a) : 0); cyl(q, 0.17, 0.15, L, metal(0xc3cbc9), 0, -L / 2, 0); cyl(q, 0.172, 0.17, 0.05, paint(c), 0, -L * 0.45, 0); cyl(q, 0.1, 0.08, 0.1, d, 0, -L - 0.03, 0); }
  const eye = grp(head, 0, 0.45, -0.05); eye.rotation.x = 0.62; cyl(eye, 0.24, 0.27, 1.15, w, 0, 0.55, 0); cyl(eye, 0.3, 0.28, 0.42, d, 0, 1.3, 0); cyl(eye, 0.21, 0.21, 0.02, glass(0x9fd0e2, 0.95), 0, 1.52, 0);
  for (const k of [-1, 1]) { const q = grp(g, k * 0.32, 0.95, -1.05); const a = cyl(q, 0.36, 0.36, 0.3, d, k * 0.17, 0, 0); a.rotation.z = H; const b = cyl(q, 0.2, 0.2, 0.26, metal(0xc3cbc9), k * 0.42, 0, 0); b.rotation.z = H; }
  return { eye: [0, 5.05, 1.05], obj: [-0.05, 2.55, 0.62], stage: [-0.8, 1.56, 0.9], lamp: [0.15, 0.6, 0.75], knob: [0.86, 0.95, -0.95] };
}

// ── 그릇과 음식
const crock = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.3, side: THREE.DoubleSide });
export function jar(p, x, z, s = 1, { lid = true, y = 0, fill = 0 } = {}) { const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, [[0, 0], [0.62, 0], [0.98, 0.55], [1.12, 1.15], [1.0, 1.75], [0.78, 2.0], [0.86, 2.1], [0.76, 2.1], [0.7, 1.95], [0.92, 1.7], [1.03, 1.15], [0.6, 0.1], [0, 0.1]], crock(0x6a3f28)); hoop(g, 0, 1.45, 0, 1.085, 0.022, matte(0x8a5a3a)); hoop(g, 0, 1.3, 0, 1.115, 0.016, matte(0x8a5a3a)); if (lid) { lathe(g, [[0, 2.42], [0.3, 2.4], [0.78, 2.26], [1.0, 2.1], [1.0, 2.04], [0, 2.08]], crock(0x5b3521)); cyl(g, 0.17, 0.2, 0.14, crock(0x5b3521), 0, 2.46, 0); } if (fill) cyl(g, 0.84, 0.84, 0.03, paint(fill), 0, 1.8, 0); return g; }
export function bowl(p, x, z, s, c, inside, { y = 0 } = {}) { const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, [[0, 0], [0.55, 0], [0.55, 0.1], [0.95, 0.35], [1.25, 0.85], [1.3, 0.95], [1.22, 0.95], [0.9, 0.42], [0.45, 0.2], [0, 0.18]], crock(c)); if (inside != null) cyl(g, 1.16, 0.9, 0.38, matte(inside), 0, 0.6, 0); return g; }
export function kimchi(p, x, z, s = 1) { const g = bowl(p, x, z, s, 0xf3efe6, 0xb8391f); for (let i = 0; i < 26; i++) { const a = i * 2.4, k = 0.95 * sqrt(seed(i + 2)), m = box(g, 0.5 + 0.2 * seed(i), 0.09, 0.3, paint([0xd8552e, 0xc23b22, 0xf0b98a, 0xdf7a4a][i % 4]), k * cos(a), 0.86 + 0.2 * (1 - k) + 0.05 * seed(i + 4), k * sin(a), 0.04); m.rotation.set(0.4 * (seed(i + 1) - 0.5), a, 0.4 * (seed(i + 6) - 0.5)); } dots(g, N(40, i => { const a = i * 2.4 + 1, k = 0.95 * sqrt(seed(i + 9)); return [k * cos(a), 0.98 + 0.12 * (1 - k), k * sin(a), 0.03, 0.02, 0.04, [0x5f9a3a, 0x8f2413][i % 2]]; })); return g; }
export function doenjang(p, x, z, s = 1, y = 0) { const g = bowl(p, x, z, s, 0x7a4a30, 0xa86a2c, { y }); ball(g, 0, 0.78, 0, 1.08, 0.32, 1.08, matte(0xb0732f)); dots(g, N(230, i => { const [a, q] = scat(i, 230), k = 1.03 * q; return [k * cos(a), 0.78 + 0.32 * sqrt(Math.max(0, 1 - (k / 1.08) ** 2)), k * sin(a), 0.06, 0.045, 0.05, [0xc98a3f, 0x9a6428, 0xd9a45c, 0xb97a34][Math.floor(4 * seed(i + 9))], a]; })); return g; }
export function yogurt(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); lathe(g, [[0, 0], [0.62, 0], [0.86, 1.35], [0.94, 1.38], [0.9, 1.3], [0.68, 0.06], [0, 0.06]], paint(0xfaf7f0, { side: THREE.DoubleSide })); cyl(g, 0.75, 0.72, 0.4, paint(0xe58aa0), 0, 0.72, 0).scale.set(1.02, 1, 1.02); cyl(g, 0.84, 0.83, 0.03, matte(0xfffdf6), 0, 1.2, 0); wire(g, N(24, i => { const a = i * 0.55, r = 0.62 * (1 - i / 26); return [r * cos(a), 1.23, r * sin(a)]; }), 0.06, matte(0xffffff), 60); const sp = grp(g, 0.35, 1.25, 0.1); sp.rotation.z = -0.6; ball(sp, 0, 0.1, 0, 0.16, 0.24, 0.06, metal(0xc8d0cf)); line(sp, [0, 0.3, 0], [0, 1.5, 0], metal(0xc8d0cf), 0.035); return g; }
export function cheese(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const sh = new THREE.Shape(); sh.moveTo(-1.35, 0.55); sh.lineTo(0.95, -0.85); sh.quadraticCurveTo(1.5, 0, 1.0, 0.95); sh.closePath(); const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.95, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4 }); geo.rotateX(-H); mesh(g, geo, paint(0xf3bf4a), 0, 0.04, 0); for (const [a, b, r] of [[-0.35, 0.02, 0.17], [0.35, 0.3, 0.24], [0.45, -0.35, 0.14], [0.95, 0.05, 0.12]]) ball(g, a, 1.0, -b, r, 0.045, r, matte(0xd89a26)); return g; }
export function loaf(p, x, z, s = 1, { slice = true, y = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const sh = new THREE.Shape(); sh.moveTo(-0.72, 0); sh.lineTo(0.72, 0); sh.lineTo(0.72, 0.75); sh.bezierCurveTo(1.0, 0.95, 0.75, 1.42, 0.35, 1.36); sh.bezierCurveTo(0.12, 1.42, -0.12, 1.42, -0.35, 1.36); sh.bezierCurveTo(-0.75, 1.42, -1.0, 0.95, -0.72, 0.75); sh.closePath();
  const ext = (d, mat, zz, k = 1) => { const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 }); const m = mesh(g, geo, mat, 0, 0.03 + (1 - k) * 0.68, zz); m.scale.set(k, k, 1); return m; };
  const holes = (zz, q = 0) => dots(g, N(110, i => { const a = -0.6 + 1.2 * seed(i + 3 + q), b = 0.14 + 1.12 * seed(i + 31 + q), r = 0.014 + 0.028 * seed(i + 7); return [a, b, zz, r * 1.3, r, 0.012, [0xe3c48f, 0xd4b079][i % 2]]; }));
  ext(slice ? 1.6 : 0.34, matte(0xb9742f), slice ? -1.1 : -0.17); ext(0.02, matte(0xf8e9c8), slice ? 0.53 : 0.19, 0.93); holes(slice ? 0.59 : 0.25); if (slice) { const q = grp(g, 0.25, 0.02, 1.35); q.rotation.x = -1.35; loafSlice(q, sh); } return g;
}
function loafSlice(g, sh) { const ext = (d, mat, zz, k = 1) => { const m = mesh(g, new THREE.ExtrudeGeometry(sh, { depth: d, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }), mat, 0, (1 - k) * 0.68, zz); m.scale.set(k, k, 1); }; ext(0.2, matte(0xb9742f), 0); ext(0.02, matte(0xf8e9c8), 0.21, 0.93); dots(g, N(110, i => { const r = 0.014 + 0.028 * seed(i + 7); return [-0.6 + 1.2 * seed(i + 53), 0.14 + 1.12 * seed(i + 81), 0.265, r * 1.3, r, 0.012, [0xe3c48f, 0xd4b079][i % 2]]; })); }
export function moldy(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); loaf(g, 0, 0, 1, { slice: false }); for (const [a, b, r, c] of [[-0.25, 0.95, 0.36, 0x6f8f78], [0.38, 0.45, 0.28, 0x7d9a86], [-0.35, 0.28, 0.17, 0x5e7f6b]]) { dots(g, N(260, i => { const [t, e0] = scat(i, 260, a), k = r * e0 * (1 + 0.1 * sin(3 * t + b * 9)), e = e0; return [a + k * cos(t), b + k * sin(t), 0.27 + 0.05 * (1 - e * e), 0.03, 0.03, 0.03, e > 0.82 ? 0xf2f2ea : seed(i + 2) > 0.35 ? c : 0x4e6b5a]; })); } return g; }
export function meju(p, x, y, z, s = 1, { rope = false, mold = true } = {}) { const g = grp(p, x, y, z); g.scale.setScalar(s); box(g, 1.5, 1.05, 1.0, matte(0xb98a4e), 0, 0.53, 0, 0.16); dots(g, N(190, i => { const a = -0.68 + 1.36 * seed(i), b = 0.08 + 0.9 * seed(i + 5), f = i % 4 === 0; return f ? [a, 1.05, -0.45 + 0.9 * seed(i + 5), 0.07, 0.03, 0.06, [0xd3a868, 0x9c7038][i % 2]] : [a, b, 0.5, 0.075, 0.06, 0.03, [0xd3a868, 0x9c7038, 0xc79a58][i % 3], i]; })); if (mold) dots(g, N(90, i => { const k = i % 3, a = [-0.4, 0.35, 0.1][k], b = [0.7, 0.35, 0.85][k], t = i * 2.4, r = 0.2 * sqrt(seed(i + 3)); return [a + r * cos(t), b + r * sin(t), 0.525, 0.025, 0.025, 0.02, [0xf4f1e6, 0xe6e2cf][i % 2]]; })); if (rope) { const m = matte(0xd9bd72); for (const a of [-0.42, 0.42]) { box(g, 0.07, 1.12, 1.07, m, a, 0.53, 0, 0.03); } wire(g, [[-0.42, 1.08, 0], [-0.1, 1.6, 0], [0, 2.4, 0]], 0.04, m); wire(g, [[0.42, 1.08, 0], [0.1, 1.6, 0], [0, 2.4, 0]], 0.04, m); } return g; }
// 부푼 정도를 보는 반죽 컵. h 반죽 높이, holes 구멍 수
export function dough(p, x, z, h, holes, { mark = 0 } = {}) { const g = grp(p, x, 0, z), r = 0.95; const b = cyl(g, r - 0.05, r - 0.09, h, matte(0xf1ddb2), 0, h / 2 + 0.06, 0); ball(g, 0, h + 0.05, 0, r - 0.06, 0.16, r - 0.06, matte(0xf6e6c2)); dots(g, N(holes, i => { const a = -1.25 + 2.5 * seed(i + 3), y = 0.15 + (h - 0.2) * seed(i + 31), k = 0.03 + 0.075 * seed(i + 7) * (holes > 20 ? 1 : 0.6); return [(r - 0.045) * sin(a), y, (r - 0.045) * cos(a), k, k * 0.9, k * 0.3, 0xcfae72]; })); lathe(g, [[0, 0], [r - 0.06, 0], [r, 0.08], [r + 0.03, 2.75], [r + 0.07, 2.78]], glass(0xcfe6ee, 0.3)).renderOrder = 6; hoop(g, 0, 2.77, 0, r + 0.05, 0.035, glass(0x9dbec9, 0.95)).renderOrder = 7; if (mark) { const m = torus(g, r + 0.045, 0.022, new THREE.MeshBasicMaterial({ color: 0xc8322b }), 0, mark, 0); m.rotation.x = H; } return { top: [x + r, h + 0.05, z], mark: [x + r + 0.04, mark, z] }; }
export function capsulePill(p, x, y, z, a, b, c, rot = 0, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0, rot, H); const half = (k, col) => { const m = mesh(g, new THREE.CapsuleGeometry(0.2, 0.36, 10, 24), paint(col), 0, k * 0.17, 0); m.scale.y = 0.72; }; half(1, a); half(-1, b); return g; }
export const leaf = (p, x, y, z, s, c, rot = [0, 0, 0]) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.5, 0.25, 0.55, 0.95, 0, 1.6); sh.bezierCurveTo(-0.55, 0.95, -0.5, 0.25, 0, 0); const geo = new THREE.ShapeGeometry(sh, 24), a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.22 * a.getX(i) ** 2 - 0.06 * a.getY(i) ** 2); geo.computeVertexNormals(); const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(...rot); mesh(g, geo, matte(c, { side: THREE.DoubleSide })); wire(g, [[0, -0.25, 0], [0, 0.6, 0.0], [0, 1.5, -0.12]], 0.022, matte(0x9fb86a)); for (const k of [-1, 1]) for (let i = 0; i < 4; i++) wire(g, [[0, 0.3 + i * 0.26, 0.01], [k * 0.18, 0.44 + i * 0.26, 0.01], [k * (0.34 - i * 0.03), 0.56 + i * 0.24, 0.0]], 0.01, matte(0x9fb86a), 10); return g; };
