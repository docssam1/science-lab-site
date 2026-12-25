// 중등 2-2 3단원 「전기와 자기」 부품: 마찰 전기 물건, 검전기, 회로와 계기, 물 흐름 모형, 자기 장치, 가전제품.
// 글자(N, S, +, −)와 화살표는 굽지 않고 자리만 돌려준다.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, tube, line, paint, matte, metal, glass, lathe, clip, compass, COL } from './parts.js';
import { cell, holder, croc, wire, link, bare, socket, knife, glow, bolt, winding, enamel, chains, pile, RED, BLACK, COPPER, BRASS, BASE } from './parts-s62-u03.js';
import { roundedBoxGeometry } from '../../scenes/_kit.js';
import { tree, grass } from './parts-land.js';

const PI = Math.PI, H = PI / 2, { sin, cos, hypot, sqrt, abs, min, max } = Math;
const V = (a) => new THREE.Vector3(...a);
export const rnd = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const ball = (p, x, y, z, rx, ry, rz, m, seg = 32) => { const o = mesh(p, new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7)), m, x, y, z); o.scale.set(rx, ry, rz); return o; };
export const quiet = o => { o.userData.noShadow = true; return o; };
const basic = (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
export const wood = (p, w, d, y = 0, x = 0, z = 0, c = 0xd9a766) => box(p, w, 0.2, d, matte(c, { roughness: 0.65 }), x, y - 0.1, z, 0.05);
const extrude = (p, pts, depth, mat, x = 0, y = 0, z = 0, bevel = 0.04) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(q => s.lineTo(...q)); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 40 }); g.translate(0, 0, -depth / 2); return mesh(p, g, mat, x, y, z); };
const rrect = (p, w, h, r, depth, mat, x, y, z, bevel = 0.04) => { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 24 }); g.translate(0, 0, -depth / 2); return mesh(p, g, mat, x, y, z); };
const along = (m, a, b) => { m.position.copy(V(a).add(V(b)).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(b).sub(V(a)).normalize()); return m; };
const stick = (p, a, b, r, mat, n = 40) => along(cyl(p, r, r, V(a).distanceTo(V(b)), mat, 0, 0, 0, n), a, b);

// ── 막대. a에서 b까지, 양 끝은 둥글다
export function plasticRod(p, a, b, r = 0.14, color = 0x2f7fc1) {
  const m = paint(color, { roughness: 0.18, clearcoat: 1 }); stick(p, a, b, r, m); ball(p, ...a, r, r, r, m); ball(p, ...b, r, r, r, m);
}
export function glassRod(p, a, b, r = 0.14) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0x6fbfdc, roughness: 0.03, transparent: true, opacity: 0.78, clearcoat: 1, depthWrite: false });
  stick(p, a, b, r, m); ball(p, ...a, r, r, r, m); ball(p, ...b, r, r, r, m);
  stick(p, a, b, r * 0.25, basic(0xf4feff, { transparent: true, opacity: 0.7 }));
}

// 털 다발: pts = [[위치, 방향]]
function hairs(p, list, len, cols, w = 0.016) {
  const g = new THREE.ConeGeometry(w, 1, 4, 3); g.translate(0, 0.5, 0); const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const t = a.getY(i); a.setX(i, a.getX(i) + 0.28 * t * t); } g.computeVertexNormals();
  const im = new THREE.InstancedMesh(g, matte(0xffffff, { roughness: 0.75 }), list.length), o = new THREE.Object3D(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
  list.forEach(([q, d], i) => { o.position.set(...q); o.quaternion.setFromUnitVectors(up, V(d).normalize()); o.rotateY(rnd(i * 3.1) * 6.3); const L = len * (0.6 + 0.7 * rnd(i)); o.scale.set(1, L, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(cols[Math.floor(rnd(i * 7.7) * cols.length)])); });
  p.add(im); return im;
}
const FUR = [0x9a6a3c, 0xb4834e, 0x7d5230, 0xc79a63, 0x8b5d36];
// 털가죽: 가장자리가 들쭉날쭉한 가죽 위에 털
export function pelt(p, x, z, w = 3.2, d = 2.2) {
  const g = grp(p, x, 0, z), edge = a => 1 + 0.09 * sin(a * 3 + 1) + 0.07 * sin(a * 7) + 0.05 * sin(a * 13 + 2);
  const s = new THREE.Shape(); N(91, i => { const a = i / 90 * 2 * PI, k = edge(a), q = [cos(a) * w / 2 * k, sin(a) * d / 2 * k]; i ? s.lineTo(...q) : s.moveTo(...q); });
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4 }); geo.rotateX(-H); mesh(g, geo, matte(0x8d5f37, { roughness: 0.95 }), 0, 0.06, 0);
  hairs(g, N(5200, i => { const a = i * 2.39996, r = sqrt((i + 0.5) / 5200), k = edge(a) * r, q = [cos(a) * w / 2 * k, 0.15, -sin(a) * d / 2 * k]; return [q, [0.75 + 0.3 * sin(q[2] * 2), 0.55 + 0.25 * rnd(i), 0.35 * sin(q[0] * 2.3 + q[2])]]; }), 0.27, FUR);
  return g;
}
// 털가죽으로 막대를 감싸 쥔 모양(막대는 x축)
export function furSleeve(p, x, y, z, { len = 1.5, r = 0.36 } = {}) {
  const g = grp(p, x, y, z), prof = [[0.17, -len / 2], [r * 0.8, -len / 2 + 0.04], [r, -len / 2 + 0.2], [r * 1.08, 0], [r, len / 2 - 0.2], [r * 0.8, len / 2 - 0.04], [0.17, len / 2]];
  const m = lathe(g, prof, matte(0x8d5f37, { side: THREE.DoubleSide }), 0, 0, 0, 64); m.rotation.z = -H;
  hairs(g, N(3600, i => { const t = (i + 0.5) / 3600 - 0.5, a = i * 2.39996, rr = r * (1.04 - 0.18 * (2 * t) ** 6); return [[t * len, rr * cos(a), rr * sin(a)], [0.9 * (t < 0 ? -0.7 : 0.7), cos(a) * 0.7, sin(a) * 0.7]]; }), 0.22, FUR);
  return g;
}
// 명주 헝겊: 주름이 잡히고 가장자리에 올이 풀린 천
export function silk(p, x, z, { w = 3.0, d = 2.2, color = 0xe6cb8e } = {}) {
  const g = grp(p, x, 0, z), geo = new THREE.PlaneGeometry(w, d, 120, 90); geo.rotateX(-H); const a = geo.attributes.position;
  const hAt = (u, v) => 0.34 + 0.24 * sin(u * 3.4 + v * 1.8) * cos(v * 1.1) + 0.12 * sin(u * 6.3 - v * 4.2 + 1) + 0.04 * sin(v * 11 + u * 3);
  for (let i = 0; i < a.count; i++) { const u = a.getX(i), v = a.getZ(i), e = min(1, min(w / 2 - abs(u), d / 2 - abs(v)) * 2.2); a.setY(i, max(0.015, hAt(u, v) * (0.35 + 0.65 * e))); }
  geo.computeVertexNormals(); mesh(g, geo, new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, sheen: 1, sheenColor: 0xffffff, side: THREE.DoubleSide }));
  const fr = matte(0xd9c79c);
  for (const s of [-1, 1]) for (let i = 0; i < 70; i++) { const v = -d / 2 + d * (i + 0.5) / 70; line(g, [s * w / 2, 0.02, v], [s * (w / 2 + 0.1 + 0.05 * rnd(i)), 0.012, v + 0.04 * (rnd(i + s) - 0.5)], fr, 0.007); }
  return { top: hAt };
}

// ── 고무풍선. 원점은 매듭
export function balloon(p, x, y, z, color, { s = 1, tilt = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = tilt; g.scale.setScalar(s);
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.46, clearcoat: 0.35, clearcoatRoughness: 0.55 });
  lathe(g, [[0.001, 0.06], [0.07, 0.08], [0.2, 0.17], [0.45, 0.4], [0.68, 0.7], [0.8, 1.04], [0.81, 1.38], [0.69, 1.72], [0.46, 1.96], [0.22, 2.08], [0.001, 2.12]], m, 0, 0, 0, 96);
  lathe(g, [[0.001, -0.05], [0.09, -0.04], [0.05, 0.02], [0.045, 0.06], [0.08, 0.09]], m, 0, 0, 0, 32); torus(g, 0.055, 0.022, m, 0, 0.03, 0).rotation.x = H;
  const hl = quiet(ball(g, -0.36, 1.55, 0.62, 0.09, 0.2, 0.04, basic(0xffffff, { transparent: true, opacity: 0.55 }))); hl.rotation.z = 0.5;
  const up = k => [x - sin(tilt) * k * s, y + cos(tilt) * k * s, z];
  return { knot: [x, y, z], center: up(1.15), top: up(2.12) };
}
// 가로대가 있는 스탠드(두 다리). 원점은 바닥 가운데
export function frame(p, w, h, { z = 0 } = {}) {
  const dark = paint(COL.dark), m = metal(0xb9c2cc);
  for (const s of [-1, 1]) { box(p, 0.7, 0.16, 1.5, dark, s * w / 2, 0.08, z, 0.06); cyl(p, 0.065, 0.065, h, m, s * w / 2, h / 2 + 0.1, z); box(p, 0.26, 0.26, 0.26, dark, s * w / 2, h + 0.06, z, 0.05); cyl(p, 0.05, 0.05, 0.18, m, s * w / 2, h + 0.06, z + 0.2, 16).rotation.x = H; }
  stick(p, [-w / 2 - 0.3, h + 0.06, z], [w / 2 + 0.3, h + 0.06, z], 0.055, m);
}
export function hungBalloons(p, ang, colors = [0xe0483d, 0x2f7fc1]) {
  const h = 4.6, L = 2.0, out = {};
  frame(p, 5.2, h);
  [-1, 1].forEach((s, i) => {
    const px = s * 0.95, q = s * ang, kx = px + sin(q) * L, ky = h + 0.06 - cos(q) * L;
    torus(p, 0.075, 0.018, metal(), px, h + 0.06, 0).rotation.y = H;
    const b = balloon(p, kx + sin(q) * 2.12 * 0.9, ky - cos(q) * 2.12 * 0.9, 0, colors[i], { s: 0.9, tilt: q });
    line(p, [px, h + 0.06, 0], b.top, matte(0x4a4038), 0.012);
    out[i ? 'B' : 'A'] = b.center; out[i ? 'hookB' : 'hookA'] = [px, h + 0.06, 0];
  });
  return out;
}

