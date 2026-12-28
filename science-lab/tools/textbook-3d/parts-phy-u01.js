// 고등 물리학 1단원 「힘과 에너지」 부품: 타워 크레인·교량·지렛대·빗면 촬영대·얼음판·로켓·충돌 수레·튀는 공·줄의 물갈퀴·영구 바퀴·손수레.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { child, seed, ball } from './parts-m31-u04.js';
import { labCart, rail, rulerV, rulerH } from './parts-m31-u04.js';
import { hookWeight } from './parts-m12-u01.js';
import { sedan } from './parts-m11-u01.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

export function car(p, x, y, z, s = 1, color = 0x2f8a5b) {
  const g = sedan(p, x, y, z, s, { color }), dk = new THREE.Color(color).multiplyScalar(0.55);
  g.traverse(o => { const c = o.material?.color; if (c && (c.getHex() === 0x1b4230 || c.getHex() === 0x1d4a36)) { o.material = o.material.clone(); o.material.color.copy(dk); } });
  return g;
}
export function slab(p, w, d, color, y = 0, x = 0, z = 0) { box(p, w, 0.14, d, matte(color, { roughness: 0.9 }), x, y - 0.07, z, 0.03); }

// 격자 기둥: 네 귀의 곧은 막대와 빗살
function lattice(p, x, y0, y1, w, color, { seg = 0.55, z = 0 } = {}) {
  const m = paint(color), r = 0.04, h = w / 2;
  for (const [a, b] of [[-h, -h], [h, -h], [-h, h], [h, h]]) line(p, [x + a, y0, z + b], [x + a, y1, z + b], m, r);
  const n = Math.round((y1 - y0) / seg);
  for (let i = 0; i < n; i++) {
    const a = y0 + (y1 - y0) * i / n, b = y0 + (y1 - y0) * (i + 1) / n;
    for (const s of [-h, h]) { line(p, [x - h, a, z + s], [x + h, b, z + s], m, 0.018); line(p, [x - h, b, z + s], [x + h, b, z + s], m, 0.018); line(p, [x + s, a, z - h], [x + s, b, z + h], m, 0.018); }
  }
}
export function towerCrane(p, x = 0, { h = 5, jib = 4.4, back = 2.0, load = 3.0, counter = true } = {}) {
  const yel = 0xf2b632, m = paint(yel), dk = matte(0x2b3036), st = metal(0x8d969f);
  box(p, 1.5, 0.28, 1.5, matte(0x9aa1a6), x, 0.14, 0, 0.05);
  lattice(p, x, 0.28, h, 0.52, yel);
  box(p, 0.8, 0.22, 0.8, paint(0xd99a1b), x, h + 0.1, 0, 0.05);
  const top = h + 0.22;
  box(p, 0.55, 0.5, 0.56, paint(0xf7f4ec), x + 0.52, top + 0.02, 0.38, 0.09);
  box(p, 0.4, 0.3, 0.03, paint(0x9fc8de, { roughness: 0.1 }), x + 0.56, top + 0.08, 0.67, 0.02);
  // 앞 팔(삼각 격자)
  const jy = top + 0.3, apex = [x, top + 1.45, 0];
  for (const [zz, yy] of [[-0.2, jy], [0.2, jy], [0, jy + 0.34]]) line(p, [x - 0.1, yy, zz], [x + jib, yy, zz], m, 0.035);
  for (let i = 0; i < 9; i++) { const a = x + i * jib / 9, b = x + (i + 1) * jib / 9, c = (a + b) / 2; for (const zz of [-0.2, 0.2]) { line(p, [a, jy, zz], [c, jy + 0.34, 0], m, 0.014); line(p, [c, jy + 0.34, 0], [b, jy, zz], m, 0.014); } line(p, [a, jy, -0.2], [a, jy, 0.2], m, 0.012); }
  // 뒤 팔과 균형추
  for (const zz of [-0.22, 0.22]) line(p, [x, jy, zz], [x - back, jy, zz], m, 0.045);
  for (let i = 0; i <= 5; i++) line(p, [x - back * i / 5, jy, -0.22], [x - back * i / 5, jy, 0.22], m, 0.015);
  const cx = x - back + 0.34;
  if (counter) for (let i = 0; i < 3; i++) box(p, 0.19, 0.52, 0.56, matte(0x8d9398), cx - 0.22 + i * 0.22, jy - 0.14, 0, 0.025);
  // 꼭대기와 당김줄
  for (const zz of [-0.2, 0.2]) { line(p, [x - 0.25, top, zz], apex, m, 0.035); line(p, [x + 0.25, top, zz], apex, m, 0.035); }
  line(p, apex, [x + jib * 0.82, jy + 0.34, 0], st, 0.016); line(p, apex, [x - back + 0.12, jy + 0.05, 0], st, 0.016);
  // 도르래 수레·와이어·갈고리·짐
  const tx = x + load;
  box(p, 0.36, 0.1, 0.5, dk, tx, jy - 0.07, 0, 0.03);
  const hy = h - 1.6;
  for (const zz of [-0.06, 0.06]) line(p, [tx, jy - 0.1, zz], [tx, hy + 0.3, zz], st, 0.012);
  box(p, 0.24, 0.2, 0.2, paint(0xd2432f), tx, hy + 0.26, 0, 0.04); torus(p, 0.1, 0.03, st, tx, hy + 0.08, 0);
  for (const s of [-0.55, 0.55]) line(p, [tx, hy + 0.0, 0], [tx + s, hy - 0.5, 0], st, 0.012);
  const steel = paint(0xb8532f, { roughness: 0.55, metalness: 0.3 });
  for (const yy of [-0.54, -0.74]) box(p, 1.5, 0.06, 0.34, steel, tx, hy + yy, 0, 0.012);
  box(p, 1.5, 0.18, 0.08, steel, tx, hy - 0.64, 0, 0.012);
  return { pivot: [x, jy, 0.3], counter: [cx, jy - 0.14, 0.3], load: [tx, hy - 0.64, 0.2], trolley: [tx, jy - 0.07, 0.3], base: [x, 0.3, 0.75], apex };
}

