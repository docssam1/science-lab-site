// 고1 통합과학1 3단원 「시스템과 상호작용」 3D 장면
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import * as G from './parts-h1-u03-geo.js';
import * as T from './parts-h1-u03-plate.js';
import * as L from './parts-h1-u03-land.js';
import * as M from './parts-h1-u03-mech.js';
import * as M2 from './parts-h1-u03-mech2.js';
import * as B from './parts-h1-u03-bio.js';
import * as S from './parts-h1-u03-scene.js';
import * as B2 from './parts-s51-u04.js';
import * as X from './parts-h1-u03-extra.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [8, 6], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const lift = (a, dy) => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, [v[0], v[1] + dy, v[2]]]));
const plate = (build, o = {}) => one(build, { elev: 0.3, turn: -0.3, view: [7.6, 6.2], look: [0, -0.75, 0], px: 200, ground: 0, ...o });
const cell = (build, o = {}) => one(build, { elev: 0.98, turn: 0, view: [6.4, 5.4], look: [0, 0.2, 0], px: 240, ground: 0.14, ...o });
const wide = (build, o = {}) => ({ bleed: true, elev: 0.2, turn: 0, px: 190, view: [12, 6], look: [0, 1.6, 0], ground: 0, ...o, build });

export const SCENES = {
  'open': wide(p => G.openIsland(p), { view: [10.4, 10.0], look: [0, 2.4, 0] }),
  'isle': wide(p => G.isle(p), { view: [13.2, 6.0], look: [0, 1.55, 0], elev: 0.22 }),
  'isle-erupt': wide(p => G.isle(p, { erupt: true }), { view: [13.2, 6.0], look: [0, 1.7, 0], elev: 0.22 }),
  'plate-ridge': plate(p => T.ridgeBlock(p)),
  'plate-subduct': plate(p => T.subductBlock(p)),
  'plate-collision': plate(p => T.collideBlock(p)),
  'plate-transform': plate(p => T.transformBlock(p)),
  'plate-subduct-wide': plate(p => T.subductBlock(p, { x0: -4.6, x1: 4.2 }), { view: [10.6, 6.2] }),
  'plate-abc': plate(p => T.subductBlock(p, { x0: -4.6, x1: 4.2, xt: 0.6, rx: -2.3 }), { view: [10.6, 6.2] }),
  'rift': plate(p => T.riftBlock(p)),
  'earth-cut': one(p => L.cutEarth(p), { elev: 0.3, turn: 0, view: [5.3, 5.3], look: [0, 0, 0], px: 240, ground: 0 }),
  'globe-atmo': one(p => L.globeAtmo(p), { elev: 0, turn: 0, view: [5.6, 5.6], look: [0, 0, 0], px: 210, ground: 0 }),
  'cannon-earth': one(p => L.cannonEarth(p), { elev: 0, turn: 0, view: [8.4, 6.8], look: [0, 0, 0], px: 160, ground: 0 }),
  'water-land': wide(p => L.waterLand(p), { view: [15.0, 7.3], look: [0, 1.65, 0], elev: 0.26, px: 170 }),
  'coast-wave': wide(p => L.coastWave(p), { view: [7.0, 5.0], look: [0.1, 0.45, 0], elev: 0.42, turn: -0.2, px: 210 }),
  'leaf-sun': wide(p => L.leafSun(p), { view: [7.2, 5.4], look: [-0.2, 1.9, 0], elev: 0.04, px: 210 }),
  'dust-sea': wide(p => L.dustSea(p), { view: [16.8, 5.4], look: [0, 1.4, 0], elev: 0.2, px: 160 }),
  'tidal-flat': wide(p => L.tidalFlat(p), { view: [13.6, 5.4], look: [0, 0.4, 0], elev: 0.3, px: 185 }),
  'fire-runoff': wide(p => L.fireRunoff(p), { view: [14.2, 7.4], look: [-0.4, 1.55, 0], elev: 0.26 }),
  'tsunami': wide(p => L.tsunami(p), { view: [17.0, 6.0], look: [0, -0.35, 0], elev: 0.14, px: 160 }),
  'root-hair': wide(p => L.rootHair(p), { view: [6.4, 5.4], look: [0, 0, 0], elev: 0, px: 230 }),
  'group-desk': one(p => L.groupDesk(p), { elev: 0.98, turn: 0, view: [10.0, 6.9], look: [0, 0, 0.1], px: 170, ground: 0.14 }),
  'drop-kit': one(p => M.dropKit(p), { elev: 0.2, turn: -0.22, view: [7.6, 5.8], look: [0.45, 2.35, 0], px: 200 }),
  'strobe-wall': one(p => M.strobeWall(p), { elev: 0, turn: 0, view: [10.0, 6.0], look: [0, 2.45, 0], px: 170, ground: 0 }),
  'cliff-hand': wide(p => M.cliffHand(p), { view: [4.6, 6.4], look: [0.1, 2.35, 0], elev: 0.08, px: 190 }),
  'drop-tubes': one(p => M.dropTubes(p), { elev: 0.14, turn: -0.12, view: [6.8, 5.2], look: [0.3, 2.2, 0], px: 210 }),
  'tablecloth': one(p => M.tableCloth(p), { elev: 0.34, turn: -0.28, view: [6.8, 4.0], look: [0.6, 1.3, 0], px: 230 }),
  'nail-magnet': one(p => M.nailMagnet(p), { elev: 0.62, turn: -0.2, view: [3.8, 2.8], look: [0.15, 0.3, 0], px: 320 }),
  'umbrella-spin': one(p => M.spinUmbrella(p), { elev: 0.3, turn: -0.15, view: [5.4, 5.0], look: [0, 1.7, 0], px: 230, ground: 0 }),
  'airbag': one(p => M2.airbagCar(p), { elev: 0.14, turn: -0.2, view: [6.6, 4.2], look: [0, 1.6, 0], px: 220 }),
  'helmet-cut': one(p => M2.helmetCut(p), { elev: 0.3, turn: 0.6, view: [4.4, 3.4], look: [0, 0.2, 0], px: 280, ground: 0 }),
  'jump-mat': one(p => M2.highJump(p), { elev: 0.3, turn: -0.25, view: [10.8, 7.8], look: [-0.1, 1.75, 0], px: 180 }),
  'glove-ball': one(p => M2.gloveBall(p), { elev: 0.1, turn: 0, view: [5.0, 5.4], look: [-0.1, 1.45, 0], px: 240, ground: 0 }),
  'crash-car': one(p => M2.crashCar(p), { elev: 0.22, turn: -0.2, view: [10.6, 4.8], look: [0.1, 1.2, 0], px: 170 }),
  'egg-designs': one(p => M2.eggDesigns(p), { elev: 0.24, turn: -0.12, view: [11.2, 6.8], look: [0.3, 1.95, 0], px: 180, ground: 0.1 }),
  'bus-start': wide(p => M2.busSide(p, 'start'), { view: [4.8, 4.2], look: [0, 1.85, 0], elev: 0.1, px: 230 }),
  'bus-stop': wide(p => M2.busSide(p, 'stop'), { view: [4.8, 4.2], look: [0.2, 1.85, 0], elev: 0.1, px: 230 }),
  'bus-turn': wide(p => M2.busTurn(p), { view: [4.4, 3.9], look: [0, 1.9, 0], elev: 0.1, px: 250 }),
  'hammer': one(p => M2.hammerHand(p), { elev: 0.18, turn: -0.2, view: [5.6, 5.0], look: [-0.2, 1.75, 0], px: 220 }),
  'parcel-box': one(p => M2.parcelBox(p), { elev: 0.16, turn: -0.14, view: [8.6, 5.8], look: [0.2, 1.8, 0], px: 190, ground: 0.08 }),
  'cell-animal': cell(p => { const g = P.grp(p, 0, 0.82, 0); return lift(B.animalCellFull(g), 0.82); }, { view: [6.9, 5.3], look: [0, 0.6, 0], px: 220 }),
  'cell-plant': cell(p => { const g = P.grp(p, 0, 0.95, 0); return lift(B.plantCellFull(g), 0.95); }, { view: [7.0, 5.3], look: [0, 0.6, 0], px: 220 }),
  'membrane': one(p => B.membranePiece(p), { elev: 0.3, turn: -0.12, view: [8.8, 4.2], look: [0, 0, 0], px: 210, ground: 0 }),
  'rbc-swollen': one(p => B.rbcState(p, 'swollen'), { elev: 0.62, turn: 0, view: [3.0, 2.4], look: [0, 0, 0], px: 240, ground: 0 }),
  'rbc-normal': one(p => B.rbcState(p, 'normal'), { elev: 0.62, turn: 0, view: [3.0, 2.4], look: [0, 0, 0], px: 240, ground: 0 }),
  'rbc-shrunk': one(p => B.rbcState(p, 'shrunk'), { elev: 0.62, turn: 0, view: [3.0, 2.4], look: [0, 0, 0], px: 240, ground: 0 }),
  'plant-turgid': cell(p => B.plantState(p, 'turgid'), { view: [4.2, 3.4], look: [0, -0.15, 0], px: 240, ground: 0 }),
  'plant-normal': cell(p => B.plantState(p, 'normal'), { view: [4.2, 3.4], look: [0, -0.15, 0], px: 240, ground: 0 }),
  'plant-plasmo': cell(p => B.plantState(p, 'plasmo'), { view: [4.2, 3.4], look: [0, -0.15, 0], px: 240, ground: 0 }),
  'potato-kit': one(p => B.potatoKit(p), { elev: 0.55, turn: 0, view: [8.2, 5.2], look: [0, 0.6, 0.2], px: 190 }),
  'tubes': one(p => B.tubes(p), { elev: 0.2, turn: -0.12, view: [7.8, 4.8], look: [0.2, 1.5, 0], px: 210 }),
  'cell-flow': wide(p => B.cellFlow(p), { view: [11.6, 4.85], look: [0, 0, 0], elev: 0, px: 190 }),
  'body-guard': one(p => B.bodyGuard(p), { elev: 0.16, turn: 0, view: [7.6, 5.0], look: [0.1, 1.75, 0], px: 210, ground: 0 }),
  'bike-fall': one(p => S.bikeFall(p), { elev: 0.13, turn: 0.22, view: [10.6, 8.0], look: [0.7, 2.8, 0], px: 170, ground: 0 }),
  'quake-room': one(p => S.quakeRoom(p), { elev: 0.27, turn: 0.42, view: [9.2, 8.4], look: [-0.1, 2.5, 0], px: 180, ground: 0 }),
  'landslide': one(p => S.landslide(p), { elev: 0.42, turn: 0.3, view: [10.4, 8.2], look: [0, 1.35, 0], px: 170, ground: 0 }),
  'tree-roots': one(p => S.treeRoots(p), { elev: 0.1, turn: -0.12, view: [7.2, 8.4], look: [0, 0.85, 0], px: 170, ground: 0 }),
  'bones': one(p => { B2.skeleton(p); return { skull: [0.35, 9.45, 0.4], ribs: [-0.75, 6.9, 0.3], spine: [0, 5.55, 0], pelvis: [-0.6, 5.1, 0], femur: [-0.58, 3.5, 0], knee: [0.54, 2.4, 0.3], foot: [0.62, 0.15, 0.5] }; }, { elev: 0.06, turn: 0.3, view: [6.0, 11.4], look: [0, 4.95, 0], px: 120, ground: 0 }),
  'car': one(p => X.sedan(p), { elev: 0.1, turn: -0.2, view: [4.6, 3.0], look: [0, 0.85, 0], px: 280 }),
  'cart': one(p => X.cartBox(p, 0), { elev: 0.16, turn: -0.2, view: [2.6, 1.8], look: [0, 0.4, 0], px: 440 }),
  'cart-a': one(p => X.cartBox(p, 2), { elev: 0.16, turn: -0.2, view: [2.6, 2.2], look: [0, 0.6, 0], px: 440 }),
  'cart-b': one(p => X.cartBox(p, 1), { elev: 0.16, turn: -0.2, view: [2.6, 2.2], look: [0, 0.6, 0], px: 440 }),
  'wall': one(p => X.brickWall(p), { elev: 0.1, turn: -0.42, view: [3.0, 3.6], look: [0, 1.35, 0], px: 280 }),
  'ball-red': one(p => X.ballRed(p), { elev: 0.16, turn: -0.2, view: [1.4, 1.4], look: [0, 0.5, 0], px: 280, ground: 0 }),
  'ball-blue': one(p => X.ballBlue(p), { elev: 0.16, turn: -0.2, view: [1.4, 1.4], look: [0, 0.5, 0], px: 280, ground: 0 }),
  'ball-steel': one(p => X.ballSteel(p), { elev: 0.16, turn: -0.2, view: [1.4, 1.4], look: [0, 0.5, 0], px: 280, ground: 0 }),
  'billiard-before': one(p => X.billiard(p, -2.0, 0.4), { elev: 0.62, turn: 0, view: [7.2, 2.4], look: [0, 0, 0], px: 180 }),
  'billiard-after': one(p => X.billiard(p, -0.4, 1.9), { elev: 0.62, turn: 0, view: [7.2, 2.4], look: [0, 0, 0], px: 180 }),
  'bat-ball': one(p => X.batBall(p), { elev: 0.08, turn: -0.12, view: [2.6, 3.4], look: [0.6, 1.6, 0], px: 300, ground: 0 }),
  'table': one(p => X.deskTable(p), { elev: 0.16, turn: -0.12, view: [3.6, 2.8], look: [0, 0.9, 0], px: 240 }),
  'building': one(p => X.building(p), { elev: 0.1, turn: -0.18, view: [5.4, 6.4], look: [0, 2.4, 0], px: 200, ground: 0.12 }),
  'satellite': one(p => X.sat(p), { elev: 0.2, turn: -0.2, view: [6.0, 4.4], look: [0, 0, 0], px: 180, ground: 0 }),
  'moon': one(p => X.fullMoon(p), { elev: 0, turn: 0, view: [2.3, 2.3], look: [0, 0, 0], px: 240, ground: 0 }),
  'root-rock': one(p => X.rootRock(p), { elev: 0.22, turn: -0.16, view: [5.4, 4.6], look: [0, 1.4, 0], px: 210 }),
  'five': wide(p => X.fiveSpheres(p), { view: [15.0, 8.6], look: [0, 2.3, 0], elev: 0.22, px: 170 }),
  'gene': one(p => X.geneProtein(p), { elev: 0, turn: 0, view: [16.6, 5.4], look: [1.9, 0, 0], px: 150, ground: 0 }),
  'cloud': one(p => X.oneCloud(p), { elev: 0, turn: 0, view: [3.6, 2.2], look: [0, 0, 0], px: 180, ground: 0 }),
  'aurora': one(p => X.aurora(p), { elev: 0, turn: 0, view: [4.4, 2.4], look: [0, 0, 0], px: 160, ground: 0 }),
  'plankton': one(p => X.plankton(p), { elev: 0, turn: 0, view: [4.2, 4.2], look: [0, 0, 0], px: 150, ground: 0 }),
  'limestone': one(p => X.limestone(p), { elev: 0.35, turn: -0.45, view: [2.4, 1.9], look: [0, 0.5, 0], px: 220 }),
  'coal': one(p => X.coal(p), { elev: 0.3, turn: -0.3, view: [2.2, 1.8], look: [0, 0.55, 0], px: 220 }),
  'utube': one(p => X.utube(p), { elev: 0.16, turn: 0, view: [5, 4.8], look: [0, 1.6, 0], px: 220, ground: 0 }),
  'block1': one(p => X.blocks(p, 1), { elev: 0.06, turn: 0, view: [1.5, 1.5], look: [0, 0.52, 0], px: 200, ground: 0 }),
  'block4': one(p => X.blocks(p, 4), { elev: 0.04, turn: 0, view: [1.6, 4.5], look: [0, 2.02, 0], px: 110, ground: 0 }),
  'cell-animal-tall': cell(p => X.cellTall(p), { view: [5.4, 6.9], look: [0, 0.6, 0], px: 200 }),
  'dna': one(p => X.dnaOnly(p), { elev: 0, turn: 0, view: [6.8, 2.0], look: [0, 0, 0], px: 180, ground: 0 }),
  'rna': one(p => X.rnaOnly(p), { elev: 0, turn: 0, view: [6.8, 2.0], look: [0, -0.2, 0], px: 180, ground: 0 }),
  'protein': one(p => X.proteinOnly(p), { elev: 0, turn: 0, view: [6.8, 2.0], look: [0, 0, 0], px: 180, ground: 0 }),
  'baseball': one(p => X.ballBase(p), { elev: 0.16, turn: -0.2, view: [1.4, 1.4], look: [0, 0.5, 0], px: 280, ground: 0 }),
  'cup-floor': one(p => X.cupOn(p, false), { elev: 0.3, turn: -0.3, view: [3.4, 2.8], look: [0, 0.8, 0], px: 260 }),
  'cup-cushion': one(p => X.cupOn(p, true), { elev: 0.3, turn: -0.3, view: [3.4, 2.8], look: [0, 0.8, 0], px: 260 }),
};
