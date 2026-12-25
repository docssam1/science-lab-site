// 5-2 1단원 「혼합물의 분리」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-water.js';
import * as K from './parts-gas.js';
import * as S from './parts-s52-u01.js';
import { child, land, tree } from './parts-land.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh, can } = P;
const { beaker, pool, seed, ball, hotplate, steam, bubbles } = A;
const { N, tr, od, hush, stand, funnel, vessel } = K;
const { put, heap, spread, mix, plate, bowl, sieve, sepFunnel, dropper, paper, evapDish, tiltWater, stream, magnet } = S;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: 0, px: 220, view: [6, 6], look: [0, 1.4, 0], ground: 0.2, ...o, build });
const pile = (kind, R, h, n, o = {}) => one(p => { heap(p, kind, 0, 0, 0, R, h, n); return { top: [0, h, 0], side: [R * 0.7, h * 0.35, R * 0.4] }; }, { elev: 0.5, view: [5, 4], look: [0, 0.4, 0], ...o });
const onPlate = (kind, n, R = 0.95, h = 0.55) => one(p => { plate(p, 0, 0, 1.5); heap(p, kind, 0, 0.03, 0, R, h, n, { core: false }); return { top: [0, h, 0], side: [R * 0.7, h * 0.4, R * 0.5] }; }, { elev: 0.55, view: [4.4, 3.4], look: [0, 0.3, 0] });

// 흰 실험복과 보안경을 쓴 선생님
const adult = (p, x, z, turn) => { const coat = 0xf4f2ea, g = child(p, x, z, { turn, shirt: coat, hair: 0x2e241e, hip: [0, 1.75, 0], chest: [0, 2.82, 0], head: [0, 3.55, 0.04], hands: [[-0.5, 1.95, 0.25], [0.52, 2.05, 0.45]], feet: [[-0.22, 0.08, 0.02], [0.22, 0.08, 0.02]] });
  tube(g, [[0, 1.75, 0], [0, 2.3, 0], [0, 2.82, 0]], 0.36, matte(coat)); lathe(g, [[0, 1.02], [0.47, 1.02], [0.36, 1.9], [0, 1.9]], matte(coat), 0, 0, 0, 40); line(g, [0, 1.05, 0.47], [0, 2.3, 0.37], matte(0xd5d1c4), 0.012); for (const q of [-1, 1]) line(g, [0.2 * q, 3.08, 0.27], [0, 2.55, 0.37], matte(0x2f6b4a), 0.035); N(3, i => ball(g, 0.08, 1.45 + i * 0.34, 0.45 - i * 0.025, 0.035, 0.035, 0.02, matte(0x8a8578)));
  g.children.filter(c => c.isGroup).forEach(h => h.scale.setScalar(0.86)); od(box(g, 0.5, 0.17, 0.05, tr(0xbfe4f2, 0.5), 0, 3.55, 0.385, 0.025), 4); for (const y of [3.47, 3.635]) line(g, [-0.25, y, 0.405], [0.25, y, 0.405], paint(0x5d7f99), 0.012); for (const q of [-1, 1]) { line(g, [0.25 * q, 3.47, 0.405], [0.25 * q, 3.635, 0.405], paint(0x5d7f99), 0.012); line(g, [0.25 * q, 3.55, 0.4], [0.36 * q, 3.57, -0.02], paint(0x5d7f99), 0.016); } return g; };

// 김밥 한 조각: 눕힌 둥근 모양에 속 재료
const slice = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); cyl(g, 1, 1, 0.55, matte(0x232b22), 0, 0.275, 0); cyl(g, 0.91, 0.91, 0.56, matte(0xf7f4ea), 0, 0.29, 0);
  put(g, 'salt', N(170, i => { const a = i * 2.4, k = 0.86 * sqrt((i + 0.5) / 170); return [k * cos(a), 0.57, k * sin(a)]; }), { k: 1.3 });
  const fill = (w, d, c, fx, fz, r = 0) => { const m = box(g, w, 0.1, d, paint(c, { roughness: 0.6 }), fx, 0.62, fz, 0.04); m.rotation.y = r; };
  fill(0.38, 0.38, 0xf5c531, -0.22, -0.18, 0.2); fill(0.34, 0.34, 0xe8772e, 0.24, -0.2, -0.3); fill(0.46, 0.3, 0x3f7d35, -0.18, 0.24, 0.5); fill(0.3, 0.36, 0xd9847a, 0.26, 0.2, 0.15); fill(0.2, 0.2, 0x8a5a33, 0.02, 0.01, 0.6); return g; };
// 분리 도구: 거름 장치
const filterRig = (p, { pour = true, level = 0.9, residue = true } = {}) => {
  stand(p, -2.6, -0.4, { h: 5.6, ringY: 3.55, rx: 2.6, rr: 0.55 }); const f = funnel(p, 0, 3.0, -0.4); paper(f, { residue: pour || residue });
  const b = beaker(p, -0.8, 0, -0.4, { r: 0.92, h: 2.45, marks: false, spout: false }); pool(b, 0.87, 0.07, level, { color: 0x9fd3ea, top: 0xd5eef8, opacity: 0.6 });
  if (pour) { const x = 1.62, y = 4.85, z = -0.4, ang = 1.12, r = 0.72, h = 1.75; const g = grp(p, x, y, z); g.rotation.z = ang; beaker(g, 0, 0, 0, { r, h, marks: false, spout: false }); tiltWater(p, x, y, z, { r, h, ang, level: 4.98, color: 0xb59a72, opacity: 0.82 });
    line(p, [-0.14, 6.35, -0.4], [-0.45, 3.62, -0.4], tr(0x9cc7d6, 0.92), 0.055); stream(p, [[-0.22, 5.0, -0.4], [-0.3, 4.9, -0.4], [-0.38, 4.3, -0.4], [-0.43, 3.8, -0.4]], 0.07, 0xb59a72); od(lathe(f, [[0, 0.3], [0.36, 0.55], [0, 0.55]], tr(0xb59a72, 0.85)), 4); }
  od(ball(p, 0.02, 1.9, -0.4, 0.05, 0.09, 0.05, tr(0x9fd3ea, 0.95)), 6);
  return { beakerPour: [2.0, 5.5, -0.4], rod: [-0.16, 6.1, -0.4], paper: [0.55, 3.95, -0.1], funnel: [-0.55, 3.5, 0], tip: [0.02, 2.3, -0.4], beaker: [-1.7, 1.3, 0.2], water: [-0.8, level * 0.6, 0.5], stand: [-2.6, 5.0, -0.4] }; };
const filterShot = o => one(p => filterRig(p, o), { elev: 0.14, view: [9, 8], look: [-0.3, 3.1, 0], px: 200 });
// 분별 깔때기 장치
const sepRig = (p, o, out = 0) => { stand(p, -2.5, -0.2, { h: 7.2, ringY: 4.9, rx: 2.5, rr: 0.72 }); sepFunnel(p, 0, 2.35, -0.2, o); const b = beaker(p, -0.55, 0, -0.2, { r: 0.85, h: 1.9, marks: false, spout: false }); if (out) pool(b, 0.8, 0.07, out);
  if (o.open && o.water) { stream(p, [[0, 2.42, -0.2], [0, 1.6, -0.2], [0, Math.max(0.1, out), -0.2]], 0.045, 0x55b4e6); }
  return { oil: [0.8, 5.25, 0], water: [0.55, 4.2, 0], tap: [0.42, 2.87, 0.3], cap: [0.25, 6.95, -0.2], beaker: [-1.3, 0.9, 0.3], line: [0.95, 2.35 + (o.water || 0.72), -0.2] }; };
