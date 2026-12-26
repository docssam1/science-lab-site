// 중등 3-2 2단원 「생식과 유전」 교재 그림용 3D 부품: 염색체, 분열하는 세포, DNA, 생식세포와 난할, 한천, 완두.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball } from './parts-water.js';
import { N, noise, ss, mix } from './parts-land.js';
import { slab, tex } from './parts-m11-u02.js';
import { blob, flesh } from './parts-s51-u04.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, hypot, exp, pow, sign } = Math;
const V = a => new THREE.Vector3(...a);
export const quiet = m => { m.userData.noShadow = true; return m; };
const col = c => new THREE.Color(c);

// 굵기가 달라지는 둥근 관. rad(t, s) → 반지름 또는 [옆 반지름, up 방향 반지름]. 양 끝은 둥글게 닫힌다.
export function sweep(p, pts, rad, mat, { n = 110, m = 28, up = [0, 0, 1], cap = 1, color, arc = null, closed = false } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), closed, 'centripetal'), L = c.getLength(), pos = [], cols = [], ix = [], U = V(up).normalize(), cc = col(0xffffff);
  const R = t => { const r = rad(t, t * L); return Array.isArray(r) ? r : [r, r]; };
  const R0 = R(0), R1 = R(1), c0 = cap * max(...R0), c1 = cap * max(...R1), [a0, a1] = arc || [0, T2];
  for (let i = 0; i <= n; i++) {
    const t = closed ? i / n : (1 - cos(PI * i / n)) / 2 * 0.5 + i / n * 0.5, o = c.getPointAt(t), T = c.getTangentAt(t);
    const B = U.clone().addScaledVector(T, -U.dot(T)).normalize(), S = T.clone().cross(B);
    let k = 1; if (!closed) { const d0 = t * L, d1 = (1 - t) * L; if (c0 && d0 < c0) k = sqrt(max(0, 1 - (1 - d0 / c0) ** 2)); if (c1 && d1 < c1) k = min(k, sqrt(max(0, 1 - (1 - d1 / c1) ** 2))); }
    const [rx, ry] = R(t);
    for (let j = 0; j <= m; j++) {
      const a = a0 + (a1 - a0) * j / m, q = o.clone().addScaledVector(S, cos(a) * rx * k).addScaledVector(B, sin(a) * ry * k); pos.push(q.x, q.y, q.z);
      if (color) { cc.set(color(t, a)); cols.push(cc.r, cc.g, cc.b); }
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); if (color) g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
  if (!arc) { const nr = g.attributes.normal; for (let i = 0; i <= n; i++) { const a = i * (m + 1), b = a + m, x = nr.getX(a) + nr.getX(b), y = nr.getY(a) + nr.getY(b), z = nr.getZ(a) + nr.getZ(b), l = hypot(x, y, z) || 1; nr.setXYZ(a, x / l, y / l, z / l); nr.setXYZ(b, x / l, y / l, z / l); } }
  return mesh(p, g, mat);
}

