// 3-1 4단원 「생물의 한살이」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as F from './parts-s31-u04.js';
import { seed, ball, drop, W, pool } from './parts-water.js';
import { child, N, pebble } from './parts-land.js';
import { leaf } from './parts-life.js';
import { magnifier } from './parts-s31-u02.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh, pencil } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, max, min } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.22, px: 220, view: [8, 7], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const cut = (build, o = {}) => one(build, { elev: 0.12, turn: -0.12, view: [6, 6], look: [0, 0.4, 0], ground: 0, ...o });
const RED = 0x8e3b32, GREEN = 0x4f8f3a, PALE = 0xd9dc86;
const tray = (p, w = 2.6, d = 2.0) => box(p, w, 0.12, d, matte(0xf4eee0), 0, 0.06, 0, 0.06);
const sprouting = (p, x, y, z, s = 1) => { F.beanSeed(p, x, y, z, s, { turn: 0.25 }); tube(p, [[x + 0.4 * s, y + 0.1 * s, z + 0.08], [x + 0.82 * s, y + 0.12 * s, z + 0.16 * s], [x + 0.93 * s, y + 0.06 * s, z + 0.42 * s], [x + 0.82 * s, y + 0.03 * s, z + 0.62 * s]], 0.062 * s, matte(0xe4d08a)); ball(p, x + 0.82 * s, y + 0.03 * s, z + 0.62 * s, 0.062 * s, 0.062 * s, 0.062 * s, matte(0xe4d08a)); };
const seedCut = p => {
  F.beanSeed(p, -1.75, 0.42, 0, 1.55, { turn: H + 0.25 });
  const half = (x, z, inner) => { const g = grp(p, x, 0.3, z); g.rotation.y = H - 0.15; const geo = new THREE.SphereGeometry(1, 48, 24, 0, 2 * PI, H, H), pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i); pos.setXYZ(i, vx * 0.96, vy * 0.36, F.kidneyZ(vx, vz) * 1.45); } geo.computeVertexNormals(); mesh(g, geo, paint(RED)); const s = new THREE.Shape(); for (let i = 0; i <= 64; i++) { const a = i * PI / 32, vx = cos(a), vz = sin(a), q = [vx * 0.93, -F.kidneyZ(vx, vz) * 1.4]; i ? s.lineTo(...q) : s.moveTo(...q); } const f = mesh(g, new THREE.ShapeGeometry(s), matte(0xf3e6bd), 0, 0.01, 0); f.rotation.x = -H; if (inner) { tube(g, [[-0.5, 0.07, -0.16], [-0.15, 0.07, -0.34], [0.18, 0.07, -0.22]], 0.055, matte(0xe0c878)); for (const k of [-1, 1]) { const l = ball(g, 0.33, 0.07, -0.14 + 0.09 * k, 0.2, 0.035, 0.09, matte(0xc9d77a)); l.rotation.y = -0.4 * k; } } return g; };
  half(0.35, 0, true); half(1.75, 0, false);
  return { coat: [-1.75, 0.82, -0.2], coty: [1.8, 0.33, -0.3], embryo: [0.2, 0.38, 0.25] };
};
const bean1 = p => { F.soil(p, 3.2, 2.0, 1.2); F.beanSeed(p, 0, -0.8, 0.66, 0.95, { tilt: H, turn: 0 }); return { seed: [0.3, -0.8, 0.9], soil: [-1.2, -1.4, 0.6] }; };
const bean2 = p => { F.soil(p, 3.2, 2.0, 1.2); F.beanSeed(p, 0, -0.65, 0.68, 0.95, { tilt: H, turn: -0.3 }); F.root(p, [0.2, -0.8, 0.72], 0.95, 0.42, 4); return { seed: [-0.25, -0.55, 0.9], root: [0.2, -1.5, 0.72] }; };
const bean3 = p => { F.soil(p, 3.2, 2.0, 1.2); F.root(p, [0, -0.45, 0.7], 1.3, 0.75, 8); tube(p, [[0, -0.5, 0.7], [-0.02, 0.1, 0.68], [0.1, 0.62, 0.66], [0.42, 0.7, 0.66], [0.55, 0.38, 0.66]], 0.085, matte(0x9dbb5a)); F.beanSeed(p, 0.6, 0.16, 0.68, 0.8, { turn: -1.1, tilt: H }); return { seed: [0.75, 0.2, 0.85], stem: [0.05, 0.5, 0.72], root: [0, -1.4, 0.72] }; };
const bean4 = p => { F.soil(p, 3.2, 2.0, 1.2); F.root(p, [0, -0.1, 0.66], 1.65, 1.0, 9); tube(p, [[0, -0.15, 0.66], [0, 0.6, 0.6], [0.02, 1.25, 0.55], [0, 1.85, 0.5]], 0.075, matte(0x7fa84c)); for (const k of [-1, 1]) { const g = grp(p, 0.42 * k, 1.05, 0.56); g.rotation.z = 0.35 * k; ball(g, 0, 0, 0, 0.4, 0.13, 0.22, matte(0xb9c468)); F.blade(p, [0.06 * k, 1.86, 0.5], 0.95, 0x5f9c40, k > 0 ? 0.25 : PI - 0.25, 0.28); } return { coty: [-0.5, 1.02, 0.6], leaf: [0.65, 2.05, 0.5], root: [0.05, -1.5, 0.68] }; };
const bean5 = p => { F.soil(p, 3.6, 1.2, 1.4); F.root(p, [0, -0.1, 0.78], 0.95, 1.2, 8); const q = F.beanPlant(p, 0, 0, 0, { h: 2.6, leaves: 6, len: 0.72 }); return { leaf: [0.8, 1.6, 0.3], stem: [0.05, 0.6, 0.1] }; };
const bean6 = p => { F.soil(p, 3.6, 1.2, 1.4); F.beanPlant(p, 0, 0, 0, { h: 2.7, leaves: 5, len: 0.72, flowers: 4 }); return { flower: [-0.42, 1.2, 0.4], leaf: [0.7, 2.2, 0.2] }; };
const bean7 = p => { F.soil(p, 3.6, 1.2, 1.4); F.beanPlant(p, 0, 0, 0, { h: 2.7, leaves: 5, len: 0.72, pods: 5 }); return { pod: [-0.42, 0.55, 0.45], leaf: [0.7, 2.2, 0.2] }; };
const podOpen = p => { const c = paint(0x86b64a, { roughness: 0.45 }); tube(p, [[-1.9, 0.35, -0.55], [-0.7, 0.2, -0.75], [0.7, 0.2, -0.72], [1.9, 0.42, -0.5]], 0.16, c); tube(p, [[-1.9, 0.35, -0.5], [-0.9, 0.22, 0.45], [0.6, 0.2, 0.6], [1.9, 0.42, -0.45]], 0.16, c); const s = new THREE.Shape(); s.moveTo(-1.85, 0.45); s.bezierCurveTo(-0.9, -0.75, 0.9, -0.82, 1.85, 0.42); s.bezierCurveTo(0.9, 0.9, -0.9, 0.95, -1.85, 0.45); const f = mesh(p, new THREE.ShapeGeometry(s, 40), matte(0xb8d27c), 0, 0.1, 0); f.rotation.x = -H; for (let i = 0; i < 4; i++) F.beanSeed(p, -1.05 + i * 0.7, 0.33, -0.05 + 0.04 * sin(i), 0.5, { turn: H }); tube(p, [[1.9, 0.42, -0.48], [2.3, 0.5, -0.55]], 0.05, matte(0x6fa04a)); return { seed: [0.35, 0.45, 0.1], shell: [-1.2, 0.3, 0.45] }; };
const germ = (p, kind) => {
  F.petri(p, 0, 0, 1.5, { wet: false });
  if (kind === 'wet') { cyl(p, 1.42, 1.42, 0.05, glass(0x6fc0e8, 0.3), 0, 0.2, 0); for (const [x, z, t] of [[-0.6, -0.35, 0.3], [0.45, -0.45, -0.4], [-0.25, 0.55, 0.9]]) F.beanSeed(p, x, 0.38, z, 0.66, { turn: t }); N(6, i => drop(p, -0.9 + i * 0.36, 0.27, 0.9 - 0.2 * (i % 2), 0.08, { flat: 0.6 })); }
  else if (kind === 'water') { cyl(p, 1.42, 1.42, 0.05, glass(0x6fc0e8, 0.3), 0, 0.2, 0); for (const [x, z, r] of [[-0.6, -0.35, 0], [0.45, -0.45, 0], [-0.25, 0.55, 0]]) sprouting(p, x, 0.38, z, 0.78); N(6, i => drop(p, -0.9 + i * 0.36, 0.27, 0.9 - 0.2 * (i % 2), 0.08, { flat: 0.6 })); }
  else for (const [x, z, t] of [[-0.6, -0.35, 0.3], [0.45, -0.45, -0.4], [-0.25, 0.55, 0.9]]) F.beanSeed(p, x, 0.36, z, 0.66, { turn: t });
  return { seed: [-0.25, 0.45, 0.55], cotton: [1.0, 0.22, 0.35] };
};
const germWater = p => germ(p, 'water');
const germDry = p => germ(p, 'dry');
const germWet = p => germ(p, 'wet');
// 상자를 덮는 중인 젖은 솜 접시(앞을 들어 속이 보이게)
const germBoxed = p => {
  germ(p, 'wet');
  const g = grp(p, 0, 0, -1.75); g.rotation.x = -0.9; const c = matte(0xc99b62), dark = matte(0xb58a55);
  box(g, 3.5, 0.1, 3.4, c, 0, 1.5, 1.7, 0.03); box(g, 3.5, 1.5, 0.1, dark, 0, 0.75, 0.05, 0.03); box(g, 3.5, 1.5, 0.1, c, 0, 0.75, 3.35, 0.03);
  for (const k of [-1, 1]) box(g, 0.1, 1.5, 3.4, dark, k * 1.7, 0.75, 1.7, 0.03);
  return {};
};
// 앞이 열린 냉장고 칸 속에 둔 젖은 솜 접시
const germCold = p => {
  const shell = paint(0xf6f8fa, { roughness: 0.28 }), inner = matte(0xd9eef7);
  box(p, 3.9, 0.3, 3.3, shell, 0, -0.55, 0, 0.1); box(p, 3.9, 0.3, 3.3, shell, 0, 2.35, 0, 0.1);
  for (const k of [-1, 1]) box(p, 0.24, 2.9, 3.3, shell, k * 1.83, 0.9, 0, 0.08);
  box(p, 3.5, 2.7, 0.1, inner, 0, 0.9, -1.56, 0.02);
  box(p, 3.42, 0.08, 3.0, glass(0xbfe4f2, 0.45), 0, -0.1, 0, 0.02);
  box(p, 0.8, 0.14, 0.16, paint(0x9fc3cf), 0, 2.12, -1.45, 0.04);
  const door = grp(p, 1.95, 0, 1.65); door.rotation.y = 0.55; box(door, 0.2, 3.2, 3.1, shell, 0.02, 0.9, 1.5, 0.08); for (const y of [0.15, 1.35]) { box(door, 0.34, 0.08, 2.5, inner, -0.22, y - 0.1, 1.5, 0.02); box(door, 0.07, 0.34, 2.5, glass(0xbfe4f2, 0.45), -0.37, y + 0.08, 1.5, 0.02); }
  const g = grp(p, -0.05, -0.04, 0.05); germ(g, 'wet');
  return {};
};
const potBoxed = p => { F.pot(p, 0, 0, 1.0); const g = grp(p, 0, 0, 0); g.rotation.y = -0.35; const c = matte(0xc99b62); box(g, 2.2, 3.6, 2.0, c, 0, 1.8, 0, 0.06); box(g, 2.22, 0.05, 0.4, matte(0xe7d3ad), 0, 3.63, 0, 0.01); return {}; };
const potOne = (p, kind) => {
  F.pot(p, 0, 0, 1.0);
  if (kind === 'good') F.beanPlant(p, 0, 1.1, 0, { h: 1.9, leaves: 5, len: 0.6 });
  else if (kind === 'dry') { F.beanPlant(p, 0, 1.1, 0, { h: 1.75, leaves: 4, len: 0.52, c: 0xb4a04a, stem: 0x9a9a50, droop: 0.85 }); N(7, i => { const a = i * 2.4, r = 0.6 * sqrt((i + 0.5) / 7); line(p, [r * cos(a), 1.16, r * sin(a)], [r * cos(a) + 0.2, 1.16, r * sin(a) + 0.08], matte(0x3f2c1c), 0.012); }); }
  else F.beanPlant(p, 0, 1.1, 0, { h: 2.6, leaves: 3, len: 0.34, c: PALE, stem: 0xe4e2b0 });
};
const potGood = p => { potOne(p, 'good'); return { leaf: [0.6, 2.4, 0.2], soil: [0.5, 1.12, 0.4] }; };
const potDry = p => { potOne(p, 'dry'); return { leaf: [0.6, 1.9, 0.2] }; };
const potDark = p => { potOne(p, 'dark'); const g = grp(p, 2.45, 0, -0.1); g.rotation.y = -0.25; const c = matte(0xc99b62); box(g, 1.7, 2.9, 1.5, c, 0, 1.45, 0, 0.05); box(g, 1.72, 0.05, 0.34, matte(0xe7d3ad), 0, 2.93, 0, 0.01); return { leaf: [0.3, 3.0, 0.2], box: [2.45, 2.0, 0.75] }; };
const dogFam = p => { F.dog(p, -0.6, -0.3, 1.25); F.dog(p, 1.45, 0.75, 0.56, { pup: true, turn: -0.7 }); F.dog(p, 2.65, 0.05, 0.5, { pup: true, turn: -2.4, c: 0xc98d4a }); F.dog(p, -2.0, 1.0, 0.54, { pup: true, turn: -0.2, c: 0xe8c48a }); return { mom: [0.2, 2.6, -0.3], pup: [1.8, 1.0, 0.9] }; };
const naiadW = p => { box(p, 3.8, 0.3, 1.8, matte(0xb89a6a), 0, -0.15, 0, 0.1); N(30, i => pebble(p, (seed(i + 2) - 0.5) * 3.4, 0.04, (seed(i + 9) - 0.5) * 1.5, 0.09 + 0.08 * seed(i))); for (const [x, z, h] of [[-1.6, -0.6, 2.0], [-1.35, -0.4, 1.4], [1.55, -0.6, 1.8]]) tube(p, [[x, 0, z], [x + 0.15, h * 0.5, z], [x - 0.05, h, z]], 0.05, matte(0x4f8a3c)); F.naiad(p, 0.25, 0.1, 0.2, 1.3); box(p, 3.8, 2.1, 1.8, glass(0x9fd4ee, 0.16), 0, 1.05, 0, 0.05); return { naiad: [0.5, 0.7, 0.3], water: [-0.9, 1.8, 0.9] }; };
const rbPupa = p => { F.soil(p, 3.8, 2.4, 1.2); const s = new THREE.Shape(); s.absellipse(0, 0, 1.5, 0.82, 0, 2 * PI); mesh(p, new THREE.ShapeGeometry(s, 64), matte(0x49301f), 0, -1.2, 0.625); F.beetlePupa(p, -0.15, -1.25, 0.95, 0.82); leaf(p, -1.1, 0.05, 0.2, 0.5, 0x8a6a34, [-H, 0, 0.8]); leaf(p, 0.9, 0.05, -0.1, 0.45, 0x9a7a3c, [-H, 0, -0.6]); return { horn: [1.15, -1.15, 1.0], body: [-0.7, -1.2, 1.3], room: [0.8, -1.75, 0.65] }; };
const measure = p => { F.blade(p, [-2.3, 0.02, -0.55], 4.4, 0x6fa84a, -0.04, 0.02, 0.6); F.caterpillar(p, [[-1.35, 0.3, -0.45], [-0.3, 0.34, -0.38], [0.6, 0.3, -0.45], [1.25, 0.34, -0.42]], 0.19); F.ruler(p, -0.05, 0.14, 0.55, 3.8, { marks: 3 }); return { larva: [0, 0.5, -0.4], ruler: [1.3, 0.2, 0.6] }; };
const cageS = p => { F.cage(p); const g = grp(p, -0.65, 0, 0); g.scale.setScalar(0.62); F.pot(g, 0, 0, 1.0); for (let i = 0; i < 7; i++) F.blade(g, [0, 1.15, 0], 1.35, i % 2 ? 0x6fa06a : 0x5c9060, i * 0.9, 0.35 + 0.12 * (i % 3), 0.85); F.caterpillar(p, [[-0.35, 1.02, 0.35], [-0.1, 1.08, 0.42], [0.15, 1.05, 0.45]], 0.06); const w = grp(p, 0.95, 1.75, 0.2); w.rotation.set(0.5, -0.4, 0.15); for (const k of [-1, 1]) { const a = ball(w, 0.27 * k, 0.12, 0, 0.3, 0.24, 0.025, matte(0xf6f5ec)); a.rotation.z = 0.55 * k; const b = ball(w, 0.2 * k, -0.17, 0, 0.21, 0.17, 0.022, matte(0xf1f0e2)); b.rotation.z = -0.3 * k; ball(w, 0.3 * k, 0.16, 0.03, 0.055, 0.055, 0.01, matte(0x4a4744)); } ball(w, 0, 0, 0.02, 0.055, 0.3, 0.055, matte(0x3a3532)); cyl(p, 0.3, 0.3, 0.06, matte(0xffffff), 0.85, 0.09, 0.5); cyl(p, 0.26, 0.26, 0.08, matte(0xe8d9a8), 0.85, 0.11, 0.5); return { net: [1.7, 2.3, -0.6], leaf: [-0.2, 1.0, 0.5], fly: [1.2, 1.95, 0.2] }; };
const winter = (p, snow) => {
  F.soil(p, 6.4, 1.9, 1.4, { crumbs: 150 });
  if (snow) { box(p, 6.4, 0.2, 1.4, matte(0xf4f7fa), 0, 0.09, 0, 0.1); N(40, i => ball(p, -3.0 + 6.0 * seed(i), 0.18, -0.55 + 1.1 * seed(i + 7), 0.22, 0.09, 0.2, matte(0xffffff))); }
  const dry = matte(0xa8884e), x = -1.6, y = snow ? 0.18 : 0.02;
  if (snow) { tube(p, [[x, y, 0.3], [x + 0.05, 0.75, 0.3], [x + 0.55, 1.15, 0.3], [x + 0.75, 0.75, 0.3]], 0.045, dry); for (const [a, b, c] of [[0.45, -0.55, 0.4], [0.8, 0.5, 0.35]]) tube(p, [[x + 0.02, a, 0.3], [x + b * 0.6, a + 0.12, 0.35], [x + b, a - c, 0.4]], 0.028, dry); for (const [a, b] of [[-0.55, 0.45], [0.55, 0.35], [0.9, 0.62], [-0.2, 0.62]]) F.beanSeed(p, x + a, 0.26, b, 0.2, { c: 0x6a4428, turn: a * 3, scar: false }); }
  else for (const [a, b] of [[-0.45, 0.2], [0.35, 0.35], [0.0, -0.1]]) { tube(p, [[x + a, 0, b], [x + a, 0.45, b]], 0.035, matte(0x9dbb5a)); for (const k of [-1, 1]) F.blade(p, [x + a, 0.45, b], 0.42, 0x79b24a, k > 0 ? 0 : PI, 0.35, 0.75); }
  const u = 1.45; F.root(p, [u, 0, 0.73], 1.55, 0.6, 7); for (let i = 0; i < 9; i++) F.blade(p, [u, y + 0.03, 0.3], snow ? 0.62 : 1.15, snow ? 0x6f8a42 : 0x4f8f3a, i * 0.7, snow ? 0.06 : 0.32, 0.34);
  if (!snow) { tube(p, [[u, 0.05, 0.3], [u + 0.1, 0.8, 0.3], [u + 0.05, 1.45, 0.3]], 0.04, matte(0x9a8a52)); for (let i = 0; i < 46; i++) { const a = i * 2.4, b = Math.acos(1 - 2 * (i + 0.5) / 46); ball(p, u + 0.05 + 0.3 * sin(b) * cos(a), 1.52 + 0.13 * cos(b), 0.3 + 0.3 * sin(b) * sin(a), 0.085, 0.06, 0.085, matte(i % 3 ? 0xf6c43a : 0xf2b21e)); } }
  return { dead: [x + 0.5, 1.05, 0.3], seeds: [x - 0.55, 0.26, 0.45], root: [u, -1.0, 0.73], leaf: [u + 0.5, y + 0.1, 0.45], sprout: [x + 0.35, 0.55, 0.35], flower: [u + 0.05, 1.8, 0.3] };
};
const winterS = p => winter(p, true);
const springS = p => winter(p, false);
const merian = p => { box(p, 5.6, 0.3, 3.2, matte(0xb98a52), 0, 0.15, 0, 0.08); const g = grp(p, -0.7, 0.3, 0.2); g.rotation.y = 0.14; for (const k of [-1, 1]) box(g, 1.55, 0.09, 2.2, matte(0xfaf3e2), 0.78 * k, 0.06, 0, 0.02); line(g, [0, 0.12, -1.08], [0, 0.12, 1.08], matte(0xc9bda5), 0.012); F.blade(g, [-1.35, 0.14, 0.3], 1.15, 0x6f9a48, 0.35, 0, 0.6); F.caterpillar(g, [[-1.1, 0.18, -0.55], [-0.75, 0.18, -0.65], [-0.35, 0.18, -0.5]], 0.085, 0x9fb244); const w = grp(g, 0.8, 0.14, -0.1); w.rotation.x = -H; for (const k of [-1, 1]) { const a = ball(w, 0.34 * k, 0.2, 0, 0.37, 0.28, 0.012, matte(0xe07a3a)); a.rotation.z = 0.55 * k; const b = ball(w, 0.25 * k, -0.26, 0, 0.26, 0.2, 0.012, matte(0xeca04a)); b.rotation.z = -0.35 * k; ball(w, 0.4 * k, 0.26, 0.02, 0.07, 0.07, 0.006, matte(0x2f2a26)); } ball(w, 0, -0.02, 0.02, 0.06, 0.42, 0.02, matte(0x2f2a26)); const b = grp(p, 1.65, 0.3, 0.2); cyl(b, 0.34, 0.34, 0.6, glass(0x9fd4ee, 0.35), 0, 0.3, 0); for (const [a, c] of [[-0.12, -0.25], [0.1, 0.2]]) { tube(b, [[a, 0.1, 0], [a + c, 1.55, c * 0.4]], 0.035, matte(0x8a5a32)); ball(b, a + c * 1.07, 1.64, c * 0.43, 0.06, 0.14, 0.06, matte(a < 0 ? 0xc4463a : 0x2f7a56)); } magnifier(p, 1.55, 0.45, 1.05, { s: 0.34, rot: 0.6 }).rotation.x = -H; return { book: [-1.4, 0.45, 0.6] }; };
const lotusSeed = (p, x, y, z, s = 1, open = false) => { ball(p, x, y, z, 0.3 * s, 0.2 * s, 0.2 * s, paint(0x3a2c24, { roughness: 0.5 })); ball(p, x + 0.3 * s, y, z, 0.05 * s, 0.05 * s, 0.05 * s, matte(0x1f1813)); if (open) { tube(p, [[x - 0.2 * s, y + 0.1 * s, z], [x - 0.42 * s, y + 0.55 * s, z], [x - 0.3 * s, y + 0.95 * s, z]], 0.05 * s, matte(0xbfd078)); F.blade(p, [x - 0.3 * s, y + 0.95 * s, z], 0.55 * s, 0x6f9a44, 0.2, 0.3, 0.85); } };
const dig = p => { const cs = [0xa07550, 0x86603e, 0x6b4a32, 0x4d3726]; cs.forEach((c, i) => box(p, 5.0, 0.62, 1.6, matte(c), 0, -0.31 - 0.62 * i, 0, 0.05)); box(p, 5.0, 0.12, 1.6, matte(0x88ad55), 0, 0.04, 0, 0.04); N(80, i => ball(p, -2.4 + 4.8 * seed(i), -0.1 - 2.3 * seed(i + 3), 0.81, 0.05, 0.04, 0.02, matte([0x8f6440, 0x5c4030, 0xb89066][i % 3]))); for (const [x, y, t] of [[-0.55, -2.1, 0], [0.05, -2.17, 0], [0.65, -2.07, 0]]) lotusSeed(p, x, y, 0.88, 0.85); N(14, i => tube(p, [[-2.2 + 4.4 * seed(i + 5), 0.1, -0.5 + seed(i + 8)], [-2.2 + 4.4 * seed(i + 5) + 0.05, 0.32 + 0.15 * seed(i), -0.5 + seed(i + 8)]], 0.02, matte(0x5f8a3a))); return { seed: [0.05, -2.1, 1.0], mud: [-1.7, -2.1, 0.82], top: [1.6, 0.05, 0.6] }; };
const oldSprout = p => { cyl(p, 1.3, 1.1, 0.5, glass(0x9fd4ee, 0.35), 0, 0.25, 0); cyl(p, 1.2, 1.05, 0.05, glass(0x6fc0e8, 0.5), 0, 0.42, 0); lotusSeed(p, 0.15, 0.55, 0.1, 1.5, true); return { seed: [0.5, 0.55, 0.3] }; };
const observe = p => { box(p, 3.4, 0.16, 1.7, matte(0xc99b62), 0.6, 1.15, 0.5, 0.05); for (const x of [-0.9, 2.1]) for (const z of [-0.15, 1.15]) box(p, 0.14, 1.1, 0.14, matte(0xa97440), x, 0.55, z, 0.03); child(p, -1.6, 0.4, { turn: 0.9, shirt: 0x2f7a56, chest: [0, 1.6, 0.1], head: [0, 2.15, 0.22], hands: [[-0.35, 1.35, 0.75], [0.35, 1.4, 0.8]], tilt: 0.25 }); const g = grp(p, 1.1, 1.23, 0.45); g.scale.setScalar(0.55); F.cage(g); F.blade(g, [-1.2, 0.3, 0.3], 2.2, 0x6fa06a, 0.2, 0.15, 0.8); F.caterpillar(g, [[-0.6, 0.62, 0.3], [-0.1, 0.66, 0.3], [0.5, 0.6, 0.3]], 0.14); const n = grp(p, -0.25, 1.26, 1.0); n.rotation.y = -0.2; box(n, 0.9, 0.05, 0.7, matte(0xfaf3e2), 0, 0, 0, 0.01); pencil(n, 0.55, 0.06, 0, 0.8, 0.045); return {}; };
const disc = (g, r, cols, gap = false) => { cols.forEach((c, i) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(r * cos(i * H), r * sin(i * H)); s.absarc(0, 0, r, i * H, (i + 1) * H, false); s.lineTo(0, 0); if (gap && i === 0) return; const m = mesh(g, new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false, curveSegments: 40 }), matte(c)); m.rotation.x = -H; }); };
const QC = [0xf6e3ae, 0xcfe4c4, 0xd6e4f4, 0xf3d3c4];
const divide = (g, r, y) => { for (let i = 0; i < 4; i++) line(g, [0, y, 0], [r * cos(i * H), y, -r * sin(i * H)], matte(0x6b5a40), 0.016); };
const icons = (g, y, r) => { const at = i => [r * cos(i * H + PI / 4), y, -r * sin(i * H + PI / 4)]; let q = at(0); ball(g, q[0], y + 0.06, q[2], 0.14, 0.11, 0.14, paint(0xf6e27a)); q = at(1); F.caterpillar(g, [[q[0] - 0.4, y + 0.11, q[2]], [q[0], y + 0.11, q[2] + 0.12], [q[0] + 0.35, y + 0.11, q[2]]], 0.1); q = at(2); ball(g, q[0], y + 0.12, q[2], 0.42, 0.14, 0.18, paint(0xa9bc5a)); ball(g, q[0] + 0.3, y + 0.14, q[2], 0.16, 0.12, 0.13, paint(0x94a84c)); q = at(3); for (const k of [-1, 1]) { ball(g, q[0] + 0.24 * k, y + 0.05, q[2] - 0.1, 0.26, 0.03, 0.22, matte(0xffffff)); ball(g, q[0] + 0.17 * k, y + 0.05, q[2] + 0.18, 0.17, 0.03, 0.15, matte(0xf4f2e6)); ball(g, q[0] + 0.3 * k, y + 0.09, q[2] - 0.13, 0.05, 0.02, 0.05, matte(0x4a4744)); } ball(g, q[0], y + 0.08, q[2], 0.05, 0.05, 0.34, matte(0x3a3532)); };
const make1 = p => { const g = grp(p, 0, 0.05, 0); disc(g, 1.8, QC); divide(g, 1.8, 0.09); const c = grp(p, 2.35, 0.1, 0.5); c.rotation.y = 0.6; torus(c, 0.2, 0.06, paint(0x2f6b4a), -0.5, 0, 0.3).rotation.x = H; torus(c, 0.2, 0.06, paint(0x2f6b4a), -0.5, 0, -0.3).rotation.x = H; for (const k of [-1, 1]) line(c, [-0.35, 0, 0.18 * k], [0.8, 0, -0.14 * k], metal(0xb9c2c0), 0.055); return {}; };
const make2 = p => { const g = grp(p, 0, 0.05, 0); disc(g, 1.8, QC); divide(g, 1.8, 0.09); icons(g, 0.1, 1.08); pencil(p, 2.3, 0.14, 0.5, 1.7, 0.11); return {}; };
const make3 = p => { const g = grp(p, 0, 0.05, 0); disc(g, 1.8, QC); divide(g, 1.8, 0.09); icons(g, 0.1, 1.08); const t = grp(p, 0, 1.1, 0); disc(t, 1.8, [0x2f7a56, 0x2f7a56, 0x2f7a56, 0x2f7a56], true); cyl(t, 0.14, 0.14, 0.12, metal(0xd9b85a), 0, 0.12, 0); line(p, [0, 0.1, 0], [0, 1.1, 0], metal(0xb9a06a), 0.04); return { pin: [0, 1.25, 0], window: [1.0, 1.1, -0.8] }; };
const wheel = p => { const g = grp(p, 0, 0.05, 0); disc(g, 1.95, QC); icons(g, 0.1, 1.15); const t = grp(p, 0, 0.5, 0); disc(t, 1.82, [0x2f7a56, 0x2f7a56, 0x2f7a56, 0x2f7a56], true); cyl(t, 0.16, 0.16, 0.14, metal(0xd9b85a), 0, 0.12, 0); return { pin: [0, 0.5, 0], window: [1.05, 0.2, -1.05], cover: [-0.9, 0.4, 0.5] }; };
const seeds4 = p => { const at = [[-3.0, 0], [-1.0, 0], [1.0, 0], [3.0, 0]]; for (const [x] of at) cyl(p, 0.86, 0.9, 0.1, matte(0xf4eee0), x, 0.05, 0); for (const [a, b, t] of [[-0.3, -0.2, 0.5], [0.28, 0.22, -0.3]]) F.beanSeed(p, -3.0 + a, 0.25, b, 0.6, { turn: t }); for (const [a, b, t] of [[-0.25, -0.2, 0.4], [0.3, 0.05, -0.5], [-0.1, 0.35, 2.4]]) F.cornSeed(p, -1.0 + a, 0.24, b, 0.8, t); for (const [a, b, t] of [[-0.3, -0.1, 0.3], [0.1, 0.2, -0.4], [0.36, -0.25, 0.9]]) F.sunSeed(p, 1.0 + a, 0.22, b, 0.82, t); for (const [a, b] of [[-0.3, -0.2], [0.15, -0.05], [-0.1, 0.3], [0.38, 0.28], [0.3, -0.32]]) F.balsamSeed(p, 3.0 + a, 0.23, b, 0.85); return { bean: [-3.0, 0.3, 0.2], corn: [-1.0, 0.3, 0.3], sun: [1.0, 0.3, 0.2], balsam: [3.0, 0.3, 0.2] }; };

