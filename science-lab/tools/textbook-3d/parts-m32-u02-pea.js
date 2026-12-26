// 「생식과 유전」 완두 그림: 수도원 뜰 완두밭, 일곱 형질, 씨, 바둑알 주머니, 꽃가루 옮기기.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, cloud } from './parts-water.js';
import { N, noise, fbm, ss, grass, pebble, tree } from './parts-land.js';
import { blob, flesh, join, cap, ell, chain } from './parts-s51-u04.js';
import * as G from './parts-m32-u02.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, hypot, sqrt, abs, max, min, pow, exp } = Math;
const V = a => new THREE.Vector3(...a);
const YEL = 0xe6b83c, GRN = 0x6f9a3a;

// ── 씨
export function seedOne(p, color, wrinkled) { G.pea(p, 0, 0.8, 0, 0.85, { color, wrinkled, sd: wrinkled ? 7 : 2, turn: 0.35 }); return { seed: [0, 0.8, 0.8] }; }
export function podOpen(p) {
  G.openPod(p, 0, 0.62, 0, [{}, { wrinkled: true, sd: 5 }, { color: GRN }, {}, {}, { color: GRN, wrinkled: true, sd: 9 }, {}], { L: 5.6, w: 0.56 });
  return { pod: [-2.8, 0.7, 0], seeds: [0, 0.75, 0] };
}
function bowlOf(p, x, z, R, sd, c = 0xe9e2d2, n = 90, wr = 0.3, yr = 0.72) {
  const g = grp(p, x, 0, z);
  lathe(g, [[0, 0.04], [R * 0.45, 0], [R * 0.52, 0.1], [R * 0.8, 0.28], [R * 0.98, 0.62], [R * 1.05, 0.9], [R * 1.0, 0.95], [R * 0.93, 0.86], [R * 0.85, 0.55], [R * 0.6, 0.3], [0, 0.22]], new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.7, side: THREE.DoubleSide }), 0, 0, 0);
  torus(g, R * 1.01, 0.03, flesh(0x2f6b4a), 0, 0.93, 0).rotation.x = H;
  const pr = R * 0.115;
  for (let i = 0; i < n; i++) { const a = i * 2.39996 + sd, f = sqrt((i + 0.5) / n), k = f * (R * 0.74), y = 0.5 + 0.24 * f ** 3 + (i % 3) * 0.17 * (1 - 0.6 * f) + 0.05 * seed(i + sd); const q = seed(i * 3.1 + sd); G.pea(g, k * cos(a), y, k * sin(a), pr, { color: seed(i * 7.7 + sd) < yr ? YEL : GRN, wrinkled: q < wr, sd: i + sd, turn: i, hilum: false }); }
  return g;
}
export function peaBowlShape(p) { bowlOf(p, 0, 0, 2.4, 11, 0xe9e2d2, 130, 0.27, 1.01); return { peas: [0, 1.2, 0] }; }
export function peaBowl(p) { bowlOf(p, 0, 0, 2.4, 3, 0xe9e2d2, 130); return { bowl: [-2.4, 0.9, 0], peas: [0, 1.2, 0] }; }

