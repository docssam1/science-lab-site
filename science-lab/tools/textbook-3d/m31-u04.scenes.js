// 중3-1 4단원 「운동과 에너지」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import * as M from './parts-m31-u04.js';
import { bus, bike } from './parts-s42-u04.js';
import { sedan } from './parts-m11-u01.js';
import { train, runner } from './parts-s61-u02.js';
const { THREE, PI, H, N, grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, ball, seed, cloud, child, tree, grass, land, fbm } = M;
const { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [11, 8], look: [0, 1.2, 0], ground: 0.2, ...o, build });

const park = p => {
  M.sky(p, '#73b8ea', '#e3f3fb');
  box(p, 34, 0.5, 22, matte(0x93bb62), 0, -0.26, 1.5, 0.02); box(p, 34, 0.5, 4, matte(0x93bb62), 0, -0.262, -11.4, 0.02);
  grass(p, [-7.5, 7.5, -9, 9.5], { n: 17000, size: 0.12, skip: (x, z) => z > 2.7 && z < 4.3 });
  M.tiles(p, 0, 3.5, 17, 1.5, { s: 0.5, y: 0.03 });
  for (const [x, z, sx, sy] of [[-6, -9.6, 4.2, 1.5], [-1.2, -10, 3.8, 1.1], [3.6, -9.8, 4.6, 1.7], [7.6, -9.2, 3, 1.3]]) { ball(p, x, -0.2, z, sx, sy, 1.2, matte(0x7ea85c)); N(46, i => tree(p, x + (seed(i + x) - 0.5) * sx * 1.6, sy * 0.55 * (1 - ((seed(i + x) - 0.5) * 1.6) ** 2) - 0.1, z + 0.9 + 0.5 * seed(i * 3), 0.34 + 0.2 * seed(i * 7), i % 3 === 0 ? 1 : 0)); }
  for (const [x, y, s] of [[-3.9, 9.0, 1.7], [-3.0, 8.85, 1.1], [3.4, 8.3, 2.0], [4.5, 8.2, 1.3], [1.5, 5.6, 1.1], [-4.6, 5.2, 1.2]]) cloud(p, x, y, -11, s, 0.95, 0xffffff);
  M.ferris(p, 3.0, 3.9, -7.2, 2.4);
  M.tent(p, -4.3, -5.0, 1.15, 0xd8503c); M.tent(p, -2.1, -6.3, 0.95, 0x3d8f86); M.tent(p, 0.3, -6.6, 0.8, 0xe0962f);
  const tr = M.track(p, [[-7.4, 0.9, -3.4], [-5.9, 1.7, -3.0], [-4.6, 3.9, -2.2], [-3.4, 6.2, -1.3], [-2.4, 7.15, -0.6], [-1.45, 7.3, -0.05], [-0.55, 6.75, 0.45], [0.25, 5.15, 0.9], [0.95, 3.0, 1.3], [1.75, 1.35, 1.5], [2.7, 1.0, 1.45], [3.25, 1.75, 1.1], [3.85, 2.95, 0.5], [4.45, 3.1, -0.45], [4.75, 2.15, -1.6], [4.0, 1.35, -2.7], [2.2, 1.05, -3.2], [-0.4, 1.0, -3.6], [-3.0, 0.9, -4.0], [-7.4, 0.9, -4.2]], { every: 1.2 });
  let top = 0, best = 0; for (let s = 0; s < tr.L * 0.6; s += 0.05) { const y = tr.frame(s).P.y; if (y > best) { best = y; top = s; } }
  const cars = [{ s: top + 1.0, nose: true, color: 0x1f7a57, riders: [{ shirt: 0xf2b632, cheer: true, look: 0.6 }, { shirt: 0xd8503c, cheer: true, hair: 0x5b3b26, look: 0.75, long: true }] }, { s: top - 0.55, color: 0x2e6fb4, riders: [{ shirt: 0x7b3446, look: 0.6, hair: 0x2a201a }, { shirt: 0x3d9a74, cheer: true, look: 0.8 }] }, { s: top - 2.1, color: 0xc8453a, riders: [{ shirt: 0xf6f2e6, cheer: true, hair: 0x6b4a2a, look: 0.7, long: true }, { shirt: 0x46699c, look: 0.85 }] }];
  const out = {};
  cars.forEach((c, i) => { const g = M.coasterCar(p, c); tr.place(g, c.s, 0.02); out['car' + (i + 1)] = M.at2(g, [0, 1.0, 0]); if (i < 2) { const a = tr.frame(c.s - 0.72), b = tr.frame(c.s - 0.83); line(p, a.P.clone().addScaledVector(a.U, 0.26).toArray(), b.P.clone().addScaledVector(b.U, 0.26).toArray(), metal(0x555d66), 0.07); } });
  M.fence(p, -6.4, -0.7, 2.65); M.fence(p, 4.4, 6.6, 2.65);
  M.flowers(p, -5.6, -2.6, 1.7, 2.4, 90); M.flowers(p, 3.6, 5.6, 1.9, 2.5, 60);
  tree(p, -5.0, 0, 0.6, 1.7); tree(p, -4.1, 0, -0.4, 1.2, 1); tree(p, 5.25, 0, 0.6, 1.5); tree(p, -5.3, 0, 4.7, 1.0); tree(p, 5.4, 0, 4.6, 1.1, 1); tree(p, -1.6, 0, -2.4, 0.95); tree(p, -0.5, 0, -2.0, 0.8, 1); tree(p, 2.2, 0, -4.8, 1.0); tree(p, 4.8, 0, -4.4, 1.2, 1);
  M.lampPost(p, -3.0, 2.3, 1.7); M.lampPost(p, 3.9, 2.3, 1.7);
  const who = (x, z, s, o) => { const g = grp(p, x, 0.04, z); g.scale.setScalar(s); child(g, 0, 0, o); return g; };
  who(-3.6, 3.4, 0.62, { turn: PI - 0.5, shirt: 0x3d9a74, hands: [[-0.5, 1.0, 0.1], [0.55, 2.7, -0.2]] }); who(-3.0, 3.7, 0.54, { turn: PI - 0.3, shirt: 0xd8503c, hair: 0x5b3b26 });
  const v = who(-1.4, 3.3, 0.6, { turn: 0.5, shirt: 0xf2b632, hands: [[-0.45, 1.0, 0.1], [0.42, 1.7, 0.45]] }); M.balloons(v, 0.45, 2.75, 0.45, 1.25);
  who(1.4, 3.5, 0.62, { turn: H, shirt: 0x46699c, feet: [[-0.16, 0.1, -0.4], [0.16, 0.08, 0.42]], hands: [[-0.45, 1.1, 0.34], [0.45, 1.1, -0.3]] }); who(4.3, 3.4, 0.56, { turn: -0.5, shirt: 0x7b3446, bag: false });
  out.top = tr.frame(top).P.toArray(); out.low = tr.frame(top + 8.2).P.toArray(); out.hill = [4.2, 3.2, 0];
  return out;
};


const straight = (build, o = {}) => one(build, { elev: 0.1, turn: 0, ground: 0, ...o });
const l1 = p => {
  M.board(p, -7.35, 7.35, -1.15, 2.15, -0.75);
  M.rail(p, -7.15, 7.05, { feet: false });
  const out = {};
  [0, 12, 24, 36, 48, 60].forEach((cm, i) => { const x = -6 + cm * 0.2; M.labCart(p, x, 0.01, 0, { s: 1, len: 1.3 }); out['p' + i] = [x, 0.99, 0]; line(p, [x, 0.0, 0.62], [x, -0.24, 0.62], M.flat(0xf4b62c), 0.012); });
  M.rulerH(p, -6, -0.24, 0.62, 63, 0.2, { h: 0.6, over: 0.35 });
  for (let cm = 0; cm <= 60; cm += 10) out['r' + cm] = [-6 + cm * 0.2, -0.64, 0.66];
  for (const cm of [12, 24, 36, 48]) out['r' + cm] = [-6 + cm * 0.2, -0.64, 0.66];
  out.unit = [6.65, -0.64, 0.66];
  return out;
};
const FALL = [0, 4.9, 19.6, 44.1, 78.4];
const U = 0.08, TOPY = 7.0, yOf = cm => TOPY - cm * U;
const stripY = out => { for (let cm = 0; cm <= 80; cm += 10) out['r' + cm] = [0, yOf(cm), 0.05]; return out; };
const l2 = p => {
  M.board(p, -1.5, 1.6, 0.05, 8.1, -0.5);
  M.rulerV(p, -0.82, TOPY, 0, 82, U, { w: 0.56, over: 0.25 });
  M.magnet(p, 0.35, TOPY + 0.2, 0, 1.1);
  const out = {};
  FALL.forEach((cm, i) => { M.steelBall(p, 0.35, yOf(cm), 0, 0.17); out['b' + i] = [0.35, yOf(cm), 0]; });
  for (let cm = 0; cm <= 80; cm += 10) out['r' + cm] = [-1.04, yOf(cm), 0.05];
  for (const cm of [4.9, 19.6, 44.1, 78.4]) out['h' + Math.round(cm * 10)] = [-0.54, yOf(cm), 0.05];
  return out;
};
const i2 = p => {
  M.board(p, -2.0, 2.0, 0.05, 8.1, -0.5);
  M.rulerV(p, 0, TOPY, 0, 82, U, { w: 0.56, over: 0.25 });
  const out = {};
  for (const x of [-1.15, 1.15]) M.magnet(p, x, TOPY + 0.25, 0, 1.1);
  FALL.forEach((cm, i) => { M.steelBall(p, -1.15, yOf(cm), 0, 0.19); M.rubberBall(p, 1.15, yOf(cm), 0, 0.19); out['a' + i] = [-1.15, yOf(cm), 0]; out['b' + i] = [1.15, yOf(cm), 0]; });
  for (let cm = 0; cm <= 80; cm += 10) out['r' + cm] = [-0.22, yOf(cm), 0.05];
  out.steel = [-1.15, 0.3, 0]; out.rubber = [1.15, 0.3, 0];
  return out;
};
const i1 = p => {
  const a = grp(p, -2.3, 0.42, 0); M.rail(a, -1.8, 1.8); const ca = M.labCart(a, -0.6, 0.01, 0, { flag: false, s: 1.2 });
  const b = grp(p, 2.3, 0, 0), ang = 0.24, L = 3.6, rise = L * sin(ang);
  const t = grp(b, 0, 0.42 + rise / 2, 0); t.rotation.z = -ang; M.rail(t, -1.8, 1.8, { feet: false }); M.labCart(t, -0.75, 0.01, 0, { flag: false, s: 1.2 });
  M.woodBlockG(b, -1.55, 0, 0, 0.6, rise * 0.45, 1.3); M.woodBlockG(b, -1.55, rise * 0.45, 0, 0.6, rise * 0.45 + 0.08, 1.3, 0xc48a4e);
  M.woodBlockG(b, 1.55, 0, 0, 0.5, 0.18, 1.3);
  return { A: [-2.3, 2.25, 0], B: [2.3, 2.55, 0], cartA: [-2.9, 0.85, 0.5], cartB: [1.55, 1.45, 0.5] };
};
const gear = p => {
  M.rail(p, -3.4, 3.4); M.labCart(p, -1.3, 0.01, 0); const out = { cart: [-1.3, 0.4, 0.5] };
  M.gate(p, 1.4, -0.1, 0); out.gate = [1.4, 1.5, 0]; return out;
};


