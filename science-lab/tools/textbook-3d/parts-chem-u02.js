// 고등 화학 2단원 「물질의 구조와 성질」 부품: 분자 모형(비공유 전자쌍 포함), 풍선 배치, 용융액 전기 분해 도가니, 물줄기와 대전 막대, 층을 이룬 시험관.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal, COL } from './parts.js';
import { seed, ball, beaker, pool } from './parts-water.js';
import { od, hush, tr, vessel, glassTube } from './parts-gas.js';
import * as M from './parts-m21-u04.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const V = a => new THREE.Vector3(...a);
const gloss = c => paint(c, { roughness: 0.22, clearcoat: 0.9 });

export const ATOM = { H: [0xf4f4f0, 0.34], C: [0x33383f, 0.5], N: [0x2f66cc, 0.47], O: [0xd93a2f, 0.46], F: [0x8fd65a, 0.42], Cl: [0x2fa34e, 0.56], Be: [0xbfd66a, 0.45], B: [0xf29a72, 0.47] };
export function atom(p, pos, k, s = 1) { const [c, r] = ATOM[k]; return mesh(p, new THREE.SphereGeometry(r * s, 64, 48), gloss(c), ...pos); }
export function stick(p, a, b, r = 0.1, c = 0xc3c9cf) {
  const A = V(a), B = V(b), d = B.clone().sub(A), m = cyl(p, r, r, d.length(), paint(c, { roughness: 0.35 }), 0, 0, 0, 32);
  m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
}
// 비공유 전자쌍: 반투명한 풍선 모양 덩어리 안에 전자 2개
export function lonePair(p, c, dir, s = 1) {
  const d = V(dir).normalize(), g = grp(p, ...c); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
  const lobe = mesh(g, new THREE.SphereGeometry(1, 48, 32), new THREE.MeshPhysicalMaterial({ color: 0xf0c04a, roughness: 0.25, transparent: true, opacity: 0.42, depthWrite: false }), 0, 0.78 * s, 0);
  lobe.scale.set(0.36 * s, 0.56 * s, 0.36 * s); lobe.userData.noShadow = true; lobe.renderOrder = 6;
  for (const x of [-0.13, 0.13]) { const e = mesh(g, new THREE.SphereGeometry(0.085 * s, 24, 16), paint(0x6a4a00, { roughness: 0.3 }), x * s, 0.86 * s, 0); e.userData.noShadow = true; }
}
// 분자: center 중심 원자, ligands [[방향, 원자, 결합 수]], lone [방향]
export function molecule(p, { center, ligands, lone = [], len = 1.25, at = [0, 0, 0], rot = [0, 0, 0], s = 1 }) {
  const g = grp(p, ...at); g.rotation.set(...rot); g.scale.setScalar(s);
  const ends = [];
  for (const [dir, k, n = 1] of ligands) {
    const d = V(dir).normalize(), e = d.clone().multiplyScalar(len).toArray();
    const side = new THREE.Vector3(0, 0, 1).cross(d).normalize();
    const offs = n === 2 ? [-0.14, 0.14] : n === 3 ? [-0.2, 0, 0.2] : [0];
    for (const o of offs) { const q = side.clone().multiplyScalar(o); stick(g, q.toArray(), d.clone().multiplyScalar(len).add(q).toArray(), n > 1 ? 0.075 : 0.11); }
    atom(g, e, k); ends.push(e);
  }
  atom(g, [0, 0, 0], center);
  for (const dir of lone) lonePair(g, [0, 0, 0], dir);
  g.updateMatrixWorld(true);
  const w = v => V(v).applyMatrix4(g.matrixWorld).toArray();
  return { c: w([0, 0, 0]), ends: ends.map(w) };
}
const tet = [[0, 1, 0], ...N(3, i => { const a = i * 2 * PI / 3 + 0.45; return [0.943 * sin(a), -0.333, 0.943 * cos(a)]; })];
export const SHAPES = {
  BeCl2: { center: 'Be', ligands: [[[-1, 0, 0], 'Cl'], [[1, 0, 0], 'Cl']], len: 1.45 },
  BF3: { center: 'B', ligands: [[[0, 1, 0], 'F'], [[-0.866, -0.5, 0], 'F'], [[0.866, -0.5, 0], 'F']], len: 1.35 },
  CH4: { center: 'C', ligands: tet.map(d => [d, 'H']), len: 1.2 },
  NH3: { center: 'N', ligands: N(3, i => { const a = i * 2 * PI / 3 + 0.45; return [[0.928 * sin(a), -0.372, 0.928 * cos(a)], 'H']; }), lone: [[0, 1, 0]], len: 1.2 },
  H2O: { center: 'O', ligands: [[[-0.791, -0.612, 0], 'H'], [[0.791, -0.612, 0], 'H']], lone: [[-0.45, 0.62, 0.64], [0.45, 0.62, -0.64]], len: 1.2 },
  CO2: { center: 'C', ligands: [[[-1, 0, 0], 'O', 2], [[1, 0, 0], 'O', 2]], len: 1.4 },
  HCl: { center: 'Cl', ligands: [[[-1, 0, 0], 'H']], len: 1.0 },
};
export const shape = (p, name, o = {}) => molecule(p, { ...SHAPES[name], ...o });

