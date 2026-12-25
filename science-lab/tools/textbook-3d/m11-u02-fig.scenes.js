// 중등 1-1 2단원 그림 가운데 기본 3D 목록에 없던 장면: 새 머리, 갈라진 숲, 감자밭, 뉴트리아, 누에, 다른 단원 장면 다시 찍기.
import { THREE } from './rig.js';
import { grp, box, cyl, tube, paint, matte, metal, mesh, torus } from './parts.js';
import { seed, ball } from './parts-water.js';
import { N, fbm, noise } from './parts-land.js';
import { blob, pipe, cap, ell, join, chain } from './parts-s51-u04.js';
import { species, leaf3, rng } from './parts-m11-u02-life.js';
import * as M from './parts-m11-u02.js';
const { car } = M;
import { potato } from './parts-s61-u03.js';
import { SCENES as A } from './s32-u02.scenes.js';
import { SCENES as B } from './s42-u04.scenes.js';
import { SCENES as C } from './s61-u03.scenes.js';
import { SCENES as D } from './s62-u02.scenes.js';
const PI = Math.PI, H = PI / 2, { sin, cos, abs, max, min, hypot } = Math;
const V = a => new THREE.Vector3(...a), Col = c => new THREE.Color(c), UP = V([0, 1, 0]);
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [9, 7], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const cl = t => max(0, min(1, t)), sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const vmat = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, ...o });
const tone = (hex, x, y, z, k = 0.3) => Col(hex).multiplyScalar(1 + k * fbm(x * 6 + z * 5, y * 6 - z * 3) + k * 0.6 * (noise(x * 34 + z * 29, y * 11) - 0.5));
const eye = (p, x, y, z, r) => { ball(p, x, y, z, r, r, r * 0.7, new THREE.MeshPhysicalMaterial({ color: 0x120d0a, roughness: 0.06, clearcoat: 1 })); ball(p, x + r * 0.25, y + r * 0.35, z + r * 0.62 * Math.sign(z || 1), r * 0.22, r * 0.22, r * 0.1, new THREE.MeshBasicMaterial({ color: 0xffffff })); };

