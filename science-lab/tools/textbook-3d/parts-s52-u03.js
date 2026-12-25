// 교재 그림용 3D 부품: 5-2 「날씨와 우리 생활」(구름, 안개 층, 비, 관측 도구, 거미줄, 풀잎, 측우기, 돛배).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal, COL } from './parts.js';
import { ball, seed, drop, cloud as puffAt } from './parts-water.js';
const PI = Math.PI, H = PI / 2;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const quiet = o => { o.traverse(m => { m.userData.noShadow = true; }); return o; };

// 하늘색 그러데이션 배경(단원 열기)
export function skyTex(top, bottom) { const q = document.createElement('canvas'); q.width = 16; q.height = 512; const g = q.getContext('2d'), v = g.createLinearGradient(0, 0, 0, 512); v.addColorStop(0, top); v.addColorStop(0.72, bottom); g.fillStyle = v; g.fillRect(0, 0, 16, 512); const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; return t; }

// 둥근 덩어리 구름. dark가 1에 가까우면 비구름
export function puffy(p, x, y, z, s = 1, { dark = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const top = new THREE.Color(0xffffff).lerp(new THREE.Color(0x8d939c), dark), low = new THREE.Color(0xdfe6ee).lerp(new THREE.Color(0x6b717b), dark);
  const mt = matte(top, { roughness: 1 }), ml = matte(low, { roughness: 1 });
  [[0, 0.25, 0, 0.62, 1], [-0.62, 0.05, 0.05, 0.46, 1], [0.62, 0.08, 0.02, 0.5, 1], [-1.08, -0.1, 0, 0.3, 0], [1.1, -0.08, 0.05, 0.32, 0], [-0.3, 0.05, 0.3, 0.45, 1], [0.32, 0.02, 0.32, 0.43, 1], [-0.55, -0.14, 0.18, 0.34, 0], [0.55, -0.14, 0.2, 0.36, 0], [0, -0.13, 0.22, 0.46, 0], [0.1, 0.3, -0.25, 0.45, 1]].forEach(([a, b, c, r, t]) => ball(g, a, b, c, r, r * (t ? 0.9 : 0.72), r, t ? mt : ml));
  return quiet(g);
}
export function rain(p, x0, x1, y0, y1, z0, z1, n = 70, s = 1) { const m = new THREE.MeshBasicMaterial({ color: 0x3f8fc4 }); N(n, i => { const x = x0 + (x1 - x0) * seed(i + 1), y = y0 + (y1 - y0) * seed(i + 5), z = z0 + (z1 - z0) * seed(i + 9); quiet(line(p, [x, y, z], [x - 0.05 * s, y - 0.24 * s, z], m, 0.016 * s)); }); }
// 땅 가까이 깔리는 옅은 안개 층
export function fogLayer(p, x0, x1, y0, y1, z0, z1, n = 260, o = 0.2, s = 1.5) { N(n, i => puffAt(p, x0 + (x1 - x0) * seed(i + 2), y0 + (y1 - y0) * seed(i + 13), z0 + (z1 - z0) * seed(i + 27), s * (0.7 + 0.6 * seed(i + 4)), o, 0xf2f5f5)); }

export function sun(p, x, y, z, r = 0.5) { const g = grp(p, x, y, z), m = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); ball(g, 0, 0, 0, r, r, r, m(0xffbe2e)); N(12, i => { const a = i * PI / 6; line(g, [Math.cos(a) * r * 1.3, Math.sin(a) * r * 1.3, 0], [Math.cos(a) * r * 1.75, Math.sin(a) * r * 1.75, 0], m(0xffa91f), r * 0.07); }); return quiet(g); }
export function moon(p, x, y, z, r = 0.5) { const sh = new THREE.Shape(); sh.absarc(0, 0, r, -H, H, false); sh.bezierCurveTo(r * 0.75, r * 0.55, r * 0.75, -r * 0.55, 0, -r); const g = mesh(p, new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, curveSegments: 48 }), new THREE.MeshBasicMaterial({ color: 0xffe79a, toneMapped: false }), x, y, z); g.rotation.z = 0.35; return quiet(g); }

