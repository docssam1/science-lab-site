// 고1 통합과학2 1단원: 산화·환원, 산·염기, 에너지 출입 실험 장치와 물건.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal } from './parts.js';
import * as A from './parts-land.js';
import { seed, ball, cloud, beaker } from './parts-water.js';
import * as M22 from './parts-m22-u01.js';
import * as T22 from './parts-m22-u02.js';
import * as M31 from './parts-m31-u01.js';
import * as F from './parts-s51-u01.js';
import * as G from './parts-h1-u03-geo.js';
import * as B from './parts-h2-u01-life.js';
import * as E from './parts-h2-u01.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, exp, hypot, floor, atan2 } = Math;
const { N, cl, ss, mix, fbm, noise } = A;
const C = c => new THREE.Color(c), V = a => new THREE.Vector3(...a);
const vc = o => matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.6, ...o });
const plain = (o) => { const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, ...o }); m.userData.plain = true; return m; };
export const glassM = (c = 0xcfe6ee, o = 0.16) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.04, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 }); m.userData.plain = true; return m; };
const liq = (c, o) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, transparent: o < 1, opacity: o, depthWrite: o >= 0.9, clearcoat: 1, emissive: c, emissiveIntensity: 0.12 }); m.userData.plain = true; return m; };
const ord = (m, k) => { m.renderOrder = k; m.userData.noShadow = true; return m; };

function rock(p, x, y, z, r, color, sd = 1, o = {}) {
  const geo = new THREE.SphereGeometry(r, 48, 32), a = geo.attributes.position, col = [], v = new THREE.Vector3(), base = C(color);
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); const k = 1 + 0.34 * fbm(v.x * 1.4 + sd, v.y * 1.4 + v.z) + 0.06 * fbm(v.z * 3.5 + sd, v.x * 3.5); a.setXYZ(i, v.x * r * k, v.y * r * k, v.z * r * k); const c = base.clone().multiplyScalar(0.8 + 0.45 * noise(v.x * 5 + sd, v.y * 5 + v.z * 3)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = mesh(p, geo, matte(0xffffff, { vertexColors: true, roughness: 0.85, ...o }), x, y, z); m.rotation.set(sd, sd * 2.3, sd * 0.7); return m;
}

export function copperCoil(p, x, y, z, { silver = false } = {}) {
  const cu = metal(0xc46a3a, { roughness: 0.3, metalness: 0.85 });
  const pts = []; for (let i = 0; i <= 260; i++) { const t = i / 260, a = t * T2 * 7; pts.push([x + 0.3 * cos(a), y + 1.3 * t, z + 0.3 * sin(a)]); }
  pts.push([x + 0.12, y + 1.55, z + 0.18], [x, y + 1.9, z], [x, y + 2.6, z]);
  tube(p, pts, 0.055, cu, { n: 700 });
  if (silver) {
    const ag = new THREE.MeshStandardMaterial({ color: 0xe4e8ee, roughness: 0.32, metalness: 0.7, emissive: 0x8a9098, emissiveIntensity: 0.25, flatShading: true });
    const n = 1500, im = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), ag, n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const t = seed(i), a = t * T2 * 7, d = 0.03 + 0.14 * seed(i + 3) ** 1.6, b = seed(i + 7) * T2, c = seed(i + 11) * PI - H; const q = new THREE.Vector3(x + 0.3 * cos(a) + d * cos(c) * cos(b), y + 1.3 * t + d * sin(c), z + 0.3 * sin(a) + d * cos(c) * sin(b)); o.position.copy(q); o.scale.set(0.015, 0.05 + 0.05 * seed(i + 13), 0.015); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(cos(c) * cos(b), sin(c), cos(c) * sin(b))); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
    p.add(im);
    N(130, i => ball(p, x - 0.45 + 0.9 * seed(i * 3), 0.09 + 0.05 * seed(i), z - 0.45 + 0.9 * seed(i * 5), 0.04, 0.028, 0.035, ag));
  }
}

export function silverBeaker(p, { after = false } = {}) {
  beaker(p, 0, 0, 0, { r: 1.15, h: 2.3 });
  ord(cyl(p, 1.1, 1.1, 1.65, liq(after ? 0x6fc4e8 : 0xdbeef6, after ? 0.34 : 0.24), 0, 0.88, 0, 64), 3);
  ord(torus(p, 1.09, 0.012, plain({ color: after ? 0xa8d8f0 : 0xb8d8e8, opacity: 0.75 }), 0, 1.71, 0), 4).rotation.x = H;
  copperCoil(p, 0, 0.25, 0, { silver: after });
  const rod = cyl(p, 0.07, 0.07, 2.9, matte(0xd9a766), 0, 2.86, 0); rod.rotation.z = H;
  return { wire: [0.02, 2.55, 0], solution: [1.1, 1.0, 0.3], coil: [0.34, 0.8, 0.2], beaker: [-1.15, 2.2, 0] };
}

export function bunsen(p, x, z, { fire = true } = {}) {
  const g = grp(p, x, 0, z), m = metal(0x8a939c, { roughness: 0.32 });
  lathe(g, [[0, 0], [0.62, 0], [0.62, 0.08], [0.36, 0.16], [0.16, 0.22], [0, 0.22]], metal(0x3f464e, { roughness: 0.5 }), 0, 0, 0, 40);
  cyl(g, 0.13, 0.15, 1.1, m, 0, 0.75, 0, 32);
  cyl(g, 0.175, 0.175, 0.22, metal(0xc8a860, { roughness: 0.3 }), 0, 0.42, 0, 32);
  for (const a of [0.5, 2.6]) ball(g, 0.17 * sin(a), 0.42, 0.17 * cos(a), 0.035, 0.05, 0.035, matte(0x14161a));
  const gas = cyl(g, 0.055, 0.055, 0.45, m, -0.34, 0.25, 0, 16); gas.rotation.z = H;
  tube(g, [[-0.55, 0.25, 0], [-0.9, 0.2, 0.05], [-1.25, 0.08, 0.45], [-1.9, 0.07, 0.6]], 0.075, matte(0xc4503a, { roughness: 0.6 }), { n: 50 });
  if (fire) {
    for (const [h, r, c, o, k] of [[0.72, 0.16, 0x3f7dff, 0.55, 6], [0.4, 0.085, 0xaee6ff, 0.9, 7]]) ord(lathe(g, [[0, 0], [r * 0.8, 0.02], [r, h * 0.22], [r * 0.82, h * 0.5], [r * 0.4, h * 0.8], [0, h]], plain({ color: c, opacity: o }), 0, 1.3, 0, 32), k);
  }
  return g;
}

export function oxideRig(p) {
  box(p, 8.6, 0.2, 4.2, matte(0xd9a766, { roughness: 0.6 }), 0.1, -0.1, 0, 0.08);
  const iron = metal(0x59616a, { roughness: 0.45 });
  box(p, 1.7, 0.18, 1.3, matte(0x3f464e), -2.9, 0.1, -0.9, 0.05); cyl(p, 0.08, 0.08, 4.3, iron, -2.9, 2.3, -0.9);
  box(p, 0.3, 0.34, 0.34, iron, -2.9, 2.85, -0.9, 0.05); tube(p, [[-2.85, 2.85, -0.9], [-1.55, 2.82, -0.8], [-1.05, 2.72, -0.3]], 0.065, iron, { n: 20 });
  const tg = grp(p, -2.7, 2.5, 0); tg.rotation.z = -H - 0.16;
  T22.testTube(tg, 0, 0, 0, { h: 2.9, r: 0.36 });
  for (const k of [-1, 1]) ord(line(tg, [k * 0.35, 0.3, 0.05], [k * 0.355, 2.86, 0.05], plain({ color: 0x8fbccc, opacity: 0.95 }), 0.014), 9);
  const dir = new THREE.Vector3(0, 1, 0).applyEuler(tg.rotation);
  const at = t => new THREE.Vector3(-2.7, 2.5, 0).addScaledVector(dir, t);
  N(520, i => { const t = 0.22 + 1.0 * seed(i), q = at(t), w = 0.25 * sin(PI * cl((t - 0.1) / 1.3)); const m = ball(p, q.x + 0.02 * sin(i), q.y - 0.22 + 0.13 * seed(i + 5) * (w / 0.25), q.z + (seed(i + 9) - 0.5) * 2 * w, 0.045, 0.035, 0.045, matte(i % 7 ? 0x17181b : 0x34302c, { roughness: 0.9 })); });
  const clip = torus(p, 0.4, 0.07, iron, ...at(1.7).toArray()); clip.rotation.y = H; clip.rotation.x = -0.16;
  const mouth = at(2.9);
  const ck = M31.rubberCork(p, mouth.x, mouth.y, mouth.z, 0.34); ck.rotation.z = -H - 0.16;
  bunsen(p, -2.05, 0, {});
  const gl = glassM(0xa8d4e6, 0.62);
  const tp = at(3.35);
  const way = [at(2.6), tp, new THREE.Vector3(1.6, tp.y, 0), new THREE.Vector3(1.9, tp.y - 0.3, 0), new THREE.Vector3(1.9, 0.75, 0)];
  const dense = []; way.forEach((q, i) => { if (!i) { dense.push(q); return; } const a = way[i - 1], d = a.distanceTo(q), k = min(0.45, 0.14 / d); dense.push(a.clone().lerp(q, k), a.clone().lerp(q, 0.5), a.clone().lerp(q, 1 - k), q); });
  ord(tube(p, dense, 0.085, gl, { n: 200 }), 8);
  ord(tube(p, dense.map(q => q.clone().add(new THREE.Vector3(-0.02, 0.03, 0.07))), 0.014, plain({ color: 0xffffff, opacity: 0.8 }), { n: 200 }), 9);
  const x = 1.9;
  T22.testTube(p, x, 0.3, 0, { h: 2.6, r: 0.42, color: 0xe6f4fa, level: 1.35, opacity: 0.38 });
  beaker(p, x, 0.02, 0, { r: 0.72, h: 1.05, marks: false, spout: false });
  return { mix: at(0.7).toArray(), tube: at(2.0).toArray(), flame: [-2.05, 1.7, 0.2], pipe: [1.0, tp.y + 0.15, 0], limewater: [x, 1.0, 0.45] };
}

export function furnace(p) {
  const shellM = metal(0x7a848e, { roughness: 0.5, metalness: 0.55 }), brick = matte(0xb0704a, { roughness: 0.9, side: THREE.DoubleSide });
  const prof = y => y < 0.9 ? 1.55 : y < 2.0 ? mix(1.55, 2.05, (y - 0.9) / 1.1) : y < 2.7 ? 2.05 : y < 6.4 ? mix(2.05, 1.12, (y - 2.7) / 3.7) : 1.12;
  const Ys = N(49, i => i / 48 * 6.9);
  const half = (off, mat, a0 = H, a1 = PI * 1.5) => mesh(p, new THREE.LatheGeometry(Ys.map(y => new THREE.Vector2(prof(y) + off, y)), 64, a0, a1 - a0), mat);
  half(0.34, shellM); half(0, brick);
  for (const s of [-1, 1]) {
    B.sheet(p, 96, 2, (t, u) => { const y = t * 6.9, r = prof(y) + 0.34 * u; const course = floor(y / 0.22), joint = (y / 0.22) % 1 < 0.1 || (u > 0.02 && u < 0.98 && false); const c = u > 0.82 ? C(0x6d7781) : C(0xc2835a).lerp(C(0x9a5c3c), noise(course, s * 3)).lerp(C(0xe6d6bc), joint ? 0.75 : 0); return [s * r, y, 0, c]; }, vc({ roughness: 0.85 }));
  }
  for (const y of [0.45, 1.9, 2.8, 4.2, 5.4, 6.55]) mesh(p, new THREE.TorusGeometry(prof(y) + 0.38, 0.06, 10, 64, PI), metal(0x565e66), 0, y, 0).rotation.x = -H;
  const inner = y => prof(y) - 0.12;
  const hot = new THREE.MeshPhysicalMaterial({ color: 0xff8a1a, emissive: 0xff6a00, emissiveIntensity: 0.9, roughness: 0.2 });
  cyl(p, 1.45, 1.45, 0.55, hot, 0, 0.3, -0.02, 64);
  cyl(p, 1.47, 1.47, 0.17, matte(0x8a7a5a, { roughness: 0.6, emissive: 0x5a2a08, emissiveIntensity: 0.6 }), 0, 0.67, -0.02, 64);
  const fill = (y0, y1, color, r, sd, glow = 0) => { let i = 0; for (let y = y0; y < y1; y += r * 1.35) { const R = inner(y) - r; for (let x = -R; x <= R; x += r * 1.75) for (let z = -sqrt(max(0, R * R - x * x)); z <= 0.02; z += r * 1.8) { if (z < -r * 3.5 && i++ % 2 === 0) continue; const front = z > -r; if (!front && z < -0.9) continue; rock(p, x + 0.06 * sin(i * 3), y + 0.05 * sin(i), min(-r * 0.55, z + sqrt(max(0, R * R - x * x)) * 0 ) + (front ? 0 : 0), r * (0.85 + 0.3 * seed(i++ + sd)), color, sd + i, glow ? { emissive: 0xff5a00, emissiveIntensity: glow } : {}); } } };
  mesh(p, new THREE.LatheGeometry(Ys.filter(y => y > 0.75).map(y => new THREE.Vector2(inner(y) + 0.08, y)), 48, H, PI), matte(0x4a2a1c, { side: THREE.DoubleSide }));
  B.sheet(p, 60, 24, (t, u) => { const y = mix(0.75, 6.0, t), x = (u - 0.5) * 2 * (inner(y) + 0.06); const heat = ss(3.2, 0.8, y); return [x, y, -0.55, C(0x3a2a22).lerp(C(0xb03a10), heat).lerp(C(0xffa030), ss(0.7, 1, heat) * noise(x * 4, y * 4))]; }, plain({ vertexColors: true, transparent: false, depthWrite: true }));
  fill(0.92, 1.7, 0x26262a, 0.19, 3, 0.35);
  fill(1.75, 2.7, 0x7a3a26, 0.2, 11, 0.3);
  const bands = [[2.8, 3.5, 0x242428], [3.55, 4.25, 0x8e3f2a], [4.3, 4.65, 0xcfc9bc], [4.7, 5.35, 0x222226], [5.4, 6.0, 0x944530], [6.05, 6.35, 0xd6d0c2]];
  bands.forEach(([a, b, c], i) => fill(a, b, c, 0.17, 20 + i * 7));
  for (const s of [-1, 1]) {
    const y = 1.45, r = prof(y);
    tube(p, [[s * (r + 2.0), y + 0.75, 0.05], [s * (r + 1.1), y + 0.6, 0.05], [s * (r + 0.55), y + 0.1, 0.05], [s * (r - 0.05), y - 0.02, 0.05]], 0.19, metal(0x8a6a52, { roughness: 0.45 }), { n: 40 });
    torus(p, 0.23, 0.05, metal(0x565e66), s * (r + 0.6), y + 0.14, 0.05).rotation.set(0, H, 0);
    ord(ball(p, s * (r - 0.22), y - 0.03, 0.02, 0.3, 0.2, 0.12, plain({ color: 0xffc040, opacity: 0.85 })), 6);
  }
  for (const q of [-1, 1]) { const w = grp(p, q * 0.72, 7.05, 0); box(w, 0.14, 0.75, 1.4, shellM, q * 0.45, 0, -0.5, 0.04).rotation.z = q * 0.36; }
  N(14, i => rock(p, -0.6 + 1.2 * seed(i), 7.05 + 0.5 * seed(i + 4), -0.35 - 0.3 * seed(i + 2), 0.14, [0x8e3f2a, 0x242428, 0xd6d0c2][i % 3], i * 9));
  tube(p, [[1.5, 0.22, 0.02], [2.2, 0.05, 0.1], [2.9, -0.15, 0.2], [3.35, -0.55, 0.25]], 0.1, hot, { n: 30 });
  tube(p, [[1.45, 0.08, 0.05], [2.2, -0.09, 0.14], [2.85, -0.28, 0.24]], 0.17, matte(0x7a5a48), { n: 20 });
  const ld = grp(p, 3.55, -1.6, 0.25); lathe(ld, [[0, 0], [0.62, 0], [0.72, 0.1], [0.86, 1.05], [0.94, 1.1], [0.86, 1.16], [0.78, 1.08], [0.66, 0.18], [0, 0.12]], metal(0x565e66, { roughness: 0.5 }), 0, 0, 0, 48); cyl(ld, 0.77, 0.73, 0.1, hot, 0, 0.93, 0, 48);
  box(p, 9.4, 0.25, 3.0, matte(0x8d8a84, { roughness: 0.95 }), 0.6, -1.75, -0.3, 0.05);
  for (const x of [-1.25, 1.25]) box(p, 0.55, 1.65, 1.4, matte(0x8a8680), x, -0.82, -0.65, 0.04);
  box(p, 3.4, 0.22, 1.9, matte(0x9a968e), 0, -0.12, -0.6, 0.04);
  return { ore: [0, 3.9, 0], coke: [0, 3.1, 0], lime: [0, 4.45, 0], top: [0, 7.3, 0], air: [-(prof(1.45) + 2.0), 2.2, 0], airR: [prof(1.45) + 2.0, 2.2, 0], iron: [-0.4, 0.3, 1.4], slag: [-0.5, 0.67, 1.4], tap: [2.9, -0.2, 0.2], gas: [0, 6.6, 0] };
}

