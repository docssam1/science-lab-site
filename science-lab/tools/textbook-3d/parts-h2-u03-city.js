// 고1 통합과학2 3단원 3D 부품(4): 하수 시료 뜨기, 기상 관측망, 1854년 런던 물 펌프와 거리, 감염 예방 생활.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { N, mix, ss, fbm, noise, grass, tree, house, child, boulder, pebble } from './parts-land.js';
import { seed, ball, drop } from './parts-water.js';
import { person, quiet } from './parts-s62-u04.js';
import { hand } from './parts-s51-u04.js';
import { floorBoards, windowFrame } from './parts-h2-u03-iot.js';
import { cougher, droplets } from './parts-m32-u03.js';
import * as H1 from './parts-h1-u01.js';
import { satellite } from './parts-m12-u01.js';
import { slab, clear, dipper, sampleBottle, DIRTY } from './parts-h2-u03.js';

const { sin, cos, sqrt, abs, max, min, atan2, floor, PI, hypot } = Math, H = PI / 2, GA = 2.39996;
const V = a => new THREE.Vector3(...a);
const od = (m, n) => { m.renderOrder = n; return m; };
const WHITE = () => paint(0xf2f3f0, { roughness: 0.3 }), GREEN = () => paint(0x2f6b4a, { roughness: 0.34 }), DARK = () => paint(0x2a3036, { roughness: 0.4 });
const lamp = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });

// ── 하수 시료 뜨기: 길과 땅의 단면, 하수 관로, 맨홀, 긴 손잡이 컵
export function sewageScene(p) {
  const W = 9.6, D = 2.8, bot = -4.6, sx = 0.9, sw = 0.75;
  const s = new THREE.Shape(); s.moveTo(-W / 2, bot); s.lineTo(W / 2, bot); s.lineTo(W / 2, 0); s.lineTo(sx + sw, 0); s.lineTo(sx + sw, -2.15); s.lineTo(2.9, -2.15); s.quadraticCurveTo(3.55, -2.3, 3.55, -3.0); s.lineTo(3.55, -3.9); s.lineTo(-3.0, -3.9); s.lineTo(-3.0, -3.0); s.quadraticCurveTo(-3.0, -2.2, -2.2, -2.15); s.lineTo(sx - sw, -2.15); s.lineTo(sx - sw, 0); s.lineTo(-W / 2, 0); s.lineTo(-W / 2, bot);
  const geo = new THREE.ExtrudeGeometry(s, { depth: D, bevelEnabled: false, curveSegments: 24 }); geo.translate(0, 0, -D / 2); mesh(p, geo, matte(0xb48a5e, { roughness: 1 }));
  N(330, i => { const x = (seed(i * 1.3 + 2) - 0.5) * (W - 0.2), y = bot + 0.1 + seed(i * 2.3) * (-bot - 0.6); if (x > -3.3 && x < 3.85 && y > -4.15 && y < -1.9) return; if (abs(x - sx) < sw + 0.25 && y > -2.3) return; const r = 0.04 + 0.08 * seed(i + 6); quiet(ball(p, x, y, D / 2 + 0.005, r * 1.3, r, 0.025, matte([0x8f6a45, 0xcfae80, 0x9a8a74, 0x7d5a3a][i % 4]))); });
  for (const [x0, x1] of [[-W / 2, sx - sw], [sx + sw, W / 2]]) { box(p, x1 - x0, 0.34, 0.03, matte(0x8d8578), (x0 + x1) / 2, -0.17, D / 2 + 0.01, 0.004); box(p, x1 - x0 - 0.02, 0.12, D, matte(0x5d646b), (x0 + x1) / 2, 0.06, 0, 0.01); }
  const bk = [0x9c6a52, 0xab7a5e, 0x8a5c48];
  for (let j = 0; j < 8; j++) for (let i = 0; i < 16; i++) { const x = -3.0 + (i + (j % 2) * 0.5) * 0.42 + 0.21, y = -3.82 + j * 0.22; if (x > 3.45) continue; box(p, 0.4, 0.2, 0.06, matte(bk[(i + j * 2) % 3]), x, y, -D / 2 + 0.03, 0.02); }
  box(p, 6.55, 2.0, 0.05, matte(0x3e2f27), 0.27, -3.0, -D / 2 - 0.02, 0.01);
  for (let j = 0; j < 10; j++) for (const k of [-1, 1]) box(p, 0.06, 0.2, 0.55, matte(bk[j % 3]), sx + k * (sw - 0.03), -0.2 - j * 0.21, -D / 2 + 0.3 + (j % 2) * 0.2, 0.012);
  for (let j = 0; j < 6; j++) { line(p, [sx + sw - 0.04, -0.4 - j * 0.34, -0.55], [sx + sw - 0.3, -0.4 - j * 0.34, -0.55], metal(0x6d767e), 0.03); line(p, [sx + sw - 0.3, -0.4 - j * 0.34, -0.55], [sx + sw - 0.3, -0.4 - j * 0.34, -0.15], metal(0x6d767e), 0.03); line(p, [sx + sw - 0.3, -0.4 - j * 0.34, -0.15], [sx + sw - 0.04, -0.4 - j * 0.34, -0.15], metal(0x6d767e), 0.03); }
  box(p, 6.5, 0.22, D - 0.04, matte(0x8d8578), 0.27, -3.8, 0, 0.02);
  const lv = -3.2;
  od(quiet(box(p, 6.5, lv + 3.69, D - 0.06, clear(DIRTY, 0.78, { side: THREE.FrontSide }), 0.27, (lv - 3.69) / 2, -0.01, 0.01)), 2);
  const top = new THREE.PlaneGeometry(6.5, D - 0.06, 120, 40), a = top.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.03 * sin(a.getX(i) * 6 + a.getY(i) * 2) + 0.018 * sin(a.getX(i) * 13 - a.getY(i) * 8)); top.computeVertexNormals();
  const t = od(quiet(mesh(p, top, clear(0xb8aa84, 0.6), 0.27, lv + 0.005, -0.01)), 3); t.rotation.x = -H;
  for (let i = 0; i < 40; i++) { const x = -2.8 + 6.1 * seed(i + 1), y = -3.65 + 0.4 * seed(i * 3 + 2); od(quiet(ball(p, x, y, D / 2 - 0.02, 0.05, 0.028, 0.01, matte([0x6f5e42, 0x8a7a55][i % 2]))), 4); }
  for (const x of [-2.2, -0.6, 2.4]) quiet(line(p, [x, lv + 0.04, D / 2 - 0.2], [x + 0.75, lv + 0.04, D / 2 - 0.2], lamp(0xe9e2c8), 0.014));
  for (const k of [-1, 1]) box(p, 0.14, 0.09, D, metal(0x6d767e, { roughness: 0.5 }), sx + k * (sw + 0.05), 0.14, 0, 0.025);
  const lid = grp(p, 2.95, 0.24, -0.35); cyl(lid, 0.82, 0.82, 0.12, metal(0x70787f, { roughness: 0.55 }), 0, 0, 0, 48); for (const r of [0.66, 0.44, 0.22]) torus(lid, r, 0.028, metal(0x525a61), 0, 0.062, 0).rotation.x = H; N(12, i => { const q = i / 12 * 2 * PI; line(lid, [0.24 * cos(q), 0.065, 0.24 * sin(q)], [0.76 * cos(q), 0.065, 0.76 * sin(q)], metal(0x525a61), 0.022); });
  box(p, 2 * sw + 0.04, 2.3, 0.05, matte(0x3e2f27), sx, -1.12, -D / 2 - 0.02, 0.01);
  for (let j = 0; j < 10; j++) for (let i = 0; i < 4; i++) { const x = sx - sw + (i + 0.5 + (j % 2) * 0.5) * sw / 2; if (x > sx + sw - 0.1) continue; box(p, sw / 2 - 0.025, 0.2, 0.06, matte(bk[(i + j) % 3]), x, -2.04 + j * 0.21, -D / 2 + 0.03, 0.02); }
  const wk = grp(p, -0.5, 0.12, 0.55); wk.rotation.y = H * 0.82; wk.updateMatrix();
  const end = V([sx + 0.1, lv + 0.04, 0.55]), g1 = V([-0.08, 1.2, 0.55]), u = end.clone().applyMatrix4(wk.matrix.clone().invert()).sub(g1).normalize(), g2 = g1.clone().addScaledVector(u, 0.34);
  person(wk, 0, 0, { hat: 'cap', hatColor: 0xf2b21f, mask: true, shirt: 0x2f6b4a, hair: 0x2f2620, hip: [0, 0.74, -0.14], chest: [0, 1.34, 0.12], head: [0, 1.9, 0.3], knees: [[-0.24, 0.14, 0.18], [0.24, 0.72, 0.46]], feet: [[-0.24, 0.1, -0.52], [0.24, 0.1, 0.38]], hands: [g1.toArray(), g2.toArray()], elbows: [[-0.46, 1.1, 0.24], [0.46, 0.98, 0.3]] });
  torus(wk, 0.45, 0.04, paint(0xf2b21f), 0, 2.07, 0.26).rotation.x = H - 0.12;
  const start = g1.clone().addScaledVector(u, -0.28).applyMatrix4(wk.matrix);
  const d2 = end.clone().sub(start).normalize();
  const at = dipper(p, start.toArray(), end.toArray());
  const cone = (x, z) => { const c = grp(p, x, 0.12, z); box(c, 0.56, 0.07, 0.56, matte(0xd85a2a), 0, 0.035, 0, 0.02); lathe(c, [[0.22, 0.07], [0.04, 0.95], [0, 0.97]], matte(0xe86a2e), 0, 0, 0, 32); lathe(c, [[0.165, 0.33], [0.115, 0.54]], matte(0xf7f5ee), 0, 0, 0, 32).scale.set(1.04, 1, 1.04); };
  cone(-3.9, 0.7); cone(4.3, 0.7); cone(2.1, -1.1);
  const cs = grp(p, -2.9, 0.12, -0.3); slab(cs, 1.5, 0.9, 0.5, 0.12, paint(0x3f7fb0), 0, 0, 0, 0.05); for (const x of [-0.42, 0.1]) sampleBottle(cs, x, 0.5, 0.05, { level: 1.1, capOn: true }).scale.setScalar(0.42); slab(cs, 1.54, 0.16, 0.6, 0.06, paint(0x2f6b8a), 0, 0.3, -0.5, 0.04);
  return { worker: [-0.5, 2.5, 0.55], pole: [start.x + 0.9 * d2.x, start.y + 0.9 * d2.y, start.z + 0.9 * d2.z], cup: [at.cup[0], at.cup[1], at.cup[2]], water: [-1.9, lv, D / 2], sewer: [2.9, -3.55, D / 2], manhole: [sx + sw, 0.2, 0.3], lid: [2.95, 0.34, -0.35], box: [-2.9, 1.1, 0.1] };
}

