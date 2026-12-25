// 중등 2-2 1단원 「식물과 에너지」 3D 부품: 잎 단면, 기공, 세포, 실험 장치, 저장 기관, 식물.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh, clip } from './parts.js';
import { seed, ball, drop } from './parts-water.js';
import { N, fbm, grass, pebble } from './parts-land.js';
import { pipe, flesh, blob, join, ell, cap } from './parts-s51-u04.js';
import { potato } from './parts-s61-u03.js';
import { leaf3 } from './parts-m11-u02-life.js';
import { blade } from './parts-s61-u03.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, hypot, atan2, pow, sign } = Math;
const V = a => new THREE.Vector3(...a);
const C = c => new THREE.Color(c);
export const quiet = m => { m.userData.noShadow = true; return m; };
export const clear = (c, o, x = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.18, transparent: true, opacity: o, depthWrite: false, clearcoat: 0.8, side: THREE.DoubleSide, ...x });
const order = (m, n) => { m.renderOrder = n; return m; };
export const many = (p, geo, mat, list) => { const im = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach((q, i) => { o.position.set(...q.p); o.rotation.set(...(q.r || [0, 0, 0])); o.scale.set(...(q.s || [1, 1, 1])); o.updateMatrix(); im.setMatrixAt(i, o.matrix); if (q.c !== undefined) im.setColorAt(i, C(q.c)); }); p.add(im); return im; };
const SPH = () => new THREE.SphereGeometry(1, 14, 10);
function lumpy(r, amp, f, sd, q = 40) { const g = new THREE.SphereGeometry(1, q, Math.round(q * 0.7)), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + amp * fbm(v.x * f + sd, v.y * f + v.z * f * 0.7 + sd * 1.7) * 2 + amp * 0.6 * fbm(v.z * f + sd, v.x * f - v.y * f); a.setXYZ(i, v.x * r[0] * k, v.y * r[1] * k, v.z * r[2] * k); } g.computeVertexNormals(); return g; }
export const lump = (p, x, y, z, r, mat, { amp = 0.12, f = 1.6, sd = 1, q = 36 } = {}) => mesh(p, lumpy(r, amp, f, sd, q), mat, x, y, z);

// ───────────── 잎 단면
const outline = (cx, cy, a, b, { n = 2.6, amp = 0.05, sd = 1, m = 44 } = {}) => N(m, i => { const t = T2 * i / m, c = cos(t), s = sin(t), k = 1 + amp * sin(3 * t + sd * 2.1) + amp * 0.7 * sin(5 * t + sd * 5.3); return [cx + a * sign(c) * pow(abs(c), 2 / n) * k, cy + b * sign(s) * pow(abs(s), 2 / n) * k]; });
const shrink = (pts, cx, cy, t) => pts.map(([x, y]) => { const d = hypot(x - cx, y - cy) || 1, k = max(0.2, (d - t) / d); return [cx + (x - cx) * k, cy + (y - cy) * k]; });
const shapeOf = pts => new THREE.Shape(pts.map(q => new THREE.Vector2(...q)));
// 앞면(z = front)이 잘린 면인 세포 한 칸. 벽, 속, 벽을 따라 놓인 엽록체
function cut2d(p, cx, cy, a, b, { wall, fill, t = 0.035, depth = 0.34, front = 0, chl = 0, cc = 0x2f7d2a, sd = 1, n = 2.6, amp = 0.05, vac = null, nuc = false, cr = [0.052, 0.034] } = {}) {
  const pts = outline(cx, cy, a, b, { n, amp, sd });
  const g = new THREE.ExtrudeGeometry(shapeOf(pts), { depth: depth - 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.012, bevelOffset: -0.012, bevelSegments: 3, curveSegments: 8 });
  mesh(p, g, flesh(wall), 0, 0, front - depth + 0.02);
  const inner = shrink(pts, cx, cy, t);
  mesh(p, new THREE.ShapeGeometry(shapeOf(inner)), matte(fill, { roughness: 0.6 }), 0, 0, front + 0.004);
  if (vac) mesh(p, new THREE.ShapeGeometry(shapeOf(outline(cx + 0.02 * sin(sd), cy, a * 0.46, b * 0.62, { n: 2.2, amp: 0.1, sd: sd + 4 }))), matte(vac, { roughness: 0.4 }), 0, 0, front + 0.007);
  if (chl) {
    const ring = shrink(pts, cx, cy, t + cr[1] * 1.05), len = [0]; for (let i = 1; i <= ring.length; i++) len.push(len[i - 1] + hypot(ring[i % ring.length][0] - ring[i - 1][0], ring[i % ring.length][1] - ring[i - 1][1]));
    const L = len[ring.length], list = [];
    for (let k = 0; k < chl; k++) { const s = (k + 0.5 + 0.45 * (seed(k * 7 + sd) - 0.5)) / chl * L; let i = 0; while (len[i + 1] < s) i++; const u = (s - len[i]) / (len[i + 1] - len[i] || 1), A = ring[i % ring.length], B = ring[(i + 1) % ring.length]; list.push({ p: [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, front + 0.012], r: [0, 0, atan2(B[1] - A[1], B[0] - A[0])], s: [cr[0] * (0.85 + 0.3 * seed(k + sd)), cr[1] * (0.85 + 0.3 * seed(k + 3 + sd)), 0.028], c: k % 3 ? cc : C(cc).multiplyScalar(1.25).getHex() }); }
    many(p, SPH(), flesh(0xffffff), list);
  }
  if (nuc) { ball(p, cx - a * 0.18, cy - b * 0.25, front, a * 0.2, a * 0.22, 0.025, flesh(0x8a6bb0)); ball(p, cx - a * 0.15, cy - b * 0.23, front + 0.022, a * 0.07, a * 0.07, 0.008, flesh(0x5b3f86)); }
}
export const LEAF = { epi: 0xbcc774, epiIn: 0xf0e6b6, pal: 0x3f7f2c, palIn: 0x9cc957, sp: 0x6c9c3c, spIn: 0xcbe58c, xyl: 0x2f6fc8, xylIn: 0x123a6e, phl: 0xe57d22, phlIn: 0xffd9a8 };
export function leafCut(p, { plain = false } = {}) {
  const W = 6.6, x0 = -W / 2, x1 = W / 2;
  const vx = 0.25, vy = 1.45, vr = 0.74, stomata = [-1.75, 2.25];
  const back = [-0.62, -1.0, -1.38];
  // 뒤쪽 세포들(입체)
  const dotsP = [];
  back.forEach((z, r) => {
    // 위 표피와 아래 표피
    for (const [y, h, top] of [[3.2, 0.34, true], [0.24, 0.3, false]]) { let x = x0, i = 0; while (x < x1 - 0.05) { let w = 0.46 + 0.26 * seed(i * 3 + r * 11 + (top ? 0 : 40)); if (x1 - x - w < 0.3) w = x1 - x; const inHole = !top && r === 0 && stomata.some(s => abs(x + w / 2 - s) < 0.3); if (!inHole) box(p, w - 0.015, h, 0.37, flesh(C(LEAF.epiIn).lerp(C(LEAF.epi), 0.18 + 0.3 * seed(i + r * 7 + y)).getHex()), x + w / 2, y, z, 0.1); x += w; i++; } }
    for (let i = 0; i < 20; i++) {
      const x = x0 + 0.17 + i * (W - 0.34) / 19 + 0.05 * (seed(i + r * 31) - 0.5) + (r % 2 ? 0.07 : -0.03), hgt = 1.02 + 0.16 * seed(i * 5 + r);
      const rr = 0.14 + 0.022 * seed(i * 9 + r), y = 3.01 - hgt / 2 - 0.02;
      mesh(p, new THREE.CapsuleGeometry(rr, hgt - 2 * rr, 10, 20), flesh(C(LEAF.palIn).lerp(C(LEAF.pal), 0.3 + 0.3 * seed(i * 2 + r)).getHex()), min(x, x1 - rr), y, z + 0.03 * (seed(i + r) - 0.5));
      for (let k = 0; k < 16; k++) { const a = -0.3 + 2.4 * seed(k + i * 17 + r * 3) + (i === 19 ? -1.0 : 0), yy = y + (k / 16 - 0.47) * (hgt - 0.12); dotsP.push({ p: [min(x, x1 - rr) + rr * cos(a), yy, z + rr * abs(sin(a))], r: [0, -a + H, 0], s: [0.045, 0.062, 0.02], c: k % 3 ? 0x2f7426 : 0x3d8a30 }); }
    }
    for (let i = 0; i < 26; i++) {
      const col = i % 13, row = floor(i / 13), x = x0 + 0.28 + col * (W - 0.56) / 12 + 0.2 * (seed(i + r * 7) - 0.5) + row * 0.17, y = 0.68 + row * 0.62 + 0.22 * (seed(i * 3 + r) - 0.5);
      if (seed(i * 13 + r * 5) < 0.16) continue;
      const q = 0.22 + 0.07 * seed(i + r * 3), xx = min(max(x, x0 + q), x1 - q);
      lump(p, xx, y, z, [q, q * 0.92, q * 0.9], flesh(C(LEAF.spIn).lerp(C(LEAF.sp), 0.2 + 0.35 * seed(i * 4 + r)).getHex()), { amp: 0.16, f: 1.5, sd: i + r * 30, q: 26 });
      for (let k = 0; k < 10; k++) { const a = seed(k + i * 9 + r) * T2, e = (seed(k * 3 + i + r) - 0.3) * 1.4; dotsP.push({ p: [xx + q * cos(e) * cos(a), y + q * 0.92 * sin(e), z + q * 0.9 * cos(e) * abs(sin(a))], s: [0.05, 0.042, 0.035], c: 0x4c8a2c }); }
    }
  });
  many(p, SPH(), flesh(0xffffff), dotsP);
  // 잎맥: 뒤로 이어지는 다발
  const vb = cyl(p, vr - 0.03, vr - 0.03, 1.3, flesh(0xd5dc9e), vx, vy, -0.98, 48); vb.rotation.x = H;
  // 앞면: 위 표피
  { let x = x0, i = 0; while (x < x1 - 0.05) { let w = 0.5 + 0.28 * seed(i * 7 + 2); if (x1 - x - w < 0.34) w = x1 - x; cut2d(p, x + w / 2, 3.2, w / 2 - 0.006, 0.17 + 0.012 * sin(i * 2.1), { wall: LEAF.epi, fill: LEAF.epiIn, t: 0.038, n: 4, amp: 0.02, sd: i, nuc: i % 3 === 1 }); x += w; i++; } }
  quiet(box(p, W, 0.055, 1.76, clear(0xfdfbe0, 0.6), 0, 3.4, -0.7, 0.025));
  // 책상 조직
  { let x = x0, i = 0; while (x < x1 - 0.1) { let w = 0.3 + 0.07 * seed(i * 5 + 3); if (x1 - x - w < 0.24) w = x1 - x; const h = 1.0 + 0.15 * seed(i * 11 + 1); cut2d(p, x + w / 2, 3.015 - h / 2 - 0.012 * seed(i), w / 2 - 0.012, h / 2, { wall: LEAF.pal, fill: LEAF.palIn, t: 0.032, n: 3, amp: 0.035, sd: i + 9, chl: 13, vac: 0xd9efa6 }); x += w; i++; } }
  // 잎맥을 감싼 세포
  for (let i = 0; i < 17; i++) { const a = T2 * i / 17 + 0.1, cx = vx + (vr + 0.02) * cos(a), cy = vy + (vr - 0.02) * sin(a); if (cy > 1.98) continue; cut2d(p, cx, cy, 0.142, 0.135, { wall: LEAF.sp, fill: 0xd8ea9e, t: 0.028, front: 0.03, n: 2.3, amp: 0.05, sd: i, chl: 4, cr: [0.036, 0.026] }); }
  // 해면 조직
  const sp = [];
  const free = (x, y, r) => y - r > 0.4 && y + r < 1.92 && x - r > x0 && x + r < x1 && hypot(x - vx, y - vy) > vr + 0.14 + r * 0.8 && stomata.every(s => hypot(x - s, (y - 0.5) * 1.3) > 0.27 + r * 0.7) && sp.every(q => hypot(q[0] - x, q[1] - y) > (q[2] + r) * 0.98);
  for (let i = 0; i < 20; i++) { const x = x0 + 0.2 + i * 0.335, r = 0.16 + 0.04 * seed(i + 70); if (free(x, 1.82 - r + 0.08, r)) sp.push([x, 1.82 - r + 0.08, r]); }
  for (let i = 0; i < 18; i++) { const x = x0 + 0.24 + i * 0.37, r = 0.15 + 0.05 * seed(i + 90); if (free(x, 0.42 + r, r)) sp.push([x, 0.42 + r, r]); }
  for (let i = 0; i < 2600 && sp.length < 80; i++) { const r = 0.27 - 0.14 * min(1, i / 2200) * 1, x = x0 + W * seed(i * 1.31 + 0.7), y = 0.45 + 1.45 * seed(i * 2.17 + 5); if (free(x, y, r)) sp.push([x, y, r]); }
  sp.forEach(([x, y, r], i) => cut2d(p, x, y, r * (0.98 + 0.12 * seed(i)), r * (0.94 + 0.1 * seed(i + 4)), { wall: LEAF.sp, fill: LEAF.spIn, t: 0.03, n: 2.1, amp: 0.1, sd: i * 1.7, chl: Math.round(4 + r * 22), cr: [0.048, 0.032] }));
  // 관다발
  const disk = (r, c, z, seg = 48) => mesh(p, new THREE.CircleGeometry(r, seg), matte(c), vx, vy, z);
  torus(p, vr - 0.11, 0.028, flesh(0xaebd6c), vx, vy, 0.01);
  disk(vr - 0.11, 0xeae7b4, 0.008);
  const xc = plain ? 0xa79f7c : LEAF.xyl, xi = plain ? 0x5d5944 : LEAF.xylIn, pc = plain ? 0xb4ac86 : LEAF.phl, pi = plain ? 0xd9d3ae : LEAF.phlIn;
  const vessel = (dx, dy, r) => { const x = vx + dx, y = vy + dy; const c = mesh(p, new THREE.CylinderGeometry(r, r, 0.14, 24, 1, true), flesh(xc), x, y, 0.07); c.rotation.x = H; torus(p, r - r * 0.17, r * 0.22, flesh(xc), x, y, 0.14); mesh(p, new THREE.CircleGeometry(r * 0.72, 24), matte(xi), x, y, 0.11); };
  [[-0.27, 0.19, 0.11], [0.0, 0.2, 0.125], [0.27, 0.19, 0.105], [-0.15, 0.39, 0.1], [0.13, 0.4, 0.095], [-0.01, 0.53, 0.062], [-0.42, 0.33, 0.065], [0.4, 0.34, 0.07], [-0.29, 0.44, 0.05], [0.27, 0.49, 0.05]].forEach(q => vessel(...q));
  for (let i = -4; i <= 4; i++) box(p, 0.11, 0.04, 0.03, flesh(0xc9d488), vx + i * 0.115, vy + 0.0 - abs(i) * 0.004, 0.025, 0.012);
  let k = 0;
  for (let row = 0; row < 4; row++) for (let i = 0; i < 9 - row; i++) { const dx = (i - (8 - row) / 2) * 0.125 + 0.02 * (seed(k) - 0.5), dy = -0.11 - row * 0.12 + 0.015 * (seed(k + 3) - 0.5); k++; if (hypot(dx, dy) > vr - 0.17) continue; cut2d(p, vx + dx, vy + dy, 0.058 + 0.008 * seed(k), 0.056, { wall: pc, fill: pi, t: 0.02, depth: 0.12, front: 0.09, n: 2.8, amp: 0.05, sd: k }); }
  // 아래 표피와 기공
  { let x = x0, i = 0; const seg = [[x0, stomata[0] - 0.33], [stomata[0] + 0.33, stomata[1] - 0.33], [stomata[1] + 0.33, x1]]; for (const [a, b] of seg) { x = a; while (x < b - 0.04) { let w = 0.46 + 0.22 * seed(i * 9 + 5); if (b - x - w < 0.3) w = b - x; cut2d(p, x + w / 2, 0.245, w / 2 - 0.006, 0.152, { wall: LEAF.epi, fill: LEAF.epiIn, t: 0.036, n: 4, amp: 0.02, sd: i + 20, nuc: i % 4 === 2 }); x += w; i++; } } }
  for (const s of stomata) for (const k of [-1, 1]) {
    const cx = s + k * 0.19;
    cut2d(p, cx, 0.215, 0.145, 0.15, { wall: 0x5d9436, fill: 0xbfdd7c, t: 0.026, front: 0.02, n: 2.2, amp: 0.02, sd: k + 3, chl: 5, cr: [0.035, 0.026] });
    tube(p, N(9, j => { const a = -0.95 + 1.9 * j / 8; return [cx - k * 0.128 * cos(a), 0.215 + 0.128 * sin(a), 0.035]; }), 0.026, flesh(0x497a28));
  }
  quiet(box(p, W, 0.035, 0.34, clear(0xfdfbe0, 0.4), 0, 0.075, -1.38, 0.012));
  return { upper: [x0 + 0.5, 3.22, 0.05], cuticle: [1.6, 3.42, 0], pali: [x0 + 0.6, 2.45, 0.05], spongy: [x0 + 0.55, 1.15, 0.05], gap: [stomata[0] + 0.02, 0.62, 0], vein: [vx + vr, vy, 0.05], xylem: [vx + 0.12, vy + 0.4, 0.15], phloem: [vx + 0.1, vy - 0.32, 0.1], lower: [x0 + 0.5, 0.22, 0.05], stoma: [stomata[0], 0.1, 0.05], stoma2: [stomata[1], 0.1, 0.05], guard: [stomata[1] + 0.2, 0.22, 0.1], chl: [x1 - 0.36, 2.3, 0.05] };
}
const floor = Math.floor;

// ───────────── 기공(위에서 본 모습). 긴 쪽이 x
export function stomaTop(p, cx, cz, { open = true, s = 1, W = 6.0, D = 4.6, sd = 3, turn = 0 } = {}) {
  const g = grp(p, cx, 0, cz); g.scale.setScalar(s); g.rotation.y = turn;
  const L = 1.55, outW = open ? 1.22 : 0.92, gapW = open ? 0.46 : 0.0;
  const outer = u => outW * pow(max(0, 1 - pow(abs(u), 2.3)), 0.52), inner = u => abs(u) < 0.66 ? gapW * pow(max(0, 1 - (u / 0.66) ** 2), 0.75) : 0;
  // 표피 세포: 물결 모양 경계
  const seeds = []; const nx = Math.ceil(W / 1.5) + 2, nz = Math.ceil(D / 1.25) + 2;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = (i - (nx - 1) / 2) * 1.5 + (j % 2 ? 0.4 : -0.3) + 0.55 * (seed(i * 7 + j * 13 + sd) - 0.5), z = (j - (nz - 1) / 2) * 1.25 + 0.5 * (seed(i * 11 + j * 5 + sd) - 0.5); if (hypot(x / (L + 0.55), z / (outW + 0.45)) > 1) seeds.push([x, z]); }
  const clipHalf = (poly, n, c) => { const out = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], da = a[0] * n[0] + a[1] * n[1] - c, db = b[0] * n[0] + b[1] * n[1] - c; if (da <= 0) out.push(a); if ((da < 0) !== (db < 0) && da !== db) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; };
  const warp = ([x, z]) => [x + 0.13 * sin(z * 5.2 + sd) + 0.05 * sin(z * 11 + x), z + 0.12 * sin(x * 4.6 + sd * 2) + 0.05 * sin(x * 10.3)];
  const EA = L + 0.05, EB = outW + 0.04;
  seeds.forEach((q, k) => {
    if (abs(q[0]) > W / 2 + 1.4 || abs(q[1]) > D / 2 + 1.4) return;
    let poly = [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]];
    seeds.forEach(o => { if (o === q) return; const n = [o[0] - q[0], o[1] - q[1]], c = (o[0] * o[0] + o[1] * o[1] - q[0] * q[0] - q[1] * q[1]) / 2; poly = clipHalf(poly, n, c); });
    if (poly.length < 3) return;
    const mx = poly.reduce((a, v) => a + v[0], 0) / poly.length, mz = poly.reduce((a, v) => a + v[1], 0) / poly.length, pts = [];
    poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], m = max(1, Math.round(hypot(b[0] - a[0], b[1] - a[1]) / 0.07)); for (let j = 0; j < m; j++) { let v = [a[0] + (b[0] - a[0]) * j / m, a[1] + (b[1] - a[1]) * j / m]; const edge = abs(abs(v[0]) - W / 2) < 0.01 || abs(abs(v[1]) - D / 2) < 0.01; if (!edge) v = warp(v); v = [max(-W / 2, min(W / 2, v[0])), max(-D / 2, min(D / 2, v[1]))]; const d = hypot(v[0] / EA, v[1] / EB); if (d < 1) v = [v[0] / (d || 1), v[1] / (d || 1)]; pts.push(v); } });
    const slim = pts.filter((v, i) => { const u = pts[(i + pts.length - 1) % pts.length]; return hypot(v[0] - u[0], v[1] - u[1]) > 0.03; });
    const sh = new THREE.Shape(slim.map(([x, z]) => new THREE.Vector2(x, -z)));
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.022, bevelOffset: -0.03, bevelSegments: 4 }); geo.rotateX(-H);
    mesh(g, geo, flesh(C(0xdfe6a4).lerp(C(0xf2ecc4), seed(k + sd)).getHex()), 0, 0.02, 0);
  });
  // 가장자리 밑판과 기공 속
  box(g, W, 0.12, D, matte(0xc3cf7e), 0, -0.08, 0, 0.03);
  { const under = mesh(g, new THREE.PlaneGeometry(W - 0.08, D - 0.08), matte(0xb4c466), 0, 0.075, 0); under.rotation.x = -H; }
  if (open) { const hole = mesh(g, new THREE.CircleGeometry(1, 64), matte(0x2c4a22), 0, 0.215, 0); hole.rotation.x = -H; hole.scale.set(L * 0.68, gapW + 0.14, 1); }
  const anchor = {};
  for (const k of [-1, 1]) {
    const m = 60, pts = [];
    for (let i = 0; i <= m; i++) { const u = -0.995 + 1.99 * i / m; pts.push([u * L, -(inner(u) + 0.012) * k]); }
    for (let i = m; i >= 0; i--) { const u = -0.995 + 1.99 * i / m; pts.push([u * L, -max(outer(u), inner(u) + 0.3 * pow(max(0, 1 - u ** 8), 0.5)) * k]); }
    if (k < 0) pts.reverse();
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.13, bevelSize: 0.1, bevelOffset: -0.1, bevelSegments: 8, curveSegments: 8 }); geo.rotateX(-H);
    mesh(g, geo, flesh(0x9cc655), 0, 0.14, 0);
    // 두꺼운 안쪽 세포벽
    pipe(g, N(25, i => { const u = -0.82 + 1.64 * i / 24; return [u * L, 0.43, k * (inner(u) + 0.1)]; }), t => 0.03 + 0.085 * pow(sin(PI * t), 0.5), flesh(0x4f8a2c), { n: 70, m: 14 });
    const list = []; let n = 0;
    for (let i = 0; i < 900 && n < 30; i++) {
      const u = -0.84 + 1.68 * seed(i * 1.7 + k + sd), lo = inner(u) + 0.3, hi = max(outer(u), inner(u) + 0.3) - 0.17; if (hi <= lo) continue;
      const x = u * L, z = k * (lo + (hi - lo) * seed(i * 3.1 + k * 5)); if (list.some(q => hypot(q.p[0] - x, q.p[2] - z) < 0.17)) continue;
      list.push({ p: [x, 0.425, z], r: [0, seed(i) * 3, 0], s: [0.092, 0.05, 0.064], c: n % 3 ? 0x2f7a26 : 0x3f8f30 }); n++;
    }
    many(g, SPH(), flesh(0xffffff), list);
    const zo = k * (open ? 0.92 : 0.6);
    anchor['guard' + (k < 0 ? 'T' : 'B')] = [cx + 0.55 * s, 0.45 * s, cz + zo * s];
    if (list[2]) anchor['chl' + (k < 0 ? 'T' : 'B')] = [cx + list[2].p[0] * s, 0.45 * s, cz + list[2].p[2] * s];
  }
  return { ...anchor, pore: [cx, 0.2, cz], wall: [cx - 0.35 * s, 0.5 * s, cz - (gapW + 0.1) * s], wallOut: [cx - 0.5 * s, 0.35 * s, cz - (outW - 0.12) * s], epi: [cx - (W / 2 - 0.55) * s, 0.2, cz - (D / 2 - 0.55) * s], c: [cx, 0.3, cz] };
}

