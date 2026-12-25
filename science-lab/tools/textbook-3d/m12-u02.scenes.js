// 중등 1-2 2단원 「기체의 성질」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as W from './parts-water.js';
import * as G from './parts-gas.js';
import * as A from './parts-land.js';
import * as M from './parts-m12-u01.js';
import { hand } from './parts-s51-u04.js';
import * as K from './parts-m12-u02.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh } = P;
const { beaker, pool, ice, ball, steam, bubbles, cloud, seed } = W;
const { N, tr, flat, od, hush, hoop, vessel, flask, syringe, balloon, party, snack, flame, candle } = G;
const { land, tree, house, child, fbm, pebble, boulder } = A;
const { C, hotBalloon, swimRing } = M;
const PI = Math.PI, H = PI / 2, { sin, cos, max, min, abs, hypot } = Math;
const one = (build, o = {}) => { const r = { elev: 0.3, turn: -0.2, px: 220, view: [8, 6], look: [0, 1.4, 0], ground: 0.2, ...o, build }; if (!r.bleed) r.view = [r.view[0] * 1.4, r.view[1] * 1.3]; return r; };
const tipHand = (p, to, rot, o = {}) => { const fingers = [[-0.3, 1.78], [-0.1, 1.05], [0.11, 0.98], [0.31, 0.9]], curl = o.curl ?? 0.25, t = new THREE.Vector3(1.8, -curl * 0.45, -0.318).applyEuler(new THREE.Euler(...rot)); return hand(p, [to[0] - t.x, to[1] - t.y, to[2] - t.z], rot, { fingers, curl, arm: o.arm ?? 1.5 }); };
const sky = (p, c) => { p.parent.background = new THREE.Color(c); };
const gradSky = (p, top, low) => { const t = K.canvasTex(8, 512, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, low); k.fillStyle = g; k.fillRect(0, 0, w, h); }); p.parent.background = t; };
const small = (p, x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); return g; };
const V3 = a => new THREE.Vector3(...a);

// ── 여는 그림: 열기구 축제
const envProf = [[0.42, 1.75], [0.72, 2.0], [1.25, 2.6], [1.6, 3.35], [1.66, 4.0], [1.42, 4.65], [0.9, 5.08], [0.35, 5.26], [0.001, 5.29]];
const envelope = (g, cols, { phi0 = 0, phiN = 16, out = true } = {}) => { const pts = new THREE.SplineCurve(envProf.map(q => new THREE.Vector2(...q))).getPoints(48); for (let i = phi0; i < phi0 + phiN; i++) { mesh(g, new THREE.LatheGeometry(pts, 6, i * PI / 8, PI / 8 + 0.002), matte(cols[i % cols.length], { side: THREE.DoubleSide, roughness: 0.6 })); tube(g, pts.map(v => [v.x * sin(i * PI / 8) * 1.004, v.y, v.x * cos(i * PI / 8) * 1.004]), 0.012, matte(0x8a6a48)); } };
const basket = (g, y = 0) => { box(g, 0.8, 0.62, 0.8, matte(0xa9743f, { roughness: 0.9 }), 0, y + 0.31, 0, 0.08); torus(g, 0.5, 0.045, matte(0x7a4f28), 0, y + 0.64, 0).rotation.x = H; for (let i = 0; i < 5; i++) { line(g, [-0.4, y + 0.08 + i * 0.12, 0.405], [0.4, y + 0.08 + i * 0.12, 0.405], matte(0x7a4f28), 0.012); line(g, [0.405, y + 0.08 + i * 0.12, -0.4], [0.405, y + 0.08 + i * 0.12, 0.4], matte(0x7a4f28), 0.012); } };
const castle = (p, x, z, s) => { const g = small(p, x, 0, z, s); const m = c => paint(c, { roughness: 0.55 }); box(g, 4.6, 0.55, 3.0, m(0x3f78c0), 0, 0.28, 0, 0.25); N(5, i => { const c = mesh(g, new THREE.CapsuleGeometry(0.28, 2.3, 10, 20), m(i % 2 ? 0xf0bc3c : 0xf3cf62), -1.8 + i * 0.9, 0.62, 0); c.rotation.x = H; });
  for (const xx of [-2.1, 2.1]) for (const zz of [-1.25, 1.25]) { cyl(g, 0.3, 0.34, 2.4, m(0xd2483a), xx, 1.6, zz, 32); torus(g, 0.3, 0.1, m(0xf0bc3c), xx, 1.6, zz).rotation.x = H; mesh(g, new THREE.ConeGeometry(0.4, 0.75, 32), m(0x2f9e6e), xx, 3.15, zz); ball(g, xx, 3.55, zz, 0.09, 0.09, 0.09, m(0xf0bc3c)); }
  for (const yy of [1.4, 2.0]) { tube(g, [[-2.1, yy, -1.25], [0, yy - 0.08, -1.25], [2.1, yy, -1.25]], 0.17, m(0xef7d2d)); for (const xx of [-2.1, 2.1]) tube(g, [[xx, yy, -1.25], [xx, yy - 0.05, 0], [xx, yy, 1.25]], 0.17, m(0xef7d2d)); }
  N(3, i => box(g, 1.4, 0.18, 0.3, m(0x2f9e6e), 0, 0.1 + i * 0.16, 2.1 - i * 0.28, 0.08)); tube(g, [[-2.1, 2.7, 1.25], [0, 3.35, 1.25], [2.1, 2.7, 1.25]], 0.2, m(0xf0bc3c)); };
const fan = (p, x, z) => { const g = grp(p, x, 0, z); g.rotation.y = -0.1; box(g, 0.8, 0.12, 0.7, paint(C.dark), 0, 0.06, 0, 0.03); torus(g, 0.48, 0.07, paint(0xef7d2d), 0, 0.62, 0).rotation.y = H; for (let i = 0; i < 4; i++) torus(g, 0.14 + i * 0.1, 0.012, metal(), -0.12, 0.62, 0).rotation.y = H; N(4, i => { const b = box(g, 0.06, 0.36, 0.16, paint(C.dark), 0, 0.62, 0, 0.03); b.rotation.x = i * H / 1; b.position.y = 0.62 + 0.2 * cos(i * H); b.position.z = 0.2 * sin(i * H); }); box(g, 0.5, 0.4, 0.45, paint(C.dark), 0.3, 0.32, 0, 0.1); };
const wheelSet = (p, x, y, z, R, { flatY = 0, t = 0.2 } = {}) => { const g = grp(p, x, y, z); const tg = new THREE.TorusGeometry(R, t, 24, 160), a = tg.attributes.position; for (let i = 0; i < a.count; i++) { let X = a.getX(i), Y = a.getY(i), Z = a.getZ(i); const floor = -(R + t) + flatY; if (Y < floor) { Z *= 1 + 1.6 * (floor - Y) / t * 0.45; Y = floor; } a.setY(i, Y); a.setZ(i, Z); } tg.computeVertexNormals(); mesh(g, tg, matte(0x2c2b29, { roughness: 0.7 }), 0, R + t - flatY, 0); const c = R + t - flatY;
  torus(g, R - t * 0.9, t * 0.3, metal(0xc4ccd4), 0, c, 0); cyl(g, 0.09 * R, 0.09 * R, 0.45, metal(0x8f9aa5), 0, c, 0).rotation.x = H; N(20, i => { const q = i * PI / 10; line(g, [0.07 * R * cos(q + 0.5), c + 0.07 * R * sin(q + 0.5), (i % 2 ? 0.17 : -0.17)], [(R - t) * cos(q), c + (R - t) * sin(q), 0], metal(0xb7c0c8), 0.012); }); line(g, [0, c - R + t * 0.9, 0], [0, c - R + t * 0.9 + 0.3, 0.02], metal(0xc9a24a), 0.04); return c; };
const pumpFoot = (p, x, z) => { const g = grp(p, x, 0, z), k = paint(0x2c3338); box(g, 1.1, 0.12, 0.5, k, 0, 0.06, 0, 0.04); cyl(g, 0.13, 0.13, 1.7, paint(0xd9732e), 0, 0.95, 0); cyl(g, 0.035, 0.035, 0.75, metal(), 0, 2.1, 0); box(g, 0.95, 0.13, 0.16, k, 0, 2.5, 0, 0.06); cyl(g, 0.16, 0.16, 0.1, matte(0xf4f1ea), 0.3, 0.3, 0.2).rotation.x = H; return g; };
const puff = (p, x, y, z, s) => { const g = grp(p, x, y, z); const m = flat(0xffffff, { transparent: true, opacity: 0.96 }); for (const [dx, dy, r] of [[-0.72, 0, 0.34], [-0.3, 0.14, 0.48], [0.22, 0.2, 0.55], [0.68, 0.02, 0.38], [0.05, -0.04, 0.5]]) M.quiet(ball(g, dx * s, dy * s, 0, r * s, r * s * 0.7, r * s * 0.3, m)); };
const lying = (p, x, z, turnY) => { const g = grp(p, x, 0, z); g.rotation.y = turnY; const pts = new THREE.SplineCurve([[0.86, 0], [1.02, 0.35], [1.3, 1.05], [1.38, 1.9], [1.2, 2.75], [0.82, 3.35], [0.35, 3.68], [0.001, 3.78]].map(q => new THREE.Vector2(...q))).getPoints(48);
  const e = grp(g, 0, 1.08, 0); e.rotation.z = -H; e.scale.set(0.8, 1, 1); const cols = [0xd2483a, 0xf0bc3c, 0xf6f0e0, 0x2f7a56];
  for (let i = 0; i < 16; i++) { mesh(e, new THREE.LatheGeometry(pts, 6, i * PI / 8, PI / 8 + 0.002), matte(cols[i % 4], { side: THREE.DoubleSide, roughness: 0.65 })); tube(e, pts.map(v => [v.x * sin(i * PI / 8) * 1.004, v.y, v.x * cos(i * PI / 8) * 1.004]), 0.014, matte(0x8a6a48)); }
  torus(e, 0.86, 0.05, matte(0x2c3338), 0, 0.01, 0).rotation.x = H; return g; };
const opener = p => {
  gradSky(p, '#67abe4', '#e3f4fb');
  box(p, 60, 0.6, 24, matte(0x97bf66), 0, -0.3, -2, 0.02);
  for (const [x, z, sx, sy, c] of [[-9, -13.6, 5.5, 1.7, 0x6f9f70], [-2.5, -14, 6.0, 2.5, 0x87ab8c], [4.5, -13.8, 5.0, 2.0, 0x6f9f70], [10.5, -14, 5.5, 2.4, 0x87ab8c], [0.8, -12.6, 4.2, 1.1, 0x7cab62], [-6, -12.4, 4.0, 1.0, 0x7cab62], [7.6, -12.4, 3.8, 0.9, 0x7cab62]]) M.quiet(ball(p, x, -0.2, z, sx, sy, 1.4, matte(c)));
  for (let i = 0; i < 24; i++) { const x = -11 + i * 0.96 + 0.3 * sin(i * 3); tree(p, x, 0, -9.6 - 0.8 * seed(i), 0.5 + 0.25 * seed(i + 5), i % 2); }
  for (const [x, z, s, k] of [[-7.0, -3.6, 1.25, 0], [-8.4, -1.8, 1.0, 1], [7.4, -3.8, 1.3, 1], [8.5, -1.6, 0.9, 0]]) tree(p, x, 0, z, s, k);
  for (const [x, y, s] of [[-5.0, 4.2, 1.1], [5.0, 4.0, 1.2], [-0.4, 3.5, 0.8]]) puff(p, x, y, -10, s);
  for (const [x, y, z, s, cols] of [[-2.6, 2.1, -10, 0.54, null], [1.0, 2.75, -10, 0.42, [0x3f78c0, 0xf6f0e0]], [3.2, 3.35, -11, 0.27, [0x7b3446, 0xf0bc3c]], [-6.0, 2.35, -10, 0.38, [0x2f7a56, 0xf6f0e0]], [5.9, 2.0, -9, 0.45, [0xef7d2d, 0xf6f0e0, 0x3f8f86]]]) { const g = grp(p, x, y, z); g.scale.setScalar(s); if (cols) { envelope(g, cols); basket(g, 0.3); for (const a of [-0.3, 0.3]) line(g, [a, 0.9, 0], [a, 1.75, 0], matte(0x6a5238), 0.03); } else hotBalloon(g, 0, 0, 0, 1); }

  const L = lying(p, 0.0, -1.7, 0.26); const bk = grp(L, -1.6, 0.42, 0); bk.rotation.z = -H; basket(bk, -0.4);
  for (const [yy, zz] of [[0.1, -0.34], [0.1, 0.34], [0.74, 0.34], [0.74, -0.34]]) line(L, [-1.0, yy, zz], [0.02, 1.08 + (yy - 0.42) * 1.6, zz * 1.9], matte(0x5c4630), 0.02);
  torus(L, 0.26, 0.035, metal(), -0.95, 0.66, 0).rotation.y = H; cyl(L, 0.13, 0.13, 0.26, metal(0x9aa5af), -0.94, 0.62, 0).rotation.z = H;
  const fl = grp(L, -0.8, 0.66, 0); fl.rotation.z = -H + 0.18; flame(fl, 0, 0, 0, 1.25);
  fan(p, -1.75, -0.25);
  const man = small(p, -2.4, 0, -1.5, 0.82); child(man, 0, 0, { turn: H, shirt: 0x46718a, hands: [[-0.3, 1.45, 0.9], [0.3, 1.45, 0.9]] });

  castle(p, -4.35, -1.2, 0.56);
  const bb = grp(p, -5.1, 0.55, 2.2); for (let i = 0; i < 6; i++) mesh(bb, new THREE.SphereGeometry(0.55, 16, 32, i * PI / 3, PI / 3), paint([0xd2483a, 0xf6f4ee, 0xf0bc3c, 0xf6f4ee, 0x3f78c0, 0xf6f4ee][i], { roughness: 0.3 }), 0, 0, 0); bb.rotation.set(0.45, 0, 0.3);

  const hb = grp(p, -1.5, 0, 0.5); box(hb, 0.9, 0.5, 0.6, paint(0x7b3446), -1.9, 0.25, 1.6, 0.06);
  for (const [x, y, z, s, c] of [[-2.35, 2.15, 1.55, 0.36, 0xe4572e], [-1.9, 2.55, 1.35, 0.38, 0x3f8f86], [-1.45, 2.12, 1.65, 0.35, 0xf0bc3c], [-2.0, 1.75, 1.85, 0.33, 0x3f78c0], [-1.55, 1.65, 1.4, 0.3, 0x8a5bb0]]) { party(hb, x, y, z, s, c, 0); line(hb, [x, y - 1.25 * s, z], [-1.9, 0.5, 1.6], matte(0x5c4a30), 0.01); }
  const kid2 = small(p, -2.2, 0, 2.5, 0.66); child(kid2, 0, 0, { turn: -0.25, shirt: 0x3f8f86, hands: [[-0.7, 2.3, 0.2], [0.5, 1.0, 0.2]], elbows: [[-0.62, 1.75, 0.1], [0.5, 1.4, 0]] }); party(p, -2.7, 2.3, 2.6, 0.27, 0xef7d2d, 0); line(p, [-2.7, 1.96, 2.6], [-2.65, 1.55, 2.62], matte(0x5c4a30), 0.01);

  const kx = 0.15, kz = 1.9, ks = 0.78;
  const kid = small(p, kx, 0, kz, ks); child(kid, 0, 0, { turn: H, shirt: 0xef7d2d, hands: [[-0.34, 2.18, 0.9], [0.34, 2.18, 0.9]], elbows: [[-0.55, 1.85, 0.4], [0.55, 1.85, 0.4]] });
  const pm = grp(p, kx + 0.9 * ks, 0, kz); pm.scale.set(0.7, 0.68, 0.7); const pg = pumpFoot(pm, 0, 0); pg.rotation.y = H;
  const bike = grp(p, 3.3, 0, 1.25); bike.rotation.y = -0.1; const R = 0.74, c0 = R + 0.09; wheelSet(bike, -0.92, 0, 0, R, { t: 0.09 }); wheelSet(bike, 1.05, 0, 0, R, { t: 0.09 }); const fr = paint(0x2f6b4a);
  for (const [a, q] of [[[-0.92, c0], [-0.32, 1.68]], [[-0.92, c0], [0.1, 0.72]], [[0.1, 0.72], [-0.32, 1.68]], [[-0.32, 1.68], [0.75, 1.63]], [[0.1, 0.72], [0.75, 1.63]], [[0.75, 1.63], [1.05, c0]], [[0.75, 1.63], [0.68, 1.98]]]) line(bike, [a[0], a[1], 0.0], [q[0], q[1], 0.0], fr, 0.055); box(bike, 0.45, 0.1, 0.18, matte(0x2c2622), -0.36, 1.78, 0, 0.04); line(bike, [0.5, 2.0, -0.25], [0.86, 2.0, 0.25], matte(0x2c2622), 0.045); torus(bike, 0.2, 0.035, matte(0x2c2b29), 0.1, 0.72, 0);
  tube(p, [[kx + 0.9 * ks + 0.05, 0.14, kz + 0.1], [1.55, 0.05, 2.35], [2.1, 0.07, 1.9], [2.3, 0.22, 1.45], [2.38, 0.36, 1.3]], 0.045, matte(0x2c2b29), { n: 60 });

  const ready = grp(p, 5.3, 0.0, -2.6); ready.scale.setScalar(0.78); envelope(ready, [0x7b3446, 0xf0bc3c, 0xf6f0e0]); basket(ready, 0.0); for (const a of [-0.36, 0.36]) for (const q of [-0.36, 0.36]) line(ready, [a, 0.6, q], [a, 1.8, q], matte(0x6a5238), 0.022); flame(ready, 0, 1.3, 0, 0.6);
  for (let i = 0; i < 34; i++) { const x = -10 + i * 0.6; cyl(p, 0.035, 0.035, 0.5, matte(0xf2ecdc), x, 0.25, -5.2, 8); mesh(p, new THREE.ConeGeometry(0.12, 0.26, 3), matte([0xe4572e, 0xf0bc3c, 0x3f8f86, 0x3f78c0][i % 4]), x + 0.3, 0.42, -5.2).rotation.x = PI; } line(p, [-10, 0.52, -5.2], [10.2, 0.52, -5.2], matte(0x8a7f6c), 0.01);
  for (const [x, z] of [[-6.4, 2.6], [-2.8, 3.4], [1.9, 3.3], [4.9, 2.9], [6.8, 1.0], [-7.2, 0.6], [3.6, -0.4]]) N(9, i => ball(p, x + (seed(i + x) - 0.5) * 0.9, 0.04, z + (seed(i + z + 20) - 0.5) * 0.6, 0.055, 0.045, 0.055, matte([0xf4f1ea, 0xf0bc3c, 0xe2736a][i % 3])));
  return { inflating: [1.5, 2.0, -2.0], burner: [-1.0, 0.8, -1.4], fan: [-1.75, 0.9, -0.2], flying: [-2.6, 4.5, -10], flyingSmall: [3.2, 4.6, -11], ready: [5.3, 3.1, -2.6], helium: [-3.4, 2.6, 1.9], pump: [1.0, 1.55, 1.9], tire: [2.38, 0.55, 1.35], castle: [-4.35, 1.6, -0.3], beachball: [-5.1, 0.9, 2.5] };
};

// ── 스펀지와 벽돌: 세 장 같은 배율. 1 벽돌이 눕혔을 때 0.12 꺼진다
const DEPTH = 0.13;
const spongeShot = kind => p => {
  const flat1 = kind === 'flat', two = kind === 'two', stand = kind === 'stand';
  const hw = stand ? 0.25 : 1.0, hd = 0.5, depth = stand ? DEPTH * 4 : two ? DEPTH * 2 : DEPTH;
  const loads = [{ x: 0, z: 0, hw: hw - 0.02, hd: hd - 0.02, depth }];
  K.sponge(p, { w: 4.4, h: 1.15, d: 1.3, loads });
  const top = 1.15 - depth;
  if (stand) { const g = grp(p, 0, top, 0); const b = K.brick(g, 0, 0, 0, 2, 0.5, 1); b.rotation.z = H; b.position.set(0.25, 1.0, 0); }
  else { K.brick(p, 0, top, 0); if (two) K.brick(p, 0, top + 0.5, 0); }
  return { brick: [hw, top + (stand ? 1.0 : two ? 0.5 : 0.25), 0.5], face: [0, top, 0.66], rest: [-1.9, 1.15, 0.66], dent: [0, top, 0.66], base: [0, 0, 0.66] };
};
const spongeView = { elev: 0.2, turn: -0.12, view: [5.4, 3.8], look: [0, 1.45, 0], px: 240 };
const petShot = flip => p => {
  const depth = flip ? 0.42 : 0.09;
  K.sponge(p, { w: 3.2, h: 1.15, d: 1.5, loads: [{ x: 0, z: 0.0, hw: flip ? 0.24 : 0.56, round: true, depth }] });
  const top = 1.15 - depth; K.pet(p, 0, top - (flip ? 0.0 : 0.02), 0, { flip, level: 1.6 });
  return { bottle: [0.62, top + 1.6, 0], touch: [flip ? 0.25 : 0.56, top, 0.4], rest: [-1.4, 1.15, 0.76], dent: [0, top, 0.76], water: [0, top + (flip ? 1.9 : 0.8), 0.62] };
};
const petView = { elev: 0.2, turn: 0, view: [4.2, 5.4], look: [0, 2.0, 0], px: 210 };

