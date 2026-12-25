// 중등 1-1 2단원 사람 몸(어른 비율)과 기관계, 위 단면. 키 10, 머리 길이 약 1.34, 발바닥 y=0, 앞은 +z.
import { THREE } from './rig.js';
import { grp, torus, matte, mesh } from './parts.js';
import { ball } from './parts-water.js';
import { N, fbm, noise } from './parts-land.js';
import * as B from './parts-s51-u04.js';
import { rng } from './parts-m11-u02-life.js';
const { blob, pipe, cap, ell, join, chain, flesh } = B;
const PI = Math.PI, H = PI / 2, { sin, cos, abs, max, min, hypot, atan2 } = Math;
const C = c => new THREE.Color(c), cl = t => max(0, min(1, t));
const vmat = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, ...o });

const torsoF = () => { const chest = chain([[0, 7.62, -0.02, 0.9], [0, 6.75, 0, 0.96], [0, 6.1, 0, 0.9]], 0.1), waist = chain([[0, 6.2, 0, 0.9], [0, 5.55, 0, 0.82], [0, 5.0, 0, 0.93]], 0.1);
  return join(0.18, (x, y, z) => chest(x, y, z * 1.65) / 1.2, (x, y, z) => waist(x, y, z * 1.8) / 1.25, ell([-0.42, 4.82, -0.02], [0.56, 0.6, 0.5]), ell([0.42, 4.82, -0.02], [0.56, 0.6, 0.5])); };
const armF = s => { const hand = []; for (let i = 0; i < 4; i++) { const dx = s * (-0.13 + i * 0.09), L = [0.3, 0.37, 0.35, 0.26][s > 0 ? i : 3 - i]; hand.push(chain([[s * 1.88 + dx * 0.8, 4.28, 0.04, 0.052], [s * 1.9 + dx, 4.08, 0.07, 0.044], [s * 1.9 + dx * 1.08, 4.06 - L * 0.55, 0.09, 0.038]], 0.02)); }
  return join(0.07, chain([[s * 0.92, 7.78, -0.04, 0.34], [s * 1.2, 7.35, -0.05, 0.27], [s * 1.34, 6.8, -0.05, 0.215], [s * 1.5, 6.12, -0.06, 0.155], [s * 1.6, 5.7, -0.03, 0.19], [s * 1.8, 4.75, 0.02, 0.095]], 0.08), ell([s * 1.86, 4.42, 0.03], [0.185, 0.3, 0.085]), chain([[s * 1.73, 4.55, 0.06, 0.09], [s * 1.62, 4.28, 0.13, 0.062], [s * 1.6, 4.08, 0.16, 0.045]], 0.03), ...hand); };
const legF = s => { const foot = join(0.08, chain([[s * 0.5, 0.42, -0.02, 0.13], [s * 0.56, 0.17, 0.3, 0.16], [s * 0.6, 0.11, 0.66, 0.11]], 0.06), ell([s * 0.5, 0.19, -0.08], [0.17, 0.18, 0.2]));
  return join(0.09, chain([[s * 0.47, 4.85, 0, 0.47], [s * 0.5, 3.95, 0.01, 0.36], [s * 0.5, 2.95, 0.02, 0.215], [s * 0.5, 2.62, 0.04, 0.215], [s * 0.51, 2.1, -0.04, 0.265], [s * 0.51, 1.2, 0, 0.145], [s * 0.5, 0.5, -0.01, 0.12]], 0.09), foot); };
