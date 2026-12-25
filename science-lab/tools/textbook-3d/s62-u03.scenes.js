// 6-2 3단원 「전기의 이용」 교재 그림 장면. node tools/textbook-3d/render.mjs s62-u03
// 회로는 단자 좌표를 그대로 이어서 그린다. 전류는 (+)극에서 나온다. 감은 선의 방향과 극은 parts-s62-u03.js winding 주석.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, tube, line, lathe, paint, matte, metal, glass, letter, bar, clip, lying, compass, chopsticks, COL } from './parts.js';
import { ball } from './parts-water.js';
import { child, house, tree } from './parts-land.js';
import { cell, holder, croc, wire, link, bare, bulb, socket, knife, bolt, winding, enamel, sanded, emag, chains, pile, clampStand, motor, buzzer, led, glow, wood, paperCup, RED, BLACK, COPPER, BARE, BRASS } from './parts-s62-u03.js';

const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.78, turn: 0, px: 200, view: [10, 9], look: [0, 0.5, 0], ground: 0.18, ...o, build });
const L = [1, -0.55, 0], R = [-1, -0.55, 0];

// ── 전지·전구·스위치 회로. cells: 직렬연결한 전지 수
const lamp = (p, { cells = 1, closed = false, on = closed } = {}) => {
  const h = holder(p, 0, 1.4, { n: cells }), s = socket(p, -1.8, -1.0, { on }), k = knife(p, 1.8, -1.0, { closed }), ex = cells > 1 ? 3.4 : 2.7;
  link(p, [h.right, R], [k.right, R], { color: RED, mid: [[ex + 0.2, 0.08, 0.3]] });
  link(p, [k.left, L], [s.right, R], { color: BLACK });
  link(p, [s.left, L], [h.left, L], { color: BLACK, mid: [[-ex - 0.2, 0.08, 0.3]] });
  return { cell: [0, 0.8, 1.4], bulb: [-1.8, 1.8, -1.0], sw: [2.3, 0.7, -1.0], plus: h.plus, minus: h.minus };
};

// ── 맨손으로 잇는 회로. 전구를 눕히고 벗긴 전선 끝을 댄다. flip이면 (+)극이 왼쪽
const tryit = (p, kind, flip = false) => {
  const cz = 1.0, c = cell(p, 0, 0.32, cz, { flip }), b = bulb(p, -0.7, 0.44, -1.1, { s: 1 }); b.rotation.z = -H;
  const tip = [-0.73, 0.44, -1.1], side = [-0.34, 0.44, -0.88], gls = [0.42, 0.44, -0.67];
  const right = flip ? c.minus : c.plus, left = flip ? c.plus : c.minus;
  const toSide = (from, end, col) => bare(p, [from, [1.55, 0.1, 0.85], [1.5, 0.08, -0.05], [0.4, 0.08, -0.2], [end[0], 0.12, -0.42], end], col);
  const toTip = (from, col) => bare(p, [from, [-1.55, 0.1, 0.85], [-1.85, 0.08, -0.2], [-1.5, 0.2, -1.05], tip], col);
  const near = e => [e[0] > 0 ? e[0] - 0.02 : e[0] + 0.02, e[1] + 0.02, e[2]];
  if (kind === 'ok') { toSide(right, side, RED); toTip(left, BLACK); }
  if (kind === 'apart') { bare(p, [right, [1.55, 0.1, 0.85], [1.5, 0.08, -0.05], [0.7, 0.08, -0.1], [0.05, 0.1, -0.2], [-0.3, 0.18, -0.42]], RED); toTip(left, BLACK); }
  if (kind === 'glass') { bare(p, [right, [1.55, 0.1, 0.85], [1.55, 0.08, 0], [0.9, 0.1, -0.2], [0.55, 0.25, -0.45], gls], RED); toTip(left, BLACK); }
  if (kind === 'broken') { bare(p, [right, [1.55, 0.1, 0.85], [1.65, 0.08, 0.45], [1.6, 0.07, 0.2]], RED); bare(p, [[1.15, 0.07, -0.18], [0.4, 0.08, -0.25], [side[0], 0.12, -0.45], side], RED); toTip(left, BLACK); }
  if (kind === 'sameR') { toSide(right, side, RED); bare(p, [[right[0] - 0.06, right[1], cz + 0.08], [right[0] + 0.18, 0.14, cz + 0.52], [0.4, 0.07, cz + 0.72], [-1.3, 0.07, cz + 0.66], [-2.15, 0.07, 0.6], [-2.05, 0.16, -0.75], [-1.45, 0.4, -1.1], tip], BLACK); }
  if (kind === 'sameL') { toTip(left, BLACK); bare(p, [[left[0] + 0.06, left[1], cz + 0.08], [left[0] - 0.18, 0.14, cz + 0.52], [-0.4, 0.07, cz + 0.72], [1.3, 0.07, cz + 0.66], [2.1, 0.07, 0.55], [1.7, 0.07, -0.12], [0.5, 0.08, -0.22], [side[0], 0.14, -0.48], side], RED); }
  return { bulb: [0.3, 0.9, -1.1], cell: [0, 0.7, cz], plus: c.plus, minus: c.minus, tip, side, gap: [-0.3, 0.2, -0.6] };
};
const tb = (kind, flip) => one(p => tryit(p, kind, flip), { view: [6.5, 5], look: [0, 0.2, 0], elev: 0.9, px: 220 });

// ── 전자석(눕힘) + 전지 + 스위치. plusLeft면 (-x) 끝의 선이 (+)극에 이어져 +x 끝이 N극이 된다.
const magCircuit = (p, { plusLeft = true, closed = true, z = -1.0, back = true } = {}) => {
  const m = emag(p, 0, 0.36, z, { turns: 24 }), h = holder(p, -1.45, 1.35, { n: 1, flip: plusLeft }), k = knife(p, 2.35, 1.35, { closed });
  const ja = [-1.9, 0.12, -0.1], jb = [2.35, 0.12, -0.1];
  enamel(p, [m.a, [m.a[0] - 0.12, 0.14, z + 0.42], [-1.3, 0.05, -0.3], ja]); enamel(p, [m.b, [m.b[0] + 0.12, 0.14, z + 0.42], [1.4, 0.05, -0.3], jb]);
  sanded(p, [-1.68, 0.09, -0.18], ja); sanded(p, [2.11, 0.09, -0.18], jb);
  link(p, [ja, [1, 0, -0.45]], [h.left, L], { color: RED, mid: [[-3.0, 0.08, 0.5]] });
  link(p, [h.right, R], [k.left, L], { color: BLACK });
  link(p, [k.right, R], [jb, [-1, 0, -0.45]], { color: BLACK, mid: [[3.55, 0.08, 0.5]] });
  return { bolt: [0.85, 0.5, z], coil: [0, 0.62, z], head: m.head, tip: m.tip, plus: h.plus, minus: h.minus, sw: [2.75, 0.8, 1.35], cell: [-1.45, 0.8, 1.35] };
};
// 양 끝(또는 오른쪽)에 나침반. 바늘 N극은 전자석의 N극 → S극 방향(감은 방향으로 계산)
const withCompass = (p, plusLeft, both = true) => {
  const at = magCircuit(p, { plusLeft }), deg = plusLeft ? 90 : 270;
  for (const x of both ? [-2.55, 2.55] : [2.55]) compass(p, x, -1.0, { r: 0.78, deg, letters: false });
  const x = 2.55, d = plusLeft ? 1 : -1; return { ...at, nN: [x + d * 0.5, 0.25, -1.0], nS: [x - d * 0.5, 0.25, -1.0], cl: [-2.55, 0.3, -1.0], cr: [2.55, 0.3, -1.0] };
};

