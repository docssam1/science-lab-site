// 중등 2-2 2단원 「동물과 에너지」 교재 그림 부품: 심장 단면, 혈관, 융털, 소장 주름, 콩팥 단면, 네프론, 폐포, 혈구.
// 앞에서 본 몸: 사람의 오른쪽 = 보는 사람의 왼쪽(-x).
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball } from './parts-water.js';
import { N, cl, ss, mix, noise, fbm } from './parts-land.js';
import { blob, pipe, cap, ell, join, chain, flesh, vflesh } from './parts-s51-u04.js';
const PI = Math.PI, H = PI / 2, T = PI * 2, { sin, cos, abs, max, min, sqrt, hypot, atan2, pow, floor, exp } = Math;
export const V = a => new THREE.Vector3(...a);
export const C = h => new THREE.Color(h);
export const hush = m => { m.userData.noShadow = true; return m; };
export const clear = (color, opacity, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.08, transparent: true, opacity, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide, ...o });
const order = (m, k) => { m.renderOrder = k; return m; };

// ── 평면 모양의 거리(바깥 +). 미리 계산해 두고 읽는다.
export function poly2(pts, { k = 10, step = 0.012, pad = 0.6, smooth = true } = {}) {
  const c = smooth ? new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(pts.length * k) : pts.map(([x, y]) => new THREE.Vector3(x, y, 0));
  const P = c.map(v => [v.x, v.y]), xs = P.map(q => q[0]), ys = P.map(q => q[1]), x0 = min(...xs) - pad, y0 = min(...ys) - pad, nx = Math.ceil((max(...xs) + pad - x0) / step) + 1, ny = Math.ceil((max(...ys) + pad - y0) / step) + 1;
  const G = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = x0 + i * step, y = y0 + j * step; let d = 1e9, inside = false;
    for (let a = 0, b = P.length - 1; a < P.length; b = a++) {
      const [ax, ay] = P[a], [bx, by] = P[b], dx = bx - ax, dy = by - ay, t = cl(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1e-9)), ex = x - ax - dx * t, ey = y - ay - dy * t, q = ex * ex + ey * ey;
      if (q < d) d = q; if ((ay > y) !== (by > y) && x < dx * (y - ay) / dy + ax) inside = !inside;
    }
    G[i + nx * j] = (inside ? -1 : 1) * sqrt(d);
  }
  const f = (x, y) => {
    let u = (x - x0) / step, v = (y - y0) / step; const cu = max(0, min(nx - 1.001, u)), cv = max(0, min(ny - 1.001, v)), i = floor(cu), j = floor(cv), s = cu - i, t = cv - j, a = G[i + nx * j], b = G[i + 1 + nx * j], c2 = G[i + nx * (j + 1)], e = G[i + 1 + nx * (j + 1)];
    return (a * (1 - s) + b * s) * (1 - t) + (c2 * (1 - s) + e * s) * t + hypot(u - cu, v - cv) * step;
  };
  f.pts = P; return f;
}
// 평면 모양을 z0~z1로 밀어낸 덩어리(모서리 r)
export const prism = (d2, z0, z1, r) => (x, y, z) => { const a = d2(x, y) + r, b = max(z0 + r - z, z - z1 + r); return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r; };

// 보로노이 경계까지의 거리(그물 무늬)
export function vor(x, y, z, c) {
  const X = x / c, Y = y / c, Z = z / c, i = floor(X), j = floor(Y), k = floor(Z); let a = 9, b = 9;
  for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (let w = -1; w <= 1; w++) {
    const p = i + u, q = j + v, r = k + w, n = p * 127.1 + q * 311.7 + r * 74.7, d = hypot(p + seed(n) - X, q + seed(n + 17.3) - Y, r + seed(n + 41.9) - Z);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return (b - a) * c * 0.5;
}
// 겉면을 따라 감는 실핏줄 그물
export function capNet(p, f, lo, hi, { s = 0.022, cell = 0.3, w = 0.03, lift = 0.025, r = 0.028, color = () => 0xc22f2c } = {}) {
  return blob(p, (x, y, z) => { const sh = abs(f(x, y, z) - lift) - r; if (sh > 0.06) return sh; return max(sh, vor(x, y, z, cell) - w); }, lo, hi, s, vflesh({ roughness: 0.35 }), color);
}

// 속이 비고 끝이 열린 관(벽 두께가 보인다)
export function duct(p, pts, r, color, { wall = 0.28, inner = null, ends = [true, true], m = 36, n = 0, mat = null } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), M = n || max(60, pts.length * 18), R = typeof r === 'function' ? r : () => r;
  const make = (k, material) => { const g = new THREE.TubeGeometry(c, M, 1, m, false), a = g.attributes.position, q = new THREE.Vector3(); for (let i = 0; i <= M; i++) { const t = i / M, o = c.getPointAt(t), rr = R(t) * k; for (let j = 0; j <= m; j++) { const v = i * (m + 1) + j; q.fromBufferAttribute(a, v).sub(o).multiplyScalar(rr).add(o); a.setXYZ(v, q.x, q.y, q.z); } } return mesh(p, g, material); };
  const out = make(1, mat || flesh(color)), inn = flesh(inner ?? C(color).multiplyScalar(0.62), { side: THREE.BackSide });
  make(1 - wall, inn);
  [0, 1].forEach(t => { if (!ends[t]) return; const o = c.getPointAt(t), d = c.getTangentAt(t).multiplyScalar(t ? 1 : -1), g = new THREE.RingGeometry(R(t) * (1 - wall), R(t), m * 2), ring = mesh(p, g, flesh(C(color).lerp(C(0xffffff), 0.28), { side: THREE.DoubleSide }), o.x, o.y, o.z); ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d); const lip = mesh(p, new THREE.TorusGeometry(R(t) * (1 - wall / 2), R(t) * wall / 2, 12, m * 2), flesh(C(color).lerp(C(0xffffff), 0.2)), o.x, o.y, o.z); lip.quaternion.copy(ring.quaternion); lip.scale.z = 0.55; });
  return out;
}

