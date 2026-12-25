// 6-1 3단원 「식물의 구조와 기능」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { ball, seed, pool, beaker, dish, drop, hotplate, steam } from './parts-water.js';
import { microscope } from './parts-life.js';
import { N, mix } from './parts-land.js';
import * as B from './parts-s61-u03.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.32, turn: -0.25, px: 190, view: [9, 8], look: [0, 1.6, 0], ground: 0.2, ...o, build });
const soilBlock = (p, w, h, d) => { box(p, w, h, d, matte(0x8a5f3c), 0, h / 2, -d / 2, 0.03); B.dots(p, N(520, i => [(seed(i + 1) - 0.5) * (w - 0.1), 0.05 + seed(i + 77) * (h - 0.1), 0.004, 0.035, 0.028, 0.02, [0x6d4628, 0xa87a50, 0x5c3b22, 0xbf9468][i % 4]])); box(p, w, 0.07, d, matte(0x74502f), 0, h, -d / 2, 0.02); };

// ── 식물 전체
const wholePlant = p => {
  soilBlock(p, 5, 2.5, 1.2);
  tube(p, [[0, 2.45, 0.08], [0.02, 1.6, 0.1], [-0.08, 0.9, 0.1], [0.02, 0.3, 0.1]], 0.07, matte(B.ROOT));
  B.roots(p, 0, 2.4, 0.09, { n: 9, len: 1.2, spread: 1.6, r: 0.028, depth: 0.08 }); B.roots(p, 0, 1.55, 0.09, { n: 7, len: 1.0, spread: 1.2, r: 0.02, depth: 0.08, sd: 9 });
  tube(p, [[0, 2.45, -0.05], [0.04, 3.7, -0.05], [-0.03, 5.0, -0.05], [0.02, 6.0, -0.05]], 0.11, matte(B.STEM));
  B.sprig(p, [0, 3.1, -0.05], { a: 12, s: 0.95 }); B.sprig(p, [0.03, 3.9, -0.05], { a: 172, s: 0.95 }); B.sprig(p, [0, 4.6, -0.05], { a: 30, s: 0.8 }); B.sprig(p, [-0.02, 5.2, -0.05], { a: 155, s: 0.7 });
  const f = grp(p, 0.02, 6.05, -0.05); f.rotation.x = 0.55; cyl(f, 0.3, 0.14, 0.22, matte(0x5f8f35), 0, 0, 0); N(12, i => B.petal(f, 0.82, 0.36, 0.16, B.petalMat(0xf2b824), { a: i * PI / 6, y: 0.08, open: 1.25 })); ball(f, 0, 0.14, 0, 0.3, 0.16, 0.3, matte(0x7a4a1d)); B.dots(f, N(40, i => { const a = i * 2.4, r = 0.27 * Math.sqrt(i / 40); return [cos(a) * r, 0.29 - r * 0.25, sin(a) * r, 0.035, 0.03, 0.035, 0xc8862a]; }));
  return { flower: [0.75, 6.35, 0.2], leaf: [0.85, 3.4, -0.25], stem: [0.08, 2.75, 0], root: [1.2, 1.6, 0.1], soil: [-2.0, 1.0, 0.02] };
};

// ── 세포 관찰
const onionPeel = p => {
  const R = 1.35, L = 2.3, T = 0.42;
  const wid = v => Math.sqrt(Math.max(0.06, 1 - Math.abs(v) ** 2.6));
  // 휜 양파 한 겹: v는 길이 방향(-1~1), a는 휜 각도, lift는 안쪽 면에서 띄운 높이
  const at = (v, a, lift = 0) => [v * L, R * (1 - cos(a)) * wid(v) + lift, sin(a) * R * wid(v)];
  const sheet = (fn, nu, nv, mat) => { const geo = new THREE.PlaneGeometry(1, 1, nu, nv), q = geo.attributes.position; for (let i = 0; i < q.count; i++) q.setXYZ(i, ...fn(q.getX(i) + 0.5, q.getY(i) + 0.5)); geo.computeVertexNormals(); return mesh(p, geo, mat); };
  const M = 1.05, both = c => matte(c, { side: THREE.DoubleSide });
  const ang = w => (w * 2 - 1) * M;
  sheet((u, w) => at(u * 2 - 1, ang(w), T), 48, 24, both(0xfbf8e6));
  sheet((u, w) => at(u * 2 - 1, ang(w), 0), 48, 24, both(0xe9ddb0));
  for (const s of [-1, 1]) { sheet((u, w) => at(u * 2 - 1, s * M, w * T), 48, 3, both(0xd9e2a4)); tube(p, N(30, i => at(i / 29 * 2 - 1, s * M, T)), 0.028, matte(0xb9c878)); sheet((u, w) => at(s, ang(w), u * T), 3, 24, both(0xdfe0ac)); }
  for (const a of [-0.6, -0.2, 0.2, 0.6]) tube(p, N(30, i => at(i / 29 * 1.9 - 0.95, a, T + 0.006)), 0.008, matte(0xe4ddb8));
  // 벗겨 내는 얇은 막: 오른쪽 끝부터 들려 올라간다
  const film = (u, w) => { const v = -0.05 + 0.9 * u, a = (w * 2 - 1) * 0.72, q = at(v, a, T + 0.02); const k = u * u; return [q[0] - 0.75 * k, q[1] + 1.75 * k - 0.2 * u * (w * 2 - 1) ** 2, q[2] * (1 - 0.3 * u)]; };
  const f = sheet(film, 32, 20, B.soft(0xfff6c4, 0.5)); f.userData.noShadow = true;
  for (const w of [0, 1]) tube(p, N(30, i => film(i / 29, w)), 0.018, matte(0xc7b56a));
  tube(p, N(20, i => film(1, i / 19)), 0.018, matte(0xc7b56a));
  const grip = film(1, 0.5), head = [grip[0] + 2.3, grip[1] + 1.5, grip[2] + 0.2];
  for (const s of [-1, 1]) tube(p, [[grip[0], grip[1] + s * 0.02, grip[2] + s * 0.03], [grip[0] + 1.0, grip[1] + 0.66 + s * 0.2, grip[2] + 0.1 + s * 0.08], head], 0.065, metal(0x9eabb3));
  ball(p, ...head, 0.11, 0.11, 0.11, metal(0x9eabb3));
  B.onion(p, -2.7, 0.75, -1.9, 1.15, { leaves: false });
  return { layer: at(-0.6, 0.3, T), skin: film(0.6, 0.5), tool: head };
};
const slideSet = p => {
  box(p, 4.4, 0.1, 1.55, glass(0xd5ecf4, 0.55), 0, 0.06, 0.6, 0.02); box(p, 1.15, 0.025, 1.0, B.soft(0xf0c9d8, 0.8), 0, 0.125, 0.6, 0.01);
  const cv = box(p, 1.2, 0.035, 1.2, glass(0xe8f7fc, 0.45), 0.42, 0.55, 0.6, 0.005); cv.rotation.z = 0.62; cv.userData.noShadow = true;
  line(p, [1.95, 1.6, 0.5], [0.98, 0.92, 0.6], metal(0xaeb9bf), 0.035);
  const d = grp(p, -1.6, 0.9, 0.55); d.rotation.z = -0.55; cyl(d, 0.09, 0.09, 1.3, glass(0xd8eef4, 0.55), 0, 0.55, 0); cyl(d, 0.06, 0.06, 0.6, B.soft(0xb3275a, 0.9), 0, 0.25, 0); cyl(d, 0.09, 0.02, 0.35, glass(0xd8eef4, 0.55), 0, -0.25, 0); ball(d, 0, 1.45, 0, 0.19, 0.3, 0.19, matte(0x8a3b2f));
  drop(p, -1.21, 0.32, 0.55, 0.07);
  const bt = grp(p, -1.9, 0, -1.0); lathe(bt, [[0, 0], [0.55, 0], [0.6, 0.1], [0.6, 1.1], [0.3, 1.35], [0.24, 1.55], [0.28, 1.6]], B.soft(0x8a5a26, 0.55)); cyl(bt, 0.52, 0.52, 0.7, B.soft(0xa02350, 0.9), 0, 0.4, 0); box(bt, 0.7, 0.5, 0.05, matte(0xf6efe0), 0, 0.72, 0.61, 0.02); cyl(bt, 0.3, 0.3, 0.22, matte(0x2f3a36), 0, 1.7, 0);
  return { slide: [1.9, 0.12, 1.25], skin: [-0.3, 0.15, 0.75], cover: [0.7, 0.75, 0.9], dropper: [-1.75, 1.55, 0.6], dye: [-1.9, 0.75, -0.4] };
};
const scope = p => microscope(p);
const cell3d = p => {
  const slab = (w, h, d, mat, x, y, z) => box(p, w, h, d, mat, x, y, z, 0.08);
  const wall = matte(0x8fae52), mem = matte(0xe0b64c), W = 5, Dp = 3, Ht = 1.5;
  slab(W, 0.24, Dp, wall, 0, 0.12, 0); slab(W, Ht, 0.24, wall, 0, Ht / 2, -Dp / 2 + 0.12); for (const k of [-1, 1]) slab(0.24, Ht, Dp, wall, k * (W / 2 - 0.12), Ht / 2, 0); slab(W, 0.5, 0.24, wall, 0, 0.25, Dp / 2 - 0.12);
  const iw = W - 0.62, id = Dp - 0.62;
  slab(iw, 0.1, id, matte(0xf1f0cf), 0, 0.29, 0); slab(iw, Ht - 0.22, 0.08, mem, 0, Ht / 2 + 0.06, -id / 2); for (const k of [-1, 1]) slab(0.08, Ht - 0.22, id, mem, k * iw / 2, Ht / 2 + 0.06, 0); slab(iw, 0.36, 0.08, mem, 0, 0.45, id / 2);
  ball(p, -0.8, 0.68, -0.15, 0.62, 0.45, 0.62, matte(0x9b4f7c)); ball(p, -0.7, 1.02, 0.1, 0.19, 0.12, 0.19, matte(0x6e2f56));
  return { wall: [W / 2 - 0.12, Ht, -0.9], membrane: [iw / 2, Ht - 0.1, 0.7], nucleus: [-0.8, 1.1, -0.15] };
};

