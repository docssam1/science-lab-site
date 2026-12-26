// 고1 통합과학2 2단원 발전소 단면: 화력(보일러)·원자력(원자로+증기 발생기) → 터빈 → 발전기 → 변압기·송전탑, 복수기와 냉각수.
// 수력 댐, 지열 발전소, 연료 전지, 조력 방조제 단면. 글자·화살표는 굽지 않는다.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, tube, line, lathe, paint, matte, metal, glass } from './parts.js';
import { N, cl, ss, mix, noise, fbm, land, tree, grass, pebble, boulder, house } from './parts-land.js';
import { seed, ball } from './parts-water.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, abs, max, min, sqrt, hypot, floor, pow } = Math;
const C = c => new THREE.Color(c), V = a => new THREE.Vector3(...a);
const stick = (p, a, b, r, mat, n = 24) => { const m = cyl(p, r, r, V(a).distanceTo(V(b)), mat, 0, 0, 0, n); m.position.copy(V(a).add(V(b)).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(b).sub(V(a)).normalize()); return m; };
// 모서리가 둥근 배관
export function duct(p, pts, r, mat, { bend = 0.35, flange = true } = {}) {
  const v = pts.map(V), path = new THREE.CurvePath();
  for (let i = 0; i < v.length - 1; i++) { const d = v[i + 1].clone().sub(v[i]).normalize(), from = i ? v[i].clone().addScaledVector(d, bend) : v[i], to = i < v.length - 2 ? v[i + 1].clone().addScaledVector(d, -bend) : v[i + 1]; path.add(new THREE.LineCurve3(from, to)); if (i < v.length - 2) { const d2 = v[i + 2].clone().sub(v[i + 1]).normalize(); path.add(new THREE.QuadraticBezierCurve3(to, v[i + 1], v[i + 1].clone().addScaledVector(d2, bend))); } }
  mesh(p, new THREE.TubeGeometry(path, 40 * pts.length, r, 20, false), mat, 0, 0, 0);
  if (flange) for (const [i, j] of [[0, 1], [v.length - 1, v.length - 2]]) { const d = v[j].clone().sub(v[i]).normalize(), at = v[i].clone().addScaledVector(d, 0.08); const f = cyl(p, r * 1.35, r * 1.35, 0.11, metal(0x8a949e), at.x, at.y, at.z, 24); f.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); }
}
export function smoke(p, list, color = 0xaeb6bf) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  for (let i = 0; i < 90; i++) { const an = seed(i) * 7, r = 74 * sqrt(seed(i + 3)), x = 128 + r * cos(an), y = 128 + r * sin(an) * 0.85, rr = 24 + 30 * seed(i + 9), gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(255,255,255,.42)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  const t = new THREE.CanvasTexture(c);
  list.forEach(([x, y, z, w], i) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color, transparent: true, opacity: 0.95, depthWrite: false })); m.position.set(x, y, z); m.scale.set(w * 1.2, w, 1); m.material.rotation = seed(i * 7 + 1) * 6; p.add(m); });
}
const steamM = () => paint(0xf2e4d0, { roughness: 0.3 }), coldM = () => paint(0x2f7fd0, { roughness: 0.25 }), warmM = () => paint(0x57b4d8, { roughness: 0.25 }), feedM = () => paint(0x6aa6e0, { roughness: 0.3 }), hotM = () => paint(0xe0762e, { roughness: 0.3 });
const seeThrough = (p, w, h, d, x, y, z, c = 0xbfe4f4, o = 0.18) => { const m = box(p, w, h, d, new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.04, clearcoat: 1, depthWrite: false }), x, y, z, 0.04); m.userData.noShadow = true; m.material.userData.plain = true; m.renderOrder = 6; return m; };
const flame = (p, x, y, z, h, w) => { for (const [s, c, o] of [[1, 0xe8421a, 0.82], [0.68, 0xff9a1f, 0.9], [0.4, 0xffe27a, 1]]) { const g = new THREE.LatheGeometry([[0, 0], [0.34, 0.08], [0.42, 0.3], [0.3, 0.55], [0.14, 0.78], [0.05, 0.92], [0, 1]].map(q => new THREE.Vector2(q[0] * w * s, q[1] * h * s)), 24); const a = g.attributes.position; for (let i = 0; i < a.count; i++) a.setX(i, a.getX(i) + 0.09 * w * sin(a.getY(i) / h * 7 + x * 5) * a.getY(i) / h); g.computeVertexNormals(); const m = mesh(p, g, new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: true, opacity: o, depthWrite: false }), x, y, z + (1 - s) * w * 0.5); m.userData.noShadow = true; m.renderOrder = 3 + (1 - s) * 3; } };
// 터빈: 축(x)에 날개바퀴가 뒤로 갈수록 커진다. 앞을 연 원뿔 껍데기
function turbine(p, x0, y) {
  const g = grp(p, x0, y, 0), blade = metal(0xd9a441, { roughness: 0.3 }), steel = metal(0xb9c2cc, { roughness: 0.25 }), R = [0.5, 0.64, 0.78, 0.92, 1.06];
  stick(g, [-1.45, 0, 0], [1.75, 0, 0], 0.13, steel);
  R.forEach((r, i) => { const x = -0.92 + i * 0.46; const hub = cyl(g, 0.24 + i * 0.015, 0.24 + i * 0.015, 0.3, metal(0x6f7b86), x, 0, 0, 32); hub.rotation.z = H; for (let k = 0; k < 30; k++) { const b = grp(g, x, 0, 0); b.rotation.x = k / 30 * T2; const m = box(b, 0.055, r - 0.22, 0.16, blade, 0, (r + 0.22) / 2, 0, 0.015); m.rotation.y = 0.62; } const t = torus(g, r, 0.025, blade, x, 0, 0); t.rotation.y = H; });
  const prof = [[0.34, -1.35], [0.62, -1.2], [1.18, 1.05], [1.22, 1.2], [0.34, 1.35]];
  const shell = new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(...q)), 72, PI * 0.5, PI); const m = mesh(g, shell, paint(0x3f7f86, { roughness: 0.35, side: THREE.DoubleSide }), 0, 0, 0); m.rotation.z = -H;
  for (const s of [-1, 1]) for (const [a, b] of [[prof[0], prof[1]], [prof[1], prof[2]], [prof[2], prof[3]], [prof[3], prof[4]]]) stick(g, [a[1], s * a[0], 0], [b[1], s * b[0], 0], 0.055, paint(0x2b5f66), 12);
  for (const s of [-1.55, 1.55]) { box(g, 0.34, 0.5, 0.6, matte(0x6e7884), s, -0.3, -0.05, 0.05); torus(g, 0.18, 0.07, metal(0x8a949e), s, 0, 0).rotation.y = H; box(g, 0.3, y - 0.55, 0.34, matte(0x6e7884), s, -(y - 0.55) / 2 - 0.45 + 0.1, -0.35, 0.05); }
}
// 발전기: 가운데 자석 회전자, 둘레에 코일. 앞을 연 원통
function generatorCut(p, x0, y) {
  const g = grp(p, x0, y, 0), cu = metal(0xc9773f, { roughness: 0.25, metalness: 0.75 });
  stick(g, [-1.45, 0, 0], [1.05, 0, 0], 0.13, metal(0xb9c2cc));
  const r = box(g, 1.45, 0.42, 0.5, paint(0xd8382c), 0, 0.22, 0.02, 0.1); r.name = 'n'; box(g, 1.45, 0.42, 0.5, paint(0x1f6fd0), 0, -0.22, 0.02, 0.1);
  for (let k = 0; k < 11; k++) { const th = -0.5 * PI + PI * k / 10, yy = sin(th) * 0.82, zz = -cos(th) * 0.82; const c = grp(g, 0, yy, zz); c.rotation.x = -th; box(c, 1.5, 0.12, 0.16, cu, 0, 0, 0, 0.05); for (let j = 0; j < 9; j++) torus(c, 0.085, 0.022, cu, -0.64 + j * 0.16, 0, 0).rotation.y = H; }
  const shell = new THREE.CylinderGeometry(1.06, 1.06, 1.85, 72, 1, true, PI * 0.5, PI); const m = mesh(g, shell, paint(0x4a7fbf, { roughness: 0.35, side: THREE.DoubleSide }), 0, 0, 0); m.rotation.z = H;
  for (const x of [-0.93, 0.93]) { const e = mesh(g, new THREE.RingGeometry(0.2, 1.06, 72, 1, 0, PI), paint(0x3a679c, { side: THREE.DoubleSide }), x, 0, 0); e.rotation.order = 'YXZ'; e.rotation.set(0, H, H); torus(g, 0.18, 0.06, metal(0x8a949e), x, 0, 0).rotation.y = H; for (const s of [-1, 1]) stick(g, [x, s * 0.2, 0], [x, s * 1.08, 0], 0.05, paint(0x2b4a70), 12); }
  box(g, 1.6, y - 1.0, 1.0, matte(0x6e7884), 0, -(y - 1.0) / 2 - 1.0 + 0.0, -0.35, 0.06);
}
export function pylon(p, x, z, h = 4.6) {
  const g = grp(p, x, 0, z), m = metal(0x8a949e, { roughness: 0.45 }), w = y => 0.72 - 0.56 * y / h;
  const lv = N(7, i => h * (1 - pow(1 - i / 6, 1.35)));
  for (let i = 0; i < 6; i++) { const a = lv[i], b = lv[i + 1], wa = w(a), wb = w(b); for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) stick(g, [sx * wa, a, sz * wa], [sx * wb, b, sz * wb], 0.035, m, 8); for (const [ax, az, bx, bz] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) { stick(g, [ax * wa, a, az * wa], [bx * wb, b, bz * wb], 0.018, m, 6); stick(g, [bx * wa, a, bz * wa], [ax * wb, b, az * wb], 0.018, m, 6); stick(g, [ax * wb, b, az * wb], [bx * wb, b, bz * wb], 0.022, m, 6); } }
  const arms = [];
  for (const [y, l] of [[h * 0.74, 1.15], [h * 0.93, 0.85]]) { stick(g, [0, y, -l], [0, y, l], 0.04, m, 8); for (const s of [-1, 1]) { stick(g, [0, y + 0.32, 0], [0, y, s * l], 0.02, m, 6); for (let k = 0; k < 3; k++) cyl(g, 0.075, 0.075, 0.05, paint(0x3f8f86), 0, y - 0.08 - k * 0.08, s * l, 16); stick(g, [0, y, s * l], [0, y - 0.3, s * l], 0.015, m, 6); arms.push([x, y - 0.3, z + s * l]); } }
  return arms;
}
function transformer(p, x, z) {
  const g = grp(p, x, 0, z); box(g, 1.15, 0.2, 1.0, matte(0x8d8a84), 0, 0.1, 0, 0.04); box(g, 0.9, 0.95, 0.75, paint(0x7d8a98, { roughness: 0.4 }), 0, 0.68, 0, 0.08);
  for (let i = 0; i < 7; i++) box(g, 0.04, 0.75, 0.9, paint(0x66727f), -0.36 + i * 0.12, 0.66, 0, 0.012);
  const tops = []; for (const k of [-0.28, 0, 0.28]) { cyl(g, 0.05, 0.07, 0.5, matte(0xe8e4da), k, 1.4, 0, 16); for (let i = 0; i < 4; i++) cyl(g, 0.11, 0.11, 0.04, matte(0xb8643c), k, 1.22 + i * 0.1, 0, 20); ball(g, k, 1.68, 0, 0.06, 0.06, 0.06, metal(0xd9b25a), 12); tops.push([x + k, 1.68, z]); }
  return tops;
}
const sag = (p, a, b, d = 0.25) => tube(p, N(21, i => { const t = i / 20; return [mix(a[0], b[0], t), mix(a[1], b[1], t) - d * 4 * t * (1 - t), mix(a[2], b[2], t)]; }), 0.022, matte(0x2a2f36), { n: 40 });

