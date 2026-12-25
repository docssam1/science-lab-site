// 4-1 2단원 「물의 상태 변화」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-water.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const { beaker, pool, ice, drop, dish, bottle, scale, ball, dew, steam, bubbles, seed } = A;
const PI = Math.PI, H = PI / 2;
const hoop = (p, x, y, z, r, t, mat) => { const m = torus(p, r, t, mat, x, y, z); m.rotation.x = H; return m; };
const one = (build, o = {}) => ({ elev: 0.36, turn: 0, px: 230, view: [6, 6], look: [0, 1.2, 0], ground: 0.2, ...o, build });

// 저울 위의 병. level은 물(얼음) 높이, mark는 얼리기 전 물 높이를 표시한 빨간 줄
const weigh = (o, lift = 0) => one(p => { const s = scale(p); bottle(p, 0, s.top, 0, o); return { lcd: s.lcd, mark: [0.74, s.top + (o.mark || o.level), 0], top: [0.7, s.top + o.level, 0], in: [0.35, s.top + o.level * 0.45, 0.6] }; }, { elev: 0.2, view: [6, 7], look: [0, 1.7, 0] });
// 얼음물이 든 뚜껑 있는 컵
const iced = (p, y, { wet, lid = true, color = A.W.water, top = A.W.top } = {}) => { const g = beaker(p, 0, y, 0, { r: 1, h: 2.1, marks: false, spout: false }); pool(g, 0.95, 0.1, 1.4, { color, top }); for (let i = 0; i < 5; i++) ice(g, 0.5 * Math.cos(i * 1.26), 1.36 + 0.06 * (i % 2), 0.5 * Math.sin(i * 1.26), 0.5, { rot: [0.1 * i, i * 0.6, 0.08] });
  if (lid) { box(g, 2.3, 0.1, 2.2, glass(0x9fbecb, 0.75), 0, 2.16, 0, 0.03); } if (wet) dew(g, 1.0, 0.16, 1.45, 46); return g; };
const wetRing = (p, y, r) => { const m = cyl(p, r, r, 0.03, glass(0x5fb9e4, 0.6), 0, y, 0); m.renderOrder = 1; };
// 물 모으는 장치. n 단계까지 만든 모습. cutaway면 앞을 잘라 속이 보인다.
const collector = (p, n, { run = false } = {}) => {
  const c = 0xf0eadb, r = 2.05;
  const shell = lathe(p, [[0, 0.06], [1.45, 0.06], [1.7, 0.16], [2.0, 1.9], [r + 0.06, 1.98], [2.12, 1.94], [1.8, 0.08], [1.5, 0], [0, 0]], glass(0xb9dcea, 0.36)); shell.renderOrder = 1; hoop(p, 0, 1.97, 0, r + 0.02, 0.04, glass(0x86b7cc, 0.95)).renderOrder = 7;
  if (n >= 2) { const w = lathe(p, [[0, 0.09], [1.42, 0.09], [1.67, 0.19], [1.74, 0.62], [0, 0.62]], new THREE.MeshPhysicalMaterial({ color: 0xe2a64b, roughness: 0.1, transparent: true, opacity: 0.7, depthWrite: false, clearcoat: 1 })); w.renderOrder = 2; cyl(p, 1.73, 1.73, 0.015, glass(0xf0c987, 0.85), 0, 0.62, 0).renderOrder = 3; }
  const cup = grp(p, 0, 0.09, 0); lathe(cup, [[0, 0.03], [0.5, 0.03], [0.62, 0.92], [0.66, 0.92], [0.55, 0], [0, 0]], matte(0xffffff, { side: THREE.DoubleSide })).renderOrder = 4; if (run) { cyl(cup, 0.565, 0.565, 0.015, glass(0x5fb9e4, 0.95), 0, 0.42, 0).renderOrder = 5; }
  if (n >= 3) { const sag = n >= 4 ? 0.5 : 0.04; const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push([t * (r + 0.05), 2.0 - sag * (1 - t) ** 1.25]); } const f = lathe(p, pts, glass(0xa9cfde, 0.4)); f.renderOrder = 8; hoop(p, 0, 1.86, 0, r + 0.06, 0.055, paint(0xb4512e)).renderOrder = 9; lathe(p, [[r + 0.05, 2.0], [r + 0.1, 1.8], [r + 0.14, 1.55]], glass(0xa9cfde, 0.5)).renderOrder = 8;
    if (n >= 4) ball(p, 0, 2.0 - sag + 0.17, 0, 0.18, 0.18, 0.18, paint(0x7b3446)).renderOrder = 10; if (run) { for (let i = 0; i < 26; i++) { const t = 0.12 + 0.8 * Math.sqrt(seed(i + 3)), a = i * 2.4; drop(p, t * r * Math.cos(a), 1.9 - sag * (1 - t) ** 1.25 - 0.02, t * r * Math.sin(a), 0.065); } drop(p, 0, 1.32, 0, 0.1); drop(p, 0, 1.12, 0, 0.09); } }
  return { bowl: [-1.92, 1.2, 0.3], cup: [-0.55, 0.85, 0.3], water: [1.35, 0.5, 0.9], film: [1.3, 1.92, 0.6], ball: [0.14, 1.75, 0], drop: [0.09, 1.32, 0] };
};

