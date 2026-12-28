// 고등 물리학 3단원 「빛과 물질」 3D 장면
import * as P from './parts-phy-u03.js';
const one = (build, o = {}) => ({ elev: 0.26, turn: -0.22, px: 200, view: [8, 6], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const wide = (build, o = {}) => ({ bleed: true, elev: 0.2, turn: 0, px: 165, view: [12, 7], look: [0.2, 2.8, 0], ground: 0.16, ...o, build });

export const SCENES = {
  'open': wide(p => P.opener(p), { view: [10.6, 10], look: [0, 3.2, 0], elev: 0.2, px: 190 }),
  'ripple': one(p => P.ripple(p), { elev: 0.86, turn: 0, view: [9.2, 5.6], look: [0, 0.2, 0.1], px: 170 }),
  'bubble': one(p => { P.wand(p, -0.1, 0, 1.7); P.bubble(p, 0.75, 2.6, 0, 1.15); P.bubble(p, -1.15, 3.3, -0.3, 0.55, { phase: 2 }); return { big: [0.75, 2.6, 0] }; }, { elev: 0.08, turn: 0, view: [5, 5], look: [0, 2.2, 0], px: 190, ground: 0 }),
  'cd': one(p => { P.disc(p, 0, 1.7, 0, 1.6, { stand: true }); return { disc: [0, 1.7, 0] }; }, { elev: 0.16, turn: -0.1, view: [4.6, 4.4], look: [0, 1.6, 0], px: 190 }),
  'slit': one(p => P.slitRig(p), { elev: 0.34, turn: -0.12, view: [10.4, 5.4], look: [0, 1.1, 0], px: 160 }),
  'bench': one(p => P.bench(p), { elev: 0.2, turn: -0.08, view: [10.2, 5.2], look: [0, 1.6, 0], px: 160 }),
  'sensor': one(p => P.sensor(p), { elev: 0.52, turn: -0.42, view: [8.8, 6.8], look: [0, 1.0, 0], px: 170 }),
  'em': one(p => P.microscope(p), { elev: 0.14, turn: -0.08, view: [9.2, 7.6], look: [0, 2.6, 0], px: 160 }),
  'tube': one(p => P.dischargeRig(p), { elev: 0.16, turn: -0.08, view: [8.4, 5.0], look: [0, 1.7, 0], px: 180 }),
  'wafer': one(p => { P.wafer(p, 0, 0.06, 0, 1.7); return { die: [0, 0.12, 0] }; }, { elev: 0.72, turn: -0.2, view: [4.4, 3.6], look: [0, 0, 0], px: 190 }),
  'circuit': one(p => P.circuit(p), { elev: 0.66, turn: -0.08, view: [8.8, 5.6], look: [0, 0.3, 0], px: 170 }),
  'ship': one(p => P.ship(p), { elev: 0.1, turn: -0.12, view: [8.2, 3.4], look: [-0.3, 1.4, 0], px: 180, ground: 0 }),
};