// ── 심장: 앞에서 본 단면. plain이면 안과 혈관을 한 색으로, systole이면 심실이 오므라든 순간
const HO = [[-1.98, 0.7], [-1.9, -0.2], [-1.5, -1.15], [-0.65, -1.95], [0.55, -2.45], [1.4, -1.9], [1.88, -0.95], [2.02, 0.1], [1.98, 0.95], [1.7, 1.38], [0.95, 1.42], [0.56, 1.34], [0.0, 1.33], [-0.58, 1.34], [-0.95, 1.45], [-1.55, 1.5], [-1.92, 1.2]];
const RA = [[-1.79, 0.72], [-1.66, 1.14], [-1.3, 1.3], [-0.86, 1.14], [-0.71, 0.72], [-0.74, 0.36], [-0.92, 0.19], [-1.45, 0.19], [-1.73, 0.36]];
const LA = [[0.71, 0.72], [0.85, 1.1], [1.28, 1.21], [1.72, 1.06], [1.83, 0.66], [1.64, 0.3], [1.2, 0.19], [0.78, 0.24]];
const RV = [[-1.4, 0.3], [-0.8, 0.3], [-0.6, 0.12], [-0.53, 0.45], [-0.52, 0.9], [-0.54, 1.62], [-0.1, 1.62], [-0.1, 0.8], [-0.09, 0.3], [-0.12, -0.25], [-0.02, -0.85], [0.17, -1.55], [0.22, -1.96], [-0.1, -1.93], [-0.55, -1.6], [-1.22, -0.93], [-1.57, -0.16], [-1.56, 0.14]];
const LV = [[0.64, 0.3], [1.18, 0.3], [1.14, -0.3], [1.02, -1.0], [0.76, -1.62], [0.58, -1.75], [0.42, -1.3], [0.27, -0.5], [0.13, 0.12], [0.07, 0.6], [0.06, 1.62], [0.5, 1.62], [0.48, 0.72], [0.55, 0.42]];
export function heartModel(p, { plain = false, systole = false } = {}) {
  const O = poly2(HO), F = { ra: poly2(RA), la: poly2(LA), rv: poly2(RV), lv: poly2(LV) };
  const BLUE = plain ? 0xe6a196 : 0x55549b, RED = plain ? 0xe6a196 : 0xd23238;
  const pap = join(0.1, cap([-1.62, -0.78, -0.42], [-1.2, -0.82, -0.4], 0.17, 0.075), cap([1.3, -1.12, -0.42], [0.9, -0.82, -0.4], 0.2, 0.085), cap([-0.05, -0.72, -0.62], [-0.55, -0.9, -0.5], 0.12, 0.06), cap([0.3, -1.2, -0.66], [0.66, -0.8, -0.56], 0.14, 0.06));
  const cav = {
    ra: join(0.12, prism(F.ra, -0.74, 1, 0.3), cap([-1.3, 0.95, -0.36], [-1.3, 1.65, -0.36], 0.21), cap([-1.45, 0.45, -0.42], [-1.95, 0.22, -0.55], 0.2)),
    la: join(0.1, prism(F.la, -0.72, 1, 0.3), cap([1.55, 0.92, -0.36], [2.15, 1.04, -0.3], 0.13), cap([1.55, 0.52, -0.36], [2.15, 0.45, -0.3], 0.13)),
    rv: prism(F.rv, -0.82, 1, 0.22), lv: prism(F.lv, -0.82, 1, 0.22),
  };
  const body = (x, y, z) => { const d = O(x, y), R = 0.95, b = -1.15 + R - z, a = d + R; return max(hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - R, z); };
  const hole = (x, y, z) => min(cav.ra(x, y, z), cav.la(x, y, z), cav.rv(x, y, z), cav.lv(x, y, z));
  const f = (x, y, z) => { const h = hole(x, y, z), q = pap(x, y, z); return max(body(x, y, z), -max(h, -q)); };
  const col = (x, y, z) => {
    const d = -O(x, y), face = z > -0.014, list = [['ra', cav.ra(x, y, z), BLUE], ['rv', cav.rv(x, y, z), BLUE], ['la', cav.la(x, y, z), RED], ['lv', cav.lv(x, y, z), RED]];
    let h = 9, tint = 0; for (const [, v, c] of list) if (v < h) { h = v; tint = c; }
    const n = noise(x * 34 + z * 11, y * 34);
    if (pap(x, y, z) < 0.012) return C(plain ? 0xc67b70 : 0xb4524c).multiplyScalar(0.95 + 0.15 * n);
    if (!face && h < 0.03) return C(tint).multiplyScalar(0.92 + 0.14 * noise(x * 9 + z * 7, y * 9) - 0.1 * ss(0.3, 0.8, -z));
    if (face && h < 0.034) return C(tint).lerp(C(0xf2cabb), plain ? 0.5 : 0.22);
    if (face && d < 0.05) return C(0xecc6a0).multiplyScalar(0.94 + 0.14 * n);
    if (face) return C(plain ? 0xc4766c : 0xb04944).multiplyScalar(1 + 0.055 * sin(min(h, 0.6) * 48 + 9 * fbm(x * 4, y * 4)) + 0.2 * (noise(x * 62 + 9 * fbm(x * 3, y * 3), y * 18) - 0.5) + 0.12 * (fbm(x * 6, y * 6) - 0.5));
    const fat = exp(-(((x - 0.05 - 0.2 * y) / 0.09) ** 2));
    return C(plain ? 0xc27368 : 0xa53a36).lerp(C(0xe5c189), 0.7 * fat * ss(0.3, 0.7, noise(x * 9, y * 9))).multiplyScalar(0.9 + 0.2 * fbm(x * 2 + z * 2, y * 2));
  };
  blob(p, f, [-2.15, -2.55, -1.2], [2.15, 1.6, 0.01], 0.0145, vflesh({ roughness: 0.46 }), col);

  const bc = BLUE, rc = RED, W = 0.2;
  duct(p, [[-1.3, 1.34, -0.36], [-1.3, 1.95, -0.34], [-1.33, 2.45, -0.2], [-1.34, 2.85, 0.02]], 0.27, bc, { wall: W, ends: [false, true] });
  duct(p, [[-1.55, 0.45, -0.7], [-2.02, -0.25, -0.62], [-2.05, -1.2, -0.55], [-2.04, -1.85, -0.3], [-2.03, -2.25, 0.0]], 0.27, bc, { wall: W, ends: [false, true] });
  duct(p, [[0.1, 1.98, -0.3], [-0.5, 1.95, -0.8], [-1.4, 1.9, -0.86], [-2.15, 1.92, -0.55], [-2.55, 1.92, -0.1]], 0.21, bc, { wall: W, ends: [false, true] });
  duct(p, [[0.29, 1.08, -0.46], [0.05, 1.7, -0.56], [-0.28, 2.3, -0.56], [-0.12, 2.92, -0.6], [0.55, 3.04, -0.68], [1.08, 2.6, -0.88], [1.2, 1.7, -1.2], [1.18, 0.6, -1.4]], 0.33, rc, { wall: 0.24, ends: [false, false] });
  for (const [a, b, r] of [[[-0.2, 2.9, -0.6], [-0.42, 3.72, -0.35], 0.15], [[0.2, 3.1, -0.64], [0.2, 3.82, -0.38], 0.12], [[0.62, 3.02, -0.7], [0.92, 3.7, -0.42], 0.12]]) duct(p, [a, [(a[0] + b[0]) / 2 - 0.02, (a[1] + b[1]) / 2, a[2] + 0.04], b], r, rc, { wall: 0.3, ends: [false, true], m: 24 });
  duct(p, [[-0.32, 1.18, -0.16], [-0.3, 1.55, 0.02], [-0.1, 1.86, 0.0], [0.18, 2.03, -0.18]], 0.3, bc, { wall: 0.18, ends: [false, false] });
  duct(p, [[0.08, 2.0, -0.18], [0.75, 2.1, -0.24], [1.6, 1.88, -0.18], [2.2, 1.8, -0.05], [2.62, 1.8, 0.14]], 0.22, bc, { wall: W, ends: [false, true] });
  ball(p, 0.14, 2.01, -0.21, 0.26, 0.25, 0.25, flesh(bc));
  duct(p, [[1.78, 0.93, -0.36], [2.2, 1.06, -0.3], [2.55, 1.16, -0.1], [2.82, 1.2, 0.14]], 0.17, rc, { wall: 0.26, ends: [false, true] });
  duct(p, [[1.75, 0.52, -0.36], [2.2, 0.42, -0.3], [2.55, 0.34, -0.1], [2.82, 0.31, 0.14]], 0.17, rc, { wall: 0.26, ends: [false, true] });

  const leafMat = flesh(plain ? 0xf6ded0 : 0xf3e2cc, { roughness: 0.55, side: THREE.DoubleSide });
  // 판막 잎: 곡선을 따라 두께가 있는 막을 z 방향으로 펴서 만든다
  const leaf = (pts, z0, z1, t = 0.038) => {
    const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(24), up = [], dn = [];
    c.forEach((q, i) => { const d = c[min(i + 1, 24)].clone().sub(c[max(i - 1, 0)]).normalize(), w = t * (1 - 0.55 * i / 24); up.push([q.x - d.y * w, q.y + d.x * w]); dn.push([q.x + d.y * w, q.y - d.x * w]); });
    const s = new THREE.Shape([...up, ...dn.reverse()].map(q => new THREE.Vector2(...q)));
    mesh(p, new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelOffset: -0.01 }), leafMat, 0, 0, z0);
    tube(p, c.map(q => [q.x, q.y, z1 + 0.012]), 0.017, flesh(0xd9b9a0));
  };
  const cord = (a, b) => tube(p, [a, [(a[0] + b[0]) / 2 + 0.015, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b], 0.011, flesh(0xf7ebdc));
  const valve = (l, r, tipL, tipR, papA, papB) => {
    const mid = (l[0] + r[0]) / 2;
    if (systole) { leaf([l, [mix(l[0], mid, 0.5), l[1] + 0.05], [mid - 0.015, l[1] - 0.04]], -0.6, -0.06); leaf([r, [mix(r[0], mid, 0.5), r[1] + 0.05], [mid + 0.015, r[1] - 0.04]], -0.6, -0.06); leaf([[mid - 0.2, l[1] + 0.02], [mid, l[1] + 0.06], [mid + 0.2, l[1] + 0.02]], -0.72, -0.6); }
    else { leaf([l, [l[0] + 0.14, l[1] - 0.2], tipL], -0.6, -0.06); leaf([r, [r[0] - 0.12, r[1] - 0.2], tipR], -0.6, -0.06); leaf([[mid - 0.03, l[1] - 0.02], [mid, l[1] - 0.22], [mid + 0.03, l[1] - 0.42]], -0.74, -0.62); }
    const A = systole ? [mid - 0.05, l[1] - 0.04] : tipL, B = systole ? [mid + 0.05, r[1] - 0.04] : tipR;
    for (const z of [-0.12, -0.36, -0.55]) { cord([A[0], A[1], z], papA); cord([B[0], B[1], z], papB); }
  };
  valve([-1.45, 0.26], [-0.74, 0.26], [-1.24, -0.27], [-0.92, -0.27], [-1.19, -0.81, -0.38], [-0.56, -0.88, -0.48]);
  valve([0.6, 0.27], [1.2, 0.27], [0.76, -0.28], [1.05, -0.28], [0.67, -0.8, -0.54], [0.93, -0.82, -0.38]);
  for (const [a, b, y] of [[-0.55, -0.09, 0.8], [0.04, 0.52, 0.8]]) {
    const m = (a + b) / 2;
    if (systole) { leaf([[a + 0.01, y - 0.08], [a + 0.09, y + 0.1], [a + 0.11, y + 0.3]], -0.6, -0.08, 0.032); leaf([[b - 0.01, y - 0.08], [b - 0.09, y + 0.1], [b - 0.11, y + 0.3]], -0.6, -0.08, 0.032); }
    else { leaf([[a + 0.01, y + 0.17], [a + 0.09, y - 0.05], [m - 0.008, y + 0.04]], -0.6, -0.08, 0.032); leaf([[b - 0.01, y + 0.17], [b - 0.09, y - 0.05], [m + 0.008, y + 0.04]], -0.6, -0.08, 0.032); }
  }
  return { ra: [-1.2, 0.76, 0], rv: [-0.82, -0.62, 0], la: [1.28, 0.74, 0], lv: [0.68, -0.6, 0], vc: [-1.34, 2.6, 0.2], vc2: [-2.04, -1.75, 0], pa: [2.3, 1.8, 0.2], paTrunk: [-0.28, 1.58, 0.3], pv: [2.55, 1.16, 0.08], pv2: [2.55, 0.34, 0.08], ao: [0.55, 3.2, -0.4], valveL: [-1.09, systole ? 0.26 : -0.06, 0], valveR: [0.9, systole ? 0.27 : -0.06, 0], semiL: [-0.32, 0.82, 0], semiR: [0.28, 0.82, 0], wallL: [1.6, -0.6, 0], wallR: [-1.56, -0.62, 0], septum: [0.1, -0.7, 0], apex: [0.55, -2.3, 0] };
}

