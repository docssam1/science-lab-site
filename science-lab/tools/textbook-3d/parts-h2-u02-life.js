// 고1 통합과학2 2단원 생물: 붉은여우, 토끼, 메뚜기, 뱀, 매, 풀, 먹이 피라미드, 숲 단면.
// redFox는 parts-m11-u02-life.js의 fox를 옮겨 와 붉은여우 색·귀·꼬리로 바꾼 것이다(원본 파일은 고치지 않음).
import { THREE } from './rig.js';
import { grp, box, cyl, torus, lathe, paint, matte, metal, mesh, line, tube } from './parts.js';
import { N, fbm, noise, grass as landGrass, tree, boulder, pebble, reeds } from './parts-land.js';
import { blob, pipe, cap, ell, join, chain, flesh } from './parts-s51-u04.js';
import { rng, species } from './parts-m11-u02-life.js';
import { mushroom, log, leaf, worm } from './parts-s42-u02.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, hypot, floor, atan2, exp, pow } = Math;
const V = a => new THREE.Vector3(...a), C = c => new THREE.Color(c), UP = new THREE.Vector3(0, 1, 0);
const lerp = (a, b, t) => a + (b - a) * t, cl = t => max(0, min(1, t)), sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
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

// ── 말·당나귀·노새(옆모습, 머리가 +x)
const taper = pts => chain(pts, 0.012);
export function redFox(p) {
  const A = false;
  const base = 0xc4652a, back = 0xa04a1c, pale = 0xf6efe4;
  const dy = A ? -0.26 : 0, up = y => y > 0.55 ? y + dy : y * (0.55 + dy) / 0.55;
  const fat = 0.98;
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
    c.lerp(C(0x35231a), sm(0.72, 0.42, y));
    return c.multiplyScalar(1 + 0.2 * fbm(x * 5 + z * 3, y * 5) + 0.14 * (noise(x * 30 + z * 36, y * 30) - 0.5));
  };
  const m = skin(p, f, [-1.4, -0.02, -0.75], [1.6, 2.5 + dy, 0.75], 0.02, col);
  coat(p, m, { n: 34000, w: 0.0085, len: (x, y) => y < 0.3 ? 0.035 : y < 0.95 + dy ? 0.05 : x > 0.6 && y < 1.85 + dy ? (A ? 0.17 : 0.11) : (A ? 0.14 : 0.075), flow: (x, y) => y < 0.95 + dy ? [0, -1, 0] : x > 0.75 ? [-0.5, -1, 0] : [-1, -0.45, 0], lift: A ? 0.24 : 0.14 });
  // 꼬리: 엉덩이에서 뒤로 내려뜨린 모양
  const T = A ? [[-0.85, 1.5 + dy, 0], [-1.3, 1.34 + dy, 0.05], [-1.66, 1.04 + dy, 0.1], [-1.9, 0.72 + dy, 0.14], [-2.1, 0.55 + dy, 0.16]] : [[-0.9, 1.52, 0], [-1.3, 1.34, 0.04], [-1.56, 1.0, 0.08], [-1.7, 0.66, 0.1], [-1.82, 0.42, 0.12]];
  const R = [0.13, 0.25, 0.31, 0.25, 0.07];
  const curve = new THREE.CatmullRomCurve3(T.map(V));
  const tc = taper(N(17, i => { const t = i / 16, q = curve.getPoint(t), j = t * 4, a = floor(j), b = min(4, a + 1); return [q.x, q.y, q.z, lerp(R[a], R[b], j - a)]; }));
  const tail = (x, y, z) => tc(x, y, z) + 0.03 * fbm(x * 8 + y * 5, z * 8);
  const black = x => x < -1.6;
  const tm = skin(p, tail, [-2.5, 0.0, -0.45], [-0.65, 2.0, 0.6], 0.022, (x, y, z) => black(x) ? tone(0xf4efe6, x, y, z) : tone(0xbb5c24, x, y, z));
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
  for (const k of [-1, 1]) for (let i = 0; i < 11; i++) { const a = [nx - 0.02 - 0.12 * r(), -0.15 - 0.05 * r(), k * (0.055 + 0.04 * r())], L = 0.2 + 0.24 * r(); lock(head, [a, [a[0] - L * 0.2, a[1] + 0.03 * (r() - 0.6), a[2] + k * L * 0.6], [a[0] - L * 0.55, a[1] - 0.11 * r(), a[2] + k * L * 0.9]], 0.0036, matte(0x5a4232)); }
  // 귀: 앞(+x)이 오목한 귓바퀴
  const L = 0.5, W = 0.2, lean = 0.42;
  let tip;
  for (const k of [-1, 1]) {
    const O = [-0.1, A ? 0.24 : 0.2, k * (A ? 0.22 : 0.17)];
    const loc = (x, y, z) => { const a = x - O[0], b = y - O[1], c = z - O[2], u = c * cos(lean) - k * b * sin(lean), v = k * c * sin(lean) + b * cos(lean); return [u, v, a + 0.08 * v]; };
    const half = v => A ? W * sqrt(max(0, 1 - (max(0, v) / L) ** 2.6)) : W * (1 - cl(v / L) ** 1.8) * (0.74 + 0.55 * sin(PI * cl(v / L * 0.88)));
    const fe = (x, y, z) => { const [u, v, w] = loc(x, y, z), ww = w + 0.1 * (u / W) ** 2 * -0.9 + 0.03; const outline = max(abs(u) - half(v), v - L, -v - 0.09) * 0.7; const cup = ell([0.075, L * 0.45, 0], [0.075, L * 0.4, W * 0.62]); return max(max(outline, abs(ww) - 0.045) - 0.018, -cup(ww, v, u)); };
    const inner = (x, y, z) => { const [u, v, w] = loc(x, y, z); return w > -0.02 && abs(u) < half(v) * 0.68 && v > 0.03 && v < L * 0.84; };
    const em = skin(head, fe, [O[0] - 0.35, O[1] - 0.15, O[2] - (L * 0.6 + 0.3)], [O[0] + 0.3, O[1] + L + 0.1, O[2] + (L * 0.6 + 0.3)], 0.011, (x, y, z) => { const [u, v] = loc(x, y, z); const w2 = loc(x, y, z)[2]; return inner(x, y, z) ? tone(0xe7d3c2, x, y, z, 0.3) : v > L * 0.42 && w2 < 0.01 ? tone(0x2e1e16, x, y, z) : tone(base, x, y, z); });
    coat(head, em, { n: A ? 1800 : 3600, w: 0.0055, len: A ? 0.06 : 0.035, flow: () => [-0.1, cos(lean), k * sin(lean)], keep: (x, y, z) => !inner(x, y, z), sd: 41 + k });
    const at = (u, v, w) => [O[0] + w - 0.08 * v, O[1] + v * cos(lean) - k * u * sin(lean), O[2] + u * cos(lean) + k * v * sin(lean)];
    for (let i = 0; i < 60; i++) { const s = r() < 0.5 ? -1 : 1, v = 0.02 + r() * L * (A ? 0.5 : 0.55), u = s * half(v) * (0.5 + 0.3 * r()); lock(head, [at(u, v, 0.0), at(u * 0.5, v + 0.06 + 0.05 * r(), 0.05), at(u * 0.15, v + 0.1 + (A ? 0.03 : 0.12) * r(), 0.045)], 0.0045, matte(0xfaf0da)); }
    if (k > 0) tip = at(0, L * 0.66, 0.05);
  }
  p.updateMatrixWorld(true);
  const w = q => { const v = head.localToWorld(V(q)); return [v.x, v.y, v.z]; };
  return { ear: w(tip), nose: w([nx + 0.08, -0.14, 0]), tail: [T[2][0], T[2][1], 0.4] };
}

