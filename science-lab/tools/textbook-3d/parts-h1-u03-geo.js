// 고1 통합과학1 3단원 「시스템과 상호작용」 3D 부품 1: 화산섬, 판 경계 단면, 지표 풍경.
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } from './parts.js';
import { seed, ball, cloud } from './parts-water.js';
import { N, cl, ss, mix, fbm, noise, land, tree, grass, boulder, pebble, plume, house, reeds } from './parts-land.js';
const PI = Math.PI, H = PI / 2, { sin, cos, exp, abs, max, min, hypot, sqrt, pow, atan2, floor } = Math;
export const C = c => new THREE.Color(c);
export const V = a => new THREE.Vector3(...a);
export const quiet = m => { m.userData.noShadow = true; return m; };
export const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });

export function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
export function canvasTex(w, h, draw, o = {}) { const t = new THREE.CanvasTexture(canvas(w, h, draw)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; Object.assign(t, o); return t; }
export function sky(p, stops) {
  const t = canvasTex(8, 512, g => { const q = g.createLinearGradient(0, 0, 0, 512); stops.forEach(([a, c]) => q.addColorStop(a, c)); g.fillStyle = q; g.fillRect(0, 0, 8, 512); });
  p.parent.background = t;
}

// ── 새(갈매기): 몸·머리·부리·꼬리·굽은 날개
function wingGeo(side, lift) {
  const s = new THREE.Shape(); s.moveTo(0, 0.14); s.bezierCurveTo(0.25, 0.22, 0.45, 0.2, 0.62, 0.12); s.lineTo(1.08, -0.08); s.bezierCurveTo(0.8, -0.1, 0.55, -0.12, 0.3, -0.13); s.lineTo(0, -0.12); s.lineTo(0, 0.14);
  const g = new THREE.ShapeGeometry(s, 24), a = g.attributes.position, col = [], c = new THREE.Color();
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setXYZ(i, x * side, lift * sin(min(1, x / 0.55) * H) - 0.14 * lift * ss(0.55, 1.08, x) * 1.6, y); c.set(x > 0.82 ? 0x3a3f46 : x > 0.55 ? 0xaab4bd : 0xf4f5f3); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
export function gull(p, x, y, z, s = 1, { turn = 0, flap = 0.28, sit = false, tilt = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0, turn, tilt);
  const white = matte(0xf6f6f2, { roughness: 0.75 }), grey = matte(0x9ea9b3, { roughness: 0.8 }), yellow = matte(0xf0b62f), dark = matte(0x33373d);
  const h = sit ? 0.3 : 0;
  const bd = lathe(g, [[0, -0.42], [0.05, -0.38], [0.12, -0.22], [0.17, 0.0], [0.15, 0.18], [0.09, 0.3], [0, 0.34]], white, 0, h, 0, 32); bd.rotation.x = H;
  ball(g, 0, h + 0.09, 0.32, 0.1, 0.095, 0.11, white);
  const bk = lathe(g, [[0.042, 0], [0.028, 0.1], [0, 0.17]], yellow, 0, h + 0.075, 0.41, 14); bk.rotation.x = H;
  for (const k of [-1, 1]) ball(g, k * 0.075, h + 0.115, 0.36, 0.016, 0.016, 0.016, dark);
  const tail = lathe(g, [[0, 0], [0.07, 0.02], [0.11, 0.2], [0, 0.24]], white, 0, h + 0.01, -0.36, 4); tail.rotation.x = -H; tail.scale.set(1.2, 1, 0.3);
  if (sit) {
    for (const k of [-1, 1]) { const w = ball(g, k * 0.145, h + 0.04, -0.08, 0.05, 0.12, 0.33, grey); w.rotation.x = -0.12; ball(g, k * 0.11, h + 0.03, -0.4, 0.028, 0.04, 0.14, dark); line(g, [k * 0.07, h - 0.1, 0], [k * 0.075, 0.015, 0.02], yellow, 0.016); for (const q of [-0.05, 0, 0.05]) line(g, [k * 0.075, 0.015, 0.02], [k * 0.075 + q, 0.008, 0.12], yellow, 0.01); }
  } else {
    for (const k of [-1, 1]) { const w = mesh(g, wingGeo(k, flap), matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 }), k * 0.09, h + 0.05, 0.02); w.userData.noShadow = true; }
  }
  return g;
}

