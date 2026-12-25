// 중등 1-2 1단원 「힘의 작용」 교재 그림용 3D 부품(용수철저울, 손, 용수철과 추, 저울, 물통, 배, 놀이 기구, 탄성·마찰·부력 도구).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { child, tree, N } from './parts-land.js';
import { ball, seed } from './parts-water.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
export const C = { wood: 0xd9a766, woodD: 0xa8723f, brass: 0xc9a24a, iron: 0x6d757f, red: 0xd2483a, green: 0x2f7a56, blue: 0x3f6f9f, yellow: 0xf0bc3c, orange: 0xef7d2d, dark: 0x2c333c, cream: 0xf6f0e2, skin: 0xf3cda6, water: 0x56b4e3, top: 0xa9def4 };
export const soft = (color, opacity, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.1, transparent: true, opacity, depthWrite: false, clearcoat: 1, ...o });
const od = (m, n) => { m.renderOrder = n; return m; };
export const quiet = m => { m.userData.noShadow = true; return m; };

// 두 점 사이 나선(용수철). 양 끝에는 곧은 고리 목이 있다.
export function coil(p, a, b, { r = 0.2, turns = 14, t = 0.03, mat = metal(0x8d98a4, { roughness: 0.3 }), neck = 0.1 } = {}) {
  const u = new THREE.Vector3(...a), v = new THREE.Vector3(...b), d = v.clone().sub(u), L = d.length(), g = grp(p, ...a);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  const n = turns * 20, y0 = neck, y1 = L - neck, pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, y0 * 0.6, 0)];
  for (let i = 0; i <= n; i++) { const s = i / n, w = s * turns * 2 * PI, k = Math.min(1, s * turns * 2, (1 - s) * turns * 2); pts.push(new THREE.Vector3(r * k * cos(w), y0 + (y1 - y0) * s, r * k * sin(w))); }
  pts.push(new THREE.Vector3(0, L - neck * 0.6, 0), new THREE.Vector3(0, L, 0));
  mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n + 40, t, 8, false), mat);
  return g;
}