const onWater = (p, r = 2.1) => { cyl(p, r, r, 0.08, matte(0xbfe3ee), 0, 0.0, 0); torus(p, r, 0.05, matte(0x8fc4d6), 0, 0.04, 0).rotation.x = H; };
const eggS = p => { F.blade(p, [-2.4, 0, 0.1], 4.8, 0x5f9c40, 0, 0.0, 0.62); F.butterflyEgg(p, 0, 0.02, 0.15, 1.15); return { egg: [0.4, 1.4, 0.4] }; };
const frogEggS = p => { onWater(p); F.frogEggs(p); return {}; };
const tad1 = p => { onWater(p); const g = grp(p, 0.55, 0, 0); F.tadpole(g); return {}; };
const tad2 = p => { onWater(p); const g = grp(p, 0.55, 0, 0); F.tadpole(g, { hind: true }); return {}; };
const tad3 = p => { onWater(p); const g = grp(p, 0.2, 0, 0); F.tadpole(g, { hind: true, front: true, tail: 0.6 }); return {}; };
const frogS = p => { cyl(p, 1.9, 1.9, 0.07, matte(0x86b85a), 0, 0, 0); line(p, [0, 0.05, 0], [-1.85, 0.05, 0.2], matte(0xa8cf7c), 0.02); const g = grp(p, -0.1, 0.02, 0); g.scale.setScalar(1.15); g.rotation.y = -0.55; F.frog(g); return {}; };
export const SCENES = {
  'egg': one(eggS, { elev: 0.22, turn: -0.2, view: [5.6, 3.4], look: [0, 0.9, 0] }),
  'frog-egg': one(frogEggS, { elev: 0.95, turn: 0, view: [4.8, 4], look: [0, 0.2, 0], ground: 0 }),
  'tad1': one(tad1, { elev: 0.95, turn: 0, view: [4.8, 4], look: [0, 0.2, 0], ground: 0 }),
  'tad2': one(tad2, { elev: 0.95, turn: 0, view: [4.8, 4], look: [0, 0.2, 0], ground: 0 }),
  'tad3': one(tad3, { elev: 0.95, turn: 0, view: [4.8, 4], look: [0, 0.2, 0], ground: 0 }),
  'frog': one(frogS, { elev: 0.5, turn: 0, view: [4.8, 4], look: [0, 0.5, 0], ground: 0 }),
  'seeds4': one(seeds4, { elev: 0.7, turn: -0.08, view: [9, 3.4], look: [0, 0.2, 0] }),
  'seed-cut': one(seedCut, { elev: 0.85, turn: -0.08, view: [6.4, 3.6], look: [0, 0.2, 0] }),
  'bean1': cut(bean1),
  'bean2': cut(bean2),
  'bean3': cut(bean3),
  'bean4': cut(bean4, { view: [6, 6.6], look: [0, 0.2, 0] }),
  'bean5': cut(bean5, { view: [6, 6], look: [0, 0.9, 0] }),
  'bean6': cut(bean6, { view: [6, 6], look: [0, 0.9, 0] }),
  'bean7': cut(bean7, { view: [6, 6], look: [0, 0.9, 0] }),
  'pod-open': one(podOpen, { elev: 0.75, turn: -0.15, view: [6, 3.4], look: [0, 0.2, 0] }),
  'germ-water': one(germWater, { elev: 0.62, view: [4.6, 3.4], look: [0, 0.2, 0] }),
  'germ-dry': one(germDry, { elev: 0.62, view: [4.6, 3.4], look: [0, 0.2, 0] }),
  'germ-wet': one(germWet, { elev: 0.62, view: [4.6, 3.4], look: [0, 0.2, 0] }),
  'germ-boxed': one(germBoxed, { elev: 0.5, turn: -0.25, view: [8.2, 7.2], look: [0, 1.5, -0.3] }),
  'germ-cold': one(germCold, { elev: 0.34, turn: -0.3, view: [11, 9], look: [0.6, 0.6, 0.9], ground: 0 }),
  'pot-boxed': one(potBoxed, { view: [5.4, 5], look: [0, 1.7, 0] }),
  'pot-good': one(potGood, { view: [5.4, 5], look: [0, 1.7, 0] }),
  'pot-dry': one(potDry, { view: [5.4, 5], look: [0, 1.7, 0] }),
  'pot-dark': one(potDark, { view: [7.6, 5.4], look: [0.9, 1.9, 0] }),
  'dog-family': one(dogFam, { elev: 0.3, turn: -0.1, view: [8, 5], look: [0.2, 1.1, 0] }),
  'naiad': one(naiadW, { elev: 0.3, turn: -0.2, view: [6, 4.4], look: [0, 0.9, 0] }),
  'rb-pupa': cut(rbPupa, { view: [5.6, 3.8], look: [0, -1.1, 0] }),
  'measure': one(measure, { elev: 0.8, turn: -0.08, view: [6, 3.4], look: [0, 0.1, 0] }),
  'cage': one(cageS, { elev: 0.28, turn: -0.4, view: [6.6, 4.8], look: [0, 1.4, 0] }),
  'winter': cut(winterS, { view: [8, 4.8], look: [0, -0.3, 0] }),
  'spring': cut(springS, { view: [8, 5.2], look: [0, -0.1, 0] }),
  'merian': one(merian, { elev: 0.75, turn: -0.15, view: [7.4, 5], look: [0, 0.5, 0] }),
  'dig': cut(dig, { view: [6.4, 4.4], look: [0, -1.1, 0] }),
  'old-sprout': one(oldSprout, { elev: 0.3, view: [4, 3.6], look: [0, 0.9, 0] }),
  'observe': one(observe, { elev: 0.3, turn: -0.28, view: [7, 4.6], look: [0, 1.4, 0.3] }),
  'make1': one(make1, { elev: 0.85, turn: -0.1, view: [7, 4.4], look: [0.4, 0, 0] }),
  'make2': one(make2, { elev: 0.85, turn: -0.1, view: [7, 4.4], look: [0.4, 0, 0] }),
  'make3': one(make3, { elev: 0.55, turn: -0.2, view: [6, 4.6], look: [0, 0.6, 0] }),
  'wheel': one(wheel, { elev: 0.9, turn: -0.1, view: [5.6, 4.4], look: [0, 0.1, 0] }),
};
