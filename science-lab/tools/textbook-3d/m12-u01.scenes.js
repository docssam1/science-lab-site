// 중등 1-2 1단원 「힘의 작용」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import * as F from './parts-s31-u01.js';
import * as W from './parts-water.js';
import * as M from './parts-m12-u01.js';
import { earth } from './parts-s42-u01.js';
import { wheel as carWheel } from './parts-s42-u04.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, mesh, lathe } = P;
const { child, tree, land, fbm, N } = A;
const { ball, seed, drop, cloud } = W;
const { C, soft, quiet, coil, meter, grip, stand, hookWeight, ruler, dialScale, astro, woodBlock, waterBlock, tank, cargo, submarine, stone, satellite, basketball, archer, target, trampoline, swimRing, vest, hotBalloon } = M;
const PI = Math.PI, H = PI / 2, { sin, cos, hypot } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [11, 8], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const flat = (build, o = {}) => one(build, { elev: 0.1, turn: 0, view: [8, 6], look: [0, 1.2, 0], ground: 0.24, ...o });
const slab = (p, w, d, c = 0xecdfc4, t = 0.16) => box(p, w, t, d, matte(c), 0, -t / 2, 0, 0.04);
const sky = (p, c) => { p.parent.background = new THREE.Color(c); };
const small = (p, x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); return g; };

// ── 두 용수철저울로 고리 당기기
const bigRing = (p, x, y, z) => { const t = torus(p, 0.3, 0.075, metal(0xb9c2cc, { roughness: 0.22 }), x, y, z); t.rotation.x = -H; return t; };
const pullTwo = p => {
  box(p, 11.6, 0.3, 3.4, matte(0xd9b47e, { roughness: 0.65 }), 0, -0.15, 0, 0.08);
  for (let i = 0; i < 7; i++) tube(p, N(12, k => [-5.6 + k, 0.002, -1.45 + i * 0.48 + 0.05 * sin(k * 0.9 + i * 2)]), 0.008, matte(0xa9784a));
  box(p, 4.4, 0.02, 2.5, matte(0xfbfaf4), 0, 0.012, 0, 0.004);
  bigRing(p, 0, 0.2, 0);
  const out = { ring: [0, 0.2, 0] };
  for (const s of [-1, 1]) {
    const g = grp(p, s * 3.95, 0.2, 0); g.rotation.x = -H;
    meter(g, 0, 0, 0, { pull: 0.64, rot: s < 0 ? H : -H });
    const hx = s * (3.95 - 3.1);
    line(p, [s * 0.3, 0.2, 0], [hx, 0.2, 0], matte(0x9a6a3a), 0.022);
    torus(p, 0.075, 0.02, matte(0x9a6a3a), s * 0.33, 0.2, 0).rotation.x = -H;
    const k = s < 0 ? 'L' : 'R';
    out['hook' + k] = [hx, 0.2, 0]; out['handle' + k] = [s * 3.95, 0.2, 0]; out['face' + k] = [s * (3.95 - 1.13), 0.4, 0]; out['mark' + k] = [s * (3.95 - 1.3), 0.4, -0.3]; out['string' + k] = [s * 0.55, 0.2, 0];
  }
  return out;
};

// ── 용수철과 추. 1 cm = 0.2, 처음 길이 10 cm, 추 1개에 2 cm
const CM = 0.2, TOP = 6.0;
const spring = n => p => {
  const x = -0.15, len = (10 + 2 * n) * CM, end = TOP - len;
  stand(p, -1.7, x, TOP, { h: TOP + 0.5 });
  torus(p, 0.07, 0.022, metal(), x, TOP - 0.02, 0);
  coil(p, [x, TOP, 0], [x, end, 0], { r: 0.24, turns: 20, t: 0.028, neck: 0.16 });
  ruler(p, 0.95, TOP, -0.06, { cm: 23, unit: CM });
  box(p, 0.14, 0.3, 0.2, paint(C.dark), 0.95, TOP + 0.18, -0.1, 0.03); line(p, [x, TOP, -0.1], [0.95, TOP + 0.2, -0.1], metal(), 0.04);
  line(p, [x, end, 0.02], [0.7, end, 0.02], paint(C.red), 0.02); ball(p, x, end, 0, 0.05, 0.05, 0.05, metal());
  for (let i = 0; i < n; i++) hookWeight(p, x, end - i * 0.44, 0);
  const out = { top: [x, TOP, 0], end: [x, end, 0], point: [0.7, end, 0.03], weights: [x, end - Math.max(1, n) * 0.22, 0.32], coil: [x - 0.26, TOP - len / 2, 0] };
  for (let i = 0; i <= 22; i += 2) out['c' + i] = [1.23, TOP - i * CM, 0];
  return out;
};
const springView = { elev: 0.05, turn: 0, view: [6.4, 8.2], look: [-0.3, 3.3, 0], px: 180, ground: 0 };

// ── 지구와 달
const personScale = (p, frac) => { const face = dialScale(p, -0.55, 0.05, 0, frac); const g = astro(p, -0.55, 0.3, 0, { turn: 0.12 }); return { dial: face, person: [-0.55, 1.5, 0.35], center: [-0.55, 1.35, 0], head: [-0.55, 2.55, 0], foot: [-0.55, 0.3, 0.4] }; };
const onEarth = p => { sky(p, 0xbfe0ee); const h = (x, z) => 0.04 * fbm(x, z); land(p, { w: 14, d: 7, n: 120, h, base: -0.8, color: (x, z) => new THREE.Color(Math.abs(z - 0.2) < 1.2 ? 0xd9ccb0 : 0x8cb862).lerp(new THREE.Color(0x6f9c4c), Math.abs(z - 0.2) < 1.2 ? 0 : fbm(x * 2, z * 2)) });
  [[-4.0, -2.0, 1.5, 0], [-2.8, -2.8, 1.1, 1], [2.9, -2.4, 1.3, 0], [4.2, -1.6, 1.0, 1], [1.5, -3.0, 0.9, 1]].forEach(([x, z, s, k]) => tree(p, x, 0, z, s, k));
  for (const [x, y, s] of [[-2.6, 3.9, 1.5], [-1.9, 4.0, 1.1], [2.4, 3.4, 1.6], [3.1, 3.3, 1.0]]) cloud(p, x, y, -3.4, s, 0.95, 0xffffff);
  return personScale(p, 0.78); };
const onMoon = p => { sky(p, 0x0b1022); N(90, i => quiet(ball(p, (seed(i + 1) - 0.5) * 10, 0.9 + 4.6 * seed(i + 8), -3.6, 0.014, 0.014, 0.01, new THREE.MeshBasicMaterial({ color: 0xfdf6dc }))));
  earth(p, 1.9, 3.3, -3.0, 0.62);
  const craters = [[-3.0, 0.6, 0.55], [1.9, 0.9, 0.7], [0.9, -1.6, 0.45], [-2.0, -1.8, 0.3], [2.9, -0.8, 0.35]]; const h = (x, z) => 0.06 * fbm(x * 1.4, z * 1.4) + craters.reduce((v, [cx, cz, r]) => { const d = hypot(x - cx, z - cz) / r; return v - 0.12 * Math.exp(-d * d * 2.4) + 0.09 * Math.exp(-(((d - 1) / 0.24) ** 2)); }, 0);
  land(p, { w: 14, d: 7, n: 190, h, base: -0.8, layers: [0x8d8c89, 0x777673, 0x9c9b97], color: (x, z) => new THREE.Color(0xc4c2bd).lerp(new THREE.Color(0x8f8e8a), Math.max(0, Math.min(1, 0.5 + 2.4 * fbm(x * 2.5, z * 2.5)))) });
  N(60, i => A.pebble(p, (seed(i + 3) - 0.5) * 9, 0.02, (seed(i + 9) - 0.5) * 6, 0.03 + 0.04 * seed(i), 0xa9a7a2));
  return personScale(p, 0.13); };
const spaceView = { elev: 0.14, turn: -0.14, view: [5.6, 5.2], look: [0, 1.85, 0], px: 210, bleed: true, ground: 0 };

// ── 양팔저울과 추
const balanceShot = p => {
  const L = (pan, y) => { F.apple(pan, 0, y, 0, 1.25); };
  const R = (pan, y) => { [[-0.36, 0.1, 0.72], [0.16, 0.14, 0.62], [0.42, -0.24, 0.42], [-0.12, -0.3, 0.34]].forEach(([x, z, s]) => brass(pan, x, y, z, s)); };
  const o = F.balance(p, 0, 0, { tilt: 0, left: L, right: R });
  return { ...o, pivot: [0, 3.1, 0.2] };
};
const brass = (p, x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const m = metal(0xc9a24a, { roughness: 0.28 }); cyl(g, 0.3, 0.31, 0.6, m, 0, 0.3, 0); cyl(g, 0.07, 0.09, 0.12, m, 0, 0.66, 0); ball(g, 0, 0.79, 0, 0.13, 0.1, 0.13, m); return g; };

// ── 나무 도막 끌기: 다섯 장 모두 같은 배율·각도
const drag = ({ surface = 'wood', two = false, side = false, pull = 0.32 }) => p => {
  const top = 0.3;
  box(p, 8.4, 0.3, 2.3, matte(0xc7955c, { roughness: 0.65 }), 0, 0.15, 0, 0.06);
  for (let i = 0; i < 5; i++) tube(p, N(10, k => [-4.05 + k * 0.9, top + 0.002, -0.96 + i * 0.48 + 0.05 * sin(k * 1.3 + i * 2)]), 0.009, matte(0x99663a));
  let y = top;
  if (surface === 'sand') { box(p, 7.9, 0.05, 2.0, matte(0x9a7a52, { roughness: 1 }), 0, top + 0.025, 0, 0.01); N(2600, i => ball(p, (seed(i) - 0.5) * 7.8, top + 0.053, (seed(i + 5000) - 0.5) * 1.95, 0.016 + 0.012 * seed(i + 2), 0.013, 0.016, matte([0x6b4f30, 0xc9a876, 0x8a6a44][i % 3]))); y = top + 0.062; }
  if (surface === 'glass') { quiet(box(p, 7.9, 0.09, 2.0, new THREE.MeshPhysicalMaterial({ color: 0xbfe6ee, roughness: 0.03, metalness: 0.1, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false }), 0, top + 0.045, 0, 0.015)); for (const s of [-1, 1]) { line(p, [-3.95, top + 0.092, s * 1.0], [3.95, top + 0.092, s * 1.0], matte(0x5fa9b8), 0.016); line(p, [s * 3.95, top + 0.092, -1.0], [s * 3.95, top + 0.092, 1.0], matte(0x5fa9b8), 0.016); } for (const [x, l] of [[-0.55, 1.3], [-0.3, 0.9], [3.35, 1.2], [3.58, 0.8]]) line(p, [x - 0.22, top + 0.095, l / 2], [x + 0.22, top + 0.095, -l / 2], soft(0xffffff, 0.7), 0.014); y = top + 0.095; }
  const w = side ? 0.8 : 1.7, h = side ? 1.5 : 0.7, d = 1.0, bx = -2.55;
  woodBlock(p, bx, y, 0, { w, h, d, hy: 0.35 });
  if (two) woodBlock(p, bx, y + h, 0, { w, h, d, hook: false });
  const hy = y + 0.35, hx = bx + w / 2 + 0.19, ringX = hx + 2.46 + pull;
  const s = meter(p, ringX, hy + 0.02, 0, { pull, rot: -H });
  grip(p, ringX, hy + 0.02, 0, { sleeve: C.blue });
  return { block: [bx, y + (two ? h : h / 2), 0], front: [bx, y + h / 2, d / 2], contact: [bx, y, d / 2], left: [bx - w / 2, y, d / 2], right: [bx + w / 2, y, d / 2], hook: [hx, hy, 0], ring: [ringX, hy + 0.02, 0], face: s.face, mark: s.mark, hand: [ringX + 0.5, hy, 0] };
};
const dragView = { elev: 0.34, turn: -0.2, view: [10.6, 4.6], look: [0.05, 0.9, 0], px: 180, ground: 0.2 };

// ── 부력: 용수철저울에 매단 추와 비커. 1 N = 0.16
const BR = 0.98, WR = 0.45, WH = 0.95, H0 = 1.55, RISE = WR * WR / (BR * BR);
const buoy = (state, fix) => p => {
  const d = { out: 0, half: WH / 2, full: WH, deep: WH }[state], N_ = fix ?? { out: 5, half: 4, full: 3, deep: 3 }[state], level = H0 + RISE * d;
  const bottom = { out: 2.95, half: level - d, full: level - WH - 0.07, deep: level - WH - 0.5 }[state];
  const pull = N_ * 0.16, topW = bottom + WH, ringY = topW + 0.2 + 2.47 + pull;
  W.beaker(p, 0, 0, 0, { r: BR, h: 2.7, marks: false });
  quiet(cyl(p, BR - 0.04, BR - 0.04, level - 0.06, soft(C.water, 0.36), 0, 0.06 + (level - 0.06) / 2, 0)).renderOrder = 4;
  quiet(cyl(p, BR - 0.04, BR - 0.04, 0.012, soft(C.top, 0.4), 0, level, 0)).renderOrder = 5;
  const rim = torus(p, BR - 0.045, 0.016, matte(0x2f8fc4), 0, level, 0); rim.rotation.x = H; quiet(rim);
  const m = metal(0x8f98a3, { roughness: 0.3 });
  cyl(p, WR, WR, WH, m, 0, bottom + WH / 2, 0); torus(p, WR - 0.02, 0.02, metal(0xc7ced6), 0, topW, 0).rotation.x = H; torus(p, WR - 0.02, 0.02, metal(0xc7ced6), 0, bottom, 0).rotation.x = H;
  torus(p, 0.1, 0.03, metal(), 0, topW + 0.1, 0);
  const s = meter(p, 0, ringY, 0, { pull });
  stand(p, -1.9, 0, ringY + 0.16, { h: 8.0 });
  const out = { ring: [0, ringY, 0], face: s.face, mark: s.mark, hook: s.hook, wtop: [0, topW, 0.46], wbot: [0, bottom, 0.46], wmid: [0, bottom + WH / 2, 0.46], side: [WR, bottom + WH / 2, 0], water: [BR - 0.05, level, 0], water0: [BR, H0, 0], beaker: [0, 0.2, BR] };
  for (let i = 0; i <= 6; i++) out['k' + i] = s['k' + i];
  return out;
};
const buoyView = { elev: 0.08, turn: 0, view: [5.6, 9.2], look: [-0.5, 4.1, 0], px: 165, ground: 0 };

// ── 뜨는 것과 가라앉는 것, 배, 잠수함
const floatSink = p => {
  tank(p, 0, 0, 5.4, 2.9, 1.8);
  const lv = 2.2, a = 1.0;
  waterBlock(p, 0, 0, 5.34, 1.74, 0.01, lv, { opacity: 0.28 });
  woodBlock(p, -1.25, lv - 0.6 * a, 0, { w: 1.5, h: a, d: 1.0, hook: false });
  ball(p, 1.35, 0.46, 0, 0.45, 0.45, 0.45, metal(0x87909b, { roughness: 0.22 }));
  return { wood: [-1.25, lv - 0.1, 0.52], woodTop: [-1.25, lv + 0.4, 0], woodBottom: [-1.25, lv - 0.6, 0.52], woodSide: [-0.5, lv - 0.1, 0.5], ball: [1.35, 0.46, 0.46], ballTop: [1.35, 0.91, 0], ballBottom: [1.35, 0.0, 0.4], water: [2.7, lv, 0.9] };
};
const sea = (p, lv, w, depth = 2.0, floor = 0, opacity = 0.36) => { box(p, w + 0.2, 0.2, depth + 0.1, matte(0xcbb184), 0, floor - 0.1, 0, 0.04); N(40, i => A.pebble(p, (seed(i) - 0.5) * (w - 0.3), floor + 0.02, depth / 2 - 0.15 - seed(i + 3) * 0.3, 0.05 + 0.04 * seed(i + 7), i % 2 ? 0x9a9187 : 0xb5a58a)); waterBlock(p, 0, 0, w, depth, floor, lv, { opacity }); };
const ship = load => p => {
  const lv = 1.7, draft = load ? 0.72 : 0.36;
  sea(p, lv, 8.4);
  const o = cargo(p, -0.1, lv - draft, 0, { load });
  return { mark: o.mark, deck: o.deck, keel: o.keel, waterline: [-2.7, lv, 1.0], waterR: [4.1, lv, 1.0], hull: [1.6, lv - draft * 0.5, 0.72], center: [0.1, lv - draft + 0.75, 0.72], under: [0.1, lv - draft * 0.55, 0.72] };
};
const shipView = { elev: 0.1, turn: 0, view: [9.4, 5.8], look: [0, 2.2, 0], px: 180 };
const sub = p => {
  sea(p, 4.2, 7.6, 2.0, 0, 0.2);
  submarine(p, 0.1, 1.9, 0, 0.95);
  N(12, i => ball(p, -2.75 - 0.3 * seed(i), 1.9 + i * 0.13, 0.2, 0.035 + 0.03 * seed(i + 2), 0.035 + 0.03 * seed(i + 2), 0.03, soft(0xf4fbff, 0.85)));
  tube(p, [[2.6, 0, -0.5], [2.75, 0.6, -0.5], [2.55, 1.0, -0.5], [2.7, 1.45, -0.5]], 0.06, matte(0x3f8a5b)); tube(p, [[2.9, 0, -0.3], [2.8, 0.45, -0.3], [3.0, 0.85, -0.3]], 0.05, matte(0x5a9a4a));
  return { center: [0.1, 1.9, 0.72], top: [0.33, 3.0, 0], bottom: [0.1, 1.2, 0.3], water: [3.8, 4.2, 1.0], nose: [2.2, 1.9, 0] };
};

// ── 힘의 평형 예
const deskBook = p => {
  const w = matte(0xd9a766, { roughness: 0.6 });
  box(p, 3.8, 0.22, 2.0, w, 0, 2.0, 0, 0.06); box(p, 3.4, 0.3, 1.7, matte(0xb57f49), 0, 1.75, 0, 0.03);
  for (const x of [-1.6, 1.6]) for (const z of [-0.75, 0.75]) box(p, 0.2, 1.9, 0.2, matte(0xa8723f), x, 0.95, z, 0.03);
  for (let i = 0; i < 4; i++) line(p, [-1.8 + (i % 2) * 0.4, 2.112, -0.7 + i * 0.46], [1.5 - (i % 3) * 0.3, 2.112, -0.7 + i * 0.46], matte(0xa8723f), 0.008);
  F.book(p, 0, 2.11, 0, { c: 0x2f7a56, w: 1.5, h: 0.46, d: 1.05, turn: 0.15 });
  return { book: [0, 2.34, 0.55], center: [0, 2.34, 0], contact: [0, 2.11, 0.6], top: [0, 2.57, 0] };
};
const hangBall = p => {
  box(p, 3.4, 0.26, 1.3, matte(0xe9e2d2), 0, 4.5, 0, 0.04); N(8, i => line(p, [-1.55 + i * 0.44, 4.63, 0.66], [-1.3 + i * 0.44, 4.88, 0.66], matte(0x8a8478), 0.02));
  line(p, [-1.7, 4.63, 0.66], [1.7, 4.63, 0.66], matte(0x6f6a5f), 0.028);
  torus(p, 0.08, 0.025, metal(), 0, 4.33, 0); line(p, [0, 4.3, 0], [0, 2.2, 0], matte(0x3d3a34), 0.022);
  torus(p, 0.09, 0.025, metal(), 0, 2.15, 0);
  ball(p, 0, 1.45, 0, 0.65, 0.65, 0.65, paint(C.red, { roughness: 0.25 }));
  return { ball: [0, 1.45, 0.65], center: [0, 1.45, 0], knot: [0, 2.12, 0], string: [0, 3.2, 0], ceiling: [0, 4.36, 0] };
};
const floatTube = p => {
  tank(p, 0, 0, 4.6, 1.9, 2.4);
  const lv = 1.45;
  waterBlock(p, 0, 0, 4.54, 2.34, 0.01, lv, { opacity: 0.4 });
  swimRing(p, 0, lv + 0.08, 0, { R: 0.82, r: 0.3 });
  return { ring: [0, lv + 0.1, 1.1], center: [0, lv + 0.08, 0], water: [2.3, lv, 1.2], top: [0, lv + 0.4, -0.8], bottom: [0, lv - 0.2, 0.8] };
};