// ── 화력·원자력 발전소 단면
export function plant(p, { nuclear = false } = {}) {
  const TY = 2.55, D = 4.4;
  box(p, 17.6, 0.5, D, matte(0xc4bfb4), 0.2, -0.25, -0.2, 0.05); box(p, 17.7, 0.3, D + 0.08, matte(0x9b7a55), 0.2, -0.62, -0.2, 0.03);
  const at = {};
  if (!nuclear) {
    const bx = -5.7, brick = matte(0xb4654a, { roughness: 0.95 }), wallM = matte(0x8a949e);
    box(p, 3.1, 4.5, 0.25, matte(0x9a5a44), bx, 2.3, -1.25, 0.03);
    for (let j = 0; j < 20; j++) for (let i = 0; i < 8; i++) { const x = bx - 1.36 + i * 0.39 + (j % 2) * 0.19; if (x > bx + 1.4) continue; box(p, 0.35, 0.18, 0.03, matte([0xb4654a, 0xa85a42, 0xc07256][floor(seed(i * 13 + j) * 3)]), x, 0.18 + j * 0.22, -1.11, 0.012); }
    for (const s of [-1, 1]) box(p, 0.26, 4.5, 1.7, wallM, bx + s * 1.66, 2.3, -0.4, 0.05); box(p, 3.6, 0.24, 1.7, wallM, bx, 4.65, -0.4, 0.05); box(p, 3.6, 0.2, 1.7, matte(0x5d6670), bx, 0.1, -0.4, 0.04);
    for (let i = 0; i < 9; i++) stick(p, [bx - 1.2 + i * 0.3, 0.42, -0.9], [bx - 1.2 + i * 0.3, 0.42, 0.35], 0.045, metal(0x4a525c), 10);
    for (let i = 0; i < 5; i++) { const x = bx - 0.95 + i * 0.47; boulder(p, x, 0.52, -0.1 + 0.2 * (i % 2), 0.19, 0x26221f); flame(p, x, 0.55, -0.15, 0.95 + 0.3 * seed(i), 0.62); }
    const zig = []; for (let i = 0; i < 7; i++) { const x = bx - 1.05 + i * 0.35; zig.push(...(i % 2 ? [[x, 3.6, -0.45], [x, 1.75, -0.45]] : [[x, 1.75, -0.45], [x, 3.6, -0.45]])); }
    duct(p, [[bx + 1.45, 1.55, -0.45], [bx - 1.05, 1.55, -0.45], ...zig.slice(0), [bx + 1.05, 4.05, -0.45]], 0.085, metal(0xc8d0d8, { roughness: 0.25 }), { bend: 0.14, flange: false });
    const drum = cyl(p, 0.34, 0.34, 2.5, paint(0xd8d2c6, { roughness: 0.3 }), bx, 4.15, -0.45, 32); drum.rotation.z = H; for (const s of [-1, 1]) ball(p, bx + s * 1.25, 4.15, -0.45, 0.14, 0.34, 0.34, paint(0xd8d2c6));
    // 굴뚝
    cyl(p, 0.36, 0.5, 6.4, matte(0xd8d4cc), -8.0, 3.2, -1.4, 40); for (const y of [5.2, 5.9]) cyl(p, 0.4 + (6.4 - y) * 0.021, 0.4 + (6.4 - y) * 0.021, 0.34, matte(0xc4483a), -8.0, y, -1.4, 40);
    duct(p, [[bx - 1.6, 3.9, -1.0], [-8.0, 3.9, -1.0], [-8.0, 3.9, -1.3]], 0.24, matte(0x8a949e), { bend: 0.2, flange: false });
    smoke(p, [[-7.95, 6.75, -1.4, 0.9], [-7.65, 7.15, -1.4, 1.3], [-7.2, 7.45, -1.4, 1.5], [-6.6, 7.65, -1.4, 1.3], [-7.0, 7.3, -1.3, 1.1]]);
    duct(p, [[bx, 4.45, -0.45], [bx, 5.35, -0.45], [-2.35, 5.35, -0.2], [-2.35, TY + 0.45, -0.1], [-2.0, TY + 0.45, 0]], 0.19, steamM());
    duct(p, [[-0.9, 0.62, -0.7], [-3.4, 0.62, -0.7], [-3.4, 1.55, -0.45], [bx + 1.55, 1.55, -0.45]], 0.14, feedM());
    at.boiler = [bx, 3.0, 0.45]; at.boilerTop = [bx, 4.8, 0.45]; at.furnace = [bx, 0.9, 0.4]; at.fuel = [bx, 0.4, 0.4]; at.drum = [bx, 4.15, -0.1]; at.tubes = [bx - 0.4, 2.6, -0.3]; at.chimney = [-8.0, 6.3, -1.0]; at.steam = [-4.0, 5.35, -0.3];
  } else {
    const bx = -5.6, R = 2.7, conc = matte(0xc9c4b8, { roughness: 0.95 });
    const wall = (r, col, side) => { const m = mesh(p, new THREE.CylinderGeometry(r, r, 2.9, 72, 1, true, PI * 0.5, PI), matte(col, { side }), bx, 1.45, -0.35); const d = mesh(p, new THREE.SphereGeometry(r, 72, 36, PI, PI, 0, H), matte(col, { side }), bx, 2.9, -0.35); d.scale.y = 0.86; m.userData.noShadow = d.userData.noShadow = true; };
    wall(R, 0xb9b4a8, THREE.BackSide); wall(R + 0.16, 0xd8d3c7, THREE.FrontSide);
    for (const s of [-1, 1]) box(p, 0.18, 2.9, 0.18, conc, bx + s * (R + 0.08), 1.45, -0.35, 0.02);
    tube(p, N(49, i => { const a = PI * i / 48; return [bx + (R + 0.08) * cos(a), 2.9 + (R + 0.08) * 0.86 * sin(a), -0.35]; }), 0.09, conc, { n: 90 });
    box(p, 5.7, 0.22, 1.7, conc, bx, 0.11, -0.45, 0.04);
    // 원자로
    const rx = bx - 1.05, steel = paint(0x9aa6b4, { roughness: 0.3, side: THREE.DoubleSide });
    const half = (x, y0, h, r, m) => { mesh(p, new THREE.CylinderGeometry(r, r, h, 48, 1, true, PI * 0.5, PI), m, x, y0 + h / 2, -0.35); mesh(p, new THREE.SphereGeometry(r, 48, 24, PI, PI, 0, H), m, x, y0 + h, -0.35); mesh(p, new THREE.SphereGeometry(r, 48, 24, PI, PI, H, H), m, x, y0, -0.35); for (const s of [-1, 1]) stick(p, [x + s * r, y0, -0.35], [x + s * r, y0 + h, -0.35], 0.05, metal(0x6f7b86), 10); tube(p, N(33, i => { const a = PI * i / 32; return [x + r * cos(a), y0 + h + r * sin(a), -0.35]; }), 0.05, metal(0x6f7b86), { n: 60 }); tube(p, N(33, i => { const a = PI + PI * i / 32; return [x + r * cos(a), y0 + r * sin(a), -0.35]; }), 0.05, metal(0x6f7b86), { n: 60 }); };
    half(rx, 0.95, 1.55, 0.68, steel); box(p, 1.0, 0.5, 0.8, matte(0x6e7884), rx, 0.35, -0.5, 0.05);
    const glowM = new THREE.MeshStandardMaterial({ color: 0x55d8a0, emissive: 0x2fbf86, emissiveIntensity: 0.55, roughness: 0.3 });
    for (let i = 0; i < 7; i++) for (const z of [-0.5, -0.18]) stick(p, [rx - 0.39 + i * 0.13, 0.95, z], [rx - 0.39 + i * 0.13, 1.85, z], 0.035, glowM, 10);
    for (let i = 0; i < 3; i++) { const x = rx - 0.26 + i * 0.26; stick(p, [x, 1.6, -0.34], [x, 3.55, -0.34], 0.042, metal(0x3a424c, { roughness: 0.3 }), 10); box(p, 0.15, 0.3, 0.15, paint(0x2b313a), x, 3.6, -0.34, 0.03); }
    // 증기 발생기(U자 관)
    const sx = bx + 1.15; half(sx, 1.15, 2.55, 0.56, steel); box(p, 0.8, 0.9, 0.7, matte(0x6e7884), sx, 0.4, -0.55, 0.05);
    for (const [r, z] of [[0.34, -0.4], [0.24, -0.25], [0.14, -0.1]]) tube(p, [[sx - r, 1.2, z], [sx - r, 2.8, z], [sx - r * 0.7, 2.8 + r * 0.8, z], [sx, 2.8 + r * 1.1, z], [sx + r * 0.7, 2.8 + r * 0.8, z], [sx + r, 2.8, z], [sx + r, 1.2, z]], 0.035, hotM(), { n: 80 });
    duct(p, [[rx + 0.66, 2.15, -0.35], [sx - 0.62, 2.15, -0.35], [sx - 0.56, 1.5, -0.35]], 0.14, hotM(), { bend: 0.18, flange: false });
    duct(p, [[sx - 0.34, 0.72, -0.3], [sx - 0.34, 0.45, -0.2], [rx + 0.8, 0.45, -0.2], [rx + 0.8, 1.2, -0.35], [rx + 0.66, 1.2, -0.35]], 0.14, hotM(), { bend: 0.16, flange: false });
    const pm = grp(p, (rx + sx) / 2 + 0.05, 0.55, -0.1); ball(pm, 0, 0, 0, 0.28, 0.28, 0.26, paint(0x2f6b4a)); cyl(pm, 0.15, 0.15, 0.42, paint(0x2f6b4a), 0, 0.34, 0, 20);
    duct(p, [[sx, 4.25, -0.35], [sx, 5.0, -0.35], [sx, 5.55, -0.35], [-2.35, 5.55, -0.2], [-2.35, TY + 0.45, -0.1], [-2.0, TY + 0.45, 0]], 0.19, steamM());
    duct(p, [[-0.9, 0.62, -0.7], [-2.7, 0.62, -0.7], [-2.7, 1.55, -0.35], [sx + 0.56, 1.55, -0.35]], 0.14, feedM());
    at.reactor = [rx, 2.7, 0.3]; at.fuel = [rx, 1.3, 0.1]; at.controlRod = [rx, 3.5, -0.2]; at.steamGen = [sx, 3.7, 0.2]; at.loop = [(rx + sx) / 2, 2.15, -0.2]; at.pump = [(rx + sx) / 2, 0.55, 0.2]; at.containment = [bx - 2.3, 4.2, -0.2]; at.steam = [-2.35, 4.4, 0.1];
  }
  turbine(p, -0.55, TY); generatorCut(p, 2.55, TY); stick(p, [1.1, TY, 0], [1.3, TY, 0], 0.2, metal(0x8a949e));
  // 복수기: 터빈에서 나온 증기를 냉각수 관으로 식혀 물로
  duct(p, [[0.55, TY - 0.6, 0], [0.55, 1.5, -0.1]], 0.3, steamM(), { flange: false });
  box(p, 2.3, 1.15, 0.12, paint(0x6e7884), 0.15, 0.95, -0.95, 0.03); box(p, 2.3, 0.14, 1.2, paint(0x6e7884), 0.15, 0.42, -0.35, 0.03);
  for (const s of [-1, 1]) box(p, 0.12, 1.15, 1.2, paint(0x6e7884), 0.15 + s * 1.15, 0.95, -0.35, 0.03);
  box(p, 2.18, 0.2, 1.05, new THREE.MeshPhysicalMaterial({ color: 0x6fc4ee, roughness: 0.08, transparent: true, opacity: 0.8 }), 0.15, 0.6, -0.35, 0.02);
  seeThrough(p, 2.3, 1.15, 0.06, 0.15, 0.95, 0.24);
  const coil = []; for (let i = 0; i < 6; i++) { const x = -0.7 + i * 0.34; coil.push(...(i % 2 ? [[x, 1.3, -0.1], [x, 0.82, -0.1]] : [[x, 0.82, -0.1], [x, 1.3, -0.1]])); }
  duct(p, [[-0.7, 0.3, 1.5], [-0.7, 0.3, 0.5], [-0.7, 0.82, -0.1], ...coil.slice(1), [1.0, 0.95, 0.4], [1.0, 0.3, 0.8], [1.0, 0.3, 1.5]], 0.07, coldM(), { bend: 0.12, flange: false });
  duct(p, [[-0.7, 0.3, 0.55], [-0.7, 0.3, 1.9]], 0.17, coldM()); duct(p, [[1.0, 0.3, 0.55], [1.0, 0.3, 1.9]], 0.17, hotM());
  // 바닷물
  box(p, 4.2, 0.26, 0.75, matte(0x8d8a84), 0.15, 0.02, 1.95, 0.03); const sea = box(p, 4.0, 0.16, 0.6, new THREE.MeshPhysicalMaterial({ color: 0x2f9fc8, roughness: 0.06, clearcoat: 1 }), 0.15, 0.12, 1.95, 0.02); sea.userData.noShadow = true;
  const pm = grp(p, -1.7, 0.62, -0.7); ball(pm, 0, 0, 0, 0.3, 0.3, 0.28, paint(0x2f6b4a)); cyl(pm, 0.12, 0.12, 0.36, paint(0x2b313a), 0, 0.34, 0, 20);
  // 발전기 → 변압기 → 송전탑
  const t = transformer(p, 5.0, -0.2), arms = pylon(p, 7.6, -0.5, 5.6);
  for (let k = 0; k < 3; k++) tube(p, [[3.25, TY + 1.02, -0.28 + k * 0.01], [3.6 + k * 0.1, TY + 1.5, -0.25], [t[k][0] - 0.2, 3.0, t[k][2]], t[k]], 0.028, matte(0x2a2f36), { n: 60 });
  for (let k = 0; k < 3; k++) sag(p, t[k], arms[[1, 0, 3][k]], 0.2);
  for (const a of arms) sag(p, a, [9.0, a[1] - 0.35, a[2]], 0.1);
  return { ...at, turbine: [-0.55, TY + 1.15, 0.4], turbineIn: [-1.9, TY + 0.45, 0], rotor: [-0.55, TY, 1.0], shaft: [1.2, TY, 0.2], generator: [2.55, TY + 1.15, 0.4], magnet: [2.55, TY, 0.4], coil: [2.55, TY - 0.8, 0.3], condenser: [0.15, 1.0, 0.4], coolIn: [-0.7, 0.3, 1.3], coolOut: [1.0, 0.3, 1.3], sea: [0.9, 0.2, 2.2], feed: [-2.2, 0.62, -0.5], transformer: [5.0, 1.4, 0.3], tower: [7.6, 5.4, 0], wires: [8.6, 3.9, 0] };
}

