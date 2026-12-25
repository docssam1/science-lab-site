// 중등 2-1 1단원 「물질의 특성」 교재 그림용 3D 부품(쥠대, 냉각기, 가지 달린 둥근 플라스크, 소줏고리, 증류탑, 거름종이 띠, 금속 덩어리 등).
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as W from './parts-water.js';
import * as G from './parts-gas.js';
const { grp, box, cyl, torus, lathe, tube, line, paint, matte, metal, mesh } = P;
const { ball, seed, cloud } = W;
const { N, tr, flat, od, hush, hoop, vessel } = G;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, hypot } = Math;
const V = a => new THREE.Vector3(...a);
export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

// 스탠드와 집게. 기둥은 (x, z), 집게는 (cx, cy, cz)를 문다.
export function holder(p, x, z, cx, cy, cz, { h = cy + 0.7, r = 0.4, base = true } = {}) {
  const m = metal(0x9aa5af), dk = paint(0x46534c);
  if (base) box(p, 1.9, 0.18, 1.6, dk, x, 0.09, z, 0.06);
  cyl(p, 0.07, 0.07, h, m, x, h / 2 + 0.1, z); ball(p, x, h + 0.1, z, 0.085, 0.085, 0.085, m);
  box(p, 0.3, 0.34, 0.3, dk, x, cy, z, 0.06);
  const d = V([cx - x, 0, cz - z]), L = d.length(), u = d.clone().normalize();
  line(p, [x, cy, z], [cx - u.x * r, cy, cz - u.z * r], m, 0.05);
  const t = torus(p, r, 0.05, matte(0x8a5a35), cx, cy, cz); t.rotation.x = H;
  return L;
}
// 고무마개에 꽂은 유리 온도계(바닥 구가 y)
export function glassThermo(p, x, y, z, { len = 3.4, val = 0.5, s = 1, r = 0.075 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  od(cyl(g, r, r, len, tr(0xf4fafc, 0.55), 0, len / 2 + 0.1, 0, 24), 12);
  for (const k of [-1, 1]) od(line(g, [k * r, 0.15, 0], [k * r, len, 0], tr(0x6f9fb4, 0.9), 0.012), 13);
  od(ball(g, 0, 0.06, 0, r * 1.6, r * 2.2, r * 1.6, paint(0xd23b2f)), 12);
  od(cyl(g, r * 0.38, r * 0.38, len * val, new THREE.MeshBasicMaterial({ color: 0xd23b2f, toneMapped: false }), 0, 0.1 + len * val / 2, 0, 12), 13);
  for (let i = 1; i < 24; i++) { const yy = 0.45 + i * (len - 0.6) / 24; od(box(g, i % 4 ? r * 0.8 : r * 1.3, 0.012, 0.01, matte(0x2a2a2a), r * 0.45, yy, r + 0.004, 0.002), 14); }
  od(ball(g, 0, len + 0.1, 0, r, r, r, tr(0xbfdbe6, 0.8)), 12);
  return { top: [x, y + (len + 0.1) * s, z], mid: [x, y + len * 0.65 * s, z + r], bulb: [x, y + 0.06 * s, z] };
}
// 비커 속 얼음 조각
export function iceBits(p, x, y0, y1, z, r, n = 24, s = 0.34) {
  N(n, i => { const a = i * 2.39996, k = (r - s * 0.7) * sqrt((i + 0.5) / n), yy = y0 + (y1 - y0) * seed(i + 3); W.ice(p, x + k * cos(a), yy, z + k * sin(a), s * (0.75 + 0.5 * seed(i)), { rot: [seed(i) * 2, seed(i + 1) * 3, seed(i + 2)] }); });
}
// 냉각기(겉관과 속관). a에서 b로 기울어진다.
export function condenser(p, a, b, { R = 0.34, r = 0.1 } = {}) {
  const u = V(a), v = V(b), d = v.clone().sub(u), L = d.length(), g = grp(p, u.x, u.y, u.z);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const gl = tr(0xbfdfee, 0.26, { side: THREE.DoubleSide }), edge = tr(0x6c9fb8, 0.85);
  const j0 = 0.42, j1 = L - 0.55;
  od(lathe(g, [[r + 0.03, j0 - 0.2], [R, j0], [R, j1], [r + 0.03, j1 + 0.2]], gl), 8);
  od(cyl(g, R - 0.03, R - 0.03, j1 - j0, tr(0x8fd0ee, 0.34), 0, (j0 + j1) / 2, 0), 6);
  for (const k of [-1, 1]) { od(line(g, [0, j0, k * R], [0, j1, k * R], edge, 0.014), 9); od(line(g, [k * R, j0, 0], [k * R, j1, 0], edge, 0.014), 9); }
  for (const q of [j0, j1]) od(hoop(g, 0, q, 0, R, 0.035, edge), 10);
  od(cyl(g, r, r, L, tr(0xd8eef6, 0.45), 0, L / 2, 0, 24), 11);
  for (const k of [-1, 1]) od(line(g, [k * r, 0, 0], [k * r, L, 0], edge, 0.012), 12);
  const e = d.clone().normalize(), n = new THREE.Vector3(-e.y, e.x, 0).normalize(); if (n.y < 0) n.negate();
  const at = t => u.clone().add(e.clone().multiplyScalar(t));
  const up = at(j0 + 0.35).add(n.clone().multiplyScalar(R)), down = at(j1 - 0.35).add(n.clone().multiplyScalar(-R));
  const nip = (q, s) => { const o = q.clone().add(n.clone().multiplyScalar(0.42 * s)); od(line(p, q.toArray(), o.toArray(), tr(0x9fcbe0, 0.7), 0.1), 11); return o.toArray(); };
  return { hi: nip(up, 1), lo: nip(down, -1), mid: at(L / 2).toArray() };
}
// 가지 달린 둥근 바닥 플라스크. 바닥 중심이 (x, y, z)
export function distFlask(p, x, y, z, { R = 0.95, level = 0.8, color = 0xd9b56a, stones = true } = {}) {
  const g = grp(p, x, y, z), neck = 0.26, top = 2 * R + 1.55, prof = [];
  for (let i = 0; i <= 22; i++) { const a = -H + (H + 1.29) * i / 22; prof.push([R * cos(a), R + R * sin(a)]); }
  prof.push([neck, 2 * R + 0.12], [neck, top], [neck + 0.05, top + 0.06]);
  if (level) { const q = prof.filter(v => v[1] < level && v[0] < R + 0.01).map(v => [Math.max(0.001, v[0] - 0.04), v[1] + 0.03]); const rr = sqrt(Math.max(0, R * R - (level - R) ** 2)) - 0.04; od(lathe(g, [...q, [rr, level], [0.001, level]], tr(color, 0.74, { side: THREE.DoubleSide })), 2); od(cyl(g, rr, rr, 0.012, tr(0xf1dca4, 0.95), 0, level, 0), 3); }
  if (stones) N(9, i => { const m = mesh(g, new THREE.DodecahedronGeometry(0.075, 0), matte(0xfffaf0, { flatShading: true }), (seed(i) - 0.5) * 0.8, 0.13 + 0.04 * seed(i + 2), 0.25 + (seed(i + 5) - 0.5) * 0.4); m.rotation.set(i, i * 2, 0); od(m, 4); });
  vessel(g, prof, { o: 0.17, t: 0.02 });
  const ay = 2 * R + 0.95, a0 = [neck, ay, 0], a1 = [neck + 1.1, ay - 0.34, 0];
  od(tube(g, [a0, [neck + 0.5, ay - 0.12, 0], a1], 0.11, tr(0xbfdfee, 0.4, { side: THREE.DoubleSide })), 7);
  for (const k of [-0.11, 0.11]) od(tube(g, [[a0[0], a0[1] + k, 0], [neck + 0.5, ay - 0.12 + k, 0], [a1[0], a1[1] + k, 0]], 0.013, tr(0x6c9fb8, 0.9)), 9);
  cyl(g, neck + 0.1, neck + 0.02, 0.36, matte(G.G.stopper), 0, top + 0.16, 0);
  return { armEnd: [x + a1[0], y + a1[1], z], arm: [x + neck + 0.55, y + ay - 0.14, z], top: y + top + 0.34, ay: y + ay, bulb: [x - R * 0.85, y + R * 0.7, z + 0.4], liquid: [x, y + level * 0.6, z + R * 0.8] };
}
// 원기둥 금속 추(고리 달림)
export function slug(p, x, y, z, color, { r = 0.48, h = 1.15, rough = 0.3, hook = true } = {}) {
  const g = grp(p, x, y, z), m = metal(color, { roughness: rough });
  lathe(g, [[0, 0], [r - 0.05, 0], [r, 0.05], [r, h - 0.05], [r - 0.05, h], [0, h]], m);
  for (const q of [0.14, h - 0.14]) hoop(g, 0, q, 0, r, 0.008, m);
  if (hook) { torus(g, 0.13, 0.032, m, 0, h + 0.14, 0); cyl(g, 0.05, 0.07, 0.07, m, 0, h + 0.02, 0); }
  return g;
}
// 모서리를 살짝 깎은 금속 정육면체
export function cube(p, x, y, z, s, color, { rough = 0.34, turn = 0 } = {}) { const m = box(p, s, s, s, metal(color, { roughness: rough }), x, y + s / 2, z, s * 0.06); m.rotation.y = turn; return m; }
// 울퉁불퉁한 덩어리(돌, 광석, 금속 덩어리)
export function lumpy(p, x, y, z, r, mat, { k = 1, sq = [1.15, 0.85, 1], amp = 0.34 } = {}) {
  const geo = new THREE.IcosahedronGeometry(r, 4), a = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); const f = 1 + amp * (sin(v.x * 3.1 + k) * sin(v.y * 2.7 + k * 2) * 0.7 + sin(v.z * 4.3 + k * 3) * 0.3 + 0.14 * sin(v.x * 9 + v.y * 11 + v.z * 7 + k)); a.setXYZ(i, v.x * r * f * sq[0], v.y * r * f * sq[1], v.z * r * f * sq[2]); }
  geo.computeVertexNormals(); return mesh(p, geo, mat, x, y, z);
}
// 화강암 무늬
export const granite = () => new THREE.MeshStandardMaterial({ roughness: 0.62, flatShading: true, map: canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#d8cfc4'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { g.fillStyle = ['#f4efe8', '#c99f8e', '#a79f96', '#2d2a28', '#e8ddd2', '#c99f8e', '#f4efe8', '#5a544e'][i % 8]; const x = seed(i) * w, y = seed(i + 9999) * h, s = 3 + seed(i + 5) * 11; g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(x + s * cos(k + i) * (0.6 + seed(i + k)), y + s * sin(k + i) * (0.6 + seed(i + k * 3))); g.fill(); } }) });
// 흰 알갱이 결정 더미(정육면체)
export function saltPile(p, x, y, z, r, h, n = 420, s = 0.055, color = 0xfbfbf8) {
  const m = matte(color, { roughness: 0.4, emissive: color, emissiveIntensity: 0.16, flatShading: true });
  const c = mesh(p, new THREE.ConeGeometry(r * 0.9, h * 0.9, 48), m, x, y + h * 0.45, z); c.userData.k = 1;
  N(n, i => { const a = i * 2.39996, f = sqrt((i + 0.5) / n), rr = f * r; const q = box(p, s * 1.6, s * 1.6, s * 1.6, m, x + rr * cos(a), y + Math.max(s, h * (1 - f) + s * 0.6), z + rr * sin(a), s * 0.2); q.rotation.set(seed(i) * 3, seed(i + 1) * 3, seed(i + 2) * 3); });
}
// 바늘 모양 결정
export function needles(p, x, y, z, r, n = 60, len = 0.3, color = 0xffffff) {
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.1, clearcoat: 1, emissive: color, emissiveIntensity: 0.3 });
  N(n, i => { const a = i * 2.39996, k = r * sqrt((i + 0.5) / n); const q = mesh(p, new THREE.CylinderGeometry(0.03, 0.012, len * (0.6 + 0.7 * seed(i)), 6), m, x + k * cos(a), y + 0.05 + seed(i + 4) * 0.16, z + k * sin(a)); q.rotation.set(H - 0.35 + 0.7 * seed(i + 1), seed(i + 2) * 6, 0); od(q, 4); });
}
// 액체 층(원기둥)
export function layer(p, r, y0, y1, color, o = 0.8, top = color) { od(cyl(p, r, r, y1 - y0 - 0.006, tr(color, o), 0, (y0 + y1) / 2, 0), 2); od(cyl(p, r, r, 0.012, tr(top, 0.95), 0, y1, 0), 3); }
// 가위표처럼 납작한 끓임 증기 방울
export function bubblesIn(p, x, y0, y1, z, r, n, s = 0.06) {
  N(n, i => { const a = i * 2.39996, k = r * sqrt(seed(i + 1)), q = s * (0.5 + seed(i + 9)), yy = y0 + (y1 - y0) * seed(i + 7); od(ball(p, x + k * cos(a), yy, z + k * sin(a), q, q, q, tr(0xffffff, 0.78)), 4); od(ball(p, x + k * cos(a) - q * 0.3, yy + q * 0.4, z + k * sin(a) + q * 0.85, q * 0.24, q * 0.24, q * 0.12, flat(0xffffff)), 5); });
}
// 거름종이 띠. spots = [[x비율, y비율, 색, 반지름비]] (y는 아래에서부터)
export function strip(p, x, y, z, { w = 1.2, h = 3.6, spots = [], line: base = 0.17, front = 0, names = 0 } = {}) {
  const t = canvasTex(400, Math.round(400 * h / w), (g, W2, H2) => {
    g.fillStyle = '#fffdf4'; g.fillRect(0, 0, W2, H2);
    for (let i = 0; i < 1400; i++) { g.fillStyle = 'rgba(150,135,100,.10)'; g.fillRect(seed(i) * W2, seed(i + 3000) * H2, 3, 2); }
    if (front) { const fy = H2 * (1 - front); g.fillStyle = 'rgba(120,170,200,.20)'; g.fillRect(0, fy, W2, H2 - fy); g.strokeStyle = 'rgba(80,130,160,.75)'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 20; i++) g.lineTo(i * W2 / 20, fy + 5 * sin(i * 1.7)); g.stroke(); }
    g.strokeStyle = '#8a857a'; g.lineWidth = 4; g.beginPath(); g.moveTo(20, H2 * (1 - base)); g.lineTo(W2 - 20, H2 * (1 - base)); g.stroke();
    for (const [u, v, c, r = 0.07, long = 1.15] of spots) { const cx = u * W2, cy = H2 * (1 - v), R = r * W2; g.save(); g.translate(cx, cy); g.scale(1, long); const q = g.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, c); q.addColorStop(0.65, c); q.addColorStop(1, c + '00'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.restore(); }
  });
  const m = mesh(p, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, side: THREE.DoubleSide }), x, y + h / 2, z); hush(m);
  for (const k of [-1, 1]) line(p, [x + k * w / 2, y, z], [x + k * w / 2, y + h, z], matte(0xbdb29a), 0.012);
  line(p, [x - w / 2, y, z], [x + w / 2, y, z], matte(0xbdb29a), 0.012);
  return { at: (u, v) => [x + (u - 0.5) * w, y + v * h, z] };
}