// ── 세운 전자석(스탠드). clips: 매달린 클립 사슬, under: 바닥의 클립 수
const upright = (p, { cells = 1, closed = true, list = null, under = 0 } = {}) => {
  const y = 3.25, m = emag(p, 0, y, 0, { vertical: true, turns: 24 }); clampStand(p, 0, y + 0.95, 0, { back: -1.5 });
  const W = cells * 1.9 + 0.16, hx = 1.35 + W / 2 + 0.2, h = holder(p, hx, 1.9, { n: cells }), k = knife(p, 2.8, -0.5, { closed });
  const ja = [1.6, 0.12, -1.45], jb = [1.2, 0.12, 0.9];
  enamel(p, [m.a, [0.55, y + 0.7, 0.3], [1.0, 2.2, -0.2], [1.3, 0.4, -1.1], ja]); enamel(p, [m.b, [0.42, y - 0.85, 0.3], [0.75, 1.4, 0.45], [1.1, 0.3, 0.7], jb]);
  link(p, [ja, [-0.4, 0, 1]], [k.right, R], { color: RED, mid: [[3.3, 0.08, -1.65], [4.2, 0.1, -1.1]] });
  link(p, [k.left, L], [h.right, R], { color: BLACK, mid: [[1.7, 0.07, 0.0], [3.0, 0.08, 0.7], [h.right[0] + 0.55, 0.1, 1.1]] });
  link(p, [h.left, L], [jb, [-0.15, 0, -1]], { color: RED, mid: [] });
  if (list) chains(p, m.tip[0], m.tip[1], m.tip[2], list, { s: 0.55 });
  if (under) pile(p, -0.25, 0.75, under, { s: 0.6, spread: 0.7 });
  return { tip: m.tip, coil: [0.25, y, 0.2], sw: [2.9, 0.8, -0.3], cell: [hx, 0.8, 1.9], clips: [-0.4, under ? 0.15 : 1.3, under ? 0.75 : 0.2] };
};
const up = (o, v = {}) => one(p => upright(p, o), { elev: 0.46, view: [11, 10], look: [1.0, 1.7, 0], px: 190, ...v });

// ── 선을 감는 볼트, 사포
const spool = (p, x, z, r = 0.5) => { const g = grp(p, x, 0.28, z); for (const k of [-1, 1]) cyl(g, r, r, 0.08, paint(COL.dark), 0, k * 0.24, 0, 48); cyl(g, r * 0.7, r * 0.7, 0.4, metal(COPPER, { roughness: 0.34, metalness: 0.6 }), 0, 0, 0, 48); for (let i = 0; i < 7; i++) torus(g, r * 0.7, 0.026, metal(0xa9592a, { roughness: 0.3 }), 0, -0.17 + i * 0.056, 0).rotation.x = H; };
const winding1 = (p, part) => {
  const g = grp(p, -0.3, 0.75, 0); g.rotation.z = 0.06; bolt(g); const w = winding(g, { turns: 24, part }); g.updateMatrix(); const e = new THREE.Vector3(...w.b).applyMatrix4(g.matrix).toArray(), a = new THREE.Vector3(...w.a).applyMatrix4(g.matrix).toArray();
  enamel(p, [e, [e[0] + 0.35, e[1] - 0.05, 0.55], [1.3, 0.45, 0.75], [1.75, 0.3, 0.5], [1.75, 0.3, 0.12]]); spool(p, 2.1, -0.1);
  enamel(p, [a, [a[0] - 0.2, 0.4, 0.45], [a[0] - 0.55, 0.06, 0.75], [a[0] - 0.2, 0.05, 1.05]]);
  for (const x of [-1.15, 0.55]) box(p, 0.22, 0.56, 0.5, matte(0xdcb680), x - 0.0, 0.28, 0, 0.04);
  return { bolt: [-1.45, 1.0, 0], coil: [-0.55, 0.98, 0], spool: [2.1, 0.65, -0.1], wire: [1.3, 0.48, 0.75] };
};
const sanding = p => {
  const m = emag(p, -0.9, 0.36, -0.7, { turns: 24 });
  const paper = grp(p, 1.15, 0, 0.45); paper.rotation.y = -0.35; box(paper, 1.5, 0.05, 1.05, matte(0x7a5c45, { roughness: 1 }), 0, 0.03, 0, 0.02); for (let i = 0; i < 260; i++) ball(paper, -0.7 + (i * 0.6180339 % 1) * 1.4, 0.062, -0.47 + (i * 0.7548776 % 1) * 0.94, 0.014, 0.009, 0.014, matte(i % 3 ? 0x5a4032 : 0xb8946f));
  const fold = grp(paper, 0.45, 0.2, 0); box(fold, 0.62, 0.07, 0.8, matte(0x8a6a50, { roughness: 1 }), 0, 0, 0, 0.03);
  enamel(p, [m.b, [0.05, 0.12, -0.2], [0.4, 0.07, 0.25], [0.9, 0.1, 0.42]]); sanded(p, [0.9, 0.1, 0.42], [2.25, 0.1, 0.72]);
  enamel(p, [m.a, [-1.85, 0.1, -0.15], [-1.4, 0.05, 0.5], [-0.85, 0.05, 0.85]]); sanded(p, [-0.85, 0.05, 0.85], [-0.35, 0.05, 1.02]);
  return { paper: [1.7, 0.3, 0.3], end: [2.1, 0.12, 0.7], bolt: [-0.9, 0.6, -0.7] };
};
const nearClips = p => { const at = magCircuit(p, { closed: false }); pile(p, 1.85, -1.1, 7, { s: 0.55, spread: 0.5 }); return { ...at, clips: [1.9, 0.2, -1.1] }; };

// ── 나무젓가락 팔에 매단 전자석
const arm = (p, { closed = true, clips = 'hang', cup = false } = {}) => {
  box(p, 1.5, 1.5, 1.1, matte(0xdcb680), -2.3, 0.75, -0.3, 0.06);
  const st = cyl(p, 0.07, 0.1, 3.6, matte(0xe2b878), -0.95, 1.6, -0.3, 20); st.rotation.z = -H + 0.0; box(p, 0.7, 0.14, 0.45, matte(0xd9d2c0), -2.55, 1.62, -0.3, 0.03);
  line(p, [0.75, 1.6, -0.3], [0.75, 4.1, -0.3]);
  return null;
};
const craneArm = (p, { closed = true, drop = false, cup = false } = {}) => {
  const top = 4.35; box(p, 1.4, 1.2, 1.1, matte(0xdcb680), -3.0, 0.6, 0, 0.08); cyl(p, 0.09, 0.09, top - 1.0, matte(0xc99a5c), -3.0, (top + 1.0) / 2 - 0.0, 0, 20);
  const st = cyl(p, 0.07, 0.1, 3.7, matte(0xe2b878), -1.45, top, 0, 20); st.rotation.z = -H; torus(p, 0.1, 0.03, matte(0xd9d2c0), -3.0, top, 0).rotation.y = H;
  line(p, [0.2, top, 0], [0.2, 3.75, 0], matte(0xf3efe2), 0.022); torus(p, 0.085, 0.022, matte(0xf3efe2), 0.2, top, 0).rotation.y = H;
  const m = emag(p, 0.2, 2.55, 0, { vertical: true, turns: 24 });
  const h = holder(p, 2.6, 1.7, { n: 1 }), k = knife(p, 3.0, -0.6, { closed }); const ja = [2.0, 0.12, -1.5], jb = [1.05, 0.12, 0.95];
  enamel(p, [m.a, [0.75, 3.1, 0.25], [1.45, 1.6, -0.5], [1.75, 0.3, -1.2], ja]); enamel(p, [m.b, [0.65, 1.65, 0.3], [0.9, 0.9, 0.6], [1.05, 0.3, 0.8], jb]);
  link(p, [ja, [-0.4, 0, 1]], [k.right, R], { color: RED, mid: [[3.4, 0.08, -1.8], [4.35, 0.1, -1.2]] });
  link(p, [k.left, L], [h.right, R], { color: BLACK, mid: [[2.0, 0.07, 0.05], [3.2, 0.08, 0.6], [4.2, 0.1, 1.0]] });
  link(p, [h.left, L], [jb, [-0.15, 0, -1]], { color: RED, mid: [[1.2, 0.08, 1.8]] });
  const list = [[-0.7, 0.2, 2], [0, 0.1, 2], [0.7, 0, 2]];
  if (cup) paperCup(p, 0.2, 0, { r: 0.7, h: 0.8 });
  if (drop) [[-0.12, 1.18, 0.1, 0.9], [0.22, 0.98, 0.0, -0.7], [-0.25, 0.75, -0.1, 0.3], [0.15, 0.62, 0.15, 1.6]].forEach(([x, y, z, a]) => clip(p, 0.2 + x, y, z, { s: 0.55, rot: [0.2, a, a] })); else chains(p, m.tip[0], m.tip[1], m.tip[2], list, { s: 0.55 });
  if (!cup) pile(p, -1.0, 0.7, 7, { s: 0.55, spread: 0.55 });
  return { tip: m.tip, coil: [0.45, 2.55, 0.2], cup: [0.2, 0.8, 0.7] };
};

