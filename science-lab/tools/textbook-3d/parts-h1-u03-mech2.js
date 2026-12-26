// 고1 통합과학1 3단원 3D 부품 5: 충격 흡수 장치, 달걀 보호, 버스, 망치, 택배 상자, 자전거, 흔들리는 방
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh, cup } from './parts.js';
import { seed, ball, cloud } from './parts-water.js';
import { N, cl, ss, mix, fbm, noise, tree, grass, boulder, pebble, house } from './parts-land.js';
import { hand } from './parts-m32-u03.js';
import { person, table, lamp } from './parts-s62-u04.js';
import { bike } from './parts-s32-u01.js';
import { ribs, spine } from './parts-s51-u04.js';
import { C, V, quiet, basic, canvasTex, sky } from './parts-h1-u03-geo.js';
const PI = Math.PI, H = PI / 2, { sin, cos, exp, abs, max, min, hypot, sqrt, pow, atan2, floor } = Math;
const span = (a, b, n, f) => N(n + 1, i => f(a + (b - a) * i / n));
const vc = (o = {}) => matte(0xffffff, { vertexColors: true, roughness: 0.85, side: THREE.DoubleSide, ...o });
const dark = paint(0x2c3138, { roughness: 0.45 }), rubber = matte(0x24272c, { roughness: 0.9 });
const chrome = metal(0xcdd3da);

function surf(p, nu, nv, f, mat) {
  const pos = [], cs = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const [x, y, z, c] = f(i / nu, j / nv); pos.push(x, y, z); cs.push(c.r, c.g, c.b);
    if (i < nu && j < nv) { const o = j * (nu + 1) + i; ix.push(o, o + 1, o + nu + 1, o + 1, o + nu + 2, o + nu + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.setIndex(ix); g.computeVertexNormals();
  return mesh(p, g, mat);
}
const poly = (p, pts, d, mat, z = 0, bevel = 0.03, holes = []) => {
  const s = new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1])));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(q => new THREE.Vector2(q[0], q[1]))));
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 3 }); g.translate(0, 0, z - d / 2);
  return mesh(p, g, mat);
};
export function wheel(p, x, y, z, r = 0.45) {
  const g = grp(p, x, y, z);
  torus(g, r * 0.76, r * 0.26, rubber, 0, 0, 0);
  for (let i = 0; i < 36; i++) { const a = i / 36 * 2 * PI, q = box(g, r * 0.05, r * 0.02, r * 0.4, matte(0x15171a), r * 1.015 * cos(a), r * 1.015 * sin(a), 0, 0.002); q.rotation.z = a + H; }
  for (const s of [-1, 1]) { cyl(g, r * 0.56, r * 0.56, 0.02, metal(0xb9c0c8), 0, 0, s * r * 0.16).rotation.x = H; torus(g, r * 0.55, r * 0.035, chrome, 0, 0, s * r * 0.19); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI; const q = box(g, r * 0.42, r * 0.13, 0.04, metal(0xe2e6ea), r * 0.27 * cos(a), r * 0.27 * sin(a), s * r * 0.19, 0.01); q.rotation.z = a; } cyl(g, r * 0.14, r * 0.14, 0.05, chrome, 0, 0, s * r * 0.21).rotation.x = H; }
  return g;
}
// 충돌 시험 인형: 노란 몸, 검은 관절, 머리의 표적 무늬
export function dummy(p, o) {
  const skin = paint(0xf0b932, { roughness: 0.45 }), j = paint(0x33383d);
  const limb = (a, b, r1, r2) => { const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length(); const q = lathe(p, [[0, 0], [r1 * 0.8, 0.02], [r1, L * 0.15], [(r1 + r2) / 2 * 1.02, L * 0.5], [r2, L * 0.88], [r2 * 0.75, L - 0.02], [0, L]], skin, a[0], a[1], a[2], 24); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  const joint = (q, r) => { ball(p, ...q, r, r, r, j); };
  const { hip, chest, neck, head, sh, elbow, wrist, knee, ankle } = o;
  for (const s of [-1, 1]) {
    const hp = [hip[0], hip[1], s * 0.2], kn = [knee[0], knee[1], s * 0.22], an = [ankle[0], ankle[1], s * 0.22];
    limb(hp, kn, 0.17, 0.12); limb(kn, an, 0.12, 0.085); joint(hp, 0.13); joint(kn, 0.11); joint(an, 0.085);
    box(p, 0.34, 0.14, 0.18, dark, an[0] + 0.1, an[1] - 0.06, an[2], 0.06);
    const a = [sh[0], sh[1], s * 0.36], e = [elbow[0], elbow[1], s * 0.44], w = [wrist[0], wrist[1], s * 0.3];
    limb(a, e, 0.11, 0.08); limb(e, w, 0.085, 0.06); joint(a, 0.12); joint(e, 0.085); joint(w, 0.06); ball(p, w[0] + 0.07, w[1], w[2], 0.1, 0.075, 0.07, skin);
  }
  const body = (a, b, r1, r2, depth) => { const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length(); const g = grp(p, ...a); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); const q = lathe(g, [[0, -0.05], [r1 * 0.85, 0], [r1, L * 0.2], [(r1 + r2) / 2, L * 0.55], [r2, L * 0.82], [r2 * 0.7, L], [0, L + 0.04]], skin, 0, 0, 0, 36); q.scale.set(depth, 1, 1); return g; };
  body(hip, chest, 0.27, 0.34, 0.72); body(chest, neck, 0.34, 0.28, 0.72); joint(hip, 0.2);
  for (let i = 0; i < 3; i++) torus(p, 0.085 - i * 0.004, 0.025, j, mix(neck[0], head[0], 0.15 + i * 0.16), mix(neck[1], head[1], 0.15 + i * 0.16), 0).rotation.x = H;
  const hg = grp(p, ...head);
  const hm = canvasTex(512, 256, (g, W, Hh) => { g.fillStyle = '#f0b932'; g.fillRect(0, 0, W, Hh); for (const cx of [W * 0.25, W * 0.75, 0, W]) { const cy = Hh * 0.45, r = 36; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(cx, cy, r, 0, 2 * PI); g.fill(); g.fillStyle = '#23262b'; for (const a of [0, PI]) { g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, a, a + H); g.fill(); } } });
  const h = mesh(hg, new THREE.SphereGeometry(0.3, 48, 36), new THREE.MeshStandardMaterial({ map: hm, roughness: 0.45 })); h.scale.set(1, 1.15, 0.92);
  torus(hg, 0.285, 0.008, j, 0, 0, 0).scale.set(1, 1.15, 1);
}
function seatShape(p, x, y, z, w) {
  const m = matte(0x4d5866, { roughness: 0.95 }), m2 = matte(0x3b4451);
  box(p, 1.05, 0.26, w, m, x + 0.18, y, z, 0.12);
  const back = grp(p, x - 0.36, y + 0.05, z); back.rotation.z = 0.2; box(back, 0.26, 1.45, w, m, 0, 0.72, 0, 0.12); box(back, 0.1, 1.15, w * 0.6, m2, 0.13, 0.66, 0, 0.045);
  line(back, [0, 1.42, -0.15], [0, 1.66, -0.15], chrome, 0.025); line(back, [0, 1.42, 0.15], [0, 1.66, 0.15], chrome, 0.025); box(back, 0.2, 0.34, w * 0.55, m, 0.0, 1.8, 0, 0.09);
  box(p, 0.5, 0.3, w * 0.5, m2, x + 0.1, y - 0.25, z, 0.04);
}
// 자동차 에어백: 차 안을 옆에서 본 단면
export function airbagCar(p) {
  const body = paint(0x2f6f9e, { roughness: 0.35 }), trim = matte(0x55606c, { roughness: 0.9 });
  poly(p, [[-2.6, 0.25], [2.7, 0.25], [2.95, 0.6], [2.85, 1.25], [1.55, 1.55], [0.45, 2.85], [-0.2, 3.02], [-1.85, 2.98], [-2.55, 2.0], [-2.75, 0.7]], 0.1, body, -0.95, 0.04,
    [[[-1.95, 1.75], [-0.75, 1.75], [-0.75, 2.78], [-1.7, 2.75]], [[-0.55, 1.75], [1.15, 1.75], [0.3, 2.74], [-0.55, 2.82]]]);
  for (const q of [[[-1.95, 1.75], [-0.75, 1.75], [-0.75, 2.78], [-1.7, 2.75]], [[-0.55, 1.75], [1.15, 1.75], [0.3, 2.74], [-0.55, 2.82]]]) { const m = poly(p, q, 0.02, glass(0xbfe2f4, 0.35), -0.95, 0); m.userData.noShadow = true; }
  box(p, 4.6, 0.14, 1.75, trim, -0.1, 0.33, -0.1, 0.03);
  box(p, 4.9, 0.16, 0.14, body, 0.05, 0.3, 0.82, 0.05);
  poly(p, [[1.5, 0.35], [2.6, 0.35], [2.6, 1.15], [1.5, 1.42]], 1.6, body, -0.15, 0.05);
  poly(p, [[1.12, 1.25], [1.62, 1.55], [1.55, 1.68], [0.95, 1.52]], 1.65, matte(0x2f353d), -0.13, 0.05);
  poly(p, [[1.2, 0.4], [1.55, 0.4], [1.55, 1.5], [1.2, 1.3]], 1.62, matte(0x3a414b), -0.13, 0.03);
  line(p, [1.56, 1.66, -0.9], [0.46, 2.92, -0.9], body, 0.06); line(p, [-0.66, 1.7, -0.92], [-0.66, 2.9, -0.92], body, 0.055);
  const ws = poly(p, [[1.55, 1.62], [1.63, 1.66], [0.52, 2.92], [0.44, 2.9]], 1.6, glass(0xcfeaf8, 0.3), -0.15, 0); ws.userData.noShadow = true;
  box(p, 2.3, 0.09, 0.5, body, -0.75, 3.02, -0.72, 0.03);
  for (const x of [-1.75, 1.95]) wheel(p, x, 0.36, -1.08, 0.46);
  wheel(p, -1.75, 0.3, 0.86, 0.4); wheel(p, 1.95, 0.3, 0.86, 0.4);
  seatShape(p, -0.92, 0.86, 0, 0.95);
  dummy(p, { hip: [-0.78, 1.18, 0], chest: [-0.62, 1.72, 0], neck: [-0.43, 2.1, 0], head: [-0.2, 2.44, 0], sh: [-0.5, 1.98, 0], elbow: [-0.1, 1.55, 0], wrist: [0.36, 1.76, 0], knee: [0.2, 1.22, 0], ankle: [0.72, 0.55, 0] });
  const col = grp(p, 1.25, 1.55, 0); col.rotation.z = -0.3;
  line(p, [1.3, 1.42, 0], [0.82, 1.83, 0], dark, 0.07);
  const sw = grp(p, 0.78, 1.86, 0); sw.rotation.z = 0.38; const ring = torus(sw, 0.46, 0.045, dark, 0, 0, 0); ring.rotation.y = H; for (const a of [0, 2.3, -2.3]) line(sw, [0, 0, 0], [0, -0.45 * cos(a), 0.45 * sin(a)], dark, 0.035);
  const geo = new THREE.SphereGeometry(1, 120, 90), a = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const th = atan2(v.y, v.z), k = 1 + 0.05 * sin(th * 13) * pow(1 - abs(v.x), 2) + 0.06 * fbm(v.x * 3, v.y * 3 + v.z * 2); const dent = v.x < -0.5 ? 0.12 * exp(-(((v.y - 0.45) / 0.4) ** 2)) : 0; a.setXYZ(i, v.x * 0.46 * k + dent, v.y * 0.62 * k, v.z * 0.62 * k); }
  geo.computeVertexNormals();
  const bag = mesh(p, geo, matte(0xf8f7f2, { roughness: 0.55, emissive: 0xffffff, emissiveIntensity: 0.06 }), 0.36, 2.14, 0); bag.rotation.z = 0.28;
  const sm = torus(bag, 0.55, 0.008, matte(0xcfcdc5), 0.02, 0, 0); sm.rotation.y = H; sm.scale.set(1.08, 1.08, 1);
  tube(p, [[0.78, 1.86, 0], [0.6, 1.97, 0]], 0.16, matte(0xeceae3), { n: 20 });
  const belt = matte(0x2a2f36, { side: THREE.DoubleSide });
  tube(p, [[-1.28, 2.4, 0.2], [-0.72, 2.12, 0.34], [-0.36, 1.78, 0.3], [-0.5, 1.35, 0.3], [-0.72, 1.18, 0.36], [-1.0, 1.02, 0.44]], 0.045, belt, { n: 60 }).scale.set(1, 1, 1);
  tube(p, [[-1.05, 1.0, 0.46], [-0.66, 1.3, 0.36], [-0.5, 1.34, 0.0]], 0.045, belt, { n: 30 });
  box(p, 0.14, 0.16, 0.08, paint(0xc8372e), -1.04, 0.99, 0.48, 0.03);
  return { airbag: [0.45, 2.55, 0.45], wheel: [0.85, 1.45, 0], belt: [-0.42, 1.65, 0.34], head: [-0.3, 2.72, 0], dummy: [-0.62, 1.6, 0.3], dash: [1.35, 1.55, 0.6] };
}