export const SCENES = {
  // ── 단원 열기 사진 자리(바탕까지 채운 그림)
  'opener': { bleed: true, elev: 0.2, turn: -0.16, px: 200, view: [9.4, 7.6], look: [0, 1.9, 0], ground: 0, build: p => {
    box(p, 40, 0.4, 30, matte(0xc99a63, { roughness: 0.55 }), 0, -0.2, 9, 0.05); for (let i = -4; i <= 9; i++) box(p, 40, 0.01, 0.03, matte(0xa87a48), 0, 0.006, i * 1.1, 0); const wall = mesh(p, new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ color: 0xdfe9df, toneMapped: false }), 0, 10, -7); wall.userData.noShadow = true;
    const g = grp(p, -1.95, 0, -0.2); g.scale.setScalar(1.45); iced(g, 0, { wet: true, lid: false }); wetRing(g, 0.02, 1.16);
    const d = dish(p, 2.35, 1.1, 1.65); pool(d, 1.5, 0.05, 0.16); [[-0.55, 0.1, 0.2], [0.5, 0.45, 0.8], [0.35, -0.65, 1.3]].forEach(([x, z, a]) => ice(d, x, 0.56, z, 0.9, { rot: [0, a, 0] })); ice(d, -0.05, 1.32, -0.05, 0.85, { rot: [0.1, 0.4, 0.05] });
    const k = grp(p, 2.2, 0, -2.6); k.scale.setScalar(1.25); lathe(k, [[0, 0], [1.05, 0], [1.1, 0.1], [1.02, 1.0], [0.72, 1.75], [0.5, 1.85], [0, 1.88]], paint(0x2f6b4a)); ball(k, 0, 1.98, 0, 0.14, 0.14, 0.14, paint(0xe6a63c)); tube(k, [[0.9, 0.8, 0], [1.35, 1.0, 0], [1.5, 1.5, 0], [1.75, 1.68, 0]], 0.14, paint(0x2f6b4a)); tube(k, [[-0.75, 1.6, 0], [-1.2, 2.0, 0], [-1.55, 1.4, 0], [-1.02, 0.7, 0]], 0.09, paint(0x5b5140)); steam(k, 1.9, 1.85, 0, 18, 0.95, 0xffffff); } },

  // ── 물의 세 가지 상태
  'ice': one(p => { ice(p, 0, 0.7, 0, 1.4, { rot: [0, 0.6, 0] }); }, { ground: 0.12 }),
  'water': one(p => { const b = beaker(p, 0, 0, 0, { r: 0.95, h: 2.1 }); pool(b, 0.9, 0.09, 1.25); }),
  'dish-ice': one(p => { dish(p, 0, 0); ice(p, 0, 0.62, 0, 1.1, { rot: [0, 0.5, 0] }); }, { elev: 0.5 }),
  'dish-water': one(p => { const d = dish(p, 0, 0); pool(d, 1.36, 0.05, 0.2); }, { elev: 0.5 }),
  'dish-dry': one(p => { dish(p, 0, 0); }, { elev: 0.5 }),
  'towel-wet': one(p => { A.towel(p); }, { elev: 0.12, turn: 0.2, look: [0.3, 1.8, 0], view: [9, 6] }),
  'towel-dry': one(p => { A.towel(p, { wet: false }); }, { elev: 0.12, turn: 0.2, look: [0.3, 1.8, 0], view: [9, 6] }),
  'icicle': one(p => { A.icicles(p); }, { elev: 0.08, turn: 0.16, view: [8, 6], look: [0, 2.4, 0], ground: 0 }),
  'icicle-melt': one(p => { A.icicles(p, { dripping: true }); }, { elev: 0.08, turn: 0.16, view: [8, 6], look: [0, 2.4, 0], ground: 0 }),
  'tray': one(p => { box(p, 4.0, 0.72, 2.3, paint(0x8fb9a2), 0, 0.36, 0, 0.12); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { box(p, 0.82, 0.05, 0.86, matte(0x5f8f76), -1.42 + i * 0.95, 0.73, -0.5 + j * 1.0, 0.02); if (!(i === 3 && j === 1)) ice(p, -1.42 + i * 0.95, 0.66, -0.5 + j * 1.0, 0.72); } ice(p, 2.5, 0.36, 1.2, 0.72, { rot: [0, 0.5, 0] }); }, { elev: 0.62, turn: -0.3, view: [8, 6], look: [0, 0.4, 0] }),
  'leaf': one(p => { for (const [a, l, w, x] of [[0.5, 3.4, 0.34, 0], [-0.35, 2.8, 0.28, -0.3], [0.95, 2.6, 0.26, 0.3], [-0.9, 2.2, 0.24, -0.5]]) { const s = new THREE.Shape(); s.moveTo(-w * 0.5, 0); s.quadraticCurveTo(-w * 1.3, l * 0.5, 0, l); s.quadraticCurveTo(w * 1.3, l * 0.5, w * 0.5, 0); const geo = new THREE.ShapeGeometry(s, 24), q = geo.attributes.position; for (let i = 0; i < q.count; i++) { const t = q.getY(i) / l; q.setZ(i, 0.6 * t * t + 0.25 * Math.abs(q.getX(i))); } geo.computeVertexNormals(); const g = grp(p, x, 0, 0); g.rotation.z = -a; mesh(g, geo, paint([0x4b8f4a, 0x5ca455, 0x3f7f45, 0x6bb163][Math.round(l * 5) % 4], { side: THREE.DoubleSide })); line(g, [0, 0.1, 0.03], [0, l * 0.9, 0.52], matte(0xa9d49a), 0.018); for (let i = 0; i < 5; i++) { const t = 0.32 + i * 0.13; drop(g, (seed(i + l) - 0.5) * w * 1.2, l * t, 0.6 * t * t + 0.16, 0.075 + 0.04 * seed(i)); } } }, { elev: 0.3, view: [8, 6], look: [0.2, 1.5, 0], ground: 0 }),
  'glasses': one(p => { for (const k of [-1, 1]) { const g = grp(p, k * 1.12, 1.0, 0); const lens = cyl(g, 0.86, 0.86, 0.05, new THREE.MeshPhysicalMaterial({ color: 0xdbe4e6, roughness: 0.95, transparent: true, opacity: 0.88 }), 0, 0, 0); lens.rotation.x = H; torus(g, 0.9, 0.09, paint(0x5b3b26), 0, 0, 0); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.72 * Math.sqrt(seed(i + (k > 0 ? 40 : 3))); drop(g, r * Math.cos(a), r * Math.sin(a), 0.05, 0.04 + 0.035 * seed(i)); } line(p, [k * 2.0, 1.2, 0], [k * 2.05, 1.1, -2.3], paint(0x5b3b26), 0.07); } tube(p, [[-0.26, 1.15, 0], [0, 1.32, 0.05], [0.26, 1.15, 0]], 0.07, paint(0x5b3b26)); }, { elev: 0.22, turn: 0.2, look: [0, 0.9, 0], ground: 0 }),

  // ── 얼 때와 녹을 때
  'weigh-water': weigh({ level: 1.4, mark: 1.4 }),
  'weigh-ice': weigh({ level: 1.58, mark: 1.4, frozen: true }),
  'weigh-ice-only': weigh({ level: 1.58, mark: 1.58, frozen: true }),
  'weigh-melted': weigh({ level: 1.4, mark: 1.58 }),
  'pipe': one(p => { for (const k of [-1, 1]) { const m = cyl(p, 0.5, 0.5, 2.2, metal(0xb87a4b, { roughness: 0.35 }), k * 1.72, 1, 0); m.rotation.z = H; torus(p, 0.53, 0.07, metal(0x9a6238), k * 2.8, 1, 0).rotation.y = H; } const mid = lathe(p, [[0.5, -0.65], [0.62, -0.35], [0.7, 0], [0.62, 0.35], [0.5, 0.65]], metal(0xb87a4b, { roughness: 0.35, side: THREE.DoubleSide }), 0, 1, 0); mid.rotation.z = H;
    const s = new THREE.Shape(); [[-0.62, 0], [-0.3, 0.12], [-0.12, 0.05], [0.1, 0.2], [0.3, 0.07], [0.66, 0.02], [0.28, -0.08], [0.08, -0.16], [-0.14, -0.05], [-0.34, -0.12]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const crack = mesh(p, new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: 0x33241a }), 0, 1.08, 0.72); crack.userData.noShadow = true; for (const [x, y, q] of [[-0.18, 1.1, 0.2], [0.14, 1.12, 0.24], [0.38, 1.07, 0.15]]) ice(p, x, y, 0.72, q, { rot: [0.4, 0.5, 0.3] }); return { crack: [0.3, 1.2, 0.75] }; }, { elev: 0.25, view: [8, 4], look: [0, 1, 0] }),
  'tube-full': one(p => { stick(p, 3.16); return { top: [0.45, 3.16, 0.2], ice: [0.45, 1.4, 0.2] }; }, { elev: 0.14, view: [4, 6], look: [0, 1.8, 0] }),
  'tube-melt': one(p => { stick(p, 2.84, true); return { gap: [0.4, 3.08, 0.2], top: [0.45, 2.84, 0.2] }; }, { elev: 0.14, view: [4, 6], look: [0, 1.8, 0] }),
  'float-ice': one(p => { const b = beaker(p, 0, 0, 0, { r: 1.25, h: 2.4, marks: false }); pool(b, 1.19, 0.09, 1.5); ice(b, -0.42, 1.42, 0.2, 0.78, { rot: [0.05, 0.4, 0.06] }); ice(b, 0.5, 1.42, -0.1, 0.72, { rot: [-0.05, 0.9, -0.05] }); return { ice: [0.6, 1.6, 0.3], water: [0.9, 0.7, 0.7] }; }, { elev: 0.2 }),
  'rock-water': one(p => rock(p, 0), { elev: 0.32, turn: -0.15, view: [8, 5], look: [0, 1, 0] }),
  'rock-ice': one(p => rock(p, 1), { elev: 0.32, turn: -0.15, view: [8, 5], look: [0, 1, 0] }),
  'seokbinggo': one(p => {
    const R = 2.5, L = 4.6, stone = matte(0xb9b2a4), arch = (r, d, mat, z) => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, PI, false); s.lineTo(-r + 0.34, 0); s.absarc(0, 0, r - 0.34, PI, 0, true); s.closePath(); const geo = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 40 }); return mesh(p, geo, mat, 0, 0.3, z); };
    for (let i = 0; i < 5; i++) arch(R, 0.72, stone, -L + i * 0.92); const s = new THREE.Shape(); s.absarc(0, 0, R + 0.8, 0, PI, false); s.lineTo(-R - 0.8, -0.35); s.lineTo(-R, -0.35); s.lineTo(-R, 0); s.absarc(0, 0, R, PI, 0, true); s.lineTo(R, -0.35); s.lineTo(R + 0.8, -0.35); s.closePath(); mesh(p, new THREE.ExtrudeGeometry(s, { depth: L - 0.2, bevelEnabled: false, curveSegments: 48 }), matte(0x7fa35c), 0, 0.3, -L); const s2 = s.clone(); mesh(p, new THREE.ShapeGeometry(s2, 48), matte(0xa77d55), 0, 0.3, -0.18);
    box(p, 6.6, 0.3, L + 0.6, matte(0xa39b8b), 0, 0.1, -L / 2 + 0.2, 0.04); box(p, 0.5, 0.06, L + 0.7, matte(0x4b4338), 1.75, 0.26, -L / 2 + 0.2, 0.01); box(p, 0.42, 0.02, L + 0.7, glass(0x5fb9e4, 0.95), 1.75, 0.3, -L / 2 + 0.2, 0);
    box(p, 3.1, 0.14, 3.0, matte(0xd9b765), -0.3, 0.32, -1.7, 0.05); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) box(p, 0.92, 0.72, 0.9, new THREE.MeshPhysicalMaterial({ color: 0xc9e8f4, roughness: 0.2, clearcoat: 1 }), -1.28 + i * 0.98, 0.76 + j * 0.78, -0.75 - j * 0.15, 0.06); for (let i = 0; i < 60; i++) line(p, [-1.8 + seed(i) * 3.0, 1.96 + seed(i + 9) * 0.1, -0.3 - seed(i + 4) * 1.1], [-1.8 + seed(i) * 3.0 + (seed(i + 20) - 0.5) * 0.8, 1.98 + seed(i + 31) * 0.12, -0.3 - seed(i + 4) * 1.1 + (seed(i + 50) - 0.5) * 0.5], matte(0xd9b765), 0.03);
    box(p, 0.56, 0.9, 0.56, stone, 0, 3.7, -2.2, 0.04); box(p, 0.8, 0.14, 0.8, stone, 0, 4.2, -2.2, 0.03); return { vent: [0.3, 4.0, -2.0], straw: [-1.2, 2.05, -0.5], ice: [-1.6, 1.0, -0.3], drain: [1.75, 0.32, 0.3], soil: [2.6, 2.3, -0.1], stone: [1.75, 1.85, 0] }; }, { elev: 0.24, turn: -0.3, px: 190, view: [11, 8], look: [0, 1.8, -1.6] }),

  // ── 증발과 끓음
  'evap-start': one(p => jars(p, 1.5, 1.5), { elev: 0.2, view: [8, 5] }),
  'evap-end': one(p => jars(p, 0.95, 1.46), { elev: 0.2, view: [8, 5] }),
  'puddle': one(p => { const b = beaker(p, 0, 0, 0, { r: 1.1, h: 2.3 }); pool(b, 1.05, 0.09, 1.3); return { top: [0.2, 1.3, 0.6], mid: [0.6, 0.7, 0.8] }; }, { elev: 0.2 }),
  'persimmon': one(p => { for (const x of [-2.6, 2.6]) cyl(p, 0.08, 0.1, 3.9, matte(0x8b6239), x, 1.95, 0); line(p, [-2.7, 3.75, 0], [2.7, 3.75, 0], matte(0x8b6239), 0.07); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = -1.8 + i * 1.2, y = 3.0 - j * 0.98; line(p, [x, 3.75, 0], [x, y, 0], matte(0xcdb27c), 0.02); ball(p, x, y - 0.24, 0, 0.38, 0.33, 0.38, paint([0xd9742a, 0xc65f22, 0xb5531f][j], { roughness: 0.5 })); for (let k = 0; k < 4; k++) { const l = ball(p, x + 0.13 * Math.cos(k * H), y + 0.07, 0.13 * Math.sin(k * H), 0.17, 0.035, 0.09, matte(0x7a6a3a)); l.rotation.y = -k * H; } } }, { elev: 0.1, turn: 0.15, view: [9, 6], look: [0.4, 1.9, 0] }),
  'salt': one(p => { box(p, 5.2, 0.3, 3.4, matte(0x9b7a52), 0, 0.15, 0, 0.06); box(p, 4.8, 0.05, 3.0, new THREE.MeshPhysicalMaterial({ color: 0x9fd2e6, roughness: 0.06, clearcoat: 1 }), 0, 0.3, 0, 0.02); for (const [x, z, s] of [[-1.3, -0.3, 0.9], [1.2, 0.3, 1]]) { const m = mesh(p, new THREE.ConeGeometry(0.95 * s, 1.0 * s, 48, 8), matte(0xffffff, { roughness: 1 }), x, 0.32 + 0.5 * s, z); for (let i = 0; i < 30; i++) box(p, 0.09, 0.09, 0.09, matte(0xf4f7f8), x + (seed(i) - 0.5) * 2.2 * s, 0.36, z + (seed(i + 50) - 0.5) * 1.6 * s, 0.01); } }, { elev: 0.45, turn: -0.25, view: [8, 5], look: [0, 0.4, 0] }),
  'boil-start': one(p => boil(p, 1.7, 0), { elev: 0.2, view: [7, 9], look: [0, 2.8, 0] }),
  'boil-on': one(p => boil(p, 1.62, 1), { elev: 0.2, view: [7, 9], look: [0, 2.8, 0] }),
  'boil-after': one(p => boil(p, 1.15, 2), { elev: 0.2, view: [7, 9], look: [0, 2.8, 0] }),
  'kettle': one(p => { lathe(p, [[0, 0], [1.2, 0], [1.26, 0.12], [1.18, 1.05], [0.8, 1.72], [0.55, 1.82], [0, 1.86]], metal(0xc4ccd4, { roughness: 0.22 })); ball(p, 0, 1.98, 0, 0.15, 0.15, 0.15, paint(0x3a3732)); tube(p, [[1.0, 0.75, 0], [1.5, 0.95, 0], [1.72, 1.45, 0], [2.0, 1.62, 0]], 0.15, metal(0xc4ccd4, { roughness: 0.22 })); tube(p, [[-0.8, 1.55, 0], [-1.0, 2.35, 0], [0, 2.75, 0], [1.0, 2.35, 0], [0.8, 1.55, 0]], 0.08, paint(0x3a3732)); steam(p, 2.75, 1.85, 0, 20, 1.15); return { gap: [2.2, 1.68, 0], mist: [2.95, 2.7, 0], in: [0.4, 1.1, 1.0] }; }, { elev: 0.14, view: [8, 7], look: [0.6, 1.7, 0] }),

  // ── 응결
  'chill-before': one(p => { const s = scale(p); iced(p, s.top, {}); return { lcd: s.lcd, side: [1, s.top + 0.9, 0.1], lid: [1.1, s.top + 2.16, 0.4] }; }, { elev: 0.2, view: [6, 6], look: [0, 1.5, 0] }),
  'chill-after': one(p => { const s = scale(p); iced(p, s.top, { wet: true }); wetRing(p, s.top + 0.01, 1.2); return { lcd: s.lcd, side: [0.95, s.top + 0.9, 0.3], lid: [1.1, s.top + 2.16, 0.4] }; }, { elev: 0.2, view: [6, 6], look: [0, 1.5, 0] }),
  'cup-warm': one(p => { const g = beaker(p, 0, 0, 0, { r: 1, h: 2.1, marks: false, spout: false }); pool(g, 0.95, 0.1, 1.4); }, { elev: 0.2 }),
  'cup-cold': one(p => { iced(p, 0, { wet: true, lid: false }); wetRing(p, 0.01, 1.18); }, { elev: 0.2 }),
  'cup-dyed': one(p => { iced(p, 0, { wet: true, lid: false, color: 0xd9632f, top: 0xf0a077 }); wetRing(p, 0.01, 1.18); return { dew: [0.9, 0.95, 0.45], in: [-0.4, 0.8, 0.9] }; }, { elev: 0.2 }),
  'pot-lid': one(p => { cyl(p, 1.5, 1.45, 1.3, metal(0xc4ccd4, { roughness: 0.3 }), 0, 0.68, 0); cyl(p, 1.42, 1.42, 0.03, glass(0x5fb9e4, 0.95), 0, 1.24, 0); hoop(p, 0, 1.34, 0, 1.5, 0.07, metal(0xb4bdc6)); for (const k of [-1, 1]) tube(p, [[k * 1.45, 1.0, 0.3], [k * 1.95, 1.02, 0.3], [k * 1.95, 1.02, -0.3], [k * 1.45, 1.0, -0.3]], 0.08, paint(0x3a3732)); const l = grp(p, 0.5, 2.6, -0.3); l.rotation.set(-1.0, 0, 0.18); cyl(l, 1.52, 1.52, 0.09, metal(0xd5dbe0, { roughness: 0.25 }), 0, 0, 0); hoop(l, 0, 0, 0, 1.52, 0.07, metal(0xb4bdc6)); for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 1.35 * Math.sqrt(i / 34); drop(l, r * Math.cos(a), -0.08, r * Math.sin(a), 0.07 + 0.05 * seed(i)); } return { dew: [1.2, 2.5, 0.1] }; }, { elev: 0.25, view: [7, 6], look: [0, 1.6, 0] }),
  'can-cold': one(p => { P.can.alu(p, 0, 0, 0); dew(p, 0.55, 0.2, 1.1, 34, 0.045); }, { view: [4, 4], look: [0, 0.6, 0], elev: 0.2 }),

  // ── 물을 얻는 장치
  'col-1': one(p => { collector(p, 1); }, { elev: 0.42, view: [7, 5], look: [0, 0.9, 0] }),
  'col-2': one(p => { collector(p, 2); }, { elev: 0.42, view: [7, 5], look: [0, 0.9, 0] }),
  'col-3': one(p => { collector(p, 3); }, { elev: 0.42, view: [7, 5], look: [0, 0.9, 0] }),
  'col-4': one(p => { collector(p, 4); }, { elev: 0.42, view: [7, 5], look: [0, 0.9, 0] }),
  'collector': one(p => collector(p, 4, { run: true }), { ground: 0, elev: 0.16, px: 260, view: [7, 5], look: [0, 1, 0] }),
  'fognet': one(p => { box(p, 9, 0.3, 4, matte(0xb79a6d), 0, -0.15, 0, 0.1); for (const x of [-2.6, 2.6]) { cyl(p, 0.09, 0.11, 4.4, matte(0x8b6239), x, 2.2, 0); line(p, [x, 3.9, 0], [x * 1.35, 0, 1.2], matte(0x5b5140), 0.02); } const m = matte(0x5f8f76); for (let i = 0; i <= 26; i++) line(p, [-2.55 + i * 5.1 / 26, 1.35, 0], [-2.55 + i * 5.1 / 26, 4.1, 0], m, 0.014); for (let j = 0; j <= 14; j++) line(p, [-2.55, 1.35 + j * 2.75 / 14, 0], [2.55, 1.35 + j * 2.75 / 14, 0], m, 0.014); for (let i = 0; i < 60; i++) drop(p, -2.4 + 4.8 * seed(i), 1.4 + 2.6 * seed(i + 70), 0.05, 0.05 + 0.03 * seed(i + 9));
    const gut = lathe(p, [[0.16, -2.7], [0.19, -2.7], [0.19, 2.7], [0.16, 2.7]], paint(0x8a7f6c, { side: THREE.DoubleSide }), 0, 1.15, 0.06); gut.rotation.z = H + 0.03; tube(p, [[2.6, 1.2, 0.06], [2.95, 1.1, 0.2], [3.1, 0.9, 0.4]], 0.08, paint(0x8a7f6c)); cyl(p, 0.62, 0.55, 0.95, paint(0x2f6b4a), 3.15, 0.48, 0.5); cyl(p, 0.56, 0.56, 0.02, glass(0x5fb9e4, 0.95), 3.15, 0.95, 0.5); drop(p, 3.12, 1.12, 0.45, 0.07); for (let i = 0; i < 46; i++) A.cloud(p, -4.1 + 3.4 * seed(i + 5), 1.2 + 2.7 * seed(i + 33), 0.5, 1.5, 0.22); return { net: [1.2, 3.4, 0.1], gutter: [1.4, 1.1, 0.25], bucket: [3.5, 0.5, 0.9], fog: [-3.6, 2.5, 0.4] }; }, { elev: 0.14, turn: 0.08, px: 200, view: [11, 7], look: [0, 1.9, 0] }),
};

