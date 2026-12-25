// 5-1 「우리 몸」 3D 부품. 부드러운 모양은 거리 함수(SDF)를 잘게 잘라 면으로 만든다.
// 자리: 키 10, 발바닥 y=0, +x는 몸의 왼쪽(보는 사람의 오른쪽), +z는 몸의 앞.
import { THREE } from './rig.js';
import { grp, box, cyl, torus, lathe, paint, matte, metal, glass, mesh } from './parts.js';
const PI = Math.PI, H = PI / 2, { sin, cos, abs, min, max, sqrt, hypot } = Math;
const V = a => new THREE.Vector3(...a);

// ── 거리 함수와 면 만들기
export const smin = (a, b, k) => { const h = max(0, min(1, 0.5 + 0.5 * (b - a) / k)); return b + (a - b) * h - k * h * (1 - h); };
export const cap = (a, b, r1, r2 = r1) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = dx * dx + dy * dy + dz * dz || 1e-9; return (x, y, z) => { let t = ((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; return hypot(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - (r1 + (r2 - r1) * t); }; };
export const ell = (c, r) => (x, y, z) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k0 = hypot(a, b, d), k1 = hypot(a / r[0], b / r[1], d / r[2]); return k1 ? k0 * (k0 - 1) / k1 : -min(...r); };
export const join = (k, ...f) => (x, y, z) => { let d = f[0](x, y, z); for (let i = 1; i < f.length; i++) d = smin(d, f[i](x, y, z), k); return d; };
export const cut = (f, ...g) => (x, y, z) => { let d = f(x, y, z); for (const h of g) d = max(d, -h(x, y, z)); return d; };
export const chain = (pts, k = 0.08) => join(k, ...pts.slice(1).map((p, i) => cap(pts[i].slice(0, 3), p.slice(0, 3), pts[i][3], p[3])));

// 면 만들기(surface nets). lo·hi는 상자, s는 눈금 크기, color(x,y,z)는 꼭짓점 색
export function blob(p, f, lo, hi, s, mat, color) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / s) + 3), [nx, ny, nz] = n, O = lo.map(v => v - s);
  const G = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) G[id(i, j, k)] = f(O[0] + i * s, O[1] + j * s, O[2] + k * s);
  const vid = new Int32Array(nx * ny * nz).fill(-1), pos = [], nor = [], col = [], c = new THREE.Color();
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v = [0, 1, 2, 3, 4, 5, 6, 7].map(q => G[id(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]);
    let m = 0; for (const x of v) if (x < 0) m++; if (!m || m === 8) continue;
    let X = 0, Y = 0, Z = 0, cnt = 0;
    for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); X += (a & 1) + ((b & 1) - (a & 1)) * t; Y += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t; Z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; cnt++; }
    const P = [O[0] + (i + X / cnt) * s, O[1] + (j + Y / cnt) * s, O[2] + (k + Z / cnt) * s], e = s * 0.5;
    const g = [f(P[0] + e, P[1], P[2]) - f(P[0] - e, P[1], P[2]), f(P[0], P[1] + e, P[2]) - f(P[0], P[1] - e, P[2]), f(P[0], P[1], P[2] + e) - f(P[0], P[1], P[2] - e)], L = hypot(...g) || 1;
    vid[id(i, j, k)] = pos.length / 3; pos.push(...P); nor.push(g[0] / L, g[1] / L, g[2] / L);
    if (color) { c.set(color(...P)); col.push(c.r, c.g, c.b); }
  }
  const ix = [], step = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) for (let a = 0; a < 3; a++) {
    const d = step[a], v0 = G[id(i, j, k)], v1 = G[id(i + d[0], j + d[1], k + d[2])]; if ((v0 < 0) === (v1 < 0)) continue;
    const u = step[(a + 1) % 3], w = step[(a + 2) % 3], q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s1, s2]) => vid[id(i - u[0] * (1 - s1) - w[0] * (1 - s2), j - u[1] * (1 - s1) - w[1] * (1 - s2), k - u[2] * (1 - s1) - w[2] * (1 - s2))]);
    if (q.some(x => x < 0)) continue; if (v0 >= 0) q.reverse(); ix.push(q[0], q[1], q[2], q[0], q[2], q[3]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); if (color) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix);
  return mesh(p, g, mat);
}
export const flesh = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35, ...o });
export const vflesh = (o = {}) => flesh(0xffffff, { vertexColors: true, ...o });
// 점들을 잇는 부드러운 관. r은 수 또는 t→반지름
export function pipe(p, pts, r, mat, { n = 0, m = 20, ends = true } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), N = n || max(40, pts.length * 14), R = typeof r === 'function' ? r : () => r;
  const g = new THREE.TubeGeometry(c, N, 1, m, false), a = g.attributes.position, q = new THREE.Vector3();
  for (let i = 0; i <= N; i++) { const t = i / N, o = c.getPointAt(t), k = R(t); for (let j = 0; j <= m; j++) { const v = i * (m + 1) + j; q.fromBufferAttribute(a, v).sub(o).multiplyScalar(k).add(o); a.setXYZ(v, q.x, q.y, q.z); } }
  const M = mesh(p, g, mat);
  if (ends) for (const t of [0, 1]) { const o = c.getPointAt(t); mesh(p, new THREE.SphereGeometry(R(t) * 0.99, 16, 10), mat, o.x, o.y, o.z); }
  return M;
}