// ───────────── 잎 세포(위를 자른 모습)와 엽록체
const rrect = (w, h, r, n = 18, wav = 0) => [[1, 1, 0], [-1, 1, H], [-1, -1, PI], [1, -1, 3 * H]].flatMap(([sx, sz, a0]) => N(n + 1, i => { const a = a0 + H * i / n, x = sx * (w / 2 - r) + r * cos(a), z = sz * (h / 2 - r) + r * sin(a); return [x * (1 + wav * sin(z * 3 + 1)), z * (1 + wav * sin(x * 2.4))]; }));
const oval = (a, b, n = 64, f = () => 1) => N(n, i => { const u = T2 * i / n, k = f(u); return [a * k * cos(u), b * k * sin(u)]; });
export function slab(p, pts, y, d, mat, { bevel = 0.02, holes = [], x = 0, z = 0 } = {}) {
  const s = shapeOf(pts.map(([a, b]) => [a, -b]));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(([a, b]) => new THREE.Vector2(a, -b))));
  const g = new THREE.ExtrudeGeometry(s, { depth: max(0.001, d - 2 * bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 4, curveSegments: 24 });
  g.rotateX(-H); return mesh(p, g, mat, x, y - d + bevel, z);
}
const ring = (p, pts, y, r, mat) => tube(p, [...pts, pts[0], pts[1]].map(([x, z]) => [x, y, z]), r, mat, { n: pts.length * 4 });
function nucleus(p, x, y, z, r) {
  slab(p, oval(r, r * 0.95), y + 0.22 * r, 0.3 * r, flesh(0x7a5aa8), { bevel: 0.07 * r, x, z });
  slab(p, oval(r * 0.86, r * 0.81), y + 0.25 * r, 0.06 * r, flesh(0xc5aee0), { bevel: 0.012 * r, x, z });
  for (let i = 0; i < 9; i++) { const a = i * 2.4, k = r * (0.28 + 0.4 * seed(i + 3)); tube(p, N(10, j => [x + k * cos(a) + 0.16 * r * sin(j * 1.4 + i), y + 0.27 * r, z + k * sin(a) * 0.9 + 0.12 * r * cos(j * 1.9 + i * 2)]), 0.02 * r, flesh(0x8a68b8)); }
  ball(p, x + 0.14 * r, y + 0.27 * r, z - 0.08 * r, 0.27 * r, 0.15 * r, 0.25 * r, flesh(0x55357f));
}
function mito(p, x, y, z, s, rot) {
  const g = grp(p, x, y, z); g.rotation.y = rot; g.scale.setScalar(s);
  const cap = (L, r) => [...N(33, i => { const u = -H + PI * i / 32; return [L / 2 + r * cos(u), r * sin(u)]; }), ...N(33, i => { const u = H + PI * i / 32; return [-L / 2 + r * cos(u), r * sin(u)]; })];
  slab(g, cap(0.46, 0.22), 0.16, 0.2, flesh(0xc9542f), { bevel: 0.06 });
  slab(g, cap(0.46, 0.165), 0.175, 0.03, flesh(0xf6c59b), { bevel: 0.006 });
  const pts = [[-0.34, 0.11]];
  for (let i = 0; i < 5; i++) { const x0 = -0.26 + i * 0.125, up = i % 2 ? 1 : -1; pts.push([x0 - 0.03, up * 0.13], [x0, -up * 0.04], [x0 + 0.03, up * 0.13]); }
  pts.push([0.36, -0.07]);
  tube(g, pts.map(([a, b]) => [a, 0.19, b]), 0.022, flesh(0xc9542f), { n: 200 });
}
function chloroSmall(p, x, y, z, s, rot) {
  const g = grp(p, x, y, z); g.rotation.y = rot; g.scale.setScalar(s);
  slab(g, oval(0.42, 0.24), 0.17, 0.23, flesh(0x3f8a34), { bevel: 0.08 });
  slab(g, oval(0.355, 0.185), 0.185, 0.03, flesh(0xb8dc7a), { bevel: 0.006 });
  tube(g, N(20, i => [-0.3 + 0.6 * i / 19, 0.2, 0.04 * sin(i * 0.6)]), 0.011, flesh(0x5e9c40));
  for (const [a, b] of [[-0.2, -0.02], [-0.04, 0.07], [0.06, -0.07], [0.21, 0.03]]) for (let k = 0; k < 3; k++) slab(g, oval(0.068, 0.028, 20), 0.215 + k * 0.014, 0.03, flesh(k % 2 ? 0x2f6e2c : 0x3d8035), { bevel: 0.008, x: a, z: b + (k - 1) * 0.055 });
}
export function leafCell(p) {
  const W = 3.5, D = 4.9;
  slab(p, rrect(W, D, 1.2, 18, 0.018), 0.62, 1.15, flesh(0x8cae4e), { bevel: 0.11, holes: [rrect(W - 0.46, D - 0.46, 1.0, 18, 0.018)] });
  slab(p, rrect(W - 0.2, D - 0.2, 1.1, 18, 0.018), -0.3, 0.26, flesh(0x86a84a), { bevel: 0.08 });
  slab(p, rrect(W - 0.44, D - 0.44, 1.0, 18, 0.018), 0.06, 0.4, flesh(0xe4efb4), { bevel: 0.01 });
  ring(p, rrect(W - 0.52, D - 0.52, 0.97, 18, 0.018), 0.09, 0.042, flesh(0xe08a2c));
  for (const k of [0.1, 0.34]) ring(p, rrect(W - k, D - k, 1.15, 18, 0.018), 0.63, 0.011, flesh(0x6c9138));
  const vac = oval(0.7, 1.35, 64, u => 1 + 0.07 * sin(3 * u + 1) + 0.04 * sin(5 * u));
  slab(p, vac, 0.2, 0.2, flesh(0xc4e6ee, { roughness: 0.25 }), { bevel: 0.07, x: 0.05, z: 0.05 });
  ring(p, vac.map(([a, b]) => [a + 0.05, b + 0.05]), 0.14, 0.032, flesh(0x7fb6c8));
  nucleus(p, -0.55, 0.1, 1.48, 0.46);
  const chl = [[0.1, -1.95, 0.1], [0.95, -1.55, -1.0], [1.15, -0.65, 1.45], [1.2, 0.35, 1.62], [1.12, 1.3, 1.4], [0.62, 1.95, 0.45], [-1.13, 0.55, 1.6], [-1.17, -0.45, 1.5], [-0.93, -1.45, 0.95]];
  chl.forEach(([x, z, a]) => chloroSmall(p, x, 0.06, z, 0.92, a));
  mito(p, -1.13, 0.06, 1.05, 0.62, 1.75); mito(p, 0.35, 0.06, 1.62, 0.62, -0.25); mito(p, -0.45, 0.06, -1.85, 0.62, 0.55);
  many(p, SPH(), matte(0xc7da85), N(150, i => { const a = i * 2.4, q = 0.92 * sqrt((i + 0.5) / 150); return [q * 1.45 * cos(a), q * 2.1 * sin(a)]; }).filter(([x, z]) => hypot(x / 0.85, z / 1.5) > 1 && hypot(x + 0.55, z - 1.48) > 0.55 && chl.every(([a, b]) => hypot(x - a, z - b) > 0.45)).map(([x, z]) => ({ p: [x, 0.07, z], s: [0.022, 0.012, 0.022] })));
  return { wall: [W / 2 - 0.1, 0.65, 0.0], membrane: [-W / 2 + 0.27, 0.12, -0.9], nucleus: [-0.55, 0.3, 1.48], vacuole: [0.05, 0.22, 0.0], chl: [1.2, 0.3, 0.35], chl2: [-1.17, 0.3, -0.45], mito: [0.35, 0.3, 1.62], cytoplasm: [0.55, 0.1, -1.55] };
}
export function chloroBig(p, { x = 0, z = 0 } = {}) {
  const g = grp(p, x, 0, z), a = 2.3, b = 1.35;
  const bowl = (ka, kb, h, mat) => { const geo = new THREE.SphereGeometry(1, 72, 24, 0, T2, H, H); geo.scale(ka, h, kb); return mesh(g, geo, mat, 0, 0, 0); };
  bowl(a, b, 0.75, flesh(0x3f8a34, { side: THREE.DoubleSide }));
  const rim = (ka, kb, iw, y, d, c) => slab(g, oval(ka, kb, 90), y, d, flesh(c), { bevel: 0.02, holes: [oval(ka - iw, kb - iw, 90)] });
  rim(a, b, 0.12, 0.1, 0.14, 0x58a53f);
  rim(a - 0.12, b - 0.12, 0.07, 0.05, 0.08, 0xe9f5c0);
  rim(a - 0.19, b - 0.19, 0.1, 0.09, 0.12, 0x6cae48);
  slab(g, oval(a - 0.27, b - 0.27, 90), 0.0, 0.08, flesh(0xcfe693), { bevel: 0.01 });
  const st = [[-1.45, 0.05, 5], [-0.78, -0.55, 4], [-0.6, 0.42, 6], [0.1, -0.12, 5], [0.62, 0.6, 3], [0.82, -0.52, 5], [1.45, 0.08, 4]];
  const disc = (x0, z0, y, c) => { slab(g, oval(0.275, 0.275, 40), y, 0.09, flesh(c), { bevel: 0.035, x: x0, z: z0 }); slab(g, oval(0.17, 0.17, 32), y + 0.004, 0.012, flesh(C(c).multiplyScalar(1.3).getHex()), { bevel: 0.003, x: x0, z: z0 }); };
  for (const [i, j] of [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6]]) { const [x1, z1] = st[i], [x2, z2] = st[j]; const u = atan2(z2 - z1, x2 - x1), d = hypot(x2 - x1, z2 - z1); const m = box(g, d, 0.035, 0.13, flesh(0x6aa644), (x1 + x2) / 2, 0.14 + 0.03 * (i % 3), (z1 + z2) / 2, 0.012); m.rotation.y = -u; }
  for (const [x0, z0, n] of st) for (let k = 0; k < n; k++) disc(x0 + 0.008 * sin(k * 3 + x0), z0, 0.1 + k * 0.1, k % 2 ? 0x2f6e2c : 0x3c8233);
  many(g, SPH(), matte(0x9cc85c), N(120, i => { const u = i * 2.4, q = 0.9 * sqrt((i + 0.5) / 120); return [q * (a - 0.4) * cos(u), q * (b - 0.4) * sin(u)]; }).filter(([px, pz]) => st.every(([sx, sz]) => hypot(px - sx, pz - sz) > 0.34)).map(([px, pz]) => ({ p: [px, 0.01, pz], s: [0.03, 0.02, 0.03] })));
  return { outer: [x - a + 0.05, 0.1, z + 0.3], inner: [x - a * 0.55, 0.12, z + b * 0.76], granum: [x - 0.6, 0.68, z + 0.42], thylakoid: [x + 0.1, 0.52, z - 0.12], stroma: [x + 0.3, 0.02, z + 0.55], chlC: [x, 0.2, z] };
}

// ───────────── 유리 기구
export function glassTube(p, x, y, z, { r = 0.34, h = 2.6, color = 0xf2bf10, level = 2.0, opacity = 0.55, stopper = true, upside = false, empty = false } = {}) {
  const g = grp(p, x, y, z);
  const prof = [[0.001, 0], [r * 0.55, 0.05], [r * 0.9, 0.18], [r, 0.4], [r, h], [r + 0.05, h + 0.06]];
  if (!empty) {
    const q = r * 0.9;
    order(lathe(g, [[0.001, 0.05], [q * 0.55, 0.09], [q * 0.9, 0.21], [q, 0.42], [q, level]], clear(color, opacity, { clearcoat: 0.3, side: THREE.FrontSide })), 3);
    order(mesh(g, new THREE.CircleGeometry(q, 48), clear(C(color).lerp(C(0xffffff), 0.3).getHex(), min(0.9, opacity + 0.15)), 0, level, 0), 3).rotation.x = -H;
    torus(g, q, 0.014, clear(color, 0.9), 0, level, 0).rotation.x = H;
  }
  order(lathe(g, prof, clear(0xcfe6ee, 0.16)), 6);
  for (const k of [-1, 1]) order(tube(g, prof.map(([a, b]) => [k * a * 0.985, b, 0]), 0.014, clear(0x86b4c8, 0.7), { curve: 'catmullrom', n: 90 }), 7);
  order(torus(g, r + 0.05, 0.028, clear(0x86b4c8, 0.9), 0, h + 0.06, 0), 8).rotation.x = H;
  order(tube(g, [[-r * 0.55, 0.45, r * 0.83], [-r * 0.57, h * 0.55, r * 0.82], [-r * 0.55, h - 0.2, r * 0.83]], 0.022, clear(0xffffff, 0.75)), 9);
  if (stopper) { lathe(g, [[0, h - 0.18], [r * 0.82, h - 0.18], [r * 0.93, h + 0.07], [r * 1.14, h + 0.08], [r * 1.18, h + 0.34], [r * 1.05, h + 0.38], [0, h + 0.38]], matte(0x8a4b3a, { roughness: 0.6 })); torus(g, r * 1.15, 0.012, matte(0x6b362a), 0, h + 0.2, 0).rotation.x = H; }
  return g;
}
export function rack(p, n, { gap = 1.1, z = 0 } = {}) {
  const w = n * gap + 0.4, wood = matte(0xd9a766, { roughness: 0.55 }), dk = matte(0xa8723f);
  box(p, w, 0.2, 1.2, wood, 0, 0.1, z, 0.05);
  for (const k of [-1, 1]) { box(p, 0.16, 1.4, 0.3, dk, k * (w / 2 - 0.1), 0.85, z - 0.45, 0.04); cyl(p, 0.045, 0.045, 0.03, metal(), k * (w / 2 - 0.1), 1.5, z - 0.29).rotation.x = H; }
  box(p, w, 0.22, 0.14, wood, 0, 1.45, z - 0.5, 0.04);
  return N(n, i => (i - (n - 1) / 2) * gap);
}
// 검정말 한 줄기: 마디마다 좁은 잎이 돌려난다
export function hydrilla(p, base, tip, { s = 1, sd = 1, whorls = 14, bend = 0.15 } = {}) {
  const a = V(base), b = V(tip), mid = a.clone().lerp(b, 0.5).add(V([bend * sin(sd * 3), 0, bend * cos(sd * 5)]));
  const c = new THREE.CatmullRomCurve3([a, mid, b]);
  pipe(p, [base, mid.toArray(), tip], t => 0.036 * s * (1 - 0.4 * t), flesh(0x6f9a3a), { n: 40, m: 8 });
  const leaf = new THREE.PlaneGeometry(1, 1, 2, 8), at = leaf.attributes.position;
  for (let i = 0; i < at.count; i++) { const u = at.getY(i) + 0.5, x = at.getX(i); at.setXYZ(i, x * 0.2 * sin(PI * min(1, u * 0.9 + 0.06)), u, -0.22 * u * u + abs(x) * 0.05); }
  leaf.computeVertexNormals();
  const list = [], o = new THREE.Object3D(), up = V([0, 1, 0]);
  for (let k = 0; k < whorls; k++) {
    const t = (k + 0.4) / whorls, P = c.getPoint(t), T = c.getTangent(t), m = 6, len = 0.34 * s * (1 - 0.35 * t * t) * (k > whorls - 3 ? 0.7 : 1);
    const q = new THREE.Quaternion().setFromUnitVectors(up, T);
    for (let j = 0; j < m; j++) { const ang = T2 * j / m + k * 0.55, out = V([cos(ang), 0.45 + 1.1 * t * t, sin(ang)]).normalize().applyQuaternion(q); o.position.copy(P); o.quaternion.setFromUnitVectors(up, out); o.rotateY(seed(k * 7 + j + sd) - 0.5); o.scale.set(len, len * (0.85 + 0.3 * seed(k + j)), len); o.updateMatrix(); list.push({ m: o.matrix.clone(), c: C(0x3f8a2e).lerp(C(0x7cb842), t * 0.7 + 0.25 * seed(k * 3 + j)) }); }
  }
  const im = new THREE.InstancedMesh(leaf, matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.55 }), list.length);
  list.forEach((q, i) => { im.setMatrixAt(i, q.m); im.setColorAt(i, q.c); }); p.add(im);
  for (let j = 0; j < 7; j++) { const ang = j * 0.9; pipe(p, [tip, [tip[0] + 0.07 * s * cos(ang), tip[1] + 0.12 * s, tip[2] + 0.07 * s * sin(ang)]], t => 0.022 * s * (1 - t), flesh(0x86bc48), { n: 8, m: 6, ends: false }); }
}
export function bubble(p, x, y, z, r) { order(ball(p, x, y, z, r, r, r, clear(0xdff4ff, 0.42)), 4); quiet(ball(p, x - r * 0.34, y + r * 0.36, z + r * 0.8, r * 0.26, r * 0.26, r * 0.12, new THREE.MeshBasicMaterial({ color: 0xffffff }))); const t = torus(p, r * 0.94, r * 0.07, clear(0x5f9cc0, 0.75), x, y, z); quiet(t); }
export function beakerG(p, x, y, z, { r = 1, h = 2.4, level = 0, color = 0x8fd0ee, o = 0.22, spout = true, marks = true } = {}) {
  const g = grp(p, x, y, z);
  if (level) {
    order(lathe(g, [[0, 0.06], [r - 0.1, 0.06], [r - 0.05, 0.12], [r - 0.05, level]], clear(color, o, { side: THREE.FrontSide, clearcoat: 0.3 })), 2);
    order(mesh(g, new THREE.CircleGeometry(r - 0.05, 64), clear(C(color).lerp(C(0xffffff), 0.35).getHex(), min(0.8, o + 0.12)), 0, level, 0), 3).rotation.x = -H;
    order(torus(g, r - 0.05, 0.018, clear(C(color).multiplyScalar(0.85).getHex(), 0.9), 0, level, 0), 4).rotation.x = H;
  }
  order(lathe(g, [[0, 0], [r - 0.08, 0], [r - 0.02, 0.03], [r, 0.11], [r, h]], clear(0xcfe6ee, 0.13)), 9);
  const rim = clear(0x8ab8cc, 0.95);
  const pts = N(96, i => { const u = T2 * i / 96, d = atan2(sin(u - H - 0.9), cos(u - H - 0.9)), b = spout ? 0.16 * Math.exp(-((d / 0.22) ** 2)) : 0; return new THREE.Vector3(sin(u) * (r + b), h + b * 0.35, cos(u) * (r + b)); });
  order(mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 180, 0.032, 10, true), rim), 10);
  order(torus(g, r - 0.02, 0.035, rim, 0, 0.05, 0), 1).rotation.x = H;
  for (const k of [-1, 1]) order(line(g, [k * r, 0.1, 0], [k * r, h, 0], clear(0x8ab8cc, 0.6), 0.014), 10);
  order(tube(g, [[-r * 0.8, 0.3, r * 0.62], [-r * 0.8, h - 0.25, r * 0.62]], 0.028, clear(0xffffff, 0.65)), 11);
  if (marks) for (let i = 1; i <= 9; i++) { const a = i % 2 ? 0.14 : 0.26, yy = h * i / 11.5 + 0.1; order(tube(g, N(8, k => { const u = 0.34 + a * k / 7; return [sin(u) * (r + 0.012), yy, cos(u) * (r + 0.012)]; }), 0.011, matte(0x3c5a6e)), 11); }
  return g;
}
// LED 탁상 전등. 빛나는 면의 가운데가 (x, y, z)이고 +x 쪽을 비춘다(dir = -1이면 반대)
export function ledLamp(p, x, y, z, { dir = 1, s = 1, yaw = -0.55 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = yaw * dir; const m = paint(0x2f4a5c, { roughness: 0.3 });
  const bx = -dir * 0.8 * s;
  lathe(g, [[0, 0], [0.62 * s, 0], [0.66 * s, 0.05], [0.6 * s, 0.17], [0.3 * s, 0.22], [0, 0.22]], m, bx, 0, 0);
  cyl(g, 0.06, 0.06, 0.025, matte(0xe8b84a), bx, 0.23, 0.42 * s);
  const mid = [bx - dir * 0.15 * s, y * 0.72 + 0.35, 0];
  pipe(g, [[bx, 0.18, 0], [bx - dir * 0.18 * s, y * 0.4, 0], mid], 0.065 * s, metal(0xb9c2cc), { n: 30, m: 14 });
  pipe(g, [mid, [bx + dir * 0.08 * s, y + 0.3 * s, 0], [-dir * 0.42 * s, y, 0]], 0.065 * s, metal(0xb9c2cc), { n: 30, m: 14 });
  ball(g, mid[0], mid[1], 0, 0.12 * s, 0.12 * s, 0.12 * s, m);
  const head = grp(g, 0, y, 0); head.rotation.z = -dir * H;
  lathe(head, [[0, -0.46 * s], [0.18 * s, -0.44 * s], [0.36 * s, -0.3 * s], [0.56 * s, -0.04 * s], [0.6 * s, 0.02 * s], [0.53 * s, 0.03 * s]], paint(0x2f4a5c, { side: THREE.DoubleSide }), 0, 0, 0);
  torus(head, 0.565 * s, 0.035 * s, metal(0xd8dee4), 0, 0.015, 0).rotation.x = H;
  quiet(cyl(head, 0.52 * s, 0.52 * s, 0.02, new THREE.MeshBasicMaterial({ color: 0xfff1b0, toneMapped: false }), 0, 0.012, 0, 48));
  for (let i = 0; i < 19; i++) { const a = i * 2.4, q = 0.43 * s * sqrt((i + 0.4) / 19); quiet(ball(head, q * cos(a), 0.03, q * sin(a), 0.045, 0.02, 0.045, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }))); }
  return { face: [x, y, z] };
}
// 검정말, 깔때기, 시험관이 든 비커
export function funnelRig(p, x = 0, z = 0, { gas = 0.5, bubbles = true } = {}) {
  const g = grp(p, x, 0, z), R = 1.7, level = 3.15;
  beakerG(g, 0, 0, 0, { r: R, h: 3.6, level, o: 0.2 });
  [[-0.5, -0.2, 1], [0.1, 0.35, 2], [0.55, -0.15, 3], [-0.1, -0.45, 4], [-0.35, 0.45, 5]].forEach(([hx, hz, k]) => hydrilla(g, [hx * 1.2, 0.12, hz], [hx * 0.45, 1.25 + 0.2 * seed(k), hz * 0.5], { sd: k, s: 0.95, whorls: 12, bend: 0.25 }));
  const prof = [[1.38, 0.32], [1.36, 0.42], [0.17, 1.9], [0.14, 2.0], [0.14, 2.95]];
  { const fm = order(lathe(g, prof, new THREE.MeshBasicMaterial({ color: 0xbfe0ee, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide })), 5); quiet(fm); fm.userData.plain = true; }
  for (const k of [-1, 1]) order(tube(g, prof.map(([a, b]) => [k * a, b, 0]), 0.02, clear(0x7fb0c5, 0.85), { curve: 'catmullrom', n: 90 }), 7);
  order(torus(g, 1.38, 0.035, clear(0x7fb0c5, 0.95), 0, 0.33, 0), 6).rotation.x = H;
  order(torus(g, 0.14, 0.018, clear(0x7fb0c5, 0.95), 0, 2.95, 0), 6).rotation.x = H;
  for (const a of [0.5, 2.6, 4.7]) lump(g, 1.36 * cos(a), 0.19, 1.36 * sin(a), [0.17, 0.15, 0.17], matte(0x8e8a80), { amp: 0.25, sd: a * 5, q: 18 });
  const top = 4.85, tr = 0.36, mouth = 2.3, wl = top - 0.12 - gas;
  const tprof = [[tr + 0.04, mouth - 0.02], [tr, mouth + 0.06], [tr, top - 0.4], [tr * 0.9, top - 0.18], [tr * 0.55, top - 0.04], [0.001, top]];
  order(lathe(g, [[tr - 0.04, mouth], [tr - 0.04, wl]], clear(0x3fa4da, 0.5, { side: THREE.FrontSide })), 3);
  order(mesh(g, new THREE.CircleGeometry(tr - 0.04, 40), clear(0x8fd0ee, 0.85), 0, wl, 0), 4).rotation.x = -H;
  order(torus(g, tr - 0.045, 0.022, clear(0x3f8fc0, 0.95), 0, wl, 0), 8).rotation.x = H;
  order(lathe(g, tprof, clear(0xd6ecf4, 0.18)), 12);
  for (const k of [-1, 1]) order(tube(g, tprof.map(([a, b]) => [k * a, b, 0]), 0.018, clear(0x7fb0c5, 0.9), { curve: 'catmullrom', n: 90 }), 13);
  order(torus(g, tr + 0.04, 0.024, clear(0x7fb0c5, 0.95), 0, mouth, 0), 13).rotation.x = H;
  order(tube(g, [[-tr * 0.55, mouth + 0.3, tr * 0.84], [-tr * 0.55, top - 0.45, tr * 0.84]], 0.022, clear(0xffffff, 0.8)), 14);
  if (bubbles) {
    [[-0.3, 1.3, 0.2, 0.075], [0.12, 1.5, -0.05, 0.06], [-0.02, 1.78, 0.04, 0.072], [0.03, 2.12, 0, 0.055], [-0.04, 2.5, 0.02, 0.06], [0.04, 2.95, 0, 0.07], [-0.08, 3.4, 0.05, 0.078], [0.09, 3.85, 0, 0.085], [-0.02, 4.2, 0, 0.065], [0.42, 1.15, 0.1, 0.05], [-0.6, 1.05, 0.15, 0.042]].forEach(([a, b, c, r]) => { if (b < wl - r) bubble(g, a, b, c, r); });
  }
  return { plant: [x - 0.75, 0.75, z + 0.5], funnel: [x + 0.85, 1.05, z + 0.55], tube: [x + tr, 3.9, z], gas: [x, (top + wl) / 2, z + tr], water: [x + R - 0.2, level - 0.3, z + 0.3], beaker: [x + R, 1.2, z], bubble: [x + 0.09, 3.85, z] };
}
// 책상에 놓는 눈금자(숫자 없음). x0에서 왼쪽으로 cm만큼
export function ruler(p, x0, z, { cm = 40, u = 0.13 } = {}) {
  box(p, cm * u + 0.3, 0.07, 0.62, matte(0xf2d160, { roughness: 0.5 }), x0 - cm * u / 2, 0.035, z, 0.015);
  const list = [];
  for (let i = 0; i <= cm; i++) { const big = i % 10 === 0, mid = i % 5 === 0; list.push({ p: [x0 - i * u, 0.075, z - 0.31 + (big ? 0.2 : mid ? 0.14 : 0.09)], s: [big ? 0.04 : 0.018, 0.008, big ? 0.4 : mid ? 0.28 : 0.18] }); }
  many(p, new THREE.BoxGeometry(1, 1, 1), matte(0x3a3527), list);
}
// 성냥개비 꼴 나무 막대와 불꽃
export function splint(p, x, y, z, { fire = false, rot = 0.42 } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = -rot;
  box(g, 0.13, 3.0, 0.07, matte(0xd9a766), 0, 1.5, 0, 0.02);
  box(g, 0.135, 0.36, 0.075, matte(0x2b2119), 0, 0.14, 0, 0.025);
  for (let i = 0; i < 16; i++) quiet(ball(g, 0.075 * (seed(i) - 0.5), 0.3 * seed(i + 5) - 0.02, 0.04, 0.02 + 0.014 * seed(i + 2), 0.024, 0.014, new THREE.MeshBasicMaterial({ color: i % 3 ? 0xff5a1f : 0xffb23c, toneMapped: false })));
  const tip = V([0, 0.05, 0]).applyAxisAngle(V([0, 0, 1]), -rot).add(V([x, y, z]));
  return tip.toArray();
}
export function flame(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const f = (pts, c, o, k, dz) => order(quiet(lathe(g, pts.map(([a, b]) => [a * k, b * k]), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false }), 0, 0, dz)), 20);
  const P = [[0, -0.12], [0.22, 0.0], [0.32, 0.22], [0.26, 0.5], [0.13, 0.8], [0.04, 1.05], [0, 1.18]];
  f(P, 0xff7a1a, 0.72, 1.15, 0); f(P, 0xffb627, 0.9, 0.8, 0.02); f(P, 0xfff1a8, 0.98, 0.48, 0.04);
}

