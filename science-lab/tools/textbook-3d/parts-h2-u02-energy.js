// 고1 통합과학2 2단원 에너지 자원: 태양광 집, 풍력 터빈, 조력 방조제, 갯벌, 섬마을, 바닷가 마을, 숲 자리 태양광, 댐과 물고기,
// 세 지역, 가전제품, 효율 기술, 햇빛이 바꾸는 에너지, 석탄이 생기는 과정.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, tube, line, lathe, paint, matte, metal } from './parts.js';
import { N, cl, ss, mix, noise, fbm, land, tree, grass, pebble, boulder, house, child, reeds } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { blob, ell, join, chain, pipe } from './parts-s51-u04.js';
import { art, canvas } from './parts-m22-u04.js';
import { cloudAt, rainSheet } from './parts-m31-u02.js';
import { turbine, home, height } from './parts-h2-u02-open.js';
import { duct, pylon, smoke, damSection } from './parts-h2-u02-plant.js';
import { lepido, calamite } from './parts-h2-u01-life.js';
import * as L from './parts-h2-u02-life.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, abs, max, min, sqrt, hypot, floor, pow, exp, atan2 } = Math;
const C = c => new THREE.Color(c), V = a => new THREE.Vector3(...a);
const stick = (p, a, b, r, mat, n = 20) => { const m = cyl(p, r, r, V(a).distanceTo(V(b)), mat, 0, 0, 0, n); m.position.copy(V(a).add(V(b)).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(b).sub(V(a)).normalize()); return m; };
const water = (o = 0.8, c = 0x3f9fd2) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, transparent: true, opacity: o, clearcoat: 1, depthWrite: false });
const wet = (m) => { m.userData.noShadow = true; m.material.userData.plain = true; return m; };
const prism = (p, pts, z0, z1, mat) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); return mesh(p, g, mat, 0, 0, z0); };
// 터빈·집을 원하는 높이에 세운다
export const windmill = (p, x, y, z, h, len, spin = 0.3, yaw = -0.25) => { const g = grp(p, 0, y - height(x, z) + 0.1, 0), at = turbine(g, x, z, h, len, spin, yaw); g.traverse(o => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0xf4f5f3) { o.material = o.material.clone(); o.material.color.setHex(0xd3d9de); } }); return at; };
export const cottage = (p, x, y, z, s, o = {}) => home(grp(p, 0, y - height(x, z) + 0.05, 0), x, z, s, o);

let PV = null;
const pvTex = () => PV ||= canvas(512, 320, (g) => { g.fillStyle = '#dfe3e7'; g.fillRect(0, 0, 512, 320); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = 5 + i * 127, y = 5 + j * 105, gr = g.createLinearGradient(x, y, x + 122, y + 100); gr.addColorStop(0, '#2a58a8'); gr.addColorStop(0.5, '#173064'); gr.addColorStop(1, '#2f5fae'); g.fillStyle = gr; g.fillRect(x, y, 121, 100); g.strokeStyle = 'rgba(200,218,245,.6)'; g.lineWidth = 1.5; for (let k = 1; k < 6; k++) { g.beginPath(); g.moveTo(x + k * 20, y); g.lineTo(x + k * 20, y + 100); g.stroke(); } for (let k = 1; k < 3; k++) { g.beginPath(); g.moveTo(x, y + k * 33); g.lineTo(x + 121, y + k * 33); g.stroke(); } } });
let PVT = null;
// 기울인 태양 전지판 한 장(받침 포함)
export function pv(p, x, y, z, { w = 2.0, d = 1.25, tilt = 0.55, turn = 0, leg = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; const t = grp(g, 0, 0.42 + d * sin(tilt) / 2, 0); t.rotation.x = tilt;
  PVT ||= (() => { const c = pvTex(), tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx; })();
  box(t, w + 0.06, 0.06, d + 0.06, metal(0xb8bec4, { roughness: 0.4 }), 0, 0, 0, 0.012);
  const s = mesh(t, new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: PVT, roughness: 0.16, metalness: 0.3 }), 0, 0.034, 0); s.rotation.x = -H;
  if (leg) for (const sx of [-1, 1]) { stick(g, [sx * w * 0.36, 0, d * 0.25], [sx * w * 0.36, 0.42 + d * sin(tilt) * 0.22, d * 0.25 * cos(tilt)], 0.035, metal(0x8a949e), 8); stick(g, [sx * w * 0.36, 0, -d * 0.3], [sx * w * 0.36, 0.42 + d * sin(tilt) * 0.8, -d * 0.3 * cos(tilt)], 0.035, metal(0x8a949e), 8); }
}
const slab = (p, w, d, top, o = {}) => land(p, { w, d, n: o.n || 200, h: o.h || (() => 0), base: o.base ?? -0.8, layers: o.layers, color: top, water: o.water, wcolor: o.wcolor });
const meadow = (x, z) => C(0x86ad52).lerp(C(0x678f3e), cl(0.5 + 2.2 * fbm(x * 1.1, z * 1.1))).lerp(C(0xa89464), ss(0.55, 0.8, noise(x * 1.3 + 3, z * 1.3)) * 0.5);

