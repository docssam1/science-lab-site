// 「생식과 유전」 탐구 그림: 한천 조각, 양파 뿌리, 프레파라트 만들기.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, drop, beaker, pool, hotplate } from './parts-water.js';
import { N, noise } from './parts-land.js';
import { slideGlass, needle, cover, filterPaper, film, pipette } from './parts-m11-u02.js';
import { flesh } from './parts-s51-u04.js';
import { thermo } from './parts-m22-u02.js';
import { sweep } from './parts-m32-u02.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, hypot, sqrt, abs, max, min, pow, exp } = Math;

// ── 한천 조각. 1 cm = 1.25. 겉에서 0.2 cm까지 붉게 물든다.
const CM = 1.25, RED = 0xd63b6e, SHELL = 0.2 * CM;
const jelly = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12 });
const tray = (p, w, d) => { box(p, w, 0.24, d, paint(0xf3efe4, { roughness: 0.45 }), 0, -0.12, 0, 0.1); box(p, w - 0.5, 0.03, d - 0.5, paint(0xfbf8ef), 0, 0.008, 0, 0.01); };
const agar = (p, s, x, z) => box(p, s, s, s, jelly(RED), x, s / 2 + 0.02, z, 0.07);
// 반으로 자른 조각: 앞면이 자른 면
function cutCube(p, s, x, z) {
  const d = s / 2, y = s / 2 + 0.02;
  box(p, s, s, d, jelly(RED), x, y, z - d / 2, 0.05);
  box(p, s - 2 * SHELL, s - 2 * SHELL, 0.03, jelly(0xf4efe0), x, y, z + 0.006, 0.012);
}
const AT = [[1, -4.5], [2, -1.55], [3, 2.9]];
export function agarThree(p) {
  tray(p, 13.2, 5.4); const out = {};
  for (const [n, x] of AT) { const s = n * CM; agar(p, s, x, 0); out['c' + n] = [x, 0, s / 2]; out['top' + n] = [x, s, 0]; out['side' + n] = [x - s / 2, s / 2, s / 2]; }
  return out;
}
export function agarCut(p) {
  tray(p, 13.2, 5); const out = {};
  for (const [n, x] of AT) { const s = n * CM; cutCube(p, s, x, 0.6); out['c' + n] = [x, 0, 0.62]; out['mid' + n] = [x, s / 2, 0.64]; out['edge' + n] = [x - s / 2 + SHELL / 2, s / 2, 0.64]; out['top' + n] = [x, s, 0.62]; }
  return out;
}
export function agarBeaker(p) {
  const r = 3.3, u = 0.86, put = [[1, 0.1, 2.15], [2, -1.75, 0.2], [3, 1.3, -0.45]], out = {};
  for (const [n, x, z] of put) { const s = n * u; const m = box(p, s, s, s, jelly(0xc62a5e), x, s / 2 + 0.08, z, 0.06); m.rotation.y = n === 1 ? 0.35 : n === 2 ? -0.18 : 0.14; out['c' + n] = [x, s + 0.08, z]; }
  pool(p, r - 0.1, 0.04, 3.7, { color: 0xf08aae, top: 0xf6b4cc, opacity: 0.3 });
  beaker(p, 0, 0, 0, { r, h: 4.7, marks: false });
  return { ...out, liquid: [-r + 0.5, 3.7, 0.6], beaker: [r, 2.4, 0] };
}
export function agarOne(p) { tray(p, 4.4, 4.4); agar(p, 2 * CM, 0, 0); return { cube: [0, 2 * CM, 0], edge: [0, 0.02, CM], side: [-CM, CM, CM] }; }
export function agarEight(p) {
  tray(p, 5.4, 5.4); const g = 0.42, d = (CM + g) / 2;
  for (const ix of [-1, 1]) for (const iy of [0, 1]) for (const iz of [-1, 1]) box(p, CM, CM, CM, jelly(RED), ix * d, CM / 2 + 0.02 + iy * (CM + g), iz * d, 0.05);
  return { top: [0, 2 * CM + g, 0], small: [-d, CM / 2, d + CM / 2], right: [d + CM / 2, CM, d] };
}
export function agarEightCut(p) {
  tray(p, 8.4, 3.6); const g = 0.45, d = CM + g;
  for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) { const x = -1.5 * d + i * d, y = k * (CM + g); box(p, CM, CM, CM / 2, jelly(RED), x, CM / 2 + 0.02 + y, -CM / 4, 0.05); box(p, CM - 2 * SHELL, CM - 2 * SHELL, 0.03, jelly(0xf4efe0), x, CM / 2 + 0.02 + y, 0.006, 0.012); }
  return { first: [-1.5 * d, CM / 2, 0.02], last: [1.5 * d, CM + g + CM, 0] };
}

