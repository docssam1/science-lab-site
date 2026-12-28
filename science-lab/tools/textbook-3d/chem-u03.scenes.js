// 고등 화학 3단원 「화학 평형」 3D 장면
import * as P from './parts-chem-u03.js';
const one = (build, o = {}) => ({ elev: 0.18, turn: -0.12, px: 190, view: [8, 6], look: [0, 1.5, 0], ground: 0.18, ...o, build });

export const SCENES = {
  'open': one(p => P.opener(p), { elev: 0.2, turn: -0.08, view: [10.2, 7.8], look: [0, 3.0, 0], px: 200 }),
  'no2temp': one(p => { P.bath(p, -2.6, { kind: 'ice', a: 0.1 }); P.bath(p, 0, { kind: 'room', a: 0.42 }); P.bath(p, 2.6, { kind: 'hot', a: 0.8 }); return { cold: [-2.6, 1.3, 1.1], room: [0, 1.3, 1.1], hot: [2.6, 1.3, 1.1] }; }, { view: [9.4, 5.2], look: [0, 1.6, 0] }),
  'fescn': one(p => { const r = P.rack(p, [{ color: 0xd4502a, o: 0.78 }, { color: 0x8c1812, o: 0.92 }, { color: 0xf1c46a, o: 0.55 }], { gap: 1.45 }); return { a: r[0], b: r[1], d: r[2] }; }, { view: [6.4, 4.6], look: [0, 1.6, 0] }),
  'cocl': one(p => { const r = P.rack(p, [{ color: 0xee6f9f, o: 0.82 }, { color: 0x8f5bc4, o: 0.85 }, { color: 0x2b67d6, o: 0.86 }], { gap: 1.45 }); return { a: r[0], b: r[1], d: r[2] }; }, { view: [6.4, 4.6], look: [0, 1.6, 0] }),
  'syr': one(p => { const r = P.syringes(p, [{ v: 0.82, fill: 0xd97322 }, { v: 0.41, fill: 0x8c3000 }, { v: 0.41, fill: 0xbc520a }]); return { a: r[0].mid, b: r[1].mid, d: r[2].mid }; }, { elev: 0.1, turn: -0.08, view: [10.4, 9.8], look: [0, 3.6, 0], px: 150 }),
  'soda': one(p => { const r = P.syringes(p, [{ v: 0.42, fill: 0xf0d832 }, { v: 0.82, fill: 0x6fb84a, bubbles: 26 }]); return { a: r[0].mid, b: r[1].mid }; }, { elev: 0.1, turn: -0.08, view: [8.6, 9.8], look: [0, 3.6, 0], px: 150 }),
};
