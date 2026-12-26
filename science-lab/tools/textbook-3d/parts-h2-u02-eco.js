// 고1 통합과학2 2단원: 숲 생태계 단면, 생태 피라미드, 카드 놀이 책상, 끊긴 숲과 생태 통로.
import { THREE } from './rig.js';
import { grp, box, cyl, torus, lathe, paint, matte, metal, mesh, line, tube } from './parts.js';
import { N, cl, ss, mix, noise, fbm, land, tree, grass, boulder, pebble } from './parts-land.js';
import { pipe } from './parts-s51-u04.js';
import { rng, species } from './parts-m11-u02-life.js';
import { mushroom, log, leaf, worm } from './parts-s42-u02.js';
import * as L from './parts-h2-u02-life.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, hypot, floor, pow } = Math;
const C = c => new THREE.Color(c);

// 숲 단면. full이 아니면 풀·나무·토끼·버섯만 있는 작은 숲
export function forestCut(p, { full = true } = {}) {
  const W = full ? 13 : 9.6, D = full ? 5.4 : 4.6, x0 = -W / 2, sx = full ? 4.4 : 99;
  const bed = x => ss(sx - 1.0, sx - 0.2, x) * ss(sx + 1.75, sx + 0.95, x);
  const h = (x, z) => 0.08 * fbm(x * 0.7, z * 0.7) + 0.03 - 0.55 * bed(x + 0.22 * sin(z * 1.3));
  land(p, { w: W, d: D, n: 300, h, base: -1.9, layers: [0xc7985f, 0xb3804e, 0x9a6a40, 0xc29666, 0x86603c],
    color: (x, z, y) => y < -0.12 ? 0x9b8a6c : C(0x8db457).lerp(C(0x6c9440), cl(0.5 + 2.2 * fbm(x * 1.3, z * 1.3))).lerp(C(0xa0855a), ss(0.5, 0.78, noise(x * 1.7 + 4, z * 1.7)) * 0.6),
    water: full ? (x, z) => abs(x - sx - 0.38 + 0.22 * sin(z * 1.3)) < 1.0 ? -0.14 : -9 : null });
  const zf = D / 2 + 0.005, r = rng(31);
  // 겉흙(부식토) 띠와 뿌리
  const top = new THREE.PlaneGeometry(W, 0.42, 420, 6), a = top.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), v = a.getY(i) / 0.42 + 0.5; a.setY(i, h(x, D / 2) - 0.42 + 0.42 * v - (v < 0.01 ? 0.07 * fbm(x * 3, 1) : 0)); const c = C(0x3f2a1a).lerp(C(0x6a4a2c), 1 - v).multiplyScalar(0.8 + 0.45 * noise(x * 16, v * 9)); col.push(c.r, c.g, c.b); }
  top.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); mesh(p, top, matte(0xffffff, { vertexColors: true }), 0, 0, zf);
  for (let i = 0; i < 150; i++) { const x = x0 + 0.1 + (W - 0.2) * r(), y = -0.45 - 1.35 * r(); if (full && abs(x - sx - 0.3) < 1.1 && y > -0.75) continue; const s = 0.025 + 0.085 * r() ** 3; const m = mesh(p, new THREE.DodecahedronGeometry(s, 1), matte([0x9a9086, 0x7d746a, 0xb6aa98][i % 3], { roughness: 1 }), x, y, zf); m.scale.set(1.3, 0.85, 0.35); m.rotation.z = r() * 3; }
  const root = matte(0x6d4c30, { roughness: 1 });
  const roots = (cx, depth) => { for (let k = -2; k <= 2; k++) { const e = [cx + k * 0.42 + 0.2 * (r() - 0.5), -depth * (1 - 0.14 * abs(k)), zf]; const mid = [cx + k * 0.2, -depth * 0.42, zf + 0.02]; pipe(p, [[cx + k * 0.05, 0.02, zf - 0.05], mid, e], t => 0.075 * (1 - 0.85 * t) + 0.006, root, { n: 24, m: 8 }); for (const s of [-1, 1]) pipe(p, [mid, [mid[0] + s * 0.2 + k * 0.1, mid[1] - 0.22, zf], [mid[0] + s * 0.32 + k * 0.14, mid[1] - 0.45, zf]], t => 0.022 * (1 - 0.8 * t) + 0.003, root, { n: 14, m: 6 }); } };
  const at = {};
  if (full) {
    for (const [x, z, k, s] of [[-5.2, -1.5, 0, 1.75], [-3.5, -1.9, 1, 1.9], [-1.7, -1.6, 3, 1.45], [2.5, -1.9, 1, 1.55]]) { const g = grp(p, x, h(x, z) - 0.02, z); g.scale.setScalar(s); species(g, 0, 0, k, 3 + floor(x)); }
    { const g = grp(p, -4.3, 0.02, 0.9); g.scale.setScalar(1.55); species(g, 0, 0, 1, 7); } roots(-4.3, 1.45);
    at.tree = [-4.3, 2.4, 0.9]; at.pine = [-5.2, 2.8, -1.5]; at.root = [-4.3, -0.9, zf];
    const fx = grp(p, 1.2, h(1.2, -0.3), -0.35); fx.scale.setScalar(0.72); L.redFox(fx); at.fox = [1.2, 1.35, -0.2];
    L.rabbit(p, -1.6, h(-1.6, 1.1), 1.15, 0.8, 0.12); at.rabbit = [-1.55, 0.75, 1.4];
    L.grasshopper(p, 0.45, h(0.45, 1.9) + 0.02, 1.85, 0.85, 0.3); at.grasshopper = [0.5, 0.4, 1.95];
    log(p, 2.5, h(2.5, 1.2), 1.15, 1.7, 0.24, { turn: 0.35 });
    for (const [x, z, s] of [[2.0, 1.55, 1.1], [2.3, 1.68, 0.75], [2.95, 1.25, 0.95], [-3.4, 1.7, 0.85]]) mushroom(p, x, h(x, z) + (x > 0 ? 0.22 : 0), z, s, { cap: x > 2.8 ? 0xc3773a : 0xa85a2c });
    at.mushroom = [2.05, 0.75, 1.55]; at.log = [2.95, 0.45, 1.2];
    L.hawk(p, -3.1, 2.95, -1.0, 0.52, 0.35); at.bird = [-3.1, 3.7, -0.9];
  } else {
    { const g = grp(p, -2.6, 0.02, -0.8); g.scale.setScalar(1.65); species(g, 0, 0, 1, 2); } roots(-2.6, 1.4);
    { const g = grp(p, 2.9, 0.02, -1.3); g.scale.setScalar(1.55); species(g, 0, 0, 0, 5); }
    at.tree = [-2.6, 2.6, -0.8];
    L.rabbit(p, 0.55, h(0.55, 0.7), 0.7, 0.9, -0.2); at.rabbit = [0.6, 0.85, 1.0];
    log(p, 2.4, h(2.4, 1.2), 1.15, 1.5, 0.23, { turn: -0.3 });
    for (const [x, z, s] of [[2.0, 1.4, 1.2], [2.35, 1.5, 0.8], [2.9, 1.15, 0.95]]) mushroom(p, x, h(x, z) + 0.2, z, s);
    at.mushroom = [2.05, 0.75, 1.4];
  }
  // 지렁이 굴
  const hole = matte(0x2e1d10), tun = (pts, turn) => pipe(p, pts.map(([x, y]) => [x, y, zf - 0.05]), 0.105, hole, { n: 40, m: 10 });
  const wx = full ? -0.6 : -0.3;
  tun([[wx - 0.7, -0.55], [wx - 0.25, -0.85], [wx + 0.35, -0.72], [wx + 0.75, -1.05]]);
  { const g = grp(p, wx, -0.8, zf + 0.03); g.rotation.z = 0.16; worm(g, 0, 0, 0, 1.0, {}); }
  at.worm = [wx, -0.75, zf + 0.1];
  if (full) { tun([[2.1, -1.0], [2.5, -1.35], [3.0, -1.2]]); const g = grp(p, 2.55, -1.3, zf + 0.03); g.rotation.z = -0.35; worm(g, 0, 0, 0, 0.65, {}); }
  // 풀, 낙엽, 돌
  const stream = (x, z) => full && abs(x - sx - 0.38 + 0.22 * sin(z * 1.3)) < 1.15;
  grass(p, [x0 + 0.15, -x0 - 0.15, -D / 2 + 0.15, D / 2 - 0.12], { n: full ? 2600 : 2000, h, size: 0.15, skip: stream, cols: [0x6f9c3a, 0x86b048, 0x9cc054, 0x5f8a34] });
  for (const [x, z, s] of full ? [[-2.6, 2.25, 0.75], [-0.4, 0.55, 0.6], [1.6, 2.2, 0.55], [-5.7, 2.2, 0.7], [0.1, -1.4, 0.8]] : [[-0.9, 1.7, 0.75], [-3.8, 1.5, 0.8], [1.3, 1.9, 0.7], [3.9, 1.4, 0.7], [-1.6, -0.6, 0.9]]) L.grassClump(p, x, h(x, z), z, s, floor(x * 7 + 40), s > 0.65);
  at.grass = full ? [-2.6, 0.7, 2.25] : [-0.9, 0.7, 1.7];
  for (let i = 0; i < (full ? 200 : 130); i++) { const x = x0 + 0.3 + (W - 0.6) * r(), z = -D / 2 + 0.3 + (D - 0.6) * r(); if (stream(x, z)) continue; leaf(p, x, h(x, z) + 0.03 + 0.02 * r(), z, 0.24 + 0.14 * r(), [0xc08a3a, 0x9a6a2c, 0xd2a548, 0x8a5626, 0xb8742e][i % 5], r() * 6, 0.25 * (r() - 0.5)); }
  if (full) { for (let i = 0; i < 16; i++) { const z = -2.5 + 0.34 * i, c = sx + 0.38 - 0.22 * sin(z * 1.3); for (const s of [-1, 1]) boulder(p, c + s * (0.98 + 0.12 * r()), -0.06, z + 0.2 * (r() - 0.5), 0.12 + 0.12 * r(), [0x9c968c, 0x87817a, 0xaaa092][i % 3]); } for (let i = 0; i < 12; i++) pebble(p, sx + 0.38 - 0.22 * sin((-2.4 + i * 0.42) * 1.3) + 0.6 * (r() - 0.5), -0.5, -2.4 + i * 0.42, 0.07 + 0.05 * r()); at.stream = [sx + 0.3, -0.1, 1.2]; at.streamCut = [sx + 0.3, -0.35, D / 2]; }
  at.soil = [full ? -2.4 : -1.6, -1.35, zf]; at.litter = [full ? 0.9 : 1.2, 0.08, D / 2 - 0.35]; at.air = [full ? 0.2 : 0.4, 3.3, 0]; at.sun = [full ? 5.2 : 3.8, 4.2, -1];
  return at;
}

