// 중3-1 3단원: 빙하·빙산·해양 관측 장비, 물의 이용, 물 발자국 물건.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball, drop, beaker } from './parts-water.js';
import { N, cl, ss, mix, noise, fbm, land, tree, grass, reeds, boulder, pebble, house } from './parts-land.js';
import { tr, od, hush, hoop } from './parts-gas.js';
import { art } from './parts-m22-u04.js';
import { nets, crag } from './parts-m31-u03-open.js';
import { C, cv, puffCloud, duck } from './parts-m31-u03.js';
const { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal, glass } = P;
const { sin, cos, PI, sqrt, abs, min, max, pow, hypot, atan2, exp } = Math, H = PI / 2;
const rnd = i => seed(i * 1.7 + 0.31);
const RIV = 0x3f8f86;

// ── 잘라 본 바닷속: 뒤 물벽, 물 위 겉면, 앞 물빛
export function seaBlock(p, { w = 11, h = 6, d = 3, bed = false } = {}) {
  const face = (a0, a1, c0, c1) => cv(600, 600, g => { const gr = g.createLinearGradient(0, 0, 0, 600); gr.addColorStop(0, `rgba(${c0},${a0})`); gr.addColorStop(1, `rgba(${c1},${a1})`); g.fillStyle = gr; g.fillRect(0, 0, 600, 600); });
  const hb = h + d * 0.121;
  art(p, face(0.92, 0.97, '110,200,214', '14,62,96'), w, hb, 0, -hb / 2, -d / 2);
  art(p, face(0.2, 0.34, '90,190,205', '10,60,100'), w, h, 0, -h / 2, d / 2);
  const g = new THREE.PlaneGeometry(w, d, 160, 50); g.rotateX(-H); const a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, 0.07 * sin(x * 2.3 + z * 1.1 + 2 * fbm(x * 0.4, z * 0.6)) + 0.04 * sin(x * 4.7 - z * 3.1) + 0.03 * fbm(x * 3, z * 3)); }
  g.computeVertexNormals(); const s = od(hush(mesh(p, g, new THREE.MeshPhysicalMaterial({ color: 0x3fa7bd, roughness: 0.08, transparent: true, opacity: 0.55, depthWrite: false, clearcoat: 1 }))), 5);
  const edge = N(161, i => { const x = -w / 2 + w * i / 160; return [x, 0.07 * sin(x * 2.3 + d / 2 * 1.1 + 2 * fbm(x * 0.4, d / 2 * 0.6)) + 0.04 * sin(x * 4.7 - d / 2 * 3.1) + 0.03 * fbm(x * 3, d / 2 * 3), d / 2]; });
  od(hush(tube(p, edge, 0.025, new THREE.MeshBasicMaterial({ color: 0xf2fcff }))), 9);
  if (bed) { const fg = new THREE.PlaneGeometry(w, d, 160, 50); fg.rotateX(-H); const b = fg.attributes.position; for (let i = 0; i < b.count; i++) b.setY(i, -h + 0.14 * fbm(b.getX(i) * 0.9, b.getZ(i) * 0.9)); fg.computeVertexNormals(); mesh(p, fg, matte(0xc9ad7d)); box(p, w, 0.5, d, matte(0x9c8259), 0, -h - 0.26, 0, 0.02); for (let i = 0; i < 40; i++) pebble(p, (rnd(i) - 0.5) * (w - 0.6), -h + 0.06, (rnd(i + 1) - 0.5) * (d - 0.4), 0.06 + 0.1 * rnd(i + 2), 0x9d9484); }
}
function tint(geo, above, below) {
  const a = geo.attributes.position, col = [], c = new THREE.Color();
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i); if (y > 0.05) c.set(above).multiplyScalar(0.93 + 0.11 * noise(x * 3, y * 3 + z * 3)); else c.set(below).lerp(new THREE.Color(0x2b7390), cl(-y / 8)).multiplyScalar(0.9 + 0.2 * noise(x * 2.2 + z, y * 2.2)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return geo;
}
export function iceberg(p) {
  seaBlock(p, { w: 11, h: 7.6, d: 4.4 });
  // 모난 얼음: 덩어리마다 여러 평면으로 깎아 낸 뒤 이어 붙인다
  const lumps = [[0.0, 0.0, 0, 2.0, 0.75, 1.3], [0.55, 0.55, -0.1, 0.85, 1.35, 0.8], [-0.95, 0.35, 0.2, 0.75, 0.95, 0.7], [0.0, -1.3, 0, 2.5, 1.7, 1.6], [1.4, -2.7, 0, 2.3, 1.6, 1.4], [-1.2, -3.1, 0.2, 2.5, 1.9, 1.6], [0.1, -4.4, 0, 2.6, 1.7, 1.5], [0.8, -5.6, 0, 1.4, 1.2, 1.0]];
  const cuts = lumps.map((l, i) => N(16, k => { const u = 1 - (k + 0.5) / 8, t = k * 2.39996 + i * 1.3, q = sqrt(1 - u * u); return [q * cos(t), u, q * sin(t), 0.74 + 0.3 * rnd(i * 31 + k)]; }));
  const f = (x, y, z) => { let d = 9; lumps.forEach(([cx, cy, cz, rx, ry, rz], i) => { const a = (x - cx) / rx, b = (y - cy) / ry, c = (z - cz) / rz; let e = (hypot(a, b, c) - 1.12); for (const [nx, ny, nz, o] of cuts[i]) e = max(e, a * nx + b * ny + c * nz - o); d = min(d, e * min(rx, ry, rz)); }); return d + 0.11 * fbm(x * 1.7 + y, z * 1.7 + y * 0.6) + 0.035 * fbm(x * 6, y * 6 + z * 6); };
  const geo = nets(f, [-4.4, -7.2, -2.2], [4.4, 2.4, 2.2], 0.085).toNonIndexed(); geo.computeVertexNormals();
  mesh(p, tint(geo, 0xf6fbff, 0xa8e0ea), matte(0xffffff, { vertexColors: true, roughness: 0.38, emissive: 0x1f4a57, emissiveIntensity: 0.22 }));
  return { above: [0.5, 1.35, 1.0], below: [0.6, -3.2, 1.9], waterline: [-4.5, 0, 2.2], tip: [0.5, 1.55, 0], bottom: [0.2, -6.4, 0] };
}