// ── 세 가지 혈관: 위쪽 끝은 가로로 자른 단면, 아래쪽은 앞을 갈라 속이 보인다
function sector(p, r0, r1, y0, y1, a0, a1, color, { stripe = null, squash = 1 } = {}) {
  const nA = 120, nY = 60, pos = [], col = [], ix = [], c = C(color);
  const add = (r, a, y, k) => { const q = c.clone().multiplyScalar(k); pos.push(r * sin(a), y, r * cos(a) * squash); col.push(q.r, q.g, q.b); return pos.length / 3 - 1; };
  const sheet = (fn, nu, nv, flip) => { const b = pos.length / 3; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) add(...fn(i / nu, j / nv)); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b + j * (nu + 1) + i, d = a + nu + 1; if (flip) ix.push(a, d, a + 1, a + 1, d, d + 1); else ix.push(a, a + 1, d, a + 1, d + 1, d); } };
  const k = (a, y) => stripe === 'ring' ? 1 + 0.16 * sin(y * 46 + 2 * sin(a * 3)) : stripe === 'long' ? 1 + 0.1 * sin(a * 40 + 2 * sin(y * 3)) : stripe === 'cell' ? 1 + 0.12 * (noise(a * r1 * 14, y * 6) - 0.5) : 1 + 0.07 * (noise(a * 20, y * 20) - 0.5);
  sheet((u, v) => { const a = mix(a0, a1, u), y = mix(y0, y1, v); return [r1, a, y, k(a, y)]; }, nA, nY, false);
  sheet((u, v) => { const a = mix(a0, a1, u), y = mix(y0, y1, v); return [r0, a, y, k(a, y) * 0.93]; }, nA, nY, true);
  sheet((u, v) => { const a = mix(a0, a1, u), r = mix(r0, r1, v); return [r, a, y1, 1.1]; }, nA, 2, true);
  sheet((u, v) => { const a = mix(a0, a1, u), r = mix(r0, r1, v); return [r, a, y0, 1.1]; }, nA, 2, false);
  if (a1 - a0 < T - 0.01) for (const [a, flip] of [[a0, false], [a1, true]]) sheet((u, v) => [mix(r0, r1, u), a, mix(y0, y1, v), 1.08], 2, nY, flip);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals();
  return mesh(p, g, vflesh({ side: THREE.DoubleSide, roughness: 0.5 }));
}
const LAYER = { out: 0xd99a7c, muscle: 0xc0504c, elastic: 0xf0cf86, in: 0xee9c94 };
// 겉에서부터 한 겹씩 벗겨 보이는 큰 혈관
function bigVessel(p, x, radii, { squash = 1, valve = false } = {}) {
  const g = grp(p, x, 0, 0), [R, r1, r2, r3, ri] = radii, open = [H * 0.95, T - H * 0.95];
  const layer = (r0, r, color, top, stripe) => { sector(g, r0, r, 2.6, 4.3, 0, T, color, { stripe, squash }); sector(g, r0, r, 0, 2.6, open[0], open[1], color, { stripe, squash }); };
  layer(r1, R, LAYER.out, 3.55, 'long'); layer(r2, r1, LAYER.muscle, 4.05, 'ring'); layer(r3, r2, LAYER.elastic, 4.45, 'long'); layer(ri, r3, LAYER.in, 4.85, 'cell');
  if (valve) for (const s of [-1, 1]) {
    const n = 40, m = 24, P = [], I = [];
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
      const u = i / n * 2 - 1, v = j / m, a0 = s * H + u * 1.22, wall = [ri * sin(a0), 0.62 + 0.55 * u * u, ri * cos(a0) * squash], tip = [s * 0.05, 1.62 - 0.06 * u * u, u * ri * 0.86 * squash];
      P.push(mix(wall[0], tip[0], v) - s * 0.0, mix(wall[1], tip[1], v) - 0.3 * sin(PI * v) * (1 - 0.6 * u * u), mix(wall[2], tip[2], v));
    }
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const q = j * (n + 1) + i; I.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); bg.setIndex(I); bg.computeVertexNormals();
    mesh(g, bg, flesh(0xf7d2c6, { side: THREE.DoubleSide }));
    tube(g, N(n + 1, i => { const k = m * (n + 1) + i; return [P[k * 3], P[k * 3 + 1], P[k * 3 + 2]]; }), 0.03, flesh(0xd9867c));
  }
  return g;
}
export function threeVessels(p) {
  bigVessel(p, -2.75, [1.18, 1.03, 0.93, 0.89, 0.84], { squash: 0.86, valve: true });
  bigVessel(p, 2.75, [1.18, 0.95, 0.56, 0.47, 0.38], {});
  const g = grp(p, 0.1, 0, 0), R = 0.25, ri = 0.19, H1 = 4.3;
  const cells = (x, y, z) => { const a = atan2(x, z); return vor(sin(a) * 0.5, y * 0.42, cos(a) * 0.5, 0.27); };
  const wall = (x, y, z) => { const r = hypot(x, z); const d = max(abs(r - (R + ri) / 2) - (R - ri) / 2, max(-y, y - H1)); return y < 2.6 ? max(d, min(z - 0.02, 1)) : d; };
  blob(g, wall, [-0.35, -0.02, -0.35], [0.35, H1 + 0.02, 0.35], 0.012, vflesh({ roughness: 0.45 }), (x, y, z) => cells(x, y, z) < 0.012 ? 0x9d4a48 : hypot(x, z) > R - 0.012 ? 0xee9c94 : 0xf5bcb2);
  for (const [a, y] of [[2.6, 0.55], [-2.2, 1.5], [3.14, 2.2], [0.3, 3.2], [-1.5, 3.9], [1.7, 4.0]]) { const m = ball(g, R * sin(a) * 0.98, y, R * cos(a) * 0.98, 0.07, 0.17, 0.07, flesh(0xa85a86)); m.rotation.y = a; m.scale.set(0.085, 0.19, 0.045); }
  return { vein: [-2.75, 3.3, 1.0], capillary: [0.1, 3.2, 0.25], artery: [2.75, 3.3, 1.15], valve: [-2.75, 1.5, 0.2], veinTop: [-2.75, 4.3, 0.85], arteryTop: [2.75, 4.3, 0.75], capTop: [0.1, 4.3, 0.22], veinWall: [-3.85, 1.6, 0], arteryWall: [3.6, 1.6, 0.2], veinLumen: [-2.75, 4.3, 0], arteryLumen: [2.75, 4.3, 0] };
}

// ── 혈구
const RBC = [[0, 0.085], [0.14, 0.095], [0.28, 0.15], [0.4, 0.195], [0.5, 0.17], [0.565, 0.09], [0.58, 0], [0.565, -0.09], [0.5, -0.17], [0.4, -0.195], [0.28, -0.15], [0.14, -0.095], [0, -0.085]].reverse();
export function rbc(p, x, y, z, s = 1, rot = [0, 0, 0]) { const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(...rot); lathe(g, RBC, flesh(0xc4302c, { roughness: 0.38 }), 0, 0, 0, 72); return g; }
export function rbcCut(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  mesh(g, new THREE.LatheGeometry(new THREE.SplineCurve(RBC.map(q => new THREE.Vector2(...q))).getPoints(60), 72, H, PI), flesh(0xc4302c, { side: THREE.DoubleSide, roughness: 0.38 }));
  const c = new THREE.SplineCurve(RBC.map(q => new THREE.Vector2(...q))).getPoints(60).map(v => [v.x, v.y]), shape = [...c, ...c.slice().reverse().map(([a, b]) => [-a, b])];
  mesh(g, new THREE.ShapeGeometry(new THREE.Shape(shape.map(q => new THREE.Vector2(...q)))), flesh(0xe4766c, { side: THREE.DoubleSide, roughness: 0.55 }), 0, 0, 0.004);
  tube(g, [...shape, shape[0]].map(([a, b]) => [a, b, 0.008]), 0.017, flesh(0x9c2320), { curve: 'catmullrom', n: 260 });
  return g;
}
export function wbc(p, x, y, z, r = 0.8, sd = 1, { cut = true } = {}) {
  const g = grp(p, x, y, z);
  const bumps = (a, b, c) => hypot(a, b, c) - r * (1 + 0.035 * sin(9 * a / r + sd) * sin(8 * b / r) * sin(10 * c / r + 2) + 0.03 * sin(5 * a / r - 4 * c / r + sd));
  const nuc = join(0.07, ell([-0.34 * r, 0.14 * r, 0.1 * r], [0.3 * r, 0.34 * r, 0.3 * r]), ell([0.12 * r, 0.32 * r, 0.06 * r], [0.29 * r, 0.24 * r, 0.27 * r]), ell([0.26 * r, -0.22 * r, 0.1 * r], [0.3 * r, 0.27 * r, 0.3 * r]), cap([-0.24 * r, 0.28 * r, 0.25 * r], [0.04 * r, 0.34 * r, 0.25 * r], 0.085 * r), cap([0.22 * r, 0.22 * r, 0.25 * r], [0.26 * r, -0.08 * r, 0.25 * r], 0.085 * r));
  const face = (a, b, c) => c - 0.28 * r;
  blob(g, cut ? (a, b, c) => max(bumps(a, b, c), face(a, b, c), -nuc(a, b, c)) : bumps, [-r * 1.15, -r * 1.15, -r * 1.15], [r * 1.15, r * 1.15, r * 1.15], r * 0.03, vflesh({ roughness: 0.55 }), (a, b, c) => { const grain = noise(a * 26 / r + c * 9, b * 26 / r); if (cut && face(a, b, c) > -0.03) return grain > 0.66 ? 0xc3a9cf : 0xe9e0ee; return C(0xe4ddea).multiplyScalar(0.94 + 0.12 * grain); });
  if (cut) blob(g, (a, b, c) => max(nuc(a, b, c), c - 0.3 * r), [-r, -r, -r * 0.5], [r, r, r * 0.45], r * 0.028, vflesh(), (a, b, c) => C(0x6e4796).multiplyScalar(0.82 + 0.4 * noise(a * 18 / r, b * 18 / r)));
  return g;
}
export function platelet(p, x, y, z, s = 0.2, sd = 1) {
  const g = grp(p, x, y, z); g.rotation.set(seed(sd) * 1.4 - 0.4, seed(sd + 2) * 3, seed(sd + 5) * 3);
  blob(g, (a, b, c) => { const an = atan2(b, a), k = 1 + 0.12 * sin(3 * an + sd) + 0.08 * sin(5 * an + 2 * sd) + 0.06 * sin(9 * an + sd); return (hypot(a / k, b / k, c * 2.1) - s) * 0.45; }, [-s * 1.6, -s * 1.6, -s * 0.7], [s * 1.6, s * 1.6, s * 0.7], s * 0.09, vflesh({ roughness: 0.5 }), (a, b, c) => C(noise(a * 22 + sd, b * 22) > 0.62 ? 0x8d5fa0 : 0xc79ac4).multiplyScalar(0.9 + 0.2 * noise(a * 40, b * 40)));
  return g;
}
// 혈관 한 토막(앞을 연 반원통) 속의 혈액
export function bloodStream(p) {
  const L = 4.2, R = 2.35;
  const wall = (r0, r1, color, len) => { const m = sector(p, r0, r1, -len, len, H * 1.02, T - H * 1.02, color, { stripe: 'cell' }); m.rotation.z = H; };
  wall(R + 0.22, R + 0.36, LAYER.out, L); wall(R + 0.08, R + 0.22, LAYER.muscle, L + 0.14); wall(R, R + 0.08, LAYER.in, L + 0.28);
  const pl = hush(mesh(p, new THREE.CylinderGeometry(R - 0.02, R - 0.02, L * 2 + 0.5, 90, 1, false, H * 1.02, T - H * 2.04), clear(0xf4d67a, 0.34, { side: THREE.FrontSide }))); pl.rotation.z = H; pl.visible = false;
  const back = hush(mesh(p, new THREE.PlaneGeometry(L * 2 + 0.5, R * 1.96), new THREE.MeshStandardMaterial({ color: 0xf7de98, roughness: 0.6 }), 0, 0, -0.95));
  const cells = [];
  let k = 0;
  for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) {
    const x = -3.9 + i * 0.98 + (j % 2) * 0.44 + (seed(k + 3) - 0.5) * 0.35, y = -1.75 + j * 0.87 + (seed(k + 8) - 0.5) * 0.3, z = -0.55 + seed(k + 11) * 1.0; k++;
    if (hypot(x + 1.45, y - 0.55) < 1.2 || hypot(x - 2.15, y + 0.6) < 1.2) continue;
    if (abs(x) > 3.9 || (j === 2 && i === 4) || (j === 0 && i === 2) || (j === 4 && i === 6)) continue;
    cells.push([x, y, z]); rbc(p, x, y, z, 0.78, [H - 0.5 + seed(k) * 1.2 - 0.4, seed(k + 1) * 0.8 - 0.4, seed(k + 2) * 1.6 - 0.8]);
  }
  wbc(p, -1.45, 0.55, 0.1, 0.86, 2); wbc(p, 2.15, -0.6, 0.1, 0.82, 7);
  const spots = [[0.05, -0.1], [0.55, -1.55], [-2.6, -1.0], [0.75, 1.25], [3.45, 0.75], [-3.4, 1.05], [-0.45, -1.3], [1.35, 0.35], [-0.2, 1.75], [3.0, -1.6]];
  spots.forEach(([x, y], i) => platelet(p, x, y, 0.55 + (i % 3) * 0.12, 0.17, i + 3));
  return { rbc: [cells[12][0], cells[12][1], cells[12][2] + 0.2], wbc: [-1.45, 0.55, 0.5], wbc2: [2.15, -0.6, 0.5], platelet: [0.05, -0.1, 0.6], platelet2: [0.75, 1.25, 0.6], plasma: [1.0, -1.2, -0.95], wall: [-3.4, R + 0.2, -0.2] };
}

