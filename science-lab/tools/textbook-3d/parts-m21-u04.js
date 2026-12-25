// 교재 3D 부품: 중2 물질의 구성(원소 시료, 전기 분해, 불꽃 반응, 이온 이동, 분자 모형 등).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal, glass, COL } from './parts.js';
import { seed, W, ball, cloud, beaker, pool } from './parts-water.js';
import { od, hush, tr, flat, hoop, vessel, flame } from './parts-gas.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const V = a => new THREE.Vector3(...a);
const DS = THREE.DoubleSide;

// 점을 울퉁불퉁하게 움직인 덩어리(금속 조각, 황, 숯, 금덩이)
export function lump(p, x, y, z, a, b, c, mat, { rough = 0.22, k = 1, seg = 4, flatFace = true } = {}) {
  const g = new THREE.IcosahedronGeometry(1, seg), q = g.attributes.position, v = new THREE.Vector3();
  const dirs = N(14, i => new THREE.Vector3(seed(i + k) - 0.5, seed(i + k + 31) - 0.5, seed(i + k + 67) - 0.5).normalize());
  for (let i = 0; i < q.count; i++) {
    v.fromBufferAttribute(q, i).normalize();
    let r = 1;
    dirs.forEach((d, j) => { const t = v.dot(d), cut = 0.72 + 0.14 * seed(j * 3 + k); if (flatFace && t > cut) r = Math.min(r, cut / t); });
    const n = sin(v.x * 7 + k) * sin(v.y * 8 + k * 2) * sin(v.z * 9 + k * 3);
    r *= 1 + rough * (n * 0.45 + (sin(v.x * 17 + v.z * 13) * sin(v.y * 15 + k)) * 0.1);
    q.setXYZ(i, v.x * r, v.y * r, v.z * r);
  }
  const geo = g.toNonIndexed(); geo.computeVertexNormals();
  const m = mesh(p, geo, mat, x, y, z); m.scale.set(a, b, c); m.rotation.y = k * 1.7; return m;
}
export function powder(p, x, y, z, r, h, color, n = 900, s = 0.045) {
  lathe(p, [[0, h], [r * 0.18, h * 0.96], [r * 0.45, h * 0.66], [r * 0.75, h * 0.28], [r, 0.02], [0, 0.01]].reverse(), matte(color, { roughness: 0.95 }), x, y, z);
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), matte(color, { roughness: 0.9 }), n), o = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996, q = Math.sqrt(seed(i + 1)) * r * 1.05, hh = Math.max(0, h * Math.pow(Math.max(0, 1 - q / r), 0.75));
    o.position.set(x + q * cos(a), y + hh + 0.01, z + q * sin(a)); o.scale.setScalar(s * (0.5 + seed(i + 5))); o.rotation.set(seed(i) * 6, seed(i + 2) * 6, 0); o.updateMatrix();
    im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(color).multiplyScalar(0.85 + 0.3 * seed(i + 9)));
  }
  im.material.color.set(0xffffff); p.add(im);
}
export function watch(p, x, y, z, r = 1.0) {
  const g = grp(p, x, y, z);
  od(lathe(g, [[0, 0.02], [r * 0.45, 0.04], [r * 0.78, 0.12], [r, 0.27], [r + 0.04, 0.29]], tr(0xdcebf0, 0.34, { side: DS })), 4);
  od(hoop(g, 0, 0.29, 0, r + 0.03, 0.028, tr(0x7fb0c5, 0.9)), 5); return g;
}
export function porcelain(p, x, y, z, r = 1.0) {
  const g = grp(p, x, y, z);
  lathe(g, [[0, 0.02], [r * 0.6, 0.02], [r * 0.68, 0.08], [r, 0.26], [r + 0.07, 0.29], [r + 0.02, 0.32], [r * 0.9, 0.25], [r * 0.6, 0.12], [0, 0.1]], paint(0xf8f6ee, { roughness: 0.18 }));
  torus(g, r * 0.83, 0.014, paint(0x2f6b8a), 0, 0.225, 0).rotation.x = H; return g;
}
export function labCard(p, x, z, w, d, c = 0xf7f4ea) { box(p, w, 0.06, d, matte(c), x, 0.03, z, 0.02); return 0.06; }

