// 고등 물리학 1단원 「힘과 에너지」 3D 장면
import * as P from './parts-phy-u01.js';
import * as M2 from './parts-h1-u03-mech2.js';
const one = (build, o = {}) => ({ elev: 0.22, turn: -0.22, px: 200, view: [8, 6], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const wide = (build, o = {}) => ({ bleed: true, elev: 0.2, turn: 0, px: 165, view: [12, 7], look: [0.2, 2.8, 0], ground: 0, ...o, build });

export const SCENES = {
  'open': wide(p => P.opener(p), { view: [10.6, 10.2], look: [-0.6, 3.9, 0], elev: 0.16, px: 190 }),
  'crane': one(p => { P.slab(p, 8.4, 2.4, 0xd9ccb0); return P.towerCrane(p, -1.4); }, { elev: 0.1, turn: -0.12, view: [9.8, 8.8], look: [0.0, 3.5, 0], px: 170 }),
  'lever': one(p => P.lever(p), { elev: 0.16, turn: -0.12, view: [8.0, 3.8], look: [0, 1.0, 0], px: 180 }),
  'ramp': one(p => P.rampVideo(p), { elev: 0.34, turn: 0.04, view: [9.4, 5.2], look: [0, 1.0, 0], px: 180 }),
  'skaters': one(p => P.skaters(p), { elev: 0.16, turn: -0.08, view: [9.0, 4.6], look: [0, 1.4, 0], px: 180 }),
  'thrower': one(p => P.thrower(p), { elev: 0.16, turn: -0.12, view: [8.6, 5.2], look: [-0.3, 1.4, 0], px: 180 }),
  'rocket': one(p => P.rocket(p), { elev: 0.1, turn: -0.2, view: [4.6, 7.8], look: [0.2, 3.1, 0], px: 180, ground: 0.14 }),
  'carts': one(p => P.collideKit(p), { elev: 0.3, turn: -0.12, view: [8.2, 3.0], look: [0, 0.35, 0], px: 180, ground: 0.14 }),
  'magcarts': one(p => P.collideKit(p, { sensors: false, pads: false, magnet: true, x1: -0.95, x2: 0.95 }), { elev: 0.3, turn: -0.12, view: [8.2, 3.0], look: [0, 0.35, 0], px: 180, ground: 0.14 }),
  'bounce': one(p => P.bounce(p), { elev: 0.1, turn: -0.12, view: [6.4, 6.6], look: [0.2, 2.45, 0], px: 180 }),
  'joule': one(p => P.joule(p), { elev: 0.16, turn: -0.08, view: [9.2, 4.8], look: [0, 1.6, 0], px: 180 }),
  'wheel': one(p => P.wheel(p), { elev: 0.08, turn: -0.14, view: [5.8, 5.2], look: [0, 2.2, 0], px: 190 }),
  'barrow': one(p => P.barrow(p), { elev: 0.2, turn: -0.1, view: [7.6, 3.6], look: [0, 1.0, 0], px: 180 }),
  'airbag': one(p => M2.airbagCar(p), { elev: 0.14, turn: -0.2, view: [6.6, 4.2], look: [0, 1.6, 0], px: 200 }),
  'car': one(p => { P.car(p, 0, 0, 0, 1, 0x2f8a5b); }, { elev: 0.08, turn: 0, view: [4.4, 2.6], look: [0, 0.75, 0], px: 200, ground: 0 }),
  'car-red': one(p => { P.car(p, 0, 0, 0, 1, 0xc8453a); }, { elev: 0.08, turn: 0, view: [4.4, 2.6], look: [0, 0.75, 0], px: 200, ground: 0 }),
  'truck': one(p => P.truck(p), { elev: 0.06, turn: 0, view: [4.0, 2.6], look: [0, 0.9, 0], px: 200, ground: 0 }),
};
