// 중등 3-2 1단원 「자극과 반응」 공용: 눈·귀·코·혀·피부·뉴런·뇌 단면.
import { THREE } from './rig.js';
import { grp, mesh, matte, paint, metal, glass, line, tube } from './parts.js';
import { ball, seed } from './parts-water.js';
import * as B from './parts-s51-u04.js';
import { box, cyl, torus, lathe } from './parts.js';
import { child, grass, tree } from './parts-land.js';
import { table } from './parts-s62-u04.js';
import { cloud } from './parts-water.js';
export const { blob, pipe, cap, ell, join, cut, chain, flesh, vflesh } = B;
export { poly2, prism, vor, hush, clear } from './parts-m22-u02.js';
import { poly2, prism, vor, hush, clear } from './parts-m22-u02.js';
const { sin, cos, abs, max, min, hypot, floor, sqrt, pow } = Math, PI = Math.PI, H = PI / 2;
export const C = h => new THREE.Color(h), V = a => new THREE.Vector3(...a);
const cl = t => max(0, min(1, t)), mix = (a, b, t) => a + (b - a) * t;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));

const h3 = (i, j, k) => seed(i * 127.1 + j * 311.7 + k * 74.7);
export function noise3(x, y, z) {
  const i = floor(x), j = floor(y), k = floor(z), f = t => t * t * (3 - 2 * t), u = f(x - i), v = f(y - j), w = f(z - k);
  return mix(mix(mix(h3(i, j, k), h3(i + 1, j, k), u), mix(h3(i, j + 1, k), h3(i + 1, j + 1, k), u), v), mix(mix(h3(i, j, k + 1), h3(i + 1, j, k + 1), u), mix(h3(i, j + 1, k + 1), h3(i + 1, j + 1, k + 1), u), v), w);
}

// ── 회전체를 반으로 잘라 뒤쪽 반만 남긴다. poly는 [축 방향 a, 반지름 r] 닫힌 꼴. 축은 x, 자른 면은 z=0.
export function revcut(p, poly, mat, { cap: capMat = null, t0 = 0, t1 = PI, n = 72, caps = true, order = 0 } = {}) {
  const g = grp(p), L = poly.length, en = [];
  let area = 0; for (let i = 0; i < L; i++) { const [a, r] = poly[i], [b, s] = poly[(i + 1) % L]; area += a * s - b * r; }
  const sg = area > 0 ? 1 : -1;
  for (let i = 0; i < L; i++) { const [a, r] = poly[i], [b, s] = poly[(i + 1) % L], d = hypot(b - a, s - r) || 1e-9; en.push([sg * (s - r) / d, -sg * (b - a) / d]); }
  const pos = [], nor = [], idx = [];
  for (let i = 0; i < L; i++) {
    const A = poly[i], Bq = poly[(i + 1) % L]; if (A[1] < 1e-3 && Bq[1] < 1e-3) continue;
    const nrm = k => { const o = en[(i + (k ? 1 : L - 1)) % L], m = en[i]; if (o[0] * m[0] + o[1] * m[1] < 0.75) return m; const x = o[0] + m[0], y = o[1] + m[1], d = hypot(x, y) || 1; return [x / d, y / d]; };
    const ends = [[A, nrm(0)], [Bq, nrm(1)]], base = pos.length / 3;
    for (let j = 0; j <= n; j++) { const t = t0 + (t1 - t0) * j / n, c = cos(t), s = sin(t); for (const [[a, r], [na, nr]] of ends) { pos.push(a, r * c, -r * s); nor.push(na, nr * c, -nr * s); } }
    for (let j = 0; j < n; j++) {
      const q = base + j * 2, tri = [[q, q + 1, q + 3], [q, q + 3, q + 2]];
      for (const t of tri) {
        const [u, v, w] = t.map(k => V(pos.slice(k * 3, k * 3 + 3))), f = v.sub(u).cross(w.sub(u)), nn = V(nor.slice(t[0] * 3, t[0] * 3 + 3)).add(V(nor.slice(t[1] * 3, t[1] * 3 + 3))).add(V(nor.slice(t[2] * 3, t[2] * 3 + 3)));
        idx.push(...(f.dot(nn) >= 0 ? t : [t[0], t[2], t[1]]));
      }
    }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setIndex(idx);
  const M = mesh(g, geo, mat); M.renderOrder = order;
  if (caps) for (const t of [t0, t1]) {
    const c = cos(t), s = sin(t), sh = new THREE.ShapeGeometry(new THREE.Shape(poly.map(([a, r]) => new THREE.Vector2(a, r))));
    const q = sh.attributes.position, nn = sh.attributes.normal, flip = (t === t0);
    for (let k = 0; k < q.count; k++) { const a = q.getX(k), r = q.getY(k); q.setXYZ(k, a, r * c, -r * s); nn.setXYZ(k, 0, flip ? s : -s, flip ? c : -c); }
    const ix = sh.index.array;
    for (let k = 0; k < ix.length; k += 3) { const [u, v, w] = [0, 1, 2].map(o => new THREE.Vector3().fromBufferAttribute(q, ix[k + o])), f = v.sub(u).cross(w.sub(u)); if (f.dot(new THREE.Vector3().fromBufferAttribute(nn, ix[k])) < 0) { const tmp = ix[k + 1]; ix[k + 1] = ix[k + 2]; ix[k + 2] = tmp; } }
    const m = mesh(g, sh, capMat || mat); m.renderOrder = order;
  }
  return g;
}

// 평면 모양(점 목록)을 z0에서 z1까지 밀어낸 판
export function slab(p, pts, z0, z1, mat, { r = 0.03, smooth = true, edge = null, er = 0.014 } = {}) {
  const v = pts.map(([x, y]) => new THREE.Vector3(x, y, 0));
  const c = smooth ? new THREE.CatmullRomCurve3(v, true, 'centripetal').getPoints(pts.length * 14) : v;
  const s = new THREE.Shape(c.map(q => new THREE.Vector2(q.x, q.y))), b = min(r, (z1 - z0) / 2.2);
  const m = mesh(p, new THREE.ExtrudeGeometry(s, { depth: max(0.001, z1 - z0 - 2 * b), bevelEnabled: true, bevelSize: b, bevelOffset: -b, bevelThickness: b, bevelSegments: 3 }), mat, 0, 0, z0 + b);
  if (edge) pipe(p, c.map(q => [q.x, q.y, z1]).concat([[c[0].x, c[0].y, z1]]), er, edge, { n: c.length * 2, m: 8, ends: false });
  return m;
}

// ── 눈 단면. 각막이 -x, 시각 신경이 뒤아래.
const arc = (cx, R, a0, a1, n = 60) => N(n + 1, i => { const t = (a0 + (a1 - a0) * i / n) * PI / 180; return [cx - R * cos(t), R * sin(t)]; });
const shell = (cx, R0, R1, a0, a1) => [...arc(cx, R1, a0, a1), ...arc(cx, R0, a0, a1).reverse()];
export function eye(p) {
  const g = grp(p);
  const white = flesh(0xf2eee4, { roughness: 0.5 }), whiteC = flesh(0xfaf6ea, { roughness: 0.7, clearcoat: 0.1 });
  revcut(g, shell(0, 1.86, 2.0, 35, 180), white, { cap: whiteC });
  revcut(g, shell(0, 1.755, 1.862, 40, 180), flesh(0x7a2f2a, { roughness: 0.6 }), { cap: matte(0x84332c) });
  revcut(g, shell(0, 1.665, 1.756, 66, 180), flesh(0xe89055, { roughness: 0.55, clearcoat: 0.25 }), { cap: matte(0xf0b23f) });
  g.traverse(o => { if (o.isMesh) o.userData.noShadow = true; });
  revcut(g, [[-1.555, 0.3], [-1.625, 0.48], [-1.61, 0.84], [-1.52, 1.12], [-1.42, 1.08], [-1.47, 0.85], [-1.475, 0.31]], flesh(0x8a4e24, { roughness: 0.5 }), { cap: matte(0x9a5a2c) });
  for (let i = 0; i <= 30; i++) { const t = i * PI / 30, c = cos(t), s = sin(t); line(g, [-1.622, 0.4 * c, -0.4 * s], [-1.56, 1.02 * c, -1.02 * s], matte(i % 2 ? 0x5a3015 : 0xb67a42), 0.008); }
  revcut(g, [[-1.5, 1.09], [-1.33, 1.19], [-1.02, 1.43], [-0.72, 1.6], [-0.93, 1.36], [-1.06, 1.18], [-1.13, 0.99], [-1.24, 0.94], [-1.33, 1.02], [-1.42, 1.07]], flesh(0xb4545c, { roughness: 0.55 }), { cap: matte(0xc0626a) });
  for (let i = 0; i <= 26; i++) { const t = i * PI / 26, c = cos(t), s = sin(t); for (const dx of [-0.08, 0.07]) line(g, [-1.16 + dx * 0.4, 0.68 * c, -0.68 * s], [-1.18 + dx * 0.5, 0.97 * c, -0.97 * s], matte(0xcfc3a4), 0.006); }
  const lensP = N(49, i => { const t = i * PI / 48; return [-1.175 - 0.29 * cos(t), 0.7 * sin(t)]; });
  revcut(g, lensP, clear(0xf3e3a8, 0.78), { cap: clear(0xf6e9b4, 0.92), order: 3 });
  pipe(g, lensP.map(([a, r]) => [a, r, 0.005]), 0.012, matte(0xc7a94c), { n: 90, m: 8 }); pipe(g, lensP.map(([a, r]) => [a, -r, 0.005]), 0.012, matte(0xc7a94c), { n: 90, m: 8 });
  const cx = -1.014, Rc = 1.306;
  revcut(g, shell(cx, Rc - 0.13, Rc, 0, 61.5), clear(0x9fd4ee, 0.3), { cap: clear(0x7cc0e4, 0.8), order: 6 });
  pipe(g, [...arc(cx, Rc, 0, 61.5, 30).reverse().map(([a, r]) => [a, -r, 0.01]), ...arc(cx, Rc, 0, 61.5, 30).slice(1).map(([a, r]) => [a, r, 0.01])], 0.018, flesh(0x5ba6d0), { n: 90, m: 8 });
  const disc = mesh(g, new THREE.CircleGeometry(1.55, 96), clear(0xbfe3f2, 0.1), 0.05, 0, -0.01); hush(disc);
  const dirAt = (x, y, z, R = 1.652) => { const v = V([x, y, z]).normalize().multiplyScalar(R); return [v.x, v.y, v.z]; };
  const d0 = [0.952, -0.306, 0];
  const branch = (to, r, sd, mat) => { const pts = N(9, i => { const t = i / 8, w = sin(t * PI) * 0.09; return dirAt(mix(d0[0], to[0], t) + w * (seed(sd + i) - 0.5), mix(d0[1], to[1], t) + w * (seed(sd + i + 9) - 0.5), mix(-0.05, to[2], t) + w * (seed(sd + i + 17) - 0.5), 1.655); }); pipe(g, pts, t => r * (1 - 0.75 * t), mat, { n: 50, m: 8 }); };
  const red = flesh(0xb52f27), vein = flesh(0x8c2440);
  [[[0.62, 0.55, -0.55], 0.028, 1], [[0.25, 0.6, -0.76], 0.022, 2], [[0.55, -0.6, -0.58], 0.028, 3], [[0.2, -0.75, -0.62], 0.02, 4], [[0.6, 0.78, -0.15], 0.018, 5], [[0.5, -0.86, -0.08], 0.018, 6], [[0.75, 0.1, -0.66], 0.014, 7]].forEach(([to, r, s], i) => branch(to, r, s * 13, i % 2 ? vein : red));
  const f = ball(g, 1.668, 0, -0.02, 0.05, 0.17, 0.17, flesh(0xf7cf3c, { roughness: 0.45 })); f.renderOrder = 1;
  ball(g, 1.625, 0, 0.0, 0.028, 0.065, 0.065, flesh(0xb06a18));
  const nv = flesh(0xf1d488, { roughness: 0.55 });
  const np = [[1.6, -0.515, -0.03], [1.86, -0.61, -0.03], [2.2, -0.76, -0.03], [2.55, -0.98, -0.03], [2.86, -1.3, -0.03]];
  pipe(g, np, t => 0.17 + 0.05 * min(1, t * 2.5), nv, { n: 80, m: 32, ends: false });
  for (const k of [-0.11, -0.04, 0.04, 0.11]) pipe(g, np.map(([x, y], i) => [x + k * 0.45, y + k * 0.9, 0.175 + 0.02 * (i ? 1 : 0) - abs(k) * 0.2]), 0.013, matte(0xd9a83e), { n: 50, m: 6 });
  pipe(g, np.map(([x, y]) => [x, y, 0.2]), 0.022, red, { n: 50, m: 8 });
  const e = V(np[4]), end = mesh(g, new THREE.CircleGeometry(0.22, 40), matte(0xe0ba62), e.x, e.y, e.z); end.quaternion.setFromUnitVectors(V([0, 0, 1]), V([0.31, -0.32, 0]).normalize());
  const dd = ball(g, 1.625, -0.53, 0.0, 0.07, 0.19, 0.2, flesh(0xfbe9b4)); dd.rotation.z = -0.31;
  return {
    cornea: [-2.28, 0.25, 0.02], iris: [-1.55, 0.72, 0.03], pupil: [-1.56, 0, 0], lens: [-1.14, -0.25, 0.02], ciliary: [-1.2, 1.2, 0.03], zonule: [-1.17, -0.85, 0],
    vitreous: [0.25, 0.3, 0], retina: [0.75, 1.54, 0.03], choroid: [0.35, 1.78, 0.03], sclera: [-0.1, 1.93, 0.03], fovea: [1.66, 0, 0.12], blind: [1.62, -0.52, 0.2], nerve: [2.55, -0.98, 0.18], light: [-3.1, 0, 0]
  };
}

// ── 앞에서 본 눈. pr: 동공 반지름
function irisTex(pr, Ri, base, sd) {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'), R = 512, k = R / Ri, P = pr * k;
  const col = h => '#' + C(h).getHexString();
  g.translate(R, R); g.fillStyle = col(base); g.beginPath(); g.arc(0, 0, R, 0, 2 * PI); g.fill();
  const gr = g.createRadialGradient(0, 0, P, 0, 0, R); gr.addColorStop(0, 'rgba(255,200,110,.55)'); gr.addColorStop(0.45, 'rgba(255,190,100,.12)'); gr.addColorStop(0.8, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(20,8,0,.75)');
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, 2 * PI); g.fill();
  for (let i = 0; i < 620; i++) {
    const a = seed(sd + i) * 2 * PI, r0 = P + 6 + seed(sd + i + 700) * (R - P) * 0.45, r1 = min(R - 14, r0 + 50 + seed(sd + i + 1400) * (R - P) * 0.6), w = (seed(i + 5) - 0.5) * 0.09;
    g.strokeStyle = i % 3 ? `rgba(255,214,150,${0.12 + 0.25 * seed(i)})` : `rgba(30,12,4,${0.18 + 0.3 * seed(i + 1)})`; g.lineWidth = 1.5 + 5 * seed(i + 9);
    g.beginPath(); g.moveTo(r0 * cos(a), r0 * sin(a)); g.quadraticCurveTo((r0 + r1) / 2 * cos(a + w), (r0 + r1) / 2 * sin(a + w), r1 * cos(a + w * 0.4), r1 * sin(a + w * 0.4)); g.stroke();
  }
  g.strokeStyle = 'rgba(40,18,6,.45)'; g.lineWidth = 26; g.beginPath(); g.arc(0, 0, R - 14, 0, 2 * PI); g.stroke();
  g.fillStyle = '#070504'; g.beginPath(); g.arc(0, 0, P, 0, 2 * PI); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function frontEye(p, { pr = 0.27, base = 0x7a451f, sd = 3, mirror = 1 } = {}) {
  const g = grp(p), R = 1.65, Ri = 0.74;
  const sg = new THREE.SphereGeometry(R, 160, 120), a = sg.attributes.position, col = [], w = C(0xf6f1ea), pink = C(0xe9b4aa);
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), k = cl((abs(x) - 0.85) / 0.7) * 0.75 + cl((abs(y) - 0.5) / 0.8) * 0.3, q = w.clone().lerp(pink, k); col.push(q.r, q.g, q.b); }
  sg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); mesh(g, sg, vflesh({ roughness: 0.25, clearcoat: 0.9 }));
  for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1, y0 = (seed(i + sd) - 0.5) * 0.9, pts = N(6, j => { const x = s * (1.45 - j * (0.06 + 0.05 * seed(i))), y = y0 * (1 - j * 0.07) + (seed(i * 9 + j) - 0.5) * 0.09, z = sqrt(max(0.01, R * R - x * x - y * y)) + 0.004; return [x, y, z]; }); pipe(g, pts, t => 0.006 * (1 - t * 0.7), matte(0xdc8c84), { n: 30, m: 6 }); }
  const th = Math.asin(Ri / R), cg = new THREE.SphereGeometry(R + 0.012, 120, 30, 0, 2 * PI, 0, th); cg.rotateX(H);
  const q = cg.attributes.position, uv = cg.attributes.uv;
  for (let i = 0; i < q.count; i++) uv.setXY(i, 0.5 + q.getX(i) / (2 * Ri), 0.5 + q.getY(i) / (2 * Ri));
  mesh(g, cg, new THREE.MeshPhysicalMaterial({ map: irisTex(pr, Ri, base, sd), roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 }));
  const basic = o => new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: o, toneMapped: false, depthWrite: false });
  const hl = (x, y, rx, ry, o) => { const m = mesh(g, new THREE.CircleGeometry(1, 32), basic(o), x, y, sqrt(R * R - x * x - y * y) + 0.05); m.scale.set(rx, ry, 1); hush(m); m.renderOrder = 8; };
  hl(-0.3, 0.27, 0.11, 0.085, 0.93); hl(0.27, -0.3, 0.04, 0.035, 0.7);
  const up = x => { const t = cl((x + 1.55) / 3.1); return -0.1 + 0.04 * (2 * t - 1) * mirror + 0.82 * pow(sin(PI * pow(t, mirror > 0 ? 0.92 : 1.08)), 0.72); };
  const lo = x => { const t = cl((x + 1.55) / 3.1); return -0.1 + 0.04 * (2 * t - 1) * mirror - 0.66 * pow(sin(PI * pow(t, mirror > 0 ? 1.1 : 0.9)), 0.8); };
  const zf = (x, y) => { const lid = 0.66 + 1.12 * Math.exp(-pow(x * x / 2.9 + y * y * 1.1 / 2.3, 1.6)), crease = 0.085 * Math.exp(-pow((y - up(x) - 0.3 - 0.06 * cos(x)) / 0.075, 2)) * cl(1.5 - abs(x) * 0.8); return lid - crease + 0.14 * Math.exp(-pow((y - 1.55 - 0.1 * cos(x * 1.1)) / 0.3, 2)); };
  const open = (x, y) => (abs(x) >= 1.55 ? max(abs(x) - 1.55, abs(y + 0.1) - 0.02) : max(y - up(x), lo(x) - y));
  const face = (x, y, z) => { const top = z - zf(x, y), rim = 0.075 * Math.exp(-pow(max(0, open(x, y)) / 0.07, 2)); const d = max(max((top - rim) * 0.75, -(z - zf(x, y) + 0.32)), -open(x, y)); const qx = abs(x) - 2.0, qy = abs(y - 0.17) - 1.48, e = hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - 0.5; return max(d, e); };
  const skin = C(0xf0c29e), blush = C(0xe9a58c), rimC = C(0xd98d7e);
  blob(g, face, [-2.6, -1.9, 0.1], [2.6, 2.35, 2.2], 0.022, vflesh({ roughness: 0.68, clearcoat: 0.08 }), (x, y, z) => { const o = open(x, y), k = skin.clone().lerp(blush, cl((-y - 0.7) / 0.8) * 0.5 + cl((noise3(x * 2, y * 2, 1) - 0.5) * 0.6)); k.lerp(rimC, cl(1 - o / 0.07)); return k.multiplyScalar(1 + 0.05 * (noise3(x * 26, y * 26, z * 26) - 0.5)); });
  const lash = matte(0x24160f, { roughness: 0.5 });
  for (const [f, dir, n, len] of [[up, 1, 46, 0.34], [lo, -1, 30, 0.15]]) for (let i = 0; i < n; i++) {
    const x = -1.4 + 2.8 * (i + 0.5 * seed(i + dir * 7)) / n, y = f(x) + dir * 0.015, z = zf(x, y) + 0.02, l = len * (0.65 + 0.5 * seed(i + 33)) * (1 - 0.35 * pow(x / 1.5, 2)), fan = x * 0.16 + 0.05 * (seed(i) - 0.5);
    pipe(g, [[x, y, z], [x + fan * 0.5, y + dir * l * 0.4, z + l * 0.55], [x + fan, y + dir * l * 0.85, z + l * 0.62]], t => 0.018 * (1 - t * 0.85), lash, { n: 14, m: 6, ends: false });
  }
  for (const f of [up, lo]) pipe(g, N(25, i => { const x = -1.53 + 3.06 * i / 24, y = f(x); return [x, y, zf(x, y) + 0.01]; }), f === up ? 0.032 : 0.014, matte(f === up ? 0x5a3326 : 0xc07a6c), { n: 90, m: 8 });
  for (let i = 0; i < 420; i++) {
    const t = seed(i + 2), x = -1.6 + 3.1 * t, y = 1.45 + 0.34 * sin(PI * (t * 0.8 + 0.1)) + (seed(i + 50) - 0.5) * 0.24 * (1 - 0.6 * t), z = zf(x, y) + 0.012, a2 = 1.0 - 1.35 * t;
    const l = 0.17, x1 = x + cos(a2) * l, y1 = y + sin(a2) * l; line(g, [x, y, z], [x1, y1, zf(x1, y1) + 0.035], matte(0x4a2f1e), 0.008);
  }
  return { pupil: [0, 0, R + 0.02], iris: [0.52, -0.2, R - 0.08], white: [-1.05, -0.05, 1.3], lid: [0.2, 1.0, 1.55], lashes: [0.9, 0.7, 1.5] };
}

