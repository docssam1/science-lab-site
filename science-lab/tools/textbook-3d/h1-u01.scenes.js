// 고1 통합과학1 1단원 「과학의 기초」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
// 글자·숫자·화살표는 굽지 않는다. 눈금 그림은 정면(elev 0, turn 0)에서 찍어 눈금이 수평이 되게 한다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball, beaker, pool, scale, cloud } from './parts-water.js';
import { N, fbm, noise, cl, ss, mix, land, tree, grass, pebble, boulder, child } from './parts-land.js';
import { earth, planet, glow, night, skyBoard } from './parts-s42-u01.js';
import { moonLand, dome } from './parts-m12-u03.js';
import { satellite } from './parts-m12-u01.js';
import { microscope } from './parts-life.js';
import { person, table } from './parts-s62-u04.js';
import { faucet } from './parts-m32-u03.js';
import * as H1 from './parts-h1-u01.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, hypot, max, min } = Math;
const one = (build, o = {}) => ({ elev: 0.34, turn: -0.3, px: 200, view: [12, 9], look: [0, 1.4, 0], ground: 0.2, ...o, build });
const flat = (build, o = {}) => one(build, { elev: 0, turn: 0, view: [6, 6], look: [0, 0, 0], ground: 0, px: 220, ...o });
const dark = (p, k) => { night(p, k); };

// 눈금실린더 확대(가운데 부분만)
const zoomCyl = (v0, v1, level, labels) => flat(p => H1.gradCyl(p, 0, { r: 1.45, v0, v1, level, unit: 0.34, foot: false, y0: 0, labels, zoom: true }), { view: [5, (v1 - v0) * 0.34 + 1], look: [0, (v1 - v0) * 0.17, 0], px: 200 });
const rulerShot = (a, b, o = {}) => flat(p => { const u = o.u || 0.6, n = o.n || 17, x0 = -n * u / 2; H1.pencilX(p, x0 + a * u, x0 + b * u, 0.3, { r: 0.25 }); const at = H1.ruler(p, x0, -0.02, { n, u, mm: o.mm !== false, h: 1.0 }); return { ...at, left: [x0 + a * u, 0.3, 0.2], right: [x0 + b * u, 0.3, 0.2], pencil: [x0 + (a + b) / 2 * u, 0.55, 0.2] }; }, { view: [(o.n || 17) * (o.u || 0.6) + 1.4, 2.6], look: [0, -0.1, 0], px: o.px || 200 });

// 눈금 읽기: 옆에서 본 아이와 눈금실린더. 눈 자리(eye)와 액체면 자리(level·front)를 돌려준다.
const look = bent => one(p => { const th = 1.0, cx = 0.5, x0 = -0.72, tilt = bent ? 0 : 0.5, head = bent ? [0, 1.66, 0.12] : [0, 2.22, 0.08];
  table(p, cx + 0.05, 0, 1.0, 0.9, th, 0xd9ab6b);
  const g = grp(p, cx, th, 0), a = H1.gradCyl(g, 0, { r: 0.25, v0: 0, v1: 50, level: 22, unit: 0.0165 });
  const pose = bent ? { hip: [0, 0.55, -0.14], chest: [0, 1.14, 0.03], head, knees: [[-0.17, 0.52, 0.34], [0.17, 0.52, 0.34]], hands: [[-0.3, 0.98, 0.52], [0.3, 0.98, 0.52]] } : { head, hands: [[-0.42, 1.05, 0.16], [0.42, 1.05, 0.16]] };
  child(p, x0, 0, { turn: H, tilt, ...pose });
  const eye = [x0 + head[2] - 0.035 * sin(tilt) + 0.37 * cos(tilt), head[1] - 0.035 * cos(tilt) - 0.37 * sin(tilt), 0.14];
  return { eye, level: [cx, a.level[1] + th, 0], near: [cx - 0.25, a.level[1] + th, 0], far: [cx + 0.25, a.level[1] + th, 0], top: [cx, a.top[1] + th, 0], base: [cx, th, 0.4] };
}, { elev: 0, turn: 0, view: [3.1, 3.2], look: [-0.2, 1.4, 0], ground: 0.18, px: 220 });

