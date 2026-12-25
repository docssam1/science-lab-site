// 교재 그림용 3D 부품: 5-2 4단원 「자원과 에너지」(휴대 전화 속, 생활 물건과 원료, 분리배출함, 댐, 조력 방조제, 단열 집).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { land, tree, house, boulder, pebble, fbm, noise, ss, mix, cl, N } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { lerpC, slab, quiet, extr } from './parts-s42-u04.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
export { lerpC, slab, quiet, extr };
export const water = (op = 0.72, c = 0x4fb0de) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, roughness: 0.12, clearcoat: 1 });

// ── 휴대 전화 (눕힌 모습). 층을 띄워 보이면 속이 보인다.
export function phone(p, x, y, z, s = 1, { open = false, old = false, color = 0x2f6b4a } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const W = 1.5, D = 2.9;
  if (!open) { box(g, W, 0.2, D, paint(color), 0, 0.1, 0, 0.09); box(g, W - 0.14, 0.02, D - 0.3, paint(old ? 0x4a5560 : 0x1c2733, { roughness: 0.1 }), 0, 0.21, 0, 0.008); ball(g, 0, 0.215, -D / 2 + 0.08, 0.035, 0.01, 0.035, matte(0x111111)); return g; }
  // 뒤판(플라스틱·알루미늄)
  box(g, W, 0.14, D, paint(color), 0, 0.07, 0, 0.06); for (const k of [-1, 1]) box(g, 0.06, 0.18, D - 0.2, paint(color), k * (W / 2 - 0.03), 0.18, 0, 0.02);
  // 배터리
  const b = grp(g, 0, 0.75, 0.4); box(b, 1.15, 0.14, 1.65, paint(0xd9dee2), 0, 0, 0, 0.05); box(b, 0.8, 0.02, 0.9, paint(0xd9a441), 0, 0.08, 0.1, 0.005);
  // 회로판
  const c = grp(g, 0, 1.45, -0.15); box(c, 1.3, 0.07, 2.5, paint(0x1f7a4d), 0, 0, 0, 0.02);
  for (const [a, z2, w, d] of [[-0.3, -0.8, 0.42, 0.42], [0.28, -0.3, 0.34, 0.34], [-0.2, 0.25, 0.5, 0.3], [0.3, 0.75, 0.3, 0.5]]) box(c, w, 0.09, d, paint(0x23282e), a, 0.07, z2, 0.015);
  N(16, i => box(c, 0.07, 0.04, 0.1, metal(0xe4b13a), -0.54 + (i % 2) * 1.08, 0.05, -1.0 + Math.floor(i / 2) * 0.28, 0.01));
  for (const [a, z2, b2, z3] of [[-0.3, -0.55, 0.25, -0.3], [-0.2, 0.05, 0.28, -0.1], [0, 0.45, 0.25, 0.7], [-0.45, 0.6, -0.1, 1.0]]) line(c, [a, 0.045, z2], [b2, 0.045, z3], metal(0xc9763d), 0.014);
  // 화면 유리
  const t = grp(g, 0, 2.2, -0.3); box(t, W - 0.04, 0.06, D - 0.04, glass(0xbfe4f2, 0.45), 0, 0, 0, 0.02); for (const k of [-1, 1]) { line(t, [k * (W / 2 - 0.03), 0.035, -D / 2 + 0.05], [k * (W / 2 - 0.03), 0.035, D / 2 - 0.05], paint(0x39444f), 0.022); line(t, [-W / 2 + 0.05, 0.035, k * (D / 2 - 0.03)], [W / 2 - 0.05, 0.035, k * (D / 2 - 0.03)], paint(0x39444f), 0.022); }
  return { back: [x + (W / 2) * s, y + 0.1 * s, z + 0.9 * s], battery: [x + 0.55 * s, y + 0.82 * s, z + 0.9 * s], board: [x + 0.6 * s, y + 1.5 * s, z - 0.3 * s], screen: [x + 0.6 * s, y + 2.22 * s, z - 1.0 * s] };
}

