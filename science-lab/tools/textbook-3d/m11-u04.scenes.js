// 중등 1-1 4단원 「물질의 상태 변화」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as W from './parts-water.js';
import * as G from './parts-gas.js';
import * as M from './parts-m11-u04.js';
import * as A from './parts-land.js';
import { testTube } from './parts-s61-u01.js';
import { thermo, aircon } from './parts-s52-u02.js';
import { candle, lamp as burner } from './parts-s62-u02.js';
import { apple, orange } from './parts-s31-u01.js';
const { grp, box, cyl, torus, lathe, tube, line, paint, matte, metal, mesh } = P;
const { ball, seed, drop, cloud, steam, pool, beaker, scale, ice, dish, hotplate, bubbles, towel } = W;
const { N, tr, flat, od, hush, hoop, vessel, glassTube, rubber, flame, syringe, stand } = G;
const PI = Math.PI, H = PI / 2, { sin, cos, hypot } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [11, 8], look: [0, 1.6, 0], ground: 0.2, ...o, build });
const flatV = (build, o = {}) => one(build, { elev: 0.12, turn: 0, view: [9, 8], look: [0, 1.6, 0], ...o });
const sky = (p, c) => { p.parent.background = new THREE.Color(c); };
const small = (p, x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); return g; };
const wall = (p, w, h, z, c = 0xf3e7d0) => box(p, w, h, 0.2, matte(c), 0, h / 2, z - 0.1, 0.01);
const tiles = (p, w, y0, y1, z, c = 0xfaf6ec, s = 0.5) => { for (let j = 0; y0 + j * s < y1 - 0.01; j++) for (let i = 0; i * s < w; i++) box(p, s - 0.035, s - 0.035, 0.05, paint(c, { roughness: 0.3 }), -w / 2 + s / 2 + i * s, y0 + s / 2 + j * s, z + 0.02, 0.012); };
const dropperIn = (p, x, y, z, { fill = 0x2b4fa8, rot = 0, s = 1 } = {}) => { const g = grp(p, x, y, z); g.rotation.z = rot; g.scale.setScalar(s); vessel(g, [[0.03, 0], [0.04, 0.12], [0.12, 0.45], [0.13, 1.3]], { o: 0.3, t: 0.012 }); od(cyl(g, 0.095, 0.04, 0.55, tr(fill, 0.85), 0, 0.33, 0), 3); cyl(g, 0.17, 0.17, 0.12, paint(0x2b313a), 0, 1.34, 0); ball(g, 0, 1.64, 0, 0.19, 0.3, 0.19, matte(0xc9593f, { roughness: 0.4 })); return g; };
const reagent = (p, x, z, { c = 0x8a5a2a, liq = 0xd9b47a, s = 1, label = 0xfbf7ea } = {}) => { const g = small(p, x, 0, z, s); od(cyl(g, 0.5, 0.5, 0.9, tr(liq, 0.55), 0, 0.5, 0), 2); od(lathe(g, [[0, 0.02], [0.52, 0.02], [0.58, 0.1], [0.58, 1.25], [0.25, 1.5], [0.24, 1.72]], tr(c, 0.55, { side: THREE.DoubleSide })), 5); cyl(g, 0.3, 0.3, 0.26, paint(0x2b313a), 0, 1.82, 0); cyl(g, 0.59, 0.59, 0.55, matte(label), 0, 0.68, 0, 48); return g; };

// ── 여는 그림: 겨울 아침 부엌
const kitchen = p => {
  sky(p, 0xf1e2c6);
  wall(p, 20, 9, -2.2, 0xf0ddba);
  tiles(p, 16, 0, 1.6, -2.2, 0xfbf6ea, 0.52);
  box(p, 17, 0.34, 4.8, matte(0xc9985c, { roughness: 0.6 }), 0, -0.17, 0.2, 0.06);
  for (let i = 0; i < 9; i++) tube(p, N(18, k => [-8.4 + k, 0.004, -1.9 + i * 0.52 + 0.05 * sin(k * 0.8 + i * 2)]), 0.007, matte(0xa87640));
  box(p, 17, 2, 4.4, paint(0x9fb7a2, { roughness: 0.5 }), 0, -1.35, 0.1, 0.05);
  M.winterWindow(p, 0.6, 3.75, -2.16, { w: 4.7, h: 2.9, frost: 0.85, drops: 46 });
  const st = M.stove(p, -3.9, 0, -0.5, { w: 3.6, d: 2.3 });
  const k = M.kettle(p, -4.8, st.top, -0.5, { s: 0.92 });
  M.blueFire(p, -4.8, 0.58, -0.5, 0.42);
  steam(p, -3.0, 1.95 + st.top - 0.45, -0.45, 15, 1.15, 0xffffff);
  M.pan(p, -2.75, st.top, 0.15, { r: 0.82, turn: -0.75 });
  M.butter(p, -2.75, st.top + 0.02, 0.15, 0.82);
  M.iceCup(p, 0.35, 0, 1.0, { s: 1.05 });
  const cd = candle(p, 3.1, 0, 0.35, { h: 1.45, r: 0.36, plate: 0.8, fh: 0.95, glow: 0.55 });
  const bd = grp(p, 5.2, 0, -0.6); box(bd, 1.9, 0.14, 1.3, matte(0xd9ab6b), 0, 0.07, 0, 0.05); box(bd, 0.9, 0.6, 0.7, matte(0xd8a45a), -0.3, 0.45, 0, 0.18); box(bd, 0.12, 0.6, 0.66, matte(0xf1d79c), 0.45, 0.45, 0, 0.05); 
  cyl(p, 0.42, 0.36, 0.75, paint(0x2f6b4a), 4.1, 0.38, 0.9); torus(p, 0.25, 0.07, paint(0x2f6b4a), 4.55, 0.4, 0.9); cyl(p, 0.36, 0.36, 0.03, matte(0x7a4a2a), 4.1, 0.76, 0.9); steam(p, 4.1, 0.95, 0.9, 9, 0.55, 0xffffff);
  return { kettle: [-4.8, 1.6, 0], steam: [-2.95, 2.75, -0.4], mist: [-3.0, 2.1, -0.45], frost: [-1.45, 4.7, -2.1], droplets: [1.6, 2.7, -2.1], window: [0.6, 3.75, -2.1], butter: [-2.75, 1.15, 0.4], ice: [0.35, 1.35, 1.4], glass: [0.9, 0.6, 1.3], candle: [3.1, 1.1, 0.75], flame: [3.1, 2.35, 0.4], wax: [3.45, 1.35, 0.4] };
};

// ── 물에 퍼지는 잉크
const INK = 0x23479c;
const inkBeaker = stage => p => {
  
  const c = { drop: [W.W.water, W.W.top, 0.3], small: [0x9fd0ee, 0xc9e8f8, 0.46], start: [0x9fd0ee, 0xc9e8f8, 0.46], mid: [0x6f9fd6, 0xa8c8ea, 0.4], end: [0x4f74c0, 0x86a6da, 0.66] }[stage];
  pool(p, 1.42, 0.08, 2.7, { color: c[0], top: c[1], opacity: c[2] });
    if (stage === 'start') {
    N(26, i => { const a = i * 2.4, k = 0.34 * Math.sqrt(seed(i + 1)); cloud(p, k * cos(a), 2.5 - 0.18 * seed(i + 4), k * sin(a), 0.45, 0.35, INK); });
    N(60, i => { const f = i / 59, x = 0.16 * sin(f * 5) * f; cloud(p, x, 2.45 - 1.15 * f, 0, 0.16 + 0.2 * f * f, 0.6, INK); });
    N(30, i => { const f = i / 29; cloud(p, 0.55 * f + 0.05 * sin(f * 9), 2.4 - 0.65 * f, 0.1, 0.13 + 0.12 * f, 0.55, INK); });
    N(30, i => { const a = i * 2.4, k = 0.3 * Math.sqrt(seed(i + 6)); cloud(p, k * cos(a) * 1.2, 1.27 + 0.1 * (seed(i) - 0.5), k * sin(a), 0.3, 0.4, INK); });
    dropperIn(p, 0, 3.05, 0, { fill: INK }); hush(od(ball(p, 0, 2.9, 0, 0.075, 0.1, 0.075, tr(INK, 0.95)), 6));
  }
  if (stage === 'small') { N(34, i => { const a = i * 2.4, k = 0.42 * Math.sqrt(seed(i + 1)); cloud(p, k * cos(a), 2.55 - 0.3 * seed(i + 4), k * sin(a), 0.5, 0.4, INK); }); N(30, i => { const f = i / 29; cloud(p, 0.13 * sin(f * 6), 2.4 - 0.6 * f, 0.05, 0.14 + 0.18 * f, 0.55, INK); }); }
  if (stage === 'mid') N(150, i => { const a = i * 2.4, f = seed(i * 3 + 1), y = 0.25 + 2.35 * f, k = (0.3 + 0.85 * (1 - f) ** 0.6) * Math.sqrt(seed(i + 9)), s = 0.12 + 0.2 * seed(i + 4); cloud(p, k * cos(a), y, k * sin(a), s * 4, 0.16 + 0.1 * (1 - f), INK); });
  if (stage === 'mid') { tube(p, [[0, 2.7, 0], [-0.25, 2.1, 0.3], [0.1, 1.5, 0.5], [-0.35, 0.95, 0.6], [-0.6, 0.45, 0.4]], 0.05, tr(INK, 0.4)); tube(p, [[0.1, 2.65, 0], [0.5, 1.9, 0.3], [0.3, 1.2, 0.7], [0.75, 0.6, 0.4]], 0.04, tr(INK, 0.36)); }
  beaker(p, 0, 0, 0, { r: 1.5, h: 3.3 });
  return { water: [-0.8, 2.0, 1.1], surface: [1.1, 2.7, 0.9], ink: stage === 'start' ? [0, 1.45, 0.2] : [0, 1.3, 1.2], dropper: [0.15, 4.3, 0] };
};
const inkView = { elev: 0.24, turn: 0, view: [7.6, 7.2], look: [0.6, 2.2, 0], px: 220 };
const cupView = { elev: 0.2, turn: 0, view: [4.2, 4.6], look: [0, 1.7, 0], px: 170 };
const inkSpeed = hot => p => {
  
  pool(p, 1.42, 0.08, 2.7, { opacity: 0.3 });
  const n = hot ? 110 : 34;
  N(n, i => { const a = i * 2.4, f = seed(i * 3 + 1), y = hot ? 0.3 + 2.3 * f : 0.2 + 1.0 * f ** 2.2, k = (hot ? 1.15 : 0.7 * (1 - f * 0.6)) * Math.sqrt(seed(i + 9)); cloud(p, k * cos(a), y, k * sin(a), 0.7 + 0.5 * seed(i + 4), hot ? 0.24 : 0.3, INK); });
  if (!hot) { N(50, i => { const f = i / 49; cloud(p, 0.09 * sin(f * 7), 2.65 - 2.0 * f, 0, 0.18 + 0.2 * f, 0.5, INK); }); N(30, i => { const a = i * 2.4, k = 0.75 * Math.sqrt(seed(i + 2)); cloud(p, k * cos(a), 0.25 + 0.12 * seed(i), k * sin(a), 0.5, 0.4, INK); }); }
  beaker(p, 0, 0, 0, { r: 1.5, h: 3.3 });
  thermo(p, 2.15, 0.0, 0.3, { val: hot ? 60 : 10, s: 0.9 });
  return { water: [-0.9, 2.2, 1.0], ink: [0, hot ? 1.5 : 0.5, 1.2], thermometer: [2.15, 3.9, 0.3] };
};

// ── 암모니아와 페놀프탈레인 솜
const ammonia = k => p => {
  
  const Y = 1.85, R = 0.7, L = 4.6;
  for (const s of [-1, 1]) { const x = s * 3.25; box(p, 1.0, 0.24, 1.7, paint(0x46534c), x, 0.12, 0, 0.07); box(p, 0.5, Y - R - 0.24, 0.45, matte(0xd3a368), x, (Y - R) / 2, 0, 0.05); hoop(p, x, Y, 0, R + 0.06, 0.07, metal(0x8f9aa6)).rotation.set(0, H, 0); }
  od(mesh(p, new THREE.CylinderGeometry(R, R, L * 2, 64, 1, true), tr(0xbfe0ee, 0.2, { side: THREE.DoubleSide }), 0, Y, 0), 8).rotation.z = H;
  
  for (const v of [R, -R]) od(line(p, [-L, Y + v, 0], [L, Y + v, 0], tr(0x6f9fb8, 0.8), 0.022), 9);
  od(line(p, [-L, Y + R * 0.6, R * 0.8], [L, Y + R * 0.6, R * 0.8], tr(0xffffff, 0.7), 0.025), 9);
  for (const s of [-1, 1]) { hoop(p, s * L, Y, 0, R, 0.035, tr(0x6f9fb8, 0.95)).rotation.set(0, H, 0); const c = cyl(p, s < 0 ? R - 0.03 : R + 0.1, s < 0 ? R + 0.1 : R - 0.03, 0.55, matte(0x8a6a50, { roughness: 0.55 }), s * (L + 0.12), Y, 0); c.rotation.z = H; }
  const cotton = (x, y, c, r = 0.26) => { const m = () => matte(c, { roughness: 1, emissive: c, emissiveIntensity: 0.18 }); ball(p, x, y, 0, r, r * 0.85, r, m()); N(9, i => ball(p, x + r * 0.7 * cos(i * 2.4) * seed(i + 1), y + r * 0.6 * sin(i * 2.4), r * 0.6 * sin(i * 4.1), r * 0.55, r * 0.5, r * 0.55, m())); };
  cotton(-L + 0.66, Y - 0.22, 0xeef0ea, 0.42);
  const xs = [-2.3, -0.9, 0.5, 1.9, 3.3];
  xs.forEach((x, i) => { cotton(x, Y - R + 0.34, i < k ? (i === k - 1 && k < 5 ? 0xf0a3c4 : 0xe0357f) : 0xeef0ea, 0.33); });
  return { left: [-L - 0.3, Y, 0], right: [L + 0.3, Y, 0], ammonia: [-L + 0.62, Y - 0.15, 0.35], c1: [xs[0], Y - R + 0.25, 0.3], c2: [xs[1], Y - R + 0.25, 0.3], c3: [xs[2], Y - R + 0.25, 0.3], c4: [xs[3], Y - R + 0.25, 0.3], c5: [xs[4], Y - R + 0.25, 0.3], tube: [2.6, Y + R, 0] };
};
const nh3View = { elev: 0.16, turn: 0, view: [12, 4.6], look: [0, 1.3, 0], px: 150 };

// ── 전자저울 위 아세톤 거름종이
const acetonePaper = stage => p => {
  
  const sc = scale(p, 0, 0);
  lathe(p, [[0, 0.02], [1.22, 0.02], [1.34, 0.14], [1.38, 0.16], [1.3, 0.02], [1.2, -0.0], [0, 0]], tr(0xbfe0ee, 0.55, { side: THREE.DoubleSide }), 0, sc.top, -0.05);
  cyl(p, 1.05, 1.05, 0.025, matte(0xfffdf6), 0, sc.top + 0.05, -0.05);
  hoop(p, 0, sc.top + 0.065, -0.05, 1.05, 0.012, matte(0xd8cfbd));
  if (stage === 'a') { const wet = hush(cyl(p, 0.62, 0.62, 0.012, tr(0x5f93b4, 0.6), 0, sc.top + 0.07, -0.05)); hush(ball(p, -0.2, sc.top + 0.085, -0.15, 0.2, 0.012, 0.12, tr(0xffffff, 0.8))); N(14, i => cloud(p, 0.55 * cos(i * 2.4) * seed(i + 1), sc.top + 0.35 + i * 0.09, 0.5 * sin(i * 2.4) * seed(i + 3), 0.55, 0.13, 0xbcd4e2)); }
  return { paper: [0.75, sc.top + 0.07, 0.2], spot: [0, sc.top + 0.08, 0], vapor: [0, sc.top + 1.0, 0], lcd: sc.lcd };
};
const sclView = { elev: 0.46, turn: 0, view: [6, 5], look: [0, 1.0, 0], px: 220 };

// ── 빨래
const laundry = wet => p => { towel(p, { wet: false }); if (wet) { p.traverse(o => { if (o.isMesh && o.geometry.type === 'PlaneGeometry') o.material = matte(0x3f8f86, { side: THREE.DoubleSide }); });
  [[-1.2, 0.82], [-0.62, 0.5], [0.02, 0.9], [0.55, 0.32], [1.18, 0.72]].forEach(([x, y], i) => { tear(p, x, y, 0.22, 0.085); tear(p, x + 0.03, 1.0 - 0.02 * i, 0.2, 0.05); });
  for (let k = 0; k < 5; k++) { const x = -1.2 + k * 0.59, z = 0.3 + 0.12 * (k % 2), sh = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 2 * PI, r = 1 + 0.22 * sin(a * 3 + k) + 0.14 * sin(a * 5 + 2 * k); i ? sh.lineTo(0.27 * r * cos(a), 0.19 * r * sin(a)) : sh.moveTo(0.27 * r, 0); } const m = hush(mesh(p, new THREE.ShapeGeometry(sh), tr(0x5fb9e4, 0.6, { side: THREE.DoubleSide }), x, 0.014, z)); m.rotation.x = -H; hush(od(ball(p, x - 0.06, 0.02, z - 0.03, 0.08, 0.004, 0.035, flat(0xffffff)), 6)); } } return { towel: [0.2, 2.2, 0.2], line: [-1.7, 3.55, 0], drops: [-0.6, 0.6, 0.25], floor: [0, 0.02, 0.4], clip: [1.05, 3.55, 0.2] }; };
const sunny = { elev: 0.14, turn: -0.22, view: [6.4, 5.2], look: [0, 1.95, 0], px: 210 };

// ── 향수
const perfumeShot = p => { const r = M.perfume(p, -1.5, 0); M.spray(p, r.spray, [1, 0.12, 0], 170, 3.3, 0.9, 0xd99a58, 0.028); N(10, i => cloud(p, 0.3 + i * 0.22, 2.85 + 0.45 * (seed(i + 3) - 0.5), 0.3 * (seed(i) - 0.5), 0.6 + i * 0.09, 0.2, 0xf0d2b4)); return { bottle: [-1.5, 1.0, 1.0], nozzle: r.spray, spray: [1.0, 2.95, 0], liquid: [-1.5, 0.75, 0.9] }; };

// ── 주사기 세 개
const syr = (kind, pushed) => p => {
  
  const v = kind === 'air' ? (pushed ? 0.38 : 0.72) : 0.62;
  const s = syringe(p, 0, 0, 0, { v, fill: kind === 'water' ? 0x49a9dd : null, L: 3.4 });
  if (kind === 'wood') { const h = v * 3.4 - 0.12; cyl(s.g, 0.5, 0.5, h, matte(0xc4915a, { roughness: 0.6 }), 0, 0.62 + 0.1 + h / 2, 0); for (const k of [-0.28, -0.08, 0.14, 0.33]) tube(s.g, N(16, i => [k + 0.03 * sin(i * 0.9 + k * 20), 0.62 + 0.2 + i * (h - 0.2) / 15, Math.sqrt(0.253 - k * k)]), 0.014, matte(0x8f6134)); }
  if (pushed) { const g = grp(s.g, 0, s.handle + 0.08, 0), iron = metal(0x6d757f, { roughness: 0.45 }); cyl(g, 0.6, 0.62, 0.7, iron, 0, 0.35, 0); cyl(g, 0.12, 0.16, 0.2, iron, 0, 0.8, 0); ball(g, 0, 1.0, 0, 0.2, 0.15, 0.2, iron); }
  return { piston: [0.68, s.top + 0.15, 0], inside: [0.1, 0.62 + (s.top - 0.62) * 0.5, 0.6], handle: [0.6, s.handle, 0], nozzle: [0, 0.3, 0.4], weight: [0, s.handle + 0.7, 0.6], level: [-0.65, s.top, 0] };
};
const syrView = { elev: 0.16, turn: -0.15, view: [6, 9.4], look: [0, 4.0, 0], px: 150 };

// ── 얼음, 물, 수증기
const three = kind => p => {
  
  if (kind === 'ice') { [[-0.55, 0.5, 0.3, 0.3], [0.55, 0.48, -0.1, 1.1], [-0.15, 0.48, -0.65, 2.1], [0.05, 1.3, -0.1, 0.6], [-0.6, 1.2, -0.3, 1.7], [0.3, 0.48, 0.7, 0.2]].forEach(([x, y, z, r]) => ice(p, x, y, z, 0.82, { rot: [0, r, 0.05 * r] })); }
  if (kind === 'water') pool(p, 1.42, 0.08, 1.75, { opacity: 0.6 });
  beaker(p, 0, 0, 0, { r: 1.5, h: 3.0, spout: false });
  if (kind === 'gas') { od(cyl(p, 1.64, 1.64, 0.09, tr(0xbfe0ee, 0.4), 0, 3.08, 0), 8); hoop(p, 0, 3.12, 0, 1.64, 0.03, tr(0x6f9fb8, 0.9)); cyl(p, 0.18, 0.22, 0.2, tr(0xbfe0ee, 0.7), 0, 3.23, 0); }
  return { inside: [0, kind === 'gas' ? 1.7 : 1.0, 0.8], wall: [-1.5, 2.2, 0], lid: [1.4, 3.1, 0] };
};
const threeView = { elev: 0.3, turn: 0, view: [4.6, 5], look: [0, 1.6, 0], px: 220 };

