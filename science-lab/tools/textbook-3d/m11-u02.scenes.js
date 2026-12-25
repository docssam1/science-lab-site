// 중등 1-1 2단원 「생물의 구성과 다양성」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as M from './parts-m11-u02.js';
import * as B from './parts-s51-u04.js';
import * as F from './parts-life.js';
import * as L from './parts-m11-u02-life.js';
import * as A from './parts-m11-u02-body.js';
import { seed, ball, drop } from './parts-water.js';
import { N, land, fbm, ss, pebble, reeds, grass } from './parts-land.js';
import { SCENES as S41 } from './s41-u04.scenes.js';
import { SCENES as S61 } from './s61-u03.scenes.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [9, 7], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const cellShot = (build, o = {}) => one(build, { elev: 0.98, turn: 0, view: [6.4, 5.4], look: [0, -0.2, 0], ground: 0.16, px: 240, ...o });
const organelle = (build, w, h, o = {}) => cellShot(build, { view: [w, h], px: 240, ...o });
const front = (build, o = {}) => one(build, { elev: 0, turn: 0, view: [8, 5], look: [0, 0, 0], ground: 0, px: 220, ...o });
const sys = build => front(p => { const at = build(p); A.silhouette(p); return at; }, { view: [5, 10.6], look: [0, 5.0, 0], px: 222 });
const step = build => one(build, { elev: 0.55, turn: -0.18, view: [8, 6], look: [-0.1, 0.7, 0], px: 180 });
const sample = p => { M.slideGlass(p); M.film(p, -0.2, 0, 1.1); };
const S0 = 0.135;

