// 고등 생명과학 2단원 「항상성과 몸의 조절」 교재 그림 장면. 한 줄 = 그림 하나.
import { THREE } from './rig.js';
import * as P from './parts-m32-u01.js';
import * as Q from './parts-bio-u02.js';
import * as G from './parts-h2-u03.js';
import * as I from './parts-h2-u03-iot.js';
import { grp } from './parts.js';
const one = (build, o) => ({ build, ground: 0, elev: 0.1, turn: 0, ...o });
const skinV = { turn: -0.16, elev: 0.34, view: [8, 6], look: [0, 0.3, -0.4], px: 190 };
// 감각 - 연합 - 운동 뉴런이 이어진 길(척수를 가운데 둔다)
const chainShot = p => {
  const g = grp(p);
  P.skinPatch(g, -6.2, -0.1, -0.05, { w: 1.6, h: 1.5, rot: -Math.PI / 2 });
  P.cord(g, 0.1, 0, -0.1, 1.14);
  const s = P.sensory(g, [-5.75, -0.1, 0.15], [-3.6, 0.3, 0.15], [-1.25, 0.62, 0.15], { stalk: [0, 0.95], term: 3 });
  P.soma(g, -0.45, 0.45, 0.12, { r: 0.24, angles: [100, 145, 190, 235], len: 0.34, sd: 51, lo: 0.13 });
  P.axon(g, [[-0.28, 0.42, 0.12], [0.1, 0.1, 0.12], [0.32, -0.34, 0.12]], { myelin: false, r: 0.055 });
  P.terminals(g, [0.32, -0.34, 0.12], [0.5, -0.8], { n: 3, len: 0.3, sd: 53 });
  P.soma(g, 0.82, -0.7, 0.14, { r: 0.28, angles: [105, 160, 215, 270], len: 0.3, sd: 57, lo: 0.13 });
  const a = P.axon(g, [[1.02, -0.74, 0.14], [2.2, -0.9, 0.2], [3.4, -0.35, 0.2], [4.35, -0.12, 0.5]], { r: 0.08, mr: 0.18, seg: 0.48 });
  P.muscle(g, 5.65, -0.1, -0.1, { len: 1.2, r: 0.72 }); P.terminals(g, [4.35, -0.12, 0.5], [1, 0], { n: 4, len: 0.75, spread: 1.3, sd: 61 });
  return { skin: [-6.6, -0.8, 0.2], sensory: [-3.6, 0.3, 0.3], sensorySoma: s.soma, inter: [0.05, 0.14, 0.3], motor: a.nodes[1], muscle: [6.0, -0.8, 0.4], cord: [0.1, 1.9, 0] };
};

export const SCENES = {
  'open': one(p => Q.runner(p), { turn: 0, elev: 0.1, view: [4.8, 4.0], look: [0, 1.55, 0], px: 340, bleed: true }),
  'neuron': one(p => P.oneNeuron(p), { turn: -0.06, elev: 0.12, view: [9.4, 4.8], look: [0, 0, 0], px: 180 }),
  'chain': one(p => chainShot(p), { turn: 0, elev: 0.08, view: [15.8, 6.2], look: [0.1, 0.1, 0], px: 150 }),
  'synapse': one(p => Q.synapse(p), { turn: 0.16, elev: 0.08, view: [6.6, 7], look: [0, 1.35, -0.2], px: 190 }),
  'nervous': one(p => P.nervous(p), { turn: 0, elev: 0.02, view: [6.4, 10.2], look: [0, 5, 0], px: 130 }),
  'lobes': one(p => Q.lobes(p), { turn: 0.08, elev: 0.08, view: [7.4, 6.2], look: [0, 0.5, 0], px: 190 }),
  'brain': one(p => { const a = P.brain(p); const g = grp(p); P.blob(g, P.ell([0.45, -0.66, 0.06], [0.42, 0.36, 0.3]), [-0.05, -1.1, -0.3], [0.95, -0.2, 0.45], 0.016, P.flesh(0xd9a36a, { roughness: 0.45 })); return { ...a, pons: [0.3, -0.72, 0.36] }; }, { turn: 0, elev: 0.04, view: [9, 9], look: [0.1, -0.4, 0], px: 140 }),
  'glands': one(p => { const a = P.glands(p, { lo: [-2.3, 3.6, -0.8], stomach: false }); const b = Q.adrenals(p, 5.3); return { ...a, ...b }; }, { turn: 0, elev: 0.04, view: [5.6, 7], look: [0, 7.05, 0], px: 180 }),
  'skinCold': one(p => P.skin(p, 'cold'), skinV),
  'skinHot': one(p => P.skin(p, 'hot'), skinV),
  'watch': one(p => { I.watchOnWrist(p); return { screen: [0, 0.5, 0] }; }, { turn: -0.62, elev: 0.66, view: [5.4, 3.8], look: [0.1, 0.1, 0], px: 240, ground: -0.8 }),
  'germs': one(p => Q.germs(p), { turn: 0, elev: 0.1, view: [19, 4.8], look: [-0.9, 1.5, 0], px: 110 }),
  'phago': one(p => Q.phago(p), { turn: 0.06, elev: 0.08, view: [7.8, 4.6], look: [0.75, 0, 0], px: 180 }),
  'antibody': one(p => Q.antibody(p), { turn: 0, elev: 0.04, view: [8, 6.4], look: [-0.2, 0.25, 0], px: 180 }),
  'plate': one(p => Q.plate(p), { turn: 0, elev: 0.82, view: [8.6, 6.4], look: [0, 0.3, 0], px: 180 }),
  'vaccine': one(p => G.vaccine(p), { elev: 0.4, turn: -0.18, view: [8, 5], look: [-0.1, 0.9, 0], px: 250 }),
};
