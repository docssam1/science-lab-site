// 고등 생명과학 3단원 「생명의 연속성과 다양성」 3D 부품: 여는 책상, 뉴클레오솜, 감수분열 모형 재료, 나방과 나무껍질, 자연선택 놀이판, 동물 문과 식물 모형.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { ball, seed } from './parts-water.js';
import * as G from './parts-m32-u02.js';
import { fern, fish } from './parts-m11-u02.js';
import { snail } from './parts-m22-u01.js';
import { beetle } from './parts-h2-u01-evo.js';
const PI = Math.PI, H = PI / 2, { sin, cos, hypot, sqrt, abs, max, min } = Math;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// 굵기가 바뀌는 관: 점을 이어 반지름 함수 r(t)로
export function taper(p, pts, rad, mat, { n = 80, m = 14 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(q => V(...q)), false, 'centripetal'), F = c.computeFrenetFrames(n, false);
  const pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, P = c.getPointAt(t), r = rad(t);
    for (let j = 0; j <= m; j++) { const a = j / m * 2 * PI, v = P.clone().addScaledVector(F.normals[i], r * cos(a)).addScaledVector(F.binormals[i], r * sin(a)); pos.push(v.x, v.y, v.z); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  return mesh(p, g, mat);
}

// ── 여는 그림: 연구 책상
export function deskOpen(p) {
  p.parent.background = new THREE.Color(0xf1ead9);
  const wood = matte(0xb4835a, { roughness: 0.6 });
  box(p, 24, 0.4, 9, wood, 0, -0.2, 0, 0.05);
  for (let i = 0; i < 9; i++) box(p, 24, 0.012, 0.03, matte(0x9a6c46), 0, 0.006, -4 + i);
  box(p, 24, 12, 0.3, matte(0xdfe6dc), 0, 5.6, -4.6, 0.02);
  // 창
  box(p, 5.4, 4.6, 0.1, matte(0xbfdff0), 2.5, 5.9, -4.4);
  for (const x of [-0.25, 2.5, 5.25]) box(p, 0.14, 4.7, 0.14, matte(0xf6f1e4), x, 5.9, -4.33);
  for (const y of [3.6, 5.9, 8.2]) box(p, 5.65, 0.14, 0.14, matte(0xf6f1e4), 2.5, y, -4.33);
  for (let i = 0; i < 70; i++) ball(p, 0.1 + seed(i) * 4.8, 3.9 + seed(i + 50) * 1.6, -4.36, 0.42, 0.34, 0.03, matte([0x5d8f4a, 0x74a558, 0x497a3c][i % 3]));
  // DNA 모형(세워서)
  const stand = grp(p, -3.5, 0, -0.9);
  cyl(stand, 0.85, 0.95, 0.24, matte(0x3b4147), 0, 0.12, 0);
  cyl(stand, 0.05, 0.05, 6.4, metal(), 0, 3.3, 0, 16);
  const hx = grp(stand, 0, 0.55, 0); hx.rotation.z = H;
  G.helix(hx, 0, 5.8, 0, { R: 0.78, pitch: 2.4, genes: [[1.2, 2.2], [3.9, 4.9]] });
  // 핵형 판(상동 염색체 쌍)
  const board = grp(p, 0.1, 0, -1.7); board.rotation.x = -0.14;
  box(board, 4.3, 3.0, 0.12, matte(0xfbf8ef), 0, 1.75, 0, 0.03);
  box(board, 4.5, 0.16, 0.3, matte(0x6b4d33), 0, 0.2, 0.05);
  const lens = [0.95, 0.88, 0.78, 0.72, 0.66, 0.6, 0.55, 0.5, 0.45, 0.4, 0.34, 0.28];
  lens.forEach((L, i) => {
    const col = i % 6, row = i < 6 ? 0 : 1, x = -1.68 + col * 0.67, y = row ? 0.88 : 2.2;
    for (const [dx, c] of [[-0.09, 0x1d6b47], [0.09, 0xb95f1f]]) {
      const m = paint(c), top = y + L * 0.55, bot = y - L * 0.55;
      tube(board, [[x + dx - 0.035, top, 0.1], [x + dx, y + 0.02, 0.1], [x + dx + 0.035, bot, 0.1]], 0.045, m);
      tube(board, [[x + dx + 0.035, top, 0.1], [x + dx, y + 0.02, 0.1], [x + dx - 0.035, bot, 0.1]], 0.045, m);
      for (const [a, b] of [[-0.035, top], [0.035, top], [-0.035, bot], [0.035, bot]]) ball(board, x + dx + a, b, 0.1, 0.047, 0.047, 0.047, m);
    }
  });
  // 고사리 화분
  lathe(p, [[0, 0], [0.62, 0], [0.82, 1.1], [0.88, 1.12], [0.88, 1.24], [0.74, 1.24], [0.72, 1.12], [0, 1.1]], matte(0xc4714a), 3.6, 0, -1.0);
  fern(p, 3.6, 1.18, -1.0, 1.05, 0.3);
  // 배양 접시와 돋보기
  const dish = grp(p, -1.25, 0, 1.55);
  cyl(dish, 0.95, 0.95, 0.06, matte(0xf3e2a6), 0, 0.05, 0);
  lathe(dish, [[0.98, 0.0], [1.02, 0.02], [1.02, 0.24]], glass(0xdbeef8, 0.3), 0, 0, 0);
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.8 * sqrt(seed(i + 2)); ball(dish, r * cos(a), 0.09, r * sin(a), 0.06 + 0.04 * seed(i), 0.03, 0.06 + 0.04 * seed(i), paint(i % 9 === 4 ? 0xe58b2e : 0xc9d2da)); }
  const lensG = grp(p, 1.35, 0.11, 1.7); lensG.rotation.y = -0.5;
  const ring = torus(lensG, 0.6, 0.075, metal(0x8a939e), 0, 0, 0); ring.rotation.x = H;
  cyl(lensG, 0.57, 0.57, 0.03, glass(0xcfe9f6, 0.34), 0, 0, 0);
  const han = cyl(lensG, 0.1, 0.1, 1.15, paint(0x25573f), 1.22, 0, 0, 24); han.rotation.z = H;
  // 딱정벌레
  beetle(p, 3.0, 0.02, 1.55, 0.42, -0.7);
  return {};
}