// ── 새 머리: 깃털 색은 같고 부리만 다르다
function finch(p, kind) {
  const head = join(0.42, ell([0, 2.0, 0], [0.95, 0.86, 0.74]), cap([-0.25, 1.75, 0], [-0.9, 0.55, 0], 0.66, 0.86), ell([-0.55, 0.62, 0], [1.2, 0.72, 0.82]));
  const color = (x, y, z) => {
    let c = Col(0x8a6a4a);
    c.lerp(Col(0x5e4530), sm(2.3, 2.6, y));
    c.lerp(Col(0xe6d8bc), sm(1.72, 1.45, y) * sm(-1.0, -0.4, x));
    c.lerp(Col(0x4a3524), sm(0.11, 0.03, abs(y - 2.12 - 0.12 * x)) * sm(0.62, 0.72, abs(z)) * sm(-0.55, -0.2, x));
    if (y < 1.5) c.lerp(Col(0x5a4230), sm(0.62, 0.8, noise(x * 5 - y * 3, z * 9)) * sm(0.2, -0.6, x));
    return c.multiplyScalar(1 + 0.3 * fbm(x * 9 + z * 6, y * 9) + 0.22 * (noise(x * 40 + z * 33, y * 13) - 0.5));
  };
  blob(p, head, [-1.95, 0, -1], [1.05, 3.0, 1], 0.028, vmat(), color);
  const horn = (f, lo, hi, c1, c2) => blob(p, f, lo, hi, 0.018, vmat({ roughness: 0.34 }), (x, y, z) => Col(c1).lerp(Col(c2), sm(0.9, 2.4, x)).multiplyScalar(1 + 0.16 * fbm(x * 8, y * 8 + z * 6)));
  if (kind === 'thick') {
    horn(chain([[0.68, 2.08, 0, 0.44], [1.12, 2.02, 0, 0.33], [1.45, 1.86, 0, 0.19], [1.66, 1.66, 0, 0.05]], 0.14), [0.15, 1.3, -0.55], [1.8, 2.65, 0.55], 0x5b5148, 0x2e2925);
    horn(chain([[0.66, 1.68, 0, 0.3], [1.1, 1.63, 0, 0.2], [1.52, 1.62, 0, 0.05]], 0.1), [0.2, 1.3, -0.4], [1.65, 2.05, 0.4], 0xa08a6a, 0x5a4c3c);
  } else if (kind === 'thin') {
    horn(chain([[0.74, 2.02, 0, 0.19], [1.2, 1.99, 0, 0.09], [1.7, 1.94, 0, 0.022]], 0.05), [0.4, 1.7, -0.3], [1.8, 2.3, 0.3], 0x5b5148, 0x2e2925);
    horn(chain([[0.74, 1.8, 0, 0.12], [1.18, 1.86, 0, 0.055], [1.62, 1.89, 0, 0.016]], 0.03), [0.5, 1.6, -0.25], [1.7, 2.05, 0.25], 0xa08a6a, 0x5a4c3c);
  } else {
    horn(chain([[0.74, 2.05, 0, 0.23], [1.35, 2.0, 0, 0.12], [2.0, 1.84, 0, 0.07], [2.6, 1.58, 0, 0.022]], 0.06), [0.4, 1.4, -0.35], [2.7, 2.4, 0.35], 0x5b5148, 0x2e2925);
    horn(chain([[0.74, 1.79, 0, 0.14], [1.35, 1.82, 0, 0.07], [2.0, 1.68, 0, 0.04], [2.48, 1.52, 0, 0.015]], 0.04), [0.5, 1.3, -0.25], [2.6, 2.05, 0.25], 0xa08a6a, 0x5a4c3c);
  }
  for (const s of [-1, 1]) { torus(p, 0.155, 0.032, matte(0xd9c9a8), 0.34, 2.22, s * 0.685).rotation.y = s * 0.34; eye(p, 0.34, 2.22, s * 0.69, 0.13); }
  const r = rng(kind.length + 3);
  for (let i = 0; i < 5; i++) pipe(p, [[0.7, 1.93 - 0.02 * i, 0.3], [0.95, 1.9 - 0.05 * i, 0.46 + 0.02 * r()], [1.06, 1.82 - 0.07 * i, 0.52]], t => 0.008 * (1 - 0.8 * t), matte(0x2c231c), { n: 8, m: 5, ends: false });
  return { beak: [kind === 'long' ? 1.9 : 1.35, 1.95, 0.1], tip: [kind === 'long' ? 2.6 : 1.68, 1.7, 0] };
}