// ── 드라이아이스 봉지(전자저울)
const dryBag = after => p => {
  
  const sc = scale(p, 0, 0);
  const g = small(p, 0, sc.top + 0.02, -0.05, 1);
  if (!after) { M.dryice(g, -0.45, 0.25, 0.0, 0.34, 1); M.dryice(g, 0.2, 0.22, -0.25, 0.3, 2); M.dryice(g, 0.45, 0.2, 0.3, 0.26, 3); M.dryice(g, -0.05, 0.2, 0.35, 0.22, 4); M.fog(g, 0.1, 0.18, 0, 0.9, 0.55, 14, 0.55, 0.28); }
  if (after) { M.dryice(g, -0.2, 0.12, 0.1, 0.15, 2); M.dryice(g, 0.35, 0.11, -0.2, 0.12, 5); }
  M.zipbag(g, 0, 0, 0, { w: 3.2, d: 2.2, puff: after ? 0.78 : 0.24 });
  return { bag: [1.0, sc.top + (after ? 1.45 : 0.4), 0.3], zip: [-1.4, sc.top + (after ? 0.85 : 0.3), 0.4], dryice: [-0.4, sc.top + 0.35, 0.3], inside: [0, sc.top + (after ? 0.8 : 0.3), 0.6], lcd: sc.lcd };
};
const bagView = { elev: 0.55, turn: -0.12, view: [6.6, 6.4], look: [0, 1.3, 0], px: 210 };

// ── 아세톤 봉지에 더운물 붓기
const aceBag = after => p => {
  
  M.tray(p, -0.4, 0, 0, { w: 4.6, d: 3.2, h: 0.75, level: after ? 0.5 : 0 });
  const g = small(p, -0.4, after ? 0.32 : 0.13, 0, 1);
  if (!after) { const l = hush(ball(g, 0.5, 0.08, 0.1, 0.95, 0.07, 0.6, tr(0x9ec7de, 0.8))); hush(ball(g, 0.2, 0.14, -0.1, 0.35, 0.012, 0.18, tr(0xffffff, 0.9))); M.zipbag(g, 0, 0, 0, { w: 3.4, d: 2.3, puff: 0.14 });
    const k = M.kettle(p, 3.1, 2.0, -0.2, { s: 0.8, turn: PI, tilt: 0.42 }); tube(p, [[1.85, 2.45, -0.2], [1.55, 2.0, -0.1], [1.42, 1.1, 0], [1.4, 0.2, 0]], 0.075, tr(0xbfe6f6, 0.8)); steam(p, 1.45, 0.5, 0.1, 7, 0.6, 0xffffff); }
  else { M.zipbag(g, 0, 0, 0, { w: 3.4, d: 2.3, puff: 0.82 }); steam(p, 1.75, 0.6, 0.9, 7, 0.8, 0xffffff); steam(p, -2.5, 0.6, 0.9, 6, 0.7, 0xffffff); }
  return { bag: [after ? -0.4 : -1.2, after ? 1.95 : 0.45, 0.4], liquid: [0.1, 0.25, 0.5], water: [1.35, after ? 0.5 : 1.2, after ? 1.2 : 0], tray: [-2.4, 0.5, 1.6], kettle: [3.2, 2.9, 0] };
};
const aceView = { elev: 0.34, turn: -0.12, view: [9.6, 6.6], look: [0.4, 1.3, 0], px: 180 };

// ── 액체 양초와 굳은 양초
const waxBeaker = solid => p => {
  
  const Hh = 2.0, r = 1.38;
  if (!solid) { od(cyl(p, r, r, Hh - 0.08, tr(0xf2d58a, 0.82), 0, (Hh + 0.08) / 2, 0), 2); od(cyl(p, r, r, 0.015, tr(0xfbe9b4, 0.95), 0, Hh, 0), 3); hush(ball(p, -0.45, Hh + 0.012, -0.3, 0.45, 0.006, 0.18, tr(0xffffff, 0.8))); }
  else { const g = new THREE.LatheGeometry([[0, 0.08], [r, 0.08], [r, Hh], [r - 0.08, Hh - 0.02], [r - 0.25, Hh - 0.2], [r - 0.55, Hh - 0.55], [r - 0.95, Hh - 0.85], [0.2, Hh - 0.95], [0, Hh - 0.96]].map(q => new THREE.Vector2(...q)), 96), a = g.attributes.position, col = [], v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const q = hypot(v.x, v.z), c = new THREE.Color(0xfbf1d6).lerp(new THREE.Color(0xc9ac72), v.y > 0.1 && q < r - 0.06 ? Math.min(1, (Hh - v.y) / 0.96) : 0); col.push(c.r, c.g, c.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 0.6, side: THREE.DoubleSide })); }
  beaker(p, 0, 0, 0, { r: 1.45, h: 3.0 });
  const band = hoop(p, 0, Hh, 0, 1.475, 0.026, matte(0xd23b2f)); 
  return { mark: [1.47, Hh, 0.1], surface: [0, solid ? Hh - 0.95 : Hh, 0], edge: [-1.25, Hh, 0.3], wax: [0, 0.9, 1.45] };
};
const waxView = { elev: 0.68, turn: 0, view: [4.8, 5.4], look: [0, 1.45, 0], px: 220 };

// ── 물병 얼리기
const freeze = ice_ => p => {
  
  const sc = scale(p, 0, 0), y0 = sc.top, g = grp(p, 0, y0, 0); if (!ice_) W.bottle(g, 0, 0, 0, { level: 2.35, h: 3.3, r: 0.85, mark: 2.35 });
  else { const b = W.bottle(g, 0, 0, 0, { level: 2.62, frozen: true, h: 3.3, r: 0.85 }); b.scale.set(1.12, 1, 1.12); hoop(g, 0, 2.35, 0, 0.975, 0.024, matte(0xd23b2f)); N(46, i => { const a = -1.4 + 2.8 * seed(i + 3), y = 0.2 + 2.2 * seed(i * 3 + 1); hush(ball(g, sin(a) * 0.96, y, cos(a) * 0.96, 0.03, 0.03, 0.012, matte(0xffffff, { emissive: 0x8899aa, emissiveIntensity: 0.3 }))).rotation.y = a; }); }
  return { mark: [ice_ ? -0.97 : -0.85, y0 + 2.35, 0.1], level: [0.85, y0 + (ice_ ? 2.65 : 2.35), 0.1], cap: [0, y0 + 3.4, 0], side: [ice_ ? 0.96 : 0.85, y0 + 1.2, 0.2], inside: [0, y0 + 1.2, 0.9], lcd: sc.lcd };
};
const frzView = { elev: 0.2, turn: 0, view: [4.6, 5.8], look: [0, 2.3, 0], px: 200 };

// ── 나프탈렌 방충제(옷장)
const mothball = p => {
  const wood = matte(0xc89460, { roughness: 0.6 });
  box(p, 6.2, 0.22, 2.2, wood, 0, 0.11, -0.2, 0.04); box(p, 6.2, 4.9, 0.12, matte(0xe7d0ac), 0, 2.45, -1.3, 0.02);
  for (const s of [-1, 1]) box(p, 0.2, 4.9, 2.2, wood, s * 3.05, 2.45, -0.2, 0.04); box(p, 6.3, 0.22, 2.2, wood, 0, 4.9, -0.2, 0.04);
  const rod = cyl(p, 0.06, 0.06, 6, metal(0xb7c0c8), 0, 4.35, -0.35); rod.rotation.z = H;
  M.coat(p, -1.95, 3.98, -0.35, 0x3f5d86, { long: 2.5, w: 1.15 }); M.coat(p, -0.65, 3.98, -0.35, 0x8f4a3d, { long: 2.9, w: 1.1 }); M.coat(p, 0.65, 3.98, -0.35, 0x58785f, { long: 2.3, w: 1.1 });
  line(p, [1.85, 4.3, -0.35], [1.95, 2.55, 0.25], matte(0xf4f1ea), 0.018);
  const bag = grp(p, 1.95, 1.9, 0.3); od(box(bag, 0.95, 1.15, 0.5, tr(0xf2f7f9, 0.25), 0, 0.03, 0, 0.2), 8); box(bag, 0.98, 0.14, 0.52, matte(0x2f8a5b), 0, 0.65, 0, 0.05);
  [[-0.2, -0.3], [0.2, -0.3], [0, 0.02], [-0.22, -0.02], [0.22, 0.05], [-0.05, 0.3]].forEach(([x, y], i) => ball(bag, x, y, 0.02 * (i % 3) - 0.02, 0.18, 0.18, 0.18, paint(0xfdfdfb, { roughness: 0.3 })));
  return { balls: [2.0, 1.6, 0.55], pouch: [2.4, 2.2, 0.55], clothes: [-0.6, 2.2, 0] };
};

// ── 드라이아이스 연기
const smoke = p => {
  sky(p, 0x5d6f7a); box(p, 14, 0.2, 9, matte(0x6e5846), 0, -0.1, 0, 0.02);
  
  lathe(p, [[0, 0.04], [1.3, 0.04], [1.75, 0.6], [1.86, 0.62], [1.7, 0.56], [1.28, 0], [0, 0]], paint(0x2f4f6b, { side: THREE.DoubleSide }));
  [[-0.45, 0.45, -0.1, 0.55, 5], [0.45, 0.42, 0.2, 0.5, 7], [0.1, 0.42, -0.55, 0.45, 9]].forEach(([x, y, z, s, k]) => M.dryice(p, x, y, z, s, k));
  M.fog(p, 0, 0.75, 0, 1.3, 0.9, 16, 0.75, 0.4, 0xffffff);
  N(40, i => { const a = i * 2.4, k = 1.75 + 1.7 * seed(i + 4); cloud(p, k * cos(a) * 1.05, 0.16 + 0.25 * seed(i) * (k < 2.2 ? 2 : 0.6), k * sin(a) * 0.7, 0.9 + seed(i + 7) * 0.7, 0.34, 0xf2f6f8); });
  return { dryice: [-0.45, 0.8, 0.3], fog: [2.5, 0.25, 0.6], dish: [1.5, 0.3, 1.0] };
};

// ── 성에 낀 창
const frostWindow = p => { const g = M.winterWindow(p, 0, 2.3, 0, { w: 5, h: 3.4, frost: 1.15, drops: 0, mid: true }); return { frost: [-1.9, 1.1, 0.1], clear: [0.9, 2.7, 0.1], frame: [2.6, 2.3, 0.2] }; };

// ── 눈사람
const snowman = p => {
  sky(p, 0xc3dced);
  const h = (x, z) => 0.16 * A.fbm(x * 0.7, z * 0.7);
  A.land(p, { w: 14, d: 8, n: 130, h, base: -0.6, color: () => new THREE.Color(0xf4f8fc), layers: [0xdfe8f2, 0xd0dcea, 0xe4ecf5, 0xc7d4e4] });
  for (const [x, z, s] of [[-4.3, -2.4, 1.9], [-3.0, -3.1, 1.3], [3.3, -2.7, 1.6], [4.6, -2.0, 1.1]]) { A.tree(p, x, 0, z, s, 1); }
  M.snowball(p, 0, 1.05, 0, 1.12); M.snowball(p, 0, 2.55, 0, 0.72);
  for (const s of [-1, 1]) { ball(p, s * 0.24, 2.72, 0.66, 0.075, 0.085, 0.05, paint(0x23282e)); tube(p, [[s * 0.95, 1.4, 0], [s * 1.55, 1.85, 0.1], [s * 2.05, 2.2, 0.15]], 0.055, matte(0x6b4a32)); line(p, [s * 1.6, 1.9, 0.1], [s * 1.75, 2.35, 0.1], matte(0x6b4a32), 0.035); }
  const n = mesh(p, new THREE.ConeGeometry(0.11, 0.6, 20), matte(0xe8832a), 0, 2.55, 0.95); n.rotation.x = H;
  N(5, i => { const a = -0.3 + i * 0.15; ball(p, sin(a) * 0.62, 2.3 + (cos(a) - 1) * -1.2, cos(a) * 0.66, 0.04, 0.04, 0.03, paint(0x23282e)); });
  const sc = hoop(p, 0, 2.0, 0, 0.6, 0.16, matte(0xc9443a)); box(p, 0.3, 0.95, 0.14, matte(0xc9443a), 0.34, 1.55, 0.92, 0.06).rotation.z = 0.14;
  cyl(p, 0.62, 0.62, 0.08, paint(0x2b313a), 0, 3.12, 0); cyl(p, 0.4, 0.44, 0.55, paint(0x2b313a), 0, 3.42, 0); cyl(p, 0.445, 0.445, 0.12, matte(0x2f8a5b), 0, 3.22, 0);
  for (const y of [1.55, 1.15]) ball(p, 0, y, 1.08 - Math.abs(y - 1.1) * 0.16, 0.085, 0.085, 0.05, paint(0x23282e));
  N(70, i => hush(ball(p, (seed(i + 1) - 0.5) * 11, 0.5 + 4.2 * seed(i + 8), (seed(i + 4) - 0.5) * 4, 0.03, 0.03, 0.03, flat(0xffffff))));
  return { snowman: [0, 1.4, 1.1], head: [0.6, 2.7, 0.3], ground: [2.4, 0.1, 1.5] };
};

// ── 고드름
const icicleShot = p => {
  sky(p, 0xc3dced);
  wall(p, 12, 6, -1.2, 0xd9c3a2);
  for (let i = 0; i < 14; i++) box(p, 0.04, 6, 0.04, matte(0xb89a74), -5.6 + i * 0.86, 3, -1.18, 0.005);
  W.icicles(p, { n: 7 });
  for (let i = 0; i < 7; i++) { const x = (i - 3) * 0.72, l = 1.1 + seed(i + 92) * 1.35; tear(p, x, 3.36 - l - 0.32 - seed(i) * 0.5, 0.42, 0.085); if (i % 2) tear(p, x, 3.36 - l - 0.08, 0.42, 0.045); }
  for (let i = 0; i < 26; i++) ball(p, -2.7 + i * 0.216, 3.95, 0.1 + 0.3 * (seed(i) - 0.5), 0.26, 0.14 + 0.08 * seed(i + 3), 0.6, matte(0xf8fbff, { emissive: 0x6c7b90, emissiveIntensity: 0.12 }));
  return { icicle: [0, 2.0, 0.45], drop: [-0.7, 1.2, 0.45], snow: [1.6, 4.0, 0.5] };
};

// ── 용광로 쇳물과 거푸집
const hot = (c = 0xff8a1e) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
const furnace = p => {
  sky(p, 0x3b302b);
  box(p, 16, 0.3, 6, matte(0x6b5a4a), 0, -0.15, 0, 0.02);
  const lad = grp(p, -1.9, 3.35, 0); lad.rotation.z = -0.62;
  const steel = metal(0x6d757f, { roughness: 0.55, side: THREE.DoubleSide });
  lathe(lad, [[0, -1.0], [0.95, -1.0], [1.05, -0.9], [1.28, 0.95], [1.34, 1.0], [1.16, 0.98], [0.96, -0.82], [0, -0.84]], steel);
  for (const y of [-0.55, 0.45]) hoop(lad, 0, y, 0, 1.11 + y * 0.115, 0.075, metal(0x4a525c));
  cyl(lad, 1.16, 1.16, 0.06, hot(), 0, 0.78, 0); cyl(lad, 0.7, 0.7, 0.07, hot(0xffd24a), 0, 0.79, 0);
  for (const s of [-1, 1]) { const k = cyl(lad, 0.14, 0.14, 0.4, metal(0x4a525c), 0, 0, s * 1.32); k.rotation.x = H; }
  line(p, [-1.9, 3.35, 1.45], [-1.9, 6.0, 1.45], metal(0x59616b), 0.09); line(p, [-1.9, 3.35, -1.45], [-1.9, 6.0, -1.45], metal(0x59616b), 0.09); box(p, 0.5, 0.3, 3.3, metal(0x59616b), -1.9, 6.1, 0, 0.08);
  tube(p, [[-0.72, 3.45, 0], [-0.2, 3.2, 0], [0.12, 2.4, 0], [0.2, 0.95, 0]], 0.15, hot(0xffb22e), { n: 80 }); tube(p, [[-0.6, 3.46, 0.1], [-0.1, 3.1, 0.12], [0.2, 2.2, 0.13], [0.22, 1.0, 0.13]], 0.055, hot(0xffe68a), { n: 80 });
  hush(cloud(p, 0.2, 1.3, 0.3, 2.4, 0.45, 0xff9a2a));
  const mold = matte(0x3f434a, { roughness: 0.75 });
  for (let i = 0; i < 3; i++) { const x = 0.2 + i * 2.0; box(p, 1.65, 0.2, 1.8, mold, x, 0.1, 0, 0.04); for (const s of [-1, 1]) { box(p, 1.65, 0.65, 0.2, mold, x, 0.45, s * 0.8, 0.04); box(p, 0.2, 0.65, 1.5, mold, x + s * 0.72, 0.45, 0, 0.04); } if (i === 0) { box(p, 1.26, 0.04, 1.42, hot(), x, 0.6, 0, 0.01); box(p, 0.8, 0.045, 0.8, hot(0xffd24a), x, 0.605, 0, 0.01); } if (i === 1) box(p, 1.26, 0.45, 1.42, new THREE.MeshStandardMaterial({ color: 0xc4501e, emissive: 0x8a2a08, emissiveIntensity: 0.7, roughness: 0.5 }), x, 0.42, 0, 0.03); if (i === 2) box(p, 1.26, 0.45, 1.42, metal(0x7b828b, { roughness: 0.55 }), x, 0.42, 0, 0.03); }
  N(36, i => hush(ball(p, 0.2 + (seed(i) - 0.5) * 1.8, 0.8 + 1.4 * seed(i + 5) ** 2, (seed(i + 9) - 0.5) * 1.6, 0.03, 0.03, 0.03, hot(0xffc53a))));
  return { ladle: [-2.3, 3.0, 1.2], pour: [0.14, 2.2, 0.15], mold: [0.2, 0.45, 0.92], hot: [2.2, 0.65, 0.3], solid: [4.2, 0.65, 0.3] };
};

// ── 초콜릿 틀
const choco = p => {
  
  const red = paint(0xc8584a, { roughness: 0.45 }), dark = () => paint(0x5a2f1c, { roughness: 0.22 });
  const bx = -0.6; box(p, 4.8, 0.16, 3.0, red, bx, 0.08, 0, 0.04);
  for (let i = 0; i <= 4; i++) box(p, 0.16, 0.34, 3.0, red, bx - 2.32 + i * 1.16, 0.33, 0, 0.05); for (let j = 0; j <= 3; j++) box(p, 4.8, 0.34, 0.16, red, bx, 0.33, -1.42 + j * 0.947, 0.05);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { if (i === 3 && j === 2) continue; const x = bx - 1.74 + i * 1.16, z = -0.947 + j * 0.947, solid = i < 2; box(p, 0.96, solid ? 0.3 : 0.24, 0.74, dark(), x, solid ? 0.32 : 0.28, z, solid ? 0.09 : 0.02); if (!solid) hush(ball(p, x - 0.18, 0.402, z - 0.12, 0.2, 0.008, 0.09, tr(0xffffff, 0.55))); }
  const bowl = grp(p, 3.2, 2.0, -0.2); bowl.rotation.z = 0.75; lathe(bowl, [[0, -0.55], [0.55, -0.5], [0.92, -0.1], [1.0, 0.35], [1.05, 0.38], [0.96, 0.4], [0.86, -0.05], [0.5, -0.4], [0, -0.45]], paint(0xf8f6ef, { side: THREE.DoubleSide })); cyl(bowl, 0.86, 0.86, 0.03, dark(), 0, 0.05, 0);
  tube(p, [[2.6, 1.62, -0.1], [2.15, 1.4, 0.3], [1.9, 0.9, 0.7], [bx + 1.74, 0.38, 0.947]], 0.11, dark(), { n: 60 });
  [[-4.0, 0.6], [-3.6, -0.6]].forEach(([x, z], i) => { const c = box(p, 0.96, 0.32, 0.74, dark(), x, 0.17, z, 0.09); c.rotation.y = 0.4 + i; });
  return { liquid: [bx + 0.58, 0.42, -0.95], solid: [bx - 1.74, 0.48, 0.95], mold: [bx - 2.35, 0.4, 1.0], bowl: [3.4, 2.4, 0], done: [-4.0, 0.34, 0.6] };
};

