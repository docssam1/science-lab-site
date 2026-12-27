// 5-2 3단원 「날씨와 우리 생활」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import { beaker, pool, ice, dew, drop, ball, seed, dish, steam, cloud as puffAt } from './parts-water.js';
import { hanger } from './parts-s42-u04.js';
import { thermometer } from './parts-s62-u01.js';
import * as W from './parts-s52-u03.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const { land, tree, house, child, fbm, noise, ss, mix, cl, N, reeds, pebble } = A;
const PI = Math.PI, H = PI / 2;
const one = (build, o = {}) => ({ elev: 0.42, turn: -0.3, px: 200, view: [10, 9], look: [0, 1.2, 0], ground: 0.2, ...o, build });
const lerpC = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), cl(t));

// ── 바닷가 단면: 왼쪽 바다, 오른쪽 육지
const coast = night => one(p => {
  const dim = c => night ? lerpC(c, 0x1d2a4a, 0.42) : new THREE.Color(c);
  const h = (x, z) => mix(-0.55, 0.42, ss(-1.0, 0.7, x + 0.18 * Math.sin(z * 1.8))) + 0.05 * fbm(x * 2, z * 2);
  land(p, { w: 11, d: 3.8, n: 200, h, base: -1.0, water: () => 0.1, wcolor: night ? () => 0x1d4a80 : null, color: (x, z, y) => dim(y < 0.3 ? 0xe8cf9f : lerpC(0x8fbf5c, 0x6fa046, 0.5 + fbm(x * 2, z * 2) * 2).getHex()), layers: [0xb98553, 0x9b6a40, 0xc79a66, 0x86603f] });
  const g = grp(p); house(g, 2.0, 0.42, -0.5, 1.0); house(g, 3.55, 0.42, 0.3, 0.9, { roof: 0x2f6b4a }); house(g, 4.6, 0.42, -0.9, 0.8, { roof: 0x7b3446 }); tree(g, 1.2, 0.42, 0.7, 0.8); tree(g, 4.7, 0.42, 0.8, 0.9, 1); tree(g, 2.9, 0.42, -1.2, 0.9);
  if (night) g.traverse(o => { if (o.isMesh) o.material.color.lerp(new THREE.Color(0x1d2a4a), 0.3); });
  if (night) for (const [x, y, z] of [[2.25, 0.78, -0.08], [3.77, 0.74, 0.7]]) box(p, 0.22, 0.2, 0.04, new THREE.MeshBasicMaterial({ color: 0xffdf7a, toneMapped: false }), x, y, z, 0.01);
  const b = grp(p, -3.4, 0.14, 0.5); box(b, 1.1, 0.24, 0.42, paint(night ? 0x7a3a22 : 0xc4431f), 0, 0.08, 0, 0.1); line(b, [0, 0.1, 0], [0, 1.0, 0], matte(0x8a5a33), 0.03); const s = new THREE.Shape([[0, 0], [0.55, 0], [0, 0.7]].map(q => new THREE.Vector2(...q))); mesh(b, new THREE.ShapeGeometry(s), matte(night ? 0xaab4c8 : 0xfbf4e2, { side: THREE.DoubleSide }), 0.05, 0.3, 0);
  return { sea: [-3.0, 0.1, 1.9], land: [3.0, 0.42, 1.9], sL: [-3.3, 1.15, 0.6], sH: [-3.3, 2.75, 0.6], lL: [3.0, 1.75, 0.6], lH: [3.0, 2.9, 0.6], mid: [0, 1.1, 0.6] };
}, { elev: 0.2, turn: -0.12, view: [12.5, 7], look: [0, 1.4, 0], px: 170, ground: 0 });

