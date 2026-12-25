// 중등 2-2 3단원 「전기와 자기」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as M from './parts-m22-u03.js';
import { wrapHand } from './parts-m12-u02.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, glass, lathe, COL } = P;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 180, view: [11, 8], look: [0, 1.6, 0], ground: 0.2, ...o, build });

const scopeShot = open => one(p => M.electroscope(p, 0, 0, { open }), { elev: 0.1, turn: 0, view: [4.6, 5.6], look: [0, 2.15, 0], px: 230 });
const bal = ang => one(p => M.hungBalloons(p, ang), { elev: 0.07, turn: 0, view: [9.6, 7], look: [0, 2.5, 0], px: 160 });
const lampShot = lv => one(p => { const L = M.lamp(p, 0, 0, lv); return { bulb: L.bulb, left: L.left, right: L.right }; }, { elev: 0.22, turn: 0, view: [3.6, 3.6], look: [0, 1.15, 0], px: 250 });
const swShot = closed => one(p => { const s = M.knife(p, 0, 0, { closed }); return { left: s.left, right: s.right, blade: s.blade, contact: s.contact }; }, { elev: 0.3, turn: -0.2, view: [3.4, 2.6], look: [0, 0.6, 0], px: 280 });
const batShot = n => one(p => { const b = M.holder(p, 0, 0, { n, marks: 'none' }); return { plus: b.plus, minus: b.minus, mid: [0, 0.75, 0] }; }, { elev: 0.42, turn: -0.22, view: [n * 2 + 2.6, 3], look: [0, 0.4, 0], px: 240 });
const meterShot = color => one(p => M.meter(p, 0, 0, { color }).at, { elev: M.TILT, turn: 0, view: [4.6, 4.4], look: [0, 1.1, 0], px: 250 });
const boardShot = (kind, o) => one(p => M.board(p, kind, o), { elev: 0.72, turn: 0, view: [10.4, 8.6], look: [0, 0.5, 0.1], px: 155 });
const motorShot = o => one(p => M.motorModel(p, o), { elev: 0.4, turn: -0.2, view: [10.4, 8.4], look: [0, 1.4, 1.2], px: 165 });
const swingShot = push => one(p => M.swingModel(p, { push }), { elev: 0.24, turn: -0.42, view: [12.4, 9.2], look: [0.5, 2.3, 0], px: 165 });
const coilShot = o => one(p => M.coilBoard(p, o), { elev: 0.62, turn: 0, view: [10.6, 7], look: [0, 0.9, 0.7], px: 160 });

const meterSet = load => one(p => {
  M.wood(p, 13.6, 8.2, 0, 0, 0.2, 0xe2bf8c);
  const am = M.meter(p, -3.2, -2.2), vm = M.meter(p, 1.9, -2.2, { color: 0x2f5d86 });
  const o = load(p), bat = M.holder(p, -3.9, 2.4, { n: 2, marks: 'none' }), sw = M.knife(p, 4.6, 1.7, { closed: true });
  M.wire(p, [bat.right, [-1.8, 0.2, 2.0], [-2.2, 0.14, 0.7], [-4.6, 0.14, 0.4], [-4.8, 0.3, -0.8], am.term.plus], M.RED, 0.06);
  M.wire(p, [am.term.m2, [-2.5, 0.3, -0.5], [-1.5, 0.14, 0.9], o.left], M.BLACK, 0.06);
  M.wire(p, [o.right, [2.9, 0.14, 1.9], sw.left], M.BLACK, 0.06);
  M.wire(p, [sw.right, [6.0, 0.2, 2.2], [5.4, 0.14, 3.7], [-5.4, 0.14, 3.7], [-5.8, 0.3, 2.7], bat.left], M.BLACK, 0.06);
  M.wire(p, [vm.term.plus, [0.3, 0.4, -0.7], [-0.6, 0.2, 0.3], [-0.5, 0.25, 1.2], o.a], M.RED, 0.052);
  M.wire(p, [vm.term.m2, [2.6, 0.4, -0.5], [2.5, 0.2, 0.6], [1.9, 0.25, 1.3], o.b], M.BLACK, 0.052);
  return { ...o.at, battery: [-3.9, 0.8, 2.8], batPlus: bat.plus, batMinus: bat.minus, ammeter: am.at.mid, ammeterPivot: am.at.pivot, ammeterZero: am.at.zero, ammeterFull: am.at.full, ammeterPlus: am.at.plus, voltmeter: vm.at.mid, voltmeterPivot: vm.at.pivot, voltmeterZero: vm.at.zero, voltmeterFull: vm.at.full, voltmeterPlus: vm.at.plus, switch: [4.6, 0.7, 1.7] };
}, { elev: M.TILT, turn: 0, view: [15.4, 10], look: [0, 0.9, 0.2], px: 118 });

