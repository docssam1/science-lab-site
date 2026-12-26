// 고1 통합과학1 3단원 3D 부품 6: 동물·식물 세포, 세포막, 적혈구와 식물 세포의 삼투, 실험 기구, 단백질 합성
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, beaker } from './parts-water.js';
import { N, cl, ss, mix, fbm, noise } from './parts-land.js';
import { blob, cap, ell, join, flesh, pipe } from './parts-s51-u04.js';
import { slab, oval, ringXZ, nucleus, mito, chloro } from './parts-m11-u02.js';
import { helix } from './parts-m32-u02.js';
import { testTube, rack } from './parts-m22-u02.js';
import { ribs } from './parts-s51-u04.js';
import { helmet } from './parts-h1-u03-mech2.js';
import { C, V, quiet, basic, canvasTex } from './parts-h1-u03-geo.js';
const PI = Math.PI, H = PI / 2, { sin, cos, exp, abs, max, min, hypot, sqrt, pow, atan2, floor } = Math;
const span = (a, b, n, f) => N(n + 1, i => f(a + (b - a) * i / n));

const ribo = (p, x, y, z, r = 0.04) => quiet(ball(p, x, y, z, r, r * 0.9, r, flesh(0x5b2f66, { roughness: 0.6 })));
const band = (cx, cz, r, a0, a1, w, wob = 0.03, k = 0) => { const n = 40, out = [], inn = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, q = r + wob * sin(a * 7 + k * 2); out.push([cx + (q + w / 2) * cos(a), cz + (q + w / 2) * sin(a)]); inn.push([cx + (q - w / 2) * cos(a), cz + (q - w / 2) * sin(a)]); } return { out, inn, pts: [...out, ...inn.reverse()] }; };
function er(p, cx, cz, radii, ranges, y = 0.1) {
  radii.forEach((r, k) => ranges.forEach(([a0, a1]) => {
    const b = band(cx, cz, r, a0 + 0.06 * k, a1 - 0.05 * k, 0.1, 0.035, k);
    slab(p, b.pts, y, 0.13, flesh(0x3f7fc4), { bevel: 0.035 });
    const c = band(cx, cz, r, a0 + 0.1 + 0.06 * k, a1 - 0.1 - 0.05 * k, 0.04, 0.035, k); slab(p, c.pts, y + 0.008, 0.02, flesh(0xbfe0f6), { bevel: 0.004 });
    for (let a = a0 + 0.12 + 0.05 * k; a < a1 - 0.1; a += 0.13 / r) { const q = r + 0.035 * sin(a * 7 + k * 2) + 0.078; ribo(p, cx + q * cos(a), y - 0.02, cz + q * sin(a), 0.033); }
  }));
}
function golgi(p, x, z, rot, s = 1, y = 0.11) {
  const g = grp(p, x, 0, z); g.rotation.y = rot; g.scale.setScalar(s);
  for (let i = 0; i < 5; i++) {
    const r = 0.52 + i * 0.135, half = 0.62 - i * 0.035, cz = -0.82;
    const b = band(0, cz, r, H - half * 0.9, H + half * 0.9, 0.085, 0.0);
    slab(g, b.pts, y, 0.14, flesh(i % 2 ? 0xe29526 : 0xf0b135), { bevel: 0.035 });
    for (const a of [H - half * 0.9, H + half * 0.9]) ball(g, r * cos(a), y - 0.05, cz + r * sin(a), 0.072, 0.065, 0.072, flesh(i % 2 ? 0xe29526 : 0xf0b135));
  }
  for (const [vx, vz, r] of [[-0.62, -0.02, 0.085], [0.66, -0.1, 0.07], [0.5, 0.42, 0.09], [-0.3, 0.5, 0.065], [0.1, 0.56, 0.055]]) { ball(g, vx, y - 0.04, vz, r, r * 0.8, r, flesh(0xf0b135)); quiet(ball(g, vx, y - 0.04 + r * 0.72, vz, r * 0.55, r * 0.14, r * 0.55, flesh(0xfde2ae))); }
}
function ribCluster(p, x, z, n, sp, k = 0) { for (let i = 0; i < n; i++) { const a = i * 2.4 + k, q = sp * sqrt((i + 0.4) / n); ribo(p, x + q * cos(a), 0.04, z + q * sin(a), 0.04); } }

