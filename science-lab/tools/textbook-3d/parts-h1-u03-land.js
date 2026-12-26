// 고1 통합과학1 3단원 3D 부품 3: 지구, 지표의 물과 바람, 해안, 갯벌, 산불, 해일, 뿌리, 모둠 책상
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, cloud } from './parts-water.js';
import { N, cl, ss, mix, fbm, noise, land, tree, grass, boulder, pebble, house, reeds } from './parts-land.js';
import * as M from './parts-m21-u02-geo.js';
import { bird } from './parts-s32-u02.js';
import { hand } from './parts-m32-u03.js';
import { C, V, quiet, basic, canvasTex, sky, gull, drape, foamLine } from './parts-h1-u03-geo.js';
import { band, slabXY, curve, seam } from './parts-h1-u03-plate.js';
const PI = Math.PI, H = PI / 2, { sin, cos, exp, abs, max, min, hypot, sqrt, pow, atan2, floor } = Math;
const span = (a, b, n, f) => N(n + 1, i => f(a + (b - a) * i / n));
const vc = (o = {}) => matte(0xffffff, { vertexColors: true, roughness: 0.9, ...o });

// ── 지구(4분의 1을 잘라 낸 모습). 색은 중등 2-1 지구 그림과 같다
export function cutEarth(p, R0 = 2.4) {
  const map = M.texOf(M.driftTex(0)); map.wrapS = THREE.RepeatWrapping;
  const start = PI * 0.75, len = PI * 1.5, sg = new THREE.SphereGeometry(R0, 200, 130, start, len), uv = sg.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, (start + uv.getX(i) * len) / (2 * PI) - 0.04);
  mesh(p, sg, new THREE.MeshStandardMaterial({ map, roughness: 0.6 }));
  const face = M.layerFace(2048), fm = new THREE.MeshStandardMaterial({ map: face, roughness: 0.75, emissive: 0xffffff, emissiveMap: face, emissiveIntensity: 0.14, side: THREE.DoubleSide });
  for (const a of [-PI / 4, -3 * PI / 4]) { const q = mesh(p, new THREE.CircleGeometry(R0, 160, -H, PI), fm); q.rotation.y = a; q.userData.noShadow = true; }
  const d = [Math.SQRT1_2, Math.SQRT1_2], at = (r, e) => [d[0] * r * R0 * cos(e), r * R0 * sin(e), d[1] * r * R0 * cos(e)];
  return { crust: at(0.99, 0.62), mantle: at(0.76, 0.34), outer: at(0.37, 0.18), inner: at(0.11, -0.35), center: [0, 0, 0], surface: at(1, 0.95), axis: [0, 0, 0], top: [0, R0, 0] };
}
// ── 대기로 둘러싸인 지구
export function globeAtmo(p, R = 2.2) {
  const map = M.texOf(M.driftTex(0)); map.wrapS = THREE.RepeatWrapping;
  const q = mesh(p, new THREE.SphereGeometry(R, 200, 130), new THREE.MeshStandardMaterial({ map, roughness: 0.6 })); q.rotation.y = -1.9; q.rotation.x = 0.25;
  const cv = canvasTex(1024, 512, (g, W, Hh) => { for (let i = 0; i < 260; i++) { const y = Hh * (0.12 + 0.76 * seed(i + 3)), x0 = W * seed(i), r = 10 + 42 * seed(i * 5); for (const x of [x0 - W, x0, x0 + W]) { const grd = g.createRadialGradient(x, y, 1, x, y, r); grd.addColorStop(0, 'rgba(255,255,255,.55)'); grd.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = grd; g.save(); g.translate(x, y); g.scale(2.6, 0.7); g.translate(-x, -y); g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fill(); g.restore(); } } });
  const cm = quiet(mesh(p, new THREE.SphereGeometry(R * 1.012, 120, 80), new THREE.MeshStandardMaterial({ map: cv, transparent: true, opacity: 0.92, depthWrite: false, roughness: 1 }))); cm.rotation.y = -1.9; cm.rotation.x = 0.25;
  const halo = canvasTex(1024, 1024, (g, W) => { const c = W / 2, rr = c / 1.2; const grd = g.createRadialGradient(c, c, rr * 0.9, c, c, c); grd.addColorStop(0, 'rgba(150,205,250,0)'); grd.addColorStop(0.3, 'rgba(120,190,250,.85)'); grd.addColorStop(0.62, 'rgba(150,208,252,.5)'); grd.addColorStop(1, 'rgba(180,222,255,0)'); g.fillStyle = grd; g.fillRect(0, 0, W, W); });
  quiet(mesh(p, new THREE.PlaneGeometry(R * 2.4, R * 2.4), new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, toneMapped: false }), 0, 0, 0.001));
  return { center: [0, 0, 0], surface: [R * 0.72, R * 0.7, 0], atmosphere: [R * 0.76, R * 0.76, 0], top: [0, R * 1.1, 0], bottom: [0, -R, 0], left: [-R, 0, 0], right: [R, 0, 0] };
}

// ── 뉴턴의 대포: 둥근 지구와 과장한 산, 산꼭대기의 대포
export function cannonEarth(p) {
  const R = 2.1, Hm = 0.85;
  const map = M.texOf(M.driftTex(0)); map.wrapS = THREE.RepeatWrapping;
  const e = mesh(p, new THREE.SphereGeometry(R, 200, 130), new THREE.MeshStandardMaterial({ map, roughness: 0.6 })); e.rotation.y = -1.9; e.rotation.x = 0.2;
  const g = new THREE.CylinderGeometry(0.12, 0.62, Hm, 72, 24, false), a = g.attributes.position, cs = [];
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), t = y / Hm + 0.5, ang = atan2(x, z), k = 1 + (0.3 * fbm(ang * 3, t * 4) + 0.16 * abs(sin(ang * 5 + t * 3))) * (1 - t); const X = x * k * (1 + 0.5 * pow(1 - t, 3)), Z = z * k * (1 + 0.5 * pow(1 - t, 3)), drop = R - sqrt(max(0, R * R - X * X - Z * Z)); a.setXYZ(i, X, y - drop * (1 - t) - 0.02 * (1 - t), Z); const c = C(0x56813c).lerp(C(0x8a7560), ss(0.18, 0.5, t + 0.3 * fbm(ang * 4, t * 5))).lerp(C(0x665a52), cl(fbm(ang * 7, t * 6) * 2.4)).lerp(C(0xf7f9fb), ss(0.72, 0.86, t + 0.3 * fbm(ang * 4 + 2, t * 3))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.computeVertexNormals(); mesh(p, g, vc(), 0, R + Hm / 2 - 0.09, 0);
  const top = R + Hm - 0.09;
  const c = grp(p, 0, top, 0); c.scale.setScalar(1.15);
  const wood = matte(0xa8723f), iron = paint(0x2e3236, { roughness: 0.35, metalness: 0.4 });
  for (const z of [-0.085, 0.085]) { box(c, 0.3, 0.07, 0.03, wood, -0.03, 0.08, z, 0.008); const w = grp(c, -0.01, 0.085, z * 1.45); torus(w, 0.075, 0.017, matte(0x6b4526), 0, 0, 0); for (let i = 0; i < 6; i++) line(w, [0, 0, 0], [0.075 * cos(i * PI / 3), 0.075 * sin(i * PI / 3), 0], wood, 0.008); ball(w, 0, 0, 0, 0.022, 0.022, 0.022, iron); }
  const b = grp(c, -0.04, 0.17, 0); b.rotation.z = -H;
  lathe(b, [[0, -0.14], [0.03, -0.135], [0.02, -0.11], [0.07, -0.1], [0.072, -0.04], [0.062, 0.06], [0.052, 0.24], [0.062, 0.255], [0.062, 0.285], [0.036, 0.29], [0.033, 0.2]], iron, 0, 0, 0, 40);
  for (const y of [-0.085, 0.02, 0.14]) torus(b, y < 0 ? 0.074 : y < 0.1 ? 0.067 : 0.06, 0.008, metal(0x8a8f96), 0, y, 0).rotation.x = H;
  return { center: [0, 0, 0], muzzle: [(-0.04 + 0.29) * 1.15, top + 0.17 * 1.15, 0], mountain: [-0.3, R + 0.3, 0.4], top: [0, top, 0], surfaceRight: [R, 0, 0], surfaceBottom: [0, -R, 0], surfaceLeft: [-R, 0, 0] };
}

// 지형 앞면을 흙·지하수·암반 단면으로 덮는다
const soilTex = (key, base, specks) => canvasTex(512, 512, (g, W) => { g.fillStyle = base; g.fillRect(0, 0, W, W); let s = key * 31 + 5; for (const [col, n, r0, r1] of specks) { g.fillStyle = col; for (let i = 0; i < n; i++) { const x = seed(s++) * W, y = seed(s++) * W, r = r0 + (r1 - r0) * seed(s++); g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0, 0, 2 * PI); g.fill(); } } }, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, repeat: new THREE.Vector2(0.6, 0.6) });
const soilMat = (...a) => new THREE.MeshStandardMaterial({ map: soilTex(...a), roughness: 0.9 });

