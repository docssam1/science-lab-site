// 5-1 4단원 「우리 몸의 구조와 기능」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as B from './parts-s51-u04.js';
import { child } from './parts-land.js';
const { grp, box, cyl, lathe, torus, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 220, view: [8, 7], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const front = (build, o = {}) => one(build, { elev: 0, turn: 0, px: 110, view: [5.2, 11], look: [0, 5.05, 0], ground: 0, ...o });
const close = (build, w, h, cy, o = {}) => one(build, { elev: 0, turn: 0, px: 320, view: [w, h], look: [o.cx || 0, cy, 0], ground: 0, ...o });
const faint = p => B.body(p, { base: 0.07, rim: 0.55 });

export const SCENES = {
  // ── 온몸
  'skeleton': front(p => { B.skeleton(p); B.body(p, { base: 0.04, rim: 0.34 }); return { skull: [0.35, 9.45, 0.4], jaw: [0.2, 8.55, 0.4], clav: [0.6, 7.77, 0.3], ribs: [-0.75, 6.9, 0.3], sternum: [0, 7.1, 0.5], spine: [0, 5.55, 0], pelvis: [-0.6, 5.1, 0], humerus: [1.32, 6.75, 0], forearm: [1.72, 5.1, 0], hand: [1.9, 4.0, 0], femur: [-0.58, 3.5, 0], knee: [0.54, 2.4, 0.3], tibia: [-0.56, 1.3, 0], foot: [0.62, 0.15, 0.5] }; }),
  'digest': front(p => { B.digestive(p); B.body(p, { base: 0.07, rim: 0.55, arms: false, lo: [-1.6, 3.9, -0.8], hi: [1.6, 10.05, 0.8] }); return { mouth: [0, 8.73, 0.6], eso: [0, 7.5, 0], liver: [-0.62, 6.2, 0.4], gall: [-0.22, 5.86, 0.55], stomach: [0.55, 6.1, 0.4], panc: [0.55, 5.8, 0.2], small: [0.15, 5.05, 0.4], large: [-0.7, 5.15, 0.3], anus: [0, 4.24, 0] }; }, { px: 180, view: [4.4, 6.6], look: [0, 6.95, 0] }),
  'resp': front(p => { B.airway(p); B.lungs(p, { see: true }); B.body(p, { base: 0.07, rim: 0.55, arms: false, lo: [-1.6, 5.4, -0.8], hi: [1.6, 10.05, 0.8] }); return { nose: [0, 9.0, 0.6], trachea: [0, 7.9, 0.1], bronchus: [-0.2, 7.0, 0.1], lungR: [-0.75, 6.65, 0.3], lungL: [0.75, 6.9, 0.3] }; }, { px: 210, view: [4.4, 5.4], look: [0, 7.7, 0] }),
  'circ': front(p => { B.vessels(p); B.heart(p); faint(p); return { heart: [0.2, 6.6, 0.5], vessel: [-1.4, 6.3, 0], leg: [0.55, 2.9, 0], neck: [-0.15, 8.0, 0] }; }),
  'excrete': front(p => { B.urinary(p); B.body(p, { base: 0.07, rim: 0.55, arms: false, lo: [-1.6, 3.9, -0.8], hi: [1.6, 7.0, 0.8] }); return { kidney: [-0.55, 5.75, 0.1], ureter: [0.25, 5.15, 0.1], bladder: [0.1, 4.55, 0.4] }; }, { px: 190, view: [4.4, 4.0], look: [0, 5.35, 0] }),
  'all': front(p => { B.vessels(p); B.lungs(p); B.airway(p, { tree: false }); B.heart(p); B.digestive(p); B.body(p, { base: 0.07, rim: 0.55, lo: [-2.3, 3.6, -0.8] }); return {}; }, { px: 130, view: [5, 7.4], look: [0, 6.85, 0], bleed: true }),
  'opener': { bleed: true, elev: 0, turn: 0, px: 130, view: [12, 9.6], look: [0, 5.6, 0], ground: 0, build: p => { p.parent.background = new THREE.Color(0xe9eee2); const a = grp(p, -3.7, 0, 0); B.skeleton(a); B.body(a, { base: 0.08, rim: 0.6 }); const b = grp(p, 0, 0, 0); B.vessels(b); B.lungs(b); B.airway(b, { tree: false }); B.heart(b); B.digestive(b); B.body(b, { base: 0.08, rim: 0.6 }); const c = grp(p, 3.7, 0, 0); B.vessels(c); B.heart(c); B.urinary(c); B.body(c, { base: 0.08, rim: 0.6 }); return {}; } },
  // ── 뼈 하나씩
  'b-skull': close(p => { B.skull(p, 9.22, 0.014); }, 1.9, 2.0, 9.15, { turn: 0.35 }),
  'b-ribs': close(p => { B.ribs(p); B.spine(p); }, 3.2, 4.8, 6.7, { turn: 0.25, elev: 0.1 }),
  'b-spine': close(p => { B.spine(p, { curve: true }); }, 2.4, 4.6, 6.6, { turn: H, px: 220 }),
  'b-arm': close(p => { B.armBones(p, 1); }, 1.8, 4.4, 5.5, { cx: 1.6, px: 220 }),
  'b-leg': close(p => { B.legBones(p, 1); }, 1.6, 5.4, 2.4, { cx: 0.55, turn: -0.3, px: 200 }),
  // ── 소화 기관 하나씩
  'o-mouth': close(p => { const g = grp(p); const gum = B.flesh(0xd9646a); for (const [y, up] of [[0.55, 1], [-0.55, -1]]) { B.pipe(g, [[-1, y, -0.3], [-0.85, y, 0.5], [0, y, 0.95], [0.85, y, 0.5], [1, y, -0.3]], 0.19, gum, { m: 20 }); for (let i = -6; i <= 6; i++) { const a = i * 0.215, mol = Math.abs(i) > 3; const t = box(g, mol ? 0.22 : 0.17, mol ? 0.24 : 0.34, mol ? 0.25 : 0.12, B.flesh(0xfcf8ec), 1.0 * sin(a), y - up * 0.22, -0.3 + 1.25 * cos(a), 0.05); t.rotation.y = a; } } mesh(g, new THREE.SphereGeometry(1, 48, 32), B.flesh(0xe88c88), 0, -0.42, 0.0).scale.set(0.62, 0.17, 0.75); return { teeth: [0.3, 0.38, 0.95], tongue: [0, -0.3, 0.6] }; }, 2.8, 2.2, 0, { elev: 0.22, turn: -0.2 }),
  'o-eso': close(p => { B.esophagus(p); B.stomach(p, 0xd8c2b4); }, 2.2, 3.2, 7.2, { cx: 0.15, px: 260 }),
  'o-stomach': close(p => { B.stomach(p, B.DC.stomach, 0.012); B.pipe(p, [[0.1, 6.65, 0.05], [0.16, 6.38, 0.12]], 0.075, B.flesh(B.DC.food)); B.pipe(p, [[-0.04, 5.84, 0.3], [-0.2, 5.83, 0.24], [-0.27, 5.66, 0.2]], 0.065, B.flesh(B.DC.small)); }, 1.5, 1.4, 6.1, { cx: 0.2 }),
  'o-small': close(p => { B.smallInt(p); }, 1.45, 1.1, 5.05, {}),
  'o-large': close(p => { B.largeInt(p); }, 1.8, 1.8, 4.95, {}),
  'o-helpers': close(p => { B.liver(p, B.DC.liver, 0.014); B.gall(p); B.pancreas(p, 0.011); B.duodenum(p); return { liver: [-0.6, 6.25, 0.45], gall: [-0.22, 5.86, 0.55], panc: [0.45, 5.76, 0.2], duo: [-0.28, 5.55, 0.2] }; }, 2.0, 1.5, 5.95, { cx: -0.1 }),
  // ── 호흡
  'breath-in': close(p => { B.spine(p); B.ribs(p, { spread: 1.12, lift: 0.12 }); B.airway(p, { nose: false, tree: false }); B.lungs(p, { k: 1.09 }); B.diaphragm(p, -0.3); return { rib: [-0.98, 7.0, 0.2], lung: [0.55, 6.9, 0.45], dia: [-0.45, 6.14, 0.2] }; }, 3.2, 4.8, 6.7, { px: 240 }),
  'breath-out': close(p => { B.spine(p); B.ribs(p, { spread: 0.9, lift: -0.04 }); B.airway(p, { nose: false, tree: false }); B.lungs(p, { k: 0.82 }); B.diaphragm(p, 0.1); return { rib: [-0.84, 6.95, 0.2], lung: [0.52, 6.95, 0.45], dia: [-0.45, 6.42, 0.2] }; }, 3.2, 4.8, 6.7, { px: 240 }),
  // ── 순환·배설
  'o-heart': close(p => { B.heart(p, { s: 0.011 }); return { heart: [0.2, 6.55, 0.5], red: [0.08, 7.18, 0.2], blue: [-0.15, 7.2, 0.12] }; }, 1.6, 1.8, 6.9, { cx: 0.08, px: 400 }),
  'o-kidney': close(p => { B.kidney(p, -1, 5.75, 0.7, 0, 2.3); B.kidney(p, 1, 5.75, 0.7, 0, 2.3); B.pipe(p, [[0.08, 6.7, -0.05], [0.08, 4.7, -0.05]], 0.09, B.flesh(B.RED)); B.pipe(p, [[-0.12, 6.7, 0], [-0.12, 4.7, 0]], 0.1, B.flesh(B.BLUE)); for (const s of [-1, 1]) { B.pipe(p, [[0.08, 5.85, 0], [s * 0.4, 5.82, 0.05]], 0.06, B.flesh(B.RED)); B.pipe(p, [[-0.12, 5.68, 0.06], [s * 0.4, 5.72, 0.1]], 0.07, B.flesh(B.BLUE)); B.pipe(p, [[s * 0.38, 5.6, 0.05], [s * 0.28, 5.2, 0.1], [s * 0.3, 4.6, 0.1]], 0.055, B.flesh(0xe4b45a)); } return { kidney: [-0.95, 5.9, 0.35], vessel: [0.3, 5.83, 0.1], ureter: [0.29, 4.9, 0.15] }; }, 2.8, 2.4, 5.65, {}),
  // ── 팔의 뼈와 근육 (옆에서 본 모습, 손이 오른쪽)
  'arm-straight': close(p => B.armSide(p, false), 5, 7.4, 1.5, { cx: 0.7, px: 200 }),
  'arm-bent': close(p => B.armSide(p, true), 5, 7.4, 1.5, { cx: 0.7, px: 200 }),
  'model-flat': one(p => B.armModel(p, false), { elev: 0.5, turn: 0, view: [8.4, 6], look: [0.3, 0.2, 0], ground: 0.18, px: 180 }),
  'model-blown': one(p => B.armModel(p, true), { elev: 0.5, turn: 0, view: [8.4, 6], look: [0.3, 0.2, 0], ground: 0.18, px: 180 }),
  // ── 펌프
  'pump': one(p => B.pumpRig(p), { elev: 0.38, turn: -0.12, view: [8.6, 5], look: [0, 1.1, 0] }),
  // ── 운동
  'ex-rest': one(p => { box(p, 1.9, 0.16, 0.8, matte(0xc9965c), 0, 0.82, -0.12, 0.05); for (const x of [-0.8, 0.8]) box(p, 0.14, 0.8, 0.66, matte(0xa8763f), x, 0.4, -0.12, 0.04); child(grp(p), 0, 0, { hip: [0, 1.02, -0.05], chest: [0, 1.7, -0.02], head: [0, 2.3, 0.02], hands: [[-0.3, 1.1, 0.45], [0.3, 1.1, 0.45]], knees: [[-0.24, 1.0, 0.6], [0.24, 1.0, 0.6]], feet: [[-0.24, 0.08, 0.68], [0.24, 0.08, 0.68]], shirt: 0x2f6b4a }); return {}; }, { elev: 0.16, turn: -0.42, view: [4, 4], look: [0, 1.4, 0] }),
  'ex-run': one(p => { child(p, 0, 0, { turn: H * 0.78, shirt: 0xdd6a3a, hip: [0, 1.15, 0], chest: [0, 1.8, 0.14], head: [0, 2.38, 0.24], hands: [[-0.46, 2.0, -0.42], [0.46, 1.72, 0.66]], elbows: [[-0.5, 1.55, -0.28], [0.5, 1.45, 0.24]], knees: [[-0.22, 0.7, 0.62], [0.22, 0.8, -0.42]], feet: [[-0.22, 0.12, 0.86], [0.22, 0.6, -1.0]] }); return {}; }, { elev: 0.14, turn: 0, view: [4.4, 4], look: [0, 1.45, 0] }),
  'ex-rope': one(p => { const g = grp(p, 0, 0.3, 0); child(g, 0, 0, { shirt: 0x3a8f8a, hands: [[-0.82, 1.3, 0.2], [0.82, 1.3, 0.2]], elbows: [[-0.55, 1.35, 0.02], [0.55, 1.35, 0.02]], knees: [[-0.2, 0.55, 0.14], [0.2, 0.55, 0.14]], feet: [[-0.18, 0.1, -0.08], [0.18, 0.1, -0.08]] }); B.pipe(p, [[-0.82, 1.6, 0.2], [-1.35, 2.7, 0.2], [-0.8, 3.55, 0.2], [0, 3.8, 0.2], [0.8, 3.55, 0.2], [1.35, 2.7, 0.2], [0.82, 1.6, 0.2]], 0.03, paint(0xc7382f)); for (const s of [-1, 1]) cyl(p, 0.07, 0.07, 0.34, paint(0x2a3646), s * 0.82, 1.6, 0.2); return {}; }, { elev: 0.14, turn: -0.15, view: [4.4, 5], look: [0, 2, 0] }),
  'pulse': one(p => B.pulseHands(p), { elev: 0.95, turn: 0, view: [7, 5.6], look: [0, 0.2, -0.3], ground: 0.18, bleed: true }),
  'thermo': one(p => B.thermometer(p), { elev: 0.9, turn: 0, view: [5, 3.4], look: [0, 0.2, 0] }),
  // ── 건강한 생활
  'h-wash': one(p => B.washHands(p), { elev: 0.5, turn: -0.2, view: [7.6, 6], look: [0, 1.1, 0] }),
  'h-veg': one(p => B.vegPlate(p), { elev: 0.75, turn: 0, view: [5.4, 4.4], look: [0, 0.3, 0] }),
  'h-water': one(p => { const g = P.cup(p, 0, 0, 0, { r: 0.8, h: 2.1 }); cyl(g, 0.73, 0.62, 1.4, glass(0x8fcfe8, 0.6), 0, 0.8, 0).renderOrder = 2; return {}; }, { elev: 0.32, turn: 0, view: [3.6, 3.6], look: [0, 1.05, 0] }),
  // ── 숨 쉬는 폐 모형
  'make1': one(p => { const g = grp(p, -0.7, 0, 0); B.petBottle(g, { y: 0 }); P.scissors(grp(p, 1.7, 0, 0.6), 0.22); return {}; }, { elev: 0.42, turn: -0.2, view: [7.6, 6.4], look: [0.2, 1.4, 0] }),
  'make2': one(p => { B.strawBalloons(p, 0, 0.55, { flat: true }); return {}; }, { elev: 0.2, turn: 0, view: [4.6, 5.4], look: [0, 2.3, 0], ground: 0 }),
  'make3': one(p => B.lungModel(p, { film: false }), { elev: 0.14, turn: 0, view: [5, 6.4], look: [0, 2.3, 0], ground: 0 }),
  'make4': one(p => B.lungModel(p, { pull: true, hand: true }), { elev: 0.1, turn: 0, view: [6, 9], look: [0, 1.8, 0], ground: 0 }),
  // ── 융합 읽기
  'vesalius': one(p => B.oldDesk(p), { elev: 0.62, turn: -0.12, view: [10.6, 8], look: [0, 1.0, 0], ground: 0.22, px: 190 }),
  'harvey': one(p => B.veinArm(p), { elev: 0.55, turn: 0, view: [8.4, 4.6], look: [0, 0.6, 0], ground: 0.2 }),
};
