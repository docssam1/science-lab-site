// 3-2 1단원 「물체와 물질」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-water.js';
import * as G from './parts-gas.js';
import * as M from './parts-s32-u01.js';
import { child, boulder } from './parts-land.js';
import { hand } from './parts-s51-u04.js';
import { desk } from './parts-s52-u04.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const { beaker, pool, dish, drop, scale } = A;
const { trough, party, od, tr, vessel, hoop } = G;
const PI = Math.PI, H = PI / 2;
const one = (build, o = {}) => ({ elev: 0.36, turn: 0, px: 230, view: [6, 6], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const small = (build, o = {}) => one(build, { view: [5, 5], look: [0, 0.8, 0], ...o });
const rubberGlove = p => { M.glove(p, 0, 0, 0, 1); return { glove: [0.1, 1.2, 0.3] }; };

// 막대 네 개를 나란히 눕힌 모습
const four = (p, kinds = ['metal', 'plastic', 'wood', 'rubber']) => { const at = {}; kinds.forEach((k, i) => { const z = -1.5 + i * 1.0; M.stick(p, k, 0, 0.19, z, { len: 3.6 }); at[k + i] = [1.5, 0.4, z]; at['l' + i] = [-1.8, 0.19, z]; }); return at; };
// 눌러 보기: 막대 하나와 누름 도구. dent면 자국
const press = (kind, dent) => small(p => { M.stick(p, kind, 0, 0.3, 0, { len: 3, t: 0.55, bend: 0 }); M.presser(p, 0.1, 0.62 - dent, 0); if (dent > 0.05) { const t = torus(p, 0.16, 0.035, matte(kind === 'rubber' ? 0x151515 : 0x7a4f27), 0.1, 0.58, 0); t.rotation.x = H; } return { tool: [0.35, 1.6 - dent, 0], bar: [-1.2, 0.4, 0.3] }; }, { view: [5, 4], look: [0, 0.8, 0], elev: 0.42 });
const bendOne = (kind, b) => small(p => { M.rests(p, [-1.5, 1.5], 0, 0.9); M.stick(p, kind, 0, 1.08 + b * 0.38, 0, { len: 3.8, t: 0.34, bend: b }); M.weight(p, 0, 1.26 - b * 0.62, 0, 0.85); }, { view: [5.2, 4], look: [0, 1, 0], elev: 0.16 });
// 물에 넣기: 수조 속 막대 네 개. up[i]면 뜬다
const floating = (kinds, up) => one(p => { const at = {}; trough(p, 0, 0, { w: 5.6, d: 3.4, h: 2.3, level: 1.8 }); kinds.forEach((k, i) => { const z = -1.15 + i * 0.76, y = up[i] ? 1.82 : 0.24, x = (i % 2 ? 0.25 : -0.25); M.stick(p, k, x, y, z, { len: 3.2, t: 0.32 }); at['b' + i] = [x + 1.45, y + 0.1, z]; at['c' + i] = [x - 1.6, y, z]; }); return at; }, { view: [8, 6], look: [0, 1.1, 0], elev: 0.34, turn: -0.12 });
// 같은 물(주스)을 모양이 다른 그릇에
const R = [0.52, 0.86, 1.36], VOL = 0.52 * 0.52 * 2.3;
const juice = k => small(p => { const r = R[k], h = VOL / (r * r); if (k === 0) M.tall(p, 0, 0, r + 0.05, 2.9); else if (k === 1) beaker(p, 0, 0, 0, { r: r + 0.05, h: 2.1, marks: false, spout: false }); else M.pan(p, 0, 0, r + 0.05, 0.95); M.liquid(p, 0, 0.07, 0, r - 0.03, h); return { top: [r, 0.07 + h, 0] }; }, { view: [4.4, 4.2], look: [0, 1.2, 0], elev: 0.3 });
// 나무 토막을 그릇에 옮겨 담기
const inBox = k => small(p => { if (k === 0) beaker(p, 0, 0, 0, { r: 1.05, h: 2.2, marks: false, spout: false }); else if (k === 1) M.pan(p, 0, 0, 1.45, 0.8); else M.sqbox(p, 0, 0, 2.2, 1.5); M.wood(p, 1.0, 1.0, 1.0, 0, 0.62, 0, { turn: 0.55 }); }, { view: [4.4, 4], look: [0, 0.9, 0], elev: 0.4 });
const sandIn = k => small(p => { if (k === 0) { beaker(p, 0, 0, 0, { r: 1.0, h: 2.1, marks: false, spout: false }); od(cyl(p, 0.93, 0.9, 0.7, matte(0xd9b56e, { roughness: 1 }), 0, 0.42, 0), 1); M.sand(p, 0, 0.76, 0, 0.93, 0.16); } else { M.pan(p, 0, 0, 1.5, 0.75); M.sand(p, 0, 0.07, 0, 1.3, 0.7); } }, { view: [4.4, 4], look: [0, 0.8, 0], elev: 0.42 });
// 눈금컵: 처음 높이 표시(빨간 줄)
const measure = (lv, o = {}) => small(p => { beaker(p, 0, 0, 0, { r: 1.0, h: 2.5 }); M.liquid(p, 0, 0.08, 0, 0.94, lv); const t = torus(p, 1.015, 0.022, matte(0xd23b2f), 0, 0.08 + 1.3, 0); t.rotation.x = H; return { mark: [0.72, 1.38, 0.72], top: [-0.8, 0.08 + lv, 0.5] }; }, { view: [4.4, 4.4], look: [0, 1.3, 0], elev: 0.2, ...o });
// 휴지를 넣은 컵을 거꾸로 물에 누르기. hole이면 컵 바닥에 구멍
const inverted = (p, x, { hole = false } = {}) => { const g = grp(p, x, 0.3, 0), top = 2.75, r = 0.85; const prof = [[0.001, top], [r * 0.8, top], [r * 0.86, top - 0.1], [r, 0]];
  od(lathe(g, hole ? [[0.17, top], [r * 0.8, top], [r * 0.86, top - 0.1], [r, 0]] : prof, tr(0xb9dcea, 0.24, { side: THREE.DoubleSide })), 10);
  for (const k of [-1, 1]) od(tube(g, [[k * r, 0, 0], [k * r * 0.86, top - 0.1, 0], [k * r * 0.78, top, 0]], 0.028, tr(0x5f98b0, 0.95)), 12);
  od(hoop(g, 0, 0, 0, r, 0.05, tr(0x5f98b0, 0.95)), 12); od(hoop(g, 0, top, 0, r * 0.8, 0.04, tr(0x5f98b0, 0.95)), 12); if (hole) od(hoop(g, 0, top + 0.01, 0, 0.17, 0.045, matte(0x39444f)), 13);
  const t = grp(g); M.tissue(t, 0, top - 0.45, 0, 1.02); t.traverse(o => { if (o.isMesh) { o.material.transparent = true; o.renderOrder = 14; } }); return g; };
const tank = (p, level = 2.0, h = 2.6) => trough(p, 0, 0, { w: 4.4, d: 2.8, h, level });
const cupAir = hole => one(p => { const lv = 3.6; tank(p, lv, 4.1); inverted(p, 0, { hole }); const y = hole ? 2.9 : 0.62; od(cyl(p, 0.82, 0.82, 0.02, tr(0x2f86c0, 0.85), 0, y, 0), 4); if (!hole) od(cyl(p, 0.82, 0.86, 2.3, tr(0xffffff, 0.5), 0, 0.66 + 1.15, 0), 3); if (hole) { [[0.0, 3.17, 0.09], [0.16, 3.33, 0.07], [-0.13, 3.42, 0.1], [0.04, 3.55, 0.07]].forEach(([x, y2, r]) => M.bubble(p, x, y2, 0, r)); } return { tissue: [0.3, 2.6, 0.5], water: [1.7, lv, 1.2], inner: [-0.45, hole ? y : 1.7, 0.6], hole: [0, 3.05, 0], air: [-0.5, 1.45, 0.6] }; }, { view: [6.6, 6.4], look: [0, 2.1, 0], elev: 0.2 });
// 물에 넣기 전: 휴지를 넣은 컵을 물 위에 거꾸로 든 모습
const cupWait = hole => one(p => { tank(p, 1.6); const g = inverted(p, 0, { hole }); g.position.y = 2.15; return { tissue: [0.35, 4.45, 0.5], hole: [0, 4.9, 0] }; }, { view: [6.4, 6.4], look: [0, 2.5, 0], elev: 0.3 });
// 물에 띄운 병뚜껑을 컵으로 누르기
const float = down => one(p => { const lv = 1.9; tank(p, lv); if (!down) { M.capFloat(p, 0, lv + 0.04, 0.2); return { cap: [0.4, lv + 0.2, 0.2] }; } const g = grp(p, 0, 0.45, 0.1), top = 2.5, r = 0.85; od(lathe(g, [[0.001, top], [r * 0.82, top], [r, 0]], tr(0xb9dcea, 0.24, { side: THREE.DoubleSide })), 10); for (const k of [-1, 1]) od(line(g, [k * r, 0, 0], [k * r * 0.82, top, 0], tr(0x5f98b0, 0.95), 0.028), 12); od(hoop(g, 0, 0, 0, r, 0.05, tr(0x5f98b0, 0.95)), 12); od(hoop(g, 0, top, 0, r * 0.82, 0.04, tr(0x5f98b0, 0.95)), 12); od(cyl(p, 0.82, 0.82, 0.02, tr(0x2f86c0, 0.8), 0, 0.72, 0.1), 3); od(cyl(p, 0.84, 0.86, lv - 0.75, tr(0xffffff, 0.55), 0, (lv + 0.75) / 2, 0.1), 2); const c = grp(p); M.capFloat(c, 0, 0.8, 0.2); c.traverse(o => { if (o.isMesh) { o.material.transparent = true; o.renderOrder = 14; } }); return { cap: [0.42, 0.95, 0.2], cup: [0.75, 2.6, 0.1] }; }, { view: [6.4, 5.4], look: [0, 1.6, 0], elev: 0.2 });
// 풍선을 씌운 페트병. on이면 두 손이 가운데 양옆을 눌러 그 자리만 움푹 들어간다
const squeeze = on => small(p => { const g = grp(p, 0, 0, 0); const m = new THREE.MeshPhysicalMaterial({ color: 0x9fcfe6, transparent: true, opacity: 0.4, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  const prof = [[0.001, 0.04], [0.62, 0], [0.74, 0.15], [0.74, 0.5], [0.74, 0.75], [0.74, 0.95], [0.74, 1.1], [0.74, 1.25], [0.74, 1.4], [0.74, 1.55], [0.74, 1.75], [0.74, 1.9], [0.62, 2.25], [0.3, 2.55], [0.2, 2.7], [0.2, 2.9]];
  const dent = y => on ? 0.46 * Math.exp(-(((y - 1.25) / 0.31) ** 2)) : 0;
  const geo = new THREE.LatheGeometry(new THREE.SplineCurve(prof.map(q => new THREE.Vector2(...q))).getPoints(120), 96), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), r = Math.hypot(x, z) || 1; a.setX(i, x * (1 - dent(y) * (Math.abs(x) / r) ** 4)); }
  geo.computeVertexNormals(); od(mesh(g, geo, m), 2);
  for (const k of [-1, 1]) od(tube(g, prof.filter(q => q[0] > 0.1).map(q => [k * q[0] * (1 - dent(q[1])), q[1], 0]), 0.022, tr(0x4f90ac, 0.95), { curve: 'catmullrom', n: 120 }), 3);
  for (const [y, r] of [[0.15, 0.74], [1.9, 0.74], [2.9, 0.2]]) od(hoop(g, 0, y, 0, r, 0.02, tr(0x4f90ac, 0.85)), 3);
  G.balloon(g, 0, 2.86, 0, { f: on ? 0.7 : 0, color: 0xe4572e, neck: 0.21, s: on ? 0.9 : 0.72 });
  const tip = on ? 0.74 * (1 - 0.46) + 0.06 : 0.8;
  hand(p, [-tip - 1.56, 1.25, 0.12], [Math.PI / 2, 0, 0], { arm: 0.4, curl: 0.12 });
  hand(p, [tip + 1.56, 1.25, 0.12], [-Math.PI / 2, Math.PI, 0], { arm: 0.4, curl: -0.12 });
  return { balloon: [0.8, 4.2, 0.3], bottle: [0.74, 1.9, 0.3] }; }, { view: [7.6, 6.6], look: [0, 2.4, 0], elev: 0.12 });
// 관으로 이은 주사기 두 개. a, b: 각 피스톤 자리
const pipes = (a, b) => one(p => { const Y = 1.15, l = M.tubeSyringe(p, -2.2, Y, 0, { v: a, dir: 1 }), r = M.tubeSyringe(p, 2.2, Y, 0, { v: b, dir: -1 }); const n = l.nozzle[0], m = r.nozzle[0];
  const path = new THREE.CubicBezierCurve3(new THREE.Vector3(n - 0.05, Y, 0), new THREE.Vector3(n + 0.02, Y - 1.45, 0.35), new THREE.Vector3(m - 0.02, Y - 1.45, 0.35), new THREE.Vector3(m + 0.05, Y, 0));
  od(mesh(p, new THREE.TubeGeometry(path, 80, 0.13, 20), tr(0xcf9152, 0.85)), 4); for (const x of [-2.4, 2.4]) M.wood(p, 0.3, 0.66, 1.2, x, 0.33, 0, { c: 0xc4935a });
  return { left: [l.piston[0], Y + 0.53, 0], right: [r.piston[0], Y + 0.53, 0], tube: [0, 0.2, 0.3] }; }, { view: [13, 5.4], look: [0, 0.9, 0], elev: 0.36, px: 170 });
const egg = step => small(p => { if (step === 1) { M.egg(p, -1.05, 0.62, 0.2); M.ruler(p, 0.5, -0.5, 3.6); M.carton(p, 1.9, 0.3, { w: 1.6, h: 0.9, d: 1.4 }); } else if (step === 2) { M.sponge(p, -1.6, 0, 0.2, 1.4, 0.42, 1.1); M.bubbleWrap(p, 0.25, 0.06, 0.9, 1.7, 1.2, 0.2); M.straws(p, 0.2, 0, -0.9, 6, 1.9, -0.25); M.tapeRing(p, 1.9, 0, 0.4); M.shreds(p, -1.2, 0.04, -1.0, 1.1, 0.8, 50); } else if (step === 3) { M.carton(p, 0, 0, { w: 2.6, h: 1.2, d: 2.0 }); M.shreds(p, 0, 0.14, 0, 2.2, 1.6, 110); M.sponge(p, -0.75, 0.3, 0, 0.6, 0.35, 1.4); M.sponge(p, 0.75, 0.3, 0, 0.6, 0.35, 1.4); M.egg(p, 0, 1.02, 0, 0.95, H); } else { M.ruler(p, -1.7, -0.4, 4.4); const b = grp(p, 0.3, 2.3, 0); b.rotation.z = -0.16; M.carton(b, 0, 0, { w: 1.7, h: 0.9, d: 1.5, open: false }); box(b, 1.78, 0.1, 1.58, matte(0xc29560), 0, 0.93, 0, 0.02); box(b, 0.26, 0.012, 1.6, matte(0x2f6b4a), 0, 0.99, 0, 0.003); } }, { view: [7, 6], look: [0, step === 4 ? 1.9 : 0.8, 0], elev: step === 4 ? 0.2 : 0.5 });
const hanokWall = matte(0xe9d3a8, { roughness: 1 });

export const SCENES = {
  // ── 단원 열기: 탁자 위의 여러 물건
  'opener': { bleed: true, elev: 0.25, turn: -0.08, px: 200, view: [11, 8.8], look: [0, 1.9, 0], ground: 0, build: p => {
    box(p, 40, 0.4, 14, matte(0xc99a63, { roughness: 0.6 }), 0, -0.2, 2, 0.05); for (let i = -4; i <= 8; i++) box(p, 40, 0.01, 0.03, matte(0xa87a48), 0, 0.006, i * 1.0, 0);
    const wall = mesh(p, new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ color: 0xe6ecdd, toneMapped: false }), 0, 10, -6); wall.userData.noShadow = true;
    M.windowFrame(p, -3.6, -4.6, 1.15); const sh = grp(p, 2.6, 3.1, -4.6); M.wood(sh, 5.2, 0.2, 0.9, 0, 0, 0); M.book(sh, -1.6, 0.1, 0, { c: 0xb4512e, w: 1.1, turn: 0.1 }); M.book(sh, -1.55, 0.55, 0, { c: 0x2f6b4a, w: 1.0 }); M.plasticCup(sh, -0.2, 0.1, 0, { r: 0.4, h: 0.9, c: 0x5a9e9a }); M.paperCup(sh, 0.7, 0.1, 0, { r: 0.4, h: 0.9 }); M.rball(sh, 1.8, 0.1, 0, 0.48, 0xe0a52c);
    M.basket(p, -2.9, -1.0, 1.0, 0x3f9a6e); M.wood(p, 0.7, 0.7, 0.7, -3.3, 0.55, -1.0, { turn: 0.4 }); M.wood(p, 0.6, 0.6, 0.6, -2.5, 0.5, -0.9, { c: 0xc4874a, turn: -0.3 });
    M.glassCup(p, -0.6, 0, -0.2, { r: 0.75, h: 2.2, water: 1.2 }); party(p, 2.9, 4.0, -2.0, 0.85, 0xe4572e, 2.6); party(p, 4.3, 3.3, -2.4, 0.75, 0x3f9a6e, 2.2);
    M.pot(p, 1.6, -1.2, 0.85); M.glove(p, 3.5, 0, -0.4, 0.95, 0xe0607c, -0.35); M.wood(p, 1.3, 1.3, 1.3, 0.75, 0.66, 1.0, { turn: 0.5 }); M.spoon(p, -2.0, 0, 1.6, 0.9, 0.35); M.rball(p, -3.7, 0, 1.0, 0.7); M.book(p, 3.0, 0, 1.5, { turn: -0.35, w: 1.9 }); } },

  // ── 물체와 물질
  'o-desk': small(p => { desk(p, 0, 0, 1.1); }, { view: [4.6, 4], look: [0, 0.9, 0], elev: 0.34, turn: -0.45 }),
  'o-eraser': small(p => { const g = grp(p); g.scale.setScalar(1.6); P.eraser(g); }, { view: [4.4, 3], look: [0, 0.4, 0], elev: 0.6 }),
  'o-mirror': small(p => { const g = grp(p, 0, 1.6, 0); const f = torus(g, 1.05, 0.13, matte(0xb98553), 0, 0, 0); f.scale.y = 1.2; const c = mesh(g, new THREE.CircleGeometry(1.02, 64), new THREE.MeshPhysicalMaterial({ color: 0xcfe0e8, metalness: 0.55, roughness: 0.06, clearcoat: 1 })); c.scale.y = 1.2; for (const k of [0, 0.3]) line(g, [-0.6 + k, 0.1, 0.03], [-0.05 + k, 0.85, 0.03], new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.04); cyl(g, 0.12, 0.12, 0.45, matte(0xb98553), 0, -1.45, 0); cyl(p, 0.6, 0.7, 0.14, matte(0xb98553), 0, 0.07, 0); }, { view: [4.8, 4.8], look: [0, 1.5, 0], elev: 0.16, turn: 0.3 }),
  'o-milk': small(p => { M.glassCup(p, 0, 0, 0, { r: 0.95, h: 2.4 }); cyl(p, 0.86, 0.79, 1.4, matte(0xfdfcf7, { roughness: 0.35 }), 0, 0.88, 0); }, { view: [4, 4], look: [0, 1.2, 0] }),
  'o-pencil': small(p => { const g = grp(p); g.rotation.y = 0.95; P.pencil(g, 0, 0.2, 0, 3, 0.2); }, { view: [5, 3], look: [0, 0.2, 0], elev: 0.7 }),
  'o-flask': small(p => { const m = paint(0x3f8a62, { roughness: 0.3 }); lathe(p, [[0, 0], [0.62, 0], [0.7, 0.12], [0.7, 2.1], [0.55, 2.4], [0.38, 2.52], [0.38, 2.7], [0, 2.7]], m); cyl(p, 0.43, 0.43, 0.34, matte(0xf3ead6), 0, 2.86, 0); tube(p, [[-0.3, 3.0, 0], [-0.2, 3.34, 0], [0.2, 3.34, 0], [0.3, 3.0, 0]], 0.07, matte(0xb4512e)); cyl(p, 0.712, 0.712, 0.55, matte(0xf3ead6), 0, 1.15, 0); }, { view: [4, 4.4], look: [0, 1.7, 0], elev: 0.2 }),
  'o-block': small(p => { M.wood(p, 1.4, 1.4, 1.4, 0, 0.7, 0, { turn: 0.6 }); }),
  'o-spoon': small(p => { M.spoon(p, -0.2, 0, 0, 1.45, -0.5); }, { view: [5, 4], look: [0, 0.2, 0], elev: 0.72 }),
  'o-glass': small(p => { M.glassCup(p, 0, 0, 0, { r: 0.95, h: 2.4 }); }, { view: [4, 4], look: [0, 1.2, 0] }),
  'o-glove': one(rubberGlove, { view: [5, 5], look: [0.1, 1.5, 0], elev: 0.14 }),
  'o-basket': small(p => { M.basket(p, 0, 0, 1.2); }, { elev: 0.45, turn: -0.3 }),
  'o-book': small(p => { M.book(p, 0, 0, 0, { turn: -0.45, w: 2.5, d: 1.8, h: 0.6 }); }, { elev: 0.6, view: [5, 4], look: [0, 0.3, 0] }),
  'o-nail': small(p => { const g = grp(p); g.scale.setScalar(1.7); P.nail(g); }, { view: [5, 4], look: [0, 0.3, 0], elev: 0.7 }),
  'o-scissors': one(p => { const g = grp(p, 0.2, 0, 0); g.scale.setScalar(1.15); g.rotation.y = 0.15; P.scissors(g, 0.22); return { blade: [1.7, 0.2, 0.1], handle: [-1.6, 0.2, 0.55] }; }, { view: [6, 4], look: [0, 0.2, 0], elev: 0.85 }),
  'bike': one(p => M.bike(p), { view: [9, 6], look: [0, 1.6, 0], elev: 0.1, turn: 0.08, px: 190 }),
  'chair': one(p => { M.chair(p, 0, 0, 1, -0.55); return { seat: [0.55, 1.8, 0.7], leg: [-0.2, 0.7, 0.95], back: [0.3, 2.85, -0.4] }; }, { view: [5.4, 5.4], look: [0, 1.5, 0], elev: 0.3 }),

  // ── 막대 네 개
  'bars': one(p => four(p), { view: [6.4, 5], look: [0, 0.2, 0], elev: 0.75, turn: -0.35 }),
  'press-metal': press('metal', 0),
  'press-plastic': press('plastic', 0.03),
  'press-wood': press('wood', 0.09),
  'press-rubber': press('rubber', 0.24),
  'bend-metal': bendOne('metal', 0.02),
  'bend-plastic': bendOne('plastic', 0.07),
  'bend-wood': bendOne('wood', 0.12),
  'bend-rubber': bendOne('rubber', 0.66),
  'bend-a': bendOne('grey', 0.03),
  'bend-b': bendOne('grey', 0.66),
  'bend-c': bendOne('grey', 0.14),
  'float': floating(['metal', 'plastic', 'wood', 'rubber'], [false, false, true, false]),
  'float-q': floating(['grey', 'grey', 'grey', 'grey'], [false, false, true, false]),
  'see': one(p => { M.stripes(p, 0, 1.25, -0.6, 4.4, 2.5); ['metal', 'plastic', 'wood', 'rubber'].forEach((k, i) => { const g = grp(p, -1.5 + i * 1.0, 1.25, 0); g.rotation.z = H; M.stick(g, k, 0, 0, 0, { len: 2.3, t: 0.55 }); }); return { a: [-1.5, 0.1, 0.3], b: [-0.5, 0.1, 0.3], c: [0.5, 0.1, 0.3], d: [1.5, 0.1, 0.3] }; }, { view: [7, 5], look: [0, 1.2, 0], elev: 0.08 }),

  // ── 쓰임과 여러 재료
  'pot': one(p => { M.pot(p, 0, 0, 1.05); return { body: [-0.7, 0.6, 1.4], handle: [2.0, 1.15, 0], lid: [-0.6, 1.7, 0.5], knob: [0, 2.1, 0] }; }, { view: [6, 4.4], look: [0, 1, 0], elev: 0.34 }),
  'window': one(p => { M.windowFrame(p, 0, 0, 1.2); return { glass: [0.8, 2.0, 0.1], frame: [1.5, 0.8, 0.2] }; }, { view: [7, 7], look: [0, 1.6, 0], elev: 0.12, turn: 0.3 }),
  'tire': one(p => { M.tire(p, 0, 0, 1.15); }, { view: [5, 4.4], look: [0, 1.4, 0], elev: 0.18 }),
  'cup-glass': small(p => { M.glassCup(p, 0, 0, 0, { r: 0.9, h: 2.3, water: 1.2 }); }, { view: [4, 4], look: [0, 1.2, 0] }),
  'cup-plastic': small(p => { M.plasticCup(p, 0, 0, 0, { r: 0.9, h: 2.3 }); }, { view: [4, 4], look: [0, 1.2, 0] }),
  'cup-paper': small(p => { M.paperCup(p, 0, 0, 0, { r: 0.9, h: 2.3 }); }, { view: [4, 4], look: [0, 1.2, 0] }),
  'cup-metal': small(p => { M.metalCup(p, 0, 0, 0, { r: 0.9, h: 2.3 }); }, { view: [4, 4], look: [0, 1.2, 0] }),
  'glove-thin': one(p => { M.thinGlove(p, 0, 0, 0); }, { view: [5, 5], look: [0.1, 1.5, 0], elev: 0.14 }),
  'box-design': one(p => { const g = grp(p); vessel(g, [[0.001, 0.05], [1.3, 0.05], [1.38, 0.16], [1.45, 1.6]], { o: 0.2, lip: 0.07 }); const lid = grp(p, 0, 1.68, 0); cyl(lid, 1.52, 1.52, 0.2, paint(0x2f6b4a), 0, 0, 0); cyl(lid, 1.2, 1.2, 0.08, paint(0x3f8a62), 0, 0.13, 0); const b = torus(p, 1.36, 0.1, matte(0x3b3a39), 0, 0.14, 0); b.rotation.x = H; M.wood(p, 0.6, 0.6, 0.6, -0.4, 0.4, 0.1, { turn: 0.5 }); M.rball(p, 0.5, 0.1, -0.1, 0.34, 0xe0a52c); return { lid: [1.2, 1.8, 0.4], wall: [-1.38, 0.9, 0.4], base: [1.15, 0.14, 0.75] }; }, { view: [6, 4.6], look: [0, 0.9, 0], elev: 0.42 }),

  // ── 고체
  'solid-1': inBox(0),
  'solid-2': inBox(1),
  'solid-3': inBox(2),
  'sand-1': sandIn(0),
  'sand-2': sandIn(1),
  'grains': small(p => { M.grains(p, 0, 0, 0, 1.15); }, { view: [5, 4], look: [0, 0.7, 0], elev: 0.5, turn: 0.2 }),
  'stone': small(p => { boulder(p, 0, 0.8, 0, 1.15, 0x8f8a80); }, { view: [4.4, 4], look: [0, 0.8, 0] }),

  // ── 액체
  'juice-1': juice(0),
  'juice-2': juice(1),
  'juice-3': juice(2),
  'measure': measure(1.3),

  // ── 기체
  'cup-closed': cupAir(false),
  'cup-hole': cupAir(true),
  'float-up': float(false),
  'float-down': float(true),
  'balloon-round': small(p => { party(p, 0, 2.0, 0, 1.15, 0xe4572e, 0.7); }, { view: [4.4, 4.6], look: [0, 1.7, 0], elev: 0.1, ground: 0 }),
  'bottle-a': squeeze(false),
  'bottle-b': squeeze(true),
  'syringe-a': pipes(0.85, 0.12),
  'syringe-b': pipes(0.2, 0.78),

  'cupq-a': cupWait(false),
  'cupq-b': cupWait(true),

  // ── 융합 읽기: 한옥
  'hanok': one(p => { box(p, 7.4, 0.3, 3.6, matte(0xbfb6a3), 0, 0.15, 0, 0.05); for (const x of [-2.9, -0.95, 1.0, 2.95]) { boulder(p, x, 0.45, 1.15, 0.33, 0x8f8a80, false); M.wood(p, 0.34, 2.2, 0.34, x, 1.75, 1.15, { c: 0x9a6838 }); }
    for (const x of [-1.92, 0.02, 1.97]) box(p, 1.72, 2.1, 0.18, hanokWall, x, 1.75, 0.5, 0.02);
    for (const x of [-0.35, 0.39]) { box(p, 0.68, 1.55, 0.06, matte(0xfbf5e6), x, 1.55, 0.63, 0.01); for (let i = -1; i <= 1; i++) box(p, 0.035, 1.55, 0.03, matte(0x7a4f2b), x + i * 0.21, 1.55, 0.68, 0.005); for (let i = -3; i <= 3; i++) box(p, 0.68, 0.035, 0.03, matte(0x7a4f2b), x, 1.55 + i * 0.23, 0.68, 0.005); for (const s of [-1, 1]) box(p, 0.06, 1.62, 0.06, matte(0x7a4f2b), x + s * 0.34, 1.55, 0.67, 0.01); }
    M.wood(p, 6.6, 0.16, 1.0, 0, 0.72, 1.35, { c: 0xb98653 }); M.wood(p, 6.6, 0.26, 0.4, 0, 2.93, 1.15, { c: 0x8a5a33 });
    const roof = matte(0x4a4f55, { roughness: 0.8 }), tile = matte(0x62686f, { roughness: 0.75 }); for (const s of [1, -1]) { const g = grp(p, 0, 3.75, 0.1); g.rotation.x = s * 0.55; box(g, 7.6, 0.16, 1.9, roof, 0, 0, s * 0.82, 0.03); for (let i = 0; i < 25; i++) { const c = cyl(g, 0.085, 0.085, 1.9, tile, -3.6 + i * 0.3, 0.1, s * 0.82, 12); c.rotation.x = H; if (s > 0) ball(g, -3.6 + i * 0.3, 0.1, 1.77, 0.11, matte(0x747a80)); } } const r = cyl(p, 0.17, 0.17, 7.9, roof, 0, 4.28, 0.1, 16); r.rotation.z = H;
    function ball(g, x, y, z, q, m) { const b = mesh(g, new THREE.SphereGeometry(q, 16, 10), m, x, y, z); b.scale.z = 0.5; return b; }
    return { pillar: [-2.9, 1.9, 1.35], stone: [-2.9, 0.45, 1.5], wall: [-1.9, 1.7, 0.62], paper: [0.38, 1.9, 0.7], tile: [2.6, 3.9, 1.0], floor: [2.2, 0.72, 1.85] }; }, { view: [11.6, 7], look: [0, 2.2, 0], elev: 0.2, turn: 0.2, px: 180 }),
  'house-paper': small(p => { M.wood(p, 0.22, 2.8, 0.22, -1.1, 1.4, 0, { c: 0x7a4f2b }); M.wood(p, 0.22, 2.8, 0.22, 1.1, 1.4, 0, { c: 0x7a4f2b }); M.wood(p, 2.4, 0.22, 0.24, 0, 2.8, 0, { c: 0x7a4f2b }); M.wood(p, 2.4, 0.22, 0.24, 0, 0.12, 0, { c: 0x7a4f2b }); box(p, 2.0, 2.45, 0.05, new THREE.MeshBasicMaterial({ color: 0xfbf0d2, toneMapped: false }), 0, 1.46, -0.04, 0.01); for (let i = -2; i <= 2; i++) box(p, 0.05, 2.45, 0.05, matte(0x8a5a33), i * 0.34, 1.46, 0.02, 0.005); for (const y of [0.7, 1.46, 2.22]) box(p, 2.0, 0.05, 0.05, matte(0x8a5a33), 0, y, 0.02, 0.005); }, { view: [5, 4.6], look: [0, 1.5, 0], elev: 0.06 }),

  // ── 융합 읽기: 바퀴
  'wheel-wood': small(p => { const g = grp(p, 0, 1.5, 0); const m = matte(0xb98653, { roughness: 0.7 }); torus(g, 1.25, 0.2, m, 0, 0, 0); torus(g, 1.46, 0.055, metal(0x6d747c), 0, 0, 0); N8(i => { const a = i * PI / 4; line(g, [0, 0, 0], [Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0], m, 0.1); }); const h = cyl(g, 0.32, 0.32, 0.5, matte(0x8a5a33), 0, 0, 0); h.rotation.x = H; }, { view: [4.8, 4.6], look: [0, 1.5, 0], elev: 0.14, turn: 0.35 }),
  'wheel-solid': small(p => { const g = grp(p, 0, 1.5, 0); torus(g, 1.22, 0.27, matte(0x3b3a39, { roughness: 0.85 }), 0, 0, 0); torus(g, 0.98, 0.07, metal(0xc3ccd6), 0, 0, 0); N8(i => { const a = i * PI / 4; line(g, [0, 0, 0], [Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0], metal(0xc3ccd6), 0.035); }); const h = cyl(g, 0.2, 0.2, 0.5, metal(0x8d97a2), 0, 0, 0); h.rotation.x = H; }, { view: [4.8, 4.6], look: [0, 1.5, 0], elev: 0.14, turn: 0.35 }),
  // 공기 타이어: 고리는 온전히 두고 오른쪽 위 한 곳만 앞쪽 반을 잘라 내 고무 껍질과 빈 속을 보인다
  'wheel-air': one(p => { const g = grp(p, 0, 1.65, 0), a0 = PI * 0.02, gap = PI * 0.56, R = 1.14, q = 0.46, iq = q * 0.66;
    const k = matte(0x3b3a39, { roughness: 0.82, side: THREE.DoubleSide }), wall = matte(0x77736e, { roughness: 0.7, side: THREE.DoubleSide }), air = new THREE.MeshBasicMaterial({ color: 0xcfe8f7, side: THREE.DoubleSide });
    mesh(g, new THREE.TorusGeometry(R, q, 40, 140, PI * 2 - gap), k).rotation.z = a0 + gap;
    const back = new THREE.TorusGeometry(R, q, 40, 60, gap).toNonIndexed(), v = back.attributes.position.array, keep = [];
    for (let i = 0; i < v.length; i += 9) if (v[i + 2] <= 0.001 && v[i + 5] <= 0.001 && v[i + 8] <= 0.001) keep.push(...v.slice(i, i + 9));
    const half = new THREE.BufferGeometry(); half.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3)); half.computeVertexNormals(); mesh(g, half, k).rotation.z = a0;
    const face = (r0, r1, m, z) => { mesh(g, new THREE.RingGeometry(r0, r1, 80, 1, a0, gap), m).position.z = z; };
    face(R - q, R - iq, wall, 0.004); face(R + iq, R + q, wall, 0.004); face(R - iq, R + iq, air, 0);
    for (const a of [a0, a0 + gap]) { const o = grp(g, Math.cos(a) * R, Math.sin(a) * R, 0); o.rotation.z = a; const c = grp(o); c.rotation.x = -H; mesh(c, new THREE.RingGeometry(iq, q, 40, 1, PI, PI), wall); mesh(c, new THREE.CircleGeometry(iq, 40, PI, PI), air); }
    torus(g, 0.66, 0.08, metal(0xc3ccd6), 0, 0, 0); N8(i => { const a = i * PI / 4; line(g, [0, 0, 0], [Math.cos(a) * 0.64, Math.sin(a) * 0.64, 0], metal(0xc3ccd6), 0.035); }); const h = cyl(g, 0.2, 0.2, 0.5, metal(0x8d97a2), 0, 0, 0); h.rotation.x = H;
    const m = a0 + gap * 0.5; return { air: [Math.cos(m) * R, 1.65 + Math.sin(m) * R, 0], rubber: [-1.45, 2.4, 0.2] }; }, { view: [5.3, 5.5], look: [0, 1.65, 0], elev: 0.14, turn: 0.2 }),

  // ── 창의 탐구
  'egg-1': egg(1),
  'egg-2': egg(2),
  'egg-3': egg(3),
  'egg-4': egg(4),
};
function N8(f) { for (let i = 0; i < 8; i++) f(i); }