// 다리: 교각 위의 상판, 난간
export function bridge(p, x0, x1, y, { piers = 3, z = 0 } = {}) {
  const con = matte(0xcfc7b8, { roughness: 0.85 }), dk = matte(0x55606a);
  const out = [];
  for (let i = 0; i < piers; i++) {
    const x = x0 + (x1 - x0) * (i + 0.5) / piers;
    box(p, 0.42, y - 0.34, 1.0, con, x, (y - 0.34) / 2, z, 0.14); box(p, 0.8, 0.18, 1.3, con, x, y - 0.3, z, 0.05); box(p, 0.7, 0.16, 1.3, con, x, 0.08, z, 0.05);
    out.push([x, y - 0.3, z + 0.7]);
  }
  box(p, x1 - x0, 0.2, 1.5, matte(0x9fa6ad), (x0 + x1) / 2, y - 0.11, z, 0.04);
  box(p, x1 - x0, 0.03, 1.2, dk, (x0 + x1) / 2, y + 0.0, z, 0.01);
  for (let x = x0 + 0.2; x < x1; x += 0.8) box(p, 0.42, 0.012, 0.05, paint(0xf6efd8), x, y + 0.02, z, 0.004);
  const rm = metal(0x9aa6b2);
  for (const zz of [-0.72, 0.72]) { line(p, [x0, y + 0.34, z + zz], [x1, y + 0.34, z + zz], rm, 0.028); for (let x = x0 + 0.15; x <= x1 - 0.1; x += 0.5) line(p, [x, y, z + zz], [x, y + 0.34, z + zz], rm, 0.02); }
  return out;
}