const sepShot = (o, out) => one(p => sepRig(p, o, out), { elev: 0.14, view: [6.4, 8.4], look: [-0.5, 3.6, 0], px: 190 });
// 체 흔들기: 위에 체, 아래에 받는 그릇
const sieveShot = (gap, upper, lower, fall) => one(p => {
  const tray = bowl(p, 0, 0, 2.0, 0.8, 0xf1ece0); lower.forEach(([k, n, R, h], i) => heap(tray, k, 0, 0.08, 0, R, h, n, { core: i === 0, q: i * 40 }));
  const y = 2.55, s = sieve(p, 0, y, 0, { r: 1.75, h: 0.55, gap, handle: true }); upper.forEach(([k, n], i) => spread(s, k, 0, 0.05, 0, 1.45, n, { q: i * 50 }));
  if (fall) put(p, fall, N(fall === 'millet' || fall === 'sand' ? 60 : 16, i => { const a = i * 2.4, k = 1.1 * sqrt(seed(i + 3)); return [k * cos(a), 0.75 + 1.65 * seed(i + 8), k * sin(a)]; }), { q: 90 });
  return { sieve: [1.8, y + 0.4, 0.2], up: [-0.45, y + 0.3, 0.2], down: [0.5, 0.55, 0.9], tray: [-1.9, 0.7, 0.4] };
}, { elev: 0.62, view: [7, 7], look: [0, 1.6, 0], px: 200 });
const sieveOnly = gap => one(p => { sieve(p, 0, 0, 0, { r: 1.75, h: 0.55, gap, handle: true }); return { net: [0.4, 0.06, 0.4], rim: [1.3, 0.55, 1.2] }; }, { elev: 0.72, view: [6, 4.6], look: [0, 0.2, 0], px: 200 });
// 페트병을 거꾸로 세운 간이 정수기
const R = y => y < 0.55 ? 0.3 : y < 1.5 ? 0.3 + (y - 0.55) * 0.95 : 1.2;
const layer = (p, y0, y1, color, o = 1) => lathe(p, [[0, y0], ...N(9, i => { const y = y0 + (y1 - y0) * i / 8; return [R(y) - 0.05, y]; }), [0, y1]], matte(color, o < 1 ? { transparent: true, opacity: o } : {}), 0, 0, 0, 64);
const deck = (p, y, kind, n, q = 0, k = 1) => put(p, kind, N(n, i => { const a = i * 2.39996, f = sqrt((i + 0.5) / n) * (R(y) - 0.1); return [f * cos(a), y + 0.04 * seed(i + q), f * sin(a)]; }), { q, k });
const ringAt = (p, y0, y1, kind, n, q, k = 1) => put(p, kind, N(n, i => { const y = y0 + (y1 - y0) * seed(i + q), a = -1.5 + 3.0 * seed(i * 3 + q + 1), r = R(y) - 0.05; return [r * sin(a), y, r * cos(a)]; }), { q, k });
const purifier = (step, o = {}) => one(p => {
  const cup = beaker(p, 0, 0, 0, { r: 0.85, h: 2.3, marks: false, spout: false }); if (o.clean) pool(cup, 0.8, 0.07, 0.95, { color: 0xbfd9d2, top: 0xe1efe9, opacity: 0.62 });
  const g = grp(p, 0, 1.22, 0);
  vessel(g, [[0.32, 0], [0.32, 0.55], [0.75, 1.02], [1.2, 1.5], [1.2, 4.6]], { o: 0.14, lip: 0.05 });
  const cap = torus(g, 0.34, 0.07, paint(0x2f6b4a), 0, 0.06, 0); cap.rotation.x = H;
  lathe(g, [[0, -0.1], [0.34, -0.06], [0.37, 0.12], [0.34, 0.14], [0, 0.14]], matte(0xe9e4d6));
  if (step >= 2) { layer(g, 0.14, 1.45, 0xfbfaf6); N(110, i => { const y = 0.7 + 0.72 * seed(i), a = -1.4 + 2.8 * seed(i + 7); ball(g, R(y) * sin(a) * 0.93, y, R(y) * cos(a) * 0.93, 0.1, 0.085, 0.1, matte(0xffffff)); }); layer(g, 1.45, 2.1, 0x2b2824); ringAt(g, 1.52, 2.06, 'charcoal', 90, 11); deck(g, 2.1, 'charcoal', 60, 4); }
  if (step >= 3) { layer(g, 2.14, 2.85, 0xd3b47c); ringAt(g, 2.2, 2.8, 'sand', 420, 21); deck(g, 2.86, 'sand', 500, 7); }
  if (step >= 4) { layer(g, 2.86, 3.55, 0x948c7e); ringAt(g, 2.95, 3.55, 'gravel', 70, 31, 0.75); deck(g, 3.55, 'gravel', 48, 9, 0.75); }
  if (o.pour) { od(cyl(g, 1.14, 1.14, 0.5, tr(0x8a6a42, 0.82), 0, 3.98, 0), 2); od(cyl(g, 1.14, 1.14, 0.012, tr(0xa8875c, 0.9), 0, 4.23, 0), 3); od(ball(p, 0, 1.03, 0, 0.07, 0.11, 0.07, tr(0x8fc3dc, 0.95)), 6); }
  return { gravel: [0.7, 4.42, 1.0], sand: [0.7, 3.72, 1.0], charcoal: [0.6, 3.0, 0.9], cotton: [0.3, 2.45, 0.6], gauze: [0.34, 1.22, 0.2], dirty: [0.7, 5.2, 0.9], clean: [0.4, 0.55, 0.8], cup: [-0.82, 0.6, 0.2], bottle: [-1.18, 5.3, 0.2] };
}, { elev: 0.15, view: [6.6, 8.6], look: [0, 3, 0], px: 190 });

