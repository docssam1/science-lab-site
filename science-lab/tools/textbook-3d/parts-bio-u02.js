// 고등 생명과학 2단원 「항상성과 몸의 조절」 3D 부품: 달리는 학생, 시냅스, 뇌의 겉모습, 병원체, 대식 세포, 항체, 홈판.
import { THREE } from './rig.js';
import { grp, mesh, matte, paint, metal, glass, box, cyl, torus, lathe, tube, line } from './parts.js';
import { ball, seed } from './parts-water.js';
import { blob, pipe, cap, ell, join, chain, flesh, vflesh, slab, noise3, clear } from './parts-m32-u01.js';
import * as G from './parts-h2-u03.js';
import { child, grass, tree } from './parts-land.js';
const { sin, cos, abs, max, min, hypot, sqrt, pow } = Math, PI = Math.PI, H = PI / 2;
const cl = t => max(0, min(1, t));
const C = h => new THREE.Color(h);
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// ── 표지: 달리는 학생. 손목에 건강 기기, 옆에 물병
export function runner(p) {
  const g = grp(p);
  mesh(g, new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ color: 0xcfe7f4, toneMapped: false }), 0, 8, -16).userData.noShadow = true;
  mesh(g, new THREE.PlaneGeometry(40, 24), matte(0x8fbf6a), 0, -0.02, -4).rotation.x = -H;
  mesh(g, new THREE.PlaneGeometry(40, 3.2), matte(0xc9704f, { roughness: 0.95 }), 0, 0, 0.3).rotation.x = -H;
  for (const z of [-1.3, 0.35, 1.9]) mesh(g, new THREE.PlaneGeometry(40, 0.07), matte(0xf6efe0), 0, 0.012, z).rotation.x = -H;
  grass(g, [-7, 7, -7, -1.6], { n: 2600, size: 0.14 });
  for (const [x, z, s, k] of [[-4.2, -4.4, 1.9, 0], [-2.2, -6.2, 1.5, 1], [3.6, -5.0, 1.8, 0], [5.4, -3.2, 1.3, 1], [1.2, -7.4, 1.6, 0]]) tree(g, x, 0, z, s, k);
  // 오른쪽(+x)으로 달린다. 몸을 살짝 앞으로 기울임
  child(g, 0, 0, {
    turn: H * 0.72, shirt: 0x2a78b8, hair: 0x2b1f18,
    hip: [0, 1.15, 0], chest: [0, 1.82, 0.14], head: [0, 2.45, 0.22],
    hands: [[-0.5, 1.95, 0.55], [0.48, 1.35, -0.45]], elbows: [[-0.55, 1.5, 0.25], [0.55, 1.62, -0.28]],
    feet: [[-0.18, 0.12, 0.82], [0.18, 0.62, -0.85]], knees: [[-0.18, 0.78, 0.62], [0.18, 0.66, -0.12]],
  });
  // 손목 건강 기기(앞으로 뻗은 손)
  const a = -H * 0.72, loc = (x, y, z) => [x * cos(a) - z * sin(a), y, x * sin(a) + z * cos(a)];
  const w = loc(-0.51, 1.86, 0.49);
  const wr = grp(g, ...w);
  torus(wr, 0.085, 0.035, matte(0x1f2a36), 0, 0, 0).rotation.x = 0.9;
  box(wr, 0.15, 0.06, 0.15, paint(0x20242c), 0, 0.09, 0.05, 0.03);
  box(wr, 0.11, 0.012, 0.11, matte(0x57d0a0, { emissive: 0x2a9d6e, emissiveIntensity: 0.7 }), 0, 0.125, 0.05, 0.01);
  // 길가의 물병
  const bt = grp(g, 1.55, 0, 0.9);
  cyl(bt, 0.17, 0.17, 0.55, clear(0x9fd4ee, 0.55), 0, 0.3, 0, 40).userData.noShadow = true;
  cyl(bt, 0.155, 0.155, 0.32, clear(0x4fa8dc, 0.75), 0, 0.19, 0, 40);
  cyl(bt, 0.09, 0.09, 0.1, paint(0x2f6b4a), 0, 0.63, 0, 32);
  return { watch: w };
}