// ───── 질감 있는 바닥·벽, 자연물, 탈것
const rnd = k => { const s = Math.sin(k * 127.13 + 3.7) * 43758.5453; return s - Math.floor(s); };
const hex = c => '#' + c.toString(16).padStart(6, '0');
function tex(w, h, draw, rx = 1, ry = 1) { const t = canvasTex(w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; }
export function speckle(base, dots, { rx = 1, ry = 1, n = 5000, r = 2.4, rough = 0.95 } = {}) {
  const t = tex(512, 512, g => { g.fillStyle = hex(base); g.fillRect(0, 0, 512, 512); for (let i = 0; i < n; i++) { g.fillStyle = hex(dots[i % dots.length]); g.globalAlpha = 0.25 + 0.55 * rnd(i + 2); g.beginPath(); g.arc(512 * rnd(i), 512 * rnd(i + 0.5), r * (0.4 + rnd(i + 9)), 0, 7); g.fill(); } g.globalAlpha = 1; }, rx, ry);
  return new THREE.MeshPhysicalMaterial({ map: t, roughness: rough });
}
export function bricks(base, mortar, { rx = 1, ry = 1, cols = 6, rows = 10 } = {}) {
  const t = tex(512, 512, g => { g.fillStyle = hex(mortar); g.fillRect(0, 0, 512, 512); const w = 512 / cols, h = 512 / rows, c = new THREE.Color(base); for (let j = 0; j < rows; j++) for (let i = -1; i <= cols; i++) { const q = c.clone().offsetHSL(0, 0, (rnd(i * 13 + j * 7) - 0.5) * 0.12); g.fillStyle = '#' + q.getHexString(); g.fillRect(i * w + (j % 2) * w / 2 + 3, j * h + 3, w - 6, h - 6); } }, rx, ry);
  return new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.85 });
}
export function tiles(a, b, line_, { rx = 1, ry = 1, n = 4 } = {}) {
  const t = tex(512, 512, g => { const s = 512 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = hex((i + j) % 2 ? a : b); g.fillRect(i * s, j * s, s, s); g.strokeStyle = hex(line_); g.lineWidth = 4; g.strokeRect(i * s, j * s, s, s); for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(90,70,50,.10)'; g.fillRect(i * s + s * rnd(k + i * 5 + j), j * s + s * rnd(k * 3 + i + j * 11), 3, 3); } } }, rx, ry);
  return new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.55, clearcoat: 0.2 });
}
// 울퉁불퉁한 바위(한 겉면)
export function rock(p, x, y, z, s, color = 0x8d877d, { sq = [1.15, 0.78, 1], k = 0 } = {}) {
  const geo = new THREE.IcosahedronGeometry(1, 7), a = geo.attributes.position, v = new THREE.Vector3(), o = x * 3.1 + z * 1.7 + k;
  const col = [], c0 = new THREE.Color(color), c = new THREE.Color();
  for (let i = 0; i < a.count; i++) {
    v.fromBufferAttribute(a, i).normalize();
    const n1 = Math.sin(v.x * 2.3 + o) * Math.sin(v.y * 2.7 + o * 2) + Math.sin(v.z * 3.1 + o * 3) * Math.sin(v.x * 1.9 - o);
    const n2 = Math.sin(v.x * 7 + o) * Math.sin(v.y * 8 - o) * Math.sin(v.z * 6 + o);
    const n3 = Math.sin(v.x * 17 - o) * Math.sin(v.y * 19) * Math.sin(v.z * 15);
    const cut = Math.min(0, 0.72 - Math.abs(v.x * Math.cos(o) + v.y * 0.5 + v.z * Math.sin(o))) * 0.35 + Math.min(0, 0.78 - Math.abs(v.y * 0.8 - v.z * 0.6 * Math.cos(o * 2))) * 0.35;
    const q = 1 + 0.12 * n1 + 0.05 * n2 + 0.02 * n3 + cut;
    a.setXYZ(i, v.x * q, v.y * q, v.z * q);
    c.copy(c0).offsetHSL(0, 0, 0.09 * n2 + 0.07 * (rnd(Math.floor(v.x * 14) * 7 + Math.floor(v.y * 14) * 13 + Math.floor(v.z * 14) * 29) - 0.5)); col.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = mesh(p, geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.92, flatShading: true }), x, y, z); m.scale.set(s * sq[0], s * sq[1], s * sq[2]); return m;
}
// 잎 뭉치(낱잎 여럿)
export function leaves(p, x, y, z, r, n, colors, s = 0.09) {
  const geo = new THREE.SphereGeometry(1, 8, 6), m = new THREE.MeshPhysicalMaterial({ roughness: 0.7 }), im = new THREE.InstancedMesh(geo, m, n), o = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) { const a = i * 2.39996, u = 1 - 2 * (i + 0.5) / n, q = Math.sqrt(1 - u * u), d = r * (0.62 + 0.42 * rnd(i + x)); o.position.set(x + d * q * Math.cos(a), y + d * u * 0.85, z + d * q * Math.sin(a)); o.scale.set(s * 1.25, s * 0.35, s * 0.7); o.rotation.set(rnd(i + 1) * 2 - 1, rnd(i + 2) * 6, rnd(i + 3) * 2 - 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(colors[i % colors.length])); }
  p.add(im); return im;
}
export function broadTree(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const bark = matte(0x6e4f33, { roughness: 0.95 });
  lathe(g, [[0, 0], [0.24, 0], [0.17, 0.08], [0.12, 0.3], [0.1, 0.7], [0.09, 1.1], [0.07, 1.35], [0, 1.4]], bark, 0, 0, 0);
  const tips = [[-0.55, 1.5, 0.1], [0.55, 1.62, -0.05], [0.05, 2.0, 0], [-0.2, 1.55, 0.45], [0.25, 1.45, -0.45]];
  for (const [a, b, c] of tips) { tube(g, [[0, 0.8, 0], [a * 0.5, (0.8 + b) / 2 + 0.05, c * 0.5], [a, b, c]], 0.04, bark); leaves(g, a, b + 0.12, c, 0.46, 190, [0x4f8a38, 0x68a447, 0x3f7430, 0x7cb554], 0.1); }
  return g;
}
export function pine(p, x, y, z, s = 1, snow = false) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = x * 5;
  lathe(g, [[0, 0], [0.13, 0], [0.09, 0.1], [0.07, 0.5], [0, 0.55]], matte(0x6e4f33), 0, 0, 0);
  for (let i = 0; i < 6; i++) {
    const r = 0.66 - i * 0.092, hh = 0.42 - i * 0.02, yy = 0.32 + i * 0.23;
    const geo = new THREE.ConeGeometry(r, hh, 72, 6, true), a = geo.attributes.position;
    for (let k = 0; k < a.count; k++) { const X = a.getX(k), Y = a.getY(k), Z = a.getZ(k), t = 0.5 - Y / hh, ang = Math.atan2(Z, X), j = 1 + t * (0.17 * Math.abs(Math.sin(ang * 8 + i * 2)) - 0.09 + 0.05 * Math.sin(ang * 23)); a.setXYZ(k, X * j, Y - t * t * 0.07 * Math.abs(Math.sin(ang * 8 + i * 2)), Z * j); }
    geo.computeVertexNormals(); mesh(g, geo, matte([0x2f5c38, 0x376a40, 0x41774a][i % 3], { side: THREE.DoubleSide }), 0, yy + hh / 2, 0);
    if (snow) { const c = mesh(g, new THREE.ConeGeometry(r * 0.5, hh * 0.5, 40, 2, true), matte(0xf6fafc, { side: THREE.DoubleSide }), 0, yy + hh * 0.77, 0); c.rotation.y = i; }
  }
  return g;
}
export function balloon(p, x, y, z, s, color) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const c = new THREE.SplineCurve([[0.02, -1.14], [0.12, -1.08], [0.4, -0.86], [0.74, -0.46], [0.95, 0.05], [0.96, 0.46], [0.8, 0.86], [0.48, 1.13], [0.02, 1.22]].map(q => new THREE.Vector2(...q)));
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08 });
  mesh(g, new THREE.LatheGeometry(c.getPoints(70), 96), m, 0, 0, 0);
  lathe(g, [[0.001, -1.13], [0.05, -1.16], [0.14, -1.27], [0.13, -1.3], [0.04, -1.25], [0.001, -1.25]], m, 0, 0, 0);
  const t = mesh(g, new THREE.TorusGeometry(0.055, 0.022, 8, 24), m, 0, -1.16, 0); t.rotation.x = Math.PI / 2;
  return g;
}
export function orange(p, x, y, z, r) {
  const t = tex(512, 256, g => { g.fillStyle = '#ee8a14'; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 3200; i++) { g.fillStyle = i % 2 ? 'rgba(160,70,0,.30)' : 'rgba(255,200,90,.35)'; g.beginPath(); g.arc(512 * rnd(i), 256 * rnd(i + 0.3), 1.6, 0, 7); g.fill(); } });
  const prof = []; for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + Math.PI * i / 40, dent = 1 - 0.07 * Math.exp(-((Math.PI / 2 - a) ** 2) / 0.05); prof.push(new THREE.Vector2(Math.max(0.001, r * Math.cos(a)), r * 0.94 * Math.sin(a) * dent)); }
  mesh(p, new THREE.LatheGeometry(prof, 72), new THREE.MeshPhysicalMaterial({ map: t, bumpMap: t, bumpScale: 1.2, roughness: 0.42, clearcoat: 0.3 }), x, y, z);
  const top = y + r * 0.87; for (let i = 0; i < 5; i++) { const a = i * 1.256, q = mesh(p, new THREE.SphereGeometry(1, 12, 8), matte(0x5d7a2a), x + 0.06 * r * 1.4 * Math.cos(a), top, z + 0.06 * r * 1.4 * Math.sin(a)); q.scale.set(0.09 * r, 0.025 * r, 0.045 * r); q.rotation.y = -a; }
  tube(p, [[x, top, z], [x + 0.03, top + 0.2 * r, z], [x + 0.09, top + 0.3 * r, z]], 0.045 * r, matte(0x6d5a2a));
}
// 옆모습을 그대로 밀어낸 몸체(모서리 둥글게)
export function slabShape(p, pts, depth, mat, { z = 0, bevel = 0.08, holes = [] } = {}) {
  const path = (q, S) => { const s = new S(); q.forEach((a, i) => { if (!i) s.moveTo(a[0], a[1]); else if (a.length === 4) s.quadraticCurveTo(a[0], a[1], a[2], a[3]); else s.lineTo(a[0], a[1]); }); return s; };
  const s = path(pts, THREE.Shape); for (const h of holes) s.holes.push(path(h, THREE.Path));
  const geo = new THREE.ExtrudeGeometry(s, { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 24 });
  return mesh(p, geo, mat, 0, 0, z - depth / 2 + bevel);
}
// 타이어와 휠(축은 z)
export function wheel(p, x, y, z, r, w = 0.34) {
  const g = grp(p, x, y, z); g.rotation.x = Math.PI / 2; const rub = matte(0x1d1e21, { roughness: 0.8 }), h = w / 2;
  lathe(g, [[r * 0.6, -h * 0.8], [r * 0.82, -h], [r * 0.95, -h * 0.82], [r, -h * 0.45], [r, h * 0.45], [r * 0.95, h * 0.82], [r * 0.82, h], [r * 0.6, h * 0.8]], rub, 0, 0, 0);
  for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, b = box(g, r * 0.07, w * 0.62, r * 0.035, rub, r * 0.995 * Math.cos(a), 0, r * 0.995 * Math.sin(a), 0.006); b.rotation.y = -a + Math.PI / 2; }
  const rim = metal(0xc3c9d0, { roughness: 0.25 });
  lathe(g, [[0.001, -h * 0.95], [r * 0.18, -h * 0.92], [r * 0.2, -h * 0.6], [r * 0.5, -h * 0.55], [r * 0.56, -h * 0.82], [r * 0.62, -h * 0.8], [r * 0.6, h * 0.8], [r * 0.56, h * 0.82], [r * 0.5, h * 0.55], [r * 0.2, h * 0.6], [r * 0.18, h * 0.92], [0.001, h * 0.95]], rim, 0, 0, 0);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; cyl(g, r * 0.07, r * 0.07, 0.04, matte(0x4a4f55), r * 0.37 * Math.cos(a), s * h * 0.6, r * 0.37 * Math.sin(a)); }
  return g;
}
// 길게 이어진 눈 더미(한 겉면)
export function drift(p, x0, x1, z, w, h, color = 0xf7fbfe, k = 0) {
  const L = x1 - x0, geo = new THREE.PlaneGeometry(L, w, Math.round(L * 14), 24), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const X = a.getX(i), v = a.getY(i) / (w / 2), bump = 0.72 + 0.2 * Math.sin(X * 2.3 + k) + 0.14 * Math.sin(X * 5.1 + v * 3 + k) + 0.06 * Math.sin(X * 11 - v * 7); a.setXYZ(i, X, h * Math.max(0, 1 - v * v) ** 0.7 * bump - 0.01, -a.getY(i) * (1 + 0.18 * Math.sin(X * 1.7 + k))); }
  geo.computeVertexNormals(); return mesh(p, geo, new THREE.MeshPhysicalMaterial({ color, roughness: 0.75 }), (x0 + x1) / 2, 0, z);
}
// 테두리가 들쭉날쭉한 납작한 얼룩
export function patch(p, x, y, z, rx, rz, mat, k = 0) {
  const s = new THREE.Shape(); for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, q = 1 + 0.2 * Math.sin(a * 3 + k) + 0.11 * Math.sin(a * 7 + k * 2); s[i ? 'lineTo' : 'moveTo'](rx * q * Math.cos(a), rz * q * Math.sin(a)); }
  const m = mesh(p, new THREE.ShapeGeometry(s), mat, x, y, z); m.rotation.x = -Math.PI / 2; m.userData.noShadow = true; return m;
}
// 불꽃(눈물 모양 두 겹)
export function flame(p, x, y, z, h, w = h * 0.3) {
  const f = (hh, ww, color, o) => { const pts = [[0.001, 0], [0.62, 0.05], [0.95, 0.18], [1, 0.3], [0.86, 0.46], [0.6, 0.62], [0.36, 0.76], [0.18, 0.88], [0.001, 1]].map(q => new THREE.Vector2(q[0] * ww, q[1] * hh)); const m = mesh(p, new THREE.LatheGeometry(pts, 32), flat(color, { transparent: true, opacity: o }), x, y, z); m.userData.noShadow = true; m.renderOrder = 3; return m; };
  f(h, w, 0xef6c14, 0.82).rotation.z = 0.08 * Math.sin(x * 9); f(h * 0.62, w * 0.56, 0xffd24a, 0.95).position.z = z + w * 0.5;
}