// ── 촛농
const waxDrip = p => {
  
  const c = candle(p, 0, 0, 0, { h: 2.6, r: 0.55, plate: 1.35, wick: 0.28, fh: 1.15, color: 0xf3ead0 });
  const wax = paint(0xf6efd8, { roughness: 0.4 }); for (const [a, len] of [[0.1, 1.5], [-0.6, 0.8], [0.8, 2.3]]) { const u = sin(a) * 0.56, v = cos(a) * 0.56; tube(p, [[u * 0.95, 2.66, v * 0.95], [u * 1.04, 2.66 - len * 0.5, v * 1.04], [u * 1.03, 2.66 - len, v * 1.03]], 0.06, wax, { n: 40 }); ball(p, u * 1.06, 2.66 - len, v * 1.06, 0.095, 0.14, 0.095, wax); }
  ball(p, 0.55, 0.16, 0.62, 0.34, 0.07, 0.24, wax); ball(p, 0.3, 0.16, 0.7, 0.2, 0.06, 0.16, wax);
  drop(p, -0.5, 2.3, 0.3, 0.075).traverse(o => { if (o.material) o.material = wax; });
  return { flame: [0, 3.6, 0], melt: [-0.25, 2.66, 0.2], drip: [0.45, 0.6, 0.45], base: [0.9, 0.16, 0.6] };
};

// ── 이슬 맺힌 풀잎
const dewGrass = p => {
  sky(p, 0xd7e8d2);
  const blade = (x, z, h, bend, w, c, turn) => { const g = new THREE.PlaneGeometry(1, 1, 6, 40), a = g.attributes.position; const pt = t => [bend * t * t, h * (t - 0.32 * t ** 3), 0]; for (let i = 0; i < a.count; i++) { const u = a.getX(i), t = a.getY(i) + 0.5, q = pt(t), ww = w * (1 - t ** 2.2) + 0.012; a.setXYZ(i, q[0], q[1], q[2] + u * ww); a.setX(i, q[0] - Math.abs(u) * ww * 0.35); } g.computeVertexNormals(); const b = grp(p, x, 0, z); b.rotation.y = turn; mesh(b, g, matte(c, { side: THREE.DoubleSide, roughness: 0.6 })); tube(b, N(14, i => { const q = pt(i / 13); return [q[0] + 0.012, q[1], 0]; }), 0.012, matte(0x9cc46a)); return { b, pt }; };
  N(70, i => blade((seed(i + 1) - 0.5) * 9, -0.8 - seed(i + 3) * 2.4, 1.8 + 2 * seed(i + 5), (seed(i + 7) - 0.5) * 2.4, 0.2 + 0.15 * seed(i + 2), [0x6f9c4c, 0x86ad58, 0x5f8d42][i % 3], (seed(i + 9) - 0.5) * 2.4));
  const main = [[-2.0, 0.3, 4.2, 2.3, 0.5, 0x5f9a40, 0.15], [0.3, 0.6, 4.7, -2.2, 0.46, 0x6aa647, -0.1], [1.6, 0.1, 3.6, 1.9, 0.42, 0x568f3a, -0.2], [-0.5, -0.2, 3.3, 1.0, 0.38, 0x79b052, 0.4]].map(a => blade(...a));
  const beads = [];
  main.forEach(({ b, pt }, k) => { N(k === 3 ? 3 : 6, i => { const t = 0.38 + i * 0.1 + 0.03 * seed(k + i), q = pt(t), r = 0.07 + 0.08 * seed(i * 3 + k); const w = b.localToWorld(new THREE.Vector3(q[0], q[1] + r * 0.5, q[2] + 0.02)); b.updateWorldMatrix(true, false); const v = new THREE.Vector3(q[0], q[1] + r * 0.55, q[2] + 0.04).applyMatrix4(b.matrix); od(ball(p, v.x, v.y, v.z, r, r * 0.92, r, tr(0xcdeeff, 0.72, { roughness: 0.02 })), 5); hush(od(ball(p, v.x - r * 0.3, v.y + r * 0.35, v.z + r * 0.85, r * 0.22, r * 0.2, r * 0.1, flat(0xffffff)), 6)); beads.push([v.x, v.y, v.z]); }); });
  return { dew: beads[3], dew2: beads[9], leaf: [-0.9, 2.3, 0.3] };
};

// ── 안경에 서린 김
const glasses = p => {
  sky(p, 0xefe2cc);
  
  const rim = metal(0x34404f, { roughness: 0.3 });
  for (const s of [-1, 1]) { const x = s * 1.32, pts = N(72, i => { const u = i / 72 * 2 * PI, cu = cos(u), su = sin(u); return new THREE.Vector3(x + 1.08 * Math.sign(cu) * Math.abs(cu) ** 0.7, 1.05 + 0.76 * Math.sign(su) * Math.abs(su) ** 0.75, 0); }); mesh(p, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 160, 0.085, 14, true), rim);
    const sh = new THREE.Shape(pts.map(v => new THREE.Vector2(v.x, v.y))); hush(od(mesh(p, new THREE.ShapeGeometry(sh), tr(0xbfe0ee, 0.28, { side: THREE.DoubleSide })), 3));
    N(70, i => { const a = i * 2.4, k = Math.sqrt((i + 0.5) / 70); cloud(p, x + 0.62 * k * cos(a), 0.9 + 0.38 * k * sin(a), 0.03 + i * 0.0005, 0.62, 0.3, 0xffffff); });
    N(36, i => { const a = i * 2.4, k = Math.sqrt((i + 0.5) / 36); hush(od(ball(p, x + 0.86 * k * cos(a), 0.98 + 0.55 * k * sin(a), 0.08, 0.018, 0.018, 0.012, tr(0xffffff, 0.95)), 9)); });
    tube(p, [[s * 2.4, 1.45, 0], [s * 2.62, 1.5, -0.3], [s * 2.55, 1.3, -1.9], [s * 2.4, 0.75, -2.55], [s * 2.35, 0.35, -2.75]], 0.085, rim, { n: 60 }); ball(p, s * 0.34, 0.95, -0.2, 0.09, 0.2, 0.06, tr(0xf2d8c0, 0.85)); }
  tube(p, [[-0.3, 1.35, 0], [0, 1.55, 0.05], [0.3, 1.35, 0]], 0.075, rim);
  cyl(p, 0.75, 0.66, 1.3, paint(0x2f6b4a), -2.6, 0.65, -3.0); cyl(p, 0.66, 0.66, 0.03, matte(0xd9b47a), -2.6, 1.31, -3.0); steam(p, -2.6, 1.5, -3.0, 10, 0.9, 0xffffff);
  return { fog: [-1.3, 1.0, 0.1], clear: [1.9, 1.55, 0.05], frame: [2.4, 1.05, 0], cup: [-2.6, 1.0, -2.3] };
};

// ── 가열 장치: 삼발이 + 알코올램프 + 얼음 비커 + 온도계
const clampStand = (p, x, y, tx) => { const m = metal(0x9aa5af); box(p, 1.8, 0.2, 2.0, paint(0x46534c), x, 0.1, 0, 0.06); cyl(p, 0.075, 0.075, y + 0.8, m, x, (y + 0.8) / 2, 0); box(p, 0.3, 0.34, 0.34, paint(0x46534c), x, y, 0, 0.06); line(p, [x, y, 0], [tx - 0.12, y, 0], m, 0.055); hoop(p, tx, y, 0, 0.13, 0.05, m); };
const heatIce = p => {
  
  const t = M.tripod(p, 0, 0, { h: 2.3, r: 1.2 });
  burner(p, 0, 0, 0, { lit: true, s: 0.95, fh: 0.8 });
  const b = grp(p, 0, t.top, 0);
  pool(b, 1.0, 0.08, 1.15, { opacity: 0.4 }); [[-0.4, 1.0, 0.2, 0.4], [0.35, 1.05, -0.1, 1.3], [0.05, 0.62, -0.35, 2.2], [-0.15, 0.5, 0.45, 0.8]].forEach(([x, y, z, r]) => ice(b, x, y, z, 0.55, { rot: [0.1 * r, r, 0] }));
  beaker(b, 0, 0, 0, { r: 1.05, h: 2.1 });
  const th = thermo(p, 0.45, t.top + 0.05, 0.35, { val: 0, min: -20, max: 110, board: false, L: 3.4 });
  clampStand(p, -2.6, t.top + 3.2, 0.45);
  line(p, [0.33, t.top + 3.2, 0], [0.45, t.top + 3.2, 0.35], metal(0x9aa5af), 0.05);
  return { beaker: [1.05, t.top + 1.2, 0], ice: [0.35, t.top + 1.0, 0.4], water: [-0.6, t.top + 0.4, 0.8], thermometer: [0.45, t.top + 3.7, 0.35], gauze: [-1.2, t.top, 0.3], tripod: [1.35, 1.1, 0.4], lamp: [0, 0.5, 0.95], flame: [0, 1.75, 0.1], stand: [-2.6, 2.6, 0] };
};
const bath = (p, { liquid = 0xcfe9f7, lvl = 1.5, th = 'tube' } = {}) => {
  
  hotplate(p);
  const y = 0.6, b = grp(p, 0, y, 0);
  pool(b, 1.45, 0.08, 2.0, { opacity: 0.34 });
  M.chips(b, 0.3, 0.14, 0.5, 6, 0.6); bubbles(b, 1.4, 0.2, 1.6, 16, 0.045);
  beaker(b, 0, 0, 0, { r: 1.5, h: 2.6 });
  const tt = testTube(p, 0, y + 0.55, 0, { color: liquid, level: lvl, h: 3.3, r: 0.52, opacity: 0.55 });
  M.chips(tt, 0, 0.18, 0, 4, 0.18);
  return { y };
};
const heatBath = p => {
  const { y } = bath(p, { liquid: 0xd9efe4, lvl: 1.3 });
  thermo(p, 0.02, y + 1.1, 0.1, { val: 25, min: 0, max: 100, board: false, L: 3.4, r: 0.075 });
  clampStand(p, -2.9, y + 3.35, -0.0);
  return { thermometer: [0.02, y + 4.6, 0.1], tube: [0.55, y + 3.1, 0], ethanol: [0, y + 1.5, 0.55], water: [-1.1, y + 1.1, 1.0], beaker: [1.5, y + 2.0, 0], chips: [0.15, y + 0.72, 0.2], hotplate: [1.6, 0.3, 1.45], clamp: [-0.6, y + 3.35, 0] };
};
const heatView = { elev: 0.2, turn: -0.2, view: [7, 8], look: [-0.5, 3.0, 0], px: 170 };

// ── 냉각 장치: 얼음과 소금 비커 속 시험관
const coolBath = p => {
  
  pool(p, 1.55, 0.08, 1.7, { opacity: 0.28 });
  N(46, i => { const a = i * 2.4, lay = Math.floor(i / 12), r = i % 12 < 8 ? 1.22 : 0.78; const x = r * cos(a + lay), z = r * sin(a + lay); if (hypot(x, z) > 0.62) ice(p, x, 0.3 + lay * 0.46 + 0.08 * seed(i), z, 0.44, { rot: [seed(i) * 0.6, seed(i + 2) * 3, seed(i + 5) * 0.6] }); });
  N(380, i => { const a = i * 2.4, k = Math.sqrt(seed(i + 3)) * 1.4; box(p, 0.045, 0.045, 0.045, matte(0xffffff), k * cos(a), 0.1 + seed(i + 7) * (i < 200 ? 0.22 : 1.75), k * sin(a), 0.004).rotation.set(i, i * 2, i); });
  beaker(p, 0, 0, 0, { r: 1.65, h: 2.5 });
  const tt = testTube(p, 0, 0.45, 0, { color: 0xbfe0f4, level: 1.45, h: 3.4, r: 0.48, opacity: 0.7 });
  thermo(p, 0.02, 0.95, 0.1, { val: -3, min: -20, max: 100, board: false, L: 3.4, r: 0.07 });
  clampStand(p, -2.9, 3.35, 0);
  return { thermometer: [0.02, 4.4, 0.1], tube: [0.5, 2.9, 0], sample: [0, 1.4, 0.5], ice: [1.1, 1.2, 1.1], salt: [-0.9, 0.2, 1.3], beaker: [1.65, 2.0, 0] };
};

// ── 액체 파라핀 손 찜질
const paraffin = p => {
  
  const g = grp(p, -0.6, 0, 0), body = paint(0xf4f1e8), w = 4.2, d = 3.0;
  box(g, w, 0.5, d, body, 0, 0.25, 0, 0.14); for (const k of [-1, 1]) { box(g, w, 1.15, 0.28, body, 0, 0.95, k * (d / 2 - 0.14), 0.12); box(g, 0.28, 1.15, d - 0.4, body, k * (w / 2 - 0.14), 0.95, 0, 0.12); }
  od(box(g, w - 0.56, 0.8, d - 0.56, tr(0xf6ecc9, 0.72), 0, 0.9, 0, 0.02), 2); od(hush(box(g, w - 0.56, 0.02, d - 0.56, tr(0xfbf3d8, 0.75), 0, 1.31, 0, 0.004)), 3);
  box(g, 1.3, 0.3, 0.05, matte(0xdce8d2), -0.8, 0.26, d / 2 + 0.02, 0.02); const k = cyl(g, 0.16, 0.16, 0.12, paint(0x2f6b4a), 1.3, 0.26, d / 2 + 0.05); k.rotation.x = H;
  const skin = () => matte(0xf1c7a0, { roughness: 0.65 }), coatm = () => paint(0xf8f1da, { roughness: 0.28, clearcoat: 1 });
  const hand = grp(p, 1.1, 1.72, 0.1); hand.rotation.z = 0.44;
  tube(hand, [[0.2, 0.1, 0], [1.2, 0.35, 0], [2.3, 0.45, 0]], 0.34, skin()); ball(hand, -0.35, 0, 0, 0.72, 0.3, 0.55, coatm());
  [-0.39, -0.13, 0.13, 0.39].forEach((z, i) => { const l = [0.75, 0.95, 0.9, 0.65][i]; tube(hand, [[-0.7, 0, z], [-1.0, -0.03, z * 1.08], [-0.9 - l, -0.1, z * 1.16]], 0.125, coatm()); ball(hand, -0.9 - l, -0.1, z * 1.16, 0.125, 0.125, 0.125, coatm()); });
  tube(hand, [[-0.1, -0.08, 0.42], [-0.55, -0.2, 0.7], [-0.95, -0.28, 0.78]], 0.14, coatm()); ball(hand, -0.95, -0.28, 0.78, 0.14, 0.14, 0.14, coatm());
  cyl(hand, 0.37, 0.37, 0.14, coatm(), 0.3, 0.12, 0).rotation.z = H + 0.2;
  for (const [x, y] of [[0.75, 1.95], [1.1, 1.75]]) drop(p, x, y, 0.15, 0.07).traverse(o => { if (o.material) o.material = coatm(); });
  return { paraffin: [-1.6, 1.33, 0.4], bath: [-2.6, 0.7, 1.4], hand: [1.3, 2.2, 0.5], film: [0.7, 1.9, 0.7] };
};

// ── 이글루에 물 뿌리기
const iglooShot = p => {
  sky(p, 0x9fbfe0);
  const h = (x, z) => 0.14 * A.fbm(x * 0.6, z * 0.6);
  A.land(p, { w: 18, d: 10, n: 140, h, base: -0.6, color: () => new THREE.Color(0xeef4fb), layers: [0xdfe8f2, 0xd0dcea, 0xe4ecf5, 0xc7d4e4] });
  M.igloo(p, 0.6, -0.8, { R: 2.5 });
  const kid = A.child(p, -3.6, 0.9, { turn: 1.0, shirt: 0xb4512e, hair: 0x2a201a, hands: [[-0.25, 1.55, 0.6], [0.25, 1.75, 0.65]] });
  const bk = grp(p, -2.95, 1.55, 1.35); bk.rotation.set(0.5, 1.0, -0.2, 'YXZ'); lathe(bk, [[0, -0.3], [0.3, -0.3], [0.42, 0.35], [0.46, 0.36]], paint(0x2f6b4a, { side: THREE.DoubleSide })); torus(bk, 0.43, 0.03, metal(0xb7c0c8), 0, 0.35, 0).rotation.x = H;
  N(150, i => { const t = seed(i + 2), x = -2.6 + 2.6 * t + 0.25 * (seed(i + 7) - 0.5) * t, y = 1.85 + 1.5 * t - 1.35 * t * t + 0.3 * (seed(i + 9) - 0.5) * t, z = 1.45 - 0.55 * t + 0.5 * (seed(i + 13) - 0.5) * t; hush(ball(p, x, y, z, 0.035, 0.045, 0.035, tr(0x3f9fd8, 0.9))); });
  for (const [x, z, s] of [[-6, -3, 1.8], [5.5, -3.2, 2.0], [6.8, -2.0, 1.3]]) A.tree(p, x, 0, z, s, 1);
  return { igloo: [1.8, 1.8, 0.5], block: [2.3, 0.8, 0.7], water: [-1.3, 2.3, 1.1], bucket: [-2.95, 1.55, 1.5], door: [0.6, 0.4, 2.55] };
};

// ── 과일 창고의 물그릇
const tub = (p, x, z, r = 0.9) => { const g = grp(p, x, 0, z); lathe(g, [[0, 0.06], [r - 0.14, 0.06], [r, 0.62], [r + 0.07, 0.66], [r - 0.02, 0.56], [r - 0.14, 0], [0, 0]], paint(0x3f78a8, { side: THREE.DoubleSide })); od(cyl(g, r - 0.07, r - 0.07, 0.03, tr(0x9fd6ee, 0.85), 0, 0.46, 0), 2); hush(ball(g, -0.25, 0.485, -0.2, 0.3, 0.008, 0.12, tr(0xffffff, 0.85))); return g; };
const crate = (p, x, y, z, kind) => { const g = grp(p, x, y, z), w = matte(0xc4925a, { roughness: 0.7 }); box(g, 1.8, 0.1, 1.2, w, 0, 0.05, 0, 0.02); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.14, 0.62, 0.14, w, sx * 0.83, 0.34, sz * 0.53, 0.02); for (const yy of [0.22, 0.52]) { for (const sz of [-1, 1]) box(g, 1.8, 0.18, 0.06, w, 0, yy, sz * 0.6, 0.015); for (const sx of [-1, 1]) box(g, 0.06, 0.18, 1.2, w, sx * 0.9, yy, 0, 0.015); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) (kind ? orange : apple)(g, -0.6 + i * 0.4 + 0.03 * sin(j * 3), 0.62 + 0.04 * seed(i + j), -0.36 + j * 0.36, 0.5); return g; };
const storage = p => {
  sky(p, 0xd8c6a2);
  wall(p, 14, 7, -2.2, 0xd5bf9a);
  for (let i = 0; i < 17; i++) box(p, 0.05, 7, 0.05, matte(0xa88a62), -6.8 + i * 0.85, 3.5, -2.18, 0.005);
  box(p, 14, 0.2, 6, matte(0x9b8466), 0, -0.1, 0.6, 0.02);
  for (const x of [-3.0, 0, 3.0]) { crate(p, x, 0.0, -1.3, x === 0 ? 1 : 0); crate(p, x, 0.74, -1.3, x === 0 ? 0 : 1); crate(p, x, 1.48, -1.3, x === 0 ? 1 : 0); }
  tub(p, -1.8, 0.7); tub(p, 1.8, 0.7);
  M.card(p, 1.8, 1.3, 4.9, 3.3, -2.14, M.winterMap(), { depthWrite: true }); for (const s of [-1, 1]) { box(p, 0.14, 1.5, 0.14, matte(0x8a6440), 4.9 + s * 0.95, 3.3, -2.1, 0.03); box(p, 1.9, 0.14, 0.14, matte(0x8a6440), 4.9, 3.3 + s * 0.7, -2.1, 0.03); }
  return { water: [-1.8, 0.5, 0.9], tub: [2.6, 0.4, 1.2], fruit: [-3.0, 2.3, -0.7], window: [4.9, 3.3, -2.1] };
};