// ── 작은창자 토막. open이면 앞 위를 열어 안쪽을 보인다
export function gut(p, { L = 3.2, R = 1.35, folds = true, x0 = -1.6 } = {}) {
  const fold = (x, a) => folds ? 0.4 * pow(0.5 + 0.5 * cos(T * x / 0.74 + 0.55 * sin(2 * a) + 0.3 * sin(5 * a + x)), 2.6) : 0;
  const rin = (x, a) => R - 0.27 - fold(x, a);
  const hole = (x, y, z) => min(x - x0, z + 0.02, y + 0.5);
  const f = (x, y, z) => { const r = hypot(y, z), a = atan2(y, z); let d = max(r - R, (rin(x, a) - r) * 0.55, abs(x) - L); return max(d, hole(x, y, z)); };
  blob(p, f, [-L - 0.05, -R - 0.05, -R - 0.05], [L + 0.05, R + 0.05, R + 0.05], 0.019, vflesh({ roughness: 0.48 }), (x, y, z) => {
    const r = hypot(y, z), a = atan2(y, z), d = R - r, cutFace = abs(x) > L - 0.02 || (abs(hole(x, y, z)) < 0.02);
    if (d < 0.022 && !cutFace) return C(0xe9a58f).multiplyScalar(0.94 + 0.14 * noise(x * 14, a * 14));
    if (cutFace) { if (d < 0.04) return 0xf0bfa6; if (d < 0.1) return C(0xbd544c).multiplyScalar(1 + 0.16 * sin(a * 90)); if (d < 0.17) return C(0xcd6a5c).multiplyScalar(1 + 0.16 * sin(x * 90)); if (r > rin(x, a) + 0.085) return C(0xf6d9ae).multiplyScalar(0.92 + 0.16 * noise(y * 60, z * 60 + x * 60)); return 0xe57f76; }
    return C(0xe77d74).multiplyScalar(0.86 + 0.5 * fold(x, a) + 0.1 * noise(x * 40, a * 40));
  });
  if (folds) {
    const geo = new THREE.CapsuleGeometry(0.018, 0.075, 3, 8), mat = flesh(0xf0968a, { roughness: 0.55 }), list = [], up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < 26000; i++) {
      const x = -L + 0.05 + seed(i * 1.31) * (2 * L - 0.1), a = seed(i * 2.77 + 5) * T - PI, r = rin(x, a), y = r * sin(a), z = r * cos(a);
      if (hole(x, y, z) > -0.03 && x > x0) continue; if (x < x0 - 0.05) continue;
      const e = 0.01, dr = (rin(x + e, a) - rin(x - e, a)) / (2 * e), da = (rin(x, a + e) - rin(x, a - e)) / (2 * e) / r;
      const nIn = new THREE.Vector3(dr, -sin(a) + da * cos(a), -cos(a) - da * sin(a)).normalize(); list.push([new THREE.Vector3(x, y, z), nIn]);
    }
    const im = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color();
    list.forEach(([q, n], i) => { o.position.copy(q).addScaledVector(n, 0.035); o.quaternion.setFromUnitVectors(up, n); o.scale.setScalar(0.8 + 0.45 * seed(i)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.setScalar(0.9 + 0.18 * seed(i + 3))); });
    p.add(im);
  }
  return { fold: [0.37, -0.35, -0.75], wall: [1.4, -R + 0.15, 0.55], outer: [x0 - 0.7, 0.4, R], lumen: [1.0, -0.1, -0.2], end: [L, 0, 0] };
}

// ── 융털 하나: 앞 절반을 잘라 속을 본다
const VH = 4.2;
function villusShape(x, y, z, r = 1.12) { const t = cl(y / VH), rr = r * (1.04 - 0.1 * t + 0.035 * sin(y * 2.4)); return hypot(x, max(0, y - VH), z, max(0, -0.6 - y)) - rr; }
export function villus(p, { open = true, s = 1, x = 0, z = 0, base = true } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const th = 0.3;
  if (!open) {
    blob(g, (a, b, c) => max(villusShape(a, b, c), -0.45 - b) - 0.012 * ss(0, 0.045, vor(a, b, c, 0.23)), [-1.35, -0.5, -1.35], [1.35, 5.5, 1.35], 0.026, vflesh({ roughness: 0.55 }), (a, b, c) => vor(a, b, c, 0.23) < 0.016 ? 0xc8635c : C(0xee9d92).multiplyScalar(0.94 + 0.1 * noise(a * 9 + c * 9, b * 9)));
    return { top: [x, (VH + 1.1) * s, z] };
  }
  blob(g, (a, b, c) => max(villusShape(a, b, c), -villusShape(a, b, c) - th, c, -0.02 - b), [-1.35, -0.05, -1.35], [1.35, 5.5, 0.05], 0.022, vflesh({ roughness: 0.55 }), (a, b, c) => {
    const d = -villusShape(a, b, c);
    if (c > -0.02) return d < 0.05 ? 0xd9716a : d > th - 0.045 ? 0xe89a8e : 0xf6c3b6;
    if (d > th / 2) return C(0xf8d5c9).multiplyScalar(0.93 + 0.12 * noise(a * 7 + c * 5, b * 7));
    return vor(a, b, c, 0.23) < 0.016 ? 0xc8635c : 0xee9d92;
  });
  const path = [...N(14, i => ({ q: [-1.09 * (1.04 - 0.1 * (i / 13) * 0.96), 0.12 + i * (VH - 0.12) / 13], n: [-1, 0] })), ...N(15, i => { const a = PI - (i + 0.5) * PI / 15; return { q: [cos(a) * 1.02, VH + sin(a) * 1.02], n: [cos(a), sin(a)] }; }), ...N(14, i => ({ q: [1.09 * (1.04 - 0.1 * ((13 - i) / 13) * 0.96), VH - i * (VH - 0.12) / 13], n: [1, 0] }))];
  path.forEach(({ q, n }, i) => {
    const rz = atan2(n[1], n[0]), cx = q[0] - n[0] * 0.1, cy = q[1] - n[1] * 0.1, pale = i % 2 ? 0xf2a89c : 0xef9b90;
    const cell = box(g, 0.29, 0.2, 0.13, flesh(pale, { roughness: 0.5 }), cx, cy, 0.0, 0.055); cell.rotation.z = rz;
    ball(g, cx - n[0] * 0.04, cy - n[1] * 0.04, 0.072, 0.062, 0.05, 0.02, flesh(0x8c4a80)).rotation.z = rz;
    for (let k = -2; k <= 2; k++) line(g, [cx + n[0] * 0.14 - n[1] * k * 0.037, cy + n[1] * 0.14 + n[0] * k * 0.037, 0.02], [cx + n[0] * 0.21 - n[1] * k * 0.037, cy + n[1] * 0.21 + n[0] * k * 0.037, 0.02], flesh(0xd9766e), 0.011);
  });
  // 암죽관: 가운데의 굵은 관 하나, 위 끝이 막혀 있다
  const lac = join(0.1, cap([0, -0.9, -0.22], [0, 2.0, -0.2], 0.23, 0.22), cap([0, 2.0, -0.2], [0.02, 3.85, -0.2], 0.22, 0.27));
  blob(g, (a, b, c) => lac(a, b, c) + 0.012 * sin(b * 11) * sin(a * 13 + 1), [-0.45, -1.2, -0.6], [0.45, 4.3, 0.2], 0.022, vflesh({ roughness: 0.3 }), (a, b) => C(0xf3dd7c).multiplyScalar(0.94 + 0.12 * noise(a * 12, b * 12)));
  // 모세 혈관 그물: 양쪽의 굵은 가닥과 그 사이를 잇는 가는 가지
  const red = flesh(0xc22f2c, { roughness: 0.35 }), blue = flesh(0x55549b, { roughness: 0.35 }), R = y => 0.6 + 0.02 * sin(y * 3);
  for (const k of [-1, 1]) pipe(g, [[k * 0.34, -0.95, -0.15], [k * 0.55, -0.1, -0.12], [k * 0.66, 0.9, -0.1], [k * 0.6, 2.0, -0.14], [k * 0.67, 3.0, -0.1], [k * 0.58, 3.95, -0.14], [k * 0.3, 4.55, -0.2]], 0.075, k < 0 ? red : blue);
  pipe(g, [[-0.3, 4.55, -0.2], [0, 4.72, -0.2], [0.3, 4.55, -0.2]], 0.07, red);
  for (let h = 0; h < 4; h++) for (const dir of [-1, 1]) pipe(g, N(46, i => { const t = i / 45, y = 0.2 + t * 4.05, a = dir * (t * T * 1.55 + h * H) + (dir > 0 ? 0.4 : 0), taper = y > VH ? sqrt(max(0.1, 1 - (y - VH) ** 2)) : 1, r = R(y) * taper; return [r * cos(a) + 0.05 * sin(17 * t + h * 2.3), y + 0.07 * sin(23 * t + h * 1.7 + dir), -0.2 + r * sin(a) * 0.72]; }), 0.023 + 0.006 * (h % 2), h % 2 ? flesh(0x93417a, { roughness: 0.35 }) : red, { m: 8, ends: false, n: 200 });
  if (base) {
    for (const [a, b, c, d] of [[-3, -0.29, 3, 0xee9d92], [-3, -0.62, 3, 0xf6d9ae], [-3, -1.3, 3, 0xf3cc9c]]) box(g, 3.5, d === 0xee9d92 ? 0.25 : d === 0xf6d9ae ? 0.4 : 0.95, 1.0, matte(d, { roughness: 0.75 }), 0, d === 0xee9d92 ? -0.14 : d === 0xf6d9ae ? -0.46 : -1.14, -0.55, 0.05);
    for (let i = -7; i <= 7; i++) { if (abs(i) < 5) continue; box(g, 0.2, 0.34, 0.13, flesh(i % 2 ? 0xf2a89c : 0xef9b90), i * 0.232, -0.16, 0.0, 0.05); ball(g, i * 0.232, -0.2, 0.072, 0.05, 0.062, 0.02, flesh(0x8c4a80)); }
    duct(g, [[-1.85, -0.92, 0.0], [-0.9, -0.88, 0.02], [-0.4, -0.75, -0.05], [-0.34, -0.55, -0.15]], 0.14, 0xc22f2c, { ends: [true, false], m: 20 });
    duct(g, [[0.34, -0.55, -0.15], [0.4, -0.75, -0.05], [0.9, -0.88, 0.02], [1.85, -0.92, 0.0]], 0.14, 0x55549b, { ends: [false, true], m: 20 });
    duct(g, [[0, -0.8, -0.2], [0.05, -1.22, 0.02], [0.8, -1.38, 0.05], [1.85, -1.38, 0.0]], 0.17, 0xecd36a, { ends: [false, true], m: 20 });
  }
  return { surface: [x - 1.15 * s, 2.7 * s, z + 0.1], capillary: [x + 0.64 * s, 2.55 * s, z], lacteal: [x, 2.0 * s, z], lactealTop: [x, 3.85 * s, z], cell: [x - 1.02 * s, 1.3 * s, z + 0.1], artery: [x - 1.6 * s, -0.92 * s, z + 0.1], vein: [x + 1.6 * s, -0.92 * s, z + 0.1], lymph: [x + 1.6 * s, -1.38 * s, z + 0.1], top: [x, 5.3 * s, z] };
}