// ── 나무가 있는 땅
function soil(p, w, d, cx = 0, cz = 0) {
  box(p, w, 0.6, d, matte(0x835532), cx, -0.33, cz, 0.08);
  const g = new THREE.PlaneGeometry(w - 0.04, d - 0.04, 160, 130); g.rotateX(-H); const a = g.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const x = a.getX(i) + cx, z = a.getZ(i) + cz, c = Col(0x8fb45c).lerp(Col(0x6e9444), cl(0.5 + 2.4 * fbm(x * 1.4, z * 1.4))); c.multiplyScalar(0.9 + 0.2 * noise(x * 15, z * 15)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); mesh(p, g, vmat({ roughness: 1 }), cx, 0.006, cz);
}
function woods(p, x0, x1, z0, z1, nx, nz, q0 = 0) {
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const q = q0 + j * nx + i, x = x0 + (x1 - x0) * (i + 0.5) / nx + 0.34 * (seed(q + 2) - 0.5), z = z0 + (z1 - z0) * (j + 0.5) / nz + 0.34 * (seed(q + 7) - 0.5);
    const g = grp(p, x, 0, z); g.scale.setScalar(0.66); species(g, 0, 0, seed(q + 11) < 0.55 ? 1 : 0, q % 7);
  }
}
function road(p, x, z, w, d, along = 'z') {
  box(p, w, 0.06, d, matte(0x55585e), x, 0.02, z, 0.01);
  const L = along === 'z' ? d : w, n = Math.floor(L / 0.7);
  for (let i = 0; i < n; i++) { const u = -L / 2 + 0.35 + i * 0.7; box(p, along === 'z' ? 0.07 : 0.36, 0.012, along === 'z' ? 0.36 : 0.07, matte(0xf2f0e6), along === 'z' ? x : x + u, 0.056, along === 'z' ? z + u : z, 0.003); }
}
function deer(p, x, z, s = 1, turn = 0) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn;
  const body = join(0.2, ell([0, 0.86, 0], [0.62, 0.34, 0.27]), cap([0.42, 0.95, 0], [0.7, 1.45, 0], 0.17, 0.12), ell([0.82, 1.53, 0], [0.22, 0.17, 0.15]), cap([0.88, 1.5, 0], [1.12, 1.4, 0], 0.11, 0.06));
  const legs = []; for (const [lx, k] of [[-0.42, 1], [-0.36, -1], [0.36, 1], [0.42, -1]]) legs.push(chain([[lx, 0.82, k * 0.13, 0.13], [lx + (lx < 0 ? -0.08 : 0.02), 0.45, k * 0.14, 0.055], [lx + (lx < 0 ? -0.03 : 0.03), 0.04, k * 0.14, 0.042]], 0.06));
  blob(g, join(0.09, body, ...legs), [-0.8, 0, -0.45], [1.25, 1.8, 0.45], 0.025, vmat(), (x, y, z) => { const c = tone(0xb4824e, x, y, z); c.lerp(Col(0xe8d8bc), sm(0.74, 0.62, y) * sm(0.45, 0.55, y)); c.lerp(Col(0x3b2a1e), sm(1.06, 1.12, x) * sm(1.3, 1.38, y)); c.lerp(Col(0x4a3426), sm(0.12, 0.05, y)); return c; });
  for (const k of [-1, 1]) { const e = grp(g, 0.74, 1.66, k * 0.11); e.rotation.set(k * 0.45, 0, 0.25); ball(e, 0, 0.14, 0, 0.05, 0.16, 0.085, matte(0xa4774a)); ball(e, 0.035, 0.14, 0, 0.025, 0.11, 0.055, matte(0xe0bea0)); eye(g, 0.9, 1.57, k * 0.135, 0.032); }
  ball(g, -0.6, 0.94, 0, 0.1, 0.09, 0.09, matte(0xf0e6d4));
}
const roadForest = p => {
  soil(p, 12, 8);
  road(p, 0, 0, 2.1, 8, 'z');
  woods(p, -6, -1.8, -4, 1.0, 4, 4, 0); woods(p, -6, -3.6, 1.0, 3.8, 2, 2, 40);
  woods(p, 1.3, 6, -4, 3.8, 4, 6, 60);
  deer(p, -2.15, 2.3, 1.05, -0.15);
  car(p, 0.52, -1.6, 0xd2483a); car(p, -0.52, 1.5, 0x3f6f9f, PI);
  return { animal: [-1.7, 1.7, 2.3], road: [0, 0.1, 3.3], left: [-4, 1.2, 0], right: [3.8, 1.2, 0] };
};
const fragOne = p => {
  soil(p, 9, 9);
  woods(p, -4.4, 4.4, -4.4, 4.4, 7, 7, 3);
  deer(p, -1.2, 3.9, 0.95, 0.2); deer(p, 2.3, 4.0, 0.8, PI - 0.3);
  return { c1: [0, 1.4, 0] };
};
const fragFour = p => {
  soil(p, 10.6, 10.6);
  road(p, 0, 0, 1.6, 10.6, 'z'); road(p, -3.05, 0, 4.5, 1.6, 'x'); road(p, 3.05, 0, 4.5, 1.6, 'x');
  let q = 0; for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = sx * 3.05, z = sz * 3.05; woods(p, x - 2.2, x + 2.2, z - 2.2, z + 2.2, 3, 3, q); q += 13; }
  car(p, 0.36, -2.4, 0xd2483a); car(p, -0.36, 3.0, 0x3f6f9f, PI);
  deer(p, -2.2, 5.0, 0.95, 0.2); deer(p, 3.2, 5.0, 0.8, PI - 0.3);
  return { road: [0, 0.1, 4.2] };
};