export function copperCoil(p, x, y, z) {
  const g = grp(p, x, y, z), m = metal(0xd27d4a, { roughness: 0.24 });
  const pts = N(420, i => { const t = i / 419, a = t * PI * 2 * 9, R = 0.66 + 0.06 * sin(a * 0.13 + 1) + 0.09 * floorish(t); return [R * cos(a), 0.1 + 0.3 * t + 0.035 * sin(a * 2.3), R * sin(a)]; });
  tube(g, pts, 0.052, m, { n: 900 });
  tube(g, [pts[pts.length - 1], [0.95, 0.42, 0.35], [1.15, 0.12, 0.75], [0.8, 0.06, 1.0]], 0.052, m, { n: 80 });
  return g;
}
const floorish = t => (Math.floor(t * 3) % 2);
export function nail(p, x, y, z, ry = 0, len = 1.8) {
  const g = grp(p, x, y, z); g.rotation.y = ry; const m = metal(0x8b939c, { roughness: 0.38 }), a = grp(g, 0, 0.075, 0); a.rotation.z = -H;
  cyl(a, 0.062, 0.062, len, m, 0, 0, 0, 24); cyl(a, 0.0, 0.062, 0.24, m, 0, len / 2 + 0.12, 0, 24); cyl(a, 0.16, 0.14, 0.07, m, 0, -len / 2 - 0.02, 0, 32);
  for (let i = 0; i < 6; i++) torus(a, 0.062, 0.008, metal(0x6d757e), 0, -len / 2 + 0.14 + i * 0.055, 0).rotation.x = H;
}
export function foil(p, x, y, z) {
  const g = grp(p, x, y, z), geo = new THREE.PlaneGeometry(1.8, 1.5, 36, 30), q = geo.attributes.position;
  for (let i = 0; i < q.count; i++) { const a = q.getX(i), b = q.getY(i); q.setXYZ(i, a, 0.05 + 0.045 * (sin(a * 9 + b * 4) * sin(b * 11 - a * 3)) + 0.05 * sin(a * 3.1 + 1) * cos(b * 4), -b); }
  const f = geo.toNonIndexed(); f.computeVertexNormals(); mesh(g, f, metal(0xdfe4e8, { roughness: 0.22, side: DS }));
  const r = grp(g, 0.25, 0.3, -0.95); r.rotation.z = H; cyl(r, 0.24, 0.24, 1.5, metal(0xd5dbe0, { roughness: 0.2 }), 0, 0, 0, 48);
  for (const k of [-1, 1]) { cyl(r, 0.11, 0.11, 0.04, matte(0xb08a5a), 0, k * 0.77, 0, 32); torus(r, 0.17, 0.012, metal(0x9aa3ab), 0, k * 0.755, 0).rotation.x = H; }
}
export function goldBar(p, x, y, z, ry = 0.3) {
  const g = grp(p, x, y, z); g.rotation.y = ry;
  const geo = new THREE.BoxGeometry(1.2, 0.42, 0.66), q = geo.attributes.position;
  for (let i = 0; i < q.count; i++) if (q.getY(i) > 0) { q.setX(i, q.getX(i) * 0.82); q.setZ(i, q.getZ(i) * 0.7); }
  geo.computeVertexNormals(); mesh(g, geo, metal(0xf0c04a, { roughness: 0.2 }), 0, 0.21, 0);
  box(g, 0.7, 0.012, 0.3, metal(0xd9a531, { roughness: 0.35 }), 0, 0.424, 0, 0.004);
  lump(g, 0.55, 0.17, 0.66, 0.22, 0.17, 0.2, metal(0xf2c651, { roughness: 0.3 }), { k: 4, rough: 0.3 });
}
export function graphite(p, x, y, z) {
  const g = grp(p, x, y, z), m = metal(0x3c4046, { roughness: 0.42, metalness: 0.65 });
  for (const [dx, dz, ry, L] of [[-0.1, -0.35, 0.35, 1.7], [0.05, -0.05, 0.15, 1.6]]) { const r = grp(g, dx, 0.11, dz); r.rotation.y = ry; const c = cyl(r, 0.105, 0.105, L, m, 0, 0, 0, 32); c.rotation.z = H; }
  lump(g, -0.3, 0.24, 0.45, 0.42, 0.27, 0.33, metal(0x2e3136, { roughness: 0.5, metalness: 0.55 }), { k: 2 });
  lump(g, 0.45, 0.19, 0.55, 0.27, 0.2, 0.24, matte(0x1f2124, { roughness: 0.6 }), { k: 9 });
}
export function sulfur(p, x, y, z, r = 0.8) { porcelain(p, x, y, z, r); powder(p, x, y + 0.1, z, r * 0.68, r * 0.45, 0xf2d21f, 1100, 0.035); lump(p, x + r * 0.45, y + 0.27, z + r * 0.3, r * 0.2, r * 0.17, r * 0.18, matte(0xf0cb16, { roughness: 0.45 }), { k: 6 }); }

