// 중등 1-1 2단원 생물 그림(동물·나무·잎·해바라기·미역). 하나로 이어진 겉면에 털·잎맥·잎 뭉치를 얹는다.
import { THREE } from './rig.js';
import { grp, box, cyl, torus, lathe, paint, matte, metal, mesh, line } from './parts.js';
import { N, fbm, noise, grass as landGrass } from './parts-land.js';
import { blob, pipe, cap, ell, join, chain, flesh } from './parts-s51-u04.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, hypot, floor, atan2 } = Math;
const V = a => new THREE.Vector3(...a), C = c => new THREE.Color(c), UP = new THREE.Vector3(0, 1, 0);
const lerp = (a, b, t) => a + (b - a) * t, cl = t => max(0, min(1, t)), sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const vmat = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, ...o });
const skin = (p, f, lo, hi, s, color, o) => blob(p, f, lo, hi, s, vmat(o), color);
const tone = (hex, x, y, z, k = 0.22) => C(hex).multiplyScalar(1 + k * fbm(x * 5 + z * 7, y * 5 - z * 3) + k * 0.5 * (noise(x * 31 + z * 17, y * 9) - 0.5));
const surfZ = (f, x, y, from = 1.4) => { for (let z = from; z > 0; z -= 0.004) if (f(x, y, z) < 0) return z; return 0; };

// 같은 모양을 여러 개 뿌리기. list = [{p, dir, roll, s:[x,y,z], c}]
function many(p, geo, list, o = {}) {
  const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.85, side: THREE.DoubleSide, ...o }), list.length), d = new THREE.Object3D(), c = new THREE.Color(), q = new THREE.Quaternion();
  list.forEach((it, i) => { d.position.copy(it.p.isVector3 ? it.p : V(it.p)); d.quaternion.setFromUnitVectors(UP, it.dir ? (it.dir.isVector3 ? it.dir : V(it.dir)).clone().normalize() : UP); if (it.roll) d.quaternion.multiply(q.setFromAxisAngle(UP, it.roll)); d.scale.set(...(it.s || [1, 1, 1])); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, c.set(it.c ?? 0xffffff)); });
  p.add(im); return im;
}
const hairGeo = w => { const g = new THREE.ConeGeometry(w, 1, 3); g.translate(0, 0.5, 0); return g; };
// 겉면의 꼭짓점에 짧은 털을 결 방향으로 눕혀 심는다
function coat(p, m, { n, len, w, flow, color, lift = 0.22, sd = 7, keep }) {
  const P = m.geometry.attributes.position, Nn = m.geometry.attributes.normal, K = m.geometry.attributes.color, r = rng(sd), list = [];
  for (let i = 0; i < n; i++) {
    const v = floor(r() * P.count), q = new THREE.Vector3().fromBufferAttribute(P, v), nn = new THREE.Vector3().fromBufferAttribute(Nn, v);
    if (keep && !keep(q.x, q.y, q.z)) continue;
    const d = V(flow(q.x, q.y, q.z)); d.addScaledVector(nn, -d.dot(nn)).normalize(); d.addScaledVector(nn, lift + 0.15 * r()); d.x += 0.25 * (r() - 0.5); d.y += 0.25 * (r() - 0.5); d.z += 0.25 * (r() - 0.5);
    const c = color ? C(color(q.x, q.y, q.z)) : new THREE.Color(K.getX(v), K.getY(v), K.getZ(v));
    const L = (typeof len === 'function' ? len(q.x, q.y, q.z) : len) * (0.7 + 0.6 * r());
    list.push({ p: q.addScaledVector(nn, -0.004), dir: d, s: [1, L, 1], c: c.multiplyScalar(0.86 + 0.34 * r()) });
  }
  return many(p, hairGeo(w), list, { side: THREE.FrontSide });
}
// 굵기가 뿌리에서 끝으로 가늘어지는 긴 털 한 올
function lock(p, pts, r, mat) {
  const c = new THREE.CatmullRomCurve3(pts.map(V)), g = new THREE.TubeGeometry(c, 14, 1, 5, false), a = g.attributes.position, q = new THREE.Vector3();
  for (let i = 0; i <= 14; i++) { const t = i / 14, o = c.getPointAt(t), k = r * (1 - 0.88 * t); for (let j = 0; j <= 5; j++) { const v = i * 6 + j; q.fromBufferAttribute(a, v).sub(o).multiplyScalar(k).add(o); a.setXYZ(v, q.x, q.y, q.z); } }
  return mesh(p, g, mat);
}
const hairMats = hex => [0.7, 1, 1.45].map(k => new THREE.MeshStandardMaterial({ color: C(hex).multiplyScalar(k), roughness: 0.6 }));