const GY = 0.3;
const tubeAir = p => {
  const out = {};
  [[-1.5, false], [1.5, true]].forEach(([x, vac], i) => {
    M.tubeBase(p, x, 0, 0.92, GY); M.longTube(p, x, 0, GY, 6.3, 0.62, { valve: vac });
    const fy = vac ? 3.3 : 5.0, by = vac ? 3.3 : 2.2;
    M.feather(p, x - 0.2, fy, 0, { len: 1.15, w: 0.32, rot: [0, 0, vac ? 0.35 : 1.2] });
    M.steelBall(p, x + 0.28, by, 0, 0.17);
    out['feather' + i] = [x - 0.2, fy, 0]; out['ball' + i] = [x + 0.28, by, 0]; out['under' + i] = [x, 0.02, 0.95]; out['tube' + i] = [x + 0.62, 5.6, 0];
  });
  const pm = M.pump(p, 4.1, 0.1, 1);
  tube(p, [[2.43, GY + 0.1, 0], [2.85, GY + 0.12, 0.05], [3.1, 1.0, 0.1], [3.7, 1.55, 0.1], [4.5, 1.35, 0.1], pm.nozzle], 0.065, matte(0x33383d));
  out.pump = [4.1, 0.6, 0.6];
  return out;
};
const tubes2 = p => {
  const out = {};
  [[-1.25, 2.3, 2.3], [1.25, 4.85, 2.3]].forEach(([x, fy, by], i) => {
    M.tubeBase(p, x, 0, 0.92, GY); M.longTube(p, x, 0, GY, 6.3, 0.66);
    M.feather(p, x - 0.2, fy, 0, { len: 1.15, w: 0.33, rot: [0, 0, 1.15] }); M.steelBall(p, x + 0.3, by, 0, 0.18);
    out['feather' + i] = [x - 0.2, fy, 0]; out['ball' + i] = [x + 0.3, by, 0]; out['under' + i] = [x, 0.02, 0.95];
  });
  return out;
};
const tubeHold = p => {
  M.tubeBase(p, 0, 0, 1.25, GY); M.longTube(p, 0, 0, GY, 6.0, 0.98, { valve: true });
  const y = 5.0, al = metal(0xaab3bd, { roughness: 0.3 }), dk = matte(0x2b3036);
  line(p, [0, 6.1, 0], [0, 5.62, 0], al, 0.035); box(p, 1.45, 0.08, 0.34, dk, 0, 5.6, 0, 0.02);
  for (const s of [-1, 1]) { line(p, [s * 0.62, 5.58, 0], [s * 0.62, y - 0.22, 0], al, 0.028); box(p, 0.46, 0.06, 0.34, al, s * 0.42, y - 0.24, 0, 0.015); }
  M.feather(p, -0.42, y - 0.08, 0, { len: 0.7, w: 0.2, rot: [0, 0, H - 0.05] }); M.steelBall(p, 0.42, y - 0.04, 0, 0.17);
  const pm = M.pump(p, 2.7, 0.1, 1.05);
  tube(p, [[1.3, GY + 0.1, 0], [1.6, GY + 0.1, 0.05], [1.9, 1.1, 0.1], [2.5, 1.6, 0.1], [3.2, 1.45, 0.1], pm.nozzle], 0.065, matte(0x33383d));
  return { feather: [-0.42, y - 0.08, 0], ball: [0.42, y - 0.04, 0], tube: [-0.98, 3.0, 0], pump: [2.7, 0.7, 0.7], valve: [1.2, GY + 0.1, 0] };
};
const paperFall = p => {
  M.paperSheetF(p, -2.2, 2.05, 0, 2.1, 2.2, { rot: [-1.15, 0.3, 0.1] });
  M.crumple(p, 2.2, 0.95, 0, 0.6);
  for (const [x, y] of [[-2.2, 2.85], [2.2, 2.0]]) for (const [dx, l] of [[-0.4, 0.3], [0, 0.45], [0.4, 0.3]]) M.quiet(line(p, [x + dx, y, 0], [x + dx, y + l, 0], M.ghost(0x6f7a85, 0.65), 0.025));
  return { sheet: [-2.2, 2.05, 0], ball: [2.2, 0.95, 0] };
};


const floor = (p, w, d, c = 0xe4d3b2, x = 0, z = 0) => box(p, w, 0.14, d, matte(c), x, -0.07, z, 0.04);
const FY = 0.0;
const pile = p => {
  const out = {};
  floor(p, 10.6, 2.4, 0xcdbf9f, 0, 0);
  [[-3.3, 1, 0.22], [0, 2, 0.44], [3.3, 3, 0.66]].forEach(([x, m, d], i) => {
    const top = 2.6 - d;
    M.sandBox(p, x, 0, 1.7, 1.5, 1.0);
    M.stakeG(p, x, top - 1.9, 0.3, { len: 1.9, r: 0.2 });
    const g = cyl(p, 0.22, 0.22, d, M.ghost(0x8a6a48, 0.3), x, top + d / 2, 0.3, 32); M.quiet(g);
    for (const yy of [2.6, top]) M.quiet(line(p, [x - 0.45, yy, 0.55], [x + 0.62, yy, 0.55], M.flat(0xc8453a), 0.01));
    const wy = 2.6 + m * 1.55, al = metal(0xaab3bd, { roughness: 0.3 });
    for (const s of [-1, 1]) line(p, [x + s * 0.52, 1.65, 0.3], [x + s * 0.52, wy + 1.0, 0.3], al, 0.032);
    box(p, 1.3, 0.12, 0.3, paint(0x2a3646), x, wy + 1.02, 0.3, 0.03);
    M.weight(p, x, wy, 0.3);
    for (const s of [-1, 1]) box(p, 0.14, 0.12, 0.16, paint(0x2f6b4a), x + s * 0.5, wy + 0.3, 0.3, 0.03);
    line(p, [x, wy + 0.93, 0.3], [x, wy + 0.82, 0.3], al, 0.02);
    M.rulerV(p, x - 1.02, 2.6 + m * 1.55, 0.3, m * 20, 1.55 / 20, { w: 0.3, over: 0.06 });
    line(p, [x - 1.02, 0.1, 0.24], [x - 1.02, 2.6, 0.24], al, 0.045);
    M.quiet(line(p, [x - 1.05, wy, 0.36], [x - 0.42, wy, 0.36], M.flat(0x2a3646), 0.008));
    out['w' + m] = [x, wy + 0.3, 0.75]; out['top' + m] = [x - 0.87, wy, 0.36]; out['zero' + m] = [x - 0.87, 2.6, 0.36]; out['before' + m] = [x + 0.66, 2.6, 0.55]; out['after' + m] = [x + 0.66, top, 0.55]; out['stake' + m] = [x + 0.2, top - 0.2, 0.5];
  });
  return out;
};
const nail = p => {
  const out = {}, al = metal(0xaab3bd, { roughness: 0.3 }), dk = paint(0x2a3646);
  box(p, 4.2, 0.18, 2.2, dk, 0.2, 0.09, 0, 0.06);
  const foam = box(p, 2.0, 1.0, 1.4, matte(0xf1f0ea, { roughness: 1 }), 0, 0.68, 0, 0.08);
  N(900, i => { const face = i % 3; const u = seed(i) - 0.5, v = seed(i * 1.9 + 5) - 0.5; const q = face === 0 ? [u * 1.9, 0.68 + v * 0.9, 0.705] : face === 1 ? [u * 1.9, 1.185, v * 1.3] : [1.0, 0.68 + v * 0.9, u * 1.3]; ball(p, ...q, 0.028, 0.028, 0.028, matte(i % 2 ? 0xfbfaf6 : 0xdedcd2)); });
  const st = metal(0x8d969f, { roughness: 0.3 });
  cyl(p, 0.07, 0.07, 0.7, st, 0, 1.45, 0, 24); cyl(p, 0.2, 0.2, 0.07, st, 0, 1.82, 0, 32);
  M.quiet(lathe(p, [[0.56, 1.19], [0.56, 6.2]], glass(0xcfe9f5, 0.17), 0, 0, 0, 64)); for (const y of [1.22, 3.7, 6.2]) torus(p, 0.56, 0.028, glass(0x8fbdd2, 0.9), 0, y, 0).rotation.x = H;
  M.weight(p, 0, 4.7, 0, { r: 0.42, h: 0.7, c: 0x9aa3ad }); line(p, [-0.75, 4.64, 0], [0.75, 4.64, 0], metal(0xc8453a), 0.045); torus(p, 0.12, 0.035, metal(0xc8453a), 0.87, 4.64, 0);
  M.rulerV(p, -1.55, 4.7, -0.1, 58, 0.06, { w: 0.4, over: 0.15, flip: true });
  cyl(p, 0.07, 0.07, 6.6, al, -2.0, 3.3, -0.3, 24); for (const y of [1.6, 4.0, 6.0]) { box(p, 0.24, 0.24, 0.24, dk, -2.0, y, -0.3, 0.05); if (y > 1.7) line(p, [-2.0, y, -0.3], [-0.56, y, -0.1], al, 0.035); } line(p, [-2.0, 1.6, -0.3], [-1.55, 1.6, -0.2], al, 0.035);
  return { weight: [0.4, 5.05, 0.2], tube: [0.56, 2.8, 0], nail: [0.18, 1.82, 0], foam: [0.95, 0.5, 0.72], ruler: [-1.75, 3.0, -0.1], high: [-1.35, 4.7, -0.1], low: [-1.35, 1.22, -0.1], pin: [0.87, 4.64, 0] };
};
const table = (p, w, d = 1.9) => { box(p, w, 0.22, d, matte(0xdba765, { roughness: 0.6 }), 0, -0.11, 0, 0.05); for (let i = 0; i < 4; i++) tube(p, N(14, k => [-w / 2 + 0.15 + (w - 0.3) * k / 13, 0.002, -d * 0.36 + i * d * 0.24 + 0.04 * sin(k * 0.9 + i * 2)]), 0.006, matte(0xa9713f)); };
const cartBlock = p => {
  table(p, 8.4);
  M.woodBlockG(p, 1.9, 0, 0, 1.05, 0.85, 1.0);
  const g = box(p, 1.05, 0.85, 1.0, M.ghost(0x8a949e, 0.22), 0.25, 0.425, 0, 0.04); M.quiet(g);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) M.quiet(line(p, [0.25 + sx * 0.52, 0, sz * 0.5], [0.25 + sx * 0.52, 0.85, sz * 0.5], M.flat(0x7d8791), 0.01)); for (const y of [0.01, 0.85]) for (const s of [-1, 1]) { M.quiet(line(p, [-0.27, y, s * 0.5], [0.77, y, s * 0.5], M.flat(0x7d8791), 0.01)); M.quiet(line(p, [0.25 + s * 0.52, y, -0.5], [0.25 + s * 0.52, y, 0.5], M.flat(0x7d8791), 0.01)); }
  M.labCart(p, 0.52, 0, 0, { flag: false, load: 1 });
  M.gate(p, -2.0, -0.06, 0, { w: 1.45 });
  for (const x of [-0.27, 1.38]) M.quiet(line(p, [x, 0.012, 0.55], [x, 0.012, 0.9], M.flat(0xc8453a), 0.016));
  return { cart: [0.52, 0.5, 0.5], block: [1.9, 0.85, 0], ghost: [0.25, 0.85, 0], gate: [-2.0, 1.5, 0], start: [-0.27, 0.012, 0.9], end: [1.38, 0.012, 0.9], tail: [-0.45, 0.5, 0] };
};
const cartAbout = p => {
  table(p, 5.8, 2.2);
  box(p, 3.0, 0.03, 1.6, matte(0x8a7f72, { roughness: 1 }), 1.3, 0.015, 0, 0.008);
  N(1100, i => ball(p, -0.18 + 2.96 * seed(i), 0.032, (seed(i + 3000) - 0.5) * 1.55, 0.016, 0.01, 0.016, matte([0x6f665b, 0xb3a898, 0x9a8f80][i % 3])));
  M.labCart(p, -1.35, 0, 0, { flag: false, load: 2, spring: false });
  M.woodBlockG(p, 0.2, 0.03, 0, 1.0, 0.85, 1.0);
  return { cart: [-1.35, 0.95, 0], front: [-0.55, 0.5, 0], block: [0.2, 0.9, 0], mat: [2.1, 0.05, 0.8], tail: [-2.4, 0.5, 0] };
};