// ── 콩팥 세로 단면. 오목한 쪽이 보는 사람의 오른쪽
const KO = [[0.15, 3.05], [1.2, 2.65], [1.75, 1.85], [1.6, 1.1], [0.95, 0.65], [0.72, 0], [0.95, -0.65], [1.6, -1.1], [1.75, -1.85], [1.2, -2.65], [0.15, -3.05], [-1.0, -2.75], [-1.8, -1.75], [-2.08, 0], [-1.8, 1.75], [-1.0, 2.75]];
export function kidneyCut(p) {
  const O = poly2(KO, { pad: 0.3 }), Hx = 0.55;
  blob(p, (x, y, z) => { const R = 1.0, a = O(x, y) + R, b = -1.05 + R - z; return max(hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - R, z + 0.02); }, [-2.2, -3.15, -1.1], [1.9, 3.15, 0], 0.03, vflesh({ roughness: 0.42 }), (x, y, z) => C(0x93423a).multiplyScalar(0.9 + 0.2 * fbm(x * 2 + z * 2, y * 2)));
  const rOut = a => { let r = 0.3; while (r < 4 && O(Hx + r * cos(a), r * sin(a)) < 0) r += 0.01; return r; };
  const angs = [58, 92, 128, 164, 200, 236, 270, 304].map(d => d * PI / 180);
  const W = 1024, Hh = 1600, X0 = -2.2, Y0 = -3.2, S = 250;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh; const c = cv.getContext('2d'), px = (x, y) => [(x - X0) * S, Hh - (y - Y0) * S];
  const path = (pts, close = true) => { c.beginPath(); pts.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...px(...q))); if (close) c.closePath(); };
  c.fillStyle = '#c0655a'; c.fillRect(0, 0, W, Hh);
  for (let i = 0; i < 9000; i++) { const x = X0 + seed(i) * 4.1, y = Y0 + seed(i + 9001) * 6.4, q = px(x, y); c.fillStyle = i % 5 === 0 ? 'rgba(122,30,34,.55)' : 'rgba(240,170,150,.3)'; c.beginPath(); c.arc(...q, i % 5 === 0 ? 4.6 : 3, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(150,50,45,.35)'; c.lineWidth = 2.5; for (let i = 0; i < 230; i++) { const a = 0.75 + seed(i + 3) * 4.75, r = rOut(a); c.beginPath(); c.moveTo(...px(Hx + cos(a) * r * 0.72, sin(a) * r * 0.72)); c.lineTo(...px(Hx + cos(a) * r * (0.86 + 0.1 * seed(i)), sin(a) * r * (0.86 + 0.1 * seed(i)))); c.stroke(); }
  // 겉질의 바깥 테두리(막)
  c.lineJoin = 'round'; path(O.pts.map(q => [q[0], q[1]])); c.strokeStyle = '#e8c2a4'; c.lineWidth = 26; c.stroke(); c.strokeStyle = '#8a3a33'; c.lineWidth = 7; c.stroke();
  const tips = [];
  angs.forEach((a, i) => {
    const w = i === 0 || i === 7 ? 0.22 : 0.265, base = N(17, k => { const b = a + (k / 16 - 0.5) * w * 2, r = rOut(b) * (0.735 - 0.05 * pow(abs(k / 8 - 1), 4)); return [Hx + cos(b) * r, sin(b) * r]; });
    const rt = rOut(a) * 0.42, tip = [Hx + cos(a) * rt, sin(a) * rt]; tips.push(tip);
    const side = d => [tip[0] + cos(a + d * H) * 0.085, tip[1] + sin(a + d * H) * 0.085];
    path([side(-1), ...base, side(1)]); const g = c.createRadialGradient(...px(...tip), 10, ...px(...tip), 1.25 * S); g.addColorStop(0, '#e09a86'); g.addColorStop(0.35, '#a83f40'); g.addColorStop(1, '#8d2d35'); c.fillStyle = g; c.fill();
    c.save(); c.clip(); for (let k = 0; k <= 22; k++) { const b = base[0], e = base[16], t = k / 22, m = base[Math.round(t * 16)]; c.strokeStyle = k % 2 ? 'rgba(244,190,165,.75)' : 'rgba(90,18,30,.5)'; c.lineWidth = k % 2 ? 5 : 3.5; path([[tip[0] + (side(t < 0.5 ? -1 : 1)[0] - tip[0]) * abs(t * 2 - 1) * 0.7, tip[1] + (side(t < 0.5 ? -1 : 1)[1] - tip[1]) * abs(t * 2 - 1) * 0.7], m], false); c.stroke(); } c.restore();
    path([side(-1), ...base, side(1)]); c.strokeStyle = 'rgba(110,30,34,.8)'; c.lineWidth = 4; c.stroke();
  });
  // 콩팥 깔때기 둘레의 지방
  const sinus = [[0.95, 0.75], [0.3, 1.2], [-0.35, 0.95], [-0.55, 0.35], [-0.6, -0.35], [-0.35, -0.95], [0.3, -1.2], [0.95, -0.75], [1.1, 0]];
  path(sinus); c.fillStyle = '#efd49a'; c.fill(); c.save(); c.clip(); for (let i = 0; i < 700; i++) { c.fillStyle = i % 2 ? 'rgba(255,240,200,.7)' : 'rgba(205,160,90,.35)'; c.beginPath(); c.arc(...px(-0.7 + seed(i + 5) * 1.9, -1.25 + seed(i + 800) * 2.5), 9, 0, 7); c.fill(); } c.restore();
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const geo = new THREE.ShapeGeometry(new THREE.Shape(O.pts.map(q => new THREE.Vector2(...q)))), uv = geo.attributes.uv, a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) uv.setXY(i, (a.getX(i) - X0) * S / W, (a.getY(i) - Y0) * S / Hh);
  mesh(p, geo, new THREE.MeshStandardMaterial({ map: tx, roughness: 0.55 }), 0, 0, 0.002);
  tube(p, [...O.pts, O.pts[0], O.pts[1]].map(q => [q[0], q[1], 0]), 0.035, flesh(0xb76a58), { curve: 'catmullrom', n: 500 });
  // 콩팥잔과 깔때기(오줌이 모이는 곳) → 오줌관
  const yel = 0xf0c95a;
  const join2 = [0.42, 0.62, 0.0, -0.5, -0.62];
  const calyx = tips.map((t, i) => { const up = t[1] > 0.5 ? 0.55 : t[1] < -0.5 ? -0.55 : 0; return [t, [0.1 + 0.3 * abs(up), up]]; });
  const solid = join(0.14, ell([0.55, -0.02, 0], [0.45, 0.6, 0.2]), chain([[0.55, -0.1, 0, 0.3], [0.85, -0.55, 0, 0.19], [1.05, -1.2, 0, 0.13]], 0.1), ...[[0.05, 0.55], [-0.12, 0], [0.05, -0.55]].map(([x, y]) => cap([0.5, y * 0.35, 0], [x, y, 0], 0.22, 0.14)), ...calyx.map(([t, m]) => chain([[m[0] - 0.05, m[1], 0, 0.11], [mix(m[0], t[0], 0.65), mix(m[1], t[1], 0.65), 0, 0.075], [t[0] - 0.0, t[1], 0, 0.125]], 0.04)));
  blob(p, (x, y, z) => max(solid(x, y, z), -z - 0.02, z - 0.23), [-1.3, -1.45, -0.04], [1.3, 1.45, 0.26], 0.018, vflesh({ roughness: 0.4 }), (x, y) => C(yel).multiplyScalar(0.95 + 0.1 * noise(x * 14, y * 14)));
  duct(p, [[1.04, -1.14, 0.04], [1.18, -1.9, 0.06], [1.2, -2.7, 0.08], [1.22, -3.55, 0.16]], 0.15, yel, { wall: 0.34, ends: [false, true] });
  const art = flesh(0xc4302c), vein = flesh(0x3f62ac);
  duct(p, [[2.9, 0.55, 0.22], [2.1, 0.5, 0.2], [1.35, 0.42, 0.2], [0.95, 0.38, 0.14]], 0.17, 0xc4302c, { ends: [true, false], wall: 0.34 });
  duct(p, [[2.9, 0.08, 0.3], [2.1, 0.06, 0.34], [1.35, 0.08, 0.3], [0.95, 0.12, 0.2]], 0.23, 0x3f62ac, { ends: [true, false], wall: 0.22 });
  const branch = (from, to, via, r, mat) => pipe(p, [from, [via[0], via[1], 0.05], [to[0], to[1], 0.035]], t => r * (1 - 0.6 * t), mat, { m: 10 });
  const between = N(7, i => { const b = (angs[i] + angs[i + 1]) / 2, r = rOut(b) * 0.7; return [Hx + cos(b) * r, sin(b) * r]; });
  between.forEach((e, i) => {
    const top = i < 3, mid = i === 3;
    const via = [mix(0.6, e[0], 0.5), mix(top ? 0.8 : mid ? 0.25 : -0.55, e[1], 0.45)];
    branch([1.0, top ? 0.42 : 0.32, 0.14], e, via, 0.085, art); branch([1.0, 0.1, 0.2], [e[0] - 0.02, e[1] - 0.09], [via[0] - 0.02, via[1] - 0.13], 0.1, vein);
    const b = atan2(e[1], e[0] - Hx);
    for (const d of [-1, 1]) { const q = b + d * 0.2, r = rOut(q) * 0.785; pipe(p, [[e[0], e[1], 0.035], [Hx + cos(b + d * 0.08) * rOut(b) * 0.775, sin(b + d * 0.08) * rOut(b) * 0.775, 0.035], [Hx + cos(q) * r, sin(q) * r, 0.02]], 0.022, art, { m: 6 }); }
  });
  const q = (ang, k) => [Hx + cos(ang) * rOut(ang) * k, sin(ang) * rOut(ang) * k, 0.05];
  return { cortex: q(146 * PI / 180, 0.86), medulla: q(angs[3], 0.6), column: q((angs[2] + angs[3]) / 2, 0.55), pelvis: [0.55, -0.15, 0.14], ureter: [1.2, -2.4, 0.2], artery: [2.4, 0.52, 0.4], vein: [2.4, 0.07, 0.55] };
}

