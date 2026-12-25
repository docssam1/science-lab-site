// 중등 2-1 1단원 「물질의 특성」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as W from './parts-water.js';
import * as G from './parts-gas.js';
import * as K from './parts-s52-u01.js';
import * as A from './parts-land.js';
import * as S from './parts-s51-u03.js';
import * as M from './parts-m21-u01.js';
import { tripod } from './parts-m11-u04.js';
import { lamp } from './parts-s62-u02.js';
import { testTube, rack } from './parts-s61-u01.js';
import { sea } from './parts-m11-u03.js';
import { fish } from './parts-m11-u02.js';
import { kelp } from './parts-s42-u02.js';
const { grp, box, cyl, torus, lathe, tube, line, paint, matte, metal, mesh } = P;
const { ball, seed, drop, cloud, steam, pool, beaker, scale, ice, hotplate, bubbles } = W;
const { N, tr, flat, od, hush, hoop, vessel, rubber, flask, stopper, funnel, stand, balloon, party } = G;
const PI = Math.PI, H = PI / 2, { sin, cos, hypot, sqrt } = Math;
const one = (build, o = {}) => ({ elev: 0.26, turn: -0.22, px: 190, view: [11, 9], look: [0, 2.4, 0], ground: 0.2, ...o, build });
const front = (build, o = {}) => one(build, { elev: 0.1, turn: 0, ...o });
const sky = (p, c) => { p.parent.background = new THREE.Color(c); };
const small = (p, x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); return g; };
const slab = (p, w, d, c = 0xecdfc4, t = 0.16) => box(p, w, t, d, matte(c), 0, -t / 2, 0, 0.04);

// ── 윗접시저울
const balance = p => {
  const body = paint(0x2f6b4a), m = metal(0xc9cfd6, { roughness: 0.25 });
  box(p, 2.7, 0.45, 1.3, body, 0, 0.24, 0, 0.14); box(p, 0.9, 0.3, 0.06, matte(0xf1e3c2), 0, 0.24, 0.66, 0.02); line(p, [0, 0.3, 0.7], [0.12, 0.42, 0.7], matte(0x26241f), 0.02);
  for (const [x, c] of [[-0.85, 0xb4603a], [0.85, 0x9aa3ad]]) { cyl(p, 0.09, 0.09, 0.45, m, x, 0.68, 0); cyl(p, 0.78, 0.66, 0.1, m, x, 0.95, 0); M.lumpy(p, x, 1.33, 0, 0.38, new THREE.MeshStandardMaterial({ color: c, metalness: 0.8, roughness: 0.35, flatShading: true }), { k: x + 3 }); }
};
// ── 여는 그림: 바닷가 염전과 공방
const opener = p => {
  sky(p, 0xd5e9ee);
  sea(p, 0, -0.08, -15, 46, 9, 0x3d8db0, 0.03);
  box(p, 40, 0.3, 18, M.speckle(0xdcc598, [0xb89a6d, 0xf0e2c2, 0xa89070], { rx: 9, ry: 4, n: 7000 }), 0, -0.22, -1.5, 0.05);
  for (const [x, z, rr] of [[-9, -20, 3.4], [-4.6, -21, 2.0], [8, -20, 4.0]]) { lathe(p, [[rr, -0.3], [rr * 0.86, rr * 0.13], [rr * 0.6, rr * 0.3], [rr * 0.34, rr * 0.4], [rr * 0.15, rr * 0.45], [0.01, rr * 0.46]], M.speckle(0x6f9268, [0x52784f, 0x8aa878], { rx: 4, ry: 2 }), x, -0.1, z); for (let i = 0; i < 4; i++) M.pine(p, x - rr * 0.4 + i * rr * 0.27, rr * 0.27, z + rr * 0.45, rr * 0.28); }
  N(70, i => ball(p, -13 + i * 0.38, -0.02, -10.55 - 0.25 * seed(i), 0.3, 0.05, 0.12, matte(0xf2fbfd)));
  N(90, i => A.pebble(p, -9 + 18 * seed(i), 0.0, 2.6 + 2.2 * seed(i + 4), 0.05 + 0.08 * seed(i + 9), [0xf3e7d0, 0xb5a284, 0xd9c29a, 0x97897a][i % 4]));
  M.rock(p, -5.2, 0.1, 3.0, 0.42, 0x8d857a); M.rock(p, -4.6, 0.05, 3.4, 0.24, 0x9b9184); M.rock(p, 4.6, 0.08, 3.1, 0.34, 0x8d857a);
  box(p, 40, 0.18, 0.55, matte(0x9b8a6e), 0, -0.02, -10.4, 0.05);
  const pan = (x, z, w, d) => { box(p, w, 0.12, d, matte(0x8f7a5c), x, -0.04, z, 0.02); const q = mesh(p, new THREE.PlaneGeometry(w - 0.2, d - 0.2), new THREE.MeshPhysicalMaterial({ color: 0xa9d6e0, roughness: 0.05, metalness: 0.2, clearcoat: 1 }), x, 0.028, z); q.rotation.x = -H; for (const [u, v] of [[[x - w / 2, z - d / 2], [x + w / 2, z - d / 2]], [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2]], [[x - w / 2, z - d / 2], [x - w / 2, z + d / 2]], [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2]]]) line(p, [u[0], 0.07, u[1]], [v[0], 0.07, v[1]], matte(0xb89a6d), 0.1); };
  for (const x of [-10.2, -5.1, 0, 5.1, 10.2]) { pan(x, -8.2, 4.7, 3.0); pan(x, -4.7, 4.7, 3.0); }
  for (const [x, z, r] of [[-10.8, -8.0, 0.6], [-6.2, -4.6, 0.8], [-4.0, -8.3, 0.66], [-1.2, -4.9, 0.72], [1.1, -4.3, 0.9], [2.4, -8.0, 0.6], [5.8, -4.9, 0.78], [9.4, -8.4, 0.7], [-10.4, -4.4, 0.62], [3.6, -4.6, 0.55]]) M.saltPile(p, x, 0.02, z, r, r * 0.95, 240, 0.06);
  const hut = grp(p, -3.4, 0, -10.6); box(hut, 3.4, 2.2, 2.0, matte(0xb58552), 0, 1.1, 0, 0.04); for (let i = 0; i < 9; i++) box(hut, 0.045, 2.15, 0.03, matte(0x8a5f38), -1.55 + i * 0.39, 1.1, 1.02, 0.005); box(hut, 0.75, 1.45, 0.06, matte(0x5c3f27), 0.6, 0.73, 1.04, 0.02); for (const s of [-1, 1]) { const rf = grp(hut, s * 0.86, 2.62, 0); rf.rotation.z = -s * 0.44; box(rf, 2.05, 0.1, 2.5, matte(0x5e4f3e), 0, 0, 0, 0.02); for (let j = 0; j < 6; j++) for (let k = 0; k < 9; k++) box(rf, 0.36, 0.05, 0.27, matte([0x7a6a55, 0x86745c, 0x6e604c][(j + k) % 3]), s * (0.85 - j * 0.33), 0.07 + j * 0.008, -1.1 + k * 0.275, 0.012); } line(hut, [0, 3.08, -1.3], [0, 3.08, 1.3], matte(0x5e4f3e), 0.1); cyl(hut, 0.05, 0.05, 0.05, metal(), 0.85, 0.75, 1.09);
  M.rock(p, 8.6, 0.35, -10.6, 1.4, 0x8d8a80); M.rock(p, 7.0, 0.15, -10.3, 0.75, 0x9b968b); A.reeds(p, -5.0, 0, -2.0, 2.4); A.reeds(p, 5.0, 0, -2.4, 2.2);
  const t = grp(p, -0.1, 0, -0.5), wood = matte(0xb9854f, { roughness: 0.6 });
  box(t, 8.4, 0.28, 2.8, wood, 0, 1.3, 0, 0.07); for (const x of [-3.85, 3.85]) for (const z of [-1.05, 1.05]) box(t, 0.3, 1.2, 0.3, matte(0x8a5f38), x, 0.6, z, 0.05); box(t, 7.7, 0.22, 0.12, matte(0x8a5f38), 0, 0.55, 1.05, 0.03);
  for (let i = 0; i < 5; i++) tube(t, N(20, k => [-4.1 + k * 0.43, 1.445, -1.1 + i * 0.55 + 0.035 * sin(k + i * 2)]), 0.008, matte(0x8a5f38));
  const top = 1.45, still = small(t, -2.55, top, 0, 0.68);
  const hp = hotplate(still); const f = M.distFlask(still, -0.55, hp, 0, { R: 0.95, level: 1.05, color: 0x57b4e0 }); M.holder(still, -2.2, -0.4, -0.55, f.top - 0.9, 0, { r: 0.3, h: f.top });
  M.glassThermo(still, -0.55, f.ay - 0.15, 0, { len: 2.3, val: 0.62 });
  M.condenser(still, f.armEnd, [3.05, 2.0, 0], { R: 0.32 }); flask(still, 3.45, 0, 0, { level: 0.55 }); tube(still, [[3.0, 2.03, 0], [3.35, 1.85, 0], [3.45, 1.4, 0]], 0.09, tr(0xbfdfee, 0.65));
  const tw = small(t, 0.95, top, 0.25, 0.92);
  M.layer(tw, 0.56, 0.08, 0.72, 0xc9800e, 0.95, 0xf0bb45); M.layer(tw, 0.56, 0.72, 1.36, 0x2f8fd0, 0.82, 0x9fd6ee); M.layer(tw, 0.56, 1.36, 2.0, 0xf2cf3a, 0.85, 0xfbe58a); M.layer(tw, 0.56, 2.0, 2.62, 0xe0506e, 0.66, 0xf3a5b4);
  vessel(tw, [[0, 0.04], [0.6, 0.04], [0.62, 0.14], [0.62, 3.0], [0.68, 3.08]], { o: 0.14 });
  balance(small(t, 2.95, top, 0.1, 0.72)); M.lumpy(t, 1.95, top + 0.22, 0.95, 0.24, new THREE.MeshStandardMaterial({ color: 0x8a929b, metalness: 0.8, roughness: 0.45, flatShading: true }), { k: 7 }); M.lumpy(t, 3.3, top + 0.22, 1.0, 0.22, new THREE.MeshStandardMaterial({ color: 0xa8432c, metalness: 0.75, roughness: 0.4, flatShading: true }), { k: 2 }); M.lumpy(t, 2.55, top + 0.2, 1.05, 0.2, new THREE.MeshStandardMaterial({ color: 0xd5dae0, metalness: 0.85, roughness: 0.28, flatShading: true }), { k: 5 });
  M.slug(t, -3.95, top, 0.85, 0x9aa3ad, { r: 0.24, h: 0.6 }); M.slug(t, 4.0, top, 0.9, 0x767e88, { r: 0.22, h: 0.52 });
  M.saltPile(t, -0.5, top, 0.85, 0.42, 0.32, 140, 0.045);
  t.scale.setScalar(0.94);
  const so = small(p, -3.0, 0, 5.3, 0.6); sojutOut(so);
  const tk = small(p, 2.7, 0, 4.6, 0.82); box(tk, 3.2, 0.16, 2.0, matte(0x2b313a), 0, 0.08, 0, 0.03); od(box(tk, 3.0, 1.75, 1.8, tr(0x6fc3ea, 0.34), 0, 1.04, 0, 0.02), 1);
  for (const x of [-1.52, 1.52]) for (const z of [-0.92, 0.92]) od(line(tk, [x, 0.1, z], [x, 2.3, z], tr(0x6c9fb8, 0.95), 0.035), 9); for (const z of [-0.92, 0.92]) od(line(tk, [-1.52, 2.3, z], [1.52, 2.3, z], tr(0x6c9fb8, 0.95), 0.045), 9); for (const x of [-1.52, 1.52]) od(line(tk, [x, 2.3, -0.92], [x, 2.3, 0.92], tr(0x6c9fb8, 0.95), 0.045), 9);
  const wd = box(tk, 0.95, 0.46, 0.7, matte(0xc7955c), -0.55, 1.9, 0.2, 0.06); wd.rotation.z = 0.06; M.rock(tk, 0.75, 0.42, 0.3, 0.36, 0x6f6a62); const nl = grp(tk, -0.3, 0.27, 0.6); nl.rotation.z = H - 0.12; cyl(nl, 0.07, 0.07, 0.9, metal(0x7d868f), 0, 0, 0); cyl(nl, 0.18, 0.18, 0.09, metal(0x7d868f), 0, 0.48, 0);
  const cart = small(p, 2.8, 0, -5.6, 0.95); box(cart, 2.2, 0.9, 1.3, paint(0x2f6b4a), 0, 0.95, 0, 0.14); box(cart, 2.3, 0.12, 1.4, matte(0xf1e3c2), 0, 1.45, 0, 0.04); for (const x of [-0.75, 0.75]) M.wheel(cart, x, 0.45, 0.74, 0.45, 0.2);
  [[-0.8, 3.9, 0xe4572e], [0.15, 4.45, 0xf3bd3a], [0.95, 3.75, 0x2f9e6e], [-0.15, 3.3, 0xd85a8a]].forEach(([x, y, c], i) => { M.balloon(cart, x, y, 0.2 * i, 0.56, c); line(cart, [x, y - 0.72, 0.2 * i], [0.1, 1.5, 0], matte(0x6b5a38), 0.014); });
  line(cart, [1.1, 1.0, 0], [2.0, 1.45, 0], metal(), 0.045); line(cart, [2.0, 1.45, -0.3], [2.0, 1.45, 0.3], matte(0x3a2b22), 0.07); for (let i = 0; i < 6; i++) box(cart, 0.03, 0.7, 0.03, matte(0xf1e3c2), -0.85 + i * 0.34, 0.95, 0.66, 0.006);
  return { salt: [1.1, 0.7, -4.3], pan: [-5.1, 0.1, -4.7], sea: [4, 0, -13], sojut: [-3.0, 3.0, 5.8], still: [-2.9, 3.4, 0.6], tower: [0.95, 3.0, 1.1], scale: [2.9, 2.3, 1.2], metal: [3.3, 2.5, 0.8], tank: [2.7, 1.0, 5.4], wood: [2.3, 1.65, 4.8], sink: [3.3, 0.4, 4.9], balloon: [2.8, 4.2, -5.6] };
};

// ── 순물질과 혼합물
const ring = p => {
  const g = grp(p, 0, 0, 0); lathe(g, [[0, 0], [1.6, 0], [1.66, 0.06], [1.6, 0.12], [0, 0.12]], matte(0x2f4a3e), 0, 0, 0);
  const t = mesh(g, new THREE.LatheGeometry([[0.8, -0.2], [0.86, -0.25], [0.96, -0.24], [1.04, -0.18], [1.09, -0.08], [1.1, 0], [1.09, 0.08], [1.04, 0.18], [0.96, 0.24], [0.86, 0.25], [0.8, 0.2], [0.785, 0.1], [0.78, 0], [0.785, -0.1], [0.8, -0.2]].map(q => new THREE.Vector2(...q)), 160), metal(0xf0bc3c, { roughness: 0.14, side: THREE.DoubleSide }), 0, 1.22, 0); t.rotation.order = 'YXZ'; t.rotation.y = 0.55; t.rotation.x = H;
  return { ring: [0.6, 1.9, 0.3] };
};
const salt = p => {
  S.paperSheet(p, 0, 0.012, 0, 3.0); M.saltPile(p, 0.1, 0.03, 0, 1.0, 0.72, 620, 0.055);
  S.spoon(p, -1.95, 0.06, 0.75, { rot: [0, 0.35, 0], len: 1.5, load: 0xfbfbf8, s: 0.9 });
  return { salt: [0.1, 0.65, 0.3] };
};
const water = p => { const b = beaker(p, 0, 0, 0, { r: 0.95, h: 2.4 }); pool(b, 0.89, 0.07, 1.7, { color: 0x6fc3ea, top: 0xbfe6f6, opacity: 0.55 }); return { water: [0, 0.9, 0.95], level: [0.95, 1.7, 0] }; };
const air = p => {
  const g = grp(p, 0, 0, 0), k = paint(0xd9dde0, { roughness: 0.3 });
  lathe(g, [[0, 0], [0.82, 0], [0.9, 0.1], [0.9, 3.2], [0.76, 3.68], [0.34, 3.95], [0.24, 4.0], [0.24, 4.18], [0, 4.18]], k);
  for (const y of [0.35, 3.05]) hoop(g, 0, y, 0, 0.9, 0.025, metal());
  const l = mesh(g, new THREE.CylinderGeometry(0.91, 0.91, 0.95, 48, 1, true, -0.95, 1.9), matte(0x2f6b4a), 0, 2.05, 0); l.userData.k = 1;
  const m = metal(0xb7c0c8); box(g, 0.42, 0.42, 0.42, m, 0, 4.35, 0, 0.06); cyl(g, 0.3, 0.3, 0.15, paint(0x26241f), 0, 4.66, 0); const d = cyl(g, 0.36, 0.36, 0.16, m, 0.5, 4.36, 0.14); d.rotation.x = H; cyl(g, 0.29, 0.29, 0.03, matte(0xffffff), 0.5, 4.36, 0.23).rotation.x = H; line(g, [0.5, 4.36, 0.26], [0.66, 4.48, 0.26], matte(0xc4352c), 0.015);
  return { tank: [0, 1.4, 0.9], gauge: [0.5, 4.36, 0.25] };
};
const milk = p => {
  const b = grp(p, 0, 0, 0); cyl(b, 0.83, 0.69, 1.9, matte(0xfffdf6, { emissive: 0xfff8ea, emissiveIntensity: 0.22 }), 0, 1.02, 0);
  vessel(b, [[0, 0.02], [0.7, 0.02], [0.82, 0.1], [0.9, 2.6]], { o: 0.18 });
  const c = grp(p, 2.15, 0, -0.35); box(c, 1.15, 2.2, 1.15, matte(0xf7f5ee), 0, 1.1, 0, 0.06); for (const s of [-1, 1]) { const r = box(c, 1.14, 0.06, 0.78, matte(0x2f6b4a), 0, 2.52, s * 0.3, 0.01); r.rotation.x = s * 0.72; } box(c, 1.14, 0.3, 0.08, matte(0x2f6b4a), 0, 2.9, 0, 0.02); box(c, 1.16, 0.7, 1.16, matte(0x6fae8f), 0, 0.65, 0, 0.06);
  return { milk: [0, 1.0, 0.9] };
};
const seawater = p => {
  const b = grp(p, 0, 0, 0); pool(b, 1.04, 0.09, 2.2, { color: 0x2f8ab8, top: 0x8ac9de, opacity: 0.62 });
  S.heap(b, 0, 0.08, 0, { r: 0.8, h: 0.16, color: 0xd9bd8a, grain: 0.05, n: 110 });
  N(30, i => ball(b, (seed(i) - 0.5) * 1.4, 0.4 + seed(i + 5) * 1.6, (seed(i + 9) - 0.5) * 1.1, 0.02, 0.02, 0.02, matte(0xbfae8a)));
  vessel(b, [[0, 0.04], [1.0, 0.04], [1.12, 0.14], [1.12, 2.45], [0.8, 2.8], [0.8, 3.05]], { o: 0.18 }); cyl(b, 0.86, 0.86, 0.32, matte(0xc19a66), 0, 3.14, 0);
  return { seawater: [0, 1.3, 1.1], sand: [0.4, 0.2, 0.9] };
};
const granite = p => {
  lathe(p, [[0, 0], [2.0, 0], [2.06, 0.08], [2.0, 0.16], [0, 0.16]], matte(0x8a6a4a), 0, 0, 0);
  const m = M.lumpy(p, 0, 1.12, 0, 1.2, M.granite(), { k: 2.2, sq: [1.3, 0.85, 1], amp: 0.2 }); m.rotation.y = 0.4;
  return { rock: [0, 1.3, 1.1], grain: [-0.6, 1.5, 1.0] };
};
const juice = p => {
  const b = grp(p, 0, 0, 0); pool(b, 0.8, 0.07, 2.1, { color: 0xf28c1a, top: 0xfbb24a, opacity: 0.9 });
  N(46, i => { const a = i * 2.4, k = 0.74 * sqrt(seed(i + 2)); ball(b, k * cos(a), 0.2 + seed(i) * 1.8, k * sin(a), 0.03, 0.05, 0.03, matte(0xfdd06a)); });
  vessel(b, [[0, 0.02], [0.7, 0.02], [0.82, 0.1], [0.92, 2.75]], { o: 0.16 });
  line(b, [0.2, 0.3, 0.1], [0.82, 3.55, 0.1], paint(0x2f6b4a), 0.065);
  M.orange(p, 1.95, 0.7, 0.2, 0.74); M.orange(p, 3.0, 0.48, -0.7, 0.5);
  return { juice: [0, 1.1, 0.9], orange: [1.95, 0.8, 0.9] };
};