export function heBalloon(p, x, y, z, s, color, to) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = paint(color, { roughness: 0.16 });
  lathe(g, [[0.001, -1.12], [0.14, -1.05], [0.5, -0.76], [0.85, -0.25], [0.97, 0.22], [0.87, 0.68], [0.55, 1.03], [0.25, 1.16], [0.001, 1.19]], m, 0, 0, 0, 64);
  mesh(g, new THREE.ConeGeometry(0.12, 0.17, 20), m, 0, -1.19, 0); torus(g, 0.07, 0.022, m, 0, -1.26, 0).rotation.x = H;
  hush(ball(g, -0.4, 0.5, 0.8, 0.1, 0.22, 0.04, flat(0xffffff, { transparent: true, opacity: 0.65 }))).rotation.z = -0.4;
  if (to) { const a = [x, y - 1.28 * s, z]; tube(p, [a, [(a[0] + to[0]) / 2 + 0.12, (a[1] + to[1]) / 2, (a[2] + to[2]) / 2 + 0.05], to], 0.012, matte(0x8a8f96), { n: 60 }); }
  return g;
}
export function waterGlass(p, x, y, z, { r = 0.72, h = 1.9, level = 1.45 } = {}) {
  const g = grp(p, x, y, z);
  od(lathe(g, [[0, 0.22], [r * 0.78, 0.22], [r * 0.8 + (r * 0.16) * ((level - 0.22) / (h - 0.22)), level], [0, level]], tr(W.water, 0.45)), 2);
  od(cyl(g, r * 0.94, r * 0.94, 0.012, tr(W.top, 0.8), 0, level, 0), 3);
  vessel(g, [[0.001, 0.03], [r * 0.8, 0.03], [r * 0.84, 0.16], [r, h]], { o: 0.22, lip: 0.035 });
  return g;
}
export function sugarPile(p, x, y, z) {
  const m = matte(0xfdfbf4, { roughness: 0.6 });
  for (const [a, b, c, ry] of [[-0.3, 0.16, 0, 0.2], [0.14, 0.16, -0.06, -0.15], [-0.07, 0.46, -0.03, 0.55], [0.3, 0.16, 0.38, 0.8]]) { const q = box(p, 0.4, 0.3, 0.34, m, x + a, y + b, z + c, 0.035); q.rotation.y = ry; for (let i = 0; i < 26; i++) ball(q, (seed(i + a * 9) - 0.5) * 0.36, 0.15, (seed(i + 40) - 0.5) * 0.3, 0.014, 0.01, 0.014, matte(0xffffff, { roughness: 0.2 })); }
}
export function saltHeap(p, x, y, z, r = 0.7, h = 0.45) {
  powder(p, x, y, z, r, h, 0xf4f5f2, 700, 0.038);
  for (let i = 0; i < 14; i++) { const a = i * 2.4, q = r * (0.5 + 0.6 * seed(i)), c = box(p, 0.09, 0.09, 0.09, matte(0xffffff, { roughness: 0.25 }), x + q * cos(a), y + 0.05, z + q * sin(a), 0.012); c.rotation.set(0, a, 0); }
}
export function dryIce(p, x, y, z) {
  porcelain(p, x, y, z, 1.0);
  for (const [a, c, s, k] of [[-0.3, -0.1, 0.34, 1], [0.3, 0.05, 0.3, 2], [0.02, 0.35, 0.22, 3]]) { const q = box(p, s * 1.5, s, s * 1.2, matte(0xe9f1f6, { roughness: 0.9 }), x + a, y + 0.14 + s / 2, z + c, 0.07); q.rotation.y = k * 0.9; }
  for (let i = 0; i < 34; i++) { const t = i / 33, a = i * 2.4, q = 0.35 + 1.15 * seed(i + 2) * (0.4 + t); hush(cloud(p, x + q * cos(a), y + 0.22 + 0.55 * seed(i + 8) * (1 - t * 0.5), z + q * sin(a) * 0.6 + 0.15, 0.55 + 0.35 * seed(i), 0.3, 0xf2f7fb)); }
}

