// m21-u02 지형·생활 부품: 바위 단면, 토양, 동굴, 돔, 비석, 지구 단면·지구본.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball } from './parts-water.js';
import * as A from './parts-land.js';
import * as R from './parts-m21-u02-rock.js';
import { LAND } from './parts-m21-u02-land.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, mesh, lathe } = P, PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, hypot, max, min, round, floor, pow, exp } = Math;
const { cl, mix, ss, fbm, noise } = A;
export const rgb = (r, g, b) => new THREE.Color().setRGB(cl(r / 255), cl(g / 255), cl(b / 255), THREE.SRGBColorSpace);
export const hex = c => new THREE.Color(c);
export const pat = (name, x, y, z, k = 1) => { const c = R.PAT[name](x * k + 2.1, y * k + 0.7, z * k + 0.3)[0]; return rgb(c[0], c[1], c[2]); };
const geoOf = (pos, col, ix) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; };
const vmat = (o = {}) => matte(0xffffff, { vertexColors: true, roughness: 0.9, side: THREE.DoubleSide, ...o });
export function patch(p, nu, nv, f, mat = vmat(), flip = false) {
  const pos = [], col = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [x, y, z, c] = f(i / nu, j / nv); pos.push(x, y, z); col.push(c.r, c.g, c.b); if (i < nu && j < nv) { const o = j * (nu + 1) + i; flip ? ix.push(o, o + nu + 1, o + 1, o + 1, o + nu + 1, o + nu + 2) : ix.push(o, o + 1, o + nu + 1, o + 1, o + nu + 2, o + nu + 1); } }
  return mesh(p, geoOf(pos, col, ix), mat);
}
// 앞면이 울퉁불퉁한 바위/흙 덩어리. l(y)·r(y) 좌우 끝, h(x) 윗면 높이, zf(x,y) 앞면 깊이 가감, col(x,y,z,face)
export function block(p, { l, r, h, d = 2, zf = () => 0, col, nx = 300, ny = 300, y0 = 0, x = 0, y = 0, z = 0, ztop = () => 0 }) {
  const g = grp(p, x, y, z), L_ = typeof l === 'function' ? l : () => l, R_ = typeof r === 'function' ? r : () => r, H_ = typeof h === 'function' ? h : () => h;
  const at = (u, v) => { let q = mix(L_(y0), R_(y0), u); for (let i = 0; i < 2; i++) { const yy = mix(y0, H_(q), v); q = mix(L_(yy), R_(yy), u); } return [q, mix(y0, H_(q), v)]; };
  const fz = (X, Y) => d / 2 + zf(X, Y);
  patch(g, nx, ny, (u, v) => { const [X, Y] = at(u, v), Z = fz(X, Y); return [X, Y, Z, col(X, Y, Z, 'front')]; });
  patch(g, 60, 60, (u, v) => { const [X, Y] = at(u, v); return [X, Y, -d / 2, col(X, Y, -d / 2, 'back')]; }, vmat(), true);
  patch(g, min(nx, 240), 60, (u, w) => { const [X, Y] = at(u, 1), Z = mix(-d / 2, fz(X, Y), 1 - w), Yt = Y + ztop(X, Z) * sin(PI * w); return [X, Yt, Z, col(X, Yt, Z, 'top')]; });
  for (const u of [0, 1]) patch(g, 60, min(ny, 240), (w, v) => { const [X, Y] = at(u, v), Z = mix(-d / 2, fz(X, Y), w); return [X, Y, Z, col(X, Y, Z, 'side')]; }, vmat(), u === 0);
  patch(g, 20, 4, (u, w) => { const [X, Y] = at(u, 0), Z = mix(-d / 2, fz(X, Y), w); return [X, Y, Z, col(X, Y, Z, 'side')]; });
  return g;
}
export const rough = (x, y, k = 1, a = 0.3) => a * (fbm(x * k + 3, y * k + 1) + 0.35 * fbm(x * k * 4, y * k * 4 + 9));
export const stoneCol = (name, k = 1.6, tint = 1) => (x, y, z, face) => { const c = pat(name, x, y, z, k), sh = 1 + 0.55 * fbm(x * 1.3 + z, y * 1.3 + 4); c.multiplyScalar(tint * cl(sh * 0.9 + 0.1)); if (face === 'top') c.multiplyScalar(1.06); return c; };
// 잔돌 여러 개(InstancedMesh, 각진 돌)
export function gravel(p, list, { cols = [0x9a938a, 0x857d73, 0xb0a89a, 0x6f6963], flat = true, sd = 1 } = {}) {
  const geo = new THREE.IcosahedronGeometry(1, 1), a = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 0.75 + 0.5 * seed(round(v.x * 30) * 7 + round(v.y * 30) * 13 + round(v.z * 30) + sd); a.setXYZ(i, v.x * k, v.y * k, v.z * k); }
  geo.computeVertexNormals(); const im = new THREE.InstancedMesh(geo, matte(0xffffff, { flatShading: flat, roughness: 0.88 }), list.length), o = new THREE.Object3D();
  list.forEach(([x, y, z, sx, sy, sz], i) => { o.position.set(x, y, z); o.rotation.set(seed(i + sd) * 6, seed(i * 3 + sd) * 6, seed(i * 5 + sd) * 0.6); o.scale.set(sx, sy ?? sx, sz ?? sx); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, hex(cols[floor(seed(i * 7 + sd) * cols.length)]).multiplyScalar(0.88 + 0.24 * seed(i * 11))); });
  p.add(im); return im;
}
// 끝으로 갈수록 가늘어지는 뿌리·줄기
export function taper(p, pts, r0, r1, mat) {
  const c = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q))), n = 90, m = 14, g = new THREE.TubeGeometry(c, n, 1, m, false), a = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { const t = i / n, o = c.getPointAt(t), r = mix(r0, r1, pow(t, 0.8)) * (1 + 0.16 * fbm(t * 14, r0 * 40)); for (let j = 0; j <= m; j++) { const k = i * (m + 1) + j; v.fromBufferAttribute(a, k).sub(o).multiplyScalar(r).add(o); a.setXYZ(k, v.x, v.y, v.z); } }
  g.computeVertexNormals(); mesh(p, g, mat); ball(p, ...pts[pts.length - 1], r1, r1, r1, mat);
}
// 갈라진 바위: state 'water' | 'ice' | 'melt' | 'open'
export function crackRock(p, { gap = 0.16, fill = null, top = 2.6, name = 'granite' } = {}) {
  const W = 1.75, edge = y => 0.15 * sin(y * 3.3 + 1) + 0.09 * sin(y * 8.1) + 0.05 * fbm(y * 6, 2), y0 = 0.75, gw = y => gap * pow(cl((y - y0) / (top - y0)), 0.8);
  const th = x => top + rough(x, 0, 1.6, 0.34) - 0.28 * pow(abs(x) / W, 3);
  const base_ = stoneCol(name, 3.1, 0.98), c = (x, y, z, f) => base_(x, y, z, f).lerp(hex(0xb9b0a6), 0.34), zf = (x, y) => rough(x, y, 1.5, 0.55) - 0.5 * pow(abs(x) / W, 4);
  block(p, { l: y => -W * (1 - 0.14 * pow(y / top, 3)) + rough(y, 3, 1.2, 0.2), r: y => edge(y) - gw(y) / 2, h: th, d: 1.6, zf, col: c, nx: 260, ny: 420 });
  block(p, { l: y => edge(y) + gw(y) / 2, r: y => W * (1 - 0.12 * pow(y / top, 3)) + rough(y, 7, 1.2, 0.2), h: th, d: 1.6, zf, col: c, nx: 260, ny: 420 });
  const lvl = top - 0.22;
  if (fill === 'water') patch(p, 16, 80, (u, v) => { const y = mix(y0 + 0.1, lvl, v), x = edge(y) + (u - 0.5) * gw(y); return [x, y, 0.8 + zf(x, y) - 0.06, hex(0x3fa0d8)]; }, new THREE.MeshPhysicalMaterial({ color: 0x4aa6dc, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.88, side: THREE.DoubleSide })).userData.noShadow = true;
  if (fill === 'ice') { patch(p, 24, 120, (u, v) => { const y = mix(y0 + 0.1, top + 0.04 * sin(u * 9), v), x = edge(y) + (u - 0.5) * gw(min(y, lvl)) * 1.04; return [x, y, 0.8 + zf(x, y) + 0.05 * sin(PI * u) + 0.02 * fbm(x * 20, y * 20) - 0.05, hex(0xe4f6ff).lerp(hex(0x9fd4ee), cl(0.5 + 2.2 * fbm(x * 9, y * 5)))]; }, vmat({ roughness: 0.12, emissive: 0x24424f })); for (let i = 0; i < 16; i++) { const x = (seed(i) - 0.5) * gap * 1.3, y = top + 0.02 + 0.07 * seed(i + 3); ball(p, edge(top) + x, y, 0.45 + 0.5 * seed(i + 5), 0.06 + 0.05 * seed(i), 0.05, 0.06, matte(0xeef9ff, { roughness: 0.15 })); } }
  gravel(p, Array.from({ length: 46 }, (_, i) => [(seed(i) - 0.5) * 4.2, 0.04, 0.9 + seed(i + 2) * 0.9, 0.03 + 0.08 * seed(i + 4) ** 3 ]));
  return { crack: [edge(top - 0.55), top - 0.55, 1.15], top: [edge(top), top + 0.05, 0.4], rock: [-1.1, 1.3, 1.1] };
}
// 양파 껍질처럼 벗겨지는 화강암 봉우리
export function dome(p) {
  const RX = 3.1, RY = 3.0, tex = (x, y, z) => { const c = pat('granite', x, y, z, 2.3); c.lerp(hex(0xc4b7a6), 0.45); c.multiplyScalar(cl(0.98 + 0.5 * fbm(x * 0.9, z * 0.9 + y) - 0.16 * ss(0.05, 0.3, fbm(x * 3, y * 0.5 + z)))); return c; };
  const surf = (th, ph, k) => { const n = 1 + 0.12 * fbm(cos(th) * sin(ph) * 2.3 + 4, sin(th) * sin(ph) * 2.3 + cos(ph) * 1.7) + 0.02 * fbm(th * 9, ph * 9); return [RX * k * n * sin(ph) * cos(th), RY * k * n * pow(cos(ph), 0.9), RX * 0.85 * k * n * sin(ph) * sin(th)]; };
  patch(p, 640, 300, (u, v) => { const q = surf(u * 2 * PI, v * H, 1); return [...q, tex(...q)]; }, vmat(), true);
  // 벗겨진 껍질: 겉에 붙은 얇은 판. 아래 가장자리는 살짝 들뜬다.
  const shell = (th0, th1, ph0, ph1, k, sd) => { const lo = u => ph1 + 0.09 * fbm(u * 5 + sd, 1) + 0.03 * fbm(u * 23, sd), hi = u => ph0 + 0.07 * fbm(u * 6, sd + 4), side = v => 0.08 * fbm(v * 7 + sd, 2), th = (u, v) => mix(th0 + side(v), th1 - side(v + 3), u), ph = (u, v) => mix(hi(u), lo(u), v), lift = v => k + 0.07 * ss(0.5, 1, v), T = 0.085;
    patch(p, 240, 160, (u, v) => { const q = surf(th(u, v), ph(u, v), lift(v)); return [...q, tex(...q).multiplyScalar(1.05)]; }, vmat(), true);
    patch(p, 120, 1, (u, w) => { const q = surf(th(u, 1), ph(u, 1), lift(1) - T * w); return [...q, tex(...q).multiplyScalar(0.62)]; });
    for (const e of [0, 1]) patch(p, 60, 1, (v, w) => { const q = surf(th(e, v), ph(e, v), lift(v) - T * w); return [...q, tex(...q).multiplyScalar(0.68)]; }); };
  shell(0.55, 1.75, 0.02, 0.62, 1.05, 1); shell(1.55, 2.75, 0.3, 1.05, 1.055, 7); shell(0.15, 1.05, 0.72, 1.3, 1.05, 3); shell(2.1, 3.2, 0.9, 1.4, 1.04, 11); shell(1.0, 1.9, 0.9, 1.22, 1.035, 5); shell(0.8, 1.45, 0.12, 0.45, 1.095, 13);
  gravel(p, Array.from({ length: 90 }, (_, i) => { const t = 0.1 + 2.9 * seed(i), rr = 3.05 + 0.9 * seed(i + 7) ** 2; return [cos(t) * rr * 1.05, 0.08, sin(t) * rr * 0.86, 0.06 + 0.28 * seed(i + 9) ** 4, 0.04 + 0.12 * seed(i + 2) ** 3, 0.08 + 0.2 * seed(i + 9) ** 4]; }), { cols: [0xcabfb0, 0xb5aa9b, 0xddd3c4] });
  return { peel: surf(1.5, 1.05, 1.07), top: surf(1.2, 0.1, 1.1) };
}
// 버섯 바위
export function mushroom(p) {
  const prof = y => { const k = [[0, 1.05], [0.3, 0.82], [0.9, 0.55], [1.35, 0.44], [1.75, 0.56], [2.0, 1.25], [2.35, 1.55], [2.9, 1.38], [3.3, 0.85], [3.45, 0.0]]; let i = 0; while (i < k.length - 2 && y > k[i + 1][0]) i++; const [a, ra] = k[i], [b, rb] = k[i + 1], t = cl((y - a) / (b - a)); return mix(ra, rb, ss(0, 1, t) * 0.7 + t * 0.3); };
  patch(p, 300, 240, (u, v) => { const th = u * 2 * PI, y = v * 3.45, band = sin((y + 0.12 * fbm(cos(th) * 2, sin(th) * 2)) * 17), n = 1 + 0.3 * fbm(cos(th) * 2 + y * 0.6, sin(th) * 2 + y * 1.1) + 0.035 * band + 0.05 * fbm(th * 8, y * 8), r = prof(y) * n, x = r * cos(th) + 0.1 * sin(y), z = r * sin(th) * 0.82; const c = hex(0xc98f57).lerp(hex(0xe6bd86), cl(0.5 + 0.6 * band + fbm(x * 4, y * 4))).lerp(hex(0x9a623f), ss(0.1, 0.35, fbm(y * 3.1, th * 0.6))); c.multiplyScalar(0.92 + 0.2 * noise(x * 30 + z * 17, y * 30)); return [x, y, z, c]; });
  A.land(p, { w: 6.4, d: 4.2, n: 180, base: -0.4, h: (x, z) => 0.05 + 0.12 * fbm(x * 0.6, z * 0.6) + 0.025 * sin(x * 7 + 2 * fbm(x, z)) * ss(1, 1.8, hypot(x, z)), color: (x, z) => fbm(x * 2, z * 2) > 0.05 ? 0xe4c48e : 0xdcb87f, layers: [0xc9a46c, 0xb98f5a] });
  gravel(p, Array.from({ length: 60 }, (_, i) => [(seed(i) - 0.5) * 5.8, 0.08, (seed(i + 3) - 0.45) * 3.4, 0.03 + 0.14 * seed(i + 5) ** 4]), { cols: [0xc08f5e, 0xa97b52, 0xd8b183] });
  return { neck: [0.1, 1.35, 0.4], head: [0.6, 2.6, 1.1], sand: [2.6, 0.1, 1.2] };
}
// 토양 단면. kinds: A 겉흙, B 속흙, C 모질물, R 기반암
const TH = { A: 0.62, B: 0.9, C: 0.95, R: 1.0 };
export function soil(p, kinds = ['A', 'B', 'C', 'R'], { w = 4.4, d = 1.8, th = TH, plants = true } = {}) {
  const order_ = [...kinds].reverse(), cum = [0]; order_.forEach(k => cum.push(cum[cum.length - 1] + th[k])); const top = cum[cum.length - 1];
  const wob = (x, i) => i === 0 || i === order_.length ? 0 : 0.1 * fbm(x * 1.7 + i * 5, i) + 0.04 * fbm(x * 7, i * 3);
  const which = (x, y) => { let i = 0; while (i < order_.length - 1 && y > cum[i + 1] + wob(x, i + 1)) i++; return i; };
  const col = (x, y, z, face) => { const i = face === 'top' ? order_.length - 1 : which(x, y), k = order_[i], n = noise(x * 34 + z * 29, y * 34), m = fbm(x * 3 + z, y * 3); let c;
    if (k === 'A') c = hex(0x3b281c).lerp(hex(0x5a3c26), cl(0.5 + m * 2.5)).lerp(hex(0x8a6a45), ss(0.82, 0.95, n));
    else if (k === 'B') c = hex(0xa4642f).lerp(hex(0xc28a48), cl(0.5 + m * 2.2 + 0.4 * sin(y * 13 + 4 * m))).lerp(hex(0x6e4526), ss(0.85, 0.96, n));
    else if (k === 'C') c = hex(0xc6a672).lerp(hex(0xa88a62), cl(0.5 + m * 2.5)).lerp(hex(0xe3cfa4), ss(0.83, 0.95, n));
    else { c = pat('quartzite', x, y, z, 1.4).lerp(hex(0x6f7176), 0.72); const v = R.vor(x * 0.85 + 0.45 * fbm(x * 3, y * 3), y * 1.25 + 0.3 * fbm(y * 2, x * 2), 0.5); c.multiplyScalar((v[1] - v[0] < 0.05 ? 0.45 : 0.9 + 0.3 * v[2]) * (0.9 + 0.3 * m)); }
    c.multiplyScalar(0.9 + 0.2 * n); return c; };
  const bumpy = (x, y) => { const k = order_[which(x, y)]; if (k === 'R') { const v = R.vor(x * 0.85 + 0.45 * fbm(x * 3, y * 3), y * 1.25 + 0.3 * fbm(y * 2, x * 2), 0.5); return 0.17 * (v[2] - 0.5) - (v[1] - v[0] < 0.05 ? 0.05 : 0) + rough(x, y, 3, 0.1); } return rough(x, y, 5, k === 'A' ? 0.14 : 0.09); };
  block(p, { l: -w / 2, r: w / 2, h: x => top + 0.05 * fbm(x * 2, 3), d, zf: bumpy, col, nx: 330, ny: 330 });
  const stones = [];
  order_.forEach((k, i) => { const y0 = cum[i], t = th[k], n = k === 'C' ? 120 : k === 'B' ? 36 : k === 'A' ? 20 : 0; for (let j = 0; j < n; j++) { const s = k === 'C' ? 0.045 + 0.16 * seed(j * 3 + i) ** 3 : 0.02 + 0.035 * seed(j + i); stones.push([(seed(j + i * 50) - 0.5) * (w - 0.3), y0 + s + seed(j * 7 + i) * (t - 2 * s), d / 2 + 0.02, s * 1.25, s * 0.85, s * 0.5]); } });
  if (stones.length) gravel(p, stones, { cols: [0x8e8a84, 0xa39d92, 0x77736e, 0xb6ad9b] });
  const iA = order_.indexOf('A');
  if (plants && iA >= 0) {
    A.grass(p, [-w / 2 + 0.05, w / 2 - 0.05, -d / 2 + 0.05, d / 2 - 0.02], { n: 2400, h: () => top - 0.01, size: 0.2 });
    const root = matte(0xe7d8b8, { roughness: 0.8 });
    [-1.45, -0.2, 1.2].forEach((x, i) => { const z = d / 2 + 0.1; tube(p, [[x, top, z], [x + 0.06, top - 0.35, z], [x - 0.05, top - 0.75, z - 0.01], [x + 0.08, top - (i === 1 ? 1.45 : 1.05), z - 0.04]], 0.022, root);
      for (let j = 0; j < 7; j++) { const y = top - 0.12 - j * 0.13, s = j % 2 ? 1 : -1; tube(p, [[x + 0.04 * sin(j), y, z], [x + s * 0.2, y - 0.09, z], [x + s * (0.3 + 0.12 * seed(j + i)), y - 0.24, z - 0.02]], 0.008, root); }
      for (let j = 0; j < 9; j++) { const a = j * 2.4; tube(p, [[x, top, z - 0.15], [x + 0.14 * cos(a), top + 0.3, z - 0.15 + 0.1 * sin(a)], [x + 0.36 * cos(a), top + 0.36 + 0.14 * seed(j + i), z - 0.15 + 0.25 * sin(a)]], 0.016, matte(j % 2 ? 0x6ea046 : 0x84b455)); } });
    const wz = d / 2 + 0.11, wy = top - 0.36, pts = Array.from({ length: 30 }, (_, i) => [0.45 + i * 0.022, wy + 0.07 * sin(i * 0.42), wz]); tube(p, pts, 0.042, matte(0xd9827a, { roughness: 0.45 }), { n: 90 }); for (let i = 2; i < 28; i += 2) torus(p, 0.043, 0.006, matte(0xb9605c), pts[i][0], pts[i][1], wz).rotation.y = H + 0.1; ball(p, ...pts[29], 0.044, 0.042, 0.042, matte(0xd9827a));
  }
  const at = {}; order_.forEach((k, i) => at[{ A: 'topsoil', B: 'subsoil', C: 'parent', R: 'bedrock' }[k]] = [w / 2 - 0.45, (cum[i] + cum[i + 1]) / 2, d / 2 + 0.1]);
  return at;
}
// 석회 동굴 단면
export function cave(p) {
  const W = 3.4, T = 3.7, cav = (x, y) => { const u = (x - 0.1) / 2.45, v = (y - 1.55) / 1.18; return hypot(u, v) + 0.3 * fbm(x * 1.4 + 3, y * 1.4) + 0.08 * fbm(x * 6, y * 6); };
  const col = (x, y, z, face) => { const r = cav(x, y), m = fbm(x * 2 + z, y * 2), n = noise(x * 30 + z * 20, y * 30); if (face === 'front' && r < 1) return hex(0x6d5a48).lerp(hex(0xb49a7c), cl(r * r * 1.1 + m)).multiplyScalar(0.86 + 0.3 * n * 0.6); const band = sin(y * 9 + 3 * fbm(x * 0.8, y)); let c = hex(0xbfb8a9).lerp(hex(0xa39a8a), cl(0.5 + band * 0.6 + m)).lerp(hex(0x8b8376), ss(0.9, 1, abs(sin(y * 4.5 + 2 * fbm(x, 2))))); c.multiplyScalar(0.9 + 0.2 * n); if (face === 'front') c.lerp(hex(0x514436), 0.7 * ss(1.14, 1.0, r)); if (face === 'top') c = hex(0x7b9c4c).lerp(hex(0x5d833b), cl(0.5 + m * 3)); return c; };
  const zf = (x, y) => { const r = cav(x, y); return r < 1 ? -1.55 * sqrt(1 - r * r) + rough(x, y, 3, 0.3) * (1 - r * r) : rough(x, y, 2.4, 0.18); };
  block(p, { l: -W, r: W, h: x => T + 0.16 * fbm(x * 0.9, 1), d: 2.4, zf, col, nx: 420, ny: 300 });
  const drip = (x, y, z, len, r, up, sd) => { const g = grp(p, x, y, z); patch(g, 40, 40, (u, v) => { const th = u * 2 * PI, rr = r * pow(1 - v, up ? 0.62 : 0.85) * (1 + 0.16 * sin(v * 22 + sd) * (1 - v) + 0.22 * fbm(cos(th) * 2 + sd, v * 5)) + 0.008; return [rr * cos(th), (up ? 1 : -1) * v * len, rr * sin(th), hex(0xd9c6a3).lerp(hex(0xb99c74), cl(0.5 + fbm(th * 2, v * 9 + sd) * 2)).multiplyScalar(0.92 + 0.14 * noise(u * 40, v * 40))]; }, vmat({ roughness: 0.55 })); };
  const ceil = x => { let y = 2.0; while (y < 3.4 && cav(x, y) < 0.97) y += 0.02; return y; }, floorY = x => { let y = 1.2; while (y > 0.1 && cav(x, y) < 0.97) y -= 0.02; return y; };
  [[-1.75, 0.55, 0.13, 0.55], [-1.3, 1.0, 0.19, 0.7], [-0.85, 0.45, 0.1, 0.45], [-0.3, 0.75, 0.15, 0.95], [0.25, 0.4, 0.09, 0.5], [0.8, 1.15, 0.21, 0.72], [1.3, 0.55, 0.12, 0.5], [1.8, 0.7, 0.14, 0.65], [-0.55, 0.3, 0.07, 0.15], [0.55, 0.28, 0.06, 0.2]].forEach(([x, len, r, z], i) => drip(x, ceil(x) + 0.06, z, len, r, false, i));
  [[-1.3, 0.65, 0.25, 0.62], [-0.3, 0.45, 0.2, 0.9], [0.8, 0.9, 0.3, 0.68], [1.6, 0.35, 0.16, 0.6], [-1.85, 0.3, 0.14, 0.5]].forEach(([x, len, r, z], i) => drip(x, floorY(x) - 0.05, z, len, r, true, i + 9));
  drip(1.95, floorY(1.95) - 0.06, 0.25, 1.1, 0.19, true, 3); drip(1.95, ceil(1.95) + 0.06, 0.25, 1.15, 0.2, false, 5);
  const wy = floorY(0.2) + 0.27; const water = patch(p, 90, 20, (u, v) => { const x = mix(-1.5, 1.9, u), z = mix(-0.2, 1.17, v); return [x, wy + 0.004 * sin(x * 30 + z * 20), z, hex(0x4f9fb4)]; }, new THREE.MeshPhysicalMaterial({ color: 0x57a9bd, roughness: 0.03, clearcoat: 1, transparent: true, opacity: 0.72, side: THREE.DoubleSide })); water.userData.noShadow = true;
  for (const [x, len] of [[-1.3, 1.0], [0.8, 1.15], [-0.3, 0.75]]) ball(p, x, ceil(x) - len - 0.2, x < -1 ? 0.7 : x > 0 ? 0.72 : 0.95, 0.04, 0.065, 0.04, new THREE.MeshPhysicalMaterial({ color: 0xbfe8fb, roughness: 0.02, clearcoat: 1 }));
  for (const [x0, sd] of [[-1.5, 1], [0.3, 4], [1.55, 8]]) { const pts = Array.from({ length: 12 }, (_, i) => { const y = mix(T + 0.05, ceil(x0) + 0.05, i / 11), x = x0 + 0.13 * fbm(i * 0.8, sd) * 2; return [x, y, 1.2 + zf(x, y) + 0.01]; }); tube(p, pts, 0.014, matte(0x3f6f8c)); }
  A.grass(p, [-W, W, -1.15, 1.15], { n: 3600, h: () => T, size: 0.14 });
  [[-2.7, -0.2], [-1.6, -0.7], [2.5, -0.4], [1.3, -0.8], [0.0, -0.6]].forEach(([x, z], i) => A.tree(p, x, T - 0.02, z, 0.62 + 0.12 * (i % 3), i % 2));
  return { rain: [-1.5, T + 0.1, 1.2], crack: [0.3, 3.2, 1.25], stalactite: [0.8, ceil(0.8) - 0.6, 0.9], stalagmite: [-1.3, floorY(-1.3) + 0.35, 0.85], column: [1.95, 1.55, 0.45], cavity: [0.1, 1.7, -0.2], water: [0.4, wy, 0.9] };
}
// 비석. weathered: 모서리가 닳고 새긴 자국이 흐리다. 글자는 쓰지 않고 새김 자국만.
export function stele(p, x, stone, weathered) {
  const W = 0.78, T = 2.9, wear = weathered ? 1 : 0, cap = q => T - 0.34 * pow(abs(q) / W, weathered ? 1.6 : 2.4) - wear * (0.1 + 0.16 * abs(fbm(q * 3, 2)) * 2);
  const marks = (u, y) => { if (y < 0.75 || y > 2.25) return 0; const col = floor((u + 0.45) / 0.3); if (col < 0 || col > 2) return 0; const cu = u + 0.45 - col * 0.3 - 0.15, row = floor((y - 0.75) / 0.25), cv = y - 0.75 - row * 0.25 - 0.125; if (abs(cu) > 0.095 || abs(cv) > 0.09) return 0; const s = row * 7 + col * 3; let hit = 0; if (abs(cv - 0.05 * (seed(s) - 0.5) * 2) < 0.012 && abs(cu) < 0.085) hit = 1; if (abs(cu - 0.1 * (seed(s + 1) - 0.5)) < 0.012) hit = 1; if (abs(cv + 0.06) < 0.012 && abs(cu) < 0.06 && seed(s + 2) > 0.35) hit = 1; if (abs(cv - 0.45 * cu * (seed(s + 4) > 0.5 ? 1 : -1) + 0.01) < 0.012 && seed(s + 5) > 0.4) hit = 1; return hit; };
  const zf = (u, y) => (weathered ? rough(u, y, 2.6, 0.09) - 0.09 * pow(abs(u) / W, 3) + (R.vor(u * 8, y * 8, 1)[0] < 0.2 ? -0.025 : 0) : 0) - marks(u, y) * (weathered ? 0.008 : 0.035);
  const col = (u, y, z, face) => { const c = pat(stone, u, y, z, weathered ? 1.1 : 2.1); if (weathered) { c.lerp(hex(0xf1eee6), 0.35); c.lerp(hex(0x8f8d80), ss(0.02, 0.3, fbm(u * 2.4 + 2, y * 1.3)) * 0.55); c.multiplyScalar(0.92 + 0.14 * noise(u * 24, y * 24)); } if (face === 'front' && marks(u, y)) c.lerp(hex(0x2e2b28), weathered ? 0.16 * cl(0.4 + fbm(u * 5, y * 5) * 3) : 0.72); return c; };
  const g = grp(p, x, 0.3, 0);
  block(g, { l: -W, r: W, h: cap, d: 0.46, zf, col, nx: 380, ny: 420 });
  block(p, { l: x - 1.08, r: x + 1.08, h: 0.3, d: 0.95, zf: (u, y) => rough(u, y, 3, 0.06), col: stoneCol(weathered ? 'limestone' : 'quartzite', 1.5, 0.8), nx: 80, ny: 20 });
  return [x, 1.8, 0.3];
}
// 눈 덮인 산과 절벽 아래 돌 부스러기 더미
export function scree(p) {
  const peak = (x, z, cx, cz, hh, r) => hh * pow(cl(1 - hypot(x - cx, (z - cz) * 1.2) / r), 1.25);
  const h = (x, z) => { let y = 0.04 + 0.08 * fbm(x, z); const m = max(peak(x, z, -2.6, -3.0, 4.6, 4.2), peak(x, z, 2.2, -3.4, 5.4, 4.6), peak(x, z, 0.0, -4.2, 4.2, 4.0)); if (m > 0) y += m * (1 + 0.5 * fbm(x * 1.6, z * 1.6) + 0.18 * fbm(x * 5, z * 5)); const cliff = ss(-1.2, -1.9, z); y += cliff * ss(3.6, 2.4, abs(x - 0.3)) * (1.5 + 0.5 * fbm(x * 3, 1) + 0.12 * fbm(x * 14, z * 3)); const talus = cl(1 - hypot((x - 0.3) / 3.0, (z + 1.45) / 2.3)); y = max(y, 1.55 * talus); return y; };
  A.land(p, { w: 11, d: 9, n: 420, base: -0.6, h, color: (x, z, y, sl) => { const t = cl(1 - hypot((x - 0.3) / 3.0, (z + 1.45) / 2.3)); if (t > 0.01 && y < 1.62 && z > -1.6) return fbm(x * 8, z * 8) > 0 ? 0x8d857a : 0x7a7269; if (y > 2.7 + 0.8 * fbm(x * 2, z * 2) && sl < 3.4) return 0xf4f8fb; if (sl > 1.1) return fbm(x * 2, y * 9) > 0 ? 0x8a8279 : 0x6f6861; return fbm(x * 3, z * 3) > 0.03 ? 0x7f9a52 : 0x95a862; } });
  const L = []; for (let i = 0; i < 2600; i++) { const a = seed(i) * 2 * PI, q = sqrt(seed(i + 1)) * 1.12, x = 0.3 + 3.0 * q * cos(a), z = -1.45 + 2.3 * q * sin(a); if (z < -1.5) continue; const s = 0.025 + 0.085 * seed(i + 2) ** 2.5 + 0.2 * seed(i + 3) ** 14 + 0.08 * cl(q - 0.5) * seed(i + 4); L.push([x, h(x, z) + s * 0.35, z, s * 1.2, s * 0.8, s]); }
  gravel(p, L, { cols: [0xa79f93, 0x8c857b, 0xbdb6a8, 0x756f67] });
  [[-4.4, 0.8], [-3.9, 1.9], [4.3, 0.4], [4.0, 1.8], [-4.7, -0.5], [4.8, -0.8]].forEach(([x, z], i) => A.tree(p, x, h(x, z) - 0.03, z, 0.8 + 0.15 * (i % 2), 1));
  return { cliff: [0.3, 1.9, -1.6], talus: [0.8, 0.8, 0.0], snow: [2.2, 4.8, -3.4] };
}
// 달걀 껍데기 조각. 반쪽: 가장자리가 들쭉날쭉한 컵 모양
export function eggHalf(p, x, y, z, s = 1, { flip = false, turn = 0, tilt = 0, sd = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(tilt, turn, 0); if (flip) g.rotation.x += PI;
  const rim = u => 0.98 + 0.13 * sin(u * 2 * PI * 7 + sd) * sin(u * 2 * PI * 3) + 0.07 * sin(u * 2 * PI * 13);
  const at = (u, v, k) => { const th = u * 2 * PI, ph = PI - v * H * rim(u); return [0.62 * k * sin(ph) * cos(th), 0.8 * (1 + k * cos(ph)) - (1 - k) * 0.0, 0.62 * k * sin(ph) * sin(th)]; };
  patch(g, 120, 36, (u, v) => [...at(u, v, 1), hex(0xd9a873).lerp(hex(0xb98552), ss(0.8, 0.95, noise(u * 160, v * 50))).lerp(hex(0xe9c79c), 0.3 * noise(u * 20, v * 8))], vmat({ roughness: 0.55, side: THREE.FrontSide }), true);
  patch(g, 120, 36, (u, v) => [...at(u, v, 0.965), hex(0xf6efe3).multiplyScalar(0.94 + 0.08 * noise(u * 60, v * 30))], vmat({ roughness: 0.4, side: THREE.BackSide }), true);
  patch(g, 120, 1, (u, w) => [...at(u, 1, 1 - 0.035 * w), hex(0xfbf6ea)]);
  return g;
}
export function shard(p, x, y, z, s, sd = 1) {
  const g = grp(p, x, y, z); g.rotation.set(seed(sd) * 2.4 - 1.2, seed(sd + 1) * 6, seed(sd + 2) * 2.4 - 1.2);
  const n = 5 + floor(seed(sd + 3) * 3), rim = Array.from({ length: n }, (_, i) => { const a = i / n * 2 * PI + seed(sd + i) * 0.6, r = s * (0.55 + 0.75 * seed(sd + i * 3)); return [r * cos(a), r * sin(a)]; });
  for (const [k, c, dy] of [[1, 0xdcb888, 0], [1, 0xf7f1e6, -0.14]]) { const pos = [0, 0.35 * s + dy * s, 0], col = [], ix = []; const cc = hex(c); col.push(cc.r, cc.g, cc.b); rim.forEach(([a, b], i) => { pos.push(a * k, dy * s, b * k); col.push(cc.r, cc.g, cc.b); ix.push(0, 1 + ((i + 1) % n), 1 + i); }); mesh(g, geoOf(pos, col, ix), vmat({ roughness: 0.5, flatShading: true })); }
  return g;
}
// 말굽자석
export function horseshoe(p, x, z, { turn = 0, s = 1 } = {}) {
  const g = grp(p, x, 0.2 * s, z); g.scale.setScalar(s); g.rotation.y = turn;
  const red = paint(0xcc3b32, { roughness: 0.3 }), steel = metal(0xd4dade, { roughness: 0.24 });
  const bend = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.2, 24, 80, PI), red); bend.rotation.x = -H; bend.castShadow = true; g.add(bend);
  for (const k of [-1, 1]) { const leg = cyl(g, 0.2, 0.2, 0.65, red, k * 0.6, 0, 0.32); leg.rotation.x = H; const tip = cyl(g, 0.205, 0.205, 0.34, steel, k * 0.6, 0, 0.82); tip.rotation.x = H; }
  return g;
}
export function loupe(p, x, z, { turn = 0, s = 1 } = {}) {
  const g = grp(p, x, 0.12 * s, z); g.scale.setScalar(s); g.rotation.y = turn;
  torus(g, 0.78, 0.085, metal(0xc9ced4, { roughness: 0.2 }), 0, 0, 0).rotation.x = H;
  const lens = mesh(g, new THREE.SphereGeometry(0.76, 60, 24), new THREE.MeshPhysicalMaterial({ color: 0xcfe9f4, roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.3, depthWrite: false })); lens.scale.y = 0.14; lens.userData.noShadow = true;
  const neck = cyl(g, 0.09, 0.11, 0.34, metal(0xc9ced4, { roughness: 0.2 }), 0, 0, 0.98); neck.rotation.x = H;
  const hd = lathe(g, [[0, 0], [0.13, 0.02], [0.155, 0.2], [0.12, 0.6], [0.17, 1.2], [0.14, 1.34], [0, 1.36]], paint(0x2f3438, { roughness: 0.35 }), 0, 0, 1.12); hd.rotation.x = H;
  for (let i = 0; i < 5; i++) torus(g, 0.14, 0.012, paint(0x55606a), 0, 0, 1.55 + i * 0.09);
  return g;
}
// 빈 조흔판(긁은 자국 없는 판)은 streakPlate(color=null)로 그린다.
// ── 지구 ──
const ringPath = (g, ring, W, H_) => { ring.forEach(([lon, lat], i) => { const x = (lon + 180) / 360 * W, y = (90 - lat) / 180 * H_; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); };
function mask(keys, W, H_) { const cv = document.createElement('canvas'); cv.width = W; cv.height = H_; const g = cv.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff'; for (const k of keys) for (const poly of LAND[k]) { g.beginPath(); poly.forEach(r => ringPath(g, r, W, H_)); g.fill('evenodd'); } const d = g.getImageData(0, 0, W, H_).data, out = new Uint8Array(W * H_); for (let i = 0; i < W * H_; i++) out[i] = d[i * 4 + 3] > 120 ? 1 : 0; return out; }
const D = PI / 180, V3 = (lat, lon) => new THREE.Vector3(cos(lat * D) * cos(lon * D), sin(lat * D), -cos(lat * D) * sin(lon * D));
const euler = (lat, lon, ang) => new THREE.Quaternion().setFromAxisAngle(V3(lat, lon), ang * D);
const fit = (a1, a2, b1, b2) => { const frame = (p, q) => { const x = V3(...p), y = V3(...q); y.addScaledVector(x, -x.dot(y)).normalize(); return new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y)); }; const m = frame(b1, b2).multiply(frame(a1, a2).transpose()); return new THREE.Quaternion().setFromRotationMatrix(m); };
const NAM = () => euler(66.95, -12.02, 75.55);
const ANT = () => fit([-70, -5], [-68, 60], [-45, 17], [-36, 47]);
export const PLATES = () => [
  { k: ['af', 'other'], q: new THREE.Quaternion() },
  { k: ['sa'], q: euler(45.5, -32.2, 58) },
  { k: ['na', 'gl'], q: NAM() },
  { k: ['eu'], q: NAM().multiply(euler(88.5, 27.7, 38)) },
  { k: ['ar'], q: fit([13, 43.5], [28, 35], [12, 40.5], [27.5, 33]) },
  { k: ['in'], q: fit([8, 77.5], [23, 68.5], [-22, 54], [-4, 52]) },
  { k: ['mg'], q: fit([-12, 49], [-25, 45], [-2, 45], [-15, 41]) },
  { k: ['an'], q: ANT() },
  { k: ['au', 'nz'], q: ANT().multiply(fit([-35, 117], [-38, 145], [-66, 101], [-67, 138])) },
];
// t = 0 현재, 1 판게아
export function driftTex(t, { W = 2048, sea = [58, 130, 176], landc = [214, 186, 120], edge = [120, 92, 52] } = {}) {
  const H_ = W / 2, plates = PLATES().map(p => ({ m: mask(p.k, W, H_), inv: new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().slerp(p.q, t).invert())).elements }));
  const id = new Uint8Array(W * H_);
  for (let j = 0; j < H_; j++) { const lat = 90 - (j + 0.5) / H_ * 180, cl_ = cos(lat * D), sl = sin(lat * D); for (let i = 0; i < W; i++) { const lon = (i + 0.5) / W * 360 - 180, x = cl_ * cos(lon * D), y = sl, z = -cl_ * sin(lon * D); for (let n = 0; n < plates.length; n++) { const e = plates[n].inv, X = e[0] * x + e[3] * y + e[6] * z, Y = e[1] * x + e[4] * y + e[7] * z, Z = e[2] * x + e[5] * y + e[8] * z, la = Math.asin(max(-1, min(1, Y))) / D, lo = Math.atan2(-Z, X) / D; const px = min(W - 1, floor((lo + 180) / 360 * W)), py = min(H_ - 1, floor((90 - la) / 180 * H_)); if (plates[n].m[py * W + px]) { id[j * W + i] = n + 1; break; } } } }
  return paintMap(id, W, H_, { sea, landc, edge });
}
function paintMap(id, W, H_, { sea, landc, edge }) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H_; const g = cv.getContext('2d'), im = g.createImageData(W, H_), d = im.data;
  const R_ = round(W / 700) || 1;
  for (let j = 0; j < H_; j++) for (let i = 0; i < W; i++) { const k = j * W + i, v = id[k]; let c; const nb = (dx, dy) => id[min(H_ - 1, max(0, j + dy)) * W + ((i + dx + W) % W)];
    const n = noise(i * 0.035, j * 0.035) + 0.5 * noise(i * 0.12, j * 0.12);
    if (v) { const bd = nb(R_, 0) !== v || nb(-R_, 0) !== v || nb(0, R_) !== v || nb(0, -R_) !== v; const lat = abs(90 - (j + 0.5) / H_ * 180); c = bd ? edge : [landc[0] + 26 * (n - 0.75) - 26 * ss(0.45, 1.0, noise(i * 0.012, j * 0.012 + 7)) * 2, landc[1] + 14 * (n - 0.75), landc[2] + 16 * (n - 0.75)]; if (lat > 66 && !bd) c = c.map((q, t_) => mix(q, [236, 242, 245][t_], ss(66, 76, lat + 8 * (n - 0.75)))); }
    else { let near = 0; for (const s of [3, 7]) { const q = R_ * s; if (nb(q, 0) || nb(-q, 0) || nb(0, q) || nb(0, -q)) { near = s === 3 ? 1 : 0.5; break; } } c = [sea[0] + 62 * near + 10 * (n - 0.75), sea[1] + 52 * near + 12 * (n - 0.75), sea[2] + 30 * near + 14 * (n - 0.75)]; }
    d[k * 4] = c[0]; d[k * 4 + 1] = c[1]; d[k * 4 + 2] = c[2]; d[k * 4 + 3] = 255; }
  g.putImageData(im, 0, 0); return cv;
}
const texOf = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export function globeMap(p, cv, r = 2, lon = 0, lat = 0) {
  const tilt = grp(p, 0, 0, 0); tilt.rotation.x = lat * D; const g = grp(tilt, 0, 0, 0); g.rotation.y = -(lon + 90) * D;
  const m = mesh(g, new THREE.SphereGeometry(r, 160, 100), new THREE.MeshStandardMaterial({ map: texOf(cv), roughness: 0.55 })); m.userData.noShadow = true;
  const halo = mesh(p, new THREE.SphereGeometry(r * 1.025, 100, 60), new THREE.MeshBasicMaterial({ color: 0xbfe2f5, side: THREE.BackSide, transparent: true, opacity: 0.55 })); halo.userData.noShadow = true;
  return g;
}
// 층상 구조: 앞 위 1/4을 잘라낸 지구. 반지름 비율 = 6400, 5100→1300, 2900→3500, 지각 35km(선으로)
export const EARTHR = { R: 1, core: 3500 / 6400, inner: 1300 / 6400, crust: 0.978 };
export function layerFace(W = 1024) {
  const cv = document.createElement('canvas'); cv.width = cv.height = W; const g = cv.getContext('2d'), c = W / 2;
  const disc = (r, a, b) => { const gr = g.createRadialGradient(c, c, 0, c, c, r * c); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.beginPath(); g.arc(c, c, r * c, 0, 2 * PI); g.fill(); };
  disc(1, '#6b4a34', '#6b4a34'); disc(EARTHR.crust, '#e0662a', '#b9461f'); disc(EARTHR.core, '#ffb12e', '#ee8b1c'); disc(EARTHR.inner, '#fff2b0', '#ffd75a');
  for (let i = 0; i < 9000; i++) { const a = seed(i) * 2 * PI, r = sqrt(seed(i + 1)) * c * EARTHR.crust; g.fillStyle = seed(i + 2) < 0.5 ? 'rgba(90,30,10,.12)' : 'rgba(255,235,190,.14)'; g.beginPath(); g.arc(c + r * cos(a), c + r * sin(a), 2 + 4 * seed(i + 3), 0, 2 * PI); g.fill(); }
  g.strokeStyle = 'rgba(70,25,10,.75)'; g.lineWidth = 3.5; for (const r of [EARTHR.core, EARTHR.inner, EARTHR.crust]) { g.beginPath(); g.arc(c, c, r * c, 0, 2 * PI); g.stroke(); }
  return texOf(cv);
}
export { LAND, paintMap, mask, texOf, D };
// ── 평면 세계 지도 (글자 없음). 왼쪽 끝 경도 -20°, 위 80°N, 아래 70°S ──
export const MAP = { lon0: -20, top: 80, bot: -70 };
const BOUND = [
  [[-18,66],[-30,60],[-35,53],[-28,45],[-28,39],[-40,30],[-45,20],[-40,13],[-30,8],[-15,0],[-13,-15],[-14,-30],[-15,-45],[-5,-54]],
  [[-28,39],[-10,36],[3,37],[12,37],[16,37],[22,35],[30,34],[36,36],[45,37],[50,31],[57,26],[62,25]],
  [[36,36],[36,30],[40,20],[43,13],[50,13],[57,14]],
  [[57,14],[66,5],[68,-12],[70,-25],[45,-42],[20,-53],[-5,-54]],
  [[70,-25],[90,-42],[110,-50],[140,-52],[160,-60]],
  [[62,25],[68,30],[73,35],[80,31],[90,27],[96,28],[95,22],[92,13],[94,4],[101,-6],[112,-10],[124,-10],[132,-6]],
  [[132,-6],[133,-2],[142,-3],[152,-6],[160,-11],[168,-19],[172,-22],[-175,-17],[-176,-26],[-180,-37],[175,-42],[166,-47],[160,-60]],
  [[122,23],[128,27],[131,31],[137,34],[142,36],[145,42],[152,46],[161,53],[170,52],[-175,51],[-160,54],[-148,60],[-138,57],[-128,50],[-124,40],[-117,33],[-110,24]],
  [[-110,24],[-106,13],[-103,2],[-110,-15],[-112,-30],[-110,-45],[-135,-55],[-160,-65],[160,-60]],
  [[122,23],[121,17],[127,9],[128,1],[133,-2]],
  [[142,36],[143,27],[147,19],[145,12],[137,9],[128,1]],
  [[-106,22],[-97,15],[-87,11],[-82,7],[-79,7],[-81,-3],[-80,-10],[-72,-18],[-71,-33],[-75,-46],[-70,-55]],
  [[-90,15],[-83,18],[-72,20],[-62,19],[-61,12],[-70,12],[-79,9]],
  [[-70,-55],[-55,-54],[-30,-55],[-27,-59],[-5,-54]],
  [[-103,2],[-95,2],[-82,4]],
];
const mx = (lon, W) => ((((lon - MAP.lon0) % 360) + 360) % 360) / 360 * W, my = (lat, H_) => (MAP.top - lat) / (MAP.top - MAP.bot) * H_;
const along = (line_, step, f) => { for (let i = 0; i + 1 < line_.length; i++) { let [a, b] = line_[i], [c, d] = line_[i + 1], dl = ((c - a + 540) % 360) - 180; const n = max(1, round(hypot(dl, d - b) / step)); for (let k = 0; k < n; k++) f(a + dl * k / n, b + (d - b) * k / n, i + k / n); } };
export function worldMap({ plates = false, quakes = false, volcanoes = false, W = 2400 } = {}) {
  const H_ = round(W * (MAP.top - MAP.bot) / 360), cv = document.createElement('canvas'); cv.width = W; cv.height = H_; const g = cv.getContext('2d');
  g.fillStyle = '#a9d4ea'; g.fillRect(0, 0, W, H_);
  const draw = (keys, style, stroke, lw) => { g.fillStyle = style; g.strokeStyle = stroke; g.lineWidth = lw; g.lineJoin = 'round'; for (const k of keys) for (const poly of LAND[k]) for (const off of [-W, 0, W]) { g.beginPath(); poly.forEach(r => { let prev = null, shift = 0; r.forEach(([lon, lat], i) => { let x = mx(lon, W) + shift; if (prev !== null) { if (x - prev > W / 2) { shift -= W; x -= W; } else if (prev - x > W / 2) { shift += W; x += W; } } prev = x; i ? g.lineTo(x + off, my(lat, H_)) : g.moveTo(x + off, my(lat, H_)); }); g.closePath(); }); g.fill('evenodd'); if (lw) g.stroke(); } };
  const keys = Object.keys(LAND).filter(k => k !== 'an');
  draw(keys, '#d7edf7', '#d7edf7', 18); draw(keys, '#9b8456', '#9b8456', 5); draw(keys, '#ead9a8', '#ead9a8', 1.3);
  if (plates) { g.lineCap = 'round'; for (const L_ of BOUND) along(L_, 0.8, (lon, lat) => { g.fillStyle = '#c2402f'; g.beginPath(); g.arc(mx(lon, W), my(lat, H_), 4.2, 0, 2 * PI); g.fill(); }); }
  let s = 1;
  if (quakes) BOUND.forEach((L_, n) => along(L_, 1.6, (lon, lat) => { const sub = [5, 6, 7, 11].includes(n), cnt = sub ? 3 : 1; for (let k = 0; k < cnt; k++) { s++; const j = sub ? 3.4 : 1.6; g.fillStyle = 'rgba(205,55,40,.86)'; g.beginPath(); g.arc(mx(lon + (seed(s) - 0.5) * j * 2 * seed(s + 1), W), my(lat + (seed(s + 2) - 0.5) * j * 2 * seed(s + 3), H_), 4.6 + 2.6 * seed(s + 4), 0, 2 * PI); g.fill(); } }));
  if (volcanoes) {
    const tri = (lon, lat) => { const x = mx(lon, W), y = my(lat, H_), r = 14; g.fillStyle = '#e0561f'; g.strokeStyle = '#6e240c'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * 0.95, y + r * 0.7); g.lineTo(x - r * 0.95, y + r * 0.7); g.closePath(); g.fill(); g.stroke(); };
    const ring = (n, step, off = 0) => along(BOUND[n], step, (lon, lat) => { s++; tri(lon - off + (seed(s) - 0.5) * 2, lat + (seed(s + 1) - 0.5) * 2); });
    ring(7, 7); ring(11, 7); ring(9, 8); ring(10, 9); ring(6, 9);
    along(BOUND[5].slice(8), 5, (lon, lat) => tri(lon, lat + 1.5));
    [[-19,65],[-28,39],[-31,38],[-14,-8],[-13,-37],[15,37.7],[14,40.8],[25,36.4],[36,-3],[37,1],[39,9],[41,13],[44,39],[52,36],[-155,19.5],[-91,0],[-62,16],[-61,14]].forEach(q => tri(...q));
  }
  return cv;
}
export function mapPlane(p, cv, w = 12) {
  const h = w * cv.height / cv.width, m = mesh(p, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texOf(cv), toneMapped: false })); m.userData.noShadow = true;
  const q = (lon, lat) => [-w / 2 + mx(lon, w), h / 2 - my(lat, h), 0];
  return { tl: [-w / 2, h / 2, 0], br: [w / 2, -h / 2, 0], korea: q(127.5, 36.5) };
}