// ── 전자석과 매단 막대자석
const repel = p => {
  const at = magCircuit(p, { plusLeft: true });
  const top = [2.05, 3.5, -1.0], c = [3.0, 0.4, -1.0];
  box(p, 1.3, 0.16, 0.9, paint(COL.dark), 4.4, 0.08, -1.6, 0.06); cyl(p, 0.07, 0.07, 3.6, metal(), 4.4, 1.8, -1.6); line(p, [4.4, 3.5, -1.6], top, metal(), 0.06);
  line(p, top, [c[0], c[1] + 0.2, c[2]], matte(0x3a3f48), 0.016);
  bar(p, c[0], c[1], c[2], { len: 1.7, face: 'none', hgt: 0.42, dep: 0.42 }); letter(p, 'N', c[0] - 0.52, c[1], c[2] + 0.215, 0.36); letter(p, 'S', c[0] + 0.52, c[1], c[2] + 0.215, 0.36);
  for (let i = 0; i < 9; i++) line(p, [top[0], 3.3 - i * 0.3, top[2]], [top[0], 3.14 - i * 0.3, top[2]], matte(0x9aa1ab), 0.012);
  return { ...at, n: [c[0] - 0.55, c[1] + 0.25, c[2]], s: [c[0] + 0.55, c[1] + 0.25, c[2]], mag: c, thread: [2.5, 2.1, -1.0] };
};

// ── 생활 속 전자석
const crane = p => {
  const y = matte(0xe9a826, { roughness: 0.5 }), dk = paint(0x2f353d);
  for (const z of [-0.75, 0.75]) { box(p, 2.7, 0.55, 0.5, dk, -2.6, 0.3, z, 0.26); for (let i = 0; i < 4; i++) cyl(p, 0.2, 0.2, 0.52, metal(0x77828f), -3.65 + i * 0.7, 0.3, z, 24).rotation.x = H; }
  box(p, 2.3, 0.75, 1.5, y, -2.6, 0.95, 0, 0.12); box(p, 1.0, 1.1, 0.8, y, -2.1, 1.85, 0.3, 0.14); box(p, 0.72, 0.6, 0.03, glass(0x7fb7d6, 0.85), -2.1, 2.0, 0.72, 0.02);
  line(p, [-2.8, 1.3, -0.3], [-0.5, 4.3, -0.3], y, 0.19); line(p, [-0.5, 4.3, -0.3], [1.55, 3.7, -0.3], y, 0.14); line(p, [-2.2, 1.35, -0.3], [-1.35, 3.0, -0.3], metal(0xbcc5cf), 0.09);
  ball(p, -0.5, 4.3, -0.3, 0.22, 0.22, 0.22, dk); for (const x of [-0.28, 0.28]) line(p, [1.55, 3.7, -0.3], [1.55 + x * 2, 2.62, -0.3 + Math.abs(x) * 0.4], dk, 0.022);
  const d = grp(p, 1.55, 2.4, -0.3); lathe(d, [[0, 0], [1.0, 0], [1.06, 0.07], [1.02, 0.3], [0.55, 0.44], [0, 0.46]], paint(0x2f6b4a, { roughness: 0.35 })); lathe(d, [[0, -0.012], [0.82, -0.012], [0.84, 0.01]], metal(0x6f7884)); torus(d, 1.035, 0.035, metal(0xd9b25a), 0, 0.09, 0).rotation.x = H;
  const scrap = (x, yy, z, i) => { const m = metal([0x8d96a1, 0x9a6b4e, 0xaab3bd, 0x6d7580][i % 4], { roughness: 0.55 }); const g = grp(p, x, yy, z); g.rotation.set(i * 1.3, i * 2.1, i * 0.8); if (i % 3 === 0) box(g, 0.6, 0.09, 0.28, m, 0, 0, 0, 0.02); else if (i % 3 === 1) torus(g, 0.18, 0.055, m, 0, 0, 0); else cyl(g, 0.07, 0.07, 0.62, m, 0, 0, 0, 16); };
  for (let i = 0; i < 16; i++) scrap(1.55 + cos(i * 2.4) * 0.72 * Math.sqrt(i / 16), 2.28 - (i % 4) * 0.13, -0.3 + sin(i * 2.4) * 0.5 * Math.sqrt(i / 16), i);
  for (let i = 0; i < 46; i++) { const r = 1.25 * Math.sqrt((i + 1) / 46); scrap(1.8 + cos(i * 2.4) * r, 0.1 + (1.25 - r) * 0.5 * (i % 3) / 2, 0.1 + sin(i * 2.4) * r * 0.7, i + 1); }
  return { disk: [1.55, 2.75, 0.4], scrap: [2.4, 0.5, 0.7] };
};
const fanStand = (p, x = 0, z = 0, s = 1) => {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const w = paint(0xeef1f4), ac = paint(0x2f8a63);
  lathe(g, [[0, 0], [1.0, 0], [1.05, 0.08], [0.95, 0.24], [0.25, 0.34], [0, 0.34]], w); cyl(g, 0.11, 0.13, 1.6, w, 0, 1.1, 0); box(g, 0.22, 0.09, 0.05, ac, 0, 0.3, 0.82, 0.02);
  const hd = grp(g, 0, 2.6, 0); cyl(hd, 0.36, 0.42, 0.7, w, 0, 0, -0.35).rotation.x = H;
  for (let i = 0; i < 3; i++) { const b = grp(hd, 0, 0, 0.1); b.rotation.z = i * 2 * PI / 3; const sh = new THREE.Shape(); sh.moveTo(0.1, -0.05); sh.bezierCurveTo(0.4, -0.42, 0.92, -0.34, 0.96, 0); sh.bezierCurveTo(0.95, 0.34, 0.5, 0.36, 0.1, 0.08); const m = mesh(b, new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false, curveSegments: 20 }), glass(0x55b98a, 0.75)); m.rotation.x = 0.3; }
  cyl(hd, 0.17, 0.17, 0.2, ac, 0, 0, 0.2).rotation.x = H;
  const wm = metal(0xc3ccd6); for (const zz of [-0.08, 0.42]) { torus(hd, 1.15, 0.03, wm, 0, 0, zz); torus(hd, 0.6, 0.014, wm, 0, 0, zz); for (let i = 0; i < 24; i++) { const a = i * PI / 12; line(hd, [cos(a) * 0.18, sin(a) * 0.18, zz], [cos(a) * 1.15, sin(a) * 1.15, zz], wm, 0.009); } }
  for (let i = 0; i < 12; i++) { const a = i * PI / 6; line(hd, [cos(a) * 1.15, sin(a) * 1.15, -0.08], [cos(a) * 1.15, sin(a) * 1.15, 0.42], wm, 0.014); }
};
const speaker = p => {
  const d = paint(0x2b3038, { roughness: 0.4 }); box(p, 2.5, 3.6, 1.5, matte(0xb9854d, { roughness: 0.6 }), 0, 1.8, 0, 0.14); box(p, 2.28, 3.38, 0.06, d, 0, 1.8, 0.76, 0.06);
  for (const [y, r] of [[1.25, 0.92], [2.75, 0.4]]) { const g = grp(p, 0, y, 0.82); g.rotation.x = H; torus(g, r, r * 0.11, matte(0x171a1f), 0, 0, 0).rotation.x = H; lathe(g, [[r * 0.3, -0.04], [r * 0.6, 0], [r * 0.93, 0.08]], matte(0x555d68, { side: THREE.DoubleSide })); mesh(g, new THREE.SphereGeometry(r * 0.3, 32, 16, 0, 2 * PI, 0, H), metal(0x8f98a3), 0, -0.03, 0); for (let i = 0; i < 4; i++) ball(g, cos(i * H + PI / 4) * r * 1.16, 0, sin(i * H + PI / 4) * r * 1.16, 0.05, 0.03, 0.05, metal()); }
};
const maglev = p => {
  const con = matte(0xc9cfd6); box(p, 11.4, 0.42, 2.1, con, 0, 1.3, 0, 0.05); for (const x of [-4.2, 0, 4.2]) box(p, 0.62, 1.1, 1.3, con, x, 0.55, 0, 0.06); box(p, 11.4, 0.16, 0.5, matte(0x8f98a3), 0, 1.58, 0, 0.02);
  for (let i = 0; i < 7; i++) for (const z of [-0.72, 0.72]) box(p, 0.85, 0.16, 0.42, paint(0x2f6b4a), -4.6 + i * 1.5, 1.58, z, 0.03);
  const s = new THREE.Shape(); s.moveTo(-3.9, 2.1); s.lineTo(4.35, 2.1); s.quadraticCurveTo(4.75, 2.16, 4.6, 2.5); s.bezierCurveTo(4.3, 3.1, 3.4, 3.62, 2.5, 3.62); s.lineTo(-3.6, 3.62); s.quadraticCurveTo(-3.95, 3.62, -3.95, 3.3); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.16, bevelSegments: 8, curveSegments: 36 }); geo.translate(0, 0.06, -0.75); mesh(p, geo, paint(0xf4f6f8));
  const win = paint(0x24384e, { roughness: 0.1 }); for (let i = 0; i < 6; i++) box(p, 0.82, 0.52, 0.03, win, -3.25 + i * 1.02, 3.12, 0.955, 0.012); const w = new THREE.Shape(); w.moveTo(2.85, 2.88); w.lineTo(4.0, 2.88); w.quadraticCurveTo(3.6, 3.3, 2.85, 3.38); w.closePath(); mesh(p, new THREE.ExtrudeGeometry(w, { depth: 0.02, bevelEnabled: false }), win, 0, 0, 0.955); box(p, 7.9, 0.13, 0.03, paint(0x2f6b4a), 0.05, 2.5, 0.955, 0.01);
};
const doorLock = p => {
  const fr = matte(0x8a5a35), dr = paint(0xc79a66, { roughness: 0.55 });
  for (const x of [-1.45, 1.45]) box(p, 0.3, 4.6, 0.55, fr, x, 2.3, 0, 0.04); box(p, 3.2, 0.34, 0.55, fr, 0, 4.63, 0, 0.04);
  const d = grp(p, -1.28, 0, 0.0); d.rotation.y = -0.42; box(d, 2.56, 4.35, 0.18, dr, 1.28, 2.2, 0, 0.04); for (const y of [1.25, 2.95]) box(d, 1.9, 1.4, 0.04, paint(0xb98a57), 1.28, y, 0.1, 0.03); ball(d, 2.25, 2.1, 0.2, 0.13, 0.13, 0.13, metal(BRASS)); box(d, 0.75, 0.2, 0.1, metal(0xd6dde5), 2.0, 4.22, 0.15, 0.03);
  box(p, 0.95, 0.34, 0.45, paint(0x2b3038), 0.7, 4.34, 0.4, 0.06); box(p, 0.8, 0.05, 0.3, metal(0xaab3bd), 0.7, 4.15, 0.4, 0.01); ball(p, 1.08, 4.34, 0.64, 0.05, 0.05, 0.03, new THREE.MeshBasicMaterial({ color: 0x4ade80, toneMapped: false })); tube(p, [[1.15, 4.4, 0.4], [1.4, 4.55, 0.35], [1.45, 4.8, 0.2]], 0.03, matte(0x2b3038));
  return { lock: [0.7, 4.4, 0.65], plate: [0.5, 4.2, 0.5] };
};