// ── 뿌리
const cups = (lvA, lvB, mark) => p => {
  [[-2.1, lvA, 1.9], [2.1, lvB, 0]].forEach(([x, lv, root]) => {
    const g = grp(p, x, 0, 0); beaker(g, 0, 0, 0, { r: 1.05, h: 2.7, spout: false }); B.liquid(g, 0, 0, 0.98, lv, 0x86cbee, 0.45);
    if (mark) B.band(g, 0, 2.38, 0, 1.08);
    B.onion(g, 0, 3.05, 0, 1.0, { root, leaves: true });
  });
  return { a: [-2.1, lvA + 0.05, 1.0], b: [2.1, lvB + 0.05, 1.0], rootA: [-2.1, 1.4, 0.3], bandA: [-3.18, 2.38, 0], onionA: [-1.5, 3.3, 0.5], onionB: [2.7, 3.3, 0.5], cutB: [2.1, 2.45, 0.3] };
};
const roothair = p => {
  const g = grp(p, 0, 0, 0);
  tube(g, [[0.1, 5.2, 0], [0, 3.8, 0], [-0.04, 2.4, 0], [0, 1.0, 0]], 0.42, matte(0xead9b0)); ball(g, 0, 1.0, 0, 0.42, 0.62, 0.42, matte(0xe0c58c));
  N(260, i => { const a = i * 2.4, y = 2.0 + 2.2 * seed(i + 5), L = 0.35 + 0.6 * seed(i + 31), r = 0.4; tube(g, [[cos(a) * r, y, sin(a) * r], [cos(a) * (r + L * 0.55), y - 0.02, sin(a) * (r + L * 0.55)], [cos(a) * (r + L), y - 0.14 * seed(i), sin(a) * (r + L)]], 0.013, matte(0xfbf6e6)); });
  return { hair: [1.05, 3.2, 0.3], root: [0.25, 4.7, 0.3], tip: [0.2, 0.75, 0.35] };
};
const rootTap = p => {
  tube(p, [[0, 3.4, 0], [0.05, 2.4, 0], [-0.05, 1.3, 0], [0.04, 0.15, 0]], 0.09, matte(0xc79a5e)); B.spindle(p, 0, 3.4, 0, [[0, -1.7], [0.09, -1.3], [0.17, -0.5], [0.2, 0], [0, 0.05]], matte(0xc79a5e));
  N(13, i => { const k = i % 2 ? 1 : -1, y = 3.0 - i * 0.19, L = 1.15 - i * 0.05; tube(p, [[0, y, 0], [k * L * 0.45, y - 0.25, (seed(i) - 0.5) * 0.5], [k * L, y - 0.55 - 0.2 * seed(i + 4), (seed(i + 9) - 0.5) * 0.8]], 0.028, matte(0xd9b47c)); });
  N(9, i => { const a = i * 40; B.blade(p, 0, 3.42, 0, 0.95, '#5a9438', { rot: [-0.5 + 0.1 * (i % 3), 0, (i - 4) * 0.3], wid: 0.55, stalk: false }); });
  return { main: [0, 1.0, 0.12], side: [0.75, 2.35, 0.1], leaf: [-0.8, 4.6, 0] };
};
const rootFib = p => {
  N(5, i => tube(p, [[(i - 2) * 0.1, 2.9, 0], [(i - 2) * 0.14, 3.8, 0], [(i - 2) * 0.34, 5.0 - 0.2 * Math.abs(i - 2), 0]], 0.09, matte(0x6fa03c)));
  cyl(p, 0.3, 0.24, 0.55, matte(0xf1eedd), 0, 2.75, 0);
  B.roots(p, 0, 2.55, 0, { n: 26, len: 2.3, spread: 0.85, r: 0.028, depth: 1.0, col: 0xeadfbe });
  return { root: [0.55, 1.1, 0.2], stem: [0.3, 2.75, 0.2] };
};
const carrotP = p => { B.carrot(p, 0, 2.45, 0, 1.0); return { root: [0.3, 1.5, 0.3] }; };
const radishP = p => {
  const g = B.spindle(p, 0, 2.1, 0, [[0, -2.05], [0.07, -1.9], [0.4, -1.55], [0.66, -0.8], [0.68, -0.05], [0.5, 0.35], [0, 0.45]], paint(0xf7f4e8)); cyl(g, 0.66, 0.68, 0.45, paint(0xa9cf74), 0, 0.02, 0); ball(g, 0, 0.22, 0, 0.64, 0.3, 0.64, paint(0xa9cf74));
  N(7, i => B.blade(p, 0, 2.5, 0, 1.0, '#4f8c34', { rot: [-0.3 + 0.2 * (i % 2), 0, (i - 3) * 0.3], wid: 0.62, stalk: false }));
  N(8, i => { const a = i * 2.4; line(g, [cos(a) * 0.6, -0.9 - 0.08 * i, sin(a) * 0.6], [cos(a) * 0.95, -1.1 - 0.08 * i, sin(a) * 0.95], matte(0xe8ddc0), 0.009); });
  return { root: [0.45, 0.9, 0.5] };
};
const sweetP = p => {
  tube(p, [[-2.4, 2.45, -0.2], [-0.8, 2.7, -0.3], [0.6, 2.5, -0.2], [2.5, 2.75, -0.3]], 0.06, matte(0x7d8a45));
  [[-1.3, 1.25, 0, 0.55, 0.95], [0.15, 1.1, 0.35, -0.2, 1.1], [1.45, 1.35, -0.2, -0.7, 0.8]].forEach(([x, y, z, rz, s]) => { B.sweetpotato(p, x, y, z, s, [0, 0, rz]); tube(p, [[x - sin(rz) * 1.05 * s, y + cos(rz) * 1.05 * s, z], [x * 0.6, 2.6, -0.25]], 0.035, matte(B.ROOT)); });
  B.roots(p, 0.2, 0.15, 0.3, { n: 5, len: 0.5, spread: 0.4, r: 0.012 });
  B.sprig(p, [-0.8, 2.7, -0.3], { a: 100, s: 0.8, len: 0.3 }); B.sprig(p, [1.0, 2.55, -0.25], { a: 60, s: 0.8, len: 0.3 });
  return { root: [0.3, 1.0, 0.8], stem: [-2.0, 2.5, -0.2] };
};

