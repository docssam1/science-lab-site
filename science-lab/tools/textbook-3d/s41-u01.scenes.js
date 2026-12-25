// 4-1 1단원 「자석의 이용」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
const { grp, box, cyl, lathe, torus, tube, line, letter, bar, disc, clip, lying, paint, matte, metal, glass, COL, mesh } = P;
const PI = Math.PI, H = PI / 2;

// 자석 끝에 매달린 클립 뭉치. (x, y, z)는 자석 아랫면 끝의 가운데
const hang = (p, x, y, z, list) => list.forEach(([dx, dz, tilt, turn, s = 0.8, dy = 0]) => { const g = grp(p, x + dx, y + dy, z + dz); g.rotation.set(0, turn, 0); const t = grp(g); t.rotation.z = tilt; clip(t, 0, -0.42 * s, 0, { s }); });
const bunch = k => [[0.0 * k, 0.28, 0.1 * k, 0.3], [0.16 * k, 0.1, 0.3 * k, 1.1], [-0.2 * k, 0.24, -0.08 * k, -0.5], [0.24 * k, -0.12, 0.42 * k, 0.1], [-0.08 * k, -0.2, 0.02, 0.9], [-0.42 * k, 0.2, -0.14 * k, 0.5], [-0.36 * k, -0.18, -0.06 * k, -0.7]];
const second = (p, x, y, z, k) => hang(p, x, y, z, [[0.02 * k, 0.3, 0.16 * k, 1.2, 0.8, -0.78], [0.42 * k, 0.12, 0.3 * k, 0.2, 0.8, -0.7], [-0.24 * k, 0.26, -0.2 * k, 0.6, 0.8, -0.78], [0.62 * k, -0.12, 0.55 * k, 0.5, 0.8, -0.62]]);
const barWithClips = (p, x, y) => { bar(p, x, y, 0, { len: 5, hgt: 0.62, dep: 0.76 }); for (const k of [-1, 1]) { hang(p, x + k * 2.3, y - 0.3, 0, bunch(k)); second(p, x + k * 2.3, y - 0.3, 0, k);
  for (const [dy, dz, a] of [[0.1, 0.12, 0.5], [-0.12, -0.1, -0.25]]) { const t = grp(p, x + k * 2.5, y + dy, dz); t.rotation.z = k * (H + a * 0.6); clip(t, 0, -0.32, 0, { s: 0.8, rot: [0, 0.6, 0] }); } } };

// 두 극 둘레의 나침반 바늘 방향(N극에서 나와 S극으로 들어간다). 북쪽 = 화면 위(-z)
const needle = (x, z, L) => { const f = (qx, s) => { const dx = x - qx, d = Math.hypot(dx, z) ** 3; return [s * dx / d, s * z / d]; }, a = f(-L, 1), b = f(L, -1); return Math.atan2(a[0] + b[0], -(a[1] + b[1])) * 180 / PI; };
const stick = (p, len) => { const m = matte(0xe2b878, { roughness: 0.62 }); return cyl(p, 0.1, 0.13, len, m, 0, -len / 2, 0, 28); };
// 끝에 동전 모양 자석 두 개를 붙인 나무젓가락. 원점이 자석 가운데, 막대는 아래로 뻗는다. bag이면 비닐봉지를 씌운다.
const wand = (p, { bag = false, len = 3.6 } = {}) => { const g = grp(p); const a = stick(g, len); a.position.y += 0.2; a.position.z = -0.2; a.userData.noShadow = true;
  const m = grp(g, 0, 0, 0); m.rotation.x = H; disc(m, 0, 0.02, 0, { r: 0.44, h: 0.17, up: 'N' }); disc(m, 0, 0.2, 0, { r: 0.44, h: 0.17, up: 'N' });
  for (const y of [0.16, -0.16]) box(g, 0.94, 0.2, 0.6, glass(0xffffff, 0.55), 0, y, 0.04, 0.05); box(g, 0.34, 0.34, 0.34, glass(0xffffff, 0.6), 0, -0.68, -0.2, 0.12);
  if (bag) film(g); return g; };
