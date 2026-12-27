// 고1 통합과학2 1단원 「변화와 다양성」 3D 장면
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as E from './parts-h2-u01.js';
import * as A from './parts-land.js';
import * as F from './parts-s51-u01.js';
import * as R from './parts-h2-u01-rock.js';
import * as L from './parts-h2-u01-life.js';
import * as V from './parts-h2-u01-evo.js';
import * as C from './parts-h2-u01-eco.js';
import * as K from './parts-h2-u01-chem.js';
import * as X from './parts-h2-u01-extra.js';
import * as MT from './parts-m31-u02.js';
import * as G3 from './parts-m31-u03-misc.js';
import * as H1 from './parts-h1-u02.js';
import * as H11 from './parts-h1-u01.js';
import * as T22 from './parts-m22-u02.js';
import * as M22 from './parts-m22-u01.js';
const { grp } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, hypot, abs, max, min, sqrt } = Math;
const { ss, fbm, N } = A;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.3, px: 220, view: [8, 6], look: [0, 1.2, 0], ground: 0.18, ...o, build });
const fos = (build, o = {}) => one(build, { elev: 0.95, turn: 0.1, view: [5.2, 4.1], look: [0, 0.3, 0], px: 300, ground: 0, ...o });
const strat = (build, o = {}) => one(build, { elev: 0.22, turn: -0.3, view: [8, 6.4], look: [0, 2.1, 0], px: 180, ground: 0.2, ...o });
const INK = {}, ink = (k, f) => INK[k] ||= f();
const slab = (p, o) => F.slab(p, { w: 4.3, d: 3.4, ...o });
const grapt = w => { const f = ink('grapt', R.graptInk); return (x, z) => { const v = f(x / w + 0.5, z / (w * 0.769) + 0.5); return [0.012 * v, 0.95 * v]; }; };
const fern = w => { const f = ink('fern', F.fernInk); return (x, z) => { const v = f(x / w + 0.5, z / (w * 0.625) + 0.5); return [0.02 * v, 0.9 * v]; }; };
const track = (list, w) => { const f = ink('tr', () => R.theroInk(list)); return (x, z) => { const v = f(x / w + 0.5, z / (w * 2 / 3) + 0.5); return [-0.22 * ss(0.15, 0.9, v) + 0.06 * ss(0.02, 0.2, v) * (1 - ss(0.2, 0.5, v)), 0.45 * v]; }; };
const wide = (build, o = {}) => { const c = { bleed: true, elev: 0.15, turn: 0, px: 190, view: [8.8, 6.6], look: [0, 2.7, 0], ground: 0.12, ...o }; return { ...c, build: p => build(p, { ly: c.look[1], e: c.elev, h: c.view[1] }) }; };

function dropperAt(g) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xbfe4f2, roughness: 0.08, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
  P.lathe(g, [[0, 0.02], [0.4, 0.02], [0.46, 0.08], [0.46, 0.95], [0.38, 1.1], [0.2, 1.2], [0.2, 1.36]], m, 0, 0, 0, 64).renderOrder = 5;
  P.lathe(g, [[0, 0.06], [0.4, 0.06], [0.43, 0.1], [0.43, 0.66], [0, 0.66]], new THREE.MeshPhysicalMaterial({ color: 0xcfeaf4, roughness: 0.05, transparent: true, opacity: 0.55, depthWrite: false }), 0, 0, 0, 64).renderOrder = 3;
  P.cyl(g, 0.23, 0.23, 0.2, P.matte(0x23282e), 0, 1.42, 0);
  P.lathe(g, [[0.11, 1.52], [0.1, 1.68], [0.15, 1.84], [0.14, 2.02], [0.07, 2.1], [0, 2.11]], P.matte(0x8a2f24, { roughness: 0.45 }), 0, 0, 0, 40);
  P.lathe(g, [[0.035, 0.12], [0.06, 0.3], [0.065, 1.33]], m, 0, 0, 0, 20).renderOrder = 4;
  P.box(g, 0.55, 0.34, 0.02, P.matte(0xf6f1e2), 0, 0.42, 0.46, 0.01);
}

const head = o => one(p => { V.finch(p, o); return { beak: [-0.76 - o.L * 0.5, 1.64, o.W], eye: [-0.42, 1.95, 0.66] }; }, { elev: 0.08, turn: -0.2, view: [3.7, 3.3], look: [-0.45, 1.4, 0], px: 320, ground: 0 });
const dish = col => one(p => { V.petri(p, { colonies: col }); return { dish: [0, 0.45, 2], center: [0, 0.3, 0] }; }, { elev: 0.98, turn: 0, view: [4.5, 4.0], look: [0, 0.15, 0], px: 280, ground: 0.14 });

const lab = (build, o = {}) => one(build, { elev: 0.3, turn: -0.18, ground: 0.16, ...o });

