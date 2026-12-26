// 고1 통합과학2 2단원 전자기 유도: 코일·자석·검류계, 발전기, 손발전기, 자전거 발전기, 패러데이의 쇠고리.
// 검류계 바늘, N·S 글자, 화살표는 굽지 않고 자리만 돌려준다.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, tube, line, lathe, paint, matte, metal, bar, COL } from './parts.js';
import { solenoid, poleBlock, wood, TILT } from './parts-m22-u03.js';
import { wire, bare, socket, holder, knife, led, glow, enamel, RED, BLACK, COPPER, BRASS } from './parts-s62-u03.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, abs, max, min, sqrt, hypot } = Math;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const V = a => new THREE.Vector3(...a);
const stick = (p, a, b, r, mat, n = 32) => { const m = cyl(p, r, r, V(a).distanceTo(V(b)), mat, 0, 0, 0, n); m.position.copy(V(a).add(V(b)).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(b).sub(V(a)).normalize()); return m; };
const rrect = (p, w, h, r, depth, mat, x, y, z, bevel = 0.04) => { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 24 }); g.translate(0, 0, -depth / 2); return mesh(p, g, mat, x, y, z); };

// ── 검류계: 가운데가 0인 눈금, 단자 둘
export function galvo(p, x, z, { s = 1, y = 0, color = 0x2a3646, ry = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = ry; const body = paint(color, { roughness: 0.4 });
  box(g, 2.9, 0.4, 2.0, body, 0, 0.2, 0.1, 0.09);
  const face = grp(g, 0, 1.38, -0.22); face.rotation.x = -TILT;
  rrect(face, 2.9, 2.15, 0.22, 0.5, body, 0, 0, -0.27, 0.05);
  rrect(face, 2.5, 1.62, 0.12, 0.04, metal(0xc9d1da), 0, 0.14, 0.0, 0.02);
  rrect(face, 2.36, 1.48, 0.08, 0.03, matte(0xfcfaf2, { roughness: 0.9 }), 0, 0.14, 0.045, 0.01);
  for (const sx of [-1.3, 1.3]) for (const sy of [-0.94, 0.94]) cyl(face, 0.06, 0.06, 0.04, metal(0x9aa4b0), sx, sy, 0.03, 20).rotation.x = H;
  const PV = -0.42, R = 1.02, A = 0.86, ink = matte(0x252a31);
  for (let i = -10; i <= 10; i++) { const a = i / 10 * A, big = i % 5 === 0, r0 = R - (big ? 0.16 : 0.09); line(face, [sin(a) * r0, PV + cos(a) * r0, 0.074], [sin(a) * R, PV + cos(a) * R, 0.074], ink, big ? 0.016 : 0.008); }
  tube(face, N(41, i => { const a = (i / 40 * 2 - 1) * A; return [sin(a) * R, PV + cos(a) * R, 0.074]; }), 0.008, ink, { n: 60 });
  mesh(face, new THREE.CircleGeometry(0.12, 40, 0, PI), paint(0x1f252d), 0, PV, 0.09); cyl(face, 0.035, 0.035, 0.05, metal(BRASS), 0, PV + 0.01, 0.11, 20).rotation.x = H;
  cyl(face, 0.07, 0.07, 0.05, metal(0xc9d1da), 0, -0.8, 0.02, 24).rotation.x = H; box(face, 0.09, 0.02, 0.012, matte(0x2a2f36), 0, -0.8, 0.05, 0.002);
  const mk = (px, py) => { const o = new THREE.Object3D(); o.position.set(px, py, 0.1); face.add(o); return o; };
  const at = { pivot: mk(0, PV), tip: mk(0, PV + R - 0.04), left: mk(-sin(A) * R, PV + cos(A) * R), right: mk(sin(A) * R, PV + cos(A) * R), under: mk(0, PV + 0.45) };
  const term = [];
  for (const [tx, c] of [[-0.75, RED], [0.75, 0x1f242b]]) {
    cyl(g, 0.19, 0.21, 0.07, metal(0xc9d1da), tx, 0.44, 0.72, 32); cyl(g, 0.085, 0.085, 0.28, metal(BRASS), tx, 0.56, 0.72, 24); cyl(g, 0.15, 0.17, 0.2, paint(c, { roughness: 0.4 }), tx, 0.74, 0.72, 32); cyl(g, 0.07, 0.09, 0.07, paint(c), tx, 0.87, 0.72, 24);
    const o = new THREE.Object3D(); o.position.set(tx, 0.58, 0.82); g.add(o); g.updateMatrixWorld(true); const v = o.getWorldPosition(new THREE.Vector3()); p.worldToLocal(v); term.push([v.x, v.y, v.z]);
  }
  return { at, term };
}
// 코일 받침 두 개
const feet = (p, y, x = 0.85, d = 1.5) => { for (const k of [-1, 1]) box(p, 0.42, y - 0.66, d, matte(0xa8723f, { roughness: 0.6 }), k * x, (y - 0.66) / 2, 0, 0.05); };
const magnet = (p, x, y, z, { len = 2.5, flip = true } = {}) => bar(p, x, y, z, { len, flip, face: 'none', hgt: 0.6, dep: 0.6 });

// ── 코일 + 막대자석 + 검류계. mx = 자석 가운데 자리
export function induction(p, { mx = -3.6 } = {}) {
  wood(p, 12.4, 5.6, 0, 0, 0.3, 0xc99a62);
  const y = 1.55, c = grp(p, 0, 0, 0), s = solenoid(c, 0, y, 0, { len: 2.3, r: 0.6, turns: 13 }); feet(c, y);
  magnet(p, mx, y, 0);
  const g = galvo(p, 3.9, 0.55, { s: 0.92, ry: -0.16 });
  bare(p, [s.a, [s.a[0] - 0.1, 0.5, 0.45], [-1.0, 0.09, 1.3], [0.6, 0.08, 2.1], [2.4, 0.1, 2.05], g.term[0]], RED);
  bare(p, [s.b, [s.b[0] + 0.1, 0.5, 0.4], [1.9, 0.09, 1.1], [3.0, 0.08, 1.75], [4.4, 0.12, 2.0], g.term[1]], BLACK);
  return { ...g.at, n: [mx + 1.0, y + 0.3, 0.3], s: [mx - 1.0, y + 0.3, 0.3], nEnd: [mx + 1.25, y, 0], sEnd: [mx - 1.25, y, 0], magTop: [mx, y + 0.5, 0], coil: [0, y + 0.75, 0], coilL: [-1.35, y, 0.6], coilR: [1.35, y, 0.6], wire: [0.6, 0.1, 2.1] };
}
// ── 만들기 재료: 에나멜선을 감은 통, 발광 다이오드, 자석, 검류계
export function coilKit(p) {
  wood(p, 12.4, 6.4, 0, 0, 0.3, 0xc99a62);
  const y = 1.2, c = grp(p, -1.0, 0, -0.4), s = solenoid(c, 0, y, 0, { len: 1.6, r: 0.55, turns: 11 }); for (const k of [-1, 1]) box(c, 0.36, y - 0.62, 1.3, matte(0xa8723f), k * 0.6, (y - 0.62) / 2, 0, 0.05);
  magnet(p, -4.3, 0.31, 1.4, { len: 2.4 });
  const g = galvo(p, 3.8, -0.2, { s: 0.92, ry: -0.2 });
  bare(p, [[s.a[0] - 1.0, s.a[1], -0.4], [-2.1, 0.3, 0.3], [-1.2, 0.08, 1.3], [1.2, 0.08, 1.5], g.term[0]], RED);
  bare(p, [[s.b[0] - 1.0, s.b[1], -0.4], [0.0, 0.3, 0.2], [0.8, 0.08, 0.9], [3.0, 0.08, 1.4], g.term[1]], BLACK);
  led(p, 0.6, 1.0, 2.3, { s: 0.85 });
  const sp = grp(p, -2.0, 0, 2.3); lathe(sp, [[0, 0], [0.55, 0], [0.55, 0.08], [0.3, 0.1], [0.3, 0.42], [0.55, 0.44], [0.55, 0.52], [0, 0.52]], paint(0x2b313a), 0, 0, 0, 40); for (let i = 0; i < 9; i++) torus(sp, 0.36 + 0.012 * (i % 2), 0.035, metal(0xc9773f, { roughness: 0.25 }), 0, 0.14 + i * 0.033, 0).rotation.x = H;
  return { coil: [-1.0, y + 0.7, -0.4], magnet: [-4.3, 0.75, 1.4], galvo: [3.8, 2.6, -0.3], led: [0.6, 1.5, 2.3], wire: [-2.0, 0.8, 2.3] };
}
// ── 세로로 세운 코일 위에서 떨어지는 자석. where: above, inside, below
export function coilDrop(p, { where = 'above', nDown = false } = {}) {
  wood(p, 9.6, 5.2, 0, 1.2, 0.3, 0xc99a62);
  const cy = 3.0, c = grp(p, -1.2, cy, 0); c.rotation.z = H; solenoid(c, 0, 0, 0, { len: 1.7, r: 0.66, turns: 10 });
  const m = metal(0x8d98a5); box(p, 1.9, 0.22, 1.5, matte(0x3c4856), -3.3, 0.11, -0.2, 0.05); stick(p, [-3.3, 0.2, -0.3], [-3.3, 6.2, -0.3], 0.09, m);
  stick(p, [-3.3, cy, -0.3], [-1.9, cy, -0.3], 0.075, m); torus(p, 0.8, 0.07, paint(0x3c4856), -1.2, cy, 0).rotation.x = H; box(p, 0.32, 0.32, 0.32, paint(0x3c4856), -3.3, cy, -0.3, 0.05);
  const my = { above: 5.45, inside: 3.55, below: 0.75 }[where];
  const mg = grp(p, -1.2, my, 0); mg.rotation.z = H; magnet(mg, 0, 0, 0, { len: 1.5, flip: !nDown });
  const g = galvo(p, 3.0, 0.3, { s: 0.92, ry: -0.2 });
  bare(p, [[-1.2 - 0.68, cy - 0.85, 0], [-2.1, 1.2, 0.5], [-1.4, 0.09, 1.3], [0.6, 0.08, 1.9], g.term[0]], RED);
  bare(p, [[-1.2 - 0.68, cy + 0.85, 0.06], [-2.35, 2.6, 0.75], [-2.3, 0.2, 1.7], [0.6, 0.08, 2.5], [3.4, 0.1, 2.0], g.term[1]], BLACK);
  return { ...g.at, magnet: [-0.75, my, 0.3], magTop: [-1.2, my + 0.75, 0], magBottom: [-1.2, my - 0.75, 0], coil: [-0.45, cy, 0.5], coilTop: [-1.2, cy + 0.95, 0], coilBottom: [-1.2, cy - 0.95, 0] };
}
// ── 코일 앞에 센 막대자석 두 개를 떼어 놓은 책상
export function twoMagnets(p) {
  wood(p, 13.2, 7.4, 0, 0, 0.4, 0xd9a766);
  const y = 1.25, c = grp(p, -0.6, 0, -1.0), s = solenoid(c, 0, y, 0, { len: 2.0, r: 0.58, turns: 12 }); for (const k of [-1, 1]) box(c, 0.38, y - 0.64, 1.35, matte(0xa8723f), k * 0.75, (y - 0.64) / 2, 0, 0.05);
  const g = galvo(p, 3.9, -1.0, { s: 0.92, ry: -0.2 });
  bare(p, [[s.a[0] - 0.6, s.a[1], -1.0], [-2.0, 0.3, -0.2], [-0.8, 0.08, 0.5], [1.6, 0.08, 0.7], g.term[0]], RED);
  bare(p, [[s.b[0] - 0.6, s.b[1], -1.0], [0.8, 0.3, -0.4], [1.8, 0.08, 0.1], [3.3, 0.08, 0.6], g.term[1]], BLACK);
  const a = grp(p, -3.9, 0, 1.9); a.rotation.y = 0.22; magnet(a, 0, 0.31, 0, { len: 2.6 });
  const b = grp(p, 2.0, 0, 2.6); b.rotation.y = -0.3; magnet(b, 0, 0.31, 0, { len: 2.6, flip: false });
  return { magnet1: [-3.9, 0.7, 1.9], magnet2: [2.0, 0.7, 2.6], coil: [-0.6, y + 0.7, -1.0], galvo: [3.9, 2.6, -1.2] };
}

// ── 발전기: U자 자석 사이에서 손잡이로 돌리는 코일, 고리 두 개와 솔, 꼬마전구
export function generator(p) {
  const cy = 2.45, a = 1.05, back = -1.2, front = 1.15, ang = 0.62, cu = metal(COPPER, { roughness: 0.28, metalness: 0.7 }), steel = metal(0xb9c2cc);
  wood(p, 12.6, 8.4, 0, 1.0, 0.9, 0xb98a58);
  for (const s of [-1, 1]) { poleBlock(p, s * 2.2, cy, -s, s < 0 ? COL.n : COL.s, { h: 2.1, d: 2.4 }); box(p, 0.55, cy - 0.2, 2.46, paint(s < 0 ? COL.n : COL.s, { roughness: 0.3 }), s * 2.62, (cy - 0.2) / 2 + 0.2, 0, 0.06); }
  box(p, 5.8, 0.55, 2.46, metal(0x8d98a5, { roughness: 0.35 }), 0, 0.3, 0, 0.08);
  const rot = (lx, ly, z) => [lx * cos(ang) - ly * sin(ang), cy + lx * sin(ang) + ly * cos(ang), z];
  stick(p, [0, cy, -2.3], [0, cy, back], 0.075, steel); stick(p, [0, cy, front], [0, cy, 3.9], 0.075, steel);
  const poly = (pts, r = 0.18) => { const path = new THREE.CurvePath(), v = pts.map(q => V(q)); for (let i = 0; i < v.length - 1; i++) { const d = v[i + 1].clone().sub(v[i]).normalize(), from = i ? v[i].clone().addScaledVector(d, r) : v[i], to = i < v.length - 2 ? v[i + 1].clone().addScaledVector(d, -r) : v[i + 1]; path.add(new THREE.LineCurve3(from, to)); if (i < v.length - 2) { const d2 = v[i + 2].clone().sub(v[i + 1]).normalize(); path.add(new THREE.QuadraticBezierCurve3(to, v[i + 1], v[i + 1].clone().addScaledVector(d2, r))); } } mesh(p, new THREE.TubeGeometry(path, 260, 0.046, 12, false), cu, 0, 0, 0); };
  for (let k = 0; k < 3; k++) { const o = (k - 1) * 0.1, x1 = a + o, zf = front - o * 0.6, zb = back + o * 0.6;
    poly([rot(0.22, 0, zf), rot(x1, 0, zf), rot(x1, 0, zb), rot(-x1, 0, zb), rot(-x1, 0, zf), rot(-0.22, 0, zf)]); }
  cyl(p, 0.17, 0.17, 0.3, paint(0x2b313a), 0, cy, back, 24).rotation.x = H; cyl(p, 0.2, 0.2, 1.2, paint(0x2b313a), 0, cy, 1.95, 32).rotation.x = H;
  const brass = metal(BRASS, { roughness: 0.22 });
  for (const [z, s] of [[1.65, -1], [2.25, 1]]) { torus(p, 0.3, 0.085, brass, 0, cy, z); cyl(p, 0.27, 0.27, 0.12, brass, 0, cy, z, 40).rotation.x = H; tube(p, [rot(s * 0.22, 0, front), rot(s * 0.22, 0, front + 0.2), [s * 0.12, cy + s * 0.22, z - 0.1], [s * 0.1, cy + s * 0.27, z]], 0.036, cu, { n: 60 });
    box(p, 0.3, 0.2, 0.22, matte(0x3a3f47), s * 0.52, cy, z, 0.04); box(p, 0.08, 0.5, 0.2, brass, s * 0.7, cy - 0.2, z, 0.02); box(p, 0.42, cy - 0.4, 0.3, matte(0x6e7884), s * 0.85, (cy - 0.4) / 2 + 0.0, z, 0.05); box(p, 0.3, 0.14, 0.26, brass, s * 0.76, cy - 0.42, z, 0.03); }
  for (const z of [-2.15, 3.1]) { box(p, 0.7, 0.2, 0.5, matte(0x2b313a), 0, 0.1, z, 0.05); box(p, 0.24, cy, 0.18, paint(0x3c4856), 0, cy / 2, z, 0.05); torus(p, 0.14, 0.07, metal(0xd0a552), 0, cy, z); }
  const hz = 3.9; box(p, 0.22, 1.15, 0.16, paint(0x3c4856), 0, cy - 0.45, hz, 0.06); stick(p, [0, cy - 0.95, hz], [0, cy - 0.95, hz + 0.75], 0.055, steel); stick(p, [0, cy - 0.95, hz + 0.18], [0, cy - 0.95, hz + 0.75], 0.16, paint(0xc8453a, { roughness: 0.35 })); cyl(p, 0.13, 0.13, 0.14, brass, 0, cy, hz, 24).rotation.x = H;
  const lamp = socket(p, 5.0, 2.3, { on: true });
  const L = lamp.left || [4.2, 0.3, 2.3], R = lamp.right || [5.8, 0.3, 2.3];
  wire(p, [[0.85, cy - 0.6, 2.25], [1.4, 0.9, 2.5], [2.2, 0.1, 2.5], [3.2, 0.1, 2.4], L], RED, 0.06);
  wire(p, [[-0.85, cy - 0.6, 1.65], [-1.6, 0.9, 1.9], [-1.4, 0.1, 3.3], [1.6, 0.1, 4.5], [5.6, 0.1, 4.0], [6.3, 0.15, 3.0], R], BLACK, 0.06);
  return { N: [-2.3, cy + 0.5, 1.28], S: [2.3, cy + 0.5, 1.28], sideA: rot(-a, 0, 0), sideB: rot(a, 0, 0), backEnd: rot(0.5, 0, back), axis: [0, cy, 3.4], handle: [0, cy - 0.95, hz + 0.6], crank: [0, cy, hz], ring: [0.3, cy + 0.3, 2.25], brush: [0.85, cy, 2.25], bulb: [5.0, 1.45, 2.3], wire: [2.6, 0.12, 2.5], center: [0, cy, 0] };
}
// ── 손발전기와 전구
export function handGenerator(p) {
  wood(p, 10.6, 6, 0, 0.6, 0.2, 0xd9a766);
  const g = grp(p, -2.2, 0, -0.2); g.rotation.y = 0.35;
  const shell = new THREE.MeshPhysicalMaterial({ color: 0x66b7e8, roughness: 0.12, transparent: true, opacity: 0.34, clearcoat: 1, depthWrite: false });
  box(g, 2.8, 0.35, 1.9, paint(0x2b4a6a), 0, 0.18, 0, 0.1); const body = box(g, 2.6, 2.2, 1.6, shell, 0, 1.45, 0, 0.28); body.userData.noShadow = true; body.material.userData.plain = true; body.renderOrder = 6;
  const gear = (x, y, z, r, c) => { const s = new THREE.Shape(), n = Math.round(r * 30); for (let i = 0; i <= n * 4; i++) { const an = i / (n * 4) * T2, rr = r * (i % 4 < 2 ? 1 : 0.88); i ? s.lineTo(rr * cos(an), rr * sin(an)) : s.moveTo(rr, 0); } const hole = new THREE.Path(); hole.absarc(0, 0, r * 0.18, 0, T2, true); s.holes.push(hole); const geo = new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: false }); geo.translate(0, 0, -0.09); mesh(g, geo, paint(c, { roughness: 0.35 }), x, y, z); cyl(g, r * 0.14, r * 0.14, 1.5, metal(0xc9d1da), x, y, 0, 16).rotation.x = H; };
  gear(-0.45, 1.45, 0.3, 0.82, 0xf2f0e8); gear(0.55, 1.95, 0.3, 0.28, 0xf2c23a); gear(0.55, 1.95, -0.12, 0.62, 0xf2f0e8); gear(0.55, 1.1, -0.12, 0.24, 0xf2c23a);
  const mo = grp(g, 0.55, 1.1, 0.28); cyl(mo, 0.4, 0.4, 0.75, metal(0xaab3bd), 0, 0, 0.0, 40).rotation.x = H; torus(mo, 0.4, 0.03, paint(0x2b313a), 0, 0, 0.38); for (let i = 0; i < 14; i++) torus(mo, 0.2, 0.025, metal(COPPER), 0, 0, 0.1 + i * 0.012).rotation.x = 0;
  const hy = 1.45; cyl(g, 0.12, 0.12, 0.5, metal(0xc9d1da), -0.45, hy, 1.0, 24).rotation.x = H; box(g, 0.3, 1.35, 0.18, paint(0x2b4a6a), -0.45, hy - 0.5, 1.28, 0.08); stick(g, [-0.45, hy - 1.05, 1.28], [-0.45, hy - 1.05, 2.0], 0.06, metal(0xc9d1da)); stick(g, [-0.45, hy - 1.05, 1.48], [-0.45, hy - 1.05, 2.05], 0.18, paint(0xe0762e, { roughness: 0.35 }));
  const lamp = socket(p, 2.9, 0.8, { on: true });
  const L = lamp.left || [2.1, 0.3, 0.8], R = lamp.right || [3.7, 0.3, 0.8];
  wire(p, [[-0.95, 0.5, -0.1], [-0.2, 0.1, 0.8], [0.8, 0.1, 1.2], L], RED, 0.06); wire(p, [[-1.2, 0.5, -0.9], [0.4, 0.1, -1.5], [3.6, 0.1, -1.2], [4.3, 0.15, 0], R], BLACK, 0.06);
  return { handle: [-1.9, 0.5, 1.9], box: [-2.2, 2.65, -0.2], gear: [-2.4, 1.6, 0.6], bulb: [2.9, 1.45, 0.8], wire: [0.5, 0.1, 1.15] };
}
// ── 자전거 바퀴에 댄 발전기와 전조등
export function bikeDynamo(p) {
  const R = 2.6, cy = R + 0.2, steel = paint(0x2f6b8a, { roughness: 0.25 }), chrome = metal(0xc9d1da), dark = paint(0x262a31, { roughness: 0.4 });
  const w = grp(p, 0, cy, 0);
  torus(w, R, 0.2, matte(0x23262b, { roughness: 0.9 }), 0, 0, 0); torus(w, R - 0.24, 0.09, chrome, 0, 0, 0); torus(w, R - 0.33, 0.035, chrome, 0, 0, 0);
  for (let i = 0; i < 90; i++) { const an = i / 90 * T2; for (const s of [-1, 1]) line(w, [cos(an) * (R + 0.02), sin(an) * (R + 0.02), s * 0.19], [cos(an + 0.035) * (R + 0.14), sin(an + 0.035) * (R + 0.14), s * 0.13], matte(0x14161a), 0.018); }
  for (let i = 0; i < 28; i++) { const an = i / 28 * T2, s = i % 2 ? 1 : -1; line(w, [cos(an + 0.45 * s) * 0.2, sin(an + 0.45 * s) * 0.2, s * 0.16], [cos(an) * (R - 0.3), sin(an) * (R - 0.3), s * 0.02], chrome, 0.012); }
  cyl(w, 0.16, 0.16, 0.7, chrome, 0, 0, 0, 24).rotation.x = H; for (const s of [-1, 1]) cyl(w, 0.25, 0.25, 0.05, chrome, 0, 0, s * 0.18, 32).rotation.x = H;
  const top = [1.0, cy + R + 0.75, 0];
  for (const s of [-1, 1]) tube(p, [[-0.02, cy, s * 0.42], [0.12, cy + 0.9, s * 0.44], [0.55, cy + 2.2, s * 0.42], [0.72, cy + R + 0.2, s * 0.3], [0.8, cy + R + 0.5, s * 0.08]], 0.09, steel, { n: 80 });
  for (const s of [-1, 1]) cyl(p, 0.14, 0.14, 0.16, chrome, 0, cy, s * 0.46, 8).rotation.x = H;
  stick(p, [0.78, cy + R + 0.4, 0], top, 0.14, steel); stick(p, top, [top[0] + 0.15, top[1] + 0.6, 0], 0.09, chrome);
  const hx = top[0] + 0.15, hy = top[1] + 0.6;
  tube(p, [[hx + 0.7, hy - 0.1, -2.0], [hx + 0.25, hy + 0.12, -1.3], [hx, hy, -0.5], [hx, hy, 0.5], [hx + 0.25, hy + 0.12, 1.3], [hx + 0.7, hy - 0.1, 2.0]], 0.09, chrome, { n: 100 });
  for (const s of [-1, 1]) { stick(p, [hx + 0.7, hy - 0.1, s * 2.0], [hx + 1.45, hy - 0.22, s * 2.12], 0.14, dark); torus(p, 0.14, 0.03, dark, hx + 0.72, hy - 0.1, s * 2.0).rotation.y = H * 0.7; }
  // 병 모양 발전기: 굴림쇠가 타이어 옆면에 닿는다
  const an = 1.0, rx = cos(an) * R, ry = cy + sin(an) * R, ux = cos(an), uy = sin(an);
  const d = grp(p, rx, ry, 0.5); d.rotation.z = an + H;
  lathe(d, [[0, -0.02], [0.17, 0], [0.19, 0.05], [0.19, 0.18], [0.1, 0.22], [0.08, 0.3], [0.27, 0.34], [0.33, 0.45], [0.33, 1.02], [0.26, 1.12], [0.12, 1.16], [0, 1.16]], metal(0x8f99a6, { roughness: 0.3 }), 0, 0, -0.03, 40);
  for (let i = 0; i < 20; i++) { const t = i / 20 * T2; box(d, 0.022, 0.16, 0.022, metal(0x5a626e), cos(t) * 0.19, 0.11, sin(t) * 0.19 - 0.03, 0.005); }
  const mid = [rx - uy * 0.0 - ux * 0.0 + cos(an + PI) * 0.7 * 0 + (-sin(an + H)) * 0.0, ry, 0.5];
  const body = [rx + sin(an + H) * -0.75, ry + cos(an + H) * 0.75, 0.5];
  stick(p, [body[0], body[1], 0.5], [0.58, cy + 2.35, 0.42], 0.08, dark);
  const lx = hx + 0.55, ly = hy - 0.95; const lg = grp(p, lx, ly, 0); lg.rotation.z = -H;
  lathe(lg, [[0, -0.3], [0.2, -0.28], [0.36, -0.1], [0.46, 0.25], [0.48, 0.42], [0.42, 0.42], [0.36, 0.2], [0.0, 0.0]], paint(0x39414d, { roughness: 0.3 }), 0, 0, 0, 40);
  cyl(lg, 0.42, 0.42, 0.04, new THREE.MeshBasicMaterial({ color: 0xfff2a8, toneMapped: false }), 0, 0.38, 0, 40); torus(lg, 0.45, 0.035, chrome, 0, 0.43, 0).rotation.x = H;
  glow(p, lx + 0.65, ly, 0.1, 1.9);
  stick(p, [hx - 0.15, ly, 0], [lx - 0.25, ly, 0], 0.07, dark);
  const beam = new THREE.ConeGeometry(0.95, 2.6, 48, 1, true); const bm = mesh(p, beam, new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }), lx + 1.75, ly, 0); bm.rotation.z = H; bm.userData.noShadow = true;
  wire(p, [[body[0], body[1] + 0.3, 0.6], [1.7, cy + 2.6, 0.75], [1.15, ly - 0.35, 0.55], [lx - 0.3, ly - 0.2, 0.15]], BLACK, 0.045);
  return { dynamo: [body[0], body[1], 0.85], roller: [rx, ry, 0.45], tire: [-R * 0.72, cy + R * 0.72, 0.2], lamp: [lx + 0.45, ly, 0.45], wire: [1.7, cy + 2.6, 0.75], hub: [0, cy, 0.4], beam: [lx + 2.4, ly, 0] };
}
// ── 패러데이의 쇠고리: 두꺼운 쇠고리 양쪽에 감은 두 코일, 전지와 스위치, 검류계
export function ironRing(p, { closed = true } = {}) {
  wood(p, 14.2, 7.2, 0, 0, 0.5, 0xc99a62);
  const R = 1.7, r = 0.3, cy = R + r + 0.55, iron = metal(0x6f7884, { roughness: 0.42, metalness: 0.75 });
  torus(p, R, r, iron, 0, cy, 0);
  box(p, 2.0, 0.55, 1.2, matte(0x8a5a32), 0, 0.28, 0, 0.08);
  const coil = (c0, c1, col) => { const turns = 12, pts = N(turns * 36 + 1, i => { const t = i / (turns * 36), th = c0 + (c1 - c0) * t, a = t * turns * T2, rr = r + 0.075, q = R + rr * cos(a); return [q * cos(th), cy + q * sin(th), rr * sin(a)]; }); tube(p, pts, 0.062, metal(col, { roughness: 0.24, metalness: 0.7 }), { n: turns * 60 }); return [pts[0], pts[pts.length - 1]]; };
  const A = coil(PI - 0.85, PI + 0.85, 0xc9773f), B = coil(-0.85, 0.85, 0xd98d52);
  const bat = holder(p, -4.6, 2.3, { n: 2, marks: 'none' }), sw = knife(p, -2.0, 2.5, { closed });
  bare(p, [A[0], [-2.6, cy + 1.1, 0.5], [-4.6, 1.6, 0.6], [-6.2, 0.2, 1.4], bat.left], RED);
  bare(p, [A[1], [-2.2, 0.7, 0.7], [-2.6, 0.1, 1.4], [-0.8, 0.1, 2.0], sw.right], BLACK);
  wire(p, [sw.left, [-2.9, 0.15, 2.9], [-3.4, 0.12, 2.7], bat.right], BLACK, 0.055);
  const g = galvo(p, 4.6, 0.6, { s: 0.92, ry: -0.2 });
  bare(p, [B[1], [2.7, cy + 1.0, 0.6], [3.0, 1.6, 1.4], [2.9, 0.12, 2.0], g.term[0]], RED);
  bare(p, [B[0], [2.0, 0.7, 0.9], [2.2, 0.1, 2.4], [4.0, 0.1, 2.8], [5.6, 0.12, 2.2], g.term[1]], BLACK);
  return { ...g.at, ring: [0, cy + R + 0.3, 0], coilA: [-R - 0.45, cy, 0.4], coilB: [R + 0.45, cy, 0.4], battery: [-4.6, 0.9, 2.3], switch: [-2.0, 0.6, 2.5], center: [0, cy, 0] };
}
