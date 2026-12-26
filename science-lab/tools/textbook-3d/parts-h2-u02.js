// 고1 통합과학2 2단원 지구 환경: 적도 태평양 단면, 대기 대순환, 바다 얼음과 육지 얼음, 마른 땅 마을, 무더운 거리, 태양 속.
import { THREE } from './rig.js';
import { grp, box, cyl, torus, lathe, paint, matte, metal, mesh, line, tube, glass } from './parts.js';
import { N, cl, ss, mix, noise, fbm, land, tree, grass, boulder, pebble, house, child } from './parts-land.js';
import { seed, ball, cloud } from './parts-water.js';
import { pipe, blob, ell, join, chain, cap } from './parts-s51-u04.js';
import { art, canvas } from './parts-m22-u04.js';
import { cloudAt, rainSheet, cloudyEarth } from './parts-m31-u02.js';
import * as L from './parts-h2-u02-life.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, hypot, floor, pow, exp, atan2 } = Math;
const C = c => new THREE.Color(c);
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export const rock = (p, x, y, z, s, hex = 0x8d867c, sd = 1, flat = 0.75) => { const g = new THREE.IcosahedronGeometry(1, 12), a = g.attributes.position, col = [], v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); v.multiplyScalar(1 + 0.5 * fbm(v.x * 1.6 + sd, v.y * 1.6 + v.z * 1.3) + 0.14 * fbm(v.x * 5 + sd, v.z * 5 + v.y * 4)); a.setXYZ(i, v.x, v.y * flat, v.z); const c = C(hex).multiplyScalar(0.86 + 0.34 * noise(v.x * 6 + sd, v.y * 6 + v.z * 5)); col.push(c.r, c.g, c.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const m = mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 0.95 }), x, y, z); m.scale.setScalar(s); m.rotation.y = sd * 2.3; return m; };

