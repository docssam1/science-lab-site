// 중등 1-1 1단원 「과학과 인류의 지속가능한 삶」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as W from './parts-water.js';
import * as M from './parts-m11-u01.js';
import { child, tree, house, grass } from './parts-land.js';
import { turbine, solar, car, bike } from './parts-s42-u04.js';
import { table, laptop, scaleDigital } from './parts-s62-u04.js';
import { phone, bin } from './parts-s52-u04.js';
import { microscope } from './parts-life.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const { ball, seed, beaker, ice, steam } = W;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [11, 8], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const slab = (p, w, d, c = 0xecdfc4, t = 0.16, x = 0, z = 0) => box(p, w, t, d, matte(c), x, -t / 2, z, 0.04);
const N = M.N;

const roof = p => {
  p.parent.background = new THREE.Color(0xbfdff0);
  box(p, 24, 0.4, 13, matte(0x9f937f), 0, -0.24, 2.6, 0.02);
  N(30, i => N(16, j => { const x = -11.6 + i * 0.8, z = -3.5 + j * 0.8, k = seed(i * 37 + j); box(p, 0.77, 0.07, 0.77, matte([0xd9cdb4, 0xd2c5aa, 0xddd2bc, 0xcfc3ab][Math.floor(k * 4)]), x, -0.035, z, 0.012); if (k > 0.55) N(3, q => ball(p, x + 0.6 * (seed(q + i * 7 + j) - 0.5), 0.002, z + 0.6 * (seed(q + i + j * 9) - 0.5), 0.025, 0.006, 0.02, matte(0xb3a68c))); }));
  box(p, 24, 0.85, 0.34, matte(0xe6dfce), 0, 0.42, -3.95, 0.03); box(p, 24, 0.14, 0.52, matte(0xb9ae98), 0, 0.92, -3.95, 0.03); N(40, i => box(p, 0.015, 0.8, 0.01, matte(0xc9c1af), -11.7 + i * 0.6, 0.42, -3.775, 0.002));
  N(30, i => { const x = -11.6 + i * 0.8; line(p, [x, 0.95, -3.95], [x, 1.85, -3.95], metal(0x6f857a), 0.035); ball(p, x, 1.87, -3.95, 0.055, 0.055, 0.055, metal(0x6f857a)); box(p, 0.16, 0.04, 0.16, metal(0x56685f), x, 1.0, -3.95, 0.008); });
  for (const [y, r] of [[1.82, 0.05], [1.45, 0.022], [1.18, 0.022]]) line(p, [-12, y, -3.95], [12, y, -3.95], metal(0x6f857a), r);
  N(11, i => { const x = -9.6 + i * 1.95, h = 0.9 + 1.7 * seed(i + 2), c = [0xd9cfbd, 0xc9a98f, 0xb4c2c9, 0xe2d7c2, 0xb9b0a2][i % 5], w = 1.45, zz = -9.2 - 0.8 * seed(i + 8); box(p, w, h + 1, 1.3, matte(c), x, h / 2 - 0.5, zz, 0.03); box(p, w + 0.14, 0.12, 1.44, matte(0x8f857a), x, h + 0.04, zz, 0.02); if (i % 3 === 0) { cyl(p, 0.25, 0.25, 0.4, matte(0x7f8f96), x - 0.3, h + 0.3, zz, 24); line(p, [x + 0.4, h, zz], [x + 0.4, h + 0.8, zz], metal(), 0.018); } else box(p, 0.55, 0.3, 0.5, matte(0xa79d8f), x + 0.2, h + 0.25, zz, 0.03); N(Math.floor(h / 0.5) + 1, k => N(3, m => { const wx = x - 0.45 + m * 0.45, wy = 0.3 + k * 0.5; if (wy > h - 0.25) return; box(p, 0.3, 0.32, 0.03, matte(0xf3eee2), wx, wy, zz + 0.66, 0.008); box(p, 0.24, 0.26, 0.03, matte(seed(i * 9 + k * 3 + m) > 0.8 ? 0xf4d98a : 0x6f8d9e), wx, wy, zz + 0.68, 0.006); box(p, 0.015, 0.26, 0.02, matte(0xf3eee2), wx, wy, zz + 0.7, 0.002); box(p, 0.34, 0.04, 0.09, matte(0x9b9184), wx, wy - 0.18, zz + 0.7, 0.006); })); });
  N(16, i => ball(p, -13 + i * 1.75, -1.0 + 0.5 * seed(i + 3), -14.5, 2.1, 1.5 + 0.7 * seed(i), 1, matte(i % 2 ? 0x7fa675 : 0x94b785)));
  N(90, i => ball(p, -12 + 24 * seed(i + 11), -0.2 + 0.9 * seed(i + 41), -13.5, 0.34, 0.3, 0.3, matte([0x6d9663, 0x87ad74, 0xa1c08b][i % 3])));
  N(16, i => tree(p, -10 + i * 1.33 + 0.4 * seed(i), -0.6, -6.6 - 1.2 * seed(i + 5), 0.72 + 0.34 * seed(i + 2), i % 2));
  for (const [x, y, s] of [[-3.0, 3.7, 1.25], [1.3, 3.95, 0.9], [4.0, 3.2, 0.8]]) W.cloud(p, x, y, -11, s, 1, 0xffffff);
  box(p, 14, 0.3, 0.55, matte(0x8d6a48), 0, 0.13, -3.45, 0.03); grass(p, [-6.9, 6.9, -3.68, -3.22], { n: 1500, h: () => 0.28, size: 0.2 }); N(34, i => { const x = -6.6 + i * 0.4; ball(p, x, 0.48 + 0.05 * seed(i), -3.45 + 0.1 * (seed(i + 5) - 0.5), 0.045, 0.045, 0.045, paint([0xe8b33a, 0xd9602f, 0xf2eee0, 0xc8476a][i % 4])); });
  const bed = (x, z, w, kind) => {
    const g = grp(p, x, 0, z), wd = matte(0xa8723f), wl = matte(0xc08c52);
    for (const s of [-1, 1]) { for (let k = 0; k < 3; k++) box(g, w, 0.17, 0.09, k % 2 ? wd : wl, 0, 0.1 + k * 0.185, s * 0.5, 0.02); box(g, 0.09, 0.56, 1.0, wd, s * w / 2, 0.29, 0, 0.02); for (const e of [-1, 1]) { box(g, 0.14, 0.66, 0.14, matte(0x8d5e36), e * w / 2, 0.33, s * 0.5, 0.02); for (const yy of [0.12, 0.48]) ball(g, e * w / 2, yy, s * 0.575, 0.025, 0.025, 0.014, metal()); } }
    box(g, w - 0.1, 0.45, 0.92, matte(0x4a3223), 0, 0.26, 0, 0.01); N(Math.floor(w * 90), i => ball(g, (seed(i) - 0.5) * (w - 0.2), 0.49 + 0.03 * seed(i + 3), (seed(i + 9) - 0.5) * 0.84, 0.035 + 0.03 * seed(i + 1), 0.022, 0.035, matte([0x3b271b, 0x5a3f2a, 0x6b4c32][i % 3])));
    N(Math.floor(w / 0.62), i => { const px = -w / 2 + 0.38 + i * 0.62;
      if (kind === 0) N(14, k => { const a = k * 2.4, r = 0.34 - k * 0.016, h = 0.5 + 0.022 * k; M.blade(g, [px, 0.5, 0], [px + r * cos(a), h + 0.06, r * sin(a)], 0.12 - k * 0.004, matte([0x6fa843, 0x8cc25c, 0x9fce6c][k % 3]), { lift: 0.25 }); });
      else { line(g, [px - 0.08, 0.5, -0.05], [px - 0.08, 1.7, -0.05], matte(0xc9a06a), 0.022); tube(g, [[px, 0.5, 0], [px + 0.05, 0.9, 0.02], [px - 0.02, 1.25, 0], [px + 0.02, 1.52, 0]], 0.028, matte(0x5f8a35)); N(9, k => { const a = k * 2.2 + i, y0 = 0.68 + k * 0.095, e = [px + 0.36 * cos(a), y0 + 0.08, 0.3 * sin(a)]; line(g, [px, y0, 0], [px + 0.12 * cos(a), y0 + 0.06, 0.1 * sin(a)], matte(0x5f8a35), 0.012); M.blade(g, [px + 0.1 * cos(a), y0 + 0.05, 0.08 * sin(a)], e, 0.09, matte(k % 2 ? 0x4f8f3a : 0x66a548), { lift: 0.14 }); }); torus(g, 0.06, 0.012, matte(0xd9d2bd), px - 0.04, 1.2, -0.02).rotation.x = H;
        if (kind === 2) N(5, k => { const tx = px + 0.19 * cos(k * 1.9 + i), ty = 0.78 + 0.13 * k, tz = 0.17 + 0.05 * (k % 2); ball(g, tx, ty, tz, 0.085, 0.08, 0.085, paint(k > 3 ? 0xd9a02c : 0xc8352b)); N(5, q => M.blade(g, [tx, ty + 0.075, tz], [tx + 0.07 * cos(q * 1.257), ty + 0.085, tz + 0.07 * sin(q * 1.257)], 0.018, matte(0x4f8f3a), { lift: 0.2 })); }); } });
    box(g, 0.02, 0.3, 0.02, matte(0xd9a766), w / 2 - 0.2, 0.62, 0.42, 0.004); box(g, 0.28, 0.17, 0.03, matte(0xf4efe0), w / 2 - 0.2, 0.83, 0.43, 0.008);
  };
  bed(-3.2, 0.3, 2.1, 2); bed(-2.9, -1.3, 2.3, 1); bed(-5.9, 0.6, 2.4, 0);
  solar(p, -1.0, 0, -2.6, 1.05, { tilt: 0.62 }); solar(p, 0.95, 0, -2.6, 1.05, { tilt: 0.62 }); tube(p, [[0.95, 0.1, -2.6], [1.9, 0.08, -2.4], [2.3, 0.08, -2.0]], 0.035, matte(0x33383d)); box(p, 0.55, 0.75, 0.35, paint(0xe4e6e2), 2.25, 0.5, -2.0, 0.05); for (let k = 0; k < 3; k++) ball(p, 2.12 + k * 0.13, 0.68, -1.82, 0.03, 0.03, 0.015, paint([0x3fb56a, 0xf2c230, 0xc8352b][k]));
  turbine(p, -2.3, 0, -3.3, 1.1, { spin: 0.2 });
  M.rainBarrel(p, 3.45, -1.5, 1.1);
  table(p, 1.55, 0.85, 3.0, 1.35, 1.25);
  beaker(p, 0.55, 1.25, 1.0, { r: 0.27, h: 0.66 }); cyl(p, 0.24, 0.24, 0.34, glass(0x7fc4e6, 0.6), 0.55, 1.44, 1.0, 40); beaker(p, 1.2, 1.25, 1.2, { r: 0.2, h: 0.46 }); cyl(p, 0.17, 0.17, 0.18, glass(0xe0c25a, 0.65), 1.2, 1.36, 1.2, 32); M.thermo(p, 0.55, 1.28, 1.0, { h: 0.95 });
  laptop(p, 2.45, 1.25, 0.7, { turn: -0.5, s: 0.72 });
  box(p, 0.62, 0.03, 0.8, matte(0x9a6a3a), 1.75, 1.28, 1.2, 0.01).rotation.y = 0.2; box(p, 0.54, 0.012, 0.7, matte(0xfbf8ee), 1.75, 1.301, 1.2, 0.002).rotation.y = 0.2; N(6, i => box(p, 0.38, 0.004, 0.022, matte(0x6b6150), 1.75, 1.31, 0.99 + i * 0.09, 0.001).rotation.y = 0.2); box(p, 0.2, 0.05, 0.07, metal(), 1.69, 1.31, 0.86, 0.01);
  line(p, [2.15, 1.3, 1.35], [2.6, 1.3, 1.15], paint(0xd9a02c), 0.028);
  child(p, 1.55, -0.2, { turn: -0.05, shirt: 0xd9a441, hands: [[-0.7, 1.5, 0.95], [0.35, 1.36, 0.85]] });
  child(p, -1.35, 1.55, { turn: -0.85, shirt: 0x2f6b4a, hip: [0, 0.72, -0.08], chest: [0, 1.32, 0.16], head: [0, 1.88, 0.34], tilt: 0.22, hands: [[-0.28, 0.72, 0.82], [0.28, 0.75, 0.86]], feet: [[-0.22, 0.08, 0.1], [0.24, 0.08, 0.25]], knees: [[-0.26, 0.5, 0.4], [0.28, 0.5, 0.45]] });
  const pot = (x, z, k) => { P.lathe(p, [[0, 0.01], [0.17, 0.01], [0.2, 0.06], [0.25, 0.34], [0.29, 0.36], [0.29, 0.44], [0.25, 0.44], [0.23, 0.38], [0, 0.37]], matte(0xb8653c, { side: THREE.DoubleSide }), x, 0, z); cyl(p, 0.23, 0.23, 0.03, matte(0x4a3223), x, 0.4, z, 32); N(k, i => M.blade(p, [x, 0.4, z], [x + 0.3 * cos(i * 2.4), 0.66 + 0.05 * i, z + 0.3 * sin(i * 2.4)], 0.09, matte(i % 2 ? 0x66a548 : 0x4f8f3a), { lift: 0.3 })); };
  pot(-2.05, 2.0, 5); pot(-2.6, 2.15, 3); pot(-2.25, 2.65, 4);
  line(p, [-0.6, 0.05, 2.5], [-0.3, 0.05, 2.62], matte(0x9a6a3a), 0.05); M.blade(p, [-0.32, 0.06, 2.6], [0.05, 0.05, 2.78], 0.11, metal(0x8d959c), { lift: 0.05 });
  const can = grp(p, 0.15, 0, 2.05); P.lathe(can, [[0, 0.02], [0.3, 0.02], [0.33, 0.07], [0.32, 0.52], [0.29, 0.56], [0.27, 0.54], [0.28, 0.1], [0, 0.08]], paint(0x4f8fb0, { side: THREE.DoubleSide })); tube(can, [[0.28, 0.16, 0], [0.55, 0.42, 0], [0.74, 0.68, 0]], 0.05, paint(0x4f8fb0)); const rose = cyl(can, 0.12, 0.05, 0.1, paint(0x3f7590), 0.78, 0.73, 0, 24); rose.rotation.z = -0.7; torus(can, 0.24, 0.035, paint(0x4f8fb0), -0.08, 0.62, 0); torus(can, 0.325, 0.014, paint(0x3f7590), 0, 0.4, 0).rotation.x = H;
  return { garden: [-3.2, 1.2, 0.8], panel: [0, 1.2, -2.3], barrel: [3.45, 1.6, -0.6], lab: [1.55, 1.4, 1.4], wind: [-2.3, 3.4, -3.1] };
};