// ── 안전모. cut이면 반으로 잘라 속(겉껍데기와 스타이로폼)을 보인다
export function helmet(p, { cut = false, color = 0xd9402b, x = 0, y = 0, z = 0, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const A = 1.6, B = 1.15, Cc = 1.15;
  const rim = x2 => -0.34 * cl(-x2 / A + 0.15) + 0.06 * sin(x2 * 3.2);
  const pt = (u, v, k) => { const X = A * cos(u) * k, yy = B * pow(sin(u), 0.85) * cos(v) * k, Z = -Cc * pow(sin(u), 0.9) * sin(v) * k; return [X, yy + rim(X) * (1 - 0.0) + (cos(v) < 0.001 ? 0 : 0), Z]; };
  const vent = (u, v) => { let m = 0; for (const [u0, v0, lu, lv] of [[0.95, 0.16, 0.3, 0.09], [1.62, 0.16, 0.3, 0.09], [2.27, 0.18, 0.26, 0.09], [0.82, 0.62, 0.26, 0.1], [1.45, 0.66, 0.34, 0.1], [2.14, 0.64, 0.3, 0.1], [1.1, 1.1, 0.26, 0.1], [1.85, 1.1, 0.28, 0.1]]) { const d = ((u - u0) / lu) ** 2 + ((abs(v) - v0) / lv) ** 2; if (d < 1) m = max(m, 1 - d); } return m; };
  const vmax = cut ? H : H, v0 = cut ? 0 : -H;
  const shellM = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide });
  const outer = (u0, u1, a0, a1) => surf(g, 200, 120, (i, j) => { const u = u0 + i * (u1 - u0), v = a0 + j * (a1 - a0), m = vent(u, v); const q = pt(u, v, 1 - 0.05 * ss(0, 0.35, m)); const c = C(color).lerp(C(0x1c1f24), ss(0.08, 0.2, m)).lerp(C(0xf4f1ea), m > 0.05 ? 0 : ss(0.035, 0.012, abs(abs(v) - 0.38))); return [...q, c]; }, shellM);
  outer(0.001, PI - 0.001, v0, vmax); if (cut) outer(H, PI - 0.001, -H, 0);
  const foamTex = canvasTex(512, 512, (cx, W) => { cx.fillStyle = '#e9ecef'; cx.fillRect(0, 0, W, W); for (let i = 0; i < 2600; i++) { const px = seed(i) * W, py = seed(i + 5000) * W, r = 5 + 5 * seed(i + 9000); cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(px, py, r, 0, 2 * PI); cx.fill(); cx.strokeStyle = 'rgba(150,160,175,.55)'; cx.lineWidth = 1.4; cx.stroke(); } }, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  const foam = new THREE.MeshStandardMaterial({ map: foamTex, roughness: 0.9, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: foamTex, emissiveIntensity: 0.05 });
  surf(g, 160, cut ? 60 : 120, (i, j) => { const u = 0.03 + i * (PI - 0.06), v = v0 + j * (vmax - v0); return [...pt(u, v, 0.72), C(0xdfe3e8)]; }, vc({ roughness: 0.95 }));
  if (cut) surf(g, 80, 60, (i, j) => { const u = H + i * (H - 0.03), v = -H + j * H; return [...pt(u, v, 0.72), C(0xdfe3e8)]; }, vc({ roughness: 0.95 }));
  const ringShape = (k1, k2) => { const s2 = new THREE.Shape(); const n = 100; for (let i = 0; i <= n; i++) { const u = 0.002 + i / n * (PI - 0.004), q = pt(u, 0, k1); s2[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } for (let i = n; i >= 0; i--) { const u = 0.002 + i / n * (PI - 0.004), q = pt(u, 0, k2); s2.lineTo(q[0], q[1]); } return s2; };
  if (cut) {
    const half = (k1, k2) => { const s2 = new THREE.Shape(), n = 60; for (let i = 0; i <= n; i++) { const q = pt(0.002 + i / n * (H - 0.002), 0, k1); s2[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } for (let i = n; i >= 0; i--) { const q = pt(0.002 + i / n * (H - 0.002), 0, k2); s2.lineTo(q[0], q[1]); } return s2; };
    const f = mesh(g, new THREE.ShapeGeometry(half(0.945, 0.72), 4), foam, 0, 0, 0.004); const uv = f.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.9, uv.getY(i) * 0.9);
    mesh(g, new THREE.ShapeGeometry(half(1.0, 0.945), 4), matte(color, { side: THREE.DoubleSide }), 0, 0, 0.006);
    for (const k of [1.0, 0.945, 0.72]) tube(g, span(0.002, H, 70, u => { const q = pt(u, 0, k); return [q[0], q[1], 0.012]; }), 0.008, matte(k > 0.9 ? 0x7a2015 : 0x9aa4b0), { n: 160 });
    const side = (k1, k2, col, mat, dx) => { const m = surf(g, 60, 6, (i, j) => { const v = -H * i, q = pt(H, v, mix(k1, k2, j)); return [q[0] + dx, q[1], q[2], C(col)]; }, mat); const u2 = m.geometry.attributes.position, uvs = []; for (let i = 0; i < u2.count; i++) uvs.push(u2.getZ(i) * 0.9, u2.getY(i) * 0.9); m.geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); };
    side(0.945, 0.72, 0xffffff, foam, 0.004); side(1.0, 0.945, color, matte(color, { side: THREE.DoubleSide }), 0.006);
    for (const k of [1.0, 0.945, 0.72]) tube(g, span(0, H, 60, v => { const q = pt(H, -v, k); return [0.012, q[1], q[2]]; }), 0.008, matte(k > 0.9 ? 0x7a2015 : 0x9aa4b0), { n: 140 });
    tube(g, [[0.012, pt(H, 0, 0.72)[1], 0], [0.012, pt(H, 0, 1)[1], 0]], 0.008, matte(0x7a2015), { n: 4 });
  }
  for (const [u0, u1] of [[0.5, 0.92], [1.3, 1.8], [2.2, 2.65]]) surf(g, 40, 16, (i, j) => { const u = u0 + i * (u1 - u0), v = (cut ? 0.02 : -0.3) + j * 0.45, k = 0.72 - 0.055 * pow(sin(PI * i), 0.4) * pow(sin(PI * j), 0.4) - 0.002; return [...pt(u, v, k), C(0x33507a)]; }, vc({ roughness: 1 }));
  const strap = matte(0x2b2f36, { side: THREE.DoubleSide });
  const zs = [-0.82, 0.82];
  for (const zz of zs) {
    const a = [0.55, rim(0.7) + 0.06, zz], b = [-0.7, rim(-0.8) + 0.06, zz], m = [-0.05, -0.72, zz * 0.85], bk = [0.06, -1.08, zz * 0.3];
    for (const q of [a, b]) tube(g, [q, [(q[0] + m[0]) / 2, (q[1] + m[1]) / 2 - 0.02, (q[2] + m[2]) / 2], m], 0.035, strap, { n: 24 });
    tube(g, [m, [0.04, -0.98, zz * 0.62], bk], 0.035, strap, { n: 20 });
    box(g, 0.2, 0.16, 0.05, dark, m[0], m[1], m[2], 0.02);
  }
  box(g, 0.34, 0.2, 0.3, dark, 0.06, -1.1, 0, 0.05); box(g, 0.1, 0.1, 0.02, paint(0xc8372e), 0.06, -1.1, 0.16, 0.01);
  g.userData.top = [0, B * s + y, 0];
  return g;
}
export function helmetCut(p) {
  helmet(p, { cut: true });
  return { shell: [1.05, 0.83, 0.02], foam: [0.55, 0.85, 0.02], sideFoam: [0.02, 0.6, 0.8], pad: [0.7, 0.55, -0.1], strap: [-0.05, -0.72, 0.8], outer: [-0.9, 0.7, 0.55], vent: [-0.8, 0.85, 0.4] };
}

