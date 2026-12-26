// 고1 통합과학1 3단원 3D 부품 7: 자전거에서 앞으로 넘어지는 사람, 흔들리는 방
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, drop } from './parts-water.js';
import { child, fbm } from './parts-land.js';
import { cup } from './parts.js';
import { bike, chair } from './parts-s32-u01.js';
import { helmet } from './parts-h1-u03-mech2.js';
import { C, quiet, canvasTex } from './parts-h1-u03-geo.js';
const PI = Math.PI, H = PI / 2, { sin, cos, abs, max, min, hypot } = Math;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));

function rock(p, x, y, z, rx, ry, rz, c, sd) {
  const g = new THREE.IcosahedronGeometry(1, 3), a = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.55 * fbm(v.x * 1.7 + sd, v.y * 1.7 + v.z * 1.7); a.setXYZ(i, v.x * rx * k, v.y * ry * k, v.z * rz * k); }
  g.computeVertexNormals(); return mesh(p, g, matte(c, { roughness: 0.95, flatShading: true }), x, y, z);
}

export function bikeFall(p) {
  box(p, 8.6, 0.3, 2.6, matte(0xb9b5ab, { roughness: 1 }), 0.6, -0.15, 0, 0.03);
  for (const s of [-1, 1]) box(p, 8.6, 0.34, 0.34, matte(0x8cae5a, { roughness: 1 }), 0.6, -0.14, s * 1.45, 0.08);
  for (let i = 0; i < 70; i++) quiet(ball(p, -3.6 + 8.4 * seed(i), 0.005, -1.15 + 2.3 * seed(i + 90), 0.035 + 0.03 * seed(i + 7), 0.012, 0.03, matte(0x97938a)));
  const px = 1.9, th = -0.22;
  const G = grp(p, px, 0, 0); G.rotation.z = th; const inner = grp(G, -px, 0, 0); bike(inner);
  const rot = (x, y, z = 0) => { const rx = x - px; return [px + rx * cos(th) - y * sin(th), rx * sin(th) + y * cos(th), z]; };
  rock(p, 3.56, 0.32, 0.05, 0.56, 0.45, 0.6, 0x7d776d, 3); rock(p, 4.25, 0.13, 0.6, 0.22, 0.18, 0.22, 0x8d877c, 8); rock(p, 4.2, 0.08, -0.55, 0.16, 0.12, 0.16, 0x6f6a61, 12);
  const gx = 0.55, dy = -0.22;
  const g = grp(p, gx, dy, 0.0); g.rotation.y = H;
  const hip = [0, 4.45, 0.75], chest = [0, 4.82, 1.42], head = [0, 5.08, 2.08];
  child(g, 0, 0, { shirt: 0xd9a227, hip, chest, head, tilt: -0.05, hands: [[-0.62, 4.38, 2.32], [0.55, 4.66, 2.42]], elbows: [[-0.6, 4.5, 1.82], [0.6, 4.86, 1.88]], feet: [[-0.3, 4.02, -0.42], [0.28, 4.68, -0.55]], knees: [[-0.24, 3.98, 0.2], [0.22, 4.34, 0.05]] });
  const hm = grp(g, head[0], head[1] + 0.2, head[2] - 0.02); hm.rotation.set(-0.1, 0, 0); const h2 = grp(hm); h2.rotation.y = -H; helmet(h2, { s: 0.43 });
  const w = (x, y, z) => [gx + z, y + dy, -x];
  return { person: w(0, 4.82, 1.42), helmet: w(0, 5.65, 2.06), head: w(0.2, 5.05, 2.3), hands: w(-0.62, 4.38, 2.32), feet: w(0.28, 4.68, -0.55), hip: w(0, 4.45, 0.75), rock: [3.56, 0.66, 0.4], frontWheel: rot(1.9, 1.29, 0.15), rearWheel: rot(-1.9, 1.29, 0.15), saddle: rot(-0.9, 2.95, 0.15), handle: rot(1.05, 3.18, 0.55) };
}