// ── 적도 태평양 단면. mode: normal, elnino, lanina. 왼쪽 서(인도네시아), 오른쪽 동(남아메리카)
const DEPTH = { normal: [1.95, 1.6, 0.95, 0.42], elnino: [1.3, 1.34, 1.28, 1.12], lanina: [2.45, 1.85, 0.72, 0.16] };
export function pacific(p, mode) {
  const X0 = -7, X1 = 7, D = 3.6, B = -3.4, zf = D / 2;
  const [d0, d1, d2, d3] = DEPTH[mode];
  const curve = new THREE.CatmullRomCurve3([[-7, d0], [-4, d0 * 0.99], [-1.2, d1], [2.6, d2], [5.4, d3], [7, d3]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  const depthAt = x => { let best = d0, bd = 1e9; for (let i = 0; i <= 400; i++) { const q = curve.getPoint(i / 400); const e = abs(q.x - x); if (e < bd) { bd = e; best = q.y; } } return best; };
  const DT = N(1401, i => depthAt(X0 + (X1 - X0) * i / 1400)), dt = x => DT[Math.round(cl((x - X0) / (X1 - X0)) * 1400)];
  // 앞면: 따뜻한 물과 찬 물
  const face = tex(1400, 340, (g, W, Hh) => {
    const im = g.createImageData(W, Hh), warm0 = C(0xd9764c), warm1 = C(0xa8432f), mid = C(0xc7a56a), cold0 = C(0x2a7f8a), cold1 = C(0x0d3550), c = new THREE.Color();
    for (let i = 0; i < W; i++) { const x = X0 + (X1 - X0) * i / W, td = dt(x); for (let j = 0; j < Hh; j++) { const y = -B * j / Hh, n = fbm(x * 1.3, y * 5) * 0.09;
      if (y < td + n) c.copy(warm0).lerp(warm1, ss(0, max(0.35, td), y)); else c.copy(cold0).lerp(cold1, ss(td, td + 2.2, y));
      c.lerp(mid, max(0, 1 - abs(y - td - n) / 0.11) * 0.85);
      c.multiplyScalar(1 + 0.05 * sin(y * 26 + 4 * fbm(x * 0.7, y * 2)) + 0.05 * fbm(x * 6, y * 9));
      const k = (j * W + i) * 4; im.data[k] = Math.pow(c.r, 1 / 2.2) * 255; im.data[k + 1] = Math.pow(c.g, 1 / 2.2) * 255; im.data[k + 2] = Math.pow(c.b, 1 / 2.2) * 255; im.data[k + 3] = 255; } }
    g.putImageData(im, 0, 0);
  });
  mesh(p, new THREE.PlaneGeometry(X1 - X0, -B), new THREE.MeshStandardMaterial({ map: face, roughness: 0.42 }), 0, B / 2, zf);
  // 바다 겉면
  const top = new THREE.PlaneGeometry(X1 - X0, D, 260, 70); top.rotateX(-H); const a = top.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, 0.035 * sin(x * 5 + z * 3 + 3 * fbm(x, z)) * 0.6 + 0.03 * fbm(x * 3, z * 3)); const c = C(0x2f93a6).lerp(C(0x4aa6a0), ss(0.5, 2.2, dt(x))).lerp(C(0x2a7d98), ss(0.8, 0.2, dt(x))); c.multiplyScalar(0.95 + 0.12 * noise(x * 5, z * 8)); col.push(c.r, c.g, c.b); }
  top.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); top.computeVertexNormals(); mesh(p, top, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.15 }), 0, 0, 0);
  // 바다 밑바닥
  box(p, X1 - X0 + 0.02, 0.45, D, matte(0x7d6448), 0, B - 0.22, 0, 0.02);
  for (let i = 0; i < 70; i++) pebble(p, X0 + 0.2 + 13.6 * seed(i * 1.7), B - 0.22 + 0.3 * (seed(i * 3.1) - 0.5), zf, 0.04 + 0.08 * seed(i * 5));
  // 땅: 서쪽 섬과 동쪽 대륙. 앞면에 바다 밑 비탈이 보인다
  const slope = (pts, hex) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); sh.closePath(); mesh(p, new THREE.ShapeGeometry(sh), matte(hex, { roughness: 1 }), 0, 0, zf + 0.012); };
  slope([[-7, 0.02], [-6.35, 0.02], [-6.05, -0.6], [-5.75, -1.1], [-5.6, -2.1], [-4.9, -2.9], [-4.4, B], [-7, B]], 0x8a6a4a); slope([[-7, -1.5], [-6.1, -1.9], [-5.55, -2.6], [-4.9, -3.2], [-4.6, B], [-7, B]], 0x6f5138);
  slope([[7.51, 0.02], [6.1, 0.02], [5.85, -0.5], [5.45, -1.3], [5.25, -2.4], [4.7, -3.1], [4.2, B], [7.51, B]], 0x8a6a4a); slope([[7.51, -1.7], [6.0, -2.2], [5.35, -2.85], [4.7, B], [7.51, B]], 0x6f5138);
  const isle = (cx, cz, rx, rz, h, sd) => { const nr = 30, na = 90, pos = [], cc = [], ix = []; for (let i = 0; i <= nr; i++) { const r = i / nr; for (let j = 0; j <= na; j++) { const an = j / na * T2, k = 1 + 0.3 * fbm(cos(an) * 2 + sd, sin(an) * 2), x = r * cos(an), z = r * sin(an); const y = i === nr ? -0.05 : h * pow(max(0, 1 - pow(r / 0.92, 1.6)), 1.4) * (1 + 1.1 * fbm(x * 3.5 + sd, z * 3.5)) + 0.05 * ss(1, 0.88, r); pos.push(cx + x * rx * k, y, cz + z * rz * k); const c = r > 0.86 ? C(0xe0ca94) : C(0x5f8f36).lerp(C(0x2f5e22), ss(0.3, 0.65, fbm(x * 5 + sd, z * 5))).lerp(C(0x6f6256), ss(h * 0.68, h * 0.95, y)); c.multiplyScalar(0.85 + 0.3 * noise(x * 19 + sd, z * 19)); cc.push(c.r, c.g, c.b); } } for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const u = i * (na + 1) + j, v = u + na + 1; ix.push(u, u + 1, v, v, u + 1, v + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setIndex(ix); g.computeVertexNormals(); mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }));
    for (let i = 0; i < 46 * rx; i++) { const an = seed(i + sd) * T2, r = 0.12 + 0.6 * seed(i * 3 + sd), x = r * cos(an), z = r * sin(an); const y = h * pow(max(0, 1 - pow(r / 0.92, 1.6)), 1.4) * (1 + 1.1 * fbm(x * 3.5 + sd, z * 3.5)) + 0.05; if (y > h * 0.7) continue; const k = 1 + 0.3 * fbm(cos(an) * 2 + sd, sin(an) * 2); ball(p, cx + x * rx * k, y + 0.03, cz + z * rz * k, 0.07 + 0.05 * seed(i), 0.06 + 0.04 * seed(i * 5), 0.07 + 0.05 * seed(i), matte([0x3f7a2c, 0x56903a, 0x2f6426][i % 3], { roughness: 1 }), 10); } };
  isle(-6.3, -0.4, 0.66, 1.25, 1.15, 2); isle(-5.15, 0.55, 0.44, 0.58, 0.42, 7); isle(-5.6, -1.35, 0.38, 0.36, 0.3, 11);
  const palm = (x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); pipe(g, [[0, 0, 0], [0.04, 0.3, 0], [0.12, 0.62, 0]], t => 0.035 - 0.012 * t, matte(0x7a5634), { n: 14, m: 7 }); for (let i = 0; i < 7; i++) { const an = i * 0.9, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.2, 0.09, 0.45, 0); sh.quadraticCurveTo(0.2, -0.09, 0, 0); const lf = mesh(g, new THREE.ShapeGeometry(sh, 10), matte([0x3f8a34, 0x4f9a3c][i % 2], { side: THREE.DoubleSide }), 0.12, 0.62, 0); lf.rotation.order = 'YXZ'; lf.rotation.set(-H, an, -0.38); } };
  for (const [x, y, z, s] of [[-6.8, 0.05, 0.45, 0.85], [-5.85, 0.05, 0.5, 0.75], [-5.25, 0.1, 0.95, 0.7], [-4.85, 0.05, 0.55, 0.6], [-5.45, 0.04, -1.2, 0.7], [-6.75, 0.1, -1.3, 0.75]]) palm(x, y, z, s);
  // 동쪽: 해안 평야와 안데스 산맥
  const andes = (x, z) => { const ridge = ss(5.95, 6.75, x) * (1 - 0.35 * ss(6.95, 7.5, x)); return -0.03 + 0.14 * ss(5.7, 6.2, x) + ridge * (1.25 + 1.6 * max(0, fbm(z * 1.6 + 3, x * 1.2) + 0.35) + 0.5 * fbm(z * 4, x * 4)); };
  const coast = new THREE.PlaneGeometry(1.8, D, 110, 130); coast.rotateX(-H); const q = coast.attributes.position, cc = [];
  for (let i = 0; i < q.count; i++) { const x = q.getX(i) + 6.6, z = q.getZ(i), y = andes(x, z); q.setXYZ(i, x, y, z); let c = C(0xd9c28c).lerp(C(0x7f8a48), ss(5.95, 6.25, x)).lerp(C(0x7d6c5c), ss(0.45, 0.95, y)); c.lerp(C(0xf4f7fa), ss(1.6, 1.95, y + 0.3 * fbm(x * 8, z * 8))); c.multiplyScalar(0.84 + 0.32 * noise(x * 14, z * 14)); cc.push(c.r, c.g, c.b); }
  coast.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); coast.computeVertexNormals(); mesh(p, coast, matte(0xffffff, { vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }));
  const fr = new THREE.Shape(); fr.moveTo(5.7, -0.04); for (let i = 0; i <= 90; i++) { const x = 5.7 + 1.8 * i / 90; fr.lineTo(x, andes(x, zf)); } fr.lineTo(7.5, -0.04);
  mesh(p, new THREE.ShapeGeometry(fr), matte(0x7a624c, { roughness: 1, side: THREE.DoubleSide }), 0, 0, zf + 0.004);
  for (let i = 0; i < 40; i++) { const x = 6.05 + 1.35 * seed(i * 1.7), y = (andes(x, zf) - 0.12) * seed(i * 2.9); if (y > 0.05) pebble(p, x, y, zf, 0.04 + 0.05 * seed(i), 0x94806a); }
  const end = new THREE.PlaneGeometry(D, 1, 130, 1), e = end.attributes.position; for (let i = 0; i < e.count; i++) { const z = -e.getX(i), up = e.getY(i) > 0; e.setXYZ(i, 7.5, up ? andes(7.5, z) : -0.04, z); } end.computeVertexNormals(); mesh(p, end, matte(0x6c5540, { side: THREE.DoubleSide }));
  box(p, 0.52, -B, D, matte(0x7a5c40), 7.25, B / 2 - 0.02, 0, 0.01); box(p, 0.02, -B, D, matte(0x14455e), -7.005, B / 2, 0, 0.004);
  // 구름과 비
  const wx = { normal: -4.3, elnino: 0.6, lanina: -5.0 }[mode], big = mode === 'lanina' ? 1.18 : 1;
  cloudAt(p, 'cb', wx, 1.7, -0.2, 3.7 * big, { sd: 3 }); rainSheet(p, wx, 1.05, -0.1, 2.5 * big, 1.75, { n: mode === 'lanina' ? 330 : 240, col: '70,100,150', a: 0.75, veil: 0.2 });
  if (mode === 'lanina') cloudAt(p, 'cu', -3.0, 2.9, -0.8, 2.2, { sd: 7 });
  if (mode === 'elnino') { cloudAt(p, 'cu', 2.7, 2.5, -0.8, 2.6, { sd: 4 }); rainSheet(p, 2.7, 1.3, -0.7, 1.9, 2.2, { n: 110, col: '80,110,160', a: 0.6, veil: 0.12 }); }
  cloudAt(p, 'cu', mode === 'elnino' ? -4.6 : 2.6, 3.35, -1.2, 1.35, { sd: 9 });
  return { west: [-6.3, 1.4, -0.4], east: [6.9, 2.9, 0], cloud: [wx, 3.1 * big + 0.1, -0.2], rain: [wx, 0.85, 0], surfaceW: [-3.5, 0.06, zf], surfaceC: [0, 0.06, zf], surfaceE: [4.2, 0.06, zf], warmW: [-3.8, -d0 * 0.45, zf], warmE: [4.6, -max(0.1, d3 * 0.5), zf], coldW: [-3.6, -2.9, zf], coldE: [3.6, -2.4, zf], thermoW: [-4, -dt(-4), zf], thermoC: [0, -dt(0), zf], thermoE: [4.8, -dt(4.8), zf], upwell: [4.9, -2.1, zf], upwellTop: [4.9, -max(0.25, d3 + 0.1), zf], airW: [-4.6, 0.7, 1], airE: [4.6, 0.7, 1], indonesia: [-6.2, 0.5, zf], peru: [6.7, 0.6, zf], bottom: [0, B, zf] };
}

