// 교재 그림용 3D 부품: 혼합물의 분리(알갱이, 체, 분별 깔때기, 스포이트, 거름종이, 증발 접시, 기울인 비커).
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-water.js';
import * as K from './parts-gas.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh } = P;
const { seed, ball } = A;
const { N, tr, od, hush, vessel } = K;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;

// 알갱이 여러 개를 한 번에. list = [[x, y, z, a, b, c, 색, 도는 각]]
export function grains(p, list, geo, mat) {
  const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color();
  list.forEach(([x, y, z, a, b, d, k, r = 0, t = 0], i) => { o.position.set(x, y, z); o.scale.set(a, b, d); o.rotation.set(t, r, t * 0.5); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(k)); });
  m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); m.computeBoundingBox(); p.add(m); return m;
}
const round = () => new THREE.SphereGeometry(1, 20, 14);
const tiny = () => new THREE.IcosahedronGeometry(1, 1);
const rough = () => { const g = new THREE.IcosahedronGeometry(1, 1), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.32 * (seed(Math.round(v.x * 31) + Math.round(v.y * 57) * 3 + Math.round(v.z * 89) * 7) - 0.5); a.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g; };
const pick = (list, i) => list[Math.floor(seed(i * 7.13 + 3) * list.length) % list.length];
// 종류: r 반지름, s 모양 비율, c 색들, geo, mat
export const KIND = {
  bean: { r: 0.25, s: [1.08, 0.94, 0.94], c: [0xe6c97e, 0xdfbe6c, 0xedd393], geo: round, mat: () => paint(0xffffff, { roughness: 0.55 }), eye: 0x8a5a2a },
  azuki: { r: 0.14, s: [1.45, 0.98, 0.98], c: [0x8c2f2a, 0x7a2623, 0x99382e], geo: round, mat: () => paint(0xffffff, { roughness: 0.4 }), eye: 0xf3ead8 },
  millet: { r: 0.055, s: [1, 0.92, 1], c: [0xf0c94a, 0xe8bb36, 0xf5d668], geo: tiny, mat: () => matte(0xffffff) },
  sand: { r: 0.034, s: [1.1, 0.85, 1], c: [0xd9bd85, 0xc9a86c, 0xe6cf9c, 0xb8955c, 0x9d8260], geo: tiny, mat: () => matte(0xffffff) },
  gravel: { r: 0.22, s: [1.2, 0.82, 1], c: [0x8f8a82, 0x6f6c68, 0xaaa196, 0x9a826a, 0xbab3a8], geo: rough, mat: () => matte(0xffffff, { flatShading: true }) },
  bead: { r: 0.17, s: [1, 1, 1], c: [0xc9d2dc], geo: round, mat: () => metal(0xffffff, { roughness: 0.18 }) },
  salt: { r: 0.04, s: [1, 1, 1], c: [0xffffff, 0xf4f6f8, 0xeef2f5], geo: () => new THREE.BoxGeometry(1.5, 1.5, 1.5), mat: () => paint(0xffffff, { roughness: 0.25 }) },
  charcoal: { r: 0.13, s: [1.2, 0.8, 1], c: [0x26231f, 0x1b1916, 0x36322d], geo: rough, mat: () => matte(0xffffff, { flatShading: true }) },
};
// 알갱이를 자리 목록에 뿌린다. at = [[x,y,z], …]
export function put(p, kind, at, { k = 1, q = 0 } = {}) {
  if (!at.length) return;
  const t = KIND[kind], list = at.map(([x, y, z], i) => { const f = k * t.r * (0.86 + 0.28 * seed(i + q + 1)); return [x, y, z, f * t.s[0], f * t.s[1], f * t.s[2], pick(t.c, i + q), seed(i + q + 2) * 2 * PI, (seed(i + q + 4) - 0.5) * 0.7]; });
  grains(p, list, t.geo(), t.mat());
  if (t.eye && k >= 0.9) { const e = list.map(([x, y, z, a, b, c, , r], i) => [x + (seed(i + 11) - 0.5) * a * 0.5, y + b * 0.95, z + c * 0.15, a * 0.42, b * 0.1, c * 0.13, t.eye, r, 0]); grains(p, e, tiny(), matte(0xffffff)); }
}
const spot = (i, n, q) => [i * 2.39996 + seed(i + q) * 0.9, sqrt((i + 0.5) / n)];
// 봉긋하게 쌓은 더미. n 겉에 보이는 알갱이 수
export function heap(p, kind, x, y, z, R, h, n, { core = true, k = 1, q = 0 } = {}) {
  const t = KIND[kind], r = t.r * k;
  if (core) lathe(p, [[0, 0], [R * 0.95, 0], [R * 0.8, h * 0.28], [R * 0.45, h * 0.68], [0, h * 0.88]], matte(t.c[1] ?? t.c[0]), x, y, z, 40);
  put(p, kind, N(n, i => { const [a, f] = spot(i, n, q), rr = f * R; return [x + rr * cos(a), y + Math.max(r * 0.6, h * (1 - (rr / R) ** 1.6) + r * 0.25 * seed(i + 9 + q)), z + rr * sin(a)]; }), { k, q });
}
// 바닥에 한 겹 흩어 놓기
export const spread = (p, kind, x, y, z, R, n, { q = 0, k = 1 } = {}) => put(p, kind, N(n, i => { const [a, f] = spot(i, n, q); return [x + f * R * cos(a), y + KIND[kind].r * k * KIND[kind].s[1] * (1 + 0.5 * seed(i + q + 6)), z + f * R * sin(a)]; }), { k, q });
// 여러 가지가 골고루 섞인 더미
export function mix(p, x, y, z, R, h, parts, { q = 0 } = {}) {
  const base = parts[parts.length - 1][0]; lathe(p, [[0, 0], [R * 0.93, 0], [R * 0.76, h * 0.27], [R * 0.42, h * 0.62], [0, h * 0.8]], matte(KIND[base].c[0]), x, y, z, 40);
  parts.forEach(([kind, n], j) => put(p, kind, N(n, i => { const [a, f] = spot(i, n, q + j * 31), rr = f * R * (0.98 - 0.03 * j); return [x + rr * cos(a + j), y + Math.max(KIND[kind].r * 0.7, h * (1 - (rr / R) ** 1.6) + KIND[kind].r * (0.2 + 0.5 * seed(i + j))), z + rr * sin(a + j)]; }), { q: q + j * 17 }));
}
// 접시와 그릇
export function plate(p, x, z, r = 1.3, c = 0xfbf8f0, y = 0) { const g = grp(p, x, y, z); lathe(g, [[0, 0.02], [r * 0.72, 0.02], [r, 0.24], [r + 0.06, 0.26], [r * 0.76, 0], [0, 0]], paint(c, { side: THREE.DoubleSide })); return g; }
export function bowl(p, x, z, r = 1.5, h = 1, c = 0xf1ece0, y = 0) { const g = grp(p, x, y, z); lathe(g, [[0, 0.06], [r * 0.6, 0.06], [r * 0.9, h * 0.45], [r, h], [r + 0.09, h + 0.02], [r + 0.02, h * 0.55], [r * 0.7, 0], [0, 0]], paint(c, { side: THREE.DoubleSide })); return g; }
// 체. gap 눈의 크기(줄 사이), 바닥은 y
export function sieve(p, x, y, z, { r = 1.7, h = 0.55, gap = 0.4, wood = 0xc9975a, handle = false } = {}) {
  const g = grp(p, x, y, z), w = matte(wood, { side: THREE.DoubleSide });
  lathe(g, [[r, 0], [r + 0.12, 0], [r + 0.12, h], [r, h], [r, 0]], w);
  for (const q of [0.02, h]) { const t = torus(g, r + 0.07, 0.05, matte(0x9a6a3a), 0, q, 0); t.rotation.x = H; }
  const m = metal(0x8d98a3, { roughness: 0.4 }), t = Math.max(0.012, Math.min(0.022, gap * 0.06)), n = Math.floor(r / gap);
  for (let i = -n; i <= n; i++) { const a = i * gap, l = sqrt(r * r - a * a); if (l < 0.05) continue; line(g, [a, 0.04, -l], [a, 0.04, l], m, t); line(g, [-l, 0.055, a], [l, 0.055, a], m, t); }
  if (handle) for (const s of [-1, 1]) { const b = box(g, 0.7, 0.14, 0.34, matte(0x9a6a3a), s * (r + 0.42), h * 0.7, 0, 0.06); b.userData.k = 1; }
  return g;
}
// 분별 깔때기 옆모양
const SEP = [[0.1, 0], [0.1, 0.75], [0.14, 1.0], [0.42, 1.5], [0.86, 2.4], [1.04, 3.05], [0.98, 3.55], [0.7, 3.95], [0.28, 4.18], [0.26, 4.55]];
const sepR = y => { for (let i = 1; i < SEP.length; i++) if (y <= SEP[i][1]) { const [a, b] = SEP[i - 1], [c, d] = SEP[i]; return a + (c - a) * (y - b) / (d - b || 1); } return 0.26; };
const body = (p, y0, y1, color, o) => { const q = N(25, i => { const y = y0 + (y1 - y0) * i / 24; return [Math.max(0.02, sepR(y) - 0.035), y]; }); od(lathe(p, [[0, y0], ...q, [0, y1]], tr(color, o, { side: THREE.FrontSide })), 2); od(cyl(p, q.at(-1)[0], q.at(-1)[0], 0.014, tr(color, Math.min(0.95, o + 0.18)), 0, y1, 0), 3); };
// water·oil: 아래층·위층의 윗면 높이(0이면 없음). open 꼭지를 연 상태, cap 마개를 막은 상태
export function sepFunnel(p, x, y, z, { water = 2.35, oil = 3.25, open = false, cap = true } = {}) {
  const g = grp(p, x, y, z), low = 0.72;
  if (water) body(g, low, water, 0x55b4e6, 0.72);
  if (oil > (water || low)) body(g, water || low, oil, 0xf0b417, 0.82);
  if (open && water) od(cyl(g, 0.05, 0.05, low + 0.05, tr(0x55b4e6, 0.85), 0, low / 2, 0), 2);
  vessel(g, SEP, { o: 0.2, lip: 0.04 });
  const k = cyl(g, 0.17, 0.2, 0.62, tr(0x9cc7d6, 0.75), 0, 0.52, 0); k.rotation.x = H;
  const hd = box(g, open ? 0.17 : 0.82, open ? 0.82 : 0.17, 0.12, paint(0x2f6b4a), 0, 0.52, 0.38, 0.07); hd.userData.k = 1;
  if (cap) { cyl(g, 0.3, 0.23, 0.3, tr(0x9cc7d6, 0.85), 0, 4.62, 0); ball(g, 0, 4.82, 0, 0.28, 0.14, 0.28, tr(0x9cc7d6, 0.85)); }
  return g;
}
// 스포이트. fill 안에 든 액체 높이, color 액체 색
export function dropper(p, x, y, z, { fill = 0.9, color = 0xf0b417, rot = 0, s = 1, squeeze = false } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = rot; g.scale.setScalar(s);
  if (fill) od(lathe(g, [[0, 0.04], [0.04, 0.04], [0.1, 0.55], [0.1, fill], [0, fill]], tr(color, 0.9)), 2);
  vessel(g, [[0.05, 0], [0.13, 0.55], [0.13, 2.3], [0.17, 2.36]], { o: 0.26, lip: 0.03, t: 0.012 });
  lathe(g, [[0, 2.34], [0.2, 2.34], [0.2, 2.56], [0.15, 2.62], [squeeze ? 0.17 : 0.29, 2.95], [squeeze ? 0.19 : 0.25, 3.25], [0.1, 3.42], [0, 3.44]], paint(0xb4512e, { roughness: 0.55 }));
  return g;
}
// 깔때기 속의 거름종이(깔때기 좌표 안에서)
export function paper(f, { top = 1.2, residue = false, wet = 0 } = {}) {
  const m = matte(0xfffaf0, { side: THREE.DoubleSide, transparent: true, opacity: 0.93 });
  od(lathe(f, [[0.02, 0.1], [top * 0.8, top]], m, 0, 0, 0, 64), 3);
  const e = torus(f, top * 0.8, 0.014, matte(0xd8cfbd), 0, top, 0); e.rotation.x = H;
  line(f, [-0.02, 0.14, 0.04], [-top * 0.56, top, top * 0.56], matte(0xcfc4ac), 0.014);
  if (residue) spread(f, 'sand', 0, 0.3, 0, 0.3, 130, { q: 3 });
  return f;
}
// 증발 접시(흰 사기)
export function evapDish(p, x, y, z, { r = 1.15, water = 0, salt = 0, boil = false } = {}) {
  const g = grp(p, x, y, z);
  lathe(g, [[0, 0.1], [r * 0.55, 0.11], [r * 0.86, 0.34], [r, 0.66], [r + 0.08, 0.68], [r + 0.02, 0.52], [r * 0.78, 0.12], [r * 0.45, 0], [0, 0]], paint(0xf8f6ef, { side: THREE.DoubleSide }));
  const R = v => r * (v < 0.34 ? 0.55 + 0.31 * (v - 0.11) / 0.23 : 0.86 + 0.14 * (v - 0.34) / 0.32);
  if (water) { od(cyl(g, R(water) - 0.03, r * 0.55, water - 0.12, tr(0x9fd6ee, 0.66), 0, (water + 0.12) / 2, 0), 2); od(cyl(g, R(water) - 0.03, R(water) - 0.03, 0.012, tr(0xd5eff9, 0.75), 0, water, 0), 3); }
  if (boil) N(22, i => { const [a, f] = spot(i, 22, 5), s = 0.05 + 0.06 * seed(i); od(ball(g, f * r * 0.6 * cos(a), (water || 0.2) + 0.02, f * r * 0.6 * sin(a), s, s * 0.8, s, tr(0xffffff, 0.92)), 4); });
  if (salt) { const n = salt; put(g, 'salt', N(n, i => { const [a, f] = spot(i, n, 8), rr = f * r * (water ? 0.5 : 0.74); return [rr * cos(a), 0.13 + 0.28 * (rr / r) ** 2 + 0.04 * seed(i), rr * sin(a)]; })); }
  return g;
}
// 기울인 비커 속 액체: 윗면이 수평이 되게 만든다
export function tiltWater(p, x, y, z, { r, h, ang, level, color = 0x8ecbe6, opacity = 0.62 }) {
  const geo = new THREE.CylinderGeometry(r - 0.05, r - 0.05, h - 0.1, 72, 80); geo.translate(0, h / 2, 0); geo.rotateZ(ang); geo.translate(x, y, z);
  const a = geo.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > level) a.setY(i, level);
  geo.computeVertexNormals(); return od(mesh(p, geo, tr(color, opacity)), 2);
}
// 물줄기
export const stream = (p, pts, r = 0.06, color = 0x7cc4e6) => od(hush(tube(p, pts, r, tr(color, 0.82), { n: 60 })), 4);
export function magnet(p, x, y, z, { len = 2.6, rot = 0 } = {}) { const g = grp(p, x, y, z); g.rotation.z = rot; box(g, len / 2, 0.42, 0.42, paint(0xdf3a33), -len / 4, 0, 0, 0.07); box(g, len / 2, 0.42, 0.42, paint(0x2166cc), len / 4, 0, 0, 0.07); return g; }