// ── 운동 상태의 변화
const road = (p, w, d = 1.8) => { box(p, w, 0.14, d, matte(0x6b6e72), 0, -0.07, 0, 0.02); for (let i = 0; i < Math.floor(w / 1.2); i++) box(p, 0.6, 0.02, 0.09, matte(0xf6f2e6), -w / 2 + 0.7 + i * 1.2, 0.006, -0.55, 0.004); for (const s of [-1, 1]) box(p, w, 0.18, 0.2, matte(0xcfc8ba), 0, -0.07, s * (d / 2 + 0.1), 0.03); };
const cyclist = p => {
  const g = grp(p, 0, 0, 0); F.wheel; const f = paint(C.green), k = matte(0x2b3036), m = metal(0xbfc7cf);
  for (const a of [-1.0, 1.0]) { torus(g, 0.6, 0.075, k, a, 0.68, 0); torus(g, 0.52, 0.025, m, a, 0.68, 0); N(12, i => line(g, [a, 0.68, 0], [a + 0.52 * cos(i * PI / 6), 0.68 + 0.52 * sin(i * PI / 6), 0], m, 0.008)); cyl(g, 0.07, 0.07, 0.24, m, a, 0.68, 0).rotation.x = H; }
  const rear = [-1.0, 0.68, 0], bb = [-0.12, 0.6, 0], seat = [-0.42, 1.52, 0], head = [0.68, 1.55, 0], front = [1.0, 0.68, 0];
  for (const [a, b, r] of [[rear, bb, 0.04], [rear, seat, 0.035], [bb, seat, 0.055], [bb, head, 0.055], [seat, head, 0.05], [head, front, 0.045]]) line(g, a, b, f, r);
  line(g, seat, [-0.46, 1.66, 0], m, 0.04); box(g, 0.48, 0.1, 0.26, k, -0.48, 1.7, 0, 0.05);
  line(g, head, [0.62, 1.95, 0], m, 0.04); line(g, [0.62, 1.95, -0.42], [0.62, 1.95, 0.42], m, 0.035); for (const z of [-0.42, 0.42]) line(g, [0.62, 1.95, z], [0.48, 1.93, z], k, 0.06);
  torus(g, 0.19, 0.035, m, bb[0], bb[1], 0.09); line(g, [bb[0], bb[1], 0.16], [0.16, 0.34, 0.18], m, 0.035); line(g, [bb[0], bb[1], -0.16], [-0.4, 0.86, -0.18], m, 0.035);
  child(g, 0, 0, { turn: H, shirt: 0xd9a441, hip: [0, 1.84, -0.42], chest: [0, 2.4, -0.04], head: [0, 2.92, 0.16], hands: [[-0.4, 1.97, 0.58], [0.4, 1.97, 0.58]], elbows: [[-0.46, 2.04, 0.26], [0.46, 2.04, 0.26]], feet: [[-0.2, 0.36, 0.14], [0.2, 0.86, -0.34]], knees: [[-0.2, 1.14, 0.1], [0.2, 1.46, 0.12]] });
  const h = mesh(g, new THREE.SphereGeometry(0.47, 40, 20, 0, 2 * PI, 0, PI * 0.46), paint(C.red), 0.14, 3.02, 0); h.rotation.z = -0.14;
  return { center: [-0.05, 1.85, 0.35], front: [1.6, 0.68, 0], back: [-1.6, 0.68, 0], frontWheel: [1.0, 0.0, 0.1], rearWheel: [-1.0, 0.0, 0.1] };
};
const curling = p => {
  box(p, 6.2, 0.18, 2.6, matte(0xdcedf4, { roughness: 0.25 }), 0, -0.09, 0, 0.03);
  [[1.1, 0x3f78b8], [0.76, 0xf6fbfd], [0.42, 0xd2483a], [0.14, 0xf6fbfd]].forEach(([r, c], i) => { const m = mesh(p, new THREE.CircleGeometry(r, 72), matte(c, { roughness: 0.3 }), 1.9, 0.004 + i * 0.003, 0); m.rotation.x = -H; });
  for (const z of [-0.42, -0.14, 0.2, 0.46]) line(p, [-3.0 + Math.abs(z), 0.014, z], [-1.5, 0.014, z * 0.8], soft(0x8fbfd4, 0.8), 0.012);
  stone(p, -0.3, 0, 0, 1.25);
  return { center: [-0.3, 0.32, 0.6], middle: [-0.3, 0.3, 0], front: [0.5, 0.3, 0], back: [-1.1, 0.3, 0], contact: [-0.3, 0.0, 0.6], house: [1.9, 0, 0] };
};
const swingRide = p => {
  cyl(p, 2.0, 2.2, 0.3, matte(0xcfc8ba), 0, 0.15, 0); cyl(p, 0.28, 0.4, 4.3, paint(C.cream), 0, 2.4, 0); for (let i = 0; i < 4; i++) torus(p, 0.36 - i * 0.02, 0.05, paint(C.red), 0, 1.0 + i * 0.9, 0).rotation.x = H;
  const R = 2.0, Y = 4.55;
  cyl(p, R + 0.15, R + 0.15, 0.3, paint(C.red), 0, Y, 0); for (let i = 0; i < 12; i++) mesh(p, new THREE.ConeGeometry(R + 0.25, 1.0, 8, 1, true, i * PI / 6, PI / 6), paint(i % 2 ? C.cream : C.yellow, { side: THREE.DoubleSide }), 0, Y + 0.65, 0); ball(p, 0, Y + 1.25, 0, 0.16, 0.2, 0.16, metal(0xc9a24a));
  const out = { center: [0, Y, 0], axis: [0, 0.3, 0.45] };
  const tilt = 0.55, L = 2.4;
  N(8, i => {
    const a = i * PI / 4, hx = R * cos(a), hz = R * sin(a), r2 = R + L * sin(tilt), y2 = Y - 0.15 - L * cos(tilt), sx = r2 * cos(a), sz = r2 * sin(a), tx = -sin(a) * 0.24, tz = cos(a) * 0.24;
    for (const q of [-1, 1]) line(p, [hx + q * tx * 0.6, Y - 0.15, hz + q * tz * 0.6], [sx + q * tx, y2 + 0.3, sz + q * tz], metal(0x8a929c), 0.018);
    const g = grp(p, sx, y2, sz); g.rotation.order = 'YXZ'; g.rotation.y = -a; g.rotation.z = tilt * 0.6;
    const s = grp(g, 0, 0, 0); box(s, 0.5, 0.1, 0.52, paint(i % 2 ? C.green : C.blue), 0, 0, 0, 0.04); box(s, 0.1, 0.45, 0.52, paint(i % 2 ? C.green : C.blue), -0.22, 0.22, 0, 0.04);
    const k = small(g, 0, 0.02, 0, 0.5); child(k, 0, 0, { turn: 0, shirt: [C.red, C.yellow, C.green, C.blue][i % 4], hip: [-0.05, 0.3, 0], chest: [-0.1, 0.96, 0], head: [-0.06, 1.55, 0], hands: [[0, 0.95, -0.46], [0, 0.95, 0.46]], knees: [[0.55, 0.34, -0.18], [0.55, 0.34, 0.18]], feet: [[0.72, -0.34, -0.2], [0.72, -0.34, 0.2]] }).children.at(-1).rotation.y = H;
    out['seat' + i] = [sx, y2 + 0.45, sz];
  });
  return out;
};
const earthBall = p => { earth(p, 0, 2, 0, 1.6); return { center: [0, 2, 1.6], top: [0, 3.6, 0], bottom: [0, 0.4, 0], left: [-1.6, 2, 0], right: [1.6, 2, 0] }; };
const orbit = p => { earth(p, -0.9, 2.0, 0, 1.45); satellite(p, 2.55, 3.35, 0.6, 0.52, { tilt: 0.3 }); return { earth: [-0.9, 2.0, 1.45], sat: [2.55, 3.35, 0.9], top: [-0.9, 3.45, 0] }; };
const satOnly = p => { satellite(p, 0, 1.5, 0, 1.0); return { center: [0, 1.5, 0.4] }; };
const thrower = p => {
  slab(p, 4.4, 2.2, 0xd8a86a, 0.14);
  for (let i = 0; i < 7; i++) line(p, [-2.15, 0.003, -0.9 + i * 0.3], [2.15, 0.003, -0.9 + i * 0.3], matte(0xb9854a), 0.008);
  child(p, -0.7, 0, { turn: H, shirt: C.red, hip: [0, 1.0, -0.05], chest: [0, 1.66, 0.04], head: [0, 2.24, 0.02], hands: [[-0.3, 2.7, 0.62], [0.24, 2.84, 0.6]], elbows: [[-0.56, 2.1, 0.44], [0.46, 2.3, 0.46]], feet: [[-0.2, 0.08, -0.25], [0.2, 0.14, 0.2]] });
  basketball(p, 0.62, 3.6, 0);
  return { ball: [0.62, 3.6, 0.34], center: [0.62, 3.6, 0], hand: [-0.1, 2.85, 0.2] };
};
const ballOnly = p => { basketball(p, 0, 1, 0, 0.8); return { center: [0, 1, 0.8] }; };
const PL = 3.2, PY = 4.6;
const gallows = p => { const w = paint(C.dark); box(p, 4.6, 0.2, 1.5, matte(0xd9b47e), 0, 0.1, 0, 0.06); for (const s of [-1, 1]) line(p, [s * 2.15, 0.2, -0.45], [s * 2.15, PY + 0.12, -0.45], metal(), 0.07); line(p, [-2.25, PY + 0.12, -0.45], [2.25, PY + 0.12, -0.45], metal(), 0.07); line(p, [0, PY + 0.12, -0.45], [0, PY + 0.12, 0], metal(), 0.055); box(p, 0.3, 0.22, 0.26, w, 0, PY + 0.06, 0, 0.05); };
const bob = (p, a, o = 1) => { const x = PL * sin(a), y = PY - PL * cos(a), m = o < 1 ? soft(0xc9a24a, o) : metal(0xc9a24a, { roughness: 0.22 }); const l = line(p, [0, PY, 0], [x, y, 0], o < 1 ? soft(0x4a453c, o) : matte(0x3d3a34), 0.018); const b = ball(p, x, y, 0, 0.33, 0.33, 0.33, m); torus(p, 0.06, 0.02, m, x - 0.34 * sin(a), y + 0.34 * cos(a), 0); if (o < 1) { quiet(l); quiet(b); } return [x, y, 0]; };
const pendulum = p => { gallows(p); const L = bob(p, -0.66, 0.42), R = bob(p, 0.66, 0.42), mid = bob(p, 0); return { pivot: [0, PY, 0], left: L, mid, right: R }; };
const pendulumOne = p => { gallows(p); const b = bob(p, -0.66); return { pivot: [0, PY, 0], bob: b, low: [0, PY - PL, 0], right: [PL * sin(0.66), PY - PL * cos(0.66), 0] }; };
const bobOnly = p => { ball(p, 0, 1, 0, 0.6, 0.6, 0.6, metal(0xc9a24a, { roughness: 0.22 })); torus(p, 0.11, 0.035, metal(0xc9a24a), 0, 1.66, 0); return { center: [0, 1, 0.6], top: [0, 1.72, 0] }; };
const appleOnly = p => { F.apple(p, 0, 0, 0, 2.2); return { center: [0, 0.8, 0.9] }; };
const slideKid = p => {
  const x0 = -0.9, x1 = 2.6, y1 = 0.45, y0 = 2.6, ang = Math.atan2(y1 - y0, x1 - x0), L = hypot(x1 - x0, y0 - y1);
  box(p, 1.3, 0.16, 1.25, paint(C.yellow), x0 - 0.6, y0, 0, 0.05);
  const s = grp(p, (x0 + x1) / 2, (y0 + y1) / 2, 0); s.rotation.z = ang; box(s, L, 0.12, 1.1, metal(0xbfc9d2, { roughness: 0.18 }), 0, 0, 0, 0.03); for (const z of [-0.58, 0.58]) box(s, L, 0.34, 0.1, paint(C.red), 0, 0.12, z, 0.04);
  box(p, 0.8, 0.12, 1.1, metal(0xbfc9d2, { roughness: 0.18 }), x1 + 0.38, y1 - 0.02, 0, 0.03); for (const z of [-0.58, 0.58]) { box(p, 0.82, 0.34, 0.1, paint(C.red), x1 + 0.38, y1 + 0.08, z, 0.04); line(p, [x1 + 0.5, 0, z * 0.8], [x1 + 0.5, y1, z * 0.8], metal(), 0.07); line(p, [x0 - 0.05, 0, z], [x0 - 0.05, y0, z], metal(), 0.07); line(p, [x0 - 1.15, 0, z], [x0 - 1.15, y0 + 0.85, z], metal(), 0.07); tube(p, [[x0 - 1.15, y0 + 0.85, z], [x0 - 0.5, y0 + 0.92, z], [x0 + 0.05, y0 + 0.35, z]], 0.055, metal(), { curve: 'catmullrom' }); }
  for (let i = 0; i < 6; i++) line(p, [x0 - 2.3 + i * 0.19, 0.3 + i * 0.4, -0.45], [x0 - 2.3 + i * 0.19, 0.3 + i * 0.4, 0.45], metal(), 0.05); for (const z of [-0.45, 0.45]) line(p, [x0 - 2.45, 0, z], [x0 - 1.15, y0 + 0.1, z], paint(C.green), 0.07);
  const cx = 0.3, cy = y0 + (cx - x0) * (y1 - y0) / (x1 - x0) + 0.07;
  const k = grp(p, cx, cy, 0); k.scale.setScalar(0.72); child(k, 0, 0, { turn: H, shirt: C.green, hip: [0, 0.34, -0.1], chest: [0, 0.98, -0.3], head: [0, 1.58, -0.3], hands: [[-0.7, 0.72, -0.2], [0.7, 0.72, -0.2]], knees: [[-0.22, 0.34, 0.6], [0.22, 0.34, 0.6]], feet: [[-0.22, -0.4, 1.2], [0.22, -0.4, 1.2]] });
  return { kid: [cx, cy + 0.55, 0.45], center: [cx - 0.1, cy + 0.5, 0], seat: [cx, cy, 0.56], down: [x1, y1, 0.6], up: [x0, y0, 0.6] };
};

// ── 탄성
const bowShot = p => { archer(p, 0, 0, {}); return { string: [-0.0, 1.86, -0.28], grip: [1.2, 1.82, -0.24], arrowTip: [1.7, 1.86, -0.2], nock: [0.16, 1.86, -0.28], top: [0.66, 2.78, -0.24], bottom: [0.66, 0.86, -0.24] }; };
const trampFoot = p => {
  const low = trampoline(p, 0, 0, { r: 2.1, h: 1.0, sink: 0.55 });
  for (const s of [-1, 1]) { const g = grp(p, s * 0.27, low + 0.17, 0.0); tube(g, [[0, 0.1, -0.05], [s * 0.05, 0.9, 0.06], [s * 0.02, 1.7, -0.12]], 0.18, matte(0x4b5568)); tube(g, [[0, 0.02, -0.05], [0, 0.32, -0.02]], 0.19, matte(0xf6f2e6)); ball(g, 0, -0.02, 0.14, 0.2, 0.13, 0.36, paint(C.red)); box(g, 0.36, 0.07, 0.68, matte(0xf6f2e6), 0, -0.14, 0.14, 0.03); }
  return { foot: [0, low, 0.4], mat: [1.1, 0.8, 0], rest: [0, 1.0, 0], low: [0, low, 0] };
};
const springPress = p => {
  box(p, 2.4, 0.22, 1.6, paint(C.dark), 0, 0.11, 0, 0.07);
  cyl(p, 0.66, 0.66, 0.12, metal(0xb4bdc6), 0, 0.28, 0); coil(p, [0, 0.34, 0], [0, 1.64, 0], { r: 0.52, turns: 6, t: 0.075, neck: 0.02 }); cyl(p, 0.66, 0.66, 0.14, metal(0xb4bdc6), 0, 1.71, 0);
  const g = grp(p, 0, 1.96, 0), k = matte(C.skin, { roughness: 0.6 });
  ball(g, 0.12, 0.04, 0, 0.42, 0.18, 0.4, k); for (let i = 0; i < 4; i++) tube(g, [[-0.14, 0.04, 0.27 - i * 0.18], [-0.46, 0.0, 0.3 - i * 0.2], [-0.72 + 0.08 * Math.abs(i - 1.5), -0.07, 0.31 - i * 0.21]], 0.09, k); for (let i = 0; i < 4; i++) ball(g, -0.72 + 0.08 * Math.abs(i - 1.5), -0.07, 0.31 - i * 0.21, 0.09, 0.09, 0.09, k);
  tube(g, [[0.1, -0.03, 0.34], [-0.14, -0.08, 0.52], [-0.34, -0.14, 0.56]], 0.11, k); tube(g, [[0.42, 0.08, 0], [0.9, 0.32, 0], [1.25, 0.56, 0]], 0.22, k); tube(g, [[1.05, 0.43, 0], [1.6, 0.82, 0], [1.95, 1.08, 0]], 0.3, matte(C.blue));
  return { plate: [0, 1.78, 0.66], spring: [-0.55, 1.0, 0], hand: [0.1, 2.15, 0], base: [0, 0.34, 0.66], rest: [-0.9, 2.55, 0] };
};
const rubber = p => {
  const y = 1.5, m = matte(0xd9534a, { roughness: 0.5 });
  for (const z of [-0.16, 0.16]) tube(p, [[-1.35, y + 0.16, z * 0.4], [-0.8, y + 0.1, z], [0, y + 0.065, z], [0.8, y + 0.1, z], [1.35, y + 0.16, z * 0.4]], 0.06, m, { n: 80 });
  for (const s of [-1, 1]) tube(p, [[s * 1.35, y + 0.16, -0.064], [s * 1.46, y + 0.04, 0], [s * 1.35, y + 0.16, 0.064]], 0.06, m);
  grip(p, 1.34, y, 0, { sleeve: C.blue, s: 1.4 }); grip(p, -1.34, y, 0, { flip: true, sleeve: C.green, s: 1.4 });
  return { left: [-1.46, y, 0], right: [1.46, y, 0], mid: [0, y, 0.18] };
};
const peg = p => {
  const w = matte(0xd9a766, { roughness: 0.6 }), m = metal(0xaab3bd, { roughness: 0.25 });
  line(p, [-2.6, 2.3, 0], [2.6, 2.3, 0], matte(0xcdb48a), 0.05);
  const geo = new THREE.PlaneGeometry(2.6, 1.7, 40, 20), a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.09 * sin(a.getX(i) * 4.6) * (0.3 + (0.85 - a.getY(i)) / 1.7)); geo.computeVertexNormals(); mesh(p, geo, matte(0x3f9a96, { side: THREE.DoubleSide }), 0, 1.45, 0);
  const g = grp(p, 0.3, 2.3, 0); g.rotation.y = 0.5; g.scale.setScalar(1.25);
  for (const s of [-1, 1]) { const sh = new THREE.Shape(); [[0.05, -0.55], [0.22, -0.55], [0.2, -0.1], [0.14, 0.04], [0.22, 0.16], [0.38, 1.0], [0.24, 1.03], [0.05, 0.2]].forEach(([x, y], i) => sh[i ? 'lineTo' : 'moveTo'](s * x, y)); const e = new THREE.ExtrudeGeometry(sh, { depth: 0.24, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015 }); e.translate(0, 0, -0.12); mesh(g, e, w); }
  for (const z of [-0.14, 0.14]) { torus(g, 0.17, 0.03, m, 0, 0.14, z); line(g, [0, 0.31, z], [0.3, 0.62, z], m, 0.028); line(g, [0, -0.03, z], [-0.27, 0.5, z], m, 0.028); } cyl(g, 0.05, 0.05, 0.36, m, 0, 0.14, 0).rotation.x = H;
  return { peg: [0.3, 3.2, 0], spring: [0.3, 2.48, 0.2], jaw: [0.3, 1.7, 0.2], line: [-1.8, 2.3, 0] };
};

