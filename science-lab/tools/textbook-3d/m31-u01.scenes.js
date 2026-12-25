// 중3-1 1단원 「화학 반응의 규칙성」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 글자·화살표를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as W from './parts-water.js';
import * as G from './parts-gas.js';
import * as M from './parts-m31-u01.js';
import { candle, lamp, glove, fire } from './parts-s62-u02.js';
import { zipbag } from './parts-m11-u04.js';
import { person } from './parts-s62-u04.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, mesh, lathe } = P;
const { ball, seed, cloud, beaker, pool } = W;
const { N, tr, flat, od, hush, hoop, vessel, rnd, rod, BOLT, bolt, nutFlat } = M;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.22, px: 200, view: [9, 8], look: [0, 1.6, 0], ground: 0.22, ...o, build });
const small = (p, x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); return g; };
const plus = (a, x, y, z) => [a[0] + x, a[1] + y, a[2] + z];
const tile = (p, w, d, c = 0xf1ece0, h = 0.14) => { box(p, w, h, d, matte(c, { roughness: 0.6 }), 0, h / 2, 0, 0.05); return h; };

// ── 전자저울 위의 실험. 모두 같은 각도, 같은 배율
const onScale = (fill, o = {}) => one(p => {
  const s = M.digital(p, 0, 0, o);
  const at = fill(grp(p, 0, s.top, -0.12), s.top) || {};
  return { lcd: s.lcd, lcdL: s.lcdL, lcdR: s.lcdR, lcdT: s.lcdT, lcdB: s.lcdB, pan: [-1.4, s.top, 0.9], ...at };
}, { view: [8.4, 8.6], look: [0, 2.3, 0], px: 180, ground: 0.24 });

const inBottle = (g, level, color, o) => { od(lathe(g, [[0, 0.16], [0.45, 0.12], [0.72, 0.05], [0.9, 0.08], [0.95, 0.2], [0.95, level], [0, level]], tr(color, o, { side: THREE.DoubleSide })), 2); od(cyl(g, 0.95, 0.95, 0.012, tr(0xf2fafd, 0.85), 0, level, 0), 3); };
const precSep = (g, y) => {
  const b = M.pbottle(g, 0, 0, 0); inBottle(b.g, 0.95, 0x93cdea, 0.56);
  M.vial(b.g, 0.34, 0.14, 0.12, { tilt: -0.09, liq: 0.62, color: 0x86c6e8, o: 0.72 });
  return { cap: [0, y + 3.5, 0], inner: [0.45, y + 1.7, 0.4], outer: [-0.55, y + 0.6, 0.8], bottle: [-1.0, y + 1.9, 0], right: [1.0, y + 1.6, 0] };
};
const precMix = (g, y) => {
  const b = M.pbottle(g, 0, 0, 0);
  M.sludge(b.g, 0, 0.14, 0, 0.89, { h: 0.42, haze: 0.5 });
  inBottle(b.g, 1.3, 0x86c2e8, 0.56);
  M.vial(b.g, 0.62, 0.55, 0.1, { tilt: 0.62, liq: 0, r: 0.25 });
  return { cap: [0, y + 3.5, 0], precipitate: [-0.45, y + 0.4, 0.8], inner: [-0.25, y + 1.9, 0.3], bottle: [-1.0, y + 2.0, 0] };
};
// 마개 막은 유리병
const jarBottle = g => { const q = grp(g); G.vessel(q, [[0.001, 0.03], [0.95, 0.03], [1.04, 0.12], [1.04, 2.35], [0.94, 2.62], [0.58, 2.92], [0.55, 3.3], [0.64, 3.4]], { o: 0.14, lip: 0.04 }); od(tube(q, [[-0.76, 0.35, 0.73], [-0.76, 2.2, 0.73]], 0.035, tr(0xffffff, 0.8)), 10); M.rubberCork(q, 0, 3.37, 0, 0.56); return q; };
const inJar = (g, level, color, o) => { od(lathe(g, [[0, 0.08], [0.96, 0.08], [1.0, 0.16], [1.0, level], [0, level]], tr(color, o, { side: THREE.DoubleSide })), 2); od(cyl(g, 1.0, 1.0, 0.012, tr(0xf2fafd, 0.85), 0, level, 0), 3); };
const jarSep = (g, y) => { const b = jarBottle(g); inJar(b, 0.95, 0x93cdea, 0.56); M.vial(b, 0.34, 0.08, 0.12, { tilt: -0.09, liq: 0.62, color: 0x86c6e8, o: 0.72, r: 0.29 }); return { cap: [0, y + 3.7, 0], inner: [0.45, y + 1.7, 0.4], outer: [-0.55, y + 0.55, 0.9], bottle: [-1.04, y + 1.8, 0] }; };
const jarMix = (g, y) => { const b = jarBottle(g); M.sludge(b, 0, 0.09, 0, 0.97, { h: 0.44, haze: 0.54 }); inJar(b, 1.35, 0x86c2e8, 0.56); M.vial(b, 0.66, 0.5, 0.1, { tilt: 0.62, liq: 0, r: 0.27 }); return { cap: [0, y + 3.7, 0], precipitate: [-0.45, y + 0.4, 0.9], inner: [-0.2, y + 1.9, 0.3], bottle: [-1.04, y + 2.0, 0] }; };
const shells = (g, y0, r, n, s, k = 1) => N(n, i => { const a = i * 2.39996, q = r * sqrt((i + 0.5) / n); M.shell(g, q * cos(a), y0 + 0.1 + 0.1 * rnd(i + k), q * sin(a), s * (0.8 + 0.4 * rnd(i)), i + k); });
const gasBottle = mode => (g, y) => {
  const b = M.pbottle(g, mode === 'open' ? -0.3 : 0, 0, 0, { cap: mode !== 'open' });
  const run = mode !== 'sep';
  shells(b.g, 0.14, 0.6, 9, 0.36, 3);
  if (!run) M.vial(b.g, 0.45, 0.32, 0.2, { tilt: -0.08, liq: 0.6, color: 0xcfe8f4, o: 0.55 });
  else { inBottle(b.g, 1.05, 0xd5ecf6, 0.34); M.vial(b.g, 0.62, 0.5, 0.1, { tilt: 0.62, liq: 0, r: 0.25 }); M.bubbles(b.g, 0, 0.25, 1.02, 0, 0.75, mode === 'open' ? 60 : 110, 0.05); N(34, i => { const a = i * 2.39996, q = 0.86 * sqrt(rnd(i + 5)), s = 0.04 + 0.05 * rnd(i); od(ball(b.g, q * cos(a), 1.08, q * sin(a), s, s, s, tr(0xffffff, 0.82)), 4); }); }
  let capAt = [0, y + 3.5, 0];
  if (mode === 'open') { M.screwCap(g, 1.22, 0.06, 0.65); capAt = [1.22, y + 0.35, 0.65]; }
  return { cap: capAt, mouth: [mode === 'open' ? -0.3 : 0, y + 3.35, 0], bubbles: [-0.5, y + 0.8, 0.8], shell: [-0.2, y + 0.3, 0.9], inner: [0.4, y + 1.8, 0.3], bottle: [-1.0, y + 2.0, 0] };
};
const flaskEgg = open => (g, y) => {
  shells(g, 0.06, 0.78, 11, 0.42, 8);
  M.erlen(g, 0, 0, 0, { level: 1.05, color: 0xa9d9f0, o: 0.42, marks: false });
  M.bubbles(g, 0, 0.25, 1.02, 0, 0.85, 130, 0.052);
  N(40, i => { const a = i * 2.39996, q = 0.92 * sqrt(rnd(i + 5)), s = 0.04 + 0.055 * rnd(i); od(ball(g, q * cos(a), 1.08, q * sin(a), s, s, s, tr(0xffffff, 0.82)), 4); });
  if (!open) M.rubberCork(g, 0, 3.05, 0);
  return { mouth: [0, y + 3.15, 0], cork: [0, y + 3.3, 0], bubbles: [-0.55, y + 0.85, 0.8], shell: [0.3, y + 0.25, 1.1], side: [1.0, y + 1.3, 0] };
};
const beakerL = (g, x, level, color, o) => { const b = beaker(g, x, 0, 0, { r: 0.82, h: 2.1 }); if (level) pool(b, 0.76, 0.06, level, { color, top: 0xf2fafd, opacity: o }); return b; };
const silver = after => (g, y) => {
  if (!after) { beakerL(g, -1.02, 1.05, 0x8fcbea, 0.5); beakerL(g, 1.02, 1.05, 0x8fcbea, 0.5); }
  else { const b = beaker(g, -1.02, 0, 0, { r: 0.82, h: 2.1 }); M.sludge(b, 0, 0.07, 0, 0.75, { h: 0.48, haze: 0.95 }); pool(b, 0.76, 0.06, 1.85, { color: 0x86c2e8, top: 0xf2fafd, opacity: 0.52 }); beakerL(g, 1.02, 0, 0, 0); }
  return { a: [-1.02, y + 2.25, 0], b: [1.02, y + 2.25, 0], aIn: [-1.02, y + 0.6, 0.8], bIn: [1.02, y + 0.6, 0.8] };
};
const candleJar = lit => (g, y) => {
  candle(g, 0, 0.04, 0, { h: 1.25, r: 0.3, plate: 0.62, s: 1, lit, fh: 0.75, glow: 0.55 });
  vessel(g, [[0.001, 0.02], [1.18, 0.02], [1.3, 0.14], [1.3, 2.9], [1.2, 3.12], [0.98, 3.25], [0.96, 3.48]], { o: 0.14, lip: 0.04 });
  od(tube(g, [[-0.95, 0.3, 0.9], [-0.95, 2.8, 0.9]], 0.04, tr(0xffffff, 0.75)), 10);
  for (const q of [3.32, 3.42]) od(hoop(g, 0, q, 0, 0.99, 0.02, tr(0x7fb0c5, 0.9)), 9);
  const m = metal(0xbfc6cd, { roughness: 0.34 });
  cyl(g, 1.05, 1.05, 0.34, m, 0, 3.6, 0); torus(g, 1.05, 0.035, m, 0, 3.45, 0).rotation.x = H; torus(g, 1.0, 0.04, m, 0, 3.77, 0).rotation.x = H;
  N(48, i => { const a = i * 2 * PI / 48; line(g, [1.055 * cos(a), 3.5, 1.055 * sin(a)], [1.055 * cos(a), 3.72, 1.055 * sin(a)], metal(0x9aa2aa), 0.016); });
  return { lid: [0, y + 3.8, 0], flame: [0.05, y + 2.05, 0.1], candle: [0.32, y + 0.8, 0.3], jar: [-1.3, y + 1.8, 0] };
};