// 일의 뜻: 밀기
const who = (p, x, z, s, o) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); child(g, 0, 0, o); return g; };
const PUSH = { turn: H, hip: [0, 0.88, -0.12], chest: [0, 1.5, 0.14], head: [0, 2.06, 0.32], feet: [[-0.2, 0.08, -0.62], [0.2, 0.08, -0.02]], knees: [[-0.2, 0.46, -0.38], [0.2, 0.52, 0.12]], hands: [[-0.34, 1.42, 0.8], [0.34, 1.42, 0.8]], elbows: [[-0.5, 1.24, 0.44], [0.5, 1.24, 0.44]] };
const carton = (p, x, y, z, w, h, d, c = 0xd9a766) => { const g = grp(p, x, y, z); box(g, w, h, d, matte(c, { roughness: 0.8 }), 0, h / 2, 0, 0.05); box(g, w + 0.008, 0.01, d * 0.2, matte(0xf0dca8), 0, h + 0.002, 0, 0.002); box(g, w * 0.16, h * 0.3, 0.01, matte(0xf0dca8), 0, h * 0.85, d / 2 + 0.004, 0.002); for (const s of [-1, 1]) { box(g, 0.04, h * 0.16, 0.012, matte(0x8a5f30), w * 0.28 + s * 0.09, h * 0.25, d / 2 + 0.006, 0.003); box(g, 0.14, 0.05, 0.012, matte(0x8a5f30), w * 0.28 + s * 0.09, h * 0.36, d / 2 + 0.006, 0.003); } return g; };
const brick = (p, x, w, h, t = 0.5) => { box(p, t, h, w, matte(0xd8cdbd, { roughness: 1 }), x, h / 2, 0, 0.02); for (let j = 0; j < h / 0.24 - 1; j++) for (let k = 0; k < 6; k++) { const bw = w / 5, z = -w / 2 + bw * (k + (j % 2 ? 0 : 0.5)); const z0 = Math.max(-w / 2, z - bw / 2), z1 = Math.min(w / 2, z + bw / 2); if (z1 - z0 > 0.05) box(p, t + 0.05, 0.2, z1 - z0 - 0.04, matte([0xb8583f, 0xa94f39, 0xc46a4c][(j + k) % 3]), x, 0.12 + j * 0.24, (z0 + z1) / 2, 0.015); } box(p, t + 0.18, 0.12, w + 0.12, matte(0xb9b2a4), x, h + 0.02, 0, 0.03); };
const work = p => {
  M.tiles(p, -3.5, 0, 6.2, 2.6, { s: 0.6, y: 0.0 }); M.tiles(p, 3.5, 0, 6.2, 2.6, { s: 0.6, y: 0.0 });
  who(p, -5.0, 0, 1, { ...PUSH, shirt: 0x46699c }); carton(p, -3.55, 0.02, 0, 1.3, 1.5, 1.2);
  for (const [y, l] of [[0.35, 0.55], [0.75, 0.8], [1.15, 0.55]]) M.quiet(line(p, [-5.75 - l, y, 0.4], [-5.75, y, 0.4], M.ghost(0x6f7a85, 0.6), 0.025));
  who(p, 3.0, 0, 1, { ...PUSH, shirt: 0xd8503c, hair: 0x5b3b26 }); brick(p, 4.06, 2.2, 3.0);
  return { push: [-4.2, 1.45, 0.3], box: [-3.55, 1.52, 0], move: [-2.4, 0.8, 0], wallPush: [3.75, 1.45, 0.3], wall: [4.1, 3.05, 0], one: [-3.9, 0, 1.3], two: [3.5, 0, 1.3] };
};


// ── 다섯 장면 모음
const five = (build, o = {}) => one(build, { elev: 0.2, turn: -0.22, view: [6, 4.8], look: [0, 1.8, 0], px: 200, ...o });
const base = (p, c = 0xe4d9c2, w = 5.2, d = 2.6) => box(p, w, 0.22, d, matte(c), 0, -0.11, 0, 0.09);
const meadow = (p, w = 5.2, d = 2.6) => { base(p, 0x93bb62, w, d); grass(p, [-w / 2 + 0.15, w / 2 - 0.15, -d / 2 + 0.15, d / 2 - 0.15], { n: 900, size: 0.13 }); };
const apple = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, [[0, -0.22], [0.12, -0.25], [0.25, -0.12], [0.28, 0.05], [0.22, 0.2], [0.11, 0.25], [0, 0.18]], paint(0xd0342c, { roughness: 0.25 }), 0, 0, 0, 40); line(g, [0, 0.17, 0], [0.04, 0.37, 0], matte(0x6b4a2a), 0.022); ball(g, 0.13, 0.33, 0, 0.12, 0.025, 0.07, matte(0x4f8f3a)); };
const leaf = (p, x, y, z, a) => { const l = ball(p, x, y, z, 0.24, 0.05, 0.12, matte(a > 0 ? 0x5f9a42 : 0x74ad4c)); l.rotation.set(0.5, a * 1.3, a * 0.8); };
const n1a = p => {
  meadow(p);
  tube(p, [[-1.85, 0, -0.4], [-1.8, 1.3, -0.4], [-1.9, 2.4, -0.4], [-1.7, 3.5, -0.4]], 0.24, matte(0x7b5535));
  tube(p, [[-1.85, 2.7, -0.4], [-0.8, 3.25, -0.2], [0.3, 3.3, 0], [1.5, 3.5, 0]], 0.09, matte(0x7b5535));
  for (const [a, b] of [[[-0.6, 3.25, -0.2], [-0.3, 3.75, -0.1]], [[0.6, 3.33, 0], [1.0, 2.95, 0.15]]]) line(p, a, b, matte(0x7b5535), 0.045);
  N(230, i => { const u = seed(i), x = -2.1 + 4.0 * seed(i * 3 + 1), y = 3.55 + 0.75 * (seed(i * 7) - 0.3) * (1 - ((x + 0.3) / 2.5) ** 2); leaf(p, x, y, -0.5 + 0.55 * seed(i * 11), u - 0.5); });
  apple(p, -0.85, 3.02, 0.15); line(p, [-0.85, 3.36, 0.05], [-0.85, 3.23, 0.13], matte(0x6b4a2a), 0.018); apple(p, 1.45, 3.14, 0.1, 0.9);
  line(p, [0.55, 3.3, 0.05], [0.57, 3.08, 0.12], matte(0x6b4a2a), 0.02); apple(p, 0.5, 1.6, 0.35, 1.1); leaf(p, 0.95, 2.2, 0.3, 0.4);
  apple(p, -0.6, 0.25, 0.7, 0.85);
  return { fruit: [0.5, 1.6, 0.6], stem: [0.57, 3.08, 0.12] };
};
const road = (p, w, d, c = 0x6b6e72) => { box(p, w, 0.2, d, matte(c, { roughness: 0.95 }), 0, -0.1, 0, 0.05); for (let x = -w / 2 + 0.35; x < w / 2 - 0.4; x += 0.9) box(p, 0.45, 0.012, 0.08, matte(0xf5f1e6), x + 0.2, 0.004, 0, 0.003); };
const n1b = p => {
  base(p, 0xc9c2b4, 6.6, 3.4); box(p, 6.6, 0.014, 2.0, matte(0x6b6e72), 0, 0.007, -0.5, 0.004);
  bus(p, -0.55, 0.01, -0.55, 0.8, { color: 0x2e6fb4 }); M.stopSign(p, 2.45, 0.85, 2.0);
  const g = grp(p, 1.75, 0, 0.95); g.scale.setScalar(0.62); child(g, 0, 0, { turn: PI - 0.5, shirt: 0xd9a441 }); const bk = grp(g, 0, 0, 0); bk.rotation.y = PI - 0.5; box(bk, 0.62, 0.66, 0.34, paint(0xc8453a), 0, 1.36, -0.42, 0.14); box(bk, 0.4, 0.26, 0.08, paint(0xa93a30), 0, 1.22, -0.62, 0.04);
  return { bus: [-0.55, 1.2, 0.2], stop: [2.45, 2.1, 0.85] };
};
const snowGround = (p, w, d) => { box(p, w, 0.22, d, matte(0xf2f6fa, { roughness: 0.95 }), 0, -0.11, 0, 0.09); N(260, i => ball(p, -w / 2 + 0.2 + (w - 0.4) * seed(i), 0.005, -d / 2 + 0.15 + (d - 0.3) * seed(i + 500), 0.05, 0.02, 0.05, matte(0xffffff))); };
const sitter = (g, o = {}) => child(g, 0, 0, { turn: H, hip: [0, 0.42, -0.2], chest: [0, 1.04, -0.22], head: [0, 1.62, -0.14], feet: [[-0.2, 0.34, 0.66], [0.2, 0.34, 0.66]], knees: [[-0.22, 0.76, 0.3], [0.22, 0.76, 0.3]], hands: [[-0.26, 0.72, 0.42], [0.26, 0.72, 0.42]], ...o });
const n1c = p => {
  const ang = 0.34, hAt = x => 1.0 - x * Math.tan(ang) * 0.9;
  snowGround(p, 5.6, 2.8);
  const top = q => q < 0.9 ? 2.2 - (q + 2.8) * (1.86 / 3.7) : q < 1.6 ? 0.34 - (q - 0.9) * (0.3 / 0.7) : 0.04;
  M.extrude(p, [[[-2.8, 0]], [[1.5, 0]], [[0.9, 0.06]], [[-2.8, 1.92]]], 2.16, matte(0x9c7656, { roughness: 1 }), 0.05, 0, 0, -0.1);
  M.extrude(p, [[[-2.8, 1.88]], [[0.9, 0.02]], [[2.6, 0]], [[1.6, 0.06]], [[0.9, 0.34], [1.3, 0.12]], [[-2.8, 2.2]]], 2.3, matte(0xdcebf8, { roughness: 0.95 }), 0.07, 0, 0, -0.1);
  N(90, i => { const q = -2.7 + 3.5 * seed(i + 41); ball(p, q, top(q) - 0.2 - 0.05 * seed(i + 7), 1.085, 0.11 + 0.08 * seed(i + 5), 0.045 + 0.035 * seed(i + 3), 0.015, matte([0xe9f3fc, 0xc9def3, 0xd8e8f8][i % 3], { roughness: 1 })); });
  N(1500, i => { const q = -2.75 + 4.3 * seed(i + 11), z = -1.2 + 2.2 * seed(i + 911); ball(p, q, top(q) + 0.074, z, 0.026, 0.014, 0.026, matte([0xffffff, 0xaac6e2, 0xc4d9ee][i % 3], { roughness: 1 })); });
  for (const z of [-1.2, 1.0]) M.quiet(tube(p, [[-2.8, 2.22, z], [0.9, 0.36, z], [1.6, 0.07, z]], 0.035, matte(0xffffff), { curve: 'catmullrom', n: 120 }));
  for (const q of [-0.32, 0.32]) M.quiet(line(p, [-2.75, top(-2.75) + 0.02, 0.25 + q], [-1.55, top(-1.55) + 0.02, 0.25 + q], matte(0x8fb0d2), 0.03));
  const a = Math.atan2(2.2 - 0.34, 3.7), x = -0.9, y = 2.2 - (x + 2.8) * Math.tan(a) + 0.11;
  const t = grp(p, x, y, 0.25); t.rotation.z = -a; M.sled(t, 0, 0, 0); const k = grp(t, -0.05, 0.1, 0); sitter(k, { shirt: 0xc8453a, hair: 0x2a201a });
  for (const q of [-0.3, 0.3]) M.quiet(line(t, [-0.8, 0.0, q], [-1.9, 0.0, q], matte(0xc9d6e2), 0.025));
  M.snowPine(p, 1.95, 0, -0.75, 1.05); M.snowPine(p, -2.25, 1.9, -0.8, 0.7);
  return { sled: [x, y + 0.5, 0.6] };
};
const n1d = p => {
  base(p, 0xd5d9de, 8, 2.6);
  M.escalatorG(p, -2.25, 0, 0, { steps: 8 });
  const i = 3; child(p, -2.25 + i * 0.55 + 0.27, 0.05, { turn: H - 0.25, shirt: 0x46699c }).position.y = 0.34 * (i + 1);
  return { person: [-2.25 + i * 0.55 + 0.27, 0.34 * (i + 1) + 2.3, 0.3] };
};
const n1e = p => {
  road(p, 5.4, 2.4);
  bike(p, 0.1, 0, 1.15, { color: 0xc8553a });
  const k = child(p, -0.35, 0, { turn: H, shirt: 0x3d9a74, hip: [0, 1.96, -0.04], chest: [0, 2.52, 0.24], head: [0, 3.08, 0.4], hands: [[-0.34, 2.0, 0.98], [0.34, 2.0, 0.98]], elbows: [[-0.48, 2.12, 0.6], [0.48, 2.12, 0.6]], knees: [[-0.22, 1.36, 0.46], [0.22, 1.46, 0.6]], feet: [[-0.26, 0.6, 0.38], [0.26, 0.66, 0.86]] });
  cyl(p, 0.17, 0.17, 0.08, paint(0x2e6fb4), 0.07, 0, 0, 24).visible = false;
  lathe(p, [[0, 0.3], [0.24, 0.27], [0.4, 0.12], [0.44, -0.05], [0.4, -0.06], [0.0, -0.04]], paint(0x2e6fb4), 0.05, 3.25, 0, 40);
  for (const q of [-0.12, 0.12]) M.quiet(line(p, [-0.6, 0.014, q], [-2.4, 0.014, q], matte(0x2f3236), 0.022));
  return { bike: [0.1, 1.0, 0.4], brake: [0.75, 1.95, 0.35], skid: [-1.8, 0.05, 0.2] };
};
const ex1 = p => {
  base(p, 0xb9ab8f, 11.4, 2.6); for (let x = -5.5; x < 5.6; x += 0.42) box(p, 0.16, 0.08, 1.6, matte(0x7b5535), x, 0.04, 0, 0.02);
  for (const q of [-0.45, 0.45]) box(p, 11.4, 0.09, 0.08, metal(0x8d969f), 0, 0.12, q, 0.015);
  train(p, 2.4, 0, { cars: 3, color: 0xf4f4f0, stripe: 0x2e6fb4 }).position.y = 0.0;
  return { train: [2.4, 1.8, 0.6] };
};
const ex2 = p => {
  base(p, 0xd5d9de, 6.4, 2.8); M.walkway(p, -2.4, 2.4, 0);
  const g = grp(p, -0.3, 0.3, 0); child(g, 0, 0, { turn: H - 0.2, shirt: 0x7b3446, hands: [[-0.4, 1.1, 0.1], [0.42, 1.05, 0.2]] });
  box(p, 0.5, 0.66, 0.3, paint(0x2f6b4a), 0.35, 0.68, 0.3, 0.1); line(p, [0.35, 1.0, 0.3], [0.15, 1.3, 0.35], metal(0x8a949e), 0.025); for (const a of [-0.17, 0.17]) cyl(p, 0.06, 0.06, 0.06, matte(0x22282e), 0.35 + a, 0.34, 0.45, 16).rotation.x = H;
  return { person: [-0.3, 2.9, 0], belt: [1.6, 0.31, 0.5] };
};
const ex3 = p => {
  meadow(p, 5.6, 2.6);
  M.extrude(p, [[[-2.4, 0]], [[2.4, 0]], [[-2.4, 1.9]]], 1.2, matte(0xdba765, { roughness: 0.6 }), 0.04, 0, 0.02, 0);
  const a = Math.atan2(1.9, 4.8); for (const q of [-0.62, 0.62]) line(p, [-2.45, 2.02, q], [2.45, 0.08, q], paint(0x2f6b4a), 0.05);
  const x = -0.9, y = 1.9 - (x + 2.4) * Math.tan(a) + 0.06, r = 0.42;
  const c = [x + r * sin(a), y + r * cos(a), 0]; M.rubberBall(p, ...c, r, 0x2e6fb4);
  return { ball: [c[0], c[1], 0.42], slope: [0.9, 0.75, 0.66] };
};
const ex4 = p => {
  meadow(p, 5.6, 2.8);
  const red = paint(0xd8503c), st = metal(0x8a949e);
  for (const x of [-2.0, 2.0]) for (const q of [-0.8, 0.8]) line(p, [x, 0, q], [x, 3.8, 0], red, 0.085);
  cyl(p, 0.09, 0.09, 4.3, red, 0, 3.8, 0, 20).rotation.z = H;
  const g = grp(p, 0, 3.8, 0); g.rotation.x = -0.0; g.rotation.z = 0.5; const len = 2.85;
  for (const q of [-0.55, 0.55]) line(g, [q, 0, 0], [q, -len, 0], st, 0.025);
  box(g, 1.3, 0.09, 0.45, matte(0xc48a4e), 0, -len, 0, 0.03);
  const k = grp(g, 0, -len - 0.34, 0.05); child(k, 0, 0, { turn: 0.0, shirt: 0xf2b632, hip: [0, 0.48, 0], chest: [0, 1.08, -0.05], head: [0, 1.66, 0], hands: [[-0.55, 1.14, 0.03], [0.55, 1.14, 0.03]], elbows: [[-0.56, 0.74, 0.06], [0.56, 0.74, 0.06]], knees: [[-0.2, 0.46, 0.5], [0.2, 0.46, 0.5]], feet: [[-0.2, 0.02, 0.62], [0.2, 0.02, 0.62]] });
  return { seat: [len * sin(0.5), 3.8 - len * cos(0.5), 0.3], top: [0, 3.8, 0] };
};
const ex5 = p => {
  base(p, 0xc9c2b4, 6.8, 3.4); box(p, 6.8, 0.014, 2.0, matte(0x6b6e72), 0, 0.007, -0.5, 0.004);
  bus(p, 0.2, 0.01, -0.55, 0.8, { color: 0x2f8a5b }); M.stopSign(p, 2.95, 0.85, 2.0);
  [[2.2, 0xd8503c, 0x5b3b26], [1.35, 0x46699c, 0x3a2b22]].forEach(([x, c, h]) => { const g = grp(p, x, 0, 1.05); g.scale.setScalar(0.62); child(g, 0, 0, { turn: -0.9, shirt: c, hair: h }); });
  return { bus: [0.2, 1.2, 0.2], stop: [2.95, 2.1, 0.85] };
};