// ── 압정
const tackShot = p => {
  const m = matte(0xc49360, { roughness: 1 }); box(p, 0.9, 2.8, 2.4, m, 2.15, 1.5, 0, 0.05); for (let i = 0; i < 700; i++) ball(p, 1.7, 0.15 + seed(i) * 2.7, -1.15 + seed(i + 900) * 2.3, 0.012, 0.022 + 0.02 * seed(i + 3), 0.022, matte([0xa87744, 0xd8ab78, 0x8f6235][i % 3])); for (let i = 0; i < 200; i++) ball(p, 1.72 + seed(i + 40) * 0.85, 0.15 + seed(i + 7) * 2.7, 1.2, 0.022, 0.018, 0.012, matte([0xa87744, 0xd8ab78, 0x8f6235][i % 3]));
  box(p, 0.16, 3.1, 2.7, matte(0x7a5230), 2.68, 1.5, 0, 0.04);
  K.tack(p, 0.3, 1.5, 0);
  tipHand(p, [0.16, 1.5, 0.0], [0.25, 0, 0.06]);
  return { head: [0.3, 2.12, 0], finger: [-0.9, 1.75, 0.2], tip: [1.72, 1.5, 0], board: [2.15, 2.9, 0], headArea: [0.22, 1.5, 0.6] };
};
// ── 구두와 운동화 발자국
const printShot = heel => p => {
  const prints = heel ? [{ x: -0.55, z: 0.55, rx: 0.13, rz: 0.13, d: 0.34 }, { x: 1.15, z: 0.55, rx: 0.62, rz: 0.36, d: 0.08 }] : [{ x: 0.0, z: 0.55, rx: 1.55, rz: 0.55, d: 0.07 }];
  K.softGround(p, { w: 5.2, d: 3.4, prints });
  if (heel) { K.highHeel(p, 0.25, 0.05, -0.8); } else K.sneaker(p, 0, 0.04, -0.8);
  return heel ? { heel: [-0.55, 0, 0.55], sole: [1.15, 0, 0.55], shoe: [0.3, 1.6, -0.8] } : { sole: [0, 0, 0.55], shoe: [0.2, 1.4, -0.8] };
};
const printView = { elev: 0.62, turn: -0.18, view: [6.6, 4.8], look: [0, 0.4, 0], px: 210 };
// ── 눈 위의 장화와 스키
const snowShot = ski => p => {
  const prints = ski ? [] : [{ x: -0.22, z: 0.05, rx: 0.3, rz: 0.42, d: 0.62 }, { x: 0.22, z: 0.05, rx: 0.3, rz: 0.42, d: 0.62 }, { x: -0.3, z: -1.4, rx: 0.26, rz: 0.36, d: 0.5 }, { x: 0.28, z: -2.4, rx: 0.26, rz: 0.36, d: 0.45 }];
  K.snowField(p, { w: 6.4, d: 5.6, prints });
  const g = grp(p, 0, ski ? 0.14 : -0.58, 0.05);
  if (ski) { for (const s of [-1, 1]) { const x = s * 0.27; box(g, 0.24, 0.06, 3.6, paint(0xc9362c), x, -0.07, 0.3, 0.025); const t = box(g, 0.24, 0.06, 0.45, paint(0xc9362c), x, 0.02, 2.26, 0.025); t.rotation.x = -0.45; box(g, 0.3, 0.2, 0.6, paint(0x2c3338), x, 0.06, 0.1, 0.07); line(g, [s * 0.75, 1.12, 0.5], [s * 0.98, -0.1, 0.95], metal(0xb9c2cb), 0.028); torus(g, 0.12, 0.022, paint(0x2c3338), s * 0.96, 0.02, 0.91).rotation.x = H; } }
  child(g, 0, 0, { turn: 0, shirt: 0x2f6b4a, hands: ski ? [[-0.75, 1.12, 0.5], [0.75, 1.12, 0.5]] : [[-0.85, 1.35, 0.25], [0.85, 1.45, 0.15]] });
  const cap = mesh(g, new THREE.SphereGeometry(0.455, 36, 20, 0, 2 * PI, 0, PI * 0.42), matte(0xc9362c), 0, 2.27, 0.01); cap.rotation.x = -0.2; ball(g, 0, 2.74, -0.08, 0.13, 0.13, 0.13, matte(0xf4f1ea));
  tube(g, [[-0.28, 1.86, 0.18], [0, 1.84, 0.32], [0.28, 1.86, 0.18]], 0.09, matte(0xf0bc3c));
  return ski ? { ski: [-0.27, 0.1, 1.7], surface: [-2.0, 0, 1.0], person: [0.4, 1.6, 0.3] } : { boot: [-0.25, 0.02, 0.35], surface: [-2.0, 0, 1.0], person: [0.4, 1.0, 0.3], old: [0.28, 0, -2.3] };
};
const snowView = { elev: 0.32, turn: -0.42, view: [7.4, 5.4], look: [0, 0.75, 0], px: 190 };
// ── 갯벌 널배
const mudboard = p => {
  sky(p, 0xd6e7ee);
  const h = (x, z) => 0.09 * fbm(x * 1.1, z * 1.6) + 0.025 * fbm(x * 5, z * 5) - (abs(z - 0.02) < 0.45 && x < -0.6 ? 0.07 : 0);
  land(p, { w: 16, d: 9, n: 220, base: -0.8, h, color: (x, z) => new THREE.Color(0x8d806d).lerp(new THREE.Color(0x6d6254), max(0, min(1, 0.5 + 3 * fbm(x * 1.4, z * 2.2)))) });
  N(26, i => { const x = (seed(i + 1) - 0.5) * 14, z = (seed(i + 40) - 0.5) * 7; if (abs(z) > 0.9) { const q = ball(p, x, h(x, z) + 0.004, z, 0.25 + 0.6 * seed(i), 0.012, 0.1 + 0.22 * seed(i + 5), new THREE.MeshPhysicalMaterial({ color: 0x9db4bd, roughness: 0.03, metalness: 0.3 })); q.userData.noShadow = true; } });
  M.quiet(box(p, 30, 0.1, 6, matte(0x8fb8cc), 0, -0.02, -7.4, 0.02)); for (const [x, sx, sy] of [[-6, 4.5, 1.1], [1, 3.0, 0.7], [7, 4.0, 1.0]]) M.quiet(ball(p, x, 0, -10.5, sx, sy, 1.4, matte(0x6f8f68)));
  const wood = matte(0xbf8f54, { roughness: 0.55 }); box(p, 4.4, 0.14, 0.86, wood, 0.1, 0.11, 0, 0.05); K.extr(p, [[2.2, 0.04], [2.75, 0.14], [3.2, 0.5], [3.12, 0.58], [2.68, 0.3], [2.2, 0.18]], 0.82, wood, 0, 0, 0, 0.02); for (const z of [-0.25, 0.02, 0.28]) line(p, [-2.0, 0.185, z], [2.2, 0.185, z], matte(0x99663a), 0.008);
  const bx = grp(p, 1.45, 0.18, 0); box(bx, 1.0, 0.45, 0.72, matte(0x46718a), 0, 0.23, 0, 0.09); torus(bx, 0.4, 0.03, matte(0x35566a), 0, 0.47, 0).rotation.x = H; bx.children[1].scale.set(1.3, 0.92, 1); N(60, i => { const q = ball(bx, (seed(i) - 0.5) * 0.8, 0.47 + 0.09 * seed(i + 9), (seed(i + 30) - 0.5) * 0.52, 0.085, 0.065, 0.072, matte([0x8f8474, 0xb3a794, 0x6e665a][i % 3])); q.rotation.y = i; });
  child(p, 0, 0, { turn: H, shirt: 0xc9543f, hip: [0.02, 1.25, -0.6], chest: [0, 1.75, -0.02], head: [0, 2.28, 0.28], hands: [[-0.33, 0.78, 1.05], [0.33, 0.78, 1.05]], knees: [[-0.14, 0.34, -0.12], [0.55, 0.7, -0.9]], feet: [[-0.14, 0.27, -0.88], [0.6, -0.04, -1.25]] });
  const hat = grp(p, 0.3, 2.72, 0); cyl(hat, 0.56, 0.6, 0.05, matte(0xd9b96a), 0, 0, 0); ball(hat, 0, 0.08, 0, 0.33, 0.22, 0.33, matte(0xd9b96a));
  N(5, i => ball(p, -1.6 - i * 0.85, h(-1.6 - i * 0.85, 0.8) - 0.005, 0.68 + 0.14 * (i % 2), 0.2, 0.025, 0.12, matte(0x4f463b)));
  return { board: [-1.6, 0.2, 0.43], foot: [-1.25, 0.0, -0.6], mud: [-3.4, 0, 1.6], person: [0.0, 2.0, 0.3], basket: [1.45, 0.75, 0.36] };
};
// ── 못 침대 위 풍선 / 못 하나 위 풍선
const nailBedShot = p => { const tip = K.nailBed(p, {}); K.seatBalloon(p, -0.1, tip - 0.06, 0, { r: 1.25, flatK: 0.82 }); const g = M.quiet(box(p, 2.6, 0.12, 2.0, tr(0xbfdfea, 0.4), -0.1, tip - 0.06 + 2.07, 0, 0.03)); g.renderOrder = 8; for (const s of [-1, 1]) od(line(p, [-1.4, tip + 2.07, s], [1.2, tip + 2.07, s], tr(0x6fa5b8, 0.9), 0.02), 9); return { balloon: [1.25, tip + 1.0, 0.3], nails: [-1.5, tip - 0.1, 1.0], contact: [-0.1, tip, 1.0], plate: [1.2, tip + 2.1, 0.8] }; };
const nailOne = p => { box(p, 3.9, 0.34, 2.7, matte(0xc7955c), 0, 0.17, 0, 0.05); cyl(p, 0.035, 0.035, 0.5, metal(0xa7b0ba), 0, 0.59, 0, 12); mesh(p, new THREE.ConeGeometry(0.035, 0.14, 12), metal(0xa7b0ba), 0, 0.91, 0); K.seatBalloon(p, 0, 0.93, 0, { r: 1.25, flatK: 0.99 }); return { nail: [0, 0.95, 0], balloon: [1.3, 2.2, 0.3] }; };
const nailView = { elev: 0.2, turn: -0.28, view: [5.6, 5.2], look: [0, 1.9, 0], px: 210 };

// ── 타이어 단면, 농구공 속
const tire = p => { const g = grp(p, 0, 2.6, 0); g.rotation.y = -1.02; const { at } = K.tireCut(g, { R: 3.6, a0: -0.05, a1: 0.85 }); const a1 = 0.85; const disc = od(mesh(g, new THREE.CircleGeometry(0.76, 64), flat(0xd5eefa), ...at(0, 0, a1 + 0.004)), 3); disc.rotation.set(0, H, 0); disc.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion).normalize(), 0); disc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(cos(a1), -sin(a1), 0)); disc.userData.noShadow = true; g.updateMatrixWorld(); const w = v => { const r = V3(at(...v)).applyMatrix4(g.matrixWorld); return [r.x, r.y, r.z]; }; return { air: w([0, 0, a1]), inner: w([0, -0.7, a1]), tube: w([0, 0.83, a1]), tread: w([0, 1.2, 0.35]), side: w([-1.15, 0, 0.35]), rim: w([0, -1.6, a1]), valve: w([0, -2.2, 0.31]) }; };
const bball = p => { const R = 2, c = 2.0; const leather = K.canvasTex(1024, 512, (k, w, h) => { k.fillStyle = '#cf6a24'; k.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { k.fillStyle = i % 2 ? '#bd5c1c' : '#dd7a32'; k.beginPath(); k.arc(seed(i) * w, seed(i + 9001) * h, 2.2, 0, 7); k.fill(); } });
  const g = grp(p, 0, c, 0); const half = new THREE.SphereGeometry(R, 96, 64, PI, PI); mesh(g, half, new THREE.MeshStandardMaterial({ map: leather, roughness: 0.75 }));
  mesh(g, new THREE.SphereGeometry(R - 0.19, 96, 64, PI, PI), matte(0x6b6664, { side: THREE.BackSide, roughness: 0.95 }));
  mesh(g, new THREE.RingGeometry(R - 0.09, R, 128), matte(0xc4621e), 0, 0, 0.001); mesh(g, new THREE.RingGeometry(R - 0.19, R - 0.09, 128), matte(0x37302c), 0, 0, 0.001); mesh(g, new THREE.TorusGeometry(R - 0.095, 0.008, 8, 160), matte(0x1d1a18), 0, 0, 0.004);
  const air = mesh(g, new THREE.CircleGeometry(R - 0.19, 96), tr(0xd5eefa, 0.5), 0, 0, -0.01); air.userData.noShadow = true;
  const seam = f => tube(g, N(60, i => f(i / 59).map(v => v * 1.004)), 0.032, matte(0x1d1a18), { n: 120 });
  seam(t => { const a = PI + PI * t; return [R * cos(a), 0, R * sin(a)]; }); seam(t => { const a = -H + PI * t; return [0, R * sin(a), -R * cos(a)]; });
  for (const s of [-1, 1]) seam(t => { const a = -1.25 + 2.5 * t, x = s * R * (0.55 + 0.32 * sin(a) * sin(a)), y = sqrtSafe(R * R - x * x) * sin(a), z = -sqrtSafe(R * R - x * x) * cos(a); return [x, y, z]; });
  cyl(g, 0.11, 0.11, 0.16, matte(0x2c2b29), 0, -R + 0.1, -0.1);
  return { center: [0, c, 0], air: [0, c, 0], right: [R - 0.19, c, 0], left: [-(R - 0.19), c, 0], upper: [0, c + R - 0.19, 0], shell: [R * 0.68, c + R * 0.68, 0] };
};
function sqrtSafe(v) { return Math.sqrt(max(0, v)); }

// ── 감압 용기: 전·후 같은 배율
const vac = after => p => { K.bell(p, {}); K.tiedBalloon(p, -0.9, 0.36, 0, after ? 0.92 : 0.45); const s = grp(p, 0.95, 0.4, 0.1); s.scale.setScalar(after ? 0.6 : 0.6); snack(s, 0, 0, 0, { puff: after ? 1.25 : 0.12, tilt: -0.14 }); return { balloon: [-0.9, after ? 1.7 : 1.15, after ? 0.9 : 0.45], snack: [0.95, 1.4, 0.55], bell: [-1.5, 3.4, 1.0], pump: [3.75, 2.6, 0.6], hose: [3.3, 0.3, 0.6] }; };
const vacView = { elev: 0.17, turn: 0, view: [8, 6.6], look: [0.8, 2.2, 0], px: 180 };

// ── 압력 센서 주사기: 다섯 장 같은 크기
const sensor = ml => one(p => K.sensorRig(p, ml), { elev: 0.1, turn: 0, view: [8.6, 11.6], look: [2.0, 4.55, 0], px: 170 });
// ── 추 실린더. 누르는 압력이 1·2·4배일 때 기체 높이 3.2·1.6·0.8
const weights = (n, h) => one(p => K.pistonCyl(p, h, n), { elev: 0.08, turn: 0, view: [4.6, 7], look: [0, 3.0, 0], px: 200 });

// ── 물속 공기 방울: 깊이 30·20·10·0 m. 반지름은 압력(4·3·2·1)의 세제곱근에 반비례
const column = p => { const w = 3.4, h = 7.0, d = 1.8; od(box(p, w, h, d, tr(0x3f9ccf, 0.42), 0, h / 2, 0, 0.04), 6); const t = od(mesh(p, new THREE.PlaneGeometry(w, d), tr(0xcdeefa, 0.9), 0, h, 0), 7); t.rotation.x = -H; box(p, w, 0.3, d, matte(0xe0c48e), 0, 0.15, 0, 0.04); N(40, i => pebble(p, (seed(i) - 0.5) * 3, 0.31, (seed(i + 9) - 0.5) * 1.4, 0.07 + 0.06 * seed(i + 3), 0xb7a58a));
  const at = {}; [[30, 4], [20, 3], [10, 2], [0, 1]].forEach(([depth, pr], i) => { const r = 0.34 * Math.cbrt(4 / pr), y = h - 0.55 - depth * 0.19, x = 0.25 * sin(i * 2.2); od(ball(p, x, y, d / 2 + 0.05, r, r, r * 0.6, tr(0xeefaff, 0.62)), 8); const q = torus(p, r, 0.018, flat(0xf6fdff), x, y, d / 2 + 0.06); od(q, 9); od(ball(p, x - r * 0.35, y + r * 0.4, d / 2 + 0.05 + r * 0.55, r * 0.17, r * 0.22, r * 0.08, flat(0xffffff)), 10); at['b' + depth] = [x, y, d / 2 + 0.05]; at['r' + depth] = [x + r, y, d / 2 + 0.05]; at['d' + depth] = [-w / 2, y, d / 2]; });
  return at; };

// ── 높은 산과 낮은 곳의 과자 봉지
const mountain = high => p => { gradSky(p, high ? '#6ba3da' : '#a9d0ee', '#dceefa');
  const h = high ? (x, z) => (z > -1.4 ? -0.05 : -0.05 - min(2.6, (-1.4 - z) * 1.4)) + 0.14 * fbm(x * 1.4, z * 1.4) * (abs(x) > 1.6 ? 2.4 : 0.5) : (x, z) => 0.05 * fbm(x, z);
  land(p, { w: 16, d: high ? 7 : 9, n: 180, base: -3.6, h, color: (x, z, y) => high ? new THREE.Color(0x9d968c).lerp(new THREE.Color(0x7d766d), max(0, min(1, 0.5 + 3 * fbm(x * 2, z * 2)))) : new THREE.Color(0x8cb862).lerp(new THREE.Color(0x6f9c4c), max(0, 0.4 + 2 * fbm(x * 2, z * 2))) });
  if (high) { const peak = (x, y, z, r, hh) => { const g = new THREE.ConeGeometry(r, hh, 40, 24, true), a = g.attributes.position, col = []; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), k = 1 + 0.55 * fbm(X * 1.7 + x, Y * 1.7 + Z); a.setXYZ(i, X * k, Y, Z * k); const c = new THREE.Color(Y > hh * (0.12 + 0.25 * fbm(X * 3, Z * 3)) ? 0xf7fbff : 0x7b8490); col.push(c.r, c.g, c.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); M.quiet(mesh(p, g, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide }), x, y, z)); };
    peak(-6, -1.2, -8, 3.6, 6.2); peak(-1.2, -2.2, -11, 4.2, 6.6); peak(4.2, -1.6, -9, 3.4, 6.0); peak(8.5, -2.0, -11, 3.6, 6.6);
    for (const [x, y, z, s] of [[-4.5, -0.6, -5, 3.2], [1.5, -1.1, -5.5, 3.6], [6, -0.7, -5, 3.0], [-1, -1.3, -4.6, 2.6]]) cloud(p, x, y, z, s, 0.9, 0xffffff);
    N(40, i => { const x = (seed(i) - 0.5) * 11, z = -1.3 + seed(i + 3) * 3.6; if (abs(x) > 1.6 || z < -0.8) boulder(p, x, 0.02, z, 0.12 + 0.25 * seed(i + 8), 0x8b847a); });
    boulder(p, 0, 0.05, 0, 1.0, 0x8b847a); const s = grp(p, 2.6, 1.0, -0.5); line(s, [0, -1, 0], [0, 1.3, 0], matte(0x7a5535), 0.08); box(s, 1.1, 0.55, 0.08, matte(0xc7955c), 0, 1.0, 0.05, 0.03);
  } else { house(p, -4.2, 0, -2.6, 1.7); house(p, 4.4, 0, -3.0, 1.5, { roof: 0x3f6f9a }); for (const [x, z, s, k] of [[-6, -3, 1.7, 0], [-2.3, -3.4, 1.4, 1], [2.3, -3.6, 1.5, 0], [6.3, -2.4, 1.3, 1]]) tree(p, x, 0, z, s, k); for (const [x, y, z, s] of [[-4, 4.4, -6, 2.0], [3.5, 4.8, -6, 2.3]]) cloud(p, x, y, z, s, 0.95, 0xffffff); boulder(p, 0, 0.05, 0, 1.0, 0x8b847a); }
  snack(p, 0, 0.62, 0.35, { puff: high ? 1.3 : 0.18, s: 0.66, tilt: -0.22, rot: 0.25 });
  return { bag: [0.6, 1.8, 0.6], board: [2.6, 2.0, -0.45], rock: [-0.8, 0.5, 0.6] }; };
