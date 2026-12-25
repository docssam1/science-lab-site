// 중등 1-1 3단원 「열」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-water.js';
import * as K from './parts-s52-u02.js';
import * as M from './parts-m11-u03.js';
import * as L from './parts-land.js';
import { fire } from './parts-s62-u02.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh } = P;
const { beaker, pool, ice, steam, cloud, ball, dew, drop, scale, seed, hotplate } = A;
const { N, tr, od, flat, thermo } = K;
const { hush, DS, prism, flask, campfire, tripodPot, warmHand, ttukbaegi, yangeun, bimetal, burner, ringStand, chainBall, railScene, jointScene, poles, bridge, sea } = M;
const PI = Math.PI, H = PI / 2, { sin, cos, hypot } = Math;
// frame: 보이지 않는 점 네 개를 화면 귀퉁이에 두어, 가장자리를 잘라도 원고의 칸 비율이 남게 한다.
const framed = (build, c) => p => {
  const out = build(p); const [w, h] = c.view, sT = sin(c.turn), cT = cos(c.turn), sE = sin(c.elev), cE = cos(c.elev);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { const x = a * (w / 2 - 0.03), y = b * (h / 2 - 0.03); const m = mesh(p, new THREE.BoxGeometry(0.03, 0.03, 0.03), flat(0xffffff, { transparent: true, opacity: 0.035, depthWrite: false }), c.look[0] + x * cT - y * sE * sT, c.look[1] + y * cE, c.look[2] - x * sT - y * sE * cT); m.userData.noShadow = true; }
  return out;
};
const one = (build, o = {}) => { const c = { elev: 0.3, turn: 0, px: 220, view: [8, 6], look: [0, 1.4, 0], ground: 0.2, ...o }; return { ...c, build: c.frame ? framed(build, c) : build }; };
const sky = (p, c) => { p.parent.background = new THREE.Color(c); };
const COLD = 0x5fb9e4, WARM = 0xe9a56a;
const ticks = (t, max, x = 0.13) => { for (let v = 0; v <= max; v += 5) box(t.g, v % 10 ? 0.09 : 0.17, 0.018, 0.012, matte(0x2a2a2a), x, t.Y(v), 0.03, 0.002); };
const vivid = g => g.traverse(o => { if (o.isMesh && o.material.color && o.material.color.getHex() === K.RED) { o.material.transparent = true; o.renderOrder = 20; } });
const probe = (p, x, y, z, val, o = {}) => { const t = thermo(p, x, y, z, { val, min: 0, max: 80, L: 3.0, board: false, r: 0.095, ...o }); ticks(t, o.max || 80); vivid(t.g); return t; };

const equil = (hot, cold, { apart = false } = {}) => one(p => {
  const bx = apart ? 1.7 : 0, fx = apart ? -2.3 : 0;
  const bath = beaker(p, bx, 0, 0, { r: 1.95, h: 1.9, marks: false }); pool(bath, 1.89, 0.08, apart ? 1.0 : 1.3, { color: COLD, top: 0xdff2fa, opacity: 0.34 });
  flask(p, fx, apart ? 0 : 0.1, apart ? 0.2 : 0.15, { level: 1.0, color: WARM, opacity: 0.72 });
  const a = probe(p, fx, apart ? 0.16 : 0.26, apart ? 0.2 : 0.15, hot);
  const b = probe(p, bx + 1.3, 0.16, 0.5, cold);
  const out = { hot: a.top, cold: b.top, flask: [fx - 0.6, 0.6, 0.85], bath: [bx - 1.55, 0.7, 1.2], hotT: [fx, 3.75, 0.2], coldT: [bx + 1.3, 3.65, 0.5] };
  for (let v = 0; v <= 80; v += 20) { out['h' + v] = a.at(v, 0.3); out['c' + v] = b.at(v, 0.3); }
  return out;
}, { elev: 0.16, view: apart ? [8, 5.4] : [5.4, 5.4], look: [apart ? -0.2 : 0, 2.0, 0] });

const rods = fall => one(p => {
  box(p, 1.9, 0.8, 3.7, matte(0xd9c9a8), -3.0, 0.4, 0, 0.08);
  const tank = grp(p, -3.0, 0.8, 0); box(tank, 1.6, 0.1, 3.4, metal(0xc4ccd4), 0, 0.05, 0, 0.02);
  for (const [w, h, d, x, z] of [[0.07, 1.1, 3.4, -0.78, 0], [0.07, 1.1, 3.4, 0.78, 0], [1.6, 1.1, 0.07, 0, -1.68], [1.6, 1.1, 0.07, 0, 1.68]]) od(box(tank, w, h, d, tr(0xbfdbe6, 0.34), x, 0.62, z, 0.02), 6);
  od(box(tank, 1.46, 0.7, 3.24, tr(WARM, 0.55), 0, 0.46, 0, 0.02), 3); steam(tank, -0.1, 1.3, 0, 12, 1.0, 0xcdbfb0);
  const mats = [metal(0xb9c2cc, { roughness: 0.25 }), tr(0x9fd3e8, 0.55, { roughness: 0.05 }), matte(0xc99a63, { roughness: 0.6 })], out = { water: [-3.6, 1.6, 1.7] };
  const n = fall ? [3, 1, 0] : [0, 0, 0];
  ['metal', 'glass', 'wood'].forEach((k, i) => {
    const z = -1.15 + i * 1.15, y = 1.6;
    od(cyl(p, 0.14, 0.14, 6.0, mats[i], 0.3, y, z, 32), i === 1 ? 7 : 0).rotation.z = H;
    if (i === 1) for (const x of [-2.7, 3.3]) od(torus(p, 0.14, 0.012, tr(0x5fa9b8, 0.9), x, y, z), 8).rotation.y = H;
    if (i === 2) { for (let j = 0; j < 4; j++) tube(p, N(10, q => [-2.6 + q * 0.65, y + 0.1 - j * 0.02 + 0.015 * sin(q + j), z + 0.1 + j * 0.012]), 0.007, matte(0x9a6a3a)); cyl(p, 0.141, 0.141, 0.015, matte(0xe2bd86), 3.31, y, z).rotation.z = H; }
    for (let j = 0; j < 4; j++) { const x = -0.8 + j * 1.05, down = j < n[i]; const by = down ? 0.19 : y - 0.34; ball(p, x + (down ? 0.12 : 0), by, z + (down ? 0.18 : 0), 0.18, 0.18, 0.18, paint(0xd2483a)); if (!down) { ball(p, x, y - 0.15, z, 0.1, 0.09, 0.1, matte(0xf3e6c8)); } else { ball(p, x, y - 0.14, z, 0.07, 0.035, 0.07, matte(0xf3e6c8)); ball(p, x + 0.12, 0.03, z + 0.18, 0.2, 0.025, 0.18, matte(0xf3e6c8)); } out[k + (j + 1)] = [x, by, z + 0.18]; }
    out[k] = [3.35, y, z];
  });
  box(p, 0.35, 1.45, 3.4, matte(0x9a6a45), 3.0, 0.72, 0, 0.05);
  return out;
}, { elev: 0.42, turn: -0.22, view: [10, 6.2], look: [-0.1, 1.2, 0], px: 180 });

const tcRods = p => {
  const out = {};
  box(p, 1.8, 0.14, 4.0, metal(0xc4ccd4, { roughness: 0.35 }), -2.7, 0.07, 0, 0.05);
  for (const [w, d, x, z] of [[0.1, 4.0, -3.55, 0], [0.1, 4.0, -1.85, 0], [1.8, 0.1, -2.7, -1.95], [1.8, 0.1, -2.7, 1.95]]) box(p, w, 0.6, d, metal(0xc4ccd4, { roughness: 0.35 }), x, 0.36, z, 0.04);
  od(box(p, 1.62, 0.3, 3.82, tr(0xbfe0ea, 0.45), -2.7, 0.3, 0, 0.03), 3); steam(p, -2.7, 0.75, -0.6, 6, 0.6, 0xd8d0c4);
  const mats = [metal(0xc9773d, { roughness: 0.34 }), metal(0x7d8791, { roughness: 0.45 }), tr(0x9fd3e8, 0.55, { roughness: 0.05 })];
  ['cu', 'fe', 'gl'].forEach((k, i) => { const z = -1.2 + i * 1.2; od(cyl(p, 0.17, 0.17, 6.4, mats[i], 0.1, 0.78, z, 32), i === 2 ? 6 : 0).rotation.z = H; if (i === 2) for (const x of [-3.1, 3.3]) od(torus(p, 0.17, 0.014, tr(0x4f97ab, 0.95), x, 0.78, z), 7).rotation.y = H; box(p, 0.3, 0.6, 0.55, matte(0x9a6a45), 2.8, 0.3, z, 0.05); out[k + '0'] = [-1.8, 0.95, z]; out[k + '1'] = [3.3, 0.95, z]; out[k] = [1.0, 0.95, z]; });
  out.water = [-2.7, 0.55, 1.5];
  return out;
};
const thermalCam = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const k = paint(0x3a3f47), o = paint(0xe6a63c);
  box(g, 1.7, 1.25, 0.45, k, 0, 1.75, 0, 0.18); box(g, 1.36, 0.94, 0.04, matte(0x141a2b), 0, 1.78, 0.23, 0.03); box(g, 1.78, 0.2, 0.52, o, 0, 2.42, 0, 0.08);
  const h = grp(g, 0, 0.62, -0.05); h.rotation.x = -0.12; box(h, 0.52, 1.25, 0.42, k, 0, 0, 0, 0.18); box(h, 0.56, 0.34, 0.46, o, 0, -0.5, 0, 0.12);
  cyl(g, 0.3, 0.34, 0.24, k, 0, 1.85, -0.32).rotation.x = H; cyl(g, 0.18, 0.18, 0.05, paint(0x51326b), 0, 1.85, -0.46).rotation.x = H; cyl(g, 0.1, 0.1, 0.1, paint(0xd2483a), 0, 1.0, 0.2).rotation.x = H;
  return { screen: [x, y + 1.78 * s, z + 0.3 * s], lt: [x - 0.66 * s, y + 2.24 * s, z + 0.27 * s], rb: [x + 0.66 * s, y + 1.32 * s, z + 0.27 * s] }; };

const heatBeaker = p => {
  hotplate(p);
  const g = grp(p, 0, 0.58, 0); const b = beaker(g, 0, 0, 0, { r: 1.25, h: 2.7 }); pool(b, 1.2, 0.08, 2.15, { opacity: 0.34, color: COLD, top: 0xdff2fa });
  N(26, i => { const a = i * 2.4, k = 0.15 + seed(i) * 0.9; od(ball(b, k * cos(a), 0.14 + seed(i + 5) * 0.14, k * sin(a), 0.035, 0.022, 0.035, matte(0xb9773a)), 5); });
  return { bottom: [0, 0.8, 1.1], top: [0, 2.65, 1.1], left: [-0.85, 1.7, 1.0], right: [0.85, 1.7, 1.0], mid: [0, 1.7, 1.25], heat: [0, 0.55, 1.45], surfL: [-1.2, 2.73, 0], sawdust: [0.5, 0.82, 1.0] };
};

const roomShot = kind => one(p => {
  K.room(p);
  if (kind === 'heat') K.heater(p, -2.9, 0, -0.9, 0.85);
  if (kind === 'cool') K.aircon(p, -2.4, 3.9, -1.65, 1.0);
  box(p, 1.5, 0.12, 0.9, matte(0x9a6a45), 2.5, 0.95, -0.9, 0.03); for (const [x, z] of [[1.9, -1.2], [3.1, -1.2], [1.9, -0.6], [3.1, -0.6]]) cyl(p, 0.05, 0.05, 0.9, matte(0x7b5535), x, 0.46, z);
  box(p, 0.9, 0.5, 0.9, paint(0x3f7f6b), 2.5, 0.55, 0.5, 0.14); box(p, 0.9, 0.9, 0.22, paint(0x3f7f6b), 2.95, 1.15, 0.5, 0.1).rotation.y = H; box(p, 0.7, 0.3, 0.7, matte(0x7b5535), 2.5, 0.15, 0.5, 0.04);
  const dev = kind === 'cool' ? [-2.4, 3.9, -1.3] : [-2.9, 1.3, -0.6];
  return { dev, high: [-2.4, 3.5, -0.8], low: [-2.6, 0.6, 0.2], ceilL: [-1.6, 4.0, 0], ceilR: [2.4, 4.0, 0], floorL: [-1.6, 0.4, 0.8], floorR: [1.6, 0.4, 0.8], center: [0, 2.2, 0], right: [3.2, 2.2, 0.4] };
}, { elev: 0.2, turn: 0.14, view: [11, 8], look: [0, 2.0, 0], px: 160, ground: 0 });

const thermosOut = p => { const g = grp(p, -0.9, 0, 0); lathe(g, [[0, 0], [1.0, 0], [1.1, 0.12], [1.1, 3.2], [0.9, 3.65], [0.66, 3.8]], paint(0x2f6b4a)); for (const y of [0.35, 3.05]) torus(g, 1.11, 0.03, metal(0xc4ccd4), 0, y, 0).rotation.x = H; cyl(g, 0.68, 0.68, 0.3, metal(0xc4ccd4), 0, 3.92, 0); cyl(g, 0.72, 0.76, 0.75, paint(0x2c333c), 0, 4.42, 0); tube(g, [[-1.08, 2.8, 0], [-1.55, 2.6, 0], [-1.55, 1.2, 0], [-1.08, 1.0, 0]], 0.13, paint(0x2c333c), { n: 50 });
  const c = grp(p, 1.45, 0, 0.6); lathe(c, [[0, 0.03], [0.52, 0.03], [0.62, 1.1], [0.55, 1.12], [0.47, 0.12], [0, 0.12]], paint(0xf4f1ea, { side: DS })); cyl(c, 0.53, 0.51, 0.03, matte(0x8a5a35), 0, 0.95, 0); tube(c, [[0.58, 0.9, 0], [0.95, 0.8, 0], [0.9, 0.35, 0], [0.54, 0.28, 0]], 0.08, paint(0xf4f1ea)); steam(c, 0, 1.3, 0, 9, 0.75, 0xcdbfb0); return { cap: [-0.9, 4.6, 0.7], body: [-0.9, 2.0, 1.1], cup: [1.45, 0.6, 1.2] }; };

const houseCut = p => {
  const wool = matte(0xf0a9b0, { roughness: 1 }), board = matte(0xf1e8d6), brick = 0xb4623f, foamM = matte(0xfdfdf4, { roughness: 1 }), conc = matte(0xb9b4aa);
  const speck = (x, y, w, h, c, n) => N(n, i => ball(p, x + (seed(i * 2 + x) - 0.5) * (w - 0.06), y + (seed(i * 3 + y) - 0.5) * (h - 0.06), 1.01, 0.035, 0.035, 0.015, matte(c)));
  box(p, 9.6, 0.5, 2.4, matte(0xa9794f), 0, -0.25, 0, 0.05);
  box(p, 6.8, 0.25, 2.0, conc, 0, 0.13, 0, 0.02); box(p, 6.0, 0.26, 2.0, foamM, 0, 0.38, 0, 0.02); speck(0, 0.38, 6.0, 0.26, 0xdcdccf, 120); box(p, 6.0, 0.18, 2.0, matte(0xc99a63, { roughness: 0.5 }), 0, 0.6, 0, 0.02);
  for (const s of [-1, 1]) {
    for (let r = 0; r < 12; r++) box(p, 0.3, 0.24, 2.0, matte(r % 2 ? brick : 0xa4553a), s * 3.25, 0.37 + r * 0.26, 0, 0.02);
    box(p, 0.34, 3.1, 1.98, foamM, s * 2.92, 1.8, 0, 0.02); speck(s * 2.92, 1.8, 0.34, 3.1, 0xdcdccf, 70);
    box(p, 0.13, 3.1, 1.96, board, s * 2.68, 1.8, 0, 0.02);
  }
  box(p, 7.0, 0.2, 2.02, board, 0, 3.42, 0, 0.02); box(p, 6.6, 0.42, 2.0, wool, 0, 3.73, 0, 0.1); speck(0, 3.73, 6.6, 0.42, 0xd98592, 200);
  for (const s of [-1, 1]) { const r = box(p, 4.35, 0.22, 2.3, matte(0x4f5560), s * 1.9, 4.92, 0, 0.03); r.rotation.z = -s * 0.5; const w = box(p, 4.0, 0.26, 2.0, wool, s * 1.82, 4.68, 0, 0.08); w.rotation.z = -s * 0.5; }
  box(p, 6.7, 2.95, 0.1, matte(0xe9dec6), 0, 2.0, -0.98, 0.01);
  box(p, 1.9, 1.5, 0.08, matte(0xbfd9ea), 0.9, 2.2, -0.9, 0.02); for (const k of [-0.95, 0, 0.95]) box(p, 0.09, 1.6, 0.12, paint(0xfbfaf4), 0.9 + k, 2.2, -0.86, 0.02); for (const k of [-0.78, 0.78]) box(p, 2.0, 0.09, 0.12, paint(0xfbfaf4), 0.9, 2.2 + k, -0.86, 0.02);
  box(p, 1.6, 0.45, 0.9, paint(0x3f7f6b), -1.4, 0.95, -0.2, 0.14); box(p, 1.6, 0.7, 0.25, paint(0x3f7f6b), -1.4, 1.45, -0.6, 0.1);
  L.tree(p, -4.3, 0, -0.3, 1.5, 1); L.tree(p, 4.35, 0, -0.3, 1.3, 1);
  return { roof: [-2.0, 4.65, 1.05], ceil: [-1.2, 3.73, 1.05], wall: [-2.92, 2.4, 1.05], brick: [-3.3, 1.2, 1.05], board: [2.68, 1.4, 1.05], floor: [1.4, 0.38, 1.05], window: [0.9, 2.2, -0.85], room: [0.6, 1.2, 0] };
};

const sensor = (p, x, y, z, side) => { line(p, [x, y, z], [x, y + 2.6, z], metal(0xc4ccd4), 0.05); cyl(p, 0.11, 0.11, 0.6, paint(0x2c333c), x, y + 2.85, z, 20); tube(p, [[x, y + 3.15, z], [x + side * 0.4, y + 3.55, z], [x + side * 0.9, y + 2.6, z - 0.9], [side * 0.55, 1.6, -1.35], [side * 0.45, 1.35, -1.3]], 0.035, matte(0x2c333c), { n: 90 }); };
const shSetup = p => {
  const out = {};
  for (const [s, c, top, op, k] of [[-1, COLD, 0xdff2fa, 0.42, 'water'], [1, 0xf0c33a, 0xfbe08a, 0.66, 'oil']]) {
    const g = grp(p, s * 2.6, 0, 0.3); const h = grp(g, 0, 0, 0); h.scale.setScalar(0.85); hotplate(h);
    const b = beaker(g, 0, 0.5, 0, { r: 0.95, h: 2.0 }); pool(b, 0.91, 0.07, 1.3, { color: c, top, opacity: op });
    sensor(p, s * 2.6, 0.75, 0.45, -s);
    out[k] = [s * 2.6, 1.3, 1.3]; out[k + 'Sensor'] = [s * 2.6, 3.6, 0.45]; out[k + 'Plate'] = [s * 2.6, 0.2, 1.55];
  }
  box(p, 1.9, 1.45, 0.3, paint(0x3a3f47), 0, 1.1, -1.3, 0.14); box(p, 1.62, 1.02, 0.04, matte(0xdce8d2), 0, 1.18, -1.13, 0.03); box(p, 1.3, 0.3, 0.9, paint(0x2c333c), 0, 0.15, -1.35, 0.08);
  for (const x of [-0.5, -0.15]) cyl(p, 0.07, 0.07, 0.05, paint(0x2f7a56), x, 0.5, -1.13, 16).rotation.x = H;
  out.screen = [0, 1.18, -1.1];
  return out;
};
const shMass = p => { for (const [s, c, top, op, lv, k] of [[-1, COLD, 0xdff2fa, 0.45, 1.0, 'water'], [1, 0xf0c33a, 0xfbe08a, 0.66, 1.09, 'oil']]) { const g = grp(p, s * 2.2, 0, 0); g.scale.setScalar(1); scale(g); const b = beaker(g, 0, 0.77, -0.05, { r: 0.9, h: 1.9 }); pool(b, 0.86, 0.07, lv, { color: c, top, opacity: op }); } return { water: [-2.2, 1.4, 0.9], oil: [2.2, 1.4, 0.9], lcdW: [-2.2, 0.33, 1.4], lcdO: [2.2, 0.33, 1.4] }; };