// ── 수력 발전 댐 단면: 높은 곳의 저수지 → 수압관 → 터빈 → 발전기
const water = (o = 0.78, c = 0x3f9fd2) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, transparent: true, opacity: o, clearcoat: 1, depthWrite: false });
const prism = (p, pts, z0, z1, mat) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); return mesh(p, g, mat, 0, 0, z0); };
export function damSection(p, { rain = false } = {}) {
  const D = 3.6, zb = -D / 2, zf = D / 2;
  prism(p, [[-7, -0.6], [7, -0.6], [7, 0], [-7, 0]], zb, zf, matte(0x8a6a4a));
  prism(p, [[-7, 0], [-1.6, 0], [-2.0, 2.3], [-3.6, 2.6], [-5.6, 3.1], [-7, 4.0]], zb, zf - 0.02, matte(0x9b7a55));
  prism(p, [[-7, 3.95], [-5.6, 3.05], [-3.6, 2.55], [-2.0, 2.25], [-2.02, 2.33], [-3.6, 2.66], [-5.6, 3.18], [-7, 4.1]], zb - 0.01, zf - 0.01, matte(0x6e9a40));
  const lake = prism(p, [[-5.3, 3.1], [-3.6, 2.66], [-2.0, 2.36], [-0.9, 2.3], [-0.98, 4.55], [-6.0, 4.55]], zb + 0.02, zf - 0.04, water(0.82)); lake.userData.noShadow = true; lake.material.userData.plain = true;
  const top = box(p, 5.0, 0.03, D - 0.06, water(0.6, 0x9fdcf2), -3.5, 4.56, -0.01, 0.008); top.userData.noShadow = true; top.material.userData.plain = true;
  // 댐 몸통
  const conc = matte(0xc4bfb4, { roughness: 0.95 });
  prism(p, [[-1.6, 0], [1.5, 0], [0.45, 2.6], [0.12, 4.95], [-0.95, 4.95], [-1.0, 2.2]], zb, zf - 0.02, conc);
  for (const y of [1.0, 2.0, 3.0, 4.0]) line(p, [-0.98, y, zf - 0.01], [1.5 - (y < 2.6 ? y * 0.404 : 1.05 + (y - 2.6) * 0.14), y, zf - 0.01], matte(0xa8a298), 0.02);
  box(p, 1.35, 0.14, D, matte(0x8d8a84), -0.42, 5.0, -0.01, 0.02); for (let i = 0; i < 11; i++) line(p, [0.22, 5.05, zb + 0.1 + i * 0.34], [0.22, 5.4, zb + 0.1 + i * 0.34], metal(), 0.022); line(p, [0.22, 5.4, zb + 0.1], [0.22, 5.4, zb + 3.5], metal(), 0.022);
  // 앞면에 드러난 수압관(속의 물이 보인다)
  const z = zf + 0.22, gl = new THREE.MeshPhysicalMaterial({ color: 0xd4eef5, roughness: 0.05, transparent: true, opacity: 0.3, clearcoat: 1, depthWrite: false });
  const path = new THREE.CatmullRomCurve3([[-1.35, 3.0, z], [-0.55, 2.85, z], [0.2, 2.2, z], [0.85, 1.25, z], [1.45, 0.82, z], [2.15, 0.75, z]].map(V));
  mesh(p, new THREE.TubeGeometry(path, 120, 0.2, 24, false), water(0.9, 0x2f8fd0), 0, 0, 0);
  const sh = mesh(p, new THREE.TubeGeometry(path, 120, 0.3, 24, false), gl, 0, 0, 0); sh.userData.noShadow = true; sh.material.userData.plain = true; sh.renderOrder = 6;
  for (const t of [0.04, 0.3, 0.56, 0.82]) { const q = path.getPoint(t), d = path.getTangent(t); const f = torus(p, 0.32, 0.05, metal(0x6f7b86), q.x, q.y, q.z); f.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d); }
  for (let i = 0; i < 6; i++) stick(p, [-1.4, 2.6 + i * 0.16, z - 0.3], [-1.4, 2.6 + i * 0.16, z + 0.3], 0.025, metal(0x4a525c), 8);
  // 터빈실: 터빈(누운 바퀴)과 발전기(위)
  box(p, 2.9, 0.14, 1.3, matte(0x8d8a84), 2.9, 0.07, z - 0.45, 0.02); box(p, 2.9, 3.3, 0.14, matte(0xe6ddc8), 2.9, 1.65, z - 0.82, 0.03); box(p, 3.1, 0.16, 1.4, paint(0x2f6b4a), 2.9, 3.38, z - 0.22, 0.04); box(p, 0.14, 2.4, 1.2, matte(0xe6ddc8), 4.3, 2.1, z - 0.25, 0.03);
  const cas = mesh(p, new THREE.CylinderGeometry(0.75, 0.75, 0.62, 56, 1, true, PI * 0.5, PI), paint(0x3f7f86, { side: THREE.DoubleSide }), 2.75, 0.75, z - 0.05); torus(p, 0.75, 0.07, paint(0x2b5f66), 2.75, 1.06, z - 0.05).rotation.x = H; torus(p, 0.75, 0.07, paint(0x2b5f66), 2.75, 0.44, z - 0.05).rotation.x = H;
  const w = grp(p, 2.75, 0.75, z - 0.05); cyl(w, 0.2, 0.2, 0.45, metal(0x6f7b86), 0, 0, 0, 32); for (let k = 0; k < 14; k++) { const b = grp(w); b.rotation.y = k / 14 * T2; const m = box(b, 0.05, 0.34, 0.42, metal(0xd9a441, { roughness: 0.3 }), 0, 0, 0.4, 0.012); m.rotation.z = 0.3; m.rotation.y = 0.3; }
  stick(p, [2.75, 0.95, z - 0.05], [2.75, 2.15, z - 0.05], 0.1, metal(0xb9c2cc));
  const gy = 2.55; cyl(p, 0.72, 0.72, 0.1, paint(0x3a679c), 2.75, gy - 0.48, z - 0.05, 48); cyl(p, 0.72, 0.72, 0.1, paint(0x3a679c), 2.75, gy + 0.48, z - 0.05, 48);
  mesh(p, new THREE.CylinderGeometry(0.72, 0.72, 0.96, 56, 1, true, PI * 0.5, PI), paint(0x4a7fbf, { side: THREE.DoubleSide }), 2.75, gy, z - 0.05);
  box(p, 0.3, 0.66, 0.42, paint(0xd8382c), 2.6, gy, z - 0.05, 0.08); box(p, 0.3, 0.66, 0.42, paint(0x1f6fd0), 2.9, gy, z - 0.05, 0.08);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) torus(p, 0.3, 0.03, metal(0xc9773f, { roughness: 0.25 }), 2.75 + s * 0.52, gy - 0.3 + i * 0.12, z - 0.15).rotation.x = H;
  // 나간 물과 아래쪽 강
  duct(p, [[2.75, 0.5, z - 0.05], [2.75, 0.25, z - 0.05], [3.6, 0.25, z - 0.05], [4.6, 0.25, z - 0.05]], 0.17, paint(0x57a8d8), { bend: 0.15, flange: false });
  const river = prism(p, [[4.45, 0.0], [7, 0.0], [7, 0.75], [4.4, 0.75]], zb + 0.02, zf - 0.02, water(0.75)); river.userData.noShadow = true; river.material.userData.plain = true;
  const t = pylon(p, 5.6, -1.2, 4.6); for (let k = 0; k < 3; k++) tube(p, [[3.3, 3.2, z - 0.3], [4.0, 4.4 - k * 0.1, 0.2 - k * 0.4], t[[1, 3, 0][k]]], 0.025, matte(0x2a2f36), { n: 40 });
  for (const [x, zz, s] of [[-6.5, -1.0, 0.75], [-6.0, 0.7, 0.55], [-6.7, 1.3, 0.45], [6.5, -1.3, 0.7]]) tree(p, x, x < 0 ? 3.15 + (-x - 5.6) * 0.65 : 0.6, zz, s, 1);
  grass(p, [-7, -5.6, zb + 0.1, zf - 0.1], { n: 260, h: x => 3.15 + (-x - 5.6) * 0.66, size: 0.13 });
  return { reservoir: [-4.2, 4.6, 0.8], lake: [-3.6, 3.5, zf], dam: [0.1, 4.2, zf - 0.6], intake: [-1.4, 3.0, zf], penstock: [0.35, 1.95, zf], turbine: [2.75, 0.75, zf], shaft: [2.75, 1.55, zf], generator: [2.75, gy, zf + 0.4], outflow: [5.6, 0.7, zf], river: [6.2, 0.4, zf], tower: [5.6, 4.6, -1.2], house: [2.9, 3.5, zf - 0.4], high: [-6.0, 4.55, zf], low: [6.6, 0.75, zf] };
}