// ── 시냅스. 위: 축삭 말단(잘라 연 모습), 아래: 시냅스 이후 뉴런의 막과 수용체
export function synapse(p) {
  const g = grp(p);
  const term = [[-0.55, 4.6], [0.55, 4.6], [0.62, 3.5], [1.55, 2.8], [2.05, 1.9], [1.95, 1.05], [1.4, 0.72], [0, 0.62], [-1.4, 0.72], [-1.95, 1.05], [-2.05, 1.9], [-1.55, 2.8], [-0.62, 3.5]];
  slab(g, term, -0.9, -0.35, flesh(0xf2b661, { roughness: 0.5 }), { r: 0.16 });
  slab(g, term.map(([x, y]) => [x * 0.9, 1.0 + (y - 1.0) * 0.93 + 0.02]), -0.4, -0.3, matte(0xfbdfae), { r: 0.03 });
  // 미토콘드리아
  const mt = grp(g, -0.55, 2.75, -0.22); mt.rotation.z = 0.5;
  ball(mt, 0, 0, 0, 0.55, 0.27, 0.16, flesh(0xd2704e));
  pipe(mt, [[-0.42, 0.0, 0.16], [-0.28, 0.14, 0.17], [-0.12, -0.12, 0.18], [0.05, 0.13, 0.18], [0.2, -0.12, 0.17], [0.34, 0.1, 0.16], [0.45, 0.0, 0.15]], 0.025, matte(0xf6c2a8), { n: 60, m: 6 });
  // 시냅스 소포
  const ves = (x, y, r = 0.27, fill = true) => {
    const m = ball(g, x, y, -0.16, r, r, r * 0.7, clear(0xfff2d2, 0.55)); m.userData.noShadow = true;
    torus(g, r, 0.035, flesh(0xc98a2f), x, y, -0.1);
    if (fill) N(9, i => ball(g, x + (seed(i + x * 9) - 0.5) * r * 1.3, y + (seed(i + y * 7 + 3) - 0.5) * r * 1.3, -0.02, 0.05, 0.05, 0.05, flesh(0x7b4aa8)));
  };
  ves(0.55, 2.35); ves(1.15, 1.8, 0.25); ves(-1.15, 1.75, 0.25); ves(0.1, 1.65, 0.26); ves(-0.45, 1.35, 0.24);
  // 세포막과 합쳐지며 전달 물질을 내보내는 소포
  torus(g, 0.27, 0.035, flesh(0xc98a2f), 0.68, 0.86, -0.1);
  // 틈의 신경 전달 물질
  N(46, i => ball(g, (seed(i) - 0.5) * 2.9 + 0.1 * sin(i), 0.05 + seed(i + 50) * 0.5, -0.05 + 0.1 * seed(i + 90), 0.052, 0.052, 0.052, flesh(0x7b4aa8)));
  // 시냅스 이후 뉴런
  const post = [[-2.7, -0.25], [-1.6, -0.12], [0, -0.05], [1.6, -0.12], [2.7, -0.25], [2.8, -1.55], [1.3, -1.8], [-1.3, -1.8], [-2.8, -1.55]];
  slab(g, post, -0.9, -0.25, flesh(0x86bfa4, { roughness: 0.5 }), { r: 0.16 });
  slab(g, post.map(([x, y]) => [x * 0.93, -0.95 + (y + 0.95) * 0.78]), -0.3, -0.2, matte(0xc9e8d8), { r: 0.03 });
  const rec = x => {
    const y = -0.08 - 0.02 * abs(x);
    for (const s of [-1, 1]) pipe(g, [[x + s * 0.06, y - 0.32, 0], [x + s * 0.1, y - 0.04, 0.02], [x + s * 0.17, y + 0.12, 0.02]], 0.065, flesh(0x3f7fc0), { n: 20, m: 10 });
  };
  [-1.45, -0.72, 0.02, 0.76, 1.5].forEach(rec);
  ball(g, -0.72, 0.03, 0.03, 0.075, 0.075, 0.075, flesh(0x7b4aa8)); ball(g, 0.76, 0.02, 0.03, 0.075, 0.075, 0.075, flesh(0x7b4aa8));
  return { axon: [0, 4.3, -0.3], terminal: [-1.85, 1.9, -0.3], mito: [-0.55, 2.75, -0.05], vesicle: [1.15, 1.8, 0.0], release: [0.68, 0.86, 0], nt: [-0.3, 0.3, 0], cleft: [2.15, 0.28, 0], receptor: [1.5, -0.1, 0.06], post: [-1.9, -1.15, -0.2] };
}