// 눈금 유리관(닫힌 윗꼭지와 콕). level은 기체가 차지한 높이, 아래는 용액
export function gasTube(p, x, y0, h, gas, { r = 0.34 } = {}) {
  const g = grp(p, x, y0, 0), surf = h - gas;
  od(cyl(g, r - 0.04, r - 0.04, surf, tr(0x74c4e8, 0.55), 0, surf / 2, 0), 2); od(cyl(g, r - 0.04, r - 0.04, 0.015, tr(0xc8ecf8, 0.95), 0, surf, 0), 3);
  od(cyl(g, r, r, h, tr(0xbfdfec, 0.17, { side: DS }), 0, h / 2, 0), 6);
  for (const k of [-1, 1]) od(line(g, [k * r, 0, 0], [k * r, h, 0], tr(0x7fb0c5, 0.8), 0.018), 7);
  od(hoop(g, 0, 0.02, 0, r, 0.025, tr(0x7fb0c5, 0.9)), 7);
  od(lathe(g, [[r, h], [r * 0.75, h + 0.14], [0.09, h + 0.24], [0.09, h + 0.4]], tr(0xbfdfec, 0.4, { side: DS })), 7);
  for (let i = 1; i < 28; i++) { const yy = h - i * (h - 0.4) / 28, a = i % 5 ? 0.3 : 0.62; od(tube(g, N(6, k => { const u = 0.15 + a * k / 5; return [sin(u) * (r + 0.008), yy, cos(u) * (r + 0.008)]; }), 0.011, matte(0x2f4a5c)), 9); }
  cyl(g, 0.15, 0.15, 0.3, glass(0xd6ecf4, 0.6), 0, h + 0.55, 0); const k = cyl(g, 0.085, 0.085, 0.62, paint(0xf4f2ea), 0, h + 0.55, 0, 24); k.rotation.z = H; box(g, 0.14, 0.34, 0.14, paint(0x2f6b4a), 0.37, h + 0.55, 0, 0.05);
  cyl(g, 0.06, 0.07, 0.34, glass(0xd6ecf4, 0.65), 0, h + 0.86, 0);
  return { top: h + y0, surf: surf + y0 };
}
export function bubbles(p, x, y0, y1, z, n, sp = 0.2, s = 0.045, k = 0) {
  N(n, i => { const f = seed(i + k), a = i * 2.4, r = sp * Math.sqrt(seed(i + k + 3)), q = s * (0.45 + 0.75 * seed(i + k + 9)); const b = hush(ball(p, x + r * cos(a), y0 + (y1 - y0) * f, z + r * sin(a), q, q, q, tr(0xffffff, 0.85))); b.renderOrder = 5; });
}
export function electrode(p, x, y, z = 0) {
  cyl(p, 0.24, 0.3, 0.34, matte(0x3f3b36, { roughness: 0.6 }), x, y, z); cyl(p, 0.035, 0.035, 0.3, metal(0xb9c2cc), x, y + 0.3, z, 16);
  box(p, 0.22, 0.5, 0.025, metal(0xd3d9e0, { roughness: 0.3 }), x, y + 0.66, z, 0.008);
}
export function powerBox(p, x, z, { s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  box(g, 2.5, 1.35, 1.4, paint(0xe8e4da), 0, 0.73, 0, 0.12); box(g, 2.3, 1.12, 0.06, matte(0x39424e), 0, 0.73, 0.71, 0.03);
  box(g, 0.9, 0.42, 0.04, matte(0xbfe0c8), -0.55, 0.98, 0.75, 0.02); for (let i = 0; i < 3; i++) box(g, 0.1, 0.24, 0.015, matte(0x1f3a2c), -0.78 + i * 0.22, 0.98, 0.775, 0.004);
  const kn = cyl(g, 0.22, 0.24, 0.18, paint(0xd8dde2), 0.55, 0.98, 0.83, 40); kn.rotation.x = H; box(g, 0.035, 0.18, 0.02, matte(0x23282e), 0.55, 1.05, 0.93, 0.004);
  const post = (dx, c) => { const a = cyl(g, 0.13, 0.13, 0.22, paint(c), dx, 0.45, 0.83, 32); a.rotation.x = H; const b = cyl(g, 0.055, 0.055, 0.14, metal(0xd9b25a), dx, 0.45, 0.99, 16); b.rotation.x = H; };
  post(-0.55, 0x23282e); post(0.55, 0xd23b34);
  for (const k of [-1, 1]) for (const j of [-1, 1]) cyl(g, 0.1, 0.12, 0.08, matte(0x2c333c), k * 1.0, 0.04, j * 0.5);
  for (let i = 0; i < 5; i++) box(g, 0.02, 0.05, 0.8, matte(0x9a968c), -0.4 + i * 0.2, 1.405, 0, 0.008);
  return { minus: [x - 0.55 * s, 0.45 * s, z + 1.02 * s], plus: [x + 0.55 * s, 0.45 * s, z + 1.02 * s] };
}
export const lead = (p, pts, c) => { tube(p, pts, 0.055, matte(c, { roughness: 0.45 }), { n: 160 }); for (const e of [pts[0], pts[pts.length - 1]]) ball(p, ...e, 0.09, 0.09, 0.09, matte(c)); };

// 유리병(석유에 담긴 알칼리 금속). 
export function oilJar(p, x, y, z, { color = 0xc9ced3, k = 1, shape = 0 } = {}) {
  const g = grp(p, x, y, z), r = 0.8;
  od(lathe(g, [[0, 0.09], [r - 0.14, 0.09], [r - 0.06, 0.2], [r - 0.05, 1.55], [0, 1.55]], tr(0xf0dfa0, 0.34)), 3); od(cyl(g, r - 0.06, r - 0.06, 0.012, tr(0xfbf0c4, 0.75), 0, 1.55, 0), 4);
  for (const [a, b, c, s] of [[-0.24, 0.32, 0.12, 0.3], [0.26, 0.3, -0.05, 0.28], [0.02, 0.3, 0.33, 0.23], [0.0, 0.6, 0.02, 0.24]]) lump(g, a, b, c, s * 1.15, s * 0.82, s, metal(color, { roughness: 0.5, metalness: 0.7 }), { k: k + a * 7 + b, rough: 0.16 });
  vessel(g, [[0, 0.03], [r - 0.12, 0.03], [r, 0.14], [r, 1.85], [r - 0.08, 2.02], [0.52, 2.16], [0.5, 2.36]], { o: 0.2, lip: 0.05 });
  cyl(g, 0.57, 0.57, 0.36, paint(0x2b3138), 0, 2.46, 0); for (let i = 0; i < 44; i++) { const a = i * 2 * PI / 44; line(g, [0.575 * sin(a), 2.32, 0.575 * cos(a)], [0.575 * sin(a), 2.62, 0.575 * cos(a)], matte(0x454d57), 0.012); }
  return g;
}
export function tweezers(p, tip, dir, { len = 2.2, gap = 0.2 } = {}) {
  const d = V(dir).normalize(), g = grp(p, ...tip); g.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d);
  const m = metal(0xc4ccd4, { roughness: 0.25 });
  for (const k of [-1, 1]) { tube(g, [[0, 0, k * gap * 0.6], [len * 0.25, 0, k * gap], [len * 0.65, 0, k * gap * 0.95], [len, 0, k * 0.03]], 0.05, m, { n: 60 }); box(g, 0.5, 0.12, 0.045, matte(0x8a929b), len * 0.52, 0, k * (gap * 1.05), 0.015); }
  ball(g, len, 0, 0, 0.09, 0.08, 0.09, m);
}
export function knifeTool(p, x, y, z, ry = 0) {
  const g = grp(p, x, y, z); g.rotation.y = ry;
  const s = new THREE.Shape(); s.moveTo(0, -0.02); s.lineTo(1.35, -0.02); s.quadraticCurveTo(1.6, 0.02, 1.62, 0.2); s.lineTo(0, 0.26);
  const e = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.01, bevelSegments: 2 }); const bl = mesh(g, e, metal(0xd6dde4, { roughness: 0.16 }), 0, 0.05, 0); bl.rotation.x = -H * 0.96; bl.position.z = 0.12;
  box(g, 1.15, 0.17, 0.3, matte(0xa8723f), -0.56, 0.1, 0.0, 0.07); box(g, 0.1, 0.19, 0.33, metal(0xaab3bd), 0.02, 0.1, 0, 0.02);
  for (const k of [-0.85, -0.3]) cyl(g, 0.05, 0.05, 0.02, metal(0xd9b25a), k, 0.19, 0, 16);
}
export function filterPaper(p, x, z, r = 1.5) {
  const g = grp(p, x, 0, z); cyl(g, r, r, 0.035, matte(0xfdfcf6, { roughness: 0.95 }), 0, 0.018, 0, 96);
  N(160, i => { const a = i * 2.4, q = r * 0.96 * Math.sqrt(seed(i + 1)); box(g, 0.05, 0.004, 0.008, matte(0xe6e2d4), q * cos(a), 0.037, q * sin(a), 0.001).rotation.y = seed(i) * 6; });
  return 0.04;
}
// 잘라 낸 금속 토막: 겉은 흐리고 자른 면은 반짝인다
export function cutPiece(p, x, y, z, { ry = 0, w = 0.62 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = ry;
  lump(g, -0.12, 0.22, 0, w * 0.55, 0.26, 0.36, matte(0x9c9f9d, { roughness: 0.75 }), { k: 3, rough: 0.14, flatFace: false });
  const f = grp(g, -0.12 + w * 0.42, 0.22, 0); const face = cyl(f, 0.235, 0.235, 0.06, metal(0xeef2f6, { roughness: 0.08 }), 0, 0, 0, 7); face.rotation.z = H; face.scale.set(1, 1, 1.35);
}

export function trayTank(p, x, z, { r = 1.55, h = 1.5, level = 1.05, color = 0x86cbea } = {}) {
  const g = grp(p, x, 0, z);
  od(cyl(g, r - 0.07, r - 0.07, level - 0.09, tr(color, 0.5), 0, (level + 0.09) / 2, 0), 2); od(cyl(g, r - 0.07, r - 0.07, 0.012, tr(0x9fd4ee, 0.45), 0, level, 0), 3);
  vessel(g, [[0, 0.03], [r - 0.14, 0.03], [r - 0.03, 0.1], [r, 0.22], [r, h], [r + 0.07, h + 0.06]], { o: 0.14, lip: 0.04 });
  od(hoop(g, 0, level, 0, r - 0.05, 0.02, tr(0x5fa9cc, 0.9)), 7);
  return level;
}
export function ripple(p, x, y, z, r, o = 0.8) { od(hush(hoop(p, x, y + 0.012, z, r, 0.018, tr(0xffffff, o))), 8); }
export function bubble(p, x, y, z, s, tilt) {
  od(hush(ball(p, x, y, z, s, s * 0.9, s, tr(0xbfeaff, 0.3))), 9);
  const ring = od(hush(torus(p, s * 0.93, s * 0.11, tr(0xffffff, 0.92), x, y, z)), 10); ring.rotation.x = -tilt;
  od(hush(ball(p, x - s * 0.34, y + s * 0.42, z + s * 0.62, s * 0.17, s * 0.14, s * 0.1, tr(0xffffff, 0.98))), 11);
}
export function fizzTrail(p, x, y, z, n, spread, k, tilt = 0.52) {
  N(n, i => { const a = seed(i + k) * 2 * PI, r = 0.2 + spread * Math.pow(seed(i + k + 4), 1.3), s = 0.018 + 0.05 * Math.pow(seed(i + k + 8), 2); bubble(p, x + r * cos(a), y + s * 0.55, z + r * sin(a) * 0.8, s, tilt); });
  for (const q of [0.45, 0.8]) ripple(p, x, y, z, q * spread + 0.18, 0.5);
}
export function mist(p, x, y, z, n, s, h, k) { N(n, i => hush(cloud(p, x + (seed(i + k) - 0.5) * s, y + h * i / n + 0.1, z + (seed(i + k + 2) - 0.5) * s * 0.5, 0.5 + 0.4 * i / n, 0.22, 0xf4f8fb))); }

// 불꽃 색을 바꿀 수 있는 겉불꽃(바닥이 원점, 위로)
export function colorFlame(p, x, y, z, s, outer, mid, core) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const f = (r, h, c, o, d, n, lean = 0) => { const pts = N(16, i => { const t = i / 15, q = t < 0.28 ? r * (0.62 + 0.38 * sin(t / 0.28 * H)) : r * Math.pow(1 - (t - 0.28) / 0.72, 0.85); return [Math.max(0.001, q), h * t]; });
    const geo = new THREE.LatheGeometry(pts.map(a => new THREE.Vector2(...a)), 64), v = geo.attributes.position;
    for (let i = 0; i < v.count; i++) { const Y = v.getY(i) / h, a = Math.atan2(v.getX(i), v.getZ(i)); v.setX(i, v.getX(i) * (1 + 0.12 * sin(a * 3 + Y * 9) * Y) + lean * Y * Y + 0.05 * r * sin(Y * 11) * Y); v.setY(i, v.getY(i) * (1 + 0.07 * sin(a * 5) * Y * Y)); }
    const m = od(hush(mesh(g, geo, flat(c, { transparent: true, opacity: o, depthWrite: false, side: DS }))), n); m.position.z = d; };
  f(0.62, 2.7, outer, 0.42, 0, 10, 0.05); f(0.46, 2.25, outer, 0.62, 0.02, 11, -0.04); f(0.3, 1.65, mid, 0.78, 0.04, 12, 0.03); f(0.17, 0.85, core, 0.85, 0.06, 13);
  hush(cloud(g, 0, 1.2, -0.4, 3.0, 0.34, outer));
  return g;
}
export function alcoholLamp(p, x, z) {
  const g = grp(p, x, 0, z);
  od(lathe(g, [[0, 0.07], [0.72, 0.09], [0.86, 0.34], [0.72, 0.55], [0, 0.55]], tr(0x8fd0cc, 0.5)), 3);
  od(lathe(g, [[0, 0.02], [0.76, 0.04], [0.93, 0.36], [0.74, 0.82], [0.3, 0.96], [0.3, 1.06]], tr(0xbfdbe6, 0.34, { side: DS })), 6);
  for (const k of [-1, 1]) od(tube(g, [[k * 0.76, 0.04, 0], [k * 0.93, 0.36, 0], [k * 0.74, 0.82, 0], [k * 0.3, 0.97, 0]], 0.018, tr(0x7fb0c5, 0.8)), 7);
  line(g, [0, 0.2, 0], [0, 1.35, 0], matte(0xede6d3), 0.07);
  cyl(g, 0.34, 0.38, 0.2, metal(0xc9a45c, { roughness: 0.3 }), 0, 1.14, 0); cyl(g, 0.12, 0.12, 0.14, metal(0xc9a45c), 0, 1.3, 0);
  return g;
}