const hotpack = (p, gel = true) => { const red = paint(0xd2483a, { roughness: 0.42 });
  const g = grp(p, -1.2, 0, 0); g.rotation.y = 0.12;
  const s = new THREE.Shape(); s.moveTo(-1.35, 0.2); s.quadraticCurveTo(-1.4, 0, -1.1, 0); s.lineTo(1.1, 0); s.quadraticCurveTo(1.4, 0, 1.35, 0.2); s.quadraticCurveTo(1.2, 1.7, 1.35, 2.7); s.quadraticCurveTo(1.35, 3.0, 0.9, 3.1); s.quadraticCurveTo(0.35, 3.15, 0.33, 3.55); s.lineTo(-0.33, 3.55); s.quadraticCurveTo(-0.35, 3.15, -0.9, 3.1); s.quadraticCurveTo(-1.35, 3.0, -1.35, 2.7); s.quadraticCurveTo(-1.2, 1.7, -1.35, 0.2);
  mesh(g, new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.12, bevelSegments: 8, curveSegments: 40 }), red, 0, 0.12, -0.15);
  for (let i = 0; i < 9; i++) box(g, 1.9, 0.1, 0.08, red, 0, 0.55 + i * 0.26, 0.36, 0.04);
  cyl(g, 0.3, 0.3, 0.22, red, 0, 3.77, 0); cyl(g, 0.36, 0.36, 0.3, paint(0x2c333c), 0, 4.0, 0); N(14, i => box(g, 0.04, 0.26, 0.04, paint(0x454c55), 0.36 * cos(i * PI / 7), 4.0, 0.36 * sin(i * PI / 7), 0.01));
  const q = grp(p, 1.9, gel ? 0 : -20, 0.6); q.rotation.y = -0.2; box(q, 2.0, 0.5, 1.5, tr(0x8fd0ee, 0.55, { side: DS }), 0, 0.3, 0, 0.24); box(q, 1.76, 0.34, 1.26, paint(0x2f86c8, { roughness: 0.25 }), 0, 0.3, 0, 0.17); for (const k of [-1, 1]) box(q, 0.14, 0.08, 1.45, paint(0x2f86c8), k * 1.02, 0.22, 0, 0.03);
  return { bag: [-1.2, 1.7, 0.45], cap: [-1.2, 4.0, 0.4], gel: [1.9, 0.56, 0.6] }; };

const coast = night => ({ bleed: true, elev: 0.3, turn: 0, px: 150, view: [12, 7.6], look: [0, 1.0, 0], ground: 0, build: p => {
  sky(p, night ? 0x1c2547 : 0xbfe2f2);
  const h = (x, z) => x < -0.4 ? 0.28 + 0.1 * L.fbm(x, z) + 0.45 * L.ss(-3.0, -5.5, x) : 0.28 - 1.1 * L.ss(-0.4, 2.2, x);
  L.land(p, { w: 16, d: 6, n: 200, h, base: -2.2, color: (x, z) => new THREE.Color(x > -1.7 ? 0xe6cb97 : 0x86ad58).lerp(new THREE.Color(x > -1.7 ? 0xd2b37c : 0x5f8d42), L.fbm(x * 2, z * 2) + 0.4) });
  sea(p, 3.75, 0.16, 0, 8.5, 6.0, night ? 0x27507c : 0x3f9fc8, 0.022);
  od(box(p, 8.4, 1.5, 0.05, tr(night ? 0x27507c : 0x3f9fc8, 0.75), 3.8, -0.64, 3.03, 0.01), 3);
  hush(box(p, 40, 4, 0.1, matte(night ? 0x23406b : 0x3f9fc8), 17, -1.9, -3.1, 0.01)); hush(box(p, 16, 4, 0.1, matte(night ? 0x2b4a2e : 0x6f9c4c), -16, -1.9, -3.1, 0.01));
  L.house(p, -4.3, 0.55, -0.6, 1.25, { turn: 0.3 }); L.house(p, -2.8, 0.34, -1.6, 0.95, { turn: -0.2, roof: 0x3f6f9f });
  [[-5.3, 1.0, 1.7, 1], [-4.9, -1.9, 1.5, 0], [-3.6, -2.4, 1.2, 1], [-5.6, -0.8, 1.3, 0], [-1.9, -2.5, 1.0, 0]].forEach(([x, z, s, k]) => L.tree(p, x, h(x, z), z, s, k));
  N(16, i => L.pebble(p, -1.4 + seed(i) * 1.4, 0.3, -2.6 + seed(i + 7) * 5.0, 0.05 + 0.05 * seed(i + 2), 0xb5aa98));
  if (night) { N(80, i => hush(ball(p, -6 + seed(i + 1) * 12, 2.0 + 3.0 * seed(i + 8), -3.2, 0.018, 0.018, 0.01, flat(0xfdf6dc)))); hush(ball(p, 3.9, 3.7, -2.6, 0.42, 0.42, 0.1, flat(0xf6f1d8))); hush(ball(p, 4.1, 3.82, -2.45, 0.36, 0.36, 0.05, flat(0x1c2547))); }
  else { cloud(p, 4.3, 3.75, -2.8, 2.4, 0.9, 0xffe89a); hush(ball(p, 4.3, 3.75, -2.6, 0.45, 0.45, 0.1, flat(0xffd23c))); for (const [x, y, s] of [[-2.6, 3.7, 1.5], [-1.9, 3.8, 1.1], [0.9, 3.4, 1.2]]) cloud(p, x, y, -3.2, s, 0.95, 0xffffff); }
  return { land: [-2.4, 0.5, 1.6], sea: [3.0, 0.25, 1.6], landAir: [-3.0, 1.5, 0.6], seaAir: [2.8, 1.3, 0.6], landHigh: [-3.0, 3.0, 0.6], seaHigh: [2.8, 3.0, 0.6], shore: [-0.3, 0.3, 2.4], sun: night ? [3.9, 3.7, -2.6] : [4.3, 3.75, -2.6] };
} });

const ringShot = mode => one(p => {
  const y = 2.6; ringStand(p, y);
  if (mode === 'pass') { chainBall(p, 0, 1.55, 0, 0.53, 4.4); return { ball: [0, 1.55, 0.53], ring: [0.68, y, 0] }; }
  if (mode === 'heat') { burner(p, 1.6, 0, 0.3, { h: 1.15 }); chainBall(p, 1.6, 2.32, 0.3, 0.53, 4.4); return { ball: [1.6, 2.32, 0.83], ring: [-0.68, y, 0], flame: [1.6, 1.5, 0.4] }; }
  chainBall(p, 0, 2.93, 0, 0.65, 4.4); tube(p, [[0.1, 3.6, 0.1], [0.3, 3.5, 0.2], [0.2, 3.6, 0]], 0.02, metal());
  return { ball: [0, 2.93, 0.65], ring: [0.68, y, 0] };
}, { elev: 0.16, view: [8.4, 7.6], look: [0, 2.4, 0] });

const strip = mode => one(p => {
  const y = 2.3, x = -1.9;
  M.prism(p, [[-0.75, 0], [0.75, 0], [0.75, 0.18], [-0.75, 0.18]], 1.3, paint(0x2c333c), -2.4, 0, 0);
  cyl(p, 0.09, 0.09, y, metal(0xaab3bd), -2.4, y / 2, 0);
  box(p, 0.7, 0.62, 0.75, paint(0x2c333c), -2.15, y, 0, 0.08); cyl(p, 0.11, 0.11, 0.16, metal(), -2.15, y + 0.38, 0);
  const b = bimetal(p, x, y, 0, { k: mode === 'hot' ? -0.24 : mode === 'cold' ? 0.2 : 0 });
  if (mode === 'hot') burner(p, 0.2, 0, 0, { h: 0.8 });
  if (mode === 'cold') { const d = grp(p, 0.4, 0, 0); lathe(d, [[0, 0.02], [0.85, 0.02], [1.0, 0.65]], tr(0xbfdbe6, 0.45, { side: DS })).renderOrder = 4; for (let i = 0; i < 9; i++) ice(d, -0.45 + (i % 3) * 0.45, 0.28 + (i > 5 ? 0.3 : 0), -0.35 + (i % 4) * 0.22, 0.42, { rot: [seed(i), seed(i + 3) * 2, seed(i + 5)] }); }
  return { brass: b.brass, iron: b.iron, tip: b.tip, clamp: [-2.15, y, 0.4], straight: [x + 3.6, y, 0.28] };
}, { elev: 0.06, view: [6.4, 5.4], look: [-0.6, 2.1, 0] });

const stat = on => one(p => {
  box(p, 7.6, 0.3, 2.6, matte(0xd9b47e, { roughness: 0.65 }), 0, 0.15, 0, 0.06);
  const y = 1.3, x = -2.2;
  box(p, 0.75, 1.3, 0.8, paint(0x2c333c), -2.45, 0.9, 0, 0.08); cyl(p, 0.11, 0.11, 0.16, metal(), -2.45, 1.63, 0);
  const b = bimetal(p, x, y, 0, { k: on ? 0 : -0.16, L: 3.2 });
  box(p, 0.5, 2.0, 0.5, paint(0xf1ede4), 1.55, 1.3, -0.75, 0.08); box(p, 0.55, 0.22, 1.1, paint(0xf1ede4), 1.2, 2.25, -0.35, 0.06);
  cyl(p, 0.09, 0.09, 0.74, metal(0xc9a45c), 0.92, 1.8, 0, 20); ball(p, 0.92, 1.46, 0, 0.11, 0.055, 0.11, metal(0xc9a45c)); cyl(p, 0.18, 0.18, 0.12, metal(0xc9a45c), 0.92, 2.42, 0, 8);
  ball(p, 0.92, y + 0.12, 0, 0.09, 0.045, 0.09, metal(0xc9a45c));
  const lamp = grp(p, 2.9, 0.3, 0.3); cyl(lamp, 0.34, 0.4, 0.45, paint(0x2c333c), 0, 0.22, 0); cyl(lamp, 0.2, 0.2, 0.25, metal(0xc4ccd4), 0, 0.55, 0);
  if (on) { cloud(lamp, 0, 1.05, 0.1, 2.0, 0.85, 0xffd766); hush(ball(lamp, 0, 1.0, 0, 0.36, 0.4, 0.36, flat(0xffe27a))); } else od(ball(lamp, 0, 1.0, 0, 0.36, 0.4, 0.36, tr(0xbfdbe6, 0.45)), 5);
  tube(p, [[-2.85, 0.9, 0.2], [-3.4, 0.45, 0.6], [-1.5, 0.36, 1.1], [1.8, 0.36, 1.05], [2.9, 0.5, 0.7]], 0.045, paint(0xd2483a), { n: 100 });
  tube(p, [[0.92, 2.48, 0], [1.6, 2.75, -0.3], [2.6, 2.0, -0.6], [3.3, 0.7, -0.1], [3.25, 0.5, 0.3]], 0.045, paint(0x2f5f9f), { n: 100 });
  return { brass: b.brass, iron: b.iron, contact: [0.92, 1.46, 0.12], tip: b.tip, lamp: [2.9, 1.7, 0.3], wireA: [0, 0.36, 1.1], wireB: [2.6, 2.0, -0.6] };
}, { elev: 0.14, view: [8.6, 4.8], look: [0.1, 1.5, 0] });

const wireShot = summer => one(p => {
  box(p, 10.6, 0.3, 2.6, matte(summer ? 0x86ad58 : 0xf2f6fa), 0, -0.15, 0, 0.1);
  for (const [x, s] of [[-2.6, 1.3], [1.9, 1.0], [3.0, 1.5]]) if (summer) L.tree(p, x, 0, -0.8, s, 0); else { L.tree(p, x, 0, -0.8, s, 1); ball(p, x, 1.37 * s, -0.8, 0.13 * s, 0.09 * s, 0.13 * s, matte(0xffffff)); }
  L.house(p, -0.5, 0, -0.7, 1.2, summer ? {} : { roof: 0xe9eef4 });
  return poles(p, summer ? 1.25 : 0.22);
}, { elev: 0.1, view: [12.4, 8], look: [0, 2.6, 0], px: 150 });

const gasPipe = p => {
  box(p, 11, 0.3, 3.4, matte(0xbdb8ae), 0, -0.15, 0, 0.08);
  const y = paint(0xf2c32e);
  tube(p, [[-5.2, 0.9, 0.6], [-1.6, 0.9, 0.6], [-1.2, 0.9, 0.5], [-1.1, 0.9, 0.2], [-1.1, 0.9, -0.7], [-1.0, 0.9, -1.0], [-0.7, 0.9, -1.1], [0.7, 0.9, -1.1], [1.0, 0.9, -1.0], [1.1, 0.9, -0.7], [1.1, 0.9, 0.2], [1.2, 0.9, 0.5], [1.6, 0.9, 0.6], [5.2, 0.9, 0.6]], 0.24, y, { n: 400 });
  for (const x of [-4.2, -2.4, 2.4, 4.2]) { box(p, 0.3, 0.66, 0.6, paint(0x6d757f), x, 0.33, 0.6, 0.05); torus(p, 0.27, 0.04, metal(), x, 0.9, 0.6).rotation.y = H; }
  for (const x of [-3.3, 3.3]) { const f = grp(p, x, 0.9, 0.6); for (const s of [-0.09, 0.09]) { cyl(f, 0.36, 0.36, 0.14, y, s, 0, 0).rotation.z = H; } N(8, i => cyl(f, 0.04, 0.04, 0.42, metal(), 0, 0.3 * cos(i * PI / 4), 0.3 * sin(i * PI / 4), 10).rotation.z = H); }
  return { loop: [0, 1.15, -1.1], straight: [-3.0, 1.15, 0.6], straight2: [3.0, 1.15, 0.6], left: [-5.2, 0.9, 0.6], right: [5.2, 0.9, 0.6] };
};

const lidShot = p => {
  lathe(p, [[0, 0.02], [1.6, 0.04], [2.05, 0.4], [2.25, 1.1], [2.17, 1.12], [1.95, 0.46], [1.55, 0.14], [0, 0.14]], paint(0xf4f1ea, { side: DS }));
  od(cyl(p, 2.08, 1.8, 0.68, tr(WARM, 0.45), 0, 0.5, 0), 2); od(cyl(p, 2.08, 2.08, 0.015, tr(0xf6d9b6, 0.6), 0, 0.85, 0), 3);
  const lid = grp(p, 0, 0.18, 0); cyl(lid, 0.98, 0.98, 0.56, metal(0xd5b04a, { roughness: 0.3 }), 0, 0.28, 0); N(56, i => box(lid, 0.035, 0.46, 0.035, metal(0xb98d2c), 0.985 * cos(i * PI / 28), 0.28, 0.985 * sin(i * PI / 28), 0.008));
  od(lathe(p, [[0.88, 0.74], [0.9, 1.0], [1.15, 1.35], [1.18, 3.1], [1.1, 3.25], [0, 3.28]], tr(0xbfdbe6, 0.3, { side: DS })), 6);
  od(lathe(p, [[0, 0.78], [0.84, 0.8], [0.86, 1.02], [1.09, 1.37], [1.12, 2.5], [0, 2.5]], tr(0xc0392b, 0.82)), 4);
  for (const y of [0.76, 0.93]) od(torus(p, 0.92, 0.03, tr(0x86b7cc, 0.95), 0, y, 0), 7).rotation.x = H;
  for (const k of [-1, 1]) od(line(p, [k * 1.17, 1.4, 0], [k * 1.17, 3.05, 0], tr(0x86b7cc, 0.8), 0.022), 7);
  steam(p, -1.5, 1.1, -0.4, 9, 0.8, 0xcdbfb0); steam(p, 1.55, 1.1, -0.4, 9, 0.75, 0xcdbfb0);
  return { lid: [0.9, 0.55, 0.6], glass: [1.15, 2.6, 0.4], water: [-1.7, 0.85, 0.8] };
};

const liquids = heated => one(p => {
  const w = 8.4, d = 2.6;
  box(p, w, 0.14, d, metal(0xc4ccd4, { roughness: 0.35 }), 0, 0.07, 0, 0.04);
  for (const [a, b, c, e] of [[w, 0.06, 0, -d / 2], [w, 0.06, 0, d / 2], [0.06, d, -w / 2, 0], [0.06, d, w / 2, 0]]) od(box(p, a, 1.0, b, tr(0xbfdbe6, 0.26), c, 0.62, e, 0.015), 8);
  od(box(p, w - 0.1, 0.72, d - 0.1, tr(heated ? WARM : COLD, 0.2), 0, 0.5, 0, 0.02), 2);
  if (heated) { steam(p, -3.9, 1.2, -0.6, 8, 0.8, 0xcdbfb0); steam(p, 3.9, 1.2, -0.6, 8, 0.8, 0xcdbfb0); }
  const out = {}, base = 2.9, rise = { water: 0.32, ethanol: 1.5, oil: 0.9 };
  [['water', 0x4aa8de, -2.6], ['ethanol', 0xd2483a, 0], ['oil', 0xe8b520, 2.6]].forEach(([k, c, x]) => {
    const g = grp(p, x, 0.14, 0); flask(g, 0, 0, 0, { level: 1.55, color: c, opacity: 0.74 });
    od(cyl(g, 0.3, 0.3, 0.5, tr(c, 0.74), 0, 1.72, 0), 4);
    cyl(g, 0.34, 0.27, 0.34, matte(0x8a5a35), 0, 2.14, 0);
    const top = base + (heated ? rise[k] : 0);
    od(cyl(g, 0.11, 0.11, 2.6, tr(0xbfdbe6, 0.36, { side: DS }), 0, 3.5, 0, 24), 7); od(torus(g, 0.11, 0.015, tr(0x5fa9b8, 0.95), 0, 4.8, 0), 8).rotation.x = H;
    od(cyl(g, 0.078, 0.078, top - 1.9, paint(c), 0, (top + 1.9) / 2, 0, 16), 5);
    out[k] = [x, 0.14 + top, 0.1]; out[k + '0'] = [x, 0.14 + base, 0.1]; out[k + 'Flask'] = [x, 0.9, 0.7]; out[k + 'Tube'] = [x, 4.95, 0];
  });
  return out;
}, { elev: 0.1, view: [10, 6.6], look: [0, 2.6, 0], px: 180 });

