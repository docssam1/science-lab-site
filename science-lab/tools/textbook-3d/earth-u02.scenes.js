// 고등 지구과학 2단원 「지구의 역사와 한반도의 암석」 3D 장면.
// 화석 돌판·암석 표본·판 경계 단면·지질 구조는 앞 단원의 장면을 그대로 다시 찍는다.
import * as E from './parts-earth-u02.js';
import { SCENES as H2 } from './h2-u01.scenes.js';
import { SCENES as M2 } from './m21-u02.scenes.js';
import { SCENES as S5 } from './s51-u01.scenes.js';
import * as T from './parts-h1-u03-plate.js';
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [9, 7], look: [0, 1.4, 0], ground: 0.2, ...o, build });
const plate = (build, o = {}) => one(build, { view: [7.6, 6.2], look: [0, -0.75, 0], ground: 0, ...o });

export const SCENES = {
  'open': { bleed: true, elev: 0.19, turn: 0, px: 180, view: [11.4, 9.5], look: [0, 3.4, 0], ground: 0.1, build: p => E.opener(p) },
  'columns': one(p => E.columnCliff(p), { view: [9.6, 6.6], look: [0, 1.6, 0], elev: 0.3, turn: -0.28 }),
  'gorge': one(p => E.gorge(p), { view: [9.8, 6.4], look: [0, 1.5, 0], elev: 0.3, turn: -0.2, px: 210 }),
  'tuffcone': one(p => E.tuffCone(p), { view: [10, 6.8], look: [0, 0.8, 0], elev: 0.55, turn: -0.2 }),
  'fos-trilo': H2['fos-trilo'],
  'fos-ammo': H2['fos-ammo'],
  'fos-numm': H2['fos-numm'],
  'fos-fern': H2['fos-fern'],
  'fos-coral': H2['fos-coral'],
  'fos-grapt': H2['fos-grapt'],
  'fos-track': H2['fos-track'],
  'fos-mammoth': H2['fos-mammoth'],
  'granite': M2['granite'],
  'basalt': M2['basalt'],
  'gabbro': M2['gabbro'],
  'rhyolite': M2['rhyolite'],
  'gneiss': M2['gneiss'],
  'schist': M2['schist'],
  'shale': M2['shale'],
  'marble': M2['marble'],
  'quartzite': M2['quartzite'],
  'limestone': M2['limestone'],
  'st-fold': S5['st-fold'],
  'st-fault': S5['st-fault'],
  'plate-ridge': plate(p => T.ridgeBlock(p)),
  'plate-subduct': plate(p => T.subductBlock(p)),
};