// ── 윗접시저울과 강철솜
const steelBal = tilt => one(p => M.upperPan(p, 0, 0, { tilt, left: (g, y) => M.steelWool(g, 0, y, 0, { a: 0.95, b: 0.5, c: 0.82, k: 3 }), right: (g, y) => M.steelWool(g, 0, y, 0, tilt ? { a: 0.92, b: 0.44, c: 0.8, k: 9, burnt: 1 } : { a: 0.95, b: 0.5, c: 0.82, k: 9 }) }), { elev: 0.24, turn: 0, view: [9.4, 5], look: [0, 1.5, 0], px: 190 });
const V3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const burning = (g, y) => {
  M.evapDish(g, 0, 0, 0, 1.3);
  M.steelWool(g, 0, 0.12, 0, { a: 0.95, b: 0.55, c: 0.82, k: 14, glow: 0.3, burnt: 0.5 });
  M.glow(g, 0.1, 0.85, 0.95, 2.6, 0xff8a1f, 0.42, 11);
  N(5, i => M.glow(g, -0.6 + i * 0.3, 0.7 + 0.35 * rnd(i), 0.75, 0.5, 0xffb03a, 0.85, 12));
  N(70, i => { const a = rnd(i) * 2 * PI, q = 0.3 + 1.3 * rnd(i + 5), up = 0.3 + 1.5 * rnd(i + 9); const from = [0.5 * cos(a), 0.85, 0.45 * sin(a)], to = [from[0] * (1 + q), from[1] + up, from[2] * (1 + q * 0.5)]; const d = to.map((v, j) => v - from[j]), s = from.map((v, j) => v + d[j] * 0.7); hush(line(g, s, to, flat(i % 3 ? 0xff9d1f : 0xffc53a), 0.007)); if (i % 3 === 0) hush(ball(g, ...to, 0.015, 0.015, 0.015, flat(0xffb02a))); const m = V3(from, to, 0.45); hush(line(g, m, V3(from, to, 0.6), flat(0xffd257), 0.008)); });
  return { wool: [0, y + 0.7, 0.9], spark: [0.9, y + 2.0, 0], dish: [-1.3, y + 0.4, 0.3] };
};

const woolDish = burnt => (g, y) => {
  M.evapDish(g, 0, 0, 0, 1.3);
  M.steelWool(g, 0, 0.12, 0, { a: 0.95, b: 0.55, c: 0.82, k: 14, burnt: burnt ? 1 : 0 });
  return { wool: [0, y + 0.7, 0.9], dish: [-1.3, y + 0.4, 0.3] };
};

// ── 마그네슘
const night = (p, a = '#465463', b = '#151b22') => { p.parent.background = M.canvasTex(512, 512, (c, w, h) => { const r = c.createRadialGradient(w * 0.52, h * 0.45, 20, w / 2, h / 2, w * 0.75); r.addColorStop(0, a); r.addColorStop(1, b); c.fillStyle = r; c.fillRect(0, 0, w, h); }); };
const bench = (p, y = 0) => { box(p, 24, 0.5, 7, matte(0x3a3f45, { roughness: 0.55 }), 0, y - 0.25, 0, 0.06); N(500, i => ball(p, (rnd(i) - 0.5) * 20, y + 0.001, (rnd(i + 3) - 0.5) * 6, 0.02, 0.004, 0.02, matte(i % 2 ? 0x565d64 : 0x2a2e33))); };
const mgBurn = p => {
  night(p); bench(p, 0);
  box(p, 4.6, 0.14, 3.0, matte(0xa9a59c, { roughness: 0.9 }), 0.9, 0.07, 0, 0.04);
  M.evapDish(p, 1.0, 0.14, 0, 1.5); M.ash(p, 1.0, 0.26, 0, { n: 70, rx: 0.8, rz: 0.55, s: 0.12 });
  M.ribbon(p, [[0.12, 3.42, 0], [0.42, 3.12, 0.02], [0.66, 2.86, 0.0], [0.86, 2.6, 0.02]], { w: 0.24 });
  M.ribbon(p, [[0.86, 2.6, 0.02], [1.0, 2.34, 0], [1.02, 2.1, 0]], { w: 0.22, mat: matte(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.8 }) });
  M.tongs(p, [0.16, 3.38, 0], [-1, 0.32, 0.12], { len: 3.6 });
  M.mgFlame(p, 1.04, 2.14, 0.1, 0.95);
  N(12, i => M.ash(p, 1.05 + (rnd(i) - 0.5) * 0.6, 0.65 + i * 0.09, 0.1, { n: 1, rx: 0, rz: 0, s: 0.035, k: i }));
  return { flame: [1.04, 2.14, 0.3], ribbon: [0.5, 3.06, 0.1], tongs: [-1.6, 3.95, 0.2], ash: [0.6, 0.45, 0.8], dish: [2.4, 0.55, 0.3] };
};
const onTile = build => p => { const y = tile(p, 4.2, 2.8); return build(p, y); };
const mgView = { elev: 0.6, turn: 0, view: [5, 3.8], look: [0, 0.3, 0], px: 240 };
const mgRaw = (p, y) => { M.ribbon(p, [[-1.55, y + 0.14, 0.25], [-0.8, y + 0.06, -0.15], [0, y + 0.1, -0.2], [0.8, y + 0.06, 0.15], [1.55, y + 0.16, 0.05]], { w: 0.34 }); return { ribbon: [0, y + 0.1, -0.1] }; };
const mgBent = (p, y) => { M.ribbon(p, [[-1.6, y + 0.08, 0.5], [-0.8, y + 0.08, 0.2], [0.25, y + 0.14, -0.6], [0.85, y + 0.22, 0.0], [0.3, y + 0.3, 0.65], [-0.4, y + 0.36, 0.1], [0.1, y + 0.16, -0.45], [0.9, y + 0.1, -0.35], [1.6, y + 0.08, 0.3]], { w: 0.3, n: 260, side: [0, 0.2, 1] }); return { loop: [0.25, y + 0.3, 0.6] }; };
const mgAshOn = (p, y) => { M.evapDish(p, 0, y, 0, 1.25); M.ash(p, 0, y + 0.1, 0, { n: 75, rx: 0.8, rz: 0.6, s: 0.13 }); return { ash: [0, y + 0.45, 0.2] }; };