// ── 뉴클레오솜: DNA가 히스톤 8개 뭉치를 감고, 구슬 꿴 실처럼 이어진다
export function nucleosome(p) {
  const dna = paint(0x1d6b47), his = [paint(0xd9a441), paint(0xc86b3a)];
  const centers = [[-3.3, 0.15, 0], [0, -0.15, 0], [3.3, 0.15, 0]];
  const pts = [[-5.6, -0.95, -0.3], [-4.55, -0.85, -0.3]];
  centers.forEach(([cx, cy, cz], k) => {
    for (let i = 0; i < 8; i++) { const a = (i % 4) * H + (i > 3 ? H / 2 : 0.0), dz = i > 3 ? 0.2 : -0.14; ball(p, cx + 0.38 * cos(a), cy + 0.38 * sin(a), cz + dz, 0.4, 0.4, 0.34, his[(i + (i > 3)) % 2]); }
    for (let i = 0; i <= 56; i++) { const t = i / 56, a = -H - 0.25 + t * (3.3 * PI + 0.5); pts.push([cx + 0.95 * cos(a), cy + 0.95 * sin(a), cz - 0.38 + 0.82 * t]); }
    if (k < 2) { const [nx, ny] = centers[k + 1]; pts.push([(cx + nx) / 2 + 0.05, (cy + ny) / 2 - 0.55, 0.05]); }
  });
  pts.push([4.55, -0.55, 0.45], [5.6, -0.8, 0.3]);
  taper(p, pts, () => 0.11, dna, { n: 1200, m: 14 });
  return { dna: [-1.62, -0.6, 0.3], histone: [0.0, -0.15, 0.55], unit: [3.3, 1.12, 0] };
}

