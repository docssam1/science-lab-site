// 교재 그림용 3D 부품: 중 3-2 3단원 「재해·재난과 안전」.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { N, cl, ss, mix, fbm, noise, land, tree, grass, child, boulder, pebble } from './parts-land.js';
import { seed, ball, cloud, drop, beaker } from './parts-water.js';
import { person, table, extr, quiet, slab, book } from './parts-s62-u04.js';
const PI = Math.PI, H = PI / 2, { sin, cos, abs, hypot, min, max, sqrt } = Math;
const V = q => new THREE.Vector3(...q);
const SKIN = 0xf3cda6;
const skin = () => matte(SKIN, { roughness: 0.62 });

// ── 공통: 받침, 비, 비구름, 방울
export function base(p, w, d, c = 0xe9dfc7, { t = 0.26, side = 0xb98553, z = 0, x = 0 } = {}) {
  box(p, w, t * 0.55, d, matte(side), x, -t * 0.72, z, 0.04); box(p, w, t * 0.45, d, matte(c, { roughness: 0.9 }), x, -t * 0.225, z, 0.04);
}
export function rain(p, x0, x1, y0, y1, z0, z1, n = 140, len = 0.36, lean = 0.1) {
  const m = new THREE.MeshBasicMaterial({ color: 0x6f9fca, transparent: true, opacity: 0.62, depthWrite: false, toneMapped: false });
  N(n, i => { const x = mix(x0, x1, seed(i * 1.7 + 1)), y = mix(y0, y1, seed(i * 2.3 + 5)), z = mix(z0, z1, seed(i * 3.1 + 9)); quiet(line(p, [x, y, z], [x - len * lean, y - len, z], m, 0.011)); });
}
export function stormCloud(p, x, y, z, w = 2.2, c = 0x93a0b0) {
  const blobs = [[-0.95, -0.02, 0, 0.44], [-0.55, 0.2, 0.05, 0.6], [0.02, 0.32, -0.02, 0.72], [0.58, 0.18, 0.08, 0.56], [0.98, -0.03, 0, 0.4], [-0.25, -0.02, 0.24, 0.5], [0.32, -0.03, 0.26, 0.5], [-0.3, 0.14, -0.28, 0.5], [0.34, 0.1, -0.3, 0.48]];
  const geo = new THREE.SphereGeometry(1, 160, 110), a = geo.attributes.position, v = new THREE.Vector3(), col = [], hi = new THREE.Color(c).lerp(new THREE.Color(0xffffff), 0.3), lo = new THREE.Color(c).multiplyScalar(0.72), t = new THREE.Color();
  for (let i = 0; i < a.count; i++) {
    v.fromBufferAttribute(a, i).normalize(); const e = new THREE.Vector3(v.x * 1.5, v.y * 0.62, v.z * 0.75).normalize(); let sum = 0;
    for (const [cx, cy, cz, r] of blobs) { const dot = e.x * cx + e.y * (cy - 0.04) + e.z * cz, d = dot * dot - (cx * cx + (cy - 0.04) ** 2 + cz * cz - r * r); if (d > 0) { const q = dot + sqrt(d); if (q > 0) sum += Math.pow(q, 9); } }
    let R = max(0.3, Math.pow(sum, 1 / 9)); R *= 1 + 0.09 * fbm(e.x * 4.2 + x, e.y * 4.2 + e.z * 3.1) + 0.05 * fbm(e.z * 8 + 3, e.x * 8 - e.y * 6);
    let py = e.y * R; if (py < -0.22) py = -0.22 + (py + 0.22) * 0.25; a.setXYZ(i, e.x * R * w / 2.2, py * w / 2.2, e.z * R * w / 2.6);
    t.copy(lo).lerp(hi, ss(-0.2, 0.75, py)); col.push(t.r, t.g, t.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  return quiet(mesh(p, geo, matte(0xffffff, { vertexColors: true, roughness: 1 }), x, y, z));
}
export function puddle(p, x, z, rx, rz, c = 0x93c3da, y = 0.006) {
  const g = new THREE.CircleGeometry(1, 64), a = g.attributes.position;
  for (let i = 1; i < a.count; i++) { const k = 1 + 0.22 * fbm(a.getX(i) * 2 + x, a.getY(i) * 2 + z); a.setXY(i, a.getX(i) * k, a.getY(i) * k); }
  const m = quiet(mesh(p, g, new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 0.82, depthWrite: false }), x, y, z)); m.rotation.x = -H; m.scale.set(rx, rz, 1); return m;
}
const water = (c = 0x5fa9c9, o = 0.82) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: o, depthWrite: false });

// ── 손 (손목이 원점, 손가락은 +y, 손바닥은 +z)
export function hand(p, x, y, z, { rot = [0, 0, 0], s = 1, curl = 0.25, spread = 1, mirror = 1, sleeve = 0x2f6b4a } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot); g.scale.set(s * mirror, s, s); const m = matte(0xf0c6a0, { roughness: 0.58 });
  const palm = lathe(g, [[0, 0], [0.3, 0.02], [0.36, 0.2], [0.45, 0.55], [0.46, 0.78], [0.4, 0.93], [0.24, 1.0], [0, 1.02]], m, 0, 0, 0, 48); palm.scale.z = 0.4;
  [[-0.31, 0.78, 0.115], [-0.1, 0.9, 0.12], [0.115, 0.86, 0.115], [0.32, 0.72, 0.1]].forEach(([fx, len, r], i) => {
    const bx = fx, by = 0.86 - (i === 3 ? 0.08 : i === 0 ? 0.03 : 0), dx = fx * 0.22 * spread;
    const a = [bx, by, 0], b = [bx + dx * 0.5, by + len * 0.5, curl * 0.12], c = [bx + dx * 0.85, by + len * 0.82, curl * 0.36], d = [bx + dx, by + len * 0.98, curl * 0.66];
    tube(g, [[bx, by - 0.25, 0], a, b], r, m, { n: 20 }); tube(g, [b, c, d], r * 0.93, m, { n: 16 }); ball(g, ...b, r * 1.02, r * 1.02, r * 1.02, m); ball(g, ...d, r * 0.93, r * 0.93, r * 0.93, m);
    const nl = ball(g, d[0], d[1] - 0.05, d[2] - r * 0.82, r * 0.6, r * 0.82, r * 0.24, paint(0xf2bfae)); nl.rotation.x = curl * 0.7;
  });
  tube(g, [[-0.2, 0.18, 0.04], [-0.5, 0.45, 0.14], [-0.66, 0.74, 0.22]], 0.145, m, { n: 24 }); ball(g, -0.66, 0.74, 0.22, 0.14, 0.14, 0.14, m); ball(g, -0.26, 0.3, 0.06, 0.24, 0.32, 0.17, m);
  tube(g, [[0, 0.1, 0], [0, -0.45, 0]], 0.29, m, { n: 16 }).scale.z = 0.72;
  if (sleeve) { tube(g, [[0, -0.42, 0], [0, -1.5, 0]], 0.36, matte(sleeve), { n: 20 }).scale.z = 0.8; const cf = torus(g, 0.34, 0.07, matte(new THREE.Color(sleeve).multiplyScalar(0.72).getHex()), 0, -0.45, 0); cf.rotation.x = H; cf.scale.y = 0.8; ball(g, 0, -1.5, 0, 0.36, 0.14, 0.29, matte(sleeve)); }
  return g;
}
const foam = (p, x, y, z, r, n, sp) => N(n, i => { const a = i * 2.39996, k = sqrt(seed(i * 3 + 2)) * sp; const q = r * (0.5 + 0.9 * seed(i + 8)); quiet(ball(p, x + k * cos(a), y + (seed(i + 4) - 0.5) * sp * 0.9, z + k * sin(a) * 0.55, q, q, q, matte(0xfbfdff, { roughness: 0.25, emissive: 0xdde8ee, emissiveIntensity: 0.25 }))); });

// ── 세면대와 수도꼭지
export function basin(p, x, y, z, { w = 2.6, d = 1.8 } = {}) {
  const g = grp(p, x, y, z);
  const bowl = lathe(g, [[0, -0.52], [0.5, -0.5], [0.86, -0.36], [1.02, -0.05], [1.07, 0.02], [1.13, 0.02], [1.15, -0.05], [1.02, -0.42], [0.62, -0.68], [0, -0.72]], paint(0xf4f6f5, { side: THREE.DoubleSide, roughness: 0.18 }), 0, 0, 0, 72); bowl.scale.set(w / 2.3, 1, d / 2.3);
  cyl(g, 0.12, 0.12, 0.03, metal(), 0, -0.5, 0, 32);
  return g;
}
export function faucet(p, x, y, z, { run = 1.0, to = 0.9 } = {}) {
  const g = grp(p, x, y, z), m = metal(0xc9d0d6, { roughness: 0.18 });
  cyl(g, 0.19, 0.22, 0.1, m, 0, 0.05, 0, 40); cyl(g, 0.1, 0.11, 0.9, m, 0, 0.55, 0, 32);
  tube(g, [[0, 0.9, 0], [0, 1.22, 0.04], [0, 1.34, 0.3], [0, 1.3, 0.62], [0, 1.12, to]], 0.095, m, { n: 50 }); cyl(g, 0.115, 0.115, 0.1, m, 0, 1.09, to, 24);
  cyl(g, 0.12, 0.12, 0.14, m, 0, 1.06, 0, 32); line(g, [0, 1.1, -0.02], [0.42, 1.34, -0.08], m, 0.05); ball(g, 0.42, 1.34, -0.08, 0.08, 0.08, 0.08, m);
  if (run) { const s = quiet(cyl(g, 0.062, 0.05, run, water(0xa9dcf2, 0.62), 0, 1.04 - run / 2, to, 20)); s.renderOrder = 3; quiet(cyl(g, 0.022, 0.018, run * 0.96, water(0xffffff, 0.7), 0.028, 1.04 - run / 2, to + 0.04, 8)); }
  return g;
}
export function soap(p, x, y, z, { pump = true, c = 0x7fc3a8 } = {}) {
  const g = grp(p, x, y, z);
  if (pump) { lathe(g, [[0, 0], [0.27, 0], [0.32, 0.06], [0.32, 0.68], [0.24, 0.8], [0.11, 0.84], [0.11, 0.92], [0, 0.92]], paint(c, { roughness: 0.2 }), 0, 0, 0, 48); cyl(g, 0.13, 0.13, 0.08, paint(0xf4f4ef), 0, 0.94, 0, 24); cyl(g, 0.04, 0.04, 0.22, paint(0xf4f4ef), 0, 1.07, 0, 12); box(g, 0.34, 0.09, 0.13, paint(0xf4f4ef), 0.11, 1.2, 0, 0.04); box(g, 0.28, 0.3, 0.03, matte(0xfaf7ee), 0, 0.4, 0.315, 0.01); drop(g, 0, 0.4, 0.34, 0.06, { flat: 0.3 }); }
  else { lathe(g, [[0, 0], [0.44, 0.0], [0.52, 0.1], [0.55, 0.13], [0.46, 0.1], [0.4, 0.06], [0, 0.06]], paint(0xe9eef0, { side: THREE.DoubleSide })); box(g, 0.56, 0.2, 0.36, paint(c, { roughness: 0.25 }), 0, 0.19, 0, 0.09); }
  return g;
}

// ── 사람 자세
export function cougher(p, x, z, { turn = 0, shirt = 0x2f6b4a, hair = 0x3a2b22, hairStyle = 'short', s = 1, mode = 'hand' } = {}) {
  const o = { turn, shirt, hair, hairStyle, s };
  if (mode === 'sleeve') Object.assign(o, { head: [0, 2.14, 0.1], tilt: 0.16, hands: [[-0.36, 1.98, 0.3], [0.5, 1.0, 0.1]], elbows: [[0.14, 1.9, 0.72], [0.55, 1.34, 0.02]] });
  else Object.assign(o, { head: [0, 2.14, 0.16], chest: [0, 1.6, 0.06], tilt: 0.14, hands: [[-0.5, 1.02, 0.08], [0.46, 1.05, 0.14]] });
  return person(p, x, z, o);
}
export function droplets(p, from, to, n = 70, spread = 0.55, sz = 0.035) {
  const a = V(from), b = V(to);
  N(n, i => { const t = 0.08 + 0.92 * seed(i * 3 + 1), q = a.clone().lerp(b, t), r = spread * (0.12 + t) * sqrt(seed(i + 11)), an = i * 2.4; q.y += r * sin(an) - t * t * 0.18; q.z += r * cos(an) * 0.7; const d = drop(p, q.x, q.y, q.z, sz * (0.5 + 1.1 * seed(i + 20)) * (1.15 - 0.4 * t)); d.rotation.z = 1.35; });
}

// ── 문, 손잡이
export function door(p, x, y, z, { w = 2.0, h = 3.3, c = 0xc48a4e, frame = 0x8a5a30, turn = 0, open = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn;
  for (const k of [-1, 1]) box(g, 0.14, h + 0.12, 0.24, matte(frame), k * (w / 2 + 0.07), h / 2 + 0.06, 0, 0.03); box(g, w + 0.28, 0.14, 0.24, matte(frame), 0, h + 0.07, 0, 0.03);
  const leaf = grp(g, -w / 2, 0, 0); leaf.rotation.y = -open; const l = grp(leaf, w / 2, 0, 0);
  box(l, w, h, 0.12, matte(c, { roughness: 0.55 }), 0, h / 2, 0, 0.02); for (const [py, ph] of [[h * 0.72, h * 0.34], [h * 0.26, h * 0.3]]) { box(l, w * 0.66, ph, 0.03, matte(0xb97f45), 0, py, 0.065, 0.015); box(l, w * 0.54, ph - 0.2, 0.03, matte(c, { roughness: 0.55 }), 0, py, 0.085, 0.015); }
  const hm = metal(0xd7b36a, { roughness: 0.22 }); box(l, 0.17, 0.5, 0.04, hm, w / 2 - 0.22, h * 0.47, 0.08, 0.02); line(l, [w / 2 - 0.22, h * 0.5, 0.08], [w / 2 - 0.22, h * 0.5, 0.26], hm, 0.045); tube(l, [[w / 2 - 0.22, h * 0.5, 0.25], [w / 2 - 0.36, h * 0.5, 0.29], [w / 2 - 0.62, h * 0.5, 0.27]], 0.055, hm, { n: 20 }); ball(l, w / 2 - 0.62, h * 0.5, 0.27, 0.058, 0.058, 0.058, hm);
  return { handle: [w / 2 - 0.45, h * 0.5, 0.29] };
}
export function germ(p, x, y, z, s = 0.1, c = 0x8a5fb0) {
  const g = grp(p, x, y, z), m = paint(c); ball(g, 0, 0, 0, s, s, s, m);
  N(14, i => { const yy = 1 - 2 * (i + 0.5) / 14, r = sqrt(1 - yy * yy), a = i * 2.39996, d = [r * cos(a), yy, r * sin(a)]; line(g, d.map(v => v * s * 0.8), d.map(v => v * s * 1.5), m, s * 0.11); ball(g, ...d.map(v => v * s * 1.55), s * 0.2, s * 0.2, s * 0.2, m); });
  g.traverse(o => { if (o.isMesh) o.userData.noShadow = true; }); return g;
}

// ── 모기(머리, 가슴, 줄무늬 배, 다리 여섯, 날개 한 쌍, 주둥이, 더듬이)
export function mosquito(p, x, y, z, { s = 1, turn = 0, tilt = 0, flying = false } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.rotation.z = tilt; g.scale.setScalar(s);
  const dk = matte(0x2c2624, { roughness: 0.55 }), br = matte(0x59463a, { roughness: 0.55 }), wh = matte(0xe9e4da), leg = matte(0x2a2220, { roughness: 0.4 });
  const th = ball(g, 0, 0.56, 0, 0.3, 0.27, 0.22, br); th.rotation.z = 0.2; for (const k of [-0.09, 0, 0.09]) tube(g, [[-0.2, 0.75 - abs(k), k], [0.02, 0.83 - abs(k) * 0.6, k], [0.22, 0.73 - abs(k), k]], 0.012, k ? wh : matte(0xc9bfae));
  ball(g, 0.34, 0.6, 0, 0.14, 0.15, 0.15, dk); for (const k of [-1, 1]) { ball(g, 0.38, 0.62, 0.1 * k, 0.085, 0.095, 0.075, paint(0x4a2f2a, { roughness: 0.15 })); tube(g, [[0.43, 0.68, 0.05 * k], [0.66, 0.86, 0.14 * k], [0.92, 0.9, 0.24 * k]], 0.012, leg); N(6, i => { const t = (i + 1) / 7, a = [0.43 + 0.49 * t, 0.68 + 0.26 * sin(t * 2.2), (0.05 + 0.19 * t) * k]; line(g, a, [a[0] + 0.02, a[1] + 0.09, a[2] + 0.04 * k], leg, 0.005); line(g, a, [a[0] + 0.02, a[1] - 0.09, a[2] + 0.04 * k], leg, 0.005); }); tube(g, [[0.45, 0.56, 0.05 * k], [0.62, 0.48, 0.07 * k], [0.72, 0.38, 0.08 * k]], 0.022, dk); }
  tube(g, [[0.44, 0.55, 0], [0.74, 0.34, 0], [0.98, 0.1, 0], [1.08, flying ? -0.02 : 0, 0]], 0.022, dk, { n: 40 });
  const seg = [[-0.3, 0.52, 0.15], [-0.46, 0.485, 0.165], [-0.62, 0.45, 0.165], [-0.78, 0.42, 0.155], [-0.93, 0.4, 0.14], [-1.06, 0.39, 0.115], [-1.17, 0.385, 0.08]];
  seg.forEach(([a, b, r], i) => { const q = ball(g, a, b, 0, 0.14, r, r, i % 2 ? wh : dk); q.rotation.z = 0.2; const w = ball(g, a + 0.04, b + 0.005, 0, 0.11, r * 1.01, r * 1.01, dk); w.rotation.z = 0.2; });
  for (const k of [-1, 1]) [[0.16, [0.5, 0.5, 0.55], [0.95, 0.0, 0.82]], [0.0, [-0.05, 0.62, 0.72], [0.12, 0.0, 1.05]], [-0.16, [-0.7, 0.86, 0.6], [-1.45, flying ? 0.45 : 0.0, 0.9]]].forEach(([ax, kn, ft], i) => {
    const a = [ax, 0.46, 0.13 * k], b = [kn[0], kn[1], kn[2] * k], e = [ft[0], ft[1], ft[2] * k], mid = [mix(b[0], e[0], 0.62), mix(b[1], e[1], 0.78), mix(b[2], e[2], 0.62)];
    tube(g, [a, [mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.62), mix(a[2], b[2], 0.55)], b], 0.026, leg, { n: 20 }); line(g, b, mid, leg, 0.018); line(g, mid, e, leg, 0.013); ball(g, ...b, 0.03, 0.03, 0.03, wh); ball(g, ...mid, 0.021, 0.021, 0.021, wh); line(g, e, [e[0] + 0.12, e[1], e[2] + 0.02 * k], leg, 0.011);
  });
  const ws = new THREE.Shape(); ws.moveTo(0, 0); ws.bezierCurveTo(-0.25, 0.16, -0.9, 0.3, -1.3, 0.14); ws.bezierCurveTo(-1.45, 0.02, -1.25, -0.12, -0.9, -0.14); ws.bezierCurveTo(-0.55, -0.13, -0.2, -0.07, 0, 0);
  for (const k of [-1, 1]) {
    const w = grp(g, -0.06, 0.8, 0.09 * k); w.rotation.set(flying ? -k * 0.75 : -k * 0.14, k * (flying ? 0.55 : 0.2), flying ? -0.45 : -0.04);
    const f = quiet(mesh(w, new THREE.ShapeGeometry(ws, 30), new THREE.MeshPhysicalMaterial({ color: 0xbfd0da, transparent: true, opacity: 0.46, roughness: 0.15, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 }))); f.rotation.x = -H * 0.86 * 1; f.userData.plain = true;
    const vein = matte(0x55504c); for (const [ex, ez] of [[-1.3, -0.11], [-1.36, 0.01], [-1.05, 0.1], [-0.8, -0.2]]) { const c = cos(-H * 0.86), sn = sin(-H * 0.86); line(w, [0, 0, 0], [ex, -ez * c, -ez * sn], vein, 0.005); }
    tube(w, ws.getPoints(24).map(q => [q.x, q.y * cos(-H * 0.86), q.y * sin(-H * 0.86)]), 0.007, vein, { n: 90 });
  }
  return g;
}
// 고인 물이 있는 헌 타이어
export function tire(p, x, y, z, r = 1.0) {
  const g = grp(p, x, y, z), m = matte(0x34363a, { roughness: 0.85 });
  lathe(g, [[r * 0.56, 0.06], [r * 0.66, 0], [r * 0.92, 0], [r * 1.0, 0.1], [r * 1.0, 0.34], [r * 0.92, 0.44], [r * 0.66, 0.44], [r * 0.56, 0.38], [r * 0.6, 0.3], [r * 0.76, 0.36], [r * 0.82, 0.22], [r * 0.76, 0.08], [r * 0.6, 0.14], [r * 0.56, 0.06]], m, 0, 0, 0, 90);
  N(36, i => { const a = i * PI / 18; const q = box(g, 0.07, 0.22, 0.05, matte(0x24262a), r * 1.0 * sin(a), 0.22, r * 1.0 * cos(a), 0.015); q.rotation.y = a; q.rotation.z = 0.25; });
  const w = quiet(cyl(g, r * 0.72, r * 0.72, 0.02, water(0x6f9c8c, 0.86), 0, 0.2, 0, 64)); w.renderOrder = 2;
  for (const k of [0.16, 0.27]) { const q = torus(g, k * r, 0.008, matte(0xcfe6de), 0.12 * r, 0.215, 0.16 * r); q.rotation.x = H; }
  return g;
}
export function fly(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const k = matte(0x2a2b2d, { roughness: 0.4 });
  ball(g, -0.07, 0.09, 0, 0.1, 0.075, 0.075, k); ball(g, 0.04, 0.1, 0, 0.07, 0.065, 0.065, matte(0x4a4c50)); ball(g, 0.12, 0.1, 0, 0.045, 0.05, 0.055, k); for (const q of [-1, 1]) { ball(g, 0.135, 0.115, 0.035 * q, 0.028, 0.03, 0.025, paint(0x8a2e24)); const w = quiet(ball(g, -0.11, 0.17, 0.075 * q, 0.13, 0.008, 0.05, new THREE.MeshPhysicalMaterial({ color: 0xd8e4ea, transparent: true, opacity: 0.55, depthWrite: false }))); w.rotation.y = 0.45 * q; for (const a of [-0.08, 0, 0.08]) line(g, [a * 0.6, 0.07, 0.04 * q], [a, 0, 0.13 * q], k, 0.008); }
  return g;
}
export function plate(p, x, y, z, r = 0.7) { lathe(grp(p, x, y, z), [[0, 0.02], [r * 0.66, 0.02], [r, 0.12], [r + 0.02, 0.14], [r * 0.95, 0.15], [r * 0.64, 0.06], [0, 0.06]], paint(0xf6f4ee, { side: THREE.DoubleSide }), 0, 0, 0, 64); }
export function cup(p, x, y, z, { r = 0.26, h = 0.66, fill = 0, fc = 0x9fd4ec, c = null } = {}) {
  const g = grp(p, x, y, z);
  if (c) { lathe(g, [[0, 0], [r * 0.82, 0], [r * 0.86, 0.02], [r, h], [r + 0.015, h + 0.015], [r - 0.035, h + 0.015], [r - 0.05, h - 0.04], [r * 0.8, 0.08], [0, 0.08]], paint(c, { side: THREE.DoubleSide }), 0, 0, 0, 48); }
  else { const q = lathe(g, [[0, 0.01], [r * 0.8, 0.01], [r * 0.84, 0.05], [r, h]], glass(0xc4e2ee, 0.3, { side: THREE.DoubleSide }), 0, 0, 0, 48); q.renderOrder = 4; const rim = torus(g, r, 0.018, glass(0x9fc4d6, 0.85), 0, h, 0); rim.rotation.x = H; }
  if (fill) { const w = quiet(cyl(g, r * (0.82 + 0.16 * fill), r * 0.8, h * fill, water(fc, 0.8), 0, h * fill / 2 + 0.03, 0, 40)); w.renderOrder = 2; }
  return g;
}