// ── 수정체와 섬모체를 크게. near면 가까운 곳(섬모체 수축·수정체 두꺼움)
export function lensZoom(p, near) {
  const g = grp(p), t = near ? 0.8 : 0.5, req = near ? 1.28 : 1.45, tip = near ? 1.78 : 2.12;
  revcut(g, [...arc(0, 3.05, 58, 122, 30), ...arc(0, 2.78, 58, 122, 30).reverse()], flesh(0xf2eee4), { cap: matte(0xf6f1e4) });
  const wide = near ? 0.62 : 0.4;
  const cil = [[-0.62, 2.776], [-wide, 2.5], [-wide * 0.95, (tip + 2.45) / 2], [-wide * 0.55, tip + 0.1], [0, tip], [wide * 0.55, tip + 0.1], [wide * 0.95, (tip + 2.45) / 2], [wide, 2.5], [0.62, 2.776]];
  revcut(g, cil, flesh(0xc0545a, { roughness: 0.55 }), { cap: matte(0xc4606a) });
  for (const k of [1, -1]) for (let i = 0; i < 6; i++) { const u = -0.7 + i * 0.28, rr = (near ? 0.82 : 0.96); pipe(g, N(9, j => { const s = j / 8; return [u * wide * rr * sin(PI * s) + (i - 2.5) * 0.012, k * (tip + 0.09 + (2.52 - tip) * s + 0.0), 0.012]; }), 0.012, matte(0x8f333c), { n: 24, m: 6 }); }
  const lensP = N(73, i => { const a = i * PI / 72; return [-t * cos(a), req * pow(sin(a), 0.92)]; });
  revcut(g, lensP, clear(0xf3df9a, 0.7), { cap: clear(0xf8e7a6, 0.9), order: 3 });
  for (const k of [1, -1]) pipe(g, lensP.map(([a, r]) => [a, k * r, 0.01]), 0.022, matte(0xbf9c3c), { n: 120, m: 8 });
  for (const k of [0.38, 0.66]) for (const s of [1, -1]) pipe(g, lensP.map(([a, r]) => [a * (k + 0.12), s * r * (k + 0.2), 0.012]), 0.007, matte(0xd8bd68), { n: 80, m: 6 });
  const z = matte(0x8d8468);
  for (let i = 0; i <= 12; i++) {
    const a = i * PI / 12, c = cos(a), s = sin(a), show = i === 0 || i === 12;
    for (const dx of show ? [-0.3, -0.12, 0.12, 0.3] : [-0.2, 0.2]) {
      const r0 = req * pow(sin(Math.acos(cl(abs(dx) / t))), 0.92) - 0.01, r1 = tip + 0.06 + abs(dx) * 0.2;
      const pts = N(9, j => { const u = j / 8, w = near ? 0.075 * sin(u * PI * 3) * sin(u * PI) : 0, a0 = dx + w, rr = mix(r0, r1, u); return [mix(dx, dx * 0.85, u) + w, rr * c, -rr * s + (show ? 0.012 : 0)]; });
      pipe(g, pts, show ? 0.012 : 0.007, z, { n: 40, m: 6, ends: false });
    }
  }
  return { lens: [0, 0, 0.02], ciliary: [0, (tip + 2.6) / 2, 0.05], zonule: [0.1, (req + tip) / 2 + 0.04, 0.02], wall: [0.9, 2.78, 0], front: [-t, 0, 0], back: [t, 0, 0] };
}

// ── 귀. 바깥이 -x, 안쪽이 +x.
export function loops(p, c, R = 0.46, r = 0.085, mat = flesh(0x90a8dc), rot = [0.42, -0.62, 0]) {
  const g = grp(p, ...c); g.rotation.set(rot[0], rot[1], rot[2], 'XYZ');
  const loop = (o, u, v, a0, a1, amp) => {
    const at = a => V(o).add(V(u).multiplyScalar(cos(a) * R)).add(V(v).multiplyScalar(sin(a) * R));
    const pts = N(40, i => at(a0 + (a1 - a0) * i / 39).toArray());
    pipe(g, pts, r, mat, { n: 90, m: 20 });
    const q = at(amp); ball(g, q.x, q.y, q.z, r * 1.85, r * 1.55, r * 1.55, mat);
  };
  const d = R * 0.92;
  loop([-0.06, d, 0], [1, 0, 0], [0, 1, 0], -PI * 0.32, PI * 1.32, -PI * 0.22);
  loop([0, d * 0.62, -d * 0.9], [0, 0, 1], [0, 1, 0], -PI * 0.3, PI * 1.3, -PI * 0.18);
  loop([d * 0.98, 0.02, 0.02], [1, 0, 0], [0, 0, 1], -PI * 0.8, PI * 0.86, PI * 0.74);
  return g;
}
export function cochlea(p, c, s = 1, mat = flesh(0xdd8f9c)) {
  const g = grp(p, ...c); g.scale.setScalar(s); g.rotation.set(0.15, -0.45, -0.5);
  const turns = 2.6, pts = N(130, i => { const t = i / 129, a = PI * 0.95 - t * turns * 2 * PI, R = 0.46 * (1 - 0.8 * t); return [R * cos(a), R * sin(a), 0.42 * t]; });
  pipe(g, pts, t => 0.17 * (1 - 0.66 * t), mat, { n: 400, m: 24 });
  pipe(g, pts.map(([x, y, z], i) => { const t = i / 129; return [x * 1.01, y * 1.01, z + 0.17 * (1 - 0.66 * t) - 0.004]; }), t => 0.011 * (1 - 0.5 * t), flesh(0xa9566a), { n: 400, m: 6 });
  return g;
}
export function auricle(p) {
  const g = grp(p, -1.72, -0.02, 0.0); g.rotation.y = -0.2;
  const sk = 0xefbf9b;
  const out = poly2([[0.22, 0.72], [-0.02, 1.32], [-0.42, 1.62], [-0.9, 1.52], [-1.16, 1.05], [-1.12, 0.35], [-0.9, -0.3], [-0.64, -0.9], [-0.42, -1.3], [-0.08, -1.36], [0.14, -1.02], [0.24, -0.55], [0.34, -0.2], [0.34, 0.3]]);
  const base = prism(out, -0.2, 0.22, 0.17);
  const bowl = ell([-0.14, -0.05, 0.36], [0.38, 0.47, 0.3]), scapha = chain([[0.0, 0.98, 0.33, 0.1], [-0.45, 1.3, 0.33, 0.13], [-0.82, 1.08, 0.33, 0.13], [-0.88, 0.45, 0.33, 0.13], [-0.68, -0.1, 0.33, 0.1]], 0.05), fossa = ell([-0.32, 0.68, 0.34], [0.2, 0.24, 0.2]);
  const rim = chain([[-0.1, 0.45, 0.14, 0.07], [0.1, 0.88, 0.2, 0.1], [-0.08, 1.33, 0.2, 0.12], [-0.45, 1.53, 0.2, 0.13], [-0.88, 1.4, 0.2, 0.13], [-1.07, 0.95, 0.2, 0.12], [-1.02, 0.35, 0.2, 0.11], [-0.8, -0.3, 0.18, 0.1], [-0.56, -0.82, 0.14, 0.09]], 0.05);
  const anti = chain([[-0.25, 1.02, 0.17, 0.08], [-0.55, 0.62, 0.21, 0.11], [-0.62, 0.15, 0.22, 0.13], [-0.55, -0.3, 0.22, 0.13], [-0.34, -0.57, 0.24, 0.13]], 0.06), anti2 = chain([[-0.55, 0.62, 0.2, 0.09], [-0.15, 0.62, 0.18, 0.06]], 0.05);
  const tragus = ell([0.2, -0.2, 0.3], [0.17, 0.25, 0.15]);
  const f = join(0.09, cut(base, bowl, scapha, fossa), rim, anti, anti2, tragus, ell([-0.3, -1.12, 0.03], [0.3, 0.27, 0.19]));
  const a = C(sk), b = C(0xd98e74);
  blob(g, f, [-1.35, -1.55, -0.3], [0.55, 1.8, 0.55], 0.022, vflesh({ roughness: 0.6, clearcoat: 0.12 }), (x, y, z) => a.clone().lerp(b, max(cl(1 - bowl(x, y, z) / 0.14), 0.6 * cl(1 - scapha(x, y, z) / 0.1))).multiplyScalar(1 + 0.05 * (noise3(x * 20, y * 20, z * 20) - 0.5)));
  const hole = ball(g, 0.02, -0.08, 0.075, 0.14, 0.2, 0.05, matte(0x5a2c22)); hole.rotation.y = 0.3;
  return g;
}
const TUBE = [[1.3, -0.45], [1.8, -0.55], [2.35, -1.12], [3.2, -1.68], [4.15, -2.12], [4.95, -2.4], [4.3, -3.0], [3.55, -2.45], [2.7, -1.92], [1.95, -1.38], [1.45, -0.85]];
const EAR_OUT = [[-1.62, 1.55], [-0.7, 2.05], [0.8, 2.3], [2.6, 2.32], [4.2, 2.0], [4.95, 1.0], [4.95, -1.2], [4.4, -2.45], [2.6, -2.72], [0.6, -2.3], [-0.6, -1.55], [-1.62, -1.2]];
const CANAL = [[-2.0, 0.24], [-1.1, 0.2], [-0.35, 0.34], [0.35, 0.4], [1.0, 0.42], [1.35, 0.72], [1.75, 0.9], [2.14, 0.7], [2.22, 0.2], [2.12, -0.3], [1.95, -0.62], [1.5, -0.66], [1.1, -0.48], [0.6, -0.36], [-0.1, -0.34], [-0.8, -0.46], [-2.0, -0.4]];
const INNER = [[2.14, 0.6], [2.2, 1.35], [2.75, 1.82], [3.55, 1.7], [3.9, 1.05], [3.62, 0.45], [4.02, -0.2], [3.96, -0.95], [3.35, -1.3], [2.65, -1.1], [2.3, -0.55], [2.16, -0.2]];
export function ear(p) {
  const g = grp(p);
  const out = poly2(EAR_OUT), canal = poly2(CANAL), inner = poly2(INNER, { smooth: true });
  const tp = poly2(TUBE, { smooth: true });
  const solid = prism(out, -1.15, 0, 0.09), h1 = prism(canal, -0.56, 0.5, 0.1), h2 = prism(inner, -0.72, 0.5, 0.14), h3 = prism(tp, -0.46, 0.5, 0.1);
  const f = cut(solid, h1, h2, h3);
  const skin = C(0xefbf9b), fat = C(0xf3d9a8), bone = C(0xe6d2a8), boneD = C(0xc4a878), muscle = C(0xc4706a), wallC = C(0xe29a8c), midW = C(0xd9a290), inW = C(0x8c6a66);
  blob(g, f, [-1.75, -2.85, -1.2], [5.05, 2.45, 0.05], 0.022, vflesh({ roughness: 0.66, clearcoat: 0.1 }), (x, y, z) => {
    const c = canal(x, y), i = inner(x, y), t = tp(x, y);
    if (z < -0.06 && c < 0.04) return x < 1.05 ? wallC : midW;
    if (z < -0.06 && i < 0.04) return inW;
    if (z < -0.06 && t < 0.04) return midW;
    const edge = -out(x, y);
    const v = vor(x + 0.1 * noise3(x * 3, y * 3, 0), y, 0, 0.17), pore = cl(1 - v / 0.016);
    const k = bone.clone().lerp(boneD, max(pore * (i < 0.18 || c < 0.18 ? 0.1 : 0.75), 0.25 * noise3(x * 9, y * 9, z * 9)));
    const mus = y + 1.4 - 0.22 * sin(x * 2.2) + 0.35 * pow(max(0, x - 0.6), 2) + 0.5 * pow(max(0, -x), 2);
    k.lerp(muscle.clone().multiplyScalar(0.92 + 0.16 * noise3(x * 2, y * 12, 0)), cl((0.04 - mus) / 0.08));
    k.lerp(C(0xeed3a4), cl((0.24 - c) / 0.08) * cl((0.9 - x) / 0.3));
    k.lerp(fat, cl((0.33 - edge) / 0.07) * cl((1.7 - x) / 0.8));
    k.lerp(skin, cl((0.15 - edge) / 0.04));
    return k;
  });
  for (const P of [canal.pts, inner.pts, tp.pts]) { let run = []; const flush = () => { if (run.length > 3) pipe(g, run, 0.022, matte(P === inner.pts ? 0xb29066 : 0xc4786a), { n: run.length * 3, m: 6 }); run = []; }; for (const [x, y] of [...P, P[0]]) { if (x > -1.58 && out(x, y) < -0.03 && (P === inner.pts || (P === canal.pts ? tp(x, y) > 0.02 : canal(x, y) > 0.02))) run.push([x, y, 0.004]); else flush(); } flush(); }
  auricle(g);
  pipe(g, [[-2.0, -0.08, -0.26], [-1.55, -0.1, -0.3], [-1.1, -0.12, -0.3]], 0.28, flesh(0xd9907c, { side: THREE.BackSide }), { n: 30, m: 32, ends: false });
  for (let i = 0; i < 30; i++) { const x = -1.45 + seed(i) * 0.9, top = i % 2, y = top ? 0.17 + 0.08 * cl((x + 1.1) / 0.8) : -0.4 + 0.02 * sin(x * 3), z = -0.05 - 0.38 * seed(i + 8); line(g, [x, y, z], [x - 0.1, y + (top ? -0.11 : 0.11), z], matte(0x6b4a34), 0.006); }
  const drum = grp(g, 1.02, 0.02, -0.24); drum.rotation.set(0, -0.62, -0.3);
  const dg = new THREE.SphereGeometry(1, 48, 32); const dm = mesh(drum, dg, clear(0xf0c9b0, 0.82)); dm.scale.set(0.045, 0.44, 0.34); dm.renderOrder = 4;
  const ring = mesh(drum, new THREE.TorusGeometry(1, 0.075, 12, 64), flesh(0xc4786a)); ring.rotation.y = H; ring.scale.set(0.34, 0.44, 0.5);
  const bm = c => flesh(c, { roughness: 0.42 });
  const z = -0.14;
  const mal = bm(0xfbf0d2), inc = bm(0xf0d9a4), sta = bm(0xfbf0d2);
  blob(g, join(0.05, chain([[1.04, -0.06, z - 0.06, 0.04], [1.17, 0.2, z, 0.05], [1.27, 0.47, z, 0.07]], 0.03), ell([1.3, 0.57, z], [0.125, 0.14, 0.11]), cap([1.2, 0.34, z], [1.08, 0.36, z - 0.04], 0.035, 0.015)), [0.85, -0.2, -0.4], [1.55, 0.8, 0.05], 0.012, mal);
  blob(g, join(0.05, ell([1.54, 0.55, z], [0.15, 0.125, 0.11]), chain([[1.54, 0.52, z, 0.065], [1.6, 0.25, z + 0.02, 0.048], [1.68, 0.05, z + 0.02, 0.035], [1.75, 0.04, z, 0.04]], 0.02), cap([1.58, 0.6, z], [1.86, 0.66, z - 0.05], 0.06, 0.02)), [1.3, -0.1, -0.4], [2.0, 0.8, 0.05], 0.012, inc);
  pipe(g, [[1.79, 0.035, z], [1.9, 0.14, z], [2.04, 0.17, z], [2.13, 0.13, z]], 0.032, sta, { n: 30, m: 10 });
  pipe(g, [[1.79, 0.035, z], [1.9, -0.07, z], [2.04, -0.1, z], [2.13, -0.06, z]], 0.032, sta, { n: 30, m: 10 });
  ball(g, 1.79, 0.035, z, 0.055, 0.055, 0.055, sta); ball(g, 2.16, 0.035, z, 0.042, 0.19, 0.12, sta);
  const vm = flesh(0xa09ad0);
  blob(g, join(0.14, ell([2.52, 0.08, -0.22], [0.34, 0.3, 0.26]), ell([2.7, 0.34, -0.3], [0.22, 0.24, 0.2])), [2.1, -0.3, -0.6], [3.05, 0.65, 0.1], 0.018, vm);
  loops(g, [2.78, 0.46, -0.16], 0.43, 0.075);
  cochlea(g, [3.06, -0.56, -0.3], 1.04);
  pipe(g, [[2.55, -0.05, -0.28], [2.68, -0.32, -0.3], [2.85, -0.45, -0.3]], 0.1, flesh(0xc394b8), { n: 30 });
  const nm = flesh(0xf2cb52, { roughness: 0.55 }), nl = matte(0xc99a26);
  const nerve = (pts, r) => { pipe(g, pts, r, nm, { n: 70, m: 20 }); for (const k of [-0.6, 0, 0.6]) pipe(g, pts.map(([x, y, zz]) => [x, y + k * r * 0.8, zz + r * sqrt(1 - k * k * 0.64) - 0.006]), 0.011, nl, { n: 60, m: 6 }); };
  nerve([[2.82, 0.26, -0.14], [3.34, 0.14, -0.04], [3.9, -0.14, 0.0], [4.5, -0.3, 0.02], [5.2, -0.36, 0.02]], 0.1);
  nerve([[3.14, -0.56, -0.06], [3.55, -0.66, 0.0], [3.98, -0.58, 0.02], [4.5, -0.52, 0.02], [5.2, -0.57, 0.02]], 0.11);
  return {
    pinna: [-2.62, 0.9, 0.2], canal: [-0.45, -0.06, 0], drum: [1.02, -0.22, 0], malleus: [1.28, 0.55, 0], incus: [1.6, 0.56, 0], stapes: [2.02, -0.09, 0], ossicles: [1.45, 0.45, 0], semi: [2.84, 1.28, 0], vestibule: [2.5, 0.06, 0.05], cochlea: [3.16, -0.7, 0.15], balanceNerve: [4.2, -0.22, 0.12], hearNerve: [4.4, -0.54, 0.14], tube: [3.1, -1.85, -0.1], middle: [1.6, -0.45, -0.3]
  };
}
export function earInner(p) {
  const g = grp(p);
  const vm = flesh(0xa09ad0);
  blob(g, join(0.14, ell([2.52, 0.08, -0.22], [0.36, 0.32, 0.28]), ell([2.7, 0.34, -0.3], [0.22, 0.24, 0.2])), [2.1, -0.35, -0.62], [3.05, 0.65, 0.12], 0.012, vm);
  ball(g, 2.19, 0.04, -0.14, 0.06, 0.17, 0.12, flesh(0xfbf0d2));
  pipe(g, [[1.75, 0.035, -0.14], [1.92, 0.15, -0.14], [2.15, 0.13, -0.14]], 0.034, flesh(0xfbf0d2), { n: 30 }); pipe(g, [[1.75, 0.035, -0.14], [1.92, -0.08, -0.14], [2.15, -0.06, -0.14]], 0.034, flesh(0xfbf0d2), { n: 30 }); ball(g, 1.75, 0.035, -0.14, 0.06, 0.06, 0.06, flesh(0xfbf0d2));
  loops(g, [2.78, 0.46, -0.16], 0.43, 0.075);
  cochlea(g, [3.06, -0.56, -0.3], 1.04);
  pipe(g, [[2.55, -0.05, -0.28], [2.68, -0.32, -0.3], [2.85, -0.45, -0.3]], 0.1, flesh(0xc394b8), { n: 30 });
  const nm = flesh(0xf2cb52, { roughness: 0.55 }), nl = matte(0xc99a26);
  const nerve = (pts, r) => { pipe(g, pts, r, nm, { n: 70, m: 20 }); for (const k of [-0.6, 0, 0.6]) pipe(g, pts.map(([x, y, zz]) => [x, y + k * r * 0.8, zz + r * sqrt(1 - k * k * 0.64) - 0.006]), 0.011, nl, { n: 60, m: 6 }); };
  nerve([[2.82, 0.26, -0.14], [3.34, 0.14, -0.04], [3.8, -0.14, 0.0], [4.3, -0.28, 0.02]], 0.1);
  nerve([[3.14, -0.56, -0.06], [3.55, -0.66, 0.0], [3.95, -0.6, 0.02], [4.3, -0.55, 0.02]], 0.11);
  return { stapes: [1.9, 0.1, -0.1], semi: [2.84, 1.28, 0], vestibule: [2.45, 0.0, 0.05], cochlea: [3.16, -0.7, 0.15], balanceNerve: [4.0, -0.2, 0.12], hearNerve: [4.1, -0.56, 0.14] };
}