const bottleGap = p => {
  const g = grp(p, -1.2, 0, 0);
  od(lathe(g, [[0, 0.12], [0.6, 0.02], [0.9, 0.12], [0.95, 0.5], [0.95, 2.6], [0.86, 3.0], [0.42, 3.75], [0.3, 4.05], [0.3, 4.45]], tr(0xbfe4f2, 0.28, { side: DS })), 6);
  od(lathe(g, [[0, 0.18], [0.6, 0.1], [0.85, 0.2], [0.9, 0.5], [0.9, 2.6], [0.81, 2.98], [0.56, 3.45], [0, 3.45]], tr(0xe8740c, 0.98)), 4);
  for (const y of [0.55, 0.8, 2.45]) od(torus(g, 0.955, 0.018, tr(0x86b7cc, 0.8), 0, y, 0), 7).rotation.x = H;
  for (const k of [-1, 1]) od(line(g, [k * 0.95, 0.4, 0], [k * 0.95, 2.62, 0], tr(0x86b7cc, 0.8), 0.018), 7);
  cyl(g, 0.36, 0.36, 0.34, paint(0x2f6b4a), 0, 4.62, 0); torus(g, 0.33, 0.035, paint(0x2f6b4a), 0, 4.4, 0).rotation.x = H;
  mesh(g, new THREE.CylinderGeometry(0.962, 0.962, 1.0, 48, 1, true, -0.85, 1.7), matte(0xfffaf0), 0, 1.6, 0).renderOrder = 8;
  const c = grp(p, 1.3, 0, 0.3); cyl(c, 0.72, 0.72, 2.1, metal(0xd2483a, { roughness: 0.32 }), 0, 1.13, 0); cyl(c, 0.62, 0.72, 0.14, metal(0xc4ccd4), 0, 2.25, 0); torus(c, 0.6, 0.03, metal(0xc4ccd4), 0, 2.33, 0).rotation.x = H; torus(c, 0.66, 0.05, metal(0xc4ccd4), 0, 0.06, 0).rotation.x = H; ball(c, 0.1, 2.33, 0, 0.18, 0.02, 0.12, metal(0x8d959f));
  return { space: [-1.2, 3.75, 0.45], level: [-0.65, 3.45, 0.55], juice: [-1.2, 1.0, 1.0], cap: [-1.2, 4.62, 0.4], can: [1.3, 1.2, 1.0] };
};

const pan = p => {
  box(p, 3.6, 0.45, 3.2, paint(0xf1ede4), -0.5, 0.23, 0, 0.12); N(14, i => { const a = i * PI / 7; const f = mesh(p, new THREE.ConeGeometry(0.09, 0.3, 10), flat(0x4f9df0, { transparent: true, opacity: 0.9 }), -0.5 + 0.9 * cos(a), 0.62, 0.9 * sin(a)); hush(f); });
  for (const a of [0, H, PI, -H]) box(p, 0.9, 0.12, 0.14, metal(0x3a3a38), -0.5 + 1.15 * cos(a), 0.74, 1.15 * sin(a), 0.03).rotation.y = -a;
  lathe(p, [[0, 0.82], [1.5, 0.82], [1.85, 1.34], [1.93, 1.36], [1.86, 1.4], [1.78, 1.36], [1.46, 0.94], [0, 0.94]], metal(0x4a4e54, { roughness: 0.42, side: DS }), -0.5, 0, 0);
  box(p, 0.7, 0.14, 0.32, metal(), 1.55, 1.3, 0, 0.05); const h = box(p, 2.1, 0.3, 0.46, matte(0x8a5a35, { roughness: 0.55 }), 2.85, 1.34, 0, 0.14); h.rotation.z = 0.03;
  torus(p, 0.14, 0.04, metal(), 4.02, 1.38, 0).rotation.x = H;
  ball(p, -0.7, 0.99, 0.1, 0.75, 0.07, 0.65, paint(0xfdfaf0)); ball(p, -0.62, 1.04, 0.15, 0.27, 0.16, 0.27, paint(0xf5ac1e));
  return { flame: [-0.5, 0.62, 1.4], bottom: [-1.5, 0.95, 0.9], handle: [2.85, 1.35, 0.25], egg: [-0.62, 1.2, 0.2] };
};

const eiffel = p => {
  const m = metal(0x7a6248, { roughness: 0.55 });
  const half = [[0, 2.3], [1.2, 1.5], [2.4, 0.95], [3.8, 0.55], [5.6, 0.3], [7.0, 0.16]];
  const W = y => { for (let i = 1; i < half.length; i++) if (y <= half[i][0]) { const [a, b] = half[i - 1], [c, d] = half[i]; return b + (d - b) * (y - a) / (c - a); } return 0.16; };
  const ys = [0, 0.6, 1.2, 1.8, 2.4, 2.95, 3.5, 3.95, 4.4, 4.8, 5.2, 5.6, 5.95, 6.3, 6.65, 7.0];
  for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) tube(p, ys.map(y => [sx * W(y), y, sz * W(y)]), 0.07, m, { n: 120 });
  for (let i = 0; i < ys.length - 1; i++) { const a = ys[i], b = ys[i + 1], u = W(a), v = W(b); if (a < 1.2) { for (const [sx, sz] of [[1, 1], [-1, 1]]) { const k = 0.55; line(p, [sx * u, a, sz * u], [sx * v * k, b, sz * v], m, 0.022); line(p, [sx * u * k, a, sz * u], [sx * v, b, sz * v], m, 0.022); line(p, [sx * v * k, b, sz * v], [sx * v, b, sz * v], m, 0.022); } for (const [sx, sz] of [[1, 1], [-1, 1]]) tube(p, ys.filter(y => y <= 1.2).map(y => [sx * W(y) * 0.55, y, sz * W(y)]), 0.035, m); continue; }
    for (const s of [1, -1]) { line(p, [-u, a, s * u], [v, b, s * v], m, 0.022); line(p, [u, a, s * u], [-v, b, s * v], m, 0.022); line(p, [-v, b, s * v], [v, b, s * v], m, 0.028); line(p, [s * u, a, -u], [s * v, b, v], m, 0.018); line(p, [s * v, b, -v], [s * v, b, v], m, 0.022); } }
  for (const s of [1, -1]) { tube(p, N(17, i => [-1.0 + i * 0.125, 0.55 + 0.6 * sin(PI * i / 16), s * 1.95]), 0.06, m); }
  for (const [y, t] of [[1.2, 0.2], [2.4, 0.16], [5.6, 0.1]]) { const w = W(y) + 0.14; box(p, 2 * w, t, 2 * w, m, 0, y, 0, 0.03); for (const s of [-1, 1]) line(p, [-w, y + t / 2 + 0.1, s * w], [w, y + t / 2 + 0.1, s * w], m, 0.015); }
  cyl(p, 0.2, 0.22, 0.3, m, 0, 7.15, 0); cyl(p, 0.03, 0.07, 0.8, m, 0, 7.65, 0);
  box(p, 6.6, 0.16, 5.4, matte(0x9fbd76), 0, -0.08, 0, 0.05);
  return { top: [0, 8.05, 0], mid: [W(2.4), 2.4, W(2.4)], base: [W(0), 0.1, W(0)] };
};


