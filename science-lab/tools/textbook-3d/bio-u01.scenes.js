// 고등 생명과학 1단원 「생명 시스템의 구성」 3D 장면. 세포·기관·생물 모형은 앞 단원 장면을 그대로 쓴다.
import * as P from './parts-bio-u01.js';
import { SCENES as A } from './m11-u02.scenes.js';
import { SCENES as B } from './m22-u02.scenes.js';
import { SCENES as E } from './h2-u02.scenes.js';
import { SCENES as V } from './h2-u03.scenes.js';
const one = (build, o = {}) => ({ elev: 0.22, turn: -0.22, px: 200, view: [8, 6], look: [0, 1.2, 0], ground: 0.2, ...o, build });

export const SCENES = {
  'open': { bleed: true, elev: 0.13, turn: 0, px: 330, view: [5.9, 4.75], look: [-0.05, 1.5, 0], ground: 0, build: p => P.parkOpen(p) },
  'humanoid': one(p => P.humanoid(p), { elev: 0.14, turn: -0.3, px: 180, view: [4.2, 5.8], look: [0, 2.6, 0] }),
  'arteries': one(p => P.arteries(p), { elev: 0.16, turn: 0, px: 230, view: [7.4, 3.0], look: [0, 0.0, 0], ground: 0 }),
  'tube-bath': one(p => P.tubeBath(p), { elev: 0.24, turn: -0.12, px: 220, view: [5.2, 5.2], look: [0, 2.0, 0] }),
  'fox-arctic': A['fox-arctic'],
  'fox-fennec': A['fox-fennec'],
  'virus-spike': V['virus-spike'],
  'virus-cut': V['virus-cut'],
  'virus-phage': V['virus-phage'],
  'cell-animal': A['cell-animal'],
  'muscle-cell': A['muscle-cell'],
  'muscle-tissue': A['muscle-tissue'],
  'stomach': A['stomach'],
  'digestive': A['digestive'],
  'human-body': A['human-body'],
  'epidermal-cell': A['epidermal-cell'],
  'epidermis': A['epidermis'],
  'leaf': A['leaf'],
  'whole-plant': A['whole-plant'],
  'mitochondrion': A['mitochondrion'],
  'org-frog': E['org-frog'],
  'eco-forest': E['eco-forest'],
  'eco-forest2': E['eco-forest2'],
  'pyramid': E['pyramid'],
  'body-digest': B['body-digest'],
  'resp': B['resp'],
  'villus': B['villus'],
  'alveoli': B['alveoli'],
  'nephron': B['nephron'],
};