// ── 생활 물건
export function paperStack(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); N(12, i => { const b = box(g, 1.9, 0.055, 1.35, matte(i % 4 === 3 ? 0xf1ebdc : 0xfdfaf2), 0.03 * sin(i * 2.1), 0.03 + i * 0.062, 0.03 * cos(i * 1.3), 0.008); b.rotation.y = 0.03 * sin(i * 3.7); }); const n = grp(g, 0.1, 0.82, 0); n.rotation.y = 0.18; box(n, 1.4, 0.16, 1.05, paint(0x2f6b4a), 0, 0, 0, 0.02); box(n, 1.32, 0.11, 1.0, matte(0xfdfaf2), 0.05, 0, 0, 0.01); box(n, 0.7, 0.02, 0.28, matte(0xf6e9c4), 0, 0.09, -0.15, 0.005); return g; }
export function desk(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const w = matte(0xd3a066), d = matte(0xb98553); box(g, 2.5, 0.18, 1.5, w, 0, 1.55, 0, 0.06); for (const a of [-1.08, 1.08]) for (const b of [-0.58, 0.58]) box(g, 0.16, 1.5, 0.16, d, a, 0.75, b, 0.04); box(g, 2.2, 0.32, 0.08, d, 0, 1.28, -0.6, 0.02); box(g, 0.9, 0.28, 0.08, d, 0.55, 1.3, 0.62, 0.02); ball(g, 0.55, 1.3, 0.69, 0.07, 0.07, 0.06, metal()); for (const [zz, c] of [[-0.4, 0xc79355], [0.05, 0xdcae76], [0.45, 0xc79355]]) line(g, [-1.15, 1.645, zz], [1.15, 1.645, zz + 0.04], matte(c), 0.008); return g; }
export function can(p, x, y, z, s = 1, c = 0xb4512e) { const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, [[0, 0], [0.42, 0], [0.5, 0.08], [0.5, 1.55], [0.42, 1.66], [0, 1.66]], metal(0xd5dade, { roughness: 0.3 }), 0, 0, 0); cyl(g, 0.507, 0.507, 1.05, paint(c, { metalness: 0.4 }), 0, 0.82, 0); cyl(g, 0.509, 0.509, 0.18, paint(0xf5f1e6), 0, 0.82, 0); cyl(g, 0.36, 0.36, 0.03, metal(0xaeb6bd), 0, 1.665, 0); torus(g, 0.11, 0.028, metal(0x8a949e), 0.08, 1.695, 0).rotation.x = H; return g; }
export function glassBottle(p, x, y, z, s = 1, c = 0x3f8f6a) { const g = grp(p, x, y, z); g.scale.setScalar(s); quiet(lathe(g, [[0, 0.02], [0.5, 0.02], [0.55, 0.12], [0.55, 1.35], [0.42, 1.75], [0.2, 2.05], [0.18, 2.5], [0.22, 2.53], [0.22, 2.6], [0.15, 2.6]], new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: 0.72, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide }), 0, 0, 0)); cyl(g, 0.23, 0.23, 0.14, metal(0xd9a441), 0, 2.65, 0); return g; }
export function pet(p, x, y, z, s = 1, { label = true, cap = true, water: lv = 0 } = {}) { const g = grp(p, x, y, z); g.scale.setScalar(s); const m = new THREE.MeshPhysicalMaterial({ color: 0xbfe4f4, transparent: true, opacity: 0.46, roughness: 0.04, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }); quiet(lathe(g, [[0, 0.04], [0.4, 0], [0.52, 0.12], [0.52, 0.55], [0.47, 0.63], [0.52, 0.72], [0.52, 1.6], [0.47, 1.68], [0.52, 1.76], [0.5, 1.95], [0.3, 2.25], [0.17, 2.38], [0.17, 2.55]], m, 0, 0, 0)); for (const [yy, r] of [[0.12, 0.52], [0.63, 0.475], [1.68, 0.475], [1.95, 0.5], [2.4, 0.18]]) torus(g, r, 0.012, paint(0x9fd0e6), 0, yy, 0).rotation.x = H; if (label) { cyl(g, 0.532, 0.532, 0.62, paint(0x2f8a5b), 0, 1.17, 0); cyl(g, 0.535, 0.535, 0.16, paint(0xf5f1e6), 0, 1.17, 0); } if (cap) cyl(g, 0.21, 0.21, 0.2, paint(0xf7f9fb), 0, 2.62, 0); return g; }

