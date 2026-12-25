// 중등 2-1 3단원 「빛과 파동」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 광선·화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-land.js';
import * as M from './parts-m21-u03.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, glass, mesh, lathe } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs } = Math;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 200, view: [11, 8], look: [0, 1.2, 0], ground: 0.2, ...o, build });

// ── 거울·렌즈: 물체가 가까울 때와 멀 때. u는 초점 거리의 배수
const AX = 2.05, R = 1.62, OX = 1.4;
const curved = (kind, u, lens) => p => {
  const gather = kind === 'gather', m = M.mag(kind, u, 1), z = (u < 1 ? 0.7 : 3.1) * (lens ? -1 : 1), DX = lens ? -2.6 : -1.75;
  M.bench(p, DX, lens ? -3.8 : -0.2, lens ? 0.3 : 3.9);
  const d = M.dollOn(p, DX, AX, z, lens ? 0.12 : PI - 0.5);
  M.ringStand(p, OX, AX, 0, R, { mirror: !lens });
  const bulge = lens ? 0 : gather ? -0.22 : 0.22;
  const o = M.optic(p, M.face(R, bulge), vs => {
    M.backdrop(vs, lens ? '#eef7fa' : '#dfe9ee', lens ? '#cfe1e6' : '#8c9aa4');
    if (!lens) { const room = grp(vs, OX, AX, -3); const k = gather ? 1 : abs(m) * 0.9 + 0.18; room.scale.setScalar(k); box(room, 9, 0.12, 0.2, matte(0xb9a48a), 0, -2.3, 0, 0.02); for (const s of [-1, 1]) { box(room, 1.3, 1.7, 0.1, matte(0xf4f8fa), s * 2.3, 0.5, -0.1, 0.05); box(room, 0.08, 1.7, 0.14, matte(0x9a7b58), s * 2.3, 0.5, 0, 0.02); box(room, 1.3, 0.08, 0.14, matte(0x9a7b58), s * 2.3, 0.5, 0, 0.02); } }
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
  put(-u); if (withImage) M.ghost(put(u), 0.33);
  box(p, 0.09, 3.3, 1.5, matte(0x6f4a2a), 0.05, 1.65, 0, 0.02); box(p, 0.02, 3.2, 1.42, metal(0xdfe7ee, { roughness: 0.08 }), -0.005, 1.66, 0, 0.004);
  box(p, 0.7, 0.12, 1.6, matte(0xa8723f), 0.05, 0.06, 0, 0.04);
  return { doll: [-u, 1.75, 0], dollTop: [-u - 0.45, 2.45, 0.2], dollFoot: [-u, 1.04, 0], image: [u, 1.75, 0], imageTop: [u + 0.45, 2.45, 0.2], imageFoot: [u, 1.04, 0], mirrorTop: [0, 3.3, 0], mirrorBottom: [0, 0.1, 0], mirrorMid: [0, 1.75, 0] };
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
const strawShot = water => p => {
  table(p, 5.2, 3.0);
  const R = 1.15, h = 2.9, hw = 2.0, a = [-0.72, 0.24, 0.12], b = [1.62, 4.35, 0.12];
  M.tumbler(p, 0, 0, R, h, { hw: water ? hw : 0 }); M.straw(p, a, b, 0.11, { water, hw, R });
  const at = y => a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]);
  return { surface: [-R, hw, 0.2], surfaceCross: [at(hw), hw, 0.12], strawTop: [b[0], b[1], b[2]], inWater: [M.seenX(at(1.1), 0.12, R), 1.1, 0.12], realInWater: [at(1.1), 1.1, 0.12], cup: [R, 0.8, 0] };
};
const coinShot = water => p => {
  table(p, 5.6, 4.4); const o = M.coinBowl(p, 0, 0, { water, elev: 0.55 });
  if (!water) M.pitcher(p, 2.45, 0, -0.9, { level: 0.95 });
  return { ...o, rimFront: [0, 1.64, 1.66], rimBack: [0, 1.64, -1.66] };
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
  M.leafTree(p, -3.3, 0, -0.3, 1.55, 3);
  const b = grp(p, -2.95, 4.05, 0.7); b.scale.setScalar(1.0);
  M.ball(b, 0, 0, 0, 0.27, 0.22, 0.2, paint(0x3f78b8)); M.ball(b, 0.22, 0.17, 0, 0.16, 0.15, 0.15, paint(0x3f78b8)); M.ball(b, 0.04, -0.07, 0.07, 0.2, 0.14, 0.15, paint(0xf2a33c)); const bk = mesh(b, new THREE.ConeGeometry(0.06, 0.17, 16), paint(0xf0b429), 0.42, 0.15, 0); bk.rotation.z = -H; M.ball(b, 0.27, 0.21, 0.13, 0.03, 0.03, 0.02, paint(0x151515)); const tl = M.ball(b, -0.33, 0.06, 0, 0.2, 0.06, 0.1, paint(0x2f5f94)); tl.rotation.z = -0.4; M.ball(b, -0.03, 0.05, 0.18, 0.18, 0.1, 0.05, paint(0x2f5f94));
  return { ...o, bird: [-2.9, 4.1, 0.7], eye: [1.9, 1.98, 0.15], wall: [-1.05, 4.1, 0] };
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

export const SCENES = {
  'see-lamp': one(seeLamp, { elev: 0.12, turn: -0.06, view: [8, 4.8], look: [0, 1.7, 0], px: 190 }),
  'see-candle': one(seeCandle, { elev: 0.12, turn: -0.06, view: [7.4, 4], look: [0.1, 1.5, 0], px: 190 }),
  'periscope': one(periscopeShot, { elev: 0.1, turn: 0.04, view: [9.4, 6.4], look: [-0.4, 2.7, 0], px: 175 }),
  'disc-lab': one(discLab, { elev: 0.07, turn: 0, view: [6.4, 6.4], look: [0, 2.9, 0], px: 180 }),
  'mirror-clock': one(mirrorClock, { elev: 0.05, turn: 0, view: [4.4, 4.4], look: [0, 1.75, 0], px: 180 }),
  'laser-mirror': one(laserMirror, { elev: 1.18, turn: 0, view: [7.4, 5.4], look: [0, 0, 0.2], px: 180 }),
  'laser-tank': one(laserTank, { elev: 0.07, turn: 0, view: [9, 6], look: [-0.5, 2.3, 0], px: 180 }),
  'fish-tank': one(fishTank, { elev: 0.1, turn: 0, view: [7.2, 4.4], look: [0, 1.6, 0], px: 190 }),
  'straw-air': one(strawShot(false), { elev: 0.17, turn: 0, view: [6, 5.8], look: [0.2, 2.2, 0], px: 190 }),
  'straw-water': one(strawShot(true), { elev: 0.17, turn: 0, view: [6, 5.8], look: [0.2, 2.2, 0], px: 190 }),
  'coin-empty': one(coinShot(false), { elev: 0.55, turn: 0, view: [7, 5.6], look: [0.4, 0.8, 0], px: 180 }),
  'coin-water': one(coinShot(true), { elev: 0.55, turn: 0, view: [7, 5.6], look: [0.4, 0.8, 0], px: 180 }),
  'mirror-doll': one(mirrorDoll, { elev: 0.3, turn: 0.62, view: [9, 7], look: [0, 1.5, 0.3], px: 190 }),
  'mirror-side': one(mirrorSide(false), { elev: 0.07, turn: 0, view: [8, 4.6], look: [0, 1.6, 0], px: 190 }),
  'mirror-side-image': one(mirrorSide(true), { elev: 0.07, turn: 0, view: [8, 4.6], look: [0, 1.6, 0], px: 190 }),
  'mirror-pair': one(mirrorPair, { elev: 0.82, turn: 0.42, view: [8, 5], look: [0, 0.4, 0], px: 190 }),
  'lens-pair': one(lensPair, { elev: 0.95, turn: 0, view: [6, 5], look: [0, 0.3, 0], px: 210 }),
  'cc-near': one(curved('gather', 0.5, false), optView),
  'cc-far': one(curved('gather', 2.5, false), optView),
  'cv-near': one(curved('spread', 0.5, false), optView),
  'cv-far': one(curved('spread', 2.5, false), optView),
  'lensx-near': one(curved('gather', 0.5, true), optView),
  'lensx-far': one(curved('gather', 2.5, true), optView),
  'lensv-near': one(curved('spread', 0.5, true), optView),
  'lensv-far': one(curved('spread', 2.5, true), optView),
};