// ── 물의 순환 풍경: 바다(왼쪽), 산·강·숲(오른쪽), 비구름, 앞면 지하 단면
export function waterLand(p) {
  sky(p, [[0, '#7cb8e8'], [0.6, '#cfe8f7'], [1, '#e6f3f8']]);
  const W = 16, Dp = 9, base = -2.0, coast = z => -1.55 + 0.45 * sin(z * 0.8) - 0.12 * z;
  const riverZ = x => 1.55 * exp(-(((x + 1.0) / 2.2) ** 2)) + 0.55 * sin(x * 1.5) - 0.4;
  const h = (x, z) => {
    const s = x - coast(z);
    if (s < 0) return max(-0.85, s * 0.36);
    const hill = min(0.9, s * 0.16), m1 = 3.3 * exp(-(pow(abs(x - 4.7) / 1.8, 1.7) + pow(abs(z + 2.6) / 2.0, 2))), m2 = 2.0 * exp(-(pow(abs(x - 7.2) / 1.5, 1.7) + pow(abs(z + 0.6) / 1.9, 2))), m3 = 1.5 * exp(-(pow(abs(x - 2.4) / 1.2, 1.8) + pow(abs(z + 3.6) / 1.4, 2)));
    const m = m1 + m2 + m3, rough = m > 0.3 ? 0.5 * abs(fbm(x * 1.7, z * 1.7)) * min(1, m - 0.3) + 0.12 * fbm(x * 5, z * 5) : 0;
    const d = abs(z - riverZ(x)), cut = x < 4.4 ? 0.22 * exp(-((d / 0.32) ** 2)) * min(1, s) : 0;
    return max(0.03 * min(1, s * 4), hill + m + rough + 0.05 * fbm(x * 2, z * 2) - cut) + 0.02;
  };
  land(p, { w: W, d: Dp, n: 420, h, base, layers: [0x8a5a35, 0x9b6a40], color: (x, z, y, sl) => {
    let c = C(0x6e9a45).lerp(C(0x99bd5c), cl(0.5 + 2.2 * fbm(x * 1.3, z * 1.3))).lerp(C(0x4d7a36), cl(fbm(x * 2.8 + 4, z * 2.8) * 2.4));
    if (x - coast(z) < 0.38) c = C(0xe6cb97).lerp(C(0xc9ac7a), cl(0.5 + 2 * fbm(x * 4, z * 4)));
    if (y < 0) c = C(0xc4ad84).lerp(C(0x6f7f74), cl(-y * 2.4));
    return c.lerp(C(0x8d8278), cl((sl - 0.75) * 1.6 + (y - 1.9) * 1.2)).lerp(C(0xf6f8fa), ss(2.75, 3.1, y + 0.6 * fbm(x * 3, z * 3))); },
    water: (x, z) => (x - coast(z) < 0.12 ? 0 : -9),
    wcolor: (x, z, dep) => C(0x2d86ba).lerp(C(0x56abd0), cl(0.5 + 2 * fbm(x * 0.7, z * 2.2))).lerp(C(0xb9e6ea), cl(1 - dep * 3.5)).lerp(C(0xffffff), cl((noise(x * 4, z * 10) - 0.72) * 2.6) + ss(0.07, 0.015, dep)) });
  const riverCol = (t, u, x, z) => C(0x49a9d8).lerp(C(0x2c84ba), cl(0.5 + 3 * fbm(x * 6, z * 9))).lerp(C(0xcdeef5), ss(0.66, 0.95, abs(u))).lerp(C(0xffffff), ss(0.5, 0.0, t) * cl((noise(x * 9, z * 14) - 0.6) * 3));
  const pts = span(4.2, coast(riverZ(-1.55)) - 0.1, 30, x => [x, riverZ(x)]);
  drape(p, pts, (x, z) => max(0, h(x, z)), t => 0.07 + 0.2 * t, riverCol, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.1, side: THREE.DoubleSide }), { lift: 0.03, dome: 0.01, n: 220 });
  for (let i = 0; i < 420; i++) { const x = -0.6 + seed(i + 11) * 8.4, z = -4.2 + seed(i + 12) * 8.2, y = h(x, z), s = x - coast(z); if (s < 0.8 || y > 2.1 || abs(z - riverZ(x)) < 0.42) continue; const clump = fbm(x * 0.9 + 2, z * 0.9); if (clump < -0.02 && seed(i) > 0.12) continue; tree(p, x, y - 0.04, z, 0.3 + 0.24 * seed(i + 13), (y > 0.9 || clump > 0.12) ? 1 : 0); }
  grass(p, [-1.2, 8, -4, Dp / 2], { n: 3500, h, size: 0.1, skip: (x, z) => x - coast(z) < 0.5 || h(x, z) > 1.7 || abs(z - riverZ(x)) < 0.3 });
  for (let i = 0; i < 60; i++) { const x = 0 + seed(i + 51) * 6, z = riverZ(x) + (seed(i + 52) - 0.5) * 0.8; if (abs(z - riverZ(x)) < 0.22 || x - coast(z) < 0.1) continue; pebble(p, x, h(x, z), z, 0.03 + 0.06 * seed(i + 53), 0x9a9288); }
  const zf = Dp / 2, top = x => h(x, zf) - 0.012, table = x => min(top(x) - 0.12, -0.12 + 0.11 * max(0, x - coast(zf)));
  const xs = coast(zf);
  band(p, -W / 2, W / 2, top, () => base, soilMat(1, '#a9784d', [['#8a5f3a', 700, 2, 7], ['#c79a6b', 500, 2, 6], ['#6e4a2e', 200, 1, 4]]), 0.03, zf + 0.02, 260);
  band(p, xs, W / 2, table, () => base + 0.62, soilMat(2, '#7f93a0', [['#5fa9d6', 500, 3, 8], ['#b9a488', 420, 3, 9], ['#8d7b66', 260, 2, 6]]), 0.03, zf + 0.028, 200);
  band(p, -W / 2, W / 2, x => min(top(x) - 0.2, base + 0.62 + 0.08 * sin(x * 1.7)), () => base, soilMat(3, '#6f6a66', [['#57524e', 500, 3, 12], ['#8a847e', 400, 2, 9], ['#474240', 160, 2, 5]]), 0.03, zf + 0.036, 200);
  seam(p, span(xs, W / 2, 120, x => [x, table(x)]), 0.02, 0x3f86b8, zf + 0.055);
  band(p, xs - 0.1, W / 2, top, x => top(x) - 0.11, soilMat(4, '#5d432c', [['#43301f', 400, 2, 6], ['#7d5a3a', 300, 2, 5]]), 0.03, zf + 0.044, 200);
  const cloudAt = (x, y, z, s, grey) => { cloud(p, x - s * 0.45, y - s * 0.05, z, s * 0.8, 0.95, 0xffffff); cloud(p, x + s * 0.2, y + s * 0.14, z + 0.05, s, 0.95, 0xffffff); cloud(p, x + s * 0.75, y - s * 0.08, z + 0.1, s * 0.7, 0.95, 0xffffff); if (grey) for (let i = 0; i < 9; i++) cloud(p, x - s * 0.75 + i * s * 0.2, y - s * 0.3 + 0.04 * sin(i * 2), z + 0.3 + 0.01 * i, s * 0.7, 0.55, 0x8d9caa); };
  cloudAt(-4.5, 4.0, -1.5, 1.35, false); cloudAt(0.0, 4.35, -2.2, 0.85, false); cloudAt(3.7, 4.15, -0.8, 1.7, true);
  const drop = matte(0x3f8fc8, { transparent: true, opacity: 0.72 });
  for (let i = 0; i < 150; i++) { const x = 2.35 + seed(i + 61) * 2.9, z = -1.6 + seed(i + 62) * 1.6, yb = max(1.0, h(x - 0.2, z) + 0.15), y = yb + seed(i + 63) * max(0.1, 3.45 - yb); quiet(line(p, [x, y, z], [x - 0.07, y - 0.27, z], drop, 0.011)); }
  return { sea: [-4.4, 0.02, 1.2], cloudSea: [-4.5, 4.0, -1.5], cloudLand: [3.7, 4.15, -0.8], rain: [3.8, 2.8, -0.8], mountain: [4.7, h(4.7, -2.6) - 0.3, -2.4], river: [1.0, h(1.0, riverZ(1.0)) + 0.05, riverZ(1.0)], forest: [2.2, h(2.2, 1.6) + 0.5, 1.6], ground: [3.4, -0.5, zf], groundwater: [2.0, table(2.0) - 0.4, zf + 0.06], coast: [coast(1.5), 0.05, 1.5], seaFront: [-4.5, -0.3, zf] };
}