// ── 도가니
const cuView = { elev: 0.62, turn: 0, view: [4.2, 3.6], look: [0, 0.65, 0], px: 250 };
const cruc = fill => p => { const y = tile(p, 3.2, 2.6); M.crucible(p, 0, y, 0, { r: 1.05, h: 1.1, fill }); return { in: [0, y + 0.55, 0.2], rim: [1.05, y + 1.1, 0], body: [-0.7, y + 0.4, 0.8] }; };
const copper = g => M.heap(g, 0xb35a36, { r: 0.72, y: 0.4, h: 0.34, k: 2, shine: true });
const oxide = g => M.heap(g, 0x23201f, { r: 0.72, y: 0.4, h: 0.34, k: 5 });
const white = g => { M.heap(g, 0xf8f7f2, { r: 0.58, y: 0.36, h: 0.3, k: 7, n: 500, s: 0.05 }); N(16, i => { const a = i * 2.4, q = 0.42 * sqrt((i + 0.5) / 16); const m = mesh(g, new THREE.DodecahedronGeometry(0.11, 0), matte(0xfbfaf6, { flatShading: true, emissive: 0x777a80, emissiveIntensity: 0.22 }), q * cos(a), 0.66 - q * 0.45, q * sin(a)); m.rotation.set(i, i * 2, 0); }); };
const heating = (fill, o = {}) => p => {
  const h = M.tripodStand(p, 0, 0, { h: 2.75, r: 1.3 });
  M.clayTriangle(p, 0, h + 0.1, 0, { r: 0.66 });
  M.crucible(p, 0, h + 0.02, 0, { r: 0.9, h: 1.0, fill: g => { const q = grp(g, 0, 0.06, 0); q.scale.set(0.82, 1.15, 0.82); fill(q); } });
  lamp(p, 0, 0, 0, { s: 0.92, fh: 0.95, glow: 0.4 });
  return { sample: [0, h + 0.75, 0.3], crucible: [-0.9, h + 0.6, 0.3], mouth: [0, h + 1.15, 0], flame: [0, 2.2, 0.2], lamp: [0.9, 0.5, 0.4], tripod: [1.45, 1.4, 0.3] };
};
const heatView = { elev: 0.5, turn: -0.15, view: [5.4, 6.2], look: [0, 2.2, 0], px: 180 };
const mgOpen = p => {
  night(p); bench(p, 0);
  const h = M.tripodStand(p, 0, 0, { h: 2.6, r: 1.3 });
  M.clayTriangle(p, 0, h + 0.1, 0, { r: 0.66 });
  M.crucible(p, 0, h + 0.02, 0, { r: 0.95, h: 1.0, fill: g => { M.ash(g, 0, 0.3, 0, { n: 30, rx: 0.5, rz: 0.45, s: 0.13 }); M.ribbon(g, [[-0.4, 0.55, 0.1], [-0.1, 0.72, -0.1], [0.2, 0.66, 0.15], [0.45, 0.8, 0]], { w: 0.2 }); } });
  lamp(p, 0, 0, 0, { s: 0.88, fh: 0.9, glow: 0.45 });
  M.mgFlame(p, 0.2, h + 1.25, 0.2, 0.72);
  return { flame: [0.2, h + 1.25, 0.4], crucible: [-0.95, h + 0.55, 0.3], ash: [-0.25, h + 0.9, 0.3], lamp: [0.9, 0.5, 0.4] };
};

// ── 볼트와 너트
const boltView = o => ({ elev: 0.95, turn: 0, px: 200, ground: 0.26, look: [0, 0.3, 0], ...o });
const scatter = list => p => {
  const out = {}; let nb = 0, nn = 0;
  for (const [k, x, z, a = 0] of list) { if (k === 'b') { bolt(p, x, z, { turn: a }); out['b' + (++nb)] = [x, 0.55, z]; } else { nutFlat(p, x, z, a); out['n' + (++nn)] = [x, 0.4, z]; } }
  return out;
};
const comp = n => p => { bolt(p, 0, 0, { nuts: n }); return { head: [-0.8, 0.7, 0], tip: [0.95, 0.4, 0], nut: [0.55, 0.75, 0], mid: [0, 0.4, 0] }; };
const compView = boltView({ elev: 0.55, turn: -0.2, view: [3.2, 2], px: 320 });
const bnGroup = p => {
  [[-1.75, -0.75], [0.6, -0.75], [-1.75, 0.6]].forEach(([x, z], i) => bolt(p, x, z, { nuts: 2, turn: [0.08, -0.06, 0.04][i] }));
  nutFlat(p, 0.35, 0.65, 0.3); nutFlat(p, 1.45, 0.55, 1.0);
  return { a: [-1.75, 0.75, -0.75], b: [0.6, 0.75, -0.75], c: [-1.75, 0.75, 0.6], left1: [0.35, 0.4, 0.65], left2: [1.45, 0.4, 0.55], left: [0.9, 0.4, 0.6] };
};

// ── 실린더
const cylView = { elev: 0.16, turn: 0, view: [5.2, 6.8], look: [0, 2.75, 0], px: 160 };
const cells = (v, o = {}) => one(p => M.pistonCyl(p, 0, 0, { v, cells: 4, unit: 1.0, ...o }), cylView);
const volView = { elev: 0.16, turn: 0, view: [5.2, 6.8], look: [0, 2.8, 0], px: 160 };
const vol = ml => one(p => { const o = M.pistonCyl(p, 0, 0, { v: ml / 10, cells: 7, unit: 0.6, minor: 2 }); for (let i = 0; i <= 7; i++) o['m' + i * 10] = o['t' + i]; return o; }, volView);
const volQ = p => {
  const o = M.pistonCyl(p, 0, 0, { v: 7, cells: 7, unit: 0.6, hide: true });
  od(mesh(p, new THREE.CylinderGeometry(0.965, 0.965, 4.6, 64, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xe3ebf0, roughness: 0.6, transparent: true, opacity: 0.96 })), 14).position.y = 0.34 + 2.35;
  return { gas: [0, 2.7, 0.98] };
};
const eudio = p => {
  const unit = 0.066, top = 6.3, Y = ml => top - 0.3 - ml * unit, wl = Y(40);
  G.trough(p, 0, 0, { w: 3.6, d: 2.6, h: 1.6, level: 1.25 });
  const g = grp(p, 0, 0, 0), R = 0.46;
  od(cyl(g, R - 0.04, R - 0.04, wl - 0.5, tr(0x6fc3e8, 0.55), 0, (wl + 0.5) / 2, 0), 4); od(cyl(g, R - 0.04, R - 0.04, 0.015, tr(0xd9f2fc, 0.95), 0, wl, 0), 5);
  vessel(g, [[0.001, top + 0.14], [R * 0.6, top + 0.1], [R * 0.92, top - 0.02], [R, top - 0.22], [R, 0.45], [R + 0.07, 0.36]].reverse(), { o: 0.13, rim: false, t: 0.02, side: 0.85, n: 9 });
  od(hoop(g, 0, 0.38, 0, R + 0.06, 0.035, tr(0x6c9fb8, 0.95)), 11);
  od(tube(g, [[-R * 0.72, 0.9, R * 0.7], [-R * 0.72, top - 0.4, R * 0.7]], 0.025, tr(0xffffff, 0.75)), 12);
  const ink = matte(0x233f52), out = {};
  for (let ml = 0; ml <= 60; ml += 2) { const big = ml % 10 === 0, a0 = big ? 0.15 : ml % 5 === 0 ? 0.45 : 0.55; od(tube(g, N(8, i => { const a = a0 + (0.95 - a0) * i / 7; return [sin(a) * (R + 0.012), Y(ml), cos(a) * (R + 0.012)]; }), big ? 0.016 : 0.01, ink), 13); if (big) out['m' + ml] = [sin(0.95) * R, Y(ml), cos(0.95) * R]; }
  const pt = metal(0xd6d9dd, { roughness: 0.25 });
  for (const k of [-1, 1]) { line(g, [k * 0.075, top - 0.03, 0], [k * 0.075, top + 0.42, 0], pt, 0.026); ball(g, k * 0.075, top - 0.03, 0, 0.035, 0.035, 0.035, pt); tube(g, [[k * 0.075, top + 0.4, 0], [k * 0.3, top + 0.75, 0], [k * 0.4 + 1.2, top + 0.45, -0.1], [2.1, 3.2, -0.2], [2.6 + k * 0.14, 1.35, 0.2], [2.95 + k * 0.22, 0.75, 0.45]], 0.04, matte(k < 0 ? 0x2b313a : 0xc0392b, { roughness: 0.5 }), { n: 120 }); }
  ball(g, 0, top - 0.06, 0, 0.022, 0.045, 0.022, flat(0xffe27a)); M.glow(g, 0, top - 0.06, 0.1, 0.55, 0xffd23a, 0.8, 14);
  box(p, 1.35, 0.7, 1.0, paint(0x39434c), 2.95, 0.37, 0.45, 0.12); cyl(p, 0.2, 0.22, 0.2, paint(0xd23b2f), 2.72, 0.8, 0.55); torus(p, 0.22, 0.028, metal(), 2.72, 0.73, 0.55).rotation.x = H; ball(p, 3.35, 0.73, 0.75, 0.07, 0.05, 0.07, paint(0x6fbf4a));
  const m = metal(0x9aa5af), dk = paint(0x46534c);
  box(p, 1.9, 0.2, 2.2, dk, -2.9, 0.1, -0.2, 0.06); cyl(p, 0.085, 0.085, 6.9, m, -2.9, 3.6, -0.2); ball(p, -2.9, 7.08, -0.2, 0.1, 0.1, 0.1, m);
  for (const y of [5.6]) { box(p, 0.36, 0.42, 0.36, dk, -2.9, y, -0.2, 0.07); const kn = cyl(p, 0.11, 0.11, 0.2, paint(0x2b313a), -2.9, y, 0.08); kn.rotation.x = H; rod(p, [-2.9, y, -0.2], [-0.95, y, -0.06], 0.065, m); for (const k of [-1, 1]) tube(p, [[-0.95, y, -0.06], [-0.55, y, k * (R + 0.1)], [0, y, k * (R + 0.06)], [0.34, y, k * (R - 0.02)]], 0.055, matte(0x8a5a35), { n: 40 }); }
  return { ...out, spark: [0, top - 0.06, 0.4], electrode: [0.08, top + 0.4, 0], gas: [-0.1, Y(22), R], water: [-0.2, wl - 0.4, R], trough: [-1.8, 0.7, 1.3], igniter: [2.95, 0.75, 1.0], wire: [2.1, 3.2, -0.2], clamp: [-1.9, 5.6, 0] };
};