// ── 태양광 지붕 집: 전지판 → 인버터 → 전선
export function solarHouse(p) {
  slab(p, 9.6, 6.4, meadow);
  cottage(p, -0.9, 0, -0.4, 1.9, { turn: -0.12, wide: 2.8 });
  box(p, 0.55, 0.75, 0.25, paint(0xf2f2ee), 2.85, 1.0, 0.6, 0.05); box(p, 0.34, 0.18, 0.05, paint(0x233a55), 2.85, 1.15, 0.74, 0.01); stick(p, [2.85, 0, 0.55], [2.85, 0.65, 0.55], 0.06, metal());
  tube(p, [[1.3, 3.0, 0.8], [2.2, 2.7, 1.1], [2.75, 1.45, 0.75]], 0.035, matte(0x2a2f36), { n: 40 }); tube(p, [[2.85, 0.65, 0.6], [2.9, 0.1, 0.9], [3.8, 0.08, 1.2], [4.6, 0.1, 1.0]], 0.035, matte(0x2a2f36), { n: 40 });
  tree(p, -3.9, 0, -1.6, 1.3, 0); tree(p, 3.9, 0, -2.0, 1.1, 1);
  grass(p, [-4.6, 4.6, 1.6, 3.0], { n: 700, size: 0.14, h: () => 0 });
  return { panel: [-0.6, 3.6, 0.9], roof: [-1.8, 3.9, 0], inverter: [2.85, 1.35, 0.8], wire: [3.8, 0.1, 1.2], house: [-0.9, 1.2, 1.5] };
}
// ── 풍력 발전기: 날개, 속을 연 발전기 칸(증속기·발전기), 기둥
export function windCut(p) {
  slab(p, 9, 5.6, meadow, { h: (x, z) => 0.55 * exp(-(x * x) / 9 - z * z / 6) });
  const H0 = 5.6, y0 = 0.5, white = paint(0xf4f5f3, { roughness: 0.35 });
  lathe(p, [[0.42, 0], [0.36, H0 * 0.3], [0.28, H0 * 0.65], [0.2, H0], [0, H0]], white, -0.3, y0, 0, 48); cyl(p, 0.7, 0.75, 0.24, matte(0xb9b4aa), -0.3, y0, 0, 40);
  box(p, 0.22, 0.5, 0.04, matte(0x6d747a), -0.3, y0 + 0.4, 0.43, 0.02);
  const ny = y0 + H0 + 0.5;
  // 발전기 칸: 뒤판과 바닥, 위 테두리만 남기고 속을 보인다
  box(p, 2.5, 0.12, 1.0, white, 0.25, ny - 0.52, 0, 0.05); box(p, 2.5, 1.0, 0.1, white, 0.25, ny, -0.45, 0.04); box(p, 2.5, 0.1, 0.45, white, 0.25, ny + 0.52, -0.28, 0.04); box(p, 0.1, 1.0, 1.0, white, 1.52, ny, 0, 0.04); box(p, 0.12, 0.34, 1.0, white, -0.98, ny - 0.34, 0, 0.04);
  stick(p, [-1.55, ny, 0], [-0.45, ny, 0], 0.11, metal(0xb9c2cc));
  const gear = (x, r, c) => { const g = grp(p, x, ny, 0); g.rotation.y = H; const s = new THREE.Shape(), n = 22; for (let i = 0; i <= n * 4; i++) { const an = i / (n * 4) * T2, rr = r * (i % 4 < 2 ? 1 : 0.86); i ? s.lineTo(rr * cos(an), rr * sin(an)) : s.moveTo(rr, 0); } const geo = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: false }); geo.translate(0, 0, -0.08); mesh(g, geo, metal(c, { roughness: 0.3 }), 0, 0, 0); };
  gear(-0.35, 0.4, 0xd9a441); gear(-0.12, 0.22, 0xb9c2cc); stick(p, [-0.1, ny, 0], [0.45, ny, 0], 0.08, metal(0xb9c2cc));
  const gn = cyl(p, 0.38, 0.38, 0.75, paint(0x3f6fb0), 0.82, ny, 0, 40); gn.rotation.z = H; for (let i = 0; i < 9; i++) torus(p, 0.39, 0.028, metal(0xc9773f), 0.54 + i * 0.07, ny, 0).rotation.y = H;
  const hub = grp(p, -1.6, ny, 0); ball(hub, 0, 0, 0, 0.34, 0.3, 0.3, white);
  const blade = new THREE.Shape(); blade.moveTo(-0.1, 0.2); blade.bezierCurveTo(-0.42, 0.9, -0.2, 2.3, -0.05, 3.3); blade.quadraticCurveTo(0.06, 3.38, 0.09, 3.25); blade.bezierCurveTo(0.12, 2.2, 0.16, 0.9, 0.1, 0.2); blade.closePath();
  const bg = new THREE.ExtrudeGeometry(blade, { depth: 0.04, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 40 });
  for (let i = 0; i < 3; i++) { const b = grp(hub); b.rotation.y = -H * 0.72; const r = grp(b); r.rotation.z = i * T2 / 3 + 0.35; mesh(r, bg, white, 0, 0, -0.02); }
  duct(p, [[1.0, ny - 0.4, 0.1], [0.0, ny - 0.55, 0.1], [0.0, y0 + 0.9, 0.42], [0.9, 0.62, 0.7], [2.6, 0.45, 1.0]], 0.045, matte(0x2a2f36), { bend: 0.1, flange: false });
  box(p, 0.8, 0.7, 0.6, paint(0x7d8a98), 3.0, 0.65, 1.0, 0.08);
  for (const [x, z, s] of [[-3.6, -1.4, 0.8], [3.6, -1.6, 0.65], [-3.3, 1.5, 0.5]]) tree(p, x, 0.05, z, s, 1);
  grass(p, [-4.3, 4.3, -2.6, 2.6], { n: 900, h: (x, z) => 0.55 * exp(-(x * x) / 9 - z * z / 6), size: 0.11 });
  return { blade: [-1.9, ny + 2.4, 0.6], hub: [-1.6, ny, 0.4], shaft: [-0.9, ny, 0.2], gearbox: [-0.25, ny + 0.45, 0.2], generator: [0.82, ny + 0.45, 0.3], nacelle: [1.5, ny + 0.6, 0], tower: [-0.3, y0 + 3.0, 0.3], cable: [0, y0 + 2.0, 0.45], transformer: [3.0, 1.05, 1.0] };
}

