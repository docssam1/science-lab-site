// 교재 그림용 3D 부품: 5-1 2단원 「빛의 성질」. 빛줄기, 손전등, 레이저 지시기, 거울, 렌즈, 수조, 그릇, 잠망경.
// 빛의 방향은 손으로 정하지 않고 bounce(거울), snell(물·유리), traceLens(렌즈)로 계산한다.
// 거울 속 모습은 mirrorOf가 실제 물체를 거울면에 대해 뒤집어 거울 테두리 안에서만 보이게 그린다.
import { THREE } from './rig.js';
import { COL, grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal, glass } from './parts.js';
import { ball } from './parts-water.js';
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, hypot, atan2, asin, tan } = Math;
export const N_WATER = 1.33, N_GLASS = 1.5;
export const RED = 0xe3261b, SUN = 0xf0a202;
const quiet = m => { m.userData.noShadow = true; return m; };
const order = (m, n) => { m.renderOrder = n; return m; };
export const flat = (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
export const clear = (color, opacity, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.08, transparent: true, opacity, depthWrite: false, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide, ...o });

// ── 빛의 길 계산(평면). d·n은 길이 1인 [가로, 세로]
export const unit = ([a, b]) => { const l = hypot(a, b); return [a / l, b / l]; };
export const bounce = (d, n) => { const k = 2 * (d[0] * n[0] + d[1] * n[1]); return [d[0] - k * n[0], d[1] - k * n[1]]; };
export function snell(d, n, n1, n2) {
  let c = -(d[0] * n[0] + d[1] * n[1]); if (c < 0) { n = [-n[0], -n[1]]; c = -c; }
  const k = n1 / n2, s2 = k * k * (1 - c * c); if (s2 > 1) return null;
  const q = k * c - sqrt(1 - s2); return [k * d[0] + q * n[0], k * d[1] + q * n[1]];
}
// 둥근 면 둘로 된 렌즈. 가운데 (0,0), 빛은 왼쪽에서 오른쪽으로. kind 'convex' | 'concave'
export function lensShape(kind, { half = 1, R = 1.7, mid = 0.16 } = {}) {
  const sag = y => R - sqrt(R * R - y * y), edge = sag(half);
  const x = kind === 'convex' ? y => mid / 2 + edge - sag(y) : y => mid / 2 + sag(y);
  const cx = kind === 'convex' ? mid / 2 + edge - R : mid / 2 + R;
  return { kind, half, R, x, cx };
}
export function traceLens(L, y0, xa, xb, n = N_GLASS) {
  const p1 = [-L.x(y0), y0], n1 = unit([p1[0] + L.cx, p1[1]]);
  const d1 = snell([1, 0], n1, 1, n), o = [p1[0] - L.cx, p1[1]], b = o[0] * d1[0] + o[1] * d1[1], c = o[0] ** 2 + o[1] ** 2 - L.R ** 2, q = sqrt(b * b - c), t = L.kind === 'convex' ? -b + q : -b - q;
  const p2 = [p1[0] + d1[0] * t, p1[1] + d1[1] * t], n2 = unit([p2[0] - L.cx, p2[1]]), d2 = snell(d1, n2, n, 1);
  return { pts: [[xa, y0], p1, p2, [xb, p2[1] + d2[1] / d2[0] * (xb - p2[0])]], dir: d2 };
}

