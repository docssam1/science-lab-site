// 고등 화학 1단원 「화학의 언어」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 글자·화살표를 얹을 자리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as C from './parts-chem-u01.js';
const { grp, box, cyl, torus, paint, matte, metal, mesh, lathe } = P;
const { M, beaker, pool } = C;
const one = (build, o = {}) => ({ elev: 0.3, turn: -0.18, px: 200, view: [9, 8], look: [0, 1.4, 0], ground: 0.2, ...o, build });
const wide = (build, o = {}) => ({ bleed: true, elev: 0.14, turn: 0, px: 190, view: [10.4, 8.9], look: [0, 3.55, 0], ground: 0, ...o, build });
const small = (p, x, y, z, s) => { const g = grp(p, x, y, z); g.scale.setScalar(s); return g; };

function opener(p) {
  // 벽과 실험대
  box(p, 16, 12, 0.2, matte(0xe6eee9, { roughness: 0.95 }), 0, 4.5, -2.6);
  box(p, 16, 0.5, 4.6, matte(0xc99a62, { roughness: 0.55 }), 0, -0.25, 0);
  box(p, 16, 3.4, 4.3, matte(0x8a6a48, { roughness: 0.7 }), 0, -2.2, -0.2);
  C.chalkboard(p, 0, 5.75, -2.42, 7.6, 3.1, [
    ['N₂ + 3H₂ → 2NH₃', 0.5, 0.3, 104],
    ['1 mol = 6.02 × 10²³', 0.5, 0.62, 76, '#ffd978'],
    ['CH₄ + 2O₂ → CO₂ + 2H₂O', 0.5, 0.85, 62, '#bfe0f0'],
  ]);
  // 분자 모형 받침
  C.holder(p, -3.9, -1.3, 3.5); C.molecule(p, 'H2O', -3.9, 3.75, -1.3, 0.8);
  C.holder(p, 3.85, -1.35, 3.1); C.molecule(p, 'CH4', 3.85, 3.45, -1.35, 0.72, [0.1, 0.4, 0]);
  // 실험대 위
  const scale = M.digital(p, -0.2, 0.55);
  C.plate(p, -0.2, scale.top, 0.4, 0.95); C.pile(p, -0.2, scale.top + 0.07, 0.4, 0.62, 0.5, 0xf6f6f2);
  M.erlen(p, -3.0, 0.02, 0.5, { level: 1.15, color: 0x3f8fd6, o: 0.6 });
  const b = beaker(p, 2.55, 0.02, 0.7, { r: 0.82, h: 1.95 }); pool(b, 0.76, 0.08, 1.2, { color: 0x5fbf8a, top: 0xaee3c6 });
  C.reagent(p, 4.15, -0.1, { h: 2.3 });
  C.holder(p, -1.55, -1.4, 2.55); C.molecule(p, 'NH3', -1.55, 2.8, -1.4, 0.7, [0.2, 0.2, 0]);
  C.holder(p, 1.45, -1.4, 2.7); C.molecule(p, 'CO2', 1.45, 2.85, -1.4, 0.66, [0, -0.25, 0.18]);
  return {};
}

export const SCENES = {
  'open': wide(p => opener(p)),
  'moles': one(p => {
    const at = {};
    const xs = [-4.1, -2.05, 0, 2.05, 4.1];
    const b = beaker(p, xs[0], 0, 0, { r: 0.55, h: 1.5 }); pool(b, 0.5, 0.06, 0.55);
    C.plate(p, xs[1], 0, 0, 0.82); C.pile(p, xs[1], 0.07, 0, 0.58, 0.62, 0xf5f5f0);
    C.plate(p, xs[2], 0, 0, 0.82); C.pile(p, xs[2], 0.07, 0, 0.46, 0.46, 0x2c2d2f);
    C.plate(p, xs[3], 0, 0, 0.82); C.alCubes(p, xs[3], 0.06, 0);
    C.plate(p, xs[4], 0, 0, 0.9); C.pile(p, xs[4], 0.07, 0, 0.74, 0.92, 0xfbf8ec);
    ['water', 'salt', 'carbon', 'al', 'glucose'].forEach((k, i) => { at[k] = [xs[i], 0, 1.0]; at[k + 'Top'] = [xs[i], i === 0 ? 1.55 : 1.05, 0]; });
    return at;
  }, { view: [10.8, 3.6], look: [0, 0.6, 0], px: 170, elev: 0.34, turn: 0 }),
  'weigh': one(p => {
    const s = M.digital(p, 0, 0);
    C.plate(p, 0, s.top, -0.1, 0.95); C.pile(p, 0, s.top + 0.07, -0.1, 0.6, 0.45, 0xf6f6f2);
    // 약숟가락
    const g = grp(p, 1.0, s.top + 0.62, 0.1); g.rotation.set(0.1, 0, 0.45);
    cyl(g, 0.05, 0.05, 2.0, metal(0xc3cbd3), 0.8, 0, 0, 20).rotation.z = Math.PI / 2;
    const sp = C.pile(g, -0.25, -0.05, 0, 0.2, 0.14, 0xf6f6f2, 40); sp.scale.x = 1.3;
    box(g, 0.55, 0.06, 0.34, metal(0xc3cbd3), -0.25, -0.09, 0, 0.03);
    const r = C.reagent(p, -3.0, -0.2, { h: 2.4, color: 0xeae6da });
    return { lcd: s.lcd, lcdL: s.lcdL, lcdR: s.lcdR, pile: [0, s.top + 0.55, 0.2], bottle: r.label, spoon: [1.75, s.top + 1.1, 0.2] };
  }, { view: [9, 7], look: [-0.4, 1.4, 0], px: 180 }),
  'flask': one(p => {
    const s = M.digital(p, 0, 0);
    const g = grp(p, 0, s.top, -0.1);
    M.erlen(g, 0, 0, 0, { level: 0.95, color: 0xbfe2f0, o: 0.45 });
    for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.75 * Math.sqrt((i + 1) / 15); box(g, 0.2, 0.14, 0.18, matte(0xf2efe4, { roughness: 0.8 }), r * Math.cos(a), 0.16, r * Math.sin(a), 0.04).rotation.y = a; }
    for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 0.8 * Math.sqrt((i + 3) / 50), y = 0.2 + 0.72 * ((i * 37) % 46) / 46; const bb = mesh(g, new THREE.SphereGeometry(0.035, 12, 8), matte(0xffffff), r * Math.cos(a), y, r * Math.sin(a)); bb.userData.noShadow = true; }
    C.cotton(g, 0, 3.05, 0, 0.45);
    return { lcd: s.lcd, lcdL: s.lcdL, lcdR: s.lcdR, cotton: [0, s.top + 3.1, 0.3], acid: [0.85, s.top + 0.75, 0.5], chip: [-0.45, s.top + 0.2, 0.5], top: [0, s.top + 3.4, 0] };
  }, { view: [8, 8], look: [0, 2.3, 0], px: 180 }),
};