const film = (g, y = 0) => { const b = lathe(g, [[0, 0.78], [0.3, 0.76], [0.55, 0.62], [0.62, 0.3], [0.6, -0.5], [0.56, -1.1], [0.58, -1.5], [0.64, -1.72]], glass(0xc8e4f2, 0.36, { roughness: 0.16 }), 0, y, 0); b.scale.z = 0.72; const e = torus(g, 0.64, 0.018, matte(0x8fb7cb), 0, y - 1.72, 0); e.userData.noShadow = true; e.rotation.x = H; e.scale.y = 0.72; return b; };

const one = (build, o = {}) => ({ elev: 0.5, turn: -0.25, px: 230, view: [5, 5], look: [0, 0.7, 0], ground: 0.2, ...o, build });

export const SCENES = {
  // ── 자석 하나씩(같은 배율로 쓴다)
  'bar': { elev: 0.34, px: 260, view: [5, 3], look: [0, 0.3, 0], build: p => { bar(p, 0, 0.28, 0); } },
  'bar-flip': { elev: 0.34, px: 260, view: [5, 3], look: [0, 0.3, 0], build: p => { bar(p, 0, 0.28, 0, { flip: true }); } },
  'bar-plain': { elev: 0.34, px: 260, view: [5, 3], look: [0, 0.3, 0], build: p => { bar(p, 0, 0.28, 0, { plain: true }); return { l: [-1.3, 0.28, 0.36], m: [0, 0.28, 0.36], r: [1.3, 0.28, 0.36] }; } },
  'bar-half': { elev: 0.34, px: 260, view: [4, 3], look: [0, 0.3, 0], build: p => { bar(p, 0, 0.28, 0, { len: 1.6 }); } },
  'horseshoe': { elev: 0.34, px: 260, view: [4, 4.4], look: [0, 1, 0], build: p => { P.horseshoe(p, 0, 0.97, 0); } },
  'rod': { elev: 0.34, px: 260, view: [4.6, 3], look: [0, 0.3, 0], build: p => { P.rod(p, 0, 0.36, 0); } },
  'coin': { elev: 0.62, px: 260, view: [4, 3], look: [0, 0.2, 0], build: p => { disc(p, 0, 0.18, 0, { r: 0.86, print: true }); } },
  'ring': { elev: 0.62, px: 260, view: [4, 3], look: [0, 0.2, 0], build: p => { disc(p, 0, 0.18, 0, { r: 1.02, hole: 0.42, print: true }); } },

  // ── 자석에 붙는 물체와 붙지 않는 물체
  'o-clip': one(p => { lying(p, 0, 0, 0.7, { s: 1.7 }); }, { elev: 0.95 }),
  'o-nail': one(p => { P.nail(p); }, { elev: 0.7 }),
  'o-binder': one(p => { P.binder(p); }, { turn: 0.55, look: [0, 0.8, 0] }),
  'o-steel-can': one(p => { P.can.steel(p, 0, 0, 0); }),
  'o-alu-can': one(p => { P.can.alu(p, 0, 0, 0); }),
  'o-glass': one(p => { P.cup(p, 0, 0, 0, { mat: glass(0xb9dcec, 0.38) }); }),
  'o-eraser': one(p => { P.eraser(p); }),
  'o-chopsticks': one(p => { P.chopsticks(p); }, { elev: 0.8 }),
  'scissors': { elev: 1.05, turn: 0, px: 260, view: [6, 4], look: [0.2, 0, 0], ground: 0.2, build: p => { P.scissors(p, 0.2); return { handle: [-1.5, 0.1, 0.75], blade: [1.35, 0.1, -0.35] }; } },

  // ── 공중에 뜬 클립
  'float': { elev: 0.2, turn: -0.28, px: 210, view: [8, 9], look: [0, 3, 0], build: p => P.floatRig(p) },
  'float-far': { elev: 0.2, turn: -0.28, px: 210, view: [8, 9], look: [0, 3, 0], build: p => P.floatRig(p, { far: true }) },
  'float-paper': { elev: 0.2, turn: -0.28, px: 210, view: [8, 9], look: [0, 3, 0], build: p => P.floatRig(p, { sheet: 'paper' }) },
  'float-plastic': { elev: 0.2, turn: -0.28, px: 210, view: [8, 9], look: [0, 3, 0], build: p => P.floatRig(p, { sheet: 'plastic' }) },
  'float-glass': { elev: 0.2, turn: -0.28, px: 210, view: [8, 9], look: [0, 3, 0], build: p => P.floatRig(p, { sheet: 'glass' }) },

  // ── 자석의 극
  'pole-bar': { elev: 0.2, px: 240, view: [9, 5], look: [0, 1.2, 0], ground: 0.16, build: p => { barWithClips(p, 0, 2.05); lying(p, -0.5, 0.5, 0.5, { s: 0.8 }); lying(p, 0.6, 0.9, 2.1, { s: 0.8 }); return { l: [-2.4, 2.4, 0], m: [0, 2.4, 0], r: [2.4, 2.4, 0] }; } },
  'pole-horseshoe': { elev: 0.2, px: 240, view: [5, 6], look: [0, 1.6, 0], ground: 0.16, build: p => { P.horseshoe(p, 0, 2.95, 0, { down: true }); for (const k of [-1, 1]) { hang(p, k * 0.68, 1.78, 0, bunch(k).slice(0, 5)); hang(p, k * 0.68, 1.78, 0, [[0.1 * k, 0.2, 0.14 * k, 1, 0.8, -0.74], [-0.06 * k, 0.1, -0.05, -0.4, 0.8, -0.74]]); } } },
  'pole-coin': { elev: 0.2, px: 240, view: [5, 6], look: [0, 1.4, 0], ground: 0.16, build: p => { const d = grp(p, 0, 2.0, 0); d.rotation.z = H; disc(d, 0, 0, 0, { r: 0.82, h: 0.42, up: 'N' });
    for (const k of [-1, 1]) for (const [y, z, a, t] of [[0.45, 0.2, 0.75, 0.2], [0.1, 0.45, 0.35, 0.8], [0.05, -0.2, 0.62, -0.4], [-0.25, 0.15, 0.2, 0.3], [-0.5, 0.35, 0.08, 1.0], [-0.45, -0.2, 0.3, -0.2]]) { const g = grp(p, k * 0.24, 2 + y, z); const q = grp(g); q.rotation.z = k * a; clip(q, 0, -0.42, 0, { s: 0.8, rot: [0, t, 0] }); } } },

  // ── 방향
  'water': { elev: 0.98, turn: 0, px: 230, view: [7, 6], look: [0, 0.3, 0], build: p => { lathe(p, [[0, 0], [2.3, 0], [2.42, 0.08], [2.6, 1.0], [2.66, 1.02], [2.7, 0.98], [2.52, 0.02]], glass(0xd9eef8, 0.42));
    cyl(p, 2.5, 2.36, 0.62, new THREE.MeshPhysicalMaterial({ color: 0x8fd0ec, roughness: 0.06, transparent: true, opacity: 0.62, clearcoat: 1 }), 0, 0.36, 0); torus(p, 2.62, 0.04, glass(0x9ccde2, 0.9), 0, 1.0, 0).rotation.x = H;
    lathe(p, [[0, 0.71], [1.05, 0.71], [1.5, 0.86], [1.56, 0.86], [1.1, 0.62], [0, 0.62]], paint(0xffffff, { side: THREE.DoubleSide })); const b = grp(p, 0, 0.94, 0); b.rotation.y = -H; bar(b, 0, 0, 0, { len: 2.1, face: 'none', hgt: 0.42, dep: 0.58 });
    letter(p, 'N', 0, 1.16, -0.72, 0.5, { flat: true }); letter(p, 'S', 0, 1.16, 0.72, 0.5, { flat: true }); return { magnet: [0.29, 1.1, 0.3], dish: [1.4, 0.8, 0.5] }; } },
  'compass': { elev: 1.12, turn: 0, px: 330, view: [5, 5], look: [0, 0, 0], build: p => { P.compass(p, 0, 0, { r: 1.7 }); return { n: [0, 0.55, -0.62], s: [0, 0.55, 0.62] }; } },
  'compass-near': { elev: 1.02, turn: 0, px: 260, view: [8, 4], look: [0.9, 0, 0], build: p => { P.compass(p, -0.9, 0, { r: 1.25, deg: 90 }); bar(p, 2.35, 0.3, 0, { len: 3, flip: true, face: 'top' }); } },
  'compass-around': { elev: 1.2, turn: 0, px: 200, view: [12, 6], look: [0, 0, 0], ground: 0.2, build: p => { bar(p, 0, 0.3, 0, { len: 3.9, face: 'top', dep: 0.8 }); for (const [x, z] of [[-3, 0], [-1.75, -1.5], [0, -1.6], [1.75, -1.5], [3, 0], [1.75, 1.5], [0, 1.6], [-1.75, 1.5]]) P.compass(p, x, z, { r: 0.62, deg: needle(x, z, 1.7), letters: false }); } },

  // ── 자석과 자석
  'roller': { elev: 0.42, turn: -0.12, px: 230, view: [9.5, 4], look: [0.4, 0.4, 0], build: p => { [-2.55, -1.85, -1.15, -0.45].forEach((x, i) => P.pencil(p, x, 0.17, 0.1, 2.2, 0.17, [COL.yellow, 0x4f9ad8, 0x59b487, 0xe57f6c][i])); bar(p, -1.45, 0.63, 0, { flip: true, len: 3 }); bar(p, 2.75, 0.63, 0, { len: 3 }); return { move: [2.75, 1.5, 0], left: [-1.45, 1.25, 0] }; } },
  'tower-a': { elev: 0.24, turn: 0.2, px: 230, view: [5, 7], look: [0, 1.9, 0], build: p => P.tower(p, ['N', 'S', 'N', 'S']) },
  'tower-b': { elev: 0.24, turn: 0.2, px: 230, view: [5, 7], look: [0, 1.9, 0], build: p => P.tower(p, ['N', 'N', 'N', 'N']) },
  'tower-c': { elev: 0.24, turn: 0.2, px: 230, view: [5, 7], look: [0, 1.9, 0], build: p => P.tower(p, ['N', 'S', 'S', 'N']) },
  'tower-two': { elev: 0.3, turn: 0.2, px: 260, view: [5, 5], look: [0, 1.2, 0], build: p => P.tower(p, ['N', 'S'], { plain: true }) },

  'tower-three': { elev: 0.3, turn: 0.2, px: 260, view: [5, 6], look: [0, 1.6, 0], build: p => P.tower(p, ['N', 'S', 'N'], { plain: true }) },

  // ── 문제와 생활
  'desk-leg': { elev: 0.16, turn: -0.22, px: 200, view: [13, 8], look: [1.6, 2.4, 0], build: p => { box(p, 6.2, 0.3, 2.6, matte(COL.wood, { roughness: 0.5 }), 1, 4.9, 0, 0.05); cyl(p, 0.2, 0.2, 4.75, metal(0xb4bdc7), -1.3, 2.38, 0.5); cyl(p, 0.27, 0.27, 0.14, matte(COL.dark), -1.3, 0.07, 0.5); cyl(p, 0.2, 0.2, 4.75, metal(0xb4bdc7), 3.4, 2.38, 0.5); cyl(p, 0.27, 0.27, 0.14, matte(COL.dark), 3.4, 0.07, 0.5);
    const g = grp(p, 0.12, 1.75, 0.5); g.rotation.z = 0.12; bar(g, 0, 0, 0, { len: 2.1, hgt: 0.46, dep: 0.56 }); line(p, [1.75, 4.75, 0.5], [0.16, 1.98, 0.5]); torus(p, 0.27, 0.02, matte(COL.dark), 0.13, 1.76, 0.5).rotation.y = H; return { leg: [-1.5, 3, 0.5], thread: [1.0, 3.45, 0.5], magnet: [1.1, 1.7, 0.6], pull: [0.4, 1.1, 0.5] }; } },
  'sand': { elev: 0.72, turn: -0.25, px: 230, view: [7, 5], look: [0, 0.3, 0], build: p => { const w = matte(0xc98f55, { roughness: 0.6 }); for (const k of [-1, 1]) { box(p, 5, 0.72, 0.16, w, 0, 0.36, k * 1.5, 0.03); box(p, 0.16, 0.72, 3.1, w, k * 2.45, 0.36, 0, 0.03); } box(p, 4.9, 0.1, 3, w, 0, 0.05, 0, 0.01);
    const geo = new THREE.PlaneGeometry(4.8, 2.9, 220, 130), a = geo.attributes.position, c = []; let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647); const base = new THREE.Color(0xe6cd98), t = new THREE.Color();
    for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setZ(i, 0.07 * Math.sin(x * 2.1 + y) + 0.05 * Math.sin(y * 3.4 - x) + 0.022 * rnd()); t.copy(base).multiplyScalar(0.86 + 0.22 * rnd()); c.push(t.r, t.g, t.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); geo.computeVertexNormals(); const m = mesh(p, geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), 0, 0.5, 0); m.rotation.x = -H;
    for (const [x, z, r, tilt] of [[-1.5, 0.5, 0.4, 0.22], [-0.5, -0.6, 1.7, -0.2], [0.35, 0.55, 2.6, 0.3], [1.3, -0.35, 0.9, 0.2], [1.75, 0.8, 2.1, -0.25], [-1.7, -0.75, 2.8, 0.25]]) { const g = grp(p, x, 0.6, z); g.rotation.set(tilt, r, tilt * 0.8, 'YXZ'); clip(g, 0, 0, 0, { s: 0.95, rot: [-H, 0, 0] }); } } },
  'glass-cleaner': { elev: 0.3, turn: -0.62, px: 220, view: [7, 6.4], look: [0, 2, 0], build: p => { box(p, 4.4, 3.6, 0.1, glass(0xbfe2f1, 0.34), 0, 2.05, 0, 0.01); const f = paint(0xe9edf2); for (const k of [-1, 1]) { box(p, 0.2, 4, 0.34, f, k * 2.25, 2.05, 0, 0.04); box(p, 4.7, 0.2, 0.34, f, 0, 2.05 + k * 1.9, 0, 0.04); }
    for (const k of [-1, 1]) { const g = grp(p, -0.2, 2.1, k * 0.05); box(g, 1.7, 1.05, 0.14, matte(0xf6f3ea), 0, 0, k * 0.08, 0.05); box(g, 1.6, 0.96, 0.26, paint(k > 0 ? COL.n : COL.s), 0, 0, k * 0.28, 0.08); box(g, 1.1, 0.3, 0.42, paint(COL.dark), 0, 0, k * 0.58, 0.12); } return { inn: [-0.2, 2.1, 0.8], outt: [0.55, 2.35, -0.7] }; } },
  'recycle': { elev: 0.34, turn: -0.16, px: 180, view: [13, 9], look: [0.6, 2.4, 0], build: p => { const belt = matte(0x39434f, { roughness: 0.6 }); box(p, 7.6, 0.34, 2.2, belt, -1, 1.25, 0, 0.16); for (let i = 0; i < 9; i++) cyl(p, 0.15, 0.15, 2.3, metal(), -4.4 + i * 0.85, 1.25, 0, 32).rotation.x = H; for (const x of [-4, 2]) for (const z of [-0.9, 0.9]) box(p, 0.2, 1.1, 0.2, metal(0x8a95a2), x, 0.55, z, 0.03);
    const al = (x, z, c) => P.can.alu(p, x, 1.43, z, c); al(-4.2, 0.2, 0x35a277); P.can.steel(p, -3.0, 1.43, -0.1); al(-1.75, 0.25, 0xe08a3c); al(1.75, 0.1, 0x35a277);
    const m = grp(p, 0, 4.1, 0); two(m); for (const [x, z, a] of [[-0.75, 0.25, 0.08], [0.6, 0.1, -0.1]]) { const c = P.can.steel(p, x, 2.42, z); c.rotation.z = a; }
    for (const x of [-1.3, 1.3]) cyl(p, 0.07, 0.07, 0.8, metal(), x, 5.0, 0); box(p, 3.6, 0.16, 0.3, metal(0x8a95a2), 0, 5.42, 0, 0.03);
    const bin = grp(p, 4.15, 0, 0); for (const k of [-1, 1]) { box(bin, 1.9, 1.15, 0.1, paint(COL.s), 0, 0.58, k * 0.85, 0.03); box(bin, 0.1, 1.15, 1.7, paint(COL.s), k * 0.93, 0.58, 0, 0.03); } const f = al(3.35, 0, 0xe08a3c); f.position.set(3.55, 1.6, 0); f.rotation.z = -0.9; const f2 = al(0, 0, 0x35a277); f2.position.set(4.4, 0.35, 0.1); f2.rotation.z = 0.5;
    return { magnet: [1.5, 4.2, 0.6], steel: [-0.75, 3.0, 0.8], steelOn: [-3, 2.2, 0.5], alu: [-1.75, 2.4, 0.5], bin: [4.15, 0.5, 0.9], belt: [-3.2, 0.9, 1.2] }; function two(g) { mesh(g, new THREE.BoxGeometry(3.4, 0.62, 1.9), paint(0x55606e), 0, 0.3, 0); box(g, 3.5, 0.36, 2, paint(COL.n), 0, -0.18, 0, 0.05); } } },
  'maglev': { elev: 0.3, turn: -0.42, px: 170, view: [14, 6.5], look: [0, 1.7, 0], build: p => { const con = matte(0xc9cfd6); box(p, 11.4, 0.42, 2.1, con, 0, 1.3, 0, 0.05); for (const x of [-4.2, 0, 4.2]) { box(p, 0.62, 1.1, 1.3, con, x, 0.55, 0, 0.06); } box(p, 11.4, 0.16, 0.5, matte(0x8f98a3), 0, 1.58, 0, 0.02);
    for (let i = 0; i < 7; i++) for (const z of [-0.72, 0.72]) { box(p, 0.85, 0.16, 0.42, paint(COL.n), -4.6 + i * 1.5, 1.58, z, 0.03); if (i > 0 && i < 6) box(p, 0.85, 0.16, 0.42, paint(COL.n), -4.5 + i * 1.5, 2.02, z, 0.03); }
    const s = new THREE.Shape(); s.moveTo(-3.9, 2.1); s.lineTo(4.35, 2.1); s.quadraticCurveTo(4.75, 2.16, 4.6, 2.5); s.bezierCurveTo(4.3, 3.1, 3.4, 3.62, 2.5, 3.62); s.lineTo(-3.6, 3.62); s.quadraticCurveTo(-3.95, 3.62, -3.95, 3.3); s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.16, bevelSegments: 8, curveSegments: 36 }); geo.translate(0, 0.06, -0.75); mesh(p, geo, paint(0xf4f6f8));
    const win = paint(0x24384e, { roughness: 0.1 }); for (let i = 0; i < 6; i++) box(p, 0.82, 0.52, 0.03, win, -3.25 + i * 1.02, 3.12, 0.955, 0.012); const w = new THREE.Shape(); w.moveTo(2.85, 2.88); w.lineTo(4.0, 2.88); w.quadraticCurveTo(3.6, 3.3, 2.85, 3.38); w.closePath(); mesh(p, new THREE.ExtrudeGeometry(w, { depth: 0.02, bevelEnabled: false }), win, 0, 0, 0.955); box(p, 7.9, 0.13, 0.03, paint(COL.s), 0.05, 2.5, 0.955, 0.01);
    return { gap: [-3.95, 1.84, 0.9], train: [0, 3.7, 0.9], rail: [-4.6, 1.6, 0.95], tmag: [3.0, 2.02, 0.95], rmag: [4.4, 1.6, 0.93], front: [4.9, 2.9, 0.5] }; } },
  'life-case': { elev: 0.62, turn: -0.35, px: 230, view: [7, 5.4], look: [0, 0.8, 0], build: p => { const c = paint(0x4a92d6), inn = matte(0xdcebf8); box(p, 4, 0.16, 1.9, c, 0, 0.08, 0, 0.07); for (const k of [-1, 1]) { box(p, 4, 0.7, 0.14, c, 0, 0.36, k * 0.9, 0.05); box(p, 0.14, 0.7, 1.9, c, k * 1.95, 0.36, 0, 0.05); } box(p, 3.7, 0.04, 1.66, inn, 0, 0.17, 0, 0.01);
    [[COL.yellow, -0.35, 0.05], [0xe57f6c, 0.05, -0.04], [0x59b487, 0.42, 0.03]].forEach(([col, z, a]) => { const g = grp(p, -0.1, 0.36, z); g.rotation.y = H + a; P.pencil(g, 0, 0, 0, 2.5, 0.13, col); }); const l = grp(p, 0, 0.7, -0.93); l.rotation.x = -1.05; box(l, 4, 0.14, 1.9, c, 0, 0, 0.95, 0.06); box(l, 3.6, 0.03, 1.5, inn, 0, -0.08, 0.95, 0.01); box(l, 0.8, 0.08, 0.16, metal(), 0, -0.1, 1.78, 0.02); box(p, 0.8, 0.1, 0.17, paint(COL.n), 0, 0.73, 0.9, 0.02); return { mag: [0.1, 0.78, 0.95] }; } },
  'life-fridge': { elev: 0.24, turn: 0.34, px: 200, view: [9, 8], look: [0.6, 2.2, 0], build: p => { const c = paint(0xe8ecf1), g = grp(p); box(g, 2.5, 4.6, 0.12, c, 0, 2.35, -1.0, 0.05); for (const k of [-1, 1]) box(g, 0.14, 4.6, 2.1, c, k * 1.18, 2.35, 0, 0.05); for (const y of [0.1, 3.0, 4.6]) box(g, 2.5, 0.14, 2.1, c, 0, y, 0, 0.05);
    box(g, 2.44, 1.55, 0.2, c, 0, 3.82, 1.1, 0.07); box(g, 0.08, 0.7, 0.14, metal(), 0.95, 3.7, 1.26, 0.04); for (const y of [1.05, 2.0]) box(g, 2.2, 0.04, 1.9, glass(0xaed8ea, 0.6), 0, y, 0, 0.01); cyl(g, 0.24, 0.24, 0.7, paint(0xffffff), -0.6, 1.4, 0.2); cyl(g, 0.2, 0.2, 0.55, paint(COL.orange), 0.1, 1.33, 0.4); mesh(g, new THREE.SphereGeometry(0.24, 32, 20), paint(0xd5443c), 0.65, 1.3, 0.3); mesh(g, new THREE.SphereGeometry(0.26, 32, 20), paint(0x69b05a), -0.4, 0.43, 0.4); mesh(g, new THREE.SphereGeometry(0.24, 32, 20), paint(COL.yellow), 0.35, 0.41, 0.5);
    const d = grp(g, -1.22, 1.55, 1.08); d.rotation.y = -2.2; box(d, 2.44, 2.75, 0.2, c, 1.22, 0, 0.02, 0.07); for (const k of [-1, 1]) { box(d, 2.2, 0.09, 0.07, paint(COL.n), 1.22, k * 1.25, -0.11, 0.02); box(d, 0.09, 2.55, 0.07, paint(COL.n), 1.22 + k * 1.06, 0, -0.11, 0.02); } return { seal: d.children[1] }; } },
  'life-driver': { elev: 0.66, turn: 0, px: 230, view: [7.4, 4], look: [0, 0.2, 0], build: p => { const g = grp(p, 0, 0.42, 0); g.rotation.z = 0; const o = lathe(g, [[0, -1.2], [0.28, -1.18], [0.4, -1.0], [0.42, -0.4], [0.34, -0.1], [0.4, 0.3], [0.36, 0.55], [0.2, 0.7], [0, 0.7]], paint(COL.orange), -1.75, 0, 0); o.rotation.z = -H; cyl(g, 0.1, 0.1, 2.2, metal(), 0.0, 0, 0).rotation.z = H; cyl(g, 0.1, 0.03, 0.3, metal(), 1.25, 0, 0, 4).rotation.z = H;
    const s = grp(g, 1.52, 0, 0); cyl(s, 0.27, 0.12, 0.2, metal(0x929daa), 0, 0, 0).rotation.z = H; for (let i = 0; i < 9; i++) torus(s, 0.1, 0.03, metal(0x929daa), 0.16 + i * 0.09, 0, 0).rotation.y = H; cyl(s, 0.1, 0.1, 0.8, metal(0x929daa), 0.5, 0, 0).rotation.z = H; cyl(s, 0.02, 0.1, 0.18, metal(0x929daa), 1.0, 0, 0).rotation.z = -H; return { screw: [1.9, 0.6, 0] }; } },
  'clip-jar': { elev: 0.36, turn: 0, px: 250, view: [4.4, 5], look: [0, 1.2, 0], build: p => P.clipJar(p) },

  // ── 클립 줍는 자석 막대 만들기
  'make1': { elev: 0.3, turn: 0, px: 230, view: [6, 6], look: [0, 1.5, 0], ground: 0, build: p => { const g = grp(p, 1.1, 2.9, 0); g.rotation.z = -0.85; wand(g); } },
  'make2': { elev: 0.3, turn: 0, px: 230, view: [6, 6], look: [0, 1.5, 0], ground: 0, build: p => { const g = grp(p, 1.1, 2.9, 0); g.rotation.z = -0.85; wand(g, { bag: true }); } },
  'make3': { elev: 0.32, turn: 0, px: 230, view: [9, 8], look: [0.4, 2.2, 0], build: p => { const g = grp(p, 0.4, 1.5, 0); g.rotation.z = PI - 0.62; wand(g, { bag: true }); for (const [x, y, z, a] of [[0.45, 0.72, 0.3, 0.2], [0.8, 0.8, 0.1, 0.5], [0.2, 0.76, -0.1, -0.2], [1.02, 1.05, 0.2, 0.9], [0.62, 0.6, -0.15, 0.1], [0.05, 0.95, 0.3, -0.5]]) clip(p, x, y, z, { s: 0.75, rot: [0, a * 2, a] }); for (const [x, z, a] of [[-1.6, 0.4, 0.3], [-0.9, 0.9, 1.9], [2.1, 0.4, 2.6], [1.6, 1.0, 1.0], [-1.9, -0.4, 1.2], [2.4, -0.5, 0.4]]) lying(p, x, z, a, { s: 0.75 }); } },
  'make4': { elev: 0.32, turn: 0, px: 230, view: [9, 9], look: [1, 2.8, 0], build: p => { lathe(p, [[0, 0.04], [0.95, 0.04], [1.15, 1.35], [1.2, 1.38], [1.24, 1.35], [1.02, 0], [0, 0]], paint(COL.yellow, { side: THREE.DoubleSide }), 0.9, 0, 0); const g = grp(p, 0.25, 3.6, 0); g.rotation.z = PI - 0.75; wand(g, { len: 3 }); const b = grp(p, 0.75, 2.75, 0.1); b.rotation.z = PI - 0.45; b.scale.setScalar(0.8); film(b, 0.2);
    for (const [x, y, z, a] of [[0.6, 1.75, 0.2, 0.5], [1.05, 1.95, 0.1, -0.4], [1.3, 1.55, 0.3, 1.2], [0.85, 1.4, -0.1, 0.1], [0.5, 1.3, 0.3, 2]]) clip(p, x, y, z, { s: 0.72, rot: [a, a * 1.4, a] }); } },
};