// ── 반투명한 몸 윤곽. 가장자리일수록 진하다
const ghost = (color, base, rim) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color(color) }, b: { value: base }, r: { value: rim } },
  vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform vec3 c; uniform float b; uniform float r; varying vec3 n; void main(){ float e = 1.0 - abs(normalize(n).z); float a = b + r * pow(e, 2.0); gl_FragColor = vec4(c, clamp(a,0.0,1.0));\n#include <colorspace_fragment>\n }' });
export const bodyF = (arms = true) => {
  const parts = [ell([0, 9.22, 0], [0.6, 0.76, 0.66]), cap([0, 8.75, 0.02], [0, 8.0, -0.03], 0.31, 0.33), ell([0, 7.0, 0], [1.02, 0.95, 0.62]), ell([0, 6.0, 0], [0.84, 0.95, 0.54]), ell([0, 4.95, 0], [0.96, 0.78, 0.58]), cap([-0.85, 7.6, -0.05], [0.85, 7.6, -0.05], 0.36)];
  for (const s of [-1, 1]) if (arms) parts.push(chain([[s * 1.14, 7.52, -0.05, 0.34], [s * 1.5, 5.95, -0.05, 0.23], [s * 1.82, 4.45, 0.02, 0.15]], 0.06), ell([s * 1.92, 4.02, 0.03], [0.17, 0.42, 0.11])); for (const s of [-1, 1]) parts.push(chain([[s * 0.47, 4.85, 0, 0.48], [s * 0.55, 2.55, 0, 0.29], [s * 0.57, 2.05, -0.02, 0.3], [s * 0.6, 0.38, 0, 0.17]], 0.06), ell([s * 0.63, 0.2, 0.2], [0.22, 0.18, 0.42]));
  return join(0.2, ...parts);
};
export function body(p, { color = 0xb9775c, base = 0.1, rim = 0.62, lo = [-2.3, -0.1, -0.8], hi = [2.3, 10.05, 0.8], s = 0.05, arms = true } = {}) {
  const m = blob(p, bodyF(arms), lo, hi, s, ghost(color, base, rim)); m.renderOrder = 20; m.userData.noShadow = true; return m;
}

// ── 뼈
export const BONE = 0xe9dcbc;
const bm = () => flesh(BONE, { roughness: 0.55, clearcoat: 0.2 });
export const longBone = (p, a, b, r, k1 = 1.9, k2 = 1.7, s = 0.028) => { const d = V(b).sub(V(a)).normalize(), side = new THREE.Vector3(-d.y, d.x, 0).normalize().multiplyScalar(r * 0.7);
  const e1 = V(a).add(side), e2 = V(a).sub(side), e3 = V(b).add(side.clone().multiplyScalar(0.8)), e4 = V(b).sub(side.clone().multiplyScalar(0.8));
  const f = join(r * 1.6, cap(a, b, r), ell(e1.toArray(), [r * k1 * 0.8, r * k1 * 0.8, r * k1 * 0.8]), ell(e2.toArray(), [r * k1 * 0.7, r * k1 * 0.7, r * k1 * 0.7]), ell(e3.toArray(), [r * k2 * 0.72, r * k2 * 0.72, r * k2 * 0.72]), ell(e4.toArray(), [r * k2 * 0.68, r * k2 * 0.68, r * k2 * 0.68]));
  const pad = r * 4; return blob(p, f, [0, 1, 2].map(i => min(a[i], b[i]) - pad), [0, 1, 2].map(i => max(a[i], b[i]) + pad), s, bm()); };
export function skull(p, y = 9.22, s = 0.014) {
  const g = grp(p, 0, y, 0);
  const cran = join(0.12, ell([0, 0.14, -0.05], [0.53, 0.54, 0.58]), ell([0, -0.15, 0.16], [0.4, 0.34, 0.36]), ell([0, -0.33, 0.24], [0.27, 0.2, 0.26]));
  const holes = [ell([-0.19, -0.05, 0.55], [0.135, 0.12, 0.3]), ell([0.19, -0.05, 0.55], [0.135, 0.12, 0.3]), cap([0, -0.18, 0.55], [0, -0.27, 0.55], 0.035, 0.075), cap([-0.3, -0.47, 0.5], [0.3, -0.47, 0.5], 0.05)];
  blob(g, cut(cran, ...holes), [-0.65, -0.6, -0.7], [0.65, 0.75, 0.7], s, vflesh({ roughness: 0.55 }), (x, y2, z) => { const d = min(...holes.map(h => h(x, y2, z))); return new THREE.Color(0x6e5942).lerp(new THREE.Color(BONE), max(0, min(1, (d - 0.012) / 0.03))); });
  const jaw = join(0.05, chain([[-0.4, -0.28, 0.0, 0.07], [-0.34, -0.58, 0.12, 0.085], [-0.17, -0.7, 0.4, 0.085], [0, -0.72, 0.46, 0.095], [0.17, -0.7, 0.4, 0.085], [0.34, -0.58, 0.12, 0.085], [0.4, -0.28, 0.0, 0.07]], 0.04));
  blob(g, jaw, [-0.55, -0.9, -0.15], [0.55, -0.15, 0.65], s, bm());
  for (let i = -5; i <= 5; i++) { const a = i * 0.14, x = 0.27 * sin(a), z = 0.21 + 0.27 * cos(a); for (const [yy, h] of [[-0.45, 0.1], [-0.575, 0.09]]) box(g, 0.044, h, 0.04, flesh(0xfaf5e8), x, yy, z, 0.014).rotation.y = a; }
  return g;
}
export function spine(p, { x = 0, z = -0.22, curve = false } = {}) {
  const g = grp(p, x, 0, 0), at = [];
  const zAt = t => curve ? z + 0.2 * sin(t * PI * 2.6 + 0.2) * (0.55 + 0.45 * t) : z;
  for (let i = 0; i < 24; i++) { const t = i / 23, y = 8.55 - 3.35 * Math.pow(t, 1.0), r = 0.1 + 0.11 * t, h = 0.085 + 0.045 * t, zz = zAt(t);
    lathe(g, [[0, -h / 2], [r * 0.9, -h / 2], [r, -h * 0.3], [r * 0.86, 0], [r, h * 0.3], [r * 0.9, h / 2], [0, h / 2]], bm(), 0, y, zz, 28);
    cyl(g, r * 0.93, r * 0.93, 0.035, flesh(0x9fb8b0), 0, y - h / 2 - 0.016, zz, 28);
    for (const s of [-1, 1]) pipe(g, [[s * r * 0.7, y, zz - 0.02], [s * (r + 0.1), y - 0.015, zz - 0.09]], 0.033, bm(), { n: 6, m: 8 });
    pipe(g, [[0, y, zz - r * 0.8], [0, y - 0.09, zz - r - 0.17]], tt => 0.047 - 0.02 * tt, bm(), { n: 6, m: 8 }); at.push([0, y, zz]); }
  blob(g, join(0.08, cap([0, 5.05, z - 0.02], [0, 4.62, z - 0.14], 0.24, 0.09), ell([0, 5.03, z - 0.02], [0.34, 0.16, 0.14])), [-0.5, 4.45, z - 0.45], [0.5, 5.3, z + 0.3], 0.025, bm());
  return at;
}
export function ribs(p, { spread = 1, lift = 0, sternum = true } = {}) {
  const g = grp(p);
  for (let i = 0; i < 10; i++) {
    const y = 7.82 - i * 0.165, w = (0.46 + 0.44 * Math.pow(sin(PI * min(1, (i + 1.2) / 12.5)), 0.8)) * spread, front = i < 7 ? 0.42 : 0.3 - (i - 7) * 0.08;
    const ex = i < 7 ? 0.13 : 0.3 + (i - 7) * 0.17, fy = y - 0.3 - (i > 6 ? (i - 6) * 0.02 : 0) + lift;
    for (const s of [-1, 1]) {
      pipe(g, [[s * 0.13, y, -0.26], [s * w * 0.55, y + 0.02, -0.34], [s * w * 0.95, y - 0.08 + lift * 0.4, -0.13], [s * w, y - 0.17 + lift * 0.7, 0.14], [s * w * 0.76, fy + 0.015, front * 0.94 + 0.02], [s * max(ex, w * 0.4), fy + 0.02 + (i > 6 ? 0.02 : 0), front]], 0.037, bm(), { m: 10 });
      if (i < 9) pipe(g, [[s * max(ex, w * 0.4), fy + 0.02, front], [s * (i < 7 ? 0.08 : ex * 0.62), i < 7 ? fy + 0.05 + (i > 3 ? (i - 3) * 0.085 : 0) : fy + 0.16, i < 7 ? 0.45 : front + 0.02]], 0.029, flesh(0xd5d8c4), { m: 8 });
    }
  }
  if (sternum) blob(g, join(0.05, cap([0, 7.55 + lift, 0.44], [0, 7.42 + lift, 0.46], 0.13, 0.1), cap([0, 7.4 + lift, 0.46], [0, 6.75 + lift, 0.47], 0.085, 0.075), cap([0, 6.7 + lift, 0.47], [0, 6.55 + lift, 0.45], 0.045, 0.02)), [-0.25, 6.4, 0.25], [0.25, 7.85, 0.65], 0.022, bm());
  return g;
}
export function pelvis(p) {
  for (const s of [-1, 1]) {
    const wing = join(0.1, cap([s * 0.18, 5.0, -0.25], [s * 0.72, 5.24, -0.06], 0.1, 0.12), cap([s * 0.72, 5.24, -0.06], [s * 0.68, 4.92, 0.08], 0.11, 0.1), ell([s * 0.47, 4.98, -0.12], [0.3, 0.27, 0.09]), cap([s * 0.56, 4.9, 0], [s * 0.43, 4.58, 0.08], 0.14, 0.13), cap([s * 0.42, 4.6, 0.1], [s * 0.05, 4.48, 0.3], 0.07, 0.065), cap([s * 0.44, 4.55, 0.04], [s * 0.3, 4.24, 0], 0.08, 0.1), cap([s * 0.3, 4.24, 0.02], [s * 0.05, 4.44, 0.28], 0.065, 0.055));
    blob(p, cut(wing, ell([s * 0.47, 5.03, -0.02], [0.2, 0.17, 0.04]), ell([s * 0.24, 4.4, 0.15], [0.09, 0.08, 0.5])), [s > 0 ? -0.05 : -0.95, 4.05, -0.45], [s > 0 ? 0.95 : 0.05, 5.45, 0.45], 0.024, bm());
  }
}
export function handBones(p, w, s, turn = 0) {
  const g = grp(p, ...w); g.rotation.z = turn;
  for (let i = 0; i < 8; i++) mesh(g, new THREE.SphereGeometry(0.045, 14, 10), bm(), s * (-0.075 + 0.05 * (i % 4)), -0.05 - 0.07 * Math.floor(i / 4), 0);
  [[-0.16, 0.55], [-0.065, 0.95], [0, 1.02], [0.065, 0.94], [0.13, 0.76]].forEach(([dx, L], i) => { const thumb = !i; const x0 = s * dx * 0.55, x1 = s * dx * (thumb ? 1.35 : 1.25), y0 = -0.16;
    let y = y0, x = x0; for (const [seg, k] of thumb ? [[0.17, 0], [0.11, 1], [0.09, 2]] : [[0.21, 0], [0.13, 1], [0.1, 2], [0.07, 3]]) { const nx = x + (x1 - x0) * (seg * 1.4), ny = y - seg * L; pipe(g, [[x, y, 0], [nx, ny + 0.02, 0]], t => 0.02 + 0.009 * abs(cos(t * PI)) - 0.002 * k, bm(), { n: 8, m: 8 }); x = nx; y = ny - 0.006; } });
  return g;
}
export function armBones(p, s) {
  longBone(p, [s * 1.16, 7.42, -0.05], [s * 1.5, 6.02, -0.05], 0.072, 1.75, 1.5);
  longBone(p, [s * 1.455, 5.82, -0.03], [s * 1.74, 4.46, 0.02], 0.038, 1.6, 1.3);
  longBone(p, [s * 1.6, 5.86, -0.07], [s * 1.9, 4.46, -0.02], 0.037, 1.4, 1.7);
  handBones(p, [s * 1.84, 4.36, 0], s, s * 0.14);
}
export function legBones(p, s) {
  longBone(p, [s * 0.62, 4.5, 0], [s * 0.53, 2.56, 0.02], 0.095, 1.7, 1.75, 0.032);
  pipe(p, [[s * 0.62, 4.5, 0], [s * 0.5, 4.67, 0], [s * 0.42, 4.7, 0]], 0.08, bm()); mesh(p, new THREE.SphereGeometry(0.14, 28, 20), bm(), s * 0.42, 4.7, 0);
  mesh(p, new THREE.SphereGeometry(0.11, 24, 16), bm(), s * 0.54, 2.4, 0.2).scale.set(1, 1.1, 0.6);
  longBone(p, [s * 0.54, 2.22, 0.02], [s * 0.58, 0.46, 0.0], 0.08, 1.85, 1.35, 0.03);
  longBone(p, [s * 0.74, 2.1, -0.04], [s * 0.74, 0.4, -0.04], 0.033, 1.5, 1.6);
  for (let i = 0; i < 5; i++) { const x = s * (0.45 + 0.085 * i); pipe(p, [[s * 0.62, 0.3, 0.05], [x, 0.17, 0.3], [x + s * 0.012 * i, 0.08, 0.56 - 0.035 * abs(i - 1)]], t => 0.05 - 0.02 * t, bm(), { m: 8 }); }
  mesh(p, new THREE.SphereGeometry(0.13, 20, 14), bm(), s * 0.6, 0.22, -0.06).scale.set(1, 0.9, 1.3);
}
export function girdle(p) {
  for (const s of [-1, 1]) {
    pipe(p, [[s * 0.12, 7.68, 0.42], [s * 0.45, 7.78, 0.36], [s * 0.78, 7.72, 0.08], [s * 1.08, 7.64, -0.08]], 0.055, bm(), { m: 12 });
    blob(p, join(0.06, cap([s * 0.55, 7.62, -0.44], [s * 0.98, 7.55, -0.36], 0.055, 0.075), cap([s * 0.98, 7.55, -0.3], [s * 0.66, 6.85, -0.45], 0.075, 0.04), cap([s * 0.55, 7.62, -0.44], [s * 0.66, 6.85, -0.45], 0.04, 0.04), ell([s * 0.72, 7.4, -0.44], [0.22, 0.32, 0.04])), [s > 0 ? 0.35 : -1.2, 6.7, -0.6], [s > 0 ? 1.2 : -0.35, 7.8, -0.18], 0.025, bm());
  }
}
export function skeleton(p) { skull(p); spine(p); ribs(p); girdle(p); pelvis(p); for (const s of [-1, 1]) { armBones(p, s); legBones(p, s); } }

// ── 소화 기관
export const DC = { food: 0xd98c6a, stomach: 0xe0846b, small: 0xeaa48d, large: 0xc9764f, liver: 0x8c3a30, gall: 0x4f8a3c, panc: 0xe9bd52 };
export function mouthCav(p, { tongue = true } = {}) {
  blob(p, cut(join(0.08, ell([0, 8.74, 0.27], [0.27, 0.15, 0.27]), cap([0, 8.74, 0.1], [0, 8.52, -0.04], 0.14, 0.09)), ell([0, 8.735, 0.55], [0.22, 0.035, 0.34])), [-0.35, 8.4, -0.2], [0.35, 8.95, 0.6], 0.018, flesh(0xc4605a));
  if (tongue) mesh(p, new THREE.SphereGeometry(1, 32, 20), flesh(0xe98a86), 0, 8.685, 0.36).scale.set(0.15, 0.05, 0.2);
  for (let i = -4; i <= 4; i++) { const a = i * 0.19; for (const y of [8.775, 8.695]) box(p, 0.042, 0.05, 0.03, flesh(0xfdfaf0), 0.2 * sin(a), y, 0.33 + 0.2 * cos(a), 0.012).rotation.y = a; }
}
export function esophagus(p, color = DC.food) { pipe(p, [[0, 8.56, -0.05], [0, 8.1, -0.08], [0, 7.4, -0.1], [0.03, 6.75, -0.08], [0.16, 6.36, 0.05]], 0.075, flesh(color)); }
export const stomachF = () => chain([[0.16, 6.38, 0.12, 0.085], [0.3, 6.3, 0.18, 0.2], [0.47, 6.17, 0.2, 0.23], [0.44, 5.96, 0.24, 0.2], [0.24, 5.83, 0.3, 0.15], [0.05, 5.82, 0.3, 0.085], [-0.05, 5.84, 0.3, 0.065]], 0.1);
export function stomach(p, color = DC.stomach, s = 0.022) { return blob(p, stomachF(), [-0.2, 5.55, -0.15], [0.85, 6.6, 0.6], s, flesh(color)); }
export function liver(p, color = DC.liver, s = 0.022) {
  const f = join(0.14, ell([-0.38, 6.2, 0.14], [0.52, 0.34, 0.36]), ell([0.05, 6.24, 0.2], [0.36, 0.2, 0.22]), ell([-0.56, 6.07, 0.12], [0.28, 0.3, 0.28]));
  const g = (x, y, z) => -smin(-f(x, y, z), -((x * -0.4 - (y - 6.02) * 0.92) - 0.02), 0.12);
  return blob(p, g, [-1.0, 5.65, -0.3], [0.55, 6.65, 0.6], s, flesh(color));
}
export function gall(p) { blob(p, cap([-0.3, 6.06, 0.36], [-0.2, 5.85, 0.46], 0.045, 0.095), [-0.45, 5.7, 0.2], [-0.05, 6.15, 0.6], 0.015, flesh(DC.gall)); pipe(p, [[-0.29, 6.07, 0.36], [-0.24, 6.02, 0.25], [-0.2, 5.82, 0.2], [-0.18, 5.7, 0.22]], 0.02, flesh(DC.gall)); }
export function pancreas(p, s = 0.018) { const c = chain([[-0.13, 5.6, 0.1, 0.12], [0.08, 5.67, 0.12, 0.085], [0.35, 5.7, 0.1, 0.08], [0.66, 5.84, 0.05, 0.052]], 0.06); blob(p, (x, y, z) => c(x, y, z) + 0.011 * sin(48 * x) * sin(52 * y) * sin(46 * z), [-0.35, 5.4, -0.15], [0.8, 6.0, 0.35], s, flesh(DC.panc)); }
export function duodenum(p) { pipe(p, [[-0.03, 5.83, 0.3], [-0.2, 5.83, 0.24], [-0.29, 5.68, 0.18], [-0.27, 5.5, 0.18], [-0.08, 5.44, 0.2], [0.14, 5.46, 0.22], [0.26, 5.36, 0.3]], 0.07, flesh(DC.small)); }
export function smallInt(p, color = DC.small) {
  const pts = [[0.26, 5.36, 0.3]], rows = 6;
  for (let r = 0; r < rows; r++) { const y = 5.32 - r * 0.118, w = r === 0 ? 0.36 : r === rows - 1 ? 0.3 : 0.42, dir = r % 2 ? 1 : -1; for (let i = 0; i <= 8; i++) { const t = i / 8, x = -dir * w + dir * 2 * w * t; pts.push([x, y + 0.055 * sin(t * PI * 4 + r * 1.7) - 0.012 * i / 8, 0.3 + 0.1 * cos(t * PI * 3 + r * 2.3)]); } }
  pts.push([-0.45, 4.74, 0.24], [-0.56, 4.82, 0.16]);
  pipe(p, pts, 0.062, flesh(color), { n: 900, m: 16 });
}
export const LARGE = [[-0.63, 4.66, 0.14], [-0.68, 4.95, 0.14], [-0.68, 5.3, 0.16], [-0.66, 5.55, 0.2], [-0.45, 5.6, 0.34], [-0.15, 5.47, 0.44], [0.2, 5.47, 0.44], [0.5, 5.6, 0.32], [0.68, 5.58, 0.16], [0.7, 5.25, 0.12], [0.69, 4.9, 0.12], [0.55, 4.66, 0.16], [0.28, 4.66, 0.2], [0.08, 4.6, 0.1], [0.0, 4.44, -0.02], [0.0, 4.24, -0.04]];
export function largeInt(p, color = DC.large) { pipe(p, LARGE, t => t > 0.9 ? 0.085 : 0.11 + 0.028 * Math.pow(abs(sin(t * PI * 30)), 0.45), flesh(color), { n: 640, m: 24 }); mesh(p, new THREE.SphereGeometry(0.13, 24, 16), flesh(color), -0.63, 4.66, 0.14); pipe(p, [[-0.62, 4.6, 0.14], [-0.55, 4.45, 0.16], [-0.48, 4.42, 0.14]], 0.035, flesh(color)); }
export function digestive(p, { accessory = true, tone = null } = {}) { mouthCav(p); esophagus(p, tone ?? DC.food); stomach(p, tone ?? DC.stomach); duodenum(p); smallInt(p, tone ?? DC.small); largeInt(p, tone ?? DC.large); if (accessory) { liver(p, tone ?? DC.liver); gall(p); pancreas(p); } }

// ── 호흡 기관
const lungF = (s, k = 1) => {
  const cx = s * 0.47;
  let f = join(0.16, cap([s * 0.33, 7.62, -0.02], [s * 0.45, 7.15, -0.02], 0.14 * k, 0.33 * k), cap([s * 0.45, 7.15, -0.02], [s * (0.5 + (k - 1) * 0.3), 6.55, -0.02], 0.33 * k, (s < 0 ? 0.43 : 0.4) * k));
  const base = ell([s * 0.4, 6.0 - (k - 1) * 0.6, 0.1], [0.62, 0.44, 0.8]), med = (x, y, z) => s * x - 0.07;
  let g = (x, y, z) => max(f(x, y, z), -base(x, y, z), -med(x, y, z));
  if (s > 0) { const notch = ell([0.11, 6.5, 0.3], [0.3, 0.33, 0.45]); const g0 = g; g = (x, y, z) => max(g0(x, y, z), -notch(x, y, z)); }
  return g;
};
export function lungs(p, { k = 1, see = false, s = 0.026 } = {}) {
  for (const d of [-1, 1]) {
    const f = lungF(d, k), o1 = (x, y) => (y - (6.72 + 0.62 * (d * x - 0.5))) * 0.85, h = (x, y) => y - 7.06 + 0.04 * d * x;
    const fis = (x, y, z) => { let m = abs(o1(x, y, z)); if (d < 0 && o1(x, y) > 0) m = min(m, abs(h(x, y))); return m; };
    const groove = (x, y, z) => f(x, y, z) + 0.035 * Math.exp(-((fis(x, y, z) / 0.028) ** 2));
    const col = (x, y, z) => { if (fis(x, y, z) < 0.022) return 0xa85f66; const lobe = o1(x, y) < 0 ? 2 : d < 0 && h(x, y) < 0 ? 1 : 0; return [0xeca6a8, 0xe59a9f, 0xde9096][lobe]; };
    const m = blob(p, groove, [d > 0 ? 0 : -1.2, 5.9, -0.55], [d > 0 ? 1.2 : 0, 7.9, 0.55], s, vflesh(see ? { transparent: true, opacity: 0.42, depthWrite: false } : {}), col);
    if (see) m.renderOrder = 4;
  }
}
export function airway(p, { nose = true, rings = true, tree = true, color = 0x8fb6b0 } = {}) {
  const m = flesh(color);
  if (nose) { blob(p, join(0.09, cap([0, 9.3, 0.36], [0, 9.02, 0.52], 0.035, 0.085), ell([-0.07, 9.0, 0.48], [0.065, 0.055, 0.08]), ell([0.07, 9.0, 0.48], [0.065, 0.055, 0.08]), cap([0, 9.02, 0.36], [0, 8.55, 0.02], 0.09, 0.085)), [-0.25, 8.4, -0.15], [0.25, 9.45, 0.7], 0.012, flesh(0xd98c94)); for (const s of [-1, 1]) mesh(p, new THREE.SphereGeometry(0.022, 12, 8), matte(0x8a444a), s * 0.05, 8.965, 0.545); }
  pipe(p, [[0, 8.55, 0.03], [0, 8.1, 0.07], [0, 7.6, 0.06], [0, 7.18, 0.02]], 0.085, m);
  if (rings) for (let y = 7.28; y < 8.4; y += 0.11) torus(p, 0.087, 0.021, flesh(0xd5e4e0), 0, y, y > 8.1 ? 0.064 : 0.05).rotation.x = H;
  for (const s of [-1, 1]) {
    pipe(p, [[0, 7.2, 0.02], [s * 0.13, 7.04, 0.02], [s * 0.27, 6.96, 0.02]], 0.062, m);
    if (tree) { const br = (a, ang, len, r, depth, z) => { const b = [a[0] + s * len * cos(ang), a[1] + len * sin(ang), a[2] + z]; pipe(p, [a, [(a[0] + b[0]) / 2 + s * 0.015, (a[1] + b[1]) / 2 + 0.012, (a[2] + b[2]) / 2], b], t => r * (1 - 0.3 * t), m, { n: 14, m: 8 }); if (depth) { br(b, ang + 0.62, len * 0.7, r * 0.66, depth - 1, z * -0.6); br(b, ang - 0.55, len * 0.74, r * 0.68, depth - 1, z * 0.5); } };
      br([s * 0.27, 6.96, 0.02], 1.0, 0.27, 0.042, 2, 0.08); br([s * 0.27, 6.96, 0.02], -0.1, 0.27, 0.044, 2, -0.07); br([s * 0.27, 6.96, 0.02], -1.15, 0.26, 0.048, 2, 0.06); }
  }
}
export function diaphragm(p, dy = 0) { pipe(p, [[-0.88, 5.95 + dy * 0.3, 0.1], [-0.5, 6.34 + dy, 0.12], [-0.05, 6.25 + dy, 0.14], [0.45, 6.27 + dy, 0.12], [0.86, 5.95 + dy * 0.3, 0.1]], 0.05, flesh(0xb05a4a)); }

// ── 순환 기관
export const RED = 0xc7382f, BLUE = 0x3f6fb5;
export function heart(p, { s = 0.02 } = {}) {
  const f = join(0.1, cap([0.08, 6.72, 0.2], [0.34, 6.4, 0.3], 0.235, 0.07), ell([0.04, 6.65, 0.2], [0.24, 0.23, 0.2]), ell([-0.09, 6.78, 0.16], [0.15, 0.18, 0.15]), ell([0.24, 6.8, 0.08], [0.14, 0.12, 0.13]));
  const groove = (x, y) => abs((x - 0.1) * 0.77 + (y - 6.68) * 0.64 - 0.02);
  blob(p, (x, y, z) => f(x, y, z) + 0.012 * Math.exp(-((groove(x, y) / 0.02) ** 2)), [-0.35, 6.2, -0.15], [0.55, 7.05, 0.6], s, vflesh(), (x, y, z) => groove(x, y) < 0.014 ? 0xa3362f : y > 6.78 && x < 0.02 ? 0xb4463f : 0xbd3f39);
  pipe(p, [[0.02, 6.8, 0.2], [0.0, 7.05, 0.24], [0.08, 7.18, 0.14], [0.19, 7.1, -0.02], [0.14, 6.8, -0.15], [0.08, 6.4, -0.18]], t => 0.085 - 0.02 * t, flesh(RED));
  for (const [x, a] of [[0.02, -0.02], [0.09, 0.02]]) pipe(p, [[x, 7.14, 0.14], [x + a, 7.34, 0.14]], 0.03, flesh(RED));
  pipe(p, [[0.13, 6.76, 0.3], [0.1, 6.95, 0.34], [0.2, 7.05, 0.2], [0.36, 7.0, 0.05]], 0.07, flesh(BLUE));
  pipe(p, [[-0.14, 7.34, 0.06], [-0.15, 7.05, 0.1], [-0.12, 6.82, 0.14]], 0.064, flesh(BLUE));
  pipe(p, [[-0.1, 6.66, 0.1], [-0.13, 6.42, 0.0], [-0.13, 6.1, -0.14]], 0.064, flesh(BLUE));
  for (const d of [1]) pipe(p, [[0.0, 6.73, 0.4], [0.1, 6.6, 0.45], [0.24, 6.5, 0.43], [0.33, 6.43, 0.37]], t => 0.02 * d * (1 - 0.6 * t), flesh(0xe4574a));
}
export function vessels(p) {
  for (const [c, o, z] of [[RED, 0.07, -0.05], [BLUE, -0.09, -0.02]]) {
    const m = flesh(c), run = (pts, r0, r1) => pipe(p, pts.map(q => [q[0], q[1], q[2] ?? z]), t => r0 + (r1 - r0) * t, m, { m: 10 });
    run([[o, 6.55, -0.18], [o, 5.7], [o, 5.05]], 0.07, 0.06);
    run([[o, 7.15, 0.1], [o * 1.3, 7.6], [o * 1.9, 8.2], [o * 2.6, 8.85, 0.05], [o * 3.3, 9.45, 0]], 0.05, 0.015);
    for (const s of [-1, 1]) {
      const d = o * 0.7;
      run([[o, 7.2, 0.1], [s * 0.45 + d * 0.3, 7.55], [s * 1.0 + d, 7.45], [s * 1.33 + d, 6.55], [s * 1.5 + d, 5.9], [s * 1.68 + d, 5.1], [s * 1.8 + d, 4.45], [s * 1.9 + d, 3.9]], 0.052, 0.015);
      run([[s * 1.45 + d, 6.1], [s * 1.55 + d * 2.2, 5.4], [s * 1.84 + d * 1.6, 4.0]], 0.022, 0.01);
      run([[o, 5.1], [s * 0.32 + d * 0.5, 4.75], [s * 0.5 + d, 4.3], [s * 0.53 + d, 3.3], [s * 0.54 + d, 2.4], [s * 0.57 + d, 1.3], [s * 0.6 + d, 0.45], [s * 0.66 + d, 0.18, 0.3]], 0.056, 0.014);
      run([[s * 0.52 + d, 4.0], [s * 0.68 + d * 2, 3.0], [s * 0.66 + d, 2.0], [s * 0.72 + d, 0.7]], 0.022, 0.009);
      run([[o, 5.75], [s * 0.3, 5.75 - (s < 0 ? 0.06 : 0)], [s * 0.45, 5.68]], 0.04, 0.025);
    }
  }
}
// ── 배설 기관
export function kidney(p, s, y = 5.75, x = 0.48, z = -0.1, k = 1) {
  const c = ell([s * x, y, z], [0.2 * k, 0.31 * k, 0.15 * k]), inner = ell([s * (x - 0.23 * k), y, z], [0.13 * k, 0.11 * k, 0.3 * k]);
  blob(p, (a, b, d) => max(c(a, b, d), -inner(a, b, d)), [s * x - 0.3 * k, y - 0.4 * k, z - 0.22 * k], [s * x + 0.3 * k, y + 0.4 * k, z + 0.22 * k], 0.016 * k, flesh(0x9c4a3c));
}
export const bladderF = ell([0, 4.55, 0.18], [0.27, 0.23, 0.22]);
export function urinary(p, { see = false } = {}) {
  kidney(p, -1, 5.68); kidney(p, 1, 5.8);
  for (const s of [-1, 1]) pipe(p, [[s * 0.34, s < 0 ? 5.66 : 5.78, -0.08], [s * 0.24, 5.55, -0.05], [s * 0.25, 5.1, 0.02], [s * 0.19, 4.8, 0.1], [s * 0.1, 4.63, 0.14]], 0.035, flesh(0xe4b45a));
  blob(p, join(0.08, bladderF, cap([0, 4.4, 0.18], [0, 4.24, 0.16], 0.07, 0.04)), [-0.4, 4.1, -0.15], [0.4, 4.9, 0.5], 0.018, flesh(0xe8b84e));
}

// ── 팔을 옆에서 본 모습. 앞(+x)이 위팔 안쪽 근육, 뒤(-x)가 바깥쪽 근육
export function armSide(p, bent) {
  const E = [0, 2, 0], W = bent ? [1.9, 3.05, 0] : [0.35, -0.15, 0], d = V(W).sub(V(E)).normalize(), at = k => V(E).add(d.clone().multiplyScalar(k)).toArray();
  const R = [d.y * -1, d.x, 0].map(v => v * (bent ? 1 : 1));
  longBone(p, [0, 4.25, 0], [0, 2.12, 0], 0.13, 1.75, 1.5, 0.026);
  longBone(p, at(0.14), W, 0.085, 1.5, 1.4, 0.022);
  mesh(p, new THREE.SphereGeometry(0.17, 28, 20), bm(), -0.14, bent ? 1.86 : 1.96, 0);
  const hg = grp(p, ...at(d.length() * 0 + V(W).distanceTo(V(E)) + 0.12)); hg.rotation.z = Math.atan2(d.y, d.x) + H; hg.scale.setScalar(1.5); handBones(hg, [0, 0, 0], 1);
  blob(p, join(0.09, cap([-0.05, 4.35, 0], [-0.55, 4.5, 0], 0.1, 0.06), cap([-0.55, 4.5, -0.1], [-0.5, 3.9, -0.1], 0.09, 0.05)), [-0.8, 3.7, -0.35], [0.2, 4.75, 0.3], 0.025, bm());
  const muscle = (a, b, c, r) => { const f = join(0.12, cap(a, b, 0.045, r), cap(b, c, r, 0.045)); const lo = [0, 1, 2].map(i => min(a[i], b[i], c[i]) - 0.6), hi = [0, 1, 2].map(i => max(a[i], b[i], c[i]) + 0.6); blob(p, f, lo, hi, 0.024, vflesh(), (x, y, z) => { const t = min(hypot(x - a[0], y - a[1]), hypot(x - c[0], y - c[1])); if (t < 0.34) return 0xf3ead8; return new THREE.Color(0xc8554a).lerp(new THREE.Color(0xa93a33), max(0, sin(Math.atan2(z - (a[2] + c[2]) / 2, x - (a[0] + c[0]) / 2) * 16)) * 0.7); }); };
  const front = bent ? [0.72, 3.05, 0.04] : [0.36, 3.05, 0.04], back = bent ? [-0.38, 3.2, -0.04] : [-0.5, 3.25, -0.04];
  muscle([0.08, 4.35, 0.05], front, at(0.5).map((v, i) => i === 0 ? v + (bent ? -0.02 : 0.06) : v), bent ? 0.43 : 0.23);
  muscle([-0.2, 4.3, -0.04], back, [-0.2, bent ? 1.82 : 1.9, 0], bent ? 0.2 : 0.34);
  return { bicep: [front[0] + (bent ? 0.3 : 0.18), front[1], 0.3], tricep: [back[0] - (bent ? 0.12 : 0.24), back[1], 0.2], upper: [0.02, 2.5, 0.2], fore: at(1.3), elbow: [-0.05, 2.0, 0.25], hand: at(V(W).distanceTo(V(E)) + 0.55), shoulder: [-0.4, 4.45, 0.1] };
}
// ── 팔 모형: 두꺼운 종이 막대 두 개, 누름 못, 비닐봉지 근육, 빨대
export function armModel(p, blown) {
  const card = matte(0xd9b07a), g = grp(p, -0.3, 0, 0), J = [0.2, 0.6], a = blown ? 1.35 : 0.14;
  const bar = (x0, z0, ang, len, y) => { const b = box(g, len, 0.2, 0.55, card, x0 + cos(ang) * len / 2, y, z0 - sin(ang) * len / 2, 0.07); b.rotation.y = ang; return b; };
  bar(J[0] - 3.1, J[1], 0, 3.35, 0.14); bar(J[0] - cos(a) * 0.22, J[1] + sin(a) * 0.22, a, 3.1, 0.37);
  cyl(g, 0.17, 0.17, 0.08, metal(0xd9b25a), J[0], 0.52, J[1]); cyl(g, 0.07, 0.07, 0.4, metal(0xd9b25a), J[0], 0.33, J[1]);
  const A = [J[0] - 2.6, 0.5, J[1] - 0.2], C = [J[0] + cos(a) * 1.5, 0.55, J[1] - sin(a) * 1.5], mid = blown ? [J[0] - 0.55, 0.75, J[1] - 0.82] : [(A[0] + C[0]) / 2, 0.45, (A[2] + C[2]) / 2 - 0.12];
  const r = blown ? 0.55 : 0.2, f = join(0.14, cap(A, mid, 0.07, r), cap(mid, C, r, 0.07));
  const wr = blown ? 0.004 : 0.022;
  blob(g, (x, y, z) => f(x, blown ? y : (y - 0.45) * 2.6 + 0.45, z) + wr * sin(17 * x + 6 * z) * sin(13 * x - 9 * z), [-3.2, -0.1, -1.6], [2.4, 1.6, 1.4], 0.026, new THREE.MeshPhysicalMaterial({ color: 0xe86f61, roughness: 0.22, clearcoat: 1, transparent: true, opacity: 0.86 }));
  for (const q of [A, C]) { const t = torus(g, 0.13, 0.04, paint(0x2f6b4a), q[0], q[1], q[2]); t.rotation.y = q === A ? H : a + H; }
  pipe(g, [A, [A[0] - 0.5, 0.45, A[2] - 0.1], [A[0] - 0.95, 0.35, A[2] + 0.05]], 0.085, paint(0xf3bd3a), { ends: false });
  return { card: [J[0] - 1.6 - 0.3, 0.25, J[1] + 0.27], joint: [J[0] - 0.3, 0.58, J[1]], bag: [mid[0] - 0.3, mid[1] + r * 0.5, mid[2] - r * 0.6], straw: [A[0] - 1.2, 0.42, A[2]] };
}
// ── 펌프: 고무 주머니를 눌렀다 놓으며 붉은 물 옮기기
export function pumpRig(p) {
  for (const [x, h] of [[-2.7, 1.25], [2.7, 0.65]]) { const g = grp(p, x, 0, 0); lathe(g, [[0, 0.02], [1.05, 0.02], [1.18, 0.1], [1.26, 1.7], [1.32, 1.72], [1.22, 1.74], [1.12, 0.14], [0, 0.1]], glass(0xbfe0ea, 0.34)); cyl(g, 1.14, 1.08, h, glass(0xd8473c, 0.68), 0, h / 2 + 0.1, 0).renderOrder = 2; }
  mesh(p, new THREE.SphereGeometry(1, 48, 32), paint(0x2f6b4a, { roughness: 0.5 }), 0, 2.45, 0).scale.set(0.95, 0.62, 0.62);
  for (const s of [-1, 1]) { cyl(p, 0.22, 0.22, 0.3, paint(0x2a3646), s * 0.98, 2.45, 0).rotation.z = H; pipe(p, [[s * 1.1, 2.45, 0], [s * 1.8, 2.75, 0], [s * 2.45, 2.3, 0], [s * 2.7, 1.2, 0], [s * 2.7, 0.3, 0]], 0.12, new THREE.MeshPhysicalMaterial({ color: 0xe8796c, roughness: 0.2, transparent: true, opacity: 0.8, clearcoat: 1 }), { ends: false }); }
  return { bulb: [0, 3.05, 0.2], from: [-2.7, 0.8, 1.1], to: [2.7, 0.4, 1.1], tube: [1.8, 2.75, 0.1] };
}
// ── 손. 손목 → 손끝이 +x. 손가락은 관절이 있는 매끄러운 덩어리
const SKIN = 0xf0c3a0;
export function hand(p, pos, rot = [0, 0, 0], { curl = 0, fingers = null, arm = 2.2, sleeve = 0x2f6b4a } = {}) {
  const g = grp(p, ...pos); g.rotation.set(...rot);
  const parts = [cap([-arm, 0, 0], [-0.1, 0, 0], 0.4, 0.24), ell([0.42, 0, 0], [0.55, 0.2, 0.44])];
  const F = fingers || [[-0.3, 1.45], [-0.1, 1.62], [0.11, 1.55], [0.31, 1.36]];
  F.forEach(([z, L]) => parts.push(chain([[0.7, 0, z, 0.12], [0.7 + (L - 0.7) * 0.55, -curl * 0.12, z * 1.04, 0.1], [L, -curl * 0.45, z * 1.06, 0.088]], 0.03)));
  parts.push(chain([[0.15, -0.02, -0.34, 0.17], [0.55, -0.08 - curl * 0.1, -0.66, 0.125], [0.92, -0.14 - curl * 0.25, -0.74, 0.1]], 0.05));
  blob(g, join(0.07, ...parts), [-arm - 0.5, -1, -1.2], [2.0, 0.6, 0.9], 0.026, flesh(SKIN, { roughness: 0.6, clearcoat: 0.15 }));
  cyl(g, 0.46, 0.46, 0.5, matte(sleeve), -arm, 0, 0).rotation.z = H;
  return g;
}
export function pulseHands(p) {
  hand(p, [-0.2, 0.45, 0.35], [0, 0, 0], { arm: 2.2 });
  const g = grp(p, -0.6, 1.42, -1.35); g.rotation.set(0, -H, -0.5, 'YXZ');
  hand(g, [0, 0, 0], [0, 0, 0], { curl: 0.5, fingers: [[-0.18, 1.78], [0.05, 1.82], [0.24, 1.2], [0.38, 1.05]], arm: 1.6, sleeve: 0xdd6a3a });
  return { wrist: [-0.6, 0.75, 0.6], finger: [-0.45, 0.95, 0.0] };
}
export function thermometer(p) {
  const g = grp(p, 0, 0.3, 0); g.rotation.y = 0.35;
  blob(g, join(0.18, cap([-1.2, 0, 0], [0.5, 0, 0], 0.28, 0.24), cap([0.5, 0, 0], [1.6, 0, 0], 0.13, 0.07)), [-1.7, -0.45, -0.45], [1.85, 0.45, 0.45], 0.02, flesh(0xf2f1ea));
  cyl(g, 0.072, 0.072, 0.25, metal(0xcfd4da), 1.68, 0, 0).rotation.z = H; box(g, 0.78, 0.06, 0.34, paint(0xbcd8c4), -0.55, 0.265, 0, 0.03); mesh(g, new THREE.CylinderGeometry(0.11, 0.11, 0.08, 32), paint(0x2f6b4a), 0.25, 0.27, 0);
  return {};
}
export function washHands(p) {
  lathe(p, [[0, 0.1], [1.5, 0.2], [2.1, 0.9], [2.25, 1.0], [2.12, 1.05], [1.95, 0.95], [1.4, 0.32], [0, 0.22]], paint(0xf6f4ee, { side: THREE.DoubleSide }));
  pipe(p, [[0, 0.8, -2.2], [0, 2.6, -2.2], [0, 3.0, -1.6], [0, 2.7, -0.9]], 0.17, metal(0xb7c3c2)); cyl(p, 0.1, 0.16, 1.2, glass(0x8fd0ec, 0.72), 0, 2.0, -0.85).renderOrder = 3;
  hand(p, [-1.0, 1.45, -0.3], [0, -0.45, 0.04], { arm: 1.5 }); hand(p, [1.0, 1.3, -0.3], [PI, PI + 0.45, 0.04], { arm: 1.5 });
  for (let i = 0; i < 26; i++) { const a = i * 2.4, k = 0.75 * sqrt((i + 0.5) / 26); mesh(p, new THREE.SphereGeometry(0.07 + 0.08 * ((i * 7) % 5) / 5, 18, 12), glass(0xffffff, 0.75), k * cos(a), 1.6 + 0.2 * sin(i * 1.7), -0.15 + 0.6 * k * sin(a)); }
  box(p, 0.9, 0.34, 0.6, paint(0xf2c86b), 2.45, 0.2, 0.9, 0.16);
  return {};
}
export function vegPlate(p) {
  cyl(p, 2.1, 1.95, 0.14, paint(0xf7f3e8), 0, 0.07, 0); torus(p, 1.98, 0.07, paint(0xe6ddc6), 0, 0.15, 0).rotation.x = H;
  for (const [x, z] of [[-0.95, -0.55], [-0.35, -0.95], [-0.3, -0.35]]) { cyl(p, 0.11, 0.15, 0.45, matte(0x9cbf6a), x, 0.35, z); blob(p, join(0.08, ell([x, 0.75, z], [0.3, 0.24, 0.3]), ell([x - 0.2, 0.66, z + 0.08], [0.2, 0.18, 0.2]), ell([x + 0.2, 0.68, z - 0.06], [0.22, 0.2, 0.22]), ell([x + 0.04, 0.68, z + 0.22], [0.2, 0.17, 0.2])), [x - 0.55, 0.35, z - 0.45], [x + 0.55, 1.1, z + 0.55], 0.025, vflesh({ roughness: 0.75, clearcoat: 0.1 }), (a, b, c) => sin(38 * a) * sin(41 * b) * sin(37 * c) > 0.05 ? 0x4f8f3a : 0x3e7a30); }
  for (let i = 0; i < 5; i++) { const t = grp(p, 0.95, 0.27, -0.85 + i * 0.27); t.rotation.y = 0.25 * (i - 2); cyl(t, 0.11, 0.035, 1.25, paint(0xe8842c), 0, 0, 0).rotation.z = H; }
  for (const [x, z] of [[-1.05, 0.75], [-0.45, 0.95]]) { mesh(p, new THREE.SphereGeometry(0.33, 32, 20), paint(0xd0392c), x, 0.45, z); for (let i = 0; i < 5; i++) { const l = box(p, 0.22, 0.03, 0.07, matte(0x4f8f3a), x + 0.09 * cos(i * 1.26), 0.79, z + 0.09 * sin(i * 1.26), 0.015); l.rotation.y = -i * 1.26; } }
  blob(p, cap([0.3, 0.45, 0.85], [1.15, 0.45, 0.75], 0.32, 0.24), [-0.1, 0.05, 0.4], [1.55, 0.85, 1.25], 0.025, flesh(0xd9a25c));
  return {};
}
// ── 페트병 폐 모형. 윗부분만 남긴 병, 두 갈래 빨대, 풍선 두 개, 아래 고무막
export function petBottle(p, { y = 0.9 } = {}) {
  const g = grp(p, 0, y, 0);
  lathe(g, [[1.42, 0], [1.45, 0.3], [1.42, 0.45], [1.45, 0.6], [1.45, 2.1], [1.34, 2.55], [0.95, 3.0], [0.5, 3.4], [0.38, 3.6], [0.38, 3.9]], glass(0xc4e4ea, 0.2)).renderOrder = 6;
  for (const [r, h] of [[1.43, 0], [1.45, 2.1], [0.38, 3.62]]) torus(g, r, 0.028, glass(0x7fb4c6, 0.85), 0, h, 0).rotation.x = H;
  cyl(g, 0.43, 0.43, 0.26, paint(0x2f6b4a), 0, 3.96, 0);
  return g;
}
export function strawBalloons(p, x, y, { big = 1, flat = false } = {}) {
  const g = grp(p, x, y, 0), straw = paint(0xf3bd3a);
  pipe(g, [[0, 3.6, 0], [0, 2.0, 0]], 0.11, straw, { ends: false }); for (const s of [-1, 1]) { pipe(g, [[0, 2.15, 0], [s * 0.25, 1.9, 0], [s * 0.55, 1.6, 0]], 0.1, straw, { ends: false }); const t = torus(g, 0.11, 0.035, paint(0x2a3646), s * 0.54, 1.61, 0); t.rotation.set(H, s * 0.75, 0, 'YXZ');
    const k = flat ? 0.5 : big, cx = s * (0.55 + 0.1 * k), cy = 1.55 - 0.55 * k; blob(g, join(0.16, cap([s * 0.53, 1.62, 0], [cx, cy + 0.15 * k, 0], 0.11, 0.16), ell([cx, cy - 0.05, 0], [0.34 * k + (flat ? 0 : 0.08 * k), 0.55 * k, flat ? 0.1 : 0.4 * k])), [cx - 0.75, cy - 0.85, -0.6], [cx + 0.75, 1.9, 0.6], 0.024, flesh(0xe9857f, { roughness: 0.3 })); }
  return g;
}
export function lungModel(p, { pull = false, film = true, hand: withHand = false } = {}) {
  const y = 1.2; petBottle(p, { y }); strawBalloons(p, 0, y + 0.4, { big: film ? (pull ? 1.18 : 0.5) : 0.55 });
  blob(p, ell([0, y + 3.66, 0], [0.34, 0.12, 0.34]), [-0.5, y + 3.45, -0.5], [0.5, y + 3.9, 0.5], 0.025, matte(0x8fbf6a));
  const at = { bottle: [1.45, y + 1.5, 0.3], straw: [0.05, y + 3.5, 0.1], balloon: [0.75, y + 1.35, 0.4] };
  if (film) {
    const d = pull ? -0.75 : 0.4;
    lathe(p, [[0, y + d], [0.5, y + d * 0.88], [1.0, y + d * 0.55], [1.44, y + 0.02], [1.5, y + 0.14]], new THREE.MeshPhysicalMaterial({ color: 0xe8792f, roughness: 0.35, transparent: true, opacity: 0.88, side: THREE.DoubleSide }));
    torus(p, 1.47, 0.055, paint(0x2a3646), 0, y + 0.1, 0).rotation.x = H;
    mesh(p, new THREE.SphereGeometry(0.17, 24, 16), paint(0xc25a1a), 0, y + d - 0.1, 0);
    at.film = [0.8, y + d * 0.6, 0.9]; at.knot = [0, y + d - 0.12, 0.2];
    if (withHand) { const g = grp(p, 0.1, y + d - 0.25, 0.1); g.rotation.z = 2.35; hand(g, [-1.25, 0, 0], [0, 0, 0], { curl: 0.7, arm: 1.0 }); }
  }
  return at;
}
// ── 오래된 책상: 펼친 해부학 책, 작은 뼈대, 잉크병과 깃펜, 초
export function oldDesk(p) {
  box(p, 8.4, 0.35, 5, matte(0x7a5233), 0, 0.02, 0, 0.08);
  const page = (s) => { const c = document.createElement('canvas'); c.width = 512; c.height = 660; const g = c.getContext('2d'); g.fillStyle = '#f1e4c4'; g.fillRect(0, 0, 512, 660); g.strokeStyle = '#6b4a2b'; g.fillStyle = '#6b4a2b'; g.lineCap = 'round';
    if (s > 0) { g.lineWidth = 5; g.beginPath(); g.arc(256, 120, 52, 0, 7); g.stroke(); for (const x of [236, 276]) { g.beginPath(); g.arc(x, 118, 12, 0, 7); g.fill(); } g.beginPath(); g.moveTo(256, 172); g.lineTo(256, 370); g.moveTo(170, 205); g.lineTo(342, 205); g.stroke(); for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(256, 232 + i * 22, 66 - Math.abs(i - 2) * 6, 17, 0, 0.15, Math.PI - 0.15); g.stroke(); } g.lineWidth = 9; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(256 + d * 86, 205); g.lineTo(256 + d * 112, 300); g.lineTo(256 + d * 130, 395); g.moveTo(256 + d * 34, 390); g.lineTo(256 + d * 48, 500); g.lineTo(256 + d * 50, 600); g.stroke(); } g.beginPath(); g.ellipse(256, 385, 52, 24, 0, 0, 7); g.stroke(); }
    else { g.lineWidth = 7; for (let i = 0; i < 17; i++) { const y = 80 + i * 31; g.globalAlpha = 0.6; g.beginPath(); g.moveTo(60, y); g.lineTo(i % 5 === 4 ? 300 : 440, y); g.stroke(); } g.globalAlpha = 1; g.lineWidth = 12; g.beginPath(); g.moveTo(130, 42); g.lineTo(380, 42); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const book = grp(p, -1.1, 0.22, 0.4); box(book, 5.1, 0.14, 3.5, matte(0x5a2a22), 0, 0.05, 0, 0.05);
  for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(2.4, 3.2, 24, 1), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const u = (a.getX(i) + 1.2) / 2.4, v = s > 0 ? u : 1 - u; a.setZ(i, 0.22 * sin(PI * min(1, v * 1.15)) * (1 - v * 0.4)); } g.computeVertexNormals(); const m = mesh(book, g, new THREE.MeshStandardMaterial({ map: page(s), roughness: 0.85, side: THREE.DoubleSide }), s * 1.2, 0.2, 0); m.rotation.x = -H; box(book, 2.42, 0.1, 3.22, matte(0xe4d5b0), s * 1.21, 0.14, 0, 0.02); }
  const sk = grp(p, 2.6, 0.45, -0.7); sk.scale.setScalar(0.4); skeleton(sk); cyl(p, 0.7, 0.8, 0.24, matte(0x3a2a1c), 2.6, 0.3, -0.7);
  lathe(p, [[0, 0], [0.34, 0], [0.4, 0.3], [0.3, 0.55], [0.16, 0.6], [0.18, 0.74]], paint(0x25313d), 2.3, 0.2, 1.4);
  const q = grp(p, 2.3, 0.85, 1.4); q.rotation.z = -0.6; cyl(q, 0.025, 0.035, 1.9, matte(0xe8e0cc), 0, 0.8, 0); mesh(q, new THREE.SphereGeometry(1, 24, 16), matte(0xf4efe2), 0.04, 1.35, 0).scale.set(0.2, 0.75, 0.03);
  cyl(p, 0.55, 0.62, 0.16, metal(0xc9a14e), -3.5, 0.28, -1.5); cyl(p, 0.2, 0.2, 1.4, matte(0xf3ead0), -3.5, 1.0, -1.5); mesh(p, new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffb43c }), -3.5, 1.93, -1.5).scale.set(0.11, 0.24, 0.11);
  return {};
}
// ── 위팔을 띠로 묶은 팔: 정맥이 드러나고 판막 자리가 볼록하다
export function veinArm(p) {
  const f = join(0.12, cap([-3.3, 0.7, 0], [-1.4, 0.65, 0], 0.62, 0.45), cap([-1.4, 0.65, 0], [0.2, 0.62, 0], 0.45, 0.5), cap([0.2, 0.62, 0], [2.2, 0.55, 0], 0.5, 0.27), ell([2.75, 0.55, 0], [0.55, 0.25, 0.45]), ...[-0.3, -0.1, 0.11, 0.31].map(z => cap([3.0, 0.55, z], [3.85 - abs(z) * 0.3, 0.45, z * 1.1], 0.12, 0.09)), chain([[2.55, 0.55, -0.35, 0.18], [3.0, 0.45, -0.75, 0.11]]));
  const veins = [[[-1.6, 0.18], [-0.6, 0.02], [0.3, 0.14], [1.2, 0.02], [2.3, 0.08]], [[-1.5, -0.2], [-0.4, -0.2], [0.3, 0.14], [1.1, 0.3], [1.9, 0.18]]];
  const near = (x, z) => { let d = 9; for (const v of veins) for (let i = 1; i < v.length; i++) { const [a, b] = [v[i - 1], v[i]], dx = b[0] - a[0], dz = b[1] - a[1], t = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); d = min(d, hypot(x - a[0] - dx * t, z - a[1] - dz * t)); } return d; };
  const knob = (x, z) => [[-0.6, 0.02], [1.2, 0.02], [1.1, 0.3]].reduce((s, q) => s + Math.exp(-(((x - q[0]) ** 2 + (z - q[1]) ** 2) / 0.012)), 0);
  blob(p, (x, y, z) => f(x, y, z) - (y > 0.6 ? 0.045 * Math.exp(-((near(x, z) / 0.06) ** 2)) + 0.075 * knob(x, z) : 0), [-4.1, -0.15, -1.1], [4.1, 1.5, 0.8], 0.028, vflesh({ roughness: 0.62, clearcoat: 0.15 }), (x, y, z) => { const c = new THREE.Color(SKIN); if (y > 0.6) c.lerp(new THREE.Color(0x6f8fae), 0.75 * Math.exp(-((near(x, z) / 0.07) ** 2))); return c; });
  const band = torus(p, 0.49, 0.1, paint(0x2f6b4a), -1.65, 0.66, 0); band.rotation.y = H; band.scale.set(1, 1, 1.6);
  pipe(p, [[-1.65, 1.12, 0.15], [-1.95, 1.3, 0.4], [-2.2, 0.9, 0.9], [-2.6, 0.08, 1.2]], 0.07, paint(0x2f6b4a));
  return { band: [-1.65, 1.2, 0], vein: [0.3, 1.15, 0.14], valve: [1.2, 1.15, 0.02], hand: [3.3, 0.8, 0] };
}
