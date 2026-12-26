// 고1 통합과학1 2단원 「물질과 규칙성」 3D 그림. 글자·화살표는 넣지 않고 이름표 자리만 돌려준다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball, beaker, dish } from './parts-water.js';
import { N, cl, ss, mix, noise, fbm, land, tree, grass, pebble, boulder } from './parts-land.js';
import { powerBox, lead, miniBulb, oilJar, knifeTool, cutPiece, tweezers, fizzTrail, bubbles, saltHeap, sugarPile, waterGlass, copperCoil, powder, porcelain, filterPaper, atomBall, ripple, ionBoard } from './parts-m21-u04.js';
import { quartz, feldspar, biotite, amphibole, pyroxene, olivine } from './parts-m21-u02.js';
import { glassRod } from './parts-m22-u03.js';
import { magnifier, deskLamp } from './parts-m21-u03.js';
import { ridge } from './parts-m12-u03.js';
import * as U from './parts-m22-u04.js';
import * as M from './parts-h1-u02.js';
import { glove } from './parts-s32-u01.js';
import { hand } from './parts-s51-u04.js';
import { child } from './parts-land.js';
import { telescope } from './parts-s42-u01.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P, PI = Math.PI, H = PI / 2, { sin, cos, exp, hypot, max, min, pow, abs, sqrt, atan2 } = Math;
const { art, canvas, field, bgStars, rgb, turb } = U;
const V3 = a => new THREE.Vector3(...a);

const one = (build, o = {}) => ({ elev: 0.34, turn: -0.3, px: 200, view: [9, 8], look: [0, 1.3, 0], ground: 0.2, ...o, build });
const flat = (build, o = {}) => one(build, { elev: 0, turn: 0, view: [4.6, 4.0], look: [0, 0, 0], ground: 0, px: 230, ...o });
const sky = (w, h, draw, K = 230) => flat(p => { const F = field(w * K, h * K); const at = draw(F, F.W, F.H) || {}; art(p, F.canvas(), w, h); return Object.fromEntries(Object.entries(at).map(([n, [x, y]]) => [n, [x / K - w / 2, h / 2 - y / K, 0]])); }, { view: [w, h], bleed: true, px: K });
const table = (p, w = 8, d = 4.6, c = 0xd9a766) => box(p, w, 0.2, d, matte(c, { roughness: 0.6 }), 0, -0.1, 0, 0.08);

// ── 규산염 ──
const sil = (tets, anchors = {}, o = {}, s = {}) => one(p => { const r = M.silicate(p, tets(), s); const at = typeof anchors === 'function' ? anchors(r) : anchors; return at; }, { elev: 0.92, turn: -0.22, look: [0, 0.2, 0], ground: 0.16, px: 200, ...o });
const singleT = () => M.chainRow(0, 0, 6, -3);
const doubleT = () => [...M.chainRow(0, 0, 6, -3, -M.RT), ...M.chainRow(1, 0, 6, -3, -M.RT)];
const sheetT = () => { const all = []; for (let m = 0; m < 4; m++) for (const t of M.chainRow(m, -1, 8, -3.5, -3 * M.RT)) { const cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cz = (t[0][2] + t[1][2] + t[2][2]) / 3; if (abs(cx) * 0.9 + abs(cz) * 0.55 < 3.0 && abs(cx) < 3.0) all.push(t); } return all; };
const isoT = () => [[-1.7, -0.9, 0.2, 1], [0.1, -1.25, 1.1, -1], [1.75, -0.75, 0.6, 1], [-0.95, 0.85, 0.9, -1], [0.95, 0.9, 2.0, 1]].map(([x, z, a, u]) => M.tetraAt(x * 1.05, u > 0 ? M.TH / 4 : M.TH * 0.75, z * 1.1, a, u));
const sharedAt = r => Object.fromEntries(r.shared.slice().sort((a, b) => a[0] - b[0] || a[2] - b[2]).map((q, i) => ['share' + (i + 1), q]));

// ── 분자: 1 Å = 1.15 ──
const L = 1.15;
// 공유 전자쌍 수를 묻는 문항에 쓰므로 결합 막대 없이 원자를 겹쳐 그린다.
const RAD = { H: 0.3, O: 0.44, C: 0.48, N: 0.45 };
const molecule = (atoms, o = {}) => flat(p => {
  const g = grp(p, 0, 0, 0), at = {}, pos = [];
  atoms.forEach(([k, v, , from = 0], i) => {
    if (!i) { pos.push(v.map(x => x * L)); return; }
    const d = v.map((x, j) => x - atoms[from][1][j]), s = (RAD[k] + RAD[atoms[from][0]]) * 0.78 / hypot(...d);
    pos.push(d.map((x, j) => pos[from][j] + x * s));
  });
  if (atoms.length === 2) { const c = pos[0].map((x, j) => (x + pos[1][j]) / 2); pos.forEach((q, i) => { pos[i] = q.map((x, j) => x - c[j]); }); }
  atoms.forEach(([k, , name], i) => { atomBall(g, ...pos[i], k); if (name) at[name] = pos[i]; });
  return at;
}, { view: [4.4, 4.0], px: 220, elev: 0.2, turn: 0, ...o });
const deg = a => a * PI / 180;
const water = [['O', [0, 0.2, 0], 'o'], ['H', [-0.96 * sin(deg(52.25)), 0.2 - 0.96 * cos(deg(52.25)), 0], 'h1'], ['H', [0.96 * sin(deg(52.25)), 0.2 - 0.96 * cos(deg(52.25)), 0], 'h2']];
const tet = (r, az) => [r * sqrt(8 / 9) * sin(az), -r / 3, r * sqrt(8 / 9) * cos(az)];
const methane = [['C', [0, 0, 0], 'c'], ['H', [0, 1.09, 0], 'h1'], ['H', tet(1.09, deg(10)), 'h2'], ['H', tet(1.09, deg(130)), 'h3'], ['H', tet(1.09, deg(250)), 'h4']];
const nh = (az) => { const s = sin(deg(106.7) / 2) * 2 / sqrt(3), c = sqrt(1 - s * s); return [1.01 * s * sin(az), 0.25 - 1.01 * c, 1.01 * s * cos(az)]; };
const ammonia = [['N', [0, 0.25, 0], 'n'], ['H', nh(deg(0)), 'h1'], ['H', nh(deg(120)), 'h2'], ['H', nh(deg(240)), 'h3']];

// ── 광물: 모두 같은 배율·각도 ──
const mineral = build => one(build, { elev: 0.34, turn: -0.26, px: 210, view: [6.4, 6.2], look: [0, 1.2, 0], ground: 0.24 });

// ── 별 내부 ──
const SUN_LAYERS = [[1.7, M.LAYER.H], [1.12, M.LAYER.He], [0.55, M.LAYER.C]];
const BIG_LAYERS = [[3.05, M.LAYER.H], [2.55, M.LAYER.He], [2.08, M.LAYER.C], [1.6, M.LAYER.Ne], [1.12, M.LAYER.Si], [0.64, M.LAYER.Fe]];
const starShot = (layers, names, o = {}) => one(p => {
  M.starCut(p, layers, { glow: o.glow ?? 0.3 });
  const at = {};
  names.forEach((n, i) => { const r = (layers[i][0] + (layers[i + 1]?.[0] ?? -layers[i][0])) / 2, a = deg(38); at[n] = i === names.length - 1 ? [layers[i][0] * 0.25, 0.05, 0.01] : [r * cos(a), r * sin(a), 0.01]; at[n + 'L'] = i === names.length - 1 ? [0.01, -0.05, layers[i][0] * 0.3] : [0.01, -r * sin(a), r * cos(a)]; });
  return at;
}, { elev: 0.28, turn: 0.72, view: [7.4, 7.0], look: [0, 0, 0], ground: 0, px: 160, ...o });

