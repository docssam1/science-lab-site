// 중등 2-2 2단원 「동물과 에너지」 교재 그림 장면. 한 줄 = 그림 하나.
import { THREE } from './rig.js';
import * as M from './parts-m22-u02.js';
import * as B from './parts-s51-u04.js';
import * as A from './parts-m11-u02-body.js';
import { grp, box, cyl, lathe, torus, line, paint, matte, metal, glass, mesh } from './parts.js';
import { ball, beaker, dish, hotplate, bubbles, seed } from './parts-water.js';
import { child, tree, grass } from './parts-land.js';
import { riceBowl } from './parts-m11-u01.js';
import { butter } from './parts-m11-u04.js';
import { bread, meat } from './parts-s62-u04.js';
import { apple2, banana } from './parts-m21-u03.js';
import { waterGlass } from './parts-m21-u04.js';
import { potato, carrot } from './parts-s61-u03.js';
import { fish } from './parts-s51-u01.js';
const PI = Math.PI, H = PI / 2;
// 식품 사진(영양소 표지): 여섯 판이 같은 크기·각도
const oneTube = { elev: 0.14, turn: 0, view: [2.6, 4.2], look: [0, 1.8, 0], px: 230, ground: 0 };
const foodView = { elev: 0.55, turn: -0.18, view: [3.4, 2.5], look: [0, 0.55, 0], px: 240, ground: 0 };
const egg = (p, x, z, s = 1) => { const e = ball(p, x, 0.3 * s, z, 0.25 * s, 0.33 * s, 0.25 * s, paint(0xe6b98a, { roughness: 0.55 })); e.rotation.z = 1.2; return e; };
const peanut = (p, x, z, a) => { const g = grp(p, x, 0.13, z); g.rotation.y = a; const m = matte(0xd4a362, { roughness: 0.8 }); ball(g, -0.14, 0, 0, 0.17, 0.13, 0.13, m); ball(g, 0.14, 0, 0, 0.17, 0.13, 0.13, m); ball(g, 0, 0, 0, 0.13, 0.1, 0.1, m); };
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [9, 7], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const front = (build, o = {}) => one(build, { elev: 0, turn: 0, view: [8, 8], look: [0, 0, 0], ground: 0, px: 200, ...o });
const body = (p, lo, hi) => B.body(p, { base: 0.08, rim: 0.56, arms: false, lo, hi });
const bodyView = (view, cy, px) => ({ px, view, look: [0, cy, 0] });
const tubeView = { elev: 0.16, turn: -0.12, view: [6, 4.4], look: [0, 1.75, 0], px: 250 };
const lungView = { elev: 0.14, turn: 0, view: [4.4, 7.2], look: [0, 3.25, 0], px: 210 };
const lime = (p, milky, color = 0xdff1f6) => {
  M.rack(p, 1, 1.4);
  M.testTube(p, 0, 0.2, 0, { color: milky ? 0xf1f1ea : color, level: 1.9, opacity: milky ? 0.97 : color === 0xdff1f6 ? 0.55 : 0.9, h: 3.1, r: 0.38 });
  B.pipe(p, [[-2.5, 4.9, 0], [-1.0, 4.35, 0], [-0.22, 3.6, 0], [-0.04, 2.4, 0], [0, 0.85, 0.02]], 0.085, B.flesh(0xf3bd3a, { roughness: 0.25 }), { n: 200 });
  [[0.05, 0.75, 0.09], [-0.1, 1.05, 0.06], [0.14, 1.25, 0.08], [-0.13, 1.5, 0.1], [0.06, 1.75, 0.07], [0.18, 0.95, 0.05], [-0.05, 1.95, 0.09], [0.12, 2.05, 0.06]].forEach(([x, y, r]) => { const m = M.hush(ball(p, x, y, 0.32, r, r, r * 0.7, M.clear(milky ? 0xffffff : 0xbfe8f6, 0.75))); m.renderOrder = 9; });
  B.hand(p, [-2.6, 4.92, -0.05], [0, 0, -0.27], { curl: 0.85, fingers: [[-0.3, 1.45], [-0.08, 1.35], [0.12, 1.22], [0.3, 1.08]], arm: 1.6 });
  return { tube: [0.38, 1.4, 0.2], straw: [-0.6, 4.05, 0.1], liquid: [0, 1.6, 0.4], top: [0, 3.3, 0.2] };
};
const bathTubes = (p, list, { ice = false } = {}) => {
  const top = ice ? 0 : hotplate(p);
  beaker(p, 0, top, 0, { r: 1.45, h: 2.2, marks: false });
  const w = M.hush(cyl(p, 1.38, 1.38, ice ? 1.55 : 1.6, M.clear(0x9fd4ee, 0.22), 0, top + (ice ? 0.82 : 0.86), 0, 64)); w.renderOrder = 2;
  const lv = M.hush(torus(p, 1.38, 0.022, M.clear(0x7fc0e0, 0.8), 0, top + (ice ? 1.6 : 1.66), 0)); lv.rotation.x = H;
  const n = list.length, xs = list.map((o, i) => (i - (n - 1) / 2) * (n > 2 ? 0.58 : 0.95));
  list.forEach((o, i) => M.testTube(p, xs[i], top + 0.2, i % 2 ? -0.18 : 0.18, { r: 0.22, h: 2.9, ...o }));
  if (ice) for (let i = 0; i < 34; i++) { const a = i * 2.4, k = 0.55 + 0.62 * seed(i + 5), m = box(p, 0.42, 0.34, 0.4, M.clear(0xeaf8ff, 0.62), k * Math.cos(a), top + 0.3 + 1.35 * seed(i), k * Math.sin(a), 0.09); m.rotation.set(seed(i + 1) * 2, seed(i + 2) * 3, seed(i + 3)); m.renderOrder = 3; }
  else bubbles(p, 1.3, top + 0.2, top + 1.3, 14, 0.035);
  const tm = M.thermo(p, ice ? 0.95 : 1.02, top + 0.15, 0.45, { len: 3.2, to: ice ? 0.14 : 0.45, rz: -0.12 }); tm.traverse(o => { o.userData.noShadow = true; });
  return { top, xs };
};

const heartView = { elev: 0.1, turn: 0, view: [6.2, 7.2], look: [0.1, 0.65, 0], px: 230 };