// ── 전기를 쓰는 생활
const wallBoard = (p, w, h, z = -0.6, col = 0xf1e9d8) => box(p, w, h, 0.16, matte(col), 0, h / 2, z, 0.03);
const outlet = (p, x, y, z) => { box(p, 1.15, 1.15, 0.1, paint(0xfaf8f2), x, y, z, 0.12); cyl(p, 0.42, 0.42, 0.05, matte(0xe4e0d4), x, y, z + 0.06).rotation.x = H; for (const k of [-1, 1]) cyl(p, 0.075, 0.075, 0.05, matte(0x2a2d33), x + k * 0.17, y, z + 0.09).rotation.x = H; };
const plug = (p, x, y, z, col = 0x3a414b, { pins = false } = {}) => { const g = grp(p, x, y, z); cyl(g, 0.36, 0.3, 0.36, paint(col), 0, 0, 0).rotation.x = H; cyl(g, 0.14, 0.18, 0.24, paint(col), 0, 0, 0.3).rotation.x = H; if (pins) for (const k of [-1, 1]) cyl(g, 0.065, 0.065, 0.42, metal(0xcfd6de), k * 0.15, 0, -0.38, 16).rotation.x = H; return g; };
const unplug = p => {
  wallBoard(p, 4.6, 3.6); outlet(p, -0.9, 2.0, -0.47);
  const g = plug(p, 0.3, 1.85, 0.75, 0x3a414b, { pins: true }); g.rotation.y = 0.75;
  tube(p, [[0.65, 1.83, 1.1], [1.1, 1.4, 1.3], [1.3, 0.5, 1.1], [1.9, 0.08, 0.7], [2.5, 0.08, 0.3]], 0.085, matte(0x3a414b));
  const sk = matte(0xf3cda6), hd = grp(p, 0.55, 1.85, 0.9); ball(hd, 0.35, -0.05, 0.25, 0.36, 0.3, 0.3, sk);
  tube(hd, [[0.3, 0.2, 0.25], [-0.02, 0.34, 0.1], [-0.3, 0.24, -0.08]], 0.11, sk); tube(hd, [[0.25, -0.22, 0.3], [-0.05, -0.34, 0.2], [-0.28, -0.24, 0.02]], 0.12, sk);
  tube(hd, [[0.55, -0.1, 0.35], [1.05, -0.3, 0.6], [1.6, -0.5, 0.8]], 0.24, sk); tube(hd, [[1.35, -0.42, 0.72], [2.0, -0.62, 0.95]], 0.3, matte(0x2f6b4a));
};
const ledLamp = p => {
  const dk = paint(0x2f6b4a); lathe(p, [[0, 0], [0.9, 0], [0.95, 0.1], [0.8, 0.22], [0, 0.24]], dk, -1.1, 0, 0); tube(p, [[-1.1, 0.2, 0], [-1.35, 1.4, 0], [-1.0, 2.5, 0], [-0.1, 2.85, 0]], 0.08, metal(0x9aa5b1));
  const h = grp(p, 0.3, 2.75, 0); h.rotation.z = 0.2; lathe(h, [[0.12, 0.6], [0.35, 0.55], [0.75, 0.05], [0.78, 0]], paint(0x2f6b4a, { side: THREE.DoubleSide }));
  ball(h, 0, -0.08, 0, 0.42, 0.36, 0.42, new THREE.MeshBasicMaterial({ color: 0xfff1b0, toneMapped: false })); cyl(h, 0.28, 0.28, 0.25, paint(0xf4f1ea), 0, 0.22, 0);
  glow(p, 0.33, 2.55, 0.1, 2.4); cyl(p, 0.01, 0.01, 0.01, matte(0xffffff), 1.6, 0, 0);
};
const fridge = p => {
  const c = paint(0xe8ecf1), g = grp(p, -0.3, 0, -0.3); box(g, 2.3, 4.4, 1.6, c, 0, 2.25, -0.2, 0.12);
  box(g, 2.0, 2.55, 0.04, matte(0xdbeaf2), 0, 1.45, 0.62, 0.02); for (const y of [0.95, 1.85]) box(g, 1.9, 0.05, 0.2, glass(0xaed8ea, 0.7), 0, y, 0.68, 0.01); cyl(g, 0.17, 0.17, 0.55, paint(0xffffff), -0.6, 1.25, 0.68); cyl(g, 0.15, 0.15, 0.4, paint(COL.orange), 0.0, 1.18, 0.68); ball(g, 0.55, 0.4, 0.7, 0.2, 0.2, 0.15, paint(0x69b05a)); ball(g, 0.2, 2.05, 0.7, 0.18, 0.18, 0.12, paint(0xd5443c));
  box(g, 2.3, 1.35, 0.18, c, 0, 3.75, 0.72, 0.07); box(g, 0.08, 0.6, 0.12, metal(), 0.9, 3.6, 0.86, 0.04);
  const d = grp(g, -1.15, 1.5, 0.66); d.rotation.y = -0.62; box(d, 2.3, 2.95, 0.18, c, 1.15, 0, 0.1, 0.07); box(d, 0.08, 0.8, 0.12, metal(), 2.05, 0.4, 0.26, 0.04);
  child(p, 1.15, 2.3, { turn: -2.23, shirt: 0xd98a3c, hands: [[-0.28, 1.6, 0.82], [0.28, 1.65, 0.82]] });
};
const aircon = p => {
  wallBoard(p, 6.2, 4.4, -0.9);
  box(p, 3.6, 1.05, 0.55, paint(0xfbfcfd), -0.9, 3.55, -0.55, 0.22); box(p, 3.2, 0.16, 0.06, matte(0x3a414b), -0.9, 3.2, -0.26, 0.03); const v = box(p, 3.2, 0.05, 0.34, paint(0xeef1f4), -0.9, 3.0, -0.18, 0.02); v.rotation.x = 0.55; ball(p, 0.55, 3.7, -0.26, 0.05, 0.05, 0.03, new THREE.MeshBasicMaterial({ color: 0x4ade80, toneMapped: false }));
  for (const x of [-2.0, -0.9, 0.2]) { const t = tube(p, [[x, 2.85, -0.1], [x + 0.1, 2.45, 0.25], [x - 0.05, 2.05, 0.45], [x + 0.12, 1.7, 0.7]], 0.035, matte(0x8ccbe8)); t.userData.noShadow = true; }
  const g = grp(p, 1.85, 0, 0.5); g.rotation.y = -0.5; fanStand(g, 0, 0, 0.72);
};

