// 고1 통합과학2 3단원 여는 그림: 저녁의 연구실(로봇 팔이 시험관을 옮김)과 창밖 도시의 불빛 연결망.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import { N, mix, ss, fbm } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { person, quiet } from './parts-s62-u04.js';
import { slab, clear, antigenKit, pcr, virusSpike, vaccine } from './parts-h2-u03.js';
import { labArm, rack, testTube } from './parts-h2-u03-robot.js';
import { phoneUp, pot } from './parts-h2-u03-iot.js';
import { satellite } from './parts-m12-u01.js';

const { sin, cos, sqrt, abs, max, min, PI } = Math, H = PI / 2, GA = 2.39996;
const V = a => new THREE.Vector3(...a);
const od = (m, n) => { m.renderOrder = n; return m; };
const lamp = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
const soft = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false });
const still = m => { m.userData.noShadow = true; m.castShadow = false; m.receiveShadow = false; return m; };

function sky(p) {
  const w = 24, h = 11, geo = new THREE.PlaneGeometry(w, h, 2, 60), a = geo.attributes.position, col = [];
  const stops = [[-5.5, 0xf6b277], [-2.6, 0xe98d70], [-1.0, 0xb4709a], [0.9, 0x5f5a9a], [2.6, 0x34427e], [5.5, 0x1b2756]].map(([y, c]) => [y, new THREE.Color(c)]);
  for (let i = 0; i < a.count; i++) { const y = a.getY(i); let k = 0; while (k < stops.length - 2 && y > stops[k + 1][0]) k++; const t = Math.min(1, Math.max(0, (y - stops[k][0]) / (stops[k + 1][0] - stops[k][0]))); const c = stops[k][1].clone().lerp(stops[k + 1][1], t); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  still(mesh(p, geo, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), 0, 4.2, -7.4));
  N(70, i => { const x = -8 + 14 * seed(i * 1.7 + 3), y = 5.4 + 2.4 * seed(i * 2.9 + 1), r = 0.014 + 0.018 * seed(i + 5); still(ball(p, x, y, -7.3, r, r, r, lamp(i % 6 ? 0xdfe6ff : 0xfff2c8))); });
  const moon = new THREE.Shape(); moon.moveTo(0, 0.4); moon.absarc(0, 0, 0.4, H, H + PI, false); moon.bezierCurveTo(-0.3, -0.24, -0.3, 0.24, 0, 0.4);
  still(mesh(p, new THREE.ShapeGeometry(moon, 64), lamp(0xfdf0c8), -5.45, 5.75, -7.2)).rotation.z = -0.35;
}
function building(p, x, z, w, h, c, lit, k) {
  box(p, w, h, 0.5, matte(c, { roughness: 0.9 }), x, h / 2 + 0.6, z, 0.04);
  box(p, w + 0.1, 0.1, 0.56, matte(new THREE.Color(c).multiplyScalar(0.75).getHex()), x, h + 0.65, z, 0.02);
  const nx = Math.max(2, Math.floor((w - 0.12) / 0.27)), ny = Math.floor((h - 0.3) / 0.34);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const on = seed(k * 31 + i * 7 + j * 13) < lit; still(box(p, 0.13, 0.17, 0.02, lamp(on ? [0xffd98a, 0xffe9b8, 0xbfe4ff][(i + j + k) % 3] : 0x2a3358), x - w / 2 + (i + 0.5) * w / nx, 0.95 + j * 0.34, z + 0.27, 0.004)); }
  if (k % 3 === 0) { line(p, [x + w * 0.22, h + 0.65, z], [x + w * 0.22, h + 1.15, z], matte(0x8a90a8), 0.018); }
  if (k % 4 === 1) { cyl(p, 0.18, 0.18, 0.3, matte(0x77708a), x - w * 0.2, h + 0.86, z, 20); lathe(p, [[0.21, 0], [0, 0.14]], matte(0x5a546c), x - w * 0.2, h + 1.0, z, 20); }
}
function city(p) {
  const far = [0x565489, 0x4c4a7e, 0x625a8c];
  for (let i = 0, x = -8.6; x < 6.6; i++) { const w = 0.8 + 0.8 * seed(i + 40), h = 1.6 + 1.5 * seed(i * 3 + 7); building(p, x + w / 2, -6.4, w, h, far[i % 3], 0.22, i + 40); x += w + 0.08; }
  const mid = [0x34395f, 0x3d4470, 0x2f3456, 0x454672];
  const spec = [[-7.4, 1.3, 2.4], [-5.9, 1.2, 3.4], [-4.45, 1.3, 2.0], [-3.0, 1.0, 3.9], [-1.65, 1.35, 2.5], [-0.05, 1.3, 3.1], [1.45, 1.2, 1.9], [2.8, 1.1, 3.6], [4.25, 1.4, 2.4], [5.8, 1.2, 3.0]];
  spec.forEach(([x, w, h], i) => building(p, x, -5.3, w, h, mid[i % 4], 0.45, i));
  const nodes = [[-7.4, 3.45], [-5.9, 4.55], [-4.45, 3.1], [-3.0, 5.05], [-1.65, 3.6], [-0.05, 4.25], [1.45, 3.0], [2.8, 4.75], [4.25, 3.55], [5.8, 4.1]];
  const node = (x, y, r = 0.085, c = 0x8ff6e6) => { still(ball(p, x, y, -4.8, r, r, r, lamp(0xf2fffc))); still(ball(p, x, y, -4.82, r * 1.9, r * 1.9, r * 0.5, soft(c, 0.5))); still(ball(p, x, y, -4.84, r * 3.4, r * 3.4, r * 0.3, soft(c, 0.18))); };
  nodes.forEach(([x, y], i) => { node(x, y, 0.075 + (i % 3) * 0.008, i % 4 === 2 ? 0xffd27a : 0x6ff0df); line(p, [x, y - 0.1, -4.86], [x, y - 0.45, -4.9], matte(0xaab4d0), 0.014); });
  const hub = [-0.9, 6.0];
  node(hub[0], hub[1], 0.14, 0x9fd8ff);
  const link = (a, b, lift = 0.35, c = 0xbff8ee) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(d / 0.15); for (let i = 1; i < n; i++) { const t = i / n; still(ball(p, mix(a[0], b[0], t), mix(a[1], b[1], t) + lift * sin(t * PI), -4.82, 0.022, 0.022, 0.022, lamp(c))); } };
  for (let i = 0; i < nodes.length - 1; i++) link(nodes[i], nodes[i + 1], 0.3);
  for (const i of [1, 3, 5, 7]) link(nodes[i], hub, 0.22, 0x9fd8ff);
  const sat = grp(p, 2.0, 6.35, -5.6); sat.rotation.set(0.3, 0.5, -0.25); satellite(sat, 0, 0, 0, 0.3, {}); sat.traverse(o => { if (o.isMesh) still(o); });
  link([2.0, 6.3], hub, 0.3, 0x9fd8ff);
}
function microscope(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = 0.45; const w = paint(0xf2f3f0, { roughness: 0.3 }), k = paint(0x2a3036, { roughness: 0.4 });
  slab(g, 1.25, 1.55, 0.28, 0.4, w, 0, 0, 0, 0.09); cyl(g, 0.2, 0.22, 0.08, k, 0, 0.32, 0.2, 32); cyl(g, 0.15, 0.15, 0.02, lamp(0xfff2c0), 0, 0.365, 0.2, 32);
  tube(g, [[0, 0.2, -0.45], [0, 0.95, -0.66], [0, 1.75, -0.55], [0, 2.02, -0.12]], 0.2, w);
  box(g, 1.0, 0.1, 0.9, k, 0, 0.95, 0.15, 0.03); box(g, 0.62, 0.02, 0.22, clear(0xcfe9f7, 0.6), 0, 1.015, 0.2, 0.004); for (const a of [-0.3, 0.3]) box(g, 0.07, 0.03, 0.42, metal(), a, 1.03, 0.14, 0.01);
  cyl(g, 0.24, 0.27, 0.2, metal(0xaab2b8), 0, 1.66, 0.12, 32);
  for (const [a, b, len] of [[0, 0.05, 0.38], [0.15, -0.1, 0.26], [-0.15, -0.1, 0.3]]) { cyl(g, 0.07, 0.085, len, metal(0xc9d0d6), a, 1.58 - len / 2, 0.15 + b, 20); cyl(g, 0.05, 0.05, 0.06, k, a, 1.56 - len, 0.15 + b, 16); }
  box(g, 0.44, 0.42, 0.55, w, 0, 1.96, 0.04, 0.14);
  const e = grp(g, 0, 2.18, 0.04); e.rotation.x = 0.55; cyl(e, 0.13, 0.13, 0.5, w, 0, 0.2, 0, 24); cyl(e, 0.155, 0.15, 0.2, k, 0, 0.53, 0, 24);
  for (const a of [-0.28, 0.28]) { const q = cyl(g, 0.2, 0.2, 0.12, k, a, 0.72, -0.6, 32); q.rotation.z = H; torus(g, 0.2, 0.025, metal(), a * 1.22, 0.72, -0.6).rotation.y = H; }
}
function screen(p, x, y, z) {
  const g = grp(p, x, y, z); g.rotation.y = 0.28;
  cyl(g, 0.55, 0.62, 0.08, metal(0x8d979f), 0, 0.04, 0, 40); box(g, 0.24, 0.75, 0.14, metal(0x8d979f), 0, 0.42, -0.12, 0.04);
  box(g, 2.75, 1.85, 0.16, paint(0x2a3036, { roughness: 0.4 }), 0, 1.66, 0, 0.08); still(box(g, 2.55, 1.66, 0.02, lamp(0x153a52), 0, 1.66, 0.088, 0.01));
  for (const [r, o] of [[0.74, 0.3], [0.56, 0.22]]) torus(g, r, 0.012, soft(0x7fe0ff, o + 0.35), -0.35, 1.66, 0.11);
  const v = grp(g, -0.35, 1.66, 0.14); v.scale.set(0.4, 0.4, 0.12); virusSpike(v, 0, 0, 0); v.traverse(o => { if (o.isMesh) still(o); });
  for (let i = 0; i < 5; i++) still(box(g, 0.3 + 0.3 * seed(i + 2), 0.075, 0.01, lamp([0x6ff0df, 0x8fc4ff, 0xf2c14e, 0x6ff0df, 0xf08aa6][i]), 0.6 + 0.15 * (0.3 + 0.3 * seed(i + 2)), 2.2 - i * 0.26, 0.103, 0.012));
}
function shelf(p, x, y, z) {
  const g = grp(p, x, y, z); box(g, 2.3, 0.11, 0.6, matte(0xc9975a), 0, 0, 0, 0.02); for (const a of [-0.9, 0.9]) box(g, 0.09, 0.34, 0.45, matte(0xa8723f), a, -0.2, -0.04, 0.015);
  [[-0.82, 0xc9e2f0, 0xe8a0b4, 0.78], [-0.28, 0xc9e2f0, 0xf2c14e, 0.62], [0.24, 0xc9e2f0, 0x7fc4a0, 0.86]].forEach(([a, gc, lc, h]) => { od(lathe(g, [[0, 0.07], [0.2, 0.07], [0.22, 0.12], [0.22, h - 0.2], [0.11, h - 0.08], [0.11, h]], clear(gc, 0.34), a, 0, 0, 32), 3); od(cyl(g, 0.19, 0.19, h * 0.4, clear(lc, 0.75), a, 0.08 + h * 0.2, 0, 32), 2); cyl(g, 0.125, 0.125, 0.1, paint(0x2f6b4a), a, h + 0.04, 0, 24); });
  for (let i = 0; i < 4; i++) { const b = box(g, 0.14, 0.6 + 0.1 * seed(i), 0.44, matte([0x2f6b4a, 0xd9a441, 0x6f8fbf, 0xb4574a][i]), 0.62 + i * 0.155, 0.35 + 0.05 * seed(i), 0, 0.015); if (i === 3) { b.rotation.z = 0.22; b.position.x += 0.05; } }
}
export function openLab(p) {
  const top = 1.35;
  sky(p); city(p);
  const s = new THREE.Shape(); s.moveTo(-10, -3); s.lineTo(10, -3); s.lineTo(10, 10); s.lineTo(-10, 10); s.lineTo(-10, -3);
  const hole = new THREE.Path(); hole.moveTo(-7.5, 2.0); hole.lineTo(-7.5, 7.15); hole.lineTo(4.3, 7.15); hole.lineTo(4.3, 2.0); hole.lineTo(-7.5, 2.0); s.holes.push(hole);
  const wg = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false }); still(mesh(p, wg, matte(0x50756b, { roughness: 0.95 }), 0, 0, -3.3));
  const fr = paint(0xe9e4d6, { roughness: 0.5 });
  for (const x of [-7.5, -3.57, 0.37, 4.3]) box(p, 0.14, 5.3, 0.34, fr, x, 4.57, -3.1, 0.02);
  for (const y of [2.0, 7.15]) box(p, 11.94, 0.14, 0.34, fr, -1.6, y, -3.1, 0.02);
  box(p, 12.2, 0.13, 0.66, matte(0xc9975a), -1.6, 1.88, -2.88, 0.03);
  for (const x of [-5.5, -1.6, 2.3]) still(line(p, [x - 0.9, 3.4, -3.0], [x + 0.35, 5.9, -3.0], soft(0xffffff, 0.16), 0.07));
  shelf(p, 5.95, 5.3, -2.7); shelf(p, 5.95, 3.75, -2.7);
  box(p, 18, 0.22, 4.2, paint(0xe6e2d8, { roughness: 0.3 }), 0, top - 0.11, -0.55, 0.05);
  box(p, 18, 3.4, 3.7, matte(0x2f5348), 0, top - 1.92, -0.7, 0.03);
  for (let i = -5; i <= 5; i++) { box(p, 1.5, 2.6, 0.08, matte(0x3b6356), i * 1.62, top - 1.75, 1.17, 0.05); box(p, 0.6, 0.08, 0.09, metal(0xd5dae0), i * 1.62, top - 0.72, 1.24, 0.025); }
  screen(p, -5.75, top, -1.5);
  microscope(p, -3.55, top, -0.35, 0.92);
  const arm = grp(p, -1.55, top, -0.5); labArm(arm, 0, 0, { wrist: [1.75, 2.85, 0.45], s: 1 });
  rack(p, 0.2, top, -0.05, { n: 4, rows: 2 });
  const pc = grp(p, 2.85, top, -0.8); pc.scale.setScalar(0.66); pcr(pc, 0, 0);
  const who = grp(p, 5.25, -0.55, -1.75); who.rotation.y = -0.45;
  person(who, 0, 0, { s: 1.62, shirt: 0xf2f3f0, hair: 0x2f2620, hairStyle: 'bob', glasses: true, hands: [[-0.3, 1.5, 0.5], [0.32, 1.5, 0.5]], elbows: [[-0.55, 1.32, 0.16], [0.55, 1.32, 0.16]] });
  const tb = grp(who, 0, 2.5, 0.92); tb.rotation.x = 0.75; box(tb, 0.95, 0.06, 0.66, paint(0x2a3036), 0, 0, 0, 0.025); still(box(tb, 0.85, 0.02, 0.57, lamp(0x8fd8e8), 0, -0.035, 0, 0.008));
  box(who, 0.04, 0.6, 0.03, matte(0x2f6b4a), 0, 2.55, 0.47, 0.01);
  const kits = grp(p, -1.95, top, 1.02); kits.scale.setScalar(0.34); antigenKit(kits, -0.85, 0, 'c'); antigenKit(kits, 0.85, 0, 'ct'); kits.rotation.y = 0.35;
  const vac = grp(p, 4.2, top, 0.72); vac.scale.setScalar(0.52); vaccine(vac);
  phoneUp(p, -4.65, top, 0.55, { s: 0.6, turn: 0.3 });
  pot(p, -7.42, top, 0.45, 1.3); pot(p, 6.75, top, -0.2, 1.1);
  const warm = new THREE.PointLight(0xffd9a0, 7, 6, 1.6); warm.position.set(4.6, top + 1.75, 0.6); p.add(warm);
  const cool = new THREE.PointLight(0x8fd8ff, 3, 5, 1.6); cool.position.set(-5.4, top + 1.6, -0.3); p.add(cool);
  return { arm: [-1.6, 4.3, -0.4], tube: [0.2, 3.1, 0], pcr: [2.85, 2.9, -0.8], network: [-0.9, 6.0, -3.2], city: [-6.4, 4.7, -3.2], screen: [-5.75, 3.0, -1.4], person: [5.25, 3.9, -1.4] };
}
