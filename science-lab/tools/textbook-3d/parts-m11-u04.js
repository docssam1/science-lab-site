// 교재 3D 부품: 중등 1-1 4단원 「물질의 상태 변화」(비닐봉지, 주전자, 프라이팬, 창, 삼발이, 이글루, 말린 식품 등).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal } from './parts.js';
import { seed, W, ball, drop, cloud } from './parts-water.js';
import { N, tr, flat, od, hush, hoop } from './parts-gas.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;

export const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export const card = (p, w, h, x, y, z, map, o = {}) => hush(mesh(p, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, depthWrite: false, ...o }), x, y, z));

// 지퍼 비닐봉지를 눕힌 것. puff: 부푼 두께. 왼쪽 끝이 지퍼
export function zipbag(p, x, y, z, { w = 2.8, d = 2.0, puff = 0.1, zip = 0x2f8a5b, o = 0.3 } = {}) {
  const g = grp(p, x, y, z), m = tr(0xcfe6f0, o, { roughness: 0.05, side: THREE.DoubleSide, clearcoatRoughness: 0.04 });
  const shape = (u, v, s) => { const e = Math.max(0, 1 - Math.abs(u / 0.9) ** 2.4), f = Math.max(0, 1 - Math.abs(v / 0.92) ** 2.4), k = Math.sqrt(e * f); return [u * w / 2 * (1 - 0.1 * puff * f), puff + s * (puff * k) + 0.02 * sin(u * 11 + v * 7) * k * (puff < 0.3 ? 1 : 0.35), v * d / 2 * (1 - 0.1 * puff * e)]; };
  for (const s of [1, -1]) { const geo = new THREE.PlaneGeometry(2, 2, 60, 46), a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setXYZ(i, ...shape(a.getX(i), a.getY(i), s)); geo.computeVertexNormals(); od(hush(mesh(g, geo, m)), s > 0 ? 8 : 6); }
  const edge = tr(0x8fbcd0, 0.8);
  for (const v of [-1, 1]) od(tube(g, N(30, i => shape(-1 + i / 14.5, v, 0)), 0.022, edge, { curve: 'catmullrom' }), 9);
  for (const u of [-1, 1]) od(tube(g, N(24, i => shape(u, -1 + i / 11.5, 0)), 0.022, edge, { curve: 'catmullrom' }), 9);
  for (const u of [-0.975, -0.93]) od(tube(g, N(24, i => { const q = shape(u, -0.99 + i * 1.98 / 23, 1); return [q[0], q[1] + 0.012, q[2]]; }), 0.022, matte(zip), { curve: 'catmullrom' }), 10);
  for (const [u, v, l] of [[-0.45, -0.4, 0.55], [0.4, 0.35, 0.3]]) od(hush(tube(g, N(8, i => { const q = shape(u + i * l / 7, v, 1); return [q[0], q[1] + 0.015, q[2]]; }), 0.022, tr(0xffffff, 0.85))), 10);
  return { g, top: y + puff * 2 };
}
// 드라이아이스 조각(흰 덩어리)
export function dryice(p, x, y, z, s = 0.4, k = 0) {
  const g = new THREE.IcosahedronGeometry(1, 2), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const q = 0.8 + 0.3 * seed(Math.round(v.x * 7) * 3 + Math.round(v.y * 7) * 11 + Math.round(v.z * 7) * 29 + k); a.setXYZ(i, Math.max(-0.75, Math.min(0.75, v.x * q)), Math.max(-0.6, Math.min(0.6, v.y * q)), Math.max(-0.75, Math.min(0.75, v.z * q))); } g.computeVertexNormals();
  const m = mesh(p, g, matte(0xf4f8fb, { flatShading: true, roughness: 0.9, emissive: 0x6d7780, emissiveIntensity: 0.25 }), x, y, z); m.scale.setScalar(s); m.rotation.y = k * 1.7; return m;
}
// 낮게 깔리는 흰 안개
export const fog = (p, x, y, z, rx, rz, n, s, o = 0.3, c = 0xdfe9ee) => N(n, i => { const a = i * 2.4, k = Math.sqrt((i + 0.5) / n); cloud(p, x + rx * k * cos(a), y + 0.12 * seed(i + 2), z + rz * k * sin(a), s * (0.7 + 0.7 * seed(i)), o, c); });
// 네모 플라스틱 쟁반. level: 담긴 물 높이
export function tray(p, x, y, z, { w = 4, d = 2.8, h = 0.7, color = 0xf2efe6, level = 0, water = 0x9fd6ee } = {}) {
  const g = grp(p, x, y, z), m = paint(color, { roughness: 0.3 });
  box(g, w, 0.12, d, m, 0, 0.06, 0, 0.05);
  for (const k of [-1, 1]) { box(g, w, h, 0.14, m, 0, h / 2, k * (d / 2 - 0.07), 0.06); box(g, 0.14, h, d - 0.2, m, k * (w / 2 - 0.07), h / 2, 0, 0.06); }
  if (level) od(hush(box(g, w - 0.28, level - 0.1, d - 0.28, tr(water, 0.4), 0, level / 2 + 0.07, 0, 0.02)), 2);
  return g;
}
// 주전자. 주둥이는 +x
export function kettle(p, x, y, z, { s = 1, color = 0xc9cfd6, turn = 0, tilt = 0, shine = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const b = grp(g); b.rotation.z = -tilt;
  const m = shine ? metal(color, { roughness: 0.24 }) : paint(color, { roughness: 0.22 });
  lathe(b, [[0, 0], [0.92, 0], [1.02, 0.08], [1.08, 0.35], [1.02, 0.85], [0.82, 1.22], [0.52, 1.42], [0.5, 1.46]], m);
  lathe(b, [[0.52, 1.44], [0.46, 1.56], [0.22, 1.64], [0, 1.66]], m); ball(b, 0, 1.76, 0, 0.15, 0.13, 0.15, paint(0x2b313a));
  torus(b, 0.52, 0.03, metal(0x8f9aa6), 0, 1.45, 0).rotation.x = H;
  tube(b, [[0.92, 0.45, 0], [1.3, 0.72, 0], [1.52, 1.18, 0], [1.72, 1.36, 0]], 0.15, m, { n: 40 }); const tip = torus(b, 0.15, 0.03, metal(0x8f9aa6), 1.72, 1.36, 0); tip.rotation.set(0, H, 0); tip.rotateX(-0.9);
  tube(b, [[-0.62, 1.32, 0], [-0.72, 1.95, 0], [-0.3, 2.3, 0], [0.3, 2.3, 0], [0.68, 1.9, 0], [0.62, 1.34, 0]], 0.085, paint(0x2b313a), { n: 90 });
  return { g, b, spout: [1.8, 1.45, 0] };
}
// 가스레인지
export function stove(p, x, y, z, { w = 3.4, d = 2.2 } = {}) {
  const g = grp(p, x, y, z); box(g, w, 0.4, d, metal(0xd5d9de, { roughness: 0.34 }), 0, 0.2, 0, 0.1);
  for (const [a, r] of [[-w / 4, 0.62], [w / 4, 0.62]]) { cyl(g, r + 0.12, r + 0.16, 0.06, paint(0x2b313a), a, 0.43, 0); cyl(g, r * 0.45, r * 0.5, 0.12, metal(0x6d757f), a, 0.5, 0); for (let i = 0; i < 4; i++) { const u = i * H + PI / 4; box(g, r * 0.75, 0.09, 0.09, matte(0x23282e), a + cos(u) * r * 0.72, 0.62, sin(u) * r * 0.72, 0.02).rotation.y = -u; } }
  for (const a of [-w / 4, w / 4]) { const k = cyl(g, 0.16, 0.18, 0.14, paint(0x2b313a), a, 0.2, d / 2 + 0.05); k.rotation.x = H; }
  return { top: y + 0.67, left: x - w / 4, right: x + w / 4 };
}
export const blueFire = (p, x, y, z, r = 0.34) => N(12, i => { const a = i * PI / 6, m = od(hush(mesh(p, new THREE.ConeGeometry(0.055, 0.2, 10), flat(0x4f8cff, { transparent: true, opacity: 0.9 }), x + r * cos(a), y + 0.08, z + r * sin(a))), 9); m.rotation.set(sin(a) * 0.35, 0, -cos(a) * 0.35); });
// 프라이팬. 손잡이는 +x
export function pan(p, x, y, z, { r = 1.05, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; lathe(g, [[0, 0.02], [r - 0.14, 0.02], [r, 0.34], [r + 0.06, 0.35], [r + 0.02, 0.28], [r - 0.12, 0], [0, 0]], paint(0x33383f, { roughness: 0.45, side: THREE.DoubleSide }));
  tube(g, [[r, 0.28, 0], [r + 0.45, 0.34, 0], [r + 1.35, 0.42, 0]], 0.09, metal(0x8f9aa6), { n: 30 }); const h = box(g, 0.85, 0.19, 0.26, paint(0x2b2420), r + 1.0, 0.39, 0, 0.09); h.rotation.z = 0.07; return g;
}
export function butter(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = paint(0xf6d35c, { roughness: 0.4, clearcoat: 0.8 });
  const sh = new THREE.Shape(); for (let i = 0; i <= 90; i++) { const t = i / 90 * PI * 2, r = 0.74 * (1 + 0.2 * Math.sin(3 * t + 0.6) + 0.1 * Math.sin(5 * t + 2)); const q = [r * 1.15 * Math.cos(t), r * 0.82 * Math.sin(t)]; i ? sh.lineTo(...q) : sh.moveTo(...q); }
  const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.01, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.04, bevelSegments: 4 }); eg.rotateX(-PI / 2); od(mesh(g, eg, tr(0xf2c233, 0.92)), 2).position.y = 0.025;
  const b = box(g, 0.68, 0.34, 0.5, m, -0.03, 0.2, -0.02, 0.13); b.rotation.set(0.03, 0.35, -0.05); hush(ball(g, -0.2, 0.39, 0.14, 0.12, 0.012, 0.06, flat(0xfff6cf)));
  return g;
}
export function iceCup(p, x, y, z, { s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = tr(0xd5ebf5, 0.22, { side: THREE.DoubleSide });
  od(lathe(g, [[0, 0.14], [0.5, 0.14], [0.66, 1.55], [0.7, 1.57], [0.72, 1.55], [0.56, 0], [0, 0]], m), 6); od(hoop(g, 0, 1.57, 0, 0.7, 0.03, tr(0x7fb0c5, 0.9)), 8); od(hoop(g, 0, 0.03, 0, 0.55, 0.03, tr(0x7fb0c5, 0.8)), 1);
  for (const k of [-1, 1]) od(line(g, [k * 0.57, 0.04, 0], [k * 0.71, 1.55, 0], tr(0x7fb0c5, 0.75), 0.018), 7);
  [[-0.16, 0.42, 0.05, 0.3], [0.2, 0.68, -0.08, 1.1], [-0.14, 1.0, -0.02, 2.0], [0.18, 1.27, 0.08, 0.7]].forEach(([a, b, c, r]) => { od(box(g, 0.5, 0.5, 0.5, tr(W.ice, 0.78, { roughness: 0.25 }), a, b, c, 0.1), 3).rotation.set(r * 0.3, r, r * 0.2); });
  N(16, i => { const a = -1.1 + 2.2 * seed(i * 3 + 1), yy = 0.25 + 0.9 * seed(i + 7), r = 0.5 + 0.16 * yy / 1.55; drop(g, sin(a) * (r + 0.02), yy, cos(a) * (r + 0.02), 0.028 + 0.02 * seed(i + 2), { flat: 0.45 }).rotation.y = a; });
  return g;
}
// 겨울 바깥 풍경 그림
export const winterMap = () => canvasTex(900, 700, (g, w, h) => {
  const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#9fc3df'); s.addColorStop(0.7, '#f2e3d5'); g.fillStyle = s; g.fillRect(0, 0, w, h);
  g.fillStyle = '#dfe8f0'; g.beginPath(); g.moveTo(0, 520); g.quadraticCurveTo(220, 420, 470, 500); g.quadraticCurveTo(700, 560, w, 450); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  g.fillStyle = '#f7fafc'; g.beginPath(); g.moveTo(0, 590); g.quadraticCurveTo(300, 540, 560, 620); g.quadraticCurveTo(760, 660, w, 590); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  for (const [x, y, k] of [[130, 540, 1.2], [250, 505, 0.8], [720, 525, 1.0], [820, 560, 1.4]]) { g.fillStyle = '#6b4a32'; g.fillRect(x - 7 * k, y, 14 * k, 40 * k); for (let i = 0; i < 3; i++) { g.fillStyle = '#41684f'; g.beginPath(); g.moveTo(x, y - (130 - i * 34) * k); g.lineTo(x - (38 + i * 12) * k, y - (48 - i * 34) * k); g.lineTo(x + (38 + i * 12) * k, y - (48 - i * 34) * k); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, y - (132 - i * 34) * k); g.lineTo(x - 18 * k, y - (96 - i * 34) * k); g.lineTo(x + 18 * k, y - (96 - i * 34) * k); g.fill(); } }
  g.fillStyle = '#a8553c'; g.beginPath(); g.moveTo(400, 500); g.lineTo(475, 445); g.lineTo(550, 500); g.fill(); g.fillStyle = '#e9d3b4'; g.fillRect(415, 500, 120, 70); g.fillStyle = '#6d8fae'; g.fillRect(455, 520, 34, 30); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(400, 500); g.lineTo(475, 438); g.lineTo(550, 500); g.lineTo(475, 456); g.fill();
});
// 성에 그림(가장자리부터 자라는 가지 모양 얼음)
export const frostMap = (k = 1) => canvasTex(900, 700, (g, w, h) => {
  g.clearRect(0, 0, w, h); g.lineCap = 'round';
  const fern = (x, y, a, len, lw, dep, sd) => { if (len < 7 || dep > 3) return; g.strokeStyle = `rgba(255,255,255,${0.95 - dep * 0.12})`; g.lineWidth = lw; const bend = (seed(sd) - 0.5) * 0.5; let px = x, py = y, aa = a; for (let i = 1; i <= 7; i++) { aa += bend / 7; const nx = px + cos(aa) * len / 7, ny = py + sin(aa) * len / 7; g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke(); px = nx; py = ny; if (i < 7) for (const s of [-1, 1]) fern(px, py, aa + s * 0.95, len * 0.34 * (1 - i / 9), lw * 0.55, dep + 1, sd * 1.3 + i * s + 5); } };
  const edge = g.createRadialGradient(w / 2, h * 0.4, h * 0.25, w / 2, h / 2, w * 0.66); edge.addColorStop(0, 'rgba(235,246,252,0)'); edge.addColorStop(1, 'rgba(240,249,255,.9)'); g.fillStyle = edge; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { const side = i % 5, t = seed(i + 4); const [x, y, a] = side < 2 ? [t * w, h - 4, -H] : side === 2 ? [4, t * h, 0] : side === 3 ? [w - 4, t * h, PI] : [t * w, 4, H]; fern(x, y, a + (seed(i + 11) - 0.5) * 1.3, (90 + 150 * seed(i + 2)) * k * (side < 2 ? 1.2 : 0.8), 5, 0, i * 7 + 1); }
  for (let i = 0; i < 2600; i++) { const x = seed(i) * w, y = h - seed(i + 9) ** 2.2 * h; g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x, y, 0.6 + 2 * seed(i + 3), 0, 7); g.fill(); }
});
// 나무 창. 바깥 겨울 풍경 + 유리 + (성에) + 아래쪽 물방울. 가운데가 (x, y)
export function winterWindow(p, x, y, z, { w = 4, h = 3, frost = 0.8, drops = 40, mid = true } = {}) {
  const g = grp(p, x, y, z), f = paint(0xb9824b, { roughness: 0.5 });
  card(g, w, h, 0, 0, 0, winterMap(), { depthWrite: true });
  if (frost) od(card(g, w, h, 0, 0, 0.03, frostMap(frost)), 3);
  for (const k of [-1, 1]) { box(g, 0.2, h + 0.4, 0.26, f, k * (w / 2 + 0.1), 0, 0.06, 0.04); box(g, w, 0.2, 0.26, f, 0, k * (h / 2 + 0.1), 0.06, 0.04); }
  if (mid) box(g, 0.14, h, 0.18, f, 0, 0, 0.08, 0.03);
  box(g, w + 0.8, 0.16, 0.55, f, 0, -h / 2 - 0.28, 0.2, 0.05);
  N(drops, i => { const a = (seed(i + 21) - 0.5) * (w - 0.3), b = -h / 2 + 0.12 + seed(i + 33) ** 1.6 * h * 0.62; if (mid && Math.abs(a) < 0.14) return; const s = 0.028 + 0.035 * seed(i + 5); drop(g, a, b, 0.07, s, { flat: 0.45 }); if (i % 7 === 0) hush(od(line(g, [a, b + 0.05, 0.06], [a, b + 0.45, 0.06], tr(0xffffff, 0.55), s * 0.45), 4)); });
  return g;
}
// 쇠 삼발이와 쇠그물. 그물 높이 h
export function tripod(p, x, z, { h = 2.2, r = 1.15 } = {}) {
  const g = grp(p, x, 0, z), m = metal(0x59616b, { roughness: 0.45 });
  hoop(g, 0, h - 0.06, 0, r, 0.07, m);
  for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + PI / 2 + PI / 3; line(g, [r * cos(a), h - 0.06, r * sin(a)], [r * 1.28 * cos(a), 0.06, r * 1.28 * sin(a)], m, 0.07); ball(g, r * 1.28 * cos(a), 0.06, r * 1.28 * sin(a), 0.11, 0.06, 0.11, m); }
  const wire = metal(0x8d959f), R = r + 0.12; for (let i = -7; i <= 7; i++) { const t = i * R / 7.6, l = Math.sqrt(Math.max(0, R * R - t * t)) * 0.96; line(g, [t, h + 0.02, -l], [t, h + 0.02, l], wire, 0.012); line(g, [-l, h + 0.02, t], [l, h + 0.02, t], wire, 0.012); }
  return { top: h + 0.04 };
}
// 끓임쪽
export const chips = (p, x, y, z, n = 6, r = 0.4) => N(n, i => { const m = mesh(p, new THREE.DodecahedronGeometry(0.075, 0), matte(0xefe9dc, { flatShading: true }), x + r * cos(i * 2.4) * Math.sqrt((i + 1) / n), y, z + r * sin(i * 2.4) * Math.sqrt((i + 1) / n)); m.rotation.set(i, i * 2, 0); });
// 향수병
export function perfume(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), gold = metal(0xd7b25a, { roughness: 0.22 });
  od(lathe(g, [[0, 0.22], [0.82, 0.22], [0.86, 0.3], [0.86, 1.25], [0, 1.25]], tr(0xe9a23f, 0.72)), 2);
  od(lathe(g, [[0, 0], [0.95, 0], [1.08, 0.12], [1.08, 1.6], [0.86, 1.95], [0.3, 2.02], [0.3, 2.15]], tr(0xf6e1d4, 0.28, { side: THREE.DoubleSide })), 6);
  for (const k of [-1, 1]) od(line(g, [k * 1.08, 0.12, 0], [k * 1.08, 1.6, 0], tr(0xc79a86, 0.8), 0.022), 7); od(hoop(g, 0, 0.1, 0, 1.05, 0.03, tr(0xc79a86, 0.8)), 1); od(hoop(g, 0, 1.6, 0, 1.08, 0.02, tr(0xffffff, 0.8)), 7);
  cyl(g, 0.34, 0.34, 0.3, gold, 0, 2.2, 0); cyl(g, 0.09, 0.09, 0.3, gold, 0, 2.48, 0); box(g, 0.42, 0.3, 0.34, gold, 0, 2.76, 0, 0.08); const n = cyl(g, 0.05, 0.05, 0.08, paint(0x2b313a), 0.24, 2.78, 0); n.rotation.z = H;
  return { spray: [x + 0.3, 2.78, z] };
}
// 점점이 흩어지는 안개 방울
export const spray = (p, from, dir, n = 90, len = 2.2, spread = 0.6, color = 0x9fd0ea, s = 0.022) => N(n, i => { const t = 0.08 + 0.92 * seed(i + 2), a = seed(i + 7) * 2 * PI, r = spread * t * Math.sqrt(seed(i + 13)); hush(ball(p, from[0] + dir[0] * t * len + r * cos(a) * Math.abs(dir[1]), from[1] + dir[1] * t * len + r * cos(a) * Math.abs(dir[0]), from[2] + dir[2] * t * len + r * sin(a), s, s, s, tr(color, 0.85))); });
// 눈덩이(울퉁불퉁한 공)
export function snowball(p, x, y, z, r) { const g = new THREE.SphereGeometry(r, 64, 48), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.025 * sin(v.x * 9 / r) * sin(v.y * 11 / r + 1) * sin(v.z * 8 / r) + 0.012 * sin((v.x + v.y) * 23 / r) * sin(v.z * 19 / r); a.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return mesh(p, g, matte(0xfbfdff, { roughness: 0.95, emissive: 0x6c7b90, emissiveIntensity: 0.14 }), x, y, z); }
// 눈 벽돌 이글루. 입구는 +z
export function igloo(p, x, z, { R = 2.4 } = {}) {
  const g = grp(p, x, 0, z), rows = 8, c = () => matte(0xf2f7fc, { roughness: 0.9, emissive: 0x5d6f88, emissiveIntensity: 0.12 });
  hush(mesh(g, new THREE.SphereGeometry(R - 0.14, 48, 24, 0, 2 * PI, 0, H), matte(0xb9cbe0)));
  for (let j = 0; j < rows; j++) { const e = (j + 0.5) * H / (rows + 0.4), rr = R * cos(e), yy = R * sin(e), n = Math.max(5, Math.round(2 * PI * rr / 0.78)); N(n, i => { const a = (i + (j % 2) * 0.5) * 2 * PI / n; if (j < 4 && Math.abs(Math.atan2(sin(a - H), cos(a - H))) < 0.36) return; const b = box(g, 2 * PI * rr / n - 0.045, R * H / (rows + 0.4) - 0.045, 0.3, c(), rr * cos(a), yy, rr * sin(a), 0.07); b.rotation.order = 'YXZ'; b.rotation.y = H - a; b.rotation.x = -e; }); }
  ball(g, 0, R * 0.985, 0, 0.55, 0.14, 0.55, c());
  for (const zz of [R * 0.86, R * 1.1, R * 1.34]) N(7, i => { const u = i * PI / 6, b = box(g, 0.42, 0.34, 0.24, c(), 0.95 * cos(u), 0.95 * sin(u) + 0.04, zz, 0.07); b.rotation.z = u - H; });
  const door = mesh(g, new THREE.CircleGeometry(0.8, 40, 0, PI), flat(0x4a5670), 0, 0.02, R * 1.33); hush(door);
  return g;
}
// 옷걸이에 걸린 윗옷(옷장 안)
export function coat(p, x, y, z, color, { long = 1.9, w = 1.0 } = {}) {
  const g = grp(p, x, y, z), m = matte(color, { roughness: 0.85 });
  tube(g, [[0, 0.02, 0], [0, 0.2, 0], [0.1, 0.34, 0], [0.18, 0.24, 0]], 0.025, metal(0x9aa5af), { n: 30 });
  for (const k of [-1, 1]) line(g, [0, 0, 0], [k * w * 0.52, -0.26, 0], matte(0xb9824b), 0.04);
  const sh = new THREE.Shape(); sh.moveTo(-0.12, -0.08); sh.lineTo(-w / 2, -0.28); sh.lineTo(-w / 2 - 0.16, -long * 0.62); sh.lineTo(-w / 2 + 0.08, -long * 0.64); sh.lineTo(-w / 2 + 0.14, -0.7); sh.lineTo(-w / 2 + 0.06, -long); sh.lineTo(w / 2 - 0.06, -long); sh.lineTo(w / 2 - 0.14, -0.7); sh.lineTo(w / 2 - 0.08, -long * 0.64); sh.lineTo(w / 2 + 0.16, -long * 0.62); sh.lineTo(w / 2, -0.28); sh.lineTo(0.12, -0.08); sh.lineTo(0, -0.26); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3 }); geo.translate(0, 0, -0.06); mesh(g, geo, m);
  line(g, [0, -0.3, 0.14], [0, -long + 0.08, 0.14], matte(0xf4f1ea), 0.012); N(4, i => ball(g, 0.07, -0.55 - i * 0.3, 0.14, 0.035, 0.035, 0.02, matte(0xf4f1ea)));
  return g;
}
// 주름진 감자. dry 0~1: 마를수록 어둡고 쪼글쪼글
export function spud(p, x, y, z, s, k, dry = 0, color = 0xb9874f) {
  const g = new THREE.SphereGeometry(1, 40, 28), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const q = 1 + 0.08 * sin(v.x * 3 + k) * sin(v.y * 4 + v.z * 3) + dry * (0.09 * sin(v.x * 11 + k + 3 * v.z) * sin(v.y * 9 + v.z * 7) + 0.05 * sin(v.z * 17 + v.x * 13)); a.setXYZ(i, v.x * q * 1.25, v.y * q * (0.9 - 0.2 * dry), v.z * q); } g.computeVertexNormals();
  const m = mesh(p, g, matte(color, { roughness: 0.85 }), x, y, z); m.scale.setScalar(s); m.rotation.y = k * 2.3;
  if (dry < 0.5) N(4, i => { const u = i * 1.9 + k; const e = ball(p, x + s * 1.1 * cos(u) * 0.8, y + s * 0.6, z + s * sin(u) * 0.6, s * 0.08, s * 0.05, s * 0.08, matte(0x7a5330)); e.userData.noShadow = true; });
  return m;
}
// 두꺼운 장갑(눕힘)
export function glove(p, x, y, z, { turn = 0, color = 0xd99a3c, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s); const m = matte(color, { roughness: 0.85 });
  ball(g, 0, 0.16, 0, 0.5, 0.17, 0.55, m);
  [-0.33, -0.11, 0.11, 0.33].forEach((dx, i) => { const l = [0.55, 0.72, 0.68, 0.48][i]; tube(g, [[dx, 0.16, -0.3], [dx * 1.12, 0.15, -0.4 - l]], 0.115, m); ball(g, dx * 1.12, 0.15, -0.4 - l, 0.115, 0.115, 0.115, m); });
  tube(g, [[0.3, 0.14, 0.1], [0.68, 0.13, -0.2], [0.78, 0.13, -0.42]], 0.13, m); ball(g, 0.78, 0.13, -0.42, 0.13, 0.13, 0.13, m);
  const c = cyl(g, 0.4, 0.44, 0.55, matte(0x7d8794, { roughness: 0.9 }), 0, 0.16, 0.68); c.rotation.x = H; c.scale.z = 0.42;
  return g;
}
// 긴 집게. 끝은 +x
export function tongs(p, x, y, z, { turn = 0, len = 2.6, open = 0.16 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; const m = metal(0xaab3bd);
  for (const k of [-1, 1]) { tube(g, [[0, 0, 0.03 * k], [len * 0.45, 0, (0.14 + open) * k], [len * 0.82, 0, (0.08 + open) * k], [len, 0, open * 0.55 * k]], 0.05, m, { n: 60 }); ball(g, len, 0, open * 0.55 * k, 0.11, 0.06, 0.08, m); }
  ball(g, 0, 0, 0, 0.11, 0.08, 0.11, m); return g;
}
// 보안경
export function goggles(p, x, y, z, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; const rim = paint(0x2f8a5b);
  for (const k of [-1, 1]) { const t = torus(g, 0.42, 0.075, rim, k * 0.47, 0.42, 0); t.scale.y = 0.82; const l = od(hush(mesh(g, new THREE.CircleGeometry(0.42, 40), tr(0xbfe0ee, 0.42, { side: THREE.DoubleSide }), k * 0.47, 0.42, 0)), 5); l.scale.y = 0.82; }
  tube(g, [[-0.1, 0.55, 0], [0, 0.62, 0.05], [0.1, 0.55, 0]], 0.05, rim);
  tube(g, [[-0.86, 0.48, 0], [-1.05, 0.3, -0.5], [-0.6, 0.1, -1.0], [0.6, 0.1, -1.0], [1.05, 0.3, -0.5], [0.86, 0.48, 0]], 0.05, matte(0x39424e), { n: 90 });
  return g;
}
// 색 천막을 씌운 가게 좌판
export function stall(p, x, z, { w = 3.2, d = 1.6, color = 0xc9443a, cloth = 0xf1e3c2, roof = 3.9 } = {}) {
  const g = grp(p, x, 0, z), wood = matte(0xb9824b, { roughness: 0.6 });
  box(g, w, 0.18, d, wood, 0, 1.3, 0, 0.04); box(g, w - 0.1, 0.9, 0.08, matte(cloth), 0, 0.78, d / 2 - 0.1, 0.02); for (const sx of [-1, 1]) { box(g, 0.14, 1.3, 0.14, wood, sx * (w / 2 - 0.15), 0.65, d / 2 - 0.2, 0.02); cyl(g, 0.07, 0.07, roof, wood, sx * (w / 2 - 0.08), roof / 2, -d / 2 + 0.05); }
  const weave = canvasTex(128, 256, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 5) { c.fillStyle = `rgba(90,60,30,${0.1 + 0.08 * seed(y)})`; c.fillRect(0, y, w, 1.6); } for (let x = 0; x < w; x += 5) { c.fillStyle = 'rgba(90,60,30,.09)'; c.fillRect(x, 0, 1.4, h); } c.fillStyle = 'rgba(90,60,30,.35)'; for (let y = 4; y < h; y += 12) { c.fillRect(5, y, 2, 6); c.fillRect(w - 7, y, 2, 6); } });
  const n = 8; for (let i = 0; i < n; i++) { const m = paint(i % 2 ? 0xfaf6ea : color, { roughness: 0.7, clearcoat: 0.05, map: weave }), a = -w / 2 - 0.1 + (w + 0.2) * (i + 0.5) / n; const r = box(g, (w + 0.2) / n, 0.07, d + 0.3, m, a, roof, -0.1, 0.01); r.rotation.x = 0.24; const f = mesh(g, new THREE.CircleGeometry((w + 0.2) / n / 2, 20, PI, PI), matte(i % 2 ? 0xfaf6ea : color, { side: THREE.DoubleSide }), a, roof - 0.24, d / 2 + 0.1); f.userData.noShadow = true; }
  return { g, top: 1.4 };
}