// ── 염색체. 아버지에게서 온 것 = 초록, 어머니에게서 온 것 = 주홍. 긴 것 한 쌍 + 짧은 것 한 쌍.
export const DAD = 0x1f6b47, MOM = 0xc8612b;
export const LONG = { L: 1.6, c: 0.4, r: 0.15, open: 0.22 }, SHORT = { L: 0.92, c: 0.5, r: 0.14, open: 0.15 };
const lift = (c, k = 0.32) => col(c).multiplyScalar(k); // 고화질에서 색이 가라앉지 않게 조금 스스로 밝힘
const chromMat = c => flesh(c, { roughness: 0.38, clearcoat: 0.6, emissive: lift(c) });
const coilTone = c => { const a = col(c), b = col(c).multiplyScalar(0.8), o = col(0); return (t, u) => o.copy(a).lerp(b, ss(0.35, 0.9, sin(t * 46 + u * 1.0) * 0.5 + 0.5) * 0.7); };
const chromBody = (p, pts, r, sc, c, bands, o = {}) => {
  const pinch = s => 1 - 0.36 * exp(-(((s - sc) / (r * 0.9)) ** 2)), tone = coilTone(c);
  const L = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal').getLength();
  const paintAt = (t, a) => { for (const [f, bc] of bands || []) if (abs(t - f) * L < r * 0.34) return bc; return tone(t, a); };
  return sweep(p, pts, (t, s) => r * pinch(s) * (1 + 0.012 * sin(s * 27)), flesh(0xffffff, { vertexColors: true, roughness: 0.38, clearcoat: 0.6, emissive: lift(c) }), { color: paintAt, ...o });
};
const knot = (p, c, r, x = 0, y = 0, z = 0) => ball(p, x, y, z, r * 0.86, r * 0.54, r * 0.85, chromMat(col(c).multiplyScalar(0.5)));
// 염색 분체 두 가닥(X 모양). 가닥은 y 방향, 앞면이 +z. 동원체는 원점.
export function xchrom(p, color, kind = LONG, { s = 1, x = 0, y = 0, z = 0, rz = 0, flat = false, bands = null } = {}) {
  const g = grp(p, x, y, z), q = grp(g); g.scale.setScalar(s); if (flat) g.rotation.x = -H; q.rotation.z = rz;
  const { L, c, r, open } = kind, up = L * c, dn = L - up;
  for (const k of [-1, 1]) {
    const pts = [[k * (r * 0.85 + open), up, 0], [k * (r * 0.9 + open * 0.42), up * 0.55, 0], [k * r * 0.66, 0, 0], [k * (r * 0.9 + open * 0.42), -dn * 0.55, 0], [k * (r * 0.85 + open), -dn, 0]];
    const len = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal').getLength();
    chromBody(q, pts, r, len * c, color, bands);
  }
  knot(q, color, r * 0.92, 0, 0, r * 0.28);
  return g;
}
// 가닥 하나(복제 전 염색체, 분리된 염색 분체)
export function rodchrom(p, color, kind = LONG, { s = 1, x = 0, y = 0, z = 0, rz = 0, flat = false, bend = 0.1, bands = null } = {}) {
  const g = grp(p, x, y, z), q = grp(g); g.scale.setScalar(s); if (flat) g.rotation.x = -H; q.rotation.z = rz;
  const { L, c, r } = kind, up = L * c, dn = L - up, pts = [[bend, up, 0], [bend * 0.35, up * 0.5, 0], [0, 0, 0], [bend * 0.35, -dn * 0.5, 0], [bend, -dn, 0]];
  chromBody(q, pts, r, up, color, bands); knot(q, color, r * 0.7, 0, 0, r * 0.3);
  return g;
}
// 끌려가는 염색 분체(V 모양). dir = 동원체가 향하는 쪽(+1 오른쪽, -1 왼쪽). 바닥(xz)에 눕는다.
export function vee(p, color, kind, x, z, dir, y = 0.2) {
  const g = grp(p, x, y, z); g.rotation.x = -H;
  const { L, c, r } = kind, up = L * c, dn = L - up, d = -dir, pts = [[d * up * 0.82, up * 0.55, 0], [d * up * 0.34, up * 0.34, 0], [0, 0, 0], [d * dn * 0.34, -dn * 0.34, 0], [d * dn * 0.82, -dn * 0.55, 0]];
  chromBody(g, pts, r * 0.92, new THREE.CatmullRomCurve3(pts.slice(0, 3).map(V), false, 'centripetal').getLength(), color); knot(g, color, r * 0.66, 0, 0, r * 0.3);
  return g;
}
// 풀어진 실 모양 염색체(핵 속). 바닥에 눕는다. len이 길이.
export function thread(p, color, cx, cz, rx, rz, len, sd, { y = 0.1, r = 0.045, pairOff = 0 } = {}) {
  const pts = [], n = Math.round(len / 0.22); let x = cx + (seed(sd) - 0.5) * rx, z = cz + (seed(sd + 1) - 0.5) * rz, a = seed(sd + 2) * T2;
  for (let i = 0; i <= n; i++) {
    pts.push([x, y + 0.035 * sin(i * 1.9 + sd), z]); a += (seed(sd + i * 1.7) - 0.5) * 2.7;
    let nx = x + 0.22 * cos(a), nz = z + 0.22 * sin(a);
    if (hypot((nx - cx) / rx, (nz - cz) / rz) > 0.92) { a = Math.atan2(cz - z, cx - x) + (seed(sd + i) - 0.5); nx = x + 0.22 * cos(a); nz = z + 0.22 * sin(a); }
    x = nx; z = nz;
  }
  sweep(p, pts, () => r, chromMat(color), { n: n * 7, m: 12, up: [0, 1, 0] });
  if (pairOff) sweep(p, pts.map(([a, b, c]) => [a + pairOff, b, c + pairOff * 0.7]), () => r, chromMat(color), { n: n * 7, m: 12, up: [0, 1, 0] });
}

