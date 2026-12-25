// 3-2 3단원 「소리의 성질」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import * as V from './parts-s32-u03.js';
import { ball, seed, pool, dish } from './parts-water.js';
import { chair, windowFrame } from './parts-s32-u01.js';
import { car } from './parts-s42-u04.js';
import { tank, paperCup } from './parts-s51-u01.js';
import { vacBox } from './parts-gas.js';
import { hand } from './parts-s51-u04.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } = P;
const { tree, house, child, N } = A;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.34, turn: -0.3, px: 200, view: [10, 8], look: [0, 1.4, 0], ground: 0.22, ...o, build });
const flat = (build, o = {}) => one(build, { elev: 0.12, turn: 0, ...o });
const RED = 0xc8453a, GRN = 0x2f6b4a, YEL = 0xd9a441, PUR = 0x8c4a63, TEAL = 0x3f9a96;
const slab = (p, w, d, c = 0xecdfc4, x = 0, z = 0) => box(p, w, 0.16, d, matte(c), x, -0.08, z, 0.04);
const table = (p, x, z, w, d, h = 1.35, c = 0xd3a066) => { const g = grp(p, x, 0, z); box(g, w, 0.16, d, matte(c), 0, h - 0.08, 0, 0.05); for (const a of [-1, 1]) for (const b of [-1, 1]) box(g, 0.16, h - 0.16, 0.16, matte(0xb98553), a * (w / 2 - 0.2), (h - 0.16) / 2, b * (d / 2 - 0.2), 0.04); return h; };

// 작은북(종잇조각)과 북채
const drumScene = (bits, a, lift) => flat(p => { const y = 0.02; V.drum(p, 0, y, 0, { r: 1.5, h: 1.05, bits }); V.stick(p, 0.95, 1.2 + lift, 0.3, { a, len: 2.0, turn: -0.25 }); return { bits: [-0.45, 1.15 + (bits || 0), 0.4], head: [-1.0, 1.1, 0.5], stick: [2.0, 1.2 + lift + sin(a) * 1.2, 0.3], body: [-1.45, 0.5, 0.6] }; }, { elev: 0.3, turn: 0, view: [8, 7.6], look: [0.2, 2.1, 0], px: 170, ground: 0 });
// 소리굽쇠와 물그릇
const forkWater = shake => flat(p => { dish(p, 0, 0, 2.0); pool(p, 1.9, 0.05, 0.3); if (shake) { V.splash(p, 0, 0.3, 0.2, 1.7); for (const r of [0.6, 1.0, 1.45]) V.ripple(p, 0, 0.32, 0.2, r); } V.fork(p, 2.55, 1.75, 0.2, { rz: 2.04, s: 0.95, shake }); const hg = grp(p, 2.75, 1.68, 0.3); hg.scale.setScalar(0.62); hand(hg, [0.55, 0.35, 0], [0, PI, -0.45], { curl: 0.9 }); return { water: [-1.5, 0.32, 0.6], splash: [-0.6, 1.0, 0.3], fork: [1.25, 1.2, 0.2], handle: [2.4, 1.7, 0.2] }; }, { elev: 0.34, view: [10, 6], look: [1.0, 1.1, 0], px: 180 });
// 스피커와 좁쌀
const spk = jump => flat(p => { V.speaker(p, 0, 0, 0, { jump }); return { seed: [0.35, 0.88 + jump * 0.6, 0.3], cone: [-0.8, 0.77, 0.6], body: [1.5, 0.35, 1.4] }; }, { elev: 0.5, turn: -0.35, view: [6, 5], look: [0, 0.8, 0], px: 180 });
// 트라이앵글
const tri = hold => flat(p => { V.triangle(p, 0, 3.0, 0, { s: 1.55, shake: !hold }); if (hold) child(p, -2.5, -0.1, { turn: 0.5, shirt: TEAL, hands: [[-0.4, 1.0, 0.1], [1.45, 1.55, 0.3]], elbows: [[-0.5, 1.3, 0], [0.9, 1.35, 0.15]] }); V.beater(p, 1.1, 0.6, 0.35, 0.55, 1.6); return { tri: [0.7, 1.9, 0], bottom: [0.3, 0.5, 0], beater: [1.9, 1.1, 0.35], hand: [-1.0, 1.55, 0.2] }; }, { view: [8, 6], look: [-0.5, 1.9, 0], px: 180 });
// 책상 끝 자
const rul = (len, shake = true, amp) => flat(p => { const at = V.rulerDesk(p, { len, shake, amp }); return { ...at, mid: [len * 0.55, 1.96, 0.8] }; }, { elev: 0.24, turn: -0.04, view: [9, 5.6], look: [0.4, 1.5, 0], px: 170, ground: 0 });