// 에너지 피라미드: 네 층. 층마다 앞 선반에 풀·메뚜기·개구리·뱀
export function pyramid(p) {
  const W = [11.6, 8.6, 5.8, 3.3], Ht = [0.95, 0.95, 0.95, 0.95], Dp = [6.0, 4.5, 3.0, 1.55], col = [0x86ad52, 0xc9b64c, 0xd99a45, 0xc96a48], back = -3.0;
  let y = 0; const at = {};
  W.forEach((w, i) => {
    const d = Dp[i], zc = back + d / 2;
    box(p, w, Ht[i], d, matte(col[i], { roughness: 0.75 }), 0, y + Ht[i] / 2, zc, 0.07);
    box(p, w - 0.12, 0.04, d - 0.12, matte(C(col[i]).lerp(C(0xffffff), 0.28).getHex(), { roughness: 0.9 }), 0, y + Ht[i] + 0.005, zc, 0.015);
    at['tier' + (i + 1)] = [0, y + Ht[i] / 2, back + d + 0.02]; at['left' + (i + 1)] = [-w / 2, y + Ht[i] / 2, back + d]; at['right' + (i + 1)] = [w / 2, y + Ht[i] / 2, back + d];
    y += Ht[i];
  });
  const ledge = i => back + (Dp[i] + Dp[i + 1]) / 2, r = rng(5);
  [-5.2, -4.35, -3.3, -2.2, -1.1, 0.05, 1.2, 2.3, 3.4, 4.45, 5.25].forEach((x, i) => L.grassClump(p, x + 0.2 * (r() - 0.5), 0.97, ledge(0) + 0.3 * (r() - 0.5), 0.62 + 0.2 * r(), i + 3, i % 3 !== 1));
  [-4.6, -3.4, -2.3, 0.4, 2.0, 3.7].forEach((x, i) => L.grassClump(p, x, 0.97, -1.0 - 1.2 * r(), 0.7, i + 30));
  [[-2.7, -0.15], [0.15, 0.2], [2.75, -0.2]].forEach(([x, t]) => L.grasshopper(p, x, 1.93, ledge(1), 1.15, t));
  [[-1.3, -0.45], [1.45, PI + 0.45]].forEach(([x, t]) => L.frog(p, x, 2.88, ledge(2), 0.92, t));
  L.snake(p, -0.05, 3.83, back + 0.75, 0.82, -0.12);
  at.grass = [-5.2, 1.6, ledge(0)]; at.hopper = [2.75, 2.5, ledge(1)]; at.frog = [1.45, 3.6, ledge(2)]; at.snake = [1.0, 4.45, back + 0.75]; at.top = [0, 4.55, back + 0.75];
  return at;
}