// ── 모형실험: 모래 그릇과 물 그릇, 전등
const tray = (g, x, sand) => { const t = grp(g, x, 0, 0); box(t, 2.3, 0.1, 1.7, paint(0xe9e4d8), 0, 0.05, 0, 0.04); for (const s of [-1, 1]) { box(t, 2.3, 0.55, 0.09, glass(0xcfe9f5, 0.32), 0, 0.37, s * 0.83, 0.03); box(t, 0.09, 0.55, 1.6, glass(0xcfe9f5, 0.32), s * 1.11, 0.37, 0, 0.03); }
  if (sand) { box(t, 2.1, 0.34, 1.54, matte(0xd9b36f), 0, 0.27, 0, 0.04); N(260, i => ball(t, (seed(i) - 0.5) * 2, 0.45, (seed(i + 4) - 0.5) * 1.45, 0.028, 0.018, 0.028, matte([0xc69a55, 0xeacb8c, 0xb98a48][i % 3]))); }
  else { const w = box(t, 2.1, 0.34, 1.54, new THREE.MeshPhysicalMaterial({ color: 0x4fabd9, transparent: true, opacity: 0.8, roughness: 0.1, clearcoat: 1 }), 0, 0.27, 0, 0.02); w.userData.noShadow = true; }
  return t; };
const lamp = p => { const g = grp(p, 0, 0, -1.55); cyl(g, 0.55, 0.62, 0.16, paint(0x2f6b4a), 0, 0.08, 0); tube(g, [[0, 0.1, 0], [0, 2.2, -0.05], [0, 3.1, 0.55], [0, 3.05, 1.25]], 0.07, metal()); const h = grp(g, 0, 2.86, 1.5); lathe(h, [[0.16, 0.42], [0.3, 0.34], [0.75, -0.18], [0.7, -0.2], [0.26, 0.3], [0.12, 0.36]], paint(0x2f6b4a, { side: THREE.DoubleSide }), 0, 0, 0); ball(h, 0, 0.02, 0, 0.26, 0.26, 0.26, new THREE.MeshBasicMaterial({ color: 0xfff2a8, toneMapped: false })); };
// 유리병 안 안개. cold면 뚜껑 접시에 얼음
const jar = cold => one(p => {
  lathe(p, [[0, 0.02], [1.2, 0.02], [1.32, 0.14], [1.32, 3.1]], glass(0xcfe9f5, 0.22), 0, 0, 0).renderOrder = 4; torus(p, 1.32, 0.045, paint(0x8fb6c8), 0, 3.1, 0).rotation.x = H; torus(p, 1.27, 0.03, paint(0x8fb6c8), 0, 0.1, 0).rotation.x = H;
  for (const k of [-1, 1]) line(p, [k * 1.32, 0.14, 0], [k * 1.32, 3.1, 0], glass(0xffffff, 0.6), 0.02);
  pool(p, 1.27, 0.08, 0.62);
  if (cold) { N(150, i => { const a = seed(i) * 2 * PI, r = 1.0 * Math.sqrt(seed(i + 3)), y = 1.5 + 1.45 * Math.pow(seed(i + 8), 0.55); puffAt(p, Math.sin(a) * r, y, Math.cos(a) * r, 0.78, 0.24, 0xb6c2c9); });
    const tr = grp(p, 0, 3.14, 0); lathe(tr, [[0, 0.03], [1.25, 0.03], [1.48, 0.34], [1.55, 0.36]], metal(0xc9d0d8, { side: THREE.DoubleSide }), 0, 0, 0); [[-0.62, 0.3, 0.1], [0.1, 0.3, -0.4], [0.7, 0.3, 0.15], [0.02, 0.3, 0.55], [0, 0.72, 0.05], [-0.55, 0.3, -0.5], [0.55, 0.3, -0.55]].forEach(([x, y, z], i) => ice(tr, x, y, z, 0.52, { rot: [0.2 * i, i, 0.1] })); }
  else { torus(p, 1.32, 0.06, metal(), 0, 3.1, 0).rotation.x = H; }
  return { fog: [0.3, 2.3, 1.0], water: [0.5, 0.4, 1.25], ice: [0.55, 3.6, 0.6], wall: [-1.3, 1.6, 0.2] };
}, { elev: 0.3, turn: -0.2, view: [5.6, 6.4], look: [0, 2.0, 0] });
// 얼음물이 든 병과 실온의 물이 든 병
const cup = cold => one(p => {
  beaker(p, 0, 0, 0, { r: 1.05, h: 2.9, marks: false, spout: false }); pool(p, 0.98, 0.08, 2.2);
  if (cold) { [[-0.4, 2.0, 0.2], [0.4, 2.15, -0.1], [0.05, 1.75, 0.45], [-0.1, 2.35, -0.3]].forEach(([x, y, z], i) => ice(p, x, y, z, 0.52, { rot: [0.3 * i, i, 0.2] })); dew(p, 1.06, 0.3, 2.25, 85, 0.058); }
  dish(p, 0, 0, 1.55);
  return { drop: [0.45, 1.0, 1.0], water: [-0.6, 0.8, 0.9], ice: [0.4, 2.2, 0.6], out: [-1.05, 2.6, 0.2] };
}, { elev: 0.3, turn: 0, view: [4.6, 4.8], look: [0, 1.4, 0] });