// ── 가열 곡선: 같은 장치 둘
const boilKit = (p, x) => {
  const g = grp(p, x, 0, 0); const top = hotplate(g);
  flask(g, 0, top, 0, { level: 1.15 });
  N(8, i => { const m = mesh(g, new THREE.DodecahedronGeometry(0.075, 0), matte(0xfffaf0, { flatShading: true }), (seed(i) - 0.5) * 1.3, top + 0.14, 0.35 + (seed(i + 4) - 0.5) * 0.5); m.rotation.set(i, i, 0); });
  M.bubblesIn(g, 0, top + 0.2, top + 1.05, 0, 0.8, 34, 0.075);
  stopper(g, 0, top + 3.0, 0);
  const t = M.glassThermo(g, 0.08, top + 0.62, 0.05, { len: 3.9, val: 0.66 });
  od(tube(g, [[-0.16, top + 2.8, 0], [-0.18, top + 3.5, 0], [-0.45, top + 3.85, 0], [-0.95, top + 3.75, 0]], 0.08, tr(0xbfdfee, 0.65), { n: 40 }), 11);
  M.holder(g, 1.95, -0.6, 0, top + 2.45, 0, { r: 0.45, h: 6.0 });
  return { top, t };
};
const boilAt = (x, top, t) => ({ thermo: [t.top[0], t.top[1], 0], flask: [x - 1.0, top + 0.6, 0.6], liquid: [x + 0.5, top + 0.6, 0.9], stone: [x - 0.2, top + 0.14, 0.7], heat: [x - 1.4, 0.3, 1.4], bulb: [x + 0.08, top + 0.68, 0.1] });
const boil = p => { const r = boilKit(p, 0); return boilAt(0, r.top, r.t); };
const boilPair = p => { const out = {}; for (const [x, s] of [[-3.3, 'A'], [3.3, 'B']]) { const r = boilKit(p, x); for (const [k, v] of Object.entries(boilAt(x, r.top, r.t))) out[k + s] = v; } return out; };
// ── 냉각 곡선: 얼음과 소금을 넣은 비커 속 시험관
const coolKit = (p, x) => {
  const g = grp(p, x, 0, 0); const b = beaker(g, 0, 0, 0, { r: 1.3, h: 2.5, marks: false });
  pool(b, 1.24, 0.07, 1.9, { color: 0x8fd0ea, top: 0xcdeefa, opacity: 0.35 });
  M.iceBits(g, 0, 0.3, 1.8, 0, 1.2, 34, 0.38);
  N(260, i => { const a = i * 2.39996, q = 1.12 * sqrt((i + 0.5) / 260), k = box(g, 0.07, 0.07, 0.07, matte(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.3 }), q * cos(a), 0.14 + 1.7 * seed(i + 2) ** 2.2, q * sin(a), 0.01); k.rotation.set(i, i * 2, 0); });
  testTube(g, 0, 0.55, 0, { level: 1.55, h: 3.0, r: 0.4, color: 0x7fc4ea, opacity: 0.85 });
  cyl(g, 0.44, 0.4, 0.34, matte(G.G.stopper), 0, 3.66, 0);
  const t = M.glassThermo(g, 0.02, 1.0, 0.02, { len: 3.9, val: 0.3 });
  M.holder(g, 2.3, -0.6, 0, 3.15, 0, { r: 0.42, h: 5.4 });
  return { t };
};
const coolAt = (x, t) => ({ thermo: [t.top[0], t.top[1], 0], tube: [x + 0.4, 2.8, 0.2], liquid: [x, 1.45, 0.5], ice: [x - 0.8, 1.2, 1.0], beaker: [x - 1.3, 0.4, 0.4] });
const cool = p => { const r = coolKit(p, 0); return coolAt(0, r.t); };
const coolPair = p => { const out = {}; for (const [x, s] of [[-3.0, 'A'], [3.0, 'B']]) { const r = coolKit(p, x); for (const [k, v] of Object.entries(coolAt(x, r.t))) out[k + s] = v; } return out; };
// ── 녹는점: 물중탕 속 시험관
const melt = p => {
  const top = hotplate(p); const b = beaker(p, 0, top, 0, { r: 1.35, h: 2.7, marks: true }); pool(b, 1.29, 0.07, 2.1, { color: 0x8fd0ea, top: 0xcdeefa, opacity: 0.34 });
  testTube(p, -0.15, top + 0.5, 0, { level: 0.3, h: 3.1, r: 0.4, color: null });
  S.heap(p, -0.15, top + 0.62, 0, { r: 0.3, h: 0.3, color: 0xfbfaf2, grain: 0.06, n: 90 });
  N(70, i => { const a = i * 2.4, k = 0.3 * sqrt(seed(i + 1)); ball(p, -0.15 + k * cos(a), top + 0.62 + seed(i + 5) * 0.75, k * sin(a), 0.085, 0.065, 0.085, matte(0xfbfaf2, { emissive: 0xfbfaf2, emissiveIntensity: 0.2 })); });
  const t = M.glassThermo(p, -0.02, top + 0.62, 0.12, { len: 4.0, val: 0.42 });
  M.holder(p, 2.3, -0.7, -0.15, top + 3.0, 0, { r: 0.42, h: 6.0 });
  return { thermo: [t.top[0], t.top[1], 0], tube: [-0.55, top + 3.3, 0], solid: [-0.15, top + 1.0, 0.4], water: [0.9, top + 1.2, 0.9], beaker: [1.35, top + 0.4, 0.3], heat: [-1.4, 0.3, 1.4] };
};
// ── 압력솥과 높은 산 위 냄비
const cooker = p => {
  const top = hotplate(p), st = metal(0xb9c1c9, { roughness: 0.3 }), k = paint(0x26241f);
  lathe(p, [[0, 0.02], [1.38, 0.02], [1.5, 0.14], [1.52, 1.55], [1.58, 1.62]], st, 0, top, 0);
  lathe(p, [[1.62, 1.6], [1.64, 1.76], [1.45, 1.92], [0.9, 2.16], [0.35, 2.28], [0, 2.3]], metal(0xc8cfd6, { roughness: 0.22 }), 0, top, 0);
  for (const s of [-1, 1]) { box(p, 1.25, 0.22, 0.52, k, s * 2.05, top + 1.72, 0, 0.1); box(p, 1.15, 0.18, 0.46, k, s * 2.0, top + 1.46, 0, 0.08); }
  cyl(p, 0.16, 0.2, 0.3, st, 0, top + 2.42, 0); cyl(p, 0.27, 0.24, 0.42, k, 0, top + 2.76, 0); cyl(p, 0.14, 0.17, 0.12, paint(0xc4352c), -0.75, top + 2.22, 0.2); cyl(p, 0.1, 0.1, 0.14, st, 0.72, top + 2.2, 0.3);
  steam(p, 0.28, top + 3.0, 0.1, 12, 0.9, 0x9fb0ba);
  return { valve: [0, top + 2.8, 0.25], lid: [-0.8, top + 2.05, 1.0], handle: [2.3, top + 1.75, 0.2], steam: [0.6, top + 3.8, 0.1], pot: [0, top + 0.8, 1.5] };
};
const mountain = p => {
  sky(p, 0xc4dded);
  const ridge = (z, base, color, list, snow) => { const sh = new THREE.Shape(); sh.moveTo(-16, -6); for (let i = 0; i <= 160; i++) { const x = -16 + i * 0.2; let y = base; for (const [c, r, m] of list) y = Math.max(y, base + m * Math.max(0, 1 - Math.abs(x - c) / r)); sh.lineTo(x, y + 0.16 * sin(x * 2.9 + z) + 0.09 * sin(x * 7.3)); } sh.lineTo(16, -6); hush(mesh(p, new THREE.ShapeGeometry(sh), flat(color), 0, 0, z)); if (snow) for (const [c, r, m] of list) { const k = 0.34, q = new THREE.Shape(); q.moveTo(c - r * k, base + m * (1 - k)); q.lineTo(c, base + m + 0.05); q.lineTo(c + r * k, base + m * (1 - k)); for (let i = 5; i >= 1; i--) q.lineTo(c - r * k + i * r * k / 3, base + m * (1 - k) + (i % 2 ? 0.22 : -0.12)); hush(mesh(p, new THREE.ShapeGeometry(q), flat(0xf6f9fb), 0, 0, z + 0.05)); } };
  ridge(-9, -0.6, 0x9fb6c8, [[-7, 5, 3.6], [2.5, 4.5, 3.0], [8, 5, 4.2]], true);
  ridge(-7, -1.2, 0x829aa6, [[-3.5, 5, 2.6], [6, 4, 2.4]], false);
  for (const [x, y, s] of [[-6, -0.9, 3.2], [-3, -1.2, 3.6], [0.5, -1.0, 3.4], [4, -1.3, 3.8], [7, -0.9, 3.0]]) for (let i = 0; i < 6; i++) cloud(p, x + i * 0.5 - 0.6, y + 0.1 * sin(i * 2), -5.6 + i * 0.05, s * 0.8, 0.5, 0xffffff).scale.y = 0.34;
  const h = (x, z) => -3.4 + 3.4 * Math.min(1, Math.max(0, 1.5 - hypot(x * 0.34, z * 0.55))) + 0.55 * A.fbm(x * 1.6, z * 1.6) - 0.28 + (hypot(x, z - 0.3) > 1.5 ? 0.22 * A.fbm(x * 5, z * 5) - 0.11 : 0);
  for (const [x, y, z, q] of [[-4.6, -1.9, 0.6, 1.3], [-3.6, -1.3, -0.4, 1.0], [4.2, -1.7, 0.2, 1.4], [3.2, -1.1, -1.0, 1.0]]) M.pine(p, x, y, z, q, true);
  A.land(p, { w: 13, d: 7, n: 200, h, base: -3.6, color: (x, z, y, sl) => y > -0.9 && A.fbm(x * 2.2, z * 2.2) > 0.05 ? new THREE.Color(0xf4f7fa) : new THREE.Color(sl > 0.7 ? 0x6f665c : 0x93897a).offsetHSL(0, 0, 0.18 * A.fbm(x * 7, z * 7) - 0.09) });
  N(46, i => { const x = (seed(i) - 0.5) * 7, z = -0.4 + seed(i + 7) * 2.6; if (hypot(x, z - 0.3) > 1.7) M.rock(p, x, h(x, z), z, 0.12 + 0.3 * seed(i + 3) ** 2, [0x6f6a62, 0x847c70, 0x5f5a53][i % 3], { k: i }); });
  const c = grp(p, 0, 0.02, 0.3);
  N(9, i => { const a = i * 2 * PI / 9; M.rock(c, 1.25 * cos(a), 0.12, 0.85 * sin(a), 0.28, 0x6f6a62); });
  N(3, i => { const l = cyl(c, 0.11, 0.11, 1.7, matte(0x7b5535), 0, 0.17, 0); l.rotation.set(0, i * PI / 3, H); });
  N(6, i => M.flame(c, -0.55 + i * 0.22, 0.14, 0.75 + 0.1 * sin(i * 2), 0.62 + 0.2 * (i % 2), 0.18));
  for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + 0.55; M.rock(c, 0.78 * sin(a), 0.2, 0.6 * cos(a), 0.3, 0x5f5a52); M.rock(c, 0.74 * sin(a), 0.5, 0.56 * cos(a), 0.24, 0x716b62); }
  const k = metal(0x59626b, { roughness: 0.38 });
  lathe(c, [[0, 0], [0.92, 0], [1.02, 0.12], [1.05, 1.05], [1.12, 1.1], [1.04, 1.12]], k, 0, 0.68, 0);
  for (const s of [-1, 1]) torus(c, 0.2, 0.055, k, s * 1.14, 1.55, 0).rotation.x = H;
  const w = mesh(c, new THREE.CircleGeometry(1.01, 64), matte(0x8fd0ea), 0, 1.7, 0); w.rotation.x = -H;
  N(34, i => { const a = i * 2.4, r = 0.88 * sqrt((i + 0.5) / 34), q = 0.07 + 0.08 * seed(i + 2); ball(c, r * cos(a), 1.72, r * sin(a), q, q * 0.75, q, paint(0xeaf7fd, { roughness: 0.1 })); });
  steam(c, -0.1, 2.0, -0.1, 14, 1.0, 0xffffff);
  const flag = grp(p, -2.3, -0.2, -0.3); cyl(flag, 0.045, 0.045, 2.4, matte(0x7b5535), 0, 1.2, 0); box(flag, 0.95, 0.55, 0.04, matte(0xc4443a), 0.5, 2.1, 0, 0.01);
  M.rock(p, 2.6, -0.1, 0.4, 0.75, 0x80786c); M.rock(p, 3.4, -0.6, 1.2, 0.5, 0x8d8578); M.rock(p, -3.0, -0.7, 1.3, 0.6, 0x80786c);
  return { pot: [-0.9, 1.3, 1.3], bubble: [0, 1.75, 0.9], steam: [0, 3.2, 0.3], peak: [-7, 3.0, -9], fire: [0.6, 0.45, 1.1], cloud: [4, -1, -5.6] };
};
// ── 제설제 뿌린 길
const road = p => {
  sky(p, 0xdbe6ee);
  box(p, 26, 0.3, 14, M.speckle(0xf3f8fb, [0xdbe7f0, 0xffffff, 0xcddbe6], { rx: 6, ry: 3 }), 0, -0.2, 0, 0.05);
  box(p, 26, 0.3, 5.2, M.speckle(0x575b60, [0x3d4045, 0x7a7f86, 0x9aa0a6], { rx: 8, ry: 2, n: 7000, r: 1.8 }), 0, -0.14, 0.9, 0.02);
  for (const [x, z, rr, c] of [[-7, -9, 5, 0xd7e4ee], [1, -10, 6, 0xc9d9e6], [9, -9, 5, 0xd2e0eb]]) lathe(p, [[rr, 0], [rr * 0.82, rr * 0.14], [rr * 0.55, rr * 0.27], [rr * 0.3, rr * 0.35], [0.01, rr * 0.38]], matte(c), x, -0.1, z);
  A.house(p, -2.6, 0, -4.6, 1.5, { turn: 0.3, roof: 0x8a4a3a }); A.house(p, 7.6, 0, -4.4, 1.3, { turn: -0.3, roof: 0x4a6a8a });
  for (let i = -12; i <= 12; i++) { box(p, 0.09, 0.6, 0.09, matte(0x8a5f38), i * 0.62, 0.25, -2.55, 0.02); } for (const y of [0.22, 0.45]) box(p, 15.5, 0.07, 0.05, matte(0x9a6a40), 0, y, -2.55, 0.01);
  for (let i = -6; i <= 6; i++) box(p, 1.1, 0.02, 0.14, matte(0xf3bd3a), i * 2.1, 0.02, 0.9, 0.004);
  M.drift(p, -13, 13, -1.95, 1.2, 0.34, 0xf8fbfe, 1); M.drift(p, -13, 13, 3.95, 1.4, 0.4, 0xf8fbfe, 4);
  N(26, i => M.patch(p, 1.4 + seed(i + 2) * 9, 0.02 + i * 0.0006, -1.0 + seed(i + 8) * 3.9, 0.25 + 0.45 * seed(i), 0.1 + 0.16 * seed(i + 1), matte(0xc4d5e2, { roughness: 0.25 }), i));
  const t = grp(p, -1.9, 0, 0.3), body = paint(0xe8892c, { roughness: 0.3, clearcoat: 0.8 }), dk = paint(0x2b313a), glassM = matte(0x8fbdd4, { roughness: 0.08, metalness: 0.3 });
  M.slabShape(t, [[-3.05, 0.9], [-1.05, 0.9], [-1.05, 2.4], [-1.05, 2.55, -1.3, 2.55], [-2.35, 2.55], [-2.55, 2.55, -2.65, 2.35], [-2.95, 1.75], [-3.1, 1.65, -3.1, 1.45]], 1.9, body, { bevel: 0.12 });
  for (const z of [0.955, -0.955]) { M.slabShape(t, [[-2.78, 1.72], [-2.05, 1.72], [-2.05, 2.37], [-2.42, 2.37]], 0.06, glassM, { z, bevel: 0.02 }); M.slabShape(t, [[-1.9, 1.72], [-1.3, 1.72], [-1.3, 2.37], [-1.9, 2.37]], 0.06, glassM, { z, bevel: 0.02 }); box(t, 0.02, 1.3, 0.02, dk, -1.97, 1.7, z * 1.02); box(t, 0.28, 0.06, 0.06, metal(), -2.25, 1.55, z * 1.04, 0.02); box(t, 0.1, 0.34, 0.16, dk, -2.9, 1.95, z * 1.2, 0.03); line(t, [-2.9, 1.95, z * 1.2], [-2.75, 1.8, z], dk, 0.025); box(t, 0.8, 0.12, 0.26, dk, -1.7, 0.78, z * 1.02, 0.03); }
  const ws = box(t, 0.05, 0.68, 1.6, glassM, -2.83, 2.08, 0, 0.01); ws.rotation.z = -0.46;
  box(t, 0.14, 0.34, 1.96, metal(0x9aa3ad), -3.08, 0.98, 0, 0.05); for (const z of [-0.65, 0.65]) { const h = cyl(t, 0.15, 0.15, 0.08, matte(0xfff6c8, { emissive: 0xffe9a0, emissiveIntensity: 0.6 }), -3.13, 1.3, z); h.rotation.z = H; }
  for (let i = 0; i < 4; i++) box(t, 0.04, 0.05, 0.8, dk, -3.12, 1.22 + i * 0.1, 0, 0.01);
  box(t, 4.4, 0.28, 1.2, dk, -0.55, 0.72, 0, 0.06); for (const z of [-0.62, 0.62]) line(t, [-0.9, 0.86, z], [1.5, 0.86, z], metal(0x6f7880), 0.07);
  lathe(t, [[0.25, 0], [1.05, 0.9], [1.1, 1.25], [1.0, 1.25], [0.95, 0.94], [0.18, 0.06]], paint(0xd9732e, { side: THREE.DoubleSide }), 0.35, 0.92, 0, 4).rotation.y = PI / 4;
  for (const z of [-0.76, 0.76]) { line(t, [-0.3, 0.9, z * 0.8], [-0.42, 2.14, z], dk, 0.05); line(t, [1.0, 0.9, z * 0.8], [1.12, 2.14, z], dk, 0.05); line(t, [-0.42, 2.16, z], [1.12, 2.16, z], dk, 0.06); for (let i = 0; i < 5; i++) ball(t, -0.34 + i * 0.35, 2.17, z * 1.02, 0.035, 0.035, 0.035, metal()); }
  S.heap(t, 0.35, 1.9, 0, { r: 0.68, h: 0.45, color: 0xf6f8f4, grain: 0.075, n: 160 });
  cyl(t, 0.16, 0.16, 0.3, dk, 1.45, 0.76, 0); cyl(t, 0.42, 0.42, 0.07, metal(), 1.55, 0.56, 0); tube(t, [[0.5, 0.95, 0], [1.1, 0.9, 0], [1.45, 0.85, 0]], 0.1, dk);
  for (const x of [-2.25, 0.3]) for (const s of [-1, 1]) { M.wheel(t, x, 0.56, s * 0.86, 0.56, 0.4); mesh(t, new THREE.TorusGeometry(0.66, 0.07, 10, 40, PI), dk, x, 0.56, s * 0.98).scale.z = 2.2; }
  box(t, 0.3, 0.12, 0.7, dk, -1.7, 2.62, 0, 0.04); for (const z of [-0.2, 0.2]) box(t, 0.24, 0.18, 0.24, matte(0xffb21f, { emissive: 0xff9500, emissiveIntensity: 0.5 }), -1.7, 2.76, z, 0.08);
  N(420, i => { const f = seed(i + 1), a = (seed(i + 5) - 0.5) * 2.2, d = 0.35 + 3.0 * f; ball(t, 1.55 + d * cos(a * 0.8), Math.max(0.05, 0.56 * (1 - f * f) + 0.25 * sin(f * PI)) , d * sin(a) * 0.85, 0.05, 0.05, 0.05, matte(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.55 })); });
  M.pine(p, -7.0, 0, -3.4, 2.1, true); M.pine(p, -5.5, 0, -4.4, 1.6, true); M.pine(p, 3.4, 0, -3.9, 2.2, true); M.pine(p, 5.0, 0, -3.1, 1.5, true); M.pine(p, 1.2, 0, -4.8, 1.3, true);
  return { salt: [0.6, 0.8, 1.0], truck: [-3.6, 2.4, 1.2], hopper: [-1.55, 2.4, 0.9], ice: [4.2, 0.05, 1.8], snow: [5.0, 0.3, -2.0] };
};
// ── 부동액 넣기
const antifreeze = p => {
  const g = grp(p, -0.5, 0, 0), dk = matte(0x2e3338), body = paint(0x2f7d8f, { roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.06 }), glassM = matte(0x9cc4d8, { roughness: 0.06, metalness: 0.35 }), chrome = metal(0xc9cfd6, { roughness: 0.18 });
  const side = [[-4.3, 0.72], [-3.55, 0.72], [-3.45, 1.55, -2.65, 1.55], [-1.85, 1.55, -1.75, 0.72], [0.55, 0.72], [0.65, 1.55, 1.45, 1.55], [2.25, 1.55, 2.35, 0.72], [3.1, 0.72], [3.45, 0.75, 3.42, 1.15], [3.4, 1.55, 3.0, 1.66], [0.15, 1.92], [0.05, 2.0], [-4.1, 2.02], [-4.45, 1.9, -4.42, 1.3]];
  for (const z of [1.55, -1.55]) M.slabShape(g, side, 0.42, body, { z, bevel: 0.16 });
  M.slabShape(g, [[-4.3, 0.75], [-3.55, 0.75], [-3.45, 1.55, -2.65, 1.55], [-1.85, 1.55, -1.75, 0.75], [0.3, 0.75], [0.3, 1.95], [-4.2, 1.95]], 2.8, body, { bevel: 0.05 });
  M.slabShape(g, [[-3.55, 1.95], [0.3, 1.95], [-0.75, 3.15], [-1.0, 3.35, -1.4, 3.35], [-2.6, 3.35], [-3.0, 3.35, -3.15, 3.0]], 3.0, body, { bevel: 0.14 });
  for (const z of [1.5, -1.5]) { M.slabShape(g, [[-3.15, 2.1], [-2.05, 2.1], [-2.05, 3.1], [-2.75, 3.1]], 0.05, glassM, { z, bevel: 0.012 }); M.slabShape(g, [[-1.88, 2.1], [-0.2, 2.1], [-0.98, 3.0], [-1.1, 3.1, -1.3, 3.1], [-1.88, 3.1]], 0.05, glassM, { z, bevel: 0.012 }); line(g, [-1.97, 0.85, z * 1.19], [-1.97, 2.05, z * 1.19], dk, 0.012); box(g, 0.34, 0.08, 0.06, chrome, -2.5, 1.85, z * 1.19, 0.02); box(g, 0.26, 0.3, 0.42, body, -0.15, 2.14, z * 1.2, 0.1); }
  box(g, 3.4, 0.12, 2.75, dk, 1.6, 0.9, 0, 0.03); box(g, 0.22, 0.95, 2.75, body, 3.22, 1.15, 0, 0.09);
  for (const z of [-0.95, 0.95]) { const h = lathe(g, [[0.001, 0], [0.27, 0.01], [0.3, 0.07], [0.22, 0.13], [0.001, 0.15]], matte(0xfff8d8, { emissive: 0xfff0b0, emissiveIntensity: 0.35, roughness: 0.1 }), 3.33, 1.3, z); h.rotation.z = -H; torus(g, 0.3, 0.035, chrome, 3.36, 1.3, z).rotation.y = H; }
  for (let i = 0; i < 5; i++) box(g, 0.06, 0.05, 0.85, chrome, 3.35, 1.02 + i * 0.11, 0, 0.015); box(g, 0.3, 0.24, 3.0, metal(0x8c949c), 3.28, 0.72, 0, 0.08); box(g, 0.05, 0.2, 0.7, matte(0xf4f4ee), 3.45, 0.72, 0, 0.01);
  const hood = M.slabShape(grp(g, 0.25, 2.0, 0), [[0, -0.05], [0.3, 2.7], [0.18, 2.92, -0.02, 2.78], [-0.14, 0]], 2.9, body, { bevel: 0.05 }); hood.parent.rotation.z = 0.62; line(g, [2.5, 1.8, -1.3], [-1.05, 3.9, -1.3], chrome, 0.045);
  for (const z of [1.45, -1.45]) { box(g, 0.14, 0.34, 0.5, matte(0xc4352c, { roughness: 0.15 }), -4.5, 1.6, z, 0.06); for (const x of [-2.65, 1.45]) mesh(g, new THREE.CircleGeometry(0.86, 40, 0, PI), matte(0x14181c), x, 0.72, z * 1.17 * 1.0); }
  box(g, 0.34, 0.26, 3.0, metal(0x8c949c), -4.45, 0.82, 0, 0.09);
  box(g, 1.35, 0.55, 1.35, metal(0x8c949c, { roughness: 0.5 }), 1.0, 1.25, -0.25, 0.14); box(g, 1.2, 0.2, 1.2, matte(0x23262a), 1.0, 1.62, -0.25, 0.08); for (let i = 0; i < 5; i++) box(g, 0.14, 0.1, 1.05, metal(0xb4bcc4), 0.52 + i * 0.24, 1.76, -0.25, 0.04); cyl(g, 0.13, 0.15, 0.14, paint(0xf3bd3a), 1.2, 1.86, 0.1);
  box(g, 0.7, 0.65, 0.75, matte(0x26241f), 0.65, 1.3, 0.85, 0.08); for (const s of [-1, 1]) { cyl(g, 0.08, 0.09, 0.14, metal(), 0.65 + s * 0.2, 1.7, 0.85); cyl(g, 0.1, 0.1, 0.06, paint(s < 0 ? 0xc4352c : 0x2b313a), 0.65 + s * 0.2, 1.64, 0.85); tube(g, [[0.65 + s * 0.2, 1.76, 0.85], [0.65 + s * 0.35, 2.0, 0.4], [1.0 + s * 0.3, 1.7, -0.1]], 0.04, paint(s < 0 ? 0xc4352c : 0x1d1e21)); }
  box(g, 0.45, 0.95, 2.1, matte(0x3b4046), 2.65, 1.45, 0, 0.08); for (let i = 0; i < 40; i++) box(g, 0.025, 0.82, 0.02, metal(0x9aa3ad), 2.9, 1.45, -0.98 + i * 0.05, 0.004);
  tube(g, [[1.6, 1.4, -0.6], [2.0, 2.05, -0.5], [2.45, 1.75, -0.6]], 0.14, dk); tube(g, [[1.65, 1.15, 0.35], [2.1, 1.2, 0.6], [2.45, 1.1, 0.7]], 0.14, dk); for (const [x, y, z] of [[1.75, 1.65, -0.57], [2.35, 1.84, -0.58]]) torus(g, 0.155, 0.022, chrome, x, y, z).rotation.y = H;
  lathe(g, [[0.001, 0], [0.3, 0], [0.3, 0.06], [0.24, 0.08], [0.24, 0.24], [0.28, 0.26], [0.28, 0.3], [0.2, 0.3], [0.19, 0.22]], chrome, 2.65, 1.9, 0.6);
  const cap = grp(g, 1.75, 1.99, 1.05); lathe(cap, [[0.001, 0], [0.26, 0], [0.3, 0.05], [0.28, 0.13], [0.16, 0.16], [0.001, 0.17]], paint(0x26241f), 0, 0, 0); for (let i = 0; i < 16; i++) box(cap, 0.035, 0.1, 0.035, matte(0x3a3d42), 0.29 * cos(i * PI / 8), 0.07, 0.29 * sin(i * PI / 8), 0.008);
  const b = grp(g, 3.87, 3.55, 0.6); b.rotation.z = 0.95; pool(b, 0.6, -0.6, 0.35, { color: 0x35c2a0, top: 0x8fe6cf, opacity: 0.85 }); vessel(b, [[0, -0.65], [0.5, -0.65], [0.66, -0.6], [0.7, -0.45], [0.7, 0.6], [0.66, 0.78], [0.44, 0.98], [0.24, 1.1], [0.2, 1.18], [0.2, 1.3]], { o: 0.24 }); lathe(b, [[0.71, -0.3], [0.715, -0.28], [0.715, 0.3], [0.71, 0.32]], matte(0xf3ecd9, { side: THREE.DoubleSide, transparent: true, opacity: 0.85 }), 0, 0, 0); for (let i = 0; i < 3; i++) torus(b, 0.22, 0.015, tr(0xbfdfee, 0.9), 0, 1.14 + i * 0.06, 0).rotation.x = H;
  tube(g, [[2.82, 4.3, 0.6], [2.68, 3.7, 0.6], [2.65, 2.9, 0.6], [2.65, 2.15, 0.6]], 0.085, tr(0x35c2a0, 0.9));
  for (const x of [-2.65, 1.45]) for (const s of [1, -1]) M.wheel(g, x, 0.72, s * 1.62, 0.72, 0.5);
  return { bottle: [3.35, 3.55, 0.9], liquid: [2.15, 3.1, 0.7], cap: [1.25, 2.1, 1.05], radiator: [2.15, 1.3, 1.1], engine: [0.5, 1.8, 0.1] };
};
// ── 퓨즈와 땜납
const fuseOne = (p, z, blown) => {
  const g = grp(p, 0, 0, z), br = metal(0xc9a24a, { roughness: 0.3 });
  box(g, 5.0, 0.3, 1.3, matte(0xf3ead8), 0, 0.15, 0, 0.1);
  for (const s of [-1, 1]) { box(g, 0.5, 0.5, 0.7, br, s * 1.55, 0.5, 0, 0.06); cyl(g, 0.13, 0.13, 0.12, metal(), s * 2.15, 0.34, 0); const c = cyl(g, 0.43, 0.43, 0.55, metal(0xc9cfd6, { roughness: 0.22 }), s * 1.45, 0.95, 0); c.rotation.z = H; line(g, [s * 2.15, 0.34, 0], [s * 1.8, 0.45, 0], br, 0.07); }
  const m = metal(0x8d949c, { roughness: 0.35 });
  if (blown) { tube(g, [[-1.2, 0.95, 0], [-0.7, 0.92, 0], [-0.34, 0.86, 0]], 0.055, m); tube(g, [[1.2, 0.95, 0], [0.7, 0.93, 0], [0.36, 0.84, 0]], 0.055, m); ball(g, -0.3, 0.83, 0, 0.12, 0.1, 0.11, m); ball(g, 0.32, 0.81, 0, 0.11, 0.09, 0.1, m); ball(g, 0.02, 0.6, 0, 0.08, 0.05, 0.08, m); cloud(g, 0, 0.95, 0.2, 1.3, 0.3, 0x6b625a); } else line(g, [-1.2, 0.95, 0], [1.2, 0.95, 0], m, 0.055);
  const t = cyl(g, 0.38, 0.38, 2.4, tr(0xbfdfee, 0.24, { side: THREE.DoubleSide }), 0, 0.95, 0); t.rotation.z = H; od(t, 8); for (const k of [-0.38, 0.38]) od(line(g, [-1.2, 0.95 + k, 0], [1.2, 0.95 + k, 0], tr(0x6c9fb8, 0.9), 0.016), 9);
};
const fuse = p => { fuseOne(p, -1.0, false); fuseOne(p, 1.1, true); return { wire: [0, 0.95, -1.0], broken: [0, 0.7, 1.1], cap: [-1.45, 1.4, -1.0], glass: [0.7, 1.33, -1.0] }; };
const solder = p => {
  const b = grp(p, 0, 0, 0); box(b, 5.2, 0.18, 3.2, paint(0x1f7a4c), 0, 0.1, 0, 0.04);
  N(9, i => tube(b, [[-2.3, 0.195, -1.3 + i * 0.32], [-1.0 + 0.2 * sin(i), 0.195, -1.3 + i * 0.32], [-0.6, 0.195, -1.1 + i * 0.3], [2.2, 0.195, -1.1 + i * 0.3]], 0.018, metal(0xd9b354), { curve: 'catmullrom' }));
  for (const [x, z, c] of [[-1.6, -0.6, 0xd9a066], [-1.6, 0.4, 0x3f6f9f], [1.5, -0.7, 0x2b313a]]) { box(b, 0.9, 0.36, 0.4, matte(c), x, 0.46, z, 0.14); for (const s of [-1, 1]) line(b, [x + s * 0.45, 0.46, z], [x + s * 0.68, 0.19, z], metal(), 0.03); }
  box(b, 1.0, 0.3, 1.0, matte(0x222428), 1.4, 0.36, 0.55, 0.03); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) box(b, 0.08, 0.05, 0.3, metal(), 1.02 + i * 0.152, 0.21, 0.55 + s * 0.62, 0.01);
  const pt = [0, 0.3, 0.3]; ball(b, pt[0], 0.24, pt[2], 0.22, 0.12, 0.22, metal(0xd5dbe2, { roughness: 0.12 })); line(b, [pt[0], 0.2, pt[2]], [pt[0], 0.55, pt[2]], metal(), 0.035);
  for (const [x, z] of [[-0.6, 0.3], [0.6, 0.3]]) { ball(b, x, 0.22, z, 0.14, 0.08, 0.14, metal(0xc9cfd6)); }
  const iron = grp(b, pt[0], pt[1], pt[2]); iron.rotation.z = -0.75; cyl(iron, 0.09, 0.02, 0.45, metal(0xb7793a), 0, 0.22, 0); cyl(iron, 0.11, 0.11, 1.1, metal(), 0, 0.98, 0); cyl(iron, 0.24, 0.2, 1.5, paint(0x2f6b4a), 0, 2.25, 0); torus(iron, 0.24, 0.05, matte(0x26241f), 0, 1.55, 0).rotation.x = H; tube(iron, [[0, 3.0, 0], [0.1, 3.4, 0], [0.55, 3.55, 0]], 0.07, matte(0x26241f));
  tube(b, [[-0.06, 0.35, 0.34], [-0.5, 0.75, 0.55], [-1.2, 1.3, 0.85], [-1.9, 1.55, 0.95]], 0.045, metal(0xc4cbd3));
  cyl(b, 0.45, 0.45, 0.55, metal(0xbfc6ce), -2.25, 1.6, 0.95).rotation.x = H; for (const s of [-1, 1]) cyl(b, 0.62, 0.62, 0.07, paint(0x2b313a), -2.25, 1.6, 0.95 + s * 0.3).rotation.x = H; box(b, 0.7, 1.35, 0.6, matte(0x8a6a4a), -2.25, 0.86, 0.95, 0.1);
  return { iron: [1.5, 2.3, 0.3], tip: [0.05, 0.55, 0.3], solder: [-1.2, 1.3, 0.85], joint: [0, 0.28, 0.5], board: [2.3, 0.2, 1.4] };
};
// ── 밀도: 전자저울, 눈금실린더, 금속 덩어리
const ore = () => new THREE.MeshStandardMaterial({ color: 0xb6bcc4, metalness: 0.82, roughness: 0.36, flatShading: true });
const weigh = p => { const s = scale(p, 0, 0); const m = M.lumpy(p, 0, s.top + 0.55, 0, 0.62, ore(), { k: 4.1 }); return { lcd: s.lcd, metal: [0, s.top + 0.7, 0.6], pan: [-1.3, s.top, 0.7] }; };
const CY = { r: 0.82, h: 5.2 };
const cylBase = 0.16, mlY = v => cylBase + v * 0.08;
const cylShot = (p, v, rock) => {
  const r = CY.r;
  cyl(p, r * 1.55, r * 1.7, 0.14, tr(0xb9dcea, 0.75), 0, 0.07, 0); hoop(p, 0, 0.14, 0, r * 1.55, 0.025, tr(0x7fb0c5, 0.9));
  pool(p, r - 0.05, cylBase, mlY(v), { color: 0x5fb9e4, opacity: 0.5 }); vessel(p, [[0.001, 0.15], [r, 0.15], [r, CY.h], [r + 0.08, CY.h + 0.1]], { o: 0.16 });
  for (let i = 1; i <= 60; i++) { const a = i % 10 === 0 ? 0.62 : i % 5 === 0 ? 0.42 : 0.24; const q = N(8, k => { const u = a * (k / 7) - 0.12; return [sin(u) * (r + 0.012), mlY(i), cos(u) * (r + 0.012)]; }); od(tube(p, q, i % 10 === 0 ? 0.014 : 0.008, matte(0x2e4a5e)), 8); }
  if (rock) { M.lumpy(p, 0.02, cylBase + 0.56, 0, 0.55, ore(), { k: 4.1, sq: [1.1, 0.98, 1.0] }); line(p, [0.02, cylBase + 1.05, 0], [0.02, CY.h + 0.9, 0], matte(0x6b5a38), 0.016); torus(p, 0.11, 0.025, matte(0x6b5a38), 0.02, CY.h + 1.0, 0); }
  const meniscus = torus(p, r - 0.06, 0.018, matte(0x1f6d92), 0, mlY(v), 0); meniscus.rotation.x = H; hush(meniscus);
  return { level: [-r, mlY(v), 0], levelR: [r, mlY(v), 0], zero: [r, mlY(0), 0], ml10: [r, mlY(10), 0], ml30: [r, mlY(30), 0], ml40: [r, mlY(40), 0], ml50: [r, mlY(50), 0], tick10: [sin(0.5) * r, mlY(10), cos(0.5) * r], tick30: [sin(0.5) * r, mlY(30), cos(0.5) * r], tick40: [sin(0.5) * r, mlY(40), cos(0.5) * r], rock: [0.3, cylBase + 0.6, 0.6] };
};
const cylBefore = p => cylShot(p, 30, false);
const cylAfter = p => cylShot(p, 38, true);
const cylAt = (v, rock) => p => cylShot(p, v, rock);
const cylView = { elev: 0.04, turn: 0, view: [4, 8], look: [0, 2.8, 0], px: 190, ground: 0.2 };
const sameVol = p => {
  slab(p, 8.4, 2.4, 0xd9b47e);
  const out = {};
  [0xc9d0d8, 0x6f7782, 0xc27a4c, 0xd2a93f].forEach((c, i) => { const x = -2.85 + i * 1.9; M.slug(p, x, 0, 0, c, { r: 0.56, h: 1.4, rough: i === 1 ? 0.45 : 0.3 }); out['m' + i] = [x, 0.7, 0.58]; out['t' + i] = [x, 1.8, 0]; });
  return out;
};
const sameMass = p => {
  slab(p, 8.0, 2.6, 0xd9b47e);
  const out = {};
  [[-2.3, 1.7, 0xc9d0d8], [0.35, 1.19, 0x6f7782], [2.6, 0.89, 0xe2b23a]].forEach(([x, s, c], i) => { M.cube(p, x, 0, 0, s, c, { turn: 0.0 }); out['m' + i] = [x, s / 2, s / 2]; out['t' + i] = [x, s, 0]; });
  return out;
};
// ── 액체 밀도 탑
const tower = p => {
  const R = 1.05;
  M.layer(p, R - 0.04, 0.09, 1.25, 0xc9800e, 0.74, 0xf0b045);
  M.layer(p, R - 0.04, 1.25, 2.4, 0x3d9fd8, 0.42, 0x9fd6ee);
  M.layer(p, R - 0.04, 2.4, 3.55, 0xf4d24a, 0.66, 0xfde98e);
  M.layer(p, R - 0.04, 3.55, 4.7, 0xe0607a, 0.36, 0xf3a5b4);
  vessel(p, [[0, 0.03], [R - 0.1, 0.03], [R, 0.1], [R, 5.3], [R + 0.08, 5.42]], { o: 0.13, t: 0.022 });
  const bolt = grp(p, -0.2, 0.34, 0.72); bolt.scale.setScalar(1.25); bolt.rotation.z = H - 0.1; cyl(bolt, 0.12, 0.12, 0.62, metal(0x2b313a, { roughness: 0.4 }), 0, 0, 0); cyl(bolt, 0.24, 0.24, 0.17, metal(0x2b313a, { roughness: 0.4 }), 0, 0.38, 0, 6); for (let i = 0; i < 7; i++) torus(bolt, 0.125, 0.018, metal(0x6f7880), 0, -0.26 + i * 0.07, 0).rotation.x = H;
  const gr = grp(p, 0.3, 1.47, 0.62); lathe(gr, [[0.001, -0.27], [0.09, -0.26], [0.17, -0.19], [0.22, -0.07], [0.22, 0.07], [0.18, 0.18], [0.1, 0.25], [0.03, 0.245], [0.001, 0.23]], paint(0x9a1656, { roughness: 0.22, emissive: 0x5a0a30, emissiveIntensity: 0.8 }), 0, 0, 0); cyl(gr, 0.02, 0.02, 0.12, matte(0x6b5a38), 0, 0.28, 0);
  const pl = box(p, 0.42, 0.42, 0.42, paint(0x2f9e6e), -0.2, 2.46, 0.45, 0.07); pl.rotation.set(0.2, 0.6, 0.15);
  const ck = grp(p, 0.15, 4.72, 0.2); cyl(ck, 0.28, 0.24, 0.4, matte(0xc7955c, { roughness: 0.9 }), 0, 0, 0); N(26, i => ball(ck, 0.265 * cos(i * 2.4), -0.17 + 0.34 * seed(i), 0.265 * sin(i * 2.4), 0.025, 0.03, 0.025, matte(0x99683a)));
  return { l0: [-R, 0.65, 0], l1: [-R, 1.82, 0], l2: [-R, 2.97, 0], l3: [-R, 4.12, 0], r0: [R, 0.65, 0], r1: [R, 1.82, 0], r2: [R, 2.97, 0], r3: [R, 4.12, 0], bolt: [-0.25, 0.3, 0.7], grape: [0.3, 1.47, 0.72], plastic: [-0.2, 2.46, 0.7], cork: [0.15, 4.85, 0.5] };
};
const towerView = { elev: 0.1, turn: 0, view: [5, 8], look: [0, 2.7, 0], px: 200, ground: 0.2 };
const iceShot = sink => p => {
  const b = beaker(p, 0, 0, 0, { r: 1.25, h: 2.8, marks: true });
  pool(b, 1.19, 0.07, 1.95, sink ? { color: 0xc9dcea, top: 0xe8f1f8, opacity: 0.3 } : { color: 0x3d9fd8, top: 0x9fd6ee, opacity: 0.55 });
  const y = sink ? 0.56 : 1.95 - 0.34;
  ice(p, 0, y, 0.1, 0.9, { rot: [0, 0.55, 0] });
  return { ice: [0, y, 0.6], level: [1.25, 1.95, 0], liquid: [-0.75, 1.0, 1.0], beaker: [-1.25, 2.4, 0] };
};
// ── 헬륨 풍선과 이산화 탄소 풍선
const balloons = p => {
  M.balloon(p, -1.6, 4.6, 0, 1.0, 0xe4572e);
  tube(p, [[-1.6, 3.33, 0], [-1.52, 2.5, 0], [-1.66, 1.5, 0], [-1.6, 0.5, 0]], 0.02, matte(0x6b5a38));
  M.slug(p, -1.6, 0, 0, 0x8d949c, { r: 0.32, h: 0.4 });
  M.balloon(p, 1.5, 1.14, 0, 0.98, 0x2f9e6e);
  tube(p, [[1.5, 0.16, 0.5], [1.95, 0.03, 0.7], [2.5, 0.03, 0.4], [2.85, 0.03, 0.75]], 0.02, matte(0x6b5a38));
  box(p, 7.4, 0.22, 2.8, matte(0xd9a766), 0, -0.13, 0, 0.06);
  return { he: [-1.6, 4.6, 0.95], co2: [1.5, 0.96, 0.95], string: [-1.62, 2.0, 0], weight: [-1.6, 0.2, 0.35] };
};
// ── 가스 경보기 자리(방 단면)
const room = kind => p => {
  const wallM = matte(kind === 'q' ? 0xf1e8d6 : 0xf3e7cc);
  box(p, 7.2, 0.24, 3.2, M.tiles(0xd9b98a, 0xcfa977, 0xa9825a, { rx: 2, ry: 1 }), 0, -0.12, 0, 0.03);
  for (let i = 0; i < 24; i++) box(p, 0.03, 5.36, 0.006, matte(kind === 'q' ? 0xe6dcc6 : 0xe8d9b8), -3.45 + i * 0.3, 2.7, -1.595, 0.002);
  box(p, 3.3, 1.35, 0.04, M.tiles(0xf6f4ee, 0xe4ece8, 0xb9c4c0, { rx: 3, ry: 1.2 }), -1.9, 2.5, -1.57, 0.01);
  lathe(p, [[0.95, 0], [0.98, 0.1], [0.6, 0.45], [0.36, 0.55], [0.32, 0.6]], metal(0xc4cbd3, { roughness: 0.35, side: THREE.DoubleSide }), -1.8, 3.6, -0.95, 4).rotation.y = PI / 4; box(p, 0.44, 1.3, 0.44, metal(0xc4cbd3), -1.8, 4.75, -0.95, 0.03);
  box(p, 1.5, 0.1, 0.55, matte(0xa8723f), -0.0 + 3.0 - 5.9, 3.4, -1.35, 0.02); for (const [x, c] of [[-3.3, 0xc4673a], [-2.75, 0x3f7d8f]]) { lathe(p, [[0.001, 0], [0.2, 0], [0.24, 0.1], [0.23, 0.36], [0.17, 0.44], [0.18, 0.5], [0.001, 0.52]], paint(c), x, 3.46, -1.33); }
  const clock = grp(p, 3.2, 4.4, -1.55); torus(clock, 0.36, 0.05, paint(0x6e4f33), 0, 0, 0); mesh(clock, new THREE.CircleGeometry(0.36, 48), matte(0xfffdf6), 0, 0, -0.01); line(clock, [0, 0, 0.02], [0, 0.24, 0.02], matte(0x26241f), 0.018); line(clock, [0, 0, 0.02], [0.17, 0.06, 0.02], matte(0x26241f), 0.022);
  box(p, 7.2, 5.4, 0.24, wallM, 0, 2.7, -1.72, 0.02); box(p, 0.24, 5.4, 3.2, matte(0xe5d6b4), -3.72, 2.7, 0, 0.02); box(p, 7.44, 0.24, 3.45, matte(0xd8c8a6), -0.12, 5.52, -0.12, 0.03);
  const ct = grp(p, -1.9, 0, -0.85); box(ct, 2.9, 1.7, 1.3, paint(0x7fa08a, { roughness: 0.5 }), 0, 0.85, 0, 0.06); box(ct, 3.0, 0.14, 1.4, matte(0xe8e2d4), 0, 1.77, 0, 0.04); for (const x of [-0.7, 0.7]) { box(ct, 1.25, 1.3, 0.04, paint(0x8fb09a), x, 0.8, 0.66, 0.04); box(ct, 0.05, 0.4, 0.06, metal(), x + (x < 0 ? 0.45 : -0.45), 0.95, 0.7, 0.01); }
  box(ct, 1.7, 0.24, 0.95, metal(0xaab3bd), 0.1, 1.96, 0, 0.08); for (const x of [-0.3, 0.5]) { torus(ct, 0.26, 0.05, matte(0x26241f), x, 2.14, 0).rotation.x = H; cyl(ct, 0.09, 0.09, 0.1, paint(0x26241f), x, 2.13, 0); } for (const x of [-0.45, 0.65]) { const k = cyl(ct, 0.09, 0.09, 0.12, paint(0x26241f), x, 1.96, 0.52); k.rotation.x = H; }
  tube(p, [[-0.95, 1.95, -0.9], [-0.4, 1.8, -1.2], [-0.35, 0.9, -1.45], [-0.35, 0.4, -1.5]], 0.07, matte(0xd9a441));
  box(p, 2.2, 1.7, 0.1, paint(0xf6f4ee), 1.6, 3.25, -1.56, 0.04); box(p, 1.95, 1.46, 0.06, matte(0xa9d6ec, { roughness: 0.15 }), 1.6, 3.25, -1.52, 0.01); box(p, 0.08, 1.5, 0.08, paint(0xf6f4ee), 1.6, 3.25, -1.48, 0.01);
  const det = y => { box(p, 0.7, 0.6, 0.22, paint(0xfbfaf6), -0.15, y, -1.5, 0.1); for (let i = 0; i < 4; i++) box(p, 0.42, 0.035, 0.03, matte(0x6b665e), -0.15, y + 0.14 - i * 0.09, -1.38, 0.006); ball(p, 0.1, y - 0.2, -1.38, 0.05, 0.05, 0.03, flat(0x2fbf5a)); };
  if (kind === 'lng') det(4.85); if (kind === 'lpg') det(0.45);
  return { high: [-0.15, 4.85, -1.4], low: [-0.15, 0.45, -1.4], stove: [-1.8, 2.2, -0.85], ceiling: [2.6, 5.4, 0], floor: [2.6, 0, 0.6] };
};
const roomView = { elev: 0.16, turn: 0.14, view: [10.4, 8.8], look: [0, 2.7, 0], px: 150, ground: 0 };
// ── 왕관과 넘친 물
const crownShape = (p, x, y, z) => {
  const g = grp(p, x, y, z), m = metal(0xffb81c, { roughness: 0.22, emissive: 0x8a4a00, emissiveIntensity: 0.55 }), R = 0.62;
  lathe(g, [[R - 0.05, 0], [R + 0.05, 0.02], [R + 0.04, 0.3], [R - 0.04, 0.3], [R - 0.05, 0]], m);
  for (const q of [0.04, 0.3]) hoop(g, 0, q, 0, R + 0.03, 0.035, m);
  N(8, i => { const a = i * PI / 4; const t = grp(g, R * sin(a), 0.3, R * cos(a)); t.rotation.y = a; const s = new THREE.Shape(); s.moveTo(-0.2, 0); s.lineTo(0, 0.55); s.lineTo(0.2, 0); s.lineTo(-0.2, 0); mesh(t, new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), m, 0, 0, -0.025); ball(t, 0, 0.6, 0, 0.07, 0.07, 0.07, m); ball(t, 0, -0.14, 0.09, 0.08, 0.1, 0.05, paint([0xc4352c, 0x2f8a5b][i % 2], { roughness: 0.1 })); });
  return g;
};
const crown = p => {
  cyl(p, 1.9, 1.9, 0.8, matte(0x8a6a4a), -0.6, 0.4, 0);
  const g = grp(p, -0.6, 0.8, 0); pool(g, 1.3, 0.07, 2.2, { color: 0x5fb9e4, top: 0xbfe6f6, opacity: 0.28 }); vessel(g, [[0, 0.02], [1.26, 0.02], [1.36, 0.12], [1.36, 2.25]], { o: 0.14, lip: 0.05 });
  crownShape(g, 0, 0.45, 0); line(g, [-0.4, 1.3, 0.3], [0, 3.2, 0], matte(0x6b5a38), 0.016); line(g, [0.4, 1.3, 0.3], [0, 3.2, 0], matte(0x6b5a38), 0.016); line(g, [0, 3.2, 0], [0, 4.0, 0], matte(0x6b5a38), 0.016); torus(g, 0.16, 0.04, metal(), 0, 4.16, 0);
  od(tube(g, [[1.3, 2.25, 0], [1.6, 2.33, 0], [1.95, 2.15, 0], [2.1, 1.7, 0]], 0.13, tr(0xbfdfee, 0.5)), 8);
  tube(g, [[1.4, 2.24, 0.06], [1.85, 2.2, 0.06], [2.12, 1.6, 0], [2.2, 0.55, 0]], 0.07, tr(0x5fb9e4, 0.85));
  const c = grp(p, 1.75, 0, 0); pool(c, 0.72, 0.07, 0.75, { color: 0x5fb9e4, top: 0xbfe6f6, opacity: 0.6 }); vessel(c, [[0, 0.02], [0.72, 0.02], [0.78, 0.1], [0.78, 1.7]], { o: 0.18 });
  drop(p, 1.62, 1.6, 0.1, 0.07);
  return { crown: [-0.6, 1.7, 0.7], spout: [1.3, 3.0, 0], overflow: [1.75, 0.45, 0.78], vessel: [-1.95, 2.3, 0.2], water: [-1.5, 1.6, 1.0] };
};
// ── 포화 용액 비커 셋
const saturated = p => {
  const out = {};
  [[-3.3, 1.0], [0, 0.55], [3.3, 0.2]].forEach(([x, h], i) => {
    const b = beaker(p, x, 0, 0, { r: 1.2, h: 2.7, marks: false }); pool(b, 1.14, 0.07, 2.1, { color: 0x6fbbe2, top: 0xbfe6f6, opacity: 0.2 });
    const white = matte(0xdcd6c2, { roughness: 0.9 });
    lathe(b, [[0, 0.08], [1.08, 0.08], [1.02, 0.08 + h * 0.45], [0.7, 0.08 + h * 0.8], [0.3, 0.08 + h * 0.97], [0, 0.08 + h]], white);
    N(Math.round(160 + h * 300), k => { const a = k * 2.39996, f = sqrt((k + 0.5) / (160 + h * 300)); const q = box(b, 0.085, 0.085, 0.085, white, 1.02 * f * cos(a), 0.09 + h * (1 - f * f) + 0.02 * seed(k), 1.02 * f * sin(a), 0.012); q.rotation.set(seed(k) * 3, seed(k + 1) * 3, 0); });
    out['s' + i] = [x, 0.1 + h * 0.6, 1.0]; out['level' + i] = [x + 1.2, 2.1, 0]; out['top' + i] = [x, 2.75, 0];
  });
  return out;
};
const saltTube = cold => p => {
  const top = cold ? 0 : hotplate(p);
  const b = beaker(p, 0, top, 0, { r: 1.3, h: 2.5, marks: false }); pool(b, 1.24, 0.07, 1.9, { color: cold ? 0x8fd0ea : 0x9fd6ee, top: 0xcdeefa, opacity: 0.3 });
  if (cold) for (const k of [-1, 1]) M.iceBits(p, k * 0.86, 0.35, 1.75, -0.15, 0.42, 6, 0.3); else W.bubbles(b, 1.1, 0.1, 0.7, 26, 0.035);
  testTube(p, 0, top + 0.5, 0.45, { level: 1.7, h: 3.1, r: 0.46, color: cold ? 0x7fc4e8 : 0x5fb4e4, opacity: 0.55 });
  if (cold) { M.needles(p, 0, top + 0.6, 0.45, 0.36, 170, 0.34); M.needles(p, 0, top + 0.78, 0.5, 0.34, 90, 0.32); M.needles(p, 0, top + 1.05, 0.5, 0.28, 24, 0.28); }
  M.holder(p, 2.3, -0.5, 0, top + 2.9, 0.45, { r: 0.48, h: top + 3.8 });
  return { tube: [-0.46, top + 3.0, 0.45], solution: [0, top + 1.7, 0.95], crystal: [0, top + 0.85, 0.9], water: [-0.9, top + 1.3, 0.9] };
};
// ── 탄산음료: 온도와 마개
const sodaOne = (p, x, warm, shut, n) => {
  const b = beaker(p, x, 0, 0, { r: 1.0, h: 2.5, marks: false }); pool(b, 0.94, 0.07, 1.9, { color: warm ? 0xf0a878 : 0x8fd0ea, top: warm ? 0xf8cbaa : 0xcdeefa, opacity: 0.26 });
  if (!warm) { M.iceBits(p, x - 0.5, 0.5, 1.7, -0.25, 0.42, 5, 0.34); M.iceBits(p, x + 0.5, 0.4, 1.6, -0.25, 0.42, 5, 0.34); }
  testTube(p, x, 0.35, 0.3, { level: 2.0, h: 3.1, r: 0.42, color: 0xc98a3a, opacity: 0.58 });
  M.bubblesIn(p, x, 0.65, 2.3, 0.45, 0.24, n, 0.062);
  if (n > 20) N(Math.round(n / 3), i => ball(p, x + (seed(i) - 0.5) * 0.55, 2.38 + 0.08 * seed(i + 3), 0.3 + 0.25 * (seed(i + 6) - 0.5), 0.09, 0.075, 0.09, tr(0xffffff, 0.85)));
  if (shut) cyl(p, 0.47, 0.39, 0.45, matte(G.G.stopper), x, 3.55, 0.3);
  if (warm) steam(p, x - 0.65, 2.45, -0.1, 7, 0.45, 0xb7c4cc);
};
const soda = p => {
  const out = {};
  [[-4.05, false, true, 3], [-1.35, false, false, 12], [1.35, true, true, 26], [4.05, true, false, 70]].forEach(([x, warm, shut, n], i) => { sodaOne(p, x, warm, shut, n); out['t' + i] = [x, 3.75, 0.3]; out['b' + i] = [x, 0.1, 1.0]; out['s' + i] = [x + 0.42, 1.5, 0.3]; });
  return out;
};
// ── 여름철 수족관
const aquarium = p => {
  sky(p, 0xf6ead2);
  box(p, 16, 0.3, 5, matte(0xb9854f), 0, -0.3, 0, 0.05);
  box(p, 16, 8, 0.2, M.speckle(0xf6ead2, [0xe9d8b4, 0xfff6e4], { rx: 5, ry: 3, n: 2500 }), 0, 2.2, -2.45, 0.02); for (let i = 0; i < 8; i++) box(p, 1.9, 1.5, 0.12, matte(0xa8723f), -7 + i * 2, -1.25, 2.35, 0.04); for (let i = 0; i < 8; i++) ball(p, -7 + i * 2, -0.95, 2.45, 0.09, 0.09, 0.06, metal());
  const plant = grp(p, 6.3, -0.1, -0.6); lathe(plant, [[0.001, 0], [0.38, 0], [0.5, 0.55], [0.56, 0.6], [0.54, 0.7], [0.46, 0.68], [0.001, 0.66]], paint(0xc4673a), 0, 0, 0); M.leaves(plant, 0, 1.25, 0, 0.62, 170, [0x3f7430, 0x5a9a3f, 0x74ad4e], 0.16);
  const w = 7.6, h = 3.9, d = 2.6;
  box(p, w + 0.2, 0.24, d + 0.2, paint(0x2b313a), 0, -0.04, 0, 0.05);
  od(box(p, w - 0.08, h - 0.5, d - 0.08, tr(0x8fd0ea, 0.3), 0, (h - 0.5) / 2 + 0.1, 0, 0.02), 1);
  const s = mesh(p, new THREE.PlaneGeometry(w - 0.1, d - 0.1), tr(0xcdeefa, 0.55), 0, h - 0.38, 0); s.rotation.x = -H; od(s, 2);
  N(520, i => A.pebble(p, (seed(i) - 0.5) * (w - 0.4), 0.16 + 0.1 * seed(i + 7), (seed(i + 3) - 0.5) * (d - 0.4), 0.075, [0xd9bd85, 0xb8955c, 0xe6cf9c, 0x9d8260][i % 4]));
  kelp.length; for (const [x, z, n] of [[-3.0, -0.7, 6], [2.9, -0.6, 7], [1.9, -0.9, 4]]) N(n, i => tube(p, N(7, k => [x + i * 0.14 - 0.3 + 0.16 * sin(k * 1.1 + i), 0.2 + k * 0.3 * (0.7 + 0.5 * seed(i + 2)), z + 0.1 * cos(k + i)]), 0.045, paint(i % 2 ? 0x3f8a3a : 0x5aa648)));
  fish(p, -1.7, 2.2, 0.4, 0.85, 0xe8782a, 0); fish(p, 1.4, 2.85, 0.1, 0.65, 0xf2a63a, PI); fish(p, 0.4, 1.3, 0.6, 0.6, 0xd8562a, 0);
  for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) od(line(p, [x, 0, z], [x, h, z], tr(0x6c9fb8, 0.9), 0.035), 9);
  for (const z of [-d / 2, d / 2]) od(line(p, [-w / 2, h, z], [w / 2, h, z], tr(0x6c9fb8, 0.95), 0.05), 9); for (const x of [-w / 2, w / 2]) od(line(p, [x, h, -d / 2], [x, h, d / 2], tr(0x6c9fb8, 0.95), 0.05), 9);
  od(mesh(p, new THREE.PlaneGeometry(w, h), tr(0xcfe8f4, 0.08), 0, h / 2, d / 2), 8);
  box(p, 0.8, 0.55, 0.7, paint(0x2f6b4a), 4.45, 0.3, 0.3, 0.12); tube(p, [[4.45, 0.55, 0.3], [4.5, 3.0, 0], [3.9, 4.25, -0.4], [3.4, 3.9, -0.6], [3.4, 0.55, -0.7]], 0.055, tr(0xd9e6ea, 0.85));
  box(p, 0.7, 0.28, 0.6, matte(0x6b665e), 3.4, 0.35, -0.7, 0.06); M.bubblesIn(p, 3.3, 0.6, h - 0.45, -0.55, 0.28, 46, 0.075);
  cyl(p, 0.09, 0.09, 1.5, tr(0xf4fafc, 0.7), -3.35, 2.4, 1.2); M.glassThermo(p, -3.35, 1.6, 1.36, { len: 1.6, val: 0.75 });
  const win = grp(p, -6.6, 2.6, -2.0); box(win, 2.8, 3.0, 0.14, matte(0xbfe0f2, { roughness: 0.2 }), 0, 0, 0, 0.02); for (const x of [-1.45, 0, 1.45]) box(win, 0.14, 3.1, 0.2, paint(0xf6f4ee), x, 0, 0, 0.02); for (const y of [-1.55, 1.55]) box(win, 3.0, 0.14, 0.2, paint(0xf6f4ee), 0, y, 0, 0.02); ball(win, 0.7, 0.8, 0.1, 0.36, 0.36, 0.03, flat(0xf9b526));
  return { bubble: [3.3, 2.4, -0.2], pump: [4.45, 0.4, 0.7], fish: [-1.7, 2.2, 0.8], water: [-0.5, 3.52, 1.3], thermo: [-3.35, 3.2, 1.4], stone: [3.4, 0.4, -0.4] };
};
// ── 거름 장치
const ringFunnel = (p, x, y, residue, color, paperColor) => {
  stand(p, x - 2.0, 0, { h: y + 1.9, ringY: y + 0.5, rx: 2.0, rr: 0.5 });
  const f = funnel(p, x, y, 0); K.paper(f, { top: 1.12, residue: false });
  if (residue === 'sand') K.spread(f, 'sand', 0, 0.32, 0, 0.36, 190, { q: 3 });
  if (residue === 'crystal') M.needles(f, 0, 0.32, 0, 0.4, 90, 0.24);
  if (residue) od(lathe(f, [[0, 0.3], [0.25, 0.34], [0.55, 0.72], [0, 0.72]], tr(color, 0.42)), 4);
  return f;
};
const filter = p => {
  ringFunnel(p, 0, 3.25, 'sand', 0x8fc8e0);
  const b = beaker(p, 0.22, 0, 0, { r: 1.0, h: 2.2, marks: true }); pool(b, 0.94, 0.07, 0.95, { color: 0x8fd0ea, top: 0xcdeefa, opacity: 0.42 });
  K.stream(p, [[0.06, 2.52, 0], [0.14, 1.8, 0], [0.18, 0.95, 0]], 0.035, 0x9fd6ee);
  const src = grp(p, 1.95, 5.6, 0); src.rotation.z = 1.05; pool(src, 0.66, 0.07, 0.85, { color: 0x9a8a62, top: 0xc0ae84, opacity: 0.7 }); beaker(src, 0, 0, 0, { r: 0.72, h: 1.7, marks: false, spout: false });
  S.rodStick(p, [0.34, 3.95, 0.05], [1.45, 6.5, 0.05], 0.065);
  K.stream(p, [[0.95, 5.55, 0.05], [0.72, 4.9, 0.05], [0.42, 4.15, 0.05]], 0.055, 0xab9a70);
  return { paper: [-0.72, 4.15, 0.4], funnel: [-0.5, 3.6, 0.3], residue: [0.15, 3.72, 0.35], rod: [1.3, 6.15, 0.05], mixture: [2.2, 5.7, 0.4], filtrate: [-0.2, 0.55, 1.0], beaker: [1.2, 1.6, 0.2], stand: [-2.0, 4.6, 0] };
};
// ── 분별 깔때기
const sep = p => {
  stand(p, -2.1, 0, { h: 7.6, ringY: 5.15, rx: 2.1, rr: 0.98 });
  K.sepFunnel(p, 0, 2.2, 0, { water: 2.25, oil: 3.3 });
  const b = beaker(p, 0, 0, 0, { r: 0.95, h: 1.9, marks: true }); pool(b, 0.89, 0.07, 0.3, { color: 0x55b4e6, top: 0xa6ddf3, opacity: 0.5 });
  return { cap: [0, 6.85, 0.2], oil: [0.75, 5.0, 0.5], water: [0.55, 3.9, 0.6], tap: [0.3, 2.72, 0.45], funnel: [-0.95, 5.3, 0.3], beaker: [0.95, 1.0, 0.3], stand: [-2.1, 6.6, 0] };
};
// ── 증류: 가지 달린 플라스크, 냉각기
const distill = p => {
  const top = hotplate(p);
  const f = M.distFlask(p, 0, top, 0, { R: 1.0, level: 1.1, color: 0xd9b56a });
  M.bubblesIn(p, 0, top + 0.35, top + 1.0, 0.1, 0.7, 22, 0.06);
  M.holder(p, -1.9, -0.6, 0, f.top - 0.85, 0, { r: 0.32, h: f.top + 0.5 });
  const t = M.glassThermo(p, 0, f.ay - 0.12, 0, { len: 2.5, val: 0.62 });
  const end = [f.armEnd[0] + 3.7, f.armEnd[1] - 1.65, 0];
  const c = M.condenser(p, f.armEnd, end, { R: 0.38 });
  M.holder(p, c.mid[0] + 0.1, -1.0, c.mid[0], c.mid[1] - 0.02, 0, { r: 0.4, h: c.mid[1] + 1.0, base: true });
  const lo = c.lo, hi = c.hi;
  tube(p, [lo, [lo[0] - 0.25, lo[1] - 0.5, 0.3], [lo[0] - 0.8, 0.8, 0.9], [lo[0] - 0.7, 0.14, 1.7], [lo[0] - 0.1, 0.1, 2.4]], 0.11, tr(0x7cc4e6, 0.75), { n: 70 });
  tube(p, [hi, [hi[0] + 0.15, hi[1] + 0.6, -0.3], [hi[0] + 0.9, hi[1] + 0.4, -1.3], [hi[0] + 1.1, 1.6, -1.7], [hi[0] + 1.0, 0.12, -1.7]], 0.11, tr(0x7cc4e6, 0.55), { n: 70 });
  const rx = end[0] + 0.45;
  tube(p, [[end[0] - 0.05, end[1] + 0.02, 0], [end[0] + 0.32, end[1] - 0.18, 0], [rx, end[1] - 0.55, 0], [rx, end[1] - 0.95, 0]], 0.09, tr(0xbfdfee, 0.6), { n: 40 });
  flask(p, rx, 0, 0, { level: 0.6, color: 0xd8eef6, top: 0xf2fbff });
  drop(p, rx, end[1] - 1.25, 0.1, 0.07);
  return { thermo: [t.top[0], t.top[1], 0], flask: [-0.95, top + 0.9, 0.4], mixture: f.liquid, stone: [0, top + 0.12, 0.8], heat: [-1.4, 0.3, 1.4], arm: f.arm, condenser: c.mid, waterIn: [c.lo[0] - 0.8, 0.8, 0.9], waterOut: [c.hi[0] + 0.9, c.hi[1] + 0.4, -1.3], inlet: c.lo, outlet: c.hi, receiver: [rx + 1.0, 0.7, 0.3], distillate: [rx, 0.45, 1.0], bulb: [0, f.ay - 0.06, 0.1] };
};
// ── 간이 증류: 고무관과 찬물 속 시험관
const distillSmall = p => {
  const top = hotplate(p);
  const f = M.distFlask(p, -1.0, top, 0, { R: 1.0, level: 1.0, color: 0x8fc8e8 });
  M.bubblesIn(p, -1.0, top + 0.35, top + 0.95, 0.1, 0.7, 20, 0.06);
  M.holder(p, -3.0, -0.6, -1.0, f.top - 0.85, 0, { r: 0.32, h: f.top + 0.5 });
  M.glassThermo(p, -1.0, f.ay - 0.12, 0, { len: 2.3, val: 0.66 });
  const tx = 2.7;
  rubber(p, [f.armEnd, [f.armEnd[0] + 0.6, f.armEnd[1] - 0.05, 0], [tx - 0.5, 4.2, 0], [tx, 3.55, 0], [tx, 2.8, 0]], 0.13);
  testTube(p, tx, 0.4, 0, { level: 0.55, h: 2.9, r: 0.4, color: 0xd8f0f8, opacity: 0.85 });
  od(tube(p, [[tx, 2.9, 0], [tx, 2.0, 0], [tx, 1.35, 0]], 0.08, tr(0xbfdfee, 0.65)), 11);
  const b = beaker(p, tx, 0, 0, { r: 1.35, h: 2.2, marks: false }); pool(b, 1.29, 0.07, 1.75, { color: 0x8fd0ea, top: 0xcdeefa, opacity: 0.3 }); M.iceBits(p, tx, 0.35, 1.55, 0, 1.2, 18, 0.36);
  return { flask: [-1.9, top + 0.9, 0.5], liquid: [-1.0, top + 0.6, 0.9], stone: [-1.0, top + 0.12, 0.8], thermo: [-1.0, f.ay + 2.0, 0], hose: [tx - 0.5, 4.2, 0], tube: [tx + 0.4, 2.8, 0.1], distillate: [tx, 0.75, 0.5], ice: [tx + 0.9, 1.2, 0.9], water: [tx - 1.1, 1.4, 0.7] };
};
// ── 원유 증류탑 단면
const oilTower = p => {
  const R = 1.55, Hh = 8.6, wall = paint(0xaab4ad, { side: THREE.DoubleSide, roughness: 0.4 }), x = 0;
  const halfCyl = (r, h, y, mat, open = true) => mesh(p, new THREE.CylinderGeometry(r, r, h, 64, 1, open, H, PI), mat, x, y, 0);
  halfCyl(R, Hh, Hh / 2 + 0.5, wall);
  mesh(p, new THREE.SphereGeometry(R, 64, 20, PI, PI, 0, H), wall, x, Hh + 0.5, 0).scale.y = 0.5;
  halfCyl(R - 0.02, 0.5, 0.25, paint(0x6f7b74, { side: THREE.DoubleSide }), false);
  for (const s of [-1, 1]) box(p, 0.12, Hh, 0.1, matte(0x59635d), s * R, Hh / 2 + 0.5, 0.02, 0.02);
  const steel = metal(0x6f7880, { roughness: 0.4 });
  for (const y of [1.1, 3.5, 6.35, 7.85]) mesh(p, new THREE.TorusGeometry(R + 0.02, 0.06, 10, 64, PI), steel, 0, y, 0).rotation.x = H;
  for (const z of [0.05]) { for (const dx of [-R - 0.55, -R - 0.2]) line(p, [dx, 2.9, z], [dx, Hh + 1.0, z], steel, 0.04); for (let i = 0; i < 22; i++) line(p, [-R - 0.55, 3.0 + i * 0.3, z], [-R - 0.2, 3.0 + i * 0.3, z], steel, 0.025); for (const y of [3.3, 5.8, 8.3]) line(p, [-R - 0.2, y, z], [-R, y, z], steel, 0.03); }
  box(p, 1.0, 0.1, 0.7, steel, -R - 0.45, 2.85, 0.05, 0.02);
  for (let i = 0; i <= 8; i++) { const a = H + PI * i / 8; line(p, [(R + 0.1) * sin(a), Hh + 0.55, (R + 0.1) * cos(a)], [(R + 0.1) * sin(a), Hh + 1.05, (R + 0.1) * cos(a)], steel, 0.025); } for (const y of [Hh + 0.8, Hh + 1.05]) mesh(p, new THREE.TorusGeometry(R + 0.1, 0.028, 8, 64, PI), steel, 0, y, 0).rotation.x = H;
  lathe(p, [[R + 0.35, 0], [R + 0.3, 0.14], [R + 0.04, 0.2], [R + 0.02, 0.45]], matte(0x8a857c, { side: THREE.DoubleSide }), 0, 0, 0); for (let i = 0; i < 9; i++) { const a = -H + PI * i / 8; cyl(p, 0.06, 0.06, 0.12, steel, (R + 0.2) * sin(a), 0.22, (R + 0.2) * cos(a)); }
  const cols = [0xf1ecd8, 0xf2c94c, 0x9fc4e0, 0xd99a3c, 0x8a5a2a, 0x2b2420];
  const ys = [8.55, 7.1, 5.65, 4.2, 2.75];
  const out = {};
  ys.forEach((y, i) => {
    halfCyl(R - 0.06, 0.1, y, metal(0x8b949c), false);
    for (let k = 0; k < 7; k++) { const a = H + PI * (k + 0.5) / 7, r = (R - 0.5) * (k % 2 ? 0.55 : 0.95); cyl(p, 0.11, 0.11, 0.3, metal(0x9aa3ad), r * sin(a), y + 0.18, r * cos(a)); ball(p, r * sin(a), y + 0.37, r * cos(a), 0.19, 0.1, 0.19, metal(0xb9c2cc)); }
    halfCyl(R - 0.08, 0.18, y + 0.15, tr(cols[i], 0.85), false);
    if (i) { line(p, [R - 0.05, y + 0.2, 0], [R + 1.3, y + 0.2, 0], metal(0x9aa3ad), 0.15); cyl(p, 0.24, 0.24, 0.16, metal(), R + 0.12, y + 0.2, 0).rotation.z = H; cyl(p, 0.175, 0.175, 0.4, paint(cols[i]), R + 1.1, y + 0.2, 0).rotation.z = H; for (const dx of [0.62, 0.72]) cyl(p, 0.25, 0.25, 0.07, steel, R + dx, y + 0.2, 0).rotation.z = H; torus(p, 0.16, 0.03, matte(0xc4352c), R + 0.67, y + 0.62, 0).rotation.x = H; line(p, [R + 0.67, y + 0.3, 0], [R + 0.67, y + 0.62, 0], steel, 0.03); }
    out['o' + i] = [R + 1.45, y + 0.2, 0];
  });
  line(p, [0, Hh + 1.2, 0], [0, Hh + 1.8, 0], metal(0x9aa3ad), 0.15); line(p, [0, Hh + 1.8, 0], [R + 1.3, Hh + 1.8, 0], metal(0x9aa3ad), 0.15); cyl(p, 0.175, 0.175, 0.4, paint(cols[0]), R + 1.1, Hh + 1.8, 0).rotation.z = H; out.o0 = [R + 1.45, Hh + 1.8, 0];
  halfCyl(R - 0.1, 0.35, 0.72, tr(cols[5], 0.95), false);
  line(p, [R - 0.05, 0.72, 0], [R + 1.3, 0.72, 0], metal(0x9aa3ad), 0.17); out.o5 = [R + 1.45, 0.72, 0];
  const fn = grp(p, -3.9, 0, 0); box(fn, 2.0, 2.4, 1.6, M.bricks(0xb4603e, 0xd9c6b4, { rows: 9, cols: 4 }), 0, 1.2, 0, 0.04); box(fn, 2.2, 0.16, 1.8, matte(0x6b665e), 0, 2.46, 0, 0.04); box(fn, 2.2, 0.18, 1.8, matte(0x8a857c), 0, 0.09, 0, 0.04); torus(fn, 0.27, 0.05, metal(), -0.5, 3.7, 0).rotation.x = H; box(fn, 1.45, 0.08, 0.14, metal(), 0, 1.3, 0.84, 0.02); box(fn, 1.3, 0.9, 0.08, matte(0x2b2420), 0, 0.8, 0.8, 0.03);
  for (let i = 0; i < 5; i++) M.flame(fn, -0.45 + i * 0.22, 0.42, 0.9, 0.5 + 0.2 * (i % 2), 0.13);
  cyl(fn, 0.25, 0.25, 1.4, matte(0x6b665e), -0.5, 3.0, 0);
  tube(p, [[-6.0, 1.7, 0], [-4.9, 1.7, 0.3], [-4.2, 1.95, 0.85], [-3.6, 1.55, 0.85], [-3.0, 1.95, 0.85], [-2.4, 1.75, 0.4], [-R, 1.75, 0]], 0.16, metal(0x7d858d, { roughness: 0.4 }), { n: 90 });
  return { ...out, crude: [-5.7, 1.7, 0.2], furnace: [-3.9, 2.4, 0.85], inlet: [-R, 1.75, 0.1], tower: [-R, 6.3, 0], tray: [-0.6, 5.75, -0.4], top: [0, Hh + 1.0, 0] };
};
// ── 소줏고리(겉과 단면)
const CLAY = 0x8a5232;
const hearth = (p, y) => {
  lathe(p, [[2.6, -0.08], [2.5, 0.0], [2.2, 0.03], [0.001, 0.04]], M.speckle(0x9a7a55, [0x6e5538, 0xc2a374, 0x54402c], { rx: 5, ry: 3 }), 0.4, -0.01, 0.2).scale.z = 0.82;
  for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; if (cos(a) > 0.72) continue; M.rock(p, 1.85 * sin(a), 0.36, 1.55 * cos(a), 0.45, i % 2 ? 0x8a8378 : 0x9b9488); }
  for (let i = 0; i < 3; i++) { const l = cyl(p, 0.13, 0.13, 2.2, matte(0x7b5535), -0.4 + i * 0.4, 0.15, 1.3); l.rotation.set(H, 0, -0.35 + i * 0.35); }
  for (let i = 0; i < 6; i++) M.flame(p, -0.7 + i * 0.28, 0.2, 0.95 + 0.1 * (i % 3), 0.62 + 0.22 * (i % 2), 0.17);
};
const spoutPts = [[0.8, 4.05, 0.05], [1.7, 3.98, 0.05], [2.55, 3.62, 0.05], [3.0, 3.2, 0.05]];
const jarBowl = p => {
  lathe(p, [[0.001, 0], [0.86, 0], [0.92, 0.1], [0.8, 0.24], [0.74, 0.8], [0.8, 1.38], [0.92, 1.45], [0.9, 1.6], [0.001, 1.6]], matte(0xa8723f), 3.2, 0, 0.1); for (const y of [0.3, 1.3]) torus(p, 0.8, 0.035, metal(0x6f6a62), 3.2, y, 0.1).rotation.x = H; 
  lathe(p, [[0, 0.05], [0.4, 0.05], [0.72, 0.5], [0.8, 0.82], [0.72, 0.84], [0.62, 0.55], [0.35, 0.2], [0, 0.18]], paint(0xf4f1ea, { side: THREE.DoubleSide }), 3.1, 1.6, 0.1);
  const s = mesh(p, new THREE.CircleGeometry(0.62, 48), tr(0xd8eef6, 0.8), 3.1, 2.15, 0.1); s.rotation.x = -H; od(s, 3);
  drop(p, 3.03, 2.85, 0.12, 0.07); drop(p, 3.06, 2.5, 0.12, 0.055);
};
const sojutOut = p => {
  hearth(p);
  lathe(p, [[0, 0.55], [0.9, 0.62], [1.55, 0.95], [1.82, 1.5], [1.8, 1.9], [1.92, 1.95], [1.88, 2.06], [1.45, 2.06]], metal(0x3a3a3c, { roughness: 0.55 }), 0, 0, 0);
  const clay = paint(CLAY, { roughness: 0.42, clearcoat: 0.7, side: THREE.DoubleSide });
  lathe(p, [[1.38, 2.05], [1.62, 2.6], [1.56, 3.2], [1.1, 3.65], [0.82, 3.95], [0.95, 4.25], [1.35, 4.65], [1.45, 5.1], [1.3, 5.45], [1.22, 5.7], [1.32, 5.82], [1.24, 5.86], [1.12, 5.72]], clay, 0, 0, 0);
  for (const [y, r] of [[2.12, 1.45], [3.25, 1.54], [4.0, 0.85], [5.05, 1.46]]) hoop(p, 0, y, 0, r, 0.05, paint(0x6f3f26));
  const w = mesh(p, new THREE.CircleGeometry(1.15, 64), tr(0x8fd0ea, 0.9), 0, 5.66, 0); w.rotation.x = -H; od(w, 3);
  M.iceBits(p, 0, 5.62, 5.72, 0, 0.9, 7, 0.26);
  tube(p, spoutPts, 0.17, clay, { n: 50 }); torus(p, 0.17, 0.05, paint(0x6f3f26), 3.0, 3.2, 0.05).rotation.x = 0.9;
  jarBowl(p);
  return { water: [-0.3, 5.75, 0.5], gori: [-1.45, 4.7, 0.6], pot: [-1.82, 1.6, 0.6], spout: [1.9, 3.9, 0.2], bowl: [3.9, 2.3, 0.3], drop: [3.03, 2.7, 0.2], fire: [0, 0.6, 1.2] };
};
const half = (p, pts, mat) => mesh(p, new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(...q)), 72, H, PI), mat);
const cutLine = (p, pts, color, r = 0.075) => { for (const k of [-1, 1]) tube(p, pts.map(([a, b]) => [k * a, b, 0.02]), r, matte(color), { curve: 'catmullrom', n: pts.length * 14 }); };
const sojutCut = p => {
  hearth(p);
  const iron = [[0.01, 0.6], [0.9, 0.66], [1.55, 0.98], [1.8, 1.5], [1.8, 1.92], [1.88, 2.02]];
  half(p, iron, metal(0x4a4a4e, { roughness: 0.6, side: THREE.DoubleSide })); cutLine(p, iron, 0x1f2023, 0.09);
  const mash = [[0.01, 0.68], [0.86, 0.74], [1.47, 1.04], [1.71, 1.5], [1.71, 1.55], [0.01, 1.55]];
  half(p, mash, matte(0xd8b66a, { side: THREE.DoubleSide })); const ms = mesh(p, new THREE.CircleGeometry(1.7, 64, 0, PI), matte(0xe6c982), 0, 1.55, 0); ms.rotation.x = -H;
  const sh = new THREE.Shape(); mash.forEach(([a, b], i) => sh[i ? 'lineTo' : 'moveTo'](a, b)); [...mash].reverse().forEach(([a, b]) => sh.lineTo(-a, b)); mesh(p, new THREE.ShapeGeometry(sh), matte(0xc9a455), 0, 0, -0.02);
  M.bubblesIn(p, 0, 0.9, 1.45, 0.15, 1.2, 24, 0.07);
  const clay = paint(CLAY, { roughness: 0.55, clearcoat: 0.4, side: THREE.BackSide }), clayOut = paint(0xb47a52, { roughness: 0.6, side: THREE.FrontSide });
  const body = [[1.45, 2.05], [1.62, 2.6], [1.56, 3.2], [1.12, 3.65], [0.9, 3.95], [1.0, 4.25], [1.36, 4.65], [1.45, 5.0], [1.35, 5.45]];
  half(p, body, clayOut); half(p, body, clay); cutLine(p, body, 0x6f3f26, 0.09);
  const gut = [[0.9, 3.93], [0.6, 3.9], [0.56, 4.14]];
  half(p, gut, paint(0x9a6040, { side: THREE.DoubleSide })); cutLine(p, gut, 0x6f3f26, 0.065);
  const cone = [[0.01, 5.85], [1.35, 5.28], [1.38, 5.4], [1.4, 6.35], [1.5, 6.42]];
  half(p, cone, paint(0xa56a44, { side: THREE.DoubleSide })); cutLine(p, cone, 0x6f3f26, 0.08);
  const wat = [[0.01, 5.93], [1.31, 5.4], [1.34, 6.15], [0.01, 6.15]];
  const ws = new THREE.Shape(); wat.forEach(([a, b], i) => ws[i ? 'lineTo' : 'moveTo'](a, b)); [...wat].reverse().forEach(([a, b]) => ws.lineTo(-a, b)); od(mesh(p, new THREE.ShapeGeometry(ws), tr(0x5fb9e4, 0.62, { side: THREE.DoubleSide }), 0, 0, -0.01), 2);
  const top = mesh(p, new THREE.CircleGeometry(1.34, 64, 0, PI), tr(0x8fd0ea, 0.75), 0, 6.15, 0); top.rotation.x = -H; od(top, 3);
  for (const [x, y] of [[-0.75, 5.48], [-0.35, 5.66], [0.4, 5.62], [0.85, 5.42], [-1.1, 5.3], [1.1, 5.28]]) drop(p, x, y, 0.06, 0.07);
  for (const [x, y] of [[-1.28, 4.8], [1.3, 4.7], [-1.05, 4.38], [-0.78, 4.02], [0.78, 4.02]]) drop(p, x, y, 0.08, 0.065);
  for (const x of [-0.7, 0.72]) ball(p, x, 3.96, 0.05, 0.15, 0.05, 0.1, tr(0xbfe6f6, 0.95));
  for (const [x, y] of [[-0.8, 2.0], [0.1, 2.3], [0.75, 1.95], [-0.3, 3.0], [0.45, 3.3], [0.0, 4.55], [-0.6, 2.6]]) { steam(p, x, y, -0.45, 4, 0.55, 0xb9c9d2); }
  const sp = [[0.75, 4.04, 0.05], ...spoutPts.slice(1)];
  tube(p, sp, 0.17, paint(CLAY, { transparent: true, opacity: 0.75 }), { n: 50 }); tube(p, sp.map(q => [q[0], q[1], 0.22]), 0.05, tr(0xbfe6f6, 0.95), { n: 50 });
  jarBowl(p);
  return { water: [-0.6, 6.05, 0.1], cool: [-0.75, 5.62, 0.1], drop: [-1.28, 4.8, 0.15], gutter: [-0.7, 3.95, 0.15], vapor: [0.0, 3.0, 0], mash: [-0.8, 1.2, 0.1], pot: [-1.82, 1.6, 0.1], gori: [-1.62, 2.7, 0.1], spout: [2.0, 3.9, 0.25], bowl: [3.9, 2.3, 0.3], fire: [0, 0.55, 1.2] };
};
// ── 스포이트로 기름층 걷기
const dropperOil = p => {
  const b = beaker(p, 0, 0, 0, { r: 1.45, h: 2.9, marks: false });
  pool(b, 1.39, 0.07, 1.55, { color: 0x3d9fd8, top: 0x9fd6ee, opacity: 0.55 }); M.layer(p, 1.39, 1.55, 2.05, 0xf0b417, 0.82, 0xfbd460);
  K.dropper(p, 0.45, 1.8, 0.1, { fill: 1.5, rot: -0.22, s: 1.45 });
  return { oil: [-1.1, 1.82, 0.95], water: [-0.9, 0.9, 1.1], dropper: [1.0, 4.4, 0.1], tip: [0.45, 1.8, 0.2], level: [1.45, 1.55, 0] };
};
// ── 해변의 기름 막이 울타리
const oilFence = p => {
  sky(p, 0xd7ebf2);
  sea(p, 0, 0, -3.2, 34, 16, 0x3d86a6, 0.035);
  A.land(grp(p, 0, 0, 6.0), { w: 34, d: 7, n: 200, h: (x, z) => 0.55 * Math.max(0, (z + 3.2) / 6.7) + 0.05 * A.fbm(x, z) - 0.12, base: -1.2, color: (x, z) => new THREE.Color(0xdcc391).offsetHSL(0, 0, 0.14 * A.fbm(x * 9, z * 9) - 0.07) });
  const slick = (x, z, r, sq, k) => { const s = new THREE.Shape(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 2 * PI, q = r * (1 + 0.2 * sin(a * 3 + k) + 0.12 * sin(a * 5 + k * 2)); s[i ? 'lineTo' : 'moveTo'](q * cos(a), q * sin(a) * sq); } const m = mesh(p, new THREE.ShapeGeometry(s), new THREE.MeshPhysicalMaterial({ color: 0x1c1714, roughness: 0.08, metalness: 0.4, clearcoat: 1, transparent: true, opacity: 0.93 }), x, 0.09, z); m.rotation.x = -H; hush(m); return m; };
  slick(-0.4, -1.8, 2.7, 0.62, 1); slick(1.3, -1.2, 1.4, 0.7, 4); slick(-2.6, -2.5, 0.7, 0.6, 2); slick(2.9, -2.9, 0.45, 0.7, 6);
  const pts = []; for (let i = 0; i <= 46; i++) { const a = -0.15 * PI + i / 46 * 1.3 * PI; pts.push([4.6 * cos(a) - 0.1, 0.17, -1.9 + 2.9 * sin(a)]); }
  for (let i = 0; i < pts.length - 1; i++) { const a = new THREE.Vector3(...pts[i]), b = new THREE.Vector3(...pts[i + 1]), d = b.clone().sub(a), m = mesh(p, new THREE.CapsuleGeometry(0.19, d.length() * 0.66, 6, 14), paint(i % 6 < 3 ? 0xf08a24 : 0xf3bd3a), ...a.clone().add(b).multiplyScalar(0.5).toArray()); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
  tube(p, pts.map(q => [q[0], 0.0, q[2]]), 0.07, matte(0x2b313a), { curve: 'catmullrom', n: 180 });
  const boat = grp(p, 6.2, 0.05, -3.6); boat.rotation.y = 0.35; const white = paint(0xf6f4ee, { roughness: 0.3 });
  M.slabShape(boat, [[-1.75, 0.02], [1.35, 0.02], [1.9, 0.2, 2.25, 0.82], [-1.95, 0.72], [-1.9, 0.25, -1.75, 0.02]], 1.5, paint(0xc4483a, { clearcoat: 0.8 }), { bevel: 0.3 });
  M.slabShape(boat, [[-1.98, 0.72], [2.27, 0.82], [2.25, 0.96], [-1.98, 0.86]], 1.56, white, { bevel: 0.05 });
  M.slabShape(boat, [[0.0, 0.9], [1.25, 0.9], [1.05, 1.85], [0.95, 1.95, 0.8, 1.95], [0.05, 1.95]], 0.95, white, { bevel: 0.08 });
  for (const z of [0.49, -0.49]) for (const x of [0.2, 0.62]) box(boat, 0.3, 0.3, 0.04, matte(0x6fa9c8, { roughness: 0.08, metalness: 0.3 }), x, 1.58, z, 0.05);
  box(boat, 0.05, 0.3, 0.7, matte(0x6fa9c8, { roughness: 0.08 }), 1.18, 1.56, 0, 0.01); line(boat, [0.4, 1.95, 0], [0.4, 2.75, 0], metal(), 0.03); box(boat, 0.34, 0.22, 0.02, matte(0xc4352c), 0.58, 2.6, 0, 0.005);
  for (let i = 0; i < 8; i++) for (const z of [-0.72, 0.72]) line(boat, [-1.8 + i * 0.5, 0.92, z], [-1.8 + i * 0.5, 1.24, z], metal(), 0.018); for (const z of [-0.72, 0.72]) line(boat, [-1.8, 1.24, z], [1.7, 1.26, z], metal(), 0.022);
  lathe(boat, [[0.001, 0], [0.34, 0], [0.38, 0.08], [0.38, 0.52], [0.3, 0.62], [0.001, 0.62]], paint(0xf3bd3a), -0.75, 0.9, 0); for (const y of [1.02, 1.38]) torus(boat, 0.39, 0.025, metal(), -0.75, y, 0).rotation.x = H;
  torus(boat, 0.18, 0.055, paint(0xf08a24), -0.1, 1.45, 0.5);
  tube(p, [[5.3, 1.1, -3.3], [4.2, 1.5, -2.6], [2.8, 0.9, -1.9], [1.8, 0.12, -1.7]], 0.12, matte(0x2b313a), { n: 60 });
  M.rock(p, -8.6, 0.3, 3.4, 1.0, 0x8d8a80); M.rock(p, -7.4, 0.2, 4.4, 0.6, 0x9b968b); M.rock(p, 9.2, 0.3, 3.6, 0.9, 0x8d8a80);
  for (const [x, z] of [[-4, 4.2], [-2.4, 4.9], [3.2, 4.4], [5.0, 5.1]]) A.pebble(p, x, 0.45, z, 0.22);
  return { oil: [-0.9, 0.1, -1.7], fence: [-4.7, 0.2, -1.8], boat: [6.2, 1.8, -3.4], sea: [-6, 0.05, -5], beach: [1, 0.45, 4.4], hose: [3.8, 1.4, -2.4] };
};
// ── 볍씨 고르기
const riceSeed = p => {
  const R = 2.5, b = grp(p, 0, 0, 0);
  od(cyl(b, R - 0.08, R - 0.2, 1.5, tr(0x8fd0ea, 0.3), 0, 0.82, 0), 2); od(cyl(b, R - 0.08, R - 0.08, 0.012, tr(0xcdeefa, 0.35), 0, 1.58, 0), 3);
  const husk = (x, y, z, i, s = 1) => { const m = ball(b, x, y, z, 0.17 * s, 0.085 * s, 0.085 * s, matte([0xe0b44a, 0xd3a238, 0xeac562][i % 3], { emissive: 0x5a430c, emissiveIntensity: 0.35 })); m.rotation.set(0.3 * (seed(i) - 0.5), seed(i + 1) * PI, 0.4 * (seed(i + 2) - 0.5)); };
  N(560, i => { const a = i * 2.39996, f = sqrt((i + 0.5) / 560), r = (R - 0.45) * f; husk(r * cos(a), 0.16 + 0.42 * (1 - f) * seed(i + 4) + 0.06 * seed(i), r * sin(a), i); });
  N(70, i => { const a = i * 2.39996 + 1, r = (R - 0.4) * sqrt((i + 0.5) / 70); husk(r * cos(a), 1.6 + 0.04 * seed(i), r * sin(a), i + 1, 0.95); });
  vessel(b, [[0, 0.02], [R - 0.22, 0.02], [R - 0.05, 0.2], [R, 2.1], [R + 0.1, 2.2]], { o: 0.12, lip: 0.06 });
  return { float: [-0.9, 1.65, 1.4], sink: [0.7, 0.35, 1.9], water: [-1.8, 0.95, 1.6], basin: [2.5, 1.9, 0] };
};
// ── 사금 채취 접시
const goldPan = p => {
  const g = grp(p, 0, 0.1, 0); g.rotation.x = 0.1;
  const m = metal(0x5c646b, { roughness: 0.55, side: THREE.DoubleSide });
  lathe(g, [[0, 0], [1.7, 0.02], [2.75, 0.95], [2.92, 1.0], [2.9, 1.06], [2.7, 1.02], [1.66, 0.14], [0, 0.12]], m);
  for (const [y, r] of [[0.42, 2.06], [0.62, 2.29], [0.82, 2.52]]) { const t = mesh(g, new THREE.TorusGeometry(r, 0.035, 10, 80, PI * 0.8), metal(0x6f7880), 0, y, 0); t.rotation.set(H, 0, PI * 1.1); }
  N(2300, i => { const a = seed(i) * 2 * PI, r = 1.85 * sqrt(seed(i + 9000)); const x = r * cos(a) * 0.95, z = r * sin(a) * 0.62 + 0.55; ball(g, x, 0.16 + Math.max(0, hypot(x, z) - 1.65) * 0.83 + 0.07 * seed(i + 5) * (1 - r / 2), z, 0.04, 0.03, 0.04, matte([0x6b5a42, 0x9a8260, 0x4d4438, 0xb8a078][i % 4])); });
  const gold = metal(0xffc21f, { roughness: 0.2, emissive: 0x6b4a00, emissiveIntensity: 0.5 });
  [[-0.6, -0.4, 0.13], [-0.15, -0.55, 0.09], [0.3, -0.38, 0.15], [0.72, -0.5, 0.08], [-0.95, -0.15, 0.07], [0.05, -0.2, 0.07], [1.0, -0.2, 0.1]].forEach(([x, z, s], i) => M.lumpy(g, x, 0.19, z, s, gold, { k: i, sq: [1.2, 0.6, 1] }));
  const w = mesh(g, new THREE.CircleGeometry(2.2, 72), tr(0x8fd0ea, 0.28), 0, 0.55, 0); w.rotation.x = -H; od(w, 3); hush(w);
  return { gold: [0.3, 0.3, -0.3], sand: [-0.5, 0.35, 1.2], water: [1.6, 0.6, 0.1], pan: [-2.85, 1.1, 0] };
};
// ── 재결정: 뜨거운 용액과 거름
const recrHot = p => {
  const top = hotplate(p); const b = beaker(p, 0, top, 0, { r: 1.35, h: 2.7, marks: true }); pool(b, 1.29, 0.07, 2.0, { color: 0x2f86d8, top: 0x8fc4f0, opacity: 0.6 });
  S.rodStick(p, [-0.3, top + 0.3, 0.2], [1.6, top + 3.9, 0.2], 0.08);
  steam(p, -0.2, top + 2.4, 0, 10, 0.85, 0xb7c4cc);
  return { solution: [0, top + 1.1, 1.3], rod: [1.45, top + 3.6, 0.2], heat: [-1.4, 0.3, 1.4], beaker: [-1.35, top + 2.2, 0], steam: [-0.3, top + 3.8, 0] };
};
const recrFilter = p => {
  ringFunnel(p, 0, 3.25, 'crystal', 0x2f86d8);
  const b = beaker(p, 0.22, 0, 0, { r: 1.0, h: 2.2, marks: true }); pool(b, 0.94, 0.07, 1.15, { color: 0x2f86d8, top: 0x8fc4f0, opacity: 0.6 });
  K.stream(p, [[0.06, 2.52, 0], [0.14, 1.8, 0], [0.18, 1.15, 0]], 0.035, 0x4f9ae0);
  return { crystal: [0.1, 3.75, 0.4], paper: [-0.72, 4.15, 0.4], filtrate: [-0.2, 0.65, 1.0], funnel: [-0.5, 3.6, 0.3] };
};
// ── 크로마토그래피
const chrom = after => p => {
  const b = beaker(p, 0, 0, 0, { r: 1.75, h: 4.7, marks: false, spout: false });
  pool(b, 1.69, 0.07, 0.62, { color: 0x8fd0ea, top: 0xcdeefa, opacity: 0.3 });
  const u = [0.2, 0.4, 0.6, 0.8], BL = '#1f55c4', RD = '#d8323c', YE = '#eeb800', base = 0.16;
  const spots = after ? [[u[0], 0.66, BL], [u[0], 0.34, YE], [u[1], 0.66, BL], [u[2], 0.5, RD], [u[3], 0.34, YE]] : [[u[0], base, '#14503c', 0.06, 1], [u[1], base, BL, 0.06, 1], [u[2], base, RD, 0.06, 1], [u[3], base, YE, 0.06, 1]];
  const s = M.strip(p, 0, 0.3, 0.1, { w: 2.2, h: 4.5, spots, line: base, front: after ? 0.87 : 0 });
  od(cyl(p, 1.86, 1.86, 0.1, tr(0xbfdfee, 0.45), 0, 4.98, 0), 7); hoop(p, 0, 4.98, 0, 1.86, 0.04, tr(0x7fb0c5, 0.95)); cyl(p, 0.2, 0.26, 0.3, tr(0x9fc8da, 0.8), 0, 5.18, 0);
  S.rodStick(p, [-1.6, 4.84, 0.1], [1.6, 4.84, 0.1], 0.07); box(p, 2.3, 0.18, 0.18, paint(0x2f6b4a), 0, 4.82, 0.1, 0.05);
  const out = { paper: s.at(1, 0.6), line: s.at(0, base), lineR: s.at(1, base), front: s.at(1, 0.87), front0: s.at(0, 0.87), solvent: [-1.2, 0.35, 1.2], level: [1.75, 0.62, 0], beaker: [-1.75, 3.6, 0] };
  u.forEach((v, i) => { out['s' + i] = s.at(v, base); });
  if (after) { out.blue = s.at(u[0], 0.66); out.yellow = s.at(u[0], 0.34); out.blueA = s.at(u[1], 0.66); out.redB = s.at(u[2], 0.5); out.yellowC = s.at(u[3], 0.34); }
  return out;
};
const chromView = { elev: 0.05, turn: 0, view: [6, 7], look: [0, 2.6, 0], px: 190, ground: 0.2 };
const chromLanes = lanes => p => {
  const b = beaker(p, 0, 0, 0, { r: 1.75, h: 4.7, marks: false, spout: false });
  pool(b, 1.69, 0.07, 0.62, { color: 0x8fd0ea, top: 0xcdeefa, opacity: 0.3 });
  const n = lanes.length, u = lanes.map((_, i) => (i + 1) / (n + 1)), base = 0.16;
  const spots = lanes.flatMap((list, i) => list.map(([v, c]) => [u[i], v, c, 0.11]));
  const s = M.strip(p, 0, 0.3, 0.1, { w: 2.2, h: 4.5, spots, line: base, front: 0.87 });
  od(cyl(p, 1.86, 1.86, 0.1, tr(0xbfdfee, 0.45), 0, 4.98, 0), 7); hoop(p, 0, 4.98, 0, 1.86, 0.04, tr(0x7fb0c5, 0.95)); cyl(p, 0.2, 0.26, 0.3, tr(0x9fc8da, 0.8), 0, 5.18, 0);
  S.rodStick(p, [-1.6, 4.84, 0.1], [1.6, 4.84, 0.1], 0.07); box(p, 2.3, 0.18, 0.18, paint(0x2f6b4a), 0, 4.82, 0.1, 0.05);
  const out = { line: s.at(0, base), lineR: s.at(1, base), paper: s.at(1, 0.6), level: [1.75, 0.62, 0], bottom: [0, 0, 1.75] };
  u.forEach((v, i) => { out['l' + i] = s.at(v, base); });
  return out;
};
const DK = '#233f8f', PK = '#c22b48', YL = '#b87f00';
const sepX = p => {
  stand(p, -2.1, 0, { h: 7.6, ringY: 5.15, rx: 2.1, rr: 0.98 });
  const g = K.sepFunnel(p, 0, 2.2, 0, { water: 2.25, oil: 3.3 });
  g.traverse(o => { const m = o.material; if (!m || !m.color) return; const h = m.color.getHex(); if (h !== 0x55b4e6 && h !== 0xf0b417) return; o.material = m.clone(); o.material.color.setHex(h === 0x55b4e6 ? 0xc9466b : 0x8fd0ee); });
  const b = beaker(p, 0, 0, 0, { r: 0.95, h: 1.9, marks: true });
  return { top: [0.75, 5.0, 0.5], bottom: [0.55, 3.9, 0.6], tap: [0.3, 2.72, 0.45] };
};
const layersXY = p => {
  const b = beaker(p, 0, 0, 0, { r: 1.7, h: 4.3, marks: false });
  M.layer(b, 1.64, 0.09, 1.7, 0x2f8fd0, 0.62, 0x9fd6ee);
  M.layer(b, 1.64, 1.7, 3.3, 0xf0c030, 0.45, 0xfbe58a);
  box(b, 0.95, 0.75, 0.9, matte(0xb9854f), -0.45, 3.38, 0.35, 0.08);
  box(b, 0.95, 0.75, 0.9, matte(0x8d5aa8), 0.4, 1.7, 0.45, 0.08);
  return { x: [-0.45, 3.5, 0.85], y: [0.4, 1.7, 0.95], p: [1.2, 2.6, 1.1], q: [1.2, 0.8, 1.1] };
};
// ── 잉크 색소 띠
const inkRing = p => {
  lathe(p, [[0, 0.03], [2.5, 0.03], [2.6, 0.1], [2.62, 0.42], [2.68, 0.43], [2.66, 0.05], [2.5, 0]], tr(0xb9dcea, 0.5, { side: THREE.DoubleSide }), 0, 0, 0);
  const t = M.canvasTex(1024, 1024, (g, w) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, w); const ring = (r0, r1, c) => { for (let i = 0; i < 360; i += 1) { const a = i * PI / 180, k = 1 + 0.07 * sin(a * 5 + r1 * 0.03) + 0.04 * sin(a * 11 + r1 * 0.07); const q = g.createLinearGradient(512 + r0 * k * cos(a), 512 + r0 * k * sin(a), 512 + r1 * k * cos(a), 512 + r1 * k * sin(a)); q.addColorStop(0, c + '00'); q.addColorStop(0.35, c); q.addColorStop(0.75, c); q.addColorStop(1, c + '00'); g.strokeStyle = q; g.lineWidth = 9; g.beginPath(); g.moveTo(512 + r0 * k * cos(a), 512 + r0 * k * sin(a)); g.lineTo(512 + r1 * k * cos(a), 512 + r1 * k * sin(a)); g.stroke(); } }; ring(50, 190, '#7a3f8f'); ring(170, 290, '#d8405a'); ring(275, 395, '#1f7fc4'); ring(380, 470, '#eeb800'); g.fillStyle = '#2b2530'; g.beginPath(); g.arc(512, 512, 34, 0, 7); g.fill(); });
  const d = mesh(p, new THREE.CircleGeometry(2.35, 96), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), 0, 0.12, 0); d.rotation.x = -H; hush(d);
  K.dropper(p, 2.75, 0.12, 1.2, { fill: 0.9, color: 0x3fa0d8, rot: -0.55, s: 0.75 });
  return { center: [0, 0.14, 0], r0: [0.55, 0.14, 0], r1: [1.1, 0.14, 0], r2: [1.65, 0.14, 0], r3: [2.1, 0.14, 0], paper: [-1.6, 0.14, 1.5] };
};
// ── 도핑 검사 시료
const doping = p => {
  const xs = rack(p, 5, { gap: 1.1 }), out = {};
  xs.forEach((x, i) => { testTube(p, x, 0.25, 0, { level: 1.5, h: 2.6, r: 0.34, color: [0xf2d46a, 0xeecb55, 0xf6dd7e, 0xe9c04a, 0xf2d46a][i], opacity: 0.8 }); cyl(p, 0.39, 0.39, 0.3, paint(0x2f6b4a), x, 2.98, 0); box(p, 0.34, 0.6, 0.02, matte(0xfffdf6), x, 1.95, 0.35, 0.005); for (let k = 0; k < 4; k++) box(p, 0.24, 0.025 + 0.02 * ((i + k) % 2), 0.01, matte(0x26241f), x, 1.77 + k * 0.11, 0.365, 0.002); out['t' + i] = [x, 3.15, 0]; });
  for (const [x, c, i] of [[3.85, 0xc4352c, 0], [5.2, 0x2f6fb8, 1]]) { const g = grp(p, x, 0, 0.2); pool(g, 0.48, 0.08, 1.15, { color: 0xf2d46a, top: 0xfbe9a4, opacity: 0.78 }); vessel(g, [[0, 0.02], [0.52, 0.02], [0.56, 0.1], [0.56, 1.5], [0.34, 1.82], [0.34, 2.0]], { o: 0.2 }); cyl(g, 0.45, 0.45, 0.48, paint(c), 0, 2.15, 0); box(g, 0.55, 0.5, 0.02, matte(0xfffdf6), 0, 0.75, 0.57, 0.005); out['b' + i] = [x, 2.5, 0.2]; }
  return out;
};
// ── 모래와 소금이 섞인 것
const saltSand = p => {
  K.plate(p, 0, 0, 2.3, 0xf4f0e4);
  K.mix(p, 0, 0.04, 0, 1.55, 0.75, [['salt', 620], ['sand', 800]]);
  S.spoon(p, 2.55, 0.05, 1.2, { rot: [0, -0.4, 0], len: 1.6, s: 1 });
  return { mix: [0, 0.6, 0.9], plate: [-2.2, 0.3, 0.4] };
};
// ── 스타이로폼과 모래 분리
const styro = p => {
  const b = beaker(p, 0, 0, 0, { r: 1.7, h: 3.4, marks: false });
  pool(b, 1.64, 0.07, 2.5, { color: 0x6fc3ea, top: 0xbfe6f6, opacity: 0.32 });
  K.heap(p, 'sand', 0, 0.09, 0, 1.55, 0.6, 1500);
  const white = matte(0xffffff, { roughness: 0.9, emissive: 0xffffff, emissiveIntensity: 0.18 });
  N(95, i => { const a = i * 2.39996, r = 1.48 * sqrt((i + 0.5) / 95); ball(p, r * cos(a), 2.5 + 0.1 * seed(i) + 0.14 * seed(i + 3) * (i % 3 === 0), r * sin(a), 0.14, 0.14, 0.14, white); });
  S.rodStick(p, [0.5, 1.1, 0.2], [1.9, 4.3, 0.2], 0.08);
  return { foam: [-0.9, 2.65, 1.0], sand: [-0.6, 0.4, 1.4], water: [-1.2, 1.55, 1.2], rod: [1.75, 3.95, 0.2] };
};
// ── 증발 접시
const evap = p => {
  const top = hotplate(p); K.evapDish(p, 0, top, 0, { r: 1.45, water: 0.24, salt: 520 });
  const white = matte(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.25 });
  N(260, i => { const a = i * 2.39996, q = 0.9 + 0.2 * seed(i), yy = 0.26 + 0.2 * seed(i + 2); const k = box(p, 0.07, 0.07, 0.07, white, q * cos(a), top + yy, q * sin(a), 0.01); k.rotation.set(seed(i) * 3, seed(i + 1) * 3, 0); });
  N(14, i => { const a = i * 2.39996, q = 0.6 * sqrt((i + 0.5) / 14), s = 0.04 + 0.04 * seed(i); od(ball(p, q * cos(a), top + 0.26, q * sin(a), s, s * 0.7, s, tr(0xffffff, 0.8)), 6); });
  steam(p, -0.1, top + 0.9, 0, 9, 0.85, 0xb7c4cc);
  return { dish: [-1.5, top + 0.65, 0.2], salt: [0.8, top + 0.4, 0.7], water: [-0.2, top + 0.3, 0.3], heat: [-1.4, 0.3, 1.4] };
};
// ── 실에 매단 금속 조각 넷
const hang = p => {
  const m = metal(0x9aa5af), dk = paint(0x46534c);
  for (const x of [-4.1, 4.1]) { box(p, 1.1, 0.18, 1.4, dk, x, 0.09, 0, 0.06); cyl(p, 0.08, 0.08, 4.4, m, x, 2.3, 0); }
  line(p, [-4.3, 4.3, 0], [4.3, 4.3, 0], m, 0.07);
  const out = {};
  [[-2.7, 0xc9d0d8, 0.62], [-0.9, 0x767e88, 0.5], [0.9, 0xc27a4c, 0.46], [2.7, 0xd2a93f, 0.55]].forEach(([x, c, r], i) => { line(p, [x, 4.3, 0], [x, 2.3 + r * 0.8, 0], matte(0x6b5a38), 0.016); M.lumpy(p, x, 2.3, 0, r, new THREE.MeshStandardMaterial({ color: c, metalness: 0.82, roughness: 0.36, flatShading: true }), { k: i * 1.7 + 1, sq: [1, 1.05, 1] }); torus(p, 0.08, 0.022, m, x, 2.34 + r * 0.95, 0); out['m' + i] = [x, 2.3, r]; out['t' + i] = [x, 4.45, 0]; });
  return out;
};