// ── 감염병 확산: 책 3쪽(sp-)
export function spCough(p) { base(p, 5.4, 2.6, 0xe6e0cc); const a = cougher(p, -1.55, 0, { turn: 1.15, shirt: 0xb4512e }); person(p, 1.6, 0, { turn: -1.15, shirt: 0x2f6b4a, hairStyle: 'bob', hands: [[-0.5, 1.05, 0.1], [0.5, 1.05, 0.1]] }); droplets(p, [-1.0, 2.0, 0.2], [0.95, 2.0, 0.1], 90, 0.55); germ(p, -0.15, 2.45, 0.2, 0.09); germ(p, 0.35, 1.8, 0.3, 0.07); return { drop: [0, 2.1, 0.2] }; }
export function spTouch(p) {
  base(p, 5.4, 2.8, 0xdde3df); box(p, 2.7, 3.6, 0.2, matte(0xd9d6cc), 0, 1.8, -0.95, 0.03);
  const g = grp(p, 0, 1.0, -0.82); box(g, 0.95, 1.75, 0.12, metal(0xc3cad1, { roughness: 0.35 }), 0, 0.65, 0, 0.05);
  N(8, i => { const q = cyl(g, 0.13, 0.13, 0.08, metal(0xeef1f3, { roughness: 0.25 }), -0.2 + 0.4 * (i % 2), 1.28 - 0.34 * Math.floor(i / 2), 0.08, 32); q.rotation.x = H; const r = torus(g, 0.14, 0.018, i === 5 ? matte(0xf0a93a, { emissive: 0xd9861f, emissiveIntensity: 0.7 }) : metal(0x7d868e), q.position.x, q.position.y, 0.12); });
  person(p, -1.45, 0.1, { turn: 2.0, shirt: 0x2f6b4a, hands: [[-0.5, 1.02, 0.08], [0.12, 1.72, 1.42]], elbows: [[-0.55, 1.35, 0], [0.5, 1.45, 0.66]] });
  person(p, 1.75, 0.35, { turn: -1.2, shirt: 0xd9a441, hairStyle: 'pony', hands: [[-0.34, 1.62, 0.66], [0.3, 1.5, 0.6]] });
  germ(p, 0.2, 1.9, -0.58, 0.07); germ(p, -0.35, 2.25, -0.6, 0.055); germ(p, 0.55, 1.35, -0.6, 0.05); return { button: [0.2, 1.6, -0.7] };
}
export function spWater(p) {
  base(p, 5.4, 3, 0xe9e0c8); table(p, 0, 0, 4.4, 2.1, 1.25);
  cup(p, -1.35, 1.25, 0.25, { r: 0.34, h: 0.92, fill: 0.72, fc: 0xb9c9a2 }); germ(p, -1.42, 1.62, 0.56, 0.055); germ(p, -1.22, 1.9, 0.52, 0.045);
  lathe(p, [[0, 0], [0.34, 0], [0.52, 0.2], [0.56, 0.7], [0.42, 0.98], [0.24, 1.14], [0.22, 1.36], [0.28, 1.42], [0.2, 1.42]], glass(0xc4e2ee, 0.3, { side: THREE.DoubleSide }), -2.05, 1.25, -0.45, 48).renderOrder = 4; quiet(cyl(p, 0.49, 0.42, 0.62, water(0xb9c9a2, 0.75), -2.05, 1.6, -0.45, 40));
  plate(p, 0.65, 1.25, 0.15, 0.95); for (const [a, c, r] of [[0.35, 0.05, 0.3], [0.85, 0.3, 0.27], [0.9, -0.15, 0.25]]) { const q = ball(p, a, 1.42, c, r, r * 0.55, r * 0.8, matte(0xc98a52, { roughness: 0.6 })); q.rotation.y = a * 4; for (let i = 0; i < 5; i++) { const s = ball(p, a - 0.14 + i * 0.07, 1.42 + r * 0.52, c + 0.03 * sin(i * 3), 0.03, 0.015, 0.09, matte(0x8a5a30)); s.rotation.y = 0.5; } }
  for (let i = 0; i < 7; i++) { const l = ball(p, 0.45 + 0.13 * i, 1.33, 0.62 - 0.07 * (i % 3), 0.14, 0.035, 0.1, matte(i % 2 ? 0x8cb652 : 0x6f9c41)); l.rotation.y = i; }
  fly(p, 0.36, 1.62, 0.07, 1.6, 0.4); fly(p, 1.45, 1.36, 0.45, 1.5, 2.4); fly(p, 1.2, 2.05, -0.1, 1.3, -0.5);
  return { water: [-1.35, 2.0, 0.25], food: [0.65, 1.6, 0.2] };
}
export function spMosquito(p) {
  base(p, 4.6, 2.6, 0x97b566, { side: 0x8a5a35 }); grass(p, [-2.2, 2.2, -1.2, 1.2], { n: 700, size: 0.14, skip: (x, z) => hypot(x + 0.5, z) < 1.05 });
  tire(p, -0.65, 0, 0, 1.0); mosquito(p, 0.95, 0.75, 0.45, { s: 0.78, turn: 0.15, flying: true }); mosquito(p, -0.95, 0.9, -0.3, { s: 0.36, turn: 2.6, flying: true }); mosquito(p, -1.45, 0.45, 0.45, { s: 0.26, turn: 0.4 });
  return { bug: [0.95, 1.2, 0.45], water: [-0.65, 0.25, 0.2] };
}
// ── 평가 7쪽(rt-): 길 네 가지. 3쪽과 다른 구도
export function rtCough(p) { base(p, 3.4, 2.4, 0xe9e0c8); cougher(p, -0.55, 0, { turn: 0.95, shirt: 0x7b3446, hairStyle: 'bob' }); droplets(p, [-0.05, 2.02, 0.35], [1.55, 1.75, 0.85], 80, 0.6, 0.042); return { drop: [1.0, 1.9, 0.6] }; }
export function rtHandle(p) {
  base(p, 3.6, 2.2, 0xd8d2c2); box(p, 0.7, 3.7, 0.18, matte(0xe6e2d6), -1.45, 1.85, -0.35, 0.02);
  const d = door(p, 0.05, 0, -0.35, { w: 1.9, h: 3.3 });
  person(p, 0.9, 0.65, { turn: PI + 0.6, shirt: 0x2f6b4a, hands: [[-0.07, 1.62, 0.8], [0.5, 1.0, 0.1]] });
  germ(p, 0.22, 1.9, 0.02, 0.085); germ(p, 0.66, 2.12, 0.05, 0.065); germ(p, 0.1, 1.38, 0.05, 0.055);
  return { handle: [0.05 + d.handle[0], d.handle[1], -0.06] };
}
export function rtFood(p) {
  base(p, 4.4, 2.6, 0xcbbd98);
  const g = grp(p, -1.1, 0, -0.1), w = matte(0xa97440);
  lathe(g, [[0, 0.04], [0.72, 0.04], [0.82, 0.12], [0.9, 1.25], [0.95, 1.32], [0.85, 1.32], [0.8, 1.22], [0.74, 0.14], [0, 0.12]], paint(0x5f7f8f, { side: THREE.DoubleSide, roughness: 0.5 }), 0, 0, 0, 56);
  for (const y of [0.35, 1.0]) { const r = torus(g, 0.855 + 0.03 * (y - 0.35), 0.025, metal(0x8d969d), 0, y, 0); r.rotation.x = H; }
  quiet(cyl(g, 0.82, 0.82, 0.02, water(0x8d8a55, 0.95), 0, 1.02, 0, 56));
  for (let i = 0; i < 9; i++) { const l = ball(g, 0.55 * cos(i * 2.4) * seed(i + 2), 1.045, 0.55 * sin(i * 2.4) * seed(i + 2), 0.13, 0.012, 0.07, matte(i % 3 ? 0x7a6a35 : 0x55703a)); l.rotation.y = i * 1.7; }
  plate(p, 1.05, 0.02, 0.35, 0.82); for (const [a, c, r] of [[0.82, 0.3, 0.3], [1.3, 0.45, 0.26], [1.12, 0.08, 0.24]]) { const q = ball(p, a, 0.2, c, r, r * 0.6, r * 0.82, matte(0xb9a066)); q.rotation.y = a * 5; for (let i = 0; i < 5; i++) ball(p, a + (seed(i + a) - 0.5) * r, 0.2 + r * 0.55, c + (seed(i + c) - 0.5) * r, 0.045, 0.025, 0.045, matte(0x6f7d42)); }
  fly(p, 0.88, 0.44, 0.34, 1.7, 0.6); fly(p, 1.75, 0.16, 0.7, 1.5, 2.6); fly(p, 0.35, 1.3, 0.2, 1.4, -0.4); germ(p, -0.75, 1.55, 0.4, 0.075); germ(p, -1.35, 1.68, 0.1, 0.055);
  return { water: [-1.1, 1.05, 0], food: [1.05, 0.35, 0.35] };
}
export function rtMosquito(p) { base(p, 5.3, 2.4, 0xcfd8c4, { x: 0.8 }); hand(p, 1.45, 0.45, 0.1, { s: 1.25, rot: [-H + 0.0, 0, H], curl: 0.15, sleeve: 0x2f6b4a }); mosquito(p, 0.0, 0.93, 0.12, { s: 0.92, turn: 0.35 }); return { bug: [0, 1.7, 0.1] }; }

// ── 비 내리는 세 장면
function field(p, { c = 0x8db45c, soil = 0xa8784a } = {}) { box(p, 7.2, 0.5, 4.4, matte(soil), 0, -0.3, 0, 0.04); box(p, 7.2, 0.1, 4.4, matte(c, { roughness: 1 }), 0, -0.05, 0, 0.03); }
function sky(p) { stormCloud(p, -1.8, 3.5, -0.8, 2.6); stormCloud(p, 1.5, 3.75, -1.1, 3.0); rain(p, -3.3, 3.3, 0.55, 3.3, -1.9, 1.9, 190, 0.34, 0.16); }
export function rainField(p) {
  field(p); grass(p, [-3.5, 3.5, -2.1, 2.1], { n: 2600, size: 0.13, skip: (x, z) => hypot((x + 1.4) / 1.0, (z - 0.8) / 0.5) < 1 || hypot((x - 1.7) / 0.9, (z + 0.6) / 0.45) < 1 });
  puddle(p, -1.4, 0.8, 0.95, 0.46); puddle(p, 1.7, -0.6, 0.85, 0.42); puddle(p, 0.6, 1.4, 0.45, 0.24);
  for (const [a, c, r] of [[2.8, 1.3, 0.22], [-2.9, -1.0, 0.3], [2.4, -1.5, 0.16]]) boulder(p, a, r * 0.4, c, r, 0x8f8a80);
  sky(p); return { c: [0, 1.5, 0] };
}
function houseW(p, x, z, { w = 1.25, d = 0.95, h = 0.95, roof = 0xb4512e, wall = 0xf4e6cd, turn = 0, s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; g.scale.setScalar(s); box(g, w, h, d, matte(wall), 0, h / 2, 0, 0.025); box(g, w + 0.05, 0.12, d + 0.05, matte(0xa79b8a), 0, 0.06, 0, 0.02);
  const rh = 0.52, gable = new THREE.Shape(); gable.moveTo(-d / 2, 0); gable.lineTo(0, rh - 0.04); gable.lineTo(d / 2, 0); gable.lineTo(-d / 2, 0); const e = mesh(g, new THREE.ExtrudeGeometry(gable, { depth: w - 0.04, bevelEnabled: false }), matte(wall), -(w - 0.04) / 2, h, 0); e.rotation.y = H;
  const an = Math.atan2(rh, d / 2), len = hypot(rh, d / 2) + 0.14;
  for (const k of [-1, 1]) { const sl = grp(g, 0, h + rh / 2, k * d / 4); sl.rotation.x = k * an; box(sl, w + 0.22, 0.07, len, matte(roof, { roughness: 0.7 }), 0, 0.03, k * 0.02, 0.02); for (let i = -3; i <= 3; i++) box(sl, 0.035, 0.03, len, matte(new THREE.Color(roof).multiplyScalar(0.8).getHex()), i * (w + 0.1) / 7, 0.075, k * 0.02, 0.008); }
  box(g, w + 0.22, 0.09, 0.1, matte(new THREE.Color(roof).multiplyScalar(0.7).getHex()), 0, h + rh + 0.06, 0, 0.03);
  box(g, 0.28, 0.54, 0.04, matte(0x8a5a30), -w * 0.22, 0.27, d / 2, 0.012); ball(g, -w * 0.22 + 0.08, 0.27, d / 2 + 0.035, 0.022, 0.022, 0.022, metal(0xd7b36a));
  const win = (a, b, cz, ry = 0) => { const q = grp(g, a, b, cz); q.rotation.y = ry; box(q, 0.34, 0.3, 0.03, matte(0xfaf7ee), 0, 0, 0, 0.008); box(q, 0.28, 0.24, 0.02, paint(0x7fb0cc, { roughness: 0.15 }), 0, 0, 0.014, 0.004); box(q, 0.018, 0.24, 0.012, matte(0xfaf7ee), 0, 0, 0.028, 0.002); box(q, 0.4, 0.04, 0.08, matte(0xcfc5b2), 0, -0.17, 0.02, 0.008); };
  win(w * 0.22, h * 0.56, d / 2); win(w / 2, h * 0.56, 0, H); win(-w / 2, h * 0.56, 0, -H);
  box(g, 0.16, 0.34, 0.16, matte(0x8d7a6a), w * 0.26, h + rh * 0.66, -d * 0.16, 0.012); return g;
}
export function rainFlood(p) {
  field(p, { c: 0x9aab6e }); box(p, 7.2, 0.02, 0.9, matte(0x8a8d91), 0, 0.01, 0.75, 0.005);
  houseW(p, -2.1, -0.55, { turn: 0.25 }); houseW(p, 0.15, -0.95, { roof: 0x4a6a8a, turn: -0.1, w: 1.35 }); houseW(p, 2.3, -0.35, { roof: 0x2f6b4a, turn: -0.35 }); houseW(p, -1.0, 1.35, { roof: 0x7b3446, s: 0.82, turn: 0.1 });
  tree(p, -3.15, 0, 0.6, 1.25); tree(p, 1.25, 0, 0.7, 1.05); tree(p, 3.15, 0, -1.4, 1.3); tree(p, -0.9, 0, -1.7, 1.1, 1);
  const car = grp(p, 1.95, 0, 1.3); car.rotation.y = -0.2; box(car, 1.05, 0.34, 0.58, paint(0xd9a441), 0, 0.3, 0, 0.13); box(car, 0.6, 0.28, 0.54, paint(0xd9a441), -0.06, 0.58, 0, 0.12); box(car, 0.5, 0.17, 0.56, paint(0x8fc3dc, { roughness: 0.15 }), -0.06, 0.6, 0, 0.05); for (const a of [-0.34, 0.34]) for (const b of [-0.28, 0.28]) cyl(car, 0.13, 0.13, 0.1, matte(0x2e3033), a, 0.14, b, 24).rotation.x = H;
  const w = quiet(box(p, 7.24, 0.4, 4.44, water(0x9a875c, 0.9), 0, 0.2, 0, 0.01)); w.renderOrder = 3;
  for (let i = 0; i < 46; i++) { const x = -3.3 + 6.6 * seed(i * 3), z = -2 + 4 * seed(i * 5 + 1); quiet(box(p, 0.16 + 0.3 * seed(i), 0.004, 0.018, matte(0xd8cfae, { transparent: true, opacity: 0.8 }), x, 0.404, z, 0.001)); }
  for (const [a, c, r] of [[-2.6, 1.6, 0.4], [0.6, 0.35, -0.5]]) { const b = cyl(p, 0.055, 0.055, 0.8, matte(0x8a6038), a, 0.42, c, 10); b.rotation.set(0, r, H); }
  sky(p); return { c: [0, 1.5, 0] };
}
export function rainPaddy(p) {
  box(p, 7.2, 0.5, 4.4, matte(0xa8784a), 0, -0.3, 0, 0.04);
  const levee = (x, z, w, d) => { box(p, w, 0.2, d, matte(0x8f6c43), x, 0.04, z, 0.07); grass(p, [x - w / 2 + 0.04, x + w / 2 - 0.04, z - d / 2 + 0.03, z + d / 2 - 0.03], { n: Math.round(w * d * 420), h: () => 0.14, size: 0.09 }); };
  levee(0, -2.05, 7.2, 0.3); levee(0, 2.05, 7.2, 0.3); levee(-3.45, 0, 0.3, 4.4); levee(3.45, 0, 0.3, 4.4); levee(0, 0, 6.8, 0.26);
  const w = quiet(box(p, 6.6, 0.1, 3.8, water(0x78a0a0, 0.78), 0, -0.01, 0, 0.004)); w.renderOrder = 1;
  const blade = new THREE.PlaneGeometry(1, 1, 1, 5), a = blade.attributes.position; for (let i = 0; i < a.count; i++) { const t = a.getY(i) + 0.5; a.setXYZ(i, a.getX(i) * 0.09 * (1 - t * 0.88), t, 0.34 * t * t); } blade.computeVertexNormals();
  const cols = [0x6fae3c, 0x82bd48, 0x5d9c36, 0x93c752], spots = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 17; c++) spots.push([-3.04 + c * 0.38, (r < 4 ? -1.7 + r * 0.45 : 0.36 + (r - 4) * 0.45)]);
  const per = 16, im = new THREE.InstancedMesh(blade, matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.8 }), spots.length * per), o = new THREE.Object3D(), col = new THREE.Color(); let k = 0;
  spots.forEach(([x, z], q) => N(per, i => { const n = q * 31 + i, an = seed(n) * 2 * PI; o.position.set(x + 0.04 * cos(an), 0, z + 0.04 * sin(an)); o.rotation.set(0, an, 0); const s = 0.42 + 0.24 * seed(n + 3); o.scale.set(s, s, s * (0.3 + 0.6 * seed(n + 5))); o.updateMatrix(); im.setMatrixAt(k, o.matrix); im.setColorAt(k++, col.set(cols[i % 4])); }));
  p.add(im); sky(p); return { c: [0, 1.5, 0] };
}

