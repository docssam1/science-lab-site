// 중등 2-2 4단원 「별과 우주」 3D 그림. 글자·화살표는 넣지 않고 이름표 자리만 돌려준다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball } from './parts-water.js';
import { N, fbm, noise, cl, ss, mix, land, tree, grass, pebble, boulder, child, house } from './parts-land.js';
import { night } from './parts-s42-u01.js';
import * as M from './parts-m12-u03.js';
import { satellite } from './parts-m12-u01.js';
import * as U from './parts-m22-u04.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P, PI = Math.PI, H = PI / 2, { sin, cos, exp, hypot, max, min, pow, round, abs } = Math;
const { art, canvas, field, bgStars, STAR, rgb, bare } = U;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), clamp1 = v => max(-1, min(1, v));

const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 220, view: [8, 7], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const flat = (build, o = {}) => one(build, { elev: 0, turn: 0, view: [4.4, 4.4], look: [0, 0, 0], ground: 0, px: 230, ...o });
const full = (w, h, build, o = {}) => flat(build, { view: [w, h], bleed: true, px: 200, ...o });
// 점과 구름으로 그린 천체 그림. draw(F, 가로, 세로)는 이름표 자리를 그림 점 [x, y]로 돌려준다.
const sky = (w, h, draw, K = 220, bg) => full(w, h, p => { const F = field(w * K, h * K, bg); const at = draw(F, F.W, F.H) || {}; art(p, F.canvas(), w, h); return Object.fromEntries(Object.entries(at).map(([n, [x, y]]) => [n, [x / K - w / 2, h / 2 - y / K, 0]])); }, { px: K });
// 여러 칸을 나란히. cells = [[그리기, 이름표 앞말]], 칸 사이는 흰 틈
const strip = (w, h, cells, { K = 220, gap = 0.12, bg } = {}) => full(w, h, p => { const n = cells.length, cw = (w - gap * (n - 1)) / n, at = {};
  cells.forEach(([name, draw], i) => { const F = field(cw * K, h * K, bg), x = -w / 2 + cw / 2 + i * (cw + gap); const a = draw(F, F.W, F.H) || {}; art(p, F.canvas(), cw, h, x, 0, 0); at[name] = [x, -h / 2 + 0.25, 0]; for (const [k, [u, v]] of Object.entries(a)) at[k] = [x + u / K - cw / 2, h / 2 - v / K, 0]; });
  return at; }, { px: K });

// ── 천체 ──
const openC = (sd = 3) => (F, W, Hh) => { bgStars(F, round(W * Hh / 2600), 11, 0.6); U.openCluster(F, W / 2, Hh / 2, min(W, Hh) * 0.47, sd); };
const globC = (F, W, Hh) => { bgStars(F, round(W * Hh / 2600), 11, 0.6); U.globular(F, W / 2, Hh / 2, min(W, Hh) * 0.46, 5, { n: round(min(W, Hh) * 12) }); };
const emit = (F, W, Hh) => { bgStars(F, round(W * Hh / 1100), 31, 0.75); U.emission(F, W / 2, Hh / 2, min(W, Hh) * 0.5); };
const reflect = (F, W, Hh) => { bgStars(F, round(W * Hh / 1500), 17, 0.7); U.reflection(F, W / 2, Hh / 2, min(W, Hh) * 0.52); };
const dark = (F, W, Hh) => U.darkNebula(F, W / 2, Hh * 0.52, Hh * 0.46);
const spiral = (F, W, Hh, x = W / 2, R = min(W, Hh) * 0.45) => { U.galaxyFace(F, x, Hh / 2, R, { bar: 0.07, barAng: 0.4, pitch: 17, arms: [[0, 1], [PI, 1], [H * 1.1, 0.55], [-H * 0.9, 0.45]], spur: false, sd: 3 }); };
const barred = (F, W, Hh, x = W / 2, R = min(W, Hh) * 0.45) => { U.galaxyFace(F, x, Hh / 2, R, { bar: 0.44, barAng: -0.55, pitch: 16, arms: [[0, 1], [PI, 1], [H, 0.22], [-H, 0.22]], spur: false, sd: 9 }); };
const ellip = (F, W, Hh, x = W / 2, R = min(W, Hh) * 0.47) => { U.ellipticalGalaxy(F, x, Hh / 2, R); };
// 별 공을 한 줄로
const starRow = (w, h, cols, R, K = 240) => sky(w, h, (F, W, Hh) => { bgStars(F, round(W * Hh / 9000), 3, 0.35); const at = {}, n = cols.length; cols.forEach((c, i) => { const x = W * (i + 0.5) / n; U.starBall(F, x, Hh / 2, R * K, STAR[c], i * 3 + 1); at[c] = [x, Hh / 2]; at[c + 'Top'] = [x, Hh / 2 - R * K]; at[c + 'Bottom'] = [x, Hh / 2 + R * K]; }); return at; }, K);
const starOne = c => sky(2, 2, (F, W, Hh) => { U.starBall(F, W / 2, Hh / 2, 0.62 * 300, STAR[c], 4); return { c: [W / 2, Hh / 2] }; }, 300);

// ── 연필과 손, 뒤 배경 ──
function pencil(p, x, y0, y1, z, r = 0.11) {
  const g = grp(p, x, 0, z), yel = paint(0xf2b824, { roughness: 0.4, flatShading: true }), L = y1 - y0;
  cyl(g, r, r, L - 0.62, yel, 0, y0 + (L - 0.62) / 2, 0, 6);
  cyl(g, r * 0.3, r, 0.4, matte(0xe0b27a, { flatShading: true }), 0, y1 - 0.42, 0, 6); cyl(g, 0.004, r * 0.3, 0.17, metal(0x3a3d44, { roughness: 0.35 }), 0, y1 - 0.135, 0, 12);
  cyl(g, r * 1.05, r * 1.05, 0.2, metal(0xcfd4da, { roughness: 0.3 }), 0, y0 - 0.1, 0, 24); for (const q of [-0.16, -0.1, -0.04]) torus(g, r * 1.05, 0.008, metal(0x9aa1aa), 0, y0 + q, 0).rotation.x = H;
  lathe(g, [[0, -0.42], [r * 0.6, -0.415], [r * 0.92, -0.39], [r, -0.34], [r, -0.2], [0, -0.2]], paint(0xe98a94, { roughness: 0.6 }), 0, y0, 0, 24);
  return g;
}
// 연필을 쥔 주먹(아래에서 올라온 팔)
function fist(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z), skin = matte(0xf0c49c, { roughness: 0.6 }), nail = paint(0xf7d9c8, { roughness: 0.35 }); g.scale.setScalar(s);
  for (let i = 0; i < 4; i++) { const yy = 0.2 - i * 0.19, r = 0.095 - i * 0.006; tube(g, [[0.27, yy, -0.06], [0.2, yy + 0.01, 0.14], [0.02, yy, 0.21], [-0.15, yy - 0.01, 0.13], [-0.18, yy - 0.02, 0.0]], r, skin, { n: 30 }); ball(g, -0.18, yy - 0.02, 0.0, r, r, r, skin); ball(g, 0.27, yy, -0.06, r, r, r, skin); }
  ball(g, 0.2, -0.12, -0.08, 0.27, 0.4, 0.2, skin); tube(g, [[0.32, -0.32, 0], [0.18, 0.06, 0.18], [0.04, 0.3, 0.14]], 0.105, skin, { n: 30 }); ball(g, 0.04, 0.3, 0.14, 0.104, 0.104, 0.104, skin); ball(g, 0.05, 0.31, 0.232, 0.05, 0.068, 0.018, nail);
  tube(g, [[0.2, -0.3, -0.08], [0.42, -0.9, -0.05], [0.72, -1.9, 0]], 0.23, skin, { n: 30 });
  tube(g, [[0.46, -1.02, -0.04], [0.78, -2.1, 0.02], [1.0, -2.9, 0.05]], 0.31, matte(0x3f7d68, { roughness: 0.9 }), { n: 30 });
  return g;
}
function wallArt(g, W, Hh) {
  const u = W / 4.7; g.fillStyle = '#efe6d2'; g.fillRect(0, 0, W, Hh);
  g.strokeStyle = 'rgba(150,130,95,.2)'; g.lineWidth = 3; for (let x = 0; x <= W; x += u * 0.47) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, Hh); g.stroke(); }
  // 액자 셋: 산, 꽃, 배
  const frame = (cx, cy, w, h, sky2, draw) => { g.fillStyle = 'rgba(80,60,30,.18)'; g.fillRect(cx - w / 2 + 12, cy - h / 2 + 14, w, h); g.fillStyle = '#8a5a30'; g.fillRect(cx - w / 2, cy - h / 2, w, h); g.fillStyle = '#b98a54'; g.fillRect(cx - w / 2 + 8, cy - h / 2 + 8, w - 16, h - 16); g.save(); g.beginPath(); g.rect(cx - w / 2 + 22, cy - h / 2 + 22, w - 44, h - 44); g.clip(); g.fillStyle = sky2; g.fillRect(cx - w / 2, cy - h / 2, w, h); draw(cx, cy, w, h); g.restore(); };
  const fy = Hh * 0.33, fw = u * 1.05, fh = u * 1.12;
  frame(u * 0.85, fy, fw, fh, '#bfe0f0', (x, y, w, h) => { g.fillStyle = '#5d8c6a'; g.beginPath(); g.moveTo(x - w / 2, y + h / 2); g.lineTo(x - w * 0.12, y - h * 0.14); g.lineTo(x + w * 0.08, y + h * 0.12); g.lineTo(x + w * 0.22, y - h * 0.02); g.lineTo(x + w / 2, y + h / 2); g.fill(); g.fillStyle = '#f0b93a'; g.beginPath(); g.arc(x + w * 0.22, y - h * 0.24, w * 0.09, 0, 7); g.fill(); });
  frame(u * 2.35, fy, fw, fh, '#f7e6c8', (x, y, w, h) => { g.strokeStyle = '#4c7f47'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, y + h * 0.4); g.lineTo(x, y - h * 0.05); g.stroke(); g.fillStyle = '#d9624a'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x + cos(i * PI / 3) * w * 0.13, y - h * 0.1 + sin(i * PI / 3) * w * 0.13, w * 0.1, w * 0.065, i * PI / 3, 0, 7); g.fill(); } g.fillStyle = '#f0c440'; g.beginPath(); g.arc(x, y - h * 0.1, w * 0.075, 0, 7); g.fill(); });
  frame(u * 3.85, fy, fw, fh, '#d9e8f5', (x, y, w, h) => { g.fillStyle = '#3f6f9f'; g.fillRect(x - w / 2, y + h * 0.12, w, h); g.fillStyle = '#a5542e'; g.beginPath(); g.moveTo(x - w * 0.28, y + h * 0.1); g.lineTo(x + w * 0.28, y + h * 0.1); g.lineTo(x + w * 0.17, y + h * 0.24); g.lineTo(x - w * 0.17, y + h * 0.24); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, y - h * 0.3); g.lineTo(x, y + h * 0.06); g.lineTo(x + w * 0.22, y + h * 0.06); g.fill(); g.fillStyle = '#e4a23a'; g.beginPath(); g.moveTo(x - 8, y - h * 0.22); g.lineTo(x - 8, y + h * 0.06); g.lineTo(x - w * 0.2, y + h * 0.06); g.fill(); });
  // 눈금 띠
  const by = Hh * 0.62; g.fillStyle = '#fdfaf1'; g.fillRect(u * 0.15, by, u * 4.4, u * 0.3); g.strokeStyle = '#5a5348'; for (let i = 0; i <= 44; i++) { g.lineWidth = i % 4 === 2 ? 7 : 3; g.beginPath(); g.moveTo(u * (0.15 + i * 0.1), by); g.lineTo(u * (0.15 + i * 0.1), by + u * (i % 4 === 2 ? 0.2 : 0.1)); g.stroke(); }
  g.fillStyle = '#d8c7a4'; g.fillRect(0, Hh * 0.86, W, Hh * 0.14); g.fillStyle = '#bda67c'; g.fillRect(0, Hh * 0.86, W, 10);
}
const eyeView = (p, x, px) => { art(p, canvas(1034, 748, wallArt), 4.7, 3.4, x, 0, -3); const g = grp(p, x, 0, 0); pencil(g, px, -0.95, 1.15, 0, 0.13); fist(g, px, -1.02, 0, 0.95); return g; };