// ── 빛줄기. pts를 차례로 잇는 가는 막대. heads: 화살촉을 둘 자리 [[마디, 비율]]
export function beam(p, pts, { color = RED, r = 0.035, heads = [], hs = 1, opacity = 1, dash = 0, top = false } = {}) {
  const m = flat(color, { transparent: opacity < 1 || top, opacity, depthTest: !top }), V = pts.map(q => new THREE.Vector3(...q)), Y = new THREE.Vector3(0, 1, 0), put = q => order(quiet(q), top ? 30 : 9);
  for (let i = 0; i < V.length - 1; i++) {
    const L = V[i].distanceTo(V[i + 1]), u = V[i + 1].clone().sub(V[i]).normalize(), seg = (a, b) => { const c = put(cyl(p, r, r, b - a, m, 0, 0, 0, 12)); c.position.copy(V[i]).addScaledVector(u, (a + b) / 2); c.quaternion.setFromUnitVectors(Y, u); };
    if (dash) for (let a = 0; a < L; a += dash * 1.8) seg(a, Math.min(L, a + dash)); else { seg(0, L); if (i) put(ball(p, ...pts[i], r, r, r, m)); }
    for (const [k, f] of heads) if (k === i) { const c = put(cyl(p, 0, r * 3.6 * hs, r * 9 * hs, m, 0, 0, 0, 20)); c.position.copy(V[i]).addScaledVector(u, L * f); c.quaternion.setFromUnitVectors(Y, u); }
  }
}
// 빛이 닿아 밝은 점
export function spot(p, x, y, z, r = 0.12, { color = RED, rot = [0, 0, 0] } = {}) { const g = grp(p, x, y, z); g.rotation.set(...rot); for (const [k, o] of [[1.9, 0.25], [1.35, 0.4], [1, 1]]) order(quiet(mesh(g, new THREE.CircleGeometry(r * k, 40), flat(color, { transparent: true, opacity: o, depthWrite: false }), 0, 0, 0.004 * (3 - k))), 8); return g; }

// ── 빛을 내는 도구. 끝이 원점, 빛은 +x 쪽
export function laser(p, x, y, z, a = 0, { s = 1, plane = 'xy' } = {}) {
  const g = grp(p, x, y, z); if (plane === 'xy') g.rotation.z = a; else g.rotation.y = -a; g.scale.setScalar(s);
  const c = (r, h, m, at) => { const q = cyl(g, r, r, h, m, at, 0, 0); q.rotation.z = H; return q; };
  c(0.17, 1.35, paint(0x35463f), -0.86); c(0.172, 0.08, metal(0xd9b45a), -0.5); c(0.12, 0.2, metal(0xc7ccd2), -0.1); c(0.172, 0.1, metal(0xd9b45a), -1.52); box(g, 0.26, 0.07, 0.13, paint(0xd8372e), -0.78, 0.17, 0, 0.03); return g;
}
export function flashlight(p, x, y, z, a = 0, { s = 1, on = true } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = a; g.scale.setScalar(s); const c = (r1, r2, h, m, at) => { const q = cyl(g, r1, r2, h, m, at, 0, 0); q.rotation.z = -H; return q; };
  c(0.25, 0.25, 1.35, paint(0x2f6b4a), -1.22); c(0.42, 0.25, 0.42, paint(0x2f6b4a), -0.34); c(0.45, 0.45, 0.16, paint(0x24543a), -0.07); c(0.38, 0.38, 0.02, flat(on ? 0xffe27a : 0xb9c0bd), 0.02); c(0.26, 0.26, 0.12, paint(0x24543a), -1.94); box(g, 0.3, 0.09, 0.16, paint(0xe8b33a), -1.0, 0.25, 0, 0.03); return g;
}
export const cone = (p, a, b, ra, rb, { color = 0xffd34d, opacity = 0.3 } = {}) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = order(quiet(cyl(p, rb, ra, A.distanceTo(B), flat(color, { transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }), 0, 0, 0, 72)), 7); m.position.lerpVectors(A, B, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return m; };

// ── 글자판
export function sign(p, text, x, y, z, w, h, { color = '#2a241c', bg = null, size = 0.72, weight = 800, ry = 0, font = 'Pretendard' } = {}) {
  const c = document.createElement('canvas'), k = 200; c.width = Math.round(w * k); c.height = Math.round(h * k); const g = c.getContext('2d'); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
  const rows = [].concat(text); g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; const f = c.height * size / rows.length; g.font = `${weight} ${f}px ${font}, sans-serif`; rows.forEach((t, i) => g.fillText(t, c.width / 2, c.height * (i + 0.5) / rows.length + f * 0.05));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = quiet(mesh(p, new THREE.PlaneGeometry(w, h), flat(0xffffff, { map: t, transparent: !bg }), x, y, z)); m.rotation.y = ry; return m;
}

