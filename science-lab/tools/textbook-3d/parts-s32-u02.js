// 3-2 2단원 「지구와 바다」 부품: 지구본, 바닷가 바위벽(절벽·동굴·구멍 바위), 갯벌의 게와 새, 배.
// 지구본 겉면은 Natural Earth(퍼블릭 도메인) 땅 모양으로 그린 assets/textbook/s32-u02/world-eq.jpg.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball, cloud } from './parts-water.js';
import { N, cl, ss, mix, land, fbm, noise, boulder, pebble } from './parts-land.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh } = P, PI = Math.PI, H = PI / 2, { sin, cos, abs } = Math;

const load = async f => { const b = await createImageBitmap(await (await fetch(new URL('../../assets/' + f, import.meta.url))).blob(), { imageOrientation: 'flipY' }); const t = new THREE.Texture(b); t.flipY = false; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; return t; };
const WORLD = await load('textbook/s32-u02/world-eq.jpg');

// 지구본. lon·lat은 정면에 오는 곳
export function globe(p, x, y, z, r, lon = 127, lat = 20) {
  const g = grp(p, x, y, z); g.rotation.x = lat * PI / 180;
  const m = mesh(g, new THREE.SphereGeometry(r, 128, 96), new THREE.MeshStandardMaterial({ map: WORLD, roughness: 0.62, metalness: 0, envMapIntensity: 0.55 }));
  m.rotation.y = -(lon + 90) * PI / 180; m.userData.noShadow = true; return g;
}
// 지구를 둘러싼 공기: 가장자리로 갈수록 옅어지는 하늘빛 껍질
export function air(p, x, y, z, r, k = 1.17) {
  const m = mesh(p, new THREE.SphereGeometry(r * k, 96, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide,
    uniforms: { e: { value: Math.sqrt(1 - 1 / (k * k)) } }, vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform float e; varying vec3 n; void main(){ float d = clamp(abs(n.z) / e, 0.0, 1.0); float a = 0.12 + 0.82 * pow(d, 1.25); gl_FragColor = vec4(mix(vec3(0.50,0.74,0.96), vec3(0.72,0.88,1.0), d), a); }' }), x, y, z);
  m.userData.noShadow = true; return m;
}

// 바위벽. 앞면은 울퉁불퉁한 층바위, hole이 있으면 아래에 굴(through면 뒤까지 뚫림)
const rockCol = (x, y, z, base, sd) => { const t = y * 3.1 + 1.6 * fbm(x * 0.8 + sd, y * 0.6), k = ((Math.floor(t) % 4) + 4) % 4; const c = new THREE.Color([0xa89a86, 0x8f8375, 0xbcae97, 0x978b7a][k]).multiplyScalar(base * (0.84 + 0.34 * noise(x * 6 + sd, y * 6 + z * 6))); if (t - Math.floor(t) < 0.13) c.multiplyScalar(0.72); return c; };
export function crag(p, { x0 = -3, x1 = 3, top = () => 3, z = 0, depth = 1.6, hole = null, grass = true, base = -0.3, sd = 1, slant = 0.22 } = {}) {
  const nx = Math.round((x1 - x0) * 13), ny = 40, rough = (x, y) => 0.34 * fbm(x * 1.3 + sd, y * 0.9) + 0.2 * fbm(x * 3.7, y * 3.1 + sd) + 0.09 * Math.abs(sin(x * 4.1 + 2 * fbm(x, y) + sd));
  const inHole = (x, y) => hole && ((x - hole.cx) / hole.a) ** 2 + (Math.max(0, y) / hole.b) ** 2 < 1;
  const pull = (x, y) => { if (!inHole(x, y)) return [x, y]; const u = (x - hole.cx) / hole.a, v = Math.max(0.001, y) / hole.b, m = Math.hypot(u, v); return [hole.cx + u / m * hole.a, v / m * hole.b]; };
  const mat = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true, side: THREE.DoubleSide });
  const build = (V, C, I) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return mesh(p, g, mat()); };
  const edge = i => i === 0 || i === nx ? 0.35 : i === 1 || i === nx - 1 ? 0.12 : 0;
  const face = (front, bright) => { const V = [], C = [], I = [], raw = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = x0 + (x1 - x0) * i / nx, h = top(x), y = base + (h - base) * j / ny, [px, py] = pull(x, y), zz = front ? z + depth / 2 + rough(px, py) - slant * Math.max(0, py) - edge(i) : z - depth / 2 - 0.4 * rough(px + 9, py) + edge(i); const c = rockCol(px, py, zz, bright, sd); V.push(px, py, zz); C.push(c.r, c.g, c.b); raw.push(inHole(x, y)); } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; const cut = (front || hole?.through) ? [a, b, c, d].every(q => raw[q]) : false; if (!cut) I.push(a, b, c, b, d, c); } build(V, C, I); return V; };
  const F = face(true, 1), B = face(false, 0.8), id = (i, j) => 3 * (j * (nx + 1) + i);
  const strip = (pts, shade, ks = 6) => { const V = [], C = [], I = []; pts.forEach(([a, b], n) => { for (let k = 0; k <= ks; k++) { const t = k / ks, x = mix(a[0], b[0], t), y = mix(a[1], b[1], t), zz = mix(a[2], b[2], t), j = k && k < ks ? 0.14 * fbm(n * 1.7, k * 2.3 + sd) : 0, c = rockCol(x, y, zz, shade(t), sd); V.push(x + j, y + j, zz); C.push(c.r, c.g, c.b); if (n < pts.length - 1 && k < ks) { const o = n * (ks + 1) + k; I.push(o, o + 1, o + ks + 1, o + 1, o + ks + 2, o + ks + 1); } } }); build(V, C, I); };
  const at = (A, i, j) => [A[id(i, j)], A[id(i, j) + 1], A[id(i, j) + 2]];
  strip(N(ny + 1, j => [at(F, 0, j), at(B, 0, j)]), () => 0.85); strip(N(ny + 1, j => [at(F, nx, j), at(B, nx, j)]), () => 0.85);
  if (grass) { const V = [], C = [], I = [], ks = 8; for (let i = 0; i <= nx; i++) for (let k = 0; k <= ks; k++) { const a = at(F, i, ny), b = at(B, i, ny), t = k / ks, c = new THREE.Color(0x77a34c).lerp(new THREE.Color(0x4f7f38), cl(0.5 + 2.4 * fbm(i * 0.21, k * 0.6 + sd))); V.push(mix(a[0], b[0], t), mix(a[1], b[1], t) + (k && k < ks ? 0.13 + 0.08 * fbm(i * 0.4, k + sd) : 0.02), mix(a[2], b[2], t)); C.push(c.r, c.g, c.b); if (i < nx && k < ks) { const o = i * (ks + 1) + k; I.push(o, o + ks + 1, o + 1, o + 1, o + ks + 1, o + ks + 2); } } mesh(p, (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g; })(), matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide })); }
  else strip(N(nx + 1, i => [at(F, i, ny), at(B, i, ny)]), () => 1.08);
  if (hole) { const arc = N(33, n => { const t = PI * (1 - n / 32); return [hole.cx + cos(t) * hole.a, Math.max(base, sin(t) * hole.b)]; }); const zf = (x, y) => z + depth / 2 + rough(x, y) - slant * y, zb = (x, y) => hole.through ? z - depth / 2 - 0.4 * rough(x + 9, y) : z - depth / 2 + 0.15; arc.unshift([hole.cx - hole.a, base]); arc.push([hole.cx + hole.a, base]); strip(arc.map(([x, y]) => [[x, y, zf(x, y)], [x, y, zb(x, y)]]), t => hole.through ? 0.62 : 0.6 - 0.45 * t, 7);
    if (!hole.through) { const s = new THREE.Shape(); s.moveTo(-hole.a, base); arc.forEach(([x, y]) => s.lineTo(x - hole.cx, y)); s.lineTo(hole.a, base); mesh(p, new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: 0x1b1714, side: THREE.DoubleSide }), hole.cx, 0, z - depth / 2 + 0.2); } }
}
// 물가의 흰 물거품
export function foam(p, pts, y, s = 0.09, n = 6) { const m = new THREE.MeshBasicMaterial({ color: 0xf6fcff }); for (let k = 0; k < pts.length - 1; k++) for (let i = 0; i < n; i++) { const t = i / n, x = mix(pts[k][0], pts[k + 1][0], t) + (seed(k * 17 + i) - 0.5) * s, z = mix(pts[k][1], pts[k + 1][1], t) + (seed(k * 31 + i + 5) - 0.5) * s; const b = ball(p, x, y, z, s * (0.6 + seed(i + k)), s * 0.14, s * (0.35 + 0.4 * seed(i + 3 + k)), m); b.userData.noShadow = true; } }
// 물결 줄
export function ripples(p, x0, x1, z0, z1, y, n = 40, s = 1) { const m = new THREE.MeshBasicMaterial({ color: 0xbfe6f8 }); N(n, i => { const x = mix(x0, x1, seed(i + 1.3)), z = mix(z0, z1, seed(i * 2.7 + 8)), b = ball(p, x, y, z, 0.16 * s * (0.6 + seed(i)), 0.008, 0.026 * s, m); b.userData.noShadow = true; }); }

