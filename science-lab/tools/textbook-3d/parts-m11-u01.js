// 중등 1-1 1단원 「과학과 인류의 지속가능한 삶」 부품: 옥상 정원, 탐구 장치, 발명품, 첨단 기술, 닭.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { ball, seed, beaker, drop } from './parts-water.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const quiet = m => { m.userData.noShadow = true; return m; };

const V3 = a => new THREE.Vector3(...a);
// 뼈대 점 [x, y, z, 위아래 반지름, 좌우 반지름]을 따라 하나로 이어진 겉면을 만든다. bump는 겉의 작은 높낮이
export function loft(p, spine, mat, { seg = 80, around = 48, bump } = {}) {
  const c = new THREE.CatmullRomCurve3(spine.map(q => V3(q))), at = t => { const f = t * (spine.length - 1), i = Math.min(spine.length - 2, Math.floor(f)), k = f - i; return [spine[i][3] + (spine[i + 1][3] - spine[i][3]) * k, spine[i][4] + (spine[i + 1][4] - spine[i][4]) * k]; };
  const pos = [], idx = [], Z = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, o = c.getPoint(t), d = c.getTangent(t).normalize(), side = Z.clone().addScaledVector(d, -Z.dot(d)).normalize(), up = new THREE.Vector3().crossVectors(side, d).normalize(), [ry, rz] = at(t);
    for (let j = 0; j <= around; j++) { const a = j / around * 2 * PI, k = 1 + (bump ? bump(t, a) : 0); const v = o.clone().addScaledVector(up, cos(a) * ry * k).addScaledVector(side, sin(a) * rz * k); pos.push(v.x, v.y, v.z); }
  }
  const n = around + 1; for (let i = 0; i < seg; i++) for (let j = 0; j < around; j++) { const a = i * n + j; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return mesh(p, g, mat, 0, 0, 0);
}
// 잎이나 깃 한 장: 뿌리에서 끝으로 휘며 뾰족해지는 얇은 겉면
export function blade(p, from, to, w, mat, { lift = 0.12, thick = 0.014, face = [0, 1, 0] } = {}) {
  const a = V3(from), b = V3(to), d = b.clone().sub(a), side = new THREE.Vector3().crossVectors(d, V3(face)).normalize(), up = new THREE.Vector3().crossVectors(side, d).normalize(), L = d.length();
  const pos = [], idx = [], nu = 18, nv = 10;
  for (const s of [1, -1]) for (let i = 0; i <= nu; i++) { const t = i / nu, hw = w * Math.pow(sin(PI * Math.min(0.97, 0.06 + t * 0.91)), 0.75); for (let j = 0; j <= nv; j++) { const u = j / nv * 2 - 1, v = a.clone().addScaledVector(d, t).addScaledVector(side, u * hw).addScaledVector(up, lift * L * sin(PI * t) + 0.22 * hw * u * u + s * thick * (1 - u * u) - 0.1 * hw * (Math.abs(u) < 0.05 ? 1 : 0)); pos.push(v.x, v.y, v.z); } }
  const n = nv + 1; for (let k = 0; k < 2; k++) for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const q = k * (nu + 1) * n + i * n + j; if (k) idx.push(q, q + 1, q + n, q + 1, q + n + 1, q + n); else idx.push(q, q + n, q + 1, q + 1, q + n, q + n + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return mesh(p, g, mat, 0, 0, 0);
}
// 암탉. eat: 고개를 숙여 모이를 쪼는 모습, ruffled: 깃이 부스스하고 기운 없는 모습
export function hen(p, x, y, z, { s = 1, turn = 0, body = 0xc77a3a, tail = 0x7a4420, eat = false, ruffled = false } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const C = c => new THREE.Color(c), m = matte(body), d = matte(tail), l = matte(C(body).lerp(C(0xf3c27a), 0.45).getHex()), dk = matte(C(body).multiplyScalar(0.78).getHex()), k = paint(0xeaa22a), red = paint(0xc0302a);
  for (const a of [-1, 1]) {
    tube(g, [[-0.02, 0.62, 0.2 * a], [0.03, 0.34, 0.23 * a], [0.0, 0.07, 0.24 * a]], 0.042, k); N(7, i => torus(g, 0.044, 0.008, matte(0xc4841c), 0.012, 0.1 + i * 0.045, 0.235 * a).rotation.x = H);
    for (const t of [-0.62, 0, 0.62, PI]) { const len = t === PI ? 0.14 : 0.27, e = [len * cos(t), 0.025, 0.24 * a + len * sin(t) * 0.8]; tube(g, [[0, 0.07, 0.24 * a], [e[0] * 0.6, 0.065, 0.24 * a + (e[2] - 0.24 * a) * 0.6], e], 0.028, k); const c = mesh(g, new THREE.ConeGeometry(0.018, 0.08, 10), matte(0x5a3b1a), e[0] * 1.1, 0.02, 0.24 * a + (e[2] - 0.24 * a) * 1.1); c.rotation.set(0, -t, -H); }
    loft(g, [[-0.25, 0.82, 0.24 * a, 0.12, 0.1], [-0.03, 0.66, 0.22 * a, 0.17, 0.13], [0.01, 0.5, 0.22 * a, 0.08, 0.07]], m, { seg: 20, around: 20 });
  }
  const hx = eat ? 1.04 : 0.72, hy = eat ? 0.6 : 1.64;
  const spine = [[-0.78, 1.2, 0, 0.04, 0.03], [-0.62, 1.06, 0, 0.22, 0.2], [-0.34, 0.92, 0, 0.4, 0.37], [0.0, 0.87, 0, 0.48, 0.44], [0.3, 0.93, 0, 0.44, 0.39], eat ? [0.58, 0.96, 0, 0.27, 0.23] : [0.5, 1.14, 0, 0.29, 0.25], eat ? [0.82, 0.86, 0, 0.17, 0.15] : [0.57, 1.38, 0, 0.18, 0.16], [hx - (eat ? 0.07 : 0.06), hy + (eat ? 0.09 : -0.07), 0, 0.17, 0.16], [hx + 0.04, hy, 0, 0.19, 0.17], [hx + (eat ? 0.1 : 0.17), hy - (eat ? 0.09 : 0.03), 0, 0.05, 0.05]];
  loft(g, spine, m, { seg: 120, around: 72, bump: (t, a) => (ruffled ? 0.05 : 0.024) * Math.abs(sin(a * 11 + (Math.floor(t * 26) % 2) * 1.57)) * (t < 0.7 ? 1 : 0.35) * ((t * 26) % 1) });
  for (const a of [-1, 1]) N(10, i => { const t = i / 10, bx = 0.56 - 0.1 * t, by = (eat ? 1.0 : 1.22) - 0.05 * i + 0.02, zz = (0.2 + 0.1 * t) * a; blade(g, [bx - 0.04 * (i % 3), by, zz], [bx - 0.28 - 0.02 * i, by - 0.3 + 0.03 * (i % 2), (0.34 + 0.08 * t) * a], 0.05, i % 2 ? l : m, { lift: 0.05, face: [0, 0.2, a] }); });
  for (const a of [-1, 1]) {
    loft(g, [[0.28, 1.02, 0.36 * a, 0.08, 0.05], [0.08, 0.98, 0.42 * a, 0.25, 0.09], [-0.22, 0.92, 0.43 * a, 0.21, 0.08], [-0.5, 0.95, 0.34 * a, 0.08, 0.04]], dk, { seg: 40, around: 32 });
    for (let r = 0; r < 3; r++) N(7, i => { const x0 = 0.2 - i * 0.1 - r * 0.04, y0 = 1.13 - r * 0.13 - i * 0.008; blade(g, [x0, y0, (0.505 - 0.012 * i) * a], [x0 - 0.27 - 0.05 * r, y0 - 0.06 + 0.012 * i, (0.47 - 0.02 * i) * a], 0.048, [dk, m, d][(r + (i % 2)) % 3], { lift: 0.03, face: [0, 0, a] }); });
    N(5, i => blade(g, [-0.28, 1.0 - i * 0.07, 0.45 * a], [-0.82 + i * 0.03, 1.08 - i * 0.11, 0.3 * a], 0.055, d, { lift: 0.06, face: [0, 0, a] }));
  }
  N(13, i => { const u = (i % 7) / 6, a = (i < 7 ? 1 : -1) * (0.02 + 0.12 * ((i % 7) % 3) / 2), end = [-0.98 - 0.2 * sin(u * PI), 1.22 + 0.55 * u, a * 1.3]; blade(g, [-0.55, 0.98 + 0.12 * u, a], end, 0.095, i % 3 ? d : matte(C(tail).multiplyScalar(0.7).getHex()), { lift: 0.1, face: [0, 0, a > 0 ? 1 : -1] }); });
  N(4, i => ball(g, hx - 0.1 + 0.085 * i, hy + 0.2 - 0.018 * Math.abs(i - 1.3), 0, 0.055, 0.1 - 0.01 * Math.abs(i - 1.3), 0.03, red));
  for (const a of [-1, 1]) { ball(g, hx + 0.12, hy - 0.19, 0.045 * a, 0.045, 0.1, 0.032, red); ball(g, hx - 0.03, hy - 0.04, 0.162 * a, 0.055, 0.07, 0.022, red); ball(g, hx + 0.08, hy + 0.045, 0.158 * a, 0.047, 0.047, 0.024, paint(0xf6c54a)); ball(g, hx + 0.092, hy + 0.045, 0.176 * a, 0.026, 0.026, 0.012, matte(0x161412)); ball(g, hx + 0.1, hy + 0.058, 0.187 * a, 0.007, 0.007, 0.004, matte(0xffffff)); if (ruffled) tube(g, [[hx + 0.02, hy + 0.08, 0.17 * a], [hx + 0.09, hy + 0.1, 0.185 * a], [hx + 0.15, hy + 0.07, 0.165 * a]], 0.018, dk); }
  const beak = grp(g, hx + (eat ? 0.13 : 0.2), hy - (eat ? 0.12 : 0.03), 0); beak.rotation.z = eat ? -0.95 : -0.05;
  loft(beak, [[-0.03, 0.02, 0, 0.075, 0.07], [0.09, 0.015, 0, 0.042, 0.038], [0.2, -0.02, 0, 0.005, 0.005]], k, { seg: 20, around: 20 });
  loft(beak, [[-0.02, -0.04, 0, 0.035, 0.045], [0.12, -0.04, 0, 0.004, 0.004]], matte(0xc9891e), { seg: 14, around: 16 });
  if (ruffled) N(22, i => { const bx = -0.45 + seed(i) * 0.75, by = 1.22 + seed(i + 3) * 0.12, zz = (seed(i + 7) - 0.5) * 0.5; blade(g, [bx, by, zz], [bx - 0.2 - 0.08 * seed(i + 1), by + 0.08 + 0.1 * seed(i + 9), zz * 1.2], 0.035, i % 2 ? d : m, { lift: 0.1 }); });
  return g;
}
// 승용차: 옆모습 윤곽을 두께 있게 밀어 낸 몸체와 유리, 바퀴, 등
export function sedan(p, x, y, z, s = 1, { color = 0x3f8f6a } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const prism = (pts, depth, mat, bevel) => { const sh = new THREE.Shape(); sh.moveTo(...pts[0][0]); pts.slice(1).forEach(q => q.length > 1 ? sh.quadraticCurveTo(...q[1], ...q[0]) : sh.lineTo(...q[0])); const ge = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 24 }); ge.translate(0, 0, -depth / 2); return mesh(g, ge, mat, 0, 0, 0); };
  prism([[[-1.55, 0.36]], [[1.5, 0.36]], [[1.62, 0.66], [1.66, 0.4]], [[1.02, 0.9], [1.55, 0.86]], [[-1.0, 0.94]], [[-1.62, 0.78], [-1.58, 0.93]], [[-1.55, 0.36], [-1.66, 0.45]]], 1.2, paint(color), 0.08);
  prism([[[-1.0, 0.95]], [[0.92, 0.93]], [[0.38, 1.46], [0.68, 1.38]], [[-0.55, 1.47], [-0.1, 1.55]], [[-1.0, 0.95], [-0.86, 1.42]]], 1.06, paint(color), 0.07);
  const gl = paint(0xbfe0ee, { roughness: 0.08 });
  for (const a of [-1, 1]) {
    const win = pts => { const sh = new THREE.Shape(pts.map(q => new THREE.Vector2(...q))); const m = mesh(g, new THREE.ShapeGeometry(sh), paint(0xbfe0ee, { roughness: 0.08, side: THREE.DoubleSide }), 0, 0, 0.615 * a); return m; };
    win([[-0.82, 1.02], [-0.22, 1.02], [-0.22, 1.39], [-0.52, 1.38]]); win([[-0.12, 1.02], [0.72, 1.02], [0.34, 1.37], [-0.12, 1.39]]);
    for (const xx of [-0.17, 0.82, -0.92]) line(g, [xx, 0.5, 0.685 * a], [xx, 0.9, 0.685 * a], matte(0x1d4a36), 0.008);
    for (const xx of [-0.45, 0.45]) box(g, 0.2, 0.045, 0.03, metal(), xx, 0.82, 0.69 * a, 0.015);
    ball(g, 0.86, 1.04, 0.72 * a, 0.09, 0.07, 0.11, paint(color));
    for (const xx of [-1.02, 1.04]) { torus(g, 0.4, 0.035, matte(0x1b4230), xx, 0.36, 0.68 * a); const t = cyl(g, 0.34, 0.34, 0.24, matte(0x23272b), xx, 0.34, 0.6 * a, 40); t.rotation.x = H; torus(g, 0.27, 0.05, matte(0x2d3236), xx, 0.34, 0.72 * a); const r = cyl(g, 0.2, 0.2, 0.03, metal(0xd5dade), xx, 0.34, 0.725 * a, 32); r.rotation.x = H; N(5, i => line(g, [xx, 0.34, 0.745 * a], [xx + 0.19 * cos(i * 1.257), 0.34 + 0.19 * sin(i * 1.257), 0.745 * a], metal(0x8d959c), 0.022)); ball(g, xx, 0.34, 0.75 * a, 0.055, 0.055, 0.03, metal()); }
    ball(g, 1.66, 0.66, 0.42 * a, 0.05, 0.075, 0.14, paint(0xfff2b8)); ball(g, -1.66, 0.7, 0.42 * a, 0.04, 0.08, 0.13, paint(0xc0362c));
  }
  for (const k of [0, 1, 2]) box(g, 0.04, 0.035, 0.6, matte(0x263238), 1.72, 0.5 + k * 0.06, 0, 0.01);
  return g;
}
// 모이 그릇. brown이면 현미
export function riceBowl(p, x, y, z, { brown = false, r = 0.55, n = 190 } = {}) {
  const g = grp(p, x, y, z);
  lathe(g, [[0, 0], [r * 0.62, 0], [r * 0.9, 0.1], [r, 0.26], [r + 0.04, 0.29], [r - 0.05, 0.28], [r * 0.82, 0.14], [0, 0.1]], paint(0x5a7d68, { side: THREE.DoubleSide }));
  const c = brown ? [0xc99a55, 0xb9853f, 0xd6ac6a] : [0xfbf7ea, 0xf3eedb, 0xffffff];
  N(n, i => { const q = Math.sqrt(seed(i)) * (r - 0.1), a = seed(i + 50) * 2 * PI; const k = ball(g, q * cos(a), 0.17 + 0.13 * (1 - q / r) + seed(i + 9) * 0.04, q * sin(a), 0.055, 0.026, 0.028, matte(c[i % 3])); k.rotation.y = seed(i + 4) * PI; k.rotation.z = (seed(i + 2) - 0.5) * 0.8; });
  return g;
}
export function thermo(p, x, y, z, { h = 2.6, level = 0.5 } = {}) {
  const g = grp(p, x, y, z), red = paint(0xcf3a2e);
  quiet(cyl(g, 0.075, 0.075, h, glass(0xdfeef5, 0.45), 0, h / 2, 0, 24)); ball(g, 0, 0.08, 0, 0.11, 0.13, 0.11, red); cyl(g, 0.028, 0.028, h * level, red, 0, 0.1 + h * level / 2, 0, 16);
  N(14, i => box(g, i % 5 ? 0.06 : 0.1, 0.012, 0.01, matte(0x2a3646), 0.04, 0.4 + i * (h - 0.6) / 14, 0.078, 0.002)); ball(g, 0, h, 0, 0.08, 0.06, 0.08, metal()); return g;
}
export function sugarCubes(p, x, y, z, n = 3) { N(n, i => { const b = box(p, 0.26, 0.24, 0.26, matte(0xfdfbf4), x + (i - (n - 1) / 2) * 0.3, y + 0.13 + (i === 1 ? 0.02 : 0), z + (i % 2) * 0.12, 0.03); b.rotation.y = seed(i) * 1.2; }); }
export function spoonRod(p, x, y, z, { tilt = 0.28 } = {}) { const g = grp(p, x, y, z); g.rotation.z = -tilt; cyl(g, 0.045, 0.045, 3.0, glass(0xd6eaf2, 0.75), 0, 1.5, 0, 16); ball(g, 0, 0.03, 0, 0.06, 0.06, 0.06, glass(0xd6eaf2, 0.8)); return g; }
// 페트리 접시와 솜. seeds: 씨앗 수
export function petri(p, x, z, r = 1.2, { cotton = true, seeds = 0, y = 0 } = {}) {
  const g = grp(p, x, y, z);
  if (cotton) N(70, i => { const q = Math.sqrt(seed(i)) * (r - 0.25), a = seed(i + 20) * 2 * PI; ball(g, q * cos(a), 0.09, q * sin(a), 0.24, 0.07, 0.22, matte(0xf4f2ec)); });
  N(seeds, i => { const c = i % 4, rw = Math.floor(i / 4), k = ball(g, -0.6 + c * 0.4 + 0.05 * seed(i), 0.2, -0.45 + rw * 0.45 + 0.06 * seed(i + 8), 0.13, 0.08, 0.09, paint(0xb8874a)); k.rotation.y = seed(i + 2) * 2; });
  quiet(lathe(g, [[0, 0.02], [r - 0.04, 0.02], [r, 0.06], [r, 0.36], [r + 0.04, 0.37], [r + 0.02, 0.01], [0, 0]], glass(0xbfdfee, 0.34, { side: THREE.DoubleSide }))); torus(g, r + 0.02, 0.022, glass(0x8fbdd2, 0.9), 0, 0.37, 0).rotation.x = H;
  return g;
}
export function moldDish(p, x, z, r = 1.1) {
  const g = petri(p, x, z, r, { cotton: false }); cyl(g, r - 0.05, r - 0.05, 0.08, matte(0xe8cf8c), 0, 0.08, 0, 64);
  const mx = -r * 0.36, mz = -r * 0.1;
  N(60, i => { const q = Math.sqrt(seed(i)) * 0.3, a = seed(i + 3) * 2 * PI; ball(g, mx + q * cos(a), 0.14, mz + q * sin(a), 0.07, 0.045, 0.07, matte(i % 3 ? 0x5f8f6a : 0xe9ece0)); });
  N(90, i => { const q = Math.sqrt(seed(i + 100)) * (r - 0.16), a = seed(i + 200) * 2 * PI, bx = q * cos(a), bz = q * sin(a); if (Math.hypot(bx - mx, bz - mz) > 0.72) ball(g, bx, 0.125, bz, 0.055, 0.025, 0.055, matte(0xfdf6dd)); });
  return { g, mold: [x + mx, 0.2, z + mz], germ: [x + r * 0.55, 0.16, z + 0.2] };
}
export function syringe(p, x, y, z, { len = 2.0, rot = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = rot; const c = cyl(g, 0.17, 0.17, len, glass(0xd8ecf5, 0.5), 0, 0, 0, 32); c.rotation.z = H; quiet(c);
  const q = cyl(g, 0.14, 0.14, len * 0.45, glass(0x8fc3e0, 0.75), len * 0.22, 0, 0, 32); q.rotation.z = H;
  N(9, i => box(g, 0.015, 0.12, 0.015, matte(0x2a3646), -len * 0.4 + i * len * 0.1, 0.06, 0.172, 0.002));
  cyl(g, 0.2, 0.2, 0.08, paint(0xe9ecee), -len / 2, 0, 0, 32).rotation.z = H; box(g, 0.08, 0.62, 0.2, paint(0xe9ecee), -len / 2 - 0.05, 0, 0, 0.03);
  line(g, [0, 0, 0], [-len / 2 - 0.55, 0, 0], paint(0xe9ecee), 0.06); box(g, 0.08, 0.46, 0.22, paint(0xe9ecee), -len / 2 - 0.55, 0, 0, 0.03); cyl(g, 0.15, 0.15, 0.12, matte(0x3b4350), len * 0.0, 0, 0, 24).rotation.z = H;
  const h = cyl(g, 0.07, 0.11, 0.24, paint(0x3f8f6a), len / 2 + 0.12, 0, 0, 24); h.rotation.z = -H; line(g, [len / 2 + 0.2, 0, 0], [len / 2 + 0.85, 0, 0], metal(), 0.018); return g;
}
export function vial(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); cyl(g, 0.3, 0.3, 0.55, glass(0xcfe6f0, 0.55), 0, 0.3, 0, 32); cyl(g, 0.27, 0.27, 0.28, glass(0xe8f0d8, 0.7), 0, 0.18, 0, 32); cyl(g, 0.18, 0.2, 0.18, glass(0xcfe6f0, 0.6), 0, 0.66, 0, 32); cyl(g, 0.21, 0.21, 0.14, metal(), 0, 0.81, 0, 32); box(g, 0.02, 0.24, 0.34, matte(0xf6f2e6), 0.3, 0.3, 0, 0.004); return g; }
// 나사식 활판 인쇄기
export function press(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), w = matte(0x9a6a3c), d = matte(0x77502c), iron = metal(0x555c63, { roughness: 0.45 });
  for (const s of [-1, 1]) { box(g, 0.42, 4.6, 0.6, w, s * 1.6, 2.3, -0.2, 0.07); box(g, 0.7, 0.26, 2.0, d, s * 1.6, 0.13, 0.1, 0.06); }
  box(g, 3.9, 0.55, 0.75, w, 0, 4.55, -0.2, 0.08); box(g, 3.2, 0.36, 0.55, d, 0, 3.35, -0.2, 0.06);
  cyl(g, 0.17, 0.17, 1.9, iron, 0, 3.1, -0.05, 32); N(11, i => torus(g, 0.19, 0.035, iron, 0, 2.5 + i * 0.12, -0.05).rotation.x = H + 0.18);
  ball(g, 0, 2.95, -0.05, 0.27, 0.2, 0.27, iron); tube(g, [[0, 2.95, -0.05], [0.7, 2.92, 0.5], [1.35, 2.9, 1.1]], 0.065, iron); cyl(g, 0.1, 0.1, 0.55, d, 1.45, 2.9, 1.2, 24).rotation.set(H, 0, -0.7);
  box(g, 1.9, 0.3, 1.3, d, 0, 2.1, 0.05, 0.05);
  box(g, 3.0, 0.3, 1.9, w, 0, 1.25, 0.2, 0.06); box(g, 2.2, 0.12, 1.4, iron, 0, 1.47, 0.25, 0.02);
  N(9, i => N(11, j => box(g, 0.15, 0.09, 0.11, metal((i + j) % 3 ? 0x8a9096 : 0x6f767d), -0.85 + j * 0.17, 1.57, -0.27 + i * 0.13, 0.008)));
  for (const sx of [-1.6, 1.6]) { for (const yy of [1.25, 3.35, 4.55]) for (const dx of [-0.11, 0.11]) { ball(g, sx + dx, yy, 0.2, 0.06, 0.06, 0.035, iron); } box(g, 0.5, 0.12, 0.66, d, sx, 4.9, -0.2, 0.03); const br = box(g, 0.16, 1.1, 0.16, d, sx * 1.14, 0.62, 0.72, 0.03); br.rotation.x = -0.62; }
  for (const sx of [-1, 1]) { line(g, [sx * 0.85, 2.25, 0.05], [sx * 0.85, 3.2, -0.05], iron, 0.03); box(g, 0.1, 0.1, 1.9, iron, sx * 1.22, 1.45, 0.25, 0.02); }
  const tray = grp(g, 1.55, 0, 1.7); box(tray, 1.1, 0.08, 0.75, d, 0, 0.04, 0, 0.02); for (let i = 0; i < 6; i++) box(tray, 0.03, 0.14, 0.72, w, -0.5 + i * 0.2, 0.14, 0, 0.006); for (let i = 0; i < 4; i++) box(tray, 1.06, 0.14, 0.03, w, 0, 0.14, -0.33 + i * 0.22, 0.006); N(60, i => box(tray, 0.07, 0.13, 0.07, metal(0x8b9298), -0.4 + 0.2 * (i % 5) + 0.07 * (seed(i) - 0.5), 0.13, -0.22 + 0.22 * (Math.floor(i / 5) % 3) + 0.07 * (seed(i + 7) - 0.5), 0.008));
  for (const [ix, iz] of [[0.25, 2.15], [-0.3, 2.3]]) { const ib = grp(g, ix, 0, iz); ball(ib, 0, 0.17, 0, 0.27, 0.19, 0.27, matte(0x2b2622)); lathe(ib, [[0.29, 0.17], [0.27, 0.27], [0.1, 0.34], [0.06, 0.5], [0.1, 0.66], [0.07, 0.72], [0, 0.73]], d); torus(ib, 0.275, 0.018, iron, 0, 0.2, 0).rotation.x = H; }
  const paper = grp(g, -1.2, 0, 1.75); box(paper, 1.2, 0.05, 0.9, matte(0xf6efd9), 0, 0.03, 0, 0.005); N(7, i => box(paper, 0.9, 0.006, 0.035, matte(0x2f2a22), 0, 0.062, -0.3 + i * 0.1, 0.002));
  return { screw: [x, 3.1, z + 0.2], type: [x, 1.65, z + 0.7], paper: [x - 1.2, 0.1, z + 1.75] };
}
export function locomotive(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), k = paint(0x2e353c), grn = paint(0x2f5d46), brass = metal(0xc99a3c, { roughness: 0.3 }), red = paint(0xa8392e);
  N(17, i => box(g, 0.24, 0.1, 1.9, matte(0x7a5536), -4 + i * 0.5, 0.05, 0, 0.02)); for (const a of [-0.62, 0.62]) box(g, 8.4, 0.12, 0.09, metal(0x8a9299), 0, 0.16, a, 0.01);
  box(g, 5.4, 0.3, 1.3, k, 0, 1.05, 0, 0.05);
  cyl(g, 0.68, 0.68, 3.2, grn, 0.55, 1.88, 0, 48).rotation.z = H; for (const a of [-0.6, 0.4, 1.4]) torus(g, 0.69, 0.045, brass, a, 1.88, 0).rotation.y = H;
  cyl(g, 0.7, 0.7, 0.3, k, 2.28, 1.88, 0, 48).rotation.z = H; ball(g, 2.45, 1.88, 0, 0.06, 0.22, 0.22, brass);
  lathe(g, [[0.22, 0], [0.2, 0.55], [0.34, 0.95], [0.36, 1.02], [0.26, 1.0]], k, 1.75, 2.45, 0); ball(g, 0.55, 2.55, 0, 0.32, 0.32, 0.32, brass); cyl(g, 0.11, 0.14, 0.35, brass, -0.25, 2.65, 0, 24);
  box(g, 1.55, 1.9, 1.5, grn, -1.85, 2.15, 0, 0.06); box(g, 1.85, 0.14, 1.75, k, -1.85, 3.17, 0, 0.05); for (const a of [-2.2, -1.5]) box(g, 0.46, 0.6, 0.04, matte(0xbfd9e2), a, 2.55, 0.76, 0.03);
  const wheel = (wx, r, wz) => { const w = grp(g, wx, r + 0.22, wz); torus(w, r, 0.075, red, 0, 0, 0); N(10, i => line(w, [0, 0, 0], [r * cos(i * PI / 5), r * sin(i * PI / 5), 0], red, 0.032)); const h = cyl(w, 0.11, 0.11, 0.16, brass, 0, 0, 0, 24); h.rotation.x = H; };
  for (const a of [-0.76, 0.76]) { wheel(-1.6, 0.66, a); wheel(-0.15, 0.66, a); wheel(1.25, 0.4, a); wheel(2.15, 0.4, a); }
  line(g, [-1.6, 0.66, 0.9], [-0.15, 0.66, 0.9], metal(), 0.05); line(g, [-0.15, 0.66, 0.9], [1.3, 1.0, 0.9], metal(), 0.04); cyl(g, 0.17, 0.17, 0.7, k, 1.55, 1.05, 0.86, 24).rotation.z = H;
  N(3, i => box(g, 0.1, 0.1, 1.2 - i * 0.2, red, 2.75 + i * 0.17, 0.75 - i * 0.16, 0, 0.02)); box(g, 0.2, 0.3, 1.45, red, 2.72, 1.0, 0, 0.04);
  N(7, i => ball(g, 1.85 - i * 0.55, 3.85 + 0.2 * i + 0.1 * seed(i), 0, 0.28 + i * 0.07, 0.24 + i * 0.05, 0.3, matte(0xe4e6e6, { transparent: true, opacity: 0.9 - i * 0.09 })));
  for (const rx of [-0.6, 0.4, 1.4]) N(18, i => ball(g, rx + 0.09, 1.88 + 0.69 * cos(i * PI / 9), 0.69 * sin(i * PI / 9), 0.028, 0.028, 0.028, brass));
  torus(g, 0.46, 0.04, metal(0x565e66), 2.45, 1.88, 0).rotation.y = H; for (const hz of [-0.2, 0.2]) box(g, 0.05, 0.07, 0.46, metal(0x8a9299), 2.47, 1.88 + hz, -0.18, 0.01); torus(g, 0.1, 0.022, brass, 2.53, 1.88, 0).rotation.y = H; N(20, i => ball(g, 2.45, 1.88 + 0.6 * cos(i * PI / 10), 0.6 * sin(i * PI / 10), 0.028, 0.028, 0.028, metal(0x9aa2a8)));
  box(g, 0.34, 0.34, 0.4, k, 2.35, 2.66, 0, 0.05); ball(g, 2.53, 2.66, 0, 0.05, 0.13, 0.13, paint(0xfff0b0)); torus(g, 0.14, 0.025, brass, 2.53, 2.66, 0).rotation.y = H;
  for (const a of [-1, 1]) { line(g, [-1.05, 2.45, 0.78 * a], [2.1, 2.45, 0.6 * a], metal(), 0.028); N(5, i => line(g, [-0.8 + i * 0.7, 2.45, (0.77 - i * 0.035) * a], [-0.8 + i * 0.7, 2.28, (0.62 - i * 0.02) * a], metal(), 0.018)); box(g, 3.3, 0.07, 0.34, k, 0.55, 1.26, 0.78 * a, 0.015); const b = cyl(g, 0.09, 0.09, 0.3, metal(), 2.98, 1.0, 0.5 * a, 20); b.rotation.z = H; cyl(g, 0.17, 0.17, 0.06, metal(), 3.14, 1.0, 0.5 * a, 24).rotation.z = H; }
  for (const wx of [-2.2, -1.5]) { for (const dy of [-0.32, 0.32]) box(g, 0.56, 0.05, 0.05, brass, wx, 2.55 + dy, 0.78, 0.01); for (const dx of [-0.26, 0, 0.26]) box(g, 0.04, 0.66, 0.05, brass, wx + dx, 2.55, 0.78, 0.01); }
  box(g, 1.3, 0.5, 0.03, brass, -1.85, 1.75, 0.76, 0.01); box(g, 1.2, 0.4, 0.035, paint(0x2f5d46), -1.85, 1.75, 0.77, 0.01); N(12, i => { ball(g, -2.55 + i * 0.125, 3.06, 0.77, 0.025, 0.025, 0.025, metal()); ball(g, -2.55 + i * 0.125, 1.28, 0.77, 0.025, 0.025, 0.025, metal()); });
  torus(g, 0.14, 0.02, brass, 1.0, 2.75, 0); ball(g, 1.0, 2.76, 0, 0.11, 0.13, 0.11, brass);
  for (const a of [-0.84, 0.84]) for (const [wx, r] of [[-1.6, 0.66], [-0.15, 0.66], [1.25, 0.4], [2.15, 0.4]]) { torus(g, r * 1.07, 0.035, metal(0x747c83), wx, r + 0.22, a * 0.92); ball(g, wx, r + 0.22, a * 1.05, 0.07, 0.07, 0.05, metal()); }
  return { chimney: [x + 1.75, 3.55, z], boiler: [x + 0.55, 1.9, z + 0.7], wheel: [x - 0.15, 0.9, z + 0.9] };
}
// 자율 주행차 지붕의 감지기
export function lidar(p, x, y, z) { const g = grp(p, x, y, z); cyl(g, 0.3, 0.34, 0.12, paint(0x33383d), 0, 0.06, 0, 32); cyl(g, 0.24, 0.24, 0.24, paint(0xe9ecee), 0, 0.24, 0, 32); cyl(g, 0.245, 0.245, 0.09, paint(0x20262c, { roughness: 0.1 }), 0, 0.25, 0, 32); cyl(g, 0.2, 0.24, 0.07, paint(0x33383d), 0, 0.4, 0, 32); return g; }
export function robotCart(p, x, z, { s = 1, turn = 0 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn; const w = paint(0xf1efe8), k = matte(0x33383d);
  box(g, 2.0, 1.15, 1.35, w, 0, 1.08, 0, 0.28); box(g, 1.85, 0.2, 1.25, paint(0x2f6b4a), 0, 1.72, 0, 0.09); box(g, 0.5, 0.06, 0.12, metal(), 0.1, 1.85, 0, 0.02);
  box(g, 0.06, 0.4, 0.82, paint(0x20262c, { roughness: 0.12 }), 1.0, 1.25, 0, 0.02); for (const a of [-0.2, 0.2]) ball(g, 1.05, 1.27, a, 0.03, 0.07, 0.07, new THREE.MeshBasicMaterial({ color: 0x8fe8c0 }));
  for (const a of [-0.68, 0, 0.68]) for (const b of [-1, 1]) { const q = cyl(g, 0.3, 0.3, 0.2, k, a, 0.3, b * 0.68, 32); q.rotation.x = H; cyl(g, 0.12, 0.12, 0.22, metal(), a, 0.3, b * 0.68, 24).rotation.x = H; }
  box(g, 1.5, 0.22, 1.0, k, 0, 0.55, 0, 0.08); line(g, [-0.85, 1.8, -0.4], [-0.85, 3.0, -0.4], metal(), 0.022); box(g, 0.36, 0.24, 0.03, paint(0xd9a441), -0.67, 2.88, -0.4, 0.01); cyl(g, 0.2, 0.22, 0.2, k, 0.65, 1.92, 0.3, 24);
  return g;
}
export function sproutPlant(p, x, y, z, s = 1, c = 0x5f9e45) { const g = grp(p, x, y, z); g.scale.setScalar(s); tube(g, [[0, 0, 0], [0.04, 0.45, 0], [-0.02, 0.9, 0]], 0.04, matte(0x6f8f3f)); N(6, i => { const a = i * 2.1, h = 0.35 + 0.11 * i, l = ball(g, 0.22 * cos(a), h, 0.22 * sin(a), 0.24, 0.045, 0.14, matte(c)); l.rotation.y = -a; l.rotation.z = 0.25; }); return g; }
export function planter(p, x, z, w = 2.6, kind = 0) {
  const g = grp(p, x, 0, z); box(g, w, 0.55, 1.0, matte(0xb37a48), 0, 0.28, 0, 0.05); for (const s of [-1, 1]) box(g, w + 0.04, 0.1, 0.08, matte(0x8d5e36), 0, 0.5, s * 0.5, 0.02); box(g, w - 0.16, 0.08, 0.84, matte(0x5a3d28), 0, 0.55, 0, 0.01);
  N(Math.floor(w / 0.5), i => { const px = -w / 2 + 0.35 + i * 0.5; if (kind === 0) N(9, k => { const a = k * 2.4, l = ball(g, px + 0.12 * cos(a) * (k / 8), 0.68 + 0.02 * k, 0.12 * sin(a) * (k / 8), 0.2 - 0.012 * k, 0.05, 0.12, matte(k % 2 ? 0x76ad4c : 0x8cc25c)); l.rotation.y = -a; l.rotation.z = 0.5; }); else { line(g, [px, 0.55, 0], [px, 1.5, 0], matte(0xc9a06a), 0.02); sproutPlant(g, px + 0.04, 0.57, 0.02, 1.0); if (kind === 2) N(4, k => ball(g, px + 0.17 * cos(k * 1.9), 0.85 + 0.14 * k, 0.16 * sin(k * 1.9) + 0.06, 0.085, 0.085, 0.085, paint(k === 3 ? 0xd9a02c : 0xc8352b))); } });
  return g;
}
export function rainBarrel(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); lathe(g, [[0, 0.06], [0.68, 0.04], [0.82, 0.5], [0.85, 1.0], [0.82, 1.55], [0.72, 2.0], [0, 2.02]], paint(0x3f7d63)); for (const y of [0.45, 1.55]) torus(g, 0.84, 0.035, metal(0x9aa5ad), 0, y, 0).rotation.x = H;
  cyl(g, 0.78, 0.78, 0.09, paint(0x2f5d4a), 0, 2.05, 0, 48); tube(g, [[0, 3.6, -0.75], [0, 2.75, -0.7], [0, 2.4, -0.2], [0, 2.07, -0.05]], 0.11, metal(0xaeb6bd)); line(g, [0, 0.42, 0.82], [0, 0.42, 1.08], metal(0xc99a3c), 0.065); line(g, [0, 0.42, 1.04], [0, 0.22, 1.08], metal(0xc99a3c), 0.05); box(g, 0.24, 0.05, 0.07, paint(0xa8392e), 0, 0.53, 1.02, 0.015); return g;
}
export function wrapCup(p, x, z, kind) {
  const g = grp(p, x, 0, z), r = 0.66, h = 1.55;
  quiet(lathe(g, [[0, 0.04], [r - 0.14, 0.04], [r - 0.1, 0.1], [r, h]], glass(0xcfe9f5, 0.34, { side: THREE.DoubleSide }))); torus(g, r, 0.025, glass(0x8fbdd2, 0.9), 0, h, 0).rotation.x = H;
  N(3, i => { const b = box(g, 0.46, 0.4, 0.46, glass(0xdff3ff, 0.82, { roughness: 0.15 }), [-0.17, 0.2, 0][i], [0.33, 0.36, 0.72][i], [0.06, -0.08, 0.02][i], 0.09); b.rotation.y = i * 0.7; });
  const R = a => r - 0.1 + 0.1 * a / h + 0.035, band = (mat, extra = 0) => mesh(g, new THREE.CylinderGeometry(R(1.2) + extra, R(0.06) + extra, 1.14, 64, 1, true), mat, 0, 0.63, 0);
  if (kind === 'foil') { const geo = new THREE.CylinderGeometry(R(1.2), R(0.06), 1.14, 72, 14, true), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const k = 1 + 0.045 * (seed(i) - 0.5); a.setX(i, a.getX(i) * k); a.setZ(i, a.getZ(i) * k); } const f = geo.toNonIndexed(); f.computeVertexNormals(); mesh(g, f, metal(0xd7dde2, { roughness: 0.3, side: THREE.DoubleSide }), 0, 0.63, 0); }
  if (kind === 'paper') { band(matte(0xe4dfd0, { side: THREE.DoubleSide })); N(9, i => N(11, j => { const a = -1.5 + j * 0.3 + 0.03 * seed(i * 11 + j), y = 0.18 + i * 0.11; const t = box(g, 0.13 + 0.06 * seed(i + j * 7), i === 8 ? 0.06 : 0.022, 0.006, matte(0x4a4640), (R(y) + 0.008) * sin(a), y, (R(y) + 0.008) * cos(a), 0.001); t.rotation.y = a; })); }
  if (kind === 'bubble') { band(glass(0xd6ecf4, 0.45, { side: THREE.DoubleSide })); N(6, i => N(24, j => { const a = j * PI / 12 + (i % 2) * PI / 24, y = 0.18 + i * 0.19; if (cos(a) > -0.3) ball(g, (R(y) + 0.02) * sin(a), y, (R(y) + 0.02) * cos(a), 0.07, 0.07, 0.07, glass(0xeef9ff, 0.62, { roughness: 0.05 })); })); }
  return g;
}
export function lid(p, x, z, kind) {
  const g = grp(p, x, 0.04, z), r = 0.72;
  if (kind === 'foil') { cyl(g, r, r, 0.04, metal(0xd7dde2, { roughness: 0.3 }), 0, 0, 0, 48); N(14, i => line(g, [0, 0.025, 0], [r * cos(i * 0.45), 0.025, r * sin(i * 0.45)], metal(0xbfc6cc), 0.006)); }
  if (kind === 'paper') { cyl(g, r, r, 0.04, matte(0xe4dfd0), 0, 0, 0, 48); N(8, i => box(g, 0.9 - Math.abs(i - 3.5) * 0.1, 0.006, 0.03, matte(0x4a4640), 0, 0.025, -0.4 + i * 0.115, 0.001)); }
  if (kind === 'bubble') { cyl(g, r, r, 0.04, glass(0xd6ecf4, 0.55), 0, 0, 0, 48); N(40, i => { const q = 0.62 * Math.sqrt((i + 0.5) / 40), a = i * 2.39996; ball(g, q * cos(a), 0.04, q * sin(a), 0.07, 0.05, 0.07, glass(0xeef9ff, 0.7)); }); }
  return g;
}
export function glassJar(p, x, z, color, { egg = false, fizz = false } = {}) {
  const g = grp(p, x, 0, z), r = 0.95, h = 2.2;
  quiet(cyl(g, r - 0.06, r - 0.06, 1.55, glass(color, 0.45), 0, 0.82, 0, 48));
  if (egg) { ball(g, 0, 0.52, 0, 0.56, 0.42, 0.42, matte(0xe9c9a0)); if (fizz) N(60, i => { const u = seed(i) * 2 * PI, v = seed(i + 5) * 1.5 - 0.3, k = 1.03; drop(g, 0.56 * k * cos(v) * cos(u), 0.52 + 0.42 * k * sin(v), 0.42 * k * cos(v) * sin(u), 0.028 + 0.025 * seed(i + 8)); }); }
  quiet(lathe(g, [[0, 0.02], [r - 0.08, 0.02], [r, 0.12], [r, h], [r + 0.05, h + 0.03]], glass(0xbfdfee, 0.22, { side: THREE.DoubleSide }))); torus(g, r + 0.02, 0.03, glass(0x8fbdd2, 0.9), 0, h, 0).rotation.x = H; torus(g, r - 0.06, 0.012, glass(color, 0.95), 0, 1.6, 0).rotation.x = H; return g;
}
export function hankStand(p, x, z) {
  const g = grp(p, x, 0, z), w = matte(0xb98553);
  for (const s of [-1, 1]) { box(g, 0.14, 2.5, 0.14, w, s * 0.95, 1.25, 0, 0.03); box(g, 0.22, 0.12, 0.9, w, s * 0.95, 0.06, 0, 0.03); }
  line(g, [-0.95, 2.4, 0], [0.95, 2.4, 0], metal(), 0.03);
  const geo = new THREE.PlaneGeometry(1.45, 1.55, 30, 20), a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.06 * sin(a.getX(i) * 7) * (0.8 - a.getY(i))); geo.computeVertexNormals();
  mesh(g, geo, matte(0x8fb8c9, { side: THREE.DoubleSide }), 0, 1.6, 0.04);
  for (const s of [-1, 1]) box(g, 0.09, 0.28, 0.14, paint(0xd9a441), s * 0.55, 2.42, 0.02, 0.02);
  N(5, i => drop(g, -0.55 + i * 0.27, 0.55 - 0.2 * seed(i), 0.05, 0.05)); return g;
}
export function fan(p, x, z, { turn = 0 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const w = paint(0xeef0ec), k = paint(0x2f6b4a);
  cyl(g, 0.62, 0.72, 0.2, w, 0, 0.1, 0, 48); cyl(g, 0.1, 0.12, 1.4, w, 0, 0.85, 0, 24); const m = cyl(g, 0.3, 0.3, 0.6, w, 0, 1.65, -0.2, 32); m.rotation.x = H;
  for (const r of [0.2, 0.45, 0.7, 0.95]) torus(g, r, 0.016, metal(), 0, 1.65, 0.28); torus(g, 0.98, 0.05, w, 0, 1.65, 0.2);
  N(16, i => line(g, [0, 1.65, 0.3], [0.96 * cos(i * PI / 8), 1.65 + 0.96 * sin(i * PI / 8), 0.24], metal(), 0.01));
  N(3, i => { const b = grp(g, 0, 1.65, 0.14); b.rotation.z = i * 2 * PI / 3 + 0.3; const q = ball(b, 0, 0.44, 0, 0.24, 0.42, 0.035, k); q.rotation.y = 0.35; }); ball(g, 0, 1.65, 0.32, 0.14, 0.14, 0.09, k); return g;
}
export function cylinderStraw(p, x, z, len, r, c) { const g = grp(p, x, r + 0.01, z); const o = cyl(g, r, r, len, paint(c, { side: THREE.DoubleSide }), len / 2, 0, 0, 40); o.rotation.z = H; for (const a of [0, len]) { const e = cyl(g, r * 0.7, r * 0.7, 0.012, matte(0x2a2f36), a + (a ? 0.004 : -0.004), 0, 0, 32); e.rotation.z = H; } N(Math.floor(len / 0.35), i => torus(g, r + 0.002, 0.008, matte(0xf8f5ea), 0.2 + i * 0.35, 0, 0).rotation.y = H); return g; }
