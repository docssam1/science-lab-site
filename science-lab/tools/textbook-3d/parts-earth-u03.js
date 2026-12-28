// 고등 지구과학 3단원 「태양계 천체와 별과 우주의 진화」 부품: 은하·성운·특이 은하 그림을 점과 옅은 구름으로 계산해 그리고, 여는 그림을 꾸민다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed } from './parts-water.js';
import { cl, ss, mix, noise, fbm, land, tree, grass, pebble, boulder, child } from './parts-land.js';
import { moon, night, telescope } from './parts-s42-u01.js';
import * as M from './parts-m12-u03.js';
import * as U from './parts-m22-u04.js';
const { grp, cyl, torus, matte, mesh } = P, PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, hypot, exp, atan2, min, max, log, pow, round } = Math;
const { art, canvas, field, bgStars, STAR, rgb, turb, ridged } = U;

const gauss = n => sqrt(-2 * log(seed(n) * 0.999 + 0.001)) * cos(2 * PI * seed(n + 91.3));

// 타원 은하
export function elliptical(F, cx, cy, R, o = {}) { U.ellipticalGalaxy(F, cx, cy, R, o); }
// 정상 나선 은하: pitch가 크고 팽대부가 작을수록 Sc
export function spiralA(F, cx, cy, R) { U.galaxyFace(F, cx, cy, R, { bar: 0.08, barAng: 0.9, pitch: 9, arms: [[0, 1], [PI, 1]], spur: false, sd: 21, hii: 0.35 }); F.add(cx, cy, [1, 0.88, 0.64], 0.75, R * 0.13); F.add(cx, cy, [1, 0.82, 0.55], 0.35, R * 0.24); }
export function spiralC(F, cx, cy, R) { U.galaxyFace(F, cx, cy, R, { bar: 0.06, barAng: 0.3, pitch: 24, arms: [[0, 1], [PI, 1], [H * 1.1, 0.6], [-H * 0.9, 0.5]], spur: false, sd: 5, hii: 1.3 }); }
export function barred(F, cx, cy, R, ang = -0.55) { U.galaxyFace(F, cx, cy, R, { bar: 0.46, barAng: ang, pitch: 16, arms: [[0, 1], [PI, 1], [H, 0.2], [-H, 0.2]], spur: false, sd: 9 }); }
// 불규칙 은하: 제각각 흩어진 푸른 별 무리와 붉은 성운
export function irregular(F, cx, cy, R, sd = 5, flip = 1) {
  const blobs = [[-0.34, 0.05, 0.3], [0.08, -0.14, 0.22], [0.36, 0.2, 0.17], [-0.05, 0.28, 0.14], [0.3, -0.36, 0.1], [-0.55, -0.26, 0.09]].map(([a, b, s], i) => flip < 0 ? [b * 1.25 + (i % 2 ? 0.08 : -0.06), -a * 0.95, s * (i % 3 ? 1.15 : 0.8)] : [a, b, s]);
  F.each((i, j, r0, g0, b0) => { const x = (i - cx) / R, y = (j - cy) / R; if (hypot(x, y) > 1.3) return null; const wx = x + 0.5 * (turb(x * 2.6 + sd, y * 2.6, 5) - 0.5), wy = y + 0.5 * (turb(x * 2.6, y * 2.6 + sd, 5) - 0.5); let v = 0; for (const [a, b, s] of blobs) v += exp(-(((wx - a) / s) ** 2 + ((wy - b) / (s * 0.75)) ** 2)) * (s + 0.25); v *= 0.45 + 1.1 * pow(turb(x * 11, y * 11 + 3, 5), 1.6); return [r0 + v * 0.8, g0 + v * 0.98, b0 + v * 1.4]; });
  for (const [bi, [a, b, s]] of blobs.entries()) for (let i = 0; i < 5200 * s + 200; i++) { const t = i + bi * 3001 + sd, x = a + gauss(t) * s * 0.62, y = b + gauss(t + 7) * s * 0.45; const hot = seed(t + 3); F.add(cx + R * x, cy + R * y, hot < 0.06 ? [1, 0.36, 0.55] : hot < 0.2 ? [1, 0.86, 0.66] : [0.62, 0.77, 1], 0.28 + 0.8 * seed(t + 5) ** 4, (hot < 0.06 ? 3 : 1.25) * R / 500); }
  const bar = flip < 0 ? [-0.02, -0.02, 1.2, 0.34, 0.09] : [-0.3, 0.06, -0.35, 0.26, 0.1];
  for (let i = 0; i < 1700; i++) { const [bx, by, a, l, t] = bar, u = gauss(i + 401) * l * 0.62, v = gauss(i + 733) * t * 0.6, x = bx + u * cos(a) - v * sin(a), y = by + u * sin(a) + v * cos(a); F.add(cx + R * x, cy + R * y, seed(i + 8) < 0.45 ? [1, 0.9, 0.72] : [0.74, 0.85, 1], 0.2 + 0.5 * seed(i + 12) ** 3, 1.2 * R / 500); }
  for (const [a, b] of flip < 0 ? [[0.05, 0.42], [-0.18, -0.12], [0.24, -0.3]] : [[-0.42, -0.02], [0.12, -0.2], [0.34, 0.22]]) { F.add(cx + R * a, cy + R * b, [1, 0.36, 0.56], 0.75, R * 0.035); F.add(cx + R * a, cy + R * b, [1, 0.6, 0.7], 0.5, R * 0.012); }
}
// 은하를 기울여 놓기: 따로 그려 눌러 붙인다.
export function tilted(F, cx, cy, R, draw, { ang = -0.5, squash = 0.42 } = {}) {
  const S = round(R * 2.6), G = field(S, S, [0, 0, 0]); draw(G, S / 2, S / 2, R);
  const c = cos(ang), s = sin(ang);
  F.each((i, j, r0, g0, b0) => { const dx = i - cx, dy = j - cy, u = dx * c + dy * s, v = (-dx * s + dy * c) / squash, x = round(u + S / 2), y = round(v + S / 2); if (x < 0 || y < 0 || x >= S || y >= S) return null; const n = (y * S + x) * 3; return [r0 + G.a[n], g0 + G.a[n + 1], b0 + G.a[n + 2]]; });
}
// 퀘이사: 별처럼 밝은 점, 옅은 바탕 은하, 한쪽으로 뻗은 제트
export function quasar(F, cx, cy, R) {
  U.ellipticalGalaxy(F, cx, cy, R * 0.55, { flat: 0.8, ang: 0.3, sd: 11 });
  F.each((i, j, r0, g0, b0) => [r0 * 0.55, g0 * 0.55, b0 * 0.6]);
  const dx = cos(0.62), dy = sin(0.62);
  for (let i = 0; i < 340; i++) { const t = 0.16 + 0.74 * seed(i + 2) ** 0.85, w = gauss(i + 5) * (0.008 + 0.016 * t); const knot = exp(-(((t - 0.55) / 0.04) ** 2)) + exp(-(((t - 0.8) / 0.05) ** 2)) * 1.3; F.add(cx + R * (t * dx - w * dy), cy + R * (t * dy + w * dx), [0.66, 0.8, 1], 0.09 + 0.3 * knot, R * 0.012); }
  F.star(cx, cy, [0.8, 0.86, 1], 2.6, R * 0.03, { halo: 0.3, spike: round(R * 0.62), white: 0.7 });
}
// 전파 로브(전파 세기를 색으로 나타냄)와 제트
export function radioLobes(F, cx, cy, R, { ang = -0.5, gain = 1 } = {}) {
  const c = cos(ang), s = sin(ang);
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / R, u = x * c + y * s, v = -x * s + y * c; if (abs(u) > 1.3 || abs(v) > 0.7) return null;
    let I = 0;
    for (const k of [-1, 1]) { const lx = u - k * 0.72, n = turb(u * 7 + k * 3, v * 7 + 1, 5) - 0.5, d = hypot(lx / 0.27 + n * 0.9, v / 0.21 + n * 1.2); I += (1 - ss(0.45, 1.25, d)) * (0.42 + 0.8 * turb(u * 13, v * 13 + k, 4)) + exp(-(((u - k * 0.88) / 0.05) ** 2 + (v / 0.055) ** 2)) * 0.9; }
    I += exp(-((v / (0.012 + 0.03 * abs(u))) ** 2)) * (1 - ss(0.55, 0.75, abs(u))) * ss(0.02, 0.1, abs(u)) * (0.5 + 0.7 * turb(u * 22, 3, 3));
    I *= gain;
    if (I < 0.02) return null;
    const col = I < 0.45 ? [I * 1.3, I * 0.42, I * 0.16] : [0.58 + (I - 0.45) * 0.9, 0.19 + (I - 0.45) * 1.15, 0.07 + max(0, I - 0.85) * 1.4];
    return [r0 + col[0], g0 + col[1], b0 + col[2]];
  });
  F.add(cx, cy, [1, 0.92, 0.6], 1.2 * gain, R * 0.028);
}
export function seyfert(F, cx, cy, R) { U.galaxyFace(F, cx, cy, R, { bar: 0.1, barAng: -0.2, pitch: 14, arms: [[0, 1], [PI, 1]], spur: false, sd: 31, hii: 0.5 }); F.each((i, j, r, g, b) => [r * 0.72, g * 0.72, b * 0.74]); F.star(cx, cy, [0.95, 0.94, 1], 2.3, R * 0.034, { halo: 0.34, spike: round(R * 0.42), white: 0.6 }); }
// 충돌하는 두 은하: 늘어진 꼬리
export function merging(F, cx, cy, R) {
  tilted(F, cx - R * 0.25, cy + R * 0.12, R * 0.52, (G, x, y, r) => U.galaxyFace(G, x, y, r, { bar: 0.1, barAng: 0.7, pitch: 19, arms: [[0, 1], [PI, 1]], spur: false, sd: 13, hii: 2 }), { ang: 0.5, squash: 0.6 });
  tilted(F, cx + R * 0.26, cy - R * 0.14, R * 0.46, (G, x, y, r) => U.galaxyFace(G, x, y, r, { bar: 0.1, barAng: -0.9, pitch: 22, arms: [[0, 1], [PI, 1]], spur: false, sd: 17, hii: 2 }), { ang: -0.8, squash: 0.55 });
  for (const [sx, sy, mx, my, ex, ey, sd] of [[-0.45, 0.3, -1.05, 0.2, -0.82, -0.72, 3], [0.46, -0.3, 1.0, -0.18, 0.86, 0.68, 8]]) for (let i = 0; i < 2600; i++) { const t = seed(i + sd * 77) ** 0.9, a = (1 - t) ** 2, b = 2 * t * (1 - t), c = t * t, w = 0.02 + 0.07 * t; const x = a * sx + b * mx + c * ex + gauss(i + sd) * w, y = a * sy + b * my + c * ey + gauss(i + sd + 5) * w; F.add(cx + R * x, cy + R * y, seed(i + 9) < 0.3 ? [1, 0.82, 0.62] : [0.66, 0.79, 1], (0.11 + 0.3 * seed(i + 4) ** 4) * (1 - t * 0.6), R / 420); }
  F.add(cx - R * 0.02, cy - R * 0.01, [1, 0.4, 0.55], 0.35, R * 0.07);
}
// 별이 태어나는 성운: 붉은 가스, 검은 티끌 기둥, 갓 태어난 별
export function nursery(F, cx, cy, R) {
  U.emission(F, cx, cy, R);
  F.each((i, j, r0, g0, b0) => { const x = (i - cx) / R, y = (j - cy) / R; const n = turb(x * 7 + 2, y * 7, 5) - 0.5; let d = 0; for (const [a, top, w] of [[-0.3, -0.05, 0.13], [0.06, 0.18, 0.09], [0.34, 0.36, 0.06]]) { const t = ss(top - 0.06, top + 0.12, y + n * 0.3); d = max(d, t * (1 - ss(w * 0.7, w * 1.35, abs(x - a + n * 0.28) * (1 - 0.25 * ss(top, 1, y))))); } if (d <= 0) return null; const k = 1 - 0.88 * d; return [r0 * k + 0.035 * d, g0 * k + 0.012 * d, b0 * k + 0.012 * d]; });
  for (const [x, y, s] of [[0.05, -0.34, 1.5], [-0.12, -0.42, 1.1], [0.2, -0.45, 0.9], [-0.3, -0.12, 0.8], [0.06, 0.14, 0.7], [0.4, -0.2, 0.6]]) F.star(cx + R * x, cy + R * y, [0.72, 0.83, 1], 1.5 * s, R * 0.013, { halo: 0.3, spike: round(R * 0.11 * s), white: 0.6 });
}
// 행성상 성운: 안쪽은 청록, 바깥은 붉은 껍질, 가운데 뜨거운 별
export function planetaryNebula(F, cx, cy, R) {
  F.each((i, j, r0, g0, b0) => { const x = (i - cx) / R, y = (j - cy) / R, c = cos(0.5), s = sin(0.5), u = x * c + y * s, v = (-x * s + y * c) / 0.82, r = hypot(u, v), th = atan2(v, u), n = turb(cos(th) * 3 + r * 5, sin(th) * 3 + 4, 5) - 0.5, f = 0.7 + 0.65 * ridged(cos(th) * 16 + 2, sin(th) * 16 + r * 2.5, 4);
    const shell = exp(-(((r - 0.56 - n * 0.14) / 0.12) ** 2)) * f, outer = exp(-(((r - 0.76 - n * 0.2) / 0.1) ** 2)) * 0.55 * f, inner = (1 - ss(0.3, 0.58, r)) * (0.4 + 0.5 * turb(x * 6, y * 6, 4)), halo = exp(-(((r - 0.98) / 0.16) ** 2)) * 0.16;
    return [r0 + shell * 0.66 + outer * 0.86 + inner * 0.06 + halo * 0.5, g0 + shell * 0.55 + outer * 0.2 + inner * 0.34 + halo * 0.12, b0 + shell * 0.34 + outer * 0.2 + inner * 0.52 + halo * 0.2]; });
  F.star(cx, cy, [0.8, 0.88, 1], 1.8, R * 0.017, { halo: 0.3, spike: round(R * 0.13), white: 0.8 });
}
// 초신성 잔해: 실 같은 가스 껍질
export function remnant(F, cx, cy, R) {
  F.each((i, j, r0, g0, b0) => { const x = (i - cx) / R, y = (j - cy) / R, r = hypot(x / 1.02, y / 0.86), n = turb(x * 3 + 7, y * 3, 5) - 0.5, rr = r + n * 0.42; if (rr > 1.15) return null; const f1 = pow(ridged(x * 5.5 + n * 3, y * 5.5 - n * 2 + 2, 5), 5), f2 = pow(ridged(x * 9 - 3, y * 9 + n * 4, 4), 6), env = exp(-(((rr - 0.66) / 0.24) ** 2)), core = (1 - ss(0.2, 0.75, rr)) * (0.3 + 0.7 * turb(x * 5, y * 5, 5));
    return [r0 + env * (f1 * 1.15 + f2 * 0.4) + core * 0.14, g0 + env * (f1 * 0.36 + f2 * 0.55) + core * 0.26, b0 + env * (f1 * 0.22 + f2 * 0.42) + core * 0.55]; });
  F.add(cx + R * 0.03, cy - R * 0.02, [0.8, 0.9, 1], 1.2, R * 0.012);
}