const iceTwo = p => {
  box(p, 7, 0.24, 3, matte(0xd9b47e, { roughness: 0.65 }), 0, -0.12, 0, 0.06);
  for (const [x, a] of [[-1.55, 0], [1.55, 1]]) {
    P.cup(p, x, 0, 0, { r: 0.85, h: 1.9 });
    cyl(p, 0.74, 0.72, a ? 0.18 : 0.72, glass(0x8ecbe6, 0.55), x, a ? 0.12 : 0.39, 0, 48);
    if (a) { ice(p, x - 0.15, 0.55, 0.05, 0.82, { rot: [0, 0.5, 0] }); ice(p, x + 0.22, 0.95, -0.1, 0.55, { rot: [0.3, -0.4, 0.2] }); } else ice(p, x + 0.05, 0.75, 0, 0.36, { rot: [0.1, 0.6, 0.05], round: 0.16 });
  }
  return { a: [-1.55, 1.9, 0], b: [1.55, 1.9, 0] };
};

const sugar = p => {
  box(p, 8, 0.2, 3, matte(0xe8ddc4), 0, -0.1, 0, 0.05);
  const at = {};
  for (const [s, hot, k] of [[-1.85, false, 'a'], [1.85, true, 'b']]) {
    beaker(p, s, 0, 0, { r: 1.05, h: 2.4 }); cyl(p, 0.97, 0.97, 1.45, glass(0x9fd2ea, 0.4), s, 0.78, 0, 56); torus(p, 0.97, 0.016, glass(0x4aa3d6, 0.9), s, 1.5, 0).rotation.x = H;
    M.sugarCubes(p, s - 0.05, 0.03, 0.1, 3); M.thermo(p, s - 0.62, 0.12, -0.1, { h: 3.0, level: hot ? 0.66 : 0.24 }); M.spoonRod(p, s + 0.45, 0.1, -0.15, { tilt: 0.2 });
    if (hot) steam(p, s + 0.15, 2.65, -0.2, 9, 0.8);
    at[k] = [s, 0.1, 1.1]; at[k + 't'] = [s - 0.62, 3.0, -0.1]; at[k + 's'] = [s, 0.25, 0.3];
  }
  return at;
};

