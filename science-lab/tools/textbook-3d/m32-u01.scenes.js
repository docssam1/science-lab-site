// 중등 3-2 1단원 「자극과 반응」 교재 그림 장면. 한 줄 = 그림 하나.
import { THREE } from './rig.js';
import * as P from './parts-m32-u01.js';
import { grp } from './parts.js';
const one = (build, o) => ({ build, ground: 0, elev: 0.1, turn: 0, ...o });
const eyeV = { turn: -0.34, elev: 0.14, view: [7.4, 5.2], look: [0.25, -0.1, 0], px: 220 };
const eyeShot = (p, mirror, pick) => { const g = grp(p); const a = P.eye(g); if (mirror) g.scale.x = -1; const o = {}; for (const k of pick.split(' ')) o[k] = mirror ? [-a[k][0], a[k][1], a[k][2]] : a[k]; return o; };
const front = (pr, o = {}) => one(p => P.frontEye(p, { pr, ...o }), { elev: 0.02, view: [5.8, 4.7], look: [0, 0.3, 0], px: 190 });
const lensV = { turn: -0.3, elev: 0.12, view: [5, 7], look: [0, 0, 0], px: 170 };
const earV = { turn: 0.06, elev: 0.08, view: [9.2, 6.2], look: [1.05, -0.2, 0], px: 190 };
const earShot = (p, pick) => { const a = P.ear(p), o = {}; for (const k of pick.split(' ')) o[k] = a[k]; return o; };

// 감각(가) - 연합(나) - 운동(다) 뉴런이 이어진 길. kind 0: 가로, 1: 좌우를 뒤집음, 2: 척수를 위에 둔 ㄷ자
const chainShot = (p, kind) => {
  const g = grp(p);
  if (kind < 2) {
    P.skinPatch(g, -6.2, -0.1, -0.05, { w: 1.6, h: 1.5, rot: -Math.PI / 2 });
    P.cord(g, 0.1, 0, -0.1, 1.14);
    const s = P.sensory(g, [-5.75, -0.1, 0.15], [-3.6, 0.3, 0.15], [-1.25, 0.62, 0.15], { stalk: [0, 0.95], term: 3 });
    P.soma(g, -0.45, 0.45, 0.12, { r: 0.24, angles: [100, 145, 190, 235], len: 0.34, sd: 51, lo: 0.13 });
    P.axon(g, [[-0.28, 0.42, 0.12], [0.1, 0.1, 0.12], [0.32, -0.34, 0.12]], { myelin: false, r: 0.055 });
    P.terminals(g, [0.32, -0.34, 0.12], [0.5, -0.8], { n: 3, len: 0.3, sd: 53 });
    P.soma(g, 0.82, -0.7, 0.14, { r: 0.28, angles: [105, 160, 215, 270], len: 0.3, sd: 57, lo: 0.13 });
    const a = P.axon(g, [[1.02, -0.74, 0.14], [2.2, -0.9, 0.2], [3.4, -0.35, 0.2], [4.35, -0.12, 0.5]], { r: 0.08, mr: 0.18, seg: 0.48 });
    P.muscle(g, 5.65, -0.1, -0.1, { len: 1.2, r: 0.72 }); P.terminals(g, [4.35, -0.12, 0.5], [1, 0], { n: 4, len: 0.75, spread: 1.3, sd: 61 });
    const o = { skin: [-6.6, -0.8, 0.2], sensory: [-3.6, 0.3, 0.3], sensorySoma: s.soma, inter: [0.05, 0.14, 0.3], motor: a.nodes[1], muscle: [6.0, -0.8, 0.4], cord: [0.1, 1.9, 0] };
    if (kind === 1) { g.scale.x = -1; for (const k in o) o[k] = [-o[k][0], o[k][1], o[k][2]]; }
    return o;
  }
  P.cord(g, -0.1, 1.55, -0.1, 1.14);
  P.skinPatch(g, -3.7, -2.55, -0.05, { w: 1.7, h: 1.3, rot: 0 });
  const s = P.sensory(g, [-3.7, -1.85, 0.15], [-3.2, 0.9, 0.15], [-1.45, 2.17, 0.15], { stalk: [-0.95, 0.35], term: 3 });
  P.soma(g, -0.65, 2.0, 0.12, { r: 0.24, angles: [100, 145, 190, 235], len: 0.34, sd: 51, lo: 0.13 });
  P.axon(g, [[-0.48, 1.97, 0.12], [-0.1, 1.65, 0.12], [0.12, 1.21, 0.12]], { myelin: false, r: 0.055 });
  P.terminals(g, [0.12, 1.21, 0.12], [0.5, -0.8], { n: 3, len: 0.3, sd: 53 });
  P.soma(g, 0.62, 0.85, 0.14, { r: 0.28, angles: [105, 160, 215, 270], len: 0.3, sd: 57, lo: 0.13 });
  const a = P.axon(g, [[0.82, 0.81, 0.14], [2.3, 0.45, 0.2], [3.35, -0.5, 0.25], [3.4, -1.4, 0.55]], { r: 0.08, mr: 0.18, seg: 0.48 });
  P.muscle(g, 3.4, -2.7, -0.1, { len: 1.15, r: 0.72 }); P.terminals(g, [3.4, -1.4, 0.55], [0, -1], { n: 4, len: 0.75, spread: 1.3, sd: 61 });
  return { skin: [-4.3, -2.9, 0.2], sensory: [-3.25, -0.2, 0.3], sensorySoma: s.soma, inter: [-0.15, 1.68, 0.3], motor: a.nodes[1], muscle: [4.2, -3.1, 0.4], cord: [-0.1, 3.4, 0] };
};