// ── 파도가 모래를 옮기는 해안
export function coastWave(p) {
  sky(p, [[0, '#85bfe9'], [0.45, '#d5ebf7'], [1, '#eef6f8']]);
  const sl = x => 0.3 * (x - 0.1), h = (x, z) => sl(x) + 0.5 * ss(1.6, 4.5, x) + 0.012 * sin(x * 14 + 2.5 * sin(z * 1.7)) * ss(-0.5, 0.6, x) + 0.05 * fbm(x * 2, z * 2);
  const edge = z => 0.15 + 0.28 * sin(z * 1.5) + 0.12 * sin(z * 3.7);
  const zc = x => 0.2 * sin(x);
  const surf = (x, z) => { const d = x - (-1.25 + 0.16 * sin(z * 1.8)), crest = 0.95 * exp(-((d / (d < 0 ? 0.7 : 0.17)) ** 2)) * (0.85 + 0.15 * sin(z * 2.3 + 1)); const w = x < edge(z) ? max(crest - 0.02, h(x, z) + 0.035 * ss(edge(z), edge(z) - 0.5, x)) : -9; return x < edge(z) - 0.4 ? crest + 0.035 * sin(x * 5 + z * 3) * (1 - crest) : w; };
  land(p, { w: 18, d: 13, n: 620, h, base: -2.5, layers: [0xd9bd88, 0xc9a870], color: (x, z, y) => C(0xecd29c).lerp(C(0xd7b57c), cl(0.5 + 2.4 * fbm(x * 3, z * 3))).lerp(C(0xb08c5c), ss(1.0, 0.05, x - edge(z))).lerp(C(0xf4e2b8), cl((noise(x * 22, z * 22) - 0.7) * 2)),
    water: surf,
    wcolor: (x, z, dep) => { const d = x - (-1.25 + 0.16 * sin(z * 1.8)), lace = cl((noise(x * 7, z * 7) + noise(x * 17, z * 17) - 0.8) * 2.4), sandy = ss(-0.5, 0.5, x); return C(0x1f7fae).lerp(C(0x5fc0c6), cl(1 - dep * 1.4)).lerp(C(0x2a9ab8), cl(0.5 + 2 * fbm(x * 2, z * 2)) * 0.5).lerp(C(0xc9b88c), sandy * 0.75).lerp(C(0xffffff), cl(exp(-(((d - 0.05) / 0.2) ** 2)) * (0.7 + lace) + lace * ss(-1.0, 0.2, d) * 0.9 + ss(0.06, 0.01, dep))); } });
  for (let i = 0; i < 46; i++) { const z = -3.4 + i * 0.15, x = -1.18 + 0.16 * sin(z * 1.8); for (let k = 0; k < 9; k++) { const r = 0.025 + 0.05 * seed(i * 9 + k); ball(p, x + 0.3 * seed(i * 7 + k) - 0.04, 0.92 * (0.85 + 0.15 * sin(z * 2.3 + 1)) - 0.55 * seed(i * 5 + k) ** 2, z + 0.15 * seed(k + i), r, r * 0.85, r, matte(0xfafdff, { emissive: 0x8298a3, emissiveIntensity: 0.3 })); } }
  foamLine(p, span(-4, 4, 80, z => [edge(z), z]).map(([x, z]) => [x, z]), 0.012, 0.01 + 0.3 * 0.05);
  for (let i = 0; i < 420; i++) { const x = -0.2 + seed(i + 3) * 4.6, z = -3.5 + seed(i + 4) * 7.6, r = 0.012 + 0.03 * seed(i + 5) ** 3; pebble(p, x, h(x, z) + r * 0.3, z, r, [0xa8906a, 0xd8c8a4, 0x8c7a62, 0xf0e4c8][i % 4]); }
  for (const [x, z, s, sd] of [[1.4, 2.2, 0.2, 1], [2.2, -0.4, 0.15, 2], [0.95, 0.9, 0.12, 3]]) shell(p, x, h(x, z) + 0.03, z, s, sd);
  for (const [x, z, s] of [[3.6, -1.8, 0.55], [4.1, -1.2, 0.34], [2.9, -2.8, 0.3]]) boulder(p, x, h(x, z), z, s, 0x8d857a);
  grass(p, [2.6, 6, -4, 1.5], { n: 700, h, size: 0.42, cols: [0x8f9c4a, 0xb0a85c, 0x6f8a3a], skip: (x, z) => fbm(x * 1.8, z * 1.8) < 0.04 });
  return { wave: [-1.2, 0.95, 0.8], sand: [1.5, h(1.5, 1.2), 1.2], swash: [edge(0.6) - 0.1, h(edge(0.6), 0.6) + 0.06, 0.6], sea: [-2.6, 0.05, 1.5], beach: [2.6, h(2.6, 1.6), 1.6] };
}
export function shell(p, x, y, z, s, sd = 1) {
  const nu = 72, nv = 18, pos = [], cs = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, ang = PI * (0.17 + 0.66 * u), rib = abs(sin(u * PI * 11)), r = v * (1 + 0.05 * rib * v) * (0.9 + 0.1 * sin(PI * u));
    pos.push(r * cos(ang), 0.34 * sin(PI * pow(v, 0.8)) * sin(PI * cl(0.04 + 0.92 * u)) * (0.75 + 0.25 * rib) + 0.03, -r * sin(ang));
    const c = C(0xfbe6cc).lerp(C(0xd4805c), cl((1 - rib) * 0.7 + 0.25 * sin(v * 17 + sd))); cs.push(c.r, c.g, c.b);
    if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + nu + 1, o + 1, o + 1, o + nu + 1, o + nu + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.setIndex(ix); g.computeVertexNormals();
  const q = mesh(p, g, vc({ side: THREE.DoubleSide, roughness: 0.55 }), x, y, z); q.scale.setScalar(s * 1.7); q.rotation.y = sd * 1.7; box(q, 0.3, 0.07, 0.14, matte(0xe8bd9c), 0, 0.04, 0.01, 0.02); return q;
}

// ── 햇빛을 받으며 이산화 탄소를 빨아들이는 잎
export function leafShape(p, x, y, z, len, wid, { rot = 0, tilt = -0.25, fold = 0.18, c = 0x4f9a37, sd = 1 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(tilt, 0, rot);
  const nu = 80, nv = 40, pos = [], cs = [], ix = [];
  const half = u => wid * sin(PI * pow(u, 0.8)) * (1 - 0.22 * u) * (1 + 0.012 * sin(u * 70));
  const zz = (u, v) => fold * abs(v) * half(min(1, u)) - 0.24 * len * 0.3 * u * u + 0.04 * sin(u * 9 + v * 4 + sd) * abs(v);
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv * 2 - 1, X = u * len, Y = v * half(u);
    pos.push(X, Y, zz(u, v));
    const side = abs((u - abs(v) * 0.22) * 7 % 1 - 0.5), vein = max(ss(0.07, 0.01, abs(v)), ss(0.43, 0.49, side) * 0.55 * ss(0.95, 0.5, abs(v)));
    const k = C(c).lerp(C(0x7cbc49), cl(0.5 + 2.4 * fbm(X * 2.4 + sd, Y * 2.4))).lerp(C(0x2f7a2c), cl(abs(v) - 0.6)).lerp(C(0xc4dc7e), vein);
    cs.push(k.r, k.g, k.b);
    if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 1, o + 1, o + nu + 2, o + nu + 1); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); geo.setIndex(ix); geo.computeVertexNormals();
  mesh(g, geo, vc({ side: THREE.DoubleSide, roughness: 0.55 }));
  tube(g, span(0, 0.96, 30, u => [u * len, 0, zz(u, 0) + 0.012]), 0.022 * len / 3, matte(0xb9d36e), { n: 80 });
  for (let i = 1; i < 7; i++) for (const s of [-1, 1]) { const u0 = i / 7.6; tube(g, span(0, 1, 12, t => { const u = u0 + 0.19 * t, v = s * 0.82 * pow(t, 0.9); return [u * len, v * half(min(1, u)), zz(u, v) + 0.012]; }), 0.008 * len / 3, matte(0xa9c862), { n: 40 }); }
  return g;
}
export function leafSun(p) {
  sky(p, [[0, '#9ccdf0'], [0.55, '#d8eefa'], [1, '#f3f8ef']]);
  const sun = canvasTex(512, 512, (g, W) => { const c = W / 2, grd = g.createRadialGradient(c, c, 10, c, c, c); grd.addColorStop(0, 'rgba(255,250,214,1)'); grd.addColorStop(0.26, 'rgba(255,224,110,1)'); grd.addColorStop(0.29, 'rgba(255,214,90,.55)'); grd.addColorStop(1, 'rgba(255,230,150,0)'); g.fillStyle = grd; g.fillRect(0, 0, W, W); });
  quiet(mesh(p, new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: sun, transparent: true, toneMapped: false, depthWrite: false }), -2.5, 3.6, -2));
  const bark = matte(0x8a6040, { roughness: 0.95 });
  tube(p, [[3.8, -0.6, 0], [2.5, 0.1, 0], [1.7, 0.85, 0], [1.2, 1.9, -0.1], [1.0, 3.2, -0.2], [1.25, 4.4, -0.3], [1.7, 5.6, -0.35]], 0.13, bark, { n: 80 });
  tube(p, [[1.7, 0.85, 0], [1.35, 0.95, 0.05], [0.95, 1.05, 0.1]], 0.055, matte(0x6f8a3a));
  leafShape(p, 0.98, 1.05, 0.1, 3.9, 1.35, { rot: PI - 0.07, tilt: -0.5, sd: 2 });
  tube(p, [[1.2, 2.0, -0.1], [1.55, 2.3, 0]], 0.04, matte(0x6f8a3a)); leafShape(p, 1.55, 2.3, 0, 1.9, 0.72, { rot: 0.45, tilt: -0.3, sd: 5, c: 0x468c31 });
  tube(p, [[1.02, 3.2, -0.2], [0.75, 3.45, -0.2]], 0.035, matte(0x6f8a3a)); leafShape(p, 0.75, 3.45, -0.2, 1.45, 0.55, { rot: PI - 0.65, tilt: -0.2, sd: 7, c: 0x5aa63c });
  tube(p, [[2.4, 0.18, 0], [2.65, 0.55, 0.15]], 0.04, matte(0x6f8a3a)); leafShape(p, 2.65, 0.55, 0.15, 1.5, 0.6, { rot: 0.15, tilt: -0.55, sd: 9, c: 0x3f8a2e });
  for (let i = 0; i < 26; i++) { const x = -4 + seed(i + 5) * 8.4, y = -0.4 + seed(i + 6) * 0.5; leafShape(p, x, y - 0.6, -3 - seed(i), 1.2 + seed(i + 7), 0.45, { rot: 0.4 + 2.3 * seed(i + 8), sd: i, c: 0x6f9a52 }); }
  return { sun: [-2.5, 3.6, -2], leaf: [-1.1, 1.25, 0.3], stem: [1.3, 1.7, 0], air: [-2.7, 1.9, 0.5] };
}

