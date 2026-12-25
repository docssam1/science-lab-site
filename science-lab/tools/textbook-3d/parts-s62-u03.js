// 6-2 3단원 「전기의 이용」 부품: 전지·끼우개·꼬마전구·소켓·집게 전선·스위치·에나멜선 전자석·전동기·버저·발광 다이오드.
// 전류는 전지 (+)극에서 나와 (-)극으로 돌아온다. 모든 연결은 단자 좌표를 그대로 이어 끊긴 곳이 없게 한다.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, tube, line, paint, matte, metal, glass, lathe, letter, clip, lying, COL } from './parts.js';

const PI = Math.PI, H = PI / 2, V = (a) => new THREE.Vector3(...a);
export const RED = 0xd23b34, BLACK = 0x252a31, COPPER = 0xbd6a34, BARE = 0xe0955a, BRASS = 0xd9b25a, BASE = 0x2f6b4a;
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const unit = d => { const n = Math.hypot(...d) || 1; return d.map(v => v / n); };

// ── 전지(AA). 원점은 가운데. flip이 아니면 +x 쪽이 (+)극(볼록한 단자). marks: 'both' 'plus' 'minus' 'none'
export function cell(p, x, y, z, { flip = false, marks = 'both', len = 1.7, r = 0.32, yaw = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = yaw; const b = grp(g); if (flip) b.rotation.y = PI;
  const L = len / 2;
  const side = (from, to, col, o = {}) => { const m = cyl(b, r, r, to - from, paint(col, o), (from + to) / 2, 0, 0); m.rotation.z = H; return m; };
  side(-L, -L + 0.12, 0x1f2a24); side(-L + 0.12, L - 0.55, 0xe0a82e, { roughness: 0.3 }); side(L - 0.55, L - 0.12, 0x24452f); side(L - 0.12, L, 0x1f2a24);
  const ring = cyl(b, r * 1.005, r * 1.005, 0.07, paint(0xf3ead2), L - 0.58, 0, 0); ring.rotation.z = H;
  for (const k of [-1, 1]) { const c = cyl(b, r * 0.86, r * 0.86, 0.03, metal(0xc9d1da), k * (L + 0.012), 0, 0); c.rotation.z = H; }
  const nub = cyl(b, r * 0.36, r * 0.36, 0.16, metal(0xd6dde5), L + 0.09, 0, 0); nub.rotation.z = H;
  const ringm = torus(b, r * 0.62, 0.018, metal(0x8f98a3), -L - 0.028, 0, 0); ringm.rotation.y = H;
  const sign = (s, lx) => { const wx = flip ? -lx : lx; const m = letter(g, s, wx, r + 0.012, 0, s === '+' ? 0.58 : 0.66, { flat: true, color: '#ffffff' }); m.renderOrder = 3; };
  if (marks === 'both' || marks === 'plus') sign('+', L - 0.34);
  if (marks === 'both' || marks === 'minus') sign('−', -L + 0.36);
  const P = [L + 0.17, 0, 0], M = [-L - 0.04, 0, 0], c = Math.cos(yaw), s = Math.sin(yaw), w = v => { const vx = flip ? -v[0] : v[0]; return [x + vx * c, y + v[1], z - vx * s]; };
  return { plus: w(P), minus: w(M), out: w([1, 0, 0]).map((v, i) => v - [x, y, z][i]) };
}

// ── 전지 끼우개. 전지 n개를 한 줄로(직렬연결). flip이면 (+)극이 -x 쪽. 양 끝의 금속 단자에 전선을 문다.
export function holder(p, x, z, { n = 1, flip = false, marks = 'both' } = {}) {
  const g = grp(p, x, 0, z), pitch = 1.9, W = n * pitch + 0.16, tray = paint(0x2c3138, { roughness: 0.5 });
  box(g, W, 0.12, 0.86, tray, 0, 0.06, 0, 0.04); for (const k of [-1, 1]) box(g, W, 0.24, 0.08, tray, 0, 0.2, k * 0.39, 0.03);
  for (const k of [-1, 1]) {
    box(g, 0.1, 0.6, 0.86, tray, k * (W / 2 - 0.02), 0.32, 0, 0.03);
    box(g, 0.05, 0.42, 0.3, metal(BRASS), k * (W / 2 - 0.1), 0.44, 0, 0.01);
    box(g, 0.3, 0.05, 0.24, metal(BRASS), k * (W / 2 + 0.14), 0.62, 0, 0.012);
    box(g, 0.05, 0.3, 0.24, metal(BRASS), k * (W / 2 + 0.01), 0.52, 0, 0.012);
  }
  for (let i = 0; i < n; i++) cell(g, -((n - 1) * pitch) / 2 + i * pitch, 0.44, 0, { flip, marks: typeof marks === 'function' ? marks(i) : marks });
  const L = [x - W / 2 - 0.22, 0.63, z], R = [x + W / 2 + 0.22, 0.63, z];
  return { left: L, right: R, plus: flip ? L : R, minus: flip ? R : L, w: W };
}

// ── 악어 집게. tip이 물는 점, dir은 몸통에서 끝을 향하는 방향. 돌려주는 값은 전선이 붙는 꼬리.
export function croc(p, tip, dir, color = RED) {
  const d = unit(dir), g = grp(p, ...tip); g.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), V(d));
  for (const k of [-1, 1]) {
    const j = grp(g, 0, k * 0.035, 0); j.rotation.z = -k * 0.1;
    box(j, 0.3, 0.05, 0.13, metal(0xbcc5cf), -0.15, 0, 0, 0.012);
    for (let i = 0; i < 4; i++) box(j, 0.025, 0.04, 0.11, metal(0x9aa4b0), -0.04 - i * 0.06, -k * 0.035, 0, 0.004);
  }
  const s = cyl(g, 0.11, 0.085, 0.34, matte(color, { roughness: 0.55 }), -0.44, 0, 0, 24); s.rotation.z = -H;
  const c = cyl(g, 0.055, 0.055, 0.06, metal(0xbcc5cf), -0.27, 0, 0, 16); c.rotation.z = H;
  return add(tip, d, -0.6);
}
export const wire = (p, pts, color = RED, r = 0.052) => tube(p, pts, r, matte(color, { roughness: 0.45 }), { n: 140 });
// 두 단자를 집게 달린 전선 하나로 잇는다. a/b: [단자, 끝을 향하는 방향]. mid: 지나가는 점
export function link(p, a, b, { color = RED, mid = [] } = {}) {
  const ta = croc(p, a[0], a[1], color), tb = croc(p, b[0], b[1], color), da = unit(a[1]), db = unit(b[1]);
  const near = Math.hypot(ta[0] - tb[0], ta[2] - tb[2]) < 1.3 && !mid.length;
  wire(p, near ? [ta, [(ta[0] + tb[0]) / 2, (ta[1] + tb[1]) / 2 - 0.16, (ta[2] + tb[2]) / 2 + 0.12], tb] : [ta, add(ta, da, -0.35), ...mid, add(tb, db, -0.35), tb], color);
}
// 벗긴 끝이 그대로 닿는 전선. 양 끝에 구리선이 보인다.
export function bare(p, pts, color = RED) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), len = c.getLength(), at = t => c.getPointAt(Math.max(0, Math.min(1, t))).toArray();
  const k = 0.3 / len, body = []; for (let i = 0; i <= 40; i++) body.push(at(k + (1 - 2 * k) * i / 40));
  wire(p, body, color, 0.062);
  for (const [u, v] of [[0, k], [1 - k, 1]]) tube(p, [at(u), at((u + v) / 2), at(v)], 0.033, metal(BARE, { roughness: 0.3 }));
  for (const e of [0, 1]) mesh(p, new THREE.SphereGeometry(0.052, 16, 12), metal(BARE), ...at(e));
}