// ── 스펙트럼 도구 ──
const bulbBig = (p, x, z, s = 1.5) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); miniBulb(g, 0, 0, 0, true); return g; };
const specTube = (p, x, z, col = 0xff5fc0) => {
  const g = grp(p, x, 0, z);
  box(g, 1.9, 0.6, 1.3, paint(0x353c47), 0, 0.3, 0, 0.1); box(g, 1.5, 0.3, 0.03, matte(0xcfd5da), 0, 0.3, 0.66, 0.01);
  cyl(g, 0.11, 0.11, 0.08, paint(0xd23b34), 0.55, 0.3, 0.69, 24).rotation.x = H; cyl(g, 0.11, 0.11, 0.12, paint(0x23282e), -0.55, 0.3, 0.69, 24).rotation.x = H;
  box(g, 0.2, 3.3, 0.24, paint(0x353c47), -0.62, 2.2, -0.2, 0.05);
  for (const y of [1.0, 3.4]) { box(g, 0.74, 0.18, 0.2, paint(0x353c47), -0.27, y, -0.12, 0.04); cyl(g, 0.22, 0.22, 0.34, metal(0xaab3bd), 0, y, 0, 32); torus(g, 0.22, 0.03, metal(0xd9b25a), 0, y + (y < 2 ? 0.17 : -0.17), 0).rotation.x = H; }
  const gl = glass(0xf1d8ee, 0.3);
  const w = lathe(g, [[0.001, 1.15], [0.17, 1.18], [0.19, 1.3], [0.19, 1.55], [0.065, 1.75], [0.065, 2.65], [0.19, 2.85], [0.19, 3.1], [0.17, 3.22], [0.001, 3.24]], gl, 0, 0, 0); w.userData.noShadow = true; w.renderOrder = 6;
  const core = new THREE.MeshBasicMaterial({ color: col, toneMapped: false });
  cyl(g, 0.038, 0.038, 1.18, new THREE.MeshBasicMaterial({ color: 0xffd9f4, toneMapped: false }), 0, 2.2, 0, 24).userData.noShadow = true;
  for (const [r, o] of [[0.064, 0.55], [0.13, 0.16], [0.22, 0.07]]) { const m = cyl(g, r, r, 1.0, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: o, depthWrite: false, toneMapped: false }), 0, 2.2, 0, 24); m.userData.noShadow = true; m.renderOrder = 4; }
  for (const y of [1.36, 3.04]) { const m = ball(g, 0, y, 0, 0.13, 0.2, 0.13, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.45, depthWrite: false, toneMapped: false })); m.userData.noShadow = true; m.renderOrder = 4; }
  return { tube: [x, 2.2, z], power: [x, 0.35, z + 0.7] };
};
const scope = (p, x, y, z, turn = 0) => {
  const g = grp(p, x, 0, z); g.rotation.y = turn;
  cyl(g, 0.55, 0.62, 0.16, matte(0x2f3742), 0, 0.08, 0, 48); cyl(g, 0.08, 0.08, y - 0.3, metal(0xaab3bd), 0, y / 2 - 0.05, 0, 24); box(g, 0.5, 0.14, 0.5, matte(0x2f3742), 0, y - 0.33, 0, 0.04);
  box(g, 2.3, 0.56, 0.62, paint(0x23282f, { roughness: 0.55, clearcoat: 0.2 }), 0, y, 0, 0.07);
  for (const k of [-0.75, 0.75]) box(g, 0.07, 0.6, 0.66, metal(0x8b949e), k, y, 0, 0.02);
  box(g, 0.08, 0.44, 0.5, metal(0xc9d0d6), -1.18, y, 0, 0.02); box(g, 0.03, 0.3, 0.035, matte(0x05070a), -1.225, y, 0, 0.004);
  const e = cyl(g, 0.19, 0.19, 0.42, paint(0x23282f), 1.33, y, 0, 40); e.rotation.z = H; const r = torus(g, 0.19, 0.035, metal(0xc9d0d6), 1.55, y, 0); r.rotation.y = H;
  const l = mesh(g, new THREE.CircleGeometry(0.15, 32), new THREE.MeshPhysicalMaterial({ color: 0x35507a, roughness: 0.05, clearcoat: 1 }), 1.545, y, 0); l.rotation.y = H;
  cyl(g, 0.11, 0.11, 0.1, metal(0xd9b25a, { roughness: 0.3 }), 0.25, y + 0.32, 0, 24);
};
const gasBox = (p, x, z) => {
  const g = grp(p, x, 0, z);
  box(g, 2.6, 0.18, 1.7, matte(0x5a6675), 0, 0.09, 0, 0.05);
  const pane = box(g, 2.3, 1.9, 1.4, glass(0xcfeaf2, 0.2), 0, 1.15, 0, 0.05); pane.userData.noShadow = true; pane.renderOrder = 5;
  const fr = metal(0xaab5c0, { roughness: 0.3 });
  for (const a of [-1.15, 1.15]) for (const b of [-0.7, 0.7]) box(g, 0.08, 1.95, 0.08, fr, a, 1.15, b, 0.02);
  for (const y of [0.2, 2.1]) { for (const b of [-0.7, 0.7]) box(g, 2.38, 0.08, 0.08, fr, 0, y, b, 0.02); for (const a of [-1.15, 1.15]) box(g, 0.08, 0.08, 1.48, fr, a, y, 0, 0.02); }
  cyl(g, 0.09, 0.09, 0.3, fr, 0.6, 2.27, 0, 24); cyl(g, 0.16, 0.16, 0.08, paint(0xd23b34), 0.6, 2.45, 0, 24);
  for (let i = 0; i < 90; i++) { const m = ball(g, (seed(i) - 0.5) * 2.05, 0.35 + seed(i + 100) * 1.55, (seed(i + 200) - 0.5) * 1.15, 0.035, 0.035, 0.035, new THREE.MeshBasicMaterial({ color: 0x6fa6c4, transparent: true, opacity: 0.75, toneMapped: false })); m.userData.noShadow = true; }
};

// ── 알칼리 금속 ──
const floatLumps = g => g.children.slice(2, 6).forEach((m, i) => m.position.set(...[[-0.4, 1.5, 0.12], [0.38, 1.49, -0.12], [0.06, 1.51, 0.38], [-0.02, 1.48, -0.36]][i]));
const NA = 0xd5dbe0;
const chunk = (p, x, y, z, s, cut = true) => { M.metalLump(p, x, y + 0.3 * s, z, 0.55 * s, 0.34 * s, 0.42 * s, 0x8f918c, 5, { roughness: 0.75, metalness: 0.45 }); if (cut) { const f = cyl(p, 0.31 * s, 0.31 * s, 0.05, metal(0xf3f6f9, { roughness: 0.1 }), x + 0.48 * s, y + 0.3 * s, z, 7); f.rotation.z = H; f.scale.z = 1.25; } };
const fizz = (p, x, y, z, n = 1) => { const m = ball(p, x, y + 0.1, z, 0.3, 0.2, 0.28, metal(NA, { roughness: 0.2 })); bubbles(p, x, y - 0.08, y + 0.14, z, 46, 0.55, 0.065, n); torus(p, 0.36, 0.035, paint(0xffffff), x, y + 0.01, z).rotation.x = H; for (let i = 0; i < 14; i++) ball(p, x + (seed(i + 3) - 0.5) * 0.7, y + 0.25 + seed(i + 9) * 0.5, z + (seed(i + 6) - 0.5) * 0.4, 0.025, 0.025, 0.025, new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })); };
const basin = (p, x, z, col, op = 0.45) => {
  const g = grp(p, x, 0, z);
  const w = lathe(g, [[0, 0.06], [1.34, 0.06], [1.4, 0.2], [1.4, 1.05], [0, 1.05]], new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.1, transparent: true, opacity: op, depthWrite: false }), 0, 0, 0); w.userData.noShadow = true; w.renderOrder = 2;
  const v = lathe(g, [[0.001, 0.02], [1.36, 0.02], [1.45, 0.1], [1.48, 0.25], [1.48, 1.62], [1.56, 1.72]], glass(0xcfe6f0, 0.18), 0, 0, 0); v.userData.noShadow = true; v.renderOrder = 6;
  torus(g, 1.555, 0.032, glass(0x9fc4d6, 0.85), 0, 1.72, 0).rotation.x = H; torus(g, 1.4, 0.014, glass(0xffffff, 0.9), 0, 1.05, 0).rotation.x = H;
};
const pinkTrail = (p, x, z, pts) => pts.forEach(([a, b, r], i) => { const m = ball(p, x + a, 1.02, z + b, r, 0.03, r * 0.8, new THREE.MeshBasicMaterial({ color: 0xe8417f, transparent: true, opacity: 0.22 + 0.04 * i, depthWrite: false, toneMapped: false })); m.userData.noShadow = true; m.renderOrder = 3; });
const goggles = (p, x, z, turn = 0) => {
  const g = grp(p, x, 0.42, z); g.rotation.y = turn; const fr = paint(0x2474b5), sh = [[-0.95, 0.28], [-0.7, 0.4], [0.7, 0.4], [0.95, 0.28], [0.92, -0.22], [0.62, -0.38], [0.24, -0.34], [0, -0.12], [-0.24, -0.34], [-0.62, -0.38], [-0.92, -0.22]];
  const ring = sh.map(([a, b]) => [a, b, 0.2 - 0.3 * a * a]); tube(g, [...ring, ring[0]], 0.085, fr, { n: 160 });
  const s = new THREE.Shape(); sh.forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); const geo = new THREE.ShapeGeometry(s); const q = geo.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, 0.2 - 0.3 * q.getX(i) * q.getX(i)); geo.computeVertexNormals(); const l = mesh(g, geo, new THREE.MeshPhysicalMaterial({ color: 0xbfe6f5, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })); l.userData.noShadow = true;
  for (const k of [-1, 1]) tube(g, [[k * 0.95, 0.1, -0.05], [k * 1.05, 0.08, -0.6], [k * 0.8, 0.05, -1.2], [0, 0.03, -1.4]], 0.07, paint(0x2b3038));
};

// ── 전도성 ──
const cond = (on, sample) => one(p => M.condRig(p, on, sample), { view: [10, 7], look: [0, 0.9, 0], elev: 0.48, turn: -0.18, px: 180 });
const solidDish = draw => g => { dish(g, 0, 0, 1.15); draw(g); return 0.36; };
const solution = color => g => { beaker(g, 0, 0, 0, { r: 1.0, h: 1.7, marks: false, spout: true }); const w = cyl(g, 0.94, 0.94, 1.0, new THREE.MeshPhysicalMaterial({ color, roughness: 0.1, transparent: true, opacity: 0.4, depthWrite: false }), 0, 0.56, 0); w.userData.noShadow = true; w.renderOrder = 2; torus(g, 0.94, 0.012, glass(0xffffff, 0.9), 0, 1.06, 0).rotation.x = H; return 0.55; };

// ── 태양계 그림 ──
const spaceRocks = (F, cx, cy, R, squash, n) => { for (let i = 0; i < n; i++) { const a = seed(i + 11) * 6.283, r = R * (0.22 + 0.8 * sqrt(seed(i + 57))), x = cx + r * cos(a), y = cy + r * sin(a) * squash, s = 1.4 + 6 * seed(i + 3) ** 4; F.add(x, y, [-0.25, -0.2, -0.18], 1.4, s * 1.15); F.add(x - s * 0.35, y - s * 0.4, [1, 0.72, 0.45], 0.85, s * 0.6); } };

