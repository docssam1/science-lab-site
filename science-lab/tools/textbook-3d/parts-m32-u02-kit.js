// 「생식과 유전」 그림 한 장씩의 짜임: 분열 단계, 염색체, 생식세포와 난할.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball } from './parts-water.js';
import * as W from './parts-water.js';
import { N } from './parts-land.js';
import { blob, flesh } from './parts-s51-u04.js';
import * as G from './parts-m32-u02.js';
export * from './parts-m32-u02-lab.js';
export * from './parts-m32-u02-pea.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, hypot, sqrt, abs, max, min, sign } = Math;
const V = a => new THREE.Vector3(...a);
const { DAD: D, MOM: O, LONG: L, SHORT: S } = G;
const S0 = 0.94, Y = 0.2;
// 위에서 본 세포 위의 X 염색체와 가닥
const X = (p, c, k, x, z, rz = 0, s = S0) => G.xchrom(p, c, k, { x, z, y: Y, rz, s, flat: true });
const R = (p, c, k, x, z, rz = 0, s = S0, y = Y) => G.rodchrom(p, c, k, { x, z, y, rz, s, flat: true });
// 식물 세포에는 중심체(별 모양)가 없으므로 방추사만 양 끝으로 모은다.
const poles = (g, px, isPlant = false) => { if (!isPlant) for (const k of [-1, 1]) G.pole(g, k * px, 0); };
// 가운데 판의 염색체 차례(위→아래): 긴 초록, 짧은 주홍, 긴 주홍, 짧은 초록
const PLATE = [[D, L, -1.86], [O, S, -0.47], [O, L, 0.66], [D, S, 2.05]];
const POLE_Z = [-1.95, -0.66, 0.66, 1.9];

function looseSet(g, x, z, rx, rz, k = 1) {
  const list = [[D, 2.3 * k, 3], [O, 2.3 * k, 17], [D, 1.2 * k, 31], [O, 1.2 * k, 53]], at = [[-0.42, -0.36], [0.4, 0.34], [0.38, -0.44], [-0.4, 0.42]];
  list.forEach(([c, len, sd], i) => G.thread(g, c, x + at[i][0] * rx, z + at[i][1] * rz, rx * 0.52, rz * 0.46, len, sd + Math.round(x * 3), { y: 0.14, r: 0.062 }));
}