// ───────────── 화분과 잎
export function potC(p, x, z, { r = 0.85, h = 1.2, c = 0xc06f45, soil = true, y = 0 } = {}) {
  const g = grp(p, x, y, z);
  lathe(g, [[0, 0], [r * 0.7, 0], [r * 0.73, 0.04], [r * 0.95, h * 0.82], [r * 1.06, h * 0.83], [r * 1.08, h], [r * 0.95, h], [r * 0.9, h * 0.86], [0, h * 0.86]], matte(c, { roughness: 0.75 }));
  if (soil) { cyl(g, r * 0.9, r * 0.9, 0.06, matte(0x4a3222), 0, h * 0.89, 0); many(g, new THREE.DodecahedronGeometry(1), matte(0xffffff), N(150, i => { const a = i * 2.4, q = r * 0.85 * sqrt((i + 0.5) / 150); return { p: [q * cos(a), h * 0.92 + 0.02 * seed(i), q * sin(a)], r: [i, i * 2, 0], s: [0.035 + 0.035 * seed(i + 1), 0.03, 0.04], c: [0x5c3f2a, 0x3b281b, 0x715038][i % 3] }; })); }
  return { top: y + h * 0.9 };
}
export const stemM = c => flesh(c || 0x7ba341, { roughness: 0.55, clearcoat: 0.2 });
// 잎몸: 밑동이 at, 끝이 dir 쪽. 앞면이 보는 쪽
export function leafAt(p, at, { s = 1, rz = 0, rx = 0, ry = 0, color = '#4f9436', vein = '#b9d88c', paintOn = null, wid = 1, cup = 0.14 } = {}) {
  const g = blade(p, at[0], at[1], at[2], s, color, { rot: [rx, ry, rz], vein, paintOn, stalk: false, cup, wid });
  return g;
}
export function miniPlant(p, x, z, { y = 0, s = 1, pot = true, n = 9, color, sd = 1, r = 0.62 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  let top = 0.05;
  if (pot) top = potC(g, 0, 0, { r, h: r * 1.45 }).top;
  pipe(g, [[0, top - 0.05, 0], [0.05, top + 0.8, 0.02], [-0.02, top + 1.7, 0]], t => 0.065 * (1 - 0.6 * t), stemM(), { n: 24, m: 10 });
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + sd, h = top + 0.3 + 1.4 * i / n, L = 0.3 + 0.1 * seed(i + sd), e = [cos(a) * L, h + 0.14, sin(a) * L];
    pipe(g, [[0, h, 0], [e[0] * 0.55, h + 0.14, e[2] * 0.55], e], 0.024, stemM(), { n: 10, m: 8 });
    const k = grp(g, ...e); k.rotation.y = -a + H; const q = grp(k); q.rotation.x = 1.12 - 0.3 * seed(i * 3 + sd);
    leaf3(q, [0, 0, 0], [0, 0, 0], { L: (0.82 - 0.2 * i / n) * (0.9 + 0.2 * seed(i)), W: 0.27, serr: 0.03, cup: 0.18, droop: 0.2, n: 6, sd: 3, base: color || '#4a9234' });
  }
  return { top: y + (top + 1.6) * s, leaf: [x + 0.55 * s, y + (top + 1.0) * s, z + 0.4 * s], stem: [x, y + (top + 0.4) * s, z + 0.06] };
}
export function foil(p, w, h, d, x, y, z, { rz = 0, sd = 1 } = {}) {
  const g = new THREE.BoxGeometry(w, h, d, 36, 12, 4), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const px = a.getX(i), py = a.getY(i), pz = a.getZ(i); a.setXYZ(i, px + 0.012 * fbm(py * 14 + sd, pz * 14), py + 0.02 * fbm(px * 9 + sd, pz * 11), pz + 0.045 * fbm(px * 8 + sd, py * 8) + 0.014 * fbm(px * 23, py * 23 + sd)); }
  const ng = g.toNonIndexed(); ng.computeVertexNormals();
  const m = mesh(p, ng, metal(0xd4d9de, { roughness: 0.34, flatShading: true }), x, y, z); m.rotation.z = rz; return m;
}
export function tweezers(p, x, y, z, { rz = -0.8, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = rz; g.scale.setScalar(s);
  for (const k of [-1, 1]) pipe(g, [[k * 0.02, 0, 0], [k * 0.13, 0.55, 0], [k * 0.14, 1.3, 0], [k * 0.035, 2.0, 0]], t => 0.028 + 0.03 * sin(PI * min(1, t * 1.1)), metal(0xb9c2cc), { n: 40, m: 10 });
  box(g, 0.12, 0.12, 0.1, metal(0xb9c2cc), 0, 2.02, 0, 0.04);
}
export function dropper(p, x, z, { s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  order(lathe(g, [[0, 0.05], [0.47, 0.05], [0.5, 0.12], [0.5, 1.0]], clear(0x6e3208, 0.9, { side: THREE.FrontSide })), 2);
  order(lathe(g, [[0, 0], [0.5, 0], [0.56, 0.08], [0.56, 1.15], [0.5, 1.32], [0.25, 1.48], [0.23, 1.68]], clear(0xc07a2a, 0.45)), 5);
  lathe(g, [[0.27, 1.62], [0.29, 1.66], [0.29, 1.9], [0.25, 1.94], [0, 1.94]], paint(0x23282e));
  N(20, i => { const a = T2 * i / 20; line(g, [0.292 * cos(a), 1.67, 0.292 * sin(a)], [0.292 * cos(a), 1.89, 0.292 * sin(a)], matte(0x3b424a), 0.012); });
  lathe(g, [[0.12, 1.94], [0.11, 2.1], [0.17, 2.26], [0.16, 2.46], [0.09, 2.54], [0, 2.55]], matte(0x8a2f24, { roughness: 0.45 }));
  const lb = mesh(g, new THREE.CylinderGeometry(0.566, 0.566, 0.55, 48, 1, true, -1.0, 2.0), matte(0xf6f1e2, { side: THREE.DoubleSide }), 0, 0.6, 0); order(lb, 6);
  return g;
}
export function cloth(p, w, h, x, y, z, { c = 0x23262d, folds = 7, amp = 0.12, sd = 1 } = {}) {
  const g = new THREE.PlaneGeometry(w, h, 90, 50), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const px = a.getX(i), py = a.getY(i), t = 0.5 - py / h; a.setXYZ(i, px * (1 + 0.04 * t * sin(px * 3)), py + 0.05 * t * t * sin(px * folds + sd), amp * sin(px / w * folds * PI + sd + 0.8 * sin(py)) * (0.35 + 0.65 * t) + 0.03 * fbm(px * 3, py * 3)); }
  g.computeVertexNormals(); return mesh(p, g, matte(c, { side: THREE.DoubleSide, roughness: 0.95 }), x, y, z);
}

// ───────────── 시험관 묶음
export const BTB = { yellow: 0xffe600, green: 0x35a04a, blue: 0x1f5fd0 };
export function foilTube(p, x, y, z, { r = 0.34, h = 2.6, sd = 1 } = {}) {
  const geo = new THREE.LatheGeometry([[0, -0.03], [r * 0.6, 0.02], [r * 0.98, 0.18], [r + 0.045, 0.42], [r + 0.05, h * 0.5], [r + 0.05, h - 0.34], [r + 0.035, h - 0.22]].map(q => new THREE.Vector2(...q)), 40);
  const a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const px = a.getX(i), py = a.getY(i), pz = a.getZ(i), k = 1 + 0.11 * fbm(px * 7 + py * 3 + sd, pz * 7 - py * 5) + 0.05 * fbm(px * 19 + sd, py * 17 + pz * 13); a.setXYZ(i, px * k, py + 0.02 * fbm(px * 9, pz * 9), pz * k); }
  const g = geo.toNonIndexed(); g.computeVertexNormals();
  return mesh(p, g, metal(0xf2f5f8, { roughness: 0.28, flatShading: true, side: THREE.DoubleSide }), x, y, z);
}
export function snail(p, x, y, z, s = 1, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const pts = [], R = i => 0.02 + 0.135 * Math.pow(i / 90, 1.3);
  for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * T2 * 2.35, k = 0.012 + 0.21 * t * t + 0.04 * t; pts.push([cos(a) * k - 0.04, 0.34 + sin(a) * k, 0.07 * (1 - t)]); }
  pipe(g, pts, t => R(t * 90), flesh(0x9a6a34, { roughness: 0.35 }), { n: 140, m: 16 });
  pipe(g, pts.filter((_, i) => i > 16).map(([a, b, c], i) => [a, b, c + R(i + 17) * 0.93]), t => 0.008 + 0.012 * t, flesh(0x5e3c1c), { n: 100, m: 6 });
  pipe(g, [[-0.34, 0.05, 0.03], [-0.1, 0.06, 0.03], [0.18, 0.08, 0.03], [0.33, 0.16, 0.03], [0.4, 0.27, 0.03]], t => 0.03 + 0.05 * sin(PI * min(1, t * 0.9 + 0.08)), flesh(0xb9a684), { n: 40, m: 12 });
  for (const k of [-1, 1]) { pipe(g, [[0.4, 0.28, 0.03 + k * 0.03], [0.48, 0.42, 0.03 + k * 0.08], [0.52, 0.5, 0.03 + k * 0.1]], t => 0.022 * (1 - 0.4 * t), flesh(0xb9a684), { n: 12, m: 6 }); ball(g, 0.525, 0.515, 0.03 + k * 0.102, 0.024, 0.024, 0.024, matte(0x241a12)); }
}
// 마개 있는 시험관 여러 개와 시험관대. list: [{ c, plant, snail, foil }]
export function tubeSet(p, list, { x = 0, gap = 1.1 } = {}) {
  const g = grp(p, x, 0, 0), xs = rack(g, list.length, { gap }), out = {}, names = 'abcd';
  list.forEach((q, i) => {
    const X = xs[i], y = 0.22, r = 0.36, h = 2.7, t = names[i];
    glassTube(g, X, y, 0, { r, h, color: BTB[q.c || 'yellow'], level: 2.12, opacity: q.plant || q.snail ? 0.72 : 0.92 });
    if (q.plant) { hydrilla(g, [X - 0.04, y + 0.16, 0.02], [X + 0.05, y + 1.82, 0], { s: 0.7, sd: i + 2, whorls: 11, bend: 0.04 }); [[0.14, 1.95, 0.05], [-0.1, 1.65, 0.03]].forEach(([a, b, c]) => bubble(g, X + a, y + b, c, 0.032)); }
    if (q.snail) snail(g, X + 0.01, y + 0.62, 0.05, 0.72, { turn: -0.15 });
    if (q.foil) foilTube(g, X, y, 0, { r, h, sd: i + 3 });
    out['top' + t] = [x + X, y + h + 0.4, 0]; out[t] = [x + X, 0, 0.6]; out['liq' + t] = [x + X + r, y + 1.3, 0];
  });
  return out;
}