// ── 감수분열 모형 재료: 두 색 모루와 세포를 그린 도화지
export function meiosisKit(p) {
  box(p, 9, 0.06, 6, matte(0xfbf8ef), 0, 0.03, 0, 0.02);
  for (const [x, r] of [[-2.2, 1.85], [2.35, 1.6]]) { const t = torus(p, r, 0.035, matte(0x6b6150), x, 0.07, 0); t.rotation.x = H; }
  const fuzzy = (pts, c) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(q => V(...q)));
    tube(p, pts, 0.07, matte(c));
    for (let i = 0; i < 520; i++) { const t = i / 520, P = curve.getPointAt(t), a = i * 2.39, d = V(cos(a) * 0.14, abs(sin(a)) * 0.12, sin(a * 1.7) * 0.14); line(p, [P.x, P.y, P.z], [P.x + d.x, P.y + d.y, P.z + d.z], matte(c), 0.007); }
  };
  const xshape = (cx, cz, L, c) => { fuzzy([[cx - 0.28, 0.2, cz - L], [cx, 0.2, cz], [cx - 0.28, 0.2, cz + L]], c); fuzzy([[cx + 0.28, 0.2, cz - L], [cx, 0.2, cz], [cx + 0.28, 0.2, cz + L]], c); ball(p, cx, 0.24, cz, 0.16, 0.13, 0.16, paint(0xf4c542)); };
  xshape(-2.85, -0.1, 1.1, 0x2f8a5b); xshape(-1.6, -0.1, 1.1, 0xd9772e);
  xshape(1.85, 0.15, 0.6, 0x2f8a5b); xshape(3.0, 0.15, 0.6, 0xd9772e);
  for (let i = 0; i < 4; i++) { const b = cyl(p, 0.14, 0.14, 0.09, paint([0xf4c542, 0xc8453a, 0xf4c542, 0x3f78b5][i]), -4.0 + i * 0.36, 0.12, 2.5, 24); b.rotation.x = 0; }
  return { longPair: [-2.2, 0.3, -1.2], shortPair: [2.4, 0.3, -0.55], bead: [-4.0, 0.2, 2.5], cell: [-3.9, 0.1, 0.9] };
}

// ── 나무껍질과 나방 두 마리
function moth(p, x, y, z, dark, turn) {
  const g = grp(p, x, y, z); g.rotation.z = turn;
  const base = dark ? 0x2a2622 : 0xd8d4c8, spot = dark ? 0x46403a : 0x4a453f;
  const wing = (pts, c, dz) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); for (let i = 1; i < pts.length; i += 2) s.quadraticCurveTo(...pts[i], ...pts[i + 1]); const m = mesh(g, new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }), matte(c, { roughness: 0.92 })); m.position.z = dz; return m; };
  for (const sx of [-1, 1]) {
    wing([[0, 0.28], [sx * 0.7, 0.85], [sx * 1.55, 0.55], [sx * 1.5, 0.05], [sx * 1.05, -0.12], [sx * 0.55, -0.06], [0, -0.02]], base, 0.06);
    wing([[0, 0.02], [sx * 0.85, 0.0], [sx * 1.0, -0.42], [sx * 0.8, -0.82], [sx * 0.42, -0.72], [sx * 0.12, -0.5], [0, -0.22]], base, 0.03);
    for (let i = 0; i < 52; i++) { const u = seed(i + (sx > 0 ? 7 : 91)), v = seed(i * 3 + 5); const hind = i > 33; const px = sx * (0.12 + (hind ? 0.68 : 1.22) * u), py = hind ? -0.55 + 0.45 * v : 0.0 + 0.45 * v * (0.4 + 0.6 * u) + 0.06 * u; ball(g, px, py, hind ? 0.065 : 0.095, 0.02 + 0.026 * seed(i), 0.015 + 0.02 * seed(i + 1), 0.006, matte(spot)); }
    taper(g, [[sx * 0.06, 0.42, 0.13], [sx * 0.3, 0.72, 0.13], [sx * 0.62, 0.86, 0.12]], () => 0.018, matte(dark ? 0x1c1916 : 0x6b645a));
  }
  taper(g, [[0, 0.34, 0.14], [0, -0.1, 0.15], [0, -0.55, 0.11]], t => 0.13 * sin(PI * (0.18 + 0.78 * t)), matte(dark ? 0x211d1a : 0xc9c3b4, { roughness: 1 }));
  ball(g, 0, 0.42, 0.13, 0.11, 0.1, 0.09, matte(dark ? 0x211d1a : 0xb9b3a4));
  for (const sx of [-1, 1]) ball(g, sx * 0.085, 0.45, 0.19, 0.038, 0.038, 0.038, paint(0x14110e));
}
export function bark(p, polluted) {
  const base = polluted ? 0x3a332c : 0x9d9684, dk = polluted ? 0x231f1b : 0x6f685a, lt = polluted ? 0x4a423a : 0xc9c5b2;
  box(p, 7.6, 4.8, 0.4, matte(base, { roughness: 1 }), 0, 0, -0.22, 0.08);
  for (let i = 0; i < 90; i++) { const x = -3.6 + seed(i) * 7.2, y = -2.2 + seed(i + 33) * 4.4, L = 0.3 + 0.9 * seed(i + 8); taper(p, [[x, max(-2.3, y - L / 2), 0], [x + 0.08 * sin(i), y, 0.02], [x + 0.04, min(2.3, y + L / 2), 0]], t => 0.015 + 0.04 * sin(PI * t), matte(i % 3 ? dk : lt, { roughness: 1 })); }
  for (let i = 0; i < (polluted ? 120 : 620); i++) { const x = -3.65 + seed(i + 5) * 7.3, y = -2.25 + seed(i + 71) * 4.5; ball(p, x, y, 0.0, 0.04 + 0.09 * seed(i), 0.03 + 0.07 * seed(i + 2), 0.02, matte(polluted ? (i % 2 ? 0x191614 : 0x514940) : [0xd8d4c8, 0xb9b8a2, 0x4a453f, 0xcfccba][i % 4], { roughness: 1 })); }
  moth(p, -1.65, 0.25, 0.06, false, 0.22);
  moth(p, 1.75, -0.35, 0.06, true, -0.18);
  return { pale: [-1.65, 0.25, 0.3], dark: [1.75, -0.35, 0.3] };
}