export const SCENES = {
  // ── 단원 열기
  'opener': { bleed: true, elev: 0.2, turn: -0.1, px: 170, view: [14.2, 11.4], look: [0.2, 3.45, 0], ground: 0, build: p => {
    box(p, 60, 0.4, 40, matte(0x9a7250, { roughness: 0.6 }), 0, -0.2, 9, 0.05); for (let i = -5; i <= 9; i++) box(p, 60, 0.01, 0.025, matte(0x80593b), 0, 0.006, i * 1.15, 0);
    const flatm = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); const wall = mesh(p, new THREE.PlaneGeometry(90, 60), flatm(0xe7e6dc), 0, 10, -8); wall.userData.noShadow = true;
    const slab = (x, y, w, h, c, z = -7.9) => { const m = mesh(p, new THREE.PlaneGeometry(w, h), flatm(c), x, y, z); m.userData.noShadow = true; return m; };
    slab(-3.5, 6.3, 5.9, 4.5, 0xc7ae88); slab(-3.5, 6.3, 5.5, 4.1, 0xbfdcea, -7.88); slab(-3.5, 5.0, 5.5, 1.5, 0xa9c9a0, -7.86); [[-5.2, 5.6, 0.8], [-4.1, 5.45, 0.95], [-2.1, 5.55, 0.85]].forEach(([x, y, r]) => { const c = mesh(p, new THREE.CircleGeometry(r, 32), flatm(0xa9c9a0), x, y, -7.85); c.userData.noShadow = true; }); slab(-3.5, 6.3, 0.18, 4.1, 0xf4efe2, -7.8); slab(-3.5, 6.6, 5.5, 0.16, 0xf4efe2, -7.8);
    box(p, 3.5, 0.2, 0.9, matte(0x8a6542), 5.2, 4.55, -7.5, 0.04); const sh = (x, f) => { const g = grp(p, x, 4.66, -7.4); f(g); };
    sh(4.2, g => { bowl(g, 0, 0, 0.45, 0.4, 0xe4d9c2); heap(g, 'azuki', 0, 0.18, 0, 0.34, 0.22, 30); }); sh(5.25, g => { const b = beaker(g, 0, 0, 0, { r: 0.42, h: 1.2, marks: false }); heap(b, 'millet', 0, 0.05, 0, 0.33, 0.5, 200); }); sh(6.35, g => { const b = beaker(g, 0, 0, 0, { r: 0.42, h: 1.4, marks: false }); pool(b, 0.38, 0.05, 0.85, { opacity: 0.6 }); });
    
    const a = grp(p, 1.6, 0, -1.6); sepRig(a, { water: 2.35, oil: 3.3 });
    const b = grp(p, -3.6, 0, -0.9); b.scale.setScalar(0.88); filterRig(b, { pour: false });
    const s = grp(p, -1.9, 0, 3.0); s.scale.setScalar(0.82); const sv = sieve(s, 0, 0.02, 0, { r: 1.75, gap: 0.4, handle: true }); spread(sv, 'bean', 0, 0.05, 0, 1.45, 36);
    const w = plate(p, 3.0, 3.2, 1.3); heap(w, 'azuki', 0, 0.03, 0, 0.9, 0.55, 90, { core: false }); const m = plate(p, 5.4, 1.4, 1.2); heap(m, 'millet', 0, 0.03, 0, 0.85, 0.55, 320);
    heap(p, 'gravel', 4.7, 0, -1.4, 0.9, 0.6, 26); heap(p, 'sand', -6.2, 0, 2.2, 1.1, 0.8, 500); } },

  // ── 혼합물
  'gimbap': one(p => { plate(p, 0, 0, 2.6); slice(p, -1.05, 0.06, -0.35, 0.95); slice(p, 1.05, 0.06, -0.5, 0.95); slice(p, 0.05, 0.06, 0.95, 0.95); return { rice: [0.72, 0.7, 0.75], egg: [-0.2, 0.68, 0.78], carrot: [0.28, 0.68, 0.76], green: [-0.12, 0.68, 1.18], ham: [0.3, 0.68, 1.14], laver: [-2.0, 0.4, -0.35] }; }, { elev: 0.75, view: [6, 4.8], look: [0, 0.3, 0.1], px: 200 }),
  'gimbap-parts': one(p => { const dish = (x, z, f) => { const g = plate(p, x, z, 0.95); f(g); };
    dish(-2.1, -1, g => heap(g, 'salt', 0, 0.04, 0, 0.62, 0.42, 420, { k: 1.4 })); dish(0, -1, g => N(9, i => box(g, 1.0, 0.13, 0.13, paint(0xf5c531), 0, 0.12 + (i > 4 ? 0.13 : 0), -0.4 + 0.2 * (i % 5) + (i > 4 ? 0.1 : 0), 0.04))); dish(2.1, -1, g => N(28, i => { const m = box(g, 0.75, 0.06, 0.06, paint(0xe8772e), (seed(i) - 0.5) * 0.4, 0.08 + i * 0.009, (seed(i + 5) - 0.5) * 0.7, 0.02); m.rotation.y = (seed(i + 2) - 0.5) * 0.7; }));
    dish(-1.05, 1.0, g => N(36, i => { const a = i * 2.4, k = 0.55 * sqrt(seed(i)), m = ball(g, k * cos(a), 0.1 + 0.14 * seed(i + 3), k * sin(a), 0.24, 0.05, 0.09, matte([0x3f7d35, 0x2f6328, 0x4f8c40][i % 3])); m.rotation.y = a; })); dish(1.05, 1.0, g => { N(3, i => { const m = box(g, 1.1, 0.05, 1.1, matte(0x232b22), 0.04 * i, 0.08 + i * 0.06, -0.02 * i, 0.01); m.rotation.y = 0.08 * i; }); });
    return {}; }, { elev: 0.7, view: [7, 4.6], look: [0, 0.2, 0], px: 180 }),
  'japgok': one(p => { bowl(p, 0, 0, 1.9, 1.1, 0xe4d9c2); mix(p, 0, 0.45, 0, 1.6, 0.85, [['bean', 26], ['azuki', 80], ['millet', 750]]); return { bean: [0.6, 1.3, 0.6] }; }, { elev: 0.62, view: [5, 3.8], look: [0, 0.6, 0] }),
  'saltwater': one(p => { const b = beaker(p, -0.9, 0, 0, { r: 1.05, h: 2.5, spout: true }); pool(b, 1.0, 0.07, 1.75, { color: 0xb5dff0, top: 0xe2f4fa, opacity: 0.45 }); line(p, [-1.2, 0.2, 0.2], [0.1, 3.5, 0.2], tr(0x9cc7d6, 0.9), 0.07); const d = plate(p, 1.45, 0.6, 0.85); heap(d, 'salt', 0, 0.04, 0, 0.55, 0.4, 260); return { water: [-1.5, 1.2, 0.9], salt: [1.45, 0.45, 0.8] }; }, { elev: 0.24, view: [5.6, 4.8], look: [0, 1.6, 0] }),

  // ── 콩·팥·좁쌀
  'bean': onPlate('bean', 30, 1.0, 0.55),
  'azuki': onPlate('azuki', 90, 0.95, 0.55),
  'millet': onPlate('millet', 420, 0.9, 0.55),
  'grains-mix': one(p => { plate(p, 0, 0, 2.3); mix(p, 0, 0.04, 0, 1.75, 0.75, [['bean', 28], ['azuki', 90], ['millet', 800]]); return { bean: [-0.3, 0.85, 0.3] }; }, { elev: 0.6, view: [6, 4.4], look: [0, 0.3, 0] }),
  'grain-size': one(p => { box(p, 6.6, 0.1, 2.5, matte(0xf3ecdc), 0, 0.05, 0, 0.03); const at = {}; [['bean', -2.1], ['azuki', 0.2], ['millet', 2.1]].forEach(([k, x]) => { put(p, k, [[x, 0.1 + S.KIND[k].r * S.KIND[k].s[1] * 1.2, -0.35]], { k: 2.9, q: 2 }); at[k] = [x, 0.11, 0.85]; }); return at; }, { elev: 0.55, view: [7.4, 3.6], look: [0, 0.4, 0] }),
  'sieve-big': sieveOnly(0.42),
  'sieve-1': sieveShot(0.42, [['bean', 34]], [['millet', 520, 1.45, 0.62], ['azuki', 70, 1.3, 0.75]], 'millet'),
  'sieve-2': sieveShot(0.17, [['azuki', 80]], [['millet', 650, 1.4, 0.7]], 'millet'),

  // ── 모래와 자갈
  'sandgravel': one(p => { plate(p, 0, 0, 2.3, 0xe7dfcd); mix(p, 0, 0.04, 0, 1.8, 0.8, [['gravel', 26], ['sand', 1500]]); return { gravel: [-0.4, 0.95, 0.3], sand: [1.3, 0.3, 0.8] }; }, { elev: 0.55, view: [6, 4.2], look: [0, 0.3, 0] }),
  'sand': pile('sand', 1.7, 1.15, 1600),
  'sg-sieve': sieveShot(0.16, [['gravel', 30]], [['sand', 1300, 1.45, 0.75]], 'sand'),

  // ── 생활 속 체
  'screen': one(p => { box(p, 9, 0.2, 5, matte(0xd8c29a), 0, -0.1, 0, 0.05); const f = grp(p, 0.2, 0, 0); f.rotation.z = 0.9; const w = matte(0xb98450); for (const z of [-1.2, 1.2]) box(f, 4.4, 0.18, 0.16, w, 2.2, 0, z, 0.03); for (const x of [0.08, 4.32]) box(f, 0.18, 0.18, 2.5, w, x, 0, 0, 0.03); const m = metal(0x8d98a3, { roughness: 0.45 }); N(19, i => line(f, [0.2 + i * 0.22, 0, -1.2], [0.2 + i * 0.22, 0, 1.2], m, 0.016)); N(11, i => line(f, [0.1, 0, -1.1 + i * 0.22], [4.3, 0, -1.1 + i * 0.22], m, 0.016));
    line(p, [2.75, 3.4, -1.15], [3.9, 0, -1.15], w, 0.09); line(p, [2.75, 3.4, 1.15], [3.9, 0, 1.15], w, 0.09); heap(p, 'sand', 2.0, 0, 0.1, 1.25, 1.05, 900); heap(p, 'gravel', -1.0, 0, 0.3, 1.1, 0.75, 40); put(p, 'gravel', N(7, i => { const d = 0.6 + i * 0.45; return [0.2 + d * cos(0.9) - 0.2, d * sin(0.9) + 0.2, (seed(i) - 0.5) * 1.6]; }), { q: 6 }); put(p, 'sand', N(130, i => [1.0 + 1.9 * seed(i), 0.6 + 1.6 * seed(i + 4), (seed(i + 8) - 0.5) * 1.5]), { q: 2 });
    child(p, -2.9, -0.4, { turn: 0.9, shirt: 0x2f6b4a, hands: [[-0.1, 1.55, 0.75], [0.35, 1.2, 0.6]] }); line(p, [-2.5, 1.5, -0.1], [-0.85, 1.05, 0.2], matte(0x8a6a3a), 0.06); box(p, 0.55, 0.08, 0.5, metal(0x8f9aa5), -0.7, 1.0, 0.25, 0.04); return { net: [-0.0 + 2.7 * cos(0.9), 2.7 * sin(0.9) + 0.1, 0.6], sand: [2.4, 0.9, 0.9], gravel: [-1.3, 0.7, 1.0] }; }, { elev: 0.22, turn: 0.12, view: [10, 6.4], look: [0, 1.7, 0], px: 160 }),
  'beach': one(p => { land(p, { w: 9.4, d: 4.6, n: 140, base: -0.6, layers: [0xd9bd85, 0xcbae76], h: (x, z) => 0.05 * sin(x * 3 + z * 2) * (x > 0.6), color: () => 0xe6cf9c });
    const t = grp(p, 2.2, 0, 0); const red = paint(0xb4512e); box(t, 1.9, 0.7, 1.3, red, 0.3, 0.95, 0, 0.14); box(t, 0.95, 1.0, 1.15, tr(0xbfe4f2, 0.55), 0.0, 1.8, 0, 0.1); box(t, 1.15, 0.12, 1.35, red, 0, 2.36, 0, 0.05); for (const [x, r] of [[-0.35, 0.62], [0.95, 0.42]]) for (const z of [-0.72, 0.72]) { const w = cyl(t, r, r, 0.3, matte(0x2c2b29), x, r, z); w.rotation.x = H; const c = cyl(t, r * 0.45, r * 0.45, 0.32, paint(0xe6a63c), x, r, z); c.rotation.x = H; }
    const m = grp(p, -0.6, 0, 0); const green = paint(0x2f6b4a); const belt = grp(m, 0, 0.25, 0); belt.rotation.z = -0.5; const mm = metal(0x8d98a3); N(13, i => line(belt, [-1.6 + i * 0.25, 0, -0.8], [-1.6 + i * 0.25, 0, 0.8], mm, 0.035)); for (const z of [-0.85, 0.85]) box(belt, 3.4, 0.22, 0.14, green, -0.1, 0.05, z, 0.05); box(m, 1.4, 1.1, 1.7, green, -1.95, 1.4, 0, 0.12); for (const z of [-0.95, 0.95]) { const w = cyl(m, 0.36, 0.36, 0.24, matte(0x2c2b29), -1.9, 0.36, z); w.rotation.x = H; } line(p, [1.4, 0.8, 0], [0.3, 0.45, 0], matte(0x46534c), 0.08);
    const trash = (x, y, z) => { const i = Math.round(x * 13 + z * 7); if (i % 3 === 0) { const c = can.alu(p, x, y, z, 0xd9732e); c.scale.setScalar(0.34); c.rotation.z = H; } else if (i % 3 === 1) box(p, 0.3, 0.1, 0.22, paint(0x3f8f86), x, y + 0.05, z, 0.03); else ball(p, x, y + 0.07, z, 0.14, 0.09, 0.11, matte(0xf4f1ea)); };
    [[-4.3, 0.6], [-3.9, -0.9], [-3.5, 1.3], [-4.0, 1.7], [-3.2, -0.2], [-4.4, -0.3]].forEach(([x, z]) => trash(x, 0.02, z)); trash(-2.55, 1.95, 0.3); trash(-2.3, 1.98, -0.4); trash(-2.8, 1.96, -0.1);
    return { screen: [-0.5, 0.7, 0.9], trash: [-3.9, 0.15, 1.7], box: [-2.5, 1.6, 0.9], clean: [3.6, 0.05, 1.8] }; }, { elev: 0.36, turn: 0.15, view: [11, 7], look: [0, 0.8, 0], px: 160 }),
  'strainer': one(p => { const g = grp(p, 0, 0.3, 0); const m = metal(0xb9c2cc); N(9, i => { const a = -H + i * PI / 8; tube(g, N(13, k => { const t = -H + k * PI / 12; return [1.5 * sin(t) * cos(a), 1.6 - 1.5 * cos(t), 1.5 * sin(t) * sin(a)]; }), 0.02, m, { n: 40 }); }); N(4, i => { const u = 0.35 + i * 0.33, t = torus(g, 1.5 * sin(u), 0.018, m, 0, 1.6 - 1.5 * cos(u), 0); t.rotation.x = H; }); const r = torus(g, 1.52, 0.09, m, 0, 1.6, 0); r.rotation.x = H; tube(g, [[1.5, 1.6, 0], [2.4, 1.75, 0], [3.3, 1.7, 0]], 0.14, paint(0x2f6b4a));
    const noodle = matte(0xf3dfae); N(34, i => { const a = i * 2.4, r0 = 0.9 * sqrt(seed(i)); tube(g, N(7, k => { const b = a + k * 0.7; return [(r0 * 0.5 + 0.55 * seed(i + 2)) * cos(b), 0.45 + 0.55 * seed(i + 9) + 0.12 * sin(k * 1.7 + i), (r0 * 0.5 + 0.55 * seed(i + 4)) * sin(b)]; }), 0.055, noodle, { n: 30 }); }); N(9, i => od(ball(p, (seed(i) - 0.5) * 1.4, 0.06 + 0.3 * (i % 3) * 0.3, (seed(i + 4) - 0.5) * 1.2, 0.05, 0.1, 0.05, tr(0x7cc4e6, 0.9)), 4)); return {}; }, { elev: 0.55, view: [8.6, 6.4], look: [0.8, 1.2, 0] }),

  // ── 물과 기름
  'oilwater': one(p => { const b = beaker(p, 0, 0, 0, { r: 1.25, h: 2.9 }); pool(b, 1.2, 0.07, 1.45, { opacity: 0.66 }); od(cyl(p, 1.19, 1.19, 0.75, tr(0xf0b417, 0.8), 0, 1.83, 0), 2); od(cyl(p, 1.19, 1.19, 0.015, tr(0xffd766, 0.92), 0, 2.21, 0), 3); return { oil: [0.7, 1.85, 1.0], water: [0.7, 0.8, 1.0] }; }, { elev: 0.22, view: [4.4, 4.6], look: [0, 1.5, 0] }),
  'oil-drop': one(p => { const b = beaker(p, -0.9, 0, 0, { r: 1.25, h: 2.9, spout: false }); pool(b, 1.2, 0.07, 1.45, { opacity: 0.66 }); od(cyl(b, 1.19, 1.19, 0.6, tr(0xf0b417, 0.8), 0, 1.75, 0), 2); od(cyl(b, 1.19, 1.19, 0.015, tr(0xffd766, 0.92), 0, 2.05, 0), 3); dropper(p, -0.9, 1.82, 0.3, { fill: 0.75, squeeze: false, rot: -0.12 }); const c = beaker(p, 1.7, 0, 0.2, { r: 0.68, h: 1.7, marks: false, spout: false }); pool(c, 0.64, 0.07, 0.45, { color: 0xf0b417, top: 0xffd766, opacity: 0.85 }); return { tip: [-0.9, 1.85, 0.3], bulb: [-0.55, 4.9, 0.3], oil: [-1.9, 1.8, 0.8], water: [-1.9, 0.8, 0.8], cup: [1.9, 0.35, 0.8] }; }, { elev: 0.2, view: [6.2, 6.6], look: [0, 2.3, 0], px: 200 }),
  'sep-1': sepShot({ water: 2.35, oil: 3.3 }),
  'sep-2': sepShot({ water: 1.55, oil: 2.75, open: true, cap: false }, 0.75),
  'sep-3': sepShot({ water: 0, oil: 1.9, cap: false }, 1.3),
  'sep-empty': one(p => { sepFunnel(p, 0, 0, 0, { water: 2.35, oil: 3.3 }); return { cap: [0.2, 4.7, 0], tap: [0.42, 0.52, 0.4], tip: [0.08, 0.04, 0], oil: [0.8, 2.85, 0.4], water: [0.55, 1.9, 0.4] }; }, { elev: 0.14, view: [4, 6], look: [0, 2.4, 0] }),
  'boom': one(p => { const sea = mesh(p, new THREE.PlaneGeometry(10, 6, 80, 50), new THREE.MeshPhysicalMaterial({ color: 0x4f9fc4, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide }), 0, 0.02, 0); sea.rotation.x = -H; const a = sea.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.035 * sin(a.getX(i) * 4 + a.getY(i) * 3)); sea.geometry.computeVertexNormals(); box(p, 10, 0.6, 6, matte(0x2f7397), 0, -0.34, 0, 0.04);
    const slick = (x, z, rx, rz) => { const m = mesh(p, new THREE.CircleGeometry(1, 48), paint(0x3a2f24, { roughness: 0.12 }), x, 0.075, z); m.rotation.x = -H; m.scale.set(rx, rz, 1); m.userData.noShadow = true; }; slick(-0.7, 0.2, 1.7, 1.1); slick(0.5, -0.3, 1.0, 0.7); slick(-1.9, 0.6, 0.6, 0.45);
    N(34, i => { const t = i / 34 * PI * 2; if (t > 5.6 || t < 0.3) return; const x = -0.6 + 2.9 * cos(t), z = 0.1 + 1.9 * sin(t); const m = ball(p, x, 0.14, z, 0.24, 0.16, 0.16, paint(0xe8772e)); m.rotation.y = -Math.atan2(1.9 * cos(t), -2.9 * sin(t)); });
    const boat = grp(p, 3.6, 0.15, 0.4); boat.rotation.y = -0.4; box(boat, 1.9, 0.5, 0.95, paint(0xf4f1ea), 0, 0.25, 0, 0.2); box(boat, 1.92, 0.16, 0.97, paint(0x2f6b4a), 0, 0.12, 0, 0.06); box(boat, 0.7, 0.6, 0.65, paint(0xf4f1ea), -0.25, 0.75, 0, 0.1); box(boat, 0.72, 0.2, 0.67, matte(0x8fc3dc), -0.25, 0.86, 0, 0.04); line(p, [2.6, 0.25, 0.9], [2.25, 0.15, 0.35], matte(0x2c2b29), 0.03);
    return { fence: [-0.6, 0.3, 2.0], oil: [-0.9, 0.1, 0.4], boat: [3.7, 1.1, 0.4] }; }, { elev: 0.55, view: [10.6, 7], look: [0, 0.2, 0], px: 160 }),

  // ── 거름
  'mixsalt': one(p => { plate(p, 0, 0, 2.2, 0xdfe7df); mix(p, 0, 0.04, 0, 1.6, 0.85, [['salt', 650], ['sand', 1000]]); return { salt: [-0.3, 0.9, 0.3], sand: [1.1, 0.3, 0.8] }; }, { elev: 0.55, view: [5.6, 4], look: [0, 0.3, 0] }),
  'filter': filterShot({}),

  // ── 증발
  'evap': one(p => { const y = hotplate(p); evapDish(p, 0, y, 0, { r: 1.25, water: 0.42, salt: 90, boil: true }); steam(p, 0, y + 0.7, -0.2, 14, 0.9, 0xaeb9b3); adult(p, -2.9, -0.9, 0.55); return { dish: [1.25, y + 0.55, 0.2], salt: [0.3, y + 0.25, 0.6], plate: [1.5, 0.3, 1.4], steam: [0.4, y + 1.7, 0] }; }, { elev: 0.24, view: [8, 6.4], look: [-0.6, 2.4, 0], px: 190 }),
  'dish-salt': one(p => { evapDish(p, 0, 0, 0, { r: 1.6, salt: 520 }); return { salt: [0.4, 0.3, 0.5], dish: [1.6, 0.66, 0.2] }; }, { elev: 0.6, view: [4.4, 3.6], look: [0, 0.3, 0] }),
  'dish-water': one(p => { evapDish(p, 0, 0, 0, { r: 1.6, water: 0.5 }); return { water: [0.3, 0.5, 0.4], dish: [1.6, 0.66, 0.2] }; }, { elev: 0.6, view: [4.4, 3.6], look: [0, 0.3, 0] }),
  'window': one(p => { box(p, 7.4, 4.6, 0.16, matte(0xf1ead9), 0, 2.9, -1.3, 0.04); box(p, 5.4, 3.0, 0.06, matte(0xbfe0f2), 0, 3.05, -1.2, 0.02); for (const x of [-2.7, 0, 2.7]) box(p, 0.14, 3.14, 0.1, paint(0xfffdf6), x, 3.05, -1.15, 0.03); for (const y of [1.55, 4.55]) box(p, 5.56, 0.14, 0.1, paint(0xfffdf6), 0, y, -1.15, 0.03); const sun = ball(p, 1.6, 3.9, -1.14, 0.38, 0.38, 0.02, new THREE.MeshBasicMaterial({ color: 0xf6c445, toneMapped: false })); sun.userData.noShadow = true; box(p, 6.6, 0.22, 1.5, matte(0xc99a63), 0, 0.9, -0.6, 0.05); evapDish(p, -1.0, 1.01, -0.4, { r: 0.95, water: 0.36 }); evapDish(p, 1.3, 1.01, -0.4, { r: 0.95, salt: 300 }); return { a: [-1.0, 1.75, 0.2], b: [1.3, 1.75, 0.2] }; }, { elev: 0.46, view: [11.8, 8.6], look: [0, 2.6, 0], px: 170 }),

  // ── 네 가지 혼합물
  'mix4': one(p => { plate(p, 0, 0, 2.6, 0xc9d8cc); mix(p, 0, 0.04, 0, 1.55, 0.7, [['bean', 14], ['bead', 16], ['salt', 340], ['sand', 1000]]);
    put(p, 'bean', [[-1.75, 0.22, -0.35]], { q: 3 }); put(p, 'bead', [[1.78, 0.2, -0.3]]); heap(p, 'sand', -1.3, 0.04, 1.3, 0.42, 0.22, 170); heap(p, 'salt', 1.3, 0.04, 1.3, 0.42, 0.24, 130);
    return { bean: [-1.75, 0.45, -0.35], bead: [1.78, 0.36, -0.3], sand: [-1.35, 0.25, 1.35], salt: [1.35, 0.27, 1.35] }; }, { elev: 0.68, view: [6.4, 5], look: [0, 0.3, 0] }),
  'beads': onPlate('bead', 30, 0.95, 0.5),

  // ── 생활 속 장치
  'recycle': one(p => { const dk = matte(0x2c2b29); box(p, 8.4, 0.3, 1.9, dk, 0, 1.3, 0, 0.14); for (const x of [-4.1, 4.1]) { const r = cyl(p, 0.24, 0.24, 1.96, metal(), x, 1.3, 0); r.rotation.x = H; } for (const x of [-3.4, 0, 3.4]) for (const z of [-0.8, 0.8]) box(p, 0.16, 1.2, 0.16, paint(0x46534c), x, 0.6, z, 0.03); for (const z of [-1, 1]) box(p, 8.4, 0.2, 0.1, paint(0x46534c), 0, 1.42, z, 0.03);
    const pet = (x, z, c) => { const g = grp(p, x, 1.7, z); g.rotation.z = H; cyl(g, 0.24, 0.24, 0.75, tr(c, 0.7), 0, 0, 0); cyl(g, 0.11, 0.2, 0.2, tr(c, 0.7), 0, 0.46, 0); cyl(g, 0.11, 0.11, 0.1, paint(0x2f6b4a), 0, 0.6, 0); };
    const steel = (x, y, z, r = 0) => { const c = can.steel(p, x, y, z); c.scale.setScalar(0.55); c.rotation.z = r; };
    pet(-3.2, 0.4, 0x9fd6ee); steel(-2.2, 1.46, -0.3); pet(-1.2, -0.45, 0x9fd6ee); steel(-0.5, 1.46, 0.35); pet(2.6, 0.1, 0x9fd6ee); pet(3.5, -0.4, 0x9fd6ee);
    const d = grp(p, 1.0, 3.55, 0); const drum = cyl(d, 0.75, 0.75, 1.6, paint(0xdf3a33), 0, 0, 0); drum.rotation.x = H; const cap = cyl(d, 0.25, 0.25, 1.7, metal(), 0, 0, 0); cap.rotation.x = H; for (const z of [-0.95, 0.95]) box(p, 0.14, 2.7, 0.14, paint(0x46534c), 1.0, 2.2, z, 0.03);
    steel(0.55, 2.35, 0.2, 0.5); steel(1.45, 2.3, -0.1, -0.6); steel(1.95, 3.5, 0.2, -1.5);
    const bin = grp(p, 3.0, 0, 1.9); box(bin, 1.7, 0.8, 1.1, paint(0x2f6b4a), 0, 0.4, 0, 0.08); N(6, i => { const c = can.steel(bin, -0.5 + 0.45 * (i % 3), 0.62 + 0.14 * (i > 2), -0.2 + 0.3 * (i > 2)); c.scale.setScalar(0.42); c.rotation.z = 0.4 * (i % 3) - 0.4; });
    return { drum: [1.0, 4.3, 0.6], can: [1.45, 2.6, 0.3], pet: [-3.2, 2.0, 0.5], bin: [3.0, 0.75, 2.5], belt: [-4.0, 1.3, 1.0] }; }, { elev: 0.3, turn: -0.1, view: [10.6, 7], look: [0, 2, 0], px: 160 }),
  'sewage': one(p => { box(p, 11.4, 0.3, 4.4, matte(0xa7b98f), 0, -0.15, 0, 0.06); const wallm = matte(0xd9d2c2); const tank = (x, color, f) => { box(p, 2.3, 0.14, 2.6, matte(0xb9b2a2), x, 0.07, 0, 0.03); for (const s of [-1, 1]) box(p, 0.14, 1.15, 2.6, wallm, x + s * 1.15, 0.57, 0, 0.03); box(p, 2.44, 1.15, 0.14, wallm, x, 0.57, -1.3, 0.03); box(p, 2.44, 0.55, 0.14, wallm, x, 0.27, 1.3, 0.03); box(p, 2.16, 0.82, 2.46, matte(color), x, 0.45, 0, 0.02); f?.(x); };
    tank(-4.0, 0x776044, x => { const m = metal(0x6f7a84); N(9, i => line(p, [x - 0.6 + i * 0.15, 0.2, 0.55], [x - 0.6 + i * 0.15, 1.9, 0.2], m, 0.04)); line(p, [x - 0.7, 1.9, 0.2], [x + 0.7, 1.9, 0.2], m, 0.05); [[-0.4, 1.15, 0.55, 0xf4f1ea], [0.3, 1.0, 0.65, 0x3f8f86], [0.05, 1.45, 0.45, 0xd9732e]].forEach(([a, y, z, c]) => box(p, 0.26, 0.18, 0.12, paint(c), x + a, y, z, 0.04)); });
    tank(-1.35, 0x8a7a55, x => put(p, 'sand', N(130, i => [x + (seed(i) - 0.5) * 1.9, 0.87, (seed(i + 5) - 0.5) * 2.1]), { q: 1, k: 1.5 }));
    tank(1.35, 0x8fae8c, x => N(30, i => { const s = 0.05 + 0.06 * seed(i); ball(p, x + (seed(i + 1) - 0.5) * 1.9, 0.87, (seed(i + 7) - 0.5) * 2.1, s, s * 0.6, s, matte(0xeef5ea)); }));
    tank(4.0, 0x7cc4e6);
    for (const x of [-2.67, 0, 2.67]) { const c = cyl(p, 0.14, 0.14, 0.55, metal(), x, 1.0, 0.2); c.rotation.z = H; }
    return { a: [-4.0, 2.0, 0.2], b: [-1.35, 0.9, 0.4], c: [1.35, 0.9, 0.4], d: [4.0, 0.9, 0.4] }; }, { elev: 0.55, view: [12.4, 5.6], look: [0, 0.6, 0], px: 150 }),
  'desal': one(p => { box(p, 10.6, 0.3, 3.8, matte(0xd8cfbd), 0, -0.15, 0, 0.06); const tank = (x, w, color, lv) => { od(box(p, w, lv, 1.8, tr(color, 0.75), x, lv / 2 + 0.04, 0, 0.05), 2); od(box(p, w + 0.12, 2.0, 1.92, tr(0xb9dcea, 0.2), x, 1.02, 0, 0.06), 5); for (const s of [-1, 1]) for (const z of [-0.96, 0.96]) line(p, [x + s * (w / 2 + 0.06), 0, z], [x + s * (w / 2 + 0.06), 2.02, z], matte(0x7fb0c5), 0.028); for (const y of [2.02]) for (const z of [-0.96, 0.96]) line(p, [x - w / 2 - 0.06, y, z], [x + w / 2 + 0.06, y, z], matte(0x7fb0c5), 0.028); };
    tank(-4.0, 2.0, 0x3f86ad, 1.5); tank(4.0, 2.0, 0x9fdcf4, 1.2);
    N(4, i => { const y = 0.55 + i * 0.5, c = cyl(p, 0.2, 0.2, 3.2, paint(0xf4f1ea), 0.2, y, 0.2); c.rotation.z = H; for (const s of [-1, 1]) { const e = cyl(p, 0.23, 0.23, 0.2, paint(0x2f6b4a), 0.2 + s * 1.65, y, 0.2); e.rotation.z = H; } }); for (const x of [-1.2, 1.6]) box(p, 0.14, 2.2, 0.6, paint(0x46534c), x, 1.1, -0.2, 0.03);
    const pipe = pts => tube(p, pts, 0.13, metal(0x9aa5af), { n: 60 }); pipe([[-3.0, 0.5, 0.2], [-2.4, 0.5, 0.3], [-2.1, 1.0, 0.3], [-1.5, 1.05, 0.2]]); pipe([[1.95, 1.05, 0.2], [2.4, 1.05, 0.3], [3.0, 0.8, 0.2]]); pipe([[1.95, 0.55, 0.2], [2.3, 0.35, 0.8], [2.0, 0.2, 1.7]]); const pump = cyl(p, 0.38, 0.38, 0.6, paint(0xd9732e), -2.35, 0.55, 0.3); pump.rotation.x = H;
    return { sea: [-4.0, 1.2, 1.0], pump: [-2.35, 0.9, 0.6], film: [0.2, 2.25, 0.3], fresh: [4.0, 1.0, 1.0], salty: [2.0, 0.25, 1.7] }; }, { elev: 0.3, view: [13, 6.8], look: [0, 0.9, 0], px: 150 }),
  'purifier': one(p => { const w = paint(0xf2efe6); box(p, 5.4, 0.3, 2.0, w, 0, 0.15, 0, 0.1); box(p, 5.4, 0.3, 2.0, w, 0, 5.15, 0, 0.1); box(p, 5.4, 5.0, 0.16, w, 0, 2.65, -1.0, 0.06);
    const m = metal(0x8d98a3); N(14, i => line(p, [-1.4, 0.35 + i * 0.35, -0.85], [-1.4, 0.35 + i * 0.35, 0.85], m, 0.024)); N(6, i => line(p, [-1.4, 0.3, -0.85 + i * 0.34], [-1.4, 5.0, -0.85 + i * 0.34], m, 0.024));
    box(p, 0.42, 4.7, 1.8, matte(0x3a3732), 0, 2.65, -0.05, 0.05); put(p, 'charcoal', N(150, i => [(seed(i) - 0.5) * 0.4, 0.5 + 4.3 * seed(i + 3), 0.85]), { q: 4, k: 0.8 });
    const pleat = matte(0xfffdf6, { side: THREE.DoubleSide }); N(26, i => { const y = 0.42 + i * 0.173, b = box(p, 0.62, 0.035, 1.8, pleat, 1.45, y, -0.05, 0.008); b.rotation.z = i % 2 ? 0.27 : -0.27; });
    put(p, 'gravel', N(55, i => [-3.6 + 1.9 * seed(i), 0.6 + 4.1 * seed(i + 7), 0.4 + 0.5 * seed(i + 2)]), { q: 12, k: 0.28 }); N(60, i => ball(p, -3.6 + 1.9 * seed(i + 30), 0.6 + 4.1 * seed(i + 41), 0.3 + 0.5 * seed(i + 9), 0.03, 0.03, 0.03, matte(0x9a8a6a)));
    return { net: [-1.4, 4.6, 0.85], charcoal: [0, 3.0, 0.9], fine: [1.45, 1.6, 0.85], dust: [-2.9, 3.6, 0.6], clean: [2.6, 2.8, 0.6] }; }, { elev: 0.14, turn: 0.2, view: [12, 8.4], look: [-0.4, 2.7, 0], px: 180 }),

  // ── 융합 읽기
  'goldpan': one(p => { const stone = (x, z, rx, ry, rz, c) => { const m = ball(p, x, ry * 0.5, z, rx, ry, rz, matte(c)); m.rotation.y = x * 3; };
    box(p, 6.8, 0.24, 5.0, matte(0x7fa9ad, { roughness: 0.25 }), 0, -0.12, 0, 0.08); [[-2.9, -1.4, 0.52, 0.36, 0.44], [-2.3, -2.0, 0.4, 0.28, 0.34], [2.7, -1.5, 0.6, 0.4, 0.48], [3.0, -0.7, 0.36, 0.24, 0.3], [-2.9, 1.7, 0.4, 0.26, 0.36], [2.7, 1.8, 0.5, 0.3, 0.4], [-2.6, 2.2, 0.25, 0.17, 0.22], [1.2, -2.3, 0.3, 0.2, 0.26]].forEach(([x, z, a, b, c], i) => stone(x, z, a, b, c, [0x8d877c, 0xa59c8c, 0x6f6a62][i % 3]));
    const g = grp(p, 0, 0.95, 0.1); g.rotation.x = 0.2; lathe(g, [[0, 0.02], [1.5, 0.02], [2.45, 0.66], [2.62, 0.72], [2.4, 0.54], [1.55, -0.14], [0, -0.14]], metal(0x8b9299, { side: THREE.DoubleSide, roughness: 0.55 })); for (const [r, y] of [[1.85, 0.28], [2.15, 0.48]]) { const t = torus(g, r, 0.035, metal(0x737a81), 0, y - 0.02, 0); t.rotation.x = H; }
    const bed = mesh(g, new THREE.CircleGeometry(1.3, 56), matte(0x2b221c), -0.18, 0.045, 0.22); bed.rotation.x = -H; bed.scale.set(1.08, 0.82, 1);
    N(2200, i => { const a = seed(i + 11) * PI * 2, k = sqrt(seed(i + 29)), r = 0.035 + 0.02 * seed(i + 1); ball(g, -0.18 + 1.4 * k * cos(a), 0.06 + 0.07 * (1 - k) * seed(i + 3), 0.22 + 1.06 * k * sin(a), r, r * 0.7, r, matte([0x261d17, 0x3a2d23, 0x4b3a2b, 0x1d1815][i % 4])); });
    N(150, i => { const x = (seed(i + 41) - 0.5) * 6.4, z = (seed(i + 57) - 0.5) * 4.6, q = 0.05 + 0.1 * seed(i + 63); ball(p, x, q * 0.3, z, q, q * 0.55, q * 0.85, matte([0x8d877c, 0xb5ac98, 0x6f6a62, 0x9a8468][i % 4])); }); for (const [x, z, q] of [[-3.0, 0.7, 0.5], [-3.0, 0.7, 0.8], [2.9, -0.2, 0.55], [2.9, -0.2, 0.85]]) { const t = torus(p, q, 0.012, tr(0xffffff, 0.75), x, 0.2, z); t.rotation.x = H; }
    const gold = paint(0xffb800, { roughness: 0.18, metalness: 0.5, emissive: 0x6a4300 }); N(46, i => { const a = 0.15 + 2.3 * seed(i), k = 0.86 + 0.26 * seed(i + 4), r = 0.03 + 0.024 * seed(i + 9); ball(g, -0.18 + 1.4 * k * cos(a), 0.13, 0.22 + 1.06 * k * sin(a), r * 1.25, r * 0.8, r, gold); });
    od(cyl(g, 1.86, 1.52, 0.22, tr(0x9fd0e6, 0.2), 0, 0.14, 0), 3);
    for (const q of [-1, 1]) S.hand(g, q * 2.72, 0.34, 0.15, { s: 0.9, sleeve: 0x8a6a48, rot: [0.05, -q * H, 0], curl: 0.75 });
    return { gold: [-0.18 + 1.4 * cos(0.9), 0.88, 1.0], sand: [-0.8, 1.14, 0.15] }; }, { elev: 0.82, view: [11.4, 7.4], look: [0, 0.8, 0], px: 180 }),
  'hanji': one(p => { const wd = matte(0xa97445), vat = grp(p, 0, 0, 0); box(vat, 5.6, 0.2, 3.4, wd, 0, 0.1, 0, 0.05); for (const s of [-1, 1]) box(vat, 0.22, 1.5, 3.4, wd, s * 2.7, 0.75, 0, 0.05); box(vat, 5.6, 1.5, 0.22, wd, 0, 0.75, -1.6, 0.05); box(vat, 5.6, 1.5, 0.22, wd, 0, 0.75, 1.6, 0.05); for (const y of [0.45, 1.15]) box(vat, 5.72, 0.14, 3.52, matte(0x7b5535), 0, y, 0, 0.03);
    box(p, 5.2, 0.04, 3.0, paint(0xdfe6dc, { roughness: 0.2 }), 0, 1.4, 0, 0.01); N(90, i => { const x = (seed(i) - 0.5) * 4.8, z = (seed(i + 3) - 0.5) * 2.7; line(p, [x, 1.425, z], [x + (seed(i + 5) - 0.5) * 0.3, 1.425, z + (seed(i + 9) - 0.5) * 0.3], matte(0xfffaf0), 0.012); });
    const s = grp(p, 0.1, 2.55, 0.25); s.rotation.x = 0.32; const bam = matte(0xc9a05a); N(34, i => line(s, [-1.6, 0, -1.0 + i * 0.061], [1.6, 0, -1.0 + i * 0.061], bam, 0.022)); N(7, i => line(s, [-1.5 + i * 0.5, 0.02, -1.0], [-1.5 + i * 0.5, 0.02, 1.01], matte(0x7b5535), 0.012)); for (const z of [-1.08, 1.08]) box(s, 3.5, 0.13, 0.14, matte(0x8a5a33), 0, 0, z, 0.03); for (const x of [-1.72, 1.72]) box(s, 0.14, 0.13, 2.28, matte(0x8a5a33), x, 0, 0, 0.03); box(s, 2.95, 0.045, 1.78, matte(0xfbf6e8, { transparent: true, opacity: 0.93 }), 0, 0.05, 0, 0.01);
    N(14, i => od(ball(p, -1.4 + 2.8 * seed(i), 1.55 + 0.6 * seed(i + 2), 1.15 + 0.15 * seed(i + 6), 0.03, 0.08, 0.03, tr(0x7cc4e6, 0.85)), 4));
    for (const x of [-1, 1]) line(p, [x * 2.2, 4.6, -0.6], [x * 1.55, 2.75, 0.0], matte(0x8a6a3a), 0.03); box(p, 5.2, 0.18, 0.18, matte(0x7b5535), 0, 4.65, -0.6, 0.03); for (const x of [-2.9, 2.9]) box(p, 0.18, 4.7, 0.18, matte(0x7b5535), x, 2.35, -0.9, 0.03);
    const st = grp(p, 4.4, 0, 0.4); box(st, 2.3, 0.6, 1.7, wd, 0, 0.3, 0, 0.05); N(8, i => box(st, 1.9, 0.05, 1.35, matte(i % 2 ? 0xfbf6e8 : 0xf0e9d6), 0.02 * sin(i), 0.63 + i * 0.055, 0, 0.01));
    return { screen: [-1.6, 2.6, 0.3], paper: [0.3, 2.7, 0.2], vat: [-2.75, 0.8, 1.6], water: [-1.6, 1.45, 1.1], stack: [4.4, 1.1, 0.8] }; }, { elev: 0.3, view: [10.4, 6.6], look: [1, 2.2, 0], px: 160 }),

  // ── 창의 탐구
  'pf-1': purifier(1),
  'pf-2': purifier(2),
  'pf-3': purifier(3),
  'pf-4': purifier(4, { pour: true, clean: true }),
};
