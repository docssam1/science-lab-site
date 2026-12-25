// 3-1 3단원 「식물의 생활」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import { seed, ball, drop } from './parts-water.js';
import * as Q from './parts-s31-u03.js';
import { tex } from './parts-life.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const { tree, reeds, boulder, pebble, child, L, N } = A;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs } = Math;
const one = (build, o = {}) => ({ elev: 0.45, turn: -0.3, px: 190, view: [12, 9], look: [0, 0.6, 0], ground: 0.18, ...o, build });
const flat = (build, o = {}) => one(build, { elev: 0.06, turn: 0, view: [8, 8], look: [0, 1.3, 0], ground: 0, px: 170, ...o });
const sun = (p, x, y, z, r = 0.42) => { const m = ball(p, x, y, z, r, r, r, new THREE.MeshBasicMaterial({ color: 0xf6b52e })); m.userData.noShadow = true; N(10, i => { const a = i * PI / 5, l = line(p, [x + cos(a) * r * 1.3, y + sin(a) * r * 1.3, z], [x + cos(a) * r * 1.8, y + sin(a) * r * 1.8, z], new THREE.MeshBasicMaterial({ color: 0xf6b52e }), 0.035); l.userData.noShadow = true; }); };
const dandel = (p, x, y, z, s = 1) => { N(9, i => { const a = i * 2 * PI / 9 + x, g = grp(p, x, y + 0.04, z); g.rotation.y = a; const b = Q.blade(g, Q.OUT.tooth(1, 0.17, 5), [[[0, 0], [0, 0.9]]], { rx: H - 0.45, stalk: 0, vr: 0.012, s }); }); line(p, [x, y, z], [x + 0.03, y + 0.8 * s, z], matte(0x7aa24b), 0.025); N(26, k => ball(p, x + 0.03 + 0.1 * s * cos(k * 2.4) * sqrt(k / 26) * 1.5, y + 0.82 * s, z + 0.1 * s * sin(k * 2.4) * sqrt(k / 26) * 1.5, 0.05 * s, 0.04 * s, 0.05 * s, matte(0xf4c52c))); };
const grassTuft = (p, x, y, z, s = 1, n = 13) => N(n, i => { const a = i * 2.4, k = 0.12 + 0.3 * seed(i + x); tube(p, [[x + 0.07 * cos(a), y, z + 0.07 * sin(a)], [x + k * 0.6 * cos(a) * s, y + (0.55 + 0.3 * seed(i)) * s, z + k * 0.6 * sin(a) * s], [x + k * 1.6 * cos(a) * s, y + (0.55 + 0.4 * seed(i + 3)) * s, z + k * 1.6 * sin(a) * s]], 0.018, matte(i % 2 ? 0x6fa33f : 0x86b552), { n: 12 }); });
const fallen = (p, x, y, z, s, kind, turn) => { const g = grp(p, x, y, z); g.rotation.y = turn; const col = [0xc9872f, 0xd8a53a, 0xa8602c, 0x7f9a3c, 0xbd4f2c][kind % 5]; const o = kind % 3 === 1 ? Q.OUT.palm(1.1, 5) : kind % 3 === 2 ? Q.OUT.fan(1.7) : Q.OUT.tooth(2, 0.62, 10); const v = kind % 3 === 1 ? Q.VEINS.palm(1.1, 5) : kind % 3 === 2 ? Q.VEINS.fan(1.7) : Q.VEINS.net(2, 0.62); Q.blade(g, o, v, { rx: -H + 0.06, color: col, vein: 0xf0d690, s, stalk: 0.5, vr: 0.016 }); };

// ── 잎 낱장
const leafParts = p => { const b = Q.blade(p, Q.OUT.tooth(3.2, 1.05, 14), Q.VEINS.net(3.2, 1.05), { stalk: 1.15 }); return { blade: b.at(-0.55, 1.85), vein: b.at(0, 2.05), side: b.at(0.42, 1.2), stalk: [0.01, -0.65, 0], edge: b.at(0.82, 1.35), tip: b.at(0, 3.2) }; };
const vNet = p => { Q.blade(p, Q.OUT.oval(3.2, 1.05), Q.VEINS.netFine(3.2, 1.05), {}); };
const vPara = p => { Q.blade(p, Q.OUT.long(4.2, 0.55), Q.VEINS.para(4.2, 0.55), { stalk: 0.2, y: -0.4, vr: 0.018 }); };
const eSmooth = p => { Q.blade(p, Q.OUT.oval(3.2, 1.05), Q.VEINS.net(3.2, 1.05), {}); };
const eTooth = p => { Q.blade(p, Q.OUT.tooth(3.2, 1.05, 12), Q.VEINS.net(3.2, 1.05), {}); };
const sPalm = p => { Q.blade(p, Q.OUT.palm(1.9, 7), Q.VEINS.palm(1.9, 7), { vr: 0.016 }); };
const sLong = p => { Q.blade(p, Q.OUT.long(4.2, 0.4), Q.VEINS.para(4.2, 0.4), { stalk: 0.25, y: -0.5, color: 0x6aa23c }); };
const sComp = p => { Q.compound(p, 0, -0.3, 0, 0.95); };

