// 중등 2-2 4단원 「별과 우주」 부품: 천체 그림(은하·성단·성운·은하수)을 점과 옅은 구름으로 계산해 그리고, 탐사 장비를 조립한다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball } from './parts-water.js';
import { N, cl, ss, mix, noise, fbm } from './parts-land.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P, PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, hypot, exp, atan2, min, max, log, pow, floor, round } = Math;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

export const STAR = { blue: '#6f9bf0', white: '#f4f4ee', pale: '#f6eec4', yellow: '#f0cc4a', orange: '#ee9440', red: '#d9553c' };
export const rgb = h => { const v = parseInt(h.slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
export const flatMat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
export const bare = o => (o.traverse(m => { m.userData.noShadow = true; }), o);

// 고품질 촬영은 화면 전체에 색 맞추기를 한 번 더 건다. 그려 둔 그림이 그 색 그대로 나오도록 거꾸로 셈해 둔다.
export const isHi = p => { let q = p; while (q.parent) q = q.parent; return q.environmentIntensity < 0.5; };
const LIN = N(256, i => { const c = i / 255; return c <= 0.04045 ? c / 12.92 : pow((c + 0.055) / 1.055, 2.4); });
function unmap(r, g, b) {
  const s = 0.76, d = 0.24; let pk = max(r, g, b);
  if (pk >= s) { const np = min(pk, 0.985), k = np / pk; r *= k; g *= k; b *= k; const p = d * d / (1 - np) - d + s, m = 1 - 1 / (0.15 * (p - np) + 1), f = p / np; r = max(0, (r - np * m) / (1 - m)) * f; g = max(0, (g - np * m) / (1 - m)) * f; b = max(0, (b - np * m) / (1 - m)) * f; }
  const lo = min(r, g, b), o = lo < 0.04 ? sqrt(lo / 6.25) - lo : 0.04;
  return [(r + o) / 1.04, (g + o) / 1.04, (b + o) / 1.04];
}
// 캔버스를 평면에 붙인다. 두 촬영대 모두에서 캔버스 색 그대로 보인다.
export function art(p, q, w, h, x = 0, y = 0, z = 0, o = {}) {
  let t;
  if (isHi(p)) {
    const W = q.width, Hh = q.height, d = q.getContext('2d').getImageData(0, 0, W, Hh).data, a = new Uint16Array(W * Hh * 4), hf = THREE.DataUtils.toHalfFloat, one = hf(1);
    for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const s = (j * W + i) * 4, k = ((Hh - 1 - j) * W + i) * 4, c = unmap(LIN[d[s]], LIN[d[s + 1]], LIN[d[s + 2]]); a[k] = hf(c[0]); a[k + 1] = hf(c[1]); a[k + 2] = hf(c[2]); a[k + 3] = d[s + 3] === 255 ? one : hf(d[s + 3] / 255); }
    t = new THREE.DataTexture(a, W, Hh, THREE.RGBAFormat, THREE.HalfFloatType); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  } else { t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; }
  t.anisotropy = 8;
  const m = mesh(p, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, ...o }), x, y, z); m.userData.noShadow = true; return m;
}
export const canvas = (W, Hh, draw) => { const q = document.createElement('canvas'); q.width = round(W); q.height = round(Hh); draw?.(q.getContext('2d', { willReadFrequently: true }), q.width, q.height); return q; };

// ── 빛을 더해 그리는 판 ──
const h2 = (x, y) => { let n = (x * 374761393 + y * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
export function vn(x, y) { const xi = floor(x), yi = floor(y), a = x - xi, b = y - yi, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return mix(mix(h2(xi, yi), h2(xi + 1, yi), u), mix(h2(xi, yi + 1), h2(xi + 1, yi + 1), u), v); }
export function turb(x, y, o = 6) { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { s += a * vn(x, y); t += a; a *= 0.55; const X = x * 1.62 - y * 1.18 + 11.3; y = x * 1.18 + y * 1.62 + 5.7; x = X; } return s / t; }
export const ridged = (x, y, o = 5) => 1 - abs(2 * turb(x, y, o) - 1);
export function field(W, Hh, bg = [0.012, 0.016, 0.034]) {
  W = round(W); Hh = round(Hh); const a = new Float32Array(W * Hh * 3); for (let i = 0; i < W * Hh; i++) { a[3 * i] = bg[0]; a[3 * i + 1] = bg[1]; a[3 * i + 2] = bg[2]; }
  const F = { W, H: Hh, a,
    add(x, y, c, k, s) { const r = max(1, s * 3), x0 = max(0, floor(x - r)), x1 = min(W - 1, Math.ceil(x + r)), y0 = max(0, floor(y - r)), y1 = min(Hh - 1, Math.ceil(y + r)), q = 1 / (2 * s * s); for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) { const e = k * exp(-((i - x) ** 2 + (j - y) ** 2) * q); if (e < 0.0015) continue; const n = (j * W + i) * 3; a[n] += c[0] * e; a[n + 1] += c[1] * e; a[n + 2] += c[2] * e; } },
    // 별 하나: 밝은 속, 옅은 무리, 큰 별은 십자 빛살
    star(x, y, c, k, s, { halo = 0.16, spike = 0, white = 0.55 } = {}) { F.add(x, y, c.map(v => mix(v, 1, white)), k, s); F.add(x, y, c, k * 0.55, s * 1.9); if (halo) F.add(x, y, c, k * halo, s * 5.5); if (spike) { const L = spike; for (let t = -L; t <= L; t++) { const e = k * 0.5 * pow(1 - abs(t) / L, 2.2); F.add(x + t, y, c, e, 0.75); F.add(x, y + t, c, e, 0.75); } } },
    each(f) { for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const n = (j * W + i) * 3, o = f(i, j, a[n], a[n + 1], a[n + 2]); if (o) { a[n] = o[0]; a[n + 1] = o[1]; a[n + 2] = o[2]; } } },
    paint(g, ox = 0, oy = 0) { const im = g.createImageData(W, Hh), d = im.data, knee = v => v < 0.78 ? v : 0.78 + 0.22 * (1 - exp(-(v - 0.78) / 0.22)); for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const n = (j * W + i) * 3, k = (j * W + i) * 4, j1 = (h2(i + 7, j + 3) - 0.5) / 255; for (let c = 0; c < 3; c++) d[k + c] = 255 * cl(knee(a[n + c]) + j1); d[k + 3] = 255; } g.putImageData(im, ox, oy); },
    canvas() { return canvas(W, Hh, g => F.paint(g)); },
  };
  return F;
}
const gauss = n => sqrt(-2 * log(seed(n) * 0.999 + 0.001)) * cos(2 * PI * seed(n + 91.3));
export function bgStars(F, n, sd = 1, k = 1) {
  const C = [[1, 0.96, 0.9], [0.8, 0.86, 1], [1, 0.86, 0.66], [1, 1, 1]];
  for (let i = 0; i < n; i++) { const t = h2(i + sd * 917, 5) ** 7, x = h2(i, sd) * F.W, y = h2(i, sd + 41) * F.H; F.add(x, y, C[i % 4], k * (0.14 + 0.95 * t), 0.55 + 1.3 * t); if (t > 0.6) F.add(x, y, C[i % 4], k * 0.09, 6); }
}