// ── 감자밭
const LEAF = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(0.42, 0.12, 0.44, 0.72, 0, 1); s.bezierCurveTo(-0.44, 0.72, -0.42, 0.12, 0, 0); return s; })();
function spud(p, x, z, sd, { leaf = 0x4f8f34, stem = 0x6a9a44, flower = null, sick = false } = {}) {
  const r = rng(sd), g = grp(p, x, 0.04, z), geo = new THREE.ShapeGeometry(LEAF, 8), list = [];
  const a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.35 * a.getX(i) * a.getX(i) - 0.12 * a.getY(i) * a.getY(i));
  geo.computeVertexNormals();
  for (let s = 0; s < 6; s++) {
    const ang = s * 1.047 + r() * 0.6, L = 0.55 + 0.2 * r(), top = sick ? 0.42 : 0.86 + 0.2 * r();
    const pts = [[0, 0, 0], [0.25 * L * cos(ang), top * 0.75, 0.25 * L * sin(ang)], [0.7 * L * cos(ang), sick ? 0.22 : top, 0.7 * L * sin(ang)]];
    pipe(g, pts, t => 0.028 * (1 - 0.6 * t), matte(sick ? 0x5a4a2c : stem), { n: 14, m: 6 });
    const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal');
    for (const u of [0.55, 0.72, 0.88, 1]) for (const side of u === 1 ? [0] : [-1, 1]) list.push({ p: c.getPointAt(u), yaw: -ang + H + side * 1.1 + 0.3 * (r() - 0.5), pitch: sick ? 2.2 + 0.5 * r() : 1.25 + 0.35 * r(), s: 0.24 + 0.1 * r() });
  }
  const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.7, side: THREE.DoubleSide }), list.length), o = new THREE.Object3D(), col = new THREE.Color();
  list.forEach((l, i) => { o.position.copy(l.p); o.rotation.set(l.pitch, l.yaw, 0, 'YXZ'); o.scale.set(l.s, l.s, l.s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); col.set(sick ? [0x4a3318, 0x2e2212, 0x6b4a22, 0x5c5524][Math.floor(r() * 4)] : leaf).multiplyScalar(0.86 + 0.3 * r()); im.setColorAt(i, col); });
  g.add(im);
  if (flower && !sick) for (let i = 0; i < 5; i++) { const f = grp(g, 0.34 * (r() - 0.5), 1.08 + 0.1 * r(), 0.34 * (r() - 0.5)); for (let k = 0; k < 5; k++) ball(f, 0.06 * cos(k * 1.256), 0, 0.06 * sin(k * 1.256), 0.05, 0.02, 0.05, matte(flower)); ball(f, 0, 0.02, 0, 0.028, 0.028, 0.028, matte(0xf3c93a)); }
}
function tuber(p, x, z, s, color, turn, long = 1) {
  const g = potato(p, x, 0.72 * s + 0.05, z, s, false); g.rotation.y = turn; g.scale.x = s * long;
  g.traverse(o => { if (o.isMesh && o.material.color.getHex() === 0xd2aa68) o.material.color.set(color); });
}
function patch(p) {
  box(p, 7.4, 0.55, 5.6, matte(0x6e4628), 0, -0.3, 0, 0.08);
  for (let j = 0; j < 3; j++) { const m = cyl(p, 0.42, 0.42, 7.2, matte(0x8a5c36), 0, -0.14, -1.9 + 1.35 * j); m.rotation.z = H; }
  for (let i = 0; i < 260; i++) ball(p, (seed(i) - 0.5) * 7.2, 0.02 + (i % 3) * 0.01, (seed(i + 9) - 0.5) * 5.4, 0.05 + 0.04 * seed(i + 2), 0.035, 0.05, matte([0x7a5030, 0x936640, 0x60402a][i % 3]));
}
const potatoField = mixed => p => {
  patch(p);
  const V3 = [{ leaf: 0x4f8f34, flower: 0xf6f4ee }, { leaf: 0x2f6e3a, flower: 0x9a6fc0 }, { leaf: 0x84ab3c, flower: 0xe88aa6 }];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) {
    const q = j * 5 + i, k = mixed ? (i + j) % 3 : 0, v = V3[k];
    spud(p, -2.8 + 1.4 * i, -1.9 + 1.35 * j, 20 + q, mixed ? { ...v, sick: k === 0 } : { ...V3[0], sick: true });
  }
  for (let i = 0; i < 5; i++) {
    const x = -2.8 + 1.4 * i, k = mixed ? i % 3 : 0;
    tuber(p, x, 2.3, 0.4, [0xd2aa68, 0xb4604e, 0x8a5a86][k], mixed ? -0.2 : 0, mixed ? [1, 1.35, 0.82][k] : 1);
  }
  return { field: [0, 1.0, 0], tuber: [-2.8, 0.45, 2.5] };
};