// ── 탐사 장비가 놓이는 배경 ──
function spaceBack(F, W, Hh, { earth = 0, body = null, sd = 5 } = {}) {
  bgStars(F, round(W * Hh / 2400), sd, 0.55);
  if (earth) { const R = W * 1.05, cx = W * 0.42, cy = Hh + R - Hh * earth; F.each((i, j, r, g, b) => { const d = hypot(i - cx, j - cy) - R; if (d > R * 0.05) return null; if (d > 0) { const a = exp(-d / (R * 0.011)); return [r + 0.2 * a, g + 0.45 * a, b + 0.9 * a]; } const u = i / W * 7, v = j / W * 7, cloud = ss(0.5, 0.72, U.turb(u * 1.4 + 3, v * 2.4, 6)), ground = ss(0.53, 0.58, U.turb(u * 0.8 + 11, v * 0.9 + 4, 6)), rim = exp(d / (R * 0.03)), lit = 0.55 + 0.45 * cl(1 - (i - W * 0.2) / W); let c = [0.04, 0.17, 0.42]; const t = U.turb(u * 4, v * 4, 5); c = c.map((q, k) => mix(q, [0.2 + 0.25 * t, 0.3 + 0.1 * t, 0.13][k], ground)); c = c.map(q => mix(q, 0.93, cloud * 0.9)); return [c[0] * lit + 0.18 * rim, c[1] * lit + 0.38 * rim, c[2] * lit + 0.62 * rim]; }); }
  if (body) { const [cx, cy, R] = [W * body[0], Hh * body[1], W * body[2]]; F.each((i, j, r, g, b) => { const x = (i - cx) / R, y = (j - cy) / R, q = hypot(x, y); if (q > 1.08) return null; const a = cl((1 - q) * R + 0.5), air = exp(-abs(q - 1) / 0.025) * 0.35; if (a <= 0) return [r + air * 0.9, g + air * 0.55, b + air * 0.35]; const z = Math.sqrt(max(0, 1 - q * q)), L = cl(-0.55 * x - 0.45 * y + 0.7 * z), la = Math.asin(clamp1(y + 0.22 * x)), band = U.turb(Math.atan2(x, z) * 1.1 + 2, la * 9, 6), tex = U.turb(x * 6 + 9, y * 6, 6), c = [0.82, 0.55, 0.34].map((v, k) => mix(v, [0.93, 0.8, 0.6][k], ss(0.42, 0.66, band)) * (0.7 + 0.6 * tex) * (0.08 + 0.95 * L)); return [mix(r, c[0] + air, a), mix(g, c[1] + air * 0.6, a), mix(b, c[2] + air * 0.4, a)]; }); }
}
function marsBack(g, W, Hh, gy, shadow) {
  const v = g.createLinearGradient(0, 0, 0, Hh * gy); v.addColorStop(0, '#c99b76'); v.addColorStop(1, '#eccaa0'); g.fillStyle = v; g.fillRect(0, 0, W, Hh);
  const hill = (base, amp, col, sd) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, Hh); for (let x = 0; x <= W; x += 6) g.lineTo(x, Hh * (base - amp * cl(0.5 + 2.2 * (U.turb(x / W * 4.5 + sd, sd, 5) - 0.5), 0, 1))); g.lineTo(W, Hh); g.fill(); };
  hill(gy + 0.015, 0.2, '#c08562', 3); hill(gy + 0.035, 0.12, '#a86440', 9);
  const w = g.createLinearGradient(0, Hh * gy, 0, Hh); w.addColorStop(0, '#c67a4c'); w.addColorStop(0.3, '#d68a56'); w.addColorStop(1, '#a85a36'); g.fillStyle = w; g.fillRect(0, Hh * gy, W, Hh);
  for (let i = 0; i < 2600; i++) { const t = seed(i + 2) ** 1.4, y = Hh * (gy + t * (1 - gy)), x = seed(i * 1.7 + 5) * W, r = (1.5 + 11 * seed(i + 9) ** 4) * (0.3 + t); g.fillStyle = `rgba(70,30,14,${0.22 + 0.3 * seed(i)})`; g.beginPath(); g.ellipse(x + r * 0.3, y + r * 0.2, r, r * 0.45, 0, 0, 7); g.fill(); g.fillStyle = `rgb(${150 + 70 * seed(i + 3)},${82 + 45 * seed(i + 3)},${52 + 30 * seed(i + 3)})`; g.beginPath(); g.ellipse(x, y - r * 0.12, r * 0.85, r * 0.5, 0, 0, 7); g.fill(); }
  if (shadow) { const [sx, sy, rx, ry] = shadow; g.save(); g.translate(sx * W, sy * Hh); g.scale(1, ry * Hh / (rx * W)); const s = g.createRadialGradient(0, 0, 0, 0, 0, rx * W); s.addColorStop(0, 'rgba(50,18,6,.7)'); s.addColorStop(0.65, 'rgba(50,18,6,.45)'); s.addColorStop(1, 'rgba(50,18,6,0)'); g.fillStyle = s; g.beginPath(); g.arc(0, 0, rx * W, 0, 7); g.fill(); g.restore(); }
}
// 한 칸 그리기: 배경 + 장비. (cx, cy)는 칸 가운데, w·h는 칸 크기. 이름표 자리를 돌려준다.
const K2 = 230;
const holder = (p, x, y, rx, ry, rz = 0) => { const a = grp(p, x, y, 0); a.rotation.x = rx; const b = grp(a); b.rotation.z = rz; const c = grp(b); c.rotation.y = ry; return c; };
const CELLS = {
  scope(p, cx, cy, w, h) { const F = field(w * K2, h * K2); spaceBack(F, F.W, F.H, { earth: 0.24 }); art(p, F.canvas(), w, h, cx, cy, -8); const s = min(w / 5.0, h / 4.9); return U.spaceScope(holder(p, cx - 0.1 * s, cy + 0.3 * s, 0.42, -0.62, 0.12), 0, 0, 0, s); },
  orbit(p, cx, cy, w, h) { const F = field(w * K2, h * K2); spaceBack(F, F.W, F.H, { body: [0.12, 1.02, 0.55], sd: 9 }); art(p, F.canvas(), w, h, cx, cy, -8); const s = min(w / 7.1, h / 4.6); return U.orbiter(holder(p, cx + 0.05 * s, cy - 0.05 * s, 0.34, -0.42, -0.08), 0, 0, 0, s); },
  mars(p, cx, cy, w, h) { const s = min(w / 5.9, h / 5.0), y = cy - 1.75 * s; art(p, canvas(w * K2, h * K2, (g, W, Hh) => marsBack(g, W, Hh, 0.6, [0.47, 0.5 - (y - cy) / h + 0.012, 2.5 * s / w, 0.55 * s / h])), w, h, cx, cy, -8); return U.rover(holder(p, cx - 0.3 * s, y, 0.17, 0), 0, 0, 0, s, -0.62); },
  iss(p, cx, cy, w, h) { const F = field(w * K2, h * K2); spaceBack(F, F.W, F.H, { earth: 0.2, sd: 21 }); art(p, F.canvas(), w, h, cx, cy, -8); const s = min(w / 10.0, h / 7.0); return U.station(holder(p, cx + 0.05 * s, cy + 0.25 * s, 0.5, -0.5, 0.1), 0, 0, 0, s); },
};
const single = (kind, w, h) => full(w, h, p => CELLS[kind](p, 0, 0, w, h), { px: K2 });
const grid = (w, h, list, cols, gap = 0.12) => full(w, h, p => { const rows = Math.ceil(list.length / cols), cw = (w - gap * (cols - 1)) / cols, ch = (h - gap * (rows - 1)) / rows, at = {};
  list.forEach((k, i) => { const x = -w / 2 + cw / 2 + (i % cols) * (cw + gap), y = h / 2 - ch / 2 - Math.floor(i / cols) * (ch + gap); CELLS[k](p, x, y, cw, ch); at[k] = [x, y - ch / 2 + 0.25, 0]; at[k + 'Corner'] = [x - cw / 2 + 0.28, y + ch / 2 - 0.28, 0]; });
  for (let c = 1; c < cols; c++) art(p, canvas(8, 8, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 8, 8); }), gap, h, -w / 2 + c * (cw + gap) - gap / 2, 0, 3);
  for (let r = 1; r < rows; r++) art(p, canvas(8, 8, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 8, 8); }), w, gap, 0, h / 2 - r * (ch + gap) + gap / 2, 3);
  return at; }, { px: K2 });