// 튜브형 얼음과자
function stick(p, top, melted) { const c = melted ? 0xe8703a : 0xf0a25c; const g = grp(p, 0, 0.05, 0); box(g, 0.98, top - 0.1, 0.5, new THREE.MeshPhysicalMaterial({ color: c, roughness: melted ? 0.08 : 0.55, transparent: true, opacity: melted ? 0.8 : 0.96, clearcoat: 1 }), 0, top / 2, 0, 0.14).renderOrder = 2;
  box(g, 1.1, 3.35, 0.62, glass(0xb9dcea, 0.3), 0, 1.66, 0, 0.18).renderOrder = 3; for (const y of [0.02, 3.36]) box(g, 1.2, 0.18, 0.3, paint(0xb4512e), 0, y, 0, 0.04); for (const k of [-1, 1]) line(g, [k * 0.55, 0.15, 0], [k * 0.55, 3.2, 0], glass(0x86b7cc, 0.9), 0.02).renderOrder = 4; }
// 바위틈의 물과 얼음
function rock(p, iced2) { const w = iced2 ? 0.62 : 0.36, mat = matte(0x9b948a, { flatShading: true }), half = k => { const geo = new THREE.IcosahedronGeometry(1.75, 3), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(a, i), n = 1 + 0.13 * Math.sin(v.x * 3.1 + 1) * Math.cos(v.y * 2.7) + 0.08 * Math.sin(v.z * 4.3 + v.x * 2); v.multiplyScalar(n); v.x = k * Math.max(0, k * v.x); v.y = Math.max(-0.95, v.y); v.y = Math.min(1.15 + 0.1 * Math.sin(v.x * 3), v.y); a.setXYZ(i, v.x * 1.25, v.y, v.z * 0.9); } geo.computeVertexNormals(); const m = mesh(p, geo, mat, k * w / 2, 0.95, 0); m.rotation.z = iced2 ? -k * 0.07 : 0; return m; };
  half(-1); half(1); box(p, w - 0.02, iced2 ? 2.0 : 1.62, 2.1, iced2 ? new THREE.MeshPhysicalMaterial({ color: 0xcdeaf5, roughness: 0.25, clearcoat: 1 }) : new THREE.MeshPhysicalMaterial({ color: 0x5fb9e4, roughness: 0.08, clearcoat: 1 }), 0, iced2 ? 1.12 : 0.9, 0, 0.03); return { gap: [0, iced2 ? 2.1 : 1.72, 0.4] }; }
