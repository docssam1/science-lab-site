// 4-2 2단원 「생물과 환경」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import { seed, ball, drop } from './parts-water.js';
import { car, bike, lerpC } from './parts-s42-u04.js';
import * as B from './parts-s42-u02.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const { land, tree, reeds, boulder, pebble, house, child, fbm, noise, ss, mix, cl, L, N } = A;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.5, turn: -0.3, px: 190, view: [12, 9], look: [0, 0.6, 0], ground: 0.2, ...o, build });
const grassCol = (x, z) => lerpC(0x8db35a, 0x5f8f42, 0.5 + fbm(x * 1.7, z * 1.7) * 2);
const sun = (p, x, y, z, r = 0.42) => { const m = ball(p, x, y, z, r, r, r, new THREE.MeshBasicMaterial({ color: 0xf6b52e })); m.userData.noShadow = true; N(10, i => { const a = i * PI / 5, l = line(p, [x + cos(a) * r * 1.3, y + sin(a) * r * 1.3, z], [x + cos(a) * r * 1.8, y + sin(a) * r * 1.8, z], new THREE.MeshBasicMaterial({ color: 0xf6b52e }), 0.035); l.userData.noShadow = true; }); };
const tufts = (p, h, n, w, d, ok, s = 0.6) => N(n, i => { const x = (seed(i + 0.7) - 0.5) * w, z = (seed(i + 9.3) - 0.5) * d; if (ok(x, z)) reeds(p, x, h(x, z), z, s, 0x5c8f3a); });
const soilLayers = [0x9b6a40, 0x835330, 0xb98553, 0x6e4a32];