const sprouts = p => {
  box(p, 8.6, 0.2, 3.8, matte(0xd9b47e, { roughness: 0.65 }), 0, -0.1, 0, 0.05);
  M.petri(p, -2.2, 0.3, 1.25, { seeds: 12 }); M.petri(p, 1.5, 0.3, 1.25, { seeds: 12 });
  const g = grp(p, 4.0, 1.2, -0.1); g.rotation.z = -0.34; const k = matte(0x8a6a48, { side: THREE.DoubleSide });
  box(g, 2.5, 0.08, 2.5, k, 0, 0.55, 0, 0.02); for (const s of [-1, 1]) { box(g, 0.08, 1.2, 2.5, k, s * 1.22, 0, 0, 0.02); box(g, 2.5, 1.2, 0.08, k, 0, 0, s * 1.22, 0.02); } box(g, 0.5, 0.012, 2.52, matte(0xb98d5c), 0, 0.597, 0, 0.002);
  return { a: [-2.2, 0.4, 0.6], b: [1.5, 0.4, 0.6], box: [4.0, 1.7, 0.6], cotton: [-2.9, 0.15, 0.9] };
};

const wraps = p => {
  box(p, 9.2, 0.22, 3.6, matte(0xd9b47e, { roughness: 0.65 }), 0, -0.11, 0, 0.06);
  const at = {}, kinds = ['none', 'foil', 'paper', 'bubble'];
  kinds.forEach((k, i) => { const x = -3.3 + i * 2.2; M.wrapCup(p, x, -0.45, k); if (k !== 'none') M.lid(p, x + 0.1, 1.05, k); at[k] = [x, 1.6, -0.45]; at[k + 'Foot'] = [x, 0, 1.75]; });
  return at;
};