// ── 높이뛰기 매트
export function highJump(p) {
  box(p, 8.4, 0.16, 4.4, matte(0xc0563c, { roughness: 1 }), 0, -0.08, 0, 0.02);
  for (const z of [-1.75, 1.75]) box(p, 8.4, 0.008, 0.07, matte(0xf4f1e8), 0, 0.004, z, 0.001);
  for (let i = 0; i < 500; i++) quiet(ball(p, -4.1 + seed(i) * 8.2, 0.005, -2.1 + seed(i + 700) * 4.2, 0.018, 0.006, 0.018, matte(i % 2 ? 0x9a4330 : 0xd87458)));
  const geo = new THREE.BoxGeometry(3.8, 0.95, 2.7, 140, 24, 90), a = geo.attributes.position, cs = [];
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i), y = a.getY(i), z = a.getZ(i), t = ss(-0.2, 0.47, y);
    const dip = 0.34 * exp(-(((x + 0.15) / 0.75) ** 2 + (z / 0.6) ** 2)), ex = cl((abs(x) - 1.68) / 0.22), ez = cl((abs(z) - 1.13) / 0.22);
    const seam = abs((x + 1.9) % 0.95 - 0.475) > 0.455 ? 1 : 0;
    a.setXYZ(i, x, y - dip * t - (y > 0 ? 0.13 * (ex * ex + ez * ez) + 0.035 * seam : 0) + (y > 0.4 ? 0.02 * fbm(x * 3, z * 3) : 0), z);
    const c = C(0x2f6cc0).multiplyScalar(seam ? 0.7 : 1); cs.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); geo.computeVertexNormals(); mesh(p, geo, matte(0xffffff, { vertexColors: true, roughness: 0.72 }), -0.9, 0.62, -0.2);
  for (let i = -2; i <= 2; i++) box(p, 0.55, 0.14, 2.6, matte(0x394250), -0.9 + i * 0.75, 0.07, -0.2, 0.02);
  for (const z of [-1.7, 1.35]) { cyl(p, 0.3, 0.36, 0.1, dark, 1.55, 0.05, z); cyl(p, 0.05, 0.05, 2.7, chrome, 1.55, 1.4, z); for (let i = 0; i < 16; i++) torus(p, 0.052, 0.008, dark, 1.55, 0.6 + i * 0.13, z).rotation.x = H; box(p, 0.14, 0.1, 0.18, dark, 1.55, 2.12, z + (z < 0 ? 0.08 : -0.08), 0.02); }
  for (let i = 0; i < 14; i++) line(p, [1.55, 2.2, -1.68 + i * 0.215], [1.55, 2.2, -1.68 + (i + 1) * 0.215], paint(i % 2 ? 0xf4f1e8 : 0xd9402b), 0.035);
  person(p, -0.9, -0.1, { turn: 0, shirt: 0xf0b932, hip: [-0.05, 1.05, 0], chest: [-0.6, 1.4, 0], head: [-1.08, 1.86, 0.05], tilt: -0.5, knees: [[0.38, 1.66, -0.22], [0.5, 1.5, 0.22]], feet: [[0.95, 1.62, -0.24], [1.05, 1.3, 0.24]], hands: [[-1.5, 1.2, 0.35], [-0.2, 1.95, 0.35]], elbows: [[-1.1, 1.2, 0.3], [-0.3, 1.45, 0.4]] });
  return { mat: [-2.0, 0.9, 1.1], bar: [1.55, 2.2, 0.4], person: [-1.0, 1.5, 0.3], post: [1.55, 2.6, 1.35] };
}