// ── 대뇌의 겉모습(왼쪽에서 본). 엽마다 색을 달리한다. 이마가 -x
const fold = (x, y, z, k = 2.0) => abs(noise3(x * k + 1.4 * noise3(x * 1.5, y * 1.5, z * 1.5 + 3), y * k + 1.4 * noise3(x * 1.5 + 5, y * 1.5, z * 1.5 + 7), z * k + 0.8 * noise3(x * 2, y * 2 + 9, z * 2)) - 0.5);
export const LOBE = { frontal: 0xe98b7c, parietal: 0xf0c65c, occipital: 0x86b86a, temporal: 0x6fa8d4 };
export function lobes(p) {
  const g = grp(p);
  const main = ell([0.05, 1.15, 0], [3.0, 2.0, 1.65]), under = ell([-0.35, 0.05, 0.25], [2.05, 0.78, 1.45]);
  const frontUnder = ell([-1.7, 0.6, 0], [1.5, 1.1, 1.4]);
  const f = join(0.12, main, under, frontUnder);
  // 가쪽 고랑(관자엽 위)과 중심 고랑
  const lateral = x => 0.34 + 0.34 * cl((x + 1.6) / 3.0);
  const central = y => -0.15 + 0.5 * (y - 2.3) / -1.6 * -1 + 0.14 * sin(y * 4.2);
  const region = (x, y) => (y < lateral(x) && x > -1.75 && x < 1.7 ? 'temporal' : x > 1.75 + 0.18 * (1.4 - y) ? 'occipital' : x < central(y) ? 'frontal' : 'parietal');
  const border = (x, y) => {
    let d = 9;
    if (x > -1.85 && x < 1.75) d = abs(y - lateral(x));
    if (y > lateral(x)) d = min(d, abs(x - central(y)), abs(x - (1.75 + 0.18 * (1.4 - y))));
    return d;
  };
  const groove = (x, y, z) => max(max(0, 1 - fold(x, y, z) / 0.06) * 0.8, max(0, 1 - border(x, y) / 0.075));
  blob(g, (x, y, z) => f(x, y, z) + 0.1 * groove(x, y, z), [-3.2, -0.85, -1.8], [3.25, 3.3, 1.8], 0.032, vflesh({ roughness: 0.55, clearcoat: 0.3 }), (x, y, z) => C(LOBE[region(x, y)]).lerp(C(0x6a3a34), cl(groove(x, y, z) * 0.62)).multiplyScalar(0.96 + 0.08 * noise3(x * 12, y * 12, z * 12)));
  // 소뇌
  const stripe = (x, y) => max(0, 1 - abs(sin(y * 17 + 1.6 * noise3(x * 3, y * 3, 2))) / 0.45);
  blob(g, (x, y, z) => ell([2.05, -0.55, 0.1], [1.05, 0.72, 1.25])(x, y, z) + 0.035 * stripe(x, y), [0.85, -1.4, -1.3], [3.25, 0.3, 1.45], 0.024, vflesh({ roughness: 0.55 }), (x, y) => C(0xc77e6e).lerp(C(0x8a4038), stripe(x, y)));
  // 뇌줄기와 척수
  pipe(g, [[0.55, 0.0, 0.1], [0.85, -0.75, 0.15], [1.0, -1.45, 0.1], [1.1, -2.3, 0.0]], t => 0.45 - 0.2 * t, flesh(0xe8c98a), { n: 60, m: 30 });
  ball(g, 0.6, -0.62, 0.35, 0.45, 0.42, 0.45, flesh(0xe2bd7c));
  return { frontal: [-2.05, 1.9, 1.15], parietal: [0.85, 2.65, 1.05], occipital: [2.55, 1.25, 0.85], temporal: [-0.45, 0.02, 1.65], cerebellum: [2.6, -0.75, 1.0], stem: [1.0, -1.55, 0.45], lateral: [-0.6, 0.5, 1.65], central: [0.2, 2.6, 1.15] };
}