// ── 말·당나귀·노새(옆모습, 머리가 +x)
export function equine(p, kind) {
  const K = {
    horse: { s: 1, base: 0xa05a2c, dark: 0x241610, belly: 0xb8743e, muzzle: 0x3a2a24, hair: 0x2a1a12, ear: 0.4, mane: 'long', tail: 'full', head: 1, leg: 1, hoof: 1 },
    donkey: { s: 0.74, base: 0x918c86, dark: 0x6a645e, belly: 0xe4ded2, muzzle: 0xe8e2d6, hair: 0x39332e, ear: 0.94, mane: 'brush', tail: 'tuft', head: 1.13, leg: 0.88, hoof: 0.82 },
    mule: { s: 0.91, base: 0x6b4028, dark: 0x2c1c14, belly: 0x93684a, muzzle: 0xd5c4a8, hair: 0x1f140e, ear: 0.68, mane: 'brush', tail: 'full', head: 1.07, leg: 0.95, hoof: 0.9 },
  }[kind];
  const g = grp(p, 0, 0, 0); g.scale.setScalar(K.s);
  const D = kind === 'donkey', hk = K.head;
  const flat = (f, kz, zc = 0) => (x, y, z) => f(x, y, zc + (z - zc) * kz);
  const torso = join(0.3, ell([-0.02, 2.5, 0], [1.18, D ? 0.66 : 0.68, 0.5]), ell([0.78, 2.56, 0], [0.56, D ? 0.66 : 0.76, 0.43]), ell([-0.86, 2.7, 0], [0.66, D ? 0.62 : 0.72, 0.5]), cap([0.52, 2.98, 0], [0.88, D ? 3.0 : 3.12, 0], 0.18, 0.2));
  const muscles = join(0.08, ...[-1, 1].flatMap(k => [ell([0.86, 2.56, k * 0.27], [0.34, 0.56, 0.19]), ell([-0.95, 2.4, k * 0.27], [0.45, 0.6, 0.22])]));
  const neck = flat(chain([[0.92, 2.72, 0, 0.52], [1.34, 3.3, 0, 0.36], [1.82, 3.9, 0, 0.23]], 0.2), 1.45);
  const H0 = [1.9, 3.96], at = (dx, dy) => [H0[0] + dx * hk, H0[1] + dy * hk];
  const head = flat(join(0.13, chain([[...at(0, 0), 0, 0.27 * hk], [...at(0.26, -0.24), 0, 0.23 * hk], [...at(0.56, -0.56), 0, 0.14 * hk], [...at(0.76, -0.74), 0, 0.155 * hk]], 0.1), ell([...at(0.06, -0.25), 0], [0.27 * hk, 0.25 * hk, 0.21 * hk]), ell([...at(0.72, -0.84), 0], [0.13 * hk, 0.1 * hk, 0.15 * hk])), 1.28);
  const lg = K.leg, legs = [];
  const feet = [];
  for (const fr of [1, 0]) for (const k of [-1, 1]) {
    const x = fr ? 0.9 : -1.02, z = k * 0.27, sh = k < 0 ? -0.2 : 0.08, q = (dx, y, r, m = 1) => [x + dx + sh * m, y, z, r * lg];
    const pts = fr
      ? [[x - 0.02, 2.42, z * 0.7, 0.26], q(0.02, 1.95, 0.165, 0.3), q(0.05, 1.5, 0.11, 0.6), q(0.05, 1.3, 0.097, 0.7), q(0.07, 1.19, 0.125, 0.75), q(0.055, 1.07, 0.085, 0.8), q(0.05, 0.62, 0.068), q(0.05, 0.43, 0.082), q(0.06, 0.36, 0.1), q(0.1, 0.27, 0.074), q(0.14, 0.18, 0.085)]
      : [[x + 0.06, 2.5, z * 0.7, 0.36], q(0.14, 1.98, 0.23, 0.3), q(-0.08, 1.68, 0.15, 0.6), q(-0.3, 1.4, 0.105, 0.8), q(-0.24, 1.26, 0.125, 0.85), q(-0.2, 1.12, 0.082, 0.9), q(-0.14, 0.62, 0.07), q(-0.13, 0.43, 0.082), q(-0.12, 0.36, 0.1), q(-0.07, 0.27, 0.074), q(-0.02, 0.18, 0.085)];
    legs.push(chain(pts, 0.05)); feet.push([pts[pts.length - 1][0] + 0.02, z]);
  }
  const trunk = join(0.2, join(0.14, torso, muscles), neck), upper = join(0.1, trunk, head);
  const all = join(0.11, upper, ...legs);
  const nose = at(0.79, -0.79), eye = at(0.2, -0.04);
  const paintAt = (x, y, z) => {
    let c = C(K.base);
    if (kind === 'horse') c.lerp(C(K.dark), sm(1.45, 1.0, y));
    else { c.lerp(C(K.dark), 0.5 * sm(1.1, 0.5, y)); }
    c.lerp(C(K.belly), sm(2.2, 1.85, y) * sm(1.55, 1.85, y) * sm(1.0, 0.6, abs(x)) * (D ? 1 : 0.7));
    if (D) c.lerp(C(K.hair), sm(0.09, 0.03, abs(z)) * sm(2.95, 3.1, y) * sm(1.1, 0.8, x) + sm(0.09, 0.02, abs(x - 0.62 - (3.1 - y) * 0.1)) * sm(2.45, 2.8, y) * 0.45);
    const dm = hypot(x - nose[0], y - nose[1]);
    c.lerp(C(K.muzzle), sm(0.34 * hk, 0.22 * hk, dm) * sm(1.8, 2.0, x));
    c.lerp(C(D || kind === 'mule' ? 0xd8cfc0 : K.base), D || kind === 'mule' ? sm(0.17, 0.11, hypot(x - eye[0], y - eye[1])) * 0.8 : 0);
    return c.multiplyScalar(1 + 0.2 * fbm(x * 4 + z * 3, y * 4) + 0.16 * (noise(x * 34 + z * 40, y * 9 + x * 8) - 0.5));
  };
  const m = skin(g, all, [-1.9, 0.0, -0.65], [3.05 + 0.2, 4.45, 0.65], 0.027, paintAt);
  coat(g, m, { n: 26000, len: 0.075, w: 0.0075, flow: (x, y) => x > 1.3 && y > 3.0 ? [0.7, -0.7, 0] : y < 1.9 ? [0, -1, 0] : [-0.8, -0.6, 0], lift: 0.12 });
  // 발굽
  const horn = flesh(D ? 0x4a3c30 : 0x2e231c, { roughness: 0.35 });
  for (const [x, z] of feet) { const h = lathe(g, [[0, 0], [0.165, 0], [0.17, 0.018], [0.152, 0.05], [0.13, 0.11], [0.108, 0.17], [0.096, 0.2], [0.104, 0.215], [0, 0.22]], horn, x, 0, z, 36); h.scale.set(K.hoof, 1, K.hoof * 0.92); torus(g, 0.098 * K.hoof, 0.016, matte(D ? 0x8a8078 : 0x2a1c14), x - 0.004, 0.205, z).rotation.x = H; }
  // 눈·콧구멍·입
  for (const k of [1, -1]) {
    const z = surfZ((a, b, c) => head(a, b, c * k), eye[0], eye[1]) * k;
    mesh(g, new THREE.SphereGeometry(0.062, 24, 16), flesh(0x1c100a, { clearcoat: 1, roughness: 0.15 }), eye[0], eye[1], z - 0.022 * k).scale.set(1.15, 0.85, 0.7);
    mesh(g, new THREE.SphereGeometry(0.013, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), eye[0] - 0.012, eye[1] + 0.018, z + 0.022 * k);
    pipe(g, [[eye[0] - 0.09, eye[1], z - 0.015 * k], [eye[0] - 0.02, eye[1] + 0.062, z + 0.012 * k], [eye[0] + 0.085, eye[1] + 0.005, z - 0.02 * k]], t => 0.016 + 0.01 * sin(PI * t), matte(C(K.base).multiplyScalar(0.65)), { n: 14, m: 8 });
    pipe(g, [[eye[0] - 0.08, eye[1] - 0.01, z - 0.015 * k], [eye[0], eye[1] - 0.052, z], [eye[0] + 0.08, eye[1], z - 0.02 * k]], 0.012, matte(C(K.base).multiplyScalar(0.8)), { n: 12, m: 6 });
    const n0 = at(0.79, -0.73), nz = surfZ((a, b, c) => head(a, b, c * k), n0[0], n0[1]) * k;
    const hole = mesh(g, new THREE.SphereGeometry(1, 20, 14), flesh(0x120a08, { roughness: 0.6, clearcoat: 0 }), n0[0], n0[1], nz - 0.012 * k); hole.scale.set(0.032 * hk, 0.055 * hk, 0.022); hole.rotation.z = 0.75;
    torus(g, 0.05 * hk, 0.014, matte(C(K.muzzle).multiplyScalar(0.85)), n0[0], n0[1], nz - 0.012 * k).scale.set(0.75, 1.15, 1);
    const m0 = at(0.83, -0.87), m1 = at(0.68, -0.83), m2 = at(0.52, -0.72);
    pipe(g, [m0, m1, m2].map(([a, b]) => [a, b, surfZ((u, v, w) => head(u, v, w * k), a, b) * k + 0.004 * k]), 0.009, matte(0x241814), { n: 16, m: 6 });
  }
  // 귀
  let tip;
  for (const k of [-1, 1]) {
    const b = [...at(-0.04, 0.2), k * 0.13], L = K.ear, d = [k > 0 ? -0.22 : 0.06, 0.95, k * 0.22], n = hypot(...d), t = [0, 1, 2].map(i => b[i] + d[i] / n * L);
    const mid = [0, 1, 2].map(i => b[i] + (t[i] - b[i]) * 0.45);
    const shape = chain([[...b, 0.085], [...mid, 0.115 + 0.02 * (L > 0.5)], [...t, 0.016]], 0.05);
    const f = (x, y, z) => { const tt = cl((y - b[1]) / (t[1] - b[1])), zc = b[2] + (t[2] - b[2]) * tt, xc = b[0] + (t[0] - b[0]) * tt; const outer = shape(x, y, zc + (z - zc) * 1.7); const inner = ell([mid[0] + 0.015, mid[1] + 0.02, mid[2] + 0.07], [0.055, L * 0.36, 0.055])(x, y, z); return max(outer, -inner); };
    const lo = [0, 1, 2].map(i => min(b[i], t[i]) - 0.18), hi = [0, 1, 2].map(i => max(b[i], t[i]) + 0.18);
    const em = skin(g, f, lo, hi, 0.016, (x, y, z) => { const tt = (y - b[1]) / (t[1] - b[1]), zc = b[2] + (t[2] - b[2]) * tt, xc = mid[0]; const inside = z - zc > 0.012 && abs(x - (b[0] + (t[0] - b[0]) * tt)) < 0.06 && tt > 0.12 && tt < 0.82; return inside ? tone(D ? 0xd9c3b4 : 0x6a4232, x, y, z) : tt > 0.82 && K.ear > 0.5 ? C(K.hair) : tone(K.base, x, y, z); });
    coat(g, em, { n: 500, len: 0.05, w: 0.006, flow: () => d, sd: 31 + k });
    if (k > 0) tip = [t[0] * K.s, t[1] * K.s - 0.08, t[2]];
  }
  // 갈기와 앞머리
  const mats = hairMats(K.hair), r = rng(11), crest = new THREE.CatmullRomCurve3([[0.6, 3.14], [0.9, 3.36], [1.16, 3.62], [1.45, 3.9], [1.7, 4.12], [1.88, 4.19]].map(([a, b]) => new THREE.Vector3(a, b, 0)));
  if (K.mane === 'long') for (let i = 0; i < 460; i++) {
    const t = r(), q = crest.getPoint(t), z = 0.06 * (r() - 0.5), L = 0.2 + 0.2 * r() + 0.05 * sin(t * 9), side = r() < 0.86 ? 1 : -1;
    const sz = w => surfZ((a, b, c) => upper(a, b, c * side), w[0], w[1]) * side;
    const p1 = [q.x + 0.01, q.y - 0.05], p2 = [q.x - 0.03 + 0.05 * r(), q.y - L * 0.55], p3 = [q.x - 0.1 + 0.12 * r(), q.y - L];
    lock(g, [[q.x, q.y - 0.03, z], [p1[0], p1[1], (sz(p1) || 0.1 * side) + 0.03 * side], [p2[0], p2[1], (sz(p2) || 0.18 * side) + 0.022 * side], [p3[0], p3[1], (sz(p3) || 0.22 * side) + 0.016 * side]], 0.016, mats[floor(r() * 3)]);
  }
  else for (let i = 0; i < 520; i++) {
    const t = r(), q = crest.getPoint(t), T = crest.getTangent(t), z = 0.1 * (r() - 0.5), L = (D ? 0.2 : 0.27) * (0.75 + 0.35 * sin(PI * t)) * (0.85 + 0.3 * r());
    const nx = -T.y, ny = T.x;
    lock(g, [[q.x - nx * 0.06, q.y - ny * 0.06, z], [q.x + nx * L * 0.5, q.y + ny * L * 0.5, z * 1.1], [q.x + nx * L - T.x * 0.03 * r(), q.y + ny * L - T.y * 0.02, z * 1.2]], 0.013, mats[floor(r() * 3)]);
  }
  for (let i = 0; i < (K.mane === 'long' ? 80 : 40); i++) { const z = 0.16 * (r() - 0.5), a = at(-0.02 + 0.08 * r(), 0.24), L = K.mane === 'long' ? 0.36 + 0.14 * r() : 0.15; lock(g, K.mane === 'long' ? [[a[0], a[1], z], [a[0] + 0.19, a[1] + 0.01, z * 1.4 + 0.08], [a[0] + 0.24 + 0.08 * r(), a[1] - L * 0.55, z + 0.17]] : [[a[0], a[1] - 0.03, z], [a[0] + 0.05, a[1] + L * 0.6, z], [a[0] + 0.09, a[1] + L, z * 1.2]], 0.014, mats[floor(r() * 3)]); }
  // 꼬리
  if (K.tail === 'full') {
    pipe(g, [[-1.38, 2.95, 0], [-1.62, 2.82, 0], [-1.76, 2.45, 0]], t => 0.11 - 0.05 * t, matte(K.hair), { n: 20, m: 12 });
    for (let i = 0; i < 620; i++) { const u = r(), a = [-1.5 - 0.22 * u + 0.07 * (r() - 0.5), 2.92 - 0.45 * u, 0.12 * (r() - 0.5)], end = 0.5 + 1.0 * r(), sw = r() - 0.5; lock(g, [a, [a[0] - 0.24 - 0.14 * r(), a[1] - 0.28, a[2] + 0.22 * sw], [-1.86 - 0.3 * r(), max(end + 0.55, 1.4), 0.34 * sw], [-1.78 - 0.32 * r(), end, 0.42 * (r() - 0.5)]], 0.012, mats[floor(r() * 3)]); }
  } else {
    pipe(g, [[-1.4, 2.9, 0], [-1.74, 2.66, 0], [-1.82, 2.1, 0], [-1.84, 1.55, 0]], t => 0.085 - 0.04 * t, matte(K.base), { n: 40, m: 12 });
    const path = new THREE.CatmullRomCurve3([[-1.4, 2.9, 0], [-1.74, 2.66, 0], [-1.82, 2.1, 0], [-1.84, 1.55, 0]].map(V));
    many(g, hairGeo(0.007), N(1100, () => { const t = r(), q = path.getPointAt(t), a = r() * T2, R = 0.08 - 0.038 * t; return { p: [q.x + R * cos(a), q.y, q.z + R * sin(a)], dir: [0.5 * cos(a) - 0.2, -1, 0.5 * sin(a)], s: [1, 0.07 + 0.06 * r(), 1], c: C(K.base).multiplyScalar(0.8 + 0.4 * r()) }; }));
    for (let i = 0; i < 260; i++) { const a = [-1.83 + 0.06 * (r() - 0.5), 1.42 + 0.34 * r(), 0.06 * (r() - 0.5)], sw = r() - 0.5; lock(g, [a, [a[0] - 0.05 + 0.2 * sw, a[1] - 0.28, 0.2 * (r() - 0.5)], [a[0] - 0.06 + 0.3 * sw, a[1] - 0.5 - 0.2 * r(), 0.26 * (r() - 0.5)]], 0.013, mats[floor(r() * 3)]); }
  }
  return { ear: tip, tail: [-1.8 * K.s, 1.7 * K.s, 0.2], body: [0, 2.5 * K.s, 0.55 * K.s], head: [2.3 * K.s, 3.6 * K.s, 0.25] };
}

