// 중3-2 과학과 나의 미래: 3D 그림 부품
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { cl, ss, mix, fbm, noise, grass, child, pebble, tree } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { person, table, extr, quiet, book, note, camera, tripod, mic, thermo, probe, pan, meat, stove, flames, drone, controller, rice } from './parts-s62-u04.js';

const H = Math.PI / 2, { PI, sin, cos, abs, max, min } = Math;
function tex(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const screen = (p, w, h, t, x, y, z) => mesh(p, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), x, y, z);
const glow = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
const add = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
export function base(p, w, d, c = 0xdde3df) { box(p, w, 0.16, d, matte(c), 0, -0.09, 0, 0.04); box(p, w, 0.18, d, matte(0xb98553), 0, -0.26, 0, 0.03); }
export function chair(p, x, z, turn = 0, c = 0x3f5a78) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; box(g, 0.8, 0.12, 0.7, matte(c), 0, 0.74, -0.04, 0.05); box(g, 0.76, 0.6, 0.11, matte(c), 0, 1.3, -0.46, 0.06);
  for (const a of [-0.33, 0.33]) { line(g, [a, 0.72, -0.36], [a, 1.2, -0.46], metal(), 0.035); for (const b of [-0.33, 0.25]) line(g, [a, 0.7, b], [a * 1.1, 0.03, b * 1.1], metal(), 0.04); }
}
export const SIT = { hip: [0, 0.9, 0], chest: [0, 1.52, 0.02], head: [0, 2.08, 0.06], knees: [[-0.17, 0.85, 0.55], [0.17, 0.85, 0.55]], feet: [[-0.18, 0.1, 0.55], [0.18, 0.1, 0.55]] };