// ── 줄기
const lilyHead = (p, x, y, z, c, vein) => { const g = grp(p, x, y, z); g.rotation.x = 0.5; N(6, i => { B.petal(g, 1.25, 0.46, 0.22, B.petalMat(c), { a: i * PI / 3, open: 0.62 }); if (vein) { const q = grp(g); q.rotation.y = i * PI / 3; const v = grp(q); v.rotation.x = 0.62; tube(v, [[0, 0.05, 0.03], [0, 0.55, 0.07], [0, 1.0, 0.23]], 0.022, matte(vein)); for (const k of [-1, 1]) tube(v, [[0, 0.35, 0.05], [k * 0.1, 0.62, 0.1], [k * 0.15, 0.85, 0.18]], 0.012, matte(vein)); } }); N(5, i => { const a = i * 1.26; tube(g, [[0, 0, 0], [cos(a) * 0.16, 0.55, sin(a) * 0.16], [cos(a) * 0.3, 0.95, sin(a) * 0.3]], 0.016, matte(0xc7d79a)); ball(g, cos(a) * 0.31, 1.0, sin(a) * 0.31, 0.05, 0.11, 0.05, matte(0xa8682a)); }); };
const dyeLily = after => p => {
  beaker(p, 0, 0, 0, { r: 1.0, h: 2.3, spout: false }); B.liquid(p, 0, 0, 0.93, 1.25, 0xd1263f, 0.78);
  tube(p, [[0.1, 0.12, 0], [0.04, 1.3, 0], [-0.02, 2.8, 0], [0, 3.85, 0]], 0.11, matte(B.STEM));
  B.sprig(p, [-0.02, 2.75, 0], { a: 10, s: 0.7, len: 0.25 }); B.sprig(p, [-0.02, 3.0, 0], { a: 170, s: 0.65, len: 0.25 });
  lilyHead(p, 0, 3.9, 0, after ? 0xf8dbe0 : 0xfdfbf4, after ? 0xc0304f : null);
  return { flower: [0.7, 4.8, 0.3], water: [0.7, 0.9, 0.7], stem: [0.02, 2.0, 0.1] };
};
const dyeCelery = p => {
  beaker(p, 0, 0, 0, { r: 1.15, h: 2.5, spout: false }); B.liquid(p, 0, 0, 1.08, 1.3, 0xd1263f, 0.75);
  [[-0.35, -0.2, -0.16], [0.35, 0.15, 0.12], [0.05, -0.4, 0]].forEach(([x, z, lean], i) => {
    const top = [x + lean * 7, 4.3 + 0.2 * i, z]; tube(p, [[x, 0.12, z], [x + lean * 2.5, 1.9, z], top], 0.17, matte(0xb5d283));
    for (const k of [-0.09, 0.09]) tube(p, [[x + k, 0.14, z + 0.14], [x + lean * 2.5 + k, 1.9, z + 0.14], [top[0] + k, top[1] - 0.05, z + 0.14]], 0.022, matte(0xc4485a));
    N(5, j => { const a = j * 1.3 + i; B.blade(p, top[0], top[1], top[2], 0.55, '#69a53c', { rot: [-0.3 + 0.3 * sin(a), 0, cos(a) * 0.9], stalk: false, vein: '#b8465a' }); });
  });
  return { stem: [0.6, 3.0, 0.3], water: [0.8, 0.9, 0.8], leaf: [1.3, 4.9, 0] };
};
const lilyCross = p => { B.slice(p, 0, 0, 0, 1.5, 0.9, B.LILY_DOTS); return { dot: [0.51, 0.93, -0.2], skin: [1.45, 0.9, 0.3] }; };
const lilyLong = p => {
  const g = grp(p, 0, 0, 0), R = 0.95, Ht = 4.2; mesh(g, new THREE.CylinderGeometry(R, R, Ht, 64, 1, true, H, PI), matte(B.STEM, { side: THREE.DoubleSide }), 0, Ht / 2, 0);
  box(g, R * 2, Ht, 0.04, matte(0xdbe8b6), 0, Ht / 2, -0.02, 0.005);
  [-0.68, -0.3, 0.04, 0.4, 0.7].forEach((x, i) => { tube(g, [[x * R, 0.02, 0.03], [x * R * 1.05, Ht * 0.5, 0.03], [x * R, Ht - 0.02, 0.03]], 0.05, matte(0xc8303c)); });
  cyl(g, R, R, 0.02, matte(0xdbe8b6), 0, Ht, 0).scale.set(1, 1, 1); B.LILY_DOTS.filter(([, b]) => Math.abs(b) < 0.95).forEach(([a, b]) => cyl(g, 0.055, 0.055, 0.02, matte(0xc8303c), a * R, Ht + 0.02, b * R * 0.95, 24));
  return { line: [0.4 * R, 2.4, 0.08] };
};
const celeryCross = p => { const g = grp(p, 0, 0, 0.3); B.celeryBlock(g, 0, 0, 0, 0.8, { R: 1.75 }); return { dot: [1.52 * cos(PI * 0.32), 0.82, 0.3 - 1.52 * sin(PI * 0.32)] }; };
const celeryLong = p => {
  box(p, 2.0, 4.3, 0.5, matte(0xbcd68a), 0, 2.15, 0, 0.1); box(p, 1.75, 4.1, 0.03, matte(0xd9eab0), 0, 2.15, 0.26, 0.005);
  [-0.68, -0.34, 0, 0.34, 0.68].forEach(x => tube(p, [[x, 0.1, 0.29], [x * 1.04, 2.1, 0.29], [x, 4.2, 0.29]], 0.05, matte(0xc8303c)));
  return { line: [0.34, 2.6, 0.34] };
};
const twine = p => {
  cyl(p, 0.14, 0.15, 5.6, matte(0xb08a55), 0, 2.8, 0);
  const pts = N(120, i => { const t = i / 119, a = t * PI * 2 * 4.2; return [cos(a) * 0.24, 0.1 + t * 5.0, sin(a) * 0.24]; }); tube(p, pts, 0.065, matte(0x6f9c3f), { n: 420 });
  [[1.0, 5], [1.9, 175], [2.8, 20], [3.7, 160], [4.55, 0]].forEach(([y, a]) => B.sprig(p, [cos(a * PI / 180) * 0.24, y, -sin(a * PI / 180) * 0.24], { a, s: 0.72, len: 0.32 }));
  [[0.75, 2.35, 0.55], [-0.7, 4.1, 0.55]].forEach(([x, y, z]) => { line(p, [x * 0.3, y - 0.35, 0.2], [x, y, z], matte(0x6f9c3f), 0.03); const g = grp(p, x, y, z); g.rotation.set(H - 0.35, 0, x > 0 ? -0.45 : 0.45); lathe(g, [[0.04, 0], [0.09, 0.3], [0.16, 0.48], [0.5, 0.68], [0.56, 0.72]], B.petalMat(0x7656b8)); lathe(g, [[0.035, 0.01], [0.085, 0.3], [0.16, 0.485]], matte(0xf6f0ff, { side: THREE.DoubleSide })); });
  return { stem: [0.24, 1.45, 0.1], pole: [0.02, 5.45, 0.1] };
};
const potatoP = p => { B.potato(p, 0, 0.85, 0, 1.45); return { bud: [-0.75, 1.55, 0.65] }; };

