// m21-u02 「지권의 변화」 부품: 결정, 광물 표본, 실험 도구(조흔판·스포이트·시계 접시), 생활 속 돌.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball } from './parts-water.js';
import * as R from './parts-m21-u02-rock.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, mesh, lathe } = P, PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, hypot, max, min } = Math;
const V = (a) => new THREE.Vector3(...a), C = c => new THREE.Color(c);
const { rock, fb, mix, ss, cl } = R;

// 면(법선, 거리)으로 둘러싼 볼록한 결정. 면마다 평평하게, 모서리는 살짝 죽인다. tone(x,y,z)→밝기
export function crystal(p, planes, mat, x = 0, y = 0, z = 0, { div = 14, tone = null, color = 0xffffff } = {}) {
  const pl = planes.map(([n, d]) => [V(n).normalize(), d]), pts = [];
  for (let i = 0; i < pl.length; i++) for (let j = i + 1; j < pl.length; j++) for (let k = j + 1; k < pl.length; k++) { const [a, da] = pl[i], [b, db] = pl[j], [c, dc] = pl[k], bc = b.clone().cross(c), det = a.dot(bc); if (abs(det) < 1e-6) continue; const q = bc.multiplyScalar(da).add(c.clone().cross(a).multiplyScalar(db)).add(a.clone().cross(b).multiplyScalar(dc)).divideScalar(det); if (pl.every(([n, d]) => n.dot(q) <= d + 1e-5)) pts.push(q); }
  const Pz = [], Q = [], U = [], base = C(color);
  for (const [n, d] of pl) {
    let f = pts.filter(q => abs(n.dot(q) - d) < 1e-4); f = f.filter((q, i) => f.findIndex(r => r.distanceTo(q) < 1e-4) === i); if (f.length < 3) continue;
    const c = f.reduce((s, q) => s.add(q), new THREE.Vector3()).divideScalar(f.length), u = f[0].clone().sub(c).normalize(), w = n.clone().cross(u);
    f.sort((a, b) => Math.atan2(a.clone().sub(c).dot(w), a.clone().sub(c).dot(u)) - Math.atan2(b.clone().sub(c).dot(w), b.clone().sub(c).dot(u)));
    for (let i = 0; i < f.length; i++) { const A = f[i], B = f[(i + 1) % f.length]; const at = (s, t) => c.clone().addScaledVector(A.clone().sub(c), s).addScaledVector(B.clone().sub(c), t);
      for (let s = 0; s < div; s++) for (let t = 0; t < div - s; t++) { const tri = [[s, t], [s + 1, t], [s, t + 1]], more = t < div - s - 1 ? [[s + 1, t], [s + 1, t + 1], [s, t + 1]] : null; for (const T of more ? [tri, more] : [tri]) for (const [a, b] of T) { const q = at(a / div, b / div); Pz.push(q.x, q.y, q.z); const k = tone ? tone(q.x, q.y, q.z, n) : 1; if (Array.isArray(k)) Q.push(...k); else Q.push(base.r * k, base.g * k, base.b * k); U.push(q.clone().sub(c).dot(u), q.clone().sub(c).dot(w)); } } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Pz, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals();
  return mesh(p, g, mat, x, y, z);
}
const M = o => new THREE.MeshPhysicalMaterial({ vertexColors: true, flatShading: false, ...o });
const ring = (n, d, a0 = 0, ny = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i * 2 * PI / n; return [[cos(a), ny, sin(a)], Array.isArray(d) ? d[i % d.length] : d]; });

const ringP = (n, d, a0 = 0, ny = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i * 2 * PI / n; return [[cos(a), ny, sin(a)], Array.isArray(d) ? d[i % d.length] : d]; });
// 결정 한 개: 면(법선, 거리)으로 깎고 겉면 무늬를 입힌다. 바닥이 y=0에 닿게 놓는다.
const xtal = (p, kind, x, y, z, planes, o = {}) => rock(p, kind, x, y, z, 1, { planes, q: 90, lumpy: 0.012, sh: [1, 1, 1], tex: 1024, seg: 420, bump: 0.8, ...o });
// 석영: 육각기둥 끝에 육각뿔
export function quartz(p, x, y, z, s = 1, { h = 2, r = 0.42, tilt = 0, lean = 0, turn = 0, clear = 0.86, sd = 1 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(lean, turn, tilt, 'YXZ'); g.scale.setScalar(s); const half = h / 2;
  const pl = [...ringP(6, [r, r * 0.88, r * 0.97]), ...Array.from({ length: 6 }, (_, i) => { const a = i * PI / 3, k = i % 2 ? 1.04 : 0.95; return [[cos(a) * 0.78, 0.63, sin(a) * 0.78], (r * 0.78 + half * 0.63) * k]; }), [[0, -1, 0], half]];
  xtal(g, 'quartz', 0, 0, 0, pl, { opacity: clear, sd, seg: 360 }); g.traverse(o => o.material && o.material.color.set(0xc6dae6)); return g;
}
export function feldspar(p, x, y, z, s = 1, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const sk = 0.45, pl = [[[1, -sk, 0], 0.68], [[-1, sk, 0], 0.68], [[0, 1, 0], 0.62], [[0, -1, 0], 0.62], [[0, 0, 1], 0.55], [[0, 0, -1], 0.55], [[0.7, 0.45, 0.7], 0.86], [[-0.7, -0.45, -0.7], 0.86], [[-0.75, 0.7, 0], 0.8], [[0.3, 0.4, -0.86], 0.74], [[0.8, 0.5, -0.4], 0.84]];
  xtal(g, 'feldspar', 0, 0, 0, pl, { q: 70, tex: 1536, lumpy: 0.03, bump: 1.6 }); return g;
}
export function biotite(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const leafP = (r, t, i) => [...ringP(6, [r, r * (0.86 + 0.12 * seed(i)), r * (0.95 - 0.1 * seed(i + 3))], 0, 0.05 * seed(i + 9)), [[0, 1, 0], t / 2], [[0, -1, 0], t / 2]];
  const one = (q, i, r, t, x0, y0, z0) => { const m = xtal(q, 'biotite', x0, y0, z0, leafP(r, t, i), { q: 40, lumpy: 0.05, seg: 200, tex: 256, sd: i }); return m; };
  let h = 0; for (let i = 0; i < 17; i++) { const t = 0.03 + 0.032 * seed(i + 5); const c = one(g, i, 0.82 - 0.09 * seed(i), t, 0.07 * (seed(i + 1) - 0.5), h, 0.07 * (seed(i + 2) - 0.5)); c.rotation.y = 0.09 * (seed(i + 8) - 0.5); h += t * 0.96; }
  const top = grp(g, -0.72, h, 0); top.rotation.z = 0.4; one(top, 31, 0.74, 0.028, 0.72, 0, 0);
  return { g, top: h };
}
// 각섬석: 긴 마름모꼴 기둥, 휘석: 짧은 팔각 기둥
export function amphibole(p, x, y, z, s = 1, { len = 2, turn = 0.3, tiltY = 0, sd = 2 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(0, turn, H + tiltY, 'YXZ'); g.scale.setScalar(s);
  const n = a => [cos(a * PI / 180), 0, sin(a * PI / 180)], pl = [[n(62), 0.3], [n(118), 0.3], [n(242), 0.3], [n(298), 0.3], [n(0), 0.44], [n(180), 0.44], [[0.25, 1, 0.2], len / 2], [[-0.35, 0.9, -0.1], len / 2 * 0.95], [[0.1, 0.9, -0.5], len / 2 * 0.98], [[0, -1, 0.15], len / 2], [[0.4, -0.9, 0], len / 2]];
  const m = xtal(g, 'amphibole', 0, 0, 0, pl, { sd, q: 60, lumpy: 0.035, bump: 1.6 }); m.position.y = 0; return g;
}
export function pyroxene(p, x, y, z, s = 1, { h = 1.35, turn = 0, lean = 0, sd = 3 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(0, turn, lean); g.scale.setScalar(s);
  const pl = [...ringP(4, 0.55), ...ringP(4, 0.68, PI / 4), [[0.55, 1, 0], h / 2 + 0.1], [[-0.2, 1, 0.55], h / 2 + 0.2], [[-0.2, 1, -0.55], h / 2 + 0.2], [[0, -1, 0], h / 2]];
  xtal(g, 'pyroxene', 0, 0, 0, pl, { sd, q: 60, lumpy: 0.03, bump: 2 }); return g;
}
export function olivine(p, x, y, z, s = 1) { return rock(p, 'olivine', x, y, z, s * 0.9, { sd: 19, sh: [1.2, 0.82, 1], cut: 11, q: 34, lumpy: 0.34, pebbles: 900, psize: 0.42, prough: 0.05, colors: [0x86a62f, 0x9fb63c, 0x6f8c24, 0xb4c250, 0x58731f], seg: 440, tex: 1536, bump: 1.6, opacity: 0.96 }); }
export const rhombP = (s = 1) => { const a = [0.92, 0.38, 0.08], b = [-0.1, 0.96, 0.26], c = [0.12, 0.02, 0.99]; return [[a, 0.8 * s], [a.map(v => -v), 0.8 * s], [b, 0.55 * s], [b.map(v => -v), 0.55 * s], [c, 0.62 * s], [c.map(v => -v), 0.62 * s]]; };
// 방해석: 기울어진 육면체(쪼개짐 모양). 속이 비쳐 보이고 쪼개짐 선이 있다.
export function calcite(p, x, y, z, s = 1, { turn = 0.55, clear = 0.84 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const H_ = 1.163, W = 1.3, D_ = 0.95, at = (u, v, w) => [u * W + 0.5 * (v - 0.5) * H_ + 0.18 * w * D_, v * H_, w * D_ + 0.2 * (v - 0.5) * H_];
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const cx = cv.getContext('2d'); cx.fillStyle = '#eef1f0'; cx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 150; i++) { const a = seed(i * 3) * 512, b = seed(i * 3 + 1) * 512, L = 40 + 260 * seed(i * 3 + 2) ** 2; cx.strokeStyle = seed(i + 9) < 0.6 ? `rgba(255,255,255,${0.25 + 0.5 * seed(i)})` : `rgba(150,170,180,${0.1 + 0.22 * seed(i)})`; cx.lineWidth = 0.6 + 5 * seed(i + 4) ** 3; const d = i % 3 ? [1, 0.42] : [0.3, -1]; cx.beginPath(); cx.moveTo(a, b); cx.lineTo(a + d[0] * L, b + d[1] * L); cx.stroke(); }
  for (let i = 0; i < 40; i++) { const a = seed(i + 70) * 512, b = seed(i + 71) * 512, r = 20 + 80 * seed(i + 72), g_ = cx.createRadialGradient(a, b, 0, a, b, r); g_.addColorStop(0, `rgba(${i % 4 ? '255,255,255' : '214,200,170'},.4)`); g_.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = g_; cx.fillRect(a - r, b - r, 2 * r, 2 * r); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const face = (f, mat, order) => { const pos = [], ix = []; [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([a_, b_]) => pos.push(...at(...f(a_, b_)))); ix.push(0, 1, 2, 0, 2, 3); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(ix); q.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); q.computeVertexNormals(); const m = mesh(g, q, mat); m.renderOrder = order; return m; };
  const F = [(a_, b_) => [a_ - 0.5, b_, 0.5], (a_, b_) => [0.5 - a_, b_, -0.5], (a_, b_) => [0.5, b_, 0.5 - a_], (a_, b_) => [-0.5, b_, a_ - 0.5], (a_, b_) => [a_ - 0.5, 1, 0.5 - b_], (a_, b_) => [a_ - 0.5, 0, b_ - 0.5]];
  const tone = [0xd9ebf0, 0xc3d8e0, 0xb7d0da, 0xcfe2e8, 0xeef8fa, 0xa9c2cc];
  F.forEach((f, i) => face(f, new THREE.MeshPhysicalMaterial({ color: tone[i], map: tx, roughness: 0.12, clearcoat: 1, transparent: true, opacity: clear, side: THREE.DoubleSide, depthWrite: false }), [3, 1, 4, 1, 5, 1][i]));
  const thin = (o, c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide });
  [[0.3, 0.28, 0.62], [0.72, 0.55, 0.45], [0.5, 0.76, 0.3], [0.2, 0.62, 0.35]].forEach(([u, v, k], i) => { const m = face((a_, b_) => [u - 0.5 + (a_ - 0.5) * k * 0.7, v + (b_ - 0.5) * k * 0.12 + (a_ - 0.5) * 0.1, (i % 2 ? -0.1 : 0.15) + (b_ - 0.5) * k], thin(0.34, 0xffffff), 2); m.userData.noShadow = true; });
  const edge = (a_, b_, r, o) => { const m = tube(g, [at(...a_), at(...b_)], r, new THREE.MeshStandardMaterial({ color: o, roughness: 0.15, metalness: 0.1 }), { n: 8 }); m.userData.noShadow = true; };
  const C_ = (i, j, k) => [i - 0.5, j, k - 0.5];
  for (const j of [0, 1]) for (const k of [0, 1]) edge(C_(0, j, k), C_(1, j, k), 0.007, 0xf4fdff);
  for (const i of [0, 1]) for (const k of [0, 1]) edge(C_(i, 0, k), C_(i, 1, k), 0.007, 0xeaf8fc);
  for (const i of [0, 1]) for (const j of [0, 1]) edge(C_(i, j, 0), C_(i, j, 1), 0.007, 0xe2f4f9);
  edge([-0.5, 0.36, 0.504], [0.12, 0.39, 0.504], 0.003, 0xffffff);
  return g;
}
export function cube(p, x, y, z, a, rot = [0, 0, 0], sd = 1) {
  const g = grp(p, x, y, z); g.rotation.set(...rot);
  const m = xtal(g, 'pyrite', 0, 0, 0, [[[1, 0, 0], a], [[-1, 0, 0], a], [[0, 1, 0], a], [[0, -1, 0], a], [[0, 0, 1], a], [[0, 0, -1], a]], { sd, q: 80, lumpy: 0.006, tex: 768, seg: 260, k: 1 }); m.position.y = 0; return g;
}
export function pyrite(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); cube(g, -0.14, 0.52, 0, 0.5, [0.05, 0.35, 0.04], 1); cube(g, 0.5, 0.36, 0.2, 0.34, [0.2, -0.3, 0.1], 2); cube(g, 0.3, 0.82, -0.12, 0.28, [-0.25, 0.7, 0.2], 3); cube(g, -0.55, 0.2, 0.35, 0.22, [0.1, 0.9, 0], 4); return g; }
export function octa(p, x, y, z, a, rot = [0, 0, 0], sd = 1) {
  const g = grp(p, x, y, z); g.rotation.set(...rot); const pl = []; for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) pl.push([[i, j, k], a * (0.95 + 0.1 * seed(i + 3 * j + 7 * k + sd))]);
  const m = xtal(g, 'magnetite', 0, 0, 0, pl, { sd, q: 60, lumpy: 0.025, tex: 768, seg: 260, bump: 2 }); m.position.y = 0; return g;
}
export function magnetite(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); rock(g, 'magnetite', 0, 0, 0, 0.62, { sd: 31, sh: [1.5, 0.62, 1.1], tex: 768, seg: 220, q: 20 }); octa(g, -0.18, 0.78, 0.05, 0.54, [0.15, 0.3, 0.1], 1); octa(g, 0.48, 0.55, 0.22, 0.4, [-0.3, 0.9, 0.25], 2); octa(g, -0.62, 0.45, 0.25, 0.3, [0.5, 0.2, -0.2], 3); octa(g, 0.3, 0.86, -0.3, 0.3, [0.2, -0.5, 0.4], 4); return g; }
export const hematite = (p, x, y, z, s = 1) => rock(p, 'hematite', x, y, z, s * 0.78, { sd: 17, cut: 13, q: 9, lumpy: 0.3, tex: 1024, bump: 3 });
export const chalco = (p, x, y, z, s = 1) => rock(p, 'chalco', x, y, z, s * 0.76, { sd: 23, cut: 18, q: 22, lumpy: 0.24, tex: 1024, bump: 2 });
export function gold(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); rock(g, 'quartzRock', 0, 0, 0, 0.72, { sd: 27, sh: [1.2, 0.72, 1.0], q: 24, tex: 1024, bump: 1 });
  for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.1 + 0.6 * sqrt(seed(i + 3)); rock(g, 'gold', r * cos(a) * 0.95, 0.74 - 0.32 * r * r, r * sin(a) * 0.6 + 0.16, 0.06 + 0.13 * seed(i + 8) ** 2, { sd: i + 40, lumpy: 0.6, q: 8, seg: 90, tex: 256, sh: [1.5, 0.65, 1] }); } return g; }