// ── 야구 글러브와 공
export function baseball(p, x, y, z, r, { turn = 0.5 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(0.3, turn, 0.35);
  ball(g, 0, 0, 0, r, r, r, matte(0xfbf8ef, { roughness: 0.55 }));
  const curve = t => { const a = 0.42, b = 0.58; const tt = t * 2 * PI; const X = a * cos(tt) + b * cos(3 * tt) * 0, th = H - (H - a) * cos(2 * tt) * 0.82, ph = tt + 0.45 * sin(2 * tt); return new THREE.Vector3(sin(th) * cos(ph), cos(th), sin(th) * sin(ph)).multiplyScalar(r * 1.005); };
  const pts = span(0, 1, 160, t => curve(t).toArray()); tube(g, pts, r * 0.012, matte(0xd8cfbe), { n: 300 });
  for (let i = 0; i < 80; i++) { const t = i / 80, q = curve(t), d = curve(t + 0.004).sub(curve(t - 0.004)).normalize(), side = q.clone().normalize().cross(d).normalize(); for (const s of [-1, 1]) { const a = q.clone().add(side.clone().multiplyScalar(s * r * 0.025)), b = q.clone().add(side.clone().multiplyScalar(s * r * 0.1)).add(d.clone().multiplyScalar(r * 0.055)); line(g, a.normalize().multiplyScalar(r * 1.01).toArray(), b.normalize().multiplyScalar(r * 1.01).toArray(), matte(0xc8302a), r * 0.016); } }
  return g;
}
export function gloveBall(p) {
  const leather = (c = 0xa8602c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.25, side: THREE.DoubleSide });
  const lace = matte(0x5a2f14);
  const g = grp(p, 0, 1.55, 0); g.rotation.set(-0.15, -0.2, 0.12);
  const palm = surf(g, 80, 60, (i, j) => { const a = i * 2 * PI, k = j; const rx = 1.05, ry = 1.15, X = rx * k * cos(a), Y = ry * k * sin(a) * (sin(a) > 0 ? 0.92 : 1); const Z = -0.32 + 0.42 * k * k + 0.025 * fbm(X * 6, Y * 6); return [X, Y - 0.2, Z, C(0xa8602c).lerp(C(0x8a4a20), cl(0.5 + 2 * fbm(X * 3, Y * 3)))]; }, vc({ roughness: 0.55 }));
  const back = surf(g, 80, 40, (i, j) => { const a = i * 2 * PI, k = j; const X = 1.05 * k * cos(a), Y = 1.15 * k * sin(a) * (sin(a) > 0 ? 0.92 : 1); return [X, Y - 0.2, -0.75 + 0.85 * k * k, C(0x8a4a20)]; }, vc({ roughness: 0.55 }));
  tube(g, span(0, 2 * PI, 60, a => [1.05 * cos(a), 1.15 * sin(a) * (sin(a) > 0 ? 0.92 : 1) - 0.2, 0.1]), 0.11, leather(0x9a5426), { n: 120 });
  const finger = (x0, y0, x1, y1, x2, y2, r) => { const pts = [[x0, y0, 0.02], [x1, y1, 0.0], [x2, y2, 0.32]]; tube(g, pts, r, leather(), { n: 40 }); ball(g, ...pts[2], r, r, r, leather()); ball(g, ...pts[0], r, r, r, leather()); const c = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q))); for (let k = 0; k <= 12; k++) { const q = c.getPoint(k / 12); ball(g, q.x + r * 0.55, q.y, q.z + r * 0.82, 0.024, 0.035, 0.016, lace); } };
  finger(-0.02, 0.55, -0.04, 1.2, -0.02, 1.62, 0.2); finger(0.4, 0.45, 0.46, 1.05, 0.46, 1.46, 0.19); finger(0.78, 0.2, 0.92, 0.7, 0.9, 1.08, 0.18); finger(-0.46, 0.48, -0.52, 1.14, -0.52, 1.54, 0.19);
  tube(g, [[-0.6, -0.95, 0.05], [-1.2, -0.45, 0.15], [-1.45, 0.3, 0.3], [-1.42, 0.82, 0.38]], 0.24, leather(), { n: 40 }); ball(g, -1.42, 0.82, 0.38, 0.24, 0.24, 0.24, leather());
  for (let i = 0; i < 6; i++) { const t = i / 5; tube(g, [[-0.68 - 0.03 * t, 0.45 + t * 0.95, 0.1], [-1.0, 0.4 + t * 0.92, 0.04], [-1.34, 0.25 + t * 0.62, 0.34]], 0.04, lace, { n: 16 }); }
  for (let i = 0; i < 3; i++) tube(g, [[-0.78 - i * 0.2, 0.3 - i * 0.04, 0.14], [-0.92 - i * 0.16, 0.85 - i * 0.1, 0.1], [-0.8 - i * 0.2, 1.42 - i * 0.2, 0.2]], 0.045, leather(0x8a4a20), { n: 16 });
  for (let i = 0; i < 26; i++) { const a = PI + i / 25 * PI * 0.95 + 0.05; const q = [1.05 * cos(a), 1.15 * sin(a) - 0.2, 0.21]; ball(g, ...q, 0.035, 0.035, 0.02, lace); }
  torus(g, 0.45, 0.14, leather(0x7a3f1a), 0.05, -1.3, -0.3).rotation.x = H - 0.2;
  cyl(g, 0.43, 0.36, 0.9, matte(0x2f6b4a), 0.14, -1.8, -0.35).rotation.z = 0.14; torus(g, 0.4, 0.06, matte(0x214d35), 0.1, -1.45, -0.34).rotation.x = H;
  baseball(g, -0.12, 0.12, 0.33, 0.44);
  g.updateMatrixWorld(true);
  const w = q => new THREE.Vector3(...q).applyMatrix4(g.matrixWorld).toArray();
  return { ball: w([-0.12, 0.12, 0.8]), glove: w([0.75, -0.45, 0.2]), finger: w([0.46, 1.46, 0.4]), pocket: w([-0.85, 0.7, 0.2]) };
}