// ── 양파
export function bulb(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const prof = [[0.001, 0], [0.45, 0.02], [1.0, 0.18], [1.45, 0.62], [1.62, 1.15], [1.52, 1.72], [1.15, 2.2], [0.62, 2.55], [0.3, 2.82], [0.2, 3.15], [0.14, 3.3], [0.001, 3.34]];
  const c = new THREE.CatmullRomCurve3(prof.map(([r, h]) => new THREE.Vector3(r, h, 0)), false, 'centripetal').getPoints(90).map(v => new THREE.Vector2(max(0, v.x), v.y));
  const geo = new THREE.LatheGeometry(c, 144), a = geo.attributes.position, cols = [], col = new THREE.Color();
  for (let i = 0; i < a.count; i++) {
    const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), an = Math.atan2(Z, X), vein = pow(abs(sin(an * 22 + noise(an * 3, Y) * 1.5)), 14), f = 1 + 0.012 * sin(an * 9) - 0.012 * vein;
    a.setXYZ(i, X * f, Y, Z * f);
    col.set(0xd9953f).offsetHSL(0, 0, 0.1 * (noise(an * 2.3, Y * 2) - 0.5) - 0.11 * vein + (Y > 2.7 ? -0.05 : 0.03 * sin(an * 4)) + (Y < 0.14 ? -0.2 : 0)); cols.push(col.r, col.g, col.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
  mesh(g, geo, flesh(0xffffff, { vertexColors: true, roughness: 0.35, clearcoat: 0.6 }));
  for (let i = 0; i < 7; i++) { const an = i * 2.4; sweep(g, [[0.08 * cos(an), 3.22, 0.08 * sin(an)], [0.2 * cos(an), 3.55 + 0.1 * seed(i), 0.2 * sin(an)], [0.42 * cos(an), 3.6 + 0.4 * seed(i + 3), 0.42 * sin(an)]], t => 0.055 * (1 - t) + 0.008, flesh(i % 3 ? 0xc7a165 : 0x9bb24c), { n: 30, m: 8 }); }
  return g;
}
const rootMat = () => flesh(0xd9bd78, { roughness: 0.45 });
export function onionCup(p) {
  const R = 1.55, h = 3.9, top = 3.9;
  pool(p, R - 0.12, 0.06, 3.45, { color: 0x8ec9e4, top: 0xc4e6f4, opacity: 0.11 });
  lathe(p, [[0, 0.02], [R - 0.3, 0.02], [R - 0.14, 0.12], [R, 0.5], [R + 0.03, h], [R - 0.04, h + 0.03], [R - 0.08, h - 0.05], [R - 0.1, 0.5], [R - 0.3, 0.16], [0, 0.13]], glass(0xcfe6f0, 0.24), 0, 0, 0).renderOrder = 5;
  torus(p, R - 0.01, 0.04, glass(0x9fc4d4, 0.8), 0, h + 0.01, 0).rotation.x = H;
  bulb(p, 0, top - 0.25, 0, 1.12);
  cyl(p, 0.52, 0.45, 0.16, matte(0xa87f55), 0, top - 0.27, 0);
  for (let i = 0; i < 34; i++) { const a = i * 2.39996, k = sqrt((i + 0.5) / 34) * 0.55, x = k * cos(a), z = k * sin(a), len = 0.9 + 0.95 * seed(i + 5), y = top - 0.33; sweep(p, [[x, y, z], [x * 1.35 + 0.08 * sin(i), y - len * 0.35, z * 1.35], [x * 1.65 - 0.07 * cos(i * 2), y - len * 0.7, z * 1.65 + 0.06 * sin(i * 3)], [x * 1.8 + 0.05 * sin(i * 5), y - len, z * 1.8]], t => 0.052 * (1 - 0.3 * t), rootMat(), { n: 40, m: 10 }); }
  return { bulb: [1.6, top + 1.2, 0.6], root: [0.55, 2.4, 0.8], tip: [0.2, 1.75, 0.8], water: [-R + 0.15, 1.3, 0.6], cup: [R, 0.9, 0] };
}
// 뿌리 끝 확대: 생장점, 뿌리골무, 뿌리털, 자를 곳(끝에서 약 1 cm)
export function rootTip(p) {
  const roots = [[-2.1, 0.35, 0.34], [0, 0, 0], [2.0, 0.7, -0.3]], out = {};
  ball(p, 0, 6.5, 0, 2.95, 0.55, 0.95, flesh(0xcfa86c, { roughness: 0.75 }));
  for (let i = 0; i < 90; i++) { const a = i * 2.39996, k = sqrt((i + 0.5) / 90); ball(p, 2.75 * k * cos(a), 6.5 + 0.5 * sqrt(max(0, 1 - k * k)), 0.85 * k * sin(a), 0.1, 0.06, 0.1, flesh(i % 3 ? 0xb98d55 : 0xdcc08a)); }
  roots.forEach(([x, dy, lean], i) => {
    const pts = [[x, 6.4, 0], [x + lean * 0.3, 4.7 + dy * 0.6, 0], [x + lean * 0.55, 2.8 + dy, 0], [x + lean * 0.6, 0.55 + dy, 0]];
    const L = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q))).getLength();
    sweep(p, pts, (t, s) => { const e = L - s; return 0.36 * (e < 0.9 ? 0.62 + 0.38 * pow(min(1, e / 0.9), 0.55) : 1) * (1 + 0.015 * sin(s * 8 + i)); }, flesh(0xffffff, { vertexColors: true, roughness: 0.45, emissive: 0x827c64 }), { n: 160, m: 32, cap: 1.4, color: t => { const e = L * (1 - t); return e < 0.38 ? 0xd9b77a : e < 0.95 ? 0xe9d79c : 0xf6f1e2; } });
    const c = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q)), false, 'centripetal');
    for (let k = 0; k < 190; k++) { const t = 0.34 + 0.36 * seed(k + i * 500), o = c.getPointAt(t), a = k * 2.39996, len = 0.14 + 0.34 * sin(PI * (t - 0.34) / 0.36); const q = [o.x + 0.34 * cos(a), o.y, o.z + 0.34 * sin(a)]; sweep(p, [q, [o.x + (0.34 + len * 0.6) * cos(a), o.y - 0.04, o.z + (0.34 + len * 0.6) * sin(a)], [o.x + (0.34 + len) * cos(a), o.y - 0.13 - 0.06 * seed(k), o.z + (0.34 + len) * sin(a)]], () => 0.011, matte(0xf7f5ec), { n: 8, m: 5 }); }
    if (i === 1) {
      const y = 1.95;
      for (let k = 0; k < 14; k++) sweep(p, N(5, j => { const a = T2 * (k + j / 4 * 0.6) / 14; return [x + 0.45 * cos(a), y, 0.45 * sin(a)]; }), () => 0.035, flesh(0xc4372e), { n: 14, m: 8, up: [0, 1, 0] });
      out.cut = [x + 0.46, y, 0]; out.tip = [x, 0.55, 0.3]; out.cap = [x + 0.15, 0.7, 0.3]; out.zone = [x + 0.3, 1.2, 0.3]; out.hair = [x + 0.75, 3.3, 0]; out.below = [x - 0.46, 1.2, 0];
    }
  });
  return out;
}
// ── 프레파라트 만들기
const rootBit = (p, x, y, z, len, a, r = 0.07, c = 0xf1ead6) => sweep(p, [[x - cos(a) * len / 2, y, z - sin(a) * len / 2], [x, y + 0.01, z + 0.03], [x + cos(a) * len / 2, y, z + sin(a) * len / 2]], t => r * (1 - 0.25 * t), flesh(c), { n: 24, m: 12, up: [0, 1, 0] });
export function prepFix(p) {
  const soft = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.1, transparent: true, opacity: o, depthWrite: false, clearcoat: 1 });
  for (let i = 0; i < 5; i++) { const a = i * 2.2, k = 0.18 + 0.4 * seed(i); rootBit(p, k * cos(a) * 1.3, 0.22 + 0.16 * i, k * sin(a), 0.75, a + 1, 0.08); }
  lathe(p, [[0, 0.08], [0.98, 0.08], [1.0, 0.2], [1.0, 1.6], [0, 1.6]], soft(0xdcecee, 0.32), 0, 0, 0).renderOrder = 3;
  cyl(p, 0.99, 0.99, 0.015, soft(0xeaf6f8, 0.75), 0, 1.6, 0);
  lathe(p, [[0, 0], [1.0, 0], [1.08, 0.12], [1.08, 2.05], [0.8, 2.35], [0.78, 2.6]], soft(0xc4dde6, 0.26), 0, 0, 0).renderOrder = 5;
  cyl(p, 0.86, 0.86, 0.4, paint(0x2f3a36), 0, 2.75, 0);
  for (let i = 0; i < 56; i++) { const a = T2 * i / 56; line(p, [0.862 * cos(a), 2.58, 0.862 * sin(a)], [0.862 * cos(a), 2.93, 0.862 * sin(a)], matte(0x1f2724), 0.018); }
  for (const y of [0.04, 2.6]) torus(p, y > 1 ? 0.8 : 1.04, 0.03, soft(0x8fb4c4, 0.9), 0, y, 0).rotation.x = H;
  return { liquid: [-1.0, 1.2, 0.3], root: [0.3, 0.5, 0.5], lid: [0.6, 2.9, 0.4] };
}
export function prepHcl(p) {
  hotplate(p);
  const g = grp(p, 0, 0.6, 0);
  pool(g, 1.52, 0.06, 1.9, { opacity: 0.3 }); beaker(g, 0, 0, 0, { r: 1.62, h: 2.9 });
  const t = grp(g, -0.35, 0.35, 0.2); t.rotation.z = 0.16;
  const gl = new THREE.MeshPhysicalMaterial({ color: 0xcfe6ee, roughness: 0.06, transparent: true, opacity: 0.3, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide });
  for (let i = 0; i < 4; i++) rootBit(t, 0.08 * sin(i * 3), 0.28 + 0.24 * i, 0.12 + 0.05 * cos(i), 0.5, i * 1.1 - 0.5, 0.075);
  lathe(t, [[0, 0.07], [0.3, 0.12], [0.36, 0.34], [0.36, 1.45], [0, 1.45]], new THREE.MeshPhysicalMaterial({ color: 0xe9d98a, roughness: 0.1, transparent: true, opacity: 0.42, depthWrite: false }), 0, 0, 0).renderOrder = 4;
  lathe(t, [[0, 0], [0.28, 0.04], [0.41, 0.22], [0.43, 0.45], [0.43, 3.7]], gl, 0, 0, 0).renderOrder = 6; torus(t, 0.45, 0.04, glass(0x9fc4d4, 0.85), 0, 3.7, 0).rotation.x = H;
  thermo(g, 0.95, 0.15, 0.2, { len: 4.3, to: 0.55, rz: -0.1 });
  return { tube: [-0.95, 4.0, 0.2], root: [-0.45, 1.6, 0.6], bath: [1.6, 1.9, 0], thermo: [1.4, 4.5, 0.2], plate: [1.75, 0.3, 1.4] };
}
function bottleRed(p, x, z) {
  const g = grp(p, x, 0, z);
  lathe(g, [[0, 0.1], [0.6, 0.1], [0.64, 0.2], [0.64, 1.0], [0, 1.0]], new THREE.MeshPhysicalMaterial({ color: 0x9c1b3c, roughness: 0.15, clearcoat: 1 }), 0, 0, 0);
  lathe(g, [[0, 0], [0.66, 0], [0.72, 0.08], [0.72, 1.45], [0.34, 1.75], [0.3, 2.0]], new THREE.MeshPhysicalMaterial({ color: 0xcfe0e4, roughness: 0.06, transparent: true, opacity: 0.3, depthWrite: false, clearcoat: 1 }), 0, 0, 0).renderOrder = 5;
  cyl(g, 0.38, 0.38, 0.36, paint(0x2f3a36), 0, 2.15, 0);
  mesh(g, new THREE.CylinderGeometry(0.735, 0.735, 0.6, 48, 1, true, -0.9, 1.8), matte(0xfbf8ee, { side: THREE.DoubleSide }), 0, 0.7, 0);
}
export function prepStain(p) {
  const g = grp(p, -0.6, 0, 0.4); g.scale.setScalar(1.25); slideGlass(g);
  film(g, -0.55, 0, 0.75, 0xc0234d, 0.145);
  for (const [z, a] of [[-0.12, 0.3], [0.16, -0.15]]) rootBit(g, -0.55, 0.2, z, 0.55, a, 0.06, 0xc24a6e);
  const q = grp(g, -0.45, 0.85, 0); pipette(q, 0, 0, 0, { rot: -0.7, fill: 0xa71c42, o: 0.9 });
  drop(g, -0.52, 0.52, 0, 0.085);
  ball(g, -0.52, 0.52, 0, 0.09, 0.11, 0.09, new THREE.MeshPhysicalMaterial({ color: 0xa71c42, roughness: 0.1, clearcoat: 1 }));
  bottleRed(p, 3.0, -1.6);
  return { drop: [-1.25, 0.65, 0.4], root: [-1.3, 0.3, 0.5], slide: [1.0, 0.2, 1.4], bottle: [3.0, 2.3, -1.6] };
}
export function prepTease(p) {
  const g = grp(p); g.scale.setScalar(1.4); slideGlass(g);
  film(g, -0.5, 0, 0.95, 0xd45a7e, 0.145);
  for (let i = 0; i < 16; i++) { const a = i * 2.39996, k = 0.45 * sqrt((i + 0.5) / 16); rootBit(g, -0.5 + k * cos(a) * 1.3, 0.18, k * sin(a) * 0.8, 0.16, a * 1.7, 0.035, 0xb8325c); }
  needle(g, [-0.62, 0.2, 0.04], [-2.5, 1.5, 1.3]); needle(g, [-0.35, 0.2, -0.04], [1.5, 1.5, 1.2]);
  return { root: [-0.7, 0.25, 0], needleL: [-2.6, 1.6, 1.4], needleR: [1.6, 1.6, 1.3], slide: [1.8, 0.2, -1.1] };
}
export function prepPress(p) {
  const g = grp(p); g.scale.setScalar(1.45); slideGlass(g);
  film(g, -0.45, 0, 0.8, 0xc9436a, 0.145);
  cover(g, -1.1, 0.19, 0);
  filterPaper(g, -0.45, 0, 'rgba(206,90,120,.16)').position.y = 0.25;
  const q = grp(g, -0.45, 0.28, 0); q.rotation.z = -0.12; q.rotation.x = -0.06;
  cyl(q, 0.17, 0.17, 0.2, flesh(0xe58a92, { roughness: 0.75 }), 0, 0.12, 0); torus(q, 0.11, 0.055, flesh(0xe58a92), 0, 0.04, 0).rotation.x = H;
  cyl(q, 0.19, 0.19, 0.34, metal(0xc8ccc8), 0, 0.38, 0); for (const y of [0.27, 0.49]) torus(q, 0.192, 0.014, metal(0x8f9895), 0, y, 0).rotation.x = H;
  cyl(q, 0.18, 0.18, 2.3, paint(0xf2b824, { flatShading: true }), 0, 1.68, 0, 6);
  cyl(q, 0.045, 0.18, 0.42, matte(0xe0b27a), 0, 3.04, 0, 6); cyl(q, 0.002, 0.047, 0.11, matte(0x3a3a3a), 0, 3.3, 0, 12);
  return { eraser: [-0.65, 0.6, 0.3], pencil: [-0.1, 4.0, 0], paper: [0.5, 0.4, 0.7], cover: [-1.55, 0.3, 0.9], slide: [2.6, 0.2, 1.2] };
}