// ── 온실 생태 정원 (여는 쪽의 거의 정사각형 칸에 맞춘 구도)
const garden = p => {
  p.parent.background = new THREE.Color(0xdcefe8);
  const pond = (x, z) => Math.hypot((x + 1.4) / 3.15, (z - 3.0) / 2.25) + 0.1 * fbm(x * 1.2, z * 1.2);
  const before = p.children.length;
  land(p, { w: 24, d: 18, n: 340, base: -1.4, h: (x, z) => 0.08 * fbm(x, z) + 0.12 - 0.95 * ss(1.04, 0.8, pond(x, z)), water: () => -0.02, wcolor: (x, z) => new THREE.Color(0x3f97b0).lerp(new THREE.Color(0x8fd0d4), 0.5 + 2 * fbm(x * 2, z * 2)), color: (x, z) => new THREE.Color(pond(x, z) < 1 ? 0x8a9a72 : Math.abs(z - 6.3 + 0.4 * sin(x * 0.5)) < 0.55 && x > 0.6 ? 0xd8cbaa : 0x8fb560).lerp(new THREE.Color(0x6c9a46), pond(x, z) < 1 ? 0 : 0.5 + 2.2 * fbm(x * 2.4, z * 2.4)) });
  // 물은 비치게 해 물고기가 수면 아래에 보이게 한다.
  for (const o of p.children.slice(before)) if (o.userData.noShadow) { o.material.transparent = true; o.material.opacity = 0.5; o.material.depthWrite = false; o.renderOrder = 2; }
  const fr = paint(0xf4f6f2);
  box(p, 22, 1.0, 0.3, matte(0xc4b49a), 0, 0.5, -4.6, 0.03);
  for (let i = -6; i <= 6; i++) box(p, 0.1, 5.4, 0.12, fr, i * 1.8, 3.6, -4.6, 0.02);
  for (const y of [1.05, 3.5, 6.0]) box(p, 22, 0.1, 0.14, fr, 0, y, -4.6, 0.02);
  for (let i = 0; i < 17; i++) M.roundTree(p, -10 + 1.25 * i + 0.3 * seed(i + 1), 0.1, -7.6 - 1.1 * (i % 2), 2.3 + 1.0 * seed(i + 9), false);
  for (let i = 0; i < 26; i++) { const x = -9 + 18 * seed(i + 70), z = -4.0 + 0.6 * seed(i + 71); ball(p, x, 0.25, z, 0.55, 0.42 + 0.34 * seed(i), 0.45, matte([0x4f8a3a, 0x6aa24a, 0x3f7634][i % 3])); if (i % 3 === 0) N(5, k => ball(p, x + 0.3 * cos(k * 2.4), 0.6 + 0.25 * seed(i), z + 0.42, 0.09, 0.09, 0.05, matte([0xf2c22e, 0xd86a8a, 0xf4f1ea][Math.floor(i / 3) % 3]))); }
  cyl(p, 0.18, 0.3, 3.2, matte(0x7b5535), -4.3, 1.6, -2.0, 12); for (const [x, y, z] of [[-0.5, 3.4, 0], [0.6, 3.6, 0.1], [0, 4.2, 0]]) line(p, [-4.3, 2.4, -2.0], [-4.3 + x, y, -2.0 + z], matte(0x7b5535), 0.11);
  M.scatterLeaves(p, N(1500, i => { const a = i * 2.4, v = 1 - 2 * (i + 0.5) / 1500, q = Math.sqrt(1 - v * v), k = 0.65 + 0.4 * seed(i + 3); return [-4.3 + 1.5 * q * cos(a) * k, 4.2 + 1.15 * v * k, -2.0 + 1.2 * q * sin(a) * k, 0.24]; }), [0x5c9a33, 0x72ae40, 0x4a8a2c]);
  for (let i = 0; i < 52; i++) { const a = 6.283 * i / 52, x = -1.4 + 3.2 * cos(a), z = 3.0 + 2.3 * sin(a); pebble(p, x, 0.12, z, 0.14 + 0.13 * seed(i), [0xb5aa98, 0x98918a, 0xcfc4ae][i % 3]); }
  M.fern(p, -4.9, 0.12, 0.8, 0.95, 0.4); M.fern(p, -3.2, 0.12, -0.6, 0.85, 2); M.fern(p, -0.9, 0.12, -1.3, 1.1, 1.1); M.fern(p, 4.9, 0.1, 1.6, 0.85, 3);
  const mg = grp(p, -4.3, 0.08, 5.0); mg.scale.setScalar(0.62); M.moss(mg);
  const rg = grp(p, 1.9, 0.08, 1.9); rg.scale.setScalar(0.55); M.moss(rg);
  for (const [x, y, z, r, a] of [[-2.7, 0.01, 4.0, 0.66, 0], [-2.4, 0.01, 1.8, 0.46, 2], [0.1, 0.01, 4.1, 0.5, 4], [-3.4, 0.01, 2.7, 0.36, 1]]) M.lilyPad(p, x, y, z, r, a);
  M.frog(p, -2.7, 0.04, 4.0, 1.05, 0.55);
  for (const [x, z, a] of [[-0.9, 3.5, 0.35], [-1.7, 2.4, 3.3]]) M.fish(p, x, -0.24, z, 1.05, 0x6f6a3c, a);
  M.dragonfly(p, -0.8, 2.6, 2.0, 0.85, 0.5);
  reeds(p, -4.0, 0.05, 1.7, 3.0); reeds(p, 0.3, 0.05, 0.9, 2.6); reeds(p, -2.6, 0.05, 0.7, 2.8);
  const lg = grp(p, 2.3, 0.42, 4.1); lg.rotation.y = 0.5; const lm = cyl(lg, 0.34, 0.37, 1.9, matte(0x7a5a3c), 0, 0, 0, 16); lm.rotation.z = H; for (const k of [-1, 1]) { const e = cyl(lg, 0.32, 0.32, 0.04, matte(0xd9b07c), k * 0.97, 0, 0, 16); e.rotation.z = H; }
  F.shroom(p, 1.85, 0.66, 4.3, 0.3, { cap: ['#9a5a2a', '#d99a5a'] }); F.shroom(p, 2.5, 0.66, 4.0, 0.38, { cap: ['#9a5a2a', '#d99a5a'] }); F.shroom(p, 3.7, 0.1, 4.3, 0.42, { cap: ['#c23a2a', '#e8604a'], spots: 14 });
  const t = grp(p, 2.55, 0.1, -0.3); t.rotation.y = -0.1; t.scale.setScalar(1.12);
  box(t, 4.2, 0.18, 1.9, matte(0xc79058, { roughness: 0.6 }), 0, 1.25, 0, 0.05); for (const x of [-1.9, 1.9]) for (const z of [-0.75, 0.75]) box(t, 0.18, 1.2, 0.18, matte(0x9a6b3c), x, 0.6, z, 0.03); for (const z of [-0.75, 0.75]) box(t, 3.9, 0.14, 0.08, matte(0x9a6b3c), 0, 1.08, z, 0.02);
  const sc = grp(t, 0.85, 1.34, -0.1); sc.scale.setScalar(0.52); sc.rotation.y = 0.35; M.scope(sc);
  const lp = grp(t, -0.85, 1.43, 0.35); lp.scale.setScalar(1.15); lp.rotation.x = 0.35; torus(lp, 0.42, 0.07, paint(0x2f6b4a), 0, 0, 0).rotation.x = H; M.hush(cyl(lp, 0.4, 0.4, 0.03, M.soft(0xbfe2ec, 0.6), 0, 0, 0)); line(lp, [0.38, 0, 0.2], [1.0, 0, 0.52], matte(0x2f3a36), 0.095);
  lathe(grp(t, -1.55, 1.34, -0.35), [[0, 0.03], [0.42, 0.03], [0.46, 0.2], [0.49, 0.2], [0.45, 0.0], [0, 0]], M.soft(0xb9dcea, 0.7), 0, 0, 0, 40); M.scatterLeaves(t, [[-1.55, 1.42, -0.35, 0.36]], [0x5c9a33]);
  const bare = (x, z) => pond(x, z) < 1.16 || (x > 0.2 && x < 5 && z < 0.9 && z > -1.5) || (Math.abs(z - 6.3 + 0.4 * sin(x * 0.5)) < 0.6 && x > 0.6);
  grass(p, [-9, 9, -3.6, 8.4], { n: 4600, size: 0.19, h: () => 0.07, skip: bare });
  for (let i = 0; i < 420; i += 7) { const x = -7 + 14 * seed(i + 300), z = -3.0 + 11 * seed(i + 600); if (bare(x, z)) continue; line(p, [x, 0.05, z], [x, 0.34, z], matte(0x6f9c3c), 0.014); ball(p, x, 0.34, z, 0.08, 0.06, 0.08, matte([0xf7f2e4, 0xf2c22e, 0xc77ab4][i % 3])); }
  return { pond: [-1.4, 0, 3.0], frog: [-2.7, 0.6, 4.2], dragonfly: [-0.8, 2.65, 2.0], fish: [-0.9, -0.24, 3.5], moss: [-4.3, 0.55, 5.0], fern: [-0.9, 1.2, -1.3], mushroom: [2.5, 1.3, 4.0], tree: [-4.3, 4.5, -2.0], scope: [3.5, 3.3, -0.4], loupe: [1.6, 1.7, 0.1] };
};

