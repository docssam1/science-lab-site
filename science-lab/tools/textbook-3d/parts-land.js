// 교재 그림용 3D 부품: 땅 단원(땅 덩어리, 강물, 나무, 집, 화산, 암석, 사람).
// 땅 높이판과 화산 모양의 비율은 안쌤 줄기과학 앱(docssam1/anssaem-julgi-science-advisor, js/lab.js)과 우리 흙 언덕(v2/hill-sim.js)을 참고해 새로 짰다.
import { THREE } from './rig.js';
import { torus, grp, mesh, box, cyl, lathe, tube, line, paint, matte, metal, glass } from './parts.js';
import { seed, cloud, ball } from './parts-water.js';
const PI = Math.PI, H = PI / 2;
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const cl = v => Math.max(0, Math.min(1, v)), ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, z) { const xi = Math.floor(x), zi = Math.floor(z), u = ss(0, 1, x - xi), v = ss(0, 1, z - zi); return mix(mix(hash(xi, zi), hash(xi + 1, zi), u), mix(hash(xi, zi + 1), hash(xi + 1, zi + 1), u), v); }
export const fbm = (x, z) => (noise(x, z) * 4 + noise(x * 2.1 + 7, z * 2.1) * 2 + noise(x * 4.3, z * 4.3 + 3) + noise(x * 9.1, z * 9.1) * 0.6) / 7.6 - 0.5;
const C = c => new THREE.Color(c), tmp = new THREE.Color();
export const L = { grass: 0x86ad58, grassD: 0x5f8d42, soil: 0xb98553, soilD: 0x8a5a35, sand: 0xe6cb97, rock: 0x8d877f, rockD: 0x5f5a55, water: 0x4fa9d8, deep: 0x3a8cc4, foam: 0xf2fbff };