// 흘러내리는 물줄기(폭포) 리본
export function fallSheet(p, pts, w0, w1) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), n = 60, m = 12, pos = [], uv = [], ix = [];
  for (let i = 0; i <= n; i++) { const t = i / n, q = c.getPoint(t), w = mix(w0, w1, t); for (let j = 0; j <= m; j++) { const u = j / m - 0.5; pos.push(q.x + u * w * (1 + 0.12 * sin(t * 13 + j)), q.y, q.z + 0.07 * cos(u * PI) + 0.02 * sin(j * 2.1 + t * 9)); uv.push(j / m, 1 - t); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const o = i * (m + 1) + j; ix.push(o, o + m + 1, o + 1, o + 1, o + m + 1, o + m + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  const map = canvasTex(128, 512, (x, W, Hh) => { x.fillStyle = 'rgba(214,240,250,0.88)'; x.fillRect(0, 0, W, Hh); for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(255,255,255,${0.35 + 0.6 * seed(i + 2)})`; x.fillRect(seed(i) * W, seed(i * 3) * Hh, 1.5 + 4 * seed(i * 5), 30 + 120 * seed(i * 7)); } for (let i = 0; i < 24; i++) { x.fillStyle = 'rgba(110,180,215,0.45)'; x.fillRect(seed(i + 40) * W, seed(i * 9) * Hh, 2 + 3 * seed(i), 40 + 90 * seed(i + 8)); } });
  return quiet(mesh(p, g, new THREE.MeshPhysicalMaterial({ map, transparent: true, opacity: 0.95, side: THREE.DoubleSide, roughness: 0.2, emissive: 0x6d93a6, emissiveIntensity: 0.25, depthWrite: false })));
}
// 땅에 붙어 흐르는 띠(용암, 냇물). pts = [[x,z]…], wf(t) 너비, col(t,u,x,z) 색
export function drape(p, pts, hf, wf, col, mat, { n = 160, m = 14, lift = 0.035, dome = 0.05 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal'), pos = [], cs = [], ix = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, q = c.getPoint(t), d = c.getTangent(t), w = wf(t) * (1 + 0.45 * fbm(t * 17, q.x * 3));
    for (let j = 0; j <= m; j++) { const u = j / m * 2 - 1, x = q.x - d.z * u * w, z = q.z + d.x * u * w, k = col(t, u, x, z); pos.push(x, hf(x, z) + lift + dome * (1 - u * u), z); cs.push(k.r, k.g, k.b); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const o = i * (m + 1) + j; ix.push(o, o + 1, o + m + 1, o + 1, o + m + 2, o + m + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.setIndex(ix); g.computeVertexNormals();
  return quiet(mesh(p, g, mat));
}
const lavaMat = () => new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide });
export const lavaCol = (t, u, x, z) => {
  const e = abs(u) + 0.5 * fbm(x * 7, z * 7), crust = fbm(x * 11 + 3, z * 5.5);
  const c = C(0xffd84a).lerp(C(0xff7a12), ss(0.05, 0.4, e)).lerp(C(0xd9340a), ss(0.4, 0.68, e)).lerp(C(0x35201e), ss(0.68, 0.92, e));
  return c.lerp(C(0x3a2320), cl((crust - 0.06 + 0.12 * t) * 5) * ss(0.18, 0.5, e + t * 0.4));
};
export function lavaFlow(p, pts, hf, w, o = {}) { return drape(p, pts, hf, t => w * (0.55 + 0.75 * t) * (t > 0.94 ? sqrt(max(0.05, (1 - t) / 0.06)) : 1), lavaCol, lavaMat(), { n: 220, m: 16, ...o }); }
const foamPuffs = (p, x, y, z, rx, rz, n, s, sd = 1) => N(n, i => cloud(p, x + (seed(i + sd) - 0.5) * 2 * rx, y + 0.12 * seed(i * 3 + sd), z + (seed(i * 5 + sd) - 0.5) * 2 * rz, s * (0.6 + 0.8 * seed(i * 7 + sd)), 0.7, 0xffffff));
export const foamLine = (p, pts, r = 0.04, y = 0.03) => tube(p, pts.map(([x, z]) => [x, y, z]), r, matte(0xf8fdff, { emissive: 0x8fb4c4, emissiveIntensity: 0.3 }), { n: pts.length * 8 });
export function breaker(p, x, z, len, s = 1, turn = 0) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const water = new THREE.MeshPhysicalMaterial({ color: 0x3fa6c8, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.92 }), white = matte(0xfafdff, { emissive: 0x9ab8c6, emissiveIntensity: 0.3 });
  const body = N(30, i => { const t = i / 29 - 0.5; return [t * len, 0.02 + 0.09 * s * cos(t * PI) * (1 + 0.2 * sin(i * 1.3)), 0.06 * sin(i * 0.5)]; });
  tube(g, body, 0.075 * s, water, { n: 100 }); tube(g, body.map(([a, b, c]) => [a, b + 0.06 * s, c + 0.03 * s]), 0.028 * s, white, { n: 100 });
  N(70, i => { const t = seed(i + x) - 0.5, r = 0.012 + 0.03 * seed(i * 3); ball(g, t * len, 0.05 + 0.16 * s * cos(t * PI) * seed(i * 5 + z), 0.06 + 0.12 * seed(i * 7), r, r, r, white); });
}
// 현무암 주상 절리(육각 기둥 다발)
export function columns(p, list, { col = 0x46444a } = {}) {
  list.forEach(([x, z, h, r, y0 = -0.4], i) => {
    const c = C(col).multiplyScalar(0.82 + 0.4 * seed(i * 7 + 1)), m = matte(c, { flatShading: true, roughness: 0.95 });
    const g = new THREE.CylinderGeometry(r, r * 1.04, h - y0, 6, 6), a = g.attributes.position;
    for (let k = 0; k < a.count; k++) { const yy = a.getY(k), q = 1 + 0.12 * fbm(a.getX(k) * 9 + i, yy * 4); a.setX(k, a.getX(k) * q); a.setZ(k, a.getZ(k) * q); }
    g.computeVertexNormals(); const q = mesh(p, g, m, x, y0 + (h - y0) / 2, z); q.rotation.y = 0.5 + 0.35 * seed(i * 3);
    const cap = new THREE.CylinderGeometry(r * 0.96, r * 0.98, 0.05, 6); const cm = mesh(p, cap, matte(C(col).multiplyScalar(1.25), { flatShading: true }), x, h + 0.02, z); cm.rotation.y = q.rotation.y;
  });
}
const rockN = (x, z) => abs(fbm(x * 1.7 + 3, z * 1.7)) * 1.2 + fbm(x * 4.6, z * 4.6) * 0.3;

// ── 여는 그림: 화산섬 해안(산·용암·화산재 / 바다·파도·폭포 / 하늘·구름 / 풀·바닷새)
export function openIsland(p) {
  sky(p, [[0, '#6fb0e0'], [0.45, '#a9d4ef'], [0.62, '#e8f3f7'], [1, '#e8f3f7']]);
  const vx = 1.5, vz = -6.2, R = 5.0, Hv = 4.5, v = 0.6;
  const cone = (x, z) => { const dx = x - vx, dz = z - vz, r = hypot(dx, dz), a = atan2(dz, dx); if (r >= R) return 0; const gully = 0.2 * sin(a * 17 + 3 * fbm(x, z)) * ss(v, v + 0.8, r) * ss(R, R - 1.2, r) + 0.45 * fbm(x * 1.6, z * 1.6) * ss(v + 0.1, v + 0.9, r); return r < v ? Hv - 0.45 * (1 - (r / v) ** 2) : Hv * pow((R - r) / (R - v), 1.45) + gully * min(1, (R - r)); };
  const coast = x => -0.3 + 0.35 * sin(x * 1.9) + 5.6 * ss(-0.6, 3.6, x) + 9 * ss(3.6, 5.6, x) + 0.25 * fbm(x * 3, 2);
  const back = x => -7.4 + 1.6 * ss(-1.5, -4.5, x) - 1.0 * ss(3, 7, x) + 0.9 * fbm(x * 0.8, 9);
  const cliff = (x, z) => { const inx = ss(-2.15, -2.45, x + 0.15 * fbm(z * 2, 1)), inz = ss(0.12, -0.05, z + 0.1 * fbm(x * 3, 4)) * ss(-4.6, -2.6, z + 0.5 * fbm(x, 2)); return inx * inz * (2.35 + 0.35 * fbm(x * 0.9, z * 0.9) + 0.25 * ss(-4.4, -5.6, x)); };
  const h = (x, z) => {
    const s = coast(x) - z, sb = z - back(x), m = cone(x, z), c = cliff(x, z);
    let y = s > 0 ? 0.08 + min(0.55, s * 0.14) + 0.16 * rockN(x, z) * min(1, s) : max(-0.8, s * 0.5);
    if (sb < 0) y = min(y, max(-0.8, sb * 0.8));
    if (x < -2.15 && z > 0.05) y = -0.8;
    if (m > 0.05) y = max(y, m + 0.1);
    if (c > 0.05) y = max(y, c);
    const stream = exp(-(((x + 3.55 - 0.25 * sin(z * 1.4) * ss(0, -1.5, z)) / 0.3) ** 2));
    if (c > 1.2) y -= 0.14 * stream;
    return y;
  };
  const zc = [x => 2.35 + 0.22 * sin(x * 1.6 + 1), x => 4.0 + 0.3 * sin(x * 1.1 + 2), x => 1.05 + 0.12 * sin(x * 2.3)];
  const swell = (x, z) => { let y = 0, f = 0; zc.forEach((q, i) => { const d = z - q(x), env = ss(-0.45, 0.2, fbm(x * 0.9 + i * 7, i)) * ss(0.02, 0.5, -(h(x, z))); const k = exp(-((d / (d < 0 ? 0.26 : 0.1)) ** 2)) * env; y += [0.16, 0.19, 0.08][i] * k; f = max(f, k * ss(-0.1, 0.1, -d + 0.07) * ss(0.45, 0.85, k)); }); y += 0.022 * sin(x * 2.1 + z * 4.3 + 3 * fbm(x, z)) + 0.014 * sin(x * 5.3 - z * 3.1); return [y, f]; };
  land(p, { w: 26, d: 32, n: 600, h, base: -4, layers: [0x3c3a3e, 0x4a4548, 0x34323a], color: (x, z, y, sl) => {
    const dark = C(0x48434a).lerp(C(0x2f2d34), cl(0.5 + 2 * fbm(x * 2.6, z * 2.6))).lerp(C(0x6a615f), cl(fbm(x * 1.1 + 7, y * 2.4) * 2.4));
    const green = C(0x55803c).lerp(C(0x8db255), cl(0.5 + 1.8 * fbm(x * 0.9, z * 0.9)));
    const m = cone(x, z);
    if (m > 0.35 && !(x < -2.15 && cliff(x, z) > m)) { const hi = ss(1.5, 3.0, m + 0.7 * fbm(x * 2.2, z * 2.2)); return C(0x5d7650).lerp(C(0x3f6436), cl(0.5 + fbm(x * 3, z * 3) * 2.4)).lerp(dark, hi).lerp(C(0x8a6a58), ss(3.6, 4.4, m)); }
    if (x < -2.1 && y > 1.2) return sl > 2.6 ? dark : green.lerp(dark, cl(fbm(x * 2.2 + 1, z * 2.2) * 3 - 0.4));
    if (x < -2.1 && y > 0.3) return dark;
    const s = coast(x) - z;
    return dark.clone().lerp(green, cl((s - 1.1) * 0.55 + fbm(x * 2.4, z * 2.4) * 2.6 - 0.35) * cl(1.6 - y)); },
    water: (x, z) => (h(x, z) < 0.3 ? swell(x, z)[0] : -9),
    wcolor: (x, z, dep) => { const f = swell(x, z)[1], lace = cl((noise(x * 9, z * 9) + noise(x * 21, z * 21) - 0.75) * 2.2);
      return C(0x125a8e).lerp(C(0x2a8ab8), cl(0.5 + 2.2 * fbm(x * 0.55, z * 1.7))).lerp(C(0x62c2cf), cl(1 - dep * 2.4)).lerp(C(0xa5d8e6), cl((noise(x * 3.2, z * 9) - 0.7) * 3)).lerp(C(0x74b0d8), ss(-7, -15, z))
        .lerp(C(0xffffff), cl(f * (0.6 + lace * 0.9) + lace * ss(0.3, 0.04, dep) * 1.4 + ss(0.09, 0.02, dep))); } });
  const cols = [];
  for (let i = 0; i < 46; i++) { const x = -6.4 + i * 0.094; if (x > -2.15) break; if (abs(x + 3.55) < 0.42) continue; const top = cliff(x, -0.35) * (0.9 + 0.1 * seed(i)); cols.push([x, 0.05 + 0.08 * sin(i * 2.1), top - 0.02 - 0.18 * seed(i * 3), 0.115]); if (i % 2 === 0) cols.push([x + 0.05, 0.27 + 0.05 * seed(i), top * (0.28 + 0.45 * seed(i * 5 + 2)), 0.12]); }
  for (let i = 0; i < 8; i++) cols.push([-3.55 + (i - 3.5) * 0.11, -0.12, 2.0 + 0.1 * seed(i), 0.1]);
  for (let i = 0; i < 9; i++) cols.push([-2.18 + 0.02 * sin(i), -0.1 - i * 0.19, 2.25 - 0.1 * seed(i + 4) - i * 0.06, 0.11]);
  columns(p, cols);
  const topY = cliff(-3.55, -0.3);
  fallSheet(p, [[-3.55, topY - 0.12, -0.25], [-3.55, topY - 0.1, 0.06], [-3.55, topY - 0.42, 0.3], [-3.56, topY - 1.3, 0.47], [-3.56, 0.02, 0.62]], 0.46, 0.78);
  drape(p, [[-3.55, -0.2], [-3.38, -0.9], [-3.7, -1.6], [-3.45, -2.4], [-3.6, -3.1]], h, t => 0.2 * (1 - 0.7 * t), (t, u, x, z) => C(0x8fd2e6).lerp(C(0x3d9cc4), cl(0.4 + fbm(x * 6, z * 3) * 3)).lerp(C(0xffffff), ss(0.75, 1, abs(u))), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.1, side: THREE.DoubleSide }), { lift: 0.02, dome: 0.01 });
  foamPuffs(p, -3.56, 0.06, 0.75, 0.55, 0.22, 24, 0.44, 3);
  for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 0.25 + 0.85 * seed(i + 71); const q = ball(p, -3.56 + cos(a) * r, 0.04, 0.82 + sin(a) * r * 0.35, 0.05 + 0.05 * seed(i), 0.015, 0.03, matte(0xf6fcff)); quiet(q); }
  for (let i = 0; i < 260; i++) { const k = i % 3, x = -5.6 + seed(i + 11) * 7.4, z = zc[k](x) + 0.03 + 0.09 * seed(i + 13), s = swell(x, z); if (s[1] < 0.05 && seed(i) > 0.15) continue; const r = 0.01 + 0.026 * seed(i + 17); quiet(ball(p, x, s[0] + 0.03 * seed(i + 19), z - 0.08, r, r * 0.8, r, matte(0xfbfdff, { emissive: 0x7d929c, emissiveIntensity: 0.25 }))); }
  for (const [x, z, s] of [[-1.55, 1.45, 0.34], [-1.0, 1.75, 0.18], [-4.6, 2.9, 0.42], [-4.1, 3.15, 0.2], [0.4, 1.6, 0.2], [1.1, 3.4, 0.3], [2.2, 5.1, 0.38], [-2.5, 0.6, 0.22], [-5.1, 0.7, 0.28]]) { boulder(p, x, 0.02, z, s, 0x3c3a42); foamPuffs(p, x, -0.02, z + s * 0.6, s * 0.9, 0.08, 3, 0.22, x); }
  for (let i = 0; i < 150; i++) { const x = -0.4 + seed(i + 31) * 6.0, z = coast(x) - 0.1 - seed(i + 32) ** 1.6 * 3.0, y = h(x, z); if (y > 0.03 && cone(x, z) < 0.5) boulder(p, x, y, z, 0.04 + 0.16 * seed(i + 33) ** 3, i % 3 ? 0x3a3840 : 0x56505a); }
  grass(p, [-0.6, 6.5, -3.0, 7.5], { n: 11000, h, size: 0.13, cols: [0x6f9c3a, 0x8fbb4e, 0xa9c864, 0x557f32], skip: (x, z) => coast(x) - z < 0.7 || fbm(x * 1.5 + 4, z * 1.5) < -0.02 || cone(x, z) > 0.9 });
  grass(p, [1.0, 6.0, 0.5, 5.5], { n: 1500, h, size: 0.24, cols: [0x7f9c3c, 0x9fb54a, 0x6c8a30], skip: (x, z) => coast(x) - z < 1.0 || fbm(x * 2.3, z * 2.3 + 9) < 0.06 });
  grass(p, [-6.5, -2.4, -3.0, -0.15], { n: 4200, h, size: 0.12, cols: [0x6f9c3a, 0x8fbb4e, 0x557f32], skip: (x, z) => abs(x + 3.5) < 0.36 || h(x, z) < 1.6 });
  for (const [x, z, s] of [[-4.6, -1.2, 0.75], [-5.0, -2.2, 0.9], [-2.75, -1.5, 0.6], [-4.3, -2.6, 0.8], [-2.9, -2.4, 0.7]]) tree(p, x, h(x, z) - 0.06, z, s, x < -4.5 ? 1 : 0);
  for (let i = 0; i < 90; i++) { const x = 1.0 + seed(i + 91) * 4.6, z = 0.4 + seed(i + 92) * 4.6, y = h(x, z); if (coast(x) - z < 1.0 || y < 0.05) continue; line(p, [x, y, z], [x, y + 0.11, z], matte(0x6b8530), 0.008); ball(p, x, y + 0.125, z, 0.03, 0.022, 0.03, matte([0xf6ecd0, 0xf2c94e, 0xf29cb0][i % 3])); }
  const onCone = (r, a) => [vx + r * cos(a), vz + r * sin(a)];
  const flow = (a0, a1, len, w, wig) => N(26, i => { const t = i / 25, r = mix(0.45, len, t), a = mix(a0, a1, t) + wig * sin(t * 9.5) * (0.3 + t); return onCone(r, a); });
  lavaFlow(p, flow(1.45, 1.12, 3.9, 0.085, 0.07), h, 0.14);
  lavaFlow(p, flow(2.0, 2.2, 2.7, 0.06, 0.08), h, 0.09);
  const east = flow(1.0, 0.66, 4.2, 0.12, 0.09), end = east[east.length - 1];
  lavaFlow(p, [...east, ...N(10, i => { const t = (i + 1) / 10; return [mix(end[0], 3.7, t) + 0.16 * sin(t * 7), mix(end[1], 2.6, t)]; })], h, 0.17);
  quiet(mesh(p, new THREE.CircleGeometry(v * 0.82, 40), basic(0xff8a1c), vx, Hv - 0.28, vz)).rotation.x = -H;
  plume(p, vx, Hv + 0.15, vz, 0.92, { lean: 0.85, n: 60, dark: 0x57504e });
  plume(p, vx + 0.1, Hv + 0.5, vz + 0.3, 0.6, { lean: 1.1, n: 30, dark: 0x8a827e });
  cloud(p, vx, Hv + 0.05, vz + 0.4, 0.75, 0.55, 0xf08a3c);
  for (let i = 0; i < 16; i++) { const a = PI * (0.1 + 0.8 * seed(i + 5)), r = 0.45 + 0.75 * seed(i + 21); boulder(p, vx + cos(a) * r, Hv + sin(a) * r * 0.9, vz + 0.6 + (seed(i) - 0.5), 0.03 + 0.04 * seed(i + 2), i % 3 ? 0x3c3433 : 0xe4641c); }
  for (const [x, y, s] of [[-4.0, 5.6, 1.7], [-2.1, 4.9, 1.0], [-5.4, 3.9, 1.1], [5.4, 3.2, 1.0]]) cloud(p, x, y, -9, s, 0.95, 0xffffff);
  gull(p, -2.35, 3.95, 0.5, 0.62, { turn: 0.9, flap: 0.3 }); gull(p, -1.15, 3.25, -1.0, 0.45, { turn: 0.6, flap: -0.12 }); gull(p, -3.9, 3.75, -1.5, 0.4, { turn: 1.2, flap: 0.36 }); gull(p, -0.3, 4.55, -2.0, 0.34, { turn: 1.0, flap: 0.15 }); gull(p, -4.55, 1.35, 1.6, 0.5, { turn: -0.9, flap: 0.34 });
  for (const [x, z, tn, s, y] of [[1.9, 3.1, -0.7, 0.62], [2.7, 3.55, 0.9, 0.56], [-4.6, 2.9, 0.5, 0.5, 0.33]]) gull(p, x, y ?? max(0, h(x, z)), z, s, { turn: tn, sit: true });
  const at3 = ([x, z]) => [x, h(x, z) + 0.1, z];
  return { volcano: [vx - 0.9, 2.6, vz + 1.6], smoke: [vx + 0.8, Hv + 1.6, vz], lava: at3(east[14]), fall: [-3.55, 1.2, 0.5], sea: [-1.6, 0, 3.2], wave: [-2.6, 0.18, zc[0](-2.6)], rock: [-2.3, 1.2, 0.3], grass: at3([2.6, 2.4]), bird: [-2.35, 3.95, 0.5] };
}

// ── 바다 위 작은 화산섬(섬에 생물이 자리 잡는 모습 / 분화하는 모습)
export function isle(p, { erupt = false } = {}) {
  sky(p, erupt ? [[0, '#7f97ad'], [0.5, '#c8d2d8'], [0.66, '#e9e3d8'], [1, '#e9e3d8']] : [[0, '#79b8e6'], [0.5, '#bfe0f4'], [0.66, '#eef7f8'], [1, '#eef7f8']]);
  const R = (a) => 1 + 0.12 * sin(3 * a + 1) + 0.07 * sin(5 * a) + 0.05 * sin(9 * a + 2);
  const cx = -1.3, cz = -1.6, Hc = 3.0, v = 0.42;
  const h = (x, z) => {
    const a = atan2(z / 0.62, x), q = hypot(x / 5.2, z / 3.2) / R(a);
    if (q > 1.25) return -0.8;
    const west = ss(-1.2, -3.4, x), edge = ss(1.0, mix(0.55, 0.9, west), q);
    let y = q < 1 ? mix(0.1, 0.55 + 0.45 * (1 - q), ss(1, 0.72, q)) + 0.12 * fbm(x * 1.6, z * 1.6) : -(q - 1) * 2.4;
    y += west * edge * (0.85 + 0.25 * fbm(x * 2.5, z * 2.5)) * ss(-3.0, -1.0, z) ;
    const d = hypot(x - cx, z - cz), Rc = 2.6;
    if (d < Rc) { const m = d < v ? Hc - 0.35 * (1 - (d / v) ** 2) : Hc * pow((Rc - d) / (Rc - v), 1.35) + 0.22 * fbm(x * 2.4, z * 2.4) * ss(v, v + 0.5, d) + 0.07 * sin(atan2(z - cz, x - cx) * 15) * ss(v, v + 0.6, d); y = max(y, m + 0.25); }
    return y;
  };
  const cone = (x, z) => max(0, 1 - hypot(x - cx, z - cz) / 2.6);
  land(p, { w: 24, d: 20, n: 600, h, base: -4, layers: [0x4a4348, 0x6a5a52, 0x3d3a40], color: (x, z, y, sl) => {
    const rock = C(0x55494a).lerp(C(0x7d6a60), cl(fbm(x * 1.2 + 2, y * 4) * 2.6)).lerp(C(0x3a363c), cl(0.3 + 2 * fbm(x * 3, z * 3)));
    const green = C(0x5c8a3e).lerp(C(0x99bb57), cl(0.5 + 2 * fbm(x * 1.2, z * 1.2)));
    if (y < 0.16) return C(0x8a7f74).lerp(C(0xc9b08a), ss(0.3, 2.5, x));
    if (sl > 1.25) return rock;
    const m = cone(x, z);
    return green.lerp(rock, cl((m - (erupt ? 0.12 : 0.28)) * 3.2 + fbm(x * 2.6, z * 2.6) * 1.8 + (erupt ? 0.35 * ss(-0.5, -2.5, x) : -0.2))); },
    water: (x, z) => (h(x, z) < 0.3 ? 0 : -9),
    wcolor: (x, z, dep) => { const lace = cl((noise(x * 9, z * 9) + noise(x * 21, z * 21) - 0.75) * 2.2), ring = exp(-(((dep - 0.3 - 0.06 * sin(x * 4 + z * 3)) / 0.06) ** 2)); return C(erupt ? 0x2b5f84 : 0x1a6fa6).lerp(C(erupt ? 0x4a84a0 : 0x3b9cc8), cl(0.5 + 2.2 * fbm(x * 0.5, z * 1.9))).lerp(C(0x86cfd6), cl(1 - dep * 2.0)).lerp(C(0xcfe9ee), cl((noise(x * 3, z * 9) - 0.69) * 3)).lerp(C(0xa8cbe0), ss(-5, -9.5, z)).lerp(C(0xffffff), cl(ss(0.16, 0.03, dep) * (0.55 + lace) + ring * lace * 1.6 + lace * ss(0.5, 0.1, dep) * 0.8)); } });
  const cols = [];
  for (let i = 0; i < 30; i++) { const a = PI * 0.7 + i * 0.026, dir = [cos(a), sin(a) * 0.62]; let lo = 0.4, hi = 7; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; h(m * dir[0], m * dir[1]) > 0.5 ? (lo = m) : (hi = m); } const x = lo * dir[0], z = lo * dir[1], top = h(x * 0.93, z * 0.93); cols.push([x + 0.06 * dir[0], z + 0.06 * dir[1], top - 0.06 - 0.12 * seed(i * 3), 0.12]); if (i % 2) cols.push([x + 0.24 * dir[0], z + 0.24 * dir[1], top * (0.25 + 0.4 * seed(i + 7)), 0.11]); }
  columns(p, cols, { col: 0x57505a });
  for (const [x, z, s] of [[-5.75, 1.0, 0.45], [-6.2, 0.4, 0.2], [-5.0, 2.3, 0.26], [4.6, 2.3, 0.2], [5.9, -0.6, 0.3], [-2.4, 3.2, 0.18]]) boulder(p, x, 0.04, z, s, 0x4a434c);
  for (let i = 0; i < 80; i++) { const a = seed(i + 3) * 2 * PI, k = sqrt(seed(i + 9)) * 4.7, x = k * cos(a), z = k * sin(a) * 0.62, y = h(x, z); if (y > 0.05 && cone(x, z) < 0.12) boulder(p, x, y, z, 0.03 + 0.12 * seed(i + 33) ** 3, i % 3 ? 0x4c454a : 0x6f625c); }
  grass(p, [-4.8, 5.2, -2.8, 3.2], { n: erupt ? 2600 : 8000, h, size: 0.15, cols: [0x6f9c3a, 0x8fbb4e, 0xa9c864, 0x557f32], skip: (x, z) => { const y = h(x, z); return y < 0.22 || cone(x, z) > (erupt ? 0.08 : 0.28) || fbm(x * 1.7 + 4, z * 1.7) < (erupt ? 0.04 : -0.08); } });
  if (!erupt) { for (const [x, z, s] of [[1.6, -0.9, 0.55], [2.0, -0.5, 0.42], [0.9, 0.2, 0.34], [3.0, -0.3, 0.3]]) tree(p, x, h(x, z) - 0.05, z, s); for (let i = 0; i < 90; i++) { const x = -0.6 + seed(i + 91) * 4.6, z = -0.8 + seed(i + 92) * 3.0, y = h(x, z); if (y < 0.22 || cone(x, z) > 0.2) continue; line(p, [x, y, z], [x, y + 0.11, z], matte(0x6b8530), 0.008); ball(p, x, y + 0.125, z, 0.032, 0.024, 0.032, matte([0xf6ecd0, 0xf2c94e, 0xf29cb0][i % 3])); } }
  const at = {};
  if (erupt) {
    lavaFlow(p, [[cx + 0.1, cz + 0.42], [-0.9, -0.7], [-0.5, -0.4], [0.3, 0.2], [0.6, 1.1], [1.4, 1.8], [1.7, 2.9]], h, 0.15);
    lavaFlow(p, [[cx - 0.2, cz + 0.42], [-1.7, -0.7], [-1.9, -0.3], [-2.0, 0.6], [-2.6, 1.3], [-2.9, 1.75]], h, 0.1);
    for (const [x, z] of [[1.8, 3.0], [-2.9, 1.75]]) { for (let i = 0; i < 24; i++) cloud(p, x + (seed(i + x) - 0.5) * (0.5 + i * 0.03), 0.12 + i * 0.055, z + 0.1 + (seed(i * 3) - 0.5) * 0.3, 0.3 + i * 0.026, 0.6 - i * 0.014, 0xffffff); }
    quiet(mesh(p, new THREE.CircleGeometry(v * 0.85, 40), basic(0xff8a1c), cx, Hc + 0.02, cz)).rotation.x = -H;
    plume(p, cx, Hc + 0.45, cz, 0.85, { lean: 1.0, n: 54, dark: 0x4f4948 });
    for (let i = 0; i < 18; i++) { const a = PI * (0.1 + 0.8 * seed(i + 5)), r = 0.4 + 0.8 * seed(i + 21); boulder(p, cx + cos(a) * r, Hc + 0.25 + sin(a) * r * 0.8, cz + 0.5, 0.03 + 0.035 * seed(i + 2), i % 3 ? 0x3c3433 : 0xe4641c); }
    at.lava = [0.45, h(0.45, 0.65) + 0.15, 0.65]; at.steam = [1.8, 0.8, 3.1]; at.smoke = [cx + 0.7, Hc + 1.25, cz];
    const perch = [[3.9, 1.0, -0.6], [4.35, 0.55, 0.8], [3.3, 1.55, 2.4]];
    for (const [x, z, tn] of perch) { const y = max(0.05, h(x, z)) + 0.2; boulder(p, x, y - 0.16, z, 0.26, 0x4a434c); gull(p, x, y - 0.01, z, 0.55, { turn: tn, sit: true }); for (let k = 0; k < 7; k++) quiet(ball(p, x + (seed(k + x) - 0.5) * 0.34, y - 0.012 + 0.008 * k % 2, z + 0.1 + (seed(k * 3 + z) - 0.5) * 0.18, 0.045 + 0.03 * seed(k), 0.012, 0.03, matte(0xfdfcf4))); }
    at.bird = [3.9, max(0.05, h(3.9, 1.0)) + 0.55, 1.0]; at.dropping = [3.9, max(0.05, h(3.9, 1.0)) + 0.2, 1.15];
    gull(p, 3.2, 2.7, 0.5, 0.42, { turn: -0.7, flap: 0.3 }); gull(p, 4.2, 2.2, -0.5, 0.34, { turn: -1.0, flap: -0.1 });
  } else {
    for (const [x, y, z, s, tn, f] of [[1.0, 2.8, 0, 0.5, -0.8, 0.3], [2.2, 2.25, 0.5, 0.42, -0.5, -0.12], [3.2, 2.95, -0.5, 0.36, -1.0, 0.35], [0.3, 1.95, 1.0, 0.34, -1.1, 0.2], [3.9, 1.8, 1.0, 0.4, 0.8, 0.3], [-4.4, 2.5, 0.3, 0.38, 0.9, 0.34]]) gull(p, x, y, z, s, { turn: tn, flap: f });
    for (const [x, z, tn] of [[2.9, 1.3, 0.6], [3.5, 0.9, -0.9], [2.2, 1.75, -0.2], [3.95, 1.45, 1.6], [-3.6, 0.55, 0.4]]) gull(p, x, max(0.02, h(x, z)), z, 0.5, { turn: tn, sit: true });
    at.bird = [3.2, 2.95, -0.5]; at.nest = [2.9, h(2.9, 1.3) + 0.3, 1.3]; at.grass = [0.8, h(0.8, 0.9) + 0.1, 0.9]; at.tree = [1.6, h(1.6, -0.9) + 0.5, -0.9];
  }
  for (const [x, y, s] of [[-6.2, 4.0, 1.4], [6.0, 3.6, 1.2], [3.8, 4.4, 0.8]]) cloud(p, x, y, -7, s, 0.95, 0xffffff);
  return { ...at, crater: [cx, Hc, cz], cliff: [-4.4, h(-4.4, 0.2), 0.6], beach: [4.4, 0.12, 1.2], sea: [-4.5, 0, 3.0] };
}