// ── 거울. 거울면은 제 자리 좌표의 z=0, 앞쪽이 +z
export function mirror(p, x, y, z, w, h, { ry = 0, rx = 0, frame = 0x8a5a35, t = 0.1, color = 0xdfecef, stand = false } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(rx, ry, 0, 'YXZ');
  const face = order(quiet(mesh(g, new THREE.PlaneGeometry(w, h), flat(color, { depthWrite: false }), 0, 0, 0.002)), -5); face.userData.glass = true;
  const back = box(g, w + 2 * t, h + 2 * t, 0.06, matte(0x5b5140), 0, 0, -0.075, 0.02); back.renderOrder = -8; back.material = back.material.clone(); back.material.depthWrite = false;
  const f = paint(frame); for (const s of [-1, 1]) { box(g, w + 2 * t, t, 0.14, f, 0, s * (h + t) / 2, 0, 0.03); box(g, t, h, 0.14, f, s * (w + t) / 2, 0, 0, 0.03); }
  if (stand) for (const s of [-1, 1]) box(g, 0.24, 0.3, 0.6, paint(0xe8b33a), s * w * 0.36, -h / 2 - t + 0.15, -0.02, 0.05);
  g.updateMatrix(); return { g, w, h };
}
// 실제 물체(content)를 거울에 비춘다. 카메라 방향으로 이어 보아 거울 테두리 밖이면 지운다.
export function mirrorOf(p, content, { g, w, h }, { tint = 0.94 } = {}) {
  g.updateWorldMatrix(true, false); content.updateWorldMatrix(true, true);
  const M = g.matrixWorld.clone(), I = M.clone().invert(), R = M.clone().multiply(new THREE.Matrix4().makeScale(1, 1, -1)).multiply(I), out = grp(p);
  const clipped = m => { const q = m.clone(); q.onBeforeCompile = s => {
    s.uniforms.uInv = { value: I }; s.vertexShader = 'varying vec3 vWp;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = 'varying vec3 vWp; uniform mat4 uInv;\n' + s.fragmentShader.replace('void main() {', `void main() { vec3 dv = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); vec3 lp = (uInv * vec4(vWp, 1.0)).xyz, ld = (uInv * vec4(dv, 0.0)).xyz; vec3 hit = lp - ld * (lp.z / ld.z); if (abs(hit.x) > ${(w / 2).toFixed(4)} || abs(hit.y) > ${(h / 2).toFixed(4)} || lp.z > 0.0) discard;`);
  }; q.customProgramCacheKey = () => `mir${w}|${h}`; if (q.color && !q.map) q.color.multiplyScalar(tint); return q; };
  content.traverse(o => { if (!o.isMesh) return; const c = new THREE.Mesh(o.geometry, clipped(o.material)); c.matrixAutoUpdate = false; c.matrix.copy(R).multiply(o.matrixWorld); c.userData.noShadow = true; c.renderOrder = o.renderOrder; out.add(c); });
  return out;
}

// ── 나오는 물건
export function duck(p, x, y, z, s = 1, { ry = 0, c = 0xf6c62f } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = ry; const b = paint(c);
  ball(g, 0, 0.5, 0, 0.72, 0.5, 0.52, b); const tl = ball(g, -0.66, 0.78, 0, 0.26, 0.2, 0.2, b); tl.rotation.z = -0.7; ball(g, 0.38, 1.18, 0, 0.42, 0.42, 0.4, b);
  const bk = ball(g, 0.84, 1.1, 0, 0.22, 0.085, 0.2, paint(0xef7d25)); bk.rotation.z = -0.08; for (const k of [-1, 1]) { ball(g, 0.6, 1.28, 0.31 * k, 0.065, 0.075, 0.05, matte(0x2a2320)); const w = ball(g, -0.08, 0.6, 0.47 * k, 0.4, 0.26, 0.12, paint(0xe9b01e)); w.rotation.z = 0.25; } return g;
}
export function apple(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, [[0, 0.12], [0.2, 0.04], [0.42, 0.1], [0.66, 0.42], [0.72, 0.78], [0.6, 1.1], [0.34, 1.22], [0.12, 1.14], [0, 1.02]], paint(0xd23a2c), 0, 0, 0); tube(g, [[0, 1.02, 0], [0.03, 1.28, 0], [0.12, 1.46, 0]], 0.035, matte(0x6d4a2c)); const l = ball(g, 0.34, 1.4, 0, 0.25, 0.03, 0.12, paint(0x5f9f3a)); l.rotation.z = 0.35; return g; }
// 구멍 뚫린 판. 구멍 가운데 높이 hy
export function holeBoard(p, x, hy = 1.3, { z = 0, r = 0.13, w = 1.7, h = 2.2, c = 0xe8d9b8 } = {}) {
  const g = grp(p, x, 0, z), s = new THREE.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map(q => new THREE.Vector2(...q))), k = new THREE.Path(); k.absarc(0, hy, r, 0, 2 * PI, true); s.holes.push(k);
  const m = mesh(g, new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false, curveSegments: 40 }), matte(c, { side: THREE.DoubleSide })); m.rotation.y = H; m.position.x = -0.035; for (const q of [-1, 1]) box(g, 0.6, 0.16, 0.2, paint(0x8a5a35), 0, 0.08, q * w * 0.34, 0.03);
  const ring = torus(g, r + 0.02, 0.025, matte(0xb4512e), -0.045, hy, 0); ring.rotation.y = H; return g;
}
export function screen(p, x, { z = 0, w = 1.9, h = 2.4 } = {}) { const g = grp(p, x, 0, z); box(g, 0.08, h, w, matte(0xfdfcf8), 0, h / 2 + 0.05, 0, 0.02); box(g, 0.7, 0.14, w * 0.8, paint(0x8a5a35), 0.05, 0.07, 0, 0.03); return g; }