// ── 여는 그림: 산 위 천문대, 은하수, 개기 월식의 붉은 달, 기울어진 나선 은하
export function opener(p) {
  night(p, 0.5);
  const K = 165, W = 14.6, Hh = 13, F = field(W * K, Hh * K), w = F.W, hh = F.H;
  F.each((i, j) => { const t = j / hh; return [mix(mix(0.008, 0.04, ss(0.1, 0.6, t)), 0.17, ss(0.55, 0.86, t)), mix(mix(0.014, 0.075, ss(0.1, 0.6, t)), 0.24, ss(0.55, 0.86, t)), mix(mix(0.048, 0.19, ss(0.1, 0.6, t)), 0.4, ss(0.55, 0.86, t))]; });
  U.milkyWay(F, w * 0.98, hh * 0.66, w * 0.2, hh * 0.0, w * 0.09, { mid: 0.5, k: 0.95 });
  bgStars(F, 2500, 17, 0.85);
  tilted(F, w * 0.72, hh * 0.19, w * 0.085, (G, x, y, r) => spiralC(G, x, y, r), { ang: -0.45, squash: 0.46 });
  for (const [x, y, c] of [[0.12, 0.3, STAR.blue], [0.45, 0.12, STAR.white], [0.9, 0.34, STAR.orange], [0.55, 0.42, STAR.pale], [0.18, 0.1, STAR.white]]) F.star(w * x, hh * y, rgb(c), 1.2, 3.4, { spike: 34 });
  art(p, F.canvas(), W, Hh, 0, 3.0, -13);
  // 붉은 달(개기 월식)
  const mx = -3.25, my = 6.1, mz = -10, mr = 0.9;
  moon(p, mx, my, mz, mr, 180, 1, { gain: 1.05 });
  art(p, canvas(640, 640, (g, W2) => { const R = W2 * 0.3125, c = W2 / 2, halo = g.createRadialGradient(c, c, R * 0.98, c, c, R * 1.55); halo.addColorStop(0, 'rgba(255,128,70,.34)'); halo.addColorStop(1, 'rgba(255,120,60,0)'); g.fillStyle = halo; g.beginPath(); g.arc(c, c, R * 1.55, 0, 7); g.arc(c, c, R, 2 * PI, 0, true); g.fill(); const e = g.createRadialGradient(c + R * 0.45, c + R * 0.5, R * 0.1, c, c, R * 1.3); e.addColorStop(0, 'rgba(44,7,4,.74)'); e.addColorStop(0.55, 'rgba(150,40,14,.62)'); e.addColorStop(1, 'rgba(232,112,38,.52)'); g.fillStyle = e; g.beginPath(); g.arc(c, c, R, 0, 7); g.fill(); }), mr * 3.2, mr * 3.2, mx, my, mz + mr + 0.05);
  M.ridge(p, -11, 1.3, 2.0, 0x3d5084, 0x2b3a68, 24); M.ridge(p, -9, 0.45, 1.5, 0x26365f, 0x18264a, 31); M.ridge(p, -7.4, -0.3, 1.15, 0x172646, 0x101c36, 39);
  const top = (x, z) => -2.05 + 2.85 * exp(-(pow(abs(x + 0.2) / 4.2, 3.0) + pow(abs(z + 0.6) / 3.6, 2.6))) + 0.22 * fbm(x * 0.8 + 9, z * 0.8) + 0.08 * fbm(x * 2.4, z * 2.4);
  const PATH = [[0.4, 6], [-0.6, 4.2], [0.1, 2.8], [1.0, 1.5], [1.5, 0.4]], pd = (x, z) => { let d = 9; for (let i = 0; i < 4; i++) { const [ax, az] = PATH[i], [bx, bz] = PATH[i + 1], vx = bx - ax, vz = bz - az, t = cl(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)); d = min(d, hypot(x - ax - vx * t, z - az - vz * t)); } return d + 0.12 * fbm(x * 3, z * 3); };
  land(p, { w: 22, d: 15, n: 460, h: top, base: -5, layers: [0x2e4a34, 0x2a4431], color: (x, z, y, sl) => new THREE.Color(0x274a2e).lerp(new THREE.Color(0x52784a), cl(0.5 + 1.6 * fbm(x * 0.9, z * 0.9))).lerp(new THREE.Color(0x6b6f66), cl((sl - 0.85) * 1.6 + (fbm(x * 2.2 + 5, z * 2.2) - 0.12) * 2)).lerp(new THREE.Color(0x8d8266).multiplyScalar(0.85 + 0.5 * noise(x * 14, z * 14)), 1 - ss(0.2, 0.34, pd(x, z))) });
  const dx = 2.0, dz = -0.9, dy = top(dx, dz);
  cyl(p, 1.85, 2.1, 1.1, matte(0x8d8a82), dx, dy - 0.42, dz, 56); torus(p, 1.85, 0.04, matte(0xaaa69c), dx, dy + 0.13, dz).rotation.x = H;
  for (let i = 0; i < 56; i++) { const a = i / 56 * 2 * PI; boulder(p, dx + 2.0 * sin(a), top(dx + 2.0 * sin(a), dz + 2.0 * cos(a)), dz + 2.0 * cos(a), 0.11 + 0.07 * seed(i + 3), 0x6f7078); }
  const obs = M.dome(p, dx, dy + 0.11, dz, { r: 1.55, face: -0.66 }); if (U.isHi(p)) obs.traverse(o => { if (o.material?.transparent || o.isSprite) o.visible = false; });
  const lamp = new THREE.PointLight(0xffc47a, 5, 5, 1.6); lamp.position.set(dx - 0.9, dy + 0.9, dz + 2.2); p.add(lamp);
  for (const [x, z, s, k] of [[-4.6, -2.0, 1.55, 1], [-3.6, -3.2, 1.7, 1], [-5.4, -0.4, 1.25, 1], [4.6, -1.9, 1.6, 1], [5.2, -0.1, 1.2, 1], [3.6, -3.4, 1.6, 0], [-1.0, -4.1, 1.2, 1], [-2.4, -3.4, 1.4, 1], [-5.3, 1.8, 1.55, 1], [4.9, 1.9, 1.35, 1], [5.8, 2.6, 1.6, 1], [-6.0, 2.8, 1.8, 1], [3.9, 3.4, 0.85, 1]]) tree(p, x, top(x, z) - 0.06, z, s, k);
  grass(p, [-7, 7, -3.4, 5.4], { n: 10000, h: top, size: 0.14, cols: [0x426c3c, 0x52804a, 0x365c33, 0x608a52], skip: (x, z) => pd(x, z) < 0.36 || hypot(x - dx, z - dz) < 2.0 });
  for (let i = 0; i < 90; i++) { const x = (seed(i + 171) - 0.5) * 13, z = 5 - 7 * seed(i + 172); if (hypot(x - dx, z - dz) < 2.1) continue; pebble(p, x, top(x, z) + 0.01, z, 0.03 + 0.09 * seed(i + 173) ** 3, 0x7d7a78); }
  // 망원경으로 달을 보는 학생 둘
  const tx = -2.05, tz = 1.35; telescope(p, tx, top(tx, tz) - 0.04, tz, { s: 0.74, turn: 2.45, up: 0.86 });
  const kid = (x, z, s, o) => { const a = grp(p, x, top(x, z) - 0.04, z); a.scale.setScalar(s); child(a, 0, 0, o); };
  kid(-1.15, 1.95, 0.66, { turn: PI + 0.35, shirt: 0xd98a3a, hair: 0x2a211c, hands: [[-0.55, 1.45, 0.45], [0.5, 1.0, 0.1]], head: [-0.06, 2.18, -0.06] });
  kid(-3.05, 1.95, 0.6, { turn: PI - 0.4, shirt: 0x5aa88a, hands: [[-0.5, 1.0, 0.05], [0.6, 2.7, 0.4]], head: [0, 2.2, -0.06] });
  return { moon: [mx, my, mz], galaxy: [3.2, 7, -13], dome: [dx - 0.6, dy + 2, dz + 1.3] };
}