// ── 일곱 가지 대립 형질. a = 왼쪽, b = 오른쪽
const sprig = (p, x, kind) => {
  stemLine(p, [[x + 0.1, -0.2, -0.3], [x - 0.05, 0.6, -0.25], [x, 1.25, -0.12]], 0.06);
  G.flower(p, [x, 1.4, 0], kind, 1.45, { turn: 0.5 });
  G.peaLeaf(p, [x - 0.02, 0.35, -0.3], x < 0 ? -1 : 1, 0.8, { sd: 4, curl: false });
};
const stemLine = (p, pts, r) => G.sweep(p, pts, t => r * (1 - 0.35 * t), flesh(0x7aa84a, { roughness: 0.6 }), { n: 80, m: 12 });
const hangPod = (p, x, o) => G.pod(p, [[x + 0.15, 3.85, 0], [x - 0.08, 2.9, 0.08], [x - 0.12, 1.7, 0.1], [x + 0.12, 0.45, 0]], { w: 0.46, seeds: 6, up: [0, 0, 1], glow: 0.42, ...o });
export function trait(p, kind) {
  if (kind === 'seedShape' || kind === 'seedColor') {
    const o = kind === 'seedShape' ? [{ color: YEL }, { color: YEL, wrinkled: true, sd: 7 }] : [{ color: YEL }, { color: GRN }];
    o.forEach((q, i) => G.pea(p, i ? 1.35 : -1.35, 0.82, 0, 0.86, { turn: 0.35, ...q }));
    return { a: [-1.35, 0.82, 0.86], b: [1.35, 0.82, 0.86] };
  }
  if (kind === 'flowerColor') { sprig(p, -1.7, 'purple'); sprig(p, 1.7, 'white'); return { a: [-1.7, 1.4, 0.4], b: [1.7, 1.4, 0.4] }; }
  if (kind === 'podShape' || kind === 'podColor') {
    const o = kind === 'podShape' ? [{}, { neck: true }] : [{ color: 0x6ca83a }, { color: 0xe8c33a }];
    o.forEach((q, i) => hangPod(p, i ? 1.3 : -1.3, q));
    return { a: [-1.3, 2.2, 0.3], b: [1.3, 2.2, 0.3] };
  }
  if (kind === 'flowerPos') {
    for (const [x, axial] of [[-2.3, true], [2.3, false]]) {
      const g = grp(p, x, 0, 0); stemLine(g, [[0, 0, 0], [0.08, 1.4, 0], [-0.06, 2.8, 0], [0.03, 4.3, 0]], 0.09);
      [[0.9, -1], [2.0, 1], [3.1, -1], [3.9, 1]].forEach(([y, s], i) => { if (i < 3 || axial) G.peaLeaf(g, [0, y, -0.05], s, 1.05 - i * 0.1, { sd: i + 3 }); });
      if (axial) [[0.95, 1], [2.05, -1], [3.15, 1]].forEach(([y, s]) => { G.stalk(g, [0, y, 0], [s * 0.55, y + 0.3, 0.45]); G.flower(g, [s * 0.55, y + 0.3, 0.45], 'purple', 0.68, { turn: s * 0.3 }); });
      else { for (const [a, b, c, s] of [[-0.5, 4.75, 0.2, 0.7], [0.52, 4.72, 0.25, 0.7], [0.02, 5.15, 0.15, 0.76], [0, 4.55, 0.55, 0.66]]) { G.stalk(g, [0.03, 4.3, 0], [a, b, c], 0.08, 0.03); G.flower(g, [a, b, c], 'purple', s, { turn: a * 0.5 }); } G.peaLeaf(g, [0.03, 4.0, -0.1], 1, 0.55, { sd: 11 }); }
    }
    return { a: [-1.75, 2.35, 0.6], b: [2.3, 5.15, 0.4], baseA: [-2.3, 0, 0], baseB: [2.3, 0, 0] };
  }
  G.peaPlant(p, -1.7, 0, 5.6, { sd: 2, pods: 2, flowers: 3, s: 1.05 });
  G.peaPlant(p, 2.0, 0, 2.0, { sd: 3, pods: 1, flowers: 2, s: 0.82 });
  for (const x of [-1.7, 2.0]) { lathe(p, [[0, 0], [1.0, 0], [1.1, 0.12], [0.9, 0.16], [0, 0.22]], matte(0x6f4a2e), x, 0, 0); }
  return { a: [-1.7, 5.6, 0], b: [2.0, 2.0, 0], baseA: [-1.7, 0, 0], baseB: [2.0, 0, 0] };
}

