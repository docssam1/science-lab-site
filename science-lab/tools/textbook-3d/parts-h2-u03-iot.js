// 고1 통합과학2 3단원 3D 부품(3): 집 안 사물인터넷, 스마트 농장, 교실 이산화 탄소 측정, 휴대 전화·손목시계, 서버.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { N, mix, ss, fbm, noise, child, grass, tree } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { person, quiet } from './parts-s62-u04.js';
import { hand } from './parts-s51-u04.js';
import { slab, clear } from './parts-h2-u03.js';

const { sin, cos, sqrt, abs, max, min, atan2, floor, PI } = Math, H = PI / 2, GA = 2.39996;
const V = a => new THREE.Vector3(...a);
const od = (m, n) => { m.renderOrder = n; return m; };
const WHITE = () => paint(0xf2f3f0, { roughness: 0.3 }), GREEN = () => paint(0x2f6b4a, { roughness: 0.34 }), DARK = () => paint(0x2a3036, { roughness: 0.4 });
const SCREEN = () => paint(0x16222d, { roughness: 0.06, clearcoat: 1 });
const lamp = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });

// 감지기: 작고 둥근 흰 몸 + 초록 점. n: 붙은 면이 보는 방향
export function sensor(p, x, y, z, n = [0, 0, 1], s = 1) {
  const g = grp(p, x, y, z); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(n).normalize()); g.scale.setScalar(s);
  lathe(g, [[0, 0], [0.17, 0], [0.18, 0.05], [0.15, 0.09], [0, 0.11]], WHITE(), 0, 0, 0, 40);
  torus(g, 0.175, 0.016, GREEN(), 0, 0.03, 0).rotation.x = H;
  ball(g, 0, 0.11, 0, 0.055, 0.028, 0.055, lamp(0x37c27e));
  return g;
}
// 중계기(공유기)
export function router(p, x, y, z, { s = 1, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  slab(g, 1.3, 0.72, 0.24, 0.18, WHITE(), 0, 0, 0, 0.06); slab(g, 1.32, 0.74, 0.06, 0.18, DARK(), 0, 0.02, 0, 0.02);
  for (let i = 0; i < 4; i++) ball(g, -0.3 + i * 0.2, 0.13, 0.37, 0.025, 0.025, 0.012, lamp(i < 3 ? 0x37c27e : 0xf2b21f));
  for (let i = 0; i < 9; i++) box(g, 0.035, 0.012, 0.4, matte(0xb6bcbf), -0.4 + i * 0.1, 0.242, 0, 0.004);
  for (const k of [-1, 1]) { cyl(g, 0.07, 0.07, 0.1, DARK(), k * 0.54, 0.24, -0.26, 20); const a = grp(g, k * 0.54, 0.28, -0.26); a.rotation.z = -k * 0.22; lathe(a, [[0, 0], [0.055, 0.02], [0.05, 0.6], [0.036, 0.78], [0, 0.8]], DARK(), 0, 0, 0, 16); }
  return g;
}
export function speaker(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  lathe(g, [[0, 0], [0.34, 0], [0.38, 0.05], [0.39, 0.72], [0.35, 0.82], [0, 0.82]], matte(0x55636a, { roughness: 0.95 }), 0, 0, 0, 56);
  for (let j = 0; j < 9; j++) N(36, i => { const a = i / 36 * 2 * PI + j * 0.087; quiet(ball(g, 0.39 * cos(a), 0.1 + j * 0.072, 0.39 * sin(a), 0.014, 0.014, 0.014, matte(0x333f45))); });
  torus(g, 0.25, 0.035, lamp(0x6fd6ff), 0, 0.83, 0).rotation.x = H; cyl(g, 0.2, 0.2, 0.02, WHITE(), 0, 0.82, 0, 40);
  return g;
}
export function phoneUp(p, x, y, z, { s = 1, turn = 0, tilt = 0.22, stand = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  if (stand) { slab(g, 0.95, 0.75, 0.1, 0.16, matte(0xc9975a), 0, 0, 0, 0.03); box(g, 0.75, 0.18, 0.1, matte(0xc9975a), 0, 0.17, 0.2, 0.04); box(g, 0.2, 0.6, 0.1, matte(0xb98553), 0, 0.36, -0.2, 0.03).rotation.x = -tilt; }
  const b = grp(g, 0, stand ? 0.1 : 0, 0.08); b.rotation.x = -tilt;
  const t = grp(b, 0, 0.86, 0); t.rotation.x = H;
  slab(t, 0.88, 1.72, 0.12, 0.14, GREEN(), 0, -0.06, 0, 0.04);
  slab(b, 0.8, 0.02, 0.02, 0.01, DARK(), 0, -1, 0, 0.004).visible = false;
  const scr = grp(b, 0, 0.86, 0.066); scr.rotation.x = H; slab(scr, 0.8, 1.62, 0.02, 0.1, SCREEN(), 0, -0.01, 0, 0.006);
  ball(b, 0, 1.62, 0.085, 0.025, 0.025, 0.01, paint(0x0b0f14, { roughness: 0.05 }));
  for (const [dy, h] of [[1.2, 0.26], [0.9, 0.14]]) box(b, 0.04, h, 0.05, GREEN(), 0.45, dy, 0, 0.012);
  const bk = grp(b, -0.22, 1.44, -0.07); box(bk, 0.3, 0.36, 0.04, DARK(), 0, 0, 0, 0.08); for (const k of [-1, 1]) { cyl(bk, 0.08, 0.08, 0.03, metal(), 0, k * 0.08, -0.025, 24).rotation.x = H; cyl(bk, 0.055, 0.055, 0.04, SCREEN(), 0, k * 0.08, -0.028, 24).rotation.x = H; }
  return g;
}
export function ribbon(p, pts, w, th, mat, n = 60) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), sec = [], side = new THREE.Vector3(1, 0, 0);
  const r = th / 2; for (let i = 0; i <= 8; i++) { const a = -H + i / 8 * PI; sec.push([w / 2 - r + r * cos(a), r * sin(a)]); } for (let i = 0; i <= 8; i++) { const a = H + i / 8 * PI; sec.push([-w / 2 + r + r * cos(a), r * sin(a)]); }
  const m = sec.length, pos = [], idx = [];
  for (let i = 0; i <= n; i++) { const q = c.getPointAt(i / n), t = c.getTangentAt(i / n), nm = t.clone().cross(side).normalize(); for (const [u, v] of sec) pos.push(q.x + side.x * u + nm.x * v, q.y + nm.y * v, q.z + nm.z * v); }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m, d = a + m, e = b + m; idx.push(a, d, b, b, d, e); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  mesh(p, geo, mat);
  for (const t of [0, 1]) { const q = c.getPointAt(t); box(p, w - th * 0.4, th * 0.9, th * 0.9, mat, q.x, q.y, q.z, th * 0.4); }
  return c;
}
export function watch(p, x, y, z, { s = 1, turn = 0, strap = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  slab(g, 1.3, 1.5, 0.42, 0.4, metal(0xc3c9ce, { roughness: 0.24 }), 0, 0, 0, 0.12);
  slab(g, 1.14, 1.34, 0.1, 0.36, SCREEN(), 0, 0.38, 0, 0.04);
  const cr = grp(g, 0.7, 0.22, -0.28); cr.rotation.z = -H; cyl(cr, 0.14, 0.14, 0.14, metal(0xaab2b8), 0, 0, 0, 32); N(20, i => { const a = i / 20 * 2 * PI; box(cr, 0.02, 0.15, 0.02, metal(0x8d979f), 0.142 * cos(a), 0, 0.142 * sin(a), 0.003); });
  box(g, 0.08, 0.14, 0.42, DARK(), 0.66, 0.22, 0.26, 0.03);
  if (strap) {
    for (const k of [1, -1]) {
      const c = ribbon(g, [[0, 0.17, k * 0.7], [0, 0.04, k * 1.25], [0, -0.17, k * 1.9], [0, -0.21, k * (k > 0 ? 2.95 : 2.55)]], 0.96, 0.14, matte(0x2f6b4a, { roughness: 0.82 }));
      for (const off of [-0.36, 0.36]) tube(g, Array.from({ length: 20 }, (_, i) => { const q = c.getPointAt(i / 19), t = c.getTangentAt(i / 19); return [off, q.y + 0.072 * abs(t.z), q.z + 0.072 * abs(t.y) * k]; }), 0.012, matte(0x5f9479));
      if (k > 0) for (const t of [0.42, 0.56, 0.7]) { const q = c.getPointAt(t), d = c.getTangentAt(t), h = cyl(g, 0.075, 0.075, 0.02, matte(0x14301f), 0, q.y + 0.074 * abs(d.z), q.z + 0.074 * abs(d.y), 16); h.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, abs(d.z), abs(d.y)).normalize()); }
      else { const e = c.getPointAt(1); const bk = torus(g, 0.46, 0.06, metal(), e.x, e.y, e.z - 0.2); bk.rotation.x = H; bk.scale.set(1.14, 0.56, 1); line(g, [0, e.y + 0.09, e.z + 0.02], [0, e.y + 0.07, e.z - 0.46], metal(0xd5dae0), 0.035); const kp = c.getPointAt(0.82); box(g, 1.06, 0.24, 0.2, matte(0x255a3d), 0, kp.y, kp.z, 0.07); }
    }
  }
  return g;
}
export function watchOnWrist(p) {
  hand(p, [0.6, 0, 0], [0, 0, 0], { curl: 0.16, arm: 2.8, sleeve: 0x2f6b4a });
  const g = grp(p, 0.04, 0, 0);
  const geo = new THREE.TorusGeometry(0.29, 0.07, 16, 64); geo.rotateY(H); const band = mesh(g, geo, matte(0x35434d, { roughness: 0.8 })); band.scale.set(3.0, 1, 1.04);
  slab(g, 0.7, 0.72, 0.17, 0.22, metal(0xc3c9ce, { roughness: 0.24 }), 0, 0.3, 0, 0.055); slab(g, 0.61, 0.63, 0.05, 0.19, SCREEN(), 0, 0.45, 0, 0.018);
  cyl(g, 0.07, 0.07, 0.1, metal(0xaab2b8), 0.1, 0.38, -0.4, 20).rotation.x = H;
  return { screen: [0.04, 0.52, 0], band: [0.04, 0.1, 0.34], finger: [2.1, 0.05, 0.3], sleeve: [-2.0, 0.45, 0] };
}