// ── 잎에서 만드는 양분
const pot = (p, x, z, s = 1) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); lathe(g, [[0, 0], [0.8, 0], [1.1, 1.3], [1.2, 1.35], [1.2, 1.55], [1.06, 1.55], [1.02, 1.4], [0, 1.4]], matte(0xb8623c, { side: THREE.DoubleSide })); cyl(g, 1.03, 1.03, 0.06, matte(0x5d4028), 0, 1.4, 0); return g; };
const foilPlant = p => {
  const g = pot(p, 0, 0); tube(g, [[0, 1.4, 0], [0.03, 2.6, 0], [-0.02, 3.9, 0]], 0.09, matte(B.STEM));
  B.sprig(g, [0, 2.1, 0], { a: 165, s: 0.95, tilt: 1.15 }); B.sprig(g, [0, 3.4, 0], { a: 20, s: 0.8 }); B.sprig(g, [0, 3.8, 0], { a: 120, s: 0.6 }); B.sprig(g, [0, 3.7, 0], { a: 220, s: 0.6 });
  tube(g, [[0.02, 2.55, 0], [0.5, 2.75, 0.3], [0.95, 2.9, 0.6]], 0.04, matte(B.STEM));
  const q = grp(g, 0.95, 2.9, 0.6); q.rotation.set(-0.35, 0, -H + 0.25); B.blade(q, 0, 0, 0, 1.3, '#5d9a3c', { stalk: false, cup: 0 });
  const fg = new THREE.PlaneGeometry(1.34, 0.6, 8, 4), fa = fg.attributes.position; for (let i = 0; i < fa.count; i++) { const edge = Math.abs(fa.getX(i)) > 0.7; fa.setXYZ(i, fa.getX(i) + (seed(i + 5) - 0.5) * 0.05, fa.getY(i) + (seed(i + 9) - 0.5) * 0.05, edge ? -0.05 : (seed(i) - 0.5) * 0.045); }
  const flat = fg.toNonIndexed(); flat.computeVertexNormals(); mesh(q, flat, metal(0xdde2e5, { roughness: 0.48, flatShading: true, side: THREE.DoubleSide }), 0, 1.05, 0.1);
  return { foil: [2.3, 2.9, 0.55], open: [1.45, 2.95, 0.65], leaf: [-1.6, 2.35, 0] };
};
const alcohol = p => {
  hotplate(p); const g = grp(p, 0, 0.58, 0); beaker(g, 0, 0, 0, { r: 1.5, h: 1.9 }); B.liquid(g, 0, 0, 1.43, 1.15, 0x9ed3ee, 0.34);
  beaker(g, 0, 0.12, 0, { r: 0.72, h: 2.3, marks: false, spout: false }); B.liquid(g, 0, 0, 0.66, 1.25, 0x8fbc4a, 0.5, 0.18);
  const q = grp(g, -0.05, 0.4, 0); q.rotation.z = 0.25; B.blade(q, 0, 0, 0, 0.78, '#b9c98a', { stalk: false });
  steam(p, 1.0, 2.8, -0.3, 8, 0.5);
  return { alcohol: [0.6, 2.0, 0.5], water: [1.35, 1.35, 0.6], leaf: [-0.2, 1.7, 0.3], plate: [1.5, 0.35, 1.3] };
};
const iodine = kind => p => {
  dish(p, 0, 0, 1.55);
  const dark = '#27204a', pale = '#d9bd6a';
  const q = grp(p, 0, 0.2, 1.0); q.rotation.x = -H;
  B.blade(q, 0, 0, 0, 1.25, kind === 'dark' ? pale : dark, { stalk: true, cup: 0.03, vein: kind === 'dark' ? '#b99a4a' : '#4a3f74', paintOn: kind === 'stripe' ? (g, X, Y) => { g.fillStyle = pale; g.fillRect(X(-0.8), Y(1.0), X(0.8) - X(-0.8), Y(0.55) - Y(1.0)); } : null });
  return { leaf: [0.35, 0.3, -0.1] };
};