const mtView = { elev: 0.12, turn: 0, view: [7.6, 5.6], look: [0, 1.7, 0], px: 200, bleed: true, ground: 0 };
// ── 하늘로 올라가며 커지는 헬륨 풍선(한 풍선의 세 높이)
const rise = p => { gradSky(p, '#4f8ccc', '#d6ebf8');
  land(p, { w: 16, d: 5, n: 120, base: -1.2, h: (x, z) => 0.1 * fbm(x, z), color: () => new THREE.Color(0x8cb862) }); house(p, -3.4, 0, -0.6, 1.0); house(p, 3.6, 0, -1.0, 0.9, { roof: 0x3f6f9a }); for (const [x, z, s, k] of [[-4.5, -0.4, 0.9, 0], [-2.2, -1.2, 0.8, 1], [2.3, -0.8, 1.0, 0], [4.6, -0.3, 0.8, 1], [0.8, -1.6, 0.7, 1]]) tree(p, x, 0, z, s, k);
  for (const [x, y, s] of [[2.4, 3.2, 2.0], [3.2, 3.05, 1.4], [-3.2, 6.2, 2.1], [-2.3, 6.35, 1.5]]) cloud(p, x, y, -2.5, s, 0.95, 0xffffff);
  const at = {}; [[-1.9, 1.95, 0.42], [-0.35, 4.3, 0.6], [1.6, 7.1, 0.82]].forEach(([x, y, s], i) => { party(p, x, y, 0.3, s, 0xe4572e, 1.0 / s); at['b' + (i + 1)] = [x, y, 0.3]; at['r' + (i + 1)] = [x + s * 0.96, y + 0.2 * s, 0.3]; });
  return at; };
// ── 공기 침대
const airbed = p => { box(p, 8.4, 0.16, 4.6, matte(0xd9b47e), 0, -0.08, 0, 0.03); const m = paint(0x46718a, { roughness: 0.6 }), m2 = paint(0x5d8aa3, { roughness: 0.55 });
  box(p, 5.8, 0.55, 3.0, m, 0, 0.32, 0, 0.26); N(9, i => { const c = mesh(p, new THREE.CapsuleGeometry(0.3, 2.3, 12, 24), m2, -2.45 + i * 0.6, 0.6, 0); c.rotation.x = H; });
  for (const y of [0.14, 0.52]) tube(p, [[-2.9, y, 1.5], [0, y, 1.52], [2.9, y, 1.5]], 0.035, paint(0x35566a)); const pl = grp(p, -2.15, 1.02, 0); const q = ball(pl, 0, 0, 0, 0.6, 0.22, 1.05, matte(0xf6f2e8)); q.userData.k = 1;
  cyl(p, 0.2, 0.2, 0.12, paint(0xf1ede4), 1.9, 0.3, 1.53).rotation.x = H; cyl(p, 0.11, 0.11, 0.1, paint(0xd9732e), 1.9, 0.3, 1.62).rotation.x = H;
  const e = grp(p, 3.4, 0, 1.7); box(e, 0.8, 0.6, 0.7, paint(0x2c3338), 0, 0.3, 0, 0.14); N(5, i => line(e, [-0.25, 0.15 + i * 0.08, 0.36], [0.25, 0.15 + i * 0.08, 0.36], matte(0x6d757f), 0.014)); tube(p, [[3.0, 0.3, 1.8], [2.4, 0.2, 2.1], [1.9, 0.3, 1.9], [1.9, 0.3, 1.68]], 0.1, matte(0x2c2b29), { n: 50 });
  return { bed: [1.0, 0.9, 0.6], valve: [1.9, 0.3, 1.7], pump: [3.4, 0.65, 1.7], tube: [0.55, 0.9, 1.0] }; };
// ── 뽁뽁이로 감싼 찻잔과 펼친 뽁뽁이
const bubblewrap = p => { box(p, 8, 0.16, 4.6, matte(0xc99a63), 0, -0.08, 0, 0.03);
  const film = tr(0xdcf0f8, 0.38), dome = () => tr(0xe8f7fd, 0.55, { roughness: 0.02 });
  const sheet = M.quiet(box(p, 3.9, 0.04, 2.9, film, 1.2, 0.03, 0.2, 0.01)); sheet.renderOrder = 1;
  for (let i = 0; i < 12; i++) for (let k = 0; k < 9; k++) { const x = -0.6 + i * 0.32 + (k % 2 ? 0.16 : 0), z = -1.05 + k * 0.3; od(ball(p, x, 0.055, z, 0.135, 0.085, 0.135, dome()), 2); od(hoop(p, x, 0.058, z, 0.132, 0.008, tr(0x6fa9c2, 0.85)), 3); od(ball(p, x - 0.045, 0.13, z + 0.03, 0.03, 0.014, 0.022, flat(0xffffff)), 4); }
  const g = grp(p, -2.3, 0, 0.2); lathe(g, [[0, 0.04], [0.6, 0.04], [0.7, 0.14], [0.76, 1.5], [0.68, 1.5], [0.63, 0.2], [0, 0.16]], paint(0x2f6b4a)); torus(g, 0.34, 0.09, paint(0x2f6b4a), -0.88, 0.8, 0);
  od(lathe(g, [[0.9, 0.05], [0.93, 1.25]], tr(0xdcf0f8, 0.25, { side: THREE.DoubleSide })), 5);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 22; i++) { const a = i * 2 * PI / 22 + (r % 2) * 0.14, y = 0.2 + r * 0.31; const b = ball(g, 0.92 * sin(a), y, 0.92 * cos(a), 0.12, 0.12, 0.07, dome()); b.rotation.y = a; od(b, 6); const h = torus(g, 0.116, 0.007, tr(0x6fa9c2, 0.8), 0.95 * sin(a), y, 0.95 * cos(a)); h.rotation.y = a; od(h, 7); }
  return { bubble: [1.32, 0.12, 0.15], sheet: [2.9, 0.1, 1.2], wrap: [-1.45, 1.0, 0.75] }; };
// ── 스프레이 통(단면): 위에 압축된 기체, 아래 액체, 빨대 관
const spray = p => { const R = 1.05, h = 3.9, half = (r0, y0, y1, mat, a0 = H, aL = PI) => mesh(p, new THREE.CylinderGeometry(r0, r0, y1 - y0, 72, 1, true, a0, aL), mat, 0, (y0 + y1) / 2, 0);
  half(R, 0.12, h, paint(0x2f6b4a, { side: THREE.DoubleSide, roughness: 0.3 })); half(R - 0.06, 0.14, h - 0.02, metal(0xc4ccd4, { side: THREE.DoubleSide, roughness: 0.45 }));
  for (const s of [-1, 1]) box(p, 0.07, h - 0.1, 0.03, metal(0x9aa5af), s * (R - 0.02), (h + 0.1) / 2, 0.0, 0.008); box(p, 2 * R, 0.09, 0.04, metal(0x9aa5af), 0, 0.14, 0, 0.01);
  for (const y of [0.12, h]) torus(p, R, 0.06, metal(0xaeb8c2), 0, y, 0).rotation.x = H;
  lathe(p, [[R, h], [R * 0.82, h + 0.24], [0.42, h + 0.36], [0.3, h + 0.38], [0.3, h + 0.5], [0.001, h + 0.52]], metal(0xc4ccd4));
  od(box(p, 2 * R - 0.14, 1.75, 0.04, tr(0x5cae8e, 0.55), 0, 1.04, -0.06, 0.005), 2); od(cyl(p, R - 0.07, R - 0.07, 0.02, tr(0x9fd8c0, 0.7), 0, 1.92, 0, 72), 3);
  od(line(p, [0, h + 0.3, 0.05], [0, 0.3, 0.05], tr(0xf6f4ee, 0.85), 0.07), 4); od(line(p, [0, 0.3, 0.05], [0.35, 0.2, 0.05], tr(0xf6f4ee, 0.85), 0.07), 4);
  cyl(p, 0.11, 0.11, 0.35, metal(), 0, h + 0.62, 0); box(p, 0.6, 0.46, 0.55, paint(0xf1ede4), 0, h + 0.98, 0, 0.13); cyl(p, 0.09, 0.09, 0.1, matte(0x2c2b29), 0.33, h + 0.98, 0).rotation.z = H;
  for (let i = 0; i < 260; i++) { const f = seed(i + 1), a = seed(i + 500) * 6.3, rr = f * 0.55 * Math.sqrt(seed(i + 90)); const s = 0.012 + 0.03 * seed(i + 7) * (1 - f * 0.4); od(ball(p, 0.45 + f * 2.2, h + 0.98 + rr * cos(a) - 0.1 * f * f, rr * sin(a), s, s, s, tr(0x8fd0ee, 0.9)), 5); }
  return { gas: [-0.45, 3.0, 0], liquid: [-0.5, 1.0, 0], straw: [0.02, 2.4, 0.1], button: [0, h + 1.22, 0], mist: [2.2, h + 1.3, 0], can: [-R, 2.2, 0] }; };
// ── 잠수부와 커지는 방울
const diver = p => { const w = 5.6, h = 6.4, d = 2.4; od(box(p, w, h, d, tr(0x4aa6d6, 0.34), 0, h / 2, 0, 0.05), 6); const t = od(mesh(p, new THREE.PlaneGeometry(w, d), tr(0xbfe6f5, 0.9), 0, h, 0), 7); t.rotation.x = -H; box(p, w, 0.34, d, matte(0xe6cb97), 0, 0.17, 0, 0.05); N(5, i => N(3, k => tube(p, [[1.6 + i * 0.22, 0.3, -0.4 + k * 0.2], [1.7 + i * 0.22, 0.8, -0.4 + k * 0.2], [1.55 + i * 0.22, 1.2 + 0.3 * seed(i + k), -0.4 + k * 0.2]], 0.05, matte(0x4c8a55)))); for (const [x, y, c, s] of [[1.6, 3.5, 0xe6a63c, 1], [2.0, 4.3, 0xe4572e, -1]]) { ball(p, x, y, 0.3, 0.32, 0.18, 0.08, paint(c)); const f = mesh(p, new THREE.ConeGeometry(0.17, 0.26, 3), paint(c), x + 0.38 * s, y, 0.3); f.rotation.z = s * H; }
  const g = grp(p, -0.4, 1.35, 0.2); g.rotation.z = 0.5; const k = matte(0x2c3338); tube(g, [[-0.9, 0, 0], [-0.3, 0.02, 0], [0.35, 0.05, 0]], 0.27, k); ball(g, 0.72, 0.18, 0, 0.27, 0.27, 0.26, matte(0xf3cda6)); ball(g, 0.68, 0.24, -0.02, 0.29, 0.27, 0.28, k); ball(g, 0.92, 0.2, 0.12, 0.12, 0.15, 0.16, tr(0x8fd0ea, 0.95)); cyl(g, 0.17, 0.17, 0.95, paint(0xe6a63c), -0.2, 0.4, 0).rotation.z = H; tube(g, [[0.3, 0.42, 0.05], [0.66, 0.45, 0.25], [0.98, 0.08, 0.2]], 0.04, k); for (const z of [-0.14, 0.16]) { tube(g, [[-0.85, 0, z], [-1.4, -0.12 + z, z], [-1.95, 0.05 + z, z]], 0.13, k); const f = box(g, 0.72, 0.06, 0.32, paint(0xd9732e), -2.25, 0.08 + z, z, 0.03); f.rotation.z = -0.1; } tube(g, [[0.3, -0.08, 0.24], [0.62, -0.42, 0.4], [1.05, -0.3, 0.4]], 0.09, k); ball(g, 1.1, -0.28, 0.4, 0.1, 0.1, 0.1, matte(0xf3cda6));
  const at = {}; N(6, i => { const s = 0.09 + 0.032 * i, y = 2.55 + i * 0.68 + 0.02 * i, x = -0.05 + 0.16 * sin(i * 1.6); od(ball(p, x, y, 0.75, s, s * 0.92, s, tr(0xf2fbff, 0.88)), 8); od(ball(p, x - s * 0.35, y + s * 0.4, 0.75 + s * 0.8, s * 0.2, s * 0.24, s * 0.1, flat(0xffffff)), 9); at['b' + i] = [x, y, 0.75]; }); return { low: at.b0, high: at.b5, diver: [-1.2, 1.25, 0.6] }; };

// ── 주사기 끝을 막고 누르기: 전·후 같은 배율
const press = v => p => { const s = syringe(p, 0, 0, 0, { v, L: 3.4, r: 0.75, marks: true }); const y = s.handle;
  hand(p, [0.5, y + 0.36, 0], [0, PI, -0.06], { curl: 0.35, arm: 1.6 });
  return { piston: [0.72, s.top, 0], gas: [0, 0.62 + (s.top - 0.62) / 2, 0.75], level: [-0.75, s.top, 0], stopper: [0.9, 0.2, 0.6], hand: [1.5, y + 0.9, 0], L: [-0.75, 0.64, 0], R: [0.75, 0.64, 0] }; };
const pressView = { elev: 0.1, turn: 0, view: [6.6, 10.6], look: [1.1, 4.2, 0], px: 170 };
// ── 물중탕 속 주사기. 0 ℃에서 40 mL, 온도에 비례해 늘어난다(1 mL = 0.072)
const U = 0.072, bath = t => p => { const ml = 40 * (273 + t) / 273, base = 0.55, L = 70 * U;
  beaker(p, 0, 0, 0, { r: 1.75, h: 4.5, marks: false, spout: false }); pool(p, 1.69, 0.08, 4.0, t >= 40 ? { color: 0xe9b27c, top: 0xf6d9b6, opacity: 0.34 } : t ? { opacity: 0.34 } : { color: 0xa9dcee, top: 0xd9f2fa, opacity: 0.38 });
  syringe(p, 0, base, 0, { v: ml * U / L, L, r: 0.66, block: false, marks: false }); cyl(p, 0.2, 0.24, 0.3, matte(0x3a3732), 0, base - 0.4, 0);
  const marks = {}; for (let v = 0; v <= 60; v += 2) { const big = v % 10 === 0, yy = base + v * U; od(tube(p, N(8, k => { const u = 0.02 + (big ? 0.6 : 0.32) * k / 7; return [sin(u) * 0.672, yy, cos(u) * 0.672]; }), big ? 0.016 : 0.01, matte(0x1f3340)), 9); if (big) marks['n' + v] = [sin(0.82) * 0.66, yy, cos(0.82) * 0.66]; }
  K.thermo(p, -1.2, 0.5, 0.2, 0.18 + t / 90, 5.2);
  if (t === 0) N(14, i => { const a = i * 0.93 + 0.2, r = 1.3; if (!(abs(cos(a)) < 0.45 && sin(a) > 0) && !(cos(a) < -0.6)) ice(p, r * cos(a), 3.75 + 0.25 * (i % 2), r * sin(a), 0.42, { rot: [0.2 * i, i * 0.7, 0.1] }); });
  if (t >= 40) { steam(p, 1.3, 4.5, -0.2, t === 60 ? 12 : 6, t === 60 ? 0.8 : 0.5, 0xaeb9b3); if (t === 60) steam(p, -0.3, 4.6, -0.9, 10, 0.7, 0xaeb9b3); }
  return { ...marks, piston: [0.66, base + ml * U, 0], gas: [0, base + ml * U / 2, 0.66], water: [1.75, 2.0, 0], thermo: [-1.2, 4.4, 0.3] }; };
const bathView = { elev: 0.08, turn: 0, view: [6.6, 10.4], look: [1.2, 4.7, 0], px: 180 };
// ── 물방울이 든 스포이트를 물에. 방울 높이 y
const drop = (kind, y) => p => { beaker(p, 0, 0, 0, { r: 1.5, h: 2.6, marks: false, spout: false }); pool(p, 1.44, 0.08, 2.1, kind === 'hot' ? { color: 0xe9b27c, top: 0xf6d9b6, opacity: 0.42 } : kind === 'ice' ? { color: 0xa9dcee, top: 0xd9f2fa, opacity: 0.45 } : { opacity: 0.4 });
  const rub = paint(0xc9593f, { roughness: 0.55 }); lathe(p, [[0, 0.14], [0.36, 0.2], [0.52, 0.55], [0.5, 1.05], [0.34, 1.38], [0.2, 1.5], [0.2, 1.75], [0, 1.75]], rub); torus(p, 0.21, 0.035, rub, 0, 1.74, 0).rotation.x = H;
  vessel(p, [[0.17, 1.55], [0.17, 4.9], [0.08, 5.5], [0.07, 5.95]], { o: 0.3, lip: 0.018, t: 0.022 });
  od(cyl(p, 0.14, 0.14, 0.42, flat(0x1f6fc0), 0, y, 0), 8); od(ball(p, 0, y + 0.21, 0, 0.14, 0.05, 0.14, flat(0x2f86d6)), 9); od(ball(p, 0, y - 0.21, 0, 0.14, 0.05, 0.14, flat(0x1a5a9c)), 9);
  if (kind === 'hot') { steam(p, 1.0, 2.5, 0, 10, 0.7, 0xaeb9b3); steam(p, -1.0, 2.5, -0.3, 8, 0.6, 0xaeb9b3); }
  if (kind === 'ice') N(10, i => { const a = i * 0.7 + 0.25; if (sin(a) < 0.7 || abs(cos(a)) > 0.5) ice(p, 1.05 * cos(a), 1.95 + 0.2 * (i % 2), 1.05 * sin(a), 0.38, { rot: [0.3 * i, i, 0.2] }); });
  return { drop: [0.16, y, 0], bulb: [-0.52, 0.8, 0], tip: [0.07, 5.95, 0], water: [1.5, 1.4, 0], air: [0, 2.8, 0.18] }; };
const dropView = { elev: 0.1, turn: 0, view: [4.4, 7.4], look: [0, 3.1, 0], px: 200 };
// ── 피펫 끝에 남은 용액 빼기: 위를 손가락으로 막고 볼록한 곳을 손으로 쥔다
const pipette = p => {
  const prof = [[0.045, 2.2], [0.085, 2.5], [0.09, 4.1], [0.13, 4.35], [0.5, 4.75], [0.52, 5.7], [0.14, 6.15], [0.09, 6.4], [0.09, 8.4]];
  vessel(p, prof, { o: 0.26, lip: 0.02, t: 0.022 }); od(cyl(p, 0.05, 0.03, 0.34, tr(0x2f8f68, 0.95), 0, 2.38, 0), 7); od(ball(p, 0, 2.08, 0, 0.075, 0.1, 0.075, tr(0x2f8f68, 0.95)), 7); od(hoop(p, 0, 7.2, 0, 0.096, 0.016, matte(0xc9302a)), 8);
  flask(p, 0, -1.6 + 1.6, 0, {}).scale.set(0.62, 0.62, 0.62); od(cyl(p, 0.72, 0.72, 0.3, tr(0x2f8f68, 0.6), 0, 0.22, 0), 2);
  K.wrapHand(p, 5.2, 0.52, 1, { t: 0.17, gap: 0.31 });
  tipHand(p, [0, 8.56, 0], [0, 0, -0.75], { curl: 0.5, arm: 1.1 });
  return { drop: [0, 2.08, 0.08], top: [0.1, 8.42, 0], bulb: [-0.52, 5.2, 0], tip: [0.05, 2.2, 0], mark: [0.1, 7.2, 0] }; };