export function opener(p) {
  const water = matte(0x69b4d8, { roughness: 0.35 }), grass = matte(0x8cb45d);
  box(p, 22, 0.12, 4.4, grass, -3.6, -0.08, -0.2, 0.02);
  box(p, 8.4, 0.1, 4.2, water, 3.4, -0.02, -0.15, 0.02);
  for (let i = 0; i < 22; i++) box(p, 0.5 + seed(i) * 0.5, 0.012, 0.05, matte(0xd6eef7), -0.6 + seed(i * 2.1) * 7.8, 0.04, -1.8 + seed(i * 3.7) * 3.6, 0.004);
  towerCrane(p, -3.5, { h: 6.4, jib: 4.0, load: 4.2, back: 1.7 });
  bridge(p, -0.9, 5.6, 1.7, { piers: 2, z: 0.2 });
  car(p, 0.45, 1.76, 0.2, 0.62, 0xc8453a);
  car(p, 2.75, 1.76, 0.2, 0.62, 0x3f6f9f);
  // 안전모를 쓴 사람
  const k = child(p, -2.2, 1.0, { shirt: 0xef8434, turn: 0.3 }); k.scale.setScalar(0.55);
  const hat = grp(p, -2.2, 1.32, 1.0); lathe(hat, [[0.24, 0], [0.22, 0.02], [0.2, 0.13], [0.1, 0.2], [0, 0.21]], paint(0xf6c93a), 0, 0.05, 0.02);
  return { crane: [-3.5, 4.8, 0.3], bridge: [3.2, 1.6, 1.0] };
}

// 지렛대: 삼각 받침 위의 1 m 자와 양쪽의 추
export function lever(p, { x1 = -2.0, x2 = 1.4, m1 = 2, m2 = 3 } = {}) {
  slab(p, 7.6, 2.2, 0xd9ccb0);
  const sh = new THREE.Shape(); sh.moveTo(-0.55, 0); sh.lineTo(0.55, 0); sh.lineTo(0.06, 1.55); sh.lineTo(-0.06, 1.55); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }); g.translate(0, 0, -0.3); mesh(p, g, paint(0x2f6b4a), 0, 0, 0);
  const y = 1.66;
  box(p, 6.3, 0.16, 0.5, matte(0xf2d699, { roughness: 0.5 }), 0, y, 0, 0.03);
  for (let i = -30; i <= 30; i++) box(p, 0.014, i % 10 ? (i % 5 ? 0.06 : 0.09) : 0.14, 0.01, matte(0x2a3038), i * 0.1, y + 0.01, 0.255, 0.002);
  const hang = (x, n) => { line(p, [x, y - 0.08, 0.1], [x, y - 0.4, 0.1], matte(0x3a3f45), 0.012); for (let i = 0; i < n; i++) hookWeight(p, x, y - 0.4 - i * 0.3, 0.1, { r: 0.24 }); };
  hang(x1, m1); hang(x2, m2);
  return { pivot: [0, y + 0.1, 0.3], left: [x1, y - 0.55, 0.4], right: [x2, y - 0.55, 0.4], lx: [x1, y + 0.2, 0.3], rx: [x2, y + 0.2, 0.3], foot: [0, 0.0, 0.6] };
}