// ── 원료
export function logs(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); for (const [y, zz] of [[0.34, -0.36], [0.34, 0.36], [0.94, 0]]) { const q = grp(g, 0, y, zz); q.rotation.z = H; cyl(q, 0.34, 0.34, 2.3, matte(0x7b5535), 0, 0, 0); for (const k of [-1, 1]) { cyl(q, 0.3, 0.3, 0.02, matte(0xe3c08c), 0, 1.155 * k, 0); torus(q, 0.18, 0.012, matte(0xb98553), 0, 1.17 * k, 0).rotation.x = H; torus(q, 0.08, 0.012, matte(0xb98553), 0, 1.17 * k, 0).rotation.x = H; } } return g; }
export function oreHeap(p, x, z, s = 1, c = [0xa65a3a, 0xbd7a50, 0x8d4a34]) { const g = grp(p, x, 0, z); g.scale.setScalar(s); N(34, i => { const k = i < 16 ? 0 : i < 28 ? 1 : 2, r = [0.95, 0.6, 0.25][k], a = i * 2.4; boulder(g, r * cos(a) * (0.6 + 0.4 * seed(i)), 0.18 + k * 0.3, r * 0.65 * sin(a), 0.22 + 0.08 * seed(i + 3), c[i % 3]); }); return g; }
export function sandHeap(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); lathe(g, [[1.35, 0], [1.0, 0.25], [0.55, 0.75], [0.15, 1.08], [0, 1.12]], matte(0xe6cb97, { roughness: 0.95 }), 0, 0, 0); N(160, i => { const r = 1.32 * Math.sqrt(seed(i + 1)), a = i * 2.4, y = r > 1 ? (1.35 - r) * 0.72 : r > 0.55 ? 0.25 + (1 - r) * 1.1 : 0.75 + (0.55 - r) * 0.72; ball(g, r * cos(a), y + 0.02, r * sin(a), 0.028, 0.02, 0.028, matte([0xf3e0b4, 0xc9a86c, 0xfaf0d6][i % 3])); }); return g; }
export function barrel(p, x, y, z, s = 1, c = 0x3a4652) { const g = grp(p, x, y, z); g.scale.setScalar(s); cyl(g, 0.55, 0.55, 1.5, paint(c, { metalness: 0.35 }), 0, 0.75, 0); for (const yy of [0.04, 0.5, 1.0, 1.47]) torus(g, 0.56, 0.035, metal(0x8a949e), 0, yy, 0).rotation.x = H; cyl(g, 0.09, 0.09, 0.08, metal(), 0.25, 1.53, 0); const d = ball(g, 0, 0.73, 0.555, 0.15, 0.17, 0.03, paint(0xd9a441)); mesh(g, new THREE.ConeGeometry(0.11, 0.24, 24), paint(0xd9a441), 0, 0.93, 0.565).scale.z = 0.2; return g; }
export function pumpjack(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const m = paint(0xb4512e), k = paint(0x39444f); box(g, 2.6, 0.14, 0.9, k, 0, 0.07, 0, 0.03); for (const b of [-0.3, 0.3]) { line(g, [-0.45, 0.1, b], [0, 1.6, 0], m, 0.06); line(g, [0.45, 0.1, b], [0, 1.6, 0], m, 0.06); } const q = grp(g, 0, 1.65, 0); q.rotation.z = -0.22; box(q, 2.4, 0.18, 0.2, m, 0, 0, 0, 0.04); extr(q, [[-1.2, 0.3], [-1.55, 0.05], [-1.45, -0.55], [-1.2, -0.3], [-1.05, 0.1]], 0.24, m); const r = grp(g, 0.95, 0.55, 0); const c = cyl(r, 0.42, 0.42, 0.5, k, 0, 0, 0); c.rotation.x = H; box(r, 0.3, 0.6, 0.56, paint(0xd9a441), 0.1, -0.2, 0, 0.06); line(g, [1.15, 1.4, 0], [0.95, 0.75, 0], k, 0.04); line(g, [-1.42, 1.55, 0], [-1.45, 0.1, 0], metal(), 0.025); cyl(g, 0.14, 0.17, 0.3, k, -1.45, 0.2, 0); return g; }
export function truck(p, x, y, z, s = 1, { turn = 0, load = 0xa65a3a } = {}) { const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const m = paint(0xe0a52c), k = matte(0x33383d); box(g, 2.3, 0.22, 1.1, k, 0, 0.55, 0, 0.05); box(g, 0.75, 0.75, 1.05, m, 0.85, 1.05, 0, 0.12); box(g, 0.04, 0.34, 0.85, paint(0x9cc6d8), 1.23, 1.18, 0, 0.02); const b = grp(g, -0.38, 0.95, 0); box(b, 1.55, 0.1, 1.2, m, 0, -0.22, 0, 0.03); for (const zz of [-0.58, 0.58]) box(b, 1.55, 0.5, 0.08, m, 0, 0, zz, 0.02); for (const xx of [-0.76, 0.76]) box(b, 0.08, 0.5, 1.2, m, xx, 0, 0, 0.02); N(16, i => boulder(b, -0.55 + (i % 4) * 0.36, 0.14 + 0.1 * seed(i), -0.34 + (i >> 2) * 0.22, 0.18, load)); for (const a of [-0.75, 0.75]) for (const zz of [-0.6, 0.6]) { const w = cyl(g, 0.34, 0.34, 0.24, k, a, 0.34, zz, 32); w.rotation.x = H; const c = cyl(g, 0.16, 0.16, 0.26, metal(), a, 0.34, zz, 24); c.rotation.x = H; } return g; }