const bookV = (p, x, y, z, c, h = 0.72, t = 0.17, d = 0.52, rz = 0, ry = 0, rx = 0) => { const g = grp(p, x, y, z); g.rotation.set(rx, ry, rz); box(g, t, h, d, matte(c), 0, 0, 0, 0.02); box(g, t - 0.05, h - 0.06, 0.02, matte(0xfaf6ea), 0, 0, d / 2 + 0.002, 0.004); box(g, t + 0.004, 0.05, d + 0.004, matte(0xf1d37a), 0, h * 0.28, -0.012, 0.004); return g; };

export function quakeRoom(p) {
  const floor = matte(0xd9b27c), wall = matte(0xf3e9d2, { roughness: 1 }), wall2 = matte(0xe9dcc0, { roughness: 1 });
  box(p, 5.8, 0.24, 4.2, floor, 0, -0.12, 0, 0.02);
  for (let i = 1; i < 9; i++) box(p, 5.8, 0.008, 0.018, matte(0xb78f5c), 0, 0.003, -2.1 + i * 0.47, 0.001);
  box(p, 5.8, 5.0, 0.22, wall, 0, 2.5, -2.2, 0.02);
  box(p, 0.22, 5.0, 4.42, wall2, -3.0, 2.5, -0.1, 0.02);
  box(p, 5.8, 0.18, 0.05, matte(0x8a6a45), 0, 0.09, -2.07, 0.01); box(p, 0.05, 0.18, 4.2, matte(0x8a6a45), -2.87, 0.09, 0, 0.01);
  const crack = (pts, r) => tube(p, pts, r, matte(0x6a5c48), { n: 60, curve: 'catmullrom', tension: 0.02 });
  crack([[2.55, 5.0, -2.085], [2.3, 4.5, -2.085], [2.5, 4.15, -2.085], [2.15, 3.7, -2.085], [2.28, 3.35, -2.085], [2.05, 2.95, -2.085]], 0.018);
  crack([[2.5, 4.15, -2.085], [2.82, 3.9, -2.085], [2.85, 3.55, -2.085]], 0.011);
  crack([[-2.88, 4.3, 1.3], [-2.88, 3.9, 1.0], [-2.88, 3.95, 0.7], [-2.88, 3.45, 0.45]], 0.015);
  const wn = grp(p, -2.88, 2.9, -0.45); box(wn, 0.06, 1.7, 1.5, matte(0xffffff), 0, 0, 0, 0.02); box(wn, 0.02, 1.52, 1.32, matte(0x9fd0ea), 0.035, 0, 0, 0.005); box(wn, 0.05, 1.55, 0.07, matte(0xffffff), 0.05, 0, 0, 0.01); box(wn, 0.05, 0.07, 1.35, matte(0xffffff), 0.05, 0, 0, 0.01);
  const sh = grp(p, -0.55, 3.35, -1.78); sh.rotation.z = -0.1; box(sh, 2.6, 0.11, 0.62, matte(0x9a6a3c), 0, 0, 0, 0.02); for (const k of [-0.95, 0.95]) box(sh, 0.09, 0.36, 0.42, matte(0x6f4a2a), k, -0.22, -0.08, 0.02);
  const BC = [0x2f6b4a, 0xb4512e, 0x3a6fb0, 0x7b3446, 0xd9a227, 0x4a8a7a];
  [-1.1, -0.9, -0.71].forEach((x, i) => bookV(sh, x, 0.42 - 0.01 * i, 0, BC[i], 0.72 - 0.05 * i));
  bookV(sh, -0.3, 0.37, 0, BC[3], 0.68, 0.17, 0.52, 0.42);
  bookV(sh, 0.42, 0.33, 0, BC[4], 0.66, 0.16, 0.5, -0.8);
  bookV(sh, 1.24, 0.17, 0.08, BC[5], 0.66, 0.16, 0.5, -1.45);
  bookV(p, 1.25, 2.68, -1.35, BC[1], 0.72, 0.17, 0.52, -0.85, 0.3, 0.35);
  bookV(p, 1.8, 1.9, -1.15, BC[2], 0.68, 0.16, 0.5, -2.0, -0.4, 0.5);
  bookV(p, 2.15, 1.0, -0.95, BC[0], 0.7, 0.17, 0.52, 0.9, 0.7, -0.4);
  bookV(p, 2.3, 0.1, -0.25, BC[3], 0.72, 0.16, 0.52, H, 0.5, 0); bookV(p, 1.95, 0.27, -0.45, BC[4], 0.66, 0.15, 0.5, H - 0.12, -0.6, 0);
  const tb = grp(p, -0.55, 0, 0.35), th = 1.55;
  box(tb, 2.6, 0.13, 1.5, matte(0xc89052), 0, th - 0.065, 0, 0.05); box(tb, 2.4, 0.16, 1.3, matte(0xa8723f), 0, th - 0.2, 0, 0.02);
  for (const a of [-1, 1]) for (const b of [-1, 1]) box(tb, 0.14, th - 0.2, 0.14, matte(0xa8723f), a * 1.1, (th - 0.2) / 2, b * 0.55, 0.03);
  const cg = grp(tb, 0.25, th + 0.3, 0.12); cg.rotation.z = -1.05; cup(cg, 0, -0.34, 0, { r: 0.27, h: 0.68, mat: paint(0xe9f1f4, { side: THREE.DoubleSide }) }); torus(cg, 0.27, 0.026, paint(0x2f6b4a), 0, 0.34, 0).rotation.x = H; torus(cg, 0.16, 0.045, paint(0xe9f1f4), -0.3, 0, 0);
  const water = glass(0x5fb4e6, 0.8);
  const puddle = cyl(tb, 0.46, 0.46, 0.016, water, 0.86, th + 0.008, 0.14, 48); puddle.scale.z = 0.62;
  tube(tb, [[0.55, th + 0.28, 0.12], [0.68, th + 0.2, 0.13], [0.76, th + 0.02, 0.14]], 0.05, water, { n: 24 });
  for (const [x, y, z, s] of [[1.12, 0.3, 0.2, 0.05], [1.3, 0.14, 0.02, 0.04], [0.95, 0.42, 0.34, 0.035], [1.42, -0.2, 0.26, 0.045]]) { ball(tb, x, th + y, z, s, s * 1.35, s, water); }
  const op = bookV(tb, -0.72, th + 0.1, 0.12, BC[2], 0.8, 0.14, 0.58, H, 0.35, 0);
  const ch = grp(p, 1.45, 0.05, 1.15); ch.rotation.set(0, -0.5, -0.33); chair(ch, 0, 0, 0.72, 0);
  const lp = grp(p, 0.95, 5.45, -0.6); lp.rotation.z = 0.33; line(lp, [0, 0, 0], [0, -1.15, 0], matte(0x3a4046), 0.022); lathe(lp, [[0.08, 0], [0.16, -0.04], [0.5, -0.42], [0.46, -0.43], [0.13, -0.08], [0.06, -0.06]], paint(0x2f6b4a, { side: THREE.DoubleSide }), 0, -1.1, 0, 48); ball(lp, 0, -1.44, 0, 0.13, 0.14, 0.13, matte(0xfff2bf, { emissive: 0xffe28a, emissiveIntensity: 0.55 }));
  return { cup: [-0.3, th + 0.4, 0.47], water: [0.32, th + 0.05, 0.5], table: [-1.6, th, 0.9], shelf: [-1.6, 3.5, -1.6], fallingBook: [1.8, 1.9, -1.1], lamp: [1.4, 4.1, -0.55], crack: [2.3, 4.0, -2.05], chair: [1.55, 1.2, 1.2], floor: [-1.6, 0.02, 1.5], books: [2.2, 0.2, -0.3] };
}