// ── 세포(위에서 내려다본 납작한 단면). 바닥 윗면이 y = 0
export const roundOut = (A, B, { pinch = 0, n = 160, wob = 0.014, sq = 1 } = {}) => N(n, i => { const u = T2 * i / n, k = 1 + wob * sin(3 * u + 0.6) + wob * 0.6 * sin(5 * u + 2), x = A * sign(cos(u)) * pow(abs(cos(u)), sq), z = B * sign(sin(u)) * pow(abs(sin(u)), sq); return [x * k, z * k * (1 - pinch * exp(-((x / (A * 0.2)) ** 2)))]; });
const loop = (p, out, y, r, mat) => sweep(p, out.map(([x, z]) => [x, y, z]), () => r, mat, { n: 420, m: 16, up: [0, 1, 0], closed: true });
export function animal(p, x, z, A, B, o = {}) {
  const g = grp(p, x, 0, z), out = roundOut(A, B, o);
  slab(g, out, 0, 0.42, flesh(0xf9e6d6, { roughness: 0.55 }), { bevel: 0.04 }); loop(g, out, -0.02, 0.11, flesh(0xd9799a));
  for (let i = 0; i < 70; i++) { const a = i * 2.4, k = sqrt((i + 0.5) / 70) * 0.86, px = A * k * cos(a), pz = B * k * sin(a) * (1 - (o.pinch || 0) * exp(-((px / (A * 0.2)) ** 2))); quiet(ball(g, px, 0.002, pz, 0.028, 0.014, 0.028, matte(0xeac4ae))); }
  return g;
}
export function plant(p, x, z, W2, H2, { n = 160 } = {}) {
  const g = grp(p, x, 0, z), rr = (a, b) => roundOut(a, b, { wob: 0, sq: 0.34, n });
  slab(g, rr(W2 + 0.3, H2 + 0.3), -0.04, 0.55, flesh(0xaac678, { roughness: 0.6 }), { bevel: 0.05 }); loop(g, rr(W2 + 0.22, H2 + 0.22), 0.02, 0.1, flesh(0x93b25c));
  slab(g, rr(W2, H2), 0.01, 0.1, flesh(0xf4f2d4, { roughness: 0.55 }), { bevel: 0.015 }); loop(g, rr(W2 - 0.02, H2 - 0.02), 0.03, 0.045, flesh(0xdcb26a));
  for (let i = 0; i < 70; i++) { const a = i * 2.4, k = sqrt((i + 0.5) / 70) * 0.85; quiet(ball(g, W2 * k * cos(a), 0.012, H2 * k * sin(a), 0.028, 0.014, 0.028, matte(0xd8d6a4))); }
  return g;
}
// 핵. broken이면 핵막이 조각나 사라지는 중
export function nucleusFlat(p, x, z, rx, rz, { broken = false, nucleolus = true, y = 0 } = {}) {
  const g = grp(p, x, y, z), ring = N(100, i => [rx * cos(T2 * i / 100), rz * sin(T2 * i / 100)]);
  if (!broken) {
    const d = quiet(slab(g, ring, 0.045, 0.05, new THREE.MeshPhysicalMaterial({ color: 0xc3abe0, roughness: 0.3, transparent: true, opacity: 0.6, depthWrite: false }), { bevel: 0.01 })); d.renderOrder = 1;
    loop(g, ring, 0.09, 0.07, flesh(0x6c4f9e));
    for (let i = 0; i < 12; i++) { const a = T2 * i / 12 + 0.2; ball(g, rx * cos(a), 0.125, rz * sin(a), 0.055, 0.04, 0.055, flesh(0xe9e0f6)); }
    if (nucleolus) ball(g, rx * 0.3, 0.08, -rz * 0.28, rx * 0.17, rx * 0.11, rz * 0.17, flesh(0x55357f));
  } else for (let i = 0; i < 11; i++) { const a0 = T2 * i / 11 + 0.15, q = N(8, k => { const a = a0 + 0.27 * k / 7; return [rx * cos(a), 0.07, rz * sin(a)]; }); sweep(g, q, () => 0.05, flesh(0x9a82c4), { n: 20, m: 10, up: [0, 1, 0] }); }
  return g;
}
// 방추사: 양 끝(pole)에서 동원체(to)까지
export const pole = (p, x, z) => { ball(p, x, 0.14, z, 0.14, 0.12, 0.14, flesh(0xb4763f)); for (let i = 0; i < 9; i++) { const a = T2 * i / 9; line(p, [x, 0.08, z], [x + 0.36 * cos(a), 0.04, z + 0.36 * sin(a)], matte(0xc99a6c), 0.016); } };
export const fiber = (p, a, b, bow = 0) => quiet(sweep(p, [[a[0], 0.1, a[1]], [(a[0] + b[0]) / 2, 0.11, (a[1] + b[1]) / 2 + bow], [b[0], 0.13, b[1]]], () => 0.017, matte(0xc4946a), { n: 30, m: 8, up: [0, 1, 0] }));
export function spindleSet(p, px, targets) {
  for (const k of [-1, 1]) { pole(p, k * px, 0); for (const [tx, tz] of targets) if (sign(tx) === k || tx === 0) fiber(p, [k * px, 0], [tx, tz], tz * 0.08); }
  for (const b of [-1.7, 1.7]) fiber(p, [-px, 0], [px, 0], b);
}
export function cellPlate(p, half) {
  for (let i = 0; i < 26; i++) { const z = -half + 2 * half * i / 25, e = abs(z) / half; ball(p, 0.035 * sin(i * 3), 0.08, z, 0.1 - 0.035 * e, 0.075, 0.09, flesh(0x86a84e)); }
  sweep(p, [[0, 0.09, -half * 0.86], [0, 0.09, half * 0.86]], () => [0.06, 0.07], flesh(0x93b25c), { up: [0, 1, 0] });
}