export const SCENES = {
  'c1Eye': one(p => eyeShot(p, false, 'cornea iris pupil lens ciliary zonule vitreous retina choroid sclera fovea blind nerve light'), eyeV),
  'n1Eye': one(p => eyeShot(p, false, 'cornea iris lens retina nerve'), { ...eyeV, turn: -0.26, elev: 0.08 }),
  'e1Eye': one(p => eyeShot(p, true, 'fovea blind iris'), { ...eyeV, turn: 0.4, elev: 0.1, look: [-0.25, -0.1, 0] }),
  'x1Eye': one(p => eyeShot(p, false, 'choroid retina fovea blind'), { ...eyeV, turn: -0.42, elev: 0.22 }),
  'x0Light': one(p => eyeShot(p, false, 'cornea pupil lens vitreous retina light'), { ...eyeV, turn: -0.2, elev: 0.06, view: [8.4, 5.2], look: [-0.2, -0.1, 0] }),
  'c1IrisL': front(0.25),
  'c1IrisD': front(0.575),
  'n1IrisA': front(0.25, { base: 0x5a3018, sd: 41, mirror: -1 }),
  'n1IrisB': front(0.575, { base: 0x5a3018, sd: 41, mirror: -1 }),
  'e1IrisA': front(0.25, { base: 0x8a5a24, sd: 77 }),
  'e1IrisB': front(0.575, { base: 0x8a5a24, sd: 77 }),
  'c1LensFar': one(p => P.lensZoom(p, false), lensV),
  'c1LensNear': one(p => P.lensZoom(p, true), lensV),
  'c1Ear': one(p => earShot(p, 'pinna canal drum ossicles malleus incus stapes semi vestibule cochlea balanceNerve hearNerve tube'), earV),
  'n1Ear': one(p => earShot(p, 'drum ossicles semi cochlea tube'), { ...earV, turn: 0.12, elev: 0.1 }),
  'e1Ear': one(p => earShot(p, 'pinna canal drum semi vestibule cochlea tube'), { ...earV, turn: -0.04, elev: 0.14 }),
  'e1Ear2': one(p => earShot(p, 'drum ossicles semi vestibule cochlea'), { ...earV, turn: 0.0, elev: 0.04 }),
  'e1Ear2in': one(p => P.earInner(p), { turn: 0.04, elev: 0.1, view: [4.4, 3.8], look: [2.9, 0.2, 0], px: 320 }),
  'x0Ear': one(p => earShot(p, 'drum semi vestibule cochlea'), { ...earV, turn: 0.18, elev: 0.16 }),
  'c1Nose': one(p => P.noseHead(p), { turn: 0.12, elev: 0.06, view: [8.4, 7.4], look: [0.6, 1.2, 0], px: 180 }),
  'c1Olf': one(p => P.smellCells(p), { turn: 0.16, elev: 0.1, view: [6.8, 6.6], look: [0, 1.4, 0], px: 180 }),
  't2Smell': one(p => { const a = P.noseHead(p); const gas = new THREE.MeshStandardMaterial({ color: 0x3fae78, roughness: 0.4 }); for (let i = 0; i < 26; i++) { const t = i / 25, x = -2.75 + t * 2.4 + 0.12 * Math.sin(i * 7), y = -0.05 + 1.75 * Math.pow(t, 1.7) + 0.13 * Math.cos(i * 5); const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), gas); m.position.set(x, y, 0.3); p.add(m); } return { gas: [-2.3, 0.25, 0.3], cells: a.epithelium, nerve: a.nerve, brain: a.brain }; }, { turn: 0.05, elev: 0.04, view: [8.4, 7.4], look: [0.4, 1.2, 0], px: 180 }),
  'c1Tongue': one(p => P.tongue(p), { turn: -0.14, elev: 0.86, view: [5.4, 5.6], look: [0, 0.3, 0.05], px: 180, ground: 0.2 }),
  'c1Bud': one(p => P.tasteBud(p), { turn: 0.14, elev: 0.14, view: [6.8, 6.2], look: [0.1, 1.35, 0], px: 180 }),
  'c1Skin': one(p => P.skin(p), { turn: -0.16, elev: 0.34, view: [8, 6], look: [0, 0.2, -0.4], px: 210 }),
  'tempCold': one(p => P.skin(p, 'cold'), { turn: -0.16, elev: 0.34, view: [8, 6], look: [0, 0.3, -0.4], px: 190 }),
  'tempHot': one(p => P.skin(p, 'hot'), { turn: -0.16, elev: 0.34, view: [8, 6], look: [0, 0.3, -0.4], px: 190 }),
  'n3SkinA': one(p => P.skin(p, 'cold'), { turn: 0.22, elev: 0.27, view: [8.4, 6], look: [0, 0.3, -0.4], px: 170 }),
  'n3SkinB': one(p => P.skin(p, 'hot'), { turn: 0.22, elev: 0.27, view: [8.4, 6], look: [0, 0.3, -0.4], px: 170 }),
  'c2Neuron': one(p => P.oneNeuron(p), { turn: -0.06, elev: 0.12, view: [9.4, 4.8], look: [0, 0, 0], px: 180 }),
  'n2Neuron': one(p => { const g = grp(p); const a = P.oneNeuron(g); g.scale.x = -1; const o = {}; for (const k of ['dendrite', 'soma', 'terminal', 'axon']) o[k] = [-a[k][0], a[k][1], a[k][2]]; o.axonEnd = [-2.6, 0.02, 0.2]; return o; }, { turn: 0.06, elev: 0.1, view: [9.4, 4.8], look: [0, 0, 0], px: 180 }),
  'x0Sheath': one(p => P.oneNeuron(p), { turn: 0.22, elev: 0.3, view: [9.4, 5.4], look: [0, 0, 0], px: 170 }),
  'x0Sheath2': one(p => { const a = P.oneNeuron(p, { y: 1.45 }), b = P.oneNeuron(p, { y: -1.45, skip: [2], ragged: [1, 3] }); return { normal: a.myelin, damaged: b.damaged, a: a.soma, b: b.soma }; }, { turn: 0, elev: 0.08, view: [9.4, 7], look: [0, 0, 0], px: 160 }),
  'c2Chain': one(p => chainShot(p, 0), { turn: 0, elev: 0.08, view: [15.8, 6.2], look: [0.1, 0.1, 0], px: 150 }),
  'e2Neuron': one(p => chainShot(p, 1), { turn: 0, elev: 0.06, view: [15.8, 6.2], look: [0.1, 0.1, 0], px: 150 }),
  'x2Neuron': one(p => chainShot(p, 2), { turn: 0.08, elev: 0.1, view: [10.4, 8], look: [0, 0, 0], px: 160 }),
  'n2ThreeMotor': one(p => { P.soma(p, -2.3, 0, 0, { r: 0.48, angles: [70, 120, 170, 215, 265], len: 0.82, sd: 21 }); const a = P.axon(p, [[-1.9, 0, 0], [-0.8, -0.14, 0], [0.4, 0.06, 0], [1.2, 0.02, 0.45]], { r: 0.085, mr: 0.2 }); P.muscle(p, 2.55, -0.05, -0.2, { len: 1.25, r: 0.75 }); P.terminals(p, [1.2, 0.02, 0.45], [1, -0.04], { n: 4, len: 0.85, spread: 1.3, sd: 31 }); return { neuron: a.nodes[1], muscle: [3.0, -0.75, 0.3], soma: [-2.3, 0, 0.4] }; }, { turn: -0.08, elev: 0.12, view: [9.2, 4.4], look: [0.4, 0, 0], px: 170 }),
  'n2ThreeSensory': one(p => { P.skinPatch(p, -2.9, -0.4, -0.05, { w: 1.6, h: 1.6, rot: -Math.PI / 2 }); const s = P.sensory(p, [-2.45, -0.35, 0.15], [0.1, -0.35, 0.15], [2.6, -0.35, 0.15], { stalk: [0, 1.05], term: 4 }); return { neuron: s.node[1] || s.soma, skin: [-3.2, -1.0, 0.2], soma: s.soma }; }, { turn: 0.06, elev: 0.1, view: [9.2, 4.4], look: [0, 0.1, 0], px: 170 }),
  'n2ThreeInter': one(p => { P.cord(p, 0, 0, 0, 1.12); P.soma(p, -0.42, 0.1, 0.12, { r: 0.3, angles: [95, 140, 185, 230, 278], len: 0.46, sd: 41, lo: 0.13 }); P.axon(p, [[-0.18, 0.08, 0.12], [0.25, -0.06, 0.12], [0.55, -0.22, 0.12]], { myelin: false, r: 0.06 }); P.terminals(p, [0.55, -0.22, 0.12], [0.8, -0.6], { n: 4, len: 0.45, sd: 43 }); return { neuron: [0.2, -0.06, 0.2], cord: [1.7, 1.1, 0] }; }, { turn: 0, elev: 0.06, view: [6, 4.6], look: [0, 0, 0], px: 180 }),
  'c2Brain': one(p => P.brain(p), { turn: -0.1, elev: 0.06, view: [8.6, 8.8], look: [0, -0.3, 0], px: 160 }),
  'n2Brain': one(p => P.brain(p, { head: false }), { turn: 0.12, elev: 0.1, view: [8.6, 8.8], look: [0.1, -0.7, 0], px: 160 }),
  'c2System': one(p => P.nervous(p), { turn: 0, elev: 0.04, view: [5.6, 11], look: [0, 5.05, 0], px: 150 }),
  'c3Gland': one(p => P.glands(p), { turn: 0, elev: 0.04, view: [5.6, 7], look: [0, 7.05, 0], px: 200 }),
  'n3Gland': one(p => P.glands(p, { lo: [-2.3, 4.2, -0.8] }), { turn: 0.38, elev: 0.08, view: [5.8, 6.6], look: [0, 7.25, 0], px: 170 }),
  'n3Gland2': one(p => P.glands(p, { lo: [-2.3, 1.9, -0.8], stomach: true }), { turn: -0.22, elev: 0.04, view: [5.8, 8.8], look: [0, 6.1, 0], px: 170 }),
  'x0Gland': one(p => P.glands(p, { lo: [-2.3, 3.6, -0.8], brain: false, stomach: false }), { turn: 0.16, elev: 0.04, view: [5.6, 7], look: [0, 7.05, 0], px: 180 }),
  'i4Pupil': one(p => P.pupilScene(p), { turn: 0, elev: 0.08, view: [4.4, 3.08], look: [0.05, 1.82, 0], px: 290, bleed: true }),
  'i2Ruler': one(p => P.rulerScene(p), { turn: 0.04, elev: 0.14, view: [7.4, 2.75], look: [-0.05, 1.66, 0], px: 230, bleed: true }),
  'kneeTap': one(p => P.kneeTap(p), { turn: 0.06, elev: 0.14, view: [5.1, 3.8], look: [0.35, 1.85, 0], px: 230, bleed: true }),
  'x6Spin': one(p => P.spinScene(p), { turn: 0, elev: 0.18, view: [4.8, 3.2], look: [0, 1.6, 0], px: 250, bleed: true }),
  'x6Canals': one(p => P.canals(p), { turn: -0.2, elev: 0.22, view: [7.6, 7.2], look: [0, 0, 0], px: 130 }),
  'steamInsulin': one(p => P.insulinLab(p), { turn: 0, elev: 0.17, view: [8.6, 3.58], look: [0, 1.6, 0], px: 200, bleed: true }),
  'open': one(p => P.batter(p), { turn: 0, elev: 0.13, view: [4.9, 4.6], look: [-0.05, 1.82, 0], px: 320, bleed: true }),
};