// ── 생활 속 발열·흡열
const fabric = () => M.speck('#f4efe2', ['#e6dfcc', '#ffffff', '#dcd5c2'], { n: 5000, r: 2 });
const warmer = p => {
  const b = M.pouch(p, 0, 0, 0, { w: 3.4, d: 2.5, puff: 0.34, color: 0xe9dcbb, map: fabric() });
  N(120, i => { const u = ((i % 12) - 5.5) / 8.4, v = (Math.floor(i / 12) - 4.5) / 6.6; const q = b.pt(u, v, 1); ball(p, q[0], q[1] + 0.006, q[2], 0.018, 0.008, 0.018, matte(0xb9b19c)); });
  return { pack: [0, 0.4, 0], edge: [1.6, 0.1, 0.6] };
};
const coldPack = p => {
  const w = 3.4, d = 2.5;
  const b = M.pouch(p, 0, 0, 0, { w, d, puff: 0.36, color: 0x8fcdee, map: M.speck('#ffffff', ['#d7eef9', '#ffffff', '#c4e4f5'], { n: 900, r: 9 }), emboss: false });
  for (const u of [-0.82, 0.82]) for (let i = -8; i <= 8; i++) { const q = b.pt(u + 0.1 * Math.sign(u), i * 0.11, 1); box(p, 0.16, 0.025, 0.05, paint(0x2f7fb8), q[0], q[1] + 0.012, q[2], 0.01); }
  const c = b.pt(0, -0.05, 1);
  const flake = grp(p, c[0], c[1] + 0.03, c[2]);
  for (let i = 0; i < 6; i++) { const a = i * PI / 3, q = (r, da = 0) => [cos(a + da) * r, 0, sin(a + da) * r]; const m = paint(0xffffff); line(flake, [0, 0, 0], q(0.55), m, 0.03); line(flake, q(0.3), q(0.45, 0.24), m, 0.022); line(flake, q(0.3), q(0.45, -0.24), m, 0.022); }
  N(46, i => { const u = (rnd(i) * 2 - 1) * 0.72, v = (rnd(i + 30) * 2 - 1) * 0.68; if (Math.abs(u) < 0.36 && Math.abs(v + 0.05) < 0.45) return; const q = b.pt(u, v, 1), s = 0.03 + 0.045 * rnd(i + 60); const m = W.drop(p, q[0], q[1] + s * 0.2, q[2], s, { flat: 0.6 }); m.rotation.x = -H; });
  return { pack: [0, 0.45, 0], edge: [1.6, 0.1, 0.6] };
};
const packView = { elev: 0.72, turn: -0.16, view: [4.6, 3.6], look: [0, 0.2, 0], px: 240 };
const lunch = p => {
  const W2 = 4.4, D = 2.4, kraft = matte(0xb98a52, { roughness: 0.85 }), inK = matte(0xd9c29a), foil = metal(0xd3d8dd, { roughness: 0.34 });
  box(p, W2, 0.16, D, kraft, 0, 0.08, 0, 0.04);
  box(p, W2, 2.2, 0.14, kraft, 0, 1.18, -D / 2, 0.04);
  for (const k of [-1, 1]) box(p, 0.14, 2.2, D, kraft, k * (W2 / 2 - 0.06), 1.18, 0, 0.04);
  box(p, W2 - 0.3, 2.04, 0.03, inK, 0, 1.18, -D / 2 + 0.09, 0.005);
  od(box(p, W2 - 0.28, 0.62, D - 0.16, tr(0x6fc3e8, 0.42), 0, 0.48, 0.0, 0.03), 4);
  od(box(p, W2 - 0.28, 0.012, D - 0.16, tr(0xd9f2fc, 0.8), 0, 0.8, 0, 0.004), 5);
  const bag = M.pouch(p, 0, 0.16, 0.05, { w: 3.5, d: 1.8, puff: 0.2, map: fabric() });
  N(60, i => { const u = ((i % 12) - 5.5) / 8.4, v = (Math.floor(i / 12) - 2) / 3.6; const q = bag.pt(u, v, 1); ball(p, q[0], q[1] + 0.166, q[2] + 0.05, 0.022, 0.008, 0.022, matte(0x9a917c)); });
  M.bubbles(p, 0, 0.3, 0.85, 0.75, 1.5, 70, 0.06);
  box(p, W2 - 0.34, 0.08, D - 0.2, foil, 0, 1.05, 0, 0.02);
  const tray = grp(p, 0, 1.08, 0);
  box(tray, W2 - 0.5, 0.08, D - 0.36, paint(0x2f3338), 0, 0.04, 0, 0.03);
  box(tray, W2 - 0.5, 0.6, 0.07, paint(0x2f3338), 0, 0.32, -(D - 0.36) / 2, 0.02);
  for (const x of [-(W2 - 0.5) / 2, 0.25, (W2 - 0.5) / 2]) box(tray, 0.07, 0.6, D - 0.36, paint(0x2f3338), x, 0.32, 0, 0.02);
  const rice = matte(0xfbf9f1, { roughness: 0.8 });
  const cx = -0.86; N(900, i => { const a = i * 2.39996, q = sqrt((i + 0.5) / 900); const x = cx + q * cos(a) * 1.0, z = q * sin(a) * 0.9, y = 0.1 + 0.46 * (1 - q * q) + 0.03 * rnd(i); const b = ball(tray, x, y, z, 0.09, 0.052, 0.055, rice); b.rotation.set(rnd(i) - 0.5, rnd(i + 2) * 6, rnd(i + 3) - 0.5); });
  ball(tray, cx, 0.1, 0, 0.92, 0.38, 0.85, rice);
  N(40, i => ball(tray, cx + (rnd(i + 1) - 0.5) * 0.9, 0.56 - 0.1 * rnd(i), (rnd(i + 2) - 0.5) * 0.8, 0.028, 0.016, 0.028, matte(0x23262a)));
  N(9, i => { const x = 0.62 + (i % 3) * 0.36, z = -0.6 + Math.floor(i / 3) * 0.2; box(tray, 0.34, 0.24, 0.3, matte(i % 2 ? 0x8a4a24 : 0x9c5a2c, { roughness: 0.5 }), x, 0.2 + 0.09 * rnd(i), z, 0.1).rotation.y = rnd(i); });
  N(26, i => { const x = 0.55 + rnd(i) * 1.0, z = 0.15 + rnd(i + 7) * 0.6; const b = box(tray, 0.26, 0.1, 0.12, paint([0xe8862a, 0x4f8a38, 0xd84a2f, 0xf0c23a][i % 4]), x, 0.14 + 0.2 * rnd(i + 3), z, 0.045); b.rotation.set(rnd(i + 1) - 0.5, rnd(i + 2) * 6, 0); });
  steamPuffs(p);
  tube(p, [[1.7, 0.36, 0.7], [2.0, 0.8, 1.05], [2.14, 2.2, 1.0], [2.3, 2.42, 1.05], [2.55, 2.0, 1.25], [2.75, 0.4, 1.45], [3.0, 0.05, 1.5]], 0.03, matte(0xfaf7ee), { n: 120 });
  torus(p, 0.2, 0.045, paint(0xd23b2f), 3.2, 0.06, 1.55).rotation.x = -H;
  return { container: [-2.15, 1.7, 0.6], food: [-0.9, 1.75, 0.3], pack: [-0.6, 0.4, 1.05], water: [0.9, 0.55, 1.2], string: [2.6, 1.6, 1.3], steam: [0, 2.9, 0] };
};
const steamPuffs = p => N(5, i => { const x = -1.6 + i * 0.75; for (let j = 0; j < 9; j++) cloud(p, x + 0.2 * sin(j * 0.9 + i), 1.9 + j * 0.22 + 0.1 * rnd(i), -0.2 + 0.1 * rnd(i + j), 0.48 + j * 0.06, 0.34 * (1 - j / 10), 0xc3d2da); });