// ── 조력 발전 방조제 단면: 왼쪽 바다(높음) · 가운데 방조제(수차·수문) · 오른쪽 안쪽 호수와 갯벌
export function tidal(p) {
  const D = 4, zf = D / 2, zb = -D / 2, sea = 3.3, lake = 1.7;
  prism(p, [[-7, -0.7], [7, -0.7], [7, 0], [-7, 0]], zb, zf, matte(0x8a6a4a));
  for (let i = 0; i < 60; i++) pebble(p, -6.8 + 13.6 * seed(i * 1.3), -0.6 + 0.45 * seed(i * 2.1), zf, 0.04 + 0.06 * seed(i), 0x9a8a76);
  // 갯벌(안쪽 호수 끝)
  prism(p, [[2.6, 0], [7, 0], [7, 2.0], [5.8, 1.85], [4.4, 1.2]], zb, zf - 0.02, matte(0x8a7a62));
  for (let i = 0; i < 26; i++) { const x = 5.2 + 1.7 * seed(i * 3.7), z = zb + 0.3 + (D - 0.6) * seed(i * 5.1); ball(p, x, 1.82 + 0.18 * ss(5.2, 6.6, x), z, 0.05, 0.035, 0.05, matte(0x5f5342), 8); }
  grass(p, [6.3, 6.95, zb + 0.2, zf - 0.2], { n: 90, h: () => 1.98, size: 0.2, cols: [0x8a9a48, 0xa8584a, 0x748a3c] });
  // 방조제: 아래에 물길(수차), 위에 수문
  const conc = matte(0xc4bfb4, { roughness: 0.95 });
  prism(p, [[-1.9, 0], [1.9, 0], [1.65, 0.45], [-1.65, 0.45]], zb, zf - 0.02, conc);
  prism(p, [[-1.4, 1.75], [1.4, 1.75], [0.8, 4.0], [-0.8, 4.0]], zb, zf - 0.02, conc);
  prism(p, [[-1.65, 0.45], [1.65, 0.45], [1.4, 1.75], [-1.4, 1.75]], zb, zb + 0.5, matte(0xa29d94));
  for (const s of [-1, 1]) { prism(p, [[-1.9, 0], [-1.66, 0], [-0.9, 3.0], [-1.14, 3.0]].map(([x, y]) => [s * -x, y]), zb, zf - 0.04, matte(0x8d877c)); }
  box(p, 1.75, 0.16, D, matte(0x55585e), 0, 4.06, -0.01, 0.02); for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) line(p, [s * 0.8, 4.1, zb + 0.15 + i * 0.46], [s * 0.8, 4.45, zb + 0.15 + i * 0.46], metal(), 0.022); line(p, [s * 0.8, 4.45, zb + 0.15], [s * 0.8, 4.45, zf - 0.17], metal(), 0.022); }
  // 수문
  box(p, 0.12, 1.4, 1.2, paint(0x3f8f86), 0, 3.0, zf + 0.0, 0.02); for (const x of [-0.14, 0.14]) box(p, 0.08, 2.0, 0.1, metal(0x6f7b86), x, 3.2, zf + 0.04, 0.01); for (let i = 0; i < 4; i++) box(p, 0.16, 0.06, 1.18, metal(0x9aa4b0), 0, 2.45 + i * 0.36, zf, 0.008); stick(p, [0, 3.7, zf], [0, 4.6, zf], 0.05, metal()); torus(p, 0.22, 0.04, paint(0xc8453a), 0, 4.65, zf).rotation.x = H;
  // 수차와 발전기(물길 속)
  const zt = zf - 0.55, y = 1.08;
  const bulb = cyl(p, 0.34, 0.34, 0.95, paint(0x4a7fbf, { roughness: 0.3 }), 0.25, y, zt, 36); bulb.rotation.z = H; ball(p, 0.72, y, zt, 0.3, 0.34, 0.34, paint(0x4a7fbf)); stick(p, [0.3, y + 0.3, zt], [0.3, 1.75, zt], 0.13, paint(0x3a679c));
  const hub = grp(p, -0.38, y, zt); ball(hub, -0.08, 0, 0, 0.24, 0.17, 0.17, metal(0x6f7b86)); for (let i = 0; i < 4; i++) { const b = grp(hub); b.rotation.x = i * H + 0.4; const m = mesh(b, new THREE.SphereGeometry(1, 24, 16), metal(0xd9a441, { roughness: 0.3 }), 0, 0.36, 0); m.scale.set(0.06, 0.3, 0.19); m.rotation.y = 0.55; }
  torus(p, 0.7, 0.07, metal(0x6f7b86), -0.38, y, zt).rotation.y = H;
  // 물: 바다와 호수, 물길
  const s0 = wet(prism(p, [[-7, 0], [-1.9, 0], [-1.65, 0.45], [-1.4, 1.75], [-1.0, sea], [-7, sea]], zb + 0.02, zf - 0.06, water(0.72, 0x2f8fc8)));
  const l0 = wet(prism(p, [[1.9, 0.0], [2.6, 0.0], [4.4, 1.2], [5.0, lake - 0.2], [5.3, lake], [1.0, lake], [1.4, 1.75], [1.65, 0.45]], zb + 0.02, zf - 0.06, water(0.7, 0x62bce0)));
  wet(box(p, 3.0, 1.26, 1.4, water(0.3, 0x58b4e0), 0, 1.1, zf - 0.74, 0.01));
  for (const [x0, x1, yy] of [[-7, -1.0, sea], [1.05, 5.3, lake]]) wet(box(p, x1 - x0, 0.03, D - 0.1, water(0.55, 0xa8e0f6), (x0 + x1) / 2, yy, -0.02, 0.008));
  // 발전 전선과 송전탑, 배, 새
  tube(p, [[0.3, 1.75, zt], [0.3, 3.0, zt - 0.6], [0.3, 4.2, -0.8]], 0.035, matte(0x2a2f36), { n: 30 });
  const t = pylon(p, 6.0, -1.2, 4.4); const tb = grp(p, 0.3, 4.15, -0.8); box(tb, 0.8, 0.55, 0.8, matte(0xf1ead9), 0, 0.28, 0, 0.05); box(tb, 0.92, 0.1, 0.92, paint(0x2f6b4a), 0, 0.6, 0, 0.03);
  for (let k = 0; k < 3; k++) tube(p, [[0.6, 4.6, -0.8], [3.0, 4.5 - k * 0.2, -0.9 - k * 0.15], t[[1, 3, 0][k]]], 0.022, matte(0x2a2f36), { n: 50 });
  return { sea: [-5.0, sea, zf], lake: [3.4, lake, zf], diff: [-3.0, (sea + lake) / 2, zf], barrage: [-0.8, 3.6, zf], gate: [0.1, 3.0, zf], turbine: [-0.38, y, zf], generator: [0.45, y, zf], house: [0.3, 4.7, -0.8], flat: [6.3, 2.0, 0.6], tower: [6.0, 4.4, -1.2], road: [0, 4.2, zf] };
}

