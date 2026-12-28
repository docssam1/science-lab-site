// 고등 지구과학 1단원 「대기와 해양의 상호작용」 부품: 여는 장면·태풍 단면·뇌우의 세 단계·겨울 바다의 눈구름·연안 용승.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import { seed } from './parts-water.js';
import { art } from './parts-m22-u04.js';
import { cloudAt, cloudCanvas, card, rainSheet, cirrus, sat } from './parts-m31-u02.js';
import { seaBlock, boatHull } from './parts-m31-u03-misc.js';
const { grp, box, cyl, mesh, line, tube, torus, paint, matte, metal } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, max, min, abs, round } = Math;
const cl = v => max(0, min(1, v)), ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ball = (p, x, y, z, r, mat) => mesh(p, new THREE.SphereGeometry(r, 24, 18), mat, x, y, z);
const hoop = (p, x, y, z, R, r, mat) => { const m = torus(p, R, r, mat, x, y, z); m.rotation.x = H; return m; };
const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };

// 모양을 직접 정한 구름: 덩어리마다 작은 혹을 둘러 뭉게뭉게하게 하고, 한 장의 그림판에 이어서 굽는다(rect = 장면 좌표).
const puff = (list, n, sd, rr = 0.42) => { const out = [...list]; list.forEach(([x, y, z, rx, ry, rz], i) => { for (let j = 0; j < n; j++) { const a = seed(sd + i * 31 + j) * PI, b = seed(sd + i * 17 + j * 3 + 1) * 2 - 0.6, r = rr * min(rx, ry) * (0.65 + 0.7 * seed(sd + i + j * 7)); out.push([x + cos(a) * rx * 0.92, y + sin(a) * ry * 0.85 * (b > 0 ? 1 : 0.5), z + (seed(sd + j * 13 + i) - 0.35) * rz * 1.3, r, r, r]); } }); return out; };
function cloudShape(p, blobs, rect, { px = 170, z = 0, order = 6, ...o } = {}) {
  const cv = cloudCanvas({ blobs, rect, px, base: -99, baseSoft: 0.14, amp: 0.24, freq: 1.3, soft: 0.11, dens: 13, darkH: 1.8, shade: [0.72, 0.78, 0.88], dark: [0.40, 0.45, 0.57], ...o });
  return card(p, cv, rect[2] - rect[0], rect[3] - rect[1], (rect[0] + rect[2]) / 2, (rect[1] + rect[3]) / 2, z, { order });
}

// 번개: 꺾인 빛줄기
function bolt(p, x, y0, y1, z) {
  const pts = [[x, y0, z]]; let cx = x;
  for (let i = 1; i <= 6; i++) { cx += (seed(i * 7 + x * 3) - 0.5) * 0.34; pts.push([cx, y0 + (y1 - y0) * i / 6, z]); }
  const core = new THREE.MeshBasicMaterial({ color: 0xfff7c2, toneMapped: false }), glow = new THREE.MeshBasicMaterial({ color: 0xffd84d, transparent: true, opacity: 0.45, depthWrite: false, toneMapped: false });
  for (let i = 0; i + 1 < pts.length; i++) { for (const [m, r] of [[core, 0.022], [glow, 0.06]]) { const t = line(p, pts[i], pts[i + 1], m, r * (1 - i * 0.08)); t.userData.noShadow = true; t.renderOrder = 12; } }
}

function argoFloat(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z), dk = matte(0x23282f), st = metal(0xaab3bd); g.scale.setScalar(s);
  P.lathe(g, [[0, -1.55], [0.2, -1.5], [0.24, -1.25], [0.2, -1.15], [0.38, -1.05], [0.42, -0.9], [0.42, 1.1], [0.36, 1.28], [0.14, 1.36], [0, 1.37]], paint(0xf2b91d), 0, 0, 0, 48);
  for (const yy of [-0.85, 0.3, 1.02]) hoop(g, 0, yy, 0, 0.43, 0.04, dk);
  hoop(g, 0, -0.35, 0, 0.62, 0.05, dk); for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; line(g, [cos(a) * 0.42, -0.35, sin(a) * 0.42], [cos(a) * 0.62, -0.35, sin(a) * 0.62], dk, 0.03); }
  cyl(g, 0.16, 0.16, 0.34, paint(0xe9edf1), 0.08, 1.52, 0, 24); cyl(g, 0.06, 0.06, 0.22, st, 0.08, 1.78, 0, 12); cyl(g, 0.022, 0.022, 0.9, dk, -0.14, 1.78, 0, 8);
}