// ── 핵산·단백질 ──
const SEQ = 'ATGCCGTAGCATGCAATGCG';
const bead = [0xd9443a, 0xf2a12e, 0xf2d43a, 0x3d9b52, 0x2f9fb0, 0x2f6fd0, 0x8a4fc0, 0xd8679f];
const chainPts = (p, pts, cols, r = 0.26) => pts.forEach((q, i) => { M.sph(p, q, r, paint(cols[i], { roughness: 0.25, clearcoat: 0.9 }), 36); if (i) M.stick(p, pts[i - 1], q, r * 0.28, paint(0xcfcabd)); });
const order1 = [0, 3, 5, 1, 6, 2, 4, 7, 0, 5, 3, 1, 2, 6, 4, 0, 7, 3, 5, 1, 6, 4, 2, 0, 3, 7, 5, 2, 1, 4];
const order2 = [5, 2, 7, 4, 0, 6, 1, 3, 2, 7, 4, 0, 6, 5, 1, 3, 2, 0, 7, 6, 4, 3, 5, 1, 0, 2, 6, 7, 3, 4];
const step = 0.5;
const along = (ctrl, n = 30, d = 0.5) => { const c = new THREE.CatmullRomCurve3(ctrl.map(q => V3(q)), false, 'centripetal'), k = d * (n - 1) / c.getLength(), mid = V3([0, 1.7, 0]); const c2 = new THREE.CatmullRomCurve3(ctrl.map(q => V3(q).sub(mid).multiplyScalar(k).add(mid)), false, 'centripetal'); return c2.getSpacedPoints(n - 1).map(v => v.toArray()); };
const folded1 = () => along([[-2.3, 0.4, 0.3], [-1.1, 0.5, 0.8], [-1.6, 1.3, 0.1], [-0.8, 1.6, 0.8], [-1.5, 2.3, 0.1], [-0.6, 2.9, 0.4], [0.3, 2.5, -0.5], [0.9, 3.2, 0.2], [1.9, 2.7, 0.3], [1.2, 2.0, -0.4], [0.3, 1.4, 0.3], [1.0, 0.7, 0.5], [2.1, 1.0, -0.2]]);
const folded2 = () => along([[2.3, 3.1, 0.2], [1.1, 3.0, 0.6], [1.7, 2.2, -0.3], [2.1, 1.2, 0.5], [1.0, 0.6, 0.1], [0.4, 1.5, 0.8], [-0.2, 2.5, 0.1], [-1.2, 3.0, 0.5], [-1.9, 2.1, 0.0], [-0.9, 1.5, -0.4], [-1.7, 0.7, 0.4], [-0.4, 0.4, 0.2]]);
const protein = (path, order) => one(p => { const pts = path(); chainPts(p, pts, order.map(i => bead[i]), 0.3); return { start: pts[0], end: pts[pts.length - 1], mid: pts[14] }; }, { view: [6.4, 5.4], look: [0, 1.7, 0], elev: 0.22, turn: -0.25, ground: 0.14, px: 200 });
const paperDna = p => {
  box(p, 9.4, 0.2, 6.2, matte(0xc9975a, { roughness: 0.7 }), 0, -0.1, 0, 0.08);
  const seq = 'ATGCAG', at = {};
  const piece = (pts, col, x, z, y = 0.1, rot = 0) => { const m = M.slab(p, pts, 0.09, matte(col, { roughness: 0.85 }), x, y, z); m.rotation.set(-H, 0, rot); return m; };
  [...seq].forEach((b, i) => {
    const x = -3.4 + i * 1.36, pur = b === 'A' || b === 'G', L1 = pur ? 1.25 : 0.85, L2 = 2.1 - L1;
    for (const [s, len, base] of [[-1, L1, b], [1, L2, M.PAIR[b]]]) {
      const zs = s * 1.75;
      piece(M.ngon(5, 0.42, s < 0 ? -H : H), 0xe9e2cf, x, zs, 0.1);
      piece(M.ngon(24, 0.24), 0xf2a12e, x - 0.68, zs + s * 0.18, 0.11);
      box(p, 0.3, 0.05, 0.09, matte(0x8a8275), x - 0.42, 0.09, zs + s * 0.1, 0.01); box(p, 0.5, 0.05, 0.09, matte(0x8a8275), x + 0.58, 0.09, zs + s * 0.14, 0.01);
      const inner = zs - s * 0.36, end = inner - s * len, mid = (inner + end) / 2, tooth = pur ? 0.18 : -0.18;
      const shape = b === 'A' || b === 'T' ? [[-0.3, 0], [0.3, 0], [0.3, len], [0, len + tooth], [-0.3, len]] : [[-0.3, 0], [0.3, 0], [0.3, len + tooth], [0, len], [-0.3, len + tooth]];
      const m = M.slab(p, shape, 0.09, matte(M.BASE[base], { roughness: 0.85 }), x, 0.1, inner); m.rotation.x = -H; if (s < 0) m.rotation.z = PI;
      at[(s < 0 ? 'u' : 'd') + i] = [x, 0.16, mid];
    }
  });
  const g = grp(p, 3.7, 0.12, 2.6); g.rotation.y = 0.5; for (const k of [-1, 1]) { const q = box(g, 1.6, 0.07, 0.14, metal(0xc4ccd4), 0.55, 0, k * 0.16, 0.02); q.rotation.y = -k * 0.2; const t = torus(g, 0.26, 0.07, paint(0xd9493a), -0.45, 0, k * 0.36); t.rotation.x = H; }
  return at;
};

// ── 쓰임 ──
const led = (p, x, z, color, s = 1) => {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  for (const [k, len] of [[-1, 1.5], [1, 1.2]]) box(g, 0.09, len, 0.09, metal(0xc4ccd4, { roughness: 0.3 }), k * 0.25, 2.0 - len / 2, 0, 0.02);
  const em = new THREE.MeshPhysicalMaterial({ color, roughness: 0.08, transparent: true, opacity: 0.62, emissive: color, emissiveIntensity: 0.55, depthWrite: false, clearcoat: 1 });
  lathe(g, [[0.001, 1.9], [0.68, 1.9], [0.7, 2.05], [0.58, 2.07], [0.57, 2.9], [0.52, 3.18], [0.36, 3.4], [0.18, 3.5], [0.001, 3.53]], em, 0, 0, 0).renderOrder = 5;
  box(g, 0.18, 0.55, 0.12, metal(0xaab3bd), -0.22, 2.25, 0, 0.02); box(g, 0.42, 0.14, 0.2, metal(0xaab3bd), -0.1, 2.56, 0, 0.02); box(g, 0.16, 0.6, 0.12, metal(0xaab3bd), 0.27, 2.28, 0, 0.02);
  ball(g, -0.04, 2.67, 0, 0.09, 0.06, 0.09, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
  const c = U.canvas(256, 256, q => { const v = q.createRadialGradient(128, 128, 0, 128, 128, 128), k = '#' + new THREE.Color(color).getHexString(); v.addColorStop(0, k + 'aa'); v.addColorStop(0.4, k + '44'); v.addColorStop(1, k + '00'); q.fillStyle = v; q.fillRect(0, 0, 256, 256); });
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false })); sp.position.set(0, 2.75, 0); sp.scale.set(2.7, 2.7, 1); g.add(sp);
};
const chip = (p, x, y, z, s = 1) => {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  box(g, 4.2, 0.16, 3.2, paint(0x1f6b45, { roughness: 0.5 }), 0, 0.08, 0, 0.04);
  const tr = metal(0xd9b25a, { roughness: 0.35 });
  for (let i = 0; i < 9; i++) { const q = -0.8 + i * 0.2; for (const k of [-1, 1]) { tube(g, [[q, 0.17, k * 0.95], [q, 0.17, k * 1.1], [q + q * 0.25, 0.17, k * 1.3], [q + q * 0.25, 0.17, k * 1.45]], 0.022, tr); tube(g, [[k * 0.95, 0.17, q], [k * 1.15, 0.17, q], [k * 1.45, 0.17, q * 1.3], [k * 1.95, 0.17, q * 1.3]], 0.022, tr); ball(g, q * 1.25, 0.17, k * 1.45, 0.05, 0.02, 0.05, tr); ball(g, k * 1.95, 0.17, q * 1.3, 0.05, 0.02, 0.05, tr); box(g, 0.085, 0.07, 0.24, metal(0xc9d0d6), q, 0.21, k * 0.88, 0.01); box(g, 0.24, 0.07, 0.085, metal(0xc9d0d6), k * 0.88, 0.21, q, 0.01); } }
  box(g, 1.7, 0.3, 1.7, matte(0x1d2026, { roughness: 0.5 }), 0, 0.33, 0, 0.05); box(g, 1.15, 0.02, 1.15, matte(0x2b2f37), 0, 0.485, 0, 0.005); cyl(g, 0.09, 0.09, 0.02, matte(0x8b929c), -0.58, 0.49, 0.58, 24);
  for (const [a, b] of [[-1.6, -1.2], [-1.25, -1.2], [1.55, 1.2], [1.2, 1.2]]) { box(g, 0.22, 0.14, 0.34, matte(0x9a6a3c), a, 0.23, b, 0.02); for (const k of [-1, 1]) box(g, 0.23, 0.15, 0.07, metal(0xc9d0d6), a, 0.23, b + k * 0.17, 0.01); }
  cyl(g, 0.24, 0.24, 0.55, metal(0xaab5c4, { roughness: 0.35 }), 1.55, 0.43, -1.15, 40); cyl(g, 0.245, 0.245, 0.12, paint(0x243a66), 1.55, 0.22, -1.15, 40);
  for (const a of [-1.9, 1.9]) for (const b of [-1.4, 1.4]) { torus(g, 0.11, 0.035, tr, a, 0.165, b).rotation.x = H; cyl(g, 0.08, 0.08, 0.01, matte(0x0d2418), a, 0.165, b, 24); }
};
const diode = (p, x, y, z, s = 1) => {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const w = metal(0xc4ccd4, { roughness: 0.28 });
  for (const k of [-1, 1]) tube(g, [[k * 0.9, 0.75, 0], [k * 1.75, 0.75, 0], [k * 1.98, 0.6, 0], [k * 2.02, 0.05, 0]], 0.075, w);
  const b = cyl(g, 0.45, 0.45, 1.8, paint(0x1d2026, { roughness: 0.4 }), 0, 0.75, 0, 56); b.rotation.z = H;
  const r = cyl(g, 0.456, 0.456, 0.24, paint(0xd8dde2), 0.55, 0.75, 0, 56); r.rotation.z = H;
};
const solar = (p, x, z, s = 1) => {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); const tilt = grp(g, 0, 1.35, 0); tilt.rotation.x = -0.75;
  U.panel(tilt, 4.2, 2.6, 0, 0, 0, { cells: [6, 4] });
  for (const a of [-1.5, 1.5]) { M.stick(g, [a, 0, 0.55], [a, 0.72, 0.6], 0.07, metal(0xaab3bd)); M.stick(g, [a, 0, -0.85], [a, 1.95, -0.6], 0.07, metal(0xaab3bd)); box(g, 0.14, 0.09, 1.75, metal(0x8b949e), a, 0.05, -0.15, 0.02); }
};