// ── 빙하: 산골짜기를 따라 흘러 바다에 닿는 얼음
export function glacier(p) {
  const cx = z => 0.9 * sin(z * 0.42 + 0.6), half = z => 1.55 + 0.35 * ss(-1, 2.2, z);
  const ice = z => 0.62 + 2.1 * ss(2.2, -5, z);
  const front = x => 1.75 + 0.22 * fbm(x * 3, 1);
  const h = (x, z) => {
    const u = abs(x - cx(z)) / half(z), ridge = 1 - abs(fbm(x * 0.55 + 3, z * 0.55)) * 1.6;
    const side = ss(0.9, 2.6, u), mount = side * (0.6 + 2.4 * ss(2.8, -3.5, z) + 1.4 * max(0, ridge)) * (0.75 + 0.5 * noise(x * 0.9, z * 0.9)) + side * 0.22 * fbm(x * 2.4, z * 2.4);
    const sea = z > front(x) ? -0.55 : 0;
    if (u < 1) return z > front(x) ? -0.55 : ice(z) + 0.22 * (1 - u * u) + 0.05 * fbm(x * 4, z * 4) + 0.1 * fbm(x * 2.2, z * 2.2) - 0.14 * pow(max(0, sin((z - 0.7 * u * u) * 7 + 9 * fbm(x * 0.9, z * 0.9))), 8) * ss(-0.1, 0.25, fbm(x * 2.6 + 4, z * 1.7));
    const base = z > front(x) ? mix(-0.55, mount, ss(1.0, 1.9, u)) : mix(ice(z), ice(z) * (1 - ss(1, 2, u)) + mount, ss(1, 1.25, u));
    return z > 2.4 && u < 1.5 ? sea - 0.1 : base;
  };
  land(p, { w: 13, d: 9, n: 430, base: -1.0, h, layers: [0x7b7068, 0x6a615b, 0x857a70], color: (x, z, y, sl) => {
    const u = abs(x - cx(z)) / half(z);
    if (u < 1.02 && z <= front(x) + 0.08) { if (sl > 2.5) return 0x8fd0e4; const xm = x - cx(z) + 0.2 * fbm(z * 0.9, 2), mor = abs(xm + 0.1) < 0.09 + 0.07 * fbm(x * 5, z * 5) || u > 0.9 + 0.1 * fbm(x * 4, z * 4); if (mor) return fbm(x * 9, z * 9) > 0 ? 0x9a928a : 0xb9b6b0; const crev = pow(max(0, sin((z - 0.7 * u * u) * 7 + 9 * fbm(x * 0.9, z * 0.9))), 8) * ss(-0.1, 0.25, fbm(x * 2.6 + 4, z * 1.7)); return crev > 0.25 ? 0x76bfd8 : (fbm(x * 2, z * 2) + 0.4 * fbm(x * 7, z * 7) > 0.08 ? 0xd6ecf5 : 0xf4fafd); }
    if (y > 2.6 + 0.6 * fbm(x * 2, z * 2) && sl < 2.4) return 0xf2f7fb;
    if (y < 0.05) return 0x6f6a5c;
    return sl > 1.5 ? (fbm(x * 3, y * 4) > 0 ? 0x766a61 : 0x8a7d70) : (y < 1.1 ? 0x7d8a5c : 0x8d8378);
  }, water: (x, z) => z > 1.4 ? 0.06 : -5, wcolor: () => C.sea });
  [[-0.2, 2.7, 0.42], [1.3, 3.3, 0.28], [-1.4, 3.5, 0.2], [0.6, 3.8, 0.13], [2.0, 2.5, 0.16]].forEach(([x, z, s], i) => { const g = crag([[0, 0, 0, 1, 0.55, 0.8], [0.3, 0.35, 0, 0.5, 0.5, 0.4]], { step: 0.08, amp: 0.3, sd: i * 3 + 1 }); const m = mesh(p, g, matte(0xf1faff, { roughness: 0.35, emissive: 0x2a5868, emissiveIntensity: 0.25 }), x, 0.12, z); m.scale.setScalar(s); });
  return { ice: [cx(-1.5), ice(-1.5) + 0.25, -1.5], front: [cx(1.6), 0.45, 1.75], mountain: [-4.6, 3.2, -3], sea: [-3.5, 0.1, 3.4], berg: [-0.2, 0.4, 2.7] };
}