// ── 관측 도구
export function hygrometer(p) { const g = grp(p, 0, 0, 0); box(g, 1.5, 0.22, 0.8, paint(0x2f6b4a), 0, 0.11, 0, 0.08); box(g, 1.7, 1.9, 0.36, paint(0xf3efe4), 0, 1.17, 0, 0.16); box(g, 1.34, 0.9, 0.05, matte(0xbfd3bc), 0, 1.42, 0.19, 0.06);
  const c = document.createElement('canvas'); c.width = 512; c.height = 340; const q = c.getContext('2d'); q.fillStyle = '#c9dcc4'; q.fillRect(0, 0, 512, 340); q.fillStyle = '#1f2b22'; q.font = '800 190px Pretendard, sans-serif'; q.textAlign = 'center'; q.fillText('60', 220, 240); q.font = '800 84px Pretendard, sans-serif'; q.fillText('%', 420, 240); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; mesh(g, new THREE.PlaneGeometry(1.26, 0.84), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), 0, 1.42, 0.222);
  for (const a of [-0.35, 0.35]) cyl(g, 0.13, 0.13, 0.08, paint(0xd9a441), a, 0.56, 0.2).rotation.x = H; return g; }
export function weathervane(p, { x = 0, z = 0, turn = 0 } = {}) { const g = grp(p, x, 0, z); cyl(g, 0.55, 0.65, 0.16, paint(0x3d4650), 0, 0.08, 0); cyl(g, 0.055, 0.07, 2.6, metal(), 0, 1.4, 0);
  line(g, [-0.85, 1.75, 0], [0.85, 1.75, 0], metal(), 0.028); line(g, [0, 1.75, -0.85], [0, 1.75, 0.85], metal(), 0.028);
  const v = grp(g, 0, 2.78, 0); v.rotation.y = turn; line(v, [-1.15, 0, 0], [1.05, 0, 0], paint(0x23282e), 0.045); const head = mesh(v, new THREE.ConeGeometry(0.2, 0.46, 24), paint(0xc4431f), 1.24, 0, 0); head.rotation.z = -H;
  const s = new THREE.Shape([[-1.55, 0.42], [-0.75, 0.06], [-0.75, -0.06], [-1.55, -0.42], [-1.38, 0]].map(q => new THREE.Vector2(...q))); const e = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false }); mesh(v, e, paint(0xc4431f), 0, 0, -0.03); ball(v, 0, 0, 0, 0.11, 0.11, 0.11, paint(0xd9a441)); return g; }
export function anemometer(p, { x = 0, z = 0, spin = 0.4 } = {}) { const g = grp(p, x, 0, z); cyl(g, 0.55, 0.65, 0.16, paint(0x3d4650), 0, 0.08, 0); cyl(g, 0.06, 0.08, 2.5, metal(), 0, 1.35, 0); cyl(g, 0.2, 0.2, 0.3, paint(0x2f6b4a), 0, 2.7, 0);
  N(3, i => { const arm = grp(g, 0, 2.82, 0); arm.rotation.y = spin + i * 2 * PI / 3; line(arm, [0, 0, 0], [1.05, 0, 0], metal(0xcfd6db), 0.035); const c = mesh(arm, new THREE.SphereGeometry(0.34, 36, 20, 0, 2 * PI, 0, H), paint(0xc4431f, { side: THREE.DoubleSide }), 1.3, 0, 0); c.rotation.x = -H; }); return g; }
export function raingauge(p, { x = 0, z = 0, level = 0.75 } = {}) { const g = grp(p, x, 0, z), gl = new THREE.MeshPhysicalMaterial({ color: 0xbfe0ee, transparent: true, opacity: 0.26, roughness: 0.08, depthWrite: false, side: THREE.DoubleSide, clearcoat: 1 });
  cyl(g, 0.82, 0.88, 0.2, paint(0x3d4650), 0, 0.1, 0); const w = cyl(g, 0.56, 0.56, level, new THREE.MeshPhysicalMaterial({ color: 0x4aa8da, transparent: true, opacity: 0.8, roughness: 0.15, depthWrite: false }), 0, 0.2 + level / 2, 0); w.renderOrder = 2; lathe(g, [[0.6, 0.2], [0.6, 2.2], [0.82, 2.5]], gl, 0, 0, 0).renderOrder = 5; torus(g, 0.82, 0.04, paint(0x8fb6c8), 0, 2.5, 0).rotation.x = H; torus(g, 0.6, 0.025, paint(0x8fb6c8), 0, 0.22, 0).rotation.x = H;
  N(13, i => { const y = 0.3 + i * 0.14, a = i % 5 === 0 ? 0.36 : 0.2; tube(g, N(7, k => { const u = -0.2 + a * k / 6; return [Math.sin(u) * 0.615, y, Math.cos(u) * 0.615]; }), 0.013, matte(0x23405a)).renderOrder = 6; }); return g; }