// 용수철저울. 원점은 위 손잡이 고리, 아래(-y)가 당겨지는 쪽. pull은 바늘이 내려간 길이(1 N = 0.16).
export const NEWTON = 0.16;
export function meter(p, x, y, z, { pull = 0, rot = 0, color = C.green, marks = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = rot; const m = metal(0xbcc4cc);
  torus(g, 0.15, 0.04, m, 0, 0, 0); line(g, [0, -0.15, 0], [0, -0.3, 0], m, 0.05);
  box(g, 0.66, 0.16, 0.3, paint(color), 0, -0.32, 0, 0.07);
  box(g, 0.6, 1.5, 0.14, paint(color), 0, -1.13, -0.09, 0.06);
  box(g, 0.52, 1.36, 0.04, matte(C.cream), 0, -1.13, -0.005, 0.02);
  for (const s of [-1, 1]) box(g, 0.07, 1.5, 0.22, paint(color), s * 0.3, -1.13, 0.02, 0.03);
  box(g, 0.66, 0.16, 0.3, paint(color), 0, -1.95, 0, 0.07);
  const at = [];
  for (let i = 0; i <= 12; i++) { const yy = -0.66 - i * NEWTON / 2; if (marks) line(g, [0.02, yy, 0.022], [i % 2 ? 0.11 : 0.2, yy, 0.022], matte(C.dark), i % 2 ? 0.007 : 0.011); if (!(i % 2)) at.push(yy); }
  coil(g, [-0.13, -0.4, 0.07], [-0.13, -0.66 - pull, 0.07], { r: 0.075, turns: 11, t: 0.014, neck: 0.03 });
  box(g, 0.46, 0.05, 0.05, paint(C.red), 0.01, -0.66 - pull, 0.1, 0.012);
  line(g, [-0.13, -0.66 - pull, 0.06], [0, -0.8 - pull, 0], m, 0.02);
  line(g, [0, -0.8 - pull, -0.01], [0, -2.22 - pull, -0.01], m, 0.035);
  tube(g, [[0, -2.2 - pull, 0], [0.0, -2.3 - pull, 0], [0.1, -2.38 - pull, 0], [0.09, -2.48 - pull, 0], [-0.02, -2.5 - pull, 0], [-0.09, -2.43 - pull, 0]], 0.032, m, { n: 60 });
  box(g, 0.68, 1.5, 0.03, glass(0xd8eef6, 0.12), 0, -1.13, 0.155, 0.01).userData.noShadow = true;
  const c = cos(rot), s = sin(rot), w = (lx, ly, lz = 0.12) => [x + lx * c - ly * s, y + lx * s + ly * c, z + lz];
  const out = { ring: w(0, 0, 0), hook: w(0.02, -2.46 - pull, 0), mark: w(0.24, -0.66 - pull), face: w(0, -1.13) };
  at.forEach((yy, i) => { out['k' + i] = w(0.2, yy); });
  return out;
}

// 무언가를 쥔 손. 원점이 쥔 자리, 팔은 +x 쪽으로 뻗는다. flip이면 -x 쪽.
export function grip(p, x, y, z, { flip = false, sleeve = C.blue, rot = 0, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0, flip ? PI : 0, rot); const k = matte(C.skin, { roughness: 0.6 });
  for (let i = 0; i < 4; i++) { const zz = 0.21 - i * 0.14, sh = i === 0 || i === 3 ? 0.035 : 0; tube(g, [[0.36, 0.13, zz], [0.14 + sh, 0.2 - sh, zz], [-0.08 + sh, 0.13 - sh, zz], [-0.12 + sh, -0.02, zz], [-0.02 + sh, -0.12 + sh, zz]], 0.068 - sh * 0.25, k, { n: 40 }); ball(g, -0.02 + sh, -0.12 + sh, zz, 0.066 - sh * 0.25, 0.066 - sh * 0.25, 0.066 - sh * 0.25, k); }
  ball(g, 0.38, 0.02, 0.0, 0.24, 0.18, 0.29, k);
  tube(g, [[0.36, -0.08, 0.22], [0.18, -0.19, 0.24], [0.02, -0.17, 0.17]], 0.075, k, { n: 30 }); ball(g, 0.02, -0.17, 0.17, 0.074, 0.074, 0.074, k);
  tube(g, [[0.42, 0.01, 0], [0.8, 0.02, 0], [1.05, 0.04, 0]], 0.17, k);
  tube(g, [[0.9, 0.03, 0], [1.4, 0.07, 0], [1.75, 0.1, 0]], 0.235, matte(sleeve)); torus(g, 0.225, 0.03, matte(sleeve), 0.92, 0.033, 0).rotation.y = H;
  return g;
}

// 실험용 스탠드(받침, 기둥, 팔). 팔은 x0에서 x1까지 높이 y에 걸린다.
export function stand(p, x0, x1, y, { h = y + 0.5 } = {}) {
  const m = metal(0xaab3bd, { roughness: 0.3 });
  box(p, 1.5, 0.18, 1.3, paint(C.dark), x0, 0.09, -0.1, 0.06); cyl(p, 0.075, 0.075, h, m, x0, h / 2, -0.35);
  box(p, 0.3, 0.3, 0.34, paint(C.dark), x0, y, -0.35, 0.06); cyl(p, 0.09, 0.09, 0.12, m, x0 - 0.2, y, -0.35).rotation.z = H;
  line(p, [x0, y, -0.35], [x0, y, 0], m, 0.05); line(p, [x0, y, 0], [x1 + 0.14, y, 0], m, 0.05); ball(p, x1 + 0.14, y, 0, 0.065, 0.065, 0.065, m);
}

// 고리가 위아래에 달린 원통 추. 원점은 위 고리 끝, 높이 0.42
export function hookWeight(p, x, y, z, { r = 0.3, color = C.brass } = {}) {
  const g = grp(p, x, y, z), m = metal(color, { roughness: 0.3 });
  torus(g, 0.055, 0.02, m, 0, -0.055, 0);
  lathe(g, [[0, -0.38], [r - 0.03, -0.38], [r, -0.35], [r, -0.13], [r - 0.03, -0.1], [0.08, -0.1], [0.05, -0.08], [0, -0.08]], m, 0, 0, 0, 48);
  torus(g, 0.045, 0.018, m, 0, -0.41, 0);
  return g;
}

// 눈금자. 원점은 0 cm 자리, 아래로 cm개. unit: 1 cm의 길이
export function ruler(p, x, y, z, { cm = 22, unit = 0.2 } = {}) {
  const g = grp(p, x, y, z), L = cm * unit;
  box(g, 0.56, L + 0.24, 0.07, matte(0xfbf0c4, { roughness: 0.55 }), 0, -L / 2, 0, 0.025);
  for (let i = 0; i <= cm; i++) line(g, [-0.27, -i * unit, 0.042], [i % 2 ? -0.13 : -0.02, -i * unit, 0.042], matte(C.dark), i % 2 ? 0.007 : 0.012);
  return g;
}

// 바늘 눈금판 저울(몸무게). frac: 바늘이 돈 정도(0~1, 한 바퀴의 300도)
export function dialScale(p, x, y, z, frac) {
  const g = grp(p, x, y, z), m = metal(0xb4bdc6, { roughness: 0.35 });
  box(g, 1.5, 0.2, 1.05, paint(0xf2efe8), 0, 0.1, 0, 0.09); box(g, 1.25, 0.05, 0.82, matte(0x565e68), 0, 0.22, 0, 0.02);
  for (let i = 0; i < 5; i++) line(g, [-0.55, 0.25, -0.32 + i * 0.16], [0.55, 0.25, -0.32 + i * 0.16], matte(0x8a929c), 0.012);
  line(g, [0.66, 0.12, 0.3], [1.3, 0.12, 0.3], m, 0.06); line(g, [1.3, 0.1, 0.3], [1.3, 1.2, 0.3], m, 0.06);
  const d = grp(g, 1.3, 1.62, 0.3); cyl(d, 0.52, 0.52, 0.16, paint(C.green), 0, 0, 0).rotation.x = H; cyl(d, 0.44, 0.44, 0.02, matte(0xfdfbf4), 0, 0, 0.085).rotation.x = H; torus(d, 0.47, 0.035, m, 0, 0, 0.08);
  N(31, i => { const a = PI * 4 / 3 - i / 30 * PI * 5 / 3, q = i % 5 ? 0.35 : 0.3; line(d, [cos(a) * q, sin(a) * q, 0.1], [cos(a) * 0.4, sin(a) * 0.4, 0.1], matte(C.dark), i % 5 ? 0.006 : 0.011); });
  const a = PI * 4 / 3 - frac * PI * 5 / 3; line(d, [-cos(a) * 0.09, -sin(a) * 0.09, 0.125], [cos(a) * 0.33, sin(a) * 0.33, 0.125], paint(C.red), 0.022); ball(d, 0, 0, 0.13, 0.05, 0.05, 0.03, m);
  return [x + 1.3, y + 1.62, z + 0.45];
}

// 우주복 입은 사람. 원점은 발바닥, 키 약 2.3
export function astro(p, x, y, z, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; const suit = paint(0xf3f1ea, { roughness: 0.55 }), gray = matte(0x9aa1a8), dk = matte(0x55595f);
  for (const q of [-1, 1]) { tube(g, [[q * 0.2, 0.2, 0], [q * 0.19, 0.75, 0]], 0.17, suit); torus(g, 0.17, 0.03, gray, q * 0.195, 0.5, 0).rotation.x = H; box(g, 0.34, 0.2, 0.46, gray, q * 0.2, 0.1, 0.07, 0.07); tube(g, [[q * 0.36, 1.35, 0], [q * 0.62, 1.05, 0.02], [q * 0.66, 0.74, 0.1]], 0.13, suit); ball(g, q * 0.67, 0.64, 0.11, 0.14, 0.14, 0.14, gray); }
  box(g, 0.76, 0.78, 0.46, suit, 0, 1.1, 0, 0.18); box(g, 0.62, 0.82, 0.26, gray, 0, 1.22, -0.33, 0.08); box(g, 0.3, 0.2, 0.05, dk, 0, 1.12, 0.245, 0.02); ball(g, -0.07, 1.13, 0.28, 0.035, 0.035, 0.02, matte(C.red)); ball(g, 0.07, 1.13, 0.28, 0.035, 0.035, 0.02, matte(C.green)); torus(g, 0.27, 0.06, gray, 0, 1.52, 0).rotation.x = H; torus(g, 0.37, 0.045, gray, 0, 0.76, 0).rotation.x = H;
  ball(g, 0, 1.86, 0, 0.42, 0.4, 0.4, suit); ball(g, 0, 1.85, 0.14, 0.31, 0.27, 0.31, new THREE.MeshPhysicalMaterial({ color: 0xd6a43a, metalness: 0.85, roughness: 0.12, clearcoat: 1 }));
  return g;
}

// 나무 도막(고리가 오른쪽 끝에 있다). w×h×d
export function woodBlock(p, x, y, z, { w = 1.7, h = 0.7, d = 1.0, hook = true, hy = h / 2 } = {}) {
  const g = grp(p, x, y, z), grain = matte(C.woodD);
  box(g, w, h, d, matte(C.wood, { roughness: 0.6 }), 0, h / 2, 0, 0.04);
  for (let i = 0; i < 4; i++) { const zz = -d * 0.36 + i * d * 0.24; tube(g, N(8, k => [-w / 2 + 0.08 + (w - 0.16) * k / 7, h + 0.003, zz + 0.035 * sin(k * 1.4 + i * 2)]), 0.007, grain); const yy = h * (0.16 + i * 0.22); tube(g, N(8, k => [-w / 2 + 0.08 + (w - 0.16) * k / 7, yy + 0.03 * sin(k * 1.1 + i), d / 2 + 0.003]), 0.007, grain); }
  if (hook) { const m = metal(0x9aa3ad); line(g, [w / 2, hy, 0], [w / 2 + 0.1, hy, 0], m, 0.03); const t = torus(g, 0.09, 0.027, m, w / 2 + 0.17, hy, 0); t.rotation.x = 0.35; }
  return g;
}

// 앞이 트인 물 덩어리(네모). level까지 찬다
export function waterBlock(p, x, z, w, d, y0, y1, { color = C.water, opacity = 0.4, foam = true } = {}) {
  od(box(p, w, y1 - y0, d, soft(color, opacity), x, (y0 + y1) / 2, z, 0.01), 4).userData.noShadow = true;
  od(box(p, w, 0.012, d, soft(C.top, 0.34), x, y1, z, 0.004), 5).userData.noShadow = true;
  if (foam) for (const s of [-1, 1]) od(line(p, [x - w / 2, y1, z + s * d / 2], [x + w / 2, y1, z + s * d / 2], soft(0xffffff, 0.9), 0.022), 6).userData.noShadow = true;
}
// 네모 유리 수조
export function tank(p, x, z, w, h, d) {
  const e = soft(0x6f9fb6, 0.95); box(p, w + 0.14, 0.1, d + 0.14, paint(C.dark), x, -0.05, z, 0.03);
  for (const s of [-1, 1]) for (const u of [-1, 1]) od(line(p, [x + s * w / 2, 0, z + u * d / 2], [x + s * w / 2, h, z + u * d / 2], e, 0.025), 7);
  for (const u of [-1, 1]) od(line(p, [x - w / 2, h, z + u * d / 2], [x + w / 2, h, z + u * d / 2], e, 0.03), 7);
  for (const s of [-1, 1]) od(line(p, [x + s * w / 2, h, z - d / 2], [x + s * w / 2, h, z + d / 2], e, 0.03), 7);
  quiet(od(box(p, w, h, 0.02, glass(0xcde8f2, 0.14), x, h / 2, z - d / 2, 0.005), 1));
}

// 화물선(옆모습, 앞이 +x). 원점은 배 바닥 가운데. 배 높이 1.5, 길이 약 6
export function cargo(p, x, y, z, { load = 0 } = {}) {
  const g = grp(p, x, y, z), D = 1.3;
  const part = (y0, y1, col) => { const xl = v => -2.75 + 0.3 * (1 - v / 1.5) * 1.6, xr = v => 2.45 + 0.75 * (v / 1.5) ** 1.6, pts = []; for (let i = 0; i <= 8; i++) { const v = y0 + (y1 - y0) * i / 8; pts.push([xr(v), v]); } for (let i = 8; i >= 0; i--) { const v = y0 + (y1 - y0) * i / 8; pts.push([xl(v), v]); } const s = new THREE.Shape(pts.map(q => new THREE.Vector2(...q))); const e = new THREE.ExtrudeGeometry(s, { depth: D, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.03, bevelSegments: 3 }); e.translate(0, 0, -D / 2); mesh(g, e, paint(col, { roughness: 0.45 }), 0, 0, 0); };
  part(0.02, 0.98, 0xb8392f); part(0.98, 1.06, C.cream); part(1.06, 1.5, 0x2f3e52);
  box(g, 5.3, 0.07, D - 0.1, matte(0xbfa27a), -0.05, 1.56, 0, 0.02);
  const h = grp(g, -2.05, 1.56, 0); box(h, 0.9, 0.62, 1.05, paint(C.cream), 0, 0.31, 0, 0.05); box(h, 0.74, 0.5, 0.9, paint(C.cream), 0, 0.87, 0, 0.05); box(h, 0.86, 0.08, 1.0, paint(0x2f3e52), 0, 1.16, 0, 0.02);
  for (const yy of [0.34, 0.9]) for (let i = 0; i < 3; i++) box(h, 0.14, 0.17, 0.02, paint(0x8fc3dc), -0.23 + i * 0.23, yy, yy < 0.5 ? 0.54 : 0.46, 0.006);
  cyl(h, 0.13, 0.15, 0.5, paint(C.red), -0.2, 1.45, 0, 32); cyl(h, 0.135, 0.135, 0.1, paint(C.dark), -0.2, 1.72, 0, 32);
  const tone = [0x2f7a56, 0xd9a441, 0x3f6f9f, 0xc8603a, 0x8c4a63];
  for (let row = 0; row < load; row++) for (let i = 0; i < 6 - (row > 1 ? 1 : 0); i++) { const bx = -1.18 + i * 0.62 + (row > 1 ? 0.31 : 0), by = 1.6 + row * 0.42 + 0.2; box(g, 0.58, 0.4, 1.0, paint(tone[(i + row * 2) % 5]), bx, by, 0, 0.02); for (let k = 0; k < 4; k++) line(g, [bx - 0.21 + k * 0.14, by - 0.17, 0.505], [bx - 0.21 + k * 0.14, by + 0.17, 0.505], matte(0x00000000 + 0x2c333c), 0.008); }
  for (let i = 0; i < 12; i++) line(g, [-1.3 + i * 0.36, 1.58, 0.62], [-1.3 + i * 0.36, 1.76, 0.62], metal(), 0.012); line(g, [-1.3, 1.76, 0.62], [2.66, 1.76, 0.62], metal(), 0.014);
  const zf = D / 2 + 0.075, wm = matte(0xffffff); torus(g, 0.17, 0.022, wm, 0.3, 0.72, zf); line(g, [0.04, 0.72, zf], [0.56, 0.72, zf], wm, 0.022);
  return { mark: [x + 0.3, y + 0.72, z + zf], deck: [x + 0.4, y + 1.56, z + 0.7], keel: [x + 0.3, y, z + zf] };
}

// 잠수함(앞이 +x). 원점은 몸통 가운데
export function submarine(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const body = paint(0xe2a932, { roughness: 0.35 }), dk = paint(0x49525e), m = metal(0xc2c9d0);
  lathe(g, new THREE.SplineCurve([[0.001, -2.5], [0.16, -2.35], [0.38, -1.9], [0.62, -1.1], [0.72, 0], [0.72, 1.1], [0.66, 1.65], [0.48, 2.02], [0.24, 2.2], [0.001, 2.26]].map(q => new THREE.Vector2(...q))).getPoints(60).map(v => [Math.max(0.001, v.x), v.y]), body, 0, 0, 0, 64).rotation.z = -H;
  box(g, 1.05, 0.7, 0.55, body, 0.25, 0.9, 0, 0.2); line(g, [0.1, 1.2, 0], [0.1, 1.85, 0], m, 0.05); line(g, [0.1, 1.85, 0], [0.34, 1.85, 0], m, 0.05); line(g, [0.45, 1.2, 0], [0.45, 1.55, 0], m, 0.03);
  for (const k of [-0.7, 0.05, 0.8]) { torus(g, 0.18, 0.045, m, k, 0.02, 0.73); ball(g, k, 0.02, 0.7, 0.16, 0.16, 0.06, paint(0x8fd0ea, { roughness: 0.1 })); }
  torus(g, 0.1, 0.03, m, 0.4, 0.95, 0.29);
  for (const v of [-1, 1]) { box(g, 0.55, 0.62, 0.07, dk, -2.05, v * 0.42, 0, 0.03); box(g, 0.5, 0.07, 0.75, dk, -2.0, 0, v * 0.45, 0.03); }
  cyl(g, 0.09, 0.09, 0.25, m, -2.55, 0, 0).rotation.z = H; for (let i = 0; i < 4; i++) { const b = grp(g, -2.66, 0, 0); b.rotation.x = i * H + 0.3; ball(b, 0, 0.27, 0, 0.04, 0.27, 0.13, metal(0xc9a24a)); }
  return g;
}

// 컬링 스톤. 원점은 바닥
export function stone(p, x, y, z, s = 1, color = C.red) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const gr = matte(0x9a9da1, { roughness: 0.45 });
  lathe(g, [[0, 0.02], [0.4, 0.02], [0.5, 0.0], [0.66, 0.07], [0.76, 0.2], [0.78, 0.3], [0.76, 0.4], [0.66, 0.52], [0.45, 0.59], [0.3, 0.6], [0, 0.6]], gr);
  for (let i = 0; i < 220; i++) { const a = i * 2.4, v = seed(i), rr = 0.775 - 0.12 * (2 * v - 1) ** 2; ball(g, rr * cos(a), 0.14 + v * 0.34, rr * sin(a), 0.016, 0.014, 0.016, matte(i % 2 ? 0x5f6368 : 0xd5d7da)); }
  torus(g, 0.785, 0.028, paint(color), 0, 0.3, 0).rotation.x = H; cyl(g, 0.34, 0.36, 0.08, paint(color), 0, 0.63, 0, 48);
  tube(g, [[-0.14, 0.64, 0], [-0.17, 0.86, 0], [-0.04, 0.93, 0], [0.34, 0.93, 0]], 0.085, paint(color), { n: 60 }); ball(g, 0.34, 0.93, 0, 0.085, 0.085, 0.085, paint(color));
  return g;
}