// ── 숲 생태계 단면
const forest = p => {
  const pond = (x, z) => ((x - 2.3) / 1.6) ** 2 + ((z - 1.35) / 1.15) ** 2;
  const h = (x, z) => 0.2 + 0.75 * ss(0.6, -3.4, z) + 0.12 * fbm(x, z) - 0.42 * ss(1.5, 0.45, pond(x, z));
  land(p, { w: 9, d: 5.4, n: 190, h, base: -1.35, layers: soilLayers, water: (x, z) => pond(x, z) < 1.35 ? 0.04 : -9, color: (x, z, y) => y < 0.08 ? 0xc3a371 : grassCol(x, z) });
  [[-3.9, -1.7, 1.9, 0], [-2.7, -2.2, 2.2, 1], [-1.4, -1.9, 1.7, 0], [0.1, -2.3, 2.0, 1], [1.4, -2.0, 1.7, 0], [2.9, -2.2, 2.2, 1], [3.9, -1.3, 1.6, 0], [-3.7, -0.2, 1.7, 0]].forEach(([x, z, s, k]) => tree(p, x, h(x, z) - 0.04, z, s, k));
  B.deer(p, -0.9, h(-0.9, -0.1), -0.1, 1.15, { turn: 0.15 }); B.log(p, -2.9, h(-2.9, 1.5) - 0.02, 1.5, 1.6, 0.2, { turn: 0.2 });
  [[-3.3, 1.9], [-2.85, 1.98], [-2.45, 1.86]].forEach(([x, z], i) => B.mushroom(p, x, h(x, z), z, 0.95 + 0.15 * (i === 1)));
  boulder(p, 0.5, h(0.5, 1.6) + 0.18, 1.6, 0.45, 0x9a948b); boulder(p, 1.05, h(1.05, 2.1) + 0.08, 2.1, 0.2, 0x8a847b);
  tufts(p, h, 90, 8.6, 5, (x, z) => pond(x, z) > 1.45 && !(Math.abs(x + 2.8) < 1.1 && z > 1)); B.fish(p, 2.3, 0.07, 1.45, 0.75, { turn: 0.3, color: 0x6f7f66 });
  box(p, 1.9, 0.72, 0.05, matte(0x9b6a40), -0.7, -0.55, 2.72, 0.2); B.worm(p, -0.7, -0.55, 2.76, 1.25);
  sun(p, -3.7, 3.35, -1.2);
  return { tree: [1.4, h(1.4, -2) + 1.35, -2], deer: [-0.95, h(-0.9, -0.1) + 1.0, 0.1], mushroom: [-2.85, h(-2.85, 2) + 0.4, 1.98], water: [2.9, 0.06, 1.3], soil: [1.9, -0.75, 2.72], rock: [0.5, h(0.5, 1.6) + 0.5, 1.75], worm: [-0.45, -0.52, 2.85], sun: [-3.7, 3.35, -1.2] };
};
// ── 바다 생태계
const waterBox = (p, w, d, h, c = 0x58b6dc, o = 0.2) => { const m = box(p, w, h, d, glass(c, o), 0, h / 2, 0, 0.02); m.userData.noShadow = true; };
const sea = p => {
  const h = (x, z) => 0.35 + 0.22 * fbm(x * 1.3, z * 1.3) + 0.28 * ss(2, 4, x);
  land(p, { w: 8, d: 3.6, n: 160, h, base: -0.5, layers: [0xcfa86c, 0xbb9259], color: (x, z) => lerpC(0xead5a4, 0xd0b47c, 0.5 + fbm(x * 3, z * 3) * 2) });
  B.kelp(p, -3.1, h(-3.1, -0.5), -0.5, 2.1); B.kelp(p, -2.3, h(-2.3, 0.6), 0.6, 1.5, { ph: 1 }); B.kelp(p, 2.9, h(2.9, -0.7), -0.7, 1.8, { ph: 2 }); B.kelp(p, 0.7, h(0.7, -1.2), -1.2, 1.2, { ph: 3 });
  B.fish(p, -0.7, 2.05, 0.2, 1.3, { color: 0x6d8ea3, belly: 0xe8eef0 }); B.fish(p, 1.3, 1.55, 0.7, 0.95, { turn: PI - 0.2, color: 0x7d93a0, belly: 0xe8eef0 }); B.fish(p, 0.9, 2.45, -0.5, 0.8, { turn: 0.2, color: 0xc7883a });
  B.starfish(p, -0.6, h(-0.6, 1.2) + 0.09, 1.2, 1.35, { tilt: 0.25 }); boulder(p, 1.9, h(1.9, 0.9) + 0.2, 0.9, 0.42, 0x77706a); boulder(p, 3.3, h(3.3, 0.5) + 0.12, 0.5, 0.25, 0x8a847b);
  N(8, i => pebble(p, -3.5 + i * 0.95, h(-3.5 + i * 0.95, 1.5) + 0.02, 1.45 + 0.2 * sin(i), 0.07, 0xc9bda5));
  waterBox(p, 8, 3.6, 3.15); sun(p, 3.3, 4.05, -1);
  return { kelp: [-3.1, 1.75, -0.45], fish: [-0.7, 2.1, 0.3], star: [-0.6, h(-0.6, 1.2) + 0.15, 1.25], sand: [2.6, h(2.6, 1.5), 1.55], water: [-1.7, 2.9, 1.8], sun: [3.3, 4.05, -1] };
};
// ── 연못(강) 생태계
const pondScene = p => {
  const inPond = (x, z) => ((x - 0.3) / 3.2) ** 2 + (z / 1.9) ** 2;
  const h = (x, z) => 1.45 - 1.15 * ss(1.35, 0.55, inPond(x, z)) + 0.06 * fbm(x * 2, z * 2);
  const front = (x, z) => z > 1.45;
  const hh = (x, z) => front(x, z) ? Math.min(h(x, z), 0.3 + 0.04 * fbm(x * 4, z * 4)) : h(x, z);
  land(p, { w: 8.6, d: 4.4, n: 200, h: hh, base: -0.6, layers: soilLayers, water: (x, z) => z <= 1.45 && inPond(x, z) < 1.3 ? 1.18 : -9, color: (x, z, y) => y < 1.1 ? lerpC(0xb99d70, 0x97805c, 0.5 + fbm(x * 5, z * 5) * 2) : grassCol(x, z) });
  const w = box(p, 6.2, 1.0, 1.9 + 1.55, glass(0x58b6dc, 0.22), 0.3, 0.76, 0.47, 0.02); w.userData.noShadow = true; box(p, 6.2, 0.03, 0.03, paint(0xc9ecf8), 0.3, 1.26, 2.19, 0.01);
  B.weed(p, -1.7, hh(-1.7, 1.75), 1.75, 0.9); B.weed(p, 2.3, hh(2.3, 1.8), 1.8, 0.75); B.weed(p, -0.8, 0.3, 0.4, 0.8);
  B.fish(p, -0.4, 0.82, 1.9, 1.15, { color: 0xb59a52 }); B.fish(p, 1.25, 0.6, 1.95, 0.8, { turn: PI, color: 0xb59a52 });
  N(34, i => pebble(p, -2.6 + seed(i) * 5.8, 0.33, 1.6 + seed(i + 4) * 0.5, 0.06 + 0.05 * seed(i + 9), [0xc9bda5, 0x9a948b, 0xb5a48a][i % 3]));
  B.leaf(p, 0.45, 0.4, 2.0, 0.85, 0x7d5a32, 0.4, 0.5); B.leaf(p, 0.75, 0.38, 1.85, 0.7, 0x8c6a3a, -0.6, 0.4); N(16, i => ball(p, 0.3 + seed(i) * 0.55, 0.43 + seed(i + 2) * 0.05, 2.02 + 0.08 * seed(i + 5), 0.035, 0.035, 0.035, matte(0xf4f2ea)));
  B.wader(p, 1.9, 0.45, -0.35, 1.25, { kind: 'heron', turn: PI + 0.25 });
  [[-3.5, -1.5], [-2.6, -1.9], [3.6, -1.4], [-3.8, 0.2]].forEach(([x, z], i) => tree(p, x, h(x, z) - 0.04, z, 1.6 - i * 0.1, i % 2));
  N(26, i => { const a = i * 0.245 + 2.9, x = 0.3 + cos(a) * 3.25, z = sin(a) * 1.9; if (z < 1.2) reeds(p, x, h(x, z) - 0.05, z, 1.5); });
  tufts(p, h, 50, 8.2, 4, (x, z) => inPond(x, z) > 1.5 && z < 1.2); sun(p, -2.7, 3.7, -1);
  return { fish: [-0.4, 0.9, 2.0], water: [-2.3, 1.2, 2.2], weed: [-1.7, 0.9, 1.8], gravel: [2.8, 0.35, 1.9], mold: [0.6, 0.48, 2.05], heron: [2.0, 2.2, -0.35], sun: [-2.7, 3.7, -1] };
};
// ── 화단
const garden = p => {
  const h = (x, z) => 0.3 + 0.08 * fbm(x * 3, z * 3);
  land(p, { w: 5.4, d: 3, n: 120, h, base: -0.45, layers: soilLayers, color: (x, z) => lerpC(0x8c6038, 0x6f4a2c, 0.5 + fbm(x * 5, z * 5) * 2) });
  for (let i = -5; i <= 5; i++) for (const k of [-1, 1]) box(p, 0.44, 0.32, 0.22, matte(i % 2 ? 0xb4664a : 0xc0775a), i * 0.48, 0.42, k * 1.55, 0.04);
  const clover = (x, z, s) => { line(p, [x, 0.3, z], [x, 0.3 + 0.3 * s, z], matte(0x5c8f3a), 0.012); N(3, i => { const a = i * 2 * PI / 3 + x, l = ball(p, x + cos(a) * 0.09 * s, 0.3 + 0.3 * s, z + sin(a) * 0.09 * s, 0.11 * s, 0.022, 0.085 * s, matte(0x5f9c43)); l.rotation.y = -a; }); };
  N(80, i => clover(-2.3 + seed(i) * 3, -1 + seed(i + 3) * 2, 0.8 + 0.5 * seed(i + 7)));
  N(9, i => { const x = -2.2 + seed(i + 30) * 2.8, z = -0.9 + seed(i + 40) * 1.7; line(p, [x, 0.3, z], [x, 0.86, z], matte(0x5c8f3a), 0.016); N(16, k => ball(p, x + 0.07 * cos(k * 2.4), 0.9 + 0.05 * sin(k * 1.7), z + 0.07 * sin(k * 2.4), 0.045, 0.05, 0.045, matte(0xf7f5ea))); });
  B.worm(p, 1.6, 0.36, 0.7, 1.25, { flat: true, turn: -0.3 });
  const ant = (x, z) => { const m = matte(0x2a2220); N(3, i => ball(p, x + i * 0.11, 0.44, z, i === 1 ? 0.045 : 0.065, 0.045, 0.045, m)); N(6, i => line(p, [x + 0.11, 0.43, z], [x + 0.04 + (i % 3) * 0.08, 0.34, z + (i < 3 ? 0.14 : -0.14)], m, 0.009)); };
  ant(1.2, -0.4); ant(1.65, -0.1); ant(2.1, -0.5);
  return { clover: [-1.6, 0.8, 0.4], worm: [1.7, 0.45, 0.75], ant: [1.75, 0.5, -0.1] };
};
// ── 낙엽 분해
const litter = p => {
  const h = (x, z) => 0.3 + 0.1 * fbm(x * 2, z * 2);
  land(p, { w: 5.6, d: 3.2, n: 130, h, base: -0.55, layers: soilLayers, color: (x, z) => lerpC(0x6f4a2c, 0x513620, 0.5 + fbm(x * 4, z * 4) * 2) });
  N(170, i => { const x = (seed(i + 1) - 0.5) * 5.2, z = (seed(i + 21) - 0.5) * 2.9; B.leaf(p, x, h(x, z) + 0.02 + 0.09 * seed(i + 5), z, 0.75 + 0.4 * seed(i), [0xc08436, 0x9b5f2c, 0xd2a04a, 0x7d4f2a, 0xa8702f][i % 5], seed(i + 8) * 6, (seed(i + 3) - 0.5) * 0.3); });
  B.log(p, -0.5, 0.36, -0.45, 2.6, 0.3, { turn: 0.18 });
  [[-1.5, 0.05, 1.2], [-1.05, -0.02, 1.45], [-0.65, -0.1, 1.1], [1.25, 0.5, 1.3], [1.6, 0.68, 1.0], [1.05, 0.8, 0.85]].forEach(([x, z, s]) => B.mushroom(p, x, h(x, z) + 0.03, z, s));
  N(70, i => ball(p, -1.7 + seed(i) * 2.3 , 0.66 + 0.26 * sin(seed(i + 9) * 2.6), -0.2 + 0.08 * seed(i + 2) - (-1.7 + seed(i) * 2.3) * 0.18 - 0.27, 0.03, 0.03, 0.03, matte(0xf3f1e8)));
  return { mushroom: [1.25, 1.0, 0.5], leaf: [0.1, 0.5, 1.2], mold: [-0.9, 0.95, -0.05] };
};
// ── 먹이 관계 모형 판
const boardScene = p => {
  box(p, 8.6, 5.4, 0.22, matte(0xc99a63), 0, 2.8, -0.12, 0.08); box(p, 8.2, 5.0, 0.05, matte(0xead7b4), 0, 2.8, 0.02, 0.03);
  for (const x of [-3.4, 3.4]) { const l = box(p, 0.24, 0.5, 0.9, matte(0xa9774a), x, 0.25, -0.1, 0.05); }
  const at = {}; [['rice', -3.0, 1.45], ['foxtail', -3.0, 3.6], ['hopper', -0.8, 1.45], ['sparrow', -0.6, 3.9], ['frog', 1.5, 1.6], ['snake', 3.2, 3.0], ['kestrel', 1.6, 4.35]].forEach(([k, x, y]) => { box(p, 1.45, 1.2, 0.05, matte(0xffffff), x, y, 0.08, 0.03); at[k] = [x, y, 0.12]; at[k + '_tl'] = [x - 0.66, y + 0.54, 0.12]; at[k + '_br'] = [x + 0.66, y - 0.54, 0.12]; });
  return at;
};
// ── 환경 오염
const air = p => {
  const h = () => 0.2; land(p, { w: 6.4, d: 3.6, n: 90, h, base: -0.45, color: (x, z) => z > 0.45 ? 0x6d7278 : grassCol(x, z) });
  N(8, i => box(p, 0.42, 0.012, 0.07, matte(0xf5f1e6), -2.8 + i * 0.8, 0.21, 1.15, 0.005));
  B.factory(p, -1.35, 0.2, -0.75, 1.15); house(p, 1.55, 0.2, -0.85, 0.9, { turn: -0.2 });
  car(p, -1.2, 0.2, 1.15, 0.62, { color: 0x3d7a5c }); car(p, 1.5, 0.2, 1.15, 0.62, { color: 0xc8883a });
  B.puffs(p, -2.35, 0.55, 1.15, 4, 0.14, 0x6f6a68, { dx: -0.2, dy: 0.14 }); B.puffs(p, 0.4, 0.55, 1.15, 4, 0.14, 0x6f6a68, { dx: -0.14, dy: 0.17 });
  tree(p, 2.7, 0.16, -0.3, 1.2, 0); return { smoke: [-0.45, 3.2, -1.1], car: [-1.2, 1.0, 1.3] };
};
const waterPol = p => {
  const river = (x, z) => Math.abs(z - 0.55) < 1.0; const h = (x, z) => 1.0 - 0.8 * ss(1.15, 0.75, Math.abs(z - 0.55)) + 0.04 * fbm(x * 3, z * 3);
  land(p, { w: 6.4, d: 4, n: 160, h, base: -0.45, layers: soilLayers, water: (x, z) => river(x, z) || Math.abs(z - 0.55) < 1.1 ? 0.7 : -9, wcolor: (x, z) => { const k = Math.exp(-(((x + 0.8 - (z + 0.3) * 0.5) / 1.3) ** 2)); return lerpC(0x57a9cf, 0x6b5a3a, k + 0.25 * fbm(x * 2, z * 3)); }, color: (x, z, y) => y < 0.8 ? 0x9a835c : grassCol(x, z) });
  B.factory(p, -1.6, 1.0, -1.35, 0.72, { smoke: false }); B.drain(p, -0.95, 0.95, -0.55, { len: 1.0 }); const f = tube(p, [[-0.95, 0.95, -0.05], [-0.93, 0.92, 0.12], [-0.9, 0.7, 0.3]], 0.12, matte(0x6b5a3a, { transparent: true, opacity: 0.92 }));
  N(14, i => ball(p, -1.7 + seed(i) * 2, 0.73, 0.1 + seed(i + 3) * 0.7, 0.09 + 0.08 * seed(i + 5), 0.05, 0.09, matte(0xeeeade)));
  B.fish(p, 0.55, 0.75, 0.8, 1.1, { color: 0xb8b4a2, turn: 0.4, tilt: PI }); B.fish(p, 1.9, 0.75, 0.35, 0.85, { color: 0xb8b4a2, turn: -0.5, tilt: PI });
  B.bottleTrash(p, -2.3, 0.75, 0.9, 1.1, { turn: 0.7 }); B.can(p, 1.3, 0.75, 1.15, 1.1); tree(p, 2.4, 0.95, -1.3, 1.3, 1); house(p, 0.8, 1.0, -1.35, 0.75);
  return { pipe: [-0.95, 1.1, -0.1], fish: [0.55, 0.85, 0.85] };
};
const trash = (g, y0 = 0) => { B.bottleTrash(g, -2.0, y0, 0, 1.25, { turn: 0.3 }); B.can(g, -1.05, y0 - 0.12, 0, 1.2); B.plasticBag(g, -0.1, y0 + 0.02, 0, 1.3); B.bottleTrash(g, 0.95, y0 - 0.05, 0, 1.15, { c: 0xb8d9a0, turn: -0.4 }); B.plasticBag(g, 1.9, y0 - 0.1, 0, 1.0, 0x9fc3d8); B.can(g, 2.6, y0 + 0.05, 0, 1.0, { c: 0x3d7a5c, tip: 0.9 }); };
const soilPol = p => {
  box(p, 6.4, 1.7, 1.6, matte(0x8a5f3c), 0, 0.85, -0.2, 0.04); box(p, 6.42, 0.5, 1.62, matte(0x6d4a30), 0, 0.3, -0.2, 0.03); box(p, 6.44, 0.16, 1.64, matte(0x7ba148), 0, 1.76, -0.2, 0.05);
  N(90, i => pebble(p, (seed(i) - 0.5) * 6, 0.12 + seed(i + 3) * 1.45, 0.62, 0.03 + 0.03 * seed(i + 8), [0x6d4a30, 0xa67c52, 0x5d4028][i % 3]));
  N(22, i => ball(p, -1.6 + seed(i + 50) * 3.6, 0.55 + seed(i + 61) * 0.55, 0.61, 0.28 + 0.2 * seed(i), 0.17, 0.02, matte(0x4f4a3a)));
  const g = grp(p, -0.3, 0, 0.68); trash(g, 0.9);
  N(7, i => { const x = -2.6 + i * 0.85; reeds(p, x, 1.82, -0.2, 0.9, i > 1 && i < 6 ? 0xb29a4a : 0x5c8f3a); }); tree(p, -2.6, 1.8, -0.5, 1.0, 0); house(p, 2.3, 1.84, -0.4, 0.75);
  return { trash: [-0.4, 0.95, 0.75], soil: [2.6, 0.4, 0.62] };
};
const spread = p => {
  const river = (x, z) => ss(1.5, 2.1, x) * ss(3.9, 3.3, x); const h = (x, z) => 0.55 - 0.42 * river(x, z) + 0.05 * fbm(x * 2, z * 2);
  land(p, { w: 9.4, d: 3.2, n: 170, h, base: -0.6, layers: soilLayers, water: x => x > 1.4 && x < 4.0 ? 0.36 : -9, color: (x, z, y) => y < 0.4 ? 0x9a835c : x > -1.9 && x < 1.3 ? ((Math.floor((z + 9) * 4) % 2) ? 0x9bbd55 : 0x7b6a3c) : grassCol(x, z) });
  B.factory(p, -3.35, 0.55, -0.3, 0.95, { smoke: false }); B.puffs(p, -2.92, 2.85, -0.6, 5, 0.22, 0x77726f, { dx: 0.36, dy: 0.2 });
  [[-0.9, 3.55, 0.55], [-0.25, 3.8, 0.75], [0.55, 3.68, 0.65], [1.15, 3.5, 0.45]].forEach(([x, y, r]) => ball(p, x, y, -0.4, r, r * 0.72, r * 0.7, matte(0xc3c8cf, { roughness: 1 })).userData.noShadow = true); N(26, i => drop(p, -1.3 + seed(i) * 2.6, 1.2 + seed(i + 7) * 1.9, -0.6 + seed(i + 13) * 1.3, 0.075));
  N(24, i => { const x = -1.6 + (i % 8) * 0.38, z = -0.9 + Math.floor(i / 8) * 0.9; reeds(p, x, h(x, z), z, 0.9, 0x6e9c3c); });
  B.fish(p, 2.55, 0.42, 1.0, 0.75, { color: 0x6f7f66 }); tree(p, 4.3, 0.52, -0.8, 1.2, 0);
  return { smoke: [-2.1, 3.4, -0.6], rain: [0.5, 2.1, 0.3], field: [-0.5, 0.65, 1.2], river: [2.9, 0.4, 0.8] };
};
// ── 강의 세 곳
const river3 = p => {
  const mid = x => 0.35 * sin(x * 0.75), half = x => mix(0.3, 0.62, ss(-4, 1, x));
  const h = (x, z) => { const a = Math.abs(z - mid(x)), hill = ss(-1.4, -4.6, x); return 0.2 + 0.32 * ss(half(x), half(x) + 0.3, a) + hill * ss(0.4, 1.9, a) * (z < 0 ? 1.7 : 0.55) + 0.05 * fbm(x * 2, z * 2); };
  land(p, { w: 11, d: 4.6, n: 230, h, base: -0.65, layers: soilLayers, water: (x, z) => Math.abs(z - mid(x)) < half(x) + 0.2 ? 0.36 : -9, wcolor: (x, z) => { const k = ss(2.2, 3.3, x) * (1 - 0.35 * cl((mid(x) - z) + 0.2)); return lerpC(0x5fb4da, 0x6a5b3c, k + ss(2.4, 3, x) * 0.2 * fbm(x * 3, z * 3)); }, color: (x, z, y) => y < 0.45 ? 0x9a9077 : grassCol(x, z) });
  N(24, i => { const x = -5.3 + 3 * seed(i), z = mid(x) + (seed(i + 4) - 0.5) * 0.75; boulder(p, x, 0.36, z, 0.08 + 0.1 * seed(i + 2), 0xa39b90); });
  N(30, i => { const x = -5.3 + 4 * seed(i + 33), z = -2.1 + 1.0 * seed(i + 44); if (Math.abs(z - mid(x)) > half(x) + 0.35) tree(p, x, h(x, z) - 0.04, z, 1.0, 1); });
  N(5, i => tree(p, -5 + i * 0.8, h(-5 + i * 0.8, 1.7), 1.7, 0.85, 1));
  [[-0.9, -1.55, 0.72], [0.15, -1.7, 0.66], [1.1, -1.5, 0.72], [-0.3, 1.6, 0.62]].forEach(([x, z, s], i) => house(p, x, h(x, z), z, s, { roof: [0xb4512e, 0x2f6b4a, 0x8a5a9a, 0xc8883a][i] }));
  B.factory(p, 3.9, h(3.9, -1.5), -1.55, 0.7, { smoke: false }); B.drain(p, 3.55, 0.55, -0.55, { len: 0.8, r: 0.15 }); tube(p, [[3.55, 0.55, -0.12], [3.55, 0.5, 0.02], [3.55, 0.37, 0.15]], 0.11, matte(0x6a5b3c));
  N(16, i => ball(p, 2.9 + seed(i) * 2.2, 0.38, mid(3.5) + (seed(i + 3) - 0.5) * 0.9, 0.08 + 0.06 * seed(i + 5), 0.035, 0.08, matte(0xe8e4d6))); B.bottleTrash(p, 4.4, 0.4, mid(4.4) + 0.2, 0.9, { turn: 0.7 });
  return { up: [-4.0, 0.45, mid(-4)], town: [0.2, 0.45, mid(0.2)], sew: [4.2, 0.45, mid(4.2) + 0.2] };
};
// ── 숲과 갯벌이 잘려 나간 곳
const road = (p, z0, w, d, y = 0.3) => { box(p, w, 0.07, d, matte(0x666b70), 0, y, z0, 0.01); N(Math.round(w / 0.8), i => box(p, 0.4, 0.02, 0.06, matte(0xf3d77a), -w / 2 + 0.4 + i * 0.8, y + 0.045, z0, 0.005)); };
const roadCut = (bridge) => p => {
  const h = (x, z) => 0.3 + 0.55 * ss(0.95, 1.7, Math.abs(z)) * ss(2.3, 1.5, Math.abs(x) * (bridge ? 1 : 0)) + 0.1 * fbm(x, z) * ss(0.8, 1.2, Math.abs(z));
  land(p, { w: 8, d: 5.2, n: 180, h, base: -0.5, layers: soilLayers, color: (x, z) => Math.abs(z) < 0.85 ? 0xb3a184 : grassCol(x, z) });
  road(p, 0, 8, 1.55, 0.31);
  N(46, i => { const x = -3.8 + seed(i + 2) * 7.6, k = i % 2 ? 1 : -1, z = k * (1.15 + seed(i + 9) * 1.3); if (!(bridge && Math.abs(x) < 1.5) && !(!bridge && k > 0 && x > -1.9 && x < 0.9)) tree(p, x, h(x, z) - 0.05, z, 0.95 + 0.45 * seed(i), i % 3 === 0 ? 0 : 1); });
  if (bridge) {
    for (const x of [-1.5, 1.5]) box(p, 0.35, 0.95, 2.0, matte(0xb9b4a8), x, 0.7, 0, 0.04);
    box(p, 3.5, 0.28, 3.3, matte(0xc4bfb2), 0, 1.3, 0, 0.05); box(p, 3.0, 0.16, 3.4, matte(0x7ba148), 0, 1.51, 0, 0.05);
    for (const x of [-1.62, 1.62]) box(p, 0.14, 0.42, 3.4, matte(0x8a6440), x, 1.66, 0, 0.03);
    N(12, i => { const x = (i % 2 ? 1 : -1) * (0.95 + 0.25 * seed(i)), z = -1.55 + (i >> 1) * 0.62; tree(p, x, 1.56, z, 0.55, 0); });
    B.deer(p, 0.05, 1.58, 0.55, 0.72, { turn: -H });
    car(p, -2.9, 0.34, 0.33, 0.5, { color: 0xc8453a }); car(p, 2.8, 0.34, -0.33, 0.5, { color: 0x3d7a5c, turn: PI });
    return { bridge: [0.8, 1.6, 1.5], road: [-3.2, 0.35, 0.3], deer: [0, 2.3, 0.6] };
  }
  B.deer(p, -0.55, h(-0.5, 1.5), 1.5, 1.15, { turn: 0.35 });
  car(p, 0.6, 0.34, 0.35, 0.6, { color: 0xc8453a }); car(p, -2.4, 0.34, -0.35, 0.6, { color: 0x3d7a5c, turn: PI }); house(p, 2.7, h(2.7, 1.8), 1.8, 0.8, { turn: -0.2 });
  return { deer: [-0.5, 1.6, 1.6], road: [2.5, 0.36, 0.2], forest: [-3, 1.5, -1.6] };
};
const tide = p => {
  const edge = -0.2; const h = (x, z) => x < edge ? 0.72 : 0.25 + 0.05 * fbm(x * 3, z * 3) - 0.1 * ss(2.4, 3.6, x);
  land(p, { w: 8, d: 4.2, n: 180, h, base: -0.45, layers: soilLayers, water: x => x > 2.55 ? 0.24 : -9, color: (x, z) => x < edge ? lerpC(0xc9a97a, 0xb4925f, 0.5 + fbm(x * 3, z * 3) * 2) : lerpC(0x8b7a66, 0x6f6252, 0.5 + fbm(x * 2.5, z * 2.5) * 2) });
  box(p, 0.5, 0.95, 4.2, matte(0xb3aea3), edge, 0.6, 0, 0.09); N(9, i => boulder(p, edge + 0.3, 0.35, -1.85 + i * 0.46, 0.2, 0x8f8a80));
  N(70, i => ball(p, 0.3 + seed(i) * 2.2, 0.27, (seed(i + 5) - 0.5) * 3.8, 0.035, 0.012, 0.035, matte(0x3f362c)));
  [[0.8, 1.2], [1.7, -0.6], [1.3, 0.4]].forEach(([x, z]) => B.wader(p, x, 0.26, z, 0.42, { kind: 'crane', bend: 0.9, turn: x * 3 }));
  house(p, -3.0, 0.72, -1.1, 0.75); B.factory(p, -2.2, 0.72, 0.6, 0.6, { smoke: false });
  const t = grp(p, -0.85, 0.72, 1.2); box(t, 0.7, 0.3, 0.5, paint(0xe0a63c), 0, 0.28, 0, 0.06); box(t, 0.34, 0.3, 0.42, paint(0xe0a63c), -0.14, 0.57, 0, 0.05); for (const z of [-0.28, 0.28]) box(t, 0.8, 0.2, 0.14, matte(0x3a3d41), 0, 0.11, z, 0.07); tube(t, [[0.3, 0.4, 0], [0.7, 0.75, 0], [0.95, 0.25, 0]], 0.05, paint(0xc98f2c));
  N(12, i => pebble(p, -0.9 + 0.28 * seed(i), 0.74, -0.6 + 0.5 * seed(i + 2), 0.12, 0xa67c52));
  return { dam: [edge, 1.1, -0.8], mud: [1.9, 0.28, 1.4], filled: [-1.6, 0.75, 1.7] };
};
// ── 보전과 복원
const plant = p => {
  land(p, { w: 7.6, d: 4, n: 120, h: () => 0.3, base: -0.45, color: (x, z) => x > 2.3 ? grassCol(x, z) : 0xc8c3b6, water: null });
  [[-2.3, 0x6b5a3a], [-0.35, 0x8a8a68], [1.6, 0x5fb4da]].forEach(([x, c]) => { lathe(p, [[0.82, 0], [0.92, 0], [0.92, 0.55], [0.82, 0.55], [0.82, 0]], matte(0xe4e0d6), x, 0.3, 0.25, 64); cyl(p, 0.82, 0.82, 0.08, paint(c, { roughness: 0.2 }), x, 0.72, 0.25, 64); box(p, 1.75, 0.06, 0.13, metal(0x9aa5b1), x, 0.9, 0.25, 0.02); cyl(p, 0.07, 0.07, 0.25, metal(0x9aa5b1), x, 0.85, 0.25, 16); });
  for (const x of [-1.33, 0.63]) tube(p, [[x - 0.12, 0.65, 0.25], [x, 0.98, 0.25], [x + 0.12, 0.65, 0.25]], 0.07, metal(0x8d9296));
  B.drain(p, -3.45, 0.55, 0.25, { len: 0.55, r: 0.13, turn: -H }); box(p, 1.9, 0.8, 0.9, matte(0xf3ead8), -1.4, 0.7, -1.45, 0.03); box(p, 2.0, 0.14, 1.0, matte(0x2f6b4a), -1.4, 1.17, -1.45, 0.03); N(3, i => box(p, 0.3, 0.3, 0.03, paint(0x86b4cc), -1.95 + i * 0.55, 0.75, -0.99, 0.01));
  box(p, 1.3, 0.05, 0.8, paint(0x5fb4da), 3.05, 0.32, 0.25, 0.02); reeds(p, 2.6, 0.32, -0.3, 1.3); reeds(p, 3.4, 0.32, 0.8, 1.3); tree(p, 3.0, 0.28, -1.3, 1.3, 0);
  return { dirty: [-2.3, 0.78, 0.6], clean: [1.6, 0.78, 0.6] };
};
const wetland = p => {
  const wet = (x, z) => fbm(x * 0.9 + 3, z * 0.9) - 0.02 + 0.2 * ss(2.4, 0.4, Math.hypot(x * 0.55, z - 0.5));
  const h = (x, z) => 0.38 - 0.25 * ss(0.02, 0.14, wet(x, z));
  land(p, { w: 7.6, d: 4, n: 180, h, base: -0.45, layers: soilLayers, water: () => 0.28, color: (x, z, y) => y < 0.3 ? 0x8a7a55 : grassCol(x, z) });
  N(70, i => { const x = (seed(i) - 0.5) * 7.2, z = (seed(i + 7) - 0.5) * 3.7; if (h(x, z) > 0.25) reeds(p, x, h(x, z), z, 1.5, i % 3 ? 0x7aa24b : 0xb9a552); });
  B.wader(p, -0.6, 0.2, 0.7, 0.75, { kind: 'crane' }); B.wader(p, 0.7, 0.2, 0.4, 0.68, { kind: 'crane', bend: 0.9, turn: PI - 0.3 });
  for (let i = 0; i < 9; i++) { const x = -3.6 + i * 0.9; box(p, 0.1, 0.5, 0.1, matte(0x8a6440), x, 0.6, 1.85, 0.02); if (i < 8) box(p, 0.9, 0.07, 0.05, matte(0xa9774a), x + 0.45, 0.72, 1.85, 0.01); }
  box(p, 0.85, 0.55, 0.07, matte(0x2f6b4a), 2.6, 1.0, 1.6, 0.03); for (const x of [2.3, 2.9]) box(p, 0.08, 0.5, 0.06, matte(0x8a6440), x, 0.6, 1.6, 0.01); B.leaf(p, 2.6, 1.02, 1.66, 0.8, 0xffffff, 0, H);
  tree(p, -3.2, 0.34, -1.4, 1.4, 0); tree(p, 3.1, 0.34, -1.3, 1.2, 1); return { bird: [-0.5, 1.5, 0.7], sign: [2.6, 1.3, 1.6] };
};
const craneField = p => {
  const h = (x, z) => 0.3 + 0.05 * fbm(x * 3, z * 3);
  land(p, { w: 7.6, d: 4, n: 150, h, base: -0.45, layers: soilLayers, color: (x, z) => lerpC(0xb39a68, 0x8d7748, 0.5 + fbm(x * 5, z * 5) * 2) });
  N(150, i => { const x = (seed(i) - 0.5) * 7.2, z = (seed(i + 7) - 0.5) * 3.7; reeds(p, x, h(x, z), z, 0.55, i % 3 ? 0xd2b566 : 0xb9954a); });
  B.wader(p, -1.9, 0.3, 0.5, 1.15, { kind: 'crane' }); B.wader(p, 0.2, 0.3, 0.8, 1.05, { kind: 'crane', bend: 0.9, turn: 0.3 }); B.wader(p, 2.1, 0.3, 0.1, 1.1, { kind: 'crane', turn: PI - 0.3 });
  return {};
};
const bankScene = natural => p => {
  const mid = x => natural ? 0.42 * sin(x * 1.35) : 0;
  const h = (x, z) => { const a = Math.abs(z - mid(x)); return 0.15 + (natural ? 0.55 * ss(0.55, 1.25, a) + 0.06 * fbm(x * 3, z * 3) : 0.6 * ss(0.85, 1.05, a)); };
  land(p, { w: 6, d: 4, n: 180, h, base: -0.5, layers: soilLayers, water: (x, z) => Math.abs(z - mid(x)) < 1.05 ? 0.32 : -9, color: (x, z, y) => { const a = Math.abs(z - mid(x)); return natural ? (y < 0.42 ? 0xc3a875 : grassCol(x, z)) : (a < 1.1 ? 0xb6b2a8 : 0x9d998f); } });
  if (natural) {
    N(30, i => { const x = -2.9 + 5.8 * seed(i), k = i % 2 ? 1 : -1, z = mid(x) + k * (0.58 + 0.16 * seed(i + 3)); boulder(p, x, h(x, z) + 0.03, z, 0.09 + 0.09 * seed(i + 5), 0xa39b90); });
    N(44, i => { const x = -2.9 + 5.8 * seed(i + 60), k = i % 2 ? 1 : -1, z = mid(x) + k * (0.8 + 0.55 * seed(i + 70)); reeds(p, x, h(x, z), z, 1.3, i % 4 ? 0x6e9c3c : 0xb9a552); });
    tree(p, -2.3, h(-2.3, -1.6), -1.6, 1.4, 0); tree(p, 2.1, h(2.1, -1.5), -1.5, 1.2, 0); B.fish(p, -0.8, 0.34, mid(-0.8), 0.7, { color: 0x5f6f56 }); B.fish(p, 1.3, 0.34, mid(1.3) + 0.15, 0.55, { color: 0x5f6f56, turn: -0.4 });
    B.wader(p, 0.3, 0.25, mid(0.3) - 0.2, 0.55, { kind: 'heron', turn: PI });
  } else {
    for (const k of [-1, 1]) { box(p, 6, 0.6, 0.22, matte(0xc9c5bb), 0, 0.5, k * 1.0, 0.02); for (let i = 0; i < 9; i++) box(p, 0.03, 0.56, 0.02, matte(0x99958b), -2.7 + i * 0.68, 0.5, k * 1.0 - 0.12 * k, 0.005); for (let i = 0; i < 7; i++) line(p, [-2.8 + i * 0.93, 0.78, k * 1.75], [-2.8 + i * 0.93, 1.25, k * 1.75], metal(0x8d9296), 0.03); line(p, [-2.9, 1.22, k * 1.75], [2.9, 1.22, k * 1.75], metal(0x8d9296), 0.03); }
    house(p, -1.5, 0.75, -1.55, 0.6, { style: 'flat' }); house(p, 0.3, 0.75, -1.55, 0.6, { style: 'flat' }); B.bottleTrash(p, 0.9, 0.36, 0.3, 0.8); B.can(p, -1.2, 0.36, -0.2, 0.8);
  }
  return { bank: [1.8, h(1.8, mid(1.8) + 0.95), mid(1.8) + 0.95], water: [-1.8, 0.34, mid(-1.8)] };
};
// ── 우리가 할 수 있는 일. 아이 그림은 바닥 판 위에 둔다
const pad = (p, c = 0xeadfc9, w = 4.2, d = 2.6) => box(p, w, 0.14, d, matte(c), 0, -0.07, 0, 0.05);
const bin = (p, x, c) => { box(p, 0.72, 0.95, 0.66, paint(c), x, 0.48, 0, 0.08); box(p, 0.78, 0.1, 0.72, paint(c), x, 1.0, 0, 0.04); box(p, 0.42, 0.05, 0.18, matte(0x25282b), x, 1.06, 0.05, 0.02); };
const actRecycle = p => {
  pad(p, 0xd9d2c2, 5, 2.6); bin(p, -0.35, 0x3f78b8); bin(p, 0.55, 0x3d8a5c); bin(p, 1.45, 0xd9a441);
  B.bottleTrash(p, -0.35, 1.2, 0.36, 0.9, { tip: 0.3 }); B.can(p, 0.55, 1.19, 0.36, 0.95, { tip: 0 }); box(p, 0.34, 0.24, 0.24, matte(0xc79a66), 1.45, 1.18, 0.34, 0.02);
  const c = child(p, -1.55, 0.25, { turn: 0.7, shirt: 0x2f6b4a, hands: [[-0.55, 1.15, 0.15], [0.45, 1.65, 0.75]] }); B.bottleTrash(p, -0.85, 1.65, 0.45, 0.9, { tip: 0.9 }); return {};
};
const actBike = p => {
  pad(p, 0xb9b5aa, 4.8, 2.4); box(p, 4.8, 0.02, 0.07, matte(0xf5f1e6), 0, 0.01, 0.8, 0.005);
  const col = 0xc8553a; bike(p, 0.1, 0.1, 1.15, { color: col });
  child(p, -0.35, 0.1, { turn: 0, shirt: 0xd9a441, hip: [-0.02, 1.98, 0], chest: [0.3, 2.55, 0], head: [0.5, 3.08, 0], hands: [[0.95, 2.0, -0.3], [0.95, 2.0, 0.3]], knees: [[0.55, 1.45, -0.22], [0.35, 1.35, 0.22]], feet: [[0.4, 0.85, -0.22], [0.0, 0.5, 0.22]] });
  tree(p, -1.9, 0, -0.8, 1.6, 0); return {};
};
const actCup = p => {
  pad(p, 0xd6e4e6, 4.4, 2.6); box(p, 2.2, 1.05, 1.1, matte(0xc9a97a), 0.6, 0.52, 0, 0.04); box(p, 2.34, 0.12, 1.24, paint(0xf7f8f6), 0.6, 1.11, 0, 0.04); box(p, 0.9, 0.05, 0.62, matte(0xaec4cc), 0.35, 1.18, 0.1, 0.1);
  tube(p, [[0.35, 1.15, -0.42], [0.35, 1.75, -0.42], [0.35, 1.8, -0.1], [0.35, 1.68, 0.02]], 0.06, metal(0xc8ced4));
  lathe(p, [[0, 0], [0.17, 0], [0.21, 0.42], [0.185, 0.42], [0.15, 0.04], [0, 0.04]], paint(0x3f9a78), 1.2, 1.17, 0.15, 40);
  child(p, -1.0, 0.15, { turn: 0.75, shirt: 0x3f78b8, hands: [[-0.45, 1.05, 0.2], [0.35, 1.9, 0.6]] }); line(p, [-0.62, 2.1, 0.62], [-0.2, 2.02, 0.95], paint(0xe0683c), 0.035); box(p, 0.14, 0.07, 0.07, paint(0xffffff), -0.62, 2.14, 0.62, 0.02); return {};
};
const actBag = p => {
  pad(p, 0xd9d2c2, 4.4, 2.6); child(p, -0.45, 0, { turn: 0.35, shirt: 0xb4512e, hands: [[-0.55, 1.05, 0.15], [0.78, 1.3, 0.3]] });
  const g = grp(p, 0.55, 0.3, 0.45); g.rotation.y = 0.15; box(g, 0.82, 0.8, 0.34, matte(0xd8c49a), 0, 0.32, 0, 0.1); torus(g, 0.22, 0.03, matte(0x8a6440), 0, 0.78, 0); B.leaf(g, 0, 0.35, 0.19, 0.95, 0x3d8a5c, 0, H);
  line(g, [-0.2, 0.66, 0], [-0.28, 1.12, 0], matte(0x5f8f42), 0.05); ball(g, -0.28, 1.14, 0, 0.14, 0.14, 0.12, matte(0x6fa34a));
  box(p, 1.0, 0.7, 0.8, matte(0xa9774a), 1.45, 0.35, -0.6, 0.04); N(8, i => ball(p, 1.15 + (i % 4) * 0.2, 0.78, -0.75 + (i >> 2) * 0.3, 0.12, 0.12, 0.12, paint(i % 2 ? 0xd9453a : 0xe8b23c))); return {};
};
// ── 밭과 땅속
const moleScene = p => {
  box(p, 7, 2.0, 1.8, matte(0x9b6a40), 0, 1.0, -0.3, 0.04); box(p, 7.02, 0.6, 1.82, matte(0x7a5030), 0, 0.3, -0.3, 0.03); box(p, 7.04, 0.14, 1.84, matte(0x8d6b3c), 0, 2.05, -0.3, 0.04);
  tube(p, [[-0.2, 0.75, 0.6], [0.9, 0.62, 0.6], [2.0, 0.85, 0.6], [2.9, 0.75, 0.6]], 0.26, matte(0x5a3a24)); B.mole(p, 2.0, 0.83, 0.95, 1.05, { turn: PI });
  for (const [x, y] of [[-2.3, 1.35], [-0.7, 1.5], [-2.0, 0.65]]) { ball(p, x, y, 0.6, 0.6, 0.22, 0.04, matte(0x6d4a30)); B.worm(p, x, y, 0.66, 0.95); }
  N(21, i => { const x = -3.2 + (i % 7) * 0.75 , z = -1.0 + Math.floor(i / 7) * 0.65; reeds(p, x, 2.1, z, 1.1, 0x6e9c3c); ball(p, x, 2.32, z, 0.13, 0.09, 0.13, matte(0x6fa34a)); });
  child(p, -4.25, 0, { turn: 0.9, shirt: 0x8a5a9a, hair: 0x2a2220, hands: [[-0.35, 1.35, 0.55], [0.3, 1.4, 0.7]] });
  const s = grp(p, -4.25, 0, 0); box(s, 0.36, 0.55, 0.24, paint(0x3f8a5c), 0, 1.5, -0.38, 0.08);
  tube(p, [[-3.95, 1.45, 0.5], [-3.4, 2.0, 0.45], [-2.85, 2.95, 0.2]], 0.035, metal(0x8d9296)); N(40, i => { const t = seed(i), a = (seed(i + 3) - 0.5) * 1.2; ball(p, -2.8 + t * 1.3, 2.93 - t * 0.55 + a * 0.3 * t, 0.2 + (seed(i + 9) - 0.5) * 0.8 * t, 0.028, 0.028, 0.028, matte(0xf4f8fa)); });
  return { spray: [-2.0, 2.65, 0.2], worm: [-2.3, 1.35, 0.7], mole: [2.0, 0.85, 1.0] };
};
// ── 황새가 사는 논과 둠벙
const storkScene = p => {
  const pool = (x, z) => ((x - 2.3) / 1.45) ** 2 + ((z - 0.55) / 1.15) ** 2;
  const h = (x, z) => 0.3 - 0.27 * ss(1.3, 0.7, pool(x, z)) + 0.09 * ss(1.0, 1.35, pool(x, z)) * ss(1.8, 1.4, pool(x, z));
  land(p, { w: 9, d: 5, n: 200, h, base: -0.5, layers: soilLayers, water: (x, z) => z < 2.3 && z > -1.6 ? 0.29 : -9, wcolor: (x, z) => pool(x, z) < 1.1 ? new THREE.Color(0x4f9fc4) : new THREE.Color(0x9ab9a4), color: (x, z) => z < -1.6 || z > 2.3 ? grassCol(x, z) : pool(x, z) < 1.8 && pool(x, z) > 1.0 ? 0x8fae58 : 0x8a7a55 });
  for (let i = 0; i < 12; i++) for (let j = 0; j < 7; j++) { const x = -4.2 + i * 0.62 + 0.08 * seed(i + j), z = -1.3 + j * 0.56; if (pool(x, z) > 2 && !(Math.hypot(x + 1.2, z - 0.6) < 0.9)) reeds(p, x, 0.26, z, 0.8, 0x79a83f); }
  B.wader(p, -1.2, 0.2, 0.6, 1.25, { kind: 'stork', bend: 0.85 }); B.wader(p, 0.1, 0.2, -0.7, 1.05, { kind: 'stork', turn: PI - 0.4 });
  B.fish(p, 2.4, 0.32, 0.7, 0.65, { color: 0x6f7f66 }); B.fish(p, 1.9, 0.32, 0.2, 0.5, { color: 0x6f7f66, turn: 2 });
  N(22, i => { const a = i * 0.29, x = 2.3 + cos(a) * 1.75, z = 0.55 + sin(a) * 1.4; if (i % 3) reeds(p, x, h(x, z), z, 1.1, 0x5c8f3a); });
  [[-3.9, -2.0], [-1.6, -2.1], [1.2, -2.05], [3.8, -2.0]].forEach(([x, z], i) => tree(p, x, 0.26, z, 1.3, i % 2));
  return { stork: [-1.1, 1.8, 0.6], pool: [3.0, 0.32, 1.0], paddy: [-3.3, 0.4, 1.8] };
};
// ── 생태 통로 모형 만들기
const make = k => p => {
  box(p, 4.6, 0.12, 3.2, matte(0xd9b98a), 0, 0.06, 0, 0.03);
  box(p, 4.6, 0.03, 0.95, matte(0x55595e), 0, 0.14, 0, 0.005); N(6, i => box(p, 0.4, 0.012, 0.06, matte(0xf7f5ee), -1.9 + i * 0.76, 0.162, 0, 0.003));
  for (const s of [-1, 1]) { box(p, 1.9, 0.85, 0.95, matte(0xc79a66), 0, 0.55, s * 1.02, 0.03); box(p, 1.92, 0.07, 0.14, matte(0xe8d5a8), 0, 0.99, s * 1.02, 0.01); }
  if (k >= 2) { box(p, 1.35, 0.08, 2.7, matte(0xb98a55), 0, 1.02, 0, 0.02); for (let i = 0; i < 14; i++) box(p, 1.36, 0.012, 0.02, matte(0x99703f), 0, 1.065, -1.25 + i * 0.19, 0.002); }
  if (k >= 3) { box(p, 1.1, 0.04, 2.72, matte(0x6fa34a), 0, 1.09, 0, 0.01); for (const s of [-1, 1]) box(p, 1.94, 0.04, 0.8, matte(0x6fa34a), 0, 1.005, s * 1.08, 0.01);
    for (const x of [-0.62, 0.62]) { for (let i = 0; i < 10; i++) box(p, 0.05, 0.3, 0.05, matte(0x8a6440), x, 1.22, -1.3 + i * 0.29, 0.008); box(p, 0.04, 0.04, 2.7, matte(0x8a6440), x, 1.33, 0, 0.006); }
    for (const [x, z] of [[-0.78, 1.2], [0.75, 1.3], [-0.72, -1.2], [0.8, -1.15]]) tree(p, x, 0.98, z, 0.75, 0); }
  if (k === 2) B.leaf(p, 1.6, 0.18, 1.1, 0.8, 0x6fa34a, 0.5);
  if (k >= 4) { car(p, -0.15, 0.15, 0.22, 0.38, { color: 0xc8453a }); B.deer(p, 0, 1.11, -0.2, 0.55, { turn: -H }); }
  return {};
};
const mv = { turn: -0.62, elev: 0.55, view: [8, 6], look: [0, 0.6, 0] };
const panelV = { view: [10, 7.5], look: [0, 1.0, 0], px: 180 };
const actV = { turn: -0.2, elev: 0.3, view: [7, 6], look: [0, 1.5, 0], px: 170 };