// ── 사막의 흙먼지가 바람에 날려 바다로
export function dustSea(p) {
  sky(p, [[0, '#8fc3ea'], [0.55, '#e6ead9'], [1, '#f2e7cf']]);
  const coast = z => 2.0 + 0.7 * sin(z * 0.7) - 0.15 * z;
  const dune = (x, z, cx, cz, w, ht, sk) => { const dx = x - cx - 0.35 * (z - cz), dz = z - cz; const u = dx / (dx < 0 ? w : w * sk); return ht * exp(-(dz * dz) / 3.5) * max(0, 1 - u * u) ** 1.4; };
  const h = (x, z) => { const s = coast(z) - x; if (s < 0) return max(-0.7, s * 0.3); return min(1, s * 0.3) * (0.1 + dune(x, z, -6.2, -2.5, 2.6, 1.5, 0.45) + dune(x, z, -2.6, -4.2, 2.4, 1.3, 0.5) + dune(x, z, -3.8, 0.6, 2.2, 0.85, 0.42) + dune(x, z, -7.0, 2.2, 2.4, 0.9, 0.5) + dune(x, z, -0.8, -1.2, 1.6, 0.55, 0.45) + 0.1 * fbm(x * 0.8, z * 0.8) + 0.014 * sin(x * 11 + z * 4 + 3 * fbm(x, z))); };
  land(p, { w: 22, d: 12, n: 560, h, base: -2.2, layers: [0xd9b06a, 0xc49a5a], color: (x, z, y) => coast(z) - x < 0 ? C(0xbfa77a).lerp(C(0x4a7480), cl(-y * 2)) : C(0xe8bd72).lerp(C(0xf4d593), cl(0.5 + 2.2 * fbm(x * 0.8, z * 0.8))).lerp(C(0xcf9a55), cl(fbm(x * 2 + 3, z * 2) * 2.2)),
    water: (x, z) => (coast(z) - x < 0.15 ? 0 : -9),
    wcolor: (x, z, dep) => C(0x2673a6).lerp(C(0x4a9bc4), cl(0.5 + 2 * fbm(x * 0.7, z * 2))).lerp(C(0x9fd3d6), cl(1 - dep * 3)).lerp(C(0xc9b48a), 0.5 * exp(-(((x - 5.2) / 2.0) ** 2) - ((z - 0.5) / 1.8) ** 2) * cl(0.6 + 3 * fbm(x * 2, z * 2))).lerp(C(0xffffff), cl((noise(x * 4, z * 10) - 0.73) * 2.4) + ss(0.08, 0.02, dep)) });
  for (let i = 0; i < 60; i++) { const x = -8 + seed(i + 3) * 9.5, z = -3 + seed(i + 4) * 8; if (coast(z) - x > 0.5) pebble(p, x, h(x, z), z, 0.02 + 0.07 * seed(i + 5) ** 3, 0xa8845a); }
  for (const [x, z, s] of [[-7.4, 3.2, 0.5], [-1.2, 2.6, 0.3]]) boulder(p, x, h(x, z), z, s, 0xa87f55);
  for (const [x, z, s] of [[-5.3, 2.9, 1], [-0.2, 1.0, 0.7]]) { const y = h(x, z); for (let i = 0; i < 26; i++) { const a = i * 2.4, l = (0.2 + 0.35 * seed(i)) * s; line(p, [x, y, z], [x + cos(a) * l * 0.7, y + l * (0.5 + 0.5 * seed(i + 2)), z + sin(a) * l * 0.5], matte(0x8a7a44), 0.012 * s); } }
  const tan = [0xd2a86a, 0xe0bc82, 0xc4955a, 0xe8cc9a];
  for (let i = 0; i < 320; i++) { const t = seed(i + 7) ** 0.9, x = -6.2 + t * 13.0 + (seed(i + 8) - 0.5) * 1.2, y = 0.5 + 2.9 * sin(min(1, t * 1.35) * H) - 1.4 * ss(0.7, 1, t) + (seed(i + 9) - 0.5) * (0.6 + 1.3 * sin(PI * t)), z = -1.6 + (seed(i + 10) - 0.5) * 2.4, s = (0.35 + 1.0 * sin(PI * min(0.95, t + 0.05))) * (0.6 + 0.8 * seed(i + 11)); cloud(p, x, y, z, s, 0.2 + 0.18 * (1 - t), tan[i % 4]); }
  for (let i = 0; i < 700; i++) { const t = seed(i + 107), x = -6.0 + t * 13.4 + (seed(i + 108) - 0.5) * 1.4, y = 0.4 + 2.8 * sin(min(1, t * 1.35) * H) - 2.0 * ss(0.72, 1, t) * seed(i + 111) - 1.4 * ss(0.7, 1, t) + (seed(i + 109) - 0.5) * 1.6, r = 0.012 + 0.022 * seed(i + 110) ** 2; if (y > h(x, 0) + 0.1) quiet(ball(p, x, max(0.05, y), -0.6 + (seed(i + 112) - 0.5), r, r, r, basic(0xa8763c))); }
  for (const [x, y, s] of [[-6.5, 4.3, 0.9], [6.4, 4.0, 1.1]]) cloud(p, x, y, -5, s, 0.95, 0xffffff);
  return { desert: [-5.0, h(-5.0, 1.8) + 0.1, 1.8], dust: [-0.5, 3.0, -1.5], dustStart: [-5.6, 1.0, -1.5], dustEnd: [5.8, 1.0, -1.0], sea: [5.6, 0.02, 1.6], fall: [5.3, 0.3, -0.6], coast: [coast(2), 0.05, 2] };
}