// ── 지열 발전소: 땅속 뜨거운 곳으로 물을 내려보내 증기를 얻는다
export function geothermal(p) {
  const D = 3.6, zf = D / 2, zb = -D / 2;
  const layers = [[-0.9, 0, 0x9b7a55], [-2.0, -0.9, 0x8a6a52], [-3.1, -2.0, 0x7a5c4c], [-4.1, -3.1, 0x80503c], [-5.0, -4.1, 0xa8442c]];
  for (const [a, b, c] of layers) prism(p, [[-6, a], [6, a], [6, b], [-6, b]], zb, zf, matte(c, { roughness: 1 }));
  for (let i = 0; i < 170; i++) { const x = -5.8 + 11.6 * seed(i * 1.7), y = -0.25 - 3.8 * seed(i * 2.9); pebble(p, x, y, zf, 0.035 + 0.08 * seed(i * 5) ** 2, [0x8d7f70, 0x6c5a4c, 0xa8907a][i % 3]); }
  const hot = new THREE.MeshBasicMaterial({ color: 0xff7a1f, toneMapped: false });
  for (let k = 0; k < 9; k++) { const x = -5.3 + k * 1.3 + 0.3 * seed(k); tube(p, [[x, -5.0, zf + 0.01], [x + 0.25, -4.65, zf + 0.01], [x + 0.1, -4.4, zf + 0.01], [x + 0.35, -4.2 - 0.2 * seed(k + 4), zf + 0.01]], 0.035, hot, { n: 24 }); }
  box(p, 12.04, 0.14, D + 0.04, matte(0x86ad52), 0, 0.02, 0, 0.02);
  const z = zf + 0.1;
  duct(p, [[2.75, 0.35, -1.2], [-4.2, 0.35, -1.2], [-4.2, 0.35, z], [-4.2, -4.35, z], [-3.0, -4.5, z]], 0.17, coldM(), { bend: 0.35 });
  duct(p, [[0.0, -4.5, z], [1.4, -4.35, z], [1.4, 1.75, z], [1.4, 1.75, 0.35], [0.25, 1.75, 0.35]], 0.17, hotM(), { bend: 0.35 });
  const crack = new THREE.MeshBasicMaterial({ color: 0x9fdcf2, toneMapped: false, transparent: true, opacity: 0.9 });
  for (let k = 0; k < 4; k++) tube(p, N(11, i => [-3.0 + i * 0.3, -4.5 + 0.24 * sin(i * 1.7 + k * 2) * sin(PI * i / 10) + (k - 1.5) * 0.12 * sin(PI * i / 10), z - 0.05]), 0.035, crack, { n: 40 });
  // 땅 위: 터빈·발전기 집, 냉각탑, 송전탑
  box(p, 3.0, 0.14, 1.6, matte(0x8d8a84), -1.0, 0.16, 0.2, 0.02); box(p, 3.0, 2.3, 0.14, matte(0xe6ddc8), -1.0, 1.35, -0.55, 0.03); box(p, 3.2, 0.14, 1.7, paint(0x2f6b4a), -1.0, 2.55, 0.15, 0.04); for (const s of [-1, 1]) box(p, 0.12, 2.3, 0.12, matte(0x8d8a84), -1.0 + s * 1.45, 1.35, 0.85, 0.02);
  const tb = grp(p, -0.35, 1.45, 0.35); stick(tb, [-0.6, 0, 0], [0.55, 0, 0], 0.08, metal(0xb9c2cc)); [0.3, 0.4, 0.5].forEach((r, i) => { for (let k = 0; k < 18; k++) { const b = grp(tb, 0.3 - i * 0.26, 0, 0); b.rotation.x = k / 18 * T2; box(b, 0.04, r - 0.1, 0.09, metal(0xd9a441), 0, (r + 0.1) / 2, 0, 0.01).rotation.y = 0.6; } });
  const gn = cyl(p, 0.5, 0.5, 0.85, paint(0x4a7fbf), -1.65, 1.45, 0.35, 40); gn.rotation.z = H; for (const x of [-2.1, -1.2]) torus(p, 0.5, 0.045, paint(0x2b4a70), x, 1.45, 0.35).rotation.y = H; stick(p, [-1.2, 1.45, 0.35], [-0.9, 1.45, 0.35], 0.08, metal(0xb9c2cc));
  for (const x of [-1.65, -0.35]) box(p, 0.6, 0.75, 0.6, matte(0x6e7884), x, 0.6, 0.25, 0.04);
  lathe(p, [[0.85, 0], [0.62, 0.9], [0.55, 1.6], [0.62, 2.2], [0.66, 2.3], [0.58, 2.3], [0.52, 1.6], [0.58, 0.9], [0.8, 0.05]], matte(0xdbd7cd, { side: THREE.DoubleSide }), 3.2, 0.09, -0.6, 56);
  smoke(p, [[3.2, 2.6, -0.6, 1.1], [3.4, 3.1, -0.6, 1.5], [3.8, 3.5, -0.6, 1.7], [4.3, 3.8, -0.6, 1.3]], 0xc6ced8);
  duct(p, [[0.4, 1.45, 0.3], [0.4, 0.6, 0.2], [2.5, 0.6, -0.5]], 0.11, warmM(), { flange: false });
  const t = pylon(p, 5.0, -0.4, 3.9); for (let k = 0; k < 3; k++) tube(p, [[-2.0, 1.9, 0.2], [-1.0 + k * 0.2, 3.3 + k * 0.2, -0.4], [2.0, 3.9 + k * 0.15, -0.8], t[[1, 3, 0][k]]], 0.022, matte(0x2a2f36), { n: 50 });
  for (const [x, zz, s] of [[-5.2, -1.1, 0.7], [-5.5, 0.3, 0.55], [-3.6, -1.2, 0.6], [2.0, -1.4, 0.55], [5.5, 0.9, 0.5]]) tree(p, x, 0.08, zz, s, 0);
  grass(p, [-5.9, -2.8, zb + 0.1, zf - 0.15], { n: 300, h: () => 0.09, size: 0.11 }); grass(p, [1.9, 5.9, -0.1, zf - 0.15], { n: 260, h: () => 0.09, size: 0.11 });
  return { down: [-4.2, -1.8, z + 0.2], up: [1.4, -1.8, z + 0.2], hot: [-1.5, -4.75, z], heat: [3.6, -4.5, zf], turbine: [-0.35, 2.0, 0.7], generator: [-1.65, 1.95, 0.7], cooling: [3.2, 2.4, -0.6], tower: [5.0, 3.9, -0.4], ground: [4.6, 0.1, zf], inject: [-4.2, 0.45, z], produce: [1.4, 1.75, z] };
}