// ── 차가운 빈 병 위의 동전, 두 손으로 감싸기
const coinBottle = p => { const prof = [[0, 0.08], [0.85, 0.04], [0.95, 0.2], [0.95, 2.7], [0.82, 3.05], [0.34, 3.7], [0.28, 3.95], [0.28, 4.75]];
  od(lathe(p, prof, tr(0x3f9a68, 0.5, { side: THREE.DoubleSide })), 5); for (const k of [-1, 1]) od(tube(p, prof.filter(q => q[0] > 0.02).map(q => [k * q[0], q[1], 0]), 0.026, tr(0x2a7a4c, 0.85), { curve: 'catmullrom', n: 90 }), 6); od(hoop(p, 0, 4.75, 0, 0.29, 0.06, tr(0x2a7a4c, 0.9)), 7); od(hoop(p, 0, 0.1, 0, 0.86, 0.03, tr(0x2a7a4c, 0.8)), 2);
  const c = grp(p, 0.015, 4.87, 0); c.rotation.z = 0.12; cyl(c, 0.44, 0.44, 0.08, metal(0xc9ced4, { roughness: 0.35 }), 0, 0, 0); torus(c, 0.38, 0.016, metal(0x9aa1a8), 0, 0.045, 0).rotation.x = H;
  K.wrapHand(p, 1.55, 0.95, 1, { t: 0.2, gap: 0.39, sweep: 1.5, sleeve: 0x2f6b4a }); K.wrapHand(p, 1.55, 0.95, -1, { t: 0.2, gap: 0.39, sweep: 1.5, sleeve: 0x2f6b4a });
  return { coin: [0.42, 4.9, 0], bottle: [0, 3.1, 0.82], air: [0, 2.3, 0.95], hand: [1.3, 1.6, 0.5] }; };
// ── 플라스크에 씌운 풍선
const fb = (t, f) => one(p => { const b = beaker(p, 0, 0, 0, { r: 2.0, h: 1.75, marks: false, spout: false }); pool(b, 1.94, 0.08, 1.3, t === 'warm' ? { color: 0xe9b27c, top: 0xf6d9b6, opacity: 0.5 } : {}); if (t === 'ice') N(7, i => ice(b, 1.58 * cos(i * 0.9 + 0.35), 1.28, 1.58 * sin(i * 0.9 + 0.35), 0.56, { rot: [0.1 * i, i * 0.7, 0.1] })); else { steam(p, 1.55, 1.5, 0.6, 7, 0.5, 0xbfc9c4); steam(p, -1.55, 1.5, 0.6, 7, 0.5, 0xbfc9c4); }
  flask(p, 0, 0.1, 0); balloon(p, 0, 3.05, 0, { f }); return { bal: [0.5 + 0.7 * f, 3.6 + f * 1.2, 0], flask: [-0.75, 1.5, 0], bath: [1.95, 0.7, 0] }; }, { elev: 0.2, turn: 0, view: [6, 8.4], look: [0, 3, 0] });
// ── 탁구공
const pong = dent => p => { const geo = new THREE.SphereGeometry(1, 120, 80), a = geo.attributes.position, v = new THREE.Vector3(), d = new THREE.Vector3(-0.25, 0.35, 0.9).normalize(); if (dent) for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = v.dot(d); if (k > 0.55) { const q = (k - 0.55) / 0.45, side = v.clone().addScaledVector(d, -k); v.addScaledVector(d, -0.62 * q * q * (3 - 2 * q)); } a.setXYZ(i, v.x, v.y, v.z); } geo.computeVertexNormals(); mesh(p, geo, paint(0xf39a3c, { roughness: 0.5 }), 0, 1, 0); return { ball: [0.9, 1.3, 0], spot: [-0.22, 1.3, 0.78] }; };
const pongCrack = p => { const at = pong(true)(p), d = new THREE.Vector3(-0.25, 0.35, 0.9).normalize(), u = new THREE.Vector3(1, 0, 0).addScaledVector(d, -d.x).normalize(), w = new THREE.Vector3().crossVectors(d, u); const on = ([t, f]) => { const v = d.clone().multiplyScalar(Math.cos(t)).addScaledVector(u, Math.sin(t) * Math.cos(f)).addScaledVector(w, Math.sin(t) * Math.sin(f)), k = v.dot(d); if (k > 0.55) { const q = (k - 0.55) / 0.45; v.addScaledVector(d, -0.62 * q * q * (3 - 2 * q)); } v.addScaledVector(d, 0.022); v.y += 1; return v.toArray(); }; const seg = list => { const pts = []; for (let i = 0; i < list.length - 1; i++) for (let j = 0; j < 8; j++) pts.push(on([list[i][0] + (list[i + 1][0] - list[i][0]) * j / 8, list[i][1] + (list[i + 1][1] - list[i][1]) * j / 8])); pts.push(on(list[list.length - 1])); tube(p, pts, 0.02, matte(0x35190a)); }; seg([[1.45, -0.55], [1.18, -0.28], [1.02, -0.62], [0.8, -0.3], [0.62, -0.58], [0.4, -0.25], [0.18, -0.7]]); seg([[1.02, -0.62], [0.96, -1.0], [1.1, -1.22]]); seg([[0.62, -0.58], [0.66, -0.05]]); return at; };
const pongView = { view: [3, 3], look: [0, 1, 0], elev: 0.3, turn: 0, px: 240 };
const pongHot = p => { beaker(p, 0, 0, 0, { r: 1.7, h: 2.2, marks: false, spout: false }); pool(p, 1.64, 0.08, 1.6, { color: 0xe9b27c, top: 0xf6d9b6, opacity: 0.45 }); ball(p, 0.1, 1.55, 0.2, 0.72, 0.72, 0.72, paint(0xf39a3c, { roughness: 0.5 })); steam(p, -0.9, 2.2, 0, 12, 0.8, 0xaeb9b3); steam(p, 0.9, 2.2, -0.3, 10, 0.7, 0xaeb9b3); return { ball: [0.8, 1.6, 0.2], water: [1.7, 0.8, 0] }; };
// ── 여름과 겨울의 자전거 바퀴(겨울은 바닥이 눌림, 과장)
const season = winter => p => { gradSky(p, winter ? '#aebfd2' : '#6fb0e6', winter ? '#e6edf4' : '#e3f3fb');
  land(p, { w: 12, d: 6, n: 140, base: -1, h: (x, z) => 0, color: (x, z) => winter ? new THREE.Color(abs(z) < 0.9 ? 0xc9d0d9 : 0xf4f8fd) : new THREE.Color(abs(z) < 0.9 ? 0xb4ada2 : 0x86b356) });
  const R = 1.9, c = wheelSet(p, 0, 0, 0, R, { t: 0.27, flatY: 0.015 });
  if (winter) { for (const [x, s, k] of [[-3.3, 1.2, 1], [3.4, 1.0, 1]]) { tree(p, x, 0, -2.2, s * 1.4, k); for (let i = 0; i < 3; i++) mesh(p, new THREE.ConeGeometry(0.3 * s * (1 - i * 0.15), 0.18 * s, 14), matte(0xf6faff), x, (0.92 + i * 0.38) * s * 1.4, -2.2); }
    const sm = grp(p, 2.55, 0, -0.9); ball(sm, 0, 0.48, 0, 0.5, 0.5, 0.5, matte(0xfbfdff)); ball(sm, 0, 1.18, 0, 0.34, 0.34, 0.34, matte(0xfbfdff)); for (const s of [-1, 1]) ball(sm, s * 0.12, 1.26, 0.31, 0.04, 0.04, 0.03, matte(0x2c2622)); mesh(sm, new THREE.ConeGeometry(0.06, 0.26, 12), matte(0xef7d2d), 0, 1.16, 0.4).rotation.x = H; torus(sm, 0.28, 0.07, matte(0xc9362c), 0, 0.9, 0).rotation.x = H;
    for (let i = 0; i < 130; i++) M.quiet(ball(p, (seed(i) - 0.5) * 8, 0.1 + seed(i + 200) * 4.8, -1 + seed(i + 400) * 2.4, 0.025, 0.025, 0.025, flat(0xffffff))); }
  else { for (const [x, s, k] of [[-3.3, 1.3, 0], [3.5, 1.1, 0]]) tree(p, x, 0, -2.2, s * 1.4, k); M.quiet(ball(p, 2.5, 3.9, -2.5, 0.55, 0.55, 0.2, flat(0xffc93c))); cloud(p, 2.5, 3.9, -2.7, 2.6, 0.7, 0xffe59a); N(8, i => { const a = i * PI / 4; line(p, [2.5 + 0.75 * cos(a), 3.9 + 0.75 * sin(a), -2.5], [2.5 + 1.05 * cos(a), 3.9 + 1.05 * sin(a), -2.5], flat(0xffc93c), 0.045); }); N(30, i => ball(p, (seed(i) - 0.5) * 8, 0.04, 1.4 + seed(i + 3) * 1.1, 0.06, 0.05, 0.06, matte([0xf4f1ea, 0xf0bc3c, 0xe2736a][i % 3]))); }
  return { tire: [R + 0.2, c, 0], bottom: [0, 0.05, 0.3], valve: [0, c - R + 0.5, 0.05], hub: [0, c, 0.25] }; };
const seasonView = { elev: 0.07, turn: 0, view: [7, 5.4], look: [0, 2.2, 0], px: 200, bleed: true, ground: 0 };
// ── 냉장고 속 찌그러진 페트병(뚜껑 닫힘)
const emptyPet = (p, x, y, z, dent) => { const g = grp(p, x, y, z); const r = 0.62, prof = [[0, 0.1], [0.4, 0.03], [0.56, 0.05], [r, 0.22], [r, 0.85], [0.57, 0.95], [r, 1.05], [r, 1.85], [0.55, 2.12], [0.34, 2.4], [0.2, 2.56], [0.2, 2.72]];
  const pts = []; for (let i = 0; i < prof.length - 1; i++) for (let k = 0; k < 8; k++) pts.push(new THREE.Vector2(prof[i][0] + (prof[i + 1][0] - prof[i][0]) * k / 8, prof[i][1] + (prof[i + 1][1] - prof[i][1]) * k / 8)); pts.push(new THREE.Vector2(...prof.at(-1)));
  const sq = (a, yy) => { if (!dent) return 1; const bump = (a0, y0, sa, sy, d) => { let q = a - a0; q = Math.atan2(sin(q), cos(q)); return d * Math.exp(-((q / sa) ** 2) - (((yy - y0) / sy) ** 2)); }; return 1 - bump(0.15, 1.45, 0.75, 0.45, 0.62) - bump(2.6, 1.3, 0.8, 0.5, 0.5) - bump(-1.7, 0.6, 0.6, 0.35, 0.4); };
  const geo = new THREE.LatheGeometry(pts, 96), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Z = a.getZ(i), yy = a.getY(i), k = sq(Math.atan2(X, Z), yy); a.setXYZ(i, X * k, yy, Z * k); } geo.computeVertexNormals();
  od(mesh(g, geo, new THREE.MeshPhysicalMaterial({ color: 0xa8d8e8, roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide })), 5);
  for (const u of [-H, H, -0.5, 0.55]) od(tube(g, pts.filter(v => v.x > 0.1).map(v => { const k = sq(u, v.y); return [v.x * k * sin(u), v.y, v.x * k * cos(u)]; }), 0.016, tr(0x5f9fb8, 0.85), { n: 120 }), 6);
  for (const q of [0.3, 0.9, 1.45, 1.85]) od(tube(g, N(73, i => { const u = i * PI / 36, rr = (q > 0.86 && q < 1.0 ? 0.59 : r) * sq(u, q); return [rr * sin(u), q, rr * cos(u)]; }), 0.016, tr(0x5f9fb8, 0.75), { n: 160 }), 6);
  cyl(g, 0.25, 0.25, 0.22, paint(0x2f6b4a), 0, 2.82, 0); N(20, i => box(g, 0.022, 0.18, 0.022, paint(0x22543d), 0.25 * cos(i * PI / 10), 2.82, 0.25 * sin(i * PI / 10), 0.005)); return g; };
const fridge = dent => p => { const wall = matte(0xf4f7f9), side = matte(0xe2e9ee); box(p, 5.6, 5.2, 0.16, wall, 0, 2.6, -1.4, 0.03); box(p, 0.22, 5.2, 2.8, side, -2.8, 2.6, 0, 0.06); box(p, 0.22, 5.2, 2.8, side, 2.8, 2.6, 0, 0.06); box(p, 5.8, 0.22, 2.8, side, 0, 5.2, 0, 0.06); box(p, 5.8, 0.3, 2.8, side, 0, -0.15, 0, 0.06);
  od(box(p, 5.35, 0.07, 2.5, tr(0xbfe0ee, 0.6), 0, 4.0, -0.05, 0.02), 2); box(p, 5.35, 0.09, 0.07, metal(), 0, 4.0, 1.2, 0.02);
  box(p, 1.1, 0.2, 0.3, matte(0xfffbe8), 0, 4.95, -1.2, 0.07); cloud(p, 0, 4.85, -1.1, 1.4, 0.55, 0xfff6c8);
  emptyPet(p, 0, 0.02, 0.1, dent);
  for (const [x, c] of [[-1.85, 0xd9732e], [-1.2, 0x2f8a5b]]) { cyl(p, 0.3, 0.3, 0.9, paint(c), x, 0.46, -0.5); cyl(p, 0.3, 0.3, 0.06, metal(), x, 0.94, -0.5); }
  box(p, 1.3, 0.55, 1.0, tr(0xf6f4ee, 0.9), 1.7, 0.29, -0.3, 0.1); box(p, 1.38, 0.1, 1.06, paint(0x46718a), 1.7, 0.62, -0.3, 0.04);
  for (const [x, y, z] of [[-1.6, 4.35, -0.3], [-0.9, 4.35, 0.1]]) ball(p, x, y, z, 0.3, 0.3, 0.3, paint(0xd2483a)); box(p, 1.0, 0.5, 0.8, paint(0xf0bc3c), 1.4, 4.3, -0.2, 0.08);
  N(14, i => cloud(p, -2.2 + seed(i) * 4.4, 0.4 + seed(i + 20) * 3, -1.0 + seed(i + 5) * 0.3, 0.6 + seed(i + 2), 0.16, 0xd5ecfa));
  return { dent: [0.1, 1.45, 0.5], cap: [0.25, 2.85, 0.1], bottle: [-0.62, 1.2, 0.1], inside: [0, 0.8, 0.72] }; };
const fridgeView = { elev: 0.14, turn: 0, view: [6.6, 6], look: [0, 2.6, 0], px: 180 };
// ── 열기구 속(앞쪽을 자른 단면)과 버너
const burner = p => { const g = grp(p, 0, 0, 0); const pts = new THREE.SplineCurve([[0.95, 2.6], [1.5, 3.2], [2.35, 4.2], [2.75, 5.3], [2.55, 6.4], [1.85, 7.2], [0.9, 7.65], [0.001, 7.75]].map(q => new THREE.Vector2(...q))).getPoints(60);
  const cols = [0xd2483a, 0xf0bc3c, 0xf6f0e0, 0x2f7a56]; for (let i = 0; i < 8; i++) { mesh(g, new THREE.LatheGeometry(pts, 8, H + i * PI / 8, PI / 8 + 0.002), matte(cols[i % 4], { side: THREE.DoubleSide, roughness: 0.65 })); }
  for (const s of [-1, 1]) tube(g, pts.map(v => [s * v.x, v.y, 0]), 0.045, matte(0x7a5a40));
  tube(g, N(40, i => { const a = H + PI * i / 39; return [0.95 * sin(a), 2.6, 0.95 * cos(a)]; }), 0.06, matte(0x2c3338));
  cloud(g, 0, 3.6, -0.3, 2.4, 0.4, 0xffb45a); cloud(g, 0, 5.0, -0.5, 3.6, 0.25, 0xffc978);
  for (const s of [-1, 1]) cyl(g, 0.2, 0.22, 0.34, metal(0xa9b4c0), s * 0.26, 1.85, 0.0); for (const s of [-1, 1]) flame(g, s * 0.22, 2.02, 0, 1.15); flame(g, 0, 2.05, 0.1, 1.5);
  torus(g, 0.72, 0.045, metal(), 0, 1.75, 0).rotation.x = H; box(g, 1.3, 0.07, 0.12, metal(), 0, 1.7, 0, 0.02);
  box(g, 2.0, 1.0, 1.6, matte(0xa9743f, { roughness: 0.9 }), 0, -0.05, 0, 0.14); torus(g, 0.95, 0.07, matte(0x7a4f28), 0, 0.47, 0).rotation.x = H; g.children.at(-1).scale.set(1.12, 0.9, 1); for (let i = 0; i < 7; i++) line(g, [-0.95, -0.45 + i * 0.13, 0.81], [0.95, -0.45 + i * 0.13, 0.81], matte(0x7a4f28), 0.018); for (let i = 0; i < 12; i++) line(g, [-0.9 + i * 0.163, -0.45, 0.815], [-0.9 + i * 0.163, 0.4, 0.815], matte(0x8a5c30), 0.014);
  for (const a of [-1, 1]) for (const b of [-1, 1]) line(g, [a * 0.85, 0.45, b * 0.65], [a * 0.68, 2.62, b * 0.25], matte(0x6a5238), 0.028);
  for (const s of [-1, 1]) { cyl(g, 0.2, 0.2, 0.7, metal(0xc4ccd4), s * 0.6, 0.72, 0.2); tube(g, [[s * 0.6, 1.1, 0.2], [s * 0.55, 1.5, 0.15], [s * 0.3, 1.68, 0]], 0.03, matte(0x2c2b29)); }
  return { air: [0, 5.3, 0], left: [-2.6, 5.3, 0], right: [2.6, 5.3, 0], top: [0, 7.5, 0], mouth: [0.95, 2.6, 0], fire: [0, 2.7, 0.2], basket: [0.9, 0.1, 0.8] }; };
// ── 겹쳐서 끼인 그릇: 아래는 더운물, 위에는 얼음물
const bowls = p => { const st = metal(0xc4ccd4, { roughness: 0.28, side: THREE.DoubleSide });   od(lathe(p, [[0, 0.04], [2.7, 0.04], [2.85, 0.2], [2.95, 1.25]], tr(0xbfe0ee, 0.25, { side: THREE.DoubleSide })), 6); od(hoop(p, 0, 1.25, 0, 2.95, 0.04, tr(0x7fb0c5, 0.9)), 7); od(cyl(p, 2.82, 2.7, 0.8, tr(0xe9b27c, 0.42), 0, 0.46, 0), 5);
  const bowl = (y, s) => { const g = grp(p, 0, y, 0); g.scale.setScalar(s); lathe(g, [[0, 0.08], [0.8, 0.02], [1.35, 0.3], [1.75, 0.95], [1.9, 1.75], [2.02, 1.8], [1.98, 1.86], [1.82, 1.8], [1.66, 1.02], [1.28, 0.42], [0.75, 0.16], [0, 0.18]], st); return g; };
  bowl(0.1, 1); bowl(0.62, 0.95);
  od(lathe(p, [[0, 0.82], [0.7, 0.82], [1.2, 1.07], [1.55, 1.65], [1.62, 2.0], [0, 2.0]], tr(0x8fd0ea, 0.65)), 3); N(9, i => ice(p, 0.95 * cos(i * 0.85) * (i % 3 ? 1 : 0.45), 2.0, 0.95 * sin(i * 0.85) * (i % 3 ? 1 : 0.45), 0.55, { rot: [i * 0.4, i, 0.2] }));
  steam(p, -2.5, 1.2, 0, 9, 0.7, 0xaeb9b3); steam(p, 2.5, 1.2, -0.3, 9, 0.7, 0xaeb9b3);
  return { inner: [0, 2.3, 0], outer: [-1.95, 1.0, 0.5], hot: [2.7, 0.6, 0.8], cold: [0.6, 2.1, 0.6], gap: [1.75, 1.4, 0.4], rim: [1.9, 2.4, 0] }; };
