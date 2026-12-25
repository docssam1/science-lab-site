// 중등 2-1 4단원 「물질의 구성」 교재 그림 장면. 한 줄 = 그림 하나. 원자 공 색: H 흰, O 빨강, C 검정, N 파랑.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import * as W from './parts-water.js';
import * as G from './parts-gas.js';
import * as M from './parts-m21-u04.js';
import { testTube, rack } from './parts-s61-u01.js';
import { holder, croc } from './parts-s62-u03.js';
import { table } from './parts-s62-u04.js';
import { stall, goggles } from './parts-m11-u04.js';
import { bike } from './parts-s42-u04.js';
import { blob, join, chain, cap, ell, vflesh } from './parts-s51-u04.js';
import { lump } from './parts-m21-u04.js';
import { microscope } from './parts-life.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, glass, mesh, lathe } = P;
const { child, tree } = A;
const { ball, seed, cloud, beaker, pool } = W;
const { tr, flat: fl, od, hush, flame, vessel, hoop } = G;
const { N } = M;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.34, turn: -0.22, px: 200, view: [11, 8], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const desk = (p, w, d, c = 0xe9dcc0, x = 0) => box(p, w, 0.16, d, matte(c), x, -0.08, 0, 0.05);
const small = (p, x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); return g; };

const openScene = p => {
  const scene = p.parent; scene.background = new THREE.Color(0x1c2350);
  scene.children.forEach(o => { if (o.isLight) o.intensity *= 0.62; });
  scene.environmentIntensity *= 0.8;
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 512; const c = cv.getContext('2d'), gr = c.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#0e1438'); gr.addColorStop(0.38, '#1d2859'); gr.addColorStop(0.62, '#4a3f78'); gr.addColorStop(0.73, '#a8607a'); gr.addColorStop(0.8, '#e08a66'); gr.addColorStop(1, '#e8a070'); c.fillStyle = gr; c.fillRect(0, 0, 64, 512);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  hush(mesh(p, new THREE.PlaneGeometry(34, 18), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), 0, 4.2, -10));
  N(170, i => hush(ball(p, (seed(i) - 0.5) * 20, 3.2 + 5.2 * seed(i + 300), -9.8, 0.012 + 0.016 * seed(i + 9) ** 3, 0.012 + 0.016 * seed(i + 9) ** 3, 0.01, fl(0xfff6d8))));
  M.firework(p, -4.6, 5.7, -9, 1.35, 0xff6fa0, 3); M.firework(p, 1.2, 6.3, -9, 1.6, 0xffd24a, 11); M.firework(p, 5.6, 5.2, -9, 1.1, 0x5fe0c8, 23); M.firework(p, -1.9, 4.6, -9.2, 0.7, 0x9fb4ff, 37);
  for (let i = 0; i < 17; i++) { const x = -9 + i * 1.13 + 0.2 * seed(i), h = 1.3 + 1.8 * seed(i + 5), w = 0.8 + 0.35 * seed(i + 2), z = -7.4 - 0.5 * seed(i + 1); box(p, w, h, 0.5, matte([0x252c52, 0x2d3158, 0x222848][i % 3]), x, h / 2 - 0.2, z, 0.03);
    if (i % 3 === 0) box(p, w * 0.5, 0.25, 0.4, matte(0x222848), x, h - 0.1, z, 0.03);
    for (let r = 0; r < Math.floor(h / 0.34) - 1; r++) for (let k = 0; k < 3; k++) if (seed(i * 31 + r * 7 + k) > 0.5) hush(box(p, 0.12, 0.16, 0.02, fl(seed(i + r + k) > 0.8 ? 0xbfe0ff : 0xffd98a), x - w * 0.28 + k * w * 0.28, 0.45 + r * 0.34, z + 0.27, 0.005)); }
  [-8.2, -6.4, -3.9, 3.0, 6.6, 8.3].forEach((x, i) => tree(p, x, -0.1, -5.6 - (i % 2) * 0.6, 1.9 + 0.4 * seed(i), i % 3 === 1 ? 1 : 0));
  box(p, 26, 0.2, 15, matte(0x4b4650), 0, -0.14, -1.5, 0.02);
  for (let i = -13; i < 13; i++) for (let j = -9; j < 7; j++) { const x = i + 0.5 + (j % 2) * 0.5, z = j * 0.8; box(p, 0.95, 0.06, 0.75, matte(new THREE.Color([0xb59c86, 0xa88f7c, 0xbfa790, 0x9d8a80][Math.floor(seed(i * 17 + j * 5) * 4)])), x, -0.02, z, 0.02); }
  const posts = [[-7.4, -2.6], [-2.6, -3.6], [2.6, -3.6], [7.4, -2.6]];
  posts.forEach(([x, z]) => { cyl(p, 0.06, 0.09, 4.4, metal(0x4a5058), x, 2.2, z); cyl(p, 0.2, 0.24, 0.16, metal(0x3a4048), x, 0.08, z); ball(p, x, 4.45, z, 0.12, 0.12, 0.12, metal(0x4a5058)); });
  for (let s = 0; s < 3; s++) { const [a, za] = posts[s], [b, zb] = posts[s + 1], P0 = q => [a + (b - a) * q, 4.3 - 0.85 * 4 * q * (1 - q), za + (zb - za) * q];
    tube(p, N(20, i => P0(i / 19)), 0.012, matte(0x23262c)); N(11, i => { const v = P0((i + 0.5) / 11), col = [0xffc850, 0xff7a66, 0x7fe0a0, 0x7fc4ff][(i + s) % 4]; cyl(p, 0.035, 0.035, 0.07, matte(0x2c333c), v[0], v[1] - 0.05, v[2], 10); hush(ball(p, v[0], v[1] - 0.16, v[2], 0.075, 0.1, 0.075, fl(col))); hush(cloud(p, v[0], v[1] - 0.16, v[2] + 0.1, 0.5, 0.45, col)); }); }
  const arch = grp(p, -0.2, 0, -2.9);
  const a1 = N(21, i => { const a = PI - i * PI / 20; return [2.15 * cos(a), 1.3 + 2.05 * sin(a), 0]; });
  M.neonTube(arch, [[-2.15, 0.15, 0], [-2.15, 0.8, 0], ...a1, [2.15, 0.8, 0], [2.15, 0.15, 0]], 0xff4f8b, 0.06);
  const a2 = N(19, i => { const a = PI - i * PI / 18; return [1.82 * cos(a), 1.3 + 1.72 * sin(a), 0]; });
  M.neonTube(arch, [[-1.82, 0.15, 0], [-1.82, 0.8, 0], ...a2, [1.82, 0.8, 0], [1.82, 0.15, 0]], 0x2fd8e8, 0.05);
  M.neonTube(arch, N(10, i => { const a = H + i * PI / 5, r = i % 2 ? 0.22 : 0.52; return [r * cos(a), 3.95 + r * sin(a), 0.02]; }), 0xffc22e, 0.035, true);
  const f = grp(p, -0.2, 0, -0.9), stoneM = matte(0xd9d2c4, { roughness: 0.6 });
  lathe(f, [[0, 0], [2.0, 0], [2.05, 0.14], [1.9, 0.2], [1.92, 0.55], [2.05, 0.62], [2.02, 0.72], [1.78, 0.72], [1.7, 0.3], [0, 0.3]], stoneM, 0, 0, 0);
  od(cyl(f, 1.74, 1.74, 0.04, tr(0x59c4ee, 0.85, { emissive: 0x1a6f9a, emissiveIntensity: 0.6 }), 0, 0.6, 0), 3);
  for (const r of [0.6, 1.1, 1.5]) od(hush(hoop(f, 0, 0.63, 0, r, 0.014, tr(0xffffff, 0.6))), 4);
  lathe(f, [[0, 0.3], [0.42, 0.3], [0.3, 0.55], [0.16, 0.9], [0.14, 1.25], [0.5, 1.4], [0.78, 1.55], [0.8, 1.64], [0.7, 1.63], [0.45, 1.52], [0, 1.5]], stoneM, 0, 0, 0);
  od(cyl(f, 0.68, 0.68, 0.03, tr(0x59c4ee, 0.85), 0, 1.6, 0), 3); lathe(f, [[0.1, 1.6], [0.07, 1.95], [0.14, 2.0], [0, 2.05]], stoneM, 0, 0, 0);
  const wat = tr(0xcff2ff, 0.7, { emissive: 0x4fb8e0, emissiveIntensity: 0.7 });
  N(10, i => { const a = i * PI / 5 + 0.2, q = (r, y) => [r * cos(a), y, r * sin(a)]; od(hush(tube(f, [q(0.76, 1.62), q(0.98, 1.66), q(1.18, 1.35), q(1.32, 0.66)], 0.022, wat)), 5); od(hush(tube(f, [q(0.05, 2.05), q(0.2, 2.65), q(0.42, 2.45), q(0.55, 1.64)], 0.018, wat)), 5); N(5, k => hush(ball(f, ...q(1.32 + (seed(i * 9 + k) - 0.5) * 0.3, 0.68 + 0.2 * seed(i + k * 11)), 0.025, 0.03, 0.025, fl(0xd8f4ff)))); });
  hush(tube(f, [[0, 2.05, 0], [0, 2.95, 0]], 0.035, wat)); N(26, i => hush(ball(f, (seed(i + 70) - 0.5) * 0.5, 2.7 + 0.45 * seed(i + 90), (seed(i + 50) - 0.5) * 0.4, 0.028, 0.034, 0.028, fl(0xe6f9ff))));
  hush(cloud(f, 0, 1.2, 0.3, 3.4, 0.22, 0x6fd0ff));
  const cart = grp(p, -6.1, 0, -0.4); box(cart, 1.3, 0.75, 0.8, paint(0x2f6b4a), 0, 0.55, 0, 0.1); box(cart, 1.4, 0.08, 0.9, matte(0xa8723f), 0, 0.96, 0, 0.02); for (const k of [-0.45, 0.45]) torus(cart, 0.22, 0.06, matte(0x23262c), k, 0.22, 0.45);
  cyl(cart, 0.16, 0.16, 0.85, metal(0x7f8a96), 0.35, 1.42, 0); ball(cart, 0.35, 1.84, 0, 0.16, 0.1, 0.16, metal(0x7f8a96)); cyl(cart, 0.05, 0.05, 0.18, metal(0xc9a45c), 0.35, 1.98, 0);
  [[-6.8, 3.5, -0.5, 0xe4485a], [-6.0, 3.9, -0.7, 0xf2b63a], [-5.3, 3.4, -0.45, 0x3f8fd8], [-6.4, 2.85, -0.1, 0x3fae7a], [-5.6, 2.75, -0.05, 0x9a62c9], [-6.15, 3.25, 0.2, 0xf07a3a], [-5.05, 2.75, -0.6, 0xf29ac0]].forEach(([x, y, z, col]) => M.heBalloon(p, x, y, z, 0.5, col, [-6.1, 1.0, -0.4]));
  const sc = grp(p, -4.0, 0, 1.3); lathe(sc, [[0, 0], [0.75, 0], [0.75, 0.14], [0.55, 0.2], [0.5, 0.8], [0.66, 0.86], [0.66, 0.98], [0, 0.98]], matte(0x8d877f), 0, 0, 0);
  const cu = metal(0xd9824a, { roughness: 0.22 });
  cyl(sc, 0.05, 0.11, 0.6, cu, 0, 1.25, 0); ball(sc, 0, 1.95, 0, 0.24, 0.24, 0.24, cu);
  [[0.72, 0.15, 0.2], [0.6, 1.25, -0.55], [0.48, -0.9, 0.9]].forEach(([r, a, b]) => { const t = torus(sc, r, 0.045, cu, 0, 1.95, 0); t.rotation.set(a, b, 0); });
  const tip = cyl(sc, 0.0, 0.09, 0.4, cu, 0, 2.9, 0); tip.userData.k = 1; line(sc, [0, 2.15, 0], [0, 2.75, 0], cu, 0.03);
  const bk = bike(p, 3.15, 1.75, 1.05, { turn: -0.12, color: 0xd5dde3 });
  bk.traverse(o => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0xd5dde3) o.material = metal(0xdfe6ec, { roughness: 0.28 }); });
  const st = stall(p, 5.7, -0.8, { w: 3.4, d: 1.5, color: 0x2f8a6b, roof: 3.5 });
  const top = 1.4, sx = 5.7, sz = -0.6;
  [[-1.25, 0], [-0.62, -0.25], [-0.85, 0.3]].forEach(([dx, dz], i) => { const g = grp(p, sx + dx, top, sz + dz); g.rotation.y = (i - 1) * 0.25; lathe(g, [[0, 0.01], [0.27, 0.01], [0.3, 0.15], [0.24, 0.45], [0.1, 0.6], [0.13, 0.72], [0, 0.7]], matte(0xf6f1e4, { roughness: 0.5 }), 0, 0, 0); torus(g, 0.105, 0.025, matte(0xb4512e), 0, 0.6, 0).rotation.x = H; box(g, 0.3, 0.18, 0.03, matte(0x3f78b8), 0, 0.26, 0.29, 0.008); });
  M.saltHeap(p, sx - 0.05, top, sz + 0.42, 0.28, 0.2);
  [[0.25, -0.1, 0xb4532a], [0.62, 0.2, 0xd98324], [1.0, -0.15, 0x3f8f4a], [1.35, 0.25, 0x5a3022]].forEach(([dx, dz, col]) => { const g = grp(p, sx + dx, top, sz + dz); od(lathe(g, [[0, 0.04], [0.17, 0.04], [0.2, 0.12], [0.2, 0.58], [0.09, 0.82], [0.08, 0.95], [0, 0.95]], tr(col, 0.85, { emissive: col, emissiveIntensity: 0.18 })), 4); cyl(g, 0.09, 0.09, 0.09, paint(0xf3f0e6), 0, 1.0, 0); cyl(g, 0.205, 0.205, 0.2, matte(0xf6f1e4), 0, 0.38, 0);
    N(6, i => hush(ball(g, 0.14 * sin(i * 2.4), 0.12 + i * 0.07, 0.17 + 0.03 * cos(i), 0.018, 0.018, 0.018, fl(0xffffff)))); });
  hush(cloud(p, 5.7, 2.5, -0.2, 3.6, 0.35, 0xffd590));
  child(p, -2.75, 1.55, { turn: PI - 0.5, shirt: 0xd9623a, hands: [[-0.5, 1.05, 0.1], [0.62, 2.35, 0.2]] });
  child(p, 1.55, 1.2, { turn: PI + 0.45, shirt: 0x2f6b8a, hair: 0x241a14 }).scale.setScalar(0.92);
  const c3 = child(p, 4.2, 0.35, { turn: 0.55, shirt: 0xe0a82e }); c3.scale.setScalar(0.95);
  return { balloons: [-6.0, 3.4, -0.4], neon: [-0.2, 3.3, -2.9], fountain: [-0.2, 1.2, 0.4], bike: [3.15, 1.0, 2.0], copper: [-4.0, 1.75, 1.3], salt: [4.6, 1.8, -0.4], soda: [6.6, 1.9, -0.4], firework: [1.2, 6.3, -9] };
};