export function ladlePour(p) {
  const hot = new THREE.MeshPhysicalMaterial({ color: 0xff8a1a, emissive: 0xff6a00, emissiveIntensity: 1, roughness: 0.2 });
  const ld = grp(p, -0.8, 1.9, 0); ld.rotation.z = -0.75;
  const st = metal(0x565e66, { roughness: 0.48 });
  lathe(ld, [[0, -0.9], [0.78, -0.9], [0.92, -0.76], [1.1, 0.75], [1.2, 0.82], [1.1, 0.9], [1.0, 0.8], [0.82, -0.7], [0, -0.74]], st, 0, 0, 0, 56);
  cyl(ld, 0.99, 0.95, 0.08, hot, 0, 0.6, 0, 56);
  for (const y of [-0.3, 0.35]) torus(ld, mix(0.94, 1.05, (y + 0.3) / 0.65), 0.05, metal(0x3f464e), 0, y, 0).rotation.x = H;
  for (const q of [-1, 1]) cyl(ld, 0.14, 0.14, 0.3, st, 0, 0.1, q * 1.12).rotation.x = H;
  B.taperTube(p, [[0.15, 2.0, 0], [0.55, 1.75, 0], [0.82, 1.15, 0], [0.9, 0.45, 0]], [0.17, 0.12, 0.09, 0.11], 0xff9a24, { n: 40, mat: plain({ vertexColors: true, transparent: false, depthWrite: true }), colorAt: (t, u) => C(0xffb030).lerp(C(0xfff0a0), noise(t * 9, u * 5)) });
  const md = grp(p, 1.0, 0, 0);
  box(md, 1.9, 0.5, 1.5, metal(0x6a737c, { roughness: 0.55 }), 0, 0.25, 0, 0.06); box(md, 1.6, 0.08, 1.2, hot, 0, 0.5, 0, 0.02);
  N(34, i => { const q = ball(p, 0.9 + 1.0 * (seed(i) - 0.5), 0.6 + 0.7 * seed(i + 3) ** 2, (seed(i + 7) - 0.5) * 0.9, 0.022, 0.022, 0.022, plain({ color: i % 2 ? 0xffd050 : 0xff9a20, transparent: false, depthWrite: true })); });
  return { ladle: [-1.0, 2.8, 0], stream: [0.82, 1.2, 0], iron: [1.0, 0.6, 0.8] };
}

const h3 = (x, y, z) => { const s = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - floor(s); };
function n3(x, y, z) {
  const i = floor(x), j = floor(y), k = floor(z), f = t => t * t * (3 - 2 * t), a = f(x - i), b = f(y - j), c = f(z - k);
  const q = dz => mix(mix(h3(i, j, k + dz), h3(i + 1, j, k + dz), a), mix(h3(i, j + 1, k + dz), h3(i + 1, j + 1, k + dz), a), b);
  return mix(q(0), q(1), c);
}
export function oreLumps(p) {
  [[-0.9, 0.55, -0.15, 0.7, 0.62, 0.66], [0.42, 0.44, -0.5, 0.62, 0.55, 0.5], [0.8, 0.34, 0.6, 0.5, 0.36, 0.42], [-0.12, 0.25, 0.8, 0.34, 0.27, 0.3], [-1.65, 0.2, 0.72, 0.28, 0.21, 0.25], [1.6, 0.18, -0.1, 0.24, 0.2, 0.22]].forEach(([x, y, z, a, b, c], i) => {
    const geo = new THREE.IcosahedronGeometry(1, 40), at = geo.attributes.position, col = [], v = new THREE.Vector3();
    for (let k = 0; k < at.count; k++) {
      v.fromBufferAttribute(at, k).normalize(); const sd = i * 3.7 + 1;
      const big = fbm(v.x * 1.4 + sd, v.y * 1.4 + v.z * 1.1), dir = v.clone(), mid = fbm(v.x * 3.6 + v.z, v.y * 3.6 + sd), fine = noise(v.x * 16 + sd, v.y * 16 + v.z * 9);
      const q = 1 + 0.5 * big + 0.26 * abs(mid) - 0.07 * abs(noise(v.z * 7 + sd, v.x * 7) - 0.5) + 0.035 * fine;
      const w = v.clone().multiplyScalar(q); for (let f = 0; f < 7; f++) { const n = new THREE.Vector3(sin(f * 2.4 + sd), cos(f * 1.7 + sd * 1.3), sin(f * 3.1 + sd * 0.7)).normalize(), over = w.dot(n) - (0.9 + 0.12 * sin(f * 5 + sd)); if (over > 0) w.addScaledVector(n, -over * 0.92); } at.setXYZ(k, w.x * a, w.y * b, w.z * c);
      const w3 = v.clone().addScalar(sd), band = n3(w3.x * 2.4, w3.y * 2.4, w3.z * 2.4); const cc = C(0x6b3a2e).lerp(C(0x3f3134), ss(0.42, 0.66, band)).lerp(C(0x9c5a34), 0.7 * ss(0.56, 0.74, n3(w3.x * 5.5 + 7, w3.y * 5.5, w3.z * 5.5))).lerp(C(0x807d86), 0.9 * ss(0.57, 0.72, 0.65 * n3(w3.x * 4 + 13, w3.y * 4, w3.z * 4) + 0.35 * n3(w3.x * 13, w3.y * 13, w3.z * 13))).multiplyScalar(0.82 + 0.4 * n3(w3.x * 19, w3.y * 19, w3.z * 19)); col.push(cc.r, cc.g, cc.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
    mesh(p, geo, matte(0xffffff, { vertexColors: true, roughness: 0.55, metalness: 0.35, flatShading: true }), x, y, z).rotation.y = i * 1.3;
  });
  return { ore: [-0.9, 1.2, 0] };
}

export function nail(p, { rust = false, paintC = null } = {}) {
  const g = grp(p), steel = new THREE.MeshStandardMaterial({ color: 0xb9c2cc, roughness: 0.3, metalness: 0.8 });
  const colAt = (x, a) => { if (paintC !== null) return C(paintC); if (!rust) return C(0xc4ccd6); const n = noise(x * 2.4 + 3, a * 1.6) * 0.65 + noise(x * 8, a * 5) * 0.35; return C(0x8c4520).lerp(C(0xc4702c), ss(0.45, 0.7, noise(x * 5 + 9, a * 3))).lerp(C(0x4a2414), ss(0.55, 0.72, noise(x * 9, a * 7))).lerp(C(0x8d9096), ss(0.34, 0.24, n)); };
  const mat = paintC !== null ? new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.16, clearcoat: 1 }) : new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: rust ? 0.85 : 0.28, metalness: rust ? 0.3 : 0.75 });
  const bump = (x, a) => rust ? 0.022 * fbm(x * 7, a * 3) + 0.012 * fbm(x * 19, a * 8) : 0;
  B.sheet(g, 240, 48, (t, u) => { const a = u * T2, x = mix(-1.7, 1.9, t); const r = (t < 0.86 ? 0.15 : 0.15 * (1 - (t - 0.86) / 0.14)) + bump(x, a) + (t > 0.03 && t < 0.13 ? 0.006 * sin(x * 70) : 0); return [x, r * sin(a), r * cos(a), colAt(x, a)]; }, mat);
  B.sheet(g, 24, 64, (t, u) => { const a = u * T2, pr = [[-1.88, 0], [-1.88, 0.3], [-1.84, 0.36], [-1.76, 0.36], [-1.72, 0.3], [-1.7, 0.15]], k = t * (pr.length - 1), i = min(pr.length - 2, floor(k)), q = k - i, x = mix(pr[i][0], pr[i + 1][0], q), r = mix(pr[i][1], pr[i + 1][1], q) * (1 + (rust ? 0.05 * fbm(a * 3, t * 4) : 0)); return [x, r * sin(a), r * cos(a), colAt(x + r, a)]; }, mat);
  return g;
}

export function tubeNails(p, list) {
  const xs = T22.rack(p, list.length, 1.3), at = {};
  list.forEach((o, i) => {
    const x = xs[i];
    T22.testTube(p, x, 0.2, 0, { h: 3.0, r: 0.42, color: o.water ?? null, level: o.level ?? 1.9, opacity: o.op ?? 0.34 });
    if (o.oil) ord(cyl(p, 0.372, 0.372, 0.3, liq(0xf0cc4a, 0.8), x, 0.2 + (o.level ?? 1.9) + 0.16, 0, 40), 4);
    const g = grp(p, x + 0.03, 1.38, 0); g.rotation.z = -H - 0.07; g.scale.setScalar(0.5);
    nail(g, { paintC: o.paint ?? null });
    if (o.zinc) { const zm = metal(0x8f9aa6, { roughness: 0.45 }); tube(g, N(220, k => { const t = k / 219, a = t * T2 * 9; return [mix(-0.7, 0.7, t), 0.19 * sin(a), 0.19 * cos(a)]; }), 0.055, zm, { n: 600 }); }
    if (o.dry) { N(70, k => ball(p, x + 0.26 * (seed(k) - 0.5) * 2 * (1 - 0.2 * (k % 3)), 0.32 + 0.3 * seed(k + 5), 0.26 * (seed(k + 9) - 0.5) * 2 * 0.8, 0.06, 0.055, 0.06, matte(0xf1efe8, { roughness: 0.6 }))); ord(ball(p, x, 0.72, 0, 0.3, 0.07, 0.3, matte(0xf4f0e8, { roughness: 1 })), 1); }
    if (o.cork) M31.rubberCork(p, x, 3.22, 0, 0.4);
    at['t' + (i + 1)] = [x, 2.0, 0.42]; at['top' + (i + 1)] = [x, 3.3, 0];
  });
  return at;
}

