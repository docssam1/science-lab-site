// 고등 지구과학 2단원 「지구의 역사와 한반도의 암석」 3D 부품: 주상 절리, 용암 대지와 협곡, 수성 화산, 표지.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, cloud, ball } from './parts-water.js';
import * as A from './parts-land.js';
import * as F from './parts-s51-u01.js';
import * as R from './parts-h2-u01-rock.js';
const { grp, box, cyl, lathe, tube, line, matte, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, abs, max, min, sqrt, hypot, floor, round } = Math;
const { N, cl, ss, mix, fbm, noise } = A;
const C = c => new THREE.Color(c);
const vmat = (o = {}) => matte(0xffffff, { vertexColors: true, roughness: 0.9, side: THREE.DoubleSide, ...o });

// 육각기둥 하나. 옆면에 가로 금(마디)을 넣고 위는 조금 밝게 칠한다.
export function column(p, x, z, r, y0, y1, { c = 0x5a5654, sd = 1, turn = 0 } = {}) {
  const hh = y1 - y0, g = new THREE.CylinderGeometry(r, r * 1.02, hh, 6, max(2, round(hh * 9)), false).toNonIndexed(), a = g.attributes.position, col = [];
  const base = C(c).multiplyScalar(0.86 + 0.3 * seed(sd * 3.1));
  for (let i = 0; i < a.count; i++) {
    const yy = a.getY(i) + hh / 2 + y0, top = a.getY(i) > hh / 2 - 1e-4;
    const k = top ? 1.28 : 0.9 + 0.18 * noise(a.getX(i) * 7 + sd, yy * 5) - (noise(yy * 3.3, sd) > 0.72 ? 0.2 : 0);
    const q = base.clone().multiplyScalar(k); col.push(q.r, q.g, q.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  const m = mesh(p, g, vmat({ flatShading: true, roughness: 0.82 }), x, (y0 + y1) / 2, z); m.rotation.y = turn; return m;
}
// 주상 절리 벽: 벌집처럼 빈틈없이 세운 기둥. h(x,z) 높이
export function colonnade(p, { x0 = -3, x1 = 3, z0 = -1.2, z1 = 0.8, r = 0.26, h = () => 2.6, y0 = 0, c, sd = 1 } = {}) {
  const dx = r * sqrt(3), dz = r * 1.5; let k = 0;
  for (let j = 0, z = z0; z <= z1 + 1e-6; j++, z += dz) for (let x = x0 + (j % 2) * dx / 2; x <= x1 + 1e-6; x += dx) {
    const top = h(x, z, k++); if (top > y0 + 0.08) column(p, x, z, r * 0.985, y0, top, { c, sd: sd + x * 7 + z * 13, turn: 0 });
  }
}
export function columnCliff(p) {
  colonnade(p, { x0: -3.2, x1: 3.2, z0: -1.5, z1: 0.9, r: 0.27, h: (x, z, k) => (z < -0.2 ? 3.1 : z < 0.4 ? 2.3 - 0.45 * seed(k * 2.7) : 0.5 + 1.1 * seed(k * 5.1)) + 0.16 * seed(k) + 0.12 * fbm(x, z) });
  A.grass(p, [-3.2, 3.2, -1.5, -0.5], { n: 900, size: 0.14, h: () => 3.33 });
  [[-2.5, -1.2, 0.5], [-0.6, -1.35, 0.62], [1.7, -1.25, 0.45], [2.7, -1.0, 0.36]].forEach(([x, z, s], i) => A.tree(p, x, 3.28, z, s, i % 2));
  const sea = mesh(p, new THREE.PlaneGeometry(8.2, 2.6, 160, 50), new THREE.MeshPhysicalMaterial({ color: 0x3d8fbd, roughness: 0.12, transparent: true, opacity: 0.9, clearcoat: 1 }), 0, 0.16, 1.55); sea.rotation.x = -H; sea.userData.noShadow = true;
  const a = sea.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.03 * sin(a.getX(i) * 6 + a.getY(i) * 4) + 0.02 * sin(a.getX(i) * 13 - a.getY(i) * 9)); sea.geometry.computeVertexNormals();
  for (let i = 0; i < 60; i++) ball(p, -3.4 + 6.8 * seed(i), 0.2, 1.05 + 0.18 * seed(i + 3), 0.03 + 0.07 * seed(i + 1), 0.02, 0.03, matte(0xf4fbff));
  return { top: [0.2, 3.3, -0.4], column: [-1.4, 1.6, 0.55], sea: [2.2, 0.2, 1.9] };
}

const texCache = {};
function rockTex(key, base, specks, lines) {
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 512, 512); let s = key.length * 11 + 5; const R_ = () => seed(s++);
  for (const [col, n, r0, r1] of specks) { g.fillStyle = col; for (let i = 0; i < n; i++) { const x = R_() * 512, y = R_() * 512, r = r0 + (r1 - r0) * R_(); g.beginPath(); g.ellipse(x, y, r, r * 0.75, R_() * 3, 0, 2 * PI); g.fill(); } }
  if (lines) { g.strokeStyle = lines; g.lineWidth = 4; for (let x = 10; x < 512; x += 34 + 18 * R_()) { g.beginPath(); let xx = x; g.moveTo(xx, 0); for (let y = 0; y <= 512; y += 32) { xx += (R_() - 0.5) * 8; g.lineTo(xx, y); } g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.5, 0.5); t.anisotropy = 8; return (texCache[key] = t);
}
const solid = (p, pts, map, d, z = 0) => {
  const s = new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1]))), g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, z - d / 2);
  return mesh(p, g, new THREE.MeshStandardMaterial({ map, roughness: 0.88 }));
};
// 용암 대지: 옛 골짜기(화강암)를 현무암 용암이 메우고, 강이 다시 깎아 좁은 협곡을 만들었다.
export function gorge(p) {
  const D = 2.6, top = 3.0;
  const valley = x => min(top + 0.02, 0.75 + 0.2 * x * x + 0.1 * fbm(x * 2, 1));
  const bed = 1.15, canyon = [[-0.95, top], [-0.8, 2.35], [-0.74, 1.75], [-0.55, bed + 0.12], [-0.4, bed], [0.4, bed], [0.55, bed + 0.12], [0.72, 1.8], [0.82, 2.4], [0.98, top]];
  const rock = rockTex('granite', '#c7a797', [['#eadbd0', 2600, 2, 6], ['#8f6f66', 1500, 2, 5], ['#3f3734', 700, 1.5, 4]]);
  const bas = rockTex('basalt', '#59524f', [['#3c3634', 2200, 2, 7], ['#776e69', 1200, 1.5, 4]], '#2b2624');
  const xs = N(121, i => -4 + 8 * i / 120);
  solid(p, [...xs.map(x => [x, valley(x)]), [4, -0.2], [-4, -0.2]], rock, D);
  // 현무암: 골짜기 위, 협곡 밖. 왼쪽과 오른쪽 두 조각 + 강바닥 아래
  const L = xs.filter(x => x <= canyon[0][0] && valley(x) < top);
  solid(p, [...L.map(x => [x, valley(x)]), ...xs.filter(x => x > canyon[0][0] && x < -0.4).map(x => [x, valley(x)]), [-0.4, bed], ...canyon.slice(0, 5).reverse().slice(1), [L[0], top]].map(q => Array.isArray(q) ? q : q), bas, D + 0.004);
  const Rr = xs.filter(x => x >= canyon[9][0] && valley(x) < top);
  solid(p, [[0.4, bed], ...canyon.slice(5), [Rr[Rr.length - 1], top], ...Rr.slice().reverse().map(x => [x, valley(x)]), ...xs.filter(x => x < canyon[9][0] && x > 0.4).reverse().map(x => [x, valley(x)])], bas, D + 0.004);
  solid(p, [...xs.filter(x => abs(x) <= 0.4).map(x => [x, valley(x)]), [0.4, bed], [-0.4, bed]], bas, D + 0.004);
  // 용암이 흐른 층(가로 경계)
  for (const y of [1.75, 2.4]) for (const s of [-1, 1]) { const inner = s * (y === 1.75 ? 0.73 : 0.81); let outer = inner; while (valley(outer) < y && abs(outer) < 4) outer += s * 0.02; tube(p, [[inner, y, D / 2 + 0.012], [(inner + outer) / 2, y + 0.02, D / 2 + 0.012], [outer, y, D / 2 + 0.012]], 0.022, matte(0x24201f), { n: 40 }); }
  tube(p, xs.filter(x => valley(x) < top).map(x => [x, valley(x), D / 2 + 0.014]), 0.028, matte(0x6b3f2e), { n: 200 });
  // 협곡 벽의 주상 절리
  for (const s of [-1, 1]) for (let i = 0; i < 17; i++) { const z = -D / 2 + 0.08 + i * 0.152; for (const [ya, yb, xa, xb] of [[bed + 0.1, 1.74, 0.53, 0.74], [1.77, 2.39, 0.73, 0.82], [2.42, 2.98, 0.8, 0.95]]) column(p, s * ((xa + xb) / 2 + 0.035), z, 0.082, ya, yb, { c: 0x4c4644, sd: i * 3 + ya * 7 + s }); }
  // 위 평지와 강
  for (const s of [-1, 1]) { const x0 = s < 0 ? -4 : 0.98, x1 = s < 0 ? -0.98 : 4; box(p, x1 - x0, 0.07, D, matte(0x86a95a), (x0 + x1) / 2, top + 0.02, 0, 0.02); A.grass(p, [x0 + 0.1, x1 - 0.05, -D / 2 + 0.1, D / 2 - 0.05], { n: 420, size: 0.12, h: () => top + 0.05 }); }
  [[-3.4, 0.4, 0.5], [-2.6, -0.7, 0.42], [-1.7, 0.1, 0.36], [1.8, -0.5, 0.46], [2.7, 0.55, 0.38], [3.4, -0.6, 0.55]].forEach(([x, z, s], i) => A.tree(p, x, top + 0.05, z, s, i % 3 === 1 ? 1 : 0));
  const water = mesh(p, new THREE.BoxGeometry(0.98, 0.16, D + 0.02), new THREE.MeshPhysicalMaterial({ color: 0x3f9fd0, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.9 }), 0, bed + 0.09, 0); water.userData.noShadow = true;
  A.boulder(p, -0.28, bed + 0.14, 0.9, 0.11, 0x5a5452, true); A.boulder(p, 0.22, bed + 0.13, 0.4, 0.09, 0x6a6461, true);
  return { basalt: [-1.55, 2.15, D / 2], granite: [-2.6, 0.7, D / 2], river: [0, bed + 0.18, D / 2], wall: [0.82, 2.1, 0.3], top: [2.2, top + 0.1, 0.4], old: [1.85, 1.45, D / 2] };
}