// ── 이슬·안개·구름
const meadow = one(p => {
  box(p, 6.4, 0.3, 2.6, matte(0x6b4a2f), 0, -0.18, 0, 0.14);
  N(150, i => W.blade(p, (seed(i) - 0.5) * 6, (seed(i + 9) - 0.5) * 2.2 - 0.3, { h: 0.5 + 0.7 * seed(i + 3), lean: 0.3 + 0.5 * seed(i + 5), turn: seed(i + 7) * 6.28, w: 0.07, c: [0x5e9a3c, 0x74ad48, 0x4a8434][i % 3] }));
  [[-1.7, 3.3, 0.75, -0.25, 1], [-0.4, 3.9, 0.45, 0.2, 2], [0.7, 3.4, 0.7, -0.1, 3], [1.9, 2.8, 0.9, 0.25, 4]].forEach(([x, h, lean, turn, sd]) => W.blade(p, x, 0.6, { h, lean, turn, w: 0.27, dews: 8, sd }));
  return { dew: [0.95, 2.4, 0.7], leaf: [-1.5, 1.2, 0.7] };
}, { elev: 0.16, turn: 0, view: [8, 5.4], look: [0, 1.8, 0], px: 190 });
const spider = one(p => { W.web(p, 0, 2.6, 0, 2.2); line(p, [-3.2, 0, 0], [-2.55, 5.0, 0], matte(0x7b5535), 0.1); line(p, [3.2, 0, 0], [2.6, 4.9, 0], matte(0x7b5535), 0.1); line(p, [-2.6, 4.6, 0], [2.6, 4.7, 0], matte(0x7b5535), 0.05); return { drop: [1.2, 2.0, 0] }; }, { elev: 0.05, turn: 0, view: [8, 6.6], look: [0, 2.6, 0], ground: 0 });
const hills = (p, fog) => {
  const h = (x, z) => 0.18 + 2.5 * Math.exp(-(((x + 3.0) / 1.7) ** 2) - (((z + 0.9) / 1.2) ** 2)) + 2.0 * Math.exp(-(((x - 3.2) / 1.6) ** 2) - (((z + 0.7) / 1.3) ** 2)) + 0.1 * fbm(x * 1.5, z * 1.5);
  land(p, { w: 10, d: 4.4, n: 190, h, base: -0.6, color: (x, z) => lerpC(0x8fbf5c, 0x55853c, 0.45 + fbm(x * 1.6, z * 1.6) * 2) });
  N(110, i => { const x = (seed(i + 2) - 0.5) * 9.4, z = (seed(i + 41) - 0.5) * 3.9; if (h(x, z) > 0.45) tree(p, x, h(x, z) - 0.03, z, 0.42, i % 3 ? 1 : 0); });
  house(p, -0.6, h(-0.6, 0.6), 0.6, 0.62); house(p, 0.55, h(0.55, 0.2), 0.2, 0.55, { roof: 0x2f6b4a }); for (const [x, z] of [[0.1, 1.2], [1.2, 1.0], [-1.4, 1.1]]) tree(p, x, h(x, z), z, 0.5);
  if (fog) W.fogLayer(p, -2.3, 2.4, 0.35, 0.8, -1.2, 1.6, 230, 0.26, 1.2);
  return h;
};
const scapeFog = one(p => { hills(p, true); return { fog: [0.9, 0.8, 1.3], hill: [-3.0, 2.5, -0.9] }; }, { elev: 0.32, turn: -0.14, view: [11.6, 7], look: [0, 1.0, 0], px: 180, ground: 0 });
const scapeAll = one(p => { hills(p, true); W.puffy(p, -0.6, 4.1, -0.6, 1.25); W.puffy(p, 2.5, 4.5, -1.4, 0.75); return { fog: [0.9, 0.75, 1.3], cloud: [-0.3, 4.1, 0.1], grass: [2.6, 0.45, 1.7] }; }, { elev: 0.18, turn: -0.14, view: [11.6, 8.4], look: [0, 2.0, 0], px: 180, ground: 0 });
const skyCloud = one(p => { W.puffy(p, 0, 0, 0, 1.6); W.puffy(p, 2.9, 0.9, -1, 0.8); W.puffy(p, -2.9, -0.5, -0.5, 0.7); return {}; }, { elev: 0.05, turn: 0, view: [9, 4.4], look: [0, 0.2, 0], ground: 0 });