export function mitosis(p, kind, isPlant = false, pinching = false) {
  const cell = () => isPlant ? G.plant(p, 0, 0, 3.35, 2.95) : G.animal(p, 0, 0, kind === 'telo' ? 4.3 : 3.7, kind === 'telo' ? 2.75 : 3.05, kind === 'telo' ? { pinch: 0.3 } : pinching ? { pinch: 0.14 } : {});
  cell();
  const out = { membrane: [isPlant ? -3.45 : -3.6, 0.1, isPlant ? -1.6 : -1.0], cyto: [-2.4, 0.05, 1.9] };
  if (kind === 'inter') {
    G.nucleusFlat(p, 0, 0, 2.2, 1.95);
    [[D, 7.2, -0.6, -0.4, 4], [O, 7.2, 0.55, 0.45, 19], [D, 4.0, 0.6, -0.7, 33], [O, 4.0, -0.65, 0.65, 47]].forEach(([c, len, x, z, sd]) => G.thread(p, c, x, z, 1.05, 0.95, len, sd, { y: 0.16, r: 0.038 }));
    Object.assign(out, { nucleus: [2.2, 0.15, 0.2], nucleolus: [0.66, 0.2, -0.55], thread: [-0.8, 0.2, -0.5] });
  }
  if (kind === 'pro') {
    G.nucleusFlat(p, 0, 0, 2.5, 2.3, { broken: true });
    const at = [[D, L, -1.05, -0.8, 0.45], [O, L, 1.2, 0.5, -0.7], [O, S, 0.75, -1.25, 1.15], [D, S, -0.8, 1.2, -0.3]];
    for (const [c, k, x, z, rz] of at) X(p, c, k, x, z, rz);
    const px = isPlant ? 2.95 : 3.15; poles(p, px, isPlant);
    for (const k of [-1, 1]) for (const b of [-0.75, 0, 0.75]) G.fiber(p, [k * px, 0], [k * (px - 1.15), b], 0);
    Object.assign(out, { envelope: [2.5, 0.1, -0.3], chrom: [-1.05, 0.35, -0.8], pole: [px, 0.2, 0], spindle: [-2.5, 0.15, -0.4] });
  }
  if (kind === 'meta') {
    const px = isPlant ? 2.95 : 3.15;
    for (const [c, k, z] of PLATE) { X(p, c, k, 0, z); }
    for (const s of [-1, 1]) { if (!isPlant) G.pole(p, s * px, 0); for (const [, , z] of PLATE) G.fiber(p, [s * px, 0], [s * 0.2, z], z * 0.1); G.fiber(p, [s * px, 0], [-s * px, 0], s * 2.35); }
    Object.assign(out, { chrom: [0.4, 0.35, -2.2], centromere: [0, 0.4, 0.66], spindle: [-1.7, 0.15, -0.95], pole: [px, 0.2, 0], plate: [0, 0.1, 2.75] });
  }
  if (kind === 'ana') {
    const px = isPlant ? 2.95 : 3.2, cx = 1.85;
    PLATE.forEach(([c, k], i) => { for (const s of [-1, 1]) { G.vee(p, c, k, s * cx, POLE_Z[i], s); G.fiber(p, [s * px, 0], [s * (cx + 0.08), POLE_Z[i]], POLE_Z[i] * 0.06); } });
    poles(p, px, isPlant); G.fiber(p, [-px, 0], [px, 0], -2.45); G.fiber(p, [-px, 0], [px, 0], 2.45);
    Object.assign(out, { chromatidL: [-1.6, 0.3, -1.9], chromatidR: [1.6, 0.3, -1.9], spindle: [-2.5, 0.15, 0.5], pole: [px, 0.2, 0] });
  }
  if (kind === 'telo') {
    const cx = isPlant ? 1.75 : 2.15, rx = isPlant ? 1.3 : 1.45, rz = isPlant ? 1.8 : 1.75;
    for (const s of [-1, 1]) { G.nucleusFlat(p, s * cx, 0, rx, rz, { nucleolus: false }); looseSet(p, s * cx, 0, rx, rz); }
    if (isPlant) { G.cellPlate(p, 1.9); Object.assign(out, { plate: [0, 0.2, 0.9], wall: [0, 0.1, -3.1] }); }
    else Object.assign(out, { furrow: [0, 0.1, -1.95], furrow2: [0, 0.1, 1.95] });
    Object.assign(out, { nucleusL: [-cx, 0.2, -rz], nucleusR: [cx, 0.2, -rz] });
  }
  return out;
}
export function daughters(p) {
  for (const s of [-1, 1]) { G.animal(p, s * 2.6, 0, 2.3, 2.4); G.nucleusFlat(p, s * 2.6, 0, 1.6, 1.6, { nucleolus: false }); looseSet(p, s * 2.6, 0, 1.6, 1.6, 1.1); }
  return { left: [-2.6, 0.2, 0], right: [2.6, 0.2, 0] };
}