// 풍선 n개를 가운데에서 묶어 서로 가장 멀리 벌린 모양
export function balloons(p, n, y = 1.9) {
  const dirs = n === 2 ? [[-1, 0, 0], [1, 0, 0]] : n === 3 ? [[0, 1, 0], [-0.866, -0.5, 0], [0.866, -0.5, 0]] : tet;
  const cols = [0xe4574a, 0x3f86d8, 0x46a863, 0xf2b53a];
  const g = grp(p, 0, y, 0), ends = [];
  dirs.forEach((dir, i) => {
    const d = V(dir).normalize(), q = grp(g, 0, 0, 0); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const b = mesh(q, new THREE.SphereGeometry(1, 48, 32), paint(cols[i], { roughness: 0.18, clearcoat: 1 }), 0, 1.04, 0); b.scale.set(0.6, 0.86, 0.6);
    cyl(q, 0.06, 0.13, 0.14, paint(cols[i]), 0, 0.16, 0, 24);
    ends.push(d.clone().multiplyScalar(1.5).add(new THREE.Vector3(0, y, 0)).toArray());
  });
  ball(g, 0, 0, 0, 0.14, 0.14, 0.14, matte(0x3a3f45));
  return { c: [0, y, 0], ends };
}

// 용융 염화 나트륨 전기 분해: 도가니 안의 녹은 소금, 탄소 전극 둘, 전원
export function moltenCell(p) {
  const clay = matte(0xe9e2d2, { roughness: 0.6 });
  box(p, 5.4, 0.22, 2.9, paint(0x8a7a66), -0.4, 0.11, 0, 0.05);
  const bx = -1.2, g = grp(p, bx, 0.22, 0);
  lathe(g, [[0, 0.06], [1.2, 0.06], [1.55, 0.3], [1.75, 1.7], [1.86, 1.75], [1.62, 1.76], [1.45, 0.45], [1.12, 0.24], [0, 0.24]], clay);
  od(cyl(g, 1.5, 1.2, 1.0, tr(0xf08a2a, 0.74), 0, 0.76, 0), 3); od(cyl(g, 1.52, 1.52, 0.02, tr(0xffc56a, 0.82), 0, 1.27, 0), 4);
  const rod = (x, c) => { cyl(g, 0.17, 0.17, 1.9, matte(0x33363a, { roughness: 0.5 }), x, 1.6, 0.1, 36); cyl(g, 0.2, 0.2, 0.16, metal(0xc9a24a), x, 2.55, 0.1, 36); ball(g, x, 2.7, 0.1, 0.09, 0.09, 0.09, paint(c)); };
  rod(-0.75, 0x23282e); rod(0.75, 0xd23b34);
  // (−)극 둘레의 은빛 나트륨 방울, (+)극 둘레의 염소 기포
  N(9, i => { const a = i * 2.4, r = 0.18 + 0.28 * seed(i + 3); ball(g, -0.75 + r * cos(a), 1.33, 0.1 + r * sin(a) * 0.8, 0.09 + 0.05 * seed(i), 0.07, 0.09, metal(0xdfe3e8, { roughness: 0.18 })); });
  N(22, i => { const a = i * 2.4, r = 0.12 + 0.24 * seed(i + 11), y = 0.75 + 0.9 * seed(i + 21); const b = hush(ball(g, 0.75 + r * cos(a), y, 0.1 + r * sin(a) * 0.8, 0.07, 0.07, 0.07, tr(0xd9ff9a, 0.9))); b.renderOrder = 7; });
  const box2 = M.powerBox(p, 2.55, 0.2, { s: 0.95 });
  M.lead(p, [box2.minus, [1.9, 0.3, 1.7], [-0.2, 3.5, 1.0], [bx - 0.75, 3.0, 0.1], [bx - 0.75, 2.92, 0.1]], 0x23282e);
  M.lead(p, [box2.plus, [3.4, 0.6, 1.4], [2.4, 3.3, 0.8], [bx + 0.75, 3.0, 0.1], [bx + 0.75, 2.92, 0.1]], 0xd23b34);
  return { minus: [bx - 0.75, 2.4, 0.3], plus: [bx + 0.75, 2.4, 0.3], sodium: [bx - 0.9, 1.55, 0.6], chlorine: [bx + 1.05, 1.9, 0.4], melt: [bx - 0.1, 0.9, 1.45], power: [2.55, 0.9, 1.0] };
}