// ── 앞부분이 찌그러진 시험차와 벽
export function crashCar(p) {
  box(p, 9.6, 0.16, 3.6, matte(0x8d9298, { roughness: 1 }), 0, -0.08, 0, 0.02);
  for (let i = 0; i < 700; i++) quiet(ball(p, -4.7 + seed(i) * 9.4, 0.002, -1.7 + seed(i + 900) * 3.4, 0.022, 0.005, 0.022, matte(i % 2 ? 0x767b82 : 0xa6abb1)));
  box(p, 1.1, 2.4, 3.0, matte(0xc9c6bd, { roughness: 1 }), 3.55, 1.2, 0, 0.06);
  const stripe = canvasTex(256, 512, (g, W, Hh) => { g.fillStyle = '#f2c230'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#23262b'; for (let y = -W; y < Hh; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + W * 0.7); g.lineTo(W, y + W * 0.7 + 60); g.lineTo(0, y + 60); g.fill(); } });
  const sp = mesh(p, new THREE.PlaneGeometry(0.4, 2.4), new THREE.MeshStandardMaterial({ map: stripe, roughness: 0.7 }), 3.2, 1.2, 1.515); 
  const front = 2.98;
  const crumple = (x, y, z) => { const k = ss(1.0, 2.6, x); if (!k) return [x, y, z]; const fold = sin((x - 1.0) * 12 + z * 2.5) * 0.085 * k; return [x + 0.032 * sin(y * 13 + z * 6) * k * k - 0.05 * k, y + fold * (y > 0.7 ? 1 : 0.3) + 0.22 * exp(-(((x - 1.75) / 0.35) ** 2)) * ss(0.8, 1.2, y), z * (1 + 0.1 * k * sin(x * 11 + y * 5))]; };
  const profile = [[-2.7, 0.45], [2.75, 0.45], [2.98, 0.65], [2.95, 1.1], [2.7, 1.28], [1.4, 1.45], [0.5, 2.3], [0.1, 2.45], [-1.6, 2.42], [-2.2, 1.6], [-2.75, 1.45], [-2.85, 0.8]];
  const s = new THREE.Shape(profile.map(q => new THREE.Vector2(...q)));
  const hole = pts => s.holes.push(new THREE.Path(pts.map(q => new THREE.Vector2(...q))));
  hole([[-1.95, 1.6], [-0.75, 1.6], [-0.75, 2.24], [-1.55, 2.24]]); hole([[-0.55, 1.6], [1.0, 1.6], [0.35, 2.22], [-0.55, 2.26]]);
  let geo = new THREE.ExtrudeGeometry(s, { depth: 1.6, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.08, bevelSegments: 4, curveSegments: 8 });
  geo.translate(0, 0, -0.8);
  geo = tess(geo, 0.09);
  const a = geo.attributes.position, cs = [];
  for (let i = 0; i < a.count; i++) { const q = crumple(a.getX(i), a.getY(i), a.getZ(i)); const c = C(0xd9402b); if (a.getX(i) > 1.2) c.multiplyScalar(1 - 0.35 * cl(-sin((a.getX(i) - 1.0) * 12 + a.getZ(i) * 2.5))); if (abs(a.getX(i) + 0.66) < 0.025 && a.getY(i) < 1.55 && abs(a.getZ(i)) > 0.85) c.multiplyScalar(0.5); cs.push(c.r, c.g, c.b); a.setXYZ(i, ...q); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); geo.computeVertexNormals();
  mesh(p, geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.8 }));
  for (const q of [[[-1.95, 1.6], [-0.75, 1.6], [-0.75, 2.24], [-1.55, 2.24]], [[-0.55, 1.6], [1.0, 1.6], [0.35, 2.22], [-0.55, 2.26]]]) { const m = poly(p, q, 1.72, glass(0x9fd0ea, 0.45), 0, 0); m.userData.noShadow = true; }
  box(p, 0.16, 0.08, 0.05, chrome, -0.2, 1.32, 0.92, 0.02); box(p, 0.16, 0.08, 0.05, chrome, -1.4, 1.32, 0.92, 0.02);
  dummy(p, { hip: [-0.35, 0.98, 0], chest: [-0.3, 1.45, 0], neck: [-0.24, 1.72, 0], head: [-0.16, 1.93, 0], sh: [-0.28, 1.62, 0], elbow: [0.05, 1.3, 0], wrist: [0.4, 1.42, 0], knee: [0.3, 1.0, 0], ankle: [0.6, 0.6, 0] });
  for (const z of [-0.98, 0.98]) { for (const x of [-1.75, 1.55]) { torus(p, 0.56, 0.06, dark, x, 0.52, z * 0.93); wheel(p, x, 0.5, z, 0.5); } }
  box(p, 0.14, 0.22, 0.34, paint(0xfff1c4, { roughness: 0.2 }), -2.9, 1.15, 0.55, 0.05);
  const bmp = [[2.72, 0.62, -0.95], [2.95, 0.52, -0.3], [2.86, 0.74, 0.2], [2.98, 0.6, 0.62], [2.66, 0.46, 0.98]]; tube(p, bmp, 0.11, matte(0x3a4048), { n: 60 });
  for (let i = 0; i < 34; i++) { const x = 2.4 + seed(i) * 0.6, z = -1.0 + seed(i + 3) * 2.3, q = box(p, 0.05 + 0.12 * seed(i + 7), 0.015, 0.04 + 0.08 * seed(i + 9), i % 3 ? glass(0xcfeaf8, 0.8) : paint(0xd9402b), x, 0.02, z + (abs(z) < 0.9 ? 1.0 : 0), 0.003); q.rotation.y = seed(i + 11) * 3; }
  for (const z of [-1.3, 1.3]) for (let i = 0; i < 16; i++) box(p, 0.22, 0.006, 0.1, matte(0x4a4f55), -4.4 + i * 0.27, 0.006, z * 0.95, 0.001);
  return { crumple: [2.2, 1.45, 0.9], cabin: [-0.6, 2.3, 0.85], barrier: [3.4, 2.3, 1.5], dummy: [-0.2, 1.9, 0.9], bumper: [2.9, 0.6, 0.8] };
}
function tess(geo, maxEdge) {
  const src = geo.index ? geo.toNonIndexed() : geo, a = src.attributes.position, out = [];
  const stack = [];
  for (let i = 0; i < a.count; i += 3) stack.push([0, 1, 2].map(k => new THREE.Vector3().fromBufferAttribute(a, i + k)));
  while (stack.length) {
    const t = stack.pop(), d = [t[0].distanceTo(t[1]), t[1].distanceTo(t[2]), t[2].distanceTo(t[0])], m = d.indexOf(max(...d));
    if (d[m] <= maxEdge) { for (const v of t) out.push(v.x, v.y, v.z); continue; }
    const A = t[m], B = t[(m + 1) % 3], Cc = t[(m + 2) % 3], M = A.clone().add(B).multiplyScalar(0.5);
    stack.push([A, M, Cc], [M, B, Cc]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(out, 3));
  const map = new Map(), idx = [], pos = [];
  for (let i = 0; i < out.length; i += 3) { const k = out[i].toFixed(3) + ',' + out[i + 1].toFixed(3) + ',' + out[i + 2].toFixed(3); let j = map.get(k); if (j === undefined) { j = pos.length / 3; map.set(k, j); pos.push(out[i], out[i + 1], out[i + 2]); } idx.push(j); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}

// ── 달걀 보호 설계 세 가지
export function egg(p, x, y, z, r = 0.3, rot = 0) {
  const prof = [[0, 0], [0.55, 0.08], [0.86, 0.32], [1.0, 0.72], [0.96, 1.15], [0.8, 1.62], [0.55, 2.0], [0.28, 2.24], [0, 2.32]].map(([a, b]) => [a * r, (b - 1.16) * r]);
  const g = lathe(p, prof, new THREE.MeshPhysicalMaterial({ color: 0xedb98a, roughness: 0.4, clearcoat: 0.3 }), x, y, z, 48); g.rotation.z = rot; return g;
}
export function eggDesigns(p) {
  const card = (t = 0xc59561) => matte(t, { roughness: 0.95 });
  const bx = -2.9;
  box(p, 1.9, 0.08, 1.5, card(), bx, 0.04, 0, 0.01); box(p, 1.9, 1.3, 0.08, card(0xb98753), bx, 0.73, -0.71, 0.01);
  for (const s of [-1, 1]) { box(p, 0.08, 1.3, 1.5, card(0xc59561), bx + s * 0.91, 0.73, 0, 0.01); const f = box(p, 0.7, 0.05, 1.5, card(0xd0a06c), bx + s * 1.22, 1.42, 0, 0.008); f.rotation.z = -s * 0.35; }
  box(p, 1.9, 0.4, 0.07, card(0xcf9f6a), bx, 0.28, 0.72, 0.01);
  for (let i = 0; i < 150; i++) { const x = bx + (seed(i) - 0.5) * 1.6, yy = 0.18 + seed(i + 1) * 0.95, z = (seed(i + 2) - 0.5) * 1.2; if (hypot(x - bx, (yy - 0.82) * 0.8) < 0.42 && z > -0.2) continue; const r = 0.13 + 0.08 * seed(i + 3); ball(p, x, yy, z, r * 1.15, r * 0.85, r, matte(0xfdfdfb, { roughness: 1, emissive: 0xffffff, emissiveIntensity: 0.08 })); for (let k = 0; k < 4; k++) ball(p, x + (seed(i * 4 + k) - 0.5) * r * 2, yy + (seed(i * 4 + k + 9) - 0.5) * r * 1.6, z + r * 0.6, r * 0.42, r * 0.34, r * 0.4, matte(0xf8f9fb, { roughness: 1 })); }
  egg(p, bx, 0.86, 0.45, 0.27, 0.25);
  const sx = 0, R = 0.95, c = [sx, 1.0, 0];
  const V8 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(([a, b, d]) => { const v = new THREE.Vector3(a, b, d).applyEuler(new THREE.Euler(0.62, 0.5, 0.2)).multiplyScalar(R); return [sx + v.x, 1.0 + v.y, v.z]; });
  const cols = [0xd9402b, 0x2f8a5b, 0x2f6cc0, 0xe0a526];
  let k = 0; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { if (floor(i / 2) === floor(j / 2) && i % 2 === 0) continue; const A = V(V8[i]), B = V(V8[j]), m = cols[k++ % 4]; line(p, V8[i], V8[j], paint(m), 0.038); for (let s = 0; s < 5; s++) { const q = A.clone().lerp(B, 0.15 + s * 0.17), t = torus(p, 0.04, 0.006, matte(0xfdfaf2), q.x, q.y, q.z); t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), B.clone().sub(A).normalize()); } }
  for (const q of V8) ball(p, ...q, 0.08, 0.08, 0.08, matte(0xd9d3c2));
  egg(p, c[0], c[1], c[2], 0.28, -0.2); for (const q of V8) line(p, q, [mix(q[0], c[0], 0.72), mix(q[1], c[1], 0.72), mix(q[2], c[2], 0.72)], matte(0xefe4c4), 0.012);
  torus(p, 0.285, 0.02, matte(0xf2e2a6, { transparent: true, opacity: 0.9 }), c[0], c[1], c[2]).rotation.set(H - 0.2, 0.1, 0);
  const cx = 2.9;
  lathe(p, [[0, 0], [0.34, 0], [0.37, 0.03], [0.52, 0.82], [0.56, 0.86], [0.54, 0.9], [0.49, 0.86], [0.34, 0.08], [0, 0.07]], matte(0xf6f3ea, { side: THREE.DoubleSide }), cx, 0.05, 0, 56);
  for (const yy of [0.34, 0.62]) torus(p, 0.362 + yy * 0.19, 0.016, paint(0x2f6b4a), cx, yy + 0.05, 0).rotation.x = H;
  egg(p, cx, 0.93, 0, 0.26, 0.05); for (let i = 0; i < 26; i++) { const a = i * 2.4; ball(p, cx + 0.36 * cos(a), 0.8 + 0.06 * seed(i), 0.36 * sin(a), 0.1, 0.07, 0.1, matte(0xfdfdfb, { roughness: 1 })); }
  const n = 8, R2 = 1.35, top = 3.1;
  surf(p, 128, 24, (i, j) => { const a = i * 2 * PI, t = j * H * 0.92, scal = 1 - 0.07 * (1 - abs(cos(a * n / 2))) * j * j; const r = R2 * sin(t) * scal; return [cx + r * cos(a), top + 0.78 * cos(t) - 0.2 + 0.07 * (1 - abs(cos(a * n / 2))) * j * j, r * sin(a), C(floor(i * n + 0.5) % 2 ? 0xd9402b : 0xfaf4e6)]; }, vc({ roughness: 0.6 }));
  for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + PI / n * 0, r = R2 * sin(H * 0.92); line(p, [cx + r * cos(a), top + 0.78 * cos(H * 0.92) - 0.2, r * sin(a)], [cx + 0.54 * cos(a), 0.92, 0.54 * sin(a)], matte(0x6b6150), 0.008); }
  return { cotton: [bx - 0.5, 0.95, 0.6], egg1: [bx, 0.86, 0.7], straw: [V8[2][0], V8[2][1], V8[2][2]], egg2: [sx, 1.0, 0.3], parachute: [cx, 3.6, 0.6], cup: [cx + 0.45, 0.45, 0.3], egg3: [cx, 1.05, 0.25] };
}