// ── 분리배출함
export function bin(p, x, z, color, kind, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const m = paint(color); box(g, 1.05, 1.25, 0.9, m, 0, 0.66, 0, 0.1); box(g, 1.12, 0.14, 0.97, paint(0xf5f1e6), 0, 1.33, 0, 0.05); box(g, 0.66, 0.03, 0.55, matte(0x2a2f36), 0, 1.41, 0, 0.01); box(g, 0.6, 0.45, 0.02, paint(0xf7f3ea), 0, 0.68, 0.46, 0.04); const f = grp(g, 0, 0.68, 0.49);
  if (kind === 'paper') { box(f, 0.28, 0.32, 0.01, matte(color), 0, 0, 0, 0.004); for (const y of [0.07, 0, -0.07]) box(f, 0.18, 0.022, 0.012, matte(0xffffff), 0, y, 0.004, 0.003); box(g, 0.6, 0.06, 0.45, matte(0xfdfaf2), 0.02, 1.47, 0, 0.01); box(g, 0.55, 0.06, 0.4, matte(0xc99a63), -0.03, 1.54, 0.02, 0.01); }
  if (kind === 'can') { cyl(f, 0.11, 0.11, 0.3, metal(0x9aa5ae), 0, 0, 0, 24).scale.z = 0.15; for (const [a, c] of [[-0.18, 0xb4512e], [0.2, 0x3f8f86]]) { const q = can(g, a, 1.42, 0.02, 0.28, c); q.rotation.z = a; } }
  if (kind === 'glass') { glassBottle(f, 0, -0.17, 0, 0.13); for (const [a, c] of [[-0.18, 0x3f8f6a], [0.18, 0x9a6a3a]]) { const q = glassBottle(g, a, 1.3, 0, 0.26, c); q.rotation.z = -a * 0.8; } }
  if (kind === 'pet') { cyl(f, 0.09, 0.09, 0.26, paint(color), 0, -0.02, 0, 24).scale.z = 0.15; box(f, 0.08, 0.06, 0.02, paint(color), 0, 0.15, 0, 0.01); for (const a of [-0.2, 0.18]) { const q = pet(g, a, 1.34, 0, 0.27, { label: false }); q.rotation.z = -a; } }
  return g; }

