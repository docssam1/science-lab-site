// 고등 지구과학 3단원 「태양계 천체와 별과 우주의 진화」 3D·계산 그림. 글자·화살표는 넣지 않는다.
import { THREE } from './rig.js';
import * as M from './parts-m12-u03.js';
import * as U from './parts-m22-u04.js';
import * as E from './parts-earth-u03.js';
import { moon } from './parts-s42-u01.js';
const PI = Math.PI;
const one = (build, o = {}) => ({ elev: 0, turn: 0, view: [4.4, 4.4], look: [0, 0, 0], ground: 0, px: 240, bleed: true, ...o, build });
const full = (w, h, build, o = {}) => one(build, { view: [w, h], ...o });
// 점과 구름으로 계산해 그리는 천체 그림
const sky = (draw, { stars = 420, sd = 27, K = 300 } = {}) => one(p => { const F = U.field(4.4 * K, 4.4 * K); U.bgStars(F, stars, sd, 0.55); draw(F, F.W / 2, F.H / 2, F.W * 0.45); U.art(p, F.canvas(), 4.4, 4.4); }, { px: K });
const eclipseSun = (off, k) => full(4.4, 4.4, p => { M.black(p, 6, 6, 0x04050a); M.picture(p, 4.4, 4.4, (g, W) => { const R = W * 0.34; M.sunDisk(g, W / 2, W / 2, R, [], {}); g.fillStyle = '#04050a'; g.beginPath(); g.arc(W / 2 + off[0] * R, W / 2 + off[1] * R, R * k, 0, 7); g.fill(); }, 0, 0, 0, 1100); });

export const SCENES = {
  'open': one(p => E.opener(p), { view: [12.2, 10.4], look: [0, 3.1, 0], elev: 0.06, px: 180 }),
  'corona': full(4.4, 4.4, p => { M.black(p, 6, 6, 0x05060a); M.picture(p, 4.4, 4.4, (g, W) => M.corona(g, W / 2, W / 2, W * 0.19, { reach: 2.6 }), 0, 0, 0, 1100); }),
  'annular': eclipseSun([0, 0], 0.92),
  'partialSun': eclipseSun([0.6, -0.4], 1.0),
  'moonTotal': full(4.4, 4.4, p => { M.black(p, 6, 6); M.picture(p, 4.4, 4.4, (g, W) => M.stars(g, W, W, 50, 71, 2), 0, 0, -3, 800); moon(p, 0, 0, 0, 1.75, 180, 1, { gain: 1.0 }); M.picture(p, 3.56, 3.56, (g, W) => { const R = W / 2 * 3.5 / 3.56; const e = g.createRadialGradient(W * 0.68, W * 0.72, R * 0.1, W * 0.55, W * 0.55, R * 1.25); e.addColorStop(0, 'rgba(40,6,4,.72)'); e.addColorStop(0.55, 'rgba(150,40,14,.6)'); e.addColorStop(1, 'rgba(226,104,34,.55)'); g.fillStyle = e; g.beginPath(); g.arc(W / 2, W / 2, R, 0, 7); g.fill(); }, 0, 0, 1.9, 800); }),
  'moonPart': full(4.4, 4.4, p => { M.black(p, 6, 6); moon(p, 0, 0, 0, 1.75, 180, 1); M.picture(p, 3.56, 3.56, (g, W) => { const u = W / 3.56; g.beginPath(); g.arc(W / 2, W / 2, 1.754 * u, 0, 7); g.clip(); g.filter = 'blur(10px)'; g.fillStyle = 'rgba(30,8,8,.93)'; g.beginPath(); g.arc(W / 2 - 3.1 * u, W / 2 - 2.1 * u, 1.75 * 2.7 * u, 0, 7); g.fill(); }, 0, 0, 1.9, 800); }),
  'galE0': sky((F, x, y, R) => E.elliptical(F, x, y, R, { flat: 0.95, ang: 0, sd: 7 }), { sd: 41 }),
  'galE5': sky((F, x, y, R) => E.elliptical(F, x, y, R * 1.05, { flat: 0.5, ang: -0.45, sd: 9 }), { sd: 43 }),
  'galSa': sky((F, x, y, R) => E.spiralA(F, x, y, R), { sd: 31 }),
  'galSc': sky((F, x, y, R) => E.spiralC(F, x, y, R), { sd: 37 }),
  'galSBb': sky((F, x, y, R) => E.barred(F, x, y, R), { sd: 47 }),
  'galIrr': sky((F, x, y, R) => E.irregular(F, x, y, R), { sd: 53 }),
  'galIrr2': sky((F, x, y, R) => E.irregular(F, x, y, R * 1.05, 29, -1), { sd: 59 }),
  'galEdge': sky((F, x, y, R) => U.galaxyEdge(F, x, y, R * 1.02, { clusters: false }), { sd: 19 }),
  'quasar': sky((F, x, y, R) => E.quasar(F, x, y, R), { sd: 61, stars: 260 }),
  'seyfert': sky((F, x, y, R) => E.seyfert(F, x, y, R), { sd: 67 }),
  'radioOnly': sky((F, x, y, R) => E.radioLobes(F, x, y, R * 0.95), { stars: 0 }),
  'radioMix': sky((F, x, y, R) => { E.elliptical(F, x, y, R * 0.42, { flat: 0.85, ang: 0.4, sd: 5 }); E.radioLobes(F, x, y, R * 0.95, { gain: 0.85 }); }, { sd: 71 }),
  'radioOptical': sky((F, x, y, R) => E.elliptical(F, x, y, R * 0.42, { flat: 0.85, ang: 0.4, sd: 5 }), { sd: 71 }),
  'merge': sky((F, x, y, R) => E.merging(F, x, y, R), { sd: 73 }),
  'nebula': sky((F, x, y, R) => E.nursery(F, x, y, R * 1.08), { sd: 79 }),
  'planetary': sky((F, x, y, R) => E.planetaryNebula(F, x, y, R), { sd: 83 }),
  'snr': sky((F, x, y, R) => E.remnant(F, x, y, R), { sd: 89 }),
};