// ── 달리는 버스 안(옆에서 본 모습). mode: start(급출발), stop(급정지). 버스는 오른쪽으로 간다
function street(p) {
  sky(p, [[0, '#9fd0f2'], [0.7, '#dcf0fa'], [1, '#e8f5fb']]);
  for (let i = 0; i < 9; i++) { const x = -5 + i * 1.25, h = 1.6 + 1.6 * seed(i + 4), c = [0xe2c9a6, 0xb9cdd9, 0xd9a48a, 0xcfd9b5][i % 4]; box(p, 0.95, h, 0.3, matte(c), x, h / 2, -3.4, 0.02); for (let k = 0; k < floor(h / 0.4); k++) for (const dx of [-0.22, 0.22]) box(p, 0.22, 0.2, 0.02, matte(0x6f93ad), x + dx, 0.3 + k * 0.4, -3.24, 0.004); }
  for (let i = 0; i < 6; i++) tree(p, -4.3 + i * 1.75, 0.2, -2.6, 0.6, 0);
}
export function busSide(p, mode) {
  const k = mode === 'start' ? -1 : 1;
  street(p);
  const wall = paint(0xe9e4d6, { roughness: 0.6 }), green = paint(0x2f8a5b), trim = metal(0xc3cad1);
  box(p, 7.4, 0.2, 2.0, matte(0x6d737b, { roughness: 1 }), 0, -0.1, -0.2, 0.02);
  for (let i = -12; i <= 12; i++) box(p, 0.03, 0.006, 2.0, matte(0x565c64), i * 0.28, 0.004, -0.2, 0.001);
  box(p, 7.4, 1.35, 0.14, wall, 0, 0.675, -1.2, 0.02); box(p, 7.4, 0.14, 0.18, green, 0, 1.38, -1.19, 0.03);
  box(p, 7.4, 0.42, 0.14, wall, 0, 3.32, -1.2, 0.02);
  for (const x of [-3.55, -2.0, -0.45, 1.1, 2.65]) box(p, 0.16, 1.7, 0.14, green, x, 2.26, -1.2, 0.03);
  const g1 = quiet(box(p, 7.2, 1.66, 0.02, glass(0xcfe9f8, 0.18), 0, 2.27, -1.22, 0.003)); g1.renderOrder = 2;
  box(p, 7.4, 0.14, 1.4, wall, 0, 3.6, -0.6, 0.04);
  for (const x of [-2.55, 1.9]) { const m = matte(0x2f5f8a, { roughness: 0.95 }); box(p, 0.85, 0.18, 0.75, m, x, 0.86, -0.72, 0.08); box(p, 0.18, 0.95, 0.75, m, x - 0.36, 1.38, -0.72, 0.08); box(p, 0.3, 0.75, 0.5, dark, x, 0.4, -0.74, 0.03); line(p, [x - 0.36, 1.85, -0.4], [x - 0.36, 1.85, -1.05], trim, 0.035); }
  line(p, [-3.6, 3.2, -0.45], [3.6, 3.2, -0.45], trim, 0.045); line(p, [1.05, 0, -0.75], [1.05, 3.55, -0.75], metal(0xf0b932), 0.055);
  const swing = k * 0.42;
  for (const x of [-2.3, -1.25, -0.2, 1.75]) { if (abs(x + 0.2) < 0.01) continue; const e = [x + sin(swing) * 0.55, 3.2 - cos(swing) * 0.55, -0.45]; line(p, [x, 3.2, -0.45], e, matte(0x8a5a30), 0.022); torus(p, 0.11, 0.025, matte(0xf4f1ea), e[0], e[1] - 0.1, -0.45); }
  const x0 = -0.15, hand0 = [x0 + 0.3 + (k > 0 ? 0.55 : -0.05), 2.66, -0.3];
  line(p, [hand0[0] - sin(swing) * 0.2, 3.2, -0.45], [hand0[0], hand0[1] + 0.12, -0.33], matte(0x8a5a30), 0.022); torus(p, 0.11, 0.025, matte(0xf4f1ea), hand0[0], hand0[1], -0.3);
  const L = q => [-q[2], q[1], q[0] - x0];
  const lean = dx => x0 + k * dx;
  person(p, x0, 0, { turn: H, shirt: 0xd9a441, hip: L([lean(0.16), 1.02, 0]), chest: L([lean(0.46), 1.66, 0]), head: L([lean(0.8), 2.2, 0]), tilt: k * 0.18, knees: [L([lean(0.02), 0.58, 0.2]), L([x0 + k * 0.0 + (k > 0 ? 0.16 : -0.02), 0.58, -0.2])], feet: [L([x0, 0.1, 0.22]), L([x0 + (k > 0 ? 0.34 : -0.34), 0.1, -0.22])], hands: [L([hand0[0], hand0[1] - 0.04, -0.28]), L([lean(k > 0 ? 1.0 : 0.2) + (k > 0 ? 0.15 : 0.55), k > 0 ? 1.55 : 1.55, 0.34])] });
  return { head: [lean(0.8), 2.6, 0], feet: [x0, 0.1, 0.4], body: [lean(0.45), 1.5, 0.4], strap: [hand0[0], hand0[1], -0.3], floor: [2.2, 0.02, 0.6], front: [2.0, 1.8, -1.1], rear: [-2.0, 1.8, -1.1] };
}
// 왼쪽으로 도는 버스를 뒤에서 본 모습: 몸은 오른쪽으로 기운다
export function busTurn(p) {
  const road = canvasTex(1024, 640, (g, W, Hh) => { const gr = g.createLinearGradient(0, 0, 0, Hh * 0.55); gr.addColorStop(0, '#9fd0f2'); gr.addColorStop(1, '#e8f5fb'); g.fillStyle = gr; g.fillRect(0, 0, W, Hh); g.fillStyle = '#86ad58'; g.fillRect(0, Hh * 0.52, W, Hh); for (let i = 0; i < 14; i++) { const x = i * 80 + 20, h = 60 + 90 * seed(i); g.fillStyle = ['#e2c9a6', '#b9cdd9', '#d9a48a', '#cfd9b5'][i % 4]; g.fillRect(x, Hh * 0.52 - h, 60, h); } g.fillStyle = '#6d737b'; g.beginPath(); g.moveTo(W * 0.2, Hh); g.bezierCurveTo(W * 0.42, Hh * 0.68, W * 0.4, Hh * 0.55, W * 0.02, Hh * 0.54); g.lineTo(W * 0.02, Hh * 0.57); g.bezierCurveTo(W * 0.34, Hh * 0.6, W * 0.58, Hh * 0.68, W * 0.9, Hh); g.fill(); g.strokeStyle = '#f6e27a'; g.lineWidth = 9; g.setLineDash([34, 26]); g.beginPath(); g.moveTo(W * 0.55, Hh); g.bezierCurveTo(W * 0.5, Hh * 0.68, W * 0.38, Hh * 0.57, W * 0.02, Hh * 0.555); g.stroke(); });
  mesh(p, new THREE.PlaneGeometry(4.3, 2.5), new THREE.MeshBasicMaterial({ map: road, toneMapped: false }), 0, 2.2, -2.45);
  const wall = paint(0xe9e4d6, { roughness: 0.6 }), green = paint(0x2f8a5b), trim = metal(0xc3cad1);
  box(p, 4.8, 0.2, 3.6, matte(0x6d737b, { roughness: 1 }), 0, -0.1, -0.7, 0.02);
  for (let i = -8; i <= 8; i++) box(p, 0.03, 0.006, 3.6, matte(0x565c64), i * 0.28, 0.004, -0.7, 0.001);
  box(p, 4.8, 0.95, 0.16, wall, 0, 0.47, -2.5, 0.02); box(p, 4.8, 0.3, 0.16, wall, 0, 3.55, -2.5, 0.02); box(p, 0.12, 2.6, 0.18, green, 0, 2.2, -2.45, 0.02);
  for (const s of [-1, 1]) { box(p, 0.16, 1.3, 2.4, wall, s * 2.3, 0.65, -1.3, 0.02); box(p, 0.2, 0.12, 2.4, green, s * 2.28, 1.34, -1.3, 0.02); for (const z of [-2.45, -1.3, -0.15]) box(p, 0.16, 2.0, 0.14, green, s * 2.3, 2.4, z, 0.02); box(p, 0.3, 0.14, 2.4, wall, s * 2.2, 3.5, -1.3, 0.03); line(p, [s * 1.35, 3.25, -2.4], [s * 1.35, 3.25, 0.2], trim, 0.045);
    for (const z of [-1.9, -0.75]) { const m = matte(0x2f5f8a, { roughness: 0.95 }); box(p, 0.85, 0.18, 0.7, m, s * 1.75, 0.82, z, 0.07); box(p, 0.85, 0.95, 0.16, m, s * 1.75, 1.36, z + 0.32, 0.07); box(p, 0.6, 0.72, 0.4, dark, s * 1.75, 0.38, z, 0.03); line(p, [s * 1.35, 1.9, z + 0.32], [s * 2.15, 1.9, z + 0.32], trim, 0.03); } }
  const swing = 0.42;
  for (const x of [-1.35, 1.35]) for (const z of [-1.7, -0.5]) { const e = [x + sin(swing) * 0.55, 3.25 - cos(swing) * 0.55, z]; line(p, [x, 3.25, z], e, matte(0x8a5a30), 0.022); torus(p, 0.11, 0.025, matte(0xf4f1ea), e[0], e[1] - 0.1, z); }
  const hx = -0.62;
  line(p, [-1.35, 3.25, -0.05], [hx, 2.72, -0.02], matte(0x8a5a30), 0.022); torus(p, 0.11, 0.025, matte(0xf4f1ea), hx, 2.62, 0);
  const L = q => [-q[0], q[1], -q[2]];
  person(p, 0, 0, { turn: PI, shirt: 0xd9a441, hip: L([0.16, 1.02, 0]), chest: L([0.46, 1.66, 0]), head: L([0.8, 2.2, 0]), knees: [L([-0.12, 0.58, 0]), L([0.3, 0.58, 0])], feet: [L([-0.25, 0.1, 0]), L([0.25, 0.1, 0])], hands: [L([hx + 0.04, 2.6, 0]), L([1.3, 1.7, 0.1])] });
  return { head: [0.8, 2.6, 0], body: [0.5, 1.5, 0.3], feet: [0, 0.1, 0.3], road: [-1.2, 1.9, -2.45], strap: [hx, 2.62, 0] };
}

