// 고1 통합과학1 3단원 3D 부품 6: 자동차·수레·벽·공·당구대·방망이·탁자·건물·바위와 뿌리·우주에서 본 땅·유전자
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, tube, paint, matte, metal, mesh } from './parts.js';
import { seed, ball, cloud } from './parts-water.js';
import { N, boulder, grass, tree } from './parts-land.js';
import { car } from './parts-m21-u03.js';
import { labCart, woodBlockG, steelBall, rubberBall } from './parts-m31-u04.js';
import { table } from './parts-s62-u04.js';
import { satellite } from './parts-m12-u01.js';
import { moon } from './parts-s42-u01.js';
import { chromDna } from './parts-m32-u02-kit.js';
import * as B from './parts-h1-u03-bio.js';
import { helix } from './parts-m32-u02.js';
import { sweep } from './parts-m32-u02.js';
import { baseball } from './parts-h1-u03-mech2.js';
import { waterLand } from './parts-h1-u03-land.js';
import { canvasTex } from './parts-h1-u03-geo.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;

export function sedan(p) { car(p, 0, 0, 0, { color: 0xd9493a }); return { front: [1.65, 0.7, 0.4], rear: [-1.6, 0.7, 0.4], top: [0, 1.62, 0], mid: [0, 0.9, 0.7] }; }

// 실험 수레. load: 0(그냥), 1(상자 하나), 2(상자 둘)
export function cartBox(p, load = 0) {
  labCart(p, 0, 0, 0, { flag: false, spring: false, c: load === 1 ? 0x2f6cc0 : 0x2f8a5b });
  const xs = load === 2 ? [-0.35, 0.35] : load === 1 ? [0] : [];
  for (const x of xs) woodBlockG(p, x, 0.5, 0, 0.62, 0.56, 0.6);
  return { back: [-0.8, 0.4, 0.3], front: [0.8, 0.4, 0.3], top: [0, load ? 1.08 : 0.5, 0], mid: [0, 0.33, 0.4] };
}

// 벽돌 벽. 공이 오는 쪽은 -x 면
export function brickWall(p) {
  const mortar = matte(0xd8d0c2, { roughness: 1 }), cols = [0xb35a3c, 0xa94f33, 0xbd6644];
  box(p, 0.5, 2.6, 1.6, mortar, 0, 1.3, 0, 0.01);
  for (let r = 0; r < 12; r++) {
    const y = 0.11 + r * 0.215, off = r % 2 ? 0.2 : 0;
    for (let k = -1; k < 5; k++) { const z = -0.8 + off + k * 0.4, z0 = Math.max(-0.8, z + 0.012), z1 = Math.min(0.8, z + 0.388); if (z1 - z0 < 0.04) continue; box(p, 0.03, 0.19, z1 - z0, matte(cols[(r + k + 3) % 3]), -0.255, y, (z0 + z1) / 2, 0.006); }
    for (let k = -1; k < 2; k++) { const x = -0.25 + off + k * 0.4, x0 = Math.max(-0.25, x + 0.012), x1 = Math.min(0.25, x + 0.388); if (x1 - x0 < 0.04) continue; box(p, x1 - x0, 0.19, 0.03, matte(cols[(r + k + 4) % 3]), (x0 + x1) / 2, y, 0.805, 0.006); }
  }
  box(p, 0.6, 0.14, 1.72, matte(0x9a948a), 0, 2.66, 0, 0.03);
  return { face: [-0.27, 1.3, 0], faceLow: [-0.27, 0.6, 0], faceHigh: [-0.27, 2.1, 0], top: [0, 2.73, 0], base: [-0.25, 0, 0] };
}

export function ballRed(p) { rubberBall(p, 0, 0.5, 0, 0.5); return { center: [0, 0.5, 0] }; }
export function ballBlue(p) { rubberBall(p, 0, 0.5, 0, 0.5, 0x2f6cc0); return { center: [0, 0.5, 0] }; }
export function ballSteel(p) { steelBall(p, 0, 0.5, 0, 0.5); return { center: [0, 0.5, 0] }; }

