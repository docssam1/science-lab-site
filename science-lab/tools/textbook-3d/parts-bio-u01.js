// 고등 생명과학 1단원 「생명 시스템의 구성」 3D 부품: 공원(몸속이 비치는 달리는 아이·연못가 생물), 휴머노이드, 동맥 두 개, 물 중탕 시험관.
import { THREE } from './rig.js';
import * as M from './parts-m22-u02.js';
import * as B from './parts-s51-u04.js';
import { grp, box, cyl, torus, paint, matte, metal, mesh } from './parts.js';
import { ball, beaker, hotplate, bubbles, seed } from './parts-water.js';
import { child, tree, grass, boulder } from './parts-land.js';
import * as L from './parts-h2-u02-life.js';
import { joint, link } from './parts-h2-u03-robot.js';
const PI = Math.PI, H = PI / 2, { sin, cos, exp } = Math;

export function parkOpen(p) {
  p.parent.background = new THREE.Color(0xbfe0f2);
  const flat = (w, d, c, x, y, z) => box(p, w, 0.1, d, matte(c, { roughness: 0.95 }), x, y - 0.05, z, 0.005);
  flat(40, 24, 0x86ad5c, 0, -0.01, -6);
  flat(40, 1.9, 0xcdb48a, 0, 0.0, 0.35);
  for (let i = 0; i < 700; i++) { const x = -6 + seed(i) * 12, z = -0.55 + seed(i + 999) * 1.8; ball(p, x, 0.004, z, 0.015, 0.006, 0.015, matte(i % 2 ? 0xb89a70 : 0xe0cca4)); }
  // 연못
  const water = new THREE.MeshPhysicalMaterial({ color: 0x2b78a8, roughness: 0.25, clearcoat: 0.6 });
  const pond = mesh(p, new THREE.CircleGeometry(1, 64), water, 1.95, 0.02, 1.95); pond.rotation.x = -H; pond.scale.set(1.45, 0.95, 1);
  for (let i = 0; i < 34; i++) { const a = i / 34 * 2 * PI; ball(p, 1.95 + 1.47 * cos(a), 0.02, 1.95 + 0.97 * sin(a), 0.11 + 0.06 * seed(i), 0.07, 0.11, matte(i % 3 ? 0x9b9489 : 0x7f786e)); }
  const pad = mesh(p, new THREE.CircleGeometry(0.24, 30, 0.4, 2 * PI - 0.8), matte(0x4f8a3a, { side: THREE.DoubleSide }), 2.55, 0.035, 2.25); pad.rotation.x = -H;
  ball(p, 1.15, 0.06, 1.55, 0.42, 0.13, 0.32, matte(0x8d877c));
  L.frog(p, 1.12, 0.17, 1.55, 0.46, -2.3);
  // 풀·나무
  grass(p, [-6, 6, -5.5, -0.7], { n: 2400, size: 0.13 });
  grass(p, [-4.6, -1.7, 1.45, 2.8], { n: 420, size: 0.16 });
  for (const [x, z, s, k] of [[3.3, 1.55, 0.6, 2], [0.45, 2.15, 0.45, 3], [3.0, 2.85, 0.5, 4], [-2.7, 1.55, 0.7, 5]]) L.grassClump(p, x, 0, z, s, k, true);
  tree(p, 2.55, 0, -2.3, 1.55, 0); tree(p, -3.6, 0, -4.2, 1.3, 0); tree(p, 0.9, 0, -5.4, 1.1, 0); tree(p, -1.2, 0, -6.4, 0.9, 0); tree(p, 4.6, 0, -4.6, 1.2, 0);
  for (const [x, y] of [[-1.7, 3.55], [1.4, 3.75]]) for (let k = 0; k < 6; k++) ball(p, x + k * 0.24 - 0.6, y + 0.1 * sin(k * 1.9), -9, 0.3, 0.2, 0.15, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
  // 그루터기 위의 매, 토끼
  cyl(p, 0.17, 0.22, 1.9, matte(0x7a5638, { roughness: 1 }), -2.25, 0.95, -0.95, 28);
  cyl(p, 0.175, 0.175, 0.03, matte(0xc9a46c), -2.25, 1.915, -0.95, 28);
  L.hawk(p, -2.25, 1.93, -0.95, 0.56, -0.35);
  L.rabbit(p, -1.85, 0.0, 1.35, 0.5, -0.45);
  // 달리는 아이(몸속 기관이 비친다)
  const c = grp(p, -0.3, 0.04, 0.42);
  child(c, 0, 0, { turn: 0, shirt: 0x3f86b8, chest: [0, 1.66, 0.02], head: [0, 2.37, 0.07], hands: [[-0.66, 1.62, 0.34], [0.72, 1.02, -0.18]], elbows: [[-0.62, 1.24, 0.06], [0.62, 1.36, -0.12]], feet: [[-0.26, 0.4, -0.42], [0.22, 0.07, 0.28]], knees: [[-0.22, 0.56, 0.04], [0.22, 0.54, 0.3]] });
  const kid = c.children[0];
  [0, 1, 3].forEach(i => kid.children[i].traverse(o => { if (!o.isMesh) return; const m = o.material.clone(); m.transparent = true; m.opacity = i === 3 ? 0.26 : 0.12; m.depthWrite = false; o.material = m; o.renderOrder = 12; o.userData.noShadow = true; o.userData.plain = true; }));
  kid.children[2].visible = false;
  const k = 0.292, o = grp(c, 0, 0.94 - 4.6 * k, 0.02); o.scale.set(k * 0.95, k, k * 0.6);
  B.airway(o, { nose: false, color: 0x5f9c96 }); B.lungs(o, { s: 0.028 }); const h = grp(o, 0.02, -0.02, 0.5); B.heart(h); M.greatVessels(o, 5.0, 7.0, -0.1);
  B.esophagus(o); B.stomach(o); B.duodenum(o); M.coils(o); B.largeInt(o); B.liver(o);
  B.kidney(o, -1, 5.55, 0.66, 0.6, 1.15); B.kidney(o, 1, 5.66, 0.72, 0.6, 1.15);
  return {};
}

// 앞에서 본 휴머노이드: 사람처럼 생겼지만 세포도 물질대사도 없는 기계
export function humanoid(p) {
  const white = paint(0xeef1f3), green = paint(0x2f7d5c), dark = matte(0x22282e), lamp = new THREE.MeshBasicMaterial({ color: 0x6fe3ff, toneMapped: false });
  box(p, 1.5, 1.5, 0.82, white, 0, 2.95, 0, 0.3); box(p, 0.86, 0.6, 0.07, green, 0, 3.08, 0.42, 0.05);
  for (let i = 0; i < 3; i++) ball(p, -0.2 + i * 0.2, 2.68, 0.43, 0.04, 0.04, 0.02, lamp);
  box(p, 1.0, 0.5, 0.62, green, 0, 1.92, 0, 0.18);
  cyl(p, 0.17, 0.2, 0.3, metal(), 0, 3.82, 0, 32);
  box(p, 1.02, 0.82, 0.82, white, 0, 4.34, 0, 0.3); box(p, 0.82, 0.4, 0.09, dark, 0, 4.36, 0.4, 0.08);
  for (const s of [-1, 1]) ball(p, s * 0.19, 4.38, 0.46, 0.09, 0.07, 0.02, lamp);
  cyl(p, 0.02, 0.02, 0.3, metal(), 0, 4.9, 0, 12); ball(p, 0, 5.08, 0, 0.08, 0.08, 0.08, green);
  for (const s of [-1, 1]) {
    const sh = [s * 0.96, 3.45, 0], el = [s * 1.3, 2.45, 0.05], wr = [s * 1.34, 1.55, 0.3];
    joint(p, sh, 0.25, 0.36, [1, 0, 0]); link(p, sh, el, 0.19, 0.15); joint(p, el, 0.18, 0.32, [1, 0, 0]); link(p, el, wr, 0.15, 0.11); joint(p, wr, 0.12, 0.22, [1, 0, 0]);
    box(p, 0.24, 0.3, 0.16, white, wr[0], wr[1] - 0.22, wr[2] + 0.04, 0.06);
    for (let i = 0; i < 3; i++) box(p, 0.06, 0.2, 0.08, dark, wr[0] - 0.08 + i * 0.08, wr[1] - 0.45, wr[2] + 0.06, 0.02);
    const hp = [s * 0.34, 1.78, 0], kn = [s * 0.42, 0.98, 0.06], an = [s * 0.44, 0.26, 0];
    joint(p, hp, 0.22, 0.34, [1, 0, 0]); link(p, hp, kn, 0.2, 0.15); joint(p, kn, 0.18, 0.34, [1, 0, 0]); link(p, kn, an, 0.16, 0.12);
    box(p, 0.5, 0.24, 0.82, green, an[0], 0.12, 0.14, 0.1);
  }
  return { head: [0.3, 4.5, 0.45], chest: [0.2, 3.05, 0.5], joint: [1.3, 2.45, 0.3], foot: [0.45, 0.15, 0.55] };
}

// 세로로 반 자른 동맥: (가) 건강한 혈관, (나) 지질이 쌓여 좁아진 혈관
function vessel(p, x, plaque) {
  const g = grp(p, x, 0, 0), L0 = 3.0, ro = 1.06, ri = 0.8;
  const bump = t => plaque ? Math.max(0, exp(-((t / 0.72) ** 2)) - 0.1) * (0.64 + 0.05 * sin(t * 9)) : 0;
  const N0 = 60, span = 0.72 * Math.sqrt(Math.log(10)), pt = Array.from({ length: N0 + 1 }, (_, i) => -span + 2 * span * i / N0);
  const half = (pts, mat) => { const m = mesh(g, new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(...q)), 72, H, PI), mat, 0, 0, 0); m.rotation.z = -H; return m; };
  const side = c => matte(c, { side: THREE.DoubleSide, roughness: 0.6 });
  half([[ro, -L0 / 2], [ro, L0 / 2]], side(0xc4564c)); half([[ri, -L0 / 2], [ri, L0 / 2]], side(0xe0938a));
  if (plaque) { // 두꺼운 곳일수록 노랗게: 가장자리는 혈관 안벽 색으로 스며든다
    const m = half(pt.map(t => [ri - bump(t) - 0.001, t]), matte(0xffffff, { side: THREE.DoubleSide, roughness: 0.6, vertexColors: true })), q = m.geometry.attributes.position, col = [], c = new THREE.Color();
    for (let i = 0; i < q.count; i++) { c.set(0xe0938a).lerp(new THREE.Color(0xeabf45), Math.min(1, bump(q.getY(i)) / 0.12)); col.push(c.r, c.g, c.b); }
    m.geometry.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  }
  // 자른 면(z = 0): 혈관 벽과 쌓인 지질
  const face = (pts, c, z) => { const s = new THREE.Shape(); pts.forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); mesh(g, new THREE.ShapeGeometry(s), side(c), 0, 0, z); };
  for (const k of [-1, 1]) {
    face([[-L0 / 2, k * ri], [L0 / 2, k * ri], [L0 / 2, k * ro], [-L0 / 2, k * ro]], 0xb0443c, 0.002);
    face([[-L0 / 2, k * ri], [L0 / 2, k * ri], [L0 / 2, k * (ri - 0.05)], [-L0 / 2, k * (ri - 0.05)]], 0xf2b9ae, 0.006);
    if (plaque) face([...pt.map(t => [t, k * (ri - bump(t))]), [span, k * ri], [-span, k * ri]], 0xf0c64e, 0.01);
    for (const e of [-1, 1]) { const ring = mesh(g, new THREE.RingGeometry(ri, ro, 48, 1, H, PI), side(0xb0443c), e * L0 / 2, 0, 0); ring.rotation.y = H; }
  }
  const red = paint(0xc3262b, { roughness: 0.4 });
  for (let i = 0; i < 26; i++) {
    const t = -L0 / 2 + 0.18 + (L0 - 0.36) * seed(i * 3.1 + 1), room = ri - bump(t) - 0.17; if (room < 0.1) continue;
    const y = (seed(i * 7.7 + 2) * 2 - 1) * room, z = -0.05 - seed(i * 5.3 + 3) * Math.max(0.05, room * 0.6);
    const c = grp(g, t, y, z); c.rotation.set(seed(i) * 1.2 - 0.6, seed(i + 9) * 1.2 - 0.6, seed(i + 5) * 3);
    torus(c, 0.09, 0.05, red, 0, 0, 0); ball(c, 0, 0, 0, 0.09, 0.09, 0.025, red);
  }
  return { wall: [x + 1.0, ro - 0.12, 0.02], inner: [x - 1.0, 0.1, 0], plaque: [x, -ri + 0.3, 0.02] };
}
export function arteries(p) {
  const a = vessel(p, -1.85, false), b = vessel(p, 1.85, true);
  return { wall: a.wall, lumen: a.inner, plaque: b.plaque, wall2: b.wall, a: [-1.85, -1.3, 0], b: [1.85, -1.3, 0] };
}