// ── 자연선택 놀이: 무늬 천 위의 색 종이 조각, 집게, 컵
export function simKit(p) {
  box(p, 8.4, 0.08, 5.4, matte(0x4f8a3a, { roughness: 1 }), 0, 0.04, 0, 0.03);
  for (let i = 0; i < 560; i++) { const x = -4.05 + seed(i) * 8.1, z = -2.55 + seed(i + 400) * 5.1; ball(p, x, 0.085, z, 0.09 + 0.1 * seed(i + 2), 0.006, 0.06 + 0.08 * seed(i + 9), matte([0x3d7630, 0x6aa24b, 0x598f3e, 0x2f6128][i % 4])); }
  const cols = [0x55973f, 0xd9772e, 0xf0ecdf];
  for (let i = 0; i < 42; i++) { const x = -3.4 + (i % 9) * 0.82 + 0.3 * seed(i), z = -1.95 + Math.floor(i / 9) * 0.9 + 0.35 * seed(i + 21); const c = cyl(p, 0.2, 0.2, 0.03, matte(cols[(i * 7) % 3]), x, 0.12 + 0.004 * (i % 3), z, 32); c.rotation.z = 0.06 * (seed(i) - 0.5); }
  lathe(p, [[0, 0], [0.52, 0], [0.68, 1.05], [0.72, 1.07], [0.63, 1.07], [0.49, 0.08], [0, 0.08]], paint(0xf4f1e8), 3.4, 0.08, 1.75);
  for (const s of [-1, 1]) taper(p, [[-3.9, 0.3, 2.25], [-3.0, 0.3 + s * 0.02, 2.2 + s * 0.16], [-2.1, 0.22, 2.1 + s * 0.06]], t => 0.055 - 0.035 * t, metal(0x9aa3ad));
  return { chip: [-0.1, 0.15, -0.15], cup: [3.4, 1.15, 1.75], tong: [-3.0, 0.35, 2.3] };
}