// ── 증산
const bagSet = leaves => p => {
  beaker(p, 0, 0, 0, { r: 0.95, h: 1.9, spout: false }); B.liquid(p, 0, 0, 0.88, 1.2, 0x86cbee, 0.45);
  tube(p, [[0, 0.12, 0], [0.02, 1.9, 0], [-0.02, 3.2, 0], [0, 4.6, 0]], 0.09, matte(0x86693f));
  if (leaves) { [[2.85, 0, 0.75], [3.15, 180, 0.75], [3.6, 45, 0.7], [3.85, 130, 0.7], [4.2, 350, 0.65], [4.35, 200, 0.65]].forEach(([y, a, s]) => B.sprig(p, [0, y, 0], { a, s, len: 0.2 })); B.blade(p, 0, 4.55, 0, 0.55, '#5d9a3c'); }
  else [[2.9, 0.45], [3.5, -0.4], [4.0, 0.35]].forEach(([y, k]) => line(p, [0, y, 0], [k, y + 0.3, 0.1], matte(0x86693f), 0.045));
  const bag = lathe(p, [[0.16, 2.3], [0.9, 2.65], [1.45, 3.4], [1.55, 4.3], [1.25, 5.2], [0.6, 5.65], [0, 5.72]], new THREE.MeshPhysicalMaterial({ color: 0xeaf6fb, transparent: true, opacity: 0.17, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), 0, 0, 0); bag.userData.noShadow = true;
  [[-1.2, 3.2], [-1.4, 4.5]].forEach(([x, y]) => tube(p, [[x, y, 0.7], [x - 0.05, y + 0.4, 0.75]], 0.018, B.soft(0xffffff, 0.7)));
  B.band(p, 0, 2.34, 0, 0.19);
  if (leaves) N(70, i => { const a = -1.3 + 2.6 * seed(i + 2), y = 2.75 + 2.4 * seed(i + 33), r = y < 3.4 ? mix(0.95, 1.45, (y - 2.65) / 0.75) : y < 4.3 ? 1.52 : mix(1.52, 1.0, (y - 4.3) / 1.0); drop(p, sin(a) * r, y, cos(a) * r, 0.035 + 0.045 * seed(i + 9)); });
  return { bag: [-1.45, 3.9, 0.2], dew: [1.2, 3.3, 0.8], water: [0.6, 0.8, 0.7], branch: [0.06, 2.0, 0.1], band: [0.2, 2.34, 0.1] };
};

// ── 꽃
const flowerCut = p => {
  line(p, [0, 0, 0], [0, 1.1, 0], matte(B.STEM), 0.16); cyl(p, 0.62, 0.2, 0.5, matte(0x5f8f35), 0, 1.3, 0);
  [2.0, PI, 4.28, 1.1, 5.2].forEach(a => B.petal(p, 2.9, 1.7, 0.12, B.petalMat(0xf08aa8), { a, y: 1.5, open: 0.6 }));
  [1.45, 4.85, PI].forEach(a => B.petal(p, 1.35, 0.55, -0.06, B.petalMat(0x5d8f34), { a, y: 1.2, open: 1.35 }));
  [[-1.0, 0.1], [-0.62, -0.5], [0.66, -0.5], [1.02, 0.12]].forEach(([x, z]) => { tube(p, [[x * 0.25, 1.55, z * 0.3], [x * 0.62, 2.5, z * 0.7], [x, 3.4, z]], 0.038, matte(0xf1ecd2)); ball(p, x, 3.52, z, 0.14, 0.24, 0.12, matte(0xe0a41c)); });
  const ov = [[0, 1.5], [0.36, 1.62], [0.45, 1.95], [0.3, 2.3], [0.11, 2.45], [0, 2.46]]; mesh(p, new THREE.LatheGeometry(ov.map(q => new THREE.Vector2(...q)), 48, H, PI), matte(0x9cc25a, { side: THREE.DoubleSide }));
  const sh = new THREE.Shape(); sh.moveTo(0, 1.52); sh.splineThru([...ov.slice(1), ...ov.slice(0, -1).reverse().map(([a, b]) => [-a, b])].map(q => new THREE.Vector2(...q))); mesh(p, new THREE.ShapeGeometry(sh, 32), matte(0xe6f0c4, { side: THREE.DoubleSide }), 0, 0, 0.005);
  [[-0.17, 1.8], [0.17, 1.82], [-0.13, 2.1], [0.14, 2.12]].forEach(([x, y]) => ball(p, x, y, 0.06, 0.1, 0.12, 0.07, matte(0xfdf9e4)));
  tube(p, [[0, 2.4, 0], [0, 3.1, 0.04], [0, 3.75, 0.05]], 0.085, matte(0x9cc25a)); ball(p, 0, 3.85, 0.05, 0.21, 0.15, 0.21, matte(0x7ea03c));
  return { petal: [-1.3, 3.42, -0.55], sepal: [1.1, 1.3, 0.1], anther: [1.02, 3.55, 0.15], filament: [0.66, 2.55, 0.1], stigma: [0, 3.9, 0.2], style: [0, 2.9, 0.1], ovary: [0.3, 1.75, 0.3], ovule: [-0.17, 1.8, 0.12] };
};
const birdFlower = p => {
  tube(p, [[-3.3, 0.6, -0.3], [-1.5, 1.2, 0], [0.2, 1.3, -0.1], [2.2, 1.9, -0.4]], 0.11, matte(0x7a5a3a));
  [[-2.4, 0.95, 30], [-0.4, 1.35, 100], [0.6, 1.35, 340], [1.6, 1.65, 70], [-1.2, 1.25, 210]].forEach(([x, y, a]) => B.sprig(p, [x, y, -0.1], { a, s: 0.85, color: '#2f6b33', len: 0.25 }));
  const f = grp(p, 1.55, 2.1, 0.1); f.rotation.set(0.2, 0, 0.75); N(6, i => B.petal(f, 0.95, 0.85, 0.3, B.petalMat(0xc92f3c), { a: i * PI / 3, open: 0.55 })); N(30, i => { const a = i * 2.4, r = 0.2 * Math.sqrt(i / 30); tube(f, [[cos(a) * r * 0.6, 0.1, sin(a) * r * 0.6], [cos(a) * r, 0.85, sin(a) * r]], 0.014, matte(0xf1e2b0)); ball(f, cos(a) * r, 0.88, sin(a) * r, 0.045, 0.055, 0.045, matte(0xf0b81e)); });
  B.whiteeye(p, -0.25, 2.3, 0.15, 1.15, -0.05);
  return { bird: [-0.5, 2.55, 0.5], flower: [1.5, 2.9, 0.3] };
};
const windGrass = p => {
  const corn = (x, z, s) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); tube(g, [[0, 0, 0], [0.04, 1.8, 0], [0, 3.6, 0]], 0.09, matte(0x8aac4c)); [[0.7, 1], [1.4, -1], [2.0, 1], [2.6, -1]].forEach(([y, k]) => tube(g, [[0, y, 0], [k * 0.65, y + 0.75, 0.1], [k * 1.35, y + 0.55, 0.15]], 0.06, matte(0x6d9a3a))); N(7, i => { const k = (i - 3) / 3; tube(g, [[0, 3.55, 0], [k * 0.35, 4.1 - Math.abs(k) * 0.1, 0], [k * 0.75, 4.35 - Math.abs(k) * 0.35, (seed(i) - 0.5) * 0.4]], 0.022, matte(0xd8c36a)); N(8, j => { const t = 0.3 + j * 0.09; ball(g, k * 0.75 * t, 3.55 + (0.8 - Math.abs(k) * 0.35) * Math.sqrt(t), (seed(i) - 0.5) * 0.4 * t, 0.045, 0.08, 0.045, matte(0xe0c15a)); }); }); const e = grp(g, 0.22, 2.05, 0.1); e.rotation.z = -0.4; ball(e, 0, 0.25, 0, 0.19, 0.5, 0.19, matte(0x9fbe5c)); N(12, i => tube(e, [[0, 0.65, 0], [(seed(i) - 0.3) * 0.4, 0.95, (seed(i + 4) - 0.5) * 0.3], [(seed(i + 8) - 0.1) * 0.6, 0.85, 0]], 0.01, matte(0xc96f5a))); };
  corn(-1.9, 0, 1.0); corn(2.0, -0.2, 0.92);
  N(150, i => { const t = seed(i + 1), x = -1.5 + t * 3.6, y = 4.2 - t * 1.6 + 0.9 * (seed(i + 50) - 0.5) + 0.25 * sin(t * 9); ball(p, x, y, (seed(i + 90) - 0.5) * 0.8, 0.035, 0.035, 0.035, matte(0xe3b92c)); });
  return { tassel: [-1.9, 4.3, 0.1], pollen: [0.1, 3.5, 0.2], ear: [2.3, 2.2, 0.2], silk: [2.55, 2.75, 0.2] };
};
const waterFlower = p => {
  box(p, 6.4, 0.35, 2.6, matte(0xc3a371), 0, 0.17, 0, 0.1);
  const w = box(p, 6.4, 2.45, 2.6, glass(0x66c3df, 0.22), 0, 1.58, 0, 0.02); w.userData.noShadow = true;
  [[-2.3, 0.2], [-1.6, -0.4], [1.2, 0.1], [2.4, -0.3]].forEach(([x, z], i) => N(6, j => tube(p, [[x + (j - 2.5) * 0.05, 0.35, z], [x + (j - 2.5) * 0.17, 1.3, z + (seed(i * 7 + j) - 0.5) * 0.3], [x + (j - 2.5) * 0.42 + 0.15, 2.0 + 0.55 * seed(i + j), z]], 0.045, matte(0x4f9047))));
  tube(p, N(60, i => { const t = i / 59, a = t * PI * 10; return [0.1 + 0.14 * cos(a), 0.4 + t * 2.4, 0.5 + 0.14 * sin(a)]; }), 0.03, matte(0x8fb860), { n: 240 });
  const f = grp(p, 0.1, 2.82, 0.5); N(3, i => B.petal(f, 0.42, 0.24, 0.05, B.petalMat(0xfbfaf4), { a: i * 2.1 + 0.4, open: 1.35 })); ball(f, 0, 0.06, 0, 0.08, 0.08, 0.08, matte(0xd9d06a));
  [[-1.15, 0.7], [-0.6, 0.25], [1.0, 0.85], [-1.9, 0.6], [1.75, 0.3]].forEach(([x, z]) => { N(3, i => { const a = i * 2.1; ball(p, x + cos(a) * 0.09, 2.83, z + sin(a) * 0.09, 0.09, 0.035, 0.06, matte(0xfbfaf4)); }); ball(p, x, 2.9, z, 0.05, 0.06, 0.05, matte(0xe8c22c)); });
  return { female: [0.1, 3.0, 0.55], male: [-1.15, 2.95, 0.7], leaf: [-2.6, 1.5, 0.2], surface: [3.1, 2.8, 1.3] };
};