// ── 갈매기꼴 새(작은 도요)와 고깃배, 물고기
export function peep(p, x, y, z, s = 1, turn = 0, peck = false) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const hd = peck ? [0.34, 0.2] : [0.3, 0.55], f = join(0.07, ell([0, 0.34, 0], [0.26, 0.17, 0.15]), chain([[0.14, 0.38, 0, 0.11], [hd[0], hd[1], 0, 0.085]], 0.05), ell([hd[0] + 0.02, hd[1], 0], [0.095, 0.085, 0.08]), chain([[-0.18, 0.36, 0, 0.1], [-0.42, 0.38, 0, 0.025]], 0.04));
  blob(g, f, [-0.5, 0.1, -0.2], [0.5, 0.7, 0.2], 0.016, matte(0xffffff, { vertexColors: true, roughness: 0.85 }), (a, b, c) => { const up = ss(0.3, 0.42, b + 0.03 * fbm(a * 20, c * 20)); return C(0xf2eee6).lerp(C(0x8c7458).multiplyScalar(0.8 + 0.5 * noise(a * 26, c * 26 + b * 9)), up); });
  pipe(g, [[hd[0] + 0.09, hd[1], 0], [hd[0] + 0.2, hd[1] - (peck ? 0.12 : 0.03), 0], [hd[0] + 0.3, hd[1] - (peck ? 0.22 : 0.07), 0]], t => 0.018 * (1 - 0.7 * t), matte(0x2a241e), { n: 8, m: 6 });
  for (const k of [-1, 1]) { line(g, [0.0, 0.22, k * 0.06], [0.02, 0.0, k * 0.07], matte(0x3a2e24), 0.012); ball(g, hd[0] + 0.05, hd[1] + 0.02, k * 0.072, 0.013, 0.013, 0.01, matte(0x14100c), 8); }
}
export function fishingBoat(p, x, y, z, s = 1, turn = 0, hex = 0x2f6fb0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const hull = new THREE.SphereGeometry(1, 48, 24, 0, T2, H, H), a = hull.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { let X = a.getX(i), Y = a.getY(i), Z = a.getZ(i); const nose = X > 0 ? 1 - 0.75 * pow(X, 3) : 1; a.setXYZ(i, X * 1.25, Y * 0.42 + 0.42 + 0.14 * max(0, X) ** 2, Z * 0.48 * nose); const c = Y > -0.22 ? C(0xf4f1e8) : Y > -0.5 ? C(hex) : C(0x9a3a2a); col.push(c.r, c.g, c.b); }
  hull.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); hull.computeVertexNormals(); mesh(g, hull, paint(0xffffff, { vertexColors: true, roughness: 0.4, side: THREE.DoubleSide }));
  const deck = mesh(g, new THREE.CircleGeometry(1, 48), matte(0xc99a62, { side: THREE.DoubleSide }), 0, 0.41, 0); deck.rotation.x = -H; deck.scale.set(1.2, 0.44, 1);
  box(g, 0.62, 0.45, 0.5, paint(0xf7f5ee), -0.45, 0.65, 0, 0.06); box(g, 0.72, 0.08, 0.6, paint(hex), -0.45, 0.91, 0, 0.02); box(g, 0.04, 0.18, 0.36, paint(0x233a55, { roughness: 0.15 }), -0.13, 0.7, 0, 0.01);
  stick(g, [0.25, 0.4, 0], [0.25, 1.45, 0], 0.025, matte(0x8a6238)); line(g, [0.25, 1.4, 0], [1.1, 0.55, 0], matte(0x3a3a3a), 0.008);
}
export function fish(p, x, y, z, s = 1, turn = 0, hex = 0x8fa8b8) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const f = join(0.05, ell([0, 0, 0], [0.42, 0.16, 0.09]), ell([0.2, 0.0, 0], [0.24, 0.14, 0.08]), chain([[-0.3, 0, 0, 0.08], [-0.48, 0, 0, 0.03]], 0.04));
  blob(g, f, [-0.6, -0.24, -0.14], [0.55, 0.24, 0.14], 0.014, paint(0xffffff, { vertexColors: true, roughness: 0.3, metalness: 0.25 }), (a, b) => C(0xeef2f2).lerp(C(hex).multiplyScalar(0.7 + 0.5 * noise(a * 30, b * 30)), ss(-0.05, 0.07, b)));
  const tail = new THREE.Shape(); tail.moveTo(-0.44, 0); tail.quadraticCurveTo(-0.55, 0.1, -0.68, 0.17); tail.quadraticCurveTo(-0.6, 0, -0.68, -0.17); tail.quadraticCurveTo(-0.55, -0.1, -0.44, 0); mesh(g, new THREE.ShapeGeometry(tail, 10), matte(hex, { side: THREE.DoubleSide }), 0, 0, 0);
  const fin = new THREE.Shape(); fin.moveTo(-0.12, 0.13); fin.quadraticCurveTo(0.0, 0.28, 0.14, 0.14); mesh(g, new THREE.ShapeGeometry(fin, 8), matte(hex, { side: THREE.DoubleSide }), 0, 0, 0);
  for (const k of [-1, 1]) ball(g, 0.3, 0.03, k * 0.075, 0.026, 0.026, 0.014, matte(0x101418), 8);
}
const mudColor = (x, z) => { const c = C(0x9a8a72).lerp(C(0x77685a), cl(0.5 + 2.4 * fbm(x * 1.2, z * 1.4))); c.lerp(C(0x6e7a70), ss(0.5, 0.75, noise(x * 0.9 + 2, z * 2.6)) * 0.5); c.multiplyScalar(0.92 + 0.16 * noise(x * 9, z * 14)); return c; };

// ── 방조제를 세우려는 갯벌: 새 떼와 고깃배, 말뚝으로 표시한 자리
export function tideFlat(p) {
  const channel = (x, z) => exp(-pow((x - 1.2 * sin(z * 0.9) - 1.2) / (0.34 + 0.08 * z), 2));
  const h = (x, z) => 0.06 * fbm(x * 1.4, z * 1.4) - 0.34 * channel(x, z) - 0.9 * ss(-1.6, -2.8, z) + 1.2 * ss(-4.6, -6.6, x);
  land(p, { w: 14, d: 9, n: 340, h, base: -1.4, color: (x, z) => x < -4.8 + 0.3 * fbm(x * 2, z) ? meadow(x, z) : mudColor(x, z), water: () => -0.14 });
  const r = i => seed(i * 3.31);
  for (let i = 0; i < 420; i++) { const x = -4.6 + 11.4 * r(i), z = -1.4 + 5.8 * r(i + 500); if (channel(x, z) > 0.2) continue; const m = ball(p, x, h(x, z) + 0.005, z, 0.02 + 0.03 * r(i + 9), 0.012, 0.02 + 0.02 * r(i + 11), matte([0x55483a, 0xb8a890, 0x6a5a48][i % 3]), 6); m.userData.noShadow = true; }
  for (const [cx, cz, n] of [[-2.6, 1.8, 11], [3.2, 2.6, 9], [4.6, 0.4, 8]]) for (let i = 0; i < n; i++) { const x = cx + 2.0 * (r(i + cx * 7) - 0.5), z = cz + 1.4 * (r(i + cz * 13) - 0.5); if (channel(x, z) > 0.3) continue; peep(p, x, h(x, z), z, 0.78 + 0.15 * r(i), r(i + 4) * 6.3, i % 3 === 0); }
  for (let i = 0; i < 11; i++) { const g = grp(p, -2.8 + 5.4 * i / 10 + 0.3 * (r(i + 60) - 0.5), 1.9 + 0.55 * sin(i * 0.7) + 0.5 * r(i + 70), -2.8 + 0.8 * r(i + 80)); g.scale.setScalar(0.75 + 0.45 * r(i + 3)); const lift = 0.04 + 0.22 * r(i + 5); for (const k of [-1, 1]) { const w = new THREE.Shape(); w.moveTo(0, 0.04); w.quadraticCurveTo(k * 0.18, lift + 0.12, k * 0.46, lift); w.quadraticCurveTo(k * 0.2, lift + 0.01, 0, -0.04); mesh(g, new THREE.ShapeGeometry(w, 12), matte(0x6a5c4c, { side: THREE.DoubleSide }), 0, 0, 0); } ball(g, 0, 0, 0.01, 0.1, 0.05, 0.04, matte(0x5a4c3e), 10); ball(g, 0.1, 0.02, 0.02, 0.035, 0.032, 0.03, matte(0x5a4c3e), 8); }
  fishingBoat(p, -1.4, -0.2, -3.5, 1.0, 0.2); fishingBoat(p, 3.6, -0.2, -3.9, 0.85, -0.4, 0xc4483a); fishingBoat(p, 2.6, h(2.6, -0.6) - 0.08, -0.6, 0.75, 0.9, 0x3f8f6a);
  for (let i = 0; i < 17; i++) { const x = -4.4 + i * 0.66, z = -1.55 + 0.06 * sin(i); stick(p, [x, h(x, z) - 0.1, z], [x, h(x, z) + 0.6, z], 0.035, matte(0x8a6238), 8); const f = new THREE.Shape(); f.moveTo(0, 0); f.lineTo(0.26, -0.07); f.lineTo(0, -0.16); mesh(p, new THREE.ShapeGeometry(f), matte(0xd9432f, { side: THREE.DoubleSide }), x + 0.02, h(x, z) + 0.6, z); }
  cottage(p, -5.9, h(-5.9, -0.4), -0.4, 0.55, { turn: 0.5 }); cottage(p, -5.7, h(-5.7, 1.6), 1.6, 0.48, { turn: 0.7, roof: '#4a6a8a' }); tree(p, -6.4, h(-6.4, 2.9), 2.9, 0.75, 1); tree(p, -6.5, h(-6.5, -1.8), -1.8, 0.8, 1);
  reeds(p, -4.7, 0, 3.6, { n: 40, h: 0.7, spread: 0.8, w: 0.025 });
  return { flat: [1.0, 0.05, 2.0], birds: [-2.6, 0.5, 1.8], flying: [-0.3, 2.6, -2.0], boat: [-1.4, 0.8, -3.5], site: [0.6, 0.65, -1.55], sea: [4.6, -0.1, -3.6], channel: [1.2, -0.1, 0.6], village: [-5.8, 1.6, 0] };
}