// 가까이 선 두 아이의 실 전화기: 팽팽 / 느슨 / 가운데를 잡음
function phoneScene(p, mode) {
  slab(p, 7.2, 2.6); const m = matte(0x4a3a24), h = [[-0.14, 1.95, 0.72], [0.14, 1.95, 0.72]], cx = 1.2;
  child(p, -2.65, 0, { turn: H, shirt: RED, hands: h }); child(p, 2.65, 0, { turn: -H, shirt: GRN, hands: h });
  V.phoneCup(p, -cx, 2.02, 0, 1, 0.55); V.phoneCup(p, cx, 2.02, 0, -1, 0.55);
  if (mode === 'loose') tube(p, [[-cx, 2.02, 0], [-0.75, 1.0, 0.1], [0, 0.55, 0.2], [0.75, 1.0, 0.1], [cx, 2.02, 0]], 0.035, m, { n: 80 });
  else line(p, [-cx, 2.02, 0], [cx, 2.02, 0], m, 0.035);
  if (mode === 'pinch') child(p, 0, -0.85, { turn: 0, shirt: PUR, hands: [[-0.5, 1.0, 0.1], [0.04, 2.02, 0.84]], elbows: [[-0.55, 1.35, 0], [0.55, 1.6, 0.5]] });
}
const phoneView = { elev: 0.16, turn: 0, view: [8, 4.2], look: [0, 1.55, 0], px: 180 };