// ── 내분비샘에 더할 콩팥과 부신
export function adrenals(p, y = 5.35) {
  const kid = (s) => {
    const x = s * 0.88;
    blob(p, (a, b, c) => max(ell([x, y, -0.3], [0.27, 0.45, 0.2])(a, b, c), -ell([x - s * 0.3, y, -0.3], [0.16, 0.19, 0.3])(a, b, c)), [x - 0.4, y - 0.55, -0.6], [x + 0.4, y + 0.55, 0.0], 0.014, flesh(0x9a4638, { roughness: 0.45 }));
    blob(p, (a, b, c) => chain([[x - s * 0.17, y + 0.43, -0.28, 0.09], [x, y + 0.56, -0.28, 0.12], [x + s * 0.13, y + 0.44, -0.28, 0.06]], 0.05)(a, b, c), [x - 0.4, y + 0.2, -0.55], [x + 0.4, y + 0.8, 0.0], 0.012, flesh(0xf0a12e, { roughness: 0.45 }));
  };
  kid(1); kid(-1);
  return { adrenal: [0.88, y + 0.6, -0.1], kidney: [0.95, y - 0.2, -0.05] };
}

// ── 병원체 다섯 가지를 한 줄로
function protozoan(g) {
  const body = join(0.35, ell([0, 0, 0], [1.05, 0.75, 0.55]), ell([0.85, 0.55, 0], [0.45, 0.3, 0.28]), ell([-0.95, -0.35, 0], [0.55, 0.3, 0.3]), ell([0.55, -0.75, 0], [0.28, 0.42, 0.25]));
  const m = blob(g, body, [-1.7, -1.35, -0.7], [1.6, 1.1, 0.7], 0.03, clear(0x9fc9e8, 0.62)); m.userData.noShadow = true; m.userData.plain = true;
  ball(g, 0.05, 0.05, 0.1, 0.34, 0.31, 0.26, flesh(0x7b4aa8));
  ball(g, 0.1, 0.1, 0.3, 0.11, 0.11, 0.08, flesh(0x4a2a6a));
  N(16, i => ball(g, (seed(i) - 0.5) * 1.6, (seed(i + 20) - 0.5) * 0.95, 0.3, 0.07, 0.07, 0.07, flesh(i % 3 ? 0x5a8ab4 : 0xe8a050)));
}
function fungus(g) {
  const hy = flesh(0xd8c79a, { roughness: 0.6 });
  pipe(g, [[-1.2, -1.1, 0], [-0.55, -0.85, 0.1], [0.2, -0.95, 0], [1.2, -0.8, 0.1]], 0.13, hy, { n: 60 });
  pipe(g, [[-0.5, -0.88, 0.08], [-0.65, -0.15, 0.1], [-0.55, 0.6, 0]], 0.1, hy, { n: 40 });
  pipe(g, [[0.35, -0.92, 0.04], [0.55, -0.3, 0.05], [0.45, 0.3, 0.1]], 0.09, hy, { n: 40 });
  const head = (x, y, r) => { ball(g, x, y, 0, r * 0.45, r * 0.45, r * 0.45, hy); N(70, i => { const u = 1 - 2 * (i + 0.5) / 70, rr = sqrt(1 - u * u), a = i * 2.39996; ball(g, x + r * rr * cos(a) * 0.78, y + r * u * 0.78, r * rr * sin(a) * 0.78, 0.085, 0.085, 0.085, flesh(0x5f8f6a)); }); };
  head(-0.55, 0.82, 0.55); head(0.45, 0.52, 0.45);
}
function prion(g) {
  const ribbonM = flesh(0xd85a8a, { roughness: 0.4 }), sheet = flesh(0x4a8ac8, { roughness: 0.4 });
  pipe(g, [[-1.0, -0.9, 0], [-0.7, -0.35, 0.3], [-1.0, 0.1, -0.2], [-0.55, 0.55, 0.3], [-0.9, 0.9, 0], [-0.35, 1.05, 0.1]], 0.13, ribbonM, { n: 120 });
  pipe(g, [[-0.35, 1.05, 0.1], [0.05, 0.75, 0.2], [0.1, -0.8, 0.1], [0.45, -1.0, 0], [0.55, 0.75, -0.1], [0.95, 0.95, 0], [1.0, -0.75, 0.1]], 0.11, sheet, { n: 160 });
  for (const [x, y] of [[0.1, -0.8], [0.55, 0.75], [1.0, -0.75]]) { const c = lathe(g, [[0.001, 0.3], [0.24, 0]], sheet, x, y - (y < 0 ? 0.25 : -0.0), 0.05, 24); if (y < 0) c.rotation.z = PI; c.position.y = y; }
}
export function germs(p) {
  const at = [-6.4, -3.3, 0, 3.2, 6.3];
  const a = grp(p, at[0], 1.6, 0); a.scale.setScalar(0.72); G.rodGerm(a, 0, 0, 0); a.rotation.z = 0.45;
  const b = grp(p, at[1], 1.6, 0); b.scale.setScalar(0.72); G.virusSpike(b, 0, 0, 0);
  protozoan(grp(p, at[2], 1.7, 0));
  fungus(grp(p, at[3], 1.7, 0));
  prion(grp(p, at[4], 1.65, 0));
  return { bacteria: [at[0], 0.15, 0.3], virus: [at[1], 0.15, 0.3], protozoa: [at[2], 0.15, 0.3], fungi: [at[3], 0.15, 0.3], prion: [at[4], 0.15, 0.3] };
}