// ── 검전기. open: 금속박 한 장이 세로에서 벌어진 각(라디안)
export function electroscope(p, x, z, { open = 0 } = {}) {
  const g = grp(p, x, 0, z);
  box(g, 2.9, 0.22, 2.3, matte(0xa8723f, { roughness: 0.6 }), 0, 0.11, 0, 0.07);
  const jar = [[0.001, 0.25], [1.05, 0.25], [1.19, 0.34], [1.22, 0.55], [1.22, 2.05], [1.14, 2.4], [0.86, 2.68], [0.56, 2.86], [0.5, 3.0], [0.5, 3.18]];
  const gm = new THREE.MeshPhysicalMaterial({ color: 0xd4eef5, roughness: 0.04, transparent: true, opacity: 0.13, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  const j = quiet(lathe(g, jar, gm, 0, 0, 0, 96)); j.renderOrder = 6;
  const edge = glass(0x9fd0e0, 0.6);
  for (const [r, y] of [[0.52, 3.19], [1.19, 0.34], [1.22, 2.05]]) { const t = quiet(torus(g, r, y > 3 ? 0.04 : 0.014, edge, 0, y, 0)); t.rotation.x = H; t.renderOrder = 7; }
  for (const s of [-1, 1]) { const hl = quiet(stick(g, [s * 1.06, 0.55, 0.62], [s * 1.06, 2.0, 0.62], s < 0 ? 0.035 : 0.015, basic(0xffffff, { transparent: true, opacity: 0.6 }), 12)); hl.renderOrder = 8; }
  const rub = matte(0x2d3035, { roughness: 0.85 });
  lathe(g, [[0.001, 2.92], [0.44, 2.92], [0.47, 3.1], [0.6, 3.2], [0.62, 3.46], [0.56, 3.52], [0.001, 3.52]], rub, 0, 0, 0, 64);
  const br = metal(0xd0a552, { roughness: 0.3 });
  cyl(g, 0.075, 0.075, 2.5, br, 0, 2.77, 0, 32);
  cyl(g, 0.15, 0.15, 0.12, br, 0, 3.58, 0, 32);
  lathe(g, [[0.001, 4.0], [0.82, 4.0], [0.9, 4.04], [0.9, 4.13], [0.82, 4.18], [0.001, 4.18]], metal(0xc4ccd6, { roughness: 0.24 }), 0, 0, 0, 96);
  box(g, 0.34, 0.1, 0.14, br, 0, 1.55, 0, 0.025);
  const L = 1.02, W = 0.3, hinge = 1.53, out = {};
  for (const s of [-1, 1]) {
    const lf = grp(g, s * 0.085, hinge, 0); lf.rotation.z = s * open;
    const geo = new THREE.PlaneGeometry(W, L, 8, 24); geo.translate(0, -L / 2, 0); const a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) a.setZ(i, 0.004 * sin(a.getY(i) * 21 + a.getX(i) * 13 * s) + 0.003 * sin(a.getX(i) * 37 + a.getY(i) * 7));
    geo.computeVertexNormals(); geo.rotateY(-s * 0.55);
    mesh(lf, geo, new THREE.MeshStandardMaterial({ color: 0xe9c46a, metalness: 0.62, roughness: 0.3, side: THREE.DoubleSide }));
    out[s < 0 ? 'leafL' : 'leafR'] = [x + s * (0.085 + sin(open) * L * 0.6), hinge - cos(open) * L * 0.6, z];
    out[s < 0 ? 'tipL' : 'tipR'] = [x + s * (0.085 + sin(open) * L), hinge - cos(open) * L, z];
  }
  return { ...out, plate: [x, 4.18, z], plateL: [x - 0.88, 4.1, z], plateR: [x + 0.88, 4.1, z], rod: [x, 2.3, z], cork: [x - 0.6, 3.34, z], jar: [x - 1.2, 1.3, z], hinge: [x, hinge, z] };
}

// ── 절연 받침: 투명 아크릴 기둥과 검은 밑판
export function insulStand(p, x, z, h) {
  const g = grp(p, x, 0, z), dark = paint(0x2b313a);
  lathe(g, [[0.001, 0], [0.62, 0], [0.66, 0.06], [0.62, 0.14], [0.3, 0.2], [0.2, 0.34], [0.001, 0.34]], dark, 0, 0, 0, 64);
  const ac = new THREE.MeshPhysicalMaterial({ color: 0xd6eef5, roughness: 0.05, transparent: true, opacity: 0.5, clearcoat: 1, depthWrite: false });
  cyl(g, 0.13, 0.13, h - 0.34, ac, 0, 0.34 + (h - 0.34) / 2, 0, 32);
  for (const k of [-1, 1]) quiet(stick(g, [k * 0.1, 0.4, 0.09], [k * 0.1, h - 0.1, 0.09], 0.012, basic(0xffffff, { transparent: true, opacity: 0.7 }), 8));
  cyl(g, 0.19, 0.16, 0.14, dark, 0, h, 0, 32);
}
export function metalBar(p) {
  const h = 2.0, y = h + 0.38, L = 4.6, r = 0.34, m = metal(0xc3ccd6, { roughness: 0.28 });
  for (const s of [-1, 1]) insulStand(p, s * 1.3, 0, h);
  const c = lathe(p, [[0.001, -L / 2], [r * 0.6, -L / 2], [r * 0.92, -L / 2 + 0.06], [r, -L / 2 + 0.18], [r, 0], [r, L / 2 - 0.18], [r * 0.92, L / 2 - 0.06], [r * 0.6, L / 2], [0.001, L / 2]], m, 0, y, 0, 72); c.rotation.z = -H;
  return { A: [-L / 2, y, 0], B: [L / 2, y, 0], mid: [0, y, 0], top: [0, y + r, 0], bottom: [0, y - r, 0] };
}
export function metalSpheres(p, gap) {
  const r = 0.85, h = 1.9, y = h + 0.07 + r, m = metal(0xc3ccd6, { roughness: 0.52, metalness: 0.75 }), out = {};
  for (const s of [-1, 1]) { const x = s * (r + gap / 2); insulStand(p, x, 0, h); mesh(p, new THREE.SphereGeometry(r, 96, 64), m, x, y, 0); cyl(p, 0.2, 0.24, 0.1, m, x, y - r + 0.03, 0, 32); out[s < 0 ? 'A' : 'B'] = [x, y, 0]; }
  return { ...out, touch: [0, y, 0] };
}
// 옆으로 누운 알루미늄 캔(굴러갈 수 있다). 축은 z
export function canLying(p, x, z) {
  const g = grp(p, x, 0.6, z), R = 0.6, q = grp(g); q.rotation.x = H; q.rotation.y = 0.2;
  lathe(q, [[0.001, -1.0], [0.42, -1.0], [0.48, -1.09], [0.54, -1.04], [0.6, -0.92]], metal(0xdfe4ea), 0, 0, 0);
  lathe(q, [[0.6, -0.92], [0.6, 0.92]], paint(0x2f8a63, { metalness: 0.35, roughness: 0.28 }), 0, 0, 0);
  lathe(q, [[0.601, -0.2], [0.601, 0.28]], paint(0xf4f1e8, { metalness: 0.2 }), 0, 0, 0);
  lathe(q, [[0.6, 0.92], [0.49, 1.07], [0.5, 1.11], [0.46, 1.12], [0.44, 1.05], [0.001, 1.05]], metal(0xe3e8ed, { side: THREE.DoubleSide }), 0, 0, 0);
  const t = torus(q, 0.13, 0.035, metal(0xb8c1ca), 0, 1.09, 0.12); t.rotation.x = H; t.scale.y = 1.35;
  return { center: [x, 0.6, z], right: [x + R, 0.6, z], left: [x - R, 0.6, z] };
}
export function paperBits(p, cx, cz, n = 70) {
  const cs = [0xe0483d, 0x2f7fc1, 0xf3bd3a, 0x2f9e6e, 0xef8434, 0x8a5fbf];
  N(n, i => { const a = i * 2.4, r = 1.25 * sqrt((i + 0.5) / n), m = paper(p, cx + cos(a) * r, 0.015 + 0.004 * (i % 6), cz + sin(a) * r * 0.55, cs[i % 6], i); return m; });
}
export function paper(p, x, y, z, color, i, tilt = [0, 0]) {
  const s = new THREE.Shape(), k = 3 + (i % 2); N(k, j => { const a = j / k * 2 * PI + rnd(i + j) * 0.8, r = 0.09 + 0.06 * rnd(i * 3 + j); j ? s.lineTo(cos(a) * r, sin(a) * r) : s.moveTo(cos(a) * r, sin(a) * r); });
  const g = new THREE.ShapeGeometry(s); g.rotateX(-H); const m = mesh(p, g, matte(color, { side: THREE.DoubleSide, roughness: 0.9 }), x, y, z); m.rotation.set(tilt[0], rnd(i) * 6.3, tilt[1]); return m;
}

// ── 꼬마전구와 소켓. lv 0 꺼짐, 1 어둡게, 2 밝게
export function lamp(p, x, z, lv = 0) {
  const g = grp(p, x, 0, z), m = paint(BASE, { roughness: 0.4 });
  box(g, 1.6, 0.2, 1.05, m, 0, 0.1, 0, 0.07); cyl(g, 0.34, 0.38, 0.22, m, 0, 0.3, 0);
  lathe(g, [[0.25, 0.38], [0.29, 0.4], [0.29, 0.64], [0.25, 0.66]], metal(0xbfc7d0, { side: THREE.DoubleSide }), 0, 0, 0, 48);
  for (const k of [-1, 1]) { box(g, 0.34, 0.05, 0.22, metal(BRASS), k * 0.56, 0.225, 0, 0.012); box(g, 0.3, 0.04, 0.12, metal(BRASS), k * 0.37, 0.23, 0, 0.008); cyl(g, 0.085, 0.085, 0.16, metal(BRASS), k * 0.64, 0.32, 0, 24); cyl(g, 0.11, 0.11, 0.06, metal(0xc99c45), k * 0.64, 0.42, 0, 24); box(g, 0.15, 0.015, 0.028, matte(0x6e5524), k * 0.64, 0.455, 0, 0.003); }
  cyl(g, 0.205, 0.205, 0.34, metal(0xcfd6de, { roughness: 0.24 }), 0, 0.6, 0, 48);
  for (let i = 0; i < 4; i++) { const t = torus(g, 0.208, 0.017, metal(0xaab3be), 0, 0.64 + i * 0.045, 0); t.rotation.x = H + 0.09; }
  cyl(g, 0.22, 0.22, 0.05, metal(0xb8c1cb), 0, 0.79, 0, 48);
  const gm = lv === 2 ? new THREE.MeshPhysicalMaterial({ color: 0xfff0a0, emissive: 0xffc928, emissiveIntensity: 0.95, transparent: true, opacity: 0.72, roughness: 0.1, depthWrite: false })
    : lv === 1 ? new THREE.MeshPhysicalMaterial({ color: 0xf6dfb0, emissive: 0xb86a12, emissiveIntensity: 0.28, transparent: true, opacity: 0.42, roughness: 0.1, depthWrite: false })
    : new THREE.MeshPhysicalMaterial({ color: 0xcfe4ee, transparent: true, opacity: 0.3, roughness: 0.06, clearcoat: 1, depthWrite: false });
  const gl = quiet(lathe(g, [[0.2, 0.8], [0.21, 0.9], [0.29, 1.0], [0.42, 1.14], [0.48, 1.32], [0.45, 1.52], [0.34, 1.67], [0.18, 1.76], [0.001, 1.79]], gm, 0, 0, 0, 72)); gl.renderOrder = 4;
  if (lv === 0) { const t = quiet(torus(g, 0.47, 0.008, glass(0x7fb0c8, 0.55), 0, 1.33, 0)); t.renderOrder = 5; }
  const lead = metal(0x565e69);
  for (const k of [-1, 1]) tube(g, [[k * 0.06, 0.8, 0], [k * 0.08, 1.06, 0], [k * 0.17, 1.33, 0]], 0.017, lead);
  cyl(g, 0.06, 0.045, 0.22, glass(0x9fc4d6, 0.6), 0, 0.9, 0, 16);
  const coil = N(121, i => { const t = i / 120, a = t * PI * 16; return [-0.17 + 0.34 * t, 1.33 + cos(a) * 0.045, sin(a) * 0.045]; });
  const fil = tube(g, coil, lv === 2 ? 0.022 : 0.014, lv === 2 ? basic(0xff6a00, { transparent: true, depthTest: false }) : lv === 1 ? basic(0xc2500a) : metal(0x3f464f), { n: 360 });
  const hl = quiet(ball(g, -0.24, 1.5, 0.36, 0.05, 0.12, 0.025, basic(0xffffff, { transparent: true, opacity: 0.85 }))); hl.renderOrder = 6;
  if (lv === 2) { fil.renderOrder = 20; glow(g, 0, 1.33, 0, 2.4); glow(g, 0, 1.33, 0.1, 0.8); }
  if (lv === 1) glow(g, 0, 1.33, 0, 0.75);
  return { left: [x - 0.68, 0.34, z], right: [x + 0.68, 0.34, z], bulb: [x, 1.35, z], base: [x, 0.3, z + 0.5] };
}

// ── 니크롬선 판: 나무판 위 두 단자 사이에 코일 모양 니크롬선
export function nichrome(p, x, z, { len = 2.4, y = 0 } = {}) {
  const g = grp(p, x, y, z), L = len / 2;
  box(g, len + 1.0, 0.18, 0.9, matte(0xe0b27a, { roughness: 0.6 }), 0, 0.09, 0, 0.05);
  for (const s of [-1, 1]) { box(g, 0.34, 0.05, 0.34, metal(BRASS), s * L, 0.205, 0, 0.012); cyl(g, 0.09, 0.09, 0.3, metal(BRASS), s * L, 0.36, 0, 24); cyl(g, 0.15, 0.15, 0.1, paint(s < 0 ? RED : 0x2a2f36), s * L, 0.56, 0, 24); box(g, 0.32, 0.05, 0.22, metal(BRASS), s * (L + 0.26), 0.3, 0, 0.012); }
  const n = 26, pts = N(n * 16 + 1, i => { const t = i / (n * 16), a = t * n * 2 * PI; return [-L + 0.2 + (len - 0.4) * t, 0.4 + 0.085 * sin(a), 0.085 * cos(a)]; });
  tube(g, [[-L, 0.4, 0], [-L + 0.1, 0.4, 0.07], ...pts, [L - 0.1, 0.4, 0.07], [L, 0.4, 0]], 0.019, metal(0x8d8578, { roughness: 0.4 }), { n: n * 30 });
  return { left: [x - L - 0.42, y + 0.32, z], right: [x + L + 0.42, y + 0.32, z], wire: [x, y + 0.49, z], postL: [x - L, y + 0.6, z], postR: [x + L, y + 0.6, z] };
}

// ── 전류계·전압계. 눈금판은 비어 있다. 판은 0.5 rad 뒤로 누워 있어 elev 0.5에서 정면으로 보인다
export const TILT = 0.5;
export function meter(p, x, z, { color = 0x2a3646, s = 1, y = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const body = paint(color, { roughness: 0.4 });
  box(g, 2.9, 0.4, 2.0, body, 0, 0.2, 0.1, 0.09);
  const face = grp(g, 0, 1.38, -0.22); face.rotation.x = -TILT;
  rrect(face, 2.9, 2.15, 0.22, 0.5, body, 0, 0, -0.27, 0.05);
  rrect(face, 2.5, 1.62, 0.12, 0.04, metal(0xc9d1da), 0, 0.14, 0.0, 0.02);
  rrect(face, 2.36, 1.48, 0.08, 0.03, matte(0xfcfaf2, { roughness: 0.9 }), 0, 0.14, 0.045, 0.01);
  for (const sx of [-1.3, 1.3]) for (const sy of [-0.94, 0.94]) { cyl(face, 0.06, 0.06, 0.04, metal(0x9aa4b0), sx, sy, 0.03, 20).rotation.x = H; box(face, 0.075, 0.014, 0.01, matte(0x3a424c), sx, sy, 0.055, 0.002); }
  const PV = -0.42, R = 1.02, A = 0.86;
  mesh(face, new THREE.CircleGeometry(0.12, 40, 0, PI), paint(0x1f252d), 0, PV, 0.09); cyl(face, 0.035, 0.035, 0.05, metal(0xd9b25a), 0, PV + 0.01, 0.11, 20).rotation.x = H;
  cyl(face, 0.07, 0.07, 0.05, metal(0xc9d1da), 0, -0.8, 0.02, 24).rotation.x = H; box(face, 0.09, 0.02, 0.012, matte(0x2a2f36), 0, -0.8, 0.05, 0.002);
  const mk = (px, py) => { const o = new THREE.Object3D(); o.position.set(px, py, 0.1); face.add(o); return o; };
  const out = { pivot: mk(0, PV), zero: mk(-sin(A) * R, PV + cos(A) * R), full: mk(sin(A) * R, PV + cos(A) * R), mid: mk(0, PV + R), unit: mk(0, PV + 0.4) };
  const xs = [-1.0, -0.33, 0.34, 1.01], names = ['plus', 'm1', 'm2', 'm3'], term = {};
  xs.forEach((tx, i) => {
    const c = i ? 0x1f242b : RED;
    cyl(g, 0.19, 0.21, 0.07, metal(0xc9d1da), tx, 0.44, 0.72, 32); cyl(g, 0.085, 0.085, 0.28, metal(BRASS), tx, 0.56, 0.72, 24); cyl(g, 0.15, 0.17, 0.2, paint(c, { roughness: 0.4 }), tx, 0.74, 0.72, 32); cyl(g, 0.07, 0.09, 0.07, paint(c), tx, 0.87, 0.72, 24);
    for (let k = 0; k < 10; k++) { const a = k / 10 * 2 * PI; box(g, 0.025, 0.18, 0.025, paint(c), tx + cos(a) * 0.162, 0.74, 0.72 + sin(a) * 0.162, 0.006); }
    term[names[i]] = [x + tx * s, y + 0.56 * s, z + 0.72 * s];
    out[names[i]] = [x + tx * s, y + 0.82 * s, z + 0.72 * s];
    out[names[i] + 'L'] = [x + tx * s, y + 0.2 * s, z + 1.1 * s];
  });
  return { at: out, term };
}

// ── 물 흐름 모형
const water = (o = 0.72) => new THREE.MeshPhysicalMaterial({ color: 0x3a9bd9, roughness: 0.08, transparent: true, opacity: o, clearcoat: 1, depthWrite: false });
function tank(p, x, y, z, w, h, d, level) {
  const g = grp(p, x, y, z), gm = new THREE.MeshPhysicalMaterial({ color: 0xd4eef5, roughness: 0.05, transparent: true, opacity: 0.16, clearcoat: 1, depthWrite: false });
  box(g, w, 0.08, d, paint(0x3c4856), 0, 0.04, 0, 0.02);
  for (const [bw, bd, bx, bz] of [[w, 0.05, 0, -d / 2], [w, 0.05, 0, d / 2], [0.05, d, -w / 2, 0], [0.05, d, w / 2, 0]]) { const m = quiet(box(g, bw, h, bd, gm, bx, h / 2 + 0.06, bz, 0.012)); m.renderOrder = 7; }
  const e = glass(0x8fc8dc, 0.85);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) quiet(stick(g, [sx * w / 2, 0.06, sz * d / 2], [sx * w / 2, h + 0.06, sz * d / 2], 0.03, e, 12));
  for (const sz of [-1, 1]) quiet(stick(g, [-w / 2, h + 0.06, sz * d / 2], [w / 2, h + 0.06, sz * d / 2], 0.03, e, 12));
  for (const sx of [-1, 1]) quiet(stick(g, [sx * w / 2, h + 0.06, -d / 2], [sx * w / 2, h + 0.06, d / 2], 0.03, e, 12));
  const wm = quiet(box(g, w - 0.08, level, d - 0.08, water(0.55), 0, 0.08 + level / 2, 0, 0.012)); wm.renderOrder = 4;
  const sf = quiet(box(g, w - 0.08, 0.02, d - 0.08, new THREE.MeshPhysicalMaterial({ color: 0xa6ddf3, roughness: 0.05, transparent: true, opacity: 0.8, depthWrite: false }), 0, 0.09 + level, 0, 0.008)); sf.renderOrder = 5;
}
function pipe(p, pts, r = 0.16) {
  const path = new THREE.CurvePath(); const v = pts.map(V);
  for (let i = 0; i < v.length - 1; i++) {
    const a = v[i], b = v[i + 1], d = b.clone().sub(a).normalize(), k = 0.3;
    const s = i ? a.clone().addScaledVector(d, k) : a, e = i < v.length - 2 ? b.clone().addScaledVector(d, -k) : b;
    path.add(new THREE.LineCurve3(s, e));
    if (i < v.length - 2) { const d2 = v[i + 2].clone().sub(b).normalize(); path.add(new THREE.QuadraticBezierCurve3(e, b, b.clone().addScaledVector(d2, k))); }
  }
  const inner = quiet(mesh(p, new THREE.TubeGeometry(path, 240, r * 0.7, 24), water(0.9))); inner.renderOrder = 3;
  const out = quiet(mesh(p, new THREE.TubeGeometry(path, 240, r, 24), new THREE.MeshPhysicalMaterial({ color: 0xd9f0f8, roughness: 0.04, transparent: true, opacity: 0.3, clearcoat: 1, depthWrite: false }))); out.renderOrder = 6;
  for (const [i, j] of [[0, 1], [v.length - 1, v.length - 2]]) { const d = v[j].clone().sub(v[i]).normalize(); const c = cyl(p, r * 1.25, r * 1.25, 0.14, metal(0x9aa4b0), 0, 0, 0, 32); c.position.copy(v[i]).addScaledVector(d, 0.07); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); }
}
export function waterModel(p) {
  wood(p, 10.6, 3.4, 0.0, -0.3, 0, 0xc99a62);
  tank(p, 0.3, 0, 0, 6.2, 0.95, 2.0, 0.55);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(p, 0.08, 0.08, 3.1, metal(), -2.2 + sx * 0.95, 1.55, sz * 0.72);
  box(p, 2.3, 0.14, 1.75, matte(0xa8723f), -2.2, 3.14, 0, 0.04); box(p, 2.0, 0.08, 0.08, metal(), -2.2, 1.5, 0.72, 0.02);
  tank(p, -2.2, 3.21, 0, 2.0, 1.35, 1.4, 0.95);
  const body = paint(0x2f6b4a);
  box(p, 1.4, 0.16, 1.2, paint(0x2b313a), -4.55, 0.08, 0, 0.05);
  const m = cyl(p, 0.42, 0.42, 0.9, body, -4.75, 0.62, 0); m.rotation.z = H;
  N(6, i => { const t = torus(p, 0.425, 0.028, body, -5.05 + i * 0.12, 0.62, 0); t.rotation.y = H; });
  cyl(p, 0.52, 0.52, 0.36, metal(0xb9c2cc), -4.15, 0.62, 0).rotation.z = H; cyl(p, 0.2, 0.2, 0.06, paint(0x2b313a), -4.15, 0.62, 0.19, 24);
  cyl(p, 0.36, 0.36, 0.05, metal(0x8f98a3), -3.95, 0.62, 0).rotation.z = H;
  pipe(p, [[-2.8, 0.34, 0.35], [-3.6, 0.34, 0.35], [-4.15, 0.34, 0.35], [-4.15, 0.55, 0.05]]);
  pipe(p, [[-4.15, 1.05, 0], [-4.15, 4.85, 0], [-2.7, 4.85, 0], [-2.7, 4.35, 0]]);
  pipe(p, [[-1.2, 3.5, 0], [0.95, 3.5, 0], [0.95, 2.55, 0]]);
  const br = metal(0xd0a552, { roughness: 0.3 });
  cyl(p, 0.27, 0.27, 0.46, br, -0.25, 3.5, 0, 6).rotation.z = H; for (const s of [-1, 1]) cyl(p, 0.22, 0.22, 0.12, br, -0.25 + s * 0.29, 3.5, 0, 32).rotation.z = H;
  cyl(p, 0.07, 0.07, 0.4, metal(), -0.25, 3.86, 0, 16); box(p, 0.95, 0.12, 0.18, paint(RED), -0.02, 4.08, 0, 0.05); cyl(p, 0.1, 0.1, 0.1, metal(), -0.25, 4.17, 0, 20);
  const jet = [[0.95, 2.48, 0], [0.95, 2.2, 0], [0.99, 1.95, 0]];
  quiet(tube(p, jet, 0.11, water(0.82))); 
  const cx = 1.5, cy = 1.85, R = 0.82, wd = 0.75, wheel = grp(p, cx, cy, 0), wm = paint(0xe0a82e, { roughness: 0.35 });
  for (const s of [-1, 1]) { const d = cyl(wheel, R * 0.68, R * 0.68, 0.07, wm, 0, 0, s * wd / 2, 64); d.rotation.x = H; torus(wheel, R * 0.68, 0.045, metal(0xc99c45), 0, 0, s * wd / 2); }
  cyl(wheel, 0.24, 0.24, wd, wm, 0, 0, 0, 32).rotation.x = H;
  N(8, i => { const a = i / 8 * 2 * PI + 0.2, b = grp(wheel); b.rotation.z = a; box(b, R * 0.66, 0.07, wd + 0.02, paint(0xf3bd3a), R * 0.68, 0, 0, 0.02); box(b, 0.07, 0.2, wd + 0.02, paint(0xf3bd3a), R * 1.0, 0.09, 0, 0.02); });
  cyl(wheel, 0.09, 0.09, wd + 0.75, metal(), 0, 0, 0, 24).rotation.x = H;
  for (const s of [-1, 1]) { extrude(p, [[-0.45, 0], [0.45, 0], [0.14, cy + 0.14], [-0.14, cy + 0.14]], 0.1, paint(0x4a5562), cx, 0, s * 1.12); cyl(p, 0.16, 0.16, 0.16, metal(0xd0a552), cx, cy, s * 1.12, 24).rotation.x = H; stick(p, [cx, cy, s * 0.4], [cx, cy, s * 1.2], 0.07, metal()); }
  N(18, i => ball(p, 2.1 + 0.35 * rnd(i), 1.55 - 0.9 * rnd(i + 5), 0.3 * (rnd(i + 9) - 0.5), 0.035, 0.06, 0.035, water(0.85), 12));
  N(9, i => ball(p, 1.05 + 0.7 * rnd(i + 30), 0.66 + 0.12 * rnd(i + 2), 0.5 * (rnd(i + 3) - 0.5), 0.045, 0.045, 0.045, water(0.7), 12));
  return { pump: [-4.45, 0.62, 0.45], high: [-2.2, 4.2, 0.75], low: [0.0, 0.5, 1.05], pipe: [0.45, 3.5, 0.17], valve: [-0.1, 4.12, 0.1], wheel: [cx, cy, wd / 2 + 0.1], highLevel: [-1.2, 4.26, 0.7], lowLevel: [3.35, 0.64, 1.0], upPipe: [-4.15, 2.7, 0.17], fall: [0.95, 2.2, 0.12] };
}