const vm = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, ...o });
const eye = (p, x, y, z, r = 0.04) => { mesh(p, new THREE.SphereGeometry(r, 18, 12), flesh(0x150f0a, { clearcoat: 1, roughness: 0.08 }), x, y, z); mesh(p, new THREE.SphereGeometry(r * 0.22, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), x + r * 0.3, y + r * 0.45, z + (z > 0 ? 1 : -1) * r * 0.75); };

// ── 토끼: 웅크려 앉은 멧토끼(머리 +x)
export function rabbit(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const f = join(0.12, ell([-0.22, 0.52, 0], [0.55, 0.46, 0.36]), ell([0.14, 0.55, 0], [0.34, 0.36, 0.29]), chain([[0.28, 0.66, 0, 0.23], [0.5, 0.92, 0, 0.17]], 0.1), ell([0.57, 0.99, 0], [0.23, 0.2, 0.19]), ell([0.73, 0.93, 0], [0.13, 0.11, 0.12]),
    ell([-0.3, 0.3, 0.25], [0.3, 0.27, 0.16]), ell([-0.3, 0.3, -0.25], [0.3, 0.27, 0.16]), chain([[-0.42, 0.14, 0.3, 0.09], [0.04, 0.07, 0.31, 0.07]], 0.05), chain([[-0.42, 0.14, -0.3, 0.09], [0.04, 0.07, -0.31, 0.07]], 0.05),
    chain([[0.3, 0.45, 0.15, 0.1], [0.45, 0.2, 0.16, 0.065], [0.53, 0.06, 0.17, 0.065]], 0.05), chain([[0.3, 0.45, -0.15, 0.1], [0.45, 0.2, -0.16, 0.065], [0.53, 0.06, -0.17, 0.065]], 0.05));
  const col = (x, y, z) => { const c = C(0x9a7c5c); c.lerp(C(0x735639), sm(0.75, 0.98, y) * sm(0.45, 0.1, x)); c.lerp(C(0xe9ddc8), sm(0.34, 0.14, y) * sm(0.6, 0.2, abs(z) * 2) + sm(0.62, 0.85, x) * sm(0.95, 0.82, y)); return c.multiplyScalar(1 + 0.24 * fbm(x * 7 + z * 4, y * 7) + 0.16 * (noise(x * 34 + z * 29, y * 34) - 0.5)); };
  const m = blob(g, f, [-0.9, -0.02, -0.55], [0.95, 1.3, 0.55], 0.022, vm({ roughness: 0.92 }), col);
  coat(g, m, { n: 16000, w: 0.0065, len: (x, y) => x > 0.6 ? 0.03 : 0.085, flow: () => [-1, -0.3, 0], lift: 0.22 });
  for (const k of [-1, 1]) {
    const O = [0.5, 1.1, k * 0.09], L = 0.66;
    const ear = (x, y, z) => { const a = x - O[0], b = y - O[1], c = z - O[2], v = b * cos(0.42) - a * sin(0.42), u = a * cos(0.42) + b * sin(0.42), w = c - k * v * 0.22; const t = cl(v / L), hw = 0.115 * sin(PI * (0.14 + 0.84 * t)); const d = max(max(abs(w) - hw, -v - 0.06), v - L); return max(d * 0.8, abs(u + 0.2 * (w / 0.12) ** 2 * 0.1) - 0.032) - 0.012; };
    blob(g, ear, [O[0] - 0.55, O[1] - 0.1, O[2] - 0.35], [O[0] + 0.2, O[1] + 0.75, O[2] + 0.35], 0.012, vm(), (x, y, z) => { const a = x - O[0], b = y - O[1], u = a * cos(0.42) + b * sin(0.42), v = b * cos(0.42) - a * sin(0.42), w = z - O[2] - k * v * 0.22; if (v > L * 0.88) return C(0x3a2a1e); return u > 0.005 && abs(w) < 0.075 && v > 0.05 ? C(0xd8a598) : C(0x8a6b4c).multiplyScalar(1 + 0.3 * fbm(x * 9, y * 9)); });
    eye(g, 0.67, 1.04, k * 0.165, 0.045);
    const wm = matte(0xf3efe6); for (let i = 0; i < 5; i++) pipe(g, [[0.82, 0.92, k * 0.05], [0.95, 0.93 + 0.03 * (i - 2), k * (0.16 + 0.02 * i)], [1.0, 0.92 + 0.055 * (i - 2), k * (0.26 + 0.02 * i)]], 0.0035, wm, { n: 8, m: 4, ends: false });
  }
  mesh(g, new THREE.SphereGeometry(0.032, 12, 8), flesh(0x6a3a34), 0.85, 0.95, 0).scale.set(0.8, 0.8, 1.1);
  const tail = blob(g, (x, y, z) => ell([-0.8, 0.52, 0], [0.14, 0.15, 0.13])(x, y, z) + 0.02 * fbm(x * 14 + z * 9, y * 14), [-1.0, 0.3, -0.2], [-0.6, 0.75, 0.2], 0.016, vm({ roughness: 1 }), () => C(0xf6f2ea));
  coat(g, tail, { n: 2500, w: 0.006, len: 0.07, flow: () => [-1, 0.1, 0], lift: 0.6 });
  return g;
}

