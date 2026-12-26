// 고1 통합과학1 3단원 3D 부품 4: 낙하 장치, 관성, 충격 흡수, 계란 보호, 버스
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, cloud } from './parts-water.js';
import { N, cl, ss, mix, fbm, noise, land, tree, grass, boulder, pebble, house } from './parts-land.js';
import { hand, carInside } from './parts-m32-u03.js';
import { car, bus, slab } from './parts-s42-u04.js';
import { steelBall, longTube, pump, magnet, feather } from './parts-m31-u04.js';
import { person, table, tripod, tablet, camera } from './parts-s62-u04.js';
import { bike } from './parts-s32-u01.js';
import { C, V, quiet, basic, canvasTex, sky } from './parts-h1-u03-geo.js';
const PI = Math.PI, H = PI / 2, { sin, cos, exp, abs, max, min, hypot, sqrt, pow, atan2, floor } = Math;
const span = (a, b, n, f) => N(n + 1, i => f(a + (b - a) * i / n));
const steel = metal(0xb9c0c8), dark = paint(0x2f343b, { roughness: 0.45 }), wood = matte(0xd9a766), wood2 = matte(0xa8723f);

// 눈금 벽: 가로세로 선(숫자 없음)
export function gridBoard(p, x, y, z, w, h, { step = 0.25, bg = '#f4f6f8' } = {}) {
  const ppu = 200, t = canvasTex(Math.round(w * ppu), Math.round(h * ppu), (g, W, Hh) => { g.fillStyle = bg; g.fillRect(0, 0, W, Hh); const s = step * ppu; for (let i = 0, k = Hh; k >= -1; k -= s, i++) { g.fillStyle = i % 4 === 0 ? '#7c8794' : '#c3ccd4'; g.fillRect(0, k - (i % 4 === 0 ? 3 : 1), W, i % 4 === 0 ? 4 : 2); } for (let i = 0, k = 0; k <= W + 1; k += s, i++) { g.fillStyle = i % 4 === 0 ? '#aab4bf' : '#d7dde3'; g.fillRect(k - 1, 0, i % 4 === 0 ? 3 : 2, Hh); } });
  box(p, w + 0.16, h + 0.16, 0.08, paint(0x56616d, { roughness: 0.5 }), x, y + h / 2, z - 0.05, 0.02);
  mesh(p, new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), x, y + h / 2, z);
}
// 발사 장치: 위에 쇠구슬 두 개(하나는 자유 낙하, 하나는 수평 발사)
export function launcher(p, x, y, z, { r = 0.11, balls = true } = {}) {
  const g = grp(p, x, y, z);
  box(g, 0.95, 0.09, 0.42, dark, 0, 0, 0, 0.02);
  for (const s of [-1, 1]) box(g, 0.5, 0.05, 0.025, steel, 0.18, 0.1, s * 0.1, 0.006);
  box(g, 0.16, 0.2, 0.3, paint(0xc8452f), -0.2, 0.15, 0, 0.03);
  cyl(g, 0.035, 0.035, 0.3, steel, -0.05, 0.16, 0).rotation.z = H;
  const spring = []; for (let i = 0; i <= 120; i++) spring.push([-0.02 + 0.2 * i / 120, 0.16 + 0.05 * cos(i / 120 * 14 * PI), 0.05 * sin(i / 120 * 14 * PI)]);
  tube(g, spring, 0.011, metal(0x8a9098), { n: 240 });
  cyl(g, 0.014, 0.014, 0.18, steel, -0.2, 0.33, 0); ball(g, -0.2, 0.43, 0, 0.04, 0.04, 0.04, paint(0x2b2f36));
  cyl(g, 0.02, 0.02, 0.24, steel, -0.44, -0.1, 0.12); box(g, 0.09, 0.04, 0.16, steel, -0.4, 0.06, 0.12, 0.008);
  if (balls) { steelBall(g, 0.52, -0.055, 0, r); steelBall(g, 0.3, 0.045 + r, 0, r); box(g, 0.08, 0.025, 0.18, steel, 0.47, -0.19, 0, 0.006); line(g, [0.45, -0.04, -0.1], [0.45, -0.19, -0.1], steel, 0.012); }
  return { drop: [x + 0.52, y - 0.055, z], shot: [x + 0.3, y + 0.045 + r, z] };
}
export function dropKit(p) {
  table(p, 0, 0, 4.6, 1.7, 1.33, 0xc99a63);
  const T = 1.33;
  gridBoard(p, -0.55, T, -0.55, 2.2, 2.9);
  for (const x of [-1.6, 0.5]) box(p, 0.09, 0.09, 0.6, dark, x, T + 0.045, -0.4, 0.015);
  box(p, 0.11, 2.75, 0.11, steel, -1.45, T + 1.375, -0.3, 0.015);
  box(p, 0.42, 0.06, 0.42, dark, -1.45, T + 0.03, -0.3, 0.015);
  box(p, 0.2, 0.18, 0.2, dark, -1.45, T + 2.62, -0.3, 0.03);
  cyl(p, 0.04, 0.04, 0.1, paint(0xc8452f), -1.45, T + 2.62, -0.18).rotation.x = H;
  box(p, 0.5, 0.06, 0.12, steel, -1.22, T + 2.62, -0.24, 0.01);
  const lp = launcher(p, -0.9, T + 2.66, -0.2);
  const th = 2.05;
  tripod(p, 2.95, 0.35, th - 0.1, { turn: 0.2 });
  const tb = grp(p, 2.95, T + 0.72, 0.35); tb.rotation.y = -0.35;
  box(tb, 0.95, 0.68, 0.06, dark, 0, 0, 0, 0.03);
  const scr = canvasTex(400, 280, (g, W, Hh) => { g.fillStyle = '#e8eef4'; g.fillRect(0, 0, W, Hh); g.strokeStyle = '#b8c4d0'; g.lineWidth = 2; for (let i = 0; i < W; i += 40) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, Hh); g.stroke(); } for (let i = 0; i < Hh; i += 40) { g.beginPath(); g.moveTo(0, i); g.lineTo(W, i); g.stroke(); } g.fillStyle = '#56616d'; g.fillRect(70, 30, 70, 16); for (let k = 0; k < 6; k++) { const y = 50 + 5.6 * k * k; for (const x of [145, 145 + 34 * k]) { const grd = g.createRadialGradient(x - 3, y - 3, 1, x, y, 11); grd.addColorStop(0, '#ffffff'); grd.addColorStop(1, '#4a545e'); g.fillStyle = grd; g.beginPath(); g.arc(x, y, 11, 0, 2 * PI); g.fill(); } } g.fillStyle = '#d23b2a'; g.beginPath(); g.arc(370, 250, 14, 0, 2 * PI); g.fill(); });
  mesh(tb, new THREE.PlaneGeometry(0.86, 0.6), new THREE.MeshBasicMaterial({ map: scr, toneMapped: false }), 0, 0, 0.032);
  lathe(p, [[0, 0], [0.2, 0.005], [0.2, 0.05], [0.17, 0.05], [0.16, 0.02], [0, 0.02]], matte(0x3f6b9a), 0.75, T, 0.45, 40);
  steelBall(p, 0.7, T + 0.12, 0.43, 0.1); steelBall(p, 0.84, T + 0.11, 0.5, 0.09);
  for (let i = 0; i < 2; i++) { const g = grp(p, -0.35 + i * 0.1, T + 0.015 + i * 0.012, 0.45); g.rotation.y = 0.3 - i * 0.25; box(g, 0.62, 0.012, 0.82, matte(i ? 0xfdfcf6 : 0xe9e4d6), 0, 0, 0, 0.004); }
  return { launcher: [-1.05, T + 2.86, -0.2], dropBall: lp.drop, shotBall: lp.shot, board: [-0.3, T + 1.4, -0.55], tablet: [2.95, T + 0.72, 0.4], balls: [0.77, T + 0.15, 0.46], stand: [-1.45, T + 1.3, -0.25] };
}
// 눈금 벽만(연속 사진 위에 구슬을 SVG로 찍는 바탕). 정면, 원근 없음
export function strobeWall(p) {
  gridBoard(p, 0, 0, 0, 8.6, 5.0, { step: 0.25 });
  box(p, 9.4, 0.3, 1.1, matte(0xc99a63), 0, -0.23, 0.3, 0.03);
  box(p, 0.14, 4.9, 0.14, steel, -4.0, 2.45, 0.12, 0.02);
  box(p, 0.5, 0.08, 0.5, dark, -4.0, -0.04, 0.3, 0.02);
  box(p, 0.24, 0.22, 0.24, dark, -4.0, 4.45, 0.12, 0.03);
  box(p, 0.5, 0.07, 0.14, steel, -3.74, 4.45, 0.12, 0.01);
  const lp = launcher(p, -3.3, 4.5, 0.2, { balls: false });
  return { drop: [-2.78, 4.445, 0.2], shot: [-3.0, 4.66, 0.2], floor: [0, -0.08, 0.6], left: [-4.3, 0, 0], right: [4.3, 0, 0], top: [0, 5.0, 0], bottom: [0, 0, 0], unit: [0, 1.0, 0], unitX: [1.0, 0, 0], origin: [0, 0, 0] };
}