const warmerCut = p => {
  const b = M.pouch(p, -0.5, 0, 0, { w: 3.8, d: 3.0, puff: 0.34, map: fabric(), open: 1 });
  const g = grp(p, -0.5, 0, 0);
  box(g, 2.5, 0.1, 1.64, matte(0x4a433d), 0, 0.14, 0.05, 0.05);
  const cols = [0x4f545b, 0x6a7078, 0x1b1b1d, 0x7b5138, 0xf2f1ec, 0x232326, 0x565c64];
  N(1500, i => { const x = (rnd(i) - 0.5) * 2.44, z = (rnd(i + 0.5) - 0.5) * 1.58 + 0.05, c = cols[i % (i % 11 ? 4 : 7)]; const s = 0.025 + 0.035 * rnd(i + 7); const m = mesh(g, new THREE.IcosahedronGeometry(s, 0), c === 0x4f545b || c === 0x6a7078 ? metal(c, { roughness: 0.45 }) : matte(c), x, 0.2 + 0.14 * rnd(i + 9) * (1 - Math.abs(x) / 1.6), z); m.rotation.set(i, i * 2, 0); });
  const flap = grp(p, -0.5, 0.42, -0.86); flap.rotation.x = -2.15;
  box(flap, 2.66, 0.035, 1.6, new THREE.MeshPhysicalMaterial({ map: fabric(), roughness: 0.85 }), 0, 0, 0.8, 0.012);
  N(66, i => { const x = ((i % 11) - 5) * 0.23, z = 0.18 + Math.floor(i / 11) * 0.25; cyl(flap, 0.033, 0.033, 0.045, matte(0x6f685a), x, 0.001, z, 16); });
  const dishes = [[2.6, -1.0, 0x6f767e, true, 'iron'], [2.7, 0.3, 0x141416, false, 'carbon'], [2.45, 1.55, 0xfbfaf6, false, 'salt']];
  const out = {};
  for (const [x, z, c, shine, k] of dishes) { W.dish(p, x, z, 0.58); const h = grp(p, x, -0.08, z); M.heap(h, c, { r: 0.44, y: 0.18, h: 0.3, k: x * 7 + z, n: k === 'carbon' ? 320 : 900, s: k === 'carbon' ? 0.06 : k === 'salt' ? 0.035 : 0.024, shine }); out[k] = [x, 0.45, z]; }
  return { ...out, mix: [-0.9, 0.35, 0.4], hole: [-0.3, 1.25, -1.45], bag: [-2.1, 0.3, 0.9] };
};
const warmerZip = p => {
  const b = M.pouch(p, 0.1, 0, 0, { w: 3.0, d: 2.2, puff: 0.3, color: 0xd2ba88, map: fabric() });
  zipbag(p, 0, 0, 0, { w: 4.6, d: 3.1, puff: 0.3, o: 0.11 });
  return { pack: [0.1, 0.6, 0], zip: [-2.15, 0.35, 0], bag: [1.9, 0.3, 0.9] };
};
const coolBag = p => {
  const bag = M.standBag(p, -0.6, 0.02, 0, { w: 3.3, h: 3.9, puff: 0.66 });
  const g = grp(p, -0.6, 0.02, 0);
  od(lathe(g, [[0, 0.06], [1.2, 0.07], [1.44, 0.3], [1.46, 1.35], [0, 1.35]], tr(0x7fc9ea, 0.46)), 3).scale.z = 0.4;
  od(cyl(g, 1.46, 1.46, 0.012, tr(0xe2f5fd, 0.85), 0, 1.35, 0), 4).scale.z = 0.4;
  M.heap(grp(g, -0.15, 0, 0.05), 0xfbfbf8, { r: 0.95, y: 0.2, h: 0.36, k: 4, n: 900, s: 0.045 });
  N(120, i => ball(g, (rnd(i) - 0.5) * 2.3, 0.25 + rnd(i + 2) ** 2 * 1.0, (rnd(i + 4) - 0.5) * 0.7, 0.028, 0.028, 0.028, matte(0xffffff, { emissive: 0x99a0a8, emissiveIntensity: 0.3 })));
  const t = M.thermometer(p, 0.05, 0.3, 0.84, { len: 4.6, range: [0, 40], t: 14, r: 0.11 });
  for (const y of [2.05, 2.75]) od(box(p, 0.72, 0.22, 0.02, tr(0xf2e2b0, 0.78), 0.05, y, 0.97, 0.005), 15);
  const bk = beaker(p, 2.55, 0, 0.2, { r: 0.85, h: 2.1 }); pool(bk, 0.79, 0.06, 1.0, { opacity: 0.5 });
  return { bag: [-2.15, 2.6, 0], zip: [-1.2, 3.55, 0.3], powder: [-0.9, 0.35, 0.75], water: [-1.5, 1.1, 0.6], thermo: [0.15, 3.9, 0.9], beaker: [3.4, 1.4, 0.3] };
};
const boardFlask = p => {

  box(p, 7.4, 0.3, 3.4, matte(0x8f969c, { roughness: 0.4 }), 0, -0.15, 0, 0.08);
  const g = grp(p, 0, 1.5, 0); g.rotation.z = -0.035;
  box(g, 3.5, 0.3, 2.6, matte(0xd9a766, { roughness: 0.6 }), 0, 0, 0, 0.06);
  const wet = od(mesh(g, new THREE.CircleGeometry(1.6, 64), new THREE.MeshPhysicalMaterial({ color: 0x8a5a2a, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.34, depthWrite: false }), 0.05, 0.156, 0.05), 1); wet.rotation.x = -H; wet.scale.y = 0.74;
  const f = grp(g, 0, 0.16, 0);
  M.heap(grp(f, -0.25, -0.1, 0), 0xfbfbf7, { r: 0.85, y: 0.2, h: 0.34, k: 3, n: 700, s: 0.06 });
  M.heap(grp(f, 0.4, -0.1, 0.15), 0xe4ebf0, { r: 0.7, y: 0.2, h: 0.3, k: 8, n: 420, s: 0.07 });
  M.erlen(f, 0, 0, 0, { level: 0.62, color: 0xd5ecf6, o: 0.3, marks: false });
  M.rubberCork(f, 0, 3.05, 0);
  const ice = matte(0xf4fbff, { roughness: 0.3, emissive: 0x9fc4d8, emissiveIntensity: 0.35, flatShading: true });
  N(320, i => { const a = rnd(i) * 2 * PI, q = 1.36 + 0.14 * rnd(i + 3) ** 2, s = 0.025 + 0.045 * rnd(i + 9) * (1.55 - q) * 4; const m = mesh(f, new THREE.OctahedronGeometry(Math.max(0.018, s), 0), ice, q * cos(a), 0.035, q * sin(a)); m.rotation.set(i, i * 2, i * 3); });
  N(34, i => { const a = -1.3 + 2.6 * rnd(i), y = 0.14 + 0.36 * rnd(i + 2), q = M.flR ? 1.34 : 1.34; const m = mesh(f, new THREE.OctahedronGeometry(0.03 + 0.03 * rnd(i + 4), 0), ice, sin(a) * q, y, cos(a) * q); m.rotation.set(i, i * 2, 0); });
  const hand = grp(p); glove(hand, [-0.2, 4.34, 0.54], [-0.2, 4.34, -0.54], [3.4, 4.9, 0.2], { r: 0.2, color: 0xe3b08a }); hand.traverse(o => { o.userData.noShadow = true; });
  return { flask: [-1.05, 3.0, 0.5], powder: [-0.2, 2.0, 1.1], board: [-1.7, 1.55, 1.25], frost: [1.2, 1.75, 0.8], gap: [-0.4, 0.6, 1.0], hand: [1.6, 4.7, 0.3], table: [3.0, 0, 1.4] };
};
const therms = p => {
  const a = M.thermometer(p, -0.9, 0, 0, { len: 5.2, range: [0, 30], t: 20, r: 0.13, plate: true });
  const b = M.thermometer(p, 0.9, 0, 0, { len: 5.2, range: [0, 30], t: 13, r: 0.13, plate: true });
  const out = { a: a.level, b: b.level };
  for (let v = 0; v <= 30; v += 5) { out['a' + v] = a.at(v); out['b' + v] = b.at(v); }
  return out;
};
const dissolve = p => {
  const bk = beaker(p, 0, 0, 0, { r: 1.5, h: 3.2 });
  M.heap(grp(bk, 0, -0.1, 0), 0xfbfbf8, { r: 1.05, y: 0.18, h: 0.3, k: 11, n: 800, s: 0.055 });
  pool(bk, 1.44, 0.07, 2.1, { opacity: 0.36 });
  N(150, i => { const a = i * 2.39996, q = 1.25 * rnd(i), y = 0.3 + 1.5 * rnd(i + 5) ** 1.6; ball(bk, q * cos(a), y, q * sin(a) * 0.8, 0.028, 0.028, 0.028, matte(0xffffff, { emissive: 0x8d949c, emissiveIntensity: 0.3 })); });
  od(tube(p, [[-0.15, 0.55, 0.2], [-1.05, 3.5, 0.15], [-1.62, 5.35, 0.1]], 0.075, tr(0xa9d3e4, 0.85)), 8); ball(p, -1.62, 5.35, 0.1, 0.085, 0.085, 0.085, tr(0xa9d3e4, 0.85)); ball(p, -0.15, 0.55, 0.2, 0.085, 0.085, 0.085, tr(0xa9d3e4, 0.85));
  const t = M.thermometer(p, 0.62, 0.55, -0.25, { len: 5.3, range: [0, 50], t: 17, r: 0.11 });
  const sp = grp(p, 1.0, 4.35, 0.35); sp.rotation.z = 0.5;
  const sm = metal(0xc3cad1, { roughness: 0.24 });
  lathe(sp, [[0, -0.1], [0.3, -0.06], [0.45, 0.06], [0.48, 0.1], [0.42, 0.09], [0.26, 0.0], [0, -0.03]], sm).scale.z = 0.7;
  rod(sp, [0.42, 0.06, 0], [2.3, 0.14, 0], 0.07, sm);
  M.heap(grp(sp, 0, -0.16, 0), 0xfbfbf8, { r: 0.32, y: 0.14, h: 0.24, k: 2, n: 200, s: 0.04 });
  N(90, i => { const f = rnd(i), x = 0.56 - 0.42 * f - 0.1 * rnd(i + 3) * f, y = 4.02 - 1.9 * f * (0.4 + 0.6 * f), z = 0.35 + (rnd(i + 4) - 0.5) * 0.3; const m = mesh(p, new THREE.IcosahedronGeometry(0.028 + 0.025 * rnd(i + 8), 0), matte(0xfdfdfa, { emissive: 0x8d949c, emissiveIntensity: 0.35, flatShading: true }), x, y, z); m.rotation.set(i, i, 0); });
  return { water: [0.9, 1.5, 1.2], powder: [-0.6, 0.3, 1.3], added: [0.35, 3.3, 0.4], spoon: [2.3, 5.2, 0.3], rod: [-1.45, 4.8, 0.1], thermo: [0.7, 5.3, -0.2], beaker: [-1.5, 2.6, 0.4] };
};
const flasks3 = p => {
  const out = {};
  [-3.1, 0, 3.1].forEach((x, i) => { M.erlen(p, x, 0, 0, { marks: false }); M.rubberCork(p, x, 3.05, 0); out['f' + (i + 1)] = [x, 1.1, 1.15]; out['under' + (i + 1)] = [x, 0, 1.4]; out['top' + (i + 1)] = [x, 3.45, 0]; });
  return out;
};