// ── 화학 물질 저장 시설
export function tankYard(p) {
  base(p, 10.4, 4.6, 0xc9c6bc, { side: 0x8d877f });
  for (let i = 0; i < 260; i++) pebble(p, -5 + 10 * seed(i * 2), 0.01, -2.1 + 4.2 * seed(i * 3 + 1), 0.018 + 0.025 * seed(i), [0xb5b1a6, 0x9d998f, 0xd6d2c6][i % 3]);
  const steel = () => metal(0xd9dde0, { roughness: 0.45, metalness: 0.6 }), pipe = () => metal(0x9aa7ad, { roughness: 0.4 }), rust = matte(0x9a5530, { roughness: 0.95 });
  const T = grp(p, -0.3, 1.75, -0.75);
  const body = lathe(T, [[0, -2.05], [0.45, -2.0], [0.82, -1.85], [1.0, -1.6], [1.0, 1.6], [0.82, 1.85], [0.45, 2.0], [0, 2.05]], steel(), 0, 0, 0, 72); body.rotation.z = H;
  for (const x of [-1.55, -0.52, 0.52, 1.55]) { const r = torus(T, 1.008, 0.02, pipe(), x, 0, 0); r.rotation.y = H; }
  for (const x of [-1.15, 1.15]) { const s = new THREE.Shape(); s.moveTo(-0.95, -1.75); s.lineTo(0.95, -1.75); s.lineTo(0.8, -0.62); s.absarc(0, 0, 1.01, -0.66, -PI + 0.66, true); s.lineTo(-0.95, -1.75); const e = mesh(T, new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), matte(0x9d998f), x - 0.15, 0, 0); e.rotation.y = H; }
  cyl(T, 0.34, 0.34, 0.2, pipe(), -0.7, 1.05, 0, 40); cyl(T, 0.42, 0.42, 0.07, pipe(), -0.7, 1.17, 0, 40); N(8, i => cyl(T, 0.035, 0.035, 0.05, metal(0x6d767c), -0.7 + 0.35 * cos(i * PI / 4), 1.23, 0.35 * sin(i * PI / 4), 10));
  for (const x of [1.2, 1.62]) line(T, [x, -1.75, 1.14], [x, 1.25, 1.14], matte(0xe0a92e), 0.035); N(9, i => line(T, [1.2, -1.55 + i * 0.32, 1.14], [1.62, -1.55 + i * 0.32, 1.14], matte(0xe0a92e), 0.024));
  const cz = 0.985, cr = [[0.45, -0.46], [0.56, -0.57], [0.5, -0.66], [0.64, -0.76], [0.6, -0.86], [0.68, -0.94]];
  for (let i = 0; i < cr.length - 1; i++) { const q = k => { const [x, y] = cr[k]; return [x, y, sqrt(max(0, 1.012 * 1.012 - y * y))]; }; line(T, q(i), q(i + 1), matte(0x26211e), 0.034 - i * 0.003); if (i % 2) line(T, q(i), [q(i)[0] + 0.17, q(i)[1] - 0.02, q(i)[2]], matte(0x26211e), 0.017); }
  const flange = (x, y, z, r = 0.3, axis = 'x', m = pipe()) => { const q = cyl(p, r, r, 0.09, m, x, y, z, 40); if (axis === 'x') q.rotation.z = H; else q.rotation.x = H; N(8, i => { const a = i * PI / 4 + 0.39, b = axis === 'x' ? cyl(p, 0.032, 0.032, 0.15, metal(0x5d666c), x, y + r * 0.74 * cos(a), z + r * 0.74 * sin(a), 10) : cyl(p, 0.032, 0.032, 0.15, metal(0x5d666c), x + r * 0.74 * cos(a), y + r * 0.74 * sin(a), z, 10); if (axis === 'x') b.rotation.z = H; else b.rotation.x = H; }); };
  tube(p, [[-2.3, 1.75, -0.75], [-2.9, 1.75, -0.7], [-3.25, 1.6, -0.35], [-3.3, 1.2, 0.2], [-3.3, 0.72, 0.62], [-3.3, 0.62, 1.1]], 0.17, pipe(), { n: 70 });
  tube(p, [[-4.9, 0.62, 1.1], [-2.75, 0.62, 1.1]], 0.17, pipe());
  tube(p, [[-2.75, 0.62, 1.1], [-1.75, 0.62, 1.1]], 0.172, matte(0x8d6a52, { roughness: 0.9 }));
  for (let i = 0; i < 80; i++) { const a = -0.2 + 3.1 * seed(i), x = -2.72 + 0.94 * seed(i + 7); ball(p, x, 0.62 + 0.172 * sin(a), 1.1 + 0.172 * cos(a - 0.0), 0.02 + 0.045 * seed(i + 2) ** 2, 0.018 + 0.03 * seed(i + 3), 0.012, i % 3 ? rust : matte(0xc0702f)); }
  const hole = ball(p, -2.3, 0.7, 1.262, 0.085, 0.065, 0.03, matte(0x14100d)); torus(p, 0.085, 0.022, rust, -2.3, 0.7, 1.262).scale.y = 0.8;
  for (const x of [-4.4, -2.95, -1.55]) { box(p, 0.16, 0.44, 0.4, matte(0x8d877f), x, 0.22, 1.1, 0.02); box(p, 0.26, 0.05, 0.5, matte(0x77726a), x, 0.025, 1.1, 0.01); }
  flange(-4.95, 0.62, 1.1); flange(-1.72, 0.62, 1.1);
  tube(p, [[1.7, 1.75, -0.75], [2.35, 1.75, -0.7], [2.6, 1.55, -0.2], [2.6, 0.95, 0.5], [2.6, 0.72, 1.1], [2.9, 0.72, 1.1]], 0.17, pipe(), { n: 70 });
  tube(p, [[2.9, 0.72, 1.1], [3.1, 0.72, 1.1]], 0.17, pipe()); flange(3.13, 0.72, 1.1);
  const loose = grp(p, 3.43, 0.71, 1.1); loose.rotation.z = -0.1; const fq = cyl(loose, 0.3, 0.3, 0.09, pipe(), 0, -0.01, 0, 40); fq.rotation.z = H; tube(loose, [[0.02, 0, 0], [0.7, 0.0, 0]], 0.17, pipe());
  N(8, i => { if (i === 0 || i === 7) return; const a = i * PI / 4 + 0.39; const b = cyl(loose, 0.032, 0.032, 0.15, metal(0x5d666c), 0, 0.222 * cos(a), 0.222 * sin(a), 10); b.rotation.z = H; });
  { const b = grp(p, 3.45, 0.99, 1.36); b.rotation.set(0.5, 0, H + 0.45); cyl(b, 0.03, 0.03, 0.26, metal(0x5d666c), 0, 0, 0, 10); cyl(b, 0.062, 0.062, 0.06, metal(0x5d666c), 0, -0.13, 0, 6); }
  tube(p, [[4.0, 0.72, 1.1], [5.0, 0.72, 1.1]], 0.17, pipe()); for (const x of [2.9, 4.45]) { box(p, 0.16, 0.54, 0.4, matte(0x8d877f), x, 0.27, 1.1, 0.02); box(p, 0.26, 0.05, 0.5, matte(0x77726a), x, 0.025, 1.1, 0.01); }
  const v = grp(p, 0.55, 0.62, 1.1); tube(p, [[0.0, 0.75, -0.6], [0.0, 0.7, 0.3], [0.1, 0.62, 1.1], [0.55, 0.62, 1.1], [1.75, 0.62, 1.1], [2.0, 0.55, 1.1], [2.05, 0.0, 1.1]], 0.14, pipe(), { n: 70 });
  ball(v, 0.45, 0, 0, 0.27, 0.25, 0.25, metal(0x7f8a91, { roughness: 0.35 })); for (const k of [-0.26, 0.26]) { const q = cyl(v, 0.22, 0.22, 0.08, pipe(), 0.45 + k, 0, 0, 32); q.rotation.z = H; }
  cyl(v, 0.07, 0.07, 0.24, metal(), 0.45, 0.32, 0, 16); const lv = grp(v, 0.45, 0.46, 0); lv.rotation.y = -0.72; box(lv, 0.92, 0.07, 0.11, paint(0xc8372e), 0.36, 0, 0, 0.03); box(lv, 0.36, 0.11, 0.15, matte(0x8f2a23), 0.68, 0, 0, 0.05); cyl(lv, 0.085, 0.085, 0.09, metal(), 0, 0, 0, 6);
  box(p, 0.16, 0.5, 0.36, matte(0x8d877f), 1.75, 0.25, 1.1, 0.02);
  const sg = grp(p, 3.9, 0, -0.5); sg.rotation.y = -0.18; for (const x of [-0.62, 0.62]) cyl(sg, 0.05, 0.05, 2.1, metal(), x, 1.05, 0, 16);
  box(sg, 1.6, 1.06, 0.09, paint(0x2f6b4a, { roughness: 0.14, clearcoat: 1 }), 0, 1.75, 0, 0.04); box(sg, 1.42, 0.88, 0.02, paint(0xf7f5ec, { roughness: 0.16, clearcoat: 1 }), 0, 1.75, 0.055, 0.02); box(sg, 1.2, 0.17, 0.014, paint(0xf0b62f), 0, 2.02, 0.07, 0.005); for (let i = 0; i < 3; i++) box(sg, 1.1 - 0.16 * i, 0.055, 0.012, matte(0x57636d), -0.08 * i, 1.77 - i * 0.17, 0.07, 0.003);
  person(p, -0.55, 1.95, { s: 0.92, turn: 2.72, shirt: 0x3f5a78, hat: 'helmet', hands: [[-0.2, 1.3, 0.5], [0.3, 1.38, 0.52]] });
  const cb = grp(p, -0.36, 1.24, 1.47); cb.rotation.set(-0.5, 2.72, 0); box(cb, 0.46, 0.58, 0.05, matte(0xb98553), 0, 0, 0, 0.02); box(cb, 0.38, 0.47, 0.012, matte(0xfbf9f2), 0, -0.02, 0.032, 0.003); box(cb, 0.18, 0.07, 0.04, metal(), 0, 0.28, 0.03, 0.01);
  const ws = grp(p, -4.55, 0, -1.2); cyl(ws, 0.05, 0.07, 3.7, metal(), 0, 1.85, 0, 16); torus(ws, 0.3, 0.025, metal(), 0.1, 3.6, 0).rotation.y = H;
  N(5, i => { const x = 0.1 + i * 0.3, r0 = 0.3 - i * 0.038, r1 = r0 - 0.038, c = cyl(ws, r1, r0, 0.3, matte(i % 2 ? 0xf6f4ee : 0xe8662e, { side: THREE.DoubleSide }), x + 0.15, 3.6 - 0.035 * i * i * 0.5, 0, 32); c.rotation.z = -H - 0.05 * i; });
  return { rust: [-2.3, 0.72, 1.28], crack: [-0.3 + 0.56, 1.75 - 0.7, -0.75 + 1.0], joint: [3.25, 0.95, 1.3], valve: [1.3, 1.1, 1.5], sign: [3.9, 1.8, -0.4], sock: [-3.8, 3.4, -1.2], tank: [-0.3, 2.75, -0.75] };
}

// ── 하천 옆 낮은 마을(막힌 빗물받이, 낮아진 둑)
function riverBits(p, x0, x1, z0, z1, y, n) { for (let i = 0; i < n; i++) { const x = mix(x0, x1, seed(i * 3 + 1)), z = mix(z0, z1, seed(i * 5 + 2)); quiet(box(p, 0.18 + 0.34 * seed(i), 0.004, 0.02, matte(0xe8f4f8, { transparent: true, opacity: 0.75 }), x, y, z, 0.001)); } }
export function drain(p, x, z, { w = 1.0, d = 0.7, y = 0 } = {}) {
  const g = grp(p, x, y, z); box(g, w, 0.03, d, matte(0x2c2f33), 0, 0.012, 0, 0.008);
  for (let i = 0; i <= 8; i++) box(g, 0.045, 0.05, d, metal(0x8a9299, { roughness: 0.5 }), -w / 2 + 0.02 + i * (w - 0.04) / 8, 0.035, 0, 0.01);
  for (const k of [-1, 1]) box(g, w + 0.1, 0.055, 0.07, metal(0x8a9299, { roughness: 0.5 }), 0, 0.036, k * d / 2, 0.012);
}
export function leaf(p, x, y, z, s, c, r = 0) {
  const sh = new THREE.Shape(); sh.moveTo(-1, 0); sh.quadraticCurveTo(-0.3, 0.62, 1, 0); sh.quadraticCurveTo(-0.3, -0.62, -1, 0);
  const g = grp(p, x, y, z); g.rotation.y = r; const m = mesh(g, new THREE.ShapeGeometry(sh, 12), matte(c, { side: THREE.DoubleSide }), 0, 0, 0); m.rotation.x = -H + 0.3 * (seed(x * 9 + z) - 0.5); m.scale.setScalar(s); line(g, [-s, 0.012, 0], [s * 0.8, 0.012, 0], matte(0x7a5a30), s * 0.04);
}
export function pet(p, x, y, z, s = 1, r = 0, cap = 0x2f6b4a) {
  const g = grp(p, x, y, z); g.rotation.set(0, r, H); g.scale.setScalar(s);
  const q = lathe(g, [[0, -0.34], [0.1, -0.34], [0.13, -0.3], [0.12, -0.16], [0.13, -0.02], [0.13, 0.14], [0.05, 0.26], [0.05, 0.32], [0, 0.32]], new THREE.MeshPhysicalMaterial({ color: 0xbfe2ee, transparent: true, opacity: 0.75, roughness: 0.1, clearcoat: 1 }), 0, 0, 0, 32);
  cyl(g, 0.062, 0.062, 0.07, paint(cap), 0, 0.35, 0, 20); cyl(g, 0.134, 0.134, 0.13, matte(0xf3f1e8), 0, -0.02, 0, 32); return q;
}
export function litter(p, x, z, y = 0) {
  for (let i = 0; i < 46; i++) leaf(p, x + (seed(i) - 0.5) * 1.15, y + 0.07 + 0.09 * seed(i + 4) * (1 - abs(seed(i) - 0.5)), z + (seed(i + 8) - 0.5) * 0.75, 0.09 + 0.07 * seed(i + 2), [0x8a6a2f, 0xb4862f, 0x6f7d35, 0x9c5a2a][i % 4], i * 1.9);
  pet(p, x - 0.22, y + 0.22, z + 0.08, 0.95, 0.5); pet(p, x + 0.3, y + 0.19, z - 0.14, 0.8, -0.8, 0xc8372e);
  const bag = ball(p, x + 0.12, y + 0.18, z + 0.18, 0.27, 0.13, 0.2, matte(0xe9ecef, { roughness: 0.35 })); bag.rotation.set(0.2, 0.8, 0.3); for (const k of [-1, 1]) tube(p, [[x + 0.3 + 0.04 * k, y + 0.24, z + 0.08], [x + 0.42 + 0.1 * k, y + 0.34, z + 0.05], [x + 0.36 + 0.03 * k, y + 0.26, z + 0.02]], 0.022, matte(0xe9ecef), { n: 20 });
}
export function floodVillage(p) {
  box(p, 3.0, 0.3, 5.2, matte(0x8a7a5a), -3.5, -1.15, 0, 0.03); box(p, 7.0, 0.9, 5.2, matte(0xa8784a), 1.5, -0.75, 0, 0.03); box(p, 7.0, 0.3, 5.2, matte(0xb7b39a, { roughness: 1 }), 1.5, -0.15, 0, 0.03);
  const rv = quiet(box(p, 2.75, 1.32, 5.16, water(0x6d8c84, 0.95), -3.375, -0.33, 0, 0.008)); rv.renderOrder = 2; riverBits(p, -4.6, -2.2, -2.4, 2.4, 0.335, 46);
  const dike = (z0, z1, h) => { const s = new THREE.Shape(); s.moveTo(-0.75, -0.5); s.lineTo(-0.24, h); s.lineTo(0.24, h); s.lineTo(0.75, 0); s.lineTo(0.75, -0.5); s.lineTo(-0.75, -0.5); mesh(p, new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }), matte(0x7f9a52, { roughness: 1 }), -1.65, 0, z0); box(p, 0.46, 0.04, z1 - z0, matte(0xcfc3a3), -1.65, h + 0.015, (z0 + z1) / 2, 0.006); grass(p, [-1.45, -0.98, z0 + 0.05, z1 - 0.05], { n: Math.round((z1 - z0) * 130), h: (x) => h - (x + 1.41) / 0.51 * h, size: 0.1 }); };
  box(p, 0.5, 1.6, 5.2, matte(0xa8784a), -5.0, -0.5, 0, 0.04); box(p, 0.52, 0.16, 5.2, matte(0x7f9a52, { roughness: 1 }), -5.0, 0.38, 0, 0.05); grass(p, [-5.22, -4.78, -2.55, 2.55], { n: 500, h: () => 0.46, size: 0.11 }); for (const z of [-1.9, -0.6, 1.4]) tree(p, -5.0, 0.45, z, 0.62);
  dike(-2.6, -0.45, 0.82); dike(1.05, 2.6, 0.82); dike(-0.45, 1.05, 0.42);
  for (let i = 0; i < 26; i++) pebble(p, -2.2 + 0.28 * seed(i), 0.02 + 0.3 * seed(i + 3), -2.5 + 5 * i / 26, 0.07 + 0.06 * seed(i + 1), 0x9d998f);
  box(p, 5.8, 0.03, 1.2, matte(0x767a80, { roughness: 0.95 }), 2.05, 0.012, 1.2, 0.006); for (let i = 0; i < 7; i++) box(p, 0.4, 0.006, 0.07, matte(0xf1e6b8), -0.4 + i * 0.85, 0.032, 1.05, 0.002);
  box(p, 5.8, 0.12, 0.18, matte(0xd8d4ca), 2.05, 0.06, 1.9, 0.02);
  drain(p, 1.0, 1.58, { y: 0.02 }); const lt = grp(p, 1.0, 0.02, 1.62); lt.scale.setScalar(1.35); litter(lt, 0, 0, 0); puddle(p, 1.85, 1.38, 0.8, 0.34, 0x8fb0b8, 0.038); puddle(p, 0.15, 1.45, 0.45, 0.22, 0x8fb0b8, 0.037);
  drain(p, 3.9, 1.58, { y: 0.02 });
  houseW(p, 0.15, -0.55, { turn: 0.28, s: 1.05 }); houseW(p, 2.2, -1.2, { roof: 0x4a6a8a, turn: 0.05 }); houseW(p, 3.95, -0.4, { roof: 0x2f6b4a, turn: -0.3 }); houseW(p, 1.45, 0.05, { roof: 0x7b3446, s: 0.72 });
  tree(p, 1.1, 0, -1.9, 1.25); tree(p, 3.3, 0, -2.0, 1.5, 1); tree(p, 4.6, 0, -1.6, 1.2); tree(p, -0.55, 0, -1.8, 1.0); tree(p, 4.65, 0, 0.3, 0.8);
  grass(p, [-0.8, 4.9, -2.55, 0.45], { n: 1300, size: 0.1, skip: (x, z) => (x > -0.6 && x < 4.8 && z > -1.0 && z < 0.2) });
  stormCloud(p, -1.6, 3.55, -1.6, 2.4); stormCloud(p, 2.3, 3.8, -1.8, 2.8); rain(p, -4.4, 4.6, 0.8, 3.3, -2.4, 2.4, 170, 0.32, 0.16);
  return { drain: [1.0, 0.3, 1.62], dike: [-1.65, 0.2, 0.35], river: [-3.2, 0.1, 0.9] };
}

// ── 화산과 화산재
export function volcanoAsh(p) {
  box(p, 11.6, 0.5, 5.4, matte(0x9a7048), 0.6, -0.27, 0, 0.04); box(p, 11.6, 0.08, 5.4, matte(0x8db45c, { roughness: 1 }), 0.6, -0.01, 0, 0.02);
  const vg = grp(p, -2.2, 0.02, -0.1); volcanoMod(vg);
  const ash = (x, y, z, r, c) => { const m = matte(c, { roughness: 1 }); return puffSolid(p, x, y, z, r, m); };
  const path = [[-2.2, 2.55, -0.1, 0.22], [-2.18, 2.95, -0.1, 0.34], [-2.05, 3.4, -0.1, 0.46], [-1.75, 3.82, -0.12, 0.58], [-1.25, 4.12, -0.1, 0.7], [-0.55, 4.28, -0.1, 0.78], [0.25, 4.34, -0.12, 0.82], [1.1, 4.3, -0.1, 0.86], [1.95, 4.24, -0.1, 0.84], [2.8, 4.16, -0.1, 0.76], [3.55, 4.06, -0.1, 0.62]];
  path.forEach(([x, y, z, r], i) => { ash(x, y, z, r, i < 3 ? 0x6e6763 : i < 6 ? 0x837d79 : 0x9c9793); for (let k = 0; k < 5; k++) { const a = seed(i * 9 + k) * 2 * PI, q = r * (0.75 + 0.4 * seed(i + k * 7)); ash(x + 0.45 * r * cos(a * 2), y + q * sin(a) * 0.82, z + q * cos(a) * 0.8, r * (0.34 + 0.3 * seed(k * 3 + i)), [0x87817d, 0x9e9995, 0xaca7a2, 0x7a7471][(i + k) % 4]); } ash(x + 0.16, y + r * 0.42, z + r * 0.45, r * 0.62, i < 4 ? 0x7c7571 : 0xaaa5a0); ash(x - 0.1, y - r * 0.3, z - r * 0.4, r * 0.7, 0x77716d); });
  for (let i = 0; i < 520; i++) { const t = seed(i * 3), x = -0.4 + 4.6 * t, y = 0.35 + (3.55 - 0.2) * seed(i * 5 + 1), z = -1.1 + 2.2 * seed(i * 7 + 2); quiet(ball(p, x + (4 - y) * 0.16, y, z, 0.014 + 0.016 * seed(i), 0.014 + 0.016 * seed(i), 0.014, matte(0x77716d))); }
  houseW(p, 3.4, 0.5, { s: 0.62, turn: -0.25 }); houseW(p, 4.45, -0.55, { s: 0.6, roof: 0x4a6a8a, turn: -0.4 }); houseW(p, 4.8, 0.9, { s: 0.55, roof: 0x2f6b4a });
  for (const [x, z, s, k] of [[1.6, 1.6, 0.8, 1], [2.3, -1.6, 0.9, 1], [5.6, -1.3, 0.8, 0], [-6.0, 0.2, 0.9, 1], [-5.3, 1.7, 0.7, 0], [2.6, 1.9, 0.7, 0], [5.7, 1.7, 0.7, 1], [1.2, -2.0, 0.7, 0]]) tree(p, x, 0, z, s, k);
  grass(p, [1.3, 6.2, -2.6, 2.6], { n: 1300, size: 0.1 });
  return { ash: [0.9, 4.45, 0.8], lava: [-1.7, 1.45, 1.1] };
}
function puffSolid(p, x, y, z, r, m) {
  const geo = new THREE.SphereGeometry(1, 72, 52), a = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.34 * abs(fbm(v.x * 2.6 + x * 3, v.y * 2.6 + v.z * 2.1 + y)) + 0.14 * fbm(v.z * 6 + x, v.x * 6 - v.y * 5); a.setXYZ(i, v.x * k, v.y * k, v.z * k); }
  geo.computeVertexNormals(); const o = quiet(mesh(p, geo, m, x, y, z)); o.scale.setScalar(r); return o;
}
function volcanoMod(g) {
  const R = 3.4, top = 2.6, vent = 0.42, A = 200, B = 90, pos = [], col = [], ix = [];
  const side = r => r < vent ? top - 0.4 * (1 - (r / vent) ** 3) : top * Math.pow(max(0, (R - r) / (R - vent)), 1.45);
  const yy = (r, a) => side(r) + (r < vent * 0.8 ? 0 : 0.2 * fbm(cos(a) * 3 + 5, sin(a) * 3 + r * 1.3) * ss(vent, vent + 0.6, r) * ss(R, R - 0.6, r) + 0.075 * sin(a * 19 + 3 * fbm(r, a)) * ss(vent, vent + 0.5, r) * ss(R, R - 1, r));
  for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const a = 2 * PI * i / A, r = R * j / B, y = yy(r, a), k = fbm(cos(a) * r * 2.2, sin(a) * r * 2.2); const c = new THREE.Color(0x6e625c).lerp(new THREE.Color(0x4b4442), cl(0.5 + k * 2.2)).lerp(new THREE.Color(0x86a65b), ss(R * 0.64, R * 0.95, r)); pos.push(r * cos(a), max(0, y), r * sin(a) * 0.76); col.push(c.r, c.g, c.b); if (i < A && j < B) { const o = j * (A + 1) + i; ix.push(o, o + 1, o + A + 1, o + 1, o + A + 2, o + A + 1); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(ix); geo.computeVertexNormals(); mesh(g, geo, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.92 }));
  const hot = new THREE.MeshStandardMaterial({ color: 0xf26a1b, emissive: 0xe2430c, emissiveIntensity: 0.75, roughness: 0.45 }), core = new THREE.MeshBasicMaterial({ color: 0xffc446, toneMapped: false });
  for (const [a, len, w] of [[1.75, 2.6, 0.085], [1.15, 1.9, 0.065], [2.5, 2.1, 0.06]]) { const q = N(30, i => { const t = i / 29, r = mix(vent * 0.55, len, t), an = a + 0.11 * sin(t * 9 + a), y = r < vent ? side(r) + 0.07 : yy(r, an) + 0.04; return [r * cos(an), y, r * sin(an) * 0.76]; }); tube(g, q, w, hot, { n: 100 }); tube(g, q.slice(0, 22).map(v => [v[0], v[1] + w * 0.55, v[2] + w * 0.4]), w * 0.4, core, { n: 80 }); ball(g, ...q[29], w * 1.7, w * 0.7, w * 1.5, hot); }
  const m = mesh(g, new THREE.CircleGeometry(vent * 0.86, 40), hot, 0, top - 0.16, 0); m.rotation.x = -H; m.scale.y = 0.76;
}