// ── 여는 장면: 바다 위의 적란운, 관측선, 물속의 아르고 플로트, 하늘의 위성
export function opener(p) {
  seaBlock(p, { w: 9.4, h: 3.0, d: 2.8, bed: true });
  const ship = grp(p, -2.6, 0.06, 0.2); ship.scale.setScalar(0.52);
  boatHull(ship, { x0: -2.8, len: 5.6, beam: 0.9, bands: [[-0.35, 0.18, 0xb8392f], [0.18, 0.28, 0xf4f4ef], [0.28, 0.82, 0x23435f]] });
  const wh = paint(0xf4f4ef);
  box(ship, 4.6, 0.06, 1.55, matte(0x8d9aa3), -0.4, 0.78, 0, 0.02); box(ship, 1.9, 0.62, 1.2, wh, -0.3, 1.12, 0, 0.08); box(ship, 1.3, 0.55, 1.0, wh, -0.25, 1.7, 0, 0.1);
  cyl(ship, 0.03, 0.04, 1.3, metal(0xb7bfc8), -0.45, 2.6, 0, 12); ball(ship, -0.45, 3.3, 0, 0.12, wh); cyl(ship, 0.16, 0.2, 0.55, paint(0xb8392f), -1.5, 1.95, 0, 24);
  for (let i = 0; i < 5; i++) box(ship, 0.2, 0.2, 0.02, paint(0x35566e, { roughness: 0.1 }), -0.95 + i * 0.32, 1.18, 0.61, 0.01);
  for (const k of [-1, 1]) line(ship, [1.9, 0.8, 0.5 * k], [3.3, 2.1, 0.28 * k], paint(0xf2b91d), 0.07);
  line(p, [-0.9, 1.13, 0.2], [-0.9, -1.55, 0.4], matte(0x23282f), 0.012);
  const r = grp(p, -0.9, -1.9, 0.4); r.scale.setScalar(0.5);
  for (const yy of [-0.72, 0.68]) hoop(r, 0, yy, 0, 0.66, 0.05, metal(0xb7bfc8));
  for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + 0.2; cyl(r, 0.13, 0.13, 0.86, paint(0xc9cfd6), cos(a) * 0.45, 0.02, sin(a) * 0.45, 24); }
  argoFloat(p, 2.5, -1.55, 0.5, 0.62);
  for (const [x, y] of [[2.75, -0.9], [2.62, -0.55], [2.85, -0.3]]) ball(p, x, y, 0.55, 0.04, new THREE.MeshBasicMaterial({ color: 0xdff8ff, transparent: true, opacity: 0.6 }));
  cloudAt(p, 'cb', 0.6, 1.35, -0.3, 4.3, { sd: 3, order: 6 });
  rainSheet(p, 0.85, 0.72, -0.2, 1.9, 1.3, { n: 160, veil: 0.24, a: 0.8, sd: 4 });
  bolt(p, 0.55, 1.45, 0.08, 0.1);
  cloudAt(p, 'cu', -3.3, 2.55, -0.6, 2.2, { sd: 5, order: 4 });
  const s = grp(p, 3.25, 3.7, 0); s.scale.setScalar(0.42); sat(s);
  return { ship: [-2.6, 1.3, 0.2], argo: [2.5, -1.55, 0.6], sat: [3.25, 3.7, 0], cloud: [0.6, 3.2, -0.3] };
}