// 당구대 한 조각 위의 흰 공(A)과 빨간 공(B)
export function billiard(p, xa, xb) {
  const felt = matte(0x2e7d52, { roughness: 1 }), rail = matte(0x8a5a32, { roughness: 0.5 }), cush = matte(0x256a45, { roughness: 1 });
  box(p, 6.2, 0.2, 1.7, felt, 0, -0.1, 0, 0.02);
  for (const s of [-1, 1]) { box(p, 6.6, 0.3, 0.24, rail, 0, 0.02, s * 0.99, 0.08); box(p, 6.2, 0.14, 0.12, cush, 0, 0.07, s * 0.82, 0.05); box(p, 0.24, 0.3, 1.75, rail, s * 3.2, 0.02, 0, 0.08); }
  const mk = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.1 });
  for (const [x, c] of [[xa, 0xf6f2e6], [xb, 0xc62f2a]]) mesh(p, new THREE.SphereGeometry(0.3, 64, 48), mk(c), x, 0.3, 0);
  return { a: [xa, 0.3, 0], b: [xb, 0.3, 0], aTop: [xa, 0.62, 0], bTop: [xb, 0.62, 0] };
}

// 나무 방망이(세워 쥔 모습)와 공
export function batBall(p) {
  const wood = new THREE.MeshPhysicalMaterial({ color: 0xd9a35f, roughness: 0.35, clearcoat: 0.6 });
  const g = grp(p, 0.55, 0.35, 0); g.rotation.z = -0.18;
  lathe(g, [[0, -0.06], [0.11, -0.04], [0.11, 0.03], [0.062, 0.08], [0.06, 0.8], [0.085, 1.25], [0.15, 1.75], [0.17, 2.3], [0.16, 2.55], [0.1, 2.63], [0, 2.65]], wood, 0, 0, 0, 48);
  for (let i = 0; i < 9; i++) cyl(g, 0.068, 0.068, 0.05, matte(0x2c2f34, { roughness: 0.9 }), 0, 0.16 + i * 0.06, 0, 24);
  baseball(p, 0.45, 2.32, 0, 0.24);
  return { ball: [0.45, 2.32, 0.2], bat: [0.95, 2.3, 0] };
}

export function deskTable(p) { table(p, 0, 0, 2.4, 1.3, 1.6); return { topL: [-1.2, 1.6, 0], topR: [1.2, 1.6, 0], footL: [-1.0, 0, 0.45], footR: [1.0, 0, 0.45] }; }

// 평평한 옥상이 있는 3층 건물(옥상 오른쪽 끝에서 공을 던진다)
export function building(p) {
  const wall = matte(0xe9dcc3, { roughness: 0.95 }), trim = matte(0x9c8a70), glassM = paint(0x5d8fb0, { roughness: 0.1, metalness: 0.3 });
  box(p, 2.4, 3.6, 1.6, wall, 0, 1.8, 0, 0.03);
  box(p, 2.55, 0.14, 1.75, trim, 0, 3.66, 0, 0.02);
  for (let f = 0; f < 3; f++) for (let k = 0; k < 3; k++) { const x = -0.75 + k * 0.75, y = 0.75 + f * 1.1; box(p, 0.5, 0.6, 0.06, trim, x, y, 0.8, 0.01); box(p, 0.4, 0.5, 0.04, glassM, x, y, 0.835, 0.008); box(p, 0.03, 0.5, 0.02, trim, x, y, 0.86, 0.002); }
  for (let f = 1; f < 3; f++) box(p, 2.44, 0.08, 1.64, trim, 0, f * 1.1 + 0.2, 0, 0.01);
  box(p, 0.08, 0.5, 1.6, trim, -1.17, 3.98, 0, 0.01); box(p, 1.9, 0.5, 0.08, trim, -0.25, 3.98, -0.76, 0.01);
  box(p, 0.7, 0.8, 0.7, wall, -0.6, 4.12, -0.2, 0.03); box(p, 0.3, 0.6, 0.02, matte(0x7a5638), -0.6, 4.02, 0.16, 0.005);
  return { edge: [1.27, 3.73, 0.4], foot: [1.2, 0, 0.8], left: [-1.2, 0, 0.8] };
}