export function hull(p, { zinc = false } = {}) {
  G.sky(p, [[0, '#8cc2ea'], [0.4, '#dcecf4'], [0.401, '#4f9cc4'], [1, '#14486c']]);
  const paintM = vc({ roughness: 0.42, metalness: 0.35 });
  B.sheet(p, 200, 90, (t, u) => {
    const x = mix(-4.2, 4.2, t), y = mix(-1.55, 1.75, u), bow = ss(1.6, 4.2, x), keel = -1.55 + 1.3 * bow ** 2;
    const yy = max(y, keel), round = ss(0, 0.9, yy - keel);
    const z = (1.15 * (0.35 + 0.65 * round ** 0.6)) * (1 - bow ** 2.4) + 0.02;
    const seam = (abs(((x + 10) / 1.15) % 1 - 0.5) > 0.485) || (abs(((yy + 10) / 0.56) % 1 - 0.5) > 0.47);
    let c = yy > 0.62 ? C(0x4f5a66) : yy > 0.46 ? C(0xf2f2ee) : C(0xa8382c);
    c.multiplyScalar(seam ? 0.72 : 0.94 + 0.12 * noise(x * 3, yy * 3));
    return [x, yy, z, c];
  }, paintM);
  box(p, 7.6, 0.08, 0.1, metal(0x8a939c), -0.6, 1.79, 1.12, 0.02);
  N(30, i => cyl(p, 0.022, 0.022, 0.34, metal(0xc4ccd4), -4.1 + i * 0.245, 1.98, 1.1)); box(p, 7.2, 0.035, 0.035, metal(0xc4ccd4), -0.55, 2.15, 1.1, 0.01);
  box(p, 1.9, 0.9, 1.2, matte(0xf4f2ea), -2.3, 2.25, 0.1, 0.08); box(p, 1.4, 0.55, 1.0, matte(0xf4f2ea), -2.4, 2.95, 0.1, 0.08);
  N(5, i => box(p, 0.24, 0.22, 0.03, matte(0x2c4560, { roughness: 0.15 }), -2.95 + i * 0.36, 2.36, 0.71, 0.02)); N(3, i => box(p, 0.28, 0.2, 0.03, matte(0x2c4560, { roughness: 0.15 }), -2.8 + i * 0.4, 3.0, 0.61, 0.02));
  cyl(p, 0.24, 0.28, 0.75, matte(0xc94a34), -2.6, 3.55, 0.1); cyl(p, 0.26, 0.26, 0.14, matte(0x23282e), -2.6, 3.9, 0.1);
  N(9, i => torus(p, 0.085, 0.025, metal(0xc9a84a), -3.4 + i * 0.6, 1.12, 1.19));
  const rud = grp(p, -4.25, -0.95, 0.1); box(rud, 0.5, 1.0, 0.14, matte(0x8a2e24), -0.2, 0, 0, 0.05);
  const at = {};
  if (zinc) {
    [[-2.9, -0.6], [-1.3, -0.62], [0.3, -0.6], [1.9, -0.5]].forEach(([x, y], i) => { const g = grp(p, x, y, 1.17); box(g, 0.82, 0.3, 0.14, metal(0xc9d0d8, { roughness: 0.36, metalness: 0.7 }), 0, 0, 0.01, 0.07); for (const q of [-1, 1]) ball(g, q * 0.29, 0, 0.09, 0.035, 0.035, 0.025, metal(0x6a737c)); at['zinc' + (i + 1)] = [x, y, 1.3]; });
  }
  const water = mesh(p, new THREE.PlaneGeometry(16, 6), plain({ color: 0x2f88b8, opacity: 0.2 }), 0, -2.6, 1.5); water.renderOrder = 5;
  E.surface(p, -6, 6, -2, 1.6, 0.4, { o: 0.22, color: 0x9ad4ea, seedN: 3 });
  return { hull: [0.6, -0.1, 1.2], deck: [0.6, 1.8, 1.1], sea: [3.6, -1.2, 1.2], ...at };
}

export function pipeMg(p) {
  const top = x => 0.9 + 0.08 * fbm(x * 1.3, 2);
  A.land(p, { w: 8.6, d: 2.0, n: 300, base: -1.7, h: (x, z) => top(x), color: (x, z) => C(0x6f9a3c).lerp(C(0x8aa24a), noise(x * 3, z * 3)).getHex() });
  B.sheet(p, 200, 80, (t, u) => { const x = mix(-4.3, 4.3, t), y = mix(-1.7, top(x) - 0.06, u); const w = y + 0.16 * fbm(x * 0.9, 3) + 0.05 * sin(x * 3); const c = C(w > 0.45 ? 0x6a4a30 : w > -0.6 ? 0x97693f : 0x80603e).lerp(C(0xb48a5c), 0.55 * ss(0.3, 0.8, noise(x * 5 + y, y * 7))).multiplyScalar(0.9 + 0.2 * noise(x * 23, y * 23)); return [x, y, 1.01, c]; }, vc({ roughness: 0.95 }));
  N(60, i => A.pebble(p, -4.1 + 8.2 * seed(i), -1.6 + 2.2 * seed(i + 4), 1.02, 0.025 + 0.05 * seed(i + 8) ** 2, [0x9a9084, 0xc2b29a, 0x6f665a][i % 3]));
  const iron = metal(0x7d858e, { roughness: 0.42 });
  const pipe = cyl(p, 0.44, 0.44, 6.2, iron, -1.2, -0.45, 1.3, 56); pipe.rotation.z = H;
  for (const x of [-4.3, -2.3, -0.3, 1.9]) { const f = cyl(p, 0.52, 0.52, 0.2, iron, x, -0.45, 1.3, 56); f.rotation.z = H; N(8, k => ball(f, 0.46 * cos(k * T2 / 8), 0.11, 0.46 * sin(k * T2 / 8), 0.045, 0.045, 0.045, metal(0x4a525a))); }
  cyl(p, 0.34, 0.34, 0.03, matte(0x14161a), 1.92, -0.45, 1.3).rotation.z = H;
  const mg = metal(0xd9dde2, { roughness: 0.45, metalness: 0.6 });
  box(p, 0.9, 0.82, 0.55, mg, 3.25, -0.5, 1.26, 0.1);
  N(40, i => A.pebble(p, 2.7 + 1.1 * seed(i), -1.05 + 0.1 * seed(i + 3), 1.3 + 0.1 * seed(i + 5), 0.05, 0x8a8078));
  tube(p, [[0.9, -0.02, 1.4], [0.95, 1.25, 1.35], [1.5, 1.5, 1.3], [2.9, 1.5, 1.3], [3.25, 1.25, 1.3], [3.25, -0.08, 1.35]], 0.06, paint(0xc9372f), { n: 110 });
  for (const [x, y] of [[0.9, 0.0], [3.25, -0.08]]) ball(p, x, y, 1.4, 0.1, 0.08, 0.1, metal(0xc9a24a));
  return { pipe: [-2.3, -0.45, 1.75], mg: [3.25, -0.5, 1.55], wire: [2.1, 1.5, 1.3], soil: [-3.4, -1.35, 1.05] };
}

export function apple(p, x, z, { brown = false, wrap = false } = {}) {
  const g = grp(p, x, 0, z);
  const prof = new THREE.CatmullRomCurve3([[0, 0.3, 0], [0.42, 0.14, 0], [0.86, 0.34, 0], [1.02, 0.95, 0], [0.9, 1.6, 0], [0.55, 1.9, 0], [0.18, 1.86, 0], [0, 1.72, 0]].map(V), false, 'centripetal');
  const skin = new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.28, clearcoat: 0.6 });
  const tilt = grp(g, 0, 0, 0); tilt.rotation.x = -0.75; tilt.position.set(0, 0.62, 0.5);
  const body = grp(tilt, 0, -1.0, 0);
  B.sheet(body, 90, 80, (t, u) => { const q = prof.getPoint(t), a = PI + u * PI; return [q.x * cos(a), q.y, q.x * sin(a), C(0xc22a22).lerp(C(0xe8a23a), ss(0.55, 0.78, noise(u * 7, t * 3))).lerp(C(0x9a1a18), ss(0.5, 0.8, noise(u * 40, t * 6))).multiplyScalar(0.92 + 0.16 * noise(u * 160, t * 140))]; }, skin);
  const flesh = brown ? 0xd8b478 : 0xf8efcf;
  B.sheet(body, 160, 140, (t, u) => { const q = prof.getPoint(t), x0 = q.x * (u * 2 - 1); const cx = x0 / 0.34, cy = (q.y - 1.02) / 0.42; const core = hypot(cx, cy) < 1; let c = C(flesh); if (brown) c.lerp(C(0xa8742f), ss(-0.25, 0.3, fbm(x0 * 2.2 + 2, q.y * 2.2)) * 0.8).lerp(C(0x7a4c1e), ss(0.05, 0.35, fbm(x0 * 5 + 7, q.y * 5)) * 0.45 + 0.3 * ss(0.45, 0.9, hypot(x0, q.y - 1.05))).multiplyScalar(0.94 + 0.1 * noise(x0 * 40, q.y * 40)); if (core) c.multiplyScalar(0.92); if (abs(x0) < 0.012) c.multiplyScalar(0.85); if (abs(u - 0.5) > 0.482) c = C(0xc8382a); return [x0, q.y, 0.001, c]; }, vc({ roughness: brown ? 0.75 : 0.45 }));
  for (const [s, y] of [[-1, 1.12], [1, 1.12], [-1, 0.86], [1, 0.86]]) { const m = ball(body, s * 0.14, y, 0.02, 0.055, 0.11, 0.035, matte(0x4a2a14, { roughness: 0.3 })); m.rotation.z = s * 0.45; torus(body, 0.1, 0.012, matte(brown ? 0x8a6030 : 0xd8c890), s * 0.14, y, 0.012).scale.set(0.8, 1.3, 1); }
  tube(body, [[0, 1.76, -0.02], [0.03, 2.05, -0.03], [0.14, 2.22, -0.03]], 0.035, matte(0x6a4a2a), { n: 12 });
  if (wrap) {
    const film = glassM(0xffffff, 0.14);
    ord(B.sheet(body, 60, 60, (t, u) => { const q = prof.getPoint(t), x0 = q.x * (u * 2 - 1) * 1.04, bulge = 0.1 * sin(PI * t) * sin(PI * u); return [x0, q.y * 1.02 - 0.02, 0.05 + bulge + 0.022 * sin(x0 * 13 + q.y * 7) * sin(PI * u), C(0xffffff)]; }, film), 8);
    for (const s of [-1, 1]) ord(tube(body, N(40, i => { const t = 0.02 + 0.96 * i / 39, q = prof.getPoint(t); return [s * q.x * 1.07, q.y * 1.02 - 0.02, 0.06]; }), 0.016, plain({ color: 0xc9dbe6, opacity: 0.9 }), { n: 80 }), 9);
    [[0.14, 0.2, 0.3, 0.62], [0.2, 0.55, 0.12, 0.45], [0.78, 0.7, 0.9, 0.35], [0.55, 0.12, 0.8, 0.18], [0.85, 0.35, 0.92, 0.62]].forEach(([u0, t0, u1, t1], i) => ord(B.sheet(body, 30, 4, (t, w) => { const tt = mix(t0, t1, t), uu = mix(u0, u1, t) + (w - 0.5) * 0.05 * sin(PI * t), q = prof.getPoint(tt), x0 = q.x * (uu * 2 - 1); return [x0, q.y * 1.02, 0.09 + 0.1 * sin(PI * tt) * sin(PI * uu) + 0.02 * sin(t * 9 + i), C(0xffffff)]; }, plain({ color: 0xffffff, opacity: 0.55 })), 10));
  }
  return g;
}

export function handWarmer(p) {
  const cloth = vc({ roughness: 0.96 });
  const g = grp(p, -0.35, 0, 0.1); g.rotation.y = -0.16;
  const puff = (t, u) => sin(PI * cl((t - 0.07) / 0.86)) ** 0.4 * sin(PI * cl((u - 0.08) / 0.84)) ** 0.4;
  for (const s of [1, -1]) B.sheet(g, 180, 150, (t, u) => { const x = (t - 0.5) * 2.7, z = (u - 0.5) * 2.0, b = puff(t, u); const lumps = 0.09 * fbm(x * 3.2 + 1, z * 3.2) + 0.03 * fbm(x * 11, z * 11); const sealed = t < 0.075 || t > 0.925 || u < 0.085 || u > 0.915; const crimp = sealed ? 0.03 * sin((t < 0.075 || t > 0.925 ? z : x) * 48) : 0; const fiber = noise(x * 38, z * 38); return [x, 0.4 + s * (0.34 * b + lumps * b + crimp), z, C(0xf1ede0).lerp(C(0xcfc8b4), sealed ? 0.7 : 0).lerp(C(0xb9b09a), ss(0.66, 0.82, fiber) * 0.5).multiplyScalar(0.95 + 0.08 * noise(x * 90, z * 90))]; }, cloth);
  const w = grp(p, 1.75, 0.02, -0.35); w.rotation.y = 0.5;
  const red = new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.28, clearcoat: 0.8, metalness: 0.2 });
  B.sheet(w, 60, 60, (t, u) => { const x = (t - 0.5) * 1.35, z = (u - 0.5) * 2.1, torn = u > 0.96 ? 0.09 * sin(t * 31) + 0.05 * sin(t * 77) : 0; const b = sin(PI * t) * sin(PI * u); return [x, 0.03 + 0.1 * b + 0.035 * fbm(x * 4, z * 4), z + torn, C(0xd8342a).lerp(C(0xf29a2a), ss(0.35, 0.65, u + 0.3 * sin(t * 4)) * 0.8).lerp(C(0xf8efe0), abs(u - 0.3) < 0.07 ? 1 : 0).lerp(C(0xd6dbe0), t < 0.04 || t > 0.96 || u < 0.05 ? 1 : 0)]; }, red);
  return { warmer: [-0.35, 0.8, 0.1], packet: [1.75, 0.2, -0.35] };
}

export function ironPowder(p) {
  const dish = lathe(p, [[0, 0.02], [1.25, 0.02], [1.4, 0.3], [1.35, 0.32], [1.2, 0.1], [0, 0.1]], glassM(0xdcecf2, 0.3), 0, 0, 0, 64);
  M31.heap(p, 0x55585f, { r: 0.95, y: 0.14, h: 0.55, n: 2400, s: 0.028, shine: true });
  return { powder: [0, 0.75, 0] };
}