// ── 회로판: 전지 2개, 스위치, 전구. kind: one series parallel
export function board(p, kind, { closed = true } = {}) {
  wood(p, 8.6, 6.0, 0.0, 0, 0.1, 0xe2bf8c);
  const zb = kind === 'parallel' ? -2.6 : -1.9, bat = holder(p, -1.3, zb, { n: 2, marks: 'none' }), sw = knife(p, 2.5, zb, { closed });
  const lv = !closed ? 0 : kind === 'series' ? 1 : 2;
  link(p, [bat.right, [-1, 0, 0]], [sw.left, [1, 0, 0]], { color: RED });
  const out = { batPlus: bat.plus, batMinus: bat.minus, switch: [2.5, 0.7, -1.9] };
  const run = (a, b, color, mid) => { wire(p, [a, ...mid, b], color, 0.058); for (const q of [a, b]) cyl(p, 0.12, 0.12, 0.07, metal(0xc99c45), q[0], q[1] + 0.12, q[2], 24); };
  if (kind === 'one') {
    const L = lamp(p, 0.2, 1.1, lv);
    run(sw.right, L.right, RED, [[3.7, 0.3, -1.6], [3.8, 0.12, 0.2], [2.6, 0.12, 1.1]]);
    run(L.left, bat.left, BLACK, [[-2.4, 0.12, 1.1], [-3.8, 0.12, 0.2], [-3.9, 0.3, -1.6]]);
    return { ...out, bulb: L.bulb };
  }
  if (kind === 'series') {
    const A = lamp(p, 1.5, 1.1, lv), B = lamp(p, -1.6, 1.1, lv);
    run(sw.right, A.right, RED, [[3.7, 0.3, -1.6], [3.8, 0.12, 0.2], [3.0, 0.12, 1.1]]);
    run(A.left, B.right, RED, [[0, 0.12, 1.25]]);
    run(B.left, bat.left, BLACK, [[-3.2, 0.12, 1.1], [-3.9, 0.12, 0.1], [-3.9, 0.3, -1.6]]);
    return { ...out, A: B.bulb, B: A.bulb, between: [0, 0.14, 1.25] };
  }
  const A = lamp(p, 0, 0.15, lv), B = lamp(p, 0, 2.95, lv);
  run(sw.right, A.right, RED, [[3.6, 0.3, -2.3], [3.0, 0.14, -0.7], [1.8, 0.14, 0.15]]);
  run(A.right, B.right, RED, [[1.8, 0.16, 0.8], [1.8, 0.14, 2.3]]);
  run(A.left, bat.left, BLACK, [[-1.8, 0.14, 0.15], [-3.0, 0.14, -0.7], [-3.7, 0.3, -2.3]]);
  run(B.left, A.left, BLACK, [[-1.8, 0.14, 2.3], [-1.8, 0.16, 0.8]]);
  return { ...out, A: A.bulb, B: B.bulb, nodeL: [A.left[0], A.left[1] + 0.15, A.left[2]], nodeR: [A.right[0], A.right[1] + 0.15, A.right[2]] };
}

// ── 자석 블록(극 색만). face: 1이면 오른쪽 면이 오목(왼쪽 극), -1이면 왼쪽 면이 오목
export function poleBlock(p, x, y, face, color, { w = 1.3, h = 2.0, d = 2.4 } = {}) {
  const pts = [[-w / 2, -h / 2], [w / 2, -h / 2]];
  for (let i = 0; i <= 16; i++) { const t = -0.82 + 1.64 * i / 16; pts.push([w / 2 - 0.34 * cos(t / 0.82 * H), t * h / 2]); }
  pts.push([w / 2, h / 2], [-w / 2, h / 2]);
  const m = extrude(p, face > 0 ? pts : pts.map(([a, b]) => [-a, b]).reverse(), d, paint(color, { roughness: 0.3 }), x, y, 0, 0.06);
  return m;
}
// 전동기. pose: h(코일 수평), v(코일 수직), comm: half(정류자) rings(고리 두 개)
export function motorModel(p, { pose = 'h', comm = 'half' } = {}) {
  const cy = 2.35, a = 1.02, back = -1.15, front = 1.1, cz = 1.85;
  wood(p, 8.6, 7.2, 0.0, 0, 1.2, 0xb98a58);
  for (const s of [-1, 1]) { box(p, 1.5, cy - 1.0, 2.5, matte(0x6e7884), s * 2.25, (cy - 1.0) / 2, 0, 0.05); poleBlock(p, s * 2.15, cy, -s, s < 0 ? COL.n : COL.s); box(p, 0.22, 2.3, 2.6, metal(0x8d98a5), s * 2.9, cy - 0.05, 0, 0.05); }
  stick(p, [0, cy, -2.0], [0, cy, 3.3], 0.07, metal(0xb9c2cc), 24);
  for (const z of [-1.85, 3.15]) { extrude(p, [[-0.42, 0], [0.42, 0], [0.16, cy + 0.16], [-0.16, cy + 0.16]], 0.14, paint(0x3c4856), 0, 0, z); torus(p, 0.13, 0.06, metal(0xd0a552), 0, cy, z); }
  const ang = pose === 'v' ? H : 0, rot = (lx, ly, z) => [lx * cos(ang) - ly * sin(ang), cy + lx * sin(ang) + ly * cos(ang), z];
  const cu = metal(COPPER, { roughness: 0.28, metalness: 0.7 });
  for (let k = 0; k < 3; k++) {
    const o = (k - 1) * 0.085, x1 = a + o, zf = front - o * 0.6, zb = back + o * 0.6;
    tube(p, [rot(-x1, 0, zf - 0.2), rot(-x1, 0, zb + 0.2), rot(-x1 + 0.2, 0, zb), rot(0, 0, zb), rot(x1 - 0.2, 0, zb), rot(x1, 0, zb + 0.2), rot(x1, 0, zf - 0.2), rot(x1 - 0.2, 0, zf), rot(0.3, 0, zf)], 0.042, cu, { n: 200 });
    tube(p, [rot(-x1, 0, zf - 0.2), rot(-x1 + 0.2, 0, zf), rot(-0.3, 0, zf)], 0.042, cu, { n: 60 });
  }
  cyl(p, 0.17, 0.17, 0.34, paint(0x2b313a), 0, cy, back, 24).rotation.x = H;
  cyl(p, 0.17, 0.17, 0.3, paint(0x2b313a), 0, cy, front, 24).rotation.x = H;
  if (comm === 'half') cyl(p, 0.25, 0.25, 0.46, paint(0x23272d), 0, cy, cz, 40).rotation.x = H;
  const out = { N: [-2.2, cy + 0.4, 1.27], S: [2.2, cy + 0.4, 1.27], sideA: rot(-a, 0, 0), sideB: rot(a, 0, 0), backEnd: rot(0, 0, back), axis: [0, cy, 3.3], center: [0, cy, 0] };
  const br = metal(0xd9b25a, { roughness: 0.25 }), R = 0.42;
  const bz = comm === 'half' ? [cz, cz] : [1.55, 2.15], bx = comm === 'half' ? R + 0.03 : R;
  for (const s of [-1, 1]) {
    tube(p, [rot(s * 0.3, 0, front), rot(s * 0.3, 0, front + 0.25), rot(s * 0.29, 0, comm === 'half' ? cz - 0.2 : (s < 0 ? bz[0] : bz[1]))], 0.038, cu, { n: 60 });
    if (comm === 'half') {
      const g = new THREE.CylinderGeometry(R, R, 0.5, 48, 1, false, (s < 0 ? PI : 0) + 0.3, PI - 0.6); g.rotateX(H); g.rotateZ(ang);
      mesh(p, g, new THREE.MeshStandardMaterial({ color: 0xe0b455, metalness: 0.85, roughness: 0.24, side: THREE.DoubleSide }), 0, cy, cz);
    } else {
      const z = s < 0 ? bz[0] : bz[1]; const t = torus(p, R - 0.07, 0.09, br, 0, cy, z); t.scale.z = 1.3;
      stick(p, rot(s * 0.29, 0, z), [0, cy, z], 0.03, cu, 8);
    }
    const z = s < 0 ? bz[0] : bz[1];
    box(p, 0.22, 0.34, 0.3, matte(0x2a2d31, { roughness: 0.6 }), s * (bx + 0.11), cy, z, 0.03);
    tube(p, N(61, i => { const t = i / 60, q = t * 10 * PI; return [s * (bx + 0.22 + 0.24 * t), cy + 0.09 * sin(q), z + 0.09 * cos(q)]; }), 0.018, metal(0xb9c2cc), { n: 200 });
    box(p, 0.12, 0.5, 0.36, br, s * (bx + 0.52), cy, z, 0.02);
    box(p, 0.16, cy - 0.2, 0.2, br, s * (bx + 0.64), (cy - 0.2) / 2 + 0.1, z, 0.03);
    box(p, 0.4, 0.14, 0.4, paint(0x2b313a), s * (bx + 0.64), 0.07, z, 0.03);
    out[s < 0 ? 'brushA' : 'brushB'] = [s * (bx + 0.11), cy + 0.2, z + 0.1];
  }
  out.comm = [0, cy + R, comm === 'half' ? cz + 0.2 : 1.85];
  const bat = holder(p, 0, 4.1, { n: 2, marks: 'none', flip: true });
  for (const [s, from, c] of [[-1, bat.plus, RED], [1, bat.minus, BLACK]]) { const z = s < 0 ? bz[0] : bz[1], q = [s * (bx + 0.74), 0.55, z + 0.1]; wire(p, [from, [s * 2.7, 0.45, 4.0], [s * 2.4, 0.14, 3.0], [s * 1.6, 0.3, z + 0.35], q], c, 0.055); cyl(p, 0.08, 0.08, 0.12, br, q[0], q[1], q[2] - 0.05, 16); }
  out.battery = [0, 0.7, 4.55]; out.batPlus = bat.plus; out.batMinus = bat.minus;
  return out;
}

// ── 도선 그네. 자석은 N 위, S 아래(C 모양, 오른쪽이 트임). push면 +x로 밀림
export function swingModel(p, { push = false } = {}) {
  wood(p, 9.4, 5.6, 0.0, 0.4, 0, 0xc99a62);
  const top = 4.6, len = 2.85, th = push ? 0.3 : 0, x = sin(th) * len, y = top - cos(th) * len;
  const ym = top - len, red = paint(COL.n), blue = paint(COL.s);
  const half = (s, m) => extrude(p, [[-1.85, ym], [-1.85, ym + s * 1.35], [1.0, ym + s * 1.35], [1.0, ym + s * 0.62], [-1.1, ym + s * 0.62], [-1.1, ym]], 1.15, m, 0, 0, 0, 0.06);
  half(1, red); half(-1, blue);
  box(p, 1.4, ym - 1.35, 1.0, matte(0x8a5a30), -0.6, (ym - 1.35) / 2, 0, 0.05);
  const stick2 = metal(0xb9c2cc);
  for (const s of [-1, 1]) { box(p, 0.9, 0.18, 0.8, paint(COL.dark), -2.8, 0.09, s * 1.9, 0.07); cyl(p, 0.07, 0.07, top + 0.2, stick2, -2.8, top / 2 + 0.2, s * 1.9); box(p, 0.28, 0.28, 0.28, paint(COL.dark), -2.8, top + 0.28, s * 1.9, 0.05); stick(p, [-2.9, top + 0.28, s * 1.9], [0.15, top + 0.28, s * 1.9], 0.05, stick2); stick(p, [0, top + 0.28, s * 1.9], [0, top + 0.28, s * 1.05], 0.055, matte(0xf1e7cf)); torus(p, 0.15, 0.035, metal(0xd9b25a), 0, top + 0.1, s * 1.1); }
  const cu = metal(0xc9773f, { roughness: 0.25, metalness: 0.75 });
  tube(p, [[0, top + 0.22, -1.32], [0, top + 0.02, -1.14], [x * 0.5, (top + y) / 2, -1.08], [x * 0.96, y + 0.14, -1.05], [x, y, -0.88], [x, y, 0], [x, y, 0.88], [x * 0.96, y + 0.14, 1.05], [x * 0.5, (top + y) / 2, 1.08], [0, top + 0.02, 1.14], [0, top + 0.22, 1.32]], 0.065, cu, { n: 300 });
  const bat = holder(p, 2.9, 0.4, { n: 2, marks: 'none', flip: true }), sw = knife(p, 2.9, -1.5, { closed: push });
  wire(p, [[0, top + 0.12, 1.2], [0.6, top + 0.3, 1.7], [2.0, 2.6, 2.1], [4.9, 0.5, 1.6], bat.right], BLACK, 0.052);
  wire(p, [[0, top + 0.12, -1.2], [0.6, top + 0.3, -1.6], [2.0, 2.4, -2.1], sw.left], RED, 0.052);
  link(p, [sw.right, [-1, 0, 0]], [bat.left, [1, 0, -0.01]], { color: RED, mid: [[4.4, 0.2, -1.2], [2.4, 0.12, -0.5], [1.3, 0.3, 0.3]] });
  return { wire: [x, y, 0], wireFront: [x, y, 0.85], wireBack: [x, y, -0.85], N: [-1.45, ym + 1.0, 0.64], S: [-1.45, ym - 1.0, 0.64], Ntip: [0.6, ym + 0.98, 0.64], Stip: [0.6, ym - 0.98, 0.64], rest: [0, ym, 0], left: [-0.75, ym, 0], right: [1.45, ym, 0], battery: [2.9, 0.85, 0.85], batPlus: bat.plus, batMinus: bat.minus, switch: [2.9, 0.6, -1.5] };
}

// ── 직선 도선이 세로로 꿰뚫은 판. 나침반 네 개
export function wireBoard(p, { on = true } = {}) {
  const h = 1.7, R = 1.45;
  box(p, 5.0, 0.18, 4.6, matte(0xf2ead6, { roughness: 0.85 }), 0, h, 0, 0.05);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(p, 0.11, 0.11, h, matte(0xa8723f), sx * 2.2, h / 2, sz * 2.0);
  const cu = metal(0xc9773f, { roughness: 0.25, metalness: 0.75 });
  stick(p, [0, 0.55, 0], [0, 4.5, 0], 0.11, cu); cyl(p, 0.24, 0.24, 0.08, paint(COL.dark), 0, h + 0.12, 0, 32);
  const at = { E: [R, 0, 0, on ? 0 : 0], N_: [0, -R, 270, 0], W: [-R, 0, 180, 0], S_: [0, R, 90, 0] }, out = {};
  Object.entries(at).forEach(([k, [x, z, d]]) => { const g = grp(p, x, h + 0.09, z); compass(g, 0, 0, { r: 0.62, deg: on ? d : 0, letters: false }); out[k.replace('_', '')] = [x, h + 0.3, z]; });
  const bat = holder(p, -0.3, 3.2, { n: 2, marks: 'none' }), sw = knife(p, 3.6, 2.6, { closed: on });
  box(p, 0.9, 0.18, 0.8, paint(COL.dark), -3.3, 0.09, -2.2, 0.07); cyl(p, 0.07, 0.07, 4.9, metal(), -3.3, 2.5, -2.2); stick(p, [-3.3, 4.7, -2.2], [-0.2, 4.7, -0.12], 0.05, metal());
  wire(p, [[0, 4.45, 0], [-0.3, 4.85, -0.2], [-1.8, 4.55, -1.5], [-3.6, 3.6, -2.2], [-3.6, 0.3, -1.2], [-3.4, 0.14, 2.0], bat.left], BLACK, 0.06);
  wire(p, [[0, 0.62, 0], [0.3, 0.14, 0.6], [2.8, 0.14, 1.2], [4.7, 0.2, 1.9], sw.right], RED, 0.06);
  wire(p, [sw.left, [2.2, 0.2, 3.2], bat.right], RED, 0.06);
  return { ...out, wireTop: [0, 4.2, 0], wireMid: [0, 2.8, 0], center: [0, h + 0.09, 0], battery: [-0.3, 0.7, 3.65], board: [2.3, h + 0.1, 2.1] };
}
// ── 원형 도선(판에 꿰어 세움)과 나침반 셋
export function loopBoard(p, { on = true } = {}) {
  const h = 1.9, R = 1.55;
  box(p, 7.4, 0.18, 2.8, matte(0xf2ead6, { roughness: 0.85 }), 0, h, 0, 0.05);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(p, 0.11, 0.11, h, matte(0xa8723f), sx * 3.45, h / 2, sz * 1.15);
  const cu = metal(COPPER, { roughness: 0.28, metalness: 0.7 }), y = h + 0.09;
  for (let k = 0; k < 4; k++) { const t = torus(p, R, 0.045, cu, 0, y, -0.15 + k * 0.1); t.scale.set(1, 1, 1); }
  for (const s of [-1, 1]) { cyl(p, 0.3, 0.3, 0.1, paint(COL.dark), s * R, y + 0.02, 0, 32); }
  const out = {};
  [['mid', 0, 180], ['L', -2.65, 0], ['R', 2.65, 0]].forEach(([k, x, d]) => { compass(p, 0, 0, { r: 0.68, deg: on ? d : 0, letters: false }).position.set(x, y, k === 'mid' ? 0 : 0); out[k] = [x, y + 0.22, 0]; });
  const bat = holder(p, -0.9, 2.8, { n: 2, marks: 'none' }), sw = knife(p, 2.4, 2.8, { closed: on });
  wire(p, [[-0.35, y - R, -0.15], [-0.6, 0.14, 0.4], [-3.0, 0.14, 1.4], [-3.3, 0.4, 2.6], bat.left], BLACK, 0.055);
  wire(p, [[0.35, y - R, 0.15], [0.9, 0.14, 0.8], [3.4, 0.14, 1.5], [3.9, 0.3, 2.4], sw.right], RED, 0.055);
  link(p, [sw.left, [1, 0, 0]], [bat.right, [-1, 0, 0]], { color: RED });
  return { ...out, top: [0, y + R, 0], left: [-R, y + 0.7, 0], right: [R, y + 0.7, 0], battery: [-0.9, 0.7, 3.25] };
}
// ── 속이 빈 통에 감은 코일(축은 x). core면 철심. on이면 오른쪽 끝이 N
export function solenoid(p, x, y, z, { len = 3.0, r = 0.62, turns = 15, core = false } = {}) {
  const g = grp(p, x, y, z);
  const tubeM = paint(0xf3efe2, { side: THREE.DoubleSide, roughness: 0.5 });
  const c = cyl(g, r, r, len + 0.5, tubeM, 0, 0, 0, 72); c.geometry.dispose(); c.geometry = new THREE.CylinderGeometry(r, r, len + 0.5, 72, 1, true); c.rotation.z = H;
  for (const s of [-1, 1]) { const f = lathe(g, [[r * 0.86, -0.07], [r + 0.24, -0.07], [r + 0.26, 0], [r + 0.24, 0.07], [r * 0.86, 0.07], [r * 0.86, -0.07]], paint(0x2b313a), s * (len / 2 + 0.2), 0, 0, 72); f.rotation.z = H; }
  const pts = N(turns * 40 + 1, i => { const t = i / (turns * 40), a = t * turns * 2 * PI + PI; return [-len / 2 + len * t, (r + 0.065) * cos(a), (r + 0.065) * sin(a)]; });
  tube(g, pts, 0.066, metal(0xc9773f, { roughness: 0.24, metalness: 0.75 }), { n: turns * 60 });
  if (core) { const m = metal(0x6d7681, { roughness: 0.35 }); cyl(g, r * 0.55, r * 0.55, len + 1.0, m, 0, 0, 0).rotation.z = H; }
  return { a: [x - len / 2, y - r - 0.065, z], b: [x + len / 2, y - r - 0.065, z] };
}
export function coilBoard(p, { on = true, core = false, compasses = true } = {}) {
  wood(p, 9.6, 5.4, 0.0, 0, 0.9, 0xc99a62);
  const y = 1.45, s = solenoid(p, 0, y, 0, { core });
  for (const k of [-1, 1]) box(p, 0.5, y - 0.7, 1.5, matte(0xa8723f), k * 1.0, (y - 0.7) / 2, 0, 0.05);
  const out = {};
  for (const k of compasses ? [-1, 1] : []) { box(p, 1.6, y - 0.3, 1.6, matte(0xf2ead6), k * 3.25, (y - 0.3) / 2, 0, 0.06); compass(p, 0, 0, { r: 0.74, deg: on ? 90 : 0, letters: false }).position.set(k * 3.25, y - 0.3, 0); out[k < 0 ? 'compassL' : 'compassR'] = [k * 3.25, y - 0.05, 0]; }
  const bat = holder(p, -1.3, 2.7, { n: 2, marks: 'none', flip: true }), sw = knife(p, 2.0, 2.7, { closed: on });
  bare(p, [s.a, [s.a[0] - 0.15, 0.4, 0.5], [-2.3, 0.15, 1.3], [-3.6, 0.2, 2.2], bat.left], RED);
  bare(p, [s.b, [s.b[0] + 0.15, 0.4, 0.5], [2.4, 0.15, 1.3], [3.6, 0.2, 2.2], sw.right], BLACK);
  link(p, [sw.left, [1, 0, 0]], [bat.right, [-1, 0, 0]], { color: BLACK });
  return { ...out, A: [-1.75, y, 0.3], B: [1.75, y, 0.3], front: [0, y, 0.7], frontTop: [0.0, y + 0.62, 0.32], frontBottom: [0, y - 0.62, 0.32], top: [0, y + 0.7, 0], axisL: [-2.1, y, 0], axisR: [2.1, y, 0], batPlus: bat.plus, batMinus: bat.minus, switch: [2.0, 0.6, 2.7] };
}
// ── 외르스테드 실험대: 남북 도선 아래의 나침반
export function oersted(p, { on = true } = {}) {
  box(p, 10.6, 0.3, 6.6, matte(0xa8723f, { roughness: 0.55 }), 1.1, -0.15, 0, 0.08);
  compass(p, 0, 0, { r: 1.5, deg: on ? 297 : 0, letters: false });
  const h = 0.98, cu = metal(0xc9773f, { roughness: 0.25, metalness: 0.75 });
  for (const s of [-1, 1]) { box(p, 0.55, 0.16, 0.45, paint(COL.dark), 0, 0.08, s * 2.2, 0.04); cyl(p, 0.09, 0.09, h, metal(0xd9b25a), 0, h / 2, s * 2.2, 24); cyl(p, 0.15, 0.15, 0.14, paint(COL.dark), 0, h + 0.07, s * 2.2, 24); }
  stick(p, [0, h, -2.25], [0, h, 2.25], 0.075, cu);
  const bat = holder(p, 4.1, 0.6, { n: 2, marks: 'none' }), sw = knife(p, 4.1, -1.6, { closed: on });
  wire(p, [[0, h, 2.2], [0.3, 0.6, 2.65], [1.6, 0.12, 2.6], [5.4, 0.2, 1.8], bat.right], RED, 0.06);
  wire(p, [[0, h, -2.2], [0.3, 0.6, -2.7], [1.4, 0.12, -2.6], sw.left], BLACK, 0.06);
  wire(p, [sw.right, [5.4, 0.2, -1.0], [3.8, 0.12, -0.5], [2.3, 0.2, 0.0], bat.left], BLACK, 0.06);
  return { compass: [0, 0.3, 0], wireN: [0, h, -1.7], wireS: [0, h, 1.7], north: [0, 0.05, -3.0], south: [0, 0.05, 3.0], west: [-3.2, 0.05, 0], battery: [4.1, 0.85, 1.0], switch: [4.1, 0.6, -1.6] };
}
export { cell, holder, croc, wire, link, bare, socket, knife, glow, RED, BLACK, COPPER, BRASS, stick, extrude, rrect, basic };