const elementsShot = p => {
  desk(p, 14.0, 4.4);
  const xs = [-5.6, -3.6, -1.6, 0.3, 2.2, 4.15];
  xs.forEach(x => M.labCard(p, x, 0.35, 1.6, 2.3));
  const big = (x, z, make) => { const g = small(p, x, 0.06, z, 1.18); make(g); };
  big(xs[0], 0.25, g => M.copperCoil(g, -0.08, 0, 0));
  big(xs[1], 0.4, g => { [[-0.3, 0.1, 1.45], [-0.02, -0.04, 1.62], [0.28, 0.16, 1.52]].forEach(([dx, dz]) => M.nail(g, dx, 0, dz, dz, 1.2)); M.nail(g, 0, 0.14, 0.15, 1.9, 1.1); });
  big(xs[2], 0.6, g => M.foil(small(g, 0, 0, 0, 0.72), 0, 0, 0));
  big(xs[3], 0.2, g => M.goldBar(g, -0.08, 0, 0));
  big(xs[4], 0.35, g => M.sulfur(g, 0, 0, 0, 0.66));
  big(xs[5], 0.2, g => M.graphite(g, 0, 0, 0));
  cyl(p, 0.3, 0.36, 0.3, metal(0xc9a24a), 5.95, 0.15, 0.4);
  M.heBalloon(p, 5.95, 2.05, 0.4, 0.75, 0xe4485a, [5.95, 0.32, 0.4]);
  return { cu: [xs[0], 0.55, 0.9], fe: [xs[1], 0.3, 0.75], al: [xs[2], 0.35, 0.8], au: [xs[3], 0.55, 0.4], s: [xs[4], 0.65, 0.7], graphite: [xs[5], 0.55, 0.7], he: [5.95, 2.1, 1.1] };
};

const compoundsShot = p => {
  desk(p, 10.4, 3.8, 0x39424c);
  M.waterGlass(p, -3.6, 0, 0, { r: 0.8, h: 2.1, level: 1.6 });
  M.porcelain(p, -1.2, 0, 0.2, 1.0); M.saltHeap(p, -1.2, 0.11, 0.2, 0.62, 0.45);
  M.porcelain(p, 1.2, 0, 0.2, 1.0); M.sugarPile(p, 1.18, 0.1, 0.12);
  M.dryIce(p, 3.65, 0, 0.1);
  const fog = (x, y, z, w, hh, o) => { const m = cloud(p, x, y, z, 1, o, 0xffffff); m.scale.set(w, hh, 1); return m; };
  N(12, i => fog(3.65 + (seed(i) - 0.5) * 1.3, 0.42 + 0.12 * seed(i + 3), 0.15 + (seed(i + 5) - 0.5) * 0.7, 0.75, 0.26, 0.3));
  N(46, i => { const a = -0.9 + 4.9 * i / 45, q = 0.95 + 0.75 * seed(i + 7), y = q < 1.15 ? 0.3 : 0.3 - (q - 1.15) * 0.7; fog(3.65 + q * cos(a), Math.max(0.09, y), 0.2 + q * sin(a) * 0.8, 0.6 + 0.4 * seed(i + 9), 0.22, 0.46 - 0.18 * (q - 0.95)); });
  return { water: [-3.6, 1.2, 0.8], salt: [-1.2, 0.5, 0.6], sugar: [1.2, 0.55, 0.6], dryice: [3.65, 0.6, 0.5] };
};