// 삼각대와 휴대 전화
export function tripod(p, x, z, h = 2.2, { turn = 0 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const dk = metal(0x3a414a, { roughness: 0.4 });
  for (const a of [-0.55, 0.55]) line(g, [0, h * 0.75, 0], [a, 0, 0.25], dk, 0.035);
  line(g, [0, h * 0.75, 0], [0, 0, -0.55], dk, 0.035); line(g, [0, h * 0.7, 0], [0, h, 0], dk, 0.04);
  box(g, 0.16, 0.12, 0.16, matte(0x2b3036), 0, h, 0, 0.03);
  box(g, 0.95, 0.52, 0.08, paint(0x222830, { roughness: 0.2 }), 0, h + 0.34, 0, 0.06);
  box(g, 0.83, 0.43, 0.012, paint(0x7fb6d6, { roughness: 0.05, emissive: 0x17384a }), 0, h + 0.34, -0.047, 0.005);
  cyl(g, 0.055, 0.055, 0.03, metal(0x222830), 0.34, h + 0.5, 0.05, 20).rotation.x = H;
  return g;
}
export function rampVideo(p) {
  slab(p, 8.6, 3.4, 0xd9ccb0);
  const tilt = 0.16, L = 6.0, g = grp(p, -0.3, 0.85, -0.3); g.rotation.z = -tilt;
  rail(g, -L / 2, L / 2, { feet: false });
  labCart(g, -1.9, 0.0, 0, { c: 0x2f8a5b, len: 1.0, spring: false, flag: true });
  rulerH(g, -2.7, -0.06, 0.62, 54, 0.1, { h: 0.2, over: 0.1 });
  for (let i = 0; i < 4; i++) box(p, 1.1, 0.2, 1.1, paint([0x3f6f9f, 0xc8553d, 0x8a6fb0, 0x2f8a5b][i]), -2.85, 0.1 + i * 0.21, -0.3, 0.03);
  box(p, 0.3, 0.22, 1.2, matte(0x55606a), 2.55, 0.11, -0.3, 0.03);
  const t = tripod(p, 0.3, 1.45, 1.35, { turn: PI });
  return { cart: [-2.2, 1.7, -0.3], phone: [0.3, 2.3, 1.45], books: [-2.85, 0.5, 0.3], end: [2.5, 0.5, 0.3] };
}

// 얼음판에서 손바닥을 마주 대고 미는 두 사람
function skate(p, x, y, z) { box(p, 0.06, 0.05, 0.56, metal(0xcfd8df, { roughness: 0.2 }), x, y, z, 0.01); }
export function skaters(p, { mass = false } = {}) {
  box(p, 8.6, 0.12, 2.6, paint(0xd4ecf7, { roughness: 0.08, clearcoat: 1 }), 0, -0.07, 0, 0.04);
  for (let i = 0; i < 9; i++) line(p, [-3.8 + i * 0.9, 0.001, 0.9 - seed(i) * 1.6], [-3.2 + i * 0.9, 0.001, 0.7 - seed(i * 3) * 1.4], matte(0xffffff), 0.006);
  const make = (x, dir, shirt, hair, s) => {
    const g = grp(p, x, 0.06, 0); g.scale.setScalar(s); g.rotation.y = dir * H * 0.95;
    child(g, 0, 0, { shirt, hair, hip: [0, 0.95, -0.12], chest: [0, 1.58, 0.0], head: [0, 2.16, 0.1], hands: [[-0.24, 1.5, 0.86], [0.24, 1.5, 0.86]], elbows: [[-0.46, 1.32, 0.34], [0.46, 1.32, 0.34]], feet: [[-0.22, 0.14, -0.45], [0.22, 0.14, 0.2]], knees: [[-0.22, 0.56, -0.2], [0.22, 0.56, 0.3]], tilt: -0.02 });
    skate(g, -0.22, 0.03, -0.36); skate(g, 0.22, 0.03, 0.3);
  };
  make(-1.05, 1, 0x2f6b4a, 0x3a2b22, 1.0); make(1.05, -1, 0xc8553d, 0x55361f, 0.93);
  return { a: [-1.35, 1.3, 0.55], b: [1.35, 1.2, 0.55], hand: [0, 1.5, 0.4], headA: [-1.1, 2.6, 0.2], headB: [1.1, 2.45, 0.2] };
}
export function thrower(p) {
  box(p, 7.2, 0.12, 2.4, paint(0xd4ecf7, { roughness: 0.08, clearcoat: 1 }), 0, -0.07, 0, 0.04);
  const g = grp(p, -1.4, 0.06, 0); g.rotation.y = H * 0.9;
  child(g, 0, 0, { shirt: 0x3f6f9f, hip: [0, 0.95, -0.05], chest: [0, 1.6, 0.04], head: [0, 2.18, 0.08], hands: [[-0.2, 1.45, 0.78], [0.2, 1.45, 0.78]], elbows: [[-0.44, 1.34, 0.3], [0.44, 1.34, 0.3]], feet: [[-0.2, 0.14, -0.15], [0.2, 0.14, 0.2]] });
  skate(g, -0.2, 0.03, -0.06); skate(g, 0.2, 0.03, 0.29);
  const bag = grp(p, 0.45, 1.5, 0); box(bag, 0.55, 0.45, 0.45, matte(0x8a6a44), 0, 0, 0, 0.14); torus(bag, 0.14, 0.035, matte(0x5a4430), 0, 0.27, 0);
  return { kid: [-1.4, 1.1, 0.5], bag: [0.45, 1.5, 0.3], head: [-1.3, 2.6, 0.2] };
}

// 발사체: 연료 분사
export function rocket(p) {
  box(p, 3.6, 0.2, 2.2, matte(0x9aa1a6), 0, -0.1, 0, 0.05);
  const g = grp(p, 0.2, 2.2, 0), white = paint(0xf3f4f2, { roughness: 0.25 }), red = paint(0xd2432f);
  lathe(g, [[0.001, 0.0], [0.46, 0.0], [0.5, 0.15], [0.5, 2.6], [0.47, 2.9], [0.001, 2.9]], white, 0, 0, 0);
  lathe(g, [[0.47, 0], [0.44, 0.3], [0.32, 0.72], [0.14, 1.02], [0.001, 1.12]], red, 0, 2.88, 0);
  for (const yy of [0.9, 1.0]) torus(g, 0.505, 0.022, red, 0, yy, 0).rotation.x = H;
  for (let i = 0; i < 2; i++) { cyl(g, 0.13, 0.13, 0.05, metal(0x2b3036), 0, 1.6 + i * 0.55, 0.5, 32).rotation.x = H; cyl(g, 0.09, 0.09, 0.055, paint(0x9fd0ea, { roughness: 0.05 }), 0, 1.6 + i * 0.55, 0.51, 32).rotation.x = H; }
  for (let i = 0; i < 4; i++) { const a = i * H + PI / 4, f = grp(g, 0, 0, 0); f.rotation.y = a; const sh = new THREE.Shape(); sh.moveTo(0.45, 0.0); sh.lineTo(0.95, -0.3); sh.lineTo(0.95, 0.15); sh.lineTo(0.46, 0.9); sh.closePath(); const ge = new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01 }); ge.translate(0, 0, -0.035); mesh(f, ge, red, 0, 0, 0); }
  lathe(g, [[0.22, 0], [0.3, -0.34], [0.34, -0.38], [0.28, -0.34], [0.2, 0]], metal(0x6b747d), 0, 0.02, 0);
  // 화염: 겹쳐 놓은 반투명 원뿔
  const fl = (r, h, c, o, y) => { const m = mesh(g, new THREE.ConeGeometry(r, h, 40, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), 0, y - h / 2, 0); m.rotation.x = PI; m.userData.noShadow = true; };
  fl(0.34, 1.35, 0xff7a1f, 0.8, -0.36); fl(0.22, 0.95, 0xffc53d, 0.9, -0.36); fl(0.11, 0.6, 0xfff3c8, 1, -0.36);
  // 연기
  const sm = matte(0xe9e6e0, { roughness: 1 });
  for (let i = 0; i < 26; i++) { const a = seed(i * 1.7) * PI * 2, rr = 0.2 + seed(i * 2.3) * 1.4; const r = 0.22 + seed(i * 5.1) * 0.26; ball(p, 0.2 + cos(a) * rr * 1.05, 0.14 + seed(i * 3.3) * 0.3, sin(a) * rr * 0.55, r, r * 0.82, r, sm); }
  return { body: [0.7, 3.6, 0.5], flame: [0.55, 1.1, 0.4], nose: [0.2, 6.2, 0] };
}

