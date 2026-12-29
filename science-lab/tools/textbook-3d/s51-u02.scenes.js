// 5-1 2단원 「빛의 성질」 교재 그림에 쓰는 3D 장면. node tools/textbook-3d/render.mjs s51-u02
// 빛줄기의 방향은 모두 parts-s51-u02.js의 bounce·snell·traceLens로 계산한다.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, tube, line, paint, matte, metal, lathe } from './parts.js';
import { ball, seed } from './parts-water.js';
import { child, house, tree, land, fbm, ss, mix, N, L as LC } from './parts-land.js';
import { microscope } from './parts-life.js';
import * as K from './parts-s51-u02.js';
const { beam, spot, laser, flashlight, cone, sign, mirror, mirrorOf, duck, flat, clear, RED, SUN } = K, PI = Math.PI, H = PI / 2, { sin, cos, tan, asin, atan2 } = Math, deg = PI / 180;

const one = (build, o = {}) => ({ elev: 0.5, turn: -0.25, px: 230, view: [5, 5], look: [0, 0.7, 0], ground: 0.2, ...o, build });

// ── 물체를 보려면
const darkBox = (p, on) => {
  const m = matte(0x4a4038, { side: THREE.DoubleSide }), out = matte(0xb98f5e), W = 4, h = 2.7, d = 1.9;
  box(p, W, 0.1, d, out, 0, 0.05, 0, 0.01); box(p, W, h, 0.08, m, 0, h / 2, -d / 2, 0.01); box(p, 2.35, 0.1, d, out, -0.825, h, 0, 0.01); box(p, 0.85, 0.1, d, out, 1.575, h, 0, 0.01); box(p, 0.1, h, d, out, W / 2, h / 2, 0, 0.01);
  box(p, 0.1, 1.25, d, out, -W / 2, 0.62, 0, 0.01); box(p, 0.1, 1.05, d, out, -W / 2, h - 0.52, 0, 0.01); box(p, W - 0.2, 0.02, d - 0.1, m, 0, 0.11, 0, 0.005);
  duck(p, 0.55, 0.12, 0, 0.92, { ry: PI });
  const f = flashlight(p, 0.75, h + 0.28, 0, -H, { on }); f.position.x = 0.72;
  if (on) { cone(p, [0.72, h + 0.2, 0], [0.62, 0.95, 0], 0.3, 0.62, { opacity: 0.34 }); beam(p, [[0.72, h + 0.1, 0.6], [0.3, 1.5, 0.6], [-2.7, 1.42, 0.6]], { color: SUN, r: 0.04, heads: [[0, 0.55], [1, 0.45], [1, 0.97]] }); }
  else { const v = mesh(p, new THREE.PlaneGeometry(W - 0.12, h - 0.12), flat(0x15120f, { transparent: true, opacity: 0.86, depthWrite: false }), 0, h / 2, d / 2 - 0.02); v.userData.noShadow = true; v.renderOrder = 20; }
  return { eye: [-2.85, 1.42, 0.6], lamp: [0.72, h + 1.4, 0], toy: [0.55, 0.9, 0.6], hole: [-2, 1.42, d / 2] };
};
const lampOn = (p, x, y, z, on = true) => { line(p, [x, y + 0.75, z], [x, y + 1.7, z], matte(0x2f3a36), 0.03); lathe(p, [[0.12, 0.75], [0.2, 0.62], [0.72, 0.02], [0.76, 0]], paint(0x2f6b4a, { side: THREE.DoubleSide }), x, y, z); ball(p, x, y + 0.08, z, 0.27, 0.29, 0.27, on ? flat(0xffdf6e) : paint(0xe4e0d4)); };
// kind: 빛이 나아가는 길. 'a' 전등→사과→눈, 'b' 눈→사과, 'c' 전등→눈→사과
const see = (p, kind) => {
  lampOn(p, -1.5, 3.0, 0, true); box(p, 2.2, 0.12, 1.4, matte(0xdba765), 0, 1.12, 0, 0.03); for (const x of [-0.95, 0.95]) for (const z of [-0.55, 0.55]) box(p, 0.12, 1.1, 0.12, matte(0xb97f45), x, 0.55, z, 0.02);
  K.apple(p, 0, 1.18, 0, 0.72); const e = [2.12, 2.28, 0.1]; child(p, 2.6, 0, { turn: -H, shirt: 0xe08a3c, head: [0, 2.24, 0.05], tilt: 0.12 });
  const l = [-1.32, 2.86, 0.15], a = [0.05, 1.95, 0.5], o = { color: SUN, r: 0.045 }, ey = [e[0], e[1], 0.5];
  if (kind === 'a') { beam(p, [l, a], { ...o, heads: [[0, 0.55]] }); beam(p, [a, ey], { ...o, heads: [[0, 0.55]] }); }
  if (kind === 'b') beam(p, [ey, [0.42, 1.98, 0.5]], { ...o, heads: [[0, 0.9]] });
  if (kind === 'c') { beam(p, [l, ey], { ...o, heads: [[0, 0.6]] }); beam(p, [ey, [0.42, 1.98, 0.5]], { ...o, heads: [[0, 0.9]] }); }
  return { lamp: [-1.5, 3.7, 0], apple: [0, 1.5, 0.5], eye: e, r1: [-0.6, 2.4, 0.5], r2: [1.1, 2.1, 0.5] };
};

// ── 구멍 뚫린 판. mid: 가운데 판을 옆으로 옮긴 거리
const holes = (p, mid = 0, { ray = true } = {}) => {
  const y = 1.25, end = mid ? 0.24 : 3.68; box(p, 0.7, 0.62, 0.6, paint(0x5b5140), -3.75, 0.54, 0, 0.06); box(p, 0.7, 0.2, 0.6, paint(0x5b5140), -3.75, 0.13, 0, 0.04); laser(p, -3.1, y - 0.0, 0, 0); box(p, 0.5, 0.26, 0.4, paint(0x5b5140), -3.9, 0.96, 0, 0.04);
  for (const [i, x] of [-1.7, 0.3, 2.1].entries()) K.holeBoard(p, x, y, { z: i === 1 ? mid : 0 }); K.screen(p, 3.75, {});
  if (ray) { beam(p, [[-3.1, y, 0], [end, y, 0]], { heads: mid ? [[0, 0.5]] : [[0, 0.32], [0, 0.61], [0, 0.88]] }); spot(p, end - 0.02 - (mid ? 0 : 0.01), y, 0, 0.1, { rot: [0, -H, 0] }); }
  return { l: [-1.7, 2.2, 0], m: [0.3, 2.2, mid], r: [2.1, 2.2, 0], s: [3.75, 2.45, 0], laser: [-3.9, y + 0.17, 0], hole: [0.3, y, mid] };
};
const shadow = (p, { x = 0, side = false } = {}) => {
  const lp = [-3.1, 1.75, 0], xs = 2.7; box(p, 0.5, 1.45, 0.5, paint(0x5b5140), -4.1, 0.73, 0, 0.05); flashlight(p, lp[0], lp[1], 0, 0, { s: 0.9 }); K.screen(p, xs + 0.04, { w: 4.2, h: 3.6 });
  const g = grp(p); box(g, 0.7, 0.75, 0.7, matte(0xdba765), x, 0.375, 0, 0.03); duck(g, x, 0.75, 0, 0.8, { ry: side ? 0 : H }); K.shadowOn(p, g, lp, xs - 0.01, { floor: 0.14 });
  for (const [a, b] of [[2.35, 0.75], [1.0, -0.75]]) { const t = (xs - lp[0]) / (0 - lp[0]); beam(p, [lp, [xs - 0.03, lp[1] + (a - lp[1]) * t, b * t]], { color: SUN, r: 0.022, opacity: 0.9, heads: [[0, 0.35]] }); }
  return { lamp: [-3.9, 2.0, 0], toy: [x, 1.9, 0], sh: [xs, 2.6, 0.9], scr: [xs, 3.65, 0] };
};