// ── 일 다섯 장면
const n3a = p => {
  base(p, 0xc9c2b4, 4.6, 2.6); M.stopSign(p, 1.35, -0.3, 2.9);
  const g = grp(p, -0.25, 0, 0.15); child(g, 0, 0, { turn: 0.55, shirt: 0x46699c, hands: [[-0.3, 1.5, 0.3], [0.3, 1.5, 0.3]], elbows: [[-0.55, 1.2, 0.05], [0.55, 1.2, 0.05]] });
  const bk = grp(g, 0, 0, 0); bk.rotation.y = 0.55; box(bk, 0.74, 0.84, 0.4, paint(0xc8453a), 0, 1.38, -0.43, 0.17); box(bk, 0.5, 0.34, 0.1, paint(0xa93a30), 0, 1.2, -0.66, 0.04);
  for (const a of [-0.24, 0.24]) tube(bk, [[a, 1.76, -0.3], [a * 1.2, 1.86, 0.02], [a * 1.25, 1.6, 0.3], [a * 1.3, 1.16, 0.26], [a * 1.2, 1.08, -0.3]], 0.05, paint(0xa93a30), { curve: 'catmullrom' });
  return { person: [-0.25, 2.8, 0.15] };
};
const n3b = p => { base(p, 0xd8cdb6, 4.2, 2.6); child(p, -0.55, 0, { ...PUSH, shirt: 0xd8503c, hair: 0x5b3b26 }); brick(p, 0.53, 1.9, 2.9); return { push: [0.2, 1.45, 0.3], wall: [0.55, 2.95, 0] }; };
const desk = (p, x, z, w = 2.2, h = 1.35, d = 1.2) => { box(p, w, 0.12, d, matte(0xc48a4e, { roughness: 0.55 }), x, h, z, 0.04); for (const a of [-1, 1]) for (const b of [-1, 1]) line(p, [x + a * (w / 2 - 0.12), 0, z + b * (d / 2 - 0.12)], [x + a * (w / 2 - 0.12), h - 0.04, z + b * (d / 2 - 0.12)], metal(0x8a949e), 0.05); box(p, w - 0.3, 0.16, 0.04, matte(0xa8723f), x, h - 0.15, z - d / 2 + 0.14, 0.01); };
const pencil = (p, a, b) => { line(p, a, b, paint(0xf2b632), 0.055); const d = M.V(b).sub(M.V(a)).normalize(), t = M.V(b).addScaledVector(d, 0.14); const c = lathe(p, [[0.055, 0], [0.02, 0.09], [0.001, 0.14]], matte(0xe8cda0), ...b, 16); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); ball(p, ...t.toArray(), 0.016, 0.016, 0.016, matte(0x22282e)); ball(p, ...a, 0.062, 0.062, 0.062, matte(0xe98a8a)); };
const n3c = p => {
  base(p, 0xd8cdb6, 4.6, 2.6); desk(p, 0.75, 0, 2.2, 1.2);
  child(p, -0.75, 0, { turn: H - 0.55, shirt: 0x3d9a74, hands: [[-0.42, 1.0, 0.1], [0.42, 2.0, 0.78]], elbows: [[-0.5, 1.3, 0], [0.56, 1.5, 0.42]] });
  const c = [-0.75 + 0.78 * Math.cos(0.55) + 0.2, 2.03, 0.78 * Math.sin(0.55) - 0.3];
  pencil(p, [c[0] - 0.25, c[1] - 0.05, c[2]], [c[0] + 0.4, c[1] + 0.08, c[2]]);
  box(p, 0.7, 0.07, 0.55, paint(0x2e6fb4), 1.2, 1.3, 0, 0.02); box(p, 0.64, 0.03, 0.5, matte(0xfdfbf4), 1.2, 1.35, 0, 0.008);
  return { pencil: c, desk: [1.3, 1.3, 0.6] };
};
const n3d = p => {
  base(p, 0xd8cdb6, 4.6, 2.8); desk(p, 0.65, 0.0, 2.3, 1.3);
  const wood = matte(0x8a5a35); box(p, 0.8, 0.1, 0.9, wood, -0.95, 0.72, 0, 0.03); box(p, 0.1, 1.05, 0.9, wood, -1.38, 1.28, 0, 0.04); for (const a of [-1.3, -0.62]) for (const b of [-0.38, 0.38]) line(p, [a, 0, b], [a, 0.7, b], wood, 0.05);
  child(p, -0.9, 0, { turn: H, shirt: 0xf2b632, hip: [0, 0.96, -0.05], chest: [0, 1.55, 0.12], head: [0, 2.08, 0.38], knees: [[-0.22, 0.92, 0.55], [0.22, 0.92, 0.55]], feet: [[-0.22, 0.09, 0.58], [0.22, 0.09, 0.58]], hands: [[-0.32, 1.44, 0.85], [0.32, 1.46, 0.95]], elbows: [[-0.55, 1.4, 0.45], [0.55, 1.4, 0.45]] });
  box(p, 0.95, 0.04, 0.75, matte(0xfdfbf4), 0.1, 1.38, 0, 0.01); box(p, 0.02, 0.05, 0.75, matte(0x8a949e), 0.1, 1.39, 0, 0.005); for (let i = 0; i < 6; i++) for (const x of [-0.14, 0.34]) box(p, 0.34, 0.004, 0.022, matte(0x8ea4bd), x, 1.402, -0.26 + i * 0.1, 0.001);
  pencil(p, [0.02, 1.78, 0.02], [0.24, 1.48, -0.1]);
  lathe(p, [[0.2, 0], [0.24, 0.04], [0.26, 0.4], [0.22, 0.4], [0.2, 0.06]], paint(0x2f6b4a), 1.4, 1.36, -0.25, 32); for (const [a, c] of [[0.25, 0xd8503c], [-0.2, 0x2e6fb4]]) line(p, [1.4, 1.45, -0.25], [1.4 + a, 2.05, -0.25], paint(c), 0.035);
  return { head: [-0.55, 2.6, 0], book: [0.1, 1.4, 0.3] };
};
const n3e = p => {
  base(p, 0xc9c2b4, 4.2, 2.6);
  child(p, -0.35, 0, { turn: H - 0.55, shirt: 0x7b3446, hip: [0, 0.95, -0.08], chest: [0, 1.57, -0.1], head: [0, 2.14, -0.06], hands: [[-0.52, 1.14, 0.62], [0.52, 1.14, 0.62]], elbows: [[-0.62, 1.16, 0.16], [0.62, 1.16, 0.16]] });
  const g = grp(p, -0.35, 1.15, 0); g.rotation.y = H - 0.55; carton(g, 0, 0, 0.68, 1.15, 0.75, 0.72);
  return { load: [0.25, 1.9, 0.4] };
};
// 눈썰매 끌기
const n3sled = p => {
  snowGround(p, 7.8, 3.0); M.snowPine(p, -3.3, 0, -0.95, 0.95); M.snowPine(p, 2.9, 0, -1.0, 1.1); M.snowPine(p, 3.55, 0, -0.55, 0.7);
  M.sled(p, -1.55, 0.02, 0.15); const k = grp(p, -1.65, 0.1, 0.15); sitter(k, { shirt: 0xf2b632, hair: 0x5b3b26 });
  child(p, 1.55, 0.15, { turn: H, shirt: 0x2e6fb4, hip: [0, 0.94, 0.02], chest: [0, 1.55, 0.24], head: [0, 2.12, 0.42], hands: [[-0.52, 1.05, -0.42], [0.5, 1.1, 0.42]], elbows: [[-0.5, 1.3, -0.1], [0.55, 1.2, 0.15]], feet: [[-0.18, 0.09, -0.5], [0.18, 0.09, 0.46]], knees: [[-0.18, 0.46, -0.12], [0.18, 0.55, 0.42]] });
  const hx = 1.55 - 0.42, hy = 1.05, hz = 0.15 + 0.52;
  M.quiet(tube(p, [[-0.68, 0.34, 0.5], [0.25, 0.68, 0.62], [hx, hy, hz]], 0.028, matte(0x8a5a35), { curve: 'catmullrom' })); M.quiet(line(p, [-0.68, 0.34, 0.5], [-0.68, 0.34, -0.2], matte(0x8a5a35), 0.028));
  for (const q of [-0.21, 0.51]) M.quiet(line(p, [-2.4, 0.008, q], [-3.6, 0.008, q], matte(0xc9d6e2), 0.025));
  return { rope: [0.25, 0.7, 0.65], sled: [-1.55, 0.3, 0.6], person: [1.55, 2.7, 0.15], handle: [hx, hy, hz] };
};
const n3car = p => {
  box(p, 8.2, 0.2, 2.8, matte(0x6b6e72, { roughness: 0.95 }), 0, -0.1, 0, 0.05); for (let x = -3.6; x < 3.5; x += 1.4) box(p, 0.75, 0.012, 0.09, matte(0xf5f1e6), x + 0.4, 0.004, 0.95, 0.003);
  sedan(p, -0.7, 0, -0.05, 1.45, { color: 0x3f8f6a });
  return { car: [-0.7, 1.6, 0.8], front: [1.75, 0.95, 0.5], ahead: [3.6, 0.95, 0.5] };
};
const n3crane = p => {
  base(p, 0xc9b790, 6.4, 3.0);
  const yel = paint(0xf2b632), dk = matte(0x2b3036), st = metal(0x8a949e);
  for (const z of [-0.75, 0.35]) { box(p, 2.2, 0.42, 0.34, dk, -1.55, 0.24, z, 0.2); N(5, i => cyl(p, 0.15, 0.15, 0.36, metal(0x6b747d), -2.4 + i * 0.43, 0.23, z, 20).rotation.x = H); }
  box(p, 2.0, 0.22, 1.2, dk, -1.55, 0.55, -0.2, 0.06); box(p, 1.9, 0.7, 1.15, yel, -1.7, 1.0, -0.2, 0.16); box(p, 0.85, 0.85, 0.6, yel, -1.0, 1.55, 0.18, 0.12); box(p, 0.62, 0.52, 0.04, paint(0xa8d2e3), -0.95, 1.65, 0.49, 0.04); box(p, 0.55, 0.62, 1.1, dk, -2.55, 1.05, -0.2, 0.1);
  const A = [-1.9, 1.45, -0.3], B = [1.55, 5.7, -0.1], lat = (dz, dy) => [[A[0], A[1] + dy, A[2] + dz], [B[0], B[1] + dy * 0.45, B[2] + dz * 0.5]];
  const ch = [lat(-0.2, 0), lat(0.2, 0), lat(0, 0.42)]; ch.forEach(([a, b]) => line(p, a, b, yel, 0.055));
  const at = (c, t) => c[0].map((v, i) => v + (c[1][i] - v) * t);
  N(11, i => { const t = i / 10, u = Math.min(1, t + 0.1); for (const [a, b] of [[0, 2], [1, 2], [0, 1]]) { line(p, at(ch[a], t), at(ch[b], t), yel, 0.02); line(p, at(ch[a], t), at(ch[b], u), yel, 0.02); } });
  line(p, [-2.5, 1.35, -0.2], [B[0], B[1] + 0.2, B[2]], dk, 0.016); line(p, [-1.3, 1.0, -0.1], [-0.5, 2.9, -0.2], st, 0.09);
  cyl(p, 0.2, 0.2, 0.28, dk, B[0], B[1], B[2], 32).rotation.x = H; cyl(p, 0.07, 0.07, 0.34, st, B[0], B[1], B[2], 20).rotation.x = H;
  const hx = B[0] + 0.2; line(p, [hx, B[1], B[2]], [hx, 3.75, B[2]], dk, 0.02); box(p, 0.3, 0.3, 0.22, yel, hx, 3.6, B[2], 0.07); torus(p, 0.13, 0.04, st, hx, 3.33, B[2]);
  const top = 2.35; for (const a of [-0.55, 0.55]) for (const b of [-0.4, 0.4]) line(p, [hx, 3.22, B[2]], [hx + a, top, B[2] + b], dk, 0.014);
  const g = grp(p, hx, 1.55, B[2]); box(g, 1.3, 0.1, 1.0, matte(0xa8723f), 0, 0, 0, 0.02); for (let j = 0; j < 3; j++) for (let k = 0; k < 4; k++) box(g, 0.29, 0.22, 0.9, matte((j + k) % 2 ? 0xb8583f : 0xc46a4c), -0.47 + k * 0.315, 0.17 + j * 0.235, 0, 0.02);
  for (const a of [-0.55, 0.55]) for (const b of [-0.4, 0.4]) line(p, [hx + a, top, B[2] + b], [hx + a, 1.55, B[2] + b * 1.2], dk, 0.014);
  M.tiles(p, 1.75, 0.0, 1.8, 1.6, { s: 0.4 });
  return { load: [hx + 0.65, 2.0, B[2] + 0.5], hook: [hx, 3.6, B[2]], top: [B[0], B[1], B[2]] };
};