// 2가 염색체: 상동 염색체 두 개(X)가 나란히 붙은 것. spin = 바닥에서 돌린 각
function bivalent(p, x, z, kind, spin = 0, left = D, right = O) {
  const g = grp(p, x, 0, z); g.rotation.y = spin; const dx = (kind === L ? 0.44 : 0.38) * S0;
  X(g, left, kind, -dx, 0); X(g, right, kind, dx, 0); return g;
}
export function meiosis(p, kind) {
  G.animal(p, 0, 0, 3.7, 3.05); const px = 3.15;
  if (kind === 'pro1') {
    G.nucleusFlat(p, 0, 0, 2.55, 2.35, { broken: true });
    bivalent(p, -0.85, -0.55, L, 0.5); bivalent(p, 1.05, 0.8, S, -0.55, O, D);
    poles(p, px); for (const k of [-1, 1]) for (const b of [-0.75, 0, 0.75]) G.fiber(p, [k * px, 0], [k * (px - 1.1), b], 0);
    return { tetradL: [-0.85, 0.35, -0.55], tetradS: [1.05, 0.35, 0.8], envelope: [2.55, 0.1, -0.3], pole: [px, 0.2, 0] };
  }
  if (kind === 'meta1') {
    bivalent(p, 0, -1.15, L); bivalent(p, 0, 1.3, S, 0, O, D);
    for (const s of [-1, 1]) { G.pole(p, s * px, 0); G.fiber(p, [s * px, 0], [s * 0.66, -1.15], -0.12); G.fiber(p, [s * px, 0], [s * 0.56, 1.3], 0.12); G.fiber(p, [s * px, 0], [-s * px, 0], s * 2.4); }
    return { tetradL: [0, 0.4, -1.9], tetradS: [0, 0.4, 1.9], spindle: [-2, 0.15, -0.6], pole: [px, 0.2, 0] };
  }
  const cx = 1.8;
  X(p, D, L, -cx, -1.05); X(p, O, S, -cx, 1.2); X(p, O, L, cx, -1.05); X(p, D, S, cx, 1.2);
  for (const s of [-1, 1]) { G.pole(p, s * px, 0); G.fiber(p, [s * px, 0], [s * (cx + 0.18), -1.05], -0.1); G.fiber(p, [s * px, 0], [s * (cx + 0.18), 1.2], 0.1); G.fiber(p, [s * px, 0], [-s * px, 0], s * 2.45); }
  return { leftLong: [-cx, 0.35, -1.05], leftShort: [-cx, 0.35, 1.2], rightLong: [cx, 0.35, -1.05], rightShort: [cx, 0.35, 1.2], pole: [px, 0.2, 0] };
}
// 감수 1분열이 끝난 두 세포(위 = 긴 초록 + 짧은 주홍, 아래 = 긴 주홍 + 짧은 초록)
const PAIR = [[D, O], [O, D]];
function meiCell(p, z, kind, [cl, cs], { x = 0 } = {}) {
  const g = grp(p, x, 0, z); G.animal(g, 0, 0, 2.7, 2.2);
  if (kind === 'telo1') { X(g, cl, L, -0.6, -0.1, 0.18); X(g, cs, S, 0.75, 0.12, -0.3); }
  if (kind === 'meta2') { for (const s of [-1, 1]) { G.pole(g, s * 2.15, 0); G.fiber(g, [s * 2.15, 0], [s * 0.2, -0.75], -0.08); G.fiber(g, [s * 2.15, 0], [s * 0.2, 0.9], 0.08); } X(g, cl, L, 0, -0.75); X(g, cs, S, 0, 0.92); }
  if (kind === 'ana2') for (const s of [-1, 1]) { G.pole(g, s * 2.2, 0); G.vee(g, cl, L, s * 1.15, -0.65, s); G.vee(g, cs, S, s * 1.15, 0.85, s); G.fiber(g, [s * 2.2, 0], [s * 1.22, -0.65], -0.05); G.fiber(g, [s * 2.2, 0], [s * 1.22, 0.85], 0.05); }
  return g;
}
export function meiosisTwo(p, kind) {
  meiCell(p, -2.45, kind, PAIR[0]); meiCell(p, 2.45, kind, PAIR[1]);
  return { top: [0, 0.2, -2.45], bottom: [0, 0.2, 2.45], topEdge: [-2.7, 0.1, -2.45], bottomEdge: [-2.7, 0.1, 2.45] };
}
export function meiosisOne(p, kind) { meiCell(p, 0, kind, PAIR[0]); return { long: [0, 0.3, -0.75], short: [0, 0.3, 0.9] }; }
function gamete(g, x, z, list, r = 1.6) {
  G.animal(g, x, z, r, r, { wob: 0.01 }); G.nucleusFlat(g, x, z, r * 0.74, r * 0.74, { nucleolus: false });
  const [a, b] = list; R(g, a[0], a[1], x - 0.36, z, 0.12, S0, 0.22); R(g, b[0], b[1], x + 0.4, z, -0.12, S0, 0.22);
}
export function gametes(p) {
  const at = [[-1.75, -1.75], [1.75, -1.75], [-1.75, 1.75], [1.75, 1.75]];
  at.forEach(([x, z], i) => { const [cl, cs] = PAIR[i < 2 ? 0 : 1]; gamete(p, x, z, [[cl, L], [cs, S]]); });
  return { c1: [-1.75, 0.2, -1.75], c2: [1.75, 0.2, -1.75], c3: [-1.75, 0.2, 1.75], c4: [1.75, 0.2, 1.75] };
}
export function fiveGametes(p) {
  G.animal(p, 0, -2.4, 2.0, 1.85, { wob: 0.01 }); X(p, D, L, -0.55, -2.4, 0.1); X(p, O, S, 0.65, -2.35, -0.15);
  const x = i => -6.9 + i * 3.45, z = 2.2, out = { parent: [0, 0.2, -2.4] };
  gamete(p, x(0), z, [[D, L], [O, L]]);
  G.animal(p, x(1), z, 1.6, 1.6, { wob: 0.01 }); G.nucleusFlat(p, x(1), z, 1.3, 1.25, { nucleolus: false }); X(p, D, L, x(1) - 0.45, z, 0.1, 0.88); X(p, O, S, x(1) + 0.55, z + 0.05, -0.15, 0.88);
  gamete(p, x(2), z, [[D, L], [O, S]]); gamete(p, x(3), z, [[O, L], [O, S]]); gamete(p, x(4), z, [[D, L], [D, S]]);
  for (let i = 0; i < 5; i++) out['g' + (i + 1)] = [x(i), 0.2, z];
  return out;
}