// ── 거울에서 반사. 종이 위(가로·세로 = x·z). a: 거울면에 곧게 세운 선에서 잰 각
const mirZ = -1.25;
const mirLab = (p, a, { out = true, picks = null } = {}) => {
  const c = grp(p); box(c, 5.4, 0.04, 3.6, matte(0xfdfcf6), 0, 0.02, 0.55, 0.01); const d = [sin(a * deg), -cos(a * deg)], r = K.bounce(d, [0, 1]), Lin = 2.35, Lout = 2.75, y = 0.2, P = (v, k) => [v[0] * k, y, mirZ + v[1] * k];
  const s = [-d[0] * Lin, mirZ - d[1] * Lin]; laser(c, s[0], y, s[1], atan2(d[1], d[0]), { plane: 'xz' });
  const M = mirror(p, 0, 0.72, mirZ, 3.4, 1.15, { stand: true }); mirrorOf(p, c, M, { tint: 0.9 });
  beam(p, [[s[0], y, s[1]], [0, y, mirZ + 0.03]], { heads: [[0, 0.55]] }); if (out) beam(p, [[0, y, mirZ + 0.03], P(r, Lout)], { heads: [[0, 0.5], [0, 0.98]] });
  const at = { hit: [0, y, mirZ], end: P(r, Lout), mir: [1.4, 1.2, mirZ], las: [s[0], y, s[1]] };
  if (picks) picks.forEach((b, i) => { const v = [sin(b * deg), cos(b * deg)]; beam(p, [[v[0] * 0.18, y, mirZ + 0.03 + v[1] * 0.18], P(v, 2.35)], { color: 0x5b6b7a, r: 0.026, dash: 0.13, heads: [[0, 1]] }); at['p' + i] = P(v, 2.72); });
  return at;
};
// 거울로 뒤쪽 물체 보기
const mirBack = p => {
  const e = [0.36, 2.26], o = [-2.75, 3.2], mx = 3.1, ey = 2 * mx - e[0], hy = o[1] + (e[1] - o[1]) * (mx - o[0]) / (ey - o[0]);
  box(p, 1.5, 0.12, 0.9, matte(0xb97f45), -2.85, 2.55, 0, 0.03); for (const x of [-3.4, -2.3]) box(p, 0.1, 2.5, 0.1, matte(0xb97f45), x, 1.25, 0, 0.02); duck(p, -2.95, 2.61, 0, 0.72);
  child(p, 0, 0, { turn: H, shirt: 0x2f8f86, head: [0, 2.26, 0.0] }); box(p, 0.14, 3.7, 2.2, matte(0xefe6d2), mx + 0.16, 1.85, 0, 0.02); mirror(p, mx, 2.35, 0, 1.6, 1.7, { ry: -H });
  const z = 0.55; beam(p, [[o[0] + 0.45, o[1] + (hy - o[1]) * 0.45 / (mx - o[0]), z], [mx - 0.03, hy, z], [e[0] + 0.05, e[1], z]], { color: SUN, r: 0.042, heads: [[0, 0.35], [0, 0.75], [1, 0.5]] });
  return { toy: [-2.95, 3.4, 0], hit: [mx, hy, z], eye: [e[0], e[1], z], mir: [mx, 3.2, 0.8] };
};
const kid = (p, z, o = {}) => child(p, 0, z, { turn: PI, shirt: 0xd8573c, hands: [[-0.62, 2.55, 0.25], [0.5, 1.0, 0.1]], elbows: [[-0.62, 1.75, 0.1], [0.42, 1.3, 0.05]], ...o });

// ── 물과 공기의 경계. 수조 안 물 높이 wl
const WL = 1.75, TK = { w: 5.2, h: 3.0, d: 1.3, level: 1.71 };
// dir 'down' 공기→물, 'up' 물→공기, a: 수면에 곧게 세운 선에서 잰 각(공기 쪽 또는 물 쪽)
const tankRay = (p, a, { dir = 'down', picks = null } = {}) => {
  K.tank(p, TK); const z = 0.7, r = a * deg, at = { top: [0, WL, z] };
  if (dir === 'down') {
    const d = [sin(r), -cos(r)], q = K.snell(d, [0, 1], 1, K.N_WATER), Lin = 2.05, s = [-d[0] * Lin, WL - d[1] * Lin], k = (WL - 0.06) / -q[1]; laser(p, s[0], s[1], z, atan2(d[1], d[0]));
    beam(p, [[s[0], s[1], z], [0, WL, z]], { heads: [[0, 0.6]] }); if (!picks) beam(p, [[0, WL, z], [q[0] * k, 0.06, z]], { heads: [[0, 0.6]] });
    Object.assign(at, { air: [d[0] * -1.0, WL - d[1] * 1.0, z], wat: [q[0] * k * 0.6, WL + q[1] * k * 0.6, z] });
    if (picks) picks.forEach((b, i) => { const v = [sin(b * deg), -cos(b * deg)], m = Math.min(1.62 / -v[1], 2.3); beam(p, [[v[0] * 0.12, WL + v[1] * 0.12, z], [v[0] * m, WL + v[1] * m, z]], { color: 0x24465e, r: 0.026, dash: 0.13, heads: [[0, 1]] }); at['p' + i] = [v[0] * (m + 0.32), WL + v[1] * (m + 0.32), z]; });
  } else {
    const d = [sin(r), cos(r)], q = K.snell(d, [0, 1], K.N_WATER, 1), k = (WL - 0.0) / d[1], b = [-d[0] * k, 0], a0 = K.snell([-d[0], -d[1]], [0, -1], K.N_WATER, 1), Lb = 0.55, s = [b[0] + a0[0] * Lb, a0[1] * Lb], Lo = 2.0;
    laser(p, s[0], s[1], z, atan2(-a0[1], -a0[0]), { s: 0.9 }); beam(p, [[s[0], s[1], z], [b[0], b[1], z], [0, WL, z], [q[0] * Lo, WL + q[1] * Lo, z]], { heads: [[1, 0.55], [2, 0.5], [2, 0.98]] });
    Object.assign(at, { wat: [b[0] / 2, WL / 2, z], air: [q[0] * 1.2, WL + q[1] * 1.2, z] });
  }
  return at;
};
// 물속 동전이 떠 보이는 까닭
const coinWhy = p => {
  K.tank(p, TK); const z = 0.72, cx = -1.0, t = 30 * deg, q = K.snell([sin(t), cos(t)], [0, 1], K.N_WATER, 1), y0 = 0.18, d = WL - y0, hx = cx + d * tan(t), ap = (hx - cx) / (q[0] / q[1]), Lo = 1.75, e = [hx + q[0] * Lo, WL + q[1] * Lo];
  const c = (y, o) => { const m = cyl(p, 0.4, 0.4, 0.1, o < 1 ? flat(0xd2a54a, { transparent: true, opacity: o, depthWrite: false }) : metal(0xd2a54a, { metalness: 0.6 }), cx, y, 0.45); if (o < 1) { m.renderOrder = 10; m.userData.noShadow = true; } }; c(0.12, 1); c(WL - ap, 0.45);
  beam(p, [[cx, y0, z], [hx, WL, z], [e[0], e[1], z]], { color: SUN, r: 0.04, heads: [[0, 0.55], [1, 0.55]] }); beam(p, [[hx, WL, z], [cx, WL - ap, z]], { color: 0x24465e, r: 0.022, dash: 0.12 });
  return { real: [cx - 0.35, 0.14, z], seem: [cx - 0.38, WL - ap, z], eye: [e[0], e[1], z], top: [hx, WL, z] };
};
const E1 = 0.55, coinBowl = (p, wet) => K.bowl(p, E1, { R: 1.7, r: 1.45, h: 1.35, level: wet ? 1.08 : 0, inside: g => K.coin(g, 0, 0, 0.13, 0.36) });
const E2 = 0.62, stick = (p, wet) => {
  const A = [-0.95, 0.06, 0.15], B = [2.35, 2.75, -0.75], m = matte(0xc0854a), lv = 0.95; let top = null;
  K.bowl(p, E2, { R: 1.7, r: 1.45, h: 1.35, level: wet ? lv : 0, inside: g => { const t = wet ? (lv - A[1]) / (B[1] - 0.12 - A[1]) : 1, e = A.map((v, i) => v + ((i === 1 ? B[1] - 0.12 : B[i]) - v) * t); line(g, A, e, m, 0.085); top = [e[0], e[1] + 0.12, e[2]]; } });
  if (wet) line(p, top, B, m, 0.085); ball(p, ...B, 0.085, 0.085, 0.085, m); return { bend: top };
};