// ── 원고에서 부르는 장면
const watermelon = (p, x, y, z, r) => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#4f9440'; g.fillRect(0, 0, 1024, 512); g.strokeStyle = '#1f4a22'; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { g.lineWidth = 30; g.beginPath(); for (let k = 0; k <= 32; k++) { const X = i * 1024 / 12 + 43 + 12 * sin(k * 2.4 + i) + 5 * sin(k * 5.1); k ? g.lineTo(X, k * 16) : g.moveTo(X, 0); } g.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const g2 = grp(p, x, y, z); g2.rotation.set(0.3, 0.5, 1.25); const m = mesh(g2, new THREE.SphereGeometry(r, 64, 48), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.3, clearcoat: 0.8 })); m.scale.y = 1.2; cyl(g2, 0.04, 0.07, 0.2, matte(0x7a6a34), 0, r * 1.22, 0); };
const drink = (p, x, y, z, color, cap, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); od(lathe(g, [[0, 0.05], [0.34, 0.03], [0.4, 0.15], [0.4, 1.3], [0.34, 1.5], [0.15, 1.85], [0.14, 2.05]], tr(0xbfe4f2, 0.35, { side: DS })), 6); od(lathe(g, [[0, 0.08], [0.35, 0.1], [0.37, 1.3], [0.3, 1.5], [0.16, 1.7], [0, 1.7]], tr(color, 0.95)), 4); cyl(g, 0.17, 0.17, 0.18, paint(cap), 0, 2.12, 0); mesh(g, new THREE.CylinderGeometry(0.408, 0.408, 0.5, 40, 1, true), matte(0xfffaf0, { side: DS }), 0, 0.85, 0).renderOrder = 8; };
const melon = p => {
  box(p, 8.6, 0.4, 5.0, matte(0x9a8a6c), 0, -0.2, 0, 0.08);
  N(260, i => L.pebble(p, (seed(i) - 0.5) * 8.2, 0.05, (seed(i + 300) - 0.5) * 4.6, 0.07 + 0.09 * seed(i + 2), [0xb5aa98, 0x8d877f, 0xd8cdb8, 0xa39380][i % 4]));
  N(17, i => { const a = i * 2 * PI / 17; if (sin(a) > 0.75) return; L.boulder(p, 2.75 * cos(a), 0.52, 1.65 * sin(a) - 0.1, 0.46 + 0.14 * seed(i + 1), [0x8d877f, 0x77736d, 0xa39d93][i % 3], false); });
  watermelon(p, -0.65, 0.72, -0.1, 0.85); drink(p, 0.85, 0.12, -0.25, 0xe8740c, 0xf4f1ea); drink(p, 1.6, 0.12, 0.2, 0x5a2a14, 0xd2342a);
  const w = sea(p, 0, 0.72, 0, 8.5, 4.9, 0x7fc3dc, 0.02); w.material.transparent = true; w.material.opacity = 0.45; w.material.depthWrite = false; w.renderOrder = 10;
  for (const [x, z] of [[-3.6, -1.6], [-3.4, 0.3], [2.9, -0.8], [3.0, 1.3], [-2.9, 1.9], [0.4, 2.0]]) od(tube(p, N(8, i => [x + i * 0.14, 0.75, z + 0.05 * sin(i * 1.3)]), 0.018, tr(0xffffff, 0.85)), 11);
  return { melon: [-0.65, 1.55, 0.3], bottle: [1.6, 1.6, 0.3], water: [-1.8, 0.75, 1.3], flowIn: [-3.6, 0.8, 0], flowOut: [3.6, 0.8, 0] };
};
const fridge = p => {
  const white = paint(0xf4f4ef), inner = matte(0xe9f1f3), W = 3.6, Ht = 6.0, D = 1.9;
  box(p, W, Ht, 0.16, inner, 0, Ht / 2, -D / 2, 0.03); for (const s of [-1, 1]) box(p, 0.22, Ht, D, white, s * (W / 2), Ht / 2, 0, 0.08); box(p, W + 0.22, 0.25, D, white, 0, Ht, 0, 0.08); box(p, W + 0.22, 0.5, D, white, 0, 0.25, 0, 0.08);
  for (const y of [1.55, 2.95, 4.35]) { od(box(p, W - 0.22, 0.07, D - 0.15, tr(0xbfe4f2, 0.5), 0, y, 0, 0.02), 5); box(p, W - 0.22, 0.09, 0.06, metal(0xc4ccd4), 0, y, D / 2 - 0.08, 0.02); }
  box(p, 1.1, 0.14, 0.6, paint(0xfff6cf), 0, 5.78, -0.55, 0.05);
  const carton = (x, y, c) => { box(p, 0.55, 0.9, 0.55, matte(0xfdfbf4), x, y + 0.45, -0.2, 0.03); box(p, 0.56, 0.3, 0.56, matte(c), x, y + 0.42, -0.2, 0.01); M.prism(p, [[-0.275, 0], [0, 0.26], [0.275, 0]], 0.55, matte(0xfdfbf4), x, y + 0.9, -0.2); };
  carton(-1.25, 4.39, 0x3f7fc4); carton(-0.6, 4.39, 0x3f7fc4); drink(p, 0.3, 4.39, -0.2, 0xe8740c, 0xf4f1ea, 0.55); drink(p, 0.75, 4.39, -0.2, 0xe8740c, 0xf4f1ea, 0.55);
  for (let i = 0; i < 8; i++) ball(p, -1.3 + (i % 4) * 0.34, 3.17 + (i > 3 ? 0.02 : 0), 0.1 - (i > 3 ? 0.4 : 0), 0.14, 0.18, 0.14, matte(0xf6dfc2)); box(p, 1.45, 0.12, 0.8, matte(0xc9bfae), -0.8, 3.05, -0.1, 0.03);
  const tub = (x, y, c, food) => { od(box(p, 1.05, 0.55, 0.9, tr(0xd8eef6, 0.42), x, y + 0.29, 0.05, 0.1), 6); box(p, 0.9, 0.34, 0.75, matte(food), x, y + 0.2, 0.05, 0.08); box(p, 1.1, 0.12, 0.95, paint(c), x, y + 0.6, 0.05, 0.05); };
  tub(0.75, 2.99, 0x2f7a56, 0xc8452e); tub(-0.85, 1.59, 0xd9a441, 0x8a5a35); tub(-0.85, 2.27, 0x3f7fc4, 0xe0c060);
  for (let i = 0; i < 6; i++) ball(p, 0.45 + 0.3 * (i % 3), 1.95 + (i > 2 ? 0.4 : 0), -0.1 + 0.1 * (i % 2), 0.24, 0.22, 0.24, matte(i % 2 ? 0x6da24e : 0x5b8f42));
  for (const [z, c] of [[0.45, 0xe8740c], [0.15, 0xe8740c]]) { const k = mesh(p, new THREE.ConeGeometry(0.15, 1.2, 20), matte(c), 0.85, 1.75, z); k.rotation.z = H; ball(p, 0.2, 1.75, z, 0.12, 0.08, 0.08, matte(0x4f8f3a)); }
  od(box(p, 1.55, 0.7, 1.5, tr(0xcfe9f5, 0.45), -0.82, 0.92, 0.05, 0.1), 7); od(box(p, 1.55, 0.7, 1.5, tr(0xcfe9f5, 0.45), 0.82, 0.92, 0.05, 0.1), 7); for (let i = 0; i < 9; i++) ball(p, -1.35 + i * 0.33, 0.78, 0.1 + 0.2 * sin(i * 2), 0.2, 0.18, 0.2, matte([0xd2342a, 0x6da24e, 0xf2c32e][Math.floor(i / 3)]));
  const d = grp(p, -W / 2 - 0.05, 0, D / 2); d.rotation.y = -1.92; box(d, W + 0.15, Ht + 0.1, 0.26, white, (W + 0.15) / 2, Ht / 2 + 0.05, 0.02, 0.1); box(d, W - 0.4, Ht - 0.6, 0.06, inner, (W + 0.15) / 2, Ht / 2, -0.13, 0.03);
  for (const y of [1.2, 2.9, 4.4]) { drink(d, 0.9, y + 0.05, -0.42, 0x6ab0d8, 0x2f6b4a, 0.55); drink(d, 1.5, y + 0.05, -0.42, 0x5a2a14, 0xd2342a, 0.55); box(d, 0.6, 0.5, 0.3, paint(0xd9a441), 2.5, y + 0.3, -0.36, 0.06); od(box(d, W - 0.4, 0.4, 0.06, tr(0xbfe4f2, 0.55), (W + 0.15) / 2, y + 0.2, -0.66, 0.02), 9); box(d, W - 0.4, 0.07, 0.55, white, (W + 0.15) / 2, y, -0.4, 0.02); }
  return { milk: [-0.9, 5.0, 0.2], veg: [0.75, 2.2, 0.3], box: [0.75, 3.35, 0.6], inside: [0, 3.7, 0.4], door: [-2.8, 3.0, 2.4] };
};
const thermoPair = root => {
  const a = grp(root, -2.3, 2.2, 0); a.rotation.z = -H; const b = grp(root, -2.3, 0.6, 0); b.rotation.z = -H; const p = a;
  const t = thermo(p, 0, 0, 0, { val: 36, min: 0, max: 60, step: 2, L: 3.6, board: true }); vivid(t.g);
  const g = grp(b, 0, 0.1, 0.1); const body = paint(0xf4f1ea);
  cyl(g, 0.045, 0.06, 0.55, metal(0xd5dbe0, { roughness: 0.2 }), 0, 0.42, 0); ball(g, 0, 0.14, 0, 0.065, 0.085, 0.065, metal(0xd5dbe0, { roughness: 0.2 }));
  lathe(g, [[0, 0.65], [0.07, 0.68], [0.13, 1.4], [0.18, 1.8], [0, 1.8]], body);
  box(g, 0.82, 2.5, 0.36, body, 0, 2.95, 0, 0.17); box(g, 0.58, 0.9, 0.05, paint(0x8fa3a0), 0, 3.3, 0.18, 0.05); box(g, 0.5, 0.8, 0.04, matte(0xcfe0c8), 0, 3.3, 0.2, 0.03); cyl(g, 0.17, 0.17, 0.09, paint(0x3f7fc4), 0, 2.25, 0.19).rotation.x = H; box(g, 0.84, 0.3, 0.38, paint(0x3f7fc4), 0, 4.15, 0, 0.14);
  const R = (g0, x, y) => [g0[0] + y, g0[1] - x, 0.3];
  const A = [-2.3, 2.2], B = [-2.3, 0.6];
  return { tip: R(B, 0, 0.25), screen: R(B, 0, 3.4), button: R(B, 0, 2.35), bulb: R(A, 0, 0.3), scale: R(A, 0.4, 2.6), column: R(A, 0, 1.9) };
};
const tablet = (p, x, z) => { box(p, 2.0, 1.45, 0.16, paint(0x3a3f47), x, 0.86, z, 0.1).rotation.x = -0.2; const sc = box(p, 1.72, 1.14, 0.03, matte(0xdce8d2), x, 0.89, z + 0.095, 0.01); sc.rotation.x = -0.2; box(p, 1.0, 0.1, 0.8, paint(0x2c333c), x, 0.05, z - 0.15, 0.04); return [x, 0.89, z + 0.15]; };
const lead = (p, x, y, z, tx, tz, c) => { cyl(p, 0.1, 0.1, 0.55, paint(c), x, y + 0.27, z, 20); tube(p, [[x, y + 0.55, z], [x + (tx - x) * 0.15, y + 1.05, z], [x + (tx - x) * 0.65, y + 0.3, (z + tz) / 2 - 0.4], [tx, 0.35, tz - 0.25], [tx, 0.55, tz - 0.12]], 0.03, matte(c), { n: 90 }); };
const i1 = p => {
  const w = 5.0, h = 1.8, d = 3.0, x0 = -0.8;
  box(p, w, 0.08, d, tr(0x9fd0e2, 0.6), x0, 0.04, 0, 0.02);
  for (const [a, b, c, e] of [[w, 0.06, 0, -d / 2], [w, 0.06, 0, d / 2], [0.06, d, -w / 2, 0], [0.06, d, w / 2, 0]]) { od(box(p, a, h, b, tr(0xbfdbe6, 0.2), x0 + c, h / 2, e, 0.015), 12); od(box(p, a + 0.04, 0.06, b + 0.04, tr(0x86b7cc, 0.95), x0 + c, h, e, 0.02), 13); }
  od(box(p, w - 0.1, 1.15, d - 0.1, tr(COLD, 0.24), x0, 0.66, 0, 0.02), 9);
  const c = grp(p, x0 - 0.5, 0.1, 0); const st = metal(0xc4ccd4, { roughness: 0.25, side: DS });
  mesh(c, new THREE.CylinderGeometry(0.85, 0.78, 1.9, 64, 1, true, H, PI), st, 0, 0.95, 0); cyl(c, 0.78, 0.78, 0.06, st, 0, 0.03, 0);
  od(mesh(c, new THREE.CylinderGeometry(0.85, 0.78, 1.9, 64, 1, true, -H, PI), metal(0xc4ccd4, { transparent: true, opacity: 0.18, depthWrite: false }), 0, 0.95, 0), 8);
  od(cyl(c, 0.79, 0.76, 1.3, tr(0xe2603f, 0.72), 0, 0.71, 0), 6); torus(c, 0.85, 0.035, metal(0xd5dbe0), 0, 1.9, 0).rotation.x = H;
  for (const k of [-1, 1]) line(c, [k * 0.85, 1.9, 0], [k * 0.78, 0.02, 0], metal(0xd5dbe0), 0.02);
  const scr = tablet(p, 3.4, 0.7);
  lead(p, x0 - 0.3, 1.0, 0.2, 3.0, 0.7, 0xd2342a); line(p, [x0 - 0.3, 0.5, 0.2], [x0 - 0.3, 1.05, 0.2], metal(), 0.045);
  lead(p, x0 + 1.6, 0.9, 0.5, 3.8, 0.7, 0x2f5f9f); line(p, [x0 + 1.6, 0.35, 0.5], [x0 + 1.6, 0.95, 0.5], metal(), 0.045);
  return { cup: [x0 - 1.1, 0.9, 0.7], tank: [x0 - 2.2, 0.7, 1.5], s1: [x0 - 0.3, 1.8, 0.2], s2: [x0 + 1.6, 1.7, 0.5], screen: scr, warm: [x0 - 0.5, 1.42, 0.4], cold: [x0 + 1.2, 1.2, 1.0] };
};
const i2 = p => {
  box(p, 2.8, 0.35, 2.8, paint(0xf1ede4), -1.4, 0.18, 0, 0.12);
  const b = beaker(p, -1.4, 0.36, 0, { r: 1.2, h: 2.0, marks: false }); pool(b, 1.15, 0.08, 1.45, { color: WARM, top: 0xf6d9b6, opacity: 0.45 }); steam(p, -2.1, 2.4, -0.4, 9, 0.8, 0xcdbfb0);
  const out = { water: [-1.4, 1.2, 1.3] };
  [['cu', metal(0xc9713d, { roughness: 0.3 }), [-1.7, 0.55, 0.25], [-3.5, 4.5, 0.25]], ['fe', metal(0x5f6872, { roughness: 0.42 }), [-1.4, 0.55, -0.4], [-1.4, 4.83, -0.9]], ['glass', tr(0x9fd3e8, 0.6, { roughness: 0.04 }), [-1.1, 0.55, 0.25], [0.7, 4.5, 0.25]]].forEach(([k, mat, a, e]) => {
    od(tube(p, [a, e], 0.11, mat, { n: 2 }), k === 'glass' ? 14 : 0); if (k === 'glass') { od(line(p, a, e, tr(0x4f97ab, 0.95), 0.014), 15); od(ball(p, ...e, 0.11, 0.11, 0.11, tr(0x5fa9b8, 0.8)), 15); } else ball(p, ...e, 0.11, 0.11, 0.11, mat);
    out[k] = [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2 + 0.6, (a[2] + e[2]) / 2]; out[k + 'Top'] = e; out[k + 'Low'] = a;
  });
  const k = paint(0x2c333c); for (const [x, z] of [[2.7, 0.6], [4.3, 0.6], [3.5, -0.8]]) line(p, [x, 0, z], [3.5, 2.0, 0.1], k, 0.06); cyl(p, 0.09, 0.09, 0.5, metal(), 3.5, 2.2, 0.1);
  const g = grp(p, 3.5, 2.5, 0.1); g.rotation.y = 1.0; const c = grp(g, 0, -1.75, 0); thermalCam(c, 0, 0, 0, 1.0); out.cam = [3.5, 2.55, 0.1];
  return out;
};
const i3 = p => {
  box(p, 6.4, 0.55, 2.8, paint(0xf1ede4), 0, 0.3, 0, 0.16); box(p, 5.9, 0.1, 2.4, paint(0x3a3732), 0, 0.6, -0.05, 0.04);
  for (const x of [-1.6, 1.6]) for (const r of [0.45, 0.8, 1.1]) torus(p, r, 0.03, flat(0xe8662e), x, 0.66, -0.05).rotation.x = H;
  for (const x of [-0.5, 0.5]) cyl(p, 0.17, 0.19, 0.16, paint(0x3a3732), x, 0.3, 1.44).rotation.x = H;
  const out = {};
  for (const [s, c, top, op, lv, k] of [[-1, COLD, 0xdff2fa, 0.45, 1.3, 'water'], [1, 0xf0c33a, 0xfbe08a, 0.68, 1.43, 'oil']]) {
    const b = beaker(p, s * 1.6, 0.67, -0.05, { r: 0.95, h: 2.1 }); pool(b, 0.91, 0.07, lv, { color: c, top, opacity: op });
    line(p, [s * 1.6 - 0.15, 1.0, 0.1], [s * 1.6 - 0.15, 3.1, 0.1], metal(0xc4ccd4), 0.05); cyl(p, 0.11, 0.11, 0.6, paint(0x2c333c), s * 1.6 - 0.15, 3.35, 0.1, 20);
    tube(p, s < 0 ? [[-1.75, 3.65, 0.1], [-1.4, 4.35, -0.2], [0.4, 4.5, -0.8], [2.9, 3.6, -0.8], [3.9, 1.5, -0.3], [4.2, 1.3, 0.2]] : [[1.45, 3.65, 0.1], [1.75, 4.05, -0.1], [2.8, 3.8, -0.2], [4.4, 2.6, -0.2], [4.9, 1.6, 0], [4.9, 1.3, 0.2]], 0.035, matte(0x2c333c), { n: 90 });
    out[k] = [s * 1.6, 1.4, 0.95]; out[k + 'Sensor'] = [s * 1.6 - 0.15, 3.35, 0.2]; out[k + 'Level'] = [s * 1.6 + 0.9, 0.67 + lv, 0.3];
  }
  out.screen = tablet(p, 4.6, 0.3); out.plate = [-2.8, 0.45, 1.4];
  return out;
};
const ladle = (p, a, b) => { const m = metal(0xc4ccd4, { roughness: 0.22 }); ball(p, a[0], a[1], a[2], 0.3, 0.16, 0.3, m); tube(p, [a, [a[0] + (b[0] - a[0]) * 0.25, a[1] + (b[1] - a[1]) * 0.45, a[2] + (b[2] - a[2]) * 0.25], b], 0.055, m, { n: 40 }); torus(p, 0.11, 0.035, m, b[0], b[1] + 0.08, b[2]); };
const l2pan = p => { const o = pan(p); ladle(p, [0.35, 1.04, -0.55], [1.7, 2.55, -1.3]); return { ...o, ladle: [1.7, 2.55, -1.3], ladleBowl: [0.35, 1.1, -0.45] }; };
const kettle = p => {
  box(p, 4.4, 0.5, 3.0, paint(0xf1ede4), 0, 0.25, 0, 0.14); torus(p, 0.85, 0.09, paint(0x3a3a38), 0, 0.56, 0).rotation.x = H;
  for (let i = 0; i < 16; i++) { const a = i * PI / 8; const f = mesh(p, new THREE.ConeGeometry(0.09, 0.4, 10), flat(0x3f8fe8, { transparent: true, opacity: 0.92 }), 0.82 * cos(a), 0.8, 0.82 * sin(a)); hush(f); }
  for (const a of [0.4, 2.0, 3.6, 5.2]) { const s = grp(p, 0, 0, 0); s.rotation.y = a; box(s, 0.8, 0.12, 0.14, metal(0x3a3a38), 1.25, 1.02, 0, 0.03); box(s, 0.14, 0.55, 0.14, metal(0x3a3a38), 1.6, 0.76, 0, 0.03); }
  cyl(p, 0.17, 0.19, 0.16, paint(0x3a3732), 0, 0.25, 1.52).rotation.x = H;
  const g = grp(p, 0, 1.1, 0);
  od(lathe(g, [[0, 0.02], [1.35, 0.03], [1.65, 0.3], [1.72, 1.1], [1.6, 2.2], [1.62, 2.45]], tr(0xbfdbe6, 0.24, { side: DS })), 8);
  od(lathe(g, [[0, 0.07], [1.3, 0.09], [1.6, 0.33], [1.66, 1.1], [1.57, 1.95], [0, 1.95]], tr(COLD, 0.34)), 4); od(torus(g, 1.57, 0.022, tr(0xffffff, 0.9), 0, 1.95, 0), 9).rotation.x = H;
  for (const y of [0.04, 2.45]) od(torus(g, y < 1 ? 1.35 : 1.62, 0.045, tr(0x86b7cc, 0.95), 0, y, 0), 9).rotation.x = H;
  for (const s of [-1, 1]) { tube(g, [[s * 1.6, 2.1, -0.3], [s * 2.1, 2.15, -0.24], [s * 2.18, 2.15, 0.24], [s * 1.6, 2.1, 0.3]], 0.09, paint(0x2c333c), { n: 50 }); od(line(g, [s * 1.66, 0.35, 0], [s * 1.72, 1.1, 0], tr(0x86b7cc, 0.8), 0.022), 9); }
  return { bottom: [0, 1.35, 1.0], top: [0, 2.85, 1.0], left: [-1.1, 2.1, 1.0], right: [1.1, 2.1, 1.0], mid: [0, 2.1, 1.4], flame: [0.82, 0.8, 0.4], surface: [0, 3.05, 0] };
};
const fireplace = p => {
  box(p, 10, 0.2, 3.6, matte(0xd2a86e), 0, -0.1, 0, 0.03); N(9, i => box(p, 10, 0.006, 0.025, matte(0xb48a55), 0, 0.006, -1.6 + i * 0.4, 0.002));
  box(p, 10, 4.6, 0.18, matte(0xf1e8d6), 0, 2.3, -1.85, 0.02);
  const f = grp(p, -3.3, 0, -0.75); K.bricks(f, -1.15, 0, 0, 0.6, 2.4, 1.5); K.bricks(f, 1.15, 0, 0, 0.6, 2.4, 1.5); K.bricks(f, 0, 1.8, 0, 1.7, 0.6, 1.5); box(f, 1.75, 1.85, 0.15, matte(0x2a211c), 0, 0.92, -0.6, 0.02); box(f, 3.3, 0.22, 1.85, matte(0x8a5a35), 0, 2.52, 0.05, 0.05); K.bricks(f, 0, 2.63, -0.2, 1.7, 1.9, 1.0); box(f, 3.3, 0.14, 1.9, matte(0x77736d), 0, 0.07, 0.1, 0.04);
  for (const [y, a] of [[0.25, 0.25], [0.42, -0.3]]) cyl(f, 0.13, 0.13, 1.3, matte(0x6b4a2e), 0, y, 0.1).rotation.set(0, a, H);
  fire(f, 0, 0.35, 0.3, 1.45, { glow: 0.55, wide: 0.66, n: 6 }); fire(f, -0.35, 0.3, 0.4, 0.95, { glow: 0, wide: 0.55, n: 8 }); fire(f, 0.35, 0.3, 0.36, 1.05, { glow: 0, wide: 0.55, n: 8 });
  box(p, 2.2, 0.08, 1.8, matte(0x3f7f6b), 2.7, 0.04, 0.2, 0.03);
  L.child(p, 2.8, 0.2, { turn: -H, shirt: 0xd9a441, hip: [0, 0.42, -0.2], chest: [0, 1.1, -0.05], head: [0, 1.7, 0.02], hands: [[-0.24, 1.05, 0.85], [0.24, 1.05, 0.85]], feet: [[-0.3, 0.14, 0.75], [0.3, 0.14, 0.75]], knees: [[-0.4, 0.6, 0.42], [0.4, 0.6, 0.42]] });
  return { fire: [-2.7, 1.0, 0.3], hand: [1.9, 1.05, 0.45], from: [-2.0, 1.15, 0.3], to: [1.7, 1.1, 0.3], head: [2.75, 1.7, 0.6] };
};
const roomFront = p => {
  const W = 9, Ht = 5.2;
  box(p, W, Ht, 0.16, matte(0xf3ebdb), 0, Ht / 2, -0.9, 0.01); box(p, W + 0.5, 0.3, 2.0, matte(0xc99a63), 0, -0.15, 0, 0.03); box(p, W + 0.5, 0.25, 2.0, matte(0x8d877f), 0, Ht + 0.12, 0, 0.03); for (const s of [-1, 1]) box(p, 0.25, Ht, 2.0, matte(0x8d877f), s * (W / 2 + 0.12), Ht / 2, 0, 0.03);
  box(p, 1.7, 1.5, 0.05, matte(0xbfd9ea), 0.4, 2.9, -0.8, 0.02); for (const k of [-0.88, 0, 0.88]) box(p, 0.09, 1.6, 0.08, paint(0xfbfaf4), 0.4 + k, 2.9, -0.77, 0.02); for (const k of [-0.78, 0.78]) box(p, 1.86, 0.09, 0.08, paint(0xfbfaf4), 0.4, 2.9 + k, -0.77, 0.02);
  p.traverse(o => { if (o.isMesh) o.userData.noShadow = true; }); K.aircon(p, -3.05, 4.5, -0.45, 1.05); K.heater(p, 3.3, 0, -0.35, 0.82);
  return { ac: [-3.05, 4.5, -0.1], heater: [3.3, 1.05, 0.0], acOut: [-2.5, 4.0, 0], heatOut: [2.6, 1.3, 0], ceil: [0, 4.6, 0], floor: [0, 0.5, 0], left: [-3.4, 2.4, 0], right: [3.3, 2.8, 0], center: [0, 1.8, 0] };
};
const flaskCut = p => {
  // 보온병을 세로로 반 자른 모습. 뒤쪽 반은 돌려 만든 면, 자른 면은 z=0의 두께 있는 띠.
  const V = q => new THREE.Vector2(q[0], q[1]);
  const half = (pts, mat) => mesh(p, new THREE.LatheGeometry(pts.map(V), 72, H, PI), mat);
  // [바닥 높이, 반지름, 어깨 높이, 목 반지름, 목 끝 높이]로 매끈한 병 옆선
  const side = (y0, r, sh, neck, top, c = 0.22) => {
    const out = [[0, y0], [r - c, y0]];
    for (let i = 1; i <= 8; i++) { const a = i / 8 * PI / 2; out.push([r - c + c * sin(a), y0 + c - c * cos(a)]); }
    const rise = top - 0.16 - sh;
    for (let i = 0; i <= 18; i++) { const u = i / 18; out.push([neck + (r - neck) * cos(u * PI / 2), sh + rise * sin(u * PI / 2)]); }
    out.push([neck, top]); return out;
  };
  const wall = (o, i, mOut, mIn, face, z) => {
    half(o, mOut); half(i, mIn);
    for (const k of [1, -1]) prism(p, [...o, ...[...i].reverse()].map(q => [k * q[0], q[1]]), 0.04, face, 0, 0, z);
  };
  const casingO = side(0, 1.42, 3.45, 0.8, 4.5, 0.26), casingI = side(0.16, 1.3, 3.42, 0.72, 4.5, 0.2);
  wall(casingO, casingI, paint(0x2f6b4a, { side: DS, roughness: 0.25 }), matte(0xece6d6, { side: DS }), paint(0x1f4a35), -0.02);
  const silver = metal(0xc9d2da, { roughness: 0.22, side: DS }), steel = matte(0x66727f);
  const oO = side(0.34, 1.13, 3.3, 0.7, 4.46), oI = side(0.42, 1.04, 3.28, 0.62, 4.46);
  const iO = side(0.66, 0.84, 3.12, 0.6, 4.46), iI = side(0.74, 0.75, 3.1, 0.52, 4.46);
  wall(oO, oI, silver, silver, steel, -0.01);
  wall(iO, iI, silver, silver, steel, 0.02);
  // 차: 안쪽 병에 채운 액체와 자른 면
  const tea = side(0.76, 0.73, 2.9, 0.73, 3.06, 0.18).filter(q => q[1] <= 3.0); tea.push([0.73, 3.05], [0, 3.05]);
  half(tea, matte(0x9a5a2c, { side: DS }));
  prism(p, [...tea, ...[...tea].reverse().map(q => [-q[0], q[1]])].slice(1, -1), 0.03, matte(0xb9763c, { roughness: 0.35 }), 0, 0, 0.0);
  // 마개: 병목을 막는 마개와 그 위의 컵 뚜껑
  const cork = [[0, 4.05], [0.46, 4.05], [0.52, 4.12], [0.53, 4.55], [0.66, 4.6], [0.66, 4.78], [0, 4.78]];
  wall(cork, [[0, 4.06], [0, 4.77]], matte(0xd9b27c, { side: DS }), matte(0xd9b27c, { side: DS }), matte(0xc99f68), 0.05);
  const cup = [[0.92, 4.4], [0.9, 5.15], [0.82, 5.24], [0, 5.26]], cupI = [[0.82, 4.4], [0.8, 5.08], [0.74, 5.14], [0, 5.15]];
  wall(cup, cupI, paint(0x2c333c, { side: DS }), matte(0x59616b, { side: DS }), paint(0x1d232b), 0.06);
  return { cap: [0.3, 4.95, 0.1], gap: [0.94, 2.3, 0.05], mirror: [-0.79, 1.5, 0.08], wall: [-0.8, 2.6, 0.08], shell: [-1.38, 1.0, 0.05], drink: [0, 2.1, 0.05] };
};
const wallClose = p => {
  const L1 = 3.6, brick = 0xb4623f;
  const slab = (y, h) => { for (let r = 0; r < Math.round(h / 0.3); r++) for (let k = 0; k < 5; k++) box(p, 0.55, 0.27, L1 / 5 - 0.03, matte(r % 2 ? brick : 0xa4553a), -0.62, y + 0.15 + r * 0.3, -L1 / 2 + L1 / 10 + k * L1 / 5, 0.015);
    box(p, 0.62, h, L1, matte(0xfdfdf4, { roughness: 1 }), 0, y + h / 2, 0, 0.02); N(Math.round(h * 40), i => ball(p, -0.26 + seed(i + y) * 0.52, y + 0.05 + seed(i * 3 + 1) * (h - 0.1), L1 / 2 + 0.004, 0.035, 0.035, 0.012, matte(0xd8d8c8)));
    box(p, 0.22, h, L1, matte(0xf1e8d6), 0.43, y + h / 2, 0, 0.02); };
  box(p, 2.6, 0.2, 4.2, matte(0x9a7a52), 0, -0.1, 0, 0.04);
  slab(0, 1.2); slab(3.6, 0.9);
  const fr = paint(0xfbfaf4);
  for (const x of [-0.24, 0.24]) { od(box(p, 0.1, 2.2, L1 - 0.2, tr(0x9fd0e2, 0.45), x, 2.4, -0.05, 0.015), 5); for (const y of [1.33, 3.47]) box(p, 0.18, 0.14, L1, fr, x, y, 0, 0.03); for (const z of [-L1 / 2 + 0.07, L1 / 2 - 0.07]) box(p, 0.18, 2.3, 0.14, fr, x, 2.4, z, 0.03); }
  box(p, 1.45, 0.12, L1 + 0.1, matte(0xc99a63), 0.08, 1.22, 0, 0.03);
  return { window: [0.0, 2.4, L1 / 2], pane1: [-0.24, 2.9, L1 / 2], pane2: [0.24, 1.9, L1 / 2], foam: [0, 0.65, L1 / 2], brick: [-0.65, 0.65, L1 / 2], board: [0.45, 0.65, L1 / 2], out: [-1.4, 2.4, 1.0], in: [1.4, 2.4, 1.0] };
};
const pots = p => { ttukbaegi(p, -2.0, 0, 0); yangeun(p, 2.0, 0, 0); return { ttuk: [-2.0, 0.7, 1.45], pot: [2.0, 0.7, 1.5], ttukRim: [-3.4, 1.5, 0.3], potRim: [3.4, 1.55, 0.3] }; };
const pack = p => {
  const o = hotpack(p, false);
  const t = grp(p, 2.0, 0, 0.3); t.rotation.y = -0.25; for (let i = 0; i < 3; i++) { box(t, 2.1 - i * 0.05, 0.26, 1.5 - i * 0.04, matte(0x7cc3b8, { roughness: 1 }), 0, 0.14 + i * 0.27, 0, 0.13); } for (const x of [-0.62, -0.45]) box(t, 0.07, 0.01, 1.4, matte(0xffffff), x, 0.801, 0, 0.002);
  return { bag: o.bag, cap: o.cap, towel: [2.0, 0.85, 0.7] };
};
const lidPour = p => {
  lathe(p, [[0, 0.02], [1.9, 0.02], [2.15, 0.45], [2.22, 0.47], [2.2, 0.55], [2.07, 0.5], [1.85, 0.12], [0, 0.12]], metal(0xc4ccd4, { roughness: 0.3, side: DS }));
  od(cyl(p, 1.98, 1.87, 0.16, tr(0xcfe9f5, 0.55), 0, 0.2, 0), 2);
  od(lathe(p, [[0, 0.14], [0.88, 0.14], [0.98, 0.3], [0.98, 2.0], [0.82, 2.25], [0.82, 2.45]], tr(0xbfdbe6, 0.3, { side: DS })), 7);
  lathe(p, [[0, 0.2], [0.86, 0.2], [0.93, 0.34], [0.93, 1.75], [0, 1.75]], paint(0x9c1f2b, { roughness: 0.25 }));
  for (const k of [-1, 1]) od(line(p, [k * 0.98, 0.34, 0], [k * 0.98, 2.0, 0], tr(0x86b7cc, 0.85), 0.022), 8);
  const gold = metal(0xd5b04a, { roughness: 0.3 }); cyl(p, 0.93, 0.93, 0.4, gold, 0, 2.6, 0); N(52, i => box(p, 0.035, 0.34, 0.035, metal(0xb98d2c), 0.935 * cos(i * PI / 26), 2.58, 0.935 * sin(i * PI / 26), 0.008)); torus(p, 0.6, 0.025, gold, 0, 2.81, 0).rotation.x = H;
  const g = grp(p, 2.35, 4.35, 0); g.rotation.z = 0.42; const st = metal(0xc4ccd4, { roughness: 0.22 });
  lathe(g, [[0, -0.75], [1.0, -0.75], [1.1, -0.6], [1.05, 0.2], [0.8, 0.65], [0.4, 0.78], [0, 0.8]], st); ball(g, 0, 0.9, 0, 0.16, 0.13, 0.16, paint(0x2c333c)); tube(g, [[-0.6, 0.65, 0], [-0.55, 1.45, 0], [0.55, 1.45, 0], [0.7, 0.6, 0]], 0.11, paint(0x2c333c), { n: 60 });
  tube(g, [[-0.9, -0.35, 0], [-1.3, -0.1, 0], [-1.55, 0.35, 0], [-1.85, 0.42, 0]], 0.12, st, { n: 50 });
  const c = cos(0.42), s = sin(0.42), sp = [2.35 - 1.85 * c - 0.42 * s, 4.35 - 1.85 * s + 0.42 * c, 0];
  od(tube(p, [sp, [sp[0] - 0.25, sp[1] - 0.15, 0], [sp[0] - 0.4, 3.45, 0], [0.12, 2.84, 0]], 0.075, tr(0x8fd0ee, 0.85), { n: 60 }), 9);
  od(ball(p, 0.1, 2.83, 0, 0.45, 0.05, 0.4, tr(0x8fd0ee, 0.8)), 9);
  for (const sd of [-1, 1]) { od(tube(p, [[sd * 0.75, 2.8, 0.2], [sd * 0.98, 2.7, 0.3], [sd * 1.06, 2.1, 0.36]], 0.04, tr(0x8fd0ee, 0.85)), 10); drop(p, sd * 1.12, 1.6, 0.4, 0.07); drop(p, sd * 1.2, 0.9, 0.35, 0.06); }
  steam(p, -1.0, 2.9, -0.3, 9, 0.8, 0xc4d3da); steam(p, 1.0, 2.8, -0.5, 7, 0.6, 0xc4d3da);
  return { lid: [-0.7, 2.6, 0.65], jar: [-0.98, 1.2, 0.4], water: [sp[0] - 0.35, 3.6, 0], kettle: [2.35, 4.35, 1.1] };
};
const tower = p => {
  dusk(p, [[0, 0xdcefff], [0.45, 0xbfe2fa], [0.75, 0x93c8f0], [1, 0x5d9fdc]]);
  const lawn = (x, z) => Math.abs(x) > 1.25 && !(Math.abs(z - 0.9) < 0.3) && !(Math.abs(Math.abs(x) - 3.6) < 0.22);
  box(p, 40, 0.3, 24, matte(0xd6c8a8), 0, -0.2, -3, 0.02);
  for (let i = -28; i <= 28; i++) box(p, 0.02, 0.006, 22, matte(0xbcae8e), i * 0.42, -0.046, -2, 0.001);
  for (let i = -26; i <= 20; i++) box(p, 40, 0.006, 0.02, matte(0xbcae8e), 0, -0.046, i * 0.42, 0.001);
  for (const s of [-1, 1]) for (const [x0, x1, z0, z1] of [[1.3, 3.35, -5, 0.55], [1.3, 3.35, 1.25, 4.6], [3.85, 9, -5, 0.55], [3.85, 9, 1.25, 4.6]]) {
    box(p, x1 - x0, 0.09, z1 - z0, matte(0x79a54c, { roughness: 1 }), s * (x0 + x1) / 2, -0.035, (z0 + z1) / 2, 0.02);
    L.grass(p, [Math.min(s * x0, s * x1) + 0.04, Math.max(s * x0, s * x1) - 0.04, z0 + 0.04, z1 - 0.04], { n: 900, h: () => 0.012, size: 0.085 });
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) { L.tree(p, s * (4.25 + 0.25 * seed(i + 3)), 0, -4.4 + i * 0.95, 0.62 + 0.12 * seed(i), i % 4 === 3 ? 1 : 0); L.tree(p, s * (5.3 + 0.4 * seed(i + 9)), 0, -4.8 + i * 1.0, 0.72 + 0.15 * seed(i + 5), 0); L.tree(p, s * (6.6 + 0.5 * seed(i + 13)), 0, -5.0 + i * 1.1, 0.8, i % 3 === 0 ? 1 : 0); }
    for (let i = 0; i < 12; i++) { ball(p, s * 1.42, 0.05, -3.6 + i * 0.34, 0.11, 0.09, 0.13, matte(0x4c7f3a)); }
    for (let i = 0; i < 46; i++) ball(p, s * (2.35 + 0.55 * (seed(i) - 0.5)), 0.045, 2.75 + 0.55 * (seed(i + 40) - 0.5), 0.038, 0.032, 0.038, matte([0xd2483a, 0xf2c32e, 0xf6f1e6, 0xb05fa8][i % 4]));
    for (const z of [0.9, 3.0]) { line(p, [s * 1.12, 0, z], [s * 1.12, 0.6, z], metal(0x3a3f47), 0.022); ball(p, s * 1.12, 0.64, z, 0.055, 0.055, 0.055, flat(0xfff0b0)); }
    const bench = grp(p, s * 1.9, 0, 0.9); box(bench, 0.55, 0.035, 0.18, matte(WOODD), 0, 0.13, 0, 0.008); box(bench, 0.55, 0.12, 0.03, matte(WOODD), 0, 0.23, -0.09, 0.008); for (const k of [-0.22, 0.22]) box(bench, 0.04, 0.13, 0.16, metal(0x3a3f47), k, 0.065, 0, 0.005);
  }
  const fn = grp(p, 0, 0, 3.5); lathe(fn, [[0, 0.02], [0.72, 0.02], [0.78, 0.16], [0.68, 0.17], [0.66, 0.08], [0, 0.08]], matte(0xbfb7a6, { side: DS })); cyl(fn, 0.66, 0.66, 0.02, paint(0x6ab8de, { roughness: 0.1 }), 0, 0.11, 0); cyl(fn, 0.05, 0.08, 0.3, matte(0xbfb7a6), 0, 0.25, 0); for (let i = 0; i < 10; i++) { const a = i * PI / 5; tube(fn, [[0, 0.4, 0], [0.16 * cos(a), 0.62, 0.16 * sin(a)], [0.36 * cos(a), 0.14, 0.36 * sin(a)]], 0.012, tr(0xeaf7ff, 0.9), { n: 30 }); }
  // 먼 쪽: 긴 잔디밭, 가로수, 지붕과 창이 있는 시내 건물
  for (const s2 of [-1, 1]) { box(p, 3.4, 0.08, 4.6, matte(0x79a54c, { roughness: 1 }), s2 * 3.0, -0.035, -8.0, 0.02); L.grass(p, [s2 * 3.0 - 1.65, s2 * 3.0 + 1.65, -10.2, -5.8], { n: 700, h: () => 0.01, size: 0.085 }); for (let i = 0; i < 9; i++) { L.tree(p, s2 * 1.25, 0, -10.2 + i * 0.58, 0.5, 0); L.tree(p, s2 * (4.95 + 0.2 * seed(i)), 0, -10.2 + i * 0.58, 0.55, 0); } }
  for (let i = 0; i < 27; i++) {
    const x = -10.6 + i * 0.82, hh = 0.75 + 0.55 * seed(i + 31), z = -12.0 - 0.5 * seed(i + 7), g = grp(p, x, 0, z);
    box(g, 0.76, hh, 0.7, matte([0xefe3c8, 0xe5d3ae, 0xf3ecdc, 0xd9c6a4][i % 4]), 0, hh / 2, 0, 0.01); M.prism(g, [[-0.41, 0], [-0.3, 0.26], [0.3, 0.26], [0.41, 0]], 0.74, matte([0x6c7785, 0x8a5f4e, 0x55626f][i % 3]), 0, hh, 0);
    for (let r = 0; r < Math.floor((hh - 0.15) / 0.22); r++) for (const k of [-0.22, 0, 0.22]) box(g, 0.09, 0.13, 0.012, matte(0x50667c), k, 0.2 + r * 0.22, 0.356, 0.001);
    box(g, 0.1, 0.16, 0.1, matte(0x9a5a44), 0.2, hh + 0.3, 0, 0.005);
  }
  eiffel(p);
  for (let i = 0; i < 14; i++) { const x = (seed(i + 2) - 0.5) * 2.1, z = 1.5 + 1.4 * seed(i + 21); if (Math.abs(x) < 0.9 && z > 2.75) continue; cyl(p, 0.035, 0.05, 0.17, matte([0xd2483a, 0x3f6f9f, 0x2f7a56, 0xd9a441, 0x8a5fb0][i % 5]), x, 0.085, z, 10); ball(p, x, 0.215, z, 0.042, 0.042, 0.042, matte(0xf3cda6)); ball(p, x, 0.238, z - 0.004, 0.044, 0.03, 0.044, matte(0x3a2b22)); }
  for (const [x, y, sc] of [[-2.9, 6.5, 2.0], [2.7, 4.7, 1.7], [-3.6, 3.3, 1.2], [3.7, 7.0, 1.1]]) cloud(p, x, y, -6, sc, 0.95, 0xffffff);
  hush(ball(p, 2.3, 7.3, -3.8, 0.36, 0.36, 0.1, flat(0xffd23c))); cloud(p, 2.3, 7.3, -4.2, 1.5, 0.75, 0xffe89a);
  return { top: [0, 8.05, 0], mid: [0.95, 2.4, 0.95], base: [2.3, 0.1, 2.3], sun: [2.3, 7.6, -3.8] };
};
// 아래 주황에서 위 남색으로 고르게 번지는 저녁 하늘. stops는 [아래에서부터의 높이 0~1, 색].
const dusk = (p, stops) => {
  const n = 512, data = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) { const t = i / (n - 1); let k = 1; while (k < stops.length - 1 && t > stops[k][0]) k++; const [a, ca] = stops[k - 1], [b, cb] = stops[k], u = Math.min(1, Math.max(0, (t - a) / (b - a))); const mix = sh => Math.round(((ca >> sh) & 255) * (1 - u) + ((cb >> sh) & 255) * u); data.set([mix(16), mix(8), mix(0), 255], i * 4); }
  const tx = new THREE.DataTexture(data, 1, n); tx.colorSpace = THREE.SRGBColorSpace; tx.magFilter = tx.minFilter = THREE.LinearFilter; tx.needsUpdate = true; p.parent.background = tx;
};
// 눈 덮인 봉우리와 골짜기가 있는 산줄기. peaks는 [x, 높이, 반폭].
const mountain = (p, z, depth, peaks, low, high, snow, sd) => {
  const geo = new THREE.PlaneGeometry(34, depth, 440, 80); geo.rotateX(-H);
  const q = geo.attributes.position, col = [], c = new THREE.Color();
  const top = Math.max(...peaks.map(k => k[1]));
  const ridge = v => 1 - 2 * Math.abs(L.noise(v, sd * 1.7) - 0.5);
  const hgt = (x, t) => {
    let h = 0;
    for (const [px, ph, w] of peaks) {
      // 봉우리에서 비스듬히 갈라져 내려오는 능선
      const dx = x - px, u = Math.abs(dx) - (t - 0.5) * 2.6 * Math.sign(dx || 1) * Math.sign(dx || 1);
      const spur = Math.pow(L.cl(ridge(u * 2.3 + px)), 2), d = Math.abs(dx + 0.25 * (L.noise(t * 6, px) - 0.5)) / w;
      if (d < 1) h = Math.max(h, ph * Math.pow(1 - d, 1.05) * (0.8 + 0.32 * spur));
    }
    const jag = 0.16 * (L.noise(x * 6 + sd, t * 8) - 0.5);
    const prof = Math.pow(Math.max(0, sin(PI * t)), 0.7);
    return -0.5 + (h + 0.3 + jag) * prof;
  };
  for (let i = 0; i < q.count; i++) {
    const x = q.getX(i), t = q.getZ(i) / depth + 0.5, h = hgt(x, t);
    q.setY(i, h);
    const slope = (hgt(x + 0.05, t) - hgt(x - 0.05, t)) / 0.1, lit = L.cl(0.5 + 0.42 * slope);
    c.set(low).lerp(new THREE.Color(high), L.cl((h + 0.2) / top));
    if (snow != null) c.lerp(new THREE.Color(snow), L.ss(-0.015, 0.02, (h + 0.5) / (top * 1.05) - 0.5 - 0.42 * (L.noise(x * 7 + sd, t * 2.5) - 0.5) - 0.16 * (L.noise(x * 19, t * 9) - 0.5)));
    c.multiplyScalar(0.56 + 0.72 * lit);
    col.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = mesh(p, geo, flat(0xffffff, { vertexColors: true, side: THREE.DoubleSide }), 0, 0, z); m.userData.noShadow = true; return m;
};
const campChair = (p, x, z, ry, c) => { const g = grp(p, x, 0, z); g.rotation.y = ry; const m = metal(0x6d757f); for (const s of [-1, 1]) { line(g, [s * 0.45, 0, 0.45], [s * 0.45, 0.66, -0.35], m, 0.045); line(g, [s * 0.45, 0, -0.45], [s * 0.45, 0.66, 0.35], m, 0.045); line(g, [s * 0.45, 0.6, -0.35], [s * 0.45, 1.55, -0.55], m, 0.045); } box(g, 1.0, 0.09, 0.82, matte(c), 0, 0.66, 0, 0.04); const b = box(g, 1.0, 0.7, 0.09, matte(c), 0, 1.22, -0.48, 0.05); b.rotation.x = -0.2; return g; };
const opener = p => {
  dusk(p, [[0, 0xf7a862], [0.66, 0xf7a862], [0.74, 0xf2bc93], [0.85, 0x9f92b6], [1, 0x363f70]]);
  const h = (x, z) => z > -1.6 ? 0.05 * L.fbm(x, z) : 0.05 - 1.0 * L.ss(-1.6, -3.0, z);
  L.land(p, { w: 26, d: 14, n: 260, h, base: -1.4, color: (x, z) => new THREE.Color(0xe4cc9c).lerp(new THREE.Color(z < -1.5 ? 0xbd9f6e : 0xd4b680), L.cl(0.5 + 2 * L.fbm(x * 1.5, z * 1.5))) });
  sea(p, 0, -0.18, -8.8, 50, 13.6, 0x4a7ea8, 0.05);
  for (const [z, a] of [[-2.15, 0.03], [-3.3, 0.02]]) tube(p, N(40, i => [-11 + i * 0.57, -0.1, z + 0.14 * sin(i * 0.8 + a * 90) + 0.07 * sin(i * 2.1)]), a, matte(0xf4fbff));
  mountain(p, -19, 4.5, [[-12.5, 1.2, 2.6], [-9.6, 1.9, 2.4], [-7.0, 1.35, 2.0], [-4.7, 1.8, 2.3], [-2.4, 1.3, 1.8], [-0.4, 2.15, 2.5], [1.9, 1.35, 1.9], [3.8, 1.75, 2.2], [6.3, 1.4, 2.1], [8.6, 2.0, 2.6], [11.6, 1.5, 2.8]], 0x55619a, 0x7d83ad, 0xfdeee6, 3);
  mountain(p, -15.2, 3.4, [[-11, 0.65, 3.0], [-6.5, 0.45, 2.6], [-2.4, 0.7, 2.8], [1.8, 0.4, 2.4], [5.2, 0.75, 3.0], [9.8, 0.55, 3.0]], 0x2b4450, 0x4d6478, null, 11);
  for (let i = 0; i < 150; i++) { const x = -13 + i * 0.175 + 0.1 * seed(i), h2 = 0.14 + 0.2 * seed(i + 4); hush(mesh(p, new THREE.ConeGeometry(h2 * 0.32, h2, 7), matte([0x24403a, 0x2f4d40, 0x1f3636][i % 3]), x, -0.14 + h2 / 2, -13.6 + 0.5 * seed(i + 8))); }
  bridge(p, 0.6, -0.3, -10, 0.68, { spans: 8, L: 2.6 });
  campfire(p, -0.8, 0.02, 1.0, 1.0); tripodPot(p, -0.8, 0.02, 1.0, 0.92);
  L.child(p, -3.0, 1.2, { turn: 1.45, shirt: 0xd2483a, hip: [0, 0.72, 0], chest: [0, 1.36, 0.08], head: [0, 1.93, 0.14], hands: [[-0.22, 1.18, 0.85], [0.24, 1.18, 0.85]], feet: [[-0.25, 0.09, 0.6], [0.25, 0.09, 0.6]], knees: [[-0.25, 0.68, 0.62], [0.25, 0.68, 0.62]] });
  campChair(p, -3.1, 1.2, H, 0x2f6b4a);
  const c2 = campChair(p, 0.95, 0.0, -0.75, 0x3f6f9f); box(c2, 0.72, 0.12, 0.7, matte(0xd2a03c, { roughness: 1 }), 0.18, 0.76, 0.05, 0.05); box(c2, 0.72, 0.6, 0.1, matte(0xd2a03c, { roughness: 1 }), 0.18, 0.42, 0.46, 0.04); for (const y of [0.25, 0.45]) box(c2, 0.73, 0.06, 0.02, matte(0xb4512e), 0.18, y, 0.515, 0.005);
  const tent = grp(p, -5.6, 0, -0.5); tent.rotation.y = 0.5; M.prism(tent, [[-1.7, 0], [0, 2.3], [1.7, 0]], 2.4, paint(0x3f7f6b, { roughness: 0.6 })); M.prism(tent, [[-0.75, 0.02], [0, 1.5], [0.75, 0.02]], 0.05, matte(0x2c4a40), 0, 0, 1.22); M.prism(tent, [[0, 1.5], [0.75, 0.02], [1.15, 0.02]], 0.06, paint(0x57a08a), 0, 0, 1.25);
  const t = grp(p, 2.9, 0, 0.9); box(t, 3.0, 0.12, 1.3, matte(0xb98553), 0.3, 0.95, 0, 0.04); for (const [a, b] of [[-1.05, -0.45], [1.65, -0.45], [-1.05, 0.45], [1.65, 0.45]]) line(t, [a, 0, b], [a, 0.9, b], metal(0x6d757f), 0.045);
  lathe(t, [[0, 0], [0.25, 0], [0.27, 0.05], [0.27, 0.8], [0.2, 0.95], [0.15, 0.98]], paint(0x2f6b4a), -0.55, 1.01, 0); cyl(t, 0.17, 0.17, 0.24, metal(), -0.55, 2.1, 0);
  lathe(t, [[0, 0.02], [0.17, 0.02], [0.2, 0.36], [0.17, 0.36], [0.14, 0.06], [0, 0.06]], paint(0xf4f1ea, { side: DS }), 0.1, 1.01, 0.2); torus(t, 0.1, 0.028, paint(0xf4f1ea), 0.32, 1.2, 0.2); steam(t, 0.1, 1.4, 0.2, 6, 0.4, 0xd8d8d8);
  lathe(t, [[0, 0.02], [0.25, 0.02], [0.4, 0.28], [0.36, 0.28], [0.23, 0.07], [0, 0.07]], paint(0xd9a441, { side: DS }), 0.65, 1.01, 0);
  const sv = grp(t, 1.25, 1.01, 0); box(sv, 0.85, 0.22, 0.75, paint(0x3a3f47), 0, 0.11, 0, 0.07); cyl(sv, 0.06, 0.06, 0.1, paint(0xd2483a), -0.25, 0.11, 0.39).rotation.x = H; for (let i = 0; i < 8; i++) hush(mesh(sv, new THREE.ConeGeometry(0.05, 0.15, 8), flat(0x3f8fe8), 0.24 * cos(i * PI / 4), 0.3, 0.24 * sin(i * PI / 4))); lathe(sv, [[0, 0.36], [0.4, 0.36], [0.46, 0.44], [0.48, 0.82], [0.52, 0.84], [0.44, 0.86], [0, 0.8]], metal(0xc4ccd4, { roughness: 0.25 })); cyl(sv, 0.42, 0.42, 0.03, matte(0xd9772e), 0, 0.85, 0); ladle(sv, [0.08, 0.76, 0.05], [0.72, 1.45, 0.1]); steam(sv, -0.15, 1.0, 0, 8, 0.6, 0xe4e4e4);
  const o = grp(p, 5.9, 0, 0.3); cyl(o, 0.62, 0.68, 0.34, paint(0x2c333c), 0, 0.17, 0); cyl(o, 0.5, 0.5, 0.95, flat(0xff8a3c, { transparent: true, opacity: 0.85 }), 0, 0.85, 0); cloud(o, 0, 0.9, 0.6, 2.0, 0.45, 0xffb060); N(14, i => line(o, [0.56 * cos(i * PI / 7), 0.34, 0.56 * sin(i * PI / 7)], [0.56 * cos(i * PI / 7), 1.36, 0.56 * sin(i * PI / 7)], metal(0xc4ccd4), 0.018)); for (const y of [0.6, 1.0, 1.36]) torus(o, 0.56, 0.026, metal(0xc4ccd4), 0, y, 0).rotation.x = H; cyl(o, 0.62, 0.62, 0.16, paint(0x2f6b4a), 0, 1.45, 0); tube(o, [[-0.55, 1.5, 0], [-0.4, 1.95, 0], [0.4, 1.95, 0], [0.55, 1.5, 0]], 0.03, metal());
  N(9, i => { const l = cyl(p, 0.13, 0.13, 1.1, matte(WOODD), 0.95 + (i % 3) * 0.02, 0.14 + Math.floor(i / 4) * 0.24, 2.1 + (i % 4) * 0.27 - Math.floor(i / 4) * 0.1, 12); l.rotation.z = H; l.visible = i < 7; cyl(p, 0.12, 0.12, 0.02, matte(0xd9b27c), 0.4, l.position.y, l.position.z, 12).rotation.z = H; });
  N(60, i => L.pebble(p, -8 + seed(i) * 16, 0.04, -1.4 + seed(i + 33) * 4.8, 0.035 + 0.05 * seed(i + 2), [0xb5aa98, 0x99907f, 0xd8cdb8][i % 3]));
  [[-7.6, 1.6, 0.9], [6.9, -0.6, 0.8], [6.2, 2.2, 0.55], [-7.0, -1.2, 0.6]].forEach(([x, z, s]) => ball(p, x, 0.02, z, s, s * 0.22, s * 0.7, matte(0xfbfdff)));
  [[-8.0, -0.9, 2.0], [7.6, -0.9, 2.2], [8.6, 0.6, 1.6]].forEach(([x, z, s]) => L.tree(p, x, 0, z, s, 1));
  // 모래 물결과 발자국, 마른 풀, 물 위의 노을빛
  for (let k = 0; k < 13; k++) { const z = -1.25 + k * 0.38; for (let j = 0; j < 7; j++) { const x0 = -9 + j * 2.7 + 1.6 * seed(k * 7 + j), w = 0.6 + 1.0 * seed(k + j * 3); hush(tube(p, N(9, i => [x0 + w * i / 8, 0.022, z + 0.07 * sin(i * 0.8 + k) + 0.1 * seed(j + k)]), 0.011, matte(0xc4a26c), { n: 30 })); } }
  for (let i = 0; i < 12; i++) { const x = -5.0 + i * 0.3, z = 3.1 - i * 0.07 + (i % 2) * 0.2; hush(ball(p, x, 0.025, z, 0.1, 0.008, 0.06, matte(0xb4935e))).rotation.y = 0.25; }
  L.grass(p, [-9, -6.2, -1.4, 3.2], { n: 700, size: 0.22, cols: [0xa9a25c, 0xc2b36a, 0x8d9452] }); L.grass(p, [6.6, 9, -1.4, 3.2], { n: 600, size: 0.22, cols: [0xa9a25c, 0xc2b36a, 0x8d9452] });
  for (let i = 0; i < 90; i++) { const z = -3.2 - 8 * seed(i), x = -11 + 22 * seed(i + 50), w = 0.18 + 0.5 * seed(i + 9); hush(box(p, w, 0.008, 0.035, flat(i % 3 ? 0x8fc0dc : 0xf2b184), x, -0.11, z, 0.004)); }
  const lantern = (x, z, sc) => { const g = grp(p, x, 0, z); g.scale.setScalar(sc); const k = metal(0x2f6b4a, { roughness: 0.45 }); cyl(g, 0.3, 0.34, 0.14, k, 0, 0.07, 0); od(cyl(g, 0.2, 0.2, 0.46, tr(0xffe6a8, 0.45), 0, 0.38, 0), 5); hush(ball(g, 0, 0.36, 0, 0.09, 0.14, 0.09, flat(0xffd35a))); cloud(g, 0, 0.38, 0.28, 1.3, 0.4, 0xffc868); for (const a of [0.7, 2.4, 3.9, 5.5]) line(g, [0.24 * cos(a), 0.14, 0.24 * sin(a)], [0.24 * cos(a), 0.62, 0.24 * sin(a)], k, 0.018); lathe(g, [[0.32, 0.6], [0.2, 0.76], [0.08, 0.82], [0, 0.82]], k); tube(g, [[-0.24, 0.66, 0], [-0.18, 1.02, 0], [0.18, 1.02, 0], [0.24, 0.66, 0]], 0.022, k, { n: 40 }); };
  lantern(1.9, 2.3, 1.05); lantern(-4.5, 2.4, 0.85);
  const cooler = grp(p, 4.2, 0, 2.3); cooler.rotation.y = -0.3; box(cooler, 1.25, 0.66, 0.8, paint(0x3f7fc4), 0, 0.33, 0, 0.1); box(cooler, 1.31, 0.18, 0.86, paint(0xf1ede4), 0, 0.75, 0, 0.07); box(cooler, 0.3, 0.08, 0.04, paint(0x2c333c), 0, 0.62, 0.43, 0.02); tube(cooler, [[-0.45, 0.82, 0], [-0.3, 1.05, 0], [0.3, 1.05, 0], [0.45, 0.82, 0]], 0.035, paint(0x2c333c), { n: 30 });
  line(p, [-2.45, 1.2, 1.55], [-1.35, 1.25, 1.35], matte(WOODD), 0.022); ball(p, -1.33, 1.25, 1.35, 0.11, 0.09, 0.09, matte(0xf6e2c0));
  for (const [x, z, a, l] of [[-6.2, 2.9, 0.4, 1.6], [3.1, 3.3, -0.25, 1.2]]) { const g = grp(p, x, 0.1, z); g.rotation.y = a; cyl(g, 0.08, 0.11, l, matte(WOODD, { roughness: 1 }), 0, 0, 0, 14).rotation.z = H; tube(g, [[0.1, 0, 0], [0.35, 0.16, 0.05], [0.55, 0.2, 0.05]], 0.035, matte(WOODD)); }
  return { fire: [-0.8, 0.6, 1.9], pot: [-0.8, 1.9, 1.6], heater: [5.9, 0.9, 0.9], stove: [4.45, 1.7, 1.2], ladle: [4.9, 2.5, 1.0], blanket: [1.1, 0.9, 0.5], tent: [-5.3, 1.2, 0.8], thermos: [2.35, 1.7, 1.1], sea: [-3.0, -0.1, -4.5], sand: [3.6, 0.1, 2.6], bridge: [0.6, 0.6, -10], hand: [-2.2, 1.15, 1.2], smoke: [-0.3, 2.6, 1.0] };
};

// ── 견주는 그림은 같은 시점·같은 틀(frame)로 찍어 배율이 같다.
const WOOD = 0xd9a766, WOODD = 0xa8723f;
const shot = (build, view, look, o = {}) => one(build, { view, look, frame: true, px: 220, elev: 0.14, ...o });
const stand = (p, x, z, h) => { const m = metal(0xaab3bd, { roughness: 0.3 }); box(p, 1.1, 0.16, 1.2, paint(0x2c333c), x, 0.08, z, 0.06); cyl(p, 0.07, 0.07, h, m, x, h / 2, z); box(p, 0.3, 0.32, 0.3, paint(0x2c333c), x, h - 0.2, z, 0.06); const k = cyl(p, 0.07, 0.07, 0.12, metal(), x, h - 0.2, z + 0.2, 12); k.rotation.x = H; return [x, h - 0.2, z]; };
const clampArm = (p, from, to) => { const m = metal(0x9aa3ad); line(p, from, to, m, 0.055); for (const s of [-1, 1]) box(p, 0.36, 0.08, 0.3, paint(0x3a3f47), to[0], to[1] + s * 0.17, to[2], 0.03); cyl(p, 0.06, 0.06, 0.55, metal(), to[0] - 0.02, to[1], to[2] + 0.2, 10); };
// 삼발이와 쇠그물
const tripod = (p, y) => { const m = metal(0x5d636b, { roughness: 0.4 }); torus(p, 1.15, 0.06, m, 0, y - 0.04, 0).rotation.x = H; for (const a of [0.55, PI - 0.55, -H]) line(p, [1.15 * cos(a), y - 0.04, 1.15 * sin(a)], [1.55 * cos(a), 0, 1.55 * sin(a)], m, 0.065); for (let i = -5; i <= 5; i++) { const u = i * 0.2, w = Math.sqrt(Math.max(0, 1.21 - u * u)); line(p, [u, y, -w], [u, y, w], metal(0x8b9097), 0.014); line(p, [-w, y, u], [w, y, u], metal(0x8b9097), 0.014); } cyl(p, 0.55, 0.55, 0.012, matte(0xd8d2c4), 0, y + 0.012, 0, 40); };
const convSet = (p, { bubbles = false } = {}) => {
  burner(p, 0, 0, 0, { h: 0.95 }); tripod(p, 2.05);
  const g = grp(p, 0, 2.07, 0); const b = beaker(g, 0, 0, 0, { r: 1.3, h: 2.8 }); pool(b, 1.25, 0.08, 2.3, { opacity: 0.3, color: COLD, top: 0xdff2fa });
  N(30, i => { const a = i * 2.4, k = 0.2 + seed(i) * 0.95; od(ball(b, k * cos(a), 0.14 + seed(i + 5) * 0.1, k * sin(a), 0.04, 0.025, 0.04, matte(0xb9773a)), 5); });
  if (bubbles) { N(46, i => { const f = seed(i * 2 + 7), a = i * 2.4, k = Math.sqrt(seed(i + 49)) * 1.05, q = 0.025 + 0.065 * f; od(ball(b, k * cos(a), 0.15 + 2.1 * f, k * sin(a), q, q, q, tr(0xffffff, 0.55)), 5); }); steam(p, -0.5, 4.95, 0, 9, 0.8, 0xc4d3da); }
};
const conv = shot(p => { convSet(p); return { b: [0, 2.35, 1.3], t: [0, 4.25, 1.3], l: [-1.3, 3.3, 0], r: [1.3, 3.3, 0], flame: [0.1, 1.45, 0.3], surf: [-1.3, 4.37, 0] }; }, [6, 5.6], [0, 2.55, 0], { elev: 0.1 });
const condRod = shot(p => {
  const y = 2.55; stand(p, 4.1, -0.2, 3.3); clampArm(p, [4.1, 3.1 - 0.55, -0.2], [3.2, y, 0]);
  const r = cyl(p, 0.17, 0.17, 7.0, metal(0xb9c2cc, { roughness: 0.25 }), 0, y, 0, 40); r.rotation.z = H;
  for (const x of [-3.5, 3.5]) { const c = torus(p, 0.14, 0.03, metal(0x8b929b), x, y, 0); c.rotation.y = H; }
  burner(p, -3.0, 0, 0, { h: 1.3 });
  return { hot: [-3.0, y, 0.17], far: [3.0, y, 0.17], a: [-2.6, y + 0.17, 0], b: [1.6, y + 0.17, 0], flame: [-3.0, 1.4, 0.3] };
}, [11, 5.0], [0.2, 1.8, 0], { elev: 0.1, px: 180 });
// 공 전달 비유
const redBall = (p, x, y, z) => { ball(p, x, y, z, 0.24, 0.24, 0.24, paint(0xd8392c)); const t = torus(p, 0.24, 0.012, paint(0xf7e9d8), x, y, z); t.rotation.set(1.1, 0.4, 0); };
const lane = p => { box(p, 6.6, 0.12, 2.0, matte(0xd9c29a), 0, -0.06, 0, 0.05); for (let i = -3; i <= 3; i++) box(p, 0.02, 0.005, 1.9, matte(0xb89f74), i * 0.9, 0.004, 0, 0.002); };
const relay = mode => shot(p => {
  lane(p);
  if (mode === 'pass') {
    [-2.25, -0.75, 0.75, 2.25].forEach((x, i) => L.child(p, x, 0, { shirt: 0x3f6f9f, hair: [0x3a2b22, 0x5a3a24][i % 2], hands: [[-0.68, 1.36, 0.28], [0.68, 1.36, 0.28]] }));
    redBall(p, -1.5, 1.45, 0.34);
  } else if (mode === 'carry') {
    L.child(p, -2.3, 0, { shirt: 0x3f6f9f }); L.child(p, 2.3, 0, { shirt: 0x3f6f9f, hair: 0x5a3a24, hands: [[-0.55, 1.3, 0.45], [0.45, 1.05, 0.2]] });
    L.child(p, -0.2, 0.1, { turn: 1.0, shirt: 0x8a5fb0, hands: [[-0.22, 1.5, 0.62], [0.22, 1.5, 0.62]], feet: [[-0.2, 0.08, 0.52], [0.2, 0.14, -0.42]] });
    redBall(p, 0.37, 1.55, 0.47);
  } else {
    L.child(p, -2.4, 0, { turn: 0.5, shirt: 0x3f6f9f, hands: [[-0.55, 1.05, 0.1], [0.62, 2.45, 0.2]] });
    L.child(p, -0.8, 0, { shirt: 0xb9bfc8, hair: 0x5a3a24 }); L.child(p, 0.8, 0, { shirt: 0xb9bfc8 });
    L.child(p, 2.4, 0, { turn: -0.5, shirt: 0x3f6f9f, hair: 0x5a3a24, hands: [[-0.42, 2.35, 0.35], [0.1, 2.5, 0.35]] });
    redBall(p, 0.35, 3.45, 0.2);
  }
  return { a: [-2.2, 3.0, 0], b: [2.2, 3.0, 0], s: [-1.75, 2.55, 0.2], e: [2.1, 2.7, 0.3], ball: [0.35, 3.45, 0.2], m: [0, 3.0, 0], foot: [0, 0, 1.0] };
}, [7.2, 4.6], [0, 1.85, 0], { elev: 0.16, px: 180 });
// 17쪽 세 장면
const bowlSoup = shot(p => {
  box(p, 4.6, 0.3, 3.0, matte(WOOD), 0, 0.15, 0, 0.08);
  const c = paint(0xf0ece2, { side: DS, roughness: 0.25 });
  lathe(p, [[0, 0.34], [0.85, 0.34], [0.95, 0.46], [1.55, 1.15], [1.72, 1.75], [1.64, 1.78], [1.46, 1.2], [0.9, 0.56], [0, 0.52]], c);
  torus(p, 1.68, 0.045, paint(0x2f6b4a), 0, 1.77, 0).rotation.x = H; torus(p, 1.5, 0.025, paint(0x2f6b4a), 0, 1.3, 0).rotation.x = H;
  cyl(p, 1.55, 1.5, 0.05, matte(0xd98a36, { roughness: 0.3 }), 0, 1.55, 0);
  N(9, i => { const a = i * 2.4, k = 0.25 + seed(i) * 0.95; box(p, 0.3, 0.1, 0.26, matte(0xf7f1df), k * cos(a), 1.6, k * sin(a), 0.04).rotation.y = a; }); N(14, i => { const a = i * 1.7 + 1, k = seed(i + 20) * 1.3; ball(p, k * cos(a), 1.62, k * sin(a), 0.1, 0.035, 0.06, matte(i % 3 ? 0x4f8f3a : 0xd2483a)); });
  const m = metal(0xc4ccd4, { roughness: 0.2 }); tube(p, [[0.1, 1.45, 0.3], [0.9, 2.2, 0.35], [2.0, 3.35, 0.4]], 0.11, m, { n: 40 }); ball(p, 2.04, 3.39, 0.4, 0.14, 0.14, 0.14, m);
  steam(p, -0.6, 1.9, -0.4, 10, 1.0, 0xc4d3da);
  return { handle: [1.95, 3.3, 0.5] };
}, [6.4, 5.6], [0.2, 2.3, 0]);
const boilPot = shot(p => { convSet(p, { bubbles: true }); return { water: [-0.9, 3.4, 1.0] }; }, [8.0, 8.4], [0.2, 3.0, 0]);
const fireHand = shot(p => {
  box(p, 5.6, 0.2, 3.0, matte(0xc9ae82), 0, -0.1, 0, 0.08); campfire(p, -1.0, 0, 0, 1.15); warmHand(p, 1.15, 2.0, 0.3, { s: 1.15 });
  return { hand: [1.1, 2.3, 0.5], fire: [-1.0, 1.6, 0.8] };
}, [7.8, 6.0], [0.4, 1.8, 0], { elev: 0.16 });
// 18쪽: 촛농으로 붙인 성냥개비
const matches = shot(p => {
  const y = 2.9; stand(p, 4.2, -0.2, 3.65); clampArm(p, [4.2, 2.9, -0.2], [3.4, y, 0]);
  cyl(p, 0.16, 0.16, 7.2, metal(0xb9c2cc, { roughness: 0.25 }), 0.1, y, 0, 40).rotation.z = H;
  burner(p, -3.3, 0, 0, { h: 1.5 });
  const out = { flame: [-3.3, 1.6, 0.35], rod: [-1.2, y + 0.16, 0] };
  [-1.8, -0.4, 1.0, 2.4].forEach((x, i) => {
    box(p, 0.085, 1.3, 0.085, matte(WOOD), x, y - 0.86, 0.06, 0.012); ball(p, x, y - 1.56, 0.06, 0.09, 0.14, 0.09, matte(0xb4372c));
    lathe(p, [[0, -0.34], [0.07, -0.3], [0.12, -0.18], [0.17, -0.1], [0.2, 0.0], [0.19, 0.08], [0.1, 0.14], [0, 0.15]], tr(0xf6ecca, 0.94), x, y - 0.14, 0.05);
    out['m' + (i + 1)] = [x, y - 1.75, 0.1];
  });
  return out;
}, [11.2, 5.4], [0.2, 2.0, 0], { elev: 0.1, px: 170 });
// 열화상 색(교재의 색 띠와 같다)
const HEAT = [[0, 0x2b1d5c], [0.34, 0x862880], [0.58, 0xd4423e], [0.8, 0xf39228], [1, 0xffea78]];
const heatColor = t => { let i = 1; while (i < HEAT.length - 1 && t > HEAT[i][0]) i++; const [a, ca] = HEAT[i - 1], [b, cb] = HEAT[i]; return new THREE.Color(ca).lerp(new THREE.Color(cb), L.cl((t - a) / (b - a))); };
const paintHeat = (m, f) => { m.updateMatrixWorld(true); const g = m.geometry, q = g.attributes.position, col = [], v = new THREE.Vector3(); g.computeVertexNormals(); const n = g.attributes.normal; for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i).applyMatrix4(m.matrixWorld); const c = heatColor(f(v)); c.multiplyScalar(0.78 + 0.22 * Math.max(0, n.getZ(i))); col.push(c.r, c.g, c.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); m.material = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); m.userData.noShadow = true; };
const spoons = shot(p => {
  const c = paint(0x3d2b22, { roughness: 0.5, side: DS });
  lathe(p, [[0, 0.04], [1.9, 0.04], [2.05, 0.18], [2.55, 0.75], [2.7, 1.45], [2.6, 1.52], [2.38, 0.9], [1.9, 0.38], [0, 0.3]], c);
  cyl(p, 2.45, 2.3, 0.06, matte(0xd98a36, { roughness: 0.3 }), 0, 1.15, 0); N(12, i => { const a = i * 2.4, k = 0.3 + seed(i) * 1.9; box(p, 0.3, 0.1, 0.26, matte(0xf7f1df), k * cos(a), 1.2, k * sin(a) * 0.9, 0.04).rotation.y = a; }); N(18, i => { const a = i * 1.7 + 1, k = seed(i + 20) * 2.2; ball(p, k * cos(a), 1.22, k * sin(a), 0.1, 0.035, 0.06, matte(i % 3 ? 0x4f8f3a : 0xd2483a)); });
  steam(p, -2.0, 1.7, -0.6, 8, 0.9, 0xc4d3da);
  const out = {};
  [['A', -1.3, 0.55], ['B', 0, 1.0], ['C', 1.3, 0.25]].forEach(([k, x, f]) => {
    const h = 2.9, m = tube(p, N(21, i => [x, 1.1 + h * i / 20, 0.3]), 0.17, matte(0xffffff), { n: 90 }), e = ball(p, x, 1.1 + h, 0.3, 0.2, 0.3, 0.17, matte(0xffffff));
    const t = v => { const u = L.cl((v.y - 1.15) / h); return f >= 1 ? 1 - 0.14 * u : u < f * 0.5 ? 1 - 0.3 * u / f : u < f * 1.1 ? 0.85 - 0.77 * (u - f * 0.5) / (f * 0.6) : 0.08; };
    paintHeat(m, t); paintHeat(e, t); torus(p, 0.22, 0.02, tr(0xffffff, 0.7), x, 1.19, 0.3).rotation.x = H;
    out[k] = [x, 1.1 + h + 0.35, 0.3];
  });
  return out;
}, [6.4, 5.4], [0, 2.2, 0], { elev: 0.2 });
// 19쪽: 난로와 손, 사이에 세운 판
const radiant = kind => shot(p => {
  box(p, 8.4, 0.16, 2.8, matte(WOOD), 0, -0.08, 0, 0.05);
  const g = grp(p, -2.9, 0, 0); cyl(g, 0.75, 0.82, 0.2, paint(0x2c333c), 0, 0.1, 0); cyl(g, 0.09, 0.09, 1.1, metal(), 0, 0.7, 0);
  const d = grp(g, 0, 1.9, 0); d.rotation.z = -H;
  lathe(d, [[0, -0.35], [0.35, -0.32], [0.75, -0.12], [1.02, 0.2], [1.1, 0.34]], metal(0xd5dbe0, { roughness: 0.18, side: DS }));
  torus(d, 1.11, 0.07, paint(0x2c333c), 0, 0.34, 0).rotation.x = H;
  for (const r of [0.22, 0.45, 0.66]) { torus(d, r, 0.045, flat(0xff6a1e), 0, 0.05 + r * 0.14, 0).rotation.x = H; }
  for (let i = 0; i < 8; i++) { const a = i * PI / 8; line(d, [1.08 * cos(a), 0.46, 1.08 * sin(a)], [-1.08 * cos(a), 0.46, -1.08 * sin(a)], metal(0x8b929b), 0.016); }
  for (const r of [0.55, 0.85]) torus(d, r, 0.016, metal(0x8b929b), 0, 0.46, 0).rotation.x = H;
  if (kind !== 'none') { const q = grp(p, 0.1, 0, 0); q.rotation.y = 0.28; for (const z of [-0.95, 0.95]) { box(q, 0.5, 0.14, 0.24, paint(0x2c333c), 0, 0.07, z, 0.05); box(q, 0.1, 3.1, 0.1, metal(0x6d757f), 0, 1.65, z, 0.03); } for (const y of [0.45, 3.2]) box(q, 0.1, 0.1, 1.95, metal(0x6d757f), 0, y, 0, 0.03);
    if (kind === 'foil') { const geo = new THREE.PlaneGeometry(1.8, 2.7, 16, 24); const a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.05 * (seed(i) - 0.5)); const f = geo.toNonIndexed(); f.computeVertexNormals(); const m = mesh(q, f, metal(0xe2e7ec, { roughness: 0.24, flatShading: true, side: DS }), 0, 1.83, 0); m.rotation.y = H; }
    else { od(box(q, 0.07, 2.7, 1.82, tr(0x9fd0e2, 0.3), 0, 1.83, 0, 0.01), 5); for (const [y, w] of [[2.6, 0.7], [2.2, 0.4]]) { const s = od(box(q, 0.012, w, 0.05, tr(0xffffff, 0.85), 0.05, y, -0.3, 0.004), 6); s.rotation.x = 0.7; } } }
  warmHand(p, 2.6, 1.95, 0, { s: 1.05 });
  return { stove: [-2.9, 3.0, 0.4], hand: [2.5, 2.8, 0.3], plate: [0.1, 3.3, 0.3], from: [-2.3, 1.95, 0.4], to: [2.2, 2.0, 0.4] };
}, [9.8, 5.6], [0, 1.6, 0], { elev: 0.16, turn: 0.04, px: 160 });
// 20쪽: 재질이 다른 네 팔의 금속판
const crossPlate = shot(p => {
  const y = 2.2, A = 2.7;
  box(p, 7.6, 0.2, 7.0, matte(0xe2d8c2), 0, -0.1, 0, 0.08);
  burner(p, 0, 0, 0, { h: 0.95 });
  const arms = { cu: [[0, -1], 0xc9713d], al: [[1, 0], 0xd9dee4], fe: [[0, 1], 0x59616b], br: [[-1, 0], 0xd5b04a] };
  const out = {};
  for (const [k, [[dx, dz], col]] of Object.entries(arms)) {
    const m = metal(col, { roughness: 0.32 }); box(p, dx ? A : 0.62, 0.13, dx ? 0.62 : A, m, dx * (A / 2 + 0.3), y, dz * (A / 2 + 0.3), 0.04);
    const x = dx * (A + 0.05), z = dz * (A + 0.05); ball(p, x, y + 0.11, z, 0.14, 0.07, 0.14, matte(0xf6ecca)); ball(p, x, y + 0.32, z, 0.24, 0.24, 0.24, paint(0x2f6b4a));
    out[k] = [x, y + 0.3, z];
  }
  box(p, 0.66, 0.14, 0.66, metal(0xaab3bd), 0, y, 0, 0.04); cyl(p, 0.12, 0.12, 0.02, matte(0x3a3f47), 0, y + 0.08, 0);
  for (const [a, b] of [[-1.7, -1.7], [1.7, -1.7]]) { line(p, [a, 0, b], [a * 0.15, y - 0.1, b * 0.15], metal(0x6d757f), 0.05); }
  out.center = [0.25, y + 0.1, 0.25];
  return out;
}, [9.4, 8.2], [0, 1.0, 0], { elev: 0.78, turn: 0.22, px: 170 });
// 냉각 장치를 위 또는 아래에 둔 냉장고(문을 연 모습)
const fridgeCut = top => shot(p => {
  const white = paint(0xf4f4ef), inner = matte(0xdde8ec), W = 3.4, Ht = 5.6, D = 1.7;
  box(p, W, Ht, 0.16, inner, 0, Ht / 2, -D / 2, 0.03); for (const s of [-1, 1]) box(p, 0.22, Ht, D, white, s * (W / 2), Ht / 2, 0, 0.08); box(p, W + 0.22, 0.28, D, white, 0, Ht, 0, 0.08); box(p, W + 0.22, 0.36, D, white, 0, 0.18, 0, 0.08);
  for (const s of [-1, 1]) cyl(p, 0.1, 0.1, 0.12, paint(0x2c333c), s * 1.4, -0.06, 0.4);
  const uy = top ? 4.95 : 0.86, m = metal(0xaab9c4, { roughness: 0.3 });
  box(p, W - 0.4, 0.7, 0.16, paint(0x5fa9d8), 0, uy, -0.62, 0.05); for (let i = 0; i <= 24; i++) box(p, 0.035, 0.62, 0.3, m, -1.38 + i * 0.115, uy, -0.42, 0.008); for (const dy of [-0.2, 0.02, 0.24]) line(p, [-1.45, uy + dy, -0.24], [1.45, uy + dy, -0.24], metal(0xc9713d), 0.035);
  const shelves = top ? [1.45, 2.85, 4.2] : [1.6, 2.95, 4.3];
  for (const y of shelves) { od(box(p, W - 0.22, 0.07, D - 0.2, tr(0xbfe4f2, 0.5), 0, y, 0.05, 0.02), 5); box(p, W - 0.22, 0.1, 0.07, metal(0xc4ccd4), 0, y, D / 2 - 0.08, 0.02); }
  const [y1, y2, y3] = shelves;
  drink(p, -0.9, y2 + 0.05, 0.1, 0xe8740c, 0xf4f1ea, 0.55); drink(p, -0.35, y2 + 0.05, 0.1, 0x5a2a14, 0xd2342a, 0.55);
  od(box(p, 1.05, 0.5, 0.85, tr(0xd8eef6, 0.45), 0.75, y2 + 0.31, 0.1, 0.1), 6); box(p, 0.88, 0.3, 0.7, matte(0xc8452e), 0.75, y2 + 0.22, 0.1, 0.08); box(p, 1.1, 0.1, 0.9, paint(0x2f7a56), 0.75, y2 + 0.61, 0.1, 0.04);
  for (let i = 0; i < 5; i++) ball(p, -1.0 + 0.36 * i, y1 + 0.28, 0.15 - 0.15 * (i % 2), 0.22, 0.2, 0.22, matte([0xd2342a, 0xd2342a, 0x6da24e, 0xf2a32e, 0xf2a32e][i]));
  const cy = y3 + 0.05, ch = top ? 0.5 : 0.75; box(p, 0.55, ch, 0.55, matte(0xfdfbf4), -0.8, cy + ch / 2, 0, 0.03); box(p, 0.56, ch * 0.35, 0.56, matte(0x3f7fc4), -0.8, cy + ch / 2, 0, 0.01); box(p, 0.9, 0.3, 0.7, matte(0xf1d27a), 0.6, cy + 0.15, 0, 0.1);
  return { unit: [1.45, uy, 0.1], unitC: [0, uy, 0.3], top: [0, 5.3, 0.8], bottom: [0, 0.5, 0.8], mid: [0, 3.0, 0.8] };
}, [6.6, 7.4], [0.2, 2.85, 0], { elev: 0.12, turn: -0.12, px: 150 });
// 22쪽: 같은 전등 아래 물과 모래
const sandLampOf = vals => shot(p => {
  box(p, 8.6, 0.24, 3.0, matte(WOOD), 0, -0.12, 0, 0.06);
  const out = {};
  for (const [x, sand, v] of [[-2.1, false, vals[0]], [2.1, true, vals[1]]]) {
    const b = beaker(p, x, 0, 0.1, { r: 1.15, h: 2.0 });
    if (sand) { od(cyl(b, 1.11, 1.11, 1.05, matte(0xd9b877, { roughness: 1 }), 0, 0.57, 0), 2); N(420, i => { const a = -1.5 + 3 * seed(i * 3 + 1), y = 0.1 + seed(i + 7) * 0.98; ball(b, 1.115 * sin(a), y, 1.115 * cos(a), 0.022, 0.018, 0.01, matte([0xb8955a, 0xead09a, 0x8f7444][i % 3])); }); N(220, i => { const a = i * 2.4, k = Math.sqrt(seed(i + 3)) * 1.05; ball(b, k * cos(a), 1.1, k * sin(a), 0.03, 0.022, 0.03, matte([0xb8955a, 0xead09a, 0xc9a768][i % 3])); }); }
    else pool(b, 1.1, 0.07, 1.1, { color: COLD, top: 0xdff2fa, opacity: 0.42 });
    probe(p, x + 0.45, 0.2, 0.3, v, { L: 2.6, r: 0.085 });
    const g = grp(p, x, 0, -0.9); box(g, 0.9, 0.18, 0.6, paint(0x2c333c), -1.0, 0.09, -0.1, 0.07);
    tube(g, [[-1.0, 0.18, -0.1], [-1.2, 2.6, -0.1], [-0.95, 4.3, 0.2], [-0.25, 4.65, 0.8], [0, 4.5, 0.9]], 0.085, metal(0x6d757f), { n: 70 });
    const h = grp(g, 0, 4.2, 0.9); lathe(h, [[0.86, -0.35], [0.8, -0.2], [0.55, 0.2], [0.3, 0.36], [0.16, 0.42], [0, 0.44]], paint(0x2f6b4a, { side: DS })); torus(h, 0.85, 0.035, metal(), 0, -0.34, 0).rotation.x = H;
    hush(ball(h, 0, -0.18, 0, 0.3, 0.32, 0.3, flat(0xffe27a))); cyl(h, 0.14, 0.14, 0.2, metal(0xc4ccd4), 0, 0.14, 0);
    const k = sand ? 'sand' : 'water';
    out[k] = [x - 0.4, 0.5, 1.3]; out[k + 'Lamp'] = [x, 3.55, 0.1]; out[k + 'Top'] = [x - 0.45, 1.75, 0.4]; out[k + 'T'] = [x + 0.45, 2.75, 0.3];
  }
  return out;
}, [9.2, 6.2], [0, 2.4, 0], { elev: 0.16, px: 170 });
const sandLamp = sandLampOf([26, 46]);
// 바이메탈 한 장. 위·아래 색, 휜 정도 k(+ 위로), wave, 길이
const CU = 0xc9743a, FE = 0x77818c, MA = 0xe4e8ec, MB = 0x98a2b0, MC = 0x4b535f;
const bm = ({ k = 0, top = CU, bottom = FE, wave = 0, len = 3.6, heat = false, ice: cold = false, contact = 0 }) => shot(p => {
  const x = -1.9, y = 2.1;
  box(p, 0.62, 0.8, 0.8, paint(0x2c333c), -2.15, y, 0, 0.08); cyl(p, 0.11, 0.11, 0.18, metal(), -2.15, y + 0.48, 0); box(p, 0.3, 0.08, 0.3, metal(), -2.15, y + 0.41, 0, 0.02);
  const b = bimetal(p, x, y, 0, { k, top, bottom, wave, L: len, t: 0.15, d: 0.6 });
  if (heat) { fire(p, -0.2, 0.55, 0.1, 0.85, { glow: 0.35 }); fire(p, 0.5, 0.55, 0.1, 0.8, { glow: 0.3 }); box(p, 1.5, 0.22, 0.7, metal(0x6d757f), 0.15, 0.42, 0.05, 0.08); }
  if (cold) { for (let i = 0; i < 6; i++) ice(p, -0.7 + i * 0.34, 0.55 + (i % 2) * 0.12, 0.05 * (i % 3), 0.42, { rot: [seed(i), seed(i + 3) * 2, seed(i + 5)] }); box(p, 2.4, 0.14, 0.9, metal(0xc4ccd4), 0.15, 0.3, 0, 0.05); }
  if (contact) { const e = b.end, cx = x + e[0] - 0.1; if (contact < 0) { cyl(p, 0.09, 0.09, 0.9, metal(0x6f7b8c), cx, 1.35, 0); ball(p, cx, 1.86, 0, 0.14, 0.09, 0.14, metal(0xd5b04a)); box(p, 0.8, 0.24, 0.8, paint(0x2c333c), cx, 0.85, 0, 0.08); } }
  return { clamp: [-2.15, y + 0.2, 0.42], end0: [x, y, 0.3], straight: [x + 3.6, y, 0.3], tip: b.tip, up: b.brass, down: b.iron, flame: [0.15, 1.0, 0.5], contact: [x + b.end[0] - 0.1, 1.86, 0.1] };
}, [5.8, 4.4], [-0.45, 2.0, 0], { elev: 0.07, ground: 0 });
// 액체가 든 병과 가는 유리관. 처음 높이는 모두 같다.
const tubes = hs => shot(p => {
  box(p, 7.4, 0.2, 2.4, matte(WOOD), 0, -0.1, 0, 0.06);
  const out = {}, base = 2.9;
  ['A', 'B', 'C'].forEach((k, i) => {
    const x = -2.4 + i * 2.4, g = grp(p, x, 0, 0); flask(g, 0, 0, 0, { level: 1.55, color: 0x2f86c8, opacity: 0.7 });
    od(cyl(g, 0.3, 0.3, 0.5, tr(0x2f86c8, 0.7), 0, 1.72, 0), 4); cyl(g, 0.34, 0.27, 0.34, matte(0x8a5a35), 0, 2.14, 0);
    const top = 2.31 + hs[i] * 0.033;
    od(cyl(g, 0.12, 0.12, 2.5, tr(0xbfdbe6, 0.34, { side: DS }), 0, 3.5, 0, 24), 7); od(torus(g, 0.12, 0.017, tr(0x5fa9b8, 0.95), 0, 4.75, 0), 8).rotation.x = H; for (const s of [-1, 1]) od(line(g, [s * 0.12, 2.3, 0], [s * 0.12, 4.75, 0], tr(0x5f97a8, 0.85), 0.011), 8);
    od(cyl(g, 0.085, 0.085, top - 1.9, paint(0x1f5f9f), 0, (top + 1.9) / 2, 0, 16), 5);
    out[k] = [x, -0.2, 1.2]; out[k + '0'] = [x, base, 0.1]; out[k + 'Top'] = [x, top, 0.1];
  });
  return out;
}, [8, 5.6], [0, 2.3, 0], { elev: 0.07, px: 180 });
// 8쪽: 잉크가 퍼지는 모습
const inkShot = k => shot(p => {
  const b = beaker(p, 0, 0, 0, { r: 1.15, h: 2.5 }); const ink = (o = 0.75) => tr(0x1d2a78, o, { roughness: 0.4 });
  pool(b, 1.1, 0.08, 2.0, { color: k === 1 ? 0x2b3c96 : COLD, top: k === 1 ? 0x5566b4 : 0xdff2fa, opacity: k === 1 ? 0.74 : 0.26 });
  if (k === 0) { od(lathe(b, [[0, -0.34], [0.2, -0.3], [0.3, -0.14], [0.26, 0.04], [0.12, 0.2], [0.05, 0.34], [0, 0.4]], ink(0.95)), 6).position.set(0, 1.55, 0); tube(b, [[0, 1.9, 0], [0.04, 2.0, 0]], 0.04, ink(0.8)); N(5, i => od(ball(b, 0.16 * sin(i * 2.4), 1.12 - i * 0.07, 0.14 * cos(i * 2.4), 0.05 - i * 0.006, 0.07, 0.05, ink(0.6)), 6)); }
  if (k === 2) {
    N(170, i => { const u = seed(i * 3 + 1), a = i * 2.39996, y = 1.72 - 1.3 * u + 0.18 * (seed(i + 5) - 0.5), r = (0.12 + 0.82 * Math.sqrt(u)) * Math.sqrt(seed(i + 11)); cloud(b, r * cos(a) + 0.18 * sin(y * 5), y, r * sin(a), 0.2 + 0.34 * seed(i + 2), 0.42 * (1 - 0.55 * u), 0x1d2a78); });
    N(7, i => { const a = i * 2.4, r = 0.3 + 0.5 * seed(i), yb = 0.45 + 0.7 * seed(i + 9); od(tube(b, [[0, 1.72, 0], [r * 0.5 * cos(a), 1.6, r * 0.5 * sin(a)], [r * cos(a + 0.6), (1.6 + yb) / 2, r * sin(a + 0.6)], [r * 0.8 * cos(a + 1.3), yb, r * 0.8 * sin(a + 1.3)]], 0.016 + 0.014 * seed(i + 2), ink(0.5), { n: 60 }), 6); });
    cloud(b, 0, 1.68, 0, 0.9, 0.75, 0x1d2a78);
  }
  return { water: [0, 1.0, 1.15] };
}, [3.4, 3.6], [0, 1.3, 0], { elev: 0.16 });
// 35쪽: 뜨거운 물에 세운 세 막대
const rodsHot = shot(p => {
  const line0 = 1.5, out = {};
  box(p, 7.0, 0.16, 2.2, metal(0xc4ccd4), 0, 0.08, 0, 0.05);
  for (const [w, d, x, z] of [[7.0, 0.07, 0, -1.07], [7.0, 0.07, 0, 1.07], [0.07, 2.2, -3.47, 0], [0.07, 2.2, 3.47, 0]]) { od(box(p, w, 1.75, d, tr(0xbfdbe6, 0.22), x, 1.03, z, 0.015), 10); od(box(p, w + 0.04, 0.06, d + 0.04, tr(0x86b7cc, 0.95), x, 1.92, z, 0.02), 11); }
  od(box(p, 6.86, line0 - 0.18, 2.06, tr(WARM, 0.38), 0, (line0 + 0.18) / 2 - 0.02, 0, 0.02), 7); steam(p, -3.0, 2.3, -0.6, 7, 0.8, 0xcdbfb0); steam(p, 3.0, 2.3, -0.6, 7, 0.8, 0xcdbfb0);
  [['A', -2.1, 3], ['B', 0, 8], ['C', 2.1, 5]].forEach(([k, x, n]) => {
    const h = n * 0.34, m = metal(0xb9c0ca, { roughness: 0.3 });
    cyl(p, 0.22, 0.22, 4.9, m, x, 2.6, 0, 32); cyl(p, 0.228, 0.228, h, matte(0xe0602a, { roughness: 0.55 }), x, line0 + h / 2, 0, 32); cyl(p, 0.235, 0.235, 0.05, matte(0x8a2f14), x, line0 + h, 0, 32); torus(p, 0.22, 0.025, m, x, 5.05, 0).rotation.x = H;
    out[k] = [x, 5.25, 0]; out[k + 'end'] = [x + 0.23, line0 + h, 0.1]; out[k + '0'] = [x + 0.23, line0, 0.1];
  });
  out.water = [3.45, 0.9, 1.1];
  return out;
}, [8.4, 6.0], [0, 2.55, 0], { elev: 0.09, px: 180 });
// 36쪽: 열화상 카메라로 본 컵
const thermalCups = shot(p => {
  const bg = hush(box(p, 10.4, 4.6, 0.1, flat(0x1f1747), 0, 1.6, -1.4, 0.02));
  const tableTop = box(p, 10.4, 0.5, 2.6, matte(0xffffff), 0, -0.25, -0.1, 0.03); paintHeat(tableTop, v => 0.16 + 0.04 * L.fbm(v.x * 2, v.z * 2));
  const out = {};
  [['a', -3.0, 0.57], ['b', 0, 0.34], ['c', 3.0, 0.97]].forEach(([k, x, t]) => {
    const t1 = v => t - 0.1 * L.ss(0.9, 0.05, v.y) + 0.035 * L.fbm(v.x * 3, v.y * 3);
    paintHeat(lathe(p, [[0, 0.02], [0.72, 0.02], [0.82, 0.14], [1.0, 1.9], [1.03, 2.0], [0.93, 2.02], [0.88, 1.9], [0.72, 0.2], [0, 0.18]], matte(0xffffff, { side: DS }), x, 0, 0), t1);
    paintHeat(tube(p, [[x + 0.9, 1.6, 0], [x + 1.4, 1.65, 0], [x + 1.45, 1.0, 0], [x + 1.15, 0.65, 0], [x + 0.83, 0.6, 0]], 0.14, matte(0xffffff), { n: 60 }), v => t - 0.14);
    paintHeat(cyl(p, 0.9, 0.9, 0.04, matte(0xffffff), x, 1.7, 0, 48), v => Math.min(1, t + 0.05));
    out[k] = [x, 2.55, 0];
  });
  return out;
}, [9.6, 4.2], [0, 1.45, 0], { elev: 0.24, px: 150, ground: 0, bleed: true });

