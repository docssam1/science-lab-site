// 중등 2-1 2단원 「지권의 변화」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as R from './parts-m21-u02-rock.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, mesh, lathe } = P, PI = Math.PI, H = PI / 2;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [11, 8], look: [0, 1.2, 0], ground: 0.2, ...o, build });
// 암석 표본: 같은 크기 틀, 같은 각도
const spec = (kind, o) => one(p => { R.rock(p, kind, 0, 0, 0, 1, o); return { top: [0, 1.15, 0.2], front: [0.1, 0.5, 0.92] }; }, { elev: 0.42, turn: -0.35, view: [3.4, 2.7], look: [0, 0.6, 0], px: 330, ground: 0.26 });
export const SCENES = {
  'basalt': spec('basalt', { sd: 2, holes: 190, lumpy: 0.2, seg: 560 }),
  'rhyolite': spec('rhyolite', { sd: 7, cut: 14, q: 20 }),
  'granite': spec('granite', { sd: 4, cut: 15, q: 18 }),
  'gabbro': spec('gabbro', { sd: 11, cut: 14, q: 18 }),
  'shale': spec('shale', { sd: 5, sh: [1.35, 0.72, 1.0], cut: 13, q: 30, steps: 9, lumpy: 0.1, top: 0.46 }),
  'sandstone': spec('sandstone', { sd: 8, q: 16, sh: [1.22, 0.8, 0.95] }),
  'conglomerate': spec('conglomerate', { sd: 6, pebbles: 170, q: 10, lumpy: 0.14, seg: 560 }),
  'limestone': one(p => { R.rock(p, 'limestone', 0, 0, 0, 1, { sd: 9, q: 14 }).material.color.set(0xc4c8cd); return { top: [0, 1.15, 0.2], front: [0.1, 0.5, 0.92] }; }, { elev: 0.42, turn: -0.35, view: [3.4, 2.7], look: [0, 0.6, 0], px: 330, ground: 0.26 }),
  'schist': spec('schist', { sd: 13, sh: [1.32, 0.66, 0.98], q: 24, steps: 11, wavy: 0.07, seg: 520, bump: 2.6 }),
  'gneiss': spec('gneiss', { sd: 12, q: 16 }),
  'marble': spec('marble', { sd: 15, q: 26, cut: 13, lumpy: 0.1, bump: 1.2 }),
  'quartzite': spec('quartzite', { sd: 21, q: 40, cut: 12, lumpy: 0.08, bump: 1.2 }),
};
import * as K from './parts-m21-u02.js';
import { clip } from './parts.js';
// 광물 표본: 같은 크기 틀
const minr = (build, o = {}) => one(build, { elev: 0.36, turn: -0.3, view: [3.6, 3.1], look: [0, 0.85, 0], px: 310, ground: 0.26, ...o });
const bed = (p, c = 'bed', s = 0.6) => R.rock(p, c, 0, 0, 0, s, { sd: 41, sh: [1.55, 0.5, 1.15], tex: 768, seg: 200, flat: 0.5 });
Object.assign(SCENES, {
  'quartz': minr(p => { bed(p, 'quartzRock', 0.62); K.quartz(p, -0.1, -0.02, 0, 0.82, { h: 2.0, tilt: 0.06, turn: 0.2, sd: 1 }); K.quartz(p, 0.36, 0, 0.15, 0.62, { h: 1.7, tilt: -0.5, turn: 0.9, sd: 2 }); K.quartz(p, -0.42, 0, 0.14, 0.56, { h: 1.5, tilt: 0.56, turn: -0.3, sd: 3 }); K.quartz(p, 0.16, 0.02, 0.4, 0.4, { h: 1.4, tilt: -0.22, lean: 0.55, sd: 4 }); return { tip: [-0.2, 2.45, 0], side: [-0.05, 1.3, 0.4] }; }),
  'feldspar': minr(p => { K.feldspar(p, 0, 0, 0, 1.35, { turn: 0.35 }); return { face: [0.1, 1.0, 0.75], top: [0, 1.7, 0] }; }),
  'biotite': minr(p => { K.biotite(p, 0.1, 0, 0, 1.45); return { sheet: [-0.55, 1.2, 0.3], edge: [0.8, 0.45, 0.85] }; }, { elev: 0.34 }),
  'amphibole': minr(p => { K.amphibole(p, 0, 0.37, 0.1, 1.25, { len: 2.3, turn: 0.3, sd: 2 }); K.amphibole(p, 0.1, 0.92, -0.35, 1.0, { len: 2.1, turn: -0.25, tiltY: -0.16, sd: 5 }); K.amphibole(p, -0.3, 0.19, 0.75, 0.62, { len: 2.2, turn: 0.75, sd: 9 }); return { long: [0, 0.8, 0.5] }; }),
  'pyroxene': minr(p => { K.pyroxene(p, -0.25, 0, 0, 1.3, { turn: 0.5 }); K.pyroxene(p, 0.75, 0, 0.35, 0.72, { turn: -0.2, lean: -0.1 }); return { face: [-0.2, 0.9, 0.75] }; }),
  'olivine': minr(p => { K.olivine(p, 0, 0, 0, 1.2); return { grain: [0.2, 1.0, 0.8] }; }),
  'calcite': minr(p => { K.calcite(p, 0, 0, 0, 1.4); return { face: [0, 0.9, 0.9] }; }),
  'pyrite': minr(p => { K.pyrite(p, 0, 0, 0, 1.3); return { face: [-0.1, 0.8, 0.7] }; }),
  'chalcopyrite': minr(p => { K.chalco(p, 0, 0, 0, 1.3); return { face: [0, 0.8, 0.9] }; }),
  'gold': minr(p => { K.gold(p, 0, 0, 0, 1.3); return { grain: [0.2, 1.05, 0.55] }; }, { elev: 0.5 }),
  'magnetite': minr(p => { K.magnetite(p, 0, 0, 0, 1.2); return { face: [-0.1, 1.0, 0.6] }; }),
  'hematite': minr(p => { K.hematite(p, 0, 0, 0, 1.3); return { face: [0, 0.8, 0.9] }; }),
});
// 확대해 본 겉면(같은 배율): 알갱이 크기를 견준다
const zoom = (kind, k = 1) => ({ elev: 0, turn: 0, view: [4.4, 4.4], look: [0, 0, 0], px: 200, ground: 0, build: p => { const t = R.sheet(3.8, 3.8, 250, (x, y) => R.PAT[kind](x * k + 2.3, y * k + 1.1, 0.37)); const m = new THREE.Mesh(new THREE.CircleGeometry(1.9, 128), R.material(t, { bump: 3 })); m.userData.noShadow = true; p.add(m); const rim = torus(p, 1.96, 0.075, metal(0xbfc5cb, { roughness: 0.25 }), 0, 0, 0.02); rim.userData.noShadow = true; return { mid: [0, 0, 0], edge: [1.35, -1.35, 0] }; } });
Object.assign(SCENES, {
  'zoom-basalt': zoom('basalt', 0.62),
  'zoom-rhyolite': zoom('rhyolite', 0.62),
  'zoom-gabbro': zoom('gabbro', 0.62),
  'zoom-granite': zoom('granite', 0.62),
  'zoom-gneiss': zoom('gneiss', 0.62),
  'zoom-schist': zoom('schist', 0.62),
});
// 조흔판: 광물과 그 앞에 그은 자국
const streakRow = list => p => { const out = {}; list.forEach(([name, color, make], i) => { const x = (i - (list.length - 1) / 2) * 2.35; make(p, x); K.streakPlate(p, x, 1.25, color); out['min' + (i + 1)] = [x, 0.95, -0.35]; out['streak' + (i + 1)] = [x, 0.2, 1.25]; }); return out; };
const sm = f => (p, x) => f(p, x, 0, -0.5, 0.76);
Object.assign(SCENES, {
  'streak-yellow': one(streakRow([['gold', '#d9a916', sm(K.gold)], ['chalcopyrite', '#2f3b2c', sm(K.chalco)], ['pyrite', '#26241f', sm(K.pyrite)]]), { elev: 0.75, turn: 0, view: [8, 5], look: [0, 0.4, 0.3], px: 230 }),
  'streak-dark': one(streakRow([['magnetite', '#151518', sm(K.magnetite)], ['hematite', '#8e3424', sm(K.hematite)]]), { elev: 0.75, turn: 0, view: [6, 5], look: [0, 0.4, 0.3], px: 250 }),
});
// 염산 반응과 긁기
const acid = fizz => p => {
  K.watchGlass(p, 0, 0, 1.65);
  const g = grp(p, 0, 0.06, 0); if (fizz) K.calcite(g, 0, 0, 0, 1.0); else K.quartz(g, -0.05, 0.42, 0, 1, { h: 1.9, r: 0.46, tilt: H - 0.02, turn: 0.3 });
  const top = fizz ? 1.17 : 0.84;
  if (fizz) { K.splash(p, 0.05, top, 0.08, 0.36); K.foam(p, 0.02, top, 0.04, 0.5, 0.36, 260, 1.45); } else K.splash(p, 0.05, top + 0.01, 0.06, 0.2);
  K.dropper(p, 0.1, top + 0.55, 0.06, { tilt: 0.5 }).traverse(o => { o.userData.noShadow = true; });
  K.splash(p, 0.085, top + 0.36, 0.062, 0.055).scale.y = 0.085;
  K.reagent(p, -2.45, -0.25);
  return { drop: [0.08, top + 0.05, 0.2], mineral: [-0.4, 0.55, 0.75], dropper: [0.95, top + 2.1, 0.06], bottle: [-2.45, 1.0, 0.4], dish: [1.45, 0.25, 0.7] };
};
const bench = (o = {}) => ({ elev: 0.36, turn: -0.2, view: [7.2, 5.6], look: [-0.4, 1.6, 0], px: 210, ...o });
Object.assign(SCENES, {
  'acid-calcite': one(acid(true), bench()),
  'acid-quartz': one(acid(false), bench()),
  'scratch': one(p => { K.calcite(p, -0.2, 0, 0, 1.55, { turn: 0.25, clear: 0.94 }); const q = grp(p, 0.3, 1.8, 0.35); q.rotation.z = -0.75; q.rotation.x = 0.15; K.quartz(q, 0, 1.88, 0, 1.3, { h: 2.0, r: 0.36, lean: PI, clear: 0.96 }); tube(p, [[-0.75, 1.806, 0.55], [-0.4, 1.81, 0.48], [-0.05, 1.806, 0.45], [0.3, 1.803, 0.35]], 0.032, matte(0x5f584a)); for (let i = 0; i < 40; i++) K.rock(p, 'calc', -0.6 + 0.9 * ((i * 0.618) % 1), 1.79, 0.5 - 0.18 * ((i * 0.618) % 1) + 0.14 * (((i * 0.377) % 1) - 0.5), 0.016 + 0.02 * ((i * 0.53) % 1), { seg: 16, tex: 64, sd: i }); return { scratch: [-0.45, 1.83, 0.5], quartz: [1.3, 2.9, 0.35], calcite: [-0.7, 0.7, 0.95] }; }, { elev: 0.5, turn: -0.2, view: [8.2, 7.4], look: [0.4, 2.4, 0], px: 190 }),
  'magnet-magnetite': one(p => { K.magnetite(p, 0, 0, 0, 1.3); const at = [[0.95, 0.55, 0.62, 0.5, 0.2, 1.2], [0.55, 0.22, 0.95, -0.2, 0.3, 0.5], [-0.85, 0.5, 0.72, 0.3, -0.5, -0.9], [-0.35, 0.2, 1.05, 0.1, 0.2, -0.3], [0.2, 0.75, 0.85, 0.4, 0, 0.2], [1.2, 0.2, 0.3, -0.4, 0.6, 1.5], [-1.15, 0.24, 0.35, 0.2, -0.8, 1.2]]; at.forEach(([x, y, z, a, b, c]) => clip(p, x, y, z + 0.1, { s: 0.62, rot: [a, b, c] })); return { clips: [0.9, 0.5, 0.9], mineral: [-0.2, 1.4, 0.4] }; }, { elev: 0.32, turn: -0.2, view: [4.4, 3.6], look: [0, 0.85, 0], px: 300 }),
  'magnet-hematite': one(p => { K.hematite(p, -0.1, 0, -0.2, 1.3); [[1.35, 0.6, 0.3], [0.7, 1.15, -0.7], [-0.6, 1.2, 1.0], [-1.45, 0.75, -0.2], [0.1, 1.35, 0.6]].forEach(([x, z, a]) => P.lying(p, x, z, a, { s: 0.62 })); return { clips: [0.7, 0.05, 1.15], mineral: [-0.1, 0.9, 0.5] }; }, { elev: 0.45, turn: -0.2, view: [4.4, 3.6], look: [0, 0.6, 0.2], px: 300 }),
});
import * as G from './parts-m21-u02-geo.js';
import * as A from './parts-land.js';
import * as F from './parts-s51-u01.js';
import * as W from './parts-water.js';
const { seed } = W;
const { fbm, mix, ss, cl } = A;
// 도구
const tool = (build, o = {}) => one(build, { elev: 0.4, turn: -0.25, view: [4.6, 3.6], look: [0, 0.7, 0], px: 270, ...o });
const hclSet = (p, x, z) => { K.reagent(p, x - 0.45, z, { h: 1.9, r: 0.55 }); const d = grp(p, x + 0.55, 0.19, z + 0.25); const q = grp(d, 0, 0, 0); q.rotation.y = 0.35; K.dropper(q, -0.3, 0, 0.1, { tilt: 1.57 }); };
const eggWhole = (p, s = 1) => { G.eggHalf(p, -0.7, 0, 0.1, s, { tilt: 0.28, sd: 1 }); G.eggHalf(p, 0.75, 0.0, -0.2, s * 0.95, { tilt: -0.1, turn: 1.2, sd: 4 }); };
const eggCrumbs = (p, x, y, z, n, r, s) => { for (let i = 0; i < n; i++) { const a = i * 2.39996, k = Math.sqrt((i + 0.5) / n) * r; G.shard(p, x + Math.cos(a) * k, y + 0.06 + 0.16 * seed(i + 2) * (1 - k / r) + 0.04 * seed(i), z + Math.sin(a) * k, s, i * 3.7 + 1); } };
const vinegar = (p, x, crushed) => {
  const g = grp(p, x, 0, 0); const y = W.pool(g, 0.98, 0.07, 1.55, { color: 0xf0e2a4, top: 0xf8efc2, opacity: 0.34 });
  if (crushed) eggCrumbs(g, 0, 0.1, 0, 130, 0.82, 0.13); else { G.eggHalf(g, -0.33, 0.14, 0.12, 0.66, { tilt: 0.45, sd: 2 }); G.eggHalf(g, 0.38, 0.5, -0.12, 0.62, { tilt: -0.55, turn: 1.4, flip: true, sd: 5 }); }
  const n = crushed ? 420 : 80; for (let i = 0; i < n; i++) { const a = i * 2.39996, k = Math.sqrt(seed(i + 1)) * (crushed ? 0.86 : 0.74), h = seed(i * 3 + 2), yy = crushed ? 0.22 + h * h * 1.3 : 0.18 + h * 1.3, q = (crushed ? 0.018 + 0.028 * seed(i + 5) : 0.016 + 0.024 * seed(i + 5)); const b = W.ball(g, Math.cos(a) * k, Math.min(y - 0.05, yy), Math.sin(a) * k, q, q, q, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.82, depthWrite: false })); b.renderOrder = 4; b.userData.noShadow = true; }
  if (crushed) K.foam(g, 0, y, 0, 0.86, 0.86, 320, 1.15);
  W.beaker(g, 0, 0, 0, { r: 1, h: 2.3 });
};
Object.assign(SCENES, {
  'streak-plate': tool(p => { K.streakPlate(p, 0, 0, null, { w: 2.8, d: 2.2 }); return { plate: [0, 0.2, 0.4] }; }, { view: [4, 2.8], look: [0, 0.2, 0], px: 280, elev: 0.6 }),
  'hcl-bottle': tool(p => { hclSet(p, 0, 0); return { bottle: [-0.45, 1.1, 0.55], dropper: [0.6, 0.3, 0.5] }; }, { view: [6, 3.6], look: [0.15, 0.95, 0], px: 260 }),
  'clip-magnet': tool(p => { G.horseshoe(p, -0.5, -0.4, { turn: 0.55, s: 1.1 }); [[1.0, 0.5, 0.4], [1.4, -0.2, -0.7], [0.55, 0.9, 1.3], [1.55, 0.7, 2.2], [0.9, -0.55, 0.9]].forEach(([x, z, a]) => P.lying(p, x, z, a, { s: 0.72 })); return { magnet: [-0.5, 0.45, -0.4], clips: [1.1, 0.1, 0.4] }; }, { view: [5, 3.4], look: [0.2, 0.3, 0.2], px: 260, elev: 0.75 }),
  'loupe': tool(p => { G.loupe(p, -0.3, -0.5, { turn: 0.75, s: 1.15 }); return { lens: [-0.3, 0.25, -0.5] }; }, { view: [4.6, 3.2], look: [0.3, 0.2, 0.4], px: 260, elev: 0.85, turn: 0 }),
  'beaker': tool(p => { W.beaker(p, 0, 0, 0, { r: 1, h: 2.4 }); return { rim: [0, 2.4, 1] }; }, { view: [3.4, 3.6], look: [0, 1.2, 0], px: 260, elev: 0.3 }),
  'dropper': tool(p => { const q = grp(p, -1.25, 0.2, 0); K.dropper(q, 0, 0, 0, { tilt: 1.57 }); return { tip: [-1.25, 0.2, 0] }; }, { view: [4.2, 1.8], look: [0.1, 0.25, 0], px: 300, elev: 0.55, turn: 0 }),
  'eggshell-big': tool(p => { eggWhole(p, 1.15); return { shell: [-0.7, 0.9, 0.7] }; }, { view: [4.4, 3], look: [0, 0.6, 0], px: 280, elev: 0.55 }),
  'eggshell-crushed': tool(p => { eggCrumbs(p, 0, 0, 0, 260, 1.55, 0.125); return { bits: [0, 0.3, 0.8] }; }, { view: [4.4, 2.8], look: [0, 0.2, 0], px: 280, elev: 0.6 }),
  'vinegar-whole': tool(p => { vinegar(p, 0, false); return { shell: [-0.3, 0.6, 0.9], bubbles: [0.2, 1.2, 0.9] }; }, { view: [3.4, 3.4], look: [0, 1.15, 0], px: 270, elev: 0.36 }),
  'vinegar-crushed': tool(p => { vinegar(p, 0, true); return { shell: [-0.3, 0.35, 0.9], bubbles: [0.2, 1.55, 0.7] }; }, { view: [3.4, 3.4], look: [0, 1.15, 0], px: 270, elev: 0.36 }),
  'egg-vinegar': tool(p => { vinegar(p, -1.35, false); vinegar(p, 1.35, true); return { whole: [-1.35, 0.6, 1], crushed: [1.35, 0.6, 1] }; }, { view: [6.4, 3.8], look: [0, 1.15, 0], px: 230, elev: 0.34, turn: 0 }),
  'bottle-water': tool(p => { W.bottle(p, 0, 0, 0, { level: 2.05, mark: 2.05 }); return { level: [0.72, 2.05, 0.1] }; }, { view: [3, 3.9], look: [0, 1.5, 0], px: 250, elev: 0.26 }),
  'bottle-ice': tool(p => { W.bottle(p, 0, 0, 0, { level: 2.3, frozen: true, mark: 2.05 }); return { level: [0.72, 2.3, 0.1], mark: [0.75, 2.05, 0.1] }; }, { view: [3, 3.9], look: [0, 1.5, 0], px: 250, elev: 0.26 }),
  'i2-tools': tool(p => { K.streakPlate(p, -2.0, 0.7, null, { w: 2.0, d: 1.6 }); hclSet(p, -1.9, -1.3); G.horseshoe(p, 0.35, -1.5, { turn: 0.4, s: 0.85 }); [[0.0, 0.75, 0.4], [0.45, 1.05, -0.6], [0.55, 0.55, 1.3]].forEach(([x, z, a]) => P.lying(p, x, z, a, { s: 0.55 })); G.loupe(p, 2.3, -0.5, { turn: 0.4, s: 0.82 }); K.quartz(p, -0.55, 0, 0.05, 0.55, { h: 1.6, tilt: 0.15, sd: 1 }); K.calcite(p, 1.7, 0, -1.6, 0.75); K.magnetite(p, 1.2, 0, 0.6, 0.55); return { plate: [-2.0, 0.2, 0.7], hcl: [-2.35, 1.3, -1.0], clips: [0.3, 0.1, 0.9], magnet: [0.25, 0.4, -1.35], loupe: [2.3, 0.2, -0.5], minerals: [1.2, 0.6, 0.6], quartz: [-0.55, 0.9, 0.2] }; }, { view: [8, 4.8], look: [0.1, 0.5, 0], px: 210, elev: 0.66, turn: -0.1 }),
});
// 석회암(조개 화석이 보이는 것)
const scallop = (p, x, y, z, s, turn) => { const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s); G.patch(g, 160, 40, (u, v) => { const a = (u - 0.5) * 2.2, rib = Math.abs(Math.sin(a * 11)), r = (0.95 + 0.06 * rib) * v * (1 - 0.1 * a * a); const yy = 0.2 * Math.sin(Math.PI * Math.min(1, v * 0.92)) * (1 - 0.3 * a * a) * (0.45 + 0.55 * Math.pow(rib, 0.6) * v + 0.55 * (1 - v)) + 0.015 * Math.sin(v * 38); return [r * Math.sin(a), yy, r * Math.cos(a) - 0.45, G.hex(0xe9e2d2).lerp(G.hex(0x9d9484), 1 - Math.pow(rib, 0.5)).lerp(G.hex(0x8a8274), 0.3 * ss(0.6, 1, Math.sin(v * 38)))]; }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 })); tube(g, [[-0.22, 0.04, -0.47], [0, 0.11, -0.45], [0.22, 0.04, -0.47]], 0.05, matte(0xbdb5a4)); return g; };
Object.assign(SCENES, {
  'limestone-fossil': one(p => { R.rock(p, 'limestone', 0, 0, 0, 1, { sd: 9, sh: [1.35, 0.72, 1.05], q: 16, top: 0.5, lumpy: 0.1 }).material.color.set(0xc4c8cd); const yy = 0.72 * 0.68 + 0.5 * 0.72 + 0.015; scallop(p, -0.2, yy, 0.12, 0.66, 0.25); scallop(p, 0.62, yy - 0.03, -0.25, 0.27, -1.1); scallop(p, 0.45, yy - 0.02, 0.45, 0.18, 2.1); return { fossil: [-0.2, yy + 0.2, 0.2], rock: [0.1, 0.4, 1.0] }; }, { elev: 0.8, turn: -0.25, view: [3.6, 2.9], look: [0, 0.65, 0], px: 320, ground: 0.26 }),
});
// 풍화와 지형
const geo = (build, o = {}) => one(build, { elev: 0.24, turn: -0.2, view: [6, 4.4], look: [0, 1.6, 0], px: 200, ground: 0.26, ...o });
Object.assign(SCENES, {
  'freeze-1': geo(p => G.crackRock(p, { gap: 0.3, fill: 'water' }), { view: [5, 3.8], look: [0, 1.4, 0.2], px: 190 }),
  'freeze-2': geo(p => G.crackRock(p, { gap: 0.46, fill: 'ice' }), { view: [5, 3.8], look: [0, 1.4, 0.2], px: 190 }),
  'freeze-3': geo(p => { const at = G.crackRock(p, { gap: 0.62 }); G.gravel(p, Array.from({ length: 16 }, (_, i) => [0.1 + (seed(i) - 0.5) * 1.1, 0.07 + 0.1 * (i < 6), 1.05 + seed(i + 3) * 0.55, 0.06 + 0.13 * seed(i + 7) ** 3]), { cols: [0xcfc6b8, 0xb0a89b, 0x8b847a] }); return at; }, { view: [5, 3.8], look: [0, 1.4, 0.2], px: 190 }),
  'root-rock': geo(p => {
    G.crackRock(p, { gap: 0.72, top: 2.6, name: 'quartzite' });
    const bark = matte(0x664830, { roughness: 0.95 }), edge = y => 0.15 * Math.sin(y * 3.3 + 1) + 0.09 * Math.sin(y * 8.1) + 0.05 * fbm(y * 6, 2);
    G.taper(p, [[edge(2.2), 2.15, 0.45], [0.0, 2.65, 0.45], [0.1, 3.1, 0.4], [0.08, 3.5, 0.4]], 0.27, 0.13, bark);
    A.tree(p, 0.08, 2.75, 0.4, 1.65, 0);
    const down = (dx, z, y1, ph) => Array.from({ length: 9 }, (_, i) => { const t = i / 8, y = mix(2.45, y1, t), in_ = Math.min(y, 2.35); return [edge(in_) + dx * Math.sin(Math.PI * Math.min(1, t * 1.3)) + 0.08 * Math.sin(i * 1.9 + ph) * (i ? 1 : 0), y, z + 0.05 * Math.sin(i * 2.3 + ph)]; });
    G.taper(p, down(-0.14, 0.82, 0.7, 0), 0.15, 0.015, bark); G.taper(p, down(0.18, 0.72, 1.0, 2), 0.11, 0.012, bark);
    [[1.95, -1, 0.55], [1.65, 1, 0.6], [1.3, -1, 0.34], [1.1, 1, 0.28]].forEach(([y, sd, l]) => G.taper(p, [[edge(y), y + 0.16, 0.82], [edge(y) + sd * l * 0.45, y - 0.01, 0.98], [edge(y) + sd * l * 0.8, y - 0.2, 1.02], [edge(y) + sd * l, y - 0.45, 0.98]], 0.05, 0.008, bark));
    [[-1, 0.55], [1, 0.62]].forEach(([sd, l]) => G.taper(p, [[0, 2.6, 0.5], [sd * l, 2.72, 0.85], [sd * l * 1.6, 2.58, 1.0], [sd * l * 2.1, 2.25, 1.0], [sd * l * 2.3, 1.85, 1.0]], 0.14, 0.015, bark));
    A.grass(p, [-2.3, 2.3, 0.9, 1.9], { n: 900, h: () => 0, skip: (x, z) => Math.abs(x) < 0.3 && z < 1.2, size: 0.18 });
    return { root: [edge(1.3), 1.3, 1.0], crack: [edge(0.95), 0.95, 0.95], tree: [0.1, 3.9, 1.0] };
  }, { view: [6, 6], look: [0, 2.3, 0.2], px: 175, elev: 0.18 }),
  'dome': geo(p => { const at = G.dome(p); [[-3.9, 0.9], [-3.3, 2.0], [3.6, 1.4], [4.1, 0.2], [2.9, 2.4], [-4.2, -0.6], [-2.6, 2.7]].forEach(([x, z], i) => A.tree(p, x, 0, z, 0.72 + 0.14 * (i % 3), 1)); A.grass(p, [-4.6, 4.6, 0.5, 3.4], { n: 1800, h: () => 0, skip: (x, z) => Math.hypot(x / 1.05, z / 0.9) < 3.15, size: 0.18 }); return at; }, { view: [11, 6], look: [0, 1.55, 0], px: 140, elev: 0.22, turn: -0.15, ground: 0.22 }),
  'mushroom-rock': geo(G.mushroom, { view: [7.6, 5], look: [0, 1.55, 0], px: 190, elev: 0.2 }),
  'cave': geo(G.cave, { view: [9, 6.6], look: [0, 2.25, 0], px: 170, elev: 0.2, turn: -0.14, ground: 0.24 }),
  'soil': geo(p => G.soil(p), { view: [6.2, 5.4], look: [0, 1.85, 0.2], px: 190, elev: 0.2, turn: -0.22 }),
  'soil-a': geo(p => G.soil(p), { view: [6.4, 5.9], look: [0, 1.85, 0.2], px: 170, elev: 0.14, turn: -0.12 }),
  'soil-b': geo(p => G.soil(p, ['A', 'R'], { th: { A: 0.18, R: 3.1 }, plants: false }), { view: [6.4, 5.9], look: [0, 1.85, 0.2], px: 170, elev: 0.14, turn: -0.12 }),
  'soil-c': geo(p => G.soil(p, ['A', 'C', 'R'], { th: { A: 0.6, C: 1.35, R: 1.1 } }), { view: [6.4, 5.9], look: [0, 1.85, 0.2], px: 170, elev: 0.14, turn: -0.12 }),
  'cliff': geo(p => { const L = [{ t: 0.55, k: 'mud', c: 0x8a7466 }, { t: 0.42, k: 'sand', c: 0xd6b77f }, { t: 0.3, k: 'mud', c: 0x6f6862 }, { t: 0.62, k: 'sand', c: 0xc79a66 }, { t: 0.45, k: 'gravel' }, { t: 0.38, k: 'mud', c: 0x9a6f58 }, { t: 0.7, k: 'sand', c: 0xdcc191 }]; const s = F.strata(p, { w: 7.4, d: 2.6, h: 3.5, layers: L, wave: 0.07, rough: 1.25, res: 100, cover: 'grass', top: (x, z) => 3.35 + 0.3 * fbm(x * 0.6, z) }); [[-2.9, -0.4], [-1.6, 0.1], [0.4, -0.6], [2.0, 0], [3.0, -0.5]].forEach(([x, z], i) => A.tree(p, x, 3.4, z, 0.5 + 0.12 * (i % 3), i % 2)); [[-3.3, 1.8, 0.3, 4], [-2.6, 2.1, 0.18, 9], [3.0, 1.9, 0.36, 2], [2.3, 2.2, 0.16, 7]].forEach(([x, z, r, sd]) => F.chunk(p, sd % 2 ? 'sand' : 'mud', x, 0, z, r, { sd, sh: [1.3, 0.8, 1], seg: 140 })); return { layers: s.at(3, 2.6) }; }, { view: [10, 5.8], look: [0, 2.05, 0], px: 165, elev: 0.2, turn: -0.3 }),
  'scree': geo(G.scree, { view: [14.4, 11], look: [0, 2.9, -0.8], px: 135, elev: 0.26, turn: -0.08, ground: 0.2 }),
  'stele-marble': geo(p => ({ face: G.stele(p, 0, 'marble', true) }), { view: [3.2, 4], look: [0, 1.65, 0], px: 250, elev: 0.14, turn: -0.3 }),
  'stele-granite': geo(p => ({ face: G.stele(p, 0, 'granite', false) }), { view: [3.2, 4], look: [0, 1.65, 0], px: 250, elev: 0.14, turn: -0.3 }),
  'volcano': geo(p => { A.land(p, { w: 12, d: 9, n: 200, base: -0.5, h: (x, z) => 0.03 + 0.06 * fbm(x, z), color: (x, z) => fbm(x * 2, z * 2) > 0 ? 0x86a65b : 0x739a4d }); const v = grp(p, 0, 0.02, -0.6); A.volcano(v, { R: 3.6, top: 3.0, vent: 0.48, lava: [[1.2, 2.6, 0.07], [2.1, 2.0, 0.055], [0.7, 1.6, 0.04]] }); A.plume(p, 0, 3.1, -0.6, 1.05, { lean: 0.9 }); A.bombs(p, 0, 3.1, -0.9, 12, 0.8); [[-4.4, 1.6], [-3.6, 2.7], [4.2, 2.0], [4.9, 0.6], [3.3, 3.0], [-5.0, 0]].forEach(([x, z], i) => A.tree(p, x, 0.04, z, 0.7 + 0.15 * (i % 3), i % 2)); return { crater: [0, 3.0, -0.6], lava: [0.8, 1.2, 1.2], ash: [1.4, 5.2, -0.6] }; }, { view: [14, 9.4], look: [0.3, 3.0, -0.4], px: 135, elev: 0.18, turn: 0 }),
});
// 지구 단면과 지구본
const cutEarth = p => {
  const R0 = 2.4, map = G.texOf(G.driftTex(0)); map.wrapS = THREE.RepeatWrapping;
  const start = Math.PI * 0.75, len = Math.PI * 1.5, sg = new THREE.SphereGeometry(R0, 200, 130, start, len), uv = sg.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, (start + uv.getX(i) * len) / (2 * Math.PI) - 0.04);
  mesh(p, sg, new THREE.MeshStandardMaterial({ map, roughness: 0.6 }));
  const face = G.layerFace(), fm = new THREE.MeshStandardMaterial({ map: face, roughness: 0.75, emissive: 0xffffff, emissiveMap: face, emissiveIntensity: 0.14, side: THREE.DoubleSide });
  for (const a of [-Math.PI / 4, -3 * Math.PI / 4]) { const m = mesh(p, new THREE.CircleGeometry(R0, 160, -Math.PI / 2, Math.PI), fm); m.rotation.y = a; m.userData.noShadow = true; }
  const d = [Math.SQRT1_2, Math.SQRT1_2], at = (r, e) => [d[0] * r * R0 * Math.cos(e), r * R0 * Math.sin(e), d[1] * r * R0 * Math.cos(e)];
  return { crust: at(0.99, 0.62), mantle: at(0.76, 0.34), outer: at(0.37, 0.18), inner: at(0.11, -0.35), center: [0, 0, 0], surface: at(1, 0.95) };
};
const fan = (p, { R0 = 6.4, half = 0.36, thick = 0.6 } = {}) => {
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, R0, Math.PI / 2 + half, Math.PI / 2 - half, true); sh.lineTo(0, 0);
  const g = new THREE.ExtrudeGeometry(sh, { depth: thick, bevelEnabled: false, curveSegments: 90 }), a = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < a.count; i++) uv.setXY(i, a.getX(i) / (2 * R0) + 0.5, a.getY(i) / (2 * R0) + 0.5);
  const tex = G.layerFace(2048), fm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.12 });
  mesh(p, g, fm, 0, 0, -thick / 2);
  const cv = G.driftTex(0, { W: 1024 }), top = new THREE.MeshStandardMaterial({ map: G.texOf(cv), roughness: 0.7 });
  const cap = new THREE.CylinderGeometry(R0 + 0.012, R0 + 0.012, thick, 100, 1, true, Math.PI - half, 2 * half); cap.rotateX(Math.PI / 2); mesh(p, cap, top);
  const at = r => [0, r * R0, thick / 2 + 0.02];
  return { crust: at(0.989), mantle: at(0.77), outer: at(0.37), inner: at(0.11), surface: [R0 * Math.sin(half), R0 * Math.cos(half), 0.3], center: [0, 0, thick / 2] };
};
const space = (build, o = {}) => ({ elev: 0, turn: 0, view: [5.6, 5.4], look: [0, 0, 0], px: 210, ground: 0, build, ...o });
Object.assign(SCENES, {
  'earth-cut': space(cutEarth, { elev: 0.3, view: [5.3, 5.3] }),
  'earth-wedge': space(p => fan(p), { view: [5.4, 7], look: [0, 3.25, 0], px: 180, turn: -0.2, elev: 0.12 }),
  'globe-pangaea': space(p => { G.globeMap(p, G.driftTex(1), 2.4, 10, -8); }),
  'globe-split': space(p => { G.globeMap(p, G.driftTex(0.45), 2.4, -5, 0); }),
  'globe-now': space(p => { G.globeMap(p, G.driftTex(0), 2.4, -15, 5); }),
});
const wmap = o => ({ elev: 0, turn: 0, view: [12.04, 5.04], look: [0, 0, 0], px: 180, ground: 0, bleed: true, build: p => G.mapPlane(p, G.worldMap(o), 12) });
Object.assign(SCENES, {
  'world-base': wmap({}),
  'world-plates': wmap({ plates: true }),
  'world-quakes': wmap({ quakes: true }),
  'world-volcanoes': wmap({ volcanoes: true }),
});
// 야외 큰 장면. 하늘·먼 산·땅 세 겹
const skyBack = (p, stops, z = -26, sh = 44, sy = 6) => { const cv = document.createElement('canvas'); cv.width = 16; cv.height = 512; const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); stops.forEach(([a, c]) => gr.addColorStop(a, c)); g.fillStyle = gr; g.fillRect(0, 0, 16, 512); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = mesh(p, new THREE.PlaneGeometry(90, sh), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), 0, sy, z); m.userData.noShadow = true; return m; };
const clouds = (p, list) => list.forEach(([x, y, z, s], i) => { for (let k = 0; k < 14; k++) { const a = k / 14, m = W.ball(p, x + (a - 0.5) * 3.2 * s, y + (seed(k + i * 9) - 0.3) * 0.45 * s * Math.sin(Math.PI * a), z + seed(k) * 0.3, (0.3 + 0.35 * Math.sin(Math.PI * a)) * s, (0.2 + 0.28 * Math.sin(Math.PI * a)) * s, 0.3 * s, new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x8ea6b8 })); m.userData.noShadow = true; } });
const ridge = (p, z, hh, color, sd, w = 70) => { const sh = new THREE.Shape(); sh.moveTo(-w / 2, -3); for (let i = 0; i <= 140; i++) { const x = -w / 2 + w * i / 140; sh.lineTo(x, hh * (0.6 + 1.1 * fbm(x * 0.16 + sd, sd) + 0.18 * fbm(x * 0.9, sd))); } sh.lineTo(w / 2, -3); const m = mesh(p, new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color, toneMapped: false }), 0, 0, z); m.userData.noShadow = true; return m; };
const opener = p => {
  skyBack(p, [[0, '#6fb1e4'], [0.42, '#aed6f1'], [0.66, '#e6f3fa'], [1, '#e6f3fa']]);
  clouds(p, [[-4.6, 8.4, -18, 1.2], [0.6, 9.4, -20, 0.85], [6.0, 8.6, -18, 0.75]]);
  ridge(p, -19, 2.6, 0xa9c4d4, 3); ridge(p, -16, 1.6, 0x8fb0a6, 8);
  const river = z => 2.1 + 1.0 * Math.sin(z * 0.55 + 0.6) + 0.5 * ss(0, 6, z), wid = z => 0.34 + 0.5 * ss(-1, 5, z), shore = x => 3.4 - 0.55 * (x - 2);
  const mount = (x, z) => { const q = Math.hypot((x + 5.2) / 3.2, (z + 3.0) / 3.8); return q < 1 ? 5.6 * Math.pow(1 - q * q, 1.15) * (1 + 0.34 * fbm(x * 0.9, z * 0.9) + 0.14 * Math.abs(fbm(x * 3, z * 3)) * 2) : 0; };
  const h = (x, z) => { let y = 0.1 + 0.18 * fbm(x * 0.45, z * 0.45) + mount(x, z); const k = Math.abs(x - river(z)); if (z > -8) y -= 0.55 * ss(wid(z) + 0.4, wid(z) - 0.15, k); y -= 0.65 * ss(-0.4, 1.0, z - shore(x)) * ss(2.0, 3.6, x); return y; };
  A.land(p, { w: 34, d: 24, n: 620, base: -1.6, h, layers: [0x5c412c, 0xa4713f, 0xc29a62, 0x8a8378], color: (x, z, y, sl) => {
    if (mount(x, z) > 0.25) { const n = A.noise(x * 17 + z * 9, y * 19 + z * 13), c = G.hex(0xd9d0c4); if (n > 0.72) c.set(0xe8c9bb); else if (n < 0.3) c.set(0x8e877f); c.multiplyScalar(0.9 + 0.35 * fbm(x * 2, y * 1.5 + z)); if (mount(x, z) < 1.1 && fbm(x * 2.5, z * 2.5) > 0) c.lerp(G.hex(0x769a4c), 0.8); return c.getHex(); }
    const k = Math.abs(x - river(z)); if (k < wid(z) + 0.28 || (x > 2.4 && z - shore(x) > -0.75)) return fbm(x * 5, z * 5) > 0 ? 0xd9c08f : 0xc9ab7c; return fbm(x * 0.7, z * 0.7) > 0.03 ? 0x7fa84e : fbm(x * 3, z * 3) > 0 ? 0x8fb75a : 0x99bd63; },
    water: (x, z) => (Math.abs(x - river(z)) < wid(z) + 0.45 && z > -8) || (x > 2 && z - shore(x) > -0.8) ? -0.14 : -9, wcolor: (x, z, dep) => { const c = G.hex(0x8fd2e6).lerp(G.hex(0x2f7fb6), cl(dep * 1.3)); if (dep < 0.07 && z - shore(x) > -0.9 && x > 2.5) c.set(0xf2fbff); else if (A.noise(x * 2.4 + z, z * 8) > 0.74) c.lerp(G.hex(0xdff4fc), 0.55); return c.getHex(); } });
  const vol = grp(p, 3.2, 0.1, -10.5); A.volcano(vol, { R: 4.2, top: 4.0, vent: 0.55, lava: [[1.35, 2.2, 0.06], [2.0, 1.6, 0.045]], soft: 1.3 }); A.plume(p, 3.2, 4.1, -10.5, 1.0, { lean: 0.7 });
  const cliff = grp(p, -0.5, 0, -4.6); cliff.rotation.y = 0.12; F.strata(cliff, { w: 5.4, d: 2.6, h: 3.3, wave: 0.08, rough: 1.3, res: 90, cover: 'grass', warp: x => 0.22 * Math.sin(x * 0.5 + 0.4), top: (x, q) => 3.0 + 0.45 * fbm(x * 0.5, q * 0.6) - 0.8 * ss(1.8, 3.2, x), layers: [{ t: 0.5, k: 'mud', c: 0x86705f }, { t: 0.42, k: 'sand', c: 0xd9b97e }, { t: 0.26, k: 'mud', c: 0x5f5854 }, { t: 0.55, k: 'sand', c: 0xbf8a58 }, { t: 0.36, k: 'gravel' }, { t: 0.34, k: 'mud', c: 0x9c5f49 }, { t: 0.8, k: 'sand', c: 0xe2c794 }] });
  [[-2.1, -0.3], [-1.1, 0.2], [0.2, -0.5], [1.3, 0.1]].forEach(([x, z], i) => A.tree(cliff, x, 3.0 + 0.45 * fbm(x * 0.5, z * 0.6), z, 0.62 + 0.14 * (i % 3), i % 2));
  [[-2.8, -2.6, 0.34, 4], [-1.9, -2.3, 0.2, 9], [1.9, -2.9, 0.28, 2]].forEach(([x, z, r, sd]) => F.chunk(p, sd % 2 ? 'sand' : 'mud', x, h(x, z) - 0.05, z, r, { sd, sh: [1.3, 0.8, 1], seg: 120 }));
  const rk = grp(p, -2.9, h(-2.9, 3.2) - 0.08, 3.2); rk.scale.setScalar(0.66); rk.rotation.y = 0.18;
  G.crackRock(rk, { gap: 0.6, top: 2.3, name: 'quartzite' });
  const bark = matte(0x664830, { roughness: 0.95 });
  G.taper(rk, [[0.05, 1.9, 0.45], [0.0, 2.35, 0.45], [0.12, 2.85, 0.4], [0.08, 3.3, 0.4]], 0.25, 0.12, bark); A.tree(rk, 0.08, 2.6, 0.4, 1.7, 0);
  G.taper(rk, [[0, 2.2, 0.6], [-0.1, 1.7, 0.9], [0.1, 1.3, 0.9], [-0.05, 0.8, 0.9]], 0.14, 0.015, bark);
  [[-1, 0.55], [1, 0.62]].forEach(([sd, l]) => G.taper(rk, [[0, 2.3, 0.5], [sd * l, 2.42, 0.85], [sd * l * 1.6, 2.28, 1.0], [sd * l * 2.1, 1.95, 1.0], [sd * l * 2.4, 1.4, 1.05]], 0.13, 0.015, bark));
  [[0.2, 4.4, 0.26], [-0.4, 4.0, 0.14], [0.8, 4.9, 0.11], [-4.8, 4.3, 0.3]].forEach(([x, z, r], i) => A.boulder(p, x, h(x, z) + r * 0.4, z, r, 0xbdb3a6));
  A.grass(p, [-7, 1.2, 0.4, 8], { n: 5600, h: (x, z) => h(x, z), skip: (x, z) => Math.abs(x - river(z)) < wid(z) + 0.4 || mount(x, z) > 0.6 || Math.hypot(x + 2.9, z - 3.2) < 1.2, size: 0.15 });
  A.grass(p, [3.0, 7, -7, 0.6], { n: 2600, h: (x, z) => h(x, z), skip: (x, z) => Math.abs(x - river(z)) < wid(z) + 0.4 || z - shore(x) > -1, size: 0.14 });
  [[-5.3, 2.0], [-4.5, 3.0], [-5.0, 0.9], [4.0, -3.4], [4.9, -4.6], [5.2, -2.4], [3.6, -5.6], [-3.0, -7.4], [-1.6, -8.0], [5.8, -1.6]].forEach(([x, z], i) => A.tree(p, x, h(x, z) - 0.03, z, 0.85 + 0.22 * (i % 3), i % 2));
  [[0.1, 2.5, 0.9, 0x2f6b4a, false], [0.95, 2.2, -0.5, 0xd9713c, true]].forEach(([x, z, turn, shirt, up]) => { const k = grp(p, x - 0.9, h(x - 0.9, z), z); k.scale.setScalar(0.56); A.child(k, 0, 0, { turn, shirt, hands: up ? [[-0.5, 1.0, 0.1], [0.55, 1.75, 0.55]] : undefined }); });
  return { volcano: [3.2, 4.2, -10.5], cliff: [-0.5, 1.7, -3.2], mountain: [-4.6, 3.8, -1.4], rock: [-3.0, 1.1, 4.0], river: [river(2), 0, 2], sea: [4.8, 0, 4] };
};
// 지구계의 다섯 구성 요소가 한 장면에
const system = p => {
  skyBack(p, [[0, '#0b1533'], [0.17, '#1a2f5e'], [0.23, '#5b93cc'], [0.33, '#bfe0f4'], [1, '#e9f5fb']], -14, 16, -1);
  for (let i = 0; i < 90; i++) { const m = W.ball(p, (seed(i) - 0.5) * 18, 3.9 + seed(i + 3) * 1.1, -13.8, 0.025, 0.025, 0.025, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); m.userData.noShadow = true; }
  const moon = W.ball(p, 5.0, 4.3, -13.6, 0.4, 0.4, 0.1, new THREE.MeshBasicMaterial({ color: 0xe9e6da, toneMapped: false })); moon.userData.noShadow = true;
  clouds(p, [[-4.6, 3.9, -6, 0.8], [3.2, 3.6, -8, 1.0], [0.0, 3.5, -5, 0.55]]);
  for (let i = 0; i < 34; i++) { const x = 2.2 + (seed(i) - 0.5) * 2.4, y = 3.1 - seed(i + 5) * 1.5; tube(p, [[x, y, -5.8], [x - 0.07, y - 0.28, -5.8]], 0.014, new THREE.MeshBasicMaterial({ color: 0x7fb4d8 })); }
  clouds(p, [[2.3, 3.4, -6, 0.75]]);
  const h = (x, z) => { const q = Math.hypot((x + 3.2) / 3.0, (z + 2.2) / 3.0); let y = 0.12 + 0.12 * fbm(x * 0.7, z * 0.7); if (q < 1) y += 3.4 * Math.pow(1 - q, 1.25) * (1 + 0.5 * fbm(x * 1.5, z * 1.5)); y -= 0.9 * ss(0.3, 2.1, x - 0.35 * z); return y; };
  A.land(p, { w: 12, d: 8, n: 360, base: -2.2, h, layers: [0x5c412c, 0xa4713f, 0xc29a62, 0x7d766c, 0x6b655d], color: (x, z, y, sl) => { if (y > 2.25 + 0.4 * fbm(x * 3, z * 3)) return 0xf2f7fa; if (y > 1.1) return fbm(x * 3, y * 5) > 0 ? 0x8a8279 : 0x76706a; if (x - 0.35 * z > 0.5) return 0xd8c08c; return fbm(x * 2, z * 2) > 0 ? 0x7fa84e : 0x93b95d; }, water: () => -0.12 });
  [[-5.2, 1.4], [-4.4, 2.5], [-3.3, 1.6], [-1.6, 0.6], [-2.2, 2.8], [-5.4, -0.2], [-0.8, -2.6]].forEach(([x, z], i) => A.tree(p, x, h(x, z) - 0.03, z, 1.0 + 0.25 * (i % 3), i % 2));
  A.grass(p, [-5.9, 0.6, -0.5, 3.9], { n: 3200, h, skip: (x, z) => x - 0.35 * z > 0.35, size: 0.16 });
  [[-0.9, 2.4, 0.45, 0xd9713c]].forEach(([x, z, turn, shirt]) => { const k = grp(p, x, h(x, z), z); k.scale.setScalar(0.62); A.child(k, 0, 0, { turn, shirt }); });
  for (const [x, y, z, s] of [[-0.2, 3.1, -1, 0.34], [0.6, 3.45, -1.4, 0.26], [-0.9, 3.55, -1.8, 0.22]]) for (const sd of [-1, 1]) G.taper(p, [[x, y, z], [x + sd * s * 0.5, y + s * 0.34, z], [x + sd * s * 1.15, y + s * 0.1, z]], 0.035, 0.006, matte(0x35404a));
  const fish = (x, y, z, s, c) => { const g = grp(p, x, y, z); W.ball(g, 0, 0, 0, 0.3 * s, 0.14 * s, 0.09 * s, matte(c, { roughness: 0.35 })); const t = mesh(g, new THREE.ConeGeometry(0.14 * s, 0.22 * s, 3), matte(c), -0.36 * s, 0, 0); t.rotation.z = -Math.PI / 2; t.scale.z = 0.25; W.ball(g, 0.19 * s, 0.03 * s, 0.08 * s, 0.028 * s, 0.028 * s, 0.02 * s, matte(0x1d232a)); };
  fish(3.0, -0.75, 4.1, 1.1, 0xf2a23c); fish(4.4, -1.25, 4.1, 0.85, 0xf2a23c); fish(2.4, -1.4, 4.1, 0.7, 0xe56b4c);
  return { geosphere: [-3.2, 2.4, 0.0], hydrosphere: [3.8, -0.1, 2.0], atmosphere: [0.2, 3.9, -5], biosphere: [-4.4, 1.3, 2.5], exosphere: [-3.5, 4.5, -13.8] };
};
Object.assign(SCENES, {
  'system': { bleed: true, elev: 0.16, turn: -0.08, px: 140, view: [13, 9], look: [0, 2.1, 0], ground: 0, build: system },
  'open': { bleed: true, elev: 0.36, turn: 0, px: 180, view: [11.8, 11.6], look: [0, 3.0, -1], ground: 0, build: opener },
});

