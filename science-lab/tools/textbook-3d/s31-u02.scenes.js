// 3-1 2단원 「동물의 생활」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as F from './parts-s31-u02.js';
import { seed, ball, cloud } from './parts-water.js';
import { land, tree, reeds, pebble, boulder, noise, fbm, ss, mix, N } from './parts-land.js';
import { fish, starfish } from './parts-s42-u02.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, max, min, pow } = Math;
const one = (build, o = {}) => ({ elev: 0.36, turn: -0.3, px: 220, view: [8, 7], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const tufts = (p, n, w, d, h, c = 0x6f9a44, x0 = 0, z0 = 0) => N(n, i => { const x = x0 + (seed(i + 3) - 0.5) * w, z = z0 + (seed(i + 71) - 0.5) * d; for (const k of [-1, 0, 1]) line(p, [x, h(x, z), z], [x + k * 0.07, h(x, z) + 0.14 + 0.08 * seed(i), z + 0.03 * k], matte(c), 0.013); });
const hole = (p, x, y, z, a, b, c = 0x3d2a1c) => ball(p, x, y, z, a, b, 0.035, matte(c));
const landCut = p => {
  const h = (x, z) => 0.18 * fbm(x * 0.6, z * 0.6) + 0.25 * ss(1, -3, z) - 0.1;
  land(p, { w: 9, d: 3.6, h, base: -3, color: (x, z) => fbm(x * 2, z * 2) > 0.05 ? 0x6f9a44 : 0x88ad55, layers: [0xa9784a, 0x996a40, 0xb0814f, 0x8f613b] });
  tree(p, -3.2, h(-3.2, -0.6), -0.6, 2.2, 0); tree(p, 3.5, h(3.5, -1), -1, 1.9, 1); tree(p, 1.9, h(1.9, -1.3), -1.3, 1.3, 0); tufts(p, 110, 8.6, 3.2, h);
  boulder(p, -1.4, h(-1.4, -0.4) + 0.14, -0.4, 0.34, 0x97928a);
  const Z = 1.82;
  tube(p, [[-4.2, -1.7, Z - 0.1], [-3.0, -1.35, Z - 0.1], [-1.9, -1.55, Z - 0.1], [-0.9, -1.15, Z - 0.1], [-0.55, -0.05, Z - 0.1]], 0.3, matte(0x4a3322));
  hole(p, -3.05, -1.4, Z + 0.1, 0.85, 0.5, 0x4a3322); F.mole(p, -3.0, -1.42, Z + 0.28, 1.15, 1);
  for (const [x, y, a] of [[1.45, -0.75, 0.6], [2.8, -1.5, 0.75], [1.2, -2.25, 0.7]]) hole(p, x, y, Z, a, 0.3);
  for (const q of [[[2.0, 0.0, Z], [1.6, -0.6, Z]], [[1.75, -0.85, Z], [2.5, -1.4, Z]], [[2.4, -1.6, Z], [1.5, -2.2, Z]]]) tube(p, q, 0.09, matte(0x3d2a1c));
  for (const [x, y, t] of [[1.15, -0.8, 0], [1.75, -0.7, 0.2], [2.55, -1.55, -0.1], [3.1, -1.45, 0.15], [0.95, -2.27, 0.1], [1.5, -2.22, -0.15], [1.75, -0.3, -0.9]]) F.ant(p, x, y, Z + 0.1, 0.95, t);
  for (const [x, z] of [[2.0, 1.35], [2.4, 1.1]]) F.ant(p, x, h(x, z) + 0.09, z, 1.1, 0);
  hole(p, -0.3, -2.3, Z, 1.15, 0.3, 0x5a3c26); F.worm(p, -0.3, -2.3, Z + 0.12, 1.1);
  return { mole: [-2.6, -1.35, 2.2], tunnel: [-1.2, -1.3, 1.9], ant: [3.1, -1.45, 2], worm: [0.3, -2.25, 2], grass: [0.3, 0.1, 1], tree: [-3.2, 1.6, -0.6] };
};
const pondCut = p => {
  const h = (x, z) => 0.15 - 2.1 * ss(1.05, 0.25, Math.hypot(x / 3.9, (z - 1.0) / 3.0)) + 0.1 * fbm(x, z);
  land(p, { w: 9, d: 4, h, base: -2.6, water: (x, z) => -0.12, color: (x, z, y) => y < -0.3 ? 0x8d7a52 : y < 0.02 ? 0xbfa977 : 0x7ea64f });
  for (const [x, z, s] of [[-3.9, -0.3, 3], [-3.4, -1.0, 2.6], [3.8, -0.6, 2.8], [3.3, -1.3, 2.2], [-4.1, 1.2, 2.2]]) reeds(p, x, h(x, z), z, s);
  for (const [x, z, r] of [[-1.7, 0.2, 0.42], [-0.9, -0.6, 0.3], [1.9, -0.3, 0.38]]) { cyl(p, r, r, 0.03, matte(0x4f8a3c), x, -0.08, z); }
  tree(p, -3.0, h(-3.0, -1.6), -1.6, 1.7, 0); tree(p, 2.6, h(2.6, -1.7), -1.7, 1.4, 0); tufts(p, 40, 8.6, 1.0, h, 0x6f9a44, 0, -1.6);
  fish(p, -0.9, -0.9, 2.06, 1.35, { color: 0x8a8a55 }); fish(p, 1.1, -1.35, 2.06, 1.0, { turn: PI, color: 0x9a7a48 });
  for (const x of [-2.2, -1.9, 2.2, 0.1]) tube(p, [[x, h(x, 2), 2.03], [x + 0.14, h(x, 2) + 0.45, 2.04], [x - 0.04, h(x, 2) + 0.9, 2.03]], 0.035, matte(0x4f8a3c));
  return { water: [0.3, -0.12, 1.2], fish: [-0.9, -0.9, 2.1], reed: [3.8, 0.9, -0.6], leaf: [-1.7, -0.06, 0.2], bank: [-3.6, 0.2, 1.6], bottom: [1.8, -1.6, 2.02] };
};
const tidal = p => {
  const ch = (x, z) => min(abs(z - 0.35 - 0.6 * sin(x * 0.85 + 0.4)) / 0.34, abs(x + 0.3 + 0.75 * z + 0.25 * sin(z * 3)) / (z < 0.2 ? 0.24 : 0.001));
  const h = (x, z) => 0.02 + 0.035 * fbm(x * 1.6, z * 1.6) - 0.24 * ss(1.3, 0.25, ch(x, z)) - 0.32 * ss(-1.9, -2.5, z + 0.12 * sin(x * 2));
  land(p, { w: 11, d: 6, h, base: -0.55, water: () => -0.07, color: (x, z, y) => y < -0.07 ? 0x6f6656 : fbm(x * 0.9, z * 2.4) > 0.12 ? 0x857a66 : 0x9a8d74, layers: [0x7b6e5a, 0x6b604f, 0x857762] });
  N(70, i => { const x = -5 + 10 * seed(i + 5), z = -1.6 + 4.3 * seed(i + 41); if (ch(x, z) < 1.4) return; const y = h(x, z); cyl(p, 0.065, 0.065, 0.02, matte(0x342d23), x, y + 0.025, z); torus(p, 0.085, 0.022, matte(0xa89a7e), x, y + 0.02, z).rotation.x = H; for (let k = 0; k < 4; k++) ball(p, x + 0.2 * cos(k * 1.9 + i), y + 0.025, z + 0.2 * sin(k * 1.9 + i), 0.033, 0.026, 0.033, matte(0x8d8069)); });
  for (const [x, z, r] of [[-4.6, -1.3, 0.42], [-4.0, -1.55, 0.26], [4.5, -1.5, 0.3]]) boulder(p, x, h(x, z) + 0.08, z, r, 0x77716a);
  return { mud: [1.9, 0.05, 1.7], channel: [1.0, -0.07, 0.9] };
};
const desert = p => {
  const h = (x, z) => 1.15 * pow(max(0, sin(x * 0.8 + z * 0.55 + 0.9)), 1.7) * ss(1.9, -0.9, z) + 0.1 * fbm(x * 0.7, z * 0.7);
  land(p, { w: 9, d: 4.2, h, base: -0.9, color: (x, z) => sin(x * 7 + z * 15 + 4 * fbm(x, z)) > 0.55 ? 0xd6b272 : 0xe6c98c, layers: [0xd2a96a, 0xc4965a, 0xdcb97c] });
  for (const [x, z, s] of [[-3.3, 1.1, 1], [-2.6, 1.5, 0.7], [2.9, 0.9, 0.9], [0.4, 1.7, 0.6], [3.6, -0.2, 0.7]]) for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 0.05 + 0.14 * seed(i + 3), y = h(x, z); line(p, [x + r * 0.4 * cos(a), y, z + r * 0.4 * sin(a)], [x + (r + 0.18) * s * cos(a), y + (0.2 + 0.35 * seed(i + 11)) * s, z + (r + 0.18) * s * sin(a)], matte([0xa8893f, 0x8f7a3a, 0xbfa055][i % 3]), 0.014); }
  pebble(p, 1.3, h(1.3, 1.4) + 0.05, 1.4, 0.14, 0xb59a6e); pebble(p, 1.6, h(1.6, 1.6) + 0.03, 1.6, 0.09, 0xb59a6e);
  const sun = ball(p, 1.2, 2.9, -1.6, 0.45, 0.45, 0.45, new THREE.MeshBasicMaterial({ color: 0xf7b93b, toneMapped: false })); sun.userData.noShadow = true;
  return {};
};
const polar = p => {
  const h = (x, z) => x < 0.6 + 0.5 * sin(z * 2.1) ? 0.22 + 0.16 * fbm(x, z) + 0.55 * ss(-0.5, -2.0, z) * max(0, sin(x * 1.4 + 1)) : -0.7;
  land(p, { w: 9, d: 4.2, h, base: -1.2, water: () => -0.05, color: (x, z, y) => y < -0.3 ? 0x7fa3b8 : 0xf4f8fa, layers: [0xdcebf2, 0xcfe2ec, 0xeaf4f8] });
  const ice = (x, z, s) => { const g = grp(p, x, -0.02, z); cyl(g, s, s * 0.92, 0.2, matte(0xf4f8fa), 0, 0.02, 0, 7); };
  ice(2.0, 0.6, 0.65); ice(3.4, -0.6, 0.85); ice(3.6, 1.3, 0.45); ice(1.8, -1.4, 0.4);
  for (const [x, z, s] of [[-2.9, -1.3, 0.9], [-2.1, -1.5, 0.55]]) { const m = boulder(p, x, h(x, z) + 0.2, z, s, 0xdbeaf3); }
  return { snow: [-1.8, 0.3, 1.2], ice: [3.4, 0.1, -0.6], sea: [2.6, -0.05, 1.7] };
};
const make = (n) => p => {
  box(p, 7.2, 0.14, 4.4, matte(0x6f8f7a), 0, -0.07, 0, 0.05);
  if (n === 1) { F.grabber(p, { joined: false, y: 0.09 }); const s = grp(p, 1.2, 0.2, -0.05); s.scale.setScalar(0.85); s.rotation.y = 0.5; P.scissors(s, 0.35); P.pencil(p, -0.6, 0.17, 1.95, 2.0, 0.1); }
  if (n === 2) { F.grabber(p, { open: 0.3 }); cyl(p, 0.12, 0.12, 0.08, metal(0xc9a84c), 0.9, 0.06, 1.5); box(p, 0.06, 0.04, 0.55, metal(0xc9a84c), 0.9, 0.04, 1.78, 0.01); }
  if (n === 3) F.grabber(p, { open: 0.02, band: true });
  if (n === 4) { F.grabber(p, { open: 0.075, band: true, hold: true }); box(p, 1.2, 0.5, 1.2, paint(0xf0e6cc), 2.75, 0.25, -1.45, 0.1); ball(p, 2.55, 0.75, -1.45, 0.27, 0.27, 0.27, paint(0x2f8a6b)); ball(p, 3.05, 0.72, -1.3, 0.24, 0.24, 0.24, paint(0xe0a63a)); }
};
const mk = n => one(make(n), { elev: 0.82, turn: -0.18, view: [8.6, 6], look: [0, 0.1, 0.1] });

export const SCENES = {
  'loupe': one(p => { F.magnifier(p, 0, 2.1, 0); return {}; }, { elev: 0, turn: 0, view: [6, 6], look: [0.4, 1.2, 0], ground: 0 }),
  'viewbox': one(p => F.viewbox(p), { elev: 0.46, turn: -0.35, view: [5, 4.4], look: [0, 0.9, 0] }),
  'note': one(p => { F.penNote(p); return {}; }, { elev: 0.82, turn: -0.2, view: [5, 4], look: [0, 0.1, 0] }),
  'land-cut': one(landCut, { elev: 0.16, turn: -0.1, px: 190, view: [11, 7.4], look: [0, -0.6, 0], ground: 0 }),
  'pond-cut': one(pondCut, { elev: 0.3, turn: -0.08, px: 190, view: [11, 7.4], look: [0, -0.6, 0], ground: 0 }),
  'tidal-flat': one(tidal, { elev: 0.55, turn: -0.06, px: 190, view: [12.4, 6.6], look: [0, 0, 0], ground: 0 }),
  'desert': one(desert, { elev: 0.3, turn: -0.12, px: 190, view: [11, 7], look: [0, 0.6, 0], ground: 0 }),
  'polar': one(polar, { elev: 0.34, turn: -0.12, px: 190, view: [11, 7], look: [0, 0.6, 0], ground: 0 }),
  'fennec': one(p => F.fox(p), { elev: 0.14, turn: 0, view: [6, 4.8], look: [-0.35, 1.55, 0] }),
  'arcticfox': one(p => F.fox(p, { arctic: true }), { elev: 0.14, turn: 0, view: [6, 4.8], look: [-0.35, 1.3, 0] }),
  'duckfoot': one(p => F.duckfoot(p), { elev: 0.75, turn: -0.3, view: [5.2, 4.4], look: [0, 0.4, -0.7] }),
  'talon': one(p => F.talon(p), { elev: 0.16, turn: -1.0, view: [6, 4.6], look: [0, 1.5, 0] }),
  'fins': one(p => { F.fin(p, -0.95, 0.6, 0x2f8a6b, 0.14); F.fin(p, 0.95, 0.6, 0x2f8a6b, -0.14); return { blade: [1.35, 0.2, -0.8], foot: [0.95, 0.65, 0.9] }; }, { elev: 0.75, turn: -0.2, view: [6, 5.4], look: [0, 0.2, -0.3] }),
  'suction': one(p => F.suction(p), { elev: 0.12, turn: 0.28, view: [9, 7.4], look: [0, 1.8, 0], ground: 0 }),
  'grapple': one(p => F.grapple(p), { elev: 0.2, turn: -0.22, view: [8.6, 6], look: [-0.3, 2.0, 0] }),
  'bullet': one(p => F.bullet(p), { elev: 0.2, turn: -0.5, view: [10, 5], look: [0, 0.9, 0] }),
  'make1': mk(1),
  'make2': mk(2),
  'make3': mk(3),
  'make4': mk(4),
  'measure': one(p => { box(p, 5.6, 0.14, 3.6, matte(0x8a6a4a), 0, -0.07, 0, 0.05); box(p, 3.0, 0.04, 2.6, matte(0xcfdccb), -0.7, 0.02, 0, 0.01); F.butterfly(p, -0.7, 0.08, 0.1, 1.05, { c: 0xfdfdf6 }); box(p, 2.9, 0.07, 0.42, paint(0xe5c46a), -0.7, 0.09, -1.0, 0.02); for (let i = 0; i < 27; i++) box(p, 0.014, 0.005, i % 5 ? 0.12 : 0.2, matte(0x4a4030), -2.05 + i * 0.104, 0.128, -0.86 - (i % 5 ? 0 : 0.04), 0.001); const m = F.magnifier(p, 1.45, 0.14, -0.3, { s: 0.6, rot: 0.3 }); m.rotation.x = -H; P.pencil(p, 1.75, 0.13, 1.25, 1.7, 0.09); return { wing: [0.3, 0.15, -0.75], ruler: [-1.9, 0.15, -1.0], glass: [1.45, 0.2, -0.3] }; }, { elev: 0.9, turn: -0.08, view: [6.6, 5], look: [0, 0, 0] }),
  'specimens': one(p => { box(p, 6.2, 0.3, 4.4, paint(0x7b5230), 0, 0.15, 0, 0.08); box(p, 5.8, 0.06, 4.0, matte(0xf4eedd), 0, 0.33, 0, 0.02); const C = [[0xf6f4ea, 0x4a4744], [0xf2c43a, 0x3a3128], [0xf6f4ea, 0x4a4744], [0xe58a2e, 0x2f261f], [0x6fa08e, 0x223a33], [0xf2e28a, 0x4a3f28]]; N(6, i => { const x = -1.9 + (i % 3) * 1.9, z = -0.85 + Math.floor(i / 3) * 1.8; F.butterfly(p, x, 0.4, z, 0.7, { c: C[i][0], tip: C[i][1] }); box(p, 0.8, 0.02, 0.2, matte(0xffffff), x, 0.37, z + 0.68, 0.005); line(p, [x - 0.28, 0.385, z + 0.68], [x + 0.28, 0.385, z + 0.68], matte(0x8a8578), 0.012); }); for (const x of [-3.0, 3.0]) box(p, 0.14, 0.16, 4.4, paint(0x8d6238), x, 0.4, 0, 0.03); for (const z of [-2.1, 2.1]) box(p, 6.2, 0.16, 0.14, paint(0x8d6238), 0, 0.4, z, 0.03); return {}; }, { elev: 0.92, turn: -0.12, view: [7.6, 6], look: [0, 0.2, 0] }),
};