// ── 수조와 그릇
export function tank(p, { w = 4.6, h = 2.7, d = 1.5, level = 1.6 } = {}) {
  const e = matte(0x86b7cc), W2 = w / 2, D = d / 2; if (level) { order(quiet(box(p, w - 0.06, level, d - 0.06, clear(0x7cc6ea, 0.42), 0, level / 2 + 0.04, 0, 0.01)), 2); order(quiet(box(p, w - 0.06, 0.02, d - 0.06, clear(0xbfe6f7, 0.75), 0, level + 0.04, 0, 0.005)), 3); order(line(p, [-W2, level + 0.045, D], [W2, level + 0.045, D], matte(0x2f8fc4), 0.018), 9); }
  order(quiet(box(p, w, h, d, clear(0xd7edf5, 0.12), 0, h / 2, 0, 0.02)), 4); for (const s of [-1, 1]) for (const t of [-1, 1]) line(p, [s * W2, 0, t * D], [s * W2, h, t * D], e, 0.026); for (const y of [0.02, h]) { for (const t of [-1, 1]) line(p, [-W2, y, t * D], [W2, y, t * D], e, 0.026); for (const s of [-1, 1]) line(p, [s * W2, y, -D], [s * W2, y, D], e, 0.026); }
}
// 물속 모습의 높이 줄어듦. 카메라 올림각 elev에서 나란히 내려다볼 때, 물속 점은 같은 자리에서 k배 깊이에 보인다.
export const shallow = (elev, n = N_WATER) => { const a = H - elev, b = asin(sin(a) / n); return tan(b) / tan(a); };
// 속이 보이지 않는 그릇. level 0이면 빈 그릇. inside(g)는 바닥을 y=0으로 하는 물속(그릇 안) 물건을 그린다.
export function bowl(p, elev, { R = 1.7, r = 1.45, h = 1.35, level = 0, inside = () => {}, over = () => {}, c = 0xf4efe4, band = 0x2f6b4a } = {}) {
  const b = 0.12, rad = y => r + (R - r) * (y - b) / (h - b), m = paint(c, { side: THREE.DoubleSide });
  lathe(p, [[0, 0], [r * 0.9, 0], [r, 0.05], [R + 0.09, h], [R + 0.09, h + 0.02]], m); mesh(p, new THREE.TorusGeometry(R + 0.045, 0.05, 14, 96), m, 0, h, 0).rotation.x = H; lathe(p, [[r + 0.03 + (R + 0.09 - r) * 0.62, h * 0.62], [r + 0.03 + (R + 0.09 - r) * 0.74, h * 0.74]], paint(band, { side: THREE.DoubleSide }));
  const wl = level ? b + level : b; if (level) lathe(p, [[rad(wl), wl], [R, h]], m); else lathe(p, [[0, b], [r - 0.06, b], [r, b + 0.05], [R, h]], m);
  const k = level ? shallow(elev) : 1, g = grp(p, 0, wl * (1 - k) + 0, 0); g.scale.y = k; const q = grp(g, 0, 0, 0);
  if (level) { lathe(q, [[0, b], [r - 0.06, b], [r, b + 0.05], [rad(wl), wl]], m); order(quiet(cyl(p, rad(wl) - 0.005, rad(wl) - 0.005, 0.012, clear(0x8ed0ee, 0.42), 0, wl, 0)), 5); const ring = order(quiet(torus(p, rad(wl) - 0.02, 0.018, clear(0x4fa9d8, 0.8), 0, wl, 0)), 6); ring.rotation.x = H; }
  const f = grp(q, 0, b, 0); inside(f, { wl: wl - b, b }); over(p, { wl, b, k }); return { wl, b, k };
}
export function coin(p, x, y, z, r = 0.42) { const g = grp(p, x, y, z); cyl(g, r, r, 0.07, metal(0xd2a54a, { roughness: 0.32, metalness: 0.75 }), 0, 0.035, 0); const t = torus(g, r * 0.86, 0.018, metal(0xa67c2c, { metalness: 0.6 }), 0, 0.072, 0); t.rotation.x = H; const q = sign(g, '100', 0, 0.076, 0, r * 1.5, r * 0.8, { color: '#7d5a1c', size: 0.85 }); q.rotation.set(-H, 0, 0); return g; }