// ── 바둑알 주머니
const stone = (p, x, y, z, black, rx = 0, rz = 0) => { const m = ball(p, x, y, z, 0.34, 0.16, 0.34, new THREE.MeshPhysicalMaterial({ color: black ? 0x1c1c1e : 0xf7f3e8, roughness: black ? 0.22 : 0.3, clearcoat: 0.9, clearcoatRoughness: 0.15 })); m.rotation.set(rx, 0, rz); return m; };
function bag(p, x, z, color, sd) {
  const g = grp(p, x, 0, z), prof = [[0.001, 0.02], [1.3, 0.04], [1.85, 0.35], [1.95, 1.0], [1.75, 1.75], [1.35, 2.3], [1.2, 2.55], [1.42, 2.95], [1.5, 3.15]];
  const pts = new THREE.CatmullRomCurve3(prof.map(([r, h]) => new THREE.Vector3(r, h, 0))).getPoints(80).map(v => new THREE.Vector2(v.x, v.y));
  const geo = new THREE.LatheGeometry(pts, 160), a = geo.attributes.position, cols = [], c = new THREE.Color();
  for (let i = 0; i < a.count; i++) {
    const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), an = Math.atan2(Z, X), up = ss(0.3, 2.45, Y), fold = up * (0.11 * sin(an * 11 + sd) + 0.05 * sin(an * 23 + Y * 2)), wr = 0.06 * (noise(an * 4 + sd, Y * 2.4) - 0.5);
    a.setXYZ(i, X * (1 + fold + wr), Y + (Y > 2.9 ? 0.08 * sin(an * 11 + sd) : 0), Z * (1 + fold + wr));
    c.set(color).offsetHSL(0, 0, 0.09 * fold / 0.16 + 0.07 * (noise(an * 40, Y * 30) - 0.5)); cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
  mesh(g, geo, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.92 }));
  const cord = flesh(0x7a4a2c, { roughness: 0.8 });
  torus(g, 1.27, 0.07, cord, 0, 2.48, 0).rotation.x = H; torus(g, 1.27, 0.06, cord, 0, 2.62, 0).rotation.x = H;
  for (const s of [-1, 1]) { G.sweep(g, [[s * 0.06, 2.55, 1.32], [s * 0.45, 2.85, 1.55], [s * 0.62, 2.45, 1.62], [s * 0.2, 2.5, 1.42], [s * 0.06, 2.55, 1.36]], () => 0.055, cord, { n: 70, m: 10 }); G.sweep(g, [[s * 0.05, 2.52, 1.36], [s * 0.3, 1.95, 1.9], [s * 0.42, 1.35, 2.02]], () => 0.055, cord, { n: 30, m: 10 }); ball(g, s * 0.42, 1.3, 2.03, 0.11, 0.14, 0.11, cord); }
  for (let i = 0; i < 26; i++) { const an = i * 2.39996, k = 1.05 * sqrt((i + 0.5) / 26); stone(g, k * cos(an), 2.35 + 0.3 * (1 - k) + 0.1 * seed(i + sd), k * sin(an), (i + sd) % 2 === 0, 0.4 * (seed(i) - 0.5), 0.4 * (seed(i + 4) - 0.5)); }
}
export function beads(p) {
  bag(p, -3.6, -0.4, 0xd9c49a, 2); bag(p, 3.6, -0.4, 0xb9d0ae, 5);
  [[-5.6, 1.9, 1], [-4.6, 2.35, 0], [-2.1, 2.0, 0], [-1.45, 1.35, 1]].forEach(([x, z, b]) => stone(p, x, 0.17, z, b));
  [[1.5, 1.45, 0], [2.3, 2.2, 1], [4.8, 2.35, 0], [5.65, 1.8, 1]].forEach(([x, z, b]) => stone(p, x, 0.17, z, b));
  return { bag1: [-3.6, 3.2, -0.4], bag2: [3.6, 3.2, -0.4], black: [-5.6, 0.3, 1.9], white: [-4.6, 0.3, 2.35], front1: [-3.6, 0, 1.8], front2: [3.6, 0, 1.8] };
}