// 인공위성
export function satellite(p, x, y, z, s = 1, { tilt = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0.35, -0.25, tilt); const m = metal(0xcfd5dc);
  box(g, 0.72, 0.86, 0.66, metal(0xd9ab45, { roughness: 0.4 }), 0, 0, 0, 0.05); box(g, 0.74, 0.12, 0.68, m, 0, 0.46, 0, 0.02); box(g, 0.74, 0.12, 0.68, m, 0, -0.46, 0, 0.02);
  for (const k of [-1, 1]) { line(g, [k * 0.36, 0, 0], [k * 0.72, 0, 0], m, 0.04); const w = grp(g, k * 1.57, 0, 0); box(w, 1.72, 0.74, 0.04, m, 0, 0, 0, 0.01); for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) box(w, 0.3, 0.33, 0.02, paint(0x27477e, { roughness: 0.18 }), -0.66 + i * 0.33, -0.175 + j * 0.35, 0.028, 0.006); }
  const d = grp(g, 0, 0.82, 0.12); d.rotation.x = 0.9; lathe(d, [[0, 0], [0.16, 0.03], [0.3, 0.1], [0.38, 0.2]], paint(0xf4f2ea, { side: THREE.DoubleSide }), 0, 0, 0, 48); line(d, [0, 0, 0], [0, 0.3, 0], m, 0.015); ball(d, 0, 0.3, 0, 0.04, 0.04, 0.04, m); line(g, [0, 0.5, 0], [0, 0.82, 0.12], m, 0.035);
  line(g, [0.25, -0.5, 0.1], [0.4, -0.95, 0.2], m, 0.012); ball(g, 0.4, -0.95, 0.2, 0.035, 0.035, 0.035, m); cyl(g, 0.13, 0.13, 0.1, paint(C.dark), -0.1, -0.05, 0.36, 32).rotation.x = H;
  return g;
}