// ── 뉴트리아: 물가에 사는 큰 설치류(주황빛 앞니, 흰 수염, 둥근 긴 꼬리)
const nutria = p => {
  const f = join(0.34, ell([-0.35, 0.95, 0], [1.25, 0.82, 0.72]), ell([0.5, 1.05, 0], [0.7, 0.68, 0.58]), ell([1.22, 1.3, 0], [0.55, 0.46, 0.43]), cap([1.35, 1.26, 0], [1.82, 1.12, 0], 0.33, 0.22));
  const legs = []; for (const k of [-1, 1]) { legs.push(chain([[0.62, 0.8, k * 0.4, 0.22], [0.82, 0.32, k * 0.46, 0.12], [1.02, 0.1, k * 0.48, 0.1]], 0.1)); legs.push(chain([[-0.95, 0.72, k * 0.46, 0.34], [-0.72, 0.28, k * 0.56, 0.15], [-0.34, 0.1, k * 0.58, 0.11]], 0.1)); }
  const color = (x, y, z) => { const c = tone(0x7c5a3c, x, y, z, 0.42); c.lerp(Col(0xa9865e), sm(0.86, 0.4, y)); c.lerp(Col(0xe9e2d2), sm(1.6, 1.74, x) * sm(1.34, 1.2, y)); c.lerp(Col(0x3a2c22), sm(0.22, 0.12, y)); return c; };
  blob(p, join(0.12, f, ...legs), [-1.85, 0, -0.95], [2.15, 2.0, 0.95], 0.028, vmat(), color);
  const r = rng(31), hair = new THREE.ConeGeometry(0.012, 1, 4); hair.translate(0, 0.5, 0);
  const list = []; while (list.length < 2600) { const x = -1.7 + 2.9 * r(), y = 0.55 + 1.3 * r(), z = -0.8 + 1.6 * r(), d = f(x, y, z); if (abs(d) < 0.045) { const e = 0.02, n = V([f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)]).normalize(); list.push({ p: V([x, y, z]).addScaledVector(n, -d - 0.01), d: V([-1, -0.25, 0]).addScaledVector(n, 0.55).normalize(), c: color(x, y, z).multiplyScalar(0.75 + 0.6 * r()), L: 0.09 + 0.09 * r() }); } }
  const im = new THREE.InstancedMesh(hair, new THREE.MeshStandardMaterial({ roughness: 0.6 }), list.length), o = new THREE.Object3D();
  list.forEach((h, i) => { o.position.copy(h.p); o.quaternion.setFromUnitVectors(UP, h.d); o.scale.set(1, h.L, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, h.c); }); p.add(im);
  pipe(p, [[-1.45, 0.75, 0], [-2.2, 0.3, 0.12], [-2.75, 0.11, 0.55], [-2.6, 0.08, 1.15]], t => 0.17 * (1 - 0.8 * t), matte(0x57463a), { n: 60, m: 14 });
  for (const k of [-1, 1]) {
    ball(p, 1.02, 1.74, k * 0.3, 0.12, 0.14, 0.06, matte(0x5c4230)); ball(p, 1.05, 1.74, k * 0.335, 0.07, 0.09, 0.03, matte(0xa9776a));
    eye(p, 1.46, 1.47, k * 0.36, 0.068);
    for (let i = 0; i < 6; i++) pipe(p, [[1.8, 1.14 - 0.02 * i, k * 0.14], [1.98, 1.16 - 0.06 * i, k * (0.5 + 0.02 * i)], [1.92, 0.98 - 0.09 * i, k * (0.78 + 0.02 * i)]], t => 0.008 * (1 - 0.6 * t), matte(0xf3eee2), { n: 16, m: 5, ends: false });
    for (let i = 0; i < 4; i++) { const tx = 1.02, tz = k * 0.48 + (i - 1.5) * 0.065; pipe(p, [[tx, 0.11, tz], [tx + 0.2, 0.05, tz + (i - 1.5) * 0.03]], t => 0.034 * (1 - 0.5 * t), matte(0x3a2c22), { n: 6, m: 6 }); }
    const th = box(p, 0.055, 0.2, 0.085, paint(0xe8821e, { roughness: 0.25 }), 1.9, 0.92, k * 0.052, 0.02); th.rotation.z = 0.25;
  }
  ball(p, 2.0, 1.2, 0, 0.085, 0.085, 0.15, matte(0x33261e));
  return { teeth: [1.92, 0.92, 0.1], tail: [-2.6, 0.2, 0.6], head: [1.3, 1.75, 0] };
};