// 카드 놀이 책상: 초록 토끼 카드와 갈색 여우 카드
function cardTex(kind, face) {
  const c = document.createElement('canvas'); c.width = 300; c.height = 420; const g = c.getContext('2d');
  const R = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  g.fillStyle = '#fbf7ea'; R(0, 0, 300, 420, 24); g.fill(); g.fillStyle = kind === 'rabbit' ? '#5f9e4a' : '#9a6434'; R(16, 16, 268, 388, 18); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 5; R(30, 30, 240, 360, 14); g.stroke();
  if (face) {
    g.fillStyle = '#fbf7ea';
    const E = (x, y, rx, ry, a = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
    if (kind === 'rabbit') { E(132, 262, 66, 56); E(186, 208, 40, 36); E(176, 138, 14, 52, -0.22); E(208, 142, 14, 50, 0.24); E(68, 252, 19, 19); E(118, 314, 42, 13); E(188, 312, 22, 11); g.fillStyle = '#5f9e4a'; E(196, 200, 6, 6); }
    else { g.beginPath(); g.moveTo(70, 118); g.lineTo(122, 160); g.quadraticCurveTo(150, 150, 178, 160); g.lineTo(230, 118); g.lineTo(226, 214); g.quadraticCurveTo(214, 262, 150, 320); g.quadraticCurveTo(86, 262, 74, 214); g.closePath(); g.fill(); g.fillStyle = '#9a6434'; E(122, 214, 9, 7, 0.4); E(178, 214, 9, 7, -0.4); E(150, 298, 14, 10); g.beginPath(); g.moveTo(84, 140); g.lineTo(112, 164); g.lineTo(86, 186); g.fill(); g.beginPath(); g.moveTo(216, 140); g.lineTo(188, 164); g.lineTo(214, 186); g.fill(); }
  } else { g.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) { g.beginPath(); g.arc(58 + i * 37, 62 + j * 42, 7, 0, 7); g.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function cardDesk(p) {
  box(p, 12, 0.3, 7.4, matte(0xd8a565), 0, -0.15, 0, 0.08);
  const tex = {}; const T = (k, f) => tex[k + f] ||= cardTex(k, f);
  const card = (x, z, turn, kind, face = true, y = 0.02) => { const g = grp(p, x, y, z); g.rotation.y = turn; box(g, 1.04, 0.035, 1.44, matte(0xf1ead6), 0, 0, 0, 0.012); const m = mesh(g, new THREE.PlaneGeometry(1.04, 1.45), new THREE.MeshStandardMaterial({ map: T(kind, face), roughness: 0.55, transparent: true }), 0, 0.021, 0); m.rotation.x = -H; };
  const r = rng(12);
  [[-4.3, -2.0], [-3.0, -2.3], [-1.65, -1.95], [-3.9, -0.3], [-2.55, -0.55], [-1.2, -0.25], [-4.55, 1.35], [-3.15, 1.15], [-1.85, 1.45], [-0.5, 1.2]].forEach(([x, z], i) => card(x + 0.12 * (r() - 0.5), z, 0.45 * (r() - 0.5), 'rabbit'));
  [[2.0, -1.5], [3.55, -0.2], [2.4, 1.2]].forEach(([x, z], i) => card(x, z, 0.5 * (r() - 0.5), 'fox'));
  for (const [x, z, k] of [[4.65, -2.25, 'rabbit'], [4.65, 1.9, 'fox']]) { for (let i = 0; i < 9; i++) card(x + 0.02 * (r() - 0.5), z + 0.02 * (r() - 0.5), 0.08 * (r() - 0.5), k, false, 0.02 + i * 0.038); }
  return { rabbitCards: [-3.0, 0.1, -0.4], foxCards: [2.9, 0.1, 0], rabbitDeck: [4.65, 0.4, -2.25], foxDeck: [4.65, 0.4, 1.9] };
}

// 끊긴 숲과 생태 통로: 가운데 도로를 흙과 풀로 덮은 다리가 건넌다
export function crossing(p, { bridge = true } = {}) {
  const W = 13, D = 8.4, r = rng(9);
  const roadZ = x => 0.25 * sin(x * 0.35);
  land(p, { w: W, d: D, n: 260, base: -0.9, h: () => 0, color: (x, z) => { const d = abs(x); return d < 1.55 ? 0xb9b2a4 : d < 1.9 ? 0xa89878 : C(0x86ad52).lerp(C(0x628a3c), cl(0.5 + 2 * fbm(x * 1.1, z * 1.1))); } });
  box(p, 2.5, 0.05, D, matte(0x55585e, { roughness: 0.95 }), 0, 0.02, 0, 0.01);
  for (const s of [-1, 1]) box(p, 0.06, 0.012, D, matte(0xf2f0e8), s * 1.08, 0.052, 0, 0.002);
  for (let z = -D / 2 + 0.35; z < D / 2 - 0.3; z += 0.82) box(p, 0.07, 0.012, 0.44, matte(0xf2c23a), 0, 0.052, z, 0.002);
  const car = (z, x, c, dir) => { const g = grp(p, x, 0.05, z); g.rotation.y = dir; box(g, 0.66, 0.26, 1.22, paint(c, { roughness: 0.25 }), 0, 0.3, 0, 0.11); box(g, 0.6, 0.24, 0.66, paint(c, { roughness: 0.25 }), 0, 0.53, -0.05, 0.11); box(g, 0.62, 0.15, 0.54, paint(0x2c3e50, { roughness: 0.1 }), 0, 0.55, -0.05, 0.05); for (const a of [-0.33, 0.33]) for (const b of [-0.4, 0.4]) { const w = cyl(g, 0.15, 0.15, 0.1, matte(0x202328), a, 0.16, b, 24); w.rotation.z = H; const hb = cyl(g, 0.065, 0.065, 0.11, metal(0xc8ced4), a, 0.16, b, 16); hb.rotation.z = H; } for (const a of [-0.2, 0.2]) box(g, 0.13, 0.08, 0.03, matte(0xfff2c0), a, 0.32, 0.61, 0.012); };
  car(2.55, 0.6, 0xc8453a, PI); car(-2.9, -0.6, 0x3a76b8, 0);
  const clear = (x, z) => abs(x) < 2.0;
  grass(p, [-W / 2 + 0.2, W / 2 - 0.2, -D / 2 + 0.2, D / 2 - 0.2], { n: 2400, size: 0.13, skip: clear, cols: [0x6f9c3a, 0x86b048, 0x5f8a34] });
  for (let i = 0; i < 74; i++) { const s = i % 2 ? 1 : -1, x = s * (2.5 + 3.7 * r()), z = -D / 2 + 0.5 + (D - 1) * r(); if (abs(z) < 1.75 && abs(x) < 4.4) continue; if (z > 2.2 && abs(x) < 3.6 && r() < 0.6) continue; tree(p, x, 0, z, 0.85 + 0.6 * r(), i % 3 === 0 ? 1 : 0); }
  if (bridge) {
    const dz = 3.1, span = 4.6, hy = x => 1.45 * (1 - pow(abs(x) / span, 4));
    const deck = new THREE.PlaneGeometry(span * 2, dz, 160, 30); deck.rotateX(-H); const a = deck.attributes.position, col = [];
    for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, hy(x) + 0.03 * fbm(x * 2, z * 2)); const c = C(0x86ad52).lerp(C(0x6a9240), cl(0.5 + 2 * fbm(x * 1.4, z * 1.4))).lerp(C(0xa4865a), ss(0.6, 0.8, noise(x * 1.5, z * 3)) * 0.5); col.push(c.r, c.g, c.b); }
    deck.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); deck.computeVertexNormals(); mesh(p, deck, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide }), 0, 0, 0);
    const face = (z, f) => { const sh = new THREE.Shape(); sh.moveTo(-span, 0); for (let i = 0; i <= 60; i++) { const x = -span + i / 30 * span; sh.lineTo(x, hy(x)); } sh.lineTo(span, 0); sh.lineTo(1.62, 0); sh.bezierCurveTo(1.62, 1.35, -1.62, 1.35, -1.62, 0); sh.closePath(); mesh(p, new THREE.ShapeGeometry(sh, 48), matte(0xc9c2b4, { side: THREE.DoubleSide }), 0, 0, z); const arch = N(25, i => { const t = i / 24 * PI; return [1.62 * cos(t), 1.01 * sin(t) ** 0.72, z + 0.02 * f]; }); tube(p, arch, 0.07, matte(0x99928a), { n: 60 }); };
    face(dz / 2, 1); face(-dz / 2, -1);
    for (const s of [-1, 1]) { const pts = N(21, i => { const x = -span + i / 10 * span; return [x, hy(x) + 0.34, s * (dz / 2 - 0.06)]; }); tube(p, pts, 0.035, matte(0x9a6a40), { n: 80 }); pts.forEach(([x, y, z], i) => { if (i % 2 === 0) line(p, [x, y - 0.34, z], [x, y + 0.04, z], matte(0x9a6a40), 0.05); }); }
    for (let i = 0; i < 40; i++) { const x = -span + 0.5 + (span * 2 - 1) * r(), s = r() < 0.5 ? -1 : 1, z = s * (0.6 + 0.65 * r()); tree(p, x, hy(x) - 0.02, z, 0.34 + 0.2 * r(), 0); }
    for (let i = 0; i < 260; i++) { const x = -span + 0.2 + (span * 2 - 0.4) * r(), z = -dz / 2 + 0.2 + (dz - 0.4) * r(); const g = grp(p, x, hy(x), z); for (let k = 0; k < 3; k++) line(g, [0, 0, 0], [0.07 * (r() - 0.5), 0.1 + 0.06 * r(), 0.07 * (r() - 0.5)], matte(0x6f9c3a), 0.012); }
    const f = grp(p, -0.6, hy(-0.6), 0.05); f.scale.setScalar(0.36); L.redFox(f);
    L.rabbit(p, 1.35, hy(1.35), 0.15, 0.38, 0);
  }
  return { left: [-4.4, 1.2, -2], right: [4.4, 1.2, -2], road: [0, 0.1, 3.4], bridge: [0, 2.0, 1.6], animal: [-0.6, 2.2, 0], tunnel: [0, 0.5, 1.6] };
}