// ── 풀과 벌레를 그린 그림, 붓과 벼루
const painting = (c, w, h) => {
  const ink = '#4a4034', E = (x, y, a, b, r, fill, s = ink) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, 2 * PI); c.fillStyle = fill; c.fill(); c.strokeStyle = s; c.lineWidth = 3; c.stroke(); };
  const S = (pts, col, wd) => { c.beginPath(); c.moveTo(...pts[0]); c.quadraticCurveTo(...pts[1], ...pts[2]); c.strokeStyle = col; c.lineWidth = wd; c.lineCap = 'round'; c.stroke(); };
  c.fillStyle = '#f3e6c6'; c.fillRect(0, 0, w, h);
  S([[40, 640], [500, 600], [960, 645]], '#a58b5a', 8);
  for (let i = 0; i < 30; i++) { const x = 60 + i * 30; S([[x, 650], [x + 4, 620], [x + (i % 2 ? 22 : -18), 596 + (i % 3) * 8]], '#6d8a45', 5); }
  // 가지
  S([[220, 630], [200, 420], [250, 180]], '#5d7a39', 14); S([[225, 420], [300, 360], [340, 390]], '#5d7a39', 8); S([[214, 500], [150, 450], [120, 470]], '#5d7a39', 8); S([[232, 290], [300, 230], [350, 250]], '#5d7a39', 8);
  const leaf = (x, y, r, a) => { E(x, y, r, r * 0.58, a, '#7b9c52'); S([[x - r * 0.8 * cos(a), y - r * 0.8 * sin(a)], [x, y], [x + r * 0.8 * cos(a), y + r * 0.8 * sin(a)]], '#c6d59c', 3); };
  leaf(150, 270, 78, 0.5); leaf(305, 175, 72, -0.55); leaf(120, 390, 62, 0.25); leaf(372, 262, 56, 0.2);
  const egg = (x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); E(0, 62, 38, 72, 0, '#6b4788'); E(-12, 45, 7, 26, 0, '#9a78b4', '#9a78b4'); c.beginPath(); c.moveTo(-32, 8); c.lineTo(-20, 34); c.lineTo(0, 10); c.lineTo(20, 34); c.lineTo(32, 8); c.quadraticCurveTo(0, -22, -32, 8); c.fillStyle = '#5d7a39'; c.fill(); c.stroke(); c.restore(); };
  egg(345, 385, -0.18); egg(122, 470, 0.14); egg(352, 248, -0.35);
  // 수박 덩굴
  S([[980, 420], [720, 470], [470, 600]], '#5d7a39', 11); S([[760, 476], [700, 380], [640, 390]], '#5d7a39', 7); S([[870, 448], [880, 360], [940, 340]], '#5d7a39', 7); S([[640, 505], [560, 460], [590, 430]], '#7d9a55', 4); S([[590, 430], [620, 415], [600, 455]], '#7d9a55', 3);
  const cut = (x, y, r) => { c.save(); c.translate(x, y); c.beginPath(); for (let i = 0; i < 7; i++) { const a = -PI / 2 + i * 2 * PI / 7; c.lineTo(cos(a - 0.2) * r * 0.9, sin(a - 0.2) * r * 0.9); c.quadraticCurveTo(cos(a) * r * 1.25, sin(a) * r * 1.25, cos(a + 0.2) * r * 0.9, sin(a + 0.2) * r * 0.9); c.lineTo(cos(a + PI / 7) * r * 0.32, sin(a + PI / 7) * r * 0.32); } c.closePath(); c.fillStyle = '#6f9148'; c.fill(); c.strokeStyle = ink; c.lineWidth = 3; c.stroke(); for (let i = 0; i < 7; i++) { const a = -PI / 2 + i * 2 * PI / 7; S([[0, 0], [cos(a) * r * 0.4, sin(a) * r * 0.4], [cos(a) * r * 0.85, sin(a) * r * 0.85]], '#c6d59c', 3); } c.restore(); };
  cut(645, 372, 68); cut(915, 318, 60);
  E(770, 560, 128, 92, 0, '#5f8a45'); for (let i = -3; i <= 3; i++) S([[770 + i * 24, 474 + abs(i) * 8], [770 + i * 46, 560], [770 + i * 24, 646 - abs(i) * 8]], '#2f5a30', 10);
  // 나비
  const fly = (x, y, s, col) => { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.2); E(-46, -26, 50, 36, 0.55, col); E(46, -26, 50, 36, -0.55, col); E(-30, 26, 32, 26, -0.4, '#f2d27a'); E(30, 26, 32, 26, 0.4, '#f2d27a'); E(-52, -30, 10, 10, 0, '#fff3d6'); E(52, -30, 10, 10, 0, '#fff3d6'); E(0, 0, 8, 46, 0, ink); S([[-3, -44], [-14, -74], [-34, -82]], ink, 3); S([[3, -44], [14, -74], [34, -82]], ink, 3); c.restore(); };
  fly(540, 160, 1.15, '#e08a3c'); fly(800, 130, 0.75, '#c85a4a');
  // 메뚜기
  c.save(); c.translate(480, 560); E(0, 0, 70, 24, -0.12, '#8aa83e'); E(72, -16, 27, 24, 0, '#8aa83e'); E(80, -24, 6, 6, 0, ink); S([[86, -34], [120, -90], [170, -92]], ink, 3); S([[76, -36], [90, -100], [130, -118]], ink, 3); S([[-10, 4], [-60, -62], [-78, -44]], '#6d8a2e', 13); S([[-78, -44], [-90, 10], [-104, 44]], '#6d8a2e', 6); for (const x of [8, 38, 62]) S([[x, 12], [x + 14, 36], [x + 30, 46]], '#6d8a2e', 6); S([[-62, -6], [0, -22], [40, -18]], '#c6d59c', 4); c.restore();
};
const chochung = p => {
  box(p, 9.6, 0.3, 6.2, matte(0x8b6440), 0, -0.15, 0, 0.1);
  box(p, 6.6, 0.05, 4.9, matte(0xe4d3ab), -1.1, 0.03, 0, 0.01);
  const art = mesh(p, new THREE.PlaneGeometry(6.2, 4.34), new THREE.MeshStandardMaterial({ map: tex(1000, 700, painting), roughness: 0.92 }), -1.1, 0.07, 0); art.rotation.x = -H;
  // 벼루와 먹, 붓
  box(p, 1.75, 0.3, 2.3, matte(0x2e2c30), 3.45, 0.15, -1.25, 0.08); box(p, 1.35, 0.04, 1.1, matte(0x45424a), 3.45, 0.31, -0.85, 0.02); box(p, 1.35, 0.05, 0.72, new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.15 }), 3.45, 0.31, -1.85, 0.02);
  box(p, 0.4, 0.24, 0.95, matte(0x1c1a1e), 2.25, 0.12, -2.3, 0.04);
  const b = grp(p, 3.4, 0.16, 1.2); b.rotation.y = -0.45;
  line(b, [0, 0, -1.3], [0, 0, 1.0], matte(0xb98a4e), 0.11); line(b, [0, 0, 1.0], [0, 0, 1.28], matte(0x4a3524), 0.14);
  const hair = mesh(b, new THREE.ConeGeometry(0.15, 0.7, 24), matte(0x2b2522), 0, 0, 1.62); hair.rotation.x = H;
  return {};
};