export function chain(p) {
  const rustM = (c, m = 0.35) => matte(c, { roughness: 0.75, metalness: m });
  const outer = [0x6a2a10, 0x7a3416], inner = [0xb5672c, 0xa45d2a], pin = rustM(0xd2a27a, 0.55), disc = rustM(0x8c5a3c, 0.5), dark = rustM(0x55301e);
  const plate = () => { const s = new THREE.Shape(); s.absarc(-0.26, 0, 0.19, H * 0.75, PI * 1.625, false); s.quadraticCurveTo(0, -0.07, 0.26 - 0.19 * cos(PI * 0.375), -0.175); s.absarc(0.26, 0, 0.19, PI * 1.375, H * 0.625 + PI * 2, false); s.quadraticCurveTo(0, 0.07, -0.26 + 0.19 * cos(PI * 0.25), 0.134); return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.014, curveSegments: 16 }); };
  // 앞 톱니바퀴(큰 것)와 뒤 톱니바퀴(작은 것)를 감는 고리 모양 길
  const c1 = -1.45, c2 = 1.75, R1 = 1.05, R2 = 0.62, th = Math.asin((R1 - R2) / (c2 - c1)), al = H - th, pts = [];
  const arc = (cx, r, a0, a1) => { for (let i = 0; i <= 80; i++) { const t = a0 + (a1 - a0) * i / 80; pts.push([cx + r * cos(t), r * sin(t)]); } };
  arc(c1, R1, al, T2 - al); arc(c2, R2, -al, al); pts.push(pts[0]);
  const acc = [0]; for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = acc[acc.length - 1], at = d => { d = ((d % L) + L) % L; let i = 1; while (i < acc.length - 1 && acc[i] < d) i++; const k = (d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; };
  const n = 2 * Math.round(L / 1.04), step = L / n, geo = plate();
  for (let i = 0; i < n; i++) {
    const [ax, av] = at(i * step), [bx, bv] = at((i + 1) * step), len = Math.hypot(bx - ax, bv - av), g = grp(p, (ax + bx) / 2, 0.2, -(av + bv) / 2);
    g.rotation.y = atan2(bv - av, bx - ax);
    const out = i % 2 === 0, off = out ? 0.15 : 0.085, col = (out ? outer : inner)[floor(i / 2) % 2];
    for (const q of [-1, 1]) { const m = mesh(g, geo, rustM(col), 0, q * off - 0.025, 0); m.rotation.x = -H; m.scale.x = len / 0.52; }
    for (const x of [-len / 2, len / 2]) { cyl(g, 0.1, 0.1, 0.14, dark, x, 0, 0, 24); if (out) { cyl(g, 0.05, 0.05, 0.42, dark, x, 0, 0, 16); ball(g, x, 0.22, 0, 0.078, 0.045, 0.078, pin); } }
  }
  const gear = (cx, r, teeth, arms) => {
    const s = new THREE.Shape(), m = teeth * 4;
    for (let i = 0; i <= m; i++) { const t = T2 * i / m, rr = i % 4 === 1 || i % 4 === 2 ? r + 0.3 : r - 0.02; const x = rr * cos(t), y = rr * sin(t); i ? s.lineTo(x, y) : s.moveTo(x, y); }
    for (let k = 0; k < arms; k++) { const a0 = T2 * k / arms + 0.2, a1 = T2 * (k + 1) / arms - 0.2, h = new THREE.Path(); h.absarc(0, 0, r - 0.3, a0, a1, false); h.absarc(0, 0, r * 0.36, a1 - 0.12, a0 + 0.12, true); s.holes.push(h); }
    const d = mesh(p, new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, curveSegments: 24 }), disc, cx, 0.165, 0); d.rotation.x = -H;
    cyl(p, r * 0.2, r * 0.2, 0.3, dark, cx, 0.22, 0, 32); ball(p, cx, 0.38, 0, r * 0.11, 0.06, r * 0.11, pin);
  };
  gear(c1, R1, 16, 5); gear(c2, R2, 10, 3);
  // 앞 톱니바퀴에 달린 크랭크와 페달
  { const g = grp(p, c1, 0.5, 0); g.rotation.y = -2.25; box(g, 1.55, 0.14, 0.2, rustM(0x6d4128, 0.5), 0.72, 0, 0, 0.06); cyl(g, 0.16, 0.16, 0.18, dark, 0, 0, 0, 24); cyl(g, 0.09, 0.09, 0.22, pin, 1.45, 0.04, 0, 20); box(g, 0.34, 0.2, 0.62, dark, 1.45, 0.02, 0.36, 0.05); }
  return { chain: [0.3, 0.45, -0.95] };
}

export function mgBurn(p) {
  M31.backdrop(p, -0.6, 1.24, -1.9, 6.7, 4.3);
  const tip = [0.1, 1.4, 0];
  M31.tongs(p, tip, [-1, 0.42, 0.1], { len: 3.2 });
  M31.ribbon(p, [[0.0, 1.44, 0], [0.45, 1.3, 0.02], [0.85, 1.32, 0.0], [1.25, 1.18, 0]], { w: 0.2, twist: 1.6 });
  tube(p, [[1.22, 1.18, 0], [1.5, 1.12, 0.01], [1.75, 0.98, 0]], 0.055, matte(0xf4f2ec, { roughness: 1 }), { n: 16 });
  M31.mgFlame(p, 1.28, 1.2, 0.05, 0.62);
  return { flame: [1.3, 1.25, 0.2], ribbon: [0.5, 1.35, 0.1], tongs: [-1.6, 2.1, 0] };
}

export function zincSection(p) {
  const fe = new THREE.MeshStandardMaterial({ color: 0x8a929c, roughness: 0.55, metalness: 0.65 }), zn = new THREE.MeshStandardMaterial({ color: 0xd4dbe2, roughness: 0.3, metalness: 0.72 });
  box(p, 5.4, 0.85, 2.2, fe, 0, 0.45, 0, 0.02);
  const ztop = (x0, x1) => { const g = grp(p); box(g, x1 - x0, 0.3, 2.2, zn, (x0 + x1) / 2, 1.03, 0, 0.015); };
  const sh = (x0, x1, dir) => { const s = new THREE.Shape(); if (dir > 0) { s.moveTo(x0, 0.88); s.lineTo(x1, 0.88); s.lineTo(x1 - 0.3, 1.18); s.lineTo(x0, 1.18); } else { s.moveTo(x0, 0.88); s.lineTo(x1, 0.88); s.lineTo(x1, 1.18); s.lineTo(x0 + 0.3, 1.18); } mesh(p, new THREE.ExtrudeGeometry(s, { depth: 2.2, bevelEnabled: false }), zn, 0, 0, -1.1); };
  sh(-2.7, -0.25, 1); sh(0.45, 2.7, -1);
  box(p, 5.4, 0.3, 2.2, zn, 0, -0.13, 0, 0.015);
  N(160, i => { const x = -2.6 + 5.2 * seed(i), y = 0.1 + 0.7 * seed(i + 3); ball(p, x, y, 1.105, 0.018, 0.014, 0.006, matte(seed(i + 6) > 0.5 ? 0x6a727c : 0xa8b0ba)); });
  N(90, i => { const x = -0.2 + 0.6 * seed(i), z = -1.05 + 2.1 * seed(i + 3); ball(p, x, 0.882, z, 0.03, 0.008, 0.03, matte(0x666e78)); });
  return { zinc: [-1.6, 1.2, 1.1], iron: [-1.6, 0.45, 1.12], scratch: [0.1, 0.95, 0.6] };
}

export function tubesColor(p, list, { level = 1.95 } = {}) {
  const xs = T22.rack(p, list.length, 1.15), at = {};
  list.forEach((c, i) => { const g = T22.testTube(p, xs[i], 0.2, 0, { color: c.c, opacity: c.o ?? 0.93, level }); at['t' + (i + 1)] = [xs[i], 1.1, 0.4];
    g.traverse(o => { if (!o.isMesh) return; const m = o.material; if ((c.o ?? 0.93) > 0.8 && m.color.getHex() === c.c) o.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(c.c).multiplyScalar(0.7), emissive: c.c, emissiveIntensity: 0.3, roughness: 0.9 }); else if (m.transparent && m.opacity < 0.3) o.material = new THREE.MeshBasicMaterial({ color: m.color, transparent: true, opacity: m.opacity * 0.7, depthWrite: false, side: m.side }); }); });
  return at;
}

export function phPaper(p) {
  const cols = [0xd8262a, 0xe8622a, 0xf0a02c, 0xf2cf2e, 0xb8cc34, 0x58a840, 0x2a9a7a, 0x2a78b8, 0x3a4aa8, 0x5a3a96];
  const paperM = matte(0xf1d46a, { roughness: 0.95 });
  const roll = grp(p, -2.3, 0, -0.3); roll.rotation.y = 0.3;
  cyl(roll, 0.72, 0.72, 0.34, paperM, 0, 0.2, 0, 56); cyl(roll, 0.82, 0.82, 0.06, matte(0x2f6f86), 0, 0.03, 0, 56);
  cyl(roll, 0.3, 0.3, 0.36, matte(0x2f6f86), 0, 0.2, 0, 40);
  N(6, i => torus(roll, 0.36 + 0.065 * i, 0.005, matte(0xc9a83c), 0, 0.372, 0).rotation.x = H);
  box(roll, 1.0, 0.012, 0.34, paperM, 0.85, 0.06, 0.55, 0.002);
  cols.forEach((c, i) => { const x = -0.75 + i * 0.37, g = grp(p, x, 0.03, 0.25 + 0.05 * sin(i * 2)); g.rotation.y = 0.04 * sin(i * 3.3); box(g, 0.24, 0.016, 1.7, paperM, 0, 0, 0, 0.004); box(g, 0.241, 0.018, 0.72, matte(c, { roughness: 0.8 }), 0, 0.001, -0.48, 0.004); box(g, 0.241, 0.0175, 0.12, matte(C(c).lerp(C(0xf1d46a), 0.55).getHex()), 0, 0.001, -0.07, 0.004); });
  return { roll: [-2.3, 0.5, -0.3], red: [-0.75, 0.1, -0.2], blue: [1.84, 0.1, -0.2] };
}

function eggShell(p, x, y, z, s, k, rot) {
  const g = grp(p, x, y, z); g.rotation.set(rot[0], rot[1], rot[2]); g.scale.setScalar(s);
  const edge = ph => 1.12 + 0.2 * (noise(cos(ph) * 2.6 + k, sin(ph) * 2.6) - 0.5) * 2 + 0.07 * (noise(cos(ph) * 9 + k, sin(ph) * 9) - 0.5) * 2;
  const make = (r, color, ro, dots) => B.sheet(g, 20, 96, (t, u) => { const ph = u * T2, th = t * edge(ph), px = sin(th) * cos(ph), py = cos(th), pz = sin(th) * sin(ph), cc = C(color); if (dots) cc.lerp(C(0x9a6a44), ss(0.68, 0.8, noise(px * 14 + pz * 9 + k, py * 14 - pz * 7))).multiplyScalar(0.94 + 0.12 * noise(px * 30, pz * 30 + py * 17)); return [r * px, r * py - 0.6, r * pz, cc]; }, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: ro }));
  make(1, 0xcf9a68, 0.62, true);
  make(0.93, 0xfbf6ec, 0.55, false);
  B.sheet(g, 1, 96, (t, u) => { const ph = u * T2, th = edge(ph), r = mix(0.93, 1, t); return [r * sin(th) * cos(ph), r * cos(th) - 0.6, r * sin(th) * sin(ph), C(0xf6ead8)]; }, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }));
  return g;
}

export function fizzBeaker(p, kind) {
  beaker(p, 0, 0, 0, { r: 1.15, h: 2.3 });
  ord(cyl(p, 1.1, 1.1, 1.45, liq(0xd6edf6, 0.24), 0, 0.77, 0, 64), 3);
  ord(torus(p, 1.09, 0.018, plain({ color: 0xffffff, opacity: 0.85 }), 0, 1.5, 0), 4).rotation.x = H;
  const bub = (x, y0, y1, z, r, n, s, from = null) => { N(n, i => { const a = i * 2.39996, t = seed(i + 17) ** 1.15, k = r * sqrt(seed(i + 1.3)) * (from ? 0.25 + 0.75 * t : 1), q = s * (0.35 + seed(i + 9) ** 2), o = from ? from[i % from.length] : [x, y0, z], y = mix(o[1], y1, t), bx = o[0] + k * cos(a), bz = o[2] + k * sin(a); ord(ball(p, bx, y, bz, q, q, q, glassM(0xf4fcff, 0.6)), 5); if (q > 0.022) ord(torus(p, q * 0.94, q * 0.09, plain({ color: 0x6fa8c4, opacity: 0.75 }), bx, y, bz), 6); ord(ball(p, bx - q * 0.3, y + q * 0.35, bz + q * 0.9, q * 0.22, q * 0.22, q * 0.12, plain({ color: 0xffffff })), 7); }); };
  if (kind === 'mg') {
    M31.ribbon(p, [[-0.7, 0.14, 0.25], [-0.3, 0.3, -0.1], [0.15, 0.13, 0.15], [0.62, 0.34, -0.05]], { w: 0.2, twist: 2.4, side: [0, 1, 0.3] });
    bub(0, 0.3, 1.46, 0, 0.42, 190, 0.036, [[-0.62, 0.22, 0.22], [-0.32, 0.34, -0.08], [-0.05, 0.24, 0.05], [0.2, 0.2, 0.15], [0.55, 0.38, -0.04]]);
    N(46, i => { const a = -0.5 + 3.9 * seed(i + 2), k = 1.04 - 0.34 * seed(i + 11) ** 2, q = 0.022 + 0.026 * seed(i + 6), x = k * cos(a), z = -k * sin(a) * (i % 3 ? 1 : -1); ord(ball(p, x, 1.51, z, q, q * 0.8, q, glassM(0xf4fcff, 0.65)), 7); ord(torus(p, q, q * 0.14, plain({ color: 0x4f8fac, opacity: 0.8 }), x, 1.508, z), 8).rotation.x = H; });
    return { mg: [0.6, 0.35, 0], bubbles: [-0.2, 1.1, 0.5] };
  }
  eggShell(p, -0.46, 0.5, 0.05, 0.52, 2, [2.55, 0.4, 0.3]);
  eggShell(p, 0.48, 0.16, -0.12, 0.5, 5, [0.25, 1.1, -0.28]);
  eggShell(p, 0.08, 0.36, 0.55, 0.36, 8, [2.2, 0.2, -0.5]);
  bub(0, 0.45, 1.46, 0.1, 0.34, 150, 0.033, [[-0.62, 0.62, 0.3], [-0.3, 0.7, 0.1], [0.45, 0.42, 0.25], [0.66, 0.34, -0.05], [0.08, 0.55, 0.72]]);
  return { shell: [-0.45, 0.45, 0.4], bubbles: [0.2, 1.15, 0.5] };
}