// ── 대식 세포가 세균을 삼키는 모습
export function phago(p) {
  const g = grp(p);
  const body = join(0.45, ell([0, 0, 0], [2.0, 1.65, 0.8]), chain([[1.2, 0.9, 0, 0.55], [2.3, 1.35, 0, 0.3], [3.15, 0.95, 0, 0.18]], 0.12), chain([[1.3, -0.8, 0, 0.55], [2.35, -1.2, 0, 0.3], [3.15, -0.7, 0, 0.18]], 0.12), ell([-1.7, -0.7, 0], [0.7, 0.55, 0.45]), ell([-1.5, 0.95, 0], [0.55, 0.45, 0.4]));
  blob(g, (x, y, z) => max(body(x, y, z), z - 0.05) + 0.03 * noise3(x * 3, y * 3, z * 3), [-2.8, -2.0, -1.0], [3.6, 2.0, 0.15], 0.032, flesh(0xc9b6e4, { roughness: 0.55 }));
  // 핵
  blob(g, join(0.25, ell([-0.75, 0.35, 0.1], [0.62, 0.55, 0.2]), ell([-0.45, -0.3, 0.1], [0.52, 0.45, 0.2])), [-1.6, -0.9, -0.2], [0.3, 1.1, 0.4], 0.02, flesh(0x7a56a8));
  const rod = (x, y, z, a, s = 1) => { const q = grp(g, x, y, z); q.rotation.z = a; const m = mesh(q, new THREE.CapsuleGeometry(0.17 * s, 0.42 * s, 8, 20), flesh(0x72b044)); m.rotation.z = H; return q; };
  const bag = (x, y, r) => { torus(g, r, 0.05, matte(0x8f74bc), x, y, 0.12); ball(g, x, y, 0.04, r, r, 0.08, matte(0xe6dcf4)); };
  bag(0.75, 0.55, 0.45); rod(0.75, 0.55, 0.2, 0.7, 0.85);
  bag(0.65, -0.65, 0.4); N(6, i => ball(g, 0.65 + (seed(i) - 0.5) * 0.45, -0.65 + (seed(i + 8) - 0.5) * 0.45, 0.17, 0.08, 0.08, 0.08, flesh(0x86a860)));
  rod(2.55, 0.05, 0.05, 1.35, 1.05); rod(4.0, 1.25, 0, 0.5); rod(4.1, -0.9, 0, -0.9);
  N(30, i => ball(g, -0.2 + 1.9 * (seed(i + 3) - 0.5) * 1.6, 2.4 * (seed(i + 33) - 0.5), 0.09, 0.05, 0.05, 0.05, matte(0x9a7cc8)));
  return { pseudo: [2.6, 1.25, 0.1], germ: [2.55, 0.05, 0.25], phagosome: [0.75, 0.55, 0.3], digest: [0.65, -0.65, 0.3], nucleus: [-0.75, 0.35, 0.35] };
}