// ── DNA: 염색체에서 풀려나온 실과 이중 나선
export function helix(p, x0, x1, y, { R = 0.36, pitch = 1.5, genes = [], back = 0x2c7a54, phase = 0 } = {}) {
  const at = (x, k) => { const a = T2 * (x - x0) / pitch + phase + (k ? 2.35 : 0); return [x, y + R * cos(a), R * sin(a)]; }, n = Math.round((x1 - x0) * 26);
  const inGene = x => genes.findIndex(([a, b]) => x >= a && x <= b);
  for (const k of [0, 1]) sweep(p, N(n + 1, i => at(x0 + (x1 - x0) * i / n, k)), () => 0.075, flesh(0xffffff, { vertexColors: true }), { n: n * 3, m: 14, up: [1, 0, 0], color: t => inGene(x0 + (x1 - x0) * t) >= 0 ? 0xe3a81e : k ? 0x4a9a70 : back });
  const BASE = [[0xd8483a, 0xf0c23c], [0xf0c23c, 0xd8483a], [0x8cb548, 0x8d5aa8], [0x8d5aa8, 0x8cb548]];
  for (let i = 0, x = x0 + 0.1; x < x1 - 0.05; x += 0.15, i++) {
    const a = V(at(x, 0)), b = V(at(x, 1)), m = a.clone().lerp(b, 0.5), pair = BASE[Math.floor(seed(i * 3.3) * 4)];
    line(p, a.toArray(), m.toArray(), matte(pair[0]), 0.038); line(p, m.toArray(), b.toArray(), matte(pair[1]), 0.038);
  }
}