// ── 누에: 뽕잎 위의 흰 애벌레
const silkworm = p => {
  const at = leaf3(p, [-2.6, 0.12, 0.2], [H, 0, -H + 0.12], { L: 5.2, W: 1.9, heart: true, serr: 0.09, cup: 0.04, droop: 0.02, wave: 0.02, base: '#3f8a2c', vein: '#b6d678', sd: 9 });
  const path = new THREE.CatmullRomCurve3([[-1.75, 0.52, -0.25], [-0.8, 0.5, 0.25], [0.15, 0.55, 0.32], [1.0, 0.68, 0.05], [1.5, 0.98, -0.12]].map(V), false, 'centripetal');
  const n = 12, parts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, q = path.getPointAt(t), tg = path.getTangentAt(t), R = 0.3 * (0.82 + 0.3 * sin(PI * t) + (i === 9 || i === 10 ? 0.12 : 0)) * (i === n ? 0.82 : 1); parts.push(ell([q.x, q.y, q.z], [R, R, R])); }
  const axis = path.getSpacedPoints(120);
  const color = (x, y, z) => { let bi = 0, bd = 1e9; axis.forEach((q, i) => { const d = (q.x - x) ** 2 + (q.y - y) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; bi = i; } }); const t = bi / 120, seg = (t * n) % 1; const c = tone(0xf1ecdc, x, y, z, 0.12); c.multiplyScalar(1 - 0.16 * sm(0.14, 0.02, abs(seg - 0.5))); if (y > path.getPointAt(t).y + 0.18) c.lerp(Col(0x8d8a80), sm(0.55, 0.75, noise(x * 9, z * 9)) * 0.8); return c; };
  blob(p, join(0.07, ...parts), [-2.2, 0.15, -0.75], [2.0, 1.5, 0.85], 0.022, vmat({ roughness: 0.55 }), color);
  const h = path.getPointAt(1), tg = path.getTangentAt(1);
  ball(p, h.x + tg.x * 0.25, h.y + tg.y * 0.25, h.z + tg.z * 0.25, 0.17, 0.16, 0.17, paint(0x6b4a30));
  for (const t of [0.08, 0.16, 0.28, 0.4, 0.52, 0.64, 0.78, 0.86, 0.93]) { const q = path.getPointAt(t), u = path.getTangentAt(t), side = V([-u.z, 0, u.x]).normalize(); for (const k of [-1, 1]) { const a = q.clone().addScaledVector(side, k * 0.22); ball(p, a.x, a.y - 0.24, a.z, 0.075, 0.09, 0.075, matte(0xd9d0ba)); } }
  const e = path.getPointAt(0.07); pipe(p, [[e.x, e.y + 0.22, e.z], [e.x - 0.08, e.y + 0.42, e.z], [e.x - 0.2, e.y + 0.5, e.z]], t => 0.05 * (1 - 0.85 * t), matte(0x8a7050), { n: 10, m: 8 });
  const m = path.getPointAt(0.5); return { body: [m.x, m.y + 0.25, m.z], leaf: at(0.75, 0.6) };
};