// ── 이슬
export function blade(p, x, z, { h = 3, lean = 0.6, turn = 0, w = 0.2, c = 0x5e9a3c, dews = 0, sd = 1 } = {}) {
  const g = grp(p, x, 0, z); g.rotation.y = turn; const n = 24, pos = [], ix = [], at = t => [lean * h * t * t * 0.55, h * (t - 0.32 * t * t * lean), 0];
  for (let i = 0; i <= n; i++) { const t = i / n, [a, b] = at(t), k = w * Math.sin(PI * Math.min(0.96, 0.2 + 0.8 * t)); pos.push(a, b, -k, a, b - 0.05 * w, 0, a, b, k); if (i < n) { const o = i * 3; ix.push(o, o + 3, o + 1, o + 1, o + 3, o + 4, o + 1, o + 4, o + 2, o + 2, o + 4, o + 5); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(ix); geo.computeVertexNormals(); mesh(g, geo, matte(c, { side: THREE.DoubleSide, roughness: 0.6 }));
  line(g, at(0), at(0.5), matte(0x86bd5a), 0.014); N(dews, i => { const t = 0.3 + 0.66 * (i + 0.5 * seed(i + sd)) / dews, [a, b] = at(t), r = 0.048 + 0.038 * seed(i * 3 + sd); drop(g, a, b + r * 0.6, (seed(i + sd * 7) - 0.5) * w * 1.2, r, { flat: 1 }); });
  return g;
}
export function web(p, x, y, z, R = 2.4) { const g = grp(p, x, y, z), m = matte(0xb9c4c9, { roughness: 0.3 }), S = 11, dir = i => { const a = i * 2 * PI / S + 0.12; return [Math.cos(a), Math.sin(a)]; }, pt = (i, r) => { const [c, s] = dir(i); return [c * r, s * r, 0]; };
  N(S, i => line(g, [0, 0, 0], pt(i, R * 1.18), m, 0.008));
  for (let k = 1; k <= 7; k++) { const r = R * k / 7.2; N(S, i => { const a = pt(i, r), b = pt(i + 1, r), mid = a.map((v, j) => (v + b[j]) / 2 * 0.95); tube(g, [a, mid, b], 0.008, m, { n: 10 }); N(3, q => { const t = (q + 0.5 + (seed(k * 31 + i * 7 + q) - 0.5) * 0.4) / 3, u = 1 - t, v = [0, 1].map(j => u * u * a[j] + 2 * u * t * mid[j] + t * t * b[j]); drop(g, v[0], v[1] - 0.02, 0.01, 0.028 + 0.028 * seed(k * 13 + i + q * 5), { flat: 1 }); }); }); }
  return g;
}

// 측우기와 받침돌
export function cheugugi(p) { const g = grp(p, 0, 0, 0), st = matte(0xb7b0a2, { roughness: 0.95 }), br = paint(0x9a8250, { roughness: 0.3 });
  box(g, 2.0, 0.28, 2.0, st, 0, 0.14, 0, 0.06); box(g, 1.5, 1.25, 1.5, st, 0, 0.9, 0, 0.08); box(g, 1.72, 0.2, 1.72, st, 0, 1.6, 0, 0.05); for (const z of [0.76]) { box(g, 1.1, 0.9, 0.03, matte(0xa49d8f), 0, 0.9, z, 0.02); }
  cyl(g, 0.5, 0.5, 0.06, br, 0, 1.73, 0); lathe(g, [[0.47, 1.72], [0.47, 3.3], [0.41, 3.3], [0.41, 1.78], [0, 1.78]], paint(0x6d5a34, { roughness: 0.22, side: THREE.DoubleSide }), 0, 0, 0);
  for (const y of [1.78, 2.28, 2.8, 3.28]) torus(g, 0.48, 0.035, br, 0, y, 0).rotation.x = H; return g; }

// 돛배
export function ship(p) { const g = grp(p, 0, 0, 0), wood = paint(0x8a5a33), dark = paint(0x5f3b20), sail = matte(0xfbf4e2, { side: THREE.DoubleSide });
  // 선체: 옆판을 한 줄씩 이어 붙여 줄무늬와 뱃머리 곡선을 만든다. u는 고물(0)에서 뱃머리(1), v는 갑판(0)에서 바닥(1)
  const X = (u, v) => -2.35 + u * 5.0 - v * (0.35 * Math.max(0, u - 0.6) * 2.5 - 0.3 * Math.max(0, 0.25 - u) * 4);
  const beam = u => 0.68 * Math.sin(PI * Math.min(0.999, 0.14 + 0.86 * u)) ** 0.7;
  const top = u => 0.98 + 0.42 * Math.max(0, u - 0.55) ** 2 * 5 + 0.3 * Math.max(0, 0.22 - u) * 4;
  const pt = (u, v, side) => [X(u, v), top(u) + (0.12 - top(u)) * v, side * beam(u) * Math.cos(v * H * 0.82)];
  const strip = (v0, v1, mat, side) => { const n = 40, pos = [], idx = []; for (let i = 0; i <= n; i++) pos.push(...pt(i / n, v0, side), ...pt(i / n, v1, side)); for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); mat.side = THREE.DoubleSide; mesh(g, geo, mat, 0, 0, 0); };
  const cols = [0x6e4526, 0xa8713f, 0x946238, 0xa8713f, 0x946238, 0x74492a];
  for (const side of [-1, 1]) { cols.forEach((c, k) => strip(k / 6, (k + 1) / 6, paint(c), side)); for (const v of [0, 1 / 6, 0.5, 1]) tube(g, N(21, i => pt(i / 20, v, side * 1.01)), v ? 0.018 : 0.055, v === 1 / 6 ? paint(0xe9d9b0) : dark, { n: 60 }); }
  const deck = new THREE.BufferGeometry(); { const pos = [], idx = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pos.push(X(u, 0), top(u) - 0.14, -beam(u), X(u, 0), top(u) - 0.14, beam(u)); } for (let i = 0; i < 40; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } deck.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); deck.setIndex(idx); deck.computeVertexNormals(); } mesh(g, deck, paint(0xc79a66, { side: THREE.DoubleSide }), 0, 0, 0);
  tube(g, [pt(1, 0, 0), pt(1, 0.5, 0), pt(1, 1, 0)], 0.05, dark, { n: 16 }); line(g, [2.5, 1.3, 0], [3.75, 1.95, 0], wood, 0.05);
  // 돛대, 활대, 바람에 부푼 네모 돛
  const turn = 0.62, cs = Math.cos(turn), sn = Math.sin(turn);
  for (const [x, h] of [[-0.95, 4.5], [0.75, 5.0]]) { cyl(g, 0.05, 0.08, h, wood, x, 0.85 + h / 2, 0);
    for (const [y0, y1, w] of [[1.65, 3.35, 1.9], [3.55, 4.75 - (5.0 - h), 1.45]]) { const hh = y1 - y0, geo = new THREE.PlaneGeometry(1, 1, 24, 16), q = geo.attributes.position;
      for (let i = 0; i < q.count; i++) { const u = q.getX(i) + 0.5, v = q.getY(i) + 0.5; q.setXYZ(i, (u - 0.5) * w * (1.04 - 0.1 * v), y0 + v * hh + (1 - v) * 0.13 * Math.sin(PI * u), 0.5 * Math.sin(PI * (0.08 + 0.84 * u)) * Math.sin(PI * (0.93 * (1 - v) * 0.8 + 0.04))); }
      geo.computeVertexNormals(); const sg = grp(g, x + 0.08 * sn, 0, 0.08 * cs); sg.rotation.y = turn; mesh(sg, geo, sail, 0, 0, 0);
      line(sg, [-w * 0.55, y1 + 0.02, 0.02], [w * 0.55, y1 + 0.02, 0.02], dark, 0.045); }
    const f = new THREE.Shape([[0, 0], [0.62, -0.15], [0, -0.32]].map(a => new THREE.Vector2(...a))); mesh(g, new THREE.ShapeGeometry(f), matte(0xc4431f, { side: THREE.DoubleSide }), x + 0.05, 0.85 + h, 0); }
  // 뱃머리의 삼각 돛
  { const a = [1.05, 4.9, 0], b = [3.6, 1.9, 0], c = [1.25, 1.75, 0.45], n = 14, pos = [], idx = [], at = []; for (let i = 0; i <= n; i++) { at[i] = []; for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n, w = 1 - u - v; at[i][j] = pos.length / 3; pos.push(a[0] * w + b[0] * u + c[0] * v, a[1] * w + b[1] * u + c[1] * v, a[2] * w + b[2] * u + c[2] * v + 2.4 * Math.sqrt(Math.max(0, u * v * w)) + 0.9 * u * v); } } for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { idx.push(at[i][j], at[i + 1][j], at[i][j + 1]); if (j < n - i - 1) idx.push(at[i + 1][j], at[i + 1][j + 1], at[i][j + 1]); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); mesh(g, geo, sail, 0, 0, 0); line(g, a, b, dark, 0.015); }
  const sea = paint(0x3f97c8, { roughness: 0.2 }); box(g, 7.4, 0.22, 2.6, sea, 0.45, 0.1, 0, 0.1); N(26, i => { const x = -2.9 + 6.6 * seed(i + 3), z = -1.1 + 2.2 * seed(i + 8); tube(g, [[x - 0.24, 0.22, z], [x, 0.3, z], [x + 0.24, 0.22, z]], 0.028, matte(0xcfeaf6), { n: 14 }); });
  return g; }