const hofmann = p => {
  desk(p, 9.4, 4.2);
  const bx = -1.4, x0 = bx - 1.15, x1 = bx + 1.15, y0 = 1.15, h = 4.4;
  const m = metal(0x8f9aa5);
  box(p, 3.4, 0.2, 1.8, paint(0x3f4a44), bx, 0.1, -0.5, 0.06); cyl(p, 0.09, 0.09, 6.6, m, bx, 3.3, -0.85);
  for (const y of [2.4, 4.6]) { box(p, 2.6, 0.14, 0.16, paint(0x3f4a44), bx, y, -0.75, 0.04); box(p, 0.3, 0.26, 0.3, paint(0x3f4a44), bx, y, -0.85, 0.05); for (const x of [x0, x1]) { line(p, [x, y, -0.72], [x, y, -0.4], paint(0x3f4a44), 0.06); torus(p, 0.37, 0.055, paint(0x3f4a44), x, y, 0).rotation.x = H; } }
  const L = M.gasTube(p, x0, y0, h, 2.6), R = M.gasTube(p, x1, y0, h, 1.3);
  for (const x of [x0, x1]) { cyl(p, 0.35, 0.28, 0.35, matte(0x3f3b36), x, y0 - 0.14, 0); M.electrode(p, x, y0 + 0.08); }
  G.glassTube(p, [[x0, 1.45, 0], [x0 + 0.5, 1.4, -0.05], [bx - 0.25, 1.38, -0.1], [bx + 0.25, 1.38, -0.1], [x1 - 0.5, 1.4, -0.05], [x1, 1.45, 0]], 0.14);
  od(tube(p, [[x0 + 0.3, 1.4, -0.04], [bx, 1.38, -0.1], [x1 - 0.3, 1.4, -0.04]], 0.1, tr(0x74c4e8, 0.55)), 4);
  G.glassTube(p, [[bx, 1.38, -0.1], [bx, 3.0, -0.25], [bx, 5.3, -0.25]], 0.1);
  od(cyl(p, 0.08, 0.08, 4.1, tr(0x74c4e8, 0.55), bx, 3.4, -0.22), 3);
  od(lathe(p, [[0, 5.34], [0.3, 5.42], [0.5, 5.7], [0.46, 5.95], [0, 5.95]], tr(0x74c4e8, 0.55), bx, 0, -0.25), 3); od(cyl(p, 0.45, 0.45, 0.012, tr(0xc8ecf8, 0.95), bx, 5.95, -0.25), 4);
  const g = grp(p, bx, 0, -0.25); vessel(g, [[0.1, 5.25], [0.32, 5.42], [0.55, 5.7], [0.55, 6.05], [0.3, 6.35], [0.24, 6.6]], { o: 0.22 });
  M.bubbles(p, x0, y0 + 1.0, L.surf - 0.08, 0.05, 46, 0.19, 0.055, 2); M.bubbles(p, x1, y0 + 1.0, R.surf - 0.08, 0.05, 22, 0.19, 0.05, 40);
  const box2 = M.powerBox(p, 2.9, 0.5);
  M.lead(p, [box2.minus, [2.0, 0.1, 2.0], [-0.6, 0.08, 1.7], [x0 - 0.5, 0.2, 0.9], [x0, 0.72, 0.42], [x0, 0.95, 0.12]], 0x23282e);
  M.lead(p, [box2.plus, [3.7, 0.1, 1.8], [2.0, 0.08, 1.45], [x1 + 0.5, 0.2, 0.9], [x1, 0.72, 0.42], [x1, 0.95, 0.12]], 0xd23b34);
  return { tubeMinus: [x0, 4.2, 0.35], tubePlus: [x1, 4.8, 0.35], gasMinus: [x0 - 0.36, (L.surf + L.top) / 2, 0], gasPlus: [x1 + 0.36, (R.surf + R.top) / 2, 0], minus: [x0 - 0.3, 0.9, 0.3], plus: [x1 + 0.3, 0.9, 0.3], powerMinus: box2.minus, powerPlus: box2.plus, electrode: [x1, y0 + 0.75, 0], reservoir: [bx, 5.9, 0.3] };
};

const clampTube = (p, x, y) => {
  const wood = matte(0xc9975a);
  for (const k of [-1, 1]) { const b = box(p, 2.2, 0.2, 0.16, wood, x - 1.35, y + k * 0.02, k * 0.47, 0.05); b.rotation.y = k * 0.08; }
  torus(p, 0.47, 0.07, metal(0x8f9aa5), x, y, 0).rotation.x = H;
  torus(p, 0.16, 0.045, metal(0x8f9aa5), x - 1.55, y, 0.3).rotation.x = H;
};
const gasTest = kind => p => {
  desk(p, 7.4, 3.2);
  const x = 0.2;
  const top = kind === 'H' ? 5.45 : 0.55, grip = kind === 'H' ? 4.25 : 2.45;
  const tg = grp(p, x, top, 0); if (kind === 'H') tg.rotation.z = PI;
  testTube(tg, 0, 0, 0, { color: null, h: 3.0, r: 0.42 });
  clampTube(p, x, grip);
  box(p, 1.5, 0.3, 1.3, paint(0x3f4a44), -2.3, 0.15, 0, 0.08); cyl(p, 0.08, 0.08, grip + 0.05, metal(0x8f9aa5), -2.3, grip / 2 + 0.15, 0);
  box(p, 0.34, 0.34, 0.34, paint(0x3f4a44), -2.3, grip, 0, 0.06);
  const mouth = kind === 'H' ? 2.39 : 3.6;
  if (kind === 'H') {
    const head = [x + 0.08, 1.42, 0.05], g = grp(p, ...head); g.rotation.z = -2.02;
    box(g, 0.085, 2.0, 0.085, matte(0xe6c48c), 0, 1.0, 0, 0.012); ball(g, 0, 0.04, 0, 0.09, 0.12, 0.09, matte(0x4a2a22));
    flame(p, head[0], head[1] + 0.03, 0.12, 0.72);
    hush(cloud(p, x, mouth - 0.1, 0, 1.9, 0.55, 0xffb055));
    N(12, i => { const a = PI - 0.2 + i * (PI + 0.4) / 11; hush(line(p, [x + 0.66 * cos(a), mouth - 0.05 + 0.66 * sin(a), 0], [x + (1.0 + 0.15 * (i % 2)) * cos(a), mouth - 0.05 + (1.0 + 0.15 * (i % 2)) * sin(a), 0], fl(0xf5a020), 0.028)); });
    M.porcelain(p, 2.6, 0, 0.5, 0.7); box(p, 1.1, 0.34, 0.7, matte(0xb4512e), 2.5, 0.2, -0.9, 0.04); box(p, 0.95, 0.02, 0.55, matte(0xf3e3b8), 2.5, 0.38, -0.9, 0.004);
  } else {
    const tip = [x + 0.04, 2.55, 0], dir = [0.42, 1, 0], end = [tip[0] + dir[0] * 2.7, tip[1] + dir[1] * 2.7, 0];
    line(p, tip, end, matte(0x8b6a3e), 0.042); line(p, tip, [tip[0] + 0.33, tip[1] + 0.79, 0], matte(0x6e3a2a), 0.062);
    hush(ball(p, ...tip, 0.09, 0.12, 0.09, fl(0xff6a1e)));
    flame(p, x + 0.04, 2.6, 0.06, 0.8);
    hush(cloud(p, x + 0.04, 2.95, 0, 1.9, 0.5, 0xffc060));
    M.porcelain(p, 2.3, 0, 0.5, 0.7);
  }
  return { mouth: [x, mouth, 0.4], tube: [x + 0.42, kind === 'H' ? 3.3 : 1.5, 0], fire: [x + 0.05, kind === 'H' ? 1.85 : 3.1, 0.2], stick: kind === 'H' ? [x + 1.55, 0.78, 0] : [x + 0.96, 4.7, 0], holder: [x - 1.6, grip, 0.45] };
};

const naStore = p => {
  desk(p, 9.0, 3.8);
  M.oilJar(p, -2.4, 0, 0, { color: 0xb9bfc4, k: 1 }); M.oilJar(p, 0, 0, 0, { color: 0xc3c2bb, k: 8 }); M.oilJar(p, 2.4, 0, 0, { color: 0xb3b8c2, k: 15 });
  return { li: [-2.4, 0.9, 0.82], na: [0, 0.9, 0.82], k: [2.4, 0.9, 0.82], oil: [2.9, 1.4, 0.5], cap: [-2.4, 2.65, 0.4] };
};
const naCut = p => {
  desk(p, 7.2, 4.4);
  M.filterPaper(p, -0.3, 0.1, 1.85);
  M.cutPiece(p, -1.0, 0.04, -0.2, { ry: -0.55, w: 0.9 });
  M.cutPiece(p, 0.45, 0.04, 0.35, { ry: PI + 0.7, w: 0.75 });
  M.knifeTool(p, 1.35, 0.03, -0.9, -0.5);
  M.tweezers(p, [-0.55, 0.3, 1.2], [-1, 0.22, 0.45], { len: 2.0, gap: 0.14 });
  return { paper: [-1.6, 0.05, 0.9], shiny: [0.12, 0.3, 0.62], crust: [-1.2, 0.45, 0.05], knife: [2.2, 0.15, -0.45], tweezers: [-1.9, 0.6, 1.8] };
};