// ── 붓으로 꽃가루 옮기기(수도원 뜰의 완두 시렁)
function wall(p, { z = -3, w = 24, h = 11, windows = [], sd = 1, bh = 0.62 } = {}) {
  const g = grp(p, 0, 0, z), mats = [0xc9bda4, 0xbfb298, 0xd2c7ae, 0xb6aa92, 0xc4b69a].map(c => matte(c, { roughness: 0.93 }));
  box(g, w, h, 0.3, matte(0x948a76), 0, h / 2, -0.32, 0.02);
  const inWin = (x, y, bw) => windows.some(([cx, y0, ww, wh]) => { const rw = ww / 2 + 0.3, top = y0 + wh; if (x + bw / 2 < cx - rw || x - bw / 2 > cx + rw) return false; if (y < y0 - 0.2) return false; if (y <= top) return true; return hypot(max(0, abs(x - cx) - bw / 2), y - top) < rw; });
  for (let j = 0, y = bh / 2; y < h; j++, y += bh) for (let x = -w / 2 + (j % 2) * 0.5, i = 0; x < w / 2; i++) {
    const bw = 0.95 + 0.65 * seed(i * 7 + j * 13 + sd), cx = x + bw / 2; x += bw;
    const parts = inWin(cx, y, bw) ? [[cx - bw / 4, bw / 2], [cx + bw / 4, bw / 2]].filter(([q, s]) => !inWin(q, y, s)) : [[cx, bw]];
    for (const [q, s] of parts) box(g, s - 0.06, bh - 0.06, 0.34 + 0.09 * seed(i + j * 3), mats[Math.floor(seed(i * 3 + j * 5 + sd) * 5)], q, y, 0, 0.07);
  }
  for (const [cx, y0, ww, wh] of windows) {
    const r = ww / 2, top = y0 + wh;
    box(g, ww, wh, 0.1, matte(0x4f6266, { roughness: 0.25, metalness: 0.3 }), cx, y0 + wh / 2, -0.1, 0.01);
    mesh(g, new THREE.CircleGeometry(r, 48, 0, PI), matte(0x4f6266, { roughness: 0.25, metalness: 0.3 }), cx, top, -0.05);
    const lead = matte(0x2f3534);
    for (let k = -2; k <= 2; k++) line(g, [cx + k * r / 3, y0, 0], [cx + k * r / 3, top + sqrt(max(0, r * r - (k * r / 3) ** 2)), 0], lead, 0.025);
    for (let y = y0 + 0.55; y < top + 0.2; y += 0.55) line(g, [cx - r, y, 0], [cx + r, y, 0], lead, 0.025);
    const st = [0xe2d8c0, 0xd6cab0];
    for (let k = 0; k < 11; k++) { const a = PI * (k + 0.5) / 11, b = box(g, 0.34, (r + 0.17) * PI / 11 - 0.04, 0.6, matte(st[k % 2]), cx + (r + 0.17) * cos(a), top + (r + 0.17) * sin(a), 0.03, 0.05); b.rotation.z = a; }
    for (const s of [-1, 1]) for (let y = y0 + 0.28, k = 0; y < top; y += 0.56, k++) box(g, 0.36 + (k % 2) * 0.12, 0.52, 0.6, matte(st[k % 2]), cx + s * (r + 0.19), y, 0.03, 0.05);
    box(g, ww + 0.9, 0.3, 0.85, matte(0xe2d8c0), cx, y0 - 0.14, 0.12, 0.06);
  }
}
export function pollen(p) {
  p.parent.background = new THREE.Color(0xd9d2bd);
  wall(p, { z: -3.4, w: 22, h: 9, sd: 4 });
  for (const x of [-5.6, -2.9, 3.6, 5.9]) G.peaPlant(p, x, -1.2 - 0.3 * seed(x), 5.6, { sd: Math.round(abs(x)) + 1, kind: x > 0 ? 'white' : 'purple', pods: 2, flowers: 3, s: 1.25 });
  for (const y of [2.4, 4.6]) line(p, [-7, y, -1.45], [7, y, -1.45], matte(0xcbb98e), 0.03);
  stemLine(p, [[-1.9, 0.6, -0.6], [-1.6, 2.4, -0.1], [-1.05, 3.2, 0.1]], 0.1);
  G.flower(p, [-0.95, 3.35, 0.2], 'purple', 1.75, { turn: 0.55, tilt: -0.15 });
  G.peaLeaf(p, [-1.65, 2.3, -0.2], -1, 1.25, { sd: 8 });
  for (let i = 0; i < 40; i++) { const a = i * 2.4; ball(p, -0.42 + 0.14 * sin(a) * seed(i), 2.92 + 0.16 * cos(a) * seed(i + 2), 0.95 + 0.1 * seed(i + 5), 0.028, 0.028, 0.028, flesh(0xf1c232)); }
  const tip = [-0.42, 2.95, 0.92], end = [2.3, 3.95, 1.55], d = V(end).sub(V(tip)).normalize(), at = k => V(tip).addScaledVector(d, k).toArray();
  for (let i = 0; i < 46; i++) { const a = i * 2.39996, k = 0.075 * sqrt((i + 0.5) / 46), u = d.clone().cross(V([0, 0, 1])).normalize(), w = d.clone().cross(u), root = V(at(0.34)).addScaledVector(u, k * cos(a)).addScaledVector(w, k * sin(a)), tp = V(at(0.02 + 0.06 * seed(i))).addScaledVector(u, k * 0.55 * cos(a)).addScaledVector(w, k * 0.55 * sin(a)); line(p, root.toArray(), tp.toArray(), matte(i % 3 ? 0x6a4a32 : 0x8a684a), 0.014); }
  G.sweep(p, [at(0.32), at(0.62)], () => 0.085, metal(0xc8b27a), { n: 30, cap: 0.3 });
  G.sweep(p, [at(0.6), at(1.7), at(3.4)], t => 0.07 + 0.05 * sin(PI * t * 0.9), flesh(0xa8723f, { roughness: 0.4 }), { n: 60 });
  const g = at(2.2), skin = flesh(0xeec19b, { roughness: 0.55, clearcoat: 0.15 });
  const q = (a, b, c) => [g[0] + a, g[1] + b, g[2] + c];
  const hand = join(0.11,
    chain([[...q(-0.16, 0.12, 0.2), 0.11], [...q(0.22, 0.02, 0.3), 0.14], [...q(0.62, -0.16, 0.2), 0.19]], 0.08),
    chain([[...q(-0.3, -0.06, -0.12), 0.11], [...q(0.02, -0.3, -0.08), 0.14], [...q(0.56, -0.36, -0.02), 0.2]], 0.07),
    chain([[...q(-0.02, -0.26, -0.3), 0.11], [...q(0.34, -0.55, -0.24), 0.14], [...q(0.78, -0.52, -0.1), 0.2]], 0.05),
    chain([[...q(0.3, -0.52, -0.45), 0.1], [...q(0.62, -0.8, -0.34), 0.13], [...q(1.0, -0.66, -0.14), 0.18]], 0.05),
    cap(q(0.66, -0.32, 0.05), q(1.35, -0.34, 0.02), 0.38, 0.42));
  blob(p, hand, [g[0] - 0.55, g[1] - 1.1, g[2] - 0.75], [g[0] + 1.85, g[1] + 0.45, g[2] + 0.6], 0.028, skin);
  const s0 = q(1.3, -0.34, 0.02);
  G.sweep(p, [s0, [s0[0] + 1.6, s0[1] - 0.25, s0[2] - 0.1], [s0[0] + 4.2, s0[1] - 1.1, s0[2] - 0.3]], t => 0.46 + 0.2 * t + 0.02 * sin(t * 40), matte(0x5a4634, { roughness: 0.95 }), { n: 80, cap: 0.25 });
  torus(p, 0.45, 0.07, matte(0x4a3828), s0[0] + 0.05, s0[1] - 0.01, s0[2]).rotation.set(0, H, 0);
  return { flower: [-0.95, 4.5, 0.2], brush: [0.6, 3.3, 1.1], pollen: tip, hand: q(0.6, -0.5, 0.3) };
}