// ── 망치 자루를 바닥에 두드리는 손
export function hammerHand(p) {
  box(p, 4.6, 0.34, 2.4, matte(0xa8723f), 0, -0.17, 0, 0.04);
  box(p, 1.1, 0.34, 1.1, matte(0x8d9298, { roughness: 1 }), 0, 0.17, 0, 0.05);
  const wood = matte(0xd9a766);
  lathe(p, [[0, 0], [0.14, 0.01], [0.17, 0.08], [0.165, 0.5], [0.13, 1.3], [0.135, 2.34], [0.12, 2.89], [0.11, 3.09], [0, 3.1]], wood, 0, 0.48, 0, 40);
  for (let i = 0; i < 5; i++) torus(p, 0.165 - i * 0.001, 0.008, matte(0x8a5a30), 0, 0.68 + i * 0.09, 0).rotation.x = H;
  const st = metal(0x8f969e, { roughness: 0.38 }), hy = 3.42;
  box(p, 0.55, 0.46, 0.46, st, 0, hy, 0, 0.08);
  const f = cyl(p, 0.21, 0.23, 0.44, st, 0.48, hy, 0, 40); f.rotation.z = -H; const fc = cyl(p, 0.2, 0.2, 0.04, metal(0xc6ccd2), 0.71, hy, 0, 40); fc.rotation.z = -H;
  poly(p, [[-0.26, 0.2], [-0.62, 0.18], [-0.98, 0.0], [-1.1, -0.14], [-0.9, -0.1], [-0.6, -0.04], [-0.26, -0.14]], 0.3, st, 0, 0.03).position.y = hy;
  cyl(p, 0.11, 0.11, 0.025, metal(0x50585e), 0, hy + 0.245, 0);
  hand(p, -0.62, 1.86, 0.02, { rot: [0, 0.12, -H], s: 0.62, curl: 0.2, spread: 0.1, sleeve: 0x2f6b4a });
  for (let i = 0; i < 4; i++) { const yy = 2.12 - i * 0.17; tube(p, [[-0.18, yy, -0.17], [0.12, yy, -0.2], [0.24, yy, 0.0], [0.15, yy, 0.21], [-0.08, yy, 0.22]], 0.077, matte(0xf0c6a0, { roughness: 0.58 }), { n: 40 }); ball(p, -0.08, yy, 0.22, 0.077, 0.077, 0.077, matte(0xf0c6a0)); }
  return { head: [0.3, hy + 0.2, 0.25], handle: [0, 2.6, 0.14], neck: [0, hy - 0.3, 0.16], floor: [0, 0.36, 0.55], end: [0, 0.5, 0.17], hand: [-0.5, 1.86, 0.2] };
}