// 충돌 수레 두 대와 운동 센서
function sensor(p, x, dir) {
  const g = grp(p, x, 0, 0); box(g, 0.4, 0.62, 0.6, paint(0xf1ede4), 0, 0.42, 0, 0.09); cyl(g, 0.16, 0.16, 0.06, metal(0x8a949e), dir * 0.21, 0.46, 0, 36).rotation.z = H;
  for (const r of [0.05, 0.1]) torus(g, r, 0.01, matte(0x2b3036), dir * 0.245, 0.46, 0).rotation.y = H;
  box(g, 0.2, 0.1, 0.36, matte(0x2b3036), 0, 0.06, 0, 0.03);
}
export function collideKit(p, { sensors = true, pads = true, magnet = false, x1 = -1.3, x2 = 1.0 } = {}) {
  rail(p, -3.6, 3.6);
  const cart = (x, c, flip) => { const g = grp(p, x, 0, 0); g.rotation.y = flip ? PI : 0; labCart(g, 0, 0, 0, { c, len: 1.3, spring: false, flag: false }); return g; };
  cart(x1, 0x2f8a5b, false); cart(x2, 0xc8553d, true);
  if (pads) for (const [x, s] of [[x1 + 0.72, 1], [x2 - 0.72, -1]]) box(p, 0.07, 0.24, 0.42, matte(0x2b3036), x, 0.35, 0, 0.02);
  if (magnet) for (const [x, c] of [[x1 + 0.8, 0xdf3a33], [x2 - 0.8, 0xdf3a33]]) { box(p, 0.22, 0.2, 0.46, paint(c), x, 0.36, 0, 0.03); }
  if (sensors) { sensor(p, -3.25, 1); sensor(p, 3.25, -1); }
  return { A: [x1, 0.75, 0.5], B: [x2, 0.75, 0.5], sA: [-3.25, 0.8, 0.4], sB: [3.25, 0.8, 0.4], topA: [x1, 0.55, 0], topB: [x2, 0.55, 0], end: [0, -0.3, 0.6] };
}