// ── 풍선과 스티커 ──
const balloonMat = () => new THREE.MeshPhysicalMaterial({ color: 0xc9b6ea, roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.18 });
const OUT = {
  star: N(10, i => { const a = H + i * PI / 5, r = i % 2 ? 0.46 : 1.08; return [r * cos(a), r * sin(a)]; }),
  heart: N(40, i => { const t = i / 40 * 2 * PI; return [1.0 * pow(sin(t), 3), (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) / 16 + 0.12]; }),
  circle: N(40, i => [0.9 * cos(i / 40 * 2 * PI), 0.9 * sin(i / 40 * 2 * PI)]),
  square: [[0.8, 0], [0.8, 0.8], [0, 0.8], [-0.8, 0.8], [-0.8, 0], [-0.8, -0.8], [0, -0.8], [0.8, -0.8]],
};
// 구면 위의 점(경도 lon, 위도 lat). 풍선은 아래가 조금 뾰족하다
const onBall = (R, lon, lat, lift = 0) => { const k = R * (1 + 0.14 * pow(max(0, -sin(lat)), 3)) + lift; return V3(k * cos(lat) * sin(lon), k * sin(lat), k * cos(lat) * cos(lon)); };
function sticker(g, R, lon, lat, shape, color, size) {
  const pts = OUT[shape], dense = [];
  pts.forEach(([a, b], i) => { const [c, d] = pts[(i + 1) % pts.length]; for (let k = 0; k < 6; k++) dense.push([mix(a, c, k / 6), mix(b, d, k / 6)]); });
  const part = (sc, col, lift) => { const n = dense.length, m = 10, pos = [], ix = [];
    for (let r = 0; r <= m; r++) for (let i = 0; i < n; i++) { const [a, b] = dense[i], x = a * size * sc * r / m, y = b * size * sc * r / m, d = hypot(x, y) / R, q = onBall(R, lon, lat), up = V3(0, 1, 0), e = up.clone().cross(q).normalize(), nn = q.clone().normalize().cross(e).normalize(), t = e.multiplyScalar(x).add(nn.multiplyScalar(y)).normalize(), v = q.clone().normalize().multiplyScalar(cos(d)).addScaledVector(t, sin(d)), l2 = Math.asin(clamp1(v.y)), o2 = Math.atan2(v.x, v.z), w = onBall(R, o2, l2, lift); pos.push(w.x, w.y, w.z); }
    for (let r = 0; r < m; r++) for (let i = 0; i < n; i++) { const a = r * n + i, b = r * n + (i + 1) % n, c = a + n, d = b + n; ix.push(a, c, b, b, c, d); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(ix); geo.computeVertexNormals();
    bare(mesh(g, geo, matte(col, { roughness: 0.55, side: THREE.DoubleSide }))); };
  part(1.22, 0xffffff, 0.012); part(1, color, 0.022);
}
const STICK = [['A', 'star', 0xf2c21c, -0.5, 0.42], ['B', 'heart', 0xd8404a, 0.46, 0.48], ['C', 'circle', 0x2f9d5a, -0.38, -0.34], ['D', 'square', 0x2f6fd0, 0.54, -0.28]];
function balloon(p, x, y, z, R, size = 0.2) {
  const g = grp(p, x, y, z), mat = balloonMat(), geo = new THREE.SphereGeometry(1, 96, 72), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const v = V3().fromBufferAttribute(a, i), la = Math.asin(clamp1(v.y)), lo = Math.atan2(v.x, v.z), w = onBall(R, lo, la); a.setXYZ(i, w.x, w.y, w.z); }
  geo.computeVertexNormals(); mesh(g, geo, mat);
  const bot = -R * 1.14; lathe(g, [[0.001, bot + 0.04], [0.09, bot + 0.01], [0.06, bot - 0.05], [0.05, bot - 0.09], [0.11, bot - 0.16], [0.12, bot - 0.19], [0.001, bot - 0.17]], mat, 0, 0, 0, 32); torus(g, 0.062, 0.022, mat, 0, bot - 0.075, 0).rotation.x = H;
  const at = {};
  for (const [n, sh, col, lon, lat] of STICK) { sticker(g, R, lon, lat, sh, col, size); const q = onBall(R, lon, lat, 0.04); at[n] = [x + q.x, y + q.y, z + q.z]; }
  return at;
}