// ── 코 단면. 얼굴이 -x. 코안 천장에 후각 상피, 그 위 뼈판과 후각 망울.
export function noseHead(p) {
  const g = grp(p), skin = flesh(0xf4d0b6, { roughness: 0.7, clearcoat: 0.1 }), line0 = matte(0xc0806a);
  slab(g, [[-0.35, 4.2], [0.9, 4.35], [2.5, 4.0], [3.5, 3.0], [3.7, 1.5], [3.3, 0.2], [2.7, -0.6], [2.6, -1.9], [1.0, -1.9], [0.3, -1.85], [-0.55, -1.7], [-0.85, -1.2], [-0.72, -0.75], [-0.98, -0.45], [-0.82, -0.2], [-1.05, 0.08], [-0.9, 0.22], [-1.85, 0.5], [-2.02, 0.82], [-1.6, 1.25], [-0.9, 2.1], [-0.78, 2.5], [-0.92, 2.85], [-0.8, 3.7]], -0.8, 0, skin, { r: 0.08, edge: line0, er: 0.024 });
  slab(g, [[-0.45, 3.72], [0.6, 4.05], [2.2, 3.8], [3.18, 2.9], [3.35, 1.8], [2.7, 1.55], [2.2, 1.95], [1.3, 2.3], [0.1, 2.34], [-0.45, 2.75]], -0.3, 0.02, matte(0xeed8b4), { r: 0.03 });
  const br = poly2([[-0.3, 3.55], [0.5, 3.86], [1.8, 3.75], [2.8, 3.1], [3.12, 2.15], [2.65, 1.85], [2.1, 2.22], [1.3, 2.52], [0.2, 2.56], [-0.3, 2.9]]);
  const groove = (x, y) => abs(noise3(x * 2.6 + 0.9 * noise3(x * 2, y * 2, 3), y * 2.6 + 0.9 * noise3(x * 2 + 5, y * 2, 7), 0.4) - 0.5);
  blob(g, (x, y, z) => prism(br, -0.2, 0.2, 0.16)(x, y, z) + 0.09 * max(0, 1 - groove(x, y) / 0.07), [-0.5, 2.3, -0.25], [3.35, 4.05, 0.3], 0.022, vflesh({ roughness: 0.55 }), (x, y) => C(0xeaa9a0).lerp(C(0xb8655f), cl(1 - groove(x, y) / 0.07)));
  slab(g, [[-1.68, 0.66], [-1.55, 1.0], [-0.95, 1.75], [-0.4, 2.1], [0.45, 2.14], [1.05, 1.92], [1.35, 1.35], [1.5, 0.7], [1.75, 0.3], [1.55, 0.12], [0.6, 0.38], [-0.4, 0.42], [-1.05, 0.56], [-1.45, 0.5]], 0, 0.035, matte(0x8a3a3e), { r: 0.012, edge: flesh(0xd98c8a), er: 0.04 });
  const conch = (pts, r) => pipe(g, pts.map(([x, y]) => [x, y, 0.07]), t => r * (0.35 + 0.65 * pow(sin(PI * (0.08 + 0.84 * t)), 0.5)), flesh(0xe89a94), { n: 60 });
  conch([[-0.55, 1.62], [0.0, 1.76], [0.6, 1.7], [1.05, 1.46]], 0.1);
  conch([[-0.9, 1.22], [-0.2, 1.38], [0.55, 1.3], [1.2, 0.98]], 0.13);
  conch([[-1.15, 0.8], [-0.35, 0.98], [0.5, 0.9], [1.35, 0.55]], 0.16);
  pipe(g, [[-0.62, 2.12, 0.06], [-0.2, 2.18, 0.06], [0.35, 2.19, 0.06], [0.8, 2.08, 0.06]], 0.075, flesh(0xc98a2c, { roughness: 0.65 }), { n: 60 });
  for (let i = 0; i < 26; i++) { const x = -0.55 + i * 0.05; line(g, [x, 2.13 - 0.03 * pow((x - 0.1), 2), 0.1], [x + 0.015, 2.0 - 0.05 * pow((x - 0.1), 2) - 0.04 * seed(i), 0.11], matte(0xe8b050), 0.008); }
  slab(g, [[-0.75, 2.34], [-0.2, 2.3], [0.5, 2.3], [1.1, 2.18], [1.55, 1.75], [1.65, 1.9], [1.15, 2.38], [0.5, 2.5], [-0.2, 2.49], [-0.75, 2.55]], -0.05, 0.07, matte(0xf3e4be), { r: 0.02, edge: matte(0xc6aa78), er: 0.014 });
  const nm = flesh(0xf2c84a);
  blob(g, join(0.08, ell([0.08, 2.66, 0.1], [0.5, 0.16, 0.16]), cap([0.4, 2.67, 0.09], [1.0, 2.64, 0.07], 0.08, 0.055)), [-0.5, 2.4, -0.1], [1.2, 2.9, 0.32], 0.012, nm);
  pipe(g, [[0.95, 2.64, 0.09], [1.5, 2.54, 0.27], [2.05, 2.6, 0.3], [2.45, 2.78, 0.3]], 0.055, nm, { n: 40 });
  for (let i = 0; i < 8; i++) { const x = -0.45 + i * 0.145; pipe(g, [[x, 2.17, 0.12], [x + 0.03, 2.35, 0.14], [x + 0.02 + (0.1 - x) * 0.12, 2.57, 0.14]], 0.017, nm, { n: 16, m: 8 }); }
  slab(g, [[-1.05, 0.34], [-0.4, 0.3], [0.6, 0.26], [1.3, 0.0], [1.45, -0.25], [1.15, -0.22], [0.55, 0.03], [-0.4, 0.07], [-0.98, 0.14]], 0, 0.07, matte(0xf0ddb6), { r: 0.02, edge: flesh(0xd98c8a), er: 0.03 });
  slab(g, [[-0.82, 0.0], [-0.2, 0.0], [0.6, -0.03], [1.3, -0.3], [1.75, -0.8], [1.7, -1.2], [0.8, -1.25], [-0.2, -1.15], [-0.62, -0.82], [-0.78, -0.45]], 0, 0.03, matte(0x7a2c33), { r: 0.01 });
  slab(g, [[-0.42, -0.35], [0.15, -0.14], [0.85, -0.22], [1.45, -0.55], [1.55, -1.05], [0.9, -1.15], [0.1, -1.05], [-0.35, -0.8], [-0.5, -0.55]], 0, 0.12, flesh(0xe4807e), { r: 0.05 });
  for (const [y, h] of [[-0.1, 0.24], [-0.6, 0.22]]) mesh(g, new THREE.CapsuleGeometry(0.075, h - 0.1, 6, 16), flesh(0xfdfaf0), -0.72, y, 0.08);
  slab(g, [[1.85, 1.9], [2.2, 1.45], [2.25, 0.0], [2.15, -1.9], [1.75, -1.9], [1.78, -0.6], [1.68, 0.2], [1.55, 0.75], [1.45, 1.4]], 0, 0.035, matte(0xa85a58), { r: 0.012, edge: flesh(0xd98c8a), er: 0.03 });
  return { nostril: [-1.45, 0.52, 0.1], cavity: [-0.6, 0.75, 0.1], epithelium: [0.0, 2.14, 0.14], cells: [-0.3, 2.08, 0.12], nerve: [1.6, 2.52, 0.18], bulb: [0.3, 2.68, 0.25], brain: [1.6, 3.3, 0.2], bone: [-0.6, 2.42, 0.1], mouth: [-0.3, -0.6, 0.12], air: [-2.45, 0.3, 0] };
}
// 후각 상피를 크게. 아래가 코안(점액), 위가 뼈와 후각 신경.
export function smellCells(p) {
  const g = grp(p);
  slab(g, [[-2.6, 0.0], [2.6, 0.0], [2.6, 2.1], [-2.6, 2.1]], -0.9, -0.3, matte(0xf1cfc2), { r: 0.06, smooth: false });
  const sup = flesh(0xf4c4b2, { roughness: 0.55 }), nucS = flesh(0xc77f88);
  const xs = [-1.85, -0.62, 0.62, 1.85];
  for (let i = 0; i < 5; i++) { const x = -2.47 + i * 1.235, w = i === 0 || i === 4 ? 0.12 : 0.34; const f = join(0.05, cap([x - w * 0.55, 0.25, -0.1], [x - w * 0.4, 1.85, -0.1], 0.17, 0.2), cap([x + w * 0.55, 0.25, -0.1], [x + w * 0.4, 1.85, -0.1], 0.17, 0.2), ell([x, 1.05, -0.1], [w + 0.08, 0.85, 0.18])); blob(g, f, [x - 0.7, -0.05, -0.35], [x + 0.7, 2.15, 0.2], 0.025, sup); ball(g, x, 1.5, 0.08, 0.14, 0.22, 0.07, nucS); }
  const nc = flesh(0x8e78c4), nn = flesh(0x584090), nm = flesh(0xf2c84a);
  xs.forEach((x, i) => {
    blob(g, join(0.16, ell([x, 0.95 + (i % 2) * 0.16, 0.14], [0.27, 0.4, 0.24]), chain([[x, 0.95, 0.14, 0.1], [x + 0.03, 0.45, 0.15, 0.085], [x, 0.04, 0.16, 0.13]], 0.05), chain([[x, 1.2, 0.14, 0.09], [x + 0.02, 1.8, 0.12, 0.065], [x, 2.15, 0.1, 0.055]], 0.04)), [x - 0.45, -0.2, -0.15], [x + 0.45, 2.3, 0.5], 0.018, nc);
    ball(g, x, 0.95 + (i % 2) * 0.16, 0.36, 0.14, 0.18, 0.06, nn);
    for (let k = -3; k <= 3; k++) pipe(g, [[x + k * 0.025, 0.0, 0.16 + 0.04 * (k % 2)], [x + k * 0.11, -0.18, 0.2 + 0.05 * (k % 2)], [x + k * 0.14 + 0.05 * sin(k * 2 + i), -0.38, 0.2]], 0.016, nc, { n: 16, m: 6 });
    pipe(g, [[x, 2.1, 0.1], [x * 0.93, 2.55, 0.08], [x * 0.7, 3.0, 0.06], [x * 0.38 + 0.2, 3.45, 0.04]], 0.05, nm, { n: 40 });
  });
  for (const [a, b] of [[-2.6, -1.56], [-1.3, -0.33], [-0.08, 0.92], [1.18, 1.6], [1.86, 2.6]]) slab(g, [[a, 2.22], [b, 2.22], [b, 2.62], [a, 2.62]], -0.5, 0.12, matte(0xf0e0b6, { roughness: 0.9 }), { r: 0.1, smooth: false });
  blob(g, ell([0.15, 3.52, 0.0], [1.35, 0.4, 0.34]), [-1.3, 3.0, -0.4], [1.6, 4.0, 0.4], 0.025, nm);
  for (let i = 0; i < 9; i++) ball(g, -0.75 + 0.22 * i, 3.45 + 0.16 * sin(i * 1.9), 0.3, 0.09, 0.09, 0.05, flesh(0xd99f2a));
  pipe(g, [[1.3, 3.52, 0], [2.0, 3.58, 0], [2.75, 3.75, 0]], 0.16, nm, { n: 30 });
  slab(g, [[-2.62, -0.62], [2.62, -0.62], [2.62, 0.0], [-2.62, 0.0]], -0.7, 0.34, clear(0xbfe3d8, 0.34), { r: 0.14, smooth: false });
  const gas = flesh(0x5ac08a);
  for (let i = 0; i < 16; i++) { const x = -2.2 + 4.4 * seed(i + 2), y = -0.82 - 0.55 * seed(i + 20), z = 0.3 * seed(i + 40); ball(g, x, y, z, 0.07, 0.07, 0.07, gas); ball(g, x + 0.1, y + 0.05, z, 0.05, 0.05, 0.05, gas); }
  return { cell: [-0.62, 1.2, 0.4], cilia: [0.62, -0.28, 0.25], mucus: [2.2, -0.35, 0.35], support: [1.23, 1.3, 0.15], nerve: [-0.95, 2.95, 0.1], bulb: [0.5, 3.6, 0.35], bone: [2.3, 2.42, 0.15], gas: [-1.0, -1.1, 0.2] };
}
// 혀를 위에서
export function tongue(p) {
  const g = grp(p);
  const o = poly2([[0, -2.55], [0.85, -2.35], [1.35, -1.6], [1.45, -0.4], [1.62, 0.9], [1.75, 2.1], [1.2, 2.55], [0, 2.65], [-1.2, 2.55], [-1.75, 2.1], [-1.62, 0.9], [-1.45, -0.4], [-1.35, -1.6], [-0.85, -2.35]]);
  const top = (x, z) => 0.42 + 0.18 * cl(1 - pow(x / 1.7, 2)) - 0.07 * Math.exp(-pow(x / 0.09, 2)) * cl((1.6 - z) / 1) - 0.1 * pow(cl((z - 1.2) / 1.5), 2);
  const d = (x, y, z) => { const a = o(x, -z) + 0.32, t = y - (top(x, z) - 0.32), b = y < 0.3 ? max(t, 0.28 - y) : t; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - 0.32; };
  const base = C(0xe88a8c), back = C(0xc96a76), tipc = C(0xf0a0a0);
  blob(g, (x, y, z) => d(x, y, z) - 0.022 * pow(cl(noise3(x * 11, y * 5, z * 11) * 1.6 - 0.4), 1.2), [-1.95, -0.1, -2.85], [1.95, 0.95, 2.9], 0.022, vflesh({ roughness: 0.55, clearcoat: 0.55 }), (x, y, z) => base.clone().lerp(back, cl((-z - 0.8) / 1.2)).lerp(tipc, cl((z - 1.2) / 1.2)).multiplyScalar(0.94 + 0.16 * noise3(x * 11, y * 5, z * 11)));
  const at = (x, z) => [x, top(x, z), z];
  for (let i = 0; i < 90; i++) { const x = -1.4 + 2.8 * seed(i * 3 + 1), z = -0.9 + 3.3 * seed(i * 3 + 2); if (o(x, -z) > -0.22 || abs(x) < 0.12) continue; const q = at(x, z), r = 0.04 + 0.026 * seed(i); ball(g, q[0], q[1] - 0.008, q[2], r, r * 0.7, r, flesh(0xf7b3b0, { roughness: 0.4 })); }
  for (let i = -4; i <= 4; i++) { const x = i * 0.27, z = -1.55 + abs(i) * 0.17, q = at(x, z); const t = mesh(g, new THREE.TorusGeometry(0.11, 0.042, 12, 32), flesh(0xb85c68), q[0], q[1] - 0.002, q[2]); t.rotation.x = H; ball(g, q[0], q[1], q[2], 0.082, 0.052, 0.082, flesh(0xe59098)); }
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -1.2 + i * 0.17; pipe(g, [[s * 1.34, 0.22, z], [s * 1.44, 0.34, z - 0.02], [s * 1.36, 0.48, z - 0.05]], 0.03, flesh(0xc25e6c), { n: 10, m: 8 }); }
  return { tip: at(0, 2.2), papilla: at(0.6, 0.9), back: at(0.27, -1.38), side: [1.45, 0.4, -0.8] };
}
// 맛봉오리 단면. 위가 혀 겉면, 맛구멍
export function tasteBud(p) {
  const g = grp(p);
  const bud = (x, y) => hypot(x / 1.12, (y - 1.55) / 1.38) - 1;
  const surf = x => 3.15 + 0.06 * sin(x * 3.3) - 0.28 * Math.exp(-pow(x / 0.3, 2));
  const epi = (x, y, z) => { const a = max(abs(x) - 2.5, max(-y, y - surf(x))), b = max(a, abs(z + 0.5) - 0.45); return max(b, -prism((u, v) => bud(u, v) * 1.1, -0.7, 0.5, 0.05)(x, y, z)); };
  blob(g, epi, [-2.65, -0.1, -1.0], [2.65, 3.35, 0.05], 0.02, vflesh({ roughness: 0.6 }), (x, y) => { const v = vor(x, y * 1.5, 0, 0.36), edge = cl(1 - v / 0.02); return C(0xf2b4ae).lerp(C(0xd98a8c), edge * 0.8).lerp(C(0xfbd9d0), cl((y - 2.7) / 0.4)); });
  slab(g, [[-2.5, -1.0], [2.5, -1.0], [2.5, 0.02], [-2.5, 0.02]], -0.95, -0.05, matte(0xf0d6b8), { r: 0.08, smooth: false });
  const cellC = [0x9a84c8, 0xb49cd8];
  [-0.76, -0.5, -0.25, 0, 0.25, 0.5, 0.76].forEach((u, i) => {
    const z = -0.14 + 0.1 * (i % 2), pts = [[u * 0.55, 0.32, z, 0.07], [u * 1.02, 0.9, z, 0.15], [u * 1.08, 1.55, z, 0.155], [u * 0.62, 2.3, z, 0.1], [u * 0.16, 2.87, z, 0.05]];
    blob(g, chain(pts, 0.04), [u - 0.6, 0.1, -0.45], [u + 0.6, 3.05, 0.3], 0.015, flesh(cellC[i % 2]));
    ball(g, u * 1.06, 1.15 + 0.22 * (i % 2), z + 0.13, 0.085, 0.17, 0.055, flesh(0x5a4490));
    for (let k = -1; k <= 1; k++) line(g, [u * 0.16, 2.88, z], [u * 0.2 + k * 0.035, 3.13 + 0.03 * seed(i + k), z + 0.04], flesh(0x7a62b0), 0.011);
  });
  const nm = flesh(0xf2c84a);
  for (const [x, i] of [[-0.45, 0], [-0.15, 1], [0.15, 2], [0.45, 3]]) pipe(g, [[x, 0.38, 0.02 - 0.1 * (i % 2)], [x * 0.6, -0.05, 0.02], [x * 0.25 + 0.05, -0.5, 0.04], [0.5, -0.82, 0.05]], 0.045, nm, { n: 30 });
  pipe(g, [[0.4, -0.8, 0.05], [1.3, -0.95, 0.05], [2.95, -0.9, 0.05]], 0.14, nm, { n: 40 });
  const taste = flesh(0x5ac08a);
  for (let i = 0; i < 12; i++) ball(g, -0.8 + 1.6 * seed(i + 4), 3.3 + 0.5 * seed(i + 9), 0.0, 0.055, 0.055, 0.055, taste);
  return { pore: [0, 2.98, 0.05], cell: [0.62, 1.55, 0.12], bud: [-0.9, 1.6, 0.05], nerve: [1.8, -0.92, 0.2], surface: [-1.8, 3.1, 0], substance: [0.5, 3.6, 0] };
}