// ── 구상 성단: 가운데로 갈수록 빽빽하고 노랑·주황 ──
export function globular(F, cx, cy, R, sd = 1, { n = 9000 } = {}) {
  const COL = [rgb(STAR.yellow), rgb(STAR.orange), rgb(STAR.pale), rgb(STAR.yellow), rgb(STAR.orange), rgb(STAR.red)], u = R / 420;
  F.add(cx, cy, [1, 0.78, 0.42], 0.22, R * 0.13); F.add(cx, cy, [1, 0.74, 0.42], 0.18, R * 0.34);
  for (let i = 0; i < n; i++) {
    const m = seed(i + sd) * 0.975, a = 0.2; let r = a / sqrt(pow(m + 1e-4, -2 / 3) - 1); if (r > 1.3) r = 1.3 * seed(i + sd + 3);
    const cz = 2 * seed(i * 1.7 + sd) - 1, th = 2 * PI * seed(i * 2.3 + sd), q = sqrt(1 - cz * cz), x = cx + R * r * q * cos(th), y = cy + R * r * q * sin(th);
    const t = seed(i * 3.1 + sd), c = seed(i * 5 + sd) < 0.035 ? rgb(STAR.blue) : COL[floor(seed(i * 7 + sd) * COL.length)];
    if (t > 0.985) F.star(x, y, c, 1.05, 2.1 * u, { halo: 0.14, white: 0.25 }); else F.add(x, y, c, 0.22 + 0.5 * t * t * t, (0.75 + 0.9 * t * t) * u);
  }
}
// ── 산개 성단: 푸른 별과 흰 별이 엉성하게 ──
export function openCluster(F, cx, cy, R, sd = 1, { n = 92 } = {}) {
  const u = R / 420, blue = rgb(STAR.blue), white = rgb(STAR.white), yel = rgb(STAR.pale);
  const MAIN = [[-0.2, 0.05], [0.02, -0.12], [0.17, -0.02], [0.27, 0.2], [-0.38, -0.2], [-0.05, 0.28], [0.45, -0.3], [-0.55, 0.26]];
  for (const [i, [a, b]] of MAIN.entries()) { const x = cx + a * R, y = cy + b * R; for (let k = 0; k < 260; k++) { const dx = gauss(k + i * 977) * R * 0.085, dy = gauss(k + i * 613 + 5) * R * 0.085, t = turb((x + dx + dy * 0.7) / (R * 0.14), (y + dy - dx * 0.2) / (R * 0.028), 4); F.add(x + dx, y + dy, [0.36, 0.56, 1], 0.045 * pow(t, 2.4), R * 0.02); } }
  for (const [i, [a, b]] of MAIN.entries()) F.star(cx + a * R, cy + b * R, i === 6 ? white : blue, 1.35 - i * 0.05, (7.2 - i * 0.42) * u, { halo: 0.2, spike: round((78 - i * 6) * u), white: 0.5 });
  for (let i = 0; i < n; i++) {
    const g = i % 4, gx = [-0.28, 0.24, 0.05, -0.02][g], gy = [-0.06, 0.1, -0.42, 0.45][g], s = i % 3 === 0 ? 0.48 : 0.24;
    let dx = gx + gauss(i + sd * 31) * s, dy = gy + gauss(i + sd * 53 + 7) * s * 0.85; if (hypot(dx, dy) > 0.95) { dx *= 0.55; dy *= 0.55; }
    const t = seed(i * 3 + sd), c = t < 0.55 ? blue : t < 0.93 ? white : yel, m = seed(i * 9 + sd) ** 3;
    F.star(cx + dx * R, cy + dy * R, c, 0.6 + 0.65 * m, (1.7 + 3.3 * m) * u, { halo: 0.1 + 0.1 * m, spike: m > 0.45 ? round(34 * u) : 0, white: 0.45 });
  }
  for (let i = 0; i < 260; i++) F.add(cx + gauss(i + 700) * R * 0.5, cy + gauss(i + 1400) * R * 0.45, i % 2 ? blue : white, 0.2 + 0.2 * seed(i), 1.1 * u);
}
// ── 방출 성운: 붉은 가스 안에 뜨거운 별 ──
export function emission(F, cx, cy, R) {
  const HOT = [[-0.11, -0.05], [0.1, -0.13], [0.09, 0.1], [-0.17, 0.17]];
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / R, wx = x + (turb(x * 2.2 + 3, y * 2.2, 5) - 0.5) * 0.75, wy = y + (turb(x * 2.2, y * 2.2 + 9, 5) - 0.5) * 0.75;
    const d = hypot(wx * 0.92, wy * 1.12 + wx * 0.18); if (d > 1.35) return null;
    const cloud = turb(wx * 3.1 + 7, wy * 3.1 + 2, 7), fil = pow(ridged(wx * 4.6 + 1, wy * 4.6 + 4, 6), 5), body = (1 - ss(0.45, 1.12, d)) * (0.35 + 1.25 * pow(cloud, 1.7));
    const shell = exp(-(((d - 0.5) / 0.16) ** 2)) * ss(0.3, 0.75, turb(wx * 2 + 20, wy * 2, 5)), cav = exp(-(((hypot(x + 0.02, y) / 0.19)) ** 2));
    let I = body * 0.72 + fil * body * 0.7 + shell * 0.34; const dust = ss(0.52, 0.72, turb(wx * 3.6 + 31, wy * 3.6 + 13, 6)) * ss(0.12, 0.4, d), dk = 1 - 0.86 * dust;
    const hot = cav * 0.3 + 0.13 * exp(-((d / 0.33) ** 2));
    return [r0 + (I * 0.95 + hot * 0.2) * dk, g0 + (I * 0.2 + fil * body * 0.14 + hot * 0.36) * dk, b0 + (I * 0.3 + shell * 0.04 + hot * 0.7) * dk];
  });
  const u = R / 420;
  for (const [k, [a, b]] of HOT.entries()) F.star(cx + a * R, cy + b * R, [0.2, 0.48, 1], 1.5 - k * 0.1, (8.6 - k * 0.8) * u, { halo: 0.32, spike: round((84 - k * 10) * u), white: 0.3 });
  for (let i = 0; i < 90; i++) F.star(cx + gauss(i + 40) * R * 0.4, cy + gauss(i + 140) * R * 0.36, i % 3 ? [0.82, 0.88, 1] : [1, 0.88, 0.75], 0.3 + 0.55 * seed(i + 2) ** 3, (0.9 + 1.4 * seed(i + 9) ** 4) * u, { halo: 0.08 });
}
// ── 반사 성운: 밝은 별 둘레에 번지는 푸른 안개 ──
export function reflection(F, cx, cy, R) {
  const S = [[-0.16, -0.1, 1], [0.2, 0.17, 0.72]];
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / R; let L = 0;
    for (const [a, b, k] of S) L += k * (exp(-((hypot(x - a, y - b) / 0.42) ** 1.6)) * 0.95 + 0.18 * exp(-((hypot(x - a, y - b) / 0.1) ** 2)));
    const wx = x + (turb(x * 2 + 5, y * 2, 5) - 0.5) * 0.6, wy = y + (turb(x * 2, y * 2 + 3, 5) - 0.5) * 0.6, c = cos(0.62), s = sin(0.62), a = wx * c + wy * s, b = -wx * s + wy * c;
    const streak = turb(a * 2.4 + 9, b * 17, 6), soft = turb(wx * 3 + 1, wy * 3, 6), den = 0.16 + 1.5 * pow(streak, 2.6) + 0.55 * pow(soft, 2), v = L * den * (1 - ss(0.75, 1.15, hypot(x, y)));
    return [r0 + v * 0.3 + v * v * 0.14, g0 + v * 0.5 + v * v * 0.14, b0 + v * 0.95];
  });
  const u = R / 420;
  for (const [a, b, k] of S) F.star(cx + a * R, cy + b * R, rgb('#cfe0ff'), 1.7 * k, 8.5 * u * k, { halo: 0.22, spike: round(120 * u * k), white: 0.75 });
  for (let i = 0; i < 110; i++) F.star(cx + (seed(i + 5) - 0.5) * R * 2, cy + (seed(i + 205) - 0.5) * R * 2, i % 4 ? [0.9, 0.93, 1] : [1, 0.85, 0.68], 0.18 + 0.7 * seed(i + 2) ** 4, (0.8 + 1.8 * seed(i + 9) ** 4) * u, { halo: 0.05 });
}
// ── 암흑 성운: 밝은 배경 앞의 검은 구름(말머리 모양) ──
const HORSE = [[-0.62, 1.4], [-0.5, 0.72], [-0.4, 0.42], [-0.36, 0.12], [-0.5, 0.06], [-0.66, 0.1], [-0.76, 0.0], [-0.72, -0.16], [-0.55, -0.24], [-0.38, -0.36], [-0.24, -0.52], [-0.1, -0.6], [-0.1, -0.74], [-0.02, -0.66], [0.07, -0.62], [0.11, -0.74], [0.17, -0.58], [0.3, -0.46], [0.42, -0.24], [0.46, 0.04], [0.42, 0.3], [0.46, 0.55], [0.62, 0.78], [0.8, 0.95], [0.9, 1.4]];
function inPoly(x, y, P2) { let inside = false, d = 9; for (let i = 0, j = P2.length - 1; i < P2.length; j = i++) { const [ax, ay] = P2[i], [bx, by] = P2[j]; if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside; const vx = bx - ax, vy = by - ay, t = cl(((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy)); d = min(d, hypot(x - ax - vx * t, y - ay - vy * t)); } return inside ? d : -d; }
export function darkNebula(F, cx, cy, R, { wide = 1 } = {}) {
  const u = R / 420;
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / R, wx = x + (turb(x * 1.6 + 2, y * 1.6, 5) - 0.5) * 0.6, wy = y + (turb(x * 1.6, y * 1.6 + 8, 5) - 0.5) * 0.6;
    const top = 1 - ss(0.05, 0.75, wy + 0.12 * wx), cur = pow(turb(wx * 9 + 4, wy * 1.6, 6), 2.4), cloud = turb(wx * 2.6, wy * 2.6 + 30, 7);
    const I = (0.2 + 0.72 * exp(-(((wy + 0.12) / 0.62) ** 2))) * (0.45 + 0.9 * pow(cloud, 1.6)) * (0.7 + 1.3 * cur) * (0.5 + 0.5 * top);
    return [r0 + I * 0.9, g0 + I * 0.24, b0 + I * 0.28];
  });
  bgStars(F, round(F.W * F.H / 1500), 23, 0.8);
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / R, X = x / wide;
    const wx = X + (turb(x * 7 + 2, y * 7, 5) - 0.5) * 0.11, wy = y + (turb(x * 7, y * 7 + 9, 5) - 0.5) * 0.11;
    const d = inPoly(wx, wy, HORSE), base = ss(0.62, 1.02, y + (turb(x * 2.4 + 11, y * 2.4, 6) - 0.5) * 0.85);
    const k = max(ss(-0.035, 0.028, d), base * 0.97), rim = exp(-(((d + 0.045) / 0.028) ** 2)) * (1 - ss(-0.5, 0.25, y)) * (1 - base);
    const inner = turb(x * 6 + 40, y * 6, 6), dk = [0.038 + 0.075 * pow(inner, 3), 0.016 + 0.03 * pow(inner, 3), 0.026 + 0.028 * pow(inner, 3)];
    return [mix(r0 + rim * 0.34, dk[0], k), mix(g0 + rim * 0.17, dk[1], k), mix(b0 + rim * 0.14, dk[2], k)];
  });
  for (let i = 0; i < 9; i++) F.star(cx + (seed(i + 61) - 0.5) * R * 2.1 * wide, cy - (0.55 + 0.4 * seed(i + 71)) * R, [0.92, 0.94, 1], 0.65 + 0.5 * seed(i), (2.4 + 2 * seed(i + 3)) * u, { halo: 0.14, spike: i % 3 ? 0 : round(30 * u) });
}