export function ionBoard(p, after) {
  const top = 0.34;
  box(p, 8.6, 0.12, 3.3, glass(0xbfe0ee, 0.5), 0, 0.22, 0, 0.03);
  for (const k of [-1, 1]) box(p, 0.5, 0.2, 2.6, matte(0x8a5a35), k * 3.7, 0.08, 0, 0.03);
  const cv = document.createElement('canvas'); cv.width = 1400; cv.height = 420; const c = cv.getContext('2d');
  c.fillStyle = '#f6f5ee'; c.fillRect(0, 0, 1400, 420);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(150,140,110,${0.05 + 0.08 * seed(i)})`; c.fillRect(seed(i + 1) * 1400, seed(i + 2) * 420, 3 + 6 * seed(i + 3), 1.5); }
  c.strokeStyle = 'rgba(70,72,80,0.75)'; c.lineWidth = 5; c.beginPath(); c.moveTo(700, 40); c.lineTo(700, 380); c.stroke();
  const spot = (x, y, rx, ry, col, a) => { c.save(); c.translate(x, y); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.62, `rgba(${col},${a * 0.82})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); };
  const BL = '30,120,225', PU = '150,28,150';
  if (after) {
    spot(700, 135, 60, 45, BL, 0.25); spot(585, 135, 190, 52, BL, 0.5); spot(495, 135, 100, 55, BL, 0.85);
    spot(700, 285, 60, 45, PU, 0.25); spot(815, 285, 190, 52, PU, 0.55); spot(905, 285, 100, 55, PU, 0.9);
  } else { spot(700, 135, 62, 58, BL, 1); spot(700, 135, 46, 43, BL, 1); spot(700, 285, 62, 58, PU, 1); spot(700, 285, 46, 43, PU, 1); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const paper = mesh(p, new THREE.PlaneGeometry(7.0, 2.1), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 }), 0, top - 0.035, 0); paper.rotation.x = -H;
  const out = {};
  for (const k of [-1, 1]) {
    const col = k < 0 ? 0x23282e : 0xd23b34, X = k * 3.45;
    box(p, 0.55, 0.06, 2.35, metal(0xc4ccd4, { roughness: 0.3 }), X, top, 0, 0.015);
    const g = grp(p, X + k * 0.1, top + 0.12, -0.6);
    for (const j of [0, 1]) { const b = box(g, 0.85, 0.07, 0.3, metal(0xbcc5cf), k * 0.25, j * 0.12 - 0.04, 0, 0.02); b.rotation.z = k * (j ? 0.16 : 0.02); }
    for (let i = 0; i < 4; i++) box(g, 0.04, 0.05, 0.28, metal(0x8a95a2), -k * (0.12 - i * 0.07), 0.02, 0, 0.006);
    const sl = cyl(g, 0.16, 0.19, 0.6, matte(col), k * 0.9, 0.18, 0, 32); sl.rotation.z = H - k * 0.12;
    out[k < 0 ? 'clipM' : 'clipP'] = [X + k * 1.0, top + 0.3, -0.6];
  }
  return { ...out, top };
}
export function miniBulb(p, x, y, z, on) {
  const g = grp(p, x, y, z), brass = metal(0xd9b25a, { roughness: 0.28 });
  cyl(g, 0.5, 0.58, 0.22, matte(0x2f6b4a), 0, 0.11, 0); cyl(g, 0.26, 0.26, 0.36, brass, 0, 0.4, 0);
  for (let i = 0; i < 4; i++) torus(g, 0.262, 0.018, metal(0xb8923c), 0, 0.27 + i * 0.085, 0).rotation.x = H;
  for (const k of [-1, 1]) line(g, [k * 0.08, 0.55, 0], [k * 0.14, 1.0, 0], metal(0x8a95a2), 0.018);
  tube(g, N(60, i => { const t = i / 59; return [-0.14 + 0.28 * t, 1.0 + 0.045 * sin(t * PI * 10), 0.045 * cos(t * PI * 10)]; }), 0.016, on ? flat(0xfff1a0) : metal(0x6d747c), { n: 140 });
  od(lathe(g, [[0.2, 0.56], [0.24, 0.66], [0.44, 0.9], [0.5, 1.12], [0.42, 1.38], [0.22, 1.54], [0.001, 1.58]], on ? tr(0xffdf5e, 0.55, { emissive: 0xf5b820, emissiveIntensity: 0.55 }) : tr(0xcfe6f0, 0.26, { side: DS })), 6);
  od(tube(g, [[-0.2, 0.56, 0], [-0.44, 0.9, 0], [-0.5, 1.12, 0], [-0.42, 1.38, 0], [-0.22, 1.54, 0], [0, 1.58, 0], [0.22, 1.54, 0], [0.42, 1.38, 0], [0.5, 1.12, 0], [0.44, 0.9, 0], [0.2, 0.56, 0]], 0.014, tr(on ? 0xf0b020 : 0x7fb0c5, 0.8)), 7);
  if (on) { hush(cloud(g, 0, 1.08, 0.2, 2.6, 0.75, 0xffd34d)); hush(cloud(g, 0, 1.08, -0.3, 4.2, 0.4, 0xffd34d)); for (let i = 0; i < 9; i++) { const a = -0.25 + i * (PI + 0.5) / 8; hush(line(g, [0.72 * cos(a), 1.1 + 0.72 * sin(a), 0], [1.02 * cos(a), 1.1 + 1.02 * sin(a), 0], flat(0xf5a91e), 0.04)); } }
  return g;
}
export function atomBall(p, x, y, z, kind) {
  const [c, r] = { H: [0xf4f4f0, 0.3], O: [0xd93a2f, 0.44], C: [0x23262b, 0.48], N: [0x2a62c9, 0.45] }[kind];
  return mesh(p, new THREE.SphereGeometry(r, 64, 48), paint(c, { roughness: 0.2, clearcoat: 0.9 }), x, y, z);
}
export function stick(p, a, b, r = 0.075) {
  const A = V(a), B = V(b), d = B.clone().sub(A), m = cyl(p, r, r, d.length(), paint(0xb9bfc6, { roughness: 0.35 }), 0, 0, 0, 24);
  m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
}
export function crystal(p, x, y, z, s, ry = 0, tilt = 0) {
  const g = grp(p, x, y + s / 2, z); g.rotation.set(tilt, ry, 0);
  box(g, s, s, s, paint(0xe9ebe6, { roughness: 0.3, clearcoat: 0.9, emissive: 0x2a2c2c }), 0, 0, 0, s * 0.025);
  if (s > 0.25) {
    const h = s / 2, e = paint(0xffffff, { roughness: 0.2, emissive: 0x777777 }), d = matte(0xbfc4c2);
    for (const a of [-1, 1]) for (const b of [-1, 1]) { hush(line(g, [-h, a * h, b * h], [h, a * h, b * h], e, s * 0.008)); hush(line(g, [a * h, -h, b * h], [a * h, h, b * h], e, s * 0.008)); hush(line(g, [a * h, b * h, -h], [a * h, b * h, h], e, s * 0.008)); }
    for (const q of [h * 0.66, h * 0.34]) { hush(tube(g, [[-q, h + 0.003, -q], [q, h + 0.003, -q]], s * 0.006, d)); hush(tube(g, [[q, h + 0.003, -q], [q, h + 0.003, q]], s * 0.006, d)); hush(tube(g, [[q, h + 0.003, q], [-q, h + 0.003, q]], s * 0.006, d)); hush(tube(g, [[-q, h + 0.003, q], [-q, h + 0.003, -q]], s * 0.006, d)); }
  }
  return g;
}
export function elementCard(p, x, z, k, color) {
  const g = grp(p, x, 0, z); box(g, 1.15, 0.06, 1.55, matte(0xf5ead0, { roughness: 0.9 }), 0, 0.03, 0, 0.025);
  box(g, 0.92, 0.008, 0.2, matte(color), 0, 0.064, -0.52, 0.002);
  const cir = cyl(g, 0.2, 0.2, 0.008, matte(color), 0, 0.064, -0.05, 40); cir.userData.k = 1;
  torus(g, 0.3, 0.012, matte(0x8a7a5c), 0, 0.064, -0.05).rotation.x = H;
  for (let i = 0; i < 3; i++) box(g, 0.78 - (i % 2) * 0.2 - 0.05 * seed(i + k), 0.006, 0.035, matte(0x8a7a5c), -(i % 2) * 0.1, 0.064, 0.36 + i * 0.13, 0.001);
  return g;
}
export function emptySlot(p, x, z) {
  const m = matte(0xb4512e);
  for (let i = 0; i < 6; i++) for (const k of [-1, 1]) box(p, 0.1, 0.02, 0.05, m, x - 0.46 + i * 0.184, 0.012, z + k * 0.775, 0.004);
  for (let i = 0; i < 8; i++) for (const k of [-1, 1]) box(p, 0.05, 0.02, 0.11, m, x + k * 0.575, 0.012, z - 0.68 + i * 0.194, 0.004);
}
export function firework(p, x, y, z, R, color, k = 1) {
  const c = flat(color), c2 = flat(new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.6));
  N(30, i => { const a = i * 2 * PI / 30 + seed(i + k) * 0.12, r = R * (0.8 + 0.3 * seed(i + k * 3)), P = t => [x + r * t * cos(a), y + r * t * sin(a) - R * 0.22 * t * t, z];
    hush(tube(p, [P(0.45), P(0.62), P(0.8), P(0.97)], 0.014, c, { n: 12 })); hush(ball(p, ...P(1), 0.042, 0.042, 0.042, c2)); if (i % 2) hush(ball(p, ...P(0.28), 0.022, 0.022, 0.022, c)); });
  hush(cloud(p, x, y, z - 0.3, R * 1.7, 0.28, color));
}
export function neonTube(p, pts, color, r = 0.07, closed = false) {
  const P = closed ? [...pts, pts[0], pts[1]] : pts;
  hush(tube(p, P, r, flat(new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.45)), { curve: 'catmullrom', n: 200 }));
  od(hush(tube(p, P, r * 1.9, tr(color, 0.42, { emissive: color, emissiveIntensity: 0.9 }), { curve: 'catmullrom', n: 200 })), 8);
  for (const e of closed ? [pts[0]] : [pts[0], pts[pts.length - 1]]) cyl(p, r * 1.7, r * 1.7, 0.2, matte(0x2c333c), ...e, 20);
}