// ── 메뚜기(머리 +x)
export function grasshopper(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const green = flesh(0x6fa63a), dark = flesh(0x4c7a28), pale = flesh(0xc7d27a), brown = flesh(0x7a5a2c);
  const body = join(0.04, ell([0.22, 0.34, 0], [0.22, 0.15, 0.115]), ell([0.42, 0.35, 0], [0.11, 0.14, 0.1]), chain([[0.1, 0.33, 0, 0.11], [-0.28, 0.3, 0, 0.1], [-0.62, 0.3, 0, 0.045]], 0.04));
  const col = (x, y, z) => { const c = C(0x74ab3c); c.lerp(C(0xcdd67c), sm(0.3, 0.2, y)); if (x < 0.02) c.multiplyScalar(0.86 + 0.24 * sm(-0.3, 0.3, sin(x * 46))); if (x > 0.02 && x < 0.34) c.lerp(C(0x567f2e), sm(0.38, 0.45, y)); return c.multiplyScalar(1 + 0.16 * fbm(x * 12, y * 12 + z * 9)); };
  blob(g, body, [-0.75, 0.1, -0.18], [0.6, 0.56, 0.18], 0.012, vm({ roughness: 0.45 }), col);
  const wing = (k) => { const sh = new THREE.Shape(); sh.moveTo(0.2, 0); sh.quadraticCurveTo(-0.2, 0.14, -0.72, 0.03); sh.quadraticCurveTo(-0.2, -0.05, 0.2, -0.03); const m = mesh(g, new THREE.ShapeGeometry(sh, 16), new THREE.MeshPhysicalMaterial({ color: 0x9aa84a, roughness: 0.4, clearcoat: 0.6, side: THREE.DoubleSide, transparent: true, opacity: 0.93 }), 0.04, 0.44, k * 0.05); m.rotation.x = -k * 0.9; m.rotation.z = -0.02; line(g, [0.16, 0.44, k * 0.055], [-0.55, 0.455, k * 0.045], dark, 0.005); };
  wing(1); wing(-1);
  for (const k of [-1, 1]) {
    mesh(g, new THREE.SphereGeometry(0.052, 18, 12), flesh(0x5a3a1c, { clearcoat: 1, roughness: 0.1 }), 0.47, 0.41, k * 0.082).scale.set(0.9, 1.15, 0.8);
    mesh(g, new THREE.SphereGeometry(0.011, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.49, 0.44, k * 0.125);
    pipe(g, [[0.47, 0.47, k * 0.045], [0.62, 0.68, k * 0.12], [0.55, 0.86, k * 0.2], [0.34, 0.93, k * 0.27]], t => 0.011 * (1 - 0.6 * t), brown, { n: 30, m: 6 });
    pipe(g, [[0.0, 0.32, k * 0.1], [-0.2, 0.48, k * 0.22], [-0.42, 0.66, k * 0.27]], t => 0.03 + 0.04 * sin(PI * min(1, t * 1.15)) * (1 - 0.5 * t), green, { n: 30, m: 14 });
    pipe(g, [[-0.42, 0.66, k * 0.27], [-0.47, 0.36, k * 0.29], [-0.55, 0.03, k * 0.31]], 0.019, dark, { n: 16, m: 8 });
    pipe(g, [[-0.55, 0.035, k * 0.31], [-0.5, 0.012, k * 0.325], [-0.43, 0.01, k * 0.335]], t => 0.017 * (1 - 0.7 * t), dark, { n: 12, m: 8 });
    for (let i = 1; i < 6; i++) line(g, [-0.42 - 0.022 * i, 0.66 - 0.105 * i, k * (0.27 + 0.007 * i)], [-0.442 - 0.022 * i, 0.645 - 0.105 * i, k * (0.278 + 0.007 * i)], dark, 0.004);
    for (const [x0, x1, x2] of [[0.34, 0.46, 0.58], [0.18, 0.12, 0.2]]) { pipe(g, [[x0, 0.28, k * 0.09], [x1, 0.22, k * 0.22], [x2, 0.015, k * 0.24]], 0.018, pale, { n: 14, m: 8 }); pipe(g, [[x2, 0.022, k * 0.24], [x2 + 0.035, 0.008, k * 0.255], [x2 + 0.075, 0.008, k * 0.275]], t => 0.013 * (1 - 0.7 * t), pale, { n: 10, m: 8 }); }
  }
  for (let i = 0; i < 3; i++) line(g, [0.53, 0.3 - i * 0.02, -0.03 + i * 0.03], [0.555, 0.23 - i * 0.015, -0.035 + i * 0.035], brown, 0.01);
  return g;
}

// ── 뱀: 몸을 S자로 굽히고 머리를 든 구렁이(머리 +x)
export function snake(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const pts = [[-1.55, 0.03, 0.55], [-1.15, 0.05, 0.68], [-0.75, 0.09, 0.45], [-0.72, 0.11, 0.05], [-0.42, 0.11, -0.35], [0.05, 0.11, -0.32], [0.25, 0.11, 0.1], [0.45, 0.14, 0.42], [0.82, 0.2, 0.38], [0.98, 0.4, 0.14], [1.04, 0.62, 0.02], [1.22, 0.72, 0.0]];
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), n = 420, m = 36, fr = c.computeFrenetFrames(n, false), pos = [], col = [], idx = [];
  const R = t => 0.022 + 0.105 * sm(0, 0.35, t) - 0.04 * sm(0.82, 0.96, t);
  for (let i = 0; i <= n; i++) { const t = i / n, o = c.getPointAt(t), tg = c.getTangentAt(t), side = new THREE.Vector3().crossVectors(tg, UP).normalize(), up = new THREE.Vector3().crossVectors(side, tg).normalize(), r = R(t);
    for (let j = 0; j <= m; j++) { const a = j / m * T2, q = o.clone().addScaledVector(side, cos(a) * r).addScaledVector(up, sin(a) * r * 0.92); pos.push(q.x, q.y, q.z);
      const top = sin(a), band = sm(0.35, 0.75, sin(t * 95 + 1.2 * sin(a * 2))), scale = 0.9 + 0.2 * abs(sin(a * 18 + t * 700) * sin(a * 9 - t * 350));
      const k = C(0x8a8a3a); k.lerp(C(0x3b3320), band * sm(-0.1, 0.35, top)); k.lerp(C(0xd9cf84), sm(-0.35, -0.75, top)); k.multiplyScalar(scale); col.push(k.r, k.g, k.b); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const sm2 = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide }); mesh(g, geo, sm2, 0, 0, 0);
  const hx = 1.33, hy = 0.73;
  blob(g, join(0.07, ell([hx, hy, 0], [0.17, 0.082, 0.115]), ell([hx + 0.1, hy - 0.008, 0], [0.11, 0.062, 0.075]), ell([hx - 0.1, hy - 0.005, 0], [0.11, 0.075, 0.085])), [1.05, 0.6, -0.16], [1.62, 0.85, 0.16], 0.01, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.35, clearcoat: 0.6 }), (x, y, z) => { const k = C(0x7f7f34); k.lerp(C(0xd9cf84), sm(hy - 0.01, hy - 0.045, y)); k.lerp(C(0x2f2918), sm(0.02, 0.0, abs(y - hy - 0.002)) * sm(hx - 0.08, hx + 0.02, x) * 0.8); return k.multiplyScalar(0.92 + 0.2 * noise(x * 60, z * 60 + y * 40)); });
  for (const k of [-1, 1]) { mesh(g, new THREE.SphereGeometry(0.028, 16, 10), flesh(0xd9a52a, { clearcoat: 1, roughness: 0.1 }), hx + 0.06, hy + 0.028, k * 0.085); mesh(g, new THREE.SphereGeometry(0.014, 10, 8), flesh(0x0c0906), hx + 0.072, hy + 0.028, k * 0.108); mesh(g, new THREE.SphereGeometry(0.008, 8, 6), matte(0x1a140c), hx + 0.195, hy + 0.01, k * 0.032); }
  const tg = matte(0xc0362c); tube(g, [[hx + 0.19, hy - 0.025, 0], [hx + 0.34, hy - 0.04, 0]], 0.008, tg); for (const k of [-1, 1]) tube(g, [[hx + 0.34, hy - 0.04, 0], [hx + 0.42, hy - 0.035, k * 0.035]], 0.006, tg);
  return g;
}