// ───────────── 잎 실험(같은 모양의 잎)
const LEAFC = '#469431';
const band = (col, y0 = 0.66, y1 = 0.98) => (g, X, Y) => { g.fillStyle = col; g.fillRect(X(-0.8), Y(y1), X(0.8) - X(-0.8), Y(y0) - Y(y1)); };
export function expLeaf(p, x, y, z, s, { color = LEAFC, vein = '#a9cf72', paintOn = null, rot = [0, 0, 0], cup = 0.08, stalk = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot); g.scale.setScalar(s);
  const veinLine = (c, X, Y) => { c.strokeStyle = 'rgba(0,0,0,.055)'; c.lineWidth = 1.6; for (let i = 0; i < 520; i++) { const a = -0.55 + 1.1 * seed(i), b = 1.55 * seed(i + 900); c.beginPath(); c.moveTo(X(a), Y(b)); c.lineTo(X(a + 0.07 * (seed(i + 3) - 0.5)), Y(b + 0.07 * (seed(i + 5) - 0.5))); c.stroke(); } if (paintOn) paintOn(c, X, Y); };
  blade(g, 0, 0, 0, 1, color, { vein, paintOn: veinLine, stalk: false, cup, wid: 0.95 });
  if (stalk) pipe(g, [[0, -0.42, -0.02], [0, -0.16, 0.012], [0, 0.14, 0.004]], t => 0.04 - 0.008 * t, stemM(), { n: 14, m: 10 });
  return g;
}
// 은박지 띠를 감고 클립으로 고정한 잎이 달린 화분
export function foilPlant(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), top = potC(g, 0, 0, { r: 0.95, h: 1.35 }).top;
  pipe(g, [[-0.15, top - 0.1, -0.1], [-0.3, top + 1.1, -0.15], [-0.2, top + 2.4, -0.2]], t => 0.085 * (1 - 0.55 * t), stemM(), { n: 30, m: 12 });
  const side = (at, e, rz, s, c) => { pipe(g, [at, [(at[0] + e[0]) / 2, e[1] + 0.02, (at[2] + e[2]) / 2], e], 0.035, stemM(), { n: 14, m: 8 }); expLeaf(g, e[0], e[1], e[2], s, { rot: [-0.45, 0, rz], stalk: false, color: c || '#4c9a35' }); };
  side([-0.27, top + 0.9, -0.14], [-0.72, top + 1.15, -0.05], 1.35, 0.72);
  side([-0.27, top + 1.55, -0.16], [-0.62, top + 1.95, -0.35], 0.6, 0.66, '#428a2e');
  side([-0.2, top + 2.3, -0.2], [-0.25, top + 2.55, -0.3], 0.12, 0.62, '#57a53c');
  pipe(g, [[-0.27, top + 0.7, -0.14], [0.05, top + 0.95, 0.2], [0.42, top + 1.02, 0.45]], 0.042, stemM(), { n: 16, m: 10 });
  const lx = 0.48, ly = top + 1.02, lz = 0.46, S = 1.5, a = -1.12;
  const L = grp(g, lx, ly, lz); L.rotation.z = a; const T = grp(L); T.rotation.x = -0.28;
  expLeaf(T, 0, 0, 0, S, { cup: 0.02, stalk: false });
  const cy = 0.8 * S;
  foil(T, 1.14 * S, 0.34 * S, 0.11, 0, cy, -0.04, { sd: 3 });
  const c = grp(T, 0.36 * S, cy + 0.19 * S, 0.09); c.rotation.z = 0.12; clip(c, 0, 0, 0, { s: 0.55, color: 0x8b97a6 });
  p.updateMatrixWorld(true);
  const w = (a0, b0) => { const v = T.localToWorld(V([a0, b0, 0.08])); return [v.x, v.y, v.z]; };
  return { leaf: w(0.0, 1.3 * S), foil: w(-0.2 * S, cy), clip: w(0.36 * S, cy + 0.27 * S), pot: [x + 0.6, 0.8, z + 0.8] };
}
export function hotPlate(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z);
  box(g, 3.9, 0.55, 3.5, paint(0xf1ede4), 0, 0.3, 0, 0.16);
  cyl(g, 1.62, 1.66, 0.12, metal(0x8f98a3, { roughness: 0.45 }), 0, 0.62, -0.05);
  cyl(g, 1.45, 1.45, 0.03, paint(0x2d2b29, { roughness: 0.5 }), 0, 0.695, -0.05);
  torus(g, 1.1, 0.012, matte(0x57534e), 0, 0.713, -0.05).rotation.x = H; torus(g, 0.65, 0.012, matte(0x57534e), 0, 0.713, -0.05).rotation.x = H;
  const k = grp(g, 1.25, 0.3, 1.77); cyl(k, 0.19, 0.2, 0.14, paint(0x3a4046), 0, 0, 0.05).rotation.x = H; box(k, 0.035, 0.13, 0.02, matte(0xffffff), 0, 0.07, 0.13, 0.005);
  quiet(ball(g, 0.65, 0.3, 1.76, 0.055, 0.055, 0.03, new THREE.MeshBasicMaterial({ color: 0xff5630, toneMapped: false })));
  return { top: 0.72 };
}
export function bath(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), y = hotPlate(g).top;
  beakerG(g, 0, y, -0.05, { r: 1.38, h: 2.3, level: 1.6, o: 0.16 });
  beakerG(g, 0.05, y + 0.45, -0.05, { r: 0.78, h: 2.5, level: 1.55, color: 0x86c43c, o: 0.34, marks: false, spout: false });
  expLeaf(g, 0.0, y + 0.72, -0.05, 0.86, { color: '#a9c46a', vein: '#cfdc9a', rot: [-0.25, 0.3, 0.22] });
  [[-1.0, 0.25, 0.6, 0.07], [-1.1, 0.8, 0.3, 0.05], [1.05, 0.4, 0.55, 0.08], [0.95, 1.15, 0.6, 0.055], [-0.85, 1.3, 0.75, 0.045], [1.15, 0.85, 0.1, 0.06], [-0.6, 0.2, 1.05, 0.05], [0.5, 0.22, 1.1, 0.065]].forEach(([a, b, c, r]) => bubble(g, a, y + b, c - 0.05, r));
  return { plate: [x + 1.6, 0.4, z + 1.7], water: [x - 1.33, y + 1.0, z], ethanol: [x + 0.8, y + 1.75, z], leaf: [x, y + 1.4, z + 0.1] };
}
export function petri(p, x, z, r = 1.6, { water = false } = {}) {
  const g = grp(p, x, 0, z);
  order(lathe(g, [[0, 0.04], [r - 0.08, 0.04], [r, 0.08], [r, 0.34], [r + 0.06, 0.36], [r + 0.06, 0.04], [r - 0.02, 0]], clear(0xcfe6ee, 0.26)), 6);
  order(torus(g, r + 0.03, 0.03, clear(0x86b4c8, 0.95), 0, 0.36, 0), 8).rotation.x = H;
  order(torus(g, r - 0.02, 0.016, clear(0x86b4c8, 0.7), 0, 0.05, 0), 7).rotation.x = H;
  if (water) { order(cyl(g, r - 0.05, r - 0.05, 0.2, clear(0x8fd0ee, 0.26), 0, 0.15, 0), 3); }
}
export function dishLeaf(p, x, z, o = {}, { r = 1.7, water = false, s = 1.6 } = {}) {
  petri(p, x, z, r, { water });
  const g = grp(p, x, water ? 0.29 : 0.28, z); g.rotation.y = -0.95;
  const lf = expLeaf(g, 0, 0, 0.62 * s, s, { ...o, rot: [-H, 0, 0], cup: 0.03 });
  if (o.flat) lf.traverse(m => { if (m.isMesh && m.material.map) m.material = new THREE.MeshBasicMaterial({ map: m.material.map, side: THREE.DoubleSide, toneMapped: false }); });
  p.updateMatrixWorld(true);
  const w = (a, b) => { const v = g.localToWorld(V([a, 0.06, 0.62 * s - b * s])); return [v.x, v.y, v.z]; };
  return { band: w(0.2, 0.82), tip: w(0, 1.35), base: w(-0.18, 0.35), dish: [x + r, 0.3, z] };
}
export const IOD = { flat: true, color: '#2c2f66', vein: '#5b5c92', paintOn: band('#d9b877') };
export const PALE = { color: '#e8e4bd', vein: '#f7f3d8' };

// ───────────── 눈금실린더와 가지
export function cylinder(p, x, z, { r = 0.62, h = 4.6, level = 3.1, oil = 0.16 } = {}) {
  const g = grp(p, x, 0, z);
  cyl(g, r * 1.55, r * 1.65, 0.24, clear(0x9fc4d6, 0.5), 0, 0.12, 0, 6);
  order(torus(g, r * 0.9, 0.05, clear(0x86b4c8, 0.9), 0, 0.27, 0), 7).rotation.x = H;
  order(lathe(g, [[0, 0.28], [r - 0.05, 0.28], [r - 0.05, level]], clear(0x6fbfe6, 0.3, { side: THREE.FrontSide })), 2);
  order(lathe(g, [[r - 0.048, level], [r - 0.048, level + oil]], clear(0xf2c22c, 0.82, { side: THREE.FrontSide })), 3);
  order(mesh(g, new THREE.CircleGeometry(r - 0.05, 48), clear(0xf6d055, 0.82), 0, level + oil, 0), 4).rotation.x = -H;
  for (const yy of [level, level + oil]) order(torus(g, r - 0.045, 0.018, clear(yy > level ? 0xc99a12 : 0x3f8fc0, 0.95), 0, yy, 0), 8).rotation.x = H;
  order(lathe(g, [[0, 0.26], [r - 0.02, 0.27], [r, 0.32], [r, h], [r + 0.07, h + 0.1]], clear(0xcfe6ee, 0.13)), 9);
  order(torus(g, r + 0.07, 0.03, clear(0x86b4c8, 0.95), 0, h + 0.1, 0), 10).rotation.x = H;
  for (const k of [-1, 1]) order(line(g, [k * r, 0.3, 0], [k * r, h, 0], clear(0x86b4c8, 0.8), 0.016), 10);
  for (let i = 0; i <= 32; i++) { const yy = 0.5 + i * (h - 0.8) / 32, a = i % 4 ? 0.2 : 0.46; order(tube(g, N(9, k => { const u = -0.62 + a * k / 8; return [sin(u) * (r + 0.012), yy, cos(u) * (r + 0.012)]; }), i % 4 ? 0.008 : 0.014, matte(0x35546a)), 11); }
  order(tube(g, [[r * 0.62, 0.5, r * 0.8], [r * 0.62, h - 0.2, r * 0.8]], 0.026, clear(0xffffff, 0.65)), 12);
  return { level: [x + r, level + oil, z], oil: [x - r * 0.5, level + oil * 0.6, z + r * 0.86], scale: [x - r * 0.6, 1.4, z + r * 0.8] };
}
export function branch(p, x, z, { kind = 'leaf' } = {}) {
  const g = grp(p, x, 0, z), m = stemM(0x6f7f3a);
  const main = [[0, 0.5, 0], [0.04, 2.2, 0], [-0.03, 4.0, 0.02], [0.05, 5.4, 0], [0, 6.5, 0]];
  pipe(g, main, t => 0.11 * (1 - 0.62 * t), m, { n: 60, m: 12 });
  const nodes = [[4.75, -1, 0.3], [5.05, 1, -0.3], [5.45, -1, -0.45], [5.75, 1, 0.35], [6.05, -1, 0.25], [6.3, 1, -0.2], [6.5, 0, 0.2]];
  nodes.forEach(([y, k, dz], i) => {
    const e = k ? [k * 0.42, y + 0.26, dz * 0.6] : [0.05, y + 0.22, 0.05];
    pipe(g, [[0.02 * k, y, 0], [e[0] * 0.55, y + 0.2, e[2] * 0.6], e], 0.032, m, { n: 10, m: 8 });
    if (kind === 'bare') { ball(g, ...e, 0.042, 0.042, 0.042, matte(0xb9c98a)); return; }
    expLeaf(g, e[0], e[1], e[2], k ? 0.74 - (i > 4 ? 0.1 : 0) : 0.58, { rot: [-0.25 + 0.3 * dz, k * 0.3, k * -1.05 + (k ? 0.14 * (i - 3) * k : 0.1)], stalk: false, cup: 0.14, color: ['#469431', '#53a23a', '#3f8a2d'][i % 3] });
  });
  if (kind === 'bag') {
    const o = 5.75;
    const geo = new THREE.LatheGeometry([[0.1, -1.45], [0.2, -1.3], [0.85, -1.05], [1.38, -0.4], [1.48, 0.35], [1.3, 1.1], [0.85, 1.55], [0.3, 1.75], [0, 1.77]].map(q => new THREE.Vector2(...q)), 72);
    const a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const px = a.getX(i), py = a.getY(i), pz = a.getZ(i), k = 1 + 0.09 * fbm(px * 2.6 + py * 1.7, pz * 2.6 - py) + 0.04 * sin(atan2(pz, px) * 9 + py * 2) * Math.max(0, -py); a.setXYZ(i, px * k, py, pz * k * 0.82); }
    geo.computeVertexNormals();
    order(quiet(mesh(g, geo, clear(0xdff0f8, 0.17), 0, o, 0)), 20);
    for (let k = 0; k < 11; k++) { const u = -1.3 + 2.6 * k / 10; order(quiet(tube(g, [[0.12 * sin(u), o - 1.42, 0.1 * cos(u)], [0.9 * sin(u), o - 1.0, 0.75 * cos(u)], [1.45 * sin(u), o - 0.1, 1.19 * cos(u)], [1.32 * sin(u + 0.05), o + 0.9, 1.08 * cos(u + 0.05)]], 0.007, clear(0xffffff, 0.5))), 21); }
    for (let i = 0; i < 70; i++) { const u = -1.35 + 2.7 * seed(i * 3.3), v = -0.85 + 1.9 * seed(i * 1.7 + 4), rr = v < -0.4 ? 1.38 + (v + 0.4) * 1.0 : 1.47 - Math.max(0, v - 0.3) * 0.45; order(ball(g, rr * sin(u), o + v, rr * cos(u) * 0.83, 0.032 + 0.025 * seed(i), 0.04 + 0.035 * seed(i), 0.022, clear(0x8fcbec, 0.8)), 22); quiet(ball(g, rr * sin(u) - 0.012, o + v + 0.015, rr * cos(u) * 0.83 + 0.022, 0.009, 0.009, 0.006, new THREE.MeshBasicMaterial({ color: 0xffffff }))); }
    for (let k = 0; k < 3; k++) torus(g, 0.11 + 0.004 * k, 0.026, matte(0xd9472f), 0, o - 1.42 + k * 0.05, 0).rotation.x = H + 0.06 * (k - 1);
  }
  return { leaf: [x - 0.8, 5.9, z + 0.4], stem: [x, 4.3, z + 0.1], top: [x, 7.2, z], bag: [x + 1.35, 5.7, z] };
}

// ───────────── 줄기 단면
export function stemCut(p, { plain = false } = {}) {
  const R = 2.0, Hh = 3.0, y0 = 0, cutA = -0.55, cutB = 1.05;
  const xc = plain ? 0xa29a78 : 0x2f6fc8, xi = plain ? 0x57533f : 0x143a70, pc = plain ? 0xb6ae8a : 0xe57d22, pi = plain ? 0xdcd6b4 : 0xffd9a8;
  const sector = (r0, r1, mat, y = Hh, h = Hh, a0 = cutB, a1 = T2 + cutA) => {
    const s = new THREE.Shape(), n = 90, pt = (r, a) => [r * sin(a), -r * cos(a)];
    s.moveTo(...pt(r1, a0)); for (let i = 1; i <= n; i++) s.lineTo(...pt(r1, a0 + (a1 - a0) * i / n));
    if (r0 > 0.001) for (let i = n; i >= 0; i--) s.lineTo(...pt(r0, a0 + (a1 - a0) * i / n)); else s.lineTo(0, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); g.rotateX(-H); return mesh(p, g, mat, 0, y - h, 0);
  };
  const flat = c => matte(c, { roughness: 0.62 });
  sector(0, 0.82, flat(0xf2eecb)); sector(0.82, 1.22, flat(0xe6e8b0)); sector(1.22, 1.3, flat(0x8fb356)); sector(1.3, 1.86, flat(0xcbe08c)); sector(1.86, 2.0, flat(0x6f9c3a));
  const P = (r, a, y) => [r * sin(a), y, r * cos(a)];
  const bundles = [cutB + 0.035, cutB + 0.83, cutB + 1.62, cutB + 2.41, cutB + 3.2, cutB + 3.98, T2 + cutA - 0.035];
  const cellsOn = (r0, r1, n, rr, c, sd) => { for (let i = 0; i < n; i++) { const r = r0 + (r1 - r0) * sqrt(seed(i * 2.3 + sd)), a = cutB + 0.05 + (T2 + cutA - cutB - 0.1) * ((i + seed(i + sd)) / n); torus(p, rr * (0.8 + 0.5 * seed(i)), 0.011, matte(c), ...P(r, a, Hh + 0.006)).rotation.x = H; } };
  cellsOn(0.06, 0.74, 62, 0.085, 0xc6c08e, 1); cellsOn(1.36, 1.8, 110, 0.07, 0x93b85a, 5); cellsOn(1.88, 1.98, 80, 0.036, 0x4c7a28, 9);
  bundles.forEach((a, k) => {
    const end = k === 0 || k === bundles.length - 1;
    const tri = (dr, da) => P(1.0 + dr, a + da / (1.0 + dr), Hh);
    const vs = [[-0.13, 0, 0.1], [0.0, -0.13, 0.088], [0.0, 0.13, 0.092], [0.1, 0.0, 0.08], [-0.02, 0.0, 0.055], [-0.25, -0.07, 0.066], [-0.25, 0.08, 0.06], [0.11, -0.16, 0.052], [0.11, 0.16, 0.055]];
    vs.forEach(([dr, da, r]) => { if (end && (k ? da > 0.02 : da < -0.02)) return; const q = tri(dr, da); torus(p, r * 0.82, r * 0.26, flesh(xc), q[0], Hh + 0.03, q[2]).rotation.x = H; mesh(p, new THREE.CircleGeometry(r * 0.72, 24), matte(xi), q[0], Hh + 0.012, q[2]).rotation.x = -H; });
    for (let j = 0; j < 22; j++) { const dr = 0.4 + 0.11 * (j % 3) - 0.03, da = -0.24 + 0.48 * ((j % 8) + (j % 3 === 1 ? 0.5 : 0)) / 7.5; if (j % 3 === 2 && abs(da) > 0.17) continue; if (end && (k ? da > 0.02 : da < -0.02)) continue; const q = tri(dr, da); mesh(p, new THREE.CircleGeometry(0.05, 7), matte(pi), q[0], Hh + 0.014, q[2]).rotation.x = -H; torus(p, 0.052, 0.019, flesh(pc), q[0], Hh + 0.025, q[2]).rotation.x = H; }
  });
  const face = (a, k) => {
    const g = grp(p); g.rotation.y = a - H;
    const strip = (r0, r1, c, z = 0.004, ht = Hh) => mesh(g, new THREE.PlaneGeometry(r1 - r0, ht), matte(c, { side: THREE.DoubleSide }), (r0 + r1) / 2, Hh / 2, z * k);
    const cells = (r0, r1, w, h, c) => { const list = []; const nx = Math.max(1, Math.round((r1 - r0) / w)), ny = Math.round(Hh / h); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = r0 + (i + 0.5) * (r1 - r0) / nx, y = (j + 0.5 + (i % 2) * 0.45) * Hh / ny; if (y > Hh - 0.02) continue; list.push([[x, y - Hh / ny / 2, 0.012 * k], [x, y + Hh / ny / 2, 0.012 * k]]); list.push([[x - (r1 - r0) / nx / 2, y + Hh / ny / 2, 0.012 * k], [x + (r1 - r0) / nx / 2, y + Hh / ny / 2, 0.012 * k]]); } list.forEach(([a0, b0]) => line(g, a0, [b0[0], Math.min(Hh, b0[1]), b0[2]], matte(c), 0.006)); };
    cells(0.04, 0.68, 0.2, 0.3, 0xcfc996); cells(1.36, 1.84, 0.16, 0.34, 0x97bc5e);
    const vessel = (r, w) => { strip(r - w, r + w, xc, 0.016); strip(r - w * 0.5, r + w * 0.5, xi, 0.02); const t = mesh(g, new THREE.CylinderGeometry(w, w, Hh, 16, 1, false, k > 0 ? -H : H, PI), flesh(xc), r, Hh / 2, 0.012 * k); t.userData.noShadow = true; for (let j = 0; j < 15; j++) { const rg = mesh(g, new THREE.TorusGeometry(w, 0.012, 8, 20, PI), matte(plain ? 0x6f6a52 : 0x8fc0f2), r, 0.1 + j * 0.2, 0.012 * k); rg.rotation.x = k > 0 ? H : -H; } };
    vessel(0.745, 0.055); vessel(0.875, 0.065); vessel(1.02, 0.072);
    strip(1.2, 1.29, 0x8fb356, 0.018);
    for (let i = 0; i < 3; i++) { const r = 1.375 + i * 0.1; strip(r - 0.044, r + 0.044, pc, 0.018); strip(r - 0.027, r + 0.027, pi, 0.022); for (let j = 0; j < 8; j++) strip(r - 0.04, r + 0.04, pc, 0.026, 0.028), g.children.at(-1).position.y = 0.2 + j * 0.39 + i * 0.12; }
  };
  face(cutB, 1); face(T2 + cutA, -1);
  for (let i = 0; i < 90; i++) { const a = cutB + 0.06 + (T2 + cutA - cutB - 0.12) * i / 89; line(p, P(2.0, a, 0.02), P(2.0, a, Hh - 0.02), matte(0x86b04c), 0.008); }
  torus(p, 0, 0.001, matte(0), 0, 0, 0);
  const on = (r, a, y) => P(r, a, y);
  return { epidermis: on(1.95, -1.6, Hh), cortex: on(1.6, -1.2, Hh), pith: on(0.3, 3.6, Hh), xylem: on(0.88, bundles[5], Hh + 0.05), phloem: on(1.45, bundles[5], Hh + 0.05), bundle: on(1.15, bundles[4], Hh), xylemSide: [0.875 * sin(cutB), 1.5, 0.875 * cos(cutB)], phloemSide: [1.48 * sin(cutB), 1.1, 1.48 * cos(cutB)], cambium: on(1.26, bundles[3], Hh) };
}