// ── 연료 전지: 수소와 산소가 들어가 전기와 물
export function fuelCell(p) {
  wood(p);
  function wood(q) { box(q, 12.6, 0.24, 6.0, matte(0xd9a766, { roughness: 0.65 }), 0, -0.12, 0.2, 0.06); }
  const z = 0, cy = 2.8, plate = paint(0x39444f, { roughness: 0.35 });
  const slab = (x, w, m, h = 2.6, d = 1.7) => box(p, w, h, d, m, x, cy, z, 0.04);
  slab(-1.2, 0.35, paint(0x2f6b4a)); slab(-0.62, 0.62, matte(0x4a525c, { roughness: 0.9 })); slab(0, 0.42, new THREE.MeshStandardMaterial({ color: 0xf2e2a0, roughness: 0.35 })); slab(0.62, 0.62, matte(0x4a525c, { roughness: 0.9 })); slab(1.2, 0.35, paint(0x2f6b4a));
  for (const s of [-1, 1]) for (let i = 0; i < 90; i++) ball(p, s * 0.62 + 0.25 * (seed(i * 3 + s) - 0.5), cy - 1.2 + 2.4 * seed(i * 5 + s), z + 0.85, 0.028, 0.028, 0.02, metal(0xd9d2c0), 10);
  for (const [x, y] of [[-1.2, cy + 1.1], [-1.2, cy - 1.1], [1.2, cy + 1.1], [1.2, cy - 1.1]]) for (const k of [-0.6, 0.6]) cyl(p, 0.08, 0.08, 0.14, metal(0xc9d1da), x + Math.sign(x) * 0.2, y, z + k, 6).rotation.z = H;
  for (const s of [-1, 1]) box(p, 0.55, cy - 1.3, 1.4, plate, s * 0.95, (cy - 1.3) / 2, z, 0.05);
  const tank = (x, col) => { const g = grp(p, x, 0, -0.5); lathe(g, [[0, 0], [0.6, 0], [0.68, 0.1], [0.68, 2.4], [0.6, 2.75], [0.3, 2.98], [0.16, 3.02], [0, 3.02]], paint(col, { roughness: 0.25 }), 0, 0, 0, 48); cyl(g, 0.14, 0.14, 0.25, metal(0xc9d1da), 0, 3.12, 0, 20); torus(g, 0.22, 0.045, paint(0x2b313a), 0, 3.32, 0).rotation.x = H; cyl(g, 0.695, 0.695, 0.5, paint(0xf5f1e6), 0, 1.3, 0, 48); };
  tank(-4.9, 0xd86a3a); tank(4.9, 0x3f9f7a);
  duct(p, [[-4.9, 3.18, -0.5], [-4.9, 4.4, -0.5], [-3.2, 4.4, 0], [-3.2, cy + 0.9, 0], [-1.35, cy + 0.9, 0]], 0.1, paint(0xd86a3a), { bend: 0.22 });
  duct(p, [[4.9, 3.18, -0.5], [4.9, 4.4, -0.5], [3.2, 4.4, 0], [3.2, cy + 0.9, 0], [1.35, cy + 0.9, 0]], 0.1, paint(0x3f9f7a), { bend: 0.22 });
  duct(p, [[1.35, 1.9, 0.1], [2.6, 1.9, 0.4], [2.6, 1.2, 1.2]], 0.1, paint(0x4a9fd8), { bend: 0.2 });
  const bk = grp(p, 2.6, 0, 1.6); lathe(bk, [[0, 0], [0.55, 0], [0.6, 0.08], [0.6, 0.85], [0.65, 0.9], [0.57, 0.9], [0.55, 0.1], [0, 0.08]], new THREE.MeshPhysicalMaterial({ color: 0xd4eef5, roughness: 0.04, transparent: true, opacity: 0.35, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), 0, 0, 0, 48); cyl(bk, 0.55, 0.55, 0.36, water(0.7), 0, 0.27, 0, 48);
  for (const [y, s] of [[1.02, 0.055], [0.82, 0.045], [0.64, 0.035]]) ball(p, 2.6, y, 1.2 + (0.8 - y) * 0.5, s, s * 1.3, s, water(0.9), 16);
  const wireM = [0xd23b34, 0x252a31]; const lamp = grp(p, 0, 0, 2.3); box(lamp, 1.6, 0.16, 0.9, paint(0x2f6b4a), 0, 0.08, 0, 0.04); cyl(lamp, 0.22, 0.26, 0.28, metal(0xc8ced4), 0, 0.3, 0, 24); for (let i = 0; i < 3; i++) torus(lamp, 0.23, 0.025, metal(0x8a949e), 0, 0.24 + i * 0.08, 0).rotation.x = H; lathe(lamp, [[0.22, 0.44], [0.27, 0.62], [0.44, 0.9], [0.44, 1.14], [0.3, 1.38], [0, 1.45]], new THREE.MeshStandardMaterial({ color: 0xfff1b0, emissive: 0xffd44a, emissiveIntensity: 0.8, roughness: 0.3, transparent: true, opacity: 0.92 }), 0, 0, 0, 40);
  const glowC = document.createElement('canvas'); glowC.width = glowC.height = 128; const g2 = glowC.getContext('2d'), gr = g2.createRadialGradient(64, 64, 8, 64, 64, 63); gr.addColorStop(0, 'rgba(255,214,70,.6)'); gr.addColorStop(1, 'rgba(255,214,70,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(glowC), transparent: true, depthWrite: false })); sp.position.set(0, 1.0, 2.3); sp.scale.setScalar(2.0); p.add(sp);
  duct(p, [[-1.2, cy - 1.28, 0.6], [-1.6, 0.14, 1.4], [-1.6, 0.14, 2.3], [-0.75, 0.2, 2.3]], 0.055, matte(wireM[1]), { bend: 0.2, flange: false }); duct(p, [[1.2, cy - 1.28, 0.6], [1.5, 0.14, 1.2], [1.5, 0.14, 2.3], [0.75, 0.2, 2.3]], 0.055, matte(wireM[0]), { bend: 0.2, flange: false });
  return { h2: [-4.9, 2.0, 0.2], o2: [4.9, 2.0, 0.2], h2In: [-2.4, cy + 0.9, 0.1], o2In: [2.4, cy + 0.9, 0.1], anode: [-0.62, cy + 1.3, 0.85], electrolyte: [0, cy + 1.3, 0.85], cathode: [0.62, cy + 1.3, 0.85], water: [2.6, 0.9, 1.6], waterPipe: [2.6, 1.9, 0.5], lamp: [0, 1.5, 2.3], wire: [-1.6, 0.15, 1.9], cell: [0, cy, 0.9] };
}