const wave = p => {
  skyBack(p, [[0, '#7fbbe6'], [0.45, '#bfe0f4'], [1, '#e9f5fb']], -10, 14, 2);
  clouds(p, [[-3.2, 4.4, -8, 0.7], [2.6, 4.0, -8, 0.6]]);
  const edge = z => -0.9 + 0.35 * Math.sin(z * 1.7) + 0.3 * fbm(z * 1.4, 3);
  const h = (x, z) => x < edge(z) ? 2.5 + 0.25 * fbm(x * 0.8, z * 0.8) - 1.9 * ss(edge(z) - 0.3, edge(z), x) * (0.25 + 0.2 * fbm(z * 5, x)) : -0.9;
  A.land(p, { w: 10, d: 5, n: 320, base: -1.6, h, layers: [0x6d5a48, 0x9a7a55, 0xb99a6c, 0x8a7a68], color: (x, z, y) => y > 2.1 ? (fbm(x * 3, z * 3) > 0 ? 0x7fa84e : 0x93b95d) : (fbm(x * 1.5, y * 7) > 0.05 ? 0xb08d62 : fbm(y * 9, z) > 0 ? 0x8c6f52 : 0xc4a57a), water: (x, z) => x > edge(z) - 0.2 ? 0 : -9, wcolor: (x, z) => { const d = x - edge(z); if (d < 0.55 || Math.abs(d - 1.5 - 0.2 * Math.sin(z * 3)) < 0.13) return 0xf4fbff; return A.noise(x * 6 + z, z * 6) > 0.7 ? 0x8fd2e6 : 0x3f8fc2; } });
  for (let i = 0; i < 170; i++) { const z = -2.4 + 4.8 * seed(i), x = edge(z) + 0.05 + 0.55 * seed(i + 1) * seed(i + 2), y = 0.02 + 0.95 * Math.pow(seed(i + 3), 2.2); W.ball(p, x, y, z, 0.05 + 0.11 * seed(i + 4) * (1 - y * 0.6), 0.05 + 0.08 * seed(i + 5), 0.08, matte(0xf6fbff, { roughness: 0.6 })); }
  [[-3.4, -0.6], [-2.6, 1.0], [-4.2, 0.8]].forEach(([x, z], i) => A.tree(p, x, h(x, z) - 0.05, z, 0.7, i % 2));
  [[0.1, 1.9, 0.3], [-0.2, 2.3, 0.18], [0.7, 2.2, 0.14]].forEach(([x, z, r]) => A.boulder(p, x, 0.02, z, r, 0x9b8a74));
  return { cliff: [-1.5, 1.6, 2.4], sea: [2.6, 0.05, 1.2] };
};
const leafy = p => {
  skyBack(p, [[0, '#7fbbe6'], [0.45, '#bfe0f4'], [1, '#e9f5fb']], -10, 14, 2);
  clouds(p, [[-2.8, 4.3, -8, 0.6], [3.0, 3.9, -8, 0.7]]);
  const h = (x, z) => 0.1 + 0.12 * fbm(x * 0.7, z * 0.7);
  A.land(p, { w: 10, d: 5, n: 240, base: -1.2, h, layers: [0x5c412c, 0xa4713f, 0xc29a62], color: (x, z) => fbm(x * 2, z * 2) > 0 ? 0x7fa84e : 0x93b95d });
  A.tree(p, -1.4, h(-1.4, 0) - 0.05, 0, 2.3, 0); A.tree(p, -3.3, h(-3.3, -0.8) - 0.05, -0.8, 1.4, 1); A.tree(p, 0.2, h(0.2, -1.2) - 0.05, -1.2, 1.2, 0);
  A.grass(p, [-4.6, 4.6, -2.2, 2.2], { n: 2600, h, size: 0.16 });
  return { leaf: [-1.4, 2.6, 0.4], air: [2.4, 2.8, 0] };
};
const paper = p => {
  box(p, 7.6, 0.06, 6.0, matte(0xfdfbf4, { roughness: 0.9 }), 0, 0.03, 0);
  const ox = -2.8, oz = 2.4, at = (r, a) => [ox + r * Math.cos(a), 0.085, oz - r * Math.sin(a)];
  const R = 4.6, fill = [[R, 0xc9774a], [R * 0.547, 0xf0a93e], [R * 0.203, 0xf6dc7a]];
  fill.forEach(([r, c], i) => { const m = mesh(p, new THREE.CircleGeometry(r, 64, 0, H), matte(c, { roughness: 0.95 }), ox, 0.065 + i * 0.002, oz); m.rotation.x = -H; });
  const ink = matte(0x2d2a26);
  [R, R * 0.547, R * 0.203].forEach(r => tube(p, Array.from({ length: 33 }, (_, i) => at(r, i / 32 * H)), 0.018, ink));
  tube(p, [at(0, 0), at(R, 0)], 0.018, ink); tube(p, [at(0, 0), at(R, H)], 0.018, ink);
  const steel = metal(0xc8ced5, { roughness: 0.25 }), tip = at(R, 0.82), top = [ox + 1.5, 3.9, oz - 1.6];
  G.taper(p, [at(0, 0), [(ox + top[0]) / 2, 1.98, (oz + top[2]) / 2], top], 0.025, 0.11, steel);
  G.taper(p, [top, [(tip[0] + top[0]) / 2, 2.2, (tip[2] + top[2]) / 2], [tip[0], 0.55, tip[2]]], 0.11, 0.07, steel);
  G.taper(p, [[tip[0], 0.62, tip[2]], [tip[0], 0.3, tip[2]]], 0.085, 0.085, paint(0xe0a521));
  G.taper(p, [[tip[0], 0.3, tip[2]], [tip[0], 0.085, tip[2]]], 0.08, 0.008, matte(0x4a3a2a));
  W.ball(p, top[0], top[1], top[2], 0.17, 0.17, 0.17, steel);
  G.taper(p, [top, [top[0], top[1] + 0.55, top[2]]], 0.07, 0.07, paint(0x2f3438));
  [[0xc0432f, 2.3, 1.3, 0.2], [0x2f7a55, 2.7, 1.4, 0.05], [0xe0a521, 3.1, 1.5, -0.08]].forEach(([c, x, z, a]) => { const g = grp(p, x, 0.2, z); g.rotation.y = a; const b = cyl(g, 0.11, 0.11, 2.4, paint(c), 0, 0, 0); b.rotation.x = H; const t = mesh(g, new THREE.ConeGeometry(0.11, 0.36, 12), matte(0xd8b384), 0, 0, -1.38); t.rotation.x = -H; });
  return { center: at(0, 0), arc: at(R, 0.5) };
};
Object.assign(SCENES, {
  'inter-wave': { bleed: true, elev: 0.2, turn: 0, px: 150, view: [7.6, 5.6], look: [-0.3, 1.5, 0], ground: 0, build: wave },
  'inter-plant': { bleed: true, elev: 0.18, turn: 0, px: 150, view: [7.6, 5.6], look: [0, 2.0, 0], ground: 0, build: leafy },
  'compass-paper': one(paper, { elev: 0.72, turn: -0.12, view: [8.4, 7.4], look: [0, 1.0, 0], px: 200 }),
  'streak-one': one(streakRow([['chalcopyrite', '#2f3b2c', sm(K.chalco)]]), { elev: 0.75, turn: 0, view: [3.8, 4.6], look: [0, 0.4, 0.3], px: 250 }),
  'sandstone-bed': spec('sandstone', { sd: 8, q: 24, sh: [1.32, 0.8, 0.95], steps: 8, lumpy: 0.09, cut: 14 }),
});