// ── 오줌싸개 인형에 더운물 붓기
const doll = p => { const clay = paint(0xd9935a, { roughness: 0.4 }), dk = matte(0x5a3a24);
  lathe(p, [[0, 0.05], [2.0, 0.05], [2.35, 0.55], [2.45, 0.62], [2.3, 0.62], [1.95, 0.18], [0, 0.18]], paint(0xf1ede4)); 
  const g = grp(p, -0.7, 0.18, 0); for (const s of [-1, 1]) { mesh(g, new THREE.CapsuleGeometry(0.26, 0.55, 10, 20), clay, 0, 0.45, s * 0.3); ball(g, 0.14, 0.1, s * 0.3, 0.38, 0.14, 0.26, clay); }
  lathe(g, [[0, 0.75], [0.55, 0.82], [0.68, 1.15], [0.6, 1.8], [0.38, 2.15], [0, 2.2]], clay); ball(g, 0, 2.68, 0, 0.66, 0.62, 0.62, clay); ball(g, -0.05, 3.32, 0, 0.2, 0.17, 0.2, dk); mesh(g, new THREE.SphereGeometry(0.675, 40, 20, 0, 2 * PI, 0, PI * 0.33), dk, -0.02, 2.69, 0).rotation.z = 0.2;
  for (const s of [-1, 1]) { tube(g, [[0.05, 2.0, s * 0.5], [0.25, 1.6, s * 0.72], [0.55, 1.28, s * 0.42]], 0.16, clay); ball(g, 0.58, 1.26, s * 0.4, 0.17, 0.17, 0.17, clay); ball(g, 0.6, 2.72, s * 0.22, 0.05, 0.07, 0.05, dk); ball(g, 0.55, 2.52, s * 0.38, 0.05, 0.08, 0.1, matte(0xc4663c)); } tube(g, [[0.62, 2.44, -0.12], [0.66, 2.38, 0], [0.62, 2.44, 0.12]], 0.02, dk);
  torus(g, 0.62, 0.05, paint(0x46718a), 0, 1.05, 0).rotation.x = H; ball(g, 0.66, 0.92, 0, 0.09, 0.09, 0.09, dk);
  od(tube(p, [[0.02, 1.1, 0], [0.5, 1.22, 0], [1.0, 1.02, 0], [1.35, 0.62, 0], [1.5, 0.25, 0]], 0.045, tr(0x3f9ccf, 0.92), { n: 80 }), 6); N(12, i => od(ball(p, 1.45 + 0.35 * (seed(i) - 0.5), 0.24 + 0.2 * seed(i + 4), 0.35 * (seed(i + 8) - 0.5), 0.035, 0.035, 0.035, tr(0x6fc0e6, 0.95)), 6)); od(cyl(p, 1.98, 1.95, 0.04, tr(0x6fc0e6, 0.45), 0, 0.22, 0), 2);
  const k = grp(p, -2.55, 4.65, 0); k.rotation.z = -0.5; const st = metal(0xb9c2cb, { roughness: 0.3 }); lathe(k, [[0, -0.55], [0.7, -0.55], [0.82, -0.3], [0.75, 0.35], [0.45, 0.6], [0, 0.62]], st); ball(k, 0, 0.72, 0, 0.13, 0.11, 0.13, matte(0x2c2b29)); tube(k, [[-0.5, 0.45, 0], [-0.3, 1.2, 0], [0.4, 1.15, 0], [0.55, 0.42, 0]], 0.08, matte(0x2c2b29)); tube(k, [[0.65, -0.2, 0], [1.1, 0.0, 0], [1.42, 0.4, 0]], 0.11, st);
  od(tube(p, [[-1.14, 4.3, 0], [-0.9, 4.2, 0], [-0.76, 3.9, 0], [-0.72, 3.55, 0]], 0.06, tr(0x8fd0ea, 0.9)), 6); steam(p, -0.7, 3.5, 0.2, 9, 0.6, 0xaeb9b3); steam(p, -2.7, 5.4, 0, 8, 0.6, 0xaeb9b3);
  return { kettle: [-2.55, 4.6, 0.6], pour: [-0.8, 3.9, 0], head: [-0.7, 2.86, 0.6], inside: [-0.7, 1.6, 0.66], stream: [1.0, 1.02, 0] }; };
// ── 뒤집은 컵을 물속 깊이 넣기. 깊이 0·10·30 m에서 공기 부피 1·1/2·1/4
const cups = p => { const w = 9, d = 2.2, h = 7.4, surf = 6.6; od(box(p, w, surf, d, tr(0x3f9ccf, 0.32), 0, surf / 2, -0.15, 0.04), 2); const t = od(mesh(p, new THREE.PlaneGeometry(w, d), tr(0xcdeefa, 0.8), 0, surf, -0.15), 7); t.rotation.x = -H; box(p, w, 0.3, d, matte(0xe0c48e), 0, 0.15, -0.15, 0.04);
  N(9, i => tube(p, [[-4.2 + i, 0.3, -0.9], [-4.1 + i, 0.8, -0.9], [-4.25 + i, 1.1 + 0.4 * seed(i), -0.9]], 0.045, matte(0x4c8a55)));
  const at = {}, R = 0.7, HH = 1.8; [[-3.0, 0, 1, 0], [0.0, 10, 0.5, 1.9], [3.0, 30, 0.25, 4.6]].forEach(([x, depth, air, down]) => { const bot = down ? surf - down - 1.0 : surf - 0.12; K.glassCup(p, x, bot, 0.5, { r: R, h: HH, inv: true, o: 0.24 }); const wl = bot + HH * (1 - air); if (air < 1) { od(cyl(p, R * 0.95, R * 0.97, wl - bot, tr(0x1f7fc0, 0.62), x, (wl + bot) / 2, 0.5), 3); od(cyl(p, R * 0.95, R * 0.95, 0.015, tr(0xcdeefa, 0.9), x, wl, 0.5), 4); } od(hoop(p, x, wl, 0.5, R * 0.95, 0.018, flat(0xf6fdff)), 9); line(p, [x, bot + HH, 0.5], [x, h + 0.2, 0.5], metal(0x8f9aa5), 0.035); at['cup' + depth] = [x, bot + HH, 0.5]; at['line' + depth] = [x + R, wl, 0.5]; at['air' + depth] = [x, wl + HH * air / 2, 0.5]; at['mouth' + depth] = [x + R, bot, 0.5]; });
  box(p, w, 0.14, 0.3, matte(0xc7955c), 0, h + 0.25, 0.5, 0.04);
  at.surface = [-w / 2, surf, 1.0]; return at; };
// ── 촛불에 컵 덮기: 덮기 전·후
const candleCup = after => p => { lathe(p, [[0, 0.02], [2.3, 0.02], [2.5, 0.12], [2.6, 0.62], [2.66, 0.63], [2.55, 0.05]], tr(0xb9dcea, 0.4, { side: THREE.DoubleSide })); od(hoop(p, 0, 0.62, 0, 2.62, 0.035, tr(0x7fb0c5, 0.95)), 7);
  const lv = after ? 0.3 : 0.36; od(cyl(p, 2.46, 2.36, lv - 0.06, tr(0x3f9ccf, 0.5), 0, (lv + 0.06) / 2, 0, 72), 2);
  candle(p, 0, 0.06, 0, { lit: !after, h: 1.25 });
  if (after) { K.glassCup(p, 0, 0.12, 0, { r: 1.05, h: 3.2, inv: true, o: 0.17 }); od(cyl(p, 0.99, 1.02, 0.92 - 0.14, tr(0x3f9ccf, 0.55), 0, (0.92 + 0.14) / 2, 0, 72), 3); od(hoop(p, 0, 0.92, 0, 1.0, 0.018, tr(0xf6fdff, 0.95)), 8); return { cup: [1.05, 2.8, 0], inner: [1.0, 0.92, 0], outer: [2.4, lv, 0.3], wick: [0.02, 1.55, 0] }; }
  K.glassCup(p, 0, 2.75, 0, { r: 1.05, h: 3.2, inv: true, o: 0.17 }); return { cup: [1.05, 5.0, 0], mouth: [1.05, 2.75, 0], flame: [0.05, 1.9, 0], water: [2.4, lv, 0.3] }; };
const candleView = { elev: 0.2, turn: 0, view: [6.2, 7.4], look: [0, 2.8, 0], px: 190 };
// ── 1783년 몽골피에의 열기구(종이와 천)
const montgolfier = p => { const blue = 0x2f55a0, gold = 0xe4b23c, prof = [[0.95, 2.1], [1.15, 2.5], [1.75, 3.3], [2.35, 4.3], [2.6, 5.3], [2.5, 6.3], [2.05, 7.2], [1.2, 7.85], [0.4, 8.08], [0.001, 8.1]], R = y => { for (let i = 1; i < prof.length; i++) if (y <= prof[i][1]) { const [a, b] = prof[i - 1], [c, d] = prof[i], t = (y - b) / (d - b); return a + (c - a) * t; } return 0; };
  lathe(p, prof, paint(blue, { roughness: 0.55 })); for (const [y, t] of [[2.55, 0.07], [3.35, 0.06], [4.55, 0.06], [6.1, 0.06], [7.25, 0.05]]) hoop(p, 0, y, 0, R(y) + 0.015, t, paint(gold)); const n = 16;
  N(n, i => { const a = i * 2 * PI / n, y = 5.32, r = R(y) + 0.02, m = grp(p, sin(a) * r, y, cos(a) * r); m.rotation.y = a; cyl(m, 0.24, 0.24, 0.05, paint(gold), 0, 0, 0).rotation.x = H; N(10, k => { const b = k * PI / 5, q = mesh(m, new THREE.ConeGeometry(0.055, 0.2, 8), paint(gold), 0.35 * cos(b), 0.35 * sin(b), 0); q.rotation.z = b - H; });
    tube(p, N(9, k => { const u = a + (k / 8) * 2 * PI / n, yy = 3.95 - 0.28 * sin(k / 8 * PI), rr = R(yy) + 0.03; return [sin(u) * rr, yy, cos(u) * rr]; }), 0.06, paint(0xc4431f)); tube(p, N(9, k => { const u = a + (k / 8) * 2 * PI / n, yy = 6.85 - 0.25 * sin(k / 8 * PI), rr = R(yy) + 0.03; return [sin(u) * rr, yy, cos(u) * rr]; }), 0.05, paint(gold)); });
  lathe(p, [[1.0, 1.05], [1.5, 1.05], [1.5, 1.75], [1.44, 1.75], [1.44, 1.13], [1.0, 1.13]], paint(0xb98a4a, { side: THREE.DoubleSide })); hoop(p, 0, 1.75, 0, 1.48, 0.06, paint(gold)); hoop(p, 0, 1.06, 0, 1.48, 0.06, paint(gold)); N(12, i => { const a = i * PI / 6; line(p, [sin(a) * 1.46, 1.75, cos(a) * 1.46], [sin(a) * 1.1, 2.45, cos(a) * 1.1], matte(0x8a6a3a), 0.02); });
  const f = grp(p, 0, 1.15, 0.2); lathe(f, [[0, 0], [0.32, 0.05], [0.42, 0.42], [0.36, 0.42], [0.28, 0.1], [0, 0.08]], metal(0x5b5148)); for (const [x, s] of [[0, 1.2], [-0.16, 0.85], [0.17, 0.9]]) flame(f, x, 0.32, 0.05, s); return { env: [2.5, 5.9, 0], fire: [0.05, 1.8, 0.4], deck: [1.5, 1.35, 0.2], mouth: [-1.0, 2.35, 0.3] }; };
// ── 1783년 샤를의 수소 기구: 줄무늬 비단 주머니, 그물, 배 모양 곤돌라
const charles = p => { const cy = 5.6, R = 2.55; for (let i = 0; i < 24; i++) mesh(p, new THREE.SphereGeometry(R, 6, 64, i * PI / 12, PI / 12 + 0.002), paint([0xc4432f, 0xf1c14a][i % 2], { roughness: 0.45 }), 0, cy, 0);
  const net = matte(0x8a7350); for (let i = 0; i < 24; i++) for (const s of [-1, 1]) tube(p, N(30, k => { const t = k / 29, lat = H * 0.98 - t * (H * 0.98), lon = i * PI / 12 + s * t * 1.35; const r = R + 0.03; return [r * cos(lat) * sin(lon), cy + r * sin(lat), r * cos(lat) * cos(lon)]; }), 0.011, net, { n: 60 });
  torus(p, R + 0.05, 0.085, paint(0x6b4a2c), 0, cy, 0).rotation.x = H; mesh(p, new THREE.ConeGeometry(0.34, 0.55, 24, 1, true), paint(0xc4432f, { side: THREE.DoubleSide }), 0, cy - R - 0.18, 0).rotation.x = PI;
  const s = new THREE.Shape(); s.moveTo(-1.7, 1.45); s.quadraticCurveTo(-1.5, 0.55, -0.8, 0.45); s.lineTo(0.8, 0.45); s.quadraticCurveTo(1.55, 0.55, 1.9, 1.55); s.lineTo(1.5, 1.2); s.quadraticCurveTo(0, 0.95, -1.35, 1.15); s.lineTo(-1.7, 1.45);
  const e = new THREE.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.08, bevelSegments: 4, curveSegments: 32 }); mesh(p, e, paint(0x2f55a0), 0, 0, -0.5); tube(p, [[-1.68, 1.45, 0.58], [-1.3, 1.16, 0.6], [0, 1.0, 0.6], [1.5, 1.22, 0.6], [1.88, 1.56, 0.58]], 0.055, paint(0xe4b23c)); N(5, i => { const q = torus(p, 0.14, 0.03, paint(0xe4b23c), -0.9 + i * 0.45, 0.75, 0.6); q.userData.k = 1; });
  for (let i = 0; i < 12; i++) { const a = i * PI / 6, x = (R + 0.05) * sin(a), z = (R + 0.05) * cos(a); line(p, [x, cy, z], [1.35 * sin(a), 1.3, 0.52 * cos(a)], net, 0.013); }
  box(p, 0.5, 0.65, 0.04, matte(0xf6f0e0), -1.75, 1.7, 0, 0.01); line(p, [-1.5, 1.1, 0], [-2.0, 2.05, 0], matte(0x6b4a2c), 0.025);
  return { bag: [R * 0.75, cy + R * 0.66, 0], gondola: [1.6, 1.2, 0.5], net: [-R, cy, 0], neck: [0.2, cy - R - 0.3, 0] }; };

// ── 원고 그림(이름 = 원고 fig 이름)
const snowBlock = (p, x, prints) => { const g = grp(p, x, 0, 0); K.snowField(g, { w: 4.4, d: 4.0, prints }); return g; };
const legs = (g, y, dx, z) => { for (const [s, zz] of [[-1, z], [1, -z]]) { const x = s * dx, pant = matte(0x34486a, { roughness: 0.9 }); line(g, [x, y + 1.25, zz], [s * 0.22, y + 2.75, 0], pant, 0.21); torus(g, 0.23, 0.045, matte(0x283a57), x, y + 1.3, zz).rotation.x = H; } box(g, 0.92, 0.5, 0.56, matte(0x34486a, { roughness: 0.9 }), 0, y + 2.85, 0, 0.2); box(g, 1.04, 0.6, 0.68, matte(0xc9543f, { roughness: 0.8 }), 0, y + 3.3, 0, 0.22); torus(g, 0.46, 0.05, matte(0x2c3338), 0, y + 3.05, 0).rotation.x = H; g.children.at(-1).scale.set(1.08, 0.66, 1); };
const boot = (g, x, y, z) => { const k = paint(0x2f6b4a, { roughness: 0.35 }); K.loft(g, [[-0.48, 0.08, 0.4, 0.04], [-0.35, 0.06, 0.62, 0.3], [0.05, 0.06, 0.6, 0.31], [0.45, 0.06, 0.46, 0.33], [0.68, 0.1, 0.34, 0.2], [0.75, 0.14, 0.26, 0.02]], k, 0, 0, 0).parent; const f = g.children.at(-1); f.position.set(x, y, z); f.rotation.y = -H; cyl(g, 0.31, 0.27, 1.0, k, x, y + 0.9, z - 0.08); torus(g, 0.31, 0.05, paint(0xf0bc3c), x, y + 1.4, z - 0.08).rotation.x = H; const so = K.loft(g, [[-0.5, 0, 0.1, 0.05], [-0.36, -0.02, 0.12, 0.33], [0.1, -0.02, 0.1, 0.31], [0.5, -0.02, 0.12, 0.36], [0.77, 0.02, 0.1, 0.03]], matte(0x22302a), x, y, z); so.rotation.y = -H; };
const c1Snow = p => { const L = snowBlock(p, -2.45, [{ x: -0.42, z: 0.3, rx: 0.44, rz: 0.74, d: 0.82 }, { x: 0.42, z: -0.4, rx: 0.44, rz: 0.74, d: 0.82 }]); boot(L, -0.42, -0.8, 0.3); boot(L, 0.42, -0.8, -0.4); legs(L, -0.8, 0.42, 0.3);
  const R = snowBlock(p, 2.45, [{ x: -0.82, z: 0.3, rx: 0.82, rz: 1.35, d: 0.1 }, { x: 0.82, z: -0.3, rx: 0.82, rz: 1.35, d: 0.1 }]); const wood = matte(0xb4783f), cord = matte(0x6b4a2c);
  for (const [x, z] of [[-0.82, 0.3], [0.82, -0.3]]) { const o = N(41, i => { const a = i / 40 * 2 * PI, c = cos(a), q = sin(a); return [x + 0.74 * q * (c < 0 ? 0.6 + 0.4 * (1 + c) : 1), 0.03, z + 1.28 * c]; }); tube(R, o, 0.07, wood, { n: 140 }); for (let i = -6; i <= 6; i++) { const zz = z + i * 0.18, w = 0.7 * Math.sqrt(max(0, 1 - (i * 0.18 / 1.28) ** 2)) * (i < 0 ? 0.88 : 1); line(R, [x - w, 0.0, zz], [x + w, 0.0, zz], cord, 0.014); } for (let i = -3; i <= 3; i++) line(R, [x + i * 0.18, 0.008, z - 1.05], [x + i * 0.18, 0.008, z + 1.1], cord, 0.014); for (const q of [-0.6, 0.65]) line(R, [x - 0.66, 0.04, z + q], [x + 0.66, 0.04, z + q], wood, 0.055); boot(R, x, 0.08, z); for (const q of [0.0, 0.42]) tube(R, [[x - 0.4, 0.08, z + q], [x - 0.3, 0.45, z + q], [x, 0.64, z + q], [x + 0.3, 0.45, z + q], [x + 0.4, 0.08, z + q]], 0.035, paint(0xc9362c)); }
  legs(R, 0.08, 0.82, 0.3);
  return { boot: [-2.9, 0.45, 0.6], shoe: [4.0, 0.05, 0.2], deep: [-3.45, 0, 0.6], shallow: [0.95, 0, 1.0], a: [-2.45, -1.6, 2.0], b: [2.45, -1.6, 2.0] }; };
const c1Tack = p => { box(p, 5.2, 0.5, 2.4, matte(0xc9965c, { roughness: 0.7 }), 0, -0.25, 0, 0.06); for (let i = 0; i < 9; i++) tube(p, N(20, k => [-2.5 + k * 5 / 19, 0.004, -1.0 + i * 0.25 + 0.04 * sin(k * 0.5 + i * 2)]), 0.008, matte(0x99663a));
  const t = grp(p, -1.2, 0, 0.1), br = metal(0xd9b152, { roughness: 0.25 }); lathe(t, [[0, 0], [0.72, 0], [0.76, 0.05], [0.72, 0.12], [0.2, 0.18], [0.1, 0.3], [0, 0.3]], br); cyl(t, 0.055, 0.055, 0.95, metal(0xc4ccd4), 0, 0.7, 0, 20); mesh(t, new THREE.ConeGeometry(0.055, 0.36, 20), metal(0xc4ccd4), 0, 1.355, 0);
  const n = grp(p, 1.25, 0.16, 0.15); n.rotation.y = 0.42; const st = metal(0xaab4be, { roughness: 0.3 }); cyl(n, 0.075, 0.075, 1.8, st, 0, 0, 0, 24).rotation.z = H; const tip = mesh(n, new THREE.ConeGeometry(0.075, 0.34, 24), st, 1.07, 0, 0); tip.rotation.z = -H; cyl(n, 0.2, 0.2, 0.08, st, -0.93, 0, 0, 32).rotation.z = H; for (let i = 0; i < 5; i++) torus(n, 0.077, 0.008, metal(0x808a94), -0.7 + i * 0.07, 0, 0).rotation.y = H;
  return { head: [-1.9, 0.08, 0.4], point: [-1.2, 1.52, 0.1], tack: [-1.2, 0.7, 0.1], nail: [1.3, 0.24, 0.2], nailTip: [2.35, 0.16, -0.3] }; };