// ── 첫 쪽: 강물에 비친 불꽃놀이
const PW = 1024, PH = 1024, WX = 9.8, WY = 9.6;
const cx = x => (x + WX / 2) / WX * PW, cy = y => (WY - y) / WY * PH;
const BURSTS = [[-1.35, 7.35, 1.75, 338, 1], [1.55, 6.75, 1.45, 46, 2], [0.45, 8.45, 0.9, 190, 3], [3.35, 8.0, 1.0, 130, 4], [-3.55, 6.25, 0.95, 265, 5], [-0.05, 5.6, 0.7, 14, 6], [3.3, 5.55, 0.62, 300, 7]];
const burst = (c, [x, y, r, hue, k]) => {
  const X = cx(x), Y = cy(y), R = r / WX * PW;
  const h = c.createRadialGradient(X, Y, 0, X, Y, R * 1.25); h.addColorStop(0, `hsla(${hue},95%,62%,0.34)`); h.addColorStop(1, `hsla(${hue},95%,55%,0)`); c.fillStyle = h; c.beginPath(); c.arc(X, Y, R * 1.25, 0, 7); c.fill();
  c.lineCap = 'round';
  for (const [n, f, hu, lw] of [[46, 1, hue, 3.4], [28, 0.58, (hue + 42) % 360, 2.8], [14, 0.3, (hue + 320) % 360, 2.4]]) for (let i = 0; i < n; i++) {
    const a = i / n * PI * 2 + rnd(i + k * 31 + n) * 0.09, L = R * f * (0.86 + 0.22 * rnd(i * 3 + k + n)), drop = R * 0.16 * f;
    const x1 = X + Math.cos(a) * L, y1 = Y + Math.sin(a) * L + drop, x0 = X + Math.cos(a) * L * 0.3, y0 = Y + Math.sin(a) * L * 0.3 + drop * 0.1;
    const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `hsla(${hu},95%,60%,0)`); g.addColorStop(0.75, `hsla(${hu},98%,62%,0.95)`); g.addColorStop(1, `hsla(${hu},100%,84%,1)`);
    c.strokeStyle = g; c.lineWidth = lw * (r > 1.2 ? 1.15 : 0.9); c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 - drop * 0.6, x1, y1); c.stroke();
    c.fillStyle = `hsla(${hu},100%,80%,1)`; c.beginPath(); c.arc(x1, y1, lw * 0.95, 0, 7); c.fill();
  }
};
const HOR = 4.05;
const openPaint = c => {
  let g = c.createLinearGradient(0, 0, 0, cy(HOR)); g.addColorStop(0, '#0b1230'); g.addColorStop(0.62, '#1b2858'); g.addColorStop(1, '#4a4a7c'); c.fillStyle = g; c.fillRect(0, 0, PW, cy(HOR) + 1);
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(255,255,255,${0.15 + 0.5 * rnd(i)})`; c.beginPath(); c.arc(PW * rnd(i + 1), cy(HOR) * 0.8 * rnd(i + 2), 0.6 + rnd(i + 3), 0, 7); c.fill(); }
  for (let i = 0; i < 46; i++) { const X = PW * rnd(i + 40), Y = cy(5.2 + 3 * rnd(i + 41)), R = 40 + 90 * rnd(i + 42); const s = c.createRadialGradient(X, Y, 0, X, Y, R); s.addColorStop(0, 'rgba(150,150,190,0.09)'); s.addColorStop(1, 'rgba(150,150,190,0)'); c.fillStyle = s; c.beginPath(); c.arc(X, Y, R, 0, 7); c.fill(); }
  for (const b of BURSTS) burst(c, b);
  for (const [x, y0, y1, hue] of [[-2.55, HOR, 5.4, 40], [2.35, HOR, 5.05, 200], [0.9, HOR, 4.95, 30]]) { const q = c.createLinearGradient(0, cy(y0), 0, cy(y1)); q.addColorStop(0, `hsla(${hue},100%,70%,0)`); q.addColorStop(1, `hsla(${hue},100%,80%,1)`); c.strokeStyle = q; c.lineWidth = 4; c.beginPath(); c.moveTo(cx(x - 0.1), cy(y0)); c.quadraticCurveTo(cx(x - 0.08), cy((y0 + y1) / 2), cx(x), cy(y1)); c.stroke(); }
  for (const [col, seedK, lo, hi] of [['#272b52', 3, 0.45, 1.25], ['#151a37', 11, 0.2, 0.8]]) for (let x = -5, i = 0; x < 5; i++) { const w = 0.34 + 0.42 * rnd(i + seedK), h = lo + (hi - lo) * rnd(i * 2 + seedK); c.fillStyle = col; c.fillRect(cx(x), cy(HOR + h), cx(x + w) - cx(x) + 1, cy(HOR) - cy(HOR + h) + 1); for (let a = 0.08; a < w - 0.1; a += 0.13) for (let b = 0.14; b < h - 0.08; b += 0.17) if (rnd(i * 71 + a * 97 + b * 53) > 0.62) { c.fillStyle = rnd(a * 31 + b) > 0.3 ? '#ffd47a' : '#a8d8ff'; c.fillRect(cx(x + a), cy(HOR + b), 6, 8); } x += w + 0.02; }
  g = c.createLinearGradient(0, cy(HOR), 0, PH); g.addColorStop(0, '#2a3566'); g.addColorStop(0.45, '#152149'); g.addColorStop(1, '#0a1230'); c.fillStyle = g; c.fillRect(0, cy(HOR), PW, PH - cy(HOR));
  for (const [x, y, r, hue, k] of BURSTS) { const depth = (y - HOR) * 0.55; for (let i = 0; i < 190 * r; i++) { const t = rnd(i + k * 13), yy = HOR - 0.08 - depth * 0.45 - (rnd(i * 5 + k) - 0.5) * r * 1.9; if (yy > HOR - 0.05 || yy < 0.6) continue; const spread = r * 0.95 * (1 - Math.abs(yy - (HOR - depth * 0.55)) / (r * 1.4)); if (spread <= 0.05) continue; const xx = x + (t - 0.5) * 2 * spread; const len = 10 + 36 * rnd(i + 7); c.strokeStyle = `hsla(${(hue + (rnd(i + 9) > 0.7 ? 42 : 0)) % 360},95%,${58 + 22 * rnd(i + 3)}%,${0.25 + 0.5 * rnd(i + 4)})`; c.lineWidth = 2.2 + 2.4 * rnd(i + 8); c.beginPath(); c.moveTo(cx(xx) - len / 2, cy(yy)); c.lineTo(cx(xx) + len / 2, cy(yy)); c.stroke(); } }
  for (let i = 0; i < 700; i++) { const y = HOR - 0.05 - (HOR - 0.6) * rnd(i + 2), x = PW * rnd(i); c.strokeStyle = `rgba(150,175,230,${0.05 + 0.12 * rnd(i + 5)})`; c.lineWidth = 2; c.beginPath(); c.moveTo(x, cy(y)); c.lineTo(x + 14 + 30 * rnd(i + 6), cy(y)); c.stroke(); }
};
const bridge = p => {
  const stone = matte(0x6b6f8c, { roughness: 0.8 }), deck = matte(0x8d8fa8), y0 = 2.95, h = 0.95;
  const s = new THREE.Shape(); s.moveTo(-5.1, y0 + h); s.lineTo(5.1, y0 + h); s.lineTo(5.1, y0);
  for (const x of [3.68, 1.16, -1.36, -3.88]) { s.lineTo(x + 1.02, y0); s.quadraticCurveTo(x, y0 + 1.25, x - 1.02, y0); }
  s.lineTo(-5.1, y0); s.lineTo(-5.1, y0 + h);
  mesh(p, new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, curveSegments: 24 }), stone, 0, 0, -0.9);
  for (const x of [4.92, 2.42, -0.1, -2.62, -5.14]) box(p, 0.42, 0.55, 0.66, stone, x, y0 - 0.2, -0.65, 0.1);
  box(p, 10.4, 0.11, 0.66, deck, 0, y0 + h + 0.05, -0.65, 0.03);
  for (let x = -4.9; x < 5; x += 0.24) box(p, 0.05, 0.2, 0.05, deck, x, y0 + h + 0.2, -0.34, 0.01);
  box(p, 10.4, 0.05, 0.08, deck, 0, y0 + h + 0.31, -0.34, 0.02);
  for (let x = -4.4; x < 5; x += 1.26) { line(p, [x, y0 + h + 0.1, -0.36], [x, y0 + h + 0.66, -0.36], matte(0x2a2e44), 0.022); ball(p, x, y0 + h + 0.7, -0.36, 0.07, 0.07, 0.07, flat(0xffe2a0)); M.glow(p, x, y0 + h + 0.7, -0.25, 0.55, 0xffc766, 0.8, 8); }
  for (let i = 0; i < 90; i++) { const x = -4.4 + 1.26 * (i % 8) + (rnd(i) - 0.5) * 0.14, y = 2.6 - 1.2 * rnd(i + 2) ** 1.3; hush(box(p, 0.08 + 0.14 * rnd(i + 3), 0.022, 0.01, flat(0xd9a45a, { transparent: true, opacity: 0.75 }), x, y, -0.4, 0.005)); }
};
const openScene = p => {
  p.parent.background = new THREE.Color(0x0b1230);
  hush(mesh(p, new THREE.PlaneGeometry(WX, WY), new THREE.MeshBasicMaterial({ map: M.canvasTex(PW, PH, openPaint), toneMapped: false }), 0, WY / 2, -2));
  bridge(p);
  const bank = new THREE.Shape(); bank.moveTo(-5.2, -0.3); bank.lineTo(-5.2, 1.15); bank.bezierCurveTo(-2.5, 1.75, -0.6, 0.95, 1.4, 1.1); bank.bezierCurveTo(2.9, 1.25, 4.0, 1.7, 5.2, 1.45); bank.lineTo(5.2, -0.3);
  mesh(p, new THREE.ExtrudeGeometry(bank, { depth: 1.0, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, curveSegments: 30 }), matte(0x24402f, { roughness: 1 }), 0, 0, -0.5);
  for (let i = 0; i < 1100; i++) { const x = -5 + 10 * rnd(i), top = x < -2.5 ? 1.3 : x > 3 ? 1.45 : 1.05, y = 0.02 + (top - 0.1) * rnd(i + 1); line(p, [x, y, 0.6], [x + (rnd(i + 2) - 0.5) * 0.07, y + 0.07 + 0.09 * rnd(i + 3), 0.62], matte([0x35583b, 0x2b4a34, 0x416642][i % 3]), 0.012); }
  const who = (x, y, s, o) => { const g = person(p, x, 0.95, { s, y, ...o }); g.rotation.y = o.turn ?? PI; return g; };
  who(-1.25, 0.42, 0.78, { shirt: 0xc8503a, hair: 0x2a1f1a });
  who(-0.42, 0.42, 0.62, { shirt: 0xe0a93a, hair: 0x3a2b22, hairStyle: 'pony' });
  who(0.3, 0.42, 0.74, { shirt: 0x3a7ba8, hair: 0x241a16, hairStyle: 'long' });
  who(2.25, 0.55, 0.56, { shirt: 0x4f8f5a, hair: 0x2a1f1a, hairStyle: 'bob', turn: PI - 0.35 });
  who(2.95, 0.55, 0.74, { shirt: 0x8a5aa0, hair: 0x2a1f1a, turn: PI + 0.2 });
  who(-3.2, 0.6, 0.7, { shirt: 0x5a6fa8, hair: 0x3a2b22, hairStyle: 'bun', turn: PI - 0.2 });
  for (const [x, y, s] of [[-4.35, 1.0, 1], [4.4, 1.15, 0.85]]) { const g = grp(p, x, y, -0.2); g.scale.setScalar(s); cyl(g, 0.09, 0.13, 1.1, matte(0x3a2a20), 0, 0.5, 0, 16); for (const [a, b, c, r] of [[0, 1.55, 0, 0.66], [-0.45, 1.2, 0.1, 0.45], [0.45, 1.25, 0, 0.46], [0.15, 2.05, 0, 0.44], [-0.25, 1.85, 0.2, 0.42]]) ball(g, a, b, c, r, r * 0.9, r * 0.8, matte(0x1e3b31, { roughness: 1 })); }
  return { sky: [0, 7.8, 0], burst: [-1.35, 7.35, 0], bridge: [-2.5, 3.9, 0], water: [0.5, 2.4, 0], people: [-0.4, 1.8, 1.0] };
};

export const SCENES = {
  'open': one(openScene, { elev: 0, turn: 0, view: [9.36, 9.18], look: [0, 4.62, 0], ground: 0, bleed: true, px: 200 }),
  'precSep': onScale(precSep),
  'precMix': onScale(precMix),
  'jarSep': onScale(jarSep),
  'jarMix': onScale(jarMix),
  'gasSep': onScale(gasBottle('sep')),
  'gasMix': onScale(gasBottle('mix')),
  'gasOpen': onScale(gasBottle('open')),
  'eggClosed': onScale(flaskEgg(false)),
  'eggOpen': onScale(flaskEgg(true)),
  'silverBefore': onScale(silver(false), { w: 4.6 }),
  'silverAfter': onScale(silver(true), { w: 4.6 }),
  'candleJar': onScale(candleJar(true)),
  'steelBurn': onScale(burning),
  'steelNew': onScale(woolDish(false)),
  'steelDone': onScale(woolDish(true)),
  'steelEven': steelBal(0),
  'steelTilt': steelBal(-1),
  'mgBurn': one(mgBurn, { elev: 0.2, turn: 0, view: [9.4, 5.42], look: [0, 2.3, 0], ground: 0, bleed: true, px: 190 }),
  'mgRibbon': one(onTile(mgRaw), mgView),
  'mgBent': one(onTile(mgBent), mgView),
  'mgAsh': one(onTile(mgAshOn), mgView),
  'mgOpen': one(mgOpen, { elev: 0.44, turn: 0, view: [7.4, 4.81], look: [0, 3.0, 0], ground: 0, bleed: true, px: 200 }),
  'cuPowder': one(cruc(copper), cuView),
  'cuOxide': one(cruc(oxide), cuView),
  'cuHeat': one(heating(copper), heatView),
  'whiteHeat': one(heating(white), heatView),
  'bn1': one(comp(1), compView),
  'bn2': one(comp(2), compView),
  'boltGroup': one(bnGroup, boltView({ view: [7, 4.6] })),
  'boltsT2': one(scatter([['b', -4.3, -0.6, 0.2], ['n', -2.7, -0.55], ['n', -1.75, 0.5, 0.7], ['b', -0.3, -0.55, -0.35], ['n', -3.95, 0.65, 0.4], ['n', 1.1, -0.6, 1.0], ['b', 0.2, 0.65, 0.12], ['n', -0.95, -0.05, 0.2], ['n', 2.1, 0.55, 0.5], ['b', 3.25, -0.5, 0.45], ['n', 4.6, -0.55, 0.1], ['n', 3.8, 0.65, 0.9], ['n', 4.95, 0.5, 0.3]]), boltView({ view: [13, 4.2], px: 160 })),
  'boltsN2': one(scatter([['b', -3.0, -1.2, 0.2], ['n', -1.25, -1.15], ['b', 0.45, -1.2, -0.3], ['n', 2.15, -1.3, 0.6], ['n', 3.2, -0.6, 0.2], ['n', -3.35, 0.05, 0.9], ['b', -1.65, 0.05, -0.22], ['n', 0.05, 0.05, 0.4], ['b', 1.6, 0.15, 0.3], ['n', -2.7, 1.25, 0.3], ['n', -1.2, 1.3, 0.8], ['b', 0.5, 1.25, 0.1], ['n', 2.25, 1.3], ['n', 3.25, 0.75, 0.5]]), boltView({ view: [9, 5] })),
  'boltsD2': one(scatter([['b', -1.9, -1.1, 0.15], ['b', 0.45, -1.15, -0.2], ['b', -1.85, 0.1, -0.12], ['b', 0.5, 0.15, 0.2], ['n', -2.4, 1.25, 0.2], ['n', -1.35, 1.3, 0.8], ['n', -0.3, 1.2, 0.4], ['n', 0.75, 1.3], ['n', 1.8, 1.2, 1.0], ['n', 2.3, -0.5, 0.6]]), boltView({ view: [8, 5] })),
  'boltsEx': one(scatter([['b', -3.9, -1.0, 0.2], ['n', -2.2, -1.05], ['b', -0.6, -1.05, -0.3], ['n', 1.0, -1.1, 0.6], ['b', 2.6, -1.0, 0.12], ['n', 4.2, -0.9, 0.2], ['n', -4.25, 0.15, 0.9], ['b', -2.65, 0.15, -0.18], ['n', -1.05, 0.1, 0.4], ['b', 0.55, 0.1, 0.35], ['n', 2.1, 0.2, 0.1], ['b', 3.65, 0.2, -0.25], ['n', -3.5, 1.2, 0.3], ['n', -1.9, 1.25, 0.8], ['n', -0.4, 1.2, 0.2], ['n', 2.0, 1.3, 0.5]]), boltView({ view: [11.6, 5], px: 170 })),
  'cyl1': cells(1),
  'cyl2': cells(2),
  'vol10': vol(10),
  'vol20': vol(20),
  'vol25': vol(25),
  'vol30': vol(30),
  'vol60': vol(60),
  'volQ': one(volQ, volView),
  'eudio': one(eudio, { elev: 0.14, turn: -0.08, view: [10, 8.4], look: [0, 3.7, 0], px: 180 }),
  'flasks3': one(flasks3, { elev: 0.22, turn: 0, view: [10.6, 5], look: [0, 1.6, 0], px: 170 }),
  'warmer': one(warmer, packView),
  'coldPack': one(coldPack, packView),
  'lunch': one(lunch, { elev: 0.34, turn: -0.2, view: [8.6, 6], look: [0.4, 1.7, 0], px: 200 }),
  'warmerCut': one(warmerCut, { elev: 0.75, turn: 0, view: [8.4, 5.4], look: [0.3, 0.3, 0], px: 200 }),
  'warmerZip': one(warmerZip, { elev: 0.82, turn: -0.12, view: [6, 4.4], look: [0, 0.2, 0], px: 220 }),
  'coolBag': one(coolBag, { elev: 0.18, turn: -0.12, view: [8.6, 5.8], look: [0.4, 2.4, 0], px: 200 }),
  'boardFlask': one(boardFlask, { elev: 0.22, turn: -0.2, view: [9.4, 7.6], look: [0.3, 2.6, 0], px: 180 }),
  'therms': one(therms, { elev: 0.04, turn: 0, view: [4.4, 6.2], look: [0, 2.6, 0], px: 180, ground: 0 }),
  'dissolve': one(dissolve, { elev: 0.22, turn: -0.1, view: [8.8, 7.6], look: [0.4, 2.85, 0], px: 170 }),
};