export function sat(p) { satellite(p, 0, 0, 0, 1, { tilt: 0.3 }); return { center: [0, 0, 0.4] }; }
export function fullMoon(p) { moon(p, 0, 0, 0, 1, 180); return { center: [0, 0, 1] }; }

// 바위틈을 파고든 뿌리
export function rootRock(p) {
  box(p, 4.4, 0.3, 2.4, matte(0x8a6a4a, { roughness: 1 }), 0, -0.15, 0, 0.05);
  const a = boulder(p, -0.98, 0.76, 0, 1.0, 0x9a948a, false); a.rotation.set(0.1, 0.7, 0.2);
  const b = boulder(p, 1.04, 0.72, 0.02, 0.98, 0x8f8a80, false); b.rotation.set(-0.08, 2.4, -0.22);
  const bark = matte(0x6f4c30, { roughness: 0.95 });
  const root = (pts, r0, r1) => sweep(p, pts, t => r0 + (r1 - r0) * t, bark, { n: 120, m: 14 });
  tree(p, 0.0, 1.52, 0.35, 1.45);
  root([[0.0, 1.62, 0.36], [-0.03, 1.36, 0.6], [0.09, 1.02, 0.56], [-0.05, 0.68, 0.66], [0.06, 0.36, 0.62], [0.0, 0.04, 0.78]], 0.12, 0.025);
  root([[0.0, 1.56, 0.4], [-0.22, 1.42, 0.72], [-0.3, 1.18, 0.84], [-0.26, 0.92, 0.9]], 0.06, 0.012);
  root([[0.02, 1.54, 0.4], [0.24, 1.44, 0.7], [0.44, 1.3, 0.82], [0.5, 1.06, 0.9]], 0.055, 0.01);
  root([[0.07, 1.0, 0.57], [0.2, 0.84, 0.72], [0.16, 0.62, 0.8]], 0.04, 0.008);
  root([[-0.04, 0.66, 0.66], [-0.2, 0.46, 0.8], [-0.16, 0.24, 0.9]], 0.034, 0.007);
  root([[0.04, 0.38, 0.62], [0.24, 0.22, 0.82], [0.4, 0.04, 0.9]], 0.032, 0.007);
  grass(p, [-2.1, 2.1, -1.1, 1.1], { n: 520, h: () => 0, size: 0.16, skip: (x, z) => Math.abs(x) < 1.8 && Math.abs(z) < 0.85 });
  return { rock: [-1.05, 0.9, 0.95], root: [0.05, 0.55, 0.75], tree: [0, 2.8, 0.6] };
}

// 우주에서 땅까지: 물 순환 풍경 위에 어두운 우주를 얹는다
export function fiveSpheres(p) {
  const at = waterLand(p);
  p.parent.background = canvasTex(1024, 640, (g, W, Hh) => {
    const q = g.createLinearGradient(0, 0, 0, Hh); for (const [a, c] of [[0, '#0b1533'], [0.2, '#142456'], [0.34, '#5d92cf'], [0.62, '#b9dbf3'], [1, '#e6f3f8']]) q.addColorStop(a, c); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
    for (let i = 0; i < 240; i++) { const x = seed(i + 0.5) * W, y = seed(i * 1.7 + 31) ** 1.4 * Hh * 0.22, r = 0.6 + 1.8 * seed(i + 9) ** 3; g.fillStyle = `rgba(255,255,255,${0.55 + 0.45 * seed(i + 3)})`; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fill(); }
  });
  return { ...at, space: [-2.0, 5.9, -1.0], air: [-1.8, 3.5, -1.0] };
}

// 염색체 → DNA → 유전자 → 단백질(아미노산 사슬)
export function geneProtein(p) {
  const at = chromDna(p);
  const cols = [0xe2654a, 0x2f8a5b, 0x3f78d2, 0xf0b932, 0x8d5aa8];
  // 구불구불 접힌 사슬: 길이를 같은 간격으로 잘라 구슬을 꿴다
  const path = t => [8.5 + 0.95 * sin(t * PI * 5) * (0.55 + 0.45 * sin(t * PI)), 1.75 - 3.5 * t, 0.3 * cos(t * PI * 5)];
  const fine = N(600, i => path(i / 599)), pts = [fine[0]];
  for (const q of fine) { const l = pts[pts.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1], q[2] - l[2]) >= 0.37) pts.push(q); }
  sweep(p, fine, () => 0.07, matte(0x8a7f6a), { n: 500, m: 10 });
  pts.forEach((q, i) => ball(p, ...q, 0.21, 0.21, 0.21, matte(cols[(i * 3 + Math.floor(i / 4)) % 5], { roughness: 0.4 })));
  return { ...at, protein: [8.5, 1.9, 0], proteinLow: [8.5, -1.9, 0] };
}