export function animalCellFull(p) {
  const A = 2.55, B = 1.95, D = 0.85, k = u => 1 + 0.055 * sin(3 * u + 0.6) + 0.035 * sin(5 * u + 2);
  const f = (x, y, z) => { const u = atan2(z / B, x / A), q = hypot(x / A / k(u), z / B / k(u), y / D); return max((q - 1) * 0.8, y); };
  blob(p, f, [-2.9, -1.0, -2.3], [2.9, 0.05, 2.3], 0.05, flesh(0xd9799a));
  const out = oval(A, B, 140, k).map(([x, z]) => [x * 0.985, z * 0.985]);
  slab(p, out, 0.012, 0.03, flesh(0xfbe3cf), { bevel: 0.006 });
  ringXZ(p, out, 0.035, 0.052, flesh(0xc2456f));
  const n = nucleus(p, -0.55, 0.01, 0.02, 0.68);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI + 0.25; ball(p, -0.55 + 0.645 * cos(a), 0.14, 0.02 + 0.605 * sin(a), 0.036, 0.03, 0.036, flesh(0xf3ecfa)); }
  er(p, -0.55, 0.02, [0.84, 1.03, 1.22], [[-1.05, 0.5], [0.72, 1.3]]);
  golgi(p, 1.45, 0.55, -0.9, 0.95);
  const m = [[1.45, -0.75, 0.55], [-1.75, -0.75, -0.75], [-1.7, 0.85, 0.65], [0.05, 1.45, 0.1]];
  m.forEach(([x, z, a]) => mito(p, x, 0.03, z, 0.82, a));
  ball(p, 0.55, -0.02, -1.3, 0.3, 0.1, 0.26, flesh(0x9fd3ee)); ringXZ(p, oval(0.29, 0.25, 40).map(([x, z]) => [x + 0.55, z - 1.3]), 0.06, 0.022, flesh(0x4f95c0));
  const rc = [[-1.9, 0.05], [-0.55, -1.45], [1.0, -1.35], [1.95, -0.05], [0.9, 1.3], [-0.85, 1.4], [-1.25, -1.35], [0.85, -0.2]];
  rc.forEach(([x, z], i) => ribCluster(p, x, z, 7, 0.19, i));
  for (let i = 0; i < 44; i++) { const a = i * 2.4, q = 0.92 * sqrt((i + 0.5) / 44), x = q * A * 0.93 * cos(a), z = q * B * 0.93 * sin(a); if (hypot(x + 0.55, z) < 1.35 || m.some(([mx, mz]) => hypot(x - mx, z - mz) < 0.55) || hypot(x - 1.45, z - 0.55) < 0.75) continue; quiet(ball(p, x, 0.012, z, 0.03, 0.018, 0.03, matte(0xeeb99c))); }
  return { membrane: [A * 0.985 * k(0.75) * cos(0.75), 0.07, B * 0.985 * k(0.75) * sin(0.75)], nucleus: n, nucleolus: [-0.455, 0.22, -0.03], mito: [1.45, 0.2, -0.75], mito2: [-1.75, 0.2, -0.75], ribosome: [1.95, 0.06, -0.05], er: [-0.55 + 1.22 * cos(-0.35), 0.12, 0.02 + 1.22 * sin(-0.35)], golgi: [1.45, 0.14, 0.55], vacuole: [0.55, 0.1, -1.3], cytoplasm: [0.75, 0.02, -0.55] };
}
const rrect = (w, h, r, n = 16) => [[1, 1, 0], [-1, 1, H], [-1, -1, PI], [1, -1, 3 * H]].flatMap(([sx, sz, a0]) => N(n + 1, i => { const a = a0 + H * i / n; return [sx * (w / 2 - r) + r * cos(a), sz * (h / 2 - r) + r * sin(a)]; }));
export function plantCellFull(p) {
  const W = 5.7, D = 4.0;
  slab(p, rrect(W, D, 0.62), 0.04, 1.0, flesh(0x86ab4a), { bevel: 0.09, holes: [rrect(W - 0.5, D - 0.5, 0.44)] });
  slab(p, rrect(W - 0.3, D - 0.3, 0.47), -0.55, 0.32, flesh(0x86ab4a), { bevel: 0.06 });
  slab(p, rrect(W - 0.46, D - 0.46, 0.46), -0.02, 0.55, flesh(0xe9f0c2), { bevel: 0.01 });
  ringXZ(p, rrect(W - 0.56, D - 0.56, 0.42), 0.0, 0.045, flesh(0xe08a2c));
  for (const k of [0.12, 0.38]) ringXZ(p, rrect(W - k, D - k, 0.58), 0.045, 0.012, flesh(0x6c9138));
  const vo = oval(1.3, 0.96, 100, u => 1 + 0.06 * sin(2 * u + 1) + 0.04 * sin(5 * u)).map(([x, z]) => [x + 0.78, z + 0.03]);
  slab(p, vo, 0.07, 0.12, flesh(0xa9d8f2), { bevel: 0.04 }); ringXZ(p, vo, 0.075, 0.035, flesh(0x4f95c0));
  quiet(tube(p, span(2.4, 3.9, 20, a => [0.78 + 1.0 * cos(a), 0.085, 0.03 + 0.68 * sin(a)]), 0.025, basic(0xffffff, { transparent: true, opacity: 0.85 }), { n: 40 }));
  const n = nucleus(p, -1.65, 0.0, -0.35, 0.55);
  er(p, -1.65, -0.35, [0.7, 0.86], [[0.25, 1.75]], 0.08);
  golgi(p, -1.55, 1.15, 0.25, 0.68, 0.09);
  const c = [[-0.75, -1.38, 0.08], [0.65, -1.4, -0.06], [1.95, -1.05, -0.65], [2.32, 0.3, 1.5], [1.55, 1.38, 0.2], [0.15, 1.42, -0.08]];
  c.forEach(([x, z, a]) => chloro(p, x, 0.0, z, 0.82, a));
  const m = [[-2.15, 0.45, 1.3], [-0.78, 0.82, -0.7]];
  m.forEach(([x, z, a]) => mito(p, x, 0.02, z, 0.6, a));
  [[-2.1, -1.3], [-0.05, -1.02], [-0.6, 1.42], [2.15, 1.2], [-1.85, -1.0]].forEach(([x, z], i) => ribCluster(p, x, z, 6, 0.15, i));
  return { wall: [W / 2 - 0.12, 0.08, 0.6], membrane: [W / 2 - 0.28, 0.06, -0.55], nucleus: n, vacuole: [0.78, 0.1, 0.03], chloro: [1.55, 0.2, 1.38], mito: [-2.15, 0.13, 0.45], er: [-1.65 + 0.86 * cos(1.0), 0.1, -0.35 + 0.86 * sin(1.0)], golgi: [-1.55, 0.12, 1.15], ribosome: [2.15, 0.06, 1.2], cytoplasm: [-0.95, 0.02, 0.35] };
}