// ── 동물 문 모형
const rock = (p, x, z, s, c = 0x9b9489) => ball(p, x, 0.12 * s, z, 0.8 * s, 0.22 * s, 0.6 * s, matte(c, { roughness: 1 }));
export function sponge(p) {
  rock(p, 0, 0, 2.0, 0x8d877c);
  const vase = (x, z, r, h, c, lean) => {
    const g = grp(p, x, 0.25, z); g.rotation.z = lean;
    const R = t => r * (0.62 + 0.5 * sin(PI * (0.08 + 0.72 * t)));
    lathe(g, [[0, 0], ...N(9, i => [R(i / 8), h * i / 8]), [R(1) - 0.13, h], [R(1) - 0.2, h - 0.5], [0, h - 0.55]], matte(c, { roughness: 1, side: THREE.DoubleSide }), 0, 0, 0, 48);
    for (let i = 0; i < 90; i++) { const t = 0.08 + 0.86 * seed(i + x * 9), a = seed(i * 5 + 3) * 2 * PI, rr = R(t); ball(g, rr * cos(a), h * t, rr * sin(a), 0.045 + 0.025 * seed(i), 0.045 + 0.025 * seed(i), 0.045, matte(0x8a5a1e)); }
  };
  vase(-0.55, 0.1, 0.55, 2.3, 0xe3ad3f, 0.1); vase(0.55, -0.1, 0.45, 1.7, 0xd9932f, -0.16); vase(0.15, 0.6, 0.32, 1.0, 0xebbd55, -0.05);
  return {};
}
export function anemone(p) {
  rock(p, 0, 0, 1.9, 0x8d877c);
  lathe(p, [[0, 0], [0.72, 0], [0.62, 0.25], [0.5, 0.7], [0.56, 1.25], [0.68, 1.45], [0.4, 1.55], [0, 1.5]], paint(0xc8506a), 0, 0.3, 0);
  for (let k = 0; k < 3; k++) for (let i = 0; i < 14 - k * 3; i++) {
    const a = i / (14 - k * 3) * 2 * PI + k * 0.23, r0 = 0.55 - k * 0.15, out = 0.95 - k * 0.3, up = 0.35 + k * 0.45, y = 1.75;
    taper(p, [[r0 * cos(a), y, r0 * sin(a)], [(r0 + out * 0.5) * cos(a), y + up * 0.8, (r0 + out * 0.5) * sin(a)], [(r0 + out) * cos(a + 0.12), y + up * 0.95 + 0.15 * sin(i * 2.1), (r0 + out) * sin(a + 0.12)]], t => 0.11 - 0.06 * t, paint(k === 1 ? 0xf0a3ae : 0xe88a98), { n: 30 });
    ball(p, (r0 + out) * cos(a + 0.12), y + up * 0.95 + 0.15 * sin(i * 2.1), (r0 + out) * sin(a + 0.12), 0.06, 0.06, 0.06, paint(0xfbe3e6));
  }
  return {};
}
export function planaria(p) {
  const s = new THREE.Shape();
  s.moveTo(-2.4, 0);
  s.bezierCurveTo(-1.7, 0.34, -0.3, 0.52, 0.9, 0.42);
  s.bezierCurveTo(1.3, 0.38, 1.45, 0.34, 1.6, 0.38);
  s.bezierCurveTo(1.85, 0.62, 2.1, 0.72, 2.3, 0.68);
  s.bezierCurveTo(2.2, 0.5, 2.45, 0.28, 2.6, 0);
  s.bezierCurveTo(2.45, -0.28, 2.2, -0.5, 2.3, -0.68);
  s.bezierCurveTo(2.1, -0.72, 1.85, -0.62, 1.6, -0.38);
  s.bezierCurveTo(1.45, -0.34, 1.3, -0.38, 0.9, -0.42);
  s.bezierCurveTo(-0.3, -0.52, -1.7, -0.34, -2.4, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.08, bevelSegments: 8, curveSegments: 48 });
  const m = mesh(p, g, paint(0x8a6248, { roughness: 0.55 })); m.rotation.x = -H; m.position.y = 0.1;
  for (const k of [-1, 1]) { ball(p, 1.92, 0.3, k * 0.17, 0.14, 0.05, 0.11, paint(0xf2ece0)); ball(p, 1.94, 0.35, k * 0.14, 0.062, 0.035, 0.062, paint(0x171210)); }
  taper(p, [[-1.9, 0.285, 0], [0, 0.29, 0], [1.3, 0.285, 0]], t => 0.012 + 0.02 * sin(PI * t), matte(0x6c4a34));
  return {};
}
export function earthworm(p) {
  const pts = [[-2.4, 0.3, 0.55], [-1.5, 0.3, -0.35], [-0.4, 0.32, -0.45], [0.55, 0.3, 0.35], [1.5, 0.3, 0.45], [2.35, 0.3, -0.25]];
  const c = new THREE.CatmullRomCurve3(pts.map(q => V(...q)), false, 'centripetal');
  const R = t => t < 0.06 ? 0.1 + t * 2.6 : t > 0.9 ? 0.26 - (t - 0.9) * 1.6 : 0.26;
  taper(p, pts, R, paint(0xc9766c, { roughness: 0.45 }), { n: 200, m: 24 });
  for (let i = 2; i < 40; i++) { const t = i / 40, P = c.getPointAt(t), d = c.getTangentAt(t), m = torus(p, R(t) - 0.004, 0.011, matte(0xa4544c), P.x, P.y, P.z); m.quaternion.setFromUnitVectors(V(0, 0, 1), d); }
  taper(p, N(5, i => { const P = c.getPointAt(0.66 + i * 0.03); return [P.x, P.y, P.z]; }), () => 0.278, paint(0xe0a189, { roughness: 0.5 }), { n: 40, m: 24 });
  return {};
}
export function roundworm(p) {
  const pts = [[-2.3, 0.2, 0.5], [-1.4, 0.2, -0.5], [-0.3, 0.2, -0.2], [0.4, 0.2, 0.55], [1.4, 0.2, 0.4], [2.3, 0.2, -0.45]];
  taper(p, pts, t => 0.025 + 0.155 * Math.pow(sin(PI * min(0.97, 0.03 + t * 0.96)), 0.55), paint(0xe9e0c8, { roughness: 0.3 }), { n: 200, m: 20 });
  return {};
}
export function snailOne(p) { snail(p, 0, 0, 0, 3.4, { turn: 0.15 }); return {}; }
export function beetleOne(p) { beetle(p, 0, 0, 0, 1.25, 0.6); return {}; }
export function starfishOne(p) {
  const top = paint(0xe0682f, { roughness: 0.6, clearcoat: 0.25 });
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * 2 * PI + 0.3, arm = [[0, 0.24, 0], [0.8 * cos(a), 0.23, 0.8 * sin(a)], [1.55 * cos(a + 0.07), 0.16, 1.55 * sin(a + 0.07)], [2.15 * cos(a + 0.13), 0.12, 2.15 * sin(a + 0.13)]];
    taper(p, arm, t => 0.4 * (1 - t) + 0.07, top, { n: 60, m: 24 });
    ball(p, arm[3][0], arm[3][1], arm[3][2], 0.07, 0.07, 0.07, top);
    const c = new THREE.CatmullRomCurve3(arm.map(q => V(...q)), false, 'centripetal');
    for (let k = 1; k < 12; k++) { const t = k / 12, P = c.getPointAt(t), r = 0.4 * (1 - t) + 0.07, d = c.getTangentAt(t), side = V(-d.z, 0, d.x).normalize(); for (const s of [-0.55, 0, 0.55]) ball(p, P.x + side.x * r * s, P.y + r * (1 - abs(s) * 0.35) - 0.01, P.z + side.z * r * s, 0.045, 0.045, 0.045, matte(0xf6c58a)); }
  }
  ball(p, 0, 0.3, 0, 0.5, 0.27, 0.5, top);
  for (let i = 0; i < 24; i++) { const r = 0.4 * sqrt(seed(i)), a = i * 2.4; ball(p, r * cos(a), 0.3 + 0.27 * sqrt(max(0, 1 - (r / 0.5) ** 2)), r * sin(a), 0.045, 0.045, 0.045, matte(0xf6c58a)); }
  return {};
}
export function fishOne(p) {
  fish(p, 0, 1.0, 0, 3.4, 0x6f93b3, 0.0);
  const dk = matte(0x3f617f);
  taper(p, [[0.9, 1.5, 0.36], [0.66, 1.05, 0.46], [0.84, 0.58, 0.36]], t => 0.012 + 0.022 * sin(PI * t), dk);
  const fin = ball(p, 0.3, 0.82, 0.45, 0.42, 0.17, 0.04, paint(0x54789a)); fin.rotation.z = -0.45;
  taper(p, [[1.55, 0.9, 0.22], [1.72, 0.9, 0.15]], () => 0.022, dk);
  return {};
}