const waterTank = kind => p => {
  desk(p, 6.4, 4.4);
  const y = M.trayTank(p, 0, 0, { r: 1.85, h: 1.6, level: 1.1, color: 0x3fa3dc });
  const cfg = { li: { s: 0.25, fizz: 14, sp: 0.3, k: 3 }, na: { s: 0.3, fizz: 75, sp: 0.8, k: 7 }, k: { s: 0.26, fizz: 110, sp: 1.1, k: 19 } }[kind];
  const at = [-0.1, y + 0.02, 0.15];
  if (kind === 'li') M.lump(p, at[0], y + 0.08, at[2], 0.3, 0.19, 0.26, metal(0xb9bec4, { roughness: 0.55, metalness: 0.6 }), { k: 2, rough: 0.16 });
  else ball(p, at[0], y + 0.11, at[2], cfg.s, cfg.s * 0.82, cfg.s, metal(0xe1e6ea, { roughness: 0.14 }));
  M.fizzTrail(p, at[0], y, at[2], cfg.fizz, cfg.sp, cfg.k);
  if (kind !== 'li') {
    const path = N(14, i => { const t = i / 13; return [at[0] - 1.45 * t, y + 0.015, at[2] - 0.1 - 0.75 * sin(t * PI * 0.85)]; });
    for (const [r, o] of [[0.016, 0.4], [0.075, 0.13]]) od(hush(tube(p, path, r, tr(0xffffff, o))), 8);
    N(24, i => { const q = path[1 + (i % 12)], s = 0.062 * (1 - (i % 12) / 14) + 0.012; M.bubble(p, q[0] + (seed(i) - 0.5) * 0.22, y + s * 0.5, q[2] + (seed(i + 4) - 0.5) * 0.22, s, 0.52); });
  }
  N(kind === 'li' ? 4 : 14, i => { const q = seed(i + cfg.k); od(hush(ball(p, at[0] + (seed(i + 2) - 0.5) * 0.45, y - 0.55 * q, at[2] + (seed(i + 6) - 0.5) * 0.3, 0.035, 0.035, 0.035, tr(0xffffff, 0.75))), 5); });
  if (kind === 'na') M.mist(p, at[0], y + 0.1, at[2], 7, 0.5, 0.9, 5);
  if (kind === 'k') { M.colorFlame(p, at[0], y + 0.16, at[2], 0.45, 0x9a5fe0, 0xc9a0ff, 0xf6eaff); N(14, i => { const a = seed(i + 90) * PI * 2, r = 0.4 + 0.65 * seed(i + 80); hush(ball(p, at[0] + r * cos(a), y + 0.15 + 0.6 * seed(i + 70), at[2] + r * sin(a) * 0.7, 0.03, 0.03, 0.03, fl([0xb98bf0, 0xffd27a][i % 2]))); }); }
  return { metal: [at[0], y + 0.15, at[2]], bubbles: [at[0] + cfg.sp * 0.7, y, at[2] + 0.3], water: [1.4, 0.5, 1.2] };
};
const naBeaker = p => {
  desk(p, 7.0, 3.8);
  od(cyl(p, 1.29, 1.29, 1.55, tr(0x86cbea, 0.34), -0.5, 0.86, 0), 2); od(cyl(p, 1.29, 1.29, 0.012, tr(0xcfeefa, 0.55), -0.5, 1.635, 0), 3);
  beaker(p, -0.5, 0, 0, { r: 1.36, h: 2.7 });
  ball(p, -0.65, 1.73, 0.1, 0.2, 0.17, 0.2, metal(0xe1e6ea, { roughness: 0.15 }));
  M.fizzTrail(p, -0.65, 1.635, 0.1, 55, 0.72, 11, 0.34); M.mist(p, -0.65, 1.8, 0.1, 5, 0.4, 0.7, 3);
  N(16, i => od(hush(ball(p, -0.65 + (seed(i + 1) - 0.5) * 0.6, 1.55 - 0.7 * seed(i + 8), 0.1 + (seed(i + 3) - 0.5) * 0.4, 0.035, 0.035, 0.035, tr(0xffffff, 0.75))), 5));
  M.tweezers(p, [0.0, 2.5, 0.25], [1, 0.75, 0.1], { len: 2.2, gap: 0.14 });
  goggles(small(p, 2.4, 0, 0.6, 0.95), 0, 0, 0, { turn: -0.35 });
  return { metal: [-0.65, 1.75, 0.3], bubbles: [-1.25, 1.66, 0.45], tweezers: [1.2, 3.4, 0.3], goggles: [2.4, 0.5, 0.7], water: [-1.4, 0.7, 0.9] };
};