export function oneCloud(p) { cloud(p, 0, 0, 0, 1.6, 1, 0xffffff); return {}; }

// 오로라: 아래가 밝고 위로 갈수록 옅어지는 주름진 빛의 장막
export function aurora(p) {
  const tex = canvasTex(1024, 512, (g, W, H) => {
    for (let x = 0; x < W; x += 3) {
      const u = x / W, edge = Math.min(1, u * 6, (1 - u) * 6), base = H * (0.82 - 0.12 * sin(u * 9) - 0.05 * sin(u * 23)), top = base - H * (0.45 + 0.25 * seed(Math.floor(x / 15) + 3));
      const q = g.createLinearGradient(0, top, 0, base);
      q.addColorStop(0, 'rgba(150,90,200,0)'); q.addColorStop(0.45, `rgba(60,200,150,${0.45 * edge})`); q.addColorStop(0.95, `rgba(30,190,110,${0.95 * edge})`); q.addColorStop(1, 'rgba(30,190,110,0)');
      g.fillStyle = q; g.fillRect(x, top, 4, base - top);
    }
  });
  const m = mesh(p, new THREE.PlaneGeometry(4, 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }), 0, 0, 0);
  m.userData.noShadow = true; return {};
}

// 세로로 놓은 동물 세포(90° 돌림)
export function cellTall(p) {
  const g = grp(p, 0, 0.82, 0); const at = B.animalCellFull(g); g.rotation.y = PI / 2;
  return Object.fromEntries(Object.entries(at).map(([k, [x, y, z]]) => [k, [z, y + 0.82, -x]]));
}

export function dnaOnly(p) { helix(p, -3.1, 3.1, 0, { R: 0.6, pitch: 2.1 }); return { left: [-3.1, 0, 0], right: [3.1, 0, 0] }; }
// 한 가닥(RNA)
export function rnaOnly(p) {
  const at = x => [x, 0.22 * sin(x * 2.1), 0.2 * cos(x * 2.1)];
  sweep(p, N(160, i => at(-3.1 + 6.2 * i / 159)), () => 0.085, matte(0xd9822b, { roughness: 0.4 }), { n: 400, m: 14 });
  const cols = [0xd8483a, 0xf0c23c, 0x8cb548, 0x8d5aa8];
  for (let i = 0, x = -3.0; x < 3.05; x += 0.27, i++) { const [a, b, c] = at(x); box(p, 0.1, 0.6, 0.1, matte(cols[Math.floor(seed(i * 3.3) * 4)]), a, b - 0.36, c, 0.04); }
  return { left: [-3.1, 0, 0], right: [3.1, 0, 0] };
}
// 아미노산이 이어진 사슬
export function proteinOnly(p) {
  const cols = [0xe2654a, 0x2f8a5b, 0x3f78d2, 0xf0b932, 0x8d5aa8];
  const path = t => [-3.0 + 6.0 * t, 0.55 * sin(t * PI * 4), 0.3 * cos(t * PI * 4)];
  const fine = N(600, i => path(i / 599)), pts = [fine[0]];
  for (const q of fine) { const l = pts[pts.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1], q[2] - l[2]) >= 0.44) pts.push(q); }
  sweep(p, fine, () => 0.08, matte(0x8a7f6a), { n: 500, m: 10 });
  pts.forEach((q, i) => ball(p, ...q, 0.25, 0.25, 0.25, matte(cols[(i * 3 + Math.floor(i / 4)) % 5], { roughness: 0.4 })));
  return { left: [-3.0, 0, 0], right: [3.0, 0, 0] };
}
export function ballBase(p) { baseball(p, 0, 0.5, 0, 0.5); return { center: [0, 0.5, 0] }; }