// ───────────── 저장 기관
export const bean = (p, x, y, z, s, c, rot = [0, 0, 0]) => { const g = grp(p, x, y, z); g.rotation.set(...rot); g.scale.setScalar(s); ball(g, 0, 0, 0, 0.3, 0.22, 0.22, flesh(c, { roughness: 0.4 })); tube(g, N(9, i => { const a = -0.55 + 1.1 * i / 8; return [0.305 * sin(a), 0.222 * cos(a), 0]; }), 0.018, matte(0x8a6a44)); return g; };
export function grapes(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), m = paint(0x5b2f7a, { roughness: 0.34, clearcoat: 0.6 }), bloom = paint(0x7d5aa0, { roughness: 0.55, clearcoat: 0.2 });
  const rows = [[2.45, 1, 0], [2.1, 5, 0.42], [1.72, 8, 0.66], [1.35, 8, 0.64], [1.0, 6, 0.48], [0.68, 4, 0.3], [0.38, 1, 0]];
  rows.forEach(([y, n, r], i) => { for (let j = 0; j < n; j++) { const a = T2 * j / n + i * 0.6, k = 0.92 + 0.18 * seed(i * 7 + j), rr = j < 7 ? r : 0.2; const c = [rr * cos(a) * k, y + 0.12 * seed(i + j * 3) - 0.06, rr * sin(a) * 0.8 * k]; ball(g, c[0], c[1], c[2], 0.25, 0.28, 0.25, seed(i * 11 + j) < 0.35 ? bloom : m); line(g, [0, c[1] + 0.3, 0], [c[0] * 0.8, c[1] + 0.12, c[2] * 0.8], matte(0x7a8a3a), 0.025); } if (n > 4) ball(g, 0, y - 0.05, 0, 0.26, 0.28, 0.26, m); });
  pipe(g, [[0, 2.0, 0], [0.02, 2.75, 0], [0.2, 3.15, 0]], t => 0.075 - 0.02 * t, matte(0x8a6a34), { n: 20, m: 10 });
  pipe(g, [[0.02, 2.75, 0], [0.35, 2.82, 0.05], [0.5, 3.05, 0.1], [0.4, 3.2, 0.1], [0.34, 3.08, 0.1]], () => 0.02, stemM(), { n: 40, m: 6 });
  const l = grp(g, -0.05, 2.78, -0.05); l.rotation.set(-0.5, 0, 1.0); expLeaf(l, 0, 0, 0, 0.75, { stalk: true, color: '#3f8a30' });
  return g;
}
export function sugarcane(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z);
  const stick = (ox, oz, rz, n, top) => { const s = grp(g, ox, 0, oz); s.rotation.z = rz; let y = 0; for (let i = 0; i < n; i++) { const h = 0.82 + 0.1 * seed(i + ox * 9); lathe(s, [[0, y], [0.21, y], [0.235, y + 0.05], [0.2, y + 0.14], [0.19, y + h * 0.5], [0.2, y + h - 0.1], [0.225, y + h - 0.03], [0.21, y + h]], paint(i % 2 ? 0x8a9a3c : 0x97a444, { roughness: 0.38 })); torus(s, 0.215, 0.022, matte(0xc9c08a), 0, y + 0.06, 0).rotation.x = H; torus(s, 0.225, 0.01, matte(0x5a5226), 0, y + 0.02, 0).rotation.x = H; ball(s, 0, y + 0.13, 0.2, 0.06, 0.09, 0.04, matte(0x7a6a2c)); for (let k = 0; k < 7; k++) quiet(ball(s, 0.2 * sin(k * 2.1 + i), y + 0.2 + (h - 0.35) * seed(k + i), 0.2 * cos(k * 2.1 + i), 0.012, 0.03, 0.012, matte(0x6d6430))); y += h; }
    cyl(s, 0.19, 0.19, 0.02, matte(0xeee3b4), 0, y + 0.01, 0); torus(s, 0.18, 0.026, matte(0x8a8a3c), 0, y + 0.015, 0).rotation.x = H; for (let k = 0; k < 40; k++) { const a = k * 2.4, q = 0.15 * sqrt((k + 0.5) / 40); ball(s, q * cos(a), y + 0.025, q * sin(a), 0.013, 0.008, 0.013, matte(0xb49a58)); }
    if (top) for (let k = 0; k < 4; k++) leafBlade(s, [0, y - 0.15, 0], [(k - 1.5) * 0.9, y + 1.0 - abs(k - 1.5) * 0.3, -0.2 - 0.2 * k], 0.14, '#6a9a34'); };
  stick(-0.35, 0, 0.05, 3, true); stick(0.3, 0.3, -0.04, 2, false);
  const piece = grp(g, 0.1, 0.22, 0.95); piece.rotation.set(0, 0.35, H); lathe(piece, [[0, -0.55], [0.21, -0.55], [0.22, -0.5], [0.2, 0], [0.22, 0.5], [0.21, 0.55], [0, 0.55]], paint(0x97a444, { roughness: 0.38 })); for (const k of [-1, 1]) { cyl(piece, 0.19, 0.19, 0.02, matte(0xeee3b4), 0, k * 0.56, 0); } torus(piece, 0.215, 0.025, matte(0xc9c08a), 0, -0.1, 0).rotation.x = H;
  return g;
}
// 길고 휘어진 잎(벼, 사탕수수)
export function leafBlade(p, from, to, w, color) {
  const a = V(from), b = V(to), mid = a.clone().lerp(b, 0.5); mid.y += 0.55 * a.distanceTo(b) * 0.5;
  const c = new THREE.QuadraticBezierCurve3(a, mid, b), n = 24, pos = [], idx = [], side = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { const t = i / n, P = c.getPoint(t), T = c.getTangent(t); side.crossVectors(T, V([0, 0, 1])).normalize(); const q = w * sin(PI * (0.12 + 0.86 * t)); pos.push(P.x - side.x * q, P.y - side.y * q, P.z, P.x, P.y, P.z - q * 0.35, P.x + side.x * q, P.y + side.y * q, P.z); if (i < n) { const k = i * 3; idx.push(k, k + 3, k + 1, k + 1, k + 3, k + 4, k + 1, k + 4, k + 2, k + 2, k + 4, k + 5); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return mesh(p, g, matte(C(color).getHex(), { side: THREE.DoubleSide, roughness: 0.6 }));
}
export function soybean(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), husk = flesh(0xb9a04e, { roughness: 0.7, clearcoat: 0.1, side: THREE.DoubleSide });
  const podShape = (ox, oz, rot, open) => { const k = grp(g, ox, 0.2, oz); k.rotation.y = rot;
    const half = mat => { const geo = new THREE.SphereGeometry(1, 64, 32, 0, T2, H, H); const a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const px = a.getX(i), py = a.getY(i), pz = a.getZ(i), sw = 0.8 + 0.2 * abs(cos(px * 3 * H)); a.setXYZ(i, px * 1.3, py * 0.3 * sw, pz * 0.4 * sw + 0.12 * px * px); } geo.computeVertexNormals(); return mesh(k, geo, mat); };
    if (open) { half(husk); [-0.7, 0, 0.7].forEach((a, i) => bean(k, a, -0.02, 0.12 * (a / 1.3) ** 2, 0.98, 0xe8cf7c, [0, 0.2 * i - 0.2, 0])); tube(k, N(30, i => { const t = T2 * i / 29, px = cos(t); return [px * 1.3, 0, sin(t) * 0.4 * (0.8 + 0.2 * abs(cos(px * 3 * H))) + 0.12 * px * px]; }), 0.035, matte(0x9a8238)); }
    else { half(husk); const u = half(husk); u.scale.y = -1; for (let i = 0; i < 90; i++) { const a = -1.1 + 2.2 * seed(i), b = -0.2 + 0.45 * seed(i + 4); quiet(ball(k, a, 0.24 - abs(b) * 0.25, b + 0.06, 0.006, 0.05, 0.006, matte(0x8a6a2c))); } }
    pipe(k, [[1.27, 0, 0.11], [1.45, 0.05, 0.16], [1.6, 0.03, 0.26]], () => 0.035, matte(0x8a7430), { n: 10, m: 8 }); };
  podShape(0, -0.45, 0.18, true); podShape(-0.5, 0.55, -0.35, false);
  [[1.3, 0.55, 0.3], [1.0, 1.0, 1.2], [1.75, 0.1, 2.0], [0.55, 1.15, 0.5], [1.6, 0.95, 1.0]].forEach(([a, b, r]) => bean(g, a, 0.2, b, 0.95, 0xe8cf7c, [0, r, 0]));
  return g;
}
export function peanut(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z);
  const shell = (ox, oz, rot, y = 0.34) => { const k = grp(g, ox, y, oz); k.rotation.y = rot; const geo = new THREE.SphereGeometry(1, 90, 60), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const px = a.getX(i), py = a.getY(i), pz = a.getZ(i), waist = 1 - 0.3 * Math.exp(-((px / 0.2) ** 2)), u = atan2(pz, py), net = 1 + 0.035 * sin(u * 14 + 0.6 * sin(px * 9)) + 0.028 * sin(px * 22 + sin(u * 5)); a.setXYZ(i, px * 0.95 * (1 + 0.02 * sin(u * 14)), py * 0.38 * waist * net + 0.07 * px * px, pz * 0.38 * waist * net); } geo.computeVertexNormals(); mesh(k, geo, matte(0xd8ae6a, { roughness: 0.85 })); for (let i = 0; i < 160; i++) { const px = -0.9 + 1.8 * seed(i + ox), u = seed(i * 3 + oz) * T2, waist = 1 - 0.3 * Math.exp(-((px / 0.2) ** 2)), r = 0.385 * waist * sqrt(max(0, 1 - px * px * 0.98)); ball(k, px * 0.95, r * cos(u) + 0.07 * px * px, r * sin(u), 0.028, 0.012, 0.018, matte(0xa87c3c)).rotation.x = u; } ball(k, 0.95, 0.08, 0, 0.06, 0.06, 0.05, matte(0xa87c3c)); };
  shell(-0.55, -0.35, 0.3); shell(0.55, 0.45, -0.5); shell(-0.7, 0.75, 1.1);
  [[0.75, -0.55, 0.4], [1.3, -0.1, 1.6], [0.25, 1.15, -0.2]].forEach(([a, b, r]) => { const n = grp(g, a, 0.19, b); n.rotation.y = r; ball(n, 0, 0, 0, 0.3, 0.19, 0.2, flesh(0xb4573c, { roughness: 0.55 })); tube(n, N(9, i => { const u = -1.2 + 2.4 * i / 8; return [0.303 * sin(u), 0.192 * cos(u), 0]; }), 0.008, matte(0xdca184)); });
  return g;
}
export function rice(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z);
  const ear = (o, sd) => { const main = [[o, 0, 0], [o + 0.05, 1.6, 0], [o + 0.35, 2.75, 0.05], [o + 0.95, 2.95, 0.05], [o + 1.45, 2.45, 0.1]]; pipe(g, main, t => 0.04 * (1 - 0.6 * t), matte(0xb9a042), { n: 60, m: 8 }); const c = new THREE.CatmullRomCurve3(main.map(V));
    for (let i = 0; i < 46; i++) { const t = 0.5 + 0.5 * i / 45, P = c.getPoint(t), k = i % 2 ? 1 : -1, dx = (0.1 + 0.12 * seed(i + sd)) * k, dz = 0.14 * (seed(i * 3 + sd) - 0.5) * 2, end = [P.x + dx, P.y - 0.2 - 0.16 * seed(i + 2), P.z + dz]; line(g, [P.x, P.y, P.z], end, matte(0xb9a042), 0.01); const b = ball(g, end[0], end[1] - 0.07, end[2], 0.055, 0.125, 0.045, flesh(i % 3 ? 0xe0b83e : 0xcfa433, { roughness: 0.55 })); b.rotation.z = -dx * 1.4; line(g, [end[0], end[1] - 0.18, end[2]], [end[0] + dx * 0.4, end[1] - 0.34, end[2]], matte(0xcfae58), 0.004); } };
  ear(-0.55, 1); ear(-0.75, 7);
  leafBlade(g, [-0.6, 0.6, 0], [0.9, 1.5, 0.3], 0.085, '#a3b044'); leafBlade(g, [-0.7, 0.4, 0], [-2.0, 1.8, -0.2], 0.085, '#8fa43c'); leafBlade(g, [-0.65, 0.2, 0], [0.5, 0.7, 0.6], 0.07, '#b5a84a');
  torus(g, 0.13, 0.04, matte(0x9a7a34), -0.62, 0.35, 0).rotation.x = H;
  return g;
}
export function sugarbeet(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), skin = matte(0xe2d2a4, { roughness: 0.85 });
  lathe(g, [[0, 0], [0.04, 0.05], [0.12, 0.4], [0.3, 0.75], [0.62, 1.2], [0.82, 1.65], [0.78, 2.05], [0.55, 2.32], [0.3, 2.4], [0, 2.42]], skin, 0, 0.0, 0, 48);
  const R = y => y < 0.75 ? 0.3 * (y / 0.75) + 0.02 : y < 1.65 ? 0.3 + 0.52 * ((y - 0.75) / 0.9) : y < 2.05 ? 0.8 : 0.8 - (y - 2.05) * 1.3;
  for (let i = 0; i < 26; i++) { const y = 0.3 + 1.9 * seed(i + 1), a = seed(i * 3) * T2; tube(g, N(8, j => { const u = a + (j / 7 - 0.5) * 0.7; return [(R(y) + 0.004) * cos(u), y + 0.012 * sin(j), (R(y) + 0.004) * sin(u)]; }), 0.009, matte(0xae9a68)); }
  for (const k of [-1, 1]) for (let i = 0; i < 6; i++) { const y = 0.6 + i * 0.22, r = R(y); const s = [k * r * 0.98, y, 0.1]; pipe(g, [s, [k * (r + 0.14), y - 0.12, 0.14], [k * (r + 0.22), y - 0.32, 0.16]], t => 0.015 * (1 - t), matte(0xbca878), { n: 10, m: 5 }); }
  for (let i = 0; i < 7; i++) { const a = i * 2.4, e = [cos(a) * 0.75, 3.25 + 0.35 * seed(i), sin(a) * 0.55]; pipe(g, [[cos(a) * 0.15, 2.3, sin(a) * 0.15], [e[0] * 0.55, 2.9, e[2] * 0.55], e], t => 0.075 - 0.035 * t, flesh(0xd3e0a0), { n: 16, m: 8 }); expLeaf(g, e[0], e[1], e[2], 0.75, { stalk: false, rot: [sin(a) * 0.5 - 0.15, 0, -cos(a) * 0.7], color: i % 2 ? '#3f8a2e' : '#4f9a36', cup: 0.2 }); }
  return g;
}
// 양파를 세로로 자른 반쪽: 겹겹의 비늘
export function onionHalf(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = -0.25;
  const prof = [[0, -0.55], [0.28, -0.55], [0.62, -0.38], [0.8, 0], [0.7, 0.42], [0.36, 0.7], [0.12, 0.92], [0.09, 1.05], [0, 1.05]];
  mesh(g, new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(...q)), 48, H, PI), paint(0xc98a3e, { roughness: 0.5, side: THREE.DoubleSide }));
  const R = [...prof, ...prof.slice().reverse().map(([a, b]) => [-a, b])];
  const face = (k, dy, c, z) => { const m = mesh(g, new THREE.ShapeGeometry(shapeOf(R.map(([a, b]) => [a * k, b * k + dy]))), matte(c, { side: THREE.DoubleSide }), 0, 0, z); return m; };
  face(1, 0, 0xc98a3e, 0.002);
  [[0.95, -0.01], [0.82, -0.05], [0.68, -0.09], [0.54, -0.13], [0.4, -0.17], [0.26, -0.21]].forEach(([k, dy], i) => { face(k, dy, 0xd9d3a0, 0.004 + i * 0.004); face(k * 0.955, dy, i % 2 ? 0xf6f2da : 0xfbf8e6, 0.006 + i * 0.004); });
  lathe(g, [[0, -0.6], [0.22, -0.58], [0.26, -0.5], [0, -0.48]], matte(0xbda872), 0, 0, 0);
  pipe(g, [[0, -0.45, 0.04], [0, -0.22, 0.045], [0.0, 0.05, 0.04]], t => 0.06 * (1 - t), matte(0xd2d48a), { n: 10, m: 6 });
  for (let i = 0; i < 10; i++) line(g, [cos(i) * 0.14, -0.6, sin(i) * 0.1], [cos(i) * 0.19, -0.72, sin(i) * 0.14], matte(0xb09a6a), 0.018);
  return g;
}