// ── 떨어진 잎 채집
const collect = p => {
  box(p, 8.4, 0.24, 4.6, matte(0x8fb55c), 0, -0.12, 0, 0.12);
  tree(p, -3.2, 0, -1.4, 2.1, 0); tree(p, 3.5, 0, -1.6, 1.7, 0);
  N(44, i => fallen(p, -3.7 + seed(i + 1) * 7.4, 0.04 + 0.002 * i, -1.4 + seed(i + 30) * 3.4, 0.2 + 0.07 * seed(i), i, seed(i + 9) * 6));
  child(p, -1.25, -0.1, { turn: 0.5, shirt: 0xc9612f, hip: [0, 0.55, -0.15], chest: [0, 1.15, 0.05], head: [0, 1.68, 0.2], hands: [[-0.35, 0.55, 0.55], [0.3, 0.9, 0.6]], knees: [[-0.3, 0.55, 0.4], [0.28, 0.15, 0.25]], feet: [[-0.3, 0.08, 0.35], [0.3, 0.08, -0.35]] });
  child(p, 1.4, -0.15, { turn: -0.55, shirt: 0x2f7d77, hair: 0x241c1a, hands: [[-0.4, 1.25, 0.55], [0.45, 1.0, 0.45]] });
  const lg = grp(p, 1.05, 1.34, 0.62); torus(lg, 0.3, 0.045, paint(0x2a3646), 0, 0, 0); mesh(lg, new THREE.CircleGeometry(0.29, 40), glass(0xcfeaf5, 0.3), 0, 0, 0); line(lg, [-0.18, -0.24, 0], [-0.42, -0.55, -0.1], paint(0x2a3646), 0.05);
  const bk = grp(p, 0.15, 0, 1.15); cyl(bk, 0.55, 0.42, 0.42, matte(0xb98a50), 0, 0.21, 0); torus(bk, 0.55, 0.045, matte(0x96682f), 0, 0.43, 0).rotation.x = H; N(5, i => fallen(bk, -0.25 + i * 0.12, 0.45 + 0.02 * i, 0.1 * sin(i * 3), 0.24, i + 1, i * 1.4));
  return { basket: [0.15, 0.5, 1.2], leaf: [-2.7, 0.1, 1.2], glass: [1.05, 1.34, 0.65] };
};
// ── 들과 산: 풀과 나무
const field = p => {
  const land = [[-4.8, -0.9], [-4.8, 0.3], [-2.5, 0.25], [0, 0.3], [2.4, 0.45], [4.8, 0.35], [4.8, -0.9]];
  Q.slab(p, land, 3, matte(0xa9723f)); Q.slab(p, [...land.slice(1, -1), [4.8, 0.2], [2.4, 0.3], [0, 0.15], [-2.5, 0.1], [-4.8, 0.15]], 3.02, matte(0x7fa94f));
  const tg = grp(p, 2.6, 0.35, -0.3); tube(tg, [[0, 0, 0], [0.04, 1.2, 0], [0, 2.3, 0]], 0.3, matte(0x8a5f3a)); for (const [s, y] of [[-1, 1.5], [1, 1.85]]) tube(tg, [[0, y, 0], [s * 0.6, y + 0.45, 0.05], [s * 0.95, y + 0.95, 0]], 0.11, matte(0x8a5f3a));
  [[0, 3.3, 0, 1.15], [-1, 2.9, 0.1, 0.75], [1, 3.1, -0.1, 0.8], [0.3, 4.0, 0, 0.8], [-0.55, 3.75, 0.2, 0.7]].forEach(([x, y, z, r], i) => { ball(tg, x, y, z, r, r * 0.85, r * 0.8, matte([0x4f8a3c, 0x5f9c43, 0x457c36][i % 3])); N(60, k => { const a = k * 2.4, u = 1 - 2 * (k + 0.5) / 60, q = sqrt(1 - u * u); const l = ball(tg, x + r * q * cos(a) * 1.02, y + r * u * 0.87, z + r * 0.82 * q * sin(a), 0.13, 0.05, 0.09, matte([0x6fae48, 0x549238, 0x7dba52][k % 3])); l.rotation.set(seed(k) * 2, a, seed(k + 2)); }); });
  grassTuft(p, -3.9, 0.3, 0.6, 1.2); grassTuft(p, -2.9, 0.28, -0.4, 1.5); grassTuft(p, -0.4, 0.3, 0.9, 1.1); grassTuft(p, 0.9, 0.35, -0.6, 1.3); grassTuft(p, 4.1, 0.38, 0.8, 1.0);
  dandel(p, -2.2, 0.27, 0.7, 1.05); dandel(p, -0.9, 0.3, -0.1, 1.2); dandel(p, 0.8, 0.33, 1.0, 0.9);
  sun(p, -3.9, 3.7, -0.8);
  return { herb: [-0.9, 1.3, -0.1], grass: [-2.9, 1.2, -0.4], trunk: [2.63, 1.25, 0.05], crown: [2.6, 3.9, 0.7], soil: [-1, -0.4, 1.55] };
};
// ── 강과 연못 단면
const pondScene = (p, soil = true) => {
  const prof = [[-5.2, -1.3], [-5.2, 2.0], [-4.3, 2.0], [-3.6, 1.55], [-2.3, 0.75], [-0.9, 0.15], [0.8, -0.25], [3.4, -0.35], [4.6, 0.1], [5.2, 0.9], [5.2, -1.3]];
  Q.slab(p, prof, 2.6, matte(0x9a6a42)); Q.slab(p, [...prof.slice(1, -1), [5.2, 0.68], [4.6, -0.12], [3.4, -0.57], [0.8, -0.47], [-0.9, -0.07], [-2.3, 0.53], [-3.6, 1.33], [-4.3, 1.78], [-5.2, 1.78]], 2.62, matte(0xc3a06c));
  box(p, 0.95, 0.12, 2.62, matte(0x7fa94f), -4.75, 2.04, 0, 0.03);
  Q.water(p, [[-4.1, 1.85], [-3.6, 1.55], [-2.3, 0.75], [-0.9, 0.15], [0.8, -0.25], [3.4, -0.35], [4.6, 0.1], [5.05, 0.65], [5.05, 1.85]], 2.64);
  box(p, 9.15, 0.035, 0.035, paint(0xd4f0fa), 0.48, 1.86, 1.33, 0.01);
  // ① 잎이 물 위로: 부들·갈대 꼴
  [[-3.3, 1.35, 0.5], [-2.8, 1.02, -0.4], [-2.4, 0.78, 0.8]].forEach(([x, y, z], k) => { N(7, i => { const d = (i - 3) * 0.12; tube(p, [[x + d * 0.3, y - 0.05, z], [x + d * 0.6, y + 1.5, z + 0.05 * sin(i)], [x + d * 1.5, y + 2.4 + 0.45 * seed(i + k), z]], 0.035, matte(i % 2 ? 0x5f8f3f : 0x77a84c), { n: 16 }); }); if (k !== 1) { line(p, [x, y, z + 0.06], [x, y + 2.9, z + 0.06], matte(0x86a65a), 0.028); const c = mesh(p, new THREE.CapsuleGeometry(0.11, 0.5, 8, 16), matte(0x7a4a28), x, y + 2.5, z + 0.06); line(p, [x, y + 2.85, z + 0.06], [x, y + 3.15, z + 0.06], matte(0xb9a870), 0.02); } N(8, i => line(p, [x, y, z], [x + (seed(i + k) - 0.5) * 0.55, y - 0.3 - 0.15 * seed(i), z + (seed(i + 5) - 0.5) * 0.4], matte(0x7a5a38), 0.012)); });
  // ② 잎이 물 위에 뜸: 수련
  const pad = (x, z, r, a) => { const m = mesh(p, new THREE.CylinderGeometry(r, r, 0.045, 48, 1, false, a, 2 * PI - 0.42), matte(0x3f8a3a, { roughness: 0.4 }), x, 1.89, z); return m; };
  [[-1.3, 0.55, 0.5, 0.6], [-0.3, -0.35, 0.42, 2.4], [-0.55, 0.85, 0.38, 4.1], [0.15, 0.4, 0.44, 1.2]].forEach(([x, z, r, a], i) => { pad(x, z, r, a); tube(p, [[x, 1.87, z], [x + 0.14, 0.95, z], [-0.55 + i * 0.05, 0.1, 0.3]], 0.032, matte(0x7a8f4a)); });
  N(12, i => { const a = i * PI / 6; const q = ball(p, -0.85 + 0.11 * cos(a), 2.03, 0.2 + 0.11 * sin(a), 0.05, 0.13, 0.035, matte(0xfbf7ef)); q.rotation.set(sin(a) * 0.7, 0, -cos(a) * 0.7); }); ball(p, -0.85, 2.02, 0.2, 0.07, 0.06, 0.07, matte(0xf2c43a));
  // ③ 물속에 잠김: 검정말
  [[0.95, 0.5, 1.45], [1.35, -0.3, 1.2], [1.75, 0.7, 1.3], [2.1, 0.1, 0.95]].forEach(([x, z, h], k) => { const y0 = -0.3, pts = [[x, y0, z], [x + 0.14 * sin(k), y0 + h * 0.55, z], [x - 0.1 * sin(k * 2), y0 + h, z]]; tube(p, pts, 0.028, matte(0x4d7c32), { n: 18 }); N(Math.floor(h / 0.14), i => { const t = (i + 0.5) * 0.14 / h, cx = x + 0.14 * sin(k) * sin(PI * t), cy = y0 + h * t; N(5, j => { const a = j * 2 * PI / 5 + i; line(p, [cx, cy, z], [cx + 0.2 * cos(a), cy + 0.06, z + 0.2 * sin(a)], matte(0x5f9438), 0.016); }); }); });
  // ④ 물 위에 떠서: 부레옥잠·개구리밥
  Q.hyacinth(p, 3.35, 1.87, 0.25, 0.78);
  N(70, i => { const x = 4.05 + seed(i + 3) * 0.9, z = -0.9 + seed(i + 11) * 2.0; const m = ball(p, x, 1.885, z, 0.085, 0.015, 0.07, matte(i % 3 ? 0x7fb846 : 0x97c855)); m.rotation.y = i; line(p, [x, 1.87, z], [x, 1.72 - 0.08 * seed(i), z], matte(0x8a7a55), 0.006); });
  N(26, i => pebble(p, -1.6 + seed(i) * 6, -0.3 + 0.01, 1.2 - seed(i + 4) * 0.2, 0.05 + 0.05 * seed(i + 9), [0xc9bda5, 0x9a948b, 0xb5a48a][i % 3]));
  return { emergent: [-3.3, 3.9, 0.55], floatleaf: [-1.3, 1.95, 0.55], submerged: [1.75, 0.85, 0.7], floating: [3.35, 2.65, 0.25], weed: [4.5, 1.9, 0.6], surface: [2.4, 1.86, 1.33], mud: [0.4, -0.75, 1.32] };
};
// ── 부레옥잠 한 포기(수조)
const hyTank = p => {
  const g = grp(p, 0, 0, 0);
  box(g, 4.2, 0.12, 2.8, matte(0x8a9096), 0, 0.02, 0, 0.04);
  const w = box(g, 3.9, 2.0, 2.5, glass(0x8fd0ec, 0.2), 0, 1.08, 0, 0.04); w.userData.noShadow = true; box(g, 3.9, 0.03, 0.03, paint(0xd4f0fa), 0, 2.09, 1.25, 0.01);
  const t = box(g, 4.05, 2.7, 2.65, glass(0xe6f3f8, 0.08), 0, 1.45, 0, 0.06); t.userData.noShadow = true; for (const x of [-2.02, 2.02]) line(g, [x, 0.1, 1.32], [x, 2.8, 1.32], paint(0xbcd3dc), 0.02); line(g, [-2.02, 2.8, 1.32], [2.02, 2.8, 1.32], paint(0xbcd3dc), 0.02);
  Q.hyacinth(g, 0, 2.08, 0, 1.6);
  return { leaf: [0.0, 3.85, 0.9], petiole: [0.62, 2.55, 0.75], root: [0.25, 1.0, 0.35], water: [-1.6, 2.09, 1.25] };
};
const petCut = p => {
  box(p, 8, 0.2, 4.4, matte(0xd9a765), 0, -0.1, 0, 0.08);
  const whole = grp(p, -2.2, 0.55, 0.2); whole.rotation.y = 0.25; ball(whole, 0, 0, 0, 1.05, 0.55, 0.55, paint(0x86b84a)); tube(whole, [[0.9, 0, 0], [1.6, 0.0, 0], [2.0, 0.12, 0]], 0.2, paint(0x86b84a)); tube(whole, [[-0.95, 0, 0], [-1.55, -0.1, 0], [-1.9, -0.25, 0]], 0.22, paint(0x7aa844));
  line(p, [-2.25, 1.35, 0.9], [-2.05, -0.02, 0.45], matte(0xffffff, { transparent: true, opacity: 0.0 }), 0.001);
  const face = grp(p, 2.0, 1.5, 0.3); face.rotation.x = -0.12; const rim = cyl(face, 1.45, 1.45, 0.4, paint(0x86b84a), 0, 0, -0.23); rim.rotation.x = H; Q.petioleFace(face, 0, 0, 0, 1.42);
  return { hole: [2.0 + 0.72 * 1.42 * 0.62, 1.5 + 0.72 * 1.42 * 0.7, 0.33], skin: [3.38, 1.4, 0.32], whole: [-2.2, 1.1, 0.4] };
};
const petFace = p => { Q.petioleFace(p, 0, 1.5, 0, 1.6); return { hole: [0.0, 1.5 + 0.57, 0.05], wall: [0.85, 1.5 - 0.3, 0.05], skin: [1.6, 1.5, 0.1] }; };
const squeeze = p => {
  box(p, 5, 0.14, 3, matte(0x8a9096), 0, 0, 0, 0.04);
  const w = box(p, 4.6, 2.3, 2.6, glass(0x8fd0ec, 0.2), 0, 1.22, 0, 0.04); w.userData.noShadow = true; box(p, 4.6, 0.035, 0.035, paint(0xd4f0fa), 0, 2.37, 1.31, 0.01);
  const pet = grp(p, 0, 1.15, 0.3); ball(pet, 0, 0, 0, 0.85, 0.42, 0.42, paint(0x86b84a)); tube(pet, [[0.75, 0, 0], [1.25, 0.04, 0], [1.6, 0.16, 0]], 0.16, paint(0x86b84a));
  const skin = matte(0xf3cda6);
  tube(p, [[-1.2, 3.4, -0.4], [-0.7, 2.3, -0.05], [-0.35, 1.72, 0.2]], 0.24, skin); tube(p, [[-0.4, 1.75, 0.2], [0.05, 1.68, 0.55], [0.15, 1.42, 0.66]], 0.13, skin); tube(p, [[-0.5, 1.65, 0.1], [-0.65, 1.0, 0.35], [-0.25, 0.73, 0.5], [0.08, 0.76, 0.55]], 0.14, skin); cyl(p, 0.33, 0.33, 0.55, matte(0x2f6b4a), -1.12, 3.2, -0.38).rotation.z = 0.45;
  const bub = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.08, transparent: true, opacity: 0.82, clearcoat: 1 });
  N(38, i => { const f = seed(i + 2), x = -0.85 - 0.45 * f * seed(i + 4) + (i % 3 === 0 ? 1.0 + 0.7 * seed(i) : 0), y = 1.1 + f * 1.22, z = 0.5 + 0.4 * seed(i + 8); const r = 0.04 + 0.075 * seed(i + 13); const m = ball(p, x, y, z, r, r, r, bub); m.userData.noShadow = true; });
  return { bubble: [-0.95, 1.9, 0.6], petiole: [0.5, 1.0, 0.7], hand: [-1.0, 2.9, -0.1] };
};
// ── 사막
const desert = p => {
  const prof = [[-4.8, -1.6], [-4.8, 0.25], [-3.2, 0.55], [-1.6, 0.25], [0.6, 0.2], [2.4, 0.3], [3.6, 0.7], [4.8, 0.45], [4.8, -1.6]];
  Q.slab(p, prof, 2.6, matte(0xd9b276)); Q.slab(p, [[-4.8, -1.6], [-4.8, -0.85], [-1.6, -0.7], [2.4, -0.95], [4.8, -0.75], [4.8, -1.6]], 2.62, matte(0xc4975c)); Q.slab(p, [...prof.slice(1, -1), [4.8, 0.3], [3.6, 0.55], [2.4, 0.15], [0.6, 0.05], [-1.6, 0.1], [-3.2, 0.4], [-4.8, 0.1]], 2.64, matte(0xecd29c));
  Q.cactus(p, 0.3, 0.15, 0, 3.1, 0.46); Q.cactus(p, -2.9, 0.4, -0.5, 1.4, 0.26, { arms: false }); Q.cactus(p, 3.3, 0.55, -0.3, 1.0, 0.34, { arms: false, color: 0x63994f });
  const rm = matte(0xf0e2c4); [[[0.3, 0.1], [-0.8, -0.12], [-2.2, -0.2], [-3.4, -0.32]], [[0.3, 0.1], [1.3, -0.15], [2.6, -0.22], [3.8, -0.38]], [[0.3, 0.1], [-0.1, -0.35], [-0.9, -0.5], [-1.7, -0.55]], [[0.3, 0.1], [0.8, -0.4], [1.5, -0.55], [2.1, -0.65]], [[0.3, 0.1], [0.28, -0.4], [0.4, -0.75]]].forEach(r => { tube(p, r.map(([a, b]) => [a, b, 1.34]), 0.04, rm); r.slice(1).forEach(([a, b], i) => line(p, [a, b, 1.34], [a + (i % 2 ? 0.3 : -0.25), b - 0.17, 1.34], rm, 0.014)); });
  boulder(p, -1.6, 0.35, 0.9, 0.22, 0xb08a5c); boulder(p, 1.9, 0.33, 0.8, 0.16, 0xa47e52); boulder(p, -4.2, 0.45, 0.3, 0.3, 0xb08a5c);
  sun(p, -3.6, 3.8, -0.8, 0.55);
  return { stem: [0.3, 1.5, 0.48], spine: [0.0, 2.55, 0.45], root: [-2.2, -0.2, 1.36], arm: [-0.75, 2.4, 0.2], sand: [3.9, 0.3, 1.34], sun: [-3.6, 3.8, -0.8] };
};
const cactusCut = p => {
  box(p, 7, 0.2, 3.8, matte(0xd9a765), 0, -0.1, 0, 0.08);
  Q.cactus(p, -1.7, 0, -0.1, 2.3, 0.55, { arms: false });
  const low = grp(p, 1.5, 0, 0.1); const side = cyl(low, 1.05, 1.05, 0.9, matte(0x4f8f52), 0, 0.45, 0, 64); 
  const top = mesh(low, new THREE.CircleGeometry(1.05, 64), matte(0xcfe2a8), 0, 0.905, 0); top.rotation.x = -H; const mid = mesh(low, new THREE.CircleGeometry(0.42, 40), matte(0xe8efc9), 0, 0.915, 0); mid.rotation.x = -H; torus(low, 0.44, 0.03, matte(0x9ab86a), 0, 0.92, 0).rotation.x = H; torus(low, 1.03, 0.05, matte(0x3f7a44), 0, 0.91, 0).rotation.x = H;
  N(60, i => { const a = i * 2.4, k = 0.5 + 0.48 * seed(i + 1); drop(low, cos(a) * k, 0.94, sin(a) * k, 0.035 + 0.025 * seed(i), { flat: 0.6 }); });
  N(12, i => { const a = i * PI / 6; for (const y of [0.25, 0.65]) for (const d of [-0.1, 0.1]) line(low, [1.05 * cos(a), y, 1.05 * sin(a)], [1.28 * cos(a + d), y + 0.04, 1.28 * sin(a + d)], matte(0xf1e6c4), 0.01); });
  return { inside: [2.25, 0.92, 0.25], skin: [2.5, 0.45, 0.55], spine: [-1.15, 1.5, 0.45] };
};
// ── 바닷가
const coast = p => {
  const prof = [[-4.8, -1.2], [-4.8, 1.0], [-3.4, 1.15], [-1.8, 0.75], [0, 0.45], [1.6, 0.15], [3.2, -0.3], [4.8, -0.45], [4.8, -1.2]];
  Q.slab(p, prof, 2.8, matte(0xc79c62)); Q.slab(p, [...prof.slice(1, -1), [4.8, -0.65], [3.2, -0.5], [1.6, -0.05], [0, 0.25], [-1.8, 0.55], [-3.4, 0.93], [-4.8, 0.78]], 2.82, matte(0xeedcaa));
  Q.water(p, [[0.75, 0.33], [1.6, 0.15], [3.2, -0.3], [4.8, -0.45], [4.8, 0.45], [0.75, 0.45]], 2.84, 0, 0x3fa9d8, 0.7);
  N(5, i => tube(p, [[1.1 + i * 0.75, 0.48, 1.3], [1.35 + i * 0.75, 0.56, 1.3], [1.6 + i * 0.75, 0.48, 1.3]], 0.035, paint(0xf4fbff)));
  const low = (x, y, z, n, s) => N(n, i => { const a = i * 2.4, k = sqrt(seed(i + x)) * s; const g = grp(p, x + cos(a) * k, y + 0.07, z + sin(a) * k * 0.6); g.rotation.y = a; ball(g, 0, 0, 0, 0.17, 0.035, 0.14, matte(i % 2 ? 0x4f8a43 : 0x66a052, { roughness: 0.35 })); });
  for (const [x, y, z] of [[-1.5, 0.66, 0.6], [-0.5, 0.52, -0.3]]) { tube(p, [[x - 0.8, y + 0.2, z], [x, y + 0.03, z + 0.2], [x + 0.8, y - 0.14, z]], 0.028, matte(0x8a9a52)); low(x, y, z, 24, 0.7); N(3, i => { const fx = x - 0.4 + i * 0.4, fy = y + 0.25, fz = z + 0.15 * (i % 2) + 0.1; const c = lathe(p, [[0.02, 0], [0.05, 0.08], [0.19, 0.17], [0.2, 0.18]], matte(0xe8a5c8, { side: THREE.DoubleSide }), fx, fy - 0.05, fz, 5); c.rotation.x = 0.55; ball(p, fx, fy + 0.05, fz + 0.04, 0.035, 0.035, 0.035, matte(0xfff6d8)); }); }
  for (let k = 0; k < 9; k++) { const x = 0.0 + 0.11 * k + 0.1 * seed(k), z = 0.3 + 0.8 * seed(k + 4), y = 0.45 - 0.14 * (x / 1.6); tube(p, [[x, y - 0.05, z], [x + 0.03, y + 0.25, z], [x, y + 0.5 + 0.15 * seed(k), z]], 0.042, matte(k % 3 === 0 ? 0xb4553a : 0x86a83f), { n: 8 }); for (const s of [-1, 1]) tube(p, [[x + 0.02, y + 0.18, z], [x + 0.14 * s, y + 0.27, z], [x + 0.15 * s, y + 0.42, z]], 0.03, matte(0x86a83f), { n: 8 }); }
  const bush = grp(p, -3.4, 1.1, -0.1); N(150, i => { const a = i * 2.4, u = seed(i + 1), q = sqrt(1 - u * u * 0.8); const l = ball(bush, cos(a) * q * 0.95, u * 0.95 + 0.05, sin(a) * q * 0.7, 0.14, 0.04, 0.09, matte([0x3f7a3a, 0x54914a, 0x367036][i % 3])); l.rotation.set(seed(i) * 1.5 - 0.7, a, seed(i + 7) - 0.5); }); N(6, i => { const x = -0.6 + i * 0.25, y = 0.55 + 0.4 * sin(i * 2.1) * 0.6 + 0.15, z = 0.65; N(5, j => { const a = j * 2 * PI / 5; ball(bush, x + 0.09 * cos(a), y + 0.09 * sin(a), z, 0.085, 0.085, 0.025, matte(0xd9588f)); }); ball(bush, x, y, z + 0.035, 0.04, 0.04, 0.03, matte(0xf4c52c)); });
  sun(p, 3.6, 3.0, -0.8);
  return { rose: [-3.4, 1.95, 0.45], morning: [-1.5, 1.0, 0.75], salt: [0.45, 0.9, 0.9], sea: [3.3, 0.45, 1.4], sand: [-2.4, 0.3, 1.42] };
};
// ── 높은 산
const alpine = p => {
  const prof = [[-4.8, -1.2], [-4.8, -0.2], [-3.4, 0.5], [-2.2, 1.55], [-1.0, 2.0], [-0.1, 3.0], [0.9, 2.45], [1.7, 2.7], [2.8, 1.3], [3.8, 0.75], [4.8, 0.1], [4.8, -1.2]];
  Q.slab(p, prof, 2.2, matte(0x8d877c)); Q.slab(p, [[-4.8, -1.2], [-4.8, -0.2], [-3.4, 0.5], [-2.5, 1.2], [-1.2, 0.3], [0.8, 0.9], [2.2, 0.2], [3.8, 0.75], [4.8, 0.1], [4.8, -1.2]], 2.22, matte(0x6f8f4c));
  const fir = (x, y, z, s) => { line(p, [x, y, z], [x, y + 0.4 * s, z], matte(0x6e4a2c), 0.07 * s); N(4, i => { const c = mesh(p, new THREE.ConeGeometry((0.5 - i * 0.09) * s, 0.45 * s, 12), matte(i % 2 ? 0x2f6b46 : 0x376f4a), x, y + (0.4 + i * 0.25) * s, z); }); };
  [[-3.6, 0.3, 1.1, 0.95], [-3.0, 0.55, 1.15, 0.7], [3.5, 0.78, 1.0, 0.8], [4.1, 0.45, 0.9, 1.0], [2.9, 1.0, 1.15, 0.55]].forEach(a => fir(...a));
  const cush = (x, y, z, r, fl) => { ball(p, x, y, z, r, r * 0.5, r * 0.8, matte(0x5c8a43)); N(40, i => { const a = i * 2.4, q = sqrt(seed(i + x)); ball(p, x + cos(a) * q * r * 0.9, y + r * 0.48 * sqrt(1 - q * q * 0.8), z + sin(a) * q * r * 0.72, 0.05, 0.05, 0.05, matte(i % 4 === 0 ? fl : 0x76a651)); }); };
  cush(-2.1, 1.55, 1.1, 0.42, 0xf4f1ea); cush(-1.0, 1.98, 1.1, 0.36, 0xd9588f); cush(1.65, 2.62, 1.0, 0.32, 0xf4c52c); cush(-0.1, 2.9, 0.9, 0.28, 0xf4f1ea); cush(0.95, 2.4, 1.15, 0.36, 0x9a7ac8);
  for (const [x, y, z, s] of [[-1.55, 1.8, 0.2, 0.28], [0.35, 2.7, -0.3, 0.3], [2.3, 1.9, 0.6, 0.3], [-2.9, 1.0, 0.3, 0.35], [1.1, 1.6, 1.1, 0.25], [0, 1.9, 1.1, 0.3]]) boulder(p, x, y, z, s, 0x9b958a);
  const wm = new THREE.MeshStandardMaterial({ color: 0xeaf2f6, roughness: 0.6 });
  for (const [x, y] of [[-3.5, 3.2], [-3.9, 2.55], [-2.8, 3.85]]) { tube(p, [[x, y, 0.3], [x + 0.5, y + 0.14, 0.3], [x + 1.05, y, 0.3], [x + 1.45, y + 0.1, 0.3]], 0.05, wm).userData.noShadow = true; }
  return { plant: [-1.0, 2.1, 1.35], tree: [-3.6, 1.3, 1.1], rock: [2.3, 2.1, 0.8], wind: [-2.2, 3.9, 0.3], peak: [-0.1, 3.15, 1.0] };
};
// ── 연잎 겉면 확대
const lotusZoom = p => {
  const surf = matte(0x5f9c43, { roughness: 0.6 });
  box(p, 7, 0.5, 3.4, matte(0x4c8436), 0, -0.25, 0, 0.1);
  const bump = matte(0x7cb655, { roughness: 0.7 });
  for (let i = 0; i < 27; i++) for (let k = 0; k < 13; k++) { const x = -3.25 + i * 0.25 + (k % 2) * 0.12, z = -1.55 + k * 0.25; const m = mesh(p, new THREE.SphereGeometry(1, 12, 8), bump, x, 0.02, z); m.scale.set(0.08, 0.14, 0.08); }
  const wm = new THREE.MeshPhysicalMaterial({ color: 0xd8f2ff, roughness: 0.04, transparent: true, opacity: 0.66, clearcoat: 1, depthWrite: false });
  const d = (x, z, r) => { const m = ball(p, x, 0.15 + r * 0.96, z, r, r, r, wm); m.userData.noShadow = true; ball(p, x - r * 0.35, 0.15 + r * 1.4, z + r * 0.72, r * 0.13, r * 0.13, r * 0.08, new THREE.MeshBasicMaterial({ color: 0xffffff })); };
  d(-1.4, 0.2, 0.92); d(1.35, -0.2, 0.68); d(2.45, 0.85, 0.36); d(0.15, 1.05, 0.27);
  return { drop: [-1.4, 1.6, 0.3], bump: [0.4, 0.16, 0.6], leaf: [3.2, -0.1, 1.7] };
};
// ── 도꼬마리 열매, 찍찍이 확대
const burrOne = p => { Q.burr(p, 0, 1.5, 0, 1.25, { rz: -0.25 }); return { hook: [0.85, 2.3, 0.3], body: [0.1, 1.3, 0.75] }; };
const velcro = p => {
  const base = matte(0x3c5a4a), hook = matte(0xe9e4d6);
  box(p, 5.6, 0.34, 2.6, base, 0, 0, 0, 0.1);
  for (let i = 0; i < 13; i++) for (let k = 0; k < 5; k++) { const x = -2.55 + i * 0.42 + (k % 2) * 0.12, z = -0.96 + k * 0.48, s = i % 2 ? 1 : -1; tube(p, [[x, 0.16, z], [x, 0.55, z], [x + 0.08 * s, 0.73, z], [x + 0.2 * s, 0.68, z], [x + 0.2 * s, 0.53, z]], 0.033, hook, { n: 18 }); }
  const top = grp(p, 0.2, 2.1, 0); top.rotation.z = -0.13; box(top, 5.0, 0.3, 2.4, matte(0xc9612f), 0, 0.15, 0, 0.1);
  const loop = matte(0xf2d2b8);
  for (let i = 0; i < 16; i++) for (let k = 0; k < 6; k++) { const x = -2.3 + i * 0.3, z = -0.95 + k * 0.38, d = 0.4 + 0.3 * seed(i * 7 + k); tube(top, [[x - 0.1, 0.02, z], [x - 0.22, -d * 0.7, z + 0.05], [x, -d, z], [x + 0.22, -d * 0.7, z - 0.05], [x + 0.1, 0.02, z]], 0.018, loop, { n: 16 }); }
  return { hook: [-2.4, 0.72, 0.96], loop: [-1.9, 1.95, 1.0], base: [2.6, 0.05, 1.3], top: [2.6, 2.0, 1.2] };
};
// ── 단풍나무 열매와 헬리콥터 날개
// 단풍나무 열매: 가운데에서 붙은 씨 두 개와 얇은 날개 두 장(ㅅ 모양)
const samaraHalf = (p, k, s) => {
  const g = grp(p, 0, 0, 0); g.scale.set(k * s, s, s);
  const h = grp(g, 0.2, 0, 0); h.rotation.z = -0.62;
  ball(h, 0.08, 0, 0, 0.34, 0.27, 0.19, matte(0xa4713a));
  const sh = new THREE.Shape(); sh.moveTo(0.3, 0.2); sh.bezierCurveTo(1.0, 0.3, 1.9, 0.5, 2.5, 0.36); sh.bezierCurveTo(2.95, 0.2, 2.85, -0.35, 2.3, -0.55); sh.bezierCurveTo(1.5, -0.8, 0.75, -0.45, 0.3, -0.14);
  mesh(h, new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false, curveSegments: 24 }), matte(0xdcb578, { side: THREE.DoubleSide }), 0, 0, -0.01);
  tube(h, [[0.25, 0.19, 0.02], [1.2, 0.34, 0.02], [2.0, 0.45, 0.02], [2.52, 0.35, 0.02]], 0.04, matte(0x96652f));
  const vm = matte(0xb0844a);
  N(8, i => { const x = 0.45 + i * 0.25; tube(h, [[x, 0.21 + 0.11 * (x - 0.3), 0.025], [x + 0.2, -0.02, 0.025], [x + 0.3, -0.3 - 0.14 * sin(PI * i / 8), 0.025]], 0.008, vm, { n: 14 }); });
};
const samaraPair = (p, x, y, z, s) => { const g = grp(p, x, y, z); samaraHalf(g, 1, s); samaraHalf(g, -1, s); tube(g, [[0, 0.05, 0], [0.02, 0.45 * s, 0], [0.16, 0.85 * s, 0]], 0.045 * s, matte(0x8a6a44)); return g; };
const samara = p => { samaraPair(p, 0, 2.1, 0, 1.2); return { wing: [2.0, 1.0, 0.05], seed: [0, 2.1, 0.25] }; };
const samaraFall = p => {
  const g = samaraPair(p, 0, 2.4, 0, 0.95); g.rotation.z = 0.22;
  const sw = new THREE.MeshStandardMaterial({ color: 0xbfae8c, roughness: 0.8 });
  for (const [y, r] of [[0.15, 1.3], [-0.45, 0.85]]) { const t = mesh(p, new THREE.TorusGeometry(r, 0.028, 8, 60, PI * 1.4), sw, 0, y, 0); t.rotation.set(H - 0.4, 0, 0.5); }
};
const copter = p => {
  box(p, 6.4, 0.2, 3.6, matte(0xd9a765), 0, -0.1, 0, 0.08);
  const g = grp(p, -1.0, 0, 0.3); const paper = matte(0xfaf6ea, { side: THREE.DoubleSide });
  box(g, 0.62, 1.4, 0.06, paper, 0, 1.1, 0, 0.01); for (const s of [-1, 1]) { const w = grp(g, s * 0.17, 1.78, 0); w.rotation.z = -s * 0.95; box(w, 0.36, 1.55, 0.05, matte(s < 0 ? 0xc9612f : 0x2f8a5c), 0, 0.77, 0, 0.01); }
  box(g, 0.5, 0.3, 0.14, matte(0xfaf6ea), 0, 0.5, 0, 0.02); torus(g, 0.14, 0.04, metal(0x9aa5b1), 0, 0.45, 0.1);
  const s = grp(p, 1.8, 0.1, 0.5); P.scissors(s, 0.25);
  return { wing: [-1.9, 2.55, 0.35], clip: [-1.0, 0.45, 0.45] };
};
// ── 물이 스며들지 않는 천
const raincoat = p => {
  const g = grp(p, 0, 1.5, 0);
  const dome = mesh(g, new THREE.SphereGeometry(2.2, 64, 24, 0, 2 * PI, 0, 1.02), paint(0x2f8a5c, { roughness: 0.4, side: THREE.DoubleSide }), 0, -0.6, 0);
  N(8, i => { const a = i * PI / 4; tube(g, N(8, k => { const t = k / 7 * 1.02; return [2.22 * sin(t) * cos(a), -0.6 + 2.22 * cos(t), 2.22 * sin(t) * sin(a)]; }), 0.028, matte(0x1e5a3c)); });
  line(g, [0, -2.3, 0], [0, 1.75, 0], metal(0x8b939c), 0.06); tube(g, [[0, -2.3, 0], [0, -2.6, 0], [0.18, -2.75, 0], [0.38, -2.6, 0]], 0.09, matte(0x8a5a35));
  N(52, i => { const a = i * 2.39996, t = 0.12 + 0.85 * sqrt(seed(i + 2)); const r = 0.055 + 0.055 * seed(i + 7); drop(g, 2.25 * sin(t) * cos(a), -0.6 + 2.25 * cos(t), 2.25 * sin(t) * sin(a), r, { flat: 0.85 }); });
  N(9, i => { const a = -0.6 + i * 0.52; drop(g, 1.88 * cos(a + H), 0.42, 1.88 * sin(a + H), 0.075, { flat: 1.3 }); });
  return { drop: [1.0, 2.6, 1.3], cloth: [-1.2, 2.2, 1.3] };
};
// ── 연잎 우산 모형 만들기
const table = p => box(p, 6.6, 0.2, 4, matte(0xd9a765), 0, -0.1, 0, 0.08);
const leafCover = (p, x, y, z, r, color, cup = 0.22) => { const g = grp(p, x, y, z); const geo = new THREE.CircleGeometry(r, 72), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), d = sqrt(X * X + Y * Y) / r; a.setZ(i, -cup * d * d * r); } geo.computeVertexNormals(); const m = mesh(g, geo, matte(color, { side: THREE.DoubleSide, roughness: 0.45 })); m.rotation.x = -H; const vm = matte(0xcfe39a); N(10, i => { const an = i * PI / 5; tube(g, [[0, 0.03, 0], [r * 0.5 * cos(an), -cup * 0.25 * r + 0.03, r * 0.5 * sin(an)], [r * 0.95 * cos(an), -cup * 0.9 * r + 0.03, r * 0.95 * sin(an)]], 0.014, vm, { n: 14 }); }); return g; };
const straws = (p, x, y, z, h) => { line(p, [x, y, z], [x, y + h, z], paint(0xe06a4a), 0.07); };
const make1 = p => { table(p);
  box(p, 2.1, 0.03, 2.1, matte(0x6aa844), -1.9, 0.03, -0.4, 0.01); box(p, 2.0, 0.03, 2.0, matte(0xfbf8ef), -1.6, 0.07, 0.2, 0.01);
  const st = grp(p, 0.4, 0.12, 0); st.rotation.y = 0.35; line(st, [0, 0, -1.4], [0, 0, 1.4], paint(0xe06a4a), 0.08);
  const cr = grp(p, 1.0, 0, -0.9); cyl(cr, 0.34, 0.34, 0.5, matte(0xf7f5ee), 0, 0.25, 0); cyl(cr, 0.22, 0.22, 0.52, matte(0x9a948b), 0, 0.26, 0);
  const s = grp(p, 2.2, 0.1, 0.7); P.scissors(s, 0.25);
  const cup = grp(p, 2.4, 0, -0.9); lathe(cup, [[0, 0], [0.4, 0], [0.55, 1.0], [0.6, 1.02], [0.53, 1.0], [0.38, 0.06], [0, 0.06]], paint(0xe9f3f8, { side: THREE.DoubleSide }));
  return { paper: [-1.2, 0.1, 0.6], straw: [0.6, 0.2, 0.7], cup: [2.4, 1.0, -0.6] }; };