// ── 아이스박스와 얼음 팩
const icebox = p => {
  
  const out = paint(0x2f6f9f), inn = paint(0xf4f6f2), w = 4.6, d = 2.8, h = 1.9;
  box(p, w, 0.35, d, out, 0, 0.18, 0, 0.14); for (const k of [-1, 1]) { box(p, w, h, 0.34, out, 0, h / 2 + 0.2, k * (d / 2 - 0.17), 0.15); box(p, 0.34, h, d - 0.5, out, k * (w / 2 - 0.17), h / 2 + 0.2, 0, 0.14); box(p, w - 0.5, 0.1, 0.34, inn, 0, h + 0.2, k * (d / 2 - 0.17), 0.04); box(p, 0.34, 0.1, d - 0.5, inn, k * (w / 2 - 0.17), h + 0.2, 0, 0.04); }
  box(p, w - 0.66, 0.1, d - 0.66, inn, 0, 0.42, 0, 0.02); box(p, w - 0.68, h - 0.2, 0.06, inn, 0, h / 2 + 0.3, -d / 2 + 0.36, 0.02); for (const k of [-1, 1]) box(p, 0.06, h - 0.2, d - 0.7, inn, k * (w / 2 - 0.36), h / 2 + 0.3, 0, 0.02);
  const lid = grp(p, 0, h + 0.25, -d / 2); lid.rotation.x = -1.9; box(lid, w, 0.38, d, out, 0, 0.19, d / 2, 0.16); box(lid, w - 0.6, 0.08, d - 0.6, inn, 0, -0.01, d / 2, 0.04);
  const pack = (x, y, z, ry) => { const g = grp(p, x, y, z); g.rotation.y = ry; box(g, 1.5, 0.34, 0.95, paint(0x55b7e8, { roughness: 0.3 }), 0, 0, 0, 0.15); box(g, 1.05, 0.02, 0.55, matte(0xdff3fc), 0, 0.18, 0, 0.02); cyl(g, 0.1, 0.1, 0.12, paint(0x2b6f9f), 0.78, 0, 0).rotation.z = H; };
  pack(-0.9, h + 0.15, 0.1, 0.25); pack(1.0, h - 0.05, -0.35, -0.3);
  [[-1.5, 0.45, 0x2f8a5b], [-0.55, 0.55, 0xc9443a], [0.3, 0.6, 0xe0a52c]].forEach(([x, z, c]) => { cyl(p, 0.34, 0.34, 1.45, paint(c, { roughness: 0.25 }), x, 1.25, z); cyl(p, 0.13, 0.2, 0.32, paint(c), x, 2.12, z); cyl(p, 0.14, 0.14, 0.16, paint(0xf1ede4), x, 2.34, z); });
  apple(p, 1.2, 2.0, 0.55, 0.8); orange(p, 1.75, 1.95, 0.3, 0.8); ice(p, 0.95, 1.7, 0.5, 0.5, { rot: [0.3, 0.6, 0] }); N(14, i => ice(p, -1.8 + 3.6 * seed(i), 1.0 + 0.4 * seed(i + 3), -0.6 + 1.2 * seed(i + 7), 0.45, { rot: [seed(i), seed(i + 1) * 3, 0] }));
  return { pack: [-1.3, h + 0.35, 0.3], food: [1.2, 2.3, 0.6], wall: [-2.3, 1.2, 1.4], lid: [1.6, 3.8, -1.9] };
};

// ── 물 뿌린 마당
const yard = p => {
  sky(p, 0xbfe3f2);
  const wet = (x, z) => { const a = hypot((x - 1.0) / 2.6, (z - 0.9) / 1.6) + 0.5 * A.fbm(x * 1.3, z * 1.3); return a < 1; };
  A.land(p, { w: 16, d: 9, n: 220, h: (x, z) => 0.03 * A.fbm(x, z), base: -0.6, color: (x, z) => new THREE.Color(wet(x, z) ? 0x8f6e4a : 0xdcc08d).offsetHSL(0, 0, 0.05 * A.fbm(x * 4, z * 4)) });
  A.house(p, -3.4, 0, -2.7, 2.6, { style: 'tile' });
  for (const [x, z, s] of [[2.6, -3.0, 2.1], [5.0, -2.4, 1.7]]) A.tree(p, x, 0, z, s, 0);
  N(9, i => A.pebble(p, -6 + i * 1.45, 0.06, 2.9 + 0.3 * seed(i), 0.1, 0xa49a8a));
  A.child(p, -2.3, 0.7, { turn: 1.25, shirt: 0x2f6b4a, hands: [[-0.2, 1.2, 0.7], [0.2, 1.3, 0.75]] });
  tube(p, [[-7.5, 0.1, 1.6], [-4.8, 0.1, 2.1], [-3.0, 0.1, 1.4], [-2.4, 0.7, 0.9], [-1.55, 1.25, 0.55]], 0.09, paint(0x2f8a5b), { n: 90 });
  const nz = cyl(p, 0.09, 0.15, 0.4, metal(0xd7b25a), -1.38, 1.3, 0.55); nz.rotation.z = -H + 0.2;
  N(260, i => { const t = seed(i + 2), x = -1.18 + 3.4 * t, y = 1.32 + 1.5 * t - 2.7 * t * t + 0.45 * (seed(i + 9) - 0.5) * t, z = 0.55 + 1.6 * (seed(i + 13) - 0.5) * t; if (y > 0.05) hush(ball(p, x, y, z, 0.028, 0.04, 0.028, tr(0x2f8fd0, 0.9))); });
  for (const [x, z, r] of [[1.5, 0.9, 0.7], [0.4, 1.4, 0.45], [2.4, 0.5, 0.35]]) hush(od(ball(p, x, 0.035, z, r, 0.012, r * 0.55, tr(0x9fd6ee, 0.65)), 3));
  return { spray: [0.3, 1.5, 0.55], wet: [2.6, 0.06, 1.4], dry: [4.8, 0.06, 1.6], hose: [-4.8, 0.15, 2.1] };
};

// ── 에어컨 실내기와 실외기
const acView = p => {
  sky(p, 0xcfe4f1);
  box(p, 5.6, 0.2, 3, matte(0xc99a66), -3.1, -0.1, 0, 0.02); box(p, 5.2, 0.2, 3, matte(0xb5b2a8), 2.9, -0.1, 0, 0.02);
  box(p, 5.6, 4.6, 0.16, matte(0xf1e8d6), -3.1, 2.3, -1.45, 0.02);
  box(p, 0.55, 4.6, 3, matte(0xd9d0bd), 0, 2.3, 0, 0.02); for (let j = 0; j < 14; j++) box(p, 0.57, 0.02, 3.02, matte(0xb4a890), 0, 0.33 * j + 0.2, 0, 0.002);
  const ind = grp(p, -1.0, 3.5, 0); box(ind, 1.0, 0.9, 2.4, paint(0xf8f6f0), 0, 0, 0, 0.22); box(ind, 0.1, 0.14, 2.0, matte(0x6d737a), -0.47, -0.28, 0, 0.03); const fl = box(ind, 0.3, 0.06, 2.0, paint(0xe2e0d8), -0.6, -0.45, 0, 0.02); fl.rotation.z = 0.6;
  ball(ind, -0.51, 0.18, 0.9, 0.03, 0.045, 0.045, flat(0x54c27c));
  N(26, i => { const t = (i % 13) / 12; cloud(p, -1.75 - 2.3 * t, 3.05 - 1.1 * t, -0.6 + (i < 13 ? 0 : 1.2), 0.45 + 0.6 * t, 0.3, 0x9fd0ee); });
  const out = grp(p, 2.3, 1.25, 0); box(out, 2.2, 2.0, 1.4, paint(0xeceae2), 0, 0, 0, 0.14); for (const k of [-0.75, 0.75]) box(out, 0.22, 0.28, 1.6, paint(0x6d737a), k, -1.12, 0, 0.04);
  const fan = grp(out, -0.25, 0, 0.71); cyl(fan, 0.78, 0.78, 0.04, matte(0x3a4048), 0, 0, 0).rotation.x = H; for (let i = 0; i < 3; i++) { const b = ball(fan, 0.36 * cos(i * 2.09), 0.36 * sin(i * 2.09), 0.04, 0.34, 0.17, 0.02, paint(0x8d959f)); b.rotation.z = i * 2.09 + 0.6; } cyl(fan, 0.16, 0.16, 0.12, paint(0x2b313a), 0, 0, 0.06).rotation.x = H;
  for (let r = 0.25; r <= 0.79; r += 0.135) torus(fan, r, 0.014, metal(0xb7c0c8), 0, 0, 0.13); for (let i = 0; i < 8; i++) line(fan, [0, 0, 0.14], [0.8 * cos(i * PI / 4), 0.8 * sin(i * PI / 4), 0.14], metal(0xb7c0c8), 0.012);
  for (let j = 0; j < 12; j++) box(out, 0.36, 0.045, 0.02, matte(0x8d959f), 0.82, -0.75 + j * 0.135, 0.71, 0.008);
  for (const [dz, r, c] of [[-0.35, 0.09, 0xc9773d], [-0.62, 0.065, 0xc9773d]]) tube(p, [[-0.6, 3.25, dz], [0.45, 3.25, dz], [0.75, 3.05, dz], [0.75, 1.5, dz], [0.9, 1.3, dz], [1.3, 1.3, dz]], r, matte(0xf4f1e8), { n: 90 });
  N(24, i => { const t = (i % 12) / 11; cloud(p, 2.0 + 0.5 * sin(i), 1.2 + 0.3 * cos(i * 2.4) + 0.5 * t, 1.1 + 1.8 * t, 0.55 + 0.75 * t, 0.26, 0xf4a27a); });
  A.tree(p, 4.7, 0, -0.8, 1.6, 0);
  return { indoor: [-1.0, 3.95, 1.0], cold: [-3.3, 2.4, 0.6], outdoor: [3.1, 2.25, 0.7], fan: [2.05, 1.25, 0.9], hot: [2.3, 1.7, 2.6], pipe: [0.75, 2.3, -0.3], wall: [0, 4.3, 1.5] };
};

// ── 증기 난방기
const radiator = p => {
  sky(p, 0xf1e4cf);
  wall(p, 12, 6.5, -1.1, 0xf0dfc2);
  box(p, 12, 0.2, 5, matte(0xb88a58), 0, -0.1, 0.8, 0.02);
  const iron = () => paint(0xe9e3d2, { roughness: 0.4, metalness: 0.2 });
  for (let i = 0; i < 10; i++) { const x = -2.25 + i * 0.5; for (const z of [-0.28, 0.28]) box(p, 0.3, 2.5, 0.34, iron(), x, 1.65, z, 0.15); for (const y of [0.65, 2.75]) box(p, 0.3, 0.55, 0.85, iron(), x, y, 0, 0.14); }
  for (const y of [0.65, 2.75]) cyl(p, 0.16, 0.16, 5.0, iron(), 0, y, 0).rotation.z = H;
  for (const x of [-2.0, 2.0]) box(p, 0.22, 0.4, 0.7, iron(), x, 0.2, 0, 0.05);
  const pipe = metal(0x8f9aa6, { roughness: 0.4 }); tube(p, [[-4.4, 4.6, -0.8], [-3.4, 4.6, -0.8], [-3.15, 4.2, -0.7], [-3.15, 2.9, -0.1], [-2.9, 2.75, 0], [-2.4, 2.75, 0]], 0.14, pipe, { n: 90 });
  tube(p, [[2.4, 0.65, 0], [3.0, 0.65, 0], [3.2, 0.4, 0], [3.2, -0.05, 0]], 0.11, pipe);
  cyl(p, 0.22, 0.22, 0.35, metal(0xc9a24a), -3.15, 3.5, -0.4); const wh = torus(p, 0.3, 0.055, paint(0xc9443a), -3.15, 3.5, 0.05); line(p, [-3.45, 3.5, 0.05], [-2.85, 3.5, 0.05], paint(0xc9443a), 0.04); line(p, [-3.15, 3.2, 0.05], [-3.15, 3.8, 0.05], paint(0xc9443a), 0.04); line(p, [-3.15, 3.5, -0.4], [-3.15, 3.5, 0.05], metal(), 0.05);
  N(7, i => { const x = -1.8 + i * 0.6; hush(tube(p, N(14, k => [x + 0.09 * sin(k * 0.8 + i), 3.2 + k * 0.1, 0]), 0.03, tr(0xf2a35a, 0.4))); });
  return { steam: [-3.6, 4.6, -0.6], valve: [-3.15, 3.5, 0.15], body: [0.3, 1.7, 0.45], drain: [3.2, 0.3, 0.1], heat: [0, 3.8, 0] };
};

// ── 동결 건조 과일과 라면 건더기
const freezeDried = p => {
  
  const bowl = (x, z, c) => lathe(p, [[0, 0.06], [1.2, 0.06], [1.75, 0.62], [1.86, 0.66], [1.72, 0.52], [1.18, 0], [0, 0]], paint(c, { side: THREE.DoubleSide }), x, 0, z);
  bowl(-2.0, 0, 0xf8f6ef); bowl(2.0, 0, 0x2f4f6b);
  const slice = (x, y, z, r, c, inner, k, seeds) => { const g = grp(p, x, y, z); g.rotation.set(0.25 * (seed(k) - 0.5), k * 1.3, 0.3 * (seed(k + 3) - 0.5)); cyl(g, r, r * 0.96, 0.13, matte(c, { roughness: 1 }), 0, 0, 0, 40); cyl(g, r * 0.62, r * 0.62, 0.135, matte(inner, { roughness: 1 }), 0, 0.004, 0, 30); N(26, i => { const a = i * 2.4, q = r * 0.9 * Math.sqrt((i + 0.5) / 26); ball(g, q * cos(a), 0.072, q * sin(a), 0.028, 0.008, 0.028, matte(i % 3 ? inner : 0xfff3e8)); }); if (seeds) N(10, i => ball(g, r * 0.36 * cos(i * 0.63), 0.08, r * 0.36 * sin(i * 0.63), 0.028, 0.014, 0.045, paint(0x23241c)).rotation.y = -i * 0.63); };
  N(16, i => { const a = i * 2.4, q = 1.2 * Math.sqrt((i + 0.5) / 16), x = -2 + q * cos(a), z = q * sin(a), y = 0.22 + 0.3 * (1 - q / 1.3) + 0.04 * (i % 3); if (i % 3 === 0) slice(x, y, z, 0.42, 0x8fae4a, 0xf1eccb, i, true); else if (i % 3 === 1) slice(x, y, z, 0.4, 0xd34a50, 0xf3b7ae, i); else slice(x, y, z, 0.36, 0xe9cf86, 0xf6e8bb, i); });
  N(150, i => { const a = i * 2.4, q = 1.3 * Math.sqrt(seed(i + 1)), x = 2 + q * cos(a), z = q * sin(a), y = 0.2 + 0.35 * (1 - q / 1.4) + 0.14 * seed(i + 3), k = i % 6; let m; if (k < 2) m = torus(p, 0.11, 0.04, matte(k ? 0x5d8f3c : 0x8fb558), x, y, z); else if (k === 2) m = box(p, 0.22, 0.07, 0.15, matte(0xc9443a, { flatShading: true }), x, y, z, 0.02); else if (k === 3) m = box(p, 0.24, 0.16, 0.2, matte(0xf2cf55), x, y, z, 0.07); else if (k === 4) m = box(p, 0.2, 0.13, 0.18, matte(0x8a5f42, { flatShading: true }), x, y, z, 0.05); else m = box(p, 0.18, 0.12, 0.16, matte(0xe0903f), x, y, z, 0.03); m.rotation.set(seed(i) * 2 - 1 + (k < 2 ? H : 0), seed(i + 5) * 3, seed(i + 8) - 0.5); });
  return { fruit: [-2.0, 0.7, 0.5], flakes: [2.0, 0.7, 0.5] };
};

// ── 안데스 들판의 감자
const andes = p => {
  sky(p, 0x8cc4ec);
  const h = (x, z) => 0.1 * A.fbm(x * 0.8, z * 0.8);
  A.land(p, { w: 18, d: 9, n: 160, h, base: -0.6, color: (x, z) => new THREE.Color(0xb99c6c).lerp(new THREE.Color(0x9a8a52), Math.max(0, Math.min(1, A.fbm(x, z) * 3 + 0.4))) });
  const peak = (x, z, R, H_, k) => { const g = new THREE.ConeGeometry(R, H_, 56, 24), a = g.attributes.position, col = []; for (let i = 0; i < a.count; i++) { const vx = a.getX(i), vy = a.getY(i), vz = a.getZ(i), t = vy / H_ + 0.5, n = A.fbm(vx * 1.6 + k, vz * 1.6 + vy); const f = 1 + 0.55 * n * (1 - t * 0.8); a.setXYZ(i, vx * f, vy + 0.35 * n * (1 - t), vz * f * 0.45); const c = new THREE.Color(t + 0.25 * n > 0.62 ? 0xf7fbff : 0x7c6f68); if (t < 0.3) c.lerp(new THREE.Color(0x8f8560), 1 - t / 0.3); col.push(c.r, c.g, c.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); mesh(p, g, matte(0xffffff, { vertexColors: true, flatShading: true }), x, H_ / 2 - 0.05, z); };
  peak(-5.2, -3.6, 3.4, 3.9, 1); peak(-1.4, -3.9, 3.0, 3.1, 5); peak(3.0, -3.7, 3.8, 4.4, 9); peak(7.0, -3.5, 2.6, 2.7, 13);
  N(110, i => { const c = i % 9, x = -5.4 + (i % 19) * 0.56 + 0.2 * seed(i), z = -0.9 + Math.floor(i / 19) * 0.55 + 0.2 * seed(i + 3), dry = x < -0.8 ? 0.15 : 1; M.spud(p, x, 0.16 - 0.03 * dry, z, 0.17 + 0.03 * seed(i + 5), i, dry, dry > 0.5 ? (c % 3 ? 0x6f5138 : 0x84644a) : (c % 4 ? 0xc0925a : 0xa9694a)); });
  A.child(p, 5.9, 0.2, { turn: -0.9, shirt: 0xb4442f, hair: 0x1f1712 });
  cyl(p, 0.55, 0.55, 0.05, matte(0x7a3b2a), 5.9, 2.48, 0.2); cyl(p, 0.24, 0.32, 0.3, matte(0x7a3b2a), 5.9, 2.63, 0.2);
  N(3, i => cloud(p, -4 + i * 3.6, 4.7 - 0.3 * (i % 2), -4.2, 2.0, 0.8, 0xffffff));
  return { fresh: [-3.4, 0.3, 0.8], dried: [2.2, 0.25, 1.0], snow: [3.0, 3.9, -3.2], person: [5.9, 1.6, 0.5] };
};

// ── 김이 나는 주전자
const kettleShot = p => { const st = M.stove(p, 0, 0, 0, { w: 3.6, d: 2.4 }); M.kettle(p, -0.9, st.top, 0, { s: 1.25 }); M.blueFire(p, -0.9, 0.58, 0, 0.5); const sx = -0.9 + 2.25, sy = st.top + 1.82; steam(p, sx + 0.3, sy + 0.45, 0.1, 17, 1.0, 0xaebfca); steam(p, sx + 0.38, sy + 0.6, 0.2, 15, 1.1, 0xbccbd4); N(8, i => cloud(p, sx + 0.22 + i * 0.05, sy + 0.34 + i * 0.09, 0.15, 0.3 + i * 0.045, 0.5, 0xa9bbc6)); return { spout: [sx, sy, 0], gap: [sx + 0.14, sy + 0.28, 0], mist: [sx + 0.75, sy + 1.6, 0.2], gone: [sx + 1.1, sy + 3.2, 0.2], kettle: [-0.9, st.top + 1.0, 1.3] }; };

// ── 버터 녹기
const butterShot = p => { M.pan(p, -0.6, 0, 0, { r: 1.6 }); M.butter(p, -0.6, 0.03, 0, 1.45); return { solid: [-0.6, 0.6, 0.1], liquid: [-1.5, 0.08, 0.4], pan: [-2.0, 0.3, 0.9] }; };


// ── 여는 그림: 여름 장터
const iceSculpt = (p, x, y, z) => { const g = grp(p, x, y, z), m = () => tr(0xbfe6f8, 0.78, { roughness: 0.06, emissive: 0x2a5a70, emissiveIntensity: 0.12 });
  box(g, 1.8, 0.5, 1.2, m(), 0, 0.25, 0, 0.1); od(ball(g, 0.05, 0.92, 0, 0.8, 0.46, 0.5, m()), 3);
  od(tube(g, [[0.55, 1.05, 0], [0.95, 1.5, 0], [0.7, 2.0, 0], [0.55, 2.35, 0], [0.75, 2.6, 0]], 0.17, m(), { n: 60 }), 3); od(ball(g, 0.82, 2.62, 0, 0.27, 0.2, 0.2, m()), 4); const bk = od(mesh(g, new THREE.ConeGeometry(0.09, 0.36, 20), m(), 1.14, 2.55, 0), 4); bk.rotation.z = -H - 0.25;
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const w = od(ball(g, -0.25 - i * 0.2, 1.15 + i * 0.16, s * (0.42 + 0.03 * i), 0.62 - i * 0.07, 0.13, 0.08, m()), 5); w.rotation.z = -0.35 - i * 0.14; }
  for (const [a, b] of [[-0.3, 1.1], [0.3, 0.85]]) hush(od(tube(g, [[a, b + 0.2, 0.5], [a + 0.3, b + 0.28, 0.46]], 0.025, tr(0xffffff, 0.9)), 8));
  // 물방울은 몸통과 받침 얼음의 겉면에 붙여 둔다.
  for (const [dx, dy] of [[-0.35, 0.8], [0.05, 0.72], [0.4, 0.86], [0.55, 0.68], [0.2, 0.98]]) drop(g, dx, dy, 0.5 * Math.sqrt(1 - ((dx - 0.05) / 0.8) ** 2 - ((dy - 0.92) / 0.46) ** 2), 0.045, { flat: 0.6 });
  for (const [dx, dy] of [[-0.6, 0.3], [-0.1, 0.18], [0.45, 0.34], [0.7, 0.2]]) drop(g, dx, dy, 0.61, 0.045, { flat: 0.5 });
  return g; };