const ramp = p => {
  slab(p, 10.6, 3.4, 0xe2d3b4, 0.18, 0.4);
  const h = 1.5, x0 = -3.9, x1 = -0.7, L = Math.hypot(x1 - x0, h), ang = Math.atan2(h, x1 - x0);
  N(4, i => box(p, 1.3 - 0.04 * i, h / 4, 1.7, matte([0x2f6b4a, 0xb4512e, 0xd9a441, 0x45617a][i]), x0 - 0.45 + 0.03 * (i % 2), h / 8 + i * h / 4, 0, 0.04));
  const b = box(p, L, 0.1, 1.4, matte(0xc8975c), (x0 + x1) / 2, h / 2 + 0.03, 0, 0.02); b.rotation.z = -ang;
  const t = 0.3, cx = x0 + (x1 - x0) * t, cy = h - h * t + 0.1, g = grp(p, cx, cy, 0); g.rotation.z = -ang; car(g, 0, 0, 0, 0.42);
  const g2 = grp(p, 2.5, 0, 0); M.sedan(g2, 0, 0, 0, 0.42); g2.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.42; o.userData.noShadow = true; } });
  box(p, 6.2, 0.03, 0.34, paint(0xfdf6dc), 2.3, 0.02, 1.15, 0.006); N(31, i => box(p, 0.02, 0.008, i % 5 ? 0.11 : 0.2, matte(0x2a3646), -0.75 + i * 0.2, 0.04, 1.04 + (i % 5 ? 0 : 0.045), 0.002));
  return { top: [x0, h + 0.05, 0.75], base: [x0, 0, 0.9], car: [cx, cy + 0.6, 0.3], start: [x1, 0, 1.2], stop: [2.5 + 0.0, 0, 1.2] };
};