export const SCENES = {
  // 단원 열기: 교실에서 여러 가지 소리 내기
  'opener': one(p => {
    slab(p, 8.6, 6.4, 0xdcb982); N(10, i => box(p, 8.6, 0.006, 0.025, matte(0xb48a55), 0, 0.005, -3.0 + i * 0.66, 0.002));
    box(p, 8.6, 5.3, 0.2, matte(0xf1e8d6), 0, 2.65, -3.3, 0.02);
    box(p, 7.2, 2.9, 0.08, matte(0xb98553), 0, 3.45, -3.18, 0.04); box(p, 6.9, 2.6, 0.06, matte(0x3f6b52), 0, 3.45, -3.13, 0.02); box(p, 6.9, 0.12, 0.22, matte(0xa9713c), 0, 2.02, -3.08, 0.02);
    const chalk = matte(0xf2efe4); for (const [x, y] of [[-2.6, 3.7], [-1.3, 4.1], [0.1, 3.6], [1.5, 4.15], [2.6, 3.65]]) { ball(p, x, y, -3.08, 0.17, 0.13, 0.03, chalk); line(p, [x + 0.15, y, -3.08], [x + 0.15, y + 0.6, -3.08], chalk, 0.025); line(p, [x + 0.15, y + 0.6, -3.08], [x + 0.42, y + 0.42, -3.08], chalk, 0.025); }
    const h = table(p, 0, -0.9, 5.6, 2.0, 1.3);
    V.xylophone(p, -0.95, h, -0.9, { n: 8 }); V.drum(p, 1.95, h, -0.9, { r: 0.75, h: 0.65, bits: 0.2 });
    child(p, 3.35, 0.2, { turn: -0.7, shirt: RED, hands: [[-0.45, 1.75, 0.85], [0.45, 1.65, 0.8]] }); V.stick(p, 2.2, 2.1, -0.75, { a: -0.05, len: 0.95 });
    child(p, -2.7, 1.5, { turn: 0.45, shirt: YEL, hands: [[-0.3, 1.4, 0.75], [0.35, 1.4, 0.75]] }); const pp = grp(p, -2.3, -0.15, 2.15); pp.rotation.y = 0.4; pp.scale.setScalar(0.55); V.panpipe(pp, 0, 0, 0, {});
    child(p, 0.6, 1.8, { turn: -0.2, shirt: GRN, hands: [[-0.5, 1.9, 0.5], [0.55, 1.55, 0.6]] }); V.triangle(p, 0.05, 1.85, 2.4, { s: 0.6 }); V.beater(p, 1.2, 1.5, 2.45, 2.75, 0.65);
    return {};
  }, { elev: 0.34, turn: 0, view: [11, 9.4], look: [0, 2.0, -0.3], px: 160, ground: 0 }),
  // ── 떨림
  'neck': flat(p => { child(p, 0, 0, { turn: 0.25, shirt: TEAL, hands: [[-0.55, 1.0, 0.1], [0.06, 1.86, 0.46]], elbows: [[-0.6, 1.35, 0], [0.62, 1.52, 0.4]] }); for (let i = 0; i < 3; i++) { const t = torus(p, 0.16 + i * 0.15, 0.018, matte(0x2f7a56), 0.68, 2.1, 0.42); t.userData.noShadow = true; t.geometry.dispose(); t.geometry = new THREE.TorusGeometry(0.16 + i * 0.16, 0.022, 8, 30, 1.5); t.rotation.z = -0.75; } return { neck: [0.1, 1.86, 0.45], mouth: [0.12, 2.02, 0.45] }; }, { view: [4.4, 4.2], look: [0.1, 1.55, 0], px: 210 }),
  'drum-paper': drumScene(0, 0.62, 0.5),
  'drum-soft': drumScene(0.06, 0.42, 0.14),
  'drum-hard': drumScene(1.75, 0.42, 0.14),
  'fork-water': forkWater(true),
  'fork-still': forkWater(false),
  'speaker-off': spk(0),
  'speaker-on': spk(0.75),
  'tri-ring': tri(false),
  'tri-hold': tri(true),
  'rubber': flat(p => { V.bandBox(p, 0, 0, 0, { shake: 2 }); return { band: [0.3, 1.06, 0.4], hole: [-0.6, 0.98, -0.3], box: [1.8, 0.3, 1.15] }; }, { elev: 0.5, turn: -0.32, view: [6.4, 4.4], look: [0, 0.7, 0], px: 190 }),
  // ── 높낮이
  'ruler-long': rul(3.6),
  'ruler-mid': rul(2.2),
  'ruler-short': rul(0.9),
  'xylo': flat(p => { const at = V.xylophone(p, 0, 0, 0, {}); V.mallet(p, 1.2, 1.05, 0.2, { a: 0.55, len: 1.5 }); return { long: at.b0, short: at.b7, b2: at.b2, b5: at.b5 }; }, { elev: 0.72, turn: 0, view: [6.4, 4.2], look: [0, 0.6, 0], px: 190 }),
  'pipes': flat(p => { const at = V.panpipe(p, 0, 0, 0, {}); return { long: at.p0, short: at.p6 }; }, { elev: 0.14, view: [5.6, 5.6], look: [0, 1.9, 0], px: 200 }),
  // ── 공기
  'talk': flat(p => { slab(p, 7.6, 2.6); child(p, -2.4, 0, { turn: H - 0.15, shirt: RED, hands: [[-0.5, 1.2, 0.35], [0.4, 1.8, 0.6]] }); child(p, 2.4, 0, { turn: -H + 0.15, shirt: GRN, hands: [[-0.5, 1.0, 0.1], [0.5, 1.0, 0.1]] }); for (let i = 0; i < 4; i++) { const t = P.torus(p, 1, 0.02, matte(0x2f7a56), -1.55 + i * 0.6, 2.1, 0); t.geometry.dispose(); t.geometry = new THREE.TorusGeometry(0.24 + i * 0.13, 0.025, 8, 36, 1.6); t.rotation.z = -0.8; t.userData.noShadow = true; } return { mouth: [-1.95, 2.0, 0.2], ear: [2.05, 2.2, 0.3], air: [0, 2.3, 0] }; }, { view: [8.6, 4.4], look: [0, 1.55, 0], px: 170 }),
  'vac-full': flat(p => { vacBox(p, 0, 0, 0, { pump: true }); const g = grp(p, 0, 0.05, 0); box(g, 1.0, 0.75, 0.6, paint(0xd9732e), 0, 0.4, 0, 0.14); cyl(g, 0.24, 0.24, 0.08, matte(0x3a3732), 0, 0.42, 0.33).rotation.x = H; for (let i = 0; i < 3; i++) { const t = torus(g, 1, 0.02, matte(0x2f7a56), 0.5, 0.5, 0.2); t.geometry.dispose(); t.geometry = new THREE.TorusGeometry(0.18 + i * 0.13, 0.022, 8, 30, 1.5); t.rotation.z = -0.75; t.userData.noShadow = true; } return { buzzer: [-0.3, 0.6, 0.35], pump: [0.3, 3.6, 0.2], box: [-1.15, 1.6, 0.4] }; }, { elev: 0.22, view: [5, 6], look: [0, 2.3, 0], px: 180 }),
  // ── 고체, 액체
  'desk-ear': flat(p => { slab(p, 8.4, 3.4); const h = table(p, 0, 0, 5.2, 1.9, 1.75); chair(p, -3.35, 0, 0.72, H); const k = child(p, -3.3, 0, { turn: H, shirt: YEL, hip: [0, 1.35, -0.05], chest: [0, 1.85, 0.5], head: [0, 2.17, 1.32], hands: [[-0.45, 1.85, 1.2], [0.45, 1.3, 0.4]], knees: [[-0.22, 1.35, 0.6], [0.22, 1.35, 0.6]], feet: [[-0.22, 0.1, 0.65], [0.22, 0.1, 0.65]] }); const hd = k.children.find(c => c.isGroup && Math.abs(c.position.y - 2.17) < 0.01); hd.rotation.z = -1.3; child(p, 3.5, 0, { turn: -H, shirt: GRN, hands: [[-0.45, 1.1, 0.2], [0.35, 1.85, 1.15]] }); for (const r of [0.14, 0.28]) { const t = torus(p, r, 0.016, matte(0x8a5a35), 2.35, 1.77, -0.3); t.rotation.x = H; } return { ear: [-1.95, 2.0, 0.2], tap: [2.35, 1.8, -0.3], desk: [0.4, 1.76, 0.5] }; }, { elev: 0.24, turn: -0.1, view: [10.4, 4.8], look: [0, 1.6, 0], px: 150 }),
  'tank': flat(p => { tank(p, 5.4, 2.7, 2.6); box(p, 5.3, 2.1, 2.5, glass(0x58b6dc, 0.26), 0, 1.07, 0, 0.02).userData.noShadow = true; box(p, 5.3, 0.02, 2.5, glass(0xa6ddf3, 0.55), 0, 2.13, 0, 0.005).userData.noShadow = true; const g = grp(p, -1.5, 0.75, 0); cyl(g, 0.55, 0.55, 0.45, paint(0xd9732e), 0, 0, 0).rotation.z = H; cyl(g, 0.4, 0.4, 0.05, matte(0x2b2e33), 0.25, 0, 0).rotation.z = H; box(g, 0.4, 0.3, 0.8, matte(0x3a3732), 0, -0.6, 0, 0.05); tube(g, [[-0.25, 0.1, 0], [-0.7, 1.2, 0], [-1.0, 2.1, 0], [-1.75, 2.05, 0], [-2.0, 0.2, 0], [-2.2, -0.68, 0.2]], 0.06, matte(0x2b2e33)); for (let i = 0; i < 4; i++) { const t = torus(g, 1, 0.02, matte(0x2f7a56), 0.3 + i * 0.3, 0, 0); t.geometry.dispose(); t.geometry = new THREE.TorusGeometry(0.3 + i * 0.16, 0.025, 8, 36, 1.5); t.rotation.z = -0.75; t.userData.noShadow = true; } child(p, 3.75, 0, { turn: -H, shirt: PUR, head: [0, 2.0, 0.45], chest: [0, 1.52, 0.2], hands: [[-0.45, 1.1, 0.35], [0.45, 1.1, 0.35]] }); return { speaker: [-1.6, 1.2, 0.3], water: [0.4, 1.6, 1.3], ear: [3.0, 2.0, 0.3], wall: [2.7, 1.0, 1.3] }; }, { elev: 0.2, turn: -0.12, view: [10.4, 5.2], look: [0.4, 1.4, 0], px: 150 }),
  'whale': flat(p => { V.whale(p, 0, 0, 0, { s: 1.3, tilt: 0.05 }); return { head: [2.6, 0.45, 0.4], fin: [-0.1, -1.6, 1.7], belly: [1.1, -0.55, 0.75], mouth: [2.95, -0.1, 0.2] }; }, { elev: 0.06, turn: -0.22, view: [9, 7], look: [0, -0.3, 0], px: 160, ground: 0 }),
  // ── 실 전화기
  'phone': flat(p => { slab(p, 10.4, 2.6); child(p, -4.0, 0, { turn: H, shirt: RED, hands: [[-0.14, 1.95, 0.72], [0.14, 1.95, 0.72]] }); child(p, 4.0, 0, { turn: -H, shirt: GRN, hands: [[-0.14, 1.95, 0.72], [0.14, 1.95, 0.72]] }); V.phoneCup(p, -2.55, 2.02, 0, 1, 0.55); V.phoneCup(p, 2.55, 2.02, 0, -1, 0.55); line(p, [-2.55, 2.02, 0], [2.55, 2.02, 0], matte(0x5c4a32), 0.022); return { cup: [-2.95, 2.3, 0.2], string: [0, 2.02, 0], mouth: [-3.3, 2.1, 0.3], ear: [3.3, 2.1, 0.3] }; }, { elev: 0.16, view: [11.4, 4.2], look: [0, 1.55, 0], px: 140 }),
  'ph-tight': one(p => { phoneScene(p, 'tight'); return {}; }, phoneView),
  'ph-loose': one(p => { phoneScene(p, 'loose'); return {}; }, phoneView),
  'ph-pinch': one(p => { phoneScene(p, 'pinch'); return {}; }, phoneView),
  'phone-wall': one(p => { slab(p, 9.6, 5.4); const wm = matte(0xd9cbb0); const c = grp(p, 0, 0, -0.55); c.rotation.y = PI / 4; box(c, 1.9, 3.2, 1.9, wm, 0, 1.6, 0, 0.02); child(p, -3.6, -0.7, { turn: H, shirt: RED, hands: [[-0.14, 1.95, 0.72], [0.14, 1.95, 0.72]] }); child(p, 3.6, -0.7, { turn: -H, shirt: GRN, hands: [[-0.14, 1.95, 0.72], [0.14, 1.95, 0.72]] }); V.phoneCup(p, -2.15, 2.02, -0.7, 1, 0.55); V.phoneCup(p, 2.15, 2.02, -0.7, -1, 0.55); const m = matte(0x4a3a24); line(p, [-2.15, 2.02, -0.7], [0, 2.02, 0.84], m, 0.03); line(p, [0, 2.02, 0.84], [2.15, 2.02, -0.7], m, 0.03); return { corner: [0, 2.02, 0.84], string: [-1.1, 2.02, 0.07], wall: [0.5, 2.9, 0.3] }; }, { elev: 0.72, turn: 0, view: [11, 7.4], look: [0, 1.3, -0.3], px: 140 }),
  'road-nowall': one(p => { slab(p, 10, 6.2, 0x9cc071); box(p, 10, 0.05, 2.4, matte(0x6b6e72), 0, 0.02, 1.6, 0.01); N(8, i => box(p, 0.55, 0.012, 0.09, matte(0xf6f2e6), -4.4 + i * 1.25, 0.052, 1.6, 0.004)); house(p, -2.3, 0, -1.6, 1.3); house(p, 1.9, 0, -1.7, 1.25, { roof: 0x2f6b4a, turn: -0.15 }); tree(p, -0.2, 0, -2.0, 1.2, 0); car(p, -2.4, 0, 2.0, 0.8, { color: 0x3d7a5c }); car(p, 2.2, 0, 1.3, 0.8, { color: 0xc8883a, turn: PI }); return {}; }, { elev: 0.55, turn: -0.3, view: [13, 8.4], look: [0, 0.9, 0], px: 130 }),
  'cups': flat(p => { paperCup(p, -2.0, 0.02, 0, 1.1); paperCup(p, -0.2, 0.02, -0.4, 1.1); const roll = grp(p, 1.6, 0, 0.1); cyl(roll, 0.42, 0.42, 0.9, matte(0xfaf6ea), 0, 0.5, 0); for (const v of [0.02, 0.98]) cyl(roll, 0.55, 0.55, 0.08, matte(0xd9a866), 0, v, 0); tube(p, [[1.9, 0.3, 0.45], [2.4, 0.04, 0.8], [3.1, 0.04, 0.5]], 0.02, matte(0xfaf6ea)); V.clipPin(p, 0.4, 0.05, 1.0, 1.2); V.clipPin(p, 1.3, 0.05, 1.3, 1.2); return { cup: [-2.0, 1.4, 0.8], string: [1.6, 1.0, 0.55], clip: [0.4, 0.05, 1.0] }; }, { elev: 0.5, turn: -0.2, view: [7.4, 4.4], look: [0.3, 0.8, 0], px: 180 }),
  // ── 소음
  'road-wall': one(p => { slab(p, 10, 6.2, 0x9cc071); box(p, 10, 0.05, 2.4, matte(0x6b6e72), 0, 0.02, 1.6, 0.01); N(8, i => box(p, 0.55, 0.012, 0.09, matte(0xf6f2e6), -4.4 + i * 1.25, 0.052, 1.6, 0.004)); V.soundWall(p, 0, -0.05, { n: 8, h: 1.7 }); house(p, -2.3, 0, -1.9, 1.3); house(p, 1.9, 0, -2.0, 1.25, { roof: 0x2f6b4a, turn: -0.15 }); tree(p, -0.2, 0, -2.2, 1.2, 0); car(p, -2.4, 0, 2.0, 0.8, { color: 0x3d7a5c }); car(p, 2.2, 0, 1.3, 0.8, { color: 0xc8883a, turn: PI }); return { wall: [0.6, 1.4, 0.05], car: [-2.4, 1.0, 2.4], house: [1.9, 1.1, -1.2] }; }, { elev: 0.55, turn: -0.3, view: [13, 8.4], look: [0, 0.9, 0], px: 130 }),
  'chair-cap': flat(p => { slab(p, 4.6, 3.2, 0xdcb982); chair(p, 0, 0, 1, -0.45); const c = Math.cos(-0.45), s = Math.sin(-0.45); for (const [x, z] of [[-0.75, 0.62], [0.75, 0.62], [-0.75, -0.72], [0.75, -0.72]]) { const g = grp(p, x * c + z * s, 0, -x * s + z * c); ball(g, 0, 0.21, 0, 0.23, 0.21, 0.23, matte(0xc8e04a, { roughness: 0.95 })); torus(g, 0.205, 0.014, matte(0xfdfdf5), 0, 0.23, 0).rotation.set(0.9, 0, 0.4); } return { cap: [-0.75 * c + 0.62 * s, 0.3, 0.75 * s + 0.62 * c], leg: [0.75 * c + 0.62 * s, 0.9, -0.75 * s + 0.62 * c] }; }, { elev: 0.3, view: [5, 4.6], look: [0, 1.5, 0], px: 190 }),
  'window-curtain': flat(p => { slab(p, 6.6, 2.4, 0xdcb982); box(p, 6.6, 4.4, 0.2, matte(0xf1e8d6), 0, 2.2, -1.0, 0.02); windowFrame(p, 0, -0.82, 1.35); line(p, [-2.9, 3.95, -0.45], [2.9, 3.95, -0.45], metal(0x6f7a84), 0.06); for (const sd of [-1, 1]) N(6, i => cyl(p, 0.17, 0.2, 3.75, matte(i % 2 ? 0x8c4a63 : 0x9c5872), sd * (2.55 - i * 0.29), 2.05, -0.42, 20)); return { curtain: [-1.9, 2.2, -0.2], window: [0, 2.0, -0.7] }; }, { view: [9.4, 6.4], look: [0, 2.1, 0], px: 140 }),
  'mat': flat(p => { slab(p, 6.4, 3.4, 0xdcb982); N(12, i => { const x = -1.8 + (i % 4) * 1.2, z = -1.0 + Math.floor(i / 4) * 1.0; box(p, 1.16, 0.2, 0.96, matte((i + Math.floor(i / 4)) % 2 ? 0x8fbf9f : 0xe9c46a), x, 0.1, z, 0.06); }); const k = grp(p, 0, 0.8, 0.2); child(k, 0, 0, { turn: 0.25, shirt: RED, hands: [[-0.95, 2.35, 0.1], [0.95, 2.35, 0.1]], knees: [[-0.45, 0.75, 0.35], [0.45, 0.75, 0.35]], feet: [[-0.4, 0.3, -0.2], [0.4, 0.3, -0.2]] }); return { mat: [1.8, 0.22, 1.2] }; }, { elev: 0.4, view: [8, 6], look: [0, 1.7, 0], px: 150 }),
  'box-open': flat(p => { box(p, 3.2, 0.14, 2.4, matte(0xcaa06a), 0, 0.07, 0, 0.02); for (const [w, d, x, z, h] of [[3.2, 0.12, 0, -1.14, 1.5], [0.12, 2.4, -1.54, 0, 1.5], [0.12, 2.4, 1.54, 0, 1.5], [3.2, 0.12, 0, 1.14, 0.45]]) box(p, w, h, d, matte(0xd6ad76), x, h / 2 + 0.1, z, 0.02); const g = grp(p, 0, 0.14, 0.1); ball(g, 0, 0.62, 0, 0.55, 0.55, 0.28, paint(0x2f6b4a)); cyl(g, 0.42, 0.42, 0.04, matte(0xfdfaf0), 0, 0.62, 0.29).rotation.x = H; line(g, [0, 0.62, 0.33], [0, 0.93, 0.33], matte(0x2a2a2a), 0.025); line(g, [0, 0.62, 0.33], [0.22, 0.62, 0.33], matte(0x2a2a2a), 0.03); for (const sd of [-1, 1]) { ball(g, sd * 0.36, 1.2, 0, 0.2, 0.2, 0.2, metal(0xd9a441)); line(g, [sd * 0.28, 0.14, 0], [sd * 0.4, 0.02, 0.1], metal(0x8f99a4), 0.05); } return { clock: [0, 0.8, 0.45], box: [1.55, 1.2, 0.3] }; }, { elev: 0.45, turn: -0.35, view: [5.4, 4.2], look: [0, 0.8, 0], px: 180 }),
  'box-cloth': flat(p => { box(p, 3.2, 0.14, 2.4, matte(0xcaa06a), 0, 0.07, 0, 0.02); for (const [w, d, x, z, h] of [[3.2, 0.12, 0, -1.14, 1.5], [0.12, 2.4, -1.54, 0, 1.5], [0.12, 2.4, 1.54, 0, 1.5], [3.2, 0.12, 0, 1.14, 0.45]]) box(p, w, h, d, matte(0xd6ad76), x, h / 2 + 0.1, z, 0.02); N(70, i => ball(p, (seed(i) - 0.5) * 2.55, 0.3 + seed(i + 4) * 0.45, (seed(i + 9) - 0.5) * 1.8, 0.42, 0.24, 0.38, matte([0xb65c74, 0xc77088, 0xa84e68][i % 3], { roughness: 0.95 }))); const g = grp(p, 0, 0.5, 0.1); for (const sd of [-1, 1]) ball(g, sd * 0.36, 1.0, 0, 0.2, 0.2, 0.2, metal(0xd9a441)); ball(g, 0, 0.5, -0.05, 0.55, 0.52, 0.28, paint(0x2f6b4a)); return { cloth: [-0.8, 0.8, 0.9], box: [1.55, 1.2, 0.3] }; }, { elev: 0.45, turn: -0.35, view: [5.4, 4.2], look: [0, 0.8, 0], px: 180 }),
  // ── 융합 읽기
  'bell': flat(p => { slab(p, 7.6, 3.6, 0xc9bda5); V.bigBell(p, 0, 0, {}); return { pipe: [-0.3, 4.9, 0], hook: [0.5, 4.6, 0], body: [-1.3, 2.4, 0.7], spot: [0, 1.9, 1.55], log: [0.1, 1.9, 3.5], picture: [0.92, 2.2, 1.2] }; }, { elev: 0.16, turn: -0.62, view: [9.4, 7.6], look: [0, 3.0, 0.6], px: 150 }),
  // ── 빨대 팬파이프 만들기
  'make1': flat(p => { N(6, i => cyl(p, 0.11, 0.11, 3.4, paint([0xd2553f, 0xe9b13c, 0x2f7a56, 0x3f9a96, 0x8c4a63, 0xef8434][i]), 0, 0.11, -1.0 + i * 0.4, 24).rotation.z = H); box(p, 4.2, 0.06, 0.36, matte(0xf2cf5b), 0, 0.03, 1.55, 0.01); return {}; }, { elev: 0.75, turn: -0.2, view: [5.4, 4], look: [0, 0.2, 0.2], px: 120 }),
  'make2': flat(p => { N(6, i => { const L = 3.4 - i * 0.4; cyl(p, 0.11, 0.11, L, paint([0xd2553f, 0xe9b13c, 0x2f7a56, 0x3f9a96, 0x8c4a63, 0xef8434][i]), -1.7 + L / 2, 0.11, -1.0 + i * 0.4, 24).rotation.z = H; }); const s = grp(p, 1.6, 0.2, 0.9); for (const sd of [-1, 1]) { line(s, [0, 0, 0], [sd * 0.6 - 0.3, 0, -0.9], metal(0xc3ccd5), 0.05); torus(s, 0.2, 0.06, paint(0x2f6b4a), -sd * 0.28 + 0.18, 0, 0.42).rotation.x = H; line(s, [0, 0, 0], [-sd * 0.2 + 0.12, 0, 0.26], paint(0x2f6b4a), 0.06); } return {}; }, { elev: 0.75, turn: -0.2, view: [5.4, 4], look: [0, 0.2, 0.2], px: 120 }),
  'make3': flat(p => { N(6, i => { const L = 3.4 - i * 0.4; cyl(p, 0.11, 0.11, L, paint([0xd2553f, 0xe9b13c, 0x2f7a56, 0x3f9a96, 0x8c4a63, 0xef8434][i]), -1.7 + L / 2, 0.11, -1.0 + i * 0.27, 24).rotation.z = H; }); box(p, 0.55, 0.3, 1.75, matte(0xd8c08a, { transparent: true, opacity: 0.88 }), -1.0, 0.13, -0.33, 0.06); const t = torus(p, 0.42, 0.17, paint(0xd8b56a), 1.4, 0.17, 0.9); t.rotation.x = H; return {}; }, { elev: 0.75, turn: -0.2, view: [5.4, 4], look: [0, 0.2, 0.2], px: 120 }),
  'make4': flat(p => { child(p, 0, 0, { turn: 0.2, shirt: GRN, hands: [[-0.28, 1.56, 0.66], [0.42, 1.56, 0.66]] }); N(6, i => cyl(p, 0.05, 0.05, 0.8 - i * 0.09, paint([0xd2553f, 0xe9b13c, 0x2f7a56, 0x3f9a96, 0x8c4a63, 0xef8434][i]), -0.08 + i * 0.13, 1.78 - (0.8 - i * 0.09) / 2, 0.62, 16)); box(p, 0.78, 0.1, 0.13, matte(0xd8c08a), 0.25, 1.62, 0.64, 0.02); return {}; }, { view: [5, 5], look: [0, 1.5, 0], px: 150 }),
  'xylo-kid': flat(p => { slab(p, 6.2, 2.8); const h = table(p, 0.3, 0.2, 4.6, 1.5, 1.25); V.xylophone(p, 0.3, h, 0.2, { n: 8 }); child(p, -0.2, -0.85, { turn: 0, shirt: TEAL, hands: [[-0.55, 1.55, 0.6], [0.75, 1.95, 0.7]] }); V.mallet(p, 0.55, 1.95, -0.1, { a: -0.3, len: 0.7, turn: -0.5 }); return {}; }, { elev: 0.34, view: [7.4, 4.8], look: [0, 1.4, 0], px: 150 }),
};