// ── 절벽에서 돌을 놓는 손
function rockStrata(p, pts, d, z, key, o = {}) {
  const t = canvasTex(512, 512, (g, W) => { g.fillStyle = '#a98f72'; g.fillRect(0, 0, W, W); let s = 7; for (let i = 0; i < 12; i++) { g.fillStyle = ['#8f765c', '#bda283', '#7d674f', '#c9b08f'][i % 4]; g.globalAlpha = 0.75; g.beginPath(); const y = i * W / 12; g.moveTo(0, y); for (let x = 0; x <= W; x += 64) g.lineTo(x, y + 14 * sin(x * 2 * PI / W + i)); for (let x = W; x >= 0; x -= 64) g.lineTo(x, y + 22 + 12 * sin(x * 2 * PI / W + i * 2)); g.fill(); } g.globalAlpha = 1; for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? 'rgba(70,55,40,.35)' : 'rgba(230,215,190,.35)'; g.beginPath(); g.ellipse(seed(s++) * W, seed(s++) * W, 2 + 6 * seed(s++), 1.5 + 3 * seed(s++), 0, 0, 2 * PI); g.fill(); } }, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  t.repeat.set(0.4, 0.4);
  const sh = new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1])));
  const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 2 }); g.translate(0, 0, z - d / 2);
  return mesh(p, g, new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }));
}
export function cliffHand(p) {
  sky(p, [[0, '#8fc4ea'], [0.7, '#d9eef9'], [1, '#eef7f4']]);
  const edge = [[-4, -1], [-0.55, -1], [-0.7, 0.2], [-0.45, 1.1], [-0.62, 2.0], [-0.3, 2.9], [-0.42, 3.5], [-0.12, 3.95], [-0.25, 4.2], [-4, 4.2]];
  rockStrata(p, edge, 1.9, -0.2, 'cliff');
  for (let i = 0; i < 46; i++) { const k = floor(seed(i) * 7) + 1, a = edge[k], b = edge[k + 1], t = seed(i + 1); const r = 0.05 + 0.12 * seed(i + 2) ** 2; boulder(p, mix(a[0], b[0], t) - 0.04, mix(a[1], b[1], t), 0.55 + 0.3 * seed(i + 3), r, [0x97806a, 0xb29a7e, 0x857059][i % 3]); }
  box(p, 3.9, 0.14, 2.1, matte(0x739a4a), -2.15, 4.3, -0.2, 0.05);
  grass(p, [-4, -0.3, -1.1, 0.8], { n: 1100, h: () => 4.36, size: 0.14 });
  for (const [x, z, s] of [[-3.0, -0.6, 0.8], [-3.6, 0.1, 0.55]]) tree(p, x, 4.3, z, s, 0);
  hand(p, -0.02, 4.82, 0.45, { rot: [0.05, 0.1, -H + 0.2], s: 0.72, curl: 0.34, spread: 0.6, sleeve: 0x2f6b4a });
  const g = new THREE.IcosahedronGeometry(0.19, 3), a = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const q = 1 + 0.6 * fbm(v.x * 8, v.y * 8 + v.z * 5); a.setXYZ(i, v.x * q, v.y * q * 0.85, v.z * q); } g.computeVertexNormals();
  mesh(p, g, matte(0x77716a, { roughness: 0.95, flatShading: true }), 0.62, 4.42, 0.45);
  land(p, { w: 11, d: 5, n: 160, base: -1.5, h: (x, z) => -0.55 + 0.12 * fbm(x * 0.9, z * 0.9) + 0.9 * ss(1.2, 4.5, x), color: (x, z) => C(0x74a04c).lerp(C(0x9cc063), cl(0.5 + 2 * fbm(x * 1.3, z * 1.3))) });
  tube(p, [[-1.0, 4.62, 0.45], [-2.1, 4.66, 0.4], [-3.4, 4.9, 0.3]], 0.26, matte(0x2f6b4a), { n: 40 });
  for (let i = 0; i < 26; i++) { const x = 0.8 + seed(i + 30) * 4, z = -2.2 + seed(i + 31) * 3.6; tree(p, x, -0.55 + 0.9 * ss(1.2, 4.5, x), z, 0.24 + 0.2 * seed(i), i % 3 ? 0 : 1); }
  for (let i = 0; i < 16; i++) boulder(p, -0.4 + seed(i + 50) * 1.4, -0.55, -0.6 + seed(i + 51) * 2.2, 0.08 + 0.18 * seed(i + 52) ** 2, 0x97806a);
  for (const [x, y, s] of [[2.3, 4.0, 0.7], [3.2, 2.4, 0.45]]) cloud(p, x, y, -3, s, 0.95, 0xffffff);
  return { stone: [0.62, 4.42, 0.45], hand: [0.3, 4.9, 0.45], ground: [0.62, -0.5, 0.45], edge: [-0.15, 4.3, 0.6], cliff: [-1.8, 2.0, 0.8] };
}