const pots = p => {
  box(p, 8.4, 0.2, 3.2, matte(0xe8ddc4), 0, -0.1, 0, 0.05);
  const at = {};
  for (const [x, soil, fill, k] of [[-2.2, 0x4a3122, 0.82, 'a'], [1.7, 0xc9a56c, 0.42, 'b']]) {
    P.lathe(p, [[0, 0.02], [0.66, 0.02], [0.92, 1.3], [1.0, 1.34], [1.0, 1.52], [0.9, 1.52], [0.86, 1.36], [0, 1.3]], matte(0xb8653c, { side: THREE.DoubleSide }), x, 0, 0);
    cyl(p, 0.86, 0.86, 0.06, matte(soil), x, 1.36, 0, 48); N(40, i => { const q = 0.75 * Math.sqrt(seed(i)), a = seed(i + 4) * 2 * PI; ball(p, x + q * cos(a), 1.4, q * sin(a), 0.06, 0.04, 0.06, matte(soil)); });
    M.sproutPlant(p, x, 1.36, 0, 1.15);
    beaker(p, x + 1.55, 0, 0.55, { r: 0.45, h: 1.1 }); cyl(p, 0.41, 0.41, fill, glass(0x6fbbe0, 0.65), x + 1.55, fill / 2 + 0.03, 0.55, 40);
    at[k] = [x, 0.55, 1.0]; at[k + 'soil'] = [x + 0.5, 1.4, 0.4]; at[k + 'water'] = [x + 1.55, fill, 1.0];
  }
  return at;
};

const fanShot = p => {
  box(p, 9.4, 0.2, 4.4, matte(0xe8ddc4), 0, -0.1, 0, 0.05);
  M.hankStand(p, -1.7, 0); M.hankStand(p, 2.6, 0);
  M.fan(p, -3.6, 1.0, { turn: H * 0.8 });
  for (const y of [1.25, 1.65, 2.05]) tube(p, [[-3.0, y, 0.8], [-2.7, y + 0.08, 0.6], [-2.45, y - 0.04, 0.4]], 0.022, glass(0x5aa7c9, 0.75));
  return { a: [-1.7, 2.75, 0], b: [2.6, 2.75, 0], fan: [-3.6, 0.3, 1.6] };
};

const pressShot = p => { slab(p, 5.6, 4.0, 0xd8c7a4, 0.16, 0, 0.5); return M.press(p, 0.2, 0); };
const locoShot = p => { slab(p, 9.4, 2.8, 0xc4b394, 0.18); return M.locomotive(p, -0.1, 0); };
const scopeShot = p => { slab(p, 3.8, 4.2, 0xe4d8bd, 0.16); microscope(p); return { lens: [0, 2.0, 0.6], eye: [0, 3.9, -0.1] }; };
const medicine = p => {
  slab(p, 6.4, 3.4, 0xe9e2cf, 0.16);
  const d = M.moldDish(p, -1.55, 0.1, 1.25);
  M.vial(p, 0.75, 0, -0.5, 1.25); M.vial(p, 1.6, 0, -0.75, 1.1); M.syringe(p, 1.4, 0.22, 0.7, { len: 1.6, rot: 0.3 });
  return { mold: d.mold, germ: d.germ, vial: [0.75, 1.0, -0.5], needle: [2.6, 0.25, 0.4] };
};