// ── 태풍의 연직 단면(눈·눈벽·나선 구름띠·위쪽에서 퍼지는 구름)
export function typhoonCut(p) {
  seaBlock(p, { w: 12.4, h: 0.9, d: 2.2 });
  const list = [];
  for (const k of [-1, 1]) {
    for (let i = 0; i < 9; i++) list.push([k * (1.42 + i * 0.085 + 0.1 * ss(5, 8, i)), 0.82 + i * 0.29, 0, 0.62 - 0.1 * ss(1, 4, i) + 0.16 * ss(5, 8, i), 0.36, 0.55]);   // 눈벽
    list.push([k * 1.75, 0.72, 0.1, 0.85, 0.3, 0.55]);
    for (let i = 0; i < 9; i++) list.push([k * (2.55 + i * 0.4), 3.2 - 0.02 * i * i * 0.6, -0.1, 0.55, 0.34 - 0.022 * i, 0.55]);   // 위쪽에서 퍼지는 구름
    for (let i = 0; i < 7; i++) list.push([k * (3.6 + 0.06 * i), 0.85 + i * 0.31, 0.05, 0.56 - 0.04 * i + 0.1 * ss(4, 6, i), 0.34, 0.5]);   // 나선 구름띠
    list.push([k * 3.6, 0.74, 0.15, 0.85, 0.3, 0.5], [k * 5.3, 0.9, 0.05, 0.6, 0.45, 0.45], [k * 5.3, 1.35, 0.05, 0.38, 0.36, 0.35], [k * 2.65, 0.75, 0.1, 0.4, 0.28, 0.4]);
  }
  cloudShape(p, puff(list, 5, 5), [-6.3, 0.3, 6.3, 4.0], { base: 0.55, order: 7, darkH: 1.6 });
  for (const k of [-1, 1]) {
    cirrus(p, k * 5.0, 3.55, 0.2, 2.6, 0.7, { sd: k > 0 ? 3 : 6, order: 9 });
    rainSheet(p, k * 1.65, 0.34, 0.3, 1.4, 0.62, { n: 130, veil: 0.34, a: 0.95, sd: 4 + k, lean: 0.08 * k });
    rainSheet(p, k * 3.6, 0.34, 0.05, 1.3, 0.62, { n: 80, veil: 0.22, a: 0.8, sd: 9 + k, lean: 0.08 * k });
  }
  return { eye: [0, 2.0, 0.3], wallL: [-1.75, 1.5, 0.5], wallR: [1.75, 1.5, 0.5], band: [3.65, 1.7, 0], top: [-3.6, 3.55, 0], sea: [0, -0.5, 1.1], inL: [-5.6, 0.45, 0.6], inR: [5.6, 0.45, 0.6], outL: [-4.6, 3.85, 0], outR: [4.6, 3.85, 0], rain: [1.65, 0.4, 0.4] };
}

// ── 뇌우의 세 단계(같은 크기로 견준다)
export function cellStage(p, stage) {
  const soil = [0xb98553, 0x9b6a40, 0xc79a66, 0x86603f];
  A.land(p, { w: 4.2, d: 1.6, n: 90, h: (x, z) => 0.02 * A.fbm(x * 3, z * 3), base: -0.32, layers: soil, color: (x, z) => new THREE.Color(0x8cba5e).lerp(new THREE.Color(0x659a45), cl(0.5 + 2.2 * A.fbm(x * 2.3, z * 2.3))) });
  [-1.6, -0.7, 0.9, 1.65].forEach((x, i) => i % 2 ? A.house(p, x, 0, 0.25, 0.24, { roof: i > 1 ? 0x3f6f8f : 0xb4512e }) : A.tree(p, x, 0, 0.1, 0.3, i % 3));
  if (stage === 'grow') cloudShape(p, puff([[0, 1.55, 0, 1.25, 0.45, 0.7], [-0.85, 1.45, 0.1, 0.55, 0.36, 0.5], [0.85, 1.45, 0, 0.6, 0.38, 0.5], [-0.1, 2.15, 0, 0.85, 0.6, 0.65], [0.45, 2.55, 0.1, 0.55, 0.5, 0.5], [-0.35, 2.75, 0, 0.55, 0.48, 0.5], [0.1, 3.25, 0, 0.55, 0.5, 0.5]], 6, 4), [-2.1, 0.95, 2.1, 4.1], { base: 1.3, order: 6, darkH: 1.4 });
  if (stage === 'mature') { cloudAt(p, 'cb', -0.25, 1.25, 0, 3.4, { sd: 3, order: 6 }); rainSheet(p, 0.05, 0.64, 0.2, 2.0, 1.25, { n: 210, veil: 0.32, a: 0.9, sd: 4 }); bolt(p, -0.35, 1.3, 0.05, 0.45); }
  if (stage === 'old') { rainSheet(p, 0.0, 1.0, 0.1, 2.4, 1.85, { n: 80, veil: 0.07, a: 0.55, sd: 12 }); const l = []; for (let i = 0; i < 9; i++) l.push([-1.6 + i * 0.42, 3.05 + 0.12 * sin(i * 1.3), 0, 0.5, 0.28 + 0.08 * seed(i), 0.5]);
    l.push([-0.5, 2.5, 0, 0.5, 0.42, 0.4], [0.55, 2.35, 0.1, 0.38, 0.45, 0.4], [-0.8, 1.95, 0, 0.55, 0.22, 0.4], [0.35, 1.8, 0, 0.7, 0.2, 0.4], [1.2, 2.05, 0, 0.35, 0.16, 0.3]);
    cloudShape(p, puff(l, 4, 9, 0.38), [-2.4, 1.3, 2.4, 3.8], { order: 6, dens: 6.5, soft: 0.17, amp: 0.3, shade: [0.80, 0.84, 0.90], dark: [0.56, 0.61, 0.71], darkH: 1.2 }); }
  return { top: [0, 3.6, 0], cloud: [0, 2.2, 0.4], ground: [0, -0.1, 0.8] };
}