// 37 °C 물 중탕에 세운 시험관 세 개
export function tubeBath(p) {
  const top = hotplate(p);
  beaker(p, 0, top, 0, { r: 1.45, h: 2.2, marks: false });
  const w = M.hush(cyl(p, 1.38, 1.38, 1.6, M.clear(0x9fd4ee, 0.22), 0, top + 0.86, 0, 64)); w.renderOrder = 2;
  const lv = M.hush(torus(p, 1.38, 0.022, M.clear(0x7fc0e0, 0.8), 0, top + 1.66, 0)); lv.rotation.x = H;
  const xs = [-0.72, 0, 0.72];
  xs.forEach((x, i) => M.testTube(p, x, top + 0.2, i === 1 ? -0.12 : 0.14, { r: 0.24, h: 2.9, color: 0xeef0e8, level: 1.3, opacity: 0.82 }));
  bubbles(p, 1.3, top + 0.2, top + 1.3, 14, 0.035);
  const tm = M.thermo(p, 1.12, top + 0.15, 0.45, { len: 3.2, to: 0.37, rz: -0.14 }); tm.traverse(o => { o.userData.noShadow = true; });
  return { a: [xs[0], top + 3.1, 0.14], b: [xs[1], top + 3.1, -0.12], c: [xs[2], top + 3.1, 0.14], thermo: [1.55, top + 2.9, 0.45], bath: [-1.45, top + 1.0, 0.3] };
}