const scopeRod = (open, glassy) => one(p => { const e = M.electroscope(p, -1.2, 0, { open }); const a = [-0.25, 4.72, 0.1], b = [2.75, 5.97, 0.1]; (glassy ? M.glassRod : M.plasticRod)(p, a, b, 0.17); const g = grp(p, 2.1, 5.7, 0.1); g.rotation.z = -Math.atan2(3.0, 1.25); wrapHand(g, 0, 0.17, 1); return { ...e, rodTip: a, rod: [0.9, 5.2, 0.1] }; }, { elev: 0.1, turn: 0, view: [8.6, 10.6], look: [0.2, 3.6, 0], px: 150, ground: 0 });

export const SCENES = {
  'open': one(p => M.depot(p), { elev: 0.2, turn: 0, view: [13.8, 13.4], look: [0, 4.3, 0], px: 135, ground: 0.25, bleed: true }),
  'hand-right': one(p => M.openRightHand(p), { elev: 0.06, turn: 0, view: [8, 8.4], look: [0.3, 2.5, 0], px: 170, ground: 0 }),
  'pith-repel': one(p => { const [a, b] = M.hungBalls(p, [{ px: -0.6, ang: -0.34 }, { px: 0.6, ang: 0.34 }], { w: 5.2 }); return { a: a.c, b: b.c }; }, { elev: 0.07, turn: 0, view: [8.6, 8.4], look: [0, 2.3, 0], px: 180 }),
  'pith-attract': one(p => { const [a, b] = M.hungBalls(p, [{ px: -1.2, ang: 0.26 }, { px: 1.2, ang: -0.26 }], { w: 5.2 }); return { a: a.c, b: b.c }; }, { elev: 0.07, turn: 0, view: [8.6, 8.4], look: [0, 2.3, 0], px: 180 }),
  'balls-three': one(p => { const [a, b, c] = M.hungBalls(p, [{ px: -2.4, ang: -0.3 }, { px: 0, ang: 0.42 }, { px: 2.8, ang: -0.34 }], { w: 8.4 }); return { a: a.c, b: b.c, c: c.c }; }, { elev: 0.07, turn: 0, view: [12, 7.4], look: [0, 2.3, 0], px: 160 }),
  'ball-pushed': one(p => { const [a] = M.hungBalls(p, [{ px: -0.6, ang: -0.42 }], { w: 6.4 }); M.plasticRod(p, [0.15, 2.0, 0], [2.6, 2.6, 0], 0.15, 0x8a5fbf); M.ball(p, 0.15, 2.0, 0, 0.42, 0.42, 0.42, P.matte(0xf1ece0)); M.pinchHand(p, [2.5, 2.57, 0], 1, 0.8); return { a: a.c, rest: a.rest, hook: a.hook, b: [0.15, 2.0, 0] }; }, { elev: 0.07, turn: 0, view: [11.6, 7.4], look: [0.6, 2.3, 0], px: 160 }),
  'ball-pulled': one(p => { const [a] = M.hungBalls(p, [{ px: 0.6, ang: -0.3, shiny: true }], { w: 5.6 }); M.plasticRod(p, [-0.95, 1.96, 0], [-3.6, 2.7, 0], 0.17); M.pinchHand(p, [-3.4, 2.64, 0], -1, 0.8); return { a: a.c, rest: a.rest, hook: a.hook, rodTip: [-0.95, 1.96, 0] }; }, { elev: 0.07, turn: 0, view: [12.4, 7.4], look: [-1.0, 2.3, 0], px: 160 }),
  'scope-finger': one(p => { const e = M.electroscope(p, 0, 0, { open: 0.012 }); M.pointHand(p, [-0.45, 4.24, 0.2], [-0.62, 0.75, 0.1], 0.8); return { ...e, finger: [-0.45, 4.24, 0.2] }; }, { elev: 0.1, turn: 0, view: [7.4, 7.8], look: [-1.0, 3.2, 0], px: 180, ground: 0 }),
  'scope-finger-rod': one(p => { const e = M.electroscope(p, 0, 0, { open: 0.012 }); M.pointHand(p, [-0.45, 4.24, 0.2], [-0.62, 0.75, 0.1], 0.8); const a = [0.75, 4.75, 0.1], b = [3.4, 5.9, 0.1]; M.plasticRod(p, a, b, 0.17); M.pinchHand(p, [3.2, 5.82, 0.1], 1, 0.75); return { ...e, finger: [-0.45, 4.24, 0.2], rodTip: a, rod: [1.8, 5.2, 0.1] }; }, { elev: 0.1, turn: 0, view: [12.6, 9], look: [0.6, 3.3, 0], px: 150, ground: 0 }),
  'straw-rub': one(p => M.strawRub(p), { elev: 0.12, turn: 0, view: [13.4, 6], look: [0, 2.0, 0], px: 150, ground: 0 }),
  'straw-stick': one(p => M.strawStick(p), { elev: 0.1, turn: 0, view: [3.4, 4.8], look: [0.2, 2.3, 0], px: 220, ground: 0 }),
  'ruler-foil': one(p => M.rulerFoil(p), { elev: 0.1, turn: 0, view: [12.4, 7.2], look: [1.3, 2.3, 0], px: 160 }),
  'tap-water': one(p => M.tapWater(p), { elev: 0.14, turn: 0, view: [12.4, 8], look: [-1.0, 2.7, 0], px: 150 }),
  'phone-touch': one(p => M.phoneTouch(p), { elev: 0.62, turn: 0, view: [12, 6.4], look: [0, 0.9, 0], px: 160 }),
  'unplug': one(p => M.unplug(p), { elev: 0.14, turn: -0.42, view: [7.2, 5], look: [0.1, 1.9, 0], px: 180 }),
  'comb-hair': one(p => M.combHair(p), { elev: 0.1, turn: -0.15, view: [6, 6], look: [0, 2.0, 0], px: 200 }),
  'tools': one(p => M.tools(p), { elev: 0.8, turn: 0, view: [10, 4.6], look: [0, 0.1, 0], px: 150 }),
  'balloon-hair': one(p => M.balloonHair(p), { elev: 0.08, turn: 0, view: [9.6, 8], look: [0, 2.6, 0], px: 180 }),
  'deco-string': one(p => M.decoString(p), { elev: 0.06, turn: 0, view: [10.4, 3.4], look: [0, 2.3, 0], px: 160, ground: 0 }),
  'tester': one(p => M.tester(p), { elev: 0.72, turn: 0, view: [12, 7.8], look: [0, 0.2, 0.3], px: 140 }),
  'plates-ball': one(p => M.platesBall(p), { elev: 0.14, turn: -0.12, view: [11, 7.6], look: [0, 2.5, 0], px: 165 }),
  'faraday': one(p => M.faraday(p), { elev: 0.34, turn: -0.12, view: [8, 6.6], look: [-0.5, 2.2, 0], px: 180 }),
  'scope-finger-open': one(p => { const e = M.electroscope(p, 0, 0, { open: 0.4 }); M.pointHand(p, [-0.45, 4.24, 0.2], [-0.62, 0.75, 0.1], 0.8); return { ...e, finger: [-0.45, 4.24, 0.2] }; }, { elev: 0.1, turn: 0, view: [7.4, 7.8], look: [-1.0, 3.2, 0], px: 180, ground: 0 }),
  'spheres-charger': one(p => { const o = M.metalSpheres(p, 0); M.plasticRod(p, [-4.6, o.A[1] + 0.8, 0.2], [-2.3, o.A[1], 0.05], 0.18); return { ...o, charger: [-2.3, o.A[1], 0.05], chargerFar: [-4.6, o.A[1] + 0.8, 0.2] }; }, { elev: 0.12, turn: 0, view: [11, 5.6], look: [-1.1, 1.9, 0], px: 180 }),
  'ball-rod-still': one(p => { const [a] = M.hungBalls(p, [{ px: 0.8, shiny: true }], { w: 4.8 }); M.plasticRod(p, [-0.6, 1.96, 0], [-3.2, 2.7, 0], 0.17); M.pinchHand(p, [-3.0, 2.64, 0], -1, 0.8); return { a: a.c, hook: a.hook, rodTip: [-0.6, 1.96, 0] }; }, { elev: 0.07, turn: 0, view: [10, 6], look: [-1.0, 2.4, 0], px: 160 }),
  'bus': one(p => { M.ebus(p, 0, 0, { s: 1, turn: -0.5 }); return {}; }, { elev: 0.22, turn: 0, view: [8.4, 6], look: [0, 1.5, 0], px: 150 }),
  'kettle': one(p => M.kettle(p, 0, 0), { elev: 0.26, turn: -0.2, view: [5, 4], look: [0, 1.2, 0], px: 210 }),
  'fan': one(p => M.electricFan(p, 0, 0), { elev: 0.14, turn: -0.42, view: [5.6, 6.2], look: [0, 2.45, 0], px: 180 }),
  'fan-motor': one(p => M.electricFan(p, 0, 0, { cut: true }), { elev: 0.16, turn: -0.95, view: [6.4, 6.2], look: [0, 2.45, 0], px: 180 }),
  'dryer': one(p => M.dryer(p, 0, 3.0, 0), { elev: 0.16, turn: -0.3, view: [5.4, 5.4], look: [0, 1.9, 0], px: 190 }),
  'desk-lamp': one(p => M.deskLamp(p, -0.3, 0), { elev: 0.18, turn: -0.15, view: [8, 6.4], look: [0.1, 2.0, 0], px: 170 }),
  'tv': one(p => M.tv(p, 0, 0), { elev: 0.16, turn: -0.22, view: [6, 4.4], look: [0, 1.5, 0], px: 200 }),
  'heater': one(p => M.heater(p, 0, 0), { elev: 0.2, turn: -0.3, view: [6, 4.8], look: [0, 1.4, 0], px: 190 }),
  'washer': one(p => M.washer(p, 0, 0), { elev: 0.2, turn: -0.34, view: [5.4, 4.8], look: [0, 1.6, 0], px: 190 }),
  'iron': one(p => M.iron(p, 0.3, 0), { elev: 0.36, turn: -0.3, view: [6, 4], look: [0, 0.9, 0], px: 200 }),
  'speaker': one(p => M.speakerBox(p, 0, 0), { elev: 0.2, turn: -0.34, view: [4.6, 4.8], look: [0, 1.6, 0], px: 190 }),
  'phone-charge': one(p => M.phone(p, -0.5, 0), { elev: 0.8, turn: -0.2, view: [6, 5.4], look: [0.3, 0.2, 0.4], px: 180 }),
  'drill': one(p => M.drill(p, -0.4, 2.55, 0), { elev: 0.16, turn: -0.3, view: [6, 4.8], look: [0.1, 1.5, 0], px: 190 }),
  'pc-fan': one(p => M.pcFan(p, -0.3, 2.0, 0), { elev: 0.22, turn: -0.42, view: [6, 5], look: [0.1, 1.8, 0], px: 190, ground: 0 }),
  'bulbs-home': one(p => ({ incandescent: M.homeBulb(p, -2.0, 0, 'filament').bulb, led: M.homeBulb(p, 2.0, 0, 'led').bulb }), { elev: 0.12, turn: 0, view: [9, 6.4], look: [0, 2.2, 0], px: 160 }),
  'multitap': one(p => { const st = M.strip(p, -0.2, 1.4); const k = M.kettle(p, -3.5, -1.6, 0.95), h = M.heater(p, 0.2, -2.0, 0.95); const d = M.dryer(p, 3.4, 2.6, -1.0, 0.85); st.spots.forEach(([x, y, z], i) => { const top = M.plug(p, x, y, z); const c = [[[-2.6, 0.1, 0.2], [-4.3, 0.1, -0.1], [-4.93, 0.07, -0.75]], [[0.1, 0.1, 0.0], [1.4, 0.1, -0.5], [1.63, 0.07, -1.15]], [[2.4, 0.1, 0.3], [4.1, 0.12, 0.0], [4.42, 0.13, -0.83]]][i]; tube(p, [top, [x, y + 0.75, z - 0.15], [x, 0.7, z - 0.75], ...c], 0.058, matte(0x2b2f35), { n: 140 }); }); return { strip: [-0.2, 0.45, 2.0], kettle: [-3.5, 1.5, -0.6], heater: [0.2, 1.4, -1.6], dryer: [3.4, 2.9, -1.0], plugs: [st.spots[1][0], 0.9, 1.4] }; }, { elev: 0.42, turn: -0.12, view: [12.4, 7.6], look: [0, 1.3, 0], px: 140 }),
  'crane': one(p => M.crane(p), { elev: 0.24, turn: -0.18, view: [13.6, 10], look: [-0.3, 3.0, 0], px: 135 }),
  'speaker-cut': one(p => M.speakerCut(p), { elev: 0.1, turn: -0.22, view: [8.2, 6.6], look: [-0.5, 2.3, 0], px: 180, ground: 0 }),
  'electromagnet': one(p => M.magnetClips(p), { elev: 0.3, turn: -0.18, view: [12.6, 8], look: [0.6, 1.5, 0], px: 145 }),
  'materials': one(p => M.materials(p), { elev: 0.82, turn: 0, view: [12.6, 4.4], look: [0, 0.1, 0], px: 140 }),
  'cable-cut': one(p => M.cableCut(p), { elev: 0.26, turn: 0.72, view: [6.4, 4.2], look: [0.2, 1.3, 0], px: 210, ground: 0 }),
  'scope-0': scopeShot(0.012),
  'scope-1': scopeShot(0.19),
  'scope-2': scopeShot(0.4),
  'scope-3': scopeShot(0.66),
  'balloon-repel': bal(0.34),
  'balloon-attract': bal(-0.085),
  'fur-rod': one(p => { M.pelt(p, -1.7, 0.1, 3.0, 2.2); M.plasticRod(p, [0.7, 0.17, 1.0], [3.7, 0.17, -0.6], 0.16); return { fur: [-1.7, 0.4, 0], rod: [2.2, 0.33, 0.2] }; }, { elev: 0.6, turn: -0.05, view: [9, 5], look: [0.4, 0.2, 0], px: 180 }),
  'silk-glass': one(p => { M.silk(p, -1.7, 0.1); M.glassRod(p, [0.8, 0.17, 1.0], [3.8, 0.17, -0.6], 0.16); return { silk: [-1.7, 0.4, 0], rod: [2.3, 0.33, 0.2] }; }, { elev: 0.6, turn: -0.05, view: [9, 5], look: [0.4, 0.2, 0], px: 180 }),
  'paper-bits': one(p => { M.paperBits(p, -0.3, 0, 80); M.plasticRod(p, [-0.6, 1.05, 0.1], [3.4, 2.2, -0.4], 0.17); for (let i = 0; i < 17; i++) { const x = -0.55 + 0.075 * i + 0.06 * M.rnd(i + 3), y = 0.86 + 0.02 * i - 0.05 * M.rnd(i); M.paper(p, x, y + 0.01 * i, 0.12 + 0.12 * (M.rnd(i + 8) - 0.5), [0xe0483d, 0x2f7fc1, 0xf3bd3a, 0x2f9e6e, 0xef8434][i % 5], i + 90, [0.9 * (M.rnd(i) - 0.3), 0.9 * (M.rnd(i + 1) - 0.5)]); } [[-0.3, 0.55], [0.25, 0.42], [-0.55, 0.3], [0.05, 0.7]].forEach(([x, y], i) => M.paper(p, x, y, 0.15, [0xf3bd3a, 0x8a5fbf, 0xe0483d, 0x2f9e6e][i], i + 130, [1.2, 0.3])); return { rod: [1.6, 1.75, 0], bits: [-0.3, 0.1, 0.4], stuck: [-0.3, 0.9, 0.2] }; }, { elev: 0.34, turn: -0.1, view: [8, 5.2], look: [0.8, 0.9, 0], px: 190, ground: 0.07 }),
  'rod-hang': one(p => { M.frame(p, 6.4, 3.8, { z: -1.2 }); const y = 2.2; P.line(p, [0, 3.86, -1.2], [0, 3.86, 0], metal(), 0.05); line(p, [0, 3.86, 0], [0, y + 0.2, 0], matte(0x3a332c), 0.015); torus(p, 0.19, 0.035, matte(0x3a332c), 0, y, 0).rotation.y = H; M.plasticRod(p, [-2.0, y, 0], [2.0, y, 0], 0.16); M.plasticRod(p, [1.75, y, 0.62], [2.9, y - 0.2, 2.9], 0.16); return { pivot: [0, y, 0], hungL: [-2.0, y, 0], hungR: [2.0, y, 0], near: [1.75, y, 0.62], far: [2.9, y - 0.2, 2.9] }; }, { elev: 0.62, turn: -0.3, view: [9.4, 7], look: [0.2, 2.0, 0.4], px: 165, ground: 0.07 }),
  'scope-rod': scopeRod(0.012),
  'scope-rod-open': scopeRod(0.4),
  'scope-rod-wide': scopeRod(0.66),
  'scope-rod-less': scopeRod(0.19),
  'scope-rod-glass': scopeRod(0.012, true),
  'rod-stand': one(p => M.metalBar(p), { elev: 0.16, turn: -0.12, view: [6.8, 4.4], look: [0, 1.5, 0], px: 210 }),
  'rod-induce': one(p => { const o = M.metalBar(p); M.plasticRod(p, [-5.4, o.A[1] + 0.9, 0.3], [-2.75, o.A[1], 0.05], 0.18); return { ...o, charger: [-2.75, o.A[1], 0.05], chargerFar: [-5.4, o.A[1] + 0.9, 0.3] }; }, { elev: 0.12, turn: -0.06, view: [10, 5], look: [-1.2, 1.9, 0], px: 180 }),
  'rod-induce-glass': one(p => { const o = M.metalBar(p); M.glassRod(p, [-5.4, o.A[1] + 0.9, 0.3], [-2.75, o.A[1], 0.05], 0.18); return { ...o, charger: [-2.75, o.A[1], 0.05], chargerFar: [-5.4, o.A[1] + 0.9, 0.3] }; }, { elev: 0.26, turn: 0.08, view: [10, 5], look: [-1.2, 1.9, 0], px: 180 }),
  'spheres-touch': one(p => M.metalSpheres(p, 0), { elev: 0.12, turn: 0, view: [7.4, 5.2], look: [0, 1.85, 0], px: 200 }),
  'spheres-apart': one(p => M.metalSpheres(p, 1.3), { elev: 0.12, turn: 0, view: [7.4, 5.2], look: [0, 1.85, 0], px: 200 }),
  'can-roll': one(p => { box(p, 7.4, 0.2, 3.6, matte(0xd9a766), -0.3, -0.1, 0, 0.05); const c = M.canLying(p, -1.0, 0); M.plasticRod(p, [0.55, 0.95, 0.1], [3.4, 2.3, -0.3], 0.18); return { ...c, charger: [0.55, 0.95, 0.1], rod: [2.0, 1.65, -0.1] }; }, { elev: 0.36, turn: -0.34, view: [10, 6.4], look: [0.2, 0.8, 0], px: 185 }),
  'battery-1': batShot(1),
  'battery-2': batShot(2),
  'bulb-off': lampShot(0),
  'bulb-dim': lampShot(1),
  'bulb-bright': lampShot(2),
  'switch-open': swShot(false),
  'switch-closed': swShot(true),
  'nichrome': one(p => M.nichrome(p, 0, 0), { elev: 0.55, turn: -0.2, view: [5, 3], look: [0, 0.3, 0], px: 250 }),
  'ammeter': meterShot(0x2a3646),
  'voltmeter': meterShot(0x2f5d86),
  'circuit-lit': boardShot('one'),
  'board-series': boardShot('series'),
  'board-parallel': boardShot('parallel'),
  'experiment': meterSet(p => { const n = M.nichrome(p, 0.6, 1.7); return { left: n.left, right: n.right, a: n.postL, b: n.postR, at: { nichrome: n.wire } }; }),
  'water-model': one(p => M.waterModel(p), { elev: 0.2, turn: -0.1, view: [12, 8.4], look: [-0.6, 2.3, 0], px: 150 }),
  'motor': motorShot({}),
  'motor-vertical': motorShot({ pose: 'v' }),
  'motor-rings': motorShot({ comm: 'rings' }),
  'swing-off': swingShot(false),
  'swing-on': swingShot(true),
  'wire-off': one(p => M.wireBoard(p, { on: false }), { elev: 0.62, turn: -0.16, view: [11.4, 9], look: [0, 1.9, 0.3], px: 150 }),
  'wire-on': one(p => M.wireBoard(p), { elev: 0.62, turn: -0.16, view: [11.4, 9], look: [0, 1.9, 0.3], px: 150 }),
  'loop-on': one(p => M.loopBoard(p), { elev: 0.5, turn: -0.14, view: [10, 7.6], look: [0, 1.6, 0.7], px: 165 }),
  'coil-off': coilShot({ on: false }),
  'coil-on': coilShot({ on: true }),
  'coil-closed': coilShot({ on: true, compasses: false }),
  'oersted-off': one(p => M.oersted(p, { on: false }), { elev: 0.9, turn: -0.12, view: [12.4, 8.6], look: [1.1, 0.2, 0], px: 165 }),
  'oersted-on': one(p => M.oersted(p), { elev: 0.9, turn: -0.12, view: [12.4, 8.6], look: [1.1, 0.2, 0], px: 165 }),
};