// ── 피부 단면. temp: null(감각점), 'cold', 'hot'
export function skin(p, temp = null) {
  const g = grp(p), W = 3.0, cold = temp === 'cold', hot = temp === 'hot';
  const hx = temp ? -0.9 : -1.95;
  const bumps = x => cold ? 0.17 * Math.exp(-pow((x - hx) / 0.2, 2)) + 0.1 * pow(max(0, sin(x * 7.3 + 0.7)), 6) : 0;
  const top = x => 1.55 + 0.05 * sin(x * 2.7) + 0.035 * sin(x * 7.1 + 1) + bumps(x);
  const derm = x => top(x) - 0.42 - 0.1 * pow(abs(sin(x * 5.2)), 0.7);
  const fat = x => -0.55 + 0.09 * sin(x * 2.3) + 0.05 * sin(x * 6.1);
  const body = (x, y, z) => { const a = abs(x) - W, b = max(y - (top(x) + 0.03 * noise3(x * 6, 0, z * 6) - 0.015), -1.75 - y), c = abs(z + 0.8) - 0.8, d = max(a, max(b, c)); return d; };
  blob(g, body, [-W - 0.08, -1.83, -1.7], [W + 0.08, 1.9, 0.06], 0.022, vflesh({ roughness: 0.66, clearcoat: 0.12 }), (x, y, z) => {
    if (y > top(x) - 0.05 && z < -0.02) return C(0xeeba96).multiplyScalar(1 - 0.1 * cl(1 - vor(x, z, 0, 0.3) / 0.02));
    if (y > top(x) - 0.11) return C(0xd99c7c);
    if (y > derm(x)) return C(0xf0b597).lerp(C(0xc98468), cl(1 - (y - derm(x)) / 0.09)).multiplyScalar(1 - 0.09 * cl(1 - vor(x, y * 1.8, z, 0.14) / 0.012));
    if (y > fat(x)) return C(0xf4a9a0).lerp(C(0xf8c4b4), noise3(x * 3, y * 9 + sin(x * 4), 0));
    return C(0xf7dc8e);
  });
  for (let i = 0; i < 110; i++) { const x = -W + 0.16 + 5.68 * seed(i * 3 + 5), y = -1.62 + 0.95 * seed(i * 3 + 6), r = 0.13 + 0.09 * seed(i + 70); if (y + r > fat(x) - 0.04) continue; ball(g, x, y, -0.03, r, r * 0.88, 0.09, flesh(seed(i) > 0.5 ? 0xf9df8c : 0xf3d072, { roughness: 0.4 })); }
  const art = flesh(0xc93a32), vn = flesh(0x3f5fb4), k = cold ? 0.45 : hot ? 1.75 : 1;
  const flowA = N(13, i => { const x = -W + i * 0.5; return [x, -0.34 + 0.06 * sin(i * 1.7), 0.04]; }), flowV = N(13, i => { const x = -W + i * 0.5; return [x, -0.52 + 0.06 * sin(i * 1.7 + 0.5), 0.02]; });
  pipe(g, flowA, 0.06 * k, art, { n: 120 }); pipe(g, flowV, 0.065 * k, vn, { n: 120 });
  for (const x of (temp ? [-2.35, -1.6, -0.15, 0.55, 1.3, 2.1, 2.65] : [-1.2, 0.45, 2.2])) {
    const yt = derm(x) + 0.0;
    pipe(g, [[x - 0.12, -0.33, 0.04], [x - 0.17, 0.3, 0.06], [x - 0.09, yt - 0.14, 0.07], [x, yt + 0.03, 0.07]], 0.032 * k, art, { n: 40, m: 10 });
    pipe(g, [[x, yt + 0.03, 0.07], [x + 0.09, yt - 0.14, 0.07], [x + 0.17, 0.28, 0.06], [x + 0.12, -0.5, 0.03]], 0.032 * k, vn, { n: 40, m: 10 });
    if (hot) { ball(g, x, yt + 0.0, 0.07, 0.1, 0.06, 0.05, art); }
  }
  // 털과 털주머니
  const hairs = temp ? [[-0.9, 0], [1.75, 1]] : [[-1.95, 0]];
  const sweatX = temp ? [0.95, -2.0] : [];
  for (const [x0] of hairs) {
    const lean = cold ? 0.02 : hot ? 0.95 : 0.45, base = [x0 - 0.62 * min(0.6, cold ? 0.15 : 0.5), -0.2, 0.08], mouth = [x0, top(x0) - 0.04, 0.08];
    const dir = [mouth[0] - base[0], mouth[1] - base[1]], dl = hypot(...dir);
    pipe(g, [base, [(base[0] + mouth[0]) / 2, (base[1] + mouth[1]) / 2, 0.08], mouth], t => 0.15 - 0.075 * t, flesh(0xd9917a), { n: 40 });
    ball(g, base[0], base[1], 0.1, 0.2, 0.22, 0.14, flesh(0xc4775f)); ball(g, base[0], base[1] - 0.1, 0.2, 0.08, 0.09, 0.05, flesh(0xc93a32));
    const up = cold ? [0.05, 1.0] : [sin(lean), cos(lean)], len = 1.25;
    const tip = [mouth[0] + up[0] * len * (hot ? 1.05 : 1), mouth[1] + up[1] * len];
    const hm = matte(0x3a2618, { roughness: 0.45 });
    pipe(g, [[base[0], base[1], 0.21], [mouth[0] - dir[0] / dl * 0.35, mouth[1] - dir[1] / dl * 0.35, 0.18], [mouth[0] + 0.01, mouth[1], 0.12], [(mouth[0] + tip[0]) / 2 + (hot ? -0.05 : 0.03), (mouth[1] + tip[1]) / 2 + (hot ? 0.09 : 0), 0.12], [tip[0], tip[1], 0.12]], t => 0.035 * (1 - 0.72 * t), hm, { n: 60, m: 10 });
    const a0 = [mouth[0] + (cold ? 0.75 : 0.95), top(mouth[0] + 0.85) - 0.3, 0.1], a1 = [(base[0] + mouth[0]) / 2 + 0.06, (base[1] + mouth[1]) / 2 - 0.05, 0.1];
    pipe(g, [a0, [(a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2 - (cold ? 0 : 0.14), 0.14], a1], t => (cold ? 0.05 + 0.06 * sin(PI * t) : 0.04 + 0.015 * sin(PI * t)), flesh(0xb8434a), { n: 40 });
    ball(g, mouth[0] + 0.14, (base[1] + mouth[1]) / 2 + 0.18, 0.08, 0.13, 0.17, 0.07, flesh(0xf3cf6a));
  }
  // 땀샘
  for (const x0 of sweatX) {
    const coil = N(90, i => { const t = i / 89, a = t * 9.5 * PI; return [x0 + 0.2 * cos(a) * (0.6 + 0.4 * sin(t * 7)) + 0.05 * sin(a * 0.37), 0.06 + 0.3 * t + 0.1 * sin(a), 0.1 + 0.06 * sin(a * 1.6)]; });
    const sm = flesh(0xf1e7c6, { roughness: 0.35 });
    pipe(g, coil, 0.042, sm, { n: 400, m: 10 });
    const end = coil[coil.length - 1], yt = top(x0);
    pipe(g, [end, [x0 + 0.1, 0.62, 0.1], [x0 - 0.06, 0.95, 0.1], [x0 + 0.05, yt - 0.3, 0.1], [x0 - 0.02, yt - 0.12, 0.09], [x0, yt + 0.0, 0.07]], 0.042, sm, { n: 70, m: 10 });
    ball(g, x0, yt + 0.0, 0.02, 0.07, 0.03, 0.07, matte(0x8a5040));
  }
  if (hot) {
    const water = clear(0x9fd8f4, 0.78);
    const drip = (x, z, s) => { const y = top(x); const m = ball(g, x, y + 0.6 * s, z, s, s * 0.78, s, water); m.userData.noShadow = true; ball(g, x - s * 0.35, y + s * 0.95, z + s * 0.6, s * 0.18, s * 0.14, s * 0.18, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); };
    for (const x of sweatX) drip(x, 0.0, 0.17);
    for (let i = 0; i < 9; i++) drip(-2.6 + 5.2 * seed(i + 3), -0.25 - 1.1 * seed(i + 30), 0.07 + 0.07 * seed(i + 60));
  }
  if (temp) return { surface: [2.4, top(2.4), -0.3], hair: [-0.9 + (cold ? 0.05 : 0.75), top(-0.9) + (cold ? 1.0 : 0.62), 0.12], muscle: [-0.35, 0.95, 0.14], vessel: [1.3, derm(1.3), 0.07], flow: [2.3, -0.34, 0.15], sweat: [0.95, 0.25, 0.2], drop: [0.95, top(0.95) + 0.15, 0], pore: [-2.0, top(-2.0), 0.08], fat: [2.0, -1.2, 0.08], epidermis: [2.8, top(2.8) - 0.22, 0.02], dermis: [2.8, 0.1, 0.02] };
  // 감각점 받아들이는 곳
  const nm = flesh(0xf2c84a), recpt = flesh(0x7a4ea8);
  pipe(g, [[-3.0, -0.86, 0.08], [-1.5, -0.8, 0.08], [0, -0.92, 0.08], [1.5, -0.8, 0.08], [3.0, -0.86, 0.08]], 0.075, nm, { n: 100 });
  const fib = (x, x1, y1, r = 0.022) => pipe(g, [[x, -0.84, 0.08], [x + (x1 - x) * 0.3, -0.3, 0.1], [x1 - (x1 - x) * 0.15, (y1 - 0.3) / 2, 0.11], [x1, y1, 0.11]], r, nm, { n: 40, m: 8 });
  const free = x => { const y = derm(x) - 0.08; fib(x + 0.06, x, y); for (const [dx, h] of [[-0.13, 0.34], [-0.02, 0.42], [0.11, 0.3]]) pipe(g, [[x, y - 0.03, 0.11], [x + dx * 0.55, y + h * 0.5, 0.11], [x + dx, min(top(x + dx) - 0.14, y + h), 0.1]], 0.017, recpt, { n: 14, m: 6 }); };
  [-2.72, -2.32, -1.34, -0.62, 0.02, 0.88, 1.72, 2.78].forEach(free);
  const touch = x => { const y = derm(x) - 0.04; fib(x - 0.1, x, y - 0.2); ball(g, x, y, 0.09, 0.1, 0.17, 0.08, flesh(0xf6e6c2)); pipe(g, N(50, i => { const t = i / 49; return [x + 0.09 * sin(t * PI * 9), y - 0.15 + 0.29 * t, 0.17]; }), 0.022, flesh(0x2f8f6a), { n: 160, m: 6 }); };
  [-1.0, 0.45, 2.25].forEach(touch);
  const press = (x, y) => { fib(x - 0.2, x - 0.08, y - 0.16, 0.03); for (let i = 0; i < 4; i++) { const k = 1 - i * 0.2; const t = mesh(g, new THREE.TorusGeometry(1, 0.085 / k * 0.9, 8, 48), flesh(i % 2 ? 0x5a86c4 : 0xbcd6f0), x, y, 0.13 + i * 0.012); t.scale.set(0.2 * k, 0.28 * k, 0.2 * k); } ball(g, x, y, 0.1, 0.19, 0.27, 0.07, flesh(0xd8e8f8)); ball(g, x, y - 0.02, 0.19, 0.028, 0.09, 0.028, flesh(0x34589a)); };
  [[-1.55, -0.1], [-0.25, -0.16], [1.3, -0.08], [2.55, -0.14]].forEach(([x, y]) => press(x, y));
  const cold1 = x => { const y = derm(x) - 0.3; fib(x + 0.12, x, y - 0.08); ball(g, x, y, 0.1, 0.13, 0.12, 0.08, flesh(0x9fd4e8)); pipe(g, N(70, i => { const t = i / 69; return [x + 0.09 * sin(t * 21) * sin(PI * (0.1 + 0.8 * t)), y + 0.08 * cos(t * 29), 0.18]; }), 0.017, flesh(0x1f6f9a), { n: 200, m: 6 }); };
  [-0.05 - 0.28, 1.95].forEach(cold1);
  const warm = x => { const y = 0.3; fib(x - 0.14, x - 0.2, y - 0.02); const m = ball(g, x, y, 0.11, 0.26, 0.1, 0.08, flesh(0xf4a15a)); m.rotation.z = 0.25; for (const k of [-0.035, 0.035]) pipe(g, [[x - 0.23, y - 0.06 + k, 0.17], [x - 0.08, y + k * 1.6, 0.2], [x + 0.08, y - k, 0.2], [x + 0.23, y + 0.06 + k, 0.17]], 0.014, flesh(0xb25a1e), { n: 24, m: 6 }); };
  [0.78].forEach(warm);
  return { pain: [1.72, derm(1.72) + 0.2, 0.13], touch: [0.45, derm(0.45), 0.18], pressure: [1.3, -0.08, 0.2], cold: [1.95, derm(1.95) - 0.3, 0.18], warm: [0.78, 0.3, 0.2], nerve: [2.9, -0.86, 0.16], hair: [-1.62, top(-1.95) + 0.8, 0.12], epidermis: [2.95, top(2.95) - 0.2, 0.02], dermis: [2.95, 0.15, 0.02], fat: [2.6, -1.3, 0.08], vessel: [-2.6, -0.4, 0.1] };
}

// ── 뉴런. 색은 모두 같게 해서 색으로 종류가 드러나지 않게 한다.
const NC = 0xf0a64a, NUC = 0x7d4a8e;
const dirv = a => [cos(a), sin(a)];
// 가지 돌기가 있는 신경 세포체
export function soma(p, x, y, z = 0, { r = 0.45, angles = [70, 120, 170, 215, 265], len = 0.95, sd = 1, lo = 0.11 } = {}) {
  const parts = [ell([x, y, z], [r, r * 0.92, r * 0.62])];
  angles.forEach((deg, i) => {
    const a = deg * PI / 180, L = len * (0.8 + 0.45 * seed(sd + i)), [c, s] = dirv(a), bend = (seed(sd + i + 9) - 0.5) * 0.7;
    const m = [x + c * (r + L * 0.45), y + s * (r + L * 0.45), z + (seed(i + sd + 3) - 0.5) * 0.2], e = [x + cos(a + bend * 0.5) * (r + L), y + sin(a + bend * 0.5) * (r + L), z + (seed(i + sd + 4) - 0.5) * 0.3];
    parts.push(chain([[x + c * r * 0.5, y + s * r * 0.5, z, r * 0.36], [...m, lo * r / 0.45 * 0.75], [...e, 0.032]], 0.03));
    for (const k of [-1, 1]) { const b = a + k * (0.55 + 0.3 * seed(i * 3 + k + sd)), t = [m[0] + cos(b) * L * 0.45, m[1] + sin(b) * L * 0.45, m[2] + k * 0.08]; parts.push(cap(m, t, 0.05, 0.022)); parts.push(cap([(m[0] + t[0]) / 2, (m[1] + t[1]) / 2, (m[2] + t[2]) / 2], [t[0] + cos(b + k * 0.8) * L * 0.18, t[1] + sin(b + k * 0.8) * L * 0.18, t[2]], 0.028, 0.018)); }
  });
  const R = r + len * 1.75;
  blob(p, join(0.09, ...parts), [x - R, y - R, z - 0.6], [x + R, y + R, z + 0.6], 0.022, flesh(NC, { roughness: 0.45 }));
  const n = ball(p, x + 0.02, y, z + r * 0.56, r * 0.42, r * 0.42, r * 0.14, flesh(NUC)); ball(p, x + 0.06, y + 0.04, z + r * 0.68, r * 0.13, r * 0.13, r * 0.07, flesh(0x4e2a60));
  return n;
}
export function axon(p, pts, { r = 0.08, myelin = true, seg = 0.55, gap = 0.1, skip = [], ragged = [], mr = 0.2 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), L = c.getLength();
  pipe(p, pts, r, flesh(NC), { n: max(60, Math.round(L * 30)), m: 16 });
  const nodes = [];
  if (myelin) {
    const n = max(1, floor((L - 0.5) / (seg + gap))), used = n * seg + (n - 1) * gap, start = (L - used) / 2;
    for (let i = 0; i < n; i++) {
      const s0 = start + i * (seg + gap); nodes.push(c.getPointAt((s0 + seg / 2) / L).toArray());
      if (skip.includes(i)) continue;
      const q = N(12, j => c.getPointAt((s0 + seg * j / 11) / L).toArray());
      if (ragged.includes(i)) {
        for (let k = 0; k < 7; k++) { const at = c.getPointAt((s0 + seg * (0.05 + 0.9 * seed(i * 11 + k))) / L), a = seed(k + i) * 2 * PI; const m = ball(p, at.x, at.y + sin(a) * mr * 0.62, at.z + cos(a) * mr * 0.62, mr * (0.22 + 0.3 * seed(k * 3 + i)), mr * 0.3, mr * 0.3, flesh(0xe6d6b8, { roughness: 0.6 })); m.rotation.z = seed(k) * 2; }
        continue;
      }
      pipe(p, q, t => mr * pow(max(0.02, sin(PI * (0.04 + 0.92 * t))), 0.22), flesh(0xf7eccd, { roughness: 0.4 }), { n: 50, m: 28, ends: true });
    }
  }
  return { nodes, curve: c };
}
// 축삭 말단: 갈라진 가지 끝의 둥근 단추
export function terminals(p, at, dir, { n = 4, len = 0.55, spread = 1.1, sd = 4 } = {}) {
  const a0 = Math.atan2(dir[1], dir[0]), ends = [];
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / (n - 1) - 0.5) * spread + (seed(sd + i) - 0.5) * 0.15, l = len * (0.8 + 0.4 * seed(sd + i + 5));
    const e = [at[0] + cos(a) * l, at[1] + sin(a) * l, at[2] + (seed(i + sd) - 0.5) * 0.25];
    pipe(p, [at, [at[0] + cos(a0) * l * 0.35 + cos(a) * l * 0.2, at[1] + sin(a0) * l * 0.35 + sin(a) * l * 0.2, at[2]], e], t => 0.055 - 0.025 * t, flesh(NC), { n: 24, m: 10 });
    ball(p, e[0], e[1], e[2], 0.085, 0.085, 0.085, flesh(NC)); ends.push(e);
  }
  return ends;
}
// 근육 다발(가로 방향 섬유)
export function muscle(p, x, y, z, { len = 1.4, r = 0.75, rot = 0, tendon = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = rot;
  const prof = t => pow(max(0, sin(PI * (0.09 + 0.82 * t))), 0.6);
  const fiber = (oy, oz, rr, col) => pipe(g, N(11, i => { const t = i / 10, k = 0.35 + 0.65 * prof(t); return [-len + 2 * len * t, oy * k, oz * k]; }), t => rr * (0.3 + 0.7 * prof(t)), flesh(col, { roughness: 0.5 }), { n: 90, m: 16 });
  const cols = [0xc0413d, 0xcc514a, 0xb53a3a];
  fiber(0, 0, r * 0.62, 0xb83c3a);
  for (let i = 0; i < 9; i++) { const a = i * 2 * PI / 9; fiber(cos(a) * r * 0.66, sin(a) * r * 0.55, r * 0.3, cols[i % 3]); }
  for (let k = -5; k <= 5; k++) for (let i = 0; i < 5; i++) { const t = 0.5 + k * 0.07, a = (i - 2) * 0.62, q = prof(t), m = mesh(g, new THREE.TorusGeometry(r * 0.3 * (0.3 + 0.7 * q), 0.012, 6, 24), matte(0xe2837a), -len + 2 * len * t, sin(a) * r * 0.66 * (0.35 + 0.65 * q), cos(a) * r * 0.55 * (0.35 + 0.65 * q)); m.rotation.y = H; }
  if (tendon) for (const s of [-1, 1]) pipe(g, [[s * len * 0.93, 0, 0], [s * (len + 0.2), 0, 0], [s * (len + 0.5), 0.02, 0]], t => 0.22 - 0.12 * t, flesh(0xf2e6cc), { n: 20 });
  return g;
}
// 피부 조각(감각 신경 끝이 닿는 곳). 윗면이 겉
export function skinPatch(p, x, y, z, { w = 1.4, h = 1.3, rot = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = rot;
  const body = (a, b, c) => { const q = max(abs(a) - w / 2, max(b - (h / 2 + 0.04 * sin(a * 9)), -h / 2 - b)); return max(q, abs(c + 0.35) - 0.35); };
  blob(g, body, [-w / 2 - 0.1, -h / 2 - 0.1, -0.8], [w / 2 + 0.1, h / 2 + 0.15, 0.08], 0.018, vflesh({ roughness: 0.66 }), (a, b) => (b > h / 2 - 0.1 ? C(0xdc9e7e) : b > h / 2 - 0.34 ? C(0xf0b597) : b > -h / 2 + 0.34 ? C(0xf4a9a0) : C(0xf7dc8e)));
  for (let i = 0; i < 9; i++) ball(g, -w / 2 + 0.14 + (w - 0.28) * i / 8, -h / 2 + 0.15 + 0.06 * (i % 2), -0.02, 0.11, 0.1, 0.06, flesh(0xf6d67c));
  g.traverse(o => { o.userData.noShadow = true; });
  return g;
}
// 척수 가로 단면. 앞(배 쪽)이 아래
export function cord(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.set(s, s, 1);
  slab(g, N(24, i => { const a = i * 2 * PI / 24; return [cos(a) * 2.0, sin(a) * 1.62 + (abs(a - 3 * PI / 2) < 0.2 ? 0.26 : 0) - (abs(a - PI / 2) < 0.2 ? 0.1 : 0)]; }), -0.7, -0.14, flesh(0xf6ead2, { roughness: 0.55 }), { r: 0.08, edge: flesh(0xcdb184), er: 0.035 });
  slab(g, [[-0.14, 0.2], [-0.55, 0.62], [-0.85, 1.25], [-1.14, 1.18], [-0.98, 0.45], [-1.0, 0.0], [-1.34, -0.7], [-0.95, -1.14], [-0.45, -0.85], [-0.14, -0.26], [0.14, -0.26], [0.45, -0.85], [0.95, -1.14], [1.34, -0.7], [1.0, 0.0], [0.98, 0.45], [1.14, 1.18], [0.85, 1.25], [0.55, 0.62], [0.14, 0.2]], -0.2, -0.1, flesh(0xcfa9a4, { roughness: 0.6 }), { r: 0.03 });
  ball(g, 0, -0.02, -0.09, 0.075, 0.075, 0.03, matte(0x8d6a64));
  pipe(g, [[0, -1.6, -0.1], [0, -1.0, -0.12], [0, -0.55, -0.12]], 0.025, matte(0xd9c49c), { n: 20 });
  for (let i = 0; i < 90; i++) { const a = seed(i) * 2 * PI, k = sqrt(seed(i + 90)); const px = cos(a) * 1.8 * k, py = sin(a) * 1.4 * k; if (abs(px) < 1.35 && abs(py) < 1.25) continue; ball(g, px, py, -0.14, 0.035, 0.035, 0.015, matte(0xe4d2b0)); }
  g.traverse(o => { o.userData.noShadow = true; });
  return g;
}
// 감각 뉴런: 피부 쪽 끝(start)에서 말단(end)까지, 세포체는 옆 가지에
export function sensory(p, start, mid, end, { stalk = [0, 0.6], sd = 7, term = 4, skinEnd = true, myelin = true } = {}) {
  const a = axon(p, [start, mid, end], { myelin, mr: 0.17, seg: 0.5 });
  if (skinEnd) terminals(p, start, [start[0] - mid[0], start[1] - mid[1]], { n: 4, len: 0.5, sd });
  if (term) terminals(p, end, [end[0] - mid[0], end[1] - mid[1]], { n: term, len: 0.42, sd: sd + 3 });
  const s = [mid[0] + stalk[0], mid[1] + stalk[1], mid[2]];
  pipe(p, [mid, [(mid[0] + s[0]) / 2, (mid[1] + s[1]) / 2, mid[2]], s], 0.065, flesh(NC), { n: 20 });
  ball(p, s[0], s[1], s[2], 0.36, 0.33, 0.26, flesh(NC)); ball(p, s[0], s[1], s[2] + 0.22, 0.15, 0.15, 0.07, flesh(NUC)); ball(p, s[0] + 0.03, s[1] + 0.03, s[2] + 0.29, 0.05, 0.05, 0.03, flesh(0x4e2a60));
  return { soma: s, node: a.nodes, start, end };
}

// 하나짜리 뉴런(운동 뉴런 꼴): 가지 돌기, 세포체, 말이집 축삭, 말단
export function oneNeuron(p, { myelin = true, skip = [], ragged = [], y = 0 } = {}) {
  soma(p, -2.6, y, 0, { r: 0.52, angles: [65, 112, 160, 205, 250, 300], len: 0.9, sd: 3 });
  const a = axon(p, [[-2.2, y, 0], [-1.2, y - 0.16, 0], [0.3, y + 0.14, 0], [1.8, y - 0.1, 0], [2.85, y, 0]], { myelin, skip, ragged, r: 0.09, mr: 0.23, seg: 0.62, gap: 0.12 });
  const e = terminals(p, [2.85, y, 0], [1, 0.02], { n: 5, len: 0.8, spread: 1.6, sd: 12 });
  const i = a.nodes.length - 2;
  return { dendrite: [-3.45, y + 0.8, 0.1], soma: [-2.6, y - 0.36, 0.25], nucleus: [-2.58, y, 0.4], axon: [a.nodes[1][0], a.nodes[1][1], 0.24], myelin: [a.nodes[i][0], a.nodes[i][1] + 0.2, 0.05], node: [(a.nodes[1][0] + a.nodes[2][0]) / 2, (a.nodes[1][1] + a.nodes[2][1]) / 2, 0.1], terminal: e[2], damaged: ragged.length ? [a.nodes[ragged[0]][0], a.nodes[ragged[0]][1], 0.2] : [0, 0, 0] };
}

// ── 뇌 정중 단면. 이마가 -x.
const fold = (x, y, z, k = 1.9) => abs(noise3(x * k + 1.3 * noise3(x * 1.6, y * 1.6, z * 1.6 + 3), y * k + 1.3 * noise3(x * 1.6 + 5, y * 1.6, z * 1.6 + 7), z * k + 0.7 * noise3(x * 2, y * 2 + 9, z * 2)) - 0.5);
export function brain(p, { head = true } = {}) {
  const g = grp(p);
  const cereb = poly2([[-3.15, 0.45], [-3.05, 1.35], [-2.45, 2.2], [-1.45, 2.78], [-0.2, 2.95], [1.15, 2.75], [2.3, 2.15], [3.05, 1.2], [3.1, 0.35], [2.6, -0.12], [1.75, -0.02], [1.2, 0.35], [0.55, 0.62], [-0.3, 0.62], [-0.95, 0.2], [-1.45, -0.32], [-2.15, -0.28], [-2.8, 0.0]]);
  const cc = [[-1.55, 0.62], [-1.68, 1.02], [-1.3, 1.45], [-0.5, 1.68], [0.4, 1.6], [1.15, 1.24], [1.48, 0.78]];
  const cing = poly2([[-2.0, 0.42], [-2.22, 1.15], [-1.7, 1.85], [-0.6, 2.18], [0.55, 2.08], [1.45, 1.72], [2.15, 2.0], [1.55, 1.55], [2.0, 0.9], [1.4, 0.4], [0.4, 0.8], [-1.0, 0.6]]);
  const cdist = (x, y) => abs(cing(x, y));
  const groove = (x, y, z) => { const a = max(0, 1 - fold(x, y, z) / 0.065), inside = cing(x, y) < 0, c = z > -0.12 ? max(0, 1 - cdist(x, y) / 0.075) : 0; return max(inside && z > -0.12 ? a * 0.35 : a, c); };
  const base = prism(cereb, -1.5, 0.05, 0.6);
  const col = C(0xeeb1a4), dark = C(0xb4625c), inner = C(0xf2c2b4);
  blob(g, (x, y, z) => base(x, y, z) + 0.13 * groove(x, y, z), [-3.35, -0.5, -1.55], [3.3, 3.15, 0.12], 0.027, vflesh({ roughness: 0.55, clearcoat: 0.3 }), (x, y, z) => { const c = (z > -0.12 && cing(x, y) < 0 ? inner : col).clone().lerp(dark, cl(groove(x, y, z) * 1.15)); return c.multiplyScalar(0.96 + 0.08 * noise3(x * 14, y * 14, z * 14)); });
  const flat = o => { o.userData.noShadow = true; return o; };
  flat(pipe(g, cc.map(([x, y]) => [x, y, 0.06]), t => 0.1 + 0.11 * pow(abs(t - 0.45) * 1.8, 2) + 0.03 * sin(PI * t), flesh(0xfbf0dc, { roughness: 0.5 }), { n: 120, m: 24 }));
  flat(pipe(g, [[-1.45, 0.55, 0.05], [-0.8, 0.74, 0.05], [-0.1, 0.92, 0.05], [0.55, 0.9, 0.05], [1.2, 0.7, 0.05]], 0.045, flesh(0xf7e8d0), { n: 60 }));
  slab(g, [[-1.45, 0.7], [-0.6, 1.3], [0.4, 1.35], [1.1, 0.95], [0.5, 0.9], [-0.3, 0.85], [-1.0, 0.65]], -0.04, 0.1, flesh(0xd98f8a), { r: 0.03 });
  // 간뇌: 시상과 시상 하부
  blob(g, join(0.16, ell([0.02, 0.4, 0.02], [0.68, 0.44, 0.24]), ell([-0.42, -0.04, 0.02], [0.44, 0.32, 0.22]), cap([-0.6, -0.15, 0.02], [-0.82, -0.52, 0.04], 0.1, 0.06)), [-1.05, -0.7, -0.3], [0.8, 0.9, 0.35], 0.018, flesh(0xb99ad2, { roughness: 0.45 }));
  ball(g, -0.9, -0.72, 0.08, 0.22, 0.2, 0.18, flesh(0xe6a04c));
  // 중간뇌
  const mid = poly2([[0.38, 0.22], [0.9, 0.3], [1.42, 0.1], [1.45, -0.35], [1.2, -0.56], [0.75, -0.7], [0.42, -0.58], [0.3, -0.2]]);
  blob(g, prism(mid, -0.4, 0.2, 0.2), [0.15, -0.85, -0.45], [1.6, 0.45, 0.25], 0.018, flesh(0x7fb8a0, { roughness: 0.45 }));
  pipe(g, [[0.6, 0.02, 0.21], [1.0, -0.12, 0.21], [1.35, -0.5, 0.21], [1.55, -0.9, 0.12]], 0.035, flesh(0x56826f), { n: 40 });
  // 연수
  const med = poly2([[0.38, -0.66], [0.8, -0.72], [1.2, -0.6], [1.38, -1.1], [1.42, -1.65], [1.46, -2.15], [0.9, -2.2], [0.74, -1.8], [0.3, -1.45], [0.2, -1.05]]);
  blob(g, prism(med, -0.45, 0.22, 0.2), [0.05, -2.3, -0.5], [1.6, -0.45, 0.27], 0.018, flesh(0xe8c06a, { roughness: 0.45 }));
  // 소뇌
  const cbl = poly2([[1.55, -0.3], [2.2, -0.12], [2.95, -0.3], [3.32, -0.88], [3.05, -1.55], [2.35, -1.86], [1.72, -1.66], [1.6, -1.2], [1.38, -0.72]]);
  const stripe = (x, y) => max(0, 1 - abs(sin((hypot((x - 1.45) * 0.9, y + 0.85) * 12.5) + 1.2 * noise3(x * 3, y * 3, 2))) / 0.42);
  blob(g, (x, y, z) => prism(cbl, -1.1, 0.1, 0.4)(x, y, z) + 0.045 * stripe(x, y), [1.25, -2.0, -1.15], [3.45, 0.0, 0.16], 0.018, vflesh({ roughness: 0.55 }), (x, y) => C(0xe58a78).lerp(C(0x9e443c), stripe(x, y)));
  const tree = (pts, r) => flat(pipe(g, pts.map(([x, y]) => [x, y, 0.1]), t => r * (1 - 0.65 * t), flesh(0xfbf0dc), { n: 30, m: 10 }));
  tree([[1.42, -0.78], [1.85, -0.92], [2.3, -0.92]], 0.11);
  [[[2.0, -0.9], [2.2, -0.6], [2.25, -0.35]], [[2.25, -0.92], [2.65, -0.7], [2.95, -0.55]], [[2.3, -0.92], [2.75, -1.0], [3.12, -1.0]], [[2.2, -0.95], [2.55, -1.3], [2.85, -1.45]], [[1.95, -0.95], [2.15, -1.35], [2.2, -1.65]], [[1.7, -0.9], [1.8, -1.2], [1.78, -1.45]]].forEach(q => tree(q, 0.065));
  // 척수
  pipe(g, [[1.16, -2.05, -0.1], [1.25, -2.6, -0.14], [1.42, -3.3, -0.24], [1.5, -3.95, -0.34], [1.48, -4.5, -0.42]], t => 0.3 - 0.07 * t, flesh(0xf4dca6, { roughness: 0.45 }), { n: 60, m: 32 });
  pipe(g, [[1.16, -2.1, 0.19], [1.25, -2.6, 0.15], [1.42, -3.3, 0.04], [1.5, -3.95, -0.08], [1.48, -4.45, -0.17]], 0.028, flesh(0xc9a06a), { n: 60 });
  for (let i = 0; i < 6; i++) { const y = -2.45 - i * 0.37, x = 1.22 + 0.055 * i; for (const s2 of [-1, 1]) pipe(g, [[x + s2 * 0.2, y, -0.15], [x + s2 * 0.48, y - 0.09, -0.2], [x + s2 * 0.68, y - 0.27, -0.25]], 0.05, flesh(0xeac574), { n: 16, m: 10 }); }
  if (head) {
    const prof = [[-0.3, 3.55], [1.6, 3.35], [3.15, 2.35], [3.75, 0.9], [3.55, -0.7], [2.75, -2.0], [2.45, -3.1], [2.6, -4.3], [-0.6, -4.3], [-0.85, -3.5], [-2.2, -3.4], [-2.6, -2.9], [-2.5, -2.45], [-2.85, -2.15], [-2.65, -1.95], [-2.95, -1.7], [-3.55, -1.45], [-3.6, -1.15], [-3.25, -0.6], [-3.55, 0.3], [-3.6, 1.45], [-2.85, 2.7], [-1.6, 3.4]];
    const m = slab(g, prof, -1.9, -1.72, matte(0xf8e2d2, { roughness: 0.9 }), { r: 0.04, edge: matte(0xd9a48c), er: 0.028 }); m.userData.noShadow = true;
  }
  return { cerebrum: [-1.7, 2.3, 0.1], callosum: [-0.45, 1.66, 0.3], diencephalon: [-0.1, 0.38, 0.28], hypothalamus: [-0.45, -0.08, 0.26], pituitary: [-0.9, -0.72, 0.28], midbrain: [0.85, -0.2, 0.22], medulla: [0.82, -1.35, 0.24], cerebellum: [2.65, -1.2, 0.18], cord: [1.38, -3.2, 0.1] };
}
// 작게 쓰는 뇌(전신 그림). 앞에서 본 모습
function miniBrain(p, y, k = 1, mat = null) {
  const col = C(0xeb9e96), dk = C(0xb35a58);
  const e = (x, yy, z) => min(ell([-0.19, 0.06, 0], [0.27, 0.3, 0.38])(x, yy, z), ell([0.19, 0.06, 0], [0.27, 0.3, 0.38])(x, yy, z));
  const gr = (x, yy, z) => cl(1 - fold(x, yy, z, 9) / 0.08);
  const g = grp(p, 0, y, 0); g.scale.setScalar(k);
  blob(g, (x, yy, z) => e(x, yy, z) + 0.028 * gr(x, yy, z), [-0.55, -0.35, -0.45], [0.55, 0.45, 0.45], 0.012, mat || vflesh({ roughness: 0.5 }), mat ? undefined : (x, yy, z) => col.clone().lerp(dk, gr(x, yy, z)));
  blob(g, (x, yy, z) => ell([0, -0.22, -0.12], [0.34, 0.16, 0.24])(x, yy, z) + 0.01 * sin(yy * 90), [-0.4, -0.45, -0.45], [0.4, 0.0, 0.2], 0.012, mat || flesh(0xd4685c));
  return g;
}
const ghostBody = (p, lo) => B.body(p, { lo, hi: [2.3, 10.05, 0.8], s: 0.04, base: 0.08, rim: 0.55 });
// 전신 신경계: 중추(뇌·척수)는 붉은색, 말초는 파란색
export function nervous(p) {
  const cen = 0xd9503f, per = 0x2f74c0;
  miniBrain(p, 9.34, 1.08);
  pipe(p, [[0, 9.12, -0.1], [0, 8.6, -0.15], [0, 7.8, -0.2], [0, 6.8, -0.2], [0, 5.9, -0.18], [0, 5.35, -0.18]], t => 0.085 - 0.03 * t, flesh(cen), { n: 90 });
  const n = (pts, r) => pipe(p, pts, t => r * (1 - 0.45 * t), flesh(per), { n: 60, m: 10 });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) { const y = 7.75 - i * 0.29; n([[s * 0.05, y, -0.18], [s * 0.38, y - 0.06, -0.1], [s * (0.68 - 0.015 * i), y - 0.22, 0.08], [s * (0.5 - 0.01 * i), y - 0.38, 0.3]], 0.022); }
    n([[s * 0.05, 8.25, -0.17], [s * 0.6, 7.85, -0.1], [s * 1.14, 7.45, -0.05], [s * 1.34, 6.7, -0.05], [s * 1.52, 5.95, -0.03], [s * 1.68, 5.2, 0], [s * 1.86, 4.4, 0.03], [s * 1.95, 3.82, 0.05]], 0.05);
    n([[s * 0.08, 8.05, -0.17], [s * 0.66, 7.6, -0.06], [s * 1.05, 7.0, 0.02], [s * 1.4, 6.05, 0.06], [s * 1.6, 5.2, 0.06], [s * 1.8, 4.3, 0.09], [s * 1.82, 3.8, 0.1]], 0.036);
    for (const dx of [-0.11, -0.02, 0.07]) n([[s * 1.88, 4.3, 0.06], [s * (1.92 + dx), 4.0, 0.08], [s * (1.93 + dx * 1.3), 3.68, 0.08]], 0.018);
    n([[s * 0.05, 5.6, -0.18], [s * 0.3, 5.0, -0.14], [s * 0.48, 4.4, -0.05], [s * 0.52, 3.4, -0.02], [s * 0.55, 2.4, 0], [s * 0.57, 1.5, -0.02], [s * 0.6, 0.6, 0.02], [s * 0.63, 0.25, 0.3], [s * 0.66, 0.18, 0.5]], 0.062);
    n([[s * 0.05, 6.0, -0.18], [s * 0.4, 5.4, -0.05], [s * 0.66, 4.7, 0.1], [s * 0.62, 3.7, 0.18], [s * 0.6, 2.9, 0.2], [s * 0.52, 2.35, 0.15]], 0.036);
    n([[s * 0.55, 2.4, 0], [s * 0.68, 1.8, 0.05], [s * 0.7, 0.9, 0.04], [s * 0.68, 0.3, 0.18]], 0.03);
  }
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) n([[0, 5.4 - i * 0.05, -0.18], [s * (0.08 + 0.05 * i), 4.95, -0.16], [s * (0.14 + 0.09 * i), 4.5, -0.1]], 0.022);
  ghostBody(p, [-2.3, -0.1, -0.8]);
  return { brain: [0.2, 9.5, 0.4], cord: [0, 6.4, -0.1], central: [0, 7.3, -0.1], peripheral: [1.52, 5.95, 0], arm: [-1.52, 5.95, 0], leg: [0.53, 3.0, 0], rib: [-0.66, 6.9, 0.1] };
}
// 내분비샘: 뇌하수체, 갑상샘, 이자(위 뒤)
export function glands(p, { lo = [-2.3, 3.6, -0.8], brain: withBrain = true, stomach = true } = {}) {
  if (withBrain) miniBrain(p, 9.45, 1.0, clear(0xe9a49c, 0.42));
  pipe(p, [[0, 9.3, 0.22], [0, 9.17, 0.32], [0, 9.07, 0.37]], 0.022, flesh(0xe98a3c), { n: 16 });
  ball(p, 0, 9.04, 0.38, 0.09, 0.08, 0.08, flesh(0xf08a2c));
  const tr = flesh(0xd8e6e4, { roughness: 0.5 });
  pipe(p, [[0, 8.6, 0.12], [0, 8.2, 0.14], [0, 7.6, 0.05]], 0.08, tr, { n: 30 });
  for (let y = 7.7; y < 8.6; y += 0.13) { const t = mesh(p, new THREE.TorusGeometry(0.087, 0.019, 8, 32), flesh(0xf2f6f4), 0, y, y > 8.2 ? 0.14 - 0.01 * (y - 8.2) : 0.05 + 0.15 * (y - 7.6) / 1); t.rotation.x = H; }
  const th = flesh(0xc94a5e, { roughness: 0.45 });
  blob(p, (x, y, z) => join(0.07, chain([[-0.1, 8.02, 0.22, 0.075], [-0.21, 8.22, 0.22, 0.13], [-0.19, 8.47, 0.17, 0.05]], 0.03), chain([[0.1, 8.02, 0.22, 0.075], [0.21, 8.22, 0.22, 0.13], [0.19, 8.47, 0.17, 0.05]], 0.03), cap([-0.12, 8.08, 0.25], [0.12, 8.08, 0.25], 0.055, 0.055))(x, y, z) + 0.006 * sin(x * 70) * sin(y * 70), [-0.45, 7.85, 0.0], [0.45, 8.62, 0.45], 0.012, th);
  const panc = chain([[-0.3, 5.66, 0.02, 0.17], [-0.02, 5.78, 0.05, 0.12], [0.34, 5.83, 0.03, 0.12], [0.7, 6.02, -0.02, 0.075]], 0.07);
  blob(p, (x, y, z) => panc(x, y, z) + 0.016 * sin(34 * x) * sin(37 * y) * sin(33 * z), [-0.6, 5.35, -0.25], [0.9, 6.25, 0.3], 0.014, flesh(0xf2bc3c, { roughness: 0.5 }));
  pipe(p, [[-0.27, 5.66, 0.18], [0.1, 5.79, 0.17], [0.42, 5.86, 0.14], [0.68, 6.0, 0.06]], 0.018, flesh(0xc8842a), { n: 40 });
  if (stomach) {
    const sf = chain([[0.14, 6.72, 0.12, 0.09], [0.32, 6.62, 0.26, 0.22], [0.52, 6.43, 0.3, 0.27], [0.46, 6.17, 0.34, 0.24], [0.22, 6.03, 0.38, 0.17], [0.0, 6.02, 0.36, 0.09]], 0.1);
    const s = blob(p, sf, [-0.2, 5.75, -0.1], [0.9, 7.0, 0.7], 0.022, clear(0xe78f82, 0.34)); s.renderOrder = 5; s.userData.noShadow = true; s.userData.plain = true;
    pipe(p, [[0.01, 6.02, 0.36], [-0.22, 6.0, 0.28], [-0.36, 5.84, 0.14], [-0.34, 5.6, 0.1], [-0.12, 5.48, 0.08], [0.15, 5.46, 0.06]], 0.075, clear(0xe8a090, 0.4), { n: 60 }).userData.noShadow = true;
    pipe(p, [[0, 7.7, -0.15], [0.02, 7.1, -0.1], [0.14, 6.72, 0.1]], 0.065, clear(0xe8a090, 0.4), { n: 30 }).userData.noShadow = true;
  }
  ghostBody(p, lo);
  return { pituitary: [0, 9.04, 0.46], thyroid: [0.22, 8.24, 0.36], pancreas: [0.36, 5.82, 0.16], stomach: [0.55, 6.45, 0.56], brain: [-0.3, 9.6, 0.4], windpipe: [0, 8.65, 0.25] };
}