export const SCENES = {
  'cell-animal': cellShot(p => { const g = grp(p, 0, 0.82, 0); const a = M.animalCell(g); return Object.fromEntries(Object.entries(a).map(([k, [x, y, z]]) => [k, [x, y + 0.82, z]])); }, { look: [0, 0.55, 0] }),
  'cell-plant': cellShot(p => { const g = grp(p, 0, 0.95, 0); const a = M.plantCell(g); return Object.fromEntries(Object.entries(a).map(([k, [x, y, z]]) => [k, [x, y + 0.95, z]])); }, { look: [0, 0.55, 0] }),
  'nucleus': organelle(p => { const a = M.nucleusCut(grp(p, 0, 1.7, 0)); return Object.fromEntries(Object.entries(a).map(([k, [x, y, z]]) => [k, [x, y + 1.7, z]])); }, 4.6, 4.6, { look: [0, 1.0, 0] }),
  'mitochondrion': organelle(p => { const a = M.mitoCut(grp(p, 0, 1.0, 0)); return Object.fromEntries(Object.entries(a).map(([k, [x, y, z]]) => [k, [x, y + 1.0, z]])); }, 5, 3.6, { look: [0, 0.6, 0] }),
  'chloroplast': organelle(p => { const a = M.chloroCut(grp(p, 0, 0.9, 0)); return Object.fromEntries(Object.entries(a).map(([k, [x, y, z]]) => [k, [x, y + 0.9, z]])); }, 5.2, 4, { look: [0, 0.6, 0] }),
  'rbc': one(p => { M.rbc(p, -1.5, 0.55, -0.7, 1.15, [0.55, 0, 0.25]); M.rbc(p, 0.9, 0.6, -0.95, 1.15, [0.9, 0.3, -0.3]); M.rbc(p, -0.4, 0.32, 1.0, 1.15, [0.12, 0, 0]); M.rbcHalf(p, 2.05, 0.6, 0.55, 1.2); return { top: [-0.4, 0.45, 1.0], center: [-1.5, 0.66, -0.66], cut: [2.05, 0.65, 0.6], thin: [2.05, 0.6, 0.57] }; }, { elev: 0.55, turn: 0, view: [8, 5.4], look: [0.2, 0.5, 0], px: 210 }),
  'neuron': front(p => M.neuron(p), { view: [8.6, 4.4], look: [0, 0, 0], px: 230 }),
  'epithelium': cellShot(p => M.epithelium(p), { view: [8, 5.6], look: [0, 0, 0], elev: 0.95 }),
  'muscle-cell': front(p => M.spindle(p, 0, 0, 0, 7.2, 0.55), { view: [8, 2.6], px: 240, elev: 0.18 }),
  'muscle-tissue': one(p => M.muscleTissue(p), { elev: 0.62, turn: -0.22, view: [10.4, 6.4], look: [0, 0.5, 0], px: 180 }),
  'stomach': front(p => { B.stomach(p); B.pipe(p, [[0, 7.35, 0], [0, 6.85, 0.02], [0.13, 6.45, 0.08]], 0.085, B.flesh(0xd99a7a)); B.duodenum(p); return { wall: [0.55, 6.1, 0.4], eso: [0, 7.0, 0.1], duo: [-0.27, 5.5, 0.3] }; }, { view: [2.8, 2.7], look: [0.15, 6.25, 0], px: 420 }),
  'stomach-cut': front(p => A.stomachCut(p), { view: [5.6, 7], look: [0.45, 2.7, 0], px: 236, elev: 0.1 }),
  'digestive': sys(p => { A.digestion(p); return { mouth: [0, 8.93, 0.6], eso: [0, 7.5, 0], liver: [-0.62, 6.2, 0.4], stomach: [0.55, 6.1, 0.4], small: [0.15, 5.05, 0.4], large: [-0.7, 5.15, 0.3], anus: [0, 4.24, 0] }; }),
  'circulatory': sys(p => { A.circulation(p); return { heart: [0.2, 6.6, 0.5], vessel: [-1.4, 6.6, 0], leg: [0.55, 2.9, 0] }; }),
  'respiratory': sys(p => { A.breathing(p); return { nose: [0, 9.05, 0.6], trachea: [0, 7.9, 0.1], bronchus: [-0.2, 7.0, 0.1], lung: [-0.75, 6.65, 0.3] }; }),
  'excretory': sys(p => { A.excretion(p); return { kidney: [-0.55, 5.75, 0.1], ureter: [0.25, 5.15, 0.1], bladder: [0.1, 4.55, 0.4] }; }),
  'human-body': front(p => A.person(p), { view: [5, 10.6], look: [0, 5.0, 0], px: 222 }),
  'epidermal-cell': cellShot(p => { M.epiCell(p, 0, 0, 4.4, 1.7, { seedN: 3 }); return { wall: [0.4, 0.32, 0.82], nucleus: [(seed(3) - 0.5) * 2.2, 0.3, (seed(7) - 0.5) * 0.68] }; }, { view: [5.6, 2.8], look: [0, 0.1, 0], elev: 0.95 }),
  'epidermis': cellShot(p => M.epidermis(p), { view: [11.4, 5], look: [0, 0.1, 0], elev: 0.95, px: 160 }),
  'leaf': one(p => L.leafFig(p), { elev: 0.95, turn: 0, view: [8.6, 4.6], look: [-0.5, 0.4, 0], px: 220 }),
  'leaf-vein': one(p => { const g = grp(p, 0, 0.02, 0); const at = M.leafSection(g); g.traverse(o => { if (!o.isMesh || /Cylinder|Torus|Circle/.test(o.geometry.type)) return; o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.13; o.material.depthWrite = false; o.castShadow = false; o.userData.noShadow = true; }); return at; }, { elev: 0.34, turn: -0.3, view: [8.6, 5.4], look: [0, 1.6, 0], px: 230 }),
  'leaf-section': one(p => { const g = grp(p, 0, 0.02, 0); return M.leafSection(g); }, { elev: 0.34, turn: -0.3, view: [8.6, 5.4], look: [0, 1.6, 0], px: 230 }),
  'whole-plant': front(p => L.wholePlant(p), { view: [6, 7.2], look: [0, 1.45, 0], px: 210, elev: 0.06 }),

  'microscope': one(p => M.scope(p), { elev: 0.14, turn: 0.12, view: [10, 8], look: [0.3, 2.9, 0], px: 200 }),
  'slide-water': step(p => { M.slideGlass(p); M.film(p, -0.2, 0, 1.1, 0xc9bd62); M.pipette(p, -0.55, 0.9, 0.0); drop(p, -0.42, 0.55, 0, 0.11); M.puddle(p, -0.2, 0, 0.36); return { dropper: [-1.3, 2.2, 0], drop: [-0.42, 0.55, 0], specimen: [0.2, 0.17, 0.2], slide: [1.0, 0.13, 0.8] }; }),
  'slide-cover': step(p => { sample(p); M.puddle(p, -0.2, 0, 0.72, 0x8fd0ee, 0.35); M.cover(p, -0.85, 0.17, 0, 0.56); M.needle(p, [0.24, 0.84, 0], [2.3, 2.0, 0.35]); return { cover: [-0.3, 0.55, 0.65], needle: [1.4, 1.5, 0.2], water: [-0.3, 0.2, 0.45] }; }),
  'slide-stain': step(p => { sample(p); M.cover(p, -0.85, 0.2, 0, 0); M.pipette(p, -1.02, 0.55, 0.0, { fill: 0xa3123f, o: 0.95 }); M.puddle(p, -0.95, 0, 0.3, 0xb01e50, 0.8); ball(p, -0.97, 0.36, 0, 0.055, 0.07, 0.055, M.soft(0xb01e50, 0.95)); return { dropper: [-1.7, 1.8, 0], stain: [-1.0, 0.2, 0.2], cover: [0.4, 0.22, 0.65] }; }),
  'slide-filter': step(p => { sample(p); M.cover(p, -0.85, 0.2, 0, 0); M.puddle(p, -0.95, 0, 0.26, 0xb01e50, 0.55); M.filterPaper(p, 1.13, 0.0, 'rgba(176,30,80,.7)'); return { paper: [1.6, 0.22, 0.3], cover: [-0.6, 0.22, 0.65], stain: [-1.0, 0.2, 0.2] }; }),
  'toothpick': step(p => { M.slideGlass(p); M.puddle(p, -0.3, 0, 0.55); M.toothpick(p, [-0.25, 0.2, 0.02], [2.1, 1.35, 0.3]); ball(p, -0.26, 0.21, 0.02, 0.1, 0.035, 0.07, M.soft(0xf6e6e0, 0.95)); return { pick: [1.3, 0.95, 0.2], cells: [-0.26, 0.22, 0.02], slide: [-1.6, 0.13, 0.8] }; }),
  'swab': step(p => { M.slideGlass(p); for (let i = 0; i < 9; i++) M.hush(ball(p, -1.15 + 0.1 * i, 0.14, 0.3 - 0.043 * i + 0.05 * sin(i * 2), 0.2, 0.008, 0.13 + 0.03 * seed(i), M.soft(0xe9b9b0, 0.5))); line(p, [-0.3, 0.36, -0.05], [1.9, 1.75, 0.35], matte(0xe3c28c), 0.055); const c = mesh(p, new THREE.CapsuleGeometry(0.15, 0.3, 10, 24), matte(0xfdfcf8), -0.33, 0.33, -0.05); c.rotation.z = -1.0; return { swab: [-0.33, 0.33, 0.1], cells: [-0.9, 0.16, 0.25], slide: [1.0, 0.13, 0.8] }; }),
  'reagents': one(p => { M.reagent(p, -0.9, 0, 0x1f55b8); M.reagent(p, 0.9, 0, 0xa3123f); return { blue: [-0.9, 0.72, 0.68], red: [0.9, 0.72, 0.68] }; }, { elev: 0.22, turn: 0, view: [4.4, 3.2], look: [0, 1.05, 0], px: 260 }),
  'onion-peel': S61['onion-peel'],

  'amoeba-zoom': S41['amoeba-zoom'],
  'paramecium-zoom': S41['shoe-zoom'],
  'ecoli-zoom': S41['germ-rod'],
  'spirogyra-zoom': S41['spiro-zoom'],

  'clams': one(p => { const out = {}; [[-4.05, -1.0], [-1.35, -1.0], [1.35, -1.0], [4.05, -1.0], [-4.05, 1.05], [-1.35, 1.05], [1.35, 1.05], [4.05, 1.05]].forEach(([x, z], i) => { M.clam(p, x, z, i, 1 - 0.06 * (i % 2), [0.1, -0.12, 0.06, -0.05, 0.14, -0.08, 0.04, -0.1][i]); out['c' + (i + 1)] = [x, 0.5, z]; }); return out; }, { elev: 1.15, turn: 0, view: [11.2, 4.8], look: [0, 0.1, 0], px: 180 }),
  'fox-arctic': one(p => { L.foxGround(p, 'arctic'); return L.fox(p, 'arctic'); }, { elev: 0.12, turn: 0, view: [5.4, 4.4], look: [-0.15, 1.65, 0], px: 240 }),
  'fox-fennec': one(p => { L.foxGround(p, 'fennec'); return L.fox(p, 'fennec'); }, { elev: 0.12, turn: 0, view: [6.4, 5.2], look: [0.2, 1.85, 0], px: 240 }),
  'horse': one(p => L.equine(p, 'horse'), { elev: 0.08, turn: 0, view: [8.4, 6.4], look: [0.4, 2.45, 0], px: 180 }),
  'donkey': one(p => L.equine(p, 'donkey'), { elev: 0.08, turn: 0, view: [8.4, 6.4], look: [0.4, 2.45, 0], px: 180 }),
  'mule': one(p => L.equine(p, 'mule'), { elev: 0.08, turn: 0, view: [8.4, 6.4], look: [0.4, 2.45, 0], px: 180 }),
  'forest-a': one(p => L.forest(p, L.FOREST_A), { elev: 0.82, turn: -0.12, view: [10.6, 8], look: [0, 0.4, 0], px: 170 }),
  'forest-b': one(p => L.forest(p, L.FOREST_B), { elev: 0.82, turn: -0.12, view: [10.6, 8], look: [0, 0.4, 0], px: 170 }),
  'eco-bridge': { bleed: true, elev: 0.36, turn: -0.16, px: 170, view: [11.6, 7], look: [0, 1.4, 0], ground: 0, build: p => { p.parent.background = new THREE.Color(0xd4e8f2); return M.ecoBridge(p); } },
  'trawl-net': one(p => M.trawl(p), { elev: 0.16, turn: -0.12, view: [13, 8.4], look: [0, 2.8, 0], px: 150, ground: 0 }),
  'invaded-river': one(p => M.invadedRiver(p), { elev: 0.55, turn: -0.12, view: [16.5, 11], look: [0, 0.3, 0], px: 130 }),
  'open': { bleed: true, elev: 0.46, turn: -0.04, px: 220, view: [10.4, 9.9], look: [0, 1.75, 0.2], ground: 0, build: p => garden(p) },
  'moss': one(p => M.moss(p), { elev: 0.34, turn: -0.2, view: [5.4, 3.4], look: [0, 0.7, 0], px: 250 }),
  'kelp': one(p => L.kelp(p), { elev: 0.12, turn: -0.15, view: [4.8, 7], look: [0, 2.75, 0], px: 190 }),
  'jellyfish': one(p => M.jellyfish(p, 0, 0, 0, 1.2), { elev: 0.24, turn: 0, view: [5, 5], look: [0, -0.4, 0], px: 230, ground: 0 }),
};