// ── 완두
const green = o => flesh(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.55, clearcoat: 0.25, ...o });
// 잎 한 장: 밑동이 원점, +y로 뻗고 앞면이 +z
export function leaflet(p, L, W, { tone = 0x5f9a3a, cup = 0.16, droop = 0.14, sd = 1 } = {}) {
  const nu = 18, nv = 12, pos = [], cols = [], ix = [], base = col(tone), vein = col(0xb4d47c), c = col(0);
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u = i / nu, v = j / nv * 2 - 1, w = W / 2 * pow(max(0, sin(PI * pow(u, 0.82))), 0.72);
    pos.push(v * w, u * L, cup * W * v * v - droop * L * u * u + 0.012 * sin(u * 17 + v * 5 + sd) * abs(v));
    const rib = exp(-((v / 0.07) ** 2)) * (1 - u * 0.5), side = exp(-((sin((u * 7 - abs(v) * 2.2) * PI) / 0.2) ** 2)) * 0.45 * (abs(v) < 0.8 ? 1 : 0);
    c.copy(base).offsetHSL(0, 0, (noise(u * 6 + sd, v * 4) - 0.5) * 0.06).lerp(vein, max(rib, side)); cols.push(c.r, c.g, c.b);
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.setIndex(ix); g.computeVertexNormals();
  return mesh(p, g, green());
}
const stemMat = () => flesh(0x7aa84a, { roughness: 0.6 });
export function tendril(p, from, dir, len = 0.8, turns = 3) {
  const a = V(from), d = V(dir).normalize(), u = d.clone().cross(V([0, 0, 1])).normalize(), w = d.clone().cross(u);
  const pts = N(60, i => { const t = i / 59, r = 0.02 + 0.11 * ss(0.35, 0.75, t) * (1 - 0.5 * ss(0.8, 1, t)), q = turns * T2 * ss(0.3, 1, t); return a.clone().addScaledVector(d, len * t).addScaledVector(u, r * cos(q) - r).addScaledVector(w, r * sin(q)).toArray(); });
  sweep(p, pts, t => 0.016 - 0.009 * t, stemMat(), { n: 130, m: 8, up: [0, 0, 1] });
}
const aim = (g, dir, roll = 0) => { g.quaternion.setFromUnitVectors(V([0, 1, 0]), V(dir).normalize()); g.rotateY(roll); return g; };
// 깃꼴 겹잎(작은 잎 두 쌍 + 덩굴손). side = -1 왼쪽, +1 오른쪽
export function peaLeaf(p, at, side, s = 1, { sd = 1, curl = true } = {}) {
  const g = grp(p, ...at); g.scale.setScalar(s); g.rotation.y = (seed(sd) - 0.5) * 1.1;
  const rise = 0.25 + 0.3 * seed(sd + 3), pts = [[0, 0, 0], [side * 0.34, 0.28 * rise + 0.08, 0.04], [side * 0.72, rise * 0.62, 0.08], [side * 1.02, rise * 0.72, 0.1]];
  sweep(g, pts, t => 0.033 - 0.018 * t, stemMat(), { n: 40, m: 10 });
  [[1, 0.62], [2, 0.54]].forEach(([i, len]) => { for (const k of [-1, 1]) { const q = grp(g, ...pts[i]); aim(q, [side * 0.45, k * 0.9 + 0.15, 0.1 + 0.25 * seed(sd + i + k)]); q.rotateX(-0.28 * k); leaflet(q, len * (0.92 + 0.2 * seed(sd * 3 + i + k)), len * 0.62, { tone: [0x5c9638, 0x68a33f, 0x548c34][(sd + i + k + 9) % 3], sd: sd + i * 3 + k }); } });
  if (curl) { tendril(g, pts[3], [side, 0.55, 0.15], 0.65); tendril(g, pts[3], [side * 0.8, -0.2, 0.3], 0.45, 2); }
  for (const k of [-1, 1]) { const q = grp(g, 0, 0, 0.02 * k); aim(q, [side * 0.55 * k, 0.75, 0.35 * k]); leaflet(q, 0.42, 0.34, { tone: 0x73ad48, cup: 0.3, sd: sd + 20 + k }); }
}
// 나비 모양 꽃. 밑동이 원점, +z가 앞
function petal(p, f, c0, c1, { nu = 16, nv = 24, rim = 0 } = {}) {
  const pos = [], cols = [], ix = [], a = col(c0), b = col(c1), c = col(0);
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = i / nu, v = j / nv * 2 - 1; pos.push(...f(u, v)); const vein = exp(-((sin(v * 9) / 0.25) ** 2)) * 0.3 * (1 - u) + (abs(v) < 0.06 ? 0.3 * (1 - u) : 0); c.copy(a).lerp(b, min(1, ss(0.25, 1, u) + rim)).multiplyScalar(1 - vein * 0.6); cols.push(c.r, c.g, c.b); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const q = i * (nv + 1) + j, r = q + nv + 1; ix.push(q, r, q + 1, q + 1, r, r + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.setIndex(ix); g.computeVertexNormals();
  return mesh(p, g, green({ roughness: 0.5 }));
}
export const BLOOM = { purple: { flag: [0x7d3a92, 0xc58ad2], wing: [0x6a2178, 0x8c3a9c], keel: 0xe4cfe8 }, white: { flag: [0xe9e6cf, 0xffffff], wing: [0xf1eedc, 0xffffff], keel: 0xe6ecd0 } };
export function flower(p, at, kind, s = 1, { turn = 0, tilt = 0, roll = 0 } = {}) {
  const g = grp(p, ...at); g.scale.setScalar(s); g.rotation.set(tilt, turn, roll); const K = BLOOM[kind];
  petal(g, (u, v) => { const a = v * 1.75, r = u * 0.78 * (1 - 0.16 * exp(-((v / 0.2) ** 2)) * u ** 3) * (1 + 0.06 * cos(v * PI)) * (1 - 0.2 * v ** 4); return [r * sin(a) * 1.02, r * cos(a) + 0.02, -0.05 - 0.26 * u * u + 0.2 * v * v * u + 0.012 * sin(v * 11 + u * 5) * u]; }, ...K.flag);
  for (const k of [-1, 1]) petal(g, (u, v) => { const w = 0.26 * pow(max(0, sin(PI * pow(u, 0.85))), 0.65); return [k * (0.04 + 0.28 * u) + v * w * 0.55 * k, -0.02 - 0.3 * u + v * w * 0.85, 0.06 + 0.36 * u - v * v * 0.04 - k * v * w * 0.35]; }, ...K.wing);
  sweep(g, [[0, -0.03, 0.05], [0, -0.14, 0.24], [0, -0.15, 0.4], [0, -0.09, 0.48]], t => 0.085 * (1 - 0.72 * t) + 0.008, flesh(K.keel), { up: [1, 0, 0] });
  ball(g, 0, -0.02, -0.12, 0.08, 0.08, 0.11, flesh(0x679a3c));
  for (let i = 0; i < 5; i++) { const a = i * T2 / 5 + 0.3, q = grp(g, 0.04 * cos(a), -0.04 + 0.04 * sin(a), -0.17); aim(q, [cos(a), sin(a), -0.15]); leaflet(q, 0.19, 0.08, { tone: 0x6da043, cup: 0.5, droop: -0.05 }); }
}
export const stalk = (p, a, b, sag = 0.14, r = 0.022) => sweep(p, [a, [(a[0] + b[0]) / 2, max(a[1], b[1]) + sag, (a[2] + b[2]) / 2], b], () => r, stemMat(), { n: 30, m: 8 });
// 꼬투리. pts = 꼭지에서 끝까지. neck이면 씨 사이가 잘록하다.
export function pod(p, pts, { w = 0.24, seeds = 6, neck = false, color = 0x72b040, up = [0, 0, 1], calyx = true, glow = 0 } = {}) {
  const base = col(color), c = col(0);
  const prof = t => { const end = pow(max(0.0001, sin(PI * min(0.985, 0.035 + t * 0.95))), neck ? 0.3 : 0.42), u = min(0.999, max(0, (t - 0.07) / 0.86)) * seeds, b = pow(abs(sin(PI * u)), neck ? 0.8 : 0.55); return end * (neck ? 0.64 + 0.44 * b : 0.97 + 0.055 * b) * (t > 0.9 ? 1 - (t - 0.9) * 6.5 : 1); };
  sweep(p, pts, t => [w * prof(t), w * (neck ? 0.66 : 0.62) * prof(t)], flesh(0xffffff, { vertexColors: true, roughness: 0.4, clearcoat: 0.5, emissive: col(color).multiplyScalar(glow) }), { n: 200, m: 36, up, cap: 0.5, color: (t, a) => c.copy(base).offsetHSL(0, 0, 0.045 * sin(a) + 0.02 * noise(t * 30, a * 4) - 0.012 - (abs(cos(a)) > 0.985 ? 0.1 : 0)) });
  const cv = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), end = cv.getPointAt(1), dir = cv.getTangentAt(1), bs = cv.getPointAt(0), bd = cv.getTangentAt(0);
  sweep(p, [end.toArray(), end.clone().addScaledVector(dir, w * 0.45).add(V([0, w * 0.1, 0])).toArray()], t => 0.035 * (1 - t) + 0.004, flesh(col(color).multiplyScalar(0.7)), { n: 14, m: 8, up });
  if (calyx) { for (let i = 0; i < 5; i++) { const q = grp(p, ...bs.toArray()); const a = i * T2 / 5; aim(q, bd.clone().add(V([cos(a) * 0.45, sin(a) * 0.45, sin(a + 1) * 0.45])).toArray()); leaflet(q, w * 1.35, w * 0.55, { tone: 0x6da043, cup: 0.5, droop: -0.04 }); } sweep(p, [bs.clone().addScaledVector(bd, -w * 1.2).add(V([0, w * 0.5, 0])).toArray(), bs.clone().addScaledVector(bd, -w * 0.4).add(V([0, w * 0.15, 0])).toArray(), bs.clone().addScaledVector(bd, 0.02).toArray()], () => 0.035, stemMat(), { n: 20, m: 8, up }); }
}
// 씨. wrinkled이면 깊은 주름과 오목한 곳이 있다.
const n3 = (x, y, z, q) => (noise(x + q, y) + noise(y + q * 2.7, z) + noise(z + q * 5.1, x)) / 3 - 0.5;
export function pea(p, x, y, z, r, { color = 0xe6b83c, wrinkled = false, sd = 1, turn = 0, hilum = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn;
  const geo = new THREE.SphereGeometry(1, wrinkled ? 160 : 64, wrinkled ? 120 : 48), a = geo.attributes.position, v = new THREE.Vector3(), cols = [], base = col(color), c = col(0);
  const dents = N(11, i => { const y = 1 - 2 * (i + 0.5) / 11, q = sqrt(1 - y * y), u = i * 2.39996 + sd * 1.7; return { d: V([q * cos(u) + 0.3 * (seed(sd + i) - 0.5), y + 0.3 * (seed(sd + i + 5) - 0.5), q * sin(u)]).normalize(), w: 0.13 + 0.09 * seed(sd * 3 + i), h: 0.12 + 0.11 * seed(sd * 5 + i) }; });
  for (let i = 0; i < a.count; i++) {
    v.fromBufferAttribute(a, i).normalize(); let k = 1, dark = 0;
    if (wrinkled) { let d = 0; for (const q of dents) { const t = max(0, v.dot(q.d) - 1 + q.w) / q.w; d = max(d, t * t * (3 - 2 * t) * q.h); } const n1 = n3(v.x * 2.6, v.y * 2.6, v.z * 2.6, sd), g1 = exp(-((n1 / 0.04) ** 2)); k = 1.04 - d + 0.1 * n3(v.x * 2, v.y * 2, v.z * 2, sd + 4) - 0.045 * g1; dark = 0.32 * d + 0.04 * g1; }
    a.setXYZ(i, v.x * r * k, v.y * r * k * (wrinkled ? 0.94 : 0.98), v.z * r * k);
    c.copy(base).offsetHSL(0, 0, 0.035 * (noise(v.x * 5 + sd, v.y * 5 + v.z * 3) - 0.5) - dark); cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
  mesh(g, geo, flesh(0xffffff, { vertexColors: true, roughness: wrinkled ? 0.5 : 0.3, clearcoat: wrinkled ? 0.3 : 0.7 }));
  if (hilum && !wrinkled) sweep(g, N(9, i => { const u = -0.45 + 0.9 * i / 8; return [r * 1.0 * sin(u), r * 0.1, r * 0.99 * cos(u)]; }), t => r * 0.035 * sin(PI * t) + 0.004, flesh(col(color).offsetHSL(0, -0.1, 0.18)), { n: 24, m: 8, up: [0, 1, 0] });
  return g;
}
// 벌린 꼬투리 반쪽과 그 안의 씨. 길이 방향 x, 벌린 면이 위
export function openPod(p, x, y, z, list, { L = 4.4, w = 0.46, color = 0x72b040 } = {}) {
  const g = grp(p, x, y, z), pts = [[-L / 2, 0, 0], [-L / 5, -0.05, 0.04], [L / 5, -0.05, 0.04], [L / 2, 0.06, -0.04]], prof = t => pow(max(0.0001, sin(PI * (0.04 + t * 0.93))), 0.45);
  const lip = (q, up) => k => { const t = k, e = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal').getPointAt(t); return [e.x, e.y + up, e.z + q * w * prof(t)]; };
  for (const [s, c, rough] of [[1, color, 0.45], [0.88, col(color).offsetHSL(0.01, 0.02, 0.2).getHex(), 0.6]]) sweep(g, pts, t => [w * s * prof(t), w * s * 0.85 * prof(t)], flesh(c, { side: THREE.DoubleSide, roughness: rough }), { n: 120, m: 30, up: [0, 1, 0], arc: [PI, T2], cap: 0 });
  for (const q of [-1, 1]) sweep(g, N(40, i => lip(q * 0.94, 0)(0.005 + 0.99 * i / 39)), () => 0.045, flesh(col(color).offsetHSL(0, 0, 0.05)), { n: 90, m: 10, up: [0, 1, 0] });
  list.forEach((o, i) => { const r = w * 0.66, t = (i + 0.5) / list.length; pea(g, -L * 0.4 + L * 0.8 * t, -w * 0.1, 0.02, r * (0.94 + 0.06 * sin(i * 2)), { sd: i * 3 + 2, turn: seed(i) - 0.5, ...o }); });
  return g;
}
export const stake = (p, x, z, h, r = 0.07) => { lathe(p, [[r * 0.6, -0.1], [r, 0.2], [r * 0.9, h - 0.1], [r * 0.45, h], [0, h + 0.02]], matte(0xa8723f), x, 0, z, 20); };
// 지지대를 감고 오르는 완두 한 포기
export function peaPlant(p, x, z, h, { kind = 'purple', sd = 1, pods = 2, flowers = 3, s = 1, support = true, podColor = 0x72b040 } = {}) {
  const g = grp(p, x, 0, z); if (support) stake(g, 0, -0.16, h + 0.35);
  const n = Math.max(3, Math.round(h / 0.52)), at = t => [0.17 * sin(t * h * 2.6 + sd), t * h, 0.13 * cos(t * h * 2.6 + sd) - 0.05];
  sweep(g, N(40, i => at(i / 39)), t => 0.055 - 0.032 * t, stemMat(), { n: 150, m: 12 });
  const spots = [];
  for (let i = 1; i <= n; i++) { const t = i / (n + 0.25), q = at(t), side = (i + sd) % 2 ? 1 : -1; peaLeaf(g, q, side, s * (0.92 - 0.22 * t), { sd: sd * 7 + i }); spots.push([q, -side]); }
  let f = flowers, pd = pods;
  spots.slice().reverse().forEach(([q, side], i) => {
    if (f > 0 && i % 2 === 0) { const to = [q[0] + side * 0.48, q[1] + 0.22, q[2] + 0.42]; stalk(g, q, to); flower(g, to, kind, 0.46 * s, { turn: side * 0.35, tilt: -0.1 }); f--; }
    else if (pd > 0) { const a = [q[0] + side * 0.32, q[1] - 0.02, q[2] + 0.34]; stalk(g, q, a, 0.12); pod(g, [a, [a[0] + side * 0.14, a[1] - 0.32, a[2] + 0.05], [a[0] + side * 0.17, a[1] - 0.66, a[2] + 0.05], [a[0] + side * 0.1, a[1] - 0.98 * s, a[2] + 0.03]], { w: 0.13 * s, seeds: 6, color: podColor, calyx: true }); pd--; }
  });
  peaLeaf(g, at(1), sd % 2 ? 1 : -1, s * 0.6, { sd: sd + 40 });
  return g;
}
