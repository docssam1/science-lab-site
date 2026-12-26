// 고1 통합과학2 2단원 「환경과 에너지」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import { art } from './parts-m22-u04.js';
import { coastOpen } from './parts-h2-u02-open.js';
import * as P from './parts.js';
import { ball } from './parts-water.js';
import * as A from './parts-land.js';
import * as L from './parts-h2-u02-life.js';
import * as E from './parts-h2-u02-eco.js';
import * as G from './parts-h2-u02.js';
import * as W from './parts-h2-u02-power.js';
import * as T from './parts-h2-u02-plant.js';
import * as N from './parts-h2-u02-energy.js';
import * as Q from './parts-h2-u02-devices.js';
import * as M from './parts-m22-u03.js';
import { cloudyEarth } from './parts-m31-u02.js';
import { fox, foxGround } from './parts-m11-u02-life.js';
const { grp, box, cyl, paint, matte, metal } = P;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.25, px: 220, view: [8, 6], look: [0, 1.2, 0], ground: 0.22, ...o, build });
const org = (build, o = {}) => one(build, { elev: 0.24, turn: 0, px: 260, view: [4.6, 3.8], look: [0, 0.8, 0], ground: 0.24, ...o });

const W0 = 11.2, H0 = 9.6;
const openShot = p => { const { cv, at } = coastOpen(1872, 1604, 1.8); art(p, cv, W0, H0); return Object.fromEntries(Object.entries(at).map(([k, [u, v]]) => [k, [(u - 0.5) * W0, (0.5 - v) * H0, 0]])); };
const flatShot = (w, h, px, build) => ({ elev: 0, turn: 0, px, view: [w, h], look: [0, 0, 0], ground: 0, bleed: true, build });