export function crab(p, x, y, z, s = 1, { turn = 0, color = 0xd9542f } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const m = paint(color, { roughness: 0.45 });
  ball(g, 0, 0.17, 0, 0.27, 0.13, 0.2, m); for (const q of [-1, 1]) { line(g, [q * 0.1, 0.24, 0.13], [q * 0.12, 0.36, 0.17], m, 0.022); ball(g, q * 0.12, 0.38, 0.17, 0.035, 0.035, 0.035, matte(0x1d1a17));
    tube(g, [[q * 0.2, 0.17, 0.08], [q * 0.4, 0.22, 0.18], [q * 0.34, 0.2, 0.34]], 0.045, m); ball(g, q * 0.33, 0.2, 0.39, q > 0 ? 0.15 : 0.09, q > 0 ? 0.1 : 0.06, 0.09, m);
    N(3, i => tube(g, [[q * 0.22, 0.15, -0.02 - i * 0.07], [q * (0.42 + i * 0.01), 0.2, -0.04 - i * 0.12], [q * (0.52 + i * 0.02), 0.01, -0.03 - i * 0.16]], 0.026, m)); }
  return g;
}
// 갯벌을 걷는 새(도요새)
export function bird(p, x, y, z, s = 1, { turn = 0, peck = false, fly = false } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn; const body = matte(0x8d7a66), belly = matte(0xf0e9dc), dark = matte(0x4a3f36), h = fly ? 0 : 0.5;
  ball(g, 0, h, 0, 0.34, 0.2, 0.2, body); ball(g, 0.03, h - 0.06, 0, 0.29, 0.15, 0.185, belly);
  const hx = peck ? 0.44 : 0.33, hy = peck ? h - 0.04 : h + 0.25; tube(g, [[0.2, h + 0.03, 0], [hx - 0.05, peck ? h + 0.04 : h + 0.17, 0], [hx, hy, 0]], 0.065, body); ball(g, hx, hy, 0, 0.11, 0.1, 0.095, body);
  tube(g, peck ? [[hx + 0.06, hy - 0.04, 0], [hx + 0.2, hy - 0.22, 0], [hx + 0.24, 0.04, 0]] : [[hx + 0.08, hy, 0], [hx + 0.26, hy - 0.03, 0], [hx + 0.42, hy - 0.09, 0]], 0.02, dark);
  for (const q of [-1, 1]) ball(g, hx + 0.05, hy + 0.025, q * 0.085, 0.022, 0.022, 0.022, matte(0x14110f));
  const tail = mesh(g, new THREE.ConeGeometry(0.09, 0.3, 12), dark, -0.38, h + 0.02, 0); tail.rotation.z = H; tail.scale.z = 1.4;
  for (const q of [-1, 1]) { if (fly) { const w = ball(g, -0.05, h + 0.2, q * 0.42, 0.17, 0.03, 0.4, body); w.rotation.x = -q * 0.45; ball(g, -0.14, h + 0.37, q * 0.72, 0.09, 0.022, 0.2, dark).rotation.x = -q * 0.45; line(g, [-0.2, h - 0.08, q * 0.05], [-0.5, h - 0.1, q * 0.06], dark, 0.015); }
    else { ball(g, -0.06, h + 0.03, q * 0.17, 0.27, 0.12, 0.045, matte(0x6f5e4d)); line(g, [-0.02, h - 0.14, q * 0.08], [0.04, 0.22, q * 0.09], dark, 0.018); line(g, [0.04, 0.22, q * 0.09], [0, 0.015, q * 0.1], dark, 0.018); line(g, [0, 0.015, q * 0.1], [0.13, 0.01, q * 0.1], dark, 0.015); } }
  return g;
}
// 작은 고깃배
export function boat(p, x, y, z, s = 1, { turn = 0, color = 0xc0462f, roll = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(roll, turn, 0);
  const hull = (w, y0, col) => { const sh = new THREE.Shape(); sh.moveTo(-1, -w); sh.lineTo(0.45, -w); sh.quadraticCurveTo(1.05, -w * 0.6, 1.25, 0); sh.quadraticCurveTo(1.05, w * 0.6, 0.45, w); sh.lineTo(-1, w); sh.lineTo(-1, -w); const e = new THREE.ExtrudeGeometry(sh, { depth: 0.18, bevelEnabled: false, curveSegments: 16 }); const m = mesh(g, e, paint(col), 0, y0, 0); m.rotation.x = -H; return m; };
  hull(0.34, 0, 0xf4efe4); hull(0.43, 0.18, color); hull(0.46, 0.36, 0xf4efe4);
  box(g, 1.6, 0.05, 0.62, matte(0xb98553), -0.1, 0.55, 0, 0.02); box(g, 0.56, 0.44, 0.5, paint(0xf4efe4), -0.5, 0.78, 0, 0.04); box(g, 0.66, 0.08, 0.6, paint(color), -0.5, 1.03, 0, 0.03); box(g, 0.02, 0.18, 0.34, paint(0x5f8fae), -0.215, 0.82, 0, 0.005);
  line(g, [0.3, 0.55, 0], [0.3, 1.5, 0], matte(0x6a5238), 0.028); return g;
}
export { load };