const selfCar = p => {
  box(p, 8.4, 0.14, 3.6, matte(0x777b80), 0.4, -0.07, 0, 0.02); N(6, i => box(p, 0.7, 0.012, 0.09, matte(0xf4f0e2), -2.8 + i * 1.3, 0.006, 1.25, 0.003));
  const c = grp(p, -0.9, 0, 0); M.sedan(c, 0, 0, 0, 1.2); M.lidar(c, -0.22, 1.8, 0);
  const g = grp(p, 3.5, 0, 0.1); line(g, [0, 0, 0], [0, 1.5, 0], metal(), 0.05); P.cyl(g, 0.5, 0.5, 0.08, paint(0xf2c230), 0, 1.9, 0, 3).rotation.set(H, PI, 0); box(g, 0.08, 0.26, 0.04, matte(0x2a2a2a), 0, 1.97, 0.06, 0.01); ball(g, 0, 1.75, 0.06, 0.05, 0.05, 0.02, matte(0x2a2a2a));
  return { lidar: [-1.19, 2.25, 0], front: [1.0, 0.75, 0.5], sign: [3.5, 2.1, 0.1] };
};
const farm = p => {
  slab(p, 8.2, 4.4, 0xb08a5e, 0.2);
  for (const z of [-0.9, 0.5]) { box(p, 5.6, 0.22, 0.75, matte(0x5a3d28), -0.8, 0.1, z, 0.08); N(9, i => M.sproutPlant(p, -3.3 + i * 0.62, 0.2, z, 0.75, 0x6aa848)); }
  const fr = paint(0xdfe4e6); for (const x of [-3.7, -2.25, -0.8, 0.65, 2.1]) tube(p, [[x, 0, -1.65], [x, 1.7, -1.55], [x, 2.6, -0.6], [x, 2.6, 0.25], [x, 1.7, 1.2], [x, 0, 1.3]], 0.045, fr);
  for (const [y, z] of [[2.63, -0.18], [1.7, -1.55], [1.7, 1.2]]) line(p, [-3.7, y, z], [2.1, y, z], fr, 0.035);
  line(p, [-3.6, 2.45, -0.18], [2.0, 2.45, -0.18], paint(0x4f8fb0), 0.04);
  N(4, i => { const x = -2.9 + i * 1.45; line(p, [x, 2.45, -0.18], [x, 2.2, -0.18], paint(0x4f8fb0), 0.035); N(16, k => W.drop(p, x + (seed(k + i * 20) - 0.5) * 0.7, 0.7 + 1.35 * seed(k + 7 + i * 3), -0.18 + (seed(k + 31) - 0.5) * 0.7, 0.035)); });
  const s = grp(p, 1.75, 0, 0.55); line(s, [0, 0, 0], [0, 0.75, 0], metal(), 0.045); box(s, 0.38, 0.45, 0.22, paint(0xf2eee4), 0, 0.9, 0, 0.06); ball(s, 0, 1.0, 0.13, 0.05, 0.05, 0.02, new THREE.MeshBasicMaterial({ color: 0x58d68d })); line(s, [0.1, 1.1, 0], [0.1, 1.45, 0], metal(), 0.018);
  const ph = grp(p, 3.3, 0, 0.9); ph.rotation.y = -0.45; box(ph, 1.05, 1.9, 0.12, paint(0x2b3036), 0, 1.0, 0, 0.14); box(ph, 0.92, 1.68, 0.02, matte(0xf4f1e8), 0, 1.0, 0.07, 0.04); W.drop(ph, -0.18, 1.35, 0.11, 0.17); box(ph, 0.6, 0.1, 0.02, matte(0xd9d2c0), 0, 0.82, 0.09, 0.02); box(ph, 0.25, 0.1, 0.021, matte(0x4aa3d6), -0.17, 0.82, 0.095, 0.02); box(ph, 0.55, 0.2, 0.02, paint(0x2f8a5b), 0, 0.5, 0.09, 0.05);
  return { sensor: [1.75, 1.15, 0.65], water: [-1.45, 1.5, -0.1], phone: [3.3, 1.7, 1.0] };
};
const robot = p => {
  slab(p, 6.2, 3.6, 0xcfc8b8, 0.16); N(8, i => box(p, 0.02, 0.006, 3.6, matte(0xb3ac9c), -2.9 + i * 0.83, 0.004, 0, 0.001));
  M.robotCart(p, -0.2, 0, { turn: -0.15 });
  return { eye: [1.0, 1.25, 0.2], lid: [-0.3, 1.85, 0.3], wheel: [0.6, 0.3, 0.75] };
};
const energy = p => {
  box(p, 8.6, 0.34, 4.4, matte(0x86b25c), 0, -0.17, 0, 0.12);
  grass(p, [-4.15, 4.15, -2.0, 1.55], { n: 3200, size: 0.13, skip: (x, z) => x > 2.5 && x < 4.0 && z < -0.3 });
  box(p, 8.4, 0.012, 0.5, matte(0xd8c9a4), 0, 0.01, 1.85, 0.004);
  turbine(p, -3.1, 0, -0.7, 0.92, { spin: 0.2, turn: 0.15 }); turbine(p, -1.6, 0, -1.5, 0.75, { spin: 0.9, turn: 0.15 });
  for (const z of [-0.35, 1.05]) for (const x of [-0.35, 1.5]) solar(p, x, 0, z, 0.95, { tilt: 0.55 });
  house(p, 3.25, 0, -0.9, 1.0, { turn: -0.25 }); tree(p, -3.7, 0, 1.1, 0.6, 0); tree(p, 3.9, 0, 0.5, 0.5, 1); tree(p, 2.3, 0, -1.7, 0.55, 0);
  box(p, 0.5, 0.65, 0.35, paint(0xe4e6e2), 2.8, 0.33, 0.95, 0.05); for (let k = 0; k < 3; k++) ball(p, 2.68 + k * 0.12, 0.5, 1.13, 0.028, 0.028, 0.014, paint([0x3fb56a, 0xf2c230, 0xc8352b][k])); tube(p, [[1.6, 0.05, 1.25], [2.3, 0.05, 1.3], [2.75, 0.05, 1.1]], 0.03, matte(0x33383d)); tube(p, [[2.85, 0.05, 0.8], [3.0, 0.05, 0.2], [3.1, 0.05, -0.35]], 0.03, matte(0x33383d));
  N(15, i => { box(p, 0.07, 0.42, 0.07, matte(0xc08c52), -4.1 + i * 0.585, 0.21, -2.08, 0.012); }); for (const y of [0.17, 0.33]) box(p, 8.3, 0.055, 0.035, matte(0xc08c52), 0, y, -2.08, 0.006);
  return { wind: [-3.1, 3.1, -0.6], sun: [0.6, 0.85, 1.3], home: [3.25, 1.2, -0.5] };
};
const waste = p => {
  box(p, 7.6, 0.2, 3.4, matte(0xd9b47e, { roughness: 0.65 }), 0, -0.1, 0, 0.05);
  scaleDigital(p, -0.2, 0, 0.1);
  P.lathe(p, [[0, 0], [0.5, 0], [0.68, 1.1], [0.73, 1.12], [0.66, 1.1], [0.47, 0.06], [0, 0.05]], paint(0x5a7d68, { side: THREE.DoubleSide }), -0.2, 0.24, 0.05);
  N(70, i => { const q = 0.55 * Math.sqrt(seed(i)), a = seed(i + 9) * 2 * PI; ball(p, -0.2 + q * cos(a), 1.05 + 0.2 * seed(i + 2) * (1 - q), 0.05 + q * sin(a), 0.11, 0.07, 0.1, matte([0xfbf5e2, 0x78a84a, 0xd9803a, 0xc8552e, 0xfbf5e2][i % 5])); });
  const t = grp(p, -2.55, 0, 0.3); box(t, 2.0, 0.12, 1.4, metal(0xc6ccd1, { roughness: 0.4 }), 0, 0.06, 0, 0.05); for (const [x, z] of [[-0.45, 0.25], [0.45, 0.25], [-0.6, -0.35], [0, -0.35], [0.6, -0.35]]) torus(t, z > 0 ? 0.33 : 0.22, 0.03, metal(), x, 0.13, z).rotation.x = H; N(14, i => ball(t, -0.45 + 0.35 * (seed(i) - 0.5), 0.15, 0.25 + 0.3 * (seed(i + 3) - 0.5), 0.06, 0.035, 0.05, matte(0xfbf5e2)));
  const r = grp(p, 1.6, 0, 0.4); box(r, 1.0, 0.06, 1.3, matte(0xfbf8ee), 0, 0.04, 0, 0.01); N(6, i => box(r, 0.7, 0.008, 0.03, matte(0x6b6150), 0, 0.075, -0.4 + i * 0.16, 0.002)); line(p, [2.3, 0.12, 0.9], [2.75, 0.12, -0.1], paint(0x2f6b4a), 0.045);
  return { scale: [-0.2, 0.2, 0.6], bucket: [0.45, 1.0, 0.3], note: [1.6, 0.1, 1.0] };
};
const chickens = p => {
  box(p, 10.4, 0.24, 3.8, matte(0xd8c294), 0, -0.12, 0, 0.08); N(120, i => { const s = line(p, [-5 + 10 * seed(i), 0.02, -1.7 + 3.4 * seed(i + 50)], [-5 + 10 * seed(i) + 0.35 * (seed(i + 3) - 0.5), 0.02, -1.7 + 3.4 * seed(i + 50) + 0.3 * (seed(i + 8) - 0.5)], matte(0xc4a466), 0.012); s.userData.noShadow = true; });
  M.hen(p, -3.6, 0, -0.2, { turn: -0.15, ruffled: true, eat: false }); M.riceBowl(p, -1.6, 0, 0.6);
  M.hen(p, 1.3, 0, -0.2, { turn: -0.15, eat: true, body: 0xc77a3a }); M.riceBowl(p, 2.9, 0, 0.1, { brown: true });
  N(7, i => box(p, 0.1, 1.5 + 0.0, 0.1, matte(0x9a6a3c), 0, 0.75, -1.7 + i * 0.55, 0.02)); for (const y of [0.55, 1.2]) line(p, [0, y, -1.7], [0, y, 1.6], matte(0x9a6a3c), 0.035);
  return { white: [-1.6, 0.4, 0.9], brown: [2.9, 0.4, 0.4], henA: [-3.6, 2.2, -0.2], henB: [1.3, 1.6, -0.2] };
};
const eggs = p => {
  box(p, 6.8, 0.2, 3, matte(0xa8723f), 0, -0.1, 0, 0.05);
  for (const [x, c, fizz] of [[-1.6, 0xe6cf7a, true], [1.6, 0xcfe8f5, false]]) {
    const g = grp(p, x, 0, 0), r = 0.95, h = 2.2;
    cyl(g, r - 0.06, r - 0.06, 1.55, glass(c, fizz ? 0.3 : 0.14), 0, 0.82, 0, 56).userData.noShadow = true;
    const e = P.lathe(g, [[0, -0.62], [0.2, -0.59], [0.35, -0.49], [0.45, -0.32], [0.48, -0.12], [0.45, 0.1], [0.37, 0.33], [0.26, 0.52], [0.13, 0.65], [0, 0.69]], matte(0xf0d3ae, { roughness: 0.5 }), 0, 0.57, 0.1); e.rotation.z = H - 0.12;
    N(110, i => { const u = seed(i) * PI * 1.9 - PI * 0.95, yy = seed(i + 4) * 0.9 - 0.45, rr = 0.47 * Math.sqrt(1 - (yy / 0.62) ** 2) + 0.004; ball(g, yy, 0.57 + 0.12 * yy + rr * sin(u) * 0.9, 0.1 + rr * cos(u), 0.009, 0.009, 0.006, matte(0xb98a5e)); });
    if (fizz) N(70, i => { const u = seed(i + 20) * PI * 1.8 - PI * 0.9, yy = seed(i + 30) * 0.95 - 0.47, rr = 0.47 * Math.sqrt(1 - (yy / 0.64) ** 2) + 0.02; ball(g, yy, 0.57 + 0.12 * yy + rr * sin(u), 0.1 + rr * cos(u), 0.024 + 0.02 * seed(i), 0.024 + 0.02 * seed(i), 0.024, glass(0xffffff, 0.75, { roughness: 0.02 })); });
    if (fizz) N(14, i => ball(g, (seed(i) - 0.5) * 1.1, 1.0 + 0.55 * seed(i + 6), (seed(i + 2) - 0.5) * 0.8, 0.025, 0.025, 0.025, glass(0xffffff, 0.8)));
    P.lathe(g, [[0, 0.02], [r - 0.12, 0.02], [r - 0.03, 0.05], [r, 0.14], [r, h - 0.08], [r + 0.015, h - 0.02], [r + 0.07, h + 0.02], [r + 0.05, h + 0.06], [r - 0.01, h + 0.04]], glass(0xbfdfee, 0.16, { side: THREE.DoubleSide })).userData.noShadow = true;
    torus(g, r + 0.05, 0.028, glass(0x8fbdd2, 0.9), 0, h + 0.04, 0).rotation.x = H; torus(g, r - 0.02, 0.022, glass(0x8fbdd2, 0.8), 0, 0.06, 0).rotation.x = H; torus(g, r - 0.06, 0.012, glass(fizz ? 0xc9a53f : 0x6fb4d8, 0.95), 0, 1.6, 0).rotation.x = H;
  }
  return { a: [-1.6, 2.3, 0], b: [1.6, 2.3, 0], af: [-1.6, 0, 1.25], bf: [1.6, 0, 1.25] };
};
const straws = p => {
  box(p, 8.4, 0.2, 3.4, matte(0x6f8f7f), 0.2, -0.1, 0, 0.05);
  M.cylinderStraw(p, -3.0, -0.9, 2.2, 0.11, 0xf0b417); M.cylinderStraw(p, -3.0, 0, 3.6, 0.11, 0xd9573a); M.cylinderStraw(p, -3.0, 0.95, 5.4, 0.24, 0x4aa3d6);
  for (const [z, len, r] of [[-0.9, 2.2, 0.11], [0, 3.6, 0.11], [0.95, 5.4, 0.24]]) { const o = torus(p, r, 0.012, matte(0xfdf8ea), -3.0 + len, r + 0.01, z); o.rotation.y = H; }
  box(p, 6.0, 0.07, 0.4, matte(0xd9a766), -0.2, 0.035, 1.55, 0.012); N(56, i => box(p, 0.015, 0.008, i % 5 ? 0.09 : 0.17, matte(0x2a2420), -3.0 + i * 0.1, 0.074, 1.4 + (i % 5 ? 0 : 0.04), 0.002));
  return { a: [-3.0, 0.2, -0.9], b: [-3.0, 0.2, 0], c: [-3.0, 0.45, 0.95], a1: [-0.8, 0.2, -0.9], b1: [0.6, 0.2, 0], c1: [2.4, 0.45, 0.95] };
};