// ── 손 씻기와 기침 예절
export function washClose(p) {
  box(p, 4.4, 2.9, 0.14, matte(0xdfeae6), 0, 1.0, -1.35, 0.02); for (let i = -4; i <= 4; i++) box(p, 0.018, 2.9, 0.012, matte(0xf7fbfa), i * 0.5, 1.0, -1.275, 0.002); for (let j = 0; j < 6; j++) box(p, 4.4, 0.018, 0.012, matte(0xf7fbfa), 0, -0.3 + j * 0.5, -1.274, 0.002);
  box(p, 4.4, 0.3, 2.3, matte(0xc9c2b4, { roughness: 0.45 }), 0, -0.86, -0.2, 0.05);
  basin(p, 0, 0, 0.05, { w: 2.9, d: 2.0 });
  faucet(p, 0, -0.05, -0.95, { run: 0.62, to: 0.9 });
  hand(p, -0.62, 0.02, 0.4, { s: 0.72, rot: [-0.62, 0.35, -1.0], curl: 0.55, mirror: -1, sleeve: 0x2f6b4a });
  hand(p, 0.62, -0.08, 0.3, { s: 0.72, rot: [-0.9, -0.35, 1.02], curl: 0.35, sleeve: 0x2f6b4a });
  foam(p, 0.0, 0.36, 0.1, 0.07, 40, 0.45); foam(p, -0.3, 0.2, 0.55, 0.05, 10, 0.25); foam(p, 0.35, 0.12, 0.52, 0.045, 9, 0.25);
  for (let i = 0; i < 16; i++) drop(p, -0.55 + 1.1 * seed(i), 0.0 - 0.3 * seed(i + 3), 0.5 + 0.3 * seed(i + 6), 0.03 + 0.02 * seed(i + 1));
  soap(p, 1.75, -0.71, -0.45); soap(p, -1.75, -0.71, -0.35, { pump: false, c: 0xf2c56b });
  return { water: [0.02, 0.65, 0.0], foam: [0.1, 0.4, 0.5], soap: [1.75, 0.2, -0.45] };
}
export function washChild(p) {
  base(p, 4.4, 3.0, 0xdfe8e4); box(p, 3.0, 4.1, 0.16, matte(0xeef3f1), -0.1, 2.05, -1.25, 0.03);
  box(p, 1.9, 1.25, 0.06, matte(0x8a5a30), 0.45, 2.75, -1.14, 0.03); box(p, 1.72, 1.08, 0.02, paint(0xbfdbe8, { roughness: 0.04, metalness: 0.35 }), 0.45, 2.75, -1.1, 0.01); const sh = box(p, 0.16, 1.2, 0.004, matte(0xffffff, { transparent: true, opacity: 0.45 }), 0.0, 2.75, -1.086, 0.001); sh.rotation.z = -0.55;
  box(p, 2.4, 1.16, 1.0, matte(0xd9a766), 0.45, 0.58, -0.68, 0.04); for (const k of [-1, 1]) { box(p, 1.06, 0.92, 0.03, matte(0xc9975a), 0.45 + 0.57 * k, 0.55, -0.17, 0.02); ball(p, 0.45 + 0.12 * k, 0.6, -0.13, 0.04, 0.04, 0.04, metal()); }
  box(p, 2.55, 0.14, 1.14, matte(0xe8e4da, { roughness: 0.3 }), 0.45, 1.23, -0.66, 0.04);
  lathe(p, [[0, 0.0], [0.45, 0.02], [0.58, 0.14], [0.62, 0.27], [0.68, 0.28], [0.66, 0.2], [0.55, 0.04]], paint(0xf6f8f7, { side: THREE.DoubleSide, roughness: 0.15 }), 0.25, 1.3, -0.52);
  faucet(p, 0.25, 1.3, -1.02, { run: 0.55, to: 0.55 });
  person(p, -1.0, 0.25, { turn: 2.15, shirt: 0xb4512e, hairStyle: 'bob', head: [0, 2.14, 0.1], tilt: 0.15, hands: [[-0.14, 1.7, 0.82], [0.13, 1.72, 0.84]] });
  soap(p, 1.35, 1.3, -0.6); foam(p, 0.2, 1.72, -0.34, 0.065, 30, 0.25);
  return { hands: [0.15, 1.75, -0.3], soap: [1.35, 2.0, -0.6] };
}
export function sleeveClose(p) { base(p, 3.2, 2.2, 0xe9e0c8); cougher(p, -0.1, 0, { turn: 0.65, shirt: 0x2f6b4a, mode: 'sleeve' }); return { elbow: [0.45, 1.95, 0.5] }; }
export function sleeveOther(p) { base(p, 3.6, 2.2, 0xdde3df); cougher(p, 0.35, 0, { turn: -0.75, shirt: 0xd9a441, hairStyle: 'pony', mode: 'sleeve' }); return { elbow: [-0.3, 1.95, 0.5] }; }

// ── 고기 익혀 먹기, 컵 돌려 마시기, 예방 접종
export function cookMeat(p) {
  base(p, 4.6, 3.0, 0xe9e0c8);
  box(p, 2.5, 1.2, 1.4, paint(0xe9e4d8), 0.55, 0.6, -0.1, 0.07); box(p, 2.56, 0.08, 1.46, metal(0xb9c0c6), 0.55, 1.22, -0.1, 0.02); box(p, 1.5, 0.7, 0.03, paint(0x55606a), 0.55, 0.55, 0.61, 0.03); line(p, [0.0, 0.96, 0.66], [1.1, 0.96, 0.66], metal(), 0.03); for (let i = 0; i < 3; i++) { const k = cyl(p, 0.08, 0.08, 0.07, paint(0x2a2d33), -0.3 + i * 0.3, 1.09, 0.63, 24); k.rotation.x = H; }
  torus(p, 0.5, 0.045, matte(0x2a2d33), 0.55, 1.29, -0.1).rotation.x = H; N(14, i => { const a = i * 2 * PI / 14, f = quiet(mesh(p, new THREE.ConeGeometry(0.045, 0.13, 10), new THREE.MeshBasicMaterial({ color: 0x4a9bff, toneMapped: false }), 0.55 + 0.42 * cos(a), 1.33, -0.1 + 0.42 * sin(a))); });
  const pn = grp(p, 0.55, 1.4, -0.1); lathe(pn, [[0, 0], [0.66, 0], [0.76, 0.2], [0.8, 0.21], [0.72, 0.2], [0.63, 0.05], [0, 0.05]], metal(0x4a4f55, { roughness: 0.45, side: THREE.DoubleSide }), 0, 0, 0, 56); tube(pn, [[0.74, 0.17, 0.12], [1.1, 0.22, 0.34], [1.55, 0.26, 0.6]], 0.075, paint(0x2a2d33), { n: 30 });
  for (const [x, z, r] of [[-0.24, -0.12, 0.4], [0.22, 0.22, -0.3], [0.25, -0.26, 1.2]]) { const g = grp(pn, x, 0.06, z); g.rotation.y = r; const b = box(g, 0.46, 0.13, 0.3, matte(0x9a5530, { roughness: 0.55 }), 0, 0.065, 0, 0.065); for (let i = 0; i < 3; i++) { const l = box(g, 0.05, 0.012, 0.25, matte(0x4f2816), -0.12 + i * 0.12, 0.134, 0, 0.004); l.rotation.y = 0.35; } }
  for (let i = 0; i < 3; i++) for (let k = 0; k < 5; k++) quiet(cloudSoft(p, 0.35 + i * 0.28 + 0.07 * sin(k * 2 + i), 1.75 + k * 0.17, -0.1, 0.16 + k * 0.045, 0.3 - k * 0.045));
  person(p, -0.1, -1.18, { turn: 0.25, shirt: 0x7b3446, hat: 'toque', apron: 0x2f6b4a, head: [0, 2.2, 0.08], tilt: 0.14, hands: [[-0.45, 1.3, 0.55], [0.26, 1.78, 0.86]], elbows: [[-0.55, 1.45, 0.2], [0.55, 1.55, 0.38]] });
  line(p, [0.33, 1.82, -0.34], [0.58, 1.54, -0.1], metal(), 0.022); line(p, [0.38, 1.76, -0.36], [0.68, 1.53, -0.08], metal(), 0.022);
  plate(p, 1.5, 1.26, 0.3, 0.3);
  return { meat: [0.55, 1.65, 0.1] };
}
const cloudSoft = (p, x, y, z, s, o) => cloud(p, x, y, z, s, o, 0xaebfc9);
export function shareCup(p) {
  base(p, 6.2, 3.2, 0xdde3df); table(p, 0, 0.15, 3.4, 1.5, 1.15);
  person(p, -1.9, 0.15, { turn: H, shirt: 0x2f6b4a, hands: [[-0.14, 1.55, 0.8], [0.45, 1.0, 0.1]] });
  person(p, 0.05, -1.0, { turn: 0, shirt: 0xd9a441, hairStyle: 'pony', head: [0, 2.2, 0.0], tilt: -0.22, hands: [[-0.08, 1.9, 0.62], [0.45, 1.2, 0.4]], elbows: [[-0.5, 1.5, 0.45], [0.55, 1.35, 0.15]] });
  person(p, 1.9, 0.15, { turn: -H, shirt: 0xb4512e, hairStyle: 'bob', hands: [[-0.45, 1.0, 0.1], [0.1, 1.55, 0.8]] });
  cup(p, -0.03, 1.66, -0.3, { r: 0.17, h: 0.4, c: 0xc8372e }); torus(p, 0.1, 0.03, paint(0xc8372e), -0.22, 1.86, -0.3);

  plate(p, 0.0, 1.16, 0.35, 0.42); for (let i = 0; i < 3; i++) ball(p, -0.16 + i * 0.16, 1.27, 0.35, 0.09, 0.07, 0.09, matte(0xd9a15a));
  return { cup: [-0.03, 2.0, -0.25] };
}
export function vaccine(p) {
  base(p, 5.0, 3.0, 0xdde8e4); box(p, 4.6, 3.6, 0.14, matte(0xeef2ee), 0, 1.8, -1.35, 0.02);
  box(p, 1.0, 1.25, 0.04, matte(0xf8f6ee), 1.45, 2.55, -1.26, 0.02); box(p, 0.16, 0.56, 0.02, matte(0x2f8a5b), 1.45, 2.75, -1.22, 0.006); box(p, 0.56, 0.16, 0.02, matte(0x2f8a5b), 1.45, 2.75, -1.215, 0.006); for (let i = 0; i < 3; i++) box(p, 0.7, 0.05, 0.015, matte(0x8a949c), 1.45, 2.3 - i * 0.12, -1.23, 0.003);
  const st = (x, z, h) => { const g = grp(p, x, 0, z); cyl(g, 0.34, 0.34, 0.13, paint(0x3f5a78), 0, h, 0, 40); cyl(g, 0.055, 0.055, h - 0.1, metal(), 0, (h - 0.1) / 2 + 0.03, 0, 20); cyl(g, 0.3, 0.34, 0.07, paint(0x33383d), 0, 0.04, 0, 40); };
  st(-0.75, 0.15, 0.62); st(0.8, 0.0, 0.62);
  person(p, -0.75, 0.15, { turn: 0.55, shirt: 0xd9a441, hip: [0, 0.86, 0], chest: [0, 1.52, 0], head: [0, 2.1, 0.03], knees: [[-0.17, 0.82, 0.62], [0.17, 0.82, 0.62]], feet: [[-0.18, 0.1, 0.62], [0.18, 0.1, 0.62]], hands: [[-0.25, 1.0, 0.45], [0.42, 0.98, 0.2]] });
  person(p, 0.8, 0.0, { turn: -0.85, shirt: 0xf4f4ef, hairStyle: 'bun', mask: true, hip: [0, 0.86, 0], chest: [0, 1.52, 0], head: [0, 2.12, 0.08], knees: [[-0.17, 0.82, 0.6], [0.17, 0.82, 0.6]], feet: [[-0.18, 0.1, 0.6], [0.18, 0.1, 0.6]], hands: [[-0.55, 1.5, 0.64], [-0.1, 1.42, 0.82]], elbows: [[-0.62, 1.25, 0.3], [0.3, 1.2, 0.45]] });
  const sy = grp(p, 0.0, 1.6, 0.42); sy.rotation.z = H - 0.12; const gl = lathe(sy, [[0, -0.19], [0.055, -0.19], [0.055, 0.17], [0, 0.17]], glass(0xcfe8f2, 0.5), 0, 0, 0, 24); gl.renderOrder = 4; quiet(cyl(sy, 0.04, 0.04, 0.2, water(0x9fd4ec, 0.85), 0, -0.04, 0, 20)); line(sy, [0, 0.17, 0], [0, 0.34, 0], metal(0xd5dbe0), 0.008); line(sy, [0, -0.19, 0], [0, -0.33, 0], paint(0xf4f4ef), 0.022); cyl(sy, 0.07, 0.07, 0.03, paint(0xf4f4ef), 0, -0.34, 0, 20); for (let i = 0; i < 3; i++) torus(sy, 0.057, 0.006, matte(0x2a3646), 0, -0.1 + i * 0.09, 0).rotation.x = H;
  table(p, 1.95, -0.75, 0.9, 0.7, 1.0); cyl(p, 0.09, 0.09, 0.22, glass(0xcfe8f2, 0.55), 1.8, 1.11, -0.7, 20); cyl(p, 0.095, 0.095, 0.06, paint(0x2f8a5b), 1.8, 1.25, -0.7, 20); box(p, 0.34, 0.16, 0.26, matte(0xf8f6ee), 2.14, 1.08, -0.72, 0.03);
  return { arm: [-0.3, 1.6, 0.4] };
}

// ── 건물 골조 모형과 흔들림판
function shaker(p) {
  box(p, 5.2, 0.24, 2.9, matte(0x8a949c), 0, 0.12, 0, 0.05); for (const z of [-0.85, 0.85]) { const r = cyl(p, 0.07, 0.07, 4.7, metal(0xd5dbe0), 0, 0.3, z, 24); r.rotation.z = H; for (const x of [-2.4, 2.4]) box(p, 0.22, 0.24, 0.34, paint(0x3a4046), x, 0.32, z, 0.04); }
  for (const x of [-1.25, 1.25]) for (const z of [-0.85, 0.85]) box(p, 0.55, 0.2, 0.36, paint(0x3f5a78), x, 0.39, z, 0.05);
  box(p, 3.9, 0.2, 2.4, matte(0xd9a766), 0, 0.59, 0, 0.03); for (const x of [-1.75, 1.75]) for (const z of [-1.0, 1.0]) cyl(p, 0.055, 0.055, 0.04, metal(), x, 0.7, z, 16);
  const m = cyl(p, 0.34, 0.34, 0.7, paint(0x2f6b4a), 3.15, 0.42, 0, 40); m.rotation.z = H; box(p, 0.9, 0.18, 0.8, paint(0x33383d), 3.15, 0.09, 0, 0.04); line(p, [2.05, 0.55, 0], [2.85, 0.42, 0], metal(), 0.06); cyl(p, 0.2, 0.2, 0.1, metal(), 2.82, 0.42, 0, 32).rotation.z = H; tube(p, [[3.5, 0.42, 0], [3.95, 0.2, 0.2], [4.0, 0.05, 0.9], [3.6, 0.04, 1.5]], 0.035, matte(0x2a2d33));
  return 0.69;
}
function frame(p, y0, { brace = false, w = 2.3, d = 1.3, h = 1.2, n = 3, col = 0xd9a766, plate = 0xf1ede2, braceC = 0xd23b2f } = {}) {
  box(p, w + 0.34, 0.14, d + 0.34, matte(0xb98553), 0, y0 + 0.07, 0, 0.025); const b = y0 + 0.14;
  for (let k = 0; k < n; k++) {
    const y = b + k * (h + 0.14);
    for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) { box(p, 0.11, h, 0.11, matte(col), x, y + h / 2, z, 0.015); for (const yy of [y + 0.05, y + h - 0.05]) box(p, 0.19, 0.09, 0.19, metal(0xaab2b8, { roughness: 0.45 }), x, yy, z, 0.02); }
    box(p, w + 0.3, 0.14, d + 0.3, matte(plate), 0, y + h + 0.07, 0, 0.025); for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) ball(p, x, y + h + 0.15, z, 0.045, 0.03, 0.045, metal(0x7d868e));
    if (brace) { const m = paint(braceC); for (const z of [-d / 2 - 0.01, d / 2 + 0.01]) { line(p, [-w / 2 + 0.06, y + 0.07, z], [w / 2 - 0.06, y + h - 0.07, z], m, 0.04); line(p, [-w / 2 + 0.06, y + h - 0.07, z + 0.035], [w / 2 - 0.06, y + 0.07, z + 0.035], m, 0.04); ball(p, 0, y + h / 2, z + 0.04, 0.065, 0.065, 0.045, metal()); } for (const x of [-w / 2, w / 2]) { line(p, [x, y + 0.07, -d / 2], [x, y + h - 0.07, d / 2], m, 0.04); line(p, [x, y + h - 0.07, -d / 2], [x, y + 0.07, d / 2], m, 0.04); } }
  }
  return b + n * (h + 0.14);
}
export function frameBrace(p) { const y = shaker(p), top = frame(p, y, { brace: true }); return { brace: [0.55, y + 2.1, 0.72], top: [0, top, 0], table: [-1.6, 0.6, 1.2] }; }
export function frameIso(p) {
  const y = shaker(p); box(p, 2.8, 0.1, 1.8, matte(0x8d969d), 0, y + 0.05, 0, 0.02);
  for (const x of [-1.0, 1.0]) for (const z of [-0.55, 0.55]) { for (let i = 0; i < 7; i++) cyl(p, i % 2 ? 0.25 : 0.27, i % 2 ? 0.25 : 0.27, 0.055, i % 2 ? metal(0xc9d0d6, { roughness: 0.35 }) : matte(0x26282b, { roughness: 0.6 }), x, y + 0.13 + i * 0.055, z, 40); cyl(p, 0.31, 0.31, 0.05, metal(0x8d969d), x, y + 0.11, z, 40); cyl(p, 0.31, 0.31, 0.05, metal(0x8d969d), x, y + 0.52, z, 40); }
  const top = frame(p, y + 0.54); return { base: [1.0, y + 0.32, 0.85], top: [0, top, 0], table: [-1.6, 0.6, 1.2] };
}
// 실제 건물 골조(보강 앞뒤)
function steel(p, braced) {
  base(p, 6.4, 3.8, 0xcfcabd, { side: 0x8d877f });
  const con = matte(0xc4c0b6, { roughness: 0.9 }), W = 4.2, D = 2.2, h = 1.25, red = paint(0xc8502e, { roughness: 0.4 });
  for (const x of [-W / 2, 0, W / 2]) for (const z of [-D / 2, D / 2]) box(p, 0.5, 0.18, 0.5, matte(0x8d877f), x, 0.09, z, 0.03);
  for (let k = 0; k < 4; k++) {
    const y = 0.18 + k * (h + 0.17);
    for (const x of [-W / 2, 0, W / 2]) for (const z of [-D / 2, D / 2]) box(p, 0.19, h, 0.19, con, x, y + h / 2, z, 0.012);
    box(p, W + 0.34, 0.17, D + 0.34, con, 0, y + h + 0.085, 0, 0.015); for (const z of [-D / 2 - 0.175, D / 2 + 0.175]) box(p, W + 0.36, 0.045, 0.02, matte(0xa9a49a), 0, y + h + 0.05, z, 0.004);
    if (braced) for (const [a, b] of [[-W / 2, 0], [0, W / 2]]) { const z = D / 2 + 0.02, dir = (k + (a < 0 ? 0 : 1)) % 2; const p0 = [a + 0.11, dir ? y + 0.06 : y + h - 0.06, z], p1 = [b - 0.11, dir ? y + h - 0.06 : y + 0.06, z]; line(p, p0, p1, red, 0.075); for (const q of [p0, p1]) { box(p, 0.24, 0.24, 0.05, metal(0x8d969d), q[0], q[1], z + 0.03, 0.015); for (const [u, v] of [[-0.06, -0.06], [0.06, 0.06], [-0.06, 0.06], [0.06, -0.06]]) ball(p, q[0] + u, q[1] + v, z + 0.065, 0.022, 0.022, 0.014, metal(0x50585e)); } }
    if (braced) for (const x of [-W / 2 - 0.02, W / 2 + 0.02]) line(p, [x, y + 0.06, -D / 2 + 0.1], [x, y + h - 0.06, D / 2 - 0.1], red, 0.07);
  }
  for (const x of [-W / 2, 0, W / 2]) for (const z of [-D / 2, D / 2]) for (const [u, v] of [[-0.05, 0], [0.05, 0.03]]) line(p, [x + u, 5.85, z + v], [x + u, 6.12, z + v], matte(0x7a5a4a), 0.016);
  return { frame: [W / 2, 2.0, D / 2], brace: [-1.0, 0.9, D / 2 + 0.1] };
}
export const steelPlain = p => steel(p, false), steelBraced = p => steel(p, true);