// ── 겨울: 찬 공기가 따뜻한 바다를 건너며 눈구름을 만든다(왼쪽 대륙, 가운데 바다, 오른쪽 산)
export function snowSea(p) {
  const soil = [0x9d7a58, 0x87684a, 0xae8a64, 0x6f563e];
  const west = grp(p, -4.55, 0, 0), sea = grp(p, -0.6, 0, 0), east = grp(p, 3.8, 0, 0);
  A.land(west, { w: 2.6, d: 2.4, n: 90, h: (x, z) => 0.12 + 0.08 * A.fbm(x * 2, z * 2), base: -0.9, layers: soil, color: (x, z) => new THREE.Color(0xc9c2b2).lerp(new THREE.Color(0xf2f4f6), ss(-0.05, 0.25, A.fbm(x * 3, z * 3))) });
  seaBlock(sea, { w: 5.3, h: 0.9, d: 2.4 });
  A.land(east, { w: 3.5, d: 2.4, n: 130, h: (x, z) => 0.08 + 1.35 * Math.exp(-((x - 0.55) ** 2) / 0.45) * (1 + 0.35 * A.fbm(x * 2.4, z * 2.4)), base: -0.9, layers: soil, color: (x, z, y) => new THREE.Color(0x8f9a76).lerp(new THREE.Color(0xf6f8fb), ss(0.12, 0.55, y + 0.35 * A.fbm(x * 4, z * 4))) });
  A.house(east, -1.25, 0.1, 0.5, 0.26, { roof: 0x3f6f8f }); A.house(east, -0.8, 0.14, 0.25, 0.22, { roof: 0xb4512e });
  [[-2.7, 0.55], [-1.6, 0.8], [-0.3, 1.15], [1.0, 1.55], [2.35, 1.95]].forEach(([x, w], i) => cloudAt(p, i < 3 ? 'cu' : 'cb', x, i < 3 ? 1.6 : 1.45, 0.1 * i - 0.2, w * (i < 3 ? 2.0 : 1.55), { sd: 2 + i * 3, order: 5 + i }));
  const snow = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
  for (let i = 0; i < 230; i++) { const x = 1.0 + 3.6 * seed(i * 1.3), y = 0.2 + 1.35 * seed(i * 2.9), z = -0.7 + 1.9 * seed(i * 4.1); const b = ball(p, x, y, z, 0.018 + 0.016 * seed(i), snow); b.userData.noShadow = true; }
  rainSheet(p, 2.25, 0.95, 0.35, 2.6, 1.35, { n: 0, veil: 0.2, col: '150,168,192', sd: 6 });
  return { land: [-4.6, 0.3, 1.2], sea: [-0.6, -0.45, 1.2], small: [-2.7, 2.1, 0], big: [2.35, 3.0, 0.3], snow: [2.0, 0.8, 1.0], mount: [4.35, 1.45, 0], w1: [-4.9, 0.9, 0.4], w2: [-1.9, 0.9, 0.4], w3: [0.7, 0.9, 0.4] };
}