// ── 마루·벽·창·문
export function floorBoards(p, x, z, w, d, { c = [0xd9a766, 0xc9975a, 0xdfae70], y = 0 } = {}) {
  const n = Math.max(1, Math.round(d / 0.5)), dd = d / n;
  for (let i = 0; i < n; i++) { let a = 0, k = 0; while (a < w - 0.01) { const L = min(w - a, 1.7 + 2.0 * seed(i * 13 + k + x)); box(p, L - 0.012, 0.16, dd - 0.012, matte(c[(i + k) % 3]), x - w / 2 + a + L / 2, y - 0.08, z - d / 2 + dd * (i + 0.5), 0.01); a += L; k++; } }
}
export function tiles(p, x, z, w, d, { c = [0xe7e2d8, 0xdcd6ca], size = 0.6, y = 0 } = {}) {
  const nx = Math.round(w / size), nz = Math.round(d / size);
  box(p, w, 0.14, d, matte(0xb9b2a4), x, y - 0.09, z, 0.01);
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) box(p, w / nx - 0.03, 0.16, d / nz - 0.03, matte(c[(i + j) % 2]), x - w / 2 + w / nx * (i + 0.5), y - 0.08, z - d / 2 + d / nz * (j + 0.5), 0.012);
}
// 뚫린 자리가 있는 벽(가로 방향 w, 두께 t). holes: [중심x, 아래y, 너비, 높이]
export function wallWith(p, x, z, w, h, holes, color, { t = 0.22, cap = 0x8d7a64, turn = 0 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn;
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.lineTo(-w / 2, 0);
  for (const [cx, y0, hw, hh] of holes) { const q = new THREE.Path(); q.moveTo(cx - hw / 2, y0 + 0.002); q.lineTo(cx - hw / 2, y0 + hh); q.lineTo(cx + hw / 2, y0 + hh); q.lineTo(cx + hw / 2, y0 + 0.002); q.lineTo(cx - hw / 2, y0 + 0.002); s.holes.push(q); }
  const geo = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }); geo.translate(0, 0, -t / 2); mesh(g, geo, matte(color, { roughness: 0.95 }));
  box(g, w + 0.02, 0.1, t + 0.04, matte(cap), 0, h + 0.05, 0, 0.015);
  return g;
}
export function windowFrame(p, x, y, z, w, h, { open = 0, turn = 0, c = 0xf4f3ee, sill = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; const m = paint(c, { roughness: 0.5 });
  for (const k of [-1, 1]) box(g, 0.1, h + 0.08, 0.3, m, k * w / 2, h / 2, 0, 0.02);
  for (const yy of [0, h]) box(g, w + 0.1, 0.1, 0.3, m, 0, yy, 0, 0.02);
  const pane = (cx, zz) => { const q = grp(g, cx, h / 2, zz); const pw = w / 2; for (const k of [-1, 1]) box(q, 0.08, h - 0.08, 0.06, m, k * (pw / 2 - 0.04), 0, 0, 0.012); for (const k of [-1, 1]) box(q, pw - 0.02, 0.08, 0.06, m, 0, k * (h / 2 - 0.08), 0, 0.012); od(quiet(box(q, pw - 0.14, h - 0.2, 0.012, clear(0xbfe3f5, 0.34), 0, 0, 0, 0.002)), 6); quiet(line(q, [-pw * 0.28, -h * 0.2, 0.012], [pw * 0.05, h * 0.3, 0.012], clear(0xffffff, 0.75), 0.018)); box(q, 0.05, 0.22, 0.06, metal(), cx < 0 ? pw / 2 - 0.12 : -pw / 2 + 0.12, 0, 0.05, 0.01); };
  pane(-w / 4 + open * w / 2 * 0.92, -0.05); pane(w / 4, 0.05);
  if (sill) box(g, w + 0.36, 0.09, 0.42, matte(0xc9975a), 0, -0.08, 0.08, 0.02);
  return g;
}
export function door(p, x, z, { turn = 0, open = 0, w = 1.35, h = 2.7, c = 0x8a5a35 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const f = matte(0xf1ede3);
  for (const k of [-1, 1]) box(g, 0.12, h + 0.06, 0.36, f, k * (w / 2 + 0.06), h / 2, 0, 0.02);
  box(g, w + 0.36, 0.14, 0.38, f, 0, h + 0.09, 0, 0.02);
  const leaf = grp(g, -w / 2 + 0.02, 0, 0); leaf.rotation.y = -open;
  box(leaf, w - 0.04, h - 0.04, 0.12, matte(c), w / 2 - 0.02, h / 2, 0, 0.02);
  for (const [cy, hh] of [[h * 0.73, h * 0.34], [h * 0.28, h * 0.36]]) for (const k of [-1, 1]) { box(leaf, w * 0.66, hh, 0.03, matte(0x9a6a42), w / 2 - 0.02, cy, k * 0.065, 0.012); box(leaf, w * 0.5, hh - 0.22, 0.02, matte(0x8a5a35), w / 2 - 0.02, cy, k * 0.085, 0.008); }
  for (const k of [-1, 1]) { ball(leaf, w - 0.2, h * 0.48, k * 0.13, 0.08, 0.08, 0.08, metal(0xd9b357)); cyl(leaf, 0.035, 0.035, 0.08, metal(0xd9b357), w - 0.2, h * 0.48, k * 0.08, 16).rotation.x = H; }
  return g;
}
export function aircon(p, x, y, z) {
  const g = grp(p, x, y, z); box(g, 2.0, 0.62, 0.38, WHITE(), 0, 0, 0, 0.14); box(g, 1.8, 0.08, 0.04, DARK(), 0, -0.2, 0.18, 0.015); box(g, 1.78, 0.05, 0.16, paint(0xe2e5e2), 0, -0.3, 0.16, 0.012).rotation.x = 0.5; for (let i = 0; i < 4; i++) box(g, 1.76, 0.014, 0.012, matte(0xc3c8c8), 0, 0.22 - i * 0.055, 0.192, 0.003); ball(g, 0.8, -0.06, 0.2, 0.03, 0.03, 0.015, lamp(0x37c27e));
  return g;
}
export function floorLamp(p, x, z, { on = true } = {}) {
  const g = grp(p, x, 0, z); cyl(g, 0.36, 0.4, 0.08, DARK(), 0, 0.04, 0, 40); line(g, [0, 0.06, 0], [0, 2.3, 0], metal(0xc9a24a), 0.038);
  lathe(g, [[0.52, 2.1], [0.34, 2.68]], matte(0xf3dfae, { side: THREE.DoubleSide, emissive: on ? 0x6a5220 : 0 }), 0, 0, 0, 56);
  torus(g, 0.52, 0.022, matte(0xc9a24a), 0, 2.1, 0).rotation.x = H; torus(g, 0.34, 0.02, matte(0xc9a24a), 0, 2.68, 0).rotation.x = H;
  if (on) ball(g, 0, 2.22, 0, 0.13, 0.16, 0.13, lamp(0xfff0b8));
  return g;
}
export function sofa(p, x, z, { turn = 0, c = 0x6f8f7a } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const m = matte(c, { roughness: 0.95 }), m2 = matte(new THREE.Color(c).lerp(new THREE.Color(0xffffff), 0.14).getHex(), { roughness: 0.95 });
  for (const a of [-1.3, 1.3]) for (const b of [-0.38, 0.38]) cyl(g, 0.07, 0.05, 0.2, matte(0xa8723f), a, 0.1, b, 12);
  box(g, 2.9, 0.4, 1.05, m, 0, 0.38, 0, 0.12); for (const k of [-1, 1]) { box(g, 1.22, 0.26, 0.86, m2, k * 0.63, 0.68, 0.08, 0.11); box(g, 1.22, 0.78, 0.28, m2, k * 0.63, 1.12, -0.28, 0.13).rotation.x = -0.1; box(g, 0.3, 0.72, 1.08, m, k * 1.46, 0.6, 0, 0.14); }
  box(g, 2.9, 1.1, 0.24, m, 0, 1.0, -0.5, 0.1);
  const cu = box(g, 0.55, 0.55, 0.18, matte(0xe0a84e, { roughness: 0.95 }), -0.95, 1.05, -0.05, 0.09); cu.rotation.set(-0.2, 0.3, 0.25);
  return g;
}
export function cabinet(p, x, z, { w = 1.4, h = 0.9, d = 0.7, c = 0xc9975a } = {}) {
  const g = grp(p, x, 0, z); box(g, w, h - 0.16, d, matte(c), 0, 0.14 + (h - 0.16) / 2, 0, 0.04); box(g, w + 0.08, 0.08, d + 0.08, matte(0xa8723f), 0, h + 0.02, 0, 0.02);
  for (const a of [-1, 1]) { box(g, w / 2 - 0.1, h - 0.34, 0.03, matte(0xd9ab6b), a * w / 4, 0.14 + (h - 0.16) / 2, d / 2 + 0.008, 0.012); ball(g, a * 0.08, 0.14 + (h - 0.16) / 2, d / 2 + 0.05, 0.035, 0.035, 0.035, metal(0xd9b357)); cyl(g, 0.05, 0.04, 0.14, matte(0x8a5a35), a * (w / 2 - 0.1), 0.07, 0, 12); }
  return g;
}
export function pot(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  lathe(g, [[0, 0], [0.24, 0], [0.33, 0.42], [0.37, 0.43], [0.37, 0.52], [0.31, 0.52], [0.29, 0.44], [0, 0.44]], matte(0xbf6f48), 0, 0, 0, 40); cyl(g, 0.3, 0.3, 0.03, matte(0x4f3524), 0, 0.45, 0, 32);
  N(16, i => { const a = i * GA, k = 0.35 + 0.65 * seed(i + 2), top = [0.4 * k * cos(a), 0.55 + 0.75 * (1 - k * 0.6), 0.4 * k * sin(a)]; tube(g, [[0, 0.45, 0], [top[0] * 0.3, top[1] * 0.85, top[2] * 0.3], top], 0.016, matte(0x5f8f3f)); const l = ball(g, ...top, 0.19, 0.035, 0.11, matte(i % 2 ? 0x5f9e45 : 0x74b354)); l.rotation.set(0.35 * sin(a), -a, -0.5 * cos(a * 0.5)); });
  return g;
}
export function kitchen(p, x, z, { w = 2.6 } = {}) {
  const g = grp(p, x, 0, z);
  box(g, w, 1.05, 0.9, matte(0xf1ede3), 0, 0.53, 0, 0.04); box(g, w + 0.08, 0.1, 0.98, paint(0x55636a, { roughness: 0.25 }), 0, 1.1, 0, 0.025);
  for (let i = 0; i < 3; i++) { const a = -w / 2 + w / 6 + i * w / 3; box(g, w / 3 - 0.1, 0.8, 0.03, matte(0xe6e0d2), a, 0.5, 0.46, 0.012); box(g, 0.3, 0.05, 0.05, metal(), a, 0.78, 0.5, 0.012); }
  box(g, 1.2, 0.07, 0.72, metal(0xc9d0d6, { roughness: 0.22 }), -0.5, 1.18, 0.02, 0.025);
  for (const a of [-0.8, -0.2]) { cyl(g, 0.21, 0.21, 0.03, matte(0x23282c), a, 1.23, 0, 32); torus(g, 0.13, 0.025, matte(0x3a4046), a, 1.26, 0).rotation.x = H; for (let i = 0; i < 4; i++) { const q = i * H + PI / 4; line(g, [a + 0.06 * cos(q), 1.29, 0.06 * sin(q)], [a + 0.23 * cos(q), 1.29, 0.23 * sin(q)], matte(0x171a1d), 0.018); } cyl(g, 0.055, 0.055, 0.05, DARK(), a, 1.2, 0.34, 20); }
  lathe(g, [[0, 0], [0.24, 0.02], [0.3, 0.12], [0.27, 0.34], [0.18, 0.4], [0, 0.42]], paint(0xd8574a), 0.75, 1.15, 0, 40); ball(g, 0.75, 1.62, 0, 0.055, 0.055, 0.055, DARK()); tube(g, [[0.95, 1.3, 0], [1.14, 1.42, 0], [1.2, 1.56, 0]], 0.04, paint(0xd8574a));
  return g;
}
export function gasValve(p, x, y, z) {
  const g = grp(p, x, y, z); const br = metal(0xd2a548, { roughness: 0.3 });
  line(g, [0, -0.75, 0], [0, 0.55, 0], metal(0xc9d0d6), 0.065);
  cyl(g, 0.12, 0.12, 0.36, br, 0, 0, 0, 24); for (const k of [-1, 1]) cyl(g, 0.14, 0.14, 0.08, br, 0, k * 0.2, 0, 6);
  cyl(g, 0.05, 0.05, 0.2, br, 0, 0, 0.14, 16).rotation.x = H;
  box(g, 0.09, 0.56, 0.08, paint(0xd8402f), 0, -0.2, 0.26, 0.03);
  return g;
}

// ── 집 단면: 방 둘과 마당. away: 현관문 열림(외출 감지) 모습
export function house(p, { doorOpen = 0, away = false } = {}) {
  floorBoards(p, -2.1, 0, 5.4, 4.6); tiles(p, 2.1, 0, 3.0, 4.6);
  box(p, 8.4, 0.42, 4.6, matte(0xb98553), -0.6, -0.37, 0, 0.05);
  wallWith(p, -2.1, -2.4, 5.6, 3.5, [[-0.55, 1.15, 1.9, 1.5]], 0xf0e2c6);
  windowFrame(p, -2.65, 1.15, -2.4, 1.9, 1.5);
  wallWith(p, 2.25, -2.4, 3.1, 3.5, [[0.45, 1.6, 1.2, 1.1]], 0xd9e6dc);
  windowFrame(p, 2.7, 1.6, -2.4, 1.2, 1.1);
  wallWith(p, -4.91, 0, 4.58, 3.5, [[-0.9, 0, 1.4, 2.72]], 0xe9d8b8, { turn: H });
  door(p, -4.91, 0.9, { turn: H, open: doorOpen });
  wallWith(p, 0.6, -1.35, 1.9, 2.6, [], 0xe4d6bc, { turn: H, t: 0.18 });
  aircon(p, -0.6, 3.0, -2.18);
  sofa(p, -2.55, -1.65);
  cabinet(p, -0.35, -1.75, { w: 1.3, h: 0.95 });
  router(p, -0.6, 1.02, -1.75, { s: 0.85 }); speaker(p, -2.92, 0.7, 0.12, 0.72);
  floorLamp(p, -4.35, -1.75, { on: !away });
  const rug = slab(p, 2.6, 1.6, 0.04, 0.5, matte(0xc4694f, { roughness: 1 }), -2.4, 0.005, 0.15, 0.01); slab(p, 2.2, 1.25, 0.045, 0.4, matte(0xe0a878, { roughness: 1 }), -2.4, 0.008, 0.15, 0.01);
  const t = grp(p, -2.4, 0, 0.15); slab(t, 1.5, 0.85, 0.1, 0.3, matte(0xa8723f), 0, 0.6, 0, 0.03); for (const a of [-0.55, 0.55]) for (const b of [-0.25, 0.25]) cyl(t, 0.05, 0.04, 0.6, matte(0x8a5a35), a, 0.3, b, 12);
  lathe(t, [[0, 0.7], [0.14, 0.7], [0.17, 0.95], [0.18, 0.96]], paint(0x2f6b4a, { side: THREE.DoubleSide }), 0.4, 0, 0.1, 32);
  kitchen(p, 2.05, -1.82, { w: 2.5 }); gasValve(p, 0.95, 1.7, -2.18);
  cabinet(p, 3.15, 0.2, { w: 0.9, h: 0.8, d: 0.6 }); pot(p, 3.15, 0.86, 0.2, 0.95);
  // 마당
  const yard = grp(p, 5.3, 0, 0);
  box(yard, 3.4, 0.34, 4.6, matte(0x9b7a52), 0, -0.41, 0, 0.05); box(yard, 3.4, 0.2, 4.6, matte(0x93b862), 0, -0.14, 0, 0.04);
  grass(yard, [-1.6, 1.6, -2.2, 2.2], { n: 900, size: 0.14, cols: [0x6f9e45, 0x86b354, 0x5c8a3a] });
  for (let i = 0; i < 9; i++) { const z = -2.15 + i * 0.54; box(yard, 0.1, 0.8, 0.14, matte(0xf1ede3), 1.58, 0.36, z, 0.03); } for (const y of [0.3, 0.6]) box(yard, 0.06, 0.08, 4.45, matte(0xe6e0d2), 1.55, y, 0, 0.015);
  tree(yard, 0.55, -0.04, -1.35, 0.62);
  const bed = grp(yard, -0.05, 0, 1.15); box(bed, 2.0, 0.34, 1.0, matte(0xa8723f), 0, 0.12, 0, 0.05); box(bed, 1.86, 0.06, 0.86, matte(0x5a3d28), 0, 0.29, 0, 0.02);
  for (let i = 0; i < 4; i++) { const a = -0.66 + i * 0.44; N(9, k => { const q = k * GA, l = ball(bed, a + 0.08 * cos(q), 0.4 + 0.022 * k, 0.1 * sin(q), 0.18 - 0.01 * k, 0.035, 0.11, matte(k % 2 ? 0x6fae45 : 0x86c254)); l.rotation.set(0.4 * sin(q), -q, -0.5 * cos(q)); }); }
  // 감지기
  const at = {};
  sensor(p, -4.76, 2.5, 0.05, [1, 0, 0], 1.15); box(p, 0.08, 0.26, 0.12, WHITE(), -4.74, 2.5, 0.36, 0.03);
  sensor(p, -3.42, 2.82, -2.26, [0, 0, 1]); sensor(p, 0.22, 3.02, -2.27, [0, 0, 1]); sensor(p, 1.25, 1.72, -2.27, [0, 0, 1], 0.9);
  sensor(p, 1.9, 3.05, -2.27, [0, 0, 1]); sensor(p, 3.42, 1.42, 0.3, [0.15, 1, 0.3], 0.8); sensor(p, 6.15, 0.5, 1.45, [0, 1, 0], 1.0); line(p, [6.15, 0.2, 1.45], [6.15, 0.52, 1.45], metal(), 0.028);
  at.door = [-4.82, 2.5, 0.25]; at.window = [-2.65, 2.65, -2.3]; at.windowSensor = [-3.42, 2.82, -2.2]; at.aircon = [-0.6, 3.1, -2.0]; at.lamp = [-4.35, 2.45, -1.75]; at.router = [-0.6, 1.35, -1.75]; at.speaker = [-2.92, 1.3, 0.12]; at.gas = [0.95, 1.6, -1.95]; at.plant = [3.15, 1.75, 0.2]; at.yard = [5.25, 0.55, 1.15]; at.doorway = [-4.9, 1.2, 0.3]; at.table = [-2.4, 0.9, 0.5];
  return at;
}

// ── 흙과 토양 감지기
export function soilBlock(p, x, z, w, d, h, { wet = 0 } = {}) {
  const top = new THREE.Color(0x7a5236).lerp(new THREE.Color(0x3f2a1c), wet), low = new THREE.Color(0x9a6f4a).lerp(new THREE.Color(0x5a3d28), wet);
  box(p, w, h * 0.55, d, matte(top.getHex(), { roughness: 1 }), x, -h * 0.275, z, 0.04); box(p, w, h * 0.45, d, matte(low.getHex(), { roughness: 1 }), x, -h * 0.775, z, 0.04);
  N(Math.round(w * h * 40), i => { const a = x + (seed(i * 1.3) - 0.5) * (w - 0.15), y = -0.06 - seed(i * 2.1 + 3) * (h - 0.12), r = 0.025 + 0.05 * seed(i + 9); quiet(ball(p, a, y, z + d / 2 + 0.002, r * 1.3, r, 0.02, matte(new THREE.Color([0xb08a62, 0x5e3f2a, 0xc3a67f, 0x8a6143][i % 4]).multiplyScalar(1 - wet * 0.35).getHex()))); });
  N(Math.round(w * d * 26), i => { const a = x + (seed(i * 1.9 + 5) - 0.5) * (w - 0.2), b = z + (seed(i * 2.7 + 1) - 0.5) * (d - 0.2), r = 0.03 + 0.06 * seed(i); quiet(ball(p, a, 0.005, b, r, r * 0.55, r, matte(new THREE.Color([0x8a6143, 0x6b4730, 0x9a7350][i % 3]).multiplyScalar(1 - wet * 0.3).getHex()))); });
}
export function soilSensor(p, x, z, { deep = 1.3, s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  for (const k of [-0.13, 0.13]) { cyl(g, 0.045, 0.045, deep, metal(0xd5dae0, { roughness: 0.25 }), k, -deep / 2 + 0.2, 0, 16); const c = mesh(g, new THREE.ConeGeometry(0.045, 0.14, 16), metal(0xd5dae0), k, -deep + 0.13, 0); c.rotation.x = PI; }
  lathe(g, [[0, 0.18], [0.26, 0.18], [0.29, 0.26], [0.29, 0.72], [0.23, 0.82], [0, 0.82]], WHITE(), 0, 0, 0, 40); torus(g, 0.292, 0.035, GREEN(), 0, 0.4, 0).rotation.x = H; ball(g, 0, 0.6, 0.29, 0.045, 0.045, 0.02, lamp(0x37c27e));
  line(g, [0, 0.8, 0], [0, 1.05, 0], metal(), 0.035);
  const sp = grp(g, 0, 1.08, 0); sp.rotation.x = 0.42; box(sp, 0.78, 0.05, 0.56, metal(), 0, 0, 0, 0.012); box(sp, 0.7, 0.02, 0.48, paint(0x24437a, { roughness: 0.15 }), 0, 0.035, 0, 0.004); for (let i = -2; i <= 2; i++) line(sp, [i * 0.14, 0.047, -0.23], [i * 0.14, 0.047, 0.23], matte(0x9fb0c8), 0.005);
  return g;
}
export function soilCut(p, { wet = 0 } = {}) {
  soilBlock(p, 0, 0, 3.4, 1.4, 2.2, { wet }); soilSensor(p, 0.2, 0.74, { deep: 1.6, s: 1.1 });
  for (const [x, z, s] of [[-1.15, 0.1, 1], [1.3, -0.15, 0.85]]) lettuce(p, x, 0, z, s);
  for (const [x, len] of [[-1.15, 1.1], [1.3, 0.85]]) for (let i = 0; i < 6; i++) { const e = [x + (seed(i + x * 9) - 0.5) * 1.0, -len * (0.45 + 0.55 * seed(i * 3 + 1)), 0.71]; tube(p, [[x, 0, 0.66], [(x + e[0]) / 2 + 0.08 * sin(i), e[1] * 0.45, 0.71], e], 0.018 - i * 0.0014, matte(0xe8ddc2)); }
  if (wet) for (let i = 0; i < 22; i++) { const x = (seed(i + 3) - 0.5) * 3.1, y = -0.2 - seed(i * 5) * 1.7; od(quiet(ball(p, x, y, 0.73, 0.04, 0.06, 0.025, clear(0x8fd0f2, 0.9))), 6); }
  return { head: [0.2, 0.9, 1.05], probe: [0.34, -0.9, 0.8], panel: [0.2, 1.3, 0.75], root: [-1.3, -0.6, 0.75], soil: [1.4, -1.5, 0.72] };
}
export function lettuce(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const cols = [0x5c9a3a, 0x6fae45, 0x86c254, 0x9fd06a];
  for (let ring = 0; ring < 4; ring++) { const n = 7 - ring, lean = 1.12 - ring * 0.3, len = 0.58 - ring * 0.07; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + ring * 0.8 + seed(i + ring * 7 + x) * 0.4; const geo = new THREE.PlaneGeometry(1, 1, 10, 12), q = geo.attributes.position; for (let k = 0; k < q.count; k++) { const u = q.getX(k), v = q.getY(k) + 0.5, wide = 0.56 * sin(min(1, v * 0.93) * PI * 0.62 + 0.14) * len * 1.55; const px = u * wide, up = v * len; const curl = 0.3 * (u * u) * len * 2.4 + 0.035 * sin(u * 22 + i) * v; q.setXYZ(k, px, up * cos(lean) + curl * sin(lean) * 0.9, up * sin(lean) - curl * cos(lean)); } geo.computeVertexNormals(); const l = grp(g, 0, 0.04 + ring * 0.03, 0); l.rotation.y = a; mesh(l, geo, matte(cols[ring], { side: THREE.DoubleSide, roughness: 0.75 })); line(l, [0, 0.01, 0.005], [0, len * 0.6 * cos(lean), len * 0.6 * sin(lean)], matte(0xcfe6a8), 0.012); } }
  return g;
}
export function sprinkler(p, x, z, { on = false, h = 0.75 } = {}) {
  const g = grp(p, x, 0, z); line(g, [0, 0, 0], [0, h, 0], metal(0x8d979f), 0.05); cyl(g, 0.1, 0.12, 0.14, DARK(), 0, h + 0.05, 0, 20); cyl(g, 0.05, 0.05, 0.08, metal(0xd2a548), 0, h + 0.15, 0, 16); torus(g, 0.1, 0.02, GREEN(), 0, h + 0.1, 0).rotation.x = H;
  if (on) for (let i = 0; i < 150; i++) { const a = i * GA, t = 0.08 + 0.92 * seed(i + 2), r = 1.15 * t, y = h + 0.18 + 1.5 * t - 2.2 * t * t; od(quiet(ball(g, r * cos(a), y, r * sin(a), 0.022, 0.035, 0.022, clear(0x6fbbe6, 0.9))), 6); }
  return g;
}
export function waterValve(p, x, z, { open = false } = {}) {
  const g = grp(p, x, 0, z), pipe = paint(0x3f7fb0), br = metal(0xaeb6bd);
  line(g, [-0.9, 0.34, 0], [0.9, 0.34, 0], pipe, 0.11); for (const a of [-0.34, 0.34]) cyl(g, 0.17, 0.17, 0.1, br, a, 0.34, 0, 12).rotation.z = H;
  ball(g, 0, 0.34, 0, 0.24, 0.22, 0.22, pipe); cyl(g, 0.09, 0.09, 0.26, br, 0, 0.6, 0, 20);
  slab(g, 0.62, 0.52, 0.46, 0.14, WHITE(), 0, 0.72, 0, 0.08); slab(g, 0.64, 0.54, 0.09, 0.14, GREEN(), 0, 0.82, 0, 0.02);
  ball(g, 0.15, 1.2, 0, 0.055, 0.04, 0.055, lamp(open ? 0x37c27e : 0x8a9096)); line(g, [-0.18, 1.14, 0], [-0.18, 1.45, 0], DARK(), 0.022);
  return g;
}
export function repeaterPole(p, x, z, h = 2.6) {
  const g = grp(p, x, 0, z); cyl(g, 0.22, 0.28, 0.14, matte(0xb9b4a8), 0, 0.07, 0, 24); line(g, [0, 0, 0], [0, h, 0], metal(0xaab3ba), 0.07);
  box(g, 0.66, 0.8, 0.3, WHITE(), 0, h - 0.5, 0.14, 0.09); box(g, 0.5, 0.1, 0.02, GREEN(), 0, h - 0.3, 0.3, 0.008); for (let i = 0; i < 3; i++) ball(g, -0.14 + i * 0.14, h - 0.66, 0.3, 0.028, 0.028, 0.012, lamp(0x37c27e));
  for (const k of [-1, 1]) { line(g, [k * 0.24, h - 0.12, 0.14], [k * 0.34, h + 0.62, 0.14], DARK(), 0.04); }
  const sp = grp(g, 0, h + 0.15, -0.05); sp.rotation.x = 0.55; box(sp, 0.9, 0.05, 0.62, metal(), 0, 0, 0, 0.012); box(sp, 0.82, 0.02, 0.54, paint(0x24437a, { roughness: 0.15 }), 0, 0.035, 0, 0.004);
  return g;
}
export function farm(p, { on = false } = {}) {
  soilBlock(p, 0, 0, 9.6, 5.2, 0.7, { wet: on ? 0.55 : 0 });
  for (let r = 0; r < 4; r++) { const z = -1.8 + r * 1.05; const ridge = cyl(p, 0.34, 0.34, 5.6, matte(on ? 0x5c3f2b : 0x86603f, { roughness: 1 }), -1.5, -0.14, z, 24); ridge.rotation.z = H; for (let i = 0; i < 7; i++) if (!(r === 2 && i === 4)) lettuce(p, -3.85 + i * 0.78, 0.18, z, 0.62 + 0.08 * seed(r * 9 + i)); }
  soilSensor(p, -0.73, 0.3, { deep: 0.9, s: 0.95 });
  for (const [x, z] of [[-3.1, -0.75], [-0.1, -0.75], [-3.1, 1.35], [-0.1, 1.35]]) sprinkler(p, x, z, { on });
  waterValve(p, 2.35, 1.6, { open: on }); const hose = paint(0x3f7fb0); tube(p, [[1.45, 0.34, 1.6], [1.15, 0.2, 1.86], [0.8, 0.12, 1.9], [-3.3, 0.12, 1.9]], 0.075, hose); tube(p, [[1.42, 0.34, 1.55], [1.3, 0.14, 0.9], [1.1, 0.1, -0.1], [0.6, 0.12, -0.22], [-3.3, 0.12, -0.22]], 0.07, hose); for (const x of [-3.1, -0.1]) { line(p, [x, 0.12, 1.9], [x, 0.14, 1.35], hose, 0.055); line(p, [x, 0.12, -0.22], [x, 0.14, -0.75], hose, 0.055); } line(p, [3.25, 0.34, 1.6], [4.8, 0.34, 1.6], paint(0x3f7fb0), 0.11);
  repeaterPole(p, 2.3, -1.7, 2.7);
  const k = grp(p, 3.75, 0, 0.15); k.rotation.y = -0.55;
  person(k, 0, 0, { hat: 'straw', shirt: 0xb9815a, hair: 0x2f2620, hands: [[-0.46, 1.02, 0.1], [0.2, 1.66, 0.62]], elbows: [[-0.46, 1.36, 0.02], [0.52, 1.38, 0.28]] });
  const ph = phoneUp(k, 0.16, 1.62, 0.74, { s: 0.4, turn: PI, tilt: 0.55, stand: false });
  return { sensor: [-0.73, 1.0, 0.3], repeater: [2.3, 2.4, -1.5], phone: [3.45, 2.1, 0.7], valve: [2.35, 1.15, 1.75], sprinkler: [-0.1, 0.95, 1.35], crop: [-3.85, 0.7, 1.35], pipe: [4.4, 0.45, 1.6] };
}

// ── 이산화 탄소 측정기
export function co2Meter(p, x, y, z, s = 1, turn = 0, level = 4) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  slab(g, 1.4, 0.7, 0.1, 0.18, DARK(), 0, 0, 0.02, 0.03);
  box(g, 1.3, 1.62, 0.52, WHITE(), 0, 0.9, 0, 0.16);
  box(g, 1.04, 0.66, 0.03, SCREEN(), 0, 1.24, 0.265, 0.08);
  [0.14, 0.22, 0.3, 0.38, 0.46].forEach((h, i) => box(g, 0.11, h, 0.012, lamp(i >= level ? 0x3a4650 : i < 3 ? 0x37c27e : i < 4 ? 0xe8b93a : 0xd8574a), -0.32 + i * 0.16, 1.01 + h / 2, 0.284, 0.004));
  for (let i = 0; i < 6; i++) box(g, 0.74, 0.035, 0.02, matte(0x6d767c), 0, 0.3 + i * 0.085, 0.262, 0.006);
  for (const [a, c] of [[-0.25, 0x37c27e], [0, 0xe8b93a], [0.25, 0xd8574a]]) ball(g, a, 0.83, 0.265, 0.05, 0.05, 0.025, (level > 3 ? a === 0 : a < 0) ? lamp(c) : matte(new THREE.Color(c).multiplyScalar(0.35).getHex()));
  for (let i = 0; i < 6; i++) box(g, 0.02, 0.5, 0.035, matte(0x6d767c), 0.655, 0.6, -0.16 + i * 0.065, 0.004);
  return { screen: [x, y + 1.24 * s, z + 0.3 * s], vent: [x, y + 0.45 * s, z + 0.3 * s], light: [x - 0.25 * s, y + 0.83 * s, z + 0.3 * s] };
}
// ── 교실: 창을 닫은/연 모습
export function chairSit(p, x, z, { shirt, hair, style = 'short' } = {}) {
  const g = grp(p, x, 0, z), w = matte(0xa8723f), m = matte(0x2f6b4a);
  for (const [a, b] of [[-0.36, -0.32], [0.36, -0.32], [-0.36, 0.32], [0.36, 0.32]]) line(g, [a, 0, b], [a, 0.72, b], metal(0x9aa3aa), 0.04);
  slab(g, 0.86, 0.8, 0.1, 0.1, w, 0, 0.7, 0, 0.03); for (const a of [-0.36, 0.36]) line(g, [a, 0.72, 0.34], [a, 1.75, 0.42], metal(0x9aa3aa), 0.04); box(g, 0.86, 0.36, 0.08, w, 0, 1.55, 0.42, 0.03);
  const k = grp(g, 0, 0, 0); k.rotation.y = PI;
  person(k, 0, 0, { shirt, hair, hairStyle: style, hip: [0, 0.94, -0.04], chest: [0, 1.58, 0], head: [0, 2.15, 0.06], knees: [[-0.22, 0.88, 0.52], [0.22, 0.88, 0.52]], feet: [[-0.22, 0.1, 0.6], [0.22, 0.1, 0.6]], elbows: [[-0.5, 1.22, 0.24], [0.5, 1.22, 0.24]], hands: [[-0.26, 1.34, 0.7], [0.24, 1.34, 0.72]] });
  return g;
}
export function schoolDesk(p, x, z) {
  const g = grp(p, x, 0, z); slab(g, 1.7, 1.0, 0.12, 0.08, matte(0xd9a766), 0, 1.2, 0, 0.03); box(g, 1.5, 0.2, 0.8, matte(0xb98553), 0, 1.08, 0, 0.03);
  for (const [a, b] of [[-0.74, -0.4], [0.74, -0.4], [-0.74, 0.4], [0.74, 0.4]]) { line(g, [a, 0, b], [a, 1.2, b], metal(0x9aa3aa), 0.045); ball(g, a, 0.04, b, 0.07, 0.04, 0.07, DARK()); }
  return g;
}
export function outdoor(p, x, z, w) {
  const g = grp(p, x, 0, z);
  box(g, w, 2.3, 0.05, lamp(0xbfe2f5), 0, 2.85, 0, 0.01); box(g, w, 1.5, 0.07, lamp(0xd8eef8), 0, 2.45, 0.004, 0.01);
  for (let i = 0; i < 26; i++) { const a = -w / 2 + 0.35 + (w - 0.7) * seed(i * 2 + 1), y = 1.85 + 0.45 * seed(i + 8); ball(g, a, y, 0.06, 0.3 + 0.18 * seed(i), 0.3 + 0.14 * seed(i + 3), 0.04, lamp([0x7fae5c, 0x93bd6a, 0x6c9c52][i % 3])); }
  for (const [a, y, s] of [[-w * 0.26, 3.55, 0.3], [w * 0.22, 3.75, 0.24]]) for (const [dx, dy, r] of [[-0.8, 0, 0.8], [0, 0.25, 1.1], [0.9, 0.02, 0.85]]) ball(g, a + dx * s, y + dy * s, 0.05, r * s, r * s * 0.66, 0.03, lamp(0xffffff));
}
export function classroom(p, { open = false } = {}) {
  floorBoards(p, 0, 0, 9.0, 5.6, { c: [0xd2a46a, 0xc49660, 0xd9ad74] });
  box(p, 9.2, 0.3, 5.8, matte(0x9a7a58), 0, -0.3, 0, 0.04);
  wallWith(p, 0, -2.9, 9.2, 4.3, [[-2.35, 1.55, 3.3, 2.1], [2.35, 1.55, 3.3, 2.1]], 0xf0ead8);
  outdoor(p, -2.35, -3.3, 3.7); outdoor(p, 2.35, -3.3, 3.7);
  for (const x of [-2.35, 2.35]) windowFrame(p, x, 1.55, -2.9, 3.3, 2.1, { open: open ? 0.96 : 0 });
  if (open) for (const x of [-2.35, 2.35]) for (const k of [-1, 1]) { const geo = new THREE.PlaneGeometry(0.62, 2.45, 24, 30), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i), v = a.getY(i), t = (1.22 - v) / 2.45; a.setXYZ(i, u * (1 - 0.15 * t) - k * 0.42 * t * t, v, 0.09 * sin(u * 26) + 0.55 * t * t + 0.05 * sin(v * 5 + u * 9)); } geo.computeVertexNormals(); mesh(p, geo, matte(0xe8c27a, { side: THREE.DoubleSide, roughness: 0.95 }), x + k * 1.9, 2.65, -2.6); line(p, [x + k * 2.25, 3.9, -2.68], [x - k * 0.1, 3.9, -2.68], metal(), 0.025); }
  wallWith(p, -4.6, 0, 5.8, 4.3, [], 0xe6dfc9, { turn: H, t: 0.18 });
  const bd = grp(p, -4.47, 2.35, 0.1); bd.rotation.y = H; box(bd, 3.6, 1.7, 0.08, matte(0xc9975a), 0, 0, 0, 0.03); box(bd, 3.36, 1.46, 0.04, matte(0x2e5c48, { roughness: 0.95 }), 0, 0, 0.04, 0.01); box(bd, 3.4, 0.07, 0.2, matte(0xa8723f), 0, -0.86, 0.09, 0.02); for (const [a, c] of [[-0.5, 0xf4f3ee], [-0.2, 0xf2c14e]]) cyl(bd, 0.03, 0.03, 0.22, matte(c), a, -0.8, 0.12, 10).rotation.z = H;
  const kids = [[0x2f6b4a, 0x3a2b22, 'short'], [0xd9a441, 0x241a14, 'bob'], [0x6f8fbf, 0x4a3222, 'short'], [0xb4574a, 0x2f2018, 'pony']];
  const spots = [[-2.3, -0.9], [0.4, -0.9], [-1.4, 1.35], [1.45, 1.35]];
  spots.forEach(([x, z], i) => { schoolDesk(p, x, z); chairSit(p, x, z + 0.82, { shirt: kids[i][0], hair: kids[i][1], style: kids[i][2] }); if (i !== 1) { const b = grp(p, x - 0.3, 1.33, z + 0.05); b.rotation.y = 0.1 * (i - 1); box(b, 0.62, 0.05, 0.46, matte(0xfbfaf5), 0, 0, 0, 0.012); box(b, 0.02, 0.055, 0.46, matte(0xc9c4b8), 0, 0, 0, 0.004); cyl(b, 0.022, 0.022, 0.42, matte(0xe0a52c), 0.45, 0.01, 0.02, 8).rotation.x = H; } });
  schoolDesk(p, 2.95, -0.95); co2Meter(p, 2.95, 1.33, -0.95, 0.66, -0.2, open ? 2 : 4);
  const plant = grp(p, 4.0, 0, -2.35); pot(plant, 0, 0, 0, 1.5);
  const clock = grp(p, -4.47, 3.75, 0.1); clock.rotation.y = H; cyl(clock, 0.36, 0.36, 0.08, DARK(), 0, 0, 0, 40).rotation.x = H; cyl(clock, 0.31, 0.31, 0.09, matte(0xfbfaf5), 0, 0, 0.004, 40).rotation.x = H; line(clock, [0, 0, 0.06], [0, 0.22, 0.06], DARK(), 0.018); line(clock, [0, 0, 0.06], [0.17, -0.04, 0.06], DARK(), 0.022); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; ball(clock, 0.26 * cos(a), 0.26 * sin(a), 0.052, 0.015, 0.015, 0.008, DARK()); }
  return { window: [2.35, 3.2, -2.75], meter: [2.95, 2.35, -0.8], student: [1.45, 2.6, 2.2], board: [-4.4, 3.0, 0.1], opening: [3.2, 2.3, -2.75] };
}

