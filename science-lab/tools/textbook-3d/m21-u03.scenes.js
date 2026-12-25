// 중등 2-1 3단원 「빛과 파동」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 광선·화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import * as M from './parts-m21-u03.js';
import { mic } from './parts-s62-u04.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, glass, mesh, lathe } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [11, 8], look: [0, 1.2, 0], ground: 0.2, ...o, build });

// ── 거울·렌즈: 물체가 가까울 때와 멀 때. u는 초점 거리의 배수
const AX = 2.05, R = 1.62, OX = 1.4;
const curved = (kind, u, lens) => p => {
  const gather = kind === 'gather', m = kind === 'plane' ? 1 : M.mag(kind, u, 1), z = (u < 1 ? 0.7 : 3.1) * (lens ? -1 : 1), DX = lens ? -2.6 : -1.75;
  M.bench(p, DX, lens ? -3.8 : -0.2, lens ? 0.3 : 3.9);
  const d = M.dollOn(p, DX, AX, z, lens ? 0.12 : PI - 0.5);
  M.ringStand(p, OX, AX, 0, R, { mirror: !lens });
  const bulge = lens || kind === 'plane' ? 0 : gather ? -0.22 : 0.22;
  const o = M.optic(p, M.face(R, bulge), vs => {
    M.backdrop(vs, lens ? '#eef7fa' : '#dfe9ee', lens ? '#cfe1e6' : '#8c9aa4');
    if (!lens) { const room = grp(vs, OX, AX, -3); const k = gather || kind === 'plane' ? 1 : abs(m) * 0.9 + 0.18; room.scale.setScalar(k); box(room, 9, 0.12, 0.2, matte(0xb9a48a), 0, -2.3, 0, 0.02); for (const s of [-1, 1]) { box(room, 1.3, 1.7, 0.1, matte(0xf4f8fa), s * 2.3, 0.5, -0.1, 0.05); box(room, 0.08, 1.7, 0.14, matte(0x9a7b58), s * 2.3, 0.5, 0, 0.02); box(room, 1.3, 0.08, 0.14, matte(0x9a7b58), s * 2.3, 0.5, 0, 0.02); } }
    M.image(vs, OX, AX, m, { turn: lens ? 0.12 : PI - 0.5, mirror: !lens });
  }, { tint: lens ? [0.97, 1.0, 1.0] : [0.93, 0.95, 0.97], lift: lens ? 0.012 : 0 }); o.position.set(OX, AX, lens ? 0 : 0.0);
  M.glare(p, R, OX, AX, lens ? 0.05 : 0.26, lens ? 0.4 : 0.22);
  return { doll: [DX, AX, z], dollTop: [DX, AX + 0.8, z], optic: [OX, AX, 0], rimTop: [OX, AX + R + 0.14, 0], rimBottom: [OX, AX - R - 0.14, 0], rimRight: [OX + R + 0.14, AX, 0], image: [OX, AX, 0.1], foot: [OX, 0, 0.8] };
};
const optView = { elev: 0.22, turn: 0.4, view: [10.4, 7.6], look: [-0.3, 1.9, 0], px: 170 };

// ── 평면거울
const mirrorWorld = p => { const d = M.dollOn(p, -0.45, 1.75, 1.45, PI - 0.45); M.tabletop(p, 4.4, 2.9, 0.02); return d; };
const mirrorDoll = p => {
  mirrorWorld(p); M.planeMirrorFrame(p, 3.5, 3.0, 0.3);
  const geo = new THREE.PlaneGeometry(3.5, 3.0);
  const o = M.optic(p, geo, vs => { M.backdrop(vs, '#dfe9ee', '#b9c6cc'); const g = grp(vs); g.scale.z = -1; mirrorWorld(g); }, { tint: [0.93, 0.95, 0.96] }); o.position.set(0, 1.8, 0.012);
  M.glare(p, 1.5, 0, 1.8, 0.03, 0.2);
  return { doll: [-0.45, 1.75, 1.45], image: [-0.45, 1.75, -1.45], mirrorTop: [0, 3.46, 0], mirrorRight: [1.91, 1.8, 0], mirrorFoot: [1.6, 0.14, 0.4] };
};
const mirrorSide = withImage => p => {
  box(p, 7.2, 0.16, 1.9, matte(0xdca96a), 0, -0.08, 0, 0.03);
  const u = 1.9, put = x => { const g = grp(p, x, 0, 0); return M.dollOn(g, 0, 1.75, 0, x < 0 ? H - 0.35 : -H + 0.35); };
  put(-u);
  if (withImage) { const g = grp(p); g.scale.x = -1; M.ghost(M.dollOn(grp(g, -u, 0, 0), 0, 1.75, 0, H - 0.35), 0.33); }
  box(p, 0.09, 3.3, 1.5, matte(0x6f4a2a), 0.05, 1.65, 0, 0.02); box(p, 0.02, 3.2, 1.42, metal(0xdfe7ee, { roughness: 0.08 }), -0.005, 1.66, 0, 0.004);
  box(p, 0.7, 0.12, 1.6, matte(0xa8723f), 0.05, 0.06, 0, 0.04);
  return { doll: [-u, 1.75, 0], dollTop: [-u, 2.45, 0.2], dollFoot: [-u, 1.04, 0], image: [u, 1.75, 0], imageTop: [u, 2.45, 0.2], imageFoot: [u, 1.04, 0], mirrorTop: [0, 3.3, 0], mirrorBottom: [0, 0.1, 0], mirrorMid: [0, 1.75, 0] };
};
const mirrorPair = p => {
  M.mirrorStrip(p, -2.0, 0, true); M.mirrorStrip(p, 2.0, 0, false);
  return { convex: [-2.0, 1.0, -1.8], concave: [2.0, 1.0, -1.8], convexFace: [-1.6, 0.96, 0], concaveFace: [1.65, 0.96, 0], convexEnd: [-2.3, 0.96, 1.8], concaveEnd: [2.3, 0.96, 1.8] };
};
const lensPair = p => {
  M.lensBlock(p, -1.3, 0, true); M.lensBlock(p, 1.3, 0, false);
  return { convex: [-1.3, 0.42, -1.9], concave: [1.3, 0.42, -1.9], convexMid: [-1.3, 0.42, 0], concaveMid: [1.3, 0.42, 0], convexEdge: [-1.3, 0.42, 1.8], concaveEdge: [1.3, 0.42, 1.8] };
};

// ── 굴절: 빨대와 동전
const table = (p, w = 6.4, d = 3.4, c = 0xdca96a) => box(p, w, 0.22, d, matte(c, { roughness: 0.6 }), 0, -0.11, 0, 0.05);
const strawShot = water => p => { table(p, 5.6, 4.6); return M.bowlStraw(p, { water, elev: 0.62 }); };
const coinShot = water => p => {
  table(p, 5.6, 4.4); const o = M.coinBowl(p, 0, 0, { water, elev: 0.7 });
  if (!water) M.pitcher(p, 2.45, 0, -0.9, { level: 0.95 });
  return { ...o, rimFront: [0, 2.04, 1.66], rimBack: [0, 2.04, -1.66] };
};

// ── 반사와 굴절 실험: 광선은 교재에서 얹는다
const laserMirror = p => {
  box(p, 6.6, 0.18, 4.6, matte(0xdca96a, { roughness: 0.6 }), 0, -0.09, 0.2, 0.05);
  const R = 2.3, z0 = -0.9, th = 40 * PI / 180, y = 0.012;
  const half = M.protractor(p, 0, y, z0, R); half.geometry.dispose(); half.geometry = new THREE.CircleGeometry(R, 128, PI, PI);
  const uv = half.geometry.attributes.uv; uv.needsUpdate = true;
  box(p, 5.0, 0.9, 0.08, matte(0x34475a), 0, 0.45, z0 - 0.09, 0.02); box(p, 4.9, 0.82, 0.03, paint(0xdcecf6, { metalness: 0.3, roughness: 0.08, emissive: 0x8ea6b8, emissiveIntensity: 0.55 }), 0, 0.45, z0 - 0.025, 0.004);
  for (const s of [-1, 1]) box(p, 0.4, 0.22, 0.5, matte(0xa8723f), s * 2.6, 0.11, z0 - 0.09, 0.04);
  const L = 2.55, tip = [-sin(th) * L, 0.2, z0 + cos(th) * L];
  M.laser(p, tip, [0, 0.2, z0], { len: 1.35 });
  for (const t of [0.35, 1.0]) box(p, 0.3, 0.1, 0.3, paint(0x3a4550), tip[0] - sin(th) * t, 0.05, tip[2] + cos(th) * t, 0.03);
  return { laser: tip, hit: [0, 0.2, z0], out: [sin(th) * L, 0.2, z0 + cos(th) * L], normal: [0, 0.2, z0 + 2.4], mirrorLeft: [-2.45, 0.9, z0], mirrorRight: [2.45, 0.9, z0] };
};
const laserTank = p => {
  table(p, 7.4, 2.8);
  const w = 5.2, h = 3.4, d = 1.5, lv = 1.8, hit = [0, lv, 0];
  M.waterBox(p, w, h, d, { level: lv, color: 0xaad8ea, o: 0.34 });
  const i = 45 * PI / 180, r = Math.asin(sin(i) / 1.333), L = 2.5, tip = [-sin(i) * L, lv + cos(i) * L, 0];
  M.laser(p, tip, hit, { len: 1.25 }); M.clampStand(p, -4.0, -0.4, [tip[0] - sin(i) * 0.62, tip[1] + cos(i) * 0.62, 0]);
  return { laser: tip, hit, reflect: [sin(i) * L, lv + cos(i) * L, 0], refract: [Math.tan(r) * (lv - 0.14), 0.14, 0], straight: [Math.tan(i) * (lv - 0.14), 0.14, 0], normalTop: [0, lv + 2.0, 0], normalBottom: [0, 0.14, 0], surfaceLeft: [-w / 2, lv, d / 2], surfaceRight: [w / 2, lv, d / 2] };
};
const fishTank = p => {
  table(p, 6.6, 2.8);
  const lv = 2.55, t = M.waterBox(p, 5.2, 3.0, 1.6, { level: lv, color: 0x8fcce8, o: 0.24 });
  M.gravel(p, 4.9, 1.3, 0.17); M.weed(p, 1.9, 0.18, -0.4, 1.7); M.weed(p, -2.1, 0.18, -0.3, 1.2);
  M.goldfish(p, 0.55, 0.85, 0.1, 1.15);
  return { fish: [0.55, 0.85, 0.3], surfaceLeft: [-2.6, lv, 0.8], surfaceRight: [2.6, lv, 0.8], eye: [-2.6, 4.3, 0.8] };
};