// ── 은하 ──
const wrap = a => atan2(sin(a), cos(a));
export function galaxyFace(F, cx, cy, R, { bar = 0.36, barAng = -0.82, pitch = 17, arms = [[0, 1], [PI, 1], [H + 0.12, 0.52], [-H + 0.12, 0.52]], spur = true, dust = 1, sd = 1, hii = 1, scale = 1 } = {}) {
  const tp = Math.tan(pitch * PI / 180), r0 = bar * 0.93, u = R / 500;
  // barAng: 그림(아래가 +y)에서 막대의 방향
  const c = cos(barAng), s = sin(barAng);
  const armAt = (r, th, shift = 0, wd = 1) => { let v = 0; for (const [ph, k] of arms) { const ta = barAng + ph + log(max(r, 0.02) / r0) / tp + shift / max(r, 0.2), d = wrap(th - ta) * r * sin(pitch * PI / 180); const w = (0.03 + 0.062 * r) * wd; v += k * exp(-((d / w) ** 2)) * ss(r0 * 0.72, r0 * 1.06, r) * (1 - ss(0.82, 1.05, r)); } return v; };
  F.each((i, j, p0, p1, p2) => {
    const x = (i - cx) / R, y = (j - cy) / R, r = hypot(x, y); if (r > 1.25) return null;
    const th = atan2(y, x), n1 = turb(x * 9 + sd, y * 9, 6), n2 = turb(x * 23 + 4, y * 23 + sd, 5), wob = (turb(x * 4.5 + 8, y * 4.5, 5) - 0.5);
    const a = armAt(r, th + wob * 0.34), d = armAt(r, th + wob * 0.34 + (n1 - 0.5) * 0.3, 0.052, 0.5);
    const disk = exp(-r / 0.43) * (1 - ss(0.8, 1.14, r + (n1 - 0.5) * 0.2));
    const bx = x * c + y * s, by = -x * s + y * c, barI = exp(-(pow(abs(bx) / (bar * 0.94), 4) + pow(abs(by) / 0.07, 2.2))), core = exp(-((r / 0.07) ** 2)), bulge = exp(-((r / 0.12) ** 1.7));
    const clump = 0.35 + 1.7 * pow(n2, 2.2), arm = a * clump;
    let R0 = disk * 0.3 + arm * disk * 0.62, G0 = disk * 0.27 + arm * disk * 0.78, B0 = disk * 0.3 + arm * disk * 1.28;
    R0 += barI * 0.7 + bulge * 0.3 + core * 0.6; G0 += barI * 0.52 + bulge * 0.22 + core * 0.56; B0 += barI * 0.26 + bulge * 0.11 + core * 0.42;
    const lane = dust * min(1, d) * ss(0.25, 0.62, n1) * (1 - core);
    const bl = dust * exp(-(((abs(by) - 0.038 - 0.02 * bx * Math.sign(by) / bar + (n1 - 0.5) * 0.05) / 0.016) ** 2)) * ss(0.05, 0.14, abs(bx)) * (1 - ss(bar * 0.75, bar * 1.0, abs(bx))) * (bx * by > 0 ? 1 : 0.15);
    const k = (1 - 0.66 * lane) * (1 - 0.45 * bl), gr = 0.72 + 0.56 * n2;
    return [p0 + R0 * gr * k, p1 + G0 * gr * k * (1 - 0.04 * lane), p2 + B0 * gr * k * (1 - 0.1 * lane)];
  });
  const put = (r, th, col, k, sz) => F.add(cx + R * r * cos(th), cy + R * r * sin(th), col, k, sz * u);
  // 원반의 별
  for (let i = 0; i < 9000 * scale; i++) { const r = -0.32 * log(1 - seed(i + sd) * 0.955), th = 2 * PI * seed(i * 1.7 + sd); put(r, th, r < 0.3 ? [1, 0.86, 0.62] : [0.9, 0.92, 1], 0.12 + 0.28 * seed(i + 3) ** 3, 0.85); }
  // 팔을 따라 푸른 별 무리와 붉은 가스
  for (const [ai, [ph, k]] of arms.entries()) for (let i = 0; i < 1400 * k * scale; i++) {
    const t = i + ai * 5003 + sd, r = r0 * 0.98 + (0.98 - r0) * pow(seed(t), 1.15), th = barAng + ph + log(r / r0) / tp + gauss(t + 2) * 0.028 / r - 0.015 / r, rr = r + gauss(t + 7) * 0.012;
    if (seed(t + 11) < 0.09 * hii && i % 2 === 0) { put(rr, th, [1, 0.36, 0.55], 0.5 + 0.4 * seed(t + 5), 1.6 + 2.2 * seed(t + 13) ** 3); put(rr, th, [1, 0.45, 0.6], 0.14, 6); }
    else put(rr + gauss(t + 17) * 0.014, th, [0.62, 0.76, 1], 0.2 + 0.8 * seed(t + 9) ** 4, 0.9 + 1.5 * seed(t + 15) ** 4);
  }
  if (spur) for (let i = 0; i < 620 * scale; i++) { const t = i + 90001, dth = (seed(t) - 0.55) * 0.95, r = 0.6 * exp(dth * Math.tan(12 * PI / 180)) + gauss(t + 4) * 0.016, th = H + dth; put(r, th, seed(t + 3) < 0.07 ? [1, 0.4, 0.56] : [0.7, 0.8, 1], 0.14 + 0.5 * seed(t + 8) ** 3, 1.0 + 1.6 * seed(t + 6) ** 4); }
  // 막대와 팽대부의 누런 별
  for (let i = 0; i < 5200 * scale; i++) { const t = i + 40000 + sd, bx = (seed(t) * 2 - 1) * bar * 0.88 + gauss(t + 1) * 0.025, by = gauss(t + 3) * 0.028; F.add(cx + R * (bx * c - by * s), cy + R * (bx * s + by * c), seed(t + 5) < 0.3 ? [1, 0.68, 0.4] : [1, 0.86, 0.56], 0.12 + 0.22 * seed(t + 7) ** 3, 0.95 * u); }
  F.add(cx, cy, [1, 0.94, 0.76], 0.34, R * 0.045);
}
export const ellipticalGalaxy = (F, cx, cy, R, { flat = 0.68, ang = -0.42, sd = 7 } = {}) => {
  const c = cos(ang), s = sin(ang), u = R / 500;
  F.each((i, j, r0, g0, b0) => { const x = (i - cx) / R, y = (j - cy) / R, a = x * c + y * s, b = (-x * s + y * c) / flat, r = hypot(a, b); const I = (0.98 * exp(-((r / 0.14) ** 0.85)) + 0.42 * exp(-r / 0.34)) * (1 - ss(0.7, 1.05, r)) * (0.93 + 0.14 * turb(x * 30, y * 30, 3)); return [r0 + I, g0 + I * 0.86, b0 + I * 0.66]; });
  for (let i = 0; i < 6000; i++) { const r = -0.27 * log(1 - seed(i + sd) * 0.97), th = 2 * PI * seed(i * 1.9 + sd), a = r * cos(th), b = r * sin(th) * flat; F.add(cx + R * (a * c - b * s), cy + R * (a * s + b * c), [1, 0.86, 0.62], 0.08 + 0.2 * seed(i + 2) ** 3, 0.9 * u); }
};
// 옆에서 본 우리은하: 두께 : 지름 = 1 : 20, 가운데 볼록 지름 = 1/6, 가운데 평면의 티끌 띠, 둘레의 구상 성단
export const GLOBS = [[-0.62, -0.3], [-0.34, -0.45], [-0.2, -0.2], [0.02, -0.36], [0.2, -0.17], [0.42, -0.38], [0.66, -0.19], [-0.46, 0.2], [-0.16, 0.34], [-0.04, 0.18], [0.14, 0.43], [0.3, 0.21], [0.56, 0.31], [-0.74, 0.12]];
export function galaxyEdge(F, cx, cy, R, { clusters = true } = {}) {
  const u = R / 700;
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / R; if (abs(x) > 1.15 || abs(y) > 0.6) return null;
    const r = abs(x), n1 = turb(x * 16 + 3, y * 60, 6), n2 = turb(x * 40, y * 90 + 7, 5);
    const th = 0.026 * (1 - ss(0.55, 1.02, r) * 0.55), end = 1 - ss(0.82, 1.02, r + (n1 - 0.5) * 0.12);
    const disk = 1.35 * exp(-pow(abs(y) / th, 1.7)) * exp(-r / 0.85) * end * (0.75 + 0.55 * n2);
    const be = hypot(x / 0.167, y / 0.112), bulge = exp(-pow(be / 0.8, 2.6)), halo = exp(-hypot(x / 0.55, y / 0.3) * 2.6) * 0.1;
    const blue = ss(0.22, 0.75, r);
    let R0 = disk * mix(0.98, 0.66, blue) + bulge * 0.9, G0 = disk * mix(0.83, 0.77, blue) + bulge * 0.74, B0 = disk * mix(0.62, 1.0, blue) + bulge * 0.48;
    const ly = y - (turb(x * 7 + 9, 2, 4) - 0.5) * 0.014, lane = exp(-((ly / (0.0085 + 0.006 * n1)) ** 2)) * (1 - ss(0.8, 1.0, r)) * ss(0.2, 0.62, n2 + n1 * 0.35), k = 1 - 0.85 * lane;
    R0 *= k; G0 *= k * (1 - 0.06 * lane); B0 *= k * (1 - 0.16 * lane);
    return [r0 + R0 + halo * 0.8, g0 + G0 + halo * 0.82, b0 + B0 + halo];
  });
  for (let i = 0; i < 6500; i++) { const x = (seed(i + 2) < 0.5 ? -1 : 1) * min(1, -0.42 * log(1 - seed(i + 7) * 0.9)), y = gauss(i + 11) * 0.02; if (abs(y) < 0.008) continue; F.add(cx + R * x, cy + R * y, abs(x) < 0.25 ? [1, 0.82, 0.55] : [0.76, 0.84, 1], 0.1 + 0.4 * seed(i + 3) ** 4, (0.8 + seed(i + 5) ** 5) * u); }
  for (let i = 0; i < 1800; i++) { const x = gauss(i + 71) * 0.062, y = gauss(i + 271) * 0.044; if (abs(y) < 0.01) continue; F.add(cx + R * x, cy + R * y, [1, 0.84, 0.54], 0.14 + 0.2 * seed(i), 0.9 * u); }
  for (let i = 0; i < 700; i++) { const x = gauss(i + 571) * 0.36, y = gauss(i + 871) * 0.22; F.add(cx + R * x, cy + R * y, [0.95, 0.9, 0.82], 0.06 + 0.14 * seed(i + 1) ** 3, 0.85 * u); }
  if (clusters) for (const [k, [x, y]] of GLOBS.entries()) { const px = cx + R * x, py = cy + R * y; F.add(px, py, [1, 0.8, 0.45], 0.42, 8 * u); for (let i = 0; i < 90; i++) { const rr = abs(gauss(i + k * 331)) * 9 * u, a = 2 * PI * seed(i + k * 97); F.add(px + rr * cos(a), py + rr * sin(a), i % 3 ? rgb(STAR.yellow) : rgb(STAR.orange), 0.4 + 0.5 * seed(i + k) ** 3, 1.15 * u); } }
}
// ── 밤하늘의 은하수: (x0,y0)→(x1,y1) 띠. mid는 가장 넓고 밝은 곳(0~1) ──
export function milkyWay(F, x0, y0, x1, y1, w, { mid = 0.5, k = 1, n = 1 } = {}) {
  const L = hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
  const prof = t => 0.34 + 0.66 * exp(-(((t - mid) / 0.24) ** 2));
  F.each((i, j, r0, g0, b0) => {
    const t = ((i - x0) * ux + (j - y0) * uy) / L, v = (-(i - x0) * uy + (j - y0) * ux) / w, pr = prof(t), vv = v / (0.55 + 0.75 * pr); if (abs(vv) > 2.6) return null;
    const a = t * L / w, n1 = turb(a * 1.3 + 3, v * 1.6, 7), n2 = turb(a * 3.4, v * 3.8 + 9, 6), n3 = turb(a * 9, v * 10, 4);
    const glow = exp(-((vv / (0.62 + 0.5 * (n1 - 0.5))) ** 2)) * pr, core = exp(-(((t - mid) / 0.11) ** 2) - ((v / 0.42) ** 2));
    let I = glow * (0.22 + 1.35 * pow(n1, 2.2) + 0.5 * pow(n2, 3)) * (0.75 + 0.5 * n3) * k;
    const rift = v - (turb(a * 0.9 + 20, 1, 5) - 0.5) * 1.1 - 0.02, lane = exp(-((rift / (0.11 + 0.3 * turb(a * 2.2, 8, 4))) ** 2)) * ss(0.3, 0.66, n2 + 0.3 * n1) * (1 - ss(0.75, 1.0, abs(t - mid) * 2));
    const patch = ss(0.56, 0.74, turb(a * 2.2 + 31, v * 3.2 + 5, 6)) * exp(-((vv / 0.8) ** 2));
    const dk = (1 - 0.82 * min(1, lane * 1.25)) * (1 - 0.6 * patch), warm = exp(-(((t - mid) / 0.3) ** 2));
    return [r0 + (I * mix(0.34, 0.54, warm) + core * 0.34 * k) * dk, g0 + (I * mix(0.39, 0.46, warm) + core * 0.27 * k) * dk * (1 - 0.05 * lane), b0 + (I * mix(0.56, 0.46, warm) + core * 0.18 * k) * dk * (1 - 0.14 * lane)];
  });
  const cnt = round(F.W * F.H * 0.011 * n);
  for (let q = 0; q < cnt; q++) {
    const t = seed(q + 1.5) * 1.1 - 0.05, pr = prof(t), v = gauss(q + 9) * w * 0.55 * (0.55 + 0.75 * pr); if (seed(q + 33) > pr + 0.1) continue;
    const x = x0 + ux * t * L - uy * v, y = y0 + uy * t * L + ux * v, a = t * L / w, vv = v / w;
    const rift = vv - (turb(a * 0.9 + 20, 1, 5) - 0.5) * 1.1; if (abs(rift) < 0.16 && seed(q + 44) < 0.8) continue;
    F.add(x, y, q % 5 === 0 ? [1, 0.84, 0.62] : q % 3 === 0 ? [0.78, 0.85, 1] : [1, 0.97, 0.94], 0.12 + 0.75 * seed(q + 3) ** 8, 0.55 + 0.9 * seed(q + 5) ** 9);
  }
  for (let q = 0; q < 14; q++) { const t = mid + (seed(q + 777) - 0.5) * 0.45, v = (seed(q + 555) - 0.5) * w * 0.8, x = x0 + ux * t * L - uy * v, y = y0 + uy * t * L + ux * v; F.add(x, y, [1, 0.42, 0.55], 0.34, 1.6 + 2.4 * seed(q) ** 3); }
}

