// 교재 그림용 3D 부품: 물 단원(얼음, 물, 비커, 페트병, 저울, 가열 장치, 물방울, 물 모으는 장치).
// 비커, 얼음, 물방울, 고드름, 가열 장치의 모양과 비율은 안쌤 줄기과학 앱(docssam1/anssaem-julgi-science-advisor,
// js/lab.js)과 우리 장면(scenes/mini-humidifier.js)에서 가져와 다듬었다. 원장 허락 2026-12-25.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal, glass, COL } from './parts.js';
const PI = Math.PI, H = PI / 2;
export const seed = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const soft = (color, opacity, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.12, transparent: true, opacity, depthWrite: false, clearcoat: 1, clearcoatRoughness: 0.1, ...o });
export const W = { water: 0x5fb9e4, top: 0xa6ddf3, ice: 0xc6e9f7, iceIn: 0xe9f7fc, rim: 0x86b7cc, mark: 0x3c5a6e };
const order = (m, n) => { m.renderOrder = n; return m; };
const quiet = m => { m.userData.noShadow = true; return m; };
export const ball = (p, x, y, z, a, b, c, mat) => { const m = mesh(p, new THREE.SphereGeometry(1, 32, 20), mat, x, y, z); m.scale.set(a, b ?? a, c ?? a); return m; };
const hoop = (p, y, r, t, mat) => { const m = torus(p, r, t, mat, 0, y, 0); m.rotation.x = H; return m; };