// ── 염색체 확대
export function chromX(p) {
  G.xchrom(p, D, L, { s: 3.6, y: 0.6 });
  return { left: [-1.75, 2.1, 0.5], right: [1.75, 2.1, 0.5], centromere: [0, 0.6, 1.0], lower: [1.6, -2.0, 0.5] };
}
const wavy = (x, y0, y1, a, sd) => N(34, i => { const t = i / 33; return [x + a * sin(t * 13 + sd) * (0.55 + 0.45 * sin(t * 5 + sd * 2)) + 0.14 * sin(t * 29 + sd), y0 + (y1 - y0) * t + 0.1 * sin(t * 21 + sd), 0.18 * cos(t * 17 + sd)]; });
export function chromForm(p) {
  const m = flesh(D, { roughness: 0.4 });
  G.sweep(p, wavy(-4.2, 2.6, -2.6, 0.62, 1), () => 0.09, m, { n: 300, m: 14 });
  const w = wavy(0, 2.4, -2.4, 0.42, 4), c = x => w.map(([a, b, z], i) => { const e = Math.min(1, abs(i - 16) / 9); return [a + x * (0.08 + 0.34 * e), b, z]; });
  for (const s of [-1, 1]) G.sweep(p, c(s), () => 0.09, m, { n: 300, m: 14 });
  ball(p, w[16][0], w[16][1], w[16][2], 0.2, 0.15, 0.17, flesh(0x103a27));
  G.xchrom(p, D, L, { x: 4.2, y: 0.3, s: 2.6 });
  return { one: [-4.2, -2.7, 0], two: [0, -2.5, 0], three: [4.2, -2.5, 0], twoCen: w[16] };
}
export function chromDna(p) {
  G.xchrom(p, D, L, { x: -4.6, y: 0.45, s: 2.7 });
  const x0 = -3.55, y0 = -1.55, coil = N(150, i => { const t = i / 149, x = x0 + 3.1 * t, r = 0.34 * Math.min(1, t * 5) * (1 - 0.3 * G_ss(0.8, 1, t)), a = t * T2 * 7.5; return [x + 0.12 * cos(a) - 0.12, y0 + (0.1 - y0) * G_ss(0.05, 0.85, t) + r * sin(a), r * cos(a)]; });
  coil.push([-0.28, 0.34, 0.14], [-0.08, 0.55, 0.02], [0.1, 0.6, 0]);
  G.sweep(p, coil, t => 0.12 - 0.05 * G_ss(0.5, 1, t), flesh(D, { roughness: 0.4 }), { n: 700, m: 12, up: [0, 0, 1] });
  G.helix(p, 0.05, 6.4, 0, { R: 0.6, pitch: 2.15, genes: [[1.35, 2.35], [4.0, 5.3]] });
  return { chromosome: [-4.6, 2.0, 0.4], thread: [-2.3, -0.3, 0.3], dna: [3.15, 0.65, 0], gene1: [1.85, -0.65, 0], gene2: [4.65, -0.65, 0], gene1top: [1.85, 0.65, 0], gene2top: [4.65, 0.65, 0] };
}
const G_ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function chromSet(p) {
  const at = [[D, L, -3.3, 0.5, 0.35, 'longDad'], [O, S, -1.05, -0.65, -0.55, 'shortMom'], [O, L, 1.25, 0.25, -0.2, 'longMom'], [D, S, 3.35, -0.35, 0.8, 'shortDad']], out = {};
  for (const [c, k, x, y, rz, name] of at) { G.rodchrom(p, c, k, { x, y, rz, s: 2.6 }); out[name] = [x, y, 0.3]; }
  return out;
}
// 상동 염색체 두 쌍(복제 전). 띠 = 같은 자리의 유전자
export function homolog(p, bands) {
  const s = 3, list = [[D, L, -3.4, 'longDad'], [O, L, -1.75, 'longMom'], [D, S, 1.75, 'shortDad'], [O, S, 3.4, 'shortMom']], out = {}, yTop = 2.4;
  for (const [c, k, x, name] of list) {
    const up = k.L * k.c * s, y = yTop - up;
    G.rodchrom(p, c, k, { x, y, s, bend: 0.02, bands: bands && k === L ? [[0.18, 0xf2c73c], [0.72, 0xf4efe2]] : null });
    out[name] = [x, y, 0.5]; out[name + 'Top'] = [x, yTop, 0]; out[name + 'Bottom'] = [x, yTop - k.L * s, 0];
    for (const [tag, f] of [['A', 1 / 8], ['B', 0.18], ['C', 1 / 3], ['D', 0.72], ['E', 0.75]]) out[name + tag] = [x, yTop - k.L * s * f, 0.5];
  }
  return out;
}
export function cell2n(p) {
  G.animal(p, 0, 0, 3.6, 3.2, { wob: 0.01 }); G.nucleusFlat(p, 0, 0, 2.7, 2.4, { nucleolus: false });
  const at = [[D, L, -1.45, -0.1, 'longDad'], [O, L, -0.6, -0.1, 'longMom'], [D, S, 0.75, 0.1, 'shortDad'], [O, S, 1.6, 0.1, 'shortMom']], out = {};
  for (const [c, k, x, z, name] of at) { R(p, c, k, x, z, 0, 1.3, 0.3); out[name] = [x, 0.3, z]; }
  return out;
}