// ── 갯벌: 빠져나가는 바닷물, 달, 갯지렁이 구멍 단면, 해조류
export function tidalFlat(p) {
  sky(p, [[0, '#8db6e0'], [0.5, '#f2dcc4'], [0.62, '#f8e6c8'], [1, '#f8e6c8']]);
  const chan = z => -1.4 + 1.3 * sin(z * 0.75 + 0.6) + 0.35 * sin(z * 2.1);
  const seaZ = x => -3.4 + 0.5 * sin(x * 0.6) - 0.1 * x;
  const h = (x, z) => { let y = 0.02 + 0.05 * fbm(x * 0.9, z * 0.9) + 0.012 * sin((z * 9 + 1.6 * sin(x * 1.4) + x * 0.6)) * cl(0.5 + 2 * fbm(x * 0.5, z * 0.5)); y -= 0.2 * exp(-(((x - chan(z)) / (0.35 + 0.09 * z)) ** 2)); y -= 0.25 * ss(seaZ(x) + 0.7, seaZ(x) - 0.4, z); return y; };
  const front = 3.2;
  land(p, { w: 20, d: 2 * front, n: 560, h, base: -2.1, layers: [0x6f5a46, 0x5f4c3c], color: (x, z, y) => C(0x8f765a).lerp(C(0xa38a68), cl(0.5 + 2.4 * fbm(x * 1.4, z * 1.4))).lerp(C(0x6a5744), ss(0.0, -0.1, y)).lerp(C(0xc9ae88), cl((noise(x * 14, z * 14) - 0.72) * 2) * ss(-0.02, 0.05, y)),
    water: (x, z) => (h(x, z) < -0.07 ? -0.085 : -9),
    wcolor: (x, z, dep) => C(0x6f9fb8).lerp(C(0xc9d9da), cl(0.4 + 2.4 * fbm(x * 0.6, z * 3))).lerp(C(0x9a8a74), cl(1 - dep * 10)).lerp(C(0xf8e6cc), cl((noise(x * 3, z * 11) - 0.68) * 3)).lerp(C(0x5f8fb0), ss(seaZ(x), seaZ(x) - 1.5, z) * 0.6) });
  const zf = front, top = x => h(x, zf) - 0.01;
  band(p, -10, 10, top, () => -2.1, soilMat(7, '#7a6450', [['#5f4c3c', 700, 2, 8], ['#96806a', 500, 2, 6], ['#d9c9ac', 90, 1, 4], ['#4a3b30', 200, 1, 4]]), 0.03, zf + 0.02, 300);
  band(p, -10, 10, x => -0.95 + 0.07 * sin(x * 1.3), () => -2.1, soilMat(8, '#56524f', [['#423e3c', 600, 2, 10], ['#6e6862', 400, 2, 8]]), 0.03, zf + 0.028, 200);
  const worm = (cx) => {
    const path = [[cx - 0.62, top(cx - 0.62)], [cx - 0.6, -0.5], [cx - 0.45, -0.92], [cx - 0.05, -1.12], [cx + 0.35, -0.95], [cx + 0.55, -0.55], [cx + 0.6, top(cx + 0.6)]];
    seam(p, path, 0.13, 0x2f2118, zf - 0.03);
    const c = new THREE.CatmullRomCurve3(path.map(([x, y]) => new THREE.Vector3(x, y, zf + 0.12))), n = 110;
    for (let i = 0; i <= n; i++) { const t = 0.2 + 0.56 * i / n, q = c.getPoint(t), r = 0.085 * (0.55 + 0.45 * sin(PI * min(1, i / n * 1.15))) * (1 + 0.1 * (i % 3 === 0)); ball(p, q.x, q.y, q.z, r, r, r, matte(i % 3 === 0 ? 0x8a3a30 : 0xb4584a, { roughness: 0.4 })); }
    const head = c.getPoint(0.78); for (let i = 0; i < 9; i++) line(p, [head.x, head.y, head.z], [head.x + 0.14 * cos(i * 0.7), head.y + 0.14 * sin(i * 0.7), head.z + 0.04], matte(0xe08a6a), 0.012);
    const cast = [cx + 0.6, top(cx + 0.6), zf - 0.22];
    for (let k = 0; k < 4; k++) tube(p, span(0, 1, 30, t => [cast[0] + (0.2 - 0.04 * k) * cos(t * 2 * PI * 1.1 + k * 2), cast[1] + 0.04 + 0.05 * k + 0.03 * t, cast[2] + (0.16 - 0.03 * k) * sin(t * 2 * PI * 1.1 + k * 2)]), 0.042, matte(0xa88c6a), { n: 70 });
    quiet(ball(p, cx - 0.62, top(cx - 0.62) + 0.008, zf - 0.14, 0.13, 0.012, 0.11, matte(0x2f2118)));
    return [cx + 0.1, -1.07, zf + 0.12];
  };
  const w1 = worm(-4.0); worm(3.9);
  for (let i = 0; i < 46; i++) { const x = -9 + seed(i + 3) * 18, z = -2.6 + seed(i + 4) * 5.4, y = h(x, z); if (y < -0.05) continue; for (let k = 0; k < 3; k++) torus(p, 0.075 - 0.02 * k, 0.022, matte(0xa88c6a), x, y + 0.02 + 0.035 * k, z).rotation.x = H + 0.1 * k; }
  for (let i = 0; i < 90; i++) { const x = -9 + seed(i + 23) * 18, z = -2.6 + seed(i + 24) * 5.6, y = h(x, z); if (y > -0.05) { quiet(ball(p, x, y + 0.004, z, 0.035, 0.008, 0.028, matte(0x3a2e24))); } }
  for (const [x, z, s] of [[1.9, 1.4, 0.55], [2.6, 1.7, 0.3], [1.4, 1.9, 0.22], [-6.4, -0.6, 0.45], [6.8, -1.4, 0.6], [6.2, -1.0, 0.3]]) { const y = h(x, z); boulder(p, x, y, z, s, 0x6a625a); for (let i = 0; i < 22; i++) { const a = -0.4 + 3.9 * seed(i + x), l = s * (0.7 + 0.9 * seed(i + 9)), top0 = [x + cos(a) * s * 0.55, y + s * 0.55 * seed(i + 2) + 0.1, z + abs(sin(a)) * s * 0.7]; const pts = [top0, [top0[0] + cos(a) * l * 0.35, top0[1] - l * 0.15, top0[2] + abs(sin(a)) * l * 0.35 + 0.05], [top0[0] + cos(a) * l * 0.8 + 0.08 * sin(i), y + 0.02, top0[2] + abs(sin(a)) * l * 0.55]]; tube(p, pts, 0.026 * (0.6 + seed(i + 5)), matte([0x3f6b34, 0x5a7a2c, 0x6b5a26][i % 3], { roughness: 0.4 }), { n: 24 }); } }
  for (const [x, z, s, tn, pk] of [[0.6, 0.6, 0.75, -0.5, true], [-2.9, -0.4, 0.62, 0.8, false], [4.6, -0.9, 0.58, 2.6, true]]) bird(p, x, h(x, z), z, s, { turn: tn, peck: pk });
  const farSea = canvasTex(1024, 256, (g, W, Hh) => { const grd = g.createLinearGradient(0, 0, 0, Hh); grd.addColorStop(0, '#7ea6c4'); grd.addColorStop(0.55, '#8fb4cc'); grd.addColorStop(1, '#a9c2cc'); g.fillStyle = grd; g.fillRect(0, 0, W, Hh); for (let i = 0; i < 420; i++) { g.fillStyle = i % 3 ? 'rgba(255,240,215,.55)' : 'rgba(60,100,130,.3)'; const x = seed(i + 71) * W, y = seed(i + 72) * Hh, l = 10 + 40 * seed(i + 73); g.beginPath(); g.ellipse(x, y, l, 1.6, 0, 0, 2 * PI); g.fill(); } });
  const sp = quiet(mesh(p, new THREE.PlaneGeometry(20, 4.6), new THREE.MeshBasicMaterial({ map: farSea, toneMapped: false }), 0, -0.1, -5.45)); sp.rotation.x = -H;
  const ridge = (x0, x1, ht, col, z) => { const sh = new THREE.Shape(); sh.moveTo(x0, 0); for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60; sh.lineTo(x, ht * pow(max(0, sin(PI * i / 60)), 0.6) * (0.65 + 0.35 * noise(x * 1.7, z))); } sh.lineTo(x1, 0); quiet(mesh(p, new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: col, toneMapped: false }), 0, -0.1, z)); };
  ridge(1.0, 9.5, 0.75, 0x7f9a9c, -7.7); ridge(4.2, 10.0, 0.5, 0x6a867c, -7.6); ridge(-10, -7.0, 0.42, 0x7f9a9c, -7.7);
  const moonTex = canvasTex(256, 256, (g, W) => { g.fillStyle = '#fdfbf2'; g.beginPath(); g.arc(128, 128, 124, 0, 2 * PI); g.fill(); for (const [x, y, r] of [[90, 90, 30], [150, 120, 44], [110, 170, 22], [175, 70, 16], [180, 175, 20]]) { g.fillStyle = 'rgba(160,165,175,.28)'; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fill(); } });
  quiet(mesh(p, new THREE.CircleGeometry(0.34, 60), new THREE.MeshBasicMaterial({ map: moonTex, transparent: true, toneMapped: false }), -5.0, -0.08, -9));
  return { moon: [-5.0, -0.08, -9], sea: [-3.0, -0.08, -4.4], channel: [chan(1.2), -0.08, 1.2], worm: w1, burrow: [-4.62, -0.45, zf], cast: [-3.4, top(-3.4) + 0.2, zf - 0.22], weed: [2.0, 0.3, 1.9], bird: [0.6, 0.55, 0.6], mud: [6.0, h(6.0, 1.6), 1.6] };
}

