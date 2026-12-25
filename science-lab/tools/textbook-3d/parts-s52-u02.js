// 교재 3D 부품: 5-2 「열과 우리 생활」(온도계 세 가지, 시온 붙임딱지 판, 난로, 구들, 보온병, 창, 벽).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal, glass } from './parts.js';
import { seed, ball } from './parts-water.js';
const PI = Math.PI, H = PI / 2;
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const tr = (color, opacity, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.14, transparent: true, opacity, depthWrite: false, clearcoat: 1, ...o });
export const od = (m, n) => { m.renderOrder = n; return m; };
export const flat = (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
export const RED = 0xd8342c;

// 알코올 온도계. val은 빨간 기둥이 가리키는 온도. 눈금은 min~max, 1칸 = step ℃, 10 ℃마다 긴 눈금.
// 돌려주는 y(v)로 눈금 높이를 알 수 있다(글자는 교재에서 얹는다).
export function thermo(p, x, y, z, { val = 25, min = 0, max = 100, L = 3.6, step = 2, board = true, s = 1, r = 0.09 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const y0 = 0.45, Y = v => y0 + (v - min) / (max - min) * L;
  if (board) box(g, 0.86, L + 0.75, 0.09, matte(0xfbf8ef), 0, y0 + L / 2 - 0.03, -0.11, 0.09);
  od(cyl(g, r, r, L + 0.25, tr(0xcfe6ee, 0.42), 0, y0 + (L + 0.25) / 2 - 0.05, 0, 24), 4);
  od(ball(g, 0, y0 - 0.17, 0, r * 2.1, r * 2.5, r * 2.1, paint(RED)), 2);
  cyl(g, r * 0.5, r * 0.5, Y(val) - y0 + 0.18, paint(RED), 0, (Y(val) + y0 - 0.18) / 2, 0, 16);
  ball(g, 0, y0 + L + 0.2, 0, r, r, r, tr(0xbfdbe6, 0.6));
  if (board) for (let v = min; v <= max; v += step) { const big = v % 10 === 0; box(g, big ? 0.24 : 0.13, big ? 0.022 : 0.012, 0.012, matte(0x2a2a2a), r + (big ? 0.14 : 0.085), Y(v), -0.055, 0.002); }
  const at = (v, dx = 0.42) => [x + dx * s, y + Y(v) * s, z];
  return { g, Y, at, top: [x, y + Y(val) * s, z], bulb: [x, y + (y0 - 0.17) * s, z + 0.2 * s] };
}
// 귀 체온계
export function earThermo(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const body = paint(0xf4f1ea);
  tube(g, [[0, 0.3, 0], [0.05, 1.0, 0], [0.18, 1.6, 0], [0.45, 1.95, 0]], 0.33, body, { n: 60 });
  ball(g, 0, 0.3, 0, 0.33, 0.3, 0.33, body);
  const head = grp(g, 0.5, 2.0, 0); head.rotation.z = -1.0; cyl(head, 0.3, 0.34, 0.3, body, 0, 0, 0); cyl(head, 0.12, 0.25, 0.42, metal(0xc9d1d9), 0, 0.33, 0); ball(head, 0, 0.55, 0, 0.12, 0.09, 0.12, paint(0x2f6b4a));
  box(g, 0.34, 0.46, 0.05, matte(0xbcd4b4), 0.05, 1.15, 0.33, 0.03); ball(g, 0.0, 0.6, 0.33, 0.11, 0.11, 0.05, paint(0x2f6b4a));
  return g;
}
// 적외선 온도계(총 모양). 렌즈는 +x 쪽
export function irThermo(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const k = paint(0xe6a63c), d = paint(0x3a3732);
  box(g, 1.7, 0.75, 0.62, k, 0, 1.75, 0, 0.2); cyl(g, 0.3, 0.3, 0.2, d, 0.93, 1.75, 0).rotation.z = H; cyl(g, 0.17, 0.17, 0.05, paint(0x7a2b25), 1.04, 1.75, 0).rotation.z = H;
  const h = grp(g, -0.3, 0.75, 0); h.rotation.z = -0.22; box(h, 0.55, 1.45, 0.46, d, 0, 0, 0, 0.18);
  box(g, 0.14, 0.42, 0.24, d, 0.2, 1.17, 0, 0.05); box(g, 0.75, 0.46, 0.05, matte(0xc7dcc0), -0.25, 1.8, 0.32, 0.03);
  return { lens: [x + 1.05 * s, y + 1.75 * s, z], screen: [x - 0.25 * s, y + 1.8 * s, z + 0.35 * s] };
}
// 시온 붙임딱지 색(파랑 40 ℃ 아래, 주황 40~60, 노랑 60 위)
export const SC = [0x3f74c9, 0xe8862f, 0xf4cc36];
// 붙임딱지를 붙인 판: 왼쪽 끝을 따뜻한 물컵으로 데운다. heat 0~n칸이 색이 변함
export function plate(p, x, y, z, { base = 0xc9773d, hot = 0, warm = 0, n = 7, len = 5.2, clear = false, cup = true } = {}) {
  const g = grp(p, x, y, z);
  const m = clear ? tr(0xbfe0ea, 0.5) : metal(base, { roughness: 0.35 });
  od(box(g, len, 0.14, 1.4, m, 0, 1.15, 0, 0.04), 2);
  const cw = (len - 0.5) / n;
  N(n, i => { const c = i < hot ? SC[2] : i < hot + warm ? SC[1] : SC[0]; box(g, cw * 0.82, 0.03, 0.9, matte(c, { roughness: 0.5 }), -len / 2 + 0.4 + cw * (i + 0.5), 1.235, 0, 0.012); });
  if (cup) { const c = grp(g, -len / 2 + 0.4, 0, 0); od(lathe(c, [[0, 0.02], [0.62, 0.02], [0.72, 1.05], [0.66, 1.05], [0.56, 0.08], [0, 0.08]], tr(0xbfdbe6, 0.45, { side: THREE.DoubleSide })), 3); od(cyl(c, 0.62, 0.56, 0.8, tr(0xe39a5f, 0.8), 0, 0.48, 0), 2); }
  box(g, 0.34, 1.08, 1.1, matte(0x8a7f6c), len / 2 - 0.35, 0.54, 0, 0.05);
  return { hotEnd: [x - len / 2 + 0.6, y + 1.3, z], far: [x + len / 2 - 0.6, y + 1.3, z], cup: [x - len / 2 + 0.4, y + 0.5, z + 0.6] };
}
// 전기난로
export function heater(p, x, y, z, s = 1, { on = true, turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  box(g, 1.8, 0.2, 0.8, paint(0x46534c), 0, 0.1, 0, 0.07); box(g, 1.7, 1.9, 0.3, paint(0xe8e2d4), 0, 1.2, -0.18, 0.1);
  box(g, 1.45, 1.55, 0.05, matte(on ? 0x5a2a1c : 0x3a3732), 0, 1.25, 0.0, 0.03);
  N(4, i => { const m = on ? new THREE.MeshBasicMaterial({ color: 0xff8a3c, toneMapped: false }) : metal(0x9aa5b1); cyl(g, 0.065, 0.065, 1.3, m, 0, 0.72 + i * 0.36, 0.09, 16).rotation.z = H; });
  N(9, i => line(g, [-0.68 + i * 0.17, 0.5, 0.2], [-0.68 + i * 0.17, 2.0, 0.2], metal(0xb8c1ca), 0.012));
  box(g, 1.55, 0.06, 0.06, metal(), 0, 2.02, 0.2, 0.02); box(g, 1.55, 0.06, 0.06, metal(), 0, 0.48, 0.2, 0.02);
  return { front: [x, y + 1.3 * s, z + 0.3 * s] };
}
// 벽 위에 다는 냉방기
export function aircon(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); box(g, 2.3, 0.75, 0.55, paint(0xf6f4ee), 0, 0, 0, 0.16); box(g, 2.0, 0.1, 0.1, matte(0x6d737a), 0, -0.24, 0.27, 0.03);
  box(g, 1.9, 0.06, 0.24, paint(0xe2e0d8), 0, -0.35, 0.32, 0.02).rotation.x = 0.55; ball(g, 0.92, 0.12, 0.29, 0.04, 0.04, 0.02, flat(0x54c27c)); return g;
}
// 속이 보이는 방(뒷벽과 왼쪽 벽)
export function room(p, { w = 8, h = 4.6, d = 4 } = {}) {
  box(p, w, 0.18, d, matte(0xd2a86e), 0, -0.09, 0, 0.03); N(9, i => box(p, w, 0.006, 0.025, matte(0xb48a55), 0, 0.006, -d / 2 + i * d / 9, 0.002));
  box(p, w, h, 0.18, matte(0xf1e8d6), 0, h / 2, -d / 2 - 0.09, 0.02); box(p, 0.18, h, d, matte(0xe9dec6), -w / 2 - 0.09, h / 2, 0, 0.02);
  box(p, 1.8, 1.4, 0.06, matte(0xbfd9ea), 1.0, 2.8, -d / 2 + 0.02, 0.02); for (const k of [-0.95, 0, 0.95]) box(p, 0.09, 1.55, 0.1, paint(0xf6f4ee), 1.0 + k, 2.8, -d / 2 + 0.05, 0.02);
  for (const k of [-0.75, 0.75]) box(p, 2.0, 0.09, 0.1, paint(0xf6f4ee), 1.0, 2.8 + k, -d / 2 + 0.05, 0.02);
}
// 벽돌 쌓기(가로 w, 높이 h, 두께 t). x, y는 왼쪽 아래가 아니라 가운데 아래
export function bricks(p, x, y, z, w, h, t, c = 0xb4623f) {
  const g = grp(p, x, y, z), rows = Math.round(h / 0.3), bh = h / rows;
  N(rows, r => { const off = r % 2 ? 0.35 : 0; let u = -w / 2; let k = 0; while (u < w / 2 - 0.01) { const len = Math.min(k === 0 && off ? off : 0.7, w / 2 - u); box(g, len - 0.035, bh - 0.035, t, matte(c, { roughness: 0.85 }), u + len / 2, r * bh + bh / 2, 0, 0.012).material.color.multiplyScalar(0.92 + 0.16 * seed(r * 13 + k)); u += len; k++; } });
  box(g, w - 0.04, h - 0.02, t - 0.05, matte(0xd9d3c7), 0, h / 2, 0, 0.005);
  return g;
}
// 스타이로폼 알갱이 판
export function foam(p, x, y, z, w, h, d) {
  const m = box(p, w, h, d, matte(0xfdfdf8, { roughness: 0.95 }), x, y, z, 0.02);
  N(Math.round(w * h * 26), i => ball(p, x - w / 2 + 0.06 + seed(i * 2) * (w - 0.12), y - h / 2 + 0.06 + seed(i * 3 + 1) * (h - 0.12), z + d / 2 + 0.002, 0.045, 0.045, 0.012, matte(0xeceade)));
  return m;
}
// 보온병 단면(앞 반을 자른 모습). open이면 뚜껑을 위에 띄워 둔다.
export function thermosCut(p, x, y, z) {
  const g = grp(p, x, y, z), half = (prof, mat) => { const m = mesh(g, new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(...q)), 72, H, PI), mat); return m; };
  const steel = metal(0x8f9aa6, { side: THREE.DoubleSide, roughness: 0.4 }), silver = metal(0xe4e9ee, { side: THREE.DoubleSide, roughness: 0.14 });
  half([[0, 0], [1.15, 0], [1.25, 0.12], [1.25, 3.5], [1.0, 3.9], [0.7, 4.05]], paint(0x2f6b4a, { side: THREE.DoubleSide }));
  half([[0, 0.12], [1.12, 0.14], [1.13, 3.45], [0.92, 3.82], [0.66, 3.98]], steel);
  half([[0, 0.38], [0.86, 0.45], [0.88, 3.35], [0.7, 3.72], [0.62, 4.0]], silver);
  const cut = (pts, c) => { const s = new THREE.Shape(); pts.forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); s.closePath(); mesh(g, new THREE.ShapeGeometry(s), flat(c, { side: THREE.DoubleSide }), 0, 0, 0.001); };
  for (const k of [-1, 1]) { const P = a => a.map(([u, v]) => [k * u, v]);
    cut(P([[1.25, 0.12], [1.25, 3.5], [1.0, 3.9], [0.7, 4.05], [0.66, 3.98], [0.92, 3.82], [1.13, 3.45], [1.13, 0.14]]), 0x1f4a33);
    cut(P([[1.12, 0.14], [1.13, 3.45], [0.92, 3.82], [0.66, 3.98], [0.62, 4.0], [0.7, 3.72], [0.88, 3.35], [0.86, 0.45]]), 0xf6f1e4);
  }
  cut([[-1.15, 0], [1.15, 0], [1.13, 0.14], [0.86, 0.45], [0, 0.38], [-0.86, 0.45], [-1.13, 0.14]], 0xf6f1e4);
  od(mesh(g, new THREE.LatheGeometry([[0, 0.4], [0.84, 0.47], [0.86, 2.9], [0, 2.9]].map(q => new THREE.Vector2(...q)), 72, H, PI), tr(0x8a5a35, 0.88, { side: THREE.DoubleSide })), 2);
  const s = new THREE.Shape(); [[-0.85, 0.44], [0.85, 0.44], [0.86, 2.9], [-0.86, 2.9]].forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); mesh(g, new THREE.ShapeGeometry(s), flat(0xa86c3c, { side: THREE.DoubleSide }), 0, 0, 0.004);
  cyl(g, 0.6, 0.62, 0.6, paint(0x3a3732), 0, 4.15, 0); cyl(g, 0.72, 0.72, 0.34, paint(0x46534c), 0, 4.55, 0);
  return { cap: [x + 0.7, y + 4.5, z], gap: [x + 1.0, y + 2.3, z], wall: [x - 0.87, y + 1.7, z], shell: [x - 1.2, y + 0.8, z], drink: [x, y + 1.5, z] };
}
// 단면 창: 유리 두 장과 그 사이 공기층, 틀
export function doubleWindow(p, x, y, z, { n = 2 } = {}) {
  const g = grp(p, x, y, z), fr = paint(0xf1ede4);
  const xs = n === 2 ? [-0.3, 0.3] : [0];
  xs.forEach(u => od(box(g, 0.1, 3.0, 2.2, tr(0x9fd0e2, 0.55), u, 2.0, 0, 0.02), 3));
  xs.forEach(u => { for (const [v, h] of [[0.48, 0.14], [3.52, 0.14]]) box(g, 0.2, h, 2.3, fr, u, v, 0, 0.03); for (const w of [-1.12, 1.12]) box(g, 0.2, 3.1, 0.12, fr, u, 2.0, w, 0.03); });
  box(g, n === 2 ? 1.1 : 0.45, 0.45, 2.45, paint(0xd9c9a8), 0, 0.22, 0, 0.06);
  return { g1: [x + xs[0], y + 2.6, z + 1.0], g2: [x + (xs[1] ?? 0), y + 1.4, z + 1.0], air: [x, y + 2.0, z + 1.0] };
}
// 온돌 단면: 아궁이 - 부넘기 - 고래 - 개자리 - 굴뚝
export function ondol(p) {
  const stone = matte(0x8d877f, { roughness: 0.9 }), soil = matte(0xb98553), clay = matte(0xd9b27c);
  box(p, 13.4, 0.4, 3.2, soil, 0.2, -0.2, 0, 0.05);
  // 아궁이와 솥
  box(p, 1.9, 0.35, 2.4, stone, -5.2, 1.85, -0.1, 0.1); box(p, 0.4, 1.7, 2.4, stone, -6.0, 0.85, -0.1, 0.08); box(p, 2.2, 1.7, 0.4, stone, -5.2, 0.85, -1.3, 0.08);
  for (const [a, b, c] of [[-5.55, 0.12, 0.3], [-5.1, 0.1, 0.55], [-4.8, 0.14, 0.1]]) { const m = cyl(p, 0.1, 0.1, 1.0, matte(0x6b4a2e), a, b, c); m.rotation.z = H; m.rotation.y = c * 2; }
  N(5, i => { const f = mesh(p, new THREE.ConeGeometry(0.22 - (i % 2) * 0.05, 0.75 - (i % 3) * 0.12, 16), flat([0xf2a23a, 0xe5542a, 0xf7c64a][i % 3], { transparent: true, opacity: 0.92 }), -5.55 + i * 0.22, 0.55 + 0.04 * (i % 2), 0.25); f.userData.noShadow = true; });
  lathe(p, [[0, 1.8], [0.5, 1.85], [0.78, 2.3], [0.72, 2.55], [0, 2.55]], metal(0x4a4a48, { roughness: 0.5 }), -5.2, 0.15, 0); cyl(p, 0.86, 0.86, 0.1, metal(0x3a3a38), -5.2, 2.74, 0); ball(p, -5.2, 2.87, 0, 0.16, 0.12, 0.16, matte(0x2a2a28));
  // 부넘기
  box(p, 0.55, 0.95, 2.4, clay, -3.85, 0.48, -0.1, 0.22);
  // 고래(고임돌)와 뒷벽
  box(p, 7.6, 1.2, 0.35, soil, 0.1, 0.6, -1.3, 0.04);
  N(5, i => box(p, 0.42, 1.0, 1.9, stone, -2.4 + i * 1.3, 0.5, -0.2, 0.12));
  // 개자리
  box(p, 1.0, 0.2, 2.4, matte(0x5f4b36), 3.8, 0.02, -0.1, 0.05);
  // 구들장과 흙바닥, 장판
  N(8, i => box(p, 1.0, 0.26, 2.4, stone, -3.4 + i * 1.05, 1.25, -0.1, 0.06));
  box(p, 8.5, 0.24, 2.4, clay, 0.25, 1.5, -0.1, 0.04); box(p, 8.5, 0.08, 2.4, matte(0xe3bf6b, { roughness: 0.45 }), 0.25, 1.66, -0.1, 0.02);
  // 방
  box(p, 8.5, 2.6, 0.2, matte(0xf1e8d6), 0.25, 3.0, -1.25, 0.03); box(p, 0.24, 2.6, 2.4, matte(0x8a5a35), -3.95, 3.0, -0.1, 0.05); box(p, 0.24, 2.6, 2.4, matte(0x8a5a35), 4.45, 3.0, -0.1, 0.05);
  for (const k of [-1.4, 1.9]) { box(p, 1.3, 1.5, 0.06, matte(0xfbf8ef), k, 2.9, -1.13, 0.02); for (const u of [-0.32, 0, 0.32]) box(p, 0.04, 1.5, 0.05, matte(0x7b5535), k + u * 1.4, 2.9, -1.09, 0.01); for (const v of [-0.5, 0, 0.5]) box(p, 1.3, 0.04, 0.05, matte(0x7b5535), k, 2.9 + v, -1.09, 0.01); }
  // 지붕
  const sh = new THREE.Shape(); sh.moveTo(-5.2, 0); sh.quadraticCurveTo(-2.2, 0.35, 0, 1.35); sh.quadraticCurveTo(2.2, 0.35, 5.2, 0); sh.lineTo(-5.2, 0); const e = new THREE.ExtrudeGeometry(sh, { depth: 2.9, bevelEnabled: false }); mesh(p, e, matte(0x4f5560), 0.25, 4.3, -1.5);
  // 굴뚝
  box(p, 1.0, 0.5, 2.2, clay, 5.0, 0.25, -0.1, 0.06); N(12, i => box(p, 0.8, 0.29, 0.8, matte(i % 2 ? 0xb4623f : 0xa4553a), 5.9, 0.15 + i * 0.3, -0.1, 0.03)); box(p, 1.15, 0.14, 1.15, matte(0x4f5560), 5.9, 3.85, -0.1, 0.04);
  return { mouth: [-5.5, 0.9, 0.9], pot: [-4.6, 2.5, 0.4], bump: [-3.85, 1.0, 1.0], flue: [-1.1, 0.55, 1.0], stone: [1.9, 1.25, 1.1], floor: [1.0, 1.7, 1.0], pit: [3.8, 0.35, 1.0], chim: [6.3, 3.0, 0.3], a: [-4.6, 0.6, 1.0], b: [-1.1, 0.6, 1.0], c: [1.9, 1.25, 1.1], d: [5.9, 2.2, 0.4], room: [0.3, 2.8, 0] };
}