const argonBulb = (p, x, y, z, s = 1) => {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const brass = metal(0xc9ced4, { roughness: 0.3 });
  cyl(g, 0.55, 0.62, 0.2, matte(0x3f4a44), 0, 0.1, 0); cyl(g, 0.4, 0.4, 0.72, brass, 0, 0.56, 0); for (let i = 0; i < 7; i++) torus(g, 0.405, 0.035, metal(0xaab3bd), 0, 0.27 + i * 0.095, 0).rotation.x = H;
  cyl(g, 0.3, 0.42, 0.16, matte(0x2c333c), 0, 0.98, 0);
  od(lathe(g, [[0.34, 1.02], [0.38, 1.35], [0.62, 1.72], [0.95, 2.2], [1.02, 2.62], [0.88, 3.08], [0.52, 3.38], [0.001, 3.46]], tr(0xcfe4f4, 0.2, { side: THREE.DoubleSide })), 8);
  for (const k of [-1, 1]) od(tube(g, [[k * 0.34, 1.02, 0], [k * 0.38, 1.35, 0], [k * 0.62, 1.72, 0], [k * 0.95, 2.2, 0], [k * 1.02, 2.62, 0], [k * 0.88, 3.08, 0], [k * 0.52, 3.38, 0], [0, 3.46, 0]], 0.022, tr(0x6fa8c4, 0.85)), 9);
  od(lathe(g, [[0.2, 1.02], [0.12, 1.55], [0.07, 1.9], [0, 1.95]], tr(0xbfdfec, 0.55)), 4);
  for (const k of [-1, 1]) line(g, [k * 0.1, 1.05, 0], [k * 0.45, 2.45, 0], metal(0x7d858e), 0.02);
  tube(g, N(90, i => { const t = i / 89; return [-0.45 + 0.9 * t, 2.45 + 0.07 * sin(t * PI * 18), 0.07 * cos(t * PI * 18)]; }), 0.022, fl(0xffb52e), { n: 260 });
  hush(cloud(g, 0, 2.45, 0.2, 2.3, 0.55, 0xffd36a));
  return g;
};
const neonSign = (p, x, z) => {
  box(p, 3.2, 2.5, 0.14, matte(0x232a3c), x, 1.55, z - 0.16, 0.12); for (const k of [-1, 1]) box(p, 0.14, 0.36, 0.7, matte(0x2c333c), x + k * 1.2, 0.18, z - 0.16, 0.03);
  M.neonTube(p, N(10, i => { const a = H + i * PI / 5, r = i % 2 ? 0.38 : 0.92; return [x + r * cos(a), 1.6 + r * sin(a), z + 0.04]; }), 0xff5a32, 0.05, true);
  M.neonTube(p, [[x - 1.3, 0.62, z], [x - 1.4, 1.6, z], [x - 1.3, 2.55, z]], 0xff5a32, 0.045); M.neonTube(p, [[x + 1.3, 0.62, z], [x + 1.4, 1.6, z], [x + 1.3, 2.55, z]], 0xff5a32, 0.045);
  hush(cloud(p, x, 1.6, z + 0.2, 3.4, 0.28, 0xff6a40));
};
const nobleAll = p => {
  desk(p, 11.6, 4.0, 0x8c8478);
  cyl(p, 0.42, 0.5, 0.34, metal(0xc9a24a), -3.9, 0.17, 0); M.heBalloon(p, -3.9, 2.65, 0, 1.05, 0x3f8fd8, [-3.9, 0.36, 0]);
  neonSign(p, -0.3, 0);
  argonBulb(p, 3.6, 0, 0.1, 0.95);
  return { he: [-3.9, 2.7, 1.0], ne: [-0.3, 1.6, 0.2], ar: [3.6, 2.2, 1.0], filament: [3.6, 2.33, 0.2], base: [3.6, 0.6, 0.5] };
};
const airship = p => {
  p.parent.background = new THREE.Color(0xa9d4ee);
  for (const [x, y, s] of [[-5.2, 1.2, 2.2], [-4.2, 1.0, 1.6], [4.0, 4.4, 1.8], [5.0, 4.3, 1.3], [1.8, 0.4, 2.0]]) cloud(p, x, y, -3.5, s, 0.9, 0xffffff);
  const g = grp(p, 0, 3.0, 0); g.rotation.y = 0.32;
  const prof = N(33, i => { const t = i / 32, x = -3.4 + 6.8 * t, r = 1.35 * Math.sqrt(Math.max(0, 1 - ((t - 0.56) / (t < 0.56 ? 0.565 : 0.445)) ** 2)); return [Math.max(0.001, r), x]; });
  const hull = lathe(g, prof, paint(0xe9edf0, { roughness: 0.3 }), 0, 0, 0); hull.rotation.z = -H;
  for (let i = 0; i < 12; i++) { const a = i * PI / 6; tube(g, prof.slice(1, -1).map(([r, x]) => [x, r * 1.004 * cos(a), r * 1.004 * sin(a)]), 0.008, matte(0xb7c0c8), { n: 120 }); }
  torus(g, 1.3, 0.045, paint(0xc9443a), 0.7, 0, 0).rotation.y = H;
  for (const [ry, rz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const s = new THREE.Shape(); s.moveTo(-3.3, 0.2); s.lineTo(-2.0, 0.55); s.lineTo(-2.7, 1.55); s.lineTo(-3.55, 1.45); const f = mesh(g, new THREE.ExtrudeGeometry(s, { depth: 0.09, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02 }), paint(0xc9443a), 0, 0, 0); f.rotation.x = rz ? (rz > 0 ? 0 : PI) : ry * H; }
  box(g, 1.7, 0.55, 0.7, paint(0x2f4a6a), 0.5, -1.58, 0, 0.22); for (let i = 0; i < 4; i++) for (const k of [-1, 1]) box(g, 0.24, 0.2, 0.03, glass(0xcfeaff, 0.9), -0.03 + i * 0.36, -1.52, k * 0.355, 0.04);
  for (const x of [0.0, 1.0]) line(g, [x, -1.35, 0], [x, -1.2, 0], metal(), 0.05);
  for (const k of [-1, 1]) { const e = cyl(g, 0.16, 0.11, 0.55, metal(0x9aa3ad), -0.55, -1.55, k * 0.55, 32); e.rotation.z = -H; line(g, [-0.55, -1.55, 0], [-0.55, -1.55, k * 0.5], metal(), 0.035); box(g, 0.03, 0.75, 0.09, matte(0x39424e), -0.87, -1.55, k * 0.55, 0.01); }
  return { envelope: [0, 3.9, 1.0], gondola: [0.6, 1.45, 0.6] };
};

const circuit = (mat) => p => {
  const flatMetal = mat === 'cu' || mat === 'al';
  desk(p, 9.6, 5.0);
  const h = holder(p, -1.8, -1.2, { n: 2 });
  M.miniBulb(p, 2.2, 0, -1.1, flatMetal);
  const bl = [2.2 - 0.55, 0.2, -1.1], br = [2.2 + 0.55, 0.2, -1.1];
  const xa = flatMetal ? -1.0 : -0.62, xb = flatMetal ? 1.6 : 1.2, z = 1.15;
  if (flatMetal) { box(p, 2.9, 0.12, 1.1, metal(mat === 'al' ? 0xc3cad3 : 0xd27d4a, { roughness: 0.3 }), 0.3, 0.2, z, 0.02); for (let i = 0; i < 5; i++) box(p, 0.015, 0.002, 0.9, metal(mat === 'al' ? 0xdde3ea : 0xe8a070), -0.7 + i * 0.5, 0.262, z, 0.001); }
  else M.lump(p, 0.3, 0.44, z, 1.15, 0.5, 0.65, matte(0xf0cc1c, { roughness: 0.42 }), { k: 5, rough: 0.14 });
  for (const x of [xa - 0.2, xb + 0.2]) box(p, 0.7, 0.14, 0.9, matte(0x6d6257), x, 0.07, z, 0.03);
  const ty = flatMetal ? 0.2 : 0.44;
  const ta = croc(p, [xa, ty, z], [1, -0.04, 0], 0x23282e), tb = croc(p, [xb, ty, z], [-1, -0.04, 0], 0xd23b34);
  M.lead(p, [h.left, [-4.3, 0.5, -0.9], [-4.1, 0.08, 0.6], [-2.6, 0.1, z + 0.15], ta], 0x23282e);
  M.lead(p, [tb, [3.0, 0.1, z + 0.15], [4.2, 0.08, 0.3], [3.9, 0.12, -1.0], br], 0xd23b34);
  M.lead(p, [h.right, [0.7, 0.2, -1.5], [1.2, 0.15, -1.35], bl], 0xd23b34);
  return { sample: [0.3, flatMetal ? 0.3 : 0.9, z + 0.5], bulb: [2.2, 1.2, -0.6], battery: [-1.8, 0.8, -0.8], clip: [xa - 0.3, ty, z] };
};

const hammerShot = kind => p => {
  desk(p, 10.6, 4.4, 0xe9dcc0, 0.9);
  box(p, 3.6, 0.5, 2.2, metal(0x6d757e, { roughness: 0.42 }), -0.5, 0.25, 0.1, 0.08); box(p, 3.9, 0.12, 2.5, matte(0x4a3a2c), -0.5, 0.0, 0.1, 0.03);
  const y = 0.5;
  if (kind === 'cu' || kind === 'al') {
    const s = new THREE.Shape(); N(40, i => { const a = i * 2 * PI / 40, r = 0.95 + 0.09 * sin(a * 3 + 1) + 0.05 * sin(a * 7); i ? s.lineTo(r * cos(a) * 1.15, r * sin(a) * 0.8) : s.moveTo(r * cos(a) * 1.15, 0); });
    const d = mesh(p, new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.035, bevelSegments: 4 }), metal(kind === 'al' ? 0xc3cad3 : 0xd8814a, { roughness: 0.26 }), -0.8, y + 0.11, 0.2); d.rotation.x = H;
    for (const [a, b] of [[-0.3, 0.1], [0.25, -0.15], [0.1, 0.3], [-0.45, -0.25]]) torus(p, 0.22, 0.008, metal(kind === 'al' ? 0xdfe5ec : 0xeaa070), -0.8 + a, y + 0.147, 0.2 + b).rotation.x = H;
  } else {
    for (const [a, b, s, k] of [[-0.35, 0.05, 0.42, 1], [0.35, -0.35, 0.33, 2], [0.25, 0.5, 0.27, 3], [-0.95, 0.45, 0.2, 4], [-1.15, -0.4, 0.25, 5], [0.85, 0.15, 0.17, 6]]) M.lump(p, -0.6 + a, y + s * 0.55, 0.15 + b, s, s * 0.7, s * 0.85, matte(0xf0cc1c, { roughness: 0.45 }), { k, rough: 0.2 });
    N(170, i => { const a = i * 2.4, r = 1.5 * Math.sqrt(seed(i + 1)); M.lump(p, -0.7 + r * cos(a), y + 0.025, 0.15 + r * sin(a) * 0.65, 0.03 + 0.04 * seed(i), 0.028, 0.035, matte(0xf5d52a, { roughness: 0.5 }), { k: i, seg: 0 }); });
  }
  const g = grp(p, 1.25, 1.55, 0.15); g.rotation.z = 0.5;
  const st = metal(0x8d959e, { roughness: 0.3 });
  box(g, 0.75, 1.25, 0.75, st, 0, 0, 0, 0.12); cyl(g, 0.4, 0.36, 0.14, metal(0xc4ccd4), 0, -0.68, 0, 40); box(g, 0.55, 0.35, 0.55, st, 0, 0.75, 0, 0.14);
  const hd = cyl(g, 0.15, 0.19, 3.0, matte(0xc9975a, { roughness: 0.55 }), 1.85, 0.08, 0, 32); hd.rotation.z = -H;
  const gp = cyl(g, 0.23, 0.23, 1.1, matte(0x2c333c, { roughness: 0.6 }), 3.0, 0.08, 0, 32); gp.rotation.z = -H;
  return { sample: [-0.8, y + 0.15, 0.8], hammer: [1.25, 2.1, 0.5], anvil: [-2.0, 0.3, 1.2] };
};

const atom = (p, k, x, y, z) => M.atomBall(p, x, y, z, k);
const molecule = (p, atoms, bonds, x, y, z, ry = 0) => {
  const g = grp(p, x, y, z); g.rotation.y = ry;
  for (const [i, j, n] of bonds) { const a = atoms[i].slice(1), b = atoms[j].slice(1); if (n === 2) for (const k of [-1, 1]) M.stick(g, [a[0], a[1], a[2] + k * 0.15], [b[0], b[1], b[2] + k * 0.15], 0.065); else M.stick(g, a, b, 0.09); }
  for (const [k, ax, ay, az] of atoms) atom(g, k, ax, ay, az);
};
const d = 0.95;
const water = [['O', 0, 0.5, 0], ['H', -0.79 * d, -0.11 * d + 0.0, 0], ['H', 0.79 * d, -0.11 * d, 0]];
const co2 = [['C', 0, 0, 0], ['O', -1.15, 0, 0], ['O', 1.15, 0, 0]];
const nh3 = [['N', 0, 0.42, 0], ...N(3, i => { const a = i * 2 * PI / 3 + 0.5; return ['H', 0.9 * cos(a), 0.0, 0.9 * sin(a)]; })];
const ch4 = [['C', 0, 0.35, 0], ['H', 0, 1.35, 0], ...N(3, i => { const a = i * 2 * PI / 3 + H; return ['H', 0.943 * cos(a), 0.35 - 0.333, 0.943 * sin(a)]; })];
const molKit = p => {
  desk(p, 11.6, 6.4, 0xdcc9a4);
  const mat = (x, z) => box(p, 2.55, 0.05, 2.3, matte(0xf6f2e6), x, 0.025, z, 0.02);
  [-4.05, -1.35, 1.35, 4.05].forEach(x => mat(x, 0.95));
  molecule(p, water, [[0, 1], [0, 2]], -4.05, 0.5, 0.95, 0);
  molecule(p, co2, [[0, 1, 2], [0, 2, 2]], -1.35, 0.55, 0.95, 0.25);
  molecule(p, nh3, [[0, 1], [0, 2], [0, 3]], 1.35, 0.33, 0.95, 0.55);
  molecule(p, ch4, [[0, 1], [0, 2], [0, 3], [0, 4]], 4.05, 0.33, 0.95, 0);
  const tray = (x, w) => { box(p, w, 0.08, 1.7, paint(0x2f6b4a), x, 0.04, -1.75, 0.03); for (const k of [-1, 1]) { box(p, w, 0.34, 0.1, paint(0x2f6b4a), x, 0.2, -1.75 + k * 0.85, 0.04); box(p, 0.1, 0.34, 1.7, paint(0x2f6b4a), x + k * w / 2, 0.2, -1.75, 0.04); } };
  tray(-1.9, 5.6); tray(3.0, 3.4);
  [['H', -4.2], ['O', -2.8], ['C', -1.3], ['N', 0.2]].forEach(([k, x], j) => { const r = { H: 0.3, O: 0.44, C: 0.48, N: 0.45 }[k]; for (const [a, b] of [[-0.25, -0.3], [0.35, 0.05], [-0.15, 0.4]]) atom(p, k, x + a, 0.08 + r, -1.75 + b * (k === 'H' ? 0.9 : 1)); });
  N(13, i => { const x = 1.7 + (i % 7) * 0.4 + 0.1 * seed(i), z = -2.1 + Math.floor(i / 7) * 0.7 + 0.1 * seed(i + 3), a = (seed(i + 8) - 0.5) * 0.5; M.stick(p, [x - a * 0.4, 0.17, z - 0.32], [x + a * 0.4, 0.17, z + 0.32], 0.075); });
  return { water: [-4.05, 0.5, 2.0], co2: [-1.35, 0.5, 2.0], nh3: [1.35, 0.4, 2.0], ch4: [4.05, 0.4, 2.0], balls: [-4.6, 0.7, -1.7], sticks: [3.6, 0.3, -1.7] };
};

