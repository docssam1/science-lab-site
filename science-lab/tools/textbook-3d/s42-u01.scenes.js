// 4-2 1단원 「밤하늘 관찰」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
// 달의 밝은 쪽: 초승달·상현달은 오른쪽, 하현달·그믐달은 왼쪽(우리나라에서 본 모습).
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball } from './parts-water.js';
import { tree, reeds, pebble, boulder, child, house, land, fbm, noise, ss, mix, N, L } from './parts-land.js';
import { dots, tex, hoop } from './parts-life.js';
import { globe, moon, earth, planet, saturn, rings, glow, rockBall, comet, night, skyBoard, telescope, galileo, stele, dirOf, tray, boot, clay, starPaper, starAt } from './parts-s42-u01.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh, letter, compass, scissors, pencil } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;
const one = (build, o = {}) => ({ elev: 0.36, turn: -0.3, px: 220, view: [8, 7], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const flat = (build, o = {}) => one(build, { elev: 0, turn: 0, view: [4.4, 4.4], look: [0, 0, 0], ground: 0, px: 230, ...o });
const ph = (e, s) => flat(p => { moon(p, 0, 0, 0, 2, e, s); });

export const SCENES = {
  // ── 달
  'moon-full': flat(p => { moon(p, 0, 0, 0, 2, 180, 1); const at = (la, lo) => [2 * cos(la) * sin(lo), 2 * sin(la), 2 * cos(la) * cos(lo)]; return { sea: at(0.56, -0.28), sea2: at(0.15, 0.54), pit: at(-0.755, -0.195), pit2: at(0.17, -0.35), land: at(-0.45, 0.35) }; }, { px: 300 }),
  'moon-crescent': ph(46, 1),
  'moon-first': ph(90, 1),
  'moon-last': ph(90, -1),
  'moon-wane': ph(46, -1),
  'planet-mercury': flat(p => { planet(p, 'mercury', 0, 0, 0, 2); }),
  'planet-venus': flat(p => { planet(p, 'venus', 0, 0, 0, 2, { tilt: 0.1 }); }),
  'planet-earth': flat(p => { earth(p, 0, 0, 0, 2); }),
  'planet-mars': flat(p => { planet(p, 'mars', 0, 0, 0, 2, { tilt: -0.35, nod: 0.2, spin: 0.6 }); }),
  'planet-jupiter': flat(p => { planet(p, 'jupiter', 0, 0, 0, 2, { tilt: -0.05 }); return { spot: [0.75, -0.75, 1.7], band: [-1.0, 0.55, 1.6] }; }, { px: 300 }),
  'planet-saturn': flat(p => { saturn(p, 0, 0, 0, 1.4); return { ring: [2.6, 0.45, 0] }; }, { view: [7, 5], px: 260 }),
  'planet-uranus': flat(p => { planet(p, 'uranus', 0, 0, 0, 2, { tilt: 1.4 }); }),
  'planet-neptune': flat(p => { planet(p, 'neptune', 0, 0, 0, 2, { tilt: 0.45 }); }),
  'sun': flat(p => { glow(p, 0, 0, -2.4, 6.4); planet(p, 'sun', 0, 0, 0, 2); }, { view: [6.6, 6.6], px: 150 }),
  'asteroid': flat(p => { rockBall(p, 0, 0, 0, 1.4, 0x94897b, 2); }, { view: [5, 5] }),
  'comet': flat(p => { const g = grp(p); g.rotation.z = 0.42; comet(g); }, { view: [11, 8], look: [2, 0.8, 0] }),
  // ── 달 표면 활동
  'crater-drop': one(p => { tray(p); ball(p, 0, 3.3, 0, 0.42, 0.42, 0.42, paint(0x3c78b4)); return { ball: [0, 2.8, 0], top: [0, 0.7, 0], powder: [1.6, 0.66, 0.6] }; }, { elev: 0.55, look: [0, 1.4, 0] }),
  'crater-hit': one(p => { tray(p, [[0, 0, 0.62]]); ball(p, 0, 0.66, 0, 0.42, 0.42, 0.42, paint(0x3c78b4)); }, { elev: 0.62, look: [0, 0.6, 0] }),
  'crater-two': one(p => { tray(p, [[-1.15, -0.1, 0.78], [1.3, 0.2, 0.36]]); return { big: [-1.15, 0.3, -0.1], small: [1.3, 0.5, 0.2] }; }, { elev: 0.72, look: [0, 0.6, 0] }),
  'balls': one(p => { ball(p, -0.75, 0.62, 0, 0.62, 0.62, 0.62, paint(0x3c78b4)); ball(p, 0.7, 0.28, 0.2, 0.28, 0.28, 0.28, paint(0xd9a441)); return { big: [-0.75, 0.6, 0.5], small: [0.7, 0.28, 0.4] }; }, { view: [4, 3], look: [0, 0.6, 0] }),
  'boot': one(p => { boot(p); }, { elev: 0.75, turn: -0.45, look: [0, -0.2, 0], view: [9, 7.4] }),
  'observe': one(p => { box(p, 8, 0.4, 4.6, matte(0x8a5a35), 0, -0.24, 0, 0.08); box(p, 8.02, 0.12, 4.62, matte(0x7fa656), 0, 0, 0, 0.05); house(p, -2.6, 0.06, -1.1, 2.1, { turn: 0.25 }); tree(p, 2.9, 0.06, -1.2, 2.2); const a = grp(p, 0.1, 0.06, 0.5); a.scale.setScalar(0.92); child(a, 0, 0, { turn: 0.35, shirt: 0xd98a3a, hands: [[-0.32, 1.35, 0.55], [0.34, 1.3, 0.55]], tilt: -0.12 }); const b = grp(a, 0.02, 1.4, 0.62); b.rotation.set(-0.5, 0.35, 0); b.position.set(0.24, 1.42, 0.58); box(b, 0.95, 0.68, 0.05, matte(0xb98b52), 0, 0, 0, 0.02); box(b, 0.82, 0.56, 0.06, matte(0xffffff), 0, 0, 0.01, 0.01); const c = grp(p, 1.75, 0.06, 0.4); c.scale.setScalar(1.28); child(c, 0, 0, { turn: -0.3, shirt: 0x5b6f8f, hair: 0x4a3a30, hands: [[-0.5, 1.0, 0.1], [0.42, 1.95, 0.5]], tilt: -0.2 }); compass(p, -0.95, 1.55, { r: 0.42, deg: 0 }).position.y = 0.06; return { sheet: [0.42, 1.45, 1.15], compass: [-0.95, 0.35, 1.7], adult: [1.75, 3.2, 0.5] }; }, { elev: 0.24, turn: -0.12, view: [10, 7], look: [0, 1.4, 0] }),
  'opener': { bleed: true, elev: 0.09, turn: 0, px: 180, view: [8.6, 7.1], look: [0, 2.4, 0], ground: 0, build: p => { night(p, 0.34); skyBoard(p, 12, 10, 4.6, -14, { n: 230, clear: [0.68, 0.34, 0.2], low: '#6f86b4' }); glow(p, 2.0, 4.0, -13, 5.2, 'rgba(210,222,255,', 0.34); moon(p, 2.0, 4.0, -11, 1.05, 180, 1, { gain: 1.4 }); const h = (x, z) => 0.5 * fbm(x * 0.35 + 2, z * 0.4) + 0.95 * ss(0, -7, z) * (0.6 + 0.4 * sin(x * 0.55 + 1)); land(p, { w: 26, d: 32, n: 220, h, base: -5, color: (x, z) => new THREE.Color(0x3f6b3c).lerp(new THREE.Color(0x7fa656), noise(x * 1.6, z * 1.6)) }); for (let i = 0; i < 150; i++) { const x = (seed(i) - 0.5) * 9, z = 4 - 7 * seed(i + 9); reeds(p, x, h(x, z), z, 0.9 + seed(i + 3), 0x6d9a4e); } for (const [x, z, s, k] of [[-4.1, -5, 2.0, 0], [-3.2, -6, 1.6, 1], [3.7, -5.4, 1.9, 1], [4.4, -4.6, 1.6, 0], [2.7, -6.5, 1.3, 0]]) tree(p, x, h(x, z), z, s, k); const y = h(-0.3, 0.6); telescope(p, -0.45, y - 0.05, 0.4, { s: 1.0, turn: 0.35, up: 0.55 }); const a = grp(p, -1.75, h(-1.75, 0.7), 0.7); a.scale.setScalar(0.92); child(a, 0, 0, { turn: 1.25, shirt: 0xd98a3a, hands: [[-0.2, 1.5, 0.75], [0.35, 1.6, 0.8]], head: [0, 2.12, 0.22], chest: [0, 1.56, 0.12], tilt: -0.1 }); const b = grp(p, 1.45, h(1.45, 0.9), 0.9); b.scale.setScalar(0.9); child(b, 0, 0, { turn: 0.5, shirt: 0x5aa88a, hair: 0x2a211c, hands: [[-0.45, 0.98, 0.15], [0.62, 2.45, 0.35]], tilt: -0.35 }); } },
  // ── 행성 모형
  'clay-tools': one(p => { [[-1.6, 0.3, 0.75], [-0.35, 0.7, 0.5], [0.55, 0.9, 0.32], [1.1, 1.2, 0.2]].forEach(([x, z, r]) => ball(p, x, r, z, r, r, r, matte(0xf8f7f2))); [[0.75, -0.7, 0xc9623a], [1.5, -0.35, 0x3f86c6], [2.2, 0.1, 0xe7c98d], [-0.1, -1.1, 0x5f9b4a]].forEach(([x, z, c], i) => { const b = box(p, 0.75, 0.34, 0.55, matte(c), x, 0.17, z, 0.07); b.rotation.y = 0.3 * i; }); N(3, i => line(p, [-0.9 + i * 0.22, 0.04, 1.75 + i * 0.05], [0.9 + i * 0.22, 0.04, 1.95 + i * 0.05], matte(0xd9b27a), 0.03)); }, { elev: 0.6, look: [0.2, 0.5, 0.3], view: [6.4, 5] }),
  'clay-make': one(p => { clay(p, 'jupiter', -0.7, 0.95, 0, 0.95); const s = tube(p, [[0.7, 0.1, 0.9], [1.5, 0.1, 0.75], [2.3, 0.1, 0.95]], 0.09, matte(0xa8603a)); tube(p, [[0.65, 0.09, 1.35], [1.45, 0.09, 1.2], [2.25, 0.09, 1.4]], 0.08, matte(0xc79a6c)); box(p, 0.7, 0.3, 0.5, matte(0xa8603a), 1.5, 0.15, 0.1, 0.07).rotation.y = 0.4; ball(p, 2.2, 0.12, 0.35, 0.2, 0.12, 0.14, matte(0xc2452e)); }, { elev: 0.42, look: [0.5, 0.7, 0.4], view: [6, 4.6] }),
  'clay-row': one(p => { const L8 = [['mercury', 0.17], ['venus', 0.3], ['earth', 0.32], ['mars', 0.22], ['jupiter', 0.86], ['saturn', 0.66], ['uranus', 0.46], ['neptune', 0.45]]; box(p, 11.6, 0.18, 1.5, matte(0xc79a62), 0.2, 0.09, 0, 0.05); let x = -5.1; const at = {}; for (const [n, r] of L8) { const w = n === 'saturn' ? r * 1.75 : r; x += w; cyl(p, 0.035, 0.035, 1.5 - r + 0.1, matte(0xd9b27a), x, 0.18 + (1.5 - r) / 2, 0); clay(p, n, x, 1.55, 0, r); const c = grp(p, x, 0.3, 0.62); box(c, 0.62, 0.26, 0.04, matte(0xffffff), 0, 0, 0, 0.01); at[n] = [x, 0.3, 0.62]; x += w + 0.24; } return at; }, { elev: 0.14, turn: 0, view: [13, 5], look: [0.2, 1.3, 0], px: 150 }),
  // ── 융합 읽기
  'galileo': one(p => galileo(p), { elev: 0.16, turn: -0.35, view: [8, 6.4], look: [0, 1.9, 0] }),
  'stele': one(p => stele(p), { elev: 0.05, turn: -0.16, view: [4.6, 5.4], look: [0, 2.2, 0], px: 300 }),
  // ── 별자리 통
  'can-1': one(p => { mesh(p, new THREE.CircleGeometry(1.9, 90), matte(0xffffff, { map: starPaper(), side: THREE.DoubleSide }), 0, 0.03, 0).rotation.x = -H; pencil(p, 2.1, 0.16, 0.5, 2.3, 0.11, 0xf5f1e6).rotation.z = 0.5; }, { elev: 0.95, turn: 0, view: [6, 5], look: [0.3, 0, 0] }),
  'can-2': one(p => { box(p, 4.4, 0.24, 4.2, matte(0xdcc39a), 0, 0.1, 0, 0.06); mesh(p, new THREE.CircleGeometry(1.9, 90), matte(0xffffff, { map: starPaper(), side: THREE.DoubleSide }), 0, 0.24, 0).rotation.x = -H; const [a, b] = starAt(4), g = grp(p, a * 1.9, 0.22, -b * 1.9); g.rotation.set(0.12, 0, -0.42); cyl(g, 0.035, 0.004, 0.8, metal(0xb8c1ca), 0, 0.4, 0); cyl(g, 0.17, 0.12, 0.95, paint(0xc2452d), 0, 1.25, 0); }, { elev: 0.85, turn: 0, view: [6, 5.4], look: [0, 0.4, 0] }),
  'can-3': one(p => { const g = grp(p, 0, 0, 0); lathe(g, [[1.05, 0], [1.1, 0.02], [1.47, 2.52]], matte(0xf4efe2, { side: THREE.DoubleSide })); mesh(g, new THREE.CircleGeometry(1.44, 90), matte(0x23262b, { side: THREE.DoubleSide }), 0, 2.56, 0).rotation.x = -H; lathe(g, [[1.44, 2.57], [1.5, 2.54], [1.44, 2.05]], matte(0x23262b, { side: THREE.DoubleSide })); hoop(g, 0, 2.22, 0, 1.475, 0.04, paint(0xd9a441)); [...Array(7).keys(), -1].forEach(i => { const [a, b] = starAt(i); cyl(g, i === 3 ? 0.03 : 0.045, i === 3 ? 0.03 : 0.045, 0.01, matte(0xf4efe2), -a * 1.4, 2.57, -b * 1.4, 20); }); return { band: [1.35, 2.25, 0.6], paper: [0, 2.6, 0.4], cup: [0.9, 1.0, 0.9] }; }, { elev: 0.62, turn: 0, view: [5.4, 5.2], look: [0, 1.3, 0] }),
  'can-4': one(p => { night(p, 0.75); box(p, 0.12, 5.2, 5.2, matte(0x2c3a5e), 3.2, 2.6, 0, 0.02); const t = starPaper(true), m = mesh(p, new THREE.CircleGeometry(1.9, 90), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.96, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), 3.12, 2.6, 0); m.rotation.y = -H; const g = grp(p, -1.6, 2.6, 0); g.rotation.z = -H; lathe(g, [[0.6, -0.72], [0.85, 0.8]], matte(0xf4efe2, { side: THREE.DoubleSide })); cyl(g, 0.87, 0.86, 0.22, matte(0x23262b), 0, 0.76, 0); hoop(g, 0, 0.66, 0, 0.88, 0.03, paint(0xd9a441)); cyl(g, 0.34, 0.34, 1.7, paint(0x3f6b8f), 0, -1.6, 0); cyl(g, 0.5, 0.36, 0.45, paint(0x2f4a63), 0, -0.72, 0); const c = mesh(p, new THREE.CylinderGeometry(1.95, 0.85, 3.9, 60, 1, true), new THREE.MeshBasicMaterial({ color: 0xffeeb0, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }), 1.12, 2.6, 0); c.rotation.z = -H; c.userData.noShadow = true; return { wall: [3.1, 4.6, 1], can: [-1.6, 3.4, 0.4], lamp: [-3.3, 2.8, 0.3] }; }, { elev: 0.22, turn: -0.75, view: [9, 7.6], look: [0, 2.4, 0], ground: 0 }),
};