const make2 = p => { table(p);
  box(p, 2.6, 0.03, 2.6, matte(0xfbf8ef), -1.4, 0.03, 0, 0.01);
  const c = mesh(p, new THREE.CircleGeometry(1.1, 72), matte(0x6aa844), -1.4, 0.07, 0); c.rotation.x = -H;
  N(10, i => { const a = i * PI / 5; line(p, [-1.4, 0.09, 0], [-1.4 + 1.0 * cos(a), 0.09, 1.0 * sin(a)], matte(0xd8ecaa), 0.016); });
  const s = grp(p, 1.7, 0.12, 0.7); s.rotation.y = 0.5; P.scissors(s, 0.4);
  const cr = grp(p, 1.6, 0.16, -1.0); cr.rotation.z = H; cyl(cr, 0.16, 0.16, 1.2, matte(0xf7efd8, { roughness: 0.4 }), 0, 0, 0); line(cr, [0, 0.6, 0], [0.02, 0.8, 0], matte(0x3a3028), 0.02);
  return { cover: [-1.4, 0.1, 0.8] }; };
const make3 = p => { table(p);
  lathe(p, [[0, 0], [0.75, 0], [0.55, 0.5], [0, 0.5]], matte(0xb98a50), 0, 0, 0);
  straws(p, 0, 0.4, 0, 2.0); leafCover(p, 0, 2.55, 0, 1.6, 0x6aa844);
  const tp = matte(0xf3e6b0, { transparent: true, opacity: 0.85 }); for (const a of [0.4, -0.4]) { const t = box(p, 0.55, 0.03, 0.18, tp, 0, 2.6, 0, 0.01); t.rotation.y = a * 3; }
  const rl = grp(p, 2.3, 0.15, 0.6); torus(rl, 0.38, 0.13, matte(0xe9d68a), 0, 0, 0).rotation.x = H;
  return { cover: [1.2, 2.35, 0.7], stick: [0, 1.4, 0.1], stand: [0.6, 0.25, 0.5] }; };