// ── 사람 장면
const SKIN = () => matte(0xf2c9a2, { roughness: 0.62 });
// 월드 좌표로 손발을 적으면 몸의 방향(turn)에 맞춰 몸 안 좌표로 바꾼다
export function kid(p, x, z, o = {}) {
  const { turn = 0, look = 0, nod = 0 } = o, c = cos(turn), sn = sin(turn);
  const loc = q => q && [c * (q[0] - x) - sn * (q[2] - z), q[1], sn * (q[0] - x) + c * (q[2] - z)];
  const q = { ...o };
  for (const k of ['hip', 'chest', 'head']) if (o[k]) q[k] = loc(o[k]);
  for (const k of ['hands', 'elbows', 'feet', 'knees']) if (o[k]) q[k] = o[k].map(loc);
  const g = child(p, x, z, q), hd = g.children[g.children.length - 1];
  hd.rotation.y = look; hd.rotation.x = nod; g.userData.head = hd;
  return g;
}
const finger = (p, pts, r = 0.034) => { pipe(p, pts, t => r * (1.08 - 0.25 * t), SKIN(), { n: 24, m: 12 }); const e = pts[pts.length - 1]; ball(p, e[0], e[1], e[2], r * 0.83, r * 0.83, r * 0.83, SKIN()); };
function chair(p, x, z, turn = 0, c = 0xc98f55) {
  const g = grp(p, x, 0, z); g.rotation.y = turn;
  box(g, 0.8, 0.09, 0.74, matte(c, { roughness: 0.6 }), 0, 0.72, 0, 0.03);
  for (const a of [-0.34, 0.34]) for (const b of [-0.31, 0.31]) cyl(g, 0.038, 0.032, 0.7, metal(0x8d98a4), a, 0.35, b, 20);
  for (const a of [-0.34, 0.34]) cyl(g, 0.038, 0.038, 0.85, metal(0x8d98a4), a, 1.18, -0.33, 20);
  box(g, 0.82, 0.3, 0.07, matte(c, { roughness: 0.6 }), 0, 1.46, -0.33, 0.03);
}
function room(p, { wall = 0xf1e6d2, floor = 0xc9945c, board = true, bg } = {}) {
  p.parent.background = C(bg || wall);
  box(p, 24, 9, 0.2, matte(wall, { roughness: 0.95 }), 0, 4.5, -2.4, 0.02);
  for (let i = -16; i <= 16; i++) box(p, 0.66, 0.1, 6.4, matte(C(floor).multiplyScalar(0.9 + 0.2 * seed(i + 40)), { roughness: 0.55 }), i * 0.68, -0.05, 0.7, 0.01);
  box(p, 24, 0.22, 0.08, matte(0xa9784a), 0, 0.11, -2.27, 0.02);
  if (board) { box(p, 4.6, 2.2, 0.08, matte(0x9a6c42), -1.6, 2.7, -2.26, 0.04); box(p, 4.3, 1.92, 0.06, matte(0x2e5a48, { roughness: 0.9 }), -1.6, 2.7, -2.21, 0.02); box(p, 4.4, 0.08, 0.2, matte(0x9a6c42), -1.6, 1.62, -2.18, 0.02); for (let i = 0; i < 3; i++) box(p, 0.22, 0.05, 0.06, matte([0xffffff, 0xf7d76a, 0xf2a0a0][i]), -2.6 + i * 0.3, 1.69, -2.14, 0.02); }
}
function windowAt(p, x, y, w = 2.2, h = 2.1, sky = 0x9fd0f0) {
  box(p, w + 0.2, h + 0.2, 0.08, matte(0xfaf6ee), x, y, -2.27, 0.03);
  box(p, w, h, 0.04, new THREE.MeshBasicMaterial({ color: sky }), x, y, -2.21, 0.01);
  for (let i = 0; i < 5; i++) ball(p, x - w * 0.4 + i * w * 0.2, y - h * 0.38 + 0.08 * sin(i * 2), -2.2, w * 0.14, h * 0.13, 0.03, matte(i % 2 ? 0x6a9a4a : 0x7fb05a));
  for (const dx of [0]) box(p, 0.08, h, 0.06, matte(0xfaf6ee), x + dx, y, -2.17, 0.01);
  box(p, w, 0.08, 0.06, matte(0xfaf6ee), x, y + 0.15, -2.17, 0.01);
  box(p, w + 0.4, 0.1, 0.26, matte(0xe8dcc4), x, y - h / 2 - 0.13, -2.18, 0.03);
}