// ── 산 위의 댐 호수와 비, 아래 강에서 막힌 물고기
export function damFish(p) {
  const at = damSection(p);
  cloudAt(p, 'cu', -4.0, 5.55, -0.6, 4.4, { sd: 6, o: { lit: [0.84, 0.86, 0.9], shade: [0.6, 0.65, 0.74], dark: [0.4, 0.45, 0.55] } }); rainSheet(p, -4.0, 5.45, -0.5, 3.6, 1.9, { n: 200, col: '70,100,150', a: 0.75, veil: 0.12 });
  for (const [x, y, s, t] of [[5.6, 0.34, 0.8, PI], [6.4, 0.55, 0.62, PI + 0.15], [4.95, 0.5, 0.55, PI - 0.1], [6.2, 0.18, 0.5, PI + 0.05]]) fish(p, x, y, 1.85, s, t);
  for (const [x, y, s] of [[-4.4, 3.5, 0.6], [-3.3, 3.2, 0.5]]) fish(p, x, y, 1.85, s, 0.1, 0x9a8a5a);
  return { ...at, cloud: [-4.0, 6.7, -0.4], rain: [-4.0, 5.4, 0], fish: [5.6, 0.45, 2.0], fishUp: [-4.0, 3.45, 2.0], blocked: [3.9, 0.45, 1.9] };
}

// ── 세 지역: ㉮ 햇볕 드는 넓은 들, ㉯ 바람 센 산과 해안, ㉰ 조차 큰 갯벌
export function region(p, kind) {
  if (kind === 'plain') {
    const h = () => 0;
    land(p, { w: 10, d: 7, n: 240, h, base: -0.9, color: (x, z) => { const i = floor((x + 5) / 2.0), j = floor((z + 3.5) / 1.4); const c = C([0xc9b25a, 0x8db457, 0xa8c060, 0xd8c070, 0x7aa04a][floor(seed(i * 7 + j * 13) * 5)]); const edge = min(abs(((x + 5) / 2.0) % 1 - 0.5), 0.5) > 0.47 || abs(((z + 3.5) / 1.4) % 1 - 0.5) > 0.455; if (edge) c.set(0xb8a47c); c.multiplyScalar(0.9 + 0.2 * noise(x * 11, z * 11) + 0.07 * sin(z * 24)); return c; } });
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) pv(p, -2.4 + i * 1.6, 0, -1.9 + j * 1.45, { w: 1.4, d: 0.85, tilt: 0.55 });
    cottage(p, -3.9, 0, -2.4, 0.55, { turn: 0.3 }); tree(p, -4.5, 0, -1.0, 0.7, 0); tree(p, 4.4, 0, -2.6, 0.8, 0); tree(p, 4.5, 0, 1.6, 0.6, 0);
    grass(p, [-4.9, 4.9, 2.6, 3.4], { n: 300, size: 0.12, h });
    return { sun: [4.0, 3.6, -2], field: [-3.8, 0.1, 2.0], panel: [0, 1.0, 0.6] };
  }
  if (kind === 'wind') {
    const h = (x, z) => -0.1 + 2.1 * exp(-pow((x + 1.2) / 2.6, 2) - pow((z + 1.0) / 2.4, 2)) + 1.3 * exp(-pow((x - 2.0) / 1.8, 2) - pow((z + 2.0) / 1.6, 2)) + 0.18 * fbm(x * 1.1, z * 1.1) - 0.8 * ss(1.6, 2.8, z + 0.35 * x - 0.4 + 0.5 * fbm(x, z));
    land(p, { w: 10, d: 7, n: 320, h, base: -1.3, color: (x, z, y, sl) => y < 0.02 ? 0xd9c28c : sl > 1.0 || (sl > 0.7 && fbm(x * 3, z * 3) > 0.05) ? C(0x8a8076).multiplyScalar(0.85 + 0.3 * noise(x * 9, z * 9)) : meadow(x, z), water: () => -0.34 });
    for (const [x, z, H1, len, sp] of [[-2.6, -0.9, 2.3, 1.2, 0.3], [-0.7, -1.1, 2.6, 1.35, 1.1], [1.2, -1.9, 2.3, 1.2, 0.7], [2.9, -2.1, 2.0, 1.05, 1.6]]) windmill(p, x, h(x, z), z, H1, len, sp, -0.2);
    for (let i = 0; i < 34; i++) { const x = -4.7 + 9.4 * seed(i * 1.9), z = -3.2 + 4.6 * seed(i * 3.7), y = h(x, z); if (y < 0.15 || y > 1.3) continue; tree(p, x, y - 0.03, z, 0.34 + 0.22 * seed(i), 1); }
    for (let i = 0; i < 26; i++) { const x = -4.6 + 9.2 * seed(i * 5.3), z = 2.4 - 0.35 * x + 0.4 * (seed(i) - 0.5) - 0.2; if (z > 3.3 || z < -3.3) continue; boulder(p, x, max(-0.35, h(x, z)), z, 0.12 + 0.2 * seed(i * 7), [0x8a8076, 0x74695e][i % 2]); }
    return { turbine: [-0.7, h(-0.7, -1.1) + 2.6, -1.1], hill: [-1.6, h(-1.6, 0.1), 0.1], sea: [3.0, -0.34, 2.6], wind: [-4.2, 3.6, 0] };
  }
  const h = (x, z) => 0.05 * fbm(x * 1.5, z * 1.5) - 0.28 * exp(-pow((x - 0.9 * sin(z * 1.1) + 1.6) / 0.35, 2)) - 0.9 * ss(1.9, 2.9, x) + 1.1 * ss(-3.2, -4.4, x);
  land(p, { w: 10, d: 7, n: 320, h, base: -1.3, color: (x, z) => x < -3.3 + 0.3 * fbm(x * 2, z) ? meadow(x, z) : mudColor(x, z), water: () => -0.12 });
  // 방조제
  for (let i = 0; i < 100; i++) { const z = -3.3 + 6.6 * seed(i * 1.7), x = 1.9 + 0.7 * (seed(i * 2.9) - 0.5); const y = -0.3 + 0.75 * (1 - abs(x - 1.9) / 0.4) * seed(i * 4.1); boulder(p, x, y, z, 0.16 + 0.1 * seed(i), [0x8d877c, 0x9a9488, 0x7d776c][i % 3]); }
  box(p, 0.55, 0.62, 7, matte(0xbab6ad), 1.9, 0.2, 0, 0.05); box(p, 0.62, 0.08, 7, matte(0x55585e), 1.9, 0.55, 0, 0.02);
  box(p, 0.75, 0.55, 1.1, matte(0xf1ead9), 1.9, 0.86, 0.3, 0.05); box(p, 0.88, 0.1, 1.25, paint(0x2f6b4a), 1.9, 1.18, 0.3, 0.03); for (const z of [-0.1, 0.7]) box(p, 0.06, 0.5, 0.45, paint(0x3f8f86), 2.2, 0.15, z, 0.01);
  for (let i = 0; i < 300; i++) { const x = -3.0 + 4.6 * seed(i * 3.3), z = -3.3 + 6.6 * seed(i * 4.7); const m = ball(p, x, h(x, z) + 0.004, z, 0.018 + 0.025 * seed(i), 0.01, 0.018, matte([0x55483a, 0xb8a890][i % 2]), 6); m.userData.noShadow = true; }
  fishingBoat(p, 3.6, -0.18, 1.6, 0.6, 1.3); fishingBoat(p, -0.6, h(-0.6, 1.8) - 0.04, 1.8, 0.55, 0.5, 0xc4483a);
  for (let i = 0; i < 8; i++) { const x = -2.6 + 3.6 * seed(i * 8.1), z = 0.2 + 2.8 * seed(i * 9.3); peep(p, x, h(x, z), z, 0.5, i * 2.1, i % 3 === 0); }
  cottage(p, -4.3, h(-4.3, -1.6), -1.6, 0.45, { turn: 0.6 }); cottage(p, -4.4, h(-4.4, 0.4), 0.4, 0.4, { turn: 0.5, roof: '#4a6a8a' }); tree(p, -4.6, h(-4.6, 2.2), 2.2, 0.6, 1); tree(p, -4.5, h(-4.5, -3.0), -3.0, 0.65, 1);
  return { flat: [-0.8, 0.05, 1.0], barrage: [1.9, 1.3, 0.3], sea: [3.8, -0.12, -1.0], village: [-4.3, 1.5, -1.0] };
}