export const SCENES = {
  'ev-volcano': one(p => { A.land(p, { w: 9, d: 6, n: 180, base: -0.5, h: (x, z) => 0.03 + 0.06 * fbm(x, z), color: (x, z) => fbm(x * 2, z * 2) > 0 ? 0x86a65b : 0x739a4d }); const v = grp(p, 0, 0.02, -0.3); A.volcano(v, { R: 2.9, top: 2.4, vent: 0.4, lava: [[1.2, 2.0, 0.07], [2.1, 1.6, 0.055]] }); A.plume(p, 0, 2.5, -0.3, 0.8, { lean: 0.8 }); A.bombs(p, 0, 2.5, -0.5, 10, 0.6); return { crater: [0, 2.4, -0.3] }; }, { view: [11, 8.2], look: [0.2, 2.2, -0.2], px: 120, elev: 0.2, turn: 0 }),
  'ev-meteor': one(p => { MT.meteor(p); }, { elev: 0, turn: 0, view: [6.4, 4.4], look: [0, 0, 0], px: 130, ground: 0 }),
  'ev-glacier': one(p => { G3.glacier(p); }, { view: [17, 12.6], look: [0, 1.0, 0], elev: 0.55, turn: -0.18, px: 90 }),
  'ev-sea': one(p => { const hh = (x, z) => 0.75 - 0.34 * x + 0.09 * fbm(x * 1.3, z * 1.3) + 0.03 * fbm(x * 5, z * 5); A.land(p, { w: 8, d: 5, n: 190, base: -0.9, h: hh, color: (x, z, y) => { if (abs(y - 1.15) < 0.09) return 0xe3d2a2; if (y < 0.36) return 0xd9c48d; if (y < 1.1) return fbm(x * 3, z * 3) > 0 ? 0xb9a67c : 0xa8956c; return fbm(x * 2, z * 2) > 0 ? 0x86a65b : 0x739a4d; }, water: () => 0.2, wcolor: () => 0x3d86b8 }); return { now: [1.6, 0.22, 2.5], old: [-1.18, 1.16, 2.5] }; }, { view: [10.5, 6.6], look: [0, 0.5, 0], px: 150, elev: 0.34, turn: -0.16 }),
  'open': wide(E.openSea, { view: [10.4, 10.0], look: [0, 3.55, 0], elev: 0.16 }),
  'era-pre': wide(E.preSea, {}),
  'era-paleo': wide(E.paleoSea, { look: [0, 3.05, 0], view: [9.2, 7.2] }),
  'era-meso': wide(E.mesoLand, { look: [0, 2.55, 0] }),
  'era-ceno': wide(E.cenoLand, { look: [0, 2.45, 0] }),
  'fos-trilo': fos(p => { const y = slab(p, { c: 0xa79a83, dark: 0x5d4c3c, sd: 3.3, R: (x, z) => { const q = hypot(x * 1.15, z * 0.9); return [0.05 * ss(1.55, 1.2, q), 0.22 * ss(1.6, 1.1, q)]; } }); const g = grp(p, 0, y(0, 0) + 0.02, 0); g.rotation.y = 0.45; F.trilo(g, 1.3, { c: 0x4a3c30, hi: 0x9a8470, rough: 0.45 }); return { fossil: [0.3, 0.9, 0.3] }; }),
  'fos-ammo': fos(p => { const y = slab(p, { c: 0x9c9a92, dark: 0x5d4c3c, sd: 6.3 }); const g = grp(p, 0.1, y(0, 0) + 0.06, 0); g.rotation.y = 0.7; F.ammo(g, 1.28); return { fossil: [0.6, 0.8, 0.2] }; }),
  'fos-numm': fos(p => { const y = slab(p, { c: 0xd2c6a8, dark: 0x6d5a40, sd: 2.6 }); [[-0.95, -0.55, 0.62, true], [0.55, -0.05, 0.78, true], [-0.55, 0.75, 0.5, false], [1.35, -0.85, 0.42, false], [0.0, -1.05, 0.34, false], [1.45, 0.65, 0.46, false], [-1.55, 0.35, 0.34, false], [0.55, 1.05, 0.3, false], [-0.1, 0.2, 0.2, false], [-1.45, -1.1, 0.22, false], [1.0, 0.95, 0.18, false]].forEach(([x, z, r, cut], i) => R.nummulite(p, x, y(x, z) + 0.02, z, r, { cut, turn: i * 1.7, tilt: cut ? 0.02 : 0.1 * sin(i * 3), sink: cut ? 0.35 : 0.34, c: cut ? 0xc7ab76 : 0xb4925c })); return { fossil: [0.55, 0.85, -0.05] }; }),
  'fos-coral': fos(p => { const y = slab(p, { c: 0x9d9a90, dark: 0x5d4c3c, sd: 8.1 }); R.coralSlabFossil(p, 0, y(0, 0) - 0.02, 0, 1.5, 0.6, { c: 0xc2a67c, cells: 4.8, sd: 3 }); return { fossil: [0.2, 1.0, 0.1] }; }),
  'fos-fern': fos(p => { slab(p, { c: 0xc9b690, dark: 0x3f3020, R: fern(4.05), sd: 5.1 }); return { fossil: [0.2, 0.5, 0] }; }),
  'fos-grapt': fos(p => { slab(p, { c: 0xaaa79c, dark: 0x262220, R: grapt(4.2), sd: 4.4, kind: 'clay' }); return { fossil: [-0.5, 0.45, 0] }; }),
  'fos-track': fos(p => { slab(p, { th: 0.55, c: 0xa89478, dark: 0x4a3c30, R: track([[470, 650, 300, 0.42], [1040, 420, 300, 0.62]], 4.5), sd: 9.2 }); return { fossil: [-0.9, 0.5, 0.3] }; }, { elev: 0.85 }),
  'fos-mammoth': fos(p => { const y = slab(p, { c: 0x8f8474, dark: 0x4a3c30, sd: 11.4 }); const g = grp(p, -0.05, y(0, 0) - 0.02, 0); g.rotation.set(0.12, 0.35, 0.04); R.mammothTooth(g, 0, 0.0, 0, 1.12); return { fossil: [0, 1.4, 0] }; }, { view: [5.2, 4.3], look: [0, 0.55, 0], elev: 0.72 }),
  'strata': strat(p => { const b = R.block(p); R.pinewood(p, b.h, 4.6); const at = {}; for (let k = 0; k < 6; k++) { at['l' + (k + 1)] = b.anchor(k, -1.4); at['r' + (k + 1)] = b.anchor(k, 2.5); } return at; }),
  'strata-3': strat(p => { const b = R.block(p, { w: 5.4, layers: [{ t: 1.15, k: 'sand', c: 0x9a9690 }, { t: 1.05, k: 'mud', c: 0x86685a }, { t: 1.15, k: 'sand', c: 0xdcbf8a }] }); R.pinewood(p, b.h, 5); const at = {}; for (let k = 0; k < 3; k++) { at['l' + (k + 1)] = b.anchor(k, -1.2); at['r' + (k + 1)] = b.anchor(k, 2.7); } return at; }),
  'strata-coal': strat(p => { const b = R.block(p, { layers: [{ t: 0.8, k: 'sand', c: 0xb9a27c }, { t: 0.55, k: 'mud', c: 0x77706a }, { t: 0.62, k: 'mud', c: 0x17181b }, { t: 0.55, k: 'mud', c: 0x6e655c }, { t: 0.7, k: 'sand', c: 0xc59062 }, { t: 0.68, k: 'sand', c: 0xe2cfa6 }], joints: 1 }); R.pinewood(p, b.h, 4.6); const gl = P.metal(0x5d636c, { roughness: 0.18, metalness: 0.7, flatShading: true }); N(150, i => { const x = -2.4 + 4.8 * ((i * 0.6180) % 1), q = b.st.at(2, x, 0.1 + 0.8 * ((i * 0.3819 + 0.13 * sin(i)) % 1)), r = 0.012 + 0.03 * ((i * 0.37) % 1) ** 3; const m = P.mesh(p, new THREE.OctahedronGeometry(r, 0), gl, q[0], q[1], q[2] - r * 0.5); m.rotation.set(i, i * 2.3, i * 0.7); m.scale.y = 0.6; }); return { coal: b.anchor(2, -1.0), coalR: b.anchor(2, 2.5), above: b.anchor(4, -1.0), below: b.anchor(0, -1.0) }; }),
  'column-3': strat(p => { const b = R.block(p, { w: 2.9, d: 1.6, layers: [{ t: 1.35, k: 'sand', c: 0xa29c92 }, { t: 1.35, k: 'mud', c: 0x9a7a64 }, { t: 1.35, k: 'sand', c: 0xd9bd8a }], rough: 1.0 }); R.pinewood(p, b.h, 2.6); R.stamp(b.g, b.st, 0, 0.05, 0.52, 'trilo', 0.62, { rot: 0.7, c: 0x3f3226 }); R.stamp(b.g, b.st, 1, 0.0, 0.52, 'ammo', 0.56, { rot: 0.4 }); R.stamp(b.g, b.st, 2, -0.05, 0.5, 'numm', 0.27, { c: 0xf0d9a6 }); return { a: b.anchor(0, -1.05), b: b.anchor(1, -1.05), c: b.anchor(2, -1.05) }; }, { view: [5.6, 6.4], px: 190 }),
  'strata-fos': strat(p => { const b = R.block(p, { w: 5.2, layers: [{ t: 0.82, k: 'sand', c: 0x9a9690 }, { t: 0.82, k: 'mud', c: 0x77706a }, { t: 0.82, k: 'sand', c: 0xb9855a }, { t: 0.82, k: 'sand', c: 0xd9bd8a }, { t: 0.82, k: 'mud', c: 0x8d6a58 }] }); R.pinewood(p, b.h, 4.8); R.stamp(b.g, b.st, 1, -0.9, 0.5, 'trilo', 0.34, { rot: 0.8 }); R.stamp(b.g, b.st, 1, 1.0, 0.5, 'trilo', 0.34, { rot: -0.5 }); R.stamp(b.g, b.st, 3, -0.5, 0.5, 'ammo', 0.34, { rot: 0.4 }); R.stamp(b.g, b.st, 3, 1.5, 0.5, 'ammo', 0.3, { rot: 2 }); [0, 1, 2, 3, 4].forEach(k => R.stamp(b.g, b.st, k, k % 2 ? 0.1 : -1.75, 0.5, 'shell', 0.3, { rot: k })); [0, 2, 4].forEach(k => R.stamp(b.g, b.st, k, k === 2 ? 1.7 : 1.2, 0.45, 'shell', 0.3, { rot: -k })); return { a: b.anchor(1, -0.9), b: b.anchor(3, -0.5), c1: b.anchor(0, -1.75), c2: b.anchor(2, -1.75), c3: b.anchor(4, -1.75) }; }),
  'strata-kpg': strat(p => { const b = R.block(p, { layers: [{ t: 0.9, k: 'sand', c: 0xb9a98a }, { t: 0.8, k: 'mud', c: 0x8c8276 }, { t: 0.2, k: 'mud', c: 0x3f3234, o: 0.03 }, { t: 0.85, k: 'sand', c: 0xd4b083 }, { t: 0.75, k: 'sand', c: 0xe4d2ac }], wave: 0.03 }); R.pinewood(p, b.h, 4.6); return { clay: b.anchor(2, -1.2), clayR: b.anchor(2, 2.5), below: b.anchor(1, -1.2), above: b.anchor(3, -1.2) }; }),
  'strata-bound': strat(p => { const b = R.block(p, { w: 5.4, layers: [{ t: 0.8, k: 'sand', c: 0x9a9690 }, { t: 0.8, k: 'mud', c: 0x86685a }, { t: 0.8, k: 'sand', c: 0xb9855a }, { t: 0.13, k: 'mud', c: 0x2f2a2a, o: 0.04 }, { t: 0.85, k: 'sand', c: 0xd9bd8a }, { t: 0.8, k: 'sand', c: 0xe4d6b4 }], wave: 0.04 }); R.pinewood(p, b.h, 5); const S = (k, x, kind, s, rot) => R.stamp(b.g, b.st, k, x, 0.5, kind, s, { rot }); S(0, -1.6, 'trilo', 0.34, 0.9); S(0, 0.5, 'shell', 0.34, 0.2); S(0, 1.8, 'trilo', 0.28, -0.8); R.stamp(b.g, b.st, 1, -0.6, 0.5, 'coral', 0.36, { c: 0xa8845c }); S(1, 1.2, 'trilo', 0.32, 1.6); S(1, -1.9, 'shell', 0.3, -0.5); S(2, -1.3, 'trilo', 0.3, -0.3); S(2, 0.2, 'shell', 0.3, 0.8); R.stamp(b.g, b.st, 2, 1.6, 0.5, 'coral', 0.3, { c: 0xa8845c }); S(4, -1.1, 'ammo', 0.34, 0.5); S(4, 1.3, 'ammo', 0.3, 2.2); S(5, 0.1, 'ammo', 0.28, 4); return { boundary: b.anchor(3, -2.5), boundaryR: b.anchor(3, 2.6), below: b.anchor(1, -2.4), above: b.anchor(4, -2.4) }; }),
  'strata-updown': strat(p => { const b = R.block(p, { w: 5.6, layers: [{ t: 1.6, k: 'mud', c: 0x8e8a86 }, { t: 1.6, k: 'sand', c: 0xd4ae7a }] }); R.pinewood(p, b.h, 5.2); R.stamp(b.g, b.st, 0, -1.7, 0.55, 'ammo', 0.42, { rot: 0.3 }); R.stamp(b.g, b.st, 0, -0.2, 0.35, 'shell', 0.4, { rot: 0.4, c: 0xf2e8d0 }); R.imprint(b.g, b.st, 0, 1.35, 0.5, F.fishInk(), 2.0, 1.2, { c: '#2a2118', rot: -0.06, ph: 0.4, pw: 0.54, patch: 0xbdb6aa, sd: 4 }); R.stamp(b.g, b.st, 0, 0.3, 0.72, 'shell', 0.3, { rot: -0.6 }); const fi = ink('fern', F.fernInk); R.imprint(b.g, b.st, 1, -1.35, 0.5, fi, 2.3, 1.44, { c: '#33250f', rot: 0.12, ph: 0.45, pw: 0.54, patch: 0xe6cfa4, sd: 2 }); R.imprint(b.g, b.st, 1, 1.35, 0.5, fi, 2.1, 1.3, { c: '#33250f', rot: -0.2, ph: 0.45, pw: 0.54, patch: 0xe6cfa4, sd: 7 }); return { lower: b.anchor(0, -2.5), upper: b.anchor(1, -2.5) }; }),
  'twin': strat(p => { const a = R.block(p, { w: 2.5, d: 1.5, x: -2.5, layers: [{ t: 0.85, k: 'sand', c: 0x9a9690 }, { t: 0.95, k: 'mud', c: 0x86685a }, { t: 0.7, k: 'sand', c: 0xe4d2ac }] }), b = R.block(p, { w: 2.5, d: 1.5, x: 2.5, layers: [{ t: 0.6, k: 'mud', c: 0x6e6a66 }, { t: 0.5, k: 'sand', c: 0xc59062 }, { t: 0.95, k: 'mud', c: 0x86685a }, { t: 0.55, k: 'sand', c: 0xd9bd8a }] }); R.stamp(a.g, a.st, 1, 0, 0.5, 'ammo', 0.42, { rot: 0.4 }); R.stamp(b.g, b.st, 2, 0, 0.5, 'ammo', 0.42, { rot: 0.4 }); A.grass(p, [-3.6, -1.4, -0.6, 0.6], { n: 200, size: 0.13, h: () => a.h + 0.03 }); A.grass(p, [1.4, 3.6, -0.6, 0.6], { n: 200, size: 0.13, h: () => b.h + 0.03 }); return { left: [-2.5, a.h + 0.25, 0], right: [2.5, b.h + 0.25, 0], fossilL: a.anchor(1, 0), fossilR: b.anchor(2, 0) }; }, { view: [9.4, 5.4], look: [0, 1.5, 0], turn: -0.2, px: 170 }),
  'bury': strat(p => { const b = R.block(p, { w: 4.6, layers: [{ t: 0.75, k: 'sand', c: 0x9a9690 }, { t: 1.25, k: 'mud', c: 0xa0846a }, { t: 0.6, k: 'sand', c: 0xc59062 }, { t: 0.55, k: 'sand', c: 0xe4d2ac }] }); R.pinewood(p, b.h, 4.2); R.imprint(b.g, b.st, 1, 0.1, 0.5, F.fishInk(), 2.7, 1.62, { c: '#2e2114', rot: 0.05, ph: 0.34, pw: 0.54, patch: 0xc6ab88 }); return { fossil: b.anchor(1, 0.1) }; }, { view: [7.4, 5.4], look: [0, 1.7, 0] }),
  'lime-coral': strat(p => { const b = R.block(p, { w: 4.2, d: 1.7, x: -0.6, layers: [{ t: 0.8, k: 'sand', c: 0xbdb8aa }, { t: 1.3, k: 'sand', c: 0xd6d2c4 }, { t: 0.75, k: 'sand', c: 0xaaa598 }], cover: 'none' }); R.stamp(b.g, b.st, 1, -0.3, 0.52, 'coral', 0.66, { c: 0xb89870 }); R.stamp(b.g, b.st, 1, 1.25, 0.4, 'coral', 0.3, { c: 0xb89870 }); const d = grp(p, 2.55, 0, 0.7); d.rotation.z = 0; dropperAt(d); return { coral: b.anchor(1, -0.3), lime: b.anchor(1, -1.7), dropper: [2.55, 2.1, 0.7] }; }, { view: [8, 5.6], look: [0, 1.4, 0] }),
  'peak-coral': strat(p => { const top = (x, z) => max(0.9 + 3.3 * max(0, 1 - abs(x + 0.15) / 3.1) ** 1.25, 1.0 + 2.3 * max(0, 1 - abs(x - 1.5) / 1.9), 0.9 + 1.9 * max(0, 1 - abs(x + 1.9) / 1.5)) + 0.62 * fbm(x * 1.5 + 2, z * 1.9) + 0.24 * fbm(x * 4.5, z * 5) - 0.2 * abs(z); const layers = [{ t: 0.9, k: 'sand', c: 0x8d8a86 }, { t: 0.75, k: 'mud', c: 0x6e6a66 }, { t: 0.95, k: 'sand', c: 0xc0b39a }, { t: 0.8, k: 'mud', c: 0x8d7060 }, { t: 1.0, k: 'sand', c: 0xa8a296 }]; const b = R.block(p, { w: 6, d: 2.2, layers, top, cover: 'none', rough: 2.1, warp: (x) => 0.22 * sin(x * 1.1 + 0.4) - 0.1 * x, wave: 0.14, back: true }); R.snow(b.g, { w: 6, d: 2.2, top, level: (x, z) => 2.95 + 0.7 * fbm(x * 2.3, z * 2.3) + 0.25 * fbm(x * 7, z * 6) }); R.stamp(b.g, b.st, 2, -0.2, 0.55, 'coral', 0.62, { c: 0xe6d2a8 }); N(14, i => { const x = -2.9 + i * 0.43, z = 1.3 + 0.22 * ((i * 0.6) % 1); A.boulder(p, x, 0.1 + 0.1 * ((i * 0.37) % 1), z, 0.16 + 0.22 * ((i * 0.618) % 1), [0x87817a, 0x9a9084, 0x716a64][i % 3], false); }); return { coral: b.anchor(2, -0.2), peak: [-0.15, 4.4, 0] }; }, { view: [7.6, 5.8], look: [0, 2.2, 0], elev: 0.18, turn: -0.22 }),
  'finch-a': head(V.FINCH.big),
  'finch-b': head(V.FINCH.warbler),
  'finch-c': head(V.FINCH.medium),
  'finch-d': head(V.FINCH.long),
  'seed-big': one(p => { V.bigSeed(p, -0.6, 0, -0.1, 1.15, 0.4); V.bigSeed(p, 0.55, 0, 0.45, 1.0, -0.9); V.bigSeed(p, 0.4, 0, -0.75, 0.95, 2.2); return { seed: [-0.6, 0.7, 0] }; }, { elev: 0.62, view: [3.4, 2.6], look: [0, 0.25, 0], px: 320, ground: 0.2 }),
  'seed-small': one(p => { V.smallSeeds(p, 110, 1.25); return { seed: [0, 0.3, 0] }; }, { elev: 0.75, view: [3.4, 2.6], look: [0, 0.1, 0], px: 320, ground: 0.2 }),
  'insect': one(p => { V.beetle(p, 0.1, 0, 0, 1, 0.25); return { insect: [0.2, 0.9, 0] }; }, { elev: 0.55, turn: -0.15, view: [3.5, 2.6], look: [-0.1, 0.35, 0], px: 320, ground: 0.2 }),
  'cactus': one(p => { V.cactus(p, 0, 0, 0, 1); A.grass(p, [-1.2, 1.2, -0.6, 0.7], { n: 90, size: 0.18, h: () => 0 }); N(14, i => A.boulder(p, -1.1 + i * 0.17, 0.03, 0.35 * sin(i * 2.3), 0.08 + 0.1 * ((i * 0.618) % 1), [0x9a8a72, 0x857660][i % 2], false)); return { cactus: [0, 1.6, 0.2], flower: [0.92, 3.2, 0] }; }, { elev: 0.2, turn: -0.15, view: [4.6, 4.5], look: [0.35, 1.75, 0], px: 250, ground: 0.2 }),
  'dish-before': dish([...V.scatter(46, 1.72, 3).map((c, i) => [...c, [4, 17, 33].includes(i) ? 'o' : 'g'])]),
  'dish-after': dish(V.scatter(46, 1.72, 3).map((c, i) => [...c, [4, 17, 33].includes(i) ? 'o' : null]).filter(c => c[3])),
  'dish-regrow': dish(V.scatter(46, 1.72, 9).map((c, i) => [...c, [7, 29].includes(i) ? 'g' : 'o'])),
  'dish-empty': dish([]),
  'catch': one(p => { const geo = new THREE.PlaneGeometry(12, 9, 260, 200), at = geo.attributes.position, col = [], base = new THREE.Color(0x3c8444); const wav = (x, y) => 0.07 * sin(x * 2.1 + 1.3 * sin(y * 0.9)) * sin(y * 1.3 + 0.6) + 0.05 * fbm(x * 0.9, y * 0.9); for (let i = 0; i < at.count; i++) { const x = at.getX(i), y = at.getY(i); at.setZ(i, wav(x, y)); const c = base.clone().lerp(new THREE.Color(0x6aa83c), 0.6 * ss(0.56, 0.68, A.noise(x * 2.3 + 3, y * 2.3))).lerp(new THREE.Color(0x2c6a34), 0.55 * ss(0.6, 0.72, A.noise(x * 3.1, y * 3.1 + 9))).multiplyScalar(0.9 + 0.2 * A.noise(x * 30, y * 30) + 0.05 * sin(x * 120) + 0.05 * sin(y * 120)); col.push(c.r, c.g, c.b); } geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); P.mesh(p, geo, P.matte(0xffffff, { vertexColors: true, roughness: 0.96 }), 0, 0, 0).rotation.x = -H; const disc = new THREE.CylinderGeometry(0.13, 0.13, 0.014, 28); const red = P.matte(0xd8362c), grn = P.matte(0x86c440); const spots = []; for (let k = 0; spots.length < 40 && k < 6000; k++) { const rx = -3.15 + 4.75 * A.noise(k * 7.31, 3.1 + k * 0.13), rz = -2.1 + 4.2 * A.noise(k * 3.77, 7.7 + k * 0.29); if (spots.every(([X, Z]) => hypot(X - rx, Z - rz) > 0.55)) spots.push([rx, rz]); } spots.forEach(([x, z], i) => { const m = P.mesh(p, disc, i % 2 ? red : grn, x, 0.135, z); m.rotation.set(0.1 * sin(i * 5.1), 0, 0.1 * cos(i * 3.3)); }); const tw = grp(p, 2.3, 0.22, 1.5); tw.rotation.y = 0.55; const lay = grp(tw); lay.rotation.x = -H; M22.tweezers(lay, 0, 0, 0, { rz: 0.0, s: 1.15 }); V.stopwatch(p, 2.5, 0.12, -1.0, 1.1, -0.3); return { confetti: [-1.0, 0.2, 0.4], tweezers: [1.7, 0.4, 0.4], stopwatch: [2.5, 0.4, -1.0] }; }, { bleed: true, elev: 1.05, turn: 0, view: [7.2, 5.1], look: [0, 0.1, 0], px: 220, ground: 0 }),
  'eco-forest': wide(p => C.forest(p), { elev: 0.3, look: [0, 1.75, 0], view: [8.8, 6.0], px: 200 }),
  'eco-mudflat': wide(p => C.mudflat(p), { elev: 0.3, look: [0, 1.0, 0], view: [8.8, 6.0], px: 200 }),
  'eco-river': wide(p => C.river(p), { elev: 0.4, look: [0, 1.0, 0], view: [8.8, 6.2], px: 200 }),
  'eco-lake': wide(p => C.river(p, { lake: true }), { elev: 0.36, look: [0, 1.2, 0], view: [9.2, 6.2], px: 190 }),
  'road': wide(p => C.roadScene(p), { elev: 0.55, look: [0, 0.6, 0], view: [9.6, 7.4], px: 180 }),
  'wildbridge': wide(p => C.roadScene(p, { bridge: true }), { elev: 0.5, turn: -0.5, look: [0, 1.2, 0], view: [10.4, 7.2], px: 175 }),
  'seedbank': wide(p => C.seedbank(p), { elev: 0.12, look: [0.7, 2.45, 0], view: [11.4, 6.2], px: 180, ground: 0.1 }),
  'farm': wide(p => C.farm(p), { elev: 0.42, look: [0, 1.0, 0], view: [8.8, 5.8], px: 200 }),
  'banana': wide(p => C.bananaFarm(p), { elev: 0.2, look: [0.3, 2.0, 0], view: [9.4, 5.8], px: 190 }),
  'lizard-anc': one(p => C.lizardPlace(p, 'anc'), { elev: 0.55, turn: -0.12, view: [6.8, 4.2], look: [0, 0.2, 0], px: 210, ground: 0.14 }),
  'lizard-mtn': one(p => C.lizardPlace(p, 'mtn'), { elev: 0.55, turn: -0.12, view: [6.8, 4.2], look: [0, 0.2, 0], px: 210, ground: 0.14 }),
  'lizard-beach': one(p => C.lizardPlace(p, 'beach'), { elev: 0.55, turn: -0.12, view: [6.8, 4.2], look: [0, 0.2, 0], px: 210, ground: 0.14 }),
  'clams': one(p => { const at = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => { const x = -2.85 + (i % 4) * 1.9 + (i > 3 ? 0.12 : -0.08), z = i < 4 ? -0.75 : 1.0; C.clam(p, x, 0.02, z + 0.08 * sin(i * 2.3), 0.82 - 0.04 * (i % 3), 0.18 * sin(i * 3.7), i); at['c' + (i + 1)] = [x, 0.4, z]; }); return at; }, { elev: 0.9, turn: 0, view: [8.2, 4.0], look: [0, 0.1, 0], px: 210, ground: 0.2 }),
  'pills': one(p => C.pills(p), { elev: 0.85, turn: -0.08, view: [7.4, 4.8], look: [0.2, 0.3, 0.2], px: 220, ground: 0.2 }),
  'silver-before': lab(p => K.silverBeaker(p), { view: [4.4, 4.9], look: [0, 1.75, 0], px: 270 }),
  'silver-after': lab(p => K.silverBeaker(p, { after: true }), { view: [4.4, 4.9], look: [0, 1.75, 0], px: 270 }),
  'oxide': lab(p => K.oxideRig(p), { view: [9.6, 6.2], look: [0.0, 2.05, 0], px: 185, elev: 0.26, turn: -0.12 }),
  'furnace': lab(p => K.furnace(p), { view: [10.4, 10.4], look: [0.3, 2.85, 0], px: 150, elev: 0.14, turn: 0 }),
  'molten': lab(p => K.ladlePour(p), { view: [5.4, 4.2], look: [0.1, 1.55, 0], px: 240, elev: 0.3, turn: -0.15 }),
  'ore': lab(p => K.oreLumps(p), { view: [4.4, 3.0], look: [0, 0.45, 0], px: 280, elev: 0.5, turn: -0.2 }),
  'nail-rust': lab(p => { const g = grp(p, 0, 0.36, 0); g.rotation.y = 0.18; K.nail(g, { rust: true }); return { nail: [0.2, 0.55, 0] }; }, { view: [4.4, 2.2], look: [0, 0.3, 0], px: 300, elev: 0.55, turn: 0 }),
  'nail-paint': lab(p => { const g = grp(p, 0, 0.36, 0); g.rotation.y = 0.18; K.nail(g, { paintC: 0x2f8a5a }); return { nail: [0.2, 0.55, 0] }; }, { view: [4.4, 2.2], look: [0, 0.3, 0], px: 300, elev: 0.55, turn: 0 }),
  'tubes-nail': lab(p => K.tubeNails(p, [{ water: 0xc4e4f2 }, { water: 0xc4e4f2, paint: 0x2f8a5a }, { water: 0xc4e4f2, zinc: true }]), { view: [5.8, 4.7], look: [0.15, 1.75, 0], px: 245, elev: 0.2, turn: -0.08 }),
  'tubes-rust': lab(p => K.tubeNails(p, [{ dry: true, cork: true }, { water: 0xc4e4f2, level: 1.2 }, { water: 0xc4e4f2, level: 2.0, oil: true }, { water: 0x9ac8d8, level: 2.0 }]), { view: [7.0, 4.9], look: [0.15, 1.82, 0], px: 215, elev: 0.2, turn: -0.08 }),
  'ship': wide(p => K.hull(p), { view: [10.4, 7.2], look: [0, 0.75, 0], px: 180, elev: 0.1, turn: -0.22, ground: 0 }),
  'ship-zinc': wide(p => K.hull(p, { zinc: true }), { view: [10.4, 7.2], look: [0, 0.75, 0], px: 180, elev: 0.1, turn: -0.22, ground: 0 }),
  'pipe-mg': lab(p => K.pipeMg(p), { view: [9.4, 4.6], look: [-0.1, -0.05, 0.6], px: 190, elev: 0.2, turn: -0.12, ground: 0 }),
  'apple': lab(p => { K.apple(p, -1.35, 0, { brown: true }); K.apple(p, 1.35, 0, { wrap: true }); return { brown: [-1.35, 0.9, 1.0], wrapped: [1.35, 0.9, 1.0] }; }, { view: [5.6, 3.4], look: [0, 0.85, 0.2], px: 250, elev: 0.3, turn: -0.08 }),
  'handwarmer': lab(p => K.handWarmer(p), { view: [5.2, 3.2], look: [0.3, 0.3, 0], px: 250, elev: 0.6, turn: -0.1 }),
  'iron-powder': lab(p => K.ironPowder(p), { view: [3.4, 2.4], look: [0, 0.3, 0], px: 320, elev: 0.55 }),
  'chain': lab(p => K.chain(p), { view: [6.4, 4.2], look: [-0.1, 0.1, 0.25], px: 210, elev: 1.05, turn: -0.05 }),
  'mg-burn': lab(p => K.mgBurn(p), { view: [7.0, 4.6], look: [-0.6, 1.5, 0], px: 210, elev: 0.14, turn: 0, ground: 0 }),
  'zinc-section': lab(p => K.zincSection(p), { view: [6.6, 3.6], look: [0, 0.5, 0], px: 220, elev: 0.5, turn: -0.3 }),
  'ind-bbt': lab(p => K.tubesColor(p, [{ c: 0xf2d000 }, { c: 0x0c7a22 }, { c: 0x0636b4 }]), { view: [5.4, 4.5], look: [0.1, 1.65, 0], px: 250, elev: 0.18, turn: -0.08 }),
  'ind-phph': lab(p => K.tubesColor(p, [{ c: 0xe4f2f8, o: 0.34 }, { c: 0xd4004e }]), { view: [4.3, 4.5], look: [0.1, 1.65, 0], px: 250, elev: 0.18, turn: -0.08 }),
  'ind-cab': lab(p => K.tubesColor(p, [{ c: 0xd0000c, o: 0.99 }, { c: 0xa80c66, o: 0.99 }, { c: 0x4a10a0, o: 0.99 }, { c: 0x00766a, o: 0.99 }, { c: 0xeeb000, o: 0.99 }]), { view: [7.8, 4.5], look: [0.1, 1.65, 0], px: 210, elev: 0.18, turn: -0.08 }),
  'ind-cab4': lab(p => K.tubesColor(p, [{ c: 0xd0000c, o: 0.99 }, { c: 0x4e10a4, o: 0.99 }, { c: 0x007a6e, o: 0.99 }, { c: 0xeeb000, o: 0.99 }]), { view: [6.6, 4.5], look: [0.1, 1.65, 0], px: 230, elev: 0.18, turn: -0.08 }),
  'phpaper': lab(p => K.phPaper(p), { view: [6.8, 3.0], look: [-0.3, 0.1, 0], px: 210, elev: 0.95, turn: 0 }),
  'mg-acid': lab(p => K.fizzBeaker(p, 'mg'), { view: [3.6, 3.4], look: [0, 1.1, 0], px: 300 }),
  'caco3-acid': lab(p => K.fizzBeaker(p, 'ca'), { view: [3.6, 3.4], look: [0, 1.1, 0], px: 300 }),
  'conductivity': lab(p => { const at = {}; const r = H1.condRig(p, true, g => { K.sampleBeaker(g); return 0.0; }); return r; }, { view: [9.6, 5.0], look: [-0.1, 1.0, 0], px: 190, elev: 0.42, turn: -0.08 }),
  'mg-tube': lab(p => { const xs = T22.rack(p, 1, 1.2); T22.testTube(p, 0, 0.2, 0, { color: 0xd4ecf6, level: 1.8, opacity: 0.3, r: 0.42 }); K.tubeMg(p); return { mg: [0, 0.6, 0.45], bubbles: [0, 1.6, 0.45] }; }, { view: [3.3, 4.6], look: [0.1, 1.7, 0], px: 250, elev: 0.18, turn: -0.08 }),
  'dropper-bbt': lab(p => K.dropperBeaker(p), { view: [3.6, 5.5], look: [0, 2.3, 0], px: 240 }),
  'cylinders': lab(p => K.cylindersSet(p, H11.gradCyl), { view: [7.4, 5.7], look: [-0.15, 2.4, 0], px: 200, elev: 0.2, turn: -0.08 }),
  'cups5': lab(p => { const at = {}; [-3.6, -1.8, 0, 1.8, 3.6].forEach((x, i) => { K.fooCup(p, x, 0, { s: 0.85, thermo: true, frac: 0.66, level: 0.6 }); at['c' + (i + 1)] = [x, 0.9, 0.85]; }); return at; }, { view: [10.6, 4.6], look: [0.35, 1.8, 0], px: 160, elev: 0.28, turn: 0 }),
  'heatbox': lab(p => K.heatBox(p), { view: [6.4, 6.4], look: [0, 1.8, -0.3], px: 220, elev: 0.5, turn: -0.22 }),
  'heater-test': lab(p => K.heaterTest(p), { view: [5.4, 5.4], look: [0.1, 2.0, 0], px: 240, elev: 0.48, turn: -0.22 }),
  'icepack': lab(p => K.icePack(p), { view: [4.4, 3.0], look: [0, 0.4, 0], px: 280, elev: 0.7 }),
  'campfire': lab(p => K.campfire(p), { view: [4.8, 4.4], look: [0, 1.6, 0], px: 250, elev: 0.3, turn: 0 }),
  'candle': lab(p => K.candle(p), { view: [3.0, 3.8], look: [0, 1.6, 0], px: 280, elev: 0.18, turn: 0 }),
  'ice-melt': lab(p => K.iceMelt(p), { view: [4.6, 3.0], look: [0, 0.4, 0], px: 270, elev: 0.55 }),
  'sweat': lab(p => K.sweatArm(p), { view: [6.0, 4.4], look: [-0.7, 1.15, 0], px: 210, elev: 0.08, turn: 0, ground: 0 }),
  'leaf-sun': wide(p => K.leafSun(p), { view: [7.6, 5.4], look: [0, 2.0, 0], px: 210, elev: 0.08, turn: 0, ground: 0 }),
  'typhoon': wide(p => K.typhoon(p), { view: [9.0, 6.6], look: [0, 0.2, 0], px: 190, elev: 1.25, turn: 0, ground: 0 }),
  'frost': lab(p => K.frostFlask(p), { view: [5.4, 4.2], look: [0, 1.4, 0], px: 240, elev: 0.45, turn: -0.15 }),
  'kimchi': lab(p => K.kimchiBowl(p), { view: [7.2, 5.9], look: [0.1, 0.4, 0.45], px: 240, elev: 0.82, turn: -0.08 }),
  'lake-lime': wide(p => K.limeBoat(p), { view: [9.6, 5.8], look: [0.2, 1.5, 0], px: 190, elev: 0.22, turn: -0.1 }),
  'field-acid': wide(p => K.acidField(p), { view: [8.8, 5.8], look: [0, 1.95, 0], px: 200, elev: 0.3, turn: 0 }),
  'var-ladybugs': one(p => X.ladybugs(p), { view: [10.8, 5.6], look: [0.4, 0.2, 0], px: 160, elev: 1.12, turn: 0, ground: 0.12 }),
  'var-tan': lab(p => X.tanArm(p), { view: [6.6, 2.8], look: [0.35, 0.55, 0], px: 230, elev: 0.75, turn: 0 }),
  'var-eyes': one(p => X.eyes(p), { view: [9.6, 2.7], look: [0, 1.0, 0], px: 170, elev: 0.04, turn: 0, ground: 0 }),
  'var-puppies': lab(p => X.puppies(p), { view: [8.0, 3.6], look: [0.2, 1.1, 0], px: 210, elev: 0.16, turn: 0 }),
  'var-pruned': lab(p => X.pruned(p), { view: [6.4, 4.4], look: [0, 1.6, 0], px: 220, elev: 0.22, turn: -0.1 }),
  'family': lab(p => X.family(p), { view: [8.0, 4.8], look: [0, 0.8, 0], px: 210, elev: 0.5, turn: 0 }),
  'rabbit': lab(p => X.bunnyOne(p), { view: [4.0, 3.2], look: [0.1, 1.0, 0], px: 250, elev: 0.3, turn: 0 }),
  'bug-green': one(p => X.bug(p, 0x4f9a46), { view: [4.2, 4.6], look: [0, 0.3, 0.05], px: 130, elev: 1.45, turn: 0, ground: 0.14 }),
  'bug-brown': one(p => X.bug(p, 0x9a5a2a), { view: [4.2, 4.6], look: [0, 0.3, 0.05], px: 130, elev: 1.45, turn: 0, ground: 0.14 }),
  'bug-orange': one(p => X.bug(p, 0xf08a1c), { view: [4.2, 4.6], look: [0, 0.3, 0.05], px: 130, elev: 1.45, turn: 0, ground: 0.14 }),
  'bug-gray': one(p => X.bug(p, 0x8a929a), { view: [4.2, 4.6], look: [0, 0.3, 0.05], px: 130, elev: 1.45, turn: 0, ground: 0.14 }),
  'signs': lab(p => X.signs(p), { view: [10.6, 4.8], look: [0, 1.6, 0], px: 180, elev: 0.14, turn: 0 }),
  'plated': lab(p => X.platedSteel(p), { view: [7.0, 4.0], look: [-0.1, 1.15, 0.2], px: 260, elev: 0.3, turn: -0.2 }),
  'ph-items': lab(p => X.phItems(p), { view: [13.6, 4.2], look: [0, 1.3, 0], px: 150, elev: 0.2, turn: 0 }),
  'fish-lemon': lab(p => X.fishLemon(p), { view: [7.0, 4.6], look: [0, 0.8, 0.1], px: 220, elev: 0.55, turn: 0 }),
  'chimney': lab(p => X.chimney(p), { view: [11.2, 8.2], look: [0.6, 3.1, 0], px: 150, elev: 0.18, turn: -0.08 }),
  'lime-field': lab(p => X.limeField(p), { view: [11.4, 6.2], look: [0, 0.4, 0.1], px: 150, elev: 0.48, turn: -0.12 }),
  'track': lab(p => X.track100(p), { view: [15.0, 4.2], look: [0, 0.4, 0], px: 130, elev: 0.55, turn: 0 }),
  'power': lab(p => X.coalPlant(p), { view: [13.4, 8.6], look: [0.4, 3.0, 0], px: 140, elev: 0.26, turn: -0.08 }),
};