// ── 열매와 씨
const apple = p => { B.appleHalf(p, 0, 1.5, 0, 1.4); return { seed: [0.28, 1.4, 0.1], flesh: [-0.95, 1.4, 0.05] }; };
const pod = p => {
  const half = (z, rz, open) => { const g = grp(p, 0, open, z); g.rotation.x = rz; const m = mesh(g, new THREE.SphereGeometry(1, 48, 24, 0, PI * 2, H, H), matte(0x8a9a45, { side: THREE.DoubleSide })); m.scale.set(2.3, 0.4, 0.55); const i = mesh(g, new THREE.SphereGeometry(1, 48, 24, 0, PI * 2, H, H), matte(0xd5de96, { side: THREE.DoubleSide })); i.scale.set(2.2, 0.34, 0.48); const r = torus(g, 1, 0.035, matte(0x78893a), 0, 0, 0); r.rotation.x = H; r.scale.set(2.3, 0.55, 1); };
  half(-0.2, 0.75, 0.75); half(0.75, -0.2, 0.42);
  [-1.35, -0.45, 0.45, 1.3].forEach(x => ball(p, x, 0.3, 0.75, 0.34, 0.26, 0.28, paint(0xc7a457)));
  [[-2.9, 1.3], [2.8, 1.5], [3.2, 0.2]].forEach(([x, z]) => ball(p, x, 0.2, z, 0.28, 0.21, 0.23, paint(0xc7a457)));
  tube(p, [[-2.3, 0.45, 0.6], [-2.8, 0.7, 0.3], [-3.0, 1.2, 0.2]], 0.07, matte(0x78893a));
  return { pod: [1.7, 0.95, -0.2], seed: [0.45, 0.5, 0.95], out: [2.8, 0.35, 1.5] };
};
const maple = p => {
  [-1, 1].forEach(k => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.6, 0.45, 1.6, 0.75, 2.5, 0.35); sh.bezierCurveTo(2.95, -0.05, 2.5, -0.55, 1.7, -0.5); sh.bezierCurveTo(0.9, -0.45, 0.35, -0.25, 0, 0); const g = grp(p, k * 0.12, 2.0, 0); g.scale.x = k; g.rotation.z = -0.55 * k; mesh(g, new THREE.ShapeGeometry(sh, 32), matte(0xc98a52, { side: THREE.DoubleSide, transparent: false })); N(7, i => tube(g, [[0.35, 0, 0.02], [1.1 + i * 0.12, 0.15 - i * 0.02, 0.02], [1.5 + i * 0.16, 0.6 - i * 0.18, 0.02]], 0.012, matte(0x94592c))); tube(g, [[0.2, 0.05, 0.02], [1.2, 0.45, 0.02], [2.45, 0.34, 0.02]], 0.04, matte(0x94592c)); ball(g, 0.35, -0.02, 0, 0.42, 0.28, 0.17, matte(0xa9713c)); });
  tube(p, [[0, 2.0, 0], [0.04, 2.6, 0], [0.3, 3.1, 0]], 0.05, matte(0x8a6a3a));
  return { wing: [1.9, 1.3, 0.05], seed: [-0.45, 1.9, 0.2] };
};
// ── 융합 읽기
const hooke = p => {
  box(p, 3.4, 0.3, 2.2, matte(0x6b4326), 0.2, 0.15, 0, 0.06); cyl(p, 0.11, 0.11, 3.6, metal(0xb08a3a), 1.3, 2.0, -0.4); line(p, [1.3, 3.0, -0.4], [0.35, 3.0, 0], metal(0xb08a3a), 0.07);
  const g = grp(p, -0.15, 2.45, 0.15); g.rotation.z = -0.34; cyl(g, 0.34, 0.34, 2.3, matte(0x8c2f24), 0, 0.3, 0); [-0.85, -0.1, 0.65, 1.45].forEach(y => cyl(g, 0.4, 0.4, 0.14, metal(0xc9a24a), 0, y, 0)); cyl(g, 0.34, 0.2, 0.4, metal(0xc9a24a), 0, 1.7, 0); cyl(g, 0.2, 0.3, 0.25, matte(0x2a2420), 0, 2.0, 0); cyl(g, 0.34, 0.1, 0.55, matte(0x2a2420), 0, -1.15, 0);
  cyl(p, 0.42, 0.42, 0.12, metal(0x8a7440), -0.65, 0.38, 0.25); cyl(p, 0.3, 0.3, 0.08, matte(0xc79c64), -0.65, 0.48, 0.25);
  const w = grp(p, -2.4, 0, 0.4); cyl(w, 0.45, 0.55, 0.18, matte(0x6b4326), 0, 0.09, 0); line(w, [0, 0.1, 0], [0, 1.3, 0], metal(0xb08a3a), 0.07); ball(w, 0, 1.85, 0, 0.62, 0.62, 0.62, glass(0xcfe9f5, 0.38));
  const l = grp(p, -3.7, 0, 0.1); lathe(l, [[0, 0], [0.5, 0], [0.3, 0.25], [0.45, 0.7], [0.18, 1.0], [0, 1.02]], metal(0xb08a3a)); ball(l, 0, 1.3, 0, 0.13, 0.3, 0.13, new THREE.MeshBasicMaterial({ color: 0xffb52e }));
  return { tube: [-0.3, 2.9, 0.5], sample: [-0.65, 0.55, 0.5], globe: [-2.4, 2.2, 0.8], lamp: [-3.7, 1.35, 0.2] };
};
const cork = p => {
  const g = grp(p, -2.2, 0, 0); cyl(g, 0.9, 0.72, 2.0, matte(0xc79c64), 0, 1.0, 0); B.dots(g, N(260, i => { const a = seed(i) * PI * 2, y = seed(i + 40) * 1.9 + 0.05, r = 0.72 + 0.18 * y / 2; return [cos(a) * r, y, sin(a) * r, 0.04, 0.025, 0.04, 0x9a7240]; }));
  const s = grp(p, 1.2, 0, 0.3); cyl(s, 0.9, 0.9, 0.1, matte(0xd9b27a), 0, 0.06, 0); B.dots(s, N(90, i => { const a = i * 2.4, r = 0.82 * Math.sqrt(i / 90); return [cos(a) * r, 0.12, sin(a) * r, 0.035, 0.012, 0.035, 0xa87c46]; }));
  const k = grp(p, 2.4, 0.3, -0.3); k.rotation.z = 0.5; box(k, 0.14, 1.6, 0.04, metal(0xc7ced4), 0, 0.6, 0, 0.01); box(k, 0.28, 0.9, 0.2, matte(0x5a3a22), 0, 1.8, 0, 0.08);
  return { cork: [-2.2, 1.6, 0.9], slice: [1.2, 0.15, 0.9] };
};
const cotton = p => {
  tube(p, [[-0.4, 0, 0], [-0.1, 1.4, 0], [0.15, 2.6, 0], [0, 3.7, 0]], 0.09, matte(0x7a5232));
  [[0, 3.95, 0, 0.62], [1.6, 2.9, 0.15, 0.55], [-1.55, 2.2, 0.2, 0.55]].forEach(([x, y, z, r], i) => { if (x) tube(p, [[0.05, y - 0.9, 0], [x * 0.6, y - 0.6, z * 0.5], [x, y - r * 0.6, z]], 0.055, matte(0x7a5232)); N(5, j => { const a = j * 1.256 + 0.3, q = grp(p, x, y - r * 0.55, z); q.rotation.y = a; const v = grp(q); v.rotation.x = 1.15; B.blade(v, 0, 0, 0, r * 1.05, '#8a5c38', { stalk: false, vein: '#6c4426', cup: 0.3 }); }); [[-0.42, 0, 0.1], [0.42, 0, 0.1], [0, 0.3, 0], [0, -0.02, 0.42]].forEach(([a, b, c], j) => B.fluff(p, x + a * r, y + b * r, z + c * r, r * 0.55, 60, j + i * 9)); });
  B.sprig(p, [-0.15, 1.3, 0], { a: 20, s: 0.95, len: 0.4 }); B.sprig(p, [-0.2, 0.9, 0], { a: 165, s: 0.85, len: 0.4 });
  return { cotton: [1.9, 3.2, 0.5], shell: [-1.9, 1.95, 0.4] };
};