export function dropperBeaker(p) {
  beaker(p, 0, 0, 0, { r: 1.05, h: 1.9 });
  ord(cyl(p, 1.0, 1.0, 0.95, liq(0xf7dc16, 0.72), 0, 0.52, 0, 64), 3);
  ord(torus(p, 0.99, 0.02, plain({ color: 0xfff6a0, opacity: 0.95 }), 0, 1.0, 0), 4).rotation.x = H;
  const g = grp(p, -0.44, 0.62, 0.1); g.rotation.z = -0.25;
  ord(lathe(g, [[0.03, 2.05], [0.085, 2.3], [0.11, 3.3], [0.13, 3.34]], glassM(0xdcecf2, 0.45), 0, 0, 0, 24), 7);
  cyl(g, 0.048, 0.03, 0.75, liq(0xe6f4fa, 0.6), 0, 2.45, 0, 16);
  lathe(g, [[0.13, 3.34], [0.16, 3.4], [0.13, 3.52], [0.21, 3.75], [0.2, 4.0], [0.11, 4.1], [0, 4.12]], matte(0x8a2f24, { roughness: 0.42 }), 0, 0, 0, 32);
  g.traverse(o => { if (o.isMesh) o.userData.noShadow = true; });
  const tip = new THREE.Vector3(0, 2.0, 0).applyEuler(g.rotation).add(g.position);
  ord(ball(p, tip.x, tip.y - 0.24, tip.z, 0.075, 0.105, 0.075, glassM(0xbfe4f4, 0.8)), 8);
  ord(ball(p, tip.x - 0.022, tip.y - 0.21, tip.z + 0.07, 0.018, 0.024, 0.012, plain({ color: 0xffffff })), 9);
  return { drop: [tip.x, tip.y - 0.24, 0.1], dropper: [0.35, 3.9, 0.1], solution: [-0.8, 0.6, 0.6] };
}

export function fooCup(p, x, z, { s = 1, color = 0xd6edf6, level = 0.55, thermo = false, frac = 0.45 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  const foam = matte(0xf8f8f4, { roughness: 0.96, side: THREE.DoubleSide });
  lathe(g, [[0, 0], [0.62, 0], [0.66, 0.05], [0.86, 1.7], [0.95, 1.73], [0.95, 1.83], [0.84, 1.84], [0.78, 1.74], [0.6, 0.12], [0, 0.12]], foam, 0, 0, 0, 56);
  cyl(g, mix(0.6, 0.78, level), 0.6, 0.02 + level * 1.55, liq(color, 0.55), 0, 0.13 + level * 0.77, 0, 48).userData.noShadow = true;
  if (thermo) { const t = grp(g, 0.14, 0.42, 0.05); t.rotation.z = -0.12; M22.thermometer(t, 0, 0, 0, { len: 2.9, frac, r: 0.085 }); }
  return g;
}

export function cylindersSet(p, gradCyl) {
  gradCyl(p, -2.5, { r: 0.45, v0: 0, v1: 50, level: 30, unit: 0.066, y0: 0.3, labels: 10, color: 0x9fd4ea });
  gradCyl(p, -0.9, { r: 0.45, v0: 0, v1: 50, level: 20, unit: 0.066, y0: 0.3, labels: 10, color: 0x9fd4ea });
  fooCup(p, 1.35, 0.1, { s: 1.15, thermo: true, frac: 0.66, level: 0.5 });
  return { cylA: [-2.5, 2.4, 0.5], cylB: [-0.9, 1.7, 0.5], cup: [1.35, 1.7, 1.0], thermometer: [1.75, 3.6, 0.2] };
}

export function heatBox(p) {
  const out = matte(0xf2efe6, { roughness: 0.5, side: THREE.DoubleSide }), al = metal(0xd4d9de, { roughness: 0.3, metalness: 0.75, side: THREE.DoubleSide });
  const wallBox = (g, w, d, h, t, m) => { box(g, w, t, d, m, 0, t / 2, 0, 0.02); for (const q of [-1, 1]) { box(g, t, h, d, m, q * (w / 2 - t / 2), h / 2, 0, 0.03); box(g, w, h, t, m, 0, h / 2, q * (d / 2 - t / 2), 0.03); } };
  const g = grp(p, 0, 0, 0.1);
  box(g, 4.2, 0.14, 2.8, out, 0, 0.07, 0, 0.04);
  for (const q of [-1, 1]) box(g, 0.14, 1.35, 2.8, out, q * 2.03, 0.68, 0, 0.05);
  box(g, 4.2, 1.35, 0.14, out, 0, 0.68, -1.33, 0.05);
  ord(box(g, 4.0, 1.3, 0.05, glassM(0xffffff, 0.13), 0, 0.67, 1.36, 0.01), 9);
  box(g, 4.2, 0.09, 0.14, out, 0, 1.36, 1.33, 0.03);
  ord(box(g, 3.9, 0.3, 2.45, liq(0xbfe4f2, 0.36), 0, 0.29, 0, 0.02), 3);
  N(420, i => { const x = -1.9 + 3.8 * seed(i), z = -1.2 + 2.4 * seed(i + 7); rock(g, x, 0.2 + 0.2 * seed(i + 3) ** 2, z, 0.075 + 0.05 * seed(i + 11), 0xf4f1e8, i); });
  const tray = grp(g, 0, 0.62, 0);
  wallBox(tray, 3.45, 2.05, 0.85, 0.07, al);
  N(600, i => { const x = -1.55 + 1.55 * seed(i), z = -0.9 + 1.8 * seed(i + 5), h = 0.45 + 0.2 * sin(PI * cl((x + 1.55) / 1.55)) * sin(PI * cl((z + 0.9) / 1.8)); const m = ball(tray, x, h - 0.08 * seed(i + 2), z, 0.085, 0.05, 0.055, matte(0xfbfaf2, { roughness: 0.6 })); m.rotation.y = seed(i + 8) * PI; });
  box(tray, 1.5, 0.3, 1.8, matte(0xf4f2e6), -0.78, 0.28, 0, 0.1);
  box(tray, 0.07, 0.7, 1.9, al, 0.14, 0.4, 0, 0.01);
  N(44, i => { const x = 0.35 + 1.2 * seed(i), z = -0.85 + 0.8 * seed(i + 5); rock(tray, x, 0.42 + 0.2 * seed(i + 9), z, 0.16, [0x8a4a24, 0xa8602c, 0x6f3a1e][i % 3], i, { roughness: 0.4 }); });
  N(30, i => { const x = 0.35 + 1.2 * seed(i + 60), z = 0.1 + 0.75 * seed(i + 65); const m = box(tray, 0.13, 0.13, 0.13, matte([0xe8802a, 0x4f9a3a, 0xf2c83a][i % 3]), x, 0.42 + 0.18 * seed(i), z, 0.03); m.rotation.set(seed(i), seed(i + 1) * 3, seed(i + 2)); });
  const lid = grp(p, 0, 1.38, -1.34); lid.rotation.x = -1.92;
  box(lid, 4.24, 0.16, 2.84, out, 0, 0.0, 1.42, 0.06);
  box(lid, 3.7, 0.06, 2.3, matte(0xe4e0d4), 0, -0.09, 1.42, 0.03);
  cyl(lid, 0.3, 0.3, 0.14, matte(0xc94a34), 1.35, 0.12, 2.1); N(5, i => cyl(lid, 0.03, 0.03, 0.02, matte(0x3a1a14), 1.35 + 0.15 * cos(i * T2 / 5), 0.2, 2.1 + 0.15 * sin(i * T2 / 5)));
  cyl(lid, 0.26, 0.26, 0.05, matte(0xc94a34, { roughness: 0.4 }), 1.35, -0.125, 2.1, 40); N(5, i => cyl(lid, 0.035, 0.035, 0.02, matte(0x3a1a14), 1.35 + 0.13 * cos(i * T2 / 5), -0.158, 2.1 + 0.13 * sin(i * T2 / 5)));
  for (const [x, o] of [[-1.3, 0], [0.9, 2]]) N(3, i => ord(tube(p, N(14, k => [x + 0.35 * i - 0.3 + 0.09 * sin(k * 0.8 + i * 2 + o), 1.75 + k * 0.11, 0.1]), 0.028, plain({ color: 0xbfd2dc, opacity: 0.55 }), { n: 30 }), 10));
  return { lime: [-1.7, 0.3, 1.45], water: [1.7, 0.3, 1.45], food: [-0.8, 1.4, 0.1], tray: [1.74, 1.45, 0.5], vent: [1.35, 3.4, -1.9], lid: [-1.8, 3.2, -1.9], steam: [-1.3, 2.7, 0.1] };
}

export function heaterTest(p) {
  const foam = matte(0xf7f7f3, { roughness: 0.98 });
  box(p, 4.0, 0.24, 2.9, foam, 0, 0.12, 0, 0.05);
  for (const q of [-1, 1]) box(p, 0.26, 1.35, 2.9, foam, q * 1.87, 0.8, 0, 0.06);
  box(p, 4.0, 1.35, 0.26, foam, 0, 0.8, -1.32, 0.06);
  box(p, 4.0, 0.34, 0.26, foam, 0, 0.29, 1.32, 0.06);
  N(700, i => { const f = i % 3, x = f === 0 ? -1.95 + 3.9 * seed(i) : f === 1 ? -2.005 + 4.01 * (i % 2) : -1.95 + 3.9 * seed(i + 2), y = 0.15 + (f === 1 ? 0.7 : 0.28) * seed(i + 5); ball(p, f === 1 ? x : x, y, f === 1 ? -1.3 + 2.6 * seed(i + 8) : 1.452, f === 1 ? 0.006 : 0.028, 0.024, f === 1 ? 0.028 : 0.006, matte(0xe2e2dc)); });
  const bag = vc({ roughness: 0.92 });
  B.sheet(p, 60, 50, (t, u) => { const x = (t - 0.5) * 2.9, z = (u - 0.5) * 2.0, b = sin(PI * t) ** 0.4 * sin(PI * u) ** 0.4; const edge = min(min(t, 1 - t) * 2.9, min(u, 1 - u) * 2.0); return [x, 0.27 + 0.34 * b + 0.09 * fbm(x * 5, z * 5) * b, z + 0.12, C(0xe6d2a2).lerp(C(0xa88c5c), edge < 0.11 ? 1 : 0).lerp(C(0x9c8458), edge > 0.11 && edge < 0.19 && sin((x + z) * 60) > 0.2 ? 0.8 : 0).multiplyScalar(0.9 + 0.18 * noise(x * 14, z * 14))]; }, bag);
  const al = metal(0xbcc4cc, { roughness: 0.44, metalness: 0.75, side: THREE.DoubleSide });
  const d = grp(p, 0, 0.66, 0); d.scale.setScalar(0.89);
  lathe(d, [[0, 0], [0.95, 0], [1.02, 0.05], [1.22, 0.55], [1.3, 0.57], [1.3, 0.62], [1.2, 0.62], [0.97, 0.1], [0, 0.07]], al, 0, 0, 0, 64);
  ord(cyl(d, 1.1, 0.99, 0.34, liq(0xbfe4f4, 0.5), 0, 0.27, 0, 64), 3);
  const t = grp(p, 0.5, 0.92, 0.1); t.rotation.z = -0.28; M22.thermometer(t, 0, 0, 0, { len: 2.8, frac: 0.55, r: 0.09 });
  return { box: [-1.9, 1.4, 1.3], bag: [-1.25, 0.75, 0.8], dish: [-1.2, 1.2, 0], water: [-0.4, 1.0, 0.6], thermometer: [1.4, 3.6, 0.1] };
}

export function icePack(p) {
  const g = grp(p, 0, 0, 0); g.rotation.y = -0.25;
  const puff = (t, u) => sin(PI * cl(t * 1.1 - 0.05)) ** 0.5 * sin(PI * cl(u * 1.1 - 0.05)) ** 0.5;
  const skin = new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.22, clearcoat: 0.9 });
  for (const s of [1, -1]) B.sheet(g, 120, 90, (t, u) => { const x = (t - 0.5) * 3.2, z = (u - 0.5) * 2.3, b = puff(t, u); const edge = min(min(t, 1 - t) * 3.2, min(u, 1 - u) * 2.3); const frost = ss(0.55, 0.75, noise(x * 3.5, z * 3.5)); return [x, 0.4 + s * (0.34 * b + 0.04 * fbm(x * 3, z * 3) * b), z, C(edge < 0.16 ? 0xdfeaf2 : 0x2f8fd0).lerp(C(0xeaf6fc), edge < 0.16 ? 0 : frost * 0.6)]; }, skin);
  N(130, i => { const t = 0.08 + 0.84 * seed(i), u = 0.08 + 0.84 * seed(i + 5), x = (t - 0.5) * 3.2, z = (u - 0.5) * 2.3, q = 0.012 + 0.034 * seed(i + 9) ** 2, y = 0.4 + 0.34 * puff(t, u) + 0.04 * fbm(x * 3, z * 3) * puff(t, u); ord(ball(g, x, y + q * 0.4, z, q, q * 0.65, q, glassM(0xbfe2fa, 0.42)), 4); ord(ball(g, x - q * 0.3, y + q * 0.9, z + q * 0.3, q * 0.25, q * 0.18, q * 0.25, plain({ color: 0xffffff })), 5); });
  return { pack: [0, 0.8, 0], frost: [0.9, 0.75, 0.5] };
}

export function flame(p, x, y, z, s = 1, sd = 1) {
  const g = grp(p, x, y, z);
  for (const [h, r, c0, c1, o, k] of [[1.0, 0.3, 0xe8401a, 0xff9a20, 0.72, 5], [0.72, 0.21, 0xff8a10, 0xffd030, 0.88, 6], [0.44, 0.12, 0xffd83a, 0xfffbe0, 0.96, 7]]) {
    const m = plain({ vertexColors: true, opacity: o });
    ord(B.sheet(g, 36, 32, (t, u) => { const a = u * T2, rr = r * s * sin(PI * min(1, t * 0.78 + 0.2)) ** 0.9 * (1 - t ** 3) * (1 + 0.16 * sin(a * 3 + t * 7 + sd)), bend = 0.12 * s * sin(t * 4 + sd) * t; return [rr * cos(a) + bend, h * s * t, rr * sin(a) * 0.7, C(c0).lerp(C(c1), 1 - t)]; }, m), k);
  }
  return g;
}