// ── 맑은 날과 비 오는 날
const town = (p, wet) => {
  const h = () => 0.1;
  land(p, { w: 7, d: 3.6, n: 100, h, base: -0.5, color: (x, z) => Math.abs(z - 1.0) < 0.38 ? (wet ? 0x8f8f8c : 0xcfc3a8) : lerpC(wet ? 0x6f9050 : 0x93c25e, wet ? 0x557a3c : 0x72a548, 0.5 + fbm(x * 2, z * 2) * 2) });
  house(p, -1.9, 0.1, -0.4, 1.0); house(p, 0.1, 0.1, -0.8, 0.9, { roof: 0x2f6b4a }); tree(p, -3.0, 0.1, 0.1, 0.9, 1); tree(p, 1.6, 0.1, -0.2, 1.0); tree(p, 2.9, 0.1, -0.9, 0.8);
  if (wet) { W.puffy(p, -1.5, 3.5, -0.4, 1.15, { dark: 0.55 }); W.puffy(p, 1.3, 3.75, -0.7, 1.3, { dark: 0.7 }); W.rain(p, -3.0, 3.0, 0.5, 2.9, -0.8, 1.6, 150, 1.2); for (const [x, z, r] of [[-0.6, 1.0, 0.5], [1.7, 1.1, 0.35]]) { const m = cyl(p, r, r, 0.012, paint(0x9fc9e0, { roughness: 0.08 }), x, 0.115, z); m.scale.z = 0.45; }
    child(p, 0.9, 1.0, { hands: [[-0.3, 1.45, 0.35], [0.45, 1.0, 0.1]] }).scale.setScalar(0.62); const u = grp(p, 0.73, 0.1, 1.22); line(u, [0, 0.85, 0], [0, 1.95, 0], metal(), 0.028); const c = mesh(u, new THREE.SphereGeometry(0.78, 40, 16, 0, 2 * PI, 0, PI * 0.34), matte(0xe9b949, { side: THREE.DoubleSide }), 0, 1.36, 0); c.scale.y = 0.95; }
  else { W.sun(p, 2.3, 3.6, -0.8, 0.45); W.puffy(p, -1.9, 3.5, -1, 0.5); const c = child(p, 0.9, 1.0, {}); c.scale.setScalar(0.62); }
};
const townOpt = { elev: 0.24, turn: -0.18, view: [8.4, 7], look: [0, 1.7, 0], px: 180, ground: 0 };

// ── 날씨와 생활
const laundry = one(p => { for (const x of [-2.1, 2.1]) { line(p, [x, 0, 0], [x, 2.9, 0], metal(), 0.07); line(p, [x, 0.05, -0.6], [x, 0.05, 0.6], metal(), 0.07); } line(p, [-2.2, 2.85, 0], [2.2, 2.85, 0], metal(), 0.05);
  hanger(p, -1.25, 2.8, 0, 1.0, 0xc4431f); hanger(p, 0, 2.8, 0, 1.0, 0xfbf7ee, { long: 1.25 }); hanger(p, 1.25, 2.8, 0, 1.0, 0x2f8a5b, { sleeve: 1.0 }); return {}; }, { elev: 0.16, turn: -0.3, view: [6.6, 4.8], look: [0, 1.6, 0] });