// ── 꼬마전구. 원점은 바닥 꼭지, +y로 선다. on이면 필라멘트가 빛난다.
export function bulb(p, x, y, z, { on = false, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const tip = cyl(g, 0.07, 0.085, 0.09, metal(0x8f98a3), 0, 0.045, 0, 24);
  cyl(g, 0.14, 0.11, 0.07, paint(0x2a2a2e), 0, 0.12, 0, 32);
  cyl(g, 0.205, 0.205, 0.42, metal(0xcfd6de, { roughness: 0.24 }), 0, 0.36, 0, 48);
  for (let i = 0; i < 5; i++) { const t = torus(g, 0.208, 0.017, metal(0xaab3be), 0, 0.21 + i * 0.077, 0); t.rotation.x = H + 0.09; }
  cyl(g, 0.215, 0.215, 0.05, metal(0xb8c1cb), 0, 0.59, 0, 48);
  const gmat = on ? new THREE.MeshPhysicalMaterial({ color: 0xffe27a, emissive: 0xffc233, emissiveIntensity: 0.75, transparent: true, opacity: 0.66, roughness: 0.1, depthWrite: false })
    : glass(0xcfe4ee, 0.34);
  const prof = [[0.2, 0.6], [0.2, 0.7], [0.26, 0.8], [0.36, 0.92], [0.41, 1.07], [0.39, 1.24], [0.3, 1.37], [0.16, 1.45], [0.001, 1.47]];
  const gl = lathe(g, prof, gmat, 0, 0, 0, 64); gl.userData.noShadow = true; gl.renderOrder = 4;
  const lead = metal(0x6d7681);
  for (const k of [-1, 1]) tube(g, [[k * 0.05, 0.6, 0], [k * 0.07, 0.85, 0], [k * 0.14, 1.06, 0]], 0.016, lead);
  cyl(g, 0.055, 0.04, 0.2, glass(0x9fc4d6, 0.55), 0, 0.68, 0, 16);
  const coil = []; for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * PI * 14; coil.push([-0.14 + 0.28 * t, 1.06 + Math.cos(a) * 0.035, Math.sin(a) * 0.035]); }
  tube(g, coil, 0.013, on ? new THREE.MeshBasicMaterial({ color: 0xff8a00, toneMapped: false }) : metal(0x565e69), { n: 260 });
  const hl = mesh(g, new THREE.SphereGeometry(0.05, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }), -0.2, 1.22, 0.3); hl.userData.noShadow = true; hl.scale.set(1, 2.2, 0.5); hl.renderOrder = 6;
  if (on) {
    glow(g, 0, 1.06, 0, 1.9);
    for (let i = 0; i < 9; i++) { const a = -0.35 + i * (PI + 0.7) / 8; const m = line(g, [Math.cos(a) * 0.56, 1.06 + Math.sin(a) * 0.56, 0], [Math.cos(a) * 0.84, 1.06 + Math.sin(a) * 0.84, 0], new THREE.MeshBasicMaterial({ color: 0xf2a900, toneMapped: false }), 0.028); m.userData.noShadow = true; }
  }
  return g;
}
export function glow(p, x, y, z, size) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 10, 128, 128, 126);
  r.addColorStop(0, 'rgba(255,222,90,.95)'); r.addColorStop(0.38, 'rgba(255,205,60,.55)'); r.addColorStop(1, 'rgba(255,200,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); s.position.set(x, y, z); s.scale.set(size, size, 1); s.renderOrder = 1; p.add(s); return s;
}
// ── 전구 끼우개에 끼운 전구. 왼쪽·오른쪽 나사 단자가 속에서 옆면 금속과 바닥 꼭지에 이어져 있다.
export function socket(p, x, z, { on = false } = {}) {
  const g = grp(p, x, 0, z), m = paint(BASE, { roughness: 0.4 });
  box(g, 1.5, 0.2, 1.0, m, 0, 0.1, 0, 0.07); cyl(g, 0.34, 0.38, 0.22, m, 0, 0.3, 0);
  cyl(g, 0.265, 0.265, 0.26, metal(0xbfc7d0, { side: THREE.DoubleSide }), 0, 0.5, 0, 48);
  for (const k of [-1, 1]) { box(g, 0.32, 0.05, 0.22, metal(BRASS), k * 0.55, 0.225, 0, 0.012); box(g, 0.3, 0.04, 0.12, metal(BRASS), k * 0.37, 0.23, 0, 0.008); cyl(g, 0.085, 0.085, 0.16, metal(BRASS), k * 0.62, 0.32, 0, 24); cyl(g, 0.1, 0.1, 0.05, metal(0xc99c45), k * 0.62, 0.42, 0, 24); box(g, 0.14, 0.015, 0.025, matte(0x6e5524), k * 0.62, 0.45, 0, 0.003); }
  bulb(g, 0, 0.27, 0, { on });
  return { left: [x - 0.66, 0.33, z], right: [x + 0.66, 0.33, z] };
}
// ── 칼 스위치. 왼쪽 단자에 축이 있고, 열면 손잡이 날이 들려 틈이 보인다.
export function knife(p, x, z, { closed = false } = {}) {
  const g = grp(p, x, 0, z), m = paint(0xf1e7cf, { roughness: 0.45 });
  box(g, 1.7, 0.2, 0.72, m, 0, 0.1, 0, 0.06);
  for (const k of [-1, 1]) { box(g, 0.34, 0.05, 0.3, metal(BRASS), k * 0.66, 0.225, 0, 0.012); cyl(g, 0.07, 0.07, 0.1, metal(BRASS), k * 0.72, 0.29, 0, 24); box(g, 0.09, 0.2, 0.04, metal(BRASS), k * 0.45, 0.32, 0.09, 0.008); box(g, 0.09, 0.2, 0.04, metal(BRASS), k * 0.45, 0.32, -0.09, 0.008); }
  const lever = grp(g, -0.45, 0.36, 0); lever.rotation.z = closed ? 0 : 0.72;
  box(lever, 0.98, 0.075, 0.12, metal(0xd9a96a, { roughness: 0.3 }), 0.49, 0, 0, 0.02);
  const h = cyl(lever, 0.13, 0.13, 0.42, paint(COL.n), 1.16, 0, 0); h.rotation.z = H; cyl(lever, 0.09, 0.09, 0.14, paint(COL.dark), 0.93, 0, 0, 24).rotation.z = H;
  cyl(g, 0.045, 0.045, 0.26, metal(0x8a95a2), -0.45, 0.36, 0, 16).rotation.x = H;
  return { left: [x - 0.78, 0.3, z], right: [x + 0.78, 0.3, z], contact: [x + 0.45, 0.42, z], blade: [x - 0.45 + Math.cos(closed ? 0 : 0.72) * 0.95, 0.36 + Math.sin(closed ? 0 : 0.72) * 0.95, z] };
}