// ── 산불과 그 뒤: 타는 숲과 연기, 맨땅에 내리는 비, 흙탕물이 바다로
export function flame(p, x, y, z, s, sd = 0) {
  const one = (k, col, w, ht, dz, o) => { const prof = [[0, 0], [w * 0.8, ht * 0.12], [w, ht * 0.28], [w * 0.72, ht * 0.52], [w * 0.34, ht * 0.76], [0, ht]].map(q => new THREE.Vector2(...q)); const g = new THREE.LatheGeometry(prof, 18), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const t = a.getY(i) / ht; a.setX(i, a.getX(i) + w * 0.9 * t * t * sin(t * 5 + sd + k)); } g.computeVertexNormals(); quiet(mesh(p, g, basic(col, { transparent: true, opacity: o, depthWrite: false }), x, y, z + dz)); };
  one(0, 0xe23c12, 0.3 * s, 0.95 * s, 0, 0.85); one(1, 0xff8a14, 0.21 * s, 0.72 * s, 0.05 * s, 0.92); one(2, 0xffd443, 0.11 * s, 0.44 * s, 0.11 * s, 0.96);
}
export function fireRunoff(p) {
  sky(p, [[0, '#8aa6bd'], [0.55, '#d9dfe0'], [1, '#e8e8e0']]);
  const coast = z => 3.9 + 0.35 * sin(z) - 0.1 * z;
  const riverZ = x => 1.1 * sin(x * 0.75 - 0.3) * ss(5, 1, x) + 0.9 * ss(-1, 3, x);
  const h = (x, z) => { const s = coast(z) - x; if (s < 0) return max(-0.8, s * 0.35); const m = 2.9 * exp(-(pow(abs(x + 5.0) / 2.4, 1.8) + pow(abs(z + 2.2) / 2.6, 2))) + 1.9 * exp(-(pow(abs(x + 1.2) / 1.9, 1.8) + pow(abs(z + 3.0) / 2.0, 2))) + 0.9 * exp(-(pow(abs(x - 2.6) / 1.4, 2) + pow(abs(z + 3.6) / 1.5, 2))); const d = abs(z - riverZ(x)), cut = x > -3.4 ? 0.2 * exp(-((d / 0.38) ** 2)) : 0; return 0.03 + min(0.55, s * 0.09) + m + 0.07 * fbm(x * 1.8, z * 1.8) - cut * min(1, s); };
  const burnt = x => ss(-3.0, -1.6, x);
  const gully = (x, z) => (x > -2.8 && x < 3.2 ? pow(max(0, sin(x * 4.2 + z * 1.3 + 2 * fbm(x, z))), 8) * ss(0.45, 0.9, abs(z - riverZ(x))) : 0);
  land(p, { w: 18, d: 10, n: 520, h: (x, z) => h(x, z) - 0.05 * gully(x, z), base: -2.2, layers: [0x8a5a35, 0x74492c], color: (x, z, y) => {
    const green = C(0x55803a).lerp(C(0x86a94e), cl(0.5 + 2 * fbm(x * 1.4, z * 1.4)));
    const bare = C(0x7b5a3e).lerp(C(0x93704c), cl(0.5 + 2.4 * fbm(x * 2, z * 2))).lerp(C(0x3c332d), cl(fbm(x * 1.2 + 6, z * 1.2) * 3)).lerp(C(0x54351f), cl(gully(x, z) * 1.4));
    let c = green.lerp(C(0x35302a), ss(-4.8, -3.6, x + 0.8 * fbm(x, z))).lerp(bare, burnt(x + 0.6 * fbm(x * 2, z)));
    if (coast(z) - x < 0.5) c = C(0xb39468);
    return y < 0 ? C(0x8a6a48) : c; },
    water: (x, z) => (coast(z) - x < 0.12 ? 0 : -9),
    wcolor: (x, z, dep) => { const mud = exp(-(((x - coast(z)) / 2.4) ** 2) - (((z - riverZ(3.9)) / (1.1 + 0.6 * max(0, x - coast(z)))) ** 2)) * cl(1.0 + 2.2 * fbm(x * 1.8, z * 1.8)); return C(0x2a719a).lerp(C(0x4a95b4), cl(0.5 + 2 * fbm(x * 0.7, z * 2))).lerp(C(0x93663c), cl(mud * 1.9)).lerp(C(0xffffff), cl((noise(x * 4, z * 10) - 0.74) * 2.4) + ss(0.07, 0.02, dep)); } });
  const mudCol = (t, u, x, z) => C(0x9a6c40).lerp(C(0x80552f), cl(0.5 + 3 * fbm(x * 5, z * 8))).lerp(C(0xc4995f), cl((noise(x * 6, z * 16) - 0.62) * 3) + ss(0.7, 0.95, abs(u))).lerp(C(0x49a0c8), ss(-2.4, -3.4, x));
  drape(p, span(-3.6, coast(riverZ(3.9)) + 0.1, 36, x => [x, riverZ(x)]), (x, z) => max(0, h(x, z)), t => 0.12 + 0.3 * t, mudCol, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, side: THREE.DoubleSide }), { lift: 0.035, dome: 0.012, n: 260 });
  for (let i = 0; i < 280; i++) { const x = -8.8 + seed(i + 11) * 4.6, z = -4.6 + seed(i + 12) * 9, y = h(x, z); if (x > -4.5 && seed(i) > 0.45) continue; tree(p, x, y - 0.05, z, 0.42 + 0.3 * seed(i + 13), i % 4 ? 1 : 0); }
  const trunk = (x, z, s) => { const y = h(x, z), m = matte(0x241d1a, { roughness: 1 }); line(p, [x, y - 0.05, z], [x + 0.04 * s, y + 0.75 * s, z], m, 0.055 * s); for (let k = 0; k < 4; k++) { const b = y + (0.28 + 0.14 * k) * s, sd = k % 2 ? 1 : -1; line(p, [x + 0.02 * s, b, z], [x + sd * (0.26 - 0.04 * k) * s, b + 0.16 * s, z + 0.05 * (k - 1.5)], m, 0.022 * s); } };
  for (let i = 0; i < 70; i++) { const x = -4.6 + seed(i + 31) * 4.0, z = -4 + seed(i + 32) * 8; if (abs(z - riverZ(x)) < 0.6 && x > -3.6) continue; trunk(x, z, 0.55 + 0.45 * seed(i + 33)); }
  for (let i = 0; i < 44; i++) { const x = -5.3 + seed(i + 41) * 2.3, z = -3.0 + seed(i + 42) * 5.6; flame(p, x, h(x, z) - 0.05 + (i % 3 ? 0.05 : 0.45), z, 0.5 + 0.75 * seed(i + 43), i); }
  for (let i = 0; i < 90; i++) { const x = -5 + seed(i + 81) * 3, z = -2 + seed(i + 82) * 4, r = 0.012 + 0.022 * seed(i + 83); quiet(ball(p, x + 0.4 * seed(i), h(x, z) + 0.5 + 2.2 * seed(i + 84), z, r, r, r, basic(i % 3 ? 0xffa82a : 0xffd95a))); }
  for (let i = 0; i < 70; i++) { const t = i / 69, x = -4.9 + 2.9 * t * t + (seed(i + 5) - 0.5) * (0.4 + 1.0 * t), y = 2.1 + 1.9 * pow(t, 0.7) + (seed(i + 6) - 0.5) * 0.3, s = 0.55 + 0.85 * t; cloud(p, x, y, -1.4 + 0.01 * i, s, 0.68 - 0.3 * t, i % 3 ? 0x4e4643 : 0x777069); }
  for (let i = 0; i < 160; i++) { const x = -2.6 + seed(i + 61) * 6.2, z = -3 + seed(i + 62) * 7.6, y = h(x, z); if (coast(z) - x < 0.3) continue; if (abs(z - riverZ(x)) > 0.45) pebble(p, x, y, z, 0.02 + 0.07 * seed(i + 63) ** 2, i % 3 ? 0x6f5a48 : 0x8d7a66); }
  const rc = (x, y, z, s) => { for (const [a, b, k] of [[-0.55, 0, 0.85], [0, 0.18, 1.1], [0.6, -0.02, 0.8]]) cloud(p, x + a * s, y + b * s, z, s * k, 0.95, 0xd9dfe5); for (let i = 0; i < 10; i++) cloud(p, x - s * 0.9 + i * s * 0.2, y - s * 0.26, z + 0.3 + i * 0.01, s * 0.75, 0.6, 0x7d8b99); };
  rc(0.7, 3.85, -0.8, 1.45); rc(2.4, 4.15, -2.0, 0.9);
  const drop = matte(0x3f7fae, { transparent: true, opacity: 0.7 });
  for (let i = 0; i < 200; i++) { const x = -0.8 + seed(i + 71) * 3.6, z = -2.0 + seed(i + 72) * 2.6, yb = h(x - 0.3, z) + 0.12, y = yb + seed(i + 73) * max(0.1, 3.2 - yb); quiet(line(p, [x, y, z], [x - 0.09, y - 0.3, z], drop, 0.011)); }
  for (let i = 0; i < 60; i++) { const x = -1 + seed(i + 91) * 3.6, z = -0.5 + seed(i + 92) * 4; if (coast(z) - x < 0.3) continue; quiet(torus(p, 0.04 + 0.05 * seed(i), 0.006, drop, x, h(x, z) + 0.035, z)).rotation.x = H; }
  return { fire: [-4.2, h(-4.2, 0.4) + 0.7, 0.4], smoke: [-3.4, 4.2, -2.6], bare: [-0.4, h(-0.4, 2.4) + 0.1, 2.4], rain: [0.8, 2.4, -0.8], cloud: [0.7, 3.85, -0.8], river: [1.2, h(1.2, riverZ(1.2)) + 0.1, riverZ(1.2)], mudSea: [coast(riverZ(3.9)) + 0.7, 0.02, riverZ(3.9)], sea: [6.6, 0.02, 1.4], forest: [-7.0, h(-7.0, 1.0) + 0.6, 1.0] };
}