// 높이판. h(x,z) 높이, color(x,z,h,경사) 색. 옆면은 땅속 층으로 막는다. water가 있으면 물 표면도 함께 만든다.
export function land(p, { w = 9, d = 6, n = 180, h, color, base = -0.9, layers = [0xb98553, 0x9b6a40, 0xc79a66, 0x86603f], water = null, wcolor = null } = {}) {
  const m = Math.round(n * d / w), X = i => (i / n - 0.5) * w, Z = j => (j / m - 0.5) * d, K = (i, j) => j * (n + 1) + i;
  const pos = [], col = [], ix = [], hs = new Float32Array((n + 1) * (m + 1));
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) hs[K(i, j)] = h(X(i), Z(j));
  const at = (i, j) => hs[K(Math.max(0, Math.min(n, i)), Math.max(0, Math.min(m, j)))];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
    const x = X(i), z = Z(j), y = at(i, j), sl = Math.hypot(at(i + 1, j) - at(i - 1, j), at(i, j + 1) - at(i, j - 1)) / (2 * w / n), c = C(color(x, z, y, sl)); c.multiplyScalar(0.93 + 0.14 * noise(x * 11, z * 11));
    pos.push(x, y, z); col.push(c.r, c.g, c.b); if (i < n && j < m) ix.push(K(i, j), K(i, j + 1), K(i + 1, j), K(i + 1, j), K(i, j + 1), K(i + 1, j + 1));
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(ix); geo.computeVertexNormals();
  mesh(p, geo, matte(0xffffff, { vertexColors: true, roughness: 0.9 }));
  // 테두리 한 바퀴
  const rim = [...N(n + 1, i => [i, m]), ...N(m, j => [n, m - 1 - j]), ...N(n, i => [n - 1 - i, 0]), ...N(m, j => [0, j + 1])];
  const wall = (lo, hi, cols, mat, rows = 14) => { const P = [], Q = [], I = [], W = rim.length; for (let r = 0; r <= rows; r++) rim.forEach(([i, j], k) => { const x = X(i), z = Z(j), a = lo(x, z), b = Math.max(a, hi(x, z)), y = mix(a, b, r / rows), c = cols(x, y, z); P.push(x, y, z); Q.push(c.r, c.g, c.b); if (r < rows && k < W - 1) { const o = r * W + k; I.push(o, o + 1, o + W, o + 1, o + W + 1, o + W); } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Q, 3)); g.setIndex(I); g.computeVertexNormals(); return mesh(p, g, mat); };
  wall(() => base, h, (x, y, z) => { const t = (y - base) * 2.3 + 0.35 * fbm(x * 0.8, z * 0.8 + 5), k = Math.floor(t); return tmp.set(layers[((k % layers.length) + layers.length) % layers.length]).multiplyScalar(0.92 + 0.16 * noise(x * 9 + z * 9, y * 22)); }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide }), 26);
  mesh(p, new THREE.PlaneGeometry(w, d), matte(0x7a5636), 0, base, 0).rotation.x = H;
  if (water) {
    const P = [], Q = [], I = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const x = X(i), z = Z(j), y = water(x, z), dep = y - at(i, j), c = C(wcolor ? wcolor(x, z, dep) : L.water); if (!wcolor) c.lerp(C(L.deep), cl(dep * 1.6) * 0.8).lerp(C(0xa9def2), cl(1 - dep * 9) * 0.55).lerp(C(0xbfe8f7), 0.3 * ss(0.62, 0.8, noise(x * 2.2 + z, z * 9))); P.push(x, y, z); Q.push(c.r, c.g, c.b); if (i < n && j < m) { const o = K(i, j); const q4 = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]], any = q4.every(([a, b]) => water(X(a), Z(b)) > -5) && q4.some(([a, b]) => water(X(a), Z(b)) > at(a, b) - 0.02); if (any) I.push(o, o + n + 1, o + 1, o + 1, o + n + 1, o + n + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Q, 3)); g.setIndex(I); g.computeVertexNormals(); mesh(p, g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.12 })).userData.noShadow = true;
    wall(h, water, (x, y, z) => tmp.set(L.deep).lerp(C(0x7cc4e6), cl(1 - (water(x, z) - y) * 1.5) * 0.7), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.15, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 }), 5);
  }
  return h;
}
// 나무: 둥근 나무와 뾰족한 나무
// 잎 뭉치: 어두운 속 덩어리 위에 작은 잎을 수백 장 붙인다.
const leafGeo = () => { const g = new THREE.PlaneGeometry(1, 1.7, 2, 2), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i), v = a.getY(i) / 0.85; a.setXYZ(i, u * (1 - 0.78 * v * v), a.getY(i), -0.22 * u * u * 4 - 0.1 * v * v); } g.computeVertexNormals(); return g; };
function foliage(g, blobs, cols, n, size, sd) {
  const im = new THREE.InstancedMesh(leafGeo(), matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.7 }), n), o = new THREE.Object3D(), c = new THREE.Color(), tot = blobs.reduce((v, q) => v + q[3] * q[3], 0); let i = 0;
  blobs.forEach(([bx, by, bz, r], bi) => { const m = bi === blobs.length - 1 ? n - i : Math.round(n * r * r / tot); for (let j = 0; j < m && i < n; j++, i++) {
    const yy = 1 - 2 * (j + 0.5) / m, q = Math.sqrt(1 - yy * yy), t = j * 2.39996 + bi + sd, d = new THREE.Vector3(q * Math.cos(t), yy, q * Math.sin(t)), k = r * (0.88 + 0.2 * seed(i * 1.7 + sd));
    o.position.set(bx + d.x * k, by + d.y * k * 0.88, bz + d.z * k); o.lookAt(o.position.x + d.x, o.position.y + d.y + 0.35, o.position.z + d.z); o.rotateZ(seed(i + sd) * 6.3); o.rotateX((seed(i * 3 + sd) - 0.5) * 1.1); o.scale.setScalar(size * (0.75 + 0.5 * seed(i * 5 + sd))); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    c.set(cols[Math.floor(seed(i * 7 + sd) * cols.length)]).multiplyScalar(0.82 + 0.26 * (d.y * 0.5 + 0.5) + 0.12 * seed(i * 11)); im.setColorAt(i, c); } });
  g.add(im); return im;
}
export function tree(p, x, y, z, s = 1, kind = 0) {
  const g = grp(p, x, y, z), sd = Math.abs(x * 13.7 + z * 5.3); g.scale.setScalar(s); g.rotation.y = x * 7; const bark = matte(0x7a5638, { roughness: 0.95 });
  if (kind) {
    lathe(g, [[0.075, 0], [0.05, 0.12], [0.04, 0.5], [0.012, 1.3], [0, 1.34]], bark, 0, 0, 0, 12); const cols = [0x35603a, 0x3f6f40, 0x4c7f47, 0x5a8f50];
    N(8, i => { const t = i / 7, R = 0.42 * (1 - t) + 0.07, h = 0.3 * (1 - t * 0.45), y0 = 0.3 + t * 0.94, geo = new THREE.ConeGeometry(R, h, 56, 3, true), a = geo.attributes.position; for (let k = 0; k < a.count; k++) { const px = a.getX(k), py = a.getY(k), pz = a.getZ(k), r = Math.hypot(px, pz), an = Math.atan2(pz, px), f = 1 + (r / R) * (0.13 * Math.sin(an * 14 + i * 2.1) + 0.09 * Math.sin(an * 5 + i * 1.3 + sd)); a.setXYZ(k, px * f, py - (r / R) ** 2 * 0.05 * (1 + Math.sin(an * 14 + i * 2.1)), pz * f); } geo.computeVertexNormals(); mesh(g, geo, matte(cols[i % 2], { side: THREE.DoubleSide, roughness: 0.9 }), 0, y0 + 0.02, 0); });
    const n = 620, im = new THREE.InstancedMesh(leafGeo(), matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.8 }), n), o = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < n; i++) { const t = 1 - Math.sqrt(1 - seed(i * 1.3 + sd) * 0.985), tier = Math.floor(t * 8) / 8, fr = t * 8 % 1, R = 0.45 * (1 - tier) + 0.05, r = R * (1 - fr * 0.55), an = i * 2.39996; o.position.set(Math.cos(an) * r, 0.18 + tier * 0.98 + fr * 0.16, Math.sin(an) * r); o.lookAt(o.position.x * 2, o.position.y - 0.12, o.position.z * 2); o.rotateX(H); o.rotateY((seed(i) - 0.5) * 0.7); const q = 0.05 + 0.04 * (1 - t); o.scale.set(q * 0.55, q * 1.2, q); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(cols[Math.floor(seed(i * 7) * 4)]).multiplyScalar(0.85 + 0.35 * seed(i * 3))); }
    g.add(im); return g;
  }
  lathe(g, [[0.1, 0], [0.068, 0.07], [0.055, 0.2], [0.048, 0.5], [0.02, 0.8]], bark, 0, 0, 0, 14);
  const blobs = N(6, i => { const a = i * 2.4 + sd, k = i < 5 ? 0.19 : 0; return [k * Math.cos(a), 0.62 + 0.1 * (i % 3) + (i === 5 ? 0.16 : 0), k * Math.sin(a), 0.2 + 0.05 * seed(i + sd)]; });
  blobs.forEach(([a, b, c, r], i) => { if (i < 5) tube(g, [[0, 0.3, 0], [a * 0.5, b * 0.78, c * 0.5], [a, b, c]], 0.02, bark); const m = mesh(g, new THREE.IcosahedronGeometry(r * 0.9, 3), matte(0x3f6d33, { roughness: 1 }), a, b, c); m.scale.y = 0.88; });
  foliage(g, blobs, [0x5b8f42, 0x6da24e, 0x4c7f3a, 0x7bb057, 0x5a9445], 900, 0.052, sd); return g;
}
// 잔디: area = [x0, x1, z0, z1], h(x, z) = 땅 높이, skip(x, z) = true면 심지 않는다. 땅이 넓게 비어 보일 때 쓴다.
export function grass(p, area, { n = 2600, h = () => 0, skip, size = 0.11, cols = [0x7fb24f, 0x93c45e, 0x6b9e43, 0xa6cf6e] } = {}) {
  const g = new THREE.PlaneGeometry(1, 1, 1, 3), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const t = a.getY(i) + 0.5; a.setXYZ(i, a.getX(i) * 0.16 * (1 - t * 0.9), t, 0.28 * t * t); } g.computeVertexNormals();
  const im = new THREE.InstancedMesh(g, matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.85 }), n), o = new THREE.Object3D(), c = new THREE.Color(); let k = 0;
  for (let i = 0; i < n; i++) { const x = mix(area[0], area[1], seed(i * 1.37 + 0.3)), z = mix(area[2], area[3], seed(i * 2.11 + 7.7)); if (skip?.(x, z)) continue; o.position.set(x, h(x, z) - 0.01, z); o.rotation.set(0, seed(i * 3) * 6.3, 0); o.scale.setScalar(size * (0.6 + 0.8 * seed(i * 5))); o.updateMatrix(); im.setMatrixAt(k, o.matrix); im.setColorAt(k, c.set(cols[Math.floor(seed(i * 7) * cols.length)])); k++; }
  im.count = k; p.add(im); return im;
}
export const reeds = (p, x, y, z, s = 1, c = 0x7aa24b) => N(7, i => line(p, [x + (seed(i + x) - 0.5) * 0.18 * s, y, z + (seed(i + z) - 0.5) * 0.18 * s], [x + (seed(i + x + 3) - 0.5) * 0.42 * s, y + (0.18 + 0.14 * seed(i)) * s, z + (seed(i + 9) - 0.5) * 0.3 * s], matte(c), 0.012 * s));
// 바위와 자갈
const lump = (sd, q = 3) => { const g = new THREE.IcosahedronGeometry(1, q), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); const k = 1 + 0.42 * fbm(v.x * 1.7 + sd, v.y * 1.7 + v.z * 1.3 + sd) + 0.16 * fbm(v.z * 4 + sd, v.x * 4 - v.y * 3); a.setXYZ(i, v.x * k, v.y * k, v.z * k); } return g; };
export function boulder(p, x, y, z, s, c = 0x958f86, sharp = true) { const g = sharp ? lump(x * 3 + z, 1).toNonIndexed() : lump(x * 3 + z, 3); g.computeVertexNormals(); const m = mesh(p, g, matte(c, { flatShading: sharp }), x, y, z); m.scale.set(s * 1.15, s * 0.8, s); m.rotation.y = x * 5; return m; }
export const pebble = (p, x, y, z, s, c = 0xb5aa98) => { const m = ball(p, x, y, z, s * 1.2, s * 0.62, s, matte(c)); m.rotation.y = x * 9; return m; };
// 집. style: 'tile' 기와집, 'thatch' 초가집, 'flat' 양옥
export function house(p, x, y, z, s = 1, { turn = 0, style = 'house', roof = 0xb4512e } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const han = style === 'tile' || style === 'thatch', w = han ? 1.3 : 1.05;
  box(g, w, 0.62, 0.8, matte(han ? 0xf3ead8 : 0xf4e3c6), 0, 0.31, 0, 0.02);
  if (style === 'thatch') { const r = ball(g, 0, 0.6, 0, 0.86, 0.36, 0.62, matte(0xcfa65b)); r.userData.k = 1; }
  else { const sh = new THREE.Shape(), a = 0.6, b = han ? 0.42 : 0.5; sh.moveTo(-a, 0); han ? sh.quadraticCurveTo(-0.2, 0.1, 0, b) : sh.lineTo(0, b); han ? sh.quadraticCurveTo(0.2, 0.1, a, 0) : sh.lineTo(a, 0); sh.lineTo(-a, 0); const e = new THREE.ExtrudeGeometry(sh, { depth: w + 0.24, bevelEnabled: false }); const r = mesh(g, e, matte(han ? 0x4a4f55 : roof), -(w + 0.24) / 2, 0.6, 0); r.rotation.y = H; }
  if (han) for (const k of [-0.62, -0.2, 0.2, 0.62]) box(g, 0.06, 0.6, 0.05, matte(0x7b5535), k * w / 1.3, 0.31, 0.41, 0.01); else { box(g, 0.24, 0.42, 0.03, matte(0x7b5535), -0.24, 0.21, 0.41, 0.01); }
  box(g, 0.26, 0.24, 0.03, matte(han ? 0xe2d3b2 : 0x8fc3dc), han ? 0 : 0.24, 0.36, 0.41, 0.01); return g;
}
// 화산. cut이면 앞쪽을 잘라 속(마그마가 올라오는 길)이 보인다.
export function volcano(p, { R = 3.2, top = 2.7, vent = 0.42, green = false, cut = false, lava = [], lake = false, soft = 1.35 } = {}) {
  const side = r => r < vent ? top - 0.42 * (1 - (r / vent) ** 3) : top * Math.pow(Math.max(0, (R - r) / (R - vent)), soft);
  const A = 160, B = 70, pos = [], col = [], ix = [], a0 = cut ? PI : 0, span = cut ? PI : 2 * PI, yy = (r, a) => side(r) + (r < vent * 0.8 ? 0 : 0.2 * fbm(Math.cos(a) * 3 + 5, Math.sin(a) * 3 + r * 1.3) * ss(vent, vent + 0.6, r) * ss(R, R - 0.6, r) + 0.07 * Math.sin(a * 17 + 3 * fbm(r, a)) * ss(vent, vent + 0.5, r) * ss(R, R - 1, r));
  for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const a = a0 + span * i / A, r = R * j / B, y = yy(r, a), k = fbm(Math.cos(a) * r * 2.2, Math.sin(a) * r * 2.2); const c = green ? C(0x6f9c4c).lerp(C(0x4c7738), cl(0.5 + k * 2)).lerp(C(0x9a8a72), ss(vent + 0.7, vent, r)) : C(0x6e625c).lerp(C(0x4b4442), cl(0.5 + k * 2.2)).lerp(C(0x86a65b), ss(R * 0.62, R * 0.95, r)); pos.push(r * Math.cos(a), Math.max(0, y), r * Math.sin(a)); col.push(c.r, c.g, c.b); if (i < A && j < B) { const o = j * (A + 1) + i; ix.push(o, o + 1, o + A + 1, o + 1, o + A + 2, o + A + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals(); mesh(p, g, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.92 }));
  const on = (r, a) => [r * Math.cos(a), Math.max(0, yy(r, a)), r * Math.sin(a)];
  const hot = () => new THREE.MeshStandardMaterial({ color: 0xf26a1b, emissive: 0xe2430c, emissiveIntensity: 0.75, roughness: 0.45 }), core = () => new THREE.MeshBasicMaterial({ color: 0xffc446, toneMapped: false });
  for (const [a, len, w] of lava) { const q = N(26, i => { const t = i / 25, r = mix(vent * 0.5, len, t), v = on(r, a + 0.09 * Math.sin(t * 9)); v[1] += r < vent ? 0.06 : 0.035; return v; }); tube(p, q, w, hot(), { n: 90 }); tube(p, q.slice(0, 20).map(v => [v[0], v[1] + w * 0.55, v[2] + w * 0.4]), w * 0.42, core(), { n: 80 }); }
  if (lava.length || cut) mesh(p, new THREE.CircleGeometry(vent * 0.86, 40, 0, 2 * PI), hot(), 0, top - 0.17, 0).rotation.x = -H;
  if (lake) { const m = mesh(p, new THREE.CircleGeometry(vent * 0.8, 60), new THREE.MeshPhysicalMaterial({ color: 0x3a9ccc, roughness: 0.12, clearcoat: 1 }), 0, top - 0.2, 0); m.rotation.x = -H; }
  if (cut) { // 잘린 면
    const face = (pts, c, z) => { const s = new THREE.Shape(pts.map(q => new THREE.Vector2(...q))); return mesh(p, new THREE.ShapeGeometry(s, 24), c.isMaterial ? c : matte(c), 0, 0, z); };
    const prof = k => N(61, i => { const x = -R + 2 * R * i / 60; return [x * (1), Math.max(0, side(Math.abs(x)) * k)]; });
    [[1, 0x8a7a70], [0.8, 0xa6927f], [0.6, 0x7d6c62], [0.4, 0xb39c84], [0.2, 0x8a7668]].forEach(([k, c], i) => face(prof(k), c, 0.004 * (i + 1)));
    box(p, 2 * R, 2.1, 0.02, matte(0x9c8069), 0, -1.05, 0, 0.005); box(p, 2 * R, 0.09, 0.03, matte(0xc4a684), 0, -0.55, 0.004, 0.005); box(p, 2 * R, 2.1, R, matte(0x8a6d55), 0, -1.05, -R / 2 - 0.02, 0.01);
    const mg = face([[-0.13, top - 0.3], [0.13, top - 0.3], [0.17, 0.4], [0.24, -0.6], [0.5, -1.0], [1.25, -1.25], [1.45, -1.6], [0.9, -1.92], [-0.8, -1.94], [-1.4, -1.65], [-1.2, -1.24], [-0.5, -1.0], [-0.24, -0.6], [-0.17, 0.4]], hot(), 0.035); mg.userData.noShadow = true;
    const c2 = face([[-0.05, top - 0.4], [0.05, top - 0.4], [0.07, 0.4], [0.1, -0.7], [0.3, -1.15], [0.95, -1.4], [1.05, -1.6], [0.6, -1.78], [-0.6, -1.78], [-1.0, -1.6], [-0.9, -1.4], [-0.3, -1.15], [-0.1, -0.7], [-0.07, 0.4]], core(), 0.05); c2.userData.noShadow = true; }
  return { on, top, side };
}
// 솟아오르는 화산재 구름
export function plume(p, x, y, z, s = 1, { lean = 0.5, n = 46, dark = 0x6f6a68 } = {}) { for (let i = 0; i < n; i++) { const f = i / (n - 1), a = i * 2.4, r = (0.12 + 0.95 * f ** 1.3) * s; const c = C(dark).lerp(C(0xc9c5c0), cl(f * 0.6 + 0.4 * seed(i))); cloud(p, x + lean * f * f * 1.6 * s + Math.cos(a) * r * 0.55, y + f * 2.5 * s, z + Math.sin(a) * r * 0.3 + 0.01 * i, (0.7 + 1.35 * f) * s, 0.62, c.getHex()); } }
export const bombs = (p, x, y, z, n = 16, s = 1) => N(n, i => { const a = PI * (0.08 + 0.84 * seed(i + 5)), r = (0.7 + 1.4 * seed(i + 21)) * s; const m = boulder(p, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.95, z + 0.5 + (seed(i) - 0.5), 0.05 + 0.06 * seed(i + 2), i % 3 ? 0x4a403c : 0xd9551c); return m; });
// 암석 표본. 무늬는 캔버스에 그려 입힌다.
const texCache = {};
export function rockTex(kind) {
  if (texCache[kind]) return texCache[kind]; const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'); let s = 3; const R = () => hash(s++, 1.7);
  const poly = (x, y, r) => { const n = 5 + Math.floor(R() * 3); g.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + R() * 0.5, q = r * (0.6 + R() * 0.5); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); };
  if (kind === 'granite') { g.fillStyle = '#d9d3ca'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 9000; i++) { const k = R(); g.fillStyle = k < 0.45 ? (R() < 0.6 ? '#ece6dc' : '#e2cfc3') : k < 0.85 ? '#bab7b1' : '#6b6762'; poly(R() * 1024, R() * 512, 3 + R() * 5); } }
  else if (kind === 'basaltL') { g.fillStyle = '#8b8783'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 9000; i++) { g.fillStyle = R() < 0.6 ? 'rgba(50,48,48,.35)' : 'rgba(205,200,195,.3)'; poly(R() * 1024, R() * 512, 1 + R() * 3); } }
  else { g.fillStyle = '#4b494a'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 26000; i++) { g.fillStyle = R() < 0.5 ? 'rgba(20,20,22,.28)' : 'rgba(150,147,145,.2)'; g.fillRect(R() * 1024, R() * 512, 2, 2); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return texCache[kind] = t;
}
export const rockMat = (kind, rep = 1) => { const t = rockTex(kind).clone(); t.repeat.set(rep, rep); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: kind === 'granite' ? 0.62 : 0.92 }); };
export function specimen(p, kind, x, y, z, s = 1, sd = 3) {
  const gr = kind === 'granite', geo = new THREE.SphereGeometry(1, gr ? 820 : 200, gr ? 520 : 120), a = geo.attributes.position, col = [], v = new THREE.Vector3(), holes = kind === 'basalt' ? N(210, i => { const yy = seed(i * 5 + 1) * 2 - 1, r = Math.sqrt(1 - yy * yy); return [r * Math.cos(i * 2.399), yy, r * Math.sin(i * 2.399), 0.03 + 0.075 * seed(i + 0.4) ** 1.8]; }) : [];
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const l = 1 / (Math.abs(v.x) ** 3.6 + Math.abs(v.y) ** 3.6 + Math.abs(v.z) ** 3.6) ** (1 / 3.6); let pit = 0; for (const [q, w, e, r] of holes) { const d2 = (v.x - q) ** 2 + (v.y - w) ** 2 + (v.z - e) ** 2; if (d2 < r * r) pit = Math.max(pit, Math.sqrt(1 - d2 / (r * r)) * r); } const k = 0.93 * l + 0.34 * fbm(v.x * 1.5 + sd, v.y * 1.5 + v.z * 1.1) + 0.12 * fbm(v.z * 4 + sd, v.x * 4 + v.y * 3) - 1.3 * pit, b = cl(1.02 - 8 * pit); a.setXYZ(i, v.x * k * 1.2, Math.max(-0.72, v.y * k * 0.86), v.z * k); if (!gr) col.push(b, b, b); else { const q = 11, X = v.x * 1.2 * q, Y = v.y * 0.86 * q, Z = v.z * q; let best = 9, id = 0; for (let e = -1; e <= 1; e++) for (let f = -1; f <= 1; f++) for (let m = -1; m <= 1; m++) { const a1 = Math.floor(X) + e, b1 = Math.floor(Y) + f, c1 = Math.floor(Z) + m, k1 = hash(a1 + b1 * 17, c1 + b1 * 31), k2 = hash(a1 * 3 + 5, c1 + b1 * 13), k3 = hash(a1 + 9 * c1, b1 * 5 + 2), d2 = (a1 + k1 - X) ** 2 + (b1 + k2 - Y) ** 2 + (c1 + k3 - Z) ** 2; if (d2 < best) { best = d2; id = hash(a1 + 3 * b1, c1 * 7 + b1); } } const c = C(id < 0.34 ? 0xf3ede3 : id < 0.52 ? 0xe9cdbd : id < 0.88 ? 0xb3b0aa : 0x35322f).multiplyScalar(0.93 + 0.14 * hash(i, 3)); col.push(c.r, c.g, c.b); } }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); const mt = gr ? matte(0xffffff, { roughness: 0.55 }) : rockMat(kind); mt.vertexColors = true; const m = mesh(p, geo, mt, x, y + 0.72 * s, z); m.scale.setScalar(s); return m;
}
// 어린이. 관절 자리로 자세를 만든다. j: 손·발·무릎 자리
export function child(p, x, z, { turn = 0, shirt = 0x2f6b4a, hair = 0x3a2b22, hip = [0, 0.95, 0], chest = [0, 1.62, 0], head = [0, 2.2, 0.05], hands = [[-0.5, 1.0, 0.1], [0.5, 1.0, 0.1]], elbows, feet = [[-0.2, 0.08, 0.05], [0.2, 0.08, 0.05]], knees, bag = false, tilt = 0 } = {}) {
  const g = grp(p, x, 0, z), v = (a, b, t, o = [0, 0, 0]) => a.map((q, i) => q + (b[i] - q) * t + o[i]); g.rotation.y = turn;
  const skin = matte(0xf2c9a2, { roughness: 0.62 }), top = matte(shirt, { roughness: 0.86 }), dark = matte(C(shirt).multiplyScalar(0.72), { roughness: 0.86 }), pants = matte(0x46536b, { roughness: 0.88 }), sole = matte(0x5a6270), V = q => new THREE.Vector3(...q);
  const aim = (m, a, b) => { m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(b).sub(V(a)).normalize()); return m; };
  // 윗옷: 어깨에서 허리로 이어지는 몸통, 깃, 밑단
  const low = v(hip, chest, 0.02); tube(g, [low, v(hip, chest, 0.5, [0, 0, 0.01]), chest], 0.292, top, { n: 40 }); ball(g, ...chest, 0.325, 0.27, 0.28, top); const hem = grp(g, ...low); aim(hem, hip, chest); torus(hem, 0.283, 0.024, dark, 0, 0, 0).rotation.x = H;
  ball(g, hip[0], hip[1] - 0.05, hip[2], 0.272, 0.24, 0.262, pants);
  tube(g, [v(chest, head, 0.3), v(chest, head, 0.62)], 0.12, skin); const nk = grp(g, ...v(chest, head, 0.42)); aim(nk, chest, head); torus(nk, 0.135, 0.034, dark, 0, 0, 0).rotation.x = H;
  [-1, 1].forEach((s, i) => {
    const sh = [chest[0] + 0.27 * s, chest[1] + 0.07, chest[2]], hp = [hip[0] + 0.14 * s, hip[1] - 0.05, hip[2]], h = hands[i], f = feet[i], e = elbows?.[i] || v(sh, h, 0.5, [0.08 * s, -0.04, 0]), k = knees?.[i] || v(hp, f, 0.5, [0, 0, 0.05]);
    const wr = v(e, h, 0.78), an = v(k, f, 0.8); ball(g, ...sh, 0.115, 0.115, 0.115, top);
    tube(g, [sh, e, wr], 0.096, top, { n: 40 }); const cf = grp(g, ...wr); aim(cf, e, h); torus(cf, 0.086, 0.022, dark, 0, 0, 0).rotation.x = H; tube(g, [wr, h], 0.062, skin);
    const hd = grp(g, ...h); aim(hd, e, h); ball(hd, 0, 0, 0, 0.088, 0.108, 0.07, skin); ball(hd, 0, 0.085, 0.012, 0.076, 0.062, 0.058, skin); const th = ball(hd, -0.075 * s, 0.03, 0.045, 0.034, 0.068, 0.034, skin); th.rotation.z = 0.5 * s;
    tube(g, [hp, k, an], 0.128, pants, { n: 40 }); const pc = grp(g, ...an); aim(pc, k, f); torus(pc, 0.112, 0.022, matte(0x39455a), 0, 0, 0).rotation.x = H; tube(g, [an, f], 0.07, matte(0xf5f3ee));
    const ft = ball(g, f[0], f[1] + 0.015, f[2] + 0.085, 0.118, 0.098, 0.215, paint(0xf4f1ea)); ft.userData.k = 1; const so = ball(g, f[0], f[1] - 0.045, f[2] + 0.09, 0.126, 0.042, 0.228, sole); so.userData.k = 1; ball(g, f[0], f[1] + 0.02, f[2] + 0.21, 0.092, 0.07, 0.09, paint(shirt)).userData.k = 1;
  });
  // 머리: 앞머리와 옆머리 선이 있는 머리카락, 귀, 눈썹, 눈, 코, 입
  const hd = grp(g, ...head); hd.rotation.x = tilt; ball(hd, 0, 0, 0, 0.395, 0.415, 0.385, skin);
  const hg = new THREE.SphereGeometry(1, 120, 40), pa = hg.attributes.position, uv = hg.attributes.uv;
  for (let i = 0; i < pa.count; i++) {
    const az = uv.getX(i) * 2 * PI, t = 1 - uv.getY(i), fr = Math.cos(az), sd = Math.sin(az), wave = 0.05 * Math.sin(az * 9 + 0.6) + 0.03 * Math.sin(az * 17);
    const lim = fr > 0.62 ? 1.02 + wave - 0.16 * Math.exp(-(((az > PI ? az - 2 * PI : az) - 0.32) ** 2) / 0.012) : fr > 0.12 ? mix(1.72, 1.04 + wave, ss(0.12, 0.62, fr)) : fr > -0.25 ? mix(1.95, 1.72, ss(-0.25, 0.12, fr)) + wave * 0.4 : 2.12 + wave * 0.5;
    const th = Math.min(1, t / 0.94) * lim, edge = t > 0.94 ? (t - 0.94) / 0.06 : 0, lock = 0.012 * Math.sin(az * 23 + 5 * th) * Math.min(1, th * 1.4) + 0.01 * Math.sin(az * 11 + 2), r = (0.452 + lock) * (1 - edge * 0.14) + 0.018 * Math.exp(-((th - 0.75) ** 2) * 5);
    pa.setXYZ(i, Math.sin(th) * sd * r * 0.985, Math.cos(th) * r * 1.02 + 0.012, Math.sin(th) * fr * r * 0.975 - 0.012);
  }
  hg.computeVertexNormals(); mesh(hd, hg, matte(hair, { roughness: 0.52, side: THREE.DoubleSide }), 0, 0, 0);
  for (const s of [-1, 1]) {
    ball(hd, 0.392 * s, -0.045, 0.03, 0.05, 0.088, 0.062, skin); ball(hd, 0.41 * s, -0.045, 0.045, 0.034, 0.055, 0.04, matte(0xe0a982));
    ball(hd, 0.142 * s, -0.035, 0.352, 0.042, 0.056, 0.026, matte(0x2a211e, { roughness: 0.25 })); ball(hd, 0.142 * s + 0.014, -0.014, 0.376, 0.013, 0.015, 0.008, matte(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.6 }));
    tube(hd, [[0.085 * s, 0.062, 0.375], [0.145 * s, 0.08, 0.362], [0.205 * s, 0.064, 0.335]], 0.012, matte(C(hair).multiplyScalar(0.9))); ball(hd, 0.235 * s, -0.135, 0.292, 0.062, 0.036, 0.024, matte(0xf0a98e));
  }
  ball(hd, 0, -0.085, 0.388, 0.03, 0.026, 0.028, matte(0xe9b48d)); tube(hd, [[-0.075, -0.178, 0.35], [-0.035, -0.2, 0.36], [0.035, -0.2, 0.36], [0.075, -0.178, 0.35]], 0.012, matte(0x8f4638));
  if (bag) { const b = grp(g, head[0], head[1] + 0.5, head[2]); box(b, 0.95, 0.28, 0.72, paint(0xd9a441), 0, 0, 0, 0.12); box(b, 0.5, 0.05, 0.4, paint(0xb98330), 0, 0.15, 0, 0.02); } return g;
}