const humid = one(p => { lathe(p, [[0, 0], [0.95, 0], [1.05, 0.2], [1.0, 1.3], [0.72, 1.7], [0.28, 1.82], [0.2, 2.05], [0, 2.05]], paint(0xf3efe4), 0, 0, 0); torus(p, 1.03, 0.05, paint(0x2f6b4a), 0, 0.45, 0).rotation.x = H; cyl(p, 0.14, 0.14, 0.06, paint(0x2f6b4a), 0, 1.0, 1.02).rotation.x = H; steam(p, 0, 2.2, 0, 14, 1.1, 0xc3d3da); return {}; }, { elev: 0.2, view: [5.4, 6], look: [0, 2.0, 0] });
const greenhouse = one(p => { box(p, 5.4, 0.22, 3.0, matte(0x8a6138), 0, 0.11, 0, 0.08); N(3, r => N(8, i => { const x = -2.2 + i * 0.63, z = -0.85 + r * 0.85; N(5, k => { const m = ball(p, x + Math.cos(k * 1.26) * 0.13, 0.36, z + Math.sin(k * 1.26) * 0.13, 0.16, 0.07, 0.1, matte([0x5e9a3c, 0x74ad48][k % 2])); m.rotation.y = -k * 1.26; }); }));
  for (const z of [-1.45, -0.5, 0.45, 1.4]) tube(p, N(13, i => { const a = PI * i / 12; return [-2.65 * Math.cos(a), 0.2 + 2.3 * Math.sin(a), z]; }), 0.045, metal());
  const film = mesh(p, new THREE.CylinderGeometry(1, 1, 2.85, 48, 1, true, -H, PI), glass(0xdff2f7, 0.14), 0, 0.2, -0.02); film.rotation.x = -H; film.scale.set(2.65, 1, 2.3); film.userData.noShadow = true; return {}; }, { elev: 0.3, turn: -0.5, view: [8.6, 6], look: [0, 1.2, 0] });
const kid = o => one(p => { const c = child(p, 0, 0, o.pose || {}); o.add?.(p, c); return {}; }, { elev: 0.14, turn: -0.2, view: [5, 5.4], look: [0, 1.8, 0] });
const kidWarm = kid({ pose: { shirt: 0xb4512e }, add: p => { torus(p, 0.27, 0.11, matte(0xd9a441), 0, 1.84, 0.02).rotation.x = H; tube(p, [[0.14, 1.82, 0.26], [0.2, 1.5, 0.36], [0.24, 1.18, 0.34]], 0.09, matte(0xd9a441)); const hat = mesh(p, new THREE.SphereGeometry(0.47, 36, 18, 0, 2 * PI, 0, PI * 0.42), matte(0x2f6b4a), 0, 2.28, 0); hat.rotation.x = -0.2; ball(p, 0, 2.8, -0.12, 0.13, 0.13, 0.13, matte(0xfbf4e2)); } });
const kidSun = kid({ pose: { shirt: 0xf2c14e, hands: [[-0.55, 1.0, 0.1], [0.34, 1.82, 0.52]] }, add: p => { const hat = grp(p, 0, 2.5, 0.0); const c = mesh(hat, new THREE.SphereGeometry(0.46, 36, 18, 0, 2 * PI, 0, H), matte(0xfbf4e2), 0, 0, 0); c.scale.y = 0.75; cyl(hat, 0.75, 0.75, 0.04, matte(0xfbf4e2), 0, 0, 0); torus(hat, 0.45, 0.04, matte(0x2f6b4a), 0, 0.05, 0).rotation.x = H; cyl(p, 0.13, 0.13, 0.42, paint(0x4aa8da), 0.36, 1.86, 0.62); cyl(p, 0.06, 0.06, 0.09, paint(0x2f6b4a), 0.36, 2.11, 0.62); } });