// ── 볼트. +x 쪽이 끝, -x 쪽이 머리. 원점은 감은 부분의 가운데
export function bolt(p, { tape = true, len = 1.5 } = {}) {
  const g = grp(p), m = metal(0x8d98a5, { roughness: 0.3 });
  const sh = cyl(g, 0.14, 0.14, len + 0.6, m, 0.05, 0, 0); sh.rotation.z = H;
  const head = cyl(g, 0.3, 0.3, 0.22, m, -len / 2 - 0.34, 0, 0, 6); head.rotation.z = H;
  cyl(g, 0.34, 0.34, 0.05, m, -len / 2 - 0.2, 0, 0, 48).rotation.z = H;
  for (let i = 0; i < 6; i++) { const t = torus(g, 0.14, 0.022, m, len / 2 + 0.06 + i * 0.055, 0, 0); t.rotation.y = H; }
  const tipm = cyl(g, 0.12, 0.14, 0.06, metal(0xaab4bf), len / 2 + 0.38, 0, 0); tipm.rotation.z = -H;
  if (tape) { const t = cyl(g, 0.162, 0.162, len + 0.04, matte(0xf1e2b6, { roughness: 0.9 }), 0, 0, 0); t.rotation.z = H; }
  return g;
}
// 감은 에나멜선. t=0(-x)에서 t=1(+x)로 갈 때 +x축에 오른손 방향(y→z)으로 돈다.
// 그러므로 (-x 끝을 (+)극에 이으면) +x 끝이 N극, (+x 끝을 (+)극에 이으면) -x 끝이 N극이다.
export function winding(g, { turns = 26, len = 1.34, R = 0.2, part = 1 } = {}) {
  const pts = [], n = Math.round(turns * part * 16), end = len * part;
  for (let i = 0; i <= n; i++) { const t = i / 16, a = H + t * 2 * PI; pts.push([-len / 2 + len * t / turns, R * Math.cos(a), R * Math.sin(a)]); }
  tube(g, pts, 0.028, metal(COPPER, { roughness: 0.3, metalness: 0.7 }), { n: n * 3 });
  return { a: pts[0], b: pts[pts.length - 1], end };
}
export const enamel = (p, pts) => tube(p, pts, 0.028, metal(COPPER, { roughness: 0.3, metalness: 0.7 }), { n: 160 });
export const sanded = (p, a, b) => { tube(p, [a, b], 0.031, metal(0xf2b06a, { roughness: 0.18 })); };
// 전자석 = 볼트 + 감은 선. yaw/roll로 눕히거나 세운다. vertical이면 끝(+x)이 아래.
export function emag(p, x, y, z, { vertical = false, turns = 26 } = {}) {
  const g = grp(p, x, y, z); if (vertical) g.rotation.z = -H; bolt(g); const w = winding(g, { turns });
  g.updateMatrix(); const tr = v => V(v).applyMatrix4(g.matrix).toArray();
  return { g, a: tr(w.a), b: tr(w.b), tip: tr([1.13, 0, 0]), head: tr([-1.2, 0, 0]) };
}
// 끝에 매달리는 클립 사슬. 원점은 매달리는 점. list: [가로 벌어짐, 앞뒤, 사슬의 클립 수]
export function chains(p, x, y, z, list, { s = 0.55 } = {}) {
  const colr = 0xaab4bf, L = 0.92 * s; let count = 0;
  list.forEach(([sx, sz, k], j) => {
    let px = x + sx * 0.12, py = y + 0.04, pz = z + sz * 0.12;
    for (let i = 0; i < k; i++) {
      const lx = sx * 0.16 * (i + 1) / k, a = Math.atan2(sx * (0.34 - i * 0.07), 1);
      const nx = px + Math.sin(a) * L, ny = py - Math.cos(a) * L;
      const c = clip(p, (px + nx) / 2, (py + ny) / 2, pz + 0.05 * (i % 2) + lx * 0, { s, color: colr, rot: [0, (j + i) % 2 ? 0.55 : -0.3, a] }); c.userData.k = 1;
      px = nx; py = ny + 0.04; count++;
    }
  });
  return count;
}
export const pile = (p, x, z, n = 9, { s = 0.55, spread = 0.7 } = {}) => { for (let i = 0; i < n; i++) { const a = i * 2.4, r = spread * Math.sqrt((i + 0.5) / n); const g = lying(p, x + Math.cos(a) * r, z + Math.sin(a) * r * 0.6, a * 1.7, { s }); g.position.y += 0.012 * (i % 4); } };
// 나사 조임 스탠드. (x, y) 위치의 볼트 머리를 잡는다.
export function clampStand(p, x, y, z, { back = -0.9 } = {}) {
  const g = grp(p), dark = paint(COL.dark);
  box(g, 0.9, 0.16, 0.8, dark, x + back, 0.08, z - 0.5, 0.06); cyl(g, 0.06, 0.06, y + 0.3, metal(), x + back, (y + 0.3) / 2, z - 0.5);
  line(g, [x + back, y, z - 0.5], [x, y, z - 0.02], metal(), 0.05); box(g, 0.24, 0.22, 0.24, dark, x + back, y, z - 0.5, 0.04);
  torus(g, 0.2, 0.05, dark, x, y, z).rotation.x = H;
  return g;
}