// ── 세포막 조각: 인지질 두 층과 막단백질
export function membranePiece(p) {
  const x0 = -3.9, x1 = 3.9, rows = 6, dz = 0.29, dx = 0.29, yh = 0.72;
  const headM = flesh(0xe0685a, { roughness: 0.35 }), tailM = flesh(0xf1cb5c, { roughness: 0.5 });
  const sg = new THREE.SphereGeometry(0.142, 28, 20);
  const prot = [{ x: -1.25, z: 0.55, r: 0.66 }, { x: 1.75, z: 0.3, r: 0.6 }];
  for (let j = 0; j < rows; j++) for (let i = 0, x = x0; x <= x1; i++, x += dx) {
    const z = (j - (rows - 1) / 2) * dz, xx = x + (j % 2 ? dx / 2 : 0);
    if (prot.some(q => hypot(xx - q.x, z - q.z) < q.r)) continue;
    for (const s of [1, -1]) {
      const h = yh * s + 0.02 * sin(xx * 3 + z * 5);
      mesh(p, sg, headM, xx, h, z);
      for (const k of [-1, 1]) { const w = 0.05 * sin(i * 2.3 + j + k + s); tube(p, [[xx + k * 0.052, h - s * 0.1, z], [xx + k * 0.075 + w, h - s * 0.3, z + w * 0.5], [xx + k * 0.045 - w, h - s * 0.48, z - w * 0.5], [xx + k * 0.065, h - s * 0.66, z]], 0.035, tailM, { n: 14 }); }
    }
  }
  const protM = c => flesh(c, { roughness: 0.55, clearcoat: 0.3 });
  const lumps = (cx, cz, list, c) => { const f = join(0.16, ...list.map(([x, y, z, rx, ry, rz]) => ell([cx + x, y, cz + z], [rx, ry, rz]))); const g = (x, y, z) => f(x, y, z) + 0.035 * fbm(x * 6 + y * 3, z * 6 - y * 4); blob(p, g, [cx - 1.0, -1.45, cz - 0.9], [cx + 1.0, 1.45, cz + 0.9], 0.045, protM(c)); };
  const cx = -1.25, cz = 0.55;
  for (const s of [-1, 1]) lumps(cx + s * 0.4, cz, [[0, 0.72, 0, 0.3, 0.34, 0.42], [-s * 0.05, 0.15, 0, 0.24, 0.55, 0.38], [0, -0.62, 0, 0.3, 0.36, 0.42], [s * 0.06, -0.1, 0.05, 0.27, 0.3, 0.4]], 0x7a68c0);
  lumps(cx, cz - 0.38, [[0, 0.6, 0, 0.38, 0.4, 0.22], [0, 0.0, 0, 0.3, 0.62, 0.2], [0, -0.58, 0, 0.38, 0.4, 0.22]], 0x66559f);
  lumps(1.75, 0.3, [[0, 0.55, 0, 0.5, 0.52, 0.48], [0.05, -0.15, 0, 0.4, 0.7, 0.4], [-0.08, -0.72, 0.05, 0.44, 0.36, 0.42], [0.22, 0.92, 0.1, 0.26, 0.24, 0.26], [-0.26, 0.86, -0.1, 0.22, 0.22, 0.22]], 0x4f9a8a);
  return { head: [2.95, yh + 0.14, 0.73], tail: [2.95, 0.3, 0.75], bilayer: [3.9, 0, 0.73], channel: [cx - 0.55, 0.9, cz + 0.3], pore: [cx, 0.0, cz + 0.05], poreTop: [cx, 1.05, cz], poreBottom: [cx, -1.05, cz], protein: [1.75, 0.9, 0.75], outside: [0.2, 1.7, 0.5], inside: [0.2, -1.7, 0.5], lipidTop: [0.25, yh + 0.14, 0.73], lipidBottom: [0.25, -yh - 0.14, 0.73] };
}

// ── 적혈구: swollen(부풂), normal(그대로), shrunk(쪼그라듦). 같은 크기 기준
const RB = {
  normal: [[0, -0.14], [0.2, -0.16], [0.45, -0.26], [0.68, -0.33], [0.88, -0.28], [1.0, -0.12], [1.03, 0], [1.0, 0.12], [0.88, 0.28], [0.68, 0.33], [0.45, 0.26], [0.2, 0.16], [0, 0.14]],
  swollen: [[0, -0.71], [0.35, -0.7], [0.68, -0.66], [0.95, -0.5], [1.1, -0.27], [1.15, 0], [1.1, 0.27], [0.95, 0.5], [0.68, 0.66], [0.35, 0.7], [0, 0.71]],
  shrunk: [[0, -0.12], [0.2, -0.14], [0.4, -0.22], [0.6, -0.27], [0.76, -0.23], [0.86, -0.1], [0.88, 0], [0.86, 0.1], [0.76, 0.23], [0.6, 0.27], [0.4, 0.22], [0.2, 0.14], [0, 0.12]] };
