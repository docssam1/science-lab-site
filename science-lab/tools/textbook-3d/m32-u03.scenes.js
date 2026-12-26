// 중등 3-2 3단원 「재해·재난과 안전」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import * as S from './parts-m32-u03.js';

const one = (build, o = {}) => ({ elev: 0.3, turn: -0.2, px: 180, view: [11, 9], look: [0, 1.4, 0], ground: 0.2, ...o, build });

export const SCENES = {
  'sp-cough': one(p => S.spCough(p), { elev: 0.16, turn: -0.08, view: [7, 6], look: [0, 1.4, 0], px: 200 }),
  'sp-touch': one(p => S.spTouch(p), { elev: 0.2, turn: -0.12, view: [7.4, 6], look: [0, 1.6, 0], px: 200 }),
  'sp-water': one(p => S.spWater(p), { elev: 0.34, turn: -0.15, view: [7, 6], look: [0, 1.2, 0], px: 200 }),
  'sp-mosquito': one(p => S.spMosquito(p), { elev: 0.42, turn: -0.1, view: [7, 6], look: [0, 0.8, 0], px: 200 }),
  'rt-cough': one(p => S.rtCough(p), { elev: 0.16, turn: -0.1, view: [6, 6], look: [0.2, 1.4, 0], px: 200 }),
  'rt-handle': one(p => S.rtHandle(p), { elev: 0.14, turn: -0.28, view: [6.4, 6], look: [0, 1.8, 0], px: 200 }),
  'rt-food': one(p => S.rtFood(p), { elev: 0.42, turn: -0.1, view: [6, 5], look: [0, 0.7, 0], px: 220 }),
  'rt-mosquito': one(p => S.rtMosquito(p), { elev: 0.3, turn: -0.1, view: [8, 5], look: [0, 0.9, 0], px: 220 }),
  'rain-field': one(p => S.rainField(p), { elev: 0.34, turn: -0.22, view: [10, 8], look: [0, 1.6, 0], px: 140 }),
  'rain-flood': one(p => S.rainFlood(p), { elev: 0.34, turn: -0.22, view: [10, 8], look: [0, 1.6, 0], px: 140 }),
  'rain-paddy': one(p => S.rainPaddy(p), { elev: 0.34, turn: -0.22, view: [10, 8], look: [0, 1.6, 0], px: 140 }),
  'tank': one(p => S.tankYard(p), { elev: 0.24, turn: -0.08, view: [12.4, 8], look: [0, 1.5, 0], px: 180 }),
};
Object.assign(SCENES, {
  'flood-village': one(p => S.floodVillage(p), { elev: 0.34, turn: -0.12, view: [13, 9.4], look: [-0.2, 1.4, 0], px: 160 }),
  'volcano': one(p => S.volcanoAsh(p), { elev: 0.22, turn: 0, view: [14, 9], look: [0.3, 2.3, 0], px: 140 }),
  'wash-close': one(p => S.washClose(p), { elev: 0.55, turn: -0.05, view: [6.4, 6], look: [0, 0.3, 0], px: 210, ground: 0 }),
  'wash-child': one(p => S.washChild(p), { elev: 0.24, turn: 0.85, view: [9.6, 8.6], look: [0, 1.9, 0], px: 190 }),
  'sleeve-close': one(p => S.sleeveClose(p), { elev: 0.14, turn: -0.05, view: [5, 4.6], look: [0, 1.4, 0], px: 260 }),
  'sleeve-other': one(p => S.sleeveOther(p), { elev: 0.14, turn: 0.05, view: [5, 4.6], look: [0, 1.4, 0], px: 260 }),
  'cook': one(p => S.cookMeat(p), { elev: 0.3, turn: -0.1, view: [6.6, 6], look: [0, 1.4, 0], px: 210 }),
  'share-cup': one(p => S.shareCup(p), { elev: 0.24, turn: -0.08, view: [8, 6], look: [0, 1.3, 0], px: 180 }),
  'vaccine': one(p => S.vaccine(p), { elev: 0.22, turn: -0.08, view: [6.8, 6], look: [0, 1.7, 0], px: 200 }),
});
Object.assign(SCENES, {
  'frame-brace': one(p => S.frameBrace(p), { elev: 0.26, turn: -0.42, view: [10, 7.6], look: [0.5, 2.7, 0], px: 170 }),
  'frame-iso': one(p => S.frameIso(p), { elev: 0.26, turn: -0.42, view: [10, 7.6], look: [0.5, 2.7, 0], px: 170 }),
  'steel-plain': one(p => S.steelPlain(p), { elev: 0.24, turn: -0.5, view: [9, 8.6], look: [0, 2.9, 0], px: 160 }),
  'steel-braced': one(p => S.steelBraced(p), { elev: 0.24, turn: -0.5, view: [9, 8.6], look: [0, 2.9, 0], px: 160 }),
  'belt-airbag': one(p => S.carInside(p, { airbag: true }), { elev: 0.1, turn: 0, view: [8.4, 4.8], look: [0.2, 1.6, 0], px: 200 }),
  'belt-on': one(p => S.carInside(p), { elev: 0.1, turn: 0, view: [8.4, 4.8], look: [0.2, 1.6, 0], px: 200 }),
  'belt-off': one(p => S.carInside(p, { belt: false }), { elev: 0.1, turn: 0, view: [8.4, 4.8], look: [0.2, 1.6, 0], px: 200 }),
  'jump-floor': one(p => S.landing(p, false), { elev: 0.2, turn: -0.08, view: [7.4, 5], look: [0, 1.3, 0], px: 200 }),
  'jump-mat': one(p => S.landing(p, true), { elev: 0.2, turn: -0.08, view: [7.4, 5], look: [0, 1.3, 0], px: 200 }),
});
Object.assign(SCENES, {
  'quake-room': one(p => S.quakeRoom(p), { elev: 0.24, turn: -0.06, view: [15, 8.6], look: [0, 1.8, 0], px: 160 }),
  'quake-before': one(p => S.quakeBefore(p), { elev: 0.22, turn: -0.12, view: [9, 7.6], look: [0, 1.9, 0], px: 180 }),
  'quake-under': one(p => S.quakeUnder(p), { elev: 0.16, turn: -0.16, view: [8, 6.6], look: [0, 1.9, 0], px: 180 }),
  'quake-after': one(p => S.quakeAfter(p), { elev: 0.2, turn: 0.08, view: [12.4, 8.6], look: [0.3, 2.1, 0], px: 180 }),
});
Object.assign(SCENES, {
  'bag-set': one(p => S.bagSet(p), { elev: 0.42, turn: -0.08, view: [10, 6.8], look: [0, 1.0, 0], px: 180 }),
  'it-flash': one(p => S.itFlash(p), { elev: 0.42, turn: -0.1, view: [4.6, 3.4], look: [0, 0.3, 0], px: 280 }),
  'it-radio': one(p => S.itRadio(p), { elev: 0.3, turn: -0.15, view: [4.6, 4], look: [0, 0.9, 0], px: 260 }),
  'it-whistle': one(p => S.itWhistle(p), { elev: 0.55, turn: -0.15, view: [4.2, 3.6], look: [0, 0.2, 0], px: 280 }),
  'it-water': one(p => S.itWater(p), { elev: 0.3, turn: -0.15, view: [3.8, 3.4], look: [0, 0.7, 0], px: 300 }),
  'it-kit': one(p => S.itKit(p), { elev: 0.32, turn: -0.15, view: [4.2, 3.4], look: [0, 0.6, 0], px: 280 }),
  'it-bag': one(p => S.itBag(p), { elev: 0.3, turn: -0.15, view: [4.8, 4.6], look: [0, 1.1, 0], px: 250 }),
});
Object.assign(SCENES, {
  'st-drain': one(p => S.stDrain(p), { elev: 0.36, turn: -0.15, view: [6.8, 6], look: [0, 1.4, 0], px: 200 }),
  'st-window': one(p => S.stWindow(p), { elev: 0.16, turn: -0.18, view: [6.8, 5.8], look: [0, 1.9, 0], px: 200 }),
  'st-pot': one(p => S.stPot(p), { elev: 0.26, turn: -0.14, view: [7.6, 6], look: [0, 1.6, 0], px: 190 }),
  'st-river': one(p => S.stRiver(p), { elev: 0.4, turn: -0.12, view: [9.4, 7], look: [0, 1.2, 0], px: 180 }),
  'st-kit': one(p => S.stKit(p), { elev: 0.26, turn: -0.12, view: [6.6, 5.4], look: [0, 1.6, 0], px: 200 }),
  'garage': one(p => S.garage(p), { elev: 0.3, turn: -0.04, view: [17, 9], look: [0, 1.9, 0], px: 140 }),
});
Object.assign(SCENES, {
  'mat-brick': one(p => S.wall(p, 'brick'), { elev: 0.3, turn: -0.3, view: [9, 5], look: [0.1, 0.9, 0], px: 180 }),
  'mat-wood': one(p => S.wall(p, 'wood'), { elev: 0.3, turn: -0.3, view: [9, 5], look: [0.1, 0.9, 0], px: 180 }),
  'mat-sponge': one(p => S.wall(p, 'sponge'), { elev: 0.3, turn: -0.3, view: [9, 5], look: [0.1, 0.9, 0], px: 180 }),
  'mat-steel': one(p => S.wall(p, 'steel'), { elev: 0.3, turn: -0.3, view: [9, 5], look: [0.1, 0.9, 0], px: 180 }),
  'mat-rock': one(p => S.wall(p, 'rock'), { elev: 0.3, turn: -0.3, view: [9, 5], look: [0.1, 0.9, 0], px: 180 }),
  'data-desk': one(p => S.dataDesk(p), { elev: 0.34, turn: 0.05, view: [7.6, 6], look: [0, 1.5, 0], px: 200 }),
});
Object.assign(SCENES, {
  'open': one(p => S.openCity(p), { bleed: true, elev: 0.42, turn: 0, view: [12.4, 12.4], look: [0, 3.0, 0], px: 180, ground: 0 }),
});