// ── 지구 대기 대순환: 오른쪽 옆면에 남북 세 순환 고리(화살표는 2D)
export function circulation(p) {
  const R = 3;
  cloudyEarth(p, 0, 0, 0, R, { lon: 22, tilt: 0 });
  const at = { center: [0, 0, 0], north: [0, R, 0], south: [0, -R, 0] };
  const cells = [[0, 30, 0.5, 0xf28a3a, 'hadley'], [30, 60, 0.4, 0x6cab4a, 'ferrel'], [60, 90, 0.33, 0x4a90d4, 'polar']];
  for (const sg of [1, -1]) for (const [a, b, h, col, name] of cells) {
    const r0 = R * 1.035, r1 = R * 1.035 + h, gap = 1.6, lo = (a + gap) * PI / 180, hi = (b - gap) * PI / 180, k = 0.2 / R;
    const pt = (lat, r) => [r * cos(lat), sg * r * sin(lat), 0.02];
    const pts = [...N(9, i => pt(lo + k + (hi - lo - 2 * k) * i / 8, r0)), pt(hi - k * 0.25, r0 + h * 0.12), pt(hi, r0 + h * 0.5), pt(hi - k * 0.25, r1 - h * 0.12), ...N(9, i => pt(hi - k - (hi - lo - 2 * k) * i / 8, r1)), pt(lo + k * 0.25, r1 - h * 0.12), pt(lo, r0 + h * 0.5), pt(lo + k * 0.25, r0 + h * 0.12)];
    const c = new THREE.CatmullRomCurve3(pts.map(v => new THREE.Vector3(...v)), true, 'centripetal');
    const m = mesh(p, new THREE.TubeGeometry(c, 200, 0.05, 12, true), paint(col, { roughness: 0.35 })); m.userData.noShadow = true;
    const sh = new THREE.Shape(c.getPoints(160).map(v => new THREE.Vector2(v.x, v.y))); const f = mesh(p, new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide })); f.userData.noShadow = true;
    const key = name + (sg > 0 ? 'N' : 'S'), mid = (lo + hi) / 2;
    at[key] = pt(mid, (r0 + r1) / 2); at[key + 'In'] = pt(mid, r0); at[key + 'Out'] = pt(mid, r1); at[key + 'Lo'] = pt(lo, (r0 + r1) / 2); at[key + 'Hi'] = pt(hi, (r0 + r1) / 2);
  }
  for (const d of [0, 30, 60]) for (const sg of d ? [1, -1] : [1]) { const t = d * sg * PI / 180, key = d ? d + (sg > 0 ? 'N' : 'S') : '0'; at['lat' + key] = [R * cos(t), R * sin(t), 0.1]; at['front' + key] = [0, R * sin(t), R * cos(t)]; at['left' + key] = [-R * cos(t), R * sin(t), 0]; }
  for (const d of [15, 45, 75]) for (const sg of [1, -1]) { const t = d * sg * PI / 180; at['wind' + d + (sg > 0 ? 'N' : 'S')] = [-0.6, R * sin(t), R * cos(t) * 0.97]; }
  return at;
}