// 계산 화면: 격자점의 값과 같은 값을 이은 선(일기도 계산)
function calcScreen(g, W, Hh) {
  g.fillStyle = '#f7fafc'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#2b3a48'; g.fillRect(0, 0, W, 70);
  g.strokeStyle = '#d5dde5'; g.lineWidth = 3; for (let x = 60; x < W; x += 160) { g.beginPath(); g.moveTo(x, 70); g.lineTo(x, Hh); g.stroke(); } for (let y = 150; y < Hh; y += 105) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.strokeStyle = '#2a63a8'; g.lineWidth = 9; for (const r of [130, 250, 390]) { g.beginPath(); for (let a = 0; a <= 6.29; a += 0.05) { const k = 1 + 0.12 * sin(3 * a + r) + 0.07 * cos(5 * a); const x = 520 + r * 1.35 * k * cos(a), y = 420 + r * 0.8 * k * sin(a); a ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.fillStyle = '#1f2d3a'; g.font = '700 58px Pretendard, sans-serif'; const v = [1012, 1009, 1015, 1006, 1018, 1003, 1011, 1014]; let i = 0; for (let y = 135; y < Hh - 20; y += 105) for (let x = 80; x < W - 120; x += 320) g.fillText(String(v[(i++) % v.length]), x + (y % 2 ? 0 : 150), y);
}

export const SCENES = {
  // 물이 가득 찬 직육면체 수조(가로 1.0 m, 높이 1.0 m, 세로 0.5 m)
  'tank': one(p => { const w = 2.6, h = 2.6, d = 1.3, x = w / 2, z = d / 2;
    const water = mesh(p, new THREE.BoxGeometry(w - 0.08, h - 0.14, d - 0.08), H1.soft(0x8fcde9, 0.55), 0, h / 2 - 0.05, 0); water.renderOrder = 2; water.userData.noShadow = true;
    const top = mesh(p, new THREE.BoxGeometry(w - 0.08, 0.02, d - 0.08), H1.soft(0xd9f2fc, 0.85), 0, h - 0.11, 0); top.renderOrder = 3; top.userData.noShadow = true;
    const pane = mesh(p, new THREE.BoxGeometry(w, h, d), H1.soft(0xcfeaf6, 0.16), 0, h / 2, 0); pane.renderOrder = 4; pane.userData.noShadow = true;
    const edge = H1.basic(0x4f8fae); for (const y of [0, h]) { for (const k of [-z, z]) line(p, [-x, y, k], [x, y, k], edge, 0.022); for (const k of [-x, x]) line(p, [k, y, -z], [k, y, z], edge, 0.022); }
    for (const a of [-x, x]) for (const b of [-z, z]) line(p, [a, 0, b], [a, h, b], edge, 0.022);
    box(p, w + 0.24, 0.16, d + 0.24, matte(0x8a5a35), 0, -0.1, 0, 0.03);
    return { fl: [-x, 0, z], fr: [x, 0, z], bl: [-x, 0, -z], tr: [x, h, z] }; }, { elev: 0.34, turn: -0.5, view: [5.2, 4.6], look: [0, 1.25, 0], px: 220, ground: 0.2 }),
  'open': { bleed: true, elev: 0.075, turn: 0, px: 170, view: [11.6, 10.8], look: [0, 4.3, 0], ground: 0, build: p => {
    night(p, 0.5);
    skyBoard(p, 16, 15, 4.6, -9, { top: '#060d26', mid: '#132450', low: '#46639a', n: 520 });
    const hill = (z, base, amp, c, ph) => { const s = new THREE.Shape(); s.moveTo(-8, -4); for (let i = 0; i <= 80; i++) { const x = -8 + i * 0.2; s.lineTo(x, base + amp * sin(x * 0.55 + ph) + amp * 0.45 * sin(x * 1.7 + ph * 2) + 0.1 * fbm(x * 2, ph)); } s.lineTo(8, -4); const m = mesh(p, new THREE.ShapeGeometry(s), H1.basic(c), 0, 0, z); m.userData.noShadow = true; };
    hill(-7.6, 2.95, 0.42, 0x233a66, 1.0); hill(-6.6, 2.2, 0.3, 0x182c4e, 3.4);
    const h = (x, z) => 2.3 * Math.exp(-(((x + 1.9) / 2.7) ** 4) - (((z + 4) / 1.9) ** 4)) + 0.1 * fbm(x * 1.4, z * 1.4);
    land(grp(p, 0, 0, -2.6), { w: 16, d: 7.4, n: 200, h: (x, z) => h(x, z - 2.6), base: -2, color: (x, z) => new THREE.Color(0x35553f).lerp(new THREE.Color(0x5c7a4a), cl(0.5 + 1.8 * fbm(x, z))).multiplyScalar(0.85 + 0.3 * noise(x * 15, z * 15)) });
    for (let i = 0; i < 54; i++) { const x = (seed(i + 2) - 0.5) * 13, z = -5.6 + 3.6 * seed(i + 22); if (hypot(x + 1.9, (z + 4) * 1.4) < 2.0 || (abs(x + 1.9) < 2.3 && z > -4)) continue; tree(p, x, h(x, z) - 0.05, z, 0.5 + 0.55 * seed(i + 5), i % 2); }
    const ty = h(-1.9, -4) - 0.12; dome(p, -1.9, ty, -4, { r: 1.25, face: 0.55 });
    const from = new THREE.Vector3(-1.45, ty + 1.95, -3.2), to = new THREE.Vector3(3.6, 10.6, -5.5), d = to.clone().sub(from), mid = from.clone().addScaledVector(d, 0.5);
    for (const [r, o, c] of [[0.022, 1, 0xd9ffe4], [0.06, 0.55, 0x3dff7a], [0.15, 0.16, 0x3dff7a]]) { const m = mesh(p, new THREE.CylinderGeometry(r, r, d.length(), 16, 1, true), H1.basic(c, { transparent: true, opacity: o, depthWrite: false }), mid.x, mid.y, mid.z); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); m.userData.noShadow = true; }
    glow(p, from.x, from.y, from.z + 0.1, 1.1, 'rgba(90,255,140,', 0.85);
    const top = 1.0, wood = matte(0xa8723f), deep = matte(0x8a5a35);
    box(p, 12.6, 0.26, 3.5, wood, 0, top - 0.13, 2.0, 0.07); box(p, 12.4, 3.6, 0.3, deep, 0, top - 2.05, 3.35, 0.04);
    for (const x of [-4.1, 0, 4.1]) { box(p, 3.7, 1.35, 0.08, matte(0x9a6638), x, top - 1.1, 3.54, 0.06); cyl(p, 0.11, 0.11, 0.1, metal(0xc9a24a), x, top - 1.1, 3.64).rotation.x = H; box(p, 3.7, 1.35, 0.08, matte(0x9a6638), x, top - 2.65, 3.54, 0.06); cyl(p, 0.11, 0.11, 0.1, metal(0xc9a24a), x, top - 2.65, 3.64).rotation.x = H; }
    H1.balance(p, 0.15, top, 1.75, 0.8);
    const mg = grp(p, 3.2, top, 1.4); mg.scale.setScalar(0.68); mg.rotation.y = -0.6; microscope(mg);
    const rg = grp(p, -4.55, top + 0.02, 2.95); rg.rotation.set(-0.8, 0.1, 0); H1.ruler(rg, 0, 0.7, { n: 15, u: 0.162, h: 0.68, z: 0, pad: 0.1 });
    const lampC = new THREE.PointLight(0xffd59a, 11, 9, 1.6); lampC.position.set(0.6, 3.4, 3.4); p.add(lampC);
    return { dome: [-1.9, ty + 1.8, -3.2], laser: [1.2, 6.6, -4.3], ruler: [-3.3, top + 0.45, 2.9], balance: [0.15, top + 1.3, 1.9], microscope: [3.2, top + 3.0, 1.4] };
  } },

  // ── 크기의 사다리: 하나씩 투명 바탕
  'atom': flat(p => H1.atom(p, 0, 0, 0, 2), { view: [4.6, 4.6] }),
  'virus': flat(p => { const g = grp(p); g.rotation.set(0.25, -0.35, 0.1); H1.virus(g, 0, 0, 0, 1.6); return { body: [0, 0, 1.9], spike: [1.95, 0.2, 0], top: [0.2, 1.85, 0] }; }, { view: [5, 5] }),
  'bacterium': one(p => { const g = grp(p, 1.3, 0, 0); g.rotation.z = 0.22; const b = H1.bacterium(g, 0, 0, 0, 1); const w = q => { g.updateMatrixWorld(true); return g.localToWorld(new THREE.Vector3(...q)).toArray(); }; return Object.fromEntries(Object.entries(b).map(([k, v]) => [k, w(v)])); }, { elev: 0.2, turn: -0.15, view: [9, 5], look: [-0.3, 0, 0], ground: 0, px: 210 }),
  'bloodcell': flat(p => { const g = grp(p); g.rotation.set(0.95, 0, -0.18); H1.redCell(g, 0, 0, 0, 1.9); return { center: [0, 0.1, 0.2], rim: [1.7, -0.25, 0.3] }; }, { view: [5, 4.4] }),
  'ant': one(p => H1.antBig(p, 0, 0, 0, 1), { elev: 0.34, turn: -0.42, view: [8, 5.4], look: [0.2, 0.9, 0], ground: 0.2, px: 220 }),
  'person': one(p => { child(p, 0, 0, { turn: 0 }); return { head: [0, 2.6, 0.3], body: [0, 1.6, 0.35], foot: [0.2, 0.1, 0.3] }; }, { elev: 0.1, turn: -0.22, view: [4, 4.4], look: [0, 1.5, 0], px: 260 }),
  'mountain': one(p => H1.mountain(p, 4.2, 2.7), { elev: 0.34, turn: 0, view: [10, 6], look: [0, 0.9, 0], ground: 0.16 }),
  'earth': flat(p => { earth(p, 0, 0, 0, 2.2); return { surface: [0.3, 0.5, 2.2], edge: [2.2, 0, 0] }; }, { view: [5, 5] }),
  'sun': flat(p => { glow(p, 0, 0, -2.4, 6.2); planet(p, 'sun', 0, 0, 0, 2); return { surface: [0.3, 0.4, 2], edge: [2, 0, 0] }; }, { view: [6.6, 6.6], px: 180 }),
  'galaxy': flat(p => H1.galaxy(p, 0, 0, 0, 5.6), { view: [6, 6], px: 200 }),

  // ── 시간
  'atomclock': one(p => H1.atomClock(p), { elev: 0.34, turn: -0.18, view: [16, 7], look: [0.9, 1.4, 0], ground: 0.2, px: 150 }),

  // ── 측정 도구
  'stopwatch': flat(p => H1.stopwatch(p, 0, 0, 0, 1), { view: [4, 5], look: [0, 0.4, 0] }),
  'ruler': flat(p => H1.ruler(p, -4.5, 0.5, { n: 15, u: 0.6, h: 1.1 }), { view: [10.4, 2], px: 180 }),
  'balance': one(p => H1.balance(p, 0, 0, 0, 1), { elev: 0.42, turn: -0.4, view: [6, 5], look: [0, 0.8, 0] }),
  'ammeter': one(p => H1.ammeter(p, 0, 0, 0, 1), { elev: 0.3, turn: -0.28, view: [6, 5], look: [0, 1.4, 0] }),
  'thermometer': flat(p => H1.liquidThermo(p, 0, 0, 0, 1), { view: [3, 5], look: [0, 2.2, 0] }),
  'cylinder': one(p => H1.gradCyl(p, 0, { r: 0.62, v0: 0, v1: 100, level: 58, unit: 0.042 }), { elev: 0.16, turn: 0, view: [4, 6], look: [0, 2.4, 0] }),
  'lookLevel': look(true),
  'lookDown': look(false),
  'cylRead': zoomCyl(17.6, 32.4, 25.0, 10),
  'cyl374': zoomCyl(28.6, 43.4, 37.4, 10),
  'cyl225': zoomCyl(17.6, 27.4, 22.5, 5),
  'cylPair': one(p => { const a = H1.gradCyl(p, -1.35, { r: 0.62, v0: 0, v1: 100, level: 50, unit: 0.048 }), b = H1.gradCyl(p, 1.35, { r: 0.62, v0: 0, v1: 100, level: 65, unit: 0.048 });
    const st = H1.lumpy(p, 1.35, 0.7, 0, 0.44, matte(0x8b8378, { roughness: 0.9 }), { amp: 0.16, f: 2.4, color: (n, u, v, w) => new THREE.Color(0x8b8378).multiplyScalar(1 + 0.5 * n + 0.35 * (noise(u * 9 + w * 3, v * 9) - 0.5)) }); st.scale.set(1, 1.12, 0.9); st.rotation.z = 0.35;
    return { aLevel: a.level, bLevel: b.level, a50: a.v50, b65: b.v65, aRim: a.levelR, bRim: b.levelR, stone: [1.35, 0.75, 0.5], aTop: a.top, bTop: b.top }; }, { elev: 0, turn: 0, view: [6, 6.6], look: [0, 2.8, 0], ground: 0, px: 200 }),
  'rulerPencil': rulerShot(3.0, 14.35, { px: 320 }),
  'rulerCm': rulerShot(0, 6.74, { n: 9, u: 1.1, mm: false }),
  'rulerMm': rulerShot(0, 6.74, { n: 9, u: 1.1 }),
  'pencil': flat(p => { H1.pencilX(p, -3, 3, 0, { r: 0.24 }); return { tip: [3, 0, 0], eraser: [-2.85, 0, 0] }; }, { view: [6.6, 1.2], px: 200 }),
  'beaker': one(p => { beaker(p, 0, 0, 0, { r: 1.15, h: 2.7, marks: true, spout: true }); const c = mesh(p, new THREE.CylinderGeometry(1.09, 1.09, 1.82, 72), H1.soft(0xbfe4f0, 0.42), 0, 0.99, 0); c.renderOrder = 2; c.userData.noShadow = true; torus(p, 1.085, 0.018, H1.basic(0x5aa6c8), 0, 1.9, 0).rotation.x = H;
    N(46, i => { const a = 6.28 * seed(i + 1), r = 0.78 * sqrt(seed(i + 40)); const q = box(p, 0.09, 0.09, 0.09, matte(0xfdfbf3, { roughness: 0.4 }), r * cos(a), 0.12 + 0.06 * seed(i + 7) * (1 - r), r * sin(a), 0.012); q.rotation.set(seed(i) * 3, seed(i + 2) * 3, 0); });
    return { water: [0, 1.2, 1.1], level: [1.09, 1.9, 0], sugar: [0.1, 0.18, 1.0], mouth: [0, 2.7, 0] }; }, { elev: 0.3, turn: -0.3, view: [5, 5], look: [0, 1.3, 0] }),
  'beaker250': one(p => { beaker(p, 0, 0, 0, { r: 1.15, h: 2.7, marks: true, spout: true }); pool(p, 1.08, 0.08, 1.9, { color: 0xa9dcef, top: 0xd6f0fa, opacity: 0.42 }); return { water: [0, 1.1, 1.1], level: [1.08, 1.9, 0], mouth: [0, 2.7, 0] }; }, { elev: 0.22, turn: -0.3, view: [5, 5], look: [0, 1.3, 0] }),
  'faucet': one(p => { box(p, 5, 0.22, 3, matte(0xcfd8dc, { roughness: 0.5 }), 0, -0.11, 0, 0.06); const g = grp(p, -0.95, 0, -0.5); g.rotation.y = 0.75; g.scale.setScalar(2.1); faucet(g, 0, 0, 0, { run: 0.72, to: 0.82 });
    const bx = 0.22, bz = 0.66; lathe(p, [[0.001, 0.02], [0.82, 0.02], [0.9, 0.08], [1.05, 1.55], [1.1, 1.6], [1.06, 1.66], [1.0, 1.6], [0.86, 0.14], [0.001, 0.12]], glass(0x8fc4e0, 0.34), bx, 0, bz, 72); torus(p, 1.06, 0.05, paint(0x2f86b4), bx, 1.62, bz).rotation.x = H; pool(grp(p, bx, 0, bz), 0.9, 0.14, 0.9, { color: 0x8fd0ea, top: 0xc8ecf8, opacity: 0.55 });
    tube(p, [[bx - 1.08, 1.52, bz], [bx - 0.92, 1.05, bz + 0.62], [bx, 0.82, bz + 1.08], [bx + 0.92, 1.05, bz + 0.62], [bx + 1.08, 1.52, bz]], 0.035, metal(0xaab3bd)); for (const k of [-1, 1]) ball(p, bx + k * 1.07, 1.52, bz, 0.07, 0.07, 0.07, metal(0xaab3bd));
    return { faucet: [-0.95, 2.6, -0.3], water: [bx, 1.6, bz], bucket: [bx + 1.0, 0.9, bz + 0.4] }; }, { elev: 0.3, turn: -0.22, view: [8, 6.4], look: [0, 1.6, 0] }),

  // ── 사람이 나오는 장면
  'adult': one(p => H1.adultMan(p, 0, 0, 5.2), { elev: 0.08, turn: -0.22, view: [4, 7.4], look: [0, 2.9, 0], px: 210 }),
  'door': one(p => { const wood = matte(0xa8723f), fr = matte(0xf1ede4); box(p, 3.9, 5.6, 0.16, matte(0xdfe8dc, { roughness: 0.95 }), 0, 2.8, -0.2, 0.02);
    for (const x of [-1.12, 1.12]) box(p, 0.2, 4.55, 0.3, fr, x, 2.27, -0.04, 0.04); box(p, 2.44, 0.2, 0.3, fr, 0, 4.6, -0.04, 0.04);
    box(p, 2.04, 4.48, 0.14, wood, 0, 2.25, -0.04, 0.03); for (const [y, h] of [[1.15, 1.75], [3.3, 0.9]]) box(p, 1.5, h, 0.04, matte(0x8a5a35), 0, y, 0.04, 0.03);
    box(p, 1.2, 0.85, 0.05, matte(0x8a5a35), 0, 4.0 - 0.1, 0.045, 0.03); box(p, 1.04, 0.69, 0.02, paint(0xbfe0ef, { roughness: 0.05 }), 0, 3.9, 0.08, 0.01);
    cyl(p, 0.09, 0.09, 0.1, metal(0xc9a24a), 0.72, 2.25, 0.08).rotation.x = H; line(p, [0.72, 2.25, 0.18], [0.36, 2.25, 0.18], metal(0xc9a24a), 0.05); for (const y of [0.7, 3.7]) box(p, 0.1, 0.34, 0.08, metal(0x8a929c), -1.0, y, 0.06, 0.02);
    box(p, 3.9, 0.12, 1.2, matte(0xd9a766), 0, -0.06, 0.3, 0.02); box(p, 3.9, 0.22, 0.06, matte(0xa8723f), 0, 0.11, -0.1, 0.01);
    return { handle: [0.5, 2.25, 0.2], top: [0, 4.6, 0.1], bottom: [0, 0.05, 0.3] }; }, { elev: 0.1, turn: -0.3, view: [6, 7], look: [0, 2.6, 0] }),
  'walker': one(p => { box(p, 9.4, 0.22, 2.8, matte(0xd9c7a2, { roughness: 1 }), 0, -0.11, 0, 0.05); box(p, 9.4, 0.06, 0.08, matte(0xf6f4ec), 0, 0.02, -0.9, 0.01); box(p, 9.4, 0.06, 0.08, matte(0xf6f4ec), 0, 0.02, 0.9, 0.01);
    for (const [x, c] of [[-3.9, 0x2f6b4a], [3.9, 0xc9472f]]) { line(p, [x, 0, -0.9], [x, 2.6, -0.9], metal(0xc6ccd3), 0.05); ball(p, x, 2.65, -0.9, 0.09, 0.09, 0.09, metal(0xc9a24a)); const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.45, 0.18, 0.95, -0.02); s.lineTo(0.95, -0.55); s.quadraticCurveTo(0.45, -0.38, 0, -0.56); mesh(p, new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }), paint(c), x + 0.04, 2.55, -0.92); }
    child(p, -0.6, 0, { turn: 1.25, hands: [[-0.42, 1.3, 0.42], [0.42, 1.28, -0.32]], feet: [[-0.2, 0.14, -0.55], [0.2, 0.14, 0.6]] });
    grass(p, [-4.6, 4.6, -1.38, -1.05], { n: 500, size: 0.14 }); grass(p, [-4.6, 4.6, 1.05, 1.38], { n: 500, size: 0.14 });
    return { start: [-3.9, 0.1, -0.2], end: [3.9, 0.1, -0.2], person: [-0.6, 2.2, 0] }; }, { elev: 0.3, turn: -0.12, view: [11, 6], look: [0, 1.3, 0], px: 180 }),
  'walk2': one(p => { box(p, 9.6, 0.2, 4.6, matte(0xd9a766), 0, -0.1, 0, 0.04); for (let i = 1; i < 10; i++) box(p, 0.02, 0.01, 4.5, matte(0xa8723f), -4.8 + i * 0.96, 0.002, 0, 0.002);
    box(p, 9.6, 3.4, 0.2, matte(0xe8e2d0, { roughness: 0.95 }), 0, 1.7, -2.3, 0.03); box(p, 4.4, 1.7, 0.08, matte(0xa8723f), -0.6, 2.05, -2.17, 0.03); box(p, 4.2, 1.5, 0.05, matte(0x2f5a47), -0.6, 2.05, -2.11, 0.01); box(p, 4.2, 0.08, 0.14, matte(0xa8723f), -0.6, 1.27, -2.06, 0.02);
    for (const x of [-3.7, 2.9]) { const d = grp(p, x, 0, -1.25); box(d, 1.3, 0.1, 0.85, matte(0xd9a766), 0, 1.0, 0, 0.03); for (const a of [-0.55, 0.55]) for (const b of [-0.3, 0.3]) line(d, [a, 0, b], [a, 0.96, b], metal(0x8a929c), 0.04); box(d, 0.6, 0.08, 0.6, matte(0xa8723f), 0, 0.58, 0.72, 0.03); for (const a of [-0.25, 0.25]) { line(d, [a, 0, 0.98], [a, 1.25, 1.0], metal(0x8a929c), 0.035); line(d, [a, 0, 0.48], [a, 0.55, 0.48], metal(0x8a929c), 0.035); } box(d, 0.6, 0.3, 0.07, matte(0xa8723f), 0, 1.1, 1.0, 0.03); }
    const A = [-2.6, 1.1], B = [2.6, 1.1];
    for (const [x, z] of [A, B]) { torus(p, 0.2, 0.035, paint(0xc9472f), x, 0.03, z).rotation.x = H; ball(p, x, 0.04, z, 0.06, 0.04, 0.06, paint(0xc9472f)); }
    box(p, 5.2, 0.015, 0.14, matte(0xf2c52b), 0, 0.012, 1.55, 0.002); for (let i = 0; i <= 52; i++) box(p, 0.014, 0.006, i % 10 === 0 ? 0.11 : i % 5 === 0 ? 0.08 : 0.045, H1.basic(0x2b2f36), -2.6 + i * 0.1, 0.022, 1.55 - 0.03, 0.001); const reel = cyl(p, 0.24, 0.24, 0.12, paint(0x2f6b4a), 2.82, 0.14, 1.55); torus(p, 0.14, 0.03, metal(), 2.82, 0.21, 1.55).rotation.x = H;
    child(p, -0.6, 0.35, { turn: 1.2, hands: [[-0.08, 1.7, 0.62], [0.14, 1.66, 0.64]], feet: [[-0.2, 0.14, -0.4], [0.2, 0.14, 0.42]] });
    const ph = grp(p, 0.11, 1.74, 0.11); ph.rotation.y = 1.2; box(ph, 0.34, 0.6, 0.06, paint(0x2b3440), 0, 0, 0, 0.04); ph.rotation.x = -0.4;
    return { a: [A[0], 0.05, A[1]], b: [B[0], 0.05, B[1]], device: [0.11, 2.0, 0.15], tape: [1.5, 0.05, 1.55], person: [-0.6, 2.5, 0.35] }; }, { elev: 0.42, turn: -0.08, view: [11.4, 7.4], look: [0, 1.2, 0], ground: 0.18, px: 180 }),
  'i1Cards': one(p => { table(p, 0, 0.2, 10.6, 2.4, 1.25, 0xd9a766); box(p, 9.8, 0.04, 0.9, matte(0xfdfaf0), 0, 1.28, 0.45, 0.008); box(p, 9.2, 0.012, 0.045, H1.basic(0x2b3440), 0, 1.308, 0.5, 0.002);
    const at = {}; for (let i = 0; i < 11; i++) { const x = -4.4 + i * 0.88; box(p, 0.045, 0.012, 0.3, H1.basic(0x2b3440), x, 1.31, 0.5, 0.002); at['t' + i] = [x, 1.32, 0.72]; }
    const cards = [[-3.9, 1.15, 0x8fc4e0], [-2.9, -0.25, 0xf2d27a], [2.6, -0.35, 0xb9d9a0], [3.7, -0.1, 0xe8a9a0], [1.6, -0.55, 0xc8b4e0]];
    cards.forEach(([x, z, c], i) => { const g = grp(p, x, 1.27, i === 0 ? -0.35 : z); g.rotation.y = (seed(i) - 0.5) * 0.5; box(g, 0.72, 0.025, 0.55, matte(0xfdfaf0), 0, 0.012, 0, 0.006); box(g, 0.64, 0.004, 0.14, matte(c), 0, 0.028, -0.16, 0.001); });
    child(p, 0.9, -1.5, { turn: 0, hip: [0, 1.1, 0], chest: [0, 1.8, 0.14], head: [0, 2.42, 0.3], tilt: 0.3, hands: [[-0.55, 1.34, 1.05], [0.05, 1.62, 1.72]] });
    const g = grp(p, 0.88, 1.62, 0.24); g.rotation.x = 0.5; box(g, 0.72, 0.03, 0.55, matte(0xfdfaf0), 0, 0, 0.12, 0.006); box(g, 0.64, 0.004, 0.14, matte(0x8fc4e0), 0, 0.018, -0.04, 0.001);
    return { ...at, card: [0.9, 1.7, 0.45], hand: [1.0, 1.62, 0.25], paper: [-4.6, 1.3, 0.8] }; }, { elev: 0.55, turn: 0, view: [11.6, 7.4], look: [0, 1.6, 0], ground: 0.16, px: 180 }),

  // ── 센서와 신호
  'phone': one(p => H1.phoneOpen(p), { elev: 0.82, turn: -0.12, view: [8.4, 5.6], look: [0, 0.3, 0], px: 230 }),
  'phoneA': one(p => { const g = grp(p); const q = H1.phoneStand(g, 0, 0, 0, 1, H1.compassScreen, { cut: true }); return q; }, { elev: 0.1, turn: -0.22, view: [4.8, 6.8], look: [0, 2.6, 0], px: 210 }),
  'phoneCompass': one(p => H1.phoneStand(p, 0, 0, 0, 1, H1.compassScreen), { elev: 0.1, turn: -0.3, view: [4.4, 6], look: [0, 2.6, 0], px: 200 }),
  'buoy': one(p => H1.buoy(p), { elev: 0.12, turn: -0.14, view: [10, 8], look: [0, 3.0, 0], px: 180 }),
  'station': one(p => H1.station(p), { elev: 0.3, turn: -0.12, view: [10.4, 7], look: [0.2, 1.9, 0], px: 180 }),
  'seismo': one(p => H1.seismograph(p), { elev: 0.24, turn: -0.2, view: [8, 6], look: [0.1, 1.8, 0], px: 210 }),
  'computerData': one(p => H1.computer(p, 0, 0, 0, 1, calcScreen), { elev: 0.22, turn: -0.3, view: [6, 5], look: [0, 1.6, 0] }),
  'computer': one(p => H1.computer(p, 0, 0, 0, 1, H1.weatherScreen), { elev: 0.22, turn: -0.3, view: [6, 5], look: [0, 1.6, 0] }),
  'analyst': one(p => { table(p, 0, 0.3, 6.4, 2.6, 1.5); H1.computer(p, 0.7, 1.5, 0.3, 0.8, H1.graphScreen);
    const q = H1.canvas(700, 420, (g, W, Hh) => H1.quakeTrace(g, W, Hh, { rows: 2 })); const pp = H1.art(p, q, 1.6, 0.96, -1.75, 1.52, 0.75); pp.rotation.set(-H, 0, 0.14);
    child(p, -1.9, -1.0, { turn: 0.55, hip: [0, 1.15, 0], chest: [0, 1.95, 0.06], head: [0, 2.62, 0.14], tilt: 0.22, hands: [[-0.3, 1.62, 1.15], [0.55, 1.66, 1.2]] });
    return { screen: [0.7, 3.2, 0.2], paper: [-1.6, 1.55, 0.9], person: [-1.9, 3.1, -0.9] }; }, { elev: 0.3, turn: -0.14, view: [9, 7], look: [0, 1.9, 0], px: 180 }),
  'sat': one(p => { const g = grp(p); g.rotation.set(0.1, 0.5, 0.18); satellite(g, 0, 0, 0, 1.6, {}); return { body: [0, 0, 0.6] }; }, { elev: 0.24, turn: -0.2, view: [11, 7], look: [0, 0, 0], ground: 0, px: 180 }),

  // ── 레이저·음파
  'rangefinder': one(p => { box(p, 8.4, 0.2, 2.6, matte(0xd9a766), 0.5, -0.1, 0, 0.05); H1.meter(p, -2.2, 0, 0.2, 0.9); H1.wall(p, 4.1, 0, 0, 3.0, 2.2);
    const y = 0.405, z = 0.2 - 0.252, x0 = -2.2 + 1.82 * 0.9, x1 = 3.82; for (const [r, o] of [[0.022, 1], [0.065, 0.25]]) { const m = mesh(p, new THREE.CylinderGeometry(r, r, x1 - x0, 12, 1, true), H1.basic(0xe23a2c, { transparent: true, opacity: o, depthWrite: false }), (x0 + x1) / 2, y, z); m.rotation.z = H; m.userData.noShadow = true; } ball(p, x1, y, z, 0.02, 0.09, 0.09, H1.basic(0xff5a48));
    return { device: [-2.6, 0.8, 0.5], screen: [-1.82, 0.85, 0.2], lens: [x0, y, z], wall: [3.82, 2.0, 0.3], spot: [x1, y, z], beam: [1.2, y, z] }; }, { elev: 0.34, turn: -0.14, view: [10, 5.6], look: [0.6, 1.0, 0], px: 190 }),
  'meterDevice': one(p => H1.meter(p, 0, 0, 0, 1), { elev: 0.62, turn: -0.5, view: [5, 3.6], look: [0, 0.4, 0], px: 230 }),
  'laserDome': { bleed: false, elev: 0.14, turn: -0.2, px: 190, view: [9, 7], look: [0.4, 2.2, 0], ground: 0.18, build: p => { lathe(p, [[0.001, -0.3], [2.9, -0.3], [2.95, 0], [2.85, 0.04], [0.001, 0.04]], matte(0x8fae60), 0, 0, 0, 120); grass(p, [-2.7, 2.7, -2.0, 2.2], { n: 700, size: 0.11, skip: (x, z) => hypot(x, z) > 2.75 || hypot(x, z) < 1.75 }); dome(p, -0.3, 0.04, 0, { r: 1.45, face: 0.75 });
    const from = new THREE.Vector3(0.45, 2.35, 0.9), d = new THREE.Vector3(2.6, 3.0, 0).normalize(), L = 3.6, mid = from.clone().addScaledVector(d, L / 2);
    for (const [r, o, c] of [[0.025, 1, 0xd9ffe4], [0.07, 0.6, 0x1fc95a], [0.15, 0.2, 0x1fc95a]]) { const m = mesh(p, new THREE.CylinderGeometry(r, r, L, 16, 1, true), H1.basic(c, { transparent: true, opacity: o, depthWrite: false }), mid.x, mid.y, mid.z); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); m.userData.noShadow = true; }
    tree(p, -2.2, 0, -0.6, 1.5, 1); tree(p, 2.0, 0, -0.9, 1.1, 0);
    return { dome: [-0.3, 2.2, 0.8], laser: [from.x + d.x * 2, from.y + d.y * 2, 0.9], exit: from.toArray() }; } },
  'reflector': one(p => H1.reflector(p), { elev: 0.46, turn: -0.4, view: [8, 6], look: [0, 0.9, 0], ground: 0.2 }),
  'sonar': one(p => H1.sonarScene(p), { elev: 0.1, turn: -0.12, view: [9, 7.4], look: [0, 2.6, 0], px: 180 }),
  'sonarAB': one(p => H1.sonarScene(p, { two: true }), { elev: 0.1, turn: -0.08, view: [12.6, 8.4], look: [0, 2.6, 0], px: 165 }),

  // ── 미터의 역사
  'prototype': one(p => H1.prototype(p), { elev: 0.42, turn: -0.55, view: [9, 5], look: [0, 0.4, 0], px: 200 }),
  'krypton': one(p => H1.dischargeLamp(p), { elev: 0.24, turn: -0.25, view: [6.4, 4], look: [0, 1.0, 0], px: 220 }),
  'laser': one(p => H1.laserHead(p, -2.2, 0, 0, 1, { beam: 2.6 }), { elev: 0.26, turn: -0.28, view: [8, 4], look: [0, 0.8, 0], px: 220 }),

  // ── 신호 전달
  'mic': one(p => { cyl(p, 0.85, 0.95, 0.16, matte(0x2b3036), 0, 0.08, 0); line(p, [0, 0.14, 0], [0, 1.45, 0], metal(0xaab3bd), 0.07); const g = grp(p, 0, 1.95, 0); g.rotation.z = -0.45;
    lathe(g, [[0.001, -0.95], [0.19, -0.93], [0.24, -0.6], [0.34, 0.3], [0.38, 0.45], [0.001, 0.47]], paint(0x2f6b4a), 0, 0, 0, 64); torus(g, 0.385, 0.05, metal(0xc9a24a), 0, 0.46, 0).rotation.x = H;
    const hm = metal(0xc6ccd3, { roughness: 0.35 }); ball(g, 0, 0.82, 0, 0.45, 0.45, 0.45, matte(0x3a4047)); for (let i = 0; i < 7; i++) torus(g, 0.46 * sin((i + 1) * PI / 8), 0.016, hm, 0, 0.82 + 0.46 * cos((i + 1) * PI / 8), 0).rotation.x = H; for (let i = 0; i < 8; i++) torus(g, 0.46, 0.016, hm, 0, 0.82, 0).rotation.y = i * PI / 8;
    box(g, 0.12, 0.3, 0.06, matte(0xd9a441), 0, -0.1, 0.32, 0.02); tube(p, [[-0.4, 1.1, 0], [-1.0, 0.45, 0.2], [-0.9, 0.06, 0.8], [0.2, 0.05, 1.3], [1.6, 0.05, 1.1]], 0.05, matte(0x20262d));
    return { head: [0.4, 2.7, 0.4], body: [0, 1.9, 0.4], cable: [0.9, 0.08, 1.25] }; }, { elev: 0.26, turn: -0.3, view: [5, 5], look: [0.1, 1.5, 0], px: 230 }),
  'neuron': flat(p => H1.neuron(p), { view: [10, 4.4], px: 200 }),
  'fiber': one(p => H1.fiber(p), { elev: 0.18, turn: -0.3, view: [10, 4], look: [0, 0, 0], ground: 0, px: 200 }),

  // ── 시간 규모
  'frog': one(p => H1.frog(p), { elev: 0.3, turn: -0.22, view: [9, 6], look: [0.7, 1.2, 0], ground: 0.2 }),
  'bigtree': one(p => { lathe(p, [[0.001, -0.3], [2.6, -0.3], [2.65, 0], [2.55, 0.05], [0.001, 0.05]], matte(0x8fae60), 0, 0, 0, 120); const at = H1.bigTree(p); grass(p, [-2.4, 2.4, -2.2, 2.2], { n: 700, size: 0.12, skip: (x, z) => hypot(x, z) > 2.4 }); return at; }, { elev: 0.16, turn: -0.2, view: [8, 7.6], look: [0, 2.8, 0] }),
  'strata': one(p => H1.strata(p), { elev: 0.22, turn: -0.2, view: [10.4, 6], look: [0, 1.4, -0.6], px: 190 }),
};