// ───────────── 콩, 병, 온도계
export function sprout(p, x, y, z, s = 1, { rot = [0, 0, 0], root = true, c = 0xead58a } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot); g.scale.setScalar(s);
  ball(g, 0, 0, 0, 0.27, 0.2, 0.2, flesh(c, { roughness: 0.45 }));
  tube(g, N(9, i => { const a = -0.55 + 1.1 * i / 8; return [0.275 * sin(a), 0.202 * cos(a), 0]; }), 0.016, matte(0x8a6a44));
  if (root) { pipe(g, [[0.23, -0.02, 0.05], [0.42, -0.08, 0.1], [0.5, -0.24, 0.1], [0.45, -0.4, 0.12]], t => 0.062 * (1 - 0.65 * t), flesh(0xfbf7e4), { n: 22, m: 10 }); }
  return g;
}
export function beanPile(p, x, y, z, r, n, { root = true, sd = 1, s = 0.62, layer = 0.19 } = {}) {
  let k = 0;
  for (let l = 0; k < n; l++) { const m = Math.min(n - k, Math.max(3, Math.round((r / (0.3 * s)) ** 2 * 0.75))); for (let i = 0; i < m; i++, k++) { const a = i * 2.39996 + l * 1.3, q = (r - 0.2 * s) * sqrt((i + 0.5) / m); sprout(p, x + q * cos(a), y + l * layer * s * 1.6 + 0.04 * seed(k + sd), z + q * sin(a), s, { root: root && seed(k * 3 + sd) < 0.85, c: root ? 0xe8d27e : 0xc9a864, rot: [0.5 * (seed(k) - 0.5), seed(k + sd) * T2, (seed(k + 7) - 0.5) * (root ? 1.4 : 0.6)] }); } }
}
export function thermometer(p, x, y0, z, { len = 3.4, frac = 0.5, r = 0.13 } = {}) {
  const g = grp(p, x, y0, z);
  order(lathe(g, [[0, -0.22], [r * 1.1, -0.17], [r * 1.2, 0], [r, 0.14], [r, len], [r * 0.7, len + 0.1], [0, len + 0.12]], clear(0xf4f9fb, 0.2, { side: THREE.FrontSide })), 8);
  const red = new THREE.MeshBasicMaterial({ color: 0xd8231a, toneMapped: false });
  ball(g, 0, -0.02, 0, r * 0.9, r * 1.2, r * 0.9, paint(0xd8271c, { roughness: 0.25 }));
  const h = 0.3 + (len - 0.5) * frac;
  cyl(g, r * 0.5, r * 0.5, h, red, 0, h / 2, r * 0.45);
  box(g, r * 1.7, len - 0.3, 0.01, matte(0xffffff), 0, len / 2 + 0.05, 0);
  for (let i = 0; i <= 25; i++) { const y = 0.35 + i * (len - 0.6) / 25, big = i % 5 === 0; line(g, [big ? -r : -r * 0.8, y, r * 0.98], [big ? 0 : -r * 0.35, y, r * 1.02], matte(0x27323c), big ? 0.012 : 0.008); }
  return { top: [x, y0 + h, z + r] };
}
// 앞을 잘라 속이 보이는 보온병. (x, z)에 놓는다
export function thermos(p, x, z, { boiled = false, temp = 0.6 } = {}) {
  const g = grp(p, x, 0, z), R = 1.15, H0 = 3.3, a0 = 0.95, len = T2 - 1.9;
  const part = (prof, mat) => mesh(g, new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(...q)), 64, a0, len), mat);
  const body = [[0.7, 0], [R, 0.08], [R + 0.05, 0.3], [R, 0.5], [R, H0 - 0.5], [R - 0.2, H0 - 0.05], [0.78, H0 + 0.25], [0.78, H0 + 0.42]];
  part(body, paint(boiled ? 0x7a8a99 : 0x2f6b8a, { side: THREE.DoubleSide, roughness: 0.3 }));
  const liner = [[0, 0.35], [0.7, 0.4], [0.93, 0.62], [0.93, H0 - 0.55], [0.76, H0 - 0.05], [0.65, H0 + 0.25], [0.65, H0 + 0.42], [0.78, H0 + 0.42]];
  part(liner, metal(0xdfe5ea, { side: THREE.DoubleSide, roughness: 0.22 }));
  for (const a of [a0, a0 + len]) { const s = new THREE.Shape(); const pts = [...body, ...liner.slice(0, -1).reverse()]; pts.forEach(([r, y], i) => i ? s.lineTo(r, y) : s.moveTo(r, y)); const m = mesh(g, new THREE.ShapeGeometry(s), matte(0xc9d2da, { side: THREE.DoubleSide })); m.rotation.y = a - H; line(g, [sin(a) * 0.93, 0.65, cos(a) * 0.93], [sin(a) * 0.93, H0 - 0.55, cos(a) * 0.93], metal(0xf4f8fa), 0.02); }
  cyl(g, 0.7, 0.72, 0.1, matte(0x2b333b), 0, 0.05, 0);
  beanPile(g, 0, 0.6, 0, 0.82, 62, { root: !boiled, sd: boiled ? 9 : 2, s: 0.66 });
  const th = thermometer(g, 0.05, 1.3, 0.05, { len: 4.1, frac: temp });
  for (let i = 0; i < 70; i++) { const a = i * 2.4, q = 0.62 * sqrt((i + 0.5) / 70); if (q < 0.14) continue; lump(g, q * cos(a), H0 + 0.36 + 0.12 * seed(i), q * sin(a), [0.2, 0.17, 0.2], matte(0xfbfaf4, { roughness: 1 }), { amp: 0.3, f: 2.4, sd: i, q: 14 }); }
  return { beans: [x + 0.3, 1.2, z + 0.7], cotton: [x + 0.55, H0 + 0.5, z + 0.3], thermo: [x + 0.05, th.top[1], z + 0.2], flask: [x - R, 1.8, z] };
}
export function bellJar(p, x, z, { r = 1.6, h = 3.6 } = {}) {
  const g = grp(p, x, 0, z);
  lathe(g, [[0, 0], [r + 0.3, 0], [r + 0.34, 0.07], [r + 0.28, 0.2], [0, 0.2]], matte(0xa8723f), 0, 0, 0, 64);
  torus(g, r, 0.055, matte(0xe8e2c8, { roughness: 0.3 }), 0, 0.22, 0).rotation.x = H;
  const prof = [[r, 0.22], [r, h * 0.62], [r * 0.95, h * 0.78], [r * 0.78, h * 0.91], [r * 0.48, h * 0.99], [r * 0.14, h * 1.02], [r * 0.1, h * 1.07], [r * 0.2, h * 1.11], [r * 0.19, h * 1.16], [0, h * 1.18]];
  order(quiet(lathe(g, prof, clear(0xd6ecf4, 0.11), 0, 0, 0, 72)), 20);
  for (const k of [-1, 1]) order(quiet(tube(g, prof.map(([a, b]) => [k * a, b, 0]), 0.022, clear(0x86b4c8, 0.85), { curve: 'catmullrom', n: 90 })), 21);
  order(torus(g, r + 0.01, 0.045, clear(0x86b4c8, 0.9), 0, 0.27, 0), 22).rotation.x = H;
  order(quiet(tube(g, [[-r * 0.72, 0.6, r * 0.7], [-r * 0.73, h * 0.6, r * 0.69], [-r * 0.6, h * 0.82, r * 0.58]], 0.045, clear(0xffffff, 0.55))), 23);
  return { top: [x, h * 1.18, z], side: [x + r, h * 0.45, z], base: 0.2 };
}
export function mouse(p, x, y, z, s = 1, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const f = join(0.2, ell([-0.18, 0.46, 0], [0.62, 0.43, 0.42]), ell([-0.42, 0.42, 0], [0.45, 0.42, 0.45]), cap([0.25, 0.54, 0], [0.58, 0.54, 0], 0.3, 0.26), cap([0.58, 0.53, 0], [0.98, 0.43, 0], 0.23, 0.065));
  blob(g, f, [-1.0, 0, -0.55], [1.15, 1.0, 0.55], 0.035, matte(0xcfc6bb, { roughness: 0.95 }));
  for (const k of [-1, 1]) {
    const e = grp(g, 0.4, 0.84, k * 0.24); e.rotation.set(k * 0.38, -k * 0.55, -0.12);
    ball(e, 0, 0.08, 0, 0.07, 0.22, 0.2, matte(0xc2b7ac)); ball(e, 0.052, 0.08, 0, 0.035, 0.16, 0.145, matte(0xf0a9a4));
    ball(g, 0.75, 0.6, k * 0.17, 0.055, 0.055, 0.045, paint(0x1c1416, { roughness: 0.1 })); quiet(ball(g, 0.778, 0.625, k * 0.205, 0.015, 0.015, 0.01, new THREE.MeshBasicMaterial({ color: 0xffffff })));
    for (const j of [-1, 0, 1]) line(g, [0.93, 0.44, k * 0.07], [1.12 + 0.04 * j, 0.45 + j * 0.1, k * 0.42], matte(0x8a817a), 0.005);
    for (const [fx, fz] of [[0.42, 0.24], [-0.38, 0.36]]) { ball(g, fx + 0.08, 0.06, k * fz, 0.16, 0.055, 0.08, matte(0xf0b6ac)); for (const t of [-1, 0, 1]) ball(g, fx + 0.23, 0.04, k * fz + t * 0.045, 0.045, 0.028, 0.024, matte(0xf0b6ac)); }
  }
  ball(g, 1.04, 0.43, 0, 0.055, 0.05, 0.06, matte(0xe58a8a));
  pipe(g, [[-0.82, 0.3, 0], [-1.15, 0.1, 0.12], [-1.2, 0.06, 0.5], [-0.75, 0.06, 0.66], [-0.3, 0.05, 0.68]], t => 0.06 * (1 - 0.75 * t), matte(0xe8aaa0), { n: 60, m: 10 });
  return g;
}
export function mint(p, x, z, { y = 0, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const top = potC(g, 0, 0, { r: 0.55, h: 0.7 }).top;
  [[0, 0, 1.45], [0.22, 0.15, 1.1], [-0.24, 0.05, 1.2], [0.05, -0.22, 1.0], [-0.05, 0.25, 0.8]].forEach(([a, b, h], k) => {
    pipe(g, [[a * 0.4, top, b * 0.4], [a, top + h * 0.55, b], [a * 1.5, top + h, b * 1.5]], t => 0.03 * (1 - 0.5 * t), stemM(0x6a9440), { n: 14, m: 8 });
    for (let j = 0; j < 4; j++) for (const d of [0, PI]) { const t = 0.3 + j * 0.22, at = [a * (0.4 + 1.1 * t), top + h * t * 1.05, b * (0.4 + 1.1 * t)], ang = d + j * H + k; const l = grp(g, ...at); l.rotation.y = ang; const q = grp(l); q.rotation.x = 1.15; leaf3(q, [0, 0, 0], [0, 0, 0], { L: 0.4 - j * 0.04, W: 0.15, serr: 0.16, cup: 0.25, droop: 0.12, n: 5, sd: 2 + j, base: j > 2 ? '#64b044' : '#3f8c34' }); }
  });
  return g;
}

// ───────────── 석회수, 빛을 가린 봉지
export function limeTube(p, x, y, z, { milky = false, r = 0.4, h = 2.3 } = {}) {
  const g = grp(p, x, y, z);
  if (milky) {
    lathe(g, [[0, 0.06], [r * 0.5, 0.09], [r * 0.82, 0.2], [r * 0.9, 0.42], [r * 0.9, h * 0.66], [0, h * 0.66]], paint(0xe9e7de, { roughness: 0.3 }));
    glassTube(g, 0, 0, 0, { r, h, empty: true, stopper: false });
  } else glassTube(g, 0, 0, 0, { r, h, color: 0xd4ecf4, level: h * 0.66, opacity: 0.34, stopper: false });
  return g;
}
export function hose(p, pts, r = 0.085) { order(pipe(p, pts, () => r, clear(0xd99a52, 0.92, { roughness: 0.35 }), { n: 90, m: 12, ends: false }), 2); }
export function glassPipe(p, pts, r = 0.065) { order(pipe(p, pts, () => r, clear(0xbfe0ee, 0.55), { n: 90, m: 12, ends: false }), 14); }
export function limeOne(p, x, z, { milky = false, stopperY = 2.3 } = {}) {
  const g = grp(p, x, 0, z);
  const xs = rack(g, 1, { gap: 1.0 });
  limeTube(g, 0, 0.22, 0, { milky });
  lathe(g, [[0, stopperY], [0.34, stopperY], [0.38, stopperY + 0.3], [0.48, stopperY + 0.32], [0.48, stopperY + 0.48], [0, stopperY + 0.48]], matte(0x8a4b3a), 0, 0.22, 0);
  glassPipe(g, [[-0.14, 0.6, 0], [-0.14, 3.0, 0], [-0.18, 3.35, 0], [-0.45, 3.5, 0], [-0.8, 3.5, 0]]);
  glassPipe(g, [[0.16, 2.2, 0], [0.16, 3.05, 0], [0.3, 3.25, 0], [0.6, 3.3, 0]]);
  if (!milky) [[-0.14, 0.62, 0.08], [-0.02, 0.85, 0.09], [-0.2, 1.12, 0.1], [-0.08, 1.45, 0.075]].forEach(([a, b, r]) => bubble(g, a, b, 0.12, r));
  return { lime: [x + 0.4, 1.0, z], inlet: [x - 0.8, 3.72, z], tube: [x - 0.4, 1.8, z] };
}
function spinachBunch(p, x, y, z) {
  const g = grp(p, x, y, z);
  [[0, 0.85, 0.15, 0], [-0.55, 0.78, 0.75, 0.1], [0.55, 0.8, -0.7, -0.1], [-0.3, 0.7, 0.35, 0.35], [0.33, 0.68, -0.3, 0.4], [0.02, 0.55, -0.1, 0.55], [-0.62, 0.6, 1.15, 0.3], [0.6, 0.55, -1.1, 0.3]].forEach(([dx, L, rz, dz], i) => { const k = grp(g, dx * 0.18, 0.05, dz); k.rotation.set(-0.1 - dz * 0.25, 0, rz); leaf3(k, [0, 0.22, 0], [0, 0, 0], { L: L * 1.25, W: 0.36 * L, serr: 0.02, cup: 0.3, droop: 0.12, wave: 0.07, n: 6, sd: i + 2, base: i % 2 ? '#2f7a2a' : '#3f8e33' }); pipe(g, [[0, -0.12, 0], [dx * 0.12, 0.1, dz * 0.6], [dx * 0.18 - 0.22 * sin(rz), 0.05 + 0.24 * cos(rz), dz]], () => 0.035, stemM(0x88b050), { n: 10, m: 6 }); });
}
export function bag(p, x, y, z, { leaves = true } = {}) {
  const g = grp(p, x, y, z);
  if (leaves) spinachBunch(g, 0, 0.45, 0);
  const geo = new THREE.LatheGeometry([[0, 0], [0.55, 0.03], [0.95, 0.3], [1.06, 0.85], [0.98, 1.45], [0.66, 1.95], [0.25, 2.2], [0.13, 2.32], [0.2, 2.56]].map(q => new THREE.Vector2(...q)), 72);
  const a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const px = a.getX(i), py = a.getY(i), pz = a.getZ(i), u = atan2(pz, px), k = 1 + 0.07 * fbm(px * 3 + py * 2, pz * 3 - py) + 0.05 * sin(u * 11 + py) * Math.max(0, py - 1.4); a.setXYZ(i, px * k, py, pz * k * 0.72); }
  geo.computeVertexNormals(); order(quiet(mesh(g, geo, clear(0xdcebf4, 0.15))), 15);
  for (const u of [-1.45, -0.9, 0.95, 1.5]) order(quiet(tube(g, [[0.6 * sin(u), 0.1, 0.43 * cos(u)], [1.07 * sin(u), 0.9, 0.77 * cos(u)], [0.7 * sin(u), 1.9, 0.5 * cos(u)], [0.15 * sin(u), 2.3, 0.11 * cos(u)]], 0.012, clear(0x9cc0d4, 0.7))), 16);
  for (let k = 0; k < 3; k++) torus(g, 0.15, 0.028, matte(0xd9a02f), 0, 2.27 + k * 0.05, 0).rotation.x = H + 0.07 * (k - 1);
  return g;
}
// 빛을 가린 상자 속 봉지 → 집게 달린 고무관 → 석회수
export function limeRig(p, x, z, { leaves = true, milky = false } = {}) {
  const g = grp(p, x, 0, z), dk = matte(0x33363f, { roughness: 0.95 });
  box(g, 2.9, 0.16, 2.0, dk, 0, 0.08, -0.2, 0.03);
  box(g, 2.9, 3.0, 0.14, dk, 0, 1.6, -1.2, 0.03);
  for (const k of [-1, 1]) box(g, 0.14, 3.0, 2.0, dk, k * 1.45, 1.6, -0.2, 0.03);
  box(g, 3.04, 0.16, 2.1, dk, 0, 3.14, -0.2, 0.03);
  const cl = cloth(g, 3.1, 0.62, 0, 2.86, 0.86, { c: 0x23262d, amp: 0.07 });
  bag(g, -0.05, 0.16, -0.2, { leaves });
  glassPipe(g, [[-0.05, 2.45, -0.2], [-0.05, 2.75, -0.2]], 0.09);
  hose(g, [[-0.05, 2.7, -0.2], [0.1, 2.95, 0.3], [0.7, 2.75, 1.1], [1.55, 2.95, 1.55], [2.05, 3.05, 1.2], [2.2, 2.75, 1.0]]);
  const c = grp(g, 0.95, 2.77, 1.24); c.rotation.set(0, 0.55, 0.12);
  for (const k of [-1, 1]) { box(c, 0.13, 0.085, 0.55, metal(0x8b97a6), 0, k * 0.14, 0, 0.03); line(c, [0, k * 0.15, 0.24], [0, k * 0.34, 0.5], metal(0x8b97a6), 0.03); }
  torus(c, 0.17, 0.028, metal(), 0, 0, -0.27).rotation.y = H;
  const r = grp(g, 2.2, 0, 1.0); rack(r, 1, { gap: 0.9 }); limeTube(r, 0, 0.22, 0, { milky });
  glassPipe(r, [[0, 2.8, 0], [0, 0.65, 0]]);
  return { bag: [x - 0.95, 1.2, z + 0.3], leaves: [x, 1.3, z + 0.3], box: [x - 1.45, 3.0, z + 0.8], clamp: [x + 0.95, 3.0, z + 1.35], hose: [x + 1.55, 3.0, z + 1.55], lime: [x + 2.6, 0.9, z + 1.0] };
}

// ───────────── 마개 병
export function jarBottle(p, x, z, { r = 1.25, h = 2.8, y = 0 } = {}) {
  const g = grp(p, x, y, z), nr = r * 0.62;
  const prof = [[0, 0.02], [r - 0.12, 0.02], [r, 0.18], [r, h * 0.72], [r * 0.9, h * 0.83], [nr, h * 0.92], [nr, h * 1.08], [nr + 0.07, h * 1.11]];
  order(quiet(lathe(g, prof, clear(0xd3ebf4, 0.14))), 18);
  for (const k of [-1, 1]) order(quiet(tube(g, prof.map(([a, b]) => [k * a * 0.99, b, 0]), 0.024, clear(0x86b4c8, 0.9), { curve: 'catmullrom', n: 90 })), 19);
  order(torus(g, nr + 0.07, 0.035, clear(0x86b4c8, 0.95), 0, h * 1.11, 0), 20).rotation.x = H;
  order(torus(g, r - 0.03, 0.03, clear(0x86b4c8, 0.9), 0, 0.1, 0), 17).rotation.x = H;
  order(quiet(tube(g, [[-r * 0.66, 0.4, r * 0.75], [-r * 0.66, h * 0.66, r * 0.75]], 0.035, clear(0xffffff, 0.7))), 21);
  lathe(g, [[0, h * 0.99], [nr * 0.86, h * 0.99], [nr * 0.97, h * 1.11], [nr + 0.14, h * 1.12], [nr + 0.16, h * 1.21], [nr, h * 1.23], [0, h * 1.23]], matte(0x8a4b3a, { roughness: 0.6 }));
  return { top: [x, y + h * 1.23, z], side: [x + r, y + h * 0.4, z] };
}
export function greenLeaves(p, x, y, z) {
  const g = grp(p, x, y, z);
  [[0, 0, 0.2, 1], [-0.45, 0.05, 0.9, 0.9], [0.45, 0.1, -0.85, 0.92], [-0.2, -0.25, 0.45, 0.8], [0.22, 0.3, -0.35, 0.85], [0, 0.4, 0.05, 0.7]].forEach(([dx, dz, rz, L], i) => { const k = grp(g, dx * 0.6, 0.08, dz * 0.6); k.rotation.set(dz * 0.5 - 0.15, i * 0.4 - 1, rz); leaf3(k, [0, 0.2, 0], [0, 0, 0], { L: 1.15 * L, W: 0.4 * L, serr: 0.06, cup: 0.22, droop: 0.15, n: 6, sd: i + 1, base: i % 2 ? '#3f8e33' : '#51a23c' }); pipe(k, [[0, -0.05, 0], [0, 0.25, 0]], () => 0.03, stemM(), { n: 6, m: 6 }); });
}
export function washedRoots(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = flesh(0xf4ead0, { roughness: 0.6, clearcoat: 0.15 });
  const rec = (a, dir, len, rad, d, sd) => { const b = a.map((v, i) => v + dir[i] * len); b[1] = max(b[1], 0.1); const mid = a.map((v, i) => (v + b[i]) / 2 + 0.16 * (seed(sd + i) - 0.5)); pipe(g, [a, mid, b], t => rad * (1 - 0.6 * t), m, { n: 14, m: 6 }); if (d) for (let i = 0; i < 4; i++) { const t = 0.2 + 0.2 * i, c = a.map((v, j) => v + (b[j] - v) * t), u = seed(sd * 3 + i) * T2; rec(c, [cos(u) * 0.75, -0.65, sin(u) * 0.75], len * 0.42, rad * 0.45, d - 1, sd * 5 + i + 1); } };
  [[0, -1, 0], [-0.55, -0.83, 0.1], [0.5, -0.86, -0.15], [0.2, -0.93, 0.4], [-0.25, -0.92, -0.4]].forEach((d, i) => rec([0.05 * (i - 2), 1.75, 0], d, i ? 1.2 : 1.55, 0.075, 2, i + 2));
  pipe(g, [[0, 1.65, 0], [0.02, 2.05, 0], [0, 2.3, 0]], t => 0.13 - 0.04 * t, stemM(0xa9b86a), { n: 8, m: 10 });
}
export function sun(p, x, y, z, r = 0.6) {
  const g = grp(p, x, y, z), b = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: false, toneMapped: false });
  quiet(ball(g, 0, 0, 0, r, r, r * 0.6, b(0xffc928, 1)));
  quiet(ball(g, -r * 0.12, r * 0.12, r * 0.4, r * 0.66, r * 0.66, r * 0.25, b(0xffdf5e, 1)));
  for (let i = 0; i < 12; i++) { const a = i * PI / 6; quiet(tube(g, [[cos(a) * r * 1.25, sin(a) * r * 1.25, 0], [cos(a) * r * (i % 2 ? 1.6 : 1.85), sin(a) * r * (i % 2 ? 1.6 : 1.85), 0]], r * 0.075, b(0xffb414, 1))); }
}

// ───────────── 흙 단면과 식물
export function soilCut(p, w, h, d, { sd = 3, x = 0, z = 0 } = {}) {
  const g = grp(p, x, 0, z);
  box(g, w, h, d, matte(0x7a5231), 0, -h / 2, -d / 2, 0.06);
  many(g, new THREE.DodecahedronGeometry(1), matte(0xffffff), N(520, i => ({ p: [-w / 2 + 0.06 + (w - 0.12) * seed(i + sd), -h + 0.06 + (h - 0.14) * seed(i * 3 + sd), 0.005], r: [i, i * 2, 0], s: [0.025 + 0.05 * seed(i * 7), 0.02 + 0.035 * seed(i * 5), 0.03], c: [0x8a6038, 0x5f3d22, 0x9a7048, 0x4e3220, 0xb08a60][i % 5] })));
  box(g, w + 0.04, 0.14, d + 0.04, matte(0x5f3d22), 0, -0.03, -d / 2, 0.05);
  many(g, new THREE.DodecahedronGeometry(1), matte(0xffffff), N(200, i => ({ p: [-w / 2 + w * seed(i * 9 + sd), 0.05, -d * seed(i * 11 + sd)], r: [i, i, i], s: [0.04 + 0.04 * seed(i), 0.035, 0.05], c: [0x6b4526, 0x4e3220, 0x83603c][i % 3] })));
}
function compound(p, at, dir, s, sd, { serr = 0.08, drops = 0, tilt = 1.2, wide = 0.21 } = {}) {
  const end = [at[0] + dir[0] * s, at[1] + dir[1] * s, at[2] + dir[2] * s], mid = [(at[0] + end[0]) / 2, (at[1] + end[1]) / 2 + 0.14 * s, (at[2] + end[2]) / 2];
  pipe(p, [at, mid, end], t => 0.035 * (1 - 0.5 * t), stemM(), { n: 16, m: 8 });
  const c = new THREE.CatmullRomCurve3([at, mid, end].map(V)), ry = atan2(dir[0], dir[2]);
  for (const [t, side, L] of [[0.45, 1, 0.62], [0.45, -1, 0.62], [0.74, 1, 0.56], [0.74, -1, 0.56], [0.98, 0, 0.72]]) { const P = c.getPoint(t), k = grp(p, P.x, P.y, P.z); k.rotation.y = ry + side * 1.25; const q = grp(k); q.rotation.x = tilt + 0.25 * (seed(sd + t * 9 + side) - 0.5); const at3 = leaf3(q, [0, 0.03, 0], [0, 0, 0], { L: L * s * 0.62, W: wide * s * L, serr, cup: 0.2, droop: 0.15, wave: 0.04, n: 5, sd: (sd + side + 2) % 4, base: t > 0.9 ? '#4f9a34' : '#3d8230' });
    if (drops && seed(sd * 13 + t * 7 + side * 3) < drops) { p.updateMatrixWorld(true); const w = at3(0.45 + 0.2 * seed(sd + side), 0.4 * (seed(sd + t) - 0.5)); bubble(p, w[0], w[1] + 0.03, w[2] + 0.04, 0.055 + 0.03 * seed(sd * 2 + side)); } }
}
export function potatoPlant(p) {
  soilCut(p, 6.4, 2.9, 1.3);
  const st = stemM(0x6c9440);
  [[0, 0, 0, 2.7], [-0.25, -0.5, -0.3, 2.2], [0.3, 0.55, -0.45, 2.35]].forEach(([x, tx, z, h], i) => {
    pipe(p, [[x * 0.4, -0.75, z * 0.5 + 0.03], [x, 0.3, z], [x + tx * 0.6, h * 0.62, z], [x + tx, h, z]], t => 0.085 * (1 - 0.55 * t), st, { n: 50, m: 10 });
    for (let k = 0; k < 4; k++) { const y = 0.5 + k * (h - 0.7) / 3.4, u = k * 2.3 + i * 1.9; compound(p, [x + tx * Math.min(1, y / h) * 0.8, y, z], [cos(u) * 0.95, 0.42, sin(u) * 0.6 + 0.15], 1.15 - k * 0.1, k * 4 + i); }
    compound(p, [x + tx, h - 0.04, z], [0.1 * (i - 1), 0.75, 0.3], 0.75, i + 30);
  });
  flower(p, -0.1, 3.15, 0.2); flower(p, 0.2, 2.95, 0.35);
  const stolon = (a, m, b) => pipe(p, [a, m, b], () => 0.032, flesh(0xe6d8ae), { n: 24, m: 6 });
  const tuber = (x, y, s, rz) => { const k = grp(p, x, y, 0.06); k.rotation.z = rz; k.scale.set(1, 1, 0.55); potato(k, 0, 0, 0, s, false); };
  stolon([0, -0.7, 0.05], [-0.7, -0.6, 0.05], [-1.25, -1.1, 0.05]); tuber(-1.6, -1.35, 0.55, 0.35);
  stolon([0, -0.72, 0.05], [0.7, -0.7, 0.05], [1.2, -1.2, 0.05]); tuber(1.6, -1.45, 0.6, -0.4);
  stolon([-0.02, -0.75, 0.05], [-0.35, -1.4, 0.05], [-0.2, -1.75, 0.05]); tuber(-0.15, -2.1, 0.5, 0.15);
  stolon([0, -0.68, 0.05], [1.2, -0.4, 0.05], [2.15, -0.62, 0.05]); tuber(2.4, -0.7, 0.34, 0.1);
  stolon([0, -0.68, 0.05], [-1.3, -0.3, 0.05], [-2.1, -0.55, 0.05]); tuber(-2.35, -0.66, 0.3, -0.2);
  const rm = flesh(0xf1e6c8, { roughness: 0.6 });
  for (let i = 0; i < 11; i++) { const u = -1.3 + 2.6 * i / 10; pipe(p, [[0, -0.75, 0.04], [sin(u) * 0.6 + 0.1 * sin(i * 3), -0.75 - cos(u) * 0.7, 0.05], [sin(u) * 1.25, -0.8 - cos(u) * 1.6, 0.05]], t => 0.025 * (1 - 0.7 * t), rm, { n: 20, m: 5 }); }
  return { leaf: [-1.3, 1.8, 0.3], stem: [0.05, 0.6, 0.08], tuber: [1.6, -1.45, 0.45], root: [0.5, -2.2, 0.1], stolon: [0.75, -0.72, 0.1], flower: [-0.1, 3.15, 0.3] };
}
export function flower(p, x, y, z, c = 0xf3ecff) { const g = grp(p, x, y, z); g.rotation.x = -0.25; for (let i = 0; i < 5; i++) { const a = i * T2 / 5; const m = ball(g, cos(a) * 0.12, sin(a) * 0.12, 0, 0.12, 0.07, 0.025, flesh(c)); m.rotation.z = a; } ball(g, 0, 0, 0.03, 0.06, 0.06, 0.06, flesh(0xf2c022)); }
// 뿌리가 보이게 앞을 자른 화분과 줄기 속 관
export function cutPot(p) {
  const prof = [[0, 0], [1.05, 0], [1.1, 0.06], [1.45, 1.75], [1.62, 1.78], [1.65, 2.1], [1.45, 2.1], [1.4, 1.8], [1.02, 0.12], [0, 0.12]];
  mesh(p, new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(...q)), 64, H, PI), matte(0xc06f45, { roughness: 0.75, side: THREE.DoubleSide }));
  const s = new THREE.Shape(); [[-1.03, 0.12], [1.03, 0.12], [1.39, 1.82], [-1.39, 1.82]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
  mesh(p, new THREE.ShapeGeometry(s), matte(0x70492b), 0, 0, -0.03);
  for (const k of [-1, 1]) { const w = new THREE.Shape(); [[k * 1.03, 0.12], [k * 1.08, 0.02], [k * 1.45, 1.75], [k * 1.62, 1.79], [k * 1.65, 2.1], [k * 1.45, 2.1], [k * 1.39, 1.8]].forEach(([x, y], i) => i ? w.lineTo(x, y) : w.moveTo(x, y)); mesh(p, new THREE.ShapeGeometry(w), matte(0xd98a5e, { side: THREE.DoubleSide }), 0, 0, 0.005); }
  box(p, 2.1, 0.12, 0.02, matte(0xd98a5e), 0, 0.06, 0, 0.004);
  many(p, new THREE.DodecahedronGeometry(1), matte(0xffffff), N(260, i => { const y = 0.17 + 1.6 * seed(i + 4), w = 1.0 + 0.34 * (y - 0.12) / 1.7; return { p: [w * (2 * seed(i * 3 + 1) - 1), y, -0.02], r: [i, i, 0], s: [0.02 + 0.045 * seed(i), 0.02 + 0.03 * seed(i + 2), 0.025], c: [0x8a6038, 0x4e3220, 0x9a7048, 0x5f3d22][i % 4] }; }));
  many(p, new THREE.DodecahedronGeometry(1), matte(0xffffff), N(120, i => { const a = PI + PI * seed(i), q = 1.35 * sqrt(seed(i + 9)); return { p: [q * cos(a), 1.83, q * sin(a)], r: [i, i, 0], s: [0.06, 0.04, 0.06], c: [0x6b4526, 0x4e3220, 0x83603c][i % 3] }; }));
  const rm = flesh(0xf4e9c8, { roughness: 0.6 });
  const rec = (a, ang, len, rad, d) => { const b = [a[0] + len * sin(ang), max(0.2, a[1] - len * cos(ang)), 0.03]; b[0] = max(-1.0, min(1.0, b[0])); const m = [(a[0] + b[0]) / 2 + 0.08 * sin(ang * 7), (a[1] + b[1]) / 2, 0.035]; pipe(p, [a, m, b], t => rad * (1 - 0.65 * t), rm, { n: 16, m: 7 }); if (d) for (let i = 0; i < 4; i++) { const t = 0.2 + 0.2 * i; rec([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.03], ang + (i % 2 ? 1 : -1) * 0.85, len * 0.4, rad * 0.45, d - 1); } };
  rec([0, 1.8, 0.03], 0.03, 1.55, 0.085, 2); rec([0, 1.75, 0.03], -0.75, 1.3, 0.055, 2); rec([0, 1.75, 0.03], 0.8, 1.3, 0.055, 2); rec([0, 1.78, 0.03], -1.35, 0.9, 0.035, 1); rec([0, 1.78, 0.03], 1.35, 0.9, 0.035, 1);
  // 줄기: 창처럼 벗긴 곳으로 관이 보인다
  pipe(p, [[0, 1.75, 0], [0.04, 2.3, -0.02], [0, 2.6, -0.04]], () => 0.2, stemM(), { n: 16, m: 18, ends: false });
  box(p, 0.34, 1.5, 0.14, flesh(0xdbe8a8), 0, 3.3, -0.12, 0.04);
  for (const k of [-1, 1]) box(p, 0.08, 1.5, 0.3, stemM(), k * 0.19, 3.3, -0.04, 0.035);
  for (const x of [-0.085, 0, 0.085]) { pipe(p, [[x * 0.6, 1.8, 0.07], [x, 2.6, -0.02], [x, 4.0, -0.02], [x * 0.6, 4.5, 0]], () => 0.033, flesh(0x2f6fc8), { n: 40, m: 8 }); for (let i = 0; i < 9; i++) torus(p, 0.034, 0.008, matte(0x8fc0f2), x, 2.72 + i * 0.15, -0.02).rotation.x = H; }
  pipe(p, [[0, 4.0, -0.05], [-0.03, 4.8, -0.05], [0.05, 5.9, -0.05]], t => 0.2 - 0.14 * t, stemM(), { n: 30, m: 14 });
  [[4.15, -1, 1.1], [4.6, 1, 1.05], [5.15, -1, 0.85], [5.5, 1, 0.72]].forEach(([y, k, s], i) => { const e = [k * 0.75 * s, y + 0.35, 0.05]; pipe(p, [[0, y, -0.05], [k * 0.4, y + 0.3, 0], e], 0.04, stemM(), { n: 14, m: 8 }); expLeaf(p, e[0], e[1], e[2], 1.05 * s, { stalk: false, rot: [-0.35, 0, -k * 1.15], color: i % 2 ? '#3f8a2d' : '#4c9a35', cup: 0.14 }); });
  expLeaf(p, 0.05, 5.95, -0.05, 0.6, { stalk: false, rot: [-0.3, 0, -0.1], color: '#57a53c' });
  return { root: [0.55, 0.8, 0.1], vessel: [0, 3.2, 0.1], stem: [0.25, 3.4, 0], leaf: [-1.5, 4.9, 0.1], pot: [1.5, 1.2, 0], soil: [-0.9, 0.5, 0] };
}