// ── 렌즈
export function lensMesh(p, L, { x = 0, y = 0, z = 0, depth = 0, color = 0x9fd4ea, opacity = 0.55 } = {}) {
  const n = 40, pts = []; for (let i = 0; i <= n; i++) { const v = -L.half + 2 * L.half * i / n; pts.push([L.x(v), v]); } const all = [...pts, ...pts.slice().reverse().map(([a, v]) => [-a, v])];
  const g = grp(p, x, y, z), s = new THREE.Shape(all.map(q => new THREE.Vector2(...q))); order(quiet(mesh(g, new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }), clear(color, opacity))), 4);
  const edge = matte(0x3f8fb3); for (const q of depth ? [0, depth] : [0]) for (let i = 0; i < all.length; i++) { const a = all[i], b = all[(i + 1) % all.length]; if (hypot(a[0] - b[0], a[1] - b[1]) > 1e-4) order(quiet(line(g, [...a, q], [...b, q], edge, 0.016)), 8); } return g;
}
// 둥근 유리 렌즈(앞에서 보는 모습). 축은 z
export function roundLens(p, kind, { half = 1, R = 1.7, mid = 0.16, x = 0, y = 0, z = 0, ry = 0, cut = false } = {}) {
  const L = lensShape(kind, { half, R, mid }), g = grp(p, x, y, z); g.rotation.set(0, ry, 0); const q = grp(g); q.rotation.x = H; const P = []; for (let i = 0; i <= 24; i++) { const r = half * i / 24; P.push([r, L.x(r)]); } for (let i = 24; i >= 0; i--) { const r = half * i / 24; P.push([r, -L.x(r)]); }
  const m = mesh(q, new THREE.LatheGeometry(P.map(a => new THREE.Vector2(...a)), 96, 0, cut ? PI : 2 * PI), clear(0x9fd4ea, 0.5)); order(quiet(m), 3); const e = matte(0x4a9abf); for (const s of [-1, 1]) order(quiet(torus(g, half, 0.02, e, 0, 0, s * L.x(half))), 5); return g;
}
export function magnifier(p, x, y, z, { r = 1, s = 1, tilt = 0, spin = -0.7 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(-H + tilt, 0, spin); torus(g, r + 0.05, 0.09, paint(0x2f3a36), 0, 0, 0); cyl(g, 0.09, 0.09, 0.3, metal(0xc3cbc9), 0, -r - 0.24, 0); cyl(g, 0.14, 0.16, 1.3, paint(0x8a5a35), 0, -r - 1.0, 0); const L = ball(g, 0, 0, 0, r, r, 0.12, clear(0xd7eff8, 0.28)); order(quiet(L), 12); return g;
}
export function glasses(p, x, y, z, { s = 1, c = 0x3a2b22, ry = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = ry; for (const k of [-1, 1]) { const f = torus(g, 0.62, 0.07, paint(c), k * 0.8, 0.7, 0); f.scale.y = 0.88; const l = order(quiet(ball(g, k * 0.8, 0.7, 0, 0.6, 0.53, 0.05, clear(0xbfe3f2, 0.45))), 4); tube(g, [[k * 1.42, 0.82, 0], [k * 1.5, 0.82, -0.2], [k * 1.46, 0.8, -1.3], [k * 1.42, 0.5, -1.75]], 0.055, paint(c)); }
  tube(g, [[-0.2, 0.82, 0.02], [0, 0.92, 0.06], [0.2, 0.82, 0.02]], 0.06, paint(c)); return g;
}
export function camera(p) { const d = paint(0x34403b), g = grp(p); box(g, 2.7, 1.6, 0.95, d, 0, 0.82, 0, 0.16); box(g, 1.0, 0.42, 0.8, d, 0, 1.72, 0, 0.1); box(g, 0.4, 0.14, 0.5, paint(0xd8372e), -0.95, 1.67, 0, 0.05); cyl(g, 0.22, 0.22, 0.16, metal(), 0.95, 1.68, 0); box(g, 0.36, 0.2, 0.02, flat(0xfff3c4), 0, 1.76, 0.41, 0.02); for (const [r, h, z, m] of [[0.68, 0.4, 0.62, d], [0.6, 0.5, 0.95, metal(0x59645f)], [0.62, 0.14, 1.22, d]]) cyl(g, r, r, h, m, 0, 0.82, z).rotation.x = H; ball(g, 0, 0.82, 1.24, 0.5, 0.5, 0.15, new THREE.MeshPhysicalMaterial({ color: 0x5f9fc0, roughness: 0.03, clearcoat: 1, metalness: 0.2 })); return { lens: [0.1, 0.82, 1.35] }; }
export function telescope(p) { const g = grp(p, 0, 2.5, 0); g.rotation.z = 0.42; const c = (r1, r2, h, m, x) => { const q = cyl(g, r1, r2, h, m, x, 0, 0); q.rotation.z = -H; return q; }; c(0.42, 0.42, 2.6, paint(0xf4f1ea), 0.35); c(0.5, 0.5, 0.45, paint(0x2f6b4a), 1.75); c(0.44, 0.44, 0.12, paint(0x2f6b4a), -0.9); c(0.2, 0.2, 0.7, metal(), -1.25); c(0.25, 0.22, 0.4, paint(0x2f3a36), -1.7); ball(g, 1.95, 0, 0, 0.1, 0.43, 0.43, new THREE.MeshPhysicalMaterial({ color: 0x9fd0e6, roughness: 0.04, clearcoat: 1 })); cyl(p, 0.16, 0.2, 0.5, paint(0x5b5140), 0, 2.05, 0); for (const [x, z] of [[-0.95, 0.5], [0.95, 0.5], [0, -1]]) line(p, [0, 1.95, 0], [x, 0, z], paint(0xb98b52), 0.075); }

// ── 거울을 쓰는 곳
export function sideMirror(p, build) { const g = grp(p, 0, 1.5, 0), b = ball(g, 0, 0, -0.35, 1.95, 1.22, 0.62, paint(0x2f6b4a)); b.material = b.material.clone(); b.material.depthWrite = false; b.renderOrder = -9; box(p, 0.5, 0.35, 0.4, matte(0x2f3a36), -1.75, 0.55, -0.5, 0.1); const M = mirror(g, 0, 0, 0.32, 3.0, 1.75, { frame: 0x24302b, t: 0.09 }); if (build) { const q = grp(g); build(q, M); } return M; }
export function roadMirror(p, { h = 3.2 } = {}) { cyl(p, 0.09, 0.09, h, paint(0xef7d25), 0, h / 2, -0.12); const g = grp(p, 0, h, 0); const d = ball(g, 0, 0, 0, 1.05, 1.05, 0.3, new THREE.MeshPhysicalMaterial({ color: 0xd6e6ec, metalness: 0.85, roughness: 0.06 })); torus(g, 1.05, 0.1, paint(0xef7d25), 0, 0, 0); const v = ball(g, 0, 0.12, -0.05, 1.16, 1.14, 0.2, paint(0xef7d25)); v.scale.z = 0.12; box(p, 0.9, 0.12, 0.9, matte(0xb5aa98), 0, 0.06, -0.12, 0.03); return g; }
export function ambulance(p, { back = true, text = true, s = 1 } = {}) {
  const g = grp(p); g.scale.setScalar(s); const w = paint(0xfaf9f5), k = paint(0x2a2f33); box(g, 2.7, 1.75, 4.2, w, 0, 1.35, -1.2, 0.18); box(g, 2.6, 0.85, 1.3, w, 0, 0.92, 1.25, 0.2); const ws = box(g, 2.2, 0.78, 0.06, paint(0x5b7f92, { roughness: 0.08 }), 0, 1.75, 0.98, 0.03); ws.rotation.x = -0.22; box(g, 2.72, 0.2, 4.0, paint(0xd8372e), 0, 1.05, -1.2, 0.02);
  for (const q of [-1, 1]) { ball(g, q * 0.98, 0.95, 1.88, 0.24, 0.17, 0.08, flat(0xffefb0)); box(g, 0.75, 0.16, 0.4, flat(0xe3261b), q * 0.72, 2.34, 0.3, 0.05); for (const z of [1.1, -2.2]) { const t = cyl(g, 0.42, 0.42, 0.3, k, q * 1.2, 0.42, z); t.rotation.z = H; } } box(g, 0.7, 0.16, 0.4, metal(), 0, 2.34, 0.3, 0.05); box(g, 2.62, 0.18, 0.12, k, 0, 0.46, 1.9, 0.04);
  if (text) { const t = sign(g, '119 구급대', 0, 0.98, 1.915, 1.5, 0.36, { color: '#c8261b', size: 0.8 }); if (back) t.scale.x = -1; if (back) t.material.side = THREE.DoubleSide; } return g;
}

// ── 잠망경. 앞쪽이 열린 단면. 위 구멍은 오른쪽, 아래 구멍은 왼쪽
export function periscope(p, { h = 4.4, w = 1.25, mirrors = true, front = false, c = 0xe8d9b8 } = {}) {
  const m = matte(c, { side: THREE.DoubleSide }), t = 0.06, d = 1.1, g = grp(p), hol = w * 0.82; box(g, w, h, t, m, 0, h / 2, -d / 2, 0.01); box(g, w, t, d, m, 0, t / 2, 0, 0.01); box(g, w, t, d, m, 0, h, 0, 0.01);
  box(g, t, h - hol - 0.12, d, m, w / 2, (h - hol - 0.12) / 2, 0, 0.01); box(g, t, 0.12, d, m, w / 2, h - 0.06, 0, 0.01); box(g, t, h - hol - 0.12, d, m, -w / 2, hol + 0.12 + (h - hol - 0.12) / 2, 0, 0.01); box(g, t, 0.12, d, m, -w / 2, 0.06, 0, 0.01); if (front) box(g, w, h, t, m, 0, h / 2, d / 2, 0.01);
  const L = w * 1.18, cy = [h - w * 0.5 - 0.06, w * 0.5 + 0.06]; if (mirrors) cy.forEach((y, i) => { const q = grp(g, 0, y, 0); q.rotation.z = PI / 4; box(q, L, 0.05, d - 0.12, new THREE.MeshPhysicalMaterial({ color: 0xcfe4ec, metalness: 0.7, roughness: 0.08 }), 0, 0, 0, 0.01); box(q, L, 0.05, d - 0.12, matte(0x5b5140), 0, i ? -0.05 : 0.05, 0, 0.01); });
  return { cy, w, h };
}

// 물체(content)가 만드는 그림자를 가림막(x = xs)에 그린다. 빛은 한 점 light에서 곧게 나아간다.
export function shadowOn(p, content, light, xs, { color = 0x4a4438, opacity = 0.9, floor = -Infinity } = {}) {
  content.updateWorldMatrix(true, true); const m = flat(color, { side: THREE.DoubleSide, transparent: true, opacity: 1 }), v = new THREE.Vector3(); let i = 0;
  content.traverse(o => { if (!o.isMesh) return; const g = o.geometry.clone().applyMatrix4(o.matrixWorld), a = g.attributes.position; for (let k = 0; k < a.count; k++) { v.fromBufferAttribute(a, k); const t = (xs - light[0]) / (v.x - light[0]); a.setXYZ(k, xs - 0.002 * (i % 7), Math.max(floor, light[1] + (v.y - light[1]) * t), light[2] + (v.z - light[2]) * t); } p.add(quiet(order(new THREE.Mesh(g, m), 6))); i++; });
}
// 글자 위에 볼록 렌즈를 놓은 모습. 렌즈 안쪽에는 같은 글자를 k배로 크게 그린다. 글자판 가운데가 렌즈 가운데
export function page(p, rows, { w = 4.2, h = 3, k = 200, size = 40 } = {}) {
  const make = (z, r) => { const c = document.createElement('canvas'), W = r ? 2 * r : w, H2 = r ? 2 * r : h; c.width = W * k; c.height = H2 * k; const g = c.getContext('2d'); g.fillStyle = '#fffdf7'; g.fillRect(0, 0, c.width, c.height); g.translate(c.width / 2, c.height / 2); g.scale(z, z); g.fillStyle = '#2a241c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${size}px Pretendard, sans-serif`; rows.forEach((t, i) => g.fillText(t, 0, (i - (rows.length - 1) / 2) * size * 1.75)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  box(p, w, 0.05, h, matte(0xfffdf7), 0, 0.025, 0, 0.01); const m = quiet(mesh(p, new THREE.PlaneGeometry(w, h), flat(0xffffff, { map: make(1) }), 0, 0.054, 0)); m.rotation.x = -H;
  return (y, r, z) => { const q = order(quiet(mesh(p, new THREE.CircleGeometry(r, 64), flat(0xffffff, { map: make(z, r) }), 0, y, 0)), 5); q.rotation.x = -H; return q; };
}
// 평평한 면으로 들어와 오른쪽 면에서 나란히 나가는 렌즈(등대 렌즈). 빛은 (-f, 0)에서 나온다. 면의 기울기는 굴절로 계산한다.
export function lightLens(f, half, { n = N_GLASS, mid = 0.95, step = 0, thin = 0.16 } = {}) {
  const K = 400, prof = []; let x = mid; const at = y => { let a = 0, b = 1.2; for (let i = 0; i < 40; i++) { const m = (a + b) / 2, th = asin(sin(m) / n), Y = f * tan(m) + (prof.length ? prof[prof.length - 1][0] : mid) * tan(th); Y < y ? a = m : b = m; } return a; };
  prof.push([mid, 0]); for (let i = 1; i <= K; i++) { const y = half * i / K, m = at(y), t2 = asin(sin(m) / n), tp = n * sin(t2) / (n * cos(t2) - 1); x -= tp * half / K; prof.push([x, y]); }
  const outline = step ? (() => { const o = [], hs = half / step; for (let s = 0; s < step; s++) { const seg = prof.filter(q => q[1] >= s * hs - 1e-9 && q[1] <= (s + 1) * hs + 1e-9), base = seg[seg.length - 1][0]; for (const q of seg) o.push([q[0] - base + thin, q[1]]); } return o; })() : prof;
  const X = y => { let b = outline[0]; for (const q of outline) if (q[1] <= y + 1e-9) b = q; return b[0]; };
  const ray = (y, xb) => { let a = 0, b = 1.3; const ex = Math.max(X(y), 0.02); for (let i = 0; i < 50; i++) { const m = (a + b) / 2, th = asin(sin(m) / n); f * tan(m) + ex * tan(th) < Math.abs(y) ? a = m : b = m; } const s = Math.sign(y) || 1; return [[-f, 0], [0, s * f * tan(a)], [ex, y], [xb, y]]; };
  return { outline, ray, min: Math.min(...outline.map(q => q[0])) };
}