// ═══ 가전제품과 생활 속 물건 ═══
const shell = (c, o = {}) => paint(c, { roughness: 0.28, ...o });
const cord = (p, pts, color = 0x2b2f35, r = 0.055) => { const m = matte(color, { roughness: 0.5 }); tube(p, pts, r, m, { n: 160 }); for (const q of [pts[0], pts[pts.length - 1]]) ball(p, ...q, r, r, r, m, 16); };
// 콘센트에 꽂는 플러그(바닥에 누운 모양은 아래로 꽂는다). 원점은 꽂히는 면
export function plug(p, x, y, z, color = 0xf2efe8) {
  const g = grp(p, x, y, z); lathe(g, [[0.001, 0], [0.26, 0], [0.28, 0.05], [0.27, 0.22], [0.2, 0.34], [0.1, 0.4], [0.08, 0.52], [0.001, 0.52]], shell(color), 0, 0, 0, 40); return [x, y + 0.5, z];
}
export function kettle(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const dark = shell(0x2b313a), steel = metal(0xd2d9e0, { roughness: 0.2 });
  lathe(g, [[0.001, 0], [1.0, 0], [1.05, 0.06], [1.02, 0.18], [0.9, 0.22], [0.001, 0.22]], dark, 0, 0, 0);
  lathe(g, [[0.001, 0.22], [0.92, 0.23], [0.98, 0.34], [0.96, 0.8], [0.86, 1.45], [0.72, 1.92], [0.66, 2.02], [0.001, 2.04]], steel, 0, 0, 0);
  lathe(g, [[0.001, 2.03], [0.66, 2.02], [0.6, 2.14], [0.3, 2.22], [0.001, 2.23]], dark, 0, 0, 0); lathe(g, [[0.001, 2.2], [0.14, 2.22], [0.18, 2.34], [0.12, 2.42], [0.001, 2.43]], dark, 0, 0, 0, 32);
  tube(g, [[-0.62, 1.98, 0], [-1.15, 2.05, 0], [-1.45, 1.75, 0], [-1.42, 0.95, 0], [-1.1, 0.62, 0], [-0.9, 0.55, 0]], 0.13, dark);
  { const cv = new THREE.CubicBezierCurve3(V([0.68, 1.5, 0]), V([1.08, 1.6, 0]), V([1.14, 1.98, 0]), V([1.44, 2.06, 0])), ns = 40, nr = 32, geo = new THREE.TubeGeometry(cv, ns, 1, nr), at = geo.attributes.position;
    for (let i = 0; i <= ns; i++) { const c = cv.getPointAt(i / ns), r = 0.27 - 0.17 * (i / ns); for (let j = 0; j <= nr; j++) { const k = i * (nr + 1) + j, v = new THREE.Vector3().fromBufferAttribute(at, k).sub(c).multiplyScalar(r).add(c); at.setXYZ(k, v.x, v.y, v.z); } }
    geo.computeVertexNormals(); mesh(g, geo, steel); const lip = torus(g, 0.098, 0.016, steel, 1.44, 2.06, 0); lip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), cv.getTangentAt(1)); ball(g, 1.43, 2.057, 0, 0.012, 0.07, 0.07, dark); }
  const win = box(g, 0.14, 0.85, 0.05, glass(0x8fd0ee, 0.75), 0.02, 1.05, 0.93, 0.03); win.rotation.x = -0.12; N(5, i => box(g, 0.09, 0.015, 0.02, matte(0x2b313a), 0.02, 0.75 + i * 0.16, 0.97 - i * 0.019, 0.003));
  ball(g, -1.0, 0.4, 0.0, 0.07, 0.07, 0.07, basic(0xff7a2a));
  cord(g, [[-0.9, 0.1, -0.3], [-1.7, 0.06, -0.2], [-1.9, 0.06, 0.5], [-1.5, 0.06, 0.9]]);
  return { body: [x, 1.2 * s, z + 0.95 * s], lid: [x, 2.4 * s, z], spout: [x + 1.42 * s, 2.04 * s, z], plug: [x - 1.5 * s, 0.1, z + 0.9 * s] };
}
export function electricFan(p, x, z, { s = 1, cut = false } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const w = shell(0xf3f1ea), c = shell(0x3f9fc4, { transparent: true, opacity: 0.85 }), m = metal(0xc3ccd6);
  lathe(g, [[0.001, 0], [1.15, 0], [1.2, 0.08], [1.08, 0.24], [0.5, 0.38], [0.001, 0.4]], w, 0, 0, 0);
  N(4, i => cyl(g, 0.09, 0.09, 0.06, shell(i ? 0x9aa5b3 : 0xe0483d), -0.4 + i * 0.27, 0.34, 0.72, 20));
  cyl(g, 0.14, 0.17, 2.0, w, 0, 1.35, 0); cyl(g, 0.2, 0.2, 0.18, w, 0, 2.3, 0);
  const cy = 3.2;
  if (cut) {
    const half = new THREE.MeshPhysicalMaterial({ color: 0xd9eef5, roughness: 0.08, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, clearcoat: 1 });
    const b = lathe(g, [[0.001, -1.15], [0.34, -1.1], [0.55, -0.85], [0.58, -0.1], [0.5, 0.2], [0.001, 0.22]], half, 0, cy, 0); b.rotation.x = H; quiet(b); b.renderOrder = 6;
    cyl(g, 0.4, 0.4, 0.14, metal(0x6d7681), 0, cy, -0.82, 40).rotation.x = H; cyl(g, 0.4, 0.4, 0.14, metal(0x6d7681), 0, cy, -0.12, 40).rotation.x = H;
    N(12, i => { const a = i / 12 * 2 * PI; const q = box(g, 0.1, 0.1, 0.55, metal(COPPER, { roughness: 0.3 }), cos(a) * 0.29, cy + sin(a) * 0.29, -0.47, 0.03); q.rotation.z = a; });
    for (const k of [-1, 1]) box(g, 0.14, 0.5, 0.55, shell(k < 0 ? COL.n : COL.s), k * 0.48, cy, -0.47, 0.05);
  } else { const b = lathe(g, [[0.001, -1.15], [0.34, -1.1], [0.55, -0.85], [0.58, -0.1], [0.5, 0.2], [0.001, 0.22]], w, 0, cy, 0); b.rotation.x = H; }
  cyl(g, 0.07, 0.07, 0.8, m, 0, cy, 0.4, 20).rotation.x = H;
  const f = grp(g, 0, cy, 0.62);
  N(3, i => { const b = grp(f); b.rotation.z = i * 2 * PI / 3 + 0.4; const sh = new THREE.Shape(); sh.moveTo(0.12, -0.1); sh.bezierCurveTo(0.5, -0.66, 1.42, -0.6, 1.45, -0.05); sh.bezierCurveTo(1.47, 0.48, 0.7, 0.56, 0.12, 0.12); sh.closePath(); const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 30 }); mesh(b, geo, c).rotation.x = 0.3; });
  cyl(f, 0.24, 0.24, 0.3, w, 0, 0, 0.05, 40).rotation.x = H; ball(f, 0, 0, 0.2, 0.24, 0.24, 0.14, w);
  const gw = metal(0xb4bec9, { roughness: 0.2 });
  for (const [zz, rr] of [[1.04, 0.45], [1.02, 0.85], [0.98, 1.2], [0.88, 1.5], [0.68, 1.66], [0.3, 1.5]]) torus(g, rr, 0.018, gw, 0, cy, zz);
  torus(g, 1.68, 0.05, w, 0, cy, 0.55);
  N(32, i => { const a = i / 32 * 2 * PI, q = [[0.2, 1.06], [0.85, 1.02], [1.5, 0.88], [1.68, 0.56], [1.5, 0.3], [0.55, 0.14]].map(([r, zz]) => [cos(a) * r, cy + sin(a) * r, zz]); tube(g, q, 0.012, gw, { n: 30 }); });
  cyl(g, 0.24, 0.24, 0.08, w, 0, cy, 1.08, 40).rotation.x = H;
  return { motor: [x, cy * s, z - 0.6 * s], blade: [x + 0.9 * s, (cy + 0.5) * s, z + 0.7 * s], base: [x, 0.3 * s, z + 0.9 * s], hub: [x, cy * s, z + 1.1 * s] };
}
export function dryer(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const b = shell(0x7b4f9d), dk = shell(0x2b313a);
  const body = lathe(g, [[0.001, -1.0], [0.36, -0.98], [0.6, -0.8], [0.68, -0.4], [0.62, 0.3], [0.48, 0.85], [0.46, 1.15], [0.001, 1.15]], b, 0, 0, 0); body.rotation.z = -H;
  const n = lathe(g, [[0.47, 1.12], [0.5, 1.2], [0.42, 1.65], [0.36, 1.66], [0.4, 1.2]], dk, 0, 0, 0); n.rotation.z = -H;
  cyl(g, 0.34, 0.34, 0.04, matte(0x14161a), 1.55, 0, 0, 40).rotation.z = H; N(5, i => box(g, 0.03, 0.62 - abs(i - 2) * 0.07, 0.03, metal(0x8a95a2), 1.6, 0, -0.24 + i * 0.12, 0.008));
  N(5, i => { const t = torus(g, 0.1 + i * 0.075, 0.018, dk, -1.0 + i * 0.022, 0, 0); t.rotation.y = H; });
  const h = grp(g, -0.15, -0.55, 0); h.rotation.z = -0.22; lathe(h, [[0.001, -1.55], [0.2, -1.52], [0.24, -1.3], [0.22, -0.5], [0.3, 0.0]], b, 0, 0, 0, 40);
  box(h, 0.12, 0.4, 0.18, dk, 0.24, -0.55, 0, 0.05);
  cord(g, [[-0.5, -2.05, 0], [-0.62, -2.5, 0], [-0.3, -2.9, 0.3], [0.5, -2.9, 0.5], [1.2, -2.9, 0.2]]);
  return { body: [x, y + 0.6 * s, z], nozzle: [x + 1.66 * s, y, z], handle: [x - 0.4 * s, y - 1.4 * s, z] };
}
export function deskLamp(p, x, z, { on = true, s = 1 } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const c = shell(0x2f8a5b), m = metal(0xc3ccd6);
  lathe(g, [[0.001, 0], [1.0, 0], [1.04, 0.07], [0.9, 0.18], [0.2, 0.26], [0.001, 0.26]], c, 0, 0, 0);
  stick(g, [0, 0.2, 0], [-0.75, 1.9, 0], 0.08, m); ball(g, -0.75, 1.9, 0, 0.16, 0.16, 0.16, c); stick(g, [-0.75, 1.9, 0], [0.45, 3.1, 0], 0.08, m); ball(g, 0.45, 3.1, 0, 0.14, 0.14, 0.14, c);
  const h = grp(g, 0.75, 3.0, 0); h.rotation.z = 0.5;
  lathe(h, [[0.001, 0.42], [0.24, 0.4], [0.32, 0.28], [0.52, 0.05], [0.9, -0.55], [0.94, -0.62], [0.86, -0.6], [0.48, -0.02], [0.26, 0.22], [0.001, 0.24]], shell(0x2f8a5b, { side: THREE.DoubleSide }), 0, 0, 0);
  ball(h, 0, -0.38, 0, 0.36, 0.36, 0.36, on ? basic(0xfff1a8) : matte(0xf4f4ee));
  if (on) { glow(h, 0, -0.55, 0.2, 2.6); const cone = quiet(mesh(h, new THREE.CylinderGeometry(0.8, 1.7, 1.9, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide }), 0, -1.55, 0)); cone.renderOrder = 2; }
  cord(g, [[-0.8, 0.08, -0.2], [-1.6, 0.06, 0.0], [-1.7, 0.06, 0.8], [-1.2, 0.06, 1.1]]);
  return { bulb: [x + 0.95 * s, 2.65 * s, z], head: [x + 0.7 * s, 3.4 * s, z] };
}
const screenTex = () => { const c = document.createElement('canvas'); c.width = 640; c.height = 360; const g = c.getContext('2d'); const sky = g.createLinearGradient(0, 0, 0, 260); sky.addColorStop(0, '#4f9bd6'); sky.addColorStop(1, '#cfe9f7'); g.fillStyle = sky; g.fillRect(0, 0, 640, 360); g.fillStyle = '#fff3c0'; g.beginPath(); g.arc(500, 80, 36, 0, 7); g.fill(); const hill = (col, y, a, k) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, 360); for (let x = 0; x <= 640; x += 8) g.lineTo(x, y + a * Math.sin(x / k) + a * 0.5 * Math.sin(x / (k * 0.37))); g.lineTo(640, 360); g.fill(); }; hill('#6c9c86', 200, 30, 90); hill('#4f8a55', 250, 22, 60); hill('#386b3c', 305, 14, 45); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
export function tv(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const dk = shell(0x1f242b);
  for (const k of [-1, 1]) { stick(g, [k * 1.0, 0.5, 0], [k * 1.55, 0.06, 0.45], 0.07, dk); stick(g, [k * 1.0, 0.5, 0], [k * 1.55, 0.06, -0.45], 0.07, dk); }
  rrect(g, 4.4, 2.6, 0.08, 0.14, dk, 0, 1.8, 0, 0.03);
  quiet(mesh(g, new THREE.PlaneGeometry(4.24, 2.4), new THREE.MeshBasicMaterial({ map: screenTex(), toneMapped: false }), 0, 1.84, 0.11));
  ball(g, 0, 0.55, 0.11, 0.035, 0.035, 0.02, basic(0x6ee07a));
  return { screen: [x, 1.85 * s, z + 0.11 * s] };
}
export function heater(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const body = shell(0xd9d4c7), dk = shell(0x3a3f47);
  box(g, 2.6, 0.26, 1.2, dk, 0, 0.13, 0, 0.1); box(g, 2.4, 2.5, 0.35, body, 0, 1.55, -0.3, 0.14);
  quiet(box(g, 2.1, 1.9, 0.04, metal(0xf2b27a, { roughness: 0.18, emissive: 0x8a2a00, emissiveIntensity: 0.55 }), 0, 1.45, -0.1, 0.02));
  for (const y of [0.9, 1.45, 2.0]) { const r = cyl(g, 0.09, 0.09, 2.0, new THREE.MeshStandardMaterial({ color: 0xff7a22, emissive: 0xff4a0a, emissiveIntensity: 1.1 }), 0, y, 0.06, 24); r.rotation.z = H; for (const k of [-1, 1]) cyl(g, 0.12, 0.12, 0.14, metal(), k * 1.05, y, 0.06, 20).rotation.z = H; }
  const w = metal(0xaab3be); for (const k of [-1, 1]) box(g, 0.14, 2.1, 0.55, body, k * 1.19, 1.45, 0, 0.05);
  N(9, i => stick(g, [-1.15, 0.55 + i * 0.23, 0.33], [1.15, 0.55 + i * 0.23, 0.33], 0.016, w, 8)); N(5, i => stick(g, [-1.0 + i * 0.5, 0.45, 0.34], [-1.0 + i * 0.5, 2.45, 0.34], 0.018, w, 8));
  for (const k of [-0.5, 0.5]) cyl(g, 0.13, 0.13, 0.1, dk, k, 2.62, -0.3, 24);
  glow(g, 0, 1.45, 0.2, 2.6);
  cord(g, [[1.1, 0.15, -0.6], [1.8, 0.06, -0.5], [1.9, 0.06, 0.5], [1.5, 0.06, 0.9]]);
  return { heat: [x, 1.45 * s, z + 0.35 * s] };
}
export function washer(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const w = shell(0xf4f4f1), m = metal(0xc3ccd6, { roughness: 0.2 });
  box(g, 2.6, 3.0, 2.2, w, 0, 1.55, 0, 0.14); for (const a of [-1, 1]) cyl(g, 0.12, 0.14, 0.12, shell(0x3a3f47), a * 1.0, 0.04, 0.8, 20);
  box(g, 2.45, 0.5, 0.05, shell(0xdde1e6), 0, 2.75, 1.11, 0.03); cyl(g, 0.2, 0.2, 0.14, m, 0.55, 2.75, 1.17, 40).rotation.x = H; rrect(g, 0.6, 0.24, 0.05, 0.04, basic(0x17324a), -0.25, 2.75, 1.14, 0.01); rrect(g, 0.6, 0.28, 0.05, 0.05, w, -0.92, 2.75, 1.14, 0.02);
  torus(g, 0.82, 0.13, m, 0, 1.35, 1.12); cyl(g, 0.7, 0.7, 0.06, matte(0x2b3947), 0, 1.35, 1.1, 64).rotation.x = H;
  N(22, i => { const a = i * 2.4, r = 0.55 * sqrt((i + 0.5) / 22); ball(g, cos(a) * r, 1.0 + 0.35 * rnd(i) + 0.15 * sin(a) * r, 1.13, 0.2, 0.13, 0.05, matte([0xe0483d, 0x2f7fc1, 0xf3bd3a, 0xf4f1e8, 0x2f9e6e][i % 5])); });
  const d = ball(g, 0, 1.35, 1.14, 0.7, 0.7, 0.24, new THREE.MeshPhysicalMaterial({ color: 0xbfe0ee, roughness: 0.03, transparent: true, opacity: 0.24, clearcoat: 1, depthWrite: false }), 48); quiet(d); d.renderOrder = 6;
  box(g, 0.14, 0.45, 0.12, m, 0.88, 1.35, 1.24, 0.05);
  return { door: [x, 1.35 * s, z + 1.35 * s] };
}
export function iron(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const sole = metal(0xd2d9e0, { roughness: 0.18 }), b = shell(0x2f7fc1), w = shell(0xf4f4f1);
  const flat = (pts, d, m, y) => { const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); sh.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); sh.bezierCurveTo(...pts[4], ...pts[5], ...pts[6]); sh.lineTo(pts[0][0], pts[0][1]); const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 4, curveSegments: 40 }); geo.rotateX(-H); return mesh(g, geo, m, 0, y, 0); };
  const outline = k => [[-1.5 * k, -0.75 * k], [-0.3 * k, -0.85 * k], [0.9 * k, -0.6 * k], [1.7 * k, 0], [0.9 * k, 0.6 * k], [-0.3 * k, 0.85 * k], [-1.5 * k, 0.75 * k]];
  flat(outline(1), 0.14, sole, 0.08); flat(outline(0.93), 0.45, w, 0.3); flat(outline(0.8), 0.25, b, 0.78);
  tube(g, [[-1.05, 0.95, 0], [-1.12, 1.75, 0], [-0.4, 1.95, 0], [0.45, 1.85, 0], [0.95, 1.05, 0]], 0.2, b, { n: 80 });
  cyl(g, 0.28, 0.3, 0.14, w, 0.2, 1.1, 0.0, 32); box(g, 0.3, 0.08, 0.16, sole, 0.75, 1.55, 0, 0.03);
  cord(g, [[-1.1, 1.6, 0], [-1.75, 1.7, 0], [-2.2, 0.9, 0.2], [-1.9, 0.08, 0.8], [-0.8, 0.06, 1.3]]);
  return { sole: [x + 0.8 * s, 0.15 * s, z + 0.55 * s], handle: [x, 1.95 * s, z] };
}
export function speakerBox(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const wd = matte(0xa8723f, { roughness: 0.55 }), dk = shell(0x23272d), m = metal(0xc3ccd6);
  box(g, 2.1, 3.2, 1.7, wd, 0, 1.65, 0, 0.14); rrect(g, 1.85, 2.95, 0.1, 0.05, dk, 0, 1.65, 0.86, 0.02); for (const a of [-1, 1]) cyl(g, 0.14, 0.16, 0.08, dk, a * 0.7, 0.03, 0.5, 20);
  for (const [y, r] of [[1.15, 0.72], [2.5, 0.34]]) { torus(g, r, 0.07, m, 0, y, 0.93); const c = lathe(g, [[r * 0.25, -0.02], [r * 0.6, 0.02], [r * 0.93, 0.1]], shell(0x3a414b, { side: THREE.DoubleSide, roughness: 0.55 }), 0, y, 0.82); c.rotation.x = H; ball(g, 0, y, 0.82, r * 0.34, r * 0.34, r * 0.2, m); torus(g, r * 0.86, 0.05, matte(0x15181c), 0, y, 0.94); }
  for (const [a, b] of [[-0.75, 0.4], [0.75, 0.4], [-0.75, 2.9], [0.75, 2.9]]) cyl(g, 0.06, 0.06, 0.04, m, a, b, 0.9, 16).rotation.x = H;
  return { cone: [x, 1.15 * s, z + s] };
}
export function phone(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const dk = shell(0x23272d);
  const h = grp(g, 0, 0.12, 0); h.rotation.x = -H; rrect(h, 1.6, 3.1, 0.22, 0.12, dk, 0, 0, 0, 0.04);
  quiet(mesh(h, new THREE.PlaneGeometry(1.42, 2.86), basic(0x17324a), 0, 0, 0.105));
  rrect(h, 0.62, 0.95, 0.08, 0.01, basic(0x0c1d2c), 0, 0.15, 0.11, 0.005); quiet(mesh(h, new THREE.PlaneGeometry(0.48, 0.5), basic(0x5fd36a), 0, -0.07, 0.125)); rrect(h, 0.22, 0.1, 0.03, 0.01, basic(0xc9d1da), 0, 0.68, 0.115, 0.005);
  const bolt = new THREE.Shape(); [[0.06, 0.34], [-0.17, -0.04], [-0.02, -0.04], [-0.07, -0.34], [0.17, 0.08], [0.02, 0.08]].forEach(([a, b], i) => i ? bolt.lineTo(a, b) : bolt.moveTo(a, b)); quiet(mesh(h, new THREE.ShapeGeometry(bolt), basic(0xffffff), 0, 0.15, 0.135));
  box(g, 0.34, 0.14, 0.42, shell(0xf4f4f1), 0, 0.14, 1.72, 0.05); cord(g, [[0, 0.14, 1.9], [0.05, 0.09, 2.3], [0.8, 0.07, 2.6], [1.8, 0.07, 2.0], [1.9, 0.07, 0.9]], 0xf4f4f1, 0.06);
  box(g, 0.7, 0.55, 0.7, shell(0xf4f4f1), 1.9, 0.28, 0.6, 0.14); for (const a of [-0.14, 0.14]) box(g, 0.07, 0.07, 0.4, metal(), 1.9 + a, 0.28, 0.1, 0.02);
  return { phone: [x, 0.3 * s, z], charger: [x + 1.9 * s, 0.55 * s, z + 0.6 * s] };
}
export function drill(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const b = shell(0xe0a82e), dk = shell(0x2b313a), m = metal(0x9aa5b3);
  const body = lathe(g, [[0.001, -1.2], [0.42, -1.18], [0.6, -0.95], [0.62, 0.4], [0.5, 0.75], [0.001, 0.75]], b, 0, 0, 0); body.rotation.z = -H;
  const c1 = lathe(g, [[0.46, 0.7], [0.48, 0.8], [0.4, 1.2], [0.001, 1.2]], dk, 0, 0, 0); c1.rotation.z = -H; const c2 = lathe(g, [[0.001, 1.2], [0.28, 1.2], [0.3, 1.3], [0.16, 1.6], [0.001, 1.6]], m, 0, 0, 0, 40); c2.rotation.z = -H;
  stick(g, [1.55, 0, 0], [2.55, 0, 0], 0.07, m); tube(g, N(81, i => { const t = i / 80, a = t * 7 * PI; return [1.65 + t * 0.82, 0.075 * cos(a), 0.075 * sin(a)]; }), 0.028, metal(0x6d7681), { n: 200 });
  N(5, i => box(g, 0.07, 0.6, 0.05, matte(0x23272d), -0.9 + i * 0.16, 0.02, 0.61, 0.02));
  extrude(g, [[-0.55, -0.35], [0.25, -0.35], [-0.05, -1.75], [-0.75, -1.75]], 0.5, dk, 0, 0, 0, 0.12); box(g, 0.16, 0.42, 0.26, shell(RED), 0.28, -0.75, 0, 0.06);
  rrect(g, 1.3, 0.55, 0.12, 0.85, dk, -0.45, -2.15, 0, 0.08); box(g, 1.34, 0.12, 0.98, b, -0.45, -1.95, 0, 0.04);
  return { motor: [x - 0.6 * s, y + 0.55 * s, z], bit: [x + 2.4 * s, y, z], grip: [x - 0.3 * s, y - 1.1 * s, z + 0.35 * s] };
}
export function pcFan(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const dk = shell(0x23272d), bl = shell(0x3a4452, { roughness: 0.4 });
  const sh = new THREE.Shape(), a = 1.5, r = 0.2; sh.moveTo(-a + r, -a); sh.lineTo(a - r, -a); sh.quadraticCurveTo(a, -a, a, -a + r); sh.lineTo(a, a - r); sh.quadraticCurveTo(a, a, a - r, a); sh.lineTo(-a + r, a); sh.quadraticCurveTo(-a, a, -a, a - r); sh.lineTo(-a, -a + r); sh.quadraticCurveTo(-a, -a, -a + r, -a);
  const hole = new THREE.Path(); hole.absarc(0, 0, 1.36, 0, 2 * PI, true); sh.holes.push(hole); for (const i of [-1, 1]) for (const j of [-1, 1]) { const h = new THREE.Path(); h.absarc(i * 1.24, j * 1.24, 0.12, 0, 2 * PI, true); sh.holes.push(h); }
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.55, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 80 }); geo.translate(0, 0, -0.27); mesh(g, geo, dk);
  N(7, i => { const b = grp(g); b.rotation.z = i * 2 * PI / 7; const q = new THREE.Shape(); q.moveTo(0.45, -0.12); q.bezierCurveTo(0.8, -0.5, 1.2, -0.42, 1.28, -0.2); q.bezierCurveTo(1.3, 0.3, 0.95, 0.52, 0.5, 0.26); q.closePath(); mesh(b, new THREE.ExtrudeGeometry(q, { depth: 0.04, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 24 }), bl).rotation.x = 0.42; });
  cyl(g, 0.54, 0.54, 0.5, dk, 0, 0, 0, 48).rotation.x = H; cyl(g, 0.4, 0.4, 0.03, metal(0xc9d1da), 0, 0, 0.27, 48).rotation.x = H;
  for (const [c, k] of [[RED, 0], [0x23272d, 1], [0xf3bd3a, 2]]) cord(g, [[1.0 + k * 0.09, -1.45, -0.1], [1.2 + k * 0.1, -1.9, 0], [1.7 + k * 0.08, -1.75 - k * 0.05, 0.1], [2.1, -1.4 - k * 0.1, 0.1]], c, 0.035);
  box(g, 0.3, 0.4, 0.22, shell(0xf4f4f1), 2.15, -1.45, 0.1, 0.04);
  return { hub: [x, y, z + 0.3 * s], blade: [x + 0.9 * s, y + 0.3 * s, z + 0.2 * s] };
}
// 백열전구와 LED 전구. 같은 밝기
export function homeBulb(p, x, z, kind) {
  const g = grp(p, x, 0, z), dk = shell(0x2b313a), m = metal(0xcfd6de, { roughness: 0.24 });
  lathe(g, [[0.001, 0], [0.95, 0], [1.0, 0.08], [0.85, 0.2], [0.55, 0.3], [0.52, 0.8], [0.001, 0.82]], dk, 0, 0, 0);
  cyl(g, 0.4, 0.4, 0.6, m, 0, 1.05, 0, 48); N(5, i => { const t = torus(g, 0.405, 0.035, m, 0, 0.84 + i * 0.105, 0); t.rotation.x = H + 0.08; });
  if (kind === 'led') {
    lathe(g, [[0.42, 1.33], [0.46, 1.45], [0.62, 1.8], [0.82, 2.2], [0.001, 2.2]], shell(0xf4f4f1), 0, 0, 0);
    lathe(g, [[0.82, 2.2], [0.86, 2.45], [0.77, 2.82], [0.55, 3.08], [0.28, 3.22], [0.001, 3.25]], new THREE.MeshStandardMaterial({ color: 0xfff6d0, emissive: 0xffdc6a, emissiveIntensity: 0.8, roughness: 0.4 }), 0, 0, 0);
  } else {
    const gm = new THREE.MeshPhysicalMaterial({ color: 0xfff0a8, emissive: 0xffd23a, emissiveIntensity: 0.75, transparent: true, opacity: 0.6, roughness: 0.08, depthWrite: false });
    const b = quiet(lathe(g, [[0.4, 1.33], [0.43, 1.5], [0.6, 1.8], [0.86, 2.2], [0.93, 2.55], [0.84, 2.92], [0.58, 3.18], [0.28, 3.31], [0.001, 3.34]], gm, 0, 0, 0)); b.renderOrder = 4;
    const lead = metal(0x6d7681); cyl(g, 0.11, 0.16, 0.6, glass(0x9fc4d6, 0.6), 0, 1.6, 0, 20);
    for (const k of [-1, 1]) tube(g, [[k * 0.08, 1.4, 0], [k * 0.14, 2.0, 0], [k * 0.34, 2.5, 0]], 0.022, lead);
    tube(g, N(141, i => { const t = i / 140, a = t * PI * 22; return [-0.34 + 0.68 * t, 2.5 + 0.075 * cos(a), 0.075 * sin(a)]; }), 0.022, basic(0xff7a00), { n: 420 });
  }
  glow(g, 0, 2.45, -0.3, 4.2);
  return { bulb: [x, 2.5, z + 0.8], base: [x, 0.5, z + 0.6] };
}
// 멀티탭. 구멍 셋. 플러그가 꽂힌 자리를 돌려준다
export function strip(p, x, z) {
  const g = grp(p, x, 0, z), w = shell(0xf4f4f1);
  box(g, 5.0, 0.42, 1.25, w, 0, 0.21, 0, 0.16);
  const spots = [-1.45, -0.2, 1.05].map(a => { cyl(g, 0.42, 0.42, 0.03, shell(0xdde1e6), a, 0.43, 0, 40); return [x + a, 0.43, z]; });
  box(g, 0.34, 0.14, 0.6, shell(0xe0483d, { emissive: 0x7a1008 }), 2.08, 0.46, 0, 0.05);
  cord(g, [[-2.45, 0.2, 0], [-3.2, 0.12, 0.1], [-3.6, 0.1, 0.9], [-3.3, 0.1, 1.8]], 0xe8e5dc, 0.11);
  return { spots };
}
export function crane(p) {
  const yl = shell(0xe0a82e), dk = shell(0x2b313a), m = metal(0x8d98a5);
  box(p, 12, 0.3, 6, matte(0xa89d8a, { roughness: 0.95 }), 0, -0.15, 0, 0.06);
  N(260, i => { const q = ball(p, -5.8 + 11.6 * rnd(i), 0.01, -2.9 + 5.8 * rnd(i + 500), 0.04 + 0.05 * rnd(i + 9), 0.02, 0.04 + 0.04 * rnd(i + 3), matte(0x857a68), 8); return q; });
  for (const k of [-0.8, 0.8]) { box(p, 2.8, 0.6, 0.55, dk, -3.9, 0.3, k, 0.25); N(5, i => cyl(p, 0.2, 0.2, 0.6, m, -4.9 + i * 0.5, 0.3, k + 0.02, 24).rotation.x = H); }
  box(p, 2.5, 1.0, 1.8, yl, -3.9, 1.15, 0, 0.18); box(p, 1.0, 1.2, 0.85, yl, -3.4, 2.2, 0.5, 0.14); box(p, 0.8, 0.8, 0.05, glass(0x8fc3dc, 0.85), -3.38, 2.3, 0.95, 0.03); box(p, 0.7, 0.8, 1.6, dk, -4.95, 1.4, 0, 0.14);
  const a = [-3.6, 1.7, -0.3], b = [1.0, 6.3, 0];
  for (const [dz, dy] of [[-0.3, 0], [0.3, 0], [0, 0.55]]) stick(p, [a[0], a[1] + dy, a[2] + dz], [b[0], b[1] + dy * 0.25, b[2] + dz * 0.4], 0.1, yl, 16);
  N(9, i => { const t = i / 9, u = (i + 0.5) / 9, at = (q, dz, dy) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + dy * (1 - 0.75 * q), a[2] + (b[2] - a[2]) * q + dz * (1 - 0.6 * q)]; stick(p, at(t, -0.3, 0), at(u, 0, 0.55), 0.04, yl, 8); stick(p, at(u, 0, 0.55), at((i + 1) / 9, 0.3, 0), 0.04, yl, 8); stick(p, at(t, 0.3, 0), at((i + 1) / 9, -0.3, 0), 0.03, yl, 8); });
  cyl(p, 0.3, 0.3, 0.3, dk, 1.05, 6.35, 0, 32).rotation.x = H;
  stick(p, [1.35, 6.35, 0], [1.35, 4.2, 0], 0.035, dk, 10);
  torus(p, 0.16, 0.05, dk, 1.35, 4.15, 0); for (const k of [-1, 0, 1]) stick(p, [1.35, 4.05, 0], [1.35 + k * 0.85, 3.36, k ? 0 : 0.6], 0.028, m, 8);
  lathe(p, [[0.001, 2.75], [1.2, 2.75], [1.28, 2.83], [1.28, 3.14], [1.16, 3.28], [0.6, 3.36], [0.35, 3.5], [0.001, 3.5]], shell(0xd9452f), 1.35, 0, 0);
  lathe(p, [[0.001, 2.73], [1.05, 2.73], [1.08, 2.77]], metal(0x6d7681), 1.35, 0, 0);
  cord(p, [[1.6, 3.45, 0], [2.0, 4.3, 0], [1.7, 5.6, 0.1], [1.1, 6.7, 0.2], [-1.4, 4.9, 0.35], [-3.6, 2.9, 0.4]], 0x23272d, 0.05);
  const cols = [0x8d98a5, 0x9a6a4a, 0x6d7681, 0xb4bec9, 0x7a5a48, 0x56626f];
  const scrap = (x, y, z, i, k = 1) => { const g = grp(p, x, y, z); g.rotation.set(rnd(i) * 3, rnd(i + 1) * 6, rnd(i + 2) * 3); g.scale.setScalar(k); const c = metal(cols[i % 6], { roughness: 0.45, metalness: 0.75 }); const t = i % 5; if (t === 0) box(g, 0.9, 0.07, 0.45, c, 0, 0, 0, 0.02); else if (t === 1) cyl(g, 0.09, 0.09, 1.0, c, 0, 0, 0, 16); else if (t === 2) torus(g, 0.25, 0.08, c, 0, 0, 0); else if (t === 3) { box(g, 0.7, 0.1, 0.14, c, 0, 0, 0, 0.02); box(g, 0.14, 0.5, 0.14, c, 0.28, 0.2, 0, 0.02); } else { cyl(g, 0.28, 0.28, 0.14, c, 0, 0, 0, 6); cyl(g, 0.1, 0.1, 0.18, dk, 0, 0, 0, 16); } };
  N(46, i => { const r = 1.05 * sqrt(rnd(i + 40)), q = i * 2.4; scrap(1.35 + cos(q) * r, 2.65 - 0.75 * rnd(i + 60) * (1 - r * 0.5), sin(q) * r * 0.8, i, 0.8); });
  N(130, i => { const r = 1.9 * sqrt(rnd(i + 140)), q = i * 2.4; scrap(2.5 + cos(q) * r, 0.1 + 0.8 * rnd(i + 70) * max(0, 1 - r / 1.9), sin(q) * r * 0.75, i + 200, 0.9); });
  return { magnet: [1.35 + 1.28, 3.0, 0], scrap: [1.35, 2.2, 0.9], pile: [3.4, 0.5, 1.2], cable: [1.9, 4.6, 0.1], wire: [-1.4, 4.9, 0.35] };
}
// 스피커 속 구조(앞을 향해 +x, 반을 잘라 낸 단면)
export function speakerCut(p) {
  const cy = 2.4, g = grp(p, 0, cy, 0); g.rotation.z = -H;
  const half = (pts, mat) => { const m = mesh(g, new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(...q)), 72, H, PI), mat); const sh = new THREE.Shape(pts.map(q => new THREE.Vector2(...q))); for (const k of [1, -1]) { const f = mesh(g, new THREE.ShapeGeometry(sh), mat, 0, 0, 0); f.scale.x = k; } return m; };
  const steel = metal(0x8d98a5, { roughness: 0.35, side: THREE.DoubleSide }), mag = paint(0x6c7686, { side: THREE.DoubleSide }), cone = paint(0xb9c3d1, { side: THREE.DoubleSide, roughness: 0.6 }), cu = metal(0xc9773f, { roughness: 0.3, side: THREE.DoubleSide });
  half([[0, -1.5], [1.5, -1.5], [1.5, -1.2], [0.42, -1.2], [0.42, -0.35], [0, -0.35], [0, -1.5]], steel);
  half([[0.72, -1.2], [1.5, -1.2], [1.5, -0.65], [0.72, -0.65], [0.72, -1.2]], mag);
  half([[0.64, -0.65], [1.5, -0.65], [1.5, -0.4], [0.64, -0.4], [0.64, -0.65]], steel);
  half([[0.46, -0.75], [0.5, -0.75], [0.5, 0.2], [0.46, 0.2], [0.46, -0.75]], paint(0xe7d9b0, { side: THREE.DoubleSide }));
  N(9, i => { const t = torus(g, 0.53, 0.035, cu, 0, -0.66 + i * 0.072, 0); t.geometry.dispose(); t.geometry = new THREE.TorusGeometry(0.53, 0.035, 12, 48, PI); t.rotation.x = H; });
  half([[0.5, 0.15], [1.0, 0.5], [1.7, 1.0], [2.25, 1.55], [2.2, 1.6], [1.62, 1.08], [0.95, 0.6], [0.48, 0.28], [0.5, 0.15]], cone);
  half([[0, 0.62], [0.2, 0.58], [0.38, 0.46], [0.5, 0.25], [0.46, 0.23], [0.34, 0.4], [0.18, 0.51], [0, 0.55], [0, 0.62]], paint(0x56606e, { side: THREE.DoubleSide }));
  half([[2.22, 1.52], [2.42, 1.62], [2.56, 1.6], [2.56, 1.74], [2.4, 1.78], [2.2, 1.6], [2.22, 1.52]], matte(0x49515d, { side: THREE.DoubleSide }));
  const fm = metal(0x8894a6, { roughness: 0.42, side: THREE.DoubleSide });
  half([[1.5, -0.5], [1.68, -0.4], [2.72, 1.56], [2.72, 1.7], [2.56, 1.7], [2.55, 1.58], [1.55, -0.3], [1.5, -0.5]], fm);
  const sp = []; for (let i = 0; i <= 40; i++) sp.push([0.5 + 1.0 * i / 40, -0.05 + 0.05 * sin(i / 40 * PI * 7)]); const back = sp.slice().reverse().map(([a, b]) => [a, b - 0.035]);
  half([...sp, ...back, sp[0]], matte(0xd99a35, { side: THREE.DoubleSide }));
  half([[1.48, -0.1], [1.72, -0.1], [1.72, 0.02], [1.48, 0.02], [1.48, -0.1]], fm);
  for (const k of [-1, 1]) cord(p, [[-0.4, cy + k * 0.54, 0.02], [-0.55, cy + k * 1.0, 0.1], [-1.2, cy + k * 1.5, 0.15], [-2.6, cy - 0.6 + k * 0.25, 0.2], [-3.2, cy - 1.3 + k * 0.2, 0.2]], k > 0 ? RED : 0x23272d, 0.04);
  const P2 = (r, ax) => [ax, cy + r, 0.05];
  return { magnet: P2(1.1, -0.92), coil: P2(-0.55, -0.4), cone: P2(1.4, 0.85), cap: P2(0, 0.6), frame: P2(-2.4, 1.2), spider: P2(-1.1, -0.05), surround: P2(2.45, 1.7), pole: P2(0, -0.8), wire: [-2.6, cy - 0.6, 0.2] };
}
export function magnetClips(p, { on = true } = {}) {
  wood(p, 9.0, 4.4, 0.0, 0.3, 0.2, 0xc99a62);
  const dark = paint(COL.dark), y = 2.9;
  box(p, 1.1, 0.18, 1.0, dark, -2.6, 0.09, -0.9, 0.07); cyl(p, 0.08, 0.08, y + 0.6, metal(), -2.6, (y + 0.6) / 2, -0.9); box(p, 0.32, 0.3, 0.32, dark, -2.6, y + 0.35, -0.9, 0.05); stick(p, [-2.6, y + 0.35, -0.9], [-0.2, y + 0.35, -0.05], 0.06, metal()); box(p, 0.4, 0.26, 0.4, dark, 0, y + 0.35, 0, 0.05);
  const g = grp(p, 0, y - 0.55, 0); g.rotation.z = -H; bolt(g, { len: 1.7, tape: true }); const w = winding(g, { turns: 24, len: 1.5, R: 0.2 });
  g.updateMatrix(); const tr = v => V(v).applyMatrix4(g.matrix).toArray(); const a = tr(w.a), b = tr(w.b), tip = tr([1.27, 0, 0]);
  const bat = holder(p, 2.5, 0.9, { n: 2, marks: 'none' }), sw = knife(p, 2.5, -0.9, { closed: on });
  enamel(p, [a, [a[0] + 0.5, a[1] + 0.25, a[2]], [1.0, 2.2, -0.5], [1.5, 0.8, -1.2], sw.left]);
  enamel(p, [b, [b[0] - 0.5, b[1] - 0.15, b[2] + 0.1], [-0.9, 1.0, 0.6], [-0.2, 0.15, 1.6], [1.0, 0.3, 1.4], bat.left]);
  link(p, [sw.right, [-1, 0, 0]], [bat.right, [-1, 0, 0]], { color: RED, mid: [[5.0, 0.2, -0.5], [5.0, 0.2, 0.6]] });
  if (on) chains(p, tip[0], tip[1] - 0.05, tip[2], [[-0.9, 0, 2], [0.1, 0.1, 3], [1.0, -0.05, 2]], { s: 0.5 });
  pile(p, on ? -0.1 : 0.0, 0.5, 9, { s: 0.5, spread: 0.8 });
  return { magnet: [0.2, y - 0.55, 0.25], tip, clips: [0.45, 1.5, 0.1], pile: [0, 0.1, 1.1], battery: [2.5, 0.8, 1.35] };
}
// 여러 물건(도체와 부도체). 쟁반 위에 일곱 가지
export function materials(p) {
  box(p, 11.6, 0.2, 3.8, matte(0xdfe3e8, { roughness: 0.8 }), 0, -0.1, 0, 0.09);
  const cu = metal(0xc9773f, { roughness: 0.25, metalness: 0.8 }), xs = [-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8];
  tube(p, N(241, i => { const t = i / 240, a = t * 5 * 2 * PI, r = 0.55 + 0.05 * sin(t * 40); return [xs[0] + cos(a) * r, 0.07 + t * 0.2, sin(a) * r]; }), 0.055, cu, { n: 500 });
  tube(p, [[xs[1] - 0.45, 0.14, 1.2], [xs[1] - 0.4, 0.14, -0.3], [xs[1], 0.14, -1.0], [xs[1] + 0.45, 0.14, -0.4], [xs[1] + 0.3, 0.14, 0.4], [xs[1] + 0.35, 0.14, 1.2]], 0.13, matte(0x2d3035, { roughness: 0.6 }), { n: 120 });
  stick(p, [xs[2] - 0.25, 0.18, 1.25], [xs[2] + 0.25, 0.18, -1.25], 0.18, metal(0xd5dbe2, { roughness: 0.38 }));
  const nl = grp(p, xs[3], 0.13, 0); nl.rotation.y = -0.2; const fe = metal(0x7d8793, { roughness: 0.35 }); stick(nl, [0, 0, -1.0], [0, 0, 0.85], 0.1, fe); const tip = cyl(nl, 0.1, 0.004, 0.38, fe, 0, 0, 1.04, 24); tip.rotation.x = H; cyl(nl, 0.26, 0.26, 0.09, fe, 0, 0, -1.03, 32).rotation.x = H;
  glassRod(p, [xs[4] - 0.25, 0.17, 1.25], [xs[4] + 0.25, 0.17, -1.25], 0.16);
  const rl = grp(p, xs[5], 0.08, 0); rl.rotation.y = 0.18; box(rl, 0.72, 0.09, 2.7, new THREE.MeshPhysicalMaterial({ color: 0x46c2a0, roughness: 0.08, transparent: true, opacity: 0.78, clearcoat: 1 }), 0, 0, 0, 0.03); N(27, i => box(rl, i % 5 ? 0.14 : 0.24, 0.012, 0.018, matte(0x14523f), -0.36 + (i % 5 ? 0.08 : 0.13), 0.05, -1.25 + i * 0.096, 0.002));
  const wd = grp(p, xs[6], 0.32, 0); wd.rotation.y = -0.25; box(wd, 0.95, 0.62, 2.3, matte(0xd9a766, { roughness: 0.7 }), 0, 0, 0, 0.06);
  return { copper: [xs[0], 0.35, 0], rubber: [xs[1], 0.3, -1.0], aluminium: [xs[2], 0.36, 0], nail: [xs[3], 0.25, 0], glass: [xs[4], 0.34, 0], plastic: [xs[5], 0.14, 0], wood: [xs[6], 0.65, 0] };
}
// 전선 단면: 겉 고무, 속 구리선 여러 가닥
export function cableCut(p) {
  const y = 1.35, g = grp(p, 0, y, 0), rub = paint(0x2f5d86, { roughness: 0.55, clearcoat: 0.2, side: THREE.DoubleSide }), cu = metal(0xd1824a, { roughness: 0.3, metalness: 0.8 });
  const outer = [[0.001, -2.6], [0.001, -2.6]];
  const sh = lathe(g, [[0.72, -2.6], [1.05, -2.6], [1.1, -2.5], [1.1, 0.55], [1.05, 0.62], [0.72, 0.62], [0.72, -2.6]], rub, 0, 0, 0); sh.rotation.z = -H;
  const end = [[0, 0], ...N(6, i => [0.44 * cos(i * PI / 3), 0.44 * sin(i * PI / 3)])];
  for (const [a, b] of end) { stick(g, [-2.4, a, b], [2.3, a, b], 0.215, cu, 32); ball(g, 2.3, a, b, 0.1, 0.215, 0.215, cu, 24); }
  torus(g, 0.69, 0.035, matte(0xf2efe8), 0.63, 0, 0).rotation.y = H;
  return { copper: [2.3, y + 0.44, 0.2], rubber: [-0.3, y + 1.1, 0] };
}