const bingsu = (p, x, y, z, s = 1) => { const g = small(p, x, y, z, s); lathe(g, [[0, 0.02], [0.3, 0.02], [0.2, 0.18], [0.62, 0.42], [0.72, 0.72], [0.66, 0.72], [0.5, 0.45], [0, 0.4]], paint(0x3f7fb0, { side: THREE.DoubleSide }));
  N(70, i => { const a = i * 2.4, f = (i + 0.5) / 70, k = 0.58 * Math.sqrt(1 - f) , yy = 0.68 + 0.6 * f; ball(g, k * cos(a), yy, k * sin(a), 0.14, 0.11, 0.14, matte(0xf8fcff, { emissive: 0x7b90a8, emissiveIntensity: 0.12 })); });
  N(16, i => ball(g, 0.3 * cos(i * 2.4) * seed(i + 1), 1.28 - 0.14 * seed(i), 0.3 * sin(i * 2.4) * seed(i + 1) + 0.08, 0.1, 0.08, 0.1, paint(0x8f2f2a))); box(g, 0.22, 0.2, 0.22, paint(0xf2c233), -0.3, 1.1, 0.3, 0.05); ball(g, 0.25, 1.25, 0.2, 0.16, 0.16, 0.16, paint(0xd8344a)); return g; };
const candyFloss = (p, x, y, z, c, s = 1) => { const g = small(p, x, y, z, s); line(g, [0, -0.8, 0], [0, 0.1, 0], matte(0xd9b47a), 0.035); N(26, i => { const a = i * 2.4, f = (i + 0.5) / 26, k = 0.42 * Math.sin(PI * f) + 0.06; ball(g, k * cos(a), f * 1.0, k * sin(a), 0.22, 0.19, 0.22, matte(c, { roughness: 1, emissive: c, emissiveIntensity: 0.22 })); }); return g; };
const market = p => {
  sky(p, 0x9fd3f2);
  box(p, 24, 0.3, 14, matte(0xd9c6a0), 0, -0.15, 2.3, 0.02);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 28; i++) { const x = -12 + i * 0.9 + (j % 2) * 0.45, z = -2.6 + j * 0.5; box(p, 0.84, 0.03 + 0.012 * seed(i + j * 31), 0.45, matte([0xdcc9a3, 0xd2bd94, 0xe4d3ae, 0xc9b48c][Math.floor(4 * seed(i * 7 + j * 13))], { roughness: 0.95 }), x, 0.005, z, 0.02); }
  box(p, 24, 0.06, 2.0, matte(0x8fb35a), 0, 0.0, -3.7, 0.02); A.grass(p, [-12, 12, -4.6, -2.75], { n: 2600, h: () => 0.03, size: 0.2 });
  N(260, i => A.pebble(p, -11 + 22 * seed(i + 5), 0.035, -2.6 + 6.6 * seed(i + 9), 0.018 + 0.03 * seed(i), [0xb8a27a, 0xe9dcbc, 0x9d8a68][i % 3]));
  for (const [x, s] of [[-8.6, 3.0], [-5.6, 2.2], [-1.6, 2.6], [2.4, 2.1], [8.4, 3.0]]) A.tree(p, x, 0, -4.2, s, 0);
  for (const [x, c] of [[-3.6, 0xc9705a], [4.6, 0x5a86a8], [0.6, 0xc99a4a]]) A.house(p, x, 0, -4.4, 1.8, { roof: c });
  for (const [x, y] of [[-6, 6.0], [1.5, 6.4], [6.5, 5.7]]) for (let i = 0; i < 4; i++) cloud(p, x + i * 0.55, y + 0.15 * (i % 2), -4.6, 1.2, 0.85, 0xffffff);
  const flags = N(34, i => [-9 + i * 0.55, 5.5 - 0.35 * Math.sin(PI * ((i % 11) / 11)), -2.6]); tube(p, flags, 0.02, matte(0x6b5a48)); flags.forEach(([x, y, z], i) => { const f = mesh(p, new THREE.ConeGeometry(0.17, 0.4, 3), matte([0xd8483c, 0xf0b732, 0x2f8a5b, 0x3f7fb0][i % 4]), x, y - 0.22, z); f.rotation.x = PI; f.scale.z = 0.15; });
  box(p, 2.5, 0.18, 1.6, matte(0xa9713f), -5.0, 0.95, 0.3, 0.04); for (const a of [-1, 1]) for (const b of [-1, 1]) box(p, 0.14, 0.9, 0.14, matte(0x8a5a33), -5.0 + a * 1.1, 0.45, 0.3 + b * 0.65, 0.02);
  iceSculpt(p, -5.05, 1.04, 0.3); hush(od(ball(p, -5.0, 1.05, 0.55, 1.15, 0.015, 0.5, tr(0x8fd0ee, 0.75)), 3)); hush(od(ball(p, -4.4, 0.02, 1.45, 0.75, 0.012, 0.35, tr(0x6fb4d8, 0.7)), 3));
  const st = M.stall(p, -1.9, -0.6, { w: 3.0, color: 0x3f7fb0 });
  bingsu(p, -2.6, st.top, -0.35, 0.95); M.iceCup(p, -0.72, st.top, -0.1, { s: 0.7 });
  const mach = grp(p, -2.75, st.top, -1.05); box(mach, 0.8, 0.2, 0.6, paint(0xc9443a), 0, 0.1, 0, 0.06); box(mach, 0.16, 1.15, 0.5, paint(0xc9443a), -0.3, 0.68, 0, 0.05); box(mach, 0.8, 0.3, 0.6, paint(0xc9443a), 0, 1.38, 0, 0.08); ice(mach, 0.12, 1.0, 0, 0.36);
  const cs = M.stall(p, 1.55, -0.6, { w: 3.0, color: 0xd9822e });
  const br = grp(p, 0.8, cs.top, -0.5); box(br, 0.95, 0.24, 0.8, paint(0x39424e), 0, 0.12, 0, 0.05); lathe(br, [[0, 0.26], [0.4, 0.26], [0.47, 0.82], [0.51, 0.83], [0.44, 0.84], [0.37, 0.32], [0, 0.32]], metal(0xc3ccd4, { side: THREE.DoubleSide })); cyl(br, 0.43, 0.43, 0.02, paint(0xf6dc8a, { roughness: 0.2 }), 0, 0.73, 0); line(br, [0.47, 0.72, 0], [1.0, 0.78, 0.1], paint(0x2b313a), 0.05); steam(p, 0.8, cs.top + 0.95, -0.5, 5, 0.4, 0xffffff);
  [[1.85, 0.75, 0xd8483c], [2.25, 0.55, 0xf4ead0], [2.65, 0.9, 0x5a9a78]].forEach(([x, h, c]) => candle(p, x, cs.top, -0.4, { h, r: 0.16, plate: 0, lit: false, color: c }));
  candle(p, 1.95, cs.top, 0.0, { h: 0.45, r: 0.2, plate: 0.3, fh: 0.45, glow: 0.3 });
  const cart = grp(p, 4.75, 0, 0.15); box(cart, 1.9, 0.85, 1.2, paint(0xd8607a), 0, 0.9, 0, 0.12); for (const a of [-0.65, 0.65]) { const w = cyl(cart, 0.38, 0.38, 0.14, paint(0x39424e), a, 0.38, 0.66); w.rotation.x = H; cyl(cart, 0.13, 0.13, 0.17, metal(0xc3ccd4), a, 0.38, 0.67).rotation.x = H; }
  lathe(cart, [[0, 1.34], [0.55, 1.34], [0.98, 1.75], [1.03, 1.76], [0.9, 1.78], [0.5, 1.45], [0, 1.45]], metal(0xd6dce2, { side: THREE.DoubleSide })); cyl(cart, 0.14, 0.17, 0.3, metal(0x8f9aa6), 0, 1.6, 0);
  candyFloss(cart, -0.3, 2.05, 0.1, 0xf6a8c4, 0.85); candyFloss(cart, 0.85, 2.55, 0.2, 0xbfe0f6, 0.8);
  line(cart, [-0.95, 1.2, -0.45], [-0.95, 3.5, -0.45], metal(0xc3ccd4), 0.045); const um = mesh(cart, new THREE.ConeGeometry(1.15, 0.55, 8, 1, true), matte(0xf0b732, { side: THREE.DoubleSide }), -0.95, 3.7, -0.45); um.userData.noShadow = true;
  const ib = grp(p, 3.15, 0, 1.55), blue = paint(0x2f6f9f); box(ib, 1.5, 0.15, 1.0, blue, 0, 0.08, 0, 0.05); for (const k of [-1, 1]) { box(ib, 1.5, 0.75, 0.14, blue, 0, 0.45, k * 0.45, 0.06); box(ib, 0.14, 0.75, 0.85, blue, k * 0.68, 0.45, 0, 0.06); }
  M.dryice(ib, -0.3, 0.72, 0, 0.35, 2); M.dryice(ib, 0.3, 0.7, 0.05, 0.3, 6); M.fog(ib, 0, 0.9, 0.05, 0.6, 0.35, 10, 0.55, 0.55, 0xffffff); N(26, i => { const a = i * 2.4; cloud(p, 3.15 + (0.8 + 0.7 * seed(i)) * cos(a), 0.14 + 0.25 * seed(i + 3) , 1.6 + (0.55 + 0.4 * seed(i + 1)) * Math.abs(sin(a)), 0.6 + 0.4 * seed(i + 5), 0.45, 0xffffff); });
  for (const x of [6.2, 8.6]) cyl(p, 0.07, 0.07, 3.2, matte(0x8a5a33), x, 1.6, 0.1); tube(p, [[6.2, 3.1, 0.1], [7.4, 2.95, 0.1], [8.6, 3.1, 0.1]], 0.025, matte(0xf1ede4));
  const geo = new THREE.PlaneGeometry(1.6, 1.7, 30, 16), a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.08 * sin(a.getX(i) * 6) * (1 - a.getY(i) / 0.85) * 0.6); geo.computeVertexNormals(); mesh(p, geo, matte(0x3f8f86, { side: THREE.DoubleSide }), 7.25, 2.13, 0.14);
  for (const x of [6.7, 7.8]) box(p, 0.12, 0.3, 0.14, paint(0xf0b732), x, 3.0, 0.14, 0.03); N(4, i => drop(p, 6.75 + i * 0.33, 0.95 - 0.35 * seed(i), 0.18, 0.06));
  // 장사하는 사람(가게 뒤)과 구경하는 아이(가게 앞)
  const seller = A.child(p, 0, 0, { shirt: 0x3f7a58, hair: 0x2b201a, hands: [[-0.62, 1.34, 0.62], [0.55, 1.62, 0.6]] }); seller.scale.setScalar(1.16); seller.position.set(2.75, 0, -1.55); seller.rotation.y = -0.34;
  const apron = grp(seller); box(apron, 0.42, 0.5, 0.05, matte(0xf4ead0), 0, 1.3, 0.3, 0.03);
  const seller2 = A.child(p, 0, 0, { shirt: 0xc9643a, hair: 0x4a3426, hands: [[-0.55, 1.45, 0.6], [0.5, 1.1, 0.2]] }); seller2.scale.setScalar(1.14); seller2.position.set(-1.55, 0, -1.62); seller2.rotation.y = 0.25;
  const kid = A.child(p, 0, 0, { shirt: 0xf0b732, hair: 0x2f231c, hands: [[-0.52, 1.0, 0.15], [0.55, 1.5, 0.42]] }); kid.position.set(0.15, 0, 1.55); kid.rotation.y = 0.55; kid.scale.setScalar(0.94);
  { const b = grp(kid); candyFloss(b, 0.55, 2.05, 0.45, 0xf6a8c4, 0.7); }
  return { sculpture: [-5.0, 2.6, 0.8], meltwater: [-4.4, 0.05, 1.5], bingsu: [-2.6, st.top + 1.0, -0.1], cup: [-0.72, st.top + 0.7, 0.3], pot: [0.8, cs.top + 0.8, -0.1], candles: [2.25, cs.top + 0.6, -0.2], candy: [4.45, 2.6, 0.4], fog: [3.15, 0.45, 2.4], cloth: [7.25, 2.1, 0.2] };
};

// ── 저울, 거름종이, 스포이트, 갈색 시약병
const scaleSet = p => { const r = acetonePaper('c')(p); reagent(p, 2.9, -0.2, { c: 0x7a4418, liq: 0xd8e4ea, s: 1.05 }); const d = dropperIn(p, -3.9, 0.14, 1.2, { fill: 0xd8ecf4, rot: -H, s: 1.05 }); return { paper: [0.75, 0.85, 0.2], lcd: r.lcd, bottle: [2.9, 1.3, 0.4], dropper: [-3.0, 0.15, 1.2] }; };

// ── 염전
const saltfarm = p => {
  sky(p, 0xbfe3f5);
  box(p, 16, 0.3, 9, matte(0xa98d6a), 0, -0.17, -0.3, 0.02);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const x = -3.6 + i * 3.6, z = -1.9 + j * 2.5, dry = (i + j) / 4; od(hush(box(p, 3.3, 0.04, 2.2, tr(dry > 0.6 ? 0xdcebf2 : 0x8fc4dc, 0.85), x, 0.0, z, 0.01)), 2); box(p, 3.6, 0.14, 0.18, matte(0x7a624a), x, 0.05, z - 1.19, 0.05); box(p, 0.18, 0.14, 2.4, matte(0x7a624a), x - 1.75, 0.05, z, 0.05); box(p, 0.18, 0.14, 2.4, matte(0x7a624a), x + 1.75, 0.05, z, 0.05); box(p, 3.6, 0.14, 0.18, matte(0x7a624a), x, 0.05, z + 1.19, 0.05); }
  const pile = (x, z, r, h) => { const salt = () => matte(0xfbfdff, { roughness: 0.6, emissive: 0x8796aa, emissiveIntensity: 0.14, flatShading: true }); mesh(p, new THREE.ConeGeometry(r, h, 40, 6), salt(), x, h / 2 + 0.05, z); N(90, i => { const f = seed(i + x), a = i * 2.4, k = r * (1 - f) + 0.03; box(p, 0.09, 0.09, 0.09, salt(), x + k * cos(a), 0.05 + h * f, z + k * sin(a), 0.01).rotation.set(i, i * 2, i * 3); }); };
  pile(2.9, 0.9, 0.75, 0.8); pile(4.4, 0.3, 0.6, 0.65); pile(3.9, 1.6, 0.45, 0.45);
  line(p, [-1.4, 0.1, 1.3], [1.4, 0.6, 1.0], matte(0xb9824b), 0.06); box(p, 0.14, 0.32, 1.3, matte(0x8a5a33), -1.5, 0.2, 1.3, 0.03); N(60, i => box(p, 0.07, 0.07, 0.07, matte(0xffffff), -1.8 - 0.3 * seed(i), 0.06 + 0.1 * seed(i + 1), 0.8 + 1.0 * seed(i + 2), 0.008).rotation.set(i, i, i));
  const hut = grp(p, -4.6, 0, -4.0); A.house(hut, 0, 0, 0, 2.0, { roof: 0x6d757f });
  for (const x of [1.0, 3.4, 6.0]) A.tree(p, x, 0, -4.2, 1.7, 1);
  return { water: [-3.6, 0.05, 0.6], salt: [2.9, 0.8, 1.3], pond: [0, 0.05, -1.9] };
};

// ── 채반에 고추 말리기
const pepper = p => {
  const straw = matte(0xcfa45c, { roughness: 0.8 });
  cyl(p, 3.0, 3.0, 0.08, matte(0xb98b47), 0, 0.04, 0, 96);
  for (let i = -15; i <= 15; i++) { const t = i * 0.19, l = Math.sqrt(9 - t * t); box(p, 0.11, 0.04, l * 2, straw, t, 0.1, 0, 0.015); if (i % 2 === 0) box(p, l * 2, 0.03, 0.09, matte(0xdcb873), 0, 0.125, t, 0.01); }
  for (const [y, r] of [[0.14, 3.0], [0.26, 3.04]]) torus(p, r, 0.09, matte(0x9a6c34), 0, y, 0).rotation.x = H;
  N(46, i => { const a = i * 2.4, k = 2.5 * Math.sqrt((i + 0.5) / 46), x = k * cos(a), z = k * sin(a), u = seed(i) * 2 * PI, L = 0.75 + 0.2 * seed(i + 3), g = grp(p, x, 0.24 + 0.05 * (i % 3), z); g.rotation.y = u; const red = paint([0xb4261c, 0xc9331f, 0x8f1d18][i % 3], { roughness: 0.35 });
    const pts = [[-L / 2, 0, 0], [-L / 6, 0.02, 0.04], [L / 6, 0.02, 0.08], [L / 2, 0, 0.02]]; const c = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q))); N(22, j => { const t = j / 21, q = c.getPoint(t), r = 0.115 * (1 - t ** 2 * 0.88) + 0.008; ball(g, q.x, q.y, q.z, r * 1.5, r * 0.8, r, red); }); tube(g, [[-L / 2 - 0.02, 0.03, 0], [-L / 2 - 0.14, 0.07, -0.04], [-L / 2 - 0.22, 0.13, -0.02]], 0.03, matte(0x5f7a32)); ball(g, -L / 2 - 0.03, 0.02, 0, 0.08, 0.09, 0.11, matte(0x6f8c3a)); });
  return { pepper: [0.3, 0.45, 0.6], tray: [2.8, 0.25, 1.1] };
};

// ── 나무 도막, 그릇에 옮긴 색 물, 풍선과 주사기
const woodBlk = p => { const g = grp(p, 0, 0, 0); g.rotation.y = 0.4; box(g, 2.2, 1.6, 1.5, matte(0xd2a066, { roughness: 0.65 }), 0, 0.8, 0, 0.08); for (let i = 0; i < 6; i++) tube(g, N(20, k => [-1.02 + k * 0.107, 0.22 + i * 0.24 + 0.04 * sin(k * 0.5 + i), 0.756]), 0.011, matte(0x9a6c3a)); for (let r = 0.14; r < 0.7; r += 0.15) { const t = torus(g, r, 0.012, matte(0x9a6c3a), 1.106, 0.7, 0); t.rotation.y = H; } return { block: [0, 1.2, 0.8] }; };
const shapes = p => { const c = 0xe2574a, top = 0xf49a86; const a = grp(p, -1.6, 0, 0); pool(a, 0.56, 0.08, 1.9, { color: c, top, opacity: 0.7 }); beaker(a, 0, 0, 0, { r: 0.62, h: 3.0 });
  const b = grp(p, 0.9, 0, 0); od(lathe(b, [[0, 0.07], [1.1, 0.07], [1.34, 0.4], [1.42, 0.75], [0, 0.75]], tr(c, 0.7, { side: THREE.DoubleSide })), 2); od(cyl(b, 1.42, 1.42, 0.012, tr(top, 0.85), 0, 0.75, 0), 3); vessel(b, [[0.001, 0], [1.12, 0.02], [1.4, 0.4], [1.52, 1.0], [1.6, 1.35]], { o: 0.2, lip: 0.045 });
  return { tall: [-1.6, 1.4, 0.6], wide: [0.9, 0.5, 1.4] }; };
const balloonSyr = p => { G.balloon(p, -1.3, 0.14, 0, { f: 0.95, color: 0x2f8ad0 }); syringe(p, 1.3, 0, 0, { v: 0.7, L: 3.0, r: 0.52 }); return { balloon: [-1.3, 1.8, 1.0], syringe: [1.3, 1.6, 0.6] }; };