// ── 해양 관측 부이, 뜨고 가라앉는 관측 장비, 관측선의 채수기
export function buoy(p) {
  seaBlock(p, { w: 8.6, h: 6.2, d: 3.4, bed: true });
  const y = paint(0xf2b91d), dk = paint(0x2f3640), st = metal(0xaab3bd);
  lathe(p, [[0, -0.55], [0.55, -0.52], [0.98, -0.25], [1.1, 0.05], [1.08, 0.3], [0.9, 0.46], [0, 0.5]], y, 0, 0.06, 0, 56);
  hoop(p, 0, 0.14, 0, 1.11, 0.06, dk);
  for (let i = 0; i < 3; i++) { const a = i / 3 * 2 * PI + 0.5; line(p, [cos(a) * 0.68, 0.52, sin(a) * 0.68], [cos(a) * 0.2, 2.1, sin(a) * 0.2], st, 0.035); const g = grp(p, cos(a) * 0.55, 1.2, sin(a) * 0.55); g.rotation.y = -a + H; const pn = grp(g, 0, 0, 0); pn.rotation.x = -0.35; box(pn, 0.62, 0.7, 0.05, dk, 0, 0, 0, 0.015); for (let k = 0; k < 9; k++) box(pn, 0.17, 0.2, 0.01, paint(0x24508c, { roughness: 0.15 }), -0.19 + (k % 3) * 0.19, -0.22 + Math.floor(k / 3) * 0.22, 0.031, 0.004); }
  cyl(p, 0.24, 0.24, 0.08, dk, 0, 2.12, 0); cyl(p, 0.035, 0.035, 0.7, st, 0, 2.45, 0, 12);
  ball(p, 0, 2.86, 0, 0.11, 0.13, 0.11, new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xffa31a, emissiveIntensity: 0.6 }));
  line(p, [-0.34, 2.55, 0], [0.34, 2.55, 0], st, 0.02); for (let i = 0; i < 3; i++) { const a = i / 3 * 2 * PI; line(p, [-0.34, 2.68, 0], [-0.34 + cos(a) * 0.17, 2.68, sin(a) * 0.17], st, 0.012); ball(p, -0.34 + cos(a) * 0.17, 2.68, sin(a) * 0.17, 0.055, 0.055, 0.055, dk); } line(p, [-0.34, 2.55, 0], [-0.34, 2.68, 0], st, 0.014);
  box(p, 0.16, 0.26, 0.16, paint(0xf4f6f8), 0.34, 2.68, 0, 0.04);
  tube(p, [[0, -0.5, 0], [0.12, -1.8, 0], [-0.08, -3.4, 0], [0.15, -5.0, 0], [0.9, -6.05, 0]], 0.028, matte(0x20262e));
  const at = {};
  [[0.05, -1.25], [0.06, -2.4], [-0.07, -3.55], [0.04, -4.65]].forEach(([x, yy], i) => { const g = grp(p, x, yy, 0); lathe(g, [[0, -0.26], [0.13, -0.24], [0.15, -0.16], [0.15, 0.18], [0.11, 0.26], [0, 0.27]], paint(0xe9edf1), 0, 0, 0, 32); for (const q of [-0.13, 0.13]) hoop(g, 0, q, 0, 0.155, 0.028, dk); cyl(g, 0.05, 0.05, 0.14, st, 0.19, 0.02, 0, 16).rotation.z = H; at['sensor' + (i + 1)] = [x, yy, 0.16]; });
  box(p, 0.9, 0.42, 0.9, matte(0x565c63), 0.95, -6.0, 0, 0.1); torus(p, 0.14, 0.04, st, 0.9, -5.72, 0);
  return { ...at, float: [0, 0.3, 1.1], mast: [0, 2.86, 0], surface: [-3.6, 0, 1.7], anchor: [0.95, -5.9, 0.5], bed: [-3, -6.2, 1.7] };
}
export function argo(p) {
  seaBlock(p, { w: 6, h: 7, d: 2.6 });
  const g = grp(p, 0, -3.1, 0), st = metal(0xaab3bd), dk = matte(0x23282f);
  lathe(g, [[0, -1.55], [0.2, -1.5], [0.24, -1.25], [0.2, -1.15], [0.38, -1.05], [0.42, -0.9], [0.42, 1.1], [0.36, 1.28], [0.14, 1.36], [0, 1.37]], paint(0xf2b91d), 0, 0, 0, 48);
  for (const yy of [-0.85, 0.3, 1.02]) hoop(g, 0, yy, 0, 0.43, 0.04, dk);
  torus(g, 0.62, 0.05, dk, 0, -0.35, 0).rotation.x = H; for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; line(g, [cos(a) * 0.42, -0.35, sin(a) * 0.42], [cos(a) * 0.62, -0.35, sin(a) * 0.62], dk, 0.03); }
  cyl(g, 0.16, 0.16, 0.34, paint(0xe9edf1), 0.08, 1.52, 0, 24); cyl(g, 0.06, 0.06, 0.22, st, 0.08, 1.78, 0, 12); cyl(g, 0.022, 0.022, 0.9, dk, -0.14, 1.78, 0, 8);
  for (const [x, yy, s] of [[0.5, -3.0, 0.05], [0.62, -2.6, 0.035], [0.46, -2.1, 0.06], [0.7, -1.5, 0.045], [0.4, -0.9, 0.03]]) od(hush(ball(p, x, yy, 0.3, s, s, s, tr(0xdff8ff, 0.6))), 8);
  return { float: [0, -3.1, 0.45], antenna: [-0.14, -0.9, 0], surface: [-2.6, 0, 1.3] };
}
export function boatHull(g, { x0 = -2.6, len = 5.4, beam = 0.85, bands }) {
  for (const [y0, y1, col] of bands) {
    const nu = 60, nv = 8, pos = [], ix = [];
    for (const side of [1, -1]) { const base = pos.length / 3; for (let i = 0; i <= nu; i++) { const u = i / nu, xx = x0 + len * u; for (let j = 0; j <= nv; j++) { const yy = y0 + (y1 - y0) * j / nv, t = (yy + 0.3) / 1.4; const w = beam * pow(max(0, 1 - pow(max(0, (u - 0.55) / 0.45), 2)), 0.7) * (u < 0.12 ? 0.85 + u * 1.25 : 1) * (0.5 + 0.5 * pow(max(0, min(1, t)), 0.45)); pos.push(xx + max(0, u - 0.8) * t * 0.9, yy + 0.35 * pow(max(0, u - 0.6) / 0.4, 2) * max(0, t), side * w); } }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = base + i * (nv + 1) + j, b = a + nv + 1; side > 0 ? ix.push(a, b, a + 1, b, b + 1, a + 1) : ix.push(a, a + 1, b, b, a + 1, b + 1); } }
    const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gm.setIndex(ix); gm.computeVertexNormals(); mesh(g, gm, paint(col, { side: THREE.DoubleSide }));
  }
}
export function ctd(p) {
  seaBlock(p, { w: 11, h: 6.4, d: 3.4 });
  const g = grp(p, -1.6, 0.05, 0), st = metal(0xb7bfc8), wh = paint(0xf4f4ef);
  boatHull(g, { x0: -2.8, len: 5.6, beam: 0.9, bands: [[-0.35, 0.18, 0xb8392f], [0.18, 0.28, 0xf4f4ef], [0.28, 0.82, 0x23435f]] });
  box(g, 4.6, 0.06, 1.55, matte(0x8d9aa3), -0.4, 0.78, 0, 0.02);
  box(g, 1.9, 0.62, 1.2, wh, -0.3, 1.12, 0, 0.08); box(g, 1.3, 0.55, 1.0, wh, -0.25, 1.7, 0, 0.1);
  for (let i = 0; i < 5; i++) { box(g, 0.2, 0.2, 0.02, paint(0x35566e, { roughness: 0.1 }), -0.95 + i * 0.32, 1.18, 0.61, 0.01); if (i < 4) box(g, 0.22, 0.22, 0.02, paint(0x35566e, { roughness: 0.1 }), -0.72 + i * 0.3, 1.74, 0.51, 0.01); }
  cyl(g, 0.03, 0.04, 1.3, st, -0.45, 2.6, 0, 12); line(g, [-0.8, 2.85, 0], [-0.1, 2.85, 0], st, 0.02); ball(g, -0.45, 3.3, 0, 0.12, 0.12, 0.12, wh); cyl(g, 0.16, 0.2, 0.55, paint(0xb8392f), -1.5, 1.95, 0, 24);
  for (const k of [-1, 1]) { line(g, [-2.6, 1.05, 0.72 * k], [1.6, 1.05, 0.72 * k], st, 0.016); for (let i = 0; i < 12; i++) line(g, [-2.6 + i * 0.38, 0.8, 0.72 * k], [-2.6 + i * 0.38, 1.05, 0.72 * k], st, 0.012); }
  // 뱃고물 쪽 ㅅ자 기중기와 줄
  for (const k of [-1, 1]) line(g, [1.9, 0.8, 0.5 * k], [3.5, 2.3, 0.28 * k], paint(0xf2b91d), 0.06);
  line(g, [3.5, 2.3, -0.28], [3.5, 2.3, 0.28], paint(0xf2b91d), 0.06); torus(g, 0.1, 0.03, st, 3.5, 2.18, 0);
  line(p, [1.9, 2.15, 0], [1.9, -3.05, 0], matte(0x23282f), 0.018);
  const r = grp(p, 1.9, -3.8, 0);
  for (const yy of [-0.72, 0.68]) hoop(r, 0, yy, 0, 0.66, 0.035, st);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI; line(r, [cos(a) * 0.66, -0.72, sin(a) * 0.66], [cos(a) * 0.66, 0.68, sin(a) * 0.66], st, 0.022); line(r, [cos(a) * 0.66, 0.68, sin(a) * 0.66], [0, 0.9, 0], st, 0.018); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + 0.2; const x = cos(a) * 0.45, z = sin(a) * 0.45; cyl(r, 0.13, 0.13, 0.86, paint(0xc9cfd6), x, 0.08, z, 24); for (const q of [-0.39, 0.55]) cyl(r, 0.14, 0.14, 0.07, matte(0x2a3038), x, q, z, 24); }
  cyl(r, 0.2, 0.2, 0.4, paint(0x3f6f9f), 0, -0.55, 0, 24);
  return { ship: [-1.9, 2.0, 0.6], crane: [1.9, 2.35, 0], sampler: [1.9, -3.8, 0.7], cable: [1.9, -1.6, 0], surface: [-4.8, 0, 1.7] };
}