// ── 여우(네 발로 선 옆모습, 머리는 +x이고 보는 사람 쪽으로 조금 돌림)
const taper = pts => chain(pts, 0.012);
export function fox(p, kind) {
  const A = kind === 'arctic';
  const base = A ? 0xeeece6 : 0xd7a768, back = A ? 0xcfcdca : 0xbd8c50, pale = A ? 0xfbfaf7 : 0xf4e6c8;
  const dy = A ? -0.26 : 0, up = y => y > 0.55 ? y + dy : y * (0.55 + dy) / 0.55;
  const fat = A ? 1.16 : 0.9;
  const trunk = join(0.26, ell([0.55, 1.38 + dy, 0], [0.5, 0.54 * fat, 0.34 * fat]), taper([[0.45, 1.44 + dy, 0, 0.4 * fat], [-0.05, 1.45 + dy, 0, 0.34 * fat], [-0.55, 1.47 + dy, 0, 0.38 * fat]]), ell([-0.64, 1.42 + dy, 0], [0.4, 0.44 * fat, 0.33 * fat]));
  const neck = taper([[0.68, 1.56 + dy, 0, 0.34 * fat], [0.95, 1.86 + dy, 0.03, 0.25 * fat], [1.16, 2.12 + dy, 0.08, 0.22 * fat]]);
  const legs = [], paws = [], toes = [];
  for (const k of [-1, 1]) {
    const z = k * 0.22, sh = k < 0 ? -0.26 : 0.1, t = A ? 1.15 : 0.9;
    const F = [[0.66, 1.28, 0.19], [0.68 + sh * 0.4, 0.86, 0.1], [0.67 + sh * 0.7, 0.55, 0.076], [0.7 + sh, 0.2, 0.07], [0.76 + sh, 0.1, 0.075]];
    const B = [[-0.6, 1.36, 0.27], [-0.4 + sh * 0.4, 0.96, 0.15], [-0.68 + sh * 0.7, 0.66, 0.095], [-0.8 + sh, 0.5, 0.078], [-0.72 + sh, 0.18, 0.064], [-0.66 + sh, 0.1, 0.072]];
    for (const L of [F, B]) { legs.push(taper(L.map(([x, y, r], i) => [x, up(y), z * (i ? 1 : 0.6), r * (i ? t : 1)]))); const e = L[L.length - 1]; paws.push(ell([e[0] + 0.07, 0.085, z], [0.15, 0.085, 0.105])); for (const d of [-0.035, 0.035]) toes.push(cap([e[0] + 0.14, 0.14, z + d], [e[0] + 0.25, 0.03, z + d], 0.008)); }
  }
  const core = join(0.13, join(0.16, trunk, neck), join(0.015, ...legs, ...paws));
  const f = (x, y, z) => { let d = core(x, y, z) + 0.012 * fbm(x * 6 + z * 5, y * 6 - z * 2); for (const t of toes) d = max(d, -t(x, y, z)); return d; };
  const col = (x, y, z) => {
    let c = C(base);
    c.lerp(C(back), sm(1.55 + dy, 1.85 + dy, y) * sm(0.95, 0.5, x));
    c.lerp(C(pale), max(sm(1.35 + dy, 1.05 + dy, y) * sm(0.45, 0.7, y), sm(0.75, 1.05, x) * sm(1.9 + dy, 1.55 + dy, y) * sm(0.8, 1.1, y)));
    return c.multiplyScalar(1 + 0.2 * fbm(x * 5 + z * 3, y * 5) + 0.14 * (noise(x * 30 + z * 36, y * 30) - 0.5));
  };
  const m = skin(p, f, [-1.4, -0.02, -0.75], [1.6, 2.5 + dy, 0.75], 0.02, col);
  coat(p, m, { n: 34000, w: 0.0085, len: (x, y) => y < 0.3 ? 0.035 : y < 0.95 + dy ? 0.05 : x > 0.6 && y < 1.85 + dy ? (A ? 0.17 : 0.11) : (A ? 0.14 : 0.075), flow: (x, y) => y < 0.95 + dy ? [0, -1, 0] : x > 0.75 ? [-0.5, -1, 0] : [-1, -0.45, 0], lift: A ? 0.24 : 0.14 });
  // 꼬리: 엉덩이에서 뒤로 내려뜨린 모양
  const T = A ? [[-0.85, 1.5 + dy, 0], [-1.3, 1.34 + dy, 0.05], [-1.66, 1.04 + dy, 0.1], [-1.9, 0.72 + dy, 0.14], [-2.1, 0.55 + dy, 0.16]] : [[-0.9, 1.52, 0], [-1.3, 1.34, 0.04], [-1.56, 1.0, 0.08], [-1.7, 0.66, 0.1], [-1.82, 0.42, 0.12]];
  const R = A ? [0.16, 0.31, 0.34, 0.27, 0.09] : [0.09, 0.17, 0.2, 0.17, 0.05];
  const curve = new THREE.CatmullRomCurve3(T.map(V));
  const tc = taper(N(17, i => { const t = i / 16, q = curve.getPoint(t), j = t * 4, a = floor(j), b = min(4, a + 1); return [q.x, q.y, q.z, lerp(R[a], R[b], j - a)]; }));
  const tail = (x, y, z) => tc(x, y, z) + 0.03 * fbm(x * 8 + y * 5, z * 8);
  const black = x => !A && x < -1.62;
  const tm = skin(p, tail, [-2.5, 0.0, -0.45], [-0.65, 2.0, 0.6], 0.022, (x, y, z) => black(x) ? tone(0x3f3026, x, y, z) : tone(A ? 0xe6e4df : 0xcf9e5e, x, y, z));
  const along = (x, y, z) => { let best = 0, d = 9; for (let i = 0; i <= 20; i++) { const q = curve.getPoint(i / 20), v = hypot(q.x - x, q.y - y, q.z - z); if (v < d) { d = v; best = i / 20; } } const t = curve.getTangent(best); return [t.x, t.y, t.z]; };
  coat(p, tm, { n: 11000, w: 0.0095, len: A ? 0.2 : 0.13, flow: along, lift: 0.26, sd: 19 });
  // 머리: 따로 만들어 보는 쪽으로 돌린다. 머리 안 좌표는 +x가 주둥이
  const head = grp(p, 1.26, 2.3 + dy, 0.1); head.rotation.y = -0.62; head.rotation.z = -0.05;
  const nx = A ? 0.56 : 0.64;
  const hf = join(0.09, join(0.13, ell([0, 0.02, 0], [A ? 0.4 : 0.36, A ? 0.34 : 0.31, A ? 0.36 : 0.31]), ell([0.02, -0.11, -0.17], [0.23, 0.18, A ? 0.2 : 0.15]), ell([0.02, -0.11, 0.17], [0.23, 0.18, A ? 0.2 : 0.15]), ell([-0.22, -0.1, 0], [0.26, 0.26, 0.24])),
    taper([[0.18, -0.07, 0, 0.17], [0.4, -0.12, 0, 0.105], [nx, -0.155, 0, 0.062]]));
  const eyeXY = [0.29, 0.045];
  const eyes = [1, -1].map(k => { let z = 0.6; while (z > 0 && hf(eyeXY[0], eyeXY[1], z * k) > 0) z -= 0.003; return [eyeXY[0], eyeXY[1], z * k]; });
  const sockets = eyes.map(([x, y, z]) => ell([x + 0.012, y, z], [0.062, 0.048, 0.05]));
  const hf2 = (x, y, z) => { let d = hf(x, y, z); for (const s of sockets) d = max(d, -s(x, y, z)); return d; };
  const hcol = (x, y, z) => {
    let c = C(base);
    c.lerp(C(back), sm(0.12, 0.28, y) * sm(0.14, 0.02, abs(z)));
    c.lerp(C(pale), max(sm(-0.08, -0.18, y), sm(0.3, 0.42, x) * sm(-0.06, -0.14, y)));
    if (!A) c.lerp(C(pale), sm(0.13, 0.07, hypot(x - eyeXY[0] + 0.01, (y - eyeXY[1] - 0.02) * 1.2)) * 0.9);
    if (!A) c.lerp(C(0x8a5c38), sm(0.035, 0.008, abs(y - (eyeXY[1] - (x - eyeXY[0]) * 0.55))) * sm(eyeXY[0] + 0.03, eyeXY[0] + 0.1, x) * sm(0.5, 0.42, x));
    return c.multiplyScalar(1 + 0.16 * fbm(x * 8 + z * 5, y * 8));
  };
  const hm = skin(head, hf2, [-0.55, -0.45, -0.5], [nx + 0.12, 0.45, 0.5], 0.012, hcol);
  coat(head, hm, { n: 15000, w: 0.0055, len: (x, y, z) => x > 0.28 ? 0.028 : x < -0.05 && y < 0 ? (A ? 0.15 : 0.085) : (A ? 0.08 : 0.048), flow: (x, y, z) => [x - nx - 0.2, y + 0.12, z * 0.8], lift: A ? 0.2 : 0.12, keep: (x, y, z) => !eyes.some(([a, b, c]) => hypot(x - a, y - b, z - c) < 0.082), sd: 23 });
  for (const [x, y, z] of eyes) {
    const k = Math.sign(z), eye = grp(head, x - 0.004, y, z - 0.034 * k);
    mesh(eye, new THREE.SphereGeometry(0.047, 24, 16), flesh(A ? 0x3a2410 : 0x24140a, { clearcoat: 1, roughness: 0.1 }), 0, 0, 0).scale.set(1.15, 0.82, 0.85);
    mesh(eye, new THREE.SphereGeometry(0.0095, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.008, 0.015, 0.042 * k);
    const lid = matte(0x241812);
    pipe(eye, [[-0.07, -0.012, 0.018 * k], [-0.008, 0.038, 0.04 * k], [0.055, 0.004, 0.022 * k]], 0.0085, lid, { n: 16, m: 8 });
    pipe(eye, [[-0.07, -0.012, 0.018 * k], [0.0, -0.038, 0.035 * k], [0.055, 0.004, 0.022 * k], [0.095, -0.028, 0.0]], t => 0.0075 * (1 - 0.4 * t), lid, { n: 18, m: 8 });
  }
  mesh(head, new THREE.SphereGeometry(0.062, 24, 18), flesh(0x1c1412, { roughness: 0.45 }), nx + 0.05, -0.14, 0).scale.set(0.9, 0.82, 1);
  for (const k of [-1, 1]) { mesh(head, new THREE.SphereGeometry(0.014, 10, 8), matte(0x000000), nx + 0.1, -0.14, k * 0.032); const lip = [[nx + 0.055, -0.205, k * 0.012], [nx - 0.08, -0.222, k * 0.07], [nx - 0.24, -0.215, k * 0.12], [nx - 0.31, -0.19, k * 0.145]]; pipe(head, lip, 0.0065, matte(0x3a2620), { n: 16, m: 6 }); }
  const r = rng(3);
  for (const k of [-1, 1]) for (let i = 0; i < 11; i++) { const a = [nx - 0.02 - 0.12 * r(), -0.15 - 0.05 * r(), k * (0.055 + 0.04 * r())], L = 0.2 + 0.24 * r(); lock(head, [a, [a[0] - L * 0.2, a[1] + 0.03 * (r() - 0.6), a[2] + k * L * 0.6], [a[0] - L * 0.55, a[1] - 0.11 * r(), a[2] + k * L * 0.9]], 0.0036, matte(A ? 0x9a948c : 0x5a4232)); }
  // 귀: 앞(+x)이 오목한 귓바퀴
  const L = A ? 0.27 : 0.9, W = A ? 0.15 : 0.27, lean = A ? 0.42 : 0.5;
  let tip;
  for (const k of [-1, 1]) {
    const O = [-0.1, A ? 0.24 : 0.2, k * (A ? 0.22 : 0.17)];
    const loc = (x, y, z) => { const a = x - O[0], b = y - O[1], c = z - O[2], u = c * cos(lean) - k * b * sin(lean), v = k * c * sin(lean) + b * cos(lean); return [u, v, a + 0.08 * v]; };
    const half = v => A ? W * sqrt(max(0, 1 - (max(0, v) / L) ** 2.6)) : W * (1 - cl(v / L) ** 1.8) * (0.74 + 0.55 * sin(PI * cl(v / L * 0.88)));
    const fe = (x, y, z) => { const [u, v, w] = loc(x, y, z), ww = w + 0.1 * (u / W) ** 2 * -0.9 + 0.03; const outline = max(abs(u) - half(v), v - L, -v - 0.09) * 0.7; const cup = ell([0.075, L * 0.45, 0], [0.075, L * 0.4, W * 0.62]); return max(max(outline, abs(ww) - 0.045) - 0.018, -cup(ww, v, u)); };
    const inner = (x, y, z) => { const [u, v, w] = loc(x, y, z); return w > -0.02 && abs(u) < half(v) * 0.68 && v > 0.03 && v < L * 0.84; };
    const em = skin(head, fe, [O[0] - 0.35, O[1] - 0.15, O[2] - (L * 0.6 + 0.3)], [O[0] + 0.3, O[1] + L + 0.1, O[2] + (L * 0.6 + 0.3)], 0.011, (x, y, z) => { const [u, v] = loc(x, y, z); return inner(x, y, z) ? tone(A ? 0xbfa396 : 0xdca48e, x, y, z, 0.3) : !A && v > L * 0.86 ? tone(0x9a7248, x, y, z) : tone(base, x, y, z); });
    coat(head, em, { n: A ? 1800 : 3600, w: 0.0055, len: A ? 0.06 : 0.035, flow: () => [-0.1, cos(lean), k * sin(lean)], keep: (x, y, z) => !inner(x, y, z), sd: 41 + k });
    const at = (u, v, w) => [O[0] + w - 0.08 * v, O[1] + v * cos(lean) - k * u * sin(lean), O[2] + u * cos(lean) + k * v * sin(lean)];
    for (let i = 0; i < 60; i++) { const s = r() < 0.5 ? -1 : 1, v = 0.02 + r() * L * (A ? 0.5 : 0.55), u = s * half(v) * (0.5 + 0.3 * r()); lock(head, [at(u, v, 0.0), at(u * 0.5, v + 0.06 + 0.05 * r(), 0.05), at(u * 0.15, v + 0.1 + (A ? 0.03 : 0.12) * r(), 0.045)], 0.0045, matte(A ? 0xfbf8f2 : 0xfaf0da)); }
    if (k > 0) tip = at(0, L * 0.66, 0.05);
  }
  p.updateMatrixWorld(true);
  const w = q => { const v = head.localToWorld(V(q)); return [v.x, v.y, v.z]; };
  return { ear: w(tip), nose: w([nx + 0.08, -0.14, 0]), tail: [T[2][0], T[2][1], 0.4] };
}
// 여우 발밑의 눈·모래
export function foxGround(p, kind) {
  const A = kind === 'arctic';
  const f = (x, y, z) => max((hypot((x + 0.25) / 2.0, y / 0.13, z / 0.85) - 1) * 0.12 + 0.012 * fbm(x * 3, z * 3), -y - 0.02);
  const g = grp(p, 0, -0.11, 0);
  skin(g, f, [-2.4, -0.04, -1.0], [1.9, 0.18, 1.0], 0.03, (x, y, z) => A ? C(0xf4f8fc).lerp(C(0xccdcec), cl(0.4 + 2.4 * fbm(x * 2.5, z * 2.5))) : C(0xe8cb92).lerp(C(0xcfa86a), cl(0.5 + 1.8 * fbm(x * 2, z * 5) + 1.2 * (noise(x * 40, z * 40) - 0.5))), { roughness: 0.95 });
}

// ── 잎 한 장: 길이 +y, 너비 x, 앞면 +z. 두께가 있고 가장자리에서 얇아진다
function bladeGeo({ L, w, z = () => 0, th = () => 0.02, nu = 120, nv = 24, side = 1 }) {
  const g = new THREE.PlaneGeometry(1, 1, nv, nu), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const v = a.getX(i) * 2, u = a.getY(i) + 0.5; a.setXYZ(i, v * w(u, v), u * L, z(u, v) + side * th(u, v) / 2 * (1 - abs(v) ** 6)); }
  if (side < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } }
  g.computeVertexNormals(); return g;
}
function leafTex(base, vein, { n = 8, seed: s = 5, mid = 0.025, slope = 0.16 } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 1024; const x = c.getContext('2d'), r = rng(s);
  x.fillStyle = base; x.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.5 ? 'rgba(255,255,210,.05)' : 'rgba(0,40,0,.06)'; x.beginPath(); x.ellipse(r() * 512, r() * 1024, 4 + 14 * r(), 4 + 14 * r(), 0, 0, T2); x.fill(); }
  x.strokeStyle = 'rgba(215,238,160,.13)'; x.lineWidth = 1.4;
  const pts = N(1500, () => [r() * 512, r() * 1024]);
  for (const [a, b] of pts) { const near = pts.filter(([c2, d]) => (c2 - a) ** 2 + (d - b) ** 2 < 2200).slice(0, 4); for (const [c2, d] of near) { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); } }
  x.strokeStyle = vein; x.lineCap = 'round';
  const Y = u => 1024 * (1 - u);
  x.lineWidth = 512 * mid; x.beginPath(); x.moveTo(256, Y(0)); x.lineTo(256, Y(0.6)); x.stroke(); x.lineWidth = 512 * mid * 0.5; x.beginPath(); x.moveTo(256, Y(0.6)); x.lineTo(256, Y(0.97)); x.stroke();
  for (let k = 0; k < n; k++) for (const sd of [-1, 1]) { const u = 0.06 + (k + (sd > 0 ? 0.4 : 0)) * 0.84 / n; x.lineWidth = 7 - 3.5 * k / n; x.beginPath(); x.moveTo(256, Y(u)); x.quadraticCurveTo(256 + sd * 130, Y(u + slope * 0.45), 256 + sd * 238, Y(u + slope)); x.stroke(); x.lineWidth = 2.6; for (const t of [0.35, 0.62]) { const px = 256 + sd * 238 * t, py = Y(u + slope * (t * 0.85 + 0.03)); x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + sd * 30, py - 10, px + sd * 62, py - 62 * slope); x.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function leaf3(p, pos, rot, { L = 2, W = 0.66, serr = 0.05, heart = false, wave = 0.035, cup = 0.2, droop = 0.12, base = '#4c9436', vein = '#a6c862', back = 0x7aa858, n = 8, sd = 5 } = {}) {
  const g = grp(p, ...pos); g.rotation.set(...rot);
  const width = u => W * (heart ? (u < 0.3 ? sqrt(max(0, 1 - ((0.3 - u) / 0.32) ** 2)) : Math.pow(max(0, cos(H * (u - 0.3) / 0.7)), 0.95)) : Math.pow(max(0, sin(PI * min(1, u * 0.985 + 0.004))), 0.85) * (1 - 0.3 * u)) * (1 + serr * sin(u * 150) * 0.3 * sm(0.05, 0.2, u) * sm(1, 0.9, u)) + 0.006;
  const z = (u, v) => cup * v * v * width(u) - droop * u * u * L * 0.5 + wave * sin(u * 17 + (v > 0 ? 0 : 2)) * v * v + 0.018 * sin(u * 25 - abs(v) * 7) * abs(v) * (1 - abs(v));
  const w = u => width(u), th = (u, v) => 0.022 + 0.03 * sm(0.2, 0, abs(v)) * (1 - u);
  const map = leafTex(base, vein, { n, seed: sd });
  mesh(g, bladeGeo({ L, w, z, th, side: 1 }), new THREE.MeshPhysicalMaterial({ map, roughness: 0.52, clearcoat: 0.3, clearcoatRoughness: 0.4 }));
  mesh(g, bladeGeo({ L, w, z, th, side: -1 }), new THREE.MeshStandardMaterial({ color: back, roughness: 0.8 }));
  const vm = flesh(C(vein).getHex(), { roughness: 0.6, clearcoat: 0.1 });
  const P = (u, v, lift) => [v * width(u), u * L, z(u, v) + lift];
  pipe(g, N(16, i => P(i / 15 * 0.96, 0, 0.022)), t => L * 0.012 * (1 - 0.85 * t), vm, { n: 60, m: 10 });
  for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const u = 0.06 + (k + (s > 0 ? 0.4 : 0)) * 0.84 / n; pipe(g, N(9, i => { const t = i / 8 * 0.9; return P(min(0.98, u + 0.16 * (0.9 * t + 0.1 * t * t)), s * t * 0.93, 0.02); }), t => L * 0.0048 * (1 - 0.8 * t), vm, { n: 24, m: 6, ends: false }); }
  g.updateMatrixWorld(true);
  return (u, v) => { const q = V(P(u, v, 0.03)).applyMatrix4(g.matrixWorld); return [q.x, q.y, q.z]; };
}
export function leafFig(p) {
  const g = grp(p, -1.9, 0.62, 0); g.rotation.set(-H, 0, -H);
  const at = leaf3(g, [0, 0, 0], [0, 0, 0], { L: 4.6, W: 1.5, serr: 0.09, cup: 0.14, droop: 0.02, n: 8 });
  pipe(p, [[-3.2, 0.42, 0.16], [-2.6, 0.56, 0.03], [-1.9, 0.63, 0]], t => 0.075 - 0.012 * t, flesh(0x7da83e), { n: 30, m: 14 });
  mesh(p, new THREE.CircleGeometry(0.07, 20), matte(0xb7cf7e), -3.203, 0.42, 0.161).rotation.y = -H + 0.3;
  return { blade: at(0.42, 0.55), vein: at(0.55, 0), stalk: [-2.9, 0.55, 0.08] };
}