// ── 풍향계 만들기
const vaneArrow = (g, y = 0) => { line(g, [-1.7, y, 0], [1.6, y, 0], paint(0xf4f1ea), 0.085); const shape = pts => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(q => new THREE.Vector2(...q))), { depth: 0.06, bevelEnabled: false }); mesh(g, shape([[0, 0.34], [0.72, 0], [0, -0.34]]), paint(0xc4431f), 1.45, y, -0.03); mesh(g, shape([[-0.75, 0.66], [0.3, 0.1], [0.3, -0.1], [-0.75, -0.66], [-0.45, 0]]), paint(0x2f6b4a), -1.65, y, -0.03); };
const vaneStand = (g, turn) => { cyl(g, 1.25, 1.3, 0.14, paint(0xfbf7ee), 0, 0.07, 0); const c = document.createElement('canvas'); c.width = c.height = 512; const q = c.getContext('2d'); q.strokeStyle = '#8a7f68'; q.lineWidth = 6; q.beginPath(); q.moveTo(256, 90); q.lineTo(256, 422); q.moveTo(90, 256); q.lineTo(422, 256); q.stroke(); q.fillStyle = '#22303a'; q.font = '800 70px Pretendard, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (const [t, x, y] of [['북', 256, 50], ['남', 256, 462], ['서', 50, 256], ['동', 462, 256]]) q.fillText(t, x, y); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; mesh(g, new THREE.CircleGeometry(1.22, 64), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }), 0, 0.145, 0).rotation.x = -H;
  ball(g, 0, 0.26, 0, 0.3, 0.2, 0.3, matte(0x7aa8c4)); line(g, [0, 0.3, 0], [0, 1.7, 0], paint(0xd9a441), 0.075); mesh(g, new THREE.ConeGeometry(0.075, 0.2, 12), matte(0x3a2b22), 0, 1.8, 0); const v = grp(g, 0, 2.05, 0); v.rotation.y = turn; cyl(v, 0.12, 0.12, 0.55, paint(0x28406e), 0, -0.16, 0); vaneArrow(v, 0.2); };

