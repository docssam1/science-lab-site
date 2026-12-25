// 3-2 4단원 「감염병과 건강한 생활」 부품: 모기, 마스크, 창문, 컵, 손 씻기 손 모양, 펌프, 알림판
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, paint, matte, metal, glass } from './parts.js';
import { child } from './parts-land.js';
import { hand, pipe, blob, cap, ell, join, chain, flesh } from './parts-s51-u04.js';
import { seed, ball } from './parts-water.js';
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;
export const SHIRT = [0xe35d5b, 0x3d7dd8, 0xf2b234, 0x4aa36c, 0x8b62c9, 0x2fa8b5];
export const gold = new THREE.MeshStandardMaterial({ color: 0xffc62e, roughness: 0.2, metalness: 0.75, emissive: 0x8a5a00, emissiveIntensity: 0.35 });
export function sparkle(p, n, at, r = 0.035) { for (let i = 0; i < n; i++) { const [x, y, z] = at(i), m = mesh(p, new THREE.OctahedronGeometry(r * (0.6 + 0.8 * seed(i + 3))), gold, x, y, z); m.rotation.set(seed(i) * 3, seed(i + 1) * 3, 0); } }
export function glitterHand(p, pos, rot = [0, 0, 0], n = 90, o = {}) { const g = hand(p, pos, rot, o); sparkle(g, n, i => { if (i % 3 === 0) return [0.1 + 0.75 * seed(i), 0.215, -0.36 + 0.72 * seed(i + 9)]; const f = [[-0.3, 1.4], [-0.1, 1.55], [0.11, 1.5], [0.31, 1.32]][i % 4], x = 0.75 + (f[1] - 0.8) * seed(i + 5); return [x, 0.115, f[0] * 1.04 + 0.1 * (seed(i + 7) - 0.5)]; }, 0.045); return g; }
export function mask(g, head, c = 0xf4f6f4) { const m = grp(g, ...head); const s = mesh(m, new THREE.SphereGeometry(1, 40, 16, H - 0.82, 1.64, PI * 0.52, PI * 0.25), matte(c, { side: THREE.DoubleSide })); s.scale.set(0.43, 0.45, 0.44); for (const y of [-0.06, -0.3]) for (const k of [-1, 1]) tube(m, [[k * 0.3, y, 0.29], [k * 0.4, y / 2 - 0.02, 0.1], [k * 0.405, 0, -0.04]], 0.012, matte(c)); tube(m, [[-0.31, -0.19, 0.31], [0, -0.19, 0.445], [0.31, -0.19, 0.31]], 0.008, matte(0xc9d2d0)); return m; }
export function cougher(p, x, z, { turn = 0, shirt = SHIRT[1], cover = false, hair } = {}) {
  const o = { turn, shirt, hair };
  if (cover) Object.assign(o, { head: [0, 2.16, 0.02], tilt: 0.12, elbows: [[-0.5, 1.3, 0.05], [0.04, 1.96, 0.62]], hands: [[-0.5, 1.0, 0.1], [-0.52, 1.98, 0.22]] });
  else Object.assign(o, { head: [0, 2.14, 0.14], tilt: 0.12 });
  const g = child(p, x, z, o);
  if (cover) { tube(g, [[0.27, 1.68, 0], [0.04, 1.96, 0.62]], 0.14, matte(shirt)); tube(g, [[0.04, 1.96, 0.62], [-0.45, 1.98, 0.3]], 0.14, matte(shirt)); ball(g, 0.04, 1.96, 0.62, 0.15, 0.15, 0.15, matte(shirt)); }
  return g;
}
const drop = () => new THREE.MeshPhysicalMaterial({ color: 0x5fb4e0, roughness: 0.1, transparent: true, opacity: 0.85, clearcoat: 1 });
export function spray(p, from, dir, n = 90, len = 2.2, spread = 0.75) { const m = drop(); for (let i = 0; i < n; i++) { const t = 0.12 + 0.88 * sqrt(seed(i + 1)), a = seed(i + 30) * 2 * PI, r = spread * t * sqrt(seed(i + 61)); const d = mesh(p, new THREE.SphereGeometry(0.022 + 0.032 * seed(i + 90) * (1.2 - t), 12, 8), m, from[0] + dir * len * t, from[1] + r * sin(a) - 0.25 * t * t, from[2] + r * cos(a)); d.userData.noShadow = true; } }
export function windowFrame(p, x, y, z, { w = 2.2, h = 1.9, open = false } = {}) {
  const g = grp(p, x, y, z), fr = paint(0xfbf8f0);
  box(g, w, h, 0.04, new THREE.MeshBasicMaterial({ color: 0xbfe3f4 }), 0, 0, 0, 0.01);
  for (const [a, b, c, k] of [[-0.45, 0.35, 0.22, 1], [-0.22, 0.42, 0.28, 1], [0.02, 0.34, 0.2, 1]]) ball(g, a * w / 2.2, b * h / 1.9, 0.02, c, c * 0.55, 0.03, matte(0xffffff));
  ball(g, 0.55, -h / 2 + 0.25, 0.03, 0.6, 0.3, 0.04, matte(0x7fae55));
  for (const s of [-1, 1]) box(g, w + 0.14, 0.11, 0.16, fr, 0, s * h / 2, 0.06, 0.02);
  for (const s of [-1, 1]) box(g, 0.11, h, 0.16, fr, s * w / 2, 0, 0.06, 0.02);
  const sash = (sx) => { const q = grp(g, sx, 0, 0.14); box(q, w / 2 - 0.06, h - 0.12, 0.03, glass(0xdaf1fa, 0.4), 0, 0, 0, 0.01); for (const s of [-1, 1]) { box(q, w / 2, 0.08, 0.07, fr, 0, s * (h / 2 - 0.08), 0, 0.02); box(q, 0.08, h - 0.12, 0.07, fr, s * (w / 4 - 0.02), 0, 0, 0.02); } };
  sash(-w / 4); sash(open ? -w / 4 + 0.14 : w / 4);
  return g;
}
export function cup(p, x, y, z, c, { s = 1, straws = 0 } = {}) { const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, [[0, 0], [0.34, 0], [0.45, 0.95], [0.41, 0.97], [0.31, 0.07], [0, 0.07]], paint(c, { side: THREE.DoubleSide })); cyl(g, 0.37, 0.37, 0.02, matte(0xbfe0ee), 0, 0.7, 0); torus(g, 0.43, 0.025, paint(c), 0, 0.96, 0).rotation.x = H; if (straws) for (let i = 0; i < straws; i++) { const k = i ? 1 : -1; tube(g, [[0.05 * k, 0.2, 0], [0.3 * k, 1.25, 0], [0.62 * k, 1.48, 0]], 0.04, paint(i ? 0xe35d5b : 0x2f8f63)); } return g; }
export function mosquito(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const dk = matte(0x4a4038), md = matte(0x7a6a58);
  const seg = (a, r, m) => ball(g, ...a, r[0], r[1], r[2], m);
  seg([0, 0, 0], [0.34, 0.3, 0.26], md); seg([0.42, 0.04, 0], [0.19, 0.18, 0.18], dk); for (const k of [-1, 1]) seg([0.5, 0.08, k * 0.13], [0.09, 0.09, 0.07], matte(0x2a2420));
  for (let i = 0; i < 6; i++) seg([-0.38 - i * 0.17, -0.07 - i * 0.045, 0], [0.13, 0.13 - i * 0.012, 0.13 - i * 0.012], i % 2 ? matte(0xe9e2d2) : dk);
  tube(g, [[0.55, -0.02, 0], [0.85, -0.25, 0], [1.08, -0.62, 0]], 0.024, dk);
  for (const k of [-1, 1]) { tube(g, [[0.56, 0.16, k * 0.07], [0.82, 0.4, k * 0.22], [1.02, 0.42, k * 0.34]], 0.016, dk);
    const w = mesh(g, new THREE.CircleGeometry(1, 40), new THREE.MeshPhysicalMaterial({ color: 0xcfe4ee, transparent: true, opacity: 0.55, side: THREE.DoubleSide, roughness: 0.15, depthWrite: false }), -0.5, 0.5, k * 0.34); w.scale.set(0.82, 0.22, 1); w.rotation.set(-H + k * 0.55, 0, -0.32, 'ZXY');
    tube(g, [[0.12, 0.2, k * 0.1], [-0.5, 0.52, k * 0.34], [-1.22, 0.76, k * 0.5]], 0.008, md);
    for (const [ax, bx, cx] of [[0.2, 0.62, 0.92], [0, 0.02, 0.18], [-0.2, -0.7, -1.2]]) tube(g, [[ax, -0.18, k * 0.16], [bx, 0.05 - 0.2, k * 0.72], [cx, -0.95, k * 0.95]], 0.028, dk);
  }
  return g;
}
export function pump(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), iron = new THREE.MeshPhysicalMaterial({ color: 0x3f5a4c, roughness: 0.45, metalness: 0.45, clearcoat: 0.3 });
  box(g, 2.3, 0.26, 1.7, matte(0xa9a296), 0.25, 0.13, 0, 0.06); cyl(g, 0.44, 0.5, 0.26, iron, -0.15, 0.39, 0); cyl(g, 0.31, 0.36, 2.0, iron, -0.15, 1.5, 0);
  for (const y of [0.62, 2.1, 2.5]) torus(g, 0.33, 0.05, iron, -0.15, y, 0).rotation.x = H;
  lathe(g, [[0, 3.14], [0.1, 3.1], [0.36, 2.92], [0.42, 2.66], [0.4, 2.5], [0, 2.5]], iron, -0.15, 0, 0); ball(g, -0.15, 3.22, 0, 0.11, 0.11, 0.11, iron);
  pipe(g, [[0.1, 2.0, 0], [0.62, 2.04, 0], [0.9, 1.86, 0], [0.94, 1.62, 0]], 0.13, iron);
  pipe(g, [[-0.42, 2.68, 0], [-0.85, 2.86, 0], [-1.3, 2.45, 0], [-1.5, 1.55, 0]], 0.07, iron); ball(g, -1.5, 1.5, 0, 0.12, 0.12, 0.12, matte(0x8a5a35));
  cyl(g, 0.09, 0.11, 0.9, glass(0x8fd0ec, 0.7), 0.94, 1.14, 0);
  const b = grp(g, 0.94, 0.26, 0); lathe(b, [[0, 0], [0.36, 0], [0.46, 0.55], [0.43, 0.57], [0.33, 0.05], [0, 0.05]], matte(0xb07a45, { side: THREE.DoubleSide })); for (const y of [0.14, 0.44]) torus(b, 0.37 + y * 0.18, 0.022, metal(0x6f6a62), 0, y, 0).rotation.x = H; cyl(b, 0.4, 0.4, 0.02, glass(0x7fc4e4, 0.85), 0, 0.4, 0);
  return { spout: [0.94, 1.66, 0], handle: [-1.45, 1.9, 0] };
}
// 손 씻기 여섯 단계. 초록 소매는 늘 왼쪽, 주황 소매는 늘 오른쪽에서 들어온다.
const G1 = 0x2f6b4a, G2 = 0xd9973a, S1 = 0xf0c3a0, S2 = 0xdfa57e;
const h2 = (p, pos, rot, o = {}, mirror = false) => { const g = hand(p, pos, rot, { arm: 0.75, ...o }); if (mirror) g.scale.z = -1; return g; };
export function foam(p, n, cx, cy, cz, rx, rz) { const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.08, transparent: true, opacity: 0.78, clearcoat: 1, depthWrite: false }); for (let i = 0; i < n; i++) { const a = i * 2.4, k = sqrt((i + 0.5) / n); const b = mesh(p, new THREE.SphereGeometry(0.04 + 0.05 * seed(i + 2), 18, 12), m, cx + rx * k * cos(a), cy + 0.1 * seed(i + 5), cz + rz * k * sin(a)); b.userData.noShadow = true; } }
// 손가락 하나하나가 보이게 빚은 손. 손목이 원점, x+가 손끝 쪽. paths는 손가락 마디의 [x, y, z] 줄.
export function shaped(p, pos, { paths, thumb, skin = S1, sleeve = G1, flip = false, arm = 0.75, r = 0.095, palm = [0.55, 0.2, 0.62] }) {
  const g = grp(p, ...pos); if (flip) g.rotation.y = PI;
  const parts = [cap([-arm, 0, 0], [-0.1, 0, 0], 0.36, 0.24), ell([0.34, 0, 0], palm)];
  for (const f of paths) parts.push(chain(f.map((q, i) => [...q, r * (1.12 - 0.22 * i / (f.length - 1))]), 0.02));
  if (thumb) parts.push(chain(thumb.map((q, i) => [...q, 0.16 - 0.05 * i / (thumb.length - 1)]), 0.04));
  blob(g, join(0.045, ...parts), [-arm - 0.5, -1.0, -1.3], [2.0, 1.0, 1.3], 0.024, flesh(skin, { roughness: 0.6, clearcoat: 0.15 }));
  cyl(g, 0.42, 0.42, 0.45, matte(sleeve), -arm, 0, 0).rotation.z = H;
  return g;
}
export function washStep(p, n) {
  if (n === 1) { h2(p, [-0.95, 0.5, 0.12], [PI, 0, 0], {}); h2(p, [0.95, 0.95, -0.22], [0, PI, 0], { sleeve: G2 }); foam(p, 9, 0, 1.12, 0, 0.6, 0.5); }
  if (n === 2) { h2(p, [-0.95, 0.5, 0.05], [0, 0, 0], {}); h2(p, [1.0, 0.98, 0.5], [0, PI - 0.55, -0.04], { sleeve: G2, curl: 0.2 }); foam(p, 8, 0.05, 1.2, 0.05, 0.45, 0.35); }
  if (n === 3) { const zs = [-0.42, -0.14, 0.14, 0.42], line = z => [[0.6, 0, z], [1.05, 0, z], [1.62, 0, z]];
    shaped(p, [-1.12, 0.62, -0.07], { paths: zs.map(line), thumb: [[0.1, 0, -0.45], [0.45, 0, -0.82], [0.85, 0, -0.9]], r: 0.1 });
    shaped(p, [1.12, 0.66, 0.07], { paths: zs.map(line), thumb: [[0.1, 0, -0.45], [0.45, 0, -0.82], [0.85, 0, -0.9]], r: 0.1, skin: S2, sleeve: G2, flip: true }); foam(p, 5, 0, 0.9, 0.62, 0.3, 0.12); }
  if (n === 4) { const zs = [-0.42, -0.14, 0.14, 0.42], hook = (z, d) => [[0.6, 0, z], [1.05, 0.0, z], [1.34, 0.2 * d, z], [1.3, 0.5 * d, z], [1.05, 0.56 * d, z]];
    shaped(p, [-1.32, 0.62, -0.07], { paths: zs.map(z => hook(z, 1)), arm: 0.4, r: 0.11, palm: [0.55, 0.22, 0.55] });
    shaped(p, [1.32, 1.12, 0.07], { paths: zs.map(z => hook(z, -1)), arm: 0.4, r: 0.11, palm: [0.55, 0.22, 0.55], skin: S2, sleeve: G2, flip: true }); foam(p, 6, 0, 0.86, 0.58, 0.28, 0.12); }
  if (n === 5) { const flat = z => [[0.6, 0, z], [1.0, 0, z], [1.4, 0, z]];
    shaped(p, [-1.45, 0.6, -0.55], { paths: [-0.42, -0.14, 0.14].map(flat), thumb: [[0.2, 0, 0.35], [0.8, 0.05, 0.75], [1.7, 0.08, 0.88]] });
    const wrap = x => [[0.4, 0.28, x], [0.95, 0.42, x], [1.3, 0.2, x], [1.22, -0.2, x]];
    shaped(p, [1.55, 0.66, 0.33], { paths: [-0.3, -0.08, 0.14, 0.36].map(wrap), thumb: [[0.1, -0.1, 0.45], [0.55, -0.34, 0.55], [1.0, -0.36, 0.45]], skin: S2, sleeve: G2, flip: true, palm: [0.5, 0.3, 0.46], r: 0.1 }); foam(p, 5, 0.3, 1.2, 0.35, 0.35, 0.25); }
  if (n === 6) { const zs = [-0.3, -0.1, 0.11, 0.31];
    shaped(p, [-1.15, 0.45, 0], { paths: zs.map(z => [[0.6, 0, z], [1.05, 0, z], [1.62, 0.05, z]]), arm: 0.4, thumb: [[0.1, 0, -0.35], [0.45, 0.04, -0.66], [0.9, 0.08, -0.72]] });
    shaped(p, [1.25, 1.75, 0], { paths: zs.map(z => [[0.55, 0, z], [0.95, -0.08, z], [1.14, -0.5, z], [1.16, -1.0, z]]), skin: S2, sleeve: G2, flip: true, arm: 0.4, r: 0.1, palm: [0.55, 0.22, 0.46] }); foam(p, 9, 0.12, 0.78, 0.25, 0.4, 0.3); }
  return {};
}
export function board(p, n) {
  const g = grp(p), wood = matte(0xc99a62), paper = matte(0xfbf6e8);
  box(g, 3.4, 2.5, 0.12, wood, 0, 1.4, 0, 0.05); box(g, 3.16, 2.26, 0.03, paper, 0, 1.4, 0.075, 0.01);
  const card = (i, fill) => { const x = -1.03 + 1.03 * (i % 3), y = 1.72 - 0.86 * Math.floor(i / 3); box(g, 0.9, 0.72, 0.03, matte([0xf7d9c4, 0xdcebd2, 0xfbe8b0, 0xd6e8f0, 0xecd9ee, 0xf9d3d0][i]), x, y - 0.12, 0.11, 0.03); if (fill) { const q = grp(g, x, y - 0.14, 0.16); q.scale.setScalar(0.17); q.rotation.x = H; washStep(q, i + 1); q.position.z = 0.02; } return [x, y - 0.12, 0.18]; };
  box(g, 2.3, 0.3, 0.04, matte(0x2f6b4a), 0, 2.27, 0.11, 0.05); for (let i = 0; i < 4; i++) box(g, 0.3, 0.11, 0.02, matte(0xffffff), -0.6 + i * 0.4, 2.27, 0.14, 0.02);
  if (n === 1) { for (let i = 0; i < 6; i++) { const x = -1.03 + 1.03 * (i % 3), y = 1.6 - 0.86 * Math.floor(i / 3); for (const [a, b, w, h] of [[0, 0.36, 0.9, 0.022], [0, -0.36, 0.9, 0.022], [-0.45, 0, 0.022, 0.72], [0.45, 0, 0.022, 0.72]]) box(g, w, h, 0.02, matte(0xa99a80), x + a, y + b, 0.11, 0.004); } const pc = grp(p, 1.0, 0.1, 1.0); pc.rotation.y = -0.6; cyl(pc, 0.075, 0.075, 1.5, paint(0xf3bd3a), 0, 0, 0).rotation.z = H; cyl(pc, 0.075, 0.004, 0.2, matte(0xecc894), 0.85, 0, 0).rotation.z = -H; }
  else { for (let i = 0; i < 6; i++) card(i, n >= 3 || i < 3); }
  const holder = (x, y, a) => { const q = grp(g, x, y, 0.55); q.rotation.z = a; const h = hand(q, [0, 0, 0], [H, 0, 0], { arm: 0.9, curl: 0.7 }); h.scale.setScalar(0.62); return q; };
  if (n === 2) { for (let k = 0; k < 3; k++) tube(g, [[-1.28 + 0.06 * k, 0.86 - 0.14 * k, 0.14], [-1.05, 0.93 - 0.14 * k, 0.14], [-0.82, 0.84 - 0.14 * k, 0.14]], 0.018, matte(0x6b4a2a)); holder(0.15, -0.02, 2.55); const pc = grp(g, -0.6, 0.66, 0.5); pc.rotation.z = -0.75; cyl(pc, 0.07, 0.07, 1.15, paint(0x3d7dd8), 0, 0, 0).rotation.z = H; cyl(pc, 0.008, 0.07, 0.2, matte(0xecc894), -0.67, 0, 0).rotation.z = H; }
  if (n >= 3) { const clip = (x, y, s) => { const a = grp(g, x, y, 0.3); a.scale.setScalar(s); const cl = paint(0xd2553f); for (const k of [-1, 1]) box(a, 0.1, 0.42, 0.14, cl, k * 0.055, 0, 0, 0.04).rotation.z = k * 0.1; torus(a, 0.08, 0.024, metal(0xb9c2c0), 0, 0.02, 0.09); };
    if (n === 3) { clip(0, 2.02, 1.7); holder(0.85, 2.85, -2.45); } else clip(-1.03, 1.97, 1.8); }
  if (n < 4) { for (const k of [-1, 1]) box(g, 0.16, 0.14, 0.7, wood, k * 1.3, 0.07, 0, 0.03); }
  return {};
}