// ── 차 속(옆면을 연 그림). 앞이 +x
function wheelR(p, x, y, z, r = 0.56) { const g = grp(p, x, y, z); const t = torus(g, r - 0.14, 0.15, matte(0x2e3033), 0, 0, 0); const c = cyl(g, r - 0.24, r - 0.24, 0.2, metal(0xc9d0d6, { roughness: 0.3 }), 0, 0, 0, 40); c.rotation.x = H; const h = cyl(g, 0.09, 0.09, 0.26, metal(0x8d969d), 0, 0, 0, 20); h.rotation.x = H; for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; const q = box(g, 0.07, r - 0.3, 0.03, matte(0x555c62), 0.14 * sin(a), 0.14 * cos(a), 0.11, 0.015); q.rotation.z = -a; } return g; }
function cabin(p) {
  const body = paint(0x2f7aa8, { roughness: 0.25 }), trim = matte(0x4a5058), inner = matte(0xc9c4b8);
  const prism = (pts, d, m, z) => extr(p, pts, d, m, 0, 0, z, 0.035);
  const shell = [[-2.75, 0.5], [-2.8, 1.25], [-2.5, 1.55], [-2.15, 1.6], [-1.55, 2.95], [-1.1, 3.14], [0.45, 3.16], [0.85, 3.02], [1.95, 1.9], [2.95, 1.62], [3.2, 1.35], [3.2, 0.62], [2.95, 0.48]];
  const hole = [[-1.98, 1.66], [-1.46, 2.8], [-1.05, 2.96], [0.42, 2.98], [0.73, 2.86], [1.7, 1.86], [1.7, 1.66]];
  const s = new THREE.Shape(shell.map(q => new THREE.Vector2(...q))); s.holes.push(new THREE.Path(hole.map(q => new THREE.Vector2(...q))));
  const far = mesh(p, new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }), body, 0, 0, -0.98);
  const g2 = quiet(mesh(p, new THREE.ShapeGeometry(new THREE.Shape(hole.map(q => new THREE.Vector2(...q)))), glass(0xbfe0ee, 0.28), 0, 0, -0.9)); g2.renderOrder = 1;
  prism([[-2.0, 0.62], [-2.0, 1.56], [1.75, 1.56], [2.05, 1.2], [2.05, 0.62]], 0.04, inner, -0.82);
  box(p, 4.2, 0.16, 1.9, trim, 0.05, 0.55, 0, 0.03);
  prism([[2.0, 0.62], [2.0, 1.72], [2.95, 1.56], [3.14, 1.34], [3.14, 0.66]], 1.7, body, -0.05);
  prism([[-2.75, 0.55], [-2.76, 1.24], [-2.5, 1.5], [-2.0, 1.54], [-2.0, 0.55]], 1.7, body, -0.05);
  tube(p, [[-2.12, 1.55, 0.92], [-1.54, 2.92, 0.92], [-1.1, 3.12, 0.92], [0.45, 3.14, 0.92], [0.84, 3.0, 0.92], [1.96, 1.88, 0.92]], 0.075, body, { curve: 'catmullrom', n: 90 });
  box(p, 1.56, 0.06, 1.9, body, -0.33, 3.14, -0.02, 0.03);
  const ws = quiet(box(p, 0.035, 1.55, 1.74, glass(0xbfe0ee, 0.3), 1.39, 2.46, -0.03, 0.01)); ws.rotation.z = 0.785; ws.renderOrder = 3;
  for (const x of [-1.95, 2.35]) { const arc = torus(p, 0.66, 0.07, trim, x, 0.58, 0.9); arc.geometry.dispose(); arc.geometry = new THREE.TorusGeometry(0.66, 0.07, 14, 50, PI); wheelR(p, x, 0.56, 0.92); wheelR(p, x, 0.56, -0.92); }
  box(p, 2.5, 0.14, 0.12, trim, 0.2, 0.52, 0.93, 0.04);
  ball(p, 3.2, 1.2, 0.55, 0.07, 0.13, 0.2, paint(0xfff1b8)); ball(p, -2.82, 1.2, 0.55, 0.06, 0.13, 0.18, paint(0xc8372e));
  prism([[1.28, 1.02], [1.22, 1.6], [1.4, 1.82], [2.0, 1.84], [2.0, 1.02]], 1.66, matte(0x3a4046), -0.04);
  box(p, 0.3, 0.12, 0.62, matte(0x22262a), 1.3, 1.8, -0.06, 0.05);
}
function seat(p, x) {
  const m = matte(0x6b7480, { roughness: 0.9 }), m2 = matte(0x59616c, { roughness: 0.9 });
  box(p, 1.0, 0.26, 0.92, m, x + 0.1, 0.98, -0.08, 0.12); box(p, 0.86, 0.3, 0.8, matte(0x3a4046), x + 0.05, 0.74, -0.08, 0.04);
  const bk = grp(p, x - 0.44, 1.02, -0.08); bk.rotation.z = 0.14; box(bk, 0.28, 1.46, 0.92, m, -0.04, 0.72, 0, 0.13); box(bk, 0.1, 1.2, 0.56, m2, 0.11, 0.7, 0, 0.05);
  for (const z of [-0.14, 0.14]) line(bk, [-0.05, 1.4, z], [-0.05, 1.66, z], metal(), 0.03); box(bk, 0.28, 0.42, 0.52, m, -0.04, 1.8, 0, 0.13);
}
function steering(p, x, y) { const g = grp(p, x, y, -0.08); g.rotation.z = -0.42; const r = torus(g, 0.4, 0.055, matte(0x26282b, { roughness: 0.5 }), 0, 0, 0); r.rotation.y = H; for (const a of [PI, 1.0, -1.0]) line(g, [0, 0, 0], [0, 0.4 * cos(a), 0.4 * sin(a)], matte(0x33383d), 0.04); ball(g, 0.02, 0, 0, 0.09, 0.15, 0.17, matte(0x33383d)); line(g, [0.04, 0, 0], [0.55, -0.02, 0], matte(0x3a4046), 0.07); return g; }
const strap = (p, pts, w = 0.075) => { const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'centripetal'), n = 60, pos = [], ix = []; for (let i = 0; i <= n; i++) { const q = c.getPoint(i / n), t = c.getTangent(i / n), side = new THREE.Vector3(0, 0, 1).cross(t).normalize(); if (side.lengthSq() < 0.1) side.set(1, 0, 0); pos.push(q.x + side.x * w, q.y + side.y * w, q.z + side.z * w, q.x - side.x * w, q.y - side.y * w, q.z - side.z * w); if (i < n) { const o = i * 2; ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(ix); geo.computeVertexNormals(); return mesh(p, geo, matte(0x23262b, { side: THREE.DoubleSide, roughness: 0.6 })); };
export function carInside(p, { belt = true, airbag = false } = {}) {
  box(p, 7.6, 0.14, 3.2, matte(0x8a8d91, { roughness: 1 }), 0.2, -0.08, 0, 0.03); for (let i = 0; i < 6; i++) box(p, 0.7, 0.012, 0.08, matte(0xf1ede0), -3.0 + i * 1.3, -0.005, 1.35, 0.002);
  cabin(p); seat(p, -0.5);
  const g = grp(p, 0, 0, -0.08), lean = !belt;
  const hip = [-0.42, 1.34, 0], chest = lean ? [0.14, 1.8, 0] : airbag ? [-0.42, 2.0, 0] : [-0.5, 2.02, 0], head = lean ? [0.66, 2.16, 0] : airbag ? [-0.22, 2.52, 0] : [-0.46, 2.6, 0];
  const L = q => { const dx = q[0] - hip[0]; return [-q[2], q[1], dx]; };
  const hands = lean ? [[0.98, 1.82, 0.36], [0.98, 1.82, -0.3]] : airbag ? [[0.26, 1.9, 0.42], [0.26, 1.9, -0.36]] : [[0.56, 1.88, 0.3], [0.56, 1.88, -0.3]];
  const per = person(g, hip[0], 0, { turn: H, shirt: 0xd9a441, hip: L(hip), chest: L(chest), head: L(head), tilt: lean ? 0.3 : 0.05, hands: [L(hands[0]), L(hands[1])], knees: [L([0.42, 1.34, 0.2]), L([0.42, 1.34, -0.2])], feet: [L([0.9, 0.72, 0.2]), L([0.9, 0.72, -0.2])] });
  steering(p, 0.92, 1.86);
  if (belt) {
    const c = chest; strap(p, [[-0.86, 2.62, 0.55], [c[0] - 0.12, c[1] + 0.26, 0.3], [c[0] + 0.26, c[1] + 0.02, 0.16], [c[0] + 0.3, c[1] - 0.3, -0.02], [hip[0] + 0.18, hip[1] + 0.12, -0.34], [hip[0] - 0.1, hip[1] - 0.05, -0.52]]);
    strap(p, [[hip[0] - 0.2, 1.1, 0.46], [hip[0] + 0.14, 1.4, 0.36], [hip[0] + 0.3, 1.54, 0.04], [hip[0] + 0.2, 1.46, -0.3], [hip[0] - 0.1, 1.2, -0.5]]);
    box(p, 0.1, 0.16, 0.09, metal(), -0.86, 2.62, 0.55, 0.02); box(p, 0.13, 0.17, 0.09, paint(0xc8372e), hip[0] - 0.02, 1.32, -0.55, 0.03); box(p, 0.16, 0.1, 0.06, metal(), hip[0] + 0.1, 1.4, -0.46, 0.02);
    line(p, [-0.95, 2.66, -0.9], [-0.86, 2.62, 0.55], metal(0x50585e), 0.03);
  }
  if (airbag) {
    const geo = new THREE.SphereGeometry(1, 90, 70), a = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const th = Math.atan2(v.y, v.z), k = 1 + 0.05 * sin(th * 11) * (1 - abs(v.x)) + 0.05 * fbm(v.x * 3, v.y * 3 + v.z * 2); a.setXYZ(i, v.x * 0.45 * k, v.y * 0.62 * k, v.z * 0.64 * k); } geo.computeVertexNormals();
    const bag = mesh(p, geo, matte(0xf7f6f1, { roughness: 0.55 }), 0.48, 2.22, -0.08); bag.rotation.z = -0.22;
    const seam = torus(p, 0.62, 0.012, matte(0xc9c7c0), 0.48, 2.22, -0.08); seam.rotation.set(0, H, 0); seam.rotation.z = 0; seam.scale.set(1.03, 1.0, 1);
    tube(p, [[0.92, 1.9, -0.08], [0.72, 2.04, -0.08]], 0.19, matte(0xeceae3), { n: 20 });
  }
  return { belt: [chest[0] + 0.3, chest[1] - 0.15, 0.2], airbag: [0.55, 2.5, 0.55], head: [head[0], head[1] + 0.4, 0] };
}

// ── 뛰어내려 멈추기(맨바닥 / 매트)
export function landing(p, mat) {
  base(p, 6.0, 3.0, 0xc9a56f, { side: 0x8a5a35 });
  for (let i = -5; i <= 5; i++) box(p, 0.014, 0.006, 3.0, matte(0x8f6c43), i * 0.54, 0.003, 0, 0.001);
  const lift = mat ? 0.44 : 0; if (mat) box(p, 1.62, 0.44, 1.42, matte(0xa8723f), -1.9, 0.22, 0, 0.04);
  for (let k = 0; k < 2; k++) { const y = lift + k * 0.62; box(p, 1.5 - k * 0.14, 0.5, 1.3 - k * 0.1, matte(k ? 0xd9a766 : 0xc9975a), -1.9, y + 0.25, 0, 0.05); box(p, 0.55, 0.11, 0.02, matte(0x6b4526), -1.9, y + 0.27, 0.66 - k * 0.05, 0.02); }
  box(p, 1.34, 0.2, 1.18, matte(0x2f6b4a, { roughness: 0.7 }), -1.9, 1.22 + lift, 0, 0.09);
  let y = 0;
  if (mat) {
    const geo = new THREE.BoxGeometry(2.7, 0.7, 2.2, 90, 14, 70), a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) { const x = a.getX(i), yy = a.getY(i), z = a.getZ(i), t = ss(-0.1, 0.35, yy); let dip = 0; for (const fx of [-0.02, 0.0]) dip = max(dip, 0.26 * Math.exp(-((x - fx) ** 2 / 0.16 + (abs(z) - 0.22) ** 2 / 0.11))); const ex = cl((abs(x) - 1.18) / 0.17), ez = cl((abs(z) - 0.93) / 0.17); a.setXYZ(i, x * (1 - 0.02 * ss(0.2, 0.35, abs(yy))), yy - dip * t - (yy > 0 ? 0.08 * (ex * ex + ez * ez) : 0), z); }
    geo.computeVertexNormals(); mesh(p, geo, matte(0x3a6fb0, { roughness: 0.75 }), 0.7, 0.35, 0);
    for (const z of [-1.1, 1.1]) tube(p, [[-0.62, 0.62, z * 0.96], [0.7, 0.66, z], [2.02, 0.62, z * 0.96]], 0.022, matte(0x24497a)); box(p, 0.5, 0.13, 0.03, matte(0x24497a), 0.7, 0.3, 1.11, 0.02);
    y = 0.44;
  }
  const g = grp(p, 0.7, y, 0);
  person(g, 0, 0, { turn: H - 0.35, shirt: 0xb4512e, hip: [0, 0.74, -0.26], chest: [0, 1.34, 0.04], head: [0, 1.9, 0.2], tilt: 0.1, hands: [[-0.42, 1.3, 0.86], [0.42, 1.3, 0.86]], knees: [[-0.22, 0.58, 0.34], [0.22, 0.58, 0.34]], feet: [[-0.22, 0.09, -0.02], [0.22, 0.09, -0.02]] });
  return { feet: [0.7, y + 0.1, 0.4], floor: [1.9, mat ? 0.6 : 0.02, 0.9], step: [-1.9, 1.35 + lift, 0.6] };
}

// ── 방 안 물건
export function bookshelf(p, x, z, { h = 3.6, w = 1.5, fixed = false } = {}) {
  const g = grp(p, x, 0, z), m = matte(0xb97f45), inner = matte(0x9a6233);
  for (const k of [-1, 1]) box(g, 0.09, h, 0.62, m, k * w / 2, h / 2, 0, 0.015); box(g, w, h, 0.05, inner, 0, h / 2, -0.29, 0.006);
  const rows = 4; for (let r = 0; r <= rows; r++) box(g, w, 0.08, 0.62, m, 0, 0.06 + r * (h - 0.1) / rows, 0, 0.012);
  const cols = [0x2f6b4a, 0xb4512e, 0xd9a441, 0x3f5a78, 0x7b3446, 0xe9e4d8, 0x2f8a8a];
  for (let r = 0; r < rows; r++) { let xx = -w / 2 + 0.1, i = 0; const y = 0.1 + r * (h - 0.1) / rows; while (xx < w / 2 - 0.22) { const bw = 0.08 + 0.09 * seed(r * 31 + i + x), bh = (h / rows - 0.2) * (0.68 + 0.3 * seed(r * 7 + i * 3)), c = cols[Math.floor(seed(r * 13 + i * 5 + z) * cols.length)]; const b = box(g, bw, bh, 0.44, matte(c), xx + bw / 2, y + bh / 2, 0.03, 0.012); for (const yy of [0.34, -0.3]) box(g, bw + 0.004, 0.025, 0.004, matte(0xf3e6c0), xx + bw / 2, y + bh / 2 + yy * bh, 0.253, 0.001); xx += bw + 0.012; i++; if (i > 5 && seed(r + i + z) > 0.72) xx += 0.16; } }
  if (fixed) for (const k of [-0.55, 0.55]) { box(g, 0.16, 0.34, 0.05, metal(0x8d969d), k, h + 0.14, -0.3, 0.01); box(g, 0.16, 0.05, 0.3, metal(0x8d969d), k, h + 0.02, -0.16, 0.01); ball(g, k, h + 0.22, -0.27, 0.045, 0.045, 0.03, metal(0x50585e)); }
  return g;
}
export function cabinet(p, x, z) {
  const g = grp(p, x, 0, z), m = matte(0x8a5a30), w = 1.6, h = 2.7;
  for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(g, 0.11, h, 0.11, m, a * w / 2, h / 2, c * 0.3, 0.02); box(g, w + 0.16, 0.14, 0.76, m, 0, h + 0.05, 0, 0.03); box(g, w + 0.1, 0.62, 0.68, m, 0, 0.36, 0, 0.03); box(g, w - 0.14, h - 0.7, 0.04, matte(0xd8c6a4), 0, 1.67, -0.3, 0.006);
  for (const k of [-1, 1]) { box(g, 0.66, 0.4, 0.02, matte(0xa8723f), k * 0.38, 0.36, 0.35, 0.015); ball(g, k * 0.12, 0.38, 0.38, 0.035, 0.035, 0.035, metal(0xd7b36a)); }
  for (const y of [1.35, 2.0]) box(g, w - 0.1, 0.035, 0.56, glass(0xbfe4f2, 0.5), 0, y, 0, 0.006);
  for (const [a, y] of [[-0.45, 0.69], [0.0, 0.69], [0.45, 0.69], [-0.3, 1.37], [0.35, 1.37], [-0.42, 2.02], [0.1, 2.02], [0.5, 2.02]]) { if (y < 1) lathe(g, [[0, 0], [0.13, 0], [0.19, 0.16], [0.17, 0.34], [0.08, 0.44], [0.11, 0.54], [0, 0.54]], paint([0x3f7aa8, 0xd9a441, 0x2f6b4a][Math.floor(seed(a * 9) * 3)], { roughness: 0.15 }), a, y, 0, 32); else cup(g, a, y, 0, { r: 0.14, h: 0.36 }); }
  const gl = quiet(box(g, w - 0.11, h - 0.78, 0.02, glass(0xcfe8f2, 0.2), 0, 1.67, 0.32, 0.003)); gl.renderOrder = 6; line(g, [0, 0.7, 0.34], [0, h - 0.02, 0.34], m, 0.03); for (const k of [-1, 1]) line(g, [k * 0.09, 1.5, 0.36], [k * 0.09, 1.8, 0.36], metal(0xd7b36a), 0.022);
  const sh = quiet(box(g, 0.1, 1.5, 0.004, matte(0xffffff, { transparent: true, opacity: 0.5 }), -0.45, 1.75, 0.335, 0.001)); sh.rotation.z = -0.5; return g;
}
export function lift(p, x, z) {
  const g = grp(p, x, 0, z); box(g, 2.0, 3.55, 0.12, metal(0x9aa2a9, { roughness: 0.45 }), 0, 1.775, 0, 0.03);
  for (const k of [-1, 1]) box(g, 0.75, 3.1, 0.05, metal(0xd3d8dc, { roughness: 0.3, metalness: 0.7 }), k * 0.385, 1.57, 0.08, 0.008); box(g, 0.022, 3.1, 0.012, matte(0x4b545b), 0, 1.57, 0.11, 0.002);
  box(g, 0.8, 0.24, 0.05, matte(0x262b30), 0, 3.33, 0.08, 0.02); for (const [a, r] of [[-0.14, 0], [0.14, PI]]) { const t = mesh(g, new THREE.ConeGeometry(0.07, 0.11, 3), new THREE.MeshBasicMaterial({ color: 0xf6b53c, toneMapped: false }), a, 3.33, 0.12); t.rotation.z = r; }
  box(g, 0.24, 0.55, 0.05, metal(0x8d969d), 1.2, 1.55, 0.05, 0.02); for (const y of [1.66, 1.45]) { const b = cyl(g, 0.065, 0.065, 0.03, metal(0xeef1f3), 1.2, y, 0.09, 24); b.rotation.x = H; }
  box(g, 1.9, 0.03, 0.3, metal(0x8d969d), 0, 0.015, 0.15, 0.006); return g;
}
export function windowWall(p, x, y, z, w = 2.0, h = 1.9) {
  const g = grp(p, x, y, z), f = matte(0xf6f4ee);
  const sky = box(g, w - 0.1, h - 0.1, 0.02, matte(0xbfe0f2, { emissive: 0x6a8ea6, emissiveIntensity: 0.25 }), 0, 0, -0.02, 0.003);
  for (const k of [-1, 0, 1]) box(g, 0.09, h, 0.12, f, k * (w / 2 - 0.045), 0, 0.02, 0.015); for (const k of [-1, 1]) box(g, w, 0.09, 0.12, f, 0, k * (h / 2 - 0.045), 0.02, 0.015);
  box(g, w + 0.2, 0.08, 0.26, f, 0, -h / 2 - 0.02, 0.08, 0.02);
  for (const [a, b] of [[-w * 0.27, 0.1], [w * 0.22, -0.05]]) { const s = quiet(box(g, 0.09, h * 0.62, 0.004, matte(0xffffff, { transparent: true, opacity: 0.6 }), a, b, 0.0, 0.001)); s.rotation.z = -0.6; }
  return g;
}
function roomShell(p, W, floor = 0xc9975a, wall = 0xefe8d8, D = 3.8) {
  box(p, W, 0.2, D, matte(floor, { roughness: 0.6 }), 0, -0.1, 0, 0.02); for (let i = 1; i < Math.round(W / 0.55); i++) box(p, 0.012, 0.004, D, matte(0x8f6c43), -W / 2 + i * 0.55, 0.002, 0, 0.001);
  box(p, W, 4.3, 0.18, matte(wall, { roughness: 0.95 }), 0, 2.15, -D / 2 - 0.09, 0.02); box(p, W, 0.2, 0.05, matte(0xfaf7ee), 0, 0.1, -D / 2 + 0.02, 0.008);
}
export function quakeRoom(p) {
  roomShell(p, 12.6, 0xd9a766, 0xefe8d8, 4.4);
  lift(p, -4.75, -2.14); windowWall(p, -1.95, 2.15, -2.16, 2.2, 2.0); bookshelf(p, 1.2, -1.86, { h: 3.7, w: 1.7 }); cabinet(p, 4.25, -1.82);
  table(p, -1.3, 1.05, 2.5, 1.5, 1.3, 0xc48a4e); box(p, 2.62, 0.1, 1.62, matte(0xc48a4e), -1.3, 1.32, 1.05, 0.035);
  for (const x of [-2.25, -0.35]) for (const z of [0.52, 1.58]) box(p, 0.2, 1.2, 0.2, matte(0xb97f45), x, 0.6, z, 0.03);
  return { lift: [-4.75, 0.4, -0.9], window: [-2.3, 0.3, -1.3], table: [-1.3, 0.55, 1.4], shelf: [1.2, 0.35, -0.7], cabinet: [4.25, 0.35, -0.7] };
}
export function quakeBefore(p) {
  roomShell(p, 6.4); bookshelf(p, 0.55, -1.55, { h: 2.9, w: 1.9, fixed: true });
  table(p, -1.55, -0.2, 1.0, 0.9, 0.8, 0x8a949c);
  person(p, -1.45, -0.25, { s: 1.0, y: 0.8, turn: 1.95, shirt: 0x2f6b4a, head: [0, 2.2, 0.02], tilt: -0.06, hands: [[-0.1, 2.14, 0.9], [0.32, 2.24, 0.98]], elbows: [[-0.52, 1.7, 0.42], [0.55, 1.75, 0.45]] });
  const d = grp(p, -0.42, 3.04, -1.34); d.rotation.set(0, 0.2, 0); box(d, 0.34, 0.2, 0.17, paint(0x3f5a78), 0, 0, 0, 0.05); line(d, [0.17, 0, 0], [0.4, 0, -0.02], metal(), 0.035); box(d, 0.14, 0.26, 0.12, paint(0x33383d), -0.06, -0.19, 0, 0.04);
  return { bracket: [1.1, 3.1, -1.8], shelf: [0.55, 1.5, -1.2] };
}
export function quakeUnder(p) {
  roomShell(p, 6.4);
  const m = matte(0xc48a4e); box(p, 3.4, 0.14, 2.0, m, 0.1, 2.12, 0, 0.04); box(p, 3.0, 0.16, 1.7, matte(0xb97f45), 0.1, 1.98, 0, 0.02);
  for (const x of [-1.45, 1.65]) for (const z of [-0.82, 0.82]) box(p, 0.18, 2.05, 0.18, matte(0xb97f45), x, 1.02, z, 0.03);
  person(p, 0.82, 0.55, { turn: 0.55, shirt: 0xd9a441, hip: [-0.05, 0.52, -0.42], chest: [0.05, 1.02, -0.02], head: [0.1, 1.45, 0.3], tilt: 0.42, knees: [[-0.28, 0.14, 0.1], [0.34, 0.6, 0.18]], feet: [[-0.3, 0.1, -0.68], [0.36, 0.09, 0.22]], hands: [[-0.12, 1.84, 0.26], [0.57, 0.92, 0.67]], elbows: [[-0.5, 1.4, 0.42], [0.58, 0.78, 0.2]] });
  return { leg: [1.65, 1.0, 0.92], table: [-1.0, 2.2, 1.0], head: [0.6, 1.6, 0.8] };
}
export function quakeAfter(p) {
  box(p, 7.6, 0.2, 3.0, matte(0xcfc9bb), 0, -0.1, 0, 0.02); box(p, 7.6, 4.6, 0.18, matte(0xefe8d8), 0, 2.3, -1.6, 0.02);
  for (let i = 0; i < 6; i++) { const h = 1.8 - i * 0.3; box(p, 0.52, h, 1.8, matte(0xc4beb0), -1.45 + i * 0.52, h / 2, -0.45, 0.015); box(p, 0.56, 0.06, 1.82, matte(0x8d877f), -1.45 + i * 0.52, h + 0.03, -0.45, 0.015); }
  box(p, 1.9, 1.8, 1.8, matte(0xc4beb0), -2.68, 0.9, -0.45, 0.02); box(p, 1.9, 0.06, 1.82, matte(0x8d877f), -2.68, 1.83, -0.45, 0.012);
  const rail = metal(0x8d969d, { roughness: 0.4 }); tube(p, [[-3.55, 2.95, 0.46], [-1.6, 2.95, 0.46], [1.5, 1.15, 0.46], [1.75, 1.1, 0.46]], 0.06, rail, { curve: 'catmullrom', n: 90 }); for (const [x, y] of [[-3.3, 1.86], [-1.7, 1.86], [-0.41, 1.26], [0.63, 0.66], [1.6, 0.0]]) line(p, [x, y, 0.46], [x, y + (x < -1.6 ? 1.09 : x > 1.5 ? 1.13 : 1.02 - (x + 0.41) * 0.02), 0.46], rail, 0.04);
  person(p, -0.42, 0.0, { y: 1.2, turn: H, s: 0.92, shirt: 0x2f6b4a, hands: [[-0.34, 2.56, 0.16], [0.34, 2.56, 0.16]], elbows: [[-0.62, 2.02, 0.35], [0.62, 2.02, 0.35]], feet: [[-0.2, 0.08, 0.34], [0.2, 0.08, -0.14]], knees: [[-0.2, 0.55, 0.38], [0.2, 0.55, 0.0]] });
  const bg = grp(p, -0.42, 3.62, 0.0); box(bg, 0.86, 0.3, 0.98, matte(0xb4512e, { roughness: 0.85 }), 0, 0, 0, 0.14); box(bg, 0.6, 0.08, 0.66, matte(0x8f3d22), 0, 0.17, 0, 0.04); tube(bg, [[-0.3, -0.05, 0.48], [0, -0.22, 0.55], [0.3, -0.05, 0.48]], 0.035, matte(0x6b2d1a));
  for (let i = 0; i < 6; i++) box(p, 0.08, 0.05, 1.82, paint(0xe2b23a), -1.45 + i * 0.52 + 0.25, 1.8 - i * 0.3 + 0.075, -0.45, 0.012);
  lift(p, 2.55, -1.48);
  return { stair: [0.6, 0.7, 0.6], lift: [2.55, 2.2, -1.3], head: [-0.42, 3.7, 0.1] };
}