// ═══ 전기 버스와 차고 ═══
function busWheel(p, x, y, z, r) {
  const g = grp(p, x, y, z); cyl(g, r, r, 0.34, matte(0x1b1e22, { roughness: 0.85 }), 0, 0, 0, 40).rotation.x = H; torus(g, r - 0.06, 0.06, matte(0x23272d), 0, 0, 0.17);
  cyl(g, r * 0.58, r * 0.58, 0.04, metal(0xc3ccd6), 0, 0, 0.18, 40).rotation.x = H; cyl(g, r * 0.2, r * 0.2, 0.1, metal(0x8d98a5), 0, 0, 0.21, 24).rotation.x = H; N(6, i => ball(g, cos(i * PI / 3) * r * 0.37, sin(i * PI / 3) * r * 0.37, 0.2, 0.05, 0.05, 0.03, matte(0x3a424c)));
}
// 전기 버스. 앞이 +x. 원점은 바닥 가운데
export function ebus(p, x, z, { s = 1, turn = 0, color = 0x1f9e8a, lit = true } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn;
  const body = paint(color, { roughness: 0.25 }), w = paint(0xf2f4f3, { roughness: 0.25 }), dk = paint(0x17222c, { roughness: 0.12, clearcoat: 1 });
  const side = (pts, depth, m) => { const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(q => q.length > 2 ? sh.quadraticCurveTo(...q) : sh.lineTo(...q)); const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 5, curveSegments: 24 }); geo.translate(0, 0, -depth / 2); return mesh(g, geo, m); };
  side([[-3.5, 0.55], [3.42, 0.55], [3.55, 0.6, 3.55, 0.85], [3.55, 1.35], [-3.62, 1.35], [-3.62, 0.65], [-3.62, 0.55, -3.5, 0.55]], 1.9, body);
  side([[-3.62, 1.35], [3.55, 1.35], [3.4, 2.75], [3.34, 3.0, 3.05, 3.0], [-3.35, 3.0], [-3.62, 3.0, -3.62, 2.75]], 1.9, w);
  for (const k of [-1, 1]) {
    const glassM = lit ? new THREE.MeshPhysicalMaterial({ color: 0x35546b, emissive: 0xffd58a, emissiveIntensity: 0.3, roughness: 0.08, clearcoat: 1 }) : dk;
    rrect(g, 5.15, 1.02, 0.14, 0.03, dk, -0.72, 2.16, k * 1.04, 0.01);
    N(5, i => rrect(g, 0.92, 0.84, 0.1, 0.02, glassM, -2.78 + i * 1.02, 2.17, k * 1.07, 0.008));
    for (const a of [-2.3, 2.2]) { const t = torus(g, 0.6, 0.07, paint(0x2b313a), a, 0.55, k * 1.04); t.geometry.dispose(); t.geometry = new THREE.TorusGeometry(0.6, 0.07, 12, 48, PI); busWheel(g, a, 0.52, k * 0.98, 0.52); }
    box(g, 6.9, 0.07, 0.02, paint(0xf3bd3a), -0.05, 1.28, k * 1.05, 0.01);
  }
  for (const a of [1.95, 2.6]) { rrect(g, 0.58, 1.9, 0.07, 0.03, dk, a + 0.36, 1.66, 1.07, 0.01); box(g, 0.03, 1.8, 0.02, metal(), a + 0.36, 1.66, 1.1, 0.005); }
  const front = grp(g, 3.52, 2.1, 0); front.rotation.z = 0.1; rrect(front, 1.76, 1.35, 0.14, 0.04, dk, 0.06, 0, 0, 0.02).rotation.y = H;
  box(g, 0.06, 0.26, 1.2, basic(0x123b33), 3.46, 2.86, 0, 0.02); box(g, 0.02, 0.09, 0.85, basic(0xffc94a), 3.5, 2.86, 0, 0.005);
  for (const k of [-1, 1]) { const l = ball(g, 3.62, 0.95, k * 0.68, 0.06, 0.13, 0.19, basic(0xfff3c4)); quiet(l); box(g, 0.06, 0.16, 0.28, basic(0xd23b34), -3.7, 1.0, k * 0.72, 0.02); tube(g, [[3.4, 2.8, k * 0.95], [3.85, 2.75, k * 1.2], [3.9, 2.4, k * 1.22]], 0.04, dk); box(g, 0.14, 0.45, 0.2, dk, 3.9, 2.25, k * 1.22, 0.06); }
  box(g, 3.9, 0.34, 1.55, paint(0xd5dbe0), -0.8, 3.22, 0, 0.14); N(9, i => box(g, 0.03, 0.36, 1.57, matte(0x8d98a5), -2.4 + i * 0.4, 3.22, 0, 0.01)); box(g, 1.1, 0.24, 1.3, paint(0xc3cbd2), 2.0, 3.2, 0, 0.1);
  box(g, 0.34, 0.34, 0.05, paint(0x2b313a), -3.15, 1.0, 1.08, 0.04);
  const c = Math.cos(turn), sn = Math.sin(turn), at = (a, b, d) => [x + (a * c + d * sn) * s, b * s, z + (-a * sn + d * c) * s];
  return { port: at(-3.15, 1.0, 1.15), roof: at(-0.8, 3.45, 0.7), front: at(3.6, 1.5, 0) };
}
export function charger(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const w = paint(0xf2f4f3), dk = paint(0x17222c);
  box(g, 0.95, 0.14, 0.75, matte(0x8a8f96), 0, 0.07, 0, 0.04); box(g, 0.72, 2.1, 0.46, w, 0, 1.17, 0, 0.16); box(g, 0.74, 0.3, 0.48, paint(0x1f9e8a), 0, 2.22, 0, 0.14);
  box(g, 0.48, 0.42, 0.03, dk, 0, 1.72, 0.235, 0.04); quiet(mesh(g, new THREE.PlaneGeometry(0.4, 0.33), basic(0x123b4a), 0, 1.72, 0.256)); N(4, i => quiet(box(g, 0.065, 0.09 + i * 0.045, 0.01, basic(0x6ee07a), -0.13 + i * 0.09, 1.64 + i * 0.022, 0.265, 0.004)));
  ball(g, 0, 1.33, 0.24, 0.05, 0.05, 0.03, basic(0x6ee07a)); box(g, 0.2, 0.34, 0.12, dk, 0.16, 0.92, 0.27, 0.05);
  return { out: [x + 0.16 * s, 0.82 * s, z + 0.34 * s], screen: [x, 1.72 * s, z + 0.26 * s] };
}
export function streetLamp(p, x, z, h = 6.2, dir = 1) {
  const m = metal(0x4a5562, { roughness: 0.45 });
  cyl(p, 0.2, 0.24, 0.3, m, x, 0.15, z, 24); cyl(p, 0.08, 0.13, h, m, x, h / 2, z, 24); tube(p, [[x, h - 0.1, z], [x + dir * 0.25, h + 0.35, z], [x + dir * 1.1, h + 0.42, z]], 0.07, m);
  box(p, 0.85, 0.2, 0.45, paint(0x2b313a), x + dir * 1.35, h + 0.4, z, 0.09); quiet(box(p, 0.6, 0.07, 0.32, basic(0xfff2bc), x + dir * 1.35, h + 0.28, z, 0.03));
  glow(p, x + dir * 1.35, h + 0.22, z + 0.3, 2.3);
  const cone = quiet(mesh(p, new THREE.CylinderGeometry(0.28, 1.9, h + 0.2, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.028, depthWrite: false, side: THREE.DoubleSide }), x + dir * 1.35, (h + 0.25) / 2, z)); cone.renderOrder = 2;
}
// 해 질 무렵 전기 버스 차고. 가운데 정사각형 안에 버스, 충전기, 가로등, 전선이 모인다
export function depot(p) {
  const sc = p.parent, c = document.createElement('canvas'); c.width = 16; c.height = 512; const x2 = c.getContext('2d'), gr = x2.createLinearGradient(0, 0, 0, 512);
  [[0, '#1f3566'], [0.3, '#4a5f96'], [0.5, '#b97f97'], [0.63, '#f3a46b'], [0.72, '#ffd08a'], [1, '#ffd9a0']].forEach(([k, col]) => gr.addColorStop(k, col)); x2.fillStyle = gr; x2.fillRect(0, 0, 16, 512);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; sc.background = tx;
  const flat = (col, o = {}) => matte(col, { roughness: 0.95, ...o });
  N(46, i => { const bx = -13 + i * 0.6 + 0.3 * rnd(i), bh = 1.6 + 1.9 * rnd(i + 5) * (0.6 + 0.4 * sin(i * 1.7)), bw = 0.55 + 0.5 * rnd(i + 2); box(p, bw, bh, 0.4, flat(i % 2 ? 0x4a4a72 : 0x57517a), bx, bh / 2, -12 - (i % 3) * 0.3, 0.04); N(Math.floor(bh * 3), j => { if (rnd(i * 31 + j) < 0.45) quiet(box(p, 0.09, 0.12, 0.02, basic(0xffd98a), bx - bw / 4 + (j % 2) * bw / 2, 0.45 + Math.floor(j / 2) * 0.45, -11.78 - (i % 3) * 0.3, 0.005)); }); });
  const leaf = [0x2e4a44, 0x39574a, 0x44604a];
  N(70, i => { const tx2 = -12 + i * 0.36, r = 0.45 + 0.35 * rnd(i + 11); const g = new THREE.IcosahedronGeometry(r, 3), a = g.attributes.position; for (let k = 0; k < a.count; k++) { const v = new THREE.Vector3().fromBufferAttribute(a, k), n = v.clone().normalize(), f = 1 + 0.2 * sin(n.x * 9 + i) * sin(n.y * 8 + i * 2) + 0.12 * sin(n.z * 14 + n.x * 11); a.setXYZ(k, v.x * f, v.y * f, v.z * f); } g.computeVertexNormals(); mesh(p, g, flat(leaf[i % 3]), tx2, 0.6 + 0.35 * rnd(i), -9.6 - 0.5 * rnd(i + 3)); });
  box(p, 34, 0.6, 46, flat(0x585c66), 0, -0.3, 10, 0.02);
  N(900, i => quiet(ball(p, -12 + 24 * rnd(i), 0.0, -7 + 13 * rnd(i + 1300), 0.025 + 0.03 * rnd(i + 3), 0.008, 0.025 + 0.03 * rnd(i + 8), flat(i % 2 ? 0x6e727c : 0x454953), 6)));
  for (const lx of [-8.2, -2.75, 2.75, 8.2]) box(p, 0.14, 0.02, 7.6, flat(0xe9e3cf), lx, 0.012, -0.6, 0.004);
  box(p, 24, 0.02, 0.16, flat(0xf3bd3a), 0, 0.014, 4.1, 0.004);
  const steel = metal(0x5a6473, { roughness: 0.45 });
  for (const px of [-10.4, -3.9, 2.9, 10.4]) { box(p, 0.3, 4.7, 0.3, steel, px, 2.35, -4.4, 0.05); stick(p, [px, 4.6, -4.4], [px, 4.75, -1.2], 0.09, steel); }
  const roof = grp(p, 0, 5.05, -2.9); roof.rotation.x = -0.02;
  box(roof, 21.4, 0.2, 3.9, paint(0x2f4a5c), 0, 0, 0, 0.06);
  N(14, i => { box(roof, 1.38, 0.06, 3.5, metal(0x2b4c86, { roughness: 0.45 }), -9.75 + i * 1.5, 0.13, 0, 0.02); for (const k of [-0.6, 0.6]) box(roof, 1.38, 0.015, 0.035, metal(0xb9c2cc), -9.75 + i * 1.5, 0.17, k, 0.004); });
  box(roof, 21.4, 0.24, 0.14, paint(0x1f9e8a), 0, -0.03, 2.0, 0.04);
  for (const lx of [-6.5, -0.5, 5.6]) quiet(box(p, 2.8, 0.09, 0.18, basic(0xfff1c2), lx, 4.86, -0.98, 0.03));
  const out = {};
  [[-7.9, 0x2f7fc1], [-0.3, 0x1f9e8a], [7.3, 0x2f7fc1]].forEach(([bx, col], i) => {
    const bus = ebus(p, bx, -1.6, { s: 0.88, turn: -0.66, color: col });
    const ch = charger(p, bx - 3.55, 1.0, 1.0);
    const mid = [(bus.port[0] + ch.out[0]) / 2 + 0.3, 0.09, 2.6];
    tube(p, [ch.out, [ch.out[0] + 0.2, 0.2, ch.out[2] + 0.55], mid, [bus.port[0] - 0.15, 0.12, bus.port[2] + 0.65], bus.port], 0.085, matte(0x1b1e22), { n: 140 });
    if (i === 1) { out.bus = bus.front; out.roof = bus.roof; out.charger = ch.screen; out.cable = mid; out.port = bus.port; }
  });
  streetLamp(p, -6.3, 3.0, 6.3, 1); streetLamp(p, 6.3, 3.0, 6.3, -1);
  box(p, 34, 0.24, 0.3, flat(0xb8b4aa), 0, 0.1, 4.5, 0.06); box(p, 34, 0.16, 12, flat(0x3f5f46), 0, 0.02, 10.6, 0.04);
  grass(p, [-12, 12, 4.75, 9.5], { n: 3200, size: 0.3, cols: [0x5d8a52, 0x6f9c5a, 0x4c7a48, 0x7ca962] });
  for (const [tx3, k] of [[-11.2, 1.5], [-4.6, 1.15], [3.4, 1.25], [11, 1.55]]) tree(p, tx3, 0, -7.6, k);
  for (const bx of [-4.6, -1.6, 1.4, 4.4]) { cyl(p, 0.13, 0.15, 0.6, paint(0xf3bd3a), bx, 0.3, 4.05, 20); cyl(p, 0.135, 0.135, 0.1, paint(0x2b313a), bx, 0.45, 4.05, 20); ball(p, bx, 0.6, 4.05, 0.13, 0.07, 0.13, paint(0xf3bd3a), 20); }
  const wood2 = flat(0x6a5240);
  for (const px of [-9.4, -3.4, 3.4, 9.4]) { cyl(p, 0.11, 0.15, 8.6, wood2, px, 4.3, -6.4, 16); for (const y of [8.35, 7.9]) { box(p, 1.3, 0.1, 0.1, wood2, px, y, -6.4, 0.02); for (const k of [-0.55, 0, 0.55]) cyl(p, 0.05, 0.06, 0.14, paint(0xbfe0ee), px + k, y + 0.11, -6.4, 12); } }
  const wm = basic(0x23283a);
  for (const [a, b] of [[-13, -9.4], [-9.4, -3.4], [-3.4, 3.4], [3.4, 9.4], [9.4, 13]]) for (const y of [8.48, 8.03]) for (const k of [-0.55, 0.55]) quiet(tube(p, N(13, i => { const t = i / 12; return [a + (b - a) * t + k, y - 0.55 * 4 * t * (1 - t), -6.4]; }), 0.017, wm));
  return { ...out, lamp: [-4.95, 6.6, 3.0], wire: [0, 7.5, -6.4] };
}

