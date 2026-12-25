// 중3-1 3단원 「수권과 해수의 순환」 교재 그림 장면. 한 줄 = 그림 하나. 돌려주는 값은 화살표·글자를 얹을 자리.
import { THREE } from './rig.js';
import { art } from './parts-m22-u04.js';
import { seaOpen } from './parts-m31-u03-open.js';
import * as P from './parts.js';
import * as M from './parts-m31-u03.js';
import * as X from './parts-m31-u03-misc.js';
import { duckSea, spillSea, squidSea } from './parts-m31-u03-sea.js';
import { tree, house, boulder, pebble, grass, fbm, cl, ss, N } from './parts-land.js';
const { grp, box, cyl, lathe, paint, matte, metal, glass } = P;

const W0 = 10.4, H0 = 10.2;
const openShot = p => { const { cv, at } = seaOpen(1872, 1836, +1.6); art(p, cv, W0, H0); return Object.fromEntries(Object.entries(at).map(([k, [u, v]]) => [k, [(u - 0.5) * W0, (0.5 - v) * H0, 0]])); };
const flatShot = (w, h, px, build) => ({ elev: 0, turn: 0, px, view: [w, h], look: [0, 0, 0], ground: 0, bleed: true, build });
const one = (build, o = {}) => ({ elev: 0.26, turn: -0.2, px: 170, view: [11, 9], look: [0, 2.4, 0], ground: 0.2, ...o, build });

const seaShot = (w, h, make) => flatShot(w / 100, h / 100, 100, p => { const { cv, at } = make(); art(p, cv, w / 100, h / 100); return Object.fromEntries(Object.entries(at).map(([k, [u, v]]) => [k, [(u - 0.5) * w / 100, (0.5 - v) * h / 100, 0]])); });

// 지도: 위도·경도 → 그림 자리(기준점)
const EXT = { mapPacific: [105, 260, -5, 65], mapPacificTall: [118, 240, -45, 72], mapKorea: [117, 144, 27, 50], mapKoreaWide: [108, 156, 27, 50], mapEastSea: [125.5, 143, 33, 46] };
const KCITY = { seoul: [126.98, 37.57], busan: [129.04, 35.1], jeju: [126.53, 33.5], ulleung: [130.87, 37.5], dokdo: [131.87, 37.24], gangneung: [128.9, 37.75], pohang: [129.37, 36.03], mokpo: [126.39, 34.81], incheon: [126.6, 37.46], wonsan: [127.44, 39.15], cheongjin: [129.78, 41.79], vladivostok: [131.89, 43.12], tsushima: [129.29, 34.4], fukuoka: [130.4, 33.6], tokyo: [139.69, 35.69], shanghai: [121.47, 31.23], dalian: [121.6, 38.9], qingdao: [120.38, 36.07], niigata: [139.04, 37.9], sapporo: [141.35, 43.06] };
const PCITY = { tokyo: [139.7, 35.7], seoul: [127, 37.6], manila: [121, 14.6], taipei: [121.5, 25], honolulu: [202.1, 21.3], sanfrancisco: [237.6, 37.8], losangeles: [241.75, 34], anchorage: [210.1, 61.2], vancouver: [236.9, 49.3], petropavlovsk: [158.65, 53], guam: [144.8, 13.5], P: [220, 12], X: [220, 12], Y: [175, 42], Z: [128, 28] };
const mapOf = name => {
  const [a, b, s, n] = EXT[name], img = M.MAPIMG[name], w = img.width / 100, h = img.height / 100;
  return flatShot(w, h, 100, p => {
    M.mapShot(p, name);
    const pos = (lon, lat) => [(lon - a) / (b - a) * w - w / 2, h / 2 - (n - lat) / (n - s) * h, 0];
    const at = { nw: [-w / 2, h / 2, 0], ne: [w / 2, h / 2, 0], sw: [-w / 2, -h / 2, 0], se: [w / 2, -h / 2, 0] };
    for (const [k, [lo, la]] of Object.entries(name.startsWith('mapPacific') ? PCITY : KCITY)) if (lo > a && lo < b && la > s && la < n) at[k] = pos(lo, la);
    for (let la = Math.ceil(s / 10) * 10; la <= n; la += 10) at['lat' + (la < 0 ? 'S' + -la : la)] = pos(a, la);
    for (let lo = Math.ceil(a / 10) * 10; lo <= b; lo += 10) at['lon' + lo] = pos(lo, s);
    return at;
  });
};