export const SCENES = {
  'open': flatShot(W0, H0, 1872 / 11.2, openShot),
  'org-grass': org(p => { L.grassClump(p, -0.35, 0, 0, 1.25, 3); L.grassClump(p, 0.5, 0, 0.3, 0.9, 9, false); L.grassClump(p, 0.1, 0, -0.4, 1.0, 14); return { grass: [0, 0.9, 0.2] }; }),
  'org-hopper': org(p => { L.grasshopper(p, 0.05, 0, 0, 2.3, -0.22); return { hopper: [0.4, 0.9, 0.2] }; }, { view: [4.2, 3.0], look: [0, 0.9, 0] }),
  'globe': flatShot(6.6, 6.6, 200, p => { cloudyEarth(p, 0, 0, 0, 3, { lon: 128, tilt: 0 }); return { c: [0, 0, 0], right: [3, 0, 0], top: [0, 3, 0] }; }),
  'org-clover': org(p => {
    const { line } = P, green = matte(0x4f9a3a), pale = matte(0xa9cf7a), stem = matte(0x5c8f3a), white = matte(0xf4efe2);
    const seed = i => { const v = Math.sin(i * 91.7 + 3.1) * 4375.5; return v - Math.floor(v); };
    for (let i = 0; i < 26; i++) {
      const x = -1.0 + seed(i) * 2.0, z = -0.55 + seed(i + 40) * 1.1, h = 0.32 + seed(i + 80) * 0.55, rot = seed(i + 7) * 6.28;
      line(p, [x * 0.8, 0, z * 0.8], [x, h, z], stem, 0.022);
      for (let k = 0; k < 3; k++) {
        const a = rot + k * 2.0944, g = grp(p, x + Math.cos(a) * 0.13, h, z + Math.sin(a) * 0.13);
        g.rotation.y = -a;
        ball(g, 0, 0, 0, 0.14, 0.028, 0.12, green);
        ball(g, 0.02, 0.024, 0, 0.05, 0.012, 0.085, pale);
      }
    }
    for (const [x, z, h] of [[-0.55, 0.35, 1.0], [0.45, -0.1, 1.12], [0.85, 0.4, 0.85]]) {
      line(p, [x * 0.9, 0, z], [x, h, z], stem, 0.026);
      for (let k = 0; k < 22; k++) { const a = k * 2.4, r = 0.11 * Math.sqrt(k / 22); ball(p, x + Math.cos(a) * r, h + 0.1 - r * 0.9, z + Math.sin(a) * r, 0.045, 0.07, 0.045, white); }
    }
    return { grass: [0, 0.6, 0.2] };
  }, { view: [3.2, 2.4], look: [0, 0.55, 0], elev: 0.42 }),
  'org-tree': org(p => { A.tree(p, 0, 0, 0, 2.5, 0); return { tree: [0, 1.9, 0.5] }; }, { view: [4.2, 4.2], look: [0, 1.5, 0] }),
  'org-rabbit': org(p => { L.rabbit(p, 0, 0, 0, 1.5, -0.45); return { rabbit: [0, 0.8, 0.5] }; }, { look: [0.1, 1.1, 0] }),
  'org-frog': org(p => { L.frog(p, 0, 0, 0, 2.5, -0.5); return { frog: [0.3, 1.4, 0.6] }; }, { view: [4.4, 3.2], look: [0, 0.85, 0], elev: 0.32 }),
  'org-snake': org(p => { L.snake(p, 0.1, 0, 0, 1.35, -0.2); return { snake: [0, 0.3, 0.6] }; }, { view: [5.8, 3.1], look: [0.1, 0.55, 0], elev: 0.55 }),
  'org-hawk': org(p => { L.hawk(p, 0, 0.3, 0, 1.45, -0.45); return { hawk: [0, 1.6, 0.4] }; }, { view: [3.8, 3.4], look: [0, 1.35, 0], elev: 0.14 }),
  'org-fox': org(p => { L.redFox(p); return { fox: [0, 1.4, 0.4] }; }, { view: [5.8, 4.0], look: [-0.3, 1.35, 0], elev: 0.14, turn: -0.06 }),
  'fox-arctic': org(p => { foxGround(p, 'arctic'); return fox(p, 'arctic'); }, { view: [5.8, 4.0], look: [-0.3, 1.35, 0], elev: 0.14, turn: -0.06 }),
  'fox-desert': org(p => { foxGround(p, 'fennec'); const g = grp(p, -0.1, 0, 0); g.scale.setScalar(0.65); const at = fox(g, 'fennec'); return Object.fromEntries(Object.entries(at).map(([k, v]) => [k, [v[0] * 0.65 - 0.1, v[1] * 0.65, v[2] * 0.65]])); }, { view: [5.8, 4.0], look: [-0.3, 1.35, 0], elev: 0.14, turn: -0.06 }),
  'eco-forest': one(p => E.forestCut(p), { elev: 0.3, turn: -0.12, view: [14.4, 9.2], look: [0, 1.25, 0], px: 170, ground: 0 }),
  'eco-forest2': one(p => E.forestCut(p, { full: false }), { elev: 0.3, turn: -0.14, view: [11, 8.4], look: [0, 1.2, 0], px: 180, ground: 0 }),
  'pyramid': one(p => E.pyramid(p), { elev: 0.3, turn: 0, view: [13, 7.6], look: [0, 2.3, 0], px: 180 }),
  'card-desk': one(p => E.cardDesk(p), { elev: 0.92, turn: 0, view: [13, 8.2], look: [0, 0, 0], px: 170 }),
  'road-bridge': one(p => E.crossing(p), { elev: 0.5, turn: -0.34, view: [15.4, 10.4], look: [0, 0.6, 0], px: 160 }),
  'enso-normal': one(p => G.pacific(p, 'normal'), { elev: 0.24, turn: -0.12, view: [16.4, 10], look: [0.1, 0.3, 0], px: 150, ground: 0 }),
  'enso-elnino': one(p => G.pacific(p, 'elnino'), { elev: 0.24, turn: -0.12, view: [16.4, 10], look: [0.1, 0.3, 0], px: 150, ground: 0 }),
  'enso-lanina': one(p => G.pacific(p, 'lanina'), { elev: 0.24, turn: -0.12, view: [16.4, 10], look: [0.1, 0.3, 0], px: 150, ground: 0 }),
  'globe-circ': one(p => G.circulation(p), { elev: 0, turn: 0, view: [8, 7.6], look: [0, 0, 0], px: 210, ground: 0 }),
  'ice-sea-land': one(p => G.iceSeaLand(p), { elev: 0.2, turn: -0.14, view: [15.4, 9.2], look: [0, 0.4, 0], px: 160 }),
  'dry-edge': one(p => G.dryEdge(p), { elev: 0.5, turn: -0.16, view: [15.6, 9.2], look: [0, 0.6, 0], px: 155 }),
  'dry-dust': one(p => G.dryEdge(p, { dust: true }), { elev: 0.5, turn: -0.16, view: [16.4, 10.6], look: [0, 1.0, 0], px: 155 }),
  'hot-street': one(p => G.hotStreet(p), { elev: 0.3, turn: -0.2, view: [14, 9], look: [0, 1.6, 0], px: 170 }),
  'sun-cut': one(p => G.sunCut(p), { elev: 0, turn: 0, view: [9.6, 9.6], look: [0, 0, 0], px: 180, ground: 0 }),
  'coil-near': one(p => W.induction(p, { mx: -3.6 }), { elev: 0.34, turn: -0.12, view: [13.6, 7.2], look: [0, 1.4, 0], px: 170 }),
  'coil-still': one(p => W.induction(p, { mx: -1.25 }), { elev: 0.34, turn: -0.12, view: [13.6, 7.2], look: [0, 1.4, 0], px: 170 }),
  'coil-away': one(p => W.induction(p, { mx: -4.45 }), { elev: 0.34, turn: -0.12, view: [13.6, 7.2], look: [0, 1.4, 0], px: 170 }),
  'coil-kit': one(p => W.coilKit(p), { elev: 0.55, turn: -0.16, view: [13.6, 8], look: [0, 0.9, 0.4], px: 170 }),
  'coil-drop': one(p => W.coilDrop(p), { elev: 0.3, turn: -0.2, view: [12.2, 9.8], look: [0.4, 2.7, 0.3], px: 170, ground: 0 }),
  'coil-drop-n': one(p => W.coilDrop(p, { nDown: true }), { elev: 0.3, turn: -0.2, view: [12.2, 9.8], look: [0.4, 2.7, 0.3], px: 170, ground: 0 }),
  'two-magnets': one(p => W.twoMagnets(p), { elev: 0.66, turn: -0.12, view: [14.4, 9], look: [0, 0.6, 0.4], px: 165 }),
  'gen-coil': one(p => W.generator(p), { elev: 0.56, turn: -0.46, view: [15.4, 11], look: [1.0, 1.4, 1.2], px: 165 }),
  'gen-hand': one(p => W.handGenerator(p), { elev: 0.42, turn: -0.18, view: [12.2, 7.8], look: [0.6, 1.0, 0.2], px: 190 }),
  'bike-dynamo': one(p => W.bikeDynamo(p), { elev: 0.14, turn: -0.3, view: [10.4, 8.6], look: [1.2, 3.8, 0], px: 180 }),
  'faraday-ring': one(p => W.ironRing(p), { elev: 0.42, turn: -0.1, view: [15.4, 8.6], look: [0, 1.6, 0.6], px: 160 }),
  'plant-thermal': one(p => T.plant(p), { elev: 0.22, turn: -0.08, view: [20.6, 10.8], look: [0.4, 3.4, 0], px: 130 }),
  'plant-nuclear': one(p => T.plant(p, { nuclear: true }), { elev: 0.22, turn: -0.08, view: [20.6, 10.8], look: [0.4, 3.4, 0], px: 130 }),
  'dam-hydro': one(p => T.damSection(p), { elev: 0.2, turn: -0.22, view: [15.6, 8], look: [0, 2.3, 0], px: 160 }),
  'geothermal': one(p => T.geothermal(p), { elev: 0.2, turn: -0.2, view: [14, 10.6], look: [0, -0.4, 0], px: 160 }),
  'fuel-cell': one(p => T.fuelCell(p), { elev: 0.3, turn: -0.14, view: [13.4, 8.4], look: [0, 2.1, 0.4], px: 170 }),
  'solar-house': one(p => N.solarHouse(p), { elev: 0.34, turn: -0.22, view: [11.4, 7.8], look: [0, 1.6, 0], px: 180 }),
  'wind-cut': one(p => N.windCut(p), { elev: 0.16, turn: -0.12, view: [10.4, 11.4], look: [0, 4.3, 0], px: 150 }),
  'tidal': one(p => N.tidal(p), { elev: 0.22, turn: -0.2, view: [15.4, 7.8], look: [0, 2.0, 0], px: 160 }),
  'tide-flat': one(p => N.tideFlat(p), { elev: 0.44, turn: -0.14, view: [15.6, 9.4], look: [0, 0.3, 0], px: 155 }),
  'dam-fish': one(p => N.damFish(p), { elev: 0.2, turn: -0.22, view: [15.8, 10.4], look: [0, 3.2, 0], px: 155 }),
  'region-plain': one(p => N.region(p, 'plain'), { elev: 0.5, turn: -0.3, view: [12.4, 8.6], look: [0, 0.4, 0], px: 160 }),
  'region-wind': one(p => N.region(p, 'wind'), { elev: 0.5, turn: -0.3, view: [12.4, 9.8], look: [0, 1.4, 0], px: 160 }),
  'region-tide': one(p => N.region(p, 'tide'), { elev: 0.5, turn: -0.3, view: [12.4, 8.6], look: [0, 0.2, 0], px: 160 }),
  'village-sea': one(p => N.seaVillage(p), { elev: 0.56, turn: -0.16, view: [16.6, 11.4], look: [0, 0.7, 0], px: 150 }),
  'island-village': one(p => N.islandVillage(p), { elev: 0.5, turn: -0.14, view: [16, 10.4], look: [0, 0.4, 0], px: 150 }),
  'island-eco': one(p => N.islandEco(p), { elev: 0.44, turn: -0.14, view: [13, 8.4], look: [0, 0.2, 0], px: 170 }),
  'solar-forest': one(p => N.solarForest(p), { elev: 0.55, turn: -0.2, view: [15, 10], look: [0, 0.3, 0], px: 155 }),
  'road': one(p => E.crossing(p, { bridge: false }), { elev: 0.5, turn: -0.34, view: [15.4, 10.4], look: [0, 0.6, 0], px: 160 }),
  'fan': one(p => { M.electricFan(p, 0, 0); return { blade: [0, 3.9, 1.0], motor: [0, 3.4, 0], button: [0, 0.4, 0.75] }; }, { elev: 0.14, turn: -0.42, view: [5.6, 6.2], look: [0, 2.45, 0], px: 220 }),
  'iron': one(p => { M.iron(p, 0.3, 0); return { sole: [-0.6, 0.1, 0.8], handle: [0.3, 1.9, 0] }; }, { elev: 0.36, turn: -0.3, view: [6, 4], look: [0, 0.9, 0], px: 220 }),
  'charger': one(p => M.phone(p, -0.5, 0), { elev: 0.8, turn: -0.2, view: [6, 5.4], look: [0.3, 0.2, 0.4], px: 220, ground: 0 }),
  'gas-boiler': one(p => Q.boiler(p), { elev: 0.14, turn: -0.2, view: [11.8, 9.8], look: [0.4, 3.5, 0], px: 160, ground: 0 }),
  'led': one(p => Q.ledBulb(p), { elev: 0.26, turn: -0.2, view: [5.6, 5.4], look: [0, 2.0, 0], px: 230 }),
  'hybrid': one(p => Q.hybrid(p), { elev: 0.42, turn: -0.14, view: [13.4, 6.4], look: [0, 1.2, 0], px: 180 }),
  'cogen': one(p => Q.cogen(p), { elev: 0.3, turn: -0.14, view: [15.6, 8.6], look: [0, 2.6, 0], px: 160, ground: 0 }),
  'window': one(p => Q.windowCut(p), { elev: 0.24, turn: -0.62, view: [10.2, 9], look: [0, 2.6, 0], px: 170, ground: 0 }),
  'sun-flow': one(p => Q.sunFlow(p), { elev: 0.34, turn: -0.1, view: [16, 11.4], look: [0, 2.2, 0], px: 150, ground: 0 }),
  'coal-1': one(p => Q.coalStage(p, 1), { elev: 0.24, turn: -0.16, view: [13.6, 11.4], look: [0, 1.9, 0], px: 160, ground: 0 }),
  'coal-2': one(p => Q.coalStage(p, 2), { elev: 0.24, turn: -0.16, view: [11.8, 7], look: [0, 0.4, 0], px: 180, ground: 0 }),
  'coal-3': one(p => Q.coalStage(p, 3), { elev: 0.24, turn: -0.16, view: [11.8, 9.4], look: [0, 1.0, 0], px: 180, ground: 0 }),
};