// ── 푸른곰팡이(붓 모양으로 갈라진 자루 끝에 홀씨가 구슬처럼 이어진다)
const penicillium = p => {
  const r = rng(12), stem = matte(0xd9ddd2), spore = [0x5f8f7a, 0x6fa48c, 0x8ab9a0, 0x4f7d6c];
  const brush = (x, z, h, k) => {
    tube(p, [[x, 0, z], [x + 0.12 * k, h * 0.5, z], [x, h, z]], 0.075, stem);
    for (const a of [-1, 0, 1]) { const top = [x + a * 0.42, h + 0.55 + 0.1 * r(), z + 0.2 * (r() - 0.5)]; tube(p, [[x, h - 0.02, z], [x + a * 0.3, h + 0.25, z], top], 0.055, stem);
      for (const b of [-1, 0, 1]) { const q = [top[0] + b * 0.14, top[1] + 0.36, top[2] + 0.1 * (r() - 0.5)]; tube(p, [top, q], 0.042, stem);
        const n = 5 + Math.floor(4 * r()), dx = a * 0.05 + b * 0.05; for (let i = 0; i < n; i++) { const R = 0.082 * (1 - 0.02 * i); ball(p, q[0] + dx * i + 0.02 * (r() - 0.5), q[1] + 0.09 + i * 0.145, q[2], R, R, R, matte(spore[Math.floor(r() * 4)])); } } }
  };
  brush(-1.25, 0, 1.3, 1); brush(0.5, -0.3, 2.1, -1); brush(1.95, 0.3, 0.9, 1);
  for (let i = 0; i < 16; i++) { const x = -2.4 + 4.8 * r(), z = -0.7 + 1.4 * r(); tube(p, [[x, 0.05, z], [x + 0.5 * (r() - 0.5), 0.1, z + 0.4 * (r() - 0.5)], [x + 1.1 * (r() - 0.5), 0.04, z + 0.8 * (r() - 0.5)]], 0.04, stem); }
  return { head: [0.5, 3.4, -0.3] };
};

const re = (S, n) => ({ ...S[n] });
export const SCENES = {
  'finch-thick': one(p => finch(p, 'thick'), { elev: 0.05, turn: 0.12, view: [7, 5], look: [0.2, 1.5, 0], ground: 0, px: 200 }),
  'finch-thin': one(p => finch(p, 'thin'), { elev: 0.05, turn: 0.12, view: [7, 5], look: [0.2, 1.5, 0], ground: 0, px: 200 }),
  'finch-long': one(p => finch(p, 'long'), { elev: 0.05, turn: 0.12, view: [7, 5], look: [0.2, 1.5, 0], ground: 0, px: 200 }),
  'road-forest': one(roadForest, { elev: 0.62, turn: -0.28, view: [16, 11], look: [0, 0.4, 0], px: 130, ground: 0.18 }),
  'frag-one': one(fragOne, { elev: 0.78, turn: 0, view: [13, 12], look: [0, 0.2, 0], px: 120, ground: 0.18 }),
  'frag-four': one(fragFour, { elev: 0.78, turn: 0, view: [13, 12], look: [0, 0.2, 0], px: 120, ground: 0.18 }),
  'potato-one': one(potatoField(false), { elev: 0.62, turn: -0.12, view: [10, 8], look: [0, 0.3, 0], px: 150, ground: 0.18 }),
  'potato-mix': one(potatoField(true), { elev: 0.62, turn: -0.12, view: [10, 8], look: [0, 0.3, 0], px: 150, ground: 0.18 }),
  'nutria': one(nutria, { elev: 0.2, turn: -0.42, view: [8, 5], look: [-0.2, 0.9, 0], px: 210 }),
  'slide-stain-blue': one(p => { M.slideGlass(p); M.film(p, -0.2, 0, 1.1); M.cover(p, -0.85, 0.2, 0, 0); M.pipette(p, -1.02, 0.55, 0.0, { fill: 0x1f4fbf, o: 0.95 }); M.puddle(p, -0.95, 0, 0.3, 0x2f62cc, 0.8); ball(p, -0.97, 0.36, 0, 0.055, 0.07, 0.055, M.soft(0x1f4fbf, 0.95)); return { dropper: [-1.7, 1.8, 0] }; }, { elev: 0.55, turn: -0.18, view: [8, 6], look: [-0.1, 0.7, 0], px: 180 }),
  'eco-bridge-front': { bleed: true, elev: 0.3, turn: 0.42, px: 170, view: [11.6, 7], look: [0, 1.4, 0], ground: 0, build: p => { p.parent.background = new THREE.Color(0xd4e8f2); return M.ecoBridge(p); } },
  'penicillium': one(penicillium, { elev: 0.12, turn: -0.12, view: [8.4, 8.6], look: [0, 2.6, 0], px: 180 }),
  'silkworm': one(silkworm, { elev: 0.72, turn: -0.12, view: [8, 6], look: [0, 0.4, 0], px: 190 }),
  'cut-forest': re(B, 'hu-cut'),
  'plastic': re(A, 'p-trash'),
  'bleach': re(D, 'coral-white'),
  'dye': re(C, 'celery-dye'),
  'cotton': re(C, 'cotton'),
};
