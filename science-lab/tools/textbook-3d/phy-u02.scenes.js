// 고등 물리학 2단원 「전기와 자기」 3D 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as M from './parts-m22-u03.js';
import * as W from './parts-h2-u02-power.js';
import * as U from './parts-phy-u02.js';
const { tube, matte, grp } = P;
const one = (build, o = {}) => ({ elev: 0.22, turn: -0.22, px: 190, view: [8, 6], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const wide = (build, o = {}) => ({ bleed: true, elev: 0.2, turn: 0, px: 165, view: [12, 7], look: [0.2, 2.8, 0], ground: 0, ...o, build });
const meterKit = one(p => {
  M.wood(p, 13.6, 8.2, 0, 0, 0.2, 0xe2bf8c);
  const am = M.meter(p, -3.2, -2.2), vm = M.meter(p, 1.9, -2.2, { color: 0x2f5d86 });
  const n = M.nichrome(p, 0.6, 1.7), bat = M.holder(p, -3.9, 2.4, { n: 2, marks: 'none' }), sw = M.knife(p, 4.6, 1.7, { closed: true });
  M.wire(p, [bat.right, [-1.8, 0.2, 2.0], [-2.2, 0.14, 0.7], [-4.6, 0.14, 0.4], [-4.8, 0.3, -0.8], am.term.plus], M.RED, 0.06);
  M.wire(p, [am.term.m2, [-2.5, 0.3, -0.5], [-1.5, 0.14, 0.9], n.left], M.BLACK, 0.06);
  M.wire(p, [n.right, [2.9, 0.14, 1.9], sw.left], M.BLACK, 0.06);
  M.wire(p, [sw.right, [6.0, 0.2, 2.2], [5.4, 0.14, 3.7], [-5.4, 0.14, 3.7], [-5.8, 0.3, 2.7], bat.left], M.BLACK, 0.06);
  M.wire(p, [vm.term.plus, [0.3, 0.4, -0.7], [-0.6, 0.2, 0.3], [-0.5, 0.25, 1.2], n.postL], M.RED, 0.052);
  M.wire(p, [vm.term.m2, [2.6, 0.4, -0.5], [2.5, 0.2, 0.6], [1.9, 0.25, 1.3], n.postR], M.BLACK, 0.052);
  return { battery: [-3.9, 0.8, 2.8], ammeter: am.at.mid, voltmeter: vm.at.mid, resistor: n.wire, switch: [4.6, 0.7, 1.7] };
}, { elev: M.TILT, turn: 0, view: [15.4, 10], look: [0, 0.9, 0.2], px: 118 });
const multitap = one(p => { const st = M.strip(p, -0.2, 1.4); const k = M.kettle(p, -3.5, -1.6, 0.95), h = M.heater(p, 0.2, -2.0, 0.95); const d = M.dryer(p, 3.4, 2.6, -1.0, 0.85); st.spots.forEach(([x, y, z], i) => { const top = M.plug(p, x, y, z); const c = [[[-2.6, 0.1, 0.2], [-4.3, 0.1, -0.1], [-4.93, 0.07, -0.75]], [[0.1, 0.1, 0.0], [1.4, 0.1, -0.5], [1.63, 0.07, -1.15]], [[2.4, 0.1, 0.3], [4.1, 0.12, 0.0], [4.42, 0.13, -0.83]]][i]; tube(p, [top, [x, y + 0.75, z - 0.15], [x, 0.7, z - 0.75], ...c], 0.058, matte(0x2b2f35), { n: 140 }); }); return { strip: [-0.2, 0.45, 2.0], kettle: [-3.5, 1.5, -0.6], heater: [0.2, 1.4, -1.6], dryer: [3.4, 2.9, -1.0] }; }, { elev: 0.42, turn: -0.12, view: [12.4, 7.6], look: [0, 1.3, 0], px: 135 });

export const SCENES = {
  'open': wide(p => U.opener(p), { view: [11.0, 9.6], look: [0, 2.5, 0], elev: 0.52, turn: -0.06, px: 200 }),
  'charged-balls': one(p => { const [a, b] = M.hungBalls(p, [{ px: -0.6, ang: -0.34 }, { px: 0.6, ang: 0.34 }], { w: 5.2 }); return { a: a.c, b: b.c }; }, { elev: 0.07, turn: 0, view: [9.6, 8.4], look: [0, 2.3, 0], px: 170 }),
  'rod-ball': one(p => { const [a] = M.hungBalls(p, [{ px: -0.2, ang: 0.35, shiny: true }], { w: 5.6 }); M.plasticRod(p, [-0.95, 1.96, 0], [-3.6, 2.7, 0], 0.17); M.pinchHand(p, [-3.4, 2.64, 0], -1, 0.8); return { a: a.c, rest: a.rest, hook: a.hook, rodTip: [-0.95, 1.96, 0] }; }, { elev: 0.07, turn: 0, view: [12.4, 7.4], look: [-1.0, 2.3, 0], px: 160 }),
  'board-series': one(p => M.board(p, 'series'), { elev: 0.72, turn: 0, view: [10.4, 8.6], look: [0, 0.5, 0.1], px: 150 }),
  'board-parallel': one(p => M.board(p, 'parallel'), { elev: 0.72, turn: 0, view: [10.4, 8.6], look: [0, 0.5, 0.1], px: 150 }),
  'meter-kit': meterKit,
  'multitap': multitap,
  'capacitors': one(p => U.capacitorSet(p), { elev: 0.3, turn: -0.12, view: [12, 5.4], look: [0, 1.1, 0], px: 170 }),
  'touch': one(p => M.phoneTouch(p), { elev: 0.62, turn: 0, view: [12, 6.4], look: [0, 0.9, 0], px: 150 }),
  'crane': one(p => M.crane(p), { elev: 0.24, turn: -0.18, view: [13.6, 10], look: [-0.3, 3.0, 0], px: 125 }),
  'graphite': one(p => U.graphiteFloat(p), { elev: 0.46, turn: -0.5, view: [7.4, 4.6], look: [0, 0.9, 0], px: 210 }),
  'wire-board': one(p => M.wireBoard(p), { elev: 0.62, turn: -0.16, view: [11.4, 9], look: [0, 1.9, 0.3], px: 140 }),
  'loop-board': one(p => M.loopBoard(p), { elev: 0.5, turn: -0.14, view: [10, 7.6], look: [0, 1.6, 0.7], px: 150 }),
  'coil-board': one(p => M.coilBoard(p, { on: true }), { elev: 0.62, turn: 0, view: [10.6, 7], look: [0, 0.9, 0.7], px: 150 }),
  'speaker-cut': one(p => M.speakerCut(p), { elev: 0.1, turn: -0.22, view: [8.2, 6.6], look: [-0.5, 2.3, 0], px: 180, ground: 0 }),
  'motor': one(p => M.motorModel(p, {}), { elev: 0.4, turn: -0.2, view: [10.4, 8.4], look: [0, 1.4, 1.2], px: 150 }),
  'speaker-kit': one(p => U.speakerKit(p), { elev: 0.34, turn: -0.2, view: [14.8, 8.4], look: [0.4, 1.2, 0.3], px: 140 }),
  'induction': one(p => W.induction(p, { mx: -3.6 }), { elev: 0.34, turn: -0.12, view: [13.6, 7.2], look: [0, 1.4, 0], px: 140 }),
  'hand-gen': one(p => W.handGenerator(p), { elev: 0.42, turn: -0.18, view: [12.2, 7.8], look: [0.6, 1.0, 0.2], px: 150 }),
  'wireless': one(p => U.wirelessSet(p), { elev: 0.34, turn: -0.3, view: [12.6, 8.2], look: [0.6, 1.3, 0], px: 150 }),
  'coil-pair': one(p => U.coilPair(p), { elev: 0.34, turn: -0.12, view: [14.6, 7.8], look: [-0.3, 1.2, 0], px: 140 }),
};