// ── 조명기
export function parLight(p, at, to, c, { s = 1, yoke = true } = {}) {
  const g = grp(p, ...at), h = grp(g, 0, 0, 0); h.scale.setScalar(s); g.userData.k = 1;
  const d = new THREE.Vector3(to[0] - at[0], to[1] - at[1], to[2] - at[2]).normalize(); h.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
  const body = paint(0x2b2f35, { roughness: 0.4 });
  lathe(h, [[0, -0.42], [0.18, -0.4], [0.28, -0.3], [0.31, -0.12], [0.31, 0.22], [0.35, 0.24], [0.35, 0.33], [0.3, 0.34], [0.28, 0.24], [0, 0.22]], body, 0, 0, 0, 44);
  for (let i = 0; i < 4; i++) torus(h, 0.3, 0.012, metal(0x50585e), 0, -0.22 + i * 0.07, 0).rotation.x = H;
  const l = mesh(h, new THREE.CircleGeometry(0.285, 48), glow(c), 0, 0.305, 0); l.rotation.x = -H;
  torus(h, 0.19, 0.012, glow(0xffffff), 0, 0.31, 0).rotation.x = H; ball(h, 0, 0.3, 0, 0.09, 0.03, 0.09, glow(0xffffff));
  if (yoke) { for (const k of [-1, 1]) { const q = cyl(g, 0.07 * s, 0.07 * s, 0.1 * s, metal(), 0.37 * k * s, 0, 0, 20); q.rotation.z = H; line(g, [0.4 * k * s, 0, 0], [0.4 * k * s, 0.55 * s, 0], metal(0x6c747b), 0.035 * s); } line(g, [-0.4 * s, 0.55 * s, 0], [0.4 * s, 0.55 * s, 0], metal(0x6c747b), 0.035 * s); }
  return g;
}
export function beam(p, from, to, c, r = 0.9, o = 0.16) {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to), d = b.clone().sub(a), L = d.length();
  for (const [k, op] of [[1, o * 0.55], [0.62, o * 0.5], [0.3, o * 0.5]]) { const geo = new THREE.CylinderGeometry(0.14 * k, r * k, L, 48, 1, true), m = quiet(mesh(p, geo, add(c, op), (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.clone().normalize()); m.renderOrder = 5; }
}
export function pool(p, x, y, z, r, c, o = 0.55) {
  const t = tex(256, 256, c2 => { const g = c2.createRadialGradient(128, 128, 20, 128, 128, 126); g.addColorStop(0, '#ffffff'); g.addColorStop(0.7, '#cccccc'); g.addColorStop(1, '#000000'); c2.fillStyle = g; c2.fillRect(0, 0, 256, 256); });
  const m = quiet(mesh(p, new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ color: c, map: t, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), x, y, z)); m.rotation.x = -H; m.renderOrder = 4; return m;
}
function truss(p, x0, x1, y, z) {
  const m = metal(0xaab2b9, { roughness: 0.35 }); for (const dy of [0, 0.36]) for (const dz of [0, 0.32]) line(p, [x0, y + dy, z + dz], [x1, y + dy, z + dz], m, 0.04);
  const n = Math.round((x1 - x0) / 0.5); for (let i = 0; i <= n; i++) { const x = x0 + i * (x1 - x0) / n, x2 = x0 + min(i + 1, n) * (x1 - x0) / n; line(p, [x, y, z + 0.32], [x, y + 0.36, z + 0.32], m, 0.02); line(p, [x, y, z + 0.32], [x2, y + 0.36, z + 0.32], m, 0.02); line(p, [x, y, z], [x, y, z + 0.32], m, 0.02); line(p, [x, y + 0.36, z], [x2, y + 0.36, z + 0.32], m, 0.02); }
}
function curtain(p, x0, x1, y0, y1, z, c) {
  const geo = new THREE.PlaneGeometry(x1 - x0, y1 - y0, 260, 8), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setZ(i, 0.15 * sin(x * 9 + sin(x * 2.3) * 1.6) * (1 - 0.25 * ss(0, (y1 - y0) / 2, y)) + 0.04 * sin(x * 23)); } geo.computeVertexNormals();
  return mesh(p, geo, matte(c, { roughness: 0.95, side: THREE.DoubleSide }), (x0 + x1) / 2, (y0 + y1) / 2, z);
}
function guitar(p, x, y, z, r = 0) {
  const g = grp(p, x, y, z); g.rotation.z = r; const w = paint(0xc8792c, { roughness: 0.25 });
  for (const [a, rr] of [[0, 0.3], [0.33, 0.22]]) { const q = cyl(g, rr, rr, 0.13, w, a, 0, 0, 40); q.rotation.x = H; }
  const h = cyl(g, 0.085, 0.085, 0.01, matte(0x2a1c10), 0.14, 0, 0.07, 28); h.rotation.x = H; box(g, 0.78, 0.085, 0.06, matte(0x5a3a20), 0.82, 0, 0.03, 0.015); box(g, 0.2, 0.15, 0.06, matte(0x2a1c10), 1.28, 0.02, 0.03, 0.03); for (const k of [-0.022, 0, 0.022]) line(g, [-0.12, k, 0.09], [1.2, k, 0.075], metal(0xd5dbe0), 0.005);
}
export function lightDesk(p, x, z, turn = 0) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; box(g, 3.0, 0.9, 0.95, matte(0x2e333b), 0, 0.45, 0, 0.06); for (const k of [-1.3, 1.3]) box(g, 0.14, 0.92, 0.99, metal(0x8d969d), k * 1.12, 0.46, 0, 0.04);
  const t = grp(g, 0, 1.02, 0); t.rotation.x = 0.36; box(t, 2.9, 0.16, 1.05, paint(0x41474f, { roughness: 0.45 }), 0, 0, 0, 0.05);
  for (let i = 0; i < 10; i++) { const x0 = -1.28 + i * 0.17; box(t, 0.025, 0.012, 0.46, matte(0x111316), x0, 0.087, 0.2, 0.004); box(t, 0.09, 0.075, 0.07, paint(0xe9ecef), x0, 0.12, 0.05 + 0.3 * seed(i * 3), 0.02); ball(t, x0, 0.09, -0.12, 0.035, 0.025, 0.035, glow([0xff4d4d, 0x45d96b, 0x4d8dff, 0xffc93a][i % 4])); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) box(t, 0.16, 0.05, 0.13, glow([0xff5a5a, 0x55d978, 0x5aa0ff, 0xffd04a, 0xd46bff][(i + j * 2) % 5]), 0.62 + i * 0.22, 0.095, -0.02 + j * 0.19, 0.02);
  for (let i = 0; i < 4; i++) { cyl(t, 0.065, 0.075, 0.09, metal(0xc9d0d6), 0.65 + i * 0.22, 0.12, -0.28, 28); box(t, 0.015, 0.01, 0.05, matte(0x22262a), 0.65 + i * 0.22, 0.17, -0.31, 0.003); }
  const scr = tex(600, 200, c => { c.fillStyle = '#10151d'; c.fillRect(0, 0, 600, 200); for (let i = 0; i < 14; i++) { const h = 40 + 130 * seed(i * 5 + 1); c.fillStyle = ['#ff5d5d', '#4fe07a', '#59a5ff', '#ffd14d'][i % 4]; c.fillRect(20 + i * 41, 185 - h, 28, h); } });
  const m = grp(t, -0.55, 0.35, -0.55); m.rotation.x = -0.3; box(m, 1.5, 0.56, 0.07, matte(0x1c1f23), 0, 0, 0, 0.03); screen(m, 1.4, 0.47, scr, 0, 0, 0.04);
  return g;
}
export function openStage(p) {
  p.parent.background = tex(900, 900, c => { const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#141829'); g.addColorStop(1, '#26304a'); c.fillStyle = g; c.fillRect(0, 0, 900, 900); });
  box(p, 16, 0.5, 6.6, matte(0x6b4a34, { roughness: 0.45 }), 0, -0.25, -1.3, 0.03); for (let i = 0; i < 29; i++) box(p, 0.015, 0.006, 6.6, matte(0x3f2b1e), -7.7 + i * 0.55, 0.004, -1.3, 0.001);
  box(p, 16, 0.7, 0.22, matte(0x2a2f3c), 0, -0.55, 2.05, 0.03); for (let i = 0; i < 21; i++) ball(p, -6.5 + i * 0.65, -0.3, 2.19, 0.07, 0.07, 0.05, glow([0xffd36a, 0xff7ab0, 0x6ad0ff][i % 3]));
  box(p, 16, 0.2, 5.0, matte(0x252a36), 0, -1.0, 4.4, 0.02);
  curtain(p, -7.5, 7.5, 0, 9.5, -4.4, 0x5a2a5c);
  for (const x of [-5.3, 5.3]) { curtain(p, x - 1.0, x + 1.0, 0, 9.5, -3.9, 0x7a2436); for (const a of [-0.14, 0.14]) line(p, [x * 0.985 + a, 0, -2.7], [x * 0.985 + a, 6.4, -2.7], metal(0xaab2b9), 0.05); for (let i = 0; i < 16; i++) line(p, [x * 0.985 - 0.14, i * 0.4, -2.7], [x * 0.985 + 0.14, i * 0.4 + 0.4, -2.7], metal(0xaab2b9), 0.022); }
  truss(p, -5.6, 5.6, 6.35, -2.9);
  const lights = [[-4.0, 0xff3b3b, [-1.7, 0, -1.2]], [-2.4, 0xffc12e, [-3.2, 0, -0.2]], [-0.8, 0x3dff6e, [0.1, 0, -0.9]], [0.8, 0xff45c8, [-0.2, 0, -0.9]], [2.4, 0x2fd8ff, [3.1, 0, -0.2]], [4.0, 0x3d6bff, [1.7, 0, -1.2]]];
  for (const [x, c, to] of lights) { const at = [x, 5.85, -2.6]; parLight(p, at, to, c, { s: 0.95 }); const d = new THREE.Vector3(to[0] - x, -5.85, to[2] + 2.6).normalize(); beam(p, [x + d.x * 0.34, 5.85 + d.y * 0.34, -2.6 + d.z * 0.34], to, c, 1.05, 0.13); pool(p, to[0], 0.02, to[2], 1.15, c, 0.5); line(p, [x, 6.38, -2.62], [x, 6.3, -2.62], metal(), 0.05); }
  box(p, 2.6, 0.45, 1.6, matte(0x3a3f4d), 0, 0.225, -1.2, 0.08); box(p, 2.64, 0.05, 1.64, glow(0x8fd8ff), 0, 0.41, -1.2, 0.02);
  person(p, -0.15, -1.0, { y: 0.45, shirt: 0xf1ede2, hairStyle: 'long', hands: [[-0.55, 2.3, 0.15], [0.12, 1.85, 0.62]], elbows: [[-0.62, 1.75, 0.1], [0.55, 1.45, 0.3]] });
  const mc = grp(p, -0.03, 2.22, -0.38); mc.rotation.x = 0.7; cyl(mc, 0.05, 0.035, 0.34, paint(0x2b2f35), 0, -0.04, 0, 20); ball(mc, 0, 0.18, 0, 0.09, 0.1, 0.09, metal(0xaab2b9, { roughness: 0.5 }));
  person(p, -2.55, -0.55, { turn: 0.25, shirt: 0x2f8a8a, hands: [[-0.14, 1.42, 0.5], [0.55, 1.68, 0.42]], elbows: [[-0.55, 1.5, 0.15], [0.6, 1.3, 0.2]] }); const gt = grp(p, -2.6, 0, -0.55); gt.rotation.y = 0.25; guitar(gt, -0.08, 1.45, 0.42, 0.22);
  person(p, 2.5, -0.6, { turn: -0.3, shirt: 0xd9a441, hairStyle: 'pony', hands: [[-0.4, 1.55, 0.55], [0.4, 1.55, 0.55]] });
  box(p, 1.3, 0.11, 0.5, matte(0x2b2f35), 2.33, 1.45, 0.0, 0.03); for (let i = 0; i < 9; i++) box(p, 0.11, 0.035, 0.34, matte(0xf6f4ee), 1.82 + i * 0.128, 1.515, 0.04, 0.008); for (const k of [-0.45, 0.45]) line(p, [2.33 + k, 1.4, 0], [2.33 - k, 0.02, 0], metal(), 0.04);
  for (const x of [-4.3, 4.3]) { const s = grp(p, x, 0, 0.2); s.rotation.y = x > 0 ? -0.35 : 0.35; box(s, 1.0, 1.8, 0.75, matte(0x1f2229), 0, 0.9, 0, 0.07); for (const [y, r] of [[0.55, 0.34], [1.33, 0.22]]) { torus(s, r, 0.05, metal(0x6c747b), 0, y, 0.39); ball(s, 0, y, 0.34, r * 0.85, r * 0.85, 0.08, matte(0x3a3f47)); ball(s, 0, y, 0.42, r * 0.28, r * 0.28, 0.05, metal(0x8d969d)); } }
  const dk = 3.35; box(p, 16, 0.3, 3.0, matte(0x303746), 0, -0.95, dk + 0.6, 0.02);
  const dg = grp(p, -1.5, -0.8, dk); lightDesk(dg, 0, 0, 0.05);
  person(p, -1.25, dk + 1.15, { y: -0.8, turn: PI + 0.05, shirt: 0x3f5a78, hat: 'phones', hands: [[-0.55, 1.35, 0.85], [0.3, 1.35, 0.85]] });
  const dg2 = grp(p, 2.3, -0.8, dk); box(dg2, 1.5, 0.85, 0.75, matte(0x2e333b), 0, 0.42, 0, 0.07); for (const k of [-0.68, 0.68]) box(dg2, 0.14, 0.87, 0.79, metal(0x8d969d), k, 0.43, 0, 0.04); const lp = grp(dg2, 0, 0.86, 0); box(lp, 0.95, 0.06, 0.62, metal(0x8d969d), 0, 0.03, 0.05, 0.02); const sc = grp(lp, 0, 0.06, -0.26); sc.rotation.x = -0.2; box(sc, 0.95, 0.62, 0.05, matte(0x22262a), 0, 0.31, 0, 0.02);
  screen(sc, 0.86, 0.53, tex(430, 265, c => { c.fillStyle = '#131a24'; c.fillRect(0, 0, 430, 265); ['#ff4d4d', '#ffc93a', '#45d96b', '#ff5ac8', '#3fd2ff', '#4d7dff'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(55 + i * 64, 70, 22, 0, 7); c.fill(); c.globalAlpha = 0.35; c.beginPath(); c.moveTo(55 + i * 64, 70); c.lineTo(25 + i * 64, 225); c.lineTo(85 + i * 64, 225); c.fill(); c.globalAlpha = 1; }); }), 0, 0.31, 0.03);
  return { lights: [0.8, 5.85, -2.6], stage: [3.4, 0.1, 0.8], singer: [0, 3.2, -1.0], desk: [-1.5, 0.5, dk] };
}
export function stageSmall(p) {
  box(p, 7.6, 0.4, 3.8, matte(0x6b4a34, { roughness: 0.45 }), 0, -0.2, 0, 0.04); box(p, 7.6, 4.9, 0.14, matte(0x1b1f2e), 0, 2.45, -1.95, 0.03);
  for (const x of [-3.55, 3.55]) curtain(p, x - 0.35, x + 0.35, 0, 4.7, -1.7, 0x7a2436);
  for (const y of [4.45]) line(p, [-3.8, y, -1.2], [3.8, y, -1.2], metal(0xaab2b9), 0.06);
  for (const [x, c, tx] of [[-2.2, 0xff3b3b, 0.7], [0, 0x3dff6e, 0], [2.2, 0x3d6bff, -0.7]]) { parLight(p, [x, 4.0, -1.0], [tx, 0, 0.3], c, { s: 0.8 }); const d = new THREE.Vector3(tx - x, -4.0, 1.3).normalize(); beam(p, [x + d.x * 0.3, 4.0 + d.y * 0.3, -1.0 + d.z * 0.3], [tx, 0, 0.3], c, 1.0, 0.14); pool(p, tx, 0.02, 0.3, 1.1, c, 0.55); }
  person(p, 0, 0.3, { shirt: 0xf1ede2, hairStyle: 'long', hands: [[-0.75, 2.05, 0.2], [0.12, 1.85, 0.62]], elbows: [[-0.62, 1.6, 0.1], [0.55, 1.45, 0.3]] });
  const mc = grp(p, 0.11, 1.78, 0.94); mc.rotation.x = -0.7; cyl(mc, 0.05, 0.035, 0.34, paint(0x2b2f35), 0, -0.04, 0, 20); ball(mc, 0, 0.18, 0, 0.09, 0.1, 0.09, metal(0xaab2b9, { roughness: 0.5 }));
  return { light: [-2.2, 4.0, -1.0], singer: [0, 2.9, 0.3] };
}
export function rgbStage(p) {
  p.parent.background = new THREE.Color(0x0d0f16);
  const t = tex(1200, 760, c => { c.fillStyle = '#000000'; c.fillRect(0, 0, 1200, 760); c.globalCompositeOperation = 'lighter'; for (const [x, y, col] of [[600, 270, '#ff0000'], [470, 495, '#00ff00'], [730, 495, '#0000ff']]) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 238, 0, 7); c.fill(); } });
  const sc = mesh(p, new THREE.PlaneGeometry(7.2, 4.56), new THREE.MeshBasicMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false }), 0, 3.0, -1.6); quiet(sc);
  box(p, 12, 0.3, 4.6, matte(0x23262f, { roughness: 0.5 }), 0, -0.15, -0.1, 0.03);
  const L = [[-3.9, 0xff0000, [-0.9, 2.9, -1.6]], [0, 0x00ff00, [0, 2.2, -1.6]], [3.9, 0x0000ff, [0.9, 2.9, -1.6]]];
  for (const [x, c, to] of L) { const at = [x, 0.75, 0.75]; parLight(p, at, to, c, { s: 1.15, yoke: false }); cyl(p, 0.34, 0.4, 0.12, paint(0x2b2f35), x, 0.06, 0.75, 32); for (const k of [-1, 1]) { line(p, [x + 0.45 * k, 0.1, 0.75], [x + 0.42 * k, 0.75, 0.75], metal(0x8d969d), 0.045); const q = cyl(p, 0.09, 0.09, 0.1, metal(), x + 0.42 * k, 0.75, 0.75, 20); q.rotation.z = H; } line(p, [x - 0.45, 0.11, 0.75], [x + 0.45, 0.11, 0.75], metal(0x8d969d), 0.05);
    const d = new THREE.Vector3(to[0] - at[0], to[1] - at[1], to[2] - at[2]).normalize(); beam(p, [at[0] + d.x * 0.4, at[1] + d.y * 0.4, at[2] + d.z * 0.4], to, c, 0.75, 0.1); }
  return { red: [-3.9, 0.9, 0.9], green: [0, 0.9, 0.9], blue: [3.9, 0.9, 0.9], yellow: [-0.72, 3.45, -1.6], magenta: [0.72, 3.45, -1.6], cyan: [0, 1.9, -1.6], white: [0, 2.95, -1.6] };
}
export function spots(p) {
  base(p, 7.2, 2.6, 0x2f343d);
  [[-2.3, 0xff2a2a], [0, 0x22e04e], [2.3, 0x2a5cff]].forEach(([x, c]) => { const at = [x, 1.25, -0.1]; parLight(p, at, [x * 1.05, 1.75, 1.6], c, { s: 1.35, yoke: false }); cyl(p, 0.5, 0.58, 0.12, paint(0x3a4046), x, 0.06, -0.1, 40); line(p, [x, 0.1, -0.1], [x, 0.45, -0.1], metal(), 0.07); line(p, [x - 0.55, 0.45, -0.1], [x + 0.55, 0.45, -0.1], metal(0x8d969d), 0.06); for (const k of [-1, 1]) { line(p, [x + 0.55 * k, 0.45, -0.1], [x + 0.5 * k, 1.25, -0.1], metal(0x8d969d), 0.055); const q = cyl(p, 0.12, 0.12, 0.13, metal(), x + 0.5 * k, 1.25, -0.1, 24); q.rotation.z = H; } pool(p, x, 0.02, 0.75, 0.8, c, 0.85); });
  return { red: [-2.3, 1.5, 0.4], green: [0, 1.5, 0.4], blue: [2.3, 1.5, 0.4] };
}

