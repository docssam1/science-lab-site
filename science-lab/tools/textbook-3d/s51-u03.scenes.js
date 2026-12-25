// 5-1 3단원 「용해와 용액」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-water.js';
import * as K from './parts-gas.js';
import * as S from './parts-s51-u03.js';
import { child, land, noise, fbm } from './parts-land.js';
import { thermometer } from './parts-s62-u01.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh, cup } = P;
const { beaker, pool, scale, ball, seed, cloud, steam } = A;
const { N, tr, flat, od, hush, hoop, vessel } = K;
const { POWDER, heap, paperSheet, spoon, rodStick, falling, haze, solution, cylinder, quailEgg, tomato, hydro, crystals, ionBottle, ringer, vinegar, detergent, seaJar } = S;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const cl = v => Math.max(0, Math.min(1, v)), ss = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const one = (build, o = {}) => ({ elev: 0.24, turn: 0, px: 220, view: [5, 5.6], look: [0, 1.6, 0], ground: 0.2, ...o, build });
const mound = (p, color, r = 0.7, h = 0.3, o = {}) => heap(p, 0, 0.07, 0, { r, h, color, grain: 0.055, n: 200, ...o });
const on = (p, color, x = 0, z = 0, o = {}) => { paperSheet(p, x, 0.02, z, 1.6, o.paper ?? 0xfffdf4); return heap(p, x, 0.04, z, { r: 0.55, h: 0.34, color, grain: 0.05, n: 170, ...o }); };
// 가루 접시: 검은 종이 위에 얹어 흰 가루가 또렷하게 보이게
const dishPowder = (color, o) => one(p => { on(p, color, 0, 0, { paper: 0x4d5a66, ...o }); return { top: [0, 0.38, 0], side: [0.55, 0.12, 0.2] }; }, { elev: 0.5, view: [3.2, 2.2], look: [0, 0.2, 0] });
// 비커 한 개
const bk = (f, o = {}) => one(p => { const r = f(p) || {}; return { surf: [0.8, 1.55, 0.5], bottom: [0.3, 0.2, 0.8], wall: [-1, 1.2, 0], mouth: [0, 2.4, 0], ...r }; }, { view: [4.2, 5], look: [0, 1.5, 0], ...o });
// 가루를 넣는 모습
const adding = (p, color) => { solution(p, 0, 0, { level: 1.55 }); falling(p, 0.1, 1.6, 3.1, 30, color, 0.32, 0.045); spoon(p, 0.35, 3.1, 0, { rot: [0, 0, -0.55], load: color, len: 1.8 }); };
const dissolving = (p, color) => { solution(p, 0, 0, { level: 1.55 }); mound(p, color, 0.55, 0.2); haze(p, 0.8, 0.2, 1.45, { n: 8, color: color === POWDER.brown ? 0xc98a3a : 0xffffff, o: 0.75 }); falling(p, 0, 0.5, 1.4, 12, color, 0.5, 0.032); rodStick(p, [-0.55, 0.45, 0.1], [0.95, 3.3, 0.1]); };
const thin = p => solution(p, 0, 0, { level: 1.55, color: 0x8ac4de, top: 0xb4dff0, opacity: 0.22 });
const done = (p, c, top) => { solution(p, 0, 0, { level: 1.55, color: c ?? 0x5fb9e4, top: top ?? 0xa6ddf3, opacity: c ? 0.6 : 0.42 }); };
const floaters = (p, color, n, y0, y1, s) => N(n, i => { const a = i * 2.39996, k = 0.86 * Math.sqrt(seed(i + 2)); ball(p, k * cos(a), y0 + (y1 - y0) * seed(i + 31), k * sin(a), s * (0.6 + seed(i)), s * 0.6, s, matte(color)); });
// 저울 위에 비커·약포지·유리 막대
const onScale = build => one(p => { const s = scale(p, 0, 0); const g = grp(p, 0, s.top, 0); build(g); return { lcd: s.lcd, cup: [-0.5, s.top + 1.5, 0.6], paper: [1.1, s.top + 0.1, 0.5] }; }, { elev: 0.3, view: [5.4, 5.6], look: [0, 1.9, 0] });
const smallBeaker = (g, x, f) => { const b = beaker(g, x, 0, -0.1, { r: 0.72, h: 1.8, marks: false }); f(b); return b; };
// 진하기가 다른 황설탕 용액
const brown = [[0xf1d78f, 0xf8e6b0, 0.55], [0xd69a35, 0xe7b95c, 0.72], [0x8a4a10, 0xa9651f, 0.88]];
const sweet = i => bk(p => { const [c, t, o] = brown[i]; solution(p, 0, 0, { level: 1.55, color: c, top: t, opacity: o }); });
// 메추리알·방울토마토가 뜨는 높이. eggY: 알의 가운데 높이
const floatIn = (obj, y, liquid, lv = 1.75) => bk(p => { const [c, t, o] = liquid; const b = solution(p, 0, 0, { level: lv, color: c, top: t, opacity: o }); obj(b, 0, y, 0.05); return { thing: [0, y, 0.45] }; });
const WATER = [0x8fd0ec, 0xbfe6f6, 0.34], SALT1 = [0x6fc0e2, 0xaee0f0, 0.42], SALT2 = [0x4aa9d6, 0x8ccfe8, 0.5];
const egg = (p, x, y, z) => quailEgg(p, x, y, z, 1.05);
const tom = (p, x, y, z) => tomato(p, x, y, z, 0.95);
const hydroIn = (y, liquid) => bk(p => { const [c, t, o] = liquid; const b = solution(p, 0, 0, { level: 1.9, color: c, top: t, opacity: o, h: 2.6, marks: false }); hydro(b, 0, y, 0, { len: 2.9 }); return { straw: [0.15, y + 2.6, 0], clay: [0.25, y + 0.15, 0.2], mark: [0.13, 1.9, 0.2] }; }, { view: [4.2, 6], look: [0, 2.1, 0] });