export function rbcState(p, mode) {
  const curve = new THREE.CatmullRomCurve3(RB[mode].map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
  const prof = curve.getPoints(90).map(v => new THREE.Vector2(max(0, v.x), v.y));
  let geo = new THREE.LatheGeometry(prof, 220);
  const a = geo.attributes.position, v = new THREE.Vector3(), cs = [];
  const sp = [...N(13, i => { const t = i / 13 * 2 * PI + 0.14 * sin(i * 4.1); return { at: [0.99 * cos(t), 0, 0.99 * sin(t)], to: [cos(t), 0.05, sin(t)], h: 0.27 + 0.05 * sin(i * 2.7), w: 0.23 }; }),
    ...[[0.6, 0.25], [-0.05, 0.62], [-0.62, 0.12], [-0.25, -0.58], [0.45, -0.46], [0.12, 0.08]].map(([x, z], i) => ({ at: [x, i === 5 ? 0.17 : 0.3, z], to: [x * 0.35, 1, z * 0.35], h: i === 5 ? 0.09 : 0.19, w: 0.21 }))];
  for (let i = 0; i < a.count; i++) {
    v.fromBufferAttribute(a, i); let k = 0;
    if (mode === 'shrunk') {
      let ox = 0, oy = 0, oz = 0;
      for (const q of sp) { const dist = hypot(v.x - q.at[0], (v.y - q.at[1]) * 0.8, v.z - q.at[2]); if (dist < q.w) { const e = pow(1 - dist / q.w, 1.7), l = hypot(...q.to); ox += q.to[0] / l * q.h * e; oy += q.to[1] / l * q.h * e; oz += q.to[2] / l * q.h * e; k = max(k, e); } }
      const w = 0.035 * fbm(v.x * 5 + v.y * 4, v.z * 5);
      a.setXYZ(i, v.x * 0.96 + ox, v.y * (1 + w * 4) + oy, v.z * 0.96 + oz); k *= 0.7;
    }
    const c = C(mode === 'swollen' ? 0xd64a40 : mode === 'shrunk' ? 0xa82824 : 0xc62f2c).lerp(C(0xe8655a), k); cs.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); geo.computeVertexNormals();
  mesh(p, geo, flesh(0xffffff, { vertexColors: true, clearcoat: 0.6, roughness: 0.35, side: THREE.DoubleSide }), 0, 0, 0);
  const R = mode === 'swollen' ? 1.15 : mode === 'shrunk' ? 0.95 : 1.03;
  return { center: [0, mode === 'swollen' ? 0.7 : 0.15, 0], left: [-R, 0, 0], right: [R, 0, 0], top: [0, mode === 'swollen' ? 0.7 : 0.33, -0.3], front: [0, 0, R] };
}

// ── 식물 세포의 삼투: turgid(팽팽), normal(그대로), plasmo(원형질 분리)
export function plantState(p, mode) {
  const W = 3.3, D = 2.5, bulge = mode === 'turgid' ? 0.13 : mode === 'plasmo' ? -0.015 : 0.035;
  const shape = (w, h, r, b = bulge) => rrect(w, h, r, 20).map(([x, z]) => [x * (1 + b * max(0, 1 - (z / (h / 2)) ** 2)), z * (1 + b * 1.2 * max(0, 1 - (x / (w / 2)) ** 2))]);
  const dense = pts => pts.flatMap((q, i) => { const r = pts[(i + 1) % pts.length]; return N(8, k => [mix(q[0], r[0], k / 8), mix(q[1], r[1], k / 8)]); });
  const bowed = (w, h, r) => dense(rrect(w, h, r, 20)).map(([x, z]) => [x * (1 + bulge * max(0, 1 - (z / (h / 2)) ** 2)), z * (1 + bulge * 1.2 * max(0, 1 - (x / (w / 2)) ** 2))]);
  slab(p, bowed(W, D, 0.4), 0.04, 0.75, flesh(0x86ab4a), { bevel: 0.07, holes: [bowed(W - 0.34, D - 0.34, 0.28)] });
  slab(p, bowed(W - 0.2, D - 0.2, 0.3), -0.45, 0.26, flesh(0x86ab4a), { bevel: 0.05 });
  slab(p, bowed(W - 0.3, D - 0.3, 0.3), -0.1, 0.36, flesh(0xcfeaf8), { bevel: 0.01 });
  ringXZ(p, bowed(W - 0.11, D - 0.11, 0.36).filter((q, i) => i % 3 === 0), 0.045, 0.012, flesh(0x6c9138));
  let mem, vac, chl, nuc;
  if (mode === 'plasmo') {
    mem = dense(oval(0.98, 0.68, 80, u => 1 + 0.09 * sin(4 * u + 0.5) + 0.05 * sin(7 * u))).map(([x, z]) => [x - 0.05, z + 0.02]);
    vac = [0.4, 0.27]; chl = [[-0.6, -0.36, 0.5], [0.55, -0.4, -0.45], [0.62, 0.34, 0.5], [-0.5, 0.42, -0.4], [0.02, -0.5, 0.0]]; nuc = [-0.55, 0.02, 0.24];
  } else {
    mem = bowed(W - 0.4, D - 0.4, 0.27);
    vac = mode === 'turgid' ? [1.14, 0.78] : [0.74, 0.52];
    chl = mode === 'turgid' ? [[-0.95, -0.82, 0.4], [0.1, -0.92, 0], [1.05, -0.78, -0.4], [1.37, 0.1, 1.55], [0.85, 0.87, 0.3], [-0.25, 0.93, -0.05], [-1.3, 0.15, 1.6]] : [[-0.95, -0.68, 0.5], [0.15, -0.76, 0], [1.02, -0.58, -0.6], [1.12, 0.35, 1.3], [0.45, 0.72, 0.15], [-0.55, 0.7, -0.2], [-1.15, 0.1, 1.55]];
    nuc = mode === 'turgid' ? [-0.95, 0.72, 0.25] : [-0.88, 0.4, 0.27];
  }
  slab(p, mem, -0.04, 0.2, flesh(0xe4eeb4), { bevel: 0.01 });
  ringXZ(p, mem.filter((q, i) => i % 3 === 0), -0.01, 0.038, flesh(0xe08a2c));
  const vo = oval(vac[0], vac[1], 90, u => 1 + 0.05 * sin(2 * u + 1) + 0.03 * sin(5 * u)).map(([x, z]) => [x + (mode === 'turgid' ? 0.05 : mode === 'normal' ? 0.2 : 0.12), z + 0.02]);
  slab(p, vo, 0.03, 0.09, flesh(mode === 'plasmo' ? 0x6fb4de : 0xa9d8f2), { bevel: 0.03 }); ringXZ(p, vo, 0.035, 0.028, flesh(0x4f95c0));
  nucleus(p, nuc[0], -0.02, nuc[1], nuc[2]);
  chl.forEach(([x, z, a]) => chloro(p, x, -0.02, z, mode === 'plasmo' ? 0.38 : 0.44, a));
  const e = mode === 'turgid' ? 1.12 : mode === 'plasmo' ? 1.0 : 1.03;
  return { wall: [W / 2 * e - 0.08, 0.05, 0], membrane: mode === 'plasmo' ? [0.95, 0, 0] : [W / 2 * e - 0.22, 0, -0.3], vacuole: [0.12, 0.05, 0], gap: mode === 'plasmo' ? [1.28, -0.08, 0.3] : [W / 2 * e - 0.2, 0, 0], chloro: [chl[0][0], 0.05, chl[0][1]], left: [-W / 2 * e, 0, 0], right: [W / 2 * e, 0, 0], top: [0, 0.05, -D / 2 * e], bottom: [0, 0.05, D / 2 * e] };
}

// ── 감자 막대와 소금물 비커 넷, 전자저울
const fry = (p, x, y, z, len, rot = [0, 0, 0], c = 0xf3e2a0) => { const g = grp(p, x, y, z); g.rotation.set(...rot); box(g, 0.2, len, 0.2, flesh(c, { roughness: 0.55, clearcoat: 0.2 }), 0, 0, 0, 0.02); for (const s of [-1, 1]) box(g, 0.19, 0.02, 0.19, flesh(0xb98f55), 0, s * len / 2, 0, 0.004); for (let i = 0; i < 14; i++) quiet(ball(g, (seed(i) - 0.5) * 0.16, (seed(i + 3) - 0.5) * len * 0.9, 0.102, 0.012, 0.02, 0.004, matte(0xfff5c9))); return g; };
export function potatoKit(p) {
  box(p, 7.4, 0.2, 4.0, matte(0xd9a766), 0, -0.1, 0.2, 0.04);
  const xs = [-2.4, -0.8, 0.8, 2.4], water = new THREE.MeshPhysicalMaterial({ color: 0x9fd4ee, transparent: true, opacity: 0.26, roughness: 0.04, clearcoat: 1, depthWrite: false });
  xs.forEach(x => {
    beaker(p, x, 0.02, -0.8, { r: 0.62, h: 1.7 }).traverse(o => { o.userData.noShadow = true; });
    fry(p, x + 0.03, 0.64, -0.8, 1.15, [0, 0.4, 0.2], 0xf0d46a);
    const w = quiet(cyl(p, 0.58, 0.58, 1.18, water, x, 0.66, -0.8)); w.renderOrder = 2;
    const top = quiet(cyl(p, 0.58, 0.58, 0.012, glass(0xbfe6fa, 0.7), x, 1.255, -0.8)); top.renderOrder = 3;
    const ln = torus(p, 0.58, 0.012, matte(0x5fa9d0), x, 1.258, -0.8); ln.rotation.x = H; ln.userData.noShadow = true;
  });
  const sx = -2.3, sz = 1.05;
  box(p, 1.5, 0.34, 1.2, paint(0xf2eee4), sx, 0.17, sz + 0.1, 0.09);
  cyl(p, 0.16, 0.16, 0.08, metal(), sx, 0.37, sz); box(p, 1.22, 0.06, 0.84, metal(0xc9ced4), sx, 0.43, sz - 0.04, 0.02);
  box(p, 0.62, 0.19, 0.02, matte(0x9cc7a4), sx - 0.17, 0.17, sz + 0.7, 0.006);
  for (let i = 0; i < 3; i++) box(p, 0.09, 0.11, 0.008, matte(0x2f4a3a), sx - 0.31 + i * 0.14, 0.17, sz + 0.714, 0.002);
  for (const k of [0, 1]) cyl(p, 0.06, 0.06, 0.03, paint(k ? 0xd23b2f : 0x2f6b4a), sx + 0.34 + k * 0.19, 0.17, sz + 0.71, 20).rotation.x = H;
  fry(p, sx, 0.57, sz - 0.04, 1.05, [0, 0, H], 0xf0d46a);
  const bd = grp(p, 0.35, 0, 1.2); box(bd, 1.8, 0.09, 1.0, matte(0xf4f2ea), 0, 0.045, 0, 0.02);
  for (let i = 0; i < 4; i++) fry(bd, -0.15 + i * 0.03, 0.2, -0.3 + i * 0.21, 1.15, [0, 0, H], 0xf0d46a);
  const kn = grp(p, 1.75, 0.05, 1.85); kn.rotation.y = -0.25; box(kn, 0.95, 0.02, 0.22, metal(0xd5dbe0), -0.28, 0.01, 0, 0.004); box(kn, 0.66, 0.11, 0.18, matte(0x2f6b4a), 0.52, 0.03, 0, 0.04);
  const pt = grp(p, 2.5, 0.38, 0.85); pt.rotation.y = 0.35; const pg = new THREE.SphereGeometry(1, 96, 64), a = pg.attributes.position, v = new THREE.Vector3(), cs = [];
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.2 * fbm(v.x * 1.7 + 3, v.y * 1.7 + v.z * 1.7); a.setXYZ(i, v.x * 0.78 * k + 0.06 * v.y, v.y * 0.4 * k, v.z * 0.47 * k * (1 + 0.14 * v.x)); const c = C(0xc39a5c).lerp(C(0x9c7440), cl(0.9 * fbm(v.x * 3, v.z * 3 + v.y * 2), 0, 1)).multiplyScalar(0.9 + 0.22 * noise(v.x * 17 + 2, v.y * 17 + v.z * 13)); cs.push(c.r, c.g, c.b); }
  pg.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); pg.computeVertexNormals(); mesh(pt, pg, matte(0xffffff, { vertexColors: true, roughness: 0.92 }));
  for (const [ex, ey, ez] of [[0.35, 0.38, 0.12], [-0.4, 0.33, 0.16], [0.05, 0.25, 0.4], [0.6, 0.18, 0.24], [-0.15, 0.4, -0.05]]) { quiet(tube(pt, [[ex - 0.07, ey - 0.012, ez], [ex, ey + 0.016, ez + 0.012], [ex + 0.07, ey - 0.012, ez]], 0.013, matte(0x6e4f28), { n: 12 })); }
  return { scale: [sx, 0.2, sz + 0.75], stick: [sx, 0.66, sz], beaker1: [xs[0], 1.75, -0.8], beaker2: [xs[1], 1.75, -0.8], beaker3: [xs[2], 1.75, -0.8], beaker4: [xs[3], 1.75, -0.8], base1: [xs[0], 0.05, -0.15], base2: [xs[1], 0.05, -0.15], base3: [xs[2], 0.05, -0.15], base4: [xs[3], 0.05, -0.15], potato: [2.45, 0.75, 0.85], sticks: [0.35, 0.3, 1.2] };
}
function chunk(p, x, y, z, c, r, sd, o = {}) {
  const g = new THREE.IcosahedronGeometry(r, 4), a = g.attributes.position, v = new THREE.Vector3(), cs = [];
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.55 * fbm(v.x * 6 + sd, v.y * 6 + v.z * 5); a.setXYZ(i, v.x * k, v.y * k * 0.85, v.z * k); const q = C(c).multiplyScalar(0.85 + 0.5 * noise(v.x * 16 + sd, v.y * 16 + v.z * 9)); cs.push(q.r, q.g, q.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.computeVertexNormals();
  return mesh(p, g, flesh(0xffffff, { vertexColors: true, roughness: 0.5, ...o }), x, y, z);
}
export function tubes(p) {
  box(p, 7.0, 0.2, 2.4, matte(0x8a949c, { roughness: 1 }), 0, -0.1, 0, 0.03);
  const xs = rack(p, 4, 1.35);
  xs.forEach((x, i) => {
    const tt = testTube(p, x, 0.22, 0, { color: 0xa9daf2, level: 1.95, h: 2.75, r: 0.36, opacity: 0.45 }); tt.children[tt.children.length - 1].visible = false;
    if (i === 1) chunk(p, x, 0.52, 0.0, 0x8e2b24, 0.24, 3, { clearcoat: 0.8 });
    if (i === 2) { const b = box(p, 0.34, 0.4, 0.3, flesh(0xf0dc94, { roughness: 0.55 }), x, 0.5, 0, 0.03); b.rotation.set(0.1, 0.5, 0.18); }
    if (i === 3) chunk(p, x, 0.52, 0.0, 0x8a7360, 0.24, 9, { clearcoat: 0.1, roughness: 0.8 });
  });
  const bt = grp(p, 3.15, 0, 0.45); lathe(bt, [[0, 0], [0.3, 0], [0.33, 0.05], [0.33, 0.9], [0.28, 1.0], [0.13, 1.1], [0.12, 1.25], [0, 1.25]], paint(0x7a4a22, { roughness: 0.18 }), 0, 0, 0, 48); cyl(bt, 0.15, 0.15, 0.18, paint(0xf2efe6), 0, 1.33, 0); cyl(bt, 0.335, 0.335, 0.45, matte(0xf7f4ea), 0, 0.5, 0); box(bt, 0.3, 0.05, 0.01, matte(0x7b3446), 0, 0.6, 0.34, 0.002);
  return { tubeA: [xs[0], 2.97, 0], tubeB: [xs[1], 2.97, 0], tubeC: [xs[2], 2.97, 0], tubeD: [xs[3], 2.97, 0], baseA: [xs[0], 0.12, 0.65], baseB: [xs[1], 0.12, 0.65], baseC: [xs[2], 0.12, 0.65], baseD: [xs[3], 0.12, 0.65], liverRaw: [xs[1], 0.55, 0.3], potato: [xs[2], 0.55, 0.3], liverBoiled: [xs[3], 0.55, 0.3], liquid: [xs[0], 1.3, 0.3], bottle: [3.15, 1.1, 0.8] };
}

// ── 핵에서 리보솜까지(세포를 크게 본 단면)
export function cellFlow(p) {
  const cyto = canvasTex(1024, 512, (g, W, Hh) => { const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#fbe3cf'); gr.addColorStop(1, '#fdeee0'); g.fillStyle = gr; g.fillRect(0, 0, W, Hh); for (let i = 0; i < 700; i++) { g.fillStyle = ['rgba(222,150,130,.28)', 'rgba(255,255,255,.55)', 'rgba(190,130,170,.18)'][i % 3]; g.beginPath(); g.ellipse(seed(i) * W, seed(i + 800) * Hh, 2 + 7 * seed(i + 1600), 2 + 4 * seed(i + 2400), seed(i) * 3, 0, 2 * PI); g.fill(); } });
  mesh(p, new THREE.PlaneGeometry(12.4, 5.4), new THREE.MeshBasicMaterial({ map: cyto, toneMapped: false }), 0, 0, -1.3);
  const cx = -4.6, R = 2.9, a0 = -0.085, a1 = 0.085;
  const inside = canvasTex(512, 512, (g, W) => { g.fillStyle = '#d9c8ef'; g.fillRect(0, 0, W, W); g.lineCap = 'round'; for (let i = 0; i < 90; i++) { g.strokeStyle = i % 2 ? 'rgba(140,110,190,.34)' : 'rgba(255,255,255,.3)'; g.lineWidth = 4 + 5 * seed(i); g.beginPath(); let x = seed(i + 1) * W, y = seed(i + 2) * W; g.moveTo(x, y); for (let k = 0; k < 3; k++) { const mx = x + 56 * (seed(i * 5 + k) - 0.5), my = y + 56 * (seed(i * 7 + k) - 0.5); x = mx + 56 * (seed(i * 11 + k) - 0.5); y = my + 56 * (seed(i * 13 + k) - 0.5); g.quadraticCurveTo(mx, my, x, y); } g.stroke(); } });
  mesh(p, new THREE.CircleGeometry(R - 0.1, 120), new THREE.MeshBasicMaterial({ map: inside, toneMapped: false }), cx, 0, -0.7);
  const env = (r, rad, c) => { for (const [s, e] of [[a1, 2 * PI + a0]]) tube(p, span(s, e, 200, a => [cx + r * cos(a), r * sin(a), 0]), rad, flesh(c), { n: 400 }); };
  env(R, 0.085, 0x6b4c9e); env(R - 0.24, 0.07, 0x8a68b8);
  for (const a of [a0, a1]) { const q = [cx + (R - 0.12) * cos(a), (R - 0.12) * sin(a), 0]; ball(p, ...q, 0.17, 0.15, 0.17, flesh(0x6b4c9e)); }
  for (const a of [-0.55, 0.55, 2.4, 3.9]) { for (const s of [-1, 1]) ball(p, cx + (R - 0.12) * cos(a + s * 0.07), (R - 0.12) * sin(a + s * 0.07), 0.03, 0.15, 0.13, 0.15, flesh(0x6b4c9e)); ball(p, cx + (R - 0.12) * cos(a), (R - 0.12) * sin(a), -0.05, 0.11, 0.11, 0.08, flesh(0xd9c8ef)); }
  const dna = grp(p, -4.05, 0.55, 0); helix(dna, -1.35, 1.35, 0, { R: 0.33, pitch: 1.25, genes: [[-0.55, 0.75]] }); dna.rotation.z = -0.12;
  const rna = [[-4.0, -0.15, 0.2], [-3.35, -0.55, 0.2], [-2.6, -0.42, 0.2], [-2.0, -0.08, 0.2], [cx + R - 0.1, 0.0, 0.1], [-1.0, 0.05, 0.2], [0.0, -0.45, 0.25], [1.0, -0.65, 0.3], [2.0, -0.62, 0.35], [3.0, -0.66, 0.3], [3.9, -0.45, 0.25], [4.5, -0.7, 0.2]];
  const curve = new THREE.CatmullRomCurve3(rna.map(q => new THREE.Vector3(...q)), false, 'centripetal');
  tube(p, rna, 0.055, flesh(0xe27b2c), { n: 300, curve: 'centripetal' });
  const BC = [0xd8483a, 0xf0c23c, 0x8cb548, 0x8d5aa8], L = curve.getLength();
  for (let s = 0.1, i = 0; s < L - 0.1; s += 0.17, i++) { const t = s / L, q = curve.getPointAt(t), tg = curve.getTangentAt(t); if (abs(q.x - (cx + R - 0.1)) < 0.24) continue; line(p, [q.x, q.y, q.z], [q.x + tg.y * 0.17, q.y - tg.x * 0.17, q.z], matte(BC[floor(seed(i * 3.3) * 4)]), 0.034); }
  const sub = (x, y, z, rx, ry, rz, c, sd) => { const g = new THREE.IcosahedronGeometry(1, 24), a = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.14 * fbm(v.x * 2.4 + sd, v.y * 2.4 + v.z * 2.4) + 0.05 * fbm(v.x * 7, v.y * 7 + v.z * 7 + sd); a.setXYZ(i, v.x * rx * k, v.y * ry * k, v.z * rz * k); } g.computeVertexNormals(); return mesh(p, g, flesh(c, { roughness: 0.6, clearcoat: 0.25 }), x, y, z); };
  const big = sub(2.05, 0.02, -0.25, 1.05, 0.72, 0.62, 0xb98bbd, 2); const small = sub(2.0, -0.98, 0.05, 0.86, 0.34, 0.55, 0xd3a9d2, 7);
  const AA = [0x3f7fc4, 0xe0a526, 0x4f9a5a, 0xd9593f, 0x8d5aa8, 0x2f9a9a, 0xd87fa8];
  const chain = [[2.25, 0.62, 0.3], [2.3, 0.9, 0.35], [2.55, 1.12, 0.35], [2.9, 1.14, 0.35], [3.14, 1.34, 0.35], [3.1, 1.64, 0.35], [3.32, 1.88, 0.35], [3.66, 1.86, 0.35], [3.92, 1.64, 0.35], [4.26, 1.66, 0.35], [4.46, 1.94, 0.35], [4.8, 2.02, 0.35]];
  chain.forEach((q, i) => { ball(p, ...q, 0.17, 0.17, 0.17, flesh(AA[i % 7])); if (i) line(p, chain[i - 1], q, matte(0x8a7a6a), 0.045); });
  for (const [x, y, c] of [[4.3, 0.55, 2], [5.15, 0.3, 4], [3.15, -1.6, 0]]) { ball(p, x, y, 0.2, 0.15, 0.15, 0.15, flesh(AA[c])); const t = [[x, y - 0.16, 0.2], [x + 0.05, y - 0.36, 0.2], [x - 0.04, y - 0.52, 0.2]]; tube(p, t, 0.05, flesh(0xe27b2c), { n: 20 }); for (let k = -1; k <= 1; k++) line(p, [x - 0.04 + k * 0.08, y - 0.52, 0.2], [x - 0.04 + k * 0.08, y - 0.66, 0.2], matte(BC[(k + c + 4) % 4]), 0.028); }
  for (let i = 0; i < 3; i++) { const y = 2.15 - i * 0.36, pts = span(0, 1, 30, t => [-0.7 + 2.6 * t + 0.1 * i, y - 0.3 * sin(PI * t) + 0.3 * t, -0.8]); tube(p, pts, 0.11, flesh(0x6f9fd2), { n: 60 }); for (let k = 2; k < 30; k += 3) quiet(ball(p, pts[k][0], pts[k][1] - 0.14, -0.72, 0.065, 0.065, 0.065, flesh(0x7a4a86))); }
  mito(p, 4.9, -1.75, -0.2, 1.3, 0); const mt = p.children[p.children.length - 1]; mt.rotation.set(H, 0, 0.35);
  return { nucleus: [-4.9, -1.8, 0], dna: [-4.05, 0.88, 0.3], rna: [-2.55, -0.45, 0.3], pore: [cx + R - 0.1, 0.0, 0.2], envelope: [cx + R * cos(0.9), R * sin(0.9), 0], mrna: [0.0, -0.45, 0.3], ribosome: [2.05, 0.1, 0.45], chain: [3.32, 1.88, 0.5], cytoplasm: [0.3, -1.8, 0], trna: [4.3, 0.55, 0.3] };
}

// ── 몸을 지키는 구조: 가슴뼈와 안전모
export function bodyGuard(p) {
  const g = grp(p, -1.55, 0, 0); g.scale.setScalar(1.55); const inner = grp(g, 0, -5.95, 0);
  for (let i = 0; i < 12; i++) { const t = i / 11, y = 8.08 - 1.92 * t, r = 0.11 + 0.08 * t, h = 0.11 + 0.03 * t; const bm = flesh(0xe9dcbc, { roughness: 0.55, clearcoat: 0.2 }); lathe(inner, [[0, -h / 2], [r * 0.9, -h / 2], [r, -h * 0.3], [r * 0.86, 0], [r, h * 0.3], [r * 0.9, h / 2], [0, h / 2]], bm, 0, y, -0.27, 28); cyl(inner, r * 0.92, r * 0.92, 0.05, flesh(0x9fb8b0), 0, y - h / 2 - 0.022, -0.27, 28); for (const s2 of [-1, 1]) pipe(inner, [[s2 * r * 0.7, y, -0.29], [s2 * (r + 0.1), y - 0.015, -0.36]], 0.033, bm, { n: 6, m: 8 }); }
  ribs(inner);
  const q = grp(p, 2.0, 1.25, 0); q.rotation.set(0.12, -0.55, 0); helmet(q, { cut: false, s: 0.92 });
  return { ribs: [-1.55 - 1.2, 1.6, 0.4], sternum: [-1.55, 1.85, 0.75], spine: [-1.55, 0.4, -0.4], helmet: [2.0, 2.3, 0.3] };
}