// 유리 시계 접시와 스포이트
export function watchGlass(p, x, z, r = 1.35) { const g = grp(p, x, 0, z); const m = P.glass(0xdcebf0, 0.26); lathe(g, [[0, 0.02], [r * 0.45, 0.04], [r * 0.75, 0.11], [r, 0.25], [r + 0.03, 0.27], [r - 0.02, 0.24], [r * 0.75, 0.09], [r * 0.45, 0.02], [0, 0]], m, 0, 0, 0); torus(g, r, 0.022, P.glass(0xeaf6fa, 0.6), 0, 0.258, 0).rotation.x = H; return g; }
export function dropper(p, x, y, z, { tilt = 0.5, fill = 0.6, liquid = 0xcfe8f0 } = {}) { const g = grp(p, x, y, z); g.rotation.z = -tilt;
  lathe(g, [[0.025, 0], [0.035, 0.05], [0.06, 0.4], [0.13, 0.62], [0.13, 1.75], [0.17, 1.8], [0.14, 1.86], [0.11, 1.84]], P.glass(0xd6ecf5, 0.3), 0, 0, 0);
  lathe(g, [[0, 0.03], [0.04, 0.4], [0.1, 0.62], [0.1, 0.62 + fill], [0, 0.62 + fill]], new THREE.MeshPhysicalMaterial({ color: liquid, roughness: 0.05, transparent: true, opacity: 0.55, depthWrite: false }), 0, 0, 0).userData.noShadow = true;
  lathe(g, [[0.17, 1.82], [0.2, 1.86], [0.2, 1.98], [0.14, 2.02], [0.15, 2.2], [0.22, 2.42], [0.2, 2.62], [0.11, 2.74], [0, 2.76]], matte(0xc0453a, { roughness: 0.45 }), 0, 0, 0); return g; }