// 수성 화산(응회구): 얕은 바다에서 분출한 화산재가 쌓여 둥근 분화구 둘레를 이룬다.
export function tuffCone(p) {
  const crater = 1.35;
  const h = (x, z) => { const r = hypot(x * 0.92, z), rr = r + 0.16 * fbm(x * 1.6 + 3, z * 1.6); if (rr > 2.95) return -0.35; const out = 0.05 + 2.25 * cl((2.95 - rr) / 1.3) ** 1.35; const inner = 2.3 - 1.25 * cl((crater + 0.28 - rr) / 1.0); return (rr > crater + 0.28 ? out : rr > crater ? min(out, 2.32) : inner) + 0.14 * fbm(x * 3.3, z * 3.3); };
  const tint = [0xb59a72, 0x8f7658, 0xc7ad83, 0x7c6650, 0xa98f6a];
  A.land(p, { w: 8.4, d: 6.6, n: 280, base: -0.55, h, layers: [0x8c7a5c, 0x6f604a], color: (x, z, y) => { const r = hypot(x * 0.92, z); if (y < 0.16) return 0x6f6557; if (r < crater * 0.86) return noise(x * 4, z * 4) > 0.5 ? 0x7d9a50 : 0x8fae5c; if (r < crater + 0.35) return noise(x * 5, z * 5) > 0.45 ? 0x93a860 : 0xa39069; return tint[((floor((y + 0.12 * fbm(x * 2, z * 2)) * 7) % 5) + 5) % 5]; }, water: () => 0.14 });
  for (let i = 0; i < 180; i++) { const a = i * 2.39996, r = 2.78 + 0.22 * seed(i), x = cos(a) * r / 0.92, z = sin(a) * r; ball(p, x, 0.16, z, 0.05 + 0.05 * seed(i + 2), 0.015, 0.05, matte(0xf1f9fd)); }
  for (const [x, z, s] of [[3.45, 1.4, 0.3], [3.75, 0.7, 0.18], [-3.6, 1.6, 0.22]]) A.boulder(p, x, 0.2, z, s, 0x5b544c, true);
  return { rim: [-1.3, h(-1.3, 0.55), 0.55], crater: [0.1, h(0.1, 0), 0], layers: [1.0, h(1.0, 2.15), 2.15], sea: [3.3, 0.16, 2.2] };
}

