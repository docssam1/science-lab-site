// 중등 1-1 3단원 「열」 교재 그림용 3D 부품(모닥불, 삼각 플라스크, 뚝배기와 냄비, 바이메탈, 고리와 구, 레일, 전봇대, 다리 등).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal } from './parts.js';
import { ball, seed, cloud, steam } from './parts-water.js';
import { tr, od, flat, N } from './parts-s52-u02.js';
import { fire } from './parts-s62-u02.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
export const hush = m => { m.userData.noShadow = true; return m; };
export const DS = THREE.DoubleSide;

// 2차원 모양을 두께 d로 밀어낸 판
export function prism(p, pts, d, mat, x = 0, y = 0, z = 0) {
  const s = new THREE.Shape(); pts.forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); s.closePath();
  return mesh(p, new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), mat, x, y, z - d / 2);
}

// 삼각 플라스크. level은 액체 높이(0~1.3)
export function flask(p, x, y, z, { level = 1.0, color = 0xe9a56a, opacity = 0.7 } = {}) {
  const g = grp(p, x, y, z);
  const R = v => v <= 0.12 ? 0.86 : v >= 1.5 ? 0.3 : 0.86 - (v - 0.12) / 1.38 * 0.56;
  od(lathe(g, [[0, 0.02], [0.8, 0.02], [0.9, 0.12], [0.86, 0.2], [0.3, 1.55], [0.3, 2.05], [0.36, 2.1]], tr(0xbfdbe6, 0.28, { side: DS }), 0, 0, 0, 64), 6);
  od(torus(g, 0.35, 0.035, tr(0x86b7cc, 0.95), 0, 2.1, 0), 7).rotation.x = H;
  od(torus(g, 0.86, 0.03, tr(0x86b7cc, 0.9), 0, 0.09, 0), 7).rotation.x = H;
  for (const k of [-1, 1]) od(line(g, [k * 0.88, 0.14, 0], [k * 0.3, 1.55, 0], tr(0x86b7cc, 0.75), 0.018), 7);
  if (level > 0) { const prof = [[0, 0.07]]; for (let v = 0.1; v < level; v += 0.1) prof.push([R(v) - 0.05, v]); prof.push([R(level) - 0.05, level], [0, level]); od(lathe(g, prof, tr(color, opacity), 0, 0, 0, 64), 4); od(torus(g, R(level) - 0.06, 0.018, tr(0xffffff, 0.8), 0, level, 0), 5).rotation.x = H; }
  return g;
}