// ── 항체. 긴 사슬 2개와 짧은 사슬 2개, 팔 끝이 항원 결합 부위
export function antibody(p) {
  const g = grp(p);
  const heavy = flesh(0x3f74b8), light = flesh(0x8fbfe6), ag = flesh(0xe8803a);
  for (const s of [-1, 1]) {
    blob(g, chain([[s * 0.24, -2.3, 0, 0.23], [s * 0.26, -1.2, 0, 0.24], [s * 0.3, -0.2, 0, 0.23], [s * 0.95, 0.65, 0, 0.23], [s * 1.75, 1.6, 0, 0.23]], 0.05), [s < 0 ? -2.2 : -0.2, -2.7, -0.4], [s < 0 ? 0.2 : 2.2, 2.0, 0.4], 0.028, heavy);
    blob(g, chain([[s * 0.98, 0.14, 0.02, 0.2], [s * 1.62, 0.92, 0.02, 0.2], [s * 2.2, 1.62, 0.02, 0.19]], 0.05), [s < 0 ? -2.7 : 0.55, -0.2, -0.35], [s < 0 ? -0.55 : 2.7, 2.1, 0.35], 0.024, light);
    pipe(g, [[s * 1.05, 0.55, 0.2], [s * 1.12, 0.42, 0.2]], 0.04, matte(0xf3d25a), { n: 8 });
  }
  for (const y of [-0.55, -0.25]) pipe(g, [[-0.16, y, 0.16], [0.16, y, 0.16]], 0.04, matte(0xf3d25a), { n: 8 });
  // 결합 부위에 꼭 맞는 항원(오른쪽 팔 끝)
  const epi = grp(g, 2.48, 2.12, 0); epi.rotation.z = -0.75;
  blob(epi, join(0.04, ell([0, 0.34, 0], [0.55, 0.42, 0.32]), cap([0, 0.1, 0], [0, -0.3, 0], 0.2, 0.09)), [-0.7, -0.55, -0.45], [0.7, 0.85, 0.45], 0.02, ag);
  // 맞지 않는 모양의 항원(왼쪽 위에 떨어져 있음)
  blob(g, join(0.0, ell([-3.25, 2.65, 0], [0.42, 0.42, 0.28]), cap([-3.25, 2.65, 0], [-2.85, 2.25, 0], 0.14, 0.14), cap([-3.25, 2.65, 0], [-3.7, 2.3, 0], 0.14, 0.14)), [-4.2, 1.95, -0.4], [-2.55, 3.25, 0.4], 0.02, flesh(0x7aa84a));
  return { heavy: [0.3, -1.4, 0.25], light: [-1.75, 1.05, 0.22], site: [-2.0, 1.78, 0.2], siteR: [2.05, 1.85, 0.22], antigen: [2.75, 2.45, 0.3], other: [-3.25, 2.65, 0.3], hinge: [0, -0.4, 0.2] };
}

// ── 판정용 홈판: 위에서 비스듬히. 시료 네 줄 × 혈청 세 칸
export function plate(p) {
  const g = grp(p);
  box(g, 5.0, 0.36, 5.6, paint(0xf4f6f8), 0, 0.18, 0, 0.12);
  const serum = [0x3f8fd8, 0xf0c22e, 0xc9d8e2];
  const xs = [-1.45, 0, 1.45], zs = [-1.95, -0.65, 0.65, 1.95];
  zs.forEach((z, r) => xs.forEach((x, c) => {
    torus(g, 0.5, 0.06, matte(0xd5dbe2), x, 0.37, z).rotation.x = H;
    cyl(g, 0.48, 0.48, 0.02, matte(0xe6ebf0), x, 0.365, z, 40);
    ball(g, x - 0.1, 0.4, z - 0.05, 0.25, 0.07, 0.25, clear(serum[c], 0.85));
    if (r < 2) ball(g, x + 0.12, 0.42, z + 0.08, 0.2, 0.08, 0.2, clear(0xc23a3a, 0.9));
  }));
  const pick = (x, z, a) => { const q = grp(g, x, 0.55, z); q.rotation.y = a; const m = cyl(q, 0.035, 0.035, 1.9, matte(0xd9b77e), 0, 0, 0, 12); m.rotation.z = H; };
  pick(3.15, -0.6, 1.35); pick(3.45, 0.7, 1.8);
  const bottle = (x, z, col) => { const q = grp(g, x, 0, z); cyl(q, 0.34, 0.34, 0.85, paint(0xf4f4f0), 0, 0.43, 0, 32); cyl(q, 0.345, 0.345, 0.3, matte(col), 0, 0.42, 0, 32); cyl(q, 0.14, 0.2, 0.3, paint(col), 0, 1.0, 0, 24); cyl(q, 0.05, 0.1, 0.22, matte(0xe8e8e4), 0, 1.25, 0, 16); };
  bottle(-3.35, -1.7, 0x3f8fd8); bottle(-3.35, -0.55, 0xf0c22e); bottle(-3.35, 0.6, 0x8fa6b4);
  return { a: [-1.45, 0.45, -1.95], b: [0, 0.45, -1.95], rh: [1.45, 0.45, -1.95], pick: [3.2, 0.6, -0.6], bottle: [-3.35, 1.4, -1.7], row1: [-2.3, 0.4, -1.95] };
}