const lifter = p => {
  base(p, 0x59616b, 6.0, 2.6); box(p, 3.6, 0.08, 1.8, matte(0xc48a4e, { roughness: 0.6 }), 0, 0.03, 0, 0.02);
  const g = grp(p, 0, 0.07, 0); child(g, 0, 0, { turn: 0, shirt: 0xc8453a, hip: [0, 0.98, -0.04], chest: [0, 1.64, 0], head: [0, 2.22, 0.14], feet: [[-0.5, 0.1, 0.05], [0.5, 0.1, 0.05]], knees: [[-0.42, 0.55, 0.14], [0.42, 0.55, 0.14]], hands: [[-0.98, 3.18, 0.02], [0.98, 3.18, 0.02]], elbows: [[-0.86, 2.34, -0.02], [0.86, 2.34, -0.02]] });
  torus(g, 0.3, 0.07, matte(0x22282e), 0, 1.16, -0.02).rotation.x = H;
  const st = metal(0xc3cbd2, { roughness: 0.25 }); cyl(p, 0.05, 0.05, 4.4, st, 0, 3.27, 0.03, 24).rotation.z = H;
  for (const q of [-1, 1]) { [[1.55, 0.62, 0x22282e], [1.75, 0.54, 0x2e6fb4], [1.92, 0.4, 0xf2b632]].forEach(([x, r, c]) => { const d = lathe(p, [[0.08, -0.085], [r - 0.05, -0.085], [r, -0.04], [r, 0.04], [r - 0.05, 0.085], [0.08, 0.085]], paint(c, { roughness: 0.4 }), q * x, 3.27, 0.03, 48); d.rotation.z = H; torus(p, r * 0.62, 0.014, metal(), q * (x + 0.09), 3.27, 0.03).rotation.y = H; }); cyl(p, 0.11, 0.11, 0.12, st, q * 2.08, 3.27, 0.03, 24).rotation.z = H; }
  return { bar: [0, 3.27, 0.1], lifter: [0, 2.2, 0.6], plate: [1.75, 3.8, 0.03] };
};
const nail2 = p => {
  const al = metal(0xaab3bd, { roughness: 0.3 }), dk = paint(0x2a3646);
  box(p, 3.6, 0.18, 2.0, dk, 0.1, 0.09, 0, 0.06); M.woodBlockG(p, 0.15, 0.18, 0, 1.7, 0.8, 1.2, 0xdba765);
  const st = metal(0x8d969f, { roughness: 0.3 }); cyl(p, 0.065, 0.065, 0.55, st, 0.15, 1.2, 0, 24); cyl(p, 0.19, 0.19, 0.07, st, 0.15, 1.5, 0, 32);
  cyl(p, 0.07, 0.07, 5.3, al, -1.35, 2.75, -0.35, 24); box(p, 0.26, 0.26, 0.26, dk, -1.35, 4.95, -0.35, 0.05); line(p, [-1.35, 4.95, -0.35], [0.15, 4.95, -0.05], al, 0.045);
  M.weight(p, 0.15, 3.9, 0, { r: 0.46, h: 0.62, c: 0x9aa3ad }); line(p, [0.15, 4.92, 0], [0.15, 4.72, 0], matte(0x33383d), 0.018);
  return { weight: [0.55, 4.25, 0.2], top: [1.45, 3.9, 0.05], nailHead: [1.45, 1.5, 0.05], nailTip: [-0.7, 1.5, 0.3], wood: [-0.7, 0.98, 0.3], nail: [0.34, 1.5, 0] };
};
const school = p => {
  box(p, 9.4, 0.22, 4.4, matte(0x93bb62), 0, -0.13, 0, 0.09); box(p, 9.4, 0.03, 2.2, matte(0x6b6e72, { roughness: 0.95 }), 0, 0.0, 0.3, 0.008); box(p, 9.4, 0.08, 0.65, matte(0xd8d2c4), 0, 0.02, -1.15, 0.02);
  for (let k = 0; k < 7; k++) box(p, 0.95, 0.012, 0.17, matte(0xf7f5ee), 2.2, 0.022, -0.62 + k * 0.3, 0.003);
  box(p, 0.09, 0.012, 2.1, matte(0xf7f5ee), 1.25, 0.022, 0.3, 0.003);
  const g = grp(p, -2.3, 0, -1.65); g.scale.setScalar(1); box(g, 3.6, 2.2, 0.8, matte(0xf1dcb8), 0, 1.1, -0.1, 0.05); box(g, 3.8, 0.2, 0.95, matte(0xa9503c), 0, 2.28, -0.1, 0.04); for (let i = 0; i < 5; i++) for (const y of [0.75, 1.6]) if (!(i === 2 && y < 1)) { box(g, 0.44, 0.5, 0.05, paint(0x9fc9dc), -1.4 + i * 0.7, y, 0.31, 0.02); box(g, 0.03, 0.5, 0.02, matte(0xfaf6ea), -1.4 + i * 0.7, y, 0.345, 0.004); } box(g, 0.55, 0.95, 0.06, matte(0x6b3a2c), 0, 0.48, 0.31, 0.02); cyl(g, 0.24, 0.24, 0.06, paint(0xfaf6ea), 0, 2.02, 0.33, 32).rotation.x = H; for (const [a, b] of [[0, 0.16], [0.11, 0]]) line(g, [0, 2.02, 0.37], [a, 2.02 + b, 0.37], matte(0x22282e), 0.014);
  tree(p, 0.4, 0, -1.75, 1.0); tree(p, 4.1, 0, -1.7, 1.1, 1);
  const st = metal(0x8a949e); line(p, [0.6, 0, -1.2], [0.6, 2.35, -1.2], st, 0.05); const sg = grp(p, 0.6, 2.75, -1.17); sg.rotation.y = -0.25; cyl(sg, 0.55, 0.55, 0.07, paint(0xd0342c), 0, 0, 0, 56).rotation.x = H; cyl(sg, 0.42, 0.42, 0.02, paint(0xfdfbf6), 0, 0, 0.042, 56).rotation.x = H;
  sedan(p, -2.0, 0.015, 0.35, 0.95, { color: 0x2e6fb4 });
  const k = grp(p, 2.25, 0.02, -1.15); k.scale.setScalar(0.66); child(k, 0, 0, { turn: -0.55, shirt: 0xf2b632, bag: false }); box(k, 0.5, 0.56, 0.3, paint(0xc8453a), 0.22, 1.36, -0.34, 0.12);
  return { sign: [0.6, 2.75, -1.1], car: [-2.0, 1.6, 0.8], child: [2.25, 1.9, -1.1], cross: [2.2, 0.03, 1.3], stopLine: [1.25, 0.03, 1.35] };
};
// ── 진자
const pend = p => {
  base(p, 0xd9b98b, 11, 2.6);
  const pv = M.pendStand(p, { w: 9.6, h: 3.7, z: -0.45 }); const A = 1.12, L = 2.85;
  const pa = M.bob(p, pv, L, -A), pb = M.bob(p, pv, L, 0, { a: 0.8 }), pc = M.bob(p, pv, L, A, { a: 0.8 });
  const arc = N(40, i => { const t = -A + 2 * A * i / 39; return [pv[0] + L * sin(t), pv[1] - L * cos(t), pv[2]]; });
  for (let i = 1; i < arc.length - 1; i += 2) M.quiet(line(p, arc[i], arc[i + 1], M.ghost(0x6f7a85, 0.5), 0.012));
  return { A: pa, B: pb, C: pc, pivot: pv, under: [0, pv[1] - L - 0.5, pv[2]] };
};
const damp = p => {
  base(p, 0xd9b98b, 7.6, 2.6);
  const pv = M.pendStand(p, { w: 6.6, h: 4.7, z: -0.45 }); const L = 3.6, out = { pivot: pv };
  const seq = [[-0.8, 1], [0.6, 0.82], [-0.42, 0.68], [0.24, 0.56]];
  seq.forEach(([a, al], i) => { out['b' + (i + 1)] = M.bob(p, pv, L, a, { a: al }); });
  out.low = M.bob(p, pv, L, 0, { a: 0.22, string: false });
  return out;
};
// ── 롤러코스터 레일(옆에서, 높이 다른 다섯 점)
const coast = p => {
  base(p, 0x93bb62, 15.6, 2.4); grass(p, [-7.6, 7.6, -1.05, 1.05], { n: 1600, size: 0.1 });
  const P5 = [[-6.6, 4.1], [-3.6, 0.75], [-0.9, 2.7], [1.6, 1.2], [4.3, 4.1]];
  const pts = [[-7.4, 3.65], P5[0], [-5.9, 3.9], [-4.6, 1.6], P5[1], [-2.6, 1.3], [-1.7, 2.4], P5[2], [-0.1, 2.4], [0.8, 1.45], P5[3], [2.5, 1.75], [3.4, 3.4], P5[4], [5.3, 4.05], [6.6, 2.4], [7.4, 2.0]].map(([x, y]) => [x, y, 0]);
  const tr = M.track(p, pts, { every: 0.95, gauge: 0.62 });
  const near = q => { let s = 0, d = 1e9; for (let t = 0; t <= tr.L; t += 0.02) { const P = tr.frame(t).P, e = Math.hypot(P.x - q[0], P.y - q[1]); if (e < d) { d = e; s = t; } } return s; };
  const out = {};
  const car = M.coasterCar(p, { nose: true, color: 0x1f7a57, riders: [{ shirt: 0xf2b632, look: 0.9 }, { shirt: 0xd8503c, look: 0.9, hair: 0x5b3b26 }] }); car.scale.setScalar(0.92); const sA = near(P5[0]); tr.place(car, sA, 0.02);
  'ABCDE'.split('').forEach((n, i) => { const P = tr.frame(near(P5[i])).P; out[n] = [P.x, P.y, 0.34]; const d = ball(p, P.x, P.y, 0.4, 0.11, 0.11, 0.11, paint(0x1b2340)); M.quiet(d); out[n + '0'] = [P.x, 0, 0.9]; });
  out.car = M.at2(car, [0, 1.2, 0]);
  return out;
};
// ── 자유 낙하 실험 장치
const tube4 = p => {
  const al = metal(0xaab3bd, { roughness: 0.3 }), dk = paint(0x2a3646), K = 5.4, y0 = 0.55, Y = m => y0 + m * K;
  box(p, 3.4, 0.2, 2.0, dk, 0, 0.1, 0, 0.06);
  cyl(p, 0.3, 0.36, 0.3, matte(0x33383d), 0, 0.33, 0, 48);
  M.quiet(lathe(p, [[0.42, 0.48], [0.42, Y(1.12)]], glass(0xcfe9f5, 0.16), 0, 0, 0, 64)); for (const y of [0.5, Y(1.12)]) torus(p, 0.42, 0.026, glass(0x8fbdd2, 0.9), 0, y, 0).rotation.x = H;
  M.quiet(line(p, [-0.34, 0.55, 0.25], [-0.34, Y(1.11), 0.25], glass(0xffffff, 0.5), 0.014));
  cyl(p, 0.07, 0.07, 6.7, al, 1.25, 3.4, -0.35, 24); for (const m of [0.3, 1.05]) { box(p, 0.24, 0.24, 0.24, dk, 1.25, Y(m), -0.35, 0.05); line(p, [1.25, Y(m), -0.35], [0.42, Y(m), -0.05], al, 0.035); }
  M.rulerV(p, -1.12, Y(1.0), 0.05, 100, K / 100, { w: 0.46, over: 0.1, flip: true }); line(p, [-1.12, 0.2, -0.02], [-1.12, Y(0), -0.02], al, 0.05);
  const out = {};
  [['O', 1.0], ['A', 0.9], ['B', 0.6], ['C', 0.1]].forEach(([n, m]) => {
    const y = Y(m); if (n !== 'O') { torus(p, 0.47, 0.055, paint(0x33404c), 0, y, 0).rotation.x = H; box(p, 0.34, 0.2, 0.3, paint(0x33404c), 0.62, y, 0.05, 0.05); ball(p, 0.62, y + 0.01, 0.21, 0.035, 0.035, 0.02, M.flat(0xff5a48)); tube(p, [[0.76, y, 0.05], [1.0, y - 0.05, 0.1], [1.25, y - 0.2, -0.3]], 0.014, matte(0x22282e)); }
    M.quiet(line(p, [-0.86, y, 0.1], [-0.46, y, 0.1], M.flat(0xc8453a), 0.01));
    out[n] = [0.82, y, 0.1]; out[n + 'r'] = [-1.36, y, 0.1];
  });
  M.magnet(p, 0, Y(1.0) + 0.21, 0, 0.9); M.steelBall(p, 0, Y(1.0), 0, 0.17); out.ball = [0, Y(1.0), 0.2]; out.zero = [-1.36, Y(0), 0.1];
  return out;
};
const fall1 = p => {
  meadow(p, 4.6, 2.4);
  const g = grp(p, -1.35, 0, -0.35); box(g, 1.2, 4.3, 1.0, matte(0xe6cfa6), 0, 2.15, 0, 0.05); box(g, 1.34, 0.16, 1.14, matte(0xa9503c), 0, 4.36, 0, 0.04); for (let j = 0; j < 5; j++) for (const x of [-0.28, 0.28]) { box(g, 0.32, 0.46, 0.05, paint(0x9fc9dc), x, 0.6 + j * 0.8, 0.51, 0.02); box(g, 0.4, 0.06, 0.09, matte(0xfaf6ea), x, 0.34 + j * 0.8, 0.53, 0.01); }
  M.rubberBall(p, 0.55, 3.5, 0.2, 0.36, 0xd8503c); tree(p, 1.75, 0, -0.65, 0.95);
  return { ball: [0.55, 3.5, 0.55], below: [0.55, 2.95, 0.2], ground: [0.55, 0, 0.2] };
};
const throwUp = p => {
  meadow(p, 4.8, 2.4);
  child(p, -0.7, 0, { turn: H - 0.55, shirt: 0x2e6fb4, chest: [0, 1.6, -0.06], head: [0, 2.17, -0.04], hands: [[-0.5, 1.2, -0.3], [0.42, 2.12, 0.9]], elbows: [[-0.56, 1.3, -0.14], [0.62, 1.58, 0.45]], feet: [[-0.2, 0.09, -0.3], [0.2, 0.09, 0.24]], knees: [[-0.2, 0.5, -0.14], [0.2, 0.5, 0.18]] });
  const c = Math.cos(0.55), sn = Math.sin(0.55), hx = -0.7 + 0.9 * c + 0.42 * sn, hz = 0.9 * sn - 0.42 * c;
  const b = [hx + 0.08, 3.55, hz]; M.rubberBall(p, ...b, 0.34, 0xd8503c);
  return { ball: [b[0], b[1], b[2] + 0.34], above: [b[0], b[1] + 0.45, b[2]], hand: [hx, 2.12, hz] };
};
const stoneDrop = p => {
  box(p, 1.9, 2.3, 2.0, matte(0xb9b2a4, { roughness: 0.95 }), -1.65, 1.15, 0, 0.1); box(p, 2.05, 0.16, 2.14, matte(0x93bb62), -1.65, 2.36, 0, 0.05);
  for (let j = 0; j < 7; j++) for (let k = 0; k < 4; k++) box(p, 0.4, 0.26, 0.06, matte([0xa9a193, 0xc7c0b2, 0x9d968a][(j + k) % 3]), -2.4 + k * 0.45 + (j % 2) * 0.1, 0.2 + j * 0.3, 1.0, 0.04);
  box(p, 5.4, 0.2, 2.4, matte(0x93bb62), 0, -0.1, 0, 0.08); grass(p, [-0.6, 2.5, -1.0, 1.0], { n: 420, size: 0.12 });
  const g = grp(p, -1.25, 2.44, 0.2); g.scale.setScalar(0.82); child(g, 0, 0, { turn: H - 0.4, shirt: 0x3d9a74, hands: [[-0.45, 1.05, 0.15], [0.3, 1.55, 1.12]], elbows: [[-0.55, 1.35, 0.05], [0.52, 1.5, 0.6]] });
  const c = Math.cos(0.4), sn = Math.sin(0.4), hx = -1.25 + 0.82 * (1.12 * c + 0.3 * sn), hy = 2.44 + 0.82 * 1.55, hz = 0.2 + 0.82 * (1.12 * sn - 0.3 * c);
  M.stone(p, hx + 0.05, hy - 0.62, hz, 0.25);
  const w = M.digiWatch(p, 1.45, 2.9, 0, 0.7);
  return { stone: [hx + 0.05, hy - 0.62, hz + 0.25], below: [hx + 0.05, hy - 1.05, hz], hand: [hx, hy, hz], watch: w };
};
const moon = p => {
  p.parent.background = new THREE.Color(0x0b1020);
  N(230, i => M.quiet(ball(p, -9 + 18 * seed(i), 1.6 + 7 * seed(i + 400), -7, 0.018 + 0.02 * seed(i + 9), 0.018 + 0.02 * seed(i + 9), 0.01, M.flat(seed(i + 3) > 0.8 ? 0xffe9b8 : 0xdfe8ff))));
  M.quiet(ball(p, 3.5, 5.1, -6, 0.78, 0.78, 0.3, matte(0x3b7fc4))); for (const [x, y, a, b] of [[3.3, 5.35, 0.3, 0.2], [3.75, 4.9, 0.24, 0.34], [3.15, 4.75, 0.16, 0.12]]) M.quiet(ball(p, x, y, -5.72, a, b, 0.08, matte(0x6ea35a))); for (const [x, y, a] of [[3.55, 5.55, 0.34], [3.1, 5.0, 0.3], [3.9, 5.2, 0.2]]) M.quiet(ball(p, x, y, -5.64, a, 0.07, 0.05, matte(0xf2f6fa)));
  const craters = [[-3.2, -0.5, 0.9], [2.9, 0.6, 0.7], [3.6, -2.4, 1.2], [-1.8, -2.9, 0.8], [1.0, 2.3, 0.45], [-3.7, 1.9, 0.55]];
  land(p, { w: 18, d: 9, n: 220, base: -0.6, h: (x, z) => { let y = 0.07 * fbm(x * 1.6, z * 1.6) + 0.12 * fbm(x * 0.4, z * 0.4); for (const [cx, cz, r] of craters) { const d = Math.hypot(x - cx, z - cz) / r; y += d < 1 ? -0.2 * r * (1 - d * d) : 0; y += 0.11 * r * Math.exp(-((d - 1) ** 2) * 18); } return y - 0.08; }, color: (x, z) => { const t = 0.5 + 0.5 * fbm(x * 2.3, z * 2.3); return new THREE.Color(0x8d8e93).lerp(new THREE.Color(0xb9b8b4), t); } });
  N(90, i => { const x = -8 + 16 * seed(i + 70), z = -3.8 + 7.6 * seed(i + 170); if (Math.abs(x) > 0.9 || Math.abs(z) > 0.6) M.stone(p, x, 0.0, z, 0.035 + 0.09 * seed(i) ** 3, 0x97958f); });
  M.moonWalker(p, 0, 0);
  const hy = 2.12, hz = 0.42;
  M.glove(p, -1.46, hy + 0.06, hz, -1); M.glove(p, 1.46, hy + 0.06, hz, 1);
  M.geoHammer(p, -1.75, hy - 0.42, hz + 0.05, { rot: 0.0 });
  M.feather(p, 1.78, hy - 0.45, hz + 0.05, { len: 0.95, w: 0.27, rot: [0, 0, 0.25], c: 0xf1ece0, tip: 0x8a7358 });
  return { hammer: [-1.75, hy - 0.45, hz + 0.1], feather: [1.78, hy - 0.45, hz + 0.1], handL: [-1.46, hy, hz], handR: [1.46, hy, hz] };
};
const run50 = p => {
  box(p, 8.6, 0.22, 4.2, matte(0x93bb62), 0, -0.13, 0, 0.09); box(p, 8.6, 0.03, 2.2, matte(0xc0603f, { roughness: 1 }), 0, 0.0, 0.1, 0.008);
  for (const z of [-0.98, 0.1, 1.18]) box(p, 8.6, 0.012, 0.05, matte(0xf7f5ee), 0, 0.02, z, 0.003);
  for (const x of [-3.5, 3.5]) { box(p, 0.11, 0.012, 2.2, matte(0xf7f5ee), x, 0.024, 0.1, 0.003); for (const z of [-1.2, 1.4]) { line(p, [x, 0, z], [x, 1.3, z], metal(0x8a949e), 0.035); } M.extrude(p, [[[0, 0]], [[0.6, 0.18]], [[0, 0.36]]], 0.02, matte(x < 0 ? 0xf2b632 : 0xd8503c), 0, x + 0.03, 0.92, -1.2); }
  const k = grp(p, -0.6, 0.02, 0.6); runner(k, 0, 0, { shirt: 0x2e6fb4 });
  const w = M.digiWatch(p, 1.5, 3.35, 0, 0.72);
  return { start: [-3.5, 0.03, 1.4], end: [3.5, 0.03, 1.4], watch: w, runner: [-0.6, 2.9, 0.6] };
};
const vacBox = p => {
  const al = metal(0xbfc7ce, { roughness: 0.3 }), dk = paint(0x2f4a5a);
  box(p, 4.0, 0.34, 1.9, dk, 0, 0.17, 0, 0.08); box(p, 4.0, 0.28, 1.9, dk, 0, 5.35, 0, 0.08);
  for (const x of [-1.9, 1.9]) for (const z of [-0.85, 0.85]) cyl(p, 0.07, 0.07, 4.9, al, x, 2.8, z, 20);
  const gl = glass(0xcfe9f5, 0.11); M.quiet(box(p, 3.8, 4.9, 0.02, gl, 0, 2.8, 0.86, 0.004)); M.quiet(box(p, 0.02, 4.9, 1.7, gl, -1.9, 2.8, 0, 0.004)); M.quiet(box(p, 0.02, 4.9, 1.7, gl, 1.9, 2.8, 0, 0.004));
  M.quiet(line(p, [-1.65, 0.7, 0.9], [-1.65, 4.9, 0.9], glass(0xffffff, 0.45), 0.018));
  const y = 4.0, out = {};
  [[-0.9, 0.19, 0xdfe5ea, 'small'], [0.9, 0.55, 0xdfe5ea, 'big']].forEach(([x, r, c, n]) => {
    M.steelBall(p, x, y, 0, r); line(p, [x, 5.2, 0], [x, y + r + 0.22, 0], al, 0.035); box(p, 0.3, 0.2, 0.3, dk, x, y + r + 0.16, 0, 0.05);
    for (const q of [-1, 1]) tube(p, [[x + q * 0.1, y + r + 0.1, 0], [x + q * (r + 0.09), y + r * 0.6, 0], [x + q * (r + 0.07), y - r * 0.15, 0]], 0.028, al);
    out[n] = [x, y, r]; out[n + 'Under'] = [x, y - r - 0.35, 0];
  });
  M.pump(p, 3.55, 0.1, 0.95); tube(p, [[1.9, 0.2, 0.3], [2.5, 0.2, 0.3], [2.75, 1.2, 0.2], [3.4, 1.55, 0.1], [4.2, 1.3, 0.1], [4.02, 0.94, 0.1]], 0.06, matte(0x33383d));
  out.box = [-1.9, 5.45, 0.9]; out.pump = [3.55, 0.6, 0.6];
  return out;
};
const cart8 = p => {
  box(p, 8.4, 0.2, 2.2, matte(0xd5d9de), 0.3, -0.1, 0, 0.05); for (let x = -3.7; x < 4.4; x += 0.8) box(p, 0.015, 0.006, 2.16, matte(0xb8bec5), x, 0.002, 0, 0.001);
  const c = grp(p, -0.7, 0, 0); c.scale.setScalar(1.35);
  const al = metal(0xc3cbd2), st = paint(0x2f8a5b);
  box(c, 1.7, 0.16, 0.95, st, 0, 0.42, 0, 0.05); for (const a of [-0.62, 0.62]) for (const b of [-0.42, 0.42]) { cyl(c, 0.17, 0.17, 0.13, matte(0x22282e), a, 0.17, b, 32).rotation.x = H; cyl(c, 0.07, 0.07, 0.15, al, a, 0.17, b, 20).rotation.x = H; box(c, 0.09, 0.2, 0.05, al, a, 0.28, b * 1.2, 0.015); }
  tube(c, [[-0.82, 0.45, -0.36], [-1.05, 1.15, -0.36], [-1.1, 1.22, 0], [-1.05, 1.15, 0.36], [-0.82, 0.45, 0.36]], 0.045, al);
  carton(c, 0.1, 0.5, 0, 1.1, 0.75, 0.8);
  child(p, -2.85, 0, { ...PUSH, shirt: 0xd8503c, hip: [0, 0.9, -0.12], chest: [0, 1.52, 0.1], head: [0, 2.08, 0.28], hands: [[-0.42, 1.62, 0.7], [0.42, 1.62, 0.7]], elbows: [[-0.55, 1.3, 0.35], [0.55, 1.3, 0.35]] });
  for (const x of [-0.7, 3.0]) M.quiet(line(p, [x, 0.012, 0.75], [x, 0.012, 1.08], M.flat(0xc8453a), 0.022));
  return { hand: [-2.15, 1.62, 0.4], cart: [-0.7, 1.7, 0.4], start: [-0.7, 0.012, 1.08], end: [3.0, 0.012, 1.08] };
};
const lift5 = p => {
  base(p, 0xd5d9de, 4.4, 2.6);
  child(p, -0.5, 0, { turn: H - 0.45, shirt: 0x2e6fb4, hip: [0, 0.82, -0.2], chest: [0, 1.42, -0.04], head: [0, 2.0, 0.12], feet: [[-0.3, 0.09, -0.02], [0.3, 0.09, 0.02]], knees: [[-0.36, 0.52, 0.2], [0.36, 0.52, 0.2]], hands: [[-0.54, 1.12, 0.66], [0.54, 1.12, 0.66]], elbows: [[-0.62, 1.14, 0.2], [0.62, 1.14, 0.2]] });
  const g = grp(p, -0.5, 1.12, 0); g.rotation.y = H - 0.45; carton(g, 0, -0.08, 0.72, 1.15, 0.72, 0.72);
  const c = [-0.5 + 0.72 * Math.cos(0.45), 1.04, 0.72 * Math.sin(0.45)];
  for (const y of [0, 1.04]) M.quiet(line(p, [c[0] + 0.55, y, c[2]], [c[0] + 1.15, y, c[2]], M.flat(0x8a949e), 0.008));
  return { box: [c[0], 1.6, c[2] + 0.4], bottom: [c[0] + 1.0, 1.04, c[2]], floor: [c[0] + 1.0, 0, c[2]] };
};
const slide = p => {
  meadow(p, 7.4, 2.8);
  const st = paint(0x2e6fb4), ch = paint(0xf2b632), red = paint(0xd8503c);
  for (const x of [-2.9, -2.0]) for (const z of [-0.6, 0.6]) line(p, [x, 0, z], [x, 3.5, z], st, 0.075);
  box(p, 1.05, 0.14, 1.3, matte(0xc48a4e), -2.45, 2.4, 0, 0.04);
  for (let k = 1; k < 8; k++) line(p, [-3.55 + k * 0.08, k * 0.3, -0.45], [-3.55 + k * 0.08, k * 0.3, 0.45], metal(0x8a949e), 0.04); for (const z of [-0.48, 0.48]) line(p, [-3.57, 0, z], [-2.93, 2.44, z], st, 0.055);
  M.extrude(p, [[[-0.62, 0]], [[0.62, 0]], [[0, 0.55]]], 1.5, red, 0.05, -2.45, 3.45, 0);
  const path = [[-1.95, 2.38], [-1.3, 2.1], [0, 1.3], [1.4, 0.55], [2.2, 0.36], [2.9, 0.34]], curve = new THREE.CatmullRomCurve3(path.map(([x, y]) => new THREE.Vector3(x, y, 0))), pts = curve.getPoints(60);
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], L = a.distanceTo(b); const s = box(p, L + 0.04, 0.08, 0.96, ch, (a.x + b.x) / 2, (a.y + b.y) / 2 - 0.04, 0, 0.02); s.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); }
  for (const z of [-0.52, 0.52]) tube(p, pts.filter((_, i) => i % 4 === 0).map(q => [q.x, q.y + (z < 0 ? 0.2 : 0.06), z]), 0.08, red, { curve: 'catmullrom', n: 120 });
  for (const z of [-0.4, 0.4]) line(p, [1.5, 0, z], [1.5, 0.5, z], st, 0.06);
  const q = curve.getPointAt(0.45), t = curve.getTangentAt(0.45), k = grp(p, q.x, q.y + 0.02, 0); k.rotation.z = Math.atan2(t.y, t.x);
  child(k, 0, 0, { turn: H, shirt: 0x3d9a74, hip: [0, 0.24, -0.1], chest: [0, 0.86, -0.22], head: [0, 1.44, -0.14], feet: [[-0.2, 0.18, 0.86], [0.2, 0.18, 0.86]], knees: [[-0.22, 0.52, 0.38], [0.22, 0.52, 0.38]], hands: [[-0.68, 1.36, 0.15], [0.68, 1.36, 0.15]], elbows: [[-0.6, 0.9, -0.05], [0.6, 0.9, -0.05]] });
  return { child: [q.x, q.y + 1.9, 0.3], top: [-1.95, 2.45, 0], bottom: [2.9, 0.38, 0] };
};
const road35 = p => {
  const g = grp(p, 0, 0, 0); g.rotation.y = 0.1;
  box(g, 12.6, 0.22, 3.6, matte(0x93bb62), 0, -0.14, 0, 0.09); box(g, 12.6, 0.04, 2.3, matte(0x6b6e72, { roughness: 0.95 }), 0, -0.012, 0, 0.008); for (let x = -5.9; x < 5.8; x += 1.3) box(g, 0.7, 0.012, 0.08, matte(0xf5f1e6), x + 0.3, 0.012, -0.5, 0.003);
  for (let k = 0; k < 6; k++) box(g, 0.75, 0.012, 0.17, matte(0xf7f5ee), 5.2, 0.014, -0.85 + k * 0.34, 0.003);
  const c = grp(g, -4.2, 0, 0.3); sedan(c, 0, 0, 0, 1.05, { color: 0xc8453a });
  const k = grp(g, 5.2, 0.02, 0.3); k.scale.setScalar(0.72); child(k, 0, 0, { turn: -H + 0.9, shirt: 0xf2b632 });
  for (const [x, z, s2] of [[-4.4, -1.5, 0.8], [-1.0, -1.55, 0.65], [2.0, -1.5, 0.75], [5.2, -1.45, 0.6]]) tree(g, x, 0, z, s2);
  const front = M.at2(g, [-2.45, 0.03, 0.3]), person = M.at2(g, [5.2, 0.03, 0.3]);
  return { car: M.at2(g, [-4.2, 1.8, 0.3]), front, person, head: M.at2(g, [5.2, 1.9, 0.3]), dimA: M.at2(g, [-2.45, 0.03, 1.45]), dimB: M.at2(g, [5.2, 0.03, 1.45]) };
};
// ── 반원 그릇
const bowl = p => {
  box(p, 8.2, 0.24, 2.4, matte(0xd9a766, { roughness: 0.6 }), 0, 0.12, 0, 0.07);
  const R = 3.3, cy = 0.62 + R, outT = 0.34, arc = (r, a0, a1, n = 60) => N(n, i => { const a = a0 + (a1 - a0) * i / (n - 1); return [r * sin(a), cy - r * cos(a)]; });
  const E = 1.66, sh = new THREE.Shape(); const inner = arc(R, -H, E), outer = arc(R + outT, E, -H);
  sh.moveTo(...inner[0]); inner.slice(1).forEach(q => sh.lineTo(...q)); outer.forEach(q => sh.lineTo(...q));
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 3, curveSegments: 40 }); geo.translate(0, 0, -0.75); mesh(p, geo, matte(0x3f8f86, { roughness: 0.45 }), 0, 0, 0);
  for (const z of [-0.24, 0.24]) tube(p, arc(R - 0.02, -H, E).map(q => [q[0], q[1], z]), 0.05, metal(0xdfe4e8, { roughness: 0.25 }), { n: 240 });
  for (const z of [-0.24, 0.24]) for (const a of [-H, E]) ball(p, ...arc(R - 0.02, a, a, 2)[0], z, 0.07, 0.07, 0.07, metal());
  for (let k = 0; k <= 12; k++) { const a = -H + (E + H) * k / 12, q = arc(R + 0.01, a, a, 2)[0]; line(p, [q[0], q[1], -0.3], [q[0], q[1], 0.3], metal(0x8a949e), 0.02); }
  for (const x of [-2.2, 2.2]) M.extrude(p, [[[-0.35, 0]], [[0.35, 0]], [[0.18, cy - Math.sqrt((R + outT) ** 2 - 4.84)]], [[-0.18, cy - Math.sqrt((R + outT) ** 2 - 4.84) ]]], 0.3, matte(0xa8723f), 0.03, x, 0.24, -0.5);
  const r = 0.2, pos = a => { const q = arc(R - r - 0.05, a, a, 2)[0]; return [q[0], q[1], 0]; };
  const out = {}; [['A', -H + 0.07], ['B', 0], ['C', 0.85], ['D', H - 0.07], ['E', E - 0.02]].forEach(([n, a]) => { out[n] = pos(a); });
  M.steelBall(p, ...out.A, r); for (const n of 'BCDE') M.quiet(ball(p, ...out[n], 0.075, 0.075, 0.075, paint(0x1b2340)));
  out.ground = [0, 0.24, 1.0];
  return out;
};