// ── 깃털과 쇠구슬이 든 긴 유리관 두 개
export function dropTubes(p) {
  const one = (x, vac) => {
    longTube(p, x, 0, 0.32, 3.7, 0.5, { valve: true });
    steelBall(p, x - 0.2, 3.3, 0, 0.14);
    feather(p, x + 0.2, 3.32, 0, { len: 0.52, w: 0.22, rot: [0, 0, 0.25] });
    for (const s of [-1, 1]) { const f = box(p, 0.3, 0.035, 0.3, metal(0x8a9098), x + s * 0.4, 2.92, 0, 0.008); f.rotation.z = -s * 0.95; line(p, [x + s * 0.47, 3.05, 0], [x + s * 0.5, 3.05, 0], steel, 0.04); }
    if (!vac) for (let i = 0; i < 90; i++) { const a = seed(i) * 2 * PI, r = 0.43 * sqrt(seed(i + 1)), y = 0.55 + 3.2 * seed(i + 2); quiet(ball(p, x + r * cos(a), y, r * sin(a), 0.018, 0.018, 0.018, basic(0x6aa8e0, { transparent: true, opacity: 0.75 }))); }
    return [[x - 0.2, 3.3, 0], [x + 0.2, 3.32, 0]];
  };
  const a = one(-1.35, false), b = one(0.85, true);
  pump(p, 2.5, 0.15, 0.85);
  tube(p, [[1.26, 0.4, 0.2], [1.8, 0.16, 0.45], [2.15, 0.3, 0.3]], 0.055, matte(0x9a4434), { n: 60 });
  return { ballA: a[0], featherA: a[1], ballB: b[0], featherB: b[1], tubeA: [-1.35, 2.0, 0.5], tubeB: [0.85, 2.0, 0.5], pump: [2.5, 0.6, 0.15] };
}