// ── 마찰
const boot = p => {
  slab(p, 4.6, 2.4, 0xb9b0a0, 0.3); N(26, i => A.pebble(p, (seed(i) - 0.5) * 4.2, 0.04, (seed(i + 11) - 0.5) * 2.0, 0.07 + 0.06 * seed(i + 3), i % 2 ? 0x8d877f : 0xa89f90));
  const g = grp(p, -0.1, 0.62, 0.1); g.rotation.set(0, 0, 0.62);
  const up = paint(0x8a5a35, { roughness: 0.6 }), dk = matte(0x2b2b2b, { roughness: 0.8 });
  const shp = (pts, d, mat, r = 0.1) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(q => q.length === 4 ? s.quadraticCurveTo(...q) : s.lineTo(...q)); const e = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.7, bevelSegments: 4 }); e.translate(0, 0, -d / 2); return mesh(g, e, mat); };
  shp([[-1.35, 0.12], [1.3, 0.12], [1.6, 0.14, 1.55, 0.45], [1.45, 0.78, 0.7, 0.85], [0.1, 1.05, -0.05, 1.5], [-0.1, 2.0], [-1.2, 2.0], [-1.45, 1.2, -1.35, 0.12]], 0.7, up);
  shp([[-1.4, -0.08], [1.4, -0.08], [1.68, -0.04, 1.66, 0.2], [-1.4, 0.2], [-1.4, -0.08]], 0.84, matte(0xe2c58a), 0.04);
  for (let i = 0; i < 9; i++) { if (i === 3) continue; box(g, 0.2, 0.24, 0.96, dk, -1.25 + i * 0.34, -0.19, 0, 0.04); }
  for (let i = 0; i < 4; i++) { const x = 0.55 - i * 0.2, y = 0.98 + i * 0.22; line(g, [x, y, -0.45], [x + 0.02, y + 0.02, 0.45], matte(0xf0bc3c), 0.035); for (const z of [-0.44, 0.44]) ball(g, x, y, z, 0.06, 0.06, 0.04, metal(0xc9a24a)); }
  torus(g, 0.44, 0.1, matte(0x4a3220), -0.65, 2.06, 0).rotation.x = H;
  return { tread: [0.55, 0.3, 0.6], ground: [1.4, 0.02, 0.8], boot: [-0.6, 1.9, 0.5] };
};
const snowChain = p => {
  land(p, { w: 5.4, d: 3.0, n: 90, h: (x, z) => 0.04 * fbm(x * 3, z * 3), base: -0.35, layers: [0xdfe8ee, 0xcfdbe4], color: () => 0xf6f8fa });
  const g = grp(p, 0, 1.42, 0); g.rotation.y = -0.6; const k = matte(0x2d2e30, { roughness: 0.8 }), R = 1.05, r = 0.36, m = metal(0xc9d0d8, { roughness: 0.2 });
  const t = torus(g, R, r, k, 0, 0, 0); t.scale.z = 1.25;
  cyl(g, 0.72, 0.72, 0.6, metal(0x8f99a4, { roughness: 0.35 }), 0, 0, 0).rotation.x = H; torus(g, 0.62, 0.07, m, 0, 0, 0.32); N(5, i => ball(g, cos(i * PI * 0.4) * 0.36, sin(i * PI * 0.4) * 0.36, 0.32, 0.13, 0.13, 0.05, matte(0x3d4650))); ball(g, 0, 0, 0.33, 0.14, 0.14, 0.09, m);
  const surf = (a, v, out = 0.05) => { const rr = R + (r + out) * cos(v); return [rr * cos(a), rr * sin(a), (r + out) * 1.25 * sin(v)]; };
  const link = (u, v) => { const a = new THREE.Vector3(...u), b = new THREE.Vector3(...v), n = Math.max(2, Math.round(a.distanceTo(b) / 0.13)); for (let i = 0; i < n; i++) { const c = a.clone().lerp(b, (i + 0.5) / n), l = torus(g, 0.065, 0.022, m, c.x, c.y, c.z); l.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), b.clone().sub(a).normalize()); l.scale.x = 1.35; if (i % 2) l.rotateX(H); } };
  const n = 14;
  for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, b = a + PI / n; const V = [-2.0, -1.2, -0.45, 0.45, 1.2, 2.0]; for (let j = 0; j < V.length - 1; j++) link(surf(a + (b - a) * j / 5, V[j]), surf(a + (b - a) * (j + 1) / 5, V[j + 1])); for (const s of [-1, 1]) link(surf(s > 0 ? b : a, s * 2.0, 0.04), surf((s > 0 ? b : a) + 2 * PI / n, s * 2.0, 0.04)); }
  return { wheel: [0, 1.42, 0.6], contact: [0, 0.04, 0.4], chain: [-1.0, 2.2, 0.4] };
};
const chainOil = p => {
  const g = grp(p, 0, 0, 0), m = metal(0x8d97a2, { roughness: 0.3 }), dk = matte(0x3d4248), f = paint(C.green);
  const sprocket = (x, y, r, n) => { torus(g, r * 0.82, r * 0.13, metal(0xc3cbd3), x, y, 0); N(n, i => { const a = i * 2 * PI / n, t = mesh(g, new THREE.ConeGeometry(0.07, 0.17, 4), metal(0xc3cbd3), x + cos(a) * r, y + sin(a) * r, 0); t.rotation.z = a - H; }); N(5, i => line(g, [x, y, 0], [x + cos(i * PI * 0.4 + 0.3) * r * 0.8, y + sin(i * PI * 0.4 + 0.3) * r * 0.8, 0], metal(0xc3cbd3), 0.06)); cyl(g, 0.16, 0.16, 0.3, dk, x, y, 0).rotation.x = H; };
  sprocket(-1.9, 1.3, 0.5, 18); sprocket(1.4, 1.3, 0.85, 30);
  const path = []; for (let i = 0; i <= 14; i++) path.push([-1.9 + 3.3 * i / 14, 1.82 + 0.35 * i / 14]); for (let i = 1; i <= 14; i++) { const a = H - PI * i / 14; path.push([1.4 + 0.87 * cos(a), 1.3 + 0.87 * sin(a)]); } for (let i = 1; i <= 14; i++) path.push([1.4 - 3.3 * i / 14, 0.43 + 0.36 * i / 14]); for (let i = 1; i <= 10; i++) { const a = -H - PI * i / 10; path.push([-1.9 + 0.52 * cos(a), 1.3 + 0.51 * sin(a)]); }
  const c = new THREE.CatmullRomCurve3(path.map(q => new THREE.Vector3(q[0], q[1], 0.05)), true), n = 74;
  for (let i = 0; i < n; i++) { const a = c.getPointAt(i / n), b = c.getPointAt(((i + 1) % n) / n), z = i % 2 ? 0.06 : 0.02; for (const s of [-1, 1]) line(g, [a.x, a.y, 0.05 + s * z], [b.x, b.y, 0.05 + s * z], m, 0.038); cyl(g, 0.055, 0.055, 0.18, metal(0xd5dbe1), a.x, a.y, 0.05).rotation.x = H; }
  line(g, [-1.9, 1.3, -0.2], [1.4, 1.3, -0.2], f, 0.11); line(g, [1.4, 1.3, -0.2], [0.6, 3.5, -0.2], f, 0.11); line(g, [-1.9, 1.3, -0.2], [0.6, 3.5, -0.2], f, 0.08);
  line(g, [1.4, 1.3, 0.18], [1.85, 0.35, 0.3], m, 0.08); box(g, 0.55, 0.14, 0.26, dk, 1.92, 0.3, 0.42, 0.05);
  const can = grp(g, -0.65, 3.0, 0.2); can.rotation.z = -2.45; cyl(can, 0.32, 0.34, 0.85, paint(C.red), 0, 0, 0); cyl(can, 0.335, 0.335, 0.3, matte(C.cream), 0, -0.05, 0); cyl(can, 0.13, 0.3, 0.22, paint(C.red), 0, 0.53, 0); cyl(can, 0.03, 0.06, 0.62, metal(), 0, 0.93, 0);
  for (const [y, s] of [[2.16, 0.075], [1.98, 0.055]]) drop(g, -0.02 - (2.2 - y) * 0.02, y + 0.12, 0.12, s).children.forEach((q, i) => { if (!i) q.material.color.set(0xd9a520); });
  return { drop: [-0.02, 2.12, 0.15], chain: [-0.4, 0.62, 0.12], can: [-0.9, 3.1, 0.5], gear: [1.4, 1.3, 0.2] };
};
const waterSlide = p => {
  const pts = [[-3.2, 3.7, -0.5], [-2.2, 3.4, -0.2], [-1.1, 2.5, 0.35], [0.1, 2.0, 0.2], [1.2, 1.1, -0.1], [2.3, 0.7, 0.05], [3.0, 0.62, 0.1]], c = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q)));
  const strip = (rad, a0, a1, mat, lift = 0) => { const P_ = [], I = [], S = 90, T = 20; for (let i = 0; i <= S; i++) { const v = c.getPointAt(i / S), d = c.getTangentAt(i / S), side = new THREE.Vector3(-d.z, 0, d.x).normalize(), up = side.clone().cross(d).normalize(); if (up.y < 0) up.negate(); for (let j = 0; j <= T; j++) { const a = a0 + (a1 - a0) * j / T, q = v.clone().addScaledVector(side, rad * sin(a)).addScaledVector(up, 0.72 - rad * cos(a) + lift); P_.push(q.x, q.y, q.z); if (i < S && j < T) { const o = i * (T + 1) + j; I.push(o, o + T + 1, o + 1, o + 1, o + T + 1, o + T + 2); } } } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P_, 3)); geo.setIndex(I); geo.computeVertexNormals(); return mesh(p, geo, mat); };
  strip(0.72, -1.35, 1.35, paint(0x3f9fd0, { side: THREE.DoubleSide, roughness: 0.22 }));
  quiet(strip(0.66, -0.78, 0.78, soft(0xc9efff, 0.75, { side: THREE.DoubleSide }), -0.02));
  for (const a of [-1.35, 1.35]) { const q = []; for (let i = 0; i <= 40; i++) { const v = c.getPointAt(i / 40), d = c.getTangentAt(i / 40), side = new THREE.Vector3(-d.z, 0, d.x).normalize(), up = side.clone().cross(d).normalize(); if (up.y < 0) up.negate(); q.push(v.clone().addScaledVector(side, 0.72 * sin(a)).addScaledVector(up, 0.72 - 0.72 * cos(a))); } tube(p, q, 0.085, paint(C.cream), { n: 120 }); }
  for (const t of [0.04, 0.3, 0.55]) { const v = c.getPointAt(t); line(p, [v.x, 0, v.z - 0.2], [v.x, v.y, v.z - 0.2], metal(), 0.1); }
  box(p, 3.0, 0.45, 2.6, matte(0xd8cdb6), 3.6, 0.0, 0, 0.08); waterBlock(p, 3.7, 0.15, 2.4, 1.9, 0.22, 0.52, { opacity: 0.65 });
  const v = c.getPointAt(0.46), d = c.getTangentAt(0.46);
  const k = grp(p, v.x, v.y + 0.17, v.z); k.rotation.order = 'YZX'; k.rotation.y = Math.atan2(-d.z, d.x); k.rotation.z = Math.atan2(d.y, hypot(d.x, d.z)); k.scale.setScalar(0.66);
  child(k, 0, 0, { turn: H, shirt: C.red, hip: [0, 0.34, -0.1], chest: [0, 0.94, -0.42], head: [0, 1.52, -0.44], hands: [[-0.6, 1.3, 0.1], [0.6, 1.3, 0.1]], knees: [[-0.22, 0.62, 0.55], [0.22, 0.62, 0.55]], feet: [[-0.22, 0.3, 1.2], [0.22, 0.3, 1.2]] });
  N(24, i => { const t = 0.3 + 0.13 * seed(i), q = c.getPointAt(t); drop(p, q.x - 0.1 * seed(i + 3), q.y + 0.35 + 0.45 * seed(i + 9), q.z + (seed(i + 5) - 0.3) * 1.0, 0.025 + 0.025 * seed(i + 1)); });
  return { kid: [v.x, v.y + 0.8, v.z + 0.4], contact: [v.x, v.y + 0.1, v.z + 0.6], water: [1.2, 1.2, 0.3], top: [-3.2, 3.8, 0], bottom: [3.0, 0.6, 0] };
};

// ── 부력의 이용
const lifeJacket = p => {
  tank(p, 0, 0, 4.4, 2.6, 2.0);
  const lv = 2.0;
  waterBlock(p, 0, 0, 4.34, 1.94, 0.01, lv, { opacity: 0.4 });
  const g = grp(p, 0, lv - 1.62, 0); child(g, 0, 0, { shirt: 0x3f6f9f, hip: [0, 0.95, 0], chest: [0, 1.62, 0], head: [0, 2.32, 0.04], hands: [[-0.95, 1.55, 0.25], [0.95, 1.55, 0.25]], elbows: [[-0.66, 1.38, 0.1], [0.66, 1.38, 0.1]], feet: [[-0.28, 0.12, 0.22], [0.28, 0.2, -0.2]], knees: [[-0.24, 0.55, 0.3], [0.22, 0.6, 0.05]] });
  vest(g, 0, 1.62, 0, 1.08);
  return { vest: [0, lv - 0.02, 0.45], center: [0, lv - 0.3, 0], water: [2.2, lv, 1.0], head: [0, lv + 1.0, 0], bottom: [0, lv - 0.55, 0.4] };
};
const balloonShot = p => { hotBalloon(p, 0, 0.3, 0, 1); return { envelope: [0, 3.9, 1.67], center: [0, 3.4, 0], basket: [0, 0.6, 0.35], flame: [0, 1.85, 0.2], top: [0, 5.6, 0], bottom: [0, 0.3, 0] }; };

// ── 시소: 2배 무거운 아이는 받침점에서 절반 거리(수평)
const seesawShot = p => { slab(p, 9.4, 2.6, 0xd9ccb0, 0.14); const o = F.seesaw(p, { d: 1.7, m: 2, s: 1.15, shirt: C.red }, { d: 3.4, m: 1, s: 0.85, shirt: C.green }); return { ...o, seatA: [-1.7, 1.13, 0.5], seatB: [3.4, 1.13, 0.5], top: [0, 1.13, 0.5] }; };

// ── 여는 그림: 야외 체육 공원
const climbWall = (p, x, z) => {
  const sh = new THREE.Shape(); [[-1.7, 0], [1.7, 0], [1.55, 2.0], [1.85, 3.5], [1.2, 4.9], [-1.0, 4.7], [-1.75, 3.0]].forEach((q, i) => sh[i ? 'lineTo' : 'moveTo'](...q));
  const e = new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 }); e.translate(0, 0, -0.3); mesh(p, e, matte(0xb9a488, { roughness: 0.95 }), x, 0, z);
  [[-0.9, 2.6, 0.9, 0xc9b596], [0.7, 3.7, 0.75, 0xa8957a], [0.6, 1.2, 0.95, 0xc3ad8d]].forEach(([a, b, r, c]) => { const m = mesh(p, new THREE.CircleGeometry(r, 5), matte(c), x + a, b, z + 0.39); m.rotation.z = a * 2; });
  N(46, i => { const a = -1.35 + 2.7 * seed(i * 3 + 1), b = 0.35 + 4.1 * ((i + 0.5) / 46); const m = ball(p, x + a, b, z + 0.43, 0.11, 0.075, 0.09, paint([C.red, C.yellow, C.green, C.blue, C.orange][i % 5], { roughness: 0.6 })); m.rotation.z = seed(i) * 3; });
  const k = grp(p, x + 0.15, 1.75, z + 0.78); k.scale.setScalar(0.72);
  child(k, 0, 0, { turn: PI, shirt: C.orange, hip: [0, 1.0, 0.0], chest: [0, 1.66, 0.02], head: [0, 2.26, -0.04], hands: [[-0.75, 2.75, 0.4], [0.55, 2.0, 0.42]], elbows: [[-0.75, 2.05, 0.1], [0.85, 1.55, 0.1]], feet: [[-0.28, 0.1, 0.38], [0.55, 0.6, 0.36]], knees: [[-0.55, 0.55, 0.05], [0.8, 1.05, 0.05]] });
  box(p, 3.9, 0.22, 1.5, matte(0x3f6f9f), x, 0.11, z + 0.9, 0.1);
  tube(p, [[x + 0.15, 2.5, z + 0.95], [x + 0.35, 3.6, z + 0.6], [x + 0.4, 4.8, z + 0.42]], 0.02, matte(C.red));
  return { climber: [x + 0.15, 2.9, z + 1.0] };
};
const opener = p => {
  sky(p, 0xcfe8f2);
  box(p, 44, 0.6, 26, matte(0x9cc06c), 0, -0.32, -4, 0.02);
  box(p, 44, 0.04, 1.3, matte(0xdccdaa), 0, -0.005, -0.75, 0.01);
  for (const [x, z, sx, sy, c] of [[-7, -11, 6, 1.7, 0x86b36a], [0.5, -12, 7, 2.1, 0x7aa862], [8, -11, 6, 1.6, 0x8fba70]]) quiet(ball(p, x, -0.3, z, sx, sy, 2, matte(c)));
  for (const [x, z, s, k] of [[-7.0, -3.6, 1.7, 0], [-5.3, -4.4, 1.4, 1], [-3.6, -3.8, 1.5, 0], [-2.2, -4.6, 1.2, 1], [3.0, -4.4, 1.5, 0], [4.6, -3.8, 1.2, 1], [6.2, -4.2, 1.7, 0], [7.4, -2.8, 1.3, 1]]) tree(p, x, 0, z, s, k);
  for (const [x, y, s] of [[-5.6, 4.55, 1.8], [-4.8, 4.7, 1.4], [3.9, 4.85, 2.0], [4.8, 4.65, 1.3]]) cloud(p, x, y, -5, s, 0.95, 0xffffff);
  for (let i = 0; i < 34; i++) box(p, 0.1, 0.75, 0.1, matte(0xf2ecdc), -8.3 + i * 0.5, 0.37, -2.35, 0.02); box(p, 17, 0.08, 0.08, matte(0xf2ecdc), 0, 0.58, -2.35, 0.02);
  box(p, 5.0, 0.44, 3.5, matte(0xe6dcc6), -4.7, 0.2, 1.0, 0.18); box(p, 4.4, 0.1, 2.9, matte(0x3a8fc4), -4.7, 0.4, 1.0, 0.05); waterBlock(p, -4.7, 1.0, 4.4, 2.9, 0.44, 0.52, { opacity: 0.8, foam: false });
  swimRing(p, -5.0, 0.68, 1.2, { R: 0.72, r: 0.26 });
  const fk = grp(p, -5.0, -0.02, 1.2); fk.scale.setScalar(0.7); child(fk, 0, 0, { turn: 0.25, shirt: C.yellow, hip: [0, 0.78, 0], chest: [0, 1.4, 0], head: [0, 2.0, 0.04], hands: [[-1.0, 1.3, 0.35], [0.85, 2.15, 0.2]], feet: [[-0.3, 0.7, 0.4], [0.3, 0.7, 0.4]] });
  ball(p, -3.4, 0.72, 0.4, 0.26, 0.26, 0.26, paint(C.red)); torus(p, 0.262, 0.04, paint(C.cream), -3.4, 0.72, 0.4);
  const t = grp(p, -1.35, 0, 1.9); trampoline(t, 0, 0, { r: 1.15, h: 0.62, sink: 0.1 });
  const j = grp(p, -1.35, 1.15, 1.9); j.scale.setScalar(0.66); child(j, 0, 0, { turn: -0.1, shirt: C.green, hands: [[-1.0, 2.4, 0], [1.0, 2.4, 0]], elbows: [[-0.75, 1.85, 0], [0.75, 1.85, 0]], feet: [[-0.42, 0.45, 0.2], [0.42, 0.45, 0.2]], knees: [[-0.45, 0.55, 0.55], [0.45, 0.55, 0.55]] });
  const w = climbWall(p, 0.9, -1.2);
  archer(p, 2.9, 1.7, { s: 0.92, turn: H - 0.12 }); target(p, 6.5, 1.3, { turn: -H + 0.62, s: 0.95 });
  box(p, 0.3, 0.05, 2.2, matte(0xf6f2e6), 2.3, 0.02, 1.7, 0.01);
  for (const [x, z] of [[-7.2, 2.8], [0.6, 2.9], [4.4, 3.0], [7.3, 2.2], [-2.6, -0.1]]) N(9, i => ball(p, x + (seed(i + x) - 0.5) * 0.9, 0.07, z + (seed(i + z + 20) - 0.5) * 0.5, 0.06, 0.05, 0.06, matte([0xf4f1ea, 0xf0bc3c, 0xe2736a][i % 3])));
  const bn = grp(p, 4.7, 0, 2.6); box(bn, 1.6, 0.12, 0.55, matte(0xc7955c), 0, 0.5, 0, 0.04); for (const q of [-0.62, 0.62]) box(bn, 0.14, 0.48, 0.45, matte(C.dark), q, 0.24, 0, 0.03); cyl(bn, 0.12, 0.12, 0.42, paint(C.blue), 0.35, 0.77, 0, 24); cyl(bn, 0.06, 0.06, 0.1, paint(C.cream), 0.35, 1.03, 0, 16); box(bn, 0.55, 0.14, 0.4, matte(C.red), -0.35, 0.63, 0, 0.05);
  ball(p, -0.1, 0.27, 2.75, 0.27, 0.27, 0.27, paint(C.yellow)); torus(p, 0.272, 0.025, paint(C.green), -0.1, 0.27, 2.75);
  for (let i = 0; i < 5; i++) box(p, 0.85, 0.03, 0.62, matte(0xdccdaa), -5.2 + i * 2.5, 0.005, 3.2 + 0.1 * (i % 2), 0.01);
  return { pool: [-5.0, 1.1, 1.6], floatKid: [-5.0, 1.45, 1.6], jumper: [-1.35, 2.2, 2.1], trampoline: [-1.35, 0.6, 3.0], climber: w.climber, bow: [4.0, 1.7, 1.5], target: [6.5, 1.55, 1.5] };
};