const leafGeo = () => { const s = new THREE.Shape(); s.moveTo(0, -1); s.quadraticCurveTo(0.78, -0.15, 0, 1); s.quadraticCurveTo(-0.78, -0.15, 0, -1); return new THREE.ShapeGeometry(s, 6); };
function crown(p, blobs, n, size, sd = 0) {
  const im = new THREE.InstancedMesh(leafGeo(), matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.7 }), n * blobs.length), o = new THREE.Object3D(), cols = [0x3f8a3a, 0x569c43, 0x6fae4a, 0x8abf55, 0x347535];
  let k = 0;
  blobs.forEach(([cx, cy, cz, r], b) => { for (let i = 0; i < n; i++) { const u = 1 - 2 * seed(k * 1.7 + sd), th = 6.2832 * seed(k * 2.9 + 4), q = r * (0.55 + 0.45 * Math.cbrt(seed(k * 4.1 + 9))), w = Math.sqrt(1 - u * u);
    o.position.set(cx + q * w * cos(th), cy + q * u * 0.85, cz + q * w * sin(th)); o.rotation.set((seed(k + 11) - 0.5) * 1.6, (seed(k + 23) - 0.5) * 2.2, seed(k + 37) * 6.3); o.scale.setScalar(size * (0.7 + 0.6 * seed(k + 51))); o.updateMatrix(); im.setMatrixAt(k, o.matrix);
    im.setColorAt(k, C(cols[Math.floor(seed(k * 5.3 + 2) * 5)]).multiplyScalar(0.82 + 0.32 * max(0, u))); k++; } });
  p.add(im); return im;
}
const limb = (p, pts, r0, r1, m, n = 30) => { const curve = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q)), false, 'centripetal'), g = new THREE.TubeGeometry(curve, n, 1, 10, false), a = g.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { curve.getPointAt(i / n, c); const r = r0 + (r1 - r0) * i / n; for (let j = 0; j <= 10; j++) { const k = i * 11 + j; v.fromBufferAttribute(a, k).sub(c).multiplyScalar(r).add(c); a.setXYZ(k, v.x, v.y, v.z); } }
  g.computeVertexNormals(); mesh(p, g, m, 0, 0, 0); ball(p, ...pts[pts.length - 1], r1, r1, r1, m); };