// ── 바다에 뜬 얼음과 육지의 빙하
export function iceSeaLand(p) {
  const D = 4.2, zf = D / 2, sea = 0, B = -2.6;
  // 육지
  const ground = x => x < 0.6 ? B : mix(B, 0.55, ss(0.6, 2.2, x)) + 1.5 * ss(3.0, 6.4, x), side = (x, z) => (z > 0 ? 0.22 : 0.85) * ss(0.6, 1.9, abs(z)) * ss(2.0, 4.2, x);
  const g = new THREE.PlaneGeometry(6.4, D, 200, 100); g.rotateX(-H); const a = g.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const x = a.getX(i) + 3.4, z = a.getZ(i), y = ground(x) + 0.1 * fbm(x * 2, z * 2) + side(x, z); a.setXYZ(i, x, y, z); const c = C(0x8a7a68).lerp(C(0x5f5448), ss(0.4, 0.7, fbm(x * 2.2, z * 2.2 + y))).multiplyScalar(0.85 + 0.3 * noise(x * 11, z * 11)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 1, side: THREE.DoubleSide }));
  const sh = new THREE.Shape(); sh.moveTo(0.2, B); for (let i = 0; i <= 80; i++) { const x = 0.6 + 6 * i / 80; sh.lineTo(x, ground(x) + 0.1 * fbm(x * 2, zf * 2) + side(x, zf)); } sh.lineTo(6.6, B);
  mesh(p, new THREE.ShapeGeometry(sh), matte(0x7d6650, { side: THREE.DoubleSide }), 0, 0, zf);
  for (let i = 0; i < 60; i++) { const x = 1 + 5.4 * seed(i * 1.3), y = B + 0.15 + (ground(x) - B - 0.4) * seed(i * 2.7); if (y > B) rock(p, x, y, zf, 0.05 + 0.09 * seed(i), [0x8a8076, 0x6c6258][i % 2], i, 0.6); }
  // 빙하: 산 위에 쌓여 골짜기를 따라 흘러내리는 두꺼운 얼음(끝은 땅 위)
  const X = 2.15, gy = (x, z) => ground(x) + 0.1 * fbm(x * 2, z * 2) + side(x, z);
  const thick = (x, z) => 1.15 * ss(X - 0.05, X + 0.55, x) ** 0.5 * (1 - 0.25 * ss(5.0, 6.6, x)) * sqrt(max(0, 1 - ((z + 0.05 - 0.14 * sin(x * 1.7)) / (1.3 + 0.16 * fbm(x * 2, 3))) ** 2));
  const crv = (x, z) => max(0, sin(x * 9 + 2.2 * abs(z) * 1.6 + 5 * fbm(x * 1.1, z * 1.6))) ** 10 * ss(-0.1, 0.2, fbm(x * 2.1 + 8, z * 2.4));
  const ice = new THREE.PlaneGeometry(6.55 - X, 2.9, 300, 160); ice.rotateX(-H); const q = ice.attributes.position, cc = [];
  for (let i = 0; i < q.count; i++) { const x = q.getX(i) + (6.55 + X) / 2, z = q.getZ(i) - 0.05; const t = thick(x, z), k = crv(x, z); const y = ground(x) - 0.05 + side(x, z) + t * (1 + 0.22 * fbm(x * 3.2, z * 3.2) + 0.07 * fbm(x * 12, z * 12)) - 0.2 * k * min(1, t * 2); q.setXYZ(i, x, t < 0.001 ? y - 0.1 : y, z); const moraine = exp(-(((z + 0.1 - 0.16 * sin(x * 1.5)) / 0.06) ** 2)) * 0.75 + exp(-(((z - 0.78 - 0.1 * sin(x * 2)) / 0.07) ** 2)) * 0.5; const c = C(0xeaf5fb).lerp(C(0xffffff), ss(3.5, 5.5, x)).lerp(C(0x3f94c8), k * 0.9).lerp(C(0x9fd0e6), ss(0.05, 0.4, fbm(x * 1.8, z * 5)) * 0.5 * (1 - ss(4.5, 6, x))).lerp(C(0x77716a), moraine * (0.55 + 0.6 * noise(x * 16, z * 16))); c.multiplyScalar(0.9 + 0.18 * noise(x * 19, z * 19)); cc.push(c.r, c.g, c.b); }
  ice.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); ice.computeVertexNormals(); mesh(p, ice, matte(0xffffff, { vertexColors: true, roughness: 0.4, side: THREE.DoubleSide }));
  for (let i = 0; i < 90; i++) { const x = 0.95 + 1.35 * seed(i * 1.7), z = -1.9 + 3.8 * seed(i * 2.9); if (ground(x) < -0.05) continue; rock(p, x, gy(x, z) + 0.02, z, 0.04 + 0.13 * seed(i * 5) ** 2, [0x8a8076, 0x74685c, 0x9a9084][i % 3], i, 0.6); }
  // 바다에 뜬 얼음(약 10분의 1만 물 위): 모난 덩어리
  const berg = (x, z, rx, ry, rz, sd) => { const g2 = new THREE.SphereGeometry(1, 180, 130), v = new THREE.Vector3(), c2 = []; const b = g2.attributes.position; for (let i = 0; i < b.count; i++) { v.fromBufferAttribute(b, i).normalize(); const u = v.clone(); const k = 1 + 0.42 * fbm(u.x * 1.5 + sd, u.y * 1.5 + u.z * 1.2) + 0.1 * fbm(u.x * 3.6 + u.y * 2, u.z * 3.6 + sd); v.multiplyScalar(k); const lim = 0.56; let yy = v.y; if (v.y > lim - 0.1) { const t = v.y - (lim - 0.1), peak = max(0, fbm(u.x * 2.4 + sd * 2, u.z * 2.4) + 0.22); yy = lim - 0.1 + min(t, 0.16) * 0.8 + min(1, t * 2.6) * peak * 0.9; v.x *= 1 - 0.18 * cl(t * 2); v.z *= 1 - 0.18 * cl(t * 2); } b.setXYZ(i, v.x * rx, yy * ry, v.z * rz); const c = yy > 0.55 ? C(0xffffff).lerp(C(0xcde8f6), cl(0.45 - fbm(u.x * 4 + sd, u.z * 4 + u.y * 3) * 2.2)) : C(0xbfe4f2).lerp(C(0x5aa3cc), cl(-u.y * 0.8 + 0.25 + fbm(u.x * 2.5 + sd, u.y * 3 + u.z * 2) * 1.3)); c2.push(c.r, c.g, c.b); } g2.setAttribute('color', new THREE.Float32BufferAttribute(c2, 3)); g2.computeVertexNormals(); const nn = g2.attributes.normal; for (let j = 0; j <= 130; j++) { const i0 = j * 181, i1 = i0 + 180, m = new THREE.Vector3().fromBufferAttribute(nn, i0).add(new THREE.Vector3().fromBufferAttribute(nn, i1)).normalize(); nn.setXYZ(i0, m.x, m.y, m.z); nn.setXYZ(i1, m.x, m.y, m.z); } mesh(p, g2, matte(0xffffff, { vertexColors: true, roughness: 0.32, side: THREE.FrontSide }), x, sea - ry * 0.56, z); };
  berg(-3.6, 0.2, 1.55, 1.0, 1.15, 3); berg(-0.9, -0.9, 0.62, 0.5, 0.55, 9); berg(-5.7, -0.8, 0.52, 0.44, 0.45, 5);
  const water = (o, c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.06, transparent: true, opacity: o, clearcoat: 1, depthWrite: false });
  const prof = z => { const sh2 = new THREE.Shape(); sh2.moveTo(-6.475, B); sh2.lineTo(0.62, B); for (let i = 1; i <= 90; i++) { const x = 0.62 + i * 0.02, y = ground(x); if (y >= 0) { sh2.lineTo(x, 0); break; } sh2.lineTo(x, y); } sh2.lineTo(-6.475, 0); return sh2; };
  const bk = new THREE.ShapeGeometry(prof(), 1), bp = bk.attributes.position, bc = []; for (let i = 0; i < bp.count; i++) { const c = C(0x1d4f7c).lerp(C(0x7cc4e6), cl((bp.getY(i) - B) / -B) ** 1.3); bc.push(c.r, c.g, c.b); } bk.setAttribute('color', new THREE.Float32BufferAttribute(bc, 3)); mesh(p, bk, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false }), 0, 0, -D / 2 + 0.02);
  const body = mesh(p, new THREE.ExtrudeGeometry(prof(), { depth: D - 0.02, bevelEnabled: false }), water(0.3, 0x2f8cc0), 0, 0, -D / 2 + 0.01); body.userData.noShadow = true; body.material.userData.plain = true; body.renderOrder = 3;
  const surf = new THREE.PlaneGeometry(7.85, D, 160, 90); surf.rotateX(-H); const s = surf.attributes.position; for (let i = 0; i < s.count; i++) s.setY(i, 0.035 * sin(s.getX(i) * 6 + s.getZ(i) * 4 + 3 * fbm(s.getX(i), s.getZ(i)))); surf.computeVertexNormals(); const sm = mesh(p, surf, water(0.4, 0x6fbfe6), -2.55, 0.005, 0); sm.userData.noShadow = true; sm.material.userData.plain = true; sm.renderOrder = 4;
  box(p, 13.1, 0.4, D, matte(0x6f5a44), 0.05, B - 0.2, 0, 0.02);
  return { seaIce: [-3.6, 0.3, 0.4], seaIceUnder: [-3.6, -1.1, 1.2], landIce: [3.6, ground(3.6) + thick(3.6, 0.2), 0.2], iceEdge: [X + 0.3, ground(X + 0.3) + thick(X + 0.3, 0.6), 0.6], sea: [-5.2, 0.02, 1.2], land: [4.2, -1.2, zf], waterTop: [-6.3, 0, zf], waterBottom: [-6.3, B, zf] };
}