// 모닥불: 돌 테두리, 장작, 불꽃
export function campfire(p, x, y, z, s = 1, { lit = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  N(13, i => { const a = i * 2 * PI / 13, m = ball(g, 0.98 * cos(a), 0.12, 0.98 * sin(a), 0.22, 0.16, 0.2, matte([0x8d877f, 0x77736d, 0xa39d93][i % 3], { flatShading: true })); m.rotation.set(seed(i), a, seed(i + 3)); });
  cyl(g, 0.9, 0.9, 0.05, matte(0x3b322b), 0, 0.03, 0);
  N(6, i => { const a = i * PI / 3 + 0.3, l = grp(g, 0.34 * cos(a), 0.27, 0.34 * sin(a)); l.rotation.y = -a; l.rotation.z = 0.36; cyl(l, 0.12, 0.13, 0.95, matte(0x6b4a2e, { roughness: 0.95 }), 0.04, 0, 0, 14).rotation.z = H; cyl(l, 0.115, 0.115, 0.02, matte(0xd9b27c), 0.53, 0, 0, 14).rotation.z = H; cyl(l, 0.05, 0.05, 0.022, matte(0x9a6a45), 0.54, 0, 0, 10).rotation.z = H; });
  N(16, i => ball(g, (seed(i + 4) - 0.5) * 0.9, 0.1, (seed(i + 14) - 0.5) * 0.9, 0.07, 0.04, 0.06, flat([0xd8431f, 0xf28a2e, 0x5a2a1c][i % 3])));
  if (lit) { fire(g, 0, 0.15, 0.05, 1.45, { glow: 0.5, wide: 0.62, n: 6 }); fire(g, -0.3, 0.14, 0.18, 0.95, { glow: 0, wide: 0.55, n: 8, lean: 0.16 }); fire(g, 0.32, 0.14, 0.14, 1.05, { glow: 0, wide: 0.55, n: 8, lean: -0.14 }); }
  return g;
}
// 삼발이에 건 냄비
export function tripodPot(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = metal(0x4a4a48, { roughness: 0.5 });
  for (const a of [0.55, 2.6, 4.5]) line(g, [1.45 * cos(a), 0, 1.45 * sin(a)], [0, 3.5, 0], m, 0.055);
  ball(g, 0, 3.5, 0, 0.12, 0.12, 0.12, m); line(g, [0, 3.45, 0], [0, 2.62, 0], m, 0.02);
  torus(g, 0.62, 0.028, m, 0, 2.02, 0).scale.y = 0.95;
  lathe(g, [[0, 1.45], [0.4, 1.47], [0.62, 1.66], [0.66, 2.0], [0.7, 2.04]], metal(0x34383c, { roughness: 0.45, side: DS }), 0, 0, 0);
  cyl(g, 0.68, 0.68, 0.07, metal(0x55595d, { roughness: 0.4 }), 0, 2.07, 0); ball(g, 0, 2.17, 0, 0.12, 0.08, 0.12, matte(0x2a2a28));
  steam(g, 0.45, 2.15, 0.1, 9, 0.8, 0xd8d8d8);
  return g;
}
// 불 쪽으로 편 손(손바닥이 -x를 향함). 손목에서 +x 쪽으로 팔
export function warmHand(p, x, y, z, { sleeve = 0x3f6f9f, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const k = matte(0xf3cda6, { roughness: 0.6 });
  const palm = ball(g, 0, 0, 0, 0.17, 0.34, 0.3, k); palm.rotation.z = -0.25;
  for (let i = 0; i < 4; i++) { const zz = -0.2 + i * 0.135, l = [0.36, 0.45, 0.47, 0.38][i]; tube(g, [[0.02, 0.22, zz], [-0.07, 0.22 + l * 0.6, zz * 1.06], [-0.14, 0.22 + l, zz * 1.14]], 0.064, k, { n: 24 }); ball(g, -0.14, 0.22 + l, zz * 1.14, 0.062, 0.062, 0.062, k); }
  tube(g, [[0.04, -0.06, 0.24], [-0.04, 0.12, 0.4], [-0.11, 0.3, 0.45]], 0.075, k, { n: 24 }); ball(g, -0.11, 0.3, 0.45, 0.073, 0.073, 0.073, k);
  tube(g, [[0.04, -0.2, 0], [0.3, -0.45, 0], [0.55, -0.62, 0]], 0.17, k);
  tube(g, [[0.45, -0.56, 0], [1.1, -0.95, 0], [1.8, -1.12, 0]], 0.25, matte(sleeve)); ball(g, 0.45, -0.56, 0, 0.255, 0.255, 0.255, matte(sleeve));
  return g;
}

// 뚝배기와 양은 냄비(같은 크기). 속에 끓는 국
const soup = (g, r, y) => { cyl(g, r, r, 0.04, matte(0xc8702c, { roughness: 0.35 }), 0, y, 0); N(9, i => { const a = i * 2.4, k = 0.2 + seed(i) * (r - 0.45); box(g, 0.26, 0.12, 0.26, matte(0xf7f1df), k * cos(a), y + 0.04, k * sin(a), 0.03).rotation.y = a; }); N(12, i => { const a = i * 1.7 + 1, k = seed(i + 20) * (r - 0.2); ball(g, k * cos(a), y + 0.05, k * sin(a), 0.09, 0.03, 0.06, matte(i % 3 ? 0x4f8f3a : 0xd2483a)); }); N(16, i => { const a = i * 2.9, k = seed(i + 40) * (r - 0.12); od(ball(g, k * cos(a), y + 0.03, k * sin(a), 0.05 + 0.04 * seed(i), 0.04, 0.05 + 0.04 * seed(i), tr(0xffe2b0, 0.75)), 3); }); };
export function ttukbaegi(p, x, y, z) {
  const g = grp(p, x, y, z), c = paint(0x3d2b22, { roughness: 0.5, clearcoat: 0.55, side: DS });
  lathe(g, [[0, 0.04], [1.0, 0.04], [1.08, 0.16], [1.42, 0.6], [1.52, 1.25], [1.6, 1.42], [1.58, 1.52], [1.42, 1.54], [1.3, 1.46], [1.26, 1.2], [1.1, 0.45], [0, 0.35]], c);
  lathe(g, [[0, 0], [1.0, 0], [1.04, 0.14]], matte(0x8a6448));
  soup(g, 1.29, 1.3); steam(g, -0.1, 1.55, 0, 12, 1.15, 0xcfc4b8);
  return g;
}
export function yangeun(p, x, y, z) {
  const g = grp(p, x, y, z), c = metal(0xe2b23c, { roughness: 0.3, side: DS });
  lathe(g, [[0, 0.04], [1.34, 0.04], [1.44, 0.14], [1.5, 1.5], [1.58, 1.54], [1.55, 1.58], [1.47, 1.54], [1.44, 1.5], [1.39, 0.18], [0, 0.1]], c);
  torus(g, 1.56, 0.03, metal(0xf0cd6a), 0, 1.54, 0).rotation.x = H;
  for (const s of [-1, 1]) { tube(g, [[s * 1.48, 1.22, -0.42], [s * 1.98, 1.28, -0.34], [s * 2.06, 1.28, 0.34], [s * 1.48, 1.22, 0.42]], 0.07, c, { n: 60 }); for (const q of [-0.42, 0.42]) ball(g, s * 1.5, 1.22, q, 0.08, 0.08, 0.08, metal(0xb98d2c)); }
  soup(g, 1.39, 1.28); steam(g, -0.1, 1.55, 0, 12, 1.15, 0xcfc4b8);
  return g;
}

// 바이메탈 띠. 왼쪽 끝이 (0,0), 길이 L, 휨 k(+면 위로). 위는 놋쇠(많이 늘어남), 아래는 철
// wave는 S자로 구불거리는 깊이, top·bottom은 두 금속의 색
export function bimetal(p, x, y, z, { k = 0, L = 3.6, t = 0.11, d = 0.55, wave = 0, top = 0xd6a93c, bottom = 0x77818c } = {}) {
  const g = grp(p, x, y, z);
  const pt = (s, o) => { if (Math.abs(k) < 1e-4) return [s, o + wave * sin(s / L * 2 * PI)]; const R = 1 / k, a = s * k; return [(R - o) * sin(a), R - (R - o) * cos(a)]; };
  const band = (o0, o1, mat) => prism(g, [...N(41, i => pt(L * i / 40, o0)), ...N(41, i => pt(L * (40 - i) / 40, o1))], d, mat);
  band(0.004, t, metal(top, { roughness: 0.3 })); band(-t, -0.004, metal(bottom, { roughness: 0.36 }));
  const e = pt(L, 0), m = pt(L * 0.55, t), n = pt(L * 0.55, -t);
  return { tip: [x + e[0], y + e[1], z + d / 2], brass: [x + m[0], y + m[1], z + d / 2], iron: [x + n[0], y + n[1], z + d / 2], end: [e[0], e[1]], pt };
}
// 알코올램프 대신 쓰는 낮은 버너(불꽃 바닥 높이를 돌려준다)
export function burner(p, x, y, z, { lit = true, h = 1.0 } = {}) {
  const g = grp(p, x, y, z);
  od(lathe(g, [[0, 0.02], [0.55, 0.04], [0.68, 0.3], [0.52, 0.62], [0.22, 0.72], [0.22, 0.8]], tr(0xbfdbe6, 0.4, { side: DS })), 5);
  od(lathe(g, [[0, 0.07], [0.52, 0.09], [0.62, 0.3], [0.54, 0.42], [0, 0.42]], tr(0x8fc7c0, 0.55)), 3);
  cyl(g, 0.2, 0.22, 0.22, metal(0xc9a45c), 0, 0.86, 0); line(g, [0, 0.3, 0], [0, 1.1, 0], matte(0xe8e2d4), 0.045);
  if (lit) fire(g, 0, 1.04, 0.03, h, { glow: 0.45 });
  return g;
}

// 고리 쥠대와 쇠구슬 스탠드
export function ringStand(p, y) {
  const m = metal(0xaab3bd, { roughness: 0.3 });
  box(p, 1.5, 0.18, 1.3, paint(0x2c333c), -2.3, 0.09, -0.1, 0.06); cyl(p, 0.075, 0.075, y + 0.5, m, -2.3, (y + 0.5) / 2, -0.1);
  box(p, 0.3, 0.3, 0.3, paint(0x2c333c), -2.3, y, -0.1, 0.06);
  line(p, [-2.15, y, 0], [-0.68, y, 0], m, 0.055); cyl(p, 0.1, 0.1, 0.8, paint(0x8a5a35), -1.35, y, 0).rotation.z = H;
  torus(p, 0.66, 0.07, metal(0x9aa3ad, { roughness: 0.25 }), 0, y, 0).rotation.x = H;
}
// 쇠구슬과 사슬. top은 손잡이 높이
export function chainBall(p, x, y, z, r, top, { color = 0x8d98a4, handle = true } = {}) {
  ball(p, x, y, z, r, r, r, metal(color, { roughness: 0.24 }));
  torus(p, 0.09, 0.03, metal(), x, y + r + 0.07, z);
  for (let yy = y + r + 0.22, i = 0; yy < top; yy += 0.16, i++) { const l = torus(p, 0.085, 0.022, metal(0xb4bec9), x, yy, z); l.scale.y = 1.25; l.rotation.y = i % 2 ? H : 0; }
  if (handle) { torus(p, 0.14, 0.04, metal(), x, top + 0.14, z); cyl(p, 0.11, 0.11, 0.8, paint(0x8a5a35), x, top + 0.36, z).rotation.z = H; }
}

// 레일 한 토막(길이 len, x0에서 +x 쪽). 단면은 I 모양
export function rail(p, x0, len, z, y = 0.42) {
  const m = metal(0x8b9097, { roughness: 0.38 }), x = x0 + len / 2;
  box(p, len, 0.09, 0.5, m, x, y + 0.045, z, 0.015); box(p, len, 0.34, 0.11, m, x, y + 0.26, z, 0.01); box(p, len, 0.17, 0.28, metal(0xc3c9d0, { roughness: 0.2 }), x, y + 0.52, z, 0.05);
  return y + 0.6;
}
export function railScene(p, gap) {
  box(p, 8.4, 0.2, 3.8, matte(0x8f887c), 0, 0.02, 0, 0.06);
  N(700, i => { const m = ball(p, (seed(i) - 0.5) * 8.2, 0.13, (seed(i + 900) - 0.5) * 3.6, 0.09 + 0.05 * seed(i + 2), 0.06, 0.08, matte([0x9a9388, 0x77716a, 0xb3aca0][i % 3], { flatShading: true })); m.rotation.y = i; });
  for (let i = -4; i <= 4; i++) box(p, 0.5, 0.24, 3.2, matte(0x6b4a2e, { roughness: 0.9 }), i * 0.95 + (i ? 0 : 0), 0.3, 0, 0.04);
  let top = 0;
  for (const z of [-0.95, 0.95]) {
    top = rail(p, -4.3, 4.3 - gap / 2, z); rail(p, gap / 2, 4.3 - gap / 2, z);
    for (const s of [-1, 1]) for (let i = -4; i <= 4; i++) box(p, 0.2, 0.06, 0.14, paint(0x4a4038), i * 0.95, 0.52, z + s * 0.3, 0.02);
    for (const s of [-1, 1]) { box(p, 1.25, 0.22, 0.07, paint(0x5b4a3e), 0, 0.68, z + s * 0.1, 0.02); for (const bx of [-0.46, -0.24, 0.24, 0.46]) cyl(p, 0.055, 0.055, 0.07, metal(0xc4ccd4), bx, 0.68, z + s * 0.16, 12).rotation.x = H; }
  }
  return { gap: [0, top, 0.95], gapL: [-gap / 2, top, 0.95], gapR: [gap / 2, top, 0.95], rail: [-2.6, top, 0.95], rail2: [2.6, top, 0.95], sleeper: [2.85, 0.45, 1.5] };
}
// 다리 윗면의 톱니 이음매. gap: 벌어진 틈
export function jointScene(p, gap) {
  const steel = metal(0x8b929b, { roughness: 0.4 }), road = matte(0x4c4f55, { roughness: 0.95 }), conc = matte(0xc9c5bc);
  for (const s of [-1, 1]) {
    box(p, 2.6, 0.7, 4.2, conc, s * (2.1 + gap / 2), 0.35, 0, 0.04); box(p, 2.2, 0.16, 4.2, road, s * (2.3 + gap / 2), 0.78, 0, 0.02);
    box(p, 0.55, 0.18, 4.2, steel, s * (0.93 + gap / 2), 0.79, 0, 0.02);
    N(12, i => cyl(p, 0.07, 0.07, 0.05, metal(0x4a4f55), s * (0.98 + gap / 2), 0.9, -1.93 + i * 0.35, 12));
    N(6, i => box(p, 0.64, 0.18, 0.33, steel, s * (gap / 2 + 0.36 - 0.01), 0.79, -1.83 + i * 0.7 + (s > 0 ? 0.35 : 0), 0.02));
    box(p, 2.2, 0.012, 0.13, matte(0xf2c53d), s * (2.3 + gap / 2), 0.868, 0, 0.002);
    box(p, 2.2, 0.012, 0.1, matte(0xf4f4ee), s * (2.3 + gap / 2), 0.868, -1.7, 0.002);
    box(p, 0.9, 0.9, 3.6, matte(0xaaa69d), s * (2.9 + gap / 2), -0.4, 0, 0.05);
  }
  box(p, gap + 1.5, 0.1, 4.1, matte(0x23262b), 0, 0.45, 0, 0.01);
  return { gap: [0, 0.9, 1.55], gapL: [-gap / 2, 0.9, 2.1], gapR: [gap / 2, 0.9, 2.1], teeth: [0.1, 0.9, -0.4], deck: [-2.5, 0.87, 1.0] };
}
// 전봇대와 전깃줄. sag: 처진 깊이
export function poles(p, sag) {
  const conc = matte(0xb8b4ab), Ht = 4.6;
  for (const s of [-1, 1]) { cyl(p, 0.13, 0.2, Ht + 0.3, conc, s * 4.2, (Ht + 0.3) / 2, 0, 20); for (const [y, w] of [[Ht, 1.5], [Ht - 0.45, 1.2]]) { box(p, 0.14, 0.12, w, paint(0x6d757f), s * 4.2, y, 0, 0.02); for (const k of [-1, 1]) cyl(p, 0.07, 0.09, 0.18, paint(0xf4f1ea), s * 4.2, y + 0.14, k * w * 0.44, 16); } cyl(p, 0.26, 0.26, 0.6, paint(0x8d959f), s * 4.2 + s * 0.3, Ht - 1.4, 0); }
  for (const [y, z] of [[Ht + 0.22, -0.66], [Ht + 0.22, 0.66], [Ht - 0.23, 0.53]]) tube(p, N(25, i => { const u = i / 24 * 2 - 1; return [u * 4.2, y - sag * (1 - u * u), z]; }), 0.028, matte(0x26241f), { n: 120 });
  return { wire: [0, Ht + 0.22 - sag, 0.66], endL: [-4.2, Ht + 0.22, 0.66], endR: [4.2, Ht + 0.22, 0.66], line: [0, Ht + 0.22, 0.66], pole: [-4.2, 2.0, 0.2] };
}
// 교각 위의 긴 다리(상판 사이에 이음매 틈)
export function bridge(p, x, y, z, s = 1, { spans = 4, L = 2.6 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const red = paint(0xb8543a), conc = matte(0xc9c5bc), w = spans * L;
  N(spans, i => { const cx = -w / 2 + L * (i + 0.5); box(g, L - 0.09, 0.2, 1.0, matte(0x55595f), cx, 1.55, 0, 0.02); box(g, L - 0.09, 0.14, 0.06, red, cx, 1.4, 0.48, 0.01);
    const arc = N(13, k => [cx - L / 2 + 0.08 + (L - 0.16) * k / 12, 1.62 + 0.75 * sin(PI * k / 12), 0.46]); for (const zz of [0.46, -0.46]) tube(g, arc.map(q => [q[0], q[1], zz]), 0.045, red, { n: 40 });
    for (let k = 2; k <= 10; k += 2) for (const zz of [0.46, -0.46]) line(g, [arc[k][0], 1.62, zz], [arc[k][0], arc[k][1], zz], red, 0.022); });
  N(spans + 1, i => { const cx = -w / 2 + L * i; box(g, 0.36, 1.45, 0.85, conc, cx, 0.72, 0, 0.08); box(g, 0.55, 0.14, 1.1, conc, cx, 1.42, 0, 0.03); });
  return { joint: [x, y + 1.66 * s, z + 0.5 * s], joint2: [x + L * s, y + 1.66 * s, z + 0.5 * s] };
}
// 파도가 있는 바다 면
export function sea(p, x, y, z, w, d, color = 0x3f8fbf, amp = 0.045) {
  const m = mesh(p, new THREE.PlaneGeometry(w, d, 160, 100), new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 0.6, side: DS }), x, y, z); m.rotation.x = -H;
  const a = m.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, amp * sin(a.getX(i) * 2.3 + a.getY(i) * 4.1) + amp * 0.7 * sin(a.getX(i) * 5.7 - a.getY(i) * 2.2)); m.geometry.computeVertexNormals(); return hush(m);
}