// ── 비상 배낭과 속 물건
export function flashlight(p, x = 0, y = 0, z = 0) {
  const g = grp(p, x, y, z); g.rotation.z = -H; const body = paint(0xe8a81c, { roughness: 0.3 }), rub = matte(0x26282b);
  lathe(g, [[0, -0.9], [0.2, -0.9], [0.24, -0.86], [0.24, -0.76], [0.19, -0.72], [0.19, 0.34], [0.22, 0.4], [0.34, 0.66], [0.34, 0.8]], body, 0, 0, 0, 56);
  lathe(g, [[0.345, 0.76], [0.37, 0.79], [0.37, 0.92], [0.31, 0.93], [0.3, 0.88]], metal(0xc9d0d6, { roughness: 0.3, side: THREE.DoubleSide }), 0, 0, 0, 56);
  cyl(g, 0.3, 0.3, 0.03, glass(0xfff4c4, 0.65), 0, 0.885, 0, 48); ball(g, 0, 0.82, 0, 0.1, 0.07, 0.1, new THREE.MeshBasicMaterial({ color: 0xfff1a8, toneMapped: false }));
  for (let i = 0; i < 9; i++) torus(g, 0.198, 0.018, rub, 0, -0.55 + i * 0.07, 0).rotation.x = H;
  box(g, 0.1, 0.24, 0.07, rub, 0, 0.18, 0.2, 0.03); box(g, 0.06, 0.1, 0.04, paint(0xc8372e), 0, 0.2, 0.235, 0.02);
  tube(g, [[0, -0.9, 0.05], [0.18, -1.12, 0.05], [0, -1.25, 0.05], [-0.18, -1.12, 0.05], [0, -0.9, 0.05]], 0.028, rub, { n: 60 });
}
export function radio(p, x = 0, y = 0, z = 0) {
  const g = grp(p, x, y, z); box(g, 2.0, 1.15, 0.55, paint(0x2f6b4a, { roughness: 0.4 }), 0, 0.62, 0, 0.14);
  const sp = cyl(g, 0.42, 0.42, 0.04, metal(0x8d969d, { roughness: 0.5 }), -0.46, 0.6, 0.29, 56); sp.rotation.x = H;
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) if (i * i + j * j < 28) ball(g, -0.46 + i * 0.07, 0.6 + j * 0.07, 0.312, 0.02, 0.02, 0.008, matte(0x2a2d30));
  box(g, 0.82, 0.34, 0.03, matte(0xf1ecd6), 0.5, 0.86, 0.285, 0.02); for (let i = 0; i < 17; i++) box(g, 0.008, i % 4 ? 0.07 : 0.12, 0.004, matte(0x33383d), 0.15 + i * 0.044, 0.9, 0.303, 0.001); box(g, 0.018, 0.3, 0.008, paint(0xc8372e), 0.58, 0.86, 0.308, 0.002);
  for (const [a, r] of [[0.28, 0.17], [0.74, 0.17]]) { const k = cyl(g, r, r, 0.13, metal(0xd5dbe0, { roughness: 0.25 }), a, 0.36, 0.34, 40); k.rotation.x = H; box(g, 0.025, 0.11, 0.02, matte(0x33383d), a, 0.44, 0.41, 0.006); }
  line(g, [0.82, 1.18, -0.1], [1.35, 2.15, -0.1], metal(0xd5dbe0), 0.028); ball(g, 1.35, 2.15, -0.1, 0.055, 0.055, 0.055, metal());
  tube(g, [[-0.75, 1.18, 0], [-0.65, 1.55, 0], [0.45, 1.55, 0], [0.55, 1.18, 0]], 0.06, matte(0x26282b), { n: 50 });
  for (const a of [-0.7, 0.7]) box(g, 0.3, 0.08, 0.4, matte(0x26282b), a, 0.04, 0, 0.03);
}
export function battery(p, x, y, z, r = 0) { const g = grp(p, x, y, z); g.rotation.set(0, r, H); cyl(g, 0.13, 0.13, 0.62, paint(0x3f5a78), 0, 0, 0, 32); cyl(g, 0.134, 0.134, 0.14, metal(0xd7b36a), 0, 0.2, 0, 32); cyl(g, 0.132, 0.132, 0.03, metal(), 0, -0.32, 0, 32); cyl(g, 0.132, 0.132, 0.03, metal(), 0, 0.32, 0, 32); cyl(g, 0.045, 0.045, 0.07, metal(), 0, 0.36, 0, 20); }
export function whistle(p, x = 0, y = 0, z = 0) {
  const g = grp(p, x, y, z), m = paint(0xd23b2f, { roughness: 0.22 });
  const c = cyl(g, 0.34, 0.34, 0.38, m, 0, 0.34, 0, 56); c.rotation.x = H; for (const k of [-1, 1]) { const t = torus(g, 0.3, 0.045, m, 0, 0.34, k * 0.19); }
  box(g, 0.78, 0.26, 0.38, m, 0.45, 0.54, 0, 0.07); box(g, 0.08, 0.14, 0.3, matte(0x2a2d30), 0.86, 0.54, 0, 0.02); box(g, 0.2, 0.03, 0.24, matte(0x2a2d30), 0.14, 0.675, 0, 0.008);
  torus(g, 0.14, 0.035, metal(), -0.4, 0.42, 0);
  tube(g, [[-0.52, 0.42, 0], [-0.95, 0.12, 0.25], [-0.7, 0.05, 0.85], [0.1, 0.05, 1.0], [0.75, 0.05, 0.72], [0.45, 0.05, 0.38], [-0.3, 0.06, 0.55], [-0.95, 0.1, 0.32], [-0.52, 0.42, 0.03]], 0.035, matte(0x2f6b4a), { n: 160 });
}
export function bottle(p, x = 0, y = 0, z = 0, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const w = quiet(lathe(g, [[0, 0.05], [0.3, 0.05], [0.33, 0.14], [0.3, 0.36], [0.33, 0.46], [0.33, 1.1], [0.26, 1.3], [0, 1.3]], water(0x8fd0ee, 0.55), 0, 0, 0, 48));
  const b = lathe(g, [[0, 0], [0.3, 0], [0.36, 0.08], [0.36, 0.3], [0.33, 0.36], [0.36, 0.43], [0.36, 0.52], [0.34, 0.56], [0.36, 0.6], [0.36, 1.14], [0.3, 1.36], [0.14, 1.5], [0.13, 1.62], [0, 1.62]], new THREE.MeshPhysicalMaterial({ color: 0xd8f0fa, transparent: true, opacity: 0.35, roughness: 0.05, clearcoat: 1, depthWrite: false }), 0, 0, 0, 48); b.renderOrder = 3;
  cyl(g, 0.365, 0.365, 0.34, paint(0x2f7aa8), 0, 0.83, 0, 48); cyl(g, 0.368, 0.368, 0.05, matte(0xf3f1e8), 0, 0.93, 0, 48);
  cyl(g, 0.155, 0.155, 0.14, paint(0xf4f4ef), 0, 1.69, 0, 32); torus(g, 0.14, 0.018, paint(0xf4f4ef), 0, 1.6, 0).rotation.x = H;
}
export function aidKit(p, x = 0, y = 0, z = 0) {
  const g = grp(p, x, y, z), red = paint(0xf4f4ef, { roughness: 0.3 });
  box(g, 1.9, 1.2, 0.62, red, 0, 0.62, 0, 0.14); box(g, 1.93, 0.035, 0.65, matte(0x8d969d), 0, 0.98, 0, 0.01);
  const gr = paint(0x23875a); box(g, 0.22, 0.66, 0.03, gr, 0, 0.55, 0.32, 0.015); box(g, 0.66, 0.22, 0.03, gr, 0, 0.55, 0.322, 0.015);
  for (const k of [-0.62, 0.62]) { box(g, 0.18, 0.24, 0.06, metal(), k, 0.98, 0.33, 0.02); box(g, 0.1, 0.06, 0.03, matte(0x50585e), k, 0.92, 0.37, 0.01); }
  tube(g, [[-0.35, 1.22, 0], [-0.3, 1.5, 0], [0.3, 1.5, 0], [0.35, 1.22, 0]], 0.065, matte(0x26282b), { n: 50 });
}
export function backpack(p, x = 0, y = 0, z = 0) {
  const g = grp(p, x, y, z), m = matte(0xd4552a, { roughness: 0.85 }), m2 = matte(0xb4431f, { roughness: 0.85 }), dk = matte(0x33383d);
  const shell = (w, h, d, mat, cy, cz, top) => { const geo = new THREE.SphereGeometry(1, 96, 72), a = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const e = v.y > 0 ? top : 0.28; a.setXYZ(i, Math.sign(v.x) * Math.pow(abs(v.x), 0.42) * w, Math.sign(v.y) * Math.pow(abs(v.y), e) * h, Math.sign(v.z) * Math.pow(abs(v.z), 0.6) * d); } geo.computeVertexNormals(); return mesh(g, geo, mat, 0, cy, cz); };
  shell(0.92, 1.18, 0.55, m, 1.18, 0, 0.6); shell(0.68, 0.5, 0.24, m2, 0.66, 0.52, 0.4);
  const zip = (pts) => { tube(g, pts, 0.028, dk, { n: 80 }); };
  zip([[-0.66, 0.96, 0.66], [-0.3, 1.07, 0.74], [0.3, 1.07, 0.74], [0.66, 0.96, 0.66]]); zip([[-0.82, 0.9, 0.34], [-0.78, 1.8, 0.33], [-0.4, 2.14, 0.3], [0.4, 2.14, 0.3], [0.78, 1.8, 0.33], [0.82, 0.9, 0.34]]);
  for (const [a, b, c] of [[0.3, 1.07, 0.76], [0.0, 2.17, 0.33]]) { box(g, 0.07, 0.2, 0.025, metal(), a, b - 0.11, c + 0.03, 0.01); }
  for (const k of [-1, 1]) { box(g, 0.14, 0.62, 0.6, m2, k * 0.93, 0.6, 0.02, 0.07); tube(g, [[k * 0.45, 2.1, -0.4], [k * 0.9, 1.75, -0.62], [k * 0.98, 0.9, -0.55], [k * 0.7, 0.25, -0.35]], 0.09, dk, { n: 60 }); }
  tube(g, [[-0.24, 2.3, 0], [-0.16, 2.56, 0], [0.16, 2.56, 0], [0.24, 2.3, 0]], 0.06, dk, { n: 40 });
  box(g, 1.3, 0.09, 0.02, matte(0xdfe5e8, { emissive: 0x555a5e, emissiveIntensity: 0.3 }), 0, 0.46, 0.765, 0.01);
}
export function bagSet(p) {
  base(p, 7.8, 4.0, 0xd9b98a);
  backpack(p, 0, 0, -0.95);
  const fl = grp(p, -2.55, 0.37, -0.35); fl.rotation.y = 0.4; flashlight(fl);
  const r = grp(p, 2.55, 0, -0.55); r.rotation.y = -0.3; radio(r); battery(p, 2.0, 0.14, 0.55, 0.5); battery(p, 2.45, 0.14, 0.75, 0.2);
  const w = grp(p, -2.6, 0, 0.75); w.scale.setScalar(0.8); whistle(w);
  bottle(p, -1.15, 0, 0.55, 0.95); bottle(p, -0.5, 0, 0.9, 0.95);
  const k = grp(p, 1.0, 0, 0.85); k.rotation.y = -0.15; k.scale.setScalar(0.85); aidKit(k);
  return { bag: [0, 2.6, -0.9], flashlight: [-2.55, 0.7, -0.35], radio: [2.6, 1.3, -0.3], battery: [2.2, 0.3, 0.7], whistle: [-2.5, 0.6, 0.8], water: [-0.85, 1.7, 0.7], kit: [1.0, 1.2, 1.0] };
}
const item = (p, w, d, f) => { base(p, w, d, 0xdde3df); f(); };
export const itFlash = p => { item(p, 3.4, 1.8, () => { const g = grp(p, 0.1, 0.37, 0); g.rotation.y = -0.35; flashlight(g); }); return { lens: [0.95, 0.5, 0.35] }; };
export const itRadio = p => { item(p, 3.2, 1.8, () => { const g = grp(p, -0.15, 0, 0); g.rotation.y = 0.25; radio(g); }); return { antenna: [1.1, 2.1, -0.3] }; };
export const itWhistle = p => { item(p, 3.0, 2.4, () => whistle(p, 0, 0, -0.3)); return { mouth: [0.85, 0.6, -0.3] }; };
export const itWater = p => { item(p, 2.6, 1.8, () => { bottle(p, -0.42, 0, -0.1); bottle(p, 0.42, 0, 0.2); }); return { cap: [-0.42, 1.75, -0.1] }; };
export const itKit = p => { item(p, 3.0, 1.8, () => { const g = grp(p, 0, 0, 0); g.rotation.y = -0.2; aidKit(g); }); return { cross: [0, 0.6, 0.45] }; };
export const itBag = p => { item(p, 3.2, 2.4, () => { const g = grp(p, 0, 0, 0); g.rotation.y = -0.35; backpack(g); }); return { zip: [0, 2.1, 0.4] }; };

