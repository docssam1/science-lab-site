// 고등 지구과학 1단원 「대기와 해양의 상호작용」 3D 장면. 글자와 화살표는 SVG가 얹는다.
import { THREE } from './rig.js';
import * as E from './parts-earth-u01.js';
import * as M from './parts-m31-u02.js';
import * as G from './parts-h2-u02.js';
const one = (build, o = {}) => ({ elev: 0.16, turn: -0.1, px: 170, view: [8, 6], look: [0, 1.2, 0], ground: 0, ...o, build });

export const SCENES = {
  'open': one(p => E.opener(p), { view: [12.6, 11], look: [0, 0.9, 0], elev: 0.14, turn: -0.08, px: 190, ground: 0 }),
  'front-cold': one(p => M.front(p, 'cold'), { view: [11, 6.6], look: [0, 1.45, 0], elev: 0.13, turn: -0.09, px: 160 }),
  'front-warm': one(p => M.front(p, 'warm'), { view: [11, 6.6], look: [0, 1.45, 0], elev: 0.13, turn: -0.09, px: 160 }),
  'ty-cut': one(p => E.typhoonCut(p), { view: [13.6, 6.8], look: [0, 1.6, 0], elev: 0.14, turn: 0, px: 150 }),
  'cell-grow': one(p => E.cellStage(p, 'grow'), { view: [6, 6.6], look: [0, 2.0, 0], elev: 0.14, turn: -0.06, px: 150 }),
  'cell-mature': one(p => E.cellStage(p, 'mature'), { view: [6, 6.6], look: [0, 2.0, 0], elev: 0.14, turn: -0.06, px: 150 }),
  'cell-old': one(p => E.cellStage(p, 'old'), { view: [6, 6.6], look: [0, 2.0, 0], elev: 0.14, turn: -0.06, px: 150 }),
  'snow-sea': one(p => E.snowSea(p), { view: [12.8, 6.6], look: [0, 1.0, 0], elev: 0.16, turn: -0.06, px: 150 }),
  'upwell': one(p => E.upwell(p), { view: [13, 7.6], look: [0, -1.0, 0], elev: 0.28, turn: -0.12, px: 150 }),
  'enso-normal': one(p => G.pacific(p, 'normal'), { elev: 0.24, turn: -0.12, view: [16.4, 10], look: [0.1, 0.3, 0], px: 140 }),
  'enso-elnino': one(p => G.pacific(p, 'elnino'), { elev: 0.24, turn: -0.12, view: [16.4, 10], look: [0.1, 0.3, 0], px: 140 }),
  'enso-lanina': one(p => G.pacific(p, 'lanina'), { elev: 0.24, turn: -0.12, view: [16.4, 10], look: [0.1, 0.3, 0], px: 140 }),
  'dust': one(p => G.dryEdge(p, { dust: true }), { elev: 0.5, turn: -0.16, view: [16.4, 10.6], look: [0, 1.0, 0], px: 140 }),
};