// 땅 단면들
const secShot = (build, o = {}) => ({ elev: 0.3, turn: 0, px: 150, view: [12.6, 8.4], look: [0, 0.2, -0.8], ground: 0, ...o, build });
const lg = x => 1.15 + 0.5 * Math.exp(-(((x + 3.6) / 2.4) ** 2)) - 1.55 * Math.exp(-(((x - 3.9) / 0.95) ** 4));
const lwt = x => x < 2.2 ? -0.02 + 0.5 * ss(-1.6, -5.5, x) : -0.02 + 0.0;
const lrock = x => -1.75 - 0.25 * Math.sin(x * 0.55);
const riverY = -0.02;
function ground1(p, { kind }) {
  const well = kind === 'l1' ? { x: -0.5, r: 0.32, deep: -1.25 } : null;
  M.section(p, { top: lg, wt: lwt, rockTop: lrock, river: { y: riverY, x0: 2.4, x1: 5.4 }, well });
  if (kind !== 'e1') {
    house(p, -3.5, lg(-3.5) - 0.04, -1.5, 1.35, { turn: 0.35, style: 'house', roof: 0xb4512e });
    tree(p, -5.2, lg(-5.2) - 0.05, -1.7, 1.15, 0); tree(p, -2.0, lg(-2.0) - 0.05, -2.2, 0.9, 1);
  } else {
    tree(p, -5.0, lg(-5) - 0.05, -1.6, 1.2, 0); tree(p, -3.9, lg(-3.9) - 0.05, -2.1, 0.95, 1); tree(p, -0.9, lg(-0.9) - 0.05, -2.0, 1.0, 0);
    M.clouds(p, [[-3.4, 4.1, -1.2, 1.35], [-1.2, 4.3, -1.4, 1.15], [0.6, 3.9, -1.2, 0.85]]);
    M.rain(p, -4.4, 1.2, 1.9, 3.4, 90);
  }
  if (kind === 'l1') { M.wellHead(p, -0.5, lg(-0.5) - 0.02, -0.4); tree(p, 1.4, lg(1.4) - 0.05, -2.0, 0.85, 0); }
  if (kind === 'n1') { tree(p, 1.0, lg(1.0) - 0.05, -1.8, 1.0, 1); tree(p, 0.1, lg(0.1) - 0.05, -2.2, 0.8, 0); }
  tree(p, 5.6, lg(5.6) - 0.05, -1.9, 0.9, 1);
  for (let i = 0; i < 16; i++) pebble(p, i % 2 ? 2.75 + 0.3 * Math.sin(i) : 4.95 + 0.25 * Math.cos(i), lg(i % 2 ? 2.75 + 0.3 * Math.sin(i) : 4.95 + 0.25 * Math.cos(i)) + 0.03, -0.2 - i * 0.14, 0.09 + 0.03 * (i % 3));
}
const islandTop = x => -1.9 + 3.1 * ss(5.3, 2.2, Math.abs(x)) + 0.35 * Math.exp(-((x / 2.2) ** 2));
const islandWt = x => Math.abs(x) < 4.35 ? 0 + 0.72 * Math.max(0, 1 - (x / 3.9) ** 2) : 0;
const coastTop = x => 1.35 - 2.9 * ss(0.6, 4.6, x) + 0.35 * ss(-2, -5.5, x);
const coastWt = x => x < 2.6 ? 0.72 * ss(2.6, -4.5, x) : 0;