// ── 콘센트 하나에 세 기구
const plugs = p => {
  wallBoard(p, 8.4, 3.8, -1.6); outlet(p, 0, 2.55, -1.47);
  box(p, 1.55, 0.6, 0.5, paint(0xfaf8f2), 0, 2.5, -1.15, 0.12);
  const P = [[-0.55, 2.45, -0.72], [0.0, 2.45, -0.72], [0.55, 2.45, -0.72]]; P.forEach(([x, y, z]) => { const g = plug(p, x, y, z, 0x3a414b); g.scale.setScalar(0.66); });
  const cord = (from, pts) => tube(p, [from, [from[0] * 1.5, from[1] - 0.45, -0.3], ...pts], 0.07, matte(0x30353d));
  const heater = grp(p, -2.9, 0, 0.1); box(heater, 2.1, 1.7, 0.6, paint(0x8c949e), 0, 1.05, 0, 0.14); box(heater, 1.8, 1.3, 0.04, matte(0x33261f), 0, 1.08, 0.31, 0.02); for (let i = 0; i < 4; i++) cyl(heater, 0.05, 0.05, 1.7, new THREE.MeshBasicMaterial({ color: 0xff7a2a, toneMapped: false }), 0, 0.65 + i * 0.3, 0.36, 12).rotation.z = H; for (let i = 0; i < 9; i++) line(heater, [-0.85 + i * 0.212, 0.42, 0.43], [-0.85 + i * 0.212, 1.74, 0.43], metal(0xc3ccd6), 0.012); for (const x of [-0.8, 0.8]) box(heater, 0.3, 0.2, 0.9, paint(0x3a414b), x, 0.1, 0, 0.04);
  cord(P[0], [[-1.3, 0.6, -0.7], [-2.0, 0.25, -0.5]]);
  const kt = grp(p, 0.15, 0, 0.9); cyl(kt, 0.62, 0.62, 0.16, paint(0x3a414b), 0, 0.08, 0); lathe(kt, [[0, 0.16], [0.6, 0.16], [0.62, 0.3], [0.5, 1.35], [0.42, 1.45], [0, 1.46]], metal(0xd8dee5, { roughness: 0.22 })); ball(kt, 0, 1.52, 0, 0.12, 0.09, 0.12, paint(0x2b3038)); tube(kt, [[0.45, 1.35, 0], [1.0, 1.2, 0], [1.02, 0.6, 0], [0.55, 0.45, 0]], 0.1, paint(0x2b3038)); const sp = cyl(kt, 0.07, 0.17, 0.5, metal(0xd8dee5), -0.62, 1.15, 0); sp.rotation.z = 0.8;
  cord(P[1], [[0.15, 0.7, -0.5], [0.2, 0.12, -0.05], [0.15, 0.1, 0.4]]);
  const ir = grp(p, 2.85, 0, 0.3); ir.rotation.y = -0.25; const sh = new THREE.Shape(); sh.moveTo(-0.95, -0.55); sh.lineTo(0.2, -0.55); sh.quadraticCurveTo(0.85, -0.45, 1.15, 0); sh.quadraticCurveTo(0.85, 0.45, 0.2, 0.55); sh.lineTo(-0.95, 0.55); sh.closePath();
  const ex = (d, m, y) => { const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }); g.rotateX(-H); mesh(ir, g, m, 0, y, 0); }; ex(0.07, metal(0xcfd6de), 0.06); ex(0.34, paint(0x2f8a63), 0.2);
  tube(ir, [[-0.75, 0.55, 0], [-0.65, 1.15, 0], [0.1, 1.22, 0], [0.55, 0.55, 0]], 0.16, paint(0xf4f1ea));
  cord(P[2], [[1.5, 0.5, -0.6], [1.6, 0.12, 0.2], [1.95, 0.55, 0.35]]);
  return { out: [0, 3.2, -1.3], heater: [-2.9, 1.95, 0.4], kettle: [0.15, 1.6, 0.9], iron: [2.85, 1.3, 0.3] };
};