export function treeRoots(p) {
  const soil = canvasTex(1024, 512, (g, W, Hh) => { g.fillStyle = '#8a5a34'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#5e3c22'; g.fillRect(0, 0, W, 90); g.fillStyle = '#a5754a'; g.fillRect(0, 360, W, Hh); for (let i = 0; i < 2600; i++) { g.fillStyle = ['rgba(60,36,18,.45)', 'rgba(214,176,128,.45)', 'rgba(120,80,45,.5)'][i % 3]; g.beginPath(); g.ellipse(seed(i) * W, seed(i + 3000) * Hh, 2 + 6 * seed(i + 6000), 2 + 4 * seed(i + 9000), seed(i) * 3, 0, 6.2832); g.fill(); } for (let i = 0; i < 40; i++) { g.fillStyle = '#b9ab97'; g.beginPath(); g.ellipse(seed(i + 77) * W, 280 + seed(i + 177) * 230, 8 + 14 * seed(i + 277), 6 + 9 * seed(i + 377), seed(i), 0, 6.2832); g.fill(); } });
  const sm = new THREE.MeshStandardMaterial({ map: soil, roughness: 1 });
  const blk = new THREE.Mesh(new THREE.BoxGeometry(5.4, 2.7, 1.2), [sm, sm, matte(0x6b4626), sm, sm, sm]); blk.position.set(0, -1.35, 0); blk.userData.noShadow = true; p.add(blk);
  box(p, 5.42, 0.16, 1.22, matte(0x7fae4c, { roughness: 1 }), 0, 0.02, 0, 0.05);
  for (let i = 0; i < 520; i++) { const x = -2.65 + 5.3 * seed(i * 1.3), z = -0.55 + 1.1 * seed(i * 2.7 + 5); if (hypot(x, z) < 0.34) continue; const b = quiet(cyl(p, 0.001, 0.017, 0.11 + 0.1 * seed(i + 8), matte([0x6b9e43, 0x86b853, 0x9fca66][i % 3]), x, 0.15, z, 5)); b.rotation.z = (seed(i + 9) - 0.5) * 0.7; }
  const bark = matte(0x7a5232, { roughness: 0.95 }), root = matte(0xe2c39a, { roughness: 0.9 }), z = 0.63;
  limb(p, [[0, 0, 0], [0.03, 0.9, 0], [-0.02, 1.8, 0], [0.05, 2.5, 0]], 0.3, 0.14, bark);
  for (const [pts, r] of [[[[0, 1.6, 0], [-0.6, 2.15, 0.1], [-1.15, 2.55, 0.15]], 0.12], [[[0, 1.9, 0], [0.65, 2.4, 0], [1.15, 2.9, 0.1]], 0.11], [[[0.03, 2.4, 0], [-0.25, 3.0, -0.1], [-0.55, 3.45, 0]], 0.09], [[[0.04, 2.45, 0], [0.25, 3.1, 0], [0.4, 3.6, 0.1]], 0.09]]) limb(p, pts, r, 0.035, bark);
  crown(p, [[-1.15, 2.75, 0.1, 0.8], [1.15, 3.0, 0.0, 0.82], [0.0, 3.5, 0, 0.95], [-0.6, 3.55, -0.2, 0.65], [0.65, 3.6, -0.15, 0.62], [0.05, 2.7, -0.35, 0.8]], 520, 0.14, 3);
  limb(p, [[0, -0.05, 0.3], [0, -0.1, 0.55], [0.0, -0.3, z], [0.08, -0.85, z], [-0.06, -1.55, z], [0.06, -2.4, z]], 0.21, 0.025, root, 60);
  for (const [s, y0, ex, ey] of [[-1, -0.05, 2.2, -0.75], [1, -0.08, 2.1, -0.95], [-1, -0.5, 1.45, -1.65], [1, -0.7, 1.55, -1.85], [-1, -1.15, 0.75, -2.35], [1, -1.4, 0.8, -2.45]]) {
    const pts = [[s * 0.05, y0, z], [s * ex * 0.34, y0 + (ey - y0) * 0.14, z], [s * ex * 0.68, y0 + (ey - y0) * 0.46, z], [s * ex, ey, z]];
    limb(p, pts, 0.1, 0.012, root, 40);
    for (const t of [1, 2]) { const q = pts[t]; limb(p, [q, [q[0] + s * 0.18, q[1] - 0.22, z], [q[0] + s * 0.22, q[1] - 0.52, z]], 0.035, 0.006, root, 16); limb(p, [q, [q[0] - s * 0.02, q[1] - 0.25, z], [q[0] + s * 0.06 * t, q[1] - 0.42, z]], 0.026, 0.005, root, 12); }
  }
  return { crown: [0, 3.7, 0.6], trunk: [0, 1.1, 0.3], root: [0.0, -1.55, z + 0.05], sideRoot: [1.43, -0.9, z + 0.05], soil: [-2.1, -2.1, 0.62], ground: [1.9, 0.1, 0.55] };
}

export function landslide(p) {
  const X0 = -3.6, X1 = 3.6, Z0 = -2.0, Z1 = 2.0, base = -0.6;
  const scarX = z => -0.35 + 0.3 * sin(z * 1.4);
  const slide = (x, z) => { const w = 0.55 + 0.55 * Math.max(0, min(1, (x + 2.2) / 3.2)); return max(0, 1 - abs(z - scarX(z) * 0.6 - 0.1 * sin(x * 2.2)) / w); };
  const hill = (x, z) => 0.12 + 3.2 * Math.pow(max(0, min(1, (1.6 - x) / 4.6)), 1.35) + 0.09 * fbm(x * 1.3, z * 1.3);
  const inSlide = x => max(0, min(1, (x + 2.55) / 0.35));
  const h = (x, z) => { const s = slide(x, z) * inSlide(x), scar = x < 0.3 ? -0.42 * Math.pow(s, 0.4) * max(0, min(1, (0.3 - x) / 0.6)) : 0, pile = 0.75 * Math.exp(-(((x - 1.25) / 0.85) ** 2) - ((z - 0.05) / 1.25) ** 2); return hill(x, z) + scar + pile + 0.12 * fbm(x * 5, z * 5) * max(s, pile); };
  const nx = 220, nz = 130, pos = [], col = [], idx = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = X0 + (X1 - X0) * i / nx, z = Z0 + (Z1 - Z0) * j / nz, s = slide(x, z) * inSlide(x), pile = Math.exp(-(((x - 1.25) / 0.95) ** 2) - ((z - 0.05) / 1.35) ** 2);
    pos.push(x, h(x, z), z);
    const green = C(0x7fae4c).lerp(C(0x5d9443), max(0, min(1, 0.5 + 1.2 * fbm(x * 2, z * 2)))), mud = C(0x9a6a3e).lerp(C(0x6e4628), max(0, min(1, 0.5 + 1.6 * fbm(x * 7, z * 2.2))));
    const m = max(max(0, min(1, (s - 0.02) / 0.14)) * (x < 1.6 ? 1 : 0), max(0, min(1, (pile - 0.28) / 0.2)));
    const c = green.lerp(mud, m); col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 1, side: THREE.DoubleSide }), 0, 0, 0);
  const wall = (pts, c) => { const v = [], k = []; pts.forEach(([x, z], i) => { v.push(x, h(x, z), z, x, base, z); if (i) { const a = 2 * i - 2; k.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); q.setIndex(k); q.computeVertexNormals(); mesh(p, q, matte(c, { roughness: 1, side: THREE.DoubleSide }), 0, 0, 0); };
  const line0 = N(101, i => X0 + (X1 - X0) * i / 100);
  wall(line0.map(x => [x, Z1]), 0xa5754a); wall(line0.map(x => [x, Z0]), 0x8a5a34); wall(N(81, i => [X0, Z0 + (Z1 - Z0) * i / 80]), 0x8a5a34); wall(N(81, i => [X1, Z0 + (Z1 - Z0) * i / 80]), 0x96663f);
  for (let i = 0; i < 160; i++) quiet(ball(p, X0 + 7.2 * seed(i * 1.9), base + 0.12 + 0.35 * seed(i * 3.1 + 2), Z1 + 0.005, 0.03 + 0.05 * seed(i + 5), 0.025 + 0.03 * seed(i + 6), 0.012, matte(i % 2 ? 0x6f4a2c : 0xc59a6c)));
  for (let i = 0; i < 46; i++) { const x = 0.0 + 2.6 * seed(i * 2.2 + 1), z = (seed(i * 3.7 + 4) - 0.5) * (1.0 + x * 0.8), r = 0.07 + 0.2 * Math.pow(seed(i + 12), 2); rock(p, x, h(x, z) + r * 0.45, z, r, r * 0.8, r, [0x8d877c, 0x7d776d, 0xa39a8a][i % 3], i); }
  for (const [x, z, y, r] of [[-1.3, -0.25, 0.55, 0.22], [-0.35, 0.3, 0.75, 0.16], [0.55, -0.35, 0.6, 0.13]]) { rock(p, x, h(x, z) + y, z, r, r * 0.85, r, 0x8d877c, x * 7); for (let k = 0; k < 5; k++) quiet(ball(p, x - 0.3 - 0.13 * k, h(x, z) + y - 0.1 + 0.1 * k, z + (seed(k + x * 9) - 0.5) * 0.3, 0.075 - 0.01 * k, 0.065 - 0.009 * k, 0.07, matte(0xc9b296))); }
  const pine = (x, z, tilt, s = 1) => { const t = grp(p, x, h(x, z) - 0.03, z); t.rotation.z = tilt; t.scale.setScalar(s); cyl(t, 0.05, 0.07, 0.34, matte(0x7a5232), 0, 0.17, 0); for (let k = 0; k < 4; k++) cyl(t, 0.02, 0.26 - 0.045 * k, 0.3, matte([0x2f6b3a, 0x3a7a42, 0x46894a, 0x529652][k]), 0, 0.42 + 0.18 * k, 0, 28); };
  for (let i = 0; i < 90; i++) { const x = X0 + 0.25 + 6.6 * seed(i * 1.31 + 3), z = Z0 + 0.25 + 3.4 * seed(i * 2.17 + 8); if (slide(x, z) * inSlide(x) > 0.0 || abs(z) < 1.1 && x > -2.4 && x < 2.9 || x > 2.0 && z > 0.4) continue; pine(x, z, (seed(i) - 0.5) * 0.12, 0.75 + 0.4 * seed(i + 2)); }
  pine(0.95, 0.75, -1.15, 0.95); pine(1.75, -0.55, 0.95, 0.85); pine(0.1, 0.25, 0.65, 0.8);
  return { top: [-3.0, h(-3.0, 0), 0], scar: [-1.3, h(-1.3, 0.1) + 0.05, 0.1], rocks: [-0.35, h(-0.35, 0.3) + 0.8, 0.3], debris: [1.3, h(1.3, 0.2) + 0.2, 0.2], foot: [3.1, h(3.1, 0.9), 0.9] };
}