// ── 낱 기구
const lStand = (p, x, z) => { box(p, 1.5, 0.16, 1.1, paint(0x3f4a52), x, 0.08, z, 0.05); cyl(p, 0.06, 0.06, 5.2, metal(), x - 0.45, 2.7, z); };
const standShot = p => {
  const g = grp(p, 0, 0, 0); box(g, 2.4, 0.2, 1.5, paint(0x3f4a52, { roughness: 0.4 }), 0.3, 0.1, 0, 0.07); cyl(g, 0.075, 0.075, 5.6, metal(), -0.55, 2.9, 0); ball(g, -0.55, 5.7, 0, 0.09, 0.07, 0.09, metal()); cyl(g, 0.14, 0.14, 0.12, metal(), -0.55, 0.26, 0, 6);
  for (const y of [4.6, 2.5]) { box(g, 0.34, 0.34, 0.34, paint(0x2f6b4a), -0.55, y, 0, 0.07); const s = cyl(g, 0.05, 0.05, 0.3, metal(), -0.55, y, 0.3); s.rotation.x = H; const k = cyl(g, 0.14, 0.14, 0.08, matte(0x26241f), -0.55, y, 0.47, 12); k.rotation.x = H; }
  line(g, [-0.4, 4.6, 0], [0.9, 4.6, 0], metal(), 0.055); for (const s of [-1, 1]) { tube(g, [[0.9, 4.6, 0], [1.2, 4.6, s * 0.34], [1.6, 4.6, s * 0.36], [1.82, 4.6, s * 0.14]], 0.055, metal()); tube(g, [[1.5, 4.6, s * 0.36], [1.75, 4.6, s * 0.18]], 0.085, matte(0x8a3f2c)); } const ks = cyl(g, 0.11, 0.11, 0.09, matte(0x26241f), 0.95, 4.6, 0.4, 12); ks.rotation.x = H; line(g, [0.95, 4.6, 0], [0.95, 4.6, 0.4], metal(), 0.03);
  line(g, [-0.4, 2.5, 0], [0.45, 2.5, 0], metal(), 0.05); torus(g, 0.62, 0.06, metal(), 1.05, 2.5, 0).rotation.x = H;
  return { clamp: [1.6, 4.6, 0.36], ring: [1.67, 2.5, 0], rod: [-0.55, 3.6, 0], boss: [-0.55, 4.6, 0.5], base: [1.2, 0.2, 0.75] };
};
const thermoShot = p => {
  const t = M.glassThermo(p, 0, 0, 0, { len: 4.6, val: 0.45, s: 1.5 });
  return { bulb: t.bulb, top: t.top, column: t.mid };
};
const tubeSet = p => {
  lStand(p, -0.9, -0.4);
  testTube(p, 0.45, 0.9, 0, { level: 1.1, h: 3.0, r: 0.44, color: 0x8fd0ea, opacity: 0.7 });
  N(7, i => { const m = mesh(p, new THREE.DodecahedronGeometry(0.075, 0), matte(0xf4efe2, { flatShading: true }), 0.45 + 0.24 * cos(i * 2.4) * seed(i + 1), 1.02 + 0.05 * seed(i), 0.24 * sin(i * 2.4)); m.rotation.set(i, i * 2, 0); });
  lathe(p, [[0.001, 0], [0.38, 0], [0.4, 0.04], [0.5, 0.42], [0.47, 0.46], [0.001, 0.46]], matte(G.G.stopper, { roughness: 0.85 }), 0.45, 3.75, 0);
  od(tube(p, [[0.45, 3.5, 0], [0.45, 4.6, 0], [0.55, 4.88, 0], [0.85, 4.95, 0], [1.9, 4.95, 0]], 0.1, tr(0xbfdfee, 0.6), { n: 70 }), 11);
  rubber(p, [[1.8, 4.95, 0], [2.4, 4.9, 0], [2.9, 4.4, 0], [3.0, 3.6, 0]], 0.14);
  line(p, [-1.35, 3.0, -0.4], [0.0, 3.0, 0], metal(), 0.055); box(p, 0.3, 0.3, 0.3, paint(0x2f6b4a), -1.35, 3.0, -0.4, 0.06); torus(p, 0.47, 0.065, matte(0x8a3f2c), 0.45, 3.0, 0).rotation.x = H;
  return { tube: [0.0, 2.2, 0.4], stopper: [0.9, 4.0, 0.2], glass: [1.4, 4.95, 0], hose: [2.9, 4.4, 0], chips: [0.45, 1.05, 0.4], liquid: [0.8, 1.7, 0.4] };
};
const lampSet = p => {
  lamp(p, 0, 0, 0, { s: 0.95, fh: 0.8 }); const t = tripod(p, 0, 0, { h: 2.75, r: 1.25 });
  const b = beaker(p, 0, t.top, 0, { r: 0.95, h: 2.2, marks: true }); pool(b, 0.89, 0.07, 1.4, { color: 0x8fd0ea, top: 0xcdeefa, opacity: 0.4 });
  lStand(p, -2.0, -0.7); line(p, [-2.45, 5.0, -0.7], [0.1, 5.0, 0], metal(), 0.05); box(p, 0.3, 0.3, 0.3, paint(0x2f6b4a), -2.45, 5.0, -0.7, 0.06); box(p, 0.26, 0.2, 0.26, matte(0x8a3f2c), 0.15, 5.0, 0, 0.05);
  const th = M.glassThermo(p, 0.15, t.top + 0.35, 0.05, { len: 2.9, val: 0.4 });
  lamp(p, 2.6, 0, 0.9, { lit: false, cap: false, s: 0.0001 });
  return { flame: [0, 2.15, 0.2], lamp: [-0.8, 0.5, 0.5], gauze: [1.3, t.top, 0], tripod: [1.45, 1.2, 0], beaker: [0.95, t.top + 0.5, 0.2], water: [-0.3, t.top + 0.9, 0.9], thermo: [0.15, th.top[1] - 0.3, 0] };
};
const boilBeakers = p => {
  const out = {};
  for (const [x, s] of [[-2.7, 'A'], [2.7, 'B']]) {
    const top = hotplate(grp(p, x, 0, 0)); const b = beaker(p, x, top, 0, { r: 1.2, h: 2.6, marks: true }); pool(b, 1.14, 0.07, 1.6, { color: 0x6fbfe8, top: 0xcdeefa, opacity: 0.4 });
    M.bubblesIn(p, x, top + 0.2, top + 1.5, 0.1, 0.85, 34, 0.075); steam(p, x - 0.1, top + 2.0, 0, 9, 0.8, 0xb7c4cc); M.iceBits; N(7, i => { const m = mesh(p, new THREE.DodecahedronGeometry(0.075, 0), matte(0xf4efe2, { flatShading: true }), x + 0.7 * cos(i * 2.4) * seed(i + 1), top + 0.14, 0.7 * sin(i * 2.4)); m.rotation.set(i, i * 2, 0); });
    lStand(p, x - 1.6, -0.8); line(p, [x - 2.05, top + 3.3, -0.8], [x, top + 3.3, 0], metal(), 0.05); box(p, 0.3, 0.3, 0.3, paint(0x2f6b4a), x - 2.05, top + 3.3, -0.8, 0.06); box(p, 0.26, 0.2, 0.26, matte(0x8a3f2c), x + 0.05, top + 3.3, 0, 0.05);
    const th = M.glassThermo(p, x + 0.05, top + 0.45, 0.05, { len: 3.4, val: 0.68 });
    Object.assign(out, { ['thermo' + s]: [x + 0.05, th.top[1] - 0.3, 0], ['beaker' + s]: [x + 1.2, top + 1.0, 0], ['liquid' + s]: [x - 0.4, top + 0.8, 1.1], ['heat' + s]: [x - 1.0, 0.3, 1.3] });
  }
  return out;
};
const boilAmount = p => {
  const out = {};
  for (const [x, s, lv] of [[-2.7, 'A', 0.86], [2.7, 'B', 1.66]]) {
    const top = hotplate(grp(p, x, 0, 0)); const b = beaker(p, x, top, 0, { r: 1.2, h: 2.6, marks: true }); pool(b, 1.14, 0.07, lv, { color: 0x6fbfe8, top: 0xcdeefa, opacity: 0.4 });
    M.bubblesIn(p, x, top + 0.2, top + lv - 0.1, 0.1, 0.85, lv > 1 ? 34 : 18, 0.075); steam(p, x - 0.1, top + lv + 0.4, 0, 9, 0.8, 0xb7c4cc); M.iceBits; N(7, i => { const m = mesh(p, new THREE.DodecahedronGeometry(0.075, 0), matte(0xf4efe2, { flatShading: true }), x + 0.7 * cos(i * 2.4) * seed(i + 1), top + 0.14, 0.7 * sin(i * 2.4)); m.rotation.set(i, i * 2, 0); });
    lStand(p, x - 1.6, -0.8); line(p, [x - 2.05, top + 3.3, -0.8], [x, top + 3.3, 0], metal(), 0.05); box(p, 0.3, 0.3, 0.3, paint(0x2f6b4a), x - 2.05, top + 3.3, -0.8, 0.06); box(p, 0.26, 0.2, 0.26, matte(0x8a3f2c), x + 0.05, top + 3.3, 0, 0.05);
    const th = M.glassThermo(p, x + 0.05, top + 0.45, 0.05, { len: 3.4, val: 0.68 });
    Object.assign(out, { ['thermo' + s]: [x + 0.05, th.top[1] - 0.3, 0], ['beaker' + s]: [x + 1.2, top + 1.0, 0], ['liquid' + s]: [x - 0.4, top + lv * 0.5, 1.1], ['level' + s]: [x - 1.2, top + lv, 0], ['heat' + s]: [x - 1.0, 0.3, 1.3] });
  }
  return out;
};
const sodaBlank = p => {
  const out = {};
  [[-4.05, false, true], [-1.35, false, false], [1.35, true, true], [4.05, true, false]].forEach(([x, warm, shut], i) => { sodaOne(p, x, warm, shut, 0); out['t' + i] = [x, 3.75, 0.3]; out['b' + i] = [x, 0.1, 1.0]; out['s' + i] = [x + 0.42, 1.5, 0.3]; });
  return out;
};