const molOne = (atoms, bonds, ry, y) => p => { desk(p, 3.8, 2.4, 0xf1e8d2); molecule(p, atoms, bonds, 0, y, 0, ry); return { top: [0, y + 1.5, 0], center: [0, y + atoms[0][2], 0.5] }; };
const molView = { elev: 0.42, turn: 0, view: [4.6, 3.6], look: [0, 0.8, 0], px: 180 };

const ionShot = after => p => {
  desk(p, 11.0, 6.4);
  const o = M.ionBoard(p, after);
  const s = M.powerBox(p, 0, -2.35, { s: 0.85 });
  M.lead(p, [s.minus, [-1.4, 0.12, -1.3], [-2.9, 0.12, -1.75], [-4.8, 0.2, -1.4], [-4.9, 0.6, -0.8], o.clipM], 0x23282e);
  M.lead(p, [s.plus, [1.4, 0.12, -1.3], [2.9, 0.12, -1.75], [4.8, 0.2, -1.4], [4.9, 0.6, -0.8], o.clipP], 0xd23b34);
  const y = o.top;
  return { minus: [-3.45, y + 0.1, 0.6], plus: [3.45, y + 0.1, 0.6], blue: after ? [-1.0, y, -0.34] : [0, y, -0.34], purple: after ? [1.03, y, 0.41] : [0, y, 0.41], start: [0, y, 1.05], paper: [-2.3, y, 0.95], glass: [2.4, y, 1.55], power: [0, 1.3, -1.8] };
};

const conductCell = (p, x, on, liquid) => {
  od(cyl(p, 1.04, 1.04, 1.35, tr(liquid, 0.3), x, 0.76, 0), 2); od(cyl(p, 1.04, 1.04, 0.012, tr(0xdff3fb, 0.55), x, 1.435, 0), 3);
  beaker(p, x, 0, 0, { r: 1.1, h: 2.1, spout: false });
  for (const k of [-1, 1]) { box(p, 0.17, 2.3, 0.07, matte(0x2f3338, { roughness: 0.45 }), x + k * 0.45, 1.45, 0, 0.015); cyl(p, 0.09, 0.09, 0.22, metal(0xd9b25a), x + k * 0.45, 2.68, 0, 16); }
  box(p, 1.5, 0.13, 0.42, matte(0xc9975a), x, 2.24, 0, 0.03);
  const h = holder(p, x - 2.75, 0.1, { n: 1 });
  M.miniBulb(p, x + 2.3, 0, 0.1, on);
  M.lead(p, [h.right, [x - 1.45, 1.6, 0.25], [x - 1.2, 2.9, 0.1], [x - 0.45, 2.82, 0]], 0x23282e);
  M.lead(p, [[x + 0.45, 2.82, 0], [x + 1.2, 2.9, 0.1], [x + 1.45, 1.1, 0.2], [x + 1.75, 0.22, 0.1]], 0xd23b34);
  M.lead(p, [[x + 2.85, 0.22, 0.1], [x + 3.2, 0.1, 1.0], [x + 1.6, 0.08, 1.75], [x - 3.2, 0.08, 1.75], [x - 3.85, 0.3, 0.8], h.left], 0xd23b34);
};
const conduct = (on, liq) => p => { desk(p, 8.2, 4.6); conductCell(p, 0, on, liq); return { liquid: [-0.7, 0.8, 0.9], electrode: [0.45, 2.0, 0.1], bulb: [2.3, 1.2, 0.5], battery: [-2.75, 0.7, 0.5] }; };
const conductPair = p => {
  desk(p, 15.8, 4.6);
  conductCell(p, -3.85, false, 0x86cbea); conductCell(p, 3.85, false, 0x86cbea);
  return { a: [-3.85, 0.7, 1.15], b: [3.85, 0.7, 1.15], bulbA: [-1.55, 1.2, 0.5], bulbB: [6.15, 1.2, 0.5] };
};

const flameShot = kind => p => {
  desk(p, 7.0, 3.4, 0x5d6068);
  p.parent.background = new THREE.Color(0x20252f);
  p.parent.children.forEach(o => { if (o.isLight) o.intensity *= 0.72; });
  const [o1, o2, o3] = { li: [0xe8182e, 0xff4a46, 0xffb0a0], na: [0xf59a00, 0xffc814, 0xfff0a8], k: [0x8a48d8, 0xb47cf0, 0xecd8ff] }[kind];
  M.alcoholLamp(p, -0.4, 0);
  M.colorFlame(p, -0.4, 1.34, 0, 1.0, o1, o2, o3);
  const tip = [-0.12, 2.15, 0.36], w = metal(0xc4ccd4, { roughness: 0.25 });
  torus(p, 0.11, 0.022, w, tip[0], tip[1], tip[2]).rotation.x = H * 0.6;
  line(p, [tip[0] + 0.1, tip[1], tip[2]], [1.5, 2.45, 0.36], w, 0.024);
  ball(p, tip[0], tip[1], tip[2], 0.07, 0.07, 0.07, matte(0xf4f1ea));
  line(p, [1.45, 2.44, 0.36], [3.0, 2.72, 0.36], glass(0xcfe6f0, 0.75), 0.085); line(p, [2.0, 2.54, 0.36], [3.0, 2.72, 0.36], matte(0x2c333c), 0.1);
  return { flame: [-0.4, 3.0, 0.3], wire: [0.8, 2.32, 0.36], lamp: [-1.1, 0.5, 0.7] };
};

const haze = (color, a0, a1) => {
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const c = cv.getContext('2d'), col = new THREE.Color(color), rgb = `${Math.round(col.r ** (1 / 2.2) * 255)},${Math.round(col.g ** (1 / 2.2) * 255)},${Math.round(col.b ** (1 / 2.2) * 255)}`;
  const gr = c.createLinearGradient(0, 256, 0, 0); gr.addColorStop(0, `rgba(${rgb},${a0})`); gr.addColorStop(0.45, `rgba(${rgb},${(a0 + a1) * 0.45})`); gr.addColorStop(1, `rgba(${rgb},${a1})`); c.fillStyle = gr; c.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.5 });
};
const ppt = (p, x, color) => {
  const g = grp(p, x, 0.2, 0), R = 0.385, wall = y => y < 0.05 ? 0.01 : y < 0.4 ? R * Math.sqrt(1 - ((0.4 - y) / 0.36) ** 2) : R;
  const col = (y0, y1, n) => N(n + 1, i => { const y = y0 + (y1 - y0) * i / n; return [Math.max(0.001, wall(y)), y]; });
  od(lathe(g, [...col(0.045, 0.66, 30), [0.27, 0.7], [0.13, 0.73], [0.001, 0.74]], matte(color, { roughness: 0.92, emissive: new THREE.Color(color).multiplyScalar(0.12) })), 2);
  od(lathe(g, col(0.66, 1.95, 60).map(([r, y]) => [r - 0.004, y]), haze(color, 0.93, 0.26)), 3);
  od(cyl(g, R - 0.004, R - 0.004, 0.012, tr(color, 0.45), 0, 1.95, 0), 4);
  testTube(p, x, 0.2, 0, { color: null, h: 2.8, r: 0.42 });
};
const precipShot = list => p => {
  desk(p, list.length * 1.45 + 2.2, 3.0);
  const w = list.length * 1.45 + 0.9, wood = matte(0xc9975a);
  box(p, w, 0.2, 1.35, wood, 0, 0.1, 0, 0.05); for (const k of [-1, 1]) box(p, 0.18, 1.9, 0.6, matte(0xa8723f), k * (w / 2 - 0.12), 1.05, -0.25, 0.04);
  box(p, w, 0.16, 0.16, wood, 0, 1.95, -0.52, 0.04); box(p, w - 0.4, 2.55, 0.06, matte(0x20262e), 0, 1.5, -0.62, 0.03); const xs = list.map((c, i) => (i - (list.length - 1) / 2) * 1.45);
  xs.forEach((x, i) => { ppt(p, x, list[i]); torus(p, 0.47, 0.055, wood, x, 1.95, 0).rotation.x = H; line(p, [x, 1.95, -0.47], [x, 1.95, -0.5], wood, 0.07); });
  return Object.fromEntries(xs.flatMap((x, i) => [['tube' + i, [x + 0.42, 2.3, 0]], ['ppt' + i, [x, 0.65, 0.4]]]));
};