// 랩을 씌우지 않은 비커(왼쪽)와 씌운 비커(오른쪽)
function jars(p, a, b) { const g = beaker(p, -1.6, 0, 0, { r: 1.05, h: 2.3 }), q = beaker(p, 1.6, 0, 0, { r: 1.05, h: 2.3, spout: false }); pool(g, 1.0, 0.09, a); pool(q, 1.0, 0.09, b); for (const o of [g, q]) hoop(o, 0, 1.5, 0, 1.07, 0.02, matte(0xd23b2f)).renderOrder = 8; const f = lathe(q, [[0, 2.33], [1.06, 2.33], [1.1, 2.28], [1.1, 1.95]], glass(0xa9cfde, 0.55)); f.renderOrder = 9; hoop(q, 0, 2.05, 0, 1.11, 0.04, paint(0x2f6b4a)).renderOrder = 9; return { open: [-1.6, 2.3, 0], wrap: [1.6, 2.33, 0], mark: [-0.52, 1.5, 0], la: [-2.66, a, 0], lb: [2.66, b, 0] }; }
// 물 끓이기. k: 0 처음, 1 끓을 때, 2 끓인 뒤
function boil(p, y, k) { const t = A.hotplate(p), g = beaker(p, 0, t, 0, { r: 1.2, h: 2.4 }); pool(g, 1.14, 0.1, y); hoop(g, 0, 1.7, 0, 1.22, 0.02, matte(0xd23b2f)).renderOrder = 8; if (k === 1) { bubbles(g, 1.14, 0.2, y - 0.08, 46, 0.1); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.95 * Math.sqrt(seed(i)); ball(g, r * Math.cos(a), y, r * Math.sin(a), 0.16, 0.08, 0.16, glass(0xe9f7fc, 0.9)).renderOrder = 6; } steam(p, 0, t + 2.85, 0, 20, 0.9); } else if (k === 0) bubbles(g, 1.14, 0.14, 0.22, 8, 0.035); return { mark: [1.22, t + 1.7, 0], top: [1.2, t + y, 0], bub: [0.7, t + 0.8, 0.8], mist: [0.5, t + 3.9, 0], side: [1.2, t + 1.4, 0.2], above: [0.2, t + 2.75, 0] }; }