// ── 렌즈
const CV = K.lensShape('convex', { half: 1.05, R: 2.1, mid: 0.12 }), CC = K.lensShape('concave', { half: 1.05, R: 2.1, mid: 0.16 });
// 위에서 본 모습: 종이 위에 세운 렌즈. 면 (x, y) → 바닥 (x, -z)
const lensLab = (p, L, { ys = [0.62, 0, -0.62], xb = 2.3, out = true, picks = false } = {}) => {
  box(p, 7.2, 0.04, 3.3, matte(0xfdfcf6), -0.45, 0.02, 0, 0.01); const g = grp(p, 0, 0.05, 0); g.rotation.x = -H; if (L) K.lensMesh(g, L, { depth: 0.5 }); const at = { lens: [0, 0.5, -1.05] };
  box(p, 0.95, 0.42, 1.9, paint(0x35463f), -3.45, 0.25, 0, 0.08);
  ys.forEach((y, i) => { const c = cyl(p, 0.11, 0.11, 0.2, metal(0xd9b45a), -2.9, 0.26, -y); c.rotation.z = H; const t = L ? K.traceLens(L, y, -2.8, xb) : { pts: [[-2.8, y], [xb, y]] }, w = t.pts.map(q => [q[0], 0.26, -q[1]]); if (out) beam(p, w, { heads: L ? [[0, 0.5], [2, 0.55]] : [[0, 0.3], [0, 0.75]], top: true, r: 0.03 }); else beam(p, w.slice(0, 2), { heads: [[0, 0.5]], top: true, r: 0.03 }); at['e' + i] = w[w.length - 1]; });
  return at;
};
const lensPair = (p, kind) => { K.roundLens(p, kind, { half: 1.15, R: kind === 'convex' ? 1.75 : 1.9, mid: kind === 'convex' ? 0.12 : 0.16, x: -1.5, y: 1.25, ry: kind === 'convex' ? 0.55 : 0.2 }); const g = grp(p, 1.35, 1.25, 0); K.lensMesh(g, K.lensShape(kind, { half: 1.15, R: kind === 'convex' ? 1.75 : 1.9, mid: kind === 'convex' ? 0.12 : 0.16 }), { depth: 0.02, opacity: 0.8 }); return { mid: [1.35, 1.25, 0], edge: [1.35, 2.35, 0], a: [-1.5, 0.1, 0], b: [1.35, 0.1, 0] }; };
const LL = K.lightLens(1.55, 1.55), LF = K.lightLens(1.55, 1.55, { step: 5, thin: 0.2 });
const beacon = (p, Q) => {
  const s = new THREE.Shape(), up = Q.outline, dn = up.slice().reverse().map(([x, y]) => [x, -y]); s.moveTo(0, -up[up.length - 1][1]); for (const q of [...dn, ...up]) s.lineTo(...q); s.lineTo(0, up[up.length - 1][1]); s.closePath();
  const m = mesh(p, new THREE.ExtrudeGeometry(s, { depth: 0.35, bevelEnabled: false }), clear(0x9fd4ea, 0.6), 0, 2, -0.35); m.userData.noShadow = true; const all = [[0, -1.55], ...dn, ...up, [0, 1.55], [0, -1.55]]; for (let i = 1; i < all.length; i++) if (Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]) > 1e-5) { const l = line(p, [all[i - 1][0], all[i - 1][1] + 2, 0.01], [all[i][0], all[i][1] + 2, 0.01], matte(0x3f8fb3), 0.016); l.userData.noShadow = true; }
  for (const y of [-1.42, -0.8, 0.0001, 0.8, 1.42]) beam(p, Q.ray(y, 3.1).map(q => [q[0], q[1] + 2, 0.05]), { color: SUN, r: 0.026, heads: [[0, 0.55], [2, 0.6]], top: true }); ball(p, -1.55, 2, 0.05, 0.16, 0.16, 0.16, flat(0xffd84f)); cyl(p, 0.1, 0.13, 1.8, metal(0x8a95a2), -1.55, 0.95, 0); return { lamp: [-1.55, 2.1, 0], lens: [0.2, 3.5, 0], out: [2.6, 2, 0] };
};

// ── 잠망경 만들기
const slits = (g, h, w) => { for (const y of [h - w / 2 - 0.1, w / 2 + 0.1]) { const l = line(g, [-w * 0.42, y - w * 0.42, 0.56], [w * 0.42, y + w * 0.42, 0.56], flat(0xd23b2f), 0.03); l.userData.noShadow = true; } };
const tubeBox = (p, { h = 4.2, w = 1.25, d = 1.1, dash = false, cut = false } = {}) => { const m = matte(0xe8d9b8), ink = flat(0x2a241c); if (!cut) { box(p, w, h, d, m, 0, h / 2, 0, 0.02); const q = [[-0.42, 0.42], [0.42, 0.42], [0.42, -0.42], [-0.42, -0.42]], y = h - w / 2 - 0.05; for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; if (dash) { const n = 6; for (let k = 0; k < n; k += 1) { const s = t => [w / 2 + 0.012, y + a[1] + (b[1] - a[1]) * t, a[0] + (b[0] - a[0]) * t]; const l = line(p, s(k / n), s((k + 0.55) / n), ink, 0.022); l.userData.noShadow = true; } } } if (!dash) { const k = box(p, 0.02, 0.84, 0.84, matte(0x3f362c), w / 2 + 0.004, y, 0, 0.005); k.userData.noShadow = true; } } };
const peri = (p, { ray = true, who = true } = {}) => {
  const P = K.periscope(p, { h: 4.4, w: 1.25 }), [a, b] = P.cy, z = 0.35, d1 = K.bounce([-1, 0], K.unit([1, -1])), d2 = K.bounce(d1, K.unit([-1, 1])); if (Math.abs(d1[0]) > 1e-9 || d1[1] > 0 || d2[0] > 0) throw new Error('잠망경 빛 방향');
  if (ray) beam(p, [[2.5, a, z], [0, a, z], [0, b, z], [-1.75, b, z]], { color: SUN, r: 0.045, heads: [[0, 0.45], [1, 0.5], [2, 0.6]] }); return { m1: [0, a, z], m2: [0, b, z], in: [2.5, a, z], eye: [-1.8, b, z] };
};

