// 고1 통합과학2 3단원 「과학과 미래 사회」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as G from './parts-h2-u03.js';
import * as R from './parts-h2-u03-robot.js';
import * as I from './parts-h2-u03-iot.js';
import * as C from './parts-h2-u03-city.js';
import { openLab } from './parts-h2-u03-open.js';
import * as H1 from './parts-h1-u01.js';
import { satellite } from './parts-m12-u01.js';
import { child } from './parts-land.js';
import { person } from './parts-s62-u04.js';
const { grp, box, cyl, lathe, torus, paint, matte, metal, glass, mesh, tube, line } = P;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.42, turn: -0.3, px: 220, view: [9, 7], look: [0, 1, 0], ground: 0.22, ...o, build });
const germ = (build, o = {}) => one(build, { elev: 0.32, turn: -0.22, ground: 0, ...o });
const kit = lines => one(p => G.antigenKit(p, 0, 0, lines), { elev: 0.98, turn: -0.34, view: [6, 5.4], look: [0, 0.2, 0], px: 230 });

export const SCENES = {
  // ── 여는 그림
  'open': { bleed: true, elev: 0.2, turn: 0, px: 160, view: [15.2, 8.6], look: [-0.4, 3.45, 0], ground: 0, build: p => openLab(p) },
  // ── 병원체
  'germ-rod': germ(p => G.rodGerm(p, 0.9, 1.4, 0), { view: [11, 6], look: [-0.6, 1.4, 0] }),
  'germ-rod-cut': germ(p => G.rodGermCut(p, 0.9, 1.4, 0), { view: [10, 6], look: [-0.5, 1.4, 0], turn: -0.14, elev: 0.24, px: 250 }),
  'germ-cocci': germ(p => G.cocci(p, 0, 0, 0), { view: [8, 6], look: [0, 1.2, 0], elev: 0.5, ground: 0.2 }),
  'germ-spiral': germ(p => G.spiral(p, 0, 1.4, 0), { view: [10, 5], look: [0, 1.4, 0], turn: -0.1, elev: 0.26 }),
  'virus-spike': germ(p => G.virusSpike(p, 0, 1.8, 0), { view: [5, 5], look: [0, 1.8, 0], px: 250 }),
  'virus-cut': germ(p => G.virusCut(p, 0, 1.8, 0), { view: [5, 5], look: [0, 1.8, 0], px: 260, turn: -0.26, elev: 0.2 }),
  'virus-phage': germ(p => G.phage(p, 0, 0), { view: [6, 7], look: [0, 2.6, 0], ground: 0.2, elev: 0.3 }),
  'virus-rod': germ(p => G.rodVirus(p, -0.2, 1.3, 0), { view: [7, 4], look: [0, 1.3, 0], px: 250, turn: 0.42, elev: 0.3 }),

  // ── 진단
  'kit-c': kit('c'),
  'kit-ct': kit('ct'),
  'kit-t': kit('t'),
  'kit-none': kit(''),
  'kit-drop': one(p => G.kitDrop(p), { elev: 0.62, turn: -0.62, view: [8, 7], look: [0.2, 1.1, 0] }),
  'swab': one(p => G.swabKit(p), { elev: 0.55, turn: -0.2, view: [7, 6], look: [0, 0.8, 0], px: 250 }),
  'tube-strip': one(p => G.tubeStrip(p, 0, 0, 0), { elev: 0.36, turn: -0.34, view: [7, 4.5], look: [0, 0.7, 0], px: 250 }),
  'pcr': one(p => G.pcr(p, 0, 0), { elev: 0.62, turn: -0.42, view: [7.4, 7.4], look: [0, 1.6, -0.3] }),
  'sewage-kit': one(p => G.sewageKit(p), { elev: 0.48, turn: -0.2, view: [9, 6], look: [-0.4, 0.8, 0] }),
  'vaccine': one(p => G.vaccine(p), { elev: 0.4, turn: -0.18, view: [8, 5], look: [-0.1, 0.9, 0], px: 250 }),
  // ── 로봇
  'robot-arm': one(p => { G.pcr(p, 3.6, -0.6); const at = R.labArm(p, -0.4, 0, { wrist: [1.7, 2.3, 0.4] }); R.rack(p, 1.35, 0, 0.45, { n: 4, rows: 2 }); return at; }, { elev: 0.34, turn: -0.2, view: [10, 7], look: [1.0, 1.9, 0] }),
  'robot-delivery': one(p => R.delivery(p, 0, 0, { turn: -0.35 }), { elev: 0.34, turn: 0, view: [6, 5.4], look: [0, 1.4, 0], px: 250 }),
  'robot-delivery-open': one(p => R.delivery(p, 0, 0, { turn: -0.35, open: true }), { elev: 0.52, turn: 0, view: [7, 6], look: [0, 1.7, 0], px: 240 }),
  'robot-clean': one(p => { R.woodFloor(p, 6.6, 4.6); R.crumbs(p, 2.3, 0.5, 70, 0.8); return R.cleaner(p, -0.4, -0.2); }, { elev: 0.55, turn: -0.3, view: [9, 7], look: [0, 0.4, 0], ground: 0.14 }),
  'robot-clean-open': one(p => R.cleaner(p, 0.5, 0, { open: true }), { elev: 0.68, turn: -0.3, view: [8, 7], look: [-0.3, 1.0, 0], px: 250 }),
  'robot-care': one(p => { R.armchair(p, -1.7, 0.1, { turn: 0.95 }); R.elder(p, -1.55, 0.2, { turn: 0.95 }); const at = R.careBot(p, 1.2, 0.5, { turn: -0.72 }); return at; }, { elev: 0.3, turn: -0.12, view: [8, 7], look: [-0.3, 1.9, 0] }),
  'robot-surgery': one(p => R.surgery(p), { elev: 0.34, turn: -0.24, view: [11, 8], look: [-0.4, 2.4, -0.4], px: 190 }),
  'car-auto': one(p => R.car(p, 0, 0, { turn: -0.72 }), { elev: 0.3, turn: 0, view: [7, 5], look: [0, 1.3, 0], px: 240 }),
  'car-road': one(p => { R.road(p, { w: 13, d: 4.6, crossing: 3.0 }); const at = R.car(p, -1.9, 0.9); R.signalPole(p, 4.2, -2.75, { turn: -0.5 }); R.signalPole(p, 5.2, 2.75, { turn: -1.2 }); const k = child(p, 3.0, -3.0, { shirt: 0xd9a441 }); k.position.y = 0.12; return { ...at, crosswalk: [3.0, 0.02, 0.4], child: [3.0, 2.7, -3.0] }; }, { elev: 0.52, turn: -0.42, view: [16, 10], look: [0, 0.8, 0], px: 150, ground: 0 }),
  'truck-highway': one(p => { R.road(p, { w: 22, d: 7.4, lanes: 3, walk: 0, median: true }); for (const k of [-1, 1]) { box(p, 22, 0.1, 0.1, metal(0xb9c1c8), 0, 0.62, k * 3.9, 0.03); for (let a = -10.5; a <= 10.5; a += 1.5) box(p, 0.12, 0.7, 0.1, metal(0x8d979f), a, 0.3, k * 3.95, 0.02); } const at = R.cargo(p, -2.6, 1.75); R.car(p, 6.4, 1.75, { sensor: false, color: 0x9fb8c9 }); return { ...at, ahead: [4.2, 1.0, 1.75] }; }, { elev: 0.5, turn: -0.34, view: [26, 15], look: [0, 0.8, 0], px: 92, ground: 0 }),
  // ── 사물인터넷
  'iot-house': one(p => I.house(p), { elev: 0.52, turn: 0.3, view: [17, 11], look: [0.7, 1.4, 0], px: 150, ground: 0 }),
  'iot-house-away': one(p => { const at = I.house(p, { doorOpen: 1.25, away: true }); const k = grp(p, -6.2, -0.45, 2.35); k.rotation.y = 0.75; person(k, 0, 0, { shirt: 0xd9a441, hair: 0x2f2620, bag: undefined, hands: [[-0.46, 1.0, 0.1], [0.18, 1.68, 0.6]], elbows: [[-0.48, 1.36, 0.02], [0.52, 1.38, 0.28]] }); I.phoneUp(k, 0.14, 1.64, 0.72, { s: 0.5, turn: PI, tilt: 0.55, stand: false }); box(p, 1.9, 0.3, 1.8, matte(0xc9c6bd), -6.2, -0.6, 2.35, 0.05); return { ...at, phone: [-5.75, 1.6, 2.9] }; }, { elev: 0.52, turn: 0.3, view: [17, 12], look: [0.7, 1.2, 0], px: 150, ground: 0 }),
  'sensor-open': one(p => I.sensorOpen(p), { elev: 0.52, turn: -0.2, view: [5, 5], look: [0, 1.4, -0.2], px: 230 }),
  'phone': one(p => { I.phoneUp(p, 0, 0, 0, { s: 2.0, turn: -0.34 }); return { screen: [0, 2.0, 0.1], camera: [-0.2, 3.3, -0.2] }; }, { elev: 0.3, turn: 0, view: [5, 6], look: [0, 1.8, 0], px: 230 }),
  'watch': one(p => { I.watch(p, 0, 0.34, 0, { s: 1.2 }); return { screen: [0, 0.9, 0], crown: [0.9, 0.62, -0.33], strap: [0, 0.14, 2.4] }; }, { elev: 0.66, turn: -0.62, view: [8, 6], look: [0, 0.4, 0], px: 210, ground: 0.2 }),
  'soil-sensor': one(p => I.soilCut(p), { elev: 0.3, turn: -0.3, view: [6, 6], look: [0, -0.2, 0], px: 240, ground: 0 }),
  'soil-sensor-wet': one(p => I.soilCut(p, { wet: 0.75 }), { elev: 0.3, turn: -0.3, view: [6, 6], look: [0, -0.2, 0], px: 240, ground: 0 }),
  'farm': one(p => I.farm(p), { elev: 0.52, turn: -0.28, view: [13, 9], look: [0, 0.8, 0], px: 170, ground: 0 }),
  'farm-water': one(p => I.farm(p, { on: true }), { elev: 0.52, turn: -0.28, view: [13, 9], look: [0, 0.8, 0], px: 170, ground: 0 }),
  'co2-meter': one(p => I.co2Meter(p, 0, 0, 0, 2.0), { elev: 0.3, turn: -0.4, view: [4.4, 4.6], look: [0, 1.7, 0], px: 230 }),
  'class-closed': one(p => I.classroom(p), { elev: 0.42, turn: 0.2, view: [13, 9], look: [0, 1.6, -0.4], px: 165, ground: 0 }),
  'class-open': one(p => I.classroom(p, { open: true }), { elev: 0.42, turn: 0.2, view: [13, 9], look: [0, 1.6, -0.4], px: 165, ground: 0 }),
  'server': one(p => I.serverRoom(p), { elev: 0.32, turn: -0.3, view: [10, 7], look: [0, 2.4, 0], px: 180 }),
  // ── 감염 예방과 하수 검사
  'handwash': one(p => C.handwash(p), { elev: 0.46, turn: -0.18, view: [9, 6.4], look: [0, 1.72, -0.4], px: 210, ground: 0, bleed: true }),
  'cough': one(p => C.cough(p), { elev: 0.2, turn: -0.12, view: [8, 5.6], look: [0, 1.7, -0.3], px: 200, ground: 0 }),
  'cough-cover': one(p => C.coughCover(p), { elev: 0.2, turn: -0.12, view: [8, 5.6], look: [0, 1.7, -0.3], px: 200, ground: 0 }),
  'sewage-scene': one(p => C.sewageScene(p), { elev: 0.26, turn: -0.14, view: [11, 9], look: [0, -1.1, 0], px: 210, ground: 0 }),
  // ── 기상 관측망
  'aws': one(p => H1.station(p), { elev: 0.34, turn: -0.12, view: [11.4, 8.6], look: [0.2, 1.7, 0], px: 170, ground: 0 }),
  'radar': one(p => C.radarHill(p), { elev: 0.24, turn: -0.3, view: [10, 10.4], look: [0, 2.8, 0], px: 160, ground: 0 }),
  'weather-sat': one(p => { const g = grp(p); g.rotation.set(0.16, 0.42, 0.12); satellite(g, 0, 0, 0, 1.6, {}); return { body: [0, 0, 0.9] }; }, { elev: 0.3, turn: -0.2, view: [11, 7], look: [0, 0.2, 0], ground: 0, px: 190 }),
  'sea-buoy': one(p => H1.buoy(p), { elev: 0.16, turn: -0.18, view: [10, 8], look: [0, 3.0, 0], px: 180 }),
  'weather-net': one(p => C.weatherNet(p), { elev: 0.34, turn: -0.12, view: [16, 11], look: [0, 2.4, 0], px: 150, ground: 0 }),
  // ── 1854년 런던
  'pump': one(p => C.pumpScene(p), { elev: 0.3, turn: -0.12, view: [7, 6.5], look: [0, 1.9, 0], px: 210, ground: 0 }),
  'pump-off': one(p => C.pumpScene(p, { handle: false }), { elev: 0.3, turn: -0.12, view: [7, 6.5], look: [0, 1.9, 0], px: 210, ground: 0 }),
  'london-street': one(p => C.londonStreet(p), { elev: 0.3, turn: -0.16, view: [14, 10], look: [0, 2.5, -0.6], px: 170, ground: 0 }),
};