export const SCENES = {
  'forest': one(forest, { turn: -0.12, elev: 0.46, view: [12, 9.5], look: [0, 0.8, 0] }),
  'eco-sea': one(sea, { turn: -0.14, elev: 0.36, view: [11, 8], look: [0, 1.7, 0] }),
  'eco-pond': one(pondScene, { turn: -0.1, elev: 0.42, view: [11, 8], look: [0, 1.4, 0] }),
  'eco-garden': one(garden, { turn: -0.2, elev: 0.62, view: [8, 6], look: [0, 0.4, 0] }),
  'litter': one(litter, { turn: -0.2, elev: 0.6, view: [8, 6], look: [0, 0.4, 0] }),
  'board': one(boardScene, { turn: 0, elev: 0.08, view: [10, 7], look: [0, 2.7, 0], ground: 0 }),
  'pol-air': one(air, { ...panelV, view: [10, 8], look: [0, 1.4, 0], elev: 0.34, turn: -0.2 }),
  'pol-water': one(waterPol, { ...panelV, elev: 0.6, turn: -0.2 }),
  'pol-soil': one(soilPol, { ...panelV, elev: 0.24, turn: -0.12 }),
  'spread': one(spread, { turn: -0.08, elev: 0.3, view: [12, 8], look: [0, 1.8, 0] }),
  'river3': one(river3, { turn: -0.06, elev: 0.62, view: [13, 8], look: [0, 0.4, 0] }),
  'hab-road': one(roadCut(false), { turn: -0.42, elev: 0.55, view: [11, 8.5], look: [0, 0.6, 0] }),
  'hab-tide': one(tide, { turn: -0.3, elev: 0.55, view: [11, 8], look: [0, 0.5, 0] }),
  'eco-bridge': one(roadCut(true), { turn: -0.8, elev: 0.55, view: [11, 8.5], look: [0, 0.8, 0] }),
  'plant': one(plant, { turn: -0.14, elev: 0.56, view: [11, 7], look: [0, 0.6, 0] }),
  'wetland': one(wetland, { turn: -0.14, elev: 0.5, view: [11, 7.5], look: [0, 0.7, 0] }),
  'crane': one(craneField, { turn: -0.14, elev: 0.42, view: [10, 7], look: [0, 0.9, 0] }),
  'bank-wall': one(bankScene(false), { turn: -0.62, elev: 0.55, view: [9, 7], look: [0, 0.5, 0] }),
  'bank-nature': one(bankScene(true), { turn: -0.62, elev: 0.55, view: [9, 7], look: [0, 0.5, 0] }),
  'act-recycle': one(actRecycle, actV),
  'act-bike': one(actBike, actV),
  'act-cup': one(actCup, actV),
  'act-bag': one(actBag, actV),
  'mole': one(moleScene, { turn: -0.12, elev: 0.3, view: [12, 8], look: [-0.6, 1.5, 0] }),
  'stork': one(storkScene, { turn: -0.12, elev: 0.5, view: [12, 8.5], look: [0, 0.8, 0] }),
  'make1': one(make(1), mv),
  'make2': one(make(2), mv),
  'make3': one(make(3), mv),
  'make4': one(make(4), mv),
};