// ── 눈에 보이는 과정, 잠망경, 원 눈금판
const seeLamp = p => {
  const bulb = M.deskLamp(p, -2.6, -0.2, {});
  M.desk(p, -0.9, 0, 4.6, 2.2, 1.15);
  M.openBook(p, -0.25, 1.15, 0.1, { turn: 0.12 });
  M.chair(p, 2.75, 0, -H); A.child(p, 2.6, 0, { turn: -H, shirt: 0x2f7a56, hip: [0, 0.98, -0.1], chest: [0, 1.66, 0.05], head: [0, 2.3, 0.18], hands: [[-0.42, 1.24, 0.82], [0.42, 1.24, 0.82]], knees: [[-0.22, 0.9, 0.55], [0.22, 0.9, 0.55]], feet: [[-0.22, 0.08, 0.6], [0.22, 0.08, 0.6]], tilt: 0.18 });
  return { bulb, book: [-0.2, 1.3, 0.1], eye: [2.08, 2.28, 0.15], head: [2.42, 2.7, 0] };
};
const seeCandle = p => {
  M.desk(p, -0.9, 0, 4.2, 2.0, 1.15); const g = grp(p, -1.7, 1.15, 0); M.candle(g, 0, 0, 1.15);
  M.chair(p, 2.35, 0, -H); A.child(p, 2.2, 0, { turn: -H, shirt: 0xc98a2e, hair: 0x2a1f1a, hip: [0, 0.98, -0.1], chest: [0, 1.66, 0], head: [0, 2.28, 0.08], hands: [[-0.4, 1.22, 0.7], [0.4, 1.22, 0.7]], knees: [[-0.22, 0.9, 0.55], [0.22, 0.9, 0.55]], feet: [[-0.22, 0.08, 0.6], [0.22, 0.08, 0.6]] });
  return { flame: [-1.7, 2.53, 0], eye: [1.73, 2.26, 0.15] };
};
const periscopeShot = p => {
  box(p, 8.6, 0.2, 3.0, matte(0xcdbf9f, { roughness: 0.95 }), 0.1, -0.1, 0, 0.04);
  M.brickWall(p, -1.05, -0.1, { h: 4.0 });
  const o = M.periscope(p, 0.55, 0);
  A.child(p, 2.42, 0, { turn: -H, shirt: 0x2f6b4a, hip: [0, 0.82, -0.12], chest: [0, 1.4, 0.0], head: [0, 2.0, 0.14], hands: [[-0.34, 1.55, 1.2], [0.34, 1.3, 1.2]], knees: [[-0.24, 0.55, 0.3], [0.24, 0.5, 0.2]], feet: [[-0.24, 0.08, 0.1], [0.24, 0.08, -0.25]] });
  M.leafTree(p, -3.3, 0, -0.3, 1.8, 3);
  const b = grp(p, -2.95, 4.72, 0.7); b.scale.setScalar(1.0);
  M.ball(b, 0, 0, 0, 0.27, 0.22, 0.2, paint(0x3f78b8)); M.ball(b, 0.22, 0.17, 0, 0.16, 0.15, 0.15, paint(0x3f78b8)); M.ball(b, 0.04, -0.07, 0.07, 0.2, 0.14, 0.15, paint(0xf2a33c)); const bk = mesh(b, new THREE.ConeGeometry(0.06, 0.17, 16), paint(0xf0b429), 0.42, 0.15, 0); bk.rotation.z = -H; M.ball(b, 0.27, 0.21, 0.13, 0.03, 0.03, 0.02, paint(0x151515)); const tl = M.ball(b, -0.33, 0.06, 0, 0.2, 0.06, 0.1, paint(0x2f5f94)); tl.rotation.z = -0.4; M.ball(b, -0.03, 0.05, 0.18, 0.18, 0.1, 0.05, paint(0x2f5f94));
  return { ...o, bird: [-2.9, 4.77, 0.7], eye: [1.9, 1.98, 0.15], wall: [-1.05, 4.1, 0] };
};
const discLab = p => {
  const R = 2.5, cy = 3.05;
  box(p, 4.4, 0.22, 1.4, paint(0x3a4550), 0, 0.11, 0, 0.07); box(p, 0.5, 0.7, 0.2, paint(0x3a4550), 0, 0.5, -0.2, 0.04);
  const plate = cyl(p, R + 0.12, R + 0.12, 0.16, paint(0xe8edf0), 0, cy, -0.12, 128); plate.rotation.x = H;
  M.protractor(p, 0, cy, -0.03, R, { flat: false }); torus(p, R + 0.12, 0.07, metal(0xc3ccd4), 0, cy, -0.06);
  const r = 1.55, sh = []; for (let i = 0; i <= 64; i++) { const a = PI + PI * i / 64; sh.push([r * cos(a), r * sin(a)]); }
  const w = M.poly(p, sh, 0.42, glass(0x8fd0ea, 0.34), 0, cy, 0.26, 0.012); w.renderOrder = 3; w.userData.noShadow = true;
  tube(p, [...sh, sh[0]].map(v => [v[0], v[1] + cy, 0.48]), 0.022, glass(0x2f7f9f, 0.95), { curve: 'catmullrom', n: 500 });
  line(p, [-r, cy, 0.48], [r, cy, 0.48], glass(0x1f6f9f, 0.95), 0.028);
  const i = 45 * PI / 180, rr = Math.asin(sin(i) / 1.333), tip = [-sin(i) * R * 1.02, cy + cos(i) * R * 1.02, 0.14];
  M.laser(p, tip, [0, cy, 0.14], { len: 0.95 });
  return { laser: tip, center: [0, cy, 0.14], refract: [sin(rr) * R, cy - cos(rr) * R, 0.14], reflect: [sin(i) * R, cy + cos(i) * R, 0.14], straight: [sin(i) * R, cy - cos(i) * R, 0.14], top: [0, cy + R, 0.14], bottom: [0, cy - R, 0.14], water: [0.8, cy - 0.7, 0.5] };
};
const mirrorClock = p => {
  M.planeMirrorFrame(p, 3.0, 3.0, 0.4);
  const bg = M.canvasTex(8, 128, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#e4edf1'); q.addColorStop(1, '#b7c6cd'); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  mesh(p, new THREE.PlaneGeometry(3.0, 3.0), M.basic(0xffffff, { map: bg }), 0, 1.9, 0.0);
  const t = torus(p, 1.02, 0.07, paint(0x34566b), 0, 1.95, 0.05);
  M.quiet(mesh(p, new THREE.CircleGeometry(1.0, 96), M.basic(0xffffff, { map: M.clockTex(80, 240) }), 0, 1.95, 0.04));
  M.glare(p, 1.45, 0, 1.9, 0.14, 0.3);
  return { center: [0, 1.95, 0.05], top: [0, 3.4, 0] };
};

// ── 거울·렌즈 이용
const spoonShot = concave => p => { M.spoonImage(p, 0, 3.4, 0, concave); return { bowl: [0, 3.4, 0.4], handle: [0, 1.0, 0] }; };
const roadMirror = p => {
  box(p, 13, 0.24, 9, matte(0x9ab86a, { roughness: 0.95 }), 0, -0.14, -0.4, 0.05);
  box(p, 13, 0.06, 2.8, matte(0x6b7178, { roughness: 0.95 }), 0, 0, -1.8, 0.01); box(p, 2.8, 0.06, 4.5, matte(0x6b7178, { roughness: 0.95 }), 3.1, 0, 1.85, 0.01);
  for (let i = -6; i < 6; i++) if (i < 1 || i > 4) box(p, 0.55, 0.012, 0.1, matte(0xf4f1e4), i + 0.3, 0.038, -1.8, 0.003);
  for (let i = 0; i < 4; i++) box(p, 0.1, 0.012, 0.55, matte(0xf0c43c), 3.1, 0.038, 0.2 + i, 0.003);
  const g = grp(p, -1.6, 0, 1.6); box(g, 4.6, 1.9, 2.8, matte(0xf0dfbc), 0, 0.95, 0, 0.05); box(g, 4.9, 0.26, 3.1, matte(0xb4512e), 0, 2.03, 0, 0.08); for (const x of [-1.2, 0.6]) { box(g, 1.0, 0.8, 0.08, paint(0x7fb4d6, { roughness: 0.1 }), x, 1.05, 1.43, 0.03); box(g, 1.1, 0.1, 0.16, matte(0xffffff), x, 0.6, 1.46, 0.02); box(g, 0.06, 0.8, 0.1, matte(0xffffff), x, 1.05, 1.47, 0.01); }
  M.car(p, 1.15, 0.03, -1.8, { color: 0xd9493a, s: 0.95 }); M.car(p, 3.1, 0.03, 2.3, { color: 0x2f78c4, s: 0.95, yaw: H });
  M.leafTree(p, -5.3, 0, -3.9, 1.2, 5); M.leafTree(p, -5.4, 0, 1.2, 1.3, 8); M.bush(p, 5.6, 1.2, 1.1, 4);
  cyl(p, 0.09, 0.11, 2.6, metal(), 4.95, 1.3, -3.7); for (let i = 0; i < 4; i++) cyl(p, 0.11, 0.11, 0.16, paint(0xf08a1e), 4.95, 0.3 + i * 0.4, -3.7);
  M.convexMirror(p, 4.75, 3.45, -3.6, 1.4, { yaw: -0.12, pitch: 0.06, bend: 0.55 });
  return { mirror: [4.75, 3.45, -3.3], car: [1.15, 1.3, -1.8], hidden: [3.1, 1.6, 2.3] };
};
const shopMirror = p => {
  box(p, 9, 0.2, 5, matte(0xdcc9a5), 0, -0.1, 0.4, 0.03); box(p, 9, 5.2, 0.2, matte(0xf1ead9), 0, 2.6, -2.2, 0.02);
  const goods = [0xd9493a, 0x2f78c4, 0xf0b429, 0x3f9a5a, 0x9a62b8];
  for (const x of [-2.6, 0.2]) { for (const s of [-1, 1]) box(p, 0.12, 2.4, 0.9, matte(0x8d979f), x + s * 1.15, 1.2, -1.5, 0.02); for (let j = 0; j < 3; j++) { box(p, 2.4, 0.1, 0.95, matte(0xc7d0d6), x, 0.35 + j * 0.8, -1.5, 0.02); for (let i = 0; i < 6; i++) { const k = goods[(i + j * 2 + (x > 0 ? 1 : 0)) % 5], xx = x - 0.9 + i * 0.36; if (j === 1) { cyl(p, 0.14, 0.14, 0.42, paint(k), xx, 1.4 - 0.0 + 0.0 - 0.04, -1.3, 24); cyl(p, 0.1, 0.1, 0.05, metal(), xx, 1.6, -1.3, 24); } else box(p, 0.28, 0.5 - (i % 2) * 0.1, 0.3, paint(k), xx, 0.65 + j * 0.8 - (i % 2) * 0.05, -1.3, 0.03); } } }
  A.child(p, -1.0, 1.0, { turn: 0.6, shirt: 0x2f7a56 }); A.child(p, 2.0, 1.6, { turn: -0.9, shirt: 0xc98a2e, hair: 0x2a1f1a });
  line(p, [3.7, 4.6, -2.1], [3.25, 4.0, 0.65], metal(), 0.07);
  for (const [x, z] of [[-3.3, 1.7], [0.45, 2.3], [3.0, 2.2]]) { box(p, 1.6, 0.6, 0.9, matte(0xa8723f), x, 0.3, z, 0.05); for (let i = 0; i < 8; i++) M.ball(p, x - 0.55 + (i % 4) * 0.37, 0.76, z - 0.2 + Math.floor(i / 4) * 0.4, 0.17, 0.17, 0.17, paint(x < 0 ? 0xe8861f : 0xd9372f)); }
  M.convexMirror(p, 3.1, 3.7, 0.9, 1.25, { yaw: -0.35, pitch: 0.5, bend: 0.92, sky: 0xd9ceb6 });
  return { mirror: [3.1, 3.7, 1.2] };
};
const makeup = p => {
  table(p, 6.4, 3.0, 0xd9a766);
  M.ringStand(p, 0.4, 2.3, 0, 1.55, { mirror: true });
  const o = M.optic(p, M.face(1.55, -0.22), vs => { M.backdrop(vs, '#f4ece2', '#cdb9a6'); M.image(vs, 0.4, 2.3 - 0.55, 2.1); }, { tint: [0.96, 0.96, 0.95] }); o.position.set(0.4, 2.3, 0); M.glare(p, 1.55, 0.4, 2.3, 0.05);
  for (const [x, z, c, h] of [[-2.2, 0.4, 0xd9697a, 0.9], [-1.75, 0.8, 0x3f9a8a, 0.55], [2.5, 0.6, 0x9a62b8, 0.7]]) { lathe(p, [[0, 0], [0.22, 0], [0.26, 0.06], [0.26, h], [0.12, h + 0.1], [0.1, h + 0.14], [0, h + 0.14]], paint(c), x, 0, z); cyl(p, 0.13, 0.13, 0.22, metal(0xc9a24a), x, h + 0.24, z); }
  line(p, [1.4, 0.07, 1.1], [2.7, 0.07, 1.25], matte(0x8a5a33), 0.06); cyl(p, 0.09, 0.09, 0.24, metal(), 1.35, 0.08, 1.095).rotation.z = H + 0.11; M.ball(p, 1.08, 0.1, 1.07, 0.22, 0.09, 0.1, matte(0x4a2f22));
  return { mirror: [0.4, 2.3, 0.1] };
};
const flashlight = p => M.flashlightCut(p, 0, 1.6, 0);
const magnify = p => M.magnifier(p);
const glassNear = p => M.eyeglasses(p, true), glassFar = p => M.eyeglasses(p, false);

// ── 빛의 합성과 물체의 색
const rgbTorch = p => {
  box(p, 8.2, 0.2, 7.4, matte(0x22262d, { roughness: 0.95 }), 0, -0.11, 0, 0.08);
  const at = M.mixBoard(p, 0.3);
  M.torch(p, [0, 2.1, -3.0], [0, 0, -0.6], 0xff2a1a); M.torch(p, [-3.3, 2.1, 1.7], [-0.8, 0, 0.8], 0x20e040); M.torch(p, [3.3, 2.1, 1.7], [0.8, 0, 0.8], 0x2a58ff);
  for (const [x, z] of [[0, -3.0], [-3.3, 1.7], [3.3, 1.7]]) { const k = x === 0 ? [0, -3.5] : [x * 1.08, z + 0.2]; cyl(p, 0.06, 0.06, 2.4, metal(), k[0], 1.2, k[1]); cyl(p, 0.36, 0.4, 0.12, paint(0x555c66), k[0], 0.06, k[1]); }
  return { ...at, torchRed: [0, 2.1, -3.0], torchGreen: [-3.3, 2.1, 1.7], torchBlue: [3.3, 2.1, 1.7] };
};
const lit = hex => p => {
  M.tintLights(p, hex);
  box(p, 7.6, 0.2, 3.0, matte(0xb9bcc0), 0, -0.1, 0, 0.05);
  box(p, 7.6, 3.0, 0.14, M.basic(0x1b1f26), 0, 1.5, -1.55, 0.03);
  M.apple2(p, -2.75, 0, 0.1, 1.35); M.leaf(p, -1.1, 0.72, 0.1, 0.95).rotation.z = 0.5; box(p, 0.5, 0.2, 0.4, matte(0x6f6f6f), -1.45, 0.1, 0.0, 0.03);
  M.banana(p, 0.65, 0, 0.0, 0.95); M.ball(p, 2.15, 0.5, 0.2, 0.5, 0.5, 0.5, paint(0x0038e0)); M.cup(p, 3.15, 0.0);
  return { apple: [-2.75, 1.0, 0.1], leaf: [-1.0, 0.8, 0.2], banana: [0.65, 0.45, 0.3], ball: [2.15, 0.55, 0.7], cup: [3.15, 0.55, 0.4] };
};
const monitorShot = p => M.monitor(p);
const pixels = p => M.pixelBoard(p);

// ── 파동과 소리
const ripple = p => M.rippleTank(p);
const slinkyShot = p => { box(p, 8.4, 0.2, 3.4, matte(0xdca96a, { roughness: 0.6 }), 0, -0.1, 0, 0.05); return M.slinky(p); };
const ropeWave = p => {
  box(p, 11, 0.22, 3.2, matte(0xcdbf9f), 0, -0.11, 0, 0.05);
  const x0 = -3.3, x1 = 4.25, y = x => 1.75 + 0.62 * sin((x - x0) * 2 * PI / 3.2) * Math.min(1, (x1 - x) / 0.8);
  const pts = Array.from({ length: 90 }, (_, i) => { const x = x0 + (x1 - x0) * i / 89; return [x, y(x), 0.55]; }); tube(p, pts, 0.075, matte(0xd9493a), { n: 300 });
  const mx = x0 + 3.2 * 1.25; torus(p, 0.11, 0.05, paint(0xf0c43c), mx, y(mx), 0.55).rotation.y = H;
  A.child(p, -4.25, 0, { turn: H, shirt: 0x2f7a56, hands: [[-0.55, y(x0), 0.95], [0.3, 1.2, 0.3]] });
  box(p, 0.3, 2.6, 0.3, matte(0xa8723f), 4.4, 1.3, 0.55, 0.05); box(p, 1.0, 0.18, 1.0, matte(0xa8723f), 4.4, 0.09, 0.55, 0.05); torus(p, 0.17, 0.05, metal(), 4.25, y(x1), 0.55).rotation.y = H;
  return { hand: [x0, y(x0), 0.55], ribbon: [mx, y(mx), 0.55], end: [x1, y(x1), 0.55], crest: [x0 + 0.8, y(x0 + 0.8), 0.55], trough: [x0 + 2.4, y(x0 + 2.4), 0.55] };
};
const forkWater2 = p => {
  table(p, 5.6, 3.6); const lv = 1.45, R = 1.7, ang = 2.3; M.tumbler(p, -0.3, 0, R, 1.75, { hw: lv });
  const tip = [0.15, lv - 0.06, 0], g = grp(p, tip[0] + 3.0 * 0.95 * sin(ang), tip[1] - 3.0 * 0.95 * cos(ang), 0); g.rotation.z = ang; M.fork(g, 0, 0, 0, { s: 0.95 });
  const sur = grp(p, -0.3, 0, 0); M.rippleWater(sur, R - 0.02, lv, tip[0] + 0.3, 0);
  M.splash(p, tip[0], lv, 0);
  return { splash: [tip[0] - 0.3, lv + 0.5, 0], fork: [tip[0] + 1.4, tip[1] + 1.25, 0], water: [-1.5, lv, 0.5] };
};
const forkBox = p => {
  table(p, 6.6, 3.0);
  const w = matte(0xd9a766); box(p, 2.9, 0.12, 1.2, w, -0.6, 1.16, 0, 0.03); box(p, 2.9, 0.12, 1.2, w, -0.6, 0.22, 0, 0.03); for (const s of [-1, 1]) box(p, 2.9, 0.84, 0.1, w, -0.6, 0.69, s * 0.55, 0.02); box(p, 0.1, 0.84, 1.1, w, -2.0, 0.69, 0, 0.02); box(p, 0.04, 0.82, 1.0, matte(0x3a2718), 0.6, 0.69, 0, 0.005); for (const x of [-1.6, 0.4]) box(p, 0.3, 0.16, 1.1, matte(0x2b2f36), x, 0.08, 0, 0.04);
  M.fork(p, -0.6, 1.2, 0, { s: 0.92 });
  M.mallet(p, 1.15, 3.4, 0.15, -1.15);
  return { fork: [-0.6, 3.9, 0], box: [-0.6, 0.7, 0.6], mallet: [1.15, 3.4, 0.15] };
};
const drumShot = p => {
  table(p, 6.4, 3.6); M.drum(p, -0.2, 0, 0, { rice: 70, hop: 0.75 });
  M.drumstick(p, [3.0, 3.5, 0.5], [0.95, 2.05, 0.4]);
  return { skin: [-0.2, 1.33, 0], rice: [-0.4, 1.8, 0.2], stick: [1.9, 2.7, 0.45] };
};
const speaker = p => M.speakerCut(p, 0.1, 2.5, 0);
const guitarShot = p => { M.guitar(p, 0, 0.05, 0, { s: 1 }); box(p, 1.8, 0.1, 0.9, matte(0xa8723f), 0, -0.02, 0, 0.03); return { body: [0, 0.9, 0.4], hole: [0, 1.77, 0.4], strings: [0, 2.9, 0.45], head: [0, 5.2, 0.2] }; };
const recorder = p => { box(p, 7, 0.14, 1.8, matte(0x3f6f5a, { roughness: 0.95 }), -0.1, -0.07, 0, 0.04); return M.recorder(p, 0, 0.42, 0); };
const earShot = p => M.ear(p);
const stringPhone = p => {
  box(p, 11.4, 0.22, 3.0, matte(0x9ab86a), 0, -0.11, 0, 0.05);
  A.child(p, -4.3, 0, { turn: H, shirt: 0x2f7a56, hands: [[-0.28, 1.98, 0.62], [0.28, 1.9, 0.6]] });
  A.child(p, 4.3, 0, { turn: -H, shirt: 0xc98a2e, hair: 0x2a1f1a, hands: [[-0.28, 1.9, 0.6], [0.28, 1.98, 0.62]] });
  M.paperCup(p, [-3.2, 2.1, 0], [-3.9, 2.12, 0]); M.paperCup(p, [3.2, 2.1, 0], [3.9, 2.12, 0]);
  line(p, [-3.2, 2.1, 0], [3.2, 2.1, 0], matte(0xc9452f), 0.022);
  M.leafTree(p, -1.7, 0, -1.2, 0.8, 4); M.bush(p, 1.6, -1.0, 0.9, 9); M.bush(p, -3.0, -1.1, 0.8, 2);
  return { speakerMouth: [-3.85, 2.15, 0.2], listenerEar: [3.9, 2.15, 0.2], string: [0, 2.1, 0] };
};
const bellShot = pump => p => { M.bellJar(p, { pump }); return { bell: [0, 2.4, 0.3], jar: [-1.55, 2.2, 0], plate: [-1.8, 0.45, 0], ...(pump ? { pump: [3.9, 1.3, 0.8], hose: [2.9, 0.4, 0.8] } : {}) }; };
const micTablet = p => {
  table(p, 7.4, 3.4);
  M.fork(p, -2.6, 0.9, 0, { s: 0.75 }); box(p, 1.1, 0.14, 0.9, matte(0x2b2f36), -2.6, 0.07, 0, 0.04); cyl(p, 0.14, 0.18, 0.74, matte(0xa8723f), -2.6, 0.5, 0);
  mic(p, -0.9, 0.2, 2.1);
  const g = grp(p, 1.8, 0, 0); g.rotation.y = -0.16; const t = grp(g, 0, 1.3, 0); t.rotation.x = -0.22;
  box(t, 3.1, 2.15, 0.12, paint(0x2b3138), 0, 0, 0, 0.09);
  const tex = M.canvasTex(1024, 704, (c, w, h) => { c.fillStyle = '#0f1a20'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2b4a52'; c.lineWidth = 3; for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.strokeStyle = '#5f8a90'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke(); });
  const scr = mesh(t, new THREE.PlaneGeometry(2.85, 1.92), M.basic(0xffffff, { map: tex }), 0, 0, 0.065); scr.userData.noShadow = true;
  M.ball(t, 0, -1.01, 0.07, 0.04, 0.04, 0.01, metal());
  line(g, [0, 0.05, -1.0], [0, 1.4, -0.2], metal(), 0.06); box(g, 1.6, 0.08, 0.5, matte(0x2b2f36), 0, 0.04, -0.9, 0.03);
  p.updateMatrixWorld(true);
  const q = (x, y) => scr.localToWorld(new THREE.Vector3(x, y, 0)).toArray();
  return { fork: [-2.6, 2.6, 0], mic: [-0.9, 2.1, 0.3], screenTL: q(-1.425, 0.96), screenTR: q(1.425, 0.96), screenBL: q(-1.425, -0.96), screenBR: q(1.425, -0.96) };
};
const rulerDesk = p => {
  M.desk(p, -0.9, 0, 3.6, 2.0, 2.1);
  const y = 2.14, edge = 0.9, tip = 3.6;
  const curve = dy => Array.from({ length: 24 }, (_, i) => { const x = -0.9 + (tip + 0.9) * i / 23, u = Math.max(0, (x - edge) / (tip - edge)); return [x, y + dy * u * u, 0.2]; });
  const blade = (dy, o) => {
    const pts = curve(dy), out = [...pts.map(v => [v[0], v[1] + 0.07]), ...pts.slice().reverse().map(v => [v[0], v[1] - 0.07])];
    const mat = paint(0xd98a12, o < 1 ? { transparent: true, opacity: o, depthWrite: false, roughness: 0.5, clearcoat: 0 } : { roughness: 0.45, clearcoat: 0.2 });
    M.poly(p, out, 0.6, mat, 0, 0, 0.2, 0.01);
    if (o === 1) pts.forEach((v, i) => line(p, [v[0], v[1] + 0.085, 0.51], [v[0], v[1] + 0.085, i % 5 ? 0.34 : 0.24], matte(0x4a2f08), 0.012));
  };
  blade(0, 1); blade(0.7, 0.5); blade(-0.7, 0.5);
  box(p, 0.9, 0.5, 0.9, matte(0x2f6b4a), -0.2, y + 0.29, 0.2, 0.08); box(p, 0.7, 0.14, 0.7, matte(0xe8dfc8), -0.2, y + 0.6, 0.2, 0.03);
  return { tip: [tip, y, 0.2], up: [tip, y + 0.7, 0.2], down: [tip, y - 0.7, 0.2], edge: [edge, y, 0.5] };
};

// ── 여는 그림: 해 질 녘 호숫가 음악회
const band = p => {
  M.stage(p, {});
  const Y = 0.61;
  const g1 = grp(p, -1.9, Y, 0.55); A.child(g1, 0, 0, { turn: 0.25, shirt: 0xd9493a, hands: [[-0.42, 1.12, 0.62], [0.55, 1.45, 0.55]] }); const gt = M.guitar(g1, 0.02, 0.62, 0.5, { s: 0.34, roll: -1.0 }); gt.position.set(-0.28, 0.9, 0.48);
  const d = grp(p, 2.1, Y, -0.1); A.child(d, 0, -0.55, { turn: 0, shirt: 0x2f78c4, hair: 0x2a1f1a, hands: [[-0.55, 1.65, 0.55], [0.55, 1.6, 0.55]] });
  M.drum(d, 0, 0.0, 0.55, { R: 0.62, h: 0.7 }); M.drum(d, -0.98, 0.45, 0.35, { R: 0.34, h: 0.4, color: 0x2f6b8a }); M.drum(d, 0.98, 0.45, 0.35, { R: 0.34, h: 0.4, color: 0x2f6b8a }); for (const x of [-0.98, 0.98]) cyl(d, 0.04, 0.04, 0.45, metal(), x, 0.22, 0.35);
  M.drumstick(d, [-0.55, 1.65, 0.55], [-0.2, 0.95, 0.65]); M.drumstick(d, [0.55, 1.6, 0.55], [0.85, 1.05, 0.5]);
  cyl(d, 0.04, 0.04, 1.6, metal(), 1.5, 0.8, 0.1); lathe(d, [[0, 0.1], [0.18, 0.08], [0.55, 0], [0.54, -0.02], [0.17, 0.04], [0, 0.06]], metal(0xd9b25a), 1.5, 1.55, 0.1);
  const v = grp(p, 0.25, Y, 0.75); A.child(v, 0, 0, { turn: -0.05, shirt: 0xf0b429, hair: 0x4a2f22, hands: [[-0.5, 1.9, 0.2], [0.08, 1.72, 0.55]] }); mic(v, 0.12, 0.62, 1.85);
};
const openScene = p => {
  const scene = p.parent; scene.background = M.sunsetSky();
  M.ridge(p, -9, 2.9, 0x6d5a8c, 1.3, -0.2); M.ridge(p, -7.6, 1.9, 0x4a476f, 4.1, -0.2);
  // 뒤 물가와 숲
  box(p, 26, 0.5, 4.2, matte(0x3f5a3c, { roughness: 0.95 }), 0, -0.17, -3.4, 0.06);
  for (let i = 0; i < 22; i++) { const x = -10.6 + i * 1.0 + 0.4 * M.rnd(i); if (Math.abs(x) < 5.3) continue; (i % 3 ? M.pine : M.leafTree)(p, x, 0.05, -2.6 - 1.4 * M.rnd(i + 4), 1.1 + 0.55 * M.rnd(i + 9), i % 3 ? 0x2c5a3e : i + 2); }
  for (let i = 0; i < 16; i++) M.pine(p, -7.6 + i + 0.3 * M.rnd(i + 30), 0.0, -4.8 - 0.4 * M.rnd(i), 0.9 + 0.4 * M.rnd(i + 2), 0x254a38);
  band(p);
  // 잔잔한 호수: 물 아래에 뒤집어 놓은 무대가 물에 비친다
  const m = grp(p); m.scale.y = -1; band(m); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) M.pine(m, s * (6.2 + i * 1.3), 0.0, -2.0, 1.4, 0x2c5a3e);
  const wt = M.canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(150,170,215,0.55)'; for (let i = 0; i < 900; i++) { const x = M.rnd(i) * w, y = M.rnd(i + 500) * h; g.lineWidth = 1.5 + 2 * M.rnd(i + 9); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 14 + 46 * M.rnd(i + 3), y); g.stroke(); } });
  const water = mesh(p, new THREE.PlaneGeometry(40, 36), M.basic(0x2c376a, { map: wt, transparent: true, opacity: 0.45, depthWrite: false }), 0, 0.0, 16.6); water.rotation.x = -H; water.renderOrder = 9; water.userData.noShadow = true;
  for (let i = 0; i < 150; i++) { const x = -9 + 18 * M.rnd(i + 61), z = 1.9 + 4.3 * M.rnd(i + 62), r = box(p, 0.12 + 0.42 * M.rnd(i + 63), 0.006, 0.022, M.basic([0xffd9a0, 0xf4a9b8, 0xb9c4f2][i % 3], { transparent: true, opacity: 0.55 }), x, 0.012, z, 0.002); r.userData.noShadow = true; r.renderOrder = 10; }
  for (const [x, z] of [[-4.6, 4.3], [4.9, 3.7]]) for (const r of [0.22, 0.48, 0.78, 1.1]) { const t = torus(p, r, 0.016, M.basic(0xffe4c4, { transparent: true, opacity: 0.75 - r * 0.45 }), x, 0.02, z); t.rotation.x = H; t.userData.noShadow = true; t.renderOrder = 11; }
  // 앞 물가의 관객
  for (const s of [-1, 1]) {
    poly_bank(p, s);
    M.bush(p, s * 7.9, 4.7, 1.3, 11 + s, 0x3f6a36); M.bush(p, s * 6.0, 5.9, 1.0, 5 + s, 0x4f7a3f); M.leafTree(p, s * 8.5, 0.1, 2.6, 1.55, 7 + s, [0x2f5a34, 0x3f6f3a, 0x254a30]);
  }
  const cols = [0x2f7a56, 0xc98a2e, 0x9a62b8, 0xd9697a];
  [[-6.6, 5.0], [-5.4, 4.8], [5.4, 4.9], [6.6, 4.7]].forEach(([x, z], i) => A.child(p, x, z, { turn: Math.PI - Math.sign(x) * 0.5, shirt: cols[i], hair: i % 2 ? 0x2a1f1a : 0x4a2f22, hip: [0, 0.4, 0], chest: [0, 1.02, 0], head: [0, 1.6, 0.04], hands: [[-0.35, 0.55, 0.45], [0.35, 0.55, 0.45]], knees: [[-0.22, 0.6, 0.5], [0.22, 0.6, 0.5]], feet: [[-0.22, 0.25, 0.95], [0.22, 0.25, 0.95]] }));
  return { stage: [0, 0.6, 1.7], screen: [0, 2.85, -1.45], speaker: [3.85, 2.0, 0.6], guitar: [-2.2, 1.6, 1.1], drum: [2.1, 1.3, 0.8], reflection: [0, -2.6, 0.5], ripple: [-4.6, 0, 4.3], lights: [0, 4.3, -1.3] };
};
const poly_bank = (p, s) => { const sh = new THREE.Shape(); [[5.0, 6.8], [4.7, 5.3], [5.4, 4.2], [6.8, 3.3], [8.2, 1.6], [13, 1.0], [13, 7.2]].forEach(([x, z], i) => i ? sh.lineTo(s * x, -z) : sh.moveTo(s * x, -z)); const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.08 }); geo.rotateX(-H); mesh(p, geo, matte(0x55783f, { roughness: 0.95 })); for (let i = 0; i < 70; i++) { const x = s * (5.6 + 4 * M.rnd(i + 3 * s)), z = 4.1 + 2.4 * M.rnd(i + 17); const c = mesh(p, new THREE.ConeGeometry(0.035, 0.22, 5), matte(i % 2 ? 0x6f9a48 : 0x84ad55), x, 0.36, z); c.rotation.z = (M.rnd(i) - 0.5) * 0.7; } };