// ── 택배 상자 단면: 유리병과 공기 주머니
export function parcelBox(p) {
  const card = matte(0xc59561, { roughness: 0.95 }), inner = matte(0xb1824f, { roughness: 1 }), edge = matte(0xe3c08e);
  const W = 3.6, Hh = 3.0, D = 1.5;
  box(p, W, 0.16, D, card, 0, 0.08, 0, 0.01); for (const s of [-1, 1]) box(p, 0.16, Hh, D, card, s * (W / 2 - 0.08), Hh / 2, 0, 0.01);
  box(p, W - 0.2, Hh - 0.1, 0.1, inner, 0, Hh / 2, -D / 2 + 0.05, 0.005);
  for (const s of [-1, 1]) { const f = box(p, 1.5, 0.08, D, card, s * 2.35, Hh + 0.32, 0, 0.006); f.rotation.z = s * 0.45; box(p, 1.5, 0.012, 0.12, matte(0xd9c49a), s * 2.35, Hh + 0.365, 0.3, 0.002).rotation.z = s * 0.45; }
  const wave = (x0, y0, x1, y1) => { const L = hypot(x1 - x0, y1 - y0), n = floor(L / 0.02), nx = -(y1 - y0) / L, ny = (x1 - x0) / L; tube(p, span(0, 1, n, t => [mix(x0, x1, t) + nx * 0.045 * sin(t * L * 34), mix(y0, y1, t) + ny * 0.045 * sin(t * L * 34), D / 2 + 0.004]), 0.01, edge, { n: n * 2 }); for (const s of [-1, 1]) line(p, [x0 + nx * s * 0.065, y0 + ny * s * 0.065, D / 2 + 0.004], [x1 + nx * s * 0.065, y1 + ny * s * 0.065, D / 2 + 0.004], edge, 0.012); };
  wave(-W / 2, 0.08, W / 2, 0.08); for (const s of [-1, 1]) wave(s * (W / 2 - 0.08), 0.16, s * (W / 2 - 0.08), Hh);
  const plastic = new THREE.MeshPhysicalMaterial({ color: 0xf2fbff, roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.72, depthWrite: false, emissive: 0x9fcfee, emissiveIntensity: 0.34 });
  const pouch = (x, y, z, rx, ry, rz, rot) => { const g = grp(p, x, y, z); g.rotation.z = rot; const geo = new THREE.SphereGeometry(1, 56, 40), a = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const sq = q => Math.sign(q) * pow(abs(q), 0.62); a.setXYZ(i, sq(v.x) * rx, sq(v.y) * ry * (1 - 0.35 * pow(abs(v.x), 6)), v.z * rz * (1 - 0.75 * pow(abs(v.x), 4))); } geo.computeVertexNormals(); const m = quiet(mesh(g, geo, plastic)); m.renderOrder = 4; for (const s of [-1, 1]) { box(g, 0.07, ry * 1.25, 0.04, new THREE.MeshStandardMaterial({ color: 0xbcdcee, transparent: true, opacity: 0.8 }), s * rx * 1.02, 0, 0, 0.01); } tube(g, span(-0.75, 0.3, 20, t => [t * rx, ry * 0.55, rz * 0.85]), 0.015, basic(0xffffff, { transparent: true, opacity: 0.85 }), { n: 30 }); };
  pouch(-0.72, 0.52, 0.2, 0.66, 0.34, 0.45, 0.05); pouch(0.72, 0.52, 0.2, 0.66, 0.34, 0.45, -0.06);
  pouch(-1.14, 1.34, 0.2, 0.55, 0.34, 0.45, H - 0.05); pouch(1.14, 1.34, 0.2, 0.55, 0.34, 0.45, H + 0.06);
  pouch(-1.14, 2.42, 0.2, 0.52, 0.33, 0.45, H + 0.08); pouch(1.14, 2.42, 0.2, 0.52, 0.33, 0.45, H - 0.07);
  pouch(-0.34, 2.82, 0.15, 0.5, 0.22, 0.45, 0.08); pouch(0.62, 2.84, 0.15, 0.5, 0.22, 0.45, -0.1);
  const bg = new THREE.MeshPhysicalMaterial({ color: 0x3f8f5f, roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.78 });
  lathe(p, [[0, 0], [0.42, 0.01], [0.48, 0.08], [0.48, 1.2], [0.44, 1.38], [0.2, 1.66], [0.16, 1.75], [0.16, 2.12], [0.19, 2.15], [0.19, 2.22], [0, 2.22]], bg, 0, 0.34, 0.15, 56);
  cyl(p, 0.2, 0.2, 0.16, metal(0xd7b36a), 0, 2.6, 0.15);
  cyl(p, 0.487, 0.487, 0.62, matte(0xf4efe0), 0, 1.04, 0.15); for (const y of [0.82, 1.26]) torus(p, 0.488, 0.012, matte(0x7b3446), 0, y, 0.15).rotation.x = H;
  for (const [y, w] of [[1.14, 0.42], [1.0, 0.3]]) box(p, w, 0.05, 0.01, matte(0x7b3446), 0, y, 0.642, 0.002);
  line(p, [-0.34, 0.5, 0.5], [-0.34, 1.9, 0.5], basic(0xffffff, { transparent: true, opacity: 0.55 }), 0.025);
  return { bottle: [0, 1.6, 0.64], pouch: [-1.14, 1.9, 0.65], pouchBottom: [0.72, 0.6, 0.68], box: [W / 2, 2.0, D / 2], flap: [-2.6, 3.45, 0.7] };
}