const make4 = p => { table(p);
  lathe(p, [[0, 0], [0.75, 0], [0.55, 0.5], [0, 0.5]], matte(0xb98a50), -0.3, 0, 0);
  straws(p, -0.3, 0.4, 0, 1.55); const g = leafCover(p, -0.3, 2.1, 0, 1.6, 0x6aa844); g.rotation.z = -0.14;
  const dp = grp(p, 0.35, 3.45, 0.15); dp.rotation.z = -0.5; cyl(dp, 0.11, 0.11, 0.9, glass(0xd9eef8, 0.55), 0, 0.2, 0); cyl(dp, 0.1, 0.03, 0.35, glass(0xd9eef8, 0.55), 0, -0.4, 0); ball(dp, 0, 0.82, 0, 0.19, 0.3, 0.19, paint(0xc9612f));
  drop(p, 0.02, 2.82, 0.15, 0.1); drop(p, -0.05, 2.45, 0.2, 0.11); drop(p, 0.5, 2.12, 0.6, 0.11); drop(p, 1.05, 1.82, 0.55, 0.1); drop(p, 1.5, 1.3, 0.4, 0.11); drop(p, 1.55, 0.75, 0.4, 0.09);
  const wm = new THREE.MeshPhysicalMaterial({ color: 0x8fd0ec, roughness: 0.05, transparent: true, opacity: 0.7 }); const pud = ball(p, 1.6, 0.03, 0.4, 0.55, 0.04, 0.4, wm); pud.userData.noShadow = true;
  lathe(p, [[0, 0], [0.4, 0], [0.55, 1.0], [0.6, 1.02], [0.53, 1.0], [0.38, 0.06], [0, 0.06]], glass(0xcfe9f5, 0.35), 2.45, 0, -0.8); const w = cyl(p, 0.45, 0.4, 0.55, glass(0x58b6dc, 0.45), 2.45, 0.34, -0.8);
  return { drop: [0.5, 2.2, 0.65], dropper: [0.45, 3.7, 0.2], water: [1.6, 0.1, 0.5] }; };