// ── 태풍 대비
function tex(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export function umbrella(p, x, y, z, c = 0x2f6b4a, r = 0.8, len = 1.0) {
  const g = grp(p, x, y, z), n = 10, pos = [], ix = [], R = 14;
  for (let j = 0; j <= R; j++) for (let i = 0; i <= n * 6; i++) { const t = j / R, a = i / (n * 6) * 2 * PI, sc = 1 - 0.07 * abs(sin(a * n / 2)) * t; pos.push(r * sin(t * 1.25) / sin(1.25) * sc * cos(a), r * 0.55 * (cos(t * 1.25) - 1) + 0.04 * t * t * abs(sin(a * n / 2)), r * sin(t * 1.25) / sin(1.25) * sc * sin(a)); }
  for (let j = 0; j < R; j++) for (let i = 0; i < n * 6; i++) { const o = j * (n * 6 + 1) + i; ix.push(o, o + 1, o + n * 6 + 1, o + 1, o + n * 6 + 2, o + n * 6 + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(ix); geo.computeVertexNormals(); mesh(g, geo, matte(c, { side: THREE.DoubleSide, roughness: 0.55 }));
  cyl(g, 0.018, 0.018, 0.16, metal(), 0, 0.07, 0, 12); line(g, [0, 0, 0], [0, -len, 0], metal(), 0.022); tube(g, [[0, -len, 0], [0, -len - 0.13, 0], [0.07, -len - 0.17, 0], [0.13, -len - 0.1, 0]], 0.035, matte(0x6b4526), { n: 30 });
}
export function flowerPot(p, x, y, z, s = 1, kind = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, [[0, 0], [0.2, 0], [0.28, 0.4], [0.33, 0.41], [0.33, 0.5], [0.26, 0.5], [0.25, 0.44], [0, 0.44]], matte(0xbd6a40, { roughness: 0.85 }), 0, 0, 0, 40); cyl(g, 0.25, 0.25, 0.02, matte(0x4a3322), 0, 0.455, 0, 32);
  for (let i = 0; i < 20; i++) { const a = i * 2.4, h = 0.12 + 0.3 * seed(i + kind); line(g, [0, 0.45, 0], [0.16 * cos(a), 0.45 + h, 0.16 * sin(a)], matte(0x4f7a2f), 0.012); leaf(g, 0.21 * cos(a), 0.47 + h, 0.21 * sin(a), 0.14, [0x5a9a3a, 0x6dab45, 0x47852f][i % 3], -a); }
  if (kind) for (let i = 0; i < 6; i++) { const a = i * 1.9; ball(g, 0.18 * cos(a), 0.82 + 0.08 * seed(i), 0.18 * sin(a), 0.075, 0.05, 0.075, matte(kind === 1 ? 0xe2587a : 0xf0c23a)); }
}
export function stDrain(p) {
  base(p, 5.2, 3.4, 0x767a80, { side: 0x55595e });
  box(p, 5.2, 0.14, 1.0, matte(0xcfcabd), 0, 0.07, -1.2, 0.02); for (let i = 0; i < 10; i++) box(p, 0.015, 0.142, 1.0, matte(0xa8a398), -2.5 + i * 0.55, 0.071, -1.2, 0.002);
  drain(p, 0.55, 0.15, { w: 1.3, d: 0.9 }); for (let i = 0; i < 30; i++) leaf(p, 0.75 + (seed(i) - 0.5) * 0.9, 0.09 + 0.08 * seed(i + 2), 0.2 + (seed(i + 7) - 0.5) * 0.7, 0.1 + 0.06 * seed(i + 1), [0x8a6a2f, 0xb4862f, 0x6f7d35, 0x9c5a2a][i % 4], i * 2.1);
  puddle(p, 1.7, 0.5, 0.75, 0.5, 0x9fbcc4, 0.012); puddle(p, -0.2, 0.95, 0.6, 0.3, 0x9fbcc4, 0.012);
  person(p, -0.85, 0.1, { turn: H - 0.55, shirt: 0xe0a82e, hat: 'cap', hip: [0, 0.85, -0.1], chest: [0, 1.38, 0.22], head: [0, 1.95, 0.48], tilt: 0.2, hands: [[-0.1, 1.18, 0.7], [0.14, 0.92, 0.88]] });
  const g = grp(p, 0, 0, 0); line(g, [-0.55, 1.5, 0.45], [0.55, 0.22, 0.14], matte(0x8a5a30), 0.035); box(g, 0.12, 0.08, 0.62, matte(0x2f6b4a), 0.56, 0.22, 0.14, 0.02); for (let i = 0; i < 7; i++) line(g, [0.56, 0.22, -0.13 + i * 0.09], [0.7, 0.11, -0.13 + i * 0.09], matte(0x2a2d30), 0.014);
  const bin = grp(p, -1.9, 0, -0.45); lathe(bin, [[0, 0], [0.34, 0], [0.42, 0.72], [0.45, 0.74], [0.39, 0.73], [0.32, 0.05], [0, 0.05]], paint(0x3f6b8a, { side: THREE.DoubleSide }), 0, 0, 0, 40); for (let i = 0; i < 24; i++) leaf(bin, (seed(i) - 0.5) * 0.5, 0.6 + 0.12 * seed(i + 3), (seed(i + 6) - 0.5) * 0.5, 0.11, [0x8a6a2f, 0x6f7d35, 0x9c5a2a][i % 3], i);
  rain(p, -2.4, 2.4, 0.4, 3.6, -1.6, 1.4, 90, 0.3, 0.12);
  return { drain: [0.55, 0.15, 0.15], tool: [0.2, 0.7, 0.25] };
}
export function stWindow(p) {
  base(p, 5.4, 3.0, 0xc9975a);
  const W = matte(0xefe8d8); box(p, 0.95, 4.0, 0.2, W, -2.2, 2.0, -0.9); box(p, 1.15, 4.0, 0.2, W, 2.1, 2.0, -0.9); box(p, 3.4, 1.1, 0.2, W, -0.1, 0.55, -0.9, 0.02); box(p, 3.4, 0.6, 0.2, W, -0.1, 3.7, -0.9, 0.02);
  const sky = quiet(box(p, 3.3, 2.25, 0.02, matte(0x8fa3b5), -0.1, 2.25, -1.08, 0.003));
  for (let i = 0; i < 14; i++) leaf(p, -1.3 + 1.0 * seed(i), 1.6 + 1.2 * seed(i + 3), -1.03, 0.11, 0x5f7f4a, seed(i) * 3);
  windowWall(p, -0.1, 2.25, -0.86, 3.3, 2.25); p.children[p.children.length - 1].children[0].visible = false;
  for (let i = 0; i < 60; i++) { const x = -1.6 + 3.0 * seed(i * 3), y = 1.35 + 1.75 * seed(i * 5 + 1); line(p, [x, y, -0.83], [x + 0.06, y - 0.16 - 0.1 * seed(i), -0.83], matte(0xeaf4fb, { transparent: true, opacity: 0.85 }), 0.008); }
  for (const y of [1.55, 2.6]) { const w = grp(p, 1.42, y, -0.76); box(w, 0.14, 0.2, 0.1, matte(0xd9a441), 0, 0, 0, 0.02); }
  box(p, 0.16, 0.24, 0.1, metal(0x8d969d), 0.0, 2.2, -0.76, 0.03); line(p, [0.0, 2.2, -0.72], [0.0, 2.02, -0.68], metal(0x50585e), 0.028);
  person(p, 1.2, 0.3, { turn: PI + 0.2, shirt: 0x2f6b4a, head: [0, 2.2, 0.08], hands: [[-0.42, 2.55, 0.95], [0.16, 1.6, 0.5]], elbows: [[-0.62, 1.95, 0.55], [0.55, 1.35, 0.2]] });
    return { wedge: [1.42, 2.6, -0.7], lock: [0.0, 2.2, -0.7], glass: [-1.0, 2.8, -0.82] };
}
export function stPot(p) {
  base(p, 6.0, 3.0, 0xcfcabd, { side: 0x9a948a });
  box(p, 2.6, 0.04, 3.0, matte(0xc9975a), -1.7, 0.02, 0, 0.008);
  const W = matte(0xefe8d8); box(p, 1.1, 3.9, 0.18, W, -2.45, 1.95, -1.35, 0.02); box(p, 0.3, 3.9, 0.18, W, -0.35, 1.95, -1.35, 0.02); box(p, 1.6, 0.8, 0.18, W, -1.25, 3.5, -1.35, 0.02);
  box(p, 1.6, 3.1, 0.05, matte(0x7a6a58), -1.2, 1.55, -1.44, 0.006); door(p, -1.2, 0, -1.33, { w: 1.4, h: 3.0, open: 1.35 });
  const rail = metal(0x8d969d); line(p, [0.0, 1.25, -1.35], [2.9, 1.25, -1.35], rail, 0.05); line(p, [2.9, 1.25, -1.35], [2.9, 1.25, 1.4], rail, 0.05); for (let i = 0; i <= 9; i++) line(p, [0.0 + i * 0.32, 0, -1.35], [0.0 + i * 0.32, 1.25, -1.35], rail, 0.025); for (let i = 1; i <= 8; i++) line(p, [2.9, 0, -1.35 + i * 0.33], [2.9, 1.25, -1.35 + i * 0.33], rail, 0.025);
  flowerPot(p, 1.2, 0, -0.85, 1.0, 1); flowerPot(p, 2.2, 0, -0.55, 1.15, 0); flowerPot(p, 2.3, 0, 0.5, 0.85, 2); flowerPot(p, -2.3, 0.04, -0.6, 0.9, 1);
  person(p, 0.2, 0.3, { turn: -H - 0.2, shirt: 0xb4512e, hairStyle: 'pony', hands: [[-0.3, 1.32, 0.72], [0.3, 1.32, 0.72]], elbows: [[-0.55, 1.35, 0.3], [0.55, 1.35, 0.3]], feet: [[-0.2, 0.08, 0.3], [0.2, 0.08, -0.15]], knees: [[-0.2, 0.55, 0.3], [0.2, 0.55, 0.0]] });
  flowerPot(p, -0.52, 1.14, 0.18, 1.0, 1);
  return { pot: [-0.52, 1.8, 0.2], door: [-1.2, 2.6, -1.3], outside: [2.2, 0.9, -0.55] };
}
export function stRiver(p) {
  box(p, 7.4, 0.9, 3.8, matte(0xa8784a), 0, -0.75, 0, 0.03);
  const mud = quiet(box(p, 7.4, 0.42, 2.3, water(0x8c734c, 0.95), 0, -0.1, 0.75, 0.008));
  for (let i = 0; i < 46; i++) { const x = -3.4 + 6.8 * seed(i * 3 + 1), z = -0.3 + 2.0 * seed(i * 5 + 2); quiet(box(p, 0.3 + 0.5 * seed(i), 0.006, 0.028, matte(0xe4d8b8, { transparent: true, opacity: 0.85 }), x, 0.115, z, 0.001)); }
  box(p, 7.4, 0.46, 1.5, matte(0xcfc3a3), 0, -0.07, -1.15, 0.03); for (let i = 0; i < 13; i++) box(p, 0.015, 0.005, 1.5, matte(0xa89b7e), -3.6 + i * 0.6, 0.165, -1.15, 0.001);
  const s = new THREE.Shape(); s.moveTo(-1.9, 0.1); s.lineTo(-1.9, 1.35); s.lineTo(-2.5, 1.35); s.lineTo(-2.5, 0.1); box(p, 7.4, 1.2, 0.5, matte(0x8a9a58, { roughness: 1 }), 0, 0.5, -1.9, 0.1); grass(p, [-3.6, 3.6, -2.1, -1.68], { n: 700, h: () => 1.1, size: 0.13 });
  for (let i = 0; i < 4; i++) box(p, 0.8, 0.23 * (i + 1), 0.22, matte(0xbdb6a8), -2.4, 0.16 + 0.115 * (i + 1), -0.9 - i * 0.22, 0.02);
  const bench = grp(p, 1.95, 0.0, -0.15); for (const k of [-0.5, 0.5]) box(bench, 0.09, 0.5, 0.45, metal(0x50585e), k, 0.2, 0, 0.02); box(bench, 1.35, 0.08, 0.5, matte(0xa8723f), 0, 0.47, 0, 0.02); box(bench, 1.35, 0.3, 0.07, matte(0xa8723f), 0, 0.78, -0.24, 0.02);
  tube(p, [[-1.6, 0.12, 1.2], [-0.6, 0.2, 1.35], [0.2, 0.1, 1.2]], 0.1, matte(0x6b4a2f), { n: 30 }); line(p, [-0.8, 0.2, 1.33], [-0.55, 0.55, 1.2], matte(0x6b4a2f), 0.04);
  tree(p, -3.0, 0.1, 0.3, 0.8); tree(p, 3.1, 0.15, -1.2, 0.95);
  person(p, 0.1, -0.62, { y: 0.16, turn: 0.2, shirt: 0x7b3446, hands: [[-0.14, 1.68, 0.55], [0.34, 1.74, 0.36]] });
  const ph = grp(p, -0.02, 1.86, -0.04); box(ph, 0.3, 0.19, 0.045, matte(0x26282b), 0, 0, 0, 0.025);
  umbrella(p, 0.5, 3.45, -0.33, 0x3f5a78, 0.95, 1.55);
  rain(p, -3.5, 3.5, 0.5, 3.8, -1.7, 1.7, 80, 0.3, 0.12);
  return { person: [0.1, 2.4, -0.4], river: [-1.8, 0.2, 1.4], bench: [1.95, 0.9, -0.2] };
}
export function stKit(p) {
  base(p, 5.0, 3.2, 0xdde3df); box(p, 4.6, 3.4, 0.14, matte(0xefe8d8), 0, 1.7, -1.45, 0.02);
  windowWall(p, -1.25, 2.3, -1.36, 1.5, 1.35); for (let i = 0; i < 24; i++) { const x = -1.9 + 1.25 * seed(i * 3), y = 1.85 + 1.0 * seed(i * 5 + 1); line(p, [x, y, -1.33], [x + 0.04, y - 0.14, -1.33], matte(0x7d97a8), 0.006); }
  table(p, 0.25, 0.25, 2.8, 1.3, 1.15);
  const r = grp(p, 1.0, 1.15, 0.15); r.scale.setScalar(0.52); r.rotation.y = -0.25; radio(r);
  const f = grp(p, -0.12, 1.5, 0.3); f.scale.setScalar(0.45); f.rotation.y = 0.12; flashlight(f);
  const beam = mesh(p, new THREE.ConeGeometry(0.34, 1.0, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }), 0.82, 1.43, 0.24); beam.rotation.z = H; beam.visible = false;
  person(p, -0.7, -0.62, { turn: 0.55, shirt: 0xd9a441, hairStyle: 'bob', hands: [[-0.1, 1.5, 0.66], [0.32, 1.48, 0.88]] });
  for (let i = 0; i < 3; i++) { const bt = grp(p, -0.5 + i * 0.2, 1.27, 0.72); bt.scale.setScalar(0.45); battery(bt, 0, 0, 0, 0.3 + i * 0.4); }
  return { flashlight: [0.0, 1.55, 0.35], radio: [1.0, 1.75, 0.15], battery: [-0.45, 1.35, 0.75] };
}

// ── 지하 주차장 단면(물이 들어옴)
function carNice(p, x, y, z, c = 0xb4512e) {
  const g = grp(p, x, y, z), m = paint(c, { roughness: 0.22 });
  extr(g, [[-1.35, 0.3], [-1.4, 0.72], [-1.15, 0.86], [-0.75, 0.9], [-0.42, 1.34], [-0.2, 1.42], [0.45, 1.42], [0.7, 1.32], [1.0, 0.9], [1.35, 0.78], [1.45, 0.58], [1.42, 0.3]], 1.35, m, 0, 0, 0, 0.06);
  for (const k of [-1, 1]) { extr(g, [[-0.64, 0.92], [-0.37, 1.28], [0.04, 1.3], [0.04, 0.92]], 0.02, paint(0x9fc4d8, { roughness: 0.05, metalness: 0.3 }), 0, 0, k * 0.745, 0.01); extr(g, [[0.14, 0.92], [0.14, 1.3], [0.62, 1.24], [0.9, 0.92]], 0.02, paint(0x9fc4d8, { roughness: 0.05, metalness: 0.3 }), 0, 0, k * 0.745, 0.01); for (const a of [-0.88, 0.95]) { const t = torus(g, 0.23, 0.1, matte(0x222427), a, 0.32, k * 0.72); const h = cyl(g, 0.17, 0.17, 0.08, metal(0xc9d0d6), a, 0.32, k * 0.74, 32); h.rotation.x = H; } box(g, 0.14, 0.04, 0.02, metal(), 0.0, 0.78, k * 0.755, 0.008); }
  for (const k of [-0.45, 0.45]) { ball(g, 1.44, 0.64, k, 0.04, 0.07, 0.14, paint(0xfff1b8)); ball(g, -1.39, 0.7, k, 0.04, 0.07, 0.12, paint(0xc8372e)); }
  return g;
}
export function garage(p) {
  const con = matte(0xc9c5ba, { roughness: 0.92 }), dk = matte(0x8d8a82);
  box(p, 13.6, 0.35, 4.2, matte(0x85878a), 0, -0.175, 0, 0.02); box(p, 14.0, 0.5, 4.4, matte(0x8a6a48), 0, -0.6, 0, 0.02);
  box(p, 13.6, 3.6, 0.25, con, 0, 1.8, -2.2, 0.02); box(p, 0.3, 3.6, 4.2, con, -6.95, 1.8, 0, 0.02); box(p, 0.3, 3.6, 4.2, con, 6.95, 1.8, 0, 0.02);
  box(p, 11.2, 0.3, 4.3, con, 1.3, 3.75, -0.05, 0.02); box(p, 11.2, 0.14, 1.6, matte(0x8db45c), 1.3, 3.97, -1.35, 0.02); box(p, 11.2, 0.1, 2.6, matte(0x6f747a), 1.3, 3.95, 0.75, 0.02); box(p, 14.2, 0.18, 0.4, dk, 0, 3.63, 2.05, 0.01);
  tree(p, -0.6, 4.0, -1.4, 0.65); tree(p, 4.8, 4.0, -1.4, 0.75); houseW(p, 2.2, 3.98, { s: 0.55 }); p.children[p.children.length - 1].position.set(2.2, 3.99, -1.3);
  for (let i = 0; i < 14; i++) box(p, 0.3, 0.26 * (i + 1), 1.3, matte(0xbab5a9), -4.6 - 0.16 * i - 0.0, 0.13 * (i + 1), -1.4, 0.008);
  line(p, [-4.5, 1.2, -0.72], [-6.7, 4.55, -0.72], metal(0x8d969d), 0.045); for (let i = 0; i < 14; i += 3) line(p, [-4.6 - 0.16 * i, 0.26 * (i + 1), -0.72], [-4.6 - 0.16 * i, 0.26 * (i + 1) + 0.9, -0.72], metal(0x8d969d), 0.03);
  lift(p, -3.0, -2.0);
  box(p, 0.4, 3.6, 0.4, con, -1.4, 1.8, -1.7, 0.02); box(p, 0.42, 0.6, 0.42, paint(0xe2b23a), -1.4, 0.9, -1.7, 0.02);
  carNice(p, 0.55, 0.0, -0.45);
  for (const x of [-0.95, 2.1]) box(p, 0.08, 0.012, 2.4, matte(0xf1ede0), x, 0.008, -0.6, 0.002);
  const pn = grp(p, 2.8, 2.0, -2.0); box(pn, 1.0, 1.4, 0.22, paint(0xb9c0c4), 0, 0, 0, 0.04); box(pn, 0.86, 1.24, 0.03, matte(0x5a6268), 0, 0, 0.12, 0.01); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { box(pn, 0.12, 0.26, 0.07, matte(0x2a2d30), -0.3 + i * 0.15, 0.36 - j * 0.36, 0.16, 0.015); box(pn, 0.06, 0.09, 0.05, matte(0xf1ede0), -0.3 + i * 0.15, 0.4 - j * 0.36, 0.2, 0.008); }
  const dr = grp(p, 3.32, 2.0, -1.88); dr.rotation.y = 0.85; box(dr, 1.0, 1.4, 0.05, paint(0xb9c0c4), 0.5, 0, 0, 0.02); box(dr, 0.05, 0.22, 0.06, metal(0x50585e), 0.88, 0, 0.05, 0.015); for (const x of [2.55, 3.05]) line(p, [x, 2.7, -2.03], [x, 3.6, -2.03], matte(0x50585e), 0.045);
  box(p, 0.2, 3.6, 2.2, con, 4.35, 1.8, -1.1, 0.015); box(p, 2.4, 0.9, 0.14, con, 5.6, 3.15, -0.05, 0.015);
  for (const x of [5.0, 6.1]) { const g = grp(p, x, 0, -1.0); box(g, 0.85, 0.22, 0.8, matte(0x50585e), 0, 0.11, 0, 0.03); const body = cyl(g, 0.3, 0.3, 0.62, paint(0x2f7aa8), 0, 0.56, 0.08, 40); body.rotation.x = H; for (let i = 0; i < 6; i++) torus(g, 0.305, 0.018, matte(0x1f5270), 0, 0.56, -0.12 + i * 0.08); cyl(g, 0.22, 0.22, 0.24, metal(0x8d969d), 0, 0.56, -0.36, 32).rotation.x = H; tube(g, [[0, 0.8, -0.34], [0, 1.6, -0.4], [0, 2.2, -0.75], [0, 2.3, -1.15]], 0.11, metal(0x9aa4ac), { n: 60 }); torus(g, 0.19, 0.035, paint(0xc8372e), 0, 1.45, -0.18); line(g, [0, 1.45, -0.38], [0, 1.45, -0.18], metal(), 0.03); }
  line(p, [4.6, 2.3, -2.02], [6.8, 2.3, -2.02], metal(0x9aa4ac), 0.11);
  const wt = quiet(box(p, 13.3, 0.16, 4.1, water(0x8a9a80, 0.62), 0, 0.09, 0, 0.008)); wt.renderOrder = 3;
  for (let i = 0; i < 70; i++) { const x = -6.4 + 12.8 * seed(i * 3 + 1), z = -1.2 + 3.1 * seed(i * 5 + 2); quiet(box(p, 0.25 + 0.4 * seed(i), 0.005, 0.025, matte(0xf0f7f8, { transparent: true, opacity: 0.8 }), x, 0.178, z, 0.001)); }
  tube(p, [[-7.0, 3.95, 1.0], [-6.7, 3.6, 1.0], [-6.55, 2.4, 1.0], [-6.5, 0.2, 1.0]], 0.17, water(0x9ab8b0, 0.75), { n: 60 }); for (let i = 0; i < 22; i++) drop(p, -6.35 + 0.7 * seed(i), 0.22 + 0.5 * seed(i + 2), 0.7 + 0.6 * seed(i + 5), 0.04);
  return { stairs: [-5.5, 2.2, -0.75], lift: [-3.0, 2.4, -1.85], car: [0.55, 1.45, -0.2], panel: [2.8, 2.6, -1.85], pump: [5.6, 1.4, -0.6], water: [1.8, 0.2, 1.4] };
}

// ── 수레와 다섯 가지 벽
function cart(p, x) {
  const g = grp(p, x, 0, 0), wood = matte(0xd9a766);
  box(g, 2.0, 0.18, 1.2, wood, 0, 0.62, 0, 0.04); for (const k of [-1, 1]) box(g, 1.86, 0.1, 0.08, matte(0xa8723f), 0, 0.5, k * 0.5, 0.02);
  for (const a of [-0.68, 0.68]) { const ax = cyl(g, 0.04, 0.04, 1.34, metal(), a, 0.4, 0, 16); ax.rotation.x = H; for (const k of [-0.68, 0.68]) { torus(g, 0.2, 0.08, matte(0x26282b), a, 0.36, k); const h = cyl(g, 0.15, 0.15, 0.09, metal(0xc9d0d6), a, 0.36, k, 32); h.rotation.x = H; const c = cyl(g, 0.045, 0.045, 0.13, metal(0x50585e), a, 0.36, k, 16); c.rotation.x = H; } box(g, 0.14, 0.16, 1.0, metal(0x8d969d), a, 0.5, 0, 0.03); }
  box(g, 0.82, 0.6, 0.72, paint(0x2f6b4a, { roughness: 0.35 }), -0.2, 1.01, 0, 0.09); cyl(g, 0.14, 0.17, 0.12, metal(0x8d969d), -0.2, 1.36, 0, 32); torus(g, 0.1, 0.035, metal(0x8d969d), -0.2, 1.48, 0);
  box(g, 0.14, 0.34, 0.9, matte(0x26282b), 1.03, 0.66, 0, 0.06);
  return g;
}
function track(p) { base(p, 7.6, 2.8, 0xdde3df); box(p, 7.0, 0.06, 1.7, matte(0xb98553), -0.1, 0.03, 0, 0.012); for (const k of [-0.82, 0.82]) box(p, 7.0, 0.1, 0.07, metal(0x8d969d), -0.1, 0.09, k, 0.015); for (let i = 0; i < 15; i++) box(p, 0.02, 0.064, 1.6, matte(0x8f6c43), -3.4 + i * 0.47, 0.031, 0, 0.002); }
const stand = (p, x) => { for (const z of [-0.95, 0.95]) { box(p, 0.55, 0.16, 0.3, metal(0x50585e), x + 0.24, 0.08, z, 0.03); box(p, 0.14, 1.75, 0.14, metal(0x8d969d), x + 0.3, 0.9, z, 0.025); box(p, 0.2, 0.12, 0.26, metal(0x50585e), x + 0.22, 1.45, z * 0.93, 0.025); } };
export function wall(p, kind) {
  track(p); cart(p, -1.55); const x = 1.95;
  if (kind === 'brick') { box(p, 0.56, 1.9, 1.96, matte(0xcfc9bb), x + 0.02, 0.95, 0, 0.012); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const a0 = -1.0 + i * 0.56 + (j % 2) * 0.28, z0 = a0 < -0.8 ? -1.0 : a0, z1 = a0 + 0.52 > 0.8 ? 1.0 : a0 + 0.52; if (a0 > 0.8 || a0 + 0.52 < -0.8) continue; if (z1 - z0 < 0.08) continue; box(p, 0.6, 0.2, z1 - z0, matte([0xb4553a, 0xa84a32, 0xbd6043][(i + j * 2 + 9) % 3], { roughness: 0.9 }), x, 0.11 + j * 0.235, (z0 + z1) / 2, 0.02); } }
  if (kind === 'wood') { stand(p, x); for (let i = 0; i < 4; i++) box(p, 0.24, 0.42, 2.1, matte(i % 2 ? 0xd9a766 : 0xcf9c5c), x, 0.32 + i * 0.43, 0, 0.02); for (const z of [-0.75, 0.75]) for (let i = 0; i < 4; i++) ball(p, x - 0.125, 0.32 + i * 0.43, z, 0.02, 0.045, 0.045, metal(0x50585e)); }
  if (kind === 'sponge') { box(p, 0.16, 1.9, 2.1, matte(0xa8723f), x + 0.62, 0.95, 0, 0.02); stand(p, x + 0.55); const geo = new THREE.BoxGeometry(1.0, 1.7, 1.9, 24, 34, 38), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i); const e = [abs(X) / 0.5, abs(Y) / 0.85, abs(Z) / 0.95], rr = ss(0.82, 1, e[0]) * ss(0.86, 1, e[1]) + ss(0.86, 1, e[1]) * ss(0.86, 1, e[2]) + ss(0.82, 1, e[0]) * ss(0.86, 1, e[2]); a.setXYZ(i, X * (1 - 0.1 * rr), Y * (1 - 0.04 * rr), Z * (1 - 0.04 * rr)); } geo.computeVertexNormals(); mesh(p, geo, matte(0xf2cc45, { roughness: 1 }), x + 0.04, 0.95, 0);
    const hole = matte(0xc99a22, { roughness: 1 }); for (let i = 0; i < 170; i++) { const r = 0.018 + 0.035 * seed(i * 7) ** 2; ball(p, x - 0.455, 0.2 + 1.5 * seed(i * 3 + 1), -0.86 + 1.72 * seed(i * 5 + 2), 0.008, r, r * 1.2, hole); } for (let i = 0; i < 70; i++) { const r = 0.018 + 0.03 * seed(i * 11); ball(p, x - 0.4 + 0.82 * seed(i * 3), 1.795, -0.86 + 1.72 * seed(i * 5 + 7), r * 1.2, 0.008, r, hole); } for (let i = 0; i < 90; i++) { const r = 0.018 + 0.03 * seed(i * 13); ball(p, x - 0.4 + 0.82 * seed(i * 3 + 4), 0.2 + 1.5 * seed(i * 5 + 1), 0.945, r, r * 1.2, 0.008, hole); } }
  if (kind === 'steel') { stand(p, x); box(p, 0.2, 1.8, 2.1, new THREE.MeshPhysicalMaterial({ color: 0xaab4bd, metalness: 0.9, roughness: 0.28, clearcoat: 0.4 }), x, 1.0, 0, 0.025); for (const z of [-0.88, 0.88]) for (const y of [0.26, 1.74]) { const b = cyl(p, 0.09, 0.09, 0.07, metal(0x6c747b), x - 0.12, y, z, 6); b.rotation.z = H; const w = cyl(p, 0.12, 0.12, 0.02, metal(0xd5dbe0), x - 0.105, y, z, 24); w.rotation.z = H; } }
  if (kind === 'rock') { const geo = new THREE.SphereGeometry(1, 130, 100), a = geo.attributes.position, v = new THREE.Vector3(), col = []; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); let k = 1 + 0.3 * fbm(v.x * 1.6 + 4, v.y * 1.6 + v.z * 1.3) + 0.13 * fbm(v.z * 4, v.x * 4 - v.y * 3) + 0.04 * fbm(v.x * 13, v.y * 13 + v.z * 9); for (const [n, d] of [[[-1, 0.1, 0.15], 0.76], [[0.1, 1, 0.2], 0.82], [[0.1, 0.1, 1], 0.84], [[-0.6, 0.7, 0.3], 0.86]]) { const q = (v.x * n[0] + v.y * n[1] + v.z * n[2]) / Math.hypot(...n) * k; if (q > d) k *= d / q * 0.985 + 0.015; } a.setXYZ(i, v.x * k * 0.95, max(-0.82, v.y * k * 1.08), v.z * k * 1.18); const c = new THREE.Color(0x8d8880).lerp(new THREE.Color(0xb5afa4), cl(0.5 + 2.4 * fbm(v.x * 3, v.y * 3 + v.z * 2))).lerp(new THREE.Color(0x5f5b55), cl(3 * fbm(v.z * 7, v.x * 7 + v.y * 5))); col.push(c.r, c.g, c.b); } geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); mesh(p, geo, matte(0xffffff, { vertexColors: true, roughness: 0.95 }), x + 0.3, 0.9, 0); for (let i = 0; i < 9; i++) pebble(p, x - 0.4 + 0.3 * seed(i), 0.08, -1.2 + 2.4 * seed(i + 5), 0.06 + 0.07 * seed(i + 2), 0x8d8880); }
  return { cart: [-1.55, 1.4, 0], wall: [x, 1.9, 0], front: [x - 0.35, 0.9, 0.95] };
}