export const SCENES = {
  'open': { bleed: true, elev: 0.22, turn: -0.08, px: 210, view: [9.4, 8.6], look: [0, 2.15, 0], ground: 0.2, build: roof },
  'ice-two': one(iceTwo, { elev: 0.24, turn: 0, view: [7.6, 4.4], look: [0, 0.9, 0] }),
  'sugar': one(sugar, { elev: 0.2, turn: 0, view: [8.8, 6.6], look: [0, 1.7, 0] }),
  'sprouts': one(sprouts, { elev: 0.62, turn: 0, view: [11.4, 5.4], look: [0.4, 0.5, 0], px: 170 }),
  'wraps': one(wraps, { elev: 0.46, turn: 0, view: [10, 4.8], look: [0, 0.6, 0.2], px: 180 }),
  'ramp': one(ramp, { elev: 0.24, turn: -0.08, view: [12, 4.6], look: [0.4, 0.8, 0], px: 180 }),
  'pots': one(pots, { elev: 0.3, turn: 0, view: [9.4, 5.4], look: [0, 1.3, 0], px: 180 }),
  'fan': one(fanShot, { elev: 0.3, turn: 0, view: [10.6, 5.4], look: [-0.2, 1.3, 0], px: 170 }),
  'press': one(pressShot, { elev: 0.26, turn: -0.3, view: [8, 7.4], look: [0, 2.3, 0.4], px: 150 }),
  'loco': one(locoShot, { elev: 0.16, turn: -0.3, view: [11, 7.6], look: [-0.2, 2.4, 0], px: 150 }),
  'scope': one(scopeShot, { elev: 0.22, turn: -0.7, view: [6.6, 6.4], look: [0, 1.8, 0], px: 160 }),
  'medicine': one(medicine, { elev: 0.55, turn: -0.08, view: [8, 5.4], look: [0.1, 0.4, 0], px: 170 }),
  'self-car': one(selfCar, { elev: 0.24, turn: -0.32, view: [10, 6], look: [0.3, 1.2, 0], px: 170 }),
  'farm': one(farm, { elev: 0.3, turn: -0.22, view: [10.4, 6.4], look: [0, 1.1, 0], px: 170 }),
  'robot': one(robot, { elev: 0.24, turn: -0.5, view: [7.6, 5.8], look: [0, 1.4, 0], px: 170 }),
  'energy': one(energy, { elev: 0.36, turn: -0.12, view: [9.6, 5.8], look: [0, 1.45, 0], px: 200 }),
  'waste': one(waste, { elev: 0.42, turn: -0.1, view: [8.6, 4.8], look: [0, 0.6, 0], px: 180 }),
  'chickens': one(chickens, { elev: 0.3, turn: -0.08, view: [11.6, 5.4], look: [0, 0.9, 0], px: 180 }),
  'eggs': one(eggs, { elev: 0.24, turn: 0, view: [7.4, 4.8], look: [0, 1.1, 0], px: 180 }),
  'straws': one(straws, { elev: 0.8, turn: 0, view: [9, 4.2], look: [0.2, 0.1, 0.3], px: 200 }),
};