// ── 빛의 길: 광원·물체·눈 (화살표는 SVG)
const viewer = (p, x = 2.2, shirt = 0x2f7a56) => { M.chair(p, x + 0.15, 0, -H); A.child(p, x, 0, { turn: -H, shirt, hip: [0, 0.98, -0.1], chest: [0, 1.66, 0], head: [0, 2.28, 0.08], hands: [[-0.4, 1.22, 0.7], [0.4, 1.22, 0.7]], knees: [[-0.22, 0.9, 0.55], [0.22, 0.9, 0.55]], feet: [[-0.22, 0.08, 0.6], [0.22, 0.08, 0.6]] }); return [x - 0.47, 2.26, 0.15]; };
const lampRig = p => { M.desk(p, -0.9, 0, 4.4, 2.2, 1.15); M.deskLamp(p, -2.9, -0.3, {}); return [-2.3, 2.68, -0.1]; };
const seeApple = p => { const bulb = lampRig(p); M.apple2(p, -0.6, 1.15, 0.1, 0.95); return { bulb, obj: [-0.6, 1.78, 0.2], eye: viewer(p, 2.2, 0x9a62b8) }; };
const flower = (p, x, y, z) => {
  const g = grp(p, x, y, z); lathe(g, [[0, 0], [0.22, 0], [0.3, 0.2], [0.2, 0.42], [0.14, 0.55], [0.18, 0.62], [0.13, 0.62], [0, 0.6]], paint(0x3f78b8));
  tube(g, [[0, 0.5, 0], [0.04, 0.85, 0], [0, 1.1, 0.02]], 0.035, matte(0x3f7a34));
  for (const s of [-1, 1]) M.ball(g, s * 0.17, 0.78, 0, 0.17, 0.05, 0.08, matte(0x4f9a44)).rotation.z = s * 0.5;
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI, q = M.ball(g, cos(a) * 0.2, 1.14 + sin(a) * 0.2, 0.05, 0.14, 0.085, 0.06, paint(0xe8557a)); q.rotation.z = a; }
  M.ball(g, 0, 1.14, 0.1, 0.11, 0.11, 0.09, paint(0xf2c02c));
};
const seeFlower = p => { const bulb = lampRig(p); flower(p, -0.6, 1.15, 0.1); return { bulb, obj: [-0.6, 2.2, 0.2], eye: viewer(p, 2.2, 0xc98a2e) }; };
const boardShot = k => p => {
  const bulb = lampRig(p); M.cup(grp(p, -0.45, 1.15, 0.1), 0, 0); const eye = viewer(p, 2.2);
  const card = (x, y0, y1) => box(p, 0.1, y1 - y0, 1.3, matte(0x9b7446, { roughness: 0.9 }), x, (y0 + y1) / 2, 0.1, 0.02);
  if (k === 'b') card(0.6, 1.15, 2.55);
  if (k === 'c') { card(-0.15, 2.62, 3.22); tube(p, [[-0.15, 3.22, 0.1], [-0.15, 3.5, 0.1]], 0.012, matte(0x555c66)); }
  if (k === 'd') card(-1.35, 1.15, 2.52);
  return { bulb, obj: [-0.45, 1.6, 0.3], eye };
};
const seeRoom = p => {
  M.desk(p, -0.9, 0, 4.6, 2.2, 1.15); M.candle(grp(p, -2.6, 1.15, 0), 0, 0, 1.0);
  const m = grp(p, -1.0, 1.15, -0.5); m.rotation.y = 0.35; box(m, 1.0, 1.2, 0.1, matte(0xa8723f), 0, 0.68, 0, 0.04); box(m, 0.84, 1.04, 0.02, metal(0xdfe9f2, { roughness: 0.06 }), 0, 0.68, 0.055, 0.004); box(m, 0.7, 0.1, 0.5, matte(0x8a5a30), 0, 0.05, 0, 0.03);
  const b = grp(p, 0.35, 1.15, 0.25); b.rotation.y = -0.45; box(b, 0.75, 0.95, 0.18, paint(0x3f6f8f), 0, 0.48, 0, 0.03); box(b, 0.68, 0.9, 0.2, matte(0xf6f0dc), 0.03, 0.48, 0, 0.01); box(b, 0.75, 0.95, 0.03, paint(0x3f6f8f), 0, 0.48, 0.11, 0.01);
  return { flame: [-2.6, 2.36, 0], mirror: [-1.0, 1.85, -0.45], book: [0.35, 1.75, 0.35], eye: viewer(p, 2.2, 0x2f78c4) };
};
const fishView = p => {
  box(p, 8.4, 0.22, 2.6, matte(0xdca96a), 0.8, -0.11, 0, 0.05); const lv = 2.3, t = M.waterBox(p, 4.6, 2.7, 1.5, { level: lv, color: 0x8fcce8, o: 0.24 });
  const f = grp(p, 0.1, 1.0, 0); M.ball(f, 0, 0, 0, 0.36, 0.2, 0.14, paint(0xf07830)); const tail = mesh(f, new THREE.ConeGeometry(0.19, 0.34, 3), paint(0xf2a33c), -0.48, 0, 0); tail.rotation.z = -H; tail.scale.z = 0.25; M.ball(f, 0.2, 0.05, 0.13, 0.04, 0.04, 0.02, paint(0x222222));
  box(p, 1.1, 1.5, 1.0, matte(0xa8723f), 3.55, 0.75, 0, 0.05);
  const g = grp(p, 3.55, 1.5, 0); A.child(g, 0, 0, { turn: -H, shirt: 0x2f7a56, tilt: 0.22 });
  return { eye: [3.15, 3.7, 0.2], fish: [0.1, 1.0, 0.2], surfaceLeft: [-2.3, lv, 0.75], surfaceRight: [2.3, lv, 0.75] };
};
const bodyMirror = p => {
  box(p, 6.4, 0.2, 2.2, matte(0xdca96a), 0, -0.1, 0, 0.05);
  A.child(p, -1.7, 0, { turn: H, shirt: 0xc98a2e });
  box(p, 0.14, 3.2, 1.6, matte(0x6f4a2a), 1.75, 1.6, 0, 0.03); box(p, 0.03, 3.05, 1.45, metal(0xdfe7ee, { roughness: 0.08 }), 1.67, 1.6, 0, 0.005);
  return { eye: [-1.3, 2.22, 0.2], head: [-1.7, 2.75, 0], foot: [-1.35, 0.06, 0.3], mirrorTop: [1.66, 3.12, 0.7], mirrorBottom: [1.66, 0.08, 0.7] };
};
const carMirror = p => {
  const shape = (w, h) => [[-w, -h * 0.7], [-w * 0.95, h * 0.55], [-w * 0.6, h], [w * 0.55, h * 0.95], [w, h * 0.35], [w * 0.92, -h * 0.75], [w * 0.4, -h], [-w * 0.6, -h * 0.98]];
  M.poly(p, M.smooth(shape(2.25, 1.42), 90), 0.55, paint(0x25506e), 0, 1.6, -0.3, 0.16);
  const tex = M.canvasTex(1024, 640, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#bcdcf0'); sky.addColorStop(0.55, '#e8f2f6'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = '#7fae66'; g.fillRect(0, h * 0.48, w, h); g.fillStyle = '#6d747c'; g.beginPath(); g.moveTo(w * 0.47, h * 0.48); g.lineTo(w * 0.62, h * 0.48); g.lineTo(w * 1.05, h); g.lineTo(w * 0.1, h); g.fill();
    g.strokeStyle = '#f4f1e2'; g.lineWidth = 9; g.setLineDash([34, 26]); g.beginPath(); g.moveTo(w * 0.545, h * 0.5); g.lineTo(w * 0.6, h); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#25506e'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.1, 0); g.lineTo(w * 0.17, h); g.lineTo(0, h); g.fill();
    const x = w * 0.66, y = h * 0.6; g.fillStyle = '#20252b'; g.fillRect(x - 70, y + 20, 30, 34); g.fillRect(x + 40, y + 20, 30, 34);
    g.fillStyle = '#c8372c'; g.beginPath(); g.roundRect(x - 80, y - 25, 160, 62, 18); g.fill(); g.beginPath(); g.moveTo(x - 58, y - 22); g.lineTo(x - 36, y - 70); g.lineTo(x + 36, y - 70); g.lineTo(x + 58, y - 22); g.fill();
    g.fillStyle = '#cfe7f4'; g.beginPath(); g.moveTo(x - 42, y - 28); g.lineTo(x - 28, y - 60); g.lineTo(x + 28, y - 60); g.lineTo(x + 42, y - 28); g.fill(); g.fillStyle = '#ffe9a0'; g.fillRect(x - 68, y - 6, 24, 16); g.fillRect(x + 44, y - 6, 24, 16);
  });
  const sh = new THREE.Shape(M.smooth(shape(2.02, 1.2), 90).map(v => new THREE.Vector2(...v))), geo = new THREE.ShapeGeometry(sh), uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + 2.02) / 4.04, (uv.getY(i) + 1.2) / 2.4);
  mesh(p, geo, M.basic(0xffffff, { map: tex }), 0, 1.6, 0.17).userData.noShadow = true;
  tube(p, [[-2.1, 0.8, -0.3], [-2.9, 0.45, -0.3], [-3.3, 0.35, -0.3]], 0.22, paint(0x25506e));
  return { mirrorTop: [0, 3.0, 0.2], note: [0, 0.75, 0.2], car: [0.63, 1.5, 0.2] };
};
const loupe = k => p => {
  const paper = (w, h, sc) => M.canvasTex(512, 512, (g, W, Hh) => { g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, W, Hh); g.strokeStyle = '#d5ded7'; g.lineWidth = 3; const step = 64 * sc; for (let v = W / 2 % step; v <= W; v += step) { g.beginPath(); g.moveTo(v, 0); g.lineTo(v, Hh); g.stroke(); g.beginPath(); g.moveTo(0, v); g.lineTo(W, v); g.stroke(); } g.fillStyle = '#25303a'; g.font = `800 ${96 * sc}px Pretendard, "Noto Sans CJK KR", "Noto Sans KR", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('과학', W / 2, Hh / 2 + 4); });
  const base = mesh(p, new THREE.PlaneGeometry(4.4, 4.4), matte(0xffffff, { map: paper(1, 1, 1) }), 0, 0.02, 0); base.rotation.x = -H;
  const R = 1.35, sc = k === 'big' ? 2 : 0.55;
  const d = mesh(p, new THREE.CircleGeometry(R, 96), matte(0xffffff, { map: paper(1, 1, sc * R / 2.2 * 1.63) }), 0, 0.3, 0); d.rotation.x = -H; d.userData.noShadow = true;
  torus(p, R + 0.04, 0.09, paint(0x34566b), 0, 0.34, 0).rotation.x = H;
  tube(p, [[R * 0.72, 0.3, R * 0.72], [2.2, 0.28, 2.2]], 0.16, matte(0x8a5a30));
  const s = M.ball(p, -R * 0.55, 0.34, -R * 0.55, 0.3, 0.01, 0.07, M.basic(0xffffff, { transparent: true, opacity: 0.7 })); s.rotation.y = 0.78; s.userData.noShadow = true;
  return { lens: [0, 0.34, 0], rim: [-R, 0.34, 0] };
};
const standSet = p => {
  box(p, 9.0, 0.2, 3.4, matte(0xdca96a), 0, -0.1, 0.3, 0.05);
  M.dollOn(p, -3.4, 1.7, 0.6, H - 0.55);
  [[-0.9, true], [1.25, true], [3.4, false]].forEach(([x, mirror]) => {
    const g = grp(p, x, 0, -0.1); g.rotation.y = -0.6; M.ringStand(g, 0, 1.7, 0, 0.92, { mirror });
    if (mirror) { const m = mesh(g, new THREE.CircleGeometry(0.9, 72), metal(0xd7e2ea, { roughness: 0.12 }), 0, 1.7, 0.03); m.userData.noShadow = true; }
    else { const m = mesh(g, new THREE.CircleGeometry(0.9, 72), glass(0x9fd4ec, 0.35), 0, 1.7, 0); m.userData.noShadow = true; }
  });
  return { doll: [-3.4, 2.6, 0.6], a: [-0.9, 2.85, -0.1], b: [1.25, 2.85, -0.1], c: [3.4, 2.85, -0.1] };
};

const toys = p => {
  box(p, 7.2, 0.2, 2.6, matte(0xf1efe8), 0, -0.1, 0, 0.05);
  const gr = paint(0x1f9d3a, { roughness: 0.3 }), rd = paint(0xd8281c, { roughness: 0.3 }), bl = paint(0x1650d8, { roughness: 0.25 });
  box(p, 0.8, 0.8, 0.8, gr, -2.3, 0.4, 0, 0.08); box(p, 0.55, 0.55, 0.55, gr, -2.25, 1.08, 0, 0.06);
  box(p, 1.6, 0.45, 0.8, rd, 0, 0.55, 0, 0.16); box(p, 0.85, 0.4, 0.74, rd, -0.1, 0.92, 0, 0.14); for (const x of [-0.5, 0.5]) for (const z of [-0.42, 0.42]) { cyl(p, 0.26, 0.26, 0.16, paint(0x2b2f34), x, 0.26, z, 32).rotation.x = H; cyl(p, 0.1, 0.1, 0.18, metal(), x, 0.26, z, 20).rotation.x = H; }
  M.ball(p, 2.3, 0.62, 0, 0.62, 0.62, 0.62, bl);
  return { a: [-2.3, 0.4, 0.5], b: [0, 0.55, 0.5], c: [2.3, 0.6, 0.6] };
};
const rose = p => {
  box(p, 3.6, 0.2, 2.4, matte(0xdca96a), 0, -0.1, 0, 0.05);
  lathe(p, [[0, 0], [0.42, 0], [0.52, 0.3], [0.4, 0.8], [0.26, 1.0], [0.34, 1.15], [0.27, 1.15], [0, 1.1]], paint(0xe9e4d6, { roughness: 0.2 }));
  const stem = matte(0x2f7a34); tube(p, [[0, 1.0, 0], [0.06, 1.8, 0], [0, 2.5, 0.05]], 0.05, stem);
  for (const [s, y] of [[-1, 1.55], [1, 1.95]]) { tube(p, [[0.04, y, 0], [s * 0.35, y + 0.18, 0.02]], 0.028, stem); const l = M.leaf(p, s * 0.72, y + 0.3, 0.05, 0.62, 0x1c9c30); l.rotation.z = s * -0.25 + (s < 0 ? PI : 0); }
  const red = paint(0xcf1430, { roughness: 0.55, side: THREE.DoubleSide });
  M.ball(p, 0, 2.72, 0.05, 0.14, 0.2, 0.14, paint(0xa50d24, { roughness: 0.6 }));
  [[0.2, 3, 2.75, 0.12, 0.34, 0xc41230], [0.29, 4, 2.72, 0.22, 0.38, 0xd4183a], [0.39, 5, 2.7, 0.4, 0.42, 0xc20f2e], [0.48, 6, 2.68, 0.66, 0.44, 0xd81c3c]].forEach(([r, n, y, tilt, from, col], k) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * PI + k * 0.55, g = grp(p, 0, y - 0.22, 0.05); g.rotation.y = a; const t = grp(g); t.rotation.x = tilt * 0.5;
      const m = mesh(t, new THREE.SphereGeometry(r, 28, 20, H - 1.35 * PI / n, 2.7 * PI / n, PI * from, PI * (0.92 - from)), paint(col, { roughness: 0.55, side: THREE.DoubleSide })); m.position.y = 0.22; m.scale.y = 1.05;
    }
  });
  return { flower: [0.45, 2.75, 0.2], leaf: [-0.75, 1.85, 0.1] };
};
const bottles = p => {
  box(p, 7.4, 0.2, 2.4, matte(0xdca96a), 0, -0.1, 0, 0.05);
  [0.3, 0.85, 1.4, 1.95].forEach((lv, i) => {
    const x = -2.6 + i * 1.6;
    lathe(p, [[0, 0.06], [0.5, 0.06], [0.54, 0.14], [0.54, lv], [0, lv]], new THREE.MeshPhysicalMaterial({ color: 0x3f9fd8, roughness: 0.08, transparent: true, opacity: 0.78 })).position.set(x, 0, 0);
    const g = lathe(p, [[0, 0], [0.52, 0], [0.6, 0.12], [0.6, 2.05], [0.5, 2.4], [0.24, 2.65], [0.22, 3.05], [0.27, 3.1], [0.19, 3.1]], glass(0xbfe0ee, 0.26)); g.position.set(x, 0, 0); g.renderOrder = 3;
    torus(p, 0.23, 0.035, glass(0x6f9fb4, 0.9), x, 3.08, 0).rotation.x = H; torus(p, 0.55, 0.018, glass(0x6f9fb4, 0.8), x, 0.04, 0).rotation.x = H;
    torus(p, 0.545, 0.016, paint(0x2b7fb8), x, lv, 0).rotation.x = H;
  });
  tube(p, [[2.9, 0.08, 1.0], [0.9, 0.08, 1.0]], 0.07, matte(0xa8723f)); M.ball(p, 0.9, 0.12, 1.0, 0.13, 0.12, 0.12, matte(0x8a5a30));
  return { stick: [1.9, 0.1, 1.0] };
};

export const SCENES = {
  'road-near': one(roadMirror, { elev: 0.3, turn: -0.05, view: [3.8, 3.8], look: [4.75, 3.35, -3.6], px: 260 }),
  'toys': one(toys, { elev: 0.22, turn: -0.12, view: [8, 3.4], look: [0, 0.7, 0], px: 170 }),
  'rose-vase': one(rose, { elev: 0.14, turn: 0, view: [4.6, 4.4], look: [0, 1.6, 0], px: 200 }),
  'bottles': one(bottles, { elev: 0.16, turn: -0.08, view: [8.4, 4.6], look: [0, 1.5, 0], px: 170 }),
  'see-apple': one(seeApple, { elev: 0.12, turn: -0.06, view: [8, 4.8], look: [0, 1.7, 0], px: 180 }),
  'see-flower': one(seeFlower, { elev: 0.12, turn: -0.06, view: [8, 4.8], look: [0, 1.7, 0], px: 180 }),
  'board-a': one(boardShot('a'), { elev: 0.08, turn: 0, view: [8, 5.4], look: [0, 1.9, 0], px: 150 }),
  'board-b': one(boardShot('b'), { elev: 0.08, turn: 0, view: [8, 5.4], look: [0, 1.9, 0], px: 150 }),
  'board-c': one(boardShot('c'), { elev: 0.08, turn: 0, view: [8, 5.4], look: [0, 1.9, 0], px: 150 }),
  'board-d': one(boardShot('d'), { elev: 0.08, turn: 0, view: [8, 5.4], look: [0, 1.9, 0], px: 150 }),
  'see-room': one(seeRoom, { elev: 0.2, turn: -0.04, view: [8, 4.8], look: [0, 1.6, 0], px: 190 }),
  'fish-view': one(fishView, { elev: 0.08, turn: -0.04, view: [10, 6], look: [0.8, 2.0, 0], px: 160 }),
  'body-mirror': one(bodyMirror, { elev: 0.1, turn: -0.12, view: [8, 4.8], look: [0, 1.6, 0], px: 180 }),
  'car-mirror': one(carMirror, { elev: 0.06, turn: -0.08, view: [7.2, 4.6], look: [-0.4, 1.5, 0], px: 180 }),
  'loupe-big': one(loupe('big'), { elev: 1.45, turn: 0, view: [5.4, 5.2], look: [0, 0, 0.1], px: 170 }),
  'loupe-small': one(loupe('small'), { elev: 1.45, turn: 0, view: [5.4, 5.2], look: [0, 0, 0.1], px: 170 }),
  'pm-near': one(curved('plane', 0.5, false), optView),
  'stand-set': one(standSet, { elev: 0.24, turn: 0.12, view: [10.6, 4.8], look: [0, 1.6, 0], px: 150 }),

  'open': { bleed: true, ground: 0, elev: 0.2, turn: 0, px: 140, view: [15.6, 8.2], look: [0, 1.1, 0.6], build: openScene },
  'spoon-back': one(spoonShot(false), { elev: 0.08, turn: 0, view: [4, 6.8], look: [0, 2.3, 0], px: 180, ground: 0 }),
  'spoon-front': one(spoonShot(true), { elev: 0.08, turn: 0, view: [4, 6.8], look: [0, 2.3, 0], px: 180, ground: 0 }),
  'road-mirror': one(roadMirror, { elev: 0.42, turn: 0.08, view: [16, 11], look: [0, 1.2, -0.5], px: 130 }),
  'shop-mirror': one(shopMirror, { elev: 0.24, turn: 0.1, view: [13.6, 8.8], look: [0, 2.2, -0.3], px: 160 }),
  'makeup-mirror': one(makeup, { elev: 0.2, turn: 0.2, view: [7.4, 5.4], look: [0.1, 1.7, 0], px: 180 }),
  'flashlight-cut': one(flashlight, { elev: 0.16, turn: -0.28, view: [5.6, 3.4], look: [-0.2, 1.6, 0], px: 230 }),
  'magnifier': one(magnify, { elev: 1.05, turn: 0, view: [7.6, 6], look: [0, 0.4, 0.1], px: 170 }),
  'glasses-near': one(glassNear, { elev: 1.15, turn: 0, view: [7.4, 5.8], look: [0, 0.3, -0.1], px: 170 }),
  'glasses-far': one(glassFar, { elev: 1.15, turn: 0, view: [7.4, 5.8], look: [0, 0.3, -0.1], px: 170 }),
  'rgb-torch': one(rgbTorch, { elev: 0.9, turn: 0, view: [12.6, 10], look: [0, 0.8, -0.1], px: 150, ground: 0.2 }),
  'light-white': one(lit(0xffffff), { elev: 0.24, turn: 0, view: [9.4, 5.6], look: [0, 1.2, 0], px: 170, ground: 0 }),
  'light-red': one(lit(0xff0000), { elev: 0.24, turn: 0, view: [9.4, 5.6], look: [0, 1.2, 0], px: 170, ground: 0 }),
  'light-green': one(lit(0x00ff00), { elev: 0.24, turn: 0, view: [9.4, 5.6], look: [0, 1.2, 0], px: 170, ground: 0 }),
  'light-blue': one(lit(0x0000ff), { elev: 0.24, turn: 0, view: [9.4, 5.6], look: [0, 1.2, 0], px: 170, ground: 0 }),
  'monitor': one(monitorShot, { elev: 0.14, turn: -0.2, view: [8.4, 6.2], look: [0, 2.1, 0], px: 180 }),
  'pixels': one(pixels, { elev: 0.1, turn: -0.12, view: [7.2, 5.6], look: [0, 1.85, 0], px: 180 }),
  'ripple-tank': one(ripple, { elev: 0.62, turn: -0.12, view: [8.4, 5.8], look: [0, 0.3, 0], px: 170 }),
  'slinky': one(slinkyShot, { elev: 0.85, turn: 0, view: [9.2, 4.2], look: [0, 0.2, 0], px: 170 }),
  'rope-wave': one(ropeWave, { elev: 0.14, turn: 0, view: [11.8, 4.6], look: [0, 1.6, 0], px: 140 }),
  'fork-water': one(forkWater2, { elev: 0.42, turn: 0, view: [7.2, 5.8], look: [0.3, 1.95, 0], px: 170 }),
  'fork-box': one(forkBox, { elev: 0.2, turn: 0.42, view: [8, 6], look: [-0.3, 2.0, 0], px: 160 }),
  'drum-rice': one(drumShot, { elev: 0.5, turn: -0.15, view: [8, 6], look: [0.2, 1.3, 0], px: 170 }),
  'speaker-cut': one(speaker, { elev: 0.1, turn: -0.34, view: [6, 5.8], look: [-0.1, 2.5, 0], px: 180 }),
  'guitar': one(guitarShot, { elev: 0.08, turn: -0.3, view: [4.4, 6.8], look: [0, 2.8, 0], px: 170 }),
  'recorder': one(recorder, { elev: 0.6, turn: 0, view: [7.6, 2.4], look: [-0.1, 0.2, 0], px: 180 }),
  'ear-cut': one(earShot, { elev: 0.04, turn: 0, view: [8.6, 6.2], look: [0.45, 0.1, 0], px: 170, ground: 0 }),
  'string-phone': one(stringPhone, { elev: 0.14, turn: 0, view: [12.2, 4.8], look: [0, 1.6, 0], px: 135 }),
  'bell-air': one(bellShot(false), { elev: 0.16, turn: 0, view: [5.4, 5.6], look: [0, 2.2, 0], px: 180 }),
  'bell-vacuum': one(bellShot(true), { elev: 0.16, turn: 0, view: [8.2, 5.6], look: [1.2, 2.2, 0], px: 160 }),
  'mic-tablet': one(micTablet, { elev: 0.2, turn: 0, view: [8.6, 5], look: [0, 1.3, 0], px: 160 }),
  'ruler-desk': one(rulerDesk, { elev: 0.34, turn: 0, view: [8, 5], look: [0.6, 1.7, 0], px: 160 }),
  'see-lamp': one(seeLamp, { elev: 0.12, turn: -0.06, view: [8, 4.8], look: [0, 1.7, 0], px: 190 }),
  'see-candle': one(seeCandle, { elev: 0.12, turn: -0.06, view: [7.4, 4], look: [0.1, 1.5, 0], px: 190 }),
  'periscope': one(periscopeShot, { elev: 0.1, turn: 0.04, view: [10.8, 7.4], look: [-0.4, 2.6, 0], px: 175 }),
  'disc-lab': one(discLab, { elev: 0.07, turn: 0, view: [8.8, 7.4], look: [0, 2.9, 0], px: 180 }),
  'mirror-clock': one(mirrorClock, { elev: 0.05, turn: 0, view: [6.2, 5], look: [0, 1.75, 0], px: 180 }),
  'laser-mirror': one(laserMirror, { elev: 1.18, turn: 0, view: [7.4, 5.4], look: [0, 0, 0.2], px: 180 }),
  'laser-tank': one(laserTank, { elev: 0.07, turn: 0, view: [9, 6], look: [-0.5, 2.3, 0], px: 180 }),
  'fish-tank': one(fishTank, { elev: 0.1, turn: 0, view: [7.2, 4.4], look: [0, 1.6, 0], px: 190 }),
  'straw-air': one(strawShot(false), { elev: 0.62, turn: 0, view: [7, 6.2], look: [0.4, 1.8, 0], px: 180 }),
  'straw-water': one(strawShot(true), { elev: 0.62, turn: 0, view: [7, 6.2], look: [0.4, 1.8, 0], px: 180 }),
  'coin-empty': one(coinShot(false), { elev: 0.7, turn: 0, view: [7, 5.8], look: [0.4, 0.9, 0], px: 180 }),
  'coin-water': one(coinShot(true), { elev: 0.7, turn: 0, view: [7, 5.8], look: [0.4, 0.9, 0], px: 180 }),
  'mirror-doll': one(mirrorDoll, { elev: 0.3, turn: 0.62, view: [9, 7], look: [0, 1.5, 0.3], px: 190 }),
  'mirror-side': one(mirrorSide(false), { elev: 0.07, turn: 0, view: [8, 4.6], look: [0, 1.6, 0], px: 190 }),
  'mirror-side-image': one(mirrorSide(true), { elev: 0.07, turn: 0, view: [8, 4.6], look: [0, 1.6, 0], px: 190 }),
  'mirror-pair': one(mirrorPair, { elev: 0.82, turn: 0.42, view: [8, 5], look: [0, 0.4, 0], px: 190 }),
  'lens-pair': one(lensPair, { elev: 1.45, turn: 0, view: [6, 5], look: [0, 0.3, 0], px: 210 }),
  'cc-near': one(curved('gather', 0.5, false), optView),
  'cc-far': one(curved('gather', 2.5, false), optView),
  'cv-near': one(curved('spread', 0.5, false), optView),
  'cv-far': one(curved('spread', 2.5, false), optView),
  'lensx-near': one(curved('gather', 0.5, true), optView),
  'lensx-far': one(curved('gather', 2.5, true), optView),
  'lensv-near': one(curved('spread', 0.5, true), optView),
  'lensv-far': one(curved('spread', 2.5, true), optView),
};