export function campfire(p) {
  const bark = 0x5a3a24;
  N(11, i => { const a = i / 11 * T2; const st = rock(p, 1.65 * cos(a), 0.14, 1.2 * sin(a), 0.33 + 0.07 * seed(i), [0x8d8780, 0x77716a, 0x9a948a][i % 3], i * 7); st.rotation.set(0.2 * sin(i), i * 2.3, 0.2 * cos(i)); st.scale.set(1.14, 0.76, 1); });
  N(7, i => { const a = i / 7 * T2 + 0.3, R = 1.25; const p0 = [R * cos(a), 0.14, R * 0.8 * sin(a)], p1 = [-0.12 * cos(a), 1.35, -0.1 * sin(a)];
    B.taperTube(p, [p0, [mix(p0[0], p1[0], 0.5), mix(p0[1], p1[1], 0.5), mix(p0[2], p1[2], 0.5)], p1], [0.17, 0.15, 0.11], bark, { n: 30, m: 14, colorAt: (t, u) => C(bark).lerp(C(0x1a120c), ss(0.45, 0.8, t)).lerp(C(0xff6a10), ss(0.66, 0.8, noise(t * 14, u * 18 + i)) * ss(0.3, 0.55, t)).multiplyScalar(0.8 + 0.4 * noise(u * 34, t * 3)) });
    const end = ball(p, p0[0] * 1.02, p0[1], p0[2] * 1.02, 0.14, 0.14, 0.14, matte(0xc9a26c)); torus(p, 0.09, 0.012, matte(0x8a6438), p0[0] * 1.13, p0[1], p0[2] * 1.13).rotation.y = -a + H; });
  N(40, i => rock(p, (seed(i) - 0.5) * 1.7, 0.08, (seed(i + 3) - 0.5) * 1.2, 0.09, i % 3 ? 0x2a1c14 : 0xc9481a, i, i % 3 ? {} : { emissive: 0xff5a00, emissiveIntensity: 0.8 }));
  flame(p, 0, 0.3, 0.05, 2.4, 1); flame(p, -0.5, 0.25, 0.3, 1.45, 3); flame(p, 0.52, 0.25, 0.2, 1.6, 5); flame(p, 0.12, 0.2, 0.55, 1.1, 7);
  N(26, i => ord(ball(p, (seed(i) - 0.5) * 1.6, 1.7 + 1.9 * seed(i + 5), (seed(i + 9) - 0.5) * 0.8, 0.022, 0.03, 0.022, plain({ color: i % 2 ? 0xffb030 : 0xff7010 })), 8));
  return { fire: [0, 1.8, 0.4], wood: [1.1, 0.4, 0.9] };
}

export function candle(p) {
  lathe(p, [[0, 0], [1.0, 0], [1.12, 0.1], [1.05, 0.18], [0.85, 0.12], [0, 0.12]], metal(0xc9a24a, { roughness: 0.32 }), 0, 0, 0, 56);
  const wax = new THREE.MeshPhysicalMaterial({ color: 0xf6ecd2, roughness: 0.42, clearcoat: 0.3 });
  lathe(p, [[0, 0.12], [0.44, 0.12], [0.47, 0.18], [0.47, 1.9], [0.44, 1.98], [0.34, 1.95], [0.18, 1.89], [0, 1.88]], wax, 0, 0, 0, 56);
  for (const [a, h] of [[0.4, 0.7], [1.4, 0.35], [2.6, 0.5]]) { tube(p, [[0.45 * sin(a), 1.95, 0.45 * cos(a)], [0.49 * sin(a), 1.95 - h * 0.5, 0.49 * cos(a)], [0.48 * sin(a), 1.95 - h, 0.48 * cos(a)]], 0.05, wax, { n: 20 }); ball(p, 0.48 * sin(a), 1.95 - h, 0.48 * cos(a), 0.07, 0.09, 0.07, wax); }
  tube(p, [[0, 1.88, 0], [0.01, 2.05, 0], [0.06, 2.14, 0]], 0.022, matte(0x1a1410), { n: 12 });
  const fl = flame(p, 0.02, 2.05, 0, 0.95, 0.3);
  ord(ball(p, 0.02, 2.1, 0, 0.07, 0.1, 0.07, plain({ color: 0x4a7aff, opacity: 0.7 })), 8);
  return { flame: [0, 2.6, 0.2], wax: [0.47, 1.0, 0.2] };
}

export function iceMelt(p) {
  lathe(p, [[0, 0.02], [1.7, 0.02], [1.95, 0.16], [1.9, 0.19], [1.66, 0.08], [0, 0.08]], matte(0x3f5a6e, { roughness: 0.22 }), 0, 0, 0, 72);
  torus(p, 1.92, 0.035, matte(0xdfe8ee, { roughness: 0.2 }), 0, 0.18, 0).rotation.x = H;
  ord(cyl(p, 1.55, 1.55, 0.02, liq(0x9fd4ea, 0.34), 0, 0.095, 0, 72), 2);
  const ic = new THREE.MeshPhysicalMaterial({ color: 0xe4f6ff, roughness: 0.08, transparent: true, opacity: 0.58, clearcoat: 1, depthWrite: false }); ic.userData.plain = true;
  const inner = glassM(0xffffff, 0.35);
  [[-0.5, 0.52, 0.1, 0.85, 0.3], [0.52, 0.45, -0.25, 0.72, -0.5], [0.35, 0.34, 0.72, 0.52, 0.9]].forEach(([x, y, z, s, ry]) => { const g = grp(p, x, y, z); g.rotation.set(0.06, ry, -0.05); ord(box(g, s, s * 0.85, s, ic, 0, 0, 0, 0.16 * s), 4); ord(box(g, s * 0.5, s * 0.4, s * 0.5, inner, 0.03, 0, 0, 0.18 * s), 3); N(5, k => ord(ball(g, (seed(k + x) - 0.5) * s * 0.6, (seed(k + 3 + x) - 0.5) * s * 0.5, s * 0.5, 0.02, 0.02, 0.01, plain({ color: 0xffffff })), 6)); });
  [[1.15, 0.45], [-1.2, -0.5], [-0.25, 1.05]].forEach(([x, z]) => { ord(ball(p, x, 0.12, z, 0.14, 0.07, 0.11, glassM(0xbfe8f8, 0.8)), 5); ord(ball(p, x - 0.04, 0.18, z + 0.05, 0.035, 0.02, 0.025, plain({ color: 0xffffff })), 6); });
  return { ice: [-0.5, 1.0, 0.1], water: [1.3, 0.12, 0.6] };
}

export function sweatArm(p) {
  const skin = 0xeab48c;
  const col = (t, u) => C(skin).lerp(C(0xd8906c), ss(0.6, 0.85, noise(u * 9, t * 7)) * 0.32).multiplyScalar(0.97 + 0.06 * noise(u * 40, t * 30));
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.46, clearcoat: 0.22 });
  const sm = matte(skin, { roughness: 0.46 });
  const path = [[-2.75, 0.9, 0], [-1.9, 0.76, 0], [-0.95, 0.52, 0], [-0.1, 0.34, 0], [0.45, 0.4, 0], [0.82, 0.66, 0.01], [1.0, 1.07, 0.01], [1.09, 1.62, 0.01], [1.15, 2.4, 0]];
  const rad = [0.54, 0.56, 0.65, 0.52, 0.43, 0.49, 0.47, 0.33, 0.23];
  B.taperTube(p, path, rad, skin, { n: 160, m: 56, flat: 0.9, mat: m, colorAt: col });
  const fist = grp(p, 1.16, 2.62, 0);
  ball(fist, -0.01, 0.01, -0.02, 0.32, 0.38, 0.28, sm);
  const finger = (pts, r) => { B.taperTube(fist, pts, r, skin, { n: 28, m: 20, mat: m, colorAt: col }); ball(fist, ...pts[pts.length - 1], r[r.length - 1], r[r.length - 1], r[r.length - 1], sm); ball(fist, ...pts[0], r[0], r[0], r[0], sm); };
  N(4, i => { const y = 0.24 - 0.15 * i, k = i === 3 ? 0.86 : 1; finger([[0.17, y - 0.04, 0.14], [-0.03, y, 0.23], [-0.2 * k, y + 0.01, 0.19], [-0.25 * k, y - 0.03, 0.04]], [0.082 * k, 0.084 * k, 0.08 * k, 0.07 * k]); });
  finger([[0.2, -0.24, 0.14], [0.08, -0.1, 0.31], [-0.06, 0.05, 0.37], [-0.17, 0.12, 0.34]], [0.14, 0.115, 0.095, 0.078]);
  ball(fist, -0.175, 0.135, 0.405, 0.05, 0.062, 0.012, matte(0xf2c6ae, { roughness: 0.25 }));
  const band = cyl(p, 0.262, 0.272, 0.27, matte(0x2f6fb0, { roughness: 0.95 }), 1.14, 2.19, 0.005, 48); band.rotation.z = -0.085;
  B.taperTube(p, [[-3.15, 0.99, 0], [-2.55, 0.875, 0], [-2.1, 0.79, 0]], [0.66, 0.63, 0.6], 0x2f7a56, { n: 24, m: 48 });
  torus(p, 0.585, 0.045, matte(0x23603f), -2.1, 0.79, 0).rotation.y = H;
  const cv = new THREE.CatmullRomCurve3(path.map(V)), radAt = t => { const k = t * (rad.length - 1), a = min(rad.length - 2, floor(k)), q = k - a; return mix(rad[a], rad[a + 1], q * q * (3 - 2 * q)); };
  const water = glassM(0x9ed6f4, 0.62), shine = plain({ color: 0xffffff, opacity: 0.95 });
  const drop = (t, side, s) => { const c = cv.getPointAt(t), tg = cv.getTangentAt(t), r = radAt(t), nx = -tg.y, ny = tg.x, x = c.x + nx * r * side, y = c.y + ny * r * side, z = c.z + r * 0.9 * sqrt(max(0, 1 - side * side)) + s * 0.16; const g = grp(p, x, y, z); ord(ball(g, 0, 0, 0, s * 0.72, s, s * 0.42, water), 5); ord(ball(g, 0, s * 0.72, -s * 0.06, s * 0.36, s * 0.62, s * 0.22, water), 5); ord(ball(g, -s * 0.24, s * 0.12, s * 0.4, s * 0.17, s * 0.27, s * 0.07, shine), 6); ord(torus(g, s * 0.8, s * 0.07, plain({ color: 0xb06a48, opacity: 0.4 }), s * 0.05, -s * 0.14, -s * 0.2), 4).scale.set(0.82, 1.1, 1); };
  [[0.21, 0.45, 0.082], [0.27, -0.2, 0.094], [0.34, 0.2, 0.066], [0.43, -0.45, 0.075], [0.49, 0.3, 0.085], [0.58, 0.05, 0.062], [0.68, -0.3, 0.082], [0.76, 0.25, 0.07], [0.84, -0.15, 0.058], [0.38, 0.62, 0.05], [0.63, 0.4, 0.048]].forEach(([t, side, sz]) => drop(t, side, sz));
  const dr = (x, y, z, s) => { ord(ball(p, x, y, z, s * 0.8, s, s * 0.7, water), 5); ord(ball(p, x, y + s * 0.95, z, s * 0.32, s * 0.75, s * 0.3, water), 5); ord(ball(p, x - s * 0.25, y + s * 0.2, z + s * 0.65, s * 0.18, s * 0.26, s * 0.08, shine), 6); };
  dr(-0.72, -0.3, 0.3, 0.085);
  dr(0.12, -0.52, 0.3, 0.07);
  return { sweat: [-0.45, 0.4, 0.6], arm: [-1.3, 1.2, 0.3], hand: [1.16, 2.9, 0.3] };
}

export function leafSun(p) {
  G.sky(p, [[0, '#8cc4ee'], [1, '#e4f2ee']]);
  const sun = grp(p, -2.75, 3.75, -3);
  for (const [r, o, c, k] of [[1.35, 0.14, 0xffe890, 1], [0.95, 0.3, 0xffe070, 2], [0.62, 1, 0xffd22c, 3]]) ord(mesh(sun, new THREE.CircleGeometry(r, 64), plain({ color: c, opacity: o })), k);
  for (let i = 0; i < 4; i++) { const g = grp(p, -2.3 + 0.55 * i, 3.45 - 0.14 * i, -1.2); g.rotation.z = -0.78; ord(mesh(g, new THREE.PlaneGeometry(0.17, 2.9), plain({ color: 0xfff2a8, opacity: 0.34 })), 3).position.y = -1.3; }
  const twig = 0x7a5a38;
  B.taperTube(p, [[3.9, 0.2, -0.3], [2.6, 0.75, -0.1], [1.7, 1.15, 0], [0.9, 1.3, 0]], [0.2, 0.14, 0.1, 0.06], twig, { n: 40 });
  const leafAt = (ox, oy, oz, L, ang, tilt, sh = 1) => {
    const g = grp(p, ox, oy, oz); g.rotation.z = ang; g.rotation.x = tilt;
    const m = vc({ roughness: 0.48 });
    B.sheet(g, 130, 90, (t, u) => {
      const v = u * 2 - 1, w = 0.42 * L * sin(PI * t ** 0.78) ** 0.85 * (1 + 0.025 * sin(t * 60)), y = v * w, x = t * L;
      const mid = exp(-((v / 0.03) ** 2)), side = exp(-(((((t - 0.42 * abs(v)) * 8) % 1 - 0.5) / 0.055) ** 2)) * (abs(v) < 0.9 ? 1 : 0) * (1 - 0.5 * abs(v));
      const fine = ss(0.62, 0.75, noise(x * 17, y * 17));
      return [x, y, 0.13 * L * abs(v) ** 1.6 - 0.09 * L * t * t + 0.02 * sin(x * 9) * abs(v), C(0x3f8a2e).lerp(C(0x67ac3a), noise(t * 5, u * 6)).lerp(C(0xc4dc7a), min(1, mid + side * 0.75)).multiplyScalar((0.94 + 0.1 * fine) * sh)];
    }, m);
    tube(g, [[-0.33, -0.01, -0.02], [0, 0, 0.01], [L * 0.5, 0, -0.012 * L], [L * 0.93, 0, -0.075 * L]], 0.022 * L / 2, matte(0xb4cc6a), { n: 40 });
  };
  leafAt(0.95, 1.3, 0.05, 3.4, PI - 0.24, -0.42);
  leafAt(1.86, 1.45, -0.14, 2.0, 1.15, -0.3, 0.9);
  leafAt(2.72, 0.52, -0.18, 1.9, -1.0, -0.4, 0.85);
  return { leaf: [-1.0, 1.6, 0.6], sun: [-2.75, 3.75, -3], vein: [0.0, 1.5, 0.3] };
}