export const SCENES = {
  'open': flatShot(W0, H0, 180, openShot),
  'mapPacific': mapOf('mapPacific'),
  'mapPacificTall': mapOf('mapPacificTall'),
  'mapKorea': mapOf('mapKorea'),
  'mapKoreaWide': mapOf('mapKoreaWide'),
  'mapEastSea': mapOf('mapEastSea'),
  'l1Ground': secShot(p => { ground1(p, { kind: 'l1' }); return { grass: [-5.0, lg(-5), 0], house: [-3.5, 2.4, -1.5], well: [-0.5, 2.3, -0.4], wellWater: [-0.5, lwt(-0.5), 0], waterTable: [-2.6, lwt(-2.6), 0], soilDry: [-2.0, 0.7, 0], groundwater: [-3.0, -0.8, 0], rock: [-1.5, -2.6, 0], river: [3.9, riverY, -0.8], riverSide: [3.9, -0.2, 0] }; }),
  'n1Ground': secShot(p => { ground1(p, { kind: 'n1' }); return { soilDry: [-2.0, 0.7, 0], groundwater: [-1.0, -0.8, 0], rock: [-1.0, -2.6, 0], river: [3.9, riverY, -0.8] }; }),
  'e1Ground': secShot(p => { ground1(p, { kind: 'e1' }); return { rain: [-2.0, 2.4, 0], soak: [-2.0, 0.7, 0], groundwater: [-1.0, -0.8, 0], rock: [-1.0, -2.6, 0], river: [3.9, riverY, -0.8], riverSide: [3.9, -0.25, 0] }; }, { view: [12.6, 9.8], look: [0, 1.0, -0.8] }),
  'd1Island': secShot(p => {
    M.section(p, { x0: -6.2, x1: 6.2, base: -3.6, top: islandTop, wt: x => islandTop(x) < 0 ? 0 : islandWt(x), rockTop: () => -3.0, salt: x => islandTop(x) <= 0 ? 0 : -2.7 * islandWt(x), sea: 0, well: { x: -0.9, r: 0.2, deep: -0.25 } });
    M.pump(p, -0.9, islandTop(-0.9) - 0.03, -0.35);
    house(p, 1.1, islandTop(1.1) - 0.05, -1.4, 1.0, { turn: -0.3, roof: 0x3f7fb0 });
    tree(p, 2.5, islandTop(2.5) - 0.08, -1.3, 0.9, 0); tree(p, -2.6, islandTop(-2.6) - 0.08, -1.6, 0.95, 1); tree(p, -1.9, islandTop(-1.9) - 0.05, -2.1, 0.75, 0);
    M.clouds(p, [[-2.6, 4.2, -1.2, 1.2], [-0.4, 4.45, -1.4, 1.0], [2.6, 4.2, -1.3, 1.1]]);
    M.rain(p, -3.6, 3.4, 2.4, 3.55, 85);
    return { rain: [1.8, 3.0, 0], well: [-0.9, islandTop(-0.9) + 0.6, -0.35], fresh: [0.8, -0.4, 0], seaGround: [3.0, -2.5, 0], seaL: [-5.6, -0.4, 0], seaR: [5.6, -0.4, 0], rock: [0, -3.3, 0], land: [1.9, islandTop(1.9), 0] };
  }, { view: [13, 10], look: [0, 0.8, -0.8] }),
  'd1Well': secShot(p => {
    M.section(p, { top: coastTop, wt: x => coastTop(x) < 0 ? 0 : coastWt(x), rockTop: x => -2.7 - 0.1 * Math.sin(x), salt: x => x > 2.6 ? 0 : -2.6 * coastWt(x), sea: 0, well: { x: -1.3, r: 0.3, deep: -0.6 }, sand: x => x > 1.4 });
    M.wellHead(p, -1.3, coastTop(-1.3) - 0.02, -0.4);
    house(p, -4.3, coastTop(-4.3) - 0.05, -1.3, 1.15, { turn: 0.3, style: 'tile' }); house(p, -2.7, coastTop(-2.7) - 0.05, -2.1, 0.95, { turn: -0.2, roof: 0x3f7fb0 }); house(p, 0.1, coastTop(0.1) - 0.05, -1.7, 1.0, { turn: 0.15, roof: 0xb4512e });
    tree(p, -5.5, coastTop(-5.5) - 0.05, -1.9, 0.95, 1); tree(p, -3.3, coastTop(-3.3) - 0.05, -0.9, 0.6, 0);
    return { well: [-1.3, coastTop(-1.3) + 1.8, -0.4], wellWater: [-1.3, coastWt(-1.3), 0], groundwater: [-3.8, -0.4, 0], waterTable: [-3.0, coastWt(-3), 0], sea: [4.8, -0.4, 0], seaGround: [3.2, -2.0, 0], beach: [2.0, coastTop(2), 0], village: [-3.5, 2.4, -1.5] };
  }),
  'd1WellPlain': secShot(p => {
    M.section(p, { top: coastTop, wt: x => coastTop(x) < 0 ? 0 : coastWt(x), rockTop: x => -2.7 - 0.1 * Math.sin(x), salt: x => x > 2.6 ? 0 : -99, sea: 0, well: { x: -1.3, r: 0.3, deep: -0.6 }, sand: x => x > 1.4 });
    M.wellHead(p, -1.3, coastTop(-1.3) - 0.02, -0.4);
    house(p, -4.3, coastTop(-4.3) - 0.05, -1.3, 1.15, { turn: 0.3, style: 'tile' }); house(p, -2.7, coastTop(-2.7) - 0.05, -2.1, 0.95, { turn: -0.2, roof: 0x3f7fb0 }); house(p, 0.1, coastTop(0.1) - 0.05, -1.7, 1.0, { turn: 0.15, roof: 0xb4512e });
    tree(p, -5.5, coastTop(-5.5) - 0.05, -1.9, 0.95, 1); tree(p, -3.3, coastTop(-3.3) - 0.05, -0.9, 0.6, 0);
    return { well: [-1.3, coastTop(-1.3) + 1.8, -0.4], wellWater: [-1.3, coastWt(-1.3), 0], groundwater: [-3.8, -0.4, 0], waterTable: [-3.0, coastWt(-3), 0], sea: [4.8, -0.4, 0], seaGround: [3.2, -2.0, 0], beach: [2.0, coastTop(2), 0], village: [-3.5, 2.4, -1.5] };
  }),
  'i2Tank': one(p => M.tank(p), { view: [17, 11], look: [0, 3.95, 0], elev: 0.2, turn: -0.08, px: 150 }),
  'tankOff': one(p => M.tank(p, { lamp: false, fan: false }), { view: [17, 11], look: [0, 3.95, 0], elev: 0.2, turn: -0.08, px: 150 }),
  'tankLamp': one(p => M.tank(p, { lamp: true, fan: false }), { view: [17, 11], look: [0, 3.95, 0], elev: 0.2, turn: -0.08, px: 150 }),
  'l2Dish': one(p => { M.table(p, 9.8, 3.6); const a = M.heatSet(p, -2.5, { wet: true }), b = M.heatSet(p, 2.5, { wet: false }); return { wet: a, dry: b, salt: [2.5, 2.25, 0], steam: [-2.5, 3.6, 0], lampL: [-2.5, 0.8, 0], lampR: [2.5, 0.8, 0], mid: [0, 2.2, 0] }; }, { view: [11.6, 6.8], look: [0, 2.2, 0], elev: 0.3, turn: -0.1, px: 170 }),
  'duck': one(p => { M.duck(p, 0, 0, 0, 2, { ry: -0.6 }); return { head: [0.3, 2.6, 0.5], body: [0, 0.9, 1] }; }, { view: [5.2, 4.4], look: [0, 1.7, 0], elev: 0.22, turn: 0, px: 220 }),
  'steamDuck': seaShot(1680, 1240, () => duckSea()),
  'duckSpill': seaShot(1680, 1200, () => spillSea()),
  'squidBoat': seaShot(1680, 1160, () => squidSea()),
  'duckBeach': one(p => X.duckBeach(p), { view: [13.6, 8.4], look: [0, 0, 0], elev: 0.55, turn: 0, px: 140 }),
  'iceberg': one(p => X.iceberg(p), { view: [11.6, 10.4], look: [0, -2.7, 0], elev: 0.1, turn: 0, px: 140, ground: 0 }),
  'glacier': one(p => X.glacier(p), { view: [17, 12.6], look: [0, 1.0, 0], elev: 0.55, turn: -0.18, px: 150 }),
  'buoy': one(p => X.buoy(p), { view: [9.4, 10.8], look: [0, -1.7, 0], elev: 0.12, turn: 0, px: 140, ground: 0 }),
  'argo': one(p => X.argo(p), { view: [6.6, 8.6], look: [0, -3.0, 0], elev: 0.12, turn: 0, px: 140, ground: 0 }),
  'ctdShip': one(p => X.ctd(p), { view: [11.8, 11], look: [0, -1.5, 0], elev: 0.12, turn: 0, px: 140, ground: 0 }),
  'useFarm': one(p => X.farm(p), { view: [14, 9], look: [0, 0.2, 0], elev: 0.55, turn: -0.2, px: 140 }),
  'useIndustry': one(p => X.factory(p), { view: [14, 10], look: [0, 1.6, 0], elev: 0.42, turn: -0.2, px: 140 }),
  'useDam': one(p => X.dam(p), { view: [15.4, 12.4], look: [0, 1.3, 0], elev: 0.58, turn: -0.22, px: 140 }),
  'useRiver': one(p => X.cityRiver(p), { view: [13.6, 9.4], look: [0, 0.3, 0], elev: 0.55, turn: -0.18, px: 140 }),
  'useHome': one(p => X.kitchen(p), { view: [10.6, 7.6], look: [0, 2.5, 0], elev: 0.24, turn: -0.14, px: 170 }),
  'footCoffee': one(p => X.coffee(p), { view: [7.6, 5], look: [0, 1.2, 0], elev: 0.45, turn: 0, px: 200 }),
  'footBread': one(p => X.bread(p), { view: [8, 5.4], look: [0, 0.5, 0], elev: 0.5, turn: 0, px: 180 }),
  'footTshirt': one(p => X.tshirt(p), { view: [6.6, 6.6], look: [0, 2.2, 0], elev: 0.08, turn: -0.12, px: 170 }),
  'footBeef': one(p => X.beef(p), { view: [6, 4.4], look: [0, 0.3, 0], elev: 0.75, turn: 0, px: 200 }),
  'waterRatio': one(p => { M.table(p, 11, 3.6); M.cylinder(p, -3.2, 0, 0, { r: 1.25, h: 4.0, level: 3.9, color: M.C.sea, op: 0.82, foot: false }); M.cylinder(p, 0.2, 0, 0, { r: 0.36, h: 3.0, level: 2.64, color: M.C.ice, op: 0.95 }); M.cylinder(p, 1.9, 0, 0, { r: 0.36, h: 3.0, level: 1.14, color: M.C.ground, op: 0.92 }); M.watchGlass(p, 3.9, 0, 0.2, 0.7); for (const [x, z] of [[3.75, 0.2], [4.08, 0.3]]) M.dropAt(p, x, 0.09, z, 0.11, M.C.river); return { sea: [-3.2, 2.4, 1.25], glacier: [0.2, 1.8, 0.36], ground: [1.9, 1.0, 0.36], river: [3.9, 0.3, 0.2] }; }, { view: [11.8, 6.8], look: [0, 1.8, 0], elev: 0.24, turn: -0.08, px: 160 }),
  'bottle1000': one(p => { M.cylinder(p, 0, 0, 0, { r: 1.1, h: 5.2, level: 0, spout: true }); const ink = paint(0x2c4a5c); for (const y of [2.62, 4.92]) { const pts = N(30, i => { const a = -0.62 + 1.24 * i / 29; return [Math.sin(a) * 1.12, y, Math.cos(a) * 1.12]; }); P.tube(p, pts, 0.028, ink); } return { m500: [-0.65, 2.62, 0.9], m1000: [-0.65, 4.92, 0.9], tick500: [0.65, 2.62, 0.9], tick1000: [0.65, 4.92, 0.9] }; }, { view: [4.6, 7], look: [0, 2.8, 0], elev: 0.16, turn: 0, px: 240 }),
  'dishSea': one(p => { M.heatDish(p, true); return { water: [0, 0.6, 0], rim: [1.9, 0.7, 0] }; }, { view: [5, 3.4], look: [0, 0.5, 0], elev: 0.55, turn: 0, px: 200 }),
  'dishSalt': one(p => { M.heatDish(p, false); return { salt: [0, 0.5, 0], rim: [1.9, 0.7, 0] }; }, { view: [5, 3.4], look: [0, 0.5, 0], elev: 0.55, turn: 0, px: 200 }),
  'saltCrystals': one(p => { M.watchGlassDark(p, 0, 0, 0, 3.0); [[-0.7, 0.3, 1.25, 0.5, 0], [0.75, -0.2, 0.95, -0.35, 0], [0.45, 0.95, 0.66, 0.9, 0.06], [-1.6, -0.55, 0.56, 1.3, 0], [1.75, 0.6, 0.45, 0.2, 0], [-0.1, -1.1, 0.6, -0.8, 0], [1.3, -1.15, 0.36, 0.6, 0], [-1.5, 1.05, 0.4, -0.3, 0], [0.0, 0.1, 0.42, 0.2, 0.5]].forEach(([x, z, s, t, q], i) => M.crystal(p, x, i === 8 ? 1.15 : 0.14, z, s, t, q)); return { crystal: [-0.7, 1.4, 0.3] }; }, { view: [6.8, 4.8], look: [0, 0.5, 0], elev: 0.6, turn: 0, px: 170 }),
  'beakers2': one(p => { M.table(p, 8.4, 4.2); [[-2.0, 30], [2.0, 40]].forEach(([x, g]) => { M.cylinder(p, x, 0, -0.5, { r: 1.05, h: 2.9, level: 2.2, color: 0x4aa6bf, op: 0.55, foot: false }); M.saltDish(p, x, 0, 1.2, 0.85, g === 40 ? 27 : 9); }); return { left: [-2, 1.4, 0.55], right: [2, 1.4, 0.55], saltL: [-2, 0.4, 1.2], saltR: [2, 0.6, 1.2] }; }, { view: [9, 6], look: [0, 1.2, 0], elev: 0.42, turn: 0, px: 170 }),
  'saltParts': one(p => { const at = {}; [['NaCl', -3.9, 27.2], ['MgCl2', -1.75, 3.8], ['MgSO4', 0.05, 1.7], ['CaSO4', 1.65, 1.3], ['K2SO4', 3.15, 0.9], ['etc', 4.55, 0.1]].forEach(([k, x, m], i) => { const r = i === 0 ? 1.3 : i === 1 ? 0.85 : 0.68; M.saltDish(p, x, 0, 0, r, m); at[k] = [x, 0.2, r * 0.9]; }); return at; }, { view: [12, 4.4], look: [0, 0.3, 0], elev: 0.62, turn: 0, px: 190 }),
};