export const SCENES = {
  // ── 단원 열기
  'opener': { bleed: true, elev: 0.2, turn: -0.1, px: 170, view: [14.2, 11.4], look: [0.2, 3.45, 0], ground: 0, build: p => {
    box(p, 60, 0.4, 40, matte(0x9a7250, { roughness: 0.6 }), 0, -0.2, 9, 0.05); for (let i = -5; i <= 9; i++) box(p, 60, 0.01, 0.025, matte(0x80593b), 0, 0.006, i * 1.15, 0);
    const flatm = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); const wall = mesh(p, new THREE.PlaneGeometry(90, 60), flatm(0xe7e6dc), 0, 10, -8); wall.userData.noShadow = true;
    const slab = (x, y, w, h, c, z = -7.9) => { const m = mesh(p, new THREE.PlaneGeometry(w, h), flatm(c), x, y, z); m.userData.noShadow = true; return m; };
    slab(-3.5, 6.3, 5.9, 4.5, 0xc7ae88); slab(-3.5, 6.3, 5.5, 4.1, 0xbfdcea, -7.88); slab(-3.5, 5.0, 5.5, 1.5, 0xa9c9a0, -7.86); [[-5.2, 5.6, 0.8], [-4.1, 5.45, 0.95], [-2.1, 5.55, 0.85]].forEach(([x, y, r]) => { const c = mesh(p, new THREE.CircleGeometry(r, 32), flatm(0xa9c9a0), x, y, -7.85); c.userData.noShadow = true; }); slab(-3.5, 6.3, 0.18, 4.1, 0xf4efe2, -7.8); slab(-3.5, 6.6, 5.5, 0.16, 0xf4efe2, -7.8);
    for (const y of [4.55]) { box(p, 6.2, 0.2, 0.9, matte(0x8a6542), 3.8, y, -7.5, 0.04); }
    const sh = (x, y, f, k) => { const g = grp(p, x, y, -7.4); g.scale.setScalar(k); f(g); };
    sh(1.6, 4.65, g => vinegar(g, 0, 0), 0.68); sh(3.0, 4.65, g => ionBottle(g, 0, 0), 0.62); sh(4.6, 4.65, g => seaJar(g, 0, 0), 0.75); sh(6.0, 4.65, g => detergent(g, 0, 0), 0.62);
    const t = grp(p, 0, 0, 0.3); t.scale.setScalar(1.22);
    const a = solution(t, -3.1, -0.5, { level: 2.3, r: 1.5, h: 3.4, color: 0x5fb9e4, opacity: 0.5 }); heap(a, 0, 0.07, 0, { r: 1.0, h: 0.34, color: POWDER.salt, grain: 0.07, n: 240 }); haze(a, 1.1, 0.3, 2.1, { n: 9, o: 0.45 }); rodStick(a, [-0.4, 0.6, 0.2], [1.3, 4.6, 0.2]);
    solution(t, 0.1, -0.9, { level: 2.1, r: 1.25, h: 3.0, color: 0xd69a35, top: 0xe7b95c, opacity: 0.75 }); const c = solution(t, 2.8, -0.2, { level: 2.0, r: 1.25, h: 3.0, color: 0x6fc0e2, opacity: 0.45 }); quailEgg(c, 0, 1.75, 0.05, 1.3); cylinder(t, 4.75, 0.5, { r: 0.55, h: 4.2, level: 2.7 });
    on(t, POWDER.sugar, -4.3, 1.9); on(t, POWDER.brown, -1.5, 2.1); spoon(t, 0.6, 0.03, 2.3, { rot: [0, -0.3, 0], load: POWDER.salt, s: 1.3 }); tomato(t, 3.0, 0.42, 2.1, 1.15); quailEgg(t, 4.1, 0.36, 2.3, 1.1); } },
  // ── 가루 재료
  'sub-salt': dishPowder(POWDER.salt, { cube: true, grain: 0.045 }),
  'sub-sugar': dishPowder(POWDER.sugar, { cube: true, grain: 0.07, n: 140 }),
  'sub-flour': dishPowder(POWDER.flour, { grain: 0.03, n: 260 }),
  'sub-anchovy': dishPowder(POWDER.anchovy, { grain: 0.05, n: 230 }),
  // ── 녹는 모습
  'add-salt': bk(p => adding(p, POWDER.salt), { view: [6.2, 6.6], look: [0.4, 2.1, 0] }),
  'melting': bk(p => dissolving(p, POWDER.salt), { view: [4.6, 5.4], look: [0.1, 1.7, 0] }),
  'melted': bk(p => done(p)),
  'mix-flour': bk(p => { solution(p, 0, 0, { level: 1.55, color: 0xe6dcc0, top: 0xf2ead2, opacity: 0.8 }); floaters(p, 0xfbf5e2, 90, 0.4, 1.4, 0.025); heap(p, 0, 0.07, 0, { r: 0.86, h: 0.4, color: POWDER.flour, grain: 0.05, n: 240 }); return { layer: [0.6, 0.35, 0.6] }; }),
  'mix-anchovy': bk(p => { solution(p, 0, 0, { level: 1.55, color: 0xc8b184, top: 0xdcc89a, opacity: 0.55 }); floaters(p, 0x7a5c36, 90, 0.45, 1.45, 0.03); heap(p, 0, 0.07, 0, { r: 0.86, h: 0.32, color: POWDER.anchovy, grain: 0.07, n: 240 }); return { layer: [0.6, 0.3, 0.6] }; }),
  'empty-water': bk(p => done(p)),
  // ── 저울
  'weigh-before': onScale(g => { smallBeaker(g, -0.55, b => pool(b, 0.66, 0.07, 1.1, { opacity: 0.55 })); paperSheet(g, 1.0, 0.02, 0.1, 1.2); heap(g, 1.0, 0.05, 0.1, { r: 0.38, h: 0.28, color: POWDER.sugar, grain: 0.05, n: 110, cube: true }); rodStick(g, [-0.9, 0.3, 0], [-0.1, 2.7, 0]); }),
  'weigh-after': onScale(g => { smallBeaker(g, -0.55, b => pool(b, 0.66, 0.07, 1.22, { opacity: 0.55 })); paperSheet(g, 1.0, 0.02, 0.1, 1.2); rodStick(g, [-0.9, 0.3, 0], [-0.1, 2.7, 0]); }),
  'weigh-only': onScale(g => { smallBeaker(g, 0, b => pool(b, 0.66, 0.07, 1.1, { opacity: 0.55 })); }),
  // ── 용질의 종류(같은 물 50 mL에 여러 숟가락을 넣은 뒤)
  'many-salt': bk(p => { thin(p); mound(p, 0xf2e6c4, 0.84, 0.46, { cube: true, grain: 0.09, n: 220 }); }),
  'many-sugar': bk(p => done(p)),
  'many-soda': bk(p => { solution(p, 0, 0, { level: 1.55, color: 0x8ac4de, top: 0xb4dff0, opacity: 0.22 }); mound(p, 0xf4efe0, 0.9, 0.72, { grain: 0.075, n: 340 }); }),
  // ── 온도
  'alum-res': bk(p => { thin(p); mound(p, 0xf2e6c4, 0.86, 0.52, { grain: 0.09, n: 240 }); }),
  'alum-cold': bk(p => { thin(p); mound(p, 0xf2e6c4, 0.8, 0.46, { grain: 0.085 }); const t = thermometer(p, 0.55, 1.6, 0.25, 1.9); t.rotation.z = -0.12; return { th: [0.75, 2.6, 0.3], layer: [-0.3, 0.3, 0.7] }; }, { view: [4.6, 5.4], look: [0, 1.6, 0] }),
  'alum-warm': bk(p => { done(p); const t = thermometer(p, 0.55, 1.6, 0.25, 1.9); t.rotation.z = -0.12; steam(p, -0.2, 1.9, 0.2, 5, 0.55, 0xc4d3da); return { th: [0.75, 2.6, 0.3] }; }, { view: [4.6, 5.4], look: [0, 1.6, 0] }),
  'alum-cooled': bk(p => { done(p); crystals(p, 0, 0.08, 0, { r: 0.82, n: 70, s: 0.1 }); const t = thermometer(p, 0.55, 1.6, 0.25, 1.9); t.rotation.z = -0.12; return { layer: [0.3, 0.3, 0.8] }; }, { view: [4.6, 5.4], look: [0, 1.6, 0] }),
  // ── 진하기
  'sweet-1': sweet(0),
  'sweet-2': sweet(1),
  'sweet-3': sweet(2),
  'egg-water': floatIn(egg, 0.38, WATER),
  'egg-mid': floatIn(egg, 0.9, SALT1),
  'egg-high': floatIn(egg, 1.72, SALT2),
  'tom-water': floatIn(tom, 0.4, WATER),
  'tom-mid': floatIn(tom, 1.0, SALT1),
  'tom-high': floatIn(tom, 1.73, SALT2),
  'hydro-1': hydroIn(0.12, WATER),
  'hydro-2': hydroIn(0.45, SALT1),
  'hydro-3': hydroIn(0.82, SALT2),
  'more-solute': bk(p => { solution(p, 0, 0, { level: 1.55, color: brown[1][0], top: brown[1][1], opacity: 0.68 }); falling(p, 0.1, 1.6, 3.1, 30, POWDER.brown, 0.32, 0.05); spoon(p, 0.35, 3.1, 0, { rot: [0, 0, -0.55], load: POWDER.brown, len: 1.8 }); }, { view: [6.2, 6.6], look: [0.4, 2.1, 0] }),
  'more-water': bk(p => { solution(p, 0, 0, { level: 1.55, color: brown[1][0], top: brown[1][1], opacity: 0.68 }); const g = grp(p, 0.55, 2.9, 0); g.rotation.z = 1.95; const c = cylinder(g, 0, 0, { r: 0.34, h: 2.2, level: 1.1 }); c.position.y = -1.0; tube(p, [[-0.2, 2.9, 0], [-0.3, 2.3, 0], [-0.3, 1.6, 0]], 0.07, tr(0x8fd0ee, 0.8), { n: 30 }); return { pour: [-0.3, 2.3, 0] }; }, { view: [5.6, 6.2], look: [0.2, 2, 0] }),
  // ── 생활 용액
  'life-ion': one(p => { ionBottle(p, 0, 0); return { top: [0, 3.0, 0] }; }, { view: [3.2, 4], look: [0, 1.6, 0] }),
  'life-hand': one(p => { S.sanitizer(p, 0, 0); return { top: [0, 3, 0] }; }, { view: [5, 5.4], look: [0, 2.1, 0] }),
  'life-ringer': one(p => { ringer(p, -0.5, 0); return { bag: [0, 4.0, 0.3] }; }, { view: [4.6, 6.6], look: [0.4, 2.8, 0] }),
  'life-vinegar': one(p => { vinegar(p, 0, 0); return { top: [0, 3.0, 0] }; }, { view: [3, 4], look: [0, 1.6, 0] }),
  'life-wash': one(p => { detergent(p, 0, 0); return { top: [0, 2.8, 0] }; }, { view: [3.4, 4], look: [0, 1.5, 0] }),
  'life-sea': one(p => { seaJar(p, 0, 0); return { water: [0.4, 0.9, 0.7], sand: [0, 0.1, 0.8] }; }, { view: [3.4, 3.2], look: [0, 1.1, 0] }),
  // ── 도구
  // ── 융합: 천일염전
  'saltfarm': { elev: 0.55, turn: -0.35, px: 150, view: [20, 12], look: [0.4, 0.4, 0], ground: 0, build: p => {
    box(p, 16, 0.3, 9.4, matte(0xa9865a), 0, -0.2, 0, 0.1);
    const pan = (x, z, w, d, color, salt) => { box(p, w, 0.06, d, matte(color, { roughness: 0.25, metalness: 0.15 }), x, 0.02, z, 0.01); for (const k of [-1, 1]) { box(p, w + 0.16, 0.18, 0.12, matte(0x6e5234), x, 0.09, z + k * d / 2, 0.03); box(p, 0.12, 0.18, d, matte(0x6e5234), x + k * w / 2, 0.09, z, 0.03); } if (salt) N(salt, i => heap(p, x - w * 0.35 + w * 0.7 * ((i % 3) / 2), 0.04, z - d * 0.3 + d * 0.6 * Math.floor(i / 3), { r: 0.36, h: 0.34, color: 0xffffff, grain: 0.06, n: 60 })); };
    pan(-5.2, -2.2, 4.4, 3.6, 0x4f86a6); pan(-5.2, 2.0, 4.4, 3.8, 0x5f95b0);
    pan(-0.4, -2.2, 4.4, 3.6, 0x86afc0); pan(-0.4, 2.0, 4.4, 3.8, 0x9fc0cc);
    pan(4.5, -0.1, 4.6, 7.6, 0xcfdde0, 6);
    child(p, 3.1, 2.4, { turn: 0.8, shirt: 0x8a4a2a, hands: [[0.1, 1.15, 0.55], [0.35, 1.05, 0.7]] }); line(p, [3.45, 1.15, 2.85], [5.1, 0.12, 3.2], matte(0x8b6a3e), 0.06); box(p, 0.16, 0.2, 1.1, matte(0x8b6a3e), 5.15, 0.14, 3.2, 0.03);
    box(p, 2.6, 1.2, 1.5, matte(0x8f8578), 6.6, 0.6, -4.1, 0.05); const roof = box(p, 2.9, 0.18, 1.9, matte(0x4f3a2a), 6.6, 1.35, -4.1, 0.05); roof.rotation.z = 0.03;
    return { res: [-5.6, 0.2, -1.8], evap: [-0.6, 0.2, 2.4], cryst: [4.2, 0.3, -0.6], salt: [5.6, 0.5, -0.6], shed: [6.6, 1.6, -4.1], rake: [5.1, 0.2, 3.2] }; } },
  // ── 융합: 사해. 뒤에는 이어진 메마른 산줄기, 앞에는 넓은 물, 물가에 소금 덩어리
  'deadsea': { bleed: true, elev: 0.27, turn: 0, px: 150, view: [18, 7.4], look: [0, 1.5, 0], ground: 0, build: p => {
    const sky = mesh(p, new THREE.PlaneGeometry(90, 40), new THREE.MeshBasicMaterial({ color: 0xd3e7f1, toneMapped: false }), 0, 6, -12); sky.userData.noShadow = true;
    const coast = x => -1.7 + fbm(x * 0.45, 3) * 1.3;
    const h = (x, z) => { const d = coast(x) - z; if (d < 0) return -0.5 * cl(-d * 1.5) - 0.02; const up = ss(0.9, 3.6, d), gully = Math.abs(noise(x * 1.25 + fbm(z, x) * 1.5, z * 0.35) - 0.5); return 0.04 + 0.1 * cl(d) + 0.72 * up * Math.max(0.3, 1.35 + fbm(x * 0.42 + 4, z * 0.45) * 4.2 + fbm(x * 1.3, z * 1.1) * 1.3 - (0.5 - gully) * 1.1); };
    land(p, { w: 30, d: 22, n: 320, h, base: -0.8, water: () => 0, wcolor: (x, z) => new THREE.Color(0x2f8fa6).lerp(new THREE.Color(0xa8dcd8), cl(1 - (z - coast(x)) * 0.55)).lerp(new THREE.Color(0xc4e6e8), 0.25 * ss(0.62, 0.8, noise(x * 1.3, z * 6))), color: (x, z, y, sl) => y < 0.28 ? new THREE.Color(0xdcc39a).lerp(new THREE.Color(0xf4ecda), cl(1 - (coast(x) - z) * 1.6)) : new THREE.Color(0xc99a68).lerp(new THREE.Color(0xddb884), cl(0.5 + fbm(x * 0.7, y * 3) * 2)).lerp(new THREE.Color(0x8f6647), ss(0.6, 1.8, sl) * 0.85).lerp(new THREE.Color(0x7d5636), cl((0.2 - Math.abs(noise(x * 1.25 + fbm(z, x) * 1.5, z * 0.35) - 0.5)) * 4) * ss(0.5, 1.2, y) * 0.55) });
    N(34, i => { const x = -10 + i * 0.6 + seed(i) * 0.5, r = 0.1 + 0.34 * seed(i + 7) * seed(i + 2) + (i % 9 === 4 ? 0.3 : 0); crystals(p, x, 0.0, coast(x) - 0.12 + (seed(i + 3) - 0.5) * 0.45, { r, n: 8 + Math.round(r * 30), s: 0.07 + r * 0.22 }); });
    for (const [x, dz, r] of [[-5.4, 1.1, 0.4], [-4.7, 1.4, 0.22], [5.6, 0.8, 0.55], [6.5, 1.1, 0.26]]) crystals(p, x, -0.02, coast(x) + dz, { r, n: 18, s: 0.08 + r * 0.2 });
    const g = grp(p, -0.6, 0.12, 1.1), skin = matte(0xf0c49c), suit = paint(0x2f6b4a); g.scale.setScalar(1.15);
    const cap = (a, b, r, m) => { const u = new THREE.Vector3(...a), v = new THREE.Vector3(...b), c = mesh(g, new THREE.CapsuleGeometry(r, u.distanceTo(v), 8, 20), m); c.position.lerpVectors(u, v, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.sub(u).normalize()); return c; };
    cap([-0.8, 0.12, 0], [0.5, 0.06, 0], 0.4, suit); ball(g, -1.6, 0.34, 0, 0.42, 0.44, 0.42, skin); ball(g, -1.7, 0.5, -0.04, 0.44, 0.34, 0.46, matte(0x3a2b22));
    for (const s of [-1, 1]) { cap([0.55, 0.06, s * 0.2], [1.6, 0.3, s * 0.28], 0.17, skin); cap([1.6, 0.3, s * 0.28], [2.55, 0.1, s * 0.3], 0.14, skin); ball(g, 2.75, 0.18, s * 0.3, 0.16, 0.24, 0.13, skin); cap([-0.75, 0.22, s * 0.44], [-0.45, 0.75, s * 0.55], 0.12, skin); cap([-0.45, 0.75, s * 0.55], [0.1, 1.05, s * 0.32], 0.1, skin); }
    const paperB = box(g, 0.07, 0.85, 1.15, matte(0xfdfbf4), 0.16, 1.28, 0, 0.01); paperB.rotation.z = -0.35; for (let i = 0; i < 5; i++) { const l = box(g, 0.01, 0.04, 0.8, matte(0x8d8476), 0.21 - i * 0.04, 1.54 - i * 0.12, 0, 0.002); l.rotation.z = -0.35; }
    N(12, i => { const x = -3.6 + i * 0.55; hush(line(p, [x, 0.02, 2.0 + sin(i * 0.9) * 0.15], [x + 0.32, 0.02, 2.0 + sin(i * 0.9) * 0.15], matte(0xd8f0f2), 0.018)); });
    return { paper: [-0.35, 1.75, 1.1], shore: [5.6, 0.25, coast(5.6) + 0.8] }; } },
  // ── 만들기: 빨대 비중계
  'make1': one(p => { const s = grp(p, -0.3, 0.14, -0.3); const st = od(cyl(s, 0.12, 0.12, 3.6, tr(0xfaf3dc, 0.95), 0, 0, 0), 2); st.rotation.z = H; ball(p, -1.2, 0.34, 0.9, 0.55, 0.36, 0.5, matte(0x3f9a63)); const pen = grp(p, 1.0, 0.14, 0.9); cyl(pen, 0.13, 0.13, 1.8, paint(0x2f5f96), 0, 0, 0).rotation.z = H; cyl(pen, 0.1, 0.02, 0.35, paint(0x26241f), 1.05, 0, 0).rotation.z = H; return {}; }, { elev: 0.65, view: [5, 3.2], look: [0, 0.2, 0] }),
  'make2': one(p => { hydro(p, -0.3, 0, 0, { len: 2.6, clay: false }); ball(p, 0.9, 0.28, 0.5, 0.36, 0.28, 0.34, matte(0x3f9a63)); ball(p, -0.3, 0.14, 0, 0.26, 0.2, 0.26, matte(0x3f9a63)); return {}; }, { view: [4, 4], look: [0.2, 1.4, 0] }),
  'make3': one(p => { const g = grp(p, 0, 0.14, 0); g.rotation.z = H; hydro(g, 0, -1.6, 0, { len: 2.8 }); const pen = grp(p, 0.2, 0.55, 0.3); pen.rotation.z = -0.6; cyl(pen, 0.14, 0.14, 1.6, paint(0x2f5f96), 0, 0.85, 0); cyl(pen, 0.02, 0.12, 0.35, paint(0x26241f), 0, -0.1, 0); return {}; }, { elev: 0.3, view: [5, 3.2], look: [0, 0.8, 0] }),
  'make4': one(p => { [[-2.3, WATER, 0.12], [0, SALT1, 0.45], [2.3, SALT2, 0.82]].forEach(([x, [c, t, o], y]) => { const b = beaker(p, x, 0, 0, { r: 0.9, h: 2.4, marks: false }); pool(b, 0.84, 0.07, 1.8, { color: c, top: t, opacity: o }); hydro(b, 0, y, 0, { len: 2.7 }); }); return {}; }, { view: [8, 5], look: [0, 1.8, 0] }),
};