// ── 바닷가 마을 지도: 지붕 마을, 언덕, 갯벌, 바다 양식장
export function seaVillage(p) {
  const hill = (x, z) => 2.3 * exp(-pow((x + 4.6) / 2.3, 2) - pow((z + 2.4) / 2.1, 2));
  const sea = (x, z) => ss(1.6, 2.8, x + 0.5 * fbm(x, z * 0.8) - 0.25 * z);
  const h = (x, z) => 0.06 * fbm(x * 1.3, z * 1.3) + hill(x, z) - 0.95 * sea(x, z) - 0.12 * ss(0.4, 1.4, z) * ss(-1.6, -0.6, x);
  const flat = (x, z) => ss(0.7, 1.3, z + 0.9 * fbm(x * 1.1, z)) * ss(-2.7, -1.5, x + 1.4 * fbm(z * 1.2, x * 0.5));
  land(p, { w: 14.4, d: 9.4, n: 360, h, base: -1.4, color: (x, z) => sea(x, z) > 0.15 ? 0xbda878 : flat(x, z) > 0.5 ? mudColor(x, z) : meadow(x, z), water: (x, z) => sea(x, z) > 0.05 ? -0.14 : -9 });
  const road = [[-6.9, 2.2], [-4.4, 1.0], [-2.4, 0.3], [-0.4, -0.5], [1.2, -1.8], [1.0, -4.5]];
  tube(p, new Array(61).fill(0).map((_, i) => { const t = i / 60 * (road.length - 1), k = min(road.length - 2, floor(t)), u = t - k, x = mix(road[k][0], road[k + 1][0], u), z = mix(road[k][1], road[k + 1][1], u); return [x, h(x, z) - 0.09, z]; }), 0.17, matte(0xd8cdb4), { n: 200 });
  for (const [x, z, s, tn, rf] of [[-2.3, -1.2, 0.62, 0.25, '#b4553a'], [-0.6, -2.3, 0.58, -0.3, '#4a6a8a'], [-2.6, -3.2, 0.55, 0.15, '#b4553a'], [-4.4, -0.2, 0.55, 0.4, '#5a7a4a'], [-0.3, -3.9, 0.5, 0.0, '#b4553a']]) cottage(p, x, h(x, z), z, s, { turn: tn, roof: rf });
  windmill(p, -5.2, h(-5.2, -2.6), -2.6, 2.4, 1.25, 0.4, 0.3); windmill(p, -3.8, h(-3.8, -3.4), -3.4, 2.0, 1.05, 1.3, 0.3);
  for (let i = 0; i < 46; i++) { const x = -7 + 4.2 * seed(i * 1.3), z = -4.4 + 3.4 * seed(i * 2.7); if (hill(x, z) > 1.7 || hill(x, z) < 0.15) continue; tree(p, x, h(x, z) - 0.04, z, 0.38 + 0.2 * seed(i), i % 2); }
  for (const [x, z] of [[-6.2, 3.6], [-5.0, 3.2], [-3.6, 4.0], [0.9, -4.0]]) tree(p, x, h(x, z), z, 0.6, 0);
  // 갯벌의 새와 배
  for (let i = 0; i < 12; i++) { const x = -1.4 + 2.6 * seed(i * 4.4), z = 1.8 + 2.3 * seed(i * 6.6); peep(p, x, h(x, z), z, 0.55, i * 1.7, i % 3 === 0); }
  // 양식장: 뜸통과 그물 틀
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = 4.0 + i * 0.95, z = 0.4 + j * 0.95; for (const [a, b] of [[0, 0], [0.8, 0], [0, 0.8], [0.8, 0.8]]) ball(p, x + a, -0.1, z + b, 0.09, 0.09, 0.09, paint(0xf29a2e), 12); for (const [a, b, c, d] of [[0, 0, 0.8, 0], [0, 0.8, 0.8, 0.8], [0, 0, 0, 0.8], [0.8, 0, 0.8, 0.8]]) stick(p, [x + a, -0.09, z + b], [x + c, -0.09, z + d], 0.028, matte(0x6a5a48), 6); for (let k = 0; k < 4; k++) { const m = ball(p, x + 0.2 + 0.4 * seed(i * 9 + j + k), -0.13, z + 0.2 + 0.4 * seed(j * 7 + i + k), 0.13, 0.012, 0.045, matte(0x3a5a6a), 8); m.rotation.y = k * 1.3; } }
  fishingBoat(p, 4.9, -0.18, -1.7, 0.75, 0.5); fishingBoat(p, 3.4, -0.18, 3.6, 0.62, -0.3, 0xc4483a);
  pylon(p, 0.9, -2.9, 2.3);
  return { roof: [-2.3, 1.3, -1.0], village: [-1.6, 1.6, -2.2], hill: [-4.6, h(-4.6, -1.6), -1.6], turbine: [-5.2, h(-5.2, -2.6) + 2.4, -2.6], flat: [-0.4, 0.05, 2.8], sea: [5.6, -0.14, -3.0], farm: [5.4, 0.1, 1.4], boat: [4.9, 0.5, -1.7], sun: [3.0, 4.2, -3] };
}

