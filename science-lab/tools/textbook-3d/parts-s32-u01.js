// 교재 3D 부품: 3-2 1단원 「물체와 물질」(생활 물건, 같은 모양 막대, 컵, 한옥, 바퀴, 달걀 상자).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal } from './parts.js';
import { seed, W, ball, drop } from './parts-water.js';
import { tr, od, hush, hoop, vessel } from './parts-gas.js';
const PI = Math.PI, H = PI / 2;
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const WOOD = 0xd8a565, GRAIN = 0xa9743f, STEEL = 0xb6c0cc, RUBBER = 0x3b3a39;
const shapeOf = pts => new THREE.Shape(pts.map(q => new THREE.Vector2(...q)));
export function extrude(p, shape, d, mat, x = 0, y = 0, z = 0, bevel = 0.05) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 40 }); g.translate(0, 0, -d / 2); return mesh(p, g, mat, x, y, z);
}
// 나뭇결이 있는 토막. 가운데가 (x, y, z)
export function wood(p, w, h, d, x, y, z, { c = WOOD, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; box(g, w, h, d, matte(c, { roughness: 0.62 }), 0, 0, 0, Math.min(0.06, h / 5));
  const m = matte(GRAIN, { roughness: 0.7 });
  N(4, i => { const yy = -h / 2 + h * (i + 0.6) / 4.4; const pts = N(14, k => [-w / 2 + 0.05 + (w - 0.1) * k / 13, yy + 0.035 * h * Math.sin(k * 0.8 + i * 2), d / 2 + 0.004]); tube(g, pts, 0.008, m); });
  N(3, i => { const zz = -d / 2 + d * (i + 0.7) / 3.4; const pts = N(14, k => [-w / 2 + 0.05 + (w - 0.1) * k / 13, h / 2 + 0.003, zz + 0.04 * d * Math.sin(k * 0.7 + i * 3)]); tube(g, pts, 0.007, m); });
  N(3, i => { const r = 0.09 + i * 0.1; const t = torus(g, r * Math.min(h, d), 0.007, m, w / 2 + 0.003, 0, 0); t.rotation.y = H; });
  return g;
}
// 금속 숟가락(눕힌 모습)
export function spoon(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const m = metal(0xc9d0d8, { roughness: 0.18 });
  const b = mesh(g, new THREE.SphereGeometry(0.55, 40, 24, 0, 2 * PI, H, H), metal(0xc9d0d8, { roughness: 0.18, side: THREE.DoubleSide }), -0.95, 0.24, 0); b.scale.set(1.25, 0.42, 0.85);
  const t = torus(g, 0.55, 0.035, m, -0.95, 0.24, 0); t.rotation.x = H; t.scale.set(1.25, 0.85, 1);
  tube(g, [[-0.28, 0.22, 0], [0.15, 0.1, 0], [0.8, 0.16, 0], [1.6, 0.12, 0]], 0.075, m, { n: 50 });
  ball(g, 1.65, 0.12, 0, 0.3, 0.07, 0.19, m); return g;
}
// 고무 장갑(세워 놓은 모습)
export function glove(p, x, y, z, s = 1, c = 0xe0607c, turn = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const m = paint(c, { roughness: 0.42 });
  const q = new THREE.Shape(); q.moveTo(-0.42, 0); q.lineTo(-0.48, 0.95); q.bezierCurveTo(-0.62, 1.15, -0.66, 1.3, -0.62, 1.55);
  const fing = [[-0.62, -0.36, 2.45], [-0.32, -0.04, 2.72], [0.0, 0.29, 2.62], [0.33, 0.6, 2.22]];
  for (const [a, b, h] of fing) { q.lineTo(a, h - 0.15); q.quadraticCurveTo((a + b) / 2, h + 0.17, b, h - 0.15); q.lineTo(b + 0.01, 1.66); }
  q.lineTo(0.64, 1.38); q.bezierCurveTo(0.72, 1.55, 0.86, 1.9, 1.02, 1.92); q.quadraticCurveTo(1.28, 1.9, 1.18, 1.6); q.bezierCurveTo(1.05, 1.2, 0.85, 0.85, 0.47, 0.55); q.lineTo(0.42, 0); q.closePath();
  extrude(g, q, 0.14, m, 0, 0.06, 0, 0.11); box(g, 1.02, 0.24, 0.42, paint(c, { roughness: 0.6 }), 0, 0.14, 0, 0.1); return g;
}
// 비닐 장갑(얇고 비쳐 보임)
export function thinGlove(p, x, y, z, s = 1) { const g = glove(p, x, y, z, s, 0xffffff); g.traverse(o => { if (o.isMesh) o.material = od(o, 4).material = tr(0xbcd4dc, 0.34); }); const e = o => tube(g, o, 0.012, tr(0x7f9ea8, 0.85)); e([[-0.5, 0.1, 0.2], [-0.56, 1.0, 0.2], [-0.72, 1.55, 0.2], [-0.72, 2.3, 0.2], [-0.49, 2.66, 0.2], [-0.33, 2.3, 0.2]]); e([[-0.34, 2.45, 0.2], [-0.18, 2.95, 0.2], [0.0, 2.6, 0.2], [0.14, 2.85, 0.2], [0.32, 2.45, 0.2], [0.46, 2.45, 0.2], [0.66, 2.15, 0.2], [0.7, 1.55, 0.2], [1.05, 2.02, 0.2], [1.28, 1.7, 0.2], [0.95, 0.95, 0.2], [0.52, 0.5, 0.2], [0.5, 0.1, 0.2]]); return g; }
// 플라스틱 바구니
export function basket(p, x, z, s = 1, c = 0x3f9a6e, y = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = paint(c, { roughness: 0.3 }), w = 2.3, d = 1.6, h = 1.15, k = 0.86;
  box(g, w * k, 0.1, d * k, m, 0, 0.06, 0, 0.04);
  for (const zz of [-1, 1]) N(9, i => line(g, [(-w / 2 + w * i / 8) * k, 0.08, zz * d / 2 * k], [-w / 2 + w * i / 8, h, zz * d / 2], m, 0.055));
  for (const xx of [-1, 1]) N(6, i => line(g, [xx * w / 2 * k, 0.08, (-d / 2 + d * i / 5) * k], [xx * w / 2, h, -d / 2 + d * i / 5], m, 0.055));
  for (const zz of [-1, 1]) { box(g, w + 0.14, 0.17, 0.14, m, 0, h, zz * d / 2, 0.06); line(g, [-w / 2 * 0.93, h * 0.52, zz * d / 2 * 0.93], [w / 2 * 0.93, h * 0.52, zz * d / 2 * 0.93], m, 0.045); }
  for (const xx of [-1, 1]) { box(g, 0.14, 0.17, d, m, xx * w / 2, h, 0, 0.06); tube(g, [[xx * (w / 2 + 0.03), h, -0.38], [xx * (w / 2 + 0.28), h + 0.06, -0.2], [xx * (w / 2 + 0.28), h + 0.06, 0.2], [xx * (w / 2 + 0.03), h, 0.38]], 0.07, m); }
  return g;
}
// 고무 공
export function rball(p, x, y, z, r = 0.8, c = 0xd2553f) { const g = grp(p, x, y + r, z); ball(g, 0, 0, 0, r, r, r, matte(c, { roughness: 0.55 })); const t = torus(g, r * 0.992, r * 0.028, matte(0xf1e6cc), 0, 0, 0); t.rotation.x = 1.15; const t2 = torus(g, r * 0.992, r * 0.028, matte(0xf1e6cc), 0, 0, 0); t2.rotation.set(0.3, 1.3, 0); return g; }
// 책
export function book(p, x, y, z, { c = 0x2f6b4a, w = 2, h = 0.45, d = 1.45, turn = 0 } = {}) { const g = grp(p, x, y, z); g.rotation.y = turn; box(g, w, 0.07, d, paint(c), 0, 0.035, 0, 0.02); box(g, w, 0.07, d, paint(c), 0, h - 0.035, 0, 0.02); box(g, 0.1, h, d, paint(c), -w / 2 + 0.05, h / 2, 0, 0.04); box(g, w - 0.16, h - 0.13, d - 0.1, matte(0xfbf6e9), 0.03, h / 2, 0, 0.01); N(4, i => line(g, [-w / 2 + 0.12, 0.1 + i * 0.075, d / 2 - 0.045], [w / 2 - 0.08, 0.1 + i * 0.075, d / 2 - 0.045], matte(0xd9cfb8), 0.006)); box(g, w * 0.5, 0.02, d * 0.3, matte(0xf6e2a8), 0.05, h + 0.005, -d * 0.1, 0.008); return g; }
// 유리컵 속 물까지
export function glassCup(p, x, y, z, { r = 0.72, h = 1.9, water = 0 } = {}) { const g = grp(p, x, y, z); vessel(g, [[0.001, 0.04], [r * 0.78, 0.04], [r * 0.82, 0.18], [r, h]], { o: 0.2, lip: 0.045, t: 0.025 }); od(cyl(g, r * 0.8, r * 0.77, 0.14, tr(0x9fc8d6, 0.55), 0, 0.11, 0), 2); if (water) { od(cyl(g, r * 0.95, r * 0.8, water, tr(W.water, 0.55), 0, 0.18 + water / 2, 0), 2); od(cyl(g, r * 0.95, r * 0.95, 0.014, tr(W.top, 0.9), 0, 0.18 + water, 0), 3); } for (const a of [-0.62, 0.55]) od(line(g, [Math.sin(a) * r * 0.82, 0.3, Math.cos(a) * r * 0.82], [Math.sin(a) * r, h - 0.15, Math.cos(a) * r], tr(0xffffff, 0.6), 0.03), 9); return g; }
export function plasticCup(p, x, y, z, { r = 0.72, h = 1.9, c = 0xe8a33d } = {}) { const g = grp(p, x, y, z); lathe(g, [[0, 0.06], [r * 0.74, 0.06], [r * 0.95, h], [r, h + 0.03], [r * 1.04, h], [r * 0.8, 0], [0, 0]], paint(c, { roughness: 0.3, side: THREE.DoubleSide })); torus(g, r, 0.06, paint(c), 0, h, 0).rotation.x = H; return g; }
export function paperCup(p, x, y, z, { r = 0.72, h = 1.9 } = {}) { const g = grp(p, x, y, z); lathe(g, [[0, 0.16], [r * 0.64, 0.16], [r * 0.97, h], [r, h], [r * 0.69, 0], [r * 0.62, 0]], matte(0xfdfaf2, { side: THREE.DoubleSide })); torus(g, r, 0.055, matte(0xffffff), 0, h, 0).rotation.x = H; lathe(g, [[r * 0.775, 0.55], [r * 0.905, 1.35]], matte(0x2f6b4a, { side: THREE.DoubleSide })).scale.set(1.012, 1, 1.012); return g; }
export function metalCup(p, x, y, z, { r = 0.72, h = 1.9 } = {}) { const g = grp(p, x, y, z), m = metal(0xc5ccd4, { roughness: 0.28, side: THREE.DoubleSide }); lathe(g, [[0, 0.1], [r * 0.82, 0.1], [r * 0.94, h], [r * 0.98, h + 0.02], [r, h], [r * 0.88, 0.04], [r * 0.82, 0], [0, 0]], m); torus(g, r * 0.97, 0.05, m, 0, h, 0).rotation.x = H; for (const yy of [0.55, 0.68]) torus(g, r * 0.91, 0.02, m, 0, yy, 0).rotation.x = H; return g; }
// 가위(날은 금속, 손잡이는 플라스틱)는 parts.js scissors를 쓴다.
// 자전거(옆모습)
export function bike(p) {
  const g = grp(p, 0, 0, 0), fr = paint(0x2f6b4a), k = matte(RUBBER, { roughness: 0.75 }), m = metal(0xc3ccd6), R = 1.15, X = 1.9, at = {};
  for (const s of [-1, 1]) { const w = grp(g, s * X, R + 0.14, 0); torus(w, R, 0.14, k, 0, 0, 0); torus(w, R - 0.17, 0.045, m, 0, 0, 0); N(10, i => { const a = i * PI / 5; line(w, [0, 0, 0], [Math.cos(a) * (R - 0.17), Math.sin(a) * (R - 0.17), 0], m, 0.013); }); const hub = cyl(w, 0.11, 0.11, 0.3, m, 0, 0, 0); hub.rotation.x = H; }
  const rear = [-X, R + 0.14, 0], front = [X, R + 0.14, 0], bb = [-0.25, 1.05, 0], seat = [-0.75, 2.55, 0], head = [1.3, 2.5, 0], L = (a, b, r = 0.085) => line(g, a, b, fr, r);
  L(rear, bb); L(rear, seat, 0.065); L(bb, seat); L(bb, head); L([-0.66, 2.3, 0], [1.3, 2.3, 0]); L(front, [1.22, 2.75, 0]); line(g, [1.22, 2.7, 0], [1.1, 3.15, 0], m, 0.06);
  line(g, [1.1, 3.15, -0.5], [1.1, 3.15, 0.5], m, 0.055); for (const z of [-0.55, 0.55]) { const h = cyl(g, 0.1, 0.1, 0.42, k, 1.02, 3.15, z); h.rotation.set(H, 0, 0); } line(g, [1.1, 3.15, 0.5], [0.8, 3.1, 0.6], k, 0.1);
  line(g, seat, [-0.83, 2.78, 0], m, 0.055); const sd = extrude(g, shapeOf([[-0.5, 0], [0.32, 0.02], [0.55, 0.14], [0.3, 0.2], [-0.42, 0.2], [-0.55, 0.1]]), 0.34, matte(0x6b4a33), -0.83, 2.78, 0, 0.05);
  const c = cyl(g, 0.3, 0.3, 0.07, m, bb[0], bb[1], 0.12); c.rotation.x = H; line(g, [bb[0], bb[1], 0.2], [bb[0] + 0.45, bb[1] - 0.42, 0.22], m, 0.05); box(g, 0.45, 0.12, 0.28, k, bb[0] + 0.5, bb[1] - 0.45, 0.32, 0.03);
  const b = grp(g, 2.05, 2.5, 0), ym = paint(0xe6a63c); box(b, 0.85, 0.08, 0.75, ym, 0, 0, 0, 0.03); for (const z of [-0.38, 0.38]) { N(5, i => line(b, [-0.36 + i * 0.18, 0, z], [-0.48 + i * 0.24, 0.62, z], ym, 0.03)); line(b, [-0.5, 0.62, z], [0.5, 0.62, z], ym, 0.05); } for (const x of [-0.5, 0.5]) line(b, [x, 0.62, -0.38], [x, 0.62, 0.38], ym, 0.05); line(g, [1.28, 2.45, 0], [1.75, 2.48, 0], m, 0.045);
  return { tire: [-X - 0.75, R + 0.14 - 0.9, 0.15], frame: [0.45, 1.75, 0.1], grip: [1.0, 3.18, 0.58], basket: [2.35, 3.0, 0.4], saddle: [-1.05, 2.95, 0.15] };
}
// 나무 판과 금속 다리로 된 의자
export function chair(p, x, z, s = 1, turn = 0) { const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn; const m = metal(0x9aa6b2, { roughness: 0.35 }); for (const a of [-0.75, 0.75]) { line(g, [a, 0.05, 0.62], [a, 1.6, 0.6], m, 0.085); tube(g, [[a, 0.05, -0.72], [a, 1.6, -0.66], [a, 2.9, -0.78]], 0.085, m); line(g, [a, 0.5, 0.62], [a, 0.5, -0.69], m, 0.05); for (const zz of [0.62, -0.72]) cyl(g, 0.12, 0.13, 0.1, matte(RUBBER), a, 0.05, zz); } wood(g, 1.85, 0.18, 1.6, 0, 1.68, 0); wood(g, 1.85, 0.75, 0.16, 0, 2.6, -0.66); return g; }
// 손잡이가 플라스틱인 냄비
export function pot(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const m = metal(0xc3ccd5, { roughness: 0.25, side: THREE.DoubleSide }), k = paint(0x2b2b2b, { roughness: 0.45 }); lathe(g, [[0, 0], [1.2, 0], [1.34, 0.12], [1.36, 1.25], [1.44, 1.3], [1.4, 1.36], [1.28, 1.28], [1.26, 0.14], [0, 0.1]], m); lathe(g, [[1.42, 1.34], [1.3, 1.48], [0.8, 1.66], [0, 1.74]], metal(0xd2d9e0, { roughness: 0.2 })); ball(g, 0, 1.95, 0, 0.26, 0.17, 0.26, k); cyl(g, 0.12, 0.16, 0.2, k, 0, 1.8, 0); for (const a of [-1, 1]) tube(g, [[a * 1.3, 1.02, -0.4], [a * 1.85, 1.07, -0.34], [a * 1.92, 1.07, 0], [a * 1.85, 1.07, 0.34], [a * 1.3, 1.02, 0.4]], 0.14, k, { n: 50 }); return g; }
// 유리창
export function windowFrame(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const f = 0x8a5a33; for (const a of [-1.25, 0, 1.25]) wood(g, 0.2, 2.7, 0.26, a, 1.35, 0, { c: f }); for (const y of [0.1, 2.6]) wood(g, 2.75, 0.2, 0.3, 0, y, 0, { c: f }); for (const a of [-0.62, 0.62]) { od(box(g, 1.1, 2.3, 0.05, tr(0xbfe0ee, 0.45), a, 1.35, 0, 0.01), 5); for (const k of [0, 0.22]) od(line(g, [a - 0.35 + k, 0.7, 0.05], [a + 0.1 + k, 2.2, 0.05], tr(0xffffff, 0.75), 0.028), 6); } return g; }
// 자동차 타이어(세움)
export function tire(p, x, z, s = 1, turn = 0.45) { const g = grp(p, x, 1.25 * s, z); g.scale.setScalar(s); g.rotation.y = turn; const k = matte(0x2d2d2e, { roughness: 0.82 }); const t = torus(g, 0.9, 0.35, k, 0, 0, 0); t.scale.z = 1.15; N(28, i => { const a = i * PI / 14, b = box(g, 0.1, 0.12, 0.78, matte(0x1f1f20), Math.cos(a) * 1.23, Math.sin(a) * 1.23, 0, 0.03); b.rotation.z = a + 0.25; }); torus(g, 0.56, 0.07, metal(0xc3ccd6), 0, 0, 0.22); const h = cyl(g, 0.56, 0.56, 0.3, metal(0xaeb8c3, { roughness: 0.3 }), 0, 0, 0); h.rotation.x = H; N(5, i => { const a = i * PI * 0.4; ball(g, Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.17, 0.11, 0.11, 0.05, matte(0x5c6670)); }); ball(g, 0, 0, 0.17, 0.12, 0.12, 0.08, metal(0xd5dae0)); return g; }
// 같은 모양 막대 네 개. kind: metal plastic wood rubber grey
export function stick(p, kind, x, y, z, { len = 3.4, t = 0.34, bend = 0, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn;
  const M = { metal: () => metal(0xb9c3ce, { roughness: 0.22 }), plastic: () => tr(0xa9dcec, 0.42), wood: () => matte(WOOD, { roughness: 0.6 }), rubber: () => matte(RUBBER, { roughness: 0.85 }), grey: () => matte(0xb9b2a6, { roughness: 0.6 }) }[kind]();
  if (bend) { const geo = new THREE.BoxGeometry(len, t, t, 60, 1, 1), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i) / (len / 2); a.setY(i, a.getY(i) - bend * (1 - u * u)); } geo.computeVertexNormals(); od(mesh(g, geo, M), 4); }
  else od(box(g, len, t, t, M, 0, 0, 0, 0.035), 4);
  if (kind === 'plastic') for (const s of [-1, 1]) for (const u of [-1, 1]) od(line(g, [-len / 2, s * t / 2 - bend * 0, u * t / 2], [len / 2, s * t / 2, u * t / 2], tr(0x5f9fb5, 0.9), 0.012), 6);
  if (kind === 'wood') N(3, i => { const pts = N(30, k => { const xx = -len / 2 + 0.05 + (len - 0.1) * k / 29, u = xx / (len / 2); return [xx, -t / 2 + t * (i + 0.7) / 3.4 + 0.02 * Math.sin(k * 0.5 + i) - bend * (1 - u * u), t / 2 + 0.004]; }); tube(g, pts, 0.006, matte(GRAIN)); });
  return g;
}
// 작은 쇠 추
export function weight(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const m = metal(0x8e7a45, { roughness: 0.35 }); cyl(g, 0.3, 0.34, 0.6, m, 0, 0.3, 0); ball(g, 0, 0.72, 0, 0.12, 0.12, 0.12, m); cyl(g, 0.06, 0.06, 0.12, m, 0, 0.64, 0); return g; }
// 받침 나무 토막 둘
export const rests = (p, xs, z, h = 0.7) => xs.map(x => wood(p, 0.34, h, 0.7, x, h / 2, z, { c: 0xc4935a }));
// 뒤에 세우는 줄무늬 카드
export function stripes(p, x, y, z, w = 4.2, h = 2.4) { const g = grp(p, x, y, z); box(g, w, h, 0.08, matte(0xfdfaf2), 0, 0, -0.05, 0.02); N(9, i => box(g, w / 19, h - 0.14, 0.02, matte(0x2f6b4a), -w / 2 + w * (i * 2 + 1.5) / 19, 0, 0.0, 0.004)); return g; }
// 둥근 못 모양 누름 도구
export function presser(p, x, y, z) { const g = grp(p, x, y, z), m = metal(0x8d97a2, { roughness: 0.3 }); cyl(g, 0.1, 0.1, 0.8, m, 0, 0.5, 0); ball(g, 0, 0.1, 0, 0.12, 0.12, 0.12, m); cyl(g, 0.26, 0.26, 0.3, paint(0xb4512e), 0, 1.0, 0); return g; }
// 납작한 그릇(액체 옮겨 담기)
export function pan(p, x, z, r = 1.35, h = 0.8) { const g = grp(p, x, 0, z); vessel(g, [[0.001, 0.04], [r, 0.04], [r + 0.04, 0.1], [r + 0.04, h]], { o: 0.18 }); return g; }
export function tall(p, x, z, r = 0.5, h = 3) { const g = grp(p, x, 0, z); vessel(g, [[0.001, 0.04], [r, 0.04], [r + 0.02, 0.12], [r + 0.02, h]], { o: 0.18 }); return g; }
export function sqbox(p, x, z, w = 1.9, h = 1.5) { const g = grp(p, x, 0, z), a = w / 2, m = tr(0x6fa9c0, 0.95); od(box(g, w, 0.06, w, tr(0xa9d3e4, 0.35), 0, 0.03, 0, 0.02), 1); for (const s of [-1, 1]) { od(mesh(g, new THREE.PlaneGeometry(w, h), tr(0xa9d3e4, 0.14, { side: THREE.DoubleSide }), 0, h / 2, s * a), 8); const q = od(mesh(g, new THREE.PlaneGeometry(w, h), tr(0xa9d3e4, 0.14, { side: THREE.DoubleSide }), s * a, h / 2, 0), 8); q.rotation.y = H; } for (const y of [0.03, h]) for (const s of [-1, 1]) { od(line(g, [-a, y, s * a], [a, y, s * a], m, 0.025), 9); od(line(g, [s * a, y, -a], [s * a, y, a], m, 0.025), 9); } for (const s of [-1, 1]) for (const u of [-1, 1]) od(line(g, [s * a, 0.03, u * a], [s * a, h, u * a], m, 0.025), 9); return g; }
export function liquid(p, x, y, z, r, h, c = 0xf29a2e, top = 0xffc367) { od(cyl(p, r, r, h, tr(c, 0.82), x, y + h / 2, z), 2); od(cyl(p, r, r, 0.014, tr(top, 0.96), x, y + h, z), 3); }
// 모래 더미(알갱이까지)
export function sand(p, x, y, z, r = 0.8, h = 0.55, c = 0xd9b56e) { const g = grp(p, x, y, z); lathe(g, [[r, 0], [r * 0.72, h * 0.34], [r * 0.34, h * 0.82], [0.001, h]], matte(c, { roughness: 1 })); const G = [0xc99f55, 0xead09a, 0xb98c45]; N(320, i => { const a = i * 2.39996, k = Math.sqrt(seed(i + 1)), rr = r * k * 1.02, yy = h * Math.max(0, 1 - k) ** 0.85; ball(g, Math.cos(a) * rr, yy + 0.02, Math.sin(a) * rr, 0.028, 0.022, 0.028, matte(G[i % 3])); }); return g; }
// 크게 본 설탕 알갱이
export function grains(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const m = new THREE.MeshPhysicalMaterial({ color: 0xf7f3e8, roughness: 0.18, clearcoat: 1, transparent: true, opacity: 0.96 }), e = matte(0xc9bfa6); [[-0.95, 0, 0.3, 0.8, 0.3], [0.05, 0, 0.55, 0.9, 1.2], [1.05, 0, 0.1, 0.75, 0.7], [-0.45, 0, -0.55, 0.78, 0.9], [0.6, 0, -0.6, 0.7, 0.1], [-0.1, 0.72, 0.05, 0.7, 0.55]].forEach(([a, b, c, k, t]) => { const q = grp(g, a, b + k / 2, c); q.rotation.y = t; box(q, k, k, k * 0.9, m, 0, 0, 0, 0.09); const d = k / 2; for (const u of [-1, 1]) for (const v of [-1, 1]) line(q, [u * d, v * d, -k * 0.4], [u * d, v * d, k * 0.4], e, 0.008); }); return g; }
// 휴지 뭉치
export function tissue(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const geo = new THREE.IcosahedronGeometry(0.5, 4), a = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.2 * Math.sin(v.x * 17) * Math.sin(v.y * 13 + 1) * Math.sin(v.z * 15 + 2) + 0.1 * Math.sin(v.x * 31 + v.y * 23); a.setXYZ(i, v.x * k, v.y * k * 0.8, v.z * k); } geo.computeVertexNormals(); mesh(g, geo, matte(0xffffff, { roughness: 0.9, flatShading: true })); return g; }
export const bubble = (p, x, y, z, r) => { od(ball(p, x, y, z, r, r, r, tr(0xffffff, 0.34)), 6); const t = od(torus(p, r, r * 0.09, tr(0x4f9bc0, 0.9), x, y, z), 6); od(ball(p, x - r * 0.3, y + r * 0.35, z + r * 0.85, r * 0.2, r * 0.2, r * 0.1, new THREE.MeshBasicMaterial({ color: 0xffffff })), 7); hush(t); };
// 병뚜껑
export function capFloat(p, x, y, z, c = 0xc9302a) { const g = grp(p, x, y, z); lathe(g, [[0, -0.08], [0.4, -0.08], [0.45, -0.03], [0.45, 0.24], [0.39, 0.24], [0.39, 0.02], [0, 0.02]], paint(c, { side: THREE.DoubleSide })); N(26, i => { const a = i * PI / 13; line(g, [Math.cos(a) * 0.455, -0.03, Math.sin(a) * 0.455], [Math.cos(a) * 0.455, 0.22, Math.sin(a) * 0.455], paint(c), 0.018); }); return g; }
// 막대 풍선
export function longBalloon(p, x, y, z, c = 0x3f9a6e) { const g = grp(p, x, y, z); const m = paint(c, { roughness: 0.2 }); const q = mesh(g, new THREE.CapsuleGeometry(0.42, 2.6, 12, 32), m, 0, 0, 0); q.rotation.z = H - 0.18; const e = [-1.72 * Math.cos(0.18), 1.72 * Math.sin(0.18), 0]; const n = mesh(g, new THREE.ConeGeometry(0.14, 0.28, 16), m, ...e); n.rotation.z = -H - 0.18; const h = ball(g, -0.5, 0.2, 0.4, 0.55, 0.07, 0.04, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 })); h.rotation.z = -0.18; return g; }
// 튜브(헤엄칠 때 쓰는 것)
export function swimRing(p, x, z, s = 1) { const g = grp(p, x, 0.44 * s, z); g.scale.setScalar(s); N(8, i => { const a = mesh(g, new THREE.TorusGeometry(1.1, 0.44, 32, 24, PI / 4), paint(i % 2 ? 0xfaf6ea : 0xe0654a, { roughness: 0.22 }), 0, 0, 0); a.rotation.set(H, 0, i * PI / 4); }); cyl(g, 0.07, 0.07, 0.18, paint(0xfaf6ea), 0, 0.48, 1.1); return g; }
// 눕힌 주사기 모양 통(피스톤 자리 v: 0~1, 오른쪽이 입구). dir: 입구 방향
export function tubeSyringe(p, x, y, z, { v = 0.5, dir = 1, L = 2.4, r = 0.5 } = {}) {
  const g = grp(p, x, y, z); if (dir < 0) g.rotation.y = PI;
  const c = od(cyl(g, r, r, L, tr(0xa9d3e4, 0.24, { side: THREE.DoubleSide }), 0, 0, 0), 5); c.rotation.z = H;
  for (const s of [-1, 1]) { od(line(g, [-L / 2, s * r, 0], [L / 2, s * r, 0], tr(0x6fa9c0, 0.9), 0.02), 9); const t = od(torus(g, r, 0.03, tr(0x6fa9c0, 0.9), s * L / 2, 0, 0), 9); t.rotation.y = H; }
  const n = od(cyl(g, 0.11, 0.14, 0.45, tr(0x9fc8d6, 0.8), L / 2 + 0.22, 0, 0), 6); n.rotation.z = H;
  const px = L / 2 - v * L - 0.14; const q = cyl(g, r - 0.03, r - 0.03, 0.26, matte(RUBBER), px, 0, 0); q.rotation.z = H;
  const w = paint(0xf1ede2); box(g, 2.5, 0.2, 0.2, w, px - 1.35, 0, 0, 0.04); box(g, 0.14, r * 2.3, 0.5, w, px - 2.6, 0, 0, 0.05);
  N(9, i => od(line(g, [L / 2 - 0.15 - i * 0.25, r * 0.62, r * 0.79], [L / 2 - 0.15 - i * 0.25, i % 2 ? r * 0.82 : r * 0.95, r * (i % 2 ? 0.58 : 0.33)], matte(0x3c5a6e), 0.012), 9));
  return { piston: [x + dir * px, y + r, z], nozzle: [x + dir * (L / 2 + 0.45), y, z] };
}
// 달걀(삶은 달걀)
export const egg = (p, x, y, z, s = 1, tilt = 0) => { const g = grp(p, x, y, z); g.rotation.z = tilt; const q = new THREE.SplineCurve([[0.001, -0.62], [0.28, -0.56], [0.46, -0.32], [0.5, -0.02], [0.4, 0.36], [0.22, 0.6], [0.001, 0.68]].map(a => new THREE.Vector2(...a))).getPoints(30); q.forEach(v => { v.x = Math.max(v.x, 0.001); }); mesh(g, new THREE.LatheGeometry(q, 48), matte(0xe8c39a, { roughness: 0.55 })); g.scale.setScalar(s); return g; };
// 뚜껑이 열린 종이 상자
export function carton(p, x, z, { w = 2.6, h = 1.3, d = 2.2, open = true, c = 0xcaa06a } = {}) { const g = grp(p, x, 0, z), m = matte(c, { roughness: 0.9 }), t = 0.09; box(g, w, t, d, m, 0, t / 2, 0, 0.02); box(g, w, h, t, m, 0, h / 2, -d / 2, 0.02); box(g, w, h, t, m, 0, h / 2, d / 2, 0.02); box(g, t, h, d, m, -w / 2, h / 2, 0, 0.02); box(g, t, h, d, m, w / 2, h / 2, 0, 0.02); if (open) { const a = grp(g, 0, h, -d / 2); a.rotation.x = -0.5; box(a, w, d * 0.55, t, m, 0, d * 0.27, 0, 0.02); for (const s of [-1, 1]) { const q = grp(g, s * w / 2, h, 0); q.rotation.z = s * -0.75; box(q, t, w * 0.3, d, m, 0, w * 0.15, 0, 0.02); } } return g; }
export function shreds(p, x, y, z, w, d, n = 90) { N(n, i => { const a = seed(i) * PI, px = x + (seed(i + 3) - 0.5) * w, pz = z + (seed(i + 7) - 0.5) * d, py = y + seed(i + 11) * 0.34, l = 0.3; line(p, [px - Math.cos(a) * l / 2, py, pz - Math.sin(a) * l / 2], [px + Math.cos(a) * l / 2, py + (seed(i + 5) - 0.5) * 0.2, pz + Math.sin(a) * l / 2], matte([0xf4eddc, 0xd9d3c2, 0xece3cc][i % 3]), 0.028); }); }
// 뽁뽁이(에어캡)
export function bubbleWrap(p, x, y, z, w = 2, d = 1.6, turn = 0) { const g = grp(p, x, y, z); g.rotation.y = turn; od(box(g, w, 0.05, d, tr(0xcfe4ee, 0.55), 0, 0, 0, 0.02), 3); const nx = Math.round(w / 0.26), nz = Math.round(d / 0.24); N(nx * nz, i => { const a = i % nx, b = Math.floor(i / nx), px = -w / 2 + 0.14 + a * ((w - 0.28) / Math.max(1, nx - 1)) + (b % 2) * 0.05, pz = -d / 2 + 0.13 + b * ((d - 0.26) / Math.max(1, nz - 1)); od(ball(g, px, 0.045, pz, 0.1, 0.06, 0.1, tr(0xdcf0f8, 0.8)), 4); od(ball(g, px - 0.03, 0.09, pz + 0.02, 0.022, 0.012, 0.022, new THREE.MeshBasicMaterial({ color: 0xffffff })), 5); }); return g; }
export function sponge(p, x, y, z, w = 1.6, h = 0.45, d = 1.1, c = 0xeac54f) { const g = grp(p, x, y, z); box(g, w, h, d, matte(c, { roughness: 1 }), 0, h / 2, 0, 0.12); N(60, i => { const a = -w / 2 + 0.1 + seed(i) * (w - 0.2), b = 0.08 + seed(i + 2) * (h - 0.14); ball(g, a, b, d / 2 + 0.003, 0.032, 0.028, 0.008, matte(0xb89430)); ball(g, -w / 2 + 0.1 + seed(i + 4) * (w - 0.2), h + 0.003, -d / 2 + 0.1 + seed(i + 6) * (d - 0.2), 0.034, 0.008, 0.03, matte(0xc9a43a)); }); return g; }
export function straws(p, x, y, z, n = 6, len = 1.8, turn = 0) { const g = grp(p, x, y, z); g.rotation.y = turn; N(n, i => { const c = cyl(g, 0.085, 0.085, len, paint([0xd2553f, 0xfaf6ea, 0x2f7a56][i % 3]), 0, 0.085, -((n - 1) * 0.19) / 2 + i * 0.19, 20); c.rotation.z = H; }); return g; }
export function tapeRing(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); const t = torus(g, 0.45, 0.17, paint(0xd8b56a), 0, 0.17, 0); t.rotation.x = H; return g; }
export const rubberBand = (p, x, y, z, rx = 0.6, rz = 0.4, c = 0xc7503c) => { const t = torus(p, 1, 0.035, matte(c), x, y, z); t.rotation.x = H; t.scale.set(rx, rz, 1); return t; };
export function ruler(p, x, z, len = 4) { const g = grp(p, x, 0, z); box(g, 0.45, len, 0.09, matte(0xf6d77a), 0, len / 2, 0, 0.02); N(Math.round(len * 5), i => box(g, i % 5 ? 0.14 : 0.24, 0.018, 0.02, matte(0x6b5418), -0.225 + (i % 5 ? 0.07 : 0.12), 0.1 + i * 0.2, 0.05, 0.002)); return g; }