// ── 개념 쪽에 더한 장면: 힘의 효과, 닿는 힘·떨어진 힘, 상자 밀고 당기기, 중력의 이용
const crateBox = (p, x, y, z, w = 1.7, h = 1.35) => { const g = grp(p, x, y, z); box(g, w, h, 1.2, matte(0xc99a62, { roughness: 0.7 }), 0, h / 2, 0, 0.05); box(g, 0.26, h + 0.012, 1.214, matte(0xe6c896), 0, h / 2, 0, 0.01); for (const yy of [0.07, h - 0.07]) box(g, w + 0.014, 0.07, 1.214, matte(0xa9773f), 0, yy, 0, 0.01); return g; };
const floorBoard = (p, w, d = 2.2) => slab(p, w, d, 0xdccba8, 0.18);
const pusher = (p, x, shirt, dir = 1) => child(p, x, 0, { turn: dir * H, shirt, hip: [0, 0.88, -0.12], chest: [0, 1.46, 0.1], head: [0, 2.04, 0.2], hands: [[-0.26, 1.16, 0.74], [0.26, 1.16, 0.74]], feet: [[-0.18, 0.08, -0.6], [0.2, 0.08, 0.02]], knees: [[-0.18, 0.46, -0.4], [0.2, 0.52, 0.14]] });
const puller = (p, x, shirt, dir = 1) => child(p, x, 0, { turn: dir * H, shirt, hip: [0, 0.86, -0.18], chest: [0, 1.5, -0.34], head: [0, 2.1, -0.34], hands: [[-0.14, 1.06, 0.36], [0.14, 1.06, 0.42]], feet: [[-0.18, 0.08, 0.34], [0.18, 0.08, -0.26]] });
const push1 = p => { floorBoard(p, 4.8); crateBox(p, 0.65, 0, 0); pusher(p, -0.98, 0x2f6b4a); return { point: [-0.2, 1.16, 0.62], center: [0.65, 0.68, 0.62], left: [-0.2, 0.68, 0.62], right: [1.5, 0.68, 0.62], top: [0.65, 1.35, 0], under: [0.65, 0.02, 0.62] }; };
const push2 = p => { floorBoard(p, 5.2); crateBox(p, 1.0, 0, 0, 1.8, 1.45); pusher(p, -0.66, 0x2f6b4a); const g = grp(p, 0, 0, -0.8); pusher(g, -1.55, 0xc8553d); line(p, [-0.82, 1.16, -0.8], [0.1, 1.16, -0.45], matte(0xf3cda6), 0.085); return { center: [1.0, 0.72, 0.62], left: [0.1, 0.72, 0.62], right: [1.9, 0.72, 0.62], top: [1.0, 1.45, 0] }; };
const tug2 = p => { floorBoard(p, 8.2); crateBox(p, 0, 0, 0, 1.6, 1.2); puller(p, -2.75, 0xc8553d, -1); puller(p, 2.75, 0x3f6f9f, 1); for (const s of [-1, 1]) line(p, [s * 0.8, 0.82, 0.2], [s * 2.55, 1.06, 0.04], matte(0x9a6a3a), 0.035); return { center: [0, 0.62, 0.62], left: [-0.8, 0.82, 0.62], right: [0.8, 0.82, 0.62] }; };
const crateShot = p => { floorBoard(p, 3.6); crateBox(p, 0, 0, 0); return { center: [0, 0.68, 0.62], top: [0, 1.35, 0], under: [0, 0.02, 0.62], left: [-0.86, 0.68, 0.62], right: [0.86, 0.68, 0.62] }; };
const skinM = () => matte(C.skin, { roughness: 0.6 });
const clayShot = p => {
  slab(p, 3.4, 2.2, 0xd9b47e, 0.18); const m = matte(0x7fae5c, { roughness: 0.85 });
  ball(p, 0, 0.3, 0, 1.15, 0.4, 0.9, m); const dent = torus(p, 0.22, 0.07, m, 0.04, 0.66, 0.05); dent.rotation.x = -H;
  const g = grp(p, 0.04, 0.66, 0.05), k = skinM();
  tube(g, [[0, 0.02, 0], [0.16, 0.42, 0], [0.36, 0.68, 0]], 0.14, k); ball(g, 0, 0.02, 0, 0.14, 0.14, 0.14, k); ball(g, 0.52, 0.82, 0, 0.34, 0.28, 0.33, k);
  for (let i = 0; i < 3; i++) tube(g, [[0.5, 0.82, 0.2 - i * 0.2], [0.26, 0.66, 0.24 - i * 0.22], [0.34, 0.5, 0.24 - i * 0.22]], 0.095, k);
  tube(g, [[0.6, 0.88, 0], [1.0, 1.1, 0], [1.3, 1.26, 0]], 0.22, k); tube(g, [[1.12, 1.16, 0], [1.55, 1.42, 0], [1.9, 1.6, 0]], 0.29, matte(C.blue));
  return { touch: [0, 0.66, 0.2], center: [0, 0.3, 0.8] };
};
const cartShot = p => {
  floorBoard(p, 5.0); const g = grp(p, 0.5, 0, 0);
  box(g, 2.2, 0.16, 1.2, paint(C.red), 0, 0.55, 0, 0.05); box(g, 1.3, 0.78, 0.9, matte(0xc99a62), 0.25, 1.02, 0, 0.05);
  for (const x of [-0.72, 0.72]) for (const z of [-0.62, 0.62]) { torus(g, 0.24, 0.085, matte(0x2d2e30), x, 0.32, z); cyl(g, 0.1, 0.1, 0.12, metal(), x, 0.32, z).rotation.x = H; }
  line(g, [-1.05, 0.6, 0], [-1.35, 1.45, 0], metal(), 0.06); line(g, [-1.35, 1.45, -0.45], [-1.35, 1.45, 0.45], metal(), 0.06);
  grip(p, -0.85, 1.45, 0.1, { flip: true, sleeve: C.green });
  return { point: [-0.85, 1.45, 0.3], center: [0.75, 1.0, 0.6] };
};
const racketShot = p => {
  const g = grp(p, -0.35, 1.75, 0), m = paint(C.green);
  const rim = torus(g, 0.95, 0.09, m, 0, 0, 0); rim.scale.set(0.82, 1.12, 1); rim.rotation.y = 0.9;
  const net = grp(g, 0, 0, 0); net.rotation.y = 0.9; for (let i = -5; i <= 5; i++) { const x = i * 0.13, a = 1.05 * Math.sqrt(1 - (x / 0.77) ** 2); line(net, [x, -a, 0], [x, a, 0], matte(0x8b8f95), 0.009); const y = i * 0.18, b = 0.77 * Math.sqrt(1 - (y / 1.05) ** 2); line(net, [-b, y, 0], [b, y, 0], matte(0x8b8f95), 0.009); }
  line(g, [0, -1.04, 0], [-0.32, -1.62, 0], m, 0.09); line(g, [-0.32, -1.62, 0], [-0.62, -2.1, 0], matte(0x2d2e30), 0.14);
  const b = grp(p, 0.3, 1.82, 0.22); b.rotation.y = 0.9 - H; b.scale.set(0.74, 1.08, 1.08); ball(b, 0, 0, 0, 0.42, 0.42, 0.42, matte(0xd5e04a, { roughness: 0.9 })); torus(b, 0.3, 0.018, matte(0xffffff), 0.3, 0, 0).rotation.y = H;
  return { ball: [0.3, 1.82, 0.22], hit: [0.62, 1.84, 0.3] };
};
const doorShot = p => {
  floorBoard(p, 3.6, 2.6); const f = matte(0x9c7146);
  for (const x of [-1.05, 1.05]) box(p, 0.18, 3.0, 0.26, f, x, 1.5, -0.6, 0.03); box(p, 2.28, 0.18, 0.26, f, 0, 3.02, -0.6, 0.03);
  const d = grp(p, -0.96, 0, -0.6); d.rotation.y = 0.42; box(d, 1.9, 2.9, 0.12, paint(0xd9b47e, { roughness: 0.55 }), 0.95, 1.46, 0, 0.03); for (const y of [0.8, 2.1]) box(d, 1.35, 0.95, 0.03, matte(0xc99a62), 0.95, y, 0.07, 0.02); ball(d, 1.68, 1.45, 0.14, 0.1, 0.1, 0.1, metal(0xc9a24a));
  const g = grp(p, 0.15, 1.75, 0.02); g.rotation.y = -H + 0.42; grip(g, 0, 0, 0, { sleeve: C.blue });
  return { point: [0.12, 1.75, -0.1] };
};
const sledShot = p => {
  slab(p, 6.0, 2.4, 0xf4f8fa, 0.2); const w = matte(C.woodD), m = metal(0xbfc8d0);
  for (const z of [-0.45, 0.45]) { tube(p, [[-1.9, 0.14, z], [-0.2, 0.12, z], [0.3, 0.16, z], [0.62, 0.46, z]], 0.06, m); for (const x of [-1.6, -0.2]) line(p, [x, 0.14, z], [x, 0.52, z], m, 0.05); }
  for (let i = 0; i < 4; i++) box(p, 0.42, 0.1, 1.15, matte(C.wood), -1.65 + i * 0.5, 0.57, 0, 0.03); box(p, 0.8, 0.6, 0.7, paint(C.red), -1.15, 0.94, 0, 0.12);
  line(p, [0.6, 0.46, 0], [1.9, 1.0, 0], w, 0.035); grip(p, 1.9, 1.0, 0, { sleeve: C.blue });
  return { point: [0.62, 0.5, 0.45], hand: [1.9, 1.0, 0.3] };
};
const magnetShot = p => {
  slab(p, 3.6, 2.2, 0xe9e2d2, 0.14);
  const g = grp(p, -0.95, 1.0, 0); box(g, 0.9, 0.5, 0.5, paint(0xdf3a33), -0.45, 0, 0, 0.07); box(g, 0.9, 0.5, 0.5, paint(0x2166cc), 0.45, 0, 0, 0.07);
  const n = grp(p, 1.05, 1.0, 0); cyl(n, 0.07, 0.07, 1.0, metal(0x9aa5b1), 0, 0, 0).rotation.z = H; const tip = mesh(n, new THREE.ConeGeometry(0.07, 0.24, 24), metal(0x9aa5b1), -0.61, 0, 0); tip.rotation.z = H; cyl(n, 0.18, 0.18, 0.07, metal(0x8a95a2), 0.52, 0, 0).rotation.z = H;
  for (const x of [-0.95, 1.05]) cyl(p, 0.07, 0.1, 0.72, matte(0xbfb6a4), x, 0.36, 0);
  return { magnet: [-0.05, 1.0, 0.26], nail: [0.32, 1.0, 0.1] };
};
const rainShot = p => {
  slab(p, 4.2, 2.0, 0x7d9c4c, 0.22); box(p, 4.2, 0.14, 2.0, matte(0x8a5a35), 0, -0.29, 0, 0.03);
  A.grass(p, [-2.02, 2.02, -0.92, 0.92], { n: 900, size: 0.13, skip: (x, z) => (x / 1.15) ** 2 + (z / 0.62) ** 2 < 1 });
  const pool = mesh(p, new THREE.CircleGeometry(1, 64), soft(0x6fbfe6, 0.92), 0, 0.012, 0); pool.rotation.x = -H; pool.scale.set(1.15, 0.62, 1);
  for (const [x, z, r] of [[-0.55, 0.1, 0.2], [0.35, -0.2, 0.26], [0.62, 0.25, 0.14], [-0.1, 0.34, 0.11]]) for (const k of [1, 0.55]) { const t = torus(p, r * k, 0.011, matte(0xf2fbff), x, 0.022, z); t.rotation.x = H; t.scale.set(1, 0.6, 1); for (let q = 0; q < 3; q++) if (k === 1) drop(p, x + (q - 1) * r * 0.7, 0.09 + 0.05 * (q % 2), z, 0.025); }
  const geo = new THREE.SphereGeometry(1, 48, 32);
  const lobes = [[-1.15, 3.2, 0, 0.56, 0.44], [-0.55, 3.52, 0.05, 0.74, 0.68], [0.3, 3.62, -0.05, 0.82, 0.76], [1.02, 3.34, 0, 0.66, 0.56], [1.45, 3.12, 0.05, 0.42, 0.34], [-0.1, 3.18, 0.3, 0.8, 0.48], [0.62, 3.15, 0.34, 0.6, 0.42], [-0.72, 3.14, 0.3, 0.6, 0.4]];
  lobes.forEach(([x, y, z, r, ry], n) => { const g = geo.clone(), a = g.attributes.position, col = []; for (let i = 0; i < a.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(a, i), k = 1 + 0.09 * sin(v.x * 7 + n) * sin(v.y * 8 - n * 2) * sin(v.z * 6 + 1) + 0.04 * sin(v.x * 15 + v.y * 13 + v.z * 14); v.multiplyScalar(k); v.y = v.y < -0.45 ? -0.45 + (v.y + 0.45) * 0.3 : v.y; a.setXYZ(i, v.x, v.y, v.z); const c = new THREE.Color(0x8796a8).lerp(new THREE.Color(0xeef2f6), Math.max(0, Math.min(1, (v.y + 0.45) * 0.85 + (y - 3.2) * 0.45))); col.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const m = mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 1, emissive: 0x2a333f }), x, y, z); m.scale.set(r, ry, r * 0.8); m.userData.noShadow = true; });
  N(60, i => { const x = -1.45 + 2.95 * ((i % 12) + 0.15 + 0.7 * seed(i * 3.7 + 2)) / 12, y = 0.35 + 2.25 * ((Math.floor(i / 12) + 0.1 + 0.9 * seed(i * 5.3 + 11)) / 5), z = 1.0 * (seed(i + 8) - 0.5); line(p, [x + 0.035, y + 0.3, z], [x, y + 0.05, z], soft(0x6bb6e2, 0.6), 0.011); drop(p, x, y, z, 0.042); });
  return { top: [0, 3.0, 0.5], low: [0, 0.3, 0.5] };
};
const damShot = p => {
  slab(p, 5.4, 2.4, 0x7d9c4c, 0.18); box(p, 5.4, 0.16, 2.4, matte(0x8a5a35), 0, -0.26, 0, 0.03);
  A.grass(p, [-2.65, 2.65, -1.15, 1.15], { n: 800, size: 0.13, skip: (x, z) => x > -1.2 && x < 2.45 && Math.abs(z) < 0.95 });
  const tone = [0x9b948a, 0x8a837a, 0xaaa398, 0x7f786f];
  for (let r = 0; r < 8; r++) { let x = -2.5; let k = 0; while (x < -1.08) { let w = 0.36 + 0.3 * seed(r * 7 + k); if (x + w > -1.2) w = -1.0 - x; box(p, w - 0.025, 0.31, 1.5 + 0.07 * seed(r + k * 5), matte(tone[(r * 3 + k) % 4], { roughness: 0.96 }), x + w / 2, 0.17 + r * 0.33, 0.03 * (seed(k + r * 11) - 0.5), 0.09); x += w; k++; } }
  const wd = matte(0xa8723f), wl = matte(0xd9a766);
  box(p, 1.62, 0.09, 0.74, wd, -1.62, 2.69, 0, 0.02); for (const z of [-0.36, 0.36]) box(p, 1.62, 0.24, 0.08, wl, -1.62, 2.82, z, 0.02); box(p, 0.09, 0.24, 0.72, wl, -2.4, 2.82, 0, 0.02);
  box(p, 1.56, 0.1, 0.62, soft(C.water, 0.82), -1.62, 2.8, 0, 0.03);
  const fall = [[-0.9, 2.8, 0], [-0.55, 2.7, 0], [-0.3, 2.35, 0], [-0.2, 1.8, 0]];
  for (const [dz, r] of [[-0.19, 0.075], [-0.07, 0.11], [0.07, 0.11], [0.19, 0.075]]) tube(p, fall.map(([x, y], i) => [x + (i > 1 ? 0.03 * sin(dz * 30) : 0), y, dz]), r, soft(0x6fc4ee, 0.78), { n: 50 });
  for (const dz of [-0.12, 0.02, 0.15]) tube(p, fall.map(([x, y]) => [x + 0.06, y + 0.04, dz]), 0.018, soft(0xffffff, 0.85), { n: 50 });
  N(26, i => drop(p, -0.42 + 0.34 * seed(i + 3), 0.5 + 1.4 * seed(i + 9), 0.5 * (seed(i + 4) - 0.5), 0.035));
  const g = grp(p, 0.55, 1.35, 0);
  for (const z of [-0.34, 0.34]) { torus(g, 0.9, 0.065, wd, 0, 0, z); torus(g, 0.62, 0.035, wd, 0, 0, z); for (let i = 0; i < 8; i++) line(g, [0, 0, z], [0.9 * cos(i * PI / 4 + 0.2), 0.9 * sin(i * PI / 4 + 0.2), z], wd, 0.045); torus(g, 0.14, 0.05, metal(0x6d757f), 0, 0, z); }
  for (let i = 0; i < 16; i++) { const b = grp(g, 0, 0, 0); b.rotation.z = i * PI / 8 + 0.2; box(b, 0.34, 0.06, 0.7, wl, 0.9, 0, 0, 0.015); box(b, 0.05, 0.19, 0.7, wd, 1.05, 0.08, 0, 0.012); }
  cyl(g, 0.085, 0.085, 1.25, metal(), 0, 0, 0).rotation.x = H;
  for (const z of [-0.6, 0.6]) { for (const x of [0.1, 1.0]) line(p, [x, 0, z], [0.55, 1.36, z], wd, 0.075); line(p, [0.27, 0.5, z], [0.83, 0.5, z], wd, 0.05); box(p, 0.24, 0.2, 0.12, wl, 0.55, 1.35, z, 0.04); }
  box(p, 3.3, 0.16, 1.7, soft(0x4fa9d8, 0.85), 0.72, 0.07, 0, 0.05);
  for (const [x, z, r] of [[-0.18, 0, 0.3], [-0.18, 0.02, 0.5], [1.5, 0.3, 0.3], [1.9, -0.35, 0.22]]) { const t = torus(p, r, 0.012, matte(0xf2fbff), x, 0.155, z); t.rotation.x = H; t.scale.set(1, 0.7, 1); }
  N(34, i => ball(p, -0.42 + 0.5 * seed(i + 61), 0.16 + 0.06 * seed(i + 2), 0.55 * (seed(i + 71) - 0.5), 0.05, 0.035, 0.05, matte(0xf4fcff)));
  N(22, i => A.pebble(p, -0.9 + 3.3 * seed(i + 5), 0.1, (i % 2 ? 1 : -1) * (0.9 + 0.12 * seed(i)), 0.1 + 0.08 * seed(i + 1), tone[i % 4]));
  return { water: [-0.2, 2.0, 0.2], wheel: [0.55, 1.35, 0.6] };
};
const plumbShot = p => {
  slab(p, 3.2, 1.8, 0xd9ccb0, 0.16); box(p, 0.8, 3.3, 0.9, matte(0xe4d3bd), -0.7, 1.65, -0.1, 0.03); for (let i = 0; i < 9; i++) line(p, [-1.1, 0.33 + i * 0.36, 0.36], [-0.3, 0.33 + i * 0.36, 0.36], matte(0xb7a48a), 0.012);
  line(p, [-0.3, 3.2, 0.1], [0.45, 3.2, 0.1], matte(C.woodD), 0.06); line(p, [0.4, 3.2, 0.1], [0.4, 0.95, 0.1], matte(0x3d3a34), 0.018);
  const m = metal(0xc9a24a, { roughness: 0.3 }); cyl(p, 0.2, 0.2, 0.22, m, 0.4, 0.86, 0.1); const tip = mesh(p, new THREE.ConeGeometry(0.2, 0.42, 36), m, 0.4, 0.54, 0.1); tip.rotation.x = PI; torus(p, 0.05, 0.016, m, 0.4, 0.99, 0.1);
  return { bob: [0.4, 0.75, 0.3], string: [0.4, 2.2, 0.1] };
};
const slopeShot = p => {
  const a = 0.36, L = 4.2, g = grp(p, 0, 0, 0); const s = new THREE.Shape(); s.moveTo(-2.0, 0); s.lineTo(2.0, 0); s.lineTo(2.0, 4.0 * Math.tan(a)); s.closePath(); const e = new THREE.ExtrudeGeometry(s, { depth: 1.6, bevelEnabled: false }); e.translate(0, 0, -0.8); mesh(g, e, matte(0xd8a86a));
  const k = grp(p, 0.15, 2.15 * Math.tan(a), 0); k.rotation.z = a; woodBlock(k, 0, 0, 0, { w: 1.25, h: 0.65, d: 0.9, hook: false });
  return { block: [0.15 - 0.33 * sin(a), 2.15 * Math.tan(a) + 0.33 * cos(a), 0.46], contact: [0.15, 2.15 * Math.tan(a), 0.82], low: [-2.0, 0, 0.82], high: [2.0, 4.0 * Math.tan(a), 0.82] };
};
// ── 문항·유형·탐구 그림용 장면
const woodM = () => matte(0xd9a766, { roughness: 0.62 });
const strip = (p, w, d = 2.0, c = 0xd9b47e) => { box(p, w, 0.22, d, matte(c, { roughness: 0.66 }), 0, -0.11, 0, 0.05); };
const carton = (p, x, y, z, w = 1.6, h = 1.2, d = 1.2, c = 0xc99a62) => { const g = grp(p, x, y, z); box(g, w, h, d, matte(c), 0, h / 2, 0, 0.06); box(g, w * 0.2, 0.016, d + 0.01, matte(0xe8cc96), 0, h + 0.004, 0, 0.004); box(g, w * 0.2, h * 0.34, 0.012, matte(0xe8cc96), 0, h * 0.83, d / 2 + 0.004, 0.003); line(g, [-w / 2 + 0.05, h, 0], [w / 2 - 0.05, h, 0], matte(0x8a6238), 0.008); return g; };
const palm = (p, x, y, z, s = 1, sleeve = 0x3f6f9f) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const k = skinM(); ball(g, 0.12, 0.04, 0, 0.42, 0.18, 0.4, k); for (let i = 0; i < 4; i++) tube(g, [[-0.14, 0.04, 0.27 - i * 0.18], [-0.46, 0.0, 0.3 - i * 0.2], [-0.72 + 0.08 * Math.abs(i - 1.5), -0.08, 0.31 - i * 0.21]], 0.09, k, { n: 20 }); tube(g, [[0.1, -0.03, 0.34], [-0.14, -0.08, 0.52], [-0.34, -0.14, 0.56]], 0.11, k); tube(g, [[0.42, 0.08, 0], [0.9, 0.32, 0], [1.25, 0.56, 0]], 0.22, k); tube(g, [[1.05, 0.43, 0], [1.6, 0.82, 0], [1.95, 1.1, 0]], 0.29, matte(sleeve)); return g; };
const qPusher = (p, x, z, dir, shirt) => child(p, x, z, { turn: dir * H, shirt, hip: [0, 0.9, -0.12], chest: [0, 1.46, 0.22], head: [0, 2.0, 0.4], hands: [[-0.26, 1.36, 0.92], [0.26, 1.36, 0.92]], elbows: [[-0.46, 1.2, 0.52], [0.46, 1.2, 0.52]], feet: [[-0.18, 0.08, -0.78], [0.18, 0.08, -0.05]], knees: [[-0.18, 0.5, -0.5], [0.18, 0.55, 0.2]] });
const tugger = (p, x, z, dir, shirt) => child(p, x, z, { turn: dir * H, shirt, hip: [0, 0.86, -0.18], chest: [0, 1.46, -0.42], head: [0, 2.04, -0.48], hands: [[-0.08, 1.22, 0.16], [0.08, 1.22, 0.48]], elbows: [[-0.45, 1.2, -0.3], [0.45, 1.2, -0.05]], feet: [[-0.18, 0.08, 0.52], [0.18, 0.08, 0.18]], knees: [[-0.18, 0.52, 0.22], [0.18, 0.55, 0.02]] });
const dolly = (p, x, z = 0) => { const g = grp(p, x, 0, z), f = paint(C.green); box(g, 2.2, 0.18, 1.2, f, 0, 0.62, 0, 0.06); for (const sx of [-0.75, 0.75]) for (const sz of [-0.64, 0.64]) F.wheel(g, sx, 0.3, sz, 0.3); carton(g, -0.45, 0.72, 0, 0.95, 0.85, 0.9, 0xc99a62); carton(g, 0.55, 0.72, 0, 0.9, 0.62, 0.9, 0xd8ae78); for (const s of [-1, 1]) { line(g, [s * 1.1, 0.62, -0.45], [s * 1.34, 1.36, -0.45], metal(), 0.05); line(g, [s * 1.1, 0.62, 0.45], [s * 1.34, 1.36, 0.45], metal(), 0.05); line(g, [s * 1.34, 1.36, -0.45], [s * 1.34, 1.36, 0.45], metal(), 0.06); } };
const cartOut = { c: [0, 0, 0], left: [-1.34, 1.36, 0.45], right: [1.34, 1.36, 0.45], mid: [0, 0.68, 0.62], top: [0, 1.6, 0], ground: [0, 0.02, 0.8] };
const qCart = p => { strip(p, 4.2); dolly(p, 0); return { left: [-1.34, 1.36, 0.45], right: [1.34, 1.36, 0.45], mid: [0, 0.64, 0.66], ground: [0, 0.02, 0.8] }; };
const qCart2 = p => { strip(p, 7.4, 2.4); dolly(p, 0.9); qPusher(p, -1.45, -0.5, 1, 0xd9a441); qPusher(p, -1.45, 0.55, 1, C.red); return { a: [-1.0, 2.2, -0.5], b: [-1.0, 1.2, 0.8], handle: [-0.44, 1.36, 0.45], right: [2.24, 1.36, 0.45], mid: [0.9, 0.62, 0.66], ground: [0.9, 0.02, 0.8], top: [0.9, 1.6, 0] }; };
const qCart4 = p => { strip(p, 10.4, 2.4); dolly(p, 0); qPusher(p, -2.35, -0.5, 1, 0xd9a441); qPusher(p, -2.35, 0.55, 1, C.red); qPusher(p, 2.35, -0.5, -1, C.blue); qPusher(p, 2.35, 0.55, -1, C.green); return { l1: [-2.0, 2.2, -0.5], l2: [-2.0, 1.2, 0.8], r1: [2.0, 2.2, -0.5], r2: [2.0, 1.2, 0.8], mid: [0, 0.62, 0.66], top: [0, 1.7, 0] }; };
const qPush = p => { strip(p, 7.0, 2.4); carton(p, 1.0, 0, 0, 2.0, 1.55, 1.3); qPusher(p, -1.15, -0.45, 1, 0xd9a441); qPusher(p, -1.15, 0.55, 1, C.red); return { a: [-0.8, 2.2, -0.45], b: [-0.8, 1.1, 0.8], box: [1.0, 0.8, 0.7], right: [2.0, 1.1, 0.4], top: [1.0, 1.55, 0] }; };
const qTug = p => { strip(p, 14.6, 1.8, 0xd9ccb0); line(p, [-6.6, 1.22, 0.02], [6.6, 1.22, 0.02], matte(0xb58a52), 0.055); box(p, 0.16, 0.34, 0.1, paint(C.red), 0, 1.06, 0.02, 0.02); line(p, [0, 0.01, -0.85], [0, 0.01, 0.85], matte(0xffffff), 0.04); const out = {}; [-5.4, -3.55, -1.7].forEach((x, i) => { tugger(p, x, 0, 1, C.red); out['l' + i] = [x, 2.5, 0]; }); [1.7, 3.55, 5.4].forEach((x, i) => { tugger(p, x, 0, -1, C.blue); out['r' + i] = [x, 2.5, 0]; }); out.mid = [0, 1.22, 0]; return out; };
const qCrate = p => { strip(p, 5.4, 2.0); carton(p, 0, 0, 0, 1.9, 1.35, 1.25); return { left: [-0.95, 0.72, 0.64], right: [0.95, 0.72, 0.64], center: [0, 0.68, 0.66], top: [0, 1.35, 0.3], floor: [0, 0.0, 0.66] }; };
const floorBox = (surface, load) => p => {
  if (surface === 'ice') { box(p, 6.2, 0.22, 2.0, matte(0xcfe8f4, { roughness: 0.12 }), 0, -0.11, 0, 0.05); for (const [x, z] of [[-2.2, 0.4], [0.6, -0.3], [1.9, 0.5]]) line(p, [x, 0.004, z], [x + 0.9, 0.004, z - 0.35], soft(0xffffff, 0.9), 0.016); }
  else { strip(p, 6.2, 2.0, 0xc7955c); for (let i = 0; i < 5; i++) line(p, [-3.05, 0.003, -0.8 + i * 0.4], [3.05, 0.003, -0.8 + i * 0.4], matte(0x99663a), 0.009); }
  carton(p, -1.6, 0, 0, 1.7, 1.15, 1.15);
  if (load) { carton(p, -1.85, 1.16, 0, 0.9, 0.7, 0.8, 0x9c7a4e); carton(p, -1.05, 1.16, 0, 0.62, 0.5, 0.7, 0x8a6a44); }
  torus(p, 0.09, 0.027, metal(), -0.68, 0.6, 0.1); line(p, [-0.62, 0.6, 0.1], [1.5, 0.6, 0.1], matte(0x9a6a3a), 0.028); grip(p, 1.5, 0.6, 0.1, { sleeve: C.blue });
  return { hook: [-0.66, 0.6, 0.1], rope: [0.4, 0.6, 0.1], box: [-1.6, 0.6, 0.6], floor: [0.6, 0, 0.9] };
};
const floorView = { elev: 0.24, turn: -0.16, view: [7.2, 3.6], look: [0.1, 0.8, 0], px: 190, ground: 0.2 };
const incline = p => {
  const a = 0.42, L = 5.6, s = grp(p, 0, 0, 0);
  const shp = new THREE.Shape(); shp.moveTo(-2.6, 0); shp.lineTo(2.6, 0); shp.lineTo(-2.6, 2.32); shp.closePath();
  const e = new THREE.ExtrudeGeometry(shp, { depth: 1.5, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }); e.translate(0, 0, -0.75); mesh(s, e, matte(0xc7955c, { roughness: 0.65 }), 0, 0.02, 0);
  const ang = Math.atan2(2.32, 5.2), g = grp(p, -0.5, 0.02 + 2.32 * (2.6 + 0.5) / 5.2, 0); g.rotation.z = -ang; woodBlock(g, 0, 0.02, 0, { w: 1.5, h: 0.8, d: 1.0, hook: false });
  box(p, 6.0, 0.2, 2.0, matte(0xe0cfae), 0, -0.1, 0, 0.04);
  const c = [-0.5 + sin(ang) * 0.42, 0.02 + 2.32 * 3.1 / 5.2 + cos(ang) * 0.42, 0.55];
  return { block: c, up: [-2.6, 2.34, 0.75], down: [2.6, 0.04, 0.75] };
};
// 손으로 누른 찰흙
const clayPress = p => { strip(p, 3.4, 2.0, 0xe4d3ae); const clay = matte(0xc4704a, { roughness: 0.95 }); lathe(p, [[0, 0], [0.9, 0.0], [1.12, 0.14], [1.1, 0.34], [0.9, 0.46], [0.45, 0.44], [0, 0.38]], clay, 0, 0.01, 0); palm(p, 0.05, 0.6, 0, 1.0); return { press: [-0.1, 0.8, 0], clay: [-0.9, 0.3, 0.5] }; };
const soccer = (p, x, y, z, r) => { const g = grp(p, x, y, z); ball(g, 0, 0, 0, r, r, r, paint(0xf7f5ef, { roughness: 0.45 })); const k = matte(0x2c333c); const dirs = [[0, 0, 1], [0.89, 0, 0.45], [-0.89, 0, 0.45], [0.28, 0.85, 0.45], [-0.72, 0.53, 0.45], [0.28, -0.85, 0.45], [-0.72, -0.53, 0.45], [0, 0.95, -0.3], [0, -0.95, -0.3]]; for (const d of dirs) { const v = new THREE.Vector3(...d).normalize(); const m = mesh(g, new THREE.CircleGeometry(r * 0.27, 5), k, v.x * r * 1.008, v.y * r * 1.008, v.z * r * 1.008); m.lookAt(m.parent.localToWorld(v.clone().multiplyScalar(r * 3))); } return g; };
const footStop = p => { strip(p, 4.6, 2.0, 0x9cc06c); soccer(p, 0.55, 0.55, 0, 0.55); tube(p, [[-1.4, 2.5, 0], [-0.75, 1.5, 0], [-0.25, 0.85, 0]], 0.25, matte(0x4b5568)); tube(p, [[-0.33, 0.98, 0], [-0.18, 0.72, 0]], 0.2, matte(0xf4f1ea)); const sh = grp(p, -0.13, 0.66, 0); sh.rotation.z = -0.75; box(sh, 0.8, 0.34, 0.46, paint(C.red), 0.1, 0, 0, 0.15); box(sh, 0.84, 0.1, 0.5, matte(0xf4f1ea), 0.1, -0.18, 0, 0.04); return { ball: [0.55, 0.55, 0.55], top: [0.55, 1.1, 0], left: [1.1, 0.55, 0] }; };
const racket = p => {
  const g = grp(p, -0.1, 1.5, 0); g.rotation.z = -0.28; const fr = paint(C.red);
  const rim = torus(g, 0.95, 0.075, fr, 0, 0, 0); rim.scale.x = 0.8; rim.rotation.y = 0;
  for (let i = -5; i <= 5; i++) { const x = i * 0.12, h = 0.95 * Math.sqrt(1 - (x / 0.76) ** 2); line(g, [x, -h, 0], [x, h, 0], matte(0xd9d4c4), 0.008); }
  for (let i = -6; i <= 6; i++) { const y = i * 0.13, w = 0.76 * Math.sqrt(1 - (y / 0.95) ** 2); line(g, [-w, y, 0], [w, y, 0], matte(0xd9d4c4), 0.008); }
  line(g, [-0.45, -0.77, 0], [0, -1.35, 0], fr, 0.055); line(g, [0.45, -0.77, 0], [0, -1.35, 0], fr, 0.055); line(g, [0, -1.3, 0], [0, -2.1, 0], matte(0x2c333c), 0.11); grip(g, 0, -1.95, 0.05, { flip: true, sleeve: C.green, rot: 0, s: 0.95 });
  const b = grp(g, 0.1, 0.12, 0.36); const t = ball(b, 0, 0, 0, 0.4, 0.4, 0.27, matte(0xc9e04a, { roughness: 0.9 })); const seam = torus(b, 0.3, 0.022, matte(0xffffff), 0.14, 0, 0.14); seam.scale.set(0.6, 1, 1);
  return { ball: [0.02, 1.64, 0.6], out: [0.9, 2.0, 0.5] };
};
const cartOne = p => { strip(p, 6.0, 2.2); dolly(p, 0.75); qPusher(p, -1.55, 0.1, 1, C.red); return { hand: [-0.55, 1.36, 0.45], right: [2.1, 1.36, 0.45], mid: [0.75, 0.62, 0.66] }; };
// 카드와 두 용수철저울(위에서 봄)
const cardPull = (pl, pr, off) => p => {
  box(p, 11.2, 0.3, 4.2, woodM(), 0, -0.15, 0, 0.08); box(p, 7.6, 0.02, 3.4, matte(0xfbfaf4), 0, 0.012, 0, 0.004);
  const grid = matte(0xc3cfc8);
  for (let i = -12; i <= 12; i++) line(p, [i * 0.3, 0.025, -1.65], [i * 0.3, 0.025, 1.65], grid, 0.006);
  for (let i = -5; i <= 5; i++) line(p, [-3.75, 0.025, i * 0.3], [3.75, 0.025, i * 0.3], grid, 0.006);
  box(p, 1.5, 0.07, 1.5, matte(0xf0bc3c), 0, 0.08, 0, 0.02);
  const out = { card: [0, 0.14, 0] };
  for (const [s, pull, k] of [[-1, pl, 'L'], [1, pr, 'R']]) {
    const z = off ? s * 0.55 : 0, g = grp(p, s * 3.75, 0.2, z); g.rotation.x = -H;
    meter(g, 0, 0, 0, { pull: pull * 0.16, rot: s < 0 ? H : -H });
    const hx = s * (3.75 - 2.46 - pull * 0.16);
    torus(p, 0.09, 0.022, metal(), s * 0.62, 0.16, z).rotation.x = -H; line(p, [s * 0.62, 0.17, z], [hx, 0.2, z], matte(0x9a6a3a), 0.026);
    out['hole' + k] = [s * 0.62, 0.17, z]; out['meter' + k] = [s * (3.75 - 1.13), 0.4, z]; out['end' + k] = [s * 3.75, 0.2, z]; out['str' + k] = [s * 1.0, 0.2, z];
  }
  return out;
};
const cardView = { elev: 0.95, turn: 0, view: [11.6, 4.6], look: [0, 0.2, 0], px: 150, ground: 0.2 };
// 장난감
const toySlope = p => {
  box(p, 4.8, 0.18, 1.8, matte(0xe0cfae), 0, -0.09, 0, 0.04);
  const ang = 0.4, s = grp(p, 0, 0.95, 0); s.rotation.z = -ang; box(s, 4.6, 0.12, 1.2, paint(0xf0bc3c), 0, 0, 0, 0.04); for (const z of [-0.62, 0.62]) box(s, 4.6, 0.22, 0.08, paint(C.green), 0, 0.08, z, 0.03);
  box(p, 0.3, 1.8, 1.0, woodM(), -1.9, 0.9, 0, 0.05);
  const car = grp(s, -0.6, 0.08, 0); box(car, 1.15, 0.32, 0.66, paint(C.red), 0, 0.3, 0, 0.13); box(car, 0.6, 0.3, 0.6, paint(C.red), -0.08, 0.56, 0, 0.14); box(car, 0.44, 0.18, 0.62, paint(0x8fc3dc), -0.06, 0.58, 0, 0.06); for (const x of [-0.36, 0.38]) for (const z of [-0.34, 0.34]) F.wheel(car, x, 0.17, z, 0.17, 0.12);
  return { car: [-0.45, 1.6, 0.4], low: [1.9, 0.3, 0.6] };
};
const stopper = p => {
  const tilt = grp(p, 0, 1.55, 0); const R = 1.85;
  N(64, i => { if (i % 2) return; const a = i * PI / 32, b = a + PI / 40; line(tilt, [R * cos(a), 0, R * sin(a)], [R * cos(b), 0, R * sin(b)], matte(0x8a8478), 0.018); });
  const a = 0.62; line(tilt, [0, 0, 0], [R * cos(a), 0, R * sin(a)], matte(0x4a443a), 0.024);
  const st = grp(tilt, R * cos(a), 0, R * sin(a)); st.rotation.y = -a; const c = cyl(st, 0.26, 0.19, 0.5, matte(0x8a4a34, { roughness: 0.9 }), 0, 0, 0); c.rotation.z = -H;
  cyl(p, 0.11, 0.11, 1.0, metal(), 0, 1.0, 0); grip(p, 0.0, 0.72, 0, { sleeve: C.blue, s: 1.1 }); line(p, [0, 1.5, 0], [0, 1.55, 0], matte(0x4a443a), 0.03);
  return { plug: [R * cos(a), 1.55, R * sin(a)], center: [0, 1.55, 0], hand: [0, 0.7, 0] };
};
// 부력 예제의 돌, 저울
const rock = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); const m = matte(0x8d877d, { roughness: 0.96 }); const geo = new THREE.IcosahedronGeometry(0.55, 2), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(a, i), k = 1 + 0.16 * sin(v.x * 9 + v.y * 5) * cos(v.z * 7 - v.y * 4); a.setXYZ(i, v.x * k * 1.1, v.y * k * 0.85, v.z * k); } geo.computeVertexNormals(); mesh(g, geo, m); g.scale.setScalar(s); return g; };
const stoneHang = wet => p => {
  const pull = wet ? 3 * 0.16 : 5 * 0.16, ry = wet ? 1.2 : 3.1, ringY = ry + 0.5 + 0.16 + 2.47 + pull;
  W.beaker(p, 0, 0, 0, { r: 0.98, h: 2.7, marks: false });
  const lv = wet ? 2.0 : 1.55;
  quiet(cyl(p, 0.94, 0.94, lv - 0.06, soft(C.water, 0.36), 0, 0.06 + (lv - 0.06) / 2, 0)).renderOrder = 4; quiet(cyl(p, 0.94, 0.94, 0.012, soft(C.top, 0.4), 0, lv, 0)).renderOrder = 5;
  rock(p, 0, ry, 0, 1); torus(p, 0.62, 0.014, matte(0xe8e0cc), 0, ry, 0).scale.set(0.92, 0.8, 1); line(p, [0, ry + 0.48, 0], [0, ry + 0.68, 0], matte(0x4a443a), 0.014);
  const s = meter(p, 0, ringY, 0, { pull, marks: true }); stand(p, -1.9, 0, ringY + 0.16, { h: 7.8 });
  return { face: s.face, stone: [0.5, ry, 0.3], water: [0.93, lv, 0] };
};
const stoneView = { elev: 0.08, turn: 0, view: [5.2, 8.6], look: [-0.5, 3.8, 0], px: 150, ground: 0 };
const backpack = (p, x, y, z) => { const g = grp(p, x, y, z), c = paint(C.blue, { roughness: 0.6 }); box(g, 1.3, 1.35, 0.8, c, 0, 0.68, 0, 0.34); box(g, 1.0, 0.62, 0.22, paint(0x56809f), 0, 0.46, 0.45, 0.1); line(g, [-0.38, 0.68, 0.58], [0.38, 0.68, 0.58], metal(0xe0b84a), 0.02); torus(g, 0.22, 0.055, matte(0x2c333c), 0, 1.38, 0); };
const bagScale = p => { const s = dialScale(p, -0.35, 0, 0, 0.55); backpack(p, -0.35, 0.25, 0); line(p, [-0.35, 1.85, 0], [-0.35, 2.9, 0], matte(0x9a6a3a), 0.03); grip(p, -0.35, 2.9, 0, { sleeve: C.green, rot: 0.5 }); return { dial: s, bag: [-0.35, 0.9, 0.6], top: [-0.35, 1.7, 0], str: [-0.35, 2.3, 0], hand: [-0.35, 3.0, 0], base: [-0.35, 0.25, 0.5] }; };
const boxScale = p => { const s = dialScale(p, -0.35, 0, 0, 0.55); carton(p, -0.35, 0.25, 0, 1.3, 1.0, 0.85); torus(p, 0.1, 0.03, metal(), -0.35, 1.33, 0); line(p, [-0.35, 1.4, 0], [-0.35, 2.9, 0], matte(0x9a6a3a), 0.03); grip(p, -0.35, 2.9, 0, { sleeve: C.green, rot: 0.5 }); return { dial: s, box: [-0.35, 0.75, 0.45], top: [-0.35, 1.3, 0], str: [-0.35, 2.2, 0], base: [-0.35, 0.25, 0.5] }; };
const bagView = { elev: 0.16, turn: -0.08, view: [5.2, 4.6], look: [0.2, 1.75, 0], px: 180, ground: 0.14 };
// 지구 둘레의 네 사람
const globePeople = p => {
  earth(p, 0, 3, 0, 1.45);
  const out = { center: [0, 3, 1.45] };
  [['A', 0], ['B', -H], ['C', PI], ['D', H]].forEach(([k, a], i) => {
    const g = grp(p, 0, 3, 0); g.rotation.z = a; const q = grp(g, 0, 1.43, 0.15); q.scale.setScalar(0.52);
    child(q, 0, 0, { turn: 0.5, shirt: [C.red, 0xd9a441, C.green, C.blue][i], hands: [[-0.46, 1.0, 0.1], [0.86, 1.62, 0.3]], elbows: [[-0.5, 1.3, 0], [0.62, 1.36, 0.14]] });
    const c = cos(a), s = sin(a), w = (x, y) => [x * c - y * s, 3 + x * s + y * c, 0.45];
    const bx = 0.44, by = 1.43 + 0.83; ball(g, bx, by, 0.2, 0.15, 0.15, 0.15, paint(C.red, { roughness: 0.3 }));
    out[k] = w(0, 2.95); out['ball' + k] = w(bx, by); out['head' + k] = w(0, 2.57);
  });
  return out;
};
const brassW = (pan, y, list) => list.forEach(([x, z, s]) => brass(pan, x, y, z, s));
const rockScale = moon => p => { const o = F.balance(p, 0, 0, { tilt: 0, left: (pan, y) => rock(pan, 0, y + 0.43, 0, 0.95), right: moon ? null : (pan, y) => brassW(pan, y, [[-0.22, 0.05, 0.85], [0.3, -0.1, 0.6]]) }); return { left: o.left, right: o.right, leftLow: o.leftLow, rightLow: o.rightLow }; };
const rockView = { elev: 0.3, turn: -0.12, view: [6.4, 3.9], look: [0, 1.65, 0], px: 170 };
// 가로 용수철
const wall = (p, x) => { box(p, 0.45, 2.0, 1.8, matte(0xb9b0a0), x, 1.0, 0, 0.05); for (let i = 0; i < 5; i++) line(p, [x + 0.232, 0.25 + i * 0.36, -0.85], [x + 0.232, 0.45 + i * 0.36, -0.5], matte(0x6f6a5f), 0.014); };
const sp = (p, x0, x1, t = 0.042) => coil(p, [x0, 0.8, 0], [x1, 0.8, 0], { r: 0.36, turns: 14, t, neck: 0.18 });
const hSpring = len => p => { strip(p, 9.0, 2.0); wall(p, -3.6); const x1 = -3.37 + len; sp(p, -3.37, x1); torus(p, 0.09, 0.028, metal(), x1 + 0.07, 0.8, 0); grip(p, x1 + 0.12, 0.8, 0, { sleeve: C.blue }); return { wall: [-3.37, 0.8, 0.4], end: [x1, 0.8, 0.4], mid: [-3.37 + len / 2, 1.16, 0], hand: [x1 + 0.6, 1.1, 0] }; };
const hTwo = p => { strip(p, 9.0, 2.0); const x0 = -1.9, x1 = 1.9; sp(p, x0, x1); torus(p, 0.09, 0.028, metal(), x1 + 0.07, 0.8, 0); torus(p, 0.09, 0.028, metal(), x0 - 0.07, 0.8, 0); grip(p, x1 + 0.12, 0.8, 0, { sleeve: C.blue }); grip(p, x0 - 0.12, 0.8, 0, { flip: true, sleeve: C.green }); return { left: [x0, 0.8, 0.4], right: [x1, 0.8, 0.4], mid: [0, 1.16, 0], handL: [x0 - 0.6, 1.1, 0], handR: [x1 + 0.6, 1.1, 0] }; };
const hView = { elev: 0.2, turn: -0.06, view: [9.4, 3.2], look: [0, 0.8, 0], px: 150, ground: 0.2 };
const vSpring = load => p => { box(p, 2.4, 0.22, 1.6, paint(C.dark), 0, 0.11, 0, 0.07); const h = load ? 2.2 : 2.7; cyl(p, 0.62, 0.62, 0.1, metal(0xb4bdc6), 0, 0.27, 0); coil(p, [0, 0.32, 0], [0, 0.32 + h, 0], { r: 0.46, turns: 10, t: 0.055, neck: 0.02 }); cyl(p, 0.66, 0.66, 0.1, metal(0xb4bdc6), 0, 0.37 + h, 0); if (load) carton(p, 0, 0.42 + h, 0, 1.0, 0.85, 0.85); return { base: [-0.55, 0.32, 0.4], plate: [-0.62, 0.42 + h, 0.2], box: [0, 0.42 + h + 0.42, 0.45], top: [0, 0.42 + h + 0.85, 0], right: [0.66, 0.42 + h, 0] }; };
const vView = { elev: 0.08, turn: 0, view: [3.6, 5.0], look: [0, 2.2, 0], px: 180, ground: 0.14 };
const bagHang = (p, pull = 0.64) => { const ringY = 4.6; const s = meter(p, 0, ringY, 0, { pull }); stand(p, -1.7, 0, ringY + 0.16, { h: 5.6 }); const top = ringY - 2.46 - pull; const g = grp(p, 0, top - 1.15, 0); box(g, 1.1, 0.85, 0.75, matte(0xd8c49a, { roughness: 0.95 }), 0, 0.43, 0, 0.26); torus(g, 0.16, 0.035, matte(0x6a5238), 0, 0.95, 0); line(g, [-0.34, 0.8, 0.38], [0.34, 0.8, 0.38], matte(0x8a6a48), 0.02); return { face: s.face, obj: [0, top - 0.7, 0.4] }; };
const hangView = { elev: 0.08, turn: 0, view: [4.6, 6.4], look: [-0.5, 2.9, 0], px: 160, ground: 0 };
const flourScale = p => {
  const body = paint(0x3f8f86, { roughness: 0.3 }), chrome = metal(0xcfd6dd, { roughness: 0.22 });
  for (const x of [-0.72, 0.72]) for (const z of [-0.45, 0.45]) cyl(p, 0.12, 0.14, 0.12, matte(0x2c333c), x, 0.06, z);
  box(p, 1.9, 1.0, 1.25, body, 0, 0.6, 0, 0.34); box(p, 1.7, 0.1, 1.08, chrome, 0, 1.13, 0, 0.04);
  const d = grp(p, 0, 0.62, 0.66); cyl(d, 0.5, 0.5, 0.08, chrome, 0, 0, 0).rotation.x = H; cyl(d, 0.43, 0.43, 0.02, matte(0xfdfbf4), 0, 0, 0.045).rotation.x = H; torus(d, 0.465, 0.035, chrome, 0, 0, 0.045);
  N(40, i => { const a = i * PI / 20, q = i % 5 ? 0.35 : 0.31; line(d, [cos(a) * q, sin(a) * q, 0.07], [cos(a) * 0.4, sin(a) * 0.4, 0.07], matte(C.dark), i % 5 ? 0.007 : 0.013); });
  line(d, [0.06, -0.09, 0.085], [-0.18, 0.27, 0.085], paint(C.red), 0.018); ball(d, 0, 0, 0.09, 0.05, 0.05, 0.03, chrome); cyl(p, 0.16, 0.2, 0.22, chrome, 0, 1.28, 0); lathe(p, [[0, 0], [0.5, 0.0], [0.92, 0.05], [1.05, 0.14], [1.08, 0.2], [1.02, 0.2], [0.9, 0.11], [0.5, 0.07], [0, 0.07]], chrome, 0, 1.36, 0);
  const geo = new THREE.SphereGeometry(1, 96, 64), a = geo.attributes.position, sq = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), pinch = y > 0.6 ? 1 - (y - 0.6) * 0.75 : 1, fold = 1 + 0.025 * sin(x * 11 + y * 7) * cos(z * 9 - y * 5) + 0.015 * sin(y * 23 + x * 5);
    a.setXYZ(i, sq(x, 0.55) * 0.64 * fold * (1 + 0.07 * (1 - y * y)), sq(y, 0.6) * 0.72, sq(z, 0.6) * 0.42 * fold * pinch); }
  geo.computeVertexNormals(); const paper = matte(0xe9d8b0, { roughness: 0.95 }); mesh(p, geo, paper, 0, 2.14, 0);
  box(p, 1.04, 0.2, 0.14, paper, 0, 2.9, 0, 0.05); box(p, 1.08, 0.09, 0.2, matte(0xc9a870), 0, 2.98, 0, 0.03); for (let k = 0; k < 11; k++) line(p, [-0.45 + k * 0.09, 2.82, 0.09], [-0.45 + k * 0.09, 2.92, 0.09], matte(0xa8864f), 0.008);
  box(p, 0.82, 0.66, 0.04, matte(C.cream), 0, 2.06, 0.44, 0.02); for (const y of [1.78, 2.34]) box(p, 0.82, 0.05, 0.03, matte(C.red), 0, y, 0.466, 0.01);
  for (const [x, t] of [[-0.18, -0.22], [0, 0], [0.18, 0.22]]) { line(p, [x * 0.3, 1.84, 0.475], [x, 2.2, 0.475], matte(0xb08a34), 0.012); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const g = ball(p, x * (0.72 + k * 0.1) + s * 0.04 + t * k * 0.04, 2.08 + k * 0.055, 0.475, 0.026, 0.05, 0.014, matte(0xd2a63e)); g.rotation.z = -s * 0.6 - t; } }
  return { dial: [0, 0.62, 0.74], bag: [0, 2.14, 0.45], top: [0, 3.0, 0] };
};
const flourView = { elev: 0.2, turn: -0.18, view: [3.8, 4.2], look: [0, 1.55, 0], px: 210 };
// 마찰 생활
const sanding = p => { box(p, 6.4, 0.22, 2.4, matte(0xdff0f8, { roughness: 0.14 }), 0, -0.11, 0, 0.05); for (const [x, z] of [[-2.6, 0.6], [-0.4, -0.7], [1.0, 0.7]]) line(p, [x, 0.004, z], [x + 0.9, 0.004, z - 0.35], soft(0xffffff, 0.9), 0.018);
  child(p, -1.5, 0, { turn: H, shirt: C.red, hip: [0, 0.95, 0], chest: [0, 1.6, 0.1], head: [0, 2.18, 0.16], hands: [[-0.34, 1.3, 0.62], [0.42, 1.45, 0.85]] });
  const pail = grp(p, -0.9, 1.0, 0.36); cyl(pail, 0.32, 0.25, 0.46, paint(C.blue), 0, 0, 0); cyl(pail, 0.29, 0.29, 0.02, matte(0xc9a060), 0, 0.235, 0); torus(pail, 0.3, 0.018, metal(), 0, 0.3, 0);
  N(150, i => { const t = seed(i), x = -0.5 + 1.7 * t + 0.25 * seed(i + 2), y = 1.4 * (1 - t * t) + 0.05 * seed(i + 5); ball(p, x, y, -0.3 + (seed(i + 9) - 0.5) * (0.2 + t), 0.028, 0.025, 0.028, matte([0x9a6c34, 0xc9a060, 0x7f5a2c][i % 3])); });
  N(420, i => ball(p, 0.2 + 2.6 * seed(i + 31), 0.02, (seed(i + 77) - 0.5) * 1.7, 0.03, 0.018, 0.03, matte([0x9a6c34, 0xc9a060, 0x7f5a2c][i % 3])));
  return { sand: [1.6, 0.1, 0.5] };
};
const sweeping = p => { box(p, 7.2, 0.22, 2.4, matte(0xdff0f8, { roughness: 0.14 }), 0, -0.11, 0, 0.05); [[0.8, 0x3f78b8], [0.56, 0xf6fbfd], [0.3, 0xd2483a], [0.1, 0xf6fbfd]].forEach(([r, c], i) => mesh(p, new THREE.CircleGeometry(r, 48), matte(c), 2.6, 0.004 + i * 0.003, 0).rotation.x = -H);
  stone(p, -1.3, 0, 0.1, 0.95);
  child(p, 0.55, -0.62, { turn: -0.75, shirt: C.green, hip: [0, 0.9, 0], chest: [0, 1.45, 0.3], head: [0, 2.0, 0.46], hands: [[-0.14, 1.22, 0.66], [0.14, 0.82, 0.86]] });
  line(p, [0.05, 1.5, -0.3], [-0.28, 0.16, 0.42], metal(0x8f99a4), 0.045); const h = grp(p, -0.3, 0.09, 0.44); h.rotation.y = 0.5; box(h, 0.56, 0.17, 0.24, paint(C.red), 0, 0, 0, 0.05);
  for (const k of [-1, 0, 1]) line(p, [-0.62, 0.02, 0.2 + k * 0.24], [-0.42, 0.02, 0.16 + k * 0.24], matte(0x7fb4cc), 0.018);
  return { stone: [-1.3, 0.7, 0.6], brush: [-0.3, 0.1, 0.6] };
};
const iceView = { elev: 0.3, turn: -0.12, view: [7.6, 4.0], look: [0, 0.9, 0], px: 180, ground: 0.2 };
// 수조
const threeFloat = p => { tank(p, 0, 0, 5.8, 2.9, 1.8); const lv = 2.3; waterBlock(p, 0, 0, 5.74, 1.74, 0.01, lv, { opacity: 0.26 }); woodBlock(p, -1.8, lv - 0.55, 0, { w: 1.1, h: 0.8, d: 0.9, hook: false }); ball(p, 0, 1.1, 0, 0.44, 0.44, 0.44, paint(C.red, { roughness: 0.3 })); box(p, 0.95, 0.72, 0.8, metal(0x87909b, { roughness: 0.3 }), 1.8, 0.37, 0, 0.06); return { A: [-1.8, lv - 0.1, 0.5], B: [0, 1.1, 0.46], C: [1.8, 0.38, 0.42], water: [2.85, lv, 0.9] }; };
const ballsUnder = p => { tank(p, 0, 0, 5.8, 2.9, 1.8); const lv = 2.35; waterBlock(p, 0, 0, 5.74, 1.74, 0.01, lv, { opacity: 0.24 }); const out = { water: [2.85, lv, 0.9] };
  [[-1.8, C.yellow], [0, C.green], [1.8, C.red]].forEach(([x, c], i) => { const k = 'ABC'[i]; ball(p, x, 1.0, 0, 0.46, 0.46, 0.46, paint(c, { roughness: 0.3 })); line(p, [x, 1.46, 0], [x, 3.6, 0], metal(), 0.045); torus(p, 0.3, 0.035, metal(), x, 1.42, 0).rotation.x = H; grip(p, x, 3.6, 0, { rot: H, s: 0.55, sleeve: C.blue }); out[k] = [x, 1.0, 0.48]; });
  return out; };