// ── 전신기
const telegraph = p => {
  wood(p, -3.4, 0, 2.6, 2.0, 0.15); wood(p, 2.2, 0, 4.4, 2.6, 0.15);
  const k = grp(p, -3.4, 0.15, 0); box(k, 1.6, 0.14, 0.8, paint(COL.dark), 0, 0.07, 0, 0.04); for (const x of [-0.62, 0.55]) cyl(k, 0.1, 0.12, 0.2, metal(BRASS), x, 0.22, 0); const lv = grp(k, -0.6, 0.42, 0); lv.rotation.z = 0.08; box(lv, 1.55, 0.09, 0.16, metal(BRASS), 0.75, 0, 0, 0.03); cyl(lv, 0.24, 0.24, 0.12, paint(0x2b3038), 1.45, 0.17, 0); cyl(lv, 0.07, 0.07, 0.12, metal(), 1.45, 0.07, 0); cyl(lv, 0.08, 0.08, 0.5, metal(), 0.15, -0.02, 0).rotation.x = H;
  for (const x of [-2.2, -0.9]) { cyl(p, 0.07, 0.1, 2.6, matte(0x8a5a35), x, 1.3, -1.6); box(p, 0.5, 0.08, 0.1, matte(0x8a5a35), x, 2.45, -1.6, 0.02); }
  for (const dz of [-0.18, 0.18]) wire(p, [[-3.9, 0.45, dz], [-4.3, 0.6, -0.9], [-3.2, 1.9, -1.6 + dz], [-2.2, 2.55, -1.6 + dz], [-1.55, 2.25, -1.6 + dz], [-0.9, 2.55, -1.6 + dz], [0.0, 1.2, -1.2 + dz], [0.65, 0.45, -0.4 + dz], [1.05, 0.35, dz]], 0x3a3f48, 0.028);
  const e = grp(p, 1.35, 0.15, 0); for (const z of [-0.3, 0.3]) { cyl(e, 0.09, 0.09, 1.0, metal(0x8d98a5), 0, 0.5, z); for (let i = 0; i < 12; i++) torus(e, 0.17, 0.035, metal(COPPER, { roughness: 0.3 }), 0, 0.18 + i * 0.058, z).rotation.x = H; cyl(e, 0.22, 0.22, 0.05, paint(COL.dark), 0, 0.9, z); }
  box(e, 0.24, 0.1, 0.95, metal(0x77828f), 0, 1.16, 0, 0.02); box(e, 1.9, 0.09, 0.14, metal(BRASS), 0.85, 1.22, 0, 0.03); box(e, 0.14, 1.2, 0.3, metal(BRASS), 1.3, 0.6, -0.3, 0.03); cyl(e, 0.07, 0.07, 0.7, metal(), 1.3, 1.22, -0.1).rotation.x = H; const nd = mesh(e, new THREE.ConeGeometry(0.07, 0.26, 16), metal(0x6d7681), 1.75, 1.06, 0); nd.rotation.z = PI;
  const paper = matte(0xfffbef, { side: THREE.DoubleSide }); box(p, 4.0, 0.03, 0.5, paper, 4.25, 1.0, 0, 0.005);
  for (const [x, w] of [[3.35, 0.09], [3.6, 0.32], [4.05, 0.09], [4.3, 0.09], [4.55, 0.32], [5.05, 0.32], [5.5, 0.09]]) box(p, w, 0.01, 0.1, matte(0x23262c), x, 1.022, 0, 0.004);
  const roll = grp(p, 2.0, 1.0, 0); for (const x of [0]) { cyl(roll, 0.3, 0.3, 0.46, paper, x, -0.32, 0).rotation.x = H; cyl(roll, 0.07, 0.07, 0.6, metal(), x, -0.32, 0).rotation.x = H; } box(p, 0.1, 0.55, 0.12, metal(BRASS), 2.0, 0.42, -0.34, 0.02); const out = cyl(p, 0.16, 0.16, 0.55, metal(0xaab3bd), 6.15, 0.82, 0); out.rotation.x = H; box(p, 0.1, 0.7, 0.12, metal(BRASS), 6.15, 0.45, -0.34, 0.02);
  return { key: [-2.55, 1.0, 0], mag: [1.35, 0.7, 0.55], tape: [4.6, 1.1, 0.25], line: [-1.55, 2.3, -1.6] };
};

// ── 향원정 연못가의 발전소와 건청궁
const hyang = (p, x, z) => {
  const g = grp(p, x, 0, z), wd = matte(0x8e3b2e), gr = matte(0x3f7561), tile = matte(0x43494f);
  cyl(g, 1.5, 1.7, 0.4, matte(0xb9b0a0), 0, 0.2, 0, 6);
  const floor = (y, r, h) => { for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; cyl(g, 0.07, 0.07, h, wd, cos(a) * r, y + h / 2, sin(a) * r, 16); } cyl(g, r * 0.82, r * 0.82, h * 0.82, matte(0xefe2c4), 0, y + h * 0.43, 0, 6).rotation.y = 0; cyl(g, r + 0.14, r + 0.14, 0.08, wd, 0, y + 0.04, 0, 6); cyl(g, r + 0.06, r + 0.06, 0.14, gr, 0, y + h, 0, 6); };
  const roof = (y, r, h, top) => { lathe(g, [[r, 0], [r * 0.72, h * 0.22], [r * 0.34, h * 0.66], [top, h]], tile, 0, y, 0, 6); for (let i = 0; i < 6; i++) { const a = i * PI / 3, b = a + PI / 3; line(g, [sin(a) * r, y + 0.02, cos(a) * r], [sin(b) * r, y + 0.02, cos(b) * r], matte(0x2f353b), 0.045); } };
  floor(0.4, 0.95, 0.85); roof(1.3, 1.55, 0.55, 0.62); floor(1.78, 0.62, 0.7); roof(2.55, 1.2, 0.95, 0.04); cyl(g, 0.02, 0.12, 0.3, metal(BRASS), 0, 3.6, 0);
};
const palace = p => {
  box(p, 13, 0.3, 8.4, matte(0x8fae62), 0, -0.2, 0, 0.14);
  const pond = cyl(p, 3.2, 3.2, 0.06, paint(0x6fb3c4, { roughness: 0.15 }), -0.7, -0.02, 0.6, 72); pond.scale.z = 0.72;
  const rim = torus(p, 3.2, 0.11, matte(0xb9b0a0), -0.7, 0.01, 0.6); rim.rotation.x = H; rim.scale.y = 0.72;
  hyang(p, -0.8, 0.7);
  for (let i = 0; i <= 10; i++) { const x = 0.55 + i * 0.22, y = 0.16 + sin(i / 10 * PI) * 0.22; box(p, 0.24, 0.07, 0.62, matte(0x9a6a42), x, y, 1.2, 0.02); if (i % 2 === 0) for (const k of [-0.3, 0.3]) box(p, 0.05, 0.34, 0.05, matte(0x8e3b2e), x, y + 0.17, 1.2 + k, 0.01); }
  house(p, -2.9, 0, -2.6, 2.1, { style: 'tile' }); house(p, -5.0, 0, -1.0, 1.4, { style: 'tile', turn: 0.5 });
  for (const [x, y, z] of [[-2.9, 0.76, -1.68], [-4.72, 0.52, -0.42]]) { for (const k of [-0.3, 0.3]) box(p, 0.3, 0.34, 0.04, new THREE.MeshBasicMaterial({ color: 0xffd75a, toneMapped: false }), x + k, y, z + 0.02, 0.01); glow(p, x, y, z + 0.3, 1.5); }
  const g = grp(p, 3.9, 0, -1.6); box(g, 2.3, 1.3, 1.7, matte(0xb0603f), 0, 0.65, 0, 0.05); const sh = new THREE.Shape(); sh.moveTo(-1.3, 0); sh.lineTo(0, 0.7); sh.lineTo(1.3, 0); const e = new THREE.ExtrudeGeometry(sh, { depth: 1.9, bevelEnabled: false }); mesh(g, e, matte(0x4a4f55), 0, 1.3, -0.95); box(g, 0.5, 0.75, 0.04, matte(0x6b4a2e), -0.4, 0.38, 0.86, 0.01); box(g, 0.5, 0.4, 0.04, matte(0xe2d3b2), 0.5, 0.75, 0.86, 0.01);
  cyl(g, 0.2, 0.27, 2.2, matte(0x8f4a32), 0.75, 2.1, -0.35); [[0.8, 3.4, 0.28], [1.1, 3.75, 0.36], [1.55, 4.0, 0.44]].forEach(([x, y, r]) => { const m = ball(g, x, y, -0.35, r, r * 0.82, r, matte(0xd9d5cf)); m.userData.noShadow = true; });
  const poles = [[2.5, -0.5], [1.4, -2.0]]; for (const [x, z] of poles) { cyl(p, 0.06, 0.09, 2.2, matte(0x6b4a2e), x, 1.1, z); box(p, 0.4, 0.07, 0.07, matte(0x6b4a2e), x, 2.1, z, 0.01); }
  tube(p, [[2.8, 1.1, -0.9], [2.5, 2.15, -0.5], [1.95, 1.9, -1.3], [1.4, 2.15, -2.0], [-0.2, 1.8, -2.8], [-1.8, 1.75, -3.0], [-2.9, 1.7, -2.7]], 0.026, matte(0x23262c));
  for (const [x, z, s, k] of [[-5.6, -3.0, 2.0, 1], [-5.0, 2.4, 1.7, 0], [5.3, 1.5, 1.9, 0], [4.4, 3.0, 1.4, 1], [-0.4, -3.7, 1.6, 1], [2.3, -3.6, 1.7, 0], [5.6, -3.2, 1.8, 1]]) tree(p, x, -0.05, z, s, k);
  return { pav: [-0.8, 3.5, 0.7], house: [-2.9, 2.2, -2.3], plant: [3.9, 2.1, -1.2] };
};