// 농구공
export function basketball(p, x, y, z, r = 0.34) {
  const g = grp(p, x, y, z), k = matte(0x33261c); ball(g, 0, 0, 0, r, r, r, matte(0xe0752a, { roughness: 0.65 }));
  torus(g, r * 0.998, r * 0.028, k, 0, 0, 0); torus(g, r * 0.998, r * 0.028, k, 0, 0, 0).rotation.y = H; torus(g, r * 0.998, r * 0.028, k, 0, 0, 0).rotation.x = H;
  for (const q of [-1, 1]) { const t = torus(g, r * 0.8, r * 0.028, k, q * r * 0.6, 0, 0); t.rotation.y = H; }
  return g;
}

// 활을 당긴 사람. 앞이 +z(turn으로 돌린다)
export function archer(p, x, z, { turn = H, shirt = C.green, s = 1, y = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  child(g, 0, 0, { shirt, turn: 0, hip: [0, 0.98, 0], chest: [0, 1.62, 0], head: [-0.06, 2.2, 0.04], hands: [[0.34, 1.82, 0.14], [0.22, 1.84, 1.14]], elbows: [[-0.56, 1.84, -0.5], [0.3, 1.76, 0.66]], feet: [[-0.2, 0.08, -0.32], [0.2, 0.08, 0.34]] });
  const X = 0.24, wood = paint(0x8a4b2a, { roughness: 0.4 });
  tube(g, [[X, 0.86, 0.66], [X, 1.0, 0.8], [X, 1.4, 1.14], [X, 1.82, 1.2], [X, 2.24, 1.14], [X, 2.64, 0.8], [X, 2.78, 0.66]], 0.045, wood, { n: 90 });
  cyl(g, 0.065, 0.065, 0.3, matte(C.dark), X, 1.82, 1.2);
  const nock = [X + 0.04, 1.86, 0.16];
  for (const e of [[X, 2.78, 0.66], [X, 0.86, 0.66]]) line(g, e, nock, matte(0x2c333c), 0.012);
  line(g, nock, [X - 0.04, 1.86, 1.62], matte(0xd8b47a), 0.025);
  const tip = mesh(g, new THREE.ConeGeometry(0.065, 0.2, 16), metal(0x8a929c), X - 0.04, 1.86, 1.7); tip.rotation.x = H;
  for (const a of [0, 1, 2]) { const f = box(g, 0.012, 0.15, 0.26, matte(C.red), nock[0], 1.86, 0.34, 0.004); f.rotation.z = a * PI / 3; }
  return g;
}
// 과녁
export function target(p, x, z, { turn = -H, s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; g.scale.setScalar(s); const w = matte(C.woodD);
  for (const q of [-0.7, 0.7]) line(g, [q, 0, 0.25], [q * 0.35, 2.5, -0.05], w, 0.07); line(g, [0, 0, -0.8], [0, 2.4, -0.1], w, 0.07);
  cyl(g, 0.92, 0.92, 0.22, matte(0xd9b978), 0, 1.62, 0.08).rotation.x = H;
  [[0.84, 0xf6f2e6], [0.68, 0x2c333c], [0.52, 0x3f8fc4], [0.35, 0xd2483a], [0.18, 0xf0bc3c]].forEach(([r, c], i) => mesh(g, new THREE.CircleGeometry(r, 64), matte(c), 0, 1.62, 0.195 + i * 0.003));
  return g;
}

// 원형 트램펄린. sink: 눌린 깊이, at: 눌린 자리
export function trampoline(p, x, z, { r = 1.6, h = 0.9, sink = 0.4, color = C.blue } = {}) {
  const g = grp(p, x, 0, z), m = metal(0x99a2ac);
  const geo = new THREE.CircleGeometry(r * 0.82, 96, 0, 2 * PI), ring = [];
  const prof = []; for (let i = 0; i <= 30; i++) { const q = r * 0.82 * i / 30, t = Math.max(0, (q - 0.22) / (r * 0.82 - 0.22)); prof.push([Math.max(0.001, q), h - sink * (1 - t) ** 1.6]); }
  lathe(g, prof, matte(0x2f3640, { side: THREE.DoubleSide, roughness: 0.85 })); geo.dispose();
  for (let i = 0; i < 44; i++) { const a = i * PI / 22; coil(g, [cos(a) * r * 0.81, h, sin(a) * r * 0.81], [cos(a) * r * 0.99, h, sin(a) * r * 0.99], { r: 0.035, turns: 5, t: 0.01, neck: 0.02 }); }
  torus(g, r, 0.075, m, 0, h, 0).rotation.x = H; const pad = torus(g, r * 1.05, 0.11, paint(color), 0, h - 0.02, 0); pad.rotation.x = H; pad.scale.z = 0.5;
  for (let i = 0; i < 6; i++) { const a = i * PI / 3 + 0.5; line(g, [cos(a) * r * 0.95, 0, sin(a) * r * 0.95], [cos(a) * r, h, sin(a) * r], m, 0.06); ball(g, cos(a) * r * 0.95, 0.04, sin(a) * r * 0.95, 0.11, 0.05, 0.11, matte(C.dark)); }
  return h - sink;
}

// 수영 튜브
export function swimRing(p, x, y, z, { R = 0.8, r = 0.27, a = C.red, b = C.cream } = {}) {
  const g = grp(p, x, y, z); g.rotation.x = -H;
  for (let i = 0; i < 8; i++) { const m = mesh(g, new THREE.TorusGeometry(R, r, 28, 24, PI / 4 + 0.01), paint(i % 2 ? b : a, { roughness: 0.25 }), 0, 0, 0); m.rotation.z = i * PI / 4; }
  return g;
}

// 구명조끼(원점은 가슴 가운데)
export function vest(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const o = paint(C.orange, { roughness: 0.55 }), k = matte(C.dark), w = paint(0xe8ecee, { roughness: 0.2, metalness: 0.4 });
  for (const q of [-1, 1]) { box(g, 0.4, 0.78, 0.2, o, q * 0.24, -0.06, 0.24, 0.09); tube(g, [[q * 0.26, 0.28, 0.27], [q * 0.25, 0.52, 0.05], [q * 0.24, 0.3, -0.24]], 0.1, o); box(g, 0.34, 0.09, 0.02, w, q * 0.24, 0.12, 0.35, 0.008); ball(g, q * 0.38, -0.1, 0, 0.1, 0.36, 0.24, o); }
  box(g, 0.78, 0.74, 0.18, o, 0, -0.04, -0.25, 0.08);
  for (const yy of [-0.12, -0.34]) { box(g, 0.9, 0.07, 0.02, k, 0, yy, 0.35, 0.008); box(g, 0.14, 0.13, 0.05, k, 0, yy, 0.36, 0.02); }
  return g;
}

// 열기구. 원점은 바구니 바닥
export function hotBalloon(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const cols = [C.red, C.yellow, C.cream, C.green];
  const prof = [[0.42, 1.75], [0.72, 2.0], [1.25, 2.6], [1.6, 3.35], [1.66, 4.0], [1.42, 4.65], [0.9, 5.08], [0.35, 5.26], [0.001, 5.29]].map(q => new THREE.Vector2(...q)), pts = new THREE.SplineCurve(prof).getPoints(48);
  for (let i = 0; i < 16; i++) mesh(g, new THREE.LatheGeometry(pts, 6, i * PI / 8, PI / 8 + 0.002), matte(cols[i % 4], { side: THREE.DoubleSide, roughness: 0.6 }), 0, 0, 0);
  for (let i = 0; i < 16; i++) { const a = i * PI / 8; tube(g, pts.map(v => [v.x * sin(a) * 1.004, v.y, v.x * cos(a) * 1.004]), 0.012, matte(0x8a6a48)); }
  torus(g, 0.42, 0.035, matte(C.dark), 0, 1.75, 0).rotation.x = H;
  box(g, 0.66, 0.52, 0.66, matte(0xa9743f, { roughness: 0.9 }), 0, 0.26, 0, 0.07); torus(g, 0.4, 0.04, matte(C.woodD), 0, 0.54, 0).rotation.x = H;
  for (let i = 0; i < 4; i++) line(g, [-0.33, 0.08 + i * 0.12, 0.335], [0.33, 0.08 + i * 0.12, 0.335], matte(0x7a4f28), 0.012);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { line(g, [a * 0.3, 0.52, b * 0.3], [a * 0.3, 1.75, b * 0.3], matte(0x6a5238), 0.015); }
  cyl(g, 0.13, 0.13, 0.18, metal(), 0, 1.25, 0); line(g, [-0.3, 1.15, 0], [0.3, 1.15, 0], metal(), 0.025);
  const fl = mesh(g, new THREE.ConeGeometry(0.13, 0.42, 16), new THREE.MeshBasicMaterial({ color: 0xffa62b, toneMapped: false }), 0, 1.55, 0); quiet(fl); quiet(mesh(g, new THREE.ConeGeometry(0.06, 0.24, 12), new THREE.MeshBasicMaterial({ color: 0xffe27a, toneMapped: false }), 0, 1.48, 0.09));
  return g;
}
