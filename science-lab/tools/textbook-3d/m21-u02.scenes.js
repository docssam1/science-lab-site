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
  'limestone': spec('limestone', { sd: 9, q: 14 }),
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
  'calcite': minr(p => { K.calcite(p, 0, 0, 0, 1.45); return { face: [0, 0.9, 0.9] }; }),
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
  if (fizz) { K.splash(p, 0.05, top, 0.08, 0.36); K.foam(p, 0.05, top, 0.08, 0.46, 0.34, 190, 1.05); } else K.splash(p, 0.05, top + 0.01, 0.06, 0.2);
  K.dropper(p, 0.1, top + 0.55, 0.06, { tilt: 0.5 });
  K.splash(p, 0.085, top + 0.36, 0.062, 0.055).scale.y = 0.085;
  K.reagent(p, -2.45, -0.25);
  return { drop: [0.08, top + 0.05, 0.2], mineral: [-0.4, 0.55, 0.75], dropper: [0.95, top + 2.1, 0.06], bottle: [-2.45, 1.0, 0.4], dish: [1.45, 0.25, 0.7] };
};
const bench = (o = {}) => ({ elev: 0.36, turn: -0.2, view: [7.2, 5.6], look: [-0.4, 1.6, 0], px: 210, ...o });
Object.assign(SCENES, {
  'acid-calcite': one(acid(true), bench()),
  'acid-quartz': one(acid(false), bench()),
  'scratch': one(p => { K.calcite(p, -0.2, 0, 0, 1.55, { turn: 0.25, clear: 0.94 }); const q = grp(p, 0.3, 1.8, 0.35); q.rotation.z = -0.75; q.rotation.x = 0.15; K.quartz(q, 0, 0.98, 0, 1, { h: 2.0, r: 0.34, lean: PI, clear: 0.92 }); tube(p, [[-0.75, 1.806, 0.55], [-0.4, 1.81, 0.48], [-0.05, 1.806, 0.45], [0.3, 1.803, 0.35]], 0.018, matte(0x8f8672)); for (let i = 0; i < 40; i++) K.rock(p, 'calc', -0.6 + 0.9 * ((i * 0.618) % 1), 1.79, 0.5 - 0.18 * ((i * 0.618) % 1) + 0.14 * (((i * 0.377) % 1) - 0.5), 0.016 + 0.02 * ((i * 0.53) % 1), { seg: 16, tex: 64, sd: i }); return { scratch: [-0.45, 1.83, 0.5], quartz: [1.3, 2.9, 0.35], calcite: [-0.7, 0.7, 0.95] }; }, { elev: 0.5, turn: -0.2, view: [6.4, 5.8], look: [0.2, 1.8, 0], px: 230 }),
  'magnet-magnetite': one(p => { K.magnetite(p, 0, 0, 0, 1.3); const at = [[0.95, 0.55, 0.62, 0.5, 0.2, 1.2], [0.55, 0.22, 0.95, -0.2, 0.3, 0.5], [-0.85, 0.5, 0.72, 0.3, -0.5, -0.9], [-0.35, 0.2, 1.05, 0.1, 0.2, -0.3], [0.2, 0.75, 0.85, 0.4, 0, 0.2], [1.2, 0.2, 0.3, -0.4, 0.6, 1.5], [-1.15, 0.24, 0.35, 0.2, -0.8, 1.2]]; at.forEach(([x, y, z, a, b, c]) => clip(p, x, y, z + 0.1, { s: 0.62, rot: [a, b, c] })); return { clips: [0.9, 0.5, 0.9], mineral: [-0.2, 1.4, 0.4] }; }, { elev: 0.32, turn: -0.2, view: [4.4, 3.6], look: [0, 0.85, 0], px: 300 }),
  'magnet-hematite': one(p => { K.hematite(p, -0.1, 0, -0.2, 1.3); [[1.35, 0.6, 0.3], [0.7, 1.15, -0.7], [-0.6, 1.2, 1.0], [-1.45, 0.75, -0.2], [0.1, 1.35, 0.6]].forEach(([x, z, a]) => P.lying(p, x, z, a, { s: 0.62 })); return { clips: [0.7, 0.05, 1.15], mineral: [-0.1, 0.9, 0.5] }; }, { elev: 0.45, turn: -0.2, view: [4.4, 3.6], look: [0, 0.6, 0.2], px: 300 }),
});
