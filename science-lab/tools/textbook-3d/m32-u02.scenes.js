// 중등 3-2 2단원 「생식과 유전」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as G from './parts-m32-u02.js';
import * as M from './parts-m11-u02.js';
import * as W from './parts-water.js';
import * as F from './parts-life.js';
import { thermo } from './parts-m22-u02.js';
import { N, fbm, noise, ss, grass, pebble } from './parts-land.js';
import { blob, flesh } from './parts-s51-u04.js';
import * as S from './parts-m32-u02-kit.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const { seed, ball, drop } = W;
const PI = Math.PI, H = PI / 2, { sin, cos, hypot, sqrt, abs, max, min } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [11, 9], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const front = (build, o = {}) => one(build, { elev: 0, turn: 0, view: [12, 8], look: [0, 0, 0], ground: 0, ...o });
const top = (build, o = {}) => one(build, { elev: 1.22, turn: 0, view: [10, 9], look: [0, 0, 0], ground: 0.16, px: 170, ...o });
const { DAD: D, MOM: O, LONG: L, SHORT: Sh } = G;

export const SCENES = {
  'open': one(p => S.openScene(p), { elev: 0.2, turn: 0, view: [11.2, 11], look: [0, 3.9, 0], px: 170, bleed: true, ground: 0.3 }),

  'agar-three': one(p => S.agarThree(p), { elev: 0.42, turn: -0.42, view: [15, 9.5], look: [0, 1.5, 0] }),
  'agar-cut': one(p => S.agarCut(p), { elev: 0.2, turn: -0.2, view: [14, 8], look: [0, 1.5, 0] }),
  'agar-beaker': one(p => S.agarBeaker(p), { elev: 0.3, turn: 0, view: [9, 9], look: [0, 2.2, 0] }),
  'agar-one': one(p => S.agarOne(p), { elev: 0.45, turn: -0.55, view: [6, 6], look: [0, 1.2, 0] }),
  'agar-eight': one(p => S.agarEight(p), { elev: 0.45, turn: -0.55, view: [8.4, 8.4], look: [0, 1.4, 0] }),
  'agar-eight-cut': one(p => S.agarEightCut(p), { elev: 0.2, turn: -0.2, view: [9, 7], look: [0, 1.4, 0] }),

  'onion-cup': one(p => S.onionCup(p), { elev: 0.16, turn: 0, view: [8, 10], look: [0, 3.6, 0] }),
  'root-tip': one(p => S.rootTip(p), { elev: 0.06, turn: 0, view: [9, 9], look: [0, 3.2, 0], ground: 0 }),
  'microscope': one(p => M.scope(p), { elev: 0.24, turn: -0.5, view: [8, 7], look: [0, 2.6, 0] }),
  'prep-fix': one(p => S.prepFix(p), { elev: 0.3, turn: 0, view: [6, 6], look: [0, 1.3, 0] }),
  'prep-hcl': one(p => S.prepHcl(p), { elev: 0.28, turn: -0.2, view: [9, 9], look: [0, 2.7, 0] }),
  'prep-stain': one(p => S.prepStain(p), { elev: 0.55, turn: -0.2, view: [9, 7], look: [0, 0.8, 0] }),
  'prep-tease': one(p => S.prepTease(p), { elev: 0.7, turn: -0.15, view: [9, 7], look: [0, 0.4, 0] }),
  'prep-press': one(p => S.prepPress(p), { elev: 0.45, turn: -0.3, view: [8, 8], look: [0, 1.8, 0] }),

  'mit-inter': top(p => S.mitosis(p, 'inter')),
  'mit-pro': top(p => S.mitosis(p, 'pro')),
  'mit-meta': top(p => S.mitosis(p, 'meta')),
  'mit-ana': top(p => S.mitosis(p, 'ana')),
  'mit-ana-pinch': top(p => S.mitosis(p, 'ana', false, true)),
  'mit-telo': top(p => S.mitosis(p, 'telo')),
  'mit-daughter': top(p => S.daughters(p), { view: [11, 8] }),
  'plant-pro': top(p => S.mitosis(p, 'pro', true)),
  'plant-meta': top(p => S.mitosis(p, 'meta', true)),
  'plant-ana': top(p => S.mitosis(p, 'ana', true)),
  'plant-telo': top(p => S.mitosis(p, 'telo', true)),

  'mei-pro1': top(p => S.meiosis(p, 'pro1')),
  'mei-meta1': top(p => S.meiosis(p, 'meta1')),
  'mei-ana1': top(p => S.meiosis(p, 'ana1')),
  'mei-telo1': top(p => S.meiosisTwo(p, 'telo1'), { view: [9, 10] }),
  'mei-meta2': top(p => S.meiosisTwo(p, 'meta2'), { view: [9, 10] }),
  'mei-ana2': top(p => S.meiosisTwo(p, 'ana2'), { view: [9, 10] }),
  'mei-meta2-one': top(p => S.meiosisOne(p, 'meta2')),
  'mei-ana2-one': top(p => S.meiosisOne(p, 'ana2')),
  'mei-gametes': top(p => S.gametes(p), { view: [9, 9] }),
  'gametes-five': top(p => S.fiveGametes(p), { view: [18, 10], px: 110 }),

  'chrom-x': front(p => S.chromX(p), { view: [6, 8], px: 180 }),
  'chrom-form': front(p => S.chromForm(p)),
  'chrom-dna': front(p => S.chromDna(p), { view: [13, 7] }),
  'chrom-set': front(p => S.chromSet(p)),
  'homolog-bands': front(p => S.homolog(p, true)),
  'homolog-plain': front(p => S.homolog(p, false)),
  'cell-2n': top(p => S.cell2n(p)),

  'sperm-egg': front(p => S.spermEgg(p), { view: [12, 7], look: [0, 0, 0] }),
  'cleave-1': front(p => S.cleave(p, 1), { view: [5.4, 5.4], px: 180 }),
  'cleave-2': front(p => S.cleave(p, 2), { view: [5.4, 5.4], px: 180 }),
  'cleave-4': front(p => S.cleave(p, 4), { view: [5.4, 5.4], px: 180 }),
  'cleave-8': front(p => S.cleave(p, 8), { view: [5.4, 5.4], px: 180 }),
  'cleave-16': front(p => S.cleave(p, 16), { view: [5.4, 5.4], px: 180 }),
  'clay-1': one(p => S.clayOne(p, 1), { elev: 0.22, turn: 0, view: [5.4, 5.6], look: [0, 2.3, 0] }),
  'clay-2': one(p => S.clayOne(p, 2), { elev: 0.22, turn: 0, view: [5.4, 5.6], look: [0, 2.3, 0] }),
  'clay-4': one(p => S.clayOne(p, 4), { elev: 0.22, turn: 0, view: [5.4, 5.6], look: [0, 2.3, 0] }),
  'clay-8': one(p => S.clayOne(p, 8), { elev: 0.22, turn: 0, view: [5.4, 5.6], look: [0, 2.3, 0] }),

  'clay-scale': one(p => S.clayScale(p), { elev: 0.34, turn: -0.3, view: [6, 5], look: [0, 1.3, 0] }),
  'trait-seed-shape': one(p => S.trait(p, 'seedShape'), { elev: 0.5, turn: 0, view: [6, 4], look: [0, 0.7, 0], ground: 0 }),
  'trait-seed-color': one(p => S.trait(p, 'seedColor'), { elev: 0.5, turn: 0, view: [6, 4], look: [0, 0.7, 0], ground: 0 }),
  'trait-flower-color': one(p => S.trait(p, 'flowerColor'), { elev: 0.08, turn: 0, view: [7, 5], look: [0, 1.4, 0], ground: 0 }),
  'trait-pod-shape': one(p => S.trait(p, 'podShape'), { elev: 0.1, turn: 0, view: [6, 6], look: [0, 2, 0], ground: 0 }),
  'trait-pod-color': one(p => S.trait(p, 'podColor'), { elev: 0.1, turn: 0, view: [6, 6], look: [0, 2, 0], ground: 0 }),
  'trait-flower-pos': one(p => S.trait(p, 'flowerPos'), { elev: 0.12, turn: 0, view: [10.6, 9.2], look: [0, 2.9, 0] }),
  'trait-height': one(p => S.trait(p, 'height'), { elev: 0.12, turn: 0, view: [9, 8], look: [0, 3, 0] }),

  'seed-ry': one(p => S.seedOne(p, 0xe6b83c, false), { elev: 0.4, turn: 0, view: [3, 3], look: [0, 0.8, 0], px: 180, ground: 0 }),
  'seed-rg': one(p => S.seedOne(p, 0x6f9a3a, false), { elev: 0.4, turn: 0, view: [3, 3], look: [0, 0.8, 0], px: 180, ground: 0 }),
  'seed-wy': one(p => S.seedOne(p, 0xe6b83c, true), { elev: 0.4, turn: 0, view: [3, 3], look: [0, 0.8, 0], px: 180, ground: 0 }),
  'seed-wg': one(p => S.seedOne(p, 0x6f9a3a, true), { elev: 0.4, turn: 0, view: [3, 3], look: [0, 0.8, 0], px: 180, ground: 0 }),
  'pod-open': one(p => S.podOpen(p), { elev: 1.0, turn: -0.08, view: [7, 4], look: [0, 0.4, 0] }),
  'pea-bowl': one(p => S.peaBowl(p), { elev: 0.6, turn: 0, view: [7, 5], look: [0, 0.7, 0] }),
  'pea-bowl-shape': one(p => S.peaBowlShape(p), { elev: 0.6, turn: 0, view: [7, 5], look: [0, 0.7, 0] }),
  'beads': one(p => S.beads(p), { elev: 0.5, turn: 0, view: [13, 8], look: [0, 1.2, 0], px: 160 }),
  'pollen-brush': one(p => S.pollen(p), { elev: 0.08, turn: 0, view: [12, 5.4], look: [0, 3.2, 0], px: 180, bleed: true, ground: 0 }),
};