// ── 댐과 조력 방조제
export function turbineWheel(p, x, y, z, r = 0.45, axis = 'x') { const g = grp(p, x, y, z); if (axis === 'x') g.rotation.y = 0.75; const hub = cyl(g, r * 0.24, r * 0.24, r * 0.7, metal(0x6f7b86), 0, 0, 0, 24); hub.rotation.x = H; N(6, i => { const b = grp(g); b.rotation.z = i * PI / 3; const m = box(b, r * 0.36, r * 0.82, 0.05, metal(0xd9a441, { roughness: 0.35 }), 0, r * 0.58, 0, 0.02); m.rotation.y = 0.5; }); torus(g, r * 1.07, 0.04, metal(), 0, 0, 0); return g; }
// 방조제 단면. 왼쪽 바다, 오른쪽 호수. sea·lake: 물높이. flow: 'in' 발전(바다→호수), 'out' 수문으로 내보냄
export function barrage(p, { sea = 2.0, lake = 0.8, flow = 'in' } = {}) {
  const D = 2.2, wall = matte(0xbab6ad);
  box(p, 8.4, 0.34, D, matte(0x9b7a55), 0, -0.17, 0, 0.02);
  // 방조제 몸통(가운데 물길을 비워 둔다)
  box(p, 1.5, 0.3, D, wall, 0, 0.15, 0, 0.02); box(p, 1.5, 1.45, D, wall, 0, 2.2, 0, 0.03); box(p, 1.5, 1.2, 0.3, wall, 0, 0.9, -D / 2 + 0.15, 0.02);
  box(p, 1.62, 0.16, D + 0.08, matte(0x8d8a84), 0, 3.0, 0, 0.02); for (const x of [-0.72, 0.72]) N(6, i => line(p, [x, 3.05, -D / 2 + 0.2 + i * 0.37], [x, 3.35, -D / 2 + 0.2 + i * 0.37], metal(), 0.02)); for (const x of [-0.72, 0.72]) line(p, [x, 3.35, -D / 2 + 0.2], [x, 3.35, -D / 2 + 2.05], metal(), 0.02);
  const hs = grp(p, 0, 3.08, -0.25); box(hs, 0.8, 0.5, 0.9, matte(0xf1ead9), 0, 0.25, 0, 0.04); box(hs, 0.9, 0.1, 1.0, paint(0x2f6b4a), 0, 0.55, 0, 0.03);
  if (flow !== 'out') turbineWheel(p, 0, 0.9, 0.9, 0.52, 'x');
  if (flow === 'out') box(p, 0.14, 1.1, D - 0.4, paint(0x3f8f86), 0.8, 2.05, 0.1, 0.02); else box(p, 0.14, 1.2, D - 0.4, paint(0x3f8f86), 0.8, 0.9 + 0.0, 0.1, 0.02).visible = false;
  const side = (x0, x1, h, c) => quiet(box(p, x1 - x0, h, D - 0.04, water(0.68, c), (x0 + x1) / 2, h / 2, 0, 0.01));
  side(-4.2, -0.76, sea, 0x3f9fd2); side(0.76, 4.2, lake, 0x74c2e4); if (flow === 'in') quiet(box(p, 1.5, 1.2, D - 0.5, water(0.3), 0, 0.9, 0.1, 0.01));
  return { sea: [-2.4, sea, 0.9], lake: [2.4, lake, 0.9], turbine: [0, 0.9, 1.0], gate: [0.8, 2.3, 1.0], dam: [-0.3, 2.5, 1.12], flowL: [-1.5, 0.9, 1.1], flowR: [1.5, 0.9, 1.1], house: [0.3, 3.55, 0.2] };
}