// ── 서리 내린 잎
const frostLeaf = p => {
  sky(p, 0xc9d9e6);
  const half = (t, w) => w * Math.sin(PI * Math.min(1, t * 0.94 + 0.03)) ** 0.8 * (1 - 0.35 * t * t);
  const leafAt = (x, y, z, L, W_, rot, tilt, c, n) => { const g = grp(p, x, y, z); g.rotation.set(tilt, 0, rot); const geo = new THREE.PlaneGeometry(1, 1, 20, 40), a = geo.attributes.position; const pt = (u, t) => [2 * u * half(t, W_) * (1 + 0.04 * sin(t * 40)), t * L - L / 2, 0.45 * u * u - 0.18 * (t - 0.5) ** 2]; for (let i = 0; i < a.count; i++) a.setXYZ(i, ...pt(a.getX(i), a.getY(i) + 0.5)); geo.computeVertexNormals(); mesh(g, geo, matte(c, { side: THREE.DoubleSide, roughness: 0.75 }));
    tube(g, N(16, i => { const q = pt(0, i / 15); return [q[0], q[1], q[2] + 0.02]; }), 0.028, matte(0xa9c98a)); for (let k = 1; k < 7; k++) for (const s of [-1, 1]) tube(g, N(8, i => { const f = i / 7, q = pt(s * 0.44 * f, k / 8 + 0.1 * f); return [q[0], q[1], q[2] + 0.02]; }), 0.012, matte(0x8fb474));
    const ice_ = () => matte(0xffffff, { emissive: 0x9fb0c4, emissiveIntensity: 0.3, flatShading: true });
    N(n, i => { const t = seed(i * 3 + x + 1), e = i < n * 0.55, u = e ? (i % 2 ? 0.5 : -0.5) * (0.93 + 0.07 * seed(i)) : (seed(i + 7) - 0.5) * 0.95, q = pt(u, t), r = e ? 0.024 + 0.03 * seed(i + 2) : 0.012 + 0.016 * seed(i + 4); const m = hush(mesh(g, new THREE.OctahedronGeometry(r, 0), ice_(), q[0], q[1], q[2] + r * 0.6 + 0.012)); m.rotation.set(i, i * 2, i * 3); if (e && i % 3 === 0) hush(line(g, [q[0], q[1], q[2] + 0.02], [q[0] + Math.sign(u) * 0.09, q[1] + 0.05, q[2] + 0.09], ice_(), 0.009)); }); };
  leafAt(-1.9, 1.3, -0.8, 3.0, 0.8, 0.9, -0.5, 0x5f8a48, 500); leafAt(2.0, 1.2, -0.9, 2.8, 0.75, -0.85, -0.5, 0x7a8f3c, 450); leafAt(0.1, 2.05, 0, 3.8, 1.15, -0.45, -0.3, 0x4f8440, 1100);
  tube(p, [[0.95, 0.35, -0.1], [1.2, -0.3, -0.2], [1.25, -1.2, -0.3]], 0.07, matte(0x6b7a3a));
  return { frost: [-0.55, 2.4, 0.3], leaf: [0.1, 2.0, 0.3] };
};

// ── 저울 위 녹은 양초와 굳은 양초
const waxScale = solid => p => { const sc = scale(p, 0, 0); const g = small(p, 0, sc.top, -0.05, 0.78); waxBeaker(solid)(g); return { lcd: sc.lcd, mark: [1.15, sc.top + 1.56, 0.1], surface: [0, sc.top + (solid ? 0.82 : 1.56), -0.05] }; };

// ── 흰 결정이 든 시험관 물중탕
const crystalBath = p => {
  hotplate(p); const y = 0.6, b = grp(p, 0, y, 0); pool(b, 1.45, 0.08, 2.0, { opacity: 0.34 }); beaker(b, 0, 0, 0, { r: 1.5, h: 2.6 });
  const tt = testTube(p, 0, y + 0.45, 0, { color: null, h: 3.4, r: 0.55 });
  N(170, i => { const a = i * 2.4, k = 0.42 * Math.sqrt(seed(i + 1)); box(tt, 0.12, 0.09, 0.11, matte(0xffffff, { flatShading: true, emissive: 0x778899, emissiveIntensity: 0.18 }), k * cos(a), 0.18 + 1.15 * ((i + 0.5) / 170), k * sin(a), 0.012).rotation.set(i, i * 2, i * 3); });
  thermo(p, 0.02, y + 0.95, 0.1, { val: 25, min: 0, max: 100, board: false, L: 3.4, r: 0.075 });
  clampStand(p, -2.9, y + 3.35, 0);
  return { thermometer: [0.02, y + 4.5, 0.1], tube: [0.6, y + 3.0, 0], solid: [0, y + 1.0, 0.6], water: [-1.1, y + 1.1, 1.0], clamp: [-0.6, y + 3.35, 0], hotplate: [1.6, 0.3, 1.45] };
};

// ── 지퍼백(집게, 장갑)
const bagSet = after => p => { const g = grp(p, -0.3, 0.02, 0); if (!after) { M.dryice(g, -0.45, 0.25, 0, 0.36, 1); M.dryice(g, 0.2, 0.23, -0.25, 0.32, 2); M.dryice(g, 0.45, 0.21, 0.3, 0.28, 3); M.fog(g, 0.1, 0.18, 0, 0.9, 0.55, 12, 0.55, 0.3, 0xbccbd4); } else { M.dryice(g, -0.4, 0.34, 0.45, 0.34, 2); M.dryice(g, 0.45, 0.3, 0.2, 0.28, 5); }
  M.zipbag(g, 0, 0, 0, { w: 3.4, d: 2.4, puff: after ? 0.82 : 0.24, o: after ? 0.15 : 0.3 }); M.glove(p, 2.6, 0, 0.25, { turn: -0.3, s: 0.95 }); M.tongs(p, -2.2, 0.07, 1.75, { len: 2.8, turn: 0.06 }); return { bag: [0.6, after ? 1.6 : 0.5, 0.3], dryice: [-0.6, 0.25, 0.3], glove: [2.6, 0.35, 0], tongs: [0.4, 0.1, 1.6] }; };
const bagSetView = { elev: 0.55, turn: -0.08, view: [8, 5.6], look: [0.2, 0.6, 0], px: 180 };

// ── 생선 좌판의 얼음
const fish = (p, x, y, z, s, c, turn) => { const g = small(p, x, y, z, s); g.rotation.y = turn; const body = paint(c, { roughness: 0.25, metalness: 0.45 }); ball(g, 0, 0.18, 0, 0.95, 0.2, 0.32, body); ball(g, 0.05, 0.15, 0.05, 0.82, 0.17, 0.29, paint(0xe4e9ee, { metalness: 0.3 })); const tail = mesh(g, new THREE.ConeGeometry(0.3, 0.46, 3), body, -1.08, 0.18, 0); tail.rotation.z = -H; tail.scale.z = 1; tail.scale.x = 0.25; ball(g, 0.66, 0.34, 0.12, 0.075, 0.035, 0.075, matte(0xf6f4ee)); ball(g, 0.67, 0.37, 0.12, 0.04, 0.025, 0.04, matte(0x14181c)); tube(g, [[0.45, 0.33, -0.16], [0.38, 0.37, 0.06], [0.45, 0.3, 0.25]], 0.016, matte(0x5a6672)); const fin = ball(g, -0.1, 0.38, -0.02, 0.3, 0.05, 0.02, body); fin.rotation.z = 0.15; return g; };
const fishIce = p => {
  const wood = matte(0xa9713f, { roughness: 0.6 });
  box(p, 6.4, 0.2, 3.6, wood, 0, 0.1, 0, 0.04); for (const k of [-1, 1]) { box(p, 6.4, 0.55, 0.18, wood, 0, 0.45, k * 1.71, 0.04); box(p, 0.18, 0.55, 3.3, wood, k * 3.11, 0.45, 0, 0.04); }
  N(230, i => ice(p, -2.85 + 5.7 * ((i * 0.618) % 1), 0.3 + 0.28 * seed(i + 2) + 0.12 * (seed(i) > 0.7), -1.45 + 2.9 * ((i * 0.381) % 1), 0.34 + 0.14 * seed(i + 5), { rot: [seed(i), seed(i + 1) * 3, seed(i + 3)] }));
  fish(p, -1.5, 0.66, -0.7, 1.15, 0x5b7488, 0.18); fish(p, 1.3, 0.66, -0.65, 1.15, 0x66788a, 0.12); fish(p, -1.3, 0.68, 0.65, 1.15, 0x8a6f68, -0.1); fish(p, 1.4, 0.68, 0.7, 1.15, 0x7a8f8a, -0.15);
  return { fish: [1.3, 1.0, -0.6], ice: [-2.7, 0.75, 1.3] };
};

// ── 물을 뿌려 얼음이 덮인 과일 나뭇가지
const iceBranch = p => {
  sky(p, 0xb9cfe2);
  const bark = matte(0x6b4a32), shell = () => tr(0xcdeefa, 0.42, { roughness: 0.04, emissive: 0x3a6a80, emissiveIntensity: 0.12 });
  const branch = (pts, r) => { tube(p, pts, r, bark, { n: 60 }); od(tube(p, pts, r * 1.75, shell(), { n: 60 }), 4); };
  branch([[-4, 2.5, 0], [-1.6, 2.9, 0], [0.4, 2.7, 0], [2.4, 3.0, 0], [3.8, 2.8, 0]], 0.13); branch([[-1.8, 2.88, 0], [-2.4, 3.6, 0], [-2.6, 4.2, 0]], 0.07); branch([[0.8, 2.72, 0], [1.4, 3.6, 0], [2.3, 4.0, 0]], 0.07);
  [[-2.2, 1.8, 0.62], [-0.1, 1.6, 0.68], [2.0, 1.95, 0.6]].forEach(([x, y, r], i) => { line(p, [x, y + r * 0.8, 0.1], [x + 0.08, 2.8, 0], bark, 0.04); apple(p, x, y - r * 0.55, 0.15, r * 2.1); od(ball(p, x, y + r * 0.2, 0.15, r * 1.0, r * 0.93, r * 1.0, shell()), 5); N(5, k => { const l = 0.22 + 0.3 * seed(k + i * 7), m = od(lathe(p, [[0, -l], [0.03, -l * 0.6], [0.075, 0]], tr(0xcdeefa, 0.85), x + r * (-0.55 + 0.27 * k), y + r * 0.2 - r * 0.93 * Math.sqrt(1 - (-0.55 + 0.27 * k) ** 2) + 0.03, 0.2, 20), 6); m.userData.noShadow = true; }); });
  for (const [x, y, rot] of [[-2.6, 4.1, 0.5], [-2.0, 3.4, -1.0], [2.3, 3.95, -0.9], [1.3, 3.55, 0.8], [3.5, 2.95, -0.6], [-3.3, 2.75, 1.1]]) { const l = ball(p, x, y, 0.1, 0.46, 0.22, 0.05, matte(0x5f8d42)); l.rotation.z = rot; const s = od(ball(p, x, y, 0.1, 0.55, 0.3, 0.13, shell()), 5); s.rotation.z = rot; }
  N(16, i => { const x = -3.6 + i * 0.47 + 0.1 * seed(i), l = 0.3 + 0.7 * seed(i + 3), top = 2.7 + 0.12 * sin(i), m = od(lathe(p, [[0, -l], [0.035, -l * 0.6], [0.085, 0]], tr(0xcdeefa, 0.8), x, top - 0.1, 0.12, 20), 6); m.userData.noShadow = true; });
  N(130, i => hush(ball(p, -4 + 8 * seed(i + 1), 3.6 + 1.6 * seed(i + 2), 0.6 * (seed(i + 3) - 0.5), 0.022, 0.035, 0.022, tr(0x6fb4e0, 0.85))));
  return { apple: [-0.1, 1.6, 1.0], ice: [0.55, 1.5, 0.8], spray: [2.8, 4.6, 0.3], icicle: [-1.25, 2.35, 0.2] };
};

// ── 김을 내는 스팀다리미
const iron = p => {
  box(p, 7, 0.22, 3, matte(0x7fa1b8, { roughness: 0.95 }), 0, 0.11, 0, 0.1);
  const g = grp(p, -0.2, 0.22, 0); const sh = (k, d) => { const s = new THREE.Shape(); s.moveTo(-1.5 * k, -0.8 * k); s.lineTo(0.3 * k, -0.8 * k); s.quadraticCurveTo(1.35 * k, -0.6 * k, 1.85 * k, 0); s.quadraticCurveTo(1.35 * k, 0.6 * k, 0.3 * k, 0.8 * k); s.lineTo(-1.5 * k, 0.8 * k); s.closePath(); const e = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 4 }); e.rotateX(-H); return e; };
  mesh(g, sh(1, 0.1), metal(0xc3ccd4), 0, 0.08, 0); mesh(g, sh(0.94, 0.55), paint(0x2f8a5b), 0, 0.3, 0); tube(g, [[-1.2, 0.85, 0], [-1.15, 1.75, 0], [-0.2, 1.98, 0], [0.7, 1.7, 0], [0.95, 0.9, 0]], 0.2, paint(0xf4f1e8), { n: 80 }); cyl(g, 0.24, 0.28, 0.16, paint(0x2b313a), 0.95, 1.0, 0); cyl(g, 0.16, 0.16, 0.12, paint(0xd9822e), -0.1, 0.96, 0);
  tube(g, [[-1.5, 0.6, 0], [-2.2, 0.7, 0], [-2.7, 0.2, 0.4], [-3.2, 0.05, 0.9]], 0.07, matte(0x2b313a), { n: 60 });
  N(46, i => { const a = seed(i + 1) * 2 * PI, k = 0.5 + seed(i + 3); cloud(p, -0.1 + (1.9 + k * 0.6) * cos(a), 0.3 + 0.35 * seed(i + 5) * k, (1.05 + k * 0.4) * sin(a), 0.4 + 0.55 * seed(i + 7), 0.5, 0xb4c6d2); });
  return { steam: [2.4, 0.7, 0.6], plate: [1.3, 0.35, 0.5], handle: [-0.2, 2.2, 0] };
};

// ── 액체 질소와 풍선
const dewarCut = (p, x, z) => { const g = grp(p, x, 0, z), half = paint(0x6d757f, { side: THREE.DoubleSide }); lathe(g, [[0, 0.02], [1.25, 0.02], [1.35, 0.14], [1.35, 1.9], [1.42, 1.96], [1.2, 1.96], [1.16, 0.3], [0, 0.3]], metal(0x8f9aa6, { side: THREE.DoubleSide })); return g; };
const dewar = (p, x, z) => { const g = grp(p, x, 0, z); od(cyl(g, 1.12, 1.12, 1.35, tr(0xbfe6fa, 0.6), 0, 0.82, 0), 2); od(cyl(g, 1.12, 1.12, 0.012, tr(0xe6f6fd, 0.9), 0, 1.5, 0), 3); vessel(g, [[0, 0.02], [1.2, 0.02], [1.32, 0.14], [1.34, 2.1]], { o: 0.16, lip: 0.07, t: 0.03 }); od(cyl(g, 1.18, 1.18, 1.9, tr(0xbfe0ee, 0.12), 0, 1.1, 0), 4); hoop(g, 0, 0.12, 0, 1.34, 0.08, metal(0x8f9aa6)); return g; };
const nitrogen = after => p => {
  dewar(p, -0.6, 0); if (after) { const b = grp(p, -0.6, 1.36, 0.45); b.scale.setScalar(1.25); const m = paint(0xd8483c, { roughness: 0.55 }); const geo = new THREE.SphereGeometry(0.55, 48, 32), a = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.24 * sin(v.x * 13 + 1) * sin(v.y * 11) * sin(v.z * 12 + 2) + 0.12 * sin(v.x * 7 + v.y * 9); a.setXYZ(i, v.x * k, v.y * k * 0.62, v.z * k); } geo.computeVertexNormals(); mesh(b, geo, m, 0, 0.35, 0); cyl(b, 0.07, 0.1, 0.25, m, 0.56, 0.4, 0).rotation.z = -H; }
  else G.balloon(p, 2.0, 0.18, -0.2, { f: 0.82, color: 0xd8483c });
  M.fog(p, -0.6, after ? 2.45 : 2.2, -0.2, 0.95, 0.9, 16, 0.75, 0.45, 0xb4c6d2); N(20, i => { const a = i * 2.4; cloud(p, -0.6 + (1.5 + 0.5 * seed(i)) * cos(a), 0.2 + 1.2 * seed(i + 2) ** 2, 1.2 * sin(a) + 0.1, 0.55, 0.38, 0xb4c6d2); });
  M.tongs(p, 0.7, 0.09, 1.75, { len: 2.4, turn: 0.05 }); M.glove(p, -3.0, 0, 0.5, { turn: 0.35, s: 0.95, color: 0x3f7fb0 }); M.goggles(p, 3.6, 0, 0.4, { turn: -0.4 });
  return { liquid: [-0.6, 0.8, 1.2], fog: [-0.6, 2.6, 0.6], balloon: after ? [-0.6, 1.75, 0.6] : [2.0, 1.8, 0.8], tongs: [1.8, 0.12, 1.75], glove: [-3.0, 0.35, 0.3], goggles: [3.6, 0.5, 0.4] };
};
const ln2View = { elev: 0.34, turn: -0.05, view: [10.4, 6], look: [0.2, 1.3, 0], px: 160 };

// ── 차가운 컵(얼음과 조금 녹은 물)
const cupDew = p => {
  M.iceCup(p, 0, 0, 0, { s: 1.9 });
  od(cyl(p, 1.1, 1.0, 0.75, tr(0x9fd6ee, 0.45), 0, 0.5, 0), 2);
  return { drops: [-1.18, 1.9, 0.5], ice: [0.3, 1.95, 0.4], water: [0.6, 0.45, 0.9], rim: [1.3, 2.98, 0] };
};

// ── 단열 상자(앞 벽을 낮게 잘라 속을 보인다)
const coolBox = (kind, cans) => p => {
  const out = paint(0x2f6f9f), inn = paint(0xf4f6f2), w = cans > 1 ? 4.6 : 3.4, d = 2.6, h = 1.9;
  box(p, w, 0.3, d, out, 0, 0.15, 0, 0.12);
  box(p, w, h, 0.3, out, 0, h / 2 + 0.2, -d / 2 + 0.15, 0.12); box(p, w - 0.6, h - 0.2, 0.06, inn, 0, h / 2 + 0.3, -d / 2 + 0.33, 0.02);
  for (const k of [-1, 1]) { box(p, 0.3, h, d - 0.3, out, k * (w / 2 - 0.15), h / 2 + 0.2, 0.15, 0.12); box(p, 0.06, h - 0.2, d - 0.6, inn, k * (w / 2 - 0.33), h / 2 + 0.3, 0.05, 0.02); }
  box(p, w - 0.3, 0.55, 0.26, out, 0, 0.5, d / 2 - 0.13, 0.1);
  box(p, w - 0.6, 0.08, d - 0.6, inn, 0, 0.34, 0, 0.02);
  const xs = cans > 1 ? [-1.15, 0, 1.15] : [0];
  xs.forEach((x, i) => P.can.alu(p, x, 0.4, -0.15, [0xc9443a, 0x35a277, 0xe0a52c][i]));
  if (kind === 'ice') N(cans > 1 ? 34 : 24, i => ice(p, -w / 2 + 0.6 + (w - 1.2) * seed(i * 5 + 1), 0.62 + 0.55 * seed(i + 3), seed(i + 7) > 0.45 ? 0.45 + 0.35 * seed(i + 2) : -0.75 + 0.2 * seed(i + 2), 0.44, { rot: [seed(i), seed(i + 1) * 3, seed(i + 2)] }));
  else { od(box(p, w - 0.66, 1.0, d - 0.66, tr(0x6fc0e8, 0.38), 0, 0.88, 0, 0.03), 4); od(box(p, w - 0.68, 0.03, d - 0.68, tr(0xcdeefa, 0.6), 0, 1.39, 0, 0.01), 5); }
  return { can: [xs[0], 1.75, 0.3], inside: [w / 2 - 0.65, 0.85, 0.7], wall: [-w / 2, 1.3, 1.0] };
};
const boxView = { elev: 0.5, turn: -0.18, view: [5.6, 4.4], look: [0, 1.2, 0], px: 200 };

// ── 눈물 모양 물방울(아래가 둥글고 위가 뾰족)
const tear = (p, x, y, z, r = 0.09) => { const g = grp(p, x, y, z); od(lathe(g, [[0, -r], [r * 0.6, -r * 0.82], [r * 0.95, -r * 0.3], [r * 0.92, r * 0.3], [r * 0.6, r * 0.95], [r * 0.28, r * 1.65], [0, r * 2.35]], tr(0x4fb2e2, 0.9, { roughness: 0.05 }), 0, 0, 0, 28), 6); hush(od(ball(g, -r * 0.36, r * 0.05, r * 0.9, r * 0.2, r * 0.34, r * 0.1, flat(0xffffff)), 7)); return g; };

