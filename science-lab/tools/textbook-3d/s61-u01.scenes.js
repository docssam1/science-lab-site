// 6-1 1단원 「산과 염기」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 이름표가 가리킬 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as A from './parts-water.js';
import * as K from './parts-gas.js';
import * as S from './parts-s51-u03.js';
import * as U from './parts-s61-u01.js';
import { dropper } from './parts-s52-u01.js';
import { fish } from './parts-s42-u02.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh } = P;
const { beaker, pool, ball, seed, cloud, steam, drop, dish } = A;
const { N, tr, od, hush, hoop, vessel } = K;
const { solution, haze, spoon } = S;
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
const one = (build, o = {}) => ({ elev: 0.24, turn: 0, px: 220, view: [5, 5.6], look: [0, 1.6, 0], ground: 0.2, ...o, build });
const bk = (f, o = {}) => one(p => { const r = f(p) || {}; return { surf: [0.8, 1.55, 0.5], bottom: [0.3, 0.3, 0.8], mouth: [0, 2.4, 0], ...r }; }, { view: [4.2, 5], look: [0, 1.5, 0], ...o });
const liquid = (color, top, opacity, more) => bk(p => { const b = solution(p, 0, 0, { level: 1.6, color, top, opacity }); if (more) more(b); });
const bubbly = b => { for (let i = 0; i < 46; i++) { const a = i * 2.39996, k = 0.88 * Math.sqrt(seed(i + 4)), y = 0.2 + 1.3 * seed(i + 11), r = 0.025 + 0.035 * seed(i); od(torus(b, r, 0.008, tr(0x4f8fae, 0.9), k * cos(a), y, k * sin(a)), 9); } };
const foam = b => { for (let i = 0; i < 90; i++) { const a = i * 2.39996, k = 0.86 * Math.sqrt(seed(i + 2)), r = 0.07 + 0.1 * seed(i + 5); od(ball(b, k * cos(a), 1.62 + 0.16 * seed(i + 8), k * sin(a), r, r * 0.85, r, tr(0xffffff, 0.8)), 8); } };
const inLiquid = (color, top, opacity, build, at = {}) => bk(p => { const b = solution(p, 0, 0, { level: 1.6, color, top, opacity, marks: false }); build(b); return { thing: [0.1, 0.45, 0.7], ...at }; });
const CL = [0xcfe6ee, 0xeaf6f9, 0.24];
const eggshells = b => { U.shellPiece(b, -0.1, 0.32, 0.25, { s: 1.15, rot: [0.5, 0.3, 0.2] }); U.shellPiece(b, 0.4, 0.22, -0.2, { s: 0.9, rot: [2.4, 1.1, 0.3] }); };
const marbles = b => { U.marble(b, -0.2, 0.36, 0.15, 0.46, 1); U.marble(b, 0.42, 0.27, 0.3, 0.3, 3); };
const bath = (color, level = 1.6, o = 0.82) => p => { const b = solution(p, 0, 0, { level, color, top: color, opacity: o, marks: false }); return b; };
const mixAt = c => bk(p => { bath(c)(p); }, { view: [4.2, 5] });
const tubeAt = (color, x = 0, o = {}) => one(p => { const g = tr(0x9fc6d6, 0.9); U.testTube(p, x, 0.04, 0, { color, ...o }); return { liq: [0.3, 1.0, 0.3], mouth: [0, 2.9, 0] }; }, { view: [1.8, 3.8], look: [0, 1.5, 0], elev: 0.2 });
const litmus = (b, r) => one(p => { U.tile(p, 3.0, 3.0); U.strip(p, -0.65, 0.19, 0, U.LIT.blue, { wet: b }); U.strip(p, 0.65, 0.19, 0, U.LIT.red, { wet: r }); if (b !== null) { U.puddle(p, -0.65, 0.23, 0.72, 0.2, 0xdff1f6, 0.45); U.puddle(p, 0.65, 0.23, 0.72, 0.2, 0xdff1f6, 0.45); } return { blue: [-0.65, 0.22, -0.75], blueWet: [-0.65, 0.24, 0.75], red: [0.65, 0.22, -0.75], redWet: [0.65, 0.24, 0.75] }; }, { elev: 0.95, view: [3.8, 3.6], look: [0, 0.2, 0] });
const plate = colors => one(p => { const at = U.wells(p, colors); return Object.fromEntries(at.map((q, i) => ['w' + (i + 1), q])); }, { elev: 0.9, view: [5.8, 3.6], look: [0, 0.2, 0] });
const W = [0xd0306a, 0xd8204f, 0xc04a96, 0xd8204f, 0x2f9a78, 0x3d5fbd, 0x2f9a78, 0xcdbb1e];