// ── 섬마을: 태양광 지붕, 풍력, 축전지, 보조 발전기
export function islandVillage(p) {
  const r = (x, z) => hypot(x / 6.2, z / 3.9) + 0.14 * fbm(x * 0.8, z * 0.8);
  const hill = (x, z) => 1.8 * exp(-pow((x + 3.2) / 1.6, 2) - pow((z + 0.9) / 1.3, 2));
  const h = (x, z) => -0.7 + 0.95 * ss(1.04, 0.86, r(x, z)) + hill(x, z) * ss(1.0, 0.7, r(x, z)) + 0.05 * fbm(x * 2, z * 2) * ss(1.0, 0.8, r(x, z));
  land(p, { w: 14.4, d: 9.4, n: 360, h, base: -1.5, color: (x, z, y) => y < -0.1 ? 0x9a8a68 : r(x, z) > 0.86 ? C(0xe2cd98).multiplyScalar(0.9 + 0.2 * noise(x * 14, z * 14)) : meadow(x, z), water: () => -0.3 });
  for (const [x, z, s, tn, rf] of [[-1.0, -0.4, 0.62, 0.1, '#b4553a'], [1.2, -1.5, 0.56, -0.2, '#4a6a8a'], [0.2, 1.3, 0.55, 0.25, '#b4553a']]) cottage(p, x, h(x, z), z, s, { turn: tn, roof: rf, panels: true });
  windmill(p, -3.4, h(-3.4, -0.9), -0.9, 2.5, 1.3, 0.6, 0.15);
  // 축전지 창고
  const bx = 3.2, bz = -0.2, by = h(bx, bz); box(p, 1.5, 0.9, 0.85, paint(0xe8ebee, { roughness: 0.4 }), bx, by + 0.47, bz, 0.06); for (let i = 0; i < 4; i++) { box(p, 0.3, 0.7, 0.03, paint(0xc9d0d6), bx - 0.54 + i * 0.36, by + 0.45, bz + 0.44, 0.01); box(p, 0.14, 0.05, 0.02, new THREE.MeshBasicMaterial({ color: 0x3fd47a, toneMapped: false }), bx - 0.54 + i * 0.36, by + 0.7, bz + 0.465, 0.003); }
  // 보조 발전기
  const gx = 2.6, gz = 1.45, gy = h(gx, gz); box(p, 1.25, 0.1, 0.75, matte(0x6e7884), gx, gy + 0.06, gz, 0.02); box(p, 0.7, 0.55, 0.6, paint(0xe0a52c), gx - 0.2, gy + 0.38, gz, 0.1); const al = cyl(p, 0.24, 0.24, 0.42, paint(0x3a679c), gx + 0.36, gy + 0.38, gz, 24); al.rotation.z = H; cyl(p, 0.05, 0.05, 0.5, metal(), gx - 0.38, gy + 0.85, gz, 10); for (let i = 0; i < 4; i++) box(p, 0.04, 0.3, 0.02, matte(0x33383d), gx - 0.42 + i * 0.13, gy + 0.38, gz + 0.31, 0.004);
  const w = (pts) => tube(p, pts.map(([x, z]) => [x, h(x, z) + 0.05, z]), 0.028, matte(0x2a2f36), { n: 90 });
  w([[-3.3, -0.6], [-1.8, 0.45], [0.2, 0.35], [1.8, 0.35], [2.9, 0.35]]); w([[2.7, 1.1], [2.8, 0.5], [3.0, 0.35]]);
  for (let i = 0; i < 40; i++) { const x = -5.4 + 10.6 * seed(i * 1.9), z = -3.2 + 6 * seed(i * 3.1), y = h(x, z); if (y < 0.15 || r(x, z) > 0.8 || (abs(x) < 4 && z > -0.9) || (abs(x - 0.3) < 2 && z > -2.3)) continue; tree(p, x, y - 0.04, z, 0.36 + 0.24 * seed(i), i % 2); }
  for (let i = 0; i < 40; i++) { const an = i / 40 * T2 + 0.2 * seed(i), x = 5.9 * cos(an), z = 3.65 * sin(an); if (seed(i * 3) < 0.55) boulder(p, x, h(x, z) - 0.02, z, 0.1 + 0.22 * seed(i * 7), [0x8a8076, 0x74695e][i % 2]); }
  box(p, 0.55, 0.1, 1.6, matte(0x9a6a40), 1.0, -0.12, 3.9, 0.02); for (const z of [3.4, 4.0, 4.55]) for (const s of [-1, 1]) stick(p, [1.0 + s * 0.26, -0.7, z], [1.0 + s * 0.26, -0.05, z], 0.04, matte(0x7a5232), 8);
  fishingBoat(p, 2.3, -0.34, 4.05, 0.62, 1.5);
  return { roof: [-1.0, h(-1, -0.4) + 1.4, -0.2], turbine: [-3.4, h(-3.4, -0.9) + 2.5, -0.9], battery: [bx, by + 1.0, bz + 0.4], generator: [gx, gy + 0.75, gz + 0.3], wire: [0.2, h(0.2, 0.35) + 0.05, 0.35], sea: [-5.6, -0.3, 3.4], dock: [1.0, 0, 4.4] };
}
// ── 섬 생태계: 풀밭의 토끼와 여우
export function islandEco(p) {
  const r = (x, z) => hypot(x / 4.8, z / 3.2) + 0.14 * fbm(x * 0.8, z * 0.8);
  const hill = (x, z) => 1.1 * exp(-pow((x + 2.0) / 1.5, 2) - pow((z + 1.0) / 1.2, 2));
  const h = (x, z) => -0.7 + 0.95 * ss(1.04, 0.86, r(x, z)) + hill(x, z) * ss(1.0, 0.7, r(x, z)) + 0.05 * fbm(x * 2, z * 2) * ss(1.0, 0.8, r(x, z));
  land(p, { w: 11.6, d: 8, n: 340, h, base: -1.5, color: (x, z, y) => y < -0.1 ? 0x9a8a68 : r(x, z) > 0.87 ? C(0xe2cd98).multiplyScalar(0.9 + 0.2 * noise(x * 14, z * 14)) : meadow(x, z), water: () => -0.3 });
  for (const [x, z, s, k] of [[-2.4, -1.3, 0.85, 1], [-1.2, -1.6, 0.6, 0], [-3.0, -0.4, 0.55, 0], [2.6, -1.4, 0.75, 0], [3.3, -0.5, 0.5, 1]]) tree(p, x, h(x, z) - 0.04, z, s, k);
  const fx = grp(p, 1.8, h(1.8, -0.2), -0.2); fx.scale.setScalar(0.62); fx.rotation.y = PI + 0.25; L.redFox(fx);
  for (const [x, z, s, t] of [[-1.5, 0.7, 0.62, 0.2], [-0.2, 1.6, 0.56, -0.5], [-2.8, 1.0, 0.5, 0.5], [0.4, -0.7, 0.52, PI - 0.4]]) L.rabbit(p, x, h(x, z), z, s, t);
  grass(p, [-4.2, 4.2, -2.8, 2.8], { n: 2200, size: 0.14, h, skip: (x, z) => r(x, z) > 0.83 });
  for (const [x, z, s] of [[-3.4, 0.2, 0.7], [1.4, 1.8, 0.75], [3.2, 0.9, 0.6], [-0.9, -0.4, 0.55], [2.2, 1.2, 0.5]]) L.grassClump(p, x, h(x, z), z, s, floor(x * 5 + 30), true);
  for (let i = 0; i < 30; i++) { const an = i / 30 * T2 + 0.2 * seed(i), x = 4.55 * cos(an), z = 3.0 * sin(an); if (seed(i * 3) < 0.55) boulder(p, x, h(x, z) - 0.02, z, 0.08 + 0.18 * seed(i * 7), [0x8a8076, 0x74695e][i % 2]); }
  return { plant: [-3.4, h(-3.4, 0.2) + 0.6, 0.2], rabbit: [-1.5, h(-1.5, 0.7) + 0.9, 0.7], fox: [1.8, h(1.8, -0.2) + 1.6, -0.2], sea: [-4.6, -0.3, 3.0], tree: [-2.4, h(-2.4, -1.3) + 1.0, -1.3] };
}
// ── 숲을 베어 낸 자리의 태양광 발전소
export function solarForest(p) {
  const h = (x, z) => 0.45 * ss(1.0, -5.0, z) + 0.08 * fbm(x * 0.9, z * 0.9);
  const cleared = (x, z) => ss(-2.6, -2.0, x + 0.4 * fbm(z * 1.4, 3)) * ss(5.2, 4.6, x) * ss(-3.4, -2.8, z + 0.3 * fbm(x * 1.4, 5));
  land(p, { w: 13, d: 9, n: 300, h, base: -1.0, color: (x, z) => cleared(x, z) > 0.5 ? C(0xbc9466).lerp(C(0x9a7248), cl(0.5 + 2.5 * fbm(x * 1.6, z * 1.6))).multiplyScalar(0.9 + 0.2 * noise(x * 12, z * 12)) : meadow(x, z) });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = -1.2 + i * 1.72, z = -2.0 + j * 1.5; pv(p, x, h(x, z), z, { w: 1.55, d: 0.95, tilt: 0.55 }); }
  for (let i = 0; i < 170; i++) { const x = -6.2 + 12.4 * seed(i * 1.31), z = -4.2 + 8.4 * seed(i * 2.77); if (cleared(x, z) > 0.02 || (x > -3 && z > 3.2)) continue; tree(p, x, h(x, z) - 0.05, z, (z > 2 ? 0.55 : 0.75) + 0.35 * seed(i), i % 3 === 0 ? 0 : 1); }
  const stump = (x, z, s) => { const g = grp(p, x, h(x, z), z); g.scale.setScalar(s); lathe(g, [[0.24, 0], [0.16, 0.06], [0.14, 0.24], [0, 0.24]], matte(0x7a5232, { roughness: 1 }), 0, 0, 0, 18); cyl(g, 0.13, 0.13, 0.012, matte(0xe0b882), 0, 0.245, 0, 20); torus(g, 0.07, 0.006, matte(0xa87c4a), 0, 0.253, 0).rotation.x = H; };
  for (let i = 0; i < 22; i++) { const x = -2.1 + 7 * seed(i * 6.1), z = 3.2 + 0.9 * seed(i * 8.3); if (cleared(x, -2) > 0.5) stump(x, z, 0.8 + 0.4 * seed(i)); }
  for (let i = 0; i < 4; i++) stump(-1.9, -2.4 + i * 1.5, 0.9);
  for (const [z, y] of [[3.75, 0], [4.05, 0], [3.9, 0.24]]) { const g = grp(p, 4.0, h(4, z) + 0.16 + y, z); g.rotation.y = 0.08; cyl(g, 0.15, 0.16, 1.8, matte(0x7a5232), 0, 0, 0, 16).rotation.z = H; for (const s of [-1, 1]) cyl(g, 0.14, 0.14, 0.02, matte(0xe0b882), s * 0.91, 0, 0, 16).rotation.z = H; }
  box(p, 0.8, 0.65, 0.55, paint(0x7d8a98), 5.7, h(5.7, 0.6) + 0.33, 0.6, 0.07); pylon(p, 5.8, -1.6, 2.8);
  return { panel: [1.4, 1.4, 0.8], forest: [-4.6, 2.0, -1.0], stump: [-1.9, 0.4, 0.6], logs: [4.0, 0.8, 3.9], soil: [0.6, 0.2, 3.6], inverter: [5.7, 1.0, 0.6] };
}