const saltScope = p => {
  desk(p, 8.6, 4.4);
  const g = small(p, -2.0, 0, -0.3, 1.0); g.rotation.y = 0.55; microscope(g);
  box(p, 2.5, 0.08, 1.9, matte(0x23262c), 1.7, 0.04, 0.55, 0.03);
  [[1.1, 0.35, 0.46, 0.4], [1.85, 0.15, 0.34, -0.3], [1.55, 0.95, 0.38, 0.9], [2.4, 0.75, 0.42, 0.15], [2.35, 0.0, 0.2, 0.6], [1.0, 1.1, 0.18, -0.6]].forEach(([x, z, s, r]) => M.crystal(p, x, 0.08, z, s, r));
  N(60, i => M.crystal(p, 0.65 + 2.1 * seed(i), 0.08, -0.2 + 1.55 * seed(i + 33), 0.035 + 0.04 * seed(i + 5), seed(i) * 3));
  return { scope: [-2.0, 2.0, 0.6], crystal: [2.4, 0.5, 0.95], card: [2.8, 0.08, 1.4] };
};
const saltBig = p => {
  box(p, 7.4, 0.2, 5.0, matte(0x0f1115, { roughness: 0.95 }), 0, -0.1, 0, 0.1);
  for (const [x, z, sz, r, yy = 0] of [[-0.55, -0.2, 1.35, 0.6], [0.45, -0.55, 0.95, 0.2], [-0.2, 0.55, 0.7, -0.35], [1.75, -0.55, 1.05, 0.15], [1.45, 0.75, 0.8, -0.45], [2.55, 0.35, 0.55, 0.5], [-2.0, 0.55, 0.85, 0.2], [-2.55, -0.45, 0.6, -0.6], [-1.75, -1.3, 0.9, -0.2], [0.65, 1.35, 0.45, 0.8], [-0.95, 1.4, 0.5, 0.1], [2.5, -1.3, 0.5, 0.35], [-0.6, -0.25, 0.55, 0.15, 1.35], [1.8, -0.5, 0.45, 0.8, 1.05]]) M.crystal(p, x, yy, z, sz, r);
  N(90, i => M.crystal(p, -3.2 + 6.4 * seed(i + 2), 0, -1.7 + 3.8 * seed(i + 44), 0.06 + 0.16 * seed(i + 5) ** 2, seed(i) * 3));
  return { cube: [-0.55, 1.95, -0.2], edge: [1.75, 0.9, 0.0] };
};

const gallium = p => {
  const digits = [[-0.46, -0.60, 1.62, 0.150], [-0.13, -0.17, 1.82, 0.155], [0.20, 0.25, 1.73, 0.150], [0.51, 0.67, 1.42, 0.130]].map(([z0, z1, x1, r]) => {
    const A0 = [0.52, 0.0, z0], D = x1 - 0.52, at = t => [0.52 + D * t, 0.02 + 0.2 * t * t, z0 + (z1 - z0) * t];
    return { r, at, pts: [[...A0, r * 1.05], [...at(0.42), r * 0.98], [...at(0.73), r * 0.9], [...at(1), r * 0.8]] };
  });
  const thumb = [[-0.45, -0.02, -0.42, 0.29], [0.05, 0.03, -0.92, 0.19], [0.45, 0.09, -1.12, 0.155], [0.8, 0.17, -1.2, 0.125]];
  const palm = join(0.16, ell([0.02, -0.02, 0.02], [0.78, 0.2, 0.67]), ell([-0.32, 0.03, -0.33], [0.5, 0.22, 0.33]), ell([-0.3, 0.02, 0.36], [0.55, 0.19, 0.28]), cap([0.5, 0, -0.45], [0.55, 0, 0.52], 0.15));
  const wrist = chain([[-3.6, -0.06, 0.05, 0.52], [-1.8, -0.04, 0.02, 0.4], [-0.55, -0.02, 0.0, 0.36]], 0.1);
  const fingers = join(0.025, ...digits.map(d => chain(d.pts, 0.03)));
  const body = join(0.11, palm, chain([[-0.75, -0.02, 0, 0.3], [-0.2, -0.02, 0, 0.3]]), chain(thumb, 0.06));
  const sdf = join(0.075, join(0.14, body, (x, y, z) => wrist(x, y * 1.45, z)), fingers);
  const bez = (a, b, c, d) => Array.from({ length: 40 }, (_, i) => { const t = i / 39, u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); });
  const lines = [[bez([-0.62, 0.02], [-0.3, -0.3], [0.05, -0.48], [0.42, -0.6]), 0.02], [bez([0.02, -0.55], [0.05, -0.25], [-0.12, 0.15], [-0.2, 0.52]), 0.018], [bez([0.33, 0.62], [0.2, 0.25], [0.28, -0.05], [0.5, -0.3]), 0.018], [bez([-0.74, -0.3], [-0.68, -0.05], [-0.68, 0.1], [-0.74, 0.32]), 0.014]];
  for (const d of digits) for (const t of [0.04, 0.44, 0.74]) { const c = d.at(t), w = d.r * 0.82; lines.push([bez([c[0] - 0.02, c[2] - w], [c[0] + 0.02, c[2] - w * 0.3], [c[0] + 0.02, c[2] + w * 0.3], [c[0] - 0.02, c[2] + w]), 0.014]); }
  lines.push([bez([0.4, -1.22], [0.45, -1.12], [0.48, -1.05], [0.52, -0.98]), 0.014]);
  const skin = new THREE.Color(0xeab693), dark = new THREE.Color(0xb9775c), pink = new THREE.Color(0xe59a86);
  const color = (x, y, z) => {
    const c = skin.clone(); if (y < -0.02) return c;
    for (const d of digits) { const q = d.at(1); const r = Math.hypot(x - q[0], z - q[2]); if (r < 0.3) c.lerp(pink, 0.7 * (1 - r / 0.3)); }
    const hp = Math.min(Math.hypot(x + 0.35, z + 0.38), Math.hypot(x + 0.35, z - 0.38), Math.hypot(x - 0.45, z - 0.1)); if (hp < 0.42) c.lerp(pink, 0.5 * (1 - hp / 0.42));
    let m = 9; for (const [pts, w] of lines) for (const q of pts) m = Math.min(m, Math.hypot(x - q[0], z - q[1]) / w);
    if (m < 1.6) c.lerp(dark, 0.85 * Math.max(0, Math.min(1, 1.6 - m)));
    return c;
  };
  blob(p, sdf, [-3.7, -0.62, -1.45], [2.05, 0.55, 1.05], 0.018, vflesh({ roughness: 0.58, clearcoat: 0.18 }), color);
  const sleeve = cyl(p, 0.53, 0.58, 1.3, matte(0x2f6b4a, { roughness: 0.9 }), -3.3, -0.05, 0.05); sleeve.rotation.z = H;
  torus(p, 0.53, 0.055, matte(0x24523a), -2.66, -0.05, 0.05).rotation.y = H;
  const height = (x, z) => { let y = 0.7; while (y > -0.3 && sdf(x, y, z) > 0) y -= 0.004; return y; };
  const m = metal(0xdfe4ea, { roughness: 0.07, metalness: 0.96 });
  const cx = 0.04, cz = 0.0, base = height(cx, cz) - 0.015;
  const pg = new THREE.SphereGeometry(1, 128, 64), pa = pg.attributes.position, pv = new THREE.Vector3();
  for (let i = 0; i < pa.count; i++) {
    pv.fromBufferAttribute(pa, i); const an = Math.atan2(pv.z, pv.x), k = 1 + 0.13 * sin(2 * an + 0.6) + 0.08 * sin(3 * an + 2) + 0.04 * sin(5 * an), rr = Math.hypot(pv.x, pv.z), flatR = rr > 0 ? Math.pow(rr, 0.55) / rr : 0;
    pa.setXYZ(i, pv.x * flatR * k * 0.46, Math.max(-0.25, pv.y) * 0.17 + 0.012 * sin(pv.x * 9) * sin(pv.z * 8), pv.z * flatR * k * 0.39);
  }
  pg.computeVertexNormals(); mesh(p, pg, m, cx, base + 0.03, cz);
  lump(p, cx - 0.08, base + 0.2, cz - 0.02, 0.24, 0.14, 0.2, metal(0xaeb6c0, { roughness: 0.38, metalness: 0.85 }), { k: 5, rough: 0.14 });
  for (const [x, z, r] of [[0.66, 0.22, 0.075], [0.72, -0.2, 0.048], [1.05, -0.14, 0.033]]) ball(p, x, height(x, z) + r * 0.45, z, r, r * 0.7, r, m);
  return { gallium: [cx - 0.08, base + 0.34, cz - 0.02], melted: [cx + 0.33, base + 0.12, cz + 0.2] };
};