// ── 기상 레이더
export function radar(p, x, z, { s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  lathe(g, [[1.6, 0], [1.6, 0.2], [1.25, 0.24], [1.22, 1.3], [1.3, 1.36], [0, 1.4]], matte(0xd9d2c4), 0, 0, 0, 8);
  box(g, 0.5, 0.8, 0.06, matte(0x8a5a35), 0, 0.64, 1.15, 0.02); ball(g, 0.14, 0.62, 1.2, 0.035, 0.035, 0.035, metal(0xd9b357));
  lathe(g, [[0.78, 1.36], [0.7, 1.55], [0.66, 3.5], [0.74, 3.7], [0, 3.72]], matte(0xeeeae0), 0, 0, 0, 8);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const a = i * H + PI / 8 * (j % 2); const w = box(g, 0.26, 0.34, 0.05, paint(0x3b5870, { roughness: 0.1 }), 0.66 * sin(a), 1.95 + j * 0.62, 0.66 * cos(a), 0.01); w.rotation.y = a; }
  lathe(g, [[0, 3.66], [1.12, 3.68], [1.14, 3.82], [0, 3.84]], matte(0xb9b4a8), 0, 0, 0, 32);
  N(16, i => { const a = i / 16 * 2 * PI; line(g, [1.08 * cos(a), 3.84, 1.08 * sin(a)], [1.08 * cos(a), 4.2, 1.08 * sin(a)], metal(0x8d979f), 0.022); }); torus(g, 1.08, 0.024, metal(0x8d979f), 0, 4.2, 0).rotation.x = H;
  cyl(g, 0.62, 0.72, 0.5, metal(0x9aa5ad), 0, 4.06, 0, 32);
  const R = 1.34, cy = 5.3, ico = new THREE.IcosahedronGeometry(R, 2);
  const cap = new THREE.SphereGeometry(R * 0.992, 72, 48, 0, 2 * PI, 0, PI * 0.86); mesh(g, cap, paint(0xf4f4f1, { roughness: 0.34 }), 0, cy, 0);
  const e = new THREE.EdgesGeometry(ico, 1).attributes.position, seam = matte(0xbcc3c6);
  for (let i = 0; i < e.count; i += 2) { const a = V([e.getX(i), e.getY(i), e.getZ(i)]), b = V([e.getX(i + 1), e.getY(i + 1), e.getZ(i + 1)]); if (a.y < -R * 0.82 || b.y < -R * 0.82) continue; const m = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R); tube(g, [[a.x, a.y + cy, a.z], [m.x, m.y + cy, m.z], [b.x, b.y + cy, b.z]], 0.012, seam, { n: 8 }); }
  line(g, [0, cy + R - 0.02, 0], [0, cy + R + 0.45, 0], metal(), 0.02); ball(g, 0, cy + R + 0.48, 0, 0.055, 0.055, 0.055, lamp(0xe25b4a));
  return { dome: [x, (cy + 0.3) * s, z + R * s], tower: [x + 0.7 * s, 2.4 * s, z + 0.2 * s], top: [x, (cy + R) * s, z] };
}
export function radarHill(p) {
  lathe(p, [[0, -0.5], [4.3, -0.5], [4.4, -0.1], [4.2, 0], [0, 0.04]], matte(0x97b866), 0, 0, 0, 120);
  grass(p, [-4, 4, -4, 4], { n: 1700, size: 0.13, skip: (x, z) => hypot(x, z) > 4.1 || hypot(x, z) < 1.75 });
  const at = radar(p, 0, 0);
  for (const [x, z, s, k] of [[-3.0, -0.8, 0.95, 0], [-2.2, -2.3, 0.75, 1], [2.9, -1.4, 1.05, 1], [3.3, 0.6, 0.7, 0], [-3.3, 1.4, 0.6, 0]]) tree(p, x, 0, z, s, k ? 'pine' : undefined);
  return at;
}
export function miniBuoy(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const steel = metal(0xb9c2cc, { roughness: 0.25 });
  lathe(g, [[0.001, -0.62], [0.55, -0.56], [0.95, -0.22], [1.04, 0.1], [1.0, 0.36], [0.78, 0.5], [0.001, 0.54]], paint(0xf2b21f, { roughness: 0.3 }), 0, 0, 0, 48);
  torus(g, 1.04, 0.09, matte(0x33404c), 0, 0.12, 0).rotation.x = H;
  for (let i = 0; i < 4; i++) { const a = i * H + 0.6; line(g, [0.6 * cos(a), 0.5, 0.6 * sin(a)], [0.22 * cos(a), 1.7, 0.22 * sin(a)], steel, 0.05); }
  torus(g, 0.42, 0.035, steel, 0, 1.1, 0).rotation.x = H; cyl(g, 0.34, 0.34, 0.1, steel, 0, 1.72, 0, 24);
  for (const k of [-1, 1]) { const q = grp(g, k * 0.62, 0.98, 0.14); q.rotation.z = -k * 0.55; q.rotation.y = k * 0.3; box(q, 0.07, 0.72, 0.7, steel, 0, 0, 0, 0.015); box(q, 0.02, 0.62, 0.6, paint(0x24437a, { roughness: 0.15 }), k * 0.048, 0, 0, 0.005); }
  line(g, [0, 1.75, 0], [0, 2.8, 0], steel, 0.055);
  const v = grp(g, 0, 2.8, 0); line(v, [-0.6, 0, 0], [0.6, 0, 0], matte(0x33404c), 0.04); const tip = mesh(v, new THREE.ConeGeometry(0.12, 0.28, 20), paint(0xc9472f), 0.7, 0, 0); tip.rotation.z = -H; box(v, 0.32, 0.36, 0.035, paint(0xc9472f), -0.55, 0.06, 0, 0.012);
  ball(g, 0.3, 1.9, 0.14, 0.16, 0.15, 0.16, clear(0x8fd0ea, 0.85)); cyl(g, 0.2, 0.2, 0.12, WHITE(), 0.3, 1.82, 0.14, 20);
  return g;
}
export function weatherNet(p) {
  const seaX = 2.6, D = 6.4;
  box(p, 9.6, 0.4, D, matte(0x97b866), seaX - 4.8, -0.2, 0, 0.05); box(p, 9.6, 0.7, D, matte(0xa8825a), seaX - 4.8, -0.74, 0, 0.05);
  box(p, 4.8, 0.28, D, matte(0xc9b184), seaX + 2.4, -0.95, 0, 0.04);
  od(quiet(box(p, 4.8, 0.84, D - 0.02, clear(0x6fbfe6, 0.55, { side: THREE.FrontSide }), seaX + 2.4, -0.4, 0, 0.02)), 2);
  const top = new THREE.PlaneGeometry(4.8, D, 80, 100), a = top.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.05 * sin(a.getX(i) * 4 + a.getY(i) * 2.4) + 0.03 * sin(a.getX(i) * 9 - a.getY(i) * 6)); top.computeVertexNormals();
  const t = od(quiet(mesh(p, top, clear(0x8ed2f0, 0.72), seaX + 2.4, 0.04, 0)), 3); t.rotation.x = -H;
  N(26, i => { const z = -D / 2 + D * (i + 0.5) / 26; pebble(p, seaX + 0.04 + 0.1 * seed(i), -0.04, z, 0.1 + 0.08 * seed(i + 3), 0xd9c59a); });
  grass(p, [seaX - 9.4, seaX - 0.25, -3.0, 3.0], { n: 2400, size: 0.11, skip: (x, z) => hypot(x + 1.0, z - 1.2) < 1.85 });
  const hill = new THREE.SphereGeometry(1, 72, 36, 0, 2 * PI, 0, H), ha = hill.attributes.position; for (let i = 0; i < ha.count; i++) { const x = ha.getX(i), y = ha.getY(i), z = ha.getZ(i), k = 1 + 0.07 * fbm(x * 3, z * 3); ha.setXYZ(i, x * 2.5 * k, y * 1.35 * (1 - 0.35 * ss(0.75, 1, y)), z * 1.9 * k); } hill.computeVertexNormals(); mesh(p, hill, matte(0x86a857), -4.3, 0, -1.1);
  const rd = radar(p, -4.3, -1.1, { s: 0.46 }); const rg = p.children[p.children.length - 1]; rg.position.y = 1.12;
  for (const [x, z, s] of [[-6.4, 0.4, 0.7], [-2.4, -2.4, 0.75], [-6.3, -2.2, 0.85], [-1.4, -2.2, 0.55], [1.6, -2.6, 0.6]]) tree(p, x, 0, z, s, x < -5 ? 'pine' : undefined);
  const st = grp(p, -1.0, 0.1, 1.2); st.scale.setScalar(0.4); H1.station(st);
  house(p, 0.8, 0, -1.3, 0.62, { turn: -0.35 }); house(p, -4.6, 0, 2.0, 0.55, { turn: 0.5, roof: 0x3f7d63 });
  miniBuoy(p, 5.1, 0.12, 0.7, 0.66);
  const sat = grp(p, 1.5, 5.0, -0.8); sat.rotation.set(0.25, 0.45, 0.2); satellite(sat, 0, 0, 0, 1.0, {});
  return { satellite: [1.5, 5.6, -0.8], radar: [-4.3, 1.12 + rd.dome[1], -0.5], station: [-1.0, 1.7, 1.4], buoy: [5.1, 1.9, 0.8], sea: [5.9, 0.05, 2.4], house: [1.1, 0.42, -1.05] };
}