const headF = () => join(0.14, ell([0, 9.42, -0.03], [0.5, 0.58, 0.56]), ell([0, 9.1, 0.09], [0.37, 0.43, 0.42]), ell([0, 8.86, 0.22], [0.2, 0.17, 0.24]));
const neckF = () => join(0.16, cap([0, 9.0, -0.04], [0, 8.2, -0.08], 0.24, 0.27), cap([0, 8.45, -0.14], [-0.82, 7.95, -0.1], 0.14, 0.19), cap([0, 8.45, -0.14], [0.82, 7.95, -0.1], 0.14, 0.19));
export const adultF = () => join(0.17, torsoF(), neckF(), headF(), join(0.06, armF(-1), armF(1)), legF(-1), legF(1));
const ghost = (color, base, rim) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: C(color) }, b: { value: base }, r: { value: rim } },
  vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform vec3 c; uniform float b; uniform float r; varying vec3 n; void main(){ float e = 1.0 - abs(normalize(n).z); float a = b + r * pow(e, 2.0); gl_FragColor = vec4(c, clamp(a,0.0,1.0));\n#include <colorspace_fragment>\n }' });
export function silhouette(p) { const m = blob(p, adultF(), [-2.3, -0.1, -0.75], [2.3, 10.05, 0.95], 0.028, ghost(0xb06e54, 0.09, 0.68)); m.renderOrder = 20; m.userData.noShadow = true; return m; }

// ── 옷을 입은 어른 한 사람
export function person(p) {
  const skin = 0xf0c39c, shirt = 0x3d7a68, pants = 0x39476a, shoe = 0x3a2c26, hair = 0x3a261a;
  blob(p, adultF(), [-2.3, -0.1, -0.75], [2.3, 10.05, 0.95], 0.024, vmat(), (x, y, z) => {
    const ax = abs(x), arm = ax > 1.02 + max(0, 7.4 - y) * 0.06 && y > 3.6 && y < 7.95;
    let c = skin;
    if (arm) c = y > 6.35 ? shirt : skin;
    else if (y < 0.36) c = shoe; else if (y < 0.5) c = 0xe8e2d6; else if (y < 5.28) c = pants; else if (y < 5.45) c = 0x2a211c; else if (y < 8.32 - 0.26 * cl(1 - ax / 0.3) * cl(z * 4)) c = shirt;
    const k = C(c); if (c === pants && ax < 0.035 && z > 0.2 && y > 4.5) k.multiplyScalar(0.6);
    return k.multiplyScalar(1 + 0.1 * fbm(x * 9, y * 9 + z * 5) + (c === shirt || c === pants ? 0.08 * (noise(x * 40, y * 40) - 0.5) : 0));
  });
  const scalp = join(0.1, ell([0, 9.5, -0.06], [0.55, 0.58, 0.61]), ell([0, 9.2, -0.2], [0.5, 0.5, 0.46]));
  const open = ell([0, 9.03, 0.55], [0.47, 0.72, 0.42]);
  blob(p, (x, y, z) => max(scalp(x, y, z) + 0.012 * sin(x * 55 + 3 * sin(y * 9) + z * 20), -open(x, y, z), 8.93 - y), [-0.7, 8.8, -0.8], [0.7, 10.2, 0.7], 0.016, flesh(hair, { roughness: 0.55, clearcoat: 0.2 }));
  const f = headF(), surf = (x, y) => { for (let z = 0.9; z > 0; z -= 0.004) if (f(x, y, z) < 0) return z; return 0.4; };
  for (const s of [-1, 1]) {
    const ex = s * 0.17, z = surf(ex, 9.27);
    ball(p, ex, 9.27, z - 0.002, 0.066, 0.036, 0.016, matte(0xfbf7f0)); ball(p, ex, 9.27, z + 0.012, 0.031, 0.031, 0.01, flesh(0x2a1a10));
    pipe(p, [[ex - 0.08, 9.3, surf(ex - 0.08, 9.3) + 0.008], [ex, 9.325, surf(ex, 9.325) + 0.012], [ex + 0.08, 9.3, surf(ex + 0.08, 9.3) + 0.008]], 0.009, matte(0x3a281c), { n: 10, m: 6 });
    pipe(p, [[ex - 0.09, 9.39, surf(ex - 0.09, 9.39) + 0.006], [ex, 9.42, surf(ex, 9.42) + 0.01], [ex + 0.09, 9.395, surf(ex + 0.09, 9.395) + 0.006]], 0.016, matte(hair), { n: 10, m: 6 });
    blob(p, (x, y, z2) => max(ell([s * 0.5, 9.16, -0.04], [0.07, 0.15, 0.1])(x, y, z2), -ell([s * 0.56, 9.16, 0.0], [0.05, 0.09, 0.06])(x, y, z2)), [s * 0.5 - 0.15, 8.95, -0.2], [s * 0.5 + 0.15, 9.35, 0.15], 0.012, flesh(skin, { roughness: 0.6, clearcoat: 0.1 }));
  }
  blob(p, chain([[0, 9.27, surf(0, 9.27) - 0.02, 0.028], [0, 9.09, surf(0, 9.09) + 0.045, 0.05]], 0.03), [-0.12, 8.98, 0.3], [0.12, 9.33, 0.75], 0.01, flesh(0xe8b490, { roughness: 0.6, clearcoat: 0.1 }));
  pipe(p, [[-0.11, 8.945, surf(-0.11, 8.945) + 0.008], [0, 8.925, surf(0, 8.925) + 0.014], [0.11, 8.945, surf(0.11, 8.945) + 0.008]], 0.014, flesh(0xb96a60), { n: 14, m: 8 });
  for (const s of [-1, 1]) pipe(p, [[s * 0.02, 8.12, 0.36], [s * 0.2, 8.33, 0.25], [s * 0.26, 8.42, 0.08]], 0.035, matte(0x2f6253), { n: 16, m: 8 });
  const g = torsoF();
  for (let i = 0; i < 4; i++) { const y = 7.75 - i * 0.55; let z = 0.9; while (z > 0 && g(0, y, z) > 0) z -= 0.004; ball(p, 0, y, z, 0.035, 0.035, 0.018, matte(0xf2eee2)); }
  return { head: [0, 9.35, 0.55] };
}

// ── 소화 기관
function smallIntestine(p) {
  const r = rng(21), pts = [[0.26, 5.36, 0.3]], rows = 8;
  for (let k = 0; k < rows; k++) { const y = 5.34 - k * 0.092, w = k === 0 ? 0.36 : k === rows - 1 ? 0.28 : 0.44, d = k % 2 ? 1 : -1; for (let i = 0; i <= 9; i++) { const t = i / 9; pts.push([-d * w + d * 2 * w * t + 0.035 * (r() - 0.5), y + 0.06 * sin(t * PI * 5 + k * 1.7) - 0.012 * t, 0.26 + 0.13 * cos(t * PI * 4 + k * 2.3)]); } }
  pts.push([-0.45, 4.74, 0.24], [-0.56, 4.82, 0.16]);
  pipe(p, pts, t => 0.052 * (1 + 0.09 * sin(t * 620)), flesh(0xeba08e), { n: 2000, m: 16 });
}
export function digestion(p) {
  const up = grp(p, 0, 0.18, 0); B.mouthCav(up);
  pipe(p, [[0, 8.75, -0.02], [0, 8.45, -0.06], [0, 8.1, -0.08], [0, 7.4, -0.1], [0.03, 6.75, -0.08], [0.16, 6.36, 0.05]], t => 0.068 * (1 + 0.07 * sin(t * 160)), flesh(0xd98c6a), { n: 500 });
  for (const s of [-1, 1]) blob(p, (x, y, z) => ell([s * 0.3, 8.96, 0.1], [0.1, 0.14, 0.09])(x, y, z) + 0.012 * sin(60 * x) * sin(60 * y) * sin(60 * z), [s * 0.3 - 0.16, 8.75, -0.05], [s * 0.3 + 0.16, 9.15, 0.25], 0.01, flesh(0xe9c48a));
  const sf = B.stomachF();
  blob(p, (x, y, z) => sf(x, y, z) + 0.005 * sin(hypot(x - 0.05, y - 6.25) * 130), [-0.2, 5.55, -0.15], [0.85, 6.6, 0.6], 0.01, flesh(0xe0846b));
  const onS = (x, y) => { for (let z = 0.65; z > 0; z -= 0.003) if (sf(x, y, z) < 0) return [x, y, z + 0.004]; return [x, y, 0.25]; };
  for (const [hex, o] of [[0xc23a32, 0], [0x4a6cb0, 0.028]]) { const main = [[0.3 + o, 6.4], [0.52 + o, 6.3], [0.6 + o, 6.12], [0.52 + o, 5.94], [0.34 + o, 5.85], [0.18 + o, 5.82]].map(([a, b]) => onS(a, b)); pipe(p, main, 0.012, flesh(hex), { n: 60, m: 8 }); for (let i = 1; i < 6; i++) { const [a, b] = main[i]; pipe(p, [main[i], onS(a - 0.08, b - 0.01), onS(a - 0.15, b + 0.03 * sin(i * 2))], t => 0.007 * (1 - 0.6 * t), flesh(hex), { n: 12, m: 6, ends: false }); } }
  B.liver(p, undefined, 0.012);
  pipe(p, [[-0.17, 6.46, 0.34], [-0.21, 6.3, 0.55], [-0.26, 6.08, 0.52]], 0.011, flesh(0xe8c8b0), { n: 20, m: 8 });
  B.gall(p); B.pancreas(p, 0.01);
  pipe(p, [[0.6, 5.83, 0.12], [0.3, 5.71, 0.19], [0.05, 5.66, 0.22], [-0.2, 5.62, 0.24]], 0.012, flesh(0xf3d77a), { n: 30, m: 8 });
  pipe(p, [[-0.03, 5.83, 0.3], [-0.2, 5.83, 0.24], [-0.29, 5.68, 0.18], [-0.27, 5.5, 0.18], [-0.08, 5.44, 0.2], [0.14, 5.46, 0.22], [0.26, 5.36, 0.3]], t => 0.07 * (1 + 0.08 * sin(t * 140)), flesh(0xe89480), { n: 260 });
  smallIntestine(p);
  B.largeInt(p, 0xc9764f);
  const c = new THREE.CatmullRomCurve3(B.LARGE.map(q => new THREE.Vector3(...q)), false, 'centripetal'), Z = new THREE.Vector3(0, 0, 1);
  for (let i = 1; i < 34; i++) { const t = i / 37, q = c.getPointAt(t), d = c.getTangentAt(t), m = torus(p, 0.118, 0.016, flesh(0xa65a3c), q.x, q.y, q.z); m.quaternion.setFromUnitVectors(Z, d); }
  pipe(p, N(60, i => { const q = c.getPointAt(i / 59 * 0.88); return [q.x, q.y, q.z + 0.135]; }), 0.017, flesh(0xe8b898), { n: 240, m: 8 });
}

// ── 순환 기관: 심장과 큰 혈관, 온몸의 가지 혈관
function twigs(p, hex, a, ang, len, r, depth, rand, z) {
  const b = [a[0] + len * cos(ang), a[1] + len * sin(ang), z]; const mid = [(a[0] + b[0]) / 2 + 0.04 * (rand() - 0.5), (a[1] + b[1]) / 2 + 0.04 * (rand() - 0.5), z];
  pipe(p, [a, mid, b], t => r * (1 - 0.4 * t), flesh(hex), { n: 8, m: 6, ends: false });
  if (depth) for (const s of [-1, 1]) twigs(p, hex, b, ang + s * (0.45 + 0.3 * rand()), len * 0.72, r * 0.62, depth - 1, rand, z);
}
export function circulation(p) {
  B.vessels(p); B.heart(p, { s: 0.012 });
  const RED = B.RED, BLUE = B.BLUE, r = rng(31);
  const f = join(0.1, cap([0.08, 6.72, 0.2], [0.34, 6.4, 0.3], 0.235, 0.07), ell([0.04, 6.65, 0.2], [0.24, 0.23, 0.2]), ell([-0.09, 6.78, 0.16], [0.15, 0.18, 0.15]), ell([0.24, 6.8, 0.08], [0.14, 0.12, 0.13]));
  const on = (x, y) => { for (let z = 0.65; z > 0; z -= 0.003) if (f(x, y, z) < 0) return [x, y, z + 0.008]; return [x, y, 0.3]; };
  for (const [hex, pts] of [[0xe4574a, [[0.0, 6.73], [-0.04, 6.6], [0.04, 6.5], [0.15, 6.4]]], [0xe4574a, [[0.06, 6.72], [0.18, 6.64], [0.26, 6.52], [0.32, 6.42]]], [0x5a7ac0, [[-0.14, 6.74], [-0.02, 6.6], [0.12, 6.5], [0.26, 6.42]]]]) {
    pipe(p, pts.map(([a, b]) => on(a, b)), t => 0.016 * (1 - 0.6 * t), flesh(hex), { n: 30, m: 8 });
    for (let i = 1; i < 3; i++) pipe(p, [on(...pts[i]), on(pts[i][0] + 0.07, pts[i][1] - 0.02), on(pts[i][0] + 0.11, pts[i][1] - 0.08)], 0.006, flesh(hex), { n: 10, m: 6 });
  }
  for (const s of [-1, 1]) for (const [hex, dy, z] of [[BLUE, 0.04, 0.02], [RED, -0.07, -0.01]]) {
    const hub = [s * 0.36, 6.86 + dy, z]; pipe(p, [[0.12, 6.9 + dy * 0.5, 0.12], [s * 0.18, 6.93 + dy, 0.05], hub], 0.034, flesh(hex), { n: 20, m: 10 });
    for (const a of [1.2, 0.2, -0.7, -1.4]) twigs(p, hex, hub, s > 0 ? a : PI - a, 0.22, 0.022, 2, r, z + 0.02 * a);
  }
  for (const s of [-1, 1]) for (const [hex, o, z] of [[RED, 0.05, -0.04], [BLUE, -0.07, -0.01]]) {
    for (const [a, ang, len] of [[[s * 1.2 + o, 7.0, z], -1.9, 0.3], [[s * 1.45 + o, 6.1, z], -1.2, 0.3], [[s * 1.62 + o, 5.45, z], -1.75, 0.3], [[s * 1.88 + o, 4.25, z], -1.57, 0.14], [[s * 0.5 + o, 3.9, z], -1.2, 0.34], [[s * 0.53 + o, 3.0, z], -1.95, 0.34], [[s * 0.55 + o, 1.9, z], -1.25, 0.32], [[s * 0.62 + o, 0.35, z], -0.6, 0.14], [[s * 0.2 + o, 9.0, z], 1.2, 0.2], [[s * 0.55 + o, 7.55, z], -1.6, 0.34]]) twigs(p, hex, a, s > 0 ? ang : PI - ang, len, 0.015, 2, r, z);
  }
  for (const [y, hex] of [[5.78, RED], [5.72, BLUE], [5.35, RED], [5.3, BLUE], [6.02, RED]]) for (const s of [-1, 1]) twigs(p, hex, [s * 0.05, y, -0.02], s > 0 ? -0.05 : PI + 0.05, 0.3, 0.02, 2, r, 0);
}

// ── 호흡 기관
export function breathing(p) {
  B.airway(p, { tree: false }); B.lungs(p, { see: true, s: 0.018 }); B.diaphragm(p, -0.12);
  const m = flesh(0x7fa9a2), r = rng(41);
  blob(p, join(0.05, ell([0, 8.33, 0.08], [0.13, 0.16, 0.1]), ell([0, 8.36, 0.17], [0.05, 0.07, 0.05])), [-0.2, 8.1, -0.08], [0.2, 8.55, 0.28], 0.008, flesh(0xdbe8e2));
  const br = (a, s, ang, len, rad, depth, z) => { const b = [a[0] + s * len * cos(ang), a[1] + len * sin(ang), a[2] + z]; pipe(p, [a, [(a[0] + b[0]) / 2 + s * 0.012, (a[1] + b[1]) / 2 + 0.012, (a[2] + b[2]) / 2], b], t => rad * (1 - 0.28 * t), m, { n: 10, m: 8, ends: false }); if (depth) for (const k of [-1, 1]) br(b, s, ang + k * (0.42 + 0.25 * r()), len * (0.68 + 0.1 * r()), rad * 0.66, depth - 1, 0.08 * (r() - 0.5)); else for (let i = 0; i < 3; i++) ball(p, b[0] + 0.025 * (r() - 0.5), b[1] + 0.025 * (r() - 0.5), b[2], 0.017, 0.017, 0.017, flesh(0xd87f8a)); };
  for (const s of [-1, 1]) {
    pipe(p, [[0, 7.2, 0.02], [s * 0.13, 7.04, 0.02], [s * 0.27, 6.94, 0.02]], 0.06, m);
    for (let k = 1; k < 4; k++) torus(p, 0.062, 0.013, flesh(0xd5e4e0), s * k * 0.07, 7.2 - k * 0.07, 0.02).rotation.set(H, 0, s * 0.75);
    const hub = [s * 0.27, 6.94, 0.02];
    br(hub, s, 1.15, 0.24, 0.038, 3, 0.06); br(hub, s, 0.0, 0.2, 0.038, 3, -0.06); br(hub, s, -1.15, 0.27, 0.046, 3, 0.04);
  }
}

// ── 배설 기관: 대동맥·대정맥, 콩팥(오른쪽 것은 잘라 속을 보임), 오줌관, 방광, 요도
export function excretion(p) {
  const RED = B.RED, BLUE = B.BLUE;
  pipe(p, [[0.09, 6.55, -0.2], [0.09, 5.7, -0.18], [0.09, 5.1, -0.16]], 0.065, flesh(RED));
  pipe(p, [[-0.1, 6.55, -0.2], [-0.1, 5.7, -0.18], [-0.1, 5.1, -0.16]], 0.078, flesh(BLUE));
  for (const s of [-1, 1]) {
    pipe(p, [[0.09, 5.1, -0.16], [s * 0.3, 4.9, -0.14], [s * 0.46, 4.55, -0.1]], 0.04, flesh(RED));
    pipe(p, [[-0.1, 5.1, -0.16], [s * 0.26 - 0.06, 4.86, -0.18], [s * 0.42 - 0.06, 4.55, -0.14]], 0.048, flesh(BLUE));
    const y = s < 0 ? 5.68 : 5.8;
    pipe(p, [[0.09, y + 0.07, -0.18], [s * 0.2, y + 0.04, -0.13], [s * 0.3, y + 0.03, -0.1]], 0.034, flesh(RED));
    pipe(p, [[-0.1, y - 0.04, -0.18], [s * 0.18, y - 0.05, -0.12], [s * 0.3, y - 0.04, -0.09]], 0.04, flesh(BLUE));
    blob(p, (x, yy, z) => ell([s * 0.45, y + 0.34, -0.12], [0.13, 0.085, 0.09])(x, yy, z) + 0.008 * sin(70 * x) * sin(70 * yy), [s * 0.45 - 0.18, y + 0.2, -0.25], [s * 0.45 + 0.18, y + 0.48, 0.02], 0.008, flesh(0xe0a848));
    pipe(p, [[s * 0.33, y - 0.04, -0.07], [s * 0.24, 5.5, -0.03], [s * 0.26, 5.1, 0.03], [s * 0.2, 4.8, 0.1], [s * 0.1, 4.64, 0.15]], 0.032, flesh(0xe8b860), { n: 80, m: 12 });
    const shape = ell([s * 0.49, y, -0.08], [0.21, 0.32, 0.15]), notch = ell([s * 0.25, y, -0.08], [0.13, 0.11, 0.3]), k = (x, yy, z) => max(shape(x, yy, z), -notch(x, yy, z));
    if (s < 0) blob(p, k, [-0.75, y - 0.38, -0.3], [-0.2, y + 0.38, 0.14], 0.009, flesh(0x9c4a3c, { clearcoat: 0.7 }));
    else blob(p, (x, yy, z) => max(k(x, yy, z), z + 0.06), [0.22, y - 0.38, -0.3], [0.76, y + 0.38, -0.02], 0.0065, vmat({ roughness: 0.55 }), (x, yy, z) => {
      if (z < -0.075) return C(0x9c4a3c);
      const u = (x - 0.49) / 0.21, v = (yy - y) / 0.32, q = hypot(u, v), a = atan2(yy - y, x - 0.4), d = hypot(x - 0.37, (yy - y) * 0.75);
      if (d < 0.075) return C(0xf0cc74);
      if (q > 0.9) return C(0x8a3a30);
      if (q > 0.7) return C(0xc06a50).multiplyScalar(1 + 0.25 * (noise(x * 120, yy * 120) - 0.5));
      if (abs(a) < 2.3 && cos(a * 6.5) > -0.15) return d < 0.11 ? C(0xf4dca0) : C(0x8e2f2c).multiplyScalar(1 + 0.3 * sin(a * 60));
      return C(0xc06a50);
    });
  }
  const bf = join(0.08, B.bladderF, cap([0, 4.4, 0.18], [0, 4.26, 0.16], 0.07, 0.042));
  blob(p, (x, y, z) => bf(x, y, z) + 0.004 * sin(x * 90 + 4 * sin(y * 30)), [-0.4, 4.1, -0.15], [0.4, 4.9, 0.5], 0.012, flesh(0xe8b84e));
  pipe(p, [[0, 4.28, 0.16], [0, 4.14, 0.17], [0, 4.02, 0.18]], 0.034, flesh(0xd89c3c));
}

// ── 위의 앞쪽을 잘라 낸 단면: 바깥막, 근육층, 결합 조직(신경·혈관), 안쪽 주름을 덮은 상피
export function stomachCut(p) {
  const ZC = 0.2, t = 0.055;
  const bodyF = chain([[0.17, 6.4, ZC, 0.11], [0.3, 6.32, ZC, 0.21], [0.47, 6.17, ZC, 0.25], [0.45, 5.95, ZC, 0.22], [0.25, 5.81, ZC, 0.165], [0.05, 5.8, ZC, 0.11]], 0.1);
  const outer = join(0.05, bodyF, chain([[0.0, 6.92, ZC, 0.105], [0.04, 6.62, ZC, 0.1], [0.17, 6.4, ZC, 0.11]], 0.03), chain([[0.06, 5.8, ZC, 0.11], [-0.1, 5.83, ZC, 0.082], [-0.24, 5.76, ZC, 0.105], [-0.28, 5.56, ZC, 0.105], [-0.27, 5.4, ZC, 0.1]], 0.03));
  const rug = (x, y) => { const w = cl((0.06 - bodyF(x, y, ZC)) / 0.1) * cl((x - 0.02) / 0.1); const esoW = cl((y - 6.45) / 0.1); return 0.028 * w * Math.pow(0.5 + 0.5 * sin(hypot(x + 0.02, y - 6.3) * 118 + 1.7 * sin(14 * x + 9 * y)), 1.6) + 0.008 * esoW * (0.5 + 0.5 * sin(x * 260)); };
  const wall = (x, y, z) => { const o = outer(x, y, z); return max(o, -(o + t + rug(x, y)), z - ZC, y - 6.86, 5.46 - y); };
  const col = (x, y, z) => {
    const d = -outer(x, y, z), g = rug(x, y), face = z > ZC - 0.004;
    if (d < 0.0065) return face ? C(0xf2d9c4) : C(0xe39278).multiplyScalar(1 + 0.3 * (noise(x * 90, y * 90 + z * 50) - 0.5));
    if (d < 0.031) { if (!face) return C(0xb84a40); const mid = d < 0.019; return C(mid ? 0xa93830 : 0xc65548).multiplyScalar(1 + 0.18 * (mid ? sin(atan2(y - 6.1, x - 0.3) * 260) : sin(d * 1400))); }
    if (d < t + g - 0.012) return C(0xf6dcae).multiplyScalar(1 + 0.2 * (noise(x * 140, y * 140) - 0.5));
    return C(0xe8827f).multiplyScalar(0.82 + 0.3 * cl(g / 0.026) + (face ? 0 : 0.22 * (noise(x * 130 + z * 70, y * 130) - 0.5)));
  };
  const S = 3.6, g = grp(p, -0.17 * S, -5.4 * S, -ZC * S); g.scale.setScalar(S);
  blob(g, wall, [-0.45, 5.45, -0.12], [0.78, 6.9, ZC + 0.01], 0.0048, vmat({ roughness: 0.55 }), col);
  const at = q => [(q[0] - 0.17) * S, (q[1] - 5.4) * S, 0];
  const ray = (cx, cy, a, depth) => { for (let k = 0.5; k > 0; k -= 0.001) { const x = cx + k * cos(a), y = cy + k * sin(a); if (-outer(x, y, ZC) >= depth) return [x, y]; } return [cx, cy]; };
  const dot = (q, hex, rad) => { mesh(g, new THREE.SphereGeometry(rad, 14, 10), flesh(hex), q[0], q[1], ZC + 0.002).scale.set(1, 1, 0.4); };
  let nerve;
  for (let i = 0; i < 13; i++) { const a = -2.0 + i * 0.27, q = ray(0.34, 6.08, a, 0.041); dot(q, 0xf2c522, 0.0085); if (i === 5) nerve = q; dot(ray(0.34, 6.08, a + 0.11, 0.043), i % 2 ? 0xc22f2a : 0x3f62ac, 0.007); }
  return { epithelium: at(ray(0.34, 6.08, 0.25, t + 0.004)), muscle: at(ray(0.34, 6.08, -0.55, 0.019)), connective: at(ray(0.34, 6.08, 0.75, 0.041)), nerve: at(nerve), fold: at([0.5, 6.03]), eso: at([0.02, 6.75]), duo: at([-0.275, 5.52]) };
}