// 튀는 공 실험
export function bounce(p) {
  slab(p, 5.6, 2.4, 0xcdbb95);
  const x = -0.4;
  box(p, 1.0, 0.16, 0.8, matte(0x2b3036), x - 0.55, 0.08, -0.2, 0.04);
  cyl(p, 0.05, 0.05, 4.7, metal(), x - 0.55, 2.4, -0.2, 16);
  rulerV(p, x - 0.2, 4.55, -0.2, 100, 0.045, { w: 0.34, over: 0.1 });
  const g = grp(p, x + 0.55, 0, 0.0);
  const red = paint(0xe2523f);
  ball(g, 0, 4.55 + 0.27, 0, 0.27, 0.27, 0.27, red);
  for (const [dx, y] of [[0.0, 3.65], [0.0, 2.95]]) ball(g, dx, y, 0, 0.27, 0.27, 0.27, P.paint(0xe2523f, { transparent: true, opacity: 0.22, depthWrite: false }));
  tripod(p, 2.1, 0.55, 1.6, { turn: -0.55 });
  return { ball: [x + 0.55, 4.82, 0.3], ruler: [x - 0.3, 2.2, 0.1], floor: [x + 0.55, 0.05, 0.4], phone: [2.1, 2.0, 0.6], top: [x + 0.55, 4.55, 0.3] };
}