// ── 추뇨 만들기 네 장면(같은 자리, 같은 각도)
const chuno = stage => p => {
  const night = stage === 'night';
  sky(p, night ? 0x1b2650 : stage === 'dried' ? 0xbfdcef : 0x86c2ee);
  const tone = c => night ? new THREE.Color(c).lerp(new THREE.Color(0x33427a), 0.45) : new THREE.Color(c);
  const hm = (x, z) => 0.1 * A.fbm(x * 0.8, z * 0.8);
  A.land(p, { w: 16, d: 9, n: 150, h: hm, base: -0.6, color: (x, z) => tone(0xb99c6c).lerp(tone(0x8f8a50), Math.max(0, Math.min(1, A.fbm(x, z) * 3 + 0.35))) });
  const peak = (x, z, R, H_, k) => { const g = new THREE.ConeGeometry(R, H_, 56, 24), a = g.attributes.position, col = []; for (let i = 0; i < a.count; i++) { const vx = a.getX(i), vy = a.getY(i), vz = a.getZ(i), t = vy / H_ + 0.5, n = A.fbm(vx * 1.6 + k, vz * 1.6 + vy); const f = 1 + 0.55 * n * (1 - t * 0.8); a.setXYZ(i, vx * f, vy + 0.35 * n * (1 - t), vz * f * 0.45); const c = tone(t + 0.25 * n > 0.62 ? 0xf7fbff : 0x7c6f68); if (t < 0.3) c.lerp(tone(0x8f8560), 1 - t / 0.3); col.push(c.r, c.g, c.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); mesh(p, g, matte(0xffffff, { vertexColors: true, flatShading: true }), x, H_ / 2 - 0.05, z); };
  peak(-3.6, -3.9, 2.6, 2.55, 1); peak(-0.4, -4.1, 2.4, 1.85, 5); peak(2.6, -3.9, 3.0, 2.85, 9);
  N(26, i => A.boulder(p, -6.5 + i * 0.52 + 0.15 * seed(i), 0.22, -2.5 + 0.25 * seed(i + 2), 0.24 + 0.12 * seed(i + 7), night ? 0x6b7090 : 0x9a938a, false));
  A.grass(p, [-7, 7, -2.2, 3.6], { n: 2200, h: hm, size: 0.2, skip: (x, z) => Math.abs(x) < 3.1 && z > -1.15 && z < 2.1, cols: (night ? [0x6a7196, 0x7a80a8, 0x56608a] : [0xc9a94f, 0xb9a34a, 0x9aa34a, 0xd6bb63]) });
  // 짚을 깐 자리
  box(p, 5.8, 0.06, 3.0, matte(tone(0xc9a35c)), 0, 0.09, 0.45, 0.02);
  N(520, i => { const x = -2.85 + 5.7 * seed(i + 3), z = -1.0 + 2.95 * seed(i + 11), a = (seed(i + 5) - 0.5) * 0.9; line(p, [x, 0.13 + 0.02 * seed(i), z], [x + 0.45 * cos(a), 0.13 + 0.03 * seed(i + 2), z + 0.45 * sin(a)], matte(tone(i % 3 ? 0xe2c272 : 0xb8913f)), 0.012); });
  const dried = stage === 'dried', pos = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) pos.push([-2.35 + i * 0.67 + (j % 2) * 0.22 + 0.1 * (seed(i * 7 + j) - 0.5), -0.55 + j * 0.62 + 0.1 * (seed(i + j * 13) - 0.5), i * 3 + j * 11]);
  pos.forEach(([x, z, k], n) => {
    const under = stage === 'stamp' && Math.abs(x - 0.1) < 0.95 && z > 0.0 && z < 1.3;
    const s = dried ? 0.155 : 0.245;
    const col = dried ? [0x5a4436, 0xe9ddc4, 0x6f5138, 0xd8c7a6][n % 4] : night ? 0x9c8a86 : stage === 'thaw' ? (n % 2 ? 0x9a6b3c : 0x8a5c34) : (n % 3 ? 0xa0713f : 0x8d6236);
    const m = M.spud(p, x, dried ? 0.27 : 0.33, z, s + 0.025 * seed(k), k, dried ? 1 : night ? 0 : stage === 'thaw' ? 0.25 : 0.45, col);
    if (under) { m.scale.y *= 0.45; m.position.y = 0.23; }
    if (night) N(26, i => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 26); const b = hush(ball(p, x + 0.25 * q * cos(a), 0.34 + 0.21 * Math.cos(q * 1.35), z + 0.2 * q * sin(a), 0.026, 0.02, 0.026, matte(0xf4f8ff, { emissive: 0xaab8e0, emissiveIntensity: 0.55 }))); b.userData.noShadow = true; });
    if (stage === 'thaw') { hush(od(ball(p, x + 0.06, 0.53, z + 0.05, 0.085, 0.014, 0.06, tr(0xffffff, 0.85)), 6)); if (n % 3 === 0) hush(od(ball(p, x + 0.18, 0.15, z + 0.22, 0.3, 0.012, 0.19, tr(0x6fb8e6, 0.75)), 5)); }
  });
  if (night) {
    N(700, i => hush(ball(p, -6.5 + 13 * seed(i + 41), 0.11 + 0.1 * (Math.abs(-6.5 + 13 * seed(i + 41)) < 2.9 ? 0.6 : 0), -2.0 + 4.8 * seed(i + 57), 0.022, 0.012, 0.022, matte(0xe8efff, { emissive: 0x8fa0d0, emissiveIntensity: 0.4 }))));
    const moon = new THREE.MeshBasicMaterial({ color: 0xfdf2c4, toneMapped: false }); hush(ball(p, -2.6, 3.9, -3.4, 0.5, 0.5, 0.1, moon)); hush(ball(p, -2.35, 4.05, -3.28, 0.42, 0.42, 0.1, new THREE.MeshBasicMaterial({ color: 0x1b2650, toneMapped: false })));
    N(46, i => hush(ball(p, -5.5 + 11 * seed(i + 71), 2.6 + 2.2 * seed(i + 83), -4.6, 0.025, 0.025, 0.01, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }))));
  }
  if (stage === 'thaw') {
    hush(ball(p, -2.6, 3.95, -3.4, 0.52, 0.52, 0.1, new THREE.MeshBasicMaterial({ color: 0xffd23f, toneMapped: false })));
    N(12, i => { const a = i * PI / 6; line(p, [-2.6 + 0.7 * cos(a), 3.95 + 0.7 * sin(a), -3.4], [-2.6 + 1.02 * cos(a), 3.95 + 1.02 * sin(a), -3.4], new THREE.MeshBasicMaterial({ color: 0xf6b21b, toneMapped: false }), 0.045); });
  }
  if (!night) N(3, i => cloud(p, -1.0 + i * 2.4, 4.3 - 0.35 * (i % 2), -4.3, 1.5, 0.75, 0xffffff));
  if (stage === 'stamp') {
    const feet = [[-0.34, 0.6, 0.72], [0.5, 0.92, 0.6]];
    const g = A.child(p, 0, 0, { shirt: 0xb4442f, hair: 0x1f1712, hip: [0.02, 1.62, 0.55], chest: [0.02, 2.29, 0.58], head: [0.02, 2.87, 0.62], hands: [[-0.95, 2.05, 0.75], [0.98, 2.0, 0.7]], feet, knees: [[-0.27, 1.02, 0.78], [0.62, 1.42, 0.85]] });
    // 운동화를 벗기고 맨발
    const off = []; g.traverse(o => { if (o.userData.k) off.push(o); }); off.forEach(o => o.parent.remove(o));
    const skin = matte(0xe9bc93, { roughness: 0.62 });
    feet.forEach(([x, y, z]) => { const f = grp(p, x, y - 0.04, z); ball(f, 0, 0.02, 0.08, 0.12, 0.085, 0.23, skin); ball(f, 0, 0.06, -0.04, 0.09, 0.1, 0.1, skin); [-0.075, -0.028, 0.018, 0.058, 0.094].forEach((dx, i) => ball(f, dx, -0.005, 0.3 - 0.012 * i, 0.03 - 0.002 * i, 0.028, 0.048, skin)); });
    cyl(p, 0.62, 0.62, 0.05, matte(0x7a3b2a), 0.02, 3.2, 0.62); cyl(p, 0.26, 0.34, 0.34, matte(0x7a3b2a), 0.02, 3.38, 0.62); hoop(p, 0.02, 3.25, 0.62, 0.32, 0.04, matte(0xe0b23f));
    N(16, i => { const s = i % 2 ? -1 : 1, x = -0.34 + s * (0.25 + 0.5 * seed(i + 2)), z = 0.75 + (seed(i + 5) - 0.5) * 0.9; tear(p, x, 0.45 + 0.4 * seed(i + 8), z, 0.04).rotation.z = -s * 0.7; });
    N(4, i => hush(od(ball(p, -0.55 + i * 0.45, 0.15, 0.75 + 0.3 * (i % 2), 0.4, 0.012, 0.24, tr(0x6fb8e6, 0.75)), 5)));
  }
  if (dried) {
    const bk = grp(p, 2.15, 0.12, 1.55), straw = matte(0xb07e3c);
    lathe(bk, [[0, 0.02], [0.55, 0.02], [0.66, 0.08], [0.78, 0.35], [0.84, 0.55], [0.86, 0.62], [0.78, 0.62], [0.68, 0.3], [0.55, 0.1], [0, 0.1]], matte(0xc99a55, { side: THREE.DoubleSide }));
    for (let i = 0; i < 5; i++) hoop(bk, 0, 0.12 + i * 0.12, 0, 0.62 + i * 0.058, 0.028, straw); hoop(bk, 0, 0.63, 0, 0.84, 0.05, straw);
    N(22, i => { const a = i * 2.4, q = 0.6 * Math.sqrt((i + 0.5) / 22); M.spud(bk, q * cos(a), 0.5 + 0.14 * (1 - q), q * sin(a), 0.14, i * 5, 1, [0x5a4436, 0xe9ddc4, 0x6f5138][i % 3]); });
  }
  return { potato: [-1.7, 0.4, 1.3], mat: [2.0, 0.15, 1.6] };
};
const chunoView = { elev: 0.34, turn: 0, view: [6.8, 5.0], look: [0, 1.45, 0], px: 150, bleed: true };