// ── 해바라기 한 포기와 흙 속 뿌리
export function wholePlant(p) {
  const r = rng(9);
  box(p, 4.6, 1.9, 0.9, matte(0x76502f), 0, -0.95, -0.56, 0.05);
  const soil = c => N(1100, () => ({ p: [-2.24 + 4.48 * r(), -1.86 + 1.76 * r(), -0.11], dir: [r() - 0.5, r() - 0.5, r() - 0.5], s: [0.5 + r(), 0.4 + r() * 0.8, 0.5 + r()], c: C([0x8a6038, 0x5f3d22, 0x9a7048, 0x4e3220, 0xb08a60][floor(r() * 5)]) }));
  many(p, new THREE.DodecahedronGeometry(0.035), soil(), { roughness: 1 });
  many(p, new THREE.DodecahedronGeometry(0.06), N(34, () => ({ p: [-2.1 + 4.2 * r(), -1.75 + 1.4 * r(), -0.11], dir: [r() - 0.5, 1, r() - 0.5], s: [1 + r(), 0.6 + 0.5 * r(), 0.5], c: C(0xb9a78c).multiplyScalar(0.7 + 0.4 * r()) })), { roughness: 0.9 });
  box(p, 4.62, 0.13, 0.92, matte(0x6b4526), 0, -0.035, -0.56, 0.05);
  many(p, hairGeo(0.014), N(700, () => ({ p: [-2.26 + 4.52 * r(), 0.02, -0.96 + 0.86 * r()], dir: [(r() - 0.5) * 0.7, 1, (r() - 0.5) * 0.5], s: [1, 0.06 + 0.14 * r(), 1], c: C([0x6f9c3c, 0x86b04a, 0x5b8a32][floor(r() * 3)]) })));
  const rm = flesh(0xf0e4c4, { roughness: 0.7, clearcoat: 0.1 });
  const root = (a, ang, len, rad, d) => { const b = [a[0] + len * sin(ang), a[1] - len * cos(ang), a[2]]; const mid = [(a[0] + b[0]) / 2 + len * 0.1 * (r() - 0.5), (a[1] + b[1]) / 2 + len * 0.06 * (r() - 0.5), a[2]]; if (b[1] < -1.82) return; pipe(p, [a, mid, b], t => rad * (1 - 0.65 * t), rm, { n: 16, m: 7 });
    if (d) for (let i = 0; i < 4; i++) { const t = 0.18 + 0.22 * i, s = i % 2 ? 1 : -1; root([lerp(a[0], b[0], t), lerp(a[1], b[1], t), a[2]], ang + s * (0.7 + 0.5 * r()), len * (0.42 - 0.04 * i), rad * 0.42, d - 1); }
    else many(p, hairGeo(0.004), N(10, () => { const t = 0.3 + 0.6 * r(); return { p: [lerp(a[0], b[0], t), lerp(a[1], b[1], t), a[2]], dir: [r() - 0.5, r() - 0.7, 0], s: [1, 0.05 + 0.05 * r(), 1], c: C(0xece0c0) }; })); };
  root([0, 0, -0.04], 0.03, 1.72, 0.095, 2); root([0, -0.08, -0.04], -0.95, 1.2, 0.06, 2); root([0, -0.08, -0.04], 1.0, 1.25, 0.06, 2); root([0, -0.04, -0.04], -1.45, 0.9, 0.04, 1); root([0, -0.04, -0.04], 1.45, 0.9, 0.04, 1);
  const st = flesh(0x6f9e3a, { roughness: 0.7, clearcoat: 0.1 }), S = new THREE.CatmullRomCurve3([[0, -0.04, -0.05], [0.06, 1.2, -0.08], [-0.04, 2.4, -0.05], [0.02, 3.55, -0.08]].map(V));
  pipe(p, S.points.map(q => q.toArray()), t => 0.12 - 0.055 * t, st, { n: 80, m: 18 });
  many(p, hairGeo(0.005), N(900, () => { const t = r(), q = S.getPointAt(t), a = r() * T2, rad = 0.12 - 0.055 * t; return { p: [q.x + rad * cos(a), q.y, q.z + rad * sin(a)], dir: [cos(a), 0.35, sin(a)], s: [1, 0.035 + 0.03 * r(), 1], c: C(0xd8e6b4) }; }));
  let leafAt;
  [[0.8, -1, 1.15, 0.3], [1.5, 1, 1.12, -0.25], [2.2, -1, 0.92, -0.3], [2.78, 1, 0.78, 0.3]].forEach(([y, sd, s, ry], i) => {
    const base = [sd * 0.46, y + 0.3, 0.06 * sd];
    pipe(p, [[S.getPointAt(y / 3.6).x, y - 0.02, -0.06], [sd * 0.22, y + 0.2, 0], base], t => 0.052 - 0.022 * t, st, { n: 20, m: 10 });
    const at = leaf3(p, base, [-0.42, ry, -sd * 1.3], { L: 1.25 * s, W: 0.56 * s, heart: true, serr: 0.1, droop: 0.2, n: 6, sd: 11 + i, base: '#4a8f30' });
    if (i === 2) leafAt = at(0.4, 0.1);
  });
  // 꽃
  const f = grp(p, 0.04, 3.82, 0.04); f.rotation.x = -0.16;
  for (let i = 0; i < 21; i++) { const a = T2 * i / 21; leaf3(f, [0.2 * cos(a), 0.2 * sin(a), -0.1], [0.25 * sin(a), -0.25 * cos(a), a - H], { L: 0.42 + 0.06 * (i % 3), W: 0.1, serr: 0, wave: 0.01, cup: 0.3, droop: 0.2, n: 2, base: '#5d8f30', vein: '#a8c864', back: 0x6f9a40 }); }
  const petal = (a, rad, z, L, W, hex, tilt) => { const g = grp(f, rad * cos(a), rad * sin(a), z); g.rotation.z = a - H; const q = grp(g, 0, 0, 0); q.rotation.x = tilt;
    const geo = bladeGeo({ L, w: u => W * Math.pow(max(0, sin(PI * min(1, u * 0.86 + 0.08))), 0.8) * (1 - 0.35 * u * u) + 0.004, z: (u, v) => 0.045 * v * v + 0.012 * cos(v * 9) - 0.14 * u * u * L, th: () => 0.012, nu: 40, nv: 18 });
    const col = [], P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const u = P.getY(i) / L, x = P.getX(i); const c = C(hex).lerp(C(0xe8851a), sm(0.45, 0.0, u)).multiplyScalar(1 - 0.12 * (sm(0.25, 1, cos(x * 130)))); col.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); mesh(q, geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide, emissive: 0x3a2400, emissiveIntensity: 0.25 })); };
  for (let i = 0; i < 18; i++) petal(T2 * i / 18 + 0.17, 0.24, -0.03, 0.46 + 0.05 * r(), 0.095, 0xf3ad12, -0.08);
  for (let i = 0; i < 18; i++) petal(T2 * i / 18, 0.23, 0.035, 0.44 + 0.06 * r(), 0.09, 0xfcc71c, 0.06 + 0.1 * r());
  mesh(f, new THREE.SphereGeometry(0.29, 40, 24), flesh(0x4a2c10, { roughness: 0.8, clearcoat: 0 }), 0, 0, 0).scale.set(1, 1, 0.42);
  many(f, new THREE.SphereGeometry(1, 8, 6), N(330, i => { const q = 0.285 * sqrt((i + 0.5) / 330), a = i * 2.39996, z = 0.122 * sqrt(max(0, 1 - (q / 0.29) ** 2)), t = q / 0.285; return { p: [q * cos(a), q * sin(a), z + 0.004], dir: [q * cos(a), q * sin(a), 0.2], s: [0.014 + 0.008 * t, 0.012 + (t > 0.62 && t < 0.85 ? 0.022 : 0), 0.014 + 0.008 * t], c: C(t > 0.85 ? 0xb8781c : t > 0.62 ? 0xe0a020 : t > 0.3 ? 0x6a3c12 : 0x4e3a14).multiplyScalar(0.85 + 0.3 * r()) }; }));
  return { flower: [0.28, 4.05, 0.15], leaf: leafAt, stem: [0.06, 1.95, 0.05], root: [0.4, -1.05, 0] };
}