// 손잡이 달린 유리컵. 바닥: 'floor' 시멘트, 'cushion' 방석
export function cupOn(p, soft) {
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0x9fd0ee, roughness: 0.08, transmission: 0.0, transparent: true, opacity: 0.72, clearcoat: 1 });
  let y = 0;
  if (soft) { box(p, 2.5, 0.46, 1.8, matte(0xc4562f, { roughness: 1 }), 0, 0.23, 0, 0.22); box(p, 2.2, 0.1, 1.55, matte(0xd9694a, { roughness: 1 }), 0, 0.46, 0, 0.05); y = 0.5; }
  else { box(p, 2.5, 0.3, 1.8, matte(0xa7a39b, { roughness: 1 }), 0, 0.15, 0, 0.02); y = 0.3; }
  lathe(p, [[0, 0.02], [0.4, 0], [0.44, 0.06], [0.5, 1.1], [0.53, 1.14], [0.47, 1.14], [0.42, 0.14], [0, 0.12]], glassM, 0, y, 0, 64);
  tube(p, [[0.47, y + 0.92, 0], [0.82, y + 0.86, 0], [0.86, y + 0.55, 0], [0.72, y + 0.34, 0], [0.45, y + 0.3, 0]], 0.07, glassM, { n: 60 });
  return { cup: [0, y + 0.7, 0.5], base: [-1.0, soft ? 0.3 : 0.2, 0.9] };
}

// 현미경으로 본 플랑크톤: 둥근 돌말, 긴 돌말 사슬, 가시 달린 것
export function plankton(p) {
  const green = new THREE.MeshPhysicalMaterial({ color: 0x8fc46a, roughness: 0.25, transparent: true, opacity: 0.82, clearcoat: 1 });
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xd8b34a, roughness: 0.25, transparent: true, opacity: 0.85, clearcoat: 1 });
  const chl = matte(0x3f7d2e, { roughness: 0.5 });
  const disc = (x, y, r, m) => { const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.16, 48), m); d.rotation.x = PI / 2; d.position.set(x, y, 0); p.add(d); const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 12, 60), m); t.position.set(x, y, 0.09); p.add(t); N(14, i => ball(p, x + cos(i * 0.9) * r * 0.55 * (0.5 + seed(i)), y + sin(i * 0.9) * r * 0.55 * (0.5 + seed(i + 3)), 0.12, 0.09, 0.09, 0.05, chl)); };
  disc(-1.05, 0.7, 0.62, green); disc(1.15, -0.85, 0.5, gold);
  N(5, i => { box(p, 0.34, 0.56, 0.2, gold, 0.25 + i * 0.36, 0.95 - i * 0.1, 0, 0.1); ball(p, 0.25 + i * 0.36, 0.95 - i * 0.1, 0.12, 0.08, 0.15, 0.06, chl); });
  ball(p, -0.55, -0.85, 0, 0.42, 0.56, 0.3, green); ball(p, -0.55, -0.8, 0.28, 0.14, 0.2, 0.08, chl);
  for (const [dx, dy] of [[-0.9, 0.2], [-0.75, -0.7], [0.85, 0.35], [0.1, -1.0]]) tube(p, [[-0.55, -0.85, 0], [-0.55 + dx * 0.6, -0.85 + dy * 0.6, 0], [-0.55 + dx, -0.85 + dy, 0]], 0.03, green, { n: 30 });
  return {};
}
// 석회암: 옅은 층이 겹친 바위 덩어리
export function limestone(p) {
  const cols = [0xd9d0bb, 0xc9bea4, 0xe4ddca, 0xbfb39a];
  cols.forEach((c, i) => box(p, 1.7 - i * 0.14, 0.26, 1.1 - i * 0.06, matte(c, { roughness: 0.95 }), (i % 2 ? 0.06 : -0.05), 0.14 + i * 0.26, 0, 0.09));
  N(60, i => ball(p, -0.75 + 1.5 * seed(i), 0.06 + 0.95 * seed(i + 41), 0.53 - 0.08 * Math.floor(seed(i + 41) * 3.6), 0.028, 0.022, 0.02, matte(i % 3 ? 0x9b9077 : 0x7f755f)));
  return {};
}
// 석탄 덩어리
export function coal(p) {
  const m = new THREE.MeshStandardMaterial({ color: 0x2b2a2e, roughness: 0.32, metalness: 0.35, flatShading: true });
  const lump = (x, y, z, r, k) => { const g = new THREE.IcosahedronGeometry(r, 1), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(a, i); v.multiplyScalar(0.8 + 0.45 * seed(k + v.x * 7.1 + v.y * 3.7 + v.z * 5.3)); a.setXYZ(i, v.x, v.y * 0.85, v.z); } g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; p.add(o); };
  lump(-0.42, 0.36, 0, 0.5, 1); lump(0.45, 0.32, 0.1, 0.45, 9); lump(0.02, 0.8, -0.1, 0.4, 17); lump(0.05, 0.22, 0.55, 0.28, 23);
  return {};
}