// ── 안경 렌즈 검사와 사진 찍기
export function lensTest(p) {
  base(p, 6.4, 3.4, 0xdde3df); box(p, 6.0, 3.9, 0.14, matte(0xeef2ee), 0, 1.95, -1.6, 0.02);
  const ch = tex(300, 450, c => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 300, 450); c.strokeStyle = '#1c1f23'; let y = 55; [[1, 34], [2, 26], [3, 19], [4, 13], [5, 9]].forEach(([n, r], j) => { for (let i = 0; i < n; i++) { const x = 150 + (i - (n - 1) / 2) * (r * 2.9), a = Math.floor(seed(i * 7 + j * 3) * 4) * H; c.lineWidth = r * 0.42; c.beginPath(); c.arc(x, y, r * 0.8, a + 0.42, a - 0.42 + PI * 2); c.stroke(); } y += r + [34, 26, 19, 13, 9][Math.min(4, j + 1)] + 30; }); });
  box(p, 1.2, 1.75, 0.07, matte(0x8d969d), -1.9, 2.55, -1.5, 0.03); screen(p, 1.08, 1.62, ch, -1.9, 2.55, -1.455);
  chair(p, -0.75, 0.25, 0.8, 0x2f6b4a);
  const a = grp(p, -0.75, 0, 0.25); a.rotation.y = 0.8;
  person(a, 0, 0, { ...SIT, shirt: 0xd9a441, hairStyle: 'bob', hands: [[-0.24, 1.0, 0.45], [0.24, 1.0, 0.45]] });
  const fr = metal(0x30353b, { roughness: 0.3 }); for (const k of [-1, 1]) { torus(a, 0.115, 0.022, fr, 0.14 * k, 2.055, 0.49); torus(a, 0.09, 0.01, metal(0xc9d0d6), 0.14 * k, 2.055, 0.5); const l = cyl(a, 0.088, 0.088, 0.008, glass(0xbfe4f2, 0.28), 0.14 * k, 2.055, 0.49, 32); l.rotation.x = H; line(a, [0.255 * k, 2.06, 0.48], [0.42 * k, 2.05, 0.1], fr, 0.012); ball(a, 0.14 * k, 2.175, 0.5, 0.022, 0.022, 0.022, metal(0xd7b36a)); } line(a, [-0.035, 2.08, 0.5], [0.035, 2.08, 0.5], fr, 0.014);
  person(p, 0.95, 0.35, { turn: -1.55, shirt: 0xf4f4ef, glasses: true, head: [0, 2.14, 0.14], chest: [0, 1.58, 0.06], tilt: 0.08, hands: [[-0.14, 1.9, 0.98], [0.2, 1.45, 0.6]], elbows: [[-0.52, 1.5, 0.5], [0.55, 1.3, 0.25]] });
  torus(p, 0.11, 0.018, metal(0x30353b), -0.07, 1.94, 0.53).rotation.y = 0.9; const ln = cyl(p, 0.1, 0.1, 0.01, glass(0xbfe4f2, 0.45), -0.07, 1.94, 0.53, 32); ln.rotation.set(H, 0, -0.9);
  table(p, 2.25, -0.35, 1.7, 1.1, 1.15); box(p, 1.4, 0.12, 0.8, matte(0x3a2a20), 2.25, 1.21, -0.35, 0.03); box(p, 1.3, 0.04, 0.7, matte(0x7a2436), 2.25, 1.27, -0.35, 0.01);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) { const x = 1.7 + i * 0.157, z = -0.58 + j * 0.23; torus(p, 0.062, 0.012, metal((i + j) % 4 ? 0xc9d0d6 : 0xd7b36a), x, 1.36, z); const l = cyl(p, 0.056, 0.056, 0.008, glass(0xbfe4f2, 0.45), x, 1.36, z, 24); l.rotation.x = H; }
  return { frame: [-0.4, 2.1, 0.7], lens: [-0.07, 1.95, 0.55], tray: [2.25, 1.45, -0.35], chart: [-1.9, 3.1, -1.45] };
}
export function photoTake(p) {
  base(p, 7.0, 3.4, 0x9fbf78);
  grass(p, [-3.4, 3.4, -1.65, 1.65], { n: 1500, size: 0.11 });
  for (const [x, z, s] of [[2.4, -1.0, 1.35], [3.05, 0.4, 0.8]]) tree(p, x, 0, z, s, 0);
  for (let i = 0; i < 16; i++) { const x = 0.9 + 1.5 * seed(i * 3), z = -0.7 + 0.9 * seed(i * 5 + 1); line(p, [x, 0, z], [x, 0.3, z], matte(0x4f7a2f), 0.014); ball(p, x, 0.34, z, 0.09, 0.05, 0.09, matte([0xe2587a, 0xf0c23a, 0xf6f4ee][i % 3])); ball(p, x, 0.375, z, 0.03, 0.025, 0.03, matte(0xd9801f)); }
  person(p, -1.3, 0.2, { turn: H - 0.25, shirt: 0x2f6b4a, hands: [[-0.3, 2.02, 0.72], [0.3, 2.02, 0.72]], elbows: [[-0.55, 1.6, 0.42], [0.55, 1.6, 0.42]], feet: [[-0.2, 0.08, 0.28], [0.2, 0.08, -0.14]], knees: [[-0.2, 0.55, 0.26], [0.2, 0.55, 0.0]] });
  camera(p, -0.6, 1.83, 0.04, { turn: H - 0.25, s: 0.75 });
  return { camera: [-0.5, 2.3, 0.15], flower: [1.6, 0.45, -0.2] };
}