// ── 식탁보 빼기, 못과 자석, 도는 우산
export function tableCloth(p) {
  table(p, 0, 0, 2.8, 1.7, 1.68, 0xa8723f);
  const T = 1.68, red = 0x3f7fb8;
  const g = new THREE.PlaneGeometry(3.3, 1.5, 120, 40), a = g.attributes.position, cs = [];
  for (let i = 0; i < a.count; i++) {
    const u = a.getX(i), v = a.getY(i); let x = u + 0.55, y = 0, z = -v;
    if (x > 1.4) { const d = x - 1.4; y = -0.05 * d + 0.09 * sin(d * 7 + v * 3) * d; x = 1.4 + d * 0.95; }
    y += 0.008 * sin(u * 9 + v * 4); a.setXYZ(i, x, T + 0.012 + y, z);
    const s = (floor((u + 9) * 5) % 2) + (floor((v + 9) * 5) % 2), c = C([0xf6f8fb, 0x9cc4e4, red][s]); cs.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); const q = g.toNonIndexed(); q.computeVertexNormals();
  mesh(p, q, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 }));
  const china = new THREE.MeshPhysicalMaterial({ color: 0xfbfaf5, roughness: 0.18, clearcoat: 1 });
  lathe(p, [[0, 0], [0.2, 0.005], [0.26, 0.03], [0.4, 0.075], [0.41, 0.09], [0.38, 0.095], [0.25, 0.05], [0.18, 0.035], [0, 0.035]], china, -0.55, T + 0.02, 0.25, 64);
  torus(p, 0.395, 0.008, paint(0x2f6b4a), -0.55, T + 0.11, 0.25).rotation.x = H;
  lathe(p, [[0, 0], [0.13, 0], [0.155, 0.03], [0.17, 0.28], [0.18, 0.3], [0.155, 0.3], [0.145, 0.06], [0, 0.05]], china, 0.5, T + 0.02, 0.05, 48);
  torus(p, 0.085, 0.024, china, 0.68, T + 0.19, 0.05);
  lathe(p, [[0, 0.08], [0.14, 0.09], [0.14, 0.085]], matte(0x8a5a30), 0.5, T + 0.17, 0.05, 40);
  lathe(p, [[0, 0], [0.11, 0.005], [0.02, 0.025], [0.016, 0.26], [0.1, 0.32], [0.14, 0.42], [0.13, 0.55], [0.122, 0.55], [0.13, 0.42], [0.09, 0.335], [0, 0.32]], glass(0xdff2ff, 0.35), -0.25, T + 0.02, -0.45, 48);
  cyl(p, 0.11, 0.09, 0.13, new THREE.MeshPhysicalMaterial({ color: 0x67b8ea, transparent: true, opacity: 0.65, roughness: 0.05 }), -0.25, T + 0.42, -0.45);
  hand(p, 2.42, T - 0.04, 0.35, { rot: [-H, 0, H], s: 0.62, curl: 0.85, spread: 0.2, sleeve: 0xb4512e });
  return { cloth: [1.75, T, 0.5], hand: [2.4, T, 0.35], cup: [0.25, T + 0.2, -0.2], plate: [-0.55, T + 0.1, 0.25], glass: [-0.05, T + 0.45, 0.45] };
}
export function nail(p, x, y, z, len = 0.7, rot = [0, 0, 0]) {
  const g = grp(p, x, y, z); g.rotation.set(...rot);
  cyl(g, 0.022, 0.022, len, steel, 0, len / 2, 0); cyl(g, 0.07, 0.06, 0.035, steel, 0, len, 0);
  lathe(g, [[0, -0.09], [0.006, -0.07], [0.022, 0]], steel, 0, 0, 0, 16);
  for (let i = 0; i < 4; i++) torus(g, 0.023, 0.004, metal(0x80878f), 0, len - 0.09 - i * 0.03, 0).rotation.x = H;
  return g;
}
export function nailMagnet(p) {
  box(p, 3.0, 0.16, 1.6, wood, 0, 0.08, 0, 0.03);
  const u = grp(p, -0.5, 0.45, 0); u.rotation.z = -H;
  const red = paint(0xd23b2a), sil = metal(0xd8dde2), R = 0.3;
  const arc = new THREE.TorusGeometry(R, 0.12, 28, 60, PI); const m = mesh(u, arc, red, 0, -0.12, 0); m.rotation.z = 0;
  for (const s of [-1, 1]) { cyl(u, 0.12, 0.12, 0.34, red, s * R, -0.28, 0).rotation.x = PI; cyl(u, 0.121, 0.121, 0.2, sil, s * R, -0.55, 0); }
  u.rotation.z = H; u.position.set(-0.75, 0.45, 0);
  nail(p, 0.78, 0.2, 0.0, 0.85, [0, 0, H]);
  nail(p, 0.95, 0.2, 0.45, 0.85, [0, 0.5, H]);
  nail(p, 1.2, 0.2, -0.45, 0.85, [0, -0.35, H]);
  return { magnet: [-0.75, 0.45, 0], pole: [-0.1, 0.75, 0], nail: [0.35, 0.2, 0], nails: [0.6, 0.2, 0.45] };
}
export function spinUmbrella(p) {
  const top = grp(p, 0, 2.3, 0); top.rotation.set(0.25, 0, 0.12);
  const R = 1.55, n = 8, pos = [], cs = [], ix = [], nu = 160, nv = 24;
  const yAt = (v, a) => -0.62 * v * v - 0.05 * sin(PI * v) * 0 + 0.055 * (1 - abs(cos(a * n / 2))) * v * 2.4;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const a = i / nu * 2 * PI, v = j / nv, r = R * v * (1 - 0.045 * (1 - abs(cos(a * n / 2))) * v);
    pos.push(r * cos(a), 0.55 + yAt(v, a) - 0.05 * (1 - abs(cos(a * n / 2))) * v, r * sin(a));
    const c = C(floor((a + PI / n) / (2 * PI / n)) % 2 ? 0xe8b23a : 0x2f6b4a); cs.push(c.r, c.g, c.b);
    if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 1, o + 1, o + nu + 2, o + nu + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.setIndex(ix); g.computeVertexNormals();
  mesh(top, g.toNonIndexed(), matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }));
  const tips = [];
  for (let k = 0; k < n; k++) { const a = k * 2 * PI / n; tube(top, span(0, 1, 16, v => [R * v * cos(a), 0.552 + yAt(v, a), R * v * sin(a)]), 0.014, steel, { n: 40 }); ball(top, R * cos(a), 0.552 + yAt(1, a), R * sin(a), 0.035, 0.035, 0.035, dark); tips.push([R * cos(a), 0.552 + yAt(1, a), R * sin(a)]); }
  cyl(top, 0.035, 0.035, 2.1, steel, 0, -0.42, 0); cyl(top, 0.012, 0.035, 0.18, steel, 0, 0.66, 0);
  tube(top, [[0, -1.4, 0], [0, -1.75, 0], [0.04, -1.92, 0], [0.17, -1.98, 0], [0.29, -1.9, 0], [0.3, -1.76, 0]], 0.075, wood2, { n: 60 });
  const skin = matte(0xf0c6a0, { roughness: 0.58 });
  for (let i = 0; i < 4; i++) { const yy = -1.16 - i * 0.135; tube(top, [[0.13, yy, -0.07], [0.02, yy, -0.14], [-0.13, yy, -0.04], [-0.09, yy, 0.12], [0.07, yy, 0.13]], 0.064, skin, { n: 40 }); ball(top, 0.07, yy, 0.13, 0.064, 0.064, 0.064, skin); }
  ball(top, 0.17, -1.37, -0.01, 0.15, 0.3, 0.14, skin); tube(top, [[0.17, -1.2, 0.02], [0.08, -1.08, 0.12], [-0.05, -1.1, 0.11]], 0.066, skin, { n: 20 }); ball(top, -0.05, -1.1, 0.11, 0.066, 0.066, 0.066, skin);
  tube(top, [[0.2, -1.45, -0.01], [0.42, -1.72, 0.0], [0.55, -1.9, 0.02]], 0.13, skin, { n: 20 }); tube(top, [[0.52, -1.86, 0.02], [0.95, -2.35, 0.05], [1.35, -2.75, 0.08]], 0.18, matte(0x3f5a78), { n: 30 }); ball(top, 1.35, -2.75, 0.08, 0.18, 0.18, 0.18, matte(0x3f5a78));
  top.updateMatrixWorld(true);
  const world = q => { const v = new THREE.Vector3(...q).applyMatrix4(top.matrixWorld); return [v.x, v.y, v.z]; };
  const water = new THREE.MeshPhysicalMaterial({ color: 0x57b1e8, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.85 });
  const drops = [];
  for (let k = 0; k < n; k++) { const a = k * 2 * PI / n, tx = -sin(a), tz = cos(a); for (let i = 1; i < 4; i++) { const d = 0.19 * i, c = [R * cos(a) + tx * d + cos(a) * d * 0.12, 0.552 + yAt(1, a) - 0.02 * i * i, R * sin(a) + tz * d + sin(a) * d * 0.12], q = world(c), q0 = world([c[0] - tx * 0.09, c[1] + 0.006, c[2] - tz * 0.09]); const r = 0.058 - 0.01 * i; const dp = quiet(ball(p, q[0], q[1], q[2], r, r, r, water)); dp.scale.set(r * 0.8, r * 2.1, r * 0.8); dp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(q[0] - q0[0], q[1] - q0[1], q[2] - q0[2]).normalize()); if (i === 2) drops.push(q); } }
  return { umbrella: world([0, 0.55, 0]), tip: world(tips[0]), drop: drops[0], drop2: drops[2], handle: world([0, -1.6, 0.1]) };
}