// ── 자료 정리(책상의 컴퓨터)
export function dataDesk(p) {
  base(p, 6.0, 3.6, 0xe9e0c8); table(p, 0.3, -0.1, 4.0, 1.7, 1.25);
  const scr = tex(900, 560, (c, W, H2) => {
    c.fillStyle = '#f6f8fb'; c.fillRect(0, 0, W, H2); c.fillStyle = '#2f6b4a'; c.fillRect(0, 0, W, 56); for (let i = 0; i < 3; i++) { c.fillStyle = '#dfe9e2'; c.beginPath(); c.arc(34 + i * 34, 28, 10, 0, 7); c.fill(); }
    c.fillStyle = '#cfe0d6'; c.fillRect(40, 96, 370, 60); c.strokeStyle = '#8a9aa2'; c.lineWidth = 3; for (let j = 0; j <= 6; j++) { c.beginPath(); c.moveTo(40, 96 + j * 60); c.lineTo(410, 96 + j * 60); c.stroke(); } for (const x of [40, 170, 290, 410]) { c.beginPath(); c.moveTo(x, 96); c.lineTo(x, 456); c.stroke(); }
    c.fillStyle = '#5b6770'; for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) c.fillRect(64 + i * 122, 118 + j * 60, i ? 54 + (j * 17 % 30) : 82, 14);
    c.strokeStyle = '#3a4650'; c.lineWidth = 6; c.beginPath(); c.moveTo(478, 96); c.lineTo(478, 456); c.lineTo(860, 456); c.stroke();
    [150, 240, 110, 300, 200].forEach((h, i) => { c.fillStyle = ['#2f6b4a', '#d9a441', '#3f7aa8', '#b4512e', '#7b3446'][i]; c.fillRect(505 + i * 70, 453 - h, 46, h); c.fillStyle = '#8a949c'; c.fillRect(509 + i * 70, 472, 38, 10); });
  });
  const mon = grp(p, 0.55, 1.31, -0.45); mon.rotation.y = -0.18; box(mon, 0.7, 0.06, 0.45, metal(0x50585e), 0, 0.03, 0, 0.02); box(mon, 0.14, 0.45, 0.07, metal(0x50585e), 0, 0.27, -0.05, 0.02); box(mon, 2.0, 1.3, 0.1, matte(0x26282b), 0, 1.06, 0, 0.04); mesh(mon, new THREE.PlaneGeometry(1.88, 1.17), new THREE.MeshBasicMaterial({ map: scr, toneMapped: false }), 0, 1.06, 0.056);
  const kb = grp(p, 0.3, 1.31, 0.35); kb.rotation.y = -0.12; box(kb, 1.3, 0.07, 0.46, matte(0x3a4046), 0, 0.035, 0, 0.02); for (let j = 0; j < 4; j++) for (let i = 0; i < 13; i++) box(kb, 0.075, 0.025, 0.075, matte(0xd5dbe0), -0.57 + i * 0.095, 0.08, -0.15 + j * 0.1, 0.01);
  const ms = ball(p, 1.3, 1.35, 0.35, 0.11, 0.06, 0.16, paint(0xd5dbe0));
  person(p, -1.0, 0.75, { turn: PI - 0.75, shirt: 0xb4512e, hairStyle: 'bob', hip: [0, 0.9, 0], chest: [0, 1.5, 0.02], head: [0, 2.08, 0.06], knees: [[-0.17, 0.85, 0.55], [0.17, 0.85, 0.55]], feet: [[-0.18, 0.1, 0.55], [0.18, 0.1, 0.55]], hands: [[-0.2, 1.42, 0.72], [0.34, 1.42, 0.78]] });
  const ch = grp(p, -1.0, 0, 0.75); ch.rotation.y = PI - 0.75; box(ch, 0.8, 0.13, 0.7, matte(0x3f5a78), 0, 0.74, -0.04, 0.05); box(ch, 0.76, 0.75, 0.12, matte(0x3f5a78), 0, 1.3, -0.45, 0.07); cyl(ch, 0.06, 0.06, 0.62, metal(), 0, 0.38, -0.05, 16); for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; line(ch, [0, 0.09, -0.05], [0.38 * cos(a), 0.06, -0.05 + 0.38 * sin(a)], metal(0x50585e), 0.04); ball(ch, 0.38 * cos(a), 0.05, -0.05 + 0.38 * sin(a), 0.06, 0.05, 0.06, matte(0x26282b)); }
  book(p, 1.95, 1.31, 0.2); flowerPot(p, 1.95, 1.3, -0.55, 0.55, 2);
  return { screen: [0.55, 2.4, -0.4], keyboard: [0.3, 1.4, 0.35] };
}

// ── 여는 그림: 비 갠 하천 옆 도시의 빗물 저류 공원
function skyTex() {
  return tex(1200, 1250, (c, W, H2) => {
    const g = c.createLinearGradient(0, 0, 0, H2 * 0.45); g.addColorStop(0, '#6fa9d8'); g.addColorStop(1, '#d9ecf6'); c.fillStyle = g; c.fillRect(0, 0, W, H2);
    c.lineWidth = 11; ['#e8837a', '#eeb06a', '#efdc79', '#94cf8c', '#7fb6dd', '#8f93d0'].forEach((col, i) => { c.strokeStyle = col; c.globalAlpha = 0.34; c.beginPath(); c.arc(W * 0.3, 640, 540 - i * 11, PI * 1.05, PI * 1.95); c.stroke(); }); c.globalAlpha = 1;
    const puff = (x, y, s, col) => { for (let i = 0; i < 70; i++) { const dx = (seed(i * 3 + x) - 0.5) * s * 3.4, dy = (seed(i * 5 + y) - 0.5) * s * 0.9 - (1 - abs(dx) / (s * 1.7)) * s * 0.45, r = s * (0.22 + 0.42 * seed(i + x + y)) * (1 - abs(dx) / (s * 3)); const q = c.createRadialGradient(x + dx, y + dy - r * 0.3, r * 0.1, x + dx, y + dy, r); q.addColorStop(0, col); q.addColorStop(0.75, col); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.beginPath(); c.arc(x + dx, y + dy, r, 0, 7); c.fill(); } };
    puff(150, 120, 100, 'rgba(255,255,255,0.92)'); puff(960, 90, 120, 'rgba(244,248,252,0.92)'); puff(640, 215, 70, 'rgba(255,255,255,0.8)'); puff(1110, 290, 66, 'rgba(190,206,222,0.75)');
  });
}
function block(p, x, z, w, h, d, wall, roof, seedK) {
  const g = grp(p, x, 0, z); box(g, w, h, d, matte(wall), 0, h / 2, 0, 0.04); box(g, w + 0.12, 0.14, d + 0.12, matte(roof), 0, h + 0.07, 0, 0.03); box(g, w * 0.3, 0.22, d * 0.4, matte(0xb9b4aa), w * 0.22, h + 0.24, -d * 0.1, 0.03);
  const nx = Math.max(2, Math.round(w / 0.38)), ny = Math.floor((h - 0.35) / 0.42); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const wx = -w / 2 + (i + 0.5) * w / nx, wy = 0.5 + j * 0.42; box(g, w / nx * 0.62, 0.24, 0.02, paint(seed(i * 7 + j * 3 + seedK) > 0.78 ? 0xf6e2a4 : 0x7397b4, { roughness: 0.1, metalness: 0.2 }), wx, wy, d / 2 + 0.008, 0.004); box(g, w / nx * 0.72, 0.035, 0.07, matte(0xf1ede2), wx, wy - 0.14, d / 2 + 0.02, 0.006); }
  box(g, 0.4, 0.4, 0.05, matte(0x5a4a3c), 0, 0.2, d / 2 + 0.01, 0.01); box(g, 0.62, 0.06, 0.25, matte(roof), 0, 0.46, d / 2 + 0.11, 0.015);
}
export function evacSign(p, x, y, z, turn = 0) {
  const g = grp(p, x, y, z); g.rotation.y = turn; const t = tex(400, 400, (c) => {
    c.fillStyle = '#12865a'; c.fillRect(0, 0, 400, 400); c.strokeStyle = '#ffffff'; c.lineWidth = 12; c.strokeRect(20, 20, 360, 360); c.fillStyle = '#ffffff'; c.fillRect(268, 78, 70, 250); c.fillStyle = '#12865a'; c.fillRect(286, 96, 34, 214);
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(208, 108, 34, 0, 7); c.fill(); c.strokeStyle = '#ffffff'; c.lineCap = 'round'; c.lineJoin = 'round';
    const L = (pts, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(...pts[0]); pts.slice(1).forEach(q => c.lineTo(...q)); c.stroke(); };
    L([[180, 160], [146, 238]], 46); L([[178, 166], [126, 170], [100, 214]], 24); L([[186, 170], [228, 210], [266, 196]], 24); L([[148, 236], [202, 276], [186, 336]], 30); L([[146, 236], [118, 296], [58, 316]], 30);
  });
  cyl(g, 0.055, 0.065, 1.5, metal(0x8d969d), 0, 0.75, 0, 20); cyl(g, 0.16, 0.19, 0.07, matte(0x6b6f73), 0, 0.035, 0, 32); box(g, 1.0, 1.0, 0.09, matte(0x0f6e4a), 0, 1.95, 0, 0.03); mesh(g, new THREE.PlaneGeometry(0.93, 0.93), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), 0, 1.95, 0.05);
}
export function openCity(p) {
  p.parent.background = skyTex();
  const zc = -0.5, park = (x, z) => Math.hypot((x + 1.0) / 3.7, (z - 2.0) / 2.15);
  const hw = (x, z) => {
    const r = park(x, z); let y = 0;
    if (r < 1) y = r > 0.82 ? -0.24 : r > 0.66 ? -0.48 : r > 0.5 ? -0.72 : -0.9;
    const sz = abs(z - (-2.9 + 0.22 * sin(x * 0.45))); if (sz < 1.25) y = min(y, mix(-0.95, 0.0, ss(0.6, 1.25, sz)));
    return y;
  };
  const h = (x, z) => hw(x, z + zc);
  const g = grp(p, 0, 0, zc);
  land(g, { w: 19, d: 21, n: 340, h: (x, z) => (park(x, z + zc) < 1.03 ? -1.05 : h(x, z)), base: -1.6,
    color: (x, z, y, sl) => { const wz = z + zc, r = park(x, wz), sz = abs(wz - (-2.9 + 0.22 * sin(x * 0.45))); if (sz < 1.05) return y < -0.5 ? 0x8a7a58 : 0x6f9a48; if (r < 1.03) return 0x8f8a68; if (r < 1.12) return 0xd9cfb2; if (wz > 4.55) return wz > 4.75 ? 0xc9c2ae : 0x9a948a; if (wz < -5.0 && wz > -5.9) return 0x767a80; if (wz < -5.9) return 0xc4bfae; return 0x84ad54; },
    water: (x, z) => { const wz = z + zc, sz = abs(wz - (-2.9 + 0.22 * sin(x * 0.45))); if (sz < 1.2) return -0.3; if (park(x, wz) < 0.662) return -0.66; return -10; },
    wcolor: (x, z, dep) => (z + zc < -1.4 ? new THREE.Color(0x7f9c96).lerp(new THREE.Color(0xb6cfd4), 0.35 * ss(0.55, 0.8, noise(x * 1.6, z * 7))) : new THREE.Color(0x74aec4).lerp(new THREE.Color(0xd4ecf4), 0.5 * ss(0.55, 0.8, noise(x * 1.8 + z, z * 6)))) });
  // 저류 공원의 둥근 계단: 매끈한 타원 고리(단)와 벽
  const oval = (geo, col, y) => { const m = matte(col).clone(); m.side = THREE.DoubleSide; const o = new THREE.Mesh(geo, m); o.scale.set(3.7, 1, 2.15); o.position.set(-1.0, y, 2.0); o.receiveShadow = true; p.add(o); };
  const flat = (a, b, col, y) => oval(new THREE.RingGeometry(a, b, 160).rotateX(-PI / 2), col, y);
  for (const [a, b, col, y] of [[0.992, 1.12, 0xd9cfb2, 0.006], [0.82, 1.0, 0xcabf9f, -0.24], [0.66, 0.82, 0x86b052, -0.48], [0.5, 0.66, 0xcabf9f, -0.72], [0.001, 0.5, 0x8f8a68, -0.9]]) flat(a, b, col, y);
  for (const [r, y] of [[1.0, -0.12], [0.82, -0.36], [0.66, -0.6], [0.5, -0.81]]) oval(new THREE.CylinderGeometry(r, r, y === -0.81 ? 0.18 : 0.24, 160, 1, true), 0xa3977a, y);
  // 저류 공원: 계단, 나무 데크, 갈대, 돌
  for (let i = 0; i < 4; i++) box(p, 1.25, 0.24, 0.3, matte(0xd8d2c2), -3.0, -0.12 - i * 0.22, 3.98 - i * 0.29, 0.03);
  const deck = grp(p, 0.55, -0.56, 2.15); deck.rotation.y = -0.2; box(deck, 2.1, 0.09, 0.75, matte(0xa8723f), 0, 0, 0, 0.02); for (let i = 0; i < 12; i++) box(deck, 0.015, 0.005, 0.75, matte(0x6b4526), -1.0 + i * 0.18, 0.048, 0, 0.001); for (const a of [-0.95, 0, 0.95]) for (const b of [-0.33, 0.33]) { cyl(deck, 0.04, 0.04, 0.5, matte(0x8a5a30), a, 0.17, b, 12); cyl(deck, 0.05, 0.05, 0.3, matte(0x6b4526), a, -0.18, b, 12); } for (const b of [-0.33, 0.33]) line(deck, [-0.95, 0.4, b], [0.95, 0.4, b], matte(0x8a5a30), 0.03);
  grass(p, [-3.6, -1.6, 0.8, 2.6], { n: 700, h: (x, z) => h(x, z - zc), skip: (x, z) => { const r = park(x, z); return r > 0.62 || r < 0.4; }, size: 0.34, cols: [0x6f8f3f, 0x86a04a, 0x9aae55] });
  grass(p, [-0.5, 1.8, 0.2, 1.3], { n: 320, h: (x, z) => h(x, z - zc), skip: (x, z) => park(x, z) > 0.64, size: 0.36, cols: [0x6f8f3f, 0x86a04a, 0x9aae55] });
  for (let i = 0; i < 9; i++) { const x = -2.6 + 1.6 * seed(i * 3), z = 1.3 + 1.6 * seed(i * 5 + 1); if (park(x, z) < 0.6) cyl(p, 0.012, 0.012, 0.4, matte(0x6b4a2f), x, -0.55, z, 8); }
  for (let i = 0; i < 40; i++) { const a = i * 2 * PI / 40, x = -1.0 + 3.78 * cos(a), z = 2.0 + 2.2 * sin(a); if ((x > -3.7 && x < -2.3 && z > 3) || (abs(x + 1.2) < 0.45 && z > 3.5)) continue; pebble(p, x, 0.03, z, 0.07 + 0.05 * seed(i), [0xbdb5a2, 0xa59e8e, 0xcfc8b4][i % 3]); }
  // 공원 둘레 나무와 풀, 벤치
  grass(p, [-6.6, 6.6, -1.6, 4.5], { n: 3800, skip: (x, z) => park(x, z) < 1.14 || abs(z - (-2.9 + 0.22 * sin(x * 0.45))) < 0.75, size: 0.13, h: (x, z) => h(x, z - zc) });
  tree(p, -4.95, 0, 0.3, 1.5); tree(p, -5.2, 0, 3.3, 1.15, 1); tree(p, 4.9, 0, -0.5, 1.45); tree(p, 3.55, 0, -1.1, 1.0, 1); tree(p, -3.6, 0, -1.2, 1.1);
  const bench = grp(p, 3.55, 0, 1.3); bench.rotation.y = -0.7; for (const k of [-0.5, 0.5]) box(bench, 0.09, 0.45, 0.45, metal(0x50585e), k, 0.22, 0, 0.02); box(bench, 1.35, 0.08, 0.5, matte(0xa8723f), 0, 0.47, 0, 0.02); box(bench, 1.35, 0.3, 0.07, matte(0xa8723f), 0, 0.77, -0.25, 0.02);
  // 앞 산책로: 물웅덩이, 사람, 대피 표지판
  puddle(p, -0.6, 5.55, 0.95, 0.4, 0xa9d0e4, 0.012); puddle(p, 2.3, 6.4, 0.6, 0.27, 0xa9d0e4, 0.012); puddle(p, -3.9, 6.1, 0.7, 0.3, 0xa9d0e4, 0.012);
  child(p, 1.05, 5.45, { turn: -1.15, shirt: 0xf0bb2a, hands: [[-0.55, 1.25, 0.2], [0.55, 1.45, 0.1]] });
  person(p, 2.15, 5.3, { turn: -1.2, shirt: 0x7b3446, hairStyle: 'bob', s: 1.08, hands: [[-0.45, 1.3, 0.55], [0.45, 1.05, 0.15]] });
  box(p, 0.62, 0.05, 0.95, matte(0x8d877c), -1.2, 0.0, 4.25, 0.015); for (const k of [-0.34, 0.34]) box(p, 0.09, 0.12, 0.98, matte(0xd8d2c2), -1.2 + k, 0.04, 4.25, 0.02); for (let i = 0; i < 7; i++) box(p, 0.5, 0.05, 0.035, metal(0x6c747b), -1.2, 0.06, 4.56 + i * 0.075, 0.008); tube(p, [[-1.2, 0.07, 4.6], [-1.2, 0.05, 3.9], [-1.2, -0.3, 3.55], [-1.2, -0.72, 3.0]], 0.1, water(0x9fd0e2, 0.85), { n: 40 });
  evacSign(p, 3.55, 0, 4.95, -0.18);
  // 하천 둔치와 다리
  for (let i = 0; i < 34; i++) { const x = -6.8 + 13.6 * seed(i * 3 + 2), k = i % 2 ? 1 : -1; pebble(p, x, -0.24, -2.9 + 0.22 * sin(x * 0.45) + k * (0.85 + 0.08 * seed(i)), 0.09 + 0.08 * seed(i + 1), 0xa9a293); }
  const br = grp(p, 2.2, 0, -2.75); br.rotation.y = 0.62; N(17, i => { const t = (i - 8) / 8, y = 0.14 + 0.42 * (1 - t * t), b = box(br, 1.0, 0.11, 0.225, matte(i % 2 ? 0xb9834d : 0xa8723f), 0, y, t * 1.75, 0.012); b.rotation.x = Math.atan(0.48 * t); }); for (const k of [-0.52, 0.52]) { const top = [], mid = []; N(9, i => { const t = (i - 4) / 4, y = 0.16 + 0.42 * (1 - t * t), z = t * 1.75; line(br, [k, y, z], [k, y + 0.5, z], matte(0x6b4526), 0.045); top.push([k, y + 0.52, z]); mid.push([k, y + 0.26, z]); }); tube(br, top, 0.06, matte(0x6b4526), { curve: 'catmullrom', n: 60 }); tube(br, mid, 0.032, matte(0x8a5a30), { curve: 'catmullrom', n: 60 }); }
  // 길, 도시
  for (let i = 0; i < 16; i++) box(p, 0.42, 0.012, 0.06, matte(0xf1e6b8), -6.4 + i * 0.85, 0.008, -5.45, 0.002);
  const cg = grp(p, -1.9, 0.01, -5.3); const c1 = box(cg, 0.9, 0.3, 0.45, paint(0x2f7aa8), 0, 0.26, 0, 0.12); box(cg, 0.48, 0.24, 0.42, paint(0x9fc4d8, { metalness: 0.3 }), -0.04, 0.5, 0, 0.09); for (const a of [-0.28, 0.28]) for (const k of [-0.22, 0.22]) torus(cg, 0.09, 0.045, matte(0x222427), a, 0.12, k);
  block(p, -5.1, -7.3, 1.7, 3.6, 1.2, 0xf0e2c6, 0xa8543a, 1); block(p, -2.9, -8.6, 1.5, 4.8, 1.2, 0xe6e9ea, 0x6b7a86, 2); block(p, -0.7, -7.1, 1.8, 2.5, 1.2, 0xe8c9a8, 0x2f6b4a, 3); block(p, 1.55, -8.4, 1.6, 4.1, 1.2, 0xdfe7df, 0x7b3446, 4); block(p, 3.7, -7.0, 1.5, 3.0, 1.2, 0xf4e6cd, 0x3f5a78, 5); block(p, 5.7, -8.2, 1.6, 4.4, 1.2, 0xeadfd2, 0x8a6a48, 6);
  houseW(p, -3.6, -6.3, { s: 0.8, turn: 0.15 }); houseW(p, 2.55, -6.2, { s: 0.75, roof: 0x4a6a8a, turn: -0.2 });
  for (let i = 0; i < 15; i++) tree(p, -6.6 + i * 0.95, 0, -4.5 - 0.25 * seed(i), 0.45 + 0.22 * seed(i + 3), i % 4 === 1 ? 1 : 0);
  for (let i = 0; i < 9; i++) tree(p, -6.2 + i * 1.6 + 0.5 * seed(i), 0, -9.9, 1.0 + 0.5 * seed(i + 2), i % 2);
  for (const [x, rx, ry, c] of [[-5.6, 4.0, 2.4, 0x7fa27a], [-0.4, 4.6, 1.9, 0x93b39a], [4.9, 4.2, 2.7, 0x6f9674]]) { const geo = new THREE.SphereGeometry(1, 64, 40, 0, 2 * PI, 0, H), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), k = 1 + 0.14 * fbm(X * 3 + x, Z * 3 + Y * 2); a.setXYZ(i, X * rx * k, Y * ry * k, Z * 1.1 * k); } geo.computeVertexNormals(); quiet(mesh(p, geo, matte(c, { roughness: 1 }), x, -0.05, -10.6)); }
  return { park: [-1.0, -0.5, 2.0], inlet: [-1.2, 0.1, 4.7], water: [-1.6, -0.62, 2.4], stream: [-3.4, -0.3, -2.9], sign: [3.55, 2.2, 5.0], city: [-2.9, 4.6, -8.0], bridge: [2.2, 0.5, -2.2] };
}