// ── 정자와 난자
export function spermEgg(p) {
  const ex = -2.4, Rg = 2.45, rc = 2.12;
  const cut = (x, y, z) => max(hypot(x - ex, y, z) - rc, z - 0.1);
  blob(p, cut, [ex - 2.2, -2.2, -2.2], [ex + 2.2, 2.2, 0.15], 0.045, flesh(0xf4cf94, { roughness: 0.5 }));
  for (let i = 0; i < 230; i++) { const a = i * 2.39996, k = sqrt((i + 0.5) / 230) * (rc - 0.17), x = ex + k * cos(a), y = k * sin(a); if (hypot(x - ex + 0.45, y - 0.4) < 0.85) continue; const r = 0.035 + 0.05 * seed(i + 3); ball(p, x, y, 0.1, r, r, r * 0.55, flesh(seed(i) > 0.5 ? 0xe9b765 : 0xfbe2b4)); }
  ball(p, ex - 0.45, 0.4, 0.1, 0.68, 0.68, 0.3, flesh(0x8d63b0)); ball(p, ex - 0.28, 0.52, 0.38, 0.19, 0.19, 0.1, flesh(0x55357f));
  torus(p, rc, 0.055, flesh(0xd9799a), ex, 0, 0.1);
  const shell = ball(p, ex, 0, 0, Rg, Rg, Rg * 0.6, new THREE.MeshPhysicalMaterial({ color: 0xe9c9d6, roughness: 0.2, transparent: true, opacity: 0.3, depthWrite: false })); shell.userData.noShadow = true;
  torus(p, Rg, 0.04, flesh(0xc79bb0), ex, 0, 0);
  const hx = 2.55, hy = 0.35, a = 0.45, along = d => [hx + d * cos(a), hy - d * sin(a)];
  const h = grp(p, hx, hy, 0); h.rotation.z = -a;
  const head = N(12, i => [-0.34 + 0.68 * i / 11, 0, 0]);
  G.sweep(h, head, t => [0.2 * Math.pow(Math.max(0.001, sin(PI * (0.03 + 0.94 * t))), 0.55), 0.17 * Math.pow(Math.max(0.001, sin(PI * (0.03 + 0.94 * t))), 0.55)], flesh(0xffffff, { vertexColors: true }), { color: t => t < 0.34 ? 0x5a9a6c : 0x86b88a, n: 60 });
  G.sweep(h, [[0.27, 0, 0], [0.52, 0, 0], [0.77, 0, 0]], () => 0.09, flesh(0xd8a24a), { n: 30 });
  G.sweep(h, N(50, i => { const t = i / 49; return [0.72 + 2.0 * t, 0.2 * sin(t * 9) * Math.min(1, t * 2.4), 0]; }), t => 0.055 * (1 - 0.75 * t) + 0.006, flesh(0x86b88a), { n: 180, m: 12 });
  const tip = along(2.72), mid = along(0.52), tail = along(1.8);
  return { egg: [ex, -Rg, 0], eggTop: [ex, Rg, 0], eggNucleus: [ex - 0.45, 0.4, 0.4], cytoplasm: [ex + 0.9, -0.9, 0.2], shell: [ex + Rg * 0.72, Rg * 0.7, 0], sperm: [hx, hy - 0.55, 0], head: [hx, hy + 0.2, 0], middle: [mid[0], mid[1], 0.1], tail: [tail[0], tail[1], 0], tip: [tip[0], tip[1], 0] };
}