// 별 공 하나(가장자리가 조금 어둡고 옅은 쌀알 무늬, 둘레의 빛)
export function starBall(F, cx, cy, R, hex, sd = 1) {
  const c = rgb(hex);
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / R, r = hypot(x, y); if (r > 2.4) return null;
    const halo = exp(-(max(0, r - 1) / 0.2)) * 0.34 + exp(-(max(0, r - 1) / 0.6)) * 0.12, edge = ss(1 + 1.5 / R, 1 - 1.5 / R, r);
    let out = [r0 + c[0] * halo, g0 + c[1] * halo, b0 + c[2] * halo];
    if (edge > 0) { const z = sqrt(max(0, 1 - r * r)), q = 1 / (0.55 + 0.45 * z), g = turb(x * q * 10 + sd, y * q * 10, 4) - 0.5, b = turb(x * q * 2.6 + sd, y * q * 2.6 + 3, 4) - 0.5, limb = 0.8 + 0.2 * pow(z, 0.5), core = 0.22 * pow(z, 2.5);
      const body = c.map(v => mix(v, 1, core) * limb * (1 + 0.16 * g + 0.1 * b)); out = out.map((v, q) => mix(v, body[q], edge)); }
    return out;
  });
}

// ── 탐사 장비 ──
function foil(rep = 2) {
  const q = canvas(512, 512, g => { g.fillStyle = '#808080'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 700; i++) { const x = seed(i + 1) * 512, y = seed(i * 1.9 + 3) * 512, r = 10 + 46 * seed(i + 5) ** 2, v = g.createLinearGradient(x - r, y - r, x + r, y + r), k = 60 + 140 * seed(i + 7); v.addColorStop(0, `rgb(${k},${k},${k})`); v.addColorStop(1, `rgb(${255 - k},${255 - k},${255 - k})`); g.globalAlpha = 0.4; g.fillStyle = v; g.beginPath(); for (let n = 0; n < 4; n++) { const a = n * 1.57 + seed(i + n * 31) * 1.2, rr = r * (0.5 + seed(i * 3 + n)); g.lineTo(x + rr * cos(a), y + rr * sin(a)); } g.fill(); } });
  const t = new THREE.CanvasTexture(q); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t;
}
// 태양 전지판 무늬를 가진 납작한 판. 길이 방향은 x
export function panel(p, w, h, x, y, z, { cells = [8, 4], base = '#1e3566', cell = '#2c4f92', grid = '#aab6c8', frame = 0xc9ced4, t = 0.05 } = {}) {
  const g = grp(p, x, y, z), al = metal(frame, { roughness: 0.34 });
  const q = canvas(1024, 1024 * h / w, (c, W, Hh) => { c.fillStyle = grid; c.fillRect(0, 0, W, Hh); const [nx, ny] = cells, cw = W / nx, ch = Hh / ny; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const v = c.createLinearGradient(i * cw, j * ch, (i + 1) * cw, (j + 1) * ch); v.addColorStop(0, cell); v.addColorStop(1, base); c.fillStyle = v; c.fillRect(i * cw + 3, j * ch + 3, cw - 6, ch - 6); c.strokeStyle = 'rgba(190,205,235,.28)'; c.lineWidth = 1.5; for (let k = 1; k < 3; k++) { c.beginPath(); c.moveTo(i * cw + 3 + k * (cw - 6) / 3, j * ch + 3); c.lineTo(i * cw + 3 + k * (cw - 6) / 3, j * ch + ch - 3); c.stroke(); } } });
  const tx = new THREE.CanvasTexture(q); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const face = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.32, metalness: 0.25 }), side = matte(0x3a3f48);
  mesh(g, new THREE.BoxGeometry(w, h, t), side);
  for (const k of [1, -1]) { const m = mesh(g, new THREE.PlaneGeometry(w - 0.02, h - 0.02), face, 0, 0, k * (t / 2 + 0.002)); if (k < 0) m.rotation.y = PI; }
  for (const k of [-1, 1]) { box(g, w + 0.03, 0.035, t + 0.02, al, 0, k * h / 2, 0, 0.008); box(g, 0.035, h + 0.03, t + 0.02, al, k * w / 2, 0, 0, 0.008); }
  return g;
}
const along = (m, a, b) => { m.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(...b).sub(V3(...a)).normalize()); return m; };
// 뼈대 막대(세모 또는 네모 단면의 트러스)
export function truss(p, a, b, r, mat, { seg = 8, sides = 3, th = 0.014 } = {}) {
  const g = grp(p), A = V3(...a), B = V3(...b), d = B.clone().sub(A).normalize(), u = V3(0, 1, 0).cross(d).lengthSq() > 0.01 ? V3(0, 1, 0).cross(d).normalize() : V3(1, 0, 0), v = d.clone().cross(u);
  const at = (i, k) => { const an = k * 2 * PI / sides + PI / 4; return A.clone().lerp(B, i / seg).addScaledVector(u, r * cos(an)).addScaledVector(v, r * sin(an)).toArray(); };
  for (let k = 0; k < sides; k++) { line(g, at(0, k), at(seg, k), mat, th * 1.3); for (let i = 0; i < seg; i++) { line(g, at(i, k), at(i + 1, (k + 1) % sides), mat, th * 0.8); line(g, at(i, k), at(i, (k + 1) % sides), mat, th); } line(g, at(seg, k), at(seg, (k + 1) % sides), mat, th); }
  return g;
}
// 접시 안테나. +y를 보고 열린다.
export function dish(p, R, x, y, z, { depth = 0.2, feed = true, ribs = 16, color = 0xf1eee6 } = {}) {
  const g = grp(p, x, y, z), wh = paint(color, { roughness: 0.5, side: THREE.DoubleSide }), back = matte(0xc4c0b5, { side: THREE.DoubleSide }), al = metal(0xc8ced6, { roughness: 0.3 }), rib = matte(0xc9c5b9);
  const yd = r => depth * R * (r / R) ** 2;
  const prof = d => N(26, i => { const r = 0.012 + i / 25 * (R - 0.012); return [r, yd(r) + d]; });
  lathe(g, prof(0), wh, 0, 0, 0); lathe(g, prof(-0.035 * R), back, 0, 0, 0);
  torus(g, R, 0.022 * R, al, 0, yd(R) - 0.015 * R, 0).rotation.x = H;
  for (const r of [0.34, 0.67]) torus(g, r * R, 0.006 * R, rib, 0, yd(r * R) + 0.006 * R, 0).rotation.x = H;
  for (let i = 0; i < ribs; i++) { const a = i * 2 * PI / ribs; tube(g, [0.1, 0.4, 0.7, 0.98].map(k => [k * R * cos(a), yd(k * R) + 0.006 * R, k * R * sin(a)]), 0.006 * R, rib); tube(g, [0.14, 0.5, 0.96].map(k => [k * R * cos(a), yd(k * R) - 0.05 * R, k * R * sin(a)]), 0.012 * R, al); }
  if (feed) { const top = 0.55 * R; for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + 0.5, r = 0.76 * R; line(g, [r * cos(a), yd(r), r * sin(a)], [0.11 * R * cos(a), top, 0.11 * R * sin(a)], al, 0.014 * R); } lathe(g, [[0, top - 0.06 * R], [0.13 * R, top], [0.15 * R, top + 0.025 * R], [0, top + 0.03 * R]], al, 0, 0, 0); cyl(g, 0.035 * R, 0.035 * R, 0.12 * R, al, 0, top + 0.08 * R, 0); lathe(g, [[0, 0.02 * R], [0.07 * R, 0.04 * R], [0.05 * R, 0.16 * R], [0.09 * R, 0.22 * R], [0, 0.23 * R]], al, 0, 0, 0); }
  return g;
}