// ── 창의 탐구: 바람에 날아가는 씨
const paper = c => matte(c, { side: THREE.DoubleSide });
const clipAt = (p, x, y, z, s = 1.4, rot = [0, 0, 0]) => P.clip(p, x, y, z, { s, color: 0x8f9aa6, rot });
const whirl = (p, x, y, z, s = 1, a = 0) => { const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = a; box(g, 0.56, 1.5, 0.05, paper(0xf1d48a), 0, 0.75, 0, 0.01); for (const k of [-1, 1]) { const w = grp(g, k * 0.14, 1.5, 0); w.rotation.x = k * 0.95; box(w, 0.27, 1.6, 0.04, paper(0xf1d48a), 0, 0.8, 0, 0.01); } clipAt(g, 0, 0.18, 0.06); return g; };
const make1 = p => { box(p, 3.6, 0.04, 1.5, paper(0xf1d48a), 0, 0.03, 0, 0.005); [[-0.5, 0, 0.02, 0.74], [1.1, 0, 0.02, 1.45]].forEach(([x, , , w], i) => i ? line(p, [-0.5, 0.07, 0], [1.8, 0.07, 0], matte(0x7a6a4a), 0.02) : null); for (const x of [-0.5, -0.05]) line(p, [x, 0.07, -0.75], [x, 0.07, -0.25], matte(0x7a6a4a), 0.02); const s = grp(p, 1.2, 0.2, 1.25); s.rotation.y = 0.4; P.scissors(s, 0.3); s.scale.setScalar(0.7); return {}; };
const make2 = p => { const g = grp(p, 0, 0, 0); box(g, 0.66, 1.6, 0.05, paper(0xf1d48a), 0, 0.85, 0, 0.01); for (const k of [-1, 1]) { const w = grp(g, k * 0.17, 1.65, 0); w.rotation.set(k * 1.1, 0, 0); box(w, 0.32, 1.7, 0.04, paper(0xf1d48a), 0, 0.85, 0, 0.01); } return {}; };
const make3 = p => { const g = whirl(p, 0, 0, 0, 1.0, 0.25); clipAt(p, 1.35, 0.1, 0.7, 1.4, [-H, 0, 0.5]); clipAt(p, 1.7, 0.1, 0.2, 1.4, [-H, 0, -0.3]); return {}; };
const make4 = p => {
  const seedG = whirl(p, 1.15, 0.65, 0, 1.0, 0.45);
  // 돌며 떨어지는 길
  for (const [y, r, a0, col] of [[2.9, 1.35, 0.25, 0x3f8f8a], [1.2, 0.8, 3.4, 0x3f8f8a]]) { const pts = N(30, i => { const a = a0 + i / 29 * 2.3; return [1.15 + cos(a) * r, y - i * 0.007, sin(a) * r * 0.75]; }); tube(p, pts, 0.04, matte(col)); const e = pts[29], d = pts[26], h = mesh(p, new THREE.ConeGeometry(0.13, 0.32, 16), matte(col), ...e); h.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(e[0] - d[0], e[1] - d[1], e[2] - d[2]).normalize()); }
  // 둥근 부채와 바람
  const fan = grp(p, -2.2, 1.7, 0.1); fan.rotation.set(0, 0.5, -0.35); const disk = cyl(fan, 0.95, 0.95, 0.07, matte(0xe9835f), 0, 0.3, 0); disk.rotation.z = H; [-0.6, -0.2, 0.2, 0.6].forEach(a => line(fan, [0.05, -0.55, 0], [0.05, 0.3 + cos(a) * 0.9, sin(a) * 0.9], matte(0xf6d5b8), 0.022)); box(fan, 0.13, 1.1, 0.16, matte(0x8a5f3c), 0, -1.05, 0, 0.05);
  [[2.35, 0.3], [1.75, -0.2], [1.15, 0.35]].forEach(([y, z]) => tube(p, [[-1.35, y, z], [-0.85, y + 0.14, z], [-0.35, y, z], [0.15, y + 0.1, z]], 0.035, matte(0x7fb6d6)));
  return {};
};
export const SCENES = {
  'plant': one(wholePlant, { view: [8, 9], look: [0, 3.2, 0], turn: -0.12, elev: 0.26 }),
  'onion-peel': one(onionPeel, { view: [8.8, 6.4], look: [0, 1.4, 0], elev: 0.6, turn: -0.3 }),
  'slide': one(slideSet, { view: [8, 5], look: [-0.2, 0.8, 0], elev: 0.5 }),
  'scope': one(scope, { view: [6, 7], look: [0, 2.6, 0], turn: 0.7, elev: 0.25 }),
  'cell3d': one(cell3d, { view: [8, 5.5], look: [0, 0.8, 0], turn: -0.2, elev: 0.72 }),
  'cups-start': one(cups(2.33, 2.33, true), { view: [9, 7], look: [0, 2.5, 0], turn: 0, elev: 0.2 }),
  'cups-after': one(cups(1.05, 2.12, true), { view: [9, 7], look: [0, 2.5, 0], turn: 0, elev: 0.2 }),
  'roothair': one(roothair, { view: [5, 6.4], look: [0, 2.9, 0], elev: 0.15 }),
  'root-tap': one(rootTap, { view: [6.4, 8], look: [0, 2.7, 0], elev: 0.15, turn: 0 }),
  'root-fib': one(rootFib, { view: [5, 7], look: [0, 2.6, 0], elev: 0.15, turn: 0 }),
  'carrot': one(carrotP, { view: [5, 6], look: [0, 2.0, 0], elev: 0.2 }),
  'radish': one(radishP, { view: [5.5, 6], look: [0, 2.2, 0], elev: 0.2 }),
  'sweetpotato': one(sweetP, { view: [7, 5.5], look: [0, 1.7, 0], elev: 0.2, turn: 0 }),
  'lily-before': one(dyeLily(false), { view: [6, 7.4], look: [0, 2.7, 0], elev: 0.22 }),
  'lily-after': one(dyeLily(true), { view: [6, 7.4], look: [0, 2.7, 0], elev: 0.22 }),
  'celery-dye': one(dyeCelery, { view: [7, 7], look: [0, 2.7, 0], elev: 0.22, turn: 0 }),
  'lily-cross': one(lilyCross, { view: [4.4, 3.8], look: [0, 0.7, 0], elev: 1.05, turn: 0 }),
  'lily-long': one(lilyLong, { view: [4.2, 6.4], look: [0, 2.2, 0], elev: 0.38, turn: -0.2 }),
  'celery-cross': one(celeryCross, { view: [4.8, 3.6], look: [0, 0.6, -0.6], elev: 1.05, turn: 0 }),
  'celery-long': one(celeryLong, { view: [3.6, 5.6], look: [0, 2.2, 0], elev: 0.22, turn: -0.35 }),
  'twine': one(twine, { view: [6, 7], look: [0, 2.8, 0], elev: 0.2, turn: 0 }),
  'potato': one(potatoP, { view: [5.5, 4], look: [0, 1.1, 0], elev: 0.38 }),
  'foil-plant': one(foilPlant, { view: [9, 7], look: [0.2, 2.4, 0], elev: 0.28, turn: -0.1 }),
  'alcohol': one(alcohol, { view: [6, 6], look: [0, 1.8, 0], elev: 0.38, turn: -0.2 }),
  'iodine-stripe': one(iodine('stripe'), { view: [4.4, 3.6], look: [0, 0.2, 0], elev: 1.1, turn: 0.45 }),
  'bag-leaf': one(bagSet(true), { view: [6.6, 7.4], look: [0, 2.9, 0], elev: 0.2, turn: 0 }),
  'bag-noleaf': one(bagSet(false), { view: [6.6, 7.4], look: [0, 2.9, 0], elev: 0.2, turn: 0 }),
  'flower-cut': one(flowerCut, { view: [7.4, 6], look: [0, 2.4, 0], elev: 0.24, turn: 0 }),
  'bird-flower': one(birdFlower, { view: [8, 5.4], look: [-0.3, 2.0, 0], elev: 0.18, turn: -0.1 }),
  'wind-corn': one(windGrass, { view: [9, 7], look: [0, 2.4, 0], elev: 0.14, turn: 0 }),
  'water-flower': one(waterFlower, { view: [8.4, 5.4], look: [0, 1.6, 0], elev: 0.45, turn: -0.15 }),
  'apple-half': one(apple, { view: [5.5, 5], look: [0, 1.7, 0], elev: 0.1, turn: 0 }),
  'pod': one(pod, { view: [8, 4.6], look: [0.1, 0.6, 0.4], elev: 0.62, turn: -0.1 }),
  'maple-seed': one(maple, { view: [6.6, 4], look: [0, 1.9, 0], elev: 0.08, turn: 0 }),
  'hooke': one(hooke, { view: [8.4, 6], look: [-0.9, 2.2, 0], elev: 0.25, turn: -0.15 }),
  'cork': one(cork, { view: [8, 4.4], look: [0, 1.0, 0], elev: 0.45, turn: -0.1 }),
  'cotton': one(cotton, { view: [7.4, 7], look: [0, 2.3, 0], elev: 0.18, turn: 0 }),
  'make1': one(make1, { view: [5.4, 3.6], look: [0.2, 0.2, 0.3], elev: 0.8, turn: -0.2 }),
  'make2': one(make2, { view: [5, 4], look: [0, 1.4, 0], elev: 0.3, turn: -0.9 }),
  'make3': one(make3, { view: [5, 4.2], look: [0.2, 1.4, 0], elev: 0.25, turn: -0.5 }),
  'make4': one(make4, { view: [7.6, 5.4], look: [-0.2, 1.7, 0], elev: 0.2, turn: -0.1 }),
};