const steamCards = p => {
  desk(p, 11.0, 6.2, 0xb07c4a);
  box(p, 9.6, 0.04, 4.6, matte(0x2f4a3c), -0.3, 0.02, 0.2, 0.02);
  const cols = [0xb4512e, 0x3f6f9a, 0x2f8a5b, 0xc99a3a, 0x7a5a9a];
  const y = grp(p, 0, 0.04, 0);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = -3.6 + i * 1.33, z = -1.35 + j * 1.68; if ((i === 2 && j === 1) || (i === 3 && j === 1)) { M.emptySlot(y, x, z); continue; } const c = M.elementCard(y, x, z, i * 3 + j, cols[i]); c.rotation.y = (seed(i * 5 + j) - 0.5) * 0.06; }
  const ink = grp(p, 4.05, 0, -1.5);
  od(lathe(ink, [[0, 0.05], [0.42, 0.05], [0.46, 0.14], [0.44, 0.55], [0, 0.55]], tr(0x14182c, 0.92)), 3);
  vessel(ink, [[0.001, 0.02], [0.48, 0.02], [0.55, 0.12], [0.55, 0.68], [0.34, 0.86], [0.27, 0.9], [0.27, 1.05]], { o: 0.28 });
  torus(ink, 0.27, 0.05, metal(0xc9a45c), 0, 1.07, 0).rotation.x = H;
  const pen = grp(p, 4.0, 0.12, 0.7); pen.rotation.y = 0.35;
  const b = cyl(pen, 0.09, 0.07, 2.0, paint(0x5a2a1c), 0, 0, 0, 24); b.rotation.x = H;
  cyl(pen, 0.095, 0.095, 0.22, metal(0xc9a45c), 0, 0, -1.08).rotation.x = H; const nib = cyl(pen, 0.004, 0.08, 0.5, metal(0xd9b25a), 0, 0, -1.44, 16); nib.rotation.x = -H; nib.scale.z = 0.4;
  return { gap1: [-0.94, 0.1, 0.33], gap2: [0.39, 0.1, 0.33], card: [-3.6, 0.1, -1.35], ink: [4.05, 0.9, -1.5], pen: [4.2, 0.2, 1.3] };
};

const metalA = p => {
  desk(p, 9.0, 4.2);
  M.filterPaper(p, -1.6, 0.3, 1.55);
  M.lump(p, -1.9, 0.33, 0.1, 0.55, 0.34, 0.42, metal(0xaeb3b8, { roughness: 0.55, metalness: 0.65 }), { k: 6, rough: 0.14 });
  M.knifeTool(p, -0.6, 0.05, 0.9, 0.3);
  od(cyl(p, 1.19, 1.19, 1.45, tr(0x86cbea, 0.34), 2.1, 0.81, 0), 2); od(cyl(p, 1.19, 1.19, 0.012, tr(0xcfeefa, 0.55), 2.1, 1.535, 0), 3);
  beaker(p, 2.1, 0, 0, { r: 1.26, h: 2.4 });
  return { a: [-1.9, 0.75, 0.3], knife: [0.3, 0.2, 0.7], beaker: [2.1, 1.0, 1.3], water: [2.9, 1.5, 0.6] };
};

export const SCENES = {
  'open': one(openScene, { elev: 0.17, turn: 0, view: [15.6, 8.8], look: [0, 3.25, -1], px: 160, bleed: true, ground: 0 }),
  'elements': one(elementsShot, { elev: 0.55, turn: -0.08, view: [14.8, 6.2], look: [0, 1.1, 0], px: 180 }),
  'compounds': one(compoundsShot, { elev: 0.38, turn: -0.1, view: [11.4, 5.4], look: [0, 0.8, 0] }),
  'electrolysis': one(hofmann, { elev: 0.2, turn: -0.1, view: [10.6, 8.8], look: [0.1, 3.1, 0] }),
  'gasTestH': one(gasTest('H'), { elev: 0.16, turn: -0.12, view: [8.0, 6.4], look: [0, 2.6, 0] }),
  'gasTestO': one(gasTest('O'), { elev: 0.16, turn: -0.12, view: [8.0, 6.4], look: [0, 2.6, 0] }),
  'naStore': one(naStore, { elev: 0.24, turn: -0.12, view: [9.6, 4.8], look: [0, 1.3, 0] }),
  'naCut': one(naCut, { elev: 0.75, turn: -0.1, view: [8.0, 5.6], look: [0, 0.2, 0.2] }),
  'naWaterLi': one(waterTank('li'), { elev: 0.52, turn: 0, view: [6.8, 5.0], look: [0, 0.9, 0] }),
  'naWaterNa': one(waterTank('na'), { elev: 0.52, turn: 0, view: [6.8, 5.0], look: [0, 0.9, 0] }),
  'naWaterK': one(waterTank('k'), { elev: 0.52, turn: 0, view: [6.8, 5.0], look: [0, 0.9, 0] }),
  'naWaterBeaker': one(naBeaker, { elev: 0.34, turn: -0.12, view: [8.6, 6.4], look: [0.4, 1.9, 0] }),
  'noble': one(nobleAll, { elev: 0.16, turn: -0.08, view: [12.2, 5.6], look: [0, 1.9, 0] }),
  'airship': one(airship, { elev: 0.06, turn: 0, view: [10.6, 6.0], look: [0, 2.6, 0], bleed: true, ground: 0 }),
  'arBulb': one(p => { desk(p, 4.6, 3.0); argonBulb(p, 0, 0, 0, 1.3); return { gas: [0.7, 3.4, 0.5], filament: [0, 3.18, 0.1], glass: [-1.3, 3.3, 0], base: [0.45, 0.8, 0.3] }; }, { elev: 0.14, turn: 0, view: [5.4, 5.8], look: [0, 2.3, 0] }),
  'neon': one(p => { desk(p, 4.6, 2.6, 0x8c8478); neonSign(p, 0, 0); return { tube: [0, 2.5, 0.1] }; }, { elev: 0.1, turn: -0.12, view: [5.4, 4.0], look: [0, 1.4, 0] }),
  'metalOn': one(circuit('cu'), { elev: 0.62, turn: -0.08, view: [10.2, 6.2], look: [0, 0.5, 0] }),
  'metalOnAl': one(circuit('al'), { elev: 0.62, turn: -0.08, view: [10.2, 6.2], look: [0, 0.5, 0] }),
  'metalOff': one(circuit('s'), { elev: 0.62, turn: -0.08, view: [10.2, 6.2], look: [0, 0.5, 0] }),
  'hammerCu': one(hammerShot('cu'), { elev: 0.42, turn: -0.1, view: [11.4, 6.4], look: [0.9, 1.3, 0] }),
  'hammerAl': one(hammerShot('al'), { elev: 0.42, turn: -0.1, view: [11.4, 6.4], look: [0.9, 1.3, 0] }),
  'hammerS': one(hammerShot('s'), { elev: 0.42, turn: -0.1, view: [11.4, 6.4], look: [0.9, 1.3, 0] }),
  'molKit': one(molKit, { elev: 0.68, turn: 0, view: [12.2, 7.4], look: [0, 0.4, -0.2], px: 180 }),
  'molWater': one(molOne(water, [[0, 1], [0, 2]], 0, 0.5), molView),
  'molCO2': one(molOne(co2, [[0, 1, 2], [0, 2, 2]], 0.25, 0.55), molView),
  'molNH3': one(molOne(nh3, [[0, 1], [0, 2], [0, 3]], 0.55, 0.33), molView),
  'molCH4': one(molOne(ch4, [[0, 1], [0, 2], [0, 3], [0, 4]], 0.3, 0.33), molView),
  'ionMove0': one(ionShot(false), { elev: 0.72, turn: 0, view: [11.6, 7.0], look: [0, 0.4, -0.5] }),
  'ionMove1': one(ionShot(true), { elev: 0.72, turn: 0, view: [11.6, 7.0], look: [0, 0.4, -0.5] }),
  'conductSalt': one(conduct(true, 0x86cbea), { elev: 0.34, turn: -0.08, view: [9.2, 5.4], look: [0, 1.5, 0] }),
  'conductSugar': one(conduct(false, 0x86cbea), { elev: 0.34, turn: -0.08, view: [9.2, 5.4], look: [0, 1.5, 0] }),
  'conductPair': one(conductPair, { elev: 0.34, turn: -0.06, view: [16.8, 5.8], look: [0, 1.4, 0], px: 140 }),
  'flameLi': one(flameShot('li'), { elev: 0.12, turn: 0, view: [6.0, 5.8], look: [0.4, 2.4, 0], bleed: true }),
  'flameNa': one(flameShot('na'), { elev: 0.12, turn: 0, view: [6.0, 5.8], look: [0.4, 2.4, 0], bleed: true }),
  'flameK': one(flameShot('k'), { elev: 0.12, turn: 0, view: [6.0, 5.8], look: [0.4, 2.4, 0], bleed: true }),
  'precip': one(precipShot([0xf6f5ee, 0xf7cc14]), { elev: 0.16, turn: -0.08, view: [6.4, 5.4], look: [0, 1.6, 0] }),
  'precipWhite': one(precipShot([0xf6f5ee]), { elev: 0.16, turn: -0.08, view: [5.6, 5.4], look: [0, 1.6, 0] }),
  'saltScope': one(saltScope, { elev: 0.42, turn: -0.15, view: [9.6, 7.6], look: [0, 1.9, 0] }),
  'saltCrystal': one(saltBig, { elev: 0.55, turn: -0.2, view: [8.4, 5.8], look: [0, 0.6, 0] }),
  'gallium': one(gallium, { elev: 1.12, turn: 0, view: [4.6, 3.1], look: [-0.15, 0, -0.1], px: 300, ground: 0, bleed: true }),
  'steamCards': one(steamCards, { elev: 0.82, turn: -0.04, view: [11.6, 6.6], look: [0, 0.1, 0.1], px: 170 }),
  'metalA': one(metalA, { elev: 0.4, turn: -0.08, view: [9.6, 5.4], look: [0, 0.9, 0] }),
};