// 물 덩어리(원기둥). 윗면은 밝은 면으로 따로 얹어 물 높이가 또렷하게 보이게 한다.
export function pool(p, r, y0, y1, { color = W.water, top = W.top, opacity = 0.72 } = {}) {
  order(cyl(p, r, r, y1 - y0, soft(color, opacity), 0, (y0 + y1) / 2, 0), 2);
  order(cyl(p, r, r, 0.015, soft(top, 0.86), 0, y1, 0), 3); return y1;
}
// 얼음 조각
export function ice(p, x, y, z, s = 1, { rot = [0, 0, 0], round = 0.13 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot);
  order(box(g, s, s, s, soft(W.ice, 0.62, { roughness: 0.2 }), 0, 0, 0, round * s), 3); order(box(g, s * 0.8, s * 0.8, s * 0.8, soft(W.iceIn, 0.75, { roughness: 0.35 }), 0, 0, 0, 0.16 * s), 2);
  for (let k = 0; k < 4; k++) order(ball(g, (seed(k) - 0.5) * 0.5 * s, (seed(k + 7) - 0.5) * 0.5 * s, 0.38 * s, 0.03 * s, 0.045 * s, 0.02 * s, soft(0xffffff, 0.95)), 4);
  const shade = quiet(mesh(p, new THREE.PlaneGeometry(s * 1.25, s * 1.05), new THREE.MeshBasicMaterial({ color: 0x4a7d95, transparent: true, opacity: 0.16, depthWrite: false }), x + 0.08 * s, y - s / 2 + 0.004, z + 0.02)); shade.rotation.x = -H; shade.visible = !!p.userData.shade;
  return g;
}
export function drop(p, x, y, z, s = 0.1, { flat = 1 } = {}) {
  const g = grp(p, x, y, z); order(ball(g, 0, 0, 0, s, s * 1.2, s * flat, soft(0x4fb2e2, 0.88)), 5); order(ball(g, -0.32 * s, 0.42 * s, 0.82 * s * flat, 0.24 * s, 0.32 * s, 0.14 * s, new THREE.MeshBasicMaterial({ color: 0xffffff })), 6); return g;
}
// 비커. 앞쪽에 눈금이 있고 테두리와 바닥 선이 또렷하다.
export function beaker(p, x, y, z, { r = 1, h = 2.4, marks = true, spout = true } = {}) {
  const g = grp(p, x, y, z);
  order(lathe(g, [[0, 0.02], [r - 0.08, 0.02], [r - 0.02, 0.05], [r, 0.11], [r, h]], soft(0xb9dcea, 0.24, { side: THREE.DoubleSide })), 1);
  const rim = soft(W.rim, 0.95), pts = N(96, i => { const u = 2 * PI * i / 96, d = Math.atan2(Math.sin(u - H), Math.cos(u - H)), b = spout ? 0.17 * Math.exp(-((d / 0.23) ** 2)) : 0; return new THREE.Vector3(Math.sin(u) * (r + b), h + b * 0.35, Math.cos(u) * (r + b)); });
  order(mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 180, 0.034, 10, true), rim), 7); order(hoop(g, 0.05, r - 0.02, 0.04, rim), 1);
  for (const k of [-1, 1]) order(line(g, [k * r, 0.1, 0], [k * r, h, 0], soft(W.rim, 0.55), 0.016), 7);
  if (marks) for (let i = 1; i <= 6; i++) { const a = i % 2 ? 0.2 : 0.32, yy = h * i / 7.4 + 0.04, q = N(8, k => { const u = 0.32 + a * k / 7; return [Math.sin(u) * (r + 0.012), yy, Math.cos(u) * (r + 0.012)]; }); order(tube(g, q, 0.016, matte(W.mark)), 8); }
  return g;
}
// 접시(납작한 유리 접시)
export function dish(p, x, z, r = 1.5) { const g = grp(p, x, 0, z); order(lathe(g, [[0, 0.03], [r - 0.12, 0.03], [r, 0.1], [r + 0.05, 0.34], [r + 0.09, 0.35], [r + 0.03, 0.04], [r - 0.1, 0]], soft(0xb9dcea, 0.42, { side: THREE.DoubleSide })), 1); order(hoop(g, 0.35, r + 0.07, 0.028, soft(W.rim, 0.95)), 7); return g; }
// 뚜껑 있는 플라스틱병. level: 안에 든 것의 높이, frozen이면 얼음
export function bottle(p, x, y, z, { level = 1.5, frozen = false, h = 2.7, r = 0.72, mark = 0 } = {}) {
  const g = grp(p, x, y, z), prof = (q, top) => { const o = [[0, 0.06], [q - 0.14, 0.03], [q - 0.03, 0.1], [q, 0.24]]; const sh = h - 0.62; o.push([q, Math.min(sh, top)]); if (top > sh) o.push([q * 0.9, sh + 0.2], [q * 0.6, sh + 0.42], [q * 0.4, sh + 0.55], [q * 0.4, h]); return o; };
  const mat = frozen ? soft(0xd3eef8, 0.93, { roughness: 0.45 }) : soft(W.water, 0.74);
  order(lathe(g, [...prof(r - 0.05, level).filter(q => q[1] <= level + 0.001), [0, level]], mat), 2);
  if (frozen) { const cap = order(ball(g, 0, level - 0.02, 0, r - 0.06, 0.13, r - 0.06, soft(0xeaf8fd, 0.95, { roughness: 0.4 })), 3); cap.userData.noShadow = true; N(9, i => order(line(g, [(seed(i) - 0.5) * r, 0.3 + seed(i + 3) * (level - 0.6), r * 0.7], [(seed(i + 9) - 0.5) * r * 1.2, 0.35 + seed(i + 5) * (level - 0.6), r * 0.7], soft(0xffffff, 0.9), 0.012), 4)); }
  else order(cyl(g, r - 0.06, r - 0.06, 0.016, soft(W.top, 0.9), 0, level, 0), 3);
  order(lathe(g, prof(r, 9), soft(0xb9dcea, 0.24, { side: THREE.DoubleSide })), 5);
  for (const k of [-1, 1]) order(line(g, [k * r, 0.24, 0], [k * r, h - 0.62, 0], soft(W.rim, 0.75), 0.018), 6); order(hoop(g, 0.09, r - 0.05, 0.03, soft(W.rim, 0.9)), 1);
  cyl(g, r * 0.5, r * 0.5, 0.34, paint(0x2f6b4a), 0, h + 0.05, 0); if (mark) order(hoop(g, mark, r + 0.015, 0.022, matte(0xd23b2f)), 8);
  return g;
}
// 전자저울. 화면은 비워 두고 자리(lcd)만 알려 준다(숫자는 교재에서 글자로 얹는다).
export function scale(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z); box(g, 3.5, 0.62, 2.7, paint(0xf1ede4), 0, 0.33, 0, 0.14); box(g, 3.1, 0.1, 2.3, metal(0xc4ccd4, { roughness: 0.35 }), 0, 0.72, -0.05, 0.05);
  box(g, 1.75, 0.42, 0.05, matte(0xdce8d2), 0, 0.33, 1.36, 0.03); for (const k of [-1, 1]) cyl(g, 0.11, 0.11, 0.06, paint(k < 0 ? 0x2f6b4a : 0x8a7f6c), k * 1.25, 0.33, 1.37).rotation.x = H;
  return { top: 0.77, lcd: [x, 0.33, z + 1.4] };
}
// 고드름이 달린 처마
export function icicles(p, { n = 7, dripping = false } = {}) {
  box(p, 5.4, 0.34, 1.5, matte(0x9a6a45), 0, 3.5, 0, 0.06); box(p, 5.5, 0.24, 1.6, matte(0xf6fbff), 0, 3.78, 0, 0.1);
  N(n, i => { const x = (i - (n - 1) / 2) * 0.72, l = 1.1 + seed(i + 92) * 1.35, m = lathe(p, [[0, -l], [0.05, -l + 0.06], [0.13, -l * 0.62], [0.2, -l * 0.3], [0.27, -0.06], [0.3, 0]], soft(0xbfe5f5, 0.9, { roughness: 0.16 }), x, 3.36, 0.42, 28); order(m, 2); order(line(p, [x - 0.07, 3.2, 0.66], [x - 0.03, 3.36 - l * 0.7, 0.54], soft(0xffffff, 0.95), 0.022), 3); if (dripping) drop(p, x, 3.36 - l - 0.16 - seed(i) * 0.5, 0.42, 0.09); });
}
// 빨랫줄에 널린 수건
export function towel(p, { wet = true } = {}) {
  for (const x of [-2.1, 2.1]) { cyl(p, 0.075, 0.075, 3.6, metal(), x, 1.8, 0); box(p, 0.3, 0.14, 1.6, paint(0x5b5140), x, 0.08, 0, 0.05); } line(p, [-2.25, 3.55, 0], [2.25, 3.55, 0], metal(), 0.06);
  const c = wet ? 0x3f8f86 : 0x7cc3b8, geo = new THREE.PlaneGeometry(2.9, 2.5, 40, 20), a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.09 * Math.sin(a.getX(i) * 4.2) * (0.35 + (1.25 - a.getY(i)) / 2.5)); geo.computeVertexNormals();
  mesh(p, geo, matte(c, { side: THREE.DoubleSide }), 0, 2.3, 0.08); for (const y of [1.25, 1.42]) box(p, 2.88, 0.07, 0.02, matte(0xffffff), 0, y, 0.2, 0.01); for (const x of [-1.05, 1.05]) box(p, 0.15, 0.46, 0.2, paint(0xe6a63c), x, 3.45, 0.08, 0.04);
  if (wet) N(5, i => drop(p, -1.2 + i * 0.6, 0.86 - seed(i) * 0.35, 0.2, 0.085));
}
// 가열 장치(전기 가열판)
export function hotplate(p) { box(p, 3.5, 0.46, 2.9, paint(0xf1ede4), 0, 0.25, 0, 0.12); cyl(p, 1.4, 1.4, 0.1, paint(0x3a3732), 0, 0.52, 0); for (const r of [0.45, 0.8, 1.15]) hoop(p, 0.575, r, 0.034, new THREE.MeshBasicMaterial({ color: 0xe8662e })); const k = cyl(p, 0.17, 0.19, 0.16, paint(0x3a3732), 0.95, 0.25, 1.48); k.rotation.x = H; const l = ball(p, -0.95, 0.25, 1.46, 0.08, 0.08, 0.04, new THREE.MeshBasicMaterial({ color: 0xe8662e })); quiet(l); return 0.6; }
export const bubbles = (p, r, y0, y1, n, s) => N(n, i => { const a = i * 2.4, k = Math.sqrt(seed(i + 49)) * (r - 0.12), f = seed(i * 2 + 7), q = s * (0.6 + 0.9 * f); order(ball(p, k * Math.cos(a), y0 + (y1 - y0) * f, k * Math.sin(a), q, q, q, soft(0xf2fbff, 0.72)), 4); order(ball(p, k * Math.cos(a) - q * 0.3, y0 + (y1 - y0) * f + q * 0.4, k * Math.sin(a) + q * 0.8, q * 0.22, q * 0.26, q * 0.12, new THREE.MeshBasicMaterial({ color: 0xffffff })), 5); });
// 흰 김과 안개(작은 물방울 무리). 가장자리가 흐린 점을 카메라 쪽으로 세워 겹친다.
let puffMap; const puff = () => { if (puffMap) return puffMap; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.5, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return puffMap = new THREE.CanvasTexture(c); };
const puffAt = (p, x, y, z, s, o = 0.3, color = 0xc4d3da) => { const m = quiet(order(mesh(p, new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: puff(), color, toneMapped: false, transparent: true, opacity: o, depthWrite: false }), x, y, z), 9)); return m; };
// 하늘의 흰 구름(불투명한 흰색)은 뭉게구름으로, 김과 안개는 옅은 뭉치 하나로 그린다.
export const cloud = (p, x, y, z, s, o = 0.3, color = 0xc4d3da) => {
  if (o < 0.8 || color !== 0xffffff) return puffAt(p, x, y, z, s, o, color);
  const g = grp(p, x, y, z); [[-0.46, -0.06, 0.62], [-0.2, 0.08, 0.86], [0.12, 0.13, 0.98], [0.4, 0.02, 0.76], [0.62, -0.08, 0.5], [-0.06, -0.1, 0.8], [0.26, -0.11, 0.74]].forEach(([a, b, r], i) => { puffAt(g, a * s * 0.8, b * s * 0.8 - 0.03 * s, i * 0.012, r * s * 0.86, 0.5, 0xd3dee6); puffAt(g, a * s * 0.8, b * s * 0.8, 0.1 + i * 0.012, r * s * 0.78, 1, 0xffffff); }); return g;
};
export const steam = (p, x, y, z, n = 16, s = 1, color) => N(n * 2, i => { const f = i / (n * 2 - 1); cloud(p, x + Math.sin(i * 1.05) * (0.1 + 0.42 * f) * s, y + f * 1.8 * s, z + 0.02 * i, (0.55 + 0.75 * f) * s, 0.3 * (1 - f * 0.7), color); });
// 컵 바깥면에 맺힌 물방울
export const dew = (p, r, y0, y1, n, s = 0.065) => N(n, i => { const a = -1.22 + 2.44 * seed(i * 3 + 1), y = y0 + (y1 - y0) * seed(i + 7), q = s * (0.7 + 0.8 * seed(i + 40)); const d = drop(p, Math.sin(a) * (r + 0.01), y, Math.cos(a) * (r + 0.01), q, { flat: 0.42 }); d.rotation.y = a; });