export const SCENES = {
  'opener': one(p => { p.parent.background = W.skyTex('#6fb1e3', '#e9f5fb'); const h = (x, z) => mix(-0.5, 0.35, ss(-1.6, 0.2, x + 0.3 * Math.sin(z * 1.4))) + 1.7 * Math.exp(-(((x - 4.2) / 1.4) ** 2) - (((z + 1.6) / 1.2) ** 2)); land(p, { w: 22, d: 13, n: 480, h, base: -4.0, water: () => 0.08, color: (x, z, y) => y < 0.24 ? 0xe8cf9f : lerpC(0x8fbf5c, 0x5f9342, 0.5 + fbm(x * 2, z * 2) * 2) }); house(p, 1.3, h(1.3, 0.2), 0.2, 0.95); house(p, 2.7, h(2.7, 0.9), 0.9, 0.85, { roof: 0x2f6b4a }); house(p, 1.9, h(1.9, -1.3), -1.3, 0.8, { roof: 0x7b3446 }); N(40, i => { const x = 0.6 + 4.2 * seed(i), z = -2.2 + 1.5 * seed(i + 7); if (h(x, z) > 0.55) tree(p, x, h(x, z), z, 0.55, i % 2); }); tree(p, 0.7, 0.35, 1.4, 0.7); tree(p, 3.9, 0.35, 1.3, 0.8, 1);
    W.sun(p, -0.4, 4.8, -1.5, 0.6); W.puffy(p, -3.2, 4.3, -1, 1.0); W.puffy(p, 3.0, 4.7, -1.2, 1.1, { dark: 0.45 }); W.rain(p, 2.0, 4.1, 2.8, 4.1, -1.5, -0.6, 55, 1.2); const b = grp(p, -3.4, 0.1, 0.9); box(b, 1.2, 0.26, 0.46, paint(0xc4431f), 0, 0.08, 0, 0.1); line(b, [0, 0.1, 0], [0, 1.15, 0], matte(0x8a5a33), 0.03); const s = new THREE.Shape([[0, 0], [0.6, 0], [0, 0.82]].map(q => new THREE.Vector2(...q))); mesh(b, new THREE.ShapeGeometry(s), matte(0xfbf4e2, { side: THREE.DoubleSide }), 0.05, 0.3, 0); return {}; }, { bleed: true, elev: 0.3, turn: -0.16, view: [11.4, 9.5], look: [0.1, 1.8, 0], px: 170, ground: 0 }),
  'i-thermo': one(p => { thermometer(p, 0, 1.6, 0, 2.3); box(p, 1.2, 0.2, 0.7, paint(0x8a5a33), 0, 0.1, 0, 0.06); return {}; }, { elev: 0.12, turn: -0.15, view: [3.4, 4.6], look: [0, 1.5, 0] }),
  'i-hygro': one(p => { W.hygrometer(p); return {}; }, { elev: 0.22, turn: -0.3, view: [3.4, 3.4], look: [0, 1.0, 0] }),
  'i-vane': one(p => { W.weathervane(p, { turn: 0.25 }); return { arrow: [1.2, 2.78, 0], tail: [-1.2, 2.9, 0] }; }, { elev: 0.3, turn: 0.1, view: [5.4, 5.6], look: [0, 1.6, 0] }),
  'i-anemo': one(p => { W.anemometer(p); return {}; }, { elev: 0.34, turn: -0.3, view: [4.6, 4.8], look: [0, 1.6, 0] }),
  'i-gauge': one(p => { W.raingauge(p); return { water: [0, 0.75, 0.58], mark: [0, 1.7, 0.6] }; }, { elev: 0.26, turn: 0, view: [3.4, 3.8], look: [0, 1.3, 0] }),
  'laundry': laundry,
  'humid': humid,
  'greenhouse': greenhouse,
  'kid-warm': kidWarm,
  'kid-sun': kidSun,
  'cup-cold': cup(true),
  'cup-room': cup(false),
  'jar-ice': jar(true),
  'jar-plain': jar(false),
  'meadow': meadow,
  'web': spider,
  'scape-fog': scapeFog,
  'scape-all': scapeAll,
  'cloud': skyCloud,
  'coast-day': coast(false),
  'coast-night': coast(true),
  'model': one(p => { tray(p, -1.45, true); tray(p, 1.45, false); lamp(p); thermometer(p, -2.45, 0.95, 0.4, 0.95); thermometer(p, 2.45, 0.95, 0.4, 0.95); return { sand: [-1.4, 0.48, 0.5], water: [1.4, 0.44, 0.5], lamp: [0, 2.9, 0.0], th: [-2.45, 1.45, 0.45], th2: [2.45, 1.45, 0.45], sandAir: [-1.45, 1.15, 0], waterAir: [1.45, 1.15, 0] }; }, { elev: 0.3, turn: 0, view: [7.6, 5.2], look: [0, 1.5, 0] }),
  'model-smoke': one(p => { tray(p, -1.45, true); tray(p, 1.45, false); lamp(p); thermometer(p, -2.45, 0.95, 0.4, 0.95); thermometer(p, 2.45, 0.95, 0.4, 0.95);
    cyl(p, 0.2, 0.24, 0.12, paint(0x8a5a33), 0.12, 0.06, 0.65); line(p, [0.12, 0.1, 0.65], [0.12, 0.92, 0.65], matte(0x7a4a2a), 0.028); ball(p, 0.12, 0.94, 0.65, 0.05, 0.05, 0.05, new THREE.MeshBasicMaterial({ color: 0xff6a2a, toneMapped: false }));
    const way = [[0.12, 1.02], [-0.05, 1.22], [-0.35, 1.3], [-0.75, 1.32], [-1.15, 1.42], [-1.4, 1.65], [-1.48, 1.95], [-1.42, 2.3]];
    N(64, i => { const t = i / 63 * (way.length - 1), k = Math.min(way.length - 2, Math.floor(t)), f = t - k, x = way[k][0] + (way[k + 1][0] - way[k][0]) * f, y = way[k][1] + (way[k + 1][1] - way[k][1]) * f; puffAt(p, x + (seed(i) - 0.5) * 0.07, y + (seed(i + 5) - 0.5) * 0.09, 0.65, 0.2 + i * 0.006, 0.5 - i * 0.004, 0x6f777e); });
    return { sand: [-1.4, 0.48, 0.5], water: [1.4, 0.44, 0.5], lamp: [0, 2.9, 0.0], th: [-2.45, 1.45, 0.45], smoke: [-0.74, 1.36, 0.65], incense: [0.14, 0.6, 0.68] }; }, { elev: 0.3, turn: 0, view: [7.6, 5.2], look: [0, 1.5, 0] }),
  'town-sun': one(p => { town(p, false); return { sky: [-0.4, 3.0, 0] }; }, townOpt),
  'town-rain': one(p => { town(p, true); return { sky: [0, 3.5, 0] }; }, townOpt),
  'cheugugi': one(p => { W.cheugugi(p); return { pot: [0.45, 2.7, 0.2], base: [0.8, 0.9, 0.7] }; }, { elev: 0.3, turn: -0.45, view: [4.2, 4.8], look: [0, 1.7, 0] }),
  'ship': one(p => { W.ship(p); return { sail: [0.9, 4.0, 0.3] }; }, { elev: 0.14, turn: -0.15, view: [9, 7.4], look: [0.3, 2.8, 0] }),
  'make1': one(p => { const g = grp(p, 0, 0.12, 0.5); g.rotation.x = -H; line(g, [-1.5, -0.1, 0.1], [1.5, -0.1, 0.1], paint(0xf4f1ea), 0.085); const shape = pts => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(q => new THREE.Vector2(...q))), { depth: 0.06, bevelEnabled: false }); mesh(g, shape([[0, 0.34], [0.72, 0], [0, -0.34]]), paint(0xc4431f), 1.7, -0.1, 0); mesh(g, shape([[-0.75, 0.66], [0.3, 0.1], [0.3, -0.1], [-0.75, -0.66], [-0.45, 0]]), paint(0x2f6b4a), -1.75, -0.1, 0); box(p, 2.0, 0.04, 1.3, matte(0x2f6b4a), -1.1, 0.02, -0.9, 0.01); box(p, 1.6, 0.04, 1.1, matte(0xc4431f), 1.3, 0.03, -0.9, 0.01); const s = grp(p, 0.5, 0.1, 1.5); s.rotation.y = 0.5; P.scissors(s, 0.25); return {}; }, { elev: 0.95, turn: 0, view: [7, 6], look: [0, 0, 0.2] }),
  'make2': one(p => { vaneArrow(p, 1.9); cyl(p, 0.13, 0.13, 0.62, paint(0x28406e), 0, 1.54, 0); box(p, 0.3, 0.14, 0.24, matte(0xf1e2b8), 0, 1.83, 0.02, 0.03); return { cap: [0, 1.5, 0.15] }; }, { elev: 0.16, turn: -0.2, view: [5.6, 3.8], look: [0, 1.8, 0], ground: 0 }),
  'make3': one(p => { cyl(p, 1.25, 1.3, 0.14, paint(0xfbf7ee), 0, 0.07, 0); ball(p, 0, 0.32, 0, 0.5, 0.3, 0.5, matte(0x7aa8c4)); line(p, [0, 0.3, 0], [0, 1.9, 0], paint(0xd9a441), 0.085); mesh(p, new THREE.ConeGeometry(0.085, 0.24, 12), matte(0x3a2b22), 0, 2.0, 0); P.compass(p, 2.1, 0.3, { r: 0.6, deg: 20, letters: false }); return {}; }, { elev: 0.55, turn: -0.2, view: [6, 4.6], look: [0.4, 0.8, 0] }),
  'make4': one(p => { vaneStand(p, 0.5); return {}; }, { elev: 0.7, turn: -0.1, view: [5, 4.6], look: [0, 1.2, 0] }),
};