// ── 매: 나뭇가지에 앉은 모습(머리 +x)
export function hawk(p, x, y, z, s = 1, turn = 0, { perch = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  if (perch) { const bm = matte(0x6e5136, { roughness: 1 }); pipe(g, [[-1.0, 0.02, 0.05], [-0.3, 0.1, 0], [0.4, 0.06, -0.02], [1.0, 0.16, -0.05]], t => 0.12 - 0.05 * t, bm, { n: 30, m: 12 }); pipe(g, [[0.55, 0.07, -0.02], [0.8, -0.1, 0.12], [1.05, -0.14, 0.2]], t => 0.05 - 0.03 * t, bm, { n: 12, m: 8 }); }
  const f = join(0.1, ell([0.02, 0.72, 0], [0.32, 0.5, 0.27]), ell([0.14, 0.86, 0], [0.27, 0.34, 0.25]), ell([0.2, 1.24, 0], [0.2, 0.19, 0.17]), chain([[-0.16, 0.45, 0, 0.17], [-0.4, 0.05, 0, 0.09]], 0.1));
  const col = (x, y, z) => { const back = sm(0.06, -0.06, x - 0.06 - 0.1 * sm(0.6, 1.1, y)); const c = C(0xede4d2); const bars = sm(0.2, 0.6, sin(y * 44 + 3 * fbm(x * 8, z * 8))); c.lerp(C(0x8a6038), bars * sm(1.12, 0.95, y) * 0.75); c.lerp(C(0x59422c), back); if (y > 1.24) c.lerp(C(0x4a3524), sm(1.24, 1.3, y)); return c.multiplyScalar(1 + 0.22 * fbm(x * 9 + z * 6, y * 9)); };
  blob(g, f, [-0.65, -0.1, -0.4], [0.55, 1.5, 0.4], 0.016, vm(), col);
  const fm = [0x4a3524, 0x5d442c, 0x6c5036].map(c => matte(c, { side: THREE.DoubleSide, roughness: 0.6 }));
  for (const k of [-1, 1]) for (let i = 0; i < 9; i++) { const L = 0.34 + 0.075 * i, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.075, -L * 0.5, 0.012, -L); sh.quadraticCurveTo(-0.075, -L * 0.6, 0, 0); const m = mesh(g, new THREE.ShapeGeometry(sh, 10), fm[i % 3], 0.14 - 0.036 * i, 1.02 - 0.033 * i, k * (0.262 + 0.004 * i)); m.rotation.z = -0.22 - 0.055 * i; m.rotation.x = k * 0.04; }
  for (let i = -2; i <= 2; i++) { const sh = new THREE.Shape(); sh.moveTo(-0.045, 0); sh.lineTo(-0.06, -0.55); sh.quadraticCurveTo(0, -0.62, 0.06, -0.55); sh.lineTo(0.045, 0); const m = mesh(g, new THREE.ShapeGeometry(sh, 8), fm[(i + 3) % 3], -0.34, 0.2, i * 0.04); m.rotation.z = -0.58; m.rotation.y = i * 0.07; }
  const ym = flesh(0xe2aa30), dk = flesh(0x2b2620);
  for (const k of [-1, 1]) { eye(g, 0.3, 1.29, k * 0.14, 0.038); torus(g, 0.041, 0.008, ym, 0.3, 1.29, k * 0.152); pipe(g, [[0.04, 0.34, k * 0.11], [0.08, 0.2, k * 0.11]], 0.05, ym, { n: 6, m: 8 }); for (const [dx, dz] of [[0.15, 0.06], [0.16, -0.05], [-0.12, 0]]) { pipe(g, [[0.07, 0.19, k * 0.11], [0.08 + dx * 0.6, 0.19, k * 0.11 + dz * 0.6], [0.08 + dx, 0.11, k * 0.11 + dz]], t => 0.033 - 0.012 * t, ym, { n: 10, m: 8 }); pipe(g, [[0.08 + dx, 0.11, k * 0.11 + dz], [0.08 + dx * 1.2, 0.04, k * 0.11 + dz * 1.15]], t => 0.018 * (1 - 0.85 * t), dk, { n: 6, m: 6 }); } }
  pipe(g, [[0.36, 1.27, 0], [0.47, 1.26, 0], [0.54, 1.19, 0], [0.53, 1.11, 0]], t => 0.066 * (1 - 0.92 * t), flesh(0x4a4a4e), { n: 16, m: 10 });
  mesh(g, new THREE.SphereGeometry(0.055, 14, 10), ym, 0.385, 1.265, 0).scale.set(0.9, 0.95, 1.05);
  return g;
}