// ── 해저 지진과 해일, 해안 마을(앞에서 본 단면)
export function tsunami(p) {
  sky(p, [[0, '#8fb8dc'], [0.6, '#d9e8f0'], [1, '#e8eef0']]);
  const x0 = -8.6, x1 = 8.6, d = 2.6;
  const floorP = curve([[x0, -2.35], [-6.0, -2.3], [-5.15, -2.28], [-4.85, -1.78], [-4.0, -1.9], [-1.5, -2.0], [0.5, -1.75], [2.0, -1.2], [3.3, -0.55], [4.3, -0.05], [5.0, 0.28], [6.2, 0.5], [x1, 0.75]]);
  const floor = x => (x > -5.0 && x < -4.8 ? mix(-2.28, -1.78, (x + 5.0) / 0.2) : floorP(x));
  const surf = curve([[x0, 0.02], [-6.6, -0.02], [-5.7, 0.14], [-4.9, 0.34], [-4.1, 0.14], [-3.0, -0.06], [-1.6, 0.04], [-0.4, -0.04], [0.5, 0.05], [1.4, 0.35], [2.1, 1.15], [2.65, 1.75], [3.0, 1.9], [3.2, 1.6], [3.4, 0.7], [3.7, 0.05], [4.2, -0.02], [4.8, 0.2]]);
  const xc = 4.75;
  const rock = soilMat(11, '#8a6a50', [['#6e5040', 700, 3, 10], ['#a8876a', 500, 2, 8], ['#55423a', 200, 2, 5]]);
  const deep = soilMat(12, '#5f534e', [['#473e3a', 600, 3, 12], ['#7a6c64', 400, 2, 9]]);
  band(p, x0, -5.0, floor, () => -3.4, rock, d, 0, 120); band(p, -4.8, x1, floor, () => -3.4, rock, d, 0, 240);
  slabXY(p, [[-5.0, -2.28], [-4.8, -1.78], [-4.8, -3.4], [-5.0, -3.4]], rock, d - 0.002);
  band(p, x0, x1, x => -2.95 + 0.1 * sin(x), () => -3.4, deep, 0.02, d / 2 + 0.012, 200);
  seam(p, span(x0, x1, 120, x => [x, -2.95 + 0.1 * sin(x)]), 0.02, 0x2c201a, d / 2 + 0.02);
  seam(p, [[-4.93, -1.95], [-5.3, -2.55], [-5.65, -3.38]], 0.05, 0x1c120e, d / 2 + 0.03);
  for (let k = 1; k < 4; k++) torus(p, 0.1 + k * 0.17, 0.02 - k * 0.003, basic(0xffd23a, { transparent: true, opacity: 0.95 - k * 0.18 }), -5.3, -2.55, d / 2 + 0.045);
  quiet(ball(p, -5.3, -2.55, d / 2 + 0.045, 0.11, 0.11, 0.04, basic(0xe8341a)));
  const water = new THREE.MeshPhysicalMaterial({ color: 0x2f8fc8, roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false, clearcoat: 1 });
  const wq = band(p, x0, xc, surf, x => floor(x) + 0.01, water, d - 0.04, 0, 400); wq.userData.noShadow = true; wq.renderOrder = 3;
  const pos = [], cs = [], ix = [], nx = 400, nz = 24;
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = x0 + (xc - x0) * i / nx, w = j / nz, z = -d / 2 + 0.02 + (d - 0.04) * w, y = surf(x) + 0.008 + 0.025 * sin(x * 7 + z * 4) * (x < 1 ? 1 : 0.4); pos.push(x, y, z); const c = C(0x3f9fd0).lerp(C(0x1f6fa8), cl(0.5 + 2 * fbm(x * 1.4, z * 2))).lerp(C(0xffffff), cl(ss(0.9, 1.7, y) + cl((noise(x * 6, z * 7) - 0.72) * 2.4) + ss(0.25, 0.02, y - floor(x)) * ss(3.6, 4.6, x))); cs.push(c.r, c.g, c.b); if (i < nx && j < nz) { const o = j * (nx + 1) + i; ix.push(o, o + nx + 1, o + 1, o + 1, o + nx + 1, o + nx + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.setIndex(ix); g.computeVertexNormals();
  const sm = quiet(mesh(p, g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.15, transparent: true, opacity: 0.93, side: THREE.DoubleSide }))); sm.renderOrder = 4;
  const white = matte(0xf8fdff, { emissive: 0x86a0ac, emissiveIntensity: 0.3 });
  seam(p, span(x0, xc, 300, x => [x, surf(x) + 0.012]), 0.022, 0xdff3fc, d / 2 - 0.015);
  for (let i = 0; i < 260; i++) { const t = seed(i + 3), x = 2.3 + 1.2 * t, z = -d / 2 + 0.05 + (d - 0.1) * seed(i + 4), r = 0.025 + 0.085 * seed(i + 5) ** 2, y = surf(x) + 0.02 - (x > 3.05 ? 0.5 * seed(i + 6) : 0.05 * seed(i + 6)); ball(p, x + (x > 3.05 ? 0.18 * seed(i + 7) : 0), y, z, r, r * 0.85, r, white); }
  skinTop(p, floor, x0, x1, d);
  for (const [x, z, s, st, rf, tn] of [[5.35, 0.45, 0.62, 'house', 0xb4512e, -0.3], [6.25, -0.35, 0.66, 'tile', 0x3f5a78, 0.2], [7.05, 0.55, 0.58, 'house', 0x2f6b4a, -0.2], [7.85, -0.55, 0.62, 'house', 0xd9a441, 0.15], [6.55, 0.8, 0.46, 'thatch', 0, 0.4], [5.6, -0.8, 0.5, 'flat', 0x7b3446, 0]]) house(p, x, floor(x) - 0.02, z, s, { turn: tn, style: st === 'flat' ? 'house' : st, roof: rf });
  for (const [x, z, s] of [[5.0, -0.2, 0.3], [5.9, 1.0, 0.32], [8.3, 0.2, 0.55], [7.5, -1.0, 0.5], [6.9, -0.95, 0.42], [8.2, 0.95, 0.4]]) tree(p, x, floor(x) - 0.03, z, s * 1.4, 0);
  for (const [x, z] of [[4.45, 0.9], [4.65, -0.6], [4.3, 0.2]]) boulder(p, x, floor(x), z, 0.14, 0x8d857a);
  for (const [x, y, s] of [[-6.4, 3.0, 1.0], [-1.2, 3.3, 0.8], [6.2, 2.9, 0.9]]) cloud(p, x, y, -3, s, 0.95, 0xffffff);
  return { epicenter: [-5.3, -2.55, d / 2 + 0.05], fault: [-4.93, -1.9, d / 2], source: [-4.9, 0.34, d / 2], wave: [3.0, 1.9, 0], sea: [-1.5, -0.8, d / 2], village: [6.4, 1.2, 0], coast: [xc, 0.2, d / 2], floor: [-1.5, -2.0, d / 2], surface: [-2.6, -0.05, d / 2] };
}
function skinTop(p, floor, x0, x1, d) {
  const pos = [], cs = [], ix = [], nx = 300, nz = 24;
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = x0 + (x1 - x0) * i / nx, w = j / nz, z = -d / 2 + d * w, y = floor(x) + 0.008 + 0.05 * fbm(x * 3, z * 3) * sin(PI * w); pos.push(x, y, z); let c = C(0x8f8068).lerp(C(0x6f6456), cl(0.5 + 2 * fbm(x * 2, z * 2))); if (y > -0.25) c = C(0xe0c690); if (y > 0.3) c = C(0x7ba04c).lerp(C(0x9dbf62), cl(0.5 + 2 * fbm(x * 2, z * 2))); cs.push(c.r, c.g, c.b); if (i < nx && j < nz) { const o = j * (nx + 1) + i; ix.push(o, o + nx + 1, o + 1, o + 1, o + nx + 1, o + nx + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.setIndex(ix); g.computeVertexNormals(); mesh(p, g, vc({ side: THREE.DoubleSide }));
}

// ── 뿌리털과 흙 알갱이 사이의 물(크게 본 모습)
export function rootHair(p) {
  const bg = canvasTex(512, 512, (g, W) => { g.fillStyle = '#6d4a31'; g.fillRect(0, 0, W, W); for (let i = 0; i < 1400; i++) { g.fillStyle = ['#5a3c28', '#80593a', '#4d3322', '#8f6a48'][i % 4]; g.beginPath(); g.ellipse(seed(i) * W, seed(i * 3) * W, 2 + 7 * seed(i * 5), 2 + 5 * seed(i * 7), 0, 0, 2 * PI); g.fill(); } });
  mesh(p, new THREE.PlaneGeometry(8, 6.4), new THREE.MeshStandardMaterial({ map: bg, roughness: 1 }), 0, 0, -0.75);
  const rootR = y => y > -1.3 ? 0.56 : 0.56 * sqrt(max(0, 1 - ((-1.3 - y) / 1.18) ** 2));
  const cx = y => -1.55 + 0.12 * sin(y * 1.1);
  const Y0 = -2.48, Y1 = 3.3, NC = 16, CH = 0.46;
  const skin = canvasTex(1024, 2048, (g, W, Hh) => { const cw = W / NC, ch = Hh * CH / (Y1 - Y0); g.fillStyle = '#b8955c'; g.fillRect(0, 0, W, Hh); for (let c = 0; c < NC; c++) for (let r = -1; r * ch < Hh + ch; r++) { const x = c * cw, y = Hh - (r + 1 + (c % 2) * 0.5) * ch, yw = Y0 + (Hh - y - ch / 2) / Hh * (Y1 - Y0), cap = yw < -1.95; const gr = g.createRadialGradient(x + cw * 0.45, y + ch * 0.42, 2, x + cw / 2, y + ch / 2, ch * 0.62); gr.addColorStop(0, cap ? '#e2c48c' : (c * 3 + r) % 4 ? '#fbeec6' : '#f6e4b4'); gr.addColorStop(1, cap ? '#c29b60' : '#e3ca92'); g.fillStyle = gr; g.beginPath(); g.roundRect(x + 4, y + 4, cw - 8, ch - 8, 24); g.fill(); if (!cap && seed(c * 37 + r + 5) > 0.55) { g.fillStyle = 'rgba(160,122,74,.45)'; g.beginPath(); g.ellipse(x + cw * 0.5, y + ch * (0.35 + 0.3 * seed(c + r * 9)), cw * 0.13, ch * 0.08, 0, 0, 2 * PI); g.fill(); } } });
  const bulge = (u, y) => { const c = u * NC, ci = floor(c), r = (y - Y0) / CH - (ci % 2) * 0.5; return sqrt(abs(sin(PI * (c - ci)) * sin(PI * (r - floor(r))))); };
  const NU = 192, NV = 300, pos = [], uv = [], ix = [];
  for (let j = 0; j <= NV; j++) { const y = Y0 + (Y1 - Y0) * j / NV, R = rootR(y); for (let i = 0; i <= NU; i++) { const u = i / NU, a = (u - 0.5) * 2 * PI, q = R * (0.95 + 0.075 * bulge(u, y)); pos.push(cx(y) + q * sin(a), y, q * cos(a) * 0.62); uv.push(u, j / NV); } }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const o = j * (NU + 1) + i; ix.push(o, o + 1, o + NU + 1, o + 1, o + NU + 2, o + NU + 1); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); rg.setIndex(ix); rg.computeVertexNormals();
  mesh(p, rg, new THREE.MeshPhysicalMaterial({ map: skin, roughness: 0.45, clearcoat: 0.35 }));
  const hairs = [];
  for (let i = 0; i < 17; i++) { const y = 2.55 - i * 0.235, s = i % 2 ? 1 : (i < 4 ? 1 : -1), len = s > 0 ? 2.0 + 1.3 * seed(i) - 0.9 * ss(1.0, -1.6, y) : 0.55 + 0.4 * seed(i), x = cx(y) + s * rootR(y) * 0.92, pts = [[x, y, 0.22], [x + s * len * 0.34, y + 0.06 - 0.12 * seed(i + 2), 0.3], [x + s * len * 0.68, y - 0.14 * seed(i + 3) + 0.08 * sin(i), 0.28], [x + s * len, y - 0.05 - 0.3 * (seed(i + 4) - 0.4), 0.26]]; hairs.push(pts); const hm = new THREE.MeshPhysicalMaterial({ color: 0xf8ecc6, roughness: 0.35, clearcoat: 0.6 }); tube(p, pts, 0.046, hm, { n: 40 }); ball(p, ...pts[3], 0.046, 0.046, 0.046, hm); cyl(p, 0.046, 0.085, 0.16, hm, x + s * 0.01, y, 0.23, 28).rotation.z = -s * PI / 2; }
  const near = (x, y, r) => (abs(x - cx(y)) < rootR(y) + r + 0.02 && y > -2.5) || hairs.some(h => h.some((q, i) => { if (!i) return false; const a = h[i - 1], dx = q[0] - a[0], dy = q[1] - a[1], t = cl(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); return hypot(x - a[0] - dx * t, y - a[1] - dy * t) < r * 0.85 + 0.045; }));
  const placed = [];
  const stone = (x, y, r, i) => { const g = new THREE.IcosahedronGeometry(1, 3), a = g.attributes.position, v = new THREE.Vector3(); for (let k = 0; k < a.count; k++) { v.fromBufferAttribute(a, k); const q = 1 + 0.45 * fbm(v.x * 1.4 + i, v.y * 1.4 + v.z + i); a.setXYZ(k, v.x * q, v.y * q, v.z * q); } g.computeVertexNormals(); const m = mesh(p, g, matte([0xc19a6b, 0xa57c52, 0xd4b183, 0x8d6844, 0xb08a62][i % 5], { roughness: 0.95 }), x, y, -0.05 + 0.3 * seed(i)); m.scale.set(r, r * 0.86, r * 0.7); m.rotation.z = seed(i + 2) * 6; };
  for (let i = 0; i < 2600 && placed.length < 95; i++) { const x = -3.8 + seed(i + 101) * 7.6, y = -3.0 + seed(i + 202) * 6.0, r = 0.14 + 0.34 * seed(i + 303) ** 1.6 * (placed.length < 40 ? 1.2 : 0.7); if (near(x, y, r) || placed.some(q => hypot(x - q[0], y - q[1]) < r + q[2] - 0.01)) continue; placed.push([x, y, r]); stone(x, y, r, i); }
  const water = new THREE.MeshPhysicalMaterial({ color: 0x59b8ee, roughness: 0.03, clearcoat: 1, transparent: true, opacity: 0.62, depthWrite: false, emissive: 0x1d5a80, emissiveIntensity: 0.35 });
  let n = 0, sample = null;
  for (let i = 0; i < 900 && n < 120; i++) { const x = -3.6 + seed(i + 401) * 7.2, y = -2.8 + seed(i + 402) * 5.6; const touch = placed.filter(q => hypot(x - q[0], y - q[1]) < q[2] + 0.1); if (!touch.length || (abs(x - cx(y)) < rootR(y) && y > -2.45) || touch.some(q => hypot(x - q[0], y - q[1]) < q[2] * 0.75)) continue; const r = 0.07 + 0.08 * seed(i + 403); const w = quiet(ball(p, x, y, 0.3, r * 1.3, r, r * 0.55, water)); w.rotation.z = seed(i) * 3; quiet(ball(p, x - r * 0.4, y + r * 0.35, 0.3 + r * 0.55, r * 0.18, r * 0.14, r * 0.08, basic(0xffffff))); if (!sample && x > 0.3 && x < 1.6 && abs(y - 0.3) < 0.8) sample = [x, y, 0.35]; n++; }
  const hz = hairs[4];
  return { root: [cx(1.2), 1.2, 0.4], hair: hz[2], hairTip: hz[3], water: sample || [1, 0, 0.35], soil: [placed[3][0], placed[3][1], 0.4], tip: [cx(-2.4), -2.4, 0.3] };
}

// ── 모둠 책상: 세계 지도와 사례 카드, 손
export function groupDesk(p) {
  const wood = canvasTex(1024, 512, (g, W, Hh) => { g.fillStyle = '#c9975f'; g.fillRect(0, 0, W, Hh); for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(120,76,40,${0.12 + 0.2 * seed(i)})`; g.lineWidth = 1 + 3 * seed(i * 3); const y = seed(i * 5) * Hh; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 14 * (seed(i) - 0.5), W * 0.6, y - 18 * (seed(i + 2) - 0.5), W, y + 8 * (seed(i + 4) - 0.5)); g.stroke(); } for (let k = 1; k < 4; k++) { g.fillStyle = 'rgba(90,55,28,.35)'; g.fillRect(0, k * Hh / 4, W, 3); } });
  box(p, 9.4, 0.3, 6.6, new THREE.MeshStandardMaterial({ map: wood, roughness: 0.6 }), 0, -0.16, 0, 0.08);
  const map = M.worldMap({ plates: true, W: 1600 }), t = M.texOf(map);
  box(p, 5.3, 0.025, 5.3 * map.height / map.width + 0.2, matte(0xfbf7ea), -0.2, 0.012, -0.55, 0.01);
  const mp = mesh(p, new THREE.PlaneGeometry(5.15, 5.15 * map.height / map.width), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), -0.2, 0.028, -0.55); mp.rotation.x = -H;
  const picture = kind => canvasTex(300, 220, (g, W, Hh) => { g.fillStyle = '#bfe0f4'; g.fillRect(0, 0, W, Hh); const poly = (c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.fill(); }, dot = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fill(); };
    if (kind === 'volcano') { poly('#7ba04c', [[0, 180], [300, 165], [300, 220], [0, 220]]); poly('#6a5248', [[40, 190], [125, 75], [175, 75], [260, 190]]); poly('#ff7a1a', [[135, 75], [165, 75], [158, 120], [170, 160], [150, 140], [140, 105]]); for (let i = 0; i < 9; i++) dot('#8a8684', 150 + i * 7, 62 - i * 6, 13 + i * 2); }
    if (kind === 'wave') { poly('#2f86b8', [[0, 150], [70, 140], [130, 60], [175, 48], [205, 75], [170, 80], [160, 130], [210, 160], [300, 155], [300, 220], [0, 220]]); for (let i = 0; i < 9; i++) dot('#fff', 128 + i * 9, 58 - 6 * sin(i * 0.7) + i, 8); poly('#e2c892', [[215, 220], [250, 150], [300, 140], [300, 220]]); poly('#f4e3c6', [[255, 148], [255, 125], [285, 125], [285, 146]]); poly('#b4512e', [[250, 126], [270, 108], [290, 126]]); }
    if (kind === 'quake') { poly('#a8815c', [[0, 120], [140, 120], [118, 160], [145, 190], [130, 220], [0, 220]]); poly('#8f6c4a', [[162, 105], [300, 105], [300, 220], [150, 220], [165, 190], [140, 160]]); poly('#7ba04c', [[0, 108], [140, 108], [140, 122], [0, 122]]); poly('#7ba04c', [[162, 93], [300, 93], [300, 107], [162, 107]]); poly('#f4e3c6', [[40, 108], [36, 66], [86, 62], [90, 106]]); poly('#b4512e', [[28, 68], [60, 38], [94, 62]]); }
    if (kind === 'sand') { poly('#e8bd72', [[0, 160], [110, 130], [200, 170], [300, 150], [300, 220], [0, 220]]); for (let i = 0; i < 60; i++) dot('rgba(196,149,90,.6)', 40 + seed(i) * 240, 45 + seed(i * 3) * 90, 8 + 18 * seed(i * 7)); dot('#ffd443', 250, 40, 24); }
  });
  const cards = [['volcano', -3.45, -1.55, 0.12], ['wave', 3.45, -1.35, -0.1], ['quake', -3.1, 1.15, -0.16], ['sand', 3.25, 1.3, 0.2]];
  const at = {};
  cards.forEach(([k, x, z, r]) => { const g = grp(p, x, 0.02, z); g.rotation.y = r; box(g, 1.75, 0.035, 1.45, matte(0xfdfbf3), 0, 0, 0, 0.012); const q = mesh(g, new THREE.PlaneGeometry(1.55, 1.12), new THREE.MeshStandardMaterial({ map: picture(k), roughness: 0.7 }), 0, 0.024, -0.08); q.rotation.x = -H; for (let i = 0; i < 2; i++) box(g, 1.3 - i * 0.4, 0.006, 0.045, matte(0x9a917e), -i * 0.2, 0.02, 0.57 + i * 0.09, 0.002); at['card' + Object.keys(at).length] = [x, 0.1, z]; });
  hand(p, -0.95, 0.34, 1.35, { rot: [-H + 0.16, 0, 0.3], s: 0.92, curl: 0.12, sleeve: 0x2f6b4a });
  hand(p, 1.35, 0.34, 1.55, { rot: [-H + 0.16, 0, -0.34], s: 0.92, curl: 0.18, mirror: -1, sleeve: 0xb4512e });
  const pen = grp(p, 0.6, 0.09, 2.15); pen.rotation.set(0, 0.35, H); cyl(pen, 0.07, 0.07, 1.5, paint(0xd9a441), 0, 0, 0); cyl(pen, 0.072, 0.072, 0.35, paint(0x2f6b4a), 0, 0.66, 0); lathe(pen, [[0, -0.95], [0.02, -0.92], [0.07, -0.75]], matte(0xe8c9a0), 0, 0, 0, 20);
  for (const [x, z, c, r] of [[-1.9, 2.4, 0xf6d96b, 0.2], [2.3, 2.45, 0xa8d8a0, -0.25]]) { const q = box(p, 0.7, 0.05, 0.7, matte(c), x, 0.035, z, 0.008); q.rotation.y = r; }
  return { map: [-0.2, 0.05, -0.55], ...at };
}