// ── 연안 용승: 동서로 자른 바다(오른쪽이 육지). 따뜻한 표층은 먼바다에 두텁고, 해안에서는 찬 물이 겉면까지 올라온다.
export function upwell(p) {
  const X0 = -5.4, X1 = 3.2, B = -3.0, D = 3.0, zf = D / 2;
  const depth = x => 1.25 * ss(2.9, -1.6, x);
  const tex = canvas(1200, 420, (g, W, Hh) => {
    const im = g.createImageData(W, Hh), C = h => new THREE.Color(h), w0 = C(0xd9764c), w1 = C(0xb9563a), mid = C(0xc7a56a), c0 = C(0x2a7f8a), c1 = C(0x0d3550), c = new THREE.Color();
    for (let i = 0; i < W; i++) { const x = X0 + (X1 - X0) * i / W, td = depth(x); for (let j = 0; j < Hh; j++) { const y = -B * j / Hh, n = (A.fbm(x * 1.3, y * 5)) * 0.1;
      if (y < td + n) c.copy(w0).lerp(w1, ss(0, max(0.4, td), y)); else c.copy(c0).lerp(c1, ss(td + 0.1, td + 2.3, y));
      if (td > 0.04) c.lerp(mid, max(0, 1 - abs(y - td - n) / 0.11) * 0.85 * ss(0.02, 0.25, td));
      c.multiplyScalar(1 + 0.05 * sin(y * 24 + 4 * A.fbm(x * 0.7, y * 2)) + 0.05 * A.fbm(x * 6, y * 9));
      const k = (j * W + i) * 4; im.data[k] = Math.pow(c.r, 1 / 2.2) * 255; im.data[k + 1] = Math.pow(c.g, 1 / 2.2) * 255; im.data[k + 2] = Math.pow(c.b, 1 / 2.2) * 255; im.data[k + 3] = 255; } }
    g.putImageData(im, 0, 0);
  });
  art(p, tex, X1 - X0, -B, (X0 + X1) / 2, B / 2, zf);
  const top = new THREE.PlaneGeometry(X1 - X0, D, 220, 60); top.rotateX(-H); const a = top.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const x = a.getX(i) + (X0 + X1) / 2, z = a.getZ(i); a.setX(i, x); a.setY(i, 0.03 * sin(x * 5 + z * 3 + 3 * A.fbm(x, z)) * 0.6 + 0.03 * A.fbm(x * 3, z * 3)); const c = new THREE.Color(0x2b6f9c).lerp(new THREE.Color(0x4fa9a0), ss(0.2, 1.1, depth(x + 0.5 * A.fbm(x * 2, z * 2)))); c.multiplyScalar(0.95 + 0.12 * A.noise(x * 5, z * 8)); col.push(c.r, c.g, c.b); }
  top.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); top.computeVertexNormals(); mesh(p, top, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.15 }));
  box(p, X1 - X0, 0.4, D, matte(0x7d6448), (X0 + X1) / 2, B - 0.2, 0, 0.02);
  const sh = new THREE.Shape(); [[X1, 0.0], [X1 - 0.45, 0.0], [X1 - 0.8, -0.5], [X1 - 1.4, -1.2], [X1 - 1.9, -2.1], [X1 - 2.6, -2.75], [X1 - 3.2, B], [X1, B]].forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y));
  mesh(p, new THREE.ShapeGeometry(sh), matte(0x8a6a4a, { roughness: 1 }), 0, 0, zf + 0.012);
  const land = grp(p, X1 + 1.35, 0, 0);
  A.land(land, { w: 2.7, d: D, n: 100, h: (x, z) => 0.1 + 0.85 * ss(-0.6, 1.2, x) * (1 + 0.5 * A.fbm(x * 2, z * 2)), base: B - 0.4, layers: [0x8a6a4a, 0x6f5138, 0x9a7a55, 0x5f4a36], color: (x, z, y) => x < -1.0 ? new THREE.Color(0xe2cc98) : new THREE.Color(0x7fb24f).lerp(new THREE.Color(0x3f6f2f), cl(y * 0.8 + 2 * A.fbm(x * 3, z * 3))) });
  A.grass(land, [-0.9, 1.3, -1.2, 1.3], { n: 700, size: 0.06, h: (x, z) => 0.1 + 0.85 * ss(-0.6, 1.2, x) * (1 + 0.5 * A.fbm(x * 2, z * 2)) });
  A.house(land, -0.55, 0.14, 0.6, 0.3, { roof: 0xb4512e }); A.tree(land, 0.5, 0.65, -0.3, 0.45, 1); A.tree(land, 0.95, 0.9, 0.5, 0.4, 0);
  return { warm: [-3.6, -0.45, zf], cold: [-2.2, -2.35, zf], up: [1.35, -1.6, zf], coast: [2.6, 0.0, zf], top: [-1.6, 0.05, 0], land: [4.4, 0.9, 0], off: [-3.6, 0.05, 0.6], line: [-1.6, -1.25, zf], surf: [1.8, 0.05, 0.6], far: [-4.8, 0.05, 0.6] };
}