// ── 전구
export function bulb(p, x, z, kind) { const g = grp(p, x, 0, z); cyl(g, 0.62, 0.7, 0.24, matte(0xc99a63), 0, 0.12, 0); cyl(g, 0.3, 0.3, 0.5, metal(0xc8ced4), 0, 0.49, 0); N(4, i => torus(g, 0.305, 0.03, metal(0x8a949e), 0, 0.32 + i * 0.11, 0).rotation.x = H);
  if (kind === 'led') { lathe(g, [[0.3, 0.72], [0.42, 1.0], [0.6, 1.35]], paint(0xf7f9fb), 0, 0, 0); quiet(mesh(g, new THREE.SphereGeometry(0.6, 48, 24, 0, 2 * PI, 0, H), new THREE.MeshStandardMaterial({ color: 0xfffbe8, emissive: 0xffe9a8, emissiveIntensity: 0.55, roughness: 0.3 }), 0, 1.35, 0)); }
  else { quiet(lathe(g, [[0.28, 0.72], [0.34, 0.95], [0.6, 1.35], [0.64, 1.65], [0.52, 2.02], [0.25, 2.2], [0, 2.24]], glass(0xfff0c4, 0.3), 0, 0, 0)); for (const s of [-1, 1]) line(g, [0.1 * s, 0.75, 0], [0.22 * s, 1.55, 0], metal(), 0.018); tube(g, N(17, i => [-0.22 + i * 0.0275, 1.55 + (i % 2) * 0.12, 0]), 0.022, new THREE.MeshBasicMaterial({ color: 0xff9a1f, toneMapped: false })); }
  return g; }

// ── 시험용 상자 집. wrap: 뽁뽁이(에어캡)를 두른 상자
export function boxHouse(p, x, z, { wrap = false, open = false, s = 1, roof = 0xb4512e } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const c = matte(0xc99a63), W = 1.9, Hh = 1.35, D = 1.4;
  box(g, W, Hh, D, c, 0, Hh / 2 + 0.02, 0, 0.03);
  for (const a of [-0.45, 0.45]) { box(g, 0.56, 0.56, 0.02, paint(0x9fd6ee), a, 0.72, D / 2 + 0.012, 0.005); box(g, 0.03, 0.56, 0.02, paint(0xf7f3ea), a, 0.72, D / 2 + 0.028, 0.003); box(g, 0.56, 0.03, 0.02, paint(0xf7f3ea), a, 0.72, D / 2 + 0.028, 0.003); }
  if (!open) for (const k of [-1, 1]) { const r = box(g, W + 0.14, 0.07, 1.0, matte(roof), 0, Hh + 0.3, k * 0.38, 0.02); r.rotation.x = k * 0.62; }
  else { const r = box(g, W, 0.06, 0.72, c, 0, Hh + 0.3, -D / 2 - 0.2, 0.01); r.rotation.x = -0.9; }
  if (!open) for (const s2 of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(-D / 2, 0); sh.lineTo(D / 2, 0); sh.lineTo(0, 0.55); const m = mesh(g, new THREE.ShapeGeometry(sh), matte(0xc99a63, { side: THREE.DoubleSide }), s2 * (W / 2 - 0.02), Hh, 0); m.rotation.y = H; }
  if (wrap) { const b = new THREE.MeshPhysicalMaterial({ color: 0xdff2fa, transparent: true, opacity: 0.55, roughness: 0.15, clearcoat: 1, depthWrite: false }); for (const a of [-1, 1]) { N(7, i => N(6, j => quiet(ball(g, a * (W / 2 + 0.04), 0.16 + j * 0.22, -0.6 + i * 0.2, 0.05, 0.085, 0.085, b)))); } N(10, i => N(6, j => { const xx = -0.85 + i * 0.19, yy = 0.16 + j * 0.22; if (yy > 0.36 && yy < 1.08 && Math.abs(Math.abs(xx) - 0.45) < 0.33) return; quiet(ball(g, xx, yy, D / 2 + 0.04, 0.085, 0.085, 0.05, b)); })); }
  return g;
}
export function thermometer(p, x, y, z, s = 1, t = 0.5) { const g = grp(p, x, y, z); g.scale.setScalar(s); box(g, 0.34, 1.7, 0.07, paint(0xfdf6dc), 0, 0.85, 0, 0.03); quiet(cyl(g, 0.055, 0.055, 1.35, glass(0xdfeff6, 0.6), 0, 0.9, 0.07, 20)); ball(g, 0, 0.22, 0.07, 0.1, 0.11, 0.08, paint(0xd23b2f)); cyl(g, 0.03, 0.03, 1.25 * t, paint(0xd23b2f), 0, 0.28 + 1.25 * t / 2, 0.1, 12); N(11, i => box(g, i % 5 ? 0.07 : 0.11, 0.012, 0.01, matte(0x2a3646), 0.1, 0.35 + i * 0.12, 0.042, 0.002)); return g; }
export const icepack = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); box(g, 0.9, 0.3, 0.65, matte(0xf1ead9), 0, 0.15, 0, 0.13); box(g, 0.16, 0.32, 0.67, matte(0x2f6b4a), 0, 0.15, 0, 0.05); return g; };
export function clock(p, x, y, z, r = 0.55) { const g = grp(p, x, y, z); const a = cyl(g, r, r, 0.16, paint(0x2f6b4a), 0, r, 0); a.rotation.x = H; const f = cyl(g, r * 0.86, r * 0.86, 0.17, paint(0xfdfaf2), 0, r, 0.01); f.rotation.x = H; line(g, [0, r, 0.11], [0, r * 1.62, 0.11], matte(0x2a3646), 0.028); line(g, [0, r, 0.11], [r * 0.45, r, 0.11], matte(0xb4512e), 0.035); N(12, i => ball(g, r * 0.73 * sin(i * PI / 6), r + r * 0.73 * cos(i * PI / 6), 0.1, 0.022, 0.022, 0.012, matte(0x2a3646))); return g; }