// ── 1854년 런던 거리의 물 펌프
export function cobbles(p, x, z, w, d, { y = 0 } = {}) {
  box(p, w, 0.3, d, matte(0x6d6a64), x, y - 0.17, z, 0.03);
  const nx = Math.round(w / 0.42), nz = Math.round(d / 0.34), cols = [0x9a968d, 0x8b877f, 0xa8a398, 0x7f7c76, 0xa39a8a];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const cx = x - w / 2 + (i + 0.25 + (j % 2) * 0.5) * w / nx, cz = z - d / 2 + (j + 0.5) * d / nz; if (cx > x + w / 2 - 0.1) continue; const k = i * 7 + j * 13; ball(p, cx + 0.04 * (seed(k) - 0.5), y - 0.045, cz + 0.03 * (seed(k + 1) - 0.5), w / nx * (0.42 + 0.08 * seed(k + 2)), 0.075 + 0.02 * seed(k + 3), d / nz * (0.42 + 0.07 * seed(k + 4)), matte(cols[k % 5], { roughness: 0.85 })); }
}
export function pump(p, x, z, { handle = true, turn = 0, s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; g.scale.setScalar(s);
  const iron = paint(0x2e4038, { roughness: 0.42, metalness: 0.4 }), dk = paint(0x222b28, { roughness: 0.5, metalness: 0.4 }), gold = metal(0xb89a54, { roughness: 0.4 });
  lathe(g, [[0, 0], [0.66, 0], [0.66, 0.16], [0.52, 0.22], [0.5, 0.42], [0.4, 0.5], [0.37, 0.7], [0.33, 0.78], [0.3, 2.4], [0.34, 2.46], [0.34, 2.56], [0.28, 2.62], [0.36, 2.74], [0.4, 3.35], [0.46, 3.4], [0.46, 3.52], [0.38, 3.56], [0.33, 3.72], [0.16, 3.86], [0.1, 3.94], [0.14, 4.02], [0.08, 4.12], [0, 4.14]], iron, 0, 0, 0, 56);
  for (const y of [0.44, 2.5, 3.46]) torus(g, y > 3 ? 0.46 : y > 2 ? 0.34 : 0.46, 0.028, gold, 0, y, 0).rotation.x = H;
  N(12, i => { const a = i / 12 * 2 * PI; line(g, [0.335 * cos(a), 0.86, 0.335 * sin(a)], [0.31 * cos(a), 2.32, 0.31 * sin(a)], dk, 0.022); });
  taper(g, [[0.3, 2.0, 0], [0.62, 2.02, 0], [0.9, 1.94, 0], [1.02, 1.74, 0]], 0.14, 0.11, iron); torus(g, 0.11, 0.032, gold, 1.02, 1.74, 0).rotation.x = H; cyl(g, 0.075, 0.075, 0.02, matte(0x0d1210), 1.02, 1.725, 0, 20); torus(g, 0.16, 0.035, gold, 0.34, 2.0, 0).rotation.y = H;
  for (const k of [-1, 1]) box(g, 0.12, 0.42, 0.05, dk, -0.42, 3.12, k * 0.1, 0.012);
  box(g, 0.16, 0.34, 0.16, matte(0x0d1210), -0.36, 3.1, 0, 0.01);
  if (handle) {
    cyl(g, 0.06, 0.06, 0.34, gold, -0.45, 3.14, 0, 16).rotation.x = H;
    tube(g, [[-0.26, 3.04, 0], [-0.45, 3.14, 0], [-0.82, 3.24, 0], [-1.14, 2.98, 0], [-1.28, 2.45, 0], [-1.36, 1.86, 0]], 0.062, dk, { n: 60 });
    ball(g, -1.38, 1.74, 0, 0.13, 0.13, 0.13, dk); ball(g, -0.26, 3.04, 0, 0.07, 0.07, 0.07, dk);
  }
  slab(g, 1.0, 0.8, 0.1, 0.1, matte(0x8d877c), 1.1, 0.02, 0, 0.03); for (let i = 0; i < 5; i++) box(g, 0.06, 0.03, 0.62, matte(0x4a463f), 0.78 + i * 0.16, 0.12, 0, 0.006);
  return { handle: [x - 1.3 * s, 2.3 * s, z], mount: [x - 0.45 * s, 3.15 * s, z + 0.12 * s], spout: [x + 1.05 * s, 1.8 * s, z], body: [x + 0.32 * s, 1.3 * s, z + 0.1 * s], top: [x, 3.9 * s, z], drain: [x + 1.4 * s, 0.14 * s, z + 0.2 * s] };
}
function taper(g, pts, r0, r1, mat) { const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), n = 30, m = 24; const geo = new THREE.TubeGeometry(c, n, 1, m, false), a = geo.attributes.position, q = new THREE.Vector3(); for (let i = 0; i <= n; i++) { const t = i / n, o = c.getPointAt(t), k = mix(r0, r1, t); for (let j = 0; j <= m; j++) { const v = i * (m + 1) + j; q.fromBufferAttribute(a, v).sub(o).multiplyScalar(k).add(o); a.setXYZ(v, q.x, q.y, q.z); } } geo.computeVertexNormals(); return mesh(g, geo, mat); }
export function bucket(p, x, y, z, { s = 1, water = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const n = 18;
  N(n, i => { const a = i / n * 2 * PI, st = grp(g, 0, 0, 0); st.rotation.y = -a; const q = box(st, 0.1, 0.86, 0.165, matte([0xa8723f, 0x9a6636, 0xb58048][i % 3]), 0.45, 0.43, 0, 0.02); q.rotation.z = -0.1; });
  cyl(g, 0.42, 0.42, 0.06, matte(0x8a5a35), 0, 0.06, 0, 36);
  for (const [y, r] of [[0.18, 0.475], [0.68, 0.525]]) torus(g, r, 0.028, metal(0x6d767e, { roughness: 0.5 }), 0, y, 0).rotation.x = H;
  if (water) cyl(g, 0.45, 0.45, 0.02, paint(0x8fb9c4, { roughness: 0.08, clearcoat: 1 }), 0, 0.7, 0, 36);
  tube(g, [[-0.53, 0.82, 0], [-0.36, 1.2, 0.04], [0, 1.34, 0.05], [0.36, 1.2, 0.04], [0.53, 0.82, 0]], 0.022, metal(0x6d767e));
  return g;
}
export function pumpScene(p, { handle = true } = {}) {
  cobbles(p, 0, 0, 5.4, 3.4);
  const at = pump(p, -0.2, -0.2, { handle });
  if (handle) { bucket(p, 0.85, 0.12, -0.2, { s: 0.85 }); od(quiet(cyl(p, 0.04, 0.055, 0.86, clear(0x9fd4ea, 0.85), 0.84, 1.3, -0.2, 16)), 4); }
  else {
    bucket(p, 1.5, 0.02, 0.75, { s: 0.85, water: false });
    const h = grp(p, -0.55, 0.12, 1.05), dk = paint(0x222b28, { roughness: 0.5, metalness: 0.4 }); h.rotation.y = 0.18;
    tube(h, [[-1.2, 0.02, 0.02], [-0.72, 0.03, -0.02], [-0.1, 0.03, 0.0], [0.35, 0.03, 0.14], [0.55, 0.03, 0.34]], 0.062, dk, { n: 50 }); ball(h, -1.3, 0.06, 0.02, 0.13, 0.11, 0.13, dk); ball(h, 0.55, 0.03, 0.34, 0.075, 0.075, 0.075, dk);
    at.removed = [-0.8, 0.2, 1.1]; delete at.handle;
  }
  return at;
}
export function brickHouse(p, x, z, { w = 2.6, h = 4.2, d = 1.4, c = 0xa9664a, roof = 0x4b4f57, floors = 2, door = true, sign = false } = {}) {
  const g = grp(p, x, 0, z);
  box(g, w, h, d, matte(0xc9bba6), 0, h / 2, 0, 0.02);
  const cols = [new THREE.Color(c), new THREE.Color(c).multiplyScalar(0.88), new THREE.Color(c).lerp(new THREE.Color(0xe6c3a0), 0.22)].map(v => v.getHex());
  const rows = Math.round(h / 0.16), nb = Math.round(w / 0.34);
  for (let j = 0; j < rows; j++) for (let i = 0; i <= nb; i++) { const bw = w / nb; let a = -w / 2 + (i - (j % 2) * 0.5) * bw, b = a + bw; a = max(a, -w / 2); b = min(b, w / 2); if (b - a < 0.05) continue; box(g, b - a - 0.025, h / rows - 0.025, 0.04, matte(cols[(i * 5 + j * 3) % 3]), (a + b) / 2, (j + 0.5) * h / rows, d / 2 + 0.012, 0.006); }
  const win = (wx, wy, ww, wh) => { box(g, ww + 0.14, wh + 0.14, 0.08, matte(0xe9e3d4), wx, wy, d / 2 + 0.04, 0.015); box(g, ww, wh, 0.05, paint(0x35495a, { roughness: 0.12 }), wx, wy, d / 2 + 0.072, 0.008); box(g, 0.045, wh, 0.03, matte(0xe9e3d4), wx, wy, d / 2 + 0.102, 0.004); for (const k of [-0.25, 0, 0.25]) box(g, ww, k ? 0.035 : 0.07, 0.03, matte(0xe9e3d4), wx, wy + k * wh, d / 2 + 0.103, 0.004); box(g, ww + 0.26, 0.09, 0.16, matte(0xbfb6a4), wx, wy - wh / 2 - 0.1, d / 2 + 0.07, 0.012); box(g, ww + 0.22, 0.16, 0.09, matte(0x8d5440), wx, wy + wh / 2 + 0.14, d / 2 + 0.05, 0.012); };
  const fh = (h - 0.3) / (floors + 1);
  for (let f = 1; f <= floors; f++) for (const k of [-1, 1]) win(k * w * 0.23, 0.35 + fh * f + fh * 0.42, w * 0.24, fh * 0.58);
  if (door) { const dx = -w * 0.22; box(g, 0.78, 1.44, 0.08, matte(0xe9e3d4), dx, 0.72, d / 2 + 0.04, 0.015); box(g, 0.62, 1.3, 0.05, matte(0x2f4a3c), dx, 0.66, d / 2 + 0.072, 0.01); for (const yy of [0.34, 0.9]) box(g, 0.42, 0.4, 0.03, matte(0x3d5d4c), dx, yy, d / 2 + 0.098, 0.008); ball(g, dx + 0.2, 0.66, d / 2 + 0.13, 0.04, 0.04, 0.04, metal(0xd9b357)); box(g, 0.95, 0.12, 0.34, matte(0x9a958a), dx, 0.06, d / 2 + 0.17, 0.02); win(w * 0.22, 0.82, w * 0.26, 0.86); }
  box(g, w + 0.14, 0.16, d + 0.14, matte(0xbfb6a4), 0, h + 0.06, 0, 0.025);
  const rs = new THREE.Shape(); rs.moveTo(-d / 2 - 0.06, 0); rs.lineTo(d / 2 + 0.06, 0); rs.lineTo(0, 0.85); rs.lineTo(-d / 2 - 0.06, 0);
  const rg = new THREE.ExtrudeGeometry(rs, { depth: w, bevelEnabled: false }); rg.translate(0, 0, -w / 2); rg.rotateY(H); mesh(g, rg, matte(roof), 0, h + 0.14, 0);
  for (let j = 1; j < 6; j++) { const t = j / 6; box(g, w + 0.02, 0.025, 0.03, matte(0x34373d), 0, h + 0.14 + 0.85 * t, (d / 2 + 0.06) * (1 - t) + 0.008, 0.004); }
  for (const k of [-1, 1]) { const cx = k * w * 0.32; box(g, 0.34, 0.85, 0.34, matte(c), cx, h + 0.85, -0.1, 0.02); box(g, 0.42, 0.09, 0.42, matte(0xbfb6a4), cx, h + 1.3, -0.1, 0.012); for (const q of [-0.09, 0.09]) cyl(g, 0.065, 0.08, 0.24, matte(0xc47a4e), cx + q, h + 1.46, -0.1, 16); }
  return g;
}
export function barrel(p, x, y, z, { s = 1, lying = false } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); if (lying) g.rotation.x = H;
  lathe(g, [[0, -0.55], [0.36, -0.55], [0.4, -0.52], [0.46, -0.3], [0.49, 0], [0.46, 0.3], [0.4, 0.52], [0.36, 0.55], [0, 0.55]], matte(0xa8723f), 0, 0, 0, 40);
  N(20, i => { const a = i / 20 * 2 * PI; tube(g, [[0.402 * cos(a), -0.52, 0.402 * sin(a)], [0.492 * cos(a), 0, 0.492 * sin(a)], [0.402 * cos(a), 0.52, 0.402 * sin(a)]], 0.008, matte(0x7a5030), { n: 16 }); });
  for (const [yy, r] of [[-0.45, 0.43], [-0.2, 0.478], [0.2, 0.478], [0.45, 0.43]]) torus(g, r, 0.022, metal(0x565e66, { roughness: 0.55 }), 0, yy, 0).rotation.x = H;
  return g;
}
export function gasLamp(p, x, z) {
  const g = grp(p, x, 0, z), iron = paint(0x222b28, { roughness: 0.5, metalness: 0.4 });
  lathe(g, [[0, 0], [0.26, 0], [0.22, 0.2], [0.11, 0.34], [0.085, 0.9], [0.065, 3.1], [0.1, 3.16], [0, 3.2]], iron, 0, 0, 0, 24); line(g, [-0.32, 2.85, 0], [0.32, 2.85, 0], iron, 0.028);
  lathe(g, [[0.12, 3.2], [0.27, 3.66]], clear(0xffe7a8, 0.6), 0, 0, 0, 4); lathe(g, [[0.36, 3.66], [0.14, 3.86], [0.05, 3.9], [0, 4.0]], iron, 0, 0, 0, 4); ball(g, 0, 3.4, 0, 0.055, 0.1, 0.055, lamp(0xffd56a));
  for (let i = 0; i < 4; i++) { const a = i * H; line(g, [0.12 * sin(a), 3.2, 0.12 * cos(a)], [0.27 * sin(a), 3.66, 0.27 * cos(a)], iron, 0.016); }
  return g;
}
export function londonStreet(p) {
  cobbles(p, 0, 0.5, 11.6, 4.4);
  box(p, 11.6, 0.14, 0.9, matte(0xb9b2a4), 0, 0.02, -1.75, 0.02); for (let i = 0; i < 17; i++) line(p, [-5.5 + i * 0.69, 0.092, -2.18], [-5.5 + i * 0.69, 0.092, -1.32], matte(0x8d877c), 0.01);
  brickHouse(p, -4.2, -2.9, { w: 3.0, h: 4.4 });
  brickHouse(p, -1.15, -3.0, { w: 2.8, h: 3.7, c: 0xc2a06a, roof: 0x5a4a44, floors: 1 });
  const br = brickHouse(p, 2.85, -2.95, { w: 4.9, h: 4.4, c: 0x8f5542, floors: 1, door: false });
  const arch = new THREE.Shape(); arch.moveTo(-0.85, 0); arch.lineTo(0.85, 0); arch.lineTo(0.85, 1.15); arch.absarc(0, 1.15, 0.85, 0, PI, false); arch.lineTo(-0.85, 0);
  const ag = new THREE.ExtrudeGeometry(arch, { depth: 0.08, bevelEnabled: false, curveSegments: 40 }); mesh(br, ag, matte(0x35261d), -0.9, 0, 0.7);
  const rim = mesh(br, new THREE.TorusGeometry(0.93, 0.09, 10, 40, PI), matte(0xd9cdb4), -0.9, 1.15, 0.8);
  for (const k of [-1, 1]) box(br, 0.18, 1.18, 0.14, matte(0xd9cdb4), -0.9 + k * 0.93, 0.59, 0.78, 0.02);
  barrel(br, -1.35, 0.48, 0.95, { s: 0.84 }); barrel(br, -0.45, 0.48, 0.95, { s: 0.84 });
  barrel(br, 1.05, 0.47, 1.05, { s: 0.95, lying: true }); barrel(br, 2.0, 0.47, 1.05, { s: 0.95, lying: true }); barrel(br, 1.52, 1.26, 1.05, { s: 0.95, lying: true });
  const sg = grp(br, 0.95, 2.14, 0.8); box(sg, 1.3, 0.68, 0.08, matte(0x2f4a3c), 0, 0, 0, 0.04); const tankard = grp(sg, -0.05, 0, 0.08); lathe(tankard, [[0, -0.22], [0.18, -0.22], [0.16, 0.18], [0, 0.18]], metal(0xd9b357), 0, 0, 0, 24); torus(tankard, 0.11, 0.028, metal(0xd9b357), 0.2, -0.02, 0); ball(tankard, -0.04, 0.2, 0, 0.19, 0.09, 0.14, matte(0xfbf6ea)); ball(tankard, 0.09, 0.22, 0.02, 0.11, 0.08, 0.1, matte(0xfbf6ea));
  const at = pump(p, -0.4, 0.85, { turn: -0.15, s: 0.86 });
  bucket(p, 0.5, 0.1, 0.98, { s: 0.68 });
  gasLamp(p, -4.9, -1.2); gasLamp(p, 5.3, -1.2);
  return { pump: [-0.4, 3.5, 0.85], brewery: [2.0, 3.3, -2.2], barrels: [3.9, 1.4, -1.5], houses: [-4.2, 3.6, -2.2], street: [-3.0, 0.05, 1.8] };
}