// ── 생활 속 우주 기술 ──
// 메모리폼 베개: 손자국이 눌린 채 남아 있다
function pillow(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const seg = (ax, az, bx, bz, r) => (u, v) => { const vx = bx - ax, vz = bz - az, t = cl(((u - ax) * vx + (v - az) * vz) / (vx * vx + vz * vz)); return hypot(u - ax - vx * t, v - az - vz * t) - r; };
  const HAND = [seg(-0.05, 0.3, 0.05, 0.42, 0.27), seg(-0.24, 0.2, -0.38, -0.24, 0.075), seg(-0.08, 0.1, -0.11, -0.42, 0.08), seg(0.1, 0.12, 0.15, -0.38, 0.078), seg(0.24, 0.22, 0.4, -0.18, 0.07), seg(0.22, 0.44, 0.56, 0.22, 0.085)];
  const n = 260, m = 170, W = 3.2, D = 2.1, geo = new THREE.PlaneGeometry(W, D, n, m); geo.rotateX(-H); const a = geo.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const u = a.getX(i), v = a.getZ(i), ex = pow(abs(u / (W / 2)), 6), ez = pow(abs(v / (D / 2)), 6), edge = pow(max(0, 1 - ex), 0.42) * pow(max(0, 1 - ez), 0.42), d = min(...HAND.map(f => f(u, v))), dent = ss(0.07, -0.05, d), lip = exp(-(((d - 0.09) / 0.05) ** 2)); let h = 0.1 + 0.5 * edge * (1 - 0.1 * exp(-((u * u) / 0.9 + v * v / 0.5))) - 0.17 * dent + 0.025 * lip + 0.008 * fbm(u * 5, v * 5); a.setY(i, h); const c = new THREE.Color(0xd5e3f2).multiplyScalar(1 - 0.2 * dent + 0.05 * lip); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); const cloth = matte(0xffffff, { vertexColors: true, roughness: 0.92 }); mesh(g, geo, cloth);
  const low = new THREE.PlaneGeometry(W, D, 60, 40); low.rotateX(H); const b = low.attributes.position; for (let i = 0; i < b.count; i++) { const u = b.getX(i), v = b.getZ(i), edge = pow(max(0, 1 - pow(abs(u / (W / 2)), 6)), 0.42) * pow(max(0, 1 - pow(abs(v / (D / 2)), 6)), 0.42); b.setY(i, 0.1 - 0.1 * edge); } low.computeVertexNormals(); mesh(g, low, matte(0xb9cbe0, { roughness: 0.92, side: THREE.DoubleSide }));
  tube(g, [[-W / 2, 0.1, -D / 2], [0, 0.1, -D / 2], [W / 2, 0.1, -D / 2], [W / 2, 0.1, D / 2], [0, 0.1, D / 2], [-W / 2, 0.1, D / 2], [-W / 2, 0.1, -D / 2]], 0.018, matte(0x6f8db8), { curve: false, n: 200 });
  return g;
}
function mapScreen(g, W, Hh) {
  g.fillStyle = '#e8eedf'; g.fillRect(0, 0, W, Hh);
  g.fillStyle = '#c6e0b4'; g.fillRect(W * 0.58, Hh * 0.1, W * 0.36, Hh * 0.2); g.fillRect(W * 0.06, Hh * 0.62, W * 0.28, Hh * 0.16);
  g.strokeStyle = '#9ccbe8'; g.lineWidth = W * 0.09; g.beginPath(); g.moveTo(-20, Hh * 0.3); g.bezierCurveTo(W * 0.4, Hh * 0.26, W * 0.5, Hh * 0.46, W + 20, Hh * 0.42); g.stroke();
  const road = (pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a * W, b * Hh) : g.moveTo(a * W, b * Hh)); g.stroke(); };
  for (const r of [[[0.18, 0], [0.18, 1]], [[0.5, 0], [0.5, 1]], [[0.82, 0], [0.82, 1]], [[0, 0.16], [1, 0.16]], [[0, 0.56], [1, 0.56]], [[0, 0.82], [1, 0.82]], [[0, 0.7], [0.5, 0.56]]]) { road(r, W * 0.075, '#c9cdbc'); road(r, W * 0.055, '#ffffff'); }
  road([[0.5, 0.86], [0.5, 0.56], [0.82, 0.56], [0.82, 0.2]], W * 0.05, '#2f78e0');
  g.fillStyle = '#d9483c'; g.beginPath(); g.arc(W * 0.82, Hh * 0.17, W * 0.07, PI, 0); g.lineTo(W * 0.82, Hh * 0.24); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(W * 0.82, Hh * 0.17, W * 0.026, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(W * 0.5, Hh * 0.86, W * 0.085, 0, 7); g.fill(); g.fillStyle = '#2f78e0'; g.beginPath(); g.moveTo(W * 0.5, Hh * 0.86 - W * 0.065); g.lineTo(W * 0.5 + W * 0.047, Hh * 0.86 + W * 0.045); g.lineTo(W * 0.5, Hh * 0.86 + W * 0.02); g.lineTo(W * 0.5 - W * 0.047, Hh * 0.86 + W * 0.045); g.fill();
  g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.roundRect(W * 0.07, Hh * 0.035, W * 0.86, Hh * 0.085, 22); g.fill(); g.strokeStyle = '#2f78e0'; g.lineWidth = W * 0.022; g.beginPath(); g.moveTo(W * 0.15, Hh * 0.1); g.lineTo(W * 0.15, Hh * 0.07); g.lineTo(W * 0.22, Hh * 0.07); g.stroke(); g.fillStyle = '#c9cdd4'; g.fillRect(W * 0.3, Hh * 0.055, W * 0.52, Hh * 0.016); g.fillRect(W * 0.3, Hh * 0.085, W * 0.36, Hh * 0.016);
}
// 휴대 전화. front: 길 안내 화면, 아니면 뒷면의 카메라
function phone(p, x, y, z, front = true, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const body = paint(front ? 0x2b3038 : 0x3d6b8a, { roughness: 0.28, metalness: 0.3 }), al = metal(0xc8ced6, { roughness: 0.25 });
  const shape = (w, h, r) => { const sh = new THREE.Shape(), a = w / 2, b = h / 2; sh.moveTo(-a + r, -b); sh.lineTo(a - r, -b); sh.quadraticCurveTo(a, -b, a, -b + r); sh.lineTo(a, b - r); sh.quadraticCurveTo(a, b, a - r, b); sh.lineTo(-a + r, b); sh.quadraticCurveTo(-a, b, -a, b - r); sh.lineTo(-a, -b + r); sh.quadraticCurveTo(-a, -b, -a + r, -b); return sh; };
  const slab = (w, h, r, d, m, zz) => { const e = new THREE.ExtrudeGeometry(shape(w, h, r), { depth: d, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 24 }); e.translate(0, 0, -d / 2); return mesh(g, e, m, 0, 0, zz); };
  slab(1.3, 2.65, 0.2, 0.1, al, 0); slab(1.27, 2.62, 0.19, 0.11, body, 0.012);
  for (const [a, b, h] of [[0.68, 0.6, 0.42], [0.68, 0.05, 0.3], [-0.68, 0.45, 0.24]]) box(g, 0.035, h, 0.06, al, a, b, 0, 0.012);
  if (front) { const sc = art(p, canvas(560, 1180, mapScreen), 1.14 * s, 2.4 * s, x, y, z + 0.11 * s); sc.material.depthWrite = true; box(g, 0.34, 0.07, 0.02, matte(0x10141a), 0, 1.14, 0.12, 0.03); }
  else { const isl = slab(0.62, 0.7, 0.16, 0.05, paint(0x355d79, { roughness: 0.2, metalness: 0.35 }), 0.09); isl.position.set(-0.24, 0.78, 0.09);
    const lens = (a, b, r) => { const c = (rr, d, m, zz) => { const k = cyl(g, rr, rr, d, m, a, b, zz, 48); k.rotation.x = H; }; c(r, 0.07, al, 0.14); c(r * 0.82, 0.02, matte(0x0b0e14), 0.18); c(r * 0.5, 0.012, paint(0x1d3a6b, { roughness: 0.03, metalness: 0.5 }), 0.193); ball(g, a - r * 0.18, b + r * 0.18, 0.205, r * 0.11, r * 0.11, 0.01, M.flatMat(0xbfd8ff)); };
    lens(-0.34, 0.93, 0.15); lens(-0.34, 0.6, 0.15); const f = cyl(g, 0.055, 0.055, 0.03, paint(0xf7eec0), -0.08, 0.93, 0.14, 24); f.rotation.x = H; const d = cyl(g, 0.02, 0.02, 0.03, matte(0x10141a), -0.08, 0.62, 0.14, 12); d.rotation.x = H; }
  return g;
}
// 지붕의 위성 방송 접시와 하늘의 인공위성
function roofDish(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const h = grp(g, 0, 0, 0); h.rotation.y = -0.35;
  box(h, 2.0, 1.0, 1.3, matte(0xf1e3c8), 0, 0.5, 0, 0.03); box(h, 0.34, 0.6, 0.03, matte(0x8a5a30), -0.5, 0.3, 0.66, 0.01); for (const a of [0.15, 0.68]) { box(h, 0.36, 0.34, 0.03, matte(0xfdfbf5), a, 0.55, 0.66, 0.008); box(h, 0.3, 0.28, 0.035, paint(0x7fb6d8, { roughness: 0.1 }), a, 0.55, 0.665, 0.006); box(h, 0.02, 0.28, 0.045, matte(0xfdfbf5), a, 0.55, 0.668, 0.004); }
  const slope = 0.6, roofMat = matte(0xa9482c), L = 0.9;
  for (const k of [-1, 1]) { const r = grp(h, 0, 1.0 + L * sin(slope) / 2 + 0.02, k * L * cos(slope) / 2); r.rotation.x = k * slope; box(r, 2.24, 0.07, L + 0.05, roofMat, 0, 0, 0, 0.01); for (let i = 0; i < 12; i++) cyl(r, 0.026, 0.026, L, matte(0x8f3a22), -1.03 + i * 0.187, 0.045, 0, 10).rotation.x = H; }
  const sh = new THREE.Shape(); sh.moveTo(-L * cos(slope), 0); sh.lineTo(0, L * sin(slope)); sh.lineTo(L * cos(slope), 0); sh.lineTo(-L * cos(slope), 0); const e = new THREE.ExtrudeGeometry(sh, { depth: 1.98, bevelEnabled: false }); const gb = mesh(h, e, matte(0xf1e3c8), -0.99, 1.0, 0); gb.rotation.y = H;
  cyl(h, 0.06, 0.06, 0.09, matte(0x6d747d), 0, 1.0 + L * sin(slope) + 0.06, 0).visible = false; cyl(h, 0.075, 0.075, 2.26, matte(0x7f2f1c), 0, 1.02 + L * sin(slope), 0, 16).rotation.z = H;
  cyl(h, 0.035, 0.035, 0.62, metal(0x8f979f), 0.55, 1.7, 0.18); const d = grp(h, 0.55, 2.05, 0.2); d.rotation.set(0.95, 0, -0.55); U.dish(d, 0.5, 0, 0, 0, { ribs: 6 });
  return g;
}