// ── 사막 가장자리 마을. dust면 모래바람
export function goat(p, x, z, s, turn, hex = 0xe8e0d2, graze = false) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn;
  const hd = graze ? [0.66, 0.34] : [0.66, 1.02];
  const f = join(0.07, ell([0, 0.66, 0], [0.46, 0.26, 0.22]), ell([0.24, 0.66, 0], [0.26, 0.28, 0.2]), chain([[0.34, 0.74, 0, 0.14], [(0.34 + hd[0]) / 2 + 0.06, (0.74 + hd[1]) / 2 + (graze ? 0.04 : 0), 0, 0.09], [hd[0], hd[1], 0, 0.09]], 0.06), chain([[hd[0], hd[1], 0, 0.11], [hd[0] + (graze ? 0.1 : 0.2), hd[1] - (graze ? 0.16 : 0.08), 0, 0.055]], 0.05),
    ...[[0.3, 0.13], [0.3, -0.13], [-0.3, 0.14], [-0.3, -0.14]].map(([lx, lz]) => chain([[lx, 0.55, lz, 0.085], [lx + (lx > 0 ? 0.02 : -0.06), 0.3, lz, 0.045], [lx, 0.04, lz, 0.038]], 0.03)));
  blob(g, f, [-0.6, -0.03, -0.32], [1.0, 1.35, 0.32], 0.018, matte(0xffffff, { vertexColors: true, roughness: 0.95 }), (x2, y, z2) => C(y < 0.07 ? 0x3a2e24 : hex).multiplyScalar(1 + 0.22 * fbm(x2 * 9, y * 9 + z2 * 7)).lerp(C(0x8a6a4a), ss(0.12, 0.25, fbm(x2 * 3 + turn, z2 * 3 + y * 2)) * 0.7));
  const horn = matte(0x6a5a48), dk = matte(0x1a140e);
  for (const k of [-1, 1]) { pipe(g, [[hd[0] - 0.02, hd[1] + 0.09, k * 0.05], [hd[0] - 0.1, hd[1] + 0.22, k * 0.09], [hd[0] - 0.24, hd[1] + 0.2, k * 0.13]], t => 0.03 * (1 - 0.8 * t), horn, { n: 12, m: 7 }); pipe(g, [[hd[0] - 0.03, hd[1] + 0.04, k * 0.09], [hd[0] - 0.08, hd[1] - 0.01, k * 0.2]], t => 0.035 * (1 - 0.6 * t), matte(hex), { n: 8, m: 7 }); ball(g, hd[0] + 0.07, hd[1] + 0.03, k * 0.092, 0.018, 0.018, 0.012, dk); }
  pipe(g, [[hd[0] + 0.06, hd[1] - 0.1, 0], [hd[0] + 0.03, hd[1] - 0.24, 0]], t => 0.035 * (1 - 0.8 * t), matte(hex), { n: 8, m: 6 });
  pipe(g, [[-0.44, 0.74, 0], [-0.56, 0.86, 0]], t => 0.04 * (1 - 0.6 * t), matte(hex), { n: 8, m: 7 });
}
function adobe(p, x, z, w, h, d, turn, hex) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const wall = matte(hex, { roughness: 1 }), dark = matte(0x4a3424);
  box(g, w, h, d, wall, 0, h / 2, 0, 0.07);
  for (const s of [-1, 1]) { box(g, w + 0.06, 0.16, 0.14, wall, 0, h + 0.06, s * (d / 2 - 0.07), 0.04); box(g, 0.14, 0.16, d - 0.2, wall, s * (w / 2 - 0.07), h + 0.06, 0, 0.04); }
  for (let i = 0; i < 6; i++) cyl(g, 0.045, 0.045, 0.22, matte(0x8a6238), -w / 2 + 0.2 + i * (w - 0.4) / 5, h - 0.14, d / 2 + 0.06, 10).rotation.x = H;
  box(g, 0.44, 0.82, 0.05, matte(0x7a5232), -w * 0.18, 0.41, d / 2 + 0.01, 0.02); box(g, 0.54, 0.1, 0.1, matte(0x8a6238), -w * 0.18, 0.87, d / 2 + 0.02, 0.02);
  box(g, 0.34, 0.32, 0.05, dark, w * 0.22, h * 0.62, d / 2 + 0.01, 0.02); box(g, 0.42, 0.06, 0.1, matte(0x8a6238), w * 0.22, h * 0.62 - 0.2, d / 2 + 0.02, 0.015); line(g, [w * 0.22, h * 0.62 - 0.16, d / 2 + 0.045], [w * 0.22, h * 0.62 + 0.16, d / 2 + 0.045], matte(0x8a6238), 0.015);
}
export function dryEdge(p, { dust = false } = {}) {
  const W = 14, D = 9;
  const h = (x, z) => 0.05 * fbm(x * 0.8, z * 0.8) + 0.65 * ss(1.5, 5.5, x) * max(0, 0.6 + 2.2 * fbm(x * 0.55 + 2, z * 0.4) + 0.35 * sin(x * 1.7 + z * 0.8));
  land(p, { w: W, d: D, n: 320, h, base: -0.9, layers: [0xc89a62, 0xb4834e, 0xd2aa72, 0x9a6c42],
    color: (x, z) => { const sand = ss(0.2, 3.2, x + 1.2 * fbm(x * 0.6, z * 0.6)); const c = C(0xc4a070).lerp(C(0xa88052), cl(0.5 + 2 * fbm(x * 1.4, z * 1.4))); c.lerp(C(0x8aa04e), ss(-3.6, -5.2, x + 1.6 * fbm(x, z * 1.3)) * 0.85); c.lerp(C(0xe6c88e).lerp(C(0xd9b472), ss(0.5, 0.75, noise(x * 3 + 2 * fbm(x, z), z * 7))), sand); return c; } });
  // 갈라진 땅
  const crack = matte(0x6e4e30); let k = 0;
  const jit = (i, j) => [-3.9 + i * 0.52 + 0.3 * (seed(i * 7 + j * 13) - 0.5), -0.2 + j * 0.5 + 0.3 * (seed(i * 11 + j * 3 + 5) - 0.5)];
  for (let i = 0; i < 10; i++) for (let j = 0; j < 9; j++) { const [x, z] = jit(i, j); for (const [a, b] of [[1, 0], [0, 1]]) { const [x2, z2] = jit(i + a, j + b); if (x2 > 0.7 + 0.4 * seed(k++) || z2 > D / 2 - 0.1) continue; if (seed(i * 3 + j * 17 + a) < 0.14) continue; const m = [(x + x2) / 2 + 0.09 * (seed(k * 5) - 0.5), (z + z2) / 2 + 0.09 * (seed(k * 9) - 0.5)]; line(p, [x, h(x, z) + 0.012, z], [m[0], h(...m) + 0.012, m[1]], crack, 0.017); line(p, [m[0], h(...m) + 0.012, m[1]], [x2, h(x2, z2) + 0.012, z2], crack, 0.014); } }
  adobe(p, -3.1, -1.9, 2.0, 1.35, 1.6, 0.18, 0xd8ac76); adobe(p, -0.9, -2.8, 1.6, 1.15, 1.4, -0.14, 0xc89864); adobe(p, -5.2, -2.6, 1.5, 1.05, 1.3, 0.42, 0xcfa070); adobe(p, 0.8, -1.4, 1.35, 1.0, 1.2, -0.4, 0xdcb684);
  // 살아남은 나무와 베어 낸 그루터기
  tree(p, -6.0, 0, -0.9, 1.75, 0); tree(p, -5.9, 0, 1.3, 1.35, 0); tree(p, -4.9, 0, -3.9, 1.5, 0); tree(p, -6.3, 0, -3.3, 1.2, 0);
  const stump = (x, z, s) => { const g = grp(p, x, h(x, z), z); g.scale.setScalar(s); lathe(g, [[0.3, 0], [0.2, 0.07], [0.165, 0.2], [0.16, 0.34], [0, 0.34]], matte(0x7a5232, { roughness: 1 }), 0, 0, 0, 20); cyl(g, 0.15, 0.15, 0.012, matte(0xd9b27a), 0, 0.347, 0, 24); for (const r of [0.045, 0.095]) torus(g, r, 0.007, matte(0xa87c4a), 0, 0.355, 0).rotation.x = H; };
  for (const [x, z, s] of [[-4.6, 0.3, 1], [-3.9, 2.4, 0.85], [-4.9, 3.0, 0.7], [-2.6, 1.2, 0.75], [-1.5, 3.2, 0.9], [-3.2, 3.7, 0.65]]) stump(x, z, s);
  const lg = grp(p, -3.6, 0.16, 1.55); lg.rotation.y = 0.5; cyl(lg, 0.14, 0.17, 1.5, matte(0x7a5232), 0, 0, 0, 16).rotation.z = H; for (const s of [-1, 1]) cyl(lg, 0.13, 0.13, 0.02, matte(0xd9b27a), s * 0.76, 0, 0, 16).rotation.z = H;
  goat(p, -0.7, 1.4, 1.05, -0.3, 0xece4d6, true); goat(p, 0.8, 2.5, 0.95, PI + 0.5, 0x8a6a4a, true); goat(p, -2.0, 0.2, 0.9, 0.5, 0xd9cdb8);
  const dead = (x, z, s) => { const g = grp(p, x, h(x, z), z); g.scale.setScalar(s); const m = matte(0x8a6a4a, { roughness: 1 }); for (let i = 0; i < 9; i++) { const an = i * 2.4, r = 0.2 + 0.25 * seed(i + x); pipe(g, [[0, 0, 0], [cos(an) * r * 0.5, 0.18, sin(an) * r * 0.5], [cos(an) * r, 0.3 + 0.25 * seed(i * 3 + z), sin(an) * r]], t => 0.016 * (1 - 0.8 * t), m, { n: 8, m: 5, ends: false }); } };
  for (const [x, z, s] of [[1.6, 0.5, 1.1], [2.8, 3.0, 0.85], [0.2, 3.6, 0.9], [4.2, 1.2, 0.8], [-1.9, 2.2, 0.7]]) dead(x, z, s);
  grass(p, [-6.8, -4.6, -4.2, 4.2], { n: 700, h, size: 0.13, cols: [0x8a9a48, 0xa0a858, 0x748a3c] }); grass(p, [-4.6, -1.0, -4.2, 4.2], { n: 120, h, size: 0.09, cols: [0xb89a58, 0xa88a4a] });
  for (let i = 0; i < 26; i++) { const x = -1 + 7.6 * seed(i * 1.9), z = -4 + 8 * seed(i * 2.3 + 4); rock(p, x, h(x, z) + 0.03, z, 0.05 + 0.1 * seed(i * 5) ** 2, 0xa8906c, i); }
  if (dust) {
    const puff = tex(256, 256, (g, w) => { for (let i = 0; i < 70; i++) { const an = seed(i) * 7, r = 70 * sqrt(seed(i + 3)), x = 128 + r * cos(an), y = 128 + r * sin(an) * 0.85, rr = 26 + 30 * seed(i + 9), gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(255,255,255,.34)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } });
    const d = (x, y, z, s, c, o) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, color: c, transparent: true, opacity: o, depthWrite: false })); m.position.set(x, y, z); m.scale.set(s * 1.25, s, 1); m.material.rotation = seed(x * 7 + y) * 6; p.add(m); };
    for (let i = 0; i < 150; i++) { const t = seed(i * 1.1), x = 2.2 + 4.3 * t + 0.6 * seed(i * 5), y = 0.35 + 3.0 * seed(i * 2.7) * (0.35 + 0.65 * t), z = -3.8 + 6.6 * seed(i * 3.3); d(x, y, z, 0.9 + 1.3 * seed(i * 7), [0xd9ad6e, 0xc8985a, 0xe6c48c, 0xb8864c][i % 4], 0.72); }
    for (let i = 0; i < 60; i++) d(-3 + 6 * seed(i * 4.1), 0.2 + 1.0 * seed(i * 6.1), -3 + 6 * seed(i * 8.3), 0.6 + 0.9 * seed(i), 0xdcb47c, 0.3);
  }
  return { village: [-3.1, 1.7, -1.9], dryGround: [-0.6, 0.05, 2.0], sand: [4.6, h(4.6, 1.5) + 0.1, 1.5], trees: [-6.0, 2.2, -0.9], stump: [-4.6, 0.4, 0.3], goat: [-0.7, 0.9, 1.4], wind: [4.5, 3.0, 0], houses: [-0.9, 1.5, -2.8] };
}