// ── 물의 이용
export function farm(p) {
  const channel = x => x > 3.4 && x < 4.6;
  const h = (x, z) => channel(x) ? -0.05 : (abs(x - 3.25) < 0.16 || abs(x - 4.75) < 0.16 || abs(z - 0.1) < 0.14 && x < 3.3 || z > 3.2 && x < 3.3 || z < -2.9 && x < 3.3 || x < -5.8) ? 0.42 : x < 3.3 ? 0.12 : 0.4;
  land(p, { w: 12.4, d: 7.2, n: 310, base: -0.8, h, color: (x, z, y) => y > 0.3 ? (fbm(x * 3, z * 3) > 0 ? 0x86ad4c : 0x9a8354) : 0x6f5a3c, water: (x, z) => channel(x) ? 0.26 : x < 3.2 && x > -5.7 && z < 3.1 && z > -2.8 ? 0.22 : -5, wcolor: (x) => channel(x) ? RIV : 0x8fae8c });
  const geo = new THREE.PlaneGeometry(1, 1, 1, 4), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const t = a.getY(i) + 0.5; a.setXYZ(i, a.getX(i) * 0.07 * (1 - t * 0.9), t, 0.4 * t * t); }
  geo.computeVertexNormals();
  const spots = []; for (let x = -5.35; x < 3.0; x += 0.5) for (let z = -2.55; z < 3.0; z += 0.48) if (abs(z - 0.1) > 0.35) spots.push([x + 0.06 * (rnd(x * 9 + z) - 0.5), z]);
  const im = new THREE.InstancedMesh(geo, matte(0xffffff, { side: THREE.DoubleSide }), spots.length * 14), o = new THREE.Object3D(), c = new THREE.Color(); let k = 0;
  spots.forEach(([x, z], s) => { for (let i = 0; i < 14; i++) { o.position.set(x + (rnd(s * 14 + i) - 0.5) * 0.1, 0.12, z + (rnd(s * 17 + i) - 0.5) * 0.1); o.rotation.set(0, i / 14 * 2 * PI + rnd(s + i), 0); o.scale.set(1, 0.34 + 0.24 * rnd(s * 3 + i), 0.55 + 0.6 * rnd(i + s * 5)); o.updateMatrix(); im.setMatrixAt(k, o.matrix); c.set([0x6fae3c, 0x8cc24a, 0x5a9a35][(s + i) % 3]); im.setColorAt(k++, c); } });
  p.add(im);
  // 물꼬(수문)
  for (const z of [-0.7, -0.1]) box(p, 0.16, 0.85, 0.12, matte(0xaaa59c), 3.3, 0.55, z, 0.02);
  box(p, 0.1, 0.4, 0.5, matte(0xa8723f), 3.3, 0.62, -0.4, 0.02); cyl(p, 0.03, 0.03, 0.7, metal(), 3.3, 1.05, -0.4, 8); torus(p, 0.14, 0.03, paint(0xb8392f), 3.3, 1.4, -0.4).rotation.x = H;
  box(p, 0.5, 0.06, 0.4, tr(0x8fd4c4, 0.75), 3.3, 0.28, -0.4, 0.01);
  house(p, 5.5, 0.4, -2.0, 1.0, { turn: -0.4, style: 'flat', roof: 0x3f7fb0 }); tree(p, 5.7, 0.4, 0.3, 0.9, 0); tree(p, 5.3, 0.4, 2.2, 0.75, 0); tree(p, -6.0, 0.4, -3.2, 0.8, 1);
  grass(p, [-6.1, 6.1, -3.5, 3.5], { n: 1700, size: 0.11, h: () => 0.4, skip: (x, z) => h(x, z) < 0.3 });
  return { paddy: [-2.5, 0.35, 1.2], channel: [4.0, 0.3, 1.8], gate: [3.3, 1.45, -0.4], house: [5.5, 1.4, -2] };
}
export function factory(p) {
  land(p, { w: 12.4, d: 7, n: 200, base: -0.6, h: () => 0, color: (x, z) => abs(z - 2.5) < 0.55 ? 0x7d8288 : abs(x) < 6 && abs(z) < 2 ? 0xbdb9b0 : 0x8fb45a });
  const wall = paint(0xe9e2d2, { roughness: 0.7, clearcoat: 0 }), roof = paint(0x5b6b7a), win = paint(0x6fa6c4, { roughness: 0.1 });
  box(p, 4.8, 1.7, 2.4, wall, -2.4, 0.85, -0.6, 0.04);
  for (let i = 0; i < 4; i++) { const x0 = -4.8 + i * 1.2; const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(1.2, 0); s.lineTo(0, 0.72); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 2.4, bevelEnabled: false }); mesh(p, g, roof, x0, 1.7, -1.8); box(p, 0.04, 0.5, 2.0, win, x0 - 0.0, 2.0, -0.6, 0.005); }
  for (let i = 0; i < 7; i++) { const x = -4.4 + i * 0.66; box(p, 0.4, 0.45, 0.03, win, x, 1.05, 0.61, 0.01); box(p, 0.03, 0.45, 0.02, wall, x, 1.05, 0.63, 0.005); }
  box(p, 0.7, 0.75, 0.04, matte(0x7a5638), -0.55, 0.38, 0.61, 0.01);
  for (const [x, z, hh] of [[-4.6, -2.4, 3.9], [-3.6, -2.5, 3.3]]) { lathe(p, [[0.3, 0], [0.23, hh], [0.27, hh + 0.06], [0.2, hh + 0.08], [0.18, hh - 0.1]], paint(0xb4553c), x, 0, z, 32); for (const q of [0.78, 0.9]) hoop(p, x, hh * q, z, 0.3 - 0.07 * q + 0.01, 0.03, paint(0xf4f1ea)); }
  lathe(p, [[1.35, 0], [1.02, 0.9], [0.82, 1.9], [0.8, 2.3], [0.92, 3.0], [0.86, 3.02], [0.74, 2.3], [0.76, 1.9]], paint(0xd8d4cc, { roughness: 0.75, clearcoat: 0, side: THREE.DoubleSide }), 2.2, 0, -1.1, 72);
  puffCloud(p, 2.25, 3.55, -1.1, 0.75, 3); puffCloud(p, 2.85, 4.35, -1.15, 0.95, 8);
  for (const x of [4.35, 5.35]) { lathe(p, [[0, 0], [0.45, 0], [0.45, 1.25], [0.34, 1.42], [0, 1.5]], paint(0x9fc3d6), x, 0, -0.2, 40); for (const q of [0.35, 0.95]) hoop(p, x, q, -0.2, 0.46, 0.025, metal(0x7b848d)); }
  const pm = metal(0x9aa5b1);
  tube(p, [[0.05, 0.9, 0.2], [0.8, 0.9, 0.4], [1.3, 0.45, 0.2], [1.5, 0.3, -0.4]], 0.11, pm);
  tube(p, [[3.4, 0.3, -0.7], [3.9, 0.35, 0.1], [4.35, 0.3, 0.25]], 0.09, pm); tube(p, [[4.35, 0.25, 0.3], [4.85, 0.25, 0.75], [5.35, 0.25, 0.3]], 0.09, pm);
  torus(p, 0.17, 0.035, paint(0xb8392f), 0.8, 1.14, 0.4).rotation.x = H; line(p, [0.8, 0.9, 0.4], [0.8, 1.14, 0.4], pm, 0.025);
  for (let i = 0; i < 9; i++) box(p, 0.5, 0.012, 0.06, matte(0xf2f0e8), -5.4 + i * 1.35, 0.012, 2.5, 0.003);
  tree(p, 5.5, 0, 1.4, 0.75, 0); tree(p, -5.6, 0, 1.3, 0.8, 0); tree(p, 4.0, 0, -2.6, 0.95, 1); tree(p, 0.2, 0, -2.6, 0.9, 1);
  grass(p, [-6, 6, -3.3, 3.3], { n: 1200, size: 0.1, h: () => 0, skip: (x, z) => abs(z - 2.5) < 0.62 || abs(z) < 2.05 });
  return { factory: [-2.4, 2.0, 0.6], tower: [2.2, 2.6, -0.3], tank: [4.85, 1.5, -0.2], pipe: [1.3, 0.55, 0.3] };
}
export function dam(p) {
  const zd = x => 0.85 * pow(x / 4, 2) - 0.6, gorge = x => ss(2.6, 4.6, abs(x));
  const h = (x, z) => { const s = gorge(x), m = s * (2.7 + 1.1 * fbm(x * 0.6, z * 0.6) + 0.35 * fbm(x * 2, z * 2)); const bed = z < zd(x) ? 0.25 : abs(x + 0.35 * sin(z * 1.3)) < 1.25 ? -0.15 : 0.32; return max(mix(bed, 3.2, ss(2.2, 4.8, abs(x))), m + (s > 0.99 ? 0 : 0)) ; };
  land(p, { w: 11.5, d: 8.4, n: 280, base: -0.8, h, color: (x, z, y, sl) => y < 0.3 ? 0x8d8272 : sl > 1.7 ? (fbm(x * 3, y * 3) > 0 ? 0x8a7a68 : 0x776a5c) : (fbm(x * 2.5, z * 2.5) > 0 ? 0x5e8a44 : 0x6f9c4c), water: (x, z) => z < zd(x) - 0.12 ? 2.25 : z > zd(x) + 0.5 ? 0.2 : -5, wcolor: () => RIV });
  const con = matte(0xcfcac0, { roughness: 0.85 }), conD = matte(0xb1aca2);
  for (let i = 0; i < 46; i++) { const x = -3.55 + 7.1 * i / 45, z = zd(x), a = atan2(1.7 * x / 16, 1); const g = grp(p, x, 0, z); g.rotation.y = -a; const s = new THREE.Shape(); s.moveTo(-0.14, -0.2); s.lineTo(0.75, -0.2); s.lineTo(0.2, 2.62); s.lineTo(-0.14, 2.62); s.closePath(); const q = mesh(g, new THREE.ExtrudeGeometry(s, { depth: 0.17, bevelEnabled: false }), i % 6 === 0 ? conD : con, 0.085, 0, 0); q.rotation.y = -H; box(g, 0.17, 0.09, 0.56, conD, 0, 2.66, 0.02, 0.005); if (i % 2 === 0) box(g, 0.05, 0.24, 0.05, conD, 0, 2.83, 0.24, 0.005); }
  line(p, ...[[-3.55, 2.96, zd(-3.55) + 0.24], [-1.8, 2.96, zd(-1.8) + 0.24]], conD, 0.02);
  const rail = N(40, i => { const x = -3.55 + 7.1 * i / 39; return [x, 2.96, zd(x) + 0.25]; }); tube(p, rail, 0.025, metal(0x8a929b));
  // 수문과 쏟아지는 물
  for (const x of [-0.55, 0.55]) { box(p, 0.7, 0.5, 0.12, matte(0x3f5566), x, 2.25, zd(x) + 0.34, 0.02);
    for (let i = 0; i < 34; i++) { const u = x - 0.3 + 0.6 * rnd(i + x * 40), z0 = zd(x) + 0.42; od(hush(tube(p, [[u, 2.05, z0], [u, 1.55, z0 + 0.24], [u + (rnd(i) - 0.5) * 0.06, 0.95, z0 + 0.5], [u + (rnd(i + 3) - 0.5) * 0.12, 0.22, z0 + 0.82]], 0.018 + 0.016 * rnd(i + 1), tr(0xe8fbff, 0.75))), 6); }
    for (let i = 0; i < 40; i++) ball(p, x + (rnd(i + 50 + x * 9) - 0.5) * 0.95, 0.24 + 0.12 * rnd(i + 2), zd(x) + 1.25 + (rnd(i + 70) - 0.5) * 0.45, 0.07, 0.055, 0.07, matte(0xf4fcff)); }
  for (const x of [-1.05, 0, 1.05]) box(p, 0.18, 2.75, 0.5, conD, x, 1.4, zd(x) + 0.27, 0.02).rotation.x = -0.12;
  for (let i = 0; i < 90; i++) { const x = (i % 2 ? 1 : -1) * (3.5 + 2.2 * rnd(i)), z = -4 + 8 * rnd(i + 9); const y = h(x, z); if (y > 1.2) tree(p, x, y - 0.08, z, 0.34 + 0.22 * rnd(i + 3), i % 3 ? 1 : 0); }
  house(p, 1.9, 0.32, 2.9, 0.55, { turn: -0.5, style: 'flat', roof: 0x3f7fb0 });
  return { reservoir: [0, 2.3, -2.6], dam: [-2.0, 2.0, zd(-2) + 0.6], spill: [0.55, 1.1, zd(0.55) + 0.9], river: [0.2, 0.25, 3.0], mountain: [-4.6, 3.2, -1] };
}
export function cityRiver(p) {
  const mid = z => 0.8 * sin(z * 0.6), rv = (x, z) => abs(x - mid(z)) < 1.7;
  const h = (x, z) => { const u = abs(x - mid(z)); return u < 1.5 ? -0.35 : u < 2.1 ? mix(-0.35, 0.45, ss(1.5, 2.1, u)) : 0.45; };
  land(p, { w: 12, d: 8, n: 260, base: -0.9, h, color: (x, z, y) => { const u = abs(x - mid(z)); return u > 2.45 && u < 3.05 ? 0xd8c9a6 : y < 0.2 ? 0x8d8a6c : 0x86b252; }, water: (x, z) => rv(x, z) ? 0.16 : -5, wcolor: () => RIV });
  // 무지개다리
  const bz = 0.4, bx = mid(bz), deck = x => 0.55 + 0.75 * cos((x - bx) / 2.6 * H);
  for (let i = 0; i <= 30; i++) { const x = bx - 2.4 + i * 0.16; const b = box(p, 0.15, 0.1, 1.15, matte(i % 2 ? 0xc99a63 : 0xbd8d57), x, deck(x), bz, 0.015); b.rotation.z = atan2(deck(x + 0.05) - deck(x - 0.05), 0.1); }
  for (const k of [-1, 1]) { tube(p, N(20, i => { const x = bx - 2.4 + i * 4.8 / 19; return [x, deck(x) + 0.55, bz + 0.55 * k]; }), 0.045, paint(0xb4512e)); for (let i = 0; i <= 8; i++) { const x = bx - 2.4 + i * 0.6; line(p, [x, deck(x), bz + 0.55 * k], [x, deck(x) + 0.55, bz + 0.55 * k], paint(0xb4512e), 0.035); } tube(p, N(20, i => { const x = bx - 1.9 + i * 3.8 / 19; return [x, deck(x) - 0.14, bz + 0.45 * k]; }), 0.07, matte(0x8a5a30)); }
  for (let i = 0; i < 22; i++) { const z = -3.7 + 7.4 * rnd(i), k = i % 2 ? 1 : -1, x = mid(z) + k * (1.55 + 0.2 * rnd(i + 1)); if (abs(z - bz) > 0.9) reeds(p, x, 0.05, z, 0.55); }
  for (let i = 0; i < 24; i++) { const z = -3.8 + 7.6 * rnd(i + 30), x = mid(z) + (i % 2 ? 1 : -1) * (1.55 + 0.35 * rnd(i + 31)); pebble(p, x, h(x, z) + 0.05, z, 0.1 + 0.08 * rnd(i + 32)); }
  for (const [x, z, s, k] of [[-4.6, -2.6, 1.1, 0], [-3.6, 2.2, 0.85, 0], [-5.2, 0.6, 0.9, 1], [4.2, -2.4, 1.0, 0], [5.1, 1.0, 1.15, 0], [3.8, 2.9, 0.75, 1], [-4.2, -0.9, 0.6, 0]]) tree(p, x, 0.43, z, s, k);
  for (const [x, z] of [[-3.4, -1.9], [3.9, -0.4]]) { const g = grp(p, x, 0.45, z); g.rotation.y = x > 0 ? -H : H; for (const dz of [-0.08, 0.1]) box(g, 1.0, 0.07, 0.14, matte(0xa8723f), 0, 0.32, dz, 0.015); box(g, 1.0, 0.14, 0.06, matte(0xa8723f), 0, 0.58, -0.18, 0.015); for (const a of [-0.42, 0.42]) { box(g, 0.07, 0.32, 0.34, matte(0x3a3f47), a, 0.16, 0, 0.01); line(g, [a, 0.3, -0.14], [a, 0.64, -0.2], matte(0x3a3f47), 0.025); } }
  grass(p, [-5.9, 5.9, -3.9, 3.9], { n: 3000, size: 0.12, h: () => 0.45, skip: (x, z) => { const u = abs(x - mid(z)); return u < 2.1 || u > 2.4 && u < 3.1; } });
  return { river: [mid(2.5), 0.2, 2.5], bridge: [bx, 1.5, bz], path: [mid(2.8) + 2.75, 0.5, 2.8], reeds: [mid(-2) - 1.6, 0.7, -2] };
}
export function kitchen(p) {
  const wood = matte(0xd9a766), woodD = matte(0xa8723f), st = metal(0xc6cdd4, { roughness: 0.3 }), tile = cv(900, 420, g => { g.fillStyle = '#d9e8ea'; g.fillRect(0, 0, 900, 420); for (let i = 0; i < 15; i++) for (let j = 0; j < 7; j++) { g.fillStyle = ['#eef6f6', '#e6f1f2', '#f4f9f8'][(i * 3 + j) % 3]; g.fillRect(i * 60 + 3, j * 60 + 3, 54, 54); } });
  art(p, tile, 9, 4.2, 0, 3.6, -1.35);
  // 개수대 장: 위가 열린 통
  box(p, 5.6, 1.75, 2.2, wood, -1.6, 0.88, 0, 0.05);
  for (let i = 0; i < 3; i++) { box(p, 1.66, 1.35, 0.05, woodD, -3.4 + i * 1.8, 0.82, 1.12, 0.03); box(p, 1.46, 1.15, 0.05, wood, -3.4 + i * 1.8, 0.82, 1.14, 0.03); ball(p, -2.85 + i * 1.8, 0.95, 1.2, 0.07, 0.07, 0.07, metal(0x8a929b)); }
  for (const [w, d, x, z] of [[1.5, 2.3, -3.7, 0], [1.5, 2.3, 0.5, 0], [2.7, 0.45, -1.6, -0.92], [2.7, 0.45, -1.6, 0.92]]) box(p, w, 0.16, d, matte(0x8f9aa3, { roughness: 0.45 }), x, 2.14, z, 0.03);
  for (const [w, h, d, x, y, z] of [[2.7, 0.06, 1.4, -1.6, 1.8, 0], [0.06, 0.42, 1.4, -2.93, 2.02, 0], [0.06, 0.42, 1.4, -0.27, 2.02, 0], [2.7, 0.42, 0.06, -1.6, 2.02, -0.68], [2.7, 0.42, 0.06, -1.6, 2.02, 0.68]]) box(p, w, h, d, st, x, y, z, 0.015);
  od(hush(box(p, 2.6, 0.22, 1.3, tr(0x8fd0ea, 0.6), -1.6, 1.95, 0, 0.01)), 3);
  tube(p, [[-1.6, 2.2, -0.95], [-1.6, 3.15, -0.95], [-1.6, 3.4, -0.7], [-1.6, 3.35, -0.3], [-1.6, 3.15, -0.2]], 0.085, st); cyl(p, 0.17, 0.2, 0.14, st, -1.6, 2.28, -0.95, 24); line(p, [-1.6, 3.0, -0.95], [-1.2, 3.12, -0.95], st, 0.045); ball(p, -1.18, 3.13, -0.95, 0.07, 0.07, 0.07, paint(0x3f7fb0));
  od(hush(cyl(p, 0.05, 0.075, 1.12, tr(0xbfe8fa, 0.75), -1.6, 2.58, -0.2, 16)), 5);
  for (let i = 0; i < 14; i++) drop(p, -1.6 + (rnd(i) - 0.5) * 0.5, 2.08 + 0.2 * rnd(i + 1), -0.2 + (rnd(i + 2) - 0.5) * 0.4, 0.035);
  // 씻는 채소, 컵, 접시
  ball(p, -2.25, 2.04, 0.15, 0.25, 0.23, 0.25, matte(0xd63b2c)); cyl(p, 0.02, 0.02, 0.12, matte(0x3f6f2f), -2.25, 2.3, 0.15, 8); const cu = tube(p, [[-1.05, 2.05, 0.3], [-0.75, 2.12, 0.1], [-0.45, 2.1, -0.05]], 0.13, matte(0x4f8f3a)); ball(p, -1.05, 2.05, 0.3, 0.13, 0.13, 0.13, matte(0x4f8f3a)); ball(p, -0.45, 2.1, -0.05, 0.13, 0.13, 0.13, matte(0x4f8f3a));
  lathe(p, [[0, 0], [0.24, 0], [0.3, 0.6], [0.27, 0.62], [0.22, 0.06], [0, 0.06]], glass(0xcfe9f5, 0.4), 0.3, 2.22, 0.4, 40); od(cyl(p, 0.24, 0.215, 0.36, tr(0x8fd0ea, 0.65), 0.3, 2.47, 0.4), 2);
  for (let i = 0; i < 4; i++) { const q = lathe(p, [[0, 0], [0.34, 0.0], [0.56, 0.1], [0.58, 0.13], [0.33, 0.05], [0, 0.04]], paint(i % 2 ? 0xf7f4ec : 0xe3eef5), -3.75 + i * 0.22, 2.78, -0.2, 40); q.rotation.z = -1.3; }
  box(p, 1.2, 0.08, 0.9, woodD, -3.42, 2.26, -0.2, 0.02);
  // 세탁기
  const w = paint(0xf4f5f3); box(p, 2.2, 2.45, 2.1, w, 2.75, 1.23, 0, 0.14); box(p, 2.0, 0.36, 0.05, paint(0xd7dde2), 2.75, 2.2, 1.06, 0.02); cyl(p, 0.13, 0.13, 0.12, metal(), 3.4, 2.2, 1.12, 32).rotation.x = H; for (let i = 0; i < 3; i++) box(p, 0.17, 0.09, 0.04, paint(0x3f7fb0), 2.05 + i * 0.25, 2.2, 1.1, 0.02);
  torus(p, 0.68, 0.1, metal(0xb9c0c8), 2.75, 1.08, 1.07); od(cyl(p, 0.6, 0.6, 0.06, tr(0x8fc6e0, 0.5), 2.75, 1.08, 1.09, 48), 4).rotation.x = H;
  cyl(p, 0.59, 0.59, 0.02, matte(0x4a5561), 2.75, 1.08, 1.055, 48).rotation.x = H;
  [[0xd9574a, -0.18, -0.14], [0x3f7fb0, 0.2, -0.2], [0xf2c14e, 0.02, -0.3], [0x6aa25a, -0.3, 0.06]].forEach(([c, dx, dy]) => ball(p, 2.75 + dx, 1.08 + dy, 1.07, 0.24, 0.16, 0.03, matte(c)));
  for (let i = 0; i < 26; i++) od(hush(ball(p, 2.3 + 0.9 * rnd(i), 0.85 + 0.25 * rnd(i + 1), 1.13, 0.04 + 0.04 * rnd(i + 2), 0.04, 0.02, tr(0xffffff, 0.8))), 6);
  box(p, 9.4, 0.3, 3.4, matte(0xc79a64), 0, -0.16, 0.2, 0.04);
  return { sink: [-1.6, 2.2, 0.7], faucet: [-1.6, 3.4, -0.6], washer: [2.75, 2.45, 1.0], cup: [0.3, 2.85, 0.4] };
}