// ── 여는 그림: 수도원 뜰의 완두밭
export function openScene(p) {
  p.parent.background = new THREE.Color(0xbfdcea);
  const sun = new THREE.DirectionalLight(0xffd79a, 0.75); sun.position.set(-9, 6, 5); p.parent.add(sun);
  wall(p, { z: -5.2, w: 17, h: 8.1, windows: [[-3.7, 3.2, 1.9, 2.3], [0, 3.2, 1.9, 2.3], [3.7, 3.2, 1.9, 2.3]], sd: 2, bh: 0.58 });
  for (let i = -16; i <= 16; i++) box(p, 0.5, 0.26, 0.75, matte(i % 2 ? 0xd8cdb3 : 0xcfc3a8), i * 0.52, 8.22, -5.2, 0.06);
  for (let i = -15; i <= 15; i += 1) { const m = cyl(p, 0.2, 0.2, 0.95, matte(i % 2 ? 0xb4613c : 0xa55634), i * 0.42, 8.5, -5.2, 20); m.rotation.x = 1.15; }
  cloud(p, -3.2, 9.8, -7, 1.3, 0.95, 0xffffff); cloud(p, 3.6, 10.3, -7, 1.0, 0.95, 0xffffff);
  for (const [x, s] of [[-6.1, 3.2], [6.3, 2.7]]) tree(p, x, 6.6, -7.5, s);
  for (let i = 0; i < 520; i++) { const side = seed(i) < 0.55 ? -1 : 1, x = side * (5.0 + 1.3 * fbm(i * 0.37, 1) + 0.9 * (seed(i + 1) - 0.5)) , y = seed(i + 2) ** 1.4 * (side < 0 ? 7.6 : 5.2); const m = ball(p, x + 0.6 * sin(y * 1.7) * side, y, -4.85 + 0.12 * seed(i + 3), 0.17, 0.12, 0.05, matte([0x4f7f36, 0x5e9140, 0x6fa04a, 0x457032][i % 4])); m.rotation.z = seed(i + 4) * 3; }
  // 땅: 흙, 잔디, 돌길, 두둑
  box(p, 24, 0.5, 16, matte(0x8fae60), 0, -0.26, 0.5, 0.02);
  grass(p, [-8, 8, -4.8, 9.5], { n: 6800, size: 0.2, skip: (x, z) => (abs(x) < 1.15 + 0.12 * z && z > -3) || (abs(z + 1.4) < 1.25 && abs(x) > 1) });
  for (let j = 0, z = -3.9; z < 5.6; j++, z += 0.72) for (let i = -2; i <= 2; i++) { const w = 0.55 + 0.03 * z, x = i * w + (j % 2) * w / 2; if (abs(x) > 1.05 + 0.12 * z) continue; const m = box(p, w - 0.07, 0.12, 0.64, matte([0xc9bda6, 0xbdb098, 0xd3c9b4, 0xb3a78f][Math.floor(seed(i * 5 + j * 11) * 4)]), x, 0.03, z, 0.06); m.rotation.y = (seed(i + j * 7) - 0.5) * 0.14; }
  for (const s of [-1, 1]) {
    const soil = matte(0x6b4a30, { roughness: 1 });
    box(p, 5.0, 0.3, 2.0, soil, s * 3.8, 0.12, -1.4, 0.14);
    for (let i = 0; i < 110; i++) pebble(p, s * (1.45 + 4.6 * seed(i + s)), 0.28, -2.3 + 1.8 * seed(i * 3 + 1), 0.04 + 0.05 * seed(i * 7), [0x7a5638, 0x5a3d28, 0x8a6a48][i % 3]);
    for (let i = 0; i < 9; i++) box(p, 0.55, 0.34, 0.24, matte(i % 2 ? 0xb4613c : 0xa95a38), s * (1.6 + i * 0.57), 0.17, -0.34, 0.06);
    const xs = [1.75, 3.05, 4.35, 5.55];
    xs.forEach((x, i) => G.peaPlant(p, s * x, -1.5 - 0.25 * (i % 2), 4.3 - 0.25 * i + 0.3 * seed(i * 3 + s + 2), { sd: i + (s > 0 ? 5 : 1), kind: s < 0 ? 'purple' : 'white', pods: 2 + (i % 2), flowers: 3, s: 1.12 }));
    for (const y of [1.5, 3.0]) line(p, [s * 1.5, y, -1.85], [s * 6.0, y, -1.85], matte(0xd8c79a), 0.028);
    line(p, [s * 1.5, 4.3, -1.85], [s * 6.0, 4.1, -1.85], matte(0xa8723f), 0.06);
  }
  // 앞쪽 작업대: 완두 그릇, 공책, 붓, 화분
  const t = grp(p, -3.0, 0, 2.7); t.rotation.y = 0.12;
  box(t, 3.8, 0.22, 2.1, matte(0xd9a766), 0, 1.45, 0, 0.06);
  for (const x of [-1.65, 1.65]) for (const z of [-0.8, 0.8]) box(t, 0.2, 1.36, 0.2, matte(0xa8723f), x, 0.68, z, 0.04);
  for (const z of [-0.8, 0.8]) box(t, 3.3, 0.2, 0.08, matte(0xa8723f), 0, 1.24, z, 0.02);
  const b1 = grp(t, -0.95, 1.56, 0.05); bowlOf(b1, 0, 0, 0.78, 3, 0xe9e2d2, 60);
  const nb = grp(t, 0.55, 1.58, 0.18); nb.rotation.y = -0.2;
  for (const s of [-1, 1]) { const pg = box(nb, 0.66, 0.06, 0.92, matte(0xfbf7ea), s * 0.34, 0.03, 0, 0.012); pg.rotation.z = s * 0.06; for (let i = 0; i < 6; i++) box(nb, 0.48, 0.008, 0.018, matte(0x8a8272), s * 0.34, 0.085 + 0.004, -0.3 + i * 0.12, 0.002); }
  box(nb, 0.05, 0.05, 0.92, matte(0x8a3f2c), 0, 0.02, 0, 0.01);
  G.sweep(t, [[0.95, 1.62, 0.72], [1.35, 1.62, 0.45], [1.75, 1.62, 0.18]], () => 0.035, matte(0xa8723f), { up: [0, 1, 0] }); G.sweep(t, [[0.82, 1.62, 0.81], [0.95, 1.62, 0.72]], t2 => 0.008 + 0.04 * t2, matte(0x4a3424), { up: [0, 1, 0] });
  G.pod(t, [[1.0, 1.66, -0.3], [1.3, 1.66, -0.5], [1.62, 1.66, -0.52]], { w: 0.12, seeds: 5, up: [0, 1, 0] });
  [[0.15, -0.55, YEL], [0.4, -0.4, GRN], [0.05, -0.3, YEL]].forEach(([x, z, c], i) => G.pea(t, x, 1.65, z, 0.095, { color: c, wrinkled: i === 2, sd: i + 2 }));
  const pot = (x, z, s, fl) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); lathe(g, [[0, 0], [0.55, 0], [0.62, 0.08], [0.82, 0.95], [0.96, 0.98], [0.96, 1.18], [0.82, 1.2], [0.78, 1.08], [0, 1.02]], matte(0xb4613c, { roughness: 0.85 }), 0, 0, 0); cyl(g, 0.8, 0.8, 0.06, matte(0x5a3d28), 0, 1.08, 0); G.peaPlant(g, 0, 0.1, 1.55, { sd: fl === 'white' ? 4 : 2, kind: fl, pods: 1, flowers: 2, s: 0.85 }).position.y = 1.0; };
  pot(3.0, 2.6, 0.95, 'purple'); pot(4.4, 1.6, 0.78, 'white');
  const basket = grp(p, 1.9, 0, 3.9); lathe(basket, [[0, 0], [0.6, 0], [0.82, 0.55], [0.86, 0.6], [0.78, 0.6], [0.56, 0.1], [0, 0.1]], matte(0xc99a62), 0, 0, 0); for (let i = 1; i < 6; i++) torus(basket, 0.6 + 0.22 * i / 6, 0.035, matte(i % 2 ? 0xb4783f : 0xd8a565), 0, i * 0.1, 0).rotation.x = H;
  for (let i = 0; i < 14; i++) { const a = i * 2.4, k = 0.5 * sqrt(seed(i + 1)), x = k * cos(a), z = k * sin(a), r = a * 1.7; G.pod(basket, [[x - 0.36 * cos(r), 0.52 + 0.015 * i, z - 0.36 * sin(r)], [x, 0.6 + 0.015 * i, z], [x + 0.36 * cos(r), 0.52 + 0.015 * i, z + 0.36 * sin(r)]], { w: 0.1, seeds: 5, up: [0, 1, 0], calyx: false }); }
  for (let i = 0; i < 70; i++) { const s = i % 2 ? 1 : -1, x = s * (1.4 + 4.8 * seed(i + 8)), z = -0.05 + 1.1 * seed(i + 13); if (z > 0.7 && abs(x) < 4) continue; const c = [0xf4f0e2, 0xf2c94c, 0xd98ab0][i % 3], y = 0.22 + 0.1 * seed(i); line(p, [x, 0, z], [x, y, z], matte(0x6b9e43), 0.012); for (let k = 0; k < 5; k++) ball(p, x + 0.055 * cos(k * 1.26), y, z + 0.055 * sin(k * 1.26), 0.045, 0.02, 0.045, matte(c)); ball(p, x, y + 0.012, z, 0.028, 0.028, 0.028, matte(0xe8a92c)); }
  return { flowerPurple: [-3.0, 3.6, -1.0], flowerWhite: [3.0, 3.6, -1.0], wall: [0, 7, -5] };
}