// ── 무더운 여름 거리: 나무 그늘에서 물을 마시는 학생
export function hotStreet(p) {
  const W = 12, D = 7;
  box(p, W, 0.5, D, matte(0xa8a29a), 0, -0.26, 0, 0.04);
  box(p, W, 0.04, 3.0, matte(0x55565c, { roughness: 0.9 }), 0, 0.0, 1.75, 0.008);
  for (let x = -5.2; x < 5.6; x += 1.5) box(p, 0.8, 0.012, 0.1, matte(0xf1ede2), x, 0.025, 1.9, 0.002);
  for (let x = -6; x < 6; x += 0.75) for (let z = -3.5; z < 0.2; z += 0.75) box(p, 0.72, 0.03, 0.72, matte([0xd8cbb4, 0xcfc0a8, 0xdfd4c0][floor(seed(x * 7 + z) * 3)]), x + 0.375, 0.02, z + 0.375, 0.008);
  box(p, W, 0.12, 0.18, matte(0xc9c4bb), 0, 0.04, 0.22, 0.03);
  const build = (x, w, h, hex) => { box(p, w, h, 1.3, matte(hex), x, h / 2, -2.85, 0.04); box(p, w + 0.12, 0.14, 1.42, matte(0x8d8880), x, h + 0.05, -2.85, 0.03); for (let i = 0; i < floor(w / 0.75); i++) for (let j = 0; j < floor((h - 0.9) / 0.8); j++) { const wx = x - w / 2 + 0.45 + i * 0.75, wy = 1.3 + j * 0.8; box(p, 0.46, 0.5, 0.04, matte(0xf2efe8), wx, wy, -2.19, 0.015); box(p, 0.38, 0.42, 0.04, paint(0x6c93ac, { roughness: 0.12 }), wx, wy, -2.17, 0.01); if ((i + j) % 2 === 0) { box(p, 0.3, 0.2, 0.18, matte(0xdfe2e4), wx, wy - 0.38, -2.1, 0.03); torus(p, 0.065, 0.012, matte(0x8a9098), wx, wy - 0.38, -2.0); } } box(p, w * 0.8, 0.08, 0.5, matte([0xc45a3c, 0x3f7a8a][floor(seed(x) * 2)]), x, 0.95, -1.98, 0.02).rotation.x = 0.22; box(p, w * 0.7, 0.8, 0.04, paint(0x5a6a76, { roughness: 0.15 }), x, 0.45, -2.18, 0.01); };
  build(-4.3, 2.7, 3.6, 0xe6c9a4); build(-1.4, 2.5, 2.8, 0xd9b0a0); build(4.3, 2.9, 4.2, 0xc9d2cc);
  // 가로수와 긴 의자
  const g = grp(p, 1.5, 0, -0.9); g.scale.setScalar(2.35); tree(g, 0, 0, 0, 1, 0); cyl(p, 0.62, 0.62, 0.03, matte(0x6a5038), 1.5, 0.04, -0.9, 40);
  const shade = mesh(p, new THREE.CircleGeometry(1.55, 48), new THREE.MeshBasicMaterial({ color: 0x20242e, transparent: true, opacity: 0.2, depthWrite: false }), 1.2, 0.048, -0.45); shade.rotation.x = -H; shade.scale.set(1.15, 0.8, 1); shade.userData.noShadow = true;
  const kid = grp(p, 0.55, 0.03, -0.25); kid.scale.setScalar(0.82);
  child(kid, 0, 0, { turn: 0.55, shirt: 0xf2b632, hands: [[-0.42, 1.02, 0.12], [0.1, 1.98, 0.5]], elbows: [[-0.44, 1.32, 0.0], [0.56, 1.52, 0.3]], head: [0, 2.2, 0.03] });
  const b = grp(kid, 0, 0, 0); b.rotation.y = 0.55; const bt = grp(b, 0.07, 1.96, 0.55); bt.rotation.x = -1.05; const pm = new THREE.MeshPhysicalMaterial({ color: 0xbfe6f5, roughness: 0.08, transparent: true, opacity: 0.55, clearcoat: 1 }); lathe(bt, [[0, -0.02], [0.095, 0], [0.105, 0.04], [0.105, 0.28], [0.045, 0.37], [0.042, 0.43], [0, 0.43]], pm, 0, -0.12, 0, 28); cyl(bt, 0.092, 0.092, 0.15, paint(0x3f9fd8, { transparent: true, opacity: 0.85 }), 0, -0.01, 0, 24);
  // 뜨거운 차도 위 차와 아지랑이
  const car = grp(p, -3.2, 0.05, 2.35); car.rotation.y = H; box(car, 0.95, 0.36, 1.9, paint(0xe8ecef, { roughness: 0.2 }), 0, 0.42, 0, 0.15); box(car, 0.86, 0.34, 1.0, paint(0xe8ecef, { roughness: 0.2 }), 0, 0.74, -0.08, 0.15); box(car, 0.88, 0.22, 0.86, paint(0x2c3e50, { roughness: 0.1 }), 0, 0.77, -0.08, 0.07); for (const x of [-0.48, 0.48]) for (const z of [-0.6, 0.6]) { cyl(car, 0.23, 0.23, 0.15, matte(0x202328), x, 0.23, z, 28).rotation.z = H; cyl(car, 0.1, 0.1, 0.16, metal(0xc8ced4), x, 0.23, z, 20).rotation.z = H; }
  for (let i = 0; i < 9; i++) { const x = -5.4 + i * 1.25 + 0.3 * seed(i), z = 1.1 + 0.9 * seed(i * 3); const pts = N(24, k => [x + 0.09 * sin(k * 0.75), 0.1 + k * 0.038, z]); const m = tube(p, pts, 0.014, new THREE.MeshBasicMaterial({ color: 0xffb566, transparent: true, opacity: 0.38, depthWrite: false })); m.userData.noShadow = true; }
  return { student: [0.55, 1.7, 0], bottle: [1.0, 1.65, 0.3], shade: [2.6, 0.06, -0.2], tree: [1.5, 3.2, -0.9], road: [-1.0, 0.05, 2.4], building: [-4.3, 3.0, -2.2], aircon: [4.3, 2.0, -2.0], heat: [-3.0, 0.9, 1.3], sun: [4.8, 5.4, -2] };
}