const tankView = { elev: 0.12, turn: 0, view: [6.6, 4.2], look: [0, 1.4, 0], px: 200 };
const ballsView = { elev: 0.1, turn: 0, view: [6.6, 6.0], look: [0, 2.3, 0], px: 170 };
const crumple = (geo, amp, f) => { const a = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = sin(v.x * f + v.y * f * 0.7) * cos(v.z * f * 0.9 - v.x * f * 0.4) + 0.6 * sin(v.y * f * 1.9 + v.z * f * 1.3) * cos(v.x * f * 2.3); v.multiplyScalar(1 + amp * k); a.setXYZ(i, v.x, v.y, v.z); } geo.computeVertexNormals(); return geo; };
const foil = p => { tank(p, 0, 0, 5.4, 2.4, 1.8); const lv = 1.75; waterBlock(p, 0, 0, 5.34, 1.74, 0.01, lv, { opacity: 0.2 }); const al = metal(0xdde3e9, { roughness: 0.3, flatShading: true, side: THREE.DoubleSide }), crease = metal(0xaab3bd, { roughness: 0.4 });
  { const g = new THREE.IcosahedronGeometry(0.43, 7), at = g.attributes.position, v = new THREE.Vector3(), pk = N(70, k => new THREE.Vector3(seed(k * 1.3 + 5) - 0.5, seed(k * 2.9 + 1) - 0.5, seed(k * 4.7 + 9) - 0.5).normalize()); for (let i = 0; i < at.count; i++) { v.fromBufferAttribute(at, i).normalize(); let d1 = 9, d2 = 9, j = 0; pk.forEach((q, k) => { const d = v.distanceTo(q); if (d < d1) { d2 = d1; d1 = d; j = k; } else if (d < d2) d2 = d; }); v.multiplyScalar(0.43 * (0.84 + 0.3 * seed(j * 3.1) + Math.min(0.14, (d2 - d1) * 0.42))); at.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); mesh(p, g, al, -1.4, 0.43, 0); }
  const hull = grp(p, 1.2, lv + 0.02, 0);
  const sheet = pts => { const [A0, B0, C0, D0] = pts.map(q => new THREE.Vector3(...q)), n = 22, m = 10, P = [], I = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const u = i / n, w = j / m, q = A0.clone().lerp(B0, u).lerp(D0.clone().lerp(C0, u), w), e = Math.min(u, 1 - u, w, 1 - w) > 0.001 ? 1 : 0, k = e * (seed(i * 7.3 + j * 3.1 + q.x * 11 + q.z * 5) - 0.5) * 0.045; P.push(q.x + k * 0.4, q.y + k, q.z + k); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 2, d = a + n + 1; I.push(a, b, d, b, c, d); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const f = g.toNonIndexed(); f.computeVertexNormals(); mesh(hull, f, al); };
  const b0 = [[-0.82, -0.3, -0.42], [0.82, -0.3, -0.42], [0.82, -0.3, 0.42], [-0.82, -0.3, 0.42]], t0 = [[-1.24, 0.32, -0.6], [1.24, 0.32, -0.6], [1.24, 0.32, 0.6], [-1.24, 0.32, 0.6]];
  sheet(b0); for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0]]) sheet([b0[i], b0[j], t0[j], t0[i]]);
  for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { line(hull, t0[i], t0[j], crease, 0.028); line(hull, b0[i], b0[j], crease, 0.01); } for (let i = 0; i < 4; i++) line(hull, b0[i], t0[i], crease, 0.012);
  return { ball: [-1.4, 0.45, 0.42], boat: [1.2, lv + 0.1, 0.6], water: [2.6, lv, 0.9] };
};
const stoneBottom = p => { tank(p, 0, 0, 5.0, 2.6, 1.8); const lv = 2.0; waterBlock(p, 0, 0, 4.94, 1.74, 0.01, lv, { opacity: 0.26 }); rock(p, 0, 0.5, 0, 1.15); return { stone: [0, 0.55, 0.6], top: [0, 1.05, 0], bottom: [0, 0.02, 0.5], water: [2.4, lv, 0.9] }; };
const egg = (p, x, y, z) => lathe(p, [[0.001, -0.3], [0.14, -0.27], [0.23, -0.15], [0.24, 0], [0.2, 0.17], [0.11, 0.29], [0.001, 0.34]], paint(0xf2dcbc, { roughness: 0.55 }), x, y, z, 48);
const eggs = p => { const out = {}; [[-2.2, 0.34], [0, 1.15], [2.2, 1.98]].forEach(([x, y], i) => { const k = 'abc'[i]; W.beaker(p, x, 0, 0, { r: 0.82, h: 2.4, marks: false }); const lv = 1.9; quiet(cyl(p, 0.78, 0.78, lv - 0.06, soft(C.water, i === 0 ? 0.24 : 0.28), x, 0.06 + (lv - 0.06) / 2, 0)).renderOrder = 4; quiet(cyl(p, 0.78, 0.78, 0.012, soft(C.top, 0.4), x, lv, 0)).renderOrder = 5; const rim = torus(p, 0.775, 0.015, matte(0x2f8fc4), x, lv, 0); rim.rotation.x = H; quiet(rim); egg(p, x, y, 0); out[k] = [x, y, 0.25]; out[k + 'Base'] = [x, 0, 0.9]; }); return out; };
const eggView = { elev: 0.1, turn: 0, view: [7, 3.4], look: [0, 1.2, 0], px: 180 };
const eBeaker = p => { const s = W.scale(p, 0, 0); W.beaker(p, 0, s.top, -0.05, { r: 0.95, h: 2.1, marks: false }); quiet(cyl(p, 0.9, 0.9, 1.4, soft(C.water, 0.4), 0, s.top + 0.76, -0.05)).renderOrder = 4; quiet(cyl(p, 0.9, 0.9, 0.012, soft(C.top, 0.45), 0, s.top + 1.46, -0.05)).renderOrder = 5; return { lcd: s.lcd, water: [0.9, s.top + 1.46, 0] }; };
const eView = { elev: 0.24, turn: -0.18, view: [4.6, 4.2], look: [0, 1.5, 0], px: 180 };
// 운동
const ferris = p => { const R = 2.3, cy = 2.9, m = paint(C.cream); box(p, 5.4, 0.2, 2.0, matte(0xcfc8ba), 0, -0.1, 0, 0.04);
  for (const z of [-0.5, 0.5]) { for (const s of [-1, 1]) line(p, [s * 1.3, 0, z * 1.4], [0, cy, z], paint(C.blue), 0.09); torus(p, R, 0.06, paint(C.red), 0, cy, z * 0.5); }
  cyl(p, 0.22, 0.22, 1.2, metal(), 0, cy, 0).rotation.x = H;
  N(8, i => { const a = i * PI / 4 + 0.39, x = R * cos(a), y = cy + R * sin(a); for (const z of [-0.25, 0.25]) line(p, [0, cy, z], [x, y, z], m, 0.028); line(p, [x, y, -0.3], [x, y, 0.3], metal(), 0.03); const col = [C.yellow, C.green, C.red, C.blue][i % 4]; line(p, [x, y, 0], [x, y - 0.22, 0], metal(), 0.02); box(p, 0.55, 0.42, 0.6, paint(col), x, y - 0.46, 0, 0.14); box(p, 0.57, 0.14, 0.4, paint(0xbfe4f2), x, y - 0.38, 0, 0.04); });
  return { hub: [0, cy, 0.6], top: [0, cy + R, 0] };
};
const kickBall = p => { slab(p, 4.6, 2.0, 0x9cc06c, 0.14); child(p, -0.9, 0, { turn: H, shirt: C.blue, hip: [0, 1.0, -0.06], chest: [0, 1.64, -0.18], head: [0, 2.22, -0.16], hands: [[-0.75, 1.5, -0.3], [0.7, 1.55, 0.2]], feet: [[-0.18, 0.08, -0.18], [0.16, 0.66, 0.82]] }); soccer(p, 0.55, 1.15, 0, 0.3); return { ball: [0.55, 1.15, 0.3], foot: [-0.05, 0.66, 0.2] }; };
const carSide = p => {
  const sh = new THREE.Shape(); sh.moveTo(-1.08, 0.44); sh.lineTo(0.72, 0.44); sh.bezierCurveTo(1.2, 0.44, 1.26, 0.68, 1.08, 0.82); sh.bezierCurveTo(0.96, 0.92, 0.8, 0.98, 0.66, 0.96); sh.bezierCurveTo(0.58, 0.95, 0.56, 0.8, 0.46, 0.78); sh.lineTo(0.12, 0.76); sh.bezierCurveTo(0.04, 0.78, 0.04, 1.02, -0.06, 1.06); sh.lineTo(-0.16, 1.06); sh.bezierCurveTo(-0.24, 0.98, -0.2, 0.78, -0.32, 0.76); sh.lineTo(-0.68, 0.76); sh.bezierCurveTo(-0.78, 0.8, -0.78, 1.14, -0.9, 1.18); sh.bezierCurveTo(-1.04, 1.2, -1.12, 1.06, -1.12, 0.9); sh.lineTo(-1.14, 0.56); sh.quadraticCurveTo(-1.14, 0.44, -1.08, 0.44);
  for (const z of [0.4, -0.48]) mesh(p, new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 3, curveSegments: 32 }), paint(C.red, { roughness: 0.26 }), 0, 0, z);
  box(p, 1.94, 0.16, 0.86, paint(0x9c2f26), -0.1, 0.5, 0, 0.06); box(p, 0.34, 0.36, 0.88, paint(C.red), 0.86, 0.68, 0, 0.16);
  tube(p, [[-1.08, 0.66, 0.49], [-0.4, 0.62, 0.5], [0.4, 0.62, 0.5], [1.12, 0.68, 0.47]], 0.035, paint(C.yellow)); ball(p, 1.14, 0.74, 0.3, 0.06, 0.085, 0.085, paint(0xfff2b8));
  for (const [x, c] of [[-0.54, 0xd9a441], [0.3, C.green]]) { const g = small(p, x, 0.34, -0.02, 0.56); child(g, 0, 0, { turn: H, shirt: c, hip: [0, 0.62, -0.06], chest: [0, 1.26, -0.04], head: [0, 1.86, 0.02], hands: [[-0.16, 1.06, 0.55], [0.16, 1.06, 0.55]], feet: [[-0.18, 0.2, 0.34], [0.18, 0.2, 0.34]], knees: [[-0.18, 0.6, 0.36], [0.18, 0.6, 0.36]] });
    line(p, [x + 0.33, 0.93, -0.42], [x + 0.33, 0.93, 0.42], metal(0xc4ccd4), 0.032); for (const z of [-0.4, 0.4]) line(p, [x + 0.33, 0.93, z], [x + 0.4, 0.72, z], metal(), 0.028); }
  box(p, 1.8, 0.1, 0.5, metal(0x4a525c), -0.02, 0.37, 0, 0.03);
  for (const x of [-0.72, 0.62]) { box(p, 0.46, 0.12, 0.9, metal(0x6d757f), x, 0.28, 0, 0.04); for (const z of [-0.47, 0.47]) for (const dx of [-0.17, 0.17]) { const w = grp(p, x + dx, 0.15, z); torus(w, 0.105, 0.045, matte(0x20262e), 0, 0, 0); cyl(w, 0.085, 0.085, 0.07, metal(0xc4ccd4), 0, 0, 0).rotation.x = H; cyl(w, 0.026, 0.026, 0.11, metal(0x4a525c), 0, 0, 0).rotation.x = H; } }
  return { bottom: [0, 0.0, 0] };
};
const lampShot = p => { box(p, 3.0, 0.24, 1.2, matte(0xe9e2d2), 0, 4.2, 0, 0.04); cyl(p, 0.22, 0.22, 0.1, metal(), 0, 4.04, 0); line(p, [0, 4.0, 0], [0, 2.3, 0], matte(0x2c333c), 0.035);
  cyl(p, 0.2, 0.2, 0.3, metal(0xc9a24a), 0, 2.16, 0); lathe(p, [[1.0, 0], [0.92, 0.18], [0.66, 0.52], [0.34, 0.72], [0.18, 0.8], [0.001, 0.82]], paint(C.green, { side: THREE.DoubleSide }), 0, 1.3, 0); torus(p, 1.0, 0.035, metal(0xc9a24a), 0, 1.3, 0).rotation.x = H;
  ball(p, 0, 1.2, 0, 0.3, 0.33, 0.3, new THREE.MeshBasicMaterial({ color: 0xfff0b0, toneMapped: false }));
  return { cord: [0, 3.1, 0], shade: [0, 1.8, 0.8], center: [0, 1.7, 0.7], knot: [0, 2.3, 0] };
};
const booksShot = p => { box(p, 4.2, 0.22, 2.0, woodM(), 0, 2.0, 0, 0.06); box(p, 3.8, 0.3, 1.7, matte(0xb57f49), 0, 1.75, 0, 0.03); for (const x of [-1.8, 1.8]) for (const z of [-0.75, 0.75]) box(p, 0.2, 1.9, 0.2, matte(0xa8723f), x, 0.95, z, 0.03);
  F.book(p, 0, 2.11, 0, { c: 0x2f7a56, w: 2.0, h: 0.55, d: 1.25 }); F.book(p, -0.1, 2.66, 0, { c: 0xc25a3c, w: 1.5, h: 0.46, d: 1.0 });
  return { A: [0.0, 2.38, 0.65], B: [-0.1, 2.89, 0.52], Ar: [1.0, 2.38, 0.6], Br: [0.65, 2.89, 0.5], table: [1.6, 2.0, 1.0] };
};
const booksView = { elev: 0.16, turn: -0.12, view: [5.4, 3.8], look: [0, 1.7, 0], px: 190 };
const balloonBag = p => { hotBalloon(p, 0, 0, 0, 1); const b = grp(p, 0.72, -0.15, 0.3); line(p, [0.33, 0.45, 0.33], [0.72, 0.32, 0.3], matte(0x6a5238), 0.022); ball(b, 0, 0.18, 0, 0.27, 0.3, 0.27, matte(0xc2a86f, { roughness: 1 })); cyl(b, 0.07, 0.13, 0.16, matte(0xc2a86f), 0, 0.5, 0); torus(b, 0.09, 0.022, matte(0x6a5238), 0, 0.48, 0).rotation.x = H; return { envelope: [0, 3.6, 1.6], basket: [0, 0.3, 0.35], bag: [0.72, 0.03, 0.58] }; };
const twoWeights = p => { box(p, 2.8, 0.26, 1.2, matte(0xe9e2d2), 0, 5.0, 0, 0.04); line(p, [-1.4, 5.13, 0.61], [1.4, 5.13, 0.61], matte(0x6f6a5f), 0.028); torus(p, 0.08, 0.025, metal(), 0, 4.83, 0);
  line(p, [0, 4.8, 0], [0, 3.55, 0], matte(0x3d3a34), 0.022); const big = grp(p, 0, 3.55, 0); big.scale.setScalar(2.0); hookWeight(big, 0, 0, 0, { r: 0.32 });
  line(p, [0, 2.72, 0], [0, 1.6, 0], matte(0x3d3a34), 0.022); const sm = grp(p, 0, 1.6, 0); sm.scale.setScalar(1.65); hookWeight(sm, 0, 0, 0, { r: 0.28 });
  return { up: [0, 4.2, 0], A: [0, 3.05, 0.66], low: [0, 2.15, 0], B: [0, 1.17, 0.48] };
};
const swingOne = p => { slab(p, 4.6, 2.2, 0xd9ccb0, 0.14); const f = paint(C.blue); for (const x of [-1.9, 1.9]) for (const z of [-0.8, 0.8]) line(p, [x, 0, z], [x * 0.88, 3.7, 0], f, 0.08); line(p, [-1.67, 3.7, 0], [1.67, 3.7, 0], f, 0.1);
  const g = grp(p, 0, 3.7, 0); g.rotation.x = -0.55; for (const x of [-0.45, 0.45]) line(g, [x, 0, 0], [x, -2.7, 0], metal(0x8a929c), 0.022); box(g, 1.1, 0.1, 0.45, paint(C.red), 0, -2.72, 0, 0.04);
  child(g, 0, 0, { turn: 0, shirt: 0xd9a441, hip: [0, -2.5, -0.02], chest: [0, -1.85, -0.06], head: [0, -1.27, 0], hands: [[-0.45, -1.7, 0], [0.45, -1.7, 0]], feet: [[-0.2, -2.9, 0.8], [0.2, -2.9, 0.8]], knees: [[-0.2, -2.55, 0.56], [0.2, -2.55, 0.56]] });
  return { kid: [0, 2.0, 1.0] };
};
const series = p => { box(p, 3.0, 0.26, 1.2, matte(0xe9e2d2), 0, 7.0, 0, 0.04); line(p, [-1.5, 7.13, 0.61], [1.5, 7.13, 0.61], matte(0x6f6a5f), 0.028); torus(p, 0.08, 0.025, metal(), 0, 6.84, 0);
  coil(p, [0, 6.8, 0], [0, 4.75, 0], { r: 0.28, turns: 14, t: 0.035, neck: 0.16 }); const a = grp(p, 0, 4.75, 0); a.scale.setScalar(1.45); hookWeight(a, 0, 0, 0, { r: 0.3 });
  coil(p, [0, 4.16, 0], [0, 2.11, 0], { r: 0.28, turns: 14, t: 0.035, neck: 0.16 }); const b = grp(p, 0, 2.11, 0); b.scale.setScalar(2.0); hookWeight(b, 0, 0, 0, { r: 0.33 });
  return { sA: [0.3, 5.8, 0], wA: [0.44, 4.4, 0.2], sB: [0.3, 3.15, 0], wB: [0.66, 1.63, 0.2], floor: [0, 1.2, 0] };
};
const helium = p => { const s = dialScale(p, -0.35, 0, 0, 0.5); const g = grp(p, -0.35, 0.25, 0); g.scale.setScalar(2.1); hookWeight(g, 0, 0.46, 0, { r: 0.3 });
  line(p, [-0.35, 1.25, 0], [-0.35, 3.0, 0], matte(0x6a6254), 0.018); ball(p, -0.35, 3.95, 0, 0.82, 0.95, 0.82, paint(C.red, { roughness: 0.18 })); mesh(p, new THREE.ConeGeometry(0.14, 0.18, 24), paint(C.red), -0.35, 2.98, 0);
  return { dial: s, weight: [-0.35, 0.75, 0.64], balloon: [-0.35, 3.95, 0.82], str: [-0.35, 2.1, 0] };
};
const heliumView = { elev: 0.1, turn: -0.06, view: [4.6, 5.6], look: [0.2, 2.5, 0], px: 170, ground: 0 };
const longSpring = len => p => { const top = 6.0, end = top - len; stand(p, -1.7, 0, top, { h: top + 0.5 }); torus(p, 0.07, 0.022, metal(), 0, top - 0.02, 0); coil(p, [0, top, 0], [0, end, 0], { r: 0.26, turns: 20, t: 0.03, neck: 0.16 }); rock(p, 0, end - 0.5, 0, 0.9); line(p, [0, end, 0], [0, end - 0.1, 0], matte(0x4a443a), 0.02); torus(p, 0.55, 0.014, matte(0x4a443a), 0, end - 0.5, 0).scale.set(0.9, 0.82, 1); box(p, 3.0, 0.1, 1.2, matte(0xe0cfae), 0, -0.05, 0, 0.02); return { top: [0, top, 0], end: [0, end, 0], obj: [0.5, end - 0.5, 0.2] }; };
const longView = { elev: 0.05, turn: 0, view: [4.2, 7.2], look: [-0.6, 3.2, 0], px: 150, ground: 0 };
const hangHand = p => { const top = 6.0; stand(p, -1.7, 0, top, { h: top + 0.5 }); torus(p, 0.07, 0.022, metal(), 0, top - 0.02, 0); coil(p, [0, top, 0], [0, 3.7, 0], { r: 0.28, turns: 17, t: 0.035, neck: 0.16 }); const g = grp(p, 0, 3.7, 0); g.scale.setScalar(2.0); hookWeight(g, 0, 0, 0, { r: 0.33 }); line(p, [0, 2.88, 0], [0, 1.65, 0], matte(0x3d3a34), 0.022); grip(p, 0, 1.6, 0, { sleeve: C.green, rot: -0.3 }); return { spring: [0.3, 4.8, 0], weight: [0.66, 3.2, 0.2], str: [0, 2.3, 0], hand: [0, 1.55, 0] }; };
const hhView = { elev: 0.06, turn: 0, view: [4.6, 6.4], look: [-0.3, 3.7, 0], px: 160, ground: 0 };
const seesaw43 = p => { slab(p, 9.4, 2.6, 0xd9ccb0, 0.14); const o = F.seesaw(p, { d: 3.6, m: 3, s: 0.98, shirt: C.red }, { d: 2.7, m: 4, s: 1.12, shirt: C.green }); return o; };
const crates = p => {
  const tone = [0x2f7a56, 0xd9a441, 0x3f6f9f];
  for (const [cx, cy, i] of [[-0.64, 0, 0], [0.64, 0, 1], [0, 0.84, 2]]) {
    const g = grp(p, cx, cy, 0), main = paint(tone[i], { roughness: 0.55, clearcoat: 0.2 }), edge = paint(new THREE.Color(tone[i]).multiplyScalar(0.62).getHex(), { roughness: 0.5 }), W = 1.2, Hh = 0.8, D = 1.3;
    box(g, W - 0.08, Hh - 0.08, D - 0.08, main, 0, Hh / 2, 0, 0.015);
    for (let k = 0; k < 9; k++) for (const x of [-W / 2 + 0.03, W / 2 - 0.03]) box(g, 0.05, Hh - 0.14, 0.07, main, x, Hh / 2, -D / 2 + 0.14 + k * 0.128, 0.015);
    for (let k = 0; k < 8; k++) box(g, 0.075, 0.05, D - 0.14, main, -W / 2 + 0.13 + k * 0.134, Hh - 0.035, 0, 0.012);
    for (const x of [-W / 2 + 0.035, W / 2 - 0.035]) { for (const z of [-D / 2 + 0.035, D / 2 - 0.035]) box(g, 0.07, Hh, 0.07, edge, x, Hh / 2, z, 0.012); for (const y of [0.035, Hh - 0.035]) box(g, 0.07, 0.07, D, edge, x, y, 0, 0.012); }
    for (const z of [-D / 2 + 0.035, D / 2 - 0.035]) for (const y of [0.035, Hh - 0.035]) box(g, W, 0.07, 0.07, edge, 0, y, z, 0.012);
    for (const x of [-W / 2 + 0.05, W / 2 - 0.05]) for (const y of [0.05, Hh - 0.05]) for (const z of [-D / 2 + 0.05, D / 2 - 0.05]) { box(g, 0.11, 0.11, 0.11, metal(0x9aa3ad, { roughness: 0.45 }), x, y, z, 0.015); box(g, 0.05, 0.03, 0.012, matte(0x20262e), x, y, z + (z > 0 ? 0.052 : -0.052), 0.006); }
    for (const x of [-0.27, 0.27]) box(g, 0.5, Hh - 0.16, 0.03, main, x, Hh / 2, D / 2 - 0.02, 0.008); line(g, [0, 0.08, D / 2], [0, Hh - 0.08, D / 2], matte(0x20262e), 0.01);
    for (const x of [-0.4, -0.16, 0.16, 0.4]) { line(g, [x, 0.07, D / 2 + 0.025], [x, Hh - 0.07, D / 2 + 0.025], metal(0xc4ccd4), 0.016); line(g, [x, 0.3, D / 2 + 0.045], [x + (x < 0 ? 0.11 : -0.11), 0.3, D / 2 + 0.045], metal(0x6d757f), 0.016); for (const y of [0.11, Hh - 0.11]) box(g, 0.06, 0.035, 0.03, metal(0x6d757f), x, y, D / 2 + 0.015, 0.008); }
  }
  return { top: [0, 1.66, 0], mid: [0, 0.8, 0.65] };
};