// ── 물 발자국 물건
const plate = (p, x, y, z, r, c = 0xf7f4ec) => lathe(p, [[0, 0], [r * 0.6, 0], [r * 0.75, 0.05], [r, 0.16], [r * 1.02, 0.2], [r * 0.95, 0.19], [r * 0.72, 0.09], [0, 0.08]], paint(c, { side: THREE.DoubleSide }), x, y, z, 64);
export function coffee(p) {
  plate(p, 0, 0, 0, 1.75);
  const m = paint(0xf4f1ea, { side: THREE.DoubleSide });
  lathe(p, [[0, 0.1], [0.55, 0.1], [0.62, 0.16], [0.92, 0.7], [1.0, 1.55], [0.97, 1.6], [0.9, 1.55], [0.84, 0.75], [0.55, 0.28], [0, 0.26]], m, 0, 0, 0, 72);
  torus(p, 0.36, 0.095, m, 1.12, 0.95, 0);
  cyl(p, 0.89, 0.88, 0.05, paint(0x5a3018, { roughness: 0.15 }), 0, 1.4, 0, 56);
  hoop(p, 0, 1.43, 0, 0.82, 0.035, matte(0xb98553));
  for (let k = 0; k < 3; k++) hush(tube(p, N(10, i => [-0.35 + k * 0.35 + 0.14 * sin(i * 0.9 + k * 2), 1.75 + i * 0.16, 0]), 0.032, tr(0xbfc9d2, 0.45)));
  lathe(p, [[0, 0], [0.03, 0.02], [0.05, 0.9], [0.04, 1.2], [0, 1.25]], metal(0xc6cdd4), -1.0, 0.2, 0.9, 16).rotation.z = -1.45;
  ball(p, -0.98, 0.21, 0.9, 0.2, 0.05, 0.14, metal(0xc6cdd4));
  for (let i = 0; i < 16; i++) { const g = grp(p, (i < 9 ? -2.6 : 2.3) + (rnd(i) - 0.5) * 1.1, 0.11, 0.9 + (rnd(i + 1) - 0.5) * 1.3); g.rotation.y = rnd(i + 2) * 6; ball(g, 0, 0, 0, 0.2, 0.11, 0.14, paint(0x5b341c, { roughness: 0.45 })); tube(g, N(9, k => { const x = -0.18 + k * 0.045; return [x, 0.11 * sqrt(1 - (x / 0.2) ** 2), 0]; }), 0.012, matte(0x2a1608)); }
  return { cup: [0, 1.6, 0.9], beans: [-2.6, 0.2, 0.9] };
}
export function bread(p) {
  box(p, 5.4, 0.22, 2.8, matte(0xd9a766), 0, -0.11, 0, 0.08); for (let i = 0; i < 22; i++) line(p, [-2.5 + rnd(i), 0.003, -1.3 + i * 0.12], [2.4 - rnd(i + 1), 0.003, -1.28 + i * 0.12], matte(0xb57f48), 0.007);
  const shape = k => { const s = new THREE.Shape(); s.moveTo(-0.62 * k, 0); s.lineTo(0.62 * k, 0); s.bezierCurveTo(0.66 * k, 0.4 * k, 0.62 * k, 0.65 * k, 0.72 * k, 0.82 * k); s.bezierCurveTo(0.85 * k, 1.22 * k, 0.3 * k, 1.38 * k, 0, 1.3 * k); s.bezierCurveTo(-0.3 * k, 1.38 * k, -0.85 * k, 1.22 * k, -0.72 * k, 0.82 * k); s.bezierCurveTo(-0.62 * k, 0.65 * k, -0.66 * k, 0.4 * k, -0.62 * k, 0); return s; };
  const crust = matte(0xb8732f, { roughness: 0.65 }), crumbTex = cv(256, 256, g => { g.fillStyle = '#f6e3b6'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 520; i++) { g.fillStyle = rnd(i) < 0.5 ? '#e7cd94' : '#fdf0cc'; g.beginPath(); g.ellipse(256 * rnd(i + 1), 256 * rnd(i + 2), 1 + 4 * rnd(i + 3) ** 3, 1 + 3 * rnd(i + 4) ** 3, rnd(i) * 3, 0, 2 * PI); g.fill(); } });
  const t = new THREE.CanvasTexture(crumbTex); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.7, 0.7); const crumb = matte(0xffffff, { map: t });
  const slice = (x, y, z, d, rot) => { const g = grp(p, x, y, z); g.rotation.set(...rot); mesh(g, new THREE.ExtrudeGeometry(shape(1), { depth: d, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.05, bevelSegments: 4, curveSegments: 40 }), crust, 0, 0, 0); for (const zz of [-0.042, d + 0.042]) { const f = mesh(g, new THREE.ShapeGeometry(shape(0.9), 40), crumb, 0, 0.065, zz); if (zz < 0) f.rotation.y = PI; } };
  slice(-1.1, 0.06, -0.3, 1.5, [0, -1.15, 0]);
  slice(0.55, 0.06, 0.1, 0.16, [0, -0.6, 0]); slice(1.15, 0.06, 0.55, 0.16, [-0.55, -0.35, 0]);
  for (let k = 0; k < 4; k++) { const g = grp(p, 0.2 + k * 0.25, 0.08 + k * 0.02, -1.05 + k * 0.05); g.rotation.y = -0.25 + k * 0.12; const straw = matte(0xd8ad4e); line(g, [0, 0, 0], [1.5, 0.05, 0], straw, 0.022); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const x = 1.5 + i * 0.11; const b = ball(g, x, 0.07, s * 0.07 * (1 - i / 14), 0.11, 0.055, 0.052, matte(0xe0b450)); b.rotation.y = -s * 0.4; line(g, [x + 0.08, 0.08, s * 0.09], [x + 0.55, 0.12, s * 0.2], straw, 0.006); } }
  return { loaf: [-1.1, 1.4, 0], slice: [0.7, 1.3, 0.3], wheat: [2.3, 0.2, -1.0] };
}
export function tshirt(p) {
  const s = new THREE.Shape();
  s.moveTo(-0.55, 3.55); s.bezierCurveTo(-0.3, 3.15, 0.3, 3.15, 0.55, 3.55); s.lineTo(1.25, 3.3); s.lineTo(2.3, 2.45); s.lineTo(1.82, 1.75); s.lineTo(1.3, 2.1); s.bezierCurveTo(1.18, 1.3, 1.22, 0.7, 1.32, 0.1); s.bezierCurveTo(0.5, -0.04, -0.5, -0.04, -1.32, 0.1); s.bezierCurveTo(-1.22, 0.7, -1.18, 1.3, -1.3, 2.1); s.lineTo(-1.82, 1.75); s.lineTo(-2.3, 2.45); s.lineTo(-1.25, 3.3); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.08, bevelSegments: 5, curveSegments: 40 });
  mesh(p, g, matte(0x2f8f86, { roughness: 0.95 }));
  const front = 0.205, dk = matte(0x1f6b65);
  tube(p, [[-0.56, 3.56, front - 0.05], [-0.3, 3.3, front], [0, 3.23, front], [0.3, 3.3, front], [0.56, 3.56, front - 0.05]], 0.065, dk);
  for (const k of [-1, 1]) { line(p, [k * 2.25, 2.4, front], [k * 1.8, 1.82, front], dk, 0.022); line(p, [k * 1.24, 3.22, front], [k * 1.3, 2.14, front], dk, 0.012); }
  tube(p, [[-1.28, 0.22, front], [0, 0.13, front], [1.28, 0.22, front]], 0.016, dk);
  for (const [x, y0, y1, b] of [[-0.75, 0.5, 2.0, 0.12], [0.6, 0.35, 1.5, -0.1], [0.95, 1.3, 2.4, 0.08], [-0.2, 0.25, 1.0, -0.06]]) tube(p, [[x, y0, front - 0.02], [x + b, (y0 + y1) / 2, front - 0.005], [x, y1, front - 0.02]], 0.022, matte(0x3a9d94));
  const hm = matte(0xa8723f); tube(p, [[-1.1, 3.28, 0.05], [-0.5, 3.7, 0.05], [0, 3.82, 0.05], [0.5, 3.7, 0.05], [1.1, 3.28, 0.05]], 0.07, hm); tube(p, [[0, 3.82, 0.05], [0, 4.15, 0.05], [0.24, 4.3, 0.05], [0.2, 4.55, 0.05], [-0.1, 4.55, 0.05], [-0.18, 4.36, 0.05]], 0.035, metal(0xaab3bd));
  return { shirt: [0, 1.7, 0.25], sleeve: [2.0, 2.3, 0.2] };
}
export function beef(p) {
  plate(p, 0, 0, 0, 2.3, 0x46545f);
  const outline = k => { const s = new THREE.Shape(), pts = [[-1.45, 0.05], [-1.05, 0.85], [-0.2, 1.0], [0.55, 0.78], [1.35, 0.7], [1.55, -0.05], [1.0, -0.8], [0.1, -0.72], [-0.75, -0.92], [-1.35, -0.55]].map(([x, y]) => new THREE.Vector2(x * k, y * k)); s.moveTo(pts[0].x, pts[0].y); s.splineThru([...pts.slice(1), pts[0]]); return s; };
  const tex = cv(768, 768, g => { const X = v => 384 + v * 230; g.fillStyle = '#b02f33'; g.fillRect(0, 0, 768, 768); for (let i = 0; i < 2600; i++) { g.fillStyle = ['rgba(150,30,40,.5)', 'rgba(200,70,70,.45)', 'rgba(120,20,34,.4)'][i % 3]; g.beginPath(); g.ellipse(768 * rnd(i), 768 * rnd(i + 1), 4 + 14 * rnd(i + 2) ** 2, 3 + 8 * rnd(i + 3) ** 2, rnd(i + 4) * 3, 0, 2 * PI); g.fill(); }
    g.lineCap = 'round'; for (let i = 0; i < 46; i++) { let x = 768 * rnd(i + 20), y = 768 * rnd(i + 21), a = rnd(i + 22) * 6; g.strokeStyle = `rgba(250,228,214,${0.55 + 0.4 * rnd(i)})`; for (let k = 0; k < 9; k++) { g.lineWidth = (1.5 + 5 * rnd(i * 9 + k)) * (1 - k / 11); g.beginPath(); g.moveTo(x, y); a += (rnd(i * 13 + k) - 0.5) * 1.5; x += cos(a) * 17; y += sin(a) * 17; g.lineTo(x, y); g.stroke(); } }
    g.strokeStyle = '#f3dccb'; g.lineWidth = 34; g.beginPath(); g.moveTo(X(-1.02), X(-0.83)); g.quadraticCurveTo(X(0), X(-1.12), X(1.35), X(-0.68)); g.stroke(); });
  const t = new THREE.CanvasTexture(tex); t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(230 / 768, 230 / 768); t.offset.set(0.5, 0.5);
  const top = paint(0xffffff, { map: t, roughness: 0.3 }), side = matte(0xa8383a);
  const g = new THREE.ExtrudeGeometry(outline(1), { depth: 0.34, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 4, curveSegments: 60 });
  const m = new THREE.Mesh(g, [top, side]); m.rotation.x = -H; m.position.y = 0.16; p.add(m);
  for (let i = 0; i < 6; i++) { const x = -0.9 + 1.9 * rnd(i), z = -0.5 + 1.0 * rnd(i + 1); ball(p, x, 0.585, z, 0.025, 0.012, 0.025, matte(0x2a211c)); }
  const herb = matte(0x3f7a3a); tube(p, [[1.0, 0.22, 1.15], [1.45, 0.3, 0.95], [1.9, 0.26, 0.6]], 0.022, herb); for (let i = 0; i < 14; i++) for (const k of [-1, 1]) { const u = i / 14, x = 1.0 + 0.9 * u, z = 1.15 - 0.55 * u; line(p, [x, 0.27, z], [x + 0.17 + 0.05 * k, 0.33, z + 0.1 * k + 0.02], herb, 0.018); }
  return { meat: [0, 0.6, 0], fat: [0.2, 0.55, -0.9] };
}