// ── 난할: 바깥 막은 그대로, 세포만 작아진다
function packed(n) {
  if (n === 1) return [[[0, 0, 0]], 1.74];
  if (n === 2) return [[[-0.68, 0, 0], [0.68, 0, 0]], 1.3];
  if (n === 4) return [[[-0.72, 0.68, 0.2], [0.68, 0.72, -0.2], [-0.68, -0.72, -0.2], [0.72, -0.68, 0.2]], 1.06];
  if (n === 8) { const q = new THREE.Euler(0.42, 0.55, 0.05); return [N(8, i => V([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]).multiplyScalar(0.62).applyEuler(q).toArray()), 0.83]; }
  const list = N(12, i => { const y = 1 - 2 * (i + 0.5) / 12, r = sqrt(1 - y * y), a = i * 2.39996 + 0.4; return [1.17 * r * cos(a), 1.17 * y, 1.17 * r * sin(a)]; });
  list.push([-0.36, 0.3, 0.36], [0.42, -0.1, 0.3], [-0.1, -0.42, -0.3], [0.05, 0.4, -0.36]); return [list, 0.68];
}
export function cells(p, n, mat, { R0 = 1.84, bump = 0, gap = 0.016 } = {}) {
  const [list, r] = packed(n);
  list.forEach((c, i) => {
    const planes = list.filter((o, j) => j !== i && hypot(o[0] - c[0], o[1] - c[1], o[2] - c[2]) < 2.2 * r).map(o => { const d = [o[0] - c[0], o[1] - c[1], o[2] - c[2]], l = hypot(...d); return [d[0] / l, d[1] / l, d[2] / l, l / 2]; });
    const k = 0.09 + 0.0 * n, smax = (a, b) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * 0.25; };
    const f = (x, y, z) => { let d = hypot(x - c[0], y - c[1], z - c[2]) - r; d = smax(d, hypot(x, y, z) - R0); for (const [a, b, cz, h] of planes) d = smax(d, (x - c[0]) * a + (y - c[1]) * b + (z - c[2]) * cz - h + gap); if (bump) d += bump * sin(x * 7 + y * 3) * sin(y * 8 - z * 5) * sin(z * 7 + x * 4); return d; };
    blob(p, f, c.map(v => v - r - 0.05), c.map(v => v + r + 0.05), Math.min(0.036, r / 24), mat);
  });
  return list;
}
export function cleave(p, n) {
  const list = cells(p, n, flesh(0xf3bfa4, { roughness: 0.45 }));
  if (n === 1) ball(p, 0.2, 0.15, 1.66, 0.42, 0.42, 0.14, flesh(0xc07a9a));
  const film = ball(p, 0, 0, 0, 2.18, 2.18, 2.18, new THREE.MeshPhysicalMaterial({ color: 0xc9dfe0, roughness: 0.12, transparent: true, opacity: 0.17, depthWrite: false, clearcoat: 1 })); film.userData.noShadow = true; film.renderOrder = 5;
  for (const [r, t, c] of [[2.18, 0.04, 0x9db8b6], [2.04, 0.012, 0xbcd0ce]]) torus(p, r, t, flesh(c), 0, 0, 0).userData.noShadow = true;
  return { cell: [list[0][0], list[0][1], 1.2], film: [1.55, 1.53, 0], top: [0, 2.18, 0], bottom: [0, -2.18, 0] };
}
// 저울에 올린 고무찰흙 한 덩어리(랩)
export function clayScale(p) {
  W.scale(p, 0, 0);
  const g = grp(p, 0, 0.77 + 2.12 * 0.62, -0.05); g.scale.setScalar(0.62);
  cells(g, 1, matte(0xd4874f, { roughness: 0.82 }), { bump: 0.012, gap: 0.03 });
  const wrap = ball(g, 0, 0, 0, 2.12, 2.12, 2.12, new THREE.MeshPhysicalMaterial({ color: 0xeaf6f8, roughness: 0.04, transparent: true, opacity: 0.13, depthWrite: false, clearcoat: 1 })); wrap.userData.noShadow = true; wrap.renderOrder = 5;
  return { clay: [0, 2.1, 1.1], plate: [1.4, 0.77, 0.6] };
}
// 고무찰흙 모형: 랩으로 싼 덩어리(n = 1 · 2 · 4 · 8)
export function clayOne(p, n) {
  const g = grp(p, 0, 2.18, 0);
  cells(g, n, matte(0xd4874f, { roughness: 0.82 }), { bump: 0.012, gap: 0.03 });
  const wrap = ball(g, 0, 0, 0, 2.12, 2.12, 2.12, new THREE.MeshPhysicalMaterial({ color: 0xeaf6f8, roughness: 0.04, transparent: true, opacity: 0.13, depthWrite: false, clearcoat: 1 })); wrap.userData.noShadow = true; wrap.renderOrder = 5;
  const film = glass(0xeef8fb, 0.55);
  for (let k = 0; k < 7; k++) { const a = k * 0.9 - 2.4, m = tube(g, N(9, j => { const u = -1.2 + 2.2 * j / 8, rr = 2.13 + 0.015 * sin(j * 3 + k); return [rr * cos(u) * sin(a + 0.12 * sin(j * 1.7 + k)), rr * sin(u), rr * cos(u) * cos(a + 0.12 * sin(j * 1.7 + k))]; }), 0.008 + 0.004 * (k % 3), film); m.userData.noShadow = true; }
  lathe(g, [[0.34, 2.06], [0.14, 2.2], [0.09, 2.34], [0.16, 2.5], [0.34, 2.66], [0.3, 2.68], [0.02, 2.42]], new THREE.MeshPhysicalMaterial({ color: 0xdcedf0, roughness: 0.05, transparent: true, opacity: 0.42, side: THREE.DoubleSide, clearcoat: 1 }), 0, 0, 0, 14).userData.noShadow = true;
  return { lump: [0, 2.18, 2.1] };
}