// ── 메달
export function medal(p, x, y, z, c, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const m = metal(c, { roughness: 0.3 }); const d = cyl(g, 0.72, 0.72, 0.16, m, 0, 0.72, 0); d.rotation.x = H; torus(g, 0.66, 0.06, m, 0, 0.72, 0.07); torus(g, 0.34, 0.035, m, 0, 0.72, 0.09); ball(g, 0, 0.72, 0.09, 0.17, 0.17, 0.06, m); N(12, i => { const a = i * PI / 6; line(g, [0.4 * cos(a), 0.72 + 0.4 * sin(a), 0.09], [0.56 * cos(a), 0.72 + 0.56 * sin(a), 0.09], m, 0.018); }); torus(g, 0.11, 0.035, m, 0, 1.52, 0); for (const k of [-1, 1]) { const r = box(g, 0.26, 1.25, 0.04, paint(k < 0 ? 0x2f6b4a : 0xb4512e), k * 0.33, 2.1, -0.03, 0.01); r.rotation.z = -k * 0.5; } return g; }
// 찌그러뜨린 캔
export function crushed(p, x, z, c, turn = 0, tilt = 0) { const g = grp(p, x, 0, z); g.rotation.set(0, turn, tilt); lathe(g, [[0, 0], [0.46, 0.02], [0.33, 0.13], [0.52, 0.22], [0.31, 0.34], [0.49, 0.44], [0.4, 0.54], [0, 0.5]], metal(0xd5dade, { roughness: 0.3, flatShading: true }), 0, 0, 0, 9); lathe(g, [[0.335, 0.13], [0.53, 0.22], [0.32, 0.34], [0.495, 0.44]], paint(c, { metalness: 0.4, flatShading: true }), 0, 0, 0, 9); torus(g, 0.11, 0.028, metal(0x8a949e), 0.06, 0.55, 0).rotation.x = H; return g; }
