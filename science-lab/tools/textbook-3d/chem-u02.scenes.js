// 고등 화학 2단원 「물질의 구조와 성질」 3D 장면
import * as P from './parts-chem-u02.js';
import { SCENES as M21 } from './m21-u04.scenes.js';
import { grp, box, matte } from './parts.js';
const one = (build, o = {}) => ({ elev: 0.22, turn: -0.16, px: 200, view: [7, 6], look: [0, 1.2, 0], ground: 0.18, ...o, build });
const mol = (name, o = {}) => one(p => { const r = P.shape(p, name, { at: [0, 1.9, 0] }); const [c, a, b, d, e] = [r.c, ...r.ends]; return { atom: c, ...(a && { a }), ...(b && { b }), ...(d && { d }), ...(e && { e }) }; }, { elev: 0.16, turn: -0.1, view: [6.2, 5.6], look: [0, 1.9, 0], px: 170, ground: 0, ...o });
const bal = n => one(p => { const r = P.balloons(p, n); return { core: r.c, a: r.ends[0], b: r.ends[1], ...(r.ends[2] && { d: r.ends[2] }), ...(r.ends[3] && { e: r.ends[3] }) }; }, { elev: 0.2, turn: -0.12, view: [6.0, 5.8], look: [0, 1.9, 0], px: 150, ground: 0 });
const opener = p => {
  const left = grp(p, -0.55, 0, 0); M21.electrolysis.build(left);
  const air = grp(p); // 공중의 분자는 바닥 그림자를 만들지 않는다
  P.shape(air, 'H2O', { at: [2.75, 5.45, 0.3], s: 0.72, rot: [0, -0.35, 0] });
  P.shape(air, 'CH4', { at: [3.35, 3.35, 0.2], s: 0.66, rot: [0.12, 0.5, 0] });
  P.shape(air, 'CO2', { at: [1.7, 7.15, 0], s: 0.6, rot: [0, -0.2, 0.28] });
  air.traverse(o => { o.userData.noShadow = true; });
  return { water: [2.75, 5.35, 0.8] };
};

export const SCENES = {
  'open': one(opener, { elev: 0.2, turn: -0.1, view: [11.8, 10.8], look: [-0.1, 3.8, 0], px: 170 }),
  'hofmann': one(p => M21.electrolysis.build(p), { elev: 0.2, turn: -0.1, view: [10.6, 8.8], look: [0.1, 3.1, 0], px: 170 }),
  'molten': one(p => P.moltenCell(p), { elev: 0.56, turn: -0.08, view: [8.8, 5.6], look: [0.2, 1.7, 0], px: 190 }),
  'becl2': mol('BeCl2', { view: [6.2, 3.4] }),
  'bf3': mol('BF3'),
  'ch4': mol('CH4'),
  'nh3': mol('NH3'),
  'h2o': one(p => { const r = P.shape(p, 'H2O', { at: [0, 1.9, 0], rot: [0, -0.35, 0] }); return { atom: r.c, a: r.ends[0], b: r.ends[1] }; }, { elev: 0.16, turn: -0.1, view: [6.2, 5.6], look: [0, 1.9, 0], px: 170, ground: 0 }),
  'co2': mol('CO2', { view: [6.2, 3.4] }),
  'bal2': bal(2),
  'bal3': bal(3),
  'bal4': bal(4),
  'stream': one(p => P.streams(p), { elev: 0.12, turn: -0.08, view: [10.0, 9.6], look: [0.2, 3.4, 0], px: 160 }),
  'layers': one(p => P.layerTubes(p), { elev: 0.16, turn: -0.1, view: [6.0, 5.4], look: [0, 2.0, 0], px: 190 }),
};