export const SCENES = {
  'open': one(opener, { view: [10.4, 10.2], look: [0, 2.1, 0.4], elev: 0.42, turn: 0, px: 180, bleed: true, ground: 0.18 }),
  'pure-ring': front(ring, { view: [5, 4.4], look: [0, 1.1, 0], elev: 0.28, px: 150 }),
  'pure-salt': front(salt, { view: [6.4, 4], look: [-0.4, 0.4, 0], elev: 0.5, px: 150 }),
  'pure-water': front(water, { view: [4, 4], look: [0, 1.2, 0], px: 160 }),
  'pure-air': front(air, { view: [4.6, 7.4], look: [0, 2.4, 0], px: 150 }),
  'mix-milk': front(milk, { view: [7, 4.8], look: [0.8, 1.4, 0], px: 150, elev: 0.16, turn: -0.2 }),
  'mix-seawater': front(seawater, { view: [4.4, 5], look: [0, 1.6, 0], px: 150 }),
  'mix-granite': front(granite, { view: [5.6, 4], look: [0, 1.0, 0], elev: 0.3, px: 150 }),
  'mix-juice': front(juice, { view: [7, 5.6], look: [0.7, 1.7, 0], elev: 0.18, px: 150 }),
  'boil': one(boil, { view: [8, 9.2], look: [0.3, 3.2, 0], elev: 0.12, turn: -0.1, px: 160 }),
  'boil-pair': one(boilPair, { view: [15, 9.2], look: [0.3, 3.2, 0], elev: 0.12, turn: -0.06, px: 140 }),
  'cool': one(cool, { view: [8, 8], look: [0.4, 2.7, 0], elev: 0.14, turn: -0.1, px: 160 }),
  'cool-pair': one(coolPair, { view: [14.4, 8], look: [0.4, 2.7, 0], elev: 0.14, turn: -0.06, px: 140 }),
  'melt': one(melt, { view: [8, 9.4], look: [0.3, 3.3, 0], elev: 0.12, turn: -0.1, px: 160 }),
  'cooker': one(cooker, { view: [8, 6.6], look: [0, 2.4, 0], elev: 0.22, turn: -0.2, px: 160 }),
  'mountain': one(mountain, { view: [11.4, 7.6], look: [0, 1.3, 0], elev: 0.13, turn: 0, px: 160, bleed: true, ground: 0 }),
  'road': one(road, { view: [11, 6.4], look: [-0.6, 1.3, 0], elev: 0.3, turn: -0.16, px: 165, bleed: true }),
  'antifreeze': one(antifreeze, { view: [12.4, 9], look: [-0.2, 2.0, 0], elev: 0.42, turn: 0.42, px: 140 }),
  'fuse': one(fuse, { view: [7.6, 5], look: [0, 0.6, 0], elev: 0.55, turn: -0.14, px: 160 }),
  'solder': one(solder, { view: [8, 6.8], look: [-0.2, 1.2, 0], elev: 0.48, turn: -0.2, px: 160 }),
  'weigh': front(weigh, { view: [6, 4.6], look: [0, 1.1, 0], elev: 0.3, turn: -0.18, px: 170 }),
  'cyl-before': one(cylBefore, cylView),
  'cyl-after': one(cylAfter, cylView),
  'cyl-q30': one(cylAt(30, false), cylView),
  'cyl-q45': one(cylAt(45, true), cylView),
  'cyl-ex40': one(cylAt(40, false), cylView),
  'cyl-ex50': one(cylAt(50, true), cylView),
  'same-volume': front(sameVol, { view: [10, 4.4], look: [0, 0.9, 0], elev: 0.2, px: 140 }),
  'same-mass': front(sameMass, { view: [9.4, 4.4], look: [0, 0.8, 0], elev: 0.2, px: 140 }),
  'hang': front(hang, { view: [11.4, 7], look: [0, 2.3, 0], elev: 0.12, px: 130, ground: 0 }),
  'tower': one(tower, towerView),
  'ice-water': front(iceShot(false), { view: [4.6, 4.6], look: [0, 1.4, 0], elev: 0.14, px: 170 }),
  'ice-ethanol': front(iceShot(true), { view: [4.6, 4.6], look: [0, 1.4, 0], elev: 0.14, px: 170 }),
  'balloons': front(balloons, { view: [9, 7.4], look: [0, 2.8, 0], elev: 0.14, px: 140 }),
  'room-lng': one(room('lng'), roomView),
  'room-lpg': one(room('lpg'), roomView),
  'room-blank': one(room('q'), roomView),
  'crown': one(crown, { view: [8, 7], look: [0, 2.3, 0], elev: 0.22, turn: -0.08, px: 160 }),
  'saturated': front(saturated, { view: [11.4, 5], look: [0, 1.3, 0], elev: 0.24, px: 140 }),
  'tube-hot': one(saltTube(false), { view: [7.6, 8], look: [0.5, 2.7, 0], elev: 0.12, turn: -0.08, px: 160 }),
  'tube-cold': one(saltTube(true), { view: [7.6, 7.4], look: [0.5, 2.3, 0], elev: 0.12, turn: -0.08, px: 160 }),
  'soda': front(soda, { view: [12.4, 5.6], look: [0, 1.9, 0], elev: 0.14, px: 140 }),
  'aquarium': one(aquarium, { view: [15.4, 7], look: [-0.5, 2.2, 0], elev: 0.14, turn: -0.08, px: 120, bleed: true }),
  'filter': one(filter, { view: [8, 8.4], look: [0, 3.3, 0], elev: 0.12, turn: -0.08, px: 160 }),
  'sep-funnel': one(sep, { view: [6.4, 9], look: [-0.5, 3.8, 0], elev: 0.1, turn: 0, px: 160 }),
  'distill': one(distill, { view: [15, 10], look: [3.0, 3.3, 0], elev: 0.12, turn: -0.04, px: 130 }),
  'distill-simple': one(distillSmall, { view: [10.4, 8.4], look: [0, 3.1, 0], elev: 0.13, turn: -0.05, px: 150 }),
  'oil-tower': one(oilTower, { view: [14, 13.6], look: [-1.4, 5.3, 0], elev: 0.14, turn: -0.04, px: 115, ground: 0 }),
  'sojut': one(sojutOut, { view: [10, 8.6], look: [0.6, 3.0, 0], elev: 0.2, turn: -0.08, px: 150 }),
  'sojut-cut': one(sojutCut, { view: [10, 9], look: [0.6, 3.2, 0], elev: 0.13, turn: 0, px: 160 }),
  'dropper-oil': front(dropperOil, { view: [6, 8.4], look: [0.2, 2.9, 0], elev: 0.2, px: 160, ground: 0 }),
  'oil-fence': one(oilFence, { view: [16, 8.4], look: [0, 0.9, -0.8], elev: 0.46, turn: 0, px: 110, bleed: true }),
  'rice': front(riceSeed, { view: [6.4, 4.8], look: [0, 1.0, 0], elev: 0.32, px: 160 }),
  'gold-pan': front(goldPan, { view: [7, 5.4], look: [0, 0.6, 0], elev: 0.82, px: 160 }),
  'recr-hot': one(recrHot, { view: [7, 7.4], look: [0, 2.6, 0], elev: 0.16, turn: -0.12, px: 160 }),
  'recr-filter': one(recrFilter, { view: [7, 7], look: [-0.6, 2.7, 0], elev: 0.12, turn: -0.08, px: 160 }),
  'evap': one(evap, { view: [6.4, 5.6], look: [0, 1.7, 0], elev: 0.36, turn: -0.2, px: 160 }),
  'chrom-before': one(chrom(false), chromView),
  'chrom-after': one(chrom(true), chromView),
  'ink-ring': front(inkRing, { view: [10, 8], look: [0.3, 0.5, 0], elev: 0.95, px: 150, ground: 0 }),
  'stand': front(standShot, { view: [5, 7], look: [0.4, 2.9, 0], elev: 0.18, turn: -0.2, px: 170 }),
  'thermometer': front(thermoShot, { view: [3, 8.4], look: [0, 3.5, 0], elev: 0.04, px: 170 }),
  'tube-set': front(tubeSet, { view: [7.6, 7], look: [0.5, 2.7, 0], elev: 0.16, turn: -0.14, px: 160 }),
  'lamp-set': front(lampSet, { view: [7.4, 7.6], look: [-0.5, 3.0, 0], elev: 0.2, turn: -0.12, px: 160 }),
  'boil-beakers': front(boilBeakers, { view: [12.4, 7.4], look: [-0.4, 2.8, 0], elev: 0.18, turn: -0.08, px: 140 }),
  'boil-amount': front(boilAmount, { view: [12.4, 7.4], look: [-0.4, 2.8, 0], elev: 0.18, turn: -0.08, px: 140 }),
  'chrom-x3': one(chromLanes([[[0.7, DK], [0.52, DK], [0.33, DK]]]), chromView),
  'chrom-match': one(chromLanes([[[0.7, PK]], [[0.52, YL]], [[0.33, DK]], [[0.7, PK], [0.33, DK]]]), chromView),
  'chrom-d3': one(chromLanes([[[0.36, DK]], [[0.66, PK]], [[0.66, PK], [0.36, DK]]]), chromView),
  'chrom-ex': one(chromLanes([[[0.6, DK]], [[0.72, PK], [0.36, YL]], [[0.44, PK]], [[0.68, DK], [0.5, YL], [0.3, PK]]]), chromView),
  'sep-x': one(sepX, { view: [6.4, 9], look: [-0.5, 3.8, 0], elev: 0.1, turn: 0, px: 160 }),
  'layers-xy': front(layersXY, { view: [5.6, 6], look: [0, 2.1, 0], elev: 0.14, px: 160 }),
  'soda-blank': front(sodaBlank, { view: [12.4, 5.6], look: [0, 1.9, 0], elev: 0.14, px: 140 }),
  'doping': front(doping, { view: [11.4, 4.8], look: [1.4, 1.5, 0], elev: 0.2, turn: -0.08, px: 130 }),
  'salt-sand': front(saltSand, { view: [10, 5.8], look: [0.6, 0.4, 0], elev: 0.55, px: 160 }),
  'styro': front(styro, { view: [6, 6.4], look: [0, 2.0, 0], elev: 0.2, px: 160 }),
};