export function typhoon(p) {
  const sea = E.tex(1024, 1024, g => { g.fillStyle = '#1d5a8a'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${40 + 60 * seed(i)},${120 + 60 * seed(i + 1)},190,0.16)`; g.beginPath(); g.ellipse(1024 * seed(i * 3), 1024 * seed(i * 5), 6 + 22 * seed(i + 7), 3 + 7 * seed(i + 9), seed(i) * 3, 0, T2); g.fill(); } });
  mesh(p, new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: sea, roughness: 0.7 }), 0, 0, 0).rotation.x = -H;
  const land = E.tex(512, 512, g => { g.clearRect(0, 0, 512, 512); g.fillStyle = '#5f8a4a'; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * T2, r = 190 * (1 + 0.5 * fbm(cos(a) * 2 + 3, sin(a) * 2)); g[i ? 'lineTo' : 'moveTo'](256 + r * cos(a), 256 + r * sin(a)); } g.fill(); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${150 * seed(i)},${90 + 80 * seed(i + 1)},60,0.35)`; g.globalCompositeOperation = 'source-atop'; g.beginPath(); g.arc(512 * seed(i * 3), 512 * seed(i * 5), 8 + 16 * seed(i + 7), 0, T2); g.fill(); } });
  const lm = mesh(p, new THREE.PlaneGeometry(5, 5), new THREE.MeshStandardMaterial({ map: land, transparent: true, roughness: 0.9 }), -5.0, 0.012, -4.0); lm.rotation.x = -H;
  const size = 1400, cv = document.createElement('canvas'); cv.width = cv.height = size; const g = cv.getContext('2d'), im = g.createImageData(size, size), hgt = new Float32Array(size * size);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const X = (i / size - 0.5) * 9, Y = (0.5 - j / size) * 9, r = hypot(X, Y), th = atan2(Y, X), o = (j * size + i) * 4;
    const wob = fbm(X * 1.3, Y * 1.3), s = th + 1.65 * Math.log(r + 0.12) + 1.0 * wob;
    const arm = 0.5 + 0.5 * cos(s * 3), tex1 = fbm(cos(s) * r * 2.6 + 5, sin(s) * r * 2.6), tex2 = fbm(r * 7 + 2 * wob, s * 3.4);
    let a = ss(2.1, 0.75, r) + ss(0.3, 0.85, arm + tex1 * 0.7) * ss(4.1, 1.4, r);
    a += 0.55 * tex1 + 0.42 * tex2 * ss(0.7, 2.2, r);
    a = cl(a) * ss(0.16, 0.42, r + 0.05 * wob) * ss(4.4, 3.2, r + 0.6 * wob);
    const wall = exp(-(((r - 0.55) / 0.28) ** 2));
    const sh = cl(0.84 + 0.13 * arm + 0.14 * tex2 + 0.14 * wall + 0.08 * tex1 - 0.2 * exp(-(((r - 0.3) / 0.12) ** 2)));
    im.data[o] = 255 * min(1, sh); im.data[o + 1] = 255 * min(1, sh * 1.005); im.data[o + 2] = 255 * min(1, sh * 1.03 + 0.02); im.data[o + 3] = 255 * a;
    hgt[j * size + i] = a * (0.25 + 0.75 * exp(-(((r - 0.7) / 1.1) ** 2)) + 0.1 * arm);
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const geo = new THREE.PlaneGeometry(9, 9, 300, 300); geo.rotateX(-H); const at = geo.attributes.position;
  for (let i = 0; i < at.count; i++) { const u = at.getX(i) / 9 + 0.5, v = at.getZ(i) / 9 + 0.5, k = min(size - 1, max(0, floor(v * size))) * size + min(size - 1, max(0, floor(u * size))); at.setY(i, 0.04 + 0.8 * hgt[k]); }
  geo.computeVertexNormals();
  const cm = mesh(p, geo, new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.95, depthWrite: false, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.12 })); cm.renderOrder = 4;
  return { eye: [0, 0.4, 0], wall: [0.55, 0.9, 0], band: [2.4, 0.4, 1.4], sea: [3.8, 0.02, -2.8], land: [-4.3, 0.05, -3.2] };
}

export function frostFlask(p) {
  box(p, 4.4, 0.26, 2.8, matte(0xd9a766, { roughness: 0.62 }), 0, 0.13, 0, 0.05);
  N(14, i => box(p, 4.3, 0.004, 0.012, matte(0xb98a4e), 0, 0.262, -1.3 + i * 0.2 + 0.05 * sin(i * 3), 0.001));
  const edge = a => 1.72 * (1 + 0.3 * fbm(cos(a) * 2.2, sin(a) * 2.2));
  const ice = new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.86, roughness: 0.06, clearcoat: 1 });
  B.sheet(p, 26, 160, (t, u) => { const a = u * T2, r = edge(a) * t; const h = 0.268 + 0.07 * (1 - t ** 10) + 0.012 * fbm(r * cos(a) * 5, r * sin(a) * 5); return [r * cos(a), h, r * sin(a) * 0.72, C(0xaedcf4).lerp(C(0xeefaff), ss(0.5, 0.78, noise(r * cos(a) * 4 + 3, r * sin(a) * 4))).lerp(C(0x86c4e8), ss(0.9, 1, t))]; }, ice);
  tube(p, N(121, i => { const a = i / 120 * T2, r = edge(a) * 0.985; return [r * cos(a), 0.292, r * sin(a) * 0.72]; }), 0.022, plain({ color: 0xffffff, opacity: 0.9 }), { n: 240 });
  const fl = M31.erlen(p, 0, 0.34, 0, { level: 0 });
  N(1100, i => { const a = seed(i) * T2, q = sqrt(seed(i + 3)), y = 0.1 + 0.62 * (1 - q * q) * seed(i + 7) ** 0.3, r = 1.12 * q; ball(fl, r * cos(a), y, r * sin(a), 0.055, 0.042, 0.055, matte(i % 5 ? 0xf6f6f2 : 0xdfe8ee, { roughness: 0.9 })); });
  const frost = matte(0xf4fcff, { roughness: 0.25, emissive: 0x8ab4c8, emissiveIntensity: 0.3, transparent: true, opacity: 0.9 });
  const crystal = (parent, x, y, z, s, i) => { const m = mesh(parent, new THREE.OctahedronGeometry(s, 0), frost, x, y, z); m.rotation.set(i, i * 2, i * 3); m.userData.noShadow = true; return m; };
  N(260, i => { const a = seed(i + 40) * T2, q = 1.37 + 0.16 * seed(i + 41) ** 2; crystal(p, q * cos(a), 0.35, q * sin(a), 0.018 + 0.024 * seed(i + 2), i); });
  N(420, i => { const a = seed(i + 90) * T2, y = 0.05 + 0.42 * seed(i + 91) ** 2, r = M31.flR(y) + 0.012; crystal(fl, r * sin(a), y, r * cos(a), 0.012 + 0.016 * seed(i + 5) * (1 - y * 1.6), i); });
  const rod = cyl(p, 0.055, 0.055, 3.4, glassM(0xcfe6ee, 0.55), 0.35, 1.95, 0); rod.rotation.z = -0.3; ord(rod, 8);
  return { flask: [-1.0, 1.0, 0.6], powder: [0, 0.8, 1.0], ice: [1.5, 0.3, 0.6], board: [-2.0, 0.26, 1.2] };
}

export function kimchiBowl(p) {
  const bowl = new THREE.MeshPhysicalMaterial({ color: 0xf6f4ee, roughness: 0.14, clearcoat: 1, side: THREE.DoubleSide });
  const g = grp(p, -0.55, 0, 0);
  const dish = grp(g); dish.scale.set(1.0, 1, 0.9);
  lathe(dish, [[0, 0.03], [1.3, 0.02], [1.45, 0.1], [1.9, 0.22], [2.15, 0.46], [2.21, 0.5], [2.11, 0.52], [1.84, 0.31], [1.35, 0.19], [0, 0.17]], bowl, 0, 0, 0, 90);
  torus(dish, 2.02, 0.022, matte(0x2f5f8a), 0, 0.42, 0).rotation.x = H;
  torus(dish, 1.62, 0.012, matte(0x2f5f8a), 0, 0.232, 0).rotation.x = H;
  N(46, i => { const a = seed(i + 2) * T2, q = 0.55 + 0.75 * seed(i + 3), r = 0.02 + 0.07 * seed(i) ** 2; const s = ball(dish, q * cos(a) * 1.1, 0.19, q * sin(a) * 0.85, r, 0.012, r * 0.8, liq(0xc02a08, 0.8)); s.userData.noShadow = true; });
  const head = grp(g, 0.1, 0.2, -0.05); head.rotation.y = 0.62;
  const leafM = new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const X0 = -1.45;
  const leaf = (k, phi, span, R, L, lift) => {
    B.sheet(head, 170, 96, (t, u) => {
      const v = u * 2 - 1, ragged = 1 - 0.1 * v * v - 0.05 * abs(fbm(v * 5 + k, k * 3)) * 2;
      const tt = t * ragged, x = X0 + tt * L;
      const prof = (0.56 + 0.44 * sin(min(1, tt / 0.55) * H)) * (1 - 0.24 * ss(0.66, 1, tt));
      const open = 0.72 + 0.4 * ss(0.3, 0.9, tt);
      const a = phi + v * span / 2 * open;
      const rib = exp(-((v / 0.24) ** 2)) * (1 - ss(0.45, 0.8, tt));
      const wr = ss(0.3, 0.85, tt) * (0.35 + 0.65 * abs(v));
      const bump = 0.19 * fbm(tt * 8 + k * 1.7, v * 4.2 + k) * wr + 0.028 * fbm(tt * 24, v * 13 + k) * ss(0.3, 0.7, tt) + 0.07 * ss(0.62, 0.98, abs(v)) * ss(0.25, 0.6, tt) + 0.055 * sin(v * 17 + k + 3 * fbm(tt * 5, v * 3)) * ss(0.55, 1, tt) + 0.075 * rib + 0.012 * sin(v * 26 + k) * (1 - tt) + lift * ss(0.6, 1, tt) * (0.5 + abs(v));
      const rr = R * prof + bump;
      const y = max(0.02, rr * cos(a) * 0.86) + 0.012 * k, z = rr * sin(a) * 1.02;
      const green = ss(0.56, 0.96, tt) * (1 - 0.75 * exp(-((v / 0.3) ** 2)));
      const n1 = noise(x * 3.3 + k * 5.1, a * 3.1 + k) + 0.28 * (noise(x * 8 + k, a * 7) - 0.5), n2 = noise(x * 11 + k, a * 10);
      const coat = ss(0.4, 0.56, n1 + 0.14 * (n2 - 0.5) + 0.22 * ss(0.35, 0.8, tt) - 0.34 * rib - 0.12 * (1 - ss(0.1, 0.35, tt)));
      const edge = ss(0.86, 0.97, abs(v)) * 0.9;
      const c = C(0xf7f0da).lerp(C(0xead77e), ss(0.28, 0.68, tt) * (1 - 0.6 * rib)).lerp(C(0x8da338), green).lerp(C(0xf09a4c), 0.32 * ss(0.15, 0.5, tt) * (1 - rib)).lerp(C(0xcb2a0b), max(coat * 0.93, edge * ss(0.2, 0.6, tt))).lerp(C(0x8f1606), ss(0.62, 0.8, n2) * coat * 0.85).multiplyScalar(0.94 + 0.12 * noise(x * 25, a * 25 + k));
      return [x, y, z, c];
    }, leafM);
  };
  leaf(0, 0, 3.3, 0.64, 3.0, 0.04);
  leaf(1, -0.75, 1.9, 0.75, 2.75, 0.11);
  leaf(2, 0.8, 1.9, 0.77, 2.88, 0.09);
  leaf(3, 0.05, 1.7, 0.86, 2.55, 0.13);
  leaf(4, -1.22, 1.35, 0.94, 2.35, 0.05);
  leaf(5, 1.24, 1.35, 0.95, 2.22, 0.05);
  leaf(6, -0.48, 1.35, 1.02, 1.95, 0.15);
  leaf(7, 0.58, 1.3, 1.06, 1.68, 0.14);
  B.sheet(head, 120, 140, (t, u) => {
    const a = (u * 2 - 1) * H * 1.08, rr = t * 0.6;
    const y = max(0.02, rr * cos(a) * 0.9) + 0.02, z = rr * sin(a) * 1.06;
    const wav = 0.05 * fbm(a * 3, t * 4), ring = sin((t + wav) * 30 + 1.3 * sin(a * 3));
    const c = C(0xfaf4e2).lerp(C(0xe6d488), ss(0.1, 0.9, ring) * 0.8).lerp(C(0xc83210), ss(0.8, 0.98, -ring) * ss(0.2, 0.42, t)).lerp(C(0xfdfaf0), 0.7 * (1 - ss(0.05, 0.3, t)));
    return [X0 - 0.015 - 0.07 * (1 - t * t) - 0.012 * ring, y, z, c];
  }, leafM);
  ball(head, X0 - 0.1, 0.13, 0, 0.11, 0.14, 0.2, matte(0xe9dfc2, { roughness: 0.6 }));
  N(650, i => { const tt = 0.2 + 0.72 * seed(i), a = (seed(i + 2) - 0.5) * 2.4, prof = (0.5 + 0.5 * sin(min(1, tt / 0.6) * H)) * (1 - 0.3 * ss(0.62, 1, tt)), rr = 1.08 * prof * (abs(a) < 0.9 && tt < 0.62 ? 1.04 : 0.93); const b = box(head, 0.024, 0.01, 0.018, matte(i % 5 ? 0x9c1402 : 0xf3e2b0, { roughness: 0.35 }), X0 + tt * 2.2, max(0.04, rr * cos(a) * 0.86) + 0.07, rr * sin(a) * 1.02, 0.004); b.rotation.set(seed(i), seed(i + 1) * 3, seed(i + 2)); });
  N(12, i => { const tt = 0.25 + 0.6 * seed(i + 40), a = (seed(i + 41) - 0.5) * 1.8, rr = 1.12 * (1 - 0.24 * ss(0.66, 1, tt)); const x = X0 + tt * 2.3, y = max(0.05, rr * cos(a) * 0.86) + 0.08, z = rr * sin(a) * 1.02; tube(head, [[x - 0.14, y - 0.02, z - 0.02], [x, y + 0.02, z + 0.01 * sin(i * 3)], [x + 0.15, y - 0.01, z + 0.05 * sin(i)]], 0.02, matte(i % 3 ? 0x4f7d24 : 0xf2e8c4, { roughness: 0.4 }), { n: 16 }); });
  const sp = grp(p, 1.35, 0.1, 1.95); sp.rotation.y = -0.3; sp.scale.setScalar(1.15);
  const steel = metal(0xc9d0d6, { roughness: 0.22, metalness: 0.85, side: THREE.DoubleSide });
  B.sheet(sp, 24, 50, (t, u) => { const a = u * T2; return [0.56 * t * cos(a), 0.3 * t ** 2.2, 0.4 * t * sin(a), C(0xffffff)]; }, steel);
  tube(sp, [[0.52, 0.29, 0], [0.8, 0.3, 0], [1.1, 0.2, 0], [1.45, 0.16, 0]], 0.065, steel, { n: 30 });
  ball(sp, 1.5, 0.16, 0, 0.18, 0.06, 0.13, steel);
  const white = matte(0xfcfcfa, { roughness: 0.95 });
  B.sheet(sp, 20, 48, (t, u) => { const a = u * T2; return [0.48 * t * cos(a), 0.2 + 0.22 * (1 - t * t) + 0.025 * fbm(t * 9, a * 4), 0.34 * t * sin(a), C(0xffffff)]; }, vc({ roughness: 0.96 }));
  N(160, i => { const a = seed(i) * T2, q = sqrt(seed(i + 3)); ball(sp, 0.46 * q * cos(a), 0.2 + 0.23 * (1 - q * q) + 0.008, 0.32 * q * sin(a), 0.018, 0.015, 0.018, white); });
  return { kimchi: [-0.6, 1.0, 0.3], powder: [1.35, 0.55, 1.95], bowl: [-2.45, 0.5, 0.3] };
}