// ── 전동기. 축이 +z(앞)로 나온다. 단자는 뒤쪽 양옆
export function motor(p, x, z, { fan = true, y = 0.62, blade = 0x2f9e6e } = {}) {
  const g = grp(p, x, 0, z);
  box(g, 1.0, 0.16, 1.1, paint(0x5b6570), 0, 0.08, -0.1, 0.05); box(g, 0.7, 0.26, 0.6, paint(0x5b6570), 0, 0.27, -0.15, 0.04);
  const body = cyl(g, 0.4, 0.4, 0.95, metal(0xc4ccd6, { roughness: 0.3 }), 0, y, -0.15); body.rotation.x = H;
  for (const k of [-1, 1]) cyl(g, 0.405, 0.405, 0.13, paint(0xf0eadc), 0, y, -0.15 + k * 0.42).rotation.x = H;
  cyl(g, 0.055, 0.055, 0.6, metal(0x77828f), 0, y, 0.6).rotation.x = H;
  for (const k of [-1, 1]) box(g, 0.22, 0.1, 0.05, metal(BRASS), k * 0.46, y, -0.56, 0.01);
  if (fan) {
    const f = grp(g, 0, y, 0.9);
    for (let i = 0; i < 3; i++) { const b = grp(f); b.rotation.z = i * 2 * PI / 3 + 0.25; const s = new THREE.Shape(); s.moveTo(0.1, -0.06); s.bezierCurveTo(0.45, -0.42, 1.12, -0.36, 1.15, -0.02); s.bezierCurveTo(1.16, 0.3, 0.6, 0.34, 0.1, 0.08); s.closePath();
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 24 }); const m = mesh(b, geo, paint(blade, { roughness: 0.3 })); m.rotation.x = 0.28; }
    cyl(f, 0.17, 0.17, 0.2, paint(0xf0eadc), 0, 0, 0.04).rotation.x = H; mesh(f, new THREE.SphereGeometry(0.17, 24, 16), paint(0xf0eadc), 0, 0, 0.14).scale.z = 0.5;
  }
  return { left: [x - 0.5, y, z - 0.6], right: [x + 0.5, y, z - 0.6], hub: [x, y, z + 0.95], top: [x, y + 1.2, z + 0.95] };
}
export function buzzer(p, x, z) {
  const g = grp(p, x, 0, z); cyl(g, 0.55, 0.58, 0.55, paint(0x2a2f36, { roughness: 0.45 }), 0, 0.275, 0); cyl(g, 0.5, 0.5, 0.03, paint(0x343a43), 0, 0.565, 0);
  cyl(g, 0.13, 0.13, 0.04, matte(0x08090b), 0, 0.575, 0); torus(g, 0.14, 0.02, paint(0x555d69), 0, 0.585, 0).rotation.x = H;
  letter(g, '+', 0.3, 0.6, 0.1, 0.24, { flat: true, color: '#e9e3d4' });
  for (const k of [-1, 1]) { box(g, 0.34, 0.07, 0.16, metal(BRASS), k * 0.68, 0.12, 0, 0.015); }
  return { left: [x - 0.82, 0.12, z], right: [x + 0.82, 0.12, z], top: [x, 0.6, z] };
}
// 흰색 발광 다이오드. 긴 다리와 짧은 다리가 눈에 보인다. long: 'left' | 'right'
export function led(p, x, y, z, { long = 'left', on = false, s = 1, legL = 1.45, legS = 0.95, spread = 0.55 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const body = on ? new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0xfff0a8, emissiveIntensity: 0.9, transparent: true, opacity: 0.9, roughness: 0.1 })
    : new THREE.MeshPhysicalMaterial({ color: 0xe3edf2, transparent: true, opacity: 0.78, roughness: 0.08, clearcoat: 1, depthWrite: false });
  cyl(g, 0.3, 0.3, 0.46, body, 0, 0.3, 0); const dome = mesh(g, new THREE.SphereGeometry(0.3, 40, 20, 0, 2 * PI, 0, H), body, 0, 0.53, 0); dome.renderOrder = 4;
  cyl(g, 0.35, 0.35, 0.09, new THREE.MeshPhysicalMaterial({ color: 0xc6d3dc, roughness: 0.15 }), 0, 0.045, 0);
  const t = torus(g, 0.3, 0.012, metal(0x9aa9b5), 0, 0.53, 0); t.rotation.x = H;
  box(g, 0.2, 0.06, 0.1, metal(0x8a95a2), -0.07, 0.34, 0, 0.01); box(g, 0.09, 0.06, 0.1, metal(0x8a95a2), 0.11, 0.34, 0, 0.01);
  if (on) glow(g, 0, 0.5, 0, 2);
  const out = {};
  for (const k of [-1, 1]) {
    const isLong = (k < 0) === (long === 'left'), L = isLong ? legL : legS, ex = k * spread;
    tube(g, [[k * 0.1, 0, 0], [k * 0.13, -L * 0.25, 0], [ex * 0.92, -L * 0.62, 0], [ex, -L, 0]], 0.034, metal(0xb9c2cc), { n: 60 });
    out[k < 0 ? 'left' : 'right'] = [x + ex * s, y - L * s, z]; out[isLong ? 'long' : 'short'] = [x + ex * s * 0.86, y - L * s * 0.6, z];
  }
  return out;
}
export function wood(p, x, z, w, d, y = 0) { box(p, w, 0.14, d, matte(0xdcb680, { roughness: 0.7 }), x, y - 0.075, z, 0.04); }
// 클립을 담는 종이컵
export function paperCup(p, x, z, { r = 0.55, h = 0.95 } = {}) { const g = grp(p, x, 0, z); lathe(g, [[0, 0.06], [r * 0.72, 0.06], [r, h], [r + 0.05, h + 0.02], [r + 0.02, h - 0.05], [r * 0.76, 0], [0, 0]], matte(0xf7f1e2, { side: THREE.DoubleSide })); torus(g, r + 0.02, 0.035, matte(0xf7f1e2), 0, h + 0.01, 0).rotation.x = H; lathe(g, [[r * 0.83, 0.3], [r * 0.93, 0.62]], matte(0x2f8a63, { side: THREE.DoubleSide })); return g; }