// ───────────── 밀폐 용기
export function airBox(p, x, z, { covered = false, w = 3.2, h = 3.7, d = 2.4 } = {}) {
  const g = grp(p, x, 0, z);
  box(g, w + 0.24, 0.24, d + 0.24, paint(0x3f7f86), 0, 0.12, 0, 0.08);
  miniPlant(g, 0, 0, { y: 0.24, s: 0.95, n: 9, r: 0.62, sd: 2 });
  const pane = (pw, ph, px, py, pz, ry) => { const m = mesh(g, new THREE.PlaneGeometry(pw, ph), clear(0xd6ecf4, 0.09), px, py, pz); m.rotation.y = ry; m.userData.plain = true; order(quiet(m), 16); };
  pane(w, h, 0, 0.24 + h / 2, -d / 2, 0); pane(w, h, 0, 0.24 + h / 2, d / 2, 0); pane(d, h, -w / 2, 0.24 + h / 2, 0, H); pane(d, h, w / 2, 0.24 + h / 2, 0, H);
  for (const a of [-1, 1]) for (const b of [-1, 1]) order(quiet(line(g, [a * w / 2, 0.24, b * d / 2], [a * w / 2, h + 0.24, b * d / 2], clear(0x86b4c8, 0.9), 0.03)), 17);
  box(g, w + 0.2, 0.2, d + 0.2, clear(0x8fc3d6, 0.55), 0, h + 0.34, 0, 0.08);
  box(g, 0.9, 0.14, 0.4, paint(0x3f7f86), 0, h + 0.5, 0, 0.05);
  if (covered) {
    cloth(g, w + 0.5, h + 0.7, 0, (h + 0.7) / 2 - 0.02, -d / 2 - 0.2, { amp: 0.08 });
    const top = cloth(g, w + 0.5, d + 0.55, 0, h + 0.66, -0.02, { amp: 0.04, sd: 3 }); top.rotation.x = -H;
    const L = cloth(g, d + 0.5, h + 0.7, -w / 2 - 0.2, (h + 0.7) / 2 - 0.02, -0.02, { amp: 0.09, sd: 5 }); L.rotation.y = -H;
    const R = cloth(g, d + 0.5, h + 0.7, w / 2 + 0.2, (h + 0.7) / 2 - 0.02, -0.02, { amp: 0.09, sd: 2 }); R.rotation.y = H;
    cloth(g, 1.05, h + 0.7, w / 2 - 0.35, (h + 0.7) / 2 - 0.02, d / 2 + 0.22, { amp: 0.1, sd: 7, folds: 9 });
  }
  return { box: [x + w / 2, h * 0.6, z + d / 2], plant: [x, 1.8, z + 0.4], lid: [x, h + 0.55, z] };
}

// ───────────── 끈에 매단 잎
export function hungLeaves(p) {
  const out = {}, W = 9.6;
  for (const k of [-1, 1]) { box(p, 0.26, 4.6, 0.26, matte(0xa8723f), k * W / 2, 2.3, 0, 0.06); box(p, 1.0, 0.2, 1.4, matte(0xd9a766), k * W / 2, 0.1, 0, 0.06); ball(p, k * W / 2, 4.66, 0, 0.2, 0.2, 0.2, matte(0xd9a766)); }
  const sag = x => 4.45 - 0.22 * (1 - (x / (W / 2)) ** 2);
  tube(p, N(40, i => { const x = -W / 2 + W * i / 39; return [x, sag(x), 0]; }), 0.028, matte(0x8a7350), { n: 120 });
  ['a', 'b', 'c', 'd'].forEach((t, i) => {
    const x = -3.3 + i * 2.2, y = sag(x), under = t === 'c';
    const top = grp(p, x, y - 0.1, 0.02);
    clip(top, 0, -0.04, 0.05, { s: 0.5, color: [0x8b97a6, 0x8b97a6, 0x8b97a6, 0x8b97a6][i] });
    pipe(top, [[0, 0.06, 0], [0.02, -0.25, 0.02], [0, -0.52, 0]], () => 0.035, stemM(), { n: 10, m: 8 });
    const L = grp(top, 0, -0.45, 0); L.rotation.set(0, 0, PI);
    expLeaf(L, 0, 0, 0, 1.55, { stalk: false, cup: 0.06, color: under ? '#9fbf6e' : '#3f8a2e', vein: under ? '#dfeab6' : '#a9cf72' });
    const film = (dx, dy, a, b) => { const m = ball(top, dx, dy, 0.12, a, b, 0.02, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.09, depthWrite: false })); m.userData.plain = true; quiet(m); order(m, 8); };
    const streak = (pts, r) => quiet(tube(top, pts.map(([u, v]) => [u, v, 0.17]), r, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })));
    if (t !== 'a') { film(0, -1.45, 0.66, 0.96); streak([[-0.38, -1.62], [-0.37, -1.3], [-0.26, -1.02]], 0.024); streak([[-0.4, -1.82], [-0.39, -1.74]], 0.024); streak([[0.24, -2.02], [0.33, -1.82], [0.36, -1.62]], 0.016); }
    if (t === 'd') { const f = grp(top, 0, -2.55, 0.14); f.rotation.set(-0.55, 0, 0); expLeaf(f, 0, 0, 0, 0.55, { stalk: false, color: '#9fbf6e', vein: '#dfeab6' }); quiet(tube(f, [[-0.2, 0.22, 0.09], [-0.19, 0.4, 0.1], [-0.08, 0.52, 0.09]], 0.026, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }))); }
    out[t] = [x, y - 1.9, 0.2]; out['clip' + t] = [x, y, 0.1];
  });
  return out;
}

// ───────────── 빨대와 BTB
export function btbBlow(p, x, z, { c = 'blue', straw = false } = {}) {
  const g = grp(p, x, 0, z); rack(g, 1, { gap: 1.0 });
  glassTube(g, 0, 0.22, 0, { r: 0.42, h: 2.7, color: BTB[c], level: 1.9, opacity: 0.8, stopper: false });
  if (straw) {
    const a = [-0.06, 0.6, 0.05], b = [0.42, 3.6, 0.1], e = [1.35, 4.05, 0.25];
    pipe(g, [a, [0.2, 2.2, 0.08], b], () => 0.09, paint(0xf06a5a, { roughness: 0.35 }), { n: 40, m: 14, ends: false });
    for (let i = 0; i < 7; i++) torus(g, 0.094, 0.018, paint(0xfbd9d2), b[0] + 0.012 * i, b[1] + 0.022 * i, b[2]).rotation.set(H - 0.2, -0.35, 0);
    pipe(g, [b, [0.62, 3.95, 0.14], e], () => 0.09, paint(0xf06a5a, { roughness: 0.35 }), { n: 30, m: 14, ends: false });
    torus(g, 0.09, 0.02, paint(0xf06a5a), ...e).rotation.y = H - 0.15;
    [[-0.1, 0.72, 0.09], [0.08, 0.95, 0.1], [-0.16, 1.2, 0.075], [0.02, 1.48, 0.11], [-0.14, 1.78, 0.085], [0.16, 2.05, 0.06]].forEach(([a0, b0, r]) => bubble(g, a0, b0, 0.3, r));
  }
  return { tube: [x + 0.42, 1.4, z], straw: [x + 1.0, 3.95, z + 0.2] };
}
// 어두운 상자 속 화분
export function darkPot(p, x, z) {
  const g = grp(p, x, 0, z), out = matte(0xb98c58), inn = matte(0x2a2622);
  box(g, 3.6, 0.14, 2.6, inn, 0, 0.07, -0.2, 0.03);
  box(g, 3.6, 4.6, 0.12, inn, 0, 2.3, -1.45, 0.03);
  for (const k of [-1, 1]) { box(g, 0.12, 4.6, 2.6, out, k * 1.8, 2.3, -0.2, 0.03); box(g, 0.02, 4.5, 2.5, inn, k * 1.73, 2.3, -0.2, 0.004); const f = box(g, 1.0, 4.6, 0.07, out, k * 2.18, 2.3, 1.45, 0.02); f.rotation.y = k * -0.7; }
  box(g, 3.75, 0.14, 2.75, out, 0, 4.66, -0.2, 0.04);
  const lid = box(g, 3.6, 0.07, 0.9, out, 0, 4.45, 1.45, 0.02); lid.rotation.x = 0.5;
  miniPlant(g, 0, -0.1, { y: 0.14, s: 1.25, r: 0.68 });
  return { pot: [x + 0.7, 0.9, z + 0.6], box: [x + 1.8, 3.6, z + 1.0] };
}
export function iodineDrop(p, x = 0, z = 0) {
  const o = dishLeaf(p, x, z, PALE);
  const d = grp(p, x - 0.15, 1.25, z + 0.1); d.rotation.z = -0.55;
  order(lathe(d, [[0, 0], [0.035, 0.04], [0.09, 0.45], [0.13, 0.62], [0.13, 1.6], [0.17, 1.66]], clear(0xcfe6ee, 0.3)), 9);
  order(lathe(d, [[0, 0.04], [0.02, 0.06], [0.07, 0.45], [0.1, 0.62], [0.1, 1.15], [0, 1.15]], clear(0xb8620a, 0.92)), 8);
  lathe(d, [[0.2, 1.62], [0.22, 1.82], [0.12, 1.9], [0.2, 2.1], [0.19, 2.35], [0.1, 2.45], [0, 2.46]], matte(0x8a2f24));
  ball(p, x - 0.19, 0.82, z + 0.1, 0.075, 0.11, 0.075, flesh(0xc2730c, { roughness: 0.15 })); ball(p, x - 0.19, 0.93, z + 0.1, 0.035, 0.07, 0.035, flesh(0xc2730c, { roughness: 0.15 }));
  return o;
}

// ───────────── 버드나무와 화분
function lid(p, y, R, hole) {
  const sh = new THREE.Shape(); sh.absarc(0, 0, R, 0, T2, false);
  const c = new THREE.Path(); c.absarc(0, 0, hole, 0, T2, true); sh.holes.push(c);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 64 }); geo.rotateX(-H);
  mesh(p, geo, metal(0xaab3bc, { roughness: 0.4 }), 0, y, 0);
  const list = []; for (let k = 0; k < 5; k++) { const r = hole + 0.18 + k * (R - hole - 0.3) / 4, n = Math.round(r * 16); for (let i = 0; i < n; i++) { const a = T2 * i / n + k * 0.3; list.push({ p: [r * cos(a), y + 0.092, r * sin(a)], s: [0.045, 0.004, 0.045] }); } }
  many(p, SPH(), matte(0x3a4048), list);
  torus(p, hole + 0.03, 0.035, metal(0x8b97a6), 0, y + 0.1, 0).rotation.x = H; torus(p, R - 0.03, 0.035, metal(0x8b97a6), 0, y + 0.09, 0).rotation.x = H;
}
export function willow(p, x, z, { grown = false } = {}) {
  const g = grp(p, x, 0, z), R = 2.0, H1 = 2.2;
  lathe(g, [[0, 0], [1.45, 0], [1.52, 0.08], [1.92, 1.9], [2.08, 1.92], [2.1, H1], [1.92, H1], [1.86, 1.95], [0, 1.95]], matte(0xb4653e, { roughness: 0.8 }), 0, 0, 0, 64);
  cyl(g, 1.86, 1.86, 0.06, matte(0x4a3222), 0, 2.06, 0);
  const bark = matte(grown ? 0x6d5238 : 0x86743c, { roughness: 0.95 });
  const leaves = [], o = new THREE.Object3D();
  const strand = (a, b, c, n, sc) => { const q = new THREE.QuadraticBezierCurve3(V(a), V(b), V(c)); tube(g, N(9, i => q.getPoint(i / 8).toArray()), 0.012 * sc + 0.004, matte(0x93a046), { n: 16 }); for (let i = 1; i <= n; i++) { const t = i / (n + 0.3), P = q.getPoint(t), k = i % 2 ? 1 : -1, u = seed(i + a[0] * 9 + a[2] * 5) * T2; o.position.copy(P); o.rotation.set(0.5 * k * sin(u), u, PI + 0.55 * k); o.scale.set(sc, sc * (0.85 + 0.3 * seed(i * 3 + a[1])), sc); o.updateMatrix(); leaves.push({ m: o.matrix.clone(), c: C([0x6aa238, 0x84b848, 0x57902f, 0x9ac456][Math.floor(seed(i * 7 + a[0] * 3) * 4)]) }); } };
  if (grown) {
    pipe(g, [[0, 1.9, 0], [0.12, 3.6, 0], [-0.08, 5.2, 0.05], [0.05, 6.4, 0]], t => 0.62 - 0.3 * t, bark, { n: 50, m: 20 });
    for (let i = 0; i < 46; i++) { const u = seed(i) * 0.3 + i * 0.5; tube(g, N(8, j => { const y = 2.2 + 3.4 * j / 7, r = 0.63 - 0.3 * (y - 1.9) / 4.5; return [r * cos(u) + 0.06 * sin(j * 2 + i) + 0.06 * sin(y), y, r * sin(u)]; }), 0.016, matte(0x4e3a26), { n: 20 }); }
    [[-2.6, 7.2, 0.2], [2.7, 7.0, -0.1], [-1.4, 8.3, -0.6], [1.5, 8.5, 0.4], [0.1, 9.0, 0], [-1.9, 6.4, 1.2], [1.8, 6.3, 1.3], [-0.2, 7.5, -1.6], [0.3, 7.3, 1.7]].forEach((e, i) => { const s = [0, 5.0 + 0.15 * (i % 6), 0]; pipe(g, [s, [e[0] * 0.45, (s[1] + e[1]) / 2 + 0.6, e[2] * 0.45], e], t => 0.2 * (1 - 0.8 * t) + 0.02, bark, { n: 24, m: 10 });
      for (let k = 0; k < 15; k++) { const t = 0.35 + 0.65 * seed(i * 17 + k), at = [e[0] * t + 0.5 * (seed(k + i) - 0.5), s[1] + (e[1] - s[1]) * t + 0.4 * (1 - t) + 0.15, e[2] * t + 0.5 * (seed(k * 3 + i) - 0.5)], u = seed(k * 5 + i * 3) * T2, out = 0.45 + 0.6 * seed(k + 2 * i), drop1 = 1.1 + 2.0 * seed(k * 7 + i); strand(at, [at[0] + cos(u) * out, at[1] + 0.45, at[2] + sin(u) * out], [at[0] + cos(u) * out * 1.4, at[1] - drop1, at[2] + sin(u) * out * 1.4], 13, 1); } });
  } else {
    pipe(g, [[0, 1.9, 0], [0.03, 2.8, 0], [-0.02, 3.6, 0]], t => 0.07 - 0.04 * t, bark, { n: 20, m: 8 });
    for (let k = 0; k < 9; k++) { const y = 2.6 + k * 0.12, u = k * 2.4, out = 0.45; strand([0, y, 0], [cos(u) * out * 0.7, y + 0.55, sin(u) * out * 0.7], [cos(u) * out, y + 0.05, sin(u) * out], 6, 0.72); }
    strand([0, 3.5, 0], [0.05, 3.95, 0], [0.22, 3.75, 0], 5, 0.65);
  }
  const lg = new THREE.PlaneGeometry(1, 1, 2, 6), at = lg.attributes.position;
  for (let i = 0; i < at.count; i++) { const u = at.getY(i) + 0.5, q = at.getX(i); at.setXYZ(i, q * 0.11 * sin(PI * min(1, u * 0.92 + 0.04)), u * 0.42, abs(q) * 0.035); }
  lg.computeVertexNormals();
  const im = new THREE.InstancedMesh(lg, matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.55 }), leaves.length); leaves.forEach((q, i) => { im.setMatrixAt(i, q.m); im.setColorAt(i, q.c); }); g.add(im);
  lid(g, 2.16, R, grown ? 0.68 : 0.14);
  return { tree: [x + 0.3, grown ? 7.6 : 3.6, z], trunk: [x + (grown ? 0.5 : 0.05), grown ? 3.6 : 2.7, z + 0.3], lid: [x + 1.4, 2.3, z + 1.2], pot: [x + 1.9, 1.0, z + 0.6] };
}