// 우주 망원경: 은빛 원통, 열린 덮개, 태양 전지판 둘, 접시 안테나 둘. 통의 축은 x(입구가 +x)
export function spaceScope(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const fo = foil(2), silver = metal(0xd5dbe2, { roughness: 0.3, metalness: 0.92, bumpMap: fo, bumpScale: 1.4 }), al = metal(0xb9c1ca, { roughness: 0.32 }), D = matte(0x1c2027, { roughness: 0.7 }), gold = metal(0xd5a648, { roughness: 0.34 });
  const tx = grp(g); tx.rotation.z = -H;
  lathe(tx, [[0, -2.02], [0.42, -2.0], [0.62, -1.93], [0.7, -1.82], [0.72, -1.7], [0.72, -0.62], [0.7, -0.58], [0.58, -0.52], [0.57, -0.45], [0.57, 1.9], [0.59, 1.93], [0.59, 1.97], [0.53, 1.97]], silver, 0, 0, 0, 72);
  lathe(tx, [[0.53, 1.97], [0.52, 1.0], [0.5, 0.9], [0, 0.9]], matte(0x07090d, { side: THREE.DoubleSide, roughness: 1 }), 0, 0, 0, 56);
  for (const q of [-1.95, -1.7, -0.62, -0.45, 0.35, 1.2, 1.93]) torus(tx, q < -0.5 ? 0.725 : 0.578, 0.022, al, 0, q, 0).rotation.x = H;
  for (let i = 0; i < 12; i++) { const a = i * PI / 6; line(tx, [0.735 * cos(a), -1.66, 0.735 * sin(a)], [0.735 * cos(a), -0.66, 0.735 * sin(a)], al, 0.009); if (i % 3 === 1) { line(tx, [0.66 * cos(a), -0.3, 0.66 * sin(a)], [0.66 * cos(a), 1.55, 0.66 * sin(a)], gold, 0.014); for (const q of [-0.3, 0.55, 1.55]) line(tx, [0.57 * cos(a), q, 0.57 * sin(a)], [0.66 * cos(a), q, 0.66 * sin(a)], gold, 0.014); } }
  for (let i = 0; i < 5; i++) { const a = 0.5 + i * 1.3; const b = box(tx, 0.3, 0.44, 0.04, matte(i % 2 ? 0xc6ccd3 : 0x9aa3ae, { roughness: 0.55 }), 0.73 * sin(a), -1.18, 0.73 * cos(a), 0.012); b.rotation.y = a; }
  for (const a of [-1.9, -0.6, 0.6, 1.9]) line(tx, [0, 1.62, 0], [0.52 * sin(a), 1.62, 0.52 * cos(a)], al, 0.012);
  cyl(tx, 0.15, 0.15, 0.1, D, 0, 1.62, 0); cyl(tx, 0.11, 0.11, 0.02, metal(0xe6ecf4, { roughness: 0.05 }), 0, 1.56, 0);
  // 덮개: 입구 위쪽 경첩에서 열렸다
  const lid = grp(g, 1.98, 0.57, 0); lid.rotation.z = -0.42; const lm = grp(lid, 0, 0.57, 0); lm.rotation.z = H; cyl(lm, 0.59, 0.59, 0.07, silver, 0, 0, 0, 64); cyl(lm, 0.52, 0.52, 0.02, D, 0, -0.045, 0, 64); torus(lm, 0.59, 0.024, al, 0, 0, 0).rotation.x = H; for (let i = 0; i < 6; i++) line(lm, [0, 0.042, 0], [0.55 * cos(i * PI / 3), 0.042, 0.55 * sin(i * PI / 3)], al, 0.009);
  cyl(g, 0.05, 0.05, 0.24, al, 1.98, 0.58, 0).rotation.x = H;
  for (const k of [-1, 1]) {
    line(g, [0.05, 0, k * 0.57], [0.05, 0, k * 1.0], al, 0.05); ball(g, 0.05, 0, k * 0.62, 0.09, 0.09, 0.09, D);
    const w = grp(g, 0.05, 0, k * 2.15); w.rotation.x = -H * 0.45; panel(w, 1.05, 2.25, 0, 0, 0, { cells: [6, 12], base: '#1a2c55', cell: '#35589c', grid: '#c99a4a' }); line(w, [0, -1.14, 0.05], [0, 1.14, 0.05], gold, 0.022);
    line(g, [-0.15, k * 0.57, 0], [-0.15, k * 1.55, 0], al, 0.028); const d = grp(g, -0.15, k * 1.6, 0); d.rotation.x = k > 0 ? 0.6 : PI - 0.6; dish(d, 0.34, 0, 0, 0, { ribs: 8 });
  }
  g.updateMatrixWorld(true); const W = v => g.localToWorld(V3(...v)).toArray();
  return { tube: W([0.6, 0, 0.58]), lid: W([2.2, 1.1, 0]), panel: W([0.05, 0, 2.2]), antenna: W([-0.15, 1.6, 0]) };
}
// 궤도선: 금빛 몸통, 태양 전지 날개 둘, 큰 접시, 아래를 보는 카메라
export function orbiter(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const fo = foil(1), gold = metal(0xcf9c3e, { roughness: 0.36, metalness: 0.9, bumpMap: fo, bumpScale: 2.6 }), al = metal(0xc8ced6, { roughness: 0.3 }), D = metal(0x30363f, { roughness: 0.45 }), black = matte(0x15181d, { roughness: 0.5 }), wh = paint(0xeeebe2, { roughness: 0.5 }), lens = paint(0x2d4a78, { roughness: 0.04, metalness: 0.5 });
  box(g, 1.15, 1.25, 1.05, gold, 0, 0, 0, 0.07);
  for (const yy of [-0.66, 0.66]) box(g, 1.22, 0.08, 1.12, al, 0, yy, 0, 0.02);
  for (const a of [-0.58, 0.58]) for (const c of [-0.53, 0.53]) line(g, [a, -0.66, c], [a, 0.66, c], al, 0.022);
  for (let i = 0; i < 9; i++) for (const yy of [-0.66, 0.66]) ball(g, -0.52 + i * 0.13, yy, 0.565, 0.015, 0.015, 0.015, D);
  box(g, 0.5, 0.42, 0.04, wh, -0.24, 0.2, 0.545, 0.015); for (let i = 0; i < 6; i++) box(g, 0.44, 0.02, 0.02, al, -0.24, 0.06 + i * 0.056, 0.575, 0.004);
  const neck = grp(g, 0, 0.72, 0); cyl(neck, 0.12, 0.2, 0.2, D, 0, 0.08, 0); const d = grp(neck, 0, 0.2, 0); d.rotation.set(0.66, 0, 0.3); dish(d, 0.92, 0, 0.08, 0);
  for (const k of [-1, 1]) {
    line(g, [k * 0.58, 0, 0], [k * 1.0, 0, 0], al, 0.05); ball(g, k * 0.62, 0, 0, 0.11, 0.11, 0.11, D);
    for (const j of [-1, 1]) line(g, [k * 0.98, 0, 0], [k * 1.12, j * 0.32, 0], al, 0.022);
    const w = grp(g, k * 2.27, 0, 0); w.rotation.x = -0.28; for (let i = 0; i < 3; i++) { panel(w, 0.7, 1.22, (i - 1) * 0.76, 0, 0, { cells: [4, 7] }); if (i < 2) for (const yy of [-0.4, 0.4]) cyl(w, 0.025, 0.025, 0.09, D, (i - 1) * 0.76 + 0.38, yy, 0, 12); }
  }
  const zc = (r1, r2, l, m, xx, yy, zz) => { const k = cyl(g, r1, r2, l, m, xx, yy, zz, 40); return k; };
  zc(0.21, 0.21, 0.55, black, 0.2, -0.95, 0.12); zc(0.235, 0.235, 0.07, al, 0.2, -1.22, 0.12); zc(0.17, 0.17, 0.015, lens, 0.2, -1.26, 0.12); torus(g, 0.19, 0.02, al, 0.2, -0.82, 0.12).rotation.x = H;
  box(g, 0.36, 0.3, 0.34, wh, -0.3, -0.84, 0.24, 0.04); zc(0.075, 0.075, 0.08, D, -0.36, -1.02, 0.3); zc(0.075, 0.075, 0.08, D, -0.18, -1.02, 0.18);
  for (const a of [-0.45, 0.45]) for (const c of [-0.4, 0.4]) { zc(0.035, 0.085, 0.14, al, a, -0.76, c); }
  line(g, [0.58, -0.5, 0.45], [1.25, -1.35, 0.9], al, 0.012); line(g, [-0.58, -0.5, 0.45], [-1.25, -1.35, 0.9], al, 0.012);
  const st = grp(g, 0.34, 0.3, 0.56); st.rotation.set(1.2, 0, -0.3); cyl(st, 0.09, 0.09, 0.2, D, 0, 0.06, 0, 24); cyl(st, 0.12, 0.09, 0.08, black, 0, 0.19, 0, 24);
  g.updateMatrixWorld(true); const W = v => g.localToWorld(V3(...v)).toArray();
  return { dish: W([0.2, 1.6, 0.4]), panel: W([2.3, 0, 0]), camera: W([0.2, -1.2, 0.2]), body: W([0, 0, 0.55]) };
}
// 화성 로버: 바퀴 여섯, 흔들 다리, 카메라 기둥, 로봇 팔, 원자력 전지
export function rover(p, x, y, z, s = 1, turn = -0.55) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const al = metal(0xaeb6bf, { roughness: 0.36 }), D = matte(0x2d3239, { roughness: 0.65 }), wh = paint(0xf0ede4, { roughness: 0.55 }), gold = metal(0xcfa03e, { roughness: 0.42, bumpMap: foil(1), bumpScale: 2 }), tyre = metal(0x8b929b, { roughness: 0.5, metalness: 0.75, side: THREE.DoubleSide }), lens = paint(0x2d4a78, { roughness: 0.04, metalness: 0.5 }), cable = matte(0x1d2026);
  const zc = (par, r1, r2, l, m, xx, yy, zz, n = 36) => { const k = cyl(par, r1, r2, l, m, xx, yy, zz, n); k.rotation.x = H; return k; };
  const wheel = (a, c) => { const w = grp(g, a, 0.43, c); const rim = mesh(w, new THREE.CylinderGeometry(0.43, 0.43, 0.4, 56, 1, true), tyre); rim.rotation.x = H;
    for (const k of [-0.2, 0.2]) torus(w, 0.425, 0.02, al, 0, 0, k);
    for (let i = 0; i < 22; i++) { const q = i * 2 * PI / 22; const b = box(w, 0.04, 0.052, 0.41, al, 0.435 * cos(q), 0.435 * sin(q), 0, 0.008); b.rotation.z = q; }
    zc(w, 0.12, 0.12, 0.3, D, 0, 0, 0); zc(w, 0.07, 0.07, 0.36, al, 0, 0, 0);
    for (let i = 0; i < 6; i++) { const q = i * PI / 3 + 0.2, side = c > 0 ? 0.13 : -0.13; tube(w, [[0.1 * cos(q), 0.1 * sin(q), side], [0.26 * cos(q + 0.28), 0.26 * sin(q + 0.28), side], [0.42 * cos(q + 0.32), 0.42 * sin(q + 0.32), side]], 0.02, al); } };
  for (const c of [-1.08, 1.08]) {
    const k = c * 0.82; for (const a of [-1.42, 0.06, 1.46]) { wheel(a, c); line(g, [a, 0.43, k], [a, 0.43, c * 0.9], al, 0.055); line(g, [a, 0.43, k], [a, 0.82, k], al, 0.055); cyl(g, 0.085, 0.085, 0.2, D, a, 0.8, k); }
    line(g, [-0.12, 1.28, k], [1.46, 0.86, k], al, 0.075); line(g, [-0.12, 1.28, k], [-0.72, 0.98, k], al, 0.075); line(g, [-0.72, 0.98, k], [-1.42, 0.86, k], al, 0.062); line(g, [-0.72, 0.98, k], [0.06, 0.86, k], al, 0.062);
    for (const [a, b] of [[-0.12, 1.28], [-0.72, 0.98]]) zc(g, 0.11, 0.11, 0.18, D, a, b, k);
    line(g, [-0.12, 1.28, k], [-0.12, 1.34, c * 0.66], al, 0.07);
  }
  box(g, 2.6, 0.56, 1.34, wh, 0, 1.48, 0, 0.1); box(g, 2.3, 0.16, 1.2, gold, 0, 1.16, 0, 0.03); box(g, 2.72, 0.09, 1.5, al, 0, 1.79, 0, 0.02);
  for (let i = 0; i < 16; i++) for (const c of [-0.69, 0.69]) ball(g, -1.27 + i * 0.17, 1.84, c, 0.018, 0.012, 0.018, D);
  for (let i = 0; i < 4; i++) box(g, 0.42, 0.34, 0.03, matte(0xd8d4c9), -0.92 + i * 0.5, 1.47, 0.68, 0.012);
  // 카메라 기둥과 머리
  const mx = 0.92, mz = -0.3; cyl(g, 0.12, 0.14, 0.2, D, mx, 1.93, mz); cyl(g, 0.075, 0.085, 1.25, wh, mx, 2.62, mz); cyl(g, 0.1, 0.1, 0.12, D, mx, 3.24, mz);
  const hd = grp(g, mx + 0.04, 3.45, mz); box(hd, 0.42, 0.32, 0.78, wh, 0, 0, 0, 0.06); zc(hd, 0.1, 0.1, 0.14, D, 0.24, 0.0, 0.2).rotation.set(0, 0, H); zc(hd, 0.066, 0.066, 0.02, lens, 0.32, 0.0, 0.2).rotation.set(0, 0, H);
  for (const q of [-0.3, -0.08]) { const e = cyl(hd, 0.075, 0.075, 0.08, D, 0.23, -0.05, q, 24); e.rotation.z = H; const l = cyl(hd, 0.048, 0.048, 0.02, lens, 0.28, -0.05, q, 24); l.rotation.z = H; }
  box(hd, 0.1, 0.1, 0.16, al, 0.22, 0.1, -0.2, 0.02); line(g, [mx - 0.1, 1.84, mz - 0.1], [mx - 0.1, 2.5, mz - 0.08], cable, 0.018);
  // 안테나
  const hga = grp(g, -0.25, 1.83, 0.34); cyl(hga, 0.045, 0.06, 0.3, al, 0, 0.14, 0); const hh = grp(hga, 0, 0.36, 0); hh.rotation.set(0.95, 0, 0.45); cyl(hh, 0.37, 0.37, 0.045, wh, 0, 0, 0, 6); torus(hh, 0.36, 0.014, al, 0, 0.02, 0).rotation.x = H;
  line(g, [-0.78, 1.83, -0.48], [-0.78, 2.7, -0.48], al, 0.022); cyl(g, 0.055, 0.055, 0.2, D, -0.78, 2.78, -0.48);
  cyl(g, 0.13, 0.13, 0.06, gold, 0.25, 1.87, 0.42); line(g, [0.25, 1.89, 0.42], [0.25, 2.02, 0.42], D, 0.015);
  // 원자력 전지
  const rt = grp(g, -1.66, 1.72, 0); rt.rotation.z = 0.72; cyl(rt, 0.2, 0.2, 0.92, matte(0x23272e), 0, 0, 0, 32); for (let i = 0; i < 8; i++) { const f = box(rt, 0.66, 0.82, 0.022, matte(0x3a404a, { roughness: 0.5 }), 0, 0, 0, 0.005); f.rotation.y = i * PI / 8; } for (const q of [-0.48, 0.48]) cyl(rt, 0.23, 0.23, 0.07, al, 0, q, 0, 32); line(g, [-1.3, 1.45, 0.3], [-1.6, 1.62, 0.18], al, 0.04); line(g, [-1.3, 1.45, -0.3], [-1.6, 1.62, -0.18], al, 0.04);
  // 로봇 팔
  const A = [[1.3, 1.42, 0.42], [1.62, 1.55, 0.62], [2.32, 1.92, 0.72], [2.72, 1.02, 0.78]];
  line(g, A[0], A[1], al, 0.09); line(g, A[1], A[2], wh, 0.085); line(g, A[2], A[3], wh, 0.072); for (const a of A.slice(1)) { zc(g, 0.13, 0.13, 0.22, D, ...a); zc(g, 0.07, 0.07, 0.26, al, ...a); }
  tube(g, [[1.35, 1.55, 0.5], [1.9, 1.95, 0.75], [2.4, 2.05, 0.82], [2.8, 1.45, 0.86], [2.74, 1.1, 0.86]], 0.016, cable);
  const t = grp(g, 2.76, 0.78, 0.78); cyl(t, 0.2, 0.2, 0.22, D, 0, 0.06, 0); cyl(t, 0.06, 0.06, 0.3, al, 0, -0.18, 0); cyl(t, 0.012, 0.045, 0.14, al, 0, -0.38, 0); box(t, 0.2, 0.2, 0.3, wh, 0.2, 0.06, 0, 0.04); zc(t, 0.07, 0.07, 0.06, lens, 0.2, 0.06, 0.17); box(t, 0.16, 0.14, 0.22, gold, -0.2, 0.05, 0.05, 0.03);
  g.updateMatrixWorld(true); const W = v => g.localToWorld(V3(...v)).toArray();
  return { camera: W([mx + 0.25, 3.45, mz]), antenna: W([-0.25, 2.2, 0.34]), wheel: W([1.46, 0.43, 1.3]), arm: W([2.32, 1.92, 0.72]), power: W([-1.85, 1.95, 0]), body: W([0, 1.48, 0.7]) };
}
// 국제 우주 정거장: 긴 트러스(x), 태양 전지판 여덟 장, 모듈(z), 방열판, 로봇 팔
export function station(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const al = metal(0xc3cad2, { roughness: 0.34 }), D = metal(0x3a4048, { roughness: 0.45 }), wh = paint(0xeeebe3, { roughness: 0.6 }), mli = paint(0xdcd8cc, { roughness: 0.75, clearcoat: 0 }), gold = metal(0xc99b45, { roughness: 0.4 }), win = paint(0x2d4a78, { roughness: 0.05, metalness: 0.5 });
  truss(g, [-4.6, 0, 0], [4.6, 0, 0], 0.17, al, { seg: 30, sides: 4, th: 0.018 });
  for (let i = -3; i <= 3; i++) box(g, 0.34, 0.2, 0.22, i % 2 ? wh : mli, i * 0.55, 0.02, 0, 0.03);
  for (const xx of [-4.3, -3.15, 3.15, 4.3]) {
    cyl(g, 0.13, 0.13, 0.4, D, xx, 0, 0).rotation.z = H;
    for (const k of [-1, 1]) {
      line(g, [xx, 0, 0], [xx, k * 0.42, 0], al, 0.05); line(g, [xx, k * 0.35, 0], [xx, k * 2.75, 0], al, 0.026);
      const w = grp(g, xx, k * 1.58, 0); w.rotation.y = 0.28;
      for (const j of [-1, 1]) panel(w, 0.4, 2.3, j * 0.235, 0, 0, { cells: [3, 22], base: '#7a5520', cell: '#b98a36', grid: '#3a3020', frame: 0xbfa56a, t: 0.02 });
      box(g, 0.94, 0.05, 0.05, al, xx, k * 0.39, 0, 0.01); box(g, 0.94, 0.05, 0.05, al, xx, k * 2.76, 0, 0.01);
    }
  }
  // 방열판: 주름진 흰 판
  for (const [xx, k] of [[-1.55, -1], [1.55, -1]]) { line(g, [xx, 0, 0], [xx, -0.3, -0.25], al, 0.035); const r = grp(g, xx, -1.05, -0.45); r.rotation.x = 0.28; for (let i = 0; i < 9; i++) { const q = box(r, 0.56, 0.17, 0.025, wh, 0, 0.68 - i * 0.17, (i % 2) * 0.035, 0.006); q.rotation.x = (i % 2 ? 1 : -1) * 0.2; } for (const a of [-0.29, 0.29]) line(r, [a, -0.76, 0.02], [a, 0.76, 0.02], al, 0.012); }
  // 사람이 머무는 모듈
  const mod = (zz, len, r, m, yy = -0.42, xx = 0, axis = 'z') => { const q = grp(g, xx, yy, zz); if (axis === 'z') q.rotation.x = H; else q.rotation.z = H; const L = len / 2; lathe(q, [[0, -L], [r * 0.5, -L], [r * 0.56, -L + 0.03], [r * 0.95, -L + 0.14], [r, -L + 0.18], [r, L - 0.18], [r * 0.95, L - 0.14], [r * 0.56, L - 0.03], [r * 0.5, L], [0, L]], m, 0, 0, 0, 48); for (let i = 0; i <= 3; i++) torus(q, r + 0.006, 0.014, al, 0, -L + 0.18 + i * (len - 0.36) / 3, 0).rotation.x = H; return q; };
  mod(0.05, 1.0, 0.3, mli); mod(1.05, 0.98, 0.33, wh); mod(1.95, 0.8, 0.26, mli); mod(-0.95, 1.0, 0.28, wh); mod(-1.9, 0.9, 0.24, mli); mod(0.95, 0.85, 0.27, wh, -0.42, -0.72, 'x'); mod(0.95, 0.75, 0.25, mli, -0.42, 0.68, 'x');
  line(g, [0, -0.17, 0], [0, -0.3, 0], al, 0.09);
  for (const zz of [0.75, 1.05, 1.35]) { const c = cyl(g, 0.045, 0.045, 0.04, win, 0.21, -0.19, zz); c.rotation.z = -0.75; }
  // 태우고 온 우주선(도킹)
  const sh = grp(g, 0, -0.42, 2.58); sh.rotation.x = H; lathe(sh, [[0, -0.24], [0.13, -0.22], [0.17, -0.14], [0.25, 0.14], [0.25, 0.3], [0.2, 0.36], [0, 0.37]], wh, 0, 0, 0, 40); torus(sh, 0.252, 0.014, D, 0, 0.16, 0).rotation.x = H;
  for (const k of [-1, 1]) { const q = grp(g, k * 0.62, -0.42, 2.82); q.rotation.x = H; panel(q, 0.62, 0.24, 0, 0, 0, { cells: [6, 2], t: 0.02 }); line(g, [k * 0.24, -0.42, 2.82], [k * 0.33, -0.42, 2.82], al, 0.016); }
  // 로봇 팔
  const A = [[0.34, -0.3, 1.1], [1.15, 0.45, 1.3], [1.75, -0.25, 1.75], [1.95, -0.45, 1.9]]; for (let i = 0; i < 3; i++) line(g, A[i], A[i + 1], i < 2 ? wh : D, 0.045); for (const a of A) ball(g, ...a, 0.075, 0.075, 0.075, D);
  line(g, [0, -0.7, 1.0], [0, -1.2, 1.0], al, 0.012); const an = grp(g, 0.9, 0.3, 0); line(g, [0.9, 0.17, 0], [0.9, 0.55, 0], al, 0.02); dish(an, 0.22, 0, 0.3, 0, { ribs: 8 });
  g.updateMatrixWorld(true); const W = v => g.localToWorld(V3(...v)).toArray();
  return { panel: W([3.7, 1.9, 0]), truss: W([2.2, 0, 0]), module: W([0, -0.42, 1.2]), radiator: W([-1.55, -1.5, -0.3]), ship: W([0, -0.42, 2.7]) };
}
// 금빛 음반의 겉면 무늬
export function recordCanvas(S = 1024, { inner = false } = {}) {
  return canvas(S, S, g => {
    const m = S / 2, R = S * 0.49;
    const v = g.createLinearGradient(S * 0.1, 0, S * 0.9, S); v.addColorStop(0, '#f7dc8a'); v.addColorStop(0.35, '#d9a93f'); v.addColorStop(0.55, '#f2cf72'); v.addColorStop(0.8, '#b98a2c'); v.addColorStop(1, '#e6bd58'); g.fillStyle = v; g.beginPath(); g.arc(m, m, R, 0, 7); g.fill();
    for (let r = R * 0.965; r > R * (inner ? 0.36 : 0.86); r -= S * 0.0042) { g.strokeStyle = `rgba(${seed(r) > 0.5 ? '90,60,10' : '255,240,190'},${0.22 + 0.2 * seed(r + 1)})`; g.lineWidth = S * 0.0016; g.beginPath(); g.arc(m, m, r, 0, 7); g.stroke(); }
    g.strokeStyle = '#7a5410'; g.fillStyle = '#7a5410'; g.lineWidth = S * 0.0052; g.lineCap = 'round';
    const c = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }, l = (a, b, d, e) => { g.beginPath(); g.moveTo(a, b); g.lineTo(d, e); g.stroke(); };
    if (inner) { g.fillStyle = '#e9c566'; g.beginPath(); g.arc(m, m, R * 0.34, 0, 7); g.fill(); c(m, m, R * 0.34); c(m, m, R * 0.3); g.fillStyle = '#5a3c08'; g.beginPath(); g.arc(m, m, R * 0.035, 0, 7); g.fill(); return; }
    for (const rr of [0.84, 0.985]) c(m, m, R * rr);
    // 왼쪽 위: 음반과 바늘
    const ax = m - R * 0.34, ay = m - R * 0.36; c(ax, ay, R * 0.2); c(ax, ay, R * 0.05); for (let i = 0; i < 36; i++) { const a = i * PI / 18; l(ax + R * 0.215 * cos(a), ay + R * 0.215 * sin(a), ax + R * (i % 2 ? 0.235 : 0.245) * cos(a), ay + R * (i % 2 ? 0.235 : 0.245) * sin(a)); } l(ax + R * 0.14, ay - R * 0.22, ax + R * 0.14, ay - R * 0.1);
    l(ax - R * 0.2, ay + R * 0.3, ax + R * 0.2, ay + R * 0.3); l(ax - R * 0.02, ay + R * 0.27, ax + R * 0.02, ay + R * 0.33);
    // 오른쪽 위: 신호와 그림의 틀
    const bx = m + R * 0.08, by = m - R * 0.52; g.beginPath(); g.moveTo(bx, by + R * 0.06); for (let i = 0; i < 9; i++) { g.lineTo(bx + R * 0.055 * i + R * 0.02, by - R * 0.03); g.lineTo(bx + R * 0.055 * i + R * 0.045, by + R * 0.06); } g.stroke();
    g.strokeRect(bx, by + R * 0.13, R * 0.46, R * 0.2); for (let i = 1; i < 12; i++) l(bx + R * 0.038 * i, by + R * 0.13 + (i % 2 ? 0 : R * 0.1), bx + R * 0.038 * i, by + R * 0.23 + (i % 2 ? 0 : R * 0.1));
    g.strokeRect(bx + R * 0.08, by + R * 0.4, R * 0.3, R * 0.22); c(bx + R * 0.23, by + R * 0.51, R * 0.065);
    // 왼쪽 아래: 맥동 별까지의 방향
    const px = m - R * 0.3, py = m + R * 0.32; for (let i = 0; i < 15; i++) { const a = -0.2 + i * 0.43 + 0.2 * seed(i), L = R * (i === 14 ? 0.62 : 0.16 + 0.24 * seed(i + 3)), ex = px + L * cos(a), ey = py + L * sin(a); if (hypot(ex - m, ey - m) > R * 0.8) { const k = 0.6; l(px, py, px + L * k * cos(a), py + L * k * sin(a)); continue; } l(px, py, ex, ey); g.lineWidth = S * 0.0035; for (let q = 0; q < 6; q++) { const t = 0.55 + q * 0.07, qx = px + L * t * cos(a), qy = py + L * t * sin(a); l(qx - 7 * sin(a), qy + 7 * cos(a), qx + 7 * sin(a), qy - 7 * cos(a)); } g.lineWidth = S * 0.0052; }
    // 오른쪽 아래: 수소 원자 둘
    const hx = m + R * 0.3, hy = m + R * 0.5; for (const k of [-1, 1]) { c(hx + k * R * 0.14, hy, R * 0.095); g.beginPath(); g.arc(hx + k * R * 0.14, hy - R * 0.095, R * 0.014, 0, 7); g.fill(); g.beginPath(); g.arc(hx + k * R * 0.14, hy, R * 0.022, 0, 7); g.fill(); } l(hx - R * 0.045, hy, hx + R * 0.045, hy); l(hx, hy - R * 0.03, hx, hy + R * 0.03);
  });
}
export function record(p, R, x, y, z, { inner = false, face = 'z' } = {}) {
  const g = grp(p, x, y, z), t = new THREE.CanvasTexture(recordCanvas(1024, { inner })); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const rim = cyl(g, R, R, R * 0.06, metal(0xd9a93f, { roughness: 0.3 }), 0, 0, 0, 96); rim.rotation.x = H;
  mesh(g, new THREE.CircleGeometry(R * 0.985, 96), new THREE.MeshStandardMaterial({ map: t, roughness: 0.42, metalness: 0.32 }), 0, 0, R * 0.031);
  torus(g, R * 0.99, R * 0.012, metal(0xf0cb6c, { roughness: 0.24 }), 0, 0, R * 0.032);
  return g;
}
// 보이저호: 큰 접시 안테나, 긴 자력계 막대, 원자력 전지 셋, 카메라 막대, 긴 채찍 안테나 둘, 금빛 음반
export function voyager(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const fo = foil(1), black = matte(0x22252c, { roughness: 0.55, bumpMap: fo, bumpScale: 1.6 }), al = metal(0xc8ced6, { roughness: 0.3 }), D = metal(0x363c44, { roughness: 0.45 }), wh = paint(0xeeebe2, { roughness: 0.55 }), gold = metal(0xc99b45, { roughness: 0.36, bumpMap: fo, bumpScale: 2 }), lens = paint(0x2d4a78, { roughness: 0.04, metalness: 0.5 });
  // 접시는 앞(+z)을 조금 위로 본다
  const d = grp(g, 0, 0.14, 0.05); d.rotation.x = 0.5; dish(d, 1.55, 0, 0.2, 0, { depth: 0.2 }); cyl(d, 0.5, 0.62, 0.22, black, 0, 0.08, 0, 48); torus(d, 0.56, 0.022, al, 0, 0.09, 0).rotation.x = H;
  // 십각기둥 몸통
  const bus = grp(g, 0, -0.42, -0.06); bus.rotation.x = 0.3;
  const hull = cyl(bus, 0.86, 0.86, 0.46, black, 0, 0, 0, 10); hull.rotation.y = PI / 10;
  for (const yy of [-0.235, 0.235]) { const t = torus(bus, 0.86, 0.022, al, 0, yy, 0, 0); t.visible = false; const P10 = N(11, i => { const a = i * PI / 5 + PI / 10; return [0.868 * sin(a), yy, 0.868 * cos(a)]; }); for (let i = 0; i < 10; i++) line(bus, P10[i], P10[i + 1], al, 0.022); }
  for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 10; line(bus, [0.868 * sin(a), -0.235, 0.868 * cos(a)], [0.868 * sin(a), 0.235, 0.868 * cos(a)], al, 0.016); const b = i * PI / 5 + PI / 5, q = grp(bus, 0.825 * sin(b), 0, 0.825 * cos(b)); q.rotation.y = b; if (i === 9) record(q, 0.215, 0, 0, 0.03); else if (i % 2) { box(q, 0.4, 0.34, 0.02, metal(0x9aa3ae, { roughness: 0.4 }), 0, 0, 0.005, 0.006); for (let k = 0; k < 5; k++) box(q, 0.36, 0.022, 0.015, al, 0, -0.12 + k * 0.06, 0.022, 0.003); } else box(q, 0.34, 0.3, 0.03, gold, 0, 0, 0.005, 0.01); }
  for (let i = 0; i < 8; i++) { const a = i * PI / 4; line(g, [0.74 * sin(a), -0.19, -0.06 + 0.72 * cos(a)], [0.5 * sin(a + 0.4), 0.16, 0.05 + 0.45 * cos(a + 0.4)], al, 0.016); }
  // 자력계 막대: 아주 길고 가늘다
  const M0 = [-0.75, -0.5, -0.1], M1 = [-5.6, -2.45, 0.2]; truss(g, M0, M1, 0.085, al, { seg: 34, sides: 3, th: 0.009 });
  for (const k of [0.55, 1]) { const q = M0.map((v, i) => mix(v, M1[i], k)); box(g, 0.2, 0.17, 0.17, gold, ...q, 0.03); box(g, 0.24, 0.03, 0.2, al, q[0], q[1] + 0.1, q[2], 0.005); }
  // 원자력 전지 셋을 단 막대
  const R0 = [0.7, -0.55, -0.1], R1 = [1.55, -1.02, 0], R2 = [2.95, -1.78, 0.2]; truss(g, R0, R1, 0.1, al, { seg: 6, sides: 3, th: 0.014 }); line(g, R1, R2, al, 0.03);
  const dir = V3(...R2).sub(V3(...R1)).normalize();
  for (let k = 0; k < 3; k++) { const c = V3(...R1).lerp(V3(...R2), 0.18 + k * 0.36), q = grp(g, c.x, c.y, c.z); q.quaternion.setFromUnitVectors(V3(0, 1, 0), dir); cyl(q, 0.19, 0.19, 0.36, black, 0, 0, 0, 32); for (let i = 0; i < 8; i++) { const f = box(q, 0.56, 0.34, 0.018, D, 0, 0, 0, 0.004); f.rotation.y = i * PI / 8; } for (const e of [-0.2, 0.2]) cyl(q, 0.21, 0.21, 0.035, al, 0, e, 0, 32); }
  // 카메라와 관측 장비 막대
  const S0 = [0.75, -0.35, -0.2], S1 = [2.75, 0.55, -0.4]; truss(g, S0, S1, 0.09, al, { seg: 12, sides: 3, th: 0.012 });
  const sp = grp(g, ...S1); box(sp, 0.34, 0.34, 0.34, black, 0.08, 0.02, 0, 0.04);
  const eye = (r, l, yy, xx) => { const c = cyl(sp, r, r, l, D, xx, yy, 0.3, 32); c.rotation.x = H; const f = cyl(sp, r * 1.12, r * 1.12, 0.05, al, xx, yy, 0.3 + l / 2, 32); f.rotation.x = H; const e = cyl(sp, r * 0.78, r * 0.78, 0.012, lens, xx, yy, 0.3 + l / 2 + 0.03, 32); e.rotation.x = H; };
  eye(0.15, 0.52, 0.16, 0.12); eye(0.09, 0.3, -0.16, 0.02); box(sp, 0.24, 0.18, 0.36, wh, 0.3, -0.14, 0.12, 0.04); cyl(sp, 0.07, 0.07, 0.3, gold, -0.16, 0.24, 0.05);
  const mid = S0.map((v, i) => mix(v, S1[i], 0.62)); box(g, 0.22, 0.2, 0.22, gold, mid[0], mid[1] + 0.16, mid[2], 0.04); cyl(g, 0.09, 0.05, 0.18, D, mid[0] - 0.4, mid[1] - 0.05, mid[2] + 0.14).rotation.x = 1.2;
  // 긴 채찍 안테나 둘
  for (const e of [[-2.6, -3.3, 0.6], [1.0, -3.6, 0.9]]) line(g, [e[0] > 0 ? 0.25 : -0.35, -0.68, -0.05], e, al, 0.012);
  g.updateMatrixWorld(true); const W = v => g.localToWorld(V3(...v)).toArray();
  const rec = bus.localToWorld(V3(0.86 * sin(2 * PI), 0, 0.86)).toArray();
  return { dish: W([0.9, 0.55, 0.75]), mag: W([-3.9, -1.83, -0.16]), power: W(R1.map((v, i) => mix(v, R2[i], 0.54))), camera: W([S1[0] + 0.1, S1[1] + 0.16, S1[2] + 0.55]), body: W([0.6, -0.4, 0.2]), whip: W([0.65, -2.4, 0.3]), rec };
}