// 갈색 약품병 + 뚜껑 + 빈 이름표
export function reagent(p, x, z, { h = 1.9, r = 0.6 } = {}) { const g = grp(p, x, 0, z);
  lathe(g, [[0, 0], [r - 0.06, 0], [r, 0.08], [r, h * 0.68], [r * 0.85, h * 0.76], [r * 0.4, h * 0.82], [r * 0.38, h * 0.93], [r * 0.45, h * 0.95]], new THREE.MeshPhysicalMaterial({ color: 0x8a4a1c, roughness: 0.08, transparent: true, opacity: 0.86, clearcoat: 1 }), 0, 0, 0);
  cyl(g, r * 0.48, r * 0.48, h * 0.11, paint(0x2f3438), 0, h * 0.99, 0); for (let i = 0; i < 26; i++) { const a = i / 26 * 2 * PI; box(g, 0.025, h * 0.1, 0.025, paint(0x23272b), r * 0.48 * cos(a), h * 0.99, r * 0.48 * sin(a), 0.008); }
  const l = mesh(g, new THREE.CylinderGeometry(r + 0.006, r + 0.006, h * 0.34, 64, 1, true, -0.95, 1.9), matte(0xf8f5ea), 0, h * 0.4, 0); l.material.side = THREE.DoubleSide; return g; }