// ── 이중 항아리(앞을 잘라 속이 보이게)
const potPair = p => {
  sky(p, 0xf3e6cd);
  wall(p, 16, 8, -2.6, 0xeedcb8);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) box(p, 1.05, 0.36, 0.04, matte([0xe3cda4, 0xdbc295, 0xe8d4ad][(i + j) % 3]), -6 + i * 1.12 + (j % 2) * 0.5, 0.45 + j * 0.42, -2.58, 0.03);
  box(p, 14, 0.3, 6, matte(0xa9713f), 0, -0.17, 0, 0.04);
  const clayMap = (base, sd) => M.canvasTex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${seed(i + sd) > 0.5 ? '90,40,20' : '255,215,180'},${0.12 + 0.2 * seed(i + 3)})`; g.beginPath(); g.arc(w * seed(i * 3 + sd), h * seed(i * 7 + 1), 1 + 2.4 * seed(i + 9), 0, 7); g.fill(); } for (let y = 8; y < h; y += 17) { g.strokeStyle = 'rgba(100,45,20,.2)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 3 * sin(x * 0.03 + y)); g.stroke(); } });
  const clay = (base, sd, o = {}) => new THREE.MeshStandardMaterial({ map: clayMap(base, sd), roughness: 0.92, side: THREE.DoubleSide, ...o });
  const back = (pts, mat) => mesh(p, new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 80, PI / 2, PI), mat, 0, 0, 0);
  const face = (pts, mat, z = 0) => { for (const s of [-1, 1]) { const sh = new THREE.Shape(pts.map(([r, y]) => new THREE.Vector2(s * r, y))); hush(mesh(p, new THREE.ShapeGeometry(sh), mat, 0, 0, z)); } };
  const edge = (pts, c, z = 0.02) => { for (const s of [-1, 1]) tube(p, pts.map(([r, y]) => [s * r, y, z]), 0.028, matte(c), { n: 90, curve: 'catmullrom' }); };
  const oOut = [[1.55, 0.02], [2.15, 0.25], [2.55, 0.9], [2.72, 1.7], [2.66, 2.4], [2.45, 3.0], [2.3, 3.32], [2.42, 3.52]], oIn = [[2.18, 3.52], [2.02, 3.32], [2.18, 2.98], [2.38, 2.4], [2.44, 1.7], [2.28, 0.98], [1.93, 0.48], [1.45, 0.3]];
  back(oOut, clay('#c0683f', 1)); back(oIn, clay('#a9552f', 5));
  hush(mesh(p, new THREE.CircleGeometry(1.55, 60, 0, PI), matte(0xb05d37, { side: THREE.DoubleSide }), 0, 0.05, 0)).rotation.x = -H;
  face([[0, 0.02], ...oOut, ...oIn, [0, 0.3]], clay('#d68a5c', 9, { side: THREE.FrontSide }));
  edge(oOut, 0x8a4526); edge(oIn, 0x8a4526);
  // 젖은 모래
  const iOut = [[0.85, 0.62], [1.25, 0.78], [1.55, 1.25], [1.66, 1.9], [1.6, 2.5], [1.45, 3.05], [1.38, 3.3], [1.48, 3.56]];
  const sandPts = [[0, 0.3], ...oIn.slice().reverse().slice(0, -1), [2.04, 3.3], [1.38, 3.3], ...iOut.slice(0, -2).reverse(), [0, 0.62]];
  face(sandPts, matte(0xb9955c), 0.005);
  N(1100, i => { const y = 0.34 + 2.9 * seed(i + 2); const ro = y < 0.5 ? 1.6 : y < 1 ? 1.95 : y < 1.7 ? 2.3 : y < 2.6 ? 2.3 : 2.05, ri = y < 0.62 ? 0 : y < 0.9 ? 1.25 : y < 1.4 ? 1.55 : y < 2.6 ? 1.7 : 1.5; if (ro - ri < 0.12) return; const x = (i % 2 ? 1 : -1) * (ri + 0.05 + (ro - ri - 0.1) * seed(i + 17)); hush(ball(p, x, y, 0.02, 0.028 + 0.02 * seed(i), 0.022, 0.02, matte([0x8f6d3c, 0xd9bd85, 0xa8854e, 0x75582f][i % 4]))); });
  const ring = hush(mesh(p, new THREE.RingGeometry(1.4, 2.04, 80, 1, 0, PI), matte(0xb08c54, { side: THREE.DoubleSide }), 0, 3.3, 0)); ring.rotation.x = -H;
  N(420, i => { const a = PI * seed(i + 33), r = 1.45 + 0.55 * seed(i + 71); hush(ball(p, r * cos(a), 3.31, -r * sin(a), 0.035, 0.025, 0.035, matte([0x8f6d3c, 0xd9bd85, 0x75582f][i % 3]))); });
  // 작은 항아리
  const iIn = [[1.3, 3.56], [1.18, 3.32], [1.27, 3.05], [1.42, 2.5], [1.48, 1.9], [1.38, 1.3], [1.12, 0.94], [0.75, 0.8]];
  back(iOut, clay('#c0683f', 13)); back(iIn, clay('#8e4527', 17));
  hush(mesh(p, new THREE.CircleGeometry(0.85, 60, 0, PI), matte(0x9a4e2e, { side: THREE.DoubleSide }), 0, 0.81, 0)).rotation.x = -H;
  face([[0, 0.62], ...iOut, ...iIn, [0, 0.8]], clay('#d68a5c', 21, { side: THREE.FrontSide }), 0.01);
  edge(iOut, 0x8a4526, 0.035); edge(iIn, 0x8a4526, 0.035);
  // 채소
  const tomato = (x, y, z, r) => { ball(p, x, y, z, r, r * 0.88, r, paint(0xd8402f, { roughness: 0.3 })); N(5, i => { const a = i * PI * 0.4; line(p, [x, y + r * 0.86, z], [x + 0.2 * r * 4 * cos(a) * 0.5, y + r * 0.82, z + 0.2 * r * 4 * sin(a) * 0.5], matte(0x3f7a3a), 0.028); }); line(p, [x, y + r * 0.84, z], [x + 0.03, y + r * 1.12, z], matte(0x3f7a3a), 0.03); };
  tomato(-0.55, 1.2, -0.1, 0.4); tomato(0.25, 1.14, -0.05, 0.36); tomato(0.82, 1.38, -0.35, 0.36); tomato(-0.1, 1.55, -0.6, 0.4);
  const carrot = (a, b) => { const A_ = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A_), m = mesh(p, new THREE.ConeGeometry(0.2, d.length(), 24, 6), matte(0xee8a2a), ...A_.clone().addScaledVector(d, 0.5).toArray()); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); N(6, i => line(p, a, [a[0] + (seed(i + 3) - 0.5) * 0.45 - 0.1, a[1] + 0.3 + 0.3 * seed(i), a[2] + (seed(i + 8) - 0.5) * 0.3], matte(0x4a8a3a), 0.03)); };
  carrot([-0.85, 2.15, -0.2], [0.15, 1.45, 0.05]); carrot([-0.7, 2.3, -0.5], [0.45, 1.75, -0.2]);
  const cuke = (pts) => { tube(p, pts, 0.17, matte(0x3f7f3c), { n: 40 }); ball(p, ...pts[0], 0.17, 0.17, 0.17, matte(0x3f7f3c)); ball(p, ...pts[pts.length - 1], 0.17, 0.17, 0.17, matte(0x8fb24a)); N(20, i => { const t = i / 20, a = pts[0], b = pts[pts.length - 1]; ball(p, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.14, a[2] + (b[2] - a[2]) * t + 0.1, 0.02, 0.02, 0.02, matte(0x9fc06a)); }); };
  cuke([[0.2, 1.7, -0.3], [0.65, 2.15, -0.25], [0.85, 2.65, -0.35]]); cuke([[0.55, 1.6, -0.15], [1.0, 1.95, -0.1], [1.15, 2.4, -0.2]]);
  N(7, i => { const x = -0.7 + i * 0.16, lf = ball(p, x, 2.3 + 0.18 * sin(i * 2), -0.75 + 0.05 * i, 0.24, 0.5, 0.06, matte(i % 2 ? 0x5f9a3f : 0x7cb24e)); lf.rotation.z = (i - 3) * 0.16; line(p, [x * 0.6, 1.8, -0.75 + 0.05 * i], [x, 2.55 + 0.18 * sin(i * 2), -0.68 + 0.05 * i], matte(0xd9e8b0), 0.02); });
  // 젖은 천(뒤쪽 반과 잘린 면)
  const cloth = matte(0x86b4d4, { side: THREE.DoubleSide, roughness: 0.95 });
  const cg = new THREE.LatheGeometry([[0, 4.02], [0.9, 3.98], [1.8, 3.8], [2.35, 3.66], [2.56, 3.5], [2.62, 3.18]].map(([r, y]) => new THREE.Vector2(r, y)), 96, PI / 2, PI), ca = cg.attributes.position;
  for (let i = 0; i < ca.count; i++) { const x = ca.getX(i), y = ca.getY(i), z = ca.getZ(i), k = Math.hypot(x, z); if (k > 1.5) ca.setY(i, y + 0.06 * sin(Math.atan2(z, x) * 16) * (k - 1.5)); } cg.computeVertexNormals(); mesh(p, cg, cloth);
  edge([[0, 4.02], [0.9, 3.98], [1.8, 3.8], [2.35, 3.66], [2.56, 3.5], [2.62, 3.18]], 0x5a8cb0, 0.03); line(p, [-0.05, 4.02, 0.03], [0.05, 4.02, 0.03], matte(0x5a8cb0), 0.028);
  return { cloth: [-1.5, 3.86, 0], big: [-2.66, 1.8, 0], sand: [2.05, 2.3, 0.05], small: [1.43, 1.4, 0.05], veg: [0.3, 1.15, 0.3] };
};

// ── 페트리 접시(위에서)
const cotton3 = (p, x, y, z, r = 0.26, c = 0xeef0ea) => { const m = () => matte(c, { roughness: 1, emissive: c, emissiveIntensity: c === 0xd5d9d2 ? 0 : 0.16 }); ball(p, x, y, z, r, r * 0.8, r, m()); N(11, i => ball(p, x + r * 0.75 * cos(i * 2.4), y + r * 0.35 * sin(i * 1.7), z + r * 0.75 * sin(i * 2.4), r * 0.5, r * 0.45, r * 0.5, m())); };
const bead = (p, x, y, z, r = 0.2) => { hush(od(ball(p, x, y + r * 0.34, z, r, r * 0.55, r, tr(0x9fd0ec, 0.82, { roughness: 0.02 })), 6)); torus(p, r * 0.99, 0.016, tr(0x2b64a8, 0.85), x, y + 0.03, z).rotation.x = H; hush(od(ball(p, x - r * 0.32, y + r * 0.82, z - r * 0.3, r * 0.22, r * 0.12, r * 0.18, flat(0xffffff)), 7)); };
const petri = (p, R) => { box(p, R * 2 + 1.0, 0.06, R * 2 + 0.6, matte(0xc3cdd6), 0, 0.03, 0, 0.02); od(cyl(p, R, R, 0.05, tr(0xd4ecf6, 0.3, { roughness: 0.03 }), 0, 0.1, 0, 72), 2); od(mesh(p, new THREE.CylinderGeometry(R, R, 0.42, 72, 1, true), tr(0xbfe0ee, 0.32, { side: THREE.DoubleSide, roughness: 0.03 }), 0, 0.3, 0), 4); for (const [r, y, o] of [[R, 0.51, 0.95], [R - 0.07, 0.13, 0.6]]) od(torus(p, r, 0.03, tr(0x5f95b4, o), 0, y, 0), 5).rotation.x = H; hush(od(torus(p, R - 0.16, 0.022, tr(0xffffff, 0.9), 0, 0.5, 0, PI * 0.4), 6)).rotation.set(-H, 0, PI * 0.55); };
const petriRow = p => {
  petri(p, 3.15);
  const x0 = -2.25, u = 1.5;
  cotton3(p, x0, 0.42, 0, 0.36, 0xd5d9d2);
  [1, 2, 3].forEach(d => bead(p, x0 + u * d, 0.13, 0, 0.24));
  box(p, u * 3 + 0.5, 0.07, 0.62, matte(0xf2dc9a), x0 + u * 1.5, 0.165, 1.2, 0.02);
  for (let i = 0; i <= 30; i++) box(p, 0.024, 0.012, i % 10 === 0 ? 0.3 : i % 5 === 0 ? 0.22 : 0.13, matte(0x34404f), x0 + u * 3 * i / 30, 0.205, 0.9 + (i % 10 === 0 ? 0.16 : i % 5 === 0 ? 0.12 : 0.075), 0.002);
  return { cotton: [x0, 0.6, -0.15], d1: [x0 + u, 0.3, 0], d2: [x0 + u * 2, 0.3, 0], d3: [x0 + u * 3, 0.3, 0], t0: [x0, 0.2, 1.38], t1: [x0 + u, 0.2, 1.38], t2: [x0 + u * 2, 0.2, 1.38], t3: [x0 + u * 3, 0.2, 1.38] };
};
const petriRound = p => {
  petri(p, 3.3);
  cotton3(p, 0, 0.42, 0, 0.38, 0xd5d9d2);
  const at = { c0: [0, 0.3, 0], cotton: [-0.2, 0.55, 0.25] };
  [['P', 1, -90], ['Q', 2, 35], ['R', 3, 160]].forEach(([m, d, a]) => { const t = a * PI / 180, x = cos(t) * 0.92 * d, z = sin(t) * 0.92 * d; bead(p, x, 0.13, z, 0.24); at[m] = [x, 0.25, z]; });
  return at;
};
const petriView = { elev: 1.38, turn: 0, view: [7.9, 7.9], look: [0, 0.2, 0], px: 130, ground: 0.14 };

// ── 솜 네 개를 넣은 유리관
const tube4 = p => {
  const Y = 1.5, R = 0.7, L = 4.6;
  for (const s of [-1, 1]) { const x = s * 3.25; box(p, 1.0, 0.24, 1.7, paint(0x46534c), x, 0.12, 0, 0.07); box(p, 0.5, Y - R - 0.24, 0.45, matte(0xd3a368), x, (Y - R) / 2, 0, 0.05); hoop(p, x, Y, 0, R + 0.06, 0.07, metal(0x8f9aa6)).rotation.set(0, H, 0); }
  od(mesh(p, new THREE.CylinderGeometry(R, R, L * 2, 64, 1, true), tr(0xbfe0ee, 0.2, { side: THREE.DoubleSide }), 0, Y, 0), 8).rotation.z = H;
  for (const v of [R, -R]) od(line(p, [-L, Y + v, 0], [L, Y + v, 0], tr(0x6f9fb8, 0.85), 0.028), 9);
  od(line(p, [-L, Y + R * 0.6, R * 0.8], [L, Y + R * 0.6, R * 0.8], tr(0xffffff, 0.75), 0.03), 9);
  for (const s of [-1, 1]) { hoop(p, s * L, Y, 0, R, 0.04, tr(0x6f9fb8, 0.95)).rotation.set(0, H, 0); const c = cyl(p, s < 0 ? R - 0.03 : R + 0.1, s < 0 ? R + 0.1 : R - 0.03, 0.55, matte(0x8a6a50, { roughness: 0.55 }), s * (L + 0.12), Y, 0); c.rotation.z = H; }
  cotton3(p, -L + 0.66, Y - 0.22, 0, 0.44);
  const xs = [-1.9, -0.2, 1.5, 3.2], at = { source: [-L + 0.6, Y + 0.15, 0.35], cork: [L + 0.15, Y + 0.68, 0] };
  xs.forEach((x, i) => { cotton3(p, x, Y - R + 0.32, 0, 0.32); at['c' + (i + 1)] = [x, Y - R + 0.05, 0.4]; });
  return at;
};

// ── 거름종이를 올린 전자저울(펼친 것, 접은 것)
const paperScale = folded => p => {
  const sc = scale(p, 0, 0), y = sc.top + 0.03, paper = matte(0xfffdf6, { side: THREE.DoubleSide }), wet = () => tr(0x6fa9cc, 0.55);
  if (!folded) { cyl(p, 1.1, 1.1, 0.022, paper, 0, y, -0.05, 72); torus(p, 1.1, 0.012, matte(0xcfc4ae), 0, y + 0.01, -0.05).rotation.x = H; hush(od(cyl(p, 0.72, 0.72, 0.008, wet(), 0.05, y + 0.02, -0.02, 48), 5)); }
  else { const sec = (r, k, c) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, r, PI * 0.22, PI * 0.72, false); sh.lineTo(0, 0); const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: false, curveSegments: 32 }); const m = mesh(p, geo, matte(c), k * 0.05, y + k * 0.045, 0.55 - k * 0.02); m.rotation.x = -H; return m; }; [0, 1, 2, 3].forEach(k => sec(1.15 - k * 0.03, k, k % 2 ? 0xf2ebdc : 0xfffdf6)); hush(od(ball(p, 0.1, y + 0.2, -0.05, 0.3, 0.008, 0.26, wet()), 5)); }
  hush(od(ball(p, -0.25, y + (folded ? 0.215 : 0.035), -0.22, 0.14, 0.008, 0.08, tr(0xffffff, 0.85)), 6));
  return { paper: [folded ? 0.2 : 0.8, y + 0.15, -0.3], lcd: sc.lcd };
};
const paperView = { elev: 0.52, turn: 0, view: [4.4, 3.8], look: [0, 0.8, 0], px: 210 };

// ── 유리판 두 장의 물
const glassPlates = p => {
  const at = {};
  [[-2.35, 'a'], [2.35, 'b']].forEach(([x, k]) => {
    box(p, 3.9, 0.05, 2.9, matte(0xf1ece0), x, 0.03, 0, 0.02);
    od(box(p, 3.6, 0.2, 2.6, tr(0xbfe3ea, 0.4, { roughness: 0.02 }), x, 0.17, 0, 0.04), 2);
    for (const z of [-1.3, 1.3]) od(line(p, [x - 1.8, 0.27, z], [x + 1.8, 0.27, z], tr(0x5f95a8, 0.85), 0.022), 4); for (const s of [-1.8, 1.8]) od(line(p, [x + s, 0.27, -1.3], [x + s, 0.27, 1.3], tr(0x5f95a8, 0.85), 0.022), 4);
    od(line(p, [x - 1.6, 0.285, 1.0], [x - 0.9, 0.285, 1.15], tr(0xffffff, 0.95), 0.02), 8);
    if (k === 'a') bead(p, x, 0.27, 0, 0.55);
    else { const sh = new THREE.Shape(); for (let i = 0; i <= 72; i++) { const a = i / 72 * 2 * PI, r = 1 + 0.09 * sin(a * 3 + 1) + 0.05 * sin(a * 7); const px = 1.45 * r * cos(a), py = 0.98 * r * sin(a); i ? sh.lineTo(px, py) : sh.moveTo(px, py); } const g = hush(mesh(p, new THREE.ShapeGeometry(sh), tr(0x7fc0e8, 0.6, { side: THREE.DoubleSide, roughness: 0.02 }), x, 0.285, 0)); g.rotation.x = -H; od(g, 5); od(tube(p, N(73, i => { const a = i / 72 * 2 * PI, r = 1 + 0.09 * sin(a * 3 + 1) + 0.05 * sin(a * 7); return [x + 1.45 * r * cos(a), 0.29, -0.98 * r * sin(a)]; }), 0.018, tr(0x2b64a8, 0.85), { n: 160 }), 6); hush(od(ball(p, x - 0.55, 0.3, -0.35, 0.38, 0.006, 0.14, tr(0xffffff, 0.8)), 7)); }
    at[k] = [x, 0.3, 1.45];
  });
  return at;
};

// ── 아이오딘의 승화 장치
const iodine = p => {
  const glassO = tr(0xbfe0ee, 0.2, { side: THREE.DoubleSide, roughness: 0.03 });
  pool(p, 2.55, 0.1, 1.45, { color: W.W.water, top: W.W.top, opacity: 0.34 });
  od(lathe(p, [[0, 0.05], [2.45, 0.05], [2.62, 0.2], [2.68, 2.0], [2.78, 2.05]], glassO), 7);
  od(torus(p, 2.78, 0.035, tr(0x5f95b4, 0.95), 0, 2.05, 0), 9).rotation.x = H; od(torus(p, 2.6, 0.025, tr(0x5f95b4, 0.6), 0, 0.14, 0), 9).rotation.x = H;
  beaker(p, 0, 0.14, 0, { r: 1.4, h: 2.9 });
  const crystal = (x, y, z, s, k) => { const m = mesh(p, new THREE.DodecahedronGeometry(s, 0), metal(0x3a2a52, { roughness: 0.35, flatShading: true }), x, y, z); m.rotation.set(k, k * 2.1, k * 0.7); m.scale.y = 0.65; return m; };
  N(46, i => { const a = i * 2.4, k = 0.95 * Math.sqrt((i + 0.5) / 46); crystal(k * cos(a), 0.3 + 0.2 * (1 - k) * seed(i), k * sin(a), 0.1 + 0.07 * seed(i + 2), i); });
  N(90, i => { const a = i * 2.4, f = seed(i + 5), k = 1.0 * Math.sqrt(seed(i + 9)); cloud(p, k * cos(a), 0.6 + 2.0 * f, k * sin(a), 0.75 + 0.5 * seed(i), 0.13, 0x8a3fb0); });
  // 둥근바닥 플라스크
  const fy = 3.72;
  od(mesh(p, new THREE.SphereGeometry(1.28, 56, 40), tr(0xcfe8f2, 0.2, { roughness: 0.03 }), 0, fy, 0), 8);
  od(mesh(p, new THREE.CylinderGeometry(0.42, 0.42, 1.5, 36, 1, true), tr(0xbfe0ee, 0.3, { side: THREE.DoubleSide }), 0, fy + 1.9, 0), 8);
  od(torus(p, 0.44, 0.05, tr(0x5f95b4, 0.95), 0, fy + 2.66, 0), 9).rotation.x = H; od(torus(p, 1.28, 0.012, tr(0x5f95b4, 0.5), 0, fy, 0), 9).rotation.x = H;
  for (const s of [-1, 1]) od(line(p, [s * 0.42, fy + 1.2, 0], [s * 0.42, fy + 2.66, 0], tr(0x5f95b4, 0.8), 0.022), 9);
  hush(od(torus(p, 1.1, 0.03, tr(0xffffff, 0.9), 0, fy, 0.45, PI * 0.35), 10)).rotation.z = PI * 0.58;
  [[-0.5, -0.45, 0.2], [0.45, -0.5, 0.1], [-0.05, -0.62, -0.3], [0.0, 0.05, 0.15], [-0.55, 0.2, -0.2], [0.55, 0.15, -0.1]].forEach(([x, y, z], i) => ice(p, x, fy + y, z, 0.48, { rot: [i * 0.5, i * 0.9, 0.3] }));
  N(34, i => { const a = i * 2.4, k = 0.62 * Math.sqrt((i + 0.5) / 34), yy = fy - Math.sqrt(1.34 * 1.34 - k * k); crystal(k * cos(a), yy, k * sin(a), 0.09 + 0.05 * seed(i), i + 3); });
  return { q: [0.35, fy - 1.26, 0.5], p: [0.6, 0.33, 0.6], ice: [0.45, fy - 0.45, 0.5], water: [-2.1, 0.8, 1.4], vapor: [-0.8, 1.7, 0.8] };
};

export const SCENES = {
  'open': one(market, { elev: 0.2, turn: -0.04, view: [15, 6.6], look: [0.6, 2.2, 0], px: 140, bleed: true, ground: 0.18 }),
  'kitchen': one(kitchen, { elev: 0.2, turn: -0.04, view: [13.4, 6.4], look: [0, 2.25, 0], px: 150, bleed: true, ground: 0.16 }),
  'kettle': flatV(kettleShot, { view: [8, 8], look: [0.2, 2.8, 0], elev: 0.14, px: 160 }),
  'butter': one(butterShot, { elev: 0.55, turn: -0.1, view: [6.4, 4], look: [-0.1, 0.3, 0], px: 220 }),
  'ink-a': one(inkBeaker('start'), inkView),
  'ink-b': one(inkBeaker('mid'), inkView),
  'ink-c': one(inkBeaker('end'), inkView),
  'ink-cold': one(inkSpeed(false), inkView),
  'ink-hot': one(inkSpeed(true), inkView),
  'nh3-a': flatV(ammonia(0), nh3View),
  'nh3-b': flatV(ammonia(3), nh3View),
  'nh3-c': flatV(ammonia(5), nh3View),
  'acetone-a': one(acetonePaper('a'), sclView),
  'acetone-b': one(acetonePaper('b'), sclView),
  'laundry-wet': one(laundry(true), sunny),
  'laundry-dry': one(laundry(false), sunny),
  'perfume': one(perfumeShot, { elev: 0.18, turn: 0, view: [7, 5.2], look: [0.1, 1.9, 0], px: 200 }),
  'syr-air-a': one(syr('air', false), syrView),
  'syr-air-b': one(syr('air', true), syrView),
  'syr-water-a': one(syr('water', false), syrView),
  'syr-water-b': one(syr('water', true), syrView),
  'syr-wood-a': one(syr('wood', false), syrView),
  'syr-wood-b': one(syr('wood', true), syrView),
  'state-ice': one(three('ice'), threeView),
  'state-water': one(three('water'), threeView),
  'state-gas': one(three('gas'), threeView),
  'dryice-a': one(dryBag(false), bagView),
  'dryice-b': one(dryBag(true), bagView),
  'acebag-a': one(aceBag(false), aceView),
  'acebag-b': one(aceBag(true), aceView),
  'candle-liquid': one(waxBeaker(false), waxView),
  'candle-solid': one(waxBeaker(true), waxView),
  'bottle-water': flatV(freeze(false), frzView),
  'bottle-ice': flatV(freeze(true), frzView),
  'mothball': one(mothball, { elev: 0.1, turn: -0.18, view: [9.4, 6.8], look: [0.6, 2.4, 0], px: 180 }),
  'dryice-smoke': one(smoke, { elev: 0.42, turn: 0, view: [8, 4.6], look: [0, 0.5, 0], px: 190, bleed: true }),
  'frost-window': flatV(frostWindow, { view: [6.6, 4.8], look: [0, 2.2, 0], elev: 0.04, ground: 0 }),
  'snowman': one(snowman, { elev: 0.16, turn: 0, view: [8.4, 5.4], look: [0, 1.9, 0], px: 190, bleed: true }),
  'icicle': flatV(icicleShot, { view: [6.4, 4.4], look: [0, 2.6, 0], elev: 0.08, bleed: true, px: 200 }),
  'furnace': one(furnace, { elev: 0.24, turn: -0.12, view: [10, 6.4], look: [0.6, 2.3, 0], px: 170, bleed: true }),
  'choco': one(choco, { elev: 0.62, turn: -0.12, view: [10, 6], look: [-0.3, 0.8, 0], px: 170 }),
  'wax-drip': one(waxDrip, { elev: 0.3, turn: 0, view: [4.6, 5.6], look: [0, 2.0, 0], px: 210 }),
  'dew': one(dewGrass, { elev: 0.12, turn: 0, view: [6.4, 4.4], look: [0, 2.0, 0], px: 210, bleed: true, ground: 0 }),
  'glasses': one(glasses, { elev: 0.3, turn: -0.22, view: [8, 5], look: [-0.2, 1.1, -0.8], px: 190, bleed: true }),
  'heat-ice': one(heatIce, { elev: 0.2, turn: -0.15, view: [7, 8.4], look: [-0.6, 3.2, 0], px: 170 }),
  'heat-bath': one(heatBath, heatView),
  'cool-bath': one(coolBath, { elev: 0.26, turn: -0.15, view: [7, 7], look: [-0.6, 2.4, 0], px: 180 }),
  'paraffin': one(paraffin, { elev: 0.38, turn: -0.12, view: [11, 7], look: [0.3, 1.3, 0], px: 170 }),
  'igloo': one(iglooShot, { elev: 0.22, turn: -0.08, view: [11, 6], look: [-0.2, 1.6, 0], px: 160, bleed: true }),
  'storage': one(storage, { elev: 0.26, turn: -0.14, view: [10.4, 5.6], look: [0.3, 1.5, 0], px: 160, bleed: true }),
  'icebox': one(icebox, { elev: 0.44, turn: -0.24, view: [9.4, 7.8], look: [0, 1.8, -0.3], px: 180 }),
  'yard': one(yard, { elev: 0.34, turn: -0.08, view: [13, 7.4], look: [-0.2, 1.4, 0], px: 140, bleed: true }),
  'aircon': one(acView, { elev: 0.2, turn: -0.1, view: [11.4, 5.6], look: [-0.1, 2.3, 0], px: 180, bleed: true }),
  'radiator': one(radiator, { elev: 0.16, turn: -0.16, view: [9.4, 6.2], look: [-0.2, 2.4, 0], px: 170, bleed: true }),
  'freeze-dried': one(freezeDried, { elev: 0.7, turn: 0, view: [8.6, 4.4], look: [0, 0.3, 0], px: 200 }),
  'c1Scale': one(scaleSet, { elev: 0.46, turn: 0, view: [8.4, 4.6], look: [0, 0.8, 0], px: 180 }),
  'saltfarm': one(saltfarm, { elev: 0.42, turn: -0.12, view: [11, 6], look: [0.1, 0.6, -0.6], px: 160, bleed: true }),
  'pepper': one(pepper, { elev: 0.8, turn: 0, view: [7.2, 5.4], look: [0, 0.2, 0], px: 180 }),
  'wood': one(woodBlk, { elev: 0.36, turn: 0.1, view: [4.4, 3.8], look: [0, 0.8, 0], px: 220 }),
  'water-shapes': one(shapes, { elev: 0.3, turn: 0, view: [6.4, 4.6], look: [0, 1.4, 0], px: 210 }),
  'balloon-syr': one(balloonSyr, { elev: 0.14, turn: -0.1, view: [8.4, 10.6], look: [0, 3.8, 0], px: 150 }),
  'frost-leaf': one(frostLeaf, { elev: 0.14, turn: 0, view: [6.4, 4.4], look: [0, 1.8, 0], px: 210, bleed: true, ground: 0 }),
  'wax-scale-a': one(waxScale(false), { elev: 0.62, turn: 0, view: [5.4, 6], look: [0, 1.7, 0], px: 200 }),
  'wax-scale-b': one(waxScale(true), { elev: 0.62, turn: 0, view: [5.4, 6], look: [0, 1.7, 0], px: 200 }),
  'i3Bath': one(crystalBath, heatView),
  'bag-a': one(bagSet(false), bagSetView),
  'bag-b': one(bagSet(true), bagSetView),
  'fish-ice': one(fishIce, { elev: 0.62, turn: -0.12, view: [7.4, 5], look: [0, 0.5, 0], px: 180 }),
  'ice-branch': one(iceBranch, { elev: 0.06, turn: 0, view: [8, 5.2], look: [0, 2.8, 0], px: 170, bleed: true, ground: 0 }),
  'iron': one(iron, { elev: 0.34, turn: -0.3, view: [8.4, 5], look: [-0.1, 0.9, 0], px: 180 }),
  'ln2-a': one(nitrogen(false), ln2View),
  'ln2-b': one(nitrogen(true), ln2View),
  'andes': one(andes, { elev: 0.3, turn: -0.04, view: [13.4, 6.4], look: [0, 1.7, -0.6], px: 140, bleed: true }),
  'cup-dew': one(cupDew, { elev: 0.24, turn: 0, view: [4.4, 4.2], look: [0, 1.5, 0], px: 220 }),
  'can-ice': one(coolBox('ice', 3), { ...boxView, view: [6.8, 4.8] }),
  'box-ice': one(coolBox('ice', 1), boxView),
  'box-water': one(coolBox('water', 1), boxView),
  'chuno-1': one(chuno('night'), chunoView),
  'chuno-2': one(chuno('thaw'), chunoView),
  'chuno-3': one(chuno('stamp'), chunoView),
  'chuno-4': one(chuno('dried'), chunoView),
  'pot': one(potPair, { elev: 0.24, turn: 0, view: [7.2, 5.4], look: [0, 2.1, 0], px: 180, bleed: true, ground: 0.18 }),
  'petri-row': one(petriRow, petriView),
  'petri-round': one(petriRound, petriView),
  'tube4': flatV(tube4, { view: [12.6, 3.2], look: [0, 1.2, 0], px: 150, elev: 0.16 }),
  'paper-flat': one(paperScale(false), paperView),
  'paper-fold': one(paperScale(true), paperView),
  'plates': one(glassPlates, { elev: 0.62, turn: 0, view: [9.6, 4.4], look: [0, 0.2, 0], px: 130 }),
  'iodine': one(iodine, { elev: 0.2, turn: -0.1, view: [7, 8.2], look: [0, 3.0, 0], px: 150 }),
  'cup-s0': one(inkBeaker('small'), cupView),
  'cup-s1': one(inkBeaker('mid'), cupView),
  'cup-s2': one(inkBeaker('end'), cupView),
};