export const SCENES = {
  'leaf-parts': flat(leafParts, { view: [8, 8], look: [0, 1.2, 0] }),
  'leaf-net': flat(vNet),
  'leaf-para': flat(vPara),
  'leaf-smooth': flat(eSmooth),
  'leaf-tooth': flat(eTooth),
  'leaf-palm': flat(sPalm),
  'leaf-long': flat(sLong),
  'leaf-comp': flat(sComp),
  'chochung': one(chochung, { view: [11, 7.4], look: [0, 0.1, 0], elev: 0.98, turn: -0.06, px: 190 }),
  'collect': one(collect, { view: [12, 9], look: [0, 1.1, 0], elev: 0.42, turn: -0.15 }),
  'field': one(field, { view: [13, 10], look: [0, 1.7, 0], elev: 0.24, turn: -0.14 }),
  'pond': one(pondScene, { view: [13, 9], look: [0, 1.4, 0], elev: 0.2, turn: -0.1 }),
  'hy-tank': one(hyTank, { view: [9, 9], look: [0, 2.0, 0], elev: 0.22, turn: -0.18, px: 180 }),
  'pet-cut': one(petCut, { view: [11, 7], look: [0, 1.0, 0], elev: 0.34, turn: -0.06 }),
  'pet-face': flat(petFace, { view: [6, 6], look: [0, 1.5, 0] }),
  'squeeze': one(squeeze, { view: [9, 8], look: [0, 1.7, 0], elev: 0.22, turn: -0.16 }),
  'desert': one(desert, { view: [13, 10], look: [0, 1.2, 0], elev: 0.18, turn: -0.12 }),
  'cactus-cut': one(cactusCut, { view: [9, 7], look: [0, 1.0, 0], elev: 0.5, turn: -0.2 }),
  'coast': one(coast, { view: [13, 8], look: [0, 0.8, 0], elev: 0.24, turn: -0.12 }),
  'alpine': one(alpine, { view: [13, 10], look: [0, 1.4, 0], elev: 0.14, turn: -0.1 }),
  'lotus-zoom': one(lotusZoom, { view: [9, 7], look: [0, 0.6, 0], elev: 0.36, turn: -0.15 }),
  'burr3d': flat(burrOne, { view: [6, 6], look: [0, 1.5, 0], elev: 0.15 }),
  'velcro': one(velcro, { view: [9, 7], look: [0, 1.1, 0], elev: 0.22, turn: -0.28, px: 200 }),
  'samara': flat(samara, { view: [9, 7], look: [0, 1.6, 0] }),
  'samara-fall': flat(samaraFall, { view: [9, 7], look: [0, 1.6, 0] }),
  'copter': one(copter, { view: [9, 7], look: [0, 1.2, 0], elev: 0.4, turn: -0.2 }),
  'raincoat': one(raincoat, { view: [8, 8], look: [0, 1.2, 0], elev: 0.3, turn: -0.2 }),
  'make1': one(make1, { view: [10, 8], look: [0, 0.4, 0], elev: 0.62, turn: -0.18, px: 170 }),
  'make2': one(make2, { view: [9, 7], look: [0, 0.3, 0], elev: 0.7, turn: -0.18, px: 170 }),
  'make3': one(make3, { view: [9, 8], look: [0, 1.4, 0], elev: 0.42, turn: -0.18, px: 170 }),
  'make4': one(make4, { view: [9, 8], look: [0, 1.7, 0], elev: 0.34, turn: -0.18, px: 170 }),
};