// ── 미역: 뿌리 모양의 부착기, 줄기, 가운데 잎맥, 깊게 갈라진 물결 잎
export function kelp(p) {
  const r = rng(17);
  const rock = (x, y, z) => max((hypot(x / 1.15, y / 0.7, z / 0.95) - 1) * 0.6 + 0.2 * fbm(x * 2.4 + y, z * 2.4) + 0.07 * fbm(x * 7, z * 7 + y * 5), -y);
  skin(p, rock, [-1.6, -0.05, -1.4], [1.6, 1.1, 1.4], 0.035, (x, y, z) => C(0x8a857a).lerp(C(0x5c5a54), cl(0.5 + 2 * fbm(x * 4, z * 4 + y * 3))).lerp(C(0xa99f88), sm(0.55, 0.75, noise(x * 8, z * 8 + y * 4))), { roughness: 0.95 });
  const hold = flesh(0x8c7028, { roughness: 0.55 });
  const top = 0.62;
  for (let i = 0; i < 26; i++) { const a = T2 * i / 26 + r() * 0.2, L = 0.45 + 0.4 * r(), at = k => { const x = L * k * cos(a), z = L * k * 0.85 * sin(a); let y = 1.0; while (y > 0 && rock(x, y, z) > 0.02) y -= 0.01; return [x, y, z]; };
    const pts = [[0, top + 0.42, 0], [at(0.25)[0], at(0.25)[1] + 0.2, at(0.25)[2]], at(0.62), at(1)]; pipe(p, pts, t => 0.055 * (1 - 0.65 * t), hold, { n: 18, m: 8 });
    const q = at(0.62), e = at(1); pipe(p, [q, [(q[0] + e[0]) / 2 - 0.12 * sin(a), e[1] + 0.02, (q[2] + e[2]) / 2 + 0.12 * cos(a)], [e[0] - 0.2 * sin(a), e[1] - 0.02, e[2] + 0.2 * cos(a)]], 0.022, hold, { n: 10, m: 6 }); }
  const sway = y => 0.14 * sin((y - 1) * 1.05);
  pipe(p, N(30, i => { const y = top + 0.3 + i / 29 * 4.35; return [sway(y), y, 0]; }), t => 0.15 * (1 - 0.8 * t), flesh(0x93932f, { roughness: 0.4 }), { n: 120, m: 18 });
  const Y0 = 1.5, L = 3.95;
  const lobe = (u, v) => 0.5 + 0.5 * cos(u * (v > 0 ? 43 : 37) + (v > 0 ? 0 : 2.6) + 2.2 * sin(u * 9 + (v > 0 ? 1 : 4)));
  const w = (u, v) => (1 - 0.86 * sm(0.86, 1, u)) * (v > 0 ? 1.34 : 1.18) * Math.pow(max(0, sin(PI * min(1, u * 0.93 + 0.035))), 0.55) * (1 - 0.3 * u) * (1 - 0.46 * Math.pow(lobe(u, v), 3) * sm(0.05, 0.2, u) * sm(0.98, 0.85, u)) + 0.05;
  const zf = (u, v) => 0.26 * v * v * sin(u * 29 + (v > 0 ? 0 : 1.7)) + 0.09 * v * sin(u * 57) + 0.05 * fbm(u * 14, v * 5) * abs(v) * 2;
  const map = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 1024; const x = c.getContext('2d'); x.fillStyle = '#5c641a'; x.fillRect(0, 0, 512, 1024);
    for (let i = 0; i < 2200; i++) { x.fillStyle = ['rgba(150,140,40,.14)', 'rgba(40,44,8,.16)', 'rgba(120,96,20,.16)'][floor(r() * 3)]; x.beginPath(); x.ellipse(r() * 512, r() * 1024, 3 + 16 * r(), 3 + 22 * r(), 0, 0, T2); x.fill(); }
    x.strokeStyle = 'rgba(180,172,70,.35)'; x.lineWidth = 2.5; for (let k = 0; k < 60; k++) for (const s of [-1, 1]) { const y = 1010 - k * 17; x.beginPath(); x.moveTo(256, y); x.quadraticCurveTo(256 + s * 120, y - 18, 256 + s * 250, y - 58 - 20 * r()); x.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
  const mat = new THREE.MeshPhysicalMaterial({ map, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.25 });
  for (const side of [1, -1]) { const geo = bladeGeo({ L, w: (u, v) => w(u, v), z: zf, th: (u, v) => 0.03 + 0.05 * sm(0.25, 0, abs(v)), side, nu: 240, nv: 44 }); const a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setX(i, a.getX(i) + sway(a.getY(i) + Y0)); geo.computeVertexNormals(); mesh(p, geo, mat, 0, Y0, 0); }
  for (let i = 0; i < 16; i++) { const y = 0.98 + 0.55 * r(), s = i % 2 ? 1 : -1; const g = bladeGeo({ L: 0.3 + 0.15 * r(), w: u => 0.11 * sin(PI * min(1, u * 0.9 + 0.08)) + 0.004, z: (u, v) => 0.04 * sin(u * 14) * v, th: () => 0.035, nu: 30, nv: 8 }); const q = mesh(p, g, flesh(0x7a7420, { side: THREE.DoubleSide }), sway(y) + s * 0.08, y, 0.02); q.rotation.z = -s * (0.8 + 0.4 * r()); q.rotation.y = 0.5 * (r() - 0.5); }
  return { blade: [-0.8, 3.3, 0.12], mid: [sway(3.9), 3.9, 0.18], hold: [0.55, 0.62, 0.55] };
}

// ── 숲의 나무 네 가지: 0 소나무(침엽), 1 참나무, 2 단풍나무, 3 밤나무
const flatLeaf = pts => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); return new THREE.ShapeGeometry(s); };
const OAK = flatLeaf(N(28, i => { const a = T2 * i / 28, x = cos(a), y = sin(a), k = 1 + 0.24 * cos(a * 7); return [0.055 * x * k, 0.09 * y * k]; }));
const MAPLE = flatLeaf(N(20, i => { const a = H + T2 * i / 20, k = [0.115, 0.07, 0.05, 0.07][i % 4] * (i % 4 ? 1 : i === 0 ? 1.15 : 1); return [k * cos(a), k * sin(a)]; }));
const CHEST = flatLeaf(N(30, i => { const a = T2 * i / 30, k = 1 + 0.14 * (i % 2); return [0.038 * cos(a) * k, 0.14 * sin(a) * k]; }));
const bark = (p, pts, r0, r1, hex) => pipe(p, pts, t => lerp(r0, r1, t), matte(hex, { roughness: 1 }), { n: 16, m: 9 });
export function species(p, x, z, k, q = 0) {
  const r = rng(100 + q * 13 + k), g = grp(p, x, 0, z); g.rotation.y = r() * 6; g.scale.setScalar(0.94 + 0.12 * r());
  if (k === 0) {
    bark(g, [[0, 0, 0], [0.01, 0.9, 0], [0, 1.95, 0]], 0.1, 0.018, 0x7a4a2e);
    const needles = [];
    for (let t = 0; t < 7; t++) { const y = 0.48 + t * 0.21, R = 0.62 * (1 - t / 8.2);
      for (let j = 0; j < 7; j++) { const a = T2 * j / 7 + t * 0.9 + 0.3 * r(), end = [R * cos(a), y + 0.02 + 0.05 * r(), R * sin(a)];
        bark(g, [[0, y + 0.08, 0], [end[0] * 0.55, y + 0.01, end[2] * 0.55], end], 0.025, 0.007, 0x6a4028);
        for (let i = 0; i < 48; i++) { const u = 0.18 + 0.86 * r(), c = V([end[0] * u, y + 0.04, end[2] * u]); const d = [cos(a) * 0.7 + (r() - 0.5) * 1.6, 0.15 + r() * 0.5, sin(a) * 0.7 + (r() - 0.5) * 1.6]; needles.push({ p: c, dir: d, s: [1, 0.11 + 0.07 * r(), 1], c: C([0x1d5436, 0x276a3e, 0x17462f, 0x38793f][floor(r() * 4)]) }); } } }
    for (let i = 0; i < 90; i++) needles.push({ p: [0, 1.75 + 0.28 * r(), 0], dir: [r() - 0.5, 0.3 + r(), r() - 0.5], s: [1, 0.1 + 0.07 * r(), 1], c: C(0x2a7040) });
    many(g, hairGeo(0.012), needles); return;
  }
  const trunk = [0, 0x6b4a32, 0x7a5c4c, 0x574234][k], h = k === 3 ? 0.62 : k === 2 ? 0.72 : 0.68;
  bark(g, [[0, 0, 0], [0.02, h * 0.55, 0.01], [-0.01, h + 0.2, 0]], k === 3 ? 0.14 : 0.115, 0.055, trunk);
  for (let i = 0; i < 5; i++) { const a = i * 1.26 + r(); bark(g, [[0, 0.02, 0], [0.13 * cos(a), 0.035, 0.13 * sin(a)], [0.24 * cos(a), 0.0, 0.24 * sin(a)]], 0.05, 0.012, trunk); }
  const clumps = [[0, k === 3 ? 1.32 : 1.55, 0]];
  for (let i = 0; i < 7; i++) { const a = T2 * i / 7 + 0.4 * r(), R = k === 3 ? 0.46 : 0.39; clumps.push([R * cos(a), (k === 3 ? 0.98 : k === 2 ? 1.04 : 1.06) + 0.24 * r(), R * sin(a)]); }
  for (const c of clumps) bark(g, [[0, h, 0], [c[0] * 0.5, lerp(h, c[1], 0.65), c[2] * 0.5], c], 0.05, 0.01, trunk);
  const cols = [null, [0x4f8c30, 0x66a63c, 0x3d7428, 0x7ab448], [0xd5341f, 0xe85a20, 0xb8241e, 0xf07a22], [0x93ae34, 0xacc242, 0x7c982c, 0xbdcc4c]][k];
  const leaves = [];
  for (const c of clumps) for (let i = 0; i < 125; i++) {
    const u = 1 - 2 * r(), a = r() * T2, s = sqrt(1 - u * u), R = 0.3 * (0.55 + 0.45 * r()), n = [s * cos(a), u, s * sin(a)];
    const dir = [n[2] + 0.7 * (r() - 0.5), -0.35 + 0.8 * (r() - 0.5), -n[0] + 0.7 * (r() - 0.5)];
    leaves.push({ p: [c[0] + n[0] * R, c[1] + n[1] * R * 0.78, c[2] + n[2] * R], dir: k === 2 || i % 2 ? [n[0] * 0.4 + (r() - 0.5), 0.3 + r() * 0.4, n[2] * 0.4 - 0.6] : dir, roll: r() * T2, c: C(cols[floor(r() * 4)]).multiplyScalar(0.9 + 0.3 * sm(-0.5, 1, u)) });
  }
  many(g, [null, OAK, MAPLE, CHEST][k], leaves, { roughness: 0.7 });
  if (k === 1) many(g, new THREE.SphereGeometry(1, 10, 8), N(14, () => { const c = clumps[floor(r() * 8)], a = r() * T2; return { p: [c[0] + 0.3 * cos(a), c[1] + 0.2 * (r() - 0.3), c[2] + 0.3 * sin(a)], s: [0.022, 0.034, 0.022], c: C(0x9a6a2a) }; }));
  if (k === 3) for (let j = 0; j < 10; j++) { const c = clumps[j % 8], a = r() * T2, o = [c[0] + 0.24 * cos(a), c[1] + 0.2 + 0.05 * r(), c[2] + 0.24 * sin(a)];
    mesh(g, new THREE.SphereGeometry(0.052, 14, 10), matte(0x8a7a24), ...o);
    many(g, hairGeo(0.008), N(70, i => { const u = 1 - 2 * (i + 0.5) / 70, t = i * 2.4, s = sqrt(1 - u * u), d = [s * cos(t), u, s * sin(t)]; return { p: [o[0] + d[0] * 0.04, o[1] + d[1] * 0.04, o[2] + d[2] * 0.04], dir: d, s: [1, 0.08, 1], c: C(0xc9a63c) }; })); }
}
export function forestFloor(p) {
  box(p, 8.6, 0.55, 7.0, matte(0x835532), 0, -0.3, 0, 0.09);
  const r = rng(77);
  const g = new THREE.PlaneGeometry(8.56, 6.96, 220, 180); g.rotateX(-H); const a = g.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), c = C(0x8fb45c).lerp(C(0x6e9444), cl(0.5 + 2.4 * fbm(x * 1.4, z * 1.4))).lerp(C(0xa4885a), sm(0.56, 0.8, noise(x * 1.9 + 4, z * 1.9)) * 0.55); c.multiplyScalar(0.9 + 0.2 * noise(x * 17, z * 17)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); mesh(p, g, vmat({ roughness: 1 }), 0, 0.005, 0);
  const inside = () => [-4.15 + 8.3 * r(), 0.01, -3.35 + 6.7 * r()];
  landGrass(p, [-4.15, 4.15, -3.35, 3.35], { n: 1700, size: 0.13, cols: [0x5f8c34, 0x76a640, 0x8cb84c, 0x6b9e43] });
  const fallen = flatLeaf(N(14, i => { const t = T2 * i / 14; return [0.035 * cos(t), 0.065 * sin(t)]; }));
  many(p, fallen, N(650, () => ({ p: [...inside().slice(0, 1), 0.02 + 0.012 * r(), -3.3 + 6.6 * r()], dir: [(r() - 0.5) * 0.3, (r() - 0.5) * 0.3, 1], roll: 0, c: C([0xb4823c, 0x9a6a30, 0xc9a04a, 0x8a5c2c][floor(r() * 4)]) })).map(it => ({ ...it, dir: [r() - 0.5, 0.08, r() - 0.5] })));
  many(p, new THREE.DodecahedronGeometry(0.06), N(90, () => ({ p: inside(), dir: [r() - 0.5, 1, r() - 0.5], s: [0.6 + r(), 0.4 + 0.4 * r(), 0.6 + r()], c: C(0xa39a88).multiplyScalar(0.7 + 0.5 * r()) })), { roughness: 0.95 });
}
export function forest(p, kinds) {
  forestFloor(p);
  const out = {}, name = ['pine', 'oak', 'maple', 'chestnut'], r = rng(5);
  kinds.forEach((k, i) => { const x = -3.3 + (i % 5) * 1.65 + 0.2 * (r() - 0.5), z = -2.45 + floor(i / 5) * 1.62 + 0.18 * (r() - 0.5); species(p, x, z, k, i); out['t' + i] = [x, 1.1, z]; out[name[k]] ??= [x, 1.3, z]; });
  return out;
}
export const FOREST_A = [0, 1, 2, 3, 1, 2, 3, 0, 1, 0, 3, 0, 1, 2, 3, 2, 3, 0, 1, 2];
export const FOREST_B = [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, 0];