// ── 식물: 겉씨(솔방울 달린 가지), 속씨(꽃과 열매)
export function pineBranch(p) {
  const wood = matte(0x7a5638, { roughness: 1 }), leaf = [matte(0x2f6b3e), matte(0x3c7f49), matte(0x4f9257)];
  const stem = [[-2.6, 0.5, 0], [-1.0, 1.15, 0.05], [0.6, 1.6, 0], [2.0, 2.35, -0.05]];
  taper(p, stem, t => 0.17 - 0.1 * t, wood);
  const tuft = (x, y, z, dir, k) => { for (let i = 0; i < 70; i++) { const a = i * 2.39, u = 0.25 + 0.75 * seed(i + k), d = V(dir[0] + 0.9 * cos(a) * u, dir[1] + 0.9 * sin(a) * u, dir[2] + 0.8 * sin(a * 1.7) * u).normalize(), L = 0.75 + 0.35 * seed(i + k + 3); line(p, [x, y, z], [x + d.x * L, y + d.y * L, z + d.z * L], leaf[i % 3], 0.014); } };
  tuft(2.0, 2.35, -0.05, [0.9, 0.55, 0], 1); tuft(0.6, 1.6, 0, [0.2, 1.0, 0.2], 9); tuft(-1.0, 1.15, 0.05, [-0.2, 1.0, -0.2], 23); tuft(-2.6, 0.5, 0, [-1, 0.2, 0.1], 41);
  const cone = grp(p, 0.95, 1.0, 0.25); cone.rotation.z = 0.22;
  line(p, [0.75, 1.58, 0.05], [0.95, 1.35, 0.22], wood, 0.05);
  for (let row = 0; row < 9; row++) { const y = 0.38 - row * 0.13, r = 0.42 * sin(PI * (0.14 + 0.76 * row / 8)); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI + row * 0.31, s = ball(cone, r * cos(a), y, r * sin(a), 0.16, 0.075, 0.13, matte((i + row) % 2 ? 0x8a5a33 : 0xa06d3e, { roughness: 1 })); s.rotation.set(0, -a, -0.35); } }
  return { cone: [1.0, 0.75, 0.6], needle: [2.6, 2.9, 0] };
}
export function flowerPlant(p) {
  const stem = matte(0x4c8a3c), leafM = matte(0x5fa046, { side: THREE.DoubleSide });
  const leaf = (x, y, z, a, s) => { const g = grp(p, x, y, z); g.rotation.set(0.75, a, 0.35); ball(g, 0.55 * s, 0, 0, 0.55 * s, 0.03, 0.3 * s, leafM); line(g, [0, 0.04, 0], [1.05 * s, 0.04, 0], matte(0x8fc374), 0.018); };
  taper(p, [[0, 0, 0], [0.08, 1.1, 0.02], [-0.05, 2.2, 0], [0.05, 3.0, 0]], t => 0.1 - 0.04 * t, stem);
  taper(p, [[0.03, 1.5, 0], [0.6, 2.0, 0.1], [0.95, 2.35, 0.12]], () => 0.05, stem);
  leaf(0.04, 0.7, 0, 0.25, 1.3); leaf(0.0, 1.25, 0, PI - 0.25, 1.2); leaf(-0.04, 2.0, 0, PI + 0.3, 0.9);
  const bloom = (x, y, z, s) => { const g = grp(p, x, y, z); g.rotation.x = 0.75; g.scale.setScalar(s); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI, q = grp(g, 0, 0, 0); q.rotation.y = a; const pt = ball(q, 0.48, 0.08, 0, 0.5, 0.05, 0.32, paint(0xf0b7c4)); pt.rotation.z = 0.2; } ball(g, 0, 0.12, 0, 0.2, 0.14, 0.2, paint(0xf2c53d)); for (let i = 0; i < 9; i++) { const a = i * 0.7; line(g, [0, 0.1, 0], [0.24 * cos(a), 0.45, 0.24 * sin(a)], matte(0xfaf2d0), 0.012); ball(g, 0.24 * cos(a), 0.46, 0.24 * sin(a), 0.035, 0.035, 0.035, paint(0xe0a020)); } };
  bloom(0.05, 3.08, 0.05, 1.05);
  const fruit = grp(p, 0.98, 2.42, 0.14); ball(fruit, 0, 0, 0, 0.26, 0.3, 0.26, paint(0xc8453a)); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI; ball(fruit, 0.13 * cos(a), -0.27, 0.13 * sin(a), 0.11, 0.025, 0.05, leafM).rotation.y = -a; }
  return { flower: [0.05, 3.3, 0.3], fruit: [0.98, 2.42, 0.4] };
}
export function fernOne(p) { fern(p, 0, 0.05, 0, 1.3, 0.2); ball(p, 0, 0.05, 0, 0.6, 0.12, 0.5, matte(0x6b5138, { roughness: 1 })); return {}; }