// ── 감염 예방 생활
// 팔은 손목에서 소매를 지나 그림 아래 가장자리 밖까지 이어진다(handwash 장면은 bleed로 아래를 자른다).
function washArm(p, pos, rot, path, { sleeve = 0x2f6b4a, mirror = false } = {}) {
  const h = hand(p, pos, rot, { arm: 1.55, curl: 0.16, sleeve }); h.remove(h.children[h.children.length - 1]); if (mirror) h.scale.z = -1; h.updateMatrix(); // hand()의 짧은 소맷부리는 빼고 긴 소매를 잇는다
  const on = x => new THREE.Vector3(x, 0, 0).applyMatrix4(h.matrix);
  tube(p, [on(-1.3), on(-1.95), ...path], 0.425, matte(sleeve), { n: 90 });
  torus(h, 0.41, 0.055, matte(0x245540), -1.3, 0, 0).rotation.y = H;
}
export function handwash(p) {
  box(p, 7.4, 0.3, 4.6, matte(0xd9d2c4), 0, -0.12, -0.4, 0.04);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) box(p, 0.6, 0.6, 0.1, matte((i + j) % 2 ? 0xdcebe6 : 0xcfe3dc), -3.41 + i * 0.62, 0.34 + j * 0.62, -2.72, 0.04);
  lathe(p, [[0, 0.1], [1.5, 0.2], [2.1, 0.9], [2.25, 1.0], [2.12, 1.05], [1.95, 0.95], [1.4, 0.32], [0, 0.22]], paint(0xf6f4ee, { side: THREE.DoubleSide }), 0, 0, 0, 72);
  torus(p, 0.2, 0.05, metal(), 0, 0.25, -0.2).rotation.x = H;
  tube(p, [[0, 0.3, -2.3], [0, 2.6, -2.25], [0, 3.05, -1.65], [0, 2.75, -0.8], [0, 2.55, -0.7]], 0.17, metal(0xb7c3c2), { n: 60 });
  cyl(p, 0.3, 0.34, 0.2, metal(0xb7c3c2), 0, 0.18, -2.3, 32); line(p, [0.1, 2.3, -2.28], [0.75, 2.45, -2.1], metal(0xb7c3c2), 0.08);
  od(cyl(p, 0.09, 0.14, 1.0, clear(0x8fd0ec, 0.72), 0, 2.03, -0.7, 20), 3);
  washArm(p, [-0.52, 1.6, 0.34], [0, 1.1, -0.12], [[-1.95, 1.45, 2.65], [-2.55, 0.35, 3.35], [-3.15, -2.8, 4.3]], { mirror: true }); washArm(p, [0.52, 1.36, 0.34], [PI, -2.04, 0.12], [[1.95, 1.3, 2.65], [2.55, 0.3, 3.35], [3.15, -2.8, 4.3]]);
  for (let i = 0; i < 34; i++) { const a = i * GA, k = 0.62 * sqrt((i + 0.5) / 34), r = 0.06 + 0.07 * ((i * 7) % 5) / 5; od(mesh(p, new THREE.SphereGeometry(r, 18, 12), clear(0xffffff, 0.82), k * cos(a), 1.62 + 0.12 * sin(i * 1.7) - 0.1 * k, -0.5 + 0.55 * k * sin(a)), 4); }
  od(cyl(p, 1.56, 1.5, 0.06, clear(0xaee0f2, 0.55), 0, 0.42, 0, 64), 2); for (const r of [0.45, 0.85]) torus(p, r, 0.012, clear(0xffffff, 0.9), 0, 0.46, -0.3).rotation.x = H;
  box(p, 0.9, 0.34, 0.6, paint(0xf2c86b), 3.0, 0.2, -0.55, 0.16);
  const sp = grp(p, -2.75, 0.03, -1.4); slab(sp, 0.9, 0.7, 1.3, 0.24, clear(0xbfe3d2, 0.85), 0, 0, 0, 0.12); cyl(sp, 0.16, 0.2, 0.2, WHITE(), 0, 1.4, 0, 24); line(sp, [0, 1.45, 0], [0, 1.78, 0], WHITE(), 0.06); box(sp, 0.66, 0.17, 0.24, WHITE(), 0.2, 1.82, 0, 0.07);
  const tw = grp(p, 2.95, 1.9, -2.55); line(tw, [-0.62, 0.72, 0], [0.62, 0.72, 0], metal(), 0.045); box(tw, 0.95, 1.4, 0.12, matte(0xf2c14e, { roughness: 1 }), 0, 0.04, 0.05, 0.06); for (const y of [-0.45, -0.3]) box(tw, 0.96, 0.05, 0.13, matte(0xfbfaf5), 0, y, 0.052, 0.012);
  return { water: [0, 2.3, -0.8], tap: [0, 3.0, -1.6], foam: [0.1, 1.72, -0.3], soap: [3.0, 0.45, -0.55], dispenser: [-2.75, 1.9, -1.4], basin: [-1.8, 0.9, 0.9], towel: [2.95, 2.3, -2.4] };
}
function room(p) {
  box(p, 6.4, 0.16, 2.8, matte(0x9a6b42), 0, -0.24, 0, 0.04); floorBoards(p, 0, 0, 6.4, 2.8, {});
  box(p, 6.4, 3.7, 0.2, matte(0xe9e2cf, { roughness: 0.95 }), 0, 1.85, -1.5, 0.02); box(p, 6.46, 0.12, 0.28, matte(0x8d7a64), 0, 3.74, -1.5, 0.02);
  box(p, 6.4, 0.95, 0.06, matte(0x86a89a), 0, 0.5, -1.38, 0.01); box(p, 6.4, 0.09, 0.1, matte(0xf4f1e8), 0, 1.0, -1.36, 0.02); for (let i = 0; i < 9; i++) box(p, 0.035, 0.82, 0.02, matte(0x769a8c), -2.8 + i * 0.7, 0.48, -1.34, 0.005); box(p, 6.4, 0.12, 0.09, matte(0x5f4a38), 0, 0.06, -1.35, 0.02);
  const wx = 0.35, wy = 1.5; box(p, 1.9, 1.55, 0.04, matte(0xbfe0ee), wx, wy + 0.78, -1.39, 0.01);
  for (const [a, r] of [[-0.6, 0.36], [-0.1, 0.46], [0.45, 0.33]]) ball(p, wx + a, wy + 0.22, -1.36, r, r * 0.8, 0.03, matte(a < 0 ? 0x8fbb6a : 0x79a95a));
  windowFrame(p, wx, wy, -1.33, 1.9, 1.55, {});
  box(p, 0.72, 0.9, 0.05, matte(0xc9975a), -2.35, 2.55, -1.37, 0.015); box(p, 0.6, 0.78, 0.04, matte(0xfbf7ee), -2.35, 2.55, -1.34, 0.008); ball(p, -2.45, 2.62, -1.31, 0.13, 0.13, 0.02, matte(0xe0a04a)); ball(p, -2.22, 2.4, -1.31, 0.2, 0.12, 0.02, matte(0x6f9a7a));
}
export function cough(p) {
  room(p);
  cougher(p, -1.9, 0, { turn: H * 0.82, shirt: 0x6f8fbf });
  droplets(p, [-1.42, 2.04, 0.12], [1.5, 1.9, 0.1], 150, 0.72, 0.038);
  const k = child(p, 2.3, 0, { turn: -H * 0.8, shirt: 0xd9a441 });
  return { mouth: [-1.45, 2.08, 0.2], droplets: [-0.2, 2.35, 0.2], far: [1.1, 1.75, 0.2], other: [2.2, 2.6, 0.2] };
}
export function coughCover(p) {
  room(p);
  cougher(p, -1.9, 0, { turn: H * 0.72, shirt: 0x6f8fbf, mode: 'sleeve' });
  const k = child(p, 2.3, 0, { turn: -H * 0.8, shirt: 0xd9a441 });
  return { elbow: [-1.3, 1.95, 0.4], mouth: [-1.6, 2.1, 0.25], other: [2.2, 2.6, 0.2] };
}