// ── 서버(빅데이터를 저장하고 처리하는 컴퓨터)
export function serverRack(p, x, z, { turn = 0 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const frame = DARK();
  for (const a of [-0.9, 0.9]) for (const b of [-0.6, 0.6]) { box(g, 0.14, 4.3, 0.14, frame, a, 2.25, b, 0.03); cyl(g, 0.09, 0.11, 0.1, matte(0x171a1d), a, 0.05, b, 16); }
  for (const y of [0.16, 4.38]) box(g, 1.96, 0.12, 1.36, frame, 0, y, 0, 0.03);
  box(g, 0.06, 4.1, 1.2, matte(0x343c43), -0.91, 2.27, 0, 0.01); box(g, 1.75, 4.1, 0.05, matte(0x23282d), 0, 2.27, -0.6, 0.01);
  for (let i = 0; i < 9; i++) {
    const y = 0.48 + i * 0.44; const u = grp(g, 0, y, 0.02);
    box(u, 1.7, 0.36, 1.16, metal(i % 4 === 3 ? 0x9aa5ad : 0xc3cad0, { roughness: 0.36 }), 0, 0, 0, 0.03);
    box(u, 1.62, 0.28, 0.03, matte(0x2c333a), 0, 0, 0.59, 0.01);
    for (let k = 0; k < 4; k++) { box(u, 0.24, 0.2, 0.025, metal(0x8d979f), -0.62 + k * 0.27, 0, 0.61, 0.01); box(u, 0.18, 0.03, 0.02, matte(0x23282d), -0.62 + k * 0.27, -0.05, 0.627, 0.004); ball(u, -0.54 + k * 0.27, 0.055, 0.627, 0.018, 0.018, 0.008, lamp(0x37c27e)); }
    for (let k = 0; k < 7; k++) box(u, 0.018, 0.18, 0.02, matte(0x11151a), 0.45 + k * 0.045, 0, 0.61, 0.003);
    ball(u, 0.78, 0.06, 0.61, 0.028, 0.028, 0.012, lamp(seed(i + x) > 0.5 ? 0x6fd6ff : 0x37c27e)); ball(u, 0.78, -0.06, 0.61, 0.02, 0.02, 0.01, lamp(0xf2b21f));
    for (const a of [-0.86, 0.86]) box(u, 0.05, 0.3, 0.06, metal(), a, 0, 0.6, 0.012);
  }
  return g;
}
export function serverRoom(p) {
  tiles(p, 0, 0, 7.8, 3.2, { c: [0xdde0e0, 0xd0d5d6] });
  for (const [x, i] of [[-2.2, 0], [0, 1], [2.2, 2]]) serverRack(p, x, -0.3);
  tube(p, [[-2.6, 4.45, -0.5], [-1.2, 4.8, -0.6], [0, 4.45, -0.5]], 0.05, paint(0x3f8fcf)); tube(p, [[0.2, 4.45, -0.5], [1.2, 4.75, -0.6], [2.4, 4.45, -0.5]], 0.05, paint(0xe2a33a)); tube(p, [[-2.0, 4.45, -0.2], [-0.1, 4.95, -0.5], [2.0, 4.45, -0.2]], 0.045, paint(0x2f9e6e));
  return { rack: [-2.2, 3.0, 0.4], disk: [0, 1.8, 0.4], light: [2.98, 1.8, 0.35], cable: [-0.1, 4.8, -0.5] };
}

// 감지기를 연 모습: 뚜껑, 회로판(감지 소자·통신 칩·안테나), 건전지, 바닥판
export function sensorOpen(p) {
  const base = grp(p, 0, 0, 0);
  lathe(base, [[0, 0], [1.45, 0], [1.55, 0.08], [1.55, 0.34], [1.4, 0.36], [1.36, 0.14], [0, 0.14]], WHITE(), 0, 0, 0, 80);
  torus(base, 1.55, 0.05, GREEN(), 0, 0.16, 0).rotation.x = H;
  for (const k of [-1, 1]) { cyl(base, 0.1, 0.1, 0.03, matte(0x8d979f), k * 1.1, 0.16, 0.55, 20); box(base, 0.14, 0.02, 0.028, DARK(), k * 1.1, 0.185, 0.55, 0.004); }
  const b = grp(base, 0, 0.2, 0); cyl(b, 1.16, 1.16, 0.09, paint(0x1f7a4d), 0, 0.04, 0, 72); torus(b, 1.08, 0.014, metal(0xe4b13a), 0, 0.092, 0).rotation.x = H;
  cyl(b, 0.46, 0.46, 0.17, metal(0xc9d0d6, { roughness: 0.25 }), -0.55, 0.18, -0.2, 48); torus(b, 0.4, 0.016, metal(0x8d979f), -0.55, 0.265, -0.2).rotation.x = H; box(b, 0.22, 0.035, 0.6, metal(0xaab2b8), -0.55, 0.29, -0.2, 0.012);
  box(b, 0.5, 0.13, 0.5, DARK(), 0.42, 0.15, -0.28, 0.035); for (let i = 0; i < 7; i++) for (const k of [-1, 1]) { box(b, 0.032, 0.02, 0.1, metal(0xd5dae0), 0.21 + i * 0.07, 0.1, -0.28 + k * 0.3, 0.006); box(b, 0.1, 0.02, 0.032, metal(0xd5dae0), 0.42 + k * 0.3, 0.1, -0.49 + i * 0.07, 0.006); }
  let z = 0.3; const pts = [[0.05, 0.1, z]]; for (let i = 0; i < 6; i++) { const x = 0.12 + i * 0.13; pts.push([x, 0.1, i % 2 ? 0.3 : 0.72], [x + 0.13, 0.1, i % 2 ? 0.3 : 0.72]); } for (let i = 0; i < pts.length - 1; i++) line(b, pts[i], pts[i + 1], metal(0xe4b13a), 0.022);
  box(b, 0.34, 0.2, 0.34, WHITE(), -0.42, 0.19, 0.55, 0.05); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) cyl(b, 0.025, 0.025, 0.01, DARK(), -0.51 + i * 0.09, 0.295, 0.46 + j * 0.09, 10);
  for (let i = 0; i < 6; i++) box(b, 0.11, 0.07, 0.07, matte(i % 2 ? 0x3a3f45 : 0xc9975a), -0.05 + 0.16 * (i % 3), 0.125, -0.8 + 0.14 * floor(i / 3), 0.012);
  for (const [a, c] of [[[0.42, -0.02], [0.05, 0.3]], [[0.17, -0.28], [-0.1, -0.22]], [[-0.42, 0.38], [0.2, -0.02]]]) line(b, [a[0], 0.095, a[1]], [c[0], 0.095, c[1]], metal(0xc9763d), 0.011);
  const top = grp(p, 0, 2.15, -0.45); top.rotation.x = -0.32;
  lathe(top, [[1.5, 0], [1.52, 0.12], [1.38, 0.38], [1.0, 0.58], [0.5, 0.68], [0, 0.72]], paint(0xf2f3f0, { roughness: 0.3, side: THREE.DoubleSide }), 0, 0, 0, 80);
  torus(top, 1.5, 0.045, GREEN(), 0, 0.03, 0).rotation.x = H; ball(top, 0, 0.71, 0, 0.42, 0.13, 0.42, lamp(0x37c27e)); torus(top, 0.44, 0.03, metal(), 0, 0.71, 0).rotation.x = H;
  return { cap: [1.2, 2.6, -0.4], dot: [0, 2.95, -0.55], battery: [-0.55, 0.5, -0.2], chip: [0.42, 0.45, -0.28], antenna: [0.55, 0.32, 0.55], element: [-0.42, 0.5, 0.55], base: [1.45, 0.25, 0.5] };
}