// ── 네프론: 사구체(왼쪽 위), 보먼주머니, 세뇨관, 세뇨관을 감싼 모세 혈관, 집합관
export function nephron(p) {
  const G = [-2.7, 2.0, 0], tan = 0xecc69a, red = 0xc22f2c, vio = 0x5a55a0;
  const rm = flesh(red, { roughness: 0.35 });
  // 사구체: 들어온 혈관이 여러 갈래 고리로 뭉쳤다가 다시 하나로
  for (let k = 0; k < 6; k++) {
    const a0 = k * 1.13 + 0.4, b0 = k * 2.4;
    pipe(p, N(11, i => { const t = i / 10, rr = 0.55 * sin(PI * t) ** 0.6, a = a0 + 2.6 * sin(t * 7 + b0), e = 1.35 * sin(t * 9.5 + k * 1.7); return [G[0] - 0.52 * (1 - t) * (t < 0.12 ? 1 : 0) - 0.3 + 0.3 * sin(PI * t) + rr * cos(a) * cos(e), G[1] + rr * sin(e) + 0.09 * (1 - 2 * t), G[2] + rr * sin(a) * cos(e)]; }), 0.082, rm, { m: 10, n: 90, ends: false });
  }
  ball(p, G[0] - 0.36, G[1], 0, 0.17, 0.2, 0.17, rm);
  const cup = (x, y, z) => { const a = x - G[0], b = y - G[1], c = z - G[2], r = hypot(a, b, c); const shell = abs(r - 0.93) - 0.075, mouth = a < 0 ? 0.5 - hypot(b, c) : -9, rightGap = a > 0 ? 0.22 - hypot(b + 0.12, c) : -9; return max(shell, c - 0.06, mouth, rightGap); };
  blob(p, cup, [G[0] - 1.05, G[1] - 1.05, -1.05], [G[0] + 1.05, G[1] + 1.05, 0.1], 0.02, vflesh({ roughness: 0.45 }), (x, y, z) => z > 0.03 ? 0xc98f62 : hypot(x - G[0], y - G[1], z) > 0.93 ? tan : 0xf7e2c6);
  duct(p, [[-4.9, 3.55, 0.1], [-4.3, 3.0, 0.05], [-3.8, 2.3, 0], [-3.2, 2.12, 0], [-3.0, 2.05, 0]], 0.2, red, { ends: [true, false], wall: 0.3 });
  duct(p, [[-3.02, 1.9, 0.0], [-3.35, 1.7, 0], [-3.85, 1.45, 0.05], [-3.9, 0.7, 0.1], [-3.0, 0.35, 0.2], [-1.9, 0.55, 0.3], [-1.15, 0.9, 0.35]], 0.125, red, { ends: [false, false], wall: 0.3, m: 20 });
  const P = [[-1.8, 1.88, 0], [-1.45, 1.85, 0], [-1.05, 2.45, 0.15], [-0.55, 2.2, -0.15], [-0.95, 1.6, 0], [-0.45, 1.2, 0.2], [-0.05, 1.7, -0.1], [0.2, 2.35, 0.05], [0.55, 1.9, 0.2], [0.15, 1.2, -0.05], [-0.4, 0.65, 0], [-0.55, -0.2, 0], [-0.55, -1.6, 0], [-0.52, -2.9, 0], [-0.15, -3.35, 0], [0.22, -2.9, 0], [0.25, -1.6, 0], [0.28, -0.2, 0], [0.45, 0.65, 0], [1.0, 0.95, 0.15], [0.75, 1.55, -0.1], [1.05, 2.3, 0.1], [1.55, 2.05, -0.1], [1.35, 1.45, 0.15], [1.9, 1.3, 0], [2.3, 1.75, 0], [2.6, 1.85, 0]];
  pipe(p, P, t => t > 0.34 && t < 0.6 ? 0.13 : 0.2, flesh(tan, { roughness: 0.5 }), { n: 700, m: 24 });
  duct(p, [[2.68, 3.0, 0], [2.7, 1.8, 0], [2.72, 0, 0], [2.74, -2.0, 0], [2.76, -3.45, 0.06]], 0.3, 0xe0ac72, { ends: [true, true], wall: 0.3 });
  // 세뇨관을 감싼 모세 혈관: 관을 따라 감아 오른다
  const curve = new THREE.CatmullRomCurve3(P.map(V), false, 'centripetal'), len = curve.getLength(), up = new THREE.Vector3(0, 0, 1);
  const colAt = t => C(red).lerp(C(vio), ss(0.25, 0.85, t));
  for (const [phase, turns] of [[0, 2.1], [PI, 2.1]]) {
    const M = 1100, pts = N(M + 1, i => { const t = 0.04 + 0.9 * i / M, o = curve.getPointAt(t), d = curve.getTangentAt(t), n1 = d.clone().cross(up).normalize(), n2 = d.clone().cross(n1), a = phase + t * len * turns * 2.2 * (phase ? -1 : 1), r = (t > 0.34 && t < 0.6 ? 0.17 : 0.245); return o.addScaledVector(n1, r * cos(a)).addScaledVector(n2, r * sin(a)); });
    for (let k = 0; k < 11; k++) { const a = Math.round(k * M / 11), b = Math.round((k + 1) * M / 11); tube(p, pts.slice(a, b + 1), 0.045, flesh(colAt((k + 0.5) / 11), { roughness: 0.35 }), { n: (b - a) * 2 }); }
  }
  for (let i = 0; i < 12; i++) { const t = 0.36 + i * 0.022, o = curve.getPointAt(t); if (o.x > -0.2) continue; }
  for (const y of [-0.4, -1.2, -2.0, -2.7]) pipe(p, [[-0.73, y + 0.15, 0.05], [-0.15, y, 0.22], [0.45, y - 0.15, 0.05]], 0.038, flesh(y > -1.5 ? 0x9a3f68 : 0x80427e), { m: 8, ends: false });
  pipe(p, [[-1.15, 0.9, 0.35], [-1.25, 1.35, 0.3], [-1.5, 1.7, 0.1]], 0.085, rm);
  pipe(p, [[-1.15, 0.9, 0.35], [-0.6, 0.75, 0.3], [-0.55, 0.3, 0.2]], 0.065, rm);
  duct(p, [[1.65, 1.2, 0.3], [1.5, 0.4, 0.4], [0.9, -0.4, 0.4], [-0.1, -0.7, 0.45], [-1.4, -0.95, 0.35], [-3.0, -1.35, 0.15], [-4.9, -1.45, 0.1]], t => 0.11 + 0.13 * t, vio, { ends: [false, true], wall: 0.26 });
  return { glomerulus: [G[0], G[1] + 0.2, 0.45], capsule: [G[0] + 0.1, G[1] - 0.93, 0.05], bowman: [G[0] + 0.62, G[1] + 0.55, 0], tubule: [0.2, 2.35, 0.25], tubule2: [1.05, 2.3, 0.25], loop: [-0.15, -3.35, 0.2], peri: [0.28, -1.2, 0.3], peri2: [-0.95, 1.6, 0.3], duct: [2.74, -1.6, 0.3], inArt: [-4.4, 3.1, 0.2], outArt: [-3.87, 0.9, 0.25], outVein: [-4.2, -1.45, 0.3], ductEnd: [2.76, -3.45, 0.3] };
}

// ── 폐포 송이와 모세 혈관 그물
export function alveoli(p) {
  const S = [[-0.35, 0.55, 0.1, 0.72], [0.72, 0.75, -0.1, 0.68], [1.6, 0.25, 0.15, 0.66], [0.45, -0.15, 0.55, 0.7], [1.3, -0.85, 0.2, 0.68], [0.2, -1.1, 0.1, 0.72], [-0.65, -0.55, 0.35, 0.62], [0.75, 0.2, -0.65, 0.75], [1.75, -0.25, -0.35, 0.55], [-0.1, -0.2, -0.45, 0.7], [1.45, 0.95, -0.25, 0.5], [0.0, 1.25, -0.2, 0.52]];
  const spheres = join(0.09, ...S.map(([x, y, z, r]) => ell([x, y, z], [r, r, r])));
  const f = join(0.14, spheres, chain([[-1.45, 0.85, 0.05, 0.27], [-0.8, 0.55, 0.05, 0.3]], 0.05));
  const lo = [-1.8, -2.0, -1.55], hi = [2.5, 1.95, 1.4];
  blob(p, (x, y, z) => max(f(x, y, z), -1.45 - x), lo, hi, 0.028, vflesh({ roughness: 0.42 }), (x, y, z) => C(0xf2b0a8).multiplyScalar(0.93 + 0.14 * noise(x * 6 + z * 4, y * 6)));
  const mixc = x => { const t = ss(-0.1, 1.15, x), c = C(0x50539f).lerp(C(0xc92f30), t); return c; };
  capNet(p, (x, y, z) => max(spheres(x, y, z), -0.5 - x), lo, hi, { s: 0.022, cell: 0.34, w: 0.032, lift: 0.028, r: 0.034, color: (x, y) => mixc(x + 0.15 * y) });
  duct(p, [[-3.4, 1.9, 0], [-2.6, 1.55, 0.02], [-1.9, 1.1, 0.04], [-1.35, 0.82, 0.05]], 0.3, 0xe7a394, { wall: 0.3, ends: [true, false], inner: 0xb5685f });
  for (let i = 0; i < 9; i++) { const t = i / 9, x = -3.25 + t * 1.75, y = 1.83 - t * 0.9 - 0.06 * sin(t * PI), r = torus(p, 0.31, 0.026, flesh(0xf3c6b4), x, y, 0.02); r.rotation.set(0, H, 0); r.rotation.order = 'ZYX'; r.rotation.z = -0.55; }
  duct(p, [[-3.4, 0.55, 0.55], [-2.4, 0.3, 0.7], [-1.3, -0.15, 0.85], [-0.6, -0.55, 0.95], [-0.2, -0.75, 0.85]], t => 0.19 - 0.06 * t, 0x50539f, { ends: [true, false] });
  pipe(p, [[-0.9, -0.35, 0.92], [-0.7, 0.2, 0.9], [-0.35, 0.65, 0.82]], 0.08, flesh(0x5c569c));
  duct(p, [[3.55, -1.25, 0.2], [2.9, -0.95, 0.35], [2.2, -0.75, 0.5], [1.65, -0.85, 0.75]], t => 0.2 - 0.07 * (t), 0xc92f30, { ends: [true, false] });
  pipe(p, [[2.2, -0.75, 0.5], [2.2, -0.15, 0.5], [1.9, 0.4, 0.65]], 0.09, flesh(0xc92f30));
  return { bronchiole: [-2.7, 1.6, 0.3], alveolus: [-0.3, 0.6, 0.85], alveolus2: [1.6, 0.3, 0.85], capillary: [1.25, -0.85, 0.9], inBlood: [-3.0, 0.5, 0.75], outBlood: [3.1, -1.05, 0.5] };
}