// 거울로 눈을 보는 학생과 눈 밑에 투명 자를 댄 짝
export function pupilScene(p) {
  room(p, { wall: 0x9d9a98, floor: 0x8c6a4c, board: true });
  windowAt(p, 2.6, 2.7, 1.9, 2.0, 0x55617a);
  chair(p, -0.6, -0.1, 0.25);
  const a = kid(p, -0.6, 0, { turn: 0.3, look: 0.0, shirt: 0x3f6fa8, hair: 0x2c201a, hip: [-0.62, 0.9, -0.1], chest: [-0.6, 1.57, 0], head: [-0.57, 2.17, 0.08], knees: [[-0.72, 0.86, 0.66], [-0.25, 0.86, 0.6]], feet: [[-0.75, 0.08, 0.72], [-0.2, 0.08, 0.66]], hands: [[-1.32, 1.82, 0.62], [-0.2, 1.05, 0.62]], elbows: [[-1.36, 1.28, 0.3], [0.02, 1.25, 0.25]] });
  const m = grp(p, -1.38, 2.12, 0.66); m.rotation.y = 0.95;
  const f = torus(m, 0.3, 0.05, paint(0xc8502e), 0, 0, 0); f.scale.y = 1.12;
  const gl = cyl(m, 0.29, 0.29, 0.03, metal(0xdbe8f2, { roughness: 0.08 }), 0, 0, 0, 48); gl.rotation.x = H; gl.scale.z = 1.12;
  line(m, [0, -0.34, 0], [0.04, -0.6, -0.02], paint(0xc8502e), 0.05);
  const b = kid(p, 1.05, 0.15, { turn: -0.7, shirt: 0xd88a3a, hair: 0x4a2f20, hip: [1.1, 0.95, 0.1], chest: [0.98, 1.58, 0.2], head: [0.86, 2.14, 0.3], hands: [[0.17, 1.93, 0.62], [1.1, 1.1, 0.6]], elbows: [[0.5, 1.45, 0.62], [1.4, 1.25, 0.4]], feet: [[0.85, 0.08, 0.3], [1.35, 0.08, 0.05]] });
  const r = grp(p, -0.36, 2.025, 0.62); r.rotation.y = 0.12;
  const rm = box(r, 1.2, 0.1, 0.025, clear(0xcdeefa, 0.55), 0, 0, 0, 0.006); rm.userData.plain = true;
  for (let i = 0; i <= 22; i++) box(r, 0.008, i % 5 ? 0.028 : 0.048, 0.006, matte(0x24425a), -0.55 + i * 0.05, 0.031 - (i % 5 ? 0 : 0.01), 0.017, 0.001);
  finger(p, [[0.17, 1.93, 0.62], [0.14, 1.955, 0.66], [0.11, 2.0, 0.66]]);
  finger(p, [[0.17, 1.96, 0.62], [0.15, 2.05, 0.6], [0.11, 2.05, 0.58]]);
  return { mirror: [-1.38, 2.12, 0.66], ruler: [-0.55, 2.02, 0.66], pupil: [-0.47, 2.15, 0.45], student: [-0.57, 2.5, 0.3], partner: [0.86, 2.5, 0.4] };
}
// 짝이 자를 잡고 있고, 앉은 학생이 0 눈금 옆에서 손가락을 벌린다
export function rulerScene(p) {
  room(p, { wall: 0xf2e8d6, board: true });
  windowAt(p, 3.1, 2.6, 2.0, 1.9);
  chair(p, -1.35, -0.05, 1.05);
  kid(p, -1.35, 0, { turn: 1.0, look: -0.25, nod: 0.18, shirt: 0x2f8f78, hair: 0x2c201a, hip: [-1.38, 0.9, -0.02], chest: [-1.2, 1.56, 0.04], head: [-1.04, 2.14, 0.1], knees: [[-0.66, 0.86, -0.12], [-0.8, 0.86, 0.45]], feet: [[-0.55, 0.08, -0.12], [-0.7, 0.08, 0.55]], hands: [[-0.34, 1.34, 0.5], [-1.0, 1.0, 0.55]], elbows: [[-0.95, 1.22, 0.55], [-1.6, 1.2, 0.4]] });
  table(p, -0.42, 0.55, 0.62, 0.7, 1.2);
  kid(p, 1.25, 0, { turn: -0.95, look: 0.2, nod: 0.12, shirt: 0xc8552f, hair: 0x4a2f20, hip: [1.28, 0.95, 0], chest: [1.14, 1.6, 0.05], head: [1.0, 2.18, 0.1], hands: [[0.34, 2.33, 0.52], [1.3, 1.1, 0.55]], elbows: [[0.75, 1.82, 0.65], [1.66, 1.25, 0.3]], feet: [[0.95, 0.08, 0.25], [1.5, 0.08, -0.15]] });
  const r = grp(p, 0.1, 1.92, 0.55); r.rotation.y = -0.15;
  box(r, 0.17, 1.05, 0.035, matte(0xf3d68a, { roughness: 0.4 }), 0, 0, 0, 0.008);
  for (let i = 0; i <= 30; i++) box(r, i % 5 ? 0.05 : 0.085, 0.007, 0.006, matte(0x3a2c14), -0.085 + (i % 5 ? 0.028 : 0.045), -0.48 + i * 0.032, 0.021, 0.001);
  finger(p, [[0.34, 2.33, 0.52], [0.24, 2.42, 0.62], [0.13, 2.4, 0.6]]);
  finger(p, [[0.34, 2.33, 0.52], [0.24, 2.45, 0.47], [0.11, 2.42, 0.49]]);
  finger(p, [[-0.34, 1.34, 0.5], [-0.2, 1.34, 0.72], [0.02, 1.4, 0.77], [0.12, 1.42, 0.74]], 0.042);
  finger(p, [[-0.34, 1.37, 0.5], [-0.18, 1.43, 0.36], [0.02, 1.46, 0.33], [0.14, 1.46, 0.36]], 0.04);
  return { ruler: [0.1, 1.95, 0.6], zero: [0.1, 1.45, 0.6], fingers: [-0.06, 1.38, 0.76], sitter: [-1.04, 2.6, 0.2], partner: [1.0, 2.65, 0.2] };
}
// 무릎 반사: 걸터앉은 다리와 고무망치
export function kneeTap(p) {
  room(p, { wall: 0xf2e8d6, board: false });
  box(p, 1.9, 0.14, 1.1, matte(0xd9ab6b), -0.75, 1.4, 0, 0.05);
  for (const a of [-1.55, 0.05]) for (const b of [-0.4, 0.4]) box(p, 0.13, 1.34, 0.13, matte(0xb98553), a, 0.67, b, 0.03);
  kid(p, -0.55, 0, { turn: 1.25, look: 0.05, nod: 0.25, shirt: 0x2f8f78, hair: 0x2c201a, hip: [-0.6, 1.7, 0], chest: [-0.68, 2.37, 0], head: [-0.64, 2.95, 0.02], knees: [[0.28, 1.6, -0.22], [0.3, 1.6, 0.25]], feet: [[0.36, 0.64, -0.22], [0.48, 0.66, 0.25]], hands: [[-0.55, 1.55, -0.55], [-0.5, 1.55, 0.55]], elbows: [[-0.9, 1.9, -0.45], [-0.88, 1.9, 0.45]] });
  const tip = [0.45, 1.4, 0.42];
  const hm = grp(p, tip[0] + 0.1, tip[1], tip[2] + 0.02);
  const head = mesh(hm, new THREE.CylinderGeometry(0.07, 0.17, 0.24, 3), paint(0xc8502e, { roughness: 0.6 }), 0, 0, 0); head.rotation.z = H;
  line(hm, [0.08, 0, 0], [0.95, -0.12, 0.06], metal(0xc3ccd6), 0.035);
  line(hm, [0.62, -0.075, 0.04], [0.98, -0.125, 0.065], matte(0x33383d), 0.058);
  const h = [1.4, 1.27, 0.5];
  pipe(p, [[2.9, 1.9, 0.5], [2.2, 1.5, 0.55], [1.55, 1.31, 0.52]], t => 0.19 - 0.08 * t, matte(0xd88a3a, { roughness: 0.86 }), { n: 40 });
  pipe(p, [[1.57, 1.315, 0.52], h], 0.075, SKIN(), { n: 10 }); ball(p, h[0] - 0.02, h[1], h[2], 0.14, 0.11, 0.11, SKIN());
  for (let i = 0; i < 4; i++) finger(p, [[h[0] - 0.02 - i * 0.065, h[1] + 0.07, h[2] + 0.02], [h[0] - 0.06 - i * 0.065, h[1] + 0.04, h[2] + 0.13], [h[0] - 0.07 - i * 0.065, h[1] - 0.07, h[2] + 0.11]], 0.033);
  finger(p, [[h[0] + 0.02, h[1] + 0.06, h[2]], [h[0] - 0.13, h[1] + 0.13, h[2] + 0.06], [h[0] - 0.24, h[1] + 0.09, h[2] + 0.08]], 0.042);
  return { knee: [0.34, 1.62, 0.4], hammer: [0.55, 1.4, 0.55], tap: tip, foot: [0.5, 0.64, 0.4] };
}
// 제자리에서 도는 아이
export function spinScene(p) {
  p.parent.background = C(0xbfe3f5);
  box(p, 26, 0.4, 14, matte(0xd9b380, { roughness: 1 }), 0, -0.2, 0, 0.02);
  for (let i = 0; i < 260; i++) ball(p, -6 + 12 * seed(i), 0.005, -3 + 6 * seed(i + 7), 0.025 + 0.03 * seed(i + 3), 0.012, 0.03, matte(seed(i + 1) > 0.5 ? 0xc49a68 : 0xe8c999));
  grass(p, [-9, 9, -5, -2.4], { n: 4200, size: 0.14 });
  [-4.6, -2.7, 2.6, 4.4].forEach((x, i) => tree(p, x, 0, -3.6, 2.4 + 0.5 * (i % 2), 0));
  for (const [x, y] of [[-2.6, 4.9], [2.4, 4.3]]) cloud(p, x, y, -5, 1.1, 0.8, 0xffffff);
  kid(p, 0, 0, { turn: 0.55, look: -0.3, shirt: 0xe0b23a, hair: 0x3a2b22, hip: [0, 0.98, 0], chest: [0.02, 1.65, 0], head: [0.07, 2.23, 0.02], hands: [[-1.12, 1.86, -0.25], [1.14, 1.62, 0.28]], elbows: [[-0.67, 1.73, -0.14], [0.69, 1.63, 0.16]], feet: [[-0.1, 0.1, 0.0], [0.52, 0.42, -0.2]], knees: [[-0.1, 0.55, 0.06], [0.4, 0.68, 0.18]] });
  return { child: [0, 1.4, 0.3], head: [0.07, 2.65, 0.3], ear: [0.45, 2.2, 0.1] };
}
// 반고리관과 전정 기관만 크게
export function canals(p) {
  const bone = flesh(0xb9a2d8, { roughness: 0.4 });
  loops(p, [0, 0.3, 0], 1.35, 0.17, bone);
  blob(p, join(0.3, ell([0, 0.3, 0], [0.92, 0.78, 0.8]), ell([0.55, -0.45, 0.15], [0.55, 0.5, 0.5]), cap([0.6, -0.5, 0.1], [1.25, -0.9, 0.2], 0.3, 0.22)), [-1.3, -1.4, -1.1], [1.8, 1.4, 1.1], 0.028, flesh(0x9d86c8, { roughness: 0.4 }));
  pipe(p, [[0.3, -0.7, 0.3], [-0.1, -1.3, 0.35], [-0.9, -1.75, 0.3], [-1.8, -1.95, 0.2]], 0.13, flesh(0xf2c84a), { n: 40 });
  return { canals: [-0.8, 1.55, 0.3], vestibule: [0, 0.3, 0.85], nerve: [-1.5, -1.92, 0.3], cochleaStart: [1.2, -0.85, 0.4] };
}