export const foam = (p, x, y, z, rx, rz, n = 130, s = 1) => { for (let i = 0; i < n; i++) { const a = i * 2.39996, k = sqrt((i + 0.5) / n) * (0.85 + 0.3 * seed(i)), r = (0.022 + 0.06 * seed(i + 3) ** 2) * s * (1.2 - 0.5 * k); const m = ball(p, x + cos(a) * k * rx, y + r * 0.55 + 0.09 * (1 - k) * seed(i + 9), z + sin(a) * k * rz, r, r, r, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.03, transparent: true, opacity: 0.86, clearcoat: 1, depthWrite: false })); m.userData.noShadow = true; m.renderOrder = 7; } };
export const splash = (p, x, y, z, r) => { const m = ball(p, x, y, z, r, r * 0.22, r * 0.8, new THREE.MeshPhysicalMaterial({ color: 0xd6eef8, roughness: 0.02, transparent: true, opacity: 0.45, clearcoat: 1, depthWrite: false })); m.userData.noShadow = true; m.renderOrder = 6; return m; };

// 조흔판(유약을 안 바른 흰 자기)과 긁은 자국
export function streakPlate(p, x, z, color, { w = 1.9, d = 1.7 } = {}) {
  const g = grp(p, x, 0, z); box(g, w, 0.16, d, matte(0xf3f1ea, { roughness: 0.93 }), 0, 0.08, 0, 0.05);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 460; const c = cv.getContext('2d'); let k = 1; const Rn = () => seed(k++ * 1.31);
  if (color) for (let line_ = 0; line_ < 2; line_++) for (let i = 0; i < 5200; i++) { const t = Rn(), wdt = 26 * (0.7 + 0.5 * sin(t * 3)), X = 70 + 360 * t + (Rn() - 0.5) * 10, Y = 340 + line_ * 52 - 130 * t + 24 * sin(t * 2.6) + (Rn() - 0.5) * wdt; c.fillStyle = color; c.globalAlpha = 0.18 + 0.7 * Rn() * (1 - t * 0.45); c.fillRect(X, Y, 2 + 4 * Rn(), 2 + 2 * Rn()); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const m = mesh(g, new THREE.PlaneGeometry(w - 0.12, d - 0.12), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.9 }), 0, 0.162, 0); m.rotation.x = -H; m.userData.noShadow = true; return g;
}
export { rock, V, C, M, ringP };