export const SCENES = {
  'd3Lift': one(lifter, { elev: 0.14, turn: -0.18, view: [6.6, 5.6], look: [0, 1.9, 0] }),
  'd3Nail': one(nail2, { elev: 0.16, turn: -0.18, view: [6, 6.2], look: [0, 2.55, 0] }),
  'd3Road': one(school, { elev: 0.34, turn: -0.16, view: [10.6, 6.6], look: [0, 1.0, 0], px: 180 }),
  'l4Pend': one(pend, { elev: 0.1, turn: -0.04, view: [13, 5.4], look: [0, 1.95, 0], px: 190 }),
  'd4Damp': one(damp, { elev: 0.1, turn: -0.06, view: [9.8, 6.2], look: [0, 2.4, 0], px: 180 }),
  'l4Coaster': one(coast, { elev: 0.08, turn: 0, view: [17, 6.8], look: [0, 2.7, 0], px: 160 }),
  'i4Tube': one(tube4, { elev: 0.12, turn: -0.08, view: [7, 8.4], look: [0, 3.35, 0], px: 210 }),
  'n4Bowl': one(bowl, { elev: 0.1, turn: 0, view: [10.4, 5.8], look: [0.2, 2.2, 0] }),
  'n4Ball': one(fall1, { elev: 0.18, turn: -0.22, view: [6.2, 5.4], look: [0, 2.2, 0] }),
  'n4Throw': one(throwUp, { elev: 0.2, turn: -0.16, view: [6, 4.8], look: [0, 1.85, 0] }),
  'steamMoon': one(moon, { bleed: true, elev: 0.2, turn: 0, view: [7.2, 4.8], look: [0, 1.95, 0], px: 240, ground: 0 }),
  'exRun': one(run50, { elev: 0.3, turn: -0.12, view: [9.4, 7.0], look: [0, 1.7, 0] }),
  'exStone': one(stoneDrop, { elev: 0.16, turn: -0.14, view: [6.6, 5.6], look: [-0.2, 2.3, 0] }),
  'exTwo': one(vacBox, { elev: 0.14, turn: -0.18, view: [8.0, 6.6], look: [1.05, 2.7, 0] }),
  'exCart': one(cart8, { elev: 0.3, turn: -0.18, view: [10.4, 5.2], look: [0.1, 1.1, 0] }),
  'exLift': one(lift5, { elev: 0.18, turn: -0.18, view: [5.8, 4.6], look: [0.1, 1.35, 0], px: 230 }),
  'exSlide': one(slide, { elev: 0.2, turn: -0.3, view: [8.6, 6.2], look: [-0.3, 2.0, 0] }),
  'x6Road': one(road35, { elev: 0.34, turn: 0, view: [13.6, 4.8], look: [0, 0.9, 0], px: 180 }),
  'n3w1': five(n3a, { view: [5.9, 4.6], look: [0.1, 1.55, 0] }),
  'n3w2': five(n3b, { view: [5.2, 4.2], look: [0, 1.55, 0], turn: -0.16 }),
  'n3w3': five(n3c, { view: [5.4, 4.0], look: [0, 1.45, 0], turn: -0.16 }),
  'n3w4': five(n3d, { view: [5.4, 4.0], look: [0, 1.35, 0], turn: -0.2 }),
  'n3w5': five(n3e, { view: [5.2, 4.2], look: [0, 1.45, 0], turn: -0.16 }),
  'n3Sled': one(n3sled, { elev: 0.22, turn: -0.18, view: [9.2, 5.2], look: [0, 1.4, 0] }),
  'n3Car': one(n3car, { elev: 0.2, turn: -0.3, view: [9.4, 5.3], look: [0, 1.2, 0] }),
  'n3Crane': one(n3crane, { elev: 0.16, turn: -0.2, view: [7.4, 7.4], look: [-0.2, 2.9, 0] }),
  'n1s1': five(n1a, { view: [6.8, 5.4], look: [-0.15, 2.15, 0] }),
  'n1s2': five(n1b, { view: [7.6, 4.0], look: [0, 1.15, 0] }),
  'n1s3': five(n1c, { view: [6.6, 4.4], look: [0, 1.5, 0] }),
  'n1s4': five(n1d, { view: [9, 7], look: [0, 2.6, 0], turn: -0.3 }),
  'n1s5': five(n1e, { view: [6.2, 4.8], look: [0, 1.8, 0] }),
  'exr1': five(ex1, { view: [12.4, 4.6], look: [0, 1.1, 0], turn: -0.3, px: 150 }),
  'exr2': five(ex2, { view: [7.2, 4.4], look: [0, 1.4, 0] }),
  'exr3': five(ex3, { view: [6.4, 4.0], look: [0, 1.2, 0] }),
  'exr4': five(ex4, { view: [6.4, 5.4], look: [0, 2.0, 0], turn: -0.12 }),
  'exr5': five(ex5, { view: [7.8, 4.0], look: [0, 1.15, 0] }),
  'l3Work': one(work, { elev: 0.16, turn: -0.12, view: [15, 4.9], look: [-0.2, 1.55, 0], px: 180 }),
  'l3Pile': one(pile, { elev: 0.12, turn: -0.08, view: [13.4, 10.6], look: [0.2, 4.0, 0], px: 180 }),
  'i3Pile': one(nail, { elev: 0.2, turn: -0.22, view: [7.4, 8.2], look: [-0.1, 3.1, 0], px: 200 }),
  'l3Cart': one(cartBlock, { elev: 0.3, turn: -0.16, view: [10, 3.6], look: [0, 0.6, 0], px: 220 }),
  'n3Block': one(cartAbout, { elev: 0.42, turn: -0.28, view: [7, 3.8], look: [0, 0.35, 0], px: 280 }),
  'l2Tube': one(tubeAir, { elev: 0.1, turn: 0, view: [9.2, 8], look: [1.3, 3.3, 0], px: 210 }),
  'd2Tubes': one(tubes2, { elev: 0.1, turn: 0, view: [9, 8.4], look: [0, 3.3, 0], px: 210 }),
  'n2Tube': one(tubeHold, { elev: 0.12, turn: 0, view: [7.4, 7.6], look: [0.9, 3.15, 0], px: 210 }),
  'n2Paper': one(paperFall, { elev: 0.16, turn: -0.15, view: [8.4, 4.4], look: [0, 1.7, 0], px: 260, ground: 0.14 }),
  'l1Strobe': straight(l1, { view: [15.2, 3.8], look: [0, 0.5, 0], px: 170 }),
  'l2Strobe': straight(l2, { view: [3.6, 8.6], look: [0, 4.1, 0], px: 230 }),
  'i2Balls': straight(i2, { view: [4.5, 8.6], look: [0, 4.1, 0], px: 230 }),
  'i1Track': one(i1, { elev: 0.28, turn: -0.08, view: [9.2, 4.2], look: [0, 0.9, 0], px: 220 }),
  'cartGate': one(gear, { elev: 0.3, turn: -0.3, view: [8.4, 5], look: [0, 0.7, 0] }),
  'open': { bleed: true, elev: 0.17, turn: -0.08, px: 185, view: [10.8, 11.0], look: [0.05, 4.3, 0], ground: 0.2, build: park },
};