// 줄의 실험: 추가 내려오며 물갈퀴를 돌린다
export function joule(p) {
  slab(p, 8.4, 2.6, 0xd9ccb0);
  const R = 1.15, top = 2.0, dk = matte(0x2b3036), brass = metal(0xb08d3f, { roughness: 0.3 }), steel = metal(0x8d969f);
  lathe(p, [[0, 0.0], [R - 0.05, 0.0], [R, 0.06], [R, top], [R + 0.05, top + 0.03], [R - 0.06, top + 0.03], [R - 0.08, 0.14], [0, 0.14]], glass(0xc9e6f4, 0.22), 0, 0, 0);
  cyl(p, R - 0.09, R - 0.09, top * 0.72, glass(0x55aad8, 0.34), 0, 0.14 + top * 0.36, 0, 64);
  cyl(p, 0.055, 0.055, 2.75, steel, 0, 1.6, 0, 20);
  for (const y of [0.55, 1.15]) for (let i = 0; i < 4; i++) { const v = grp(p, 0, y, 0); v.rotation.y = i * H + 0.35; box(v, R - 0.35, 0.34, 0.05, brass, (R - 0.35) / 2 + 0.06, 0, 0, 0.012); }
  cyl(p, 0.3, 0.3, 0.3, matte(0xc48a4e), 0, 2.72, 0, 40); for (const y of [2.55, 2.89]) cyl(p, 0.36, 0.36, 0.06, matte(0xa8723f), 0, y, 0, 40);
  for (const s of [-1, 1]) {
    const px = s * 3.0;
    box(p, 0.2, 3.3, 0.24, matte(0xa8723f), px - s * 0.0, 1.65, -0.42, 0.04);
    line(p, [px, 3.2, -0.42], [px, 3.2, 0.1], steel, 0.05);
    torus(p, 0.27, 0.06, steel, px, 2.93, 0.02).rotation.y = 0;
    line(p, [s * 0.3, 2.72, 0.02], [px - s * 0.0, 3.2, 0.02], matte(0x6a4c36), 0.015);
    line(p, [px + s * 0.27, 2.93, 0.02], [px + s * 0.27, 1.6, 0.02], matte(0x6a4c36), 0.015);
    const w = grp(p, px + s * 0.27, 1.05, 0.02); cyl(w, 0.3, 0.3, 0.55, metal(0x6f7a86, { roughness: 0.4 }), 0, 0.24, 0, 48); torus(w, 0.08, 0.025, steel, 0, 0.6, 0);
  }
  cyl(p, 0.045, 0.045, 2.2, glass(0xffffff, 0.5), 0.62, 1.8, 0.35, 16); cyl(p, 0.016, 0.016, 1.4, paint(0xd2432f), 0.62, 1.42, 0.35, 8); ball(p, 0.62, 0.72, 0.35, 0.07, 0.07, 0.07, paint(0xd2432f));
  return { wL: [-3.27, 1.3, 0.4], wR: [3.27, 1.3, 0.4], paddle: [-0.6, 0.55, 0.4], water: [-0.7, 1.1, 1.1], therm: [0.62, 2.8, 0.4], drum: [0.36, 2.85, 0.2] };
}

// 영구 운동을 주장한 바퀴(오른쪽 추는 바깥으로 젖혀지고 왼쪽 추는 접힌다)
export function wheel(p) {
  slab(p, 5.4, 2.2, 0xd9ccb0);
  const cy = 2.55, R = 1.45, wood = matte(0xb97f45), dk = matte(0x2b3036), steel = metal(0x8d969f), brass = metal(0xb08d3f, { roughness: 0.28 });
  for (const s of [-1, 1]) { line(p, [s * 1.2, 0, -0.35], [0, cy, -0.35], wood, 0.1); box(p, 0.6, 0.16, 0.5, wood, s * 1.2, 0.08, -0.35, 0.04); }
  torus(p, R, 0.085, wood, 0, cy, 0); torus(p, R - 0.2, 0.03, wood, 0, cy, 0);
  for (let i = 0; i < 6; i++) { const a = i * PI / 6; line(p, [cos(a) * R, cy + sin(a) * R, 0], [-cos(a) * R, cy - sin(a) * R, 0], wood, 0.035); }
  cyl(p, 0.2, 0.2, 0.46, steel, 0, cy, -0.05, 32).rotation.x = H; cyl(p, 0.07, 0.07, 0.62, dk, 0, cy, -0.05, 16).rotation.x = H;
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6 + 0.12, px = cos(a) * R, py = cy + sin(a) * R, out = cos(a) > 0;
    const dir = out ? a - 0.12 : a + PI * 0.78, L = 0.62, ex = px + cos(dir) * L, ey = py + sin(dir) * L;
    cyl(p, 0.06, 0.06, 0.22, dk, px, py, 0.1, 16).rotation.x = H;
    line(p, [px, py, 0.18], [ex, ey, 0.18], steel, 0.032);
    ball(p, ex, ey, 0.18, 0.15, 0.15, 0.15, brass);
  }
  return { c: [0, cy, 0.2], right: [R + 0.55, cy, 0.3], left: [-R + 0.1, cy, 0.3] };
}