export const SCENES = {
  // ── 단원 열기
  'opener': { bleed: true, elev: 0.2, turn: 0.1, px: 170, view: [14.2, 11.4], look: [0, 3.45, 0], ground: 0, build: p => {
    box(p, 60, 0.4, 40, matte(0x96704e, { roughness: 0.62 }), 0, -0.2, 9, 0.05); for (let i = -5; i <= 9; i++) box(p, 60, 0.01, 0.025, matte(0x7c5737), 0, 0.006, i * 1.15, 0);
    const flatm = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); const wall = mesh(p, new THREE.PlaneGeometry(90, 60), flatm(0xe6e5da), 0, 10, -8); wall.userData.noShadow = true;
    const slab = (x, y, w, h, c, z) => { const m = mesh(p, new THREE.PlaneGeometry(w, h), flatm(c), x, y, z); m.userData.noShadow = true; };
    slab(3.6, 6.2, 5.9, 4.5, 0xb9986f, -7.9); slab(3.6, 6.2, 5.5, 4.1, 0xc3dce6, -7.86); slab(3.6, 4.9, 5.5, 1.5, 0xaac69c, -7.83); slab(3.6, 6.2, 0.18, 4.1, 0xf4efe2, -7.8); slab(3.6, 6.5, 5.5, 0.16, 0xf4efe2, -7.78);
    for (const y of [5.0, 7.2]) box(p, 4.6, 0.2, 0.9, matte(0x8a6542), -4.0, y, -7.5, 0.04);
    [[-5.6, 5.1, 0x6f9a86], [-4.3, 5.1, 0xc99a3a], [-3.0, 5.1, 0x7b8fb0]].forEach(([x, y, c]) => { const g = grp(p, x, y, -7.4); U.flask(g, 0, 0, { color: c, s: 0.6 }); });
    [-5.2, -3.9, -2.7].forEach((x, i) => { const g = grp(p, x, 7.3, -7.4); const b = beaker(g, 0, 0, 0, { r: 0.45, h: 1.1, marks: false }); pool(b, 0.41, 0.05, 0.4 + i * 0.18, { color: 0xbfe0ee, opacity: 0.6 }); });
    const r = grp(p, 1.0, 0, -1.6); r.scale.setScalar(1.22); const xs = U.rack(r, 6); xs.forEach((x, i) => U.testTube(r, x, 0.2, 0, { color: U.CAB[i], level: 1.9 }));
    U.cabbage(p, 5.0, 0.9, 1.3); U.cabbage(p, 3.5, 2.5, 0.7, { half: true });
    solution(p, -4.4, -0.2, { level: 1.9, r: 1.25, h: 3.0, color: 0x7a44a0, top: 0xa87cc4, opacity: 0.8 }); dropper(p, -2.9, 3.0, 0.9, { rot: 0.55, color: 0x7a44a0, s: 1.1 });
    U.strip(p, -1.2, 0.03, 2.4, U.LIT.blue, { wet: U.LIT.red, rot: -0.9 }); U.strip(p, -0.6, 0.03, 3.1, U.LIT.red, { wet: U.LIT.blue, rot: -1.2 }); U.goggles(p, 1.3, -0.05, 2.8, 1.1, { turn: -0.2 }); U.scallop(p, -3.6, 0.25, 2.7, 0.7, { tilt: -1.35 }); U.marble(p, -5.2, 0.25, 2.1, 0.38, 2); } },
  // ── 여러 가지 용액
  'sol-vinegar': liquid(0xe2ca72, 0xf0dea0, 0.55),
  'sol-lemon': liquid(0xf0d248, 0xf8e68a, 0.88),
  'sol-cider': liquid(0xd4e9ee, 0xeef8fa, 0.3, bubbly),
  'sol-glass': liquid(0x3fa9e6, 0x8fd0f2, 0.55),
  'sol-soap': liquid(0xe9ebe2, 0xf7f8f2, 0.92, foam),
  'sol-lime': liquid(...CL),
  'sol-hcl': liquid(...CL),
  'sol-naoh': liquid(...CL),
  // ── 리트머스 종이
  'lit-dry': litmus(null, null),
  'lit-acid': litmus(U.LIT.red, 0xb9444f),
  'lit-base': litmus(0x44599f, U.LIT.blue),
  'lit-drop': one(p => { U.tile(p, 2.6, 2.8); U.strip(p, -0.3, 0.19, 0.1, U.LIT.blue, { wet: U.LIT.red }); U.puddle(p, -0.3, 0.23, 0.8, 0.22, 0xdff1f6, 0.45); dropper(p, -0.3, 0.95, 0.85, { rot: -0.6, color: 0xbfe0ee, fill: 0.7 }); drop(p, -0.3, 0.6, 0.85, 0.09); return { paper: [-0.3, 0.22, -0.6], tip: [-0.2, 1.1, 0.85], wet: [-0.3, 0.24, 0.8] }; }, { elev: 0.55, view: [6, 6.4], look: [0.3, 1.7, 0], ground: 0 }),
  // ── 시험관
  'tube-clear': tubeAt(U.CLEAR, 0, { opacity: 0.35 }),
  'tube-pink': tubeAt(U.PINK),
  'tube-red': tubeAt(U.CAB[0]),
  'tube-rose': tubeAt(U.CAB[1]),
  'tube-green': tubeAt(U.CAB[4]),
  'tube-yellow': tubeAt(U.CAB[5]),
  'cab-row': one(p => { const xs = U.rack(p, 6); xs.forEach((x, i) => U.testTube(p, x, 0.2, 0, { color: U.CAB[i] })); return Object.fromEntries(xs.map((x, i) => ['t' + (i + 1), [x, 2.3, 0.3]])); }, { elev: 0.16, view: [7.8, 4.4], look: [0, 1.6, 0] }),
  // ── 붉은 양배추 지시약
  'cabbage': one(p => { U.cabbage(p, -0.7, -0.2, 1); U.cabbage(p, 1.3, 0.6, 0.68, { half: true }); return { head: [-0.7, 1.9, 0], cut: [1.3, 0.75, 0.7] }; }, { view: [5, 3.4], look: [0.1, 1, 0], elev: 0.28 }),
  'cab-brew': bk(p => { const b = solution(p, 0, 0, { level: 1.7, color: 0x8b54ae, top: 0xab7fc6, opacity: 0.5, marks: false }); U.shreds(b, 0, 0.15, 0, 0.82, 120); steam(p, 0, 2.5, 0, 10, 0.8); return { leaf: [0.4, 0.4, 0.7], water: [0.9, 1.3, 0.4], steam: [0, 3.4, 0] }; }, { view: [4.6, 5.8], look: [0, 2.0, 0] }),
  'cab-juice': liquid(0x6f3b98, 0x9a6cba, 0.86),
  // ── 홈판
  'wells-cab': plate(W),
  // ── 안전
  'safety': one(p => { U.goggles(p, -1.3, 0, 0.1, 1.15, { turn: 0.12 }); U.mitt(p, 1.2, 0.1, { turn: -0.15 }); U.mitt(p, 2.6, 0.2, { turn: 0.2, flip: -1 }); return { eye: [-1.3, 1.2, 0.1], hand: [1.9, 0.3, 0.1] }; }, { elev: 0.6, view: [7.2, 4], look: [0.4, 0.4, 0] }),
  // ── 산성 용액, 염기성 용액에 넣은 물질
  'egg-hcl': inLiquid(...CL, b => { eggshells(b); U.fizz(b, 0, 0.4, 1.55, 0.1, { n: 50, w: 0.8, s: 0.055 }); }, { bubble: [0.35, 1.2, 0.5] }),
  'egg-naoh': inLiquid(...CL, eggshells),
  'marble-hcl': inLiquid(...CL, b => { marbles(b); U.fizz(b, 0, 0.55, 1.55, 0.1, { n: 50, w: 0.8, s: 0.055 }); }, { bubble: [0.35, 1.25, 0.5] }),
  'marble-naoh': inLiquid(...CL, marbles),
  'white-hcl': inLiquid(...CL, b => { U.curd(b, 0, 0.45, 0, { egg: true, color: 0xeee6c6 }); }),
  'white-naoh': inLiquid(0xe9e6da, 0xf6f3e8, 0.5, b => { U.curd(b, 0, 0.36, 0, { egg: true, soft: true, color: 0xd9d0ac }); U.cloudy(b, 0.93, 0.08, 1.58, 0.14); haze(b, 0.75, 0.7, 1.45, { n: 6, o: 0.55, color: 0xfffdf4 }); }, { haze: [-0.4, 1.3, 0.6] }),
  'tofu-hcl': inLiquid(...CL, b => { U.curd(b, 0, 0.45, 0, { color: 0xebd9a2 }); }),
  'tofu-naoh': inLiquid(0xe9e6da, 0xf6f3e8, 0.5, b => { U.curd(b, 0, 0.36, 0, { soft: true, color: 0xcda440 }); U.cloudy(b, 0.93, 0.08, 1.58, 0.14); haze(b, 0.75, 0.7, 1.45, { n: 6, o: 0.55, color: 0xfffdf4 }); }, { haze: [-0.4, 1.3, 0.6] }),
  // ── 섞기
  'mix-0': mixAt(U.CAB[0]),
  'mix-1': mixAt(U.CAB[1]),
  'mix-2': mixAt(U.CAB[2]),
  'mix-3': mixAt(U.CAB[3]),
  'mix-4': mixAt(U.CAB[4]),
  'mix-add': one(p => { const b = solution(p, 0, 0, { level: 1.5, color: U.CAB[0], top: U.CAB[0], opacity: 0.82, marks: false }); hush(od(ball(b, 0, 1.52, 0, 0.42, 0.03, 0.42, tr(U.CAB[2], 0.95)), 8)); dropper(p, 0, 2.75, 0, { color: 0xe8f4f7, fill: 0.9, s: 0.62 }); drop(p, 0, 2.45, 0, 0.11); drop(p, 0, 2.0, 0, 0.08); return { dropper: [0.15, 4.0, 0], liquid: [0.8, 0.8, 0.6], drop: [0.1, 2.5, 0] }; }, { view: [4.4, 5.8], look: [0, 2.3, 0], elev: 0.2, ground: 0 }),
  'pp-mix-0': mixAt(U.PINK),
  'pp-mix-1': liquid(0xeda0c4, 0xf4bed8, 0.7),
  'pp-mix-2': liquid(...CL),
  // ── 생활 속 이용
  'use-fish': one(p => { lathe(p, [[0, 0.02], [1.9, 0.02], [2.2, 0.26], [2.27, 0.27], [2.1, 0.34], [1.8, 0.16], [0, 0.14]], paint(0xf7f5ef, { roughness: 0.15 })).scale.z = 0.75; const f = grp(p, -0.1, 0.45, -0.1); f.rotation.x = -H * 0.86; fish(f, 0, 0, 0, 2.3, { color: 0xc98a3c }); const lemon = (x, z, r) => { const g = grp(p, x, 0.62, z); g.rotation.set(0.15, r, 0.1); cyl(g, 0.46, 0.46, 0.14, paint(0xf2c72c, { roughness: 0.5 })); cyl(g, 0.39, 0.39, 0.145, matte(0xfdf0a8)); for (let i = 0; i < 8; i++) line(g, [0, 0.08, 0], [cos(i * PI / 4) * 0.37, 0.08, sin(i * PI / 4) * 0.37], matte(0xfffbe6), 0.018); }; lemon(0.9, 0.7, 0.3); lemon(-1.2, 0.75, 1.2); return { lemon: [0.9, 0.7, 0.7], fish: [-0.2, 0.75, 0] }; }, { elev: 0.75, view: [5.6, 3.8], look: [0, 0.4, 0] }),
  'use-toilet': one(p => { U.toilet(p, -0.6, 0, 1); U.flask(p, 1.55, 0.6, { color: 0x3f8f68, bent: true, s: 0.85 }); return { bottle: [1.55, 1.4, 1.0], bowl: [-0.6, 1.4, 1.1] }; }, { view: [5.6, 4.8], look: [0.1, 1.8, 0], elev: 0.36, turn: -0.2 }),
  'use-antacid': one(p => { U.flask(p, -0.8, -0.2, { color: 0xf3f0e8, cap: 0x2f6b4a, label: 0xbfdcc8 }); for (const [x, z, r] of [[0.5, 0.5, 0.2], [1.1, 0.2, 1.2], [0.95, 0.9, 0.6]]) { const g = grp(p, x, 0.1, z); g.rotation.y = r; cyl(g, 0.3, 0.3, 0.17, paint(0xfbfaf5)); box(g, 0.5, 0.01, 0.03, matte(0xc9c4b4), 0, 0.09, 0); } return { pill: [1.1, 0.25, 0.3], bottle: [-0.8, 2.2, 0.4] }; }, { view: [4.2, 4], look: [0, 1.3, 0], elev: 0.4 }),
  'use-window': one(p => { const g = grp(p, -0.7, 0, -0.6), w = paint(0xb98a52); box(g, 3.0, 3.4, 0.06, tr(0xbfe3f2, 0.55), 0, 1.9, 0); for (const x of [-1.55, 0, 1.55]) box(g, 0.16, 3.6, 0.2, w, x, 1.9, 0); for (const y of [0.15, 1.9, 3.65]) box(g, 3.25, 0.16, 0.2, w, 0, y, 0); for (const [a, b] of [[-1.3, 3.3], [0.25, 2.9]]) line(g, [a, b - 0.7, 0.06], [a + 0.7, b, 0.06], tr(0xffffff, 0.8), 0.05); U.spray(p, 1.5, 0.5, { s: 0.85 }); return { glass: [-1.4, 2.8, -0.5], spray: [1.5, 1.2, 1.1] }; }, { view: [6.8, 5.8], look: [0, 1.9, 0], elev: 0.2, turn: 0.1, ground: 0 }),
  'use-soap': one(p => { lathe(p, [[0, 0.02], [1.35, 0.02], [1.6, 0.3], [1.5, 0.32], [1.25, 0.14], [0, 0.12]], paint(0xcfe3da, { roughness: 0.15 })).scale.z = 0.75; box(p, 1.8, 0.6, 1.1, paint(0xf2b8a2, { roughness: 0.45 }), 0, 0.48, 0, 0.27).rotation.y = 0.25; for (let i = 0; i < 34; i++) { const a = i * 2.39996, k = 0.2 + 0.75 * seed(i + 3), r = 0.08 + 0.16 * seed(i + 6); od(ball(p, -0.3 + k * cos(a) * 0.9, 0.85 + 0.25 * seed(i), k * sin(a) * 0.5, r, r, r, tr(0xeaf7fb, 0.55)), 5); hush(od(ball(p, -0.3 + k * cos(a) * 0.9 - r * 0.3, 0.85 + 0.25 * seed(i) + r * 0.4, k * sin(a) * 0.5 + r * 0.8, r * 0.18, r * 0.18, r * 0.1, new THREE.MeshBasicMaterial({ color: 0xffffff })), 7)); } return { soap: [0.6, 0.6, 0.6], foam: [-0.5, 1.2, 0.3] }; }, { view: [4, 2.8], look: [0, 0.6, 0], elev: 0.5 }),
  'use-vinegar': one(p => { box(p, 3.2, 0.22, 2.1, matte(0xd9ac6c), 0.5, 0.11, 0.2, 0.08); for (let i = 0; i < 5; i++) line(p, [-0.9, 0.225, -0.5 + i * 0.34], [1.9, 0.225, -0.45 + i * 0.34], matte(0xc1915a), 0.008); torus(p, 0.14, 0.04, matte(0xb47f45), 1.75, 0.23, 0.95).rotation.x = H; const v = grp(p, -1.35, 0, -0.3); U.flask(v, 0, 0, { color: 0xd9a938, cap: 0xc9302a, s: 0.95 }); return { board: [1.0, 0.25, 0.7], bottle: [-1.35, 1.9, 0.2] }; }, { view: [5.4, 4], look: [0, 1.0, 0], elev: 0.45 }),
  // ── 산성화
  'acidrain': { elev: 0.2, turn: 0, px: 170, view: [15, 8.8], look: [0, 3.0, 0], ground: 0, build: p => {
    box(p, 14.4, 0.7, 4.6, matte(0xb59b72), 0, -0.36, 0, 0.14); box(p, 14.4, 0.12, 4.6, matte(0x9aa668), 0, 0.02, 0, 0.05);
    const f = grp(p, -5.0, 0, -0.6); box(f, 3.0, 1.6, 1.8, paint(0xc9b8a4), 0, 0.85, 0, 0.06); for (let i = 0; i < 3; i++) { const t = mesh(f, new THREE.CylinderGeometry(0.01, 0.62, 0.62, 4), matte(0x8a7f72), -0.95 + i * 0.95, 1.95, 0); t.rotation.y = PI / 4; } for (const x of [-0.8, 0.6]) { cyl(f, 0.24, 0.32, 2.3, paint(0xa8553c), x, 2.6, -0.3); cyl(f, 0.3, 0.3, 0.14, matte(0x5a4a42), x, 3.78, -0.3); steam(f, x, 4.0, -0.3, 9, 0.85, 0x8d8a86); } for (let i = 0; i < 4; i++) box(f, 0.4, 0.42, 0.04, matte(0x5d6f7a), -1.05 + i * 0.7, 0.8, 0.92, 0.02);
    const c = grp(p, 1.6, 5.7, -0.6); [[-2.2, 0, 0.75], [-1.2, 0.35, 1.0], [0.1, 0.45, 1.15], [1.4, 0.2, 0.95], [2.4, -0.05, 0.65], [-0.4, -0.15, 0.9], [0.9, -0.15, 0.85]].forEach(([x, y, r]) => ball(c, x, y, 0, r, r * 0.72, r * 0.8, matte(0x9da5ab)));
    for (let i = 0; i < 46; i++) { const x = -0.9 + 5.4 * seed(i + 1), y = 1.4 + 3.3 * seed(i + 33), z = -1.4 + 2.6 * seed(i + 71); line(p, [x, y, z], [x - 0.09, y - 0.36, z], tr(0x4f88ad, 0.85), 0.026); }
    U.deadTree(p, -0.9, -0.5, 1.05); U.deadTree(p, 0.55, 0.7, 0.8); U.pine(p, -2.4, -1.3, 1.0, 0x8a8a52); U.pine(p, 6.3, -1.4, 1.2, 0x8f7b49);
    const w = cyl(p, 1.9, 1.9, 0.05, paint(0x74a9bb, { roughness: 0.15 }), 4.0, 0.11, 0.45, 56); w.scale.z = 0.66; for (const [x, z, r] of [[3.4, 0.6, 0.4], [4.6, 0.2, -0.7]]) { const g = grp(p, x, 0.17, z); g.rotation.y = r; ball(g, 0, 0, 0, 0.3, 0.05, 0.13, matte(0xe9e4d6)); const t = mesh(g, new THREE.ConeGeometry(0.13, 0.2, 3), matte(0xd8d2c2), 0.34, 0, 0); t.rotation.z = H; t.scale.z = 0.3; }
    return { smoke: [-5.6, 4.9, -0.9], cloud: [1.7, 6.0, 0], rain: [2.4, 3.2, 0], tree: [-0.9, 2.6, -0.5], lake: [4.6, 0.2, 1.2] }; } },
  'statue-new': one(p => { box(p, 1.9, 0.5, 1.4, matte(0xbdb7a8), 0, 0.25, 0, 0.07); const m = matte(0xece9e1, { roughness: 0.5 }); lathe(p, [[0, 0.5], [0.72, 0.5], [0.66, 1.0], [0.5, 1.7], [0.62, 1.95], [0.3, 2.2], [0.2, 2.35], [0, 2.35]], m); ball(p, 0, 2.72, 0, 0.44, 0.5, 0.44, m); for (const s of [-1, 1]) { tube(p, [[s * 0.56, 1.95, 0], [s * 0.68, 1.45, 0.2], [s * 0.12, 1.4, 0.66]], 0.13, m); ball(p, s * 0.16, 2.8, 0.4, 0.05, 0.035, 0.03, matte(0x9c978a)); ball(p, s * 0.46, 2.68, 0, 0.08, 0.13, 0.06, m); } ball(p, 0, 2.68, 0.45, 0.055, 0.1, 0.07, m); tube(p, [[-0.15, 2.48, 0.41], [0, 2.45, 0.44], [0.15, 2.48, 0.41]], 0.018, matte(0x9c978a)); ball(p, 0, 3.18, -0.04, 0.24, 0.18, 0.24, m); return { face: [0.2, 2.7, 0.45] }; }, { view: [4, 5.4], look: [0, 1.8, 0], elev: 0.2, turn: 0.2 }),
  'statue-old': one(p => { box(p, 1.9, 0.5, 1.4, matte(0xaaa492), 0, 0.25, 0, 0.07); const m = matte(0xcdc8b8, { roughness: 0.95 }); lathe(p, [[0, 0.5], [0.72, 0.5], [0.64, 1.0], [0.5, 1.7], [0.6, 1.93], [0.3, 2.2], [0.2, 2.35], [0, 2.35]], m); ball(p, 0, 2.72, 0, 0.43, 0.48, 0.43, m); for (const s of [-1, 1]) { tube(p, [[s * 0.55, 1.93, 0], [s * 0.65, 1.45, 0.2], [s * 0.14, 1.4, 0.62]], 0.11, m); ball(p, s * 0.16, 2.8, 0.4, 0.045, 0.012, 0.02, matte(0xb0ab9b)); } ball(p, 0, 3.15, -0.04, 0.2, 0.1, 0.2, m); for (let i = 0; i < 90; i++) { const a = -1.3 + 2.6 * seed(i + 2), y = 0.55 + 1.6 * seed(i + 19), r = y < 1.0 ? 0.68 : y < 1.7 ? 0.57 : 0.54; ball(p, r * sin(a), y, r * cos(a), 0.02 + 0.035 * seed(i), 0.02 + 0.03 * seed(i + 4), 0.012, matte(0x9a9584)); } for (let i = 0; i < 24; i++) { const a = -1.2 + 2.4 * seed(i + 51), y = 2.4 + 0.65 * seed(i + 61); ball(p, 0.42 * sin(a) * (1 - Math.abs(y - 2.72) * 0.5), y, 0.42 * cos(a) * (1 - Math.abs(y - 2.72) * 0.5), 0.02 + 0.02 * seed(i), 0.02, 0.012, matte(0x9a9584)); } return { face: [0.2, 2.7, 0.45] }; }, { view: [4, 5.4], look: [0, 1.8, 0], elev: 0.2, turn: 0.2 }),
  'shell-ok': one(p => { U.scallop(p, 0, 0.3, 0.3, 1.1, { tilt: -0.75 }); return { mid: [0, 1.0, 0] }; }, { view: [4.6, 3.8], look: [0, 0.9, 0], elev: 0.5 }),
  'shell-worn': one(p => { U.scallop(p, 0, 0.3, 0.3, 1.1, { tilt: -0.75, worn: true }); return { mid: [0, 1.0, 0] }; }, { view: [4.6, 3.8], look: [0, 0.9, 0], elev: 0.5 }),
  // ── 융합: 제비꽃, 돌탑
  'violets': one(p => { const b = beaker(p, 0, 0, 0, { r: 0.7, h: 1.7, marks: false, spout: false }); pool(b, 0.64, 0.07, 1.0, { color: 0xbfe4f2, opacity: 0.4 }); U.stemFlower(p, [0, 0.2, 0], [-0.85, 2.6, 0.1], { turn: -0.35 }); U.stemFlower(p, [0.1, 0.2, 0], [0.25, 3.15, -0.1], { turn: 0.1, s: 1.05 }); U.stemFlower(p, [-0.1, 0.2, 0], [0.95, 2.35, 0.3], { turn: 0.45, s: 0.95, color: 0x7d55c4 }); for (const [x, y, rz] of [[-0.55, 1.75, 0.9], [0.6, 1.7, -0.9]]) { const l = ball(p, x, y, 0.1, 0.42, 0.24, 0.05, matte(0x4a7b35)); l.rotation.z = rz; } return { petal: [0.25, 3.5, 0], stem: [0.1, 1.3, 0] }; }, { view: [5, 5.8], look: [0, 2.1, 0], elev: 0.22 }),
  'violet-test': one(p => { const d1 = dish(p, -1.35, 0, 0.95), d2 = dish(p, 1.35, 0, 0.95); od(cyl(d1, 0.86, 0.86, 0.14, tr(0x6a44b0, 0.85), 0, 0.14, 0), 2); od(cyl(d2, 0.86, 0.86, 0.14, tr(0x6a44b0, 0.85), 0, 0.14, 0), 2); hush(od(ball(d2, 0, 0.23, 0, 0.55, 0.02, 0.55, tr(0xd8285a, 0.96)), 8)); U.violet(p, -2.5, 0.2, 1.0, 0.75, { tilt: -1.2 }); dropper(p, 1.35, 1.05, 0, { rot: -0.35, color: 0xe8f4f7, fill: 0.8 }); drop(p, 1.35, 0.62, 0, 0.08); return { a: [-1.35, 0.3, 0.3], b: [1.35, 0.3, 0.3], tip: [1.8, 2.2, 0] }; }, { view: [8.4, 6], look: [0, 1.4, 0], elev: 0.45, ground: 0 }),
  'pagoda': one(p => { U.pagoda(p, 0, 0); return { top: [0.1, 8.6, 0], mid: [0.6, 5.6, 0.6], base: [1.4, 0.5, 1.0] }; }, { view: [7, 12.4], look: [0, 4.8, 0], elev: 0.14, turn: 0.42, px: 150, ground: 0 }),
  'pagoda-glass': one(p => { U.pagoda(p, 0, 0, 0.9); U.shelter(p, 0, 0, { w: 4.3, h: 7.0 }); return { glass: [2.0, 6.0, 1.6], tower: [0, 4.5, 0.8] }; }, { view: [9.4, 14], look: [0, 5, 0], elev: 0.14, turn: 0.42, px: 140, ground: 0 }),
  // ── 창의 탐구
  'make1': one(p => { const b = solution(p, -0.6, 0, { level: 1.3, color: 0x8b54ae, top: 0xab7fc6, opacity: 0.55, marks: false, r: 1.15, h: 1.9 }); U.shreds(b, 0, 0.14, 0, 0.95, 130); U.cabbage(p, 1.7, 0.2, 0.55, { half: true }); steam(p, -0.6, 2.1, 0, 7, 0.7); return { bowl: [-1.6, 1.0, 0.5] }; }, { view: [5.4, 4.6], look: [0.2, 1.5, 0], elev: 0.36 }),
  'make2': one(p => { const d = dish(p, 0, 0, 1.6); od(cyl(d, 1.5, 1.5, 0.14, tr(0x7a44a0, 0.85), 0, 0.14, 0), 2); U.strip(p, -0.35, 0.3, 0, 0x8d63ae, { len: 2.3, w: 0.7, rot: 0.5 }); U.strip(p, 0.55, 0.33, 0.1, 0x9b74ba, { len: 2.3, w: 0.7, rot: -0.2 }); return { paper: [0.55, 0.36, 0.2] }; }, { view: [4.2, 3], look: [0, 0.3, 0], elev: 0.75 }),
  'make3': one(p => { box(p, 3.0, 0.07, 2.2, matte(0x9a7cb8, { roughness: 0.9 }), -0.5, 0.05, 0.1, 0.01); const g = grp(p, -0.5, 0.1, 0.1); for (let i = 0; i < 40; i++) { const t = i / 39 * PI * 2, x = 0.042 * 16 * sin(t) ** 3, z = -0.042 * (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)); if (i < 24) ball(g, x, 0, z, 0.07, 0.012, 0.07, matte(0xd6447c)); } tube(p, [[-0.2, 0.35, 0.2], [0.8, 1.6, 0.6]], 0.07, matte(0xc88b4a)); ball(p, -0.24, 0.3, 0.19, 0.09, 0.17, 0.09, matte(0x8a3a5e)); const c1 = beaker(p, 1.9, 0, -0.5, { r: 0.55, h: 1.2, marks: false, spout: false }); pool(c1, 0.5, 0.07, 0.8, { color: 0xe2ca72, opacity: 0.6 }); const c2 = beaker(p, 2.2, 0, 0.9, { r: 0.55, h: 1.2, marks: false, spout: false }); pool(c2, 0.5, 0.07, 0.8, { color: 0xe9ebe2, opacity: 0.92 }); return { card: [-1.6, 0.1, 0.8], acid: [1.9, 1.2, -0.3], base: [2.2, 1.2, 1.2] }; }, { view: [6.4, 4.4], look: [0.3, 0.6, 0], elev: 0.65 }),
  'make4': one(p => { box(p, 3.4, 0.07, 2.4, matte(0x9a7cb8, { roughness: 0.9 }), 0, 0.05, 0, 0.01); const dot = (x, z, r, c) => ball(p, x, 0.09, z, r, 0.012, r, matte(c)); for (const [cx, cz] of [[-0.75, -0.25], [0.75, -0.45]]) { for (let k = 0; k < 6; k++) dot(cx + 0.27 * cos(k * PI / 3), cz + 0.27 * sin(k * PI / 3), 0.19, 0xd6447c); dot(cx, cz, 0.15, 0xc7c23a); line(p, [cx, 0.095, cz + 0.4], [cx + 0.08, 0.095, 1.0], matte(0x3f8f78), 0.055); for (const s of [-1, 1]) { const l = ball(p, cx + 0.04 + s * 0.24, 0.092, 0.68, 0.23, 0.012, 0.09, matte(0x3f8f78)); l.rotation.y = -s * 0.6; } } return { flower: [-0.75, 0.1, -0.45], leaf: [1.02, 0.1, 0.68] }; }, { view: [4.2, 3.2], look: [0, 0.2, 0], elev: 0.9 }),
};