// ── 태양 속: 4분의 1을 잘라 낸 모습
export function sunCut(p) {
  const R = 3;
  const surf = canvas(2048, 1024, (g, W, Hh) => { g.fillStyle = '#f9a01c'; g.fillRect(0, 0, W, Hh); for (let i = 0; i < 16000; i++) { const x = seed(i) * W, v = seed(i * 3 + 1), y = v * Hh, rr = 4 + 9 * seed(i * 7); const k = 1 / max(0.2, sin(v * PI)); g.fillStyle = seed(i * 5) > 0.45 ? `rgba(255,224,110,${0.2 + 0.3 * seed(i * 9)})` : `rgba(228,92,6,${0.16 + 0.24 * seed(i * 11)})`; g.beginPath(); g.ellipse(x, y, rr * min(k, 3), rr * 0.8, 0, 0, 7); g.fill(); } for (let i = 0; i < 9; i++) { const x = seed(i + 40) * W, y = Hh * (0.36 + 0.2 * seed(i + 77)), rr = 6 + 14 * seed(i + 5); g.fillStyle = 'rgba(170,70,10,.75)'; g.beginPath(); g.ellipse(x, y, rr * 1.3, rr, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(100,30,4,.9)'; g.beginPath(); g.ellipse(x, y, rr * 0.7, rr * 0.55, 0, 0, 7); g.fill(); } });
  const cutFace = canvas(1024, 1024, (g, W) => {
    const c = W / 2, r = W / 2 - 2;
    const ring = (r1, stops) => { const gr = g.createRadialGradient(c, c, 0, c, c, r1); stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.beginPath(); g.arc(c, c, r1, 0, 7); g.fill(); };
    ring(r, [[0, '#f07a12'], [0.72, '#f07a12'], [0.85, '#f8941c'], [1, '#ffb634']]);
    for (let i = 0; i < 16; i++) { const an = i / 16 * T2 + 0.1; for (const s of [-1, 1]) { g.strokeStyle = 'rgba(255,226,140,.6)'; g.lineWidth = 6; g.beginPath(); const cx = c + cos(an + s * 0.085) * r * 0.835, cy = c + sin(an + s * 0.085) * r * 0.835; g.ellipse(cx, cy, r * 0.105, r * 0.052, an, 0.3, T2 - 0.5); g.stroke(); } }
    ring(r * 0.7, [[0, '#ffd65a'], [0.45, '#ffc234'], [0.8, '#f59a1e'], [1, '#e56a10']]);
    for (let i = 0; i < 2400; i++) { const an = seed(i) * 7, rr = r * (0.28 + 0.42 * seed(i + 3)); g.fillStyle = `rgba(255,240,170,${0.08 + 0.14 * seed(i + 7)})`; g.beginPath(); g.arc(c + cos(an) * rr, c + sin(an) * rr, 2 + 4 * seed(i + 11), 0, 7); g.fill(); }
    ring(r * 0.29, [[0, '#ffffff'], [0.35, '#fffbe0'], [0.75, '#ffe878'], [1, '#ffce3c']]);
    g.strokeStyle = 'rgba(150,60,0,.55)'; g.lineWidth = 4; for (const k of [0.29, 0.7]) { g.beginPath(); g.arc(c, c, r * k, 0, 7); g.stroke(); }
    g.lineWidth = 8; g.strokeStyle = '#ffd25a'; g.beginPath(); g.arc(c, c, r - 4, 0, 7); g.stroke();
  });
  const g = grp(p, 0, 0, 0); g.rotation.order = 'XYZ'; g.rotation.x = 0.36; g.rotation.y = -0.5;
  const halo = canvas(512, 512, (c2) => { const gr = c2.createRadialGradient(256, 256, 180, 256, 256, 255); gr.addColorStop(0, 'rgba(255,170,30,.55)'); gr.addColorStop(0.35, 'rgba(255,180,40,.22)'); gr.addColorStop(1, 'rgba(255,190,60,0)'); c2.fillStyle = gr; c2.fillRect(0, 0, 512, 512); });
  const hm = art(p, halo, R * 2.84, R * 2.84, 0, 0, -3.2);
  const sphere = (phi0, len, th0, thl) => { const m = art(g, surf, 1, 1, 0, 0, 0); m.geometry = new THREE.SphereGeometry(R, 160, 120, phi0, len, th0, thl); m.material.transparent = false; m.material.depthWrite = true; return m; };
  // +x, +z, 위쪽 4분의 1을 떼어 낸다(구의 phi는 -x에서 시작)
  sphere(PI, 1.5 * PI, 0, PI); sphere(PI / 2, H, H, H);
  const half = (rotY, rotX, from, len) => { const m = art(g, cutFace, 1, 1, 0, 0, 0); const cg = new THREE.CircleGeometry(R, 160, from, len); m.geometry = cg; m.rotation.set(rotX, rotY, 0); m.material.transparent = false; m.material.depthWrite = true; m.material.side = THREE.DoubleSide; return m; };
  half(0, 0, 0, H); half(-H, 0, 0, H); half(0, -H, -H, H);
  g.updateMatrixWorld(true);
  const w = q => { const v = g.localToWorld(new THREE.Vector3(...q)); return [v.x, v.y, v.z]; };
  return { core: w([0.3, 0.3, 0.02]), coreEdge: w([R * 0.29 * 0.71, R * 0.29 * 0.71, 0.02]), radiative: w([R * 0.36, R * 0.36, 0.02]), convective: w([R * 0.6, R * 0.6, 0.02]), surface: w([-R * 0.6, R * 0.55, R * 0.58]), rim: w([R * 0.95, R * 0.1, 0.02]), side: w([0.02, R * 0.4, R * 0.4]), center: w([0, 0, 0]) };
}