export const SCENES = {
  'heart-cut': front(p => M.heartModel(p), heartView),
  'heart-plain': front(p => M.heartModel(p, { plain: true }), heartView),
  'heart-plain-sys': front(p => M.heartModel(p, { plain: true, systole: true }), heartView),
  'vessels': front(p => M.threeVessels(p), { elev: 0.42, view: [8.6, 6.8], look: [0, 2.4, 0], px: 230 }),
  'blood-cells': front(p => M.bloodStream(p), { elev: 0.06, view: [9.6, 6.2], px: 220 }),
  'rbc': one(p => { M.rbc(p, -1.3, 0.55, -0.5, 1.7, [0.65, 0, 0.2]); M.rbc(p, -0.35, 0.34, 0.95, 1.7, [0.1, 0, 0]); M.rbcCut(p, 1.35, 0.72, 0.1, 2.0); return { top: [-1.3, 0.75, -0.3], center: [-1.3, 0.62, -0.42], cut: [1.35, 0.76, 0.15], thin: [1.35, 0.9, 0.15], edge: [2.4, 0.95, 0.15] }; }, { elev: 0.42, turn: 0, view: [6.4, 4.2], look: [0.1, 0.55, 0], px: 280 }),
  'cells-three': front(p => { M.rbc(p, -2.75, 0.25, 0, 1.5, [H - 0.55, 0, 0.25]); M.rbc(p, -2.35, -0.65, 0.4, 1.5, [H - 1.0, 0.2, -0.3]); M.wbc(p, 0.05, 0, 0, 1.2, 2); [[2.35, 0.45], [2.9, 0.1], [2.45, -0.45], [3.05, -0.6]].forEach(([x, y], i) => M.platelet(p, x, y, 0, 0.28, i + 2)); return { a: [-2.6, 0.1, 0.4], b: [0.05, 0, 0.6], c: [2.65, -0.1, 0.2] }; }, { view: [8.4, 4], px: 230 }),
  'gut-fold': one(p => { const o = M.gut(p); return o; }, { elev: 0.42, turn: -0.42, view: [8.4, 5], look: [0, -0.1, 0], px: 220, ground: 0 }),
  'tube-smooth': one(p => M.gut(p, { folds: false, x0: -9, L: 2.6 }), { elev: 0.42, turn: -0.3, view: [7, 4.4], look: [0, -0.1, 0], px: 180, ground: 0 }),
  'tube-folds': one(p => M.gut(p, { x0: -9, L: 2.6 }), { elev: 0.42, turn: -0.3, view: [7, 4.4], look: [0, -0.1, 0], px: 180, ground: 0 }),
  'villus': front(p => M.villus(p), { elev: 0.07, view: [5.6, 8], look: [0, 1.95, 0], px: 210 }),
  'villi': front(p => { M.villus(p, { open: false, x: -2.55, z: -0.7, s: 0.92 }); M.villus(p, { open: false, x: 2.55, z: -0.7, s: 0.97 }); return M.villus(p, {}); }, { elev: 0.12, view: [9, 8], look: [0, 1.95, 0], px: 180 }),
  'kidney-cut': front(p => M.kidneyCut(p), { elev: 0.06, view: [6.6, 7.6], look: [0.4, -0.2, 0], px: 210 }),
  'nephron': front(p => M.nephron(p), { elev: 0.05, view: [8.8, 7.8], look: [-0.9, 0.0, 0], px: 230 }),
  'alveoli': front(p => M.alveoli(p), { elev: 0.12, view: [8, 5.4], look: [0.1, -0.05, 0], px: 250 }),
  // ── 몸
  'body-digest': front(p => {
    M.profileHead(p, { glands: true });
    B.stomach(p);
    M.hush(B.pipe(p, [[-0.03, 5.83, 0.3], [-0.2, 5.83, 0.24], [-0.3, 5.66, 0.18], [-0.28, 5.46, 0.18], [-0.1, 5.38, 0.2], [0.12, 5.36, 0.22], [0.26, 5.18, 0.3]], 0.075, B.flesh(0xeaa48d)));
    const c = grp(p, 0, 0.9, 0); c.scale.y = 0.8; M.coils(c);
    const col = [[-0.63, 4.52, 0.14], [-0.69, 4.78, 0.14], [-0.7, 5.04, 0.16], [-0.66, 5.22, 0.22], [-0.45, 5.26, 0.36], [-0.15, 5.16, 0.45], [0.2, 5.17, 0.45], [0.5, 5.3, 0.34], [0.69, 5.3, 0.18], [0.72, 5.02, 0.12], [0.7, 4.74, 0.12], [0.55, 4.52, 0.16], [0.28, 4.5, 0.2], [0.08, 4.44, 0.1], [0.0, 4.3, -0.02], [0.0, 4.08, -0.04]];
    const cm = B.flesh(0xc9764f);
    B.pipe(p, col, t => t > 0.9 ? 0.085 : 0.11 + 0.028 * Math.pow(Math.abs(Math.sin(t * PI * 30)), 0.45), cm, { n: 640, m: 24 });
    ball(p, -0.63, 4.52, 0.14, 0.13, 0.13, 0.13, cm);
    B.pipe(p, [[-0.62, 4.46, 0.14], [-0.55, 4.32, 0.16], [-0.47, 4.29, 0.14]], 0.036, cm);
    B.liver(p); B.gall(p);
    const pan = grp(p, 0, 0, 0.1); pan.position.y = -0.04; B.pancreas(pan);
    M.torsoGhost(p, [-1.6, 3.86, -0.8], [1.6, 8.2, 0.8]);
    return { mouth: [-0.3, 8.72, 0.1], saliva: [0.4, 8.86, 0.12], esophagus: [0, 7.45, 0], liver: [-0.62, 6.2, 0.45], gallbladder: [-0.22, 5.85, 0.55], stomach: [0.5, 6.15, 0.42], pancreas: [0.42, 5.68, 0.25], small: [0.15, 4.84, 0.42], large: [-0.7, 4.95, 0.3], anus: [0, 4.08, 0] };
  }, bodyView([2.9, 6.3], 6.95, 250)),
  'stomach-cut': front(p => { const a = A.stomachCut(p); return { in: [0.0, 6.9, 0.25], wall: a.muscle, out: a.duo, fold: a.fold, mucosa: a.epithelium }; }, { view: [5.6, 7], look: [0.45, 2.7, 0], px: 236, elev: 0.1 }),
  'resp': front(p => {
    M.profileHead(p, { air: true });
    const n0 = p.children.length;
    B.airway(p, { nose: false, rings: false, tree: true, color: 0x5f9c96 });
    p.remove(...p.children.slice(n0, n0 + 3)); /* 입안까지 올라가는 곧은 기관(관과 두 끝마개)은 빼고 옆얼굴의 기관을 쓴다 */
    B.lungs(p, { see: false });
    const right = p.children.length - 1;
    const lm = p.children[right].material.clone(); lm.transparent = true; lm.opacity = 0.62; lm.depthWrite = false; p.children[right].material = lm; p.children[right].renderOrder = 4;
    M.ribsSide(p);
    M.diaphragmDome(p, { y: 5.72, k: 0.48 });
    M.torsoGhost(p, [-1.6, 5.2, -0.8], [1.6, 8.2, 0.8]);
    return { nose: [-0.4, 9.12, 0], trachea: [0, 7.9, 0.14], bronchus: [0.24, 6.98, 0.1], lung: [-0.68, 6.75, 0.5], lungL: [0.68, 6.7, 0.5], rib: [-1.0, 6.55, 0.3], diaphragm: [-0.5, 6.05, 0.55] };
  }, bodyView([3.0, 4.95], 7.62, 300)),
  'body-urine': front(p => {
    M.greatVessels(p, 5.05, 6.7, -0.16);
    B.kidney(p, -1, 5.66, 0.55, -0.08, 1.2); B.kidney(p, 1, 5.82, 0.55, -0.08, 1.2);
    for (const [s, y] of [[-1, 5.66], [1, 5.82]]) {
      B.pipe(p, [[0.09, y + 0.14, -0.18], [s * 0.2, y + 0.07, -0.1], [s * 0.4, y + 0.04, -0.05]], 0.038, B.flesh(0xc4302c));
      B.pipe(p, [[-0.09, y - 0.02, -0.14], [s * 0.18, y - 0.05, 0.0], [s * 0.4, y - 0.04, -0.02]], 0.048, B.flesh(0x3f62ac));
      B.pipe(p, [[s * 0.37, y - 0.1, -0.05], [s * 0.26, y - 0.3, 0.02], [s * 0.27, 5.0, 0.06], [s * 0.2, 4.72, 0.12], [s * 0.1, 4.62, 0.16]], 0.036, B.flesh(0xe8bc55));
    }
    B.blob(p, B.join(0.08, B.ell([0, 4.5, 0.18], [0.33, 0.28, 0.25]), B.cap([0, 4.3, 0.18], [0, 4.0, 0.16], 0.075, 0.042)), [-0.45, 3.9, -0.15], [0.45, 4.85, 0.5], 0.016, B.flesh(0xecc264));
    body(p, [-1.6, 3.6, -0.8], [1.6, 7.0, 0.8]);
    return { kidney: [-0.68, 5.66, 0.12], kidneyL: [0.68, 5.82, 0.12], ureter: [0.27, 5.1, 0.1], bladder: [0.22, 4.55, 0.42], urethra: [0, 4.1, 0.2], artery: [0.25, 5.92, 0], vein: [-0.25, 5.62, 0.05] };
  }, bodyView([4.0, 3.6], 5.25, 330)),
  // ── 식품 (l1Food)
  'food-carb': one(p => { riceBowl(p, -0.55, 0, -0.1, { r: 0.85, n: 520 }); ball(p, -0.55, 0.14, -0.1, 0.66, 0.14, 0.66, matte(0xe8dfc6)); bread(p, 0.8, 0, -0.15, { s: 1.7, r: 0.3 }); potato(p, 0.35, 0.3, 0.75, 0.5, false); return {}; }, foodView),
  'food-protein': one(p => { const cut = grp(p, -0.75, 0.1, -0.45); cut.rotation.y = 0.25; ball(cut, 0, 0, 0, 0.66, 0.11, 0.44, paint(0xf6e3d6, { roughness: 0.5 })); ball(cut, 0.03, 0.035, 0.02, 0.58, 0.11, 0.36, paint(0xb8403c, { roughness: 0.4, clearcoat: 0.6 })); for (const [x, z, a] of [[-0.25, -0.05, 0.5], [0.1, 0.1, -0.3], [0.3, -0.08, 0.2]]) { const f = ball(cut, x, 0.145, z, 0.17, 0.012, 0.025, paint(0xf3d9cc)); f.rotation.y = a; } fish(p, 0.55, 0.28, -0.35, 0.66, {}); egg(p, -0.55, 0.65, 1.1); egg(p, -0.05, 0.75, 1.0); for (let i = 0; i < 22; i++) ball(p, 0.75 + 0.42 * (seed(i) - 0.5), 0.09 + 0.05 * seed(i + 7), 0.62 + 0.36 * (seed(i + 3) - 0.5), 0.1, 0.085, 0.085, paint(0xe9cf83, { roughness: 0.5 })); return {}; }, foodView),
  'food-fat': one(p => { lathe(p, [[0, 0.03], [0.4, 0.03], [0.42, 0.1], [0.42, 1.0], [0, 1.0]], paint(0xf0c230, { roughness: 0.15, clearcoat: 1 })).position.set(-0.75, 0, -0.2); lathe(p, [[0.42, 0.99], [0.42, 1.12], [0.17, 1.42], [0.17, 1.55], [0, 1.55]], M.clear(0xfbf3cf, 0.55)).position.set(-0.75, 0, -0.2); cyl(p, 0.19, 0.19, 0.17, paint(0xd23b2f), -0.75, 1.62, -0.2); butter(p, 0.55, 0, -0.15, 1.0); peanut(p, -0.1, 0.65, 0.5); peanut(p, 0.35, 0.8, -0.6); peanut(p, 0.8, 0.6, 1.3); return {}; }, foodView),
  'food-vitamin': one(p => { apple2(p, -0.8, 0, -0.1, 1.35); banana(p, 0.35, 0.22, -0.3, 0.72); carrot(p, -0.45, 0.24, 0.75, 0.55, [0, 0, 1.45]); return {}; }, foodView),
  'food-mineral': one(p => { const c = grp(p, -0.8, 0, -0.2); c.rotation.y = 0.35; box(c, 0.66, 1.0, 0.62, paint(0xf7f7f4), 0, 0.5, 0, 0.02); box(c, 0.67, 0.34, 0.63, paint(0x3f86c8), 0, 0.42, 0, 0.01); for (const k of [-1, 1]) { const r = box(c, 0.66, 0.03, 0.42, paint(0xf1f1ec), 0, 1.14, k * 0.17, 0.008); r.rotation.x = k * 0.72; } box(c, 0.66, 0.13, 0.03, paint(0xf1f1ec), 0, 1.33, 0, 0.008); for (let i = 0; i < 9; i++) fish(p, 0.3 + 0.5 * seed(i), 0.07 + 0.035 * (i % 3), -0.5 + 0.11 * i, 0.27, { c: 0x8d9aa4, belly: 0xdfe3e0, rot: 0.25 * (seed(i + 5) - 0.5) }); const kelp = grp(p, 0, 0.04, 0); kelp.scale.y = 0.3; for (let k = 0; k < 4; k++) B.pipe(kelp, [[-0.7 + 0.12 * k, 0.1, 0.55 + 0.13 * k], [-0.35 + 0.1 * k, 0.28, 0.74 + 0.05 * k], [0.0 + 0.1 * k, 0.06, 0.52 + 0.14 * k], [0.4 + 0.08 * k, 0.24, 0.72 + 0.08 * k]], t => 0.05 + 0.05 * Math.abs(Math.sin(t * 14 + k)) * Math.sin(Math.PI * (0.08 + 0.84 * t)), paint(k % 2 ? 0x1e4a2a : 0x2e6a3a, { roughness: 0.35 }), { n: 120 }); return {}; }, foodView),
  'food-water': one(p => { waterGlass(p, 0, 0, 0, { r: 0.6, h: 1.55, level: 1.2 }); return {}; }, foodView),
  // ── 시험관 한 개씩 (검출 반응)
  'one-brown': front(p => { M.testTube(p, 0, 0.2, 0, { color: 0x8a4500, opacity: 1, level: 1.7 }); return {}; }, oneTube),
  'one-blue': front(p => { M.testTube(p, 0, 0.2, 0, { color: 0x1d2fa6, opacity: 1, level: 1.7 }); return {}; }, oneTube),
  'one-orange': front(p => { M.testTube(p, 0, 0.2, 0, { color: 0xff6c08, sediment: 0xd9480a, opacity: 1, level: 1.7 }); return {}; }, oneTube),
  'one-violet': front(p => { M.testTube(p, 0, 0.2, 0, { color: 0x72289f, opacity: 1, level: 1.7 }); return {}; }, oneTube),
  'one-red': front(p => { M.testTube(p, 0, 0.2, 0, { color: 0xbe2a16, opacity: 0.97, level: 1.7 }); return {}; }, oneTube),
  'one-pink': front(p => { M.testTube(p, 0, 0.2, 0, { color: 0xf4e6c8, level: 1.45, top: 0xf0182a, topH: 0.55, opacity: 0.7 }); return {}; }, oneTube),
  'one-clear': front(p => { M.testTube(p, 0, 0.2, 0, { color: 0xdff1f6, opacity: 0.55, level: 1.7 }); return {}; }, oneTube),
  'one-milk': front(p => { M.testTube(p, 0, 0.2, 0, { color: 0xeeeee4, opacity: 0.98, level: 1.7 }); return {}; }, oneTube),
  // ── 간·쓸개·이자·샘창자와 관
  'bile-duct': front(p => {
    const green = B.flesh(0x9aa93a, { roughness: 0.4 }), pd = B.flesh(0xf4e2b0, { roughness: 0.4 });
    B.blob(p, B.join(0.3, B.ell([-1.35, 3.05, 0], [0.95, 0.62, 0.45]), B.ell([-0.45, 3.25, 0], [0.85, 0.38, 0.34]), B.ell([-1.75, 2.75, 0], [0.5, 0.55, 0.36])), [-2.7, 2, -0.7], [0.7, 4, 0.7], 0.022, B.flesh(0x8e3427, { roughness: 0.4, clearcoat: 0.5 }));
    B.blob(p, B.join(0.12, B.ell([-1.02, 1.98, 0.32], [0.3, 0.32, 0.26]), B.cap([-1.0, 2.05, 0.32], [-0.68, 2.38, 0.26], 0.2, 0.09)), [-1.5, 1.5, -0.1], [-0.4, 2.7, 0.75], 0.012, B.flesh(0x4f8a45, { roughness: 0.3, clearcoat: 0.8 }));
    B.pipe(p, [[-0.62, 2.95, 0.22], [-0.3, 2.62, 0.36], [-0.08, 2.25, 0.36]], 0.07, green);
    B.pipe(p, [[-0.69, 2.38, 0.28], [-0.45, 2.52, 0.34], [-0.28, 2.3, 0.36], [-0.08, 2.25, 0.36]], 0.06, green);
    B.pipe(p, [[-0.08, 2.25, 0.36], [-0.05, 1.8, 0.14], [-0.1, 1.35, 0.22], [-0.3, 1.02, 0.3], [-0.55, 0.95, 0.3]], 0.075, green, { n: 120 });
    B.pipe(p, [[1.55, 1.3, 0.34], [1.0, 1.14, 0.42], [0.45, 1.0, 0.44], [0.0, 0.94, 0.4], [-0.55, 0.91, 0.3]], 0.055, pd, { n: 120 });
    M.hush(B.pipe(p, [[1.15, 1.95, -0.1], [0.45, 1.85, 0.0], [-0.3, 1.72, 0.02], [-0.72, 1.42, 0.05], [-0.8, 0.95, 0.05], [-0.68, 0.45, 0.05], [-0.15, 0.2, 0.05], [0.6, 0.18, 0.05], [1.25, 0.38, 0.05], [1.75, 0.15, 0.05]], 0.24, B.flesh(0xeaa48d), { n: 260, m: 28 }));
    B.blob(p, (x, y, z) => B.join(0.14, B.ell([0.05, 1.05, 0.1], [0.42, 0.36, 0.2]), B.cap([0.2, 1.05, 0.1], [1.0, 1.18, 0.1], 0.28, 0.23), B.cap([1.0, 1.18, 0.1], [1.75, 1.42, 0.1], 0.22, 0.13))(x, y, z) + 0.022 * Math.sin(19 * x) * Math.sin(21 * y) * Math.sin(17 * z + 1), [-0.6, 0.5, -0.3], [2.1, 1.8, 0.5], 0.016, B.flesh(0xeab04a, { roughness: 0.5 }));
    return { liver: [-1.7, 3.1, 0.45], gallbladder: [-1.12, 1.85, 0.58], block: [-0.08, 1.38, 0.3], pancreas: [1.2, 1.0, 0.36], intestine: [-0.15, -0.04, 0.2], common: [-0.3, 1.02, 0.38], hepatic: [-0.3, 2.62, 0.45], cystic: [-0.45, 2.52, 0.42], pduct: [0.55, 1.02, 0.5] };
  }, { view: [5.0, 4.4], look: [-0.25, 1.95, 0], px: 250, elev: 0.06 }),
  // ── 여는 그림
  'open': { bleed: true, elev: 0.13, turn: 0, px: 540, view: [3.44, 3.36], look: [-0.25, 1.56, 0], ground: 0, build: p => {
    p.parent.background = new THREE.Color(0xbfe0f2);
    const flat = (w, d, c, x, y, z) => box(p, w, 0.1, d, matte(c, { roughness: 0.95 }), x, y - 0.05, z, 0.005);
    flat(30, 5.2, 0xc0583f, 0, 0, 0.6); flat(30, 7, 0x7fa95c, 0, -0.005, -5.4); flat(30, 6, 0xcdb48a, 0, -0.01, -11.8);
    for (const z of [2.3, 1.1, -0.1, -1.4]) flat(30, 0.07, 0xf6f1e6, 0, 0.006, z);
    for (let i = 0; i < 900; i++) { const x = -5 + seed(i) * 10, z = -1.9 + seed(i + 999) * 5; ball(p, x, 0.004, z, 0.016, 0.006, 0.016, matte(i % 2 ? 0xa84a35 : 0xd4745a)); }
    grass(p, [-5, 5, -7.5, -2.2], { n: 1100, size: 0.09 });
    for (let x = -5; x <= 5; x += 0.55) { cyl(p, 0.025, 0.025, 0.42, paint(0xf1efe8), x, 0.21, -2.1); }
    for (const y of [0.24, 0.4]) box(p, 11, 0.035, 0.03, paint(0xf1efe8), 0, y, -2.1, 0.01);
    for (let i = 0; i < 11; i++) { const x = -4.6 + i * 0.92 + seed(i) * 0.3; if (x > -2.9 && x < -0.4) continue; tree(p, x, 0, -7.6 - seed(i + 3) * 1.2, 0.34 + 0.12 * seed(i + 7), 0); }
    const sc = grp(p, -1.7, 0, -8.8); sc.scale.setScalar(0.72); box(sc, 3.4, 1.15, 0.6, matte(0xf0e2c4), 0, 0.58, 0, 0.02); box(sc, 3.55, 0.12, 0.7, matte(0xb5654a), 0, 1.2, 0, 0.02); box(sc, 0.75, 1.55, 0.65, matte(0xf6ead0), 0, 0.78, 0.03, 0.02); box(sc, 0.86, 0.12, 0.75, matte(0xb5654a), 0, 1.6, 0.03, 0.02); ball(sc, 0, 1.3, 0.37, 0.13, 0.13, 0.02, paint(0xffffff));
    for (let i = -7; i <= 7; i++) { if (Math.abs(i) < 2) continue; for (const y of [0.35, 0.82]) { box(sc, 0.15, 0.25, 0.03, paint(0x8fb7d4), i * 0.22, y, 0.31, 0.005); box(sc, 0.012, 0.25, 0.04, paint(0xffffff), i * 0.22, y, 0.312, 0.001); } } box(sc, 0.3, 0.5, 0.05, paint(0x6e5140), 0, 0.25, 0.37, 0.01);
    for (const [x, s] of [[-4.2, 2.2], [0.8, 2.6], [4.2, 1.8]]) ball(p, x, -0.3, -13.5, s, 0.6 + s * 0.12, 0.8, matte(0x93b4a8));
    for (const [x, y] of [[-1.25, 1.75], [0.75, 1.55]]) for (let k = 0; k < 6; k++) ball(p, x + k * 0.22 - 0.5, y + 0.12 * Math.sin(k * 1.9), -12, 0.28, 0.18, 0.15, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
    const far = grp(p, 1.05, 0, -1.9); far.scale.setScalar(0.62); child(far, 0, 0, { turn: -0.5, shirt: 0xe0a13c, hair: 0x2a1d16, chest: [0, 1.58, 0.12], head: [0, 2.14, 0.24], hands: [[-0.4, 1.35, 0.45], [0.45, 1.05, -0.3]], elbows: [[-0.45, 1.2, 0.08], [0.45, 1.32, -0.15]], feet: [[-0.18, 0.35, -0.45], [0.18, 0.08, 0.35]], knees: [[-0.18, 0.55, 0.0], [0.18, 0.55, 0.32]] });
    const c = grp(p, -0.25, 0.04, 0.45);
    child(c, 0, 0, { turn: 0, shirt: 0x3f86b8, chest: [0, 1.66, 0.02], head: [0, 2.37, 0.07], hands: [[-0.66, 1.62, 0.34], [0.72, 1.02, -0.18]], elbows: [[-0.62, 1.24, 0.06], [0.62, 1.36, -0.12]], feet: [[-0.26, 0.4, -0.42], [0.22, 0.07, 0.28]], knees: [[-0.22, 0.56, 0.04], [0.22, 0.54, 0.3]] });
    const kid = c.children[0];
    [0, 1, 3].forEach(i => kid.children[i].traverse(o => { if (!o.isMesh) return; const m = o.material.clone(); m.transparent = true; m.opacity = i === 3 ? 0.26 : 0.12; m.depthWrite = false; o.material = m; o.renderOrder = 12; o.userData.noShadow = true; o.userData.plain = true; }));
    kid.children[2].visible = false;
    const k = 0.292, o = grp(c, 0, 0.94 - 4.6 * k, 0.02); o.scale.set(k * 0.95, k, k * 0.6);
    B.airway(o, { nose: false, color: 0x5f9c96 }); B.lungs(o, { s: 0.028 }); const h = grp(o, 0.02, -0.02, 0.5); B.heart(h); M.greatVessels(o, 5.0, 7.0, -0.1);
    B.esophagus(o); B.stomach(o); B.duodenum(o); M.coils(o); B.largeInt(o); B.liver(o);
    B.kidney(o, -1, 5.55, 0.66, 0.6, 1.15); B.kidney(o, 1, 5.66, 0.72, 0.6, 1.15);
    const at = (x, y, z) => [-0.25 + x * k * 0.95, 0.04 + 0.94 + (y - 4.6) * k, 0.47 + z * k * 0.6];
    return { heart: at(0.15, 6.65, 0.8), lung: at(-0.6, 7.1, 0.5), stomach: at(0.5, 6.1, 0.5), kidney: at(-0.66, 5.55, 0.8), small: at(0, 4.95, 0.4) };
  } },
  // ── 실험 도구
  'blood-tube': front(p => { cyl(p, 0.95, 1.05, 0.3, matte(0xd9a766), 0, 0.15, 0, 64); M.testTube(p, 0, 0.2, 0, { color: 0x9c1f22, level: 1.36, r: 0.48, h: 3.5, opacity: 1 }); const k = [[0.425, 1.36, 0.1, 0xf3efe2, 1], [0.425, 1.46, 1.5, 0xf0c860, 0.8]]; for (const [r, y, hh, col, op] of k) { const m = cyl(p, r, r, hh, new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.2, transparent: op < 1, opacity: op, depthWrite: op >= 1 }), 0, 0.2 + y + hh / 2, 0, 48); m.renderOrder = 3; M.hush(m); } const s = M.hush(torus(p, 0.405, 0.02, M.clear(0xfff2c0, 0.9), 0, 0.2 + 2.95, 0)); s.rotation.x = H; return { top: [0.3, 2.4, 0.4], mid: [0.3, 1.61, 0.4], bottom: [0.3, 0.8, 0.4] }; }, { elev: 0.14, view: [3, 4.4], look: [0, 1.95, 0], px: 270 }),
  'pulse': one(p => { const a = B.pulseHands(p); box(p, 12, 0.2, 9, matte(0xd9a766), 0, -0.35, -0.5, 0.02); const g = grp(p, 1.9, -0.08, -1.25); g.rotation.y = -0.25; cyl(g, 0.78, 0.82, 0.3, metal(0xb9c2c9, { roughness: 0.25 }), 0, 0, 0, 64); cyl(g, 0.66, 0.66, 0.04, paint(0xfbfaf5), 0, 0.165, 0, 64); for (let i = 0; i < 60; i++) { const t = i * PI / 30, l = i % 5 ? 0.05 : 0.11; line(g, [Math.sin(t) * (0.62 - l), 0.19, Math.cos(t) * (0.62 - l)], [Math.sin(t) * 0.62, 0.19, Math.cos(t) * 0.62], matte(0x2a3036), i % 5 ? 0.007 : 0.014); } line(g, [0, 0.21, 0], [0.34, 0.21, -0.34], matte(0xd63a2f), 0.016); cyl(g, 0.06, 0.06, 0.08, metal(0x8d979f), 0, 0.2, 0); cyl(g, 0.14, 0.14, 0.24, metal(0x9aa4ac), 0, 0, -0.93).rotation.x = H; cyl(g, 0.18, 0.18, 0.12, paint(0x2a3646), 0, 0, -1.08).rotation.x = H; return { wrist: a.wrist, finger: a.finger, watch: [1.9, 0.15, -1.25] }; }, { elev: 0.95, turn: 0, view: [7, 5.4], look: [0.2, 0.2, -0.3], ground: 0, bleed: true }),
  'lungmodel-0': front(p => M.lungModelG(p, 'flat'), lungView),
  'lungmodel-down': front(p => M.lungModelG(p, 'down'), lungView),
  'lungmodel-up': front(p => M.lungModelG(p, 'up'), lungView),
  'lungmodel-clamp': front(p => M.lungModelG(p, 'clamp'), lungView),
  'limewater-0': front(p => lime(p, false), { elev: 0.14, view: [7.4, 6.2], look: [-2.0, 2.8, 0], px: 210 }),
  'limewater-1': front(p => lime(p, true), { elev: 0.14, view: [7.4, 6.2], look: [-2.0, 2.8, 0], px: 210 }),
  'btb-blow': front(p => lime(p, false, 0x1259c8), { elev: 0.14, view: [7.4, 6.2], look: [-2.0, 2.8, 0], px: 210 }),
  'tubes-before': front(p => M.tubeSet(p, [{ color: 0x8a4500, level: 2.05, opacity: 1 }, { color: 0x1673d6, level: 2.05, opacity: 1 }, { color: 0xb4d6f6, level: 2.05, opacity: 0.85 }, { color: 0xbe2a16, level: 2.05, opacity: 0.97 }]), tubeView),
  'tubes-after': front(p => M.tubeSet(p, [{ color: 0x1d2fa6, level: 2.05, opacity: 1 }, { color: 0xff6c08, sediment: 0xd9480a, level: 2.05, opacity: 1 }, { color: 0x72289f, level: 2.05, opacity: 1 }, { color: 0xf4e6c8, level: 1.95, top: 0xf0182a, topH: 0.5, opacity: 0.7 }]), tubeView),
  'tubes-t1': front(p => M.tubeSet(p, [{ color: 0x8a4500, level: 2.05, opacity: 1 }, { color: 0xff6c08, sediment: 0xd9480a, level: 2.05, opacity: 1 }, { color: 0x72289f, level: 2.05, opacity: 1 }, { color: 0xbe2a16, level: 2.05, opacity: 0.97 }]), tubeView),
  'tubes-n1': front(p => M.tubeSet(p, [{ color: 0x1d2fa6, level: 2.05, opacity: 1 }, { color: 0xf4e6c8, level: 1.95, top: 0xf0182a, topH: 0.5, opacity: 0.7 }, { color: 0xff6c08, sediment: 0xd9480a, level: 2.05, opacity: 1 }, { color: 0x72289f, level: 2.05, opacity: 1 }]), tubeView),
  'waterbath': one(p => { const { top, xs } = bathTubes(p, [{ color: 0x9a5a14, level: 1.2 }, { color: 0x2f86d8, level: 1.2 }, { color: 0xbcd9f4, level: 1.2, opacity: 0.75 }, { color: 0xc94a35, level: 1.2, opacity: 0.85 }]); return { thermo: [1.2, top + 3.0, 0.45], tube: [xs[0], top + 2.6, 0.2], bath: [-1.45, top + 1.2, 0.3], heater: [1.4, 0.3, 1.45] }; }, { elev: 0.26, turn: -0.15, view: [5.6, 5.4], look: [0, 2.1, 0], px: 230 }),
  'waterbath-ab': one(p => { const { top, xs } = bathTubes(p, [{ color: 0xeeeee4, level: 1.35, opacity: 0.85, r: 0.28 }, { color: 0xeeeee4, level: 1.35, opacity: 0.85, r: 0.28 }]); return { a: [xs[0], top + 2.7, 0.2], b: [xs[1], top + 2.7, -0.2], thermo: [1.2, top + 3.0, 0.45] }; }, { elev: 0.26, turn: -0.15, view: [5.6, 5.4], look: [0, 2.1, 0], px: 230 }),
  'ice-bath': one(p => { const { top, xs } = bathTubes(p, [{ color: 0xeeeee4, level: 1.35, opacity: 0.85, r: 0.28 }, { color: 0xeeeee4, level: 1.35, opacity: 0.85, r: 0.28 }], { ice: true }); return { a: [xs[0], top + 2.7, 0.2], b: [xs[1], top + 2.7, -0.2], tube: [xs[0], top + 2.6, 0.2], ice: [-1.0, top + 1.3, 0.9] }; }, { elev: 0.3, turn: -0.15, view: [5.2, 4.8], look: [0, 1.75, 0], px: 240 }),
  'dropper-set': one(p => {
    [0x8a4a12, 0x2f7fd0, 0xbcd9f4, 0xc43a2c].forEach((c, i) => { const x = -2.55 + i * 1.7, g = grp(p, x, 0, -0.7); lathe(g, [[0, 0.08], [0.56, 0.08], [0.6, 0.18], [0.6, 1.1], [0.5, 1.2], [0, 1.2]], new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.15, transparent: true, opacity: 0.9, depthWrite: false }), 0, 0, 0, 48).renderOrder = 3; lathe(g, [[0, 0], [0.62, 0], [0.68, 0.1], [0.68, 1.4], [0.34, 1.7], [0.27, 1.75], [0.27, 1.95], [0.32, 2.0]], M.clear(0xcfdde0, 0.26), 0, 0, 0, 48).renderOrder = 5; cyl(g, 0.33, 0.33, 0.3, paint(0x2a3036), 0, 2.12, 0, 32); ball(g, 0, 2.5, 0, 0.18, 0.3, 0.18, matte(0xb5483a)); const l = mesh(g, new THREE.CylinderGeometry(0.69, 0.69, 0.55, 48, 1, true, -0.9, 1.8), matte(0xfbf8ee, { side: THREE.DoubleSide }), 0, 0.75, 0); l.renderOrder = 7; });
    box(p, 4.4, 0.22, 1.5, paint(0xf7f7f3), -0.4, 0.11, 1.0, 0.09);
    for (let i = 0; i < 4; i++) { const x = -2.0 + i * 1.05; const t = torus(p, 0.38, 0.05, paint(0xdfe3e2), x, 0.23, 1.0); t.rotation.x = H; ball(p, x, 0.222, 1.0, 0.33, 0.012, 0.33, paint(0xe4e8e6)); ball(p, x, 0.232, 1.0, 0.24, 0.035, 0.24, new THREE.MeshPhysicalMaterial({ color: 0xf1efe2, roughness: 0.08, clearcoat: 1 })); }
    const d = grp(p, 2.2, 0.36, 1.45); d.rotation.y = -0.45; const gl = M.clear(0xbfdde8, 0.5); B.pipe(d, [[-1.0, -0.12, 0], [-0.6, 0, 0], [0.7, 0, 0]], t => 0.03 + 0.09 * Math.min(1, t * 3), gl, { ends: false }); ball(d, 1.02, 0, 0, 0.36, 0.2, 0.2, matte(0xb5483a));
    return { bottle: [-2.55, 1.2, -0.1], dropper: [2.5, 0.55, 1.5], plate: [-2.4, 0.3, 1.5] };
  }, { elev: 0.5, turn: -0.12, view: [7.6, 4.8], look: [0, 0.9, 0.2], px: 220 }),
  'arm-tie': one(p => B.veinArm(p), { elev: 0.85, turn: 0, view: [9.4, 4.6], look: [-0.3, 0.6, 0], px: 240, ground: 0.14 }),
  'arm-inject': one(p => {
    const a = grp(p); B.veinArm(a); while (a.children.length > 1) a.remove(a.children[a.children.length - 1]);
    const g = grp(p, -0.6, 1.14, 0.02); g.rotation.z = 0.42; const m = metal(0xcfd6dc, { roughness: 0.2 });
    line(g, [0.02, 0, 0], [0.55, 0, 0], m, 0.018); cyl(g, 0.07, 0.05, 0.16, paint(0x3f86b8), 0.63, 0, 0).rotation.z = H;
    const bar = cyl(g, 0.17, 0.17, 1.25, M.clear(0xcfe9f3, 0.3), 1.33, 0, 0, 40); bar.rotation.z = H; bar.renderOrder = 6;
    const med = cyl(g, 0.14, 0.14, 0.6, new THREE.MeshPhysicalMaterial({ color: 0xbfe0f4, roughness: 0.1, transparent: true, opacity: 0.75, depthWrite: false }), 1.02, 0, 0, 40); med.rotation.z = H; med.renderOrder = 3;
    cyl(g, 0.145, 0.145, 0.1, matte(0x2a3036), 1.36, 0, 0).rotation.z = H; cyl(g, 0.05, 0.05, 1.0, paint(0xf2f2ee), 1.9, 0, 0).rotation.z = H; cyl(g, 0.2, 0.2, 0.07, paint(0xf2f2ee), 2.42, 0, 0).rotation.z = H; box(g, 0.08, 0.6, 0.18, paint(0xf2f2ee), 1.98, 0, 0, 0.02);
    for (let i = 0; i < 9; i++) box(g, 0.012, i % 4 ? 0.07 : 0.12, 0.012, matte(0x2a3036), 0.82 + i * 0.12, 0.08, 0.175, 0.002);
    B.hand(p, [1.55, 2.6, -0.35], [0, Math.PI - 0.2, -0.45], { curl: 0.7, fingers: [[-0.3, 1.55], [-0.05, 1.35], [0.14, 1.2], [0.3, 1.05]], arm: 2.2, sleeve: 0xf2f4f4 });
    return { needle: [-0.55, 1.18, 0.1], vein: [-1.4, 1.1, 0.14], syringe: [0.7, 1.75, 0.1] };
  }, { elev: 0.5, turn: 0, view: [12.4, 7.2], look: [-0.2, 1.4, 0], px: 240, ground: 0.14 }),
  'beans': one(p => {
    const at = {};
    [[-3.5, false], [0.9, true]].forEach(([x, boiled], i) => {
      const g = grp(p, x, 0, 0);
      for (let k = 0; k < 90; k++) { const a = k * 2.4, lv = Math.floor(k / 30), r = (0.95 - lv * 0.14) * Math.sqrt(seed(k + i * 100)), m = ball(g, r * Math.cos(a), 0.22 + lv * 0.2 + seed(k + 7) * 0.08, r * Math.sin(a), 0.19, 0.14, 0.15, matte(boiled ? 0xc9a566 : 0xe3c36e, { roughness: boiled ? 0.95 : 0.5 })); m.rotation.set(seed(k) * 0.8, a, seed(k + 3) * 0.6); if (!boiled && k % 3 === 0 && lv === 2) B.pipe(g, [[r * Math.cos(a) + 0.15, 0.66, r * Math.sin(a)], [r * Math.cos(a) + 0.34, 0.8, r * Math.sin(a) + 0.05], [r * Math.cos(a) + 0.36, 1.0, r * Math.sin(a) + 0.1]], 0.035, B.flesh(0xf2f0d8), { m: 8 }); }
      lathe(g, [[0, 0.02], [1.15, 0.02], [1.25, 0.15], [1.2, 0.5], [0.45, 2.1], [0.4, 2.3], [0.4, 2.65]], M.clear(0xcfe6ee, 0.2), 0, 0, 0, 72).renderOrder = 6;
      const rim = torus(g, 0.42, 0.04, M.clear(0x9cc3d2, 0.9), 0, 2.65, 0); rim.rotation.x = H;
      cyl(g, 0.45, 0.37, 0.4, matte(0x6b5448), 0, 2.72, 0, 40);
      B.pipe(g, [[0, 2.3, 0], [0, 3.3, 0], [0.3, 3.65, 0], [1.6, 3.65, 0], [1.95, 3.3, 0], [2.0, 2.0, 0], [2.0, 0.65, 0]], 0.075, new THREE.MeshPhysicalMaterial({ color: 0x9fc9d8, roughness: 0.1, transparent: true, opacity: 0.7, depthWrite: false }), { n: 240, ends: false });
      M.testTube(g, 2.0, 0.3, 0, { color: boiled ? 0xdff1f6 : 0xe4e3d6, level: 1.4, opacity: boiled ? 0.55 : 0.98, h: 2.3, r: 0.36 });
      box(g, 1.1, 0.3, 0.9, matte(0xd9a766), 2.0, 0.15, 0, 0.06);
      at[boiled ? 'boiled' : 'germ'] = [x, 0.6, 1.2]; at[boiled ? 'lime2' : 'lime1'] = [x + 2.0, 1.2, 0.4];
    });
    return at;
  }, { elev: 0.24, turn: 0, view: [10, 4.6], look: [-0.6, 1.85, 0], px: 220 }),
  'steam-bottle': one(p => {
    lathe(p, [[0, 0.05], [1.4, 0.08], [2.2, 0.75], [2.35, 1.15], [2.22, 1.18], [2.05, 0.85], [1.35, 0.3], [0, 0.28]], paint(0x8a5a3c, { side: THREE.DoubleSide }), 0, 0, 0, 72);
    cyl(p, 1.95, 1.4, 0.62, matte(0xe0c290, { roughness: 1 }), 0, 0.6, 0, 64);
    for (let i = 0; i < 900; i++) { const a = i * 2.4, r = 1.92 * Math.sqrt(seed(i)); ball(p, r * Math.cos(a), 0.91, r * Math.sin(a), 0.028, 0.02, 0.028, matte([0xc9a46c, 0xf0d8a8, 0xb89058][i % 3])); }
    const g = grp(p, -0.35, 0.72, 0.3);
    lathe(g, [[0, 0.08], [0.54, 0.08], [0.56, 0.2], [0.56, 0.95], [0, 0.95]], new THREE.MeshPhysicalMaterial({ color: 0xe6d58a, roughness: 0.1, transparent: true, opacity: 0.6, depthWrite: false }), 0, 0, 0, 48).renderOrder = 3;
    lathe(g, [[0, 0], [0.6, 0], [0.64, 0.1], [0.64, 1.45], [0.34, 1.75], [0.3, 2.05], [0.36, 2.1]], M.clear(0xcfe0d8, 0.22), 0, 0, 0, 48).renderOrder = 6;
    for (const k of [-1, 1]) line(g, [k * 0.635, 0.15, 0], [k * 0.635, 1.45, 0], M.clear(0x7fa89a, 0.6), 0.018);
    B.blob(g, (x, y, z) => Math.hypot(x / 1.15, (y - 0.55) / 0.85, z) - 0.25 + 0.035 * Math.sin(x * 19) * Math.sin(y * 17 + z * 13), [-0.45, 0.2, -0.35], [0.45, 0.9, 0.35], 0.018, B.flesh(0xb65a52, { roughness: 0.6 }));
    B.pipe(g, [[0, 0.72, 0], [0.02, 1.5, 0], [0.04, 2.12, 0.05], [0.35, 2.1, 0.2], [0.55, 1.5, 0.5], [0.8, 0.5, 0.7]], 0.014, matte(0xf1ead8), { m: 6 });
    M.thermo(p, 1.05, 0.55, 0.2, { len: 3.0, to: 0.46, rz: -0.18 });
    return { bottle: [-0.9, 1.7, 0.4], meat: [-0.35, 1.3, 0.75], juice: [-0.1, 1.0, 0.9], sand: [-1.6, 0.95, 0.6], thermo: [1.5, 2.9, 0.2] };
  }, { elev: 0.34, turn: -0.1, view: [5.6, 4.6], look: [0, 1.65, 0], px: 240 }),
};