export const SCENES = {
  'bri1': one(p => lamp(p, { cells: 1 }), { look: [0, 0.4, 0] }),
  'bri2': one(p => lamp(p, { cells: 2 }), { look: [0, 0.4, 0] }),
  'sw-on': one(p => lamp(p, { cells: 1, closed: true }), { look: [0, 0.6, 0] }),
  'try-a': tb('ok'),
  'try-b': tb('sameR'),
  'try-c': tb('apart'),
  'try-d': tb('glass'),
  'q-plus': tb('sameL', true),
  'q-glass': tb('glass', true),
  'q-ok': tb('ok', true),
  'q-broken': tb('broken', true),
  'q-minus': tb('sameR', true),
  'tester': one(p => { const h = holder(p, -2.3, -1.4, { n: 2 }), s = socket(p, 2.9, -1.4, { on: true }); link(p, [h.right, R], [s.left, L], { color: RED });
    link(p, [h.left, L], [[-0.95, 0.19, 0.75], [1, -0.05, 0]], { color: BLACK, mid: [[-4.9, 0.08, -0.6], [-3.4, 0.08, 0.6]] }); link(p, [s.right, R], [[0.95, 0.19, 0.75], [-1, -0.05, 0]], { color: BLACK, mid: [[4.3, 0.08, -0.6], [3.2, 0.08, 0.6]] });
    const n = grp(p, 0, 0.17, 0.75); cyl(n, 0.09, 0.09, 1.9, metal(0x9aa5b1), 0, 0, 0).rotation.z = H; cyl(n, 0.2, 0.2, 0.07, metal(0x8a95a2), -0.98, 0, 0).rotation.z = H; cyl(n, 0.005, 0.09, 0.3, metal(0x9aa5b1), 1.1, 0, 0).rotation.z = -H;
    const gr = cyl(p, 0.11, 0.11, 2.0, glass(0x9fd4e8, 0.7), -2.6, 0.12, 2.2); gr.rotation.z = H; for (const x of [-3.6, -1.6]) ball(p, x, 0.12, 2.2, 0.11, 0.11, 0.11, glass(0x9fd4e8, 0.8));
    const rb = torus(p, 0.55, 0.055, matte(0xc9793a), 0, 0.06, 2.2); rb.rotation.x = H; rb.scale.set(1.25, 0.8, 1); const ch = grp(p, 2.5, 0.0, 2.2); ch.scale.setScalar(0.85); chopsticks(ch);
    return { nail: [0.3, 0.25, 0.75], clipA: [-1.25, 0.3, 0.75], clipB: [1.25, 0.3, 0.75], rod: [-2.6, 0.2, 2.3], band: [0, 0.1, 2.6], stick: [2.5, 0.15, 2.3], bulb: [2.9, 1.8, -1.4] }; }, { view: [13, 10], look: [0, 0.4, 0.2], px: 180 }),
  'part-wire': one(p => { link(p, [[-1.55, 0.14, 0.7], [-1, 0, 0]], [[1.55, 0.14, 0.7], [1, 0, 0]], { color: RED, mid: [[-0.4, 0.08, -0.55], [0.4, 0.08, -0.55]] }); return { metal: [-1.55, 0.14, 0.7] }; }, { view: [6, 4], look: [0, 0, 0] }),
  'part-holder': one(p => { holder(p, 0, 0, { n: 1 }); return {}; }, { view: [5, 4], look: [0, 0.3, 0] }),
  'part-switch': one(p => { knife(p, 0, 0, {}); return {}; }, { view: [5, 4], look: [0, 0.4, 0], px: 240 }),
  'series': one(p => { cell(p, -0.95, 0.32, 0, { marks: 'both' }); cell(p, 0.95, 0.32, 0, { marks: 'plus' }); return { l: [-1.8, 0.45, 0], r: [1.95, 0.4, 0], jp: [-0.14, 0.62, 0], jm: [0.18, 0.62, 0] }; }, { view: [6, 3], look: [0, 0.3, 0], elev: 0.62, px: 260 }),
  'dev-motor': one(p => { motor(p, 0, 0, {}); return {}; }, { view: [5, 4.5], look: [0, 0.7, 0], elev: 0.45, turn: -0.5, px: 220 }),
  'dev-buzzer': one(p => { buzzer(p, 0, 0); return {}; }, { view: [4, 3], look: [0, 0.3, 0], elev: 0.7, turn: -0.2, px: 260 }),
  'dev-led': one(p => { const g = grp(p, 0, 0.36, -0.6); g.rotation.x = -H; led(g, 0, 0, 0, { long: 'left' }); return { a: [-0.5, 0.3, 0.7], b: [0.5, 0.3, 0.3] }; }, { view: [4, 4], look: [0, 0.2, 0.2], elev: 1.0, turn: -0.15, px: 260 }),
  'motor-run': one(p => { const h = holder(p, 0, 1.6, { n: 1 }), m = motor(p, 0, -1.6, { y: 0.9 });
    link(p, [m.left, [1, 0, 0.1]], [h.left, L], { color: BLACK, mid: [[-2.2, 0.1, -1.7], [-2.3, 0.08, 0.2]] }); link(p, [m.right, [-1, 0, 0.1]], [h.right, R], { color: RED, mid: [[2.2, 0.1, -1.7], [2.3, 0.08, 0.2]] });
    return { hub: m.hub, top: [0, 2.1, -0.7], right: [1.2, 0.9, -0.7], left: [-1.2, 0.9, -0.7], cell: [0, 0.8, 1.6] }; }, { view: [8, 8], look: [0, 0.6, 0], elev: 0.72 }),
  'flash': one(p => { const body = paint(0x2f6b4a, { side: THREE.DoubleSide }), inner = matte(0x1f3d2e, { side: THREE.DoubleSide });
    const shell = (r, x0, x1, m) => { const s = mesh(p, new THREE.CylinderGeometry(r, r, x1 - x0, 48, 1, true, 0, PI), m, (x0 + x1) / 2, 0.8, 0); s.rotation.z = H; s.rotation.y = 0; s.rotation.order = 'ZYX'; s.rotation.set(0, 0, H); s.rotation.y = 0; s.geometry.rotateY(H); return s; };
    shell(0.56, -2.45, 2.15, body); shell(0.5, -2.4, 2.15, inner);
    for (const y of [1.45, 0.15]) box(p, 4.6, 0.09, 0.08, body, -0.15, y, 0.0, 0.02);
    box(p, 0.16, 1.2, 0.7, body, -2.5, 0.8, -0.2, 0.05);
    cell(p, -1.04, 0.8, 0.1, { r: 0.4, marks: 'both' }); cell(p, 1.04, 0.8, 0.1, { r: 0.4, flip: true, marks: 'both' });
    const sp = []; for (let i = 0; i <= 80; i++) { const t = i / 80, a = t * PI * 8; sp.push([-2.42 + 0.46 * t, 0.8 + cos(a) * 0.22, 0.1 + sin(a) * 0.22]); } tube(p, sp, 0.03, metal(0xc3ccd6), { n: 200 });
    tube(p, [[-2.42, 0.6, 0.15], [-2.3, 0.3, 0.3], [0, 0.29, 0.35], [2.1, 0.3, 0.3], [2.25, 0.55, 0.1]], 0.035, metal(BRASS));
    box(p, 0.12, 0.6, 0.6, metal(BRASS), 2.2, 0.8, 0.0, 0.02);
    const bl = grp(p, 2.26, 0.8, 0.1); bl.rotation.z = -H; bulb(bl, 0, 0, 0, { s: 0.55 });
    const rf = mesh(p, new THREE.CylinderGeometry(1.0, 0.5, 0.95, 48, 1, true, PI / 2 * 0, PI), metal(0xdfe5ec, { side: THREE.DoubleSide }), 2.75, 0.8, 0); rf.geometry.rotateY(H); rf.rotation.z = -H;
    const rim = torus(p, 1.02, 0.09, body, 3.24, 0.8, 0); rim.rotation.y = H;
    const gl = cyl(p, 0.98, 0.98, 0.04, glass(0xcfe4ee, 0.22), 3.26, 0.8, 0); gl.rotation.z = H;
    box(p, 0.7, 0.16, 0.4, paint(COL.orange), -0.2, 1.46, -0.05, 0.06);
    return { pl: [-1.8, 0.9, 0.5], p1: [-0.3, 1.2, 0.3], p2: [0.3, 1.2, 0.3], mr: [1.75, 0.9, 0.5], nubs: [0, 0.8, 0.45] }; }, { view: [9, 5], look: [0.2, 0.8, 0], elev: 0.36, turn: 0, px: 200 }),
  'led-wrong': one(p => { const h = holder(p, 0, 1.6, { n: 2, flip: true }); const g = grp(p, 0, 0.36, -1.7); g.rotation.x = -H; led(g, 0, 0, 0, { long: 'right', legL: 1.75, legS: 1.0 }); 
    const sEnd = [-0.55, 0.36, -0.7], lEnd = [0.55, 0.36, 0.05];
    link(p, [sEnd, [1, 0, -0.12]], [h.left, L], { color: RED, mid: [[-2.6, 0.1, -0.2]] }); link(p, [lEnd, [-1, 0, -0.12]], [h.right, R], { color: BLACK, mid: [[2.6, 0.1, 0.4]] });
    return { short: [-0.45, 0.4, -1.1], long: [0.5, 0.4, -0.75], plus: [h.plus[0] + 0.55, 0.7, 1.6], minus: [h.minus[0] - 0.55, 0.7, 1.6], led: [0, 0.8, -2.2] }; }, { view: [10, 8], look: [0, 0.3, 0], elev: 0.95 }),
  'palace': one(palace, { view: [16, 12], look: [0, 1.0, 0], elev: 0.55, turn: -0.12, px: 130, ground: 0.14 }),
  'mm1': one(p => winding1(p, 0.55), { view: [8, 5], look: [0.3, 0.5, 0], elev: 0.62 }),
  'mm2': one(sanding, { view: [7, 5], look: [0.1, 0.2, 0], elev: 0.85 }),
  'mm3': one(p => magCircuit(p, { closed: false }), { look: [0, 0.2, 0] }),
  'mm4': one(nearClips, { look: [0, 0.2, 0] }),
  'onoff-on': up({ list: [[-0.8, 0.2, 3], [0, 0.1, 2], [0.8, 0, 3]] }),
  'onoff-off': up({ closed: false, under: 9 }),
  'onoff-closed-bare': up({ closed: true, under: 9 }),
  'str1': up({ cells: 1, list: [[-1.2, 0.1, 2], [-0.4, 0.3, 2], [0.4, 0.3, 2], [1.2, 0.1, 2]] }),
  'str2': up({ cells: 2, list: [[-1.7, 0, 3], [-0.85, 0.3, 3], [0, 0.45, 3], [0.85, 0.3, 3], [1.7, 0, 3]] }, { view: [13, 10], look: [1.6, 1.7, 0] }),
  'pole-first': one(p => withCompass(p, true), { view: [10, 8], look: [0, 0.2, 0] }),
  'pole-second': one(p => withCompass(p, false), { view: [10, 8], look: [0, 0.2, 0] }),
  'compass-q': one(p => withCompass(p, false, false), { view: [10, 8], look: [0, 0.2, 0] }),
  'repel': one(repel, { view: [11, 10], look: [0.6, 1.2, 0], elev: 0.42 }),
  'crane': one(crane, { view: [10, 8], look: [-0.6, 2.0, 0], elev: 0.3, turn: -0.12, px: 170 }),
  'use-fan': one(p => fanStand(p), { view: [5, 6], look: [0, 1.9, 0], elev: 0.2, turn: -0.45, px: 180 }),
  'use-speaker': one(speaker, { view: [5.5, 6], look: [0, 1.9, 0], elev: 0.2, turn: -0.42, px: 180 }),
  'use-maglev': one(maglev, { view: [14, 7], look: [0, 1.7, 0], elev: 0.3, turn: -0.42, px: 140 }),
  'use-lock': one(doorLock, { view: [7, 8], look: [0, 2.5, 0], elev: 0.16, turn: 0.28, px: 180, ground: 0 }),
  'save-plug': one(unplug, { view: [8, 6], look: [0.5, 1.7, 0], elev: 0.2, turn: -0.2, px: 180 }),
  'save-led': one(ledLamp, { view: [6, 6], look: [-0.2, 1.8, 0], elev: 0.2, px: 180 }),
  'save-fridge': one(fridge, { view: [8, 7], look: [0.2, 2.2, 0], elev: 0.26, turn: 0.2, px: 160 }),
  'save-air': one(aircon, { view: [8.5, 6.5], look: [0, 2.2, 0], elev: 0.18, turn: -0.12, px: 160 }),
  'plugs': one(plugs, { view: [11, 7], look: [0, 1.6, 0], elev: 0.34, turn: 0, px: 170 }),
  'telegraph': one(telegraph, { view: [13, 7], look: [0.8, 1.0, 0], elev: 0.5, turn: -0.1, px: 150 }),
  'arm': one(p => craneArm(p, { closed: true }), { view: [12, 10], look: [0.3, 2.0, 0], elev: 0.36, px: 160 }),
  'arm-drop': one(p => craneArm(p, { closed: false, drop: true, cup: true }), { view: [12, 10], look: [0.3, 2.0, 0], elev: 0.36, px: 160 }),
  'clip-wire': one(p => { const g = grp(p, -1.9, 0.5, 0); g.scale.setScalar(3); const t = croc(g, [0, 0, 0], [-1, 0, 0], RED), tail = [-1.9 + t[0] * 3, 0.5, 0];
    tube(p, [tail, [tail[0] + 0.7, 0.45, 0.05], [tail[0] + 1.5, 0.2, 0.55], [2.0, 0.17, 0.75], [2.75, 0.17, 0.4]], 0.16, matte(RED, { roughness: 0.45 }), { n: 140 });
    for (let i = 0; i < 6; i++) { const a = i * PI / 3, dy = cos(a) * 0.065, dz = sin(a) * 0.065; tube(p, [[2.68, 0.17 + dy * 0.8, 0.44 + dz * 0.8], [3.1, 0.17 + dy, 0.15 + dz], [3.55, 0.17 + dy * 1.5, -0.17 + dz * 1.5]], 0.032, metal(COPPER, { roughness: 0.28 })); }
    return { tip: [-1.75, 0.62, 0.1], cover: [-0.6, 0.85, 0.1], copper: [3.35, 0.25, 0] }; }, { view: [8, 4], look: [0.6, 0.3, 0.2], elev: 0.62, px: 220 }),
  'opener': { bleed: true, elev: 0.62, turn: -0.16, px: 200, view: [8.6, 7], look: [0, 0.6, 0], ground: 0, build: p => { p.parent.background = new THREE.Color(0xdfe8d8); box(p, 30, 0.3, 30, matte(0xd8ad74, { roughness: 0.8 }), 0, -0.16, 0, 0.02); for (let i = -9; i <= 9; i++) box(p, 30, 0.004, 0.025, matte(0xb98a55), 0, 0.0, i * 1.5 + 0.4, 0.001); lamp(p, { cells: 2, closed: true }); return {}; } },
};