export function limeBoat(p) {
  G.sky(p, [[0, '#8a9aae'], [0.45, '#c4ced6'], [1, '#cdd6d4']]);
  A.land(grp(p, 0, 0, -5.4), { w: 22, d: 5, n: 260, base: -1.0, h: (x, z) => 0.3 + 0.3 * max(0, fbm(x * 0.4, z * 0.7)) - 0.55 * ss(1.2, 2.3, z + 0.3 * sin(x * 0.7)), color: (x, z) => C(0x5f7a48).lerp(C(0x7a8450), cl(0.5 + 2 * fbm(x, z))).getHex() });
  const wat = mesh(p, new THREE.PlaneGeometry(24, 14), new THREE.MeshPhysicalMaterial({ color: 0x4a7a90, roughness: 0.1, metalness: 0.2, clearcoat: 1 }), 0, -0.05, 4.2); wat.rotation.x = -H;
  E.surface(p, -8, 8, -2.6, 9.0, 0.0, { o: 0.2, color: 0xaad0dc, seedN: 17, edge: false });
  E.mountain(p, -4.2, -9, 2.6, 4.2, { c: 0x5a7058, top: 0x687c66, sd: 61 }); E.mountain(p, 3.8, -10, 3.0, 4.8, { c: 0x5f766a, top: 0x70867a, sd: 63 });
  N(34, i => { const x = -8 + 16 * ((i * 0.618034) % 1); A.tree(p, x, 0.1, -3.6 - 1.2 * seed(i), 0.6 + 0.45 * seed(i * 3), i % 3 ? 1 : 0); });
  const boat = grp(p, -0.8, 0.02, 0.9); boat.rotation.y = 0.12;
  B.sheet(boat, 80, 40, (t, u) => { const x = mix(-2.0, 2.0, t), bow = ss(0.6, 2.0, x), w = 0.82 * (1 - bow ** 2.2) * (1 - 0.1 * ss(-1.4, -2, x)) + 0.02, a = PI * u; return [x, 0.6 + 0.2 * bow ** 2 - 0.62 * sin(a) ** 0.7, w * cos(a), C(sin(a) > 0.55 ? 0xa8382c : 0xf2f0e8)]; }, vc({ roughness: 0.35 }));
  B.sheet(boat, 80, 2, (t, u) => { const x = mix(-2.0, 2.0, t), bow = ss(0.6, 2.0, x), w = 0.8 * (1 - bow ** 2.2) * (1 - 0.1 * ss(-1.4, -2, x)); return [x, 0.55 + 0.2 * bow ** 2, mix(-w, w, u / 1), C(0xb98553)]; }, vc());
  box(boat, 0.75, 0.55, 0.85, matte(0xf4f2ea), -1.2, 0.85, 0, 0.08); box(boat, 0.55, 0.24, 0.03, matte(0x2c4560, { roughness: 0.1 }), -1.2, 0.95, 0.43, 0.02); box(boat, 0.9, 0.1, 1.0, matte(0xd8483a), -1.2, 1.17, 0, 0.03);
  const white = matte(0xf8f8f4, { roughness: 0.98 });
  B.sheet(boat, 20, 40, (t, u) => { const a = u * T2; return [0.35 + 0.78 * t * cos(a), 0.62 + 0.45 * (1 - t) + 0.04 * fbm(t * 8, a * 3), 0.55 * t * sin(a), C(0xffffff)]; }, vc({ roughness: 0.98 }));
  tube(boat, [[0.9, 1.0, 0], [1.6, 1.45, 0.1], [2.3, 1.4, 0.2]], 0.11, metal(0x8a939c), { n: 30 });
  N(900, i => { const t = seed(i), sp = 0.15 + 1.0 * t; const x = 2.32 + 1.9 * t + (seed(i + 3) - 0.5) * sp * 0.6, y = 1.4 + 0.5 * t - 2.0 * t * t + (seed(i + 5) - 0.5) * sp * 0.45, z = 0.2 + (seed(i + 7) - 0.5) * sp; const q = 0.022 + 0.04 * seed(i + 9); ball(boat, x, max(0.03, y), z, q, q, q, white); });
  N(36, i => ord(ball(p, 1.0 + 3.6 * seed(i), 0.015, 0.4 + 1.6 * seed(i + 5), 0.13 + 0.2 * seed(i + 9), 0.008, 0.08 + 0.12 * seed(i + 2), plain({ color: 0xeef4f4, opacity: 0.6 })), 7));
  rainCloud(p, -2.2, 3.0, -5.2, 1.1); rainCloud(p, 2.9, 3.05, -6, 0.9);
  N(150, i => { const c = i % 3 === 2 ? [2.9, -6] : [-2.2, -5.2]; const x = c[0] + (seed(i) - 0.5) * 2.4, y = 0.9 + 1.8 * seed(i + 3); ord(line(p, [x, y, c[1]], [x - 0.06, y - 0.24, c[1]], plain({ color: 0xbfd8ea, opacity: 0.85 }), 0.012), 5); });
  return { boat: [-0.8, 1.2, 0.9], lime: [2.8, 0.8, 1.1], lake: [-3.6, 0.0, 2.0], cloud: [-2.2, 3.05, -5], rain: [-2.2, 2.0, -5] };
}

const rainCloud = (p, x, y, z, s) => [[-0.82, -0.08, 0.72], [-0.48, 0.06, 0.92], [-0.08, 0.17, 1.06], [0.34, 0.1, 0.96], [0.72, -0.04, 0.78], [-0.3, -0.13, 0.86], [0.14, -0.13, 0.94], [0.52, -0.14, 0.7]].forEach(([a, b, r], k) => { for (let t = 0; t < 3; t++) cloud(p, x + a * s, y + b * s, z + k * 0.02 + t * 0.004, r * s * (1 - 0.14 * t), 0.95, k > 4 ? 0x5d6673 : k === 2 ? 0x98a2ae : 0x7a8492); });

export function acidField(p) {
  G.sky(p, [[0, '#9aa8b8'], [0.45, '#d4d8d6'], [1, '#d8d0b4']]);
  const ridge = z => 0.13 * cos(z / 1.1 * T2);
  A.land(p, { w: 20, d: 16, n: 420, base: -1.6, h: (x, z) => (z > -5.6 ? ridge(z) : 0.05) + 0.03 * fbm(x * 3, z * 3), color: (x, z) => C(0x8a7458).lerp(C(0x6e5a44), cl(0.5 + 2.2 * fbm(x * 2.2, z * 2.2))).lerp(C(0xa89c80), 0.8 * ss(0.03, 0.22, fbm(x * 0.9 + 0.6 * z + 5, z * 1.3 - 0.4 * x))).getHex() });
  const far = grp(p, 0, -0.04, -10.6);
  A.land(far, { w: 30, d: 6.6, n: 200, base: -1.6, h: (x, z) => 0.03 * fbm(x * 2, z * 2), color: (x, z) => C(0x97855f).lerp(C(0x7f8656), ss(-0.1, 0.12, fbm(x * 0.35 + 3, z * 0.8))).lerp(C(0xb0a07c), ss(0.02, 0.2, fbm(x * 0.5 - 7, z * 0.7 + 2))).getHex() });
  const hills = grp(p, 0, 0, -13.2); hills.scale.z = 0.18;
  for (const [x, hh, c, sd] of [[-7.0, 1.15, 0x7d8b80, 71], [-2.2, 0.8, 0x93a096, 72], [2.6, 1.3, 0x748478, 73], [7.4, 0.9, 0x86938c, 74]]) E.mountain(hills, x, 0, hh, 3.4, { c, top: c, sd, peaks: 0 });
  N(22, i => A.tree(p, -9.5 + 19 * ((i * 0.618034 + 0.3) % 1), 0, -10.2 - 1.6 * seed(i + 50), 0.34 + 0.16 * seed(i), 0));
    N(16, i => { const x = -8 + 16 * ((i * 0.618034) % 1); A.tree(p, x, 0.02, -6.4 - 1.4 * seed(i), 0.7 + 0.4 * seed(i * 3), 0); });
  let k = 0;
  for (let r = -5; r <= 3; r++) for (let c = -7; c <= 7; c++) {
    const z = r * 1.1, x = c * 0.92 + (r % 2) * 0.35 + 0.15 * (seed(k) - 0.5); k++;
    const g = grp(p, x, ridge(z) - 0.02, z); g.rotation.y = seed(k) * T2;
    const lean = 0.25 + 0.45 * seed(k * 3);
    B.taperTube(g, [[0, 0, 0], [0.05 * lean, 0.3, 0], [0.28 * lean, 0.5, 0], [0.55 * lean, 0.46, 0]], [0.038, 0.028, 0.018, 0.008], 0x9a8a4a, { n: 12, m: 8 });
    N(6, i => { const a = i * 2.4 + k, y = 0.1 + i * 0.07, L = 0.45 - 0.03 * i; B.sheet(g, 12, 8, (t, u) => { const w = (u - 0.5) * 0.24 * sin(PI * min(1, t * 0.9 + 0.06)) * (1 + 0.3 * sin(t * 25 + i)), rr = L * t, yy = max(0.02, y + 0.18 * t - 0.5 * t * t); return [rr * cos(a) - w * sin(a), yy + 0.06 * abs(u - 0.5), rr * sin(a) + w * cos(a), C(0xb4a44a).lerp(C(0x7a9040), ss(0.5, 0.75, noise(k * 1.7, i))).lerp(C(0x7a5426), ss(0.5, 0.68, noise(t * 7 + i + k, u * 5)))]; }, vc({ roughness: 0.75 })); });
  }
  N(30, i => A.pebble(p, -5 + 10 * seed(i), 0.14, -3 + 7 * seed(i + 3), 0.04 + 0.07 * seed(i + 5), 0xa89a82));
  return { crop: [0, 0.8, 1.1], soil: [2.0, 0.1, 2.6], cloud: [-2.2, 1.0, -13] };
}

export function sampleBeaker(p) {
  beaker(p, 0, 0, 0, { r: 1.0, h: 1.3, marks: false });
  ord(cyl(p, 0.95, 0.95, 0.9, liq(0xcfeaf6, 0.34), 0, 0.5, 0, 64), 3);
  ord(torus(p, 0.94, 0.018, plain({ color: 0xffffff, opacity: 0.85 }), 0, 0.95, 0), 4).rotation.x = H;
}

export function tubeMg(p) {
  M31.ribbon(p, [[-0.18, 0.4, 0.1], [0.12, 0.62, -0.05], [-0.1, 0.86, 0.06], [0.14, 1.05, 0]], { w: 0.15, twist: 2.2 });
  N(130, i => { const a = i * 2.39996, k = 0.3 * sqrt(seed(i + 1.3)), q = 0.012 + 0.022 * seed(i + 9) ** 2, y = mix(0.6, 1.98, seed(i + 17) ** 1.2); ord(ball(p, k * cos(a), y, k * sin(a), q, q, q, glassM(0xf4fcff, 0.6)), 5); if (q > 0.019) ord(torus(p, q * 0.94, q * 0.09, plain({ color: 0x6fa8c4, opacity: 0.75 }), k * cos(a), y, k * sin(a)), 6); });
}