// 반투과성 막이 가운데 있는 U자관. 왼쪽 물, 오른쪽 설탕물(같은 높이)
export function utube(p) {
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xdff1fb, roughness: 0.05, transparent: true, opacity: 0.28, clearcoat: 1, depthWrite: false });
  const water = new THREE.MeshPhysicalMaterial({ color: 0x6cb8e8, roughness: 0.15, transparent: true, opacity: 0.78 });
  const sugar = new THREE.MeshPhysicalMaterial({ color: 0x86b9d8, roughness: 0.15, transparent: true, opacity: 0.74 });
  const U = (top, side) => { const pts = [[side * 1.25, top, 0], [side * 1.25, 1.3, 0]]; for (let i = 0; i <= 10; i++) { const a = i / 10 * PI / 2; pts.push([side * (0.55 + 0.7 * cos(a)), 1.3 - 0.75 * sin(a), 0]); } pts.push([side * 0.05, 0.55, 0]); return pts; };
  sweep(p, U(2.25, -1), () => 0.36, water, { n: 160, m: 32 });
  sweep(p, U(2.25, 1), () => 0.36, sugar, { n: 160, m: 32 });
  sweep(p, U(3.3, -1), () => 0.43, glass, { n: 160, m: 32 });
  sweep(p, U(3.3, 1), () => 0.43, glass, { n: 160, m: 32 });
  for (const x of [-1.25, 1.25]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.04, 12, 48), matte(0xb7d3e2)); r.rotation.x = PI / 2; r.position.set(x, 3.3, 0); p.add(r); const s0 = new THREE.Mesh(new THREE.CircleGeometry(0.36, 40), matte(x < 0 ? 0x9fd2f2 : 0xaacde2)); s0.rotation.x = -PI / 2; s0.position.set(x, 2.25, 0); p.add(s0); }
  const mem = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.09, 48), matte(0x8a5a2e, { roughness: 0.6 })); mem.rotation.z = PI / 2; mem.position.set(0, 0.55, 0); p.add(mem);
  for (let i = 0; i < 16; i++) { const y = 0.95 + 1.2 * seed(i), x = 1.25 + 0.42 * (seed(i + 7) - 0.5); ball(p, x, y, 0.33, 0.065, 0.065, 0.065, matte(0xffd34d, { roughness: 0.3 })); }
  box(p, 3.6, 0.18, 1.1, matte(0x8a6a48, { roughness: 0.8 }), 0, -0.02, 0, 0.05);
  return { a: [-1.25, 2.25, 0.4], b: [1.25, 2.25, 0.4], membrane: [0, 0.55, 0.5], topA: [-1.25, 3.3, 0], topB: [1.25, 3.3, 0] };
}

// 같은 크기 나무 토막을 n층 쌓은 받침(높이 n)
export function blocks(p, n) {
  for (let i = 0; i < n; i++) { box(p, 1.0, 0.98, 1.0, matte(i % 2 ? 0xc28a4e : 0xd39b5e, { roughness: 0.8 }), 0, 0.5 + i, 0, 0.07); box(p, 1.03, 0.06, 1.03, matte(0x9a6a38), 0, 0.99 + i, 0, 0.02); }
  return { base: [0, 0, 0.5], top: [0, n + 0.02, 0.5], edge: [0.52, n + 0.02, 0.5] };
}