// ── 풀 한 포기(이삭 달린 강아지풀)
export function grassClump(p, x, y, z, s = 1, sd = 1, seedHeads = true) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const r = rng(sd * 131 + 7), mats = [0x5c9230, 0x76aa3c, 0x8fbc48, 0x4c8028].map(c => matte(c, { side: THREE.DoubleSide, roughness: 0.75 }));
  for (let i = 0; i < 34; i++) { const a = r() * T2, L = 0.4 + 0.65 * r(), lean = 0.12 + 0.55 * r(), w = 0.022 + 0.02 * r(), geo = new THREE.PlaneGeometry(1, 1, 2, 10), q = geo.attributes.position, rx = 0.14 * r() * cos(r() * T2), rz = 0.14 * r() * sin(r() * T2);
    for (let v = 0; v < q.count; v++) { const u = q.getX(v) * 2, t = q.getY(v) + 0.5, ww = w * (1 - pow(t, 2.2)), out = lean * L * t * t; q.setXYZ(v, rx + cos(a) * out - sin(a) * u * ww, L * t - 0.25 * lean * L * t * t * t + 0.012 * u * u, rz + sin(a) * out + cos(a) * u * ww); }
    geo.computeVertexNormals(); mesh(g, geo, mats[i % 4], 0, 0, 0); }
  if (seedHeads) for (let i = 0; i < 4; i++) { const a = r() * T2, H0 = 0.85 + 0.4 * r(), top = [cos(a) * 0.2, H0, sin(a) * 0.2]; pipe(g, [[0, 0, 0], [cos(a) * 0.05, H0 * 0.55, sin(a) * 0.05], top], 0.009, matte(0x8fae4a), { n: 12, m: 6, ends: false });
    const head = new THREE.CatmullRomCurve3([top, [top[0] * 1.25, H0 + 0.13, top[2] * 1.25], [top[0] * 1.7, H0 + 0.2, top[2] * 1.7]].map(V));
    for (let k = 0; k < 90; k++) { const t = k / 90, o = head.getPointAt(t), an = k * 2.4, rr = 0.032 * sin(PI * (0.12 + 0.84 * t)); const b = mesh(g, new THREE.SphereGeometry(0.014, 6, 5), matte(k % 3 ? 0xc2bb6a : 0xa3a852), o.x + rr * cos(an), o.y + rr * sin(an) * 0.6, o.z + rr * sin(an)); line(g, [b.position.x, b.position.y, b.position.z], [o.x + rr * 2.6 * cos(an), o.y + rr * 2.6 * sin(an) * 0.6 + 0.02, o.z + rr * 2.6 * sin(an)], matte(0xd6cf8a), 0.0022); } }
  return g;
}