// 뷰렛 두 개: 물줄기는 대전 막대 쪽으로 휘고, 헥세인 줄기는 곧게 떨어진다
export function streams(p) {
  const burette = (x, liq) => {
    const st = metal(0x8f9aa5);
    box(p, 1.6, 0.2, 1.6, paint(0x3f4a44), x, 0.1, -1.1, 0.05); cyl(p, 0.09, 0.09, 6.8, st, x, 3.5, -1.1);
    box(p, 0.16, 0.14, 1.1, paint(0x3f4a44), x, 5.4, -0.55, 0.03); torus(p, 0.3, 0.05, paint(0x3f4a44), x, 5.4, 0).rotation.x = H;
    const g = grp(p, x, 3.9, 0); vessel(g, [[0.07, 0.0], [0.09, 0.25], [0.24, 0.5], [0.24, 2.6]], { o: 0.2, lip: 0.035, n: 6 });
    od(cyl(p, 0.2, 0.2, 1.75, tr(liq, 0.62), x, 5.25, 0), 3); od(cyl(p, 0.2, 0.2, 0.012, tr(0xffffff, 0.8), x, 6.13, 0), 4);
    box(p, 0.55, 0.16, 0.2, paint(0x2f6b4a), x, 4.05, 0, 0.04); cyl(p, 0.06, 0.06, 0.34, metal(0xb9c2cc), x, 3.82, 0, 24);
    beaker(p, x + (x < 0 ? 0.55 : 0), 0.22, 0, { r: 0.85, h: 1.35, marks: false });
    pool(grp(p, x + (x < 0 ? 0.55 : 0), 0.22, 0), 0.78, 0.04, 0.55, { color: liq, top: 0xffffff, opacity: 0.55 });
  };
  const wx = -2.3, hx = 2.0;
  burette(wx, 0x5fb9e4); burette(hx, 0xf2d98a);
  const water = tr(0x4fb2e2, 0.85);
  od(tube(p, [[wx, 3.66, 0], [wx + 0.03, 3.0, 0], [wx + 0.16, 2.4, 0], [wx + 0.42, 1.85, 0], [wx + 0.58, 1.3, 0], [wx + 0.6, 0.78, 0]], 0.055, water, { n: 90 }), 5);
  od(tube(p, [[hx, 3.66, 0], [hx, 2.4, 0], [hx, 0.78, 0]], 0.055, tr(0xf0cf6c, 0.9), { n: 60 }), 5);
  // 대전 막대(플라스틱)
  const rodAt = (x, y) => { const m = cyl(p, 0.14, 0.14, 2.0, paint(0x8a4fc0, { roughness: 0.3 }), x + 1.15, y, 0, 36); m.rotation.z = H; N(4, i => { const b = box(p, 0.16, 0.035, 0.035, matte(0x23282e), x + 0.45 + i * 0.3, y + 0.34, 0, 0.008); hush(b); }); return [x + 0.2, y, 0]; };
  rodAt(wx + 0.55, 2.35); rodAt(hx + 0.35, 2.35);
  return { water: [wx + 0.22, 2.3, 0], hexane: [hx - 0.05, 2.0, 0], rodW: [wx + 1.9, 2.35, 0.15], rodH: [hx + 1.7, 2.35, 0.15], burW: [wx, 6.15, 0], burH: [hx, 6.15, 0] };
}

// 층을 이룬 시험관 두 개(아래 물, 위 헥세인)
export function layerTubes(p) {
  const wood = matte(0xc9975a);
  box(p, 4.6, 0.2, 1.7, wood, 0, 0.1, 0, 0.05);
  for (const x of [-1.9, 0, 1.9]) box(p, 0.14, 1.9, 0.5, wood, x, 1.15, -0.5, 0.03);
  box(p, 4.6, 0.14, 1.0, wood, 0, 2.05, -0.3, 0.04);
  const tubeOf = (x, lo, hi, loO, hiO) => {
    const g = grp(p, x, 0.2, 0.15), r = 0.5;
    od(lathe(g, [[0, 0.06], [0.28, 0.1], [0.42, 0.24], [0.44, 0.4], [0.44, 1.55], [0, 1.55]], tr(lo, loO)), 2);
    od(cyl(g, 0.44, 0.44, 0.015, tr(0xffffff, 0.75), 0, 1.55, 0), 4);
    od(cyl(g, 0.44, 0.44, 0.95, tr(hi, hiO), 0, 2.03, 0), 3);
    od(cyl(g, 0.44, 0.44, 0.015, tr(0xffffff, 0.75), 0, 2.51, 0), 5);
    vessel(g, [[0, 0.02], [0.3, 0.06], [0.47, 0.22], [r, 0.42], [r, 3.6]], { o: 0.18, lip: 0.05, n: 6 });
    cyl(g, 0.5, 0.45, 0.35, matte(0x6d6257), 0, 3.72, 0, 36);
  };
  tubeOf(-0.95, 0xd8c6a2, 0x7a2f9e, 0.42, 0.85);
  tubeOf(0.95, 0x2fa0b4, 0xf3efdc, 0.82, 0.34);
  return { iTop: [-0.95, 2.25, 0.62], iBot: [-0.95, 0.95, 0.62], cTop: [0.95, 2.25, 0.62], cBot: [0.95, 0.95, 0.62] };
}