// 1920년대 실험대: 이자에서 뽑은 액을 깔때기로 갈색 병에 담는 손
function sleeveHand(p, from, via, wrist, sleeve = 0xf4f1ea) {
  pipe(p, [from, via, wrist], t => 0.3 - 0.11 * t, matte(sleeve, { roughness: 0.9 }), { n: 50 });
  const c = mesh(p, new THREE.TorusGeometry(0.19, 0.04, 12, 40), matte(0xd9d4c8), ...wrist); c.quaternion.setFromUnitVectors(V([0, 0, 1]), V(wrist).sub(V(via)).normalize());
}
export function insulinLab(p) {
  p.parent.background = C(0xd9cdb4);
  box(p, 24, 9, 0.2, matte(0xd9cdb4, { roughness: 1 }), 0, 3, -2.2, 0.02);
  for (let i = 0; i < 30; i++) box(p, 0.03, 3.2, 0.03, matte(0xc4b497), -8 + i * 0.55, 0.3, -2.08, 0.01);
  box(p, 24, 0.14, 0.14, matte(0x8a6440), 0, 1.95, -2.05, 0.03);
  box(p, 24, 0.3, 3.4, matte(0x8a5a34, { roughness: 0.45 }), 0, -0.16, 0, 0.04);
  for (let i = 0; i < 40; i++) line(p, [-9 + 18 * seed(i), 0.0, -1.5 + 3 * seed(i + 9)], [-9 + 18 * seed(i) + 0.6 + seed(i + 3), 0.0, -1.5 + 3 * seed(i + 9)], matte(0x74492a), 0.006);
  windowAt(p, -3.0, 3.2, 1.9, 2.0, 0xcfe4ee);
  box(p, 3.6, 0.1, 0.5, matte(0x8a6440), 2.6, 2.55, -1.9, 0.02);
  for (let i = 0; i < 6; i++) { const x = 1.2 + i * 0.55, h = 0.46 + 0.22 * seed(i), col = [0x7a4a22, 0x35605a, 0xa9c8cc][i % 3]; lathe(p, [[0, 0], [0.17, 0], [0.19, 0.04], [0.19, h * 0.7], [0.07, h * 0.86], [0.07, h], [0.09, h + 0.02]], glass(col, 0.75), x, 2.6, -1.9, 40); cyl(p, 0.08, 0.08, 0.08, matte(0xc9a36a), x, 2.6 + h + 0.05, -1.9, 24); box(p, 0.24, 0.18, 0.02, matte(0xf3ead2), x, 2.6 + h * 0.36, -1.705, 0.005); }
  const gl = () => glass(0xcfe6ea, 0.26);
  const amber = clear(0xd9962e, 0.82);
  // 받는 병과 깔때기
  const bx = 0.25;
  lathe(p, [[0, 0.02], [0.45, 0.02], [0.5, 0.08], [0.5, 0.82], [0.43, 0.96], [0.17, 1.1], [0.16, 1.3], [0.2, 1.33]], glass(0x9a5a22, 0.42), bx, 0, 0.1, 64);
  lathe(p, [[0, 0.05], [0.44, 0.05], [0.465, 0.1], [0.465, 0.46], [0, 0.46]], amber, bx, 0, 0.1, 64);
  box(p, 0.55, 0.3, 0.02, matte(0xf3ead2), bx, 0.62, 0.61, 0.01); for (let i = 0; i < 2; i++) box(p, 0.36 - 0.1 * i, 0.025, 0.01, matte(0x6a5a44), bx, 0.66 - i * 0.09, 0.625, 0.002);
  lathe(p, [[0.05, 1.05], [0.065, 1.42], [0.45, 1.85], [0.48, 1.86]], gl(), bx, 0, 0.1, 64);
  torus(p, 0.47, 0.018, glass(0xe8f6f8, 0.7), bx, 1.86, 0.1).rotation.x = H;
  lathe(p, [[0, 1.45], [0.07, 1.46], [0.24, 1.66], [0, 1.66]], amber, bx, 0, 0.1, 48);
  // 기울인 삼각 플라스크
  const f = grp(p, 1.28, 2.45, 0.1); f.rotation.z = 1.95;
  const fg = grp(f, 0, -0.55, 0);
  lathe(fg, [[0, 0], [0.5, 0], [0.55, 0.07], [0.16, 0.86], [0.15, 1.14], [0.2, 1.18]], glass(0x9fc8d6, 0.45), 0, 0, 0, 64);
  const liq = lathe(fg, [[0, 0.3], [0.4, 0.31], [0.14, 0.85], [0.13, 1.12], [0, 1.12]], paint(0xd9962e, { roughness: 0.2 }), 0, 0, 0, 48); liq.userData.noShadow = true;
  torus(fg, 0.53, 0.02, glass(0xe8f6f8, 0.8), 0, 0.05, 0).rotation.x = H;
  torus(fg, 0.185, 0.022, glass(0xe8f6f8, 0.7), 0, 1.17, 0).rotation.x = H;
  p.updateMatrixWorld(true);
  const m = fg.localToWorld(V([-0.12, 1.16, 0]));
  pipe(p, [[m.x, m.y, 0.1], [m.x - 0.12, m.y - 0.12, 0.1], [bx + 0.14, 1.9, 0.1], [bx + 0.08, 1.66, 0.1]], t => 0.045 - 0.015 * t, amber, { n: 40 });
  // 손: 오른손은 플라스크, 왼손은 병
  sleeveHand(p, [4.6, 1.5, 0.9], [3.0, 1.75, 0.95], [2.15, 2.18, 0.72]);
  pipe(p, [[2.17, 2.17, 0.72], [1.9, 2.26, 0.66]], t => 0.17 + 0.02 * t, SKIN(), { n: 12 }); ball(p, 1.86, 2.27, 0.62, 0.22, 0.2, 0.14, SKIN());
  for (let i = 0; i < 4; i++) { const y = 2.42 - i * 0.12; finger(p, [[1.85, y, 0.66], [1.6, y - 0.05, 0.64 - 0.02 * i], [1.36, y - 0.08, 0.5]], 0.066); }
  finger(p, [[1.92, 2.34, 0.55], [1.75, 2.6, 0.38], [1.52, 2.62, 0.25]], 0.078);
  sleeveHand(p, [-3.6, 0.45, 1.6], [-1.9, 0.55, 1.35], [-0.82, 0.55, 0.72]);
  ball(p, -0.56, 0.55, 0.55, 0.22, 0.24, 0.2, SKIN());
  for (let i = 0; i < 4; i++) { const y = 0.74 - i * 0.135; finger(p, [[-0.5, y, 0.6], [-0.22, y - 0.01, 0.68], [0.08, y - 0.02, 0.65]], 0.068); }
  // 시험관대
  const t = grp(p, -1.9, 0, -0.35); box(t, 1.7, 0.1, 0.5, matte(0xa97c4c), 0, 0.12, 0, 0.02); box(t, 1.7, 0.1, 0.5, matte(0xa97c4c), 0, 0.82, 0, 0.02);
  for (const x of [-0.8, 0.8]) box(t, 0.1, 0.86, 0.5, matte(0x8a6440), x, 0.43, 0, 0.02);
  for (let i = 0; i < 5; i++) { const x = -0.56 + i * 0.28, h = 0.25 + 0.3 * seed(i + 2); lathe(t, [[0, 0.16], [0.07, 0.19], [0.085, 0.27], [0.085, 1.28], [0.1, 1.3]], gl(), x, 0, 0, 32); cyl(t, 0.07, 0.07, h, clear(0xd9962e, 0.75), x, 0.24 + h / 2, 0, 24); }
  // 막자사발과 잘게 썬 조직
  const mt = grp(p, 2.55, 0, 0.45);
  lathe(mt, [[0, 0], [0.34, 0], [0.38, 0.08], [0.6, 0.46], [0.62, 0.52], [0.55, 0.52], [0.34, 0.2], [0, 0.16]], paint(0xf1ede2, { roughness: 0.3 }), 0, 0, 0, 64);
  for (let i = 0; i < 34; i++) { const a = seed(i) * 6.3, k = sqrt(seed(i + 5)) * 0.3; ball(mt, cos(a) * k, 0.22 + 0.06 * seed(i + 8), sin(a) * k, 0.09, 0.06, 0.08, flesh(i % 3 ? 0xd9908a : 0xeab3a0)); }
  pipe(mt, [[0.05, 0.3, 0], [0.45, 0.7, -0.05], [0.82, 1.02, -0.1]], t2 => 0.11 - 0.04 * t2, paint(0xf1ede2), { n: 20 });
  // 비커, 알코올램프
  const bk = grp(p, 3.6, 0, -0.5); lathe(bk, [[0, 0.02], [0.46, 0.02], [0.48, 0.08], [0.48, 1.0], [0.52, 1.04]], gl(), 0, 0, 0, 64); cyl(bk, 0.45, 0.45, 0.5, clear(0xb9d8e8, 0.6), 0, 0.3, 0, 48); for (let i = 1; i < 5; i++) box(bk, 0.18, 0.016, 0.01, matte(0xffffff), 0, 0.16 * i + 0.05, 0.485, 0.002);
  const lp = grp(p, -3.45, 0, 0.0); lathe(lp, [[0, 0], [0.42, 0], [0.46, 0.1], [0.4, 0.45], [0.14, 0.56], [0.14, 0.66], [0, 0.66]], glass(0xcfe6ea, 0.45), 0, 0, 0, 48); cyl(lp, 0.38, 0.41, 0.26, clear(0x9fc4e0, 0.6), 0, 0.17, 0, 40); cyl(lp, 0.15, 0.15, 0.14, metal(0xb9a06a), 0, 0.7, 0, 24); cyl(lp, 0.035, 0.035, 0.16, matte(0xf1ede2), 0, 0.84, 0, 12);
  return { pancreas: [2.55, 0.42, 0.7], extract: [0.25, 0.28, 0.6], bottle: [-0.2, 0.9, 0.55], flask: [1.45, 2.3, 0.4], funnel: [0.0, 1.75, 0.55] };
}