const i1Sponge = p => { const at = {}; [['a', -3.3, 1.0, 0, 0.12], ['b', 0, 1.0, 1, 0.24], ['c', 3.3, 0.25, 2, 0.48]].forEach(([k, x, hw, kind, depth]) => { const g = grp(p, x, 0, 0), hd = kind === 1 ? 0.25 : 0.5; K.sponge(g, { w: 2.8, h: 1.25, d: 1.5, loads: [{ x: 0, z: 0, hw: hw - 0.02, hd: hd - 0.02, depth }] }); const top = 1.25 - depth;
  if (kind === 0) K.brick(g, 0, top, 0); else if (kind === 1) { const b = K.brick(grp(g, 0, top, 0), 0, 0, 0, 2, 0.5, 1); b.position.set(0, 0.5, 0); b.rotation.x = H; } else { const b = K.brick(grp(g, 0, top, 0), 0, 0, 0, 2, 0.5, 1); b.rotation.z = H; b.position.set(0.25, 1.0, 0); }
  at[k] = [x, 0, 0.75]; at['top' + k] = [x, top + [0.5, 1.0, 2.0][kind], 0]; at['dent' + k] = [x - hw, top, 0.76]; });
  return at; };
const i2Sensor = p => { const r = K.sensorRig(p, 60); cyl(p, 0.95, 0.95, 0.14, paint(0xf1ede4), 0, r.top[1] + 0.08, 0); torus(p, 0.93, 0.04, paint(0xc9c3b4), 0, r.top[1] + 0.15, 0).rotation.x = H; return { ...r, plate: [0.95, r.top[1] + 0.1, 0] }; };
const i3Bath = p => { const up = grp(p, 0, 0.9, 0); const at = bath(20)(up); const k = paint(0x2c3338); box(p, 4.6, 0.75, 3.6, paint(0xd8d5cc), 0, 0.38, 0, 0.16); cyl(p, 1.9, 1.9, 0.1, metal(0x8f9aa5, { roughness: 0.45 }), 0, 0.8, 0); cyl(p, 0.22, 0.22, 0.16, k, 1.6, 0.38, 1.82).rotation.x = H; cyl(p, 0.09, 0.09, 0.05, paint(0xd2483a), -1.5, 0.38, 1.82).rotation.x = H;
  box(p, 1.4, 0.2, 1.4, paint(0x46534c), -3.0, 0.1, -0.8, 0.06); cyl(p, 0.09, 0.09, 7.4, metal(0xa9b4c0), -3.0, 3.7, -0.8); box(p, 0.34, 0.34, 0.34, k, -3.0, 6.1, -0.8, 0.06); line(p, [-3.0, 6.1, -0.8], [-0.6, 6.1, -0.35], metal(), 0.06); torus(p, 0.74, 0.06, matte(0x2c3338), 0, 6.1, 0).rotation.x = H;
  const up2 = v => [v[0], v[1] + 0.9, v[2]]; return { syringe: up2(at.piston), gas: up2(at.gas), water: up2(at.water), thermo: up2(at.thermo), heater: [2.3, 0.4, 1.6], clamp: [-3.0, 6.1, -0.6] }; };
const c2Bag = p => { const tile = (x, high) => { const g = grp(p, x, 0, 0); land(g, { w: 4.6, d: 3.4, n: 120, base: -0.9, h: (a, b) => (high ? 0.16 : 0.04) * fbm(a * 1.6 + x, b * 1.6), color: (a, b) => high ? new THREE.Color(0x9d968c).lerp(new THREE.Color(0xf4f8fd), max(0, min(1, 0.4 + 4 * fbm(a * 1.5, b * 1.5)))) : new THREE.Color(0x8cb862).lerp(new THREE.Color(0x6f9c4c), max(0, 0.4 + 2 * fbm(a * 2, b * 2))) });
    if (high) { for (const [px, pz, r, hh] of [[-1.3, -1.0, 1.0, 3.2], [0.5, -1.2, 1.2, 3.9], [1.6, -0.9, 0.7, 2.4]]) { const geo = new THREE.ConeGeometry(r, hh, 36, 20), a = geo.attributes.position, col = []; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), k = 1 + 0.4 * fbm(X * 2.3 + px, Y * 2.3 + Z); a.setXYZ(i, X * k, Y, Z * k); const c = new THREE.Color(Y > hh * (0.04 + 0.3 * fbm(X * 4, Z * 4)) ? 0xf7fbff : 0x767f8b); col.push(c.r, c.g, c.b); } geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); mesh(g, geo, matte(0xffffff, { vertexColors: true }), px, hh / 2 - 0.1, pz); } cloud(g, -1.4, 1.4, -0.4, 1.6, 0.85, 0xffffff); cloud(g, 1.5, 1.0, -0.3, 1.5, 0.85, 0xffffff); }
    else { house(g, -1.45, 0, -0.8, 0.85); tree(g, 1.6, 0, -0.9, 0.9, 0); tree(g, 0.85, 0, -1.2, 0.65, 1); }
    boulder(g, 0, 0.0, 0.75, 0.55, 0x8b847a); snack(g, 0, 0.35, 0.9, { puff: high ? 1.6 : 0.32, s: 0.56, tilt: -0.14, rot: 0.6 }); };
  tile(-2.55, false); tile(2.55, true); return { low: [-1.85, 1.1, 1.1], high: [3.3, 1.1, 1.1], a: [-2.55, -0.9, 1.7], b: [2.55, -0.9, 1.7] }; };
const c3Ball = p => { const L = grp(p, -1.9, 0, 0); lathe(L, [[0, 0.02], [1.0, 0.02], [1.35, 0.28], [1.42, 0.3], [1.3, 0.34], [0.95, 0.12], [0, 0.12]], paint(0xf1ede4)); const b = grp(L, 0, 0.12, 0); b.scale.setScalar(0.85); pong(true)(b);
  const R = grp(p, 1.9, 0, 0); beaker(R, 0, 0, 0, { r: 1.6, h: 1.7, marks: false, spout: false }); pool(R, 1.54, 0.08, 1.2, { color: 0xe9b27c, top: 0xf6d9b6, opacity: 0.45 }); ball(R, 0, 1.25, 0.15, 0.85, 0.85, 0.85, paint(0xf39a3c, { roughness: 0.5 })); steam(R, -0.9, 1.8, -0.3, 10, 0.7, 0xaeb9b3); steam(R, 0.95, 1.8, -0.5, 9, 0.65, 0xaeb9b3);
  return { dent: [-2.05, 1.25, 0.7], ball: [2.65, 1.6, 0.2], water: [3.5, 0.8, 0], a: [-1.9, 0, 1.4], b: [1.9, 0, 1.6] }; };
const c3Bottle = p => { const at = {}; const rub = paint(0xe4572e, { roughness: 0.3, side: THREE.DoubleSide });
  [[-2.3, true], [2.3, false]].forEach(([x, hot]) => { const g = grp(p, x, 0, 0); beaker(g, 0, 0, 0, { r: 1.75, h: 1.8, marks: false, spout: false }); pool(g, 1.69, 0.08, 1.45, hot ? { color: 0xe9b27c, top: 0xf6d9b6, opacity: 0.5 } : { color: 0x8fd0ea, top: 0xd9f2fa, opacity: 0.45 });
    const prof = [[0, 0.14], [0.8, 0.1], [0.9, 0.26], [0.9, 2.1], [0.76, 2.45], [0.36, 2.95], [0.3, 3.15], [0.3, 3.7]]; vessel(g, prof, { o: 0.2, lip: 0.06, t: 0.028 }); torus(g, 0.33, 0.05, rub, 0, 3.55, 0).rotation.x = H; cyl(g, 0.345, 0.345, 0.34, rub, 0, 3.56, 0);
    if (hot) { balloon(g, 0, 3.72, 0, { f: 1 }); steam(g, -1.25, 1.8, 0.3, 9, 0.6, 0xaeb9b3); steam(g, 1.25, 1.8, 0.2, 9, 0.6, 0xaeb9b3); at.up = [x + 0.75, 4.9, 0]; }
    else { od(tube(g, [[0, 3.72, 0], [0, 3.45, 0], [0.02, 3.0, 0.02], [0.05, 2.6, 0.05]], 0.17, rub, { n: 60 }), 4); od(ball(g, 0.08, 2.32, 0.07, 0.3, 0.42, 0.3, rub), 4); tube(g, [[0.28, 3.7, 0], [0.52, 3.88, 0], [0.66, 3.6, 0.05], [0.68, 3.15, 0.08]], 0.13, rub, { n: 40 }); ball(g, 0.68, 3.1, 0.08, 0.17, 0.22, 0.17, rub); N(8, i => { const a = i * 0.79 + 0.4; ice(g, 1.3 * cos(a), 1.38, 1.3 * sin(a), 0.46, { rot: [0.2 * i, i * 0.7, 0.1] }); }); at.down = [x + 0.7, 3.2, 0.1]; at.inside = [x + 0.08, 2.32, 0.4]; }
    at[hot ? 'a' : 'b'] = [x, 0, 1.75]; at[hot ? 'hot' : 'cold'] = [x + 1.75, 0.9, 0]; });
  return at; };

// ── 문항·개념 그림용 물건 장면 ──
const desk = (p, w, d, x = 0, z = 0) => { box(p, w, 0.24, d, matte(0xd9a766), x, -0.12, z, 0.06); };
const cube = (p, x, y, z, w, h, d, color = 0xd9a766) => { box(p, w, h, d, matte(color), x, y + h / 2, z, 0.05); };
// 같은 벽돌을 세 면으로(넓이 2 : 1 : 0.5)
const blocks3 = p => { const at = {}; desk(p, 9.6, 2.4); [['a', -3.1, 2, 0.5, 1], ['b', 0.1, 2, 1, 0.5], ['c', 3.1, 1, 2, 0.5]].forEach(([k, x, w, h, d]) => { K.brick(p, x, 0, 0, w, h, d); at[k] = [x, 0, d / 2]; at['top' + k] = [x, h, 0]; }); return at; };
const balloonBig = p => { balloon(p, 0, 0.2, 0, { f: 1 }); tube(p, [[0, 0.1, 0], [0.12, -0.3, 0.05], [-0.08, -0.7, 0], [0.05, -1.05, 0]], 0.02, matte(0x6b5626)); return { c: [0, 2.05, 0], r: [1.45, 2.05, 0], top: [0, 3.5, 0] }; };
// 추를 올린 실린더: 앞면에 눈금. mL 10이 0.56
const MLU = 0.056;
const atm = (v, n) => p => { const a = K.pistonCyl(p, v * MLU, n); const at = { ...a }; for (let m = 0; m <= 60; m += 5) { const big = m % 10 === 0, yy = 0.4 + m * MLU; if (m) od(tube(p, N(8, k => { const u = -1.2 + (big ? 0.4 : 0.22) * k / 7; return [sin(u) * 1.262, yy, cos(u) * 1.262]; }), big ? 0.018 : 0.011, matte(0x1f3340)), 9); if (big && m) at['n' + m] = [sin(-1.2) * 1.26, yy, cos(-1.2) * 1.26]; } at.foot = [0, 0, 1.25]; return at; };
const atmView = { elev: 0.1, turn: 0, view: [3.5, 5.6], look: [0, 2.6, 0], px: 210 };
const shift = (at, x, k) => Object.fromEntries(Object.entries(at).map(([n, v]) => [n + k, [v[0] + x, v[1], v[2]]]));
const pistonPair = (h1, n1, h2, n2) => p => ({ ...shift(K.pistonCyl(grp(p, -2.3, 0, 0), h1, n1), -2.3, 'A'), ...shift(K.pistonCyl(grp(p, 2.3, 0, 0), h2, n2), 2.3, 'B'), a: [-2.3, 0, 1.25], b: [2.3, 0, 1.25] });
const pairView = { elev: 0.12, turn: 0, view: [8, 6], look: [0, 2.4, 0], px: 170 };
// ── 잠수부와 올라가는 공기 방울(깊이 0·10·20 m). 지름은 압력의 세제곱근에 반비례
const scuba = (p, x, y, z) => { const g = grp(p, x, y, z); const sk = matte(0xf2c9a2), suit = matte(0x2c3a4a, { roughness: 0.55 }), trim = matte(0xe6a63c), rubber = matte(0x1d2329);
  tube(g, [[-0.75, -0.02, 0], [-0.3, 0.02, 0], [0.15, 0.08, 0], [0.52, 0.18, 0]], 0.27, suit, { n: 40 }); ball(g, -0.75, -0.02, 0, 0.27, 0.26, 0.26, suit); ball(g, 0.52, 0.18, 0, 0.27, 0.27, 0.26, suit);
  tube(g, [[0.64, 0.24, 0], [0.82, 0.34, 0]], 0.13, suit); ball(g, 0.98, 0.45, 0, 0.27, 0.29, 0.26, sk); ball(g, 0.94, 0.53, -0.04, 0.29, 0.27, 0.28, rubber);
  const mask = grp(g, 1.19, 0.47, 0); torus(mask, 0.15, 0.035, trim, 0, 0, 0).rotation.y = H; ball(mask, 0, 0, 0, 0.05, 0.14, 0.14, tr(0x9fdcf5, 0.85));
  ball(g, 1.19, 0.3, 0.03, 0.08, 0.07, 0.1, matte(0x555f68)); tube(g, [[1.2, 0.29, 0.1], [0.98, 0.14, 0.32], [0.55, 0.42, 0.3], [0.2, 0.52, 0.12]], 0.035, rubber, { n: 40 });
  const tank = paint(0xe6a63c, { roughness: 0.3 }); cyl(g, 0.17, 0.17, 0.86, tank, 0, 0.46, 0).rotation.z = H - 0.14; ball(g, -0.43, 0.4, 0, 0.17, 0.17, 0.17, tank); ball(g, 0.43, 0.52, 0, 0.17, 0.17, 0.17, tank); cyl(g, 0.06, 0.06, 0.16, metal(), 0.55, 0.54, 0).rotation.z = H - 0.14;
  for (const xx of [-0.22, 0.24]) torus(g, 0.19, 0.028, rubber, xx, 0.46 + xx * 0.14, 0).rotation.y = H;
  for (const s of [-1, 1]) { const zz = 0.14 * s, up = s > 0 ? 0.1 : -0.12; tube(g, [[-0.72, -0.05, zz], [-1.15, -0.08 + up * 0.4, zz * 1.3], [-1.55, -0.1 + up, zz * 1.4]], 0.11, suit, { n: 30 });
    const fin = K.extr(g, [[0, 0.07], [-0.62, 0.2], [-0.66, 0], [-0.58, -0.18], [0, -0.07]], 0.05, trim, -1.52, -0.1 + up, zz * 1.4, 0.02); fin.rotation.x = 0.5 * s; ball(g, -1.55, -0.1 + up, zz * 1.4, 0.13, 0.1, 0.1, rubber);
    tube(g, [[0.4, 0.14, 0.26 * s], [0.34, -0.22, 0.34 * s], [0.74, -0.3, 0.3 * s]], 0.085, suit, { n: 30 }); ball(g, 0.8, -0.3, 0.3 * s, 0.11, 0.07, 0.08, sk); } };
const dive = p => { const w = 6.4, d = 2.2, top = 6.5; od(box(p, w, top, d, tr(0x4aa6d6, 0.3), 0, top / 2, 0, 0.03), 6); const t = od(mesh(p, new THREE.PlaneGeometry(w, d), tr(0xbfe6f5, 0.85), 0, top, 0), 7); t.rotation.x = -H;
  for (let i = 0; i < 5; i++) od(tube(p, N(40, k => [-w / 2 + k * w / 39, top + 0.03 * sin(k * 0.9 + i * 2), -0.9 + i * 0.45]), 0.014, flat(0xffffff, { transparent: true, opacity: 0.7 })), 8);
  box(p, w, 0.34, d, matte(0xe6cb97), 0, 0.17, 0, 0.05); N(26, i => pebble(p, (seed(i) - 0.5) * 6, 0.35, (seed(i + 9) - 0.5) * 1.8, 0.05 + 0.07 * seed(i + 3), 0xc2ad86));
  N(5, i => N(3, k => tube(p, [[2.0 + i * 0.2, 0.3, -0.5 + k * 0.2], [2.12 + i * 0.2, 0.8, -0.5 + k * 0.2], [1.95 + i * 0.2, 1.15 + 0.4 * seed(i + k), -0.5 + k * 0.2]], 0.045, matte(0x4c8a55))));
  scuba(p, -0.95, 0.95, 0.3);
  const at = {}, yd = m => top - 0.62 - m * 0.19; [[20, 3], [10, 2], [0, 1]].forEach(([m, P], i) => { const r = 0.36 * Math.cbrt(3 / P), y = yd(m), x = [0.3, 0.5, 0.2][i]; od(ball(p, x, y, 0.5, r, r * 0.94, r, tr(0xeaf8ff, 0.82)), 9); od(torus(p, r * 0.98, 0.014, flat(0x2f6f9b), x, y, 0.5), 10); od(ball(p, x - r * 0.36, y + r * 0.42, 0.5 + r * 0.82, r * 0.18, r * 0.24, r * 0.08, flat(0xffffff)), 11); at['b' + m] = [x, y, 0.5]; at['r' + m] = [x + r, y, 0.5]; at['l' + m] = [-w / 2, y, d / 2]; });
  N(4, i => od(ball(p, 0.14 + 0.1 * sin(i * 2), 1.45 + i * 0.17, 0.42, 0.045 + 0.008 * i, 0.045, 0.045, tr(0xf2fbff, 0.9)), 9));
  return { ...at, surface: [-w / 2, top, d / 2], diver: [-1.0, 1.3, 0.6] }; };
// ── 스포이트 끝 물방울 / 두 손으로 감싼 둥근 플라스크
const ink = (p, x, y, z, r, len) => { od(cyl(p, r, r, len, flat(0x1f6fc0), x, y, z), 8); od(ball(p, x, y + len / 2, z, r, r * 0.35, r, flat(0x2f86d6)), 9); od(ball(p, x, y - len / 2, z, r, r * 0.35, r, flat(0x1a5a9c)), 9); };
const rflask = (p, x, z, R, topY, dropY, stand = true) => { const g = grp(p, x, 0, z), y0 = stand ? 0.24 : 0, cy = y0 + R, prof = []; if (stand) { torus(g, R * 0.6, 0.11, matte(0xa8723f), 0, 0.2, 0).rotation.x = H; }
  for (let i = 0; i <= 20; i++) { const a = -H + i / 20 * (H + 1.22); prof.push([max(0.001, R * cos(a)), cy + R * sin(a)]); } const ny = cy + R * sin(1.22); prof.push([0.27, ny + 0.12], [0.26, ny + 0.62], [0.3, ny + 0.68]);
  vessel(g, prof, { o: 0.2, lip: 0.04, t: 0.026 }); const sy = ny + 0.68; cyl(g, 0.3, 0.24, 0.34, matte(0xa9553f), 0, sy + 0.02, 0);
  vessel(g, [[0.085, sy - 0.3], [0.085, topY]], { o: 0.3, lip: 0.016, t: 0.018 }); ink(g, 0, dropY, 0, 0.07, 0.34);
  od(tube(g, [[-R * 0.55, cy - R * 0.25, R * 0.76], [-R * 0.68, cy + R * 0.2, R * 0.66], [-R * 0.5, cy + R * 0.6, R * 0.55]], 0.035, flat(0xffffff, { transparent: true, opacity: 0.65 })), 10);
  return { cy, neck: ny + 0.5 }; };
const dropper = p => { const rub = paint(0xc9593f, { roughness: 0.5 });
  vessel(p, [[0.045, 1.4], [0.075, 1.75], [0.17, 2.3], [0.17, 4.3], [0.2, 4.45]], { o: 0.3, lip: 0.02, t: 0.02 });
  lathe(p, [[0.001, 4.4], [0.23, 4.42], [0.25, 4.6], [0.34, 4.85], [0.36, 5.2], [0.3, 5.5], [0.16, 5.65], [0.001, 5.7]], rub); torus(p, 0.23, 0.035, rub, 0, 4.5, 0).rotation.x = H;
  od(lathe(p, [[0.001, 0.82], [0.1, 0.86], [0.155, 0.99], [0.11, 1.16], [0.045, 1.33], [0.035, 1.42]], tr(0x2f86d6, 0.92)), 7); od(ball(p, -0.05, 1.04, 0.14, 0.025, 0.04, 0.012, flat(0xffffff)), 9);
  K.wrapHand(p, 5.05, 0.37, 1, { t: 0.14, gap: 0.27 }); return { drop: [0.15, 1.0, 0], tip: [0.05, 1.45, 0], bulb: [-0.36, 5.2, 0] }; };