// ── 빛의 세기 ──
function bulb(p, x, y, z, s = 1, on = true) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const globe = lathe(g, [[0.001, 0.62], [0.13, 0.605], [0.24, 0.53], [0.29, 0.41], [0.27, 0.28], [0.2, 0.17], [0.14, 0.08], [0.13, 0]], M.flatMat(on ? 0xfffbe8 : 0xf1f1ee), 0, 0, 0, 40); globe.userData.noShadow = true;
  cyl(g, 0.135, 0.12, 0.16, paint(0xe9e7e0), 0, -0.08, 0, 32); cyl(g, 0.11, 0.11, 0.2, metal(0xc8ced6, { roughness: 0.3 }), 0, -0.25, 0, 32); for (let i = 0; i < 5; i++) torus(g, 0.112, 0.012, metal(0xa7aeb7), 0, -0.17 - i * 0.04, 0).rotation.x = H;
  return g;
}
const halo = (p, x, y, z, r, a = 0.8) => { if (U.isHi(p)) a *= 0.34; const m = art(p, canvas(512, 512, g => { const v = g.createRadialGradient(256, 256, 0, 256, 256, 256); v.addColorStop(0, `rgba(255,236,160,${a})`); v.addColorStop(0.25, `rgba(255,220,110,${a * 0.45})`); v.addColorStop(1, 'rgba(255,210,90,0)'); g.fillStyle = v; g.fillRect(0, 0, 512, 512); }), 2 * r, 2 * r, x, y, z); return m; };
function sensorBox(p, x, y, z) {
  const g = grp(p, x, y, z), wh = paint(0xeeece4, { roughness: 0.45 }), D = matte(0x2b3138);
  box(g, 0.34, 0.5, 0.5, wh, 0.05, 0, 0, 0.08); box(g, 0.06, 0.36, 0.36, paint(0x2f6b4a), 0.24, 0, 0, 0.03);
  cyl(g, 0.13, 0.13, 0.06, D, -0.15, 0.02, 0, 32).rotation.z = H; ball(g, -0.18, 0.02, 0, 0.07, 0.1, 0.1, paint(0xf6f4ee, { roughness: 0.15 }));
  torus(g, 0.135, 0.014, metal(0xc8ced6), -0.175, 0.02, 0).rotation.y = H;
  return g;
}
const uiCanvas = () => canvas(720, 480, (g, W, Hh) => { g.fillStyle = '#f4f7fa'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#2f6b4a'; g.fillRect(0, 0, W, 56); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.roundRect(24, 18, 190, 20, 10); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(40, 90, 430, 340, 18); g.fill(); g.strokeStyle = '#dde3ea'; g.lineWidth = 3; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(80, 90 + i * 56); g.lineTo(440, 90 + i * 56); g.stroke(); } g.strokeStyle = '#7b8694'; g.lineWidth = 6; g.beginPath(); g.moveTo(80, 120); g.lineTo(80, 400); g.lineTo(440, 400); g.stroke(); g.fillStyle = '#fff'; for (const y of [90, 270]) { g.beginPath(); g.roundRect(495, y, 190, 160, 18); g.fill(); } g.fillStyle = '#f0b93a'; g.beginPath(); g.arc(590, 150, 34, 0, 7); g.fill(); g.strokeStyle = '#f0b93a'; g.lineWidth = 8; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(590 + 48 * cos(i * PI / 4), 150 + 48 * sin(i * PI / 4)); g.lineTo(590 + 62 * cos(i * PI / 4), 150 + 62 * sin(i * PI / 4)); g.stroke(); } g.fillStyle = '#d9483c'; g.beginPath(); g.arc(590, 350, 46, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(576, 326); g.lineTo(616, 350); g.lineTo(576, 374); g.fill(); });
function ruler(p, x0, x1, y, z, ticks) {
  const g = grp(p), wood = matte(0xe6c27c, { roughness: 0.6 });
  box(g, x1 - x0 + 0.16, 0.07, 0.34, wood, (x0 + x1) / 2, y, z, 0.012);
  const ink = M.flatMat(0x3a3226); for (let i = 0; i <= ticks; i++) { const x = x0 + (x1 - x0) * i / ticks, big = i % 10 === 0, mid = i % 5 === 0; bare(box(g, big ? 0.022 : 0.01, 0.004, big ? 0.22 : mid ? 0.16 : 0.09, ink, x, y + 0.037, z + 0.17 - (big ? 0.11 : mid ? 0.08 : 0.045), 0.001)); }
  return g;
}
const lightScene = close => p => {
  const desk = matte(0x3b2c22, { roughness: 0.55 }), D = metal(0x555d68, { roughness: 0.4 });
  const L = close ? 1.1 : 1.0;
  art(p, canvas(1400, 1000, (g, W, Hh) => { const v = g.createRadialGradient(W * 0.22, Hh * 0.38, 0, W * 0.22, Hh * 0.38, W * 0.85); v.addColorStop(0, '#4a4f66'); v.addColorStop(0.5, '#272c42'); v.addColorStop(1, '#161a2b'); g.fillStyle = v; g.fillRect(0, 0, W, Hh); g.globalCompositeOperation = 'lighter'; const e = g.createRadialGradient(503, 618, 0, 503, 618, 200); e.addColorStop(0, 'rgb(140,112,58)'); e.addColorStop(0.3, 'rgb(76,60,32)'); e.addColorStop(0.65, 'rgb(24,19,10)'); e.addColorStop(1, 'rgb(0,0,0)'); g.fillStyle = e; g.fillRect(303, 418, 400, 400); }), 16, 11, 0, 2.2, -3.2);
  box(p, 12, 0.3, 3.6, desk, 0, -0.15, 0.1, 0.05);
  const bx = -2.25, by = 1.45; cyl(p, 0.5, 0.56, 0.14, D, bx, 0.07, 0, 48); cyl(p, 0.05, 0.05, by - 0.45, D, bx, (by - 0.45) / 2 + 0.1, 0); cyl(p, 0.17, 0.15, 0.3, matte(0x22262d), bx, by - 0.36, 0, 32); bulb(p, bx, by, 0, 1.0);
  const l = new THREE.PointLight(0xffe2a8, 9, 6, 1.6); l.position.set(bx, by + 0.3, 0.6); p.add(l);
  ruler(p, bx, bx + 4.0, 0.035, 0.75, 100);
  const sx = bx + 2.4; cyl(p, 0.3, 0.34, 0.1, D, sx, 0.05, 0, 40); cyl(p, 0.04, 0.04, by - 0.0, D, sx, (by) / 2 + 0.05, 0); sensorBox(p, sx, by + 0.3, 0);
  const tx = 2.12, ty = 0.82, tab = grp(p, tx, ty, 0.35); tab.rotation.set(-0.3, -0.34, 0);
  box(tab, 2.1, 1.45, 0.09, paint(0x2b3038, { roughness: 0.3 }), 0, 0, 0, 0.04); const sc = art(tab, uiCanvas(), 1.94, 1.29, 0, 0, 0.05); sc.material.color.setScalar(0.92);
  const st = box(p, 0.5, 0.75, 0.06, D, tx + 0.05, 0.36, 0.0, 0.02); st.rotation.x = 0.35; box(p, 0.9, 0.06, 0.6, D, tx, 0.03, 0.3, 0.02);
  tube(p, [[sx + 0.22, by + 0.3, 0], [sx + 0.55, by + 0.15, 0.1], [sx + 0.5, 0.4, 0.3], [sx + 0.8, 0.09, 0.75], [tx - 0.75, 0.09, 0.8], [tx - 1.05, 0.45, 0.55], [tx - 1.0, ty - 0.2, 0.42]], 0.03, matte(0x14171c), { n: 90 });
  return { bulb: [bx, by + 0.3, 0.3], ruler: [bx + 1.2, 0.07, 0.9], sensor: [sx, by + 0.3, 0.3], tablet: [tx, ty, 0.45], cable: [sx + 0.8, 0.1, 0.8] };
};

export const SCENES = {
  // ── 여는 그림: 산꼭대기 천문대와 은하수
  'open': { bleed: true, elev: 0.06, turn: 0, px: 180, view: [10.4, 10.2], look: [0, 3.3, 0], ground: 0, build: p => { night(p, 0.5);
    const K = 165, W = 12.4, Hh = 12.6, F = field(W * K, Hh * K), w = F.W, hh = F.H;
    F.each((i, j) => { const t = j / hh; return [mix(mix(0.008, 0.045, ss(0.1, 0.6, t)), 0.2, ss(0.55, 0.86, t)), mix(mix(0.016, 0.085, ss(0.1, 0.6, t)), 0.27, ss(0.55, 0.86, t)), mix(mix(0.052, 0.2, ss(0.1, 0.6, t)), 0.43, ss(0.55, 0.86, t))]; });
    U.milkyWay(F, w * 0.0, hh * 0.64, w * 0.9, hh * 0.02, w * 0.105, { mid: 0.56, k: 1.05 });
    bgStars(F, 2300, 7, 0.85);
    for (const [x, y, c] of [[0.2, 0.17, STAR.blue], [0.36, 0.09, STAR.white], [0.82, 0.38, STAR.orange], [0.11, 0.33, STAR.white], [0.72, 0.52, STAR.pale], [0.33, 0.44, STAR.blue]]) F.star(w * x, hh * y, rgb(c), 1.2, 3.4, { spike: 34 });
    art(p, F.canvas(), W, Hh, 0, 2.95, -13);
    M.ridge(p, -11, 1.45, 2.0, 0x3d5084, 0x2b3a68, 4); M.ridge(p, -9, 0.55, 1.5, 0x26365f, 0x18264a, 11); M.ridge(p, -7.4, -0.25, 1.15, 0x172646, 0x101c36, 19);
    // 골짜기 마을의 불빛
    const lamps = [], soft = U.isHi(p) ? 0.2 : 1;
    for (let i = 0; i < 190; i++) { const c = i % 3, x = [-3.7, -2.5, -4.5][c] + (seed(i + 5) + seed(i + 25) - 1) * [1.35, 0.9, 0.7][c], y = [-0.38, -0.62, 0.02][c] + (seed(i + 45) - 0.5) * [0.34, 0.26, 0.12][c] - 0.02; lamps.push([x, y, seed(i + 65)]); }
    art(p, canvas(1400, 640, (g, cw, ch) => { const to = (x, y) => [(x + 6.5) / 7 * cw, (1.2 - y) / 3.2 * ch]; const glowAt = (x, y, r, a) => { const [u, v] = to(x, y), e = g.createRadialGradient(u, v, 0, u, v, r); e.addColorStop(0, `rgba(255,186,96,${a})`); e.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = e; g.fillRect(u - r, v - r, 2 * r, 2 * r); }; if (soft === 1) glowAt(-3.5, -0.42, 260, 0.2); for (const [x, y, s] of lamps) { glowAt(x, y, 7 + 9 * s * s, 0.34 * soft); const [u, v] = to(x, y); g.fillStyle = s > 0.82 ? '#e4f1ff' : s > 0.4 ? '#ffd98e' : '#ffae60'; g.beginPath(); g.arc(u, v, 1.9 + 2.4 * s * s, 0, 7); g.fill(); } }), 7, 3.2, -3, -0.4, -6.9);
    // 산꼭대기
    const top = (x, z) => -2.05 + 3.0 * exp(-(pow(abs(x - 1.15) / 3.3, 3.2) + pow(abs(z + 0.6) / 3.6, 2.6))) + 0.22 * fbm(x * 0.8 + 3, z * 0.8) + 0.08 * fbm(x * 2.4, z * 2.4);
    const PATH = [[-0.3, 6], [0.5, 4.2], [-0.2, 2.6], [0.9, 1.4], [1.45, 0.3]], pd = (x, z) => { let d = 9; for (let i = 0; i < 4; i++) { const [ax, az] = PATH[i], [bx, bz] = PATH[i + 1], vx = bx - ax, vz = bz - az, t = cl(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)); d = min(d, hypot(x - ax - vx * t, z - az - vz * t)); } return d + 0.12 * fbm(x * 3, z * 3); };
    land(p, { w: 20, d: 15, n: 460, h: top, base: -5, layers: [0x2e4a34, 0x2a4431], color: (x, z, y, sl) => new THREE.Color(0x274a2e).lerp(new THREE.Color(0x52784a), cl(0.5 + 1.6 * fbm(x * 0.9, z * 0.9))).lerp(new THREE.Color(0x6b6f66), cl((sl - 0.85) * 1.6 + (fbm(x * 2.2 + 5, z * 2.2) - 0.12) * 2)).lerp(new THREE.Color(0x8d8266).multiplyScalar(0.85 + 0.5 * noise(x * 14, z * 14)), 1 - ss(0.2, 0.34, pd(x, z))) });
    const dx = 1.55, dz = -0.8, dy = top(dx, dz);
    cyl(p, 2.02, 2.3, 1.25, matte(0x8d8a82), dx, dy - 0.48, dz, 56); for (const q of [-0.16, -0.46]) torus(p, 2.06 - q * 0.16, 0.014, matte(0x6d6a64), dx, dy + q, dz).rotation.x = H; torus(p, 2.02, 0.04, matte(0xaaa69c), dx, dy + 0.14, dz).rotation.x = H;
    for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * PI; boulder(p, dx + 2.2 * sin(a), top(dx + 2.2 * sin(a), dz + 2.2 * cos(a)), dz + 2.2 * cos(a), 0.12 + 0.07 * seed(i + 3), 0x6f7078); }
    const obs = M.dome(p, dx, dy + 0.12, dz, { r: 1.72, face: -0.52 }); if (U.isHi(p)) obs.traverse(o => { if (o.material?.transparent || o.isSprite) o.visible = false; });
    const lamp = new THREE.PointLight(0xffc47a, 5, 5, 1.6); lamp.position.set(dx - 0.9, dy + 0.9, dz + 2.3); p.add(lamp);
    for (const [x, z, s, k] of [[-2.9, -2.6, 1.5, 1], [-1.95, -3.4, 1.7, 1], [-3.8, -1.2, 1.15, 1], [4.15, -1.9, 1.75, 1], [4.75, -0.2, 1.25, 1], [3.6, -3.4, 1.6, 0], [-1.0, -4.1, 1.2, 1], [-4.6, -2.6, 1.3, 1], [-4.2, 1.6, 1.5, 1], [4.4, 1.9, 1.35, 1], [5.2, 2.6, 1.6, 1], [-5.0, 2.8, 1.8, 1], [3.6, 3.6, 0.85, 1]]) tree(p, x, top(x, z) - 0.06, z, s, k);
    grass(p, [-6, 6, -3.4, 5.4], { n: 10000, h: top, size: 0.14, cols: [0x426c3c, 0x52804a, 0x365c33, 0x608a52], skip: (x, z) => pd(x, z) < 0.36 || hypot(x - dx, z - dz) < 2.2 });
    for (let i = 0; i < 90; i++) { const x = (seed(i + 71) - 0.5) * 11, z = 5 - 7 * seed(i + 72); if (hypot(x - dx, z - dz) < 2.3) continue; pebble(p, x, top(x, z) + 0.01, z, 0.03 + 0.09 * seed(i + 73) ** 3, 0x7d7a78); }
    for (const [x, z, r] of [[-3.3, 3.2, 0.5], [-2.7, 3.6, 0.3], [3.4, 2.7, 0.42], [-4.0, 0.2, 0.34]]) boulder(p, x, top(x, z), z, r, 0x5f636e);
    // 별을 보는 두 사람(뒷모습)
    const kid = (x, z, s, o) => { const a = grp(p, x, top(x, z) - 0.04, z); a.scale.setScalar(s); child(a, 0, 0, o); };
    kid(-1.75, 1.7, 0.66, { turn: PI - 0.25, shirt: 0xd98a3a, hair: 0x2a211c, hands: [[-0.45, 1.0, 0.05], [0.75, 2.75, 0.35]], head: [0, 2.2, -0.06] });
    kid(-0.95, 2.0, 0.55, { turn: PI + 0.3, shirt: 0x5aa88a, head: [0, 2.18, -0.08] });
    return { dome: [dx - 0.7, dy + 2.2, dz + 1.4], scope: [dx - 1.25, dy + 3.1, dz + 1.7], milky: [1.0, 6.9, -13], village: [-3.5, -0.3, -6.9], kid: [-1.75, top(-1.75, 1.7) + 1.5, 1.7], building: [dx + 0.3, dy + 0.9, dz + 1.7] }; } },

  // ── 시차: 왼쪽 눈과 오른쪽 눈으로 본 연필
  'l1Finger': full(9.6, 3.4, p => { eyeView(p, -2.45, 0.78); eyeView(p, 2.45, -0.78); art(p, canvas(8, 8, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 8, 8); }), 0.2, 3.4, 0, 0, 1); return { left: [-2.45, -1.5, 0], right: [2.45, -1.5, 0], pencilL: [-1.67, 1.1, 0], pencilR: [1.67, 1.1, 0], leftCorner: [-4.55, 1.45, 0], rightCorner: [0.35, 1.45, 0] }; }, { px: 220 }),
  'fingerL': full(4.7, 3.4, p => { eyeView(p, 0, 0.78); return { pencil: [0.78, 1.1, 0] }; }, { px: 260 }),
  'fingerR': full(4.7, 3.4, p => { eyeView(p, 0, -0.78); return { pencil: [-0.78, 1.1, 0] }; }, { px: 260 }),
  'fingerSetup': one(p => {
    const w = grp(p, -3.1, 0, 0); box(w, 0.16, 3.6, 4.6, matte(0xefe6d2), 0, 1.8, 0, 0.02); w.userData.k = 1;
    [[-1.45, 0xbfe0f0, 0x5d8c6a], [0, 0xf7e6c8, 0xd9624a], [1.45, 0xd9e8f5, 0x3f6f9f]].forEach(([z, a, b]) => { box(w, 0.07, 1.05, 0.95, matte(0x8a5a30), 0.11, 2.5, z, 0.02); box(w, 0.03, 0.85, 0.75, matte(a), 0.15, 2.5, z, 0.005); box(w, 0.02, 0.32, 0.55, matte(b), 0.17, 2.24, z, 0.005); });
    child(p, 2.3, 0.3, { turn: -H, shirt: 0x2f6b4a, hands: [[0.1, 1.95, 1.3], [0.46, 0.98, 0.1]], feet: [[-0.22, 0.08, 0.05], [0.22, 0.08, 0.05]] });
    const g = grp(p, 0.95, 1.95, 0.2); pencil(g, 0, -0.1, 0.75, 0, 0.05);
    for (const z of [0.21, 0.39]) bare(line(p, [1.95, 2.24, z], [-3.0, 2.24, 0.2 + (0.2 - z) * 3.8], M.flatMat(z < 0.3 ? 0x2f78e0 : 0xd9483c), 0.012));
    return { eye: [1.95, 2.24, 0.3], pencil: [0.95, 2.7, 0.2], wall: [-3.0, 3.2, 0] }; }, { view: [8.6, 5.6], look: [-0.4, 1.85, 0], turn: 0.42, elev: 0.3, px: 220 }),

  // ── 거리와 빛의 퍼짐: 1·2·3 거리의 스크린에 1·4·9칸
  'l1Screen': one(p => {
    const U0 = 2.25, c = 0.66, x0 = -3.6, cy = 1.55, wood = matte(0xd9a766), al = metal(0xc8ced6, { roughness: 0.3 }), at = {};
    box(p, 8.9, 0.16, 2.7, matte(0x8b97a8, { roughness: 0.8 }), 0.0, -0.08, 0, 0.04);
    cyl(p, 0.34, 0.38, 0.12, metal(0x555d68), x0, 0.06, 0, 40); cyl(p, 0.045, 0.045, cy - 0.35, metal(0x555d68), x0, (cy - 0.35) / 2 + 0.1, 0); cyl(p, 0.1, 0.09, 0.14, matte(0x22262d), x0, cy - 0.21, 0, 24);
    bare(ball(p, x0, cy, 0, 0.13, 0.13, 0.13, M.flatMat(0xfff6c8))); torus(p, 0.075, 0.02, al, x0, cy - 0.12, 0).rotation.x = H; halo(p, x0, cy, 0.2, 0.55, 0.95);
    for (let d = 1; d <= 3; d++) {
      const x = x0 + d * U0, s = d * c, g = grp(p, x, cy, 0);
      const q = canvas(600, 600, (g2, W) => { const n = d, m = W / n; g2.fillStyle = 'rgba(255,255,255,.94)'; g2.fillRect(0, 0, W, W); g2.fillStyle = (U.isHi(p) ? ['', '#e0bc12', '#e0d072', '#e0dba4'] : ['', '#ffc92e', '#ffdd7c', '#ffeaac'])[d]; g2.fillRect(0, 0, W, W); g2.strokeStyle = '#5d6b80'; g2.lineWidth = 16 / Math.sqrt(d); for (let i = 0; i <= n; i++) { g2.beginPath(); g2.moveTo(i * m, 0); g2.lineTo(i * m, W); g2.moveTo(0, i * m); g2.lineTo(W, i * m); g2.stroke(); } });
      const t = art(g, q, s, s, 0, 0, 0, { side: THREE.DoubleSide, opacity: 0.93 }); t.rotation.y = -H;
      for (const k of [-1, 1]) { box(g, 0.05, s + 0.1, 0.05, al, 0, 0, k * (s / 2 + 0.025), 0.012); box(g, 0.05, 0.05, s + 0.1, al, 0, k * (s / 2 + 0.025), 0, 0.012); }
      cyl(g, 0.04, 0.04, cy - s / 2 - 0.08, al, 0, -(s / 2 + (cy - s / 2) / 2), 0); box(p, 0.36, 0.1, 0.8, metal(0x555d68), x, 0.05, 0, 0.03);
      at['s' + d] = [x, cy + s / 2, 0]; at['mid' + d] = [x, cy, 0]; at['d' + d] = [x, 0.05, 1.05];
    }
    for (const a of [-1, 1]) for (const b of [-1, 1]) { line(p, [x0, cy, 0], [x0 + 3 * U0, cy + a * 1.5 * c, b * 1.5 * c], M.flatMat(0xf0a818, { transparent: true, opacity: 0.85 }), 0.012); }
    ruler(p, x0, x0 + 3 * U0, 0.035, 1.05, 30);
    return { ...at, bulb: [x0, cy, 0], d0: [x0, 0.05, 1.05] }; }, { view: [10.2, 4.6], look: [0.0, 1.3, 0], turn: -0.4, elev: 0.22, px: 210, ground: 0.18 }),

  // ── 빛의 세기 재기
  'i1Light': { bleed: true, elev: 0.26, turn: 0, px: 240, view: [6.6, 4.9], look: [0.05, 1.15, 0], ground: 0, build: lightScene(false) },
  'sensor': one(p => { const g = grp(p, 0, 0, 0); g.scale.setScalar(2.6); sensorBox(g, 0, 0.3, 0); tube(g, [[0.22, 0.3, 0], [0.55, 0.2, 0.1], [0.6, 0.03, 0.4], [1.0, 0.03, 0.45]], 0.03, matte(0x14171c), { n: 50 }); return { window: [-0.48, 0.83, 0], body: [0.1, 1.3, 0.3], cable: [1.6, 0.1, 1.1] }; }, { view: [5.0, 3.6], look: [0.6, 0.8, 0], turn: -0.75, elev: 0.3, px: 240 }),

  // ── 별의 색
  'l1Stars': starRow(9.6, 2.6, ['blue', 'white', 'pale', 'yellow', 'orange', 'red'], 0.5),
  'n1Stars': starRow(6.6, 3.85, ['yellow', 'blue', 'red', 'white'], 0.56),
  'starBlue': starOne('blue'),
  'starWhite': starOne('white'),
  'starPale': starOne('pale'),
  'starYellow': starOne('yellow'),
  'starOrange': starOne('orange'),
  'starRed': starOne('red'),

  // ── 우리은하
  'l2Top': sky(7.5, 6.5, (F, W, Hh) => { const cx = W / 2, cy = Hh / 2, R = Hh * 0.475; bgStars(F, round(W * Hh / 3200), 13, 0.5); U.galaxyFace(F, cx, cy, R); const sy = cy + 0.58 * R; F.star(cx, sy, rgb('#ffe14a'), 1.6, 6.5, { halo: 0.2, white: 0.35 }); return { sun: [cx, sy], center: [cx, cy], bar: [cx + 0.2 * R * cos(-1.08), cy + 0.2 * R * sin(-1.08)], arm: [cx + 0.72 * R * cos(3.5), cy + 0.72 * R * sin(3.5)], edge: [cx + R, cy] }; }, 260),
  'n2TopQ': sky(7.5, 6.5, (F, W, Hh) => { const cx = W / 2, cy = Hh / 2, R = Hh * 0.475; bgStars(F, round(W * Hh / 3200), 13, 0.5); U.galaxyFace(F, cx, cy, R); const sy = cy + 0.58 * R; return { sun: [cx, sy], center: [cx, cy], bar: [cx + 0.2 * R * cos(-1.08), cy + 0.2 * R * sin(-1.08)], arm: [cx + 0.72 * R * cos(3.5), cy + 0.72 * R * sin(3.5)], edge: [cx + R, cy] }; }, 260),
  'l2Side': sky(7.7, 4.2, (F, W, Hh) => { const cx = W / 2, cy = Hh / 2, R = W * 0.47; bgStars(F, round(W * Hh / 3200), 19, 0.45); U.galaxyEdge(F, cx, cy, R); F.star(cx + 0.6 * R, cy, rgb('#ffe14a'), 1.7, 6, { halo: 0.2, white: 0.3 }); return { sun: [cx + 0.6 * R, cy], center: [cx, cy], bulge: [cx + 0.08 * R, cy - 0.09 * R], disk: [cx - 0.55 * R, cy], lane: [cx - 0.3 * R, cy], globular: [cx - 0.34 * R, cy - 0.45 * R], globular2: [cx + 0.14 * R, cy + 0.43 * R], left: [cx - R, cy], right: [cx + R, cy] }; }, 260),
  'n2SideQ': sky(7.7, 4.2, (F, W, Hh) => { const cx = W / 2, cy = Hh / 2, R = W * 0.47; bgStars(F, round(W * Hh / 3200), 19, 0.45); U.galaxyEdge(F, cx, cy, R); return { sun: [cx + 0.6 * R, cy], center: [cx, cy], bulge: [cx + 0.08 * R, cy - 0.09 * R], disk: [cx - 0.55 * R, cy], lane: [cx - 0.3 * R, cy], globular: [cx - 0.34 * R, cy - 0.45 * R], globular2: [cx + 0.14 * R, cy + 0.43 * R], left: [cx - R, cy], right: [cx + R, cy] }; }, 260),

  // ── 성단
  'l2Open': sky(4.4, 4.4, (F, W, Hh) => { openC()(F, W, Hh); return { c: [W / 2, Hh / 2] }; }, 300),
  'l2Glob': sky(4.4, 4.4, (F, W, Hh) => { globC(F, W, Hh); return { c: [W / 2, Hh / 2] }; }, 300),
  'l2Clusters': strip(9.6, 4.9, [['open', openC()], ['glob', globC]], { K: 220 }),

  // ── 성운
  'l2Emission': sky(4.4, 4.4, (F, W, Hh) => { emit(F, W, Hh); }, 300),
  'l2Reflect': sky(4.4, 4.4, (F, W, Hh) => { reflect(F, W, Hh); }, 300),
  'l2Dark': sky(4.4, 4.4, (F, W, Hh) => { dark(F, W, Hh); }, 300),
  'l2Nebulae': strip(9.6, 4.7, [['emission', emit], ['reflect', reflect], ['dark', dark]], { K: 240 }),
  'n2Dark': sky(7.8, 4.2, (F, W, Hh) => { U.darkNebula(F, W / 2, Hh * 0.54, Hh * 0.47, { wide: 1.15 }); return { cloud: [W / 2, Hh * 0.55], bright: [W * 0.12, Hh * 0.4] }; }, 250),

  // ── 밤하늘의 은하수
  'l2MilkyWay': sky(12, 4, (F, W, Hh) => {
    F.each((i, j) => { const t = j / Hh; return [mix(0.008, 0.075, t * t), mix(0.014, 0.12, t * t), mix(0.042, 0.23, t * t)]; });
    U.milkyWay(F, -W * 0.02, Hh * 0.62, W * 1.02, Hh * 0.12, Hh * 0.21, { mid: 0.52, k: 1.55 });
    bgStars(F, round(W * Hh / 1500), 5, 0.75);
    const ridgeY = (x, base, amp, sd) => Hh * (base - amp * (U.turb(x / Hh * 1.6 + sd, sd * 3, 5) - 0.5) * 2);
    for (const [base, amp, col, sd] of [[0.84, 0.16, [0.035, 0.065, 0.13], 2], [0.93, 0.1, [0.012, 0.022, 0.045], 8]]) { const top = Array.from({ length: F.W }, (_, i) => ridgeY(i, base, amp, sd) - (sd === 8 ? (U.vn(i / 7, 3) * 14 + U.vn(i / 2.6, 9) * 9) : 0)); F.each((i, j) => j > top[i] ? col : null); }
    return { milky: [W * 0.52, Hh * 0.37], lane: [W * 0.4, Hh * 0.44], mountain: [W * 0.2, Hh * 0.93] }; }, 200),

  // ── 외부 은하
  'l3Galaxies': full(9.6, 4.1, p => { const K = 230, F = field(9.6 * K, 4.1 * K), W = F.W, Hh = F.H; bgStars(F, round(W * Hh / 3000), 27, 0.6); spiral(F, W, Hh, W * 0.168, Hh * 0.385); barred(F, W, Hh, W * 0.5, Hh * 0.385); ellip(F, W, Hh, W * 0.832, Hh * 0.42); art(p, F.canvas(), 9.6, 4.1); return { spiral: [-9.6 * 0.33, -1.8, 0], barred: [0, -1.8, 0], elliptical: [9.6 * 0.33, -1.8, 0] }; }, { px: 230 }),
  'galSpiral': sky(4.4, 4.4, (F, W, Hh) => { bgStars(F, 500, 27, 0.55); spiral(F, W, Hh); }, 300),
  'galBarred': sky(4.4, 4.4, (F, W, Hh) => { bgStars(F, 500, 37, 0.55); barred(F, W, Hh); }, 300),
  'galElliptical': sky(4.4, 4.4, (F, W, Hh) => { bgStars(F, 500, 47, 0.55); ellip(F, W, Hh); }, 300),

  // ── 우주 팽창 풍선
  'l3Balloon': one(p => { const a = balloon(p, -3.7, 2.15, 0, 0.98, 0.17), b = balloon(p, 2.55, 2.15, 0, 1.78, 0.17); const o = {}; for (const [n] of STICK) { o[n + '1'] = a[n]; o[n + '2'] = b[n]; } return { ...o, small: [-3.7, 0.0, 0], big: [2.55, 0.0, 0] }; }, { view: [11, 4.8], look: [-0.2, 2.05, 0], turn: 0, elev: 0.04, ground: 0, px: 220 }),
  'balloonSmall': one(p => balloon(p, 0, 2.15, 0, 0.98, 0.17), { view: [4.4, 4.6], look: [0, 2.05, 0], turn: 0, elev: 0.04, ground: 0, px: 230 }),
  'balloonBig': one(p => balloon(p, 0, 2.15, 0, 1.78, 0.17), { view: [4.4, 4.6], look: [0, 2.05, 0], turn: 0, elev: 0.04, ground: 0, px: 230 }),
  'i3Balloon': one(p => {
    box(p, 4.7, 0.2, 4.6, matte(0xd9a766), 0.05, -0.1, 0.55, 0.05);
    const R = 1.25, bx = -0.6, by = 1.37, at = balloon(p, bx, by, 0, R, 0.17);
    // 줄자: 풍선 겉면을 따라 A에서 B까지
    const A = onBall(R, -0.5, 0.42), B = onBall(R, 0.46, 0.48), n = 60, pos = [], uv = [], ix = [];
    for (let i = 0; i <= n; i++) { const t = -0.14 + 1.6 * i / n, v = A.clone().normalize().lerp(B.clone().normalize(), min(t, 1.28)).normalize(), lat = Math.asin(clamp1(v.y)), lon = Math.atan2(v.x, v.z); for (const k of [-1, 1]) { const q = onBall(R, lon, lat + k * 0.055 - 0.1, 0.035); pos.push(bx + q.x, by + q.y, q.z); uv.push(i / n, (k + 1) / 2); } if (i < n) { const o = i * 2; ix.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } }
    const tapeTex = new THREE.CanvasTexture(canvas(1024, 96, (g, W, Hh) => { g.fillStyle = '#f7d94a'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#2f2a1c'; for (let i = 0; i <= 80; i++) g.fillRect(i * W / 80, 0, i % 5 === 0 ? 5 : 2.5, i % 10 === 0 ? 52 : i % 5 === 0 ? 40 : 24); g.fillStyle = '#c9a92a'; g.fillRect(0, Hh - 7, W, 7); })); tapeTex.colorSpace = THREE.SRGBColorSpace;
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(ix); geo.computeVertexNormals(); bare(mesh(p, geo, new THREE.MeshStandardMaterial({ map: tapeTex, roughness: 0.6, side: THREE.DoubleSide })));
    const end = [pos[pos.length - 3], pos[pos.length - 2], pos[pos.length - 1]];
    tube(p, [end, [end[0] + 0.3, end[1] - 0.3, end[2] - 0.05], [end[0] + 0.45, 0.35, 0.9], [end[0] + 0.75, 0.04, 1.5]], 0.03, matte(0xf2d03e), { n: 40 });
    // 줄자를 누르는 손
    const h = grp(p, end[0] + 0.02, end[1] - 0.02, end[2] + 0.07), skin = matte(0xf0c49c, { roughness: 0.6 });
    const finger = pts => { tube(h, pts, 0.09, skin, { n: 24 }); ball(h, ...pts[0], 0.09, 0.09, 0.09, skin); };
    finger([[-0.02, 0.02, 0.0], [0.22, 0.02, 0.12], [0.46, -0.08, 0.14]]); finger([[0.0, -0.22, 0.02], [0.24, -0.24, 0.12], [0.5, -0.28, 0.12]]); finger([[0.12, -0.4, 0.0], [0.34, -0.42, 0.08], [0.56, -0.44, 0.08]]);
    ball(h, 0.62, -0.28, 0.1, 0.26, 0.29, 0.16, skin); tube(h, [[0.66, -0.3, 0.1], [0.98, -0.55, 0.3], [1.3, -0.85, 0.75]], 0.19, skin, { n: 30 }); tube(h, [[1.02, -0.59, 0.34], [1.34, -0.9, 0.8], [1.7, -1.15, 1.5]], 0.26, matte(0x3f7d68, { roughness: 0.9 }), { n: 30 });
    // 유성 펜과 뚜껑
    const pen = grp(p, -1.15, 0.11, 2.05); pen.rotation.y = 0.3; const along = (m) => { m.rotation.z = H; return m; }; along(cyl(pen, 0.11, 0.11, 1.3, paint(0x2b3f7a, { roughness: 0.3 }), 0, 0, 0, 24)); along(cyl(pen, 0.115, 0.115, 0.35, paint(0xeeece4), 0.1, 0, 0, 24)); along(cyl(pen, 0.075, 0.1, 0.2, matte(0x23262d), 0.75, 0, 0, 24)); along(cyl(pen, 0.012, 0.045, 0.14, matte(0x0c0d10), 0.92, 0, 0, 12)); along(cyl(pen, 0.11, 0.11, 0.06, matte(0x1b2a55), -0.68, 0, 0, 24));
    along(cyl(p, 0.125, 0.125, 0.5, paint(0x2b3f7a, { roughness: 0.3 }), 0.1, 0.125, 2.45, 24));
    // 스티커 종이
    const sheet = canvas(600, 440, (g, W, Hh) => { g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, W, Hh); const col = ['#f2c21c', '#d8404a', '#2f9d5a', '#2f6fd0'], shp = ['star', 'heart', 'circle', 'square']; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 80 + c * 147, y = 80 + r * 140; g.fillStyle = '#e9e6da'; g.beginPath(); g.arc(x, y, 58, 0, 7); g.fill(); if (r === 0) continue; g.fillStyle = col[c]; g.beginPath(); OUT[shp[c]].forEach(([a, b], i) => i ? g.lineTo(x + a * 44, y - b * 44) : g.moveTo(x + a * 44, y - b * 44)); g.fill(); } });
    const sh = grp(p, 1.2, 0.02, 2.0); sh.rotation.y = -0.22; const sm = art(sh, sheet, 1.55, 1.14, 0, 0.01, 0); sm.rotation.x = -H; box(sh, 1.6, 0.02, 1.19, matte(0xe4e0d2), 0, -0.008, 0, 0.004);
    return { balloon: [bx, by + R, 0], tape: [bx + 0.05, by + 0.35, R + 0.05], hand: [end[0] + 0.6, end[1] - 0.25, end[2] + 0.3], pen: [-1.15, 0.25, 2.05], stickers: [1.2, 0.1, 2.0], A: at.A, B: at.B }; }, { view: [6.4, 6.0], look: [0.1, 1.0, 0.5], turn: 0, elev: 0.5, ground: 0.22, px: 230 }),

  // ── 우주 탐사 장비
  'l3Probe': grid(12, 4.25, ['scope', 'orbit', 'mars', 'iss'], 4),
  'n3Probes': grid(9.6, 5.7, ['mars', 'iss', 'scope', 'orbit'], 2),
  'spaceTelescope': single('scope', 6, 4.6),
  'orbiter': single('orbit', 6.6, 4.4),
  'rover': single('mars', 6.2, 4.6),
  'station': single('iss', 7.2, 4.8),

  // ── 생활 속 우주 기술
  'l3Life': one(p => {
    const pw = grp(p, -4.0, 0.62, 0.1); pw.rotation.x = 0.6; pillow(pw, 0, 0, 0, 0.86); box(p, 1.8, 0.12, 0.8, matte(0x8b97a8), -4.0, 0.03, -0.1, 0.04);
    roofDish(p, -0.75, 0, -0.1, 0.9); satellite(p, -1.35, 3.0, -0.4, 0.34, { tilt: 0.35 });
    for (let i = 0; i < 3; i++) torus(p, 0.16 + i * 0.13, 0.014, matte(0x4f86d9), 0, 0, 0).visible = false;
    for (let i = 0; i < 6; i++) { const t = 0.16 + i * 0.13, a = [-1.12, 2.82], b = [-0.35, 2.18]; bare(ball(p, mix(a[0], b[0], t), mix(a[1], b[1], t), -0.1, 0.03, 0.03, 0.03, matte(0x4f86d9))); }
    const a = phone(p, 2.3, 1.4, 0, true, 1.0); const b = phone(p, 4.25, 1.4, 0, false, 1.0); b.rotation.y = -0.18;
    for (const x of [2.3, 4.25]) box(p, 0.9, 0.16, 0.5, matte(0x8b97a8), x, 0.04, 0, 0.05);
    return { pillow: [-4.0, 1.1, 0.0], hand: [-4.0, 0.95, 0.2], dish: [-0.2, 1.9, 0], satellite: [-1.35, 3.0, -0.4], navi: [2.3, 1.4, 0.1], camera: [4.0, 2.2, 0.2] }; }, { view: [11.8, 4.9], look: [-0.1, 1.6, 0], turn: 0, elev: 0.3, ground: 0.2, px: 210 }),
  'foam': one(p => { pillow(p, 0, 0.02, 0, 1.2); return { hand: [0, 0.7, 0.1], pillow: [1.5, 0.6, 0.5] }; }, { view: [5.2, 3.4], look: [0, 0.3, 0], turn: 0.22, elev: 0.72, px: 250 }),
  'satDish': one(p => { roofDish(p, -0.2, 0, 0, 1.15); satellite(p, -1.6, 3.55, -0.4, 0.45, { tilt: 0.35 }); for (let i = 0; i < 7; i++) { const t = 0.14 + i * 0.12; bare(ball(p, mix(-1.3, 0.3, t), mix(3.35, 2.7, t), -0.1, 0.035, 0.035, 0.035, matte(0x4f86d9))); } return { satellite: [-1.6, 3.55, -0.4], dish: [0.4, 2.45, 0], house: [-0.3, 0.8, 0.8] }; }, { view: [5.6, 5.0], look: [-0.3, 2.0, 0], turn: 0.1, elev: 0.2, ground: 0.2, px: 240 }),
  'navPhone': one(p => { phone(p, 0, 0, 0, true, 1); return { screen: [0, 0.2, 0.15] }; }, { view: [2.6, 3.2], look: [0, 0, 0], turn: 0, elev: 0, ground: 0, px: 340 }),
  'phoneCamera': one(p => { const g = phone(p, 0, 0, 0, false, 1); g.rotation.y = -0.45; return { lens: [-0.4, 0.93, 0.4] }; }, { view: [2.6, 3.2], look: [0, 0, 0], turn: 0, elev: 0.08, ground: 0, px: 340 }),

  // ── 보이저호와 금빛 음반
  'steamVoyager': full(12, 6, p => { const F = field(2640, 1320); bgStars(F, 1500, 61, 0.6); art(p, F.canvas(), 12, 6, 0, 0, -9);
    const h = holder(p, -0.25, 0.75, 0.04, -0.06); const at = U.voyager(h, 0, 0, 0, 0.9);
    U.record(p, 1.5, 4.15, -1.2, 0, { inner: false }).rotation.set(-0.06, -0.2, 0);
    const r = at.rec; line(p, [r[0] + 0.22, r[1], r[2] + 0.1], [2.66, -1.25, r[2] + 0.1], M.flatMat(0xf0cb6c), 0.012); torus(p, 0.25, 0.015, M.flatMat(0xf0cb6c), r[0], r[1], r[2] + 0.12);
    return { ...at, record: [4.15, -1.2, 0.1] }; }, { px: 220 }),
  'voyager': full(9.4, 6.4, p => { const F = field(2068, 1408); bgStars(F, 1000, 71, 0.6); art(p, F.canvas(), 9.4, 6.4, 0, 0, -9); return U.voyager(holder(p, 1.1, 0.8, 0.06, -0.05), 0, 0, 0, 0.95); }, { px: 220 }),
  'goldRecord': one(p => { U.record(p, 1.7, 0, 0, 0).rotation.y = -0.22; return { c: [0, 0, 0.1], rim: [1.55, 0.6, 0] }; }, { view: [4, 4], look: [0, 0, 0], turn: 0, elev: 0, ground: 0, px: 300 }),
};
// 고품질 촬영에서도 셰이더로 칠한 것의 색이 그대로 나오게 한다.
for (const q of Object.values(SCENES)) { const b = q.build; q.build = p => { const r = b(p); M.srgbFix(p); return r; }; }