// ── 몸속 기관(키 10 좌표). B = s51-u04 부품
const soft = (color, o = {}) => flesh(color, o);
export function coils(p) {
  const pts = [[0.26, 5.36, 0.3]], rows = 7;
  for (let r = 0; r < rows; r++) { const y = 5.33 - r * 0.104, w = r === 0 ? 0.36 : r === rows - 1 ? 0.28 : 0.45, d = r % 2 ? 1 : -1; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([-d * w + d * 2 * w * t + 0.02 * sin(r * 3 + i), y + 0.04 * sin(t * PI * 3 + r), 0.24 + 0.14 * sin(t * PI * 4 + r * 1.9) * (i % 10 ? 1 : 0)]); } }
  pts.push([-0.46, 4.74, 0.24], [-0.57, 4.82, 0.16]);
  pipe(p, pts, 0.057, soft(0xe9998a), { n: 1400, m: 18 });
}
export function diaphragmDome(p, { y = 5.62, k = 0.46 } = {}) {
  const h = (x, z) => y + k * sqrt(max(0, 1 - (x / 1.02) ** 2 - (z / 0.66) ** 2)) - 0.07 * exp(-((x / 0.22) ** 2));
  blob(p, (x, yy, z) => max((abs(yy - h(x, z)) - 0.035) * 0.5, hypot(x / 0.95, z / 0.56) - 1), [-1.05, y - 0.15, -0.65], [1.05, y + k + 0.1, 0.65], 0.016, vflesh(), (x, yy, z) => C(0xb9584c).multiplyScalar(0.9 + 0.22 * (0.5 + 0.5 * sin(atan2(z, x) * 60)) * ss(0.25, 0.6, hypot(x, z))));
}
export function greatVessels(p, y0 = 5.0, y1 = 7.1, z = -0.2) {
  pipe(p, [[0.09, y1, z], [0.09, 6.2, z], [0.09, y0, z]], 0.07, soft(0xc4302c));
  pipe(p, [[-0.09, y1, z + 0.02], [-0.09, 6.2, z + 0.02], [-0.09, y0, z + 0.02]], 0.08, soft(0x3f62ac));
  for (const s of [-1, 1]) { pipe(p, [[0.09, y0, z], [s * 0.22, y0 - 0.2, z + 0.05], [s * 0.4, y0 - 0.55, z + 0.1]], 0.05, soft(0xc4302c)); pipe(p, [[-0.09, y0 - 0.02, z], [s * 0.2 - 0.05, y0 - 0.25, z], [s * 0.34, y0 - 0.6, z + 0.05]], 0.055, soft(0x3f62ac)); }
}

// ── 시험관과 시험관대
const liquid = (color, opacity = 0.9) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.18, transparent: opacity < 1, opacity, depthWrite: opacity >= 1, clearcoat: 0.6 });
export function testTube(p, x, y, z, { color = null, level = 1.5, h = 3, r = 0.34, top = null, topH = 0.3, sediment = null, opacity = 0.93 } = {}) {
  const g = grp(p, x, y, z);
  const fill = (from, to, col, o, ri = r - 0.045) => { const pts = from <= 0.06 ? [[0, 0.06], [ri * 0.6, 0.1], [ri * 0.92, 0.2], [ri, ri + 0.05], [ri, to], [0, to]] : [[0, from], [ri, from], [ri, to], [0, to]]; order(lathe(g, pts, liquid(col, o), 0, 0, 0, 40), 3); };
  if (color !== null) fill(0, level, color, opacity);
  if (top !== null) fill(level, level + topH, top, 0.96);
  if (sediment !== null) fill(0, 0.36, sediment, 1, r - 0.035);
  if (color !== null) { const m = hush(torus(g, r - 0.075, 0.018, clear(0xffffff, 0.75), 0, (top !== null ? level + topH : level), 0)); m.rotation.x = H; order(m, 4); }
  order(lathe(g, [[0, 0], [r * 0.55, 0.03], [r * 0.88, 0.13], [r, r], [r, h]], clear(0xcfe6ee, 0.14), 0, 0, 0, 48), 6);
  const rim = torus(g, r + 0.015, 0.04, clear(0x9cc3d2, 0.85), 0, h, 0); rim.rotation.x = H; order(rim, 7);
  for (const k of [-1, 1]) order(line(g, [k * (r - 0.004), r, 0.02], [k * (r - 0.004), h, 0.02], clear(0x86aab8, 0.5), 0.013), 7);
  order(line(g, [-r * 0.6, r + 0.1, r * 0.8], [-r * 0.6, h - 0.25, r * 0.8], clear(0xffffff, 0.45), 0.018), 8);
  return g;
}
export function rack(p, n, gap = 1.1) {
  const W2 = n * gap + 0.5, wood = matte(0xd9a766), dk = matte(0xa8723f), x0 = -(n - 1) * gap / 2;
  box(p, W2, 0.2, 1.3, wood, 0, 0.1, 0, 0.06);
  const s = new THREE.Shape(); s.moveTo(-W2 / 2, -0.55); s.lineTo(W2 / 2, -0.55); s.lineTo(W2 / 2, 0.55); s.lineTo(-W2 / 2, 0.55);
  for (let i = 0; i < n; i++) { const h = new THREE.Path(); h.absarc(x0 + i * gap, 0, 0.4, 0, T, true); s.holes.push(h); }
  const m = mesh(p, new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, curveSegments: 40 }), wood, 0, 1.55, 0); m.rotation.x = -H;
  for (const k of [-1, 1]) box(p, 0.2, 1.55, 0.7, dk, k * (W2 / 2 - 0.12), 0.95, -0.2, 0.05);
  return N(n, i => x0 + i * gap);
}
export function tubeSet(p, list) {
  const xs = rack(p, list.length, 1.15), at = {};
  list.forEach((o, i) => { testTube(p, xs[i], 0.2, 0, o); at['t' + (i + 1)] = [xs[i], 0.2 + (o.top !== undefined ? (o.level ?? 1.5) + 0.15 : 0.9), 0.36]; });
  return at;
}

export function thermo(p, x, y, z, { len = 3.6, to = 0.45, rz = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = rz;
  order(cyl(g, 0.085, 0.085, len, clear(0xe8f4f8, 0.3), 0, len / 2, 0, 24), 7);
  cyl(g, 0.028, 0.028, len * to, matte(0xd63a2f, { emissive: 0x6a1008 }), 0, len * to / 2 + 0.05, 0, 12); ball(g, 0, 0.05, 0, 0.09, 0.12, 0.09, matte(0xd63a2f));
  ball(g, 0, len, 0, 0.09, 0.09, 0.09, clear(0xbfe0ea, 0.6));
  for (let i = 3; i < 26; i++) box(g, i % 5 ? 0.06 : 0.11, 0.012, 0.012, matte(0x33404a), -0.02, i * len / 28, 0.087, 0.003);
  return g;
}
// ── 호흡 운동 모형: state = 'flat' | 'down' | 'up' | 'clamp'
export function lungModelG(p, state = 'flat') {
  const y = 1.45, gm = () => clear(0xc4e4ea, 0.17);
  order(lathe(p, [[1.45, y], [1.47, y + 0.25], [1.43, y + 0.4], [1.47, y + 0.55], [1.47, y + 2.2], [1.36, y + 2.65], [0.98, y + 3.05], [0.55, y + 3.4], [0.45, y + 3.6], [0.45, y + 3.95]], gm(), 0, 0, 0, 80), 8);
  for (const [r, h] of [[1.45, y], [1.47, y + 2.2], [0.47, y + 3.95]]) { const t = torus(p, r, 0.035, clear(0x7fb4c6, 0.9), 0, h, 0); t.rotation.x = H; order(t, 9); }
  for (const s of [-1, 1]) { order(line(p, [s * 1.46, y + 0.55, 0], [s * 1.46, y + 2.2, 0], clear(0x7fb4c6, 0.55), 0.02), 9); }
  order(line(p, [-1.1, y + 0.6, 0.98], [-1.1, y + 2.1, 0.98], clear(0xffffff, 0.6), 0.05), 10);
  const big = { flat: 0.42, down: 1, up: 0.2, clamp: 0.2 }[state];
  const gt = () => liquid(0xaed3df, 0.55), rim = () => liquid(0x6f9fb0, 0.95);
  const Y = [0, y + 2.75, 0];
  pipe(p, [[0, y + 4.75, 0], [0, y + 3.6, 0], Y], 0.13, gt(), { ends: false });
  const t0 = torus(p, 0.13, 0.028, rim(), 0, y + 4.75, 0); t0.rotation.x = H;
  for (const s of [-1, 1]) {
    pipe(p, [Y, [s * 0.3, y + 2.45, 0], [s * 0.55, y + 2.18, 0], [s * 0.6, y + 1.9, 0]], 0.12, gt(), { ends: false });
    const k = big, cx = s * (0.6 + 0.08 * k), cy = y + 1.95 - 0.62 * (0.35 + 0.65 * k), pink = flesh(0xe2566a, { roughness: 0.28, clearcoat: 0.8 });
    const f = join(0.14, cap([s * 0.6, y + 2.02, 0], [cx, cy + 0.2 * k, 0], 0.14, 0.13 + 0.06 * k), ell([cx, cy - 0.1 * k, 0], [0.14 + 0.44 * k, 0.24 + 0.55 * k, 0.14 + 0.44 * k]));
    blob(p, k < 0.3 ? (a, b, c) => f(a, b, c) + 0.006 * sin(a * 40 + b * 17) * sin(b * 33) : f, [cx - 0.8, cy - 0.95, -0.75], [cx + 0.8, y + 2.25, 0.75], 0.025, pink);
    const band = torus(p, 0.15, 0.035, paint(0x2f6b4a), s * 0.6, y + 2.0, 0); band.rotation.x = H;
  }
  ball(p, ...Y, 0.14, 0.14, 0.14, gt());
  lathe(p, [[0, y + 3.62], [0.34, y + 3.62], [0.44, y + 3.98], [0.52, y + 4.05], [0.5, y + 4.22], [0, y + 4.22]], matte(0x6b5448, { roughness: 0.85 }), 0, 0, 0, 48);
  if (state === 'clamp') { const g = grp(p, -0.36, y + 2.38, 0); g.rotation.z = 0.75; const m = metal(0x8d979f, { roughness: 0.3 }); for (const k of [-1, 1]) { box(g, 0.56, 0.08, 0.42, m, 0, k * 0.13, 0, 0.03); line(g, [0.24, k * 0.13, 0.2], [0.75, k * 0.3, 0.2], m, 0.03); } const c = torus(g, 0.14, 0.035, m, -0.3, 0, 0.22); }
  const d = { flat: 0, down: -0.72, up: 0.62, clamp: 0 }[state];
  lathe(p, [[0, y + d], [0.4, y + d * 0.93], [0.8, y + d * 0.7], [1.15, y + d * 0.4], [1.45, y], [1.55, y + 0.02], [1.53, y + 0.3]], new THREE.MeshPhysicalMaterial({ color: 0xe8792f, roughness: 0.38, transparent: true, opacity: 0.93, side: THREE.DoubleSide, clearcoat: 0.5 }), 0, 0, 0, 72);
  const bandT = torus(p, 1.535, 0.065, paint(0x2a3646), 0, y + 0.17, 0); bandT.rotation.x = H;
  lathe(p, [[0, y + d - 0.62], [0.26, y + d - 0.6], [0.28, y + d - 0.45], [0.12, y + d - 0.38], [0.1, y + d - 0.08], [0.22, y + d], [0, y + d + 0.02]], paint(0xc25a1a), 0, 0, 0, 40);
  return { tube: [0, y + 4.6, 0.15], stopper: [0.5, y + 4.1, 0.2], balloon: [0.6 + 0.05 * big, y + 1.95 - 0.7 * (0.35 + 0.65 * big), 0.55], balloonL: [-(0.6 + 0.05 * big), y + 1.95 - 0.7 * (0.35 + 0.65 * big), 0.55], bottle: [1.46, y + 1.5, 0.3], membrane: [0.8, y + d * 0.7, 1.0], handle: [0, y + d - 0.55, 0.3], clamp: [-0.4, y + 2.35, 0.3] };
}

// ── 앞에서 본 윗몸 윤곽(머리 없이). 머리는 옆에서 본 단면(profileHead)을 얹는다.
const torsoOnly = () => join(0.2,
  cap([0, 8.05, -0.04], [0, 7.75, -0.04], 0.3, 0.34), ell([0, 7.0, 0], [1.02, 0.95, 0.62]), ell([0, 6.0, 0], [0.84, 0.95, 0.54]), ell([0, 4.95, 0], [0.96, 0.78, 0.58]), cap([-0.85, 7.6, -0.05], [0.85, 7.6, -0.05], 0.36),
  chain([[-0.47, 4.85, 0, 0.48], [-0.55, 2.55, 0, 0.29]], 0.06), chain([[0.47, 4.85, 0, 0.48], [0.55, 2.55, 0, 0.29]], 0.06));
export function torsoGhost(p, lo, hi) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: C(0xb9775c) }, b: { value: 0.08 }, r: { value: 0.56 } },
    vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 c; uniform float b; uniform float r; varying vec3 n; void main(){ float e = 1.0 - abs(normalize(n).z); gl_FragColor = vec4(c, clamp(b + r * pow(e, 2.0), 0.0, 1.0));\n#include <colorspace_fragment>\n }' });
  const g = blob(p, torsoOnly(), lo, hi, 0.04, m); g.renderOrder = 20; g.userData.noShadow = true; return g;
}