export function duckBeach(p) {
  const coast = x => 0.3 + 0.55 * sin(x * 0.55) + 0.25 * fbm(x * 0.9, 2);
  const h = (x, z) => 0.05 + 0.42 * (coast(x) - z) / 3 * ss(-0.1, 0.4, coast(x) - z) - 0.4 * ss(0, 1.6, z - coast(x)) + 0.035 * fbm(x * 2.5, z * 2.5);
  land(p, { w: 12, d: 8, n: 300, base: -0.9, h, layers: [0xd8bd85, 0xcaab72], color: (x, z, y) => { const u = z - coast(x); return u > -0.35 ? 0xbe9f6b : fbm(x * 5, z * 5) > 0.15 ? 0xf0dcae : 0xe6cd97; }, water: (x, z) => z > coast(x) - 0.3 ? 0.05 : -5, wcolor: (x, z, dep) => dep < 0.1 ? 0xbfe6e2 : 0x2f8fa0 });
  const foam = matte(0xffffff, { emissive: 0x556066 });
  for (const [off, n, s] of [[0.02, 520, 0.045], [0.75, 220, 0.03]]) for (let i = 0; i < n; i++) { const x = -5.9 + 11.8 * rnd(i + off * 99), z = coast(x) + off + (rnd(i + 3) - 0.5) * 0.16 + 0.12 * sin(x * 3); ball(p, x, 0.06, z, s * (0.5 + rnd(i + 4)), s * 0.25, s * (0.4 + 0.6 * rnd(i + 5)), foam); }
  [[-3.6, -1.0, 0.75, 0.3, 0], [-1.2, -0.45, 0.62, -0.9, 0.15], [0.3, -1.9, 0.55, 2.2, 0], [2.2, 0.15, 0.68, -0.3, -0.12], [3.9, -1.3, 0.6, -2.4, 0.5], [-4.6, 2.2, 0.55, 0.8, 0.05], [1.0, 2.6, 0.5, -1.9, -0.05]].forEach(([x, z, s, ry, rz]) => duck(p, x, z > coast(x) ? -0.08 : h(x, z) - 0.04, z, s, { ry, rz }));
  for (let i = 0; i < 26; i++) { const x = -5.6 + 11 * rnd(i + 60), z = -3.6 + 3.4 * rnd(i + 61); if (z > coast(x) - 0.3) continue; if (i % 3) pebble(p, x, h(x, z) + 0.03, z, 0.05 + 0.08 * rnd(i + 62), [0xb5aa98, 0x8d8478, 0xd9cbb4][i % 3]); else { const g = grp(p, x, h(x, z) + 0.03, z); g.rotation.y = rnd(i) * 6; lathe(g, [[0, 0.09], [0.08, 0.075], [0.15, 0.03], [0.16, 0]], paint(0xf3dccf), 0, 0, 0, 24); for (let k = 0; k < 7; k++) { const a = k / 7 * 2 * PI; line(g, [0, 0.093, 0], [cos(a) * 0.155, 0.012, sin(a) * 0.155], matte(0xd9a892), 0.008); } } }
  boulder(p, -5.2, 0.35, -2.6, 0.55); boulder(p, -4.5, 0.25, -3.1, 0.35); boulder(p, 5.2, 0.3, -2.9, 0.45);
  grass(p, [-6, 6, -3.9, -2.9], { n: 500, size: 0.3, h, cols: [0x9aab5a, 0xb4b866, 0x7f9a4c] });
  return { duck: [2.2, 0.8, 0.15], beach: [-1, 0.3, -2.4], sea: [-1, 0.05, 3.0] };
}