// ───────────── 껍질을 고리 모양으로 벗긴 가지
export function apple(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const geo = new THREE.LatheGeometry([[0, -0.82], [0.2, -0.9], [0.52, -0.84], [0.84, -0.5], [0.98, 0.05], [0.93, 0.5], [0.7, 0.8], [0.4, 0.88], [0.16, 0.8], [0, 0.68]].map(q => new THREE.Vector2(...q)), 64);
  const a = geo.attributes.position, col = [], c = new THREE.Color();
  for (let i = 0; i < a.count; i++) { const px = a.getX(i), py = a.getY(i), pz = a.getZ(i), u = atan2(pz, px), k = 1 + 0.025 * sin(u * 5); a.setXYZ(i, px * k, py, pz * k); c.set(0xc4211c).lerp(C(0xf0b53a), max(0, 0.55 * sin(u * 1 + 2.2) - 0.1) + max(0, -py - 0.5) * 0.5).lerp(C(0x8f1414), max(0, fbm(u * 6, py * 2)) * 0.8); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  mesh(g, geo, flesh(0xffffff, { vertexColors: true, roughness: 0.25 }));
  pipe(g, [[0, 0.68, 0], [0.04, 1.0, 0], [0.16, 1.22, 0]], () => 0.055, matte(0x6b4a2a), { n: 12, m: 8 });
}
export function girdle(p, x, z, { ring = true } = {}) {
  const g = grp(p, x, 0, z), bark = matte(0x7a5a3c, { roughness: 0.95 }), N0 = 40;
  const main = y => [0.14 * sin(y * 0.75), y, 0];
  const rad = y => { const base = 0.5 - 0.045 * y; if (!ring) return base; if (y > 3.6 && y < 4.5) return base + 0.2 * sin(PI * pow((y - 3.6) / 0.9, 0.6)); return base; };
  const limb = (y0, y1, mat, r, n = 40) => pipe(g, N(9, i => main(y0 + (y1 - y0) * i / 8)), t => r(y0 + (y1 - y0) * t), mat, { n, m: 28, ends: false });
  const furrows = (y0, y1) => { for (let i = 0; i < 26; i++) { const u = i * T2 / 26 + seed(i) * 0.2; for (let k = 0; k < 2; k++) { const a = y0 + (y1 - y0) * seed(i * 3 + k) * 0.8, b = min(y1 - 0.04, a + 0.25 + 0.5 * seed(i + k * 9)); tube(g, N(6, j => { const y = a + (b - a) * j / 5, r = rad(y) + 0.006, v = u + 0.05 * sin(y * 7 + i); return [main(y)[0] + r * cos(v), y, r * sin(v)]; }), 0.012, matte(0x553a24), { n: 14 }); } } };
  if (ring) {
    limb(0, 2.9, bark, rad); limb(3.6, 7.2, bark, rad); furrows(0, 2.9); furrows(3.6, 7.2);
    limb(2.9, 3.6, flesh(0xeed9a8, { roughness: 0.65, clearcoat: 0.15 }), y => (0.5 - 0.045 * y) * 0.74, 12);
    for (let i = 0; i < 24; i++) { const u = i * T2 / 24; tube(g, N(5, j => { const y = 2.92 + 0.66 * j / 4, r = (0.5 - 0.045 * y) * 0.74 + 0.004, v = u + 0.04 * sin(y * 9 + i); return [main(y)[0] + r * cos(v), y, r * sin(v)]; }), 0.007, matte(0xc9a96c), { n: 10 }); }
    for (const [y, dir] of [[2.9, 1], [3.6, -1]]) { const r = rad(y + (dir > 0 ? -0.01 : 0.01)); torus(g, r * 0.93, 0.045, matte(0xd8c090), main(y)[0], y, 0).rotation.x = H; torus(g, r * 1.0, 0.028, matte(0x8aa04a), main(y)[0], y - dir * 0.035, 0).rotation.x = H; }
  } else { limb(0, 7.2, bark, rad); furrows(0, 7.2); }
  const top = main(7.2);
  const leafy = (from, to, n, sd) => { pipe(g, [from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + 0.3, (from[2] + to[2]) / 2], to], t => 0.11 * (1 - 0.7 * t), bark, { n: 20, m: 8 }); const c = new THREE.CatmullRomCurve3([from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + 0.3, (from[2] + to[2]) / 2], to].map(V)); for (let i = 0; i < n; i++) { const t = 0.25 + 0.75 * i / (n - 1), P = c.getPoint(t), k = i % 2 ? 1 : -1; expLeaf(g, P.x + 0.05 * k, P.y + 0.14, P.z + 0.05, 0.6 + 0.14 * seed(i + sd), { rot: [-0.4 + 0.5 * (seed(i * 3 + sd) - 0.5), 0.5 * (seed(i + sd) - 0.5), -k * (0.75 + 0.4 * seed(i * 5 + sd)) - (to[0] > from[0] ? 0.3 : -0.3)], color: ['#3f8a2d', '#53a23a', '#347a28'][i % 3], cup: 0.16 }); } };
  leafy(main(5.2), [-2.4, 6.6, 0.1], 7, 1); leafy(main(5.7), [2.3, 7.2, -0.1], 7, 4); leafy(main(7.0), [-0.9, 8.6, 0], 6, 8); leafy(main(7.1), [0.9, 8.4, 0.2], 6, 11); leafy(main(6.3), [-1.6, 7.6, -0.5], 5, 3); leafy(main(4.7), [1.9, 5.5, -0.4], 5, 9);
  const fruit = (from, at, s, sd) => { pipe(g, [from, [at[0] * 0.8, at[1] + s * 1.5, at[2] * 0.8], [at[0] + 0.16 * s, at[1] + s * 1.2, at[2]]], t => 0.075 - 0.03 * t, bark, { n: 20, m: 8 }); apple(g, at[0], at[1], at[2], s); };
  const up = ring ? 0.82 : 0.56, low = ring ? 0.34 : 0.56;
  fruit(main(5.6), [1.45, 4.65, 0.55], up, 1);
  fruit(main(2.3), [1.3, 1.5, 0.35], low, 2);
  return { bigApple: [x + 1.45, 4.65, z + 0.55 + up], smallApple: [x + 1.3, 1.5, z + 0.35 + low], ring: [x + main(3.25)[0] + 0.3, 3.25, z + 0.3], swell: [x + main(3.95)[0] - 0.5, 3.95, z + 0.3], wood: [x + main(3.2)[0], 3.2, z + 0.3], bark: [x + main(1.4)[0] - 0.4, 1.4, z + 0.3], leaf: [x - 1.8, 6.6, z + 0.3] };
}

// ───────────── 여는 그림: 아침 온실의 토마토
function gradient(stops, W = 64, Hh = 512) { const c = document.createElement('canvas'); c.width = W; c.height = Hh; const g = c.getContext('2d'), G = g.createLinearGradient(0, 0, 0, Hh); stops.forEach(([t, col]) => G.addColorStop(t, col)); g.fillStyle = G; g.fillRect(0, 0, W, Hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function yellowFlower(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); for (let i = 0; i < 6; i++) { const a = i * PI / 3; const m = ball(g, cos(a) * 0.11, sin(a) * 0.11, 0, 0.11, 0.035, 0.015, flesh(0xf5d024)); m.rotation.z = a; } ball(g, 0, 0, 0.04, 0.035, 0.035, 0.07, flesh(0xe0a81a)); }
export function tomatoPlant(p, x, z, { h = 6.2, sd = 1, fruit = true, drops = 0, tomato, stake = true } = {}) {
  const st = stemM(0x6a9a3a);
  if (stake) { cyl(p, 0.075, 0.085, h + 0.9, matte(0xc9a86a), x - 0.22, (h + 0.9) / 2, z - 0.2, 14); for (let i = 1; i < 6; i++) torus(p, 0.085, 0.012, matte(0xa88a52), x - 0.22, i * (h + 0.6) / 6, z - 0.2).rotation.x = H; }
  const main = [[x, 0, z], [x + 0.12 * sin(sd), h * 0.34, z], [x - 0.14, h * 0.68, z + 0.05], [x + 0.08, h, z]];
  pipe(p, main, t => 0.13 * (1 - 0.6 * t), st, { n: 60, m: 12 });
  const c = new THREE.CatmullRomCurve3(main.map(V));
  const n = Math.round(h * 1.7);
  for (let i = 0; i < n; i++) { const t = 0.12 + 0.85 * i / n, P = c.getPoint(t), side = i % 2 ? 1 : -1, u = side * (1.15 + 0.5 * (seed(i + sd) - 0.5)); compound(p, [P.x, P.y, P.z], [sin(u), 0.22 + 0.35 * t, cos(u) * 0.75], 2.05 - 0.8 * t, i + sd * 7, { serr: 0.08, drops, tilt: 0.55 + 0.3 * seed(i * 3 + sd), wide: 0.29 }); }
  compound(p, [x + 0.08, h - 0.05, z], [0.15, 0.8, 0.35], 1.15, sd + 31, { serr: 0.08, drops, tilt: 0.4, wide: 0.29 });
  for (let i = 0; i < 46; i++) { const t = 0.15 + 0.8 * seed(i + sd * 3), P = c.getPoint(t), a = seed(i * 5 + sd) * T2; line(p, [P.x, P.y, P.z], [P.x + 0.19 * cos(a), P.y + 0.05, P.z + 0.19 * sin(a)], matte(0xcfe0a8), 0.004); }
  if (fruit && tomato) {
    const truss = (t, side, cols, sc) => { const P = c.getPoint(t), e = [P.x + side * 0.62, P.y - 0.15, P.z + 0.55]; pipe(p, [[P.x, P.y, P.z], [P.x + side * 0.35, P.y + 0.18, P.z + 0.35], e, [e[0] + side * 0.12, e[1] - 0.55, e[2] + 0.1]], tt => 0.055 - 0.02 * tt, st, { n: 30, m: 8 });
      cols.forEach((col, i) => { const at = [e[0] + side * (i % 2 ? 0.24 : -0.16) + 0.02 * i, e[1] - 0.2 - i * 0.2, e[2] + 0.12 + (i % 2) * 0.12]; const k = tomato(p, at[0], at[1], at[2], sc * (1 - i * 0.04)); k.rotation.set(0.25, i, side * (i % 2 ? -0.3 : 0.3)); if (col) k.children[0].material = paint(col, { roughness: 0.2, clearcoat: 1 }); line(p, [e[0], e[1] - i * 0.14, e[2]], [at[0], at[1] + 0.3 * sc, at[2]], st, 0.028); if (drops) bubble(p, at[0] - 0.13 * sc, at[1] + 0.1 * sc, at[2] + 0.345 * sc, 0.05); }); };
    truss(0.27, 1, [0, 0, 0, 0xe86a22, 0xd8a030], 0.95); truss(0.47, -1, [0, 0, 0xe2541e, 0x9ab83a], 0.82); truss(0.66, 1, [0xc8b030, 0x86b03a, 0x78a834], 0.66);
    for (const [t, sde] of [[0.8, -1], [0.9, 1]]) { const P = c.getPoint(t); for (let k = 0; k < 3; k++) { const e = [P.x + sde * (0.4 + 0.18 * k), P.y + 0.12 - 0.12 * k, P.z + 0.55]; line(p, [P.x, P.y, P.z], e, st, 0.02); yellowFlower(p, e[0], e[1], e[2], 0.9); } }
  }
}
export function greenhouse(p, { tomato, tree, grass }) {
  p.parent.background = gradient([[0, '#bfe2f6'], [0.42, '#e9f3ee'], [0.6, '#fbe9bd'], [1, '#d9c79a']]);
  // 먼 겹: 바깥 언덕과 나무
  const hill = (x, y, z, a, b, c) => ball(p, x, y, z, a, b, c, matte(0x9cbf78, { roughness: 1 }));
  hill(-9, -0.6, -19, 9, 2.2, 2); hill(5, -0.8, -20, 12, 1.9, 2); hill(13, -0.6, -19, 6, 2.5, 2);
  for (let i = 0; i < 17; i++) tree(p, -13 + i * 1.6 + 0.6 * seed(i), 0.1, -17 + 0.8 * seed(i + 2), 0.9 + 0.7 * seed(i * 7), i % 3 === 0 ? 1 : 0);
  // 흙바닥과 고랑
  box(p, 40, 0.3, 30, matte(0x96704a), 0, -0.15, -3, 0.05);
  for (let k = -9; k <= 9; k++) { const x = k * 1.9 + 0.3; const m = pipe(grp(p, x, 0, 0), [[0, 0, -12], [0.05, 0, -2], [0, 0, 9]], t => 0.52 * (0.98 + 0.025 * sin(t * 70 + k)), matte(k % 2 ? 0x7d5636 : 0x835b39, { roughness: 1 }), { n: 90, m: 16 }); m.scale.y = 0.34; }
  many(p, new THREE.DodecahedronGeometry(1), matte(0xffffff), N(2600, i => ({ p: [-13 + 26 * seed(i), 0.03, -12 + 18 * seed(i * 3 + 1)], r: [i, i * 2, 0], s: [0.05 + 0.08 * seed(i * 7), 0.04, 0.07], c: [0x8a6440, 0x5e3f26, 0xa88258, 0x6e4a2c][i % 4] })));
  // 뒤 겹: 작은 토마토 이랑
  const bush = (x, z, s, sd) => { const g = grp(p, x, 0, z); cyl(g, 0.05, 0.05, 3.4 * s, matte(0xc9a86a), 0, 1.7 * s, -0.1); const list = [], red = []; for (let i = 0; i < 230; i++) { const y = (0.35 + 2.6 * seed(i + sd)) * s, a = seed(i * 3 + sd) * T2, r = (0.25 + 0.45 * seed(i * 5 + sd)) * s * (1 - 0.3 * y / (3 * s)); list.push({ p: [r * cos(a), y, r * sin(a)], r: [0.9 + seed(i), a, seed(i * 9) - 0.5], s: [0.09 * s, 0.025, 0.19 * s], c: [0x4f8a34, 0x6aa240, 0x3c7430, 0x7fb04c][i % 4] }); } for (let i = 0; i < 9; i++) { const a = -0.3 + 3.6 * seed(i + sd * 2), y = (0.7 + 1.6 * seed(i * 7 + sd)) * s; red.push({ p: [0.58 * s * cos(a), y, 0.58 * s * sin(a)], s: [0.13 * s, 0.12 * s, 0.13 * s], c: i % 4 ? 0xd8432a : 0xe8902a }); } pipe(g, [[0, 0, 0], [0.05, 1.5 * s, 0], [0, 2.9 * s, 0]], t => 0.05 * (1 - 0.5 * t), stemM(), { n: 12, m: 6 }); many(g, SPH(), matte(0xffffff), list); many(g, SPH(), paint(0xffffff, { roughness: 0.25 }), red); };
  for (const [z, s] of [[-10.5, 0.95], [-7.6, 1.05], [-4.6, 1.15]]) for (let k = -5; k <= 5; k++) bush(k * 1.9 + 0.3 + (z === -7.6 ? 0.2 : 0), z + 0.3 * seed(k + z), s, k * 3 + Math.round(z));
  // 온실 뼈대와 유리
  const fr = paint(0xf2f4f1, { roughness: 0.35 });
  const zb = -13, eave = 2.7;
  for (let k = -6; k <= 6; k++) { const x = k * 2.6; box(p, 0.13, eave, 0.13, fr, x, eave / 2, zb, 0.03); }
  for (const y of [0.5, 1.6, eave]) box(p, 34, 0.11, 0.13, fr, 0, y, zb, 0.03);
  const g1 = mesh(p, new THREE.PlaneGeometry(34, eave), clear(0xcfeaf6, 0.14), 0, eave / 2, zb - 0.05); g1.userData.plain = true; quiet(g1);
  for (let k = -4; k <= 4; k++) { const x = k * 5.2; line(p, [x, eave, zb], [x + 2.6, eave + 1.9, zb + 1.2], fr, 0.08); line(p, [x + 5.2, eave, zb], [x + 2.6, eave + 1.9, zb + 1.2], fr, 0.08); line(p, [x + 2.6, eave, zb], [x + 2.6, eave + 1.9, zb + 1.2], fr, 0.05); line(p, [x + 1.3, eave, zb], [x + 2.6, eave + 1.9, zb + 1.2], fr, 0.035); line(p, [x + 3.9, eave, zb], [x + 2.6, eave + 1.9, zb + 1.2], fr, 0.035); }
  line(p, [-18, eave + 1.9, zb + 1.2], [18, eave + 1.9, zb + 1.2], fr, 0.09);
  // 천장 유리 지붕의 앞쪽 보
  for (const k of [-10.4, -5.2, 0, 5.2, 10.4]) { line(p, [k + 2.6, eave + 1.9, zb + 1.2], [k + 2.6, 7.6, -6], fr, 0.06); }
  line(p, [-18, 6.5, -8.6], [18, 6.5, -8.6], fr, 0.06);
  // 아침 햇빛
  sun(p, -6.0, 3.4, -12.4, 0.45);
  for (let i = 0; i < 4; i++) { const m = mesh(p, new THREE.PlaneGeometry(0.55 + 0.35 * (i % 2), 14), new THREE.MeshBasicMaterial({ color: 0xfff0b8, transparent: true, opacity: 0.11, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), -3.6 + i * 1.7, 2.6, -2.8 + i * 0.1); m.rotation.z = 0.72; quiet(m); m.userData.plain = true; m.renderOrder = 30; }
  // 앞 겹: 토마토 세 그루
  tomatoPlant(p, -5.1, -0.2, { h: 6.1, sd: 2, drops: 0.3, tomato });
  tomatoPlant(p, 0.1, -1.6, { h: 5.0, sd: 5, drops: 0.16, tomato });
  tomatoPlant(p, 5.1, 0, { h: 6.0, sd: 8, drops: 0.3, tomato });
  grass(p, [-8.5, 8.5, 0.9, 3.2], { n: 90, h: () => 0, size: 0.3 });
  return { tomato: [-4.4, 1.7, 0.8], leaf: [3.6, 2.8, 0.5], stem: [5.1, 1.0, 0.1], stake: [4.88, 5.6, -0.2], sun: [-6.0, 3.55, -12.4] };
}
// 여는 그림(거의 정사각형): 온실 사이 길을 따라 선 토마토 줄, 길 위의 아이 한 명, 아침 햇빛
export function greenhouseAisle(p, { tomato, tree, child }) {
  p.parent.background = gradient([[0, '#b9ddf4'], [0.3, '#e6f2ee'], [0.48, '#fbe9bd'], [1, '#c9ad80']]);
  const zb = -10, eave = 3.9, ridge = 6.0;
  const hill = (x, y, z, a, b, c) => ball(p, x, y, z, a, b, c, matte(0x9cbf78, { roughness: 1 }));
  hill(-6, -0.6, -16, 7, 2.6, 2); hill(5, -0.8, -17, 8, 2.9, 2);
  for (let i = 0; i < 12; i++) tree(p, -8 + i * 1.45 + 0.5 * seed(i), 0.2, -14 + 0.8 * seed(i + 2), 0.9 + 0.6 * seed(i * 7), i % 3 === 0 ? 1 : 0);
  box(p, 30, 0.3, 26, matte(0x96704a), 0, -0.16, -3, 0.05);
  box(p, 3.1, 0.06, 16, matte(0xd9c39a, { roughness: 1 }), 0, 0.0, -2, 0.02);
  many(p, new THREE.DodecahedronGeometry(1), matte(0xffffff), N(900, i => ({ p: [-1.5 + 3 * seed(i), 0.05, -10 + 13 * seed(i * 3 + 1)], r: [i, i * 2, 0], s: [0.04 + 0.05 * seed(i * 7), 0.02, 0.05], c: [0xc4a97c, 0xe6d5b0, 0xb59a70][i % 3] })));
  many(p, new THREE.DodecahedronGeometry(1), matte(0xffffff), N(1800, i => ({ p: [(i % 2 ? 1 : -1) * (1.7 + 4.5 * seed(i)), 0.04, -10 + 13 * seed(i * 3 + 1)], r: [i, i * 2, 0], s: [0.06 + 0.09 * seed(i * 7), 0.04, 0.08], c: [0x8a6440, 0x5e3f26, 0xa88258, 0x6e4a2c][i % 4] })));
  for (const s of [-1, 1]) box(p, 0.14, 0.2, 15, matte(0xb98b52), s * 1.62, 0.08, -2.4, 0.04);
  const fr = paint(0xf2f4f1, { roughness: 0.35 });
  for (let k = -4; k <= 4; k++) box(p, 0.12, eave, 0.12, fr, k * 1.7, eave / 2, zb, 0.03);
  for (const y of [1.3, 2.6, eave]) box(p, 16, 0.1, 0.12, fr, 0, y, zb, 0.03);
  line(p, [-7, eave, zb], [0, ridge, zb], fr, 0.09); line(p, [7, eave, zb], [0, ridge, zb], fr, 0.09);
  for (const x of [-3.4, -1.7, 0, 1.7, 3.4]) line(p, [x, eave, zb], [x, ridge - (ridge - eave) * Math.abs(x) / 7, zb], fr, 0.055);
  const g1 = mesh(p, new THREE.PlaneGeometry(16, eave), clear(0xcfeaf6, 0.14), 0, eave / 2, zb - 0.05); g1.userData.plain = true; quiet(g1);
  for (const x of [-4.4, 4.4]) { line(p, [x, 5.3, zb], [x, 6.1, 1], fr, 0.07); }
  sun(p, -0.95, 4.4, zb - 0.6, 0.46);
  for (let i = 0; i < 4; i++) { const m = mesh(p, new THREE.PlaneGeometry(0.5 + 0.3 * (i % 2), 11), new THREE.MeshBasicMaterial({ color: 0xfff0b8, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), -1.6 + i * 1.15, 3.1, -1.4 + i * 0.1); m.rotation.z = -0.62; quiet(m); m.userData.plain = true; m.renderOrder = 30; }
  for (const [s, x, z, h, sd] of [[-1, -3.0, -7.6, 3.9, 11], [1, 3.0, -7.6, 3.9, 14], [-1, -3.1, -4.4, 4.5, 5], [1, 3.1, -4.4, 4.5, 21], [-1, -3.25, -0.6, 5.3, 2], [1, 3.25, -0.6, 5.3, 8]]) tomatoPlant(p, x, z, { h, sd, drops: z > -2 ? 0.28 : 0.1, tomato });
  for (const s of [-1, 1]) for (const [z, h] of [[-8.8, 3.2], [-5.8, 3.6], [-2.4, 4.0]]) tomatoPlant(p, s * 4.6, z, { h, sd: Math.round(-z * 3) + s + 3, tomato, fruit: false });
  const kid = child(p, -0.05, 0.3, { turn: -0.55, shirt: 0xe2a22c, hands: [[-0.78, 1.95, 0.45], [0.42, 1.0, 0.15]], head: [-0.03, 2.22, 0.07] });
  kid.scale.setScalar(1.12);
}