export const SCENES = {
  'open': { bleed: true, elev: 0.26, turn: -0.08, px: 150, view: [15.6, 7.3], look: [-0.1, 2.4, 0], ground: 0.22, build: opener },
  'pull-two': one(pullTwo, { elev: 0.82, turn: 0, view: [12.4, 4.4], look: [0, 0.2, 0], px: 170 }),
  'ring': one(p => { box(p, 3.4, 0.02, 2.2, matte(0xfbfaf4), 0, 0.012, 0, 0.004); bigRing(p, 0, 0.2, 0); for (const s of [-1, 1]) { line(p, [s * 0.3, 0.2, 0], [s * 1.5, 0.2, 0], matte(0x9a6a3a), 0.024); torus(p, 0.075, 0.022, matte(0x9a6a3a), s * 0.33, 0.2, 0).rotation.x = -H; } return { center: [0, 0.2, 0], left: [-0.3, 0.2, 0], right: [0.3, 0.2, 0], endL: [-1.5, 0.2, 0], endR: [1.5, 0.2, 0] }; }, { elev: 0.82, turn: 0, view: [4, 3], look: [0, 0.1, 0], px: 240 }),
  'spring0': one(spring(0), springView),
  'spring1': one(spring(1), springView),
  'spring2': one(spring(2), springView),
  'spring3': one(spring(3), springView),
  'spring4': one(spring(4), springView),
  'earth-scale': one(onEarth, spaceView),
  'moon-scale': one(onMoon, spaceView),
  'balance': one(balanceShot, { elev: 0.24, turn: -0.12, view: [7, 4.8], look: [0, 1.7, 0], px: 200 }),
  'drag-wood': one(drag({ pull: 0.32 }), dragView),
  'drag-two': one(drag({ two: true, pull: 0.64 }), dragView),
  'drag-sand': one(drag({ surface: 'sand', pull: 0.64 }), dragView),
  'drag-glass': one(drag({ surface: 'glass', pull: 0.16 }), dragView),
  'drag-side': one(drag({ side: true, pull: 0.32 }), dragView),
  'buoy-out': one(buoy('out'), buoyView),
  'buoy-half': one(buoy('half'), buoyView),
  'buoy-full': one(buoy('full'), buoyView),
  'buoy-deep': one(buoy('deep'), buoyView),
  'float-sink': one(floatSink, { elev: 0.12, turn: 0, view: [6.6, 4.4], look: [0, 1.4, 0], px: 200 }),
  'ship-empty': one(ship(0), shipView),
  'ship-load': one(ship(3), shipView),
  'submarine': one(sub, { elev: 0.1, turn: 0, view: [8.6, 5.6], look: [0, 2.1, 0], px: 180 }),
  'desk-book': one(deskBook, { elev: 0.22, turn: -0.3, view: [5.2, 4], look: [0, 1.35, 0], px: 210 }),
  'hang-ball': one(hangBall, { elev: 0.1, turn: 0, view: [4.6, 5.4], look: [0, 2.85, 0], px: 180, ground: 0 }),
  'float-tube': one(floatTube, { elev: 0.3, turn: -0.2, view: [6, 4.2], look: [0, 0.95, 0], px: 210 }),
  'bike': one(p => { road(p, 5.4); return cyclist(p); }, { elev: 0.14, turn: -0.12, view: [6.4, 5], look: [0, 1.6, 0], px: 210 }),
  'curling': one(curling, { elev: 0.42, turn: -0.12, view: [8.6, 4], look: [0, 0.3, 0], px: 190 }),
  'swing-ride': one(swingRide, { elev: 0.26, turn: -0.2, view: [9.6, 7.4], look: [0, 2.9, 0], px: 170 }),
  'satellite': one(orbit, { elev: 0.05, turn: 0, view: [7.6, 5], look: [0.3, 2.3, 0], px: 190, ground: 0 }),
  'earth': one(earthBall, { elev: 0, turn: 0, view: [4, 4], look: [0, 2, 0], px: 180, ground: 0 }),
  'sat': one(satOnly, { elev: 0.12, turn: 0, view: [5.4, 3.6], look: [0, 1.5, 0], px: 200, ground: 0 }),
  'throw': one(thrower, { elev: 0.16, turn: -0.14, view: [5.6, 5.4], look: [0, 2.0, 0], px: 200 }),
  'ball': one(ballOnly, { elev: 0.14, turn: -0.2, view: [2.4, 2.4], look: [0, 1, 0], px: 180 }),
  'pendulum': one(pendulum, { elev: 0.1, turn: 0, view: [7.4, 6.4], ground: 0, look: [0, 2.5, 0], px: 180 }),
  'pendulum-one': one(pendulumOne, { elev: 0.1, turn: 0, view: [7.4, 6.4], ground: 0, look: [0, 2.5, 0], px: 180 }),
  'bob': one(bobOnly, { elev: 0.1, turn: 0, view: [2, 2.4], look: [0, 1.05, 0], px: 200, ground: 0 }),
  'apple': one(appleOnly, { elev: 0.14, turn: 0, view: [3.6, 3.4], look: [0, 1.1, 0], px: 180 }),
  'slide': one(p => { slab(p, 8, 2.4, 0xd9ccb0, 0.14); return slideKid(p); }, { elev: 0.18, turn: -0.18, view: [9, 5.8], look: [0, 1.8, 0], px: 180 }),
  'bow': one(p => { slab(p, 3.6, 2.0, 0x9cc06c, 0.14); const g = grp(p, -0.6, 0, 0); archer(g, 0, 0, { turn: H - 0.3 }); return { nock: [-0.4, 1.86, 0.05], bow: [0.6, 1.82, -0.6], tip: [1.02, 1.86, -0.45] }; }, { elev: 0.14, turn: -0.16, view: [5.4, 4.6], look: [0, 1.55, 0], px: 220 }),
  'trampoline': one(trampFoot, { elev: 0.42, turn: -0.3, view: [6, 4.8], look: [0, 1.1, 0], px: 200 }),
  'spring-press': one(springPress, { elev: 0.22, turn: -0.2, view: [6, 5], look: [0.45, 1.5, 0], px: 200 }),
  'rubber': one(rubber, { elev: 0.36, turn: -0.1, view: [8.4, 3], look: [0, 1.5, 0], px: 200, ground: 0 }),
  'peg': one(peg, { elev: 0.14, turn: -0.15, view: [6, 4], look: [0, 2.0, 0], px: 210, ground: 0 }),
  'boot': one(boot, { elev: 0.24, turn: -0.3, view: [6, 4.6], look: [0, 1.25, 0], px: 200 }),
  'snow-chain': one(snowChain, { elev: 0.2, turn: 0, view: [6, 4.4], look: [0, 1.25, 0], px: 200 }),
  'chain-oil': one(chainOil, { elev: 0.12, turn: -0.16, view: [6.6, 4.8], look: [0.1, 1.9, 0], px: 200, ground: 0 }),
  'water-slide': one(waterSlide, { elev: 0.34, turn: -0.12, view: [10.4, 6.4], look: [0.7, 2.0, 0], px: 170 }),
  'life-jacket': one(lifeJacket, { elev: 0.14, turn: -0.12, view: [5.8, 4.8], look: [0, 1.6, 0], px: 200 }),
  'balloon': one(balloonShot, { elev: 0.1, turn: -0.1, view: [4.6, 6.4], look: [0, 3.0, 0], px: 170, ground: 0 }),
  'seesaw': one(seesawShot, { elev: 0.2, turn: 0, view: [10.6, 5], look: [0, 1.6, 0], px: 180, ground: 0.16 }),
  'push1': one(push1, { elev: 0.14, turn: -0.12, view: [6.4, 4.4], look: [0, 1.15, 0], px: 200 }),
  'push2': one(push2, { elev: 0.16, turn: -0.14, view: [7, 4.6], look: [0, 1.15, 0], px: 200 }),
  'tug2': one(tug2, { elev: 0.14, turn: -0.08, view: [9, 4.4], look: [0, 1.15, 0], px: 180 }),
  'crate': one(crateShot, { elev: 0.16, turn: -0.14, view: [4.6, 3.4], look: [0, 0.65, 0], px: 210 }),
  'clay': one(clayShot, { elev: 0.34, turn: -0.2, view: [5.4, 4.2], look: [0.3, 1.1, 0], px: 200 }),
  'cart': one(cartShot, { elev: 0.2, turn: -0.18, view: [6.6, 3.8], look: [0.1, 0.9, 0], px: 190 }),
  'racket': one(racketShot, { elev: 0.06, turn: 0, view: [4.6, 4.8], look: [0, 1.5, 0], px: 200, ground: 0 }),
  'door': one(doorShot, { elev: 0.18, turn: -0.26, view: [6, 5], look: [0.3, 1.55, 0], px: 180 }),
  'sled': one(sledShot, { elev: 0.24, turn: -0.14, view: [7.6, 3.8], look: [0.4, 0.7, 0], px: 180 }),
  'magnet': one(magnetShot, { elev: 0.24, turn: -0.1, view: [5, 3.4], look: [0, 0.7, 0], px: 200 }),
  'rain': one(rainShot, { elev: 0.14, turn: -0.1, view: [6, 6], look: [0, 2.1, 0], px: 180 }),
  'dam': one(damShot, { elev: 0.24, turn: -0.2, view: [7, 4.8], look: [0, 1.4, 0], px: 180 }),
  'plumb': one(plumbShot, { elev: 0.14, turn: -0.22, view: [4.6, 4.6], look: [-0.2, 1.65, 0], px: 180 }),
  'slope': one(slopeShot, { elev: 0.18, turn: -0.1, view: [6, 4], look: [0, 1.0, 0], px: 190 }),
  'q-cart': one(qCart, { elev: 0.2, turn: 0, view: [4.6, 2.8], look: [0, 0.95, 0], px: 180 }),
  'q-cart2': one(qCart2, { elev: 0.3, turn: -0.34, view: [8.4, 4.4], look: [0, 1.2, 0], px: 170 }),
  'q-cart4': one(qCart4, { elev: 0.34, turn: -0.26, view: [11.2, 4.4], look: [0, 1.2, 0], px: 140 }),
  'q-cart1': one(cartOne, { elev: 0.2, turn: -0.06, view: [6.4, 3.6], look: [0, 1.15, 0], px: 170 }),
  'q-push': one(qPush, { elev: 0.3, turn: -0.34, view: [8.0, 4.4], look: [0, 1.2, 0], px: 170 }),
  'q-tug': one(qTug, { elev: 0.16, turn: 0, view: [15, 3.8], look: [0, 1.25, 0], px: 110 }),
  'q-crate': one(qCrate, { elev: 0.24, turn: 0, view: [5.8, 2.8], look: [0, 0.65, 0], px: 180 }),
  'floor-wood': one(floorBox('wood', false), floorView),
  'floor-ice': one(floorBox('ice', false), floorView),
  'floor-load': one(floorBox('wood', true), floorView),
  'incline': one(incline, { elev: 0.2, turn: -0.18, view: [6.6, 4.0], look: [0, 1.25, 0], px: 180 }),
  'q-clay': one(clayPress, { elev: 0.34, turn: -0.2, view: [4.6, 3.2], look: [0.35, 0.85, 0], px: 200 }),
  'foot-ball': one(footStop, { elev: 0.22, turn: -0.12, view: [5.4, 4.0], look: [-0.2, 1.4, 0], px: 200 }),
  'q-racket': one(racket, { elev: 0.1, turn: -0.3, view: [4.4, 4.4], look: [-0.5, 1.0, 0], px: 180, ground: 0 }),
  'card-a': one(cardPull(3, 3, false), cardView),
  'card-b': one(cardPull(4, 3, false), cardView),
  'card-c': one(cardPull(3, 3, true), cardView),
  'toy-slope': one(toySlope, { elev: 0.2, turn: -0.14, view: [5.2, 3.4], look: [0, 1.15, 0], px: 180 }),
  'toy-stopper': one(stopper, { elev: 0.46, turn: 0, view: [5.4, 3.6], look: [0.2, 1.2, 0], px: 180, ground: 0 }),
  'stone-air': one(stoneHang(false), stoneView),
  'stone-water': one(stoneHang(true), stoneView),
  'bag-scale': one(bagScale, bagView),
  'box-scale': one(boxScale, bagView),
  'globe-people': one(globePeople, { elev: 0, turn: 0, view: [6.2, 6.2], look: [0, 3, 0], px: 150, ground: 0 }),
  'rock-earth': one(rockScale(false), rockView),
  'rock-moon': one(rockScale(true), rockView),
  'hs-pull': one(hSpring(5.0), hView),
  'hs-push': one(hSpring(2.3), hView),
  'hs-wall': one(hSpring(4.4), hView),
  'hs-two': one(hTwo, hView),
  'press-empty': one(vSpring(false), vView),
  'press-load': one(vSpring(true), vView),
  'bag-hang-moon': one(p => bagHang(p, 0.11), hangView),
  'bag-hang': one(bagHang, hangView),
  'flour': one(flourScale, flourView),
  'sanding': one(sanding, iceView),
  'sweeping': one(sweeping, iceView),
  'drag-q-flat': one(drag({ pull: 0.32 }), dragView),
  'drag-q-stand': one(drag({ side: true, pull: 0.32 }), dragView),
  'drag-q-two': one(drag({ two: true, pull: 0.32 }), dragView),
  'buoy-q-half': one(buoy('half', 4), buoyView),
  'buoy-q-full': one(buoy('full', 4), buoyView),
  'buoy-q-deep': one(buoy('deep', 4), buoyView),
  'three-float': one(threeFloat, tankView),
  'balls-under': one(ballsUnder, { ...ballsView, view: [6.8, 7.0], look: [0, 2.6, 0] }),
  'foil': one(foil, tankView),
  'stone-bottom': one(stoneBottom, tankView),
  'eggs': one(eggs, eggView),
  'e-beaker': one(eBeaker, eView),
  'ferris': one(ferris, { elev: 0.08, turn: -0.2, view: [6.6, 6.8], look: [0, 2.6, 0], px: 160 }),
  'kick': one(kickBall, { elev: 0.16, turn: -0.1, view: [5, 3.6], look: [0, 1.25, 0], px: 190 }),
  'car': one(carSide, { elev: 0.08, turn: 0, view: [2.6, 2.1], look: [0, 0.85, 0], px: 220, ground: 0 }),
  'lamp': one(lampShot, { elev: 0.06, turn: 0, view: [3.6, 4.0], look: [0, 2.6, 0], px: 180, ground: 0 }),
  'books': one(booksShot, { ...booksView, view: [5.8, 4.6] }),
  'balloon-bag': one(balloonBag, { elev: 0.1, turn: -0.1, view: [4.6, 6.8], look: [0, 2.8, 0], px: 160, ground: 0 }),
  'two-weights': one(twoWeights, { elev: 0.08, turn: 0, view: [3.6, 5.2], look: [0, 2.85, 0], px: 170, ground: 0 }),
  'swing': one(swingOne, { elev: 0.16, turn: -0.75, view: [5.4, 4.8], look: [0, 1.9, 0], px: 170 }),
  'series': one(series, { elev: 0.05, turn: 0, view: [3.6, 6.6], look: [0, 4.1, 0], px: 150, ground: 0 }),
  'helium': one(helium, heliumView),
  'sp-long': one(longSpring(3.6), { ...longView, view: [4.6, 8.4], look: [-0.6, 3.4, 0] }),
  'sp-short': one(longSpring(1.6), { ...longView, view: [4.6, 8.4], look: [-0.6, 3.4, 0] }),
  'hang-hand': one(hangHand, { ...hhView, view: [4.8, 7.6], look: [-0.3, 3.5, 0] }),
  'seesaw43': one(seesaw43, { elev: 0.2, turn: 0, view: [10.6, 5], look: [0, 1.6, 0], px: 180, ground: 0.16 }),
  'crates': one(crates, { elev: 0.26, turn: -0.24, view: [3.4, 2.6], look: [0, 0.8, 0], px: 180 }),
};