// ── 손. 사람 몸은 그리지 않고 손목까지만
const SKIN = 0xf2c3a2, SLEEVE = 0x2f6b4a;
const capsule = (p, a, b, r, m) => along(mesh(p, new THREE.CapsuleGeometry(r, V(a).distanceTo(V(b)), 10, 28), m, 0, 0, 0), a, b);
// 가리키는 손: tip 끝이 닿고, dir 쪽(손목 방향)으로 뻗는다
export function pointHand(p, tip, dir, s = 1) {
  const m = matte(SKIN, { roughness: 0.66 }), d = V(dir).normalize(), side = new THREE.Vector3(0, 0, 1).cross(d).normalize(), z = d.clone().cross(side);
  if (side.y > 0) side.negate();
  const at = (u, v = 0, w = 0) => V(tip).addScaledVector(d, u * s).addScaledVector(side, v * s).addScaledVector(z, w * s).toArray();
  capsule(p, at(0.2), at(1.35), 0.19 * s, m); capsule(p, at(1.3), at(2.05), 0.34 * s, m);
  for (const [v, k] of [[0.3, 1], [0.56, 0.9], [0.78, 0.8]]) { capsule(p, at(1.6, v * 0.8), at(1.0 + (1 - k) * 0.5, v), 0.17 * s * k, m); capsule(p, at(1.0 + (1 - k) * 0.5, v), at(1.4, v + 0.08), 0.15 * s * k, m); }
  capsule(p, at(1.9, 0.15, 0.3), at(1.05, 0.28, 0.42), 0.19 * s, m);
  capsule(p, at(2.0, 0.2), at(2.9, 0.2), 0.42 * s, m); capsule(p, at(2.95, 0.2), at(3.7, 0.2), 0.5 * s, matte(SLEEVE));
}
// 두 손가락으로 집은 손: c를 집고, side +1 오른쪽에서
export function pinchHand(p, c, side = 1, s = 1) {
  const m = matte(SKIN, { roughness: 0.66 }), at = (x, y, z) => [c[0] + side * x * s, c[1] + y * s, c[2] + z * s];
  capsule(p, at(0.05, 0.02, 0.24), at(0.6, -0.25, 0.3), 0.17 * s, m); capsule(p, at(0.05, 0.05, -0.24), at(0.65, 0.2, -0.28), 0.17 * s, m);
  capsule(p, at(0.6, -0.25, 0.3), at(1.3, -0.3, 0.1), 0.22 * s, m); capsule(p, at(0.65, 0.2, -0.28), at(1.3, 0.0, -0.1), 0.22 * s, m);
  for (let i = 0; i < 3; i++) capsule(p, at(0.85 + 0.12 * i, -0.55 - 0.22 * i, 0.05), at(1.55, -0.3 - 0.2 * i, 0), 0.16 * s, m);
  capsule(p, at(1.35, -0.3, 0), at(2.2, -0.5, 0), 0.4 * s, m); capsule(p, at(2.25, -0.52, 0), at(3.0, -0.72, 0), 0.48 * s, matte(SLEEVE));
}
// 손바닥을 편 오른손: 손가락은 위(+y), 엄지는 오른쪽(+x), 손바닥은 앞(+z)
export function openRightHand(p) {
  const m = matte(SKIN, { roughness: 0.66 });
  const flat = grp(p, 0, 0, 0); flat.scale.z = 0.42; const q = p; p = flat;
  rrect(p, 1.9, 1.9, 0.55, 0.3, m, 0, 2.15, 0, 0.14);
  [[-0.72, 1.35], [-0.24, 1.75], [0.24, 1.9], [0.72, 1.65]].forEach(([x, L]) => capsule(p, [x, 3.0, 0], [x * 1.05, 3.0 + L, 0], 0.22, m));
  const t = grp(q, 0, 0, 0.18); t.scale.z = 0.7; capsule(t, [0.6, 1.75, 0.12], [1.35, 2.25, 0.15], 0.34, m); capsule(t, [1.35, 2.25, 0.15], [2.25, 2.45, 0.15], 0.25, m);
  capsule(p, [0, 1.25, 0], [0, 0.7, 0], 0.66, m); capsule(p, [0, 0.55, 0], [0, -0.1, 0], 0.82, matte(SLEEVE));
  return { thumb: [2.45, 2.47, 0.15], thumbRoot: [0.9, 2.0, 0.3], finger: [0.25, 5.05, 0], palm: [-0.1, 2.3, 0.35], wrist: [0, 0.8, 0.6] };
}
// 천장 막대에 매단 작은 공들. list = [{px, ang, color, metal}]
export function hungBalls(p, list, { w = 6.4, h = 4.4, L = 2.6, r = 0.42 } = {}) {
  frame(p, w, h);
  return list.map(({ px, ang = 0, color = 0xf1ece0, shiny = false }) => {
    const y = h + 0.06, x = px + sin(ang) * L, cy = y - cos(ang) * L;
    torus(p, 0.075, 0.018, metal(), px, y, 0).rotation.y = H; line(p, [px, y, 0], [x, cy + r - 0.02, 0], matte(0x4a4038), 0.014);
    ball(p, x, cy, 0, r, r, r, shiny ? metal(0xc3ccd6, { roughness: 0.3 }) : matte(color, { roughness: 0.55 }), 48);
    return { c: [x, cy, 0], hook: [px, y, 0], rest: [px, y - L, 0] };
  });
}
// 빨대와 휴지를 두 손으로 문지르기
export function strawRub(p) {
  const a = [-2.6, 2.0, 0], b = [2.4, 2.9, 0], at = t => a.map((v, i) => v + (b[i] - v) * t);
  stick(p, a, b, 0.13, paint(0xf2f2ef, { roughness: 0.2 })); for (let i = 0; i < 11; i++) stick(p, at(0.04 + i * 0.09), at(0.075 + i * 0.09), 0.134, paint(0xe0483d, { roughness: 0.2 }));
  const t = at(0.66); const g = grp(p, t[0], t[1], 0); g.rotation.z = Math.atan2(0.9, 5) - H; lathe(g, [[0.16, -0.8], [0.34, -0.7], [0.46, -0.2], [0.4, 0.2], [0.5, 0.65], [0.2, 0.8]], matte(0xfdfcf8, { roughness: 0.95, side: THREE.DoubleSide }), 0, 0, 0, 14);
  pinchHand(p, [t[0] + 0.35, t[1] - 0.05, 0], 1, 0.95); pinchHand(p, a, -1, 0.95);
  return { straw: at(0.3), tissue: [t[0], t[1] + 0.5, 0] };
}
// 빨대와 휴지가 서로 달라붙은 모습
export function strawStick(p) {
  stick(p, [-0.2, 0.4, 0], [0.5, 4.2, 0], 0.13, paint(0xf2f2ef, { roughness: 0.2 }));
  for (let i = 0; i < 11; i++) { const t = 0.04 + i * 0.09, q = k => [-0.2 + 0.7 * k, 0.4 + 3.8 * k, 0]; stick(p, q(t), q(t + 0.035), 0.134, paint(0xe0483d, { roughness: 0.2 })); }
  const s = grp(p, 0.55, 2.6, 0.05); s.rotation.z = -0.18; lathe(s, [[0.04, -1.1], [0.36, -0.9], [0.44, -0.2], [0.3, 0.4], [0.42, 0.8], [0.06, 1.1]], matte(0xfdfcf8, { roughness: 0.95, side: THREE.DoubleSide }), 0, 0, 0, 14);
  return { straw: [-0.05, 1.2, 0], tissue: [0.75, 2.9, 0] };
}
// 플라스틱 자와 매달린 알루미늄 조각
export function rulerFoil(p) {
  frame(p, 4.6, 4.2, { z: -0.6 }); stick(p, [-0.2, 4.26, -0.6], [-0.2, 4.26, 0], 0.045, metal());
  const fx = 0.35, fy = 1.95; line(p, [-0.2, 4.26, 0], [fx, fy + 0.3, 0], matte(0x4a4038), 0.012);
  const f = box(p, 0.55, 0.6, 0.05, metal(0xd9dfe6, { roughness: 0.34 }), fx, fy, 0, 0.012); f.rotation.z = 0.24; f.rotation.y = -0.4;
  const g = grp(p, 2.15, 1.95, 0); g.rotation.z = 0.12; box(g, 2.9, 0.62, 0.09, new THREE.MeshPhysicalMaterial({ color: 0x46c2a0, roughness: 0.08, transparent: true, opacity: 0.82, clearcoat: 1 }), 0, 0, 0, 0.03);
  for (let i = 0; i < 27; i++) box(g, 0.018, i % 5 ? 0.14 : 0.24, 0.012, matte(0x14523f), -1.3 + i * 0.1, 0.31 - (i % 5 ? 0.08 : 0.13), 0.05, 0.002);
  pinchHand(p, [3.55, 2.12, 0], 1, 0.9);
  return { foil: [fx, fy, 0], ruler: [2.0, 1.95, 0], hook: [-0.2, 4.26, 0] };
}
// 수도꼭지의 가는 물줄기가 대전된 막대 쪽(왼쪽)으로 휜다
export function tapWater(p) {
  const chrome = metal(0xd5dce3, { roughness: 0.16 });
  tube(p, [[2.6, 3.2, 0], [2.55, 4.6, 0], [1.9, 5.15, 0], [0.9, 5.15, 0], [0.55, 4.85, 0], [0.55, 4.45, 0]], 0.22, chrome, { n: 80 });
  cyl(p, 0.27, 0.27, 0.22, chrome, 0.55, 4.4, 0, 40); cyl(p, 0.4, 0.46, 0.3, chrome, 2.6, 3.15, 0, 40); box(p, 0.95, 0.16, 0.18, chrome, 2.2, 5.45, 0, 0.06); cyl(p, 0.09, 0.09, 0.4, chrome, 2.2, 5.22, 0, 24);
  const w = new THREE.MeshPhysicalMaterial({ color: 0x4aa7e0, roughness: 0.05, transparent: true, opacity: 0.8, clearcoat: 1 });
  const path = [[0.55, 4.3, 0], [0.54, 3.7, 0], [0.42, 3.0, 0], [0.12, 2.3, 0], [0.02, 1.7, 0], [0.2, 1.0, 0], [0.34, 0.45, 0]];
  tube(p, path, 0.085, w, { n: 100 });
  const basin = metal(0xbcc5cf, { roughness: 0.3, side: THREE.DoubleSide }); lathe(p, [[0.001, 0.02], [1.35, 0.03], [1.75, 0.25], [1.9, 0.75], [1.98, 0.77]], basin, 0.55, 0, 0, 72);
  plasticRod(p, [-3.3, 1.55, 0.1], [-0.62, 2.45, 0.05], 0.17); pinchHand(p, [-3.0, 1.65, 0.1], -1, 0.85);
  return { water: [0.12, 2.3, 0], straight: [0.55, 1.3, 0], rod: [-1.5, 2.15, 0.1], rodTip: [-0.62, 2.45, 0.05], nozzle: [0.55, 4.3, 0] };
}
// 휴대 전화 화면에 손가락과 마른 나무젓가락
export function phoneTouch(p) {
  const dk = shell(0x23272d);
  for (const [x, k] of [[-2.0, 'f'], [2.0, 's']]) { const g = grp(p, x, 0.12, 0); g.rotation.x = -H; rrect(g, 2.0, 3.4, 0.26, 0.14, dk, 0, 0, 0, 0.04); quiet(mesh(g, new THREE.PlaneGeometry(1.78, 3.1), basic(0x3f7fb5), 0, 0, 0.125));
    for (let i = 0; i < 9; i++) rrect(g, 0.36, 0.36, 0.09, 0.012, basic([0xffd36b, 0x7ddc8a, 0xf28b7d][i % 3]), -0.55 + 0.55 * (i % 3), 0.95 - 0.62 * Math.floor(i / 3), 0.133, 0.004); }
  pointHand(p, [-2.0, 0.34, 0.45], [-0.75, 0.6, 0.45], 0.75);
  const wd = matte(0xd9a766, { roughness: 0.7 }); stick(p, [2.0, 0.26, 0.45], [2.75, 2.4, 1.15], 0.09, wd); pinchHand(p, [2.6, 1.98, 1.01], 1, 0.7);
  return { finger: [-2.0, 0.34, 0.45], stick: [2.0, 0.26, 0.45], phoneL: [-2.0, 0.3, -1.2], phoneR: [2.0, 0.3, -1.2] };
}
// 벽 콘센트에서 마른 손으로 플러그 머리를 잡고 뽑기
export function unplug(p) {
  box(p, 3.4, 3.8, 0.3, matte(0xf3ead9, { roughness: 0.9 }), -1.3, 2.0, -0.6, 0.06);
  rrect(p, 1.5, 1.5, 0.22, 0.14, shell(0xfafaf7), -1.3, 2.3, -0.38, 0.04); cyl(p, 0.46, 0.46, 0.04, shell(0xe2e5ea), -1.3, 2.3, -0.27, 48).rotation.x = H;
  for (const s of [-1, 1]) cyl(p, 0.09, 0.09, 0.03, matte(0x23272d), -1.3, 2.3 + s * 0.2, -0.245, 24).rotation.x = H;
  const w = shell(0xf2efe8); for (const s of [-1, 1]) stick(p, [-0.62, 2.3 + s * 0.2, 0.2], [-1.05, 2.3 + s * 0.2, -0.12], 0.065, metal(0xd9b25a));
  stick(p, [-0.62, 2.3, 0.2], [0.05, 2.3, 0.85], 0.38, w);
  cord(p, [[0.05, 2.3, 0.85], [0.6, 1.9, 1.3], [0.4, 0.8, 1.4], [-0.6, 0.3, 1.2]], 0xe8e5dc, 0.11);
  pinchHand(p, [-0.28, 2.3, 0.55], 1, 0.95);
  return { plug: [-0.28, 2.3, 0.55], outlet: [-1.3, 2.3, -0.3] };
}
// 빗과 머리카락 다발
export function combHair(p) {
  const hair = matte(0x4a2f22, { roughness: 0.55 });
  for (let i = 0; i < 60; i++) { const x = -1.3 + 2.6 * rnd(i), z = -0.3 + 0.6 * rnd(i + 9), top = 2.55 + 0.25 * rnd(i + 3); tube(p, [[x * 1.25 - 0.15, 0.2, z], [x, 0.9 + 0.3 * rnd(i + 1), z], [x * 0.8 + 0.1, 1.8, z * 0.6], [x * 0.85, top, z * 0.4]], 0.014, hair, { n: 30 }); }
  box(p, 3.6, 0.5, 1.0, matte(0xa8723f), 0, 0.12, 0, 0.14);
  const c = paint(0x2f7fc1, { roughness: 0.2 }); box(p, 3.0, 0.5, 0.16, c, 0.15, 3.65, 0.1, 0.1); for (let i = 0; i < 24; i++) box(p, 0.055, 0.75, 0.11, c, -1.2 + i * 0.118, 3.05, 0.1, 0.022);
  return { comb: [0.2, 3.65, 0.2], hair: [-0.3, 1.5, 0.3] };
}
// 고무장갑, 손잡이에 고무를 씌운 펜치, 피복 전선
export function tools(p) {
  box(p, 9.4, 0.2, 3.8, matte(0xd9a766), 0, -0.1, 0, 0.08);
  const rub = matte(0xf0a52e, { roughness: 0.5 });
  for (const [x, a] of [[-3.3, 0.2], [-2.2, -0.12]]) { const g = grp(p, x, 0.18, 0.2); g.rotation.y = a; rrect(g, 1.0, 0.24, 0.1, 0.9, rub, 0, 0, 0, 0.06); for (let i = 0; i < 4; i++) capsule(g, [-0.33 + i * 0.22, 0, -0.45], [-0.36 + i * 0.245, 0, -1.25 + 0.1 * Math.abs(i - 1.5)], 0.1, rub); capsule(g, [0.4, 0, 0.0], [0.85, 0, -0.45], 0.12, rub); capsule(g, [0, 0, 0.4], [0, 0, 1.0], 0.33, rub); cyl(g, 0.42, 0.45, 0.2, matte(0xd98d1a), 0, 0, 1.3, 32).rotation.x = H; }
  const st = metal(0x8d98a5, { roughness: 0.35 }), red = paint(0xd23b35, { roughness: 0.3 });
  for (const s of [-1, 1]) { tube(p, [[0.2 + s * 0.1, 0.2, -0.35], [0.2 - s * 0.14, 0.2, -0.9], [0.2 - s * 0.1, 0.2, -1.45]], 0.1, st, { n: 30 }); tube(p, [[0.2 - s * 0.05, 0.2, -0.35], [0.2 + s * 0.45, 0.2, 0.3], [0.2 + s * 0.5, 0.2, 1.45]], 0.1, st, { n: 30 }); tube(p, [[0.2 + s * 0.4, 0.2, 0.15], [0.2 + s * 0.52, 0.2, 0.7], [0.2 + s * 0.5, 0.2, 1.5]], 0.17, red, { n: 40 }); }
  cyl(p, 0.16, 0.16, 0.12, metal(0x5a6473), 0.2, 0.28, -0.4, 32);
  const cu = metal(0xd1824a, { roughness: 0.3 }), bl = matte(0x2f5d86, { roughness: 0.5 });
  tube(p, N(121, i => { const t = i / 120, a = t * 3 * 2 * PI; return [3.0 + cos(a) * 0.85, 0.12 + t * 0.2, sin(a) * 0.85]; }), 0.1, bl, { n: 260 });
  tube(p, [[3.85, 0.34, 0], [4.0, 0.34, 0.6], [3.75, 0.34, 1.25]], 0.1, bl); stick(p, [3.75, 0.34, 1.25], [3.6, 0.34, 1.55], 0.055, cu);
  return { gloves: [-2.7, 0.35, -0.6], pliers: [0.2, 0.35, 0.8], wire: [3.0, 0.4, -0.85] };
}
// 풍선과 머리카락 다발
export function balloonHair(p) {
  const hair = matte(0x4a2f22, { roughness: 0.55 });
  for (let i = 0; i < 90; i++) { const x = -2.0 + 1.5 * rnd(i), z = -0.4 + 0.8 * rnd(i + 9), k = rnd(i + 4); tube(p, [[x, 0.25, z], [x - 0.05, 1.4, z], [x + 0.25 + 0.2 * k, 2.3 + 0.4 * k, z * 0.7], [x + 0.75 + 0.5 * k, 2.7 + 1.1 * k, z * 0.5]], 0.012, hair, { n: 30 }); }
  box(p, 2.2, 0.5, 1.2, matte(0xa8723f), -1.25, 0.12, 0, 0.16);
  const b = balloon(p, 1.45, 3.15, 0, 0xe0483d, { s: 1.0, tilt: -0.5 });
  return { balloon: b.center, hair: [-1.4, 1.3, 0.4] };
}
// 장식용 꼬마전구를 한 줄로 이은 것. 전구 하나가 깨졌고 모두 꺼져 있다
export function decoString(p) {
  const wire2 = matte(0x2e5b3a, { roughness: 0.5 }), cols = [0xd8584c, 0xe6b23c, 0x4f9e63, 0x4d82c4, 0xd8584c, 0xe6b23c, 0x4f9e63];
  const pts = x => 3.0 - 0.55 * sin((x + 4.2) / 8.4 * PI);
  tube(p, [[-4.9, 3.5, 0], ...N(29, i => { const x = -4.2 + i * 0.3; return [x, pts(x), 0]; }), [4.9, 3.5, 0]], 0.055, wire2, { n: 200 });
  const at = {};
  cols.forEach((c, i) => { const x = -3.6 + i * 1.2, y = pts(x); cyl(p, 0.17, 0.17, 0.34, wire2, x, y - 0.17, 0, 24);
    if (i === 4) { cyl(p, 0.12, 0.17, 0.2, new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: 0.75, roughness: 0.1 }), x, y - 0.44, 0, 7); line(p, [x - 0.06, y - 0.34, 0], [x - 0.05, y - 0.68, 0], metal(0x6d7681), 0.012); line(p, [x + 0.06, y - 0.34, 0], [x + 0.08, y - 0.56, 0], metal(0x6d7681), 0.012); at.broken = [x, y - 0.5, 0]; }
    else { ball(p, x, y - 0.66, 0, 0.27, 0.38, 0.27, new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.06, transparent: true, opacity: 0.82, clearcoat: 1 }), 32); if (i === 1) at.bulb = [x, y - 0.66, 0]; } });
  return { ...at, left: [-4.9, 3.5, 0], right: [4.9, 3.5, 0] };
}
// 전기가 통하는지 알아보는 회로: 전지·전구·집게 사이가 비어 있고 앞에 여섯 물체
export function tester(p) {
  wood(p, 11.4, 7.0, 0, 0, 0.3, 0xe2bf8c);
  const bat = holder(p, -2.6, -2.0, { n: 2, marks: 'none' }), L = lamp(p, 2.6, -2.0, 0);
  wire(p, [bat.right, [-0.2, 0.2, -2.0], L.left], BLACK, 0.06);
  const clipAt = (x, s) => { const g = grp(p, x, 0.2, -0.1); box(g, 0.55, 0.2, 0.28, paint(s < 0 ? 0xd23b35 : 0x23272d), s * 0.25, 0, 0, 0.06); box(g, 0.42, 0.06, 0.2, metal(0xc4ccd6), -s * 0.18, 0.08, 0, 0.02); box(g, 0.42, 0.06, 0.2, metal(0xc4ccd6), -s * 0.18, -0.06, 0, 0.02); };
  clipAt(-1.1, -1); clipAt(1.1, 1);
  wire(p, [bat.left, [-4.7, 0.2, -1.9], [-4.6, 0.2, -0.3], [-2.6, 0.2, -0.1], [-1.55, 0.2, -0.1]], RED, 0.06);
  wire(p, [L.right, [4.7, 0.2, -1.9], [4.6, 0.2, -0.3], [2.6, 0.2, -0.1], [1.55, 0.2, -0.1]], BLACK, 0.06);
  const xs = [-4.5, -2.7, -0.9, 0.9, 2.7, 4.5], z = 2.1, cu = metal(0xc9773f, { roughness: 0.25, metalness: 0.8 });
  tube(p, [[xs[0] - 0.5, 0.1, z + 0.8], [xs[0] - 0.15, 0.1, z - 0.2], [xs[0] + 0.3, 0.1, z - 0.6], [xs[0] + 0.55, 0.1, z + 0.6]], 0.075, cu, { n: 80 });
  stick(p, [xs[1] - 0.25, 0.14, z + 0.8], [xs[1] + 0.25, 0.14, z - 0.8], 0.14, metal(0xd5dbe2, { roughness: 0.38 }));
  stick(p, [xs[2] - 0.25, 0.1, z + 0.8], [xs[2] + 0.25, 0.1, z - 0.8], 0.075, metal(0x4a4f57, { roughness: 0.3 }));
  torus(p, 0.62, 0.065, matte(0xd8584c, { roughness: 0.6 }), xs[3], 0.08, z).rotation.x = H;
  glassRod(p, [xs[4] - 0.25, 0.15, z + 0.8], [xs[4] + 0.25, 0.15, z - 0.8], 0.14);
  const rl = grp(p, xs[5], 0.08, z); rl.rotation.y = -0.3; box(rl, 0.6, 0.09, 1.9, new THREE.MeshPhysicalMaterial({ color: 0x46c2a0, roughness: 0.08, transparent: true, opacity: 0.8, clearcoat: 1 }), 0, 0, 0, 0.03); for (let i = 0; i < 18; i++) box(rl, i % 5 ? 0.12 : 0.2, 0.012, 0.018, matte(0x14523f), -0.3 + (i % 5 ? 0.07 : 0.11), 0.05, -0.85 + i * 0.1, 0.002);
  return { gapL: [-0.85, 0.2, -0.1], gapR: [0.85, 0.2, -0.1], gap: [0, 0.2, -0.1], copper: [xs[0], 0.15, z + 1.0], aluminium: [xs[1], 0.15, z + 1.0], lead: [xs[2], 0.15, z + 1.0], rubber: [xs[3], 0.15, z + 1.0], glass: [xs[4], 0.15, z + 1.0], plastic: [xs[5], 0.15, z + 1.0], bulb: L.bulb, battery: [-2.6, 0.7, -2.0] };
}
// 평행한 두 금속판 사이에 실로 매단 금속 공
export function platesBall(p) {
  wood(p, 8.4, 3.6, 0, 0, 0, 0xc99a62);
  const m = metal(0xc3ccd6, { roughness: 0.32 });
  for (const s of [-1, 1]) { insulStand(p, s * 2.3, 0, 1.2); box(p, 0.18, 2.8, 2.0, m, s * 2.3, 2.6, 0, 0.06); }
  frame(p, 7.4, 4.8, { z: -1.5 }); stick(p, [0, 4.86, -1.5], [0, 4.86, 0], 0.045, metal());
  line(p, [0, 4.86, 0], [0, 2.7, 0], matte(0x4a4038), 0.014); ball(p, 0, 2.45, 0, 0.3, 0.3, 0.3, metal(0xd5dce3, { roughness: 0.22 }), 48);
  return { ball: [0, 2.45, 0], hook: [0, 4.86, 0], left: [-2.3, 2.6, 0], right: [2.3, 2.6, 0], leftTop: [-2.3, 4.0, 0], rightTop: [2.3, 4.0, 0], standL: [-2.3, 0.6, 0.6], standR: [2.3, 0.6, 0.6] };
}
// 패러데이의 회전 장치: 수은 그릇 가운데 세운 자석, 위에 매단 도선이 자석 둘레를 돈다
export function faraday(p) {
  wood(p, 6.4, 4.6, 0, 0, 0, 0xc99a62);
  const gl = new THREE.MeshPhysicalMaterial({ color: 0xbfe6f0, roughness: 0.04, transparent: true, opacity: 0.22, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  quiet(lathe(p, [[1.85, 0.05], [1.9, 1.05]], gl, 0, 0, 0, 72)); torus(p, 1.9, 0.035, glass(0x9fd0e0, 0.7), 0, 1.05, 0).rotation.x = H;
  cyl(p, 1.83, 1.83, 0.5, metal(0xc8ced6, { roughness: 0.12, metalness: 0.9 }), 0, 0.28, 0, 72);
  cyl(p, 0.3, 0.3, 0.9, paint(COL.s), 0, 0.55, 0, 40); cyl(p, 0.3, 0.3, 0.9, paint(COL.n), 0, 1.45, 0, 40);
  box(p, 1.0, 0.18, 0.9, paint(COL.dark), -2.7, 0.09, -1.2, 0.07); cyl(p, 0.09, 0.09, 4.8, metal(), -2.7, 2.5, -1.2); stick(p, [-2.7, 4.7, -1.2], [0, 4.7, 0], 0.07, metal());
  const cu = metal(0xc9773f, { roughness: 0.25, metalness: 0.75 }), end = [1.15, 0.55, 0.35];
  torus(p, 0.12, 0.03, cu, 0, 4.58, 0); stick(p, [0, 4.5, 0], end, 0.06, cu);
  const ring = quiet(torus(p, 1.2, 0.012, basic(0x7a4a2a, { transparent: true, opacity: 0.55 }), 0, 0.56, 0)); ring.rotation.x = H;
  return { pivot: [0, 4.6, 0], tip: end, magnet: [0, 1.9, 0], N: [0, 1.6, 0.3], S: [0, 0.65, 0.3], mercury: [-1.3, 0.55, 0.6], wire: [0.55, 2.6, 0.17], orbitL: [-1.2, 0.56, 0], orbitF: [0, 0.56, 1.2] };
}