// 손수레
export function barrow(p) {
  slab(p, 7.2, 2.4, 0xd9ccb0);
  const red = paint(0x2f8a5b), dk = matte(0x2b3036), st = metal(0x6f7a86);
  const wx = -2.0;
  cyl(p, 0.5, 0.5, 0.26, matte(0x2b3036), wx, 0.5, 0, 48).rotation.x = H; cyl(p, 0.25, 0.25, 0.28, metal(0xc9ced3), wx, 0.5, 0, 40).rotation.x = H; cyl(p, 0.07, 0.07, 0.7, st, wx, 0.5, 0, 16).rotation.x = H;
  for (const z of [-0.34, 0.34]) { line(p, [wx, 0.5, z], [1.5, 1.12, z * 1.6], st, 0.055); line(p, [1.5, 1.12, z * 1.6], [2.3, 1.22, z * 1.7], dk, 0.085); line(p, [0.9, 1.0, z * 1.4], [1.05, 0.02, z * 1.5], st, 0.05); }
  const sh = new THREE.Shape(); sh.moveTo(-1.35, 0.55); sh.lineTo(0.55, 0.55); sh.lineTo(1.15, 1.35); sh.lineTo(-1.95, 1.35); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: 1.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }); g.translate(0, 0.0, -0.55); mesh(p, g, red, -0.0, 0.1, 0);
  const sack = matte(0xc9a96c, { roughness: 0.95 });
  for (const [x, y, z, rz] of [[-1.15, 1.6, -0.15, 0.1], [-0.35, 1.62, 0.2, -0.05], [0.35, 1.58, -0.1, 0.12], [-0.7, 1.95, 0.05, -0.1]]) { const s = box(p, 0.8, 0.36, 0.7, sack, x, y, z, 0.17); s.rotation.z = rz; }
  return { axle: [wx, 0.5, 0.45], load: [-0.6, 1.75, 0.55], hand: [2.2, 1.25, 0.55], floor: [wx, 0, 0.6] };
}

// 옆에서 본 화물차(다리 그림에 얹는다)
export function truck(p, color = 0x3f6f9f) {
  const body = paint(color), dk = matte(0x2b3036), white = paint(0xeef0ea);
  box(p, 1.9, 1.05, 1.0, white, -0.55, 1.12, 0, 0.08);
  for (let i = 0; i < 6; i++) box(p, 0.035, 0.92, 0.03, matte(0xc9ccc4), -1.33 + i * 0.31, 1.12, 0.505, 0.008);
  box(p, 1.9, 0.07, 0.03, matte(0xb9bdb6), -0.55, 1.65, 0.505, 0.008); box(p, 1.9, 0.1, 0.03, paint(0xc8453a), -0.55, 0.72, 0.505, 0.008);
  box(p, 0.85, 0.95, 1.0, body, 0.9, 1.02, 0, 0.2);
  box(p, 0.46, 0.38, 0.04, paint(0xbfe0ee, { roughness: 0.08 }), 0.97, 1.22, 0.5, 0.06);
  box(p, 0.03, 0.62, 0.02, dk, 0.68, 0.98, 0.505, 0.004); box(p, 0.14, 0.05, 0.03, metal(0xc9ced3), 0.8, 0.93, 0.51, 0.012);
  box(p, 0.08, 0.18, 0.96, dk, 1.36, 0.64, 0, 0.03); box(p, 0.04, 0.13, 0.2, paint(0xffe39a, { emissive: 0x8a6a10, emissiveIntensity: 0.4 }), 1.33, 0.86, 0.34, 0.02);
  for (const x of [-1.15, -0.45, 0.95]) torus(p, 0.34, 0.045, dk, x, 0.32, 0.48);
  box(p, 2.9, 0.18, 0.9, dk, -0.1, 0.55, 0, 0.04);
  for (const x of [-1.15, -0.45, 0.95]) for (const z of [-0.45, 0.45]) { cyl(p, 0.3, 0.3, 0.2, dk, x, 0.3, z, 40).rotation.x = H; cyl(p, 0.13, 0.13, 0.23, metal(0xc9ced3), x, 0.3, z, 24).rotation.x = H; }
  return { L: [-1.55, 0.3, 0.55], R: [1.4, 0.3, 0.55], top: [-0.55, 1.65, 0] };
}