// 표지: 화석이 든 휜 지층, 오른쪽 주상 절리, 뒤의 화산, 앞바다와 모래밭
export function opener(p) {
  const sky = mesh(p, new THREE.PlaneGeometry(90, 70), new THREE.MeshBasicMaterial({ color: 0xd9ead9, toneMapped: false }), 0, 10, -16); sky.userData.noShadow = true;
  for (const [x, y, s] of [[-4.6, 8.1, 1.0], [2.4, 8.5, 0.8], [5.6, 7.0, 0.6]]) for (let i = 0; i < 12; i++) { const m = ball(p, x + (i / 12 - 0.5) * 2.6 * s, y + 0.22 * sin(i * 2.1) * s, -12 - seed(i), 0.42 * s, 0.26 * s, 0.3 * s, matte(0xffffff, { emissive: 0x8a9a96 })); m.userData.noShadow = true; }
  // 뒤의 화산
  const g = new THREE.LatheGeometry([[5.4, 0], [3.6, 1.2], [2.2, 2.9], [1.15, 4.5], [0.62, 5.25], [0.4, 5.05], [0, 4.85]].map(q => new THREE.Vector2(...q)), 96), a = g.attributes.position, col = [];
  for (let i = 0; i < a.count; i++) { const y = a.getY(i), ang = Math.atan2(a.getX(i), a.getZ(i)); const k = C(0x6f8f5a).lerp(C(0x7a685c), ss(1.3, 3.0, y + 0.8 * fbm(ang * 3, y))).lerp(C(0x514947), ss(4.0, 5.0, y)); k.multiplyScalar(0.9 + 0.25 * noise(ang * 16, y * 6)); col.push(k.r, k.g, k.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); mesh(p, g, vmat(), -2.6, -0.45, -10).userData.noShadow = true;
  for (let i = 0; i < 12; i++) cloud(p, -2.5 + 0.09 * i * i * 0.35, 4.85 + i * 0.22, -10.2, 0.45 + i * 0.05, 0.75 - i * 0.04, 0x9b9793);
  // 지층 벽(습곡)과 화석
  const back = grp(p, -1.55, 0, -1.6); back.rotation.y = 0.12;
  const b = R.block(back, { w: 6.6, d: 2.0, layers: [{ t: 0.75, k: 'sand', c: 0x9a9690 }, { t: 0.8, k: 'mud', c: 0x86685a }, { t: 0.72, k: 'sand', c: 0xc59062 }, { t: 0.8, k: 'mud', c: 0x77706a }, { t: 0.9, k: 'sand', c: 0xdcc18e }], warp: X => 0.34 * sin(X * 1.05 + 0.5), wave: 0.07, rough: 1.4 });
  R.pinewood(back, b.h + 0.02, 6.0);
  R.stamp(b.g, b.st, 0, -1.6, 0.5, 'trilo', 0.36, { rot: 0.8, c: 0x3f3226 }); R.stamp(b.g, b.st, 1, 1.5, 0.5, 'trilo', 0.3, { rot: -0.6, c: 0x3f3226 });
  R.stamp(b.g, b.st, 3, -0.7, 0.55, 'ammo', 0.36, { rot: 0.4 }); R.stamp(b.g, b.st, 4, 1.4, 0.5, 'numm', 0.17, { c: 0xf0d9a6 }); R.stamp(b.g, b.st, 4, -2.0, 0.5, 'shell', 0.3, { rot: 1.2 });
  [[-2.6, 0.6], [-1.3, 0.75], [0.4, 0.5], [2.3, 0.66]].forEach(([x, s], i) => A.tree(back, x, b.h + 0.34 * sin(x * 1.05 + 0.5) + 0.02, -0.3, s, i % 2));
  // 주상 절리
  const col2 = grp(p, 3.45, 0, -1.0); col2.rotation.y = -0.2;
  colonnade(col2, { x0: -1.45, x1: 1.5, z0: -1.1, z1: 0.7, r: 0.25, h: (x, z, k) => (z < -0.3 ? 4.1 : z < 0.3 ? 3.0 - 0.5 * seed(k * 2.7) : 0.7 + 1.5 * seed(k * 5.1)) + 0.2 * seed(k) - 0.25 * x });
  A.grass(col2, [-1.5, 1.2, -1.1, -0.5], { n: 260, size: 0.14, h: x => 4.12 - 0.25 * x });
  // 모래밭과 바다
  const coast = x => 1.75 + 0.12 * x + 0.35 * fbm(x * 0.7, 3);
  A.land(p, { w: 26, d: 26, n: 300, base: -1, h: (x, z) => 0.03 + 0.04 * fbm(x * 1.3, z * 1.3) - 0.5 * ss(-0.2, 1.0, z - coast(x)), color: (x, z) => (z - coast(x) > -0.35 ? 0xc9b189 : z < -2.6 ? 0x9dba6a : 0xe6cf9f) });
  const sea = mesh(p, new THREE.PlaneGeometry(26, 26, 240, 240), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, transparent: true, opacity: 0.93 }), 0, -0.1, 0), sg = sea.geometry, sa = sg.attributes.position, sc = [];
  sg.rotateX(-H);
  for (let i = 0; i < sa.count; i++) { const x = sa.getX(i), z = sa.getZ(i), k = z - coast(x), q = C(0x8fd0e0).lerp(C(0x3f97c4), ss(0.4, 3.0, k)); if (k < 0.55 + 0.12 * sin(x * 5) && k > 0.22) q.lerp(C(0xffffff), 0.85); sc.push(q.r, q.g, q.b); sa.setY(i, 0.03 * sin(x * 3 + z * 5)); }
  sg.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3)); sg.computeVertexNormals();
  for (const [x, z, r, sd] of [[-4.6, 0.4, 0.45, 4], [-3.9, 0.9, 0.22, 9], [4.9, 0.6, 0.38, 2], [1.7, 0.3, 0.16, 5]]) F.chunk(p, 'mud', x, -0.05, z, r, { sd, sh: [1.3, 0.8, 1], seg: 150 });
  // 조사하는 두 학생
  [[-2.75, 0.75, 2.7, 0x2f6b4a, 0x2e211b, true], [-1.55, 0.95, 3.5, 0xd9713c, 0x4a3226, false]].forEach(([x, z, turn, shirt, hair, up]) => { const k = grp(p, x, 0.04, z); k.scale.setScalar(0.72); A.child(k, 0, 0, { turn, shirt, hair, hands: up ? [[-0.62, 2.05, 0.4], [0.5, 1.0, 0.1]] : undefined }); });
  return {};
}