const palm = (p, y, R, side) => K.wrapHand(p, y, R, side, { t: 0.155, gap: 0.31, sweep: 0.95, sleeve: 0x2f6b4a, back: false });
const flaskHands = p => { const f = rflask(p, 0, 0, 1.3, 6.2, 4.6, false); palm(p, f.cy - 0.15, 1.25, 1); palm(p, f.cy - 0.15, 1.25, -1); return { drop: [0.09, 4.6, 0], top: [0, 6.2, 0], air: [0, f.cy, 1.3] }; };
const flaskIce = p => { rflask(p, 0, 0, 1.3, 6.2, 4.6, false); lathe(p, [[0, -0.14], [1.75, -0.14], [2.0, 0.05], [2.1, 0.5]], metal(0xc4ccd4, { roughness: 0.3, side: THREE.DoubleSide })); hoop(p, 0, 0.5, 0, 2.1, 0.05, metal(0xaab4be));
  N(16, i => { const a = i * 0.8 + 0.3, r = 1.45 - 0.28 * (i % 2); ice(p, r * cos(a), 0.34 + 0.3 * (i % 3 === 0), r * sin(a), 0.5, { rot: [0.3 * i, i, 0.2 * i] }); }); return { drop: [0.09, 4.6, 0], top: [0, 6.2, 0], ice: [1.5, 0.6, 0.9] }; };
const flaskView = { elev: 0.1, turn: 0, view: [4.8, 6.8], look: [0, 3.0, 0], px: 180 };
const flaskPair = p => { desk(p, 8.4, 3.4); rflask(p, -2.0, 0, 0.95, 5.6, 4.5); rflask(p, 1.9, 0, 1.55, 5.6, 4.5); return { da: [-1.91, 4.5, 0], db: [1.99, 4.5, 0], a: [-2.0, 0, 1.6], b: [1.9, 0, 1.6] }; };
// ── 뜨거운 국을 담고 뚜껑을 닫은 밀폐 용기
const lidBox = p => { desk(p, 6.4, 3.8); const prof = [[0, 0.06], [1.75, 0.06], [1.95, 0.24], [2.15, 1.7]]; od(lathe(p, prof, tr(0xcfe6ef, 0.28, { side: THREE.DoubleSide })), 6); for (const k of [-1, 1]) od(tube(p, prof.filter(q => q[0] > 0.02).map(q => [k * q[0], q[1], 0]), 0.022, tr(0x7fb0c5, 0.8)), 7); od(hoop(p, 0, 0.24, 0, 1.92, 0.025, tr(0x7fb0c5, 0.7)), 2);
  lathe(p, [[0, 0.1], [1.72, 0.1], [1.9, 0.26], [2.02, 1.02], [0, 1.02]], matte(0xd9903f, { roughness: 0.4 })); N(14, i => { const a = i * 2.4, r = 1.6 * Math.sqrt(seed(i + 2)); if (i % 3) ball(p, r * cos(a), 1.03, r * sin(a), 0.2, 0.06, 0.14, matte(i % 2 ? 0x5f8f3f : 0xf3ecd2)); else cyl(p, 0.17, 0.17, 0.08, matte(0xe4752e), r * cos(a), 1.04, r * sin(a)); });
  const green = paint(0x2f6b4a); cyl(p, 2.28, 2.28, 0.3, green, 0, 1.84, 0); hoop(p, 0, 1.69, 0, 2.2, 0.07, matte(0x25563b)); cyl(p, 1.8, 1.9, 0.14, green, 0, 2.05, 0);
  for (let i = 0; i < 4; i++) { const g = grp(p, 0, 0, 0); g.rotation.y = i * H + 0.3; box(g, 0.8, 0.62, 0.14, paint(0x46534c), 0, 1.68, 2.32, 0.05); box(g, 0.66, 0.14, 0.2, paint(0x25563b), 0, 1.95, 2.33, 0.04); }
  N(22, i => { const a = -0.9 + 1.8 * seed(i + 5), y = 1.15 + 0.42 * seed(i + 8), r = 1.95 + 0.2 * (y - 0.24) / 1.46 + 0.01; od(ball(p, r * sin(a), y, r * cos(a), 0.028 + 0.02 * seed(i), 0.035, 0.012, tr(0xffffff, 0.8)), 8); });
  return { soup: [1.3, 0.75, 1.55], air: [-1.1, 1.4, 1.8], lid: [1.6, 2.0, 1.2] }; };
// ── 스펀지 판 위의 500 g 추(눌리기 전 모습: 결과는 그리지 않는다)
const deskRig = (n, s) => p => { K.sponge(p, { w: 2.8, h: 1.0, d: 2.2, loads: [] }); box(p, s, 0.14, s, matte(0xa8723f), 0, 1.07, 0, 0.03);
  const br = metal(0xc9a24a, { roughness: 0.3 }); for (let i = 0; i < n; i++) { const y = 1.14 + i * 0.76; cyl(p, 0.36, 0.37, 0.56, br, 0, y + 0.28, 0); torus(p, 0.355, 0.022, br, 0, y + 0.56, 0).rotation.x = H; cyl(p, 0.11, 0.13, 0.1, br, 0, y + 0.61, 0); ball(p, 0, y + 0.69, 0, 0.14, 0.08, 0.14, br); }
  return { w1: [0, 1.42, 0.37], w2: [0, 2.18, 0.37], foot: [0, 0, 1.1] }; };
const deskView = { elev: 0.3, turn: -0.2, view: [3.3, 3.2], look: [0, 1.25, 0], px: 230 };
// ── 크기가 다른 두 풍선과 손 펌프
const handPump = (p, x, z) => { box(p, 1.3, 0.14, 0.9, paint(0x46534c), x, 0.07, z, 0.05); cyl(p, 0.3, 0.3, 1.7, paint(0xd9732e), x, 0.99, z); torus(p, 0.31, 0.045, paint(0x46534c), x, 0.3, z).rotation.x = H; cyl(p, 0.34, 0.34, 0.14, paint(0x46534c), x, 1.89, z); cyl(p, 0.07, 0.07, 0.8, metal(0xb7c0c8), x, 2.35, z); box(p, 1.2, 0.2, 0.26, paint(0x2c2b29), x, 2.82, z, 0.09); };
const hose = (p, pts) => tube(p, pts, 0.08, matte(0x33312e), { n: 120 });
const balloonsPump = p => { balloon(p, -2.6, 0.5, 0, { f: 0.3 }); balloon(p, 0.6, 0.5, 0, { f: 1 }); torus(p, 0.36, 0.09, matte(0x8a7f6c), -2.6, 0.12, 0).rotation.x = H; torus(p, 0.36, 0.09, matte(0x8a7f6c), 0.6, 0.12, 0).rotation.x = H;
  handPump(p, 3.3, 0.3); hose(p, [[3.0, 0.35, 0.4], [2.2, 0.1, 0.9], [1.2, 0.1, 0.7], [0.6, 0.15, 0.1], [0.6, 0.45, 0]]); return { a: [-2.6, 1.66, 0.8], ra: [-1.8, 1.66, 0], b: [0.6, 2.5, 1.4], rb: [2.05, 2.5, 0], fa: [-2.6, 0, 1.2], fb: [0.6, 0, 1.2] }; };
// ── 단단한 유리 통에 공기를 더 넣기
const airTank = (p, x) => { const g = grp(p, x, 0, 0); box(g, 2.3, 0.2, 1.9, paint(0x46534c), 0, 0.1, 0, 0.06); vessel(g, [[0.001, 0.24], [0.9, 0.24], [1.02, 0.4], [1.02, 2.5], [0.9, 2.74], [0.36, 2.84]], { o: 0.18, lip: 0.04, t: 0.035 }); for (const y of [0.42, 2.48]) torus(g, 1.05, 0.06, metal(0x8f9aa5, { roughness: 0.4 }), 0, y, 0).rotation.x = H;
  cyl(g, 0.4, 0.4, 0.3, metal(0x8f9aa5, { roughness: 0.35 }), 0, 2.96, 0); cyl(g, 0.12, 0.12, 0.24, metal(), 0, 3.2, 0); box(g, 0.5, 0.09, 0.12, paint(0xc9302a), 0, 3.34, 0, 0.03); };
const tanks = p => { airTank(p, -3.0); airTank(p, 0.6); handPump(p, 3.6, 0.3); hose(p, [[3.3, 0.35, 0.45], [2.7, 0.15, 1.1], [2.0, 0.5, 1.0], [1.75, 1.3, 0.3], [1.62, 1.45, 0]]); cyl(p, 0.15, 0.15, 0.3, metal(), 1.66, 1.45, 0).rotation.z = H; return { a: [-3.0, 0, 1.0], b: [0.6, 0, 1.0], ca: [-3.0, 1.45, 1.02], cb: [0.6, 1.45, 1.02], wa: [-1.98, 1.45, 0], wb: [-0.42, 1.45, 0] }; };
// ── 얼음판 위에 선 아이와 누운 아이
const rink = (p, x, w) => { const g = grp(p, x, 0, 0); box(g, w, 0.4, 2.4, matte(0x8cc3e6, { roughness: 0.3 }), 0, -0.22, 0, 0.08); box(g, w - 0.06, 0.06, 2.34, paint(0xe6f5fc, { roughness: 0.12 }), 0, 0, 0, 0.02); for (let i = 0; i < 9; i++) line(g, [-w / 2 + 0.3 + seed(i) * (w - 1.2), 0.035, -0.9 + seed(i + 4) * 1.8], [-w / 2 + 0.9 + seed(i) * (w - 1.2), 0.035, -0.9 + seed(i + 4) * 1.8 + 0.3 * (seed(i + 7) - 0.5)], matte(0xc3e2f2), 0.008); return g; };
const kid = (p, o) => child(p, 0, 0, { shirt: 0xc9593f, ...o });
const onIce = p => { rink(p, -2.6, 3.0); rink(p, 2.3, 4.6); kid(grp(p, -2.6, 0.03, 0), {}); const g = grp(p, 3.9, 0.36, 0); g.rotation.z = H; kid(g, { hands: [[-0.44, 0.95, 0.05], [0.44, 0.95, 0.05]] }); return { a: [-2.6, -0.42, 1.2], b: [2.3, -0.42, 1.2] }; };
const standing = p => { rink(p, 0, 2.6); kid(grp(p, 0, 0.03, 0), {}); return { foot: [0.3, 0.1, 0.2], head: [0, 2.6, 0] }; };
const floorKid = p => { desk(p, 2.4, 2.0); kid(p, {}); return { foot: [0.3, 0.1, 0.2], head: [0, 2.6, 0] }; };
// ── 입으로 풍선 불기
const blower = p => { const g = grp(p, -1.3, 0, 0); g.rotation.y = 1.12; child(g, 0, 0, { shirt: 0x2f6b9f, hands: [[-0.16, 2.0, 0.66], [0.16, 2.0, 0.66]], elbows: [[-0.55, 1.45, 0.3], [0.55, 1.45, 0.3]] });
  g.updateMatrixWorld(); const m = new THREE.Vector3(0, 2.02, 0.45).applyMatrix4(g.matrixWorld);
  const b = grp(p, m.x, m.y, m.z); b.rotation.z = -H; balloon(b, 0, 0.14, 0, { f: 0.42 }); return { mouth: [m.x, m.y, m.z], balloon: [m.x + 1.2, m.y, m.z + 0.7], rim: [m.x + 2.1, m.y, m.z] }; };
// ── 어깨끈 두 가지(뒷모습)
const carrier = wide => p => { child(p, 0, 0, { shirt: 0x7fa8c4 }); const tan = matte(0xc9a46a, { roughness: 0.85 }), leather = matte(0x5a3a22, { side: THREE.DoubleSide });
  const path = [[0.62, 1.08, -0.2], [0.4, 1.3, -0.33], [0.12, 1.56, -0.32], [-0.14, 1.79, -0.27], [-0.25, 1.93, -0.1], [-0.25, 1.9, 0.14], [-0.1, 1.68, 0.3], [0.2, 1.38, 0.31], [0.62, 1.08, 0.12]];
  if (wide) for (let i = -3; i <= 3; i++) tube(p, path.map(q => [q[0] + 0.7 * i * 0.045, q[1] + 0.72 * i * 0.045, q[2] * 1.05]), 0.034, matte(0x5a3a22), { n: 90 }); else tube(p, path, 0.024, matte(0x5a3a22), { n: 90 });
  const b = grp(p, 0.72, 0.78, -0.06); box(b, 0.34, 0.6, 0.62, tan, 0, 0, 0, 0.14); box(b, 0.38, 0.22, 0.66, matte(0xb08a52), 0, 0.24, 0, 0.08); ball(b, 0.18, 0.12, 0, 0.035, 0.055, 0.055, metal(0xc9a24a));
  return { strap: [-0.02, 1.68, -0.32], bag: [1.0, 0.7, 0] }; };
const carrierView = { elev: 0.1, turn: PI, view: [2.8, 3.4], look: [0, 1.45, 0], px: 230 };
// ── 이불 압축 팩: 빼기 전 / 청소기를 연결
const quilt = (p, x, hh) => { const g = grp(p, x, 0, 0); const geo = new THREE.BoxGeometry(2.6, 1, 2.0, 90, 30, 70), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const X = a.getX(i) / 1.3, Y = a.getY(i) * 2, Z = a.getZ(i), ex = max(0, 1 - Math.abs(X) ** 4), ez = max(0, 1 - Math.abs(Z) ** 4), puff = 0.3 + 0.7 * Math.sqrt(ex * ez), seam = 1 - 0.16 * Math.exp(-((((X * 1.3 + 10) % 0.86) - 0.43) ** 2) / 0.004) - 0.16 * Math.exp(-((((Z + 10) % 0.66) - 0.33) ** 2) / 0.004);
    const wr = hh < 0.5 ? 0.06 * sin(a.getX(i) * 11 + Z * 7) * (Y > 0.9 ? 1 : 0) : 0; a.setY(i, (Y + 1) / 2 * hh * puff * seam + wr); }
  geo.computeVertexNormals(); mesh(g, geo, matte(0xe7a9a0, { roughness: 0.92 }), 0, 0.14, 0);
  od(box(g, 3.2, hh + 0.2, 2.45, tr(0xdcf0f8, 0.16), 0, 0.14 + hh / 2, 0, hh < 0.5 ? 0.08 : 0.4), 5); const edge = [[-1.6, 0.12, -1.22], [1.6, 0.12, -1.22], [1.6, 0.12, 1.22], [-1.6, 0.12, 1.22], [-1.6, 0.12, -1.22]]; for (let i = 0; i < 4; i++) line(g, edge[i], edge[i + 1], matte(0x5b8fb0), 0.035); box(g, 0.12, 0.09, 1.9, paint(0x2f6b9f), -1.62, 0.17, 0, 0.03);
  cyl(g, 0.19, 0.22, 0.14, paint(0x2f6b9f), 1.3, hh * 0.55 + 0.16, 0.8); return g; };
const packs = p => { desk(p, 9.8, 4.0, 0, 0); quilt(p, -2.9, 1.5); quilt(p, 0.7, 0.42);
  const g = grp(p, 3.85, 0, -0.2); const red = paint(0xd9732e), k = paint(0x2c2b29); box(g, 1.3, 0.75, 1.0, red, 0, 0.62, 0, 0.3); ball(g, 0.05, 0.98, 0, 0.52, 0.22, 0.42, paint(0x46534c)); for (const z of [-0.56, 0.56]) { cyl(g, 0.3, 0.3, 0.16, k, 0.32, 0.3, z).rotation.x = H; cyl(g, 0.12, 0.12, 0.18, metal(), 0.32, 0.3, z).rotation.x = H; } ball(g, -0.45, 0.16, 0, 0.11, 0.11, 0.11, k);
  tube(g, [[-0.6, 0.65, 0], [-1.1, 0.95, 0.3], [-1.45, 1.05, 0.8], [-1.85, 0.75, 1.0]], 0.13, matte(0x46534c), { n: 70 }); cyl(g, 0.17, 0.17, 0.3, k, -1.85, 0.68, 1.0);
  return { a: [-2.9, -0.24, 2.0], b: [0.7, -0.24, 2.0], vac: [3.85, 1.2, -0.2] }; };
// ── 감압 용기 속 풍선: 빼기 전 / 뺀 뒤(풍선은 그리지 않고 물음표 자리)
const jars = p => { const A2 = grp(p, -4.4, 0, 0); K.bell(A2, {}); K.tiedBalloon(A2, -0.2, 0.36, 0, 0.55); const B2 = grp(p, 2.8, 0, 0); K.bell(B2, {}); torus(B2, 0.34, 0.07, matte(0x8a7f6c), -0.2, 0.43, 0).rotation.x = H;
  return { a: [-4.4, 0, 2.6], b: [2.8, 0, 2.6], q: [2.6, 1.9, 0] }; };
// ── 무게가 다른 두 상자
const crates = p => { const at = {}; desk(p, 8.6, 3.0); [['A', -1.9, 3, 2], ['B', 2.4, 2, 1]].forEach(([k, x, w, d]) => { cube(p, x, 0, 0, w, 1.5, d); for (const y of [0.12, 1.38]) box(p, w + 0.04, 0.16, d + 0.04, matte(0xa8723f), x, y, 0, 0.03); for (const s of [-1, 1]) box(p, 0.18, 1.5, d + 0.05, matte(0xa8723f), x + s * (w / 2 - 0.09), 0.75, 0, 0.03);
    at['l' + k] = [x - w / 2, 0, d / 2]; at['r' + k] = [x + w / 2, 0, d / 2]; at['k' + k] = [x + w / 2, 0, -d / 2]; at['c' + k] = [x, 0.78, d / 2 + 0.05]; at['t' + k] = [x, 1.5, 0]; }); return at; };
const stackBox = p => { desk(p, 6.4, 3.0); cube(p, 0, 0, 0, 2.6, 1.4, 1.4); box(p, 2.62, 0.18, 1.42, matte(0xa8723f), 0, 1.32, 0, 0.03); box(p, 0.3, 1.41, 1.43, matte(0xe8dcc0), 0, 0.71, 0, 0.02);
  return { c: [-0.7, 0.7, 0.75], t: [0, 1.4, 0], side: [1.0, 1.4, 0.4], above: [0, 2.3, 0.7] }; };
// ── 생활 속 네 장면
const wrapBowl = p => { desk(p, 4.4, 3.6); const w = paint(0xf4f1ea, { side: THREE.DoubleSide }); lathe(p, [[0, 0.04], [0.8, 0.04], [0.85, 0.22], [1.35, 0.55], [1.65, 1.1], [1.75, 1.45]], w); hoop(p, 0, 1.45, 0, 1.75, 0.05, w); torus(p, 1.5, 0.035, paint(0x2f6b9f), 0, 0.82, 0).rotation.x = H;
  lathe(p, [[0, 0.1], [0.8, 0.14], [1.3, 0.55], [1.5, 0.95], [0, 0.95]], matte(0xd9903f)); N(5, i => { const a = i * 2.4, r = 1.0 * Math.sqrt(seed(i + 2)); ball(p, r * cos(a), 0.97, r * sin(a), 0.18, 0.06, 0.13, matte(i % 2 ? 0x5f8f3f : 0xf3ecd2)); });
  const pts = []; for (let i = 0; i <= 16; i++) { const r = 1.79 * i / 16; pts.push(new THREE.Vector2(max(0.001, r), 1.52 - 0.46 * (1 - (r / 1.79) ** 2))); } od(mesh(p, new THREE.LatheGeometry(pts, 96), tr(0x9fd0ee, 0.42, { side: THREE.DoubleSide })), 8); od(hoop(p, 0, 1.52, 0, 1.79, 0.03, tr(0x5b8fb0, 0.9)), 9); od(hoop(p, 0, 1.4, 0, 1.77, 0.018, tr(0x5b8fb0, 0.6)), 9);
  for (const r of [0.6, 1.15]) od(hoop(p, 0, 1.52 - 0.46 * (1 - (r / 1.79) ** 2) + 0.005, 0, r, 0.012, flat(0x5b8fb0, { transparent: true, opacity: 0.55 })), 10);
  return { wrap: [0, 1.2, 0.3] }; };