const loop = (pts, n = 14) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(pts.length * n);
function slab(p, pts, z, depth, mat, { edge = null, er = 0.012 } = {}) {
  const c = loop(pts), s = new THREE.Shape(c.map(v => new THREE.Vector2(v.x, v.y)));
  const m = mesh(p, new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.015, bevelSegments: 3, curveSegments: 8 }), mat, 0, 0, z);
  m.userData.noShadow = true;
  if (edge) hush(tube(p, c.map(v => [v.x, v.y, z + depth + 0.012]), er, edge, { n: c.length * 2 }));
  return m;
}

// ── 옆에서 본 머리 단면(얼굴이 보는 사람 왼쪽). 코안·입안·혀·이·인두, glands면 침샘 셋.
export function profileHead(p, { glands = false, air = false } = {}) {
  const skin = matte(0xf4d6c1, { roughness: 0.75 }), line0 = matte(0xb9775c, { roughness: 0.7 });
  slab(p, [[0.05, 10.04], [0.5, 9.88], [0.7, 9.45], [0.66, 9.02], [0.46, 8.66], [0.34, 8.4], [0.32, 8.05], [0.34, 7.82], [0.0, 7.78], [-0.3, 7.82], [-0.29, 8.14], [-0.34, 8.32], [-0.56, 8.4], [-0.66, 8.52], [-0.61, 8.66], [-0.67, 8.74], [-0.6, 8.8], [-0.69, 8.88], [-0.64, 8.96], [-0.85, 9.03], [-0.84, 9.1], [-0.62, 9.38], [-0.62, 9.52], [-0.55, 9.82], [-0.32, 9.99]], -0.2, 0.08, skin, { edge: line0, er: 0.016 });
  slab(p, [[0.02, 9.93], [0.45, 9.77], [0.58, 9.42], [0.46, 9.2], [0.12, 9.34], [-0.28, 9.4], [-0.5, 9.52], [-0.45, 9.78], [-0.28, 9.91]], -0.11, 0.02, matte(0xe9bfae, { roughness: 0.6 }));
  [[[-0.42, 9.68], [-0.24, 9.8], [-0.08, 9.66], [0.1, 9.8], [0.3, 9.68]], [[-0.34, 9.52], [-0.12, 9.58], [0.06, 9.48], [0.26, 9.56], [0.45, 9.46]]].forEach(q => hush(tube(p, q.map(([x, y]) => [x, y, -0.07]), 0.014, matte(0xcf9a88), { n: 60 })));
  slab(p, [[-0.73, 9.03], [-0.56, 9.19], [-0.25, 9.3], [0.08, 9.27], [0.2, 9.12], [0.14, 8.97], [-0.2, 8.945], [-0.62, 8.965]], -0.1, 0.05, flesh(0x9c4a52, { roughness: 0.55 }), { edge: flesh(0xd98c94) });
  [[[-0.55, 9.12], [-0.3, 9.2], [0.02, 9.18]], [[-0.55, 9.04], [-0.3, 9.09], [0.04, 9.07]], [[-0.6, 8.985], [-0.3, 9.0], [0.02, 8.985]]].forEach(q => pipe(p, q.map(([x, y]) => [x, y, -0.02]), t => 0.012 + 0.022 * sin(PI * t), flesh(0xe7a0a2)));
  pipe(p, [[-0.58, 8.9, 0], [-0.3, 8.915, 0], [-0.04, 8.9, 0], [0.04, 8.84, 0]], 0.028, flesh(0xf0e2c2, { roughness: 0.6 }));
  slab(p, [[-0.6, 8.8], [-0.45, 8.875], [-0.05, 8.87], [0.14, 8.76], [0.14, 8.58], [0.02, 8.48], [-0.42, 8.52], [-0.58, 8.64], [-0.62, 8.73]], -0.1, 0.05, flesh(0x7e3138, { roughness: 0.6 }), { edge: flesh(0xd97f7c), er: 0.016 });
  slab(p, [[-0.47, 8.645], [-0.32, 8.745], [-0.08, 8.775], [0.07, 8.7], [0.09, 8.54], [-0.06, 8.51], [-0.3, 8.555], [-0.45, 8.59]], -0.04, 0.09, flesh(0xe98a86));
  for (const [y, h] of [[8.815, 0.085], [8.665, 0.08]]) box(p, 0.075, h, 0.09, flesh(0xfdfaf0), -0.54, y, 0.02, 0.028);
  slab(p, [[0.05, 9.2], [0.24, 9.14], [0.25, 8.7], [0.2, 8.45], [0.08, 8.34], [0.0, 8.44], [0.08, 8.6], [0.1, 8.85], [0.02, 9.02]], -0.085, 0.05, flesh(0xc4606a, { roughness: 0.55 }));
  if (air) {
    const tr = flesh(0x7fb0aa);
    pipe(p, [[0.14, 8.4, -0.01], [0.04, 8.26, 0.02], [-0.02, 8.1, 0.04], [0, 7.7, 0.05], [0, 7.18, 0.02]], 0.095, tr);
    for (let y = 7.28; y < 8.36; y += 0.11) torus(p, 0.097, 0.022, flesh(0xd5e4e0), -0.012 * cl((y - 7.6) / 0.6), y, 0.045).rotation.x = H;
  } else pipe(p, [[0.13, 8.44, -0.03], [0.1, 8.15, -0.06], [0.03, 7.8, -0.08], [0, 7.4, -0.1], [0.03, 6.75, -0.08], [0.16, 6.36, 0.05]], 0.082, flesh(0xd98c6a));
  if (glands) {
    const gl = flesh(0xeab04a, { roughness: 0.5 });
    for (const [c, r, k] of [[[0.4, 8.84, 0.04], [0.15, 0.23, 0.08], -0.3], [[0.05, 8.39, 0.1], [0.14, 0.09, 0.07], 0.3], [[-0.3, 8.475, 0.1], [0.15, 0.06, 0.06], 0.1]]) {
      const ca = cos(k), sa = sin(k), e = ell(c, r);
      blob(p, (x, y, z) => { const u = x - c[0], v = y - c[1]; return e(c[0] + u * ca - v * sa, c[1] + u * sa + v * ca, z) + 0.012 * sin(70 * x) * sin(66 * y) * sin(60 * z); }, [c[0] - 0.3, c[1] - 0.3, c[2] - 0.15], [c[0] + 0.3, c[1] + 0.3, c[2] + 0.15], 0.009, gl);
    }
    for (const q of [[[0.3, 8.86, 0.08], [0.12, 8.86, 0.09], [-0.12, 8.8, 0.08]], [[0.0, 8.42, 0.13], [-0.14, 8.53, 0.1], [-0.33, 8.57, 0.08]], [[-0.3, 8.51, 0.11], [-0.34, 8.56, 0.09]]]) pipe(p, q, 0.016, gl, { m: 8 });
  }
}

// ── 가슴우리: 폐를 가리지 않게 등 쪽에서 옆구리까지만.
export function ribsSide(p, { spread = 1.16 } = {}) {
  const bm = flesh(0xe6d5ae, { roughness: 0.55, clearcoat: 0.2 });
  for (let i = 0; i < 9; i++) {
    const y = 7.78 - i * 0.185, w = (0.48 + 0.42 * pow(sin(PI * min(1, (i + 1.4) / 12.5)), 0.8)) * spread;
    for (const s of [-1, 1]) pipe(p, [[s * 0.13, y, -0.62], [s * w * 0.6, y + 0.01, -0.62], [s * w * 0.95, y - 0.09, -0.3], [s * w, y - 0.17, 0.12], [s * w * 0.9, y - 0.25, 0.42]], 0.04, bm, { m: 12 });
  }
}