// 굵기가 있는 팔·손가락(끝은 둥글게)
const limb = (p, pts, rad, mat) => { const r = rad[0]; P.tube(p, pts, r, mat, { n: 30 }); for (const q of [pts[0], pts[pts.length - 1]]) A.ball(p, ...q, r, r, r, mat); };
// 물건을 받쳐 든 손(소매까지). 손끝은 +z 쪽.
export const hand = (p, x, y, z, { s = 1, sleeve = 0x2f6b4a, rot = [0, 0, 0], curl = 0.4 } = {}) => { const g = P.grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(...rot); const k = P.matte(0xf3cda6); A.ball(g, 0, 0, 0, 0.34, 0.16, 0.36, k); for (let i = 0; i < 4; i++) limb(g, [[-0.22 + i * 0.145, 0, 0.26], [-0.23 + i * 0.155, 0.03, 0.55], [-0.23 + i * 0.155, -0.04 - 0.24 * curl, 0.76 - 0.08 * curl]], [0.085, 0.08, 0.07], k, 16); limb(g, [[0.26, 0, 0], [0.46, -0.02, 0.2], [0.46, -0.1 * curl - 0.05, 0.4]], [0.1, 0.085, 0.075], k, 16); limb(g, [[0, 0, -0.2], [0, 0.03, -0.6], [0, 0.06, -1.3]], [0.2, 0.19, 0.24], k, 16); limb(g, [[0, 0.05, -0.85], [0, 0.07, -1.2], [0, 0.1, -1.75]], [0.27, 0.29, 0.32], P.matte(sleeve), 16); return g; };