const pushSyr = p => { const s = syringe(p, 0, 0, 0, { v: 0.6, L: 3.0, r: 0.7, marks: true }); hand(p, [0.5, s.handle + 0.36, 0], [0, PI, -0.06], { curl: 0.35, arm: 1.6 }); return { piston: [0.7, s.top, 0], hand: [1.5, s.handle + 0.8, 0] }; };
const coldPet = p => { desk(p, 4.0, 3.2); const prof = [[0.001, 0.02], [0.75, 0.0], [0.92, 0.14], [0.92, 0.7], [0.86, 0.85], [0.92, 1.0], [0.92, 1.5], [0.92, 2.0], [0.92, 2.6], [0.86, 2.8], [0.6, 3.15], [0.3, 3.4], [0.28, 3.75]];
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(prof.map(q => new THREE.Vector2(...q))).getPoints(100), 96), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), r = Math.hypot(X, Z); if (r < 0.05) continue; const th = Math.atan2(X, Z); let k = 1; for (const [t0, y0, amp] of [[0.55, 1.75, 0.72], [-0.8, 1.35, 0.55], [2.8, 1.9, 0.5]]) { let d = th - t0; d = Math.atan2(sin(d), cos(d)); k -= amp * Math.exp(-((d / 0.55) ** 2) - (((Y - y0) / 0.55) ** 2)); } a.setXYZ(i, X * k, Y, Z * k); } g.computeVertexNormals();
  od(mesh(p, g, tr(0xbfe0ee, 0.4, { side: THREE.DoubleSide })), 5); for (const y of [0.45, 2.45]) od(hoop(p, 0, y, 0, 0.93, 0.018, tr(0x7fb0c5, 0.8)), 7); cyl(p, 0.33, 0.33, 0.3, paint(0x2f6b4a), 0, 3.88, 0); hoop(p, 0, 3.66, 0, 0.34, 0.035, paint(0x2f6b4a));
  N(34, i => { const th = -1.3 + 2.6 * seed(i + 3), y = 0.2 + 2.4 * seed(i + 11); let k = 1; for (const [t0, y0, amp] of [[0.55, 1.75, 0.55], [-0.8, 1.35, 0.42]]) k -= amp * Math.exp(-(((th - t0) / 0.55) ** 2) - (((y - y0) / 0.55) ** 2)); od(ball(p, 0.93 * k * sin(th), y, 0.93 * k * cos(th), 0.022 + 0.02 * seed(i), 0.03, 0.012, tr(0xffffff, 0.9)), 8); });
  return { dent: [0.3, 1.75, 0.5] }; };
const upBalloon = p => { party(p, 0, 3.0, 0, 1.25, 0xe4572e, 0); tube(p, [[0, 1.56, 0], [0.18, 1.1, 0.05], [-0.14, 0.6, 0], [0.08, 0.05, 0]], 0.022, matte(0x6b5626)); return { c: [0, 3.0, 1.2], low: [-1.6, 0.4, 0] }; };
// ── 스케이트와 눈썰매
const snowFloor = p => { box(p, 4.4, 0.3, 2.6, matte(0xf2f7fd, { roughness: 0.6 }), 0, -0.05, 0, 0.14); };
const skate = p => { snowFloor(p); const g = grp(p, 0, 0.1, 0); const leather = paint(0x2f6b9f, { roughness: 0.4 }), white = paint(0xf4f1ea), steel = metal(0xd5dbe1, { roughness: 0.18 });
  K.loft(g, [[-1.0, 0.62, 2.25, 0.3], [-0.6, 0.6, 2.32, 0.4], [-0.1, 0.6, 2.2, 0.4], [0.25, 0.6, 1.5, 0.4], [0.75, 0.6, 1.3, 0.4], [1.1, 0.64, 1.05, 0.3], [1.25, 0.72, 0.9, 0.05]], leather);
  box(g, 2.2, 0.14, 0.66, matte(0x33312e), 0.08, 0.56, 0, 0.06); torus(g, 0.36, 0.07, white, -0.55, 2.3, 0).rotation.x = H; for (let i = 0; i < 4; i++) { const x = 0.6 - i * 0.17, y = 1.34 + i * 0.2; line(g, [x, y, -0.32], [x, y, 0.32], white, 0.035); ball(g, x, y - 0.02, 0.37, 0.05, 0.05, 0.03, metal()); }
  for (const x of [-0.7, 0.75]) box(g, 0.16, 0.42, 0.14, steel, x, 0.31, 0, 0.03); tube(g, [[-1.15, 0.08, 0], [0.2, 0.08, 0], [1.05, 0.08, 0], [1.35, 0.18, 0], [1.38, 0.34, 0]], 0.065, steel, { n: 60 });
  return { blade: [1.0, 0.15, 0.1], boot: [-0.6, 1.8, 0.4] }; };
const sled = p => { snowFloor(p); const g = grp(p, 0, 0.1, 0); const red = paint(0xc9593f), wood = matte(0xd9a766);
  for (const z of [-0.62, 0.62]) { tube(g, [[-1.6, 0.1, z], [0, 0.1, z], [1.15, 0.12, z], [1.6, 0.35, z], [1.62, 0.7, z], [1.35, 0.82, z]], 0.09, red, { n: 60 }); for (const x of [-1.1, 0, 1.0]) cyl(g, 0.07, 0.07, 0.6, red, x, 0.42, z); line(g, [-1.4, 0.72, z], [1.4, 0.72, z], red, 0.07); }
  for (let i = 0; i < 5; i++) box(g, 2.9, 0.09, 0.23, wood, -0.05, 0.82, -0.56 + i * 0.28, 0.03); tube(g, [[1.6, 0.6, -0.62], [2.0, 0.35, -0.2], [2.05, 0.2, 0.3], [1.6, 0.6, 0.62]], 0.025, matte(0x8a6a3a), { n: 50 });
  return { base: [0.5, 0.1, 0.72], seat: [-0.8, 0.9, 0.6] }; };
// ── 주사기 속 묶은 풍선, 끝을 막고 당기기
const sealSyr = p => { const s = syringe(p, 0, 0, 0, { v: 0.66, L: 3.4, r: 0.85, marks: true, bal: 0.4 }); hand(p, [0.75, s.handle - 0.36, 0.42], [0, PI, 0.12], { curl: 0.15, arm: 1.5 });
  return { bal: [0.3, 1.2, 0.5], end: [-0.9, 0.2, 0.6], rod: [-0.2, s.handle - 0.9, 0], top: [-0.62, s.handle, 0] }; };
// ── 눈 위의 아이: 장화 / 눈신
const winterKid = (g, S, y, z, o = {}) => { const k = grp(g, 0, y, z); k.scale.setScalar(S); child(k, 0, 0, { shirt: 0xc9543f, hands: [[-0.55, 1.05, 0.15], [0.55, 1.05, 0.15]], ...o });
  const wool = matte(0x2f6b4a, { roughness: 0.95 }); torus(k, 0.2, 0.085, wool, 0, 1.86, 0.04).rotation.x = H - 0.12; box(k, 0.17, 0.52, 0.08, wool, 0.12, 1.6, 0.31, 0.04);
  ball(k, 0, 2.5, -0.02, 0.45, 0.28, 0.45, wool); torus(k, 0.43, 0.06, matte(0x25563b), 0, 2.47, 0.0).rotation.x = H - 0.16; ball(k, 0, 2.82, -0.04, 0.13, 0.13, 0.13, matte(0xf4f1ea)); for (const s of [-1, 1]) ball(k, 0.56 * s, 1.02, 0.16, 0.11, 0.13, 0.1, wool); return k; };
const snowKids = p => { const S = 1.65, fx = 0.2 * S;
  const L = snowBlock(p, -2.45, [{ x: -fx, z: 0.28, rx: 0.32, rz: 0.52, d: 0.42 }, { x: fx, z: 0.06, rx: 0.32, rz: 0.52, d: 0.42 }]);
  winterKid(L, S, -0.38, 0.02, { feet: [[-0.2, 0.08, 0.16], [0.2, 0.08, 0.03]] });
  for (const [x, z] of [[-fx, 0.28], [fx, 0.06]]) { const b = grp(L, x, -0.4, z + 0.08); b.scale.setScalar(0.62); boot(b, 0, 0.04, 0); }
  const R = snowBlock(p, 2.45, [{ x: -0.62, z: 0.2, rx: 0.56, rz: 1.02, d: 0.07 }, { x: 0.62, z: -0.05, rx: 0.56, rz: 1.02, d: 0.07 }]);
  winterKid(R, S, -0.06, 0.02, { feet: [[-0.37, 0.1, 0.1], [0.37, 0.1, -0.04]] });
  const wood = matte(0xb4783f), cord = matte(0x6b4a2c);
  for (const [x, z] of [[-0.62, 0.2], [0.62, -0.05]]) { const o = N(41, i => { const a = i / 40 * 2 * PI, c = cos(a), q = sin(a); return [x + 0.5 * q * (c < 0 ? 0.6 + 0.4 * (1 + c) : 1), 0.03, z + 0.96 * c]; }); tube(R, o, 0.055, wood, { n: 140 }); for (let i = -5; i <= 5; i++) { const zz = z + i * 0.16, w = 0.47 * Math.sqrt(max(0, 1 - (i * 0.16 / 0.96) ** 2)) * (i < 0 ? 0.88 : 1); line(R, [x - w, 0.02, zz], [x + w, 0.02, zz], cord, 0.012); } for (const s of [-1, 0, 1]) line(R, [x + s * 0.22, 0.015, z - 0.82], [x + s * 0.22, 0.015, z + 0.82], cord, 0.012); for (const s of [-0.12, 0.2]) line(R, [x - 0.22, 0.2, z + 0.1 + s], [x + 0.22, 0.2, z + 0.1 + s], matte(0x3a2b22), 0.04); }
  return { boot: [-2.45 - fx - 0.2, 0.1, 0.6], shoe: [3.55, 0.05, 0.4], deep: [-3.3, 0, 0.5], shallow: [1.4, 0, 0.6], a: [-2.45, -1.6, 2.0], b: [2.45, -1.6, 2.0] }; };

export const SCENES = {
  'open': { bleed: true, elev: 0.2, turn: 0, px: 165, view: [15.6, 8.4], look: [0, 2.85, 0], ground: 0.22, build: opener },
  'c1Snow': one(snowKids, { elev: 0.3, turn: -0.2, view: [8.6, 6.6], look: [0, 1.9, 0], px: 210 }),
  'c1Tack': one(c1Tack, { elev: 0.42, turn: -0.12, view: [5.8, 3.6], look: [0, 0.3, 0], px: 230 }),
  'i1Sponge': one(i1Sponge, { elev: 0.22, turn: -0.1, view: [10, 4.6], look: [0, 1.5, 0], px: 190 }),
  'i2Sensor': one(i2Sensor, { elev: 0.1, turn: 0, view: [8.6, 11.6], look: [2.0, 4.55, 0], px: 170 }),
  'i3Bath': one(i3Bath, { elev: 0.1, turn: 0, view: [7.6, 11.4], look: [-0.3, 5.1, 0], px: 170 }),
  'c2Bag': one(c2Bag, { elev: 0.2, turn: 0, view: [10, 5.8], look: [0, 1.2, 0], px: 200 }),
  'c3Ball': one(c3Ball, { elev: 0.3, turn: 0, view: [7.4, 4.2], look: [0, 1.2, 0], px: 220 }),
  'c3Bottle': one(c3Bottle, { elev: 0.14, turn: 0, view: [9, 7], look: [0, 2.8, 0], px: 180 }),
  'sponge-flat': one(spongeShot('flat'), spongeView),
  'sponge-stand': one(spongeShot('stand'), spongeView),
  'sponge-two': one(spongeShot('two'), spongeView),
  'pet-up': one(petShot(false), petView),
  'pet-down': one(petShot(true), petView),
  'tack': one(tackShot, { elev: 0.16, turn: 0.12, view: [7.4, 4.8], look: [0.1, 1.5, 0] }),
  'heel': one(printShot(true), printView),
  'sneaker': one(printShot(false), printView),
  'snow-boot': one(snowShot(false), snowView),
  'snow-ski': one(snowShot(true), snowView),
  'mudboard': one(mudboard, { elev: 0.24, turn: -0.3, view: [8.4, 4.8], look: [0.2, 1.2, 0], bleed: true, ground: 0, px: 180 }),
  'nail-bed': one(nailBedShot, nailView),
  'nail-one': one(nailOne, nailView),
  'tire': one(tire, { elev: 0.16, turn: 0, view: [8, 7], look: [0.4, 2.0, 0], ground: 0, px: 260 }),
  'ball-cut': one(bball, { elev: 0.06, turn: -0.5, view: [5.4, 4.8], look: [0, 2.0, 0] }),
  'vac-before': one(vac(false), vacView),
  'vac-after': one(vac(true), vacView),
  'sensor-60': sensor(60),
  'sensor-50': sensor(50),
  'sensor-40': sensor(40),
  'sensor-30': sensor(30),
  'sensor-20': sensor(20),
  'weight-1': weights(1, 3.2),
  'weight-2': weights(2, 1.6),
  'weight-4': weights(4, 0.8),
  'bubbles': one(column, { elev: 0.06, turn: 0, view: [4.6, 8], look: [0, 3.5, 0], px: 180 }),
  'chips-low': one(mountain(false), mtView),
  'chips-high': one(mountain(true), mtView),
  'rise': one(rise, { elev: 0.08, turn: 0, view: [7, 9.6], look: [0, 4.0, 0], px: 160, bleed: true, ground: 0 }),
  'airbed': one(airbed, { elev: 0.34, turn: -0.3, view: [9.6, 6], look: [0.3, 0.6, 0], px: 170 }),
  'bubblewrap': one(bubblewrap, { elev: 0.5, turn: -0.1, view: [8.4, 5.4], look: [-0.1, 0.5, 0], px: 190 }),
  'spray': one(spray, { elev: 0.16, turn: 0, view: [6.8, 6.8], look: [0.8, 2.7, 0], px: 190 }),
  'diver': one(diver, { elev: 0.12, turn: -0.12, view: [7, 7.8], look: [0, 3.2, 0], px: 190 }),
  'press-before': one(press(0.85), pressView),
  'press-after': one(press(0.42), pressView),
  'bath-0': one(bath(0), bathView),
  'bath-20': one(bath(20), bathView),
  'bath-40': one(bath(40), bathView),
  'bath-60': one(bath(60), bathView),
  'drop-room': one(drop('room', 3.5), dropView),
  'drop-hot': one(drop('hot', 4.4), dropView),
  'drop-ice': one(drop('ice', 2.75), dropView),
  'pipette': one(pipette, { elev: 0.1, turn: -0.1, view: [7.4, 11], look: [0.3, 4.9, 0], px: 160 }),
  'coin': one(coinBottle, { elev: 0.22, turn: 0, view: [8.6, 7], look: [0, 2.3, 0], px: 180 }),
  'fb-hot': fb('warm', 1),
  'fb-cold': fb('ice', 0),
  'pong-dent': one(pong(true), pongView),
  'pong-crack': one(pongCrack, pongView),
  'pong-hot': one(pongHot, { view: [5, 5.4], look: [0, 1.9, 0], elev: 0.3, turn: 0 }),
  'pong-ok': one(pong(false), pongView),
  'wheel-summer': one(season(false), seasonView),
  'wheel-winter': one(season(true), seasonView),
  'fridge': one(fridge(true), fridgeView),
  'burner': one(burner, { elev: 0.08, turn: 0, view: [7, 9.4], look: [0, 3.6, 0], px: 170 }),
  'bowls': one(bowls, { elev: 0.3, turn: 0, view: [7.4, 5.2], look: [0, 1.4, 0], px: 200 }),
  'doll': one(doll, { elev: 0.16, turn: 0, view: [8, 7.4], look: [-0.5, 2.8, 0], px: 180 }),
  'cups': one(cups, { elev: 0.06, turn: 0, view: [10, 8.4], look: [0, 3.8, 0], px: 170 }),
  'candle-before': one(candleCup(false), candleView),
  'candle-after': one(candleCup(true), candleView),
  'montgolfier': one(montgolfier, { elev: 0.1, turn: 0, view: [8, 9], look: [1.1, 4.4, 0], px: 170 }),
  'charles': one(charles, { elev: 0.1, turn: 0.2, view: [8, 9.2], look: [1.1, 4.3, 0], px: 170 }),
  'blocks3': one(blocks3, { elev: 0.34, turn: -0.18, view: [7.6, 3.4], look: [0, 0.8, 0], px: 210 }),
  'balloon-big': one(balloonBig, { elev: 0.08, turn: 0, view: [3.4, 4.4], look: [0, 1.6, 0], px: 230 }),
  'atm-1': one(atm(60, 0), { ...atmView, view: [4.0, 5.8], look: [0, 2.6, 0] }),
  'atm-2': one(atm(30, 1), { ...atmView, view: [4.0, 5.8], look: [0, 2.6, 0] }),
  'atm-3': one(atm(20, 2), { ...atmView, view: [4.0, 5.8], look: [0, 2.6, 0] }),
  'pist-n2': one(pistonPair(2.8, 1, 1.45, 3), pairView),
  'pist-x3': one(pistonPair(2.8, 1, 1.9, 2), pairView),
  'dive': one(dive, { elev: 0.07, turn: -0.08, view: [5.8, 6.1], look: [0, 3.4, 0], px: 210 }),
  'dropper': one(dropper, { elev: 0.1, turn: 0, view: [5.0, 6.4], look: [0.3, 3.2, 0], px: 210 }),
  'flask-hands': one(flaskHands, { ...flaskView, view: [6.4, 8.6], look: [0, 2.5, 0] }),
  'flask-ice': one(flaskIce, flaskView),
  'flask-pair': one(flaskPair, { elev: 0.12, turn: 0, view: [6.8, 5.0], look: [0, 2.8, 0], px: 190 }),
  'lidbox': one(lidBox, { elev: 0.34, turn: -0.15, view: [5.4, 3.6], look: [0, 1.1, 0], px: 210 }),
  'desk-1a': one(deskRig(1, 1.7), deskView),
  'desk-1b': one(deskRig(1, 0.85), deskView),
  'desk-2a': one(deskRig(2, 1.7), deskView),
  'desk-2b': one(deskRig(2, 0.85), deskView),
  'balloons-pump': one(balloonsPump, { elev: 0.16, turn: 0, view: [7.2, 4.2], look: [0.3, 1.7, 0], px: 180 }),
  'tanks': one(tanks, { elev: 0.16, turn: 0, view: [7.6, 3.6], look: [0.3, 1.5, 0], px: 180 }),
  'ice-two': one(onIce, { elev: 0.2, turn: -0.08, view: [7.6, 3.6], look: [0, 1.0, 0], px: 180 }),
  'ice-stand': one(standing, { elev: 0.2, turn: -0.3, view: [2.6, 3.2], look: [0, 1.2, 0], px: 230 }),
  'blower': one(blower, { elev: 0.08, turn: 0, view: [3.8, 2.9], look: [0.1, 1.7, 0], px: 230 }),
  'strap-thin': one(carrier(false), carrierView),
  'strap-wide': one(carrier(true), carrierView),
  'packs': one(packs, { elev: 0.34, turn: -0.1, view: [7.6, 3.4], look: [0, 0.7, 0], px: 180 }),
  'jars': one(jars, { elev: 0.17, turn: 0, view: [13, 4.8], look: [0, 2.1, 0], px: 170 }),
  'crates': one(crates, { elev: 0.42, turn: -0.22, view: [7, 3], look: [0.1, 0.8, 0], px: 200 }),
  'stackbox': one(stackBox, { elev: 0.3, turn: -0.2, view: [5.6, 3.8], look: [0, 1.2, 0], px: 220 }),
  'wrapbowl': one(wrapBowl, { elev: 0.38, turn: 0, view: [4.6, 3.2], look: [0, 0.8, 0], px: 220 }),
  'push-syr': one(pushSyr, { elev: 0.12, turn: 0, view: [6.2, 7.8], look: [0.6, 3.3, 0], px: 170 }),
  'cold-pet': one(coldPet, { elev: 0.2, turn: 0, view: [3.8, 4.4], look: [0, 1.9, 0], px: 220 }),
  'up-balloon': one(upBalloon, { elev: 0.04, turn: 0, view: [3.6, 4.6], look: [0, 2.2, 0], px: 200 }),
  'skate': one(skate, { elev: 0.26, turn: -0.3, view: [3.8, 3.0], look: [0, 1.1, 0], px: 220 }),
  'sled': one(sled, { elev: 0.34, turn: -0.4, view: [4.2, 2.8], look: [0.1, 0.6, 0], px: 210 }),
  'seal-syr': one(sealSyr, { elev: 0.12, turn: 0, view: [6.8, 10.2], look: [0.4, 4.3, 0], px: 180 }),
  'stand': one(floorKid, { elev: 0.2, turn: -0.3, view: [2.4, 3.4], look: [0, 1.3, 0], px: 230 }),
};