// ── 융합 읽기 ──
const plateTex = k => canvas(700, 480, c => { c.fillStyle = 'rgba(214,224,220,.96)'; c.fillRect(0, 0, 700, 480); for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(60,66,62,${0.12 * seed(i)})`; c.fillRect(seed(i + 1) * 700, seed(i + 2) * 480, 1.6, 1.6); } for (let row = 0; row < 3; row++) { const y = 55 + row * 135; for (let x = 40; x < 660; x++) { const v = 130 + 60 * sin(x * 0.011 + row) + 30 * noise(x * 0.07, row); c.fillStyle = `rgb(${v},${v + 4},${v})`; c.fillRect(x, y, 1, 90); } for (let i = 0; i < 34; i++) { const x = 45 + seed(i * 7 + row * 91) * 605, w = 1 + 6 * seed(i + row * 13) ** 4; c.fillStyle = `rgba(14,16,14,${0.45 + 0.5 * seed(i + 5)})`; c.fillRect(x, y, w, 90); } c.fillStyle = 'rgba(30,34,30,.5)'; for (let i = 0; i < 60; i++) { c.fillRect(45 + i * 10.2, y - 14, 1.5, i % 5 ? 6 : 11); } } });
const plate = (p, x, y, z, turn, tex) => { const g = grp(p, x, y, z); g.rotation.y = turn; const t = new THREE.CanvasTexture(tex); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = mesh(g, new THREE.BoxGeometry(3.1, 0.07, 2.1), new THREE.MeshPhysicalMaterial({ color: 0xbcd4cc, roughness: 0.08, transparent: true, opacity: 0.55, clearcoat: 1 })); const f = mesh(g, new THREE.PlaneGeometry(3.0, 2.0), new THREE.MeshStandardMaterial({ map: t, roughness: 0.25 }), 0, 0.04, 0); f.rotation.x = -H; };

// ── 젖은 손과 콘센트 ──
const wetPlug = p => {
  box(p, 3.0, 3.9, 0.18, matte(0xe6dfcd, { roughness: 0.9 }), 1.75, 1.95, -0.62, 0.05);
  box(p, 1.45, 1.45, 0.12, paint(0xfbfaf5, { roughness: 0.35 }), 1.3, 2.0, -0.48, 0.12);
  cyl(p, 0.5, 0.5, 0.05, paint(0xe4e2da), 1.3, 2.0, -0.42, 48).rotation.x = H;
  for (const k of [-1, 1]) cyl(p, 0.085, 0.085, 0.05, matte(0x1c2026), 1.3 + k * 0.2, 2.0, -0.39, 24).rotation.x = H;
  const g = hand(p, [-1.05, 1.55, 0.95], [0, 0, 0], { curl: 0.7, arm: 1.9, sleeve: 0x2f6b4a });
  g.rotation.set(H, 0.62, 0.05, 'YXZ');
  const plug = grp(g, 1.38, -0.42, -0.42), body = paint(0xf4f4f0, { roughness: 0.3 });
  cyl(plug, 0.27, 0.27, 0.62, body, 0, 0, 0, 40).rotation.z = H; cyl(plug, 0.2, 0.2, 0.1, paint(0xd8dad6), -0.34, 0, 0, 32).rotation.z = H;
  for (const k of [-1, 1]) cyl(plug, 0.055, 0.055, 0.34, metal(0xcfd5da, { roughness: 0.2 }), 0.47, k * 0.17, 0, 20).rotation.z = H;
  tube(plug, [[-0.35, 0, 0], [-0.75, 0.05, 0.12], [-1.05, 0.0, 0.62], [-1.0, -0.1, 1.45], [-1.3, -0.1, 2.0]], 0.085, paint(0xeeeeea), { n: 80 });
  const water = new THREE.MeshPhysicalMaterial({ color: 0xbfe6fb, roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.78, emissive: 0x1a4560, emissiveIntensity: 0.25 });
  for (const [x, y, z, r] of [[0.2, 0.22, -0.1, 0.085], [0.45, 0.22, 0.18, 0.07], [0.62, 0.2, -0.2, 0.095], [0.34, 0.21, 0.3, 0.055], [0.82, 0.14, 0.12, 0.065], [1.05, 0.1, -0.1, 0.06], [-0.15, 0.3, 0.1, 0.075], [-0.45, 0.32, -0.06, 0.06], [0.75, 0.16, -0.36, 0.05], [1.2, 0.04, 0.3, 0.05], [0.55, 0.05, -0.66, 0.07], [0.05, 0.25, -0.25, 0.05]]) { const d = ball(g, x, y, z, r, r * 0.75, r, water); d.userData.noShadow = true; }
  for (const [x, y, z, r] of [[-0.35, 0.95, 1.1, 0.085], [0.02, 0.55, 0.7, 0.07], [-0.12, 0.12, 0.9, 0.095], [0.3, 0.9, 0.45, 0.05]]) { const d = ball(p, x, y, z, r, r * 1.35, r, water); d.userData.noShadow = true; mesh(p, new THREE.ConeGeometry(r * 0.8, r * 1.6, 24), water, x, y + r * 1.5, z).userData.noShadow = true; }
  return { drop: [-0.12, 0.12, 0.9], socket: [1.3, 2.0, -0.4] };
};
// ── 태양 전지 가로등: 낮(햇빛, 불 꺼짐)·밤(달, 불 켜짐) ──
const glowSprite = (p, x, y, z, s, col) => { const c = canvas(256, 256, q => { const v = q.createRadialGradient(128, 128, 0, 128, 128, 128); v.addColorStop(0, col + 'ee'); v.addColorStop(0.35, col + '66'); v.addColorStop(1, col + '00'); q.fillStyle = v; q.fillRect(0, 0, 256, 256); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); sp.position.set(x, y, z); sp.scale.set(s, s, 1); p.add(sp); return sp; };
const streetLamp = (p, on) => {
  cyl(p, 1.9, 2.0, 0.2, matte(on ? 0x5c6b5a : 0x86b56c, { roughness: 0.95 }), 0.2, -0.1, 0, 64);
  const post = metal(0x5d6773, { roughness: 0.4 });
  cyl(p, 0.3, 0.34, 0.25, post, 0, 0.12, 0, 32); cyl(p, 0.1, 0.13, 3.9, post, 0, 2.0, 0, 32);
  const tilt = grp(p, 0, 4.45, 0); tilt.rotation.set(-0.95, 0, 0.0);
  U.panel(tilt, 2.3, 1.45, 0, 0, 0, { cells: [6, 4] });
  cyl(p, 0.07, 0.07, 0.5, post, 0, 4.15, 0, 24);
  tube(p, [[0, 3.35, 0], [0.45, 3.72, 0], [1.05, 3.68, 0], [1.3, 3.45, 0]], 0.075, post, { n: 40 });
  lathe(p, [[0.001, 3.55], [0.16, 3.54], [0.34, 3.4], [0.52, 3.18], [0.5, 3.12], [0.001, 3.12]], paint(0x39424e, { roughness: 0.35 }), 1.3, 0, 0);
  const lens = on ? new THREE.MeshBasicMaterial({ color: 0xfff3b0, toneMapped: false }) : new THREE.MeshPhysicalMaterial({ color: 0xdfe6ec, roughness: 0.08, clearcoat: 1 });
  lathe(p, [[0.001, 2.9], [0.24, 2.93], [0.38, 3.02], [0.43, 3.12]], lens, 1.3, 0, 0);
  if (on) {
    glowSprite(p, 1.3, 2.98, 0.45, 2.3, '#ffe27a');
    const beam = mesh(p, new THREE.CylinderGeometry(0.42, 1.05, 2.9, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe890, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), 1.3, 1.5, 0); beam.userData.noShadow = true; beam.renderOrder = 3;
    const pool = cyl(p, 1.05, 1.05, 0.02, new THREE.MeshBasicMaterial({ color: 0xffe58a, transparent: true, opacity: 0.75, toneMapped: false }), 1.3, 0.015, 0, 48); pool.userData.noShadow = true;
    ball(p, -1.6, 4.9, -0.4, 0.34, 0.34, 0.34, new THREE.MeshStandardMaterial({ color: 0xf1efe2, roughness: 0.9, emissive: 0x9a987f, emissiveIntensity: 0.7 }));
    for (const [x, y, r] of [[-1.68, 5.0, 0.07], [-1.45, 4.82, 0.05], [-1.62, 4.72, 0.04]]) ball(p, x, y, -0.09, r, r, 0.02, matte(0xc9c5ad));
    glowSprite(p, -1.6, 4.9, -0.9, 1.3, '#fff8d8');
  } else {
    ball(p, -1.6, 4.9, -0.4, 0.38, 0.38, 0.38, new THREE.MeshBasicMaterial({ color: 0xffc93a, toneMapped: false }));
    for (let i = 0; i < 10; i++) { const a = i * PI / 5; box(p, 0.07, 0.24, 0.04, new THREE.MeshBasicMaterial({ color: 0xf6a623, toneMapped: false }), -1.6 + 0.62 * cos(a), 4.9 + 0.62 * sin(a), -0.4, 0.02).rotation.z = a - H; }
  }
  return { panel: [0, 4.55, 0.2], led: [1.3, 2.95, 0.35], sun: [-1.6, 4.9, -0.4] };
};

// 석유 속 금속 조각은 금속 광택이 나게
const silver = g => g.children.slice(2, 6).forEach(m => m.traverse(o => { if (o.isMesh) o.material = metal(0x8f979f, { roughness: 0.32, metalness: 0.8 }); }));
export const SCENES = {
  'open': { bleed: true, elev: 0.2, turn: 0, px: 190, view: [10.4, 10.0], look: [0, 2.4, 0], ground: 0, build: p => {
    const K = 170, W = 12, Hh = 13, F = field(W * K, Hh * K), w = F.W, h = F.H, hz = h * 0.585;
    const stops = [[0, [0.02, 0.025, 0.09]], [0.3, [0.07, 0.05, 0.19]], [0.46, [0.27, 0.11, 0.27]], [0.54, [0.72, 0.3, 0.27]], [0.6, [0.98, 0.62, 0.34]], [1, [0.98, 0.66, 0.38]]];
    F.each((i, j) => { const t = j / h; let k = 0; while (k < stops.length - 2 && t > stops[k + 1][0]) k++; const [a, ca] = stops[k], [b, cb] = stops[k + 1], u = cl((t - a) / (b - a)); return ca.map((v, q) => mix(v, cb[q], u)); });
    bgStars(F, 900, 7, 0.6);
    M.nebula(F, w * 0.4, h * 0.25, w * 0.42, { k: 0.95, sq: 1.25, core: 0.35, sd: 4 });
    for (const [x, y, s] of [[0.37, 0.23, 1.6], [0.45, 0.27, 1.1], [0.32, 0.3, 0.8], [0.76, 0.12, 1.2], [0.13, 0.11, 0.9], [0.66, 0.34, 0.7]]) F.star(w * x, h * y, [0.85, 0.9, 1], s, 4.6, { spike: Math.round(42 * s), halo: 0.2 });
    F.each((i, j, r, g, b) => { const x = i / w, y = j / h; if (y < 0.4 || y > 0.6) return null; const c = max(0, turb(x * 5 + 3, y * 34, 5) - 0.5) * 3 * exp(-(((y - 0.5) / 0.05) ** 2)); return [mix(r, 0.36, c), mix(g, 0.15, c), mix(b, 0.25, c)]; });
    art(p, F.canvas(), W, Hh, 0, -0.1, -17);
    ridge(p, -15.5, -1.0, 1.0, 0x6a4a6e, 0x57405f, 9, 14);
    const peak = (x, z) => { const a = 3.9 * exp(-(pow(abs(x - 2.6) / 2.3, 1.45) + pow(abs(z + 5.5) / 2.6, 2))), b = 2.0 * exp(-(pow(abs(x - 5.2) / 1.7, 1.6) + pow(abs(z + 4.0) / 2.4, 2))), c = 1.5 * exp(-(pow(abs(x - 0.2) / 1.3, 1.7) + pow(abs(z + 6.6) / 1.8, 2))); return a + b + c; };
    const shore = z => -1.0 + 1.5 * sin(z * 0.34 + 0.7) + 0.5 * sin(z * 0.9) + (z < -3 ? (-3 - z) * 0.12 : 0);
    const h3 = (x, z) => { const s = x - shore(z), m = peak(x, z), base = s < 0 ? max(-0.7, s * 0.34) : min(0.55, s * 0.17), rough = m > 0.25 ? (abs(fbm(x * 1.5 + 2, z * 1.5)) * 1.1 + fbm(x * 4, z * 4) * 0.34 - 0.2) * min(1, (m - 0.25) * 1.2) : 0; return base + 0.07 * fbm(x * 1.6, z * 1.6) * cl(s + 0.4) + (s > -0.3 ? (m + rough) * cl((s + 0.3) / 1.2) : 0); };
    const C = v => new THREE.Color(v);
    land(p, { w: 26, d: 32, n: 520, h: h3, base: -4, layers: [0x7a5a48, 0x6a4c40], color: (x, z, y, sl) => {
      const rock = C(0x7d6a68).lerp(C(0x4f434c), cl(0.5 + 1.8 * fbm(x * 2.4, y * 3.4))).lerp(C(0xa5877a), cl(fbm(x * 0.9 + 4, y * 5) * 2)), green = C(0x4f6a3c).lerp(C(0x83924a), cl(0.5 + 1.7 * fbm(x * 0.8, z * 0.8))), sand = C(0xd9b98c).lerp(C(0xc4a075), cl(0.5 + 2 * fbm(x * 3, z * 3))), s = x - shore(z);
      if (y < 0.05) return sand.lerp(C(0x7d6a58), cl(-y * 4));
      let c = s < 0.9 + 0.5 * fbm(x * 2, z * 2) ? sand : sand.lerp(green, cl((s - 0.9) * 2)); c = c.lerp(rock, cl((sl - 0.62) * 2.2 + (y - 1.5) * 0.8)); return c; },
      water: (x, z) => x < shore(z) + 0.6 ? 0 : -9, wcolor: (x, z, dep) => C(0x2b4a72).lerp(C(0x6f6a8e), cl(0.5 + 1.6 * fbm(x * 0.5, z * 3.2))).lerp(C(0xf29a68), cl(exp(-(((x + 2.6 + 0.25 * sin(z * 5)) / 1.3) ** 2)) * cl(0.35 + 3 * fbm(x * 1.2, z * 5.5)) * 0.9)).lerp(C(0x9fc0cc), cl(1 - dep * 7) * 0.7) });
    for (let k = 0; k < 2; k++) tube(p, N(90, i => { const z = -9 + i * 0.19; return [shore(z) - 0.04 - k * 0.34 - 0.09 * sin(z * 3.1 + k), 0.015, z]; }), 0.016 - k * 0.008, matte(0xf3d9cf), { n: 300 });
    for (const [x, z, s] of [[-2.2, 2.6, 0.32], [-1.7, 2.9, 0.18], [-0.4, 0.2, 0.22], [-3.9, -1.5, 0.55], [-4.4, -1.2, 0.3], [2.4, 3.6, 0.34], [4.3, 2.3, 0.45], [1.0, -2.0, 0.3], [3.0, -2.4, 0.42]]) { boulder(p, x, h3(x, z) < 0 ? 0 : h3(x, z), z, s, 0x66545a); }
    for (let i = 0; i < 160; i++) { const x = -1 + seed(i + 31) * 6, z = -2 + seed(i + 32) * 8, y = h3(x, z); if (y > 0.02) pebble(p, x, y, z, 0.02 + 0.06 * seed(i + 33) ** 3, 0x8c7468); }
    grass(p, [-1, 7.5, -3.5, 7], { n: 7000, h: h3, size: 0.2, cols: [0x5f7a3a, 0x7d8c42, 0x93964a, 0x4d6a34], skip: (x, z) => x - shore(z) < 1.2 + 0.7 * fbm(x * 2, z * 2) || h3(x, z) > 1.5 });
    grass(p, [1.2, 6, 1.6, 6], { n: 900, h: h3, size: 0.42, cols: [0x7d7f3a, 0xa09048, 0x66702f], skip: (x, z) => x - shore(z) < 1.4 || fbm(x * 1.4, z * 1.4) < 0.02 });
    for (const [x, z, s] of [[4.9, -1.0, 1.15], [4.1, -1.7, 0.95], [5.6, 0.4, 1.35], [1.5, -3.2, 0.6], [2.0, -3.4, 0.75], [5.3, -2.4, 0.9], [4.4, -3.2, 0.7]]) tree(p, x, h3(x, z) - 0.08, z, s, 1);
    for (let i = 0; i < 70; i++) { const x = 0.8 + seed(i + 91) * 4.5, z = 0.5 + seed(i + 92) * 5; if (x - shore(z) < 1.4) continue; const y = h3(x, z); line(p, [x, y, z], [x, y + 0.14, z], matte(0x66782f), 0.008); ball(p, x, y + 0.16, z, 0.035, 0.028, 0.035, matte([0xf4e6c8, 0xe88aa0, 0xf2c94e][i % 3])); }
    const bird = (x, y, z, s) => { for (const k of [-1, 1]) tube(p, [[x, y, z], [x + k * 0.16 * s, y + 0.09 * s, z], [x + k * 0.34 * s, y + 0.03 * s, z]], 0.018 * s, matte(0x2a2230)); };
    bird(-2.6, 3.3, -6, 1); bird(-1.9, 3.7, -6, 0.75); bird(-3.3, 3.6, -6, 0.6);
    return { nebula: [-0.9, 2.3, -15], mountain: [2.6, 3.3, -5.5], sea: [-3.0, 0.05, 0.5], beach: [shore(2) + 0.45, 0.1, 2], grass: [3.0, h3(3, 2.6) + 0.2, 2.6], rock: [-2.2, 0.3, 2.6] }; } },

  'i1Kit': one(p => { table(p, 10.4, 5.0); const t = specTube(p, -2.6, -0.7); scope(p, 0.9, 2.2, 0.3, 0.28); const g = grp(p, 3.7, 0, -0.9); box(g, 1.4, 0.2, 1.4, matte(0xb97f45), 0, 0.1, 0, 0.05); bulbBig(g, 0, 0, 1.35).position.y = 0.2; lead(p, [[3.4, 0.45, -0.6], [3.0, 0.06, 0.4], [3.4, 0.06, 1.6], [5.0, 0.06, 1.7]], 0x23282e); lead(p, [[-3.15, 0.3, 0.05], [-3.9, 0.06, 0.8], [-4.6, 0.06, 1.5], [-5.0, 0.06, 1.2]], 0x23282e); return { tube: t.tube, power: t.power, scope: [0.9, 2.5, 0.3], eye: [2.4, 2.2, -0.13], slit: [-0.3, 2.2, 0.65], bulb: [3.7, 1.8, -0.9] }; }, { view: [13, 8], look: [0, 1.5, 0], elev: 0.26, turn: -0.12, px: 150 }),
  'dischargeTube': one(p => { const t = specTube(p, 0, 0); return t; }, { view: [4.6, 5.2], look: [0, 1.7, 0], turn: -0.2, elev: 0.2, px: 220 }),
  'scope': one(p => { scope(p, 0, 1.5, 0, 0.5); return { slit: [-1.08, 1.5, 0.57], eye: [1.36, 1.5, -0.75], body: [0, 1.8, 0] }; }, { view: [6, 4.4], look: [0, 1.0, 0], turn: -0.1, elev: 0.32, px: 220 }),
  'bulbLit': one(p => { const g = grp(p, 0, 0, 0); box(g, 1.9, 0.24, 1.7, matte(0xb97f45), 0, 0.12, 0, 0.06); bulbBig(g, 0, 0, 1.7).position.y = 0.24; return { bulb: [0, 2.1, 0] }; }, { view: [9.5, 9], look: [0, 1.8, 0], turn: -0.2, elev: 0.24, px: 190 }),
  'gasBox': one(p => { gasBox(p, 0, 0); return { gas: [0, 1.2, 0.7], left: [-1.2, 1.15, 0], right: [1.2, 1.15, 0] }; }, { view: [5.6, 4.6], look: [0, 1.2, 0], turn: -0.3, elev: 0.24, px: 220 }),

  'solNebula': sky(4.4, 3.6, (F, W, Hh) => { bgStars(F, 450, 3, 0.7); M.nebula(F, W * 0.5, Hh * 0.5, W * 0.43, { k: 0.9, sq: 1.15, core: 0.12, sd: 1 }); return { cloud: [W * 0.5, Hh * 0.5] }; }),
  'solDisk': sky(4.4, 3.6, (F, W, Hh) => { bgStars(F, 450, 13, 0.6); M.diskPaint(F, W * 0.5, Hh * 0.52, W * 0.43, { squash: 0.42, star: 0.55 }); return { center: [W * 0.5, Hh * 0.52], edge: [W * 0.86, Hh * 0.52] }; }),
  'solGrains': sky(4.4, 3.6, (F, W, Hh) => { bgStars(F, 450, 23, 0.6); M.diskPaint(F, W * 0.5, Hh * 0.52, W * 0.43, { squash: 0.42, k: 0.55, gaps: [[0.36, 0.05], [0.62, 0.06], [0.88, 0.045]], star: 1 }); spaceRocks(F, W * 0.5, Hh * 0.52, W * 0.42, 0.42, 210); return { sun: [W * 0.5, Hh * 0.52], grain: [W * 0.78, Hh * 0.6] }; }),
  'solSystem': flat(p => {
    const F = field(4.4 * 230, 3.6 * 230), W = F.W, Hh = F.H, cx = W * 0.5, cy = Hh * 0.5; bgStars(F, 450, 33, 0.6);
    const orb = [0.14, 0.2, 0.26, 0.33, 0.47, 0.62, 0.77, 0.92], sz = [0.035, 0.052, 0.055, 0.042, 0.15, 0.125, 0.092, 0.09], ang = [2.6, 0.6, 3.9, 5.6, 2.2, 0.35, 4.3, 5.75];
    for (const r of orb) for (let i = 0; i < 1400; i++) { const a = i / 1400 * 6.283; F.add(cx + r * W * 0.5 * cos(a), cy + r * W * 0.5 * sin(a) * 0.52, [0.5, 0.6, 0.8], 0.16, 0.8); }
    F.star(cx, cy, [1, 0.8, 0.4], 2.4, 16, { halo: 0.3, white: 0.6 });
    art(p, F.canvas(), 4.4, 3.6, 0, 0, -3);
    const kinds = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'], at = { sun: [0, 0, 0] };
    kinds.forEach((k, i) => { const x = orb[i] * 2.2 * cos(ang[i]), y = -orb[i] * 2.2 * sin(ang[i]) * 0.52, g = M.globe(p, x, y, 0.3, sz[i] * (i === 5 ? 0.82 : 1), k, { emissive: 0.3, tilt: k === 'saturn' ? 0.42 : 0 }); if (k === 'saturn') { g.rotation.x = 0.45; M.ringsOf(g, sz[i] * 0.82, 'saturn'); } at[k] = [x, y, 0.3]; });
    return at; }, { view: [4.4, 3.6], bleed: true, px: 230 }),
  'planets': flat(p => {
    const R = [0.383, 0.949, 1, 0.532, 11.21, 9.45, 4.01, 3.88], k = 0.14, kinds = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'], X = [-6.05, -5.55, -4.9, -4.35, -2.35, 1.85, 5.65, 7.0], at = {};
    const F = field(16.4 * 130, 4.8 * 130); bgStars(F, 700, 41, 0.45); M.nebula(F, -40, F.H * 0.5, 10, { k: 0 }); for (let j = 0; j < F.H; j++) { const d = hypot(j - F.H / 2, 0) / F.H; for (let i = 0; i < 260; i++) { const r = hypot(i + 560, j - F.H / 2) - 620, e = r < 0 ? 1 : exp(-r / 34) * 0.55; if (e > 0.01) { const n = (j * F.W + i) * 3; F.a[n] += e * 1.1; F.a[n + 1] += e * 0.66; F.a[n + 2] += e * 0.22; } } }
    art(p, F.canvas(), 16.4, 4.8, 0, 0, -5);
    kinds.forEach((n, i) => { const r = R[i] * k, g = M.globe(p, X[i], 0, 0, r, n, { emissive: 0.1, tilt: n === 'saturn' ? 0.42 : n === 'uranus' ? 1.62 : 0.05 }); if (n === 'saturn') { g.rotation.x = 0.4; M.ringsOf(g, r, 'saturn'); } if (n === 'uranus') { g.rotation.x = 0.55; g.rotation.z = 1.42; M.ringsOf(g, r, 'uranus'); } at[n] = [X[i], 0, 0]; at[n + 'Low'] = [X[i], -max(r, 0.12) - 0.14, 0]; });
    at.sun = [-7.7, 0, 0]; return at; }, { view: [16.4, 4.8], bleed: true, px: 150 }),

  'birthProto': sky(4.0, 4.0, (F, W, Hh) => { bgStars(F, 450, 61, 0.6); M.nebula(F, W * 0.5, Hh * 0.5, W * 0.34, { k: 0.85, core: 0.7, sd: 2 }); M.diskPaint(F, W * 0.5, Hh * 0.5, W * 0.33, { squash: 0.28, k: 0.6, star: 0 }); U.starBall(F, W / 2, Hh / 2, W * 0.105, U.STAR.orange, 5); return { star: [W / 2, Hh / 2], cloud: [W * 0.22, Hh * 0.3] }; }),
  'birthStar': sky(4.0, 4.0, (F, W, Hh) => { bgStars(F, 450, 71, 0.6); U.starBall(F, W / 2, Hh / 2, W * 0.24, U.STAR.yellow, 8); F.star(W / 2, Hh / 2, [1, 0.95, 0.7], 0.5, 40, { halo: 0.25 }); return { star: [W / 2, Hh / 2] }; }),
  'supernova': sky(4.6, 4.0, (F, W, Hh) => { bgStars(F, 500, 81, 0.6); M.shellPaint(F, W / 2, Hh / 2, W * 0.45); return { center: [W / 2, Hh / 2], shell: [W * 0.82, Hh * 0.38] }; }),

  'shellSun': starShot(SUN_LAYERS, ['h', 'he', 'co']),
  'shellBig': starShot(BIG_LAYERS, ['h', 'he', 'c', 'ne', 'si', 'fe']),
  'starCore': one(p => { M.starCut(p, [[2.0, '#f2a94a'], [1.35, '#f7c764'], [0.72, '#fff2b0']], { glow: 0.95 }); return { core: [0.2, 0.05, 0.02] }; }, { elev: 0.28, turn: 0.72, view: [4.8, 4.8], look: [0, 0, 0], ground: 0, px: 200 }),

  'naCut': one(p => { table(p, 6.6, 4.2); filterPaper(p, 0, 0, 2.0); const s = 1.55; M.cutMetal(p, -0.95, 0.03, -0.15, 0.95, -1.05, 1); M.cutMetal(p, 0.85, 0.03, 0.3, 0.72, 0.9, -1); knifeTool(p, 0.55, 0.05, -1.25, -0.45); tweezers(p, [1.25, 0.34, 0.45], [0.8, 0.18, 0.6], { len: 2.2 }); return { cut: [-0.75, 0.55, 0.3], skin: [-1.45, 0.8, -0.2], knife: [-0.1, 0.2, -1.45] }; }, { view: [8, 6], look: [0, 0.6, 0], elev: 0.55, turn: -0.15, px: 200 }),
  'naWater': one(p => { table(p, 10.4, 5.4); basin(p, -2.7, -0.2, 0x86cbea, 0.4); fizz(p, -2.3, 1.06, 0.15, 3); pinkTrail(p, -2.7, -0.2, [[-0.75, -0.35, 0.3], [-0.45, -0.05, 0.3], [-0.12, 0.2, 0.26], [0.15, 0.32, 0.2]]); basin(p, 1.3, -0.5, 0xe8417f, 0.5); tweezers(p, [-0.5, 0.16, 1.9], [1, 0.02, 0.18], { len: 2.0 }); goggles(p, 3.8, 1.1, -0.5); return { metal: [-2.3, 1.15, 0.15], bubble: [-2.0, 1.55, 0.15], pink: [-3.4, 1.05, -0.55], water: [-3.2, 0.5, 1.2], red: [1.3, 0.6, 0.9], tweezers: [0.5, 0.2, 2.1], goggles: [3.8, 0.6, 1.1] }; }, { view: [11.4, 7], look: [0, 0.8, 0], elev: 0.62, turn: -0.1, px: 170 }),
  'alkaliJars': one(p => { table(p, 10.2, 3.6); const at = {}; [['li', -3.1], ['na', 0], ['k', 3.1]].forEach(([n, x], i) => { const j = oilJar(p, x, 0, 0, { color: [0xbfc2c4, 0xd9d6cf, 0xb9bcc8][i], k: i + 1 }); silver(j); if (n === 'li') floatLumps(j); at[n] = [x, n === 'li' ? 1.5 : 0.55, 0.4]; at[n + 'Low'] = [x, 0.02, 1.0]; }); return at; }, { view: [11, 5.6], look: [0, 1.2, 0], elev: 0.2, turn: 0, px: 180 }),
  'halogens': one(p => { table(p, 10.2, 3.6); M.flask(p, -3.1, 0, { gas: 0xa9cc14, gasOp: 0.85 }); M.flask(p, 0, 0, { gas: 0xa8320c, gasOp: 0.7 }); const br = lathe(p, [[0, 0.08], [0.82, 0.1], [0.96, 0.26], [0.99, 0.55], [0, 0.55]], new THREE.MeshPhysicalMaterial({ color: 0x7a1602, emissive: 0x2a0600, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.93 }), 0, 0, 0); br.renderOrder = 3; M.flask(p, 3.1, 0, { gas: 0x7a35b0, gasOp: 0.4 }); for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 0.72 * sqrt(seed(i + 2)), m = mesh(p, new THREE.OctahedronGeometry(0.1 + 0.11 * seed(i + 5), 0), metal(0x3a2f52, { roughness: 0.3, metalness: 0.7, flatShading: true }), 3.1 + r * cos(a), 0.17 + 0.3 * (1 - r) * seed(i + 8), r * sin(a)); m.rotation.set(seed(i) * 3, seed(i + 1) * 3, seed(i + 3) * 3); m.scale.y = 0.45; } return { cl: [-3.1, 1.1, 1.0], br: [0, 0.4, 1.0], i: [3.1, 0.3, 0.9] }; }, { view: [11, 5.8], look: [0, 1.5, 0], elev: 0.2, turn: 0, px: 180 }),
  'oilJar': one(p => { silver(oilJar(p, 0, 0, 0, { color: 0xc9ced3, k: 2 })); return { metal: [0, 0.5, 0.5], oil: [-0.55, 1.2, 0.5], lid: [0, 2.6, 0] }; }, { view: [3.6, 4.2], look: [0, 1.4, 0], elev: 0.24, turn: -0.2, px: 220 }),

  'condSaltWater': cond(true, solution(0x9fd4ee)),
  'condSugarSolid': cond(false, solidDish(g => { const s = grp(g, 0, 0.04, 0); sugarPile(s, 0, 0, -0.08); })),
  'condSugarWater': cond(false, solution(0x9fd4ee)),
  'i3Cond': cond(false, solidDish(g => powder(g, 0, 0.06, 0, 0.8, 0.42, 0xf6f6f2, 1100, 0.034))),

  'nacl': one(p => { const n = 4, at = {}, na = paint(0x8a52c4, { roughness: 0.24, clearcoat: 0.9 }), cl_ = paint(0x3fae49, { roughness: 0.24, clearcoat: 0.9 }); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const sodium = (i + j + k) % 2 === 1, q = [i - 1.5, j - 1.5 + 2.2, k - 1.5]; M.sph(p, q, sodium ? 0.36 : 0.64, sodium ? na : cl_, 40); } at.na = [-0.5, 3.7, 1.5]; at.cl = [-1.5, 3.7, 1.5]; return at; }, { view: [7.4, 7.4], look: [0, 2.2, 0], elev: 0.46, turn: -0.5, px: 190, ground: 0.12 }),

  'molH2': molecule([['H', [-0.37, 0, 0], 'h1'], ['H', [0.37, 0, 0], 'h2']]),
  'molO2': molecule([['O', [-0.605, 0, 0], 'o1'], ['O', [0.605, 0, 0], 'o2']]),
  'molN2': molecule([['N', [-0.55, 0, 0], 'n1'], ['N', [0.55, 0, 0], 'n2']]),
  'molH2O': molecule(water),
  'molCH4': molecule(methane, { elev: 0.24, turn: 0.12 }),
  'molCO2': molecule([['C', [0, 0, 0], 'c'], ['O', [-1.16, 0, 0], 'o1'], ['O', [1.16, 0, 0], 'o2']]),
  'molNH3': molecule(ammonia, { elev: 0.3, turn: 0.2 }),

  'silTetra': one(p => { const t = M.tetraAt(0, M.TH / 4, 0, 0.35, 1); M.silicate(p, [t], { ro: 0.19, rs: 0.14, opacity: 0.3, bonds: true }); return { o1: t[0], o2: t[1], o3: t[2], o4: t[3], si: [0, M.TH / 4, 0] }; }, { view: [2.3, 2.0], look: [0, 0.42, 0], elev: 0.3, turn: -0.16, px: 420, ground: 0.14 }),
  'silIso': sil(isoT, {}, { view: [7.2, 6] }),
  'silSingle': sil(singleT, sharedAt, { view: [9, 5] }),
  'silDouble': sil(doubleT, sharedAt, { view: [9, 6] }),
  'silSheet': sil(sheetT, {}, { view: [9.6, 7.6], elev: 0.98, turn: -0.2 }),
  'silFrame': one(p => { const f = M.framework(), g = grp(p, 0, 2.2, 0); g.rotation.y = 0.32; M.silicate(g, f.tets, { ro: 0.14, rs: 0.1, opacity: 0.55 }); return {}; }, { view: [7.6, 7], look: [0, 2.2, 0], elev: 0.3, turn: 0, px: 190, ground: 0 }),

  'minOlivine': mineral(p => { olivine(p, -0.2, 0, 0, 1.55); olivine(p, 1.75, 0, 0.9, 0.55); return { c: [-0.2, 1.1, 1] }; }),
  'minPyroxene': mineral(p => { pyroxene(p, -0.35, 0, 0, 1.55, { turn: 0.3 }); pyroxene(p, 1.25, 0, 0.75, 0.85, { turn: -0.2, sd: 7 }); return { c: [-0.35, 1.3, 0.9] }; }),
  'minAmphibole': mineral(p => { amphibole(p, 0.05, 0.48, -0.35, 1.3, { len: 2.9, turn: 0.22, sd: 2 }); amphibole(p, 0.5, 0.3, 1.0, 0.75, { len: 2.9, turn: -0.3, sd: 8 }); return { c: [0.05, 0.9, -0.1] }; }),
  'minBiotite': mineral(p => { const g = grp(p, -0.1, 0, 0); g.scale.setScalar(1.6); const b = biotite(g, 0, 0, 0, 1); const flake = grp(p, 1.75, 0, 1.0); flake.scale.setScalar(0.62); const q = biotite(flake, 0, 0, 0, 1); flake.scale.y = 0.22; return { c: [-0.1, 0.6, 1.2], flake: [1.75, 0.15, 1.0] }; }),
  'minFeldspar': mineral(p => { feldspar(p, -0.15, 0, 0, 2.0, { turn: 0.35 }); return { c: [-0.15, 1.3, 1.1] }; }),
  'minQuartz': mineral(p => { const E = new THREE.Euler(), top = [0, 0, 0]; [[0, 0, 0, 0.04, 2.3, 0.5, 0.2, 2], [0.55, 0.1, -0.05, -0.55, 1.7, 0.38, 0.5, 4], [-0.55, 0.15, 0.04, 0.6, 1.5, 0.36, 0, 6], [0.1, 0.55, 0.6, -0.12, 1.3, 0.34, 0.9, 9], [-0.25, -0.4, -0.45, 0.25, 1.6, 0.34, 0.4, 11]].forEach(([x, z, lean, tilt, h, r, turn, sd], i) => { const up = new THREE.Vector3(0, 1, 0).applyEuler(E.set(lean, turn, tilt, 'YXZ')), c = [x + up.x * h / 2 * 0.9, 0.3 + up.y * h / 2 * 0.9, z + up.z * h / 2 * 0.9]; const q = quartz(p, ...c, 1, { h, r, lean, tilt, turn, sd, clear: 0.7 }); q.updateMatrixWorld(true); q.position.y -= new THREE.Box3().setFromObject(q).min.y - 0.2; if (!i) top.splice(0, 3, q.position.x + up.x * h * 0.3, q.position.y + up.y * h * 0.3, q.position.z + 0.45); }); M.metalLump(p, 0, 0.16, 0.05, 1.35, 0.34, 1.05, 0xb3a999, 7, { roughness: 0.95, metalness: 0, flatShading: true }); for (let i = 0; i < 40; i++) pebble(p, (seed(i + 4) - 0.5) * 2.6, 0.18 + 0.1 * seed(i), (seed(i + 8) - 0.5) * 1.9, 0.07 + 0.1 * seed(i + 2), 0xa89d8d); return { c: top }; }),

  'peptide': one(p => { const pts = N(10, i => [-3.6 + i * 0.8, 0.9 + 0.38 * sin(i * 1.25), 0.25 * cos(i * 1.25)]); chainPts(p, pts, order1.slice(0, 10).map(i => bead[i]), 0.3); const at = { bead: pts[0], bond: [0, 1, 2].map(k => (pts[2][k] + pts[3][k]) / 2), end: pts[9] }; N(9, i => [-3.2 + i * 0.8, i % 2 ? 2.85 : 2.15]).forEach(([x, y], i) => { const g = grp(p, x, y, 0); g.scale.setScalar(0.62); atomBall(g, 0, 0, 0, 'O'); for (const k of [-1, 1]) { const q = [k * 0.5, -0.38, 0]; atomBall(g, ...q, 'H'); M.stick(g, [0, 0, 0], q, 0.1, paint(0xb9bfc6)); } at['water' + (i + 1)] = [x, y, 0]; }); return at; }, { view: [9.4, 4.8], look: [0, 1.6, 0], elev: 0.14, turn: 0, ground: 0.12, px: 180 }),
  'proteinA': protein(folded1, order1),
  'proteinB': protein(folded2, order2),

  'dna': one(p => { const at = M.dna(p, SEQ); const o = {}; at.forEach((q, i) => { const mid = (a, b) => a.map((v, k) => (v + b[k]) / 2); o['b' + (i + 1)] = mid(q.a, q.m); o['c' + (i + 1)] = mid(q.z, q.m); }); o.top = [0, 8.3, 0]; o.minor = [1.25 * sin(3.5 * PI / 5 + M.GROOVE / 2), 0.3 + 3.5 * 0.42, 1.25 * cos(3.5 * PI / 5 + M.GROOVE / 2)]; return o; }, { view: [5.4, 11], look: [0, 4.3, 0], elev: 0.1, turn: 0, px: 160, ground: 0 }),
  'rna': one(p => { const at = M.rna(p, 'AUGCCGUAGC', { r: 1.0 }); const o = {}; at.forEach((q, i) => { o['b' + (i + 1)] = q.a.map((v, k) => (v + q.m[k]) / 2); o['s' + (i + 1)] = q.a; }); return o; }, { view: [5.4, 6], look: [0, 2.3, 0], elev: 0.14, turn: 0, px: 160, ground: 0.14 }),
  'nucleotide': flat(p => { const g = grp(p, 0, 0, 0); const ph = [-2.0, 0.65, 0], su = [-0.1, -0.15, 0], ba = [1.95, 0.45, 0]; M.stick(g, ph, su, 0.11, paint(0xb9bfc6)); M.stick(g, su, ba, 0.11, paint(0xb9bfc6)); M.sph(g, ph, 0.62, paint(0xf2a12e, { roughness: 0.25, clearcoat: 0.9 })); M.slab(g, M.ngon(5, 0.82), 0.4, paint(0xe9e2cf, { roughness: 0.35 }), ...su); M.slab(g, [[-0.75, -0.55], [0.75, -0.55], [0.75, 0.55], [-0.75, 0.55]], 0.4, paint(0x2f6fd0, { roughness: 0.3 }), ...ba); return { phosphate: ph, sugar: su, base: ba }; }, { view: [6, 3.2], elev: 0.24, turn: -0.24, px: 220 }),
  'i4Dna': one(paperDna, { view: [11, 8.4], look: [0, 0, 0.1], elev: 1.12, turn: -0.08, px: 170, ground: 0.2 }),

  'matCopper': one(p => { copperCoil(p, -0.1, 0, 0); const w = metal(0xc8763a, { roughness: 0.28 }); for (let i = 0; i < 3; i++) tube(p, [[-1.6, 0.09, 1.1 + i * 0.22], [0, 0.09, 1.25 + i * 0.22], [1.8, 0.09, 0.95 + i * 0.3]], 0.08, w); return { c: [0, 0.8, 0.3] }; }, { view: [5.6, 4.4], look: [0, 0.6, 0.3], elev: 0.5, turn: -0.3, px: 220 }),
  'matGlass': one(p => { const m = () => new THREE.MeshPhysicalMaterial({ color: 0xa9d9e4, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.5, depthWrite: false }); for (const [a, b] of [[[-2.1, 0.14, -0.5], [2.1, 0.14, 0.1]], [[-2.0, 0.14, 0.05], [2.1, 0.14, 0.7]], [[-1.7, 0.39, -0.55], [1.5, 0.39, 0.85]]]) { const d = V3(b).sub(V3(a)), L2 = d.length(), g = grp(p, ...V3(a).add(V3(b)).multiplyScalar(0.5).toArray()); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); const o = lathe(g, [[0.001, -L2 / 2], [0.09, -L2 / 2 + 0.01], [0.13, -L2 / 2 + 0.07], [0.135, -L2 / 2 + 0.14], [0.135, L2 / 2 - 0.14], [0.13, L2 / 2 - 0.07], [0.09, L2 / 2 - 0.01], [0.001, L2 / 2]], m(), 0, 0, 0, 40); o.userData.noShadow = false; for (const [r2, th] of [[0.128, 0.5], [0.12, -1.1]]) cyl(g, 0.012, 0.012, L2 - 0.3, paint(0xffffff, { emissive: 0x777777 }), r2 * cos(th), 0, r2 * sin(th), 8); for (const e of [-1, 1]) torus(g, 0.115, 0.016, paint(0x5fa3b8), 0, e * (L2 / 2 - 0.06), 0).rotation.x = H; } return { c: [0, 0.5, 0.2] }; }, { view: [5.6, 4.4], look: [0, 0.3, 0.1], elev: 0.55, turn: -0.2, px: 220 }),
  'matSilicon': one(p => { const si = o => metal(0x8b93a3, { roughness: 0.22, metalness: 0.92, ...o }); const g = grp(p, -0.1, 0.62, -0.5); g.rotation.z = H; lathe(g, [[0.001, -1.75], [0.1, -1.7], [0.38, -1.42], [0.6, -1.12], [0.62, -1.02], [0.6, -0.95], [0.615, -0.5], [0.605, 0], [0.62, 0.55], [0.605, 1.0], [0.62, 1.3], [0.56, 1.42], [0.001, 1.43]], si(), 0, 0, 0, 72); for (let i = 0; i < 9; i++) torus(g, 0.617, 0.006, si({ roughness: 0.5 }), 0, -0.85 + i * 0.25, 0).rotation.x = H; const e = cyl(g, 0.54, 0.54, 0.01, si({ roughness: 0.06 }), 0, 1.437, 0, 72); for (const [x, z, y] of [[-0.75, 0.85, 0.04], [0.75, 0.95, 0.04]]) { cyl(p, 0.72, 0.72, 0.05, si({ roughness: 0.07, color: new THREE.Color(0x7f8aa6) }), x, y, z, 96); torus(p, 0.72, 0.012, si({ roughness: 0.3 }), x, y + 0.02, z).rotation.x = H; } M.metalLump(p, 1.95, 0.3, 0.1, 0.45, 0.34, 0.4, 0x7b8494, 4, { roughness: 0.25, metalness: 0.9, flatShading: true }); return { lump: [0, 1.2, -0.5], wafer: [-0.75, 0.1, 0.9] }; }, { view: [6, 4.4], look: [0.2, 0.5, 0.1], elev: 0.48, turn: -0.3, px: 220 }),

  'useSolar': one(p => { solar(p, 0, 0, 1); return { panel: [0, 1.5, 0.1] }; }, { view: [6.4, 4.8], look: [0, 1.2, 0], elev: 0.36, turn: -0.4, px: 200 }),
  'useLed': one(p => { led(p, -1.15, -0.1, 0xe8322a, 0.92); led(p, 1.15, 0.15, 0x2fb55a, 0.92); return { led: [-1.15, 2.6, -0.1], legs: [-1.15, 0.7, -0.1] }; }, { view: [6.4, 5.4], look: [0, 1.9, 0], elev: 0.16, turn: -0.2, px: 200, ground: 0.14 }),
  'useDiode': one(p => { diode(p, 0, 0, 0, 1); return { body: [-0.2, 1.2, 0], band: [0.55, 1.2, 0], lead: [-1.5, 0.75, 0] }; }, { view: [5.4, 3.2], look: [0, 0.6, 0], elev: 0.34, turn: -0.35, px: 240 }),
  'useChip': one(p => { chip(p, 0, 0, 0, 1); return { chip: [0, 0.55, 0], wire: [1.6, 0.2, 0.6] }; }, { view: [6, 4.6], look: [0, 0.2, 0], elev: 0.72, turn: -0.4, px: 220 }),
  'sandChip': one(p => { const g = grp(p, -1.9, 0, -0.3); porcelain(g, 0, 0, 0, 1.45); powder(g, 0, 0.12, 0, 1.0, 0.75, 0xe4d3ac, 2600, 0.045); quartz(p, -2.6, 0.55, 1.45, 0.75, { h: 1.5, r: 0.42, tilt: H - 0.12, turn: 0.7, clear: 0.7 }); chip(p, 1.65, 0, 0.3, 0.78); return { sand: [-1.9, 0.85, -0.3], quartz: [-2.6, 0.6, 1.6], chip: [1.65, 0.45, 0.3] }; }, { view: [9, 6], look: [0, 0.4, 0.2], elev: 0.58, turn: -0.2, px: 180 }),

  'rubberGlove': one(p => { glove(p, 0, 0, 0, 1, 0xe0607c); return { glove: [0, 1.6, 0.2] }; }, { view: [3.6, 4.0], look: [0.1, 1.45, 0], elev: 0.14, turn: -0.15, px: 200 }),
  'wetPlug': one(p => wetPlug(p), { view: [9.2, 7.2], look: [-0.3, 2.0, 0], elev: 0.2, turn: -0.12, px: 200 }),
  'lampDay': one(p => streetLamp(p, false), { view: [6.4, 7.6], look: [0, 2.2, 0], elev: 0.2, turn: -0.1, px: 190 }),
  'lampNight': one(p => streetLamp(p, true), { view: [6.4, 7.6], look: [0, 2.2, 0], elev: 0.2, turn: -0.1, px: 190 }),
  'person': one(p => { child(p, 0, 0, { turn: 0, shirt: 0x2f6b4a, hands: [[-0.62, 1.05, 0.05], [0.62, 1.05, 0.05]] }); return { head: [0, 2.2, 0.45], chest: [0.05, 1.55, 0.35], arm: [0.56, 1.2, 0.1], leg: [-0.2, 0.6, 0.15] }; }, { view: [2.8, 3.4], look: [0, 1.4, 0], elev: 0.1, turn: -0.12, px: 260 }),
  'telescope': one(p => { telescope(p, 0, 0, 0, { turn: 0 }); return { eye: [0, 1.6, 0.4] }; }, { view: [5, 5], look: [0, 1.5, 0], elev: 0.2, turn: -0.3, px: 200 }),
  'condMetal': cond(true, solidDish(g => { box(g, 1.1, 0.34, 0.62, metal(0xaab0b6, { roughness: 0.35, metalness: 0.75 }), 0, 0.23, -0.02, 0.06); })),
  'steamPlate': { bleed: true, elev: 0.62, turn: 0, px: 190, view: [8.8, 5.2], look: [0, 0.5, -0.2], ground: 0, build: p => {
    box(p, 16, 0.3, 9, matte(0x9a6233, { roughness: 0.65 }), 0, -0.15, -0.2, 0.05);
    for (let i = 0; i < 9; i++) tube(p, N(20, k => [-7 + k * 0.75, 0.006, -3.4 + i * 0.82 + 0.06 * sin(k * 0.8 + i * 2.3)]), 0.01, matte(0x6e4222));
    plate(p, -0.35, 0.12, 0.45, 0.09, plateTex(1)); plate(p, 2.65, 0.07, -0.75, -0.24, plateTex(2));
    const stack = grp(p, -3.2, 0, -0.9); stack.rotation.y = 0.28; for (let i = 0; i < 5; i++) box(stack, 1.9, 0.09, 1.35, matte([0xc9b58a, 0xe4d6b0][i % 2]), 0.05 * (i % 2), 0.05 + i * 0.1, 0, 0.02);
    const mg = grp(p, 0.55, 0.62, 1.15); mg.rotation.set(0, -0.5, 0); torus(mg, 0.68, 0.085, metal(0xd9b25a, { roughness: 0.25 })).rotation.x = H; const lens = cyl(mg, 0.66, 0.66, 0.05, glass(0xcfeaf5, 0.22), 0, 0, 0, 64); lens.renderOrder = 5; M.stick(mg, [0.66, 0, 0.2], [1.85, -0.3, 0.75], 0.11, matte(0x4a2a18)); M.stick(mg, [0.62, 0, 0.18], [0.9, -0.07, 0.31], 0.13, metal(0xd9b25a));
    deskLamp(p, -3.5, 0.9, { to: [1, -0.25], c: 0x2f6b4a, on: true });
    const paper = grp(p, 3.2, 0.02, 1.35); paper.rotation.y = -0.3; box(paper, 2.1, 0.03, 1.5, matte(0xf2ead2), 0, 0, 0, 0.005); for (let i = 0; i < 9; i++) tube(paper, N(14, k => [-0.85 + k * 0.125, 0.025, -0.55 + i * 0.14 + 0.012 * sin(k * 3 + i)]), 0.007, matte(0x5a4a3a));
    M.stick(p, [2.0, 0.09, 1.95], [3.6, 0.09, 1.55], 0.05, paint(0x23282e)); M.stick(p, [1.75, 0.09, 2.01], [2.0, 0.09, 1.95], 0.03, metal(0xd9b25a));
    const lamp = new THREE.PointLight(0xffc47a, 9, 9, 1.4); lamp.position.set(-2.6, 2.0, 0.6); p.add(lamp);
    return { plate: [-0.35, 0.2, 0.45], lens: [0.55, 0.65, 1.15], lamp: [-3.2, 1.8, 0.9] }; } },
};