// ── 초음파 검사
export function ultrasound(p) {
  base(p, 8.0, 3.6, 0xdde3df); box(p, 7.6, 4.0, 0.14, matte(0xe6eeea), 0, 2.0, -1.7, 0.02);
  const bedX = -1.3; box(p, 3.9, 0.22, 1.25, matte(0x2f6b7a, { roughness: 0.6 }), bedX, 0.92, 0, 0.09); box(p, 3.7, 0.16, 1.1, metal(0x9aa4ac), bedX, 0.74, 0, 0.03); for (const x of [-1.7, 1.7]) for (const z of [-0.45, 0.45]) { line(p, [bedX + x, 0.12, z], [bedX + x, 0.72, z], metal(), 0.06); torus(p, 0.08, 0.04, matte(0x22262a), bedX + x, 0.11, z); }
  box(p, 0.8, 0.18, 0.95, matte(0xf6f4ee), bedX - 1.45, 1.1, 0, 0.09);
  const o = grp(p, bedX + 1.55, 1.33, 0); o.rotation.y = H; const i = grp(o, 0, 0, 0); i.rotation.x = -H;
  person(i, 0, 0, { shirt: 0xd9a441, hairStyle: 'long', head: [0, 2.22, 0.08], hands: [[-0.42, 0.95, -0.12], [0.42, 0.95, -0.12]], feet: [[-0.18, 0.08, 0.02], [0.18, 0.08, 0.02]] });
  const x0 = bedX + 0.6, x1 = bedX + 1.96, NX = 90, NZ = 70, bp = [], bi = [];
  for (let k = 0; k <= NX; k++) for (let j = 0; j <= NZ; j++) {
    const x = x0 + (x1 - x0) * k / NX, z = -0.74 + 1.48 * j / NZ, az = abs(z), f = x - (bedX + 1.46);
    const legs = 0.62 * (1 - ss(0.16, 0.6, az)) * (1 - 0.1 * Math.exp(-(z * z) / 0.004)) * (1 - 0.14 * Math.exp(-((f + 0.45) ** 2) / 0.06)), toe = 0.17 * Math.exp(-(f * f) / 0.022 - ((az - 0.18) ** 2) / 0.016);
    let y = 1.045 + (legs + toe) * (1 - ss(bedX + 1.66, bedX + 1.92, x)) + 0.018 * fbm(x * 6, z * 7) * (1 - ss(0.55, 0.62, az)); y -= 0.3 * ss(0.62, 0.72, az);
    bp.push(x, y, z); if (k < NX && j < NZ) { const o = k * (NZ + 1) + j; bi.push(o, o + 1, o + NZ + 1, o + 1, o + NZ + 2, o + NZ + 1); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); geo.setIndex(bi); geo.computeVertexNormals(); mesh(p, geo, matte(0xbcd9e4, { roughness: 0.95, side: THREE.DoubleSide }));
  tube(p, Array.from({ length: 15 }, (_, j) => { const z = -0.7 + j * 0.1, az = abs(z); return [x0 + 0.02, 1.06 + 0.62 * (1 - ss(0.16, 0.6, az)) * 0.99 - 0.3 * ss(0.62, 0.72, az), z]; }), 0.04, matte(0xf1f7f9, { roughness: 0.95 }), { n: 80 });
  const px = bedX + 0.3, py = 1.93; ball(p, px - 0.02, 1.46, 0.0, 0.42, 0.37, 0.4, matte(0xd9a441)); ball(p, px, 1.755, 0.03, 0.27, 0.1, 0.25, matte(0xf2c9a2));
  const pr = grp(p, px + 0.02, py - 0.02, 0.06); pr.rotation.z = -0.12; box(pr, 0.26, 0.1, 0.14, matte(0x6c747b), 0, 0.03, 0, 0.04); lathe(pr, [[0, 0.06], [0.12, 0.07], [0.09, 0.2], [0.065, 0.34], [0.08, 0.42], [0, 0.44]], paint(0xf4f4ef), 0, 0, 0, 32);
  person(p, px + 0.66, -0.95, { turn: -0.2, shirt: 0xf4f4ef, hairStyle: 'bun', mask: true, head: [0, 2.3, 0.12], tilt: 0.16, chest: [0, 1.7, 0.08], hip: [0, 1.0, 0], hands: [[-0.56, 2.2, 1.0], [0.34, 1.72, 0.62]], elbows: [[-0.66, 1.8, 0.45], [0.56, 1.66, 0.22]] });
  const cart = grp(p, 2.45, 0, -0.25); cart.rotation.y = -0.34;
  box(cart, 1.25, 0.14, 0.9, paint(0xe9ecee), 0, 0.3, 0, 0.05); box(cart, 0.42, 1.1, 0.4, paint(0xdfe3e6), 0, 0.9, -0.1, 0.07); box(cart, 1.3, 0.16, 0.85, paint(0xe9ecee), 0, 1.52, 0.05, 0.07); for (const x of [-0.52, 0.52]) for (const z of [-0.34, 0.34]) { torus(cart, 0.085, 0.045, matte(0x22262a), x, 0.13, z).rotation.y = H; line(cart, [x, 0.18, z], [x, 0.3, z], metal(), 0.035); }
  const kb = grp(cart, 0, 1.62, 0.26); kb.rotation.x = 0.2; box(kb, 1.05, 0.05, 0.4, matte(0x4b545b), 0, 0, 0, 0.02); for (let j = 0; j < 3; j++) for (let k = 0; k < 9; k++) box(kb, 0.07, 0.03, 0.07, matte(0xd5dbe0), -0.42 + k * 0.078, 0.04, -0.1 + j * 0.1, 0.01); ball(kb, 0.36, 0.05, 0.02, 0.09, 0.06, 0.09, matte(0x2a2d30)); for (let k = 0; k < 3; k++) cyl(kb, 0.035, 0.035, 0.06, metal(), 0.28 + k * 0.09, 0.05, -0.13, 16);
  line(cart, [0, 1.6, -0.25], [0, 2.0, -0.25], metal(), 0.06);
  const scr = tex(640, 500, c => {
    c.fillStyle = '#05070a'; c.fillRect(0, 0, 640, 500); c.save(); c.beginPath(); c.moveTo(320, 20); c.arc(320, 20, 455, PI * 0.25, PI * 0.75); c.closePath(); c.clip();
    for (let k = 0; k < 26000; k++) { const x = 640 * seed(k * 1.7), y = 500 * seed(k * 2.3 + 5), v = 25 + 85 * seed(k * 3.1) * (0.6 + 0.8 * noise(x / 40, y / 40)); c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(x, y, 5, 3); }
    c.filter = 'blur(9px)'; c.fillStyle = '#05070a'; c.beginPath(); c.ellipse(305, 275, 135, 92, 0.3, 0, 7); c.fill(); c.strokeStyle = 'rgba(190,190,190,0.8)'; c.lineWidth = 16; c.stroke(); c.fillStyle = 'rgba(160,160,160,0.75)'; c.beginPath(); c.ellipse(330, 290, 62, 38, -0.4, 0, 7); c.fill(); c.beginPath(); c.arc(265, 255, 32, 0, 7); c.fill(); c.restore();
    c.fillStyle = '#8d969d'; for (let k = 0; k < 9; k++) c.fillRect(22, 70 + k * 42, k % 3 ? 10 : 20, 3);
  });
  const mon = grp(cart, 0, 2.55, -0.2); mon.rotation.x = -0.06; box(mon, 1.6, 1.28, 0.1, paint(0x2b2f35), 0, 0, 0, 0.05); screen(mon, 1.46, 1.14, scr, 0, 0.01, 0.056);
  tube(p, [[px + 0.02, py + 0.4, 0.06], [px + 0.22, py + 0.46, 0.3], [px + 0.62, py + 0.08, 0.66], [px + 1.5, 1.0, 0.8], [1.55, 0.95, 0.35], [2.1, 1.5, 0.2]], 0.032, matte(0x4b545b), { n: 90 });
  return { probe: [px, py + 0.25, 0.15], screen: [2.45, 2.6, -0.2], machine: [2.6, 1.2, 0.0] };
}

// ── 운동 지도
export function coach(p) {
  base(p, 6.4, 3.4, 0x8fb7c2); box(p, 2.8, 0.09, 1.5, matte(0x7b3446, { roughness: 0.9 }), -0.75, 0.04, 0.15, 0.03);
  const u = grp(p, -1.0, 0.09, 0.15); u.rotation.y = H - 0.22;
  person(u, 0, 0, { shirt: 0x2f6b4a, hip: [0, 0.74, -0.34], chest: [0, 1.36, -0.1], head: [0, 1.95, 0.0], knees: [[-0.2, 0.55, 0.3], [0.2, 0.55, 0.3]], feet: [[-0.22, 0.08, -0.02], [0.22, 0.08, -0.02]], hands: [[-0.26, 1.34, 0.82], [0.26, 1.34, 0.82]], elbows: [[-0.42, 1.3, 0.36], [0.42, 1.3, 0.36]] });
  person(p, 0.7, 0.3, { turn: -H - 0.12, shirt: 0xd9601f, hat: 'cap', hip: [0, 0.6, -0.22], chest: [0, 1.18, 0.02], head: [0, 1.76, 0.16], tilt: 0.14, knees: [[-0.24, 0.55, 0.34], [0.22, 0.12, 0.08]], feet: [[-0.24, 0.08, 0.3], [0.24, 0.1, -0.5]], hands: [[-0.1, 0.86, 0.98], [0.34, 0.98, 0.3]], elbows: [[-0.42, 0.95, 0.5], [0.55, 0.95, 0.12]] });
  const bt = grp(p, 2.55, 0, -0.9); lathe(bt, [[0, 0], [0.16, 0], [0.18, 0.06], [0.18, 0.5], [0.08, 0.62], [0.08, 0.68], [0, 0.68]], paint(0x2f7aa8), 0, 0, 0, 32); cyl(bt, 0.09, 0.09, 0.09, paint(0xf4f4ef), 0, 0.72, 0, 24);
  for (const [x, z] of [[-2.55, -0.95]]) { for (const k of [-1, 1]) { const q = cyl(p, 0.22, 0.22, 0.16, paint(0x3a4046), x + 0.33 * k, 0.22, z, 8); q.rotation.z = H; } line(p, [x - 0.33, 0.22, z], [x + 0.33, 0.22, z], metal(), 0.055); }
  return { knee: [-0.35, 0.75, 0.55], hand: [0.2, 0.9, 0.4] };
}

// ── 요리사 면담과 관찰
export function chefVisit(p) {
  base(p, 8.0, 4.0, 0xd9c7a2); box(p, 7.6, 3.9, 0.14, matte(0xefe8d8), 0, 1.95, -1.9, 0.02);
  for (let i = -7; i <= 7; i++) box(p, 0.014, 1.5, 0.008, matte(0xd3cbb8), i * 0.5, 2.15, -1.82, 0.001); for (let j = 0; j < 4; j++) box(p, 7.6, 0.014, 0.008, matte(0xd3cbb8), 0, 1.45 + j * 0.45, -1.819, 0.001);
  line(p, [-3.2, 3.3, -1.75], [-0.9, 3.3, -1.75], metal(), 0.035); for (let i = 0; i < 4; i++) { const x = -2.95 + i * 0.6; line(p, [x, 3.3, -1.73], [x, 2.95 - 0.08 * (i % 2), -1.73], metal(), 0.02); const r = 0.2 + 0.03 * (i % 2); if (i % 2) { const q = cyl(p, r, r * 0.9, 0.09, metal(0x4a4f55), x, 2.67, -1.72, 36); q.rotation.x = H; } else ball(p, x, 2.78, -1.72, 0.14, 0.16, 0.05, metal(0xc9d0d6)); }
  box(p, 3.8, 1.2, 1.2, paint(0xe2ddd0), 0.6, 0.6, -0.45, 0.06); box(p, 3.9, 0.1, 1.28, metal(0xb9c0c6), 0.6, 1.25, -0.45, 0.02); for (let i = 0; i < 3; i++) { box(p, 1.1, 0.9, 0.03, paint(0xd5cfc0), -0.62 + i * 1.22, 0.62, 0.165, 0.03); line(p, [-0.97 + i * 1.22, 0.95, 0.21], [-0.27 + i * 1.22, 0.95, 0.21], metal(), 0.025); }
  box(p, 1.35, 0.08, 0.85, matte(0xd9a766), 0.6, 1.34, -0.3, 0.03);
  const m = lathe(p, [[0, -0.5], [0.16, -0.48], [0.25, -0.38], [0.28, -0.15], [0.265, 0.0], [0.29, 0.2], [0.24, 0.42], [0.13, 0.5], [0, 0.51]], matte(0x8a3f2a, { roughness: 0.45 }), 0.6, 1.62, -0.3, 56); m.rotation.z = H;
  for (const x of [-0.3, -0.1, 0.1, 0.3]) { const t = torus(p, 0.285 - 0.05 * abs(x), 0.011, matte(0xf0e6cc), 0.6 + x, 1.62, -0.3); t.rotation.y = H; }
  for (let i = 0; i < 14; i++) ball(p, 0.25 + 0.7 * seed(i * 3), 1.84 + 0.05 * seed(i), -0.34 + 0.2 * seed(i * 7), 0.035, 0.012, 0.022, matte(i % 3 ? 0x5a2416 : 0x4f7a2f));
  const th = grp(p, 0.82, 1.74, -0.16); th.rotation.z = -0.55; line(th, [0, -0.15, 0], [0, 0.56, 0], metal(0xd5dbe0), 0.03); const hd = cyl(th, 0.16, 0.16, 0.08, paint(0xf4f4ef), 0, 0.7, 0, 40); hd.rotation.x = H; const fc = cyl(th, 0.13, 0.13, 0.01, matte(0xfbfaf5), 0, 0.7, 0.045, 40); fc.rotation.x = H; torus(th, 0.145, 0.018, metal(), 0, 0.7, 0.045); line(th, [0, 0.7, 0.058], [0.07, 0.76, 0.058], paint(0xd23b2f), 0.011); for (let i = 0; i < 9; i++) { const a = -0.8 + i * 0.6; box(th, 0.012, 0.012, 0.006, matte(0x33383d), 0.1 * sin(a), 0.7 + 0.1 * cos(a), 0.052, 0.002); }
  person(p, 0.3, -1.35, { turn: -0.1, shirt: 0xf4f4ef, hat: 'toque', apron: 0x7b3446, head: [0, 2.24, 0.1], tilt: 0.14, hands: [[-0.5, 1.45, 0.72], [0.66, 2.0, 1.12]], elbows: [[-0.66, 1.5, 0.3], [0.7, 1.68, 0.45]] });
  plateStack(p, 2.0, 1.3, -0.6); ball(p, -0.75, 1.44, -0.55, 0.14, 0.14, 0.14, matte(0xd23b2f)); ball(p, -0.5, 1.42, -0.35, 0.12, 0.12, 0.12, matte(0xf0a03a)); for (let i = 0; i < 3; i++) { const q = cyl(p, 0.02, 0.06, 0.42, matte(0xe8792b), -0.95 + i * 0.09, 1.36, -0.12, 14); q.rotation.z = H + 0.1 * i; }
  person(p, -2.35, 0.65, { turn: 1.9, shirt: 0x2f6b4a, hairStyle: 'pony', hands: [[-0.14, 1.5, 0.62], [0.24, 1.5, 0.62]], elbows: [[-0.5, 1.4, 0.2], [0.5, 1.4, 0.2]] });
  const nb = grp(p, -1.73, 1.53, 0.45); nb.rotation.set(0.3, 1.9, 0); box(nb, 0.52, 0.62, 0.05, matte(0x3f5a78), 0, 0, 0, 0.02); box(nb, 0.45, 0.54, 0.02, matte(0xfbfaf5), 0, 0, -0.035, 0.005); for (let i = 0; i < 5; i++) box(nb, 0.32, 0.018, 0.005, matte(0x8d969d), 0, 0.17 - i * 0.085, -0.047, 0.001);
  person(p, 2.85, 0.6, { turn: -1.85, shirt: 0xd9a441, hands: [[-0.2, 1.7, 0.72], [0.2, 1.7, 0.72]], elbows: [[-0.55, 1.45, 0.3], [0.55, 1.45, 0.3]] });
  const tb = grp(p, 2.04, 1.76, 0.38); tb.rotation.y = -1.85; box(tb, 0.66, 0.42, 0.055, paint(0x2b2f35), 0, 0, 0, 0.03); box(tb, 0.57, 0.33, 0.012, matte(0x9fc4d8), 0, 0, -0.033, 0.003);
  return { meat: [0.3, 1.7, -0.05], thermometer: [1.19, 2.33, -0.16], chef: [0.3, 3.1, -1.3], student: [-2.35, 2.5, 0.65] };
}
function plateStack(p, x, y, z) { for (let i = 0; i < 4; i++) lathe(p, [[0, 0], [0.22, 0], [0.34, 0.06], [0.33, 0.075], [0.2, 0.025], [0, 0.025]], paint(0xf8f7f2, { side: THREE.DoubleSide }), x, y + i * 0.05, z, 40); }

// ── 붙임쪽지 토의
export function talkBoard(p) {
  base(p, 7.2, 3.8, 0xe9e0c8); box(p, 6.8, 3.9, 0.14, matte(0xdfe6e1), 0, 1.95, -1.8, 0.02);
  box(p, 3.9, 2.5, 0.08, matte(0x8a5a30), -0.1, 2.35, -1.68, 0.03); box(p, 3.7, 2.3, 0.05, paint(0xf8f8f3, { roughness: 0.25 }), -0.1, 2.35, -1.63, 0.01);
  const C = [0xf6d85c, 0xf29bb2, 0x9fd58a, 0x8fc4ee];
  [[-1.45, 3.0, 0], [-0.85, 3.05, 0], [-1.2, 2.35, 0], [-0.35, 2.75, 1], [0.25, 3.0, 1], [0.2, 2.25, 1], [0.95, 2.9, 2], [1.4, 2.35, 2], [-0.55, 1.7, 3], [0.75, 1.65, 3]].forEach(([x, y, c], i) => note(p, x, y, -1.585, C[c], 0.14 * (seed(i * 3) - 0.5), 0.82));
  person(p, -2.0, -0.85, { turn: 2.35, shirt: 0x2f6b4a, hands: [[-0.14, 1.45, 0.6], [0.3, 2.45, 0.72]], elbows: [[-0.55, 1.35, 0.2], [0.62, 1.95, 0.35]] });
  note(p, -1.5, 2.45, -1.55, C[0], 0.1, 0.7);
  table(p, 0.5, 0.45, 2.6, 1.3, 1.15);
  for (const [x, z, c, r] of [[-0.3, 0.35, 0, 0.3], [0.15, 0.7, 1, -0.2], [0.75, 0.3, 2, 0.5], [1.3, 0.65, 3, 0.1]]) { const q = box(p, 0.3, 0.05, 0.3, matte(C[c]), x, 1.18, z, 0.008); q.rotation.y = r; }
  cyl(p, 0.11, 0.09, 0.26, paint(0x3f5a78), 0.45, 1.28, 0.25, 28); for (let i = 0; i < 4; i++) line(p, [0.45, 1.3, 0.25], [0.35 + i * 0.07, 1.62, 0.22 + 0.03 * i], paint([0xd23b2f, 0x2f6b4a, 0x2f7aa8, 0x26282b][i]), 0.022);
  person(p, 2.35, 0.3, { turn: -1.4, shirt: 0xd9a441, hairStyle: 'bob', hands: [[-0.14, 1.75, 0.7], [0.35, 1.25, 0.55]], elbows: [[-0.55, 1.4, 0.35], [0.55, 1.25, 0.2]] });
  const nt = box(p, 0.28, 0.28, 0.02, matte(C[1]), 1.62, 1.86, 0.18, 0.006); nt.rotation.y = -1.0;
  person(p, -0.35, 1.45, { turn: PI - 0.55, shirt: 0xb4512e, hairStyle: 'pony', hands: [[-0.3, 1.3, 0.7], [0.14, 1.3, 0.75]] });
  return { board: [-0.1, 3.5, -1.6], note: [-1.5, 2.45, -1.5], table: [0.9, 1.2, 0.7] };
}

// ── 드론으로 논 살피기
function paddyTex() {
  return tex(700, 460, c => { c.fillStyle = '#5f8f3a'; c.fillRect(0, 0, 700, 460); for (let j = 0; j < 17; j++) for (let i = 0; i < 40; i++) { const x = 10 + i * 17.4, y = 12 + j * 27, odd = Math.hypot((x - 500) / 1.25, y - 160) < 96; c.fillStyle = odd ? (seed(i * 3 + j) > 0.5 ? '#f2c02c' : '#e09a1c') : (seed(i + j * 41) > 0.5 ? '#79b04a' : '#8abc52'); c.beginPath(); c.arc(x, y, 8.5, 0, 7); c.fill(); } c.strokeStyle = '#8a6a44'; c.lineWidth = 16; c.strokeRect(0, 0, 700, 460); c.beginPath(); c.moveTo(0, 310); c.lineTo(700, 310); c.stroke(); });
}
export function droneField(p) {
  box(p, 9.4, 0.7, 5.0, matte(0xa8784a), 0, -0.55, 0, 0.04); box(p, 9.4, 0.18, 5.0, matte(0x86ad58, { roughness: 1 }), 0, -0.11, 0, 0.03);
  const X = 1.35, odd = (x, z) => Math.hypot((x - (X + 1.0)) / 1.2, z + 0.7) < 0.75;
  box(p, 6.0, 0.02, 4.4, matte(0x6f7a58), X, -0.01, 0, 0.004); const wt = quiet(box(p, 6.0, 0.03, 4.4, new THREE.MeshPhysicalMaterial({ color: 0x8fb4b0, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.7, depthWrite: false }), X, 0.015, 0, 0.004));
  for (let j = 0; j < 11; j++) for (let i = 0; i < 17; i++) { const x = X - 2.78 + i * 0.348, z = -1.98 + j * 0.396; rice(p, x + 0.04 * (seed(i * 9 + j) - 0.5), 0.02, z, 0.66, odd(x, z) ? [0xd9b23c, 0xc89c30][(i + j) % 2] : [0x5f9a3e, 0x74ac48][(i * 3 + j) % 2]); }
  for (const z of [-2.3, 2.3]) box(p, 6.3, 0.14, 0.22, matte(0x8a6a44), X, 0.05, z, 0.05); for (const x of [X - 3.08, X + 3.08]) box(p, 0.22, 0.14, 4.8, matte(0x8a6a44), x, 0.05, 0, 0.05);
  grass(p, [-4.6, -1.95, -2.45, 2.45], { n: 1100, size: 0.11 });
  drone(p, X + 0.55, 2.75, -0.4, 0.95, { turn: -0.2 });
  const gm = grp(p, X + 0.55, 2.55, -0.4); box(gm, 0.1, 0.14, 0.1, paint(0x33383d), 0, 0.02, 0, 0.02); box(gm, 0.26, 0.2, 0.22, paint(0x33383d), 0, -0.14, 0, 0.06); cyl(gm, 0.075, 0.085, 0.09, paint(0x1f2226), 0, -0.27, 0, 28); cyl(gm, 0.055, 0.055, 0.012, glass(0x4a7fa6, 0.95), 0, -0.322, 0, 28); torus(gm, 0.065, 0.012, metal(), 0, -0.32, 0).rotation.x = H;
  person(p, -4.0, -0.45, { turn: H - 0.35, shirt: 0x3f5a78, hat: 'cap', head: [0, 2.2, 0.03], tilt: -0.12, hands: [[-0.24, 1.5, 0.66], [0.24, 1.5, 0.66]], elbows: [[-0.55, 1.4, 0.28], [0.55, 1.4, 0.28]] });
  const ct = grp(p, -3.35, 1.56, -0.69); ct.rotation.y = H - 0.35 + PI; controller(ct, 0, 0, 0, { s: 0.85 });
  const tb = grp(p, -2.6, 0, 1.85); tb.rotation.y = 0.18; for (const k of [-0.55, 0.55]) { line(tb, [k, 0, 0.3], [k * 0.8, 1.0, -0.05], metal(), 0.04); line(tb, [k, 0, -0.45], [k * 0.8, 1.0, -0.05], metal(), 0.04); }
  const s = grp(tb, 0, 1.45, 0); s.rotation.x = -0.28; box(s, 1.9, 1.34, 0.09, paint(0x2b2f35), 0, 0, 0, 0.06); screen(s, 1.72, 1.14, paddyTex(), 0, 0, 0.05);
  return { drone: [X + 0.55, 3.0, -0.4], camera: [X + 0.55, 2.3, -0.4], spot: [X + 1.0, 0.45, -0.7], controller: [-3.35, 1.7, -0.7], tabletSpot: [-2.15, 1.65, 1.9] };
}

// ── 문화유산 복원 작업대
export function restore(p) {
  base(p, 6.4, 3.4, 0xc9a56f); box(p, 6.0, 3.6, 0.14, matte(0xe6e2d6), 0, 1.8, -1.6, 0.02);
  table(p, 0.55, 0.1, 3.4, 1.7, 1.2, 0xb98553); box(p, 2.9, 0.05, 1.35, matte(0x6f7f74, { roughness: 1 }), 0.55, 1.23, 0.1, 0.015);
  const cel = new THREE.MeshPhysicalMaterial({ color: 0x8fb3a0, roughness: 0.12, clearcoat: 1, side: THREE.DoubleSide }), prof = [[0, 0], [0.22, 0], [0.24, 0.05], [0.42, 0.24], [0.47, 0.44], [0.4, 0.6], [0.2, 0.72], [0.14, 0.82], [0.15, 0.94], [0.21, 0.98]];
  const vg = grp(p, 0.55, 1.26, 0.1); const geo = new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(...q)), 72, 0.55, 2 * PI - 1.5); mesh(vg, geo, cel);
  for (const y of [0.16, 0.66]) { const r = y < 0.4 ? 0.34 : 0.33; const t = mesh(vg, new THREE.TorusGeometry(r, 0.012, 8, 72, 2 * PI - 1.5), matte(0x4f7060), 0, y, 0); t.rotation.set(H, 0, 0); t.rotation.z = -0.95 + 0.1; }
  const sh = (x, z, r, a0, al, y0, y1) => { const g = new THREE.SphereGeometry(r, 20, 14, a0, al, y0, y1); const m = mesh(p, g, cel, x, 1.26, z); const bb = new THREE.Box3().setFromBufferAttribute(g.attributes.position); const c = bb.getCenter(new THREE.Vector3()); g.translate(-c.x, -bb.min.y, -c.z); return m; };
  sh(1.35, 0.45, 0.46, 0.2, 0.9, 1.1, 0.7).rotation.set(0.2, 0.4, 0.1); sh(1.65, 0.05, 0.42, 1.8, 0.6, 1.2, 0.6).rotation.set(-0.15, 1.5, 0.2); sh(1.2, -0.25, 0.4, 3.0, 0.55, 0.9, 0.55).rotation.y = 2.4;
  const br = grp(p, -0.15, 1.3, 0.55); br.rotation.set(0, 0, -1.2); cyl(br, 0.025, 0.02, 0.55, paint(0xc8502e), 0, 0.27, 0, 14); lathe(br, [[0, -0.16], [0.05, -0.06], [0.04, 0], [0, 0.01]], matte(0xd9c49a), 0, 0, 0, 20);
  for (let i = 0; i < 3; i++) { cyl(p, 0.09, 0.08, 0.13, glass(0xcfe8f2, 0.6), -0.85 + i * 0.22, 1.32, -0.35, 24); cyl(p, 0.07, 0.07, 0.05, matte([0x8fb3a0, 0xcbb58a, 0xf0ece0][i]), -0.85 + i * 0.22, 1.29, -0.35, 24); }
  const lp = grp(p, 2.0, 1.2, -0.55); cyl(lp, 0.2, 0.24, 0.08, paint(0x3a4046), 0, 0.04, 0, 32); line(lp, [0, 0.05, 0], [0.1, 0.95, 0], metal(), 0.035); line(lp, [0.1, 0.95, 0], [-0.55, 1.35, 0.25], metal(), 0.035); ball(lp, 0.1, 0.95, 0, 0.06, 0.06, 0.06, metal()); const hd = grp(lp, -0.65, 1.34, 0.3); hd.rotation.set(-0.3, 0, -0.45); lathe(hd, [[0, 0.16], [0.09, 0.15], [0.26, -0.08], [0.24, -0.09]], paint(0x2f6b4a, { side: THREE.DoubleSide }), 0, 0, 0, 36); ball(hd, 0, -0.04, 0, 0.09, 0.07, 0.09, glow(0xfff3c0));
  person(p, -1.6, 0.35, { turn: 1.5, shirt: 0x3f5a78, hairStyle: 'bun', glasses: true, apron: 0x8a6a48, head: [0, 2.16, 0.18], chest: [0, 1.6, 0.08], tilt: 0.2, hands: [[-0.2, 1.55, 1.12], [0.3, 1.42, 1.05]], elbows: [[-0.55, 1.35, 0.55], [0.55, 1.3, 0.5]] });
  return { vessel: [0.55, 2.2, 0.3], shard: [1.45, 1.45, 0.4], brush: [0.0, 1.35, 0.6] };
}
