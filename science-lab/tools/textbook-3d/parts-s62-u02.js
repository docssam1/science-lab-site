// 교재 3D 부품: 6-2 2단원 「물질의 연소」. 불꽃(방울 모양 + 번지는 빛), 초, 알코올램프, 덮는 통, 장갑 낀 손, 등불.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal } from './parts.js';
import { ball, seed } from './parts-water.js';
import { N, tr, flat, od, hush, hoop, vessel } from './parts-gas.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;

const cache = {};
function tex(key, w, h, draw) { if (cache[key]) return cache[key]; const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return cache[key] = t; }
// 방울 모양 불꽃: 아래는 둥글고 위는 뾰족하다. k 폭 비율, lift 위로 올리는 정도
function drop(g, w, h, k, lift, fill) { const cx = w / 2, by = h * (0.98 - lift), ty = h * 0.02 + h * (1 - k) * 0.72, a = w * 0.46 * k, H0 = by - ty; g.fillStyle = fill; g.beginPath(); g.moveTo(cx, ty); g.bezierCurveTo(cx + a * 0.12, ty + H0 * 0.24, cx + a, ty + H0 * 0.46, cx + a, by - H0 * 0.24); g.bezierCurveTo(cx + a, by - H0 * 0.06, cx + a * 0.55, by, cx, by); g.bezierCurveTo(cx - a * 0.55, by, cx - a, by - H0 * 0.06, cx - a, by - H0 * 0.24); g.bezierCurveTo(cx - a, ty + H0 * 0.46, cx - a * 0.12, ty + H0 * 0.24, cx, ty); g.fill(); }
const KIND = {
  wax: { glow: '255,170,60', draw: (g, w, h) => { const l = (y0, y1, a, b) => { const q = g.createLinearGradient(0, h * y0, 0, h * y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; }; g.filter = 'blur(3px)'; drop(g, w, h, 1, 0, l(0, 1, '#e4551a', '#f7931e')); drop(g, w, h, 0.74, 0.03, l(0.15, 1, '#ff9d1f', '#ffd23a')); drop(g, w, h, 0.5, 0.07, l(0.3, 1, '#ffd93d', '#fff6b8')); drop(g, w, h, 0.26, 0.11, '#fffdee'); g.filter = 'blur(6px)'; g.fillStyle = 'rgba(70,130,230,.55)'; g.beginPath(); g.ellipse(w / 2, h * 0.945, w * 0.2, h * 0.033, 0, 0, 7); g.fill(); } },
  alc: { glow: '110,165,255', draw: (g, w, h) => { const l = (a, b, c) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, a); q.addColorStop(0.45, b); q.addColorStop(1, c); return q; }; g.filter = 'blur(3px)'; drop(g, w, h, 1, 0, l('rgba(232,120,70,.92)', 'rgba(104,152,232,.88)', 'rgba(60,108,214,.95)')); drop(g, w, h, 0.68, 0.04, l('rgba(244,170,120,.7)', 'rgba(164,201,250,.95)', 'rgba(132,178,244,.95)')); drop(g, w, h, 0.36, 0.09, 'rgba(232,243,255,.95)'); } },
  gas: { glow: '90,150,255', draw: (g, w, h) => { g.filter = 'blur(3px)'; drop(g, w, h, 0.95, 0, '#2f6fd8'); drop(g, w, h, 0.55, 0.05, '#8cc0ff'); drop(g, w, h, 0.25, 0.1, '#e6f3ff'); } },
};
// (x,y,z)는 불꽃 바닥. s 높이
export function fire(p, x, y, z, s = 1, { kind = 'wax', glow = 0.5, wide = 0.5, n = 4, lean = 0 } = {}) {
  const K = KIND[kind], g = grp(p, x, y, z); g.rotation.z = lean;
  if (glow) { const t = tex('glow' + kind, 256, 256, (c, w) => { const r = c.createRadialGradient(128, 128, 6, 128, 128, 126); r.addColorStop(0, `rgba(${K.glow},1)`); r.addColorStop(0.4, `rgba(${K.glow},.42)`); r.addColorStop(1, `rgba(${K.glow},0)`); c.fillStyle = r; c.fillRect(0, 0, w, w); }); hush(od(mesh(g, new THREE.PlaneGeometry(s * 2.3, s * 2.3), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: glow, depthWrite: false, toneMapped: false }), 0, s * 0.45, -0.04), n - 1)); }
  const t = tex('flame' + kind, 256, 512, K.draw); hush(od(mesh(g, new THREE.PlaneGeometry(s * wide, s), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }), 0, s * 0.48, 0.02), n));
  return g;
}
export const wickTop = 0.17;
// 초. plate: 받침 반지름(0이면 없음). 불꽃 바닥 높이를 돌려준다.
export function candle(p, x, y, z, { h = 1.6, r = 0.32, lit = true, plate = 0.75, wick = 0.2, s = 1, color = 0xf7f0dc, glow = 0.5, fh = 0.9 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); let b = 0;
  if (plate) { lathe(g, [[0, 0], [plate - 0.08, 0], [plate, 0.06], [plate + 0.04, 0.17], [plate - 0.05, 0.17], [plate - 0.12, 0.1], [0, 0.09]], metal(0xc9a45c, { roughness: 0.34 })); b = 0.09; }
  const wax = paint(color, { roughness: 0.45, clearcoat: 0.3 });
  lathe(g, [[0, b], [r, b], [r, b + h - 0.04], [r - 0.03, b + h], [r - 0.09, b + h - 0.01], [r * 0.45, b + h - 0.07], [0, b + h - 0.08]], wax);
  for (const [a, len] of [[0.5, 0.42], [-0.9, 0.24], [2.4, 0.3]]) { const u = [sin(a) * r, cos(a) * r]; tube(g, [[u[0] * 0.97, b + h - 0.01, u[1] * 0.97], [u[0] * 1.03, b + h - len * 0.5, u[1] * 1.03], [u[0] * 1.02, b + h - len, u[1] * 1.02]], 0.04, wax, { n: 30 }); ball(g, u[0] * 1.03, b + h - len, u[1] * 1.03, 0.055, 0.075, 0.055, wax); }
  const top = b + h - 0.08; tube(g, [[0, top, 0], [0, top + wick * 0.6, 0], [0.03, top + wick, 0]], 0.028, matte(0x2a2320), { n: 20 });
  if (lit) fire(g, 0.02, top + wick - 0.1, 0.04, fh, { glow });
  return { top: y + (top + wick) * s, g };
}
// 알코올램프. cap: 뚜껑을 옆에 내려놓음
export function lamp(p, x, y, z, { lit = true, cap = false, s = 1, glow = 0.45, fh = 0.95 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  od(lathe(g, [[0, 0.08], [0.82, 0.08], [0.9, 0.2], [0.92, 0.45], [0.82, 0.68], [0, 0.68]], tr(0xcfe6ee, 0.55)), 2); od(cyl(g, 0.84, 0.84, 0.015, tr(0xeef8fb, 0.9), 0, 0.68, 0), 3);
  vessel(g, [[0, 0.02], [0.78, 0.02], [0.94, 0.12], [1.0, 0.34], [0.97, 0.66], [0.78, 0.94], [0.45, 1.08], [0.32, 1.14], [0.32, 1.26]], { o: 0.24, t: 0.024 });
  const br = metal(0xc9a45c, { roughness: 0.3 }); cyl(g, 0.4, 0.42, 0.2, br, 0, 1.32, 0); cyl(g, 0.22, 0.3, 0.16, br, 0, 1.49, 0); cyl(g, 0.15, 0.15, 0.1, br, 0, 1.6, 0);
  tube(g, [[0, 0.1, 0], [0.12, 0.45, 0.05], [0, 0.9, 0], [0, 1.82, 0]], 0.08, matte(0xf3ecd9), { n: 40 });
  if (lit) fire(g, 0, 1.72, 0.1, fh, { kind: 'alc', glow, wide: 0.56 });
  if (cap) { const c = grp(g, 1.55, 0, 0.35); lampCap(c, 0, 0, 0); }
  return { top: y + 1.82 * s, g };
}
export function lampCap(p, x, y, z) { const g = grp(p, x, y, z); vessel(g, [[0.47, 0.02], [0.47, 0.12], [0.45, 0.62], [0.3, 0.8], [0.16, 0.86], [0.14, 0.98], [0.2, 1.06], [0.001, 1.1]], { o: 0.42, rim: false, side: 0.85 }); return g; }
// 뚜껑 있는 것 없이, 엎어 씌우는 투명한 통
export function dome(p, x, z, { r = 1.2, h = 3.2, y = 0 } = {}) {
  const g = grp(p, x, y, z); vessel(g, [[r, 0.03], [r, 0.1], [r, h - 0.34], [r - 0.07, h - 0.14], [r - 0.24, h - 0.02], [r * 0.4, h], [0.001, h]], { o: 0.17, rim: false, side: 0.75, t: 0.024, n: 6 });
  od(hoop(g, 0, 0.05, 0, r, 0.045, tr(0x7fb0c5, 0.95)), 9); od(line(g, [-r * 0.74, 0.45, r * 0.68], [-r * 0.74, h - 0.55, r * 0.68], tr(0xffffff, 0.85), 0.03), 9); return g;
}
// 통 안쪽 벽에 붙인 염화 코발트 종이(오른쪽 앞 벽)
export function cobalt(p, r, y, { red = false, a = 0.72 } = {}) {
  od(mesh(p, new THREE.CylinderGeometry(r - 0.03, r - 0.03, 0.95, 20, 1, true, a - 0.2, 0.4), matte(red ? 0xd4506a : 0x2d5fb8, { side: THREE.DoubleSide }), 0, y, 0), 3).userData.noShadow = true;
  for (const k of [-0.5, 0.5]) od(mesh(p, new THREE.CylinderGeometry(r - 0.02, r - 0.02, 0.13, 20, 1, true, a - 0.25, 0.5), tr(0xf2e3b4, 0.8, { side: THREE.DoubleSide }), 0, y + k * 0.95, 0), 4);
  return [sin(a) * r, y, cos(a) * r];
}
// 장갑 낀 손. tips: 엄지와 검지 끝, from: 손목이 오는 쪽
export function glove(p, a, b, from, { color = 0x3f8f68, r = 0.17 } = {}) {
  const m = paint(color, { roughness: 0.62, clearcoat: 0.15 }), mid = a.map((v, i) => (v + b[i]) / 2), d = from.map((v, i) => v - mid[i]), L = Math.hypot(...d), u = d.map(v => v / L);
  const palm = mid.map((v, i) => v + u[i] * 0.95);
  for (const [t, k] of [[a, 1], [b, -1]]) { const k1 = t.map((v, i) => v + u[i] * 0.42 + (v - mid[i]) * 0.9 + (i === 1 ? 0.06 : 0)); tube(p, [palm, k1, t], r * 0.82, m, { n: 40 }); ball(p, ...t, r * 0.84, r * 0.84, r * 0.84, m); }
  for (const k of [1, 2]) { const q = palm.map((v, i) => v + [0.06 * k, 0, -0.26 * k][i]); tube(p, [q, q.map((v, i) => v - u[i] * 0.3 + [0, -0.18, 0][i]), q.map((v, i) => v - u[i] * 0.36 + [0, -0.48, 0][i])], r * 0.74, m, { n: 30 }); }
  ball(p, ...palm, 0.4, 0.34, 0.42, m); const w = palm.map((v, i) => v + u[i] * 0.55); tube(p, [palm, w], 0.32, m, { n: 20 }); tube(p, [w, w.map((v, i) => v + u[i] * 0.95)], 0.38, matte(0xf4f1ea), { n: 20 });
}
// 쇠그물 등불(데이비 등불)
export function davy(p, x, z) {
  const g = grp(p, x, 0, z), br = metal(0xc59a4a, { roughness: 0.32 }), wire = metal(0x8d8a82, { roughness: 0.4 });
  lathe(g, [[0, 0], [0.95, 0], [1.02, 0.1], [0.92, 0.22], [0.98, 0.9], [0.86, 1.08], [0.62, 1.16], [0, 1.16]], br); hoop(g, 0, 0.24, 0, 0.95, 0.05, br); hoop(g, 0, 0.9, 0, 0.99, 0.05, br); cyl(g, 0.64, 0.7, 0.18, br, 0, 1.24, 0);
  const R = 0.58, y0 = 1.32, y1 = 4.1; N(30, i => { const a = i * 2 * PI / 30; line(g, [R * sin(a), y0, R * cos(a)], [R * sin(a), y1, R * cos(a)], wire, 0.011); }); N(27, i => hoop(g, 0, y0 + (y1 - y0) * i / 26, 0, R, 0.011, wire));
  cyl(g, 0.6, 0.6, 0.05, wire, 0, y1 + 0.02, 0);
  for (const a of [-1.25, 1.25, PI]) line(g, [0.8 * sin(a), 1.2, 0.8 * cos(a)], [0.78 * sin(a), 4.35, 0.78 * cos(a)], br, 0.055);
  cyl(g, 0.9, 0.9, 0.14, br, 0, 4.4, 0); lathe(g, [[0, 4.47], [0.72, 4.47], [0.5, 4.75], [0.18, 4.86], [0, 4.86]], br); torus(g, 0.42, 0.055, br, 0, 5.24, 0);
  cyl(g, 0.12, 0.12, 0.2, br, 0, 1.42, 0); tube(g, [[0, 1.4, 0], [0, 1.72, 0]], 0.04, matte(0x2a2320)); fire(g, 0, 1.66, 0.05, 0.95, { glow: 0.85, n: 4 });
  return { net: [-R, 3.3, 0.1], flame: [0.05, 2.2, 0.1], tank: [0.9, 0.6, 0.3] };
}
// 장작
export function log(p, a, b, r = 0.2, color = 0x7b5232) {
  const u = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), L = u.length(), g = grp(p, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), u.normalize());
  cyl(g, r, r * 1.05, L, matte(color, { roughness: 0.95 }), 0, 0, 0, 14); for (const s of [-1, 1]) { cyl(g, r * 0.86, r * 0.86, 0.02, matte(0xd9b183), 0, s * (L / 2 + 0.01), 0, 24); const t = torus(g, r * 0.45, 0.012, matte(0x9a6f45), 0, s * (L / 2 + 0.025), 0); t.rotation.x = H; }
  N(5, i => { const q = seed(i + a[0] * 7) * 2 * PI; line(g, [r * 1.01 * cos(q), -L * 0.4, r * 1.01 * sin(q)], [r * 1.01 * cos(q), L * (seed(i + 3) - 0.1) * 0.4, r * 1.01 * sin(q)], matte(0x4e321d), 0.018); });
  return g;
}
export const rock = (p, x, y, z, s, color, k = 1) => { const geo = new THREE.IcosahedronGeometry(1, 1), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const q = 1 + 0.22 * (seed(Math.round(a.getX(i) * 31 + a.getY(i) * 57 + a.getZ(i) * 13 + k * 101)) - 0.5) * 2; a.setXYZ(i, a.getX(i) * q, a.getY(i) * q, a.getZ(i) * q); } geo.computeVertexNormals(); const m = mesh(p, geo, matte(color, { flatShading: true, roughness: 0.95 }), x, y, z); m.scale.set(s, s * 0.72, s * 0.85); m.rotation.y = k * 1.7; return m; };
