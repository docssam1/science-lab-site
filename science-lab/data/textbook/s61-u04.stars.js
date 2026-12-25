// 6-1 4단원 별자리 자료. [적경(도), 적위(도), 등급](J2000). 교재 그림(figures)과 3D 소품(parts)이 함께 쓴다.
export const CON = {
  orion: { name: '오리온자리', stars: { bet: [88.79, 7.41, 0.5], rig: [78.63, -8.2, 0.1], bel: [81.28, 6.35, 1.6], sai: [86.94, -9.67, 2.1], min: [83, -0.3, 2.2], aln: [84.05, -1.2, 1.7], alk: [85.19, -1.94, 1.8], mei: [83.78, 9.93, 3.4] },
    lines: ['bet mei bel', 'bet alk', 'bel min', 'min aln alk', 'alk sai', 'min rig'] },
  gemini: { name: '쌍둥이자리', stars: { cas: [113.65, 31.89, 1.6], pol: [116.33, 28.03, 1.1], alh: [99.43, 16.4, 1.9], meb: [100.98, 25.13, 3], tej: [95.74, 22.51, 2.9], pro: [93.72, 22.51, 3.3], was: [110.03, 21.98, 3.5], mek: [106.03, 20.57, 3.9], kap: [116.11, 24.4, 3.6], tau: [107.78, 30.25, 4], xi: [101.32, 12.9, 3.4], lam: [109.52, 16.54, 3.6] },
    lines: ['cas tau meb tej pro', 'cas pol', 'pol kap', 'pol was mek alh', 'was lam xi'] },
  leo: { name: '사자자리', stars: { reg: [152.09, 11.97, 1.4], eta: [151.83, 16.76, 3.5], alg: [154.99, 19.84, 2], zet: [154.17, 23.42, 3.4], mu: [148.19, 26.01, 3.9], eps: [146.46, 23.77, 3], zos: [168.53, 20.52, 2.6], che: [168.56, 15.43, 3.3], den: [177.26, 14.57, 2.1] },
    lines: ['reg eta alg zet mu eps', 'alg zos den che reg', 'zos che'] },
  lyra: { name: '거문고자리', stars: { veg: [279.23, 38.78, 0], e: [281.08, 39.67, 4.3], z: [281.19, 37.61, 4.2], she: [282.52, 33.36, 3.5], sul: [284.74, 32.69, 3.3], d: [283.43, 36.9, 4.2] },
    lines: ['veg e z veg', 'z she sul d z'] },
  cygnus: { name: '백조자리', stars: { den: [310.36, 45.28, 1.3], sad: [305.56, 40.26, 2.2], alb: [292.68, 27.96, 3.1], gie: [311.55, 33.97, 2.5], d: [296.24, 45.13, 2.9], z: [318.23, 30.23, 3.2], i: [292.43, 51.73, 3.8] },
    lines: ['den sad alb', 'i d sad gie z'] },
  aquila: { name: '독수리자리', stars: { alt: [297.7, 8.87, 0.8], tar: [296.56, 10.61, 2.7], sha: [298.83, 6.41, 3.7], d: [291.37, 3.11, 3.4], th: [302.83, -0.82, 3.2], z: [286.35, 13.86, 3], lam: [286.56, -4.88, 3.4] },
    lines: ['tar alt sha th', 'alt d lam', 'd z'] },
  pegasus: { name: '페가수스자리', stars: { mar: [346.19, 15.21, 2.5], sch: [345.94, 28.08, 2.4], gen: [3.31, 15.18, 2.8], alp: [2.1, 29.09, 2.1], eni: [326.05, 9.88, 2.4], th: [332.55, 6.2, 3.5], hom: [340.37, 10.83, 3.4], mat: [340.75, 30.22, 2.9], mu: [342.5, 24.6, 3.5], io: [331.75, 25.35, 3.8] },
    lines: ['mar sch alp gen mar', 'mar hom th eni', 'sch mat', 'sch mu io'] },
};
export const SEASON = { spring: ['leo'], summer: ['cygnus', 'lyra', 'aquila'], autumn: ['pegasus'], winter: ['orion', 'gemini'] };
const D = Math.PI / 180, wrap = a => ((a + 540) % 360) - 180;
// 하늘의 한 부분을 펼친다. 남쪽을 보고 선 모습이므로 북쪽이 위, 동쪽이 왼쪽. ids의 별을 [x, y](화면 방향)로 돌려준다.
export function flatSky(ids) {
  const all = ids.flatMap(i => Object.values(CON[i].stars)), ref = all[0][0];
  const ra0 = ref + all.reduce((s, q) => s + wrap(q[0] - ref), 0) / all.length, de0 = all.reduce((s, q) => s + q[1], 0) / all.length;
  return ([ra, de]) => { const a = wrap(ra - ra0) * D, d = de * D, d0 = de0 * D, c = Math.sin(d0) * Math.sin(d) + Math.cos(d0) * Math.cos(d) * Math.cos(a); return [-Math.cos(d) * Math.sin(a) / c, -(Math.cos(d0) * Math.sin(d) - Math.sin(d0) * Math.cos(d) * Math.cos(a)) / c]; };
}
// 네모 칸 안에 별자리를 꽉 차게 놓는다. 돌려주는 값: { 별자리: { 별: [x, y] } }
export function fitSky(ids, x, y, w, h) {
  const f = flatSky(ids), raw = ids.map(i => [i, Object.entries(CON[i].stars).map(([k, q]) => [k, f(q)])]), pts = raw.flatMap(r => r[1].map(q => q[1]));
  const lo = [0, 1].map(j => Math.min(...pts.map(p => p[j]))), hi = [0, 1].map(j => Math.max(...pts.map(p => p[j]))), k = Math.min(w / (hi[0] - lo[0]), h / (hi[1] - lo[1]));
  const ox = x + (w - (hi[0] - lo[0]) * k) / 2, oy = y + (h - (hi[1] - lo[1]) * k) / 2;
  return Object.fromEntries(raw.map(([i, list]) => [i, Object.fromEntries(list.map(([n, p]) => [n, [+(ox + (p[0] - lo[0]) * k).toFixed(1), +(oy + (p[1] - lo[1]) * k).toFixed(1)]]))]));
}
// 서울(북위 37.5도)에서 남쪽을 보고 선 하늘. 시간각 H(도, 남중 뒤가 +)와 적위(도) → 평면 [x, y]. 지평선은 y = 0인 곧은 선, 동쪽이 왼쪽(x < 0).
export function southView(H, dec) {
  const p = 37.5 * D, h = H * D, d = dec * D, up = Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(h), north = Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(h), east = -Math.cos(d) * Math.sin(h);
  return [2 * -east / (1 - north), 2 * up / (1 - north)];
}