export const SCENES = {
  'open': one(p => {
    const wood = new THREE.PlaneGeometry(26, 26), c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#d9b483'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${120 + 40 * seed(i)},${78 + 30 * seed(i + 3)},40,${0.05 + 0.1 * seed(i + 9)})`; g.lineWidth = 0.6 + 2 * seed(i + 1); const y = 1024 * seed(i + 5), x = 1024 * seed(i + 7); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 90, y + 5 * seed(i), x + 190, y - 5 * seed(i + 2), x + 280, y); g.stroke(); } for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(90,55,25,.5)'; g.fillRect(0, i * 128, 1024, 2); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const f = mesh(p, wood, new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }), 0, 0, 0); f.rotation.x = -H;
    const q = grp(p); duck(q, -1.5, 0, 0.15, 1.05, { ry: -0.5 }); const M = mirror(p, -1.7, 1.55, -1.5, 3.3, 2.6, { stand: true, ry: 0.1 }); const all = grp(q); box(all, 7, 0.01, 5, matte(0xd9b483), -1.7, 0.0, 1.0, 0.001); mirrorOf(p, q, M);
    const b = grp(p, 2.55, 0, -1.1); K.bowl(b, 0.5, { R: 1.35, r: 1.12, h: 1.15, level: 0.85, inside: h => line(h, [-0.7, 0.07, 0.15], [0.35, 0.85, -0.15], matte(0xb4512e), 0.075) }); line(b, [0.35, 0.97, -0.15], [1.7, 1.97, -0.53], matte(0xb4512e), 0.075); ball(b, 1.7, 1.97, -0.53, 0.075, 0.075, 0.075, matte(0xb4512e));
    const pg = grp(p, 1.75, 0.01, 1.75); pg.rotation.y = 0.16; const lens = K.page(pg, ['빛은 곧게 나아가고', '거울에서 반사하고', '물에서 꺾여요'], { w: 3.6, h: 2.1, size: 48 }); const z = lens(0.5, 0.72, 1.55); K.magnifier(pg, 0, 0.52, 0, { r: 0.72, spin: 0.9 });
    const fl = grp(p, -3.0, 0.42, 2.35); fl.rotation.y = 0.35; flashlight(fl, 0, 0, 0, 0, { s: 0.95 }); return {};
  }, { elev: 0.5, turn: 0, view: [9.6, 6.6], look: [0, 0.75, 0.2], bleed: true, ground: 0, px: 170 }),

  'dark-off': one(p => darkBox(p, false), { elev: 0.16, turn: -0.12, view: [7, 6], look: [-0.2, 2.2, 0] }),
  'dark-on': one(p => darkBox(p, true), { elev: 0.16, turn: -0.12, view: [7, 6], look: [-0.2, 2.2, 0] }),
  'duck': one(p => { duck(p, 0, 0, 0, 1, { ry: PI + 0.35 }); }, { elev: 0.12, turn: 0, view: [3, 3], look: [0, 0.8, 0], ground: 0 }),
  'see-a': one(p => see(p, 'a'), { elev: 0.12, turn: 0, view: [7, 6], look: [0.4, 2.4, 0] }),
  'see-b': one(p => see(p, 'b'), { elev: 0.12, turn: 0, view: [7, 6], look: [0.4, 2.4, 0] }),
  'see-c': one(p => see(p, 'c'), { elev: 0.12, turn: 0, view: [7, 6], look: [0.4, 2.4, 0] }),
  'see-0': one(p => see(p, ''), { elev: 0.12, turn: 0, view: [7, 6], look: [0.4, 2.4, 0] }),
  'src-sun': one(p => { ball(p, 0, 1.4, 0, 0.85, 0.85, 0.85, flat(0xffb92e)); for (let i = 0; i < 12; i++) { const a = i * PI / 6; line(p, [1.08 * cos(a), 1.4 + 1.08 * sin(a), 0], [(i % 2 ? 1.3 : 1.45) * cos(a), 1.4 + (i % 2 ? 1.3 : 1.45) * sin(a), 0], flat(0xf59a1b), 0.055); } }, { elev: 0, turn: 0, view: [4, 4], look: [0, 1.4, 0], ground: 0 }),
  'src-lamp': one(p => { cyl(p, 0.75, 0.85, 0.16, paint(0x2f6b4a), 0, 0.08, 0); tube(p, [[0, 0.1, 0], [-0.15, 0.9, 0], [0.1, 1.7, 0], [0.55, 2.15, 0]], 0.06, metal()); const g = grp(p, 0.75, 2.1, 0); g.rotation.z = 0.35; lathe(g, [[0.1, 0.45], [0.2, 0.4], [0.68, -0.25], [0.72, -0.27]], paint(0x2f6b4a, { side: THREE.DoubleSide }), 0, 0, 0); ball(g, 0, -0.24, 0, 0.33, 0.3, 0.33, flat(0xffe07a)); const c = cone(p, [0.85, 1.75, 0], [1.25, 0.02, 0], 0.6, 1.15, { opacity: 0.28 }); return {}; }, { elev: 0.16, turn: 0, view: [5, 4], look: [0.3, 1.2, 0] }),
  'src-candle': one(p => { cyl(p, 0.7, 0.62, 0.12, paint(0xd8c9a8), 0, 0.06, 0); cyl(p, 0.3, 0.32, 1.5, matte(0xf7efdc), 0, 0.85, 0); line(p, [0, 1.58, 0], [0.02, 1.8, 0], matte(0x2a2320), 0.03); for (const [s, c, o] of [[1.75, 0xffd76a, 0.35], [1, 0xffa62b, 1], [0.6, 0xfff0a8, 1]]) { const m = lathe(p, [[0, -0.28], [0.13, -0.16], [0.17, 0.0], [0.1, 0.24], [0, 0.5]], flat(c, { transparent: o < 1, opacity: o, depthWrite: o === 1 }), 0, 1.98, o < 1 ? -0.4 : 0.2 * (1 - s)); m.scale.set(s, s, s * 0.6); m.userData.noShadow = true; } }, { elev: 0.16, turn: 0, view: [3, 4], look: [0, 1.3, 0] }),
  'src-moon': one(p => { const g = new THREE.SphereGeometry(1.15, 96, 64), a = g.attributes.position, col = []; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), f = fbm(x * 1.7 + 4, y * 1.7 + z), k = 0.93 - 0.36 * ss(0.02, 0.2, f) + 0.1 * fbm(x * 8, y * 8); col.push(k, k * 0.96, k * 0.86); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); mesh(p, g, matte(0xf2ead2, { vertexColors: true, emissive: 0x3a3628 }), 0, 1.2, 0); }, { elev: 0, turn: 0, view: [3, 3], look: [0, 1.2, 0], ground: 0 }),
  'src-book': one(p => { const g = grp(p); for (const s of [-1, 1]) { const b = box(g, 1.45, 0.16, 1.9, matte(0xfdfbf4), s * 0.74, 0.17, 0, 0.03); b.rotation.z = s * 0.1; const c = box(g, 1.52, 0.05, 2.0, paint(0xb4512e), s * 0.76, 0.07, 0, 0.02); c.rotation.z = s * 0.1; for (let i = 0; i < 7; i++) { const l = box(g, 1.05 - (i % 3) * 0.15, 0.01, 0.05, matte(0x8a8274), s * 0.74, 0.262, -0.66 + i * 0.22, 0.002); l.rotation.z = s * 0.1; } } }, { elev: 0.75, turn: -0.2, view: [4.4, 3.4], look: [0, 0.2, 0] }),
  'src-mirror': one(p => { const g = grp(p, 0, 1.45, 0); torus(g, 0.92, 0.1, paint(0xb4512e), 0, 0, 0); const m = mesh(g, new THREE.CircleGeometry(0.9, 64), flat(0xdfecef), 0, 0, 0.02); m.userData.noShadow = true; for (const [x, w] of [[-0.25, 0.2], [0.12, 0.09]]) { const s = mesh(g, new THREE.PlaneGeometry(w, 1.2), flat(0xffffff, { transparent: true, opacity: 0.85 }), x, 0, 0.03); s.rotation.z = -0.6; s.userData.noShadow = true; } cyl(p, 0.09, 0.09, 0.4, metal(), 0, 0.32, 0); cyl(p, 0.62, 0.7, 0.14, paint(0xb4512e), 0, 0.07, 0); }, { elev: 0.12, turn: -0.3, view: [3, 3.4], look: [0, 1.25, 0] }),

  'window': one(p => {
    const wall = matte(0xefe4cc), D = -2, wx = [-1.5, 1.1], wy = [1.9, 3.8], dir = [0.42, -1, 0.82]; const s = new THREE.Shape([[-3.6, 0], [3.6, 0], [3.6, 4.5], [-3.6, 4.5]].map(q => new THREE.Vector2(...q))), h = new THREE.Path([[wx[0], wy[0]], [wx[1], wy[0]], [wx[1], wy[1]], [wx[0], wy[1]]].map(q => new THREE.Vector2(...q))); s.holes.push(h); mesh(p, new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false }), wall, 0, 0, D - 0.14); box(p, 7.2, 0.1, 4.6, matte(0xc99a63), 0, -0.05, 0.25, 0.01);
    const sky = mesh(p, new THREE.PlaneGeometry(2.6, 1.9), flat(0xbfe3f5), -0.2, 2.85, D - 0.1); sky.userData.noShadow = true; const fr = paint(0xfaf7f0); for (const x of [wx[0], -0.2, wx[1]]) box(p, 0.1, 2.0, 0.2, fr, x, 2.85, D + 0.02, 0.02); for (const y of [wy[0], 2.85, wy[1]]) box(p, 2.7, 0.1, 0.2, fr, -0.2, y, D + 0.02, 0.02);
    for (const [x0, x1] of [[wx[0] + 0.06, -0.26], [-0.14, wx[1] - 0.06]]) for (const [y0, y1] of [[wy[0] + 0.06, 2.79], [2.91, wy[1] - 0.06]]) {
      const c = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], hit = c.map(([x, y]) => [x + dir[0] * y, 0.012, D + 0.1 + dir[2] * y]), top = c.map(([x, y]) => [x, y, D + 0.1]), P = []; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; P.push(...top[i], ...top[j], ...hit[j], ...top[i], ...hit[j], ...hit[i]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const m = mesh(p, g, flat(0xffd55e, { transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false })); m.userData.noShadow = true; m.renderOrder = 6;
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([...hit[0], ...hit[2], ...hit[1], ...hit[0], ...hit[3], ...hit[2]], 3)); const f = mesh(p, q, flat(0xffe9a3, { transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false })); f.userData.noShadow = true; f.renderOrder = 5; }
    return {};
  }, { elev: 0.42, turn: -0.42, view: [9.4, 7.4], look: [0, 1.5, 0], ground: 0 }),
  'holes-on': one(p => holes(p), { elev: 0.32, turn: -0.62, view: [9.6, 5.4], look: [-0.3, 1.1, 0] }),
  'holes-off': one(p => holes(p, 0.62), { elev: 0.32, turn: -0.62, view: [9.6, 5.4], look: [-0.3, 1.1, 0] }),
  'holes-q': one(p => holes(p, 0, { ray: false }), { elev: 0.32, turn: -0.62, view: [9.6, 5.4], look: [-0.3, 1.1, 0] }),
  'shadow': one(p => shadow(p), { elev: 0.26, turn: -0.62, view: [9.6, 6], look: [-0.4, 1.5, 0] }),
  'laser': one(p => { laser(p, 0.6, 0.3, 0, 0, { s: 1.5 }); beam(p, [[0.6, 0.3, 0], [2.3, 0.3, 0]], { r: 0.045, heads: [[0, 0.98]] }); }, { elev: 0.3, turn: -0.2, view: [6, 3], look: [0, 0.4, 0] }),

  'mir-a': one(p => mirLab(p, 22), { elev: 0.95, turn: 0, view: [6.4, 5.8], look: [0, 0.3, 0.5] }),
  'mir-b': one(p => mirLab(p, 45), { elev: 0.95, turn: 0, view: [6.4, 5.8], look: [0, 0.3, 0.5] }),
  'mir-c': one(p => mirLab(p, 62), { elev: 0.95, turn: 0, view: [7.4, 5.8], look: [0, 0.3, 0.5] }),
  'mir-q': one(p => mirLab(p, 50, { out: false, picks: [-20, 12, 50, 74] }), { elev: 0.95, turn: 0, view: [7.4, 5.8], look: [0, 0.3, 0.5] }),
  'mir-back': one(p => mirBack(p), { elev: 0.1, turn: 0, view: [8.4, 5.2], look: [-0.1, 1.95, 0] }),
  'mir-kid': one(p => { const c = grp(p); kid(c, 1.0); const M = mirror(p, 0, 1.75, -0.7, 3.6, 3.1, { frame: 0x8a5a35, t: 0.13 }); mirrorOf(p, c, M); box(p, 3.6, 0.1, 0.6, paint(0x8a5a35), 0, 0.05, -0.8, 0.02); return { real: [0.62, 2.6, 0.75], img: [0.62, 2.6, -2.15], kid: [0, 0.2, 1.3] }; }, { elev: 0.12, turn: 0.42, view: [9.6, 6.6], look: [0.2, 1.75, 0] }),
  'mir-card': one(p => { const c = grp(p); const q = grp(c, 0.0, 0, 0.75); box(q, 2.2, 1.15, 0.05, matte(0xf7e7b8), 0, 0.72, 0, 0.02); sign(q, '과학', 0, 0.72, -0.03, 1.9, 0.95, { ry: PI, color: '#b4322a' }); for (const x of [-0.75, 0.75]) box(q, 0.2, 0.18, 0.5, paint(0x8a5a35), x, 0.09, 0, 0.03); const M = mirror(p, 0, 1.45, -0.7, 3.6, 2.5, { stand: true }); mirrorOf(p, c, M); return {}; }, { elev: 0.42, turn: 0, view: [6.4, 5], look: [0, 1.2, 0] }),
  'card': one(p => { const q = grp(p); box(q, 2.2, 1.15, 0.05, matte(0xf7e7b8), 0, 0.72, 0, 0.02); sign(q, '과학', 0, 0.72, 0.03, 1.9, 0.95, { color: '#b4322a' }); for (const x of [-0.75, 0.75]) box(q, 0.2, 0.18, 0.5, paint(0x8a5a35), x, 0.09, 0, 0.03); }, { elev: 0.2, turn: 0, view: [3, 2.4], look: [0, 0.65, 0] }),
  'amb-front': one(p => { K.ambulance(p); }, { elev: 0.16, turn: -0.3, view: [5, 4.4], look: [0, 1.2, 0] }),
  'amb-mirror': one(p => { K.sideMirror(p, (g, M) => { const c = grp(p, 0, 0.88, 4.2); c.rotation.y = PI; K.ambulance(c, { s: 0.5 }); const r = box(p, 9, 0.02, 9, matte(0x8d877f), 0, 0.87, 4.8, 0.001); const f = grp(p); f.add(c, r); mirrorOf(p, f, M); f.removeFromParent(); }); }, { elev: 0.05, turn: 0, view: [5, 3.6], look: [0, 1.4, 0], ground: 0 }),
  'use-wash': one(p => { const c = grp(p); child(c, 0.35, 1.0, { turn: PI, shirt: 0xe08a3c }); const M = mirror(p, 0, 2.25, -0.7, 2.6, 1.9, { frame: 0xf4efe4 }); mirrorOf(p, c, M); box(p, 2.9, 0.2, 1.1, paint(0xfaf9f5), 0, 0.98, -0.3, 0.08); cyl(p, 0.24, 0.3, 0.9, paint(0xf0ece2), 0, 0.45, -0.4); tube(p, [[-0.75, 1.05, -0.62], [-0.75, 1.42, -0.6], [-0.75, 1.42, -0.25]], 0.05, metal()); }, { elev: 0.12, turn: 0.5, view: [8.4, 6.2], look: [0.3, 1.6, 0] }),
  'use-car': one(p => { K.sideMirror(p, (g, M) => { const f = grp(p); box(f, 9, 0.02, 9, matte(0x8d877f), 0, 0.9, 4.8, 0.001); const c = grp(f, 0.35, 0.91, 3.6); box(c, 1.25, 0.42, 2.1, paint(0xd8573c), 0, 0.36, 0, 0.14); box(c, 1.05, 0.38, 1.1, paint(0x4d6877), 0, 0.72, 0.1, 0.13); for (const x of [-0.42, 0.42]) { ball(c, x, 0.4, -1.05, 0.13, 0.1, 0.05, flat(0xffefb0)); cyl(c, 0.2, 0.2, 0.2, paint(0x24302b), x * 1.25, 0.2, -0.6).rotation.z = H; } for (const x of [-1.5, 1.7]) tree(f, x, 0.9, 5.4, 1.0); mirrorOf(p, f, M); f.removeFromParent(); }); }, { elev: 0.07, turn: 0, view: [5, 3.6], look: [0, 1.4, 0], ground: 0 }),
  'use-road': one(p => { const g = K.roadMirror(p); for (const [pts, r, c] of [[[[-0.75, -0.42, 0.24], [-0.2, -0.2, 0.31], [0.05, 0.2, 0.31]], 0.09, 0x6d7276], [[[0.75, -0.42, 0.24], [0.35, -0.12, 0.31], [0.12, 0.2, 0.31]], 0.09, 0x6d7276]]) tube(g, pts, r, matte(c)); ball(g, 0.42, -0.16, 0.34, 0.13, 0.09, 0.05, paint(0xd8372e)); for (const [x, y] of [[-0.55, 0.3], [0.58, 0.28], [-0.1, 0.42]]) ball(g, x, y, 0.27, 0.14, 0.15, 0.04, matte(0x6a9a4a)); }, { elev: 0.05, turn: -0.3, view: [4, 5], look: [0, 2.2, 0] }),
  'use-dent': one(p => { const w = new THREE.MeshPhysicalMaterial({ color: 0xfbf8ee, roughness: 0.28, clearcoat: 0.7 }), c = grp(p); box(c, 4.2, 0.9, 1.3, matte(0xe58f86), -0.3, 0.45, 0, 0.35); for (const x of [-1.5, -0.3, 0.9]) { const g = grp(c, x, 1.15, 0); box(g, 1.05, 0.95, 1.0, w, 0, 0, 0, 0.34); for (const a of [-0.25, 0.25]) for (const b of [-0.22, 0.22]) ball(g, a, 0.44, b, 0.27, 0.16, 0.26, w); } const M = grp(p, 0.75, 2.35, -1.0); M.rotation.set(0.2, 0.0, 0, 'YXZ'); const f = mesh(M, new THREE.CircleGeometry(0.68, 60), flat(0xdfecef, { depthWrite: false }), 0, 0, 0.02); f.userData.noShadow = true; f.renderOrder = -5; mirrorOf(p, c, { g: M, w: 1.0, h: 1.0 }); torus(M, 0.7, 0.07, metal(0xb9c2c0), 0, 0, 0); const h = cyl(M, 0.06, 0.08, 2.6, metal(0xb9c2c0), 1.55, 1.05, 0); h.rotation.z = -0.96; }, { elev: 0.4, turn: -0.15, view: [8, 6], look: [0.5, 1.6, 0] }),

  'tank-v': one(p => tankRay(p, 0), { elev: 0.1, turn: 0, view: [6, 6.6], look: [0, 2.4, 0] }),
  'tank-a': one(p => tankRay(p, 50), { elev: 0.1, turn: 0, view: [6.6, 6.2], look: [-0.4, 2.0, 0] }),
  'tank-w': one(p => tankRay(p, 33, { dir: 'up' }), { elev: 0.1, turn: 0, view: [6.6, 6.2], look: [0, 1.4, 0], ground: 0 }),
  'tank-q': one(p => tankRay(p, 50, { picks: [72, 50, 35.17, -20] }), { elev: 0.1, turn: 0, view: [6.6, 6.2], look: [-0.4, 2.0, 0] }),
  'glass-block': one(p => { box(p, 6.4, 0.04, 4.6, matte(0xfdfcf6), 0, 0.02, 0, 0.01); const b = box(p, 3.6, 0.5, 1.7, clear(0x9fd4ea, 0.55), 0, 0.3, 0, 0.02); b.userData.noShadow = true; for (const y of [0.05, 0.55]) for (const [a, c] of [[[-1.8, -0.85], [1.8, -0.85]], [[1.8, -0.85], [1.8, 0.85]], [[1.8, 0.85], [-1.8, 0.85]], [[-1.8, 0.85], [-1.8, -0.85]]]) line(p, [a[0], y, a[1]], [c[0], y, c[1]], matte(0x3f8fb3), 0.018); const d = [sin(50 * deg), -cos(50 * deg)], q = K.snell(d, [0, 1], 1, 1.5), hx = -0.6, k = 1.7 / -q[1], y = 0.28, s = [hx - d[0] * 1.7, 0.85 - d[1] * 1.7], o = [hx + q[0] * k, -0.85], e = [o[0] + d[0] * 1.55, o[1] + d[1] * 1.55]; laser(p, s[0], y, s[1], atan2(d[1], d[0]), { plane: 'xz', s: 0.85 }); beam(p, [[s[0], y, s[1]], [hx, y, 0.85], [o[0], y, o[1]], [e[0], y, e[1]]], { top: true, heads: [[0, 0.5], [1, 0.5], [2, 0.98]] }); return {}; }, { elev: 1.15, turn: 0, view: [7.2, 6], look: [0, 0.2, 0.2] }),
  'coin-dry': one(p => { coinBowl(p, false); }, { elev: E1, turn: 0, view: [4.6, 3.6], look: [0, 0.7, 0] }),
  'coin-wet': one(p => { coinBowl(p, true); }, { elev: E1, turn: 0, view: [4.6, 3.6], look: [0, 0.7, 0] }),
  'coin-why': one(p => coinWhy(p), { elev: 0.1, turn: 0, view: [6.2, 5], look: [0, 1.8, 0] }),
  'stick-dry': one(p => stick(p, false), { elev: E2, turn: 0, view: [5.4, 5], look: [0.3, 1.0, 0] }),
  'stick-wet': one(p => stick(p, true), { elev: E2, turn: 0, view: [5.4, 5], look: [0.3, 1.0, 0] }),

  'lens-convex': one(p => lensPair(p, 'convex'), { elev: 0.05, turn: 0, view: [6, 3.6], look: [0, 1.25, 0], ground: 0 }),
  'lens-concave': one(p => lensPair(p, 'concave'), { elev: 0.05, turn: 0, view: [6, 3.6], look: [0, 1.25, 0], ground: 0 }),
  'ray-none': one(p => lensLab(p, null), { elev: 1.2, turn: 0, view: [8, 4.4], look: [-0.45, 0.1, 0] }),
  'ray-convex': one(p => lensLab(p, CV, { xb: 2.12 }), { elev: 1.2, turn: 0, view: [8, 4.4], look: [-0.45, 0.1, 0] }),
  'ray-concave': one(p => lensLab(p, CC, { xb: 2.6 }), { elev: 1.2, turn: 0, view: [8, 4.4], look: [-0.45, 0.1, 0] }),
  'mag': one(p => { const lens = K.page(p, ['거울과 렌즈 탐구', '볼록 렌즈로 보면', '글자가 크게 보여요', '물방울로도 보아요', '빛이 꺾이기 때문'], { w: 4.6, h: 2.9, size: 50 }); lens(0.45, 0.95, 1.6); K.magnifier(p, 0, 0.47, 0, { r: 0.95, spin: 0.8 }); }, { elev: 1.0, turn: 0, view: [6.6, 5], look: [0.4, 0.2, 0.3] }),
  'drop': one(p => { const lens = K.page(p, ['거울과 렌즈 탐구', '빛은 곧게 가요', '작은 물방울 렌즈', '글자를 살펴봐요', '꺾이는 빛 관찰'], { w: 3.8, h: 2.4, size: 48 }); const f = box(p, 4.2, 0.02, 2.7, clear(0xd7edf5, 0.25), 0, 0.1, 0, 0.005); f.userData.noShadow = true; lens(0.13, 0.6, 1.5); const m = ball(p, 0, 0.13, 0, 0.62, 0.24, 0.62, clear(0x8fd0ee, 0.3)); m.renderOrder = 9; const h = ball(p, -0.24, 0.33, -0.2, 0.12, 0.03, 0.08, flat(0xffffff)); h.renderOrder = 12; h.userData.noShadow = true; }, { elev: 1.0, turn: 0, view: [4.8, 3.6], look: [0, 0.1, 0] }),
  'jar-ball': one(p => { const m = new THREE.MeshPhysicalMaterial({ color: 0xbfe3f2, roughness: 0.02, transparent: true, opacity: 0.55, clearcoat: 1 }); ball(p, 0, 1.0, 0, 1, 1, 1, m); torus(p, 0.55, 0.12, paint(0x8a5a35), 0, 0.12, 0).rotation.x = H; }, { elev: 0.2, turn: 0, view: [3, 3], look: [0, 1, 0] }),
  'tool-mag': one(p => { K.magnifier(p, 0, 1.6, 0, { r: 1.05, tilt: H - 0.15, spin: 0.0 }); }, { elev: 0.1, turn: -0.35, view: [3.6, 5], look: [0, 0.7, 0], ground: 0 }),
  'tool-micro': one(p => { microscope(p); }, { elev: 0.22, turn: -0.75, view: [5, 6.4], look: [0, 2.4, 0] }),
  'tool-tele': one(p => { K.telescope(p); }, { elev: 0.12, turn: -0.15, view: [5.4, 5.2], look: [0.1, 1.9, 0] }),
  'tool-cam': one(p => K.camera(p), { elev: 0.22, turn: -0.4, view: [4, 3.4], look: [0, 1, 0] }),
  'tool-glass': one(p => { K.glasses(p, 0, 0.1, 0); }, { elev: 0.28, turn: -0.4, view: [4.6, 3], look: [0, 0.6, -0.4] }),

  'rjukan': one(p => {
    const hh = (x, z) => { const n = 0.28 * fbm(x * 0.9 + 3, z * 0.9), a = 3.7 * Math.exp(-(((x + 3.6) / 1.35) ** 2)), b = 3.35 * ss(0.95, 3.5, x) * (1 - 0.06 * ss(3.8, 5, x)); return Math.max(0, a + b + n * ss(0.2, 1.6, a + b)); };
    land(p, { w: 10, d: 3.6, n: 200, h: hh, base: -0.7, color: (x, z, y, s) => y > 2.5 ? 0xf3f7fa : y > 1.4 && fbm(x * 3, z * 3) > 0.02 ? 0xe8eef1 : y < 0.05 ? 0xe9eef0 : 0x6f8a5c });
    for (const [x, z, k, t] of [[-0.9, -0.9, 0.42, 0.3], [-0.5, 0.75, 0.42, -0.2], [0.75, -0.85, 0.42, -0.3], [0.85, 0.85, 0.4, 0.5], [-1.25, 0.1, 0.36, 0.9]]) house(p, x, hh(x, z), z, k * 1.35, { turn: t, style: 'x', roof: [0xb4512e, 0x7a3b2e, 0xc77b3a][Math.abs(Math.round(x * 7)) % 3] }); for (let i = 0; i < 16; i++) { const x = i % 2 ? 1.35 + 1.2 * seed(i) : -2.3 + 0.6 * seed(i), z = 3.1 * (seed(i + 8) - 0.5); tree(p, x, hh(x, z), z, 0.42 + 0.16 * seed(i + 3), 1); }
    const T = [0.05, 0.06, 0.1], mx = 3.35, my = hh(mx, 0.1) + 0.62, S = [-5.4, 5.75]; const din = K.unit([mx - S[0], my - S[1]]), dout = K.unit([T[0] - mx, T[1] - my]), n = K.unit([dout[0] - din[0], dout[1] - din[1]]), chk = K.bounce(din, n); if (Math.hypot(chk[0] - dout[0], chk[1] - dout[1]) > 1e-6) throw new Error('거울 각도');
    const pk = hh(-3.6, 0), yy = S[1] + (my - S[1]) * (-3.6 - S[0]) / (mx - S[0]); if (yy < pk) throw new Error('햇빛이 산에 가려짐');
    const a = atan2(n[1], n[0]); for (const z of [-0.95, 0.1, 1.15]) { const q = grp(p, mx, my, z); q.rotation.z = a; box(q, 0.05, 0.72, 0.8, new THREE.MeshPhysicalMaterial({ color: 0xd9ecf4, metalness: 0.7, roughness: 0.06 }), 0, 0, 0, 0.01); box(q, 0.05, 0.78, 0.86, matte(0x5b5140), -0.05, 0, 0, 0.01); line(p, [mx + 0.05, my, z], [mx + 0.12, my - 0.95, z], metal(0x7d8894), 0.05); }
    const o = { color: SUN, r: 0.04 }; beam(p, [[S[0], S[1], 0.1], [mx, my, 0.1], [T[0], T[1], 0.1]], { ...o, heads: [[0, 0.45], [0, 0.85], [1, 0.55]] }); const e = mesh(p, new THREE.CircleGeometry(0.62, 48), flat(0xffe48a, { transparent: true, opacity: 0.9, depthWrite: false }), T[0], 0.035, 0.1); e.rotation.x = -H; e.userData.noShadow = true; e.renderOrder = 5;
    ball(p, S[0] - 0.35, S[1] + 0.1, 0.1, 0.42, 0.42, 0.42, flat(0xffb92e)); for (const [x, z, c] of [[-0.12, 0.35, 0xd8573c], [0.3, -0.05, 0x2f8f86], [0.0, -0.2, 0xe08a3c]]) { cyl(p, 0.05, 0.075, 0.2, paint(c), x, 0.13, z); ball(p, x, 0.28, z, 0.065, 0.065, 0.065, matte(0xf3cda6)); }
    return { sun: [S[0] - 0.35, S[1] + 0.1, 0.1], mir: [mx, my + 0.4, 0.1], town: [T[0], 0.1, 1.2], peak: [-3.6, pk, 0], hit: [mx, my, 0.1] };
  }, { elev: 0.3, turn: 0, view: [11.6, 8.6], look: [-0.3, 2.3, 0], ground: 0, px: 190 }),
  'fres-solid': one(p => beacon(p, LL), { elev: 0, turn: 0, view: [6.4, 4.4], look: [0.6, 1.9, 0], ground: 0 }),
  'fres-step': one(p => beacon(p, LF), { elev: 0, turn: 0, view: [6.4, 4.4], look: [0.6, 1.9, 0], ground: 0 }),
  'lighthouse': one(p => {
    const hh = (x, z) => 1.0 * Math.exp(-((x * x + z * z * 1.3) / 1.7)) + 0.3 * fbm(x * 1.4 + 2, z * 1.4) - 0.12; land(p, { w: 7, d: 4.6, n: 160, h: hh, base: -0.7, water: () => 0.12, color: (x, z, y) => y > 0.55 ? 0x7fa656 : 0x9a9288 });
    const y = 0.8; lathe(p, [[0.62, 0], [0.5, 1.2], [0.4, 2.5], [0.38, 2.7]], paint(0xfaf7f0), 0, y, 0); for (const k of [0.55, 1.55]) cyl(p, 0.62 - 0.085 * k - 0.0 + 0.01, 0.62 - 0.085 * (k) + 0.03, 0.42, paint(0xd8372e), 0, y + k + 0.1, 0); cyl(p, 0.58, 0.5, 0.12, paint(0x35463f), 0, y + 2.75, 0); torus(p, 0.56, 0.02, metal(), 0, y + 3.02, 0).rotation.x = H; for (let i = 0; i < 12; i++) { const a = i * PI / 6; line(p, [0.56 * cos(a), y + 2.8, 0.56 * sin(a)], [0.56 * cos(a), y + 3.02, 0.56 * sin(a)], metal(), 0.012); }
    cyl(p, 0.31, 0.31, 0.6, clear(0xffe9a3, 0.6), 0, y + 3.12, 0); ball(p, 0, y + 3.12, 0, 0.15, 0.2, 0.15, flat(0xffd23c)); lathe(p, [[0.4, 0], [0.3, 0.2], [0.06, 0.42], [0, 0.44]], paint(0xd8372e), 0, y + 3.42, 0);
    for (const s of [-1, 1]) cone(p, [0.25 * s, y + 3.12, 0], [3.35 * s, y + 3.12, 0], 0.17, 0.42, { opacity: 0.42 }); box(p, 0.24, 0.42, 0.05, matte(0x7b5535), 0, y + 0.2, 0.63, 0.02); const b = grp(p, 2.2, 0.16, 1.35); const sh = new THREE.Shape([[-0.6, 0.2], [0.65, 0.2], [0.42, -0.05], [-0.45, -0.05]].map(q => new THREE.Vector2(...q))); mesh(b, new THREE.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: false }), paint(0x2f6b4a), 0, 0, -0.2); box(b, 0.42, 0.26, 0.28, paint(0xfaf7f0), -0.12, 0.33, 0, 0.03); return { lamp: [0, y + 3.12, 0], beam: [2.4, y + 3.4, 0], ship: [2.2, 0.6, 1.35] };
  }, { elev: 0.3, turn: 0, view: [8, 7.4], look: [0, 2.1, 0], ground: 0 }),

  'mk-1': one(p => { tubeBox(p, { dash: true }); }, { elev: 0.3, turn: 0.6, view: [3.6, 5.6], look: [0, 2.1, 0] }),
  'mk-2': one(p => { tubeBox(p, {}); slits(p, 4.2, 1.25); }, { elev: 0.25, turn: 0.5, view: [3.6, 5.6], look: [0, 2.1, 0] }),
  'mk-3': one(p => { K.periscope(p, { h: 4.4, w: 1.25 }); }, { elev: 0.16, turn: 0.12, view: [3.4, 5.4], look: [0, 2.2, 0] }),
  'mk-4': one(p => { const g = grp(p, 0, 1.15, 0); g.scale.setScalar(0.72); K.periscope(g, { front: true }); child(p, -1.25, 0, { turn: H, shirt: 0xe08a3c, head: [0, 1.85, 0.05], chest: [0, 1.3, 0], hip: [0, 0.75, 0], hands: [[-0.35, 1.45, 1.0], [0.35, 1.45, 1.0]] }); const w = matte(0xc98f6a); box(p, 0.35, 2.55, 2.0, w, 1.0, 1.28, 0, 0.03); for (let i = 0; i < 6; i++) box(p, 0.37, 0.03, 2.02, matte(0x9b6a40), 1.0, 0.4 + i * 0.4, 0, 0.005); duck(p, 2.75, 2.6, 0, 0.85, { ry: PI }); box(p, 1.4, 2.6, 0.9, matte(0xdba765), 2.7, 1.3, 0, 0.04); }, { elev: 0.12, turn: 0, view: [6.4, 5.4], look: [0.6, 2.1, 0] }),
  'peri': one(p => peri(p), { elev: 0.12, turn: 0, view: [5.6, 5.4], look: [0.3, 2.2, 0] }),
  'peri-0': one(p => peri(p, { ray: false }), { elev: 0.12, turn: 0, view: [5.6, 5.4], look: [0.3, 2.2, 0] }),
};

// 바닥 그림자까지 화면 안에 들어오도록 찍는 범위를 조금 넓힌 장면
for (const [n, k] of Object.entries({ window: 1.2, card: 1.25, 'mir-back': 1.15, 'coin-why': 1.2, 'stick-wet': 1.2, 'stick-dry': 1.2, rjukan: 1.15 })) SCENES[n].view = SCENES[n].view.map(v => v * k);