// ── 여는 그림: 날아오는 공을 보며 방망이를 휘두르려는 타자
export function batter(p) {
  p.parent.background = C(0xaedcf5);
  box(p, 40, 0.4, 22, matte(0x79ad4c, { roughness: 1 }), 0, -0.22, -2, 0.02);
  const dirt = slab(p, N(40, i => { const a = i * 2 * PI / 40; return [cos(a) * 3.5, sin(a) * 2.1]; }), 0, 0.04, matte(0xc98e5c, { roughness: 1 }), { r: 0.02 });
  dirt.rotation.x = -H; dirt.position.set(0.1, 0, 0.3);
  for (let i = 0; i < 700; i++) { const a = seed(i) * 6.3, k = sqrt(seed(i + 1)); ball(p, 0.1 + cos(a) * 3.3 * k, 0.043, 0.3 + sin(a) * 1.95 * k, 0.018 + 0.026 * seed(i + 2), 0.01, 0.02, matte([0xa96f42, 0xdcab7c, 0xb98255][i % 3])); }
  grass(p, [-7, 7, -5, 3.6], { n: 5200, size: 0.13, skip: (x, z) => hypot((x - 0.1) / 3.55, (z - 0.3) / 2.15) < 1 });
  const chalk = matte(0xfdfaf2, { roughness: 1 });
  for (const s of [-1, 1]) for (const [x0, z0, w, d] of [[s * 1.55 - 0.6, 0.0, 0.05, 1.9], [s * 1.55 + 0.6, 0.0, 0.05, 1.9], [s * 1.55, -0.95, 1.25, 0.05], [s * 1.55, 0.95, 1.25, 0.05]]) { if (s < 0) box(p, w, 0.012, d, chalk, x0 + 1.55, 0.05, z0 + 0.1, 0.002); }
  const plate = slab(p, [[-0.42, 0.34], [0.42, 0.34], [0.42, -0.05], [0, -0.42], [-0.42, -0.05]], 0, 0.05, matte(0xffffff), { r: 0.012 }); plate.rotation.x = -H; plate.position.set(1.55, 0.04, 0.35);
  // 울타리, 관중석, 나무, 구름
  const fz = -4.6;
  box(p, 24, 0.75, 0.2, matte(0x2f6b4a), 0, 0.38, fz, 0.04); box(p, 24, 0.1, 0.28, matte(0xf1c84a), 0, 0.8, fz, 0.03);
  for (let i = -24; i <= 24; i++) cyl(p, 0.02, 0.02, 1.0, metal(0xb6c0c8), i * 0.42, 1.3, fz + 0.05, 8);
  for (const y of [1.35, 1.8]) box(p, 24, 0.035, 0.035, metal(0xb6c0c8), 0, y, fz + 0.05, 0.005);
  for (let k = 0; k < 4; k++) {
    box(p, 7.2, 0.32, 0.6, matte(k % 2 ? 0xb9c3cf : 0xa9b4c2), -2.2, 0.5 + k * 0.42, fz - 0.9 - k * 0.55, 0.03);
    for (let i = 0; i < 20; i++) { if (seed(i * 7 + k) < 0.25) continue; const x = -5.6 + i * 0.36 + 0.08 * seed(i + k), y = 0.82 + k * 0.42, z = fz - 0.8 - k * 0.55; ball(p, x, y, z, 0.13, 0.17, 0.11, matte([0xd9553c, 0x3f78d2, 0xe0b23a, 0xf4f1ea, 0x8e5bb5][(i + k * 2) % 5])); ball(p, x, y + 0.23, z, 0.095, 0.1, 0.095, matte([0xf2c9a2, 0xe0ac82, 0xf6d6b8][(i + k) % 3])); const hr = matte([0x2c201a, 0x4a2f20, 0x6b4a2c, 0x24427a, 0xcf3f32][floor(seed(i * 5 + k) * 5)]); const cap0 = mesh(p, new THREE.SphereGeometry(0.103, 20, 10, 0, 2 * PI, 0, PI * 0.42), hr, x, y + 0.245, z - 0.005); cap0.rotation.x = -0.2; for (const e of [-1, 1]) ball(p, x + e * 0.034, y + 0.23, z + 0.092, 0.012, 0.015, 0.008, matte(0x2a211e)); const up = seed(i * 9 + k) > 0.72; const sc = matte([0xd9553c, 0x3f78d2, 0xe0b23a, 0xf4f1ea, 0x8e5bb5][(i + k * 2) % 5]); for (const e of [-1, 1]) { line(p, [x + e * 0.09, y + 0.06, z + 0.03], [x + e * (up ? 0.22 : 0.15), y + (up ? 0.3 : -0.09), z + 0.08], sc, 0.032); ball(p, x + e * (up ? 0.22 : 0.15), y + (up ? 0.32 : -0.1), z + 0.08, 0.035, 0.035, 0.035, matte(0xf2c9a2)); } }
  }
  box(p, 7.4, 1.7, 0.2, matte(0x8c97a6), -2.2, 1.0, fz - 3.0, 0.03);
  [[-6.1, 3.3], [-7.2, 2.6], [2.5, 2.9], [4.4, 2.3], [6.4, 3.0]].forEach(([x, s], i) => tree(p, x, 0, -6.2 - 0.3 * (i % 2), s, 0));
  for (const [x, y, s] of [[-2.9, 4.5, 1.0], [1.9, 4.75, 0.8], [4.6, 3.9, 0.7]]) cloud(p, x, y, -8, s, 0.75, 0xffffff);
  // 타자
  const red = 0xcf3f32;
  const g = kid(p, -0.15, 0.3, { turn: 0.12, look: 0.62, nod: 0.03, shirt: red, hair: 0x2c201a, hip: [-0.17, 0.9, 0.28], chest: [-0.2, 1.56, 0.33], head: [-0.08, 2.18, 0.42], hands: [[-0.54, 1.78, 0.82], [-0.62, 1.95, 0.8]], elbows: [[-0.92, 1.45, 0.55], [0.02, 1.45, 0.92]], knees: [[-0.62, 0.55, 0.52], [0.42, 0.55, 0.45]], feet: [[-0.82, 0.14, 0.38], [0.66, 0.14, 0.34]] });
  const hd = g.userData.head, hc = paint(0x24427a, { roughness: 0.25 });
  const dome = mesh(hd, new THREE.SphereGeometry(0.485, 48, 24, 0, 2 * PI, 0, PI * 0.46), hc, 0, 0.07, -0.02); dome.rotation.x = -0.14;
  const rim = torus(hd, 0.478, 0.028, hc, 0, 0.13, -0.035); rim.rotation.x = H - 0.14;
  const vis = cyl(hd, 0.29, 0.29, 0.05, hc, 0, 0.21, 0.39, 40); vis.scale.set(1.08, 1, 0.82); vis.rotation.x = 0.1;
  for (const s of [-1, 1]) { const e = ball(hd, 0.43 * s, -0.02, 0.0, 0.085, 0.19, 0.17, hc); e.userData.k = 1; }
  torus(p, 0.285, 0.03, paint(0xf4f1ea), -0.2, 1.02, 0.31).rotation.x = H;
  // 방망이
  const knob = V([-0.5, 1.64, 0.83]), tip = V([-1.55, 3.1, 0.35]), dir = tip.clone().sub(knob), L = dir.length();
  const bat = grp(p, knob.x, knob.y, knob.z); bat.quaternion.setFromUnitVectors(V([0, 1, 0]), dir.clone().normalize());
  lathe(bat, [[0, -0.05], [0.085, -0.04], [0.09, 0.0], [0.05, 0.04], [0.048, 0.5], [0.07, 0.95], [0.13, 1.35], [0.14, L - 0.08], [0.11, L - 0.01], [0, L]], paint(0xd9a25c, { roughness: 0.3 }), 0, 0, 0, 40);
  cyl(bat, 0.056, 0.056, 0.42, matte(0x33383d), 0, 0.28, 0, 24);
  for (const [t, s] of [[0.11, 1], [0.34, -1]]) { const c = knob.clone().addScaledVector(dir, t / L); for (let i = 0; i < 4; i++) { const u = V([1, 0, 0]).applyQuaternion(bat.quaternion), w = V([0, 0, 1]).applyQuaternion(bat.quaternion), ax = dir.clone().normalize(), q = a => c.clone().addScaledVector(ax, (i - 1.5) * 0.062).addScaledVector(u, cos(a) * 0.085).addScaledVector(w, sin(a) * 0.085); finger(p, N(8, j => q(H - s * 1.9 + s * j * 0.52).toArray()), 0.034); } }
  // 날아오는 공
  const ballAt = [1.55, 2.12, 0.75];
  ball(p, ...ballAt, 0.17, 0.17, 0.17, matte(0xfbf8ee, { roughness: 0.55 }));
  for (const s of [-1, 1]) { const pts = N(30, i => { const a = -1.15 + 2.3 * i / 29; return [ballAt[0] + s * (0.1 - 0.055 * cos(a * 1.3)) * 1.1, ballAt[1] + sin(a) * 0.15, ballAt[2] + sqrt(max(0, 0.0292 - (sin(a) * 0.15) ** 2 - ((0.1 - 0.055 * cos(a * 1.3)) * 1.1) ** 2)) + 0.004]; }); pipe(p, pts, 0.006, matte(0xc9302a), { n: 40, m: 6 }); for (let i = 2; i < 29; i += 2) { const q = pts[i]; line(p, [q[0] - 0.026, q[1] + 0.008 * s, q[2]], [q[0] + 0.026, q[1] - 0.008 * s, q[2]], matte(0xc9302a), 0.005); } }
  return { eye: [0.15, 2.18, 0.8], ball: ballAt, bat: [-1.3, 2.75, 0.45], hands: [-0.58, 1.86, 0.9], body: [-0.2, 1.4, 0.7], foot: [0.66, 0.14, 0.6], ear: [-0.5, 2.15, 0.55] };
}