// ── 참개구리: 네 다리를 접고 앉은 모습(머리 +x)
export function frog(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const hind = k => chain([[-0.34, 0.27, k * 0.17, 0.15], [-0.02, 0.27, k * 0.43, 0.115], [0.12, 0.22, k * 0.5, 0.08]], 0.05);
  const shin = k => chain([[0.12, 0.22, k * 0.5, 0.078], [-0.2, 0.14, k * 0.56, 0.07], [-0.46, 0.09, k * 0.47, 0.048]], 0.04);
  const foot = k => chain([[-0.46, 0.085, k * 0.47, 0.05], [-0.22, 0.05, k * 0.6, 0.036], [-0.04, 0.035, k * 0.68, 0.028]], 0.03);
  const arm = k => chain([[0.18, 0.36, k * 0.2, 0.1], [0.25, 0.17, k * 0.34, 0.062], [0.38, 0.055, k * 0.31, 0.042]], 0.045);
  const trunk = join(0.11, chain([[-0.38, 0.29, 0, 0.14], [-0.08, 0.37, 0, 0.245], [0.2, 0.46, 0, 0.22]], 0.09), ell([0.36, 0.52, 0], [0.24, 0.14, 0.23]), ell([0.5, 0.49, 0], [0.14, 0.09, 0.15]), ell([0.36, 0.64, 0.135], [0.105, 0.09, 0.09]), ell([0.36, 0.64, -0.135], [0.105, 0.09, 0.09]));
  const f = join(0.055, trunk, join(0.01, hind(1), hind(-1), shin(1), shin(-1), foot(1), foot(-1), arm(1), arm(-1)));
  const col = (x, y, z) => { const c = C(0x6f9c34); const limb = sm(0.27, 0.36, abs(z)) * sm(0.45, 0.3, y);
    c.lerp(C(0x23300f), sm(0.1, 0.2, fbm(x * 9 + 3, z * 9 + y * 6)) * sm(0.28, 0.42, y) * (1 - limb) * 0.85);
    c.lerp(C(0x2c3a14), limb * sm(0.35, 0.7, sin((x + abs(z) * 0.6) * 30)) * 0.8);
    c.lerp(C(0xc3c468), sm(0.035, 0.012, abs(abs(z) - 0.125 + 0.02 * sin(x * 9))) * sm(0.45, 0.55, y) * sm(0.32, 0.2, x));
    c.lerp(C(0x86a93a), sm(0.022, 0.008, abs(z)) * sm(0.4, 0.5, y));
    c.lerp(C(0xece5b6), sm(0.31, 0.2, y - 0.16 * sm(0.2, 0.45, x)) * sm(0.34, 0.24, abs(z)) * sm(-0.3, 0.0, x));
    return c.multiplyScalar(1 + 0.3 * fbm(x * 15, z * 15 + y * 11) + 0.12 * (noise(x * 55 + z * 40, y * 55) - 0.5)); };
  blob(g, f, [-0.65, -0.03, -0.8], [0.72, 0.8, 0.8], 0.014, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.55, clearcoatRoughness: 0.3 }), col);
  const skinm = flesh(0x7a9c3a), tip = flesh(0xa9b85a);
  for (const k of [-1, 1]) {
    const E = [0.395, 0.665, k * 0.19];
    mesh(g, new THREE.SphereGeometry(0.066, 24, 18), flesh(0xd8a42a, { clearcoat: 1, roughness: 0.08 }), ...E);
    mesh(g, new THREE.SphereGeometry(0.036, 18, 12), flesh(0x0d0a06, { clearcoat: 1, roughness: 0.05 }), E[0] + 0.012, E[1] + 0.004, E[2] + k * 0.04).scale.set(1.35, 0.75, 0.9);
    mesh(g, new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), E[0] + 0.045, E[1] + 0.03, E[2] + k * 0.066);
    torus(g, 0.073, 0.017, skinm, E[0], E[1], E[2] - k * 0.004).rotation.set(0, k * 0.22, 0);
    torus(g, 0.045, 0.008, flesh(0x6a5a22), 0.21, 0.56, k * 0.215).rotation.y = -k * 0.35;
    for (const [dx, dz] of [[0.14, -0.05], [0.15, 0.04], [0.09, 0.11], [0.0, 0.12]]) { const e = [0.38 + dx, 0.015, k * (0.31 + dz)]; pipe(g, [[0.38, 0.05, k * 0.31], [0.38 + dx * 0.55, 0.028, k * (0.31 + dz * 0.55)], e], t => 0.028 - 0.014 * t, skinm, { n: 8, m: 8 }); mesh(g, new THREE.SphereGeometry(0.019, 8, 6), tip, ...e); }
    const toes = [[0.28, -0.08], [0.3, 0.02], [0.27, 0.12], [0.2, 0.19], [0.1, 0.22]].map(([dx, dz]) => [-0.06 + dx, 0.012, k * (0.68 + dz)]);
    for (const e of toes) { pipe(g, [[-0.06, 0.035, k * 0.68], [(-0.06 + e[0]) / 2, 0.022, (k * 0.68 + e[2]) / 2], e], t => 0.024 - 0.015 * t, skinm, { n: 8, m: 8 }); mesh(g, new THREE.SphereGeometry(0.014, 8, 6), tip, ...e); }
    const web = new THREE.BufferGeometry(); const V0 = [-0.06, 0.022, k * 0.68], pos = []; for (let i = 0; i < 4; i++) { const a = toes[i], b = toes[i + 1], m = [V0[0] * 0.25 + (a[0] + b[0]) * 0.375, 0.008, V0[2] * 0.25 + (a[2] + b[2]) * 0.375]; const la = [V0[0] * 0.15 + a[0] * 0.85, 0.01, V0[2] * 0.15 + a[2] * 0.85], lb = [V0[0] * 0.15 + b[0] * 0.85, 0.01, V0[2] * 0.15 + b[2] * 0.85]; pos.push(...V0, ...la, ...m, ...V0, ...m, ...lb); }
    web.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); web.computeVertexNormals(); mesh(g, web, new THREE.MeshStandardMaterial({ color: 0x93a94c, roughness: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }), 0, 0, 0);
    mesh(g, new THREE.SphereGeometry(0.014, 8, 6), matte(0x1d260e), 0.62, 0.54, k * 0.045);
    const lip = []; for (let i = 0; i <= 9; i++) { const xx = 0.625 - i * 0.045; let zz = 0.45; const yy = 0.47 + 0.004 * i; while (zz > 0 && f(xx, yy, zz) > 0) zz -= 0.003; lip.push([xx, yy, k * (zz + 0.002)]); }
    pipe(g, lip, 0.0075, matte(0x2a3712), { n: 30, m: 6, ends: false });
  }
  return g;
}