export const SCENES = {
  'conv': conv,
  'cond-rod': condRod,
  'relay-pass': relay('pass'),
  'relay-carry': relay('carry'),
  'relay-throw': relay('throw'),
  'soup-spoon': bowlSoup,
  'boil-water': boilPot,
  'fire-hand': fireHand,
  'matches': matches,
  'spoons-heat': spoons,
  'rad-none': radiant('none'),
  'rad-foil': radiant('foil'),
  'rad-glass': radiant('glass'),
  'cross-plate': crossPlate,
  'fridge-top': fridgeCut(true),
  'fridge-bottom': fridgeCut(false),
  'sand-lamp': sandLamp,
  'sand-lamp-before': sandLampOf([20, 20]),
  'thermo-hot': one(p => {
    const b = beaker(p, 0, 0, 0, { r: 1.25, h: 2.2 }); pool(b, 1.2, 0.07, 1.6, { color: 0x8fcbe8, top: 0xdff2fa, opacity: 0.42 });
    const t = thermo(p, 0.15, 0.3, 0.2, { val: 62, min: 0, max: 80, L: 3.9, board: false, r: 0.13 }); ticks(t, 80, 0.18); vivid(t.g);
    steam(p, -0.5, 2.3, -0.4, 7, 0.7, 0xc4d3da);
    return { bulb: [0.15, 0.55, 0.3], column: [0.15, t.Y(50) + 0.3, 0.3], scale: [0.4, t.Y(68) + 0.3, 0.2], water: [-0.7, 0.9, 1.1] };
  }, { elev: 0.1, view: [6.4, 6.0], look: [0, 2.55, 0], frame: true, ground: 0, px: 200 }),
  'bm-flat': bm({}),
  'bm-hot': bm({ k: -0.24, heat: true }),
  'bm-cold': bm({ k: 0.22, ice: true }),
  'bm-up': bm({ k: 0.24 }),
  'bm-down': bm({ k: -0.24 }),
  'bm-long': bm({ len: 4.3 }),
  'bm-wave': bm({ wave: 0.45 }),
  'bm-ab': bm({ k: 0.26, top: MA, bottom: MC, heat: true }),
  'bm-ab0': bm({ top: MA, bottom: MB }),
  'bm-abh': bm({ k: -0.26, top: MA, bottom: MB, heat: true }),
  'bm-bc0': bm({ top: MB, bottom: MC }),
  'bm-bch': bm({ k: -0.26, top: MB, bottom: MC, heat: true }),
  'bm-iron': bm({ k: 0.24, top: MA, bottom: MC, contact: -1 }),
  'tubes-type': tubes([44, 62, 30]),
  'tubes-drill': tubes([30, 46, 62]),
  'ink-1': inkShot(0),
  'ink-2': inkShot(1),
  'ink-3': inkShot(2),
  'rods-hot': rodsHot,
  'thermal-cups': thermalCups,
  'l1Melon': one(melon, { elev: 0.5, turn: -0.1, view: [9.406, 6.150], look: [0.014, 0.250, -0.136], frame: true, px: 180 }),
  'l1Thermo': one(thermoPair, { elev: 0.04, view: [6.306, 2.496], look: [0.000, 1.400, 0.000], frame: true, ground: 0, px: 230 }),
  'i1Tank': one(i1, { elev: 0.34, turn: -0.08, view: [8.661, 4.619], look: [0.722, 0.797, -0.225], frame: true, px: 180 }),
  'i2Rods': one(i2, { elev: 0.16, view: [9.171, 6.349], look: [0.797, 2.367, -0.382], frame: true, px: 170 }),
  'i3Heat': one(i3, { elev: 0.28, view: [9.672, 7.068], look: [1.450, 2.009, -0.578], frame: true, px: 180 }),
  'l2Pan': one(l2pan, { elev: 0.42, turn: -0.1, view: [7.285, 4.128], look: [1.110, 1.095, -0.380], frame: true }),
  'l2Fire': one(fireplace, { elev: 0.14, view: [10.400, 6.356], look: [0.000, 2.153, -0.303], frame: true, px: 170, ground: 0 }),
  'l2Flask': one(flaskCut, { elev: 0.06, view: [5.2, 5.9], look: [0, 2.63, -0.15], frame: true, ground: 0 }),
  'l2Wall': one(wallClose, { elev: 0.24, turn: 0.55, view: [8.728, 5.819], look: [0.453, 1.970, -0.843], frame: true }),
  'coast-day': coast(false),
  'l3Pots': one(pots, { elev: 0.44, view: [8.539, 5.912], look: [0.506, 1.364, -0.642], frame: true, px: 180 }),
  'l3Pack': one(pack, { elev: 0.34, turn: -0.08, view: [6.521, 4.515], look: [0.363, 1.728, -0.584], frame: true }),
  'l3Rail': one(p => { const o = railScene(p, 0.45); return { gap: o.gap, gapL: o.gapL, gapR: o.gapR, sleeper: o.sleeper }; }, { elev: 0.55, turn: -0.35, view: [9.4, 6.5], look: [0, 0.3, 0], px: 200, frame: true }),
  'l3Bridge': one(p => jointScene(p, 0.4), { elev: 0.7, turn: -0.25, view: [10.2, 7.05], look: [0, 0.4, 0], px: 200 }),
  'l3Lid': one(lidPour, { elev: 0.16, view: [7.547, 6.518], look: [1.376, 2.774, -0.448], frame: true, px: 210 }),
  'steamTower': { bleed: true, elev: 0.2, turn: -0.3, px: 150, view: [12.34, 9.6], look: [0, 3.75, 0], ground: 0, build: tower },
  'open': { bleed: true, elev: 0.2, turn: -0.06, px: 150, view: [14, 7.6], look: [-0.4, 1.9, 0], ground: 0, build: opener },
  'cups': one(p => { const out = {}; for (const [s, c, k, v] of [[-1, COLD, 'cold', 10], [1, WARM, 'hot', 70]]) { const b = beaker(p, s * 1.6, 0, 0, { r: 0.9, h: 1.9, marks: false, spout: false }); pool(b, 0.85, 0.08, 1.35, { color: c, top: s < 0 ? 0xdff2fa : 0xf6d9b6, opacity: 0.55 }); if (s < 0) { ice(b, -0.35, 1.32, 0.15, 0.52, { rot: [0.1, 0.5, 0] }); ice(b, -0.1, 1.3, -0.35, 0.48, { rot: [0, 1.1, 0.1] }); dew(b, 0.91, 0.2, 1.3, 26, 0.045); } else steam(b, -0.25, 1.95, 0, 11, 0.9, 0xcdbfb0); const t = probe(p, s * 1.6 + 0.35, 0.14, 0.2, v); out[k] = [s * 1.6, 0.6, 0.95]; out[k + 'Top'] = t.top; out[k + 'T'] = [s * 1.6 + 0.35, 3.6, 0.2]; } return out; }, { elev: 0.18, view: [6.8, 5.6], look: [0, 2.0, 0] }),
  'equil-1': equil(60, 10),
  'equil-2': equil(34, 16),
  'equil-3': equil(21, 21),
  'tc-rods': one(tcRods, { elev: 0.95, turn: 0, view: [8.4, 5.4], look: [0, 0.6, 0] }),
  'room-cool': roomShot('cool'),
  'room-heat': roomShot('heat'),
  'room-none': roomShot('none'),
  'campfire-pot': one(p => { box(p, 6.4, 0.2, 3.6, matte(0xc9ae82), 0.3, -0.1, 0, 0.08); campfire(p, -0.7, 0, 0, 1.1); tripodPot(p, -0.7, 0, 0, 1.0); line(p, [-0.2, 2.1, 0.3], [1.0, 2.35, 0.6], metal(0x9aa3ad), 0.055); cyl(p, 0.09, 0.09, 0.6, matte(0x8a5a35), 1.2, 2.4, 0.65).rotation.z = H + 0.18; return { ladle: [1.0, 2.35, 0.65], pot: [-0.7, 1.75, 0.75], soup: [-0.7, 2.1, 0.5], fire: [-0.7, 0.8, 1.0] }; }, { elev: 0.16, view: [7, 5.6], look: [0.2, 1.9, 0] }),
  'thermos-out': one(thermosOut, { elev: 0.16, view: [6, 6.4], look: [0, 2.4, 0] }),
  'window2': one(p => K.doubleWindow(p, 0, 0, 0), { elev: 0.2, turn: -0.5, view: [4, 4.8], look: [0, 2.0, 0] }),
  'house': one(houseCut, { elev: 0.1, turn: 0, view: [11, 7.4], look: [0, 2.8, 0], px: 170, ground: 0 }),
  'sh-mass': one(shMass, { elev: 0.3, view: [9, 4.8], look: [0, 1.4, 0], px: 180 }),
  'coast-night': coast(true),
  'ball-pass': ringShot('pass'),
  'ball-heat': ringShot('heat'),
  'ball-stuck': ringShot('stuck'),
  'bimetal': strip('room'),
  'bimetal-hot': strip('hot'),
  'bimetal-cold': strip('cold'),
  'stat-on': stat(true),
  'stat-off': stat(false),
  'rail-summer': one(p => railScene(p, 0.1), { elev: 0.62, turn: -0.28, view: [9.4, 5.8], look: [0, 0.4, 0], px: 170 }),
  'joint-summer': one(p => jointScene(p, 0.12), { elev: 0.75, turn: -0.2, view: [9, 6.4], look: [0, 0.3, 0], px: 170 }),
  'bridge': one(p => { box(p, 12, 0.3, 3, matte(0x4f9fc4, { roughness: 0.3 }), 0, -0.15, 0, 0.06); return bridge(p, 0, 0, 0, 1.0, { spans: 4, L: 2.6 }); }, { elev: 0.2, turn: -0.22, view: [12.6, 4.6], look: [0, 1.1, 0], px: 150 }),
  'wire-summer': wireShot(true),
  'wire-winter': wireShot(false),
  'gaspipe': one(gasPipe, { elev: 0.68, turn: -0.18, view: [12, 4.8], look: [0, 0.5, 0], px: 160 }),
  'liq-before': liquids(false),
  'liq-after': liquids(true),
  'bottle': one(bottleGap, { elev: 0.14, view: [6, 6.2], look: [0, 2.4, 0] }),
};
