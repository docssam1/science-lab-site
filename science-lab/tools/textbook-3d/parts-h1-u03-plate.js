// 고1 통합과학1 3단원 3D 부품 2: 판 경계 단면 블록(해령, 섭입대, 충돌, 변환 단층, 열곡대)
import { THREE } from './rig.js';
import { grp, box, cyl, lathe, tube, line, matte, mesh } from './parts.js';
import { seed, ball, cloud } from './parts-water.js';
import { N, cl, ss, mix, fbm, noise, tree, grass, boulder, house } from './parts-land.js';
import { C, V, quiet, basic, canvasTex, drape, lavaCol } from './parts-h1-u03-geo.js';
const PI = Math.PI, H = PI / 2, { sin, cos, exp, abs, max, min, hypot, sqrt, pow } = Math;

export const B = -3.0, D = 1.8;

// 단면 무늬: 바탕색에 알갱이와 결을 그린 그림을 반복해 붙인다
const texCache = {};
function rockTex(key, base, specks, o = {}) {
  if (texCache[key]) return texCache[key];
  const t = canvasTex(512, 512, (g, W) => {
    g.fillStyle = base; g.fillRect(0, 0, W, W); let s = key.length * 17 + 3; const R = () => seed(s++);
    for (const [col, n, r0, r1, a = 0.7] of specks) { g.fillStyle = col; g.globalAlpha = a; for (let i = 0; i < n; i++) { const x = R() * W, y = R() * W, r = r0 + (r1 - r0) * R(); for (const dx of [-W, 0, W]) for (const dy of [-W, 0, W]) { if (x + dx < -r1 || x + dx > W + r1 || y + dy < -r1 || y + dy > W + r1) continue; g.beginPath(); g.ellipse(x + dx, y + dy, r, r * (o.flat ?? 0.65), 0, 0, 2 * PI); g.fill(); } } }
    if (o.flow) { g.lineCap = 'round'; for (let i = 0; i < 70; i++) { const x = R() * W, y = R() * W, l = 40 + 90 * R(), b = (R() - 0.5) * 60; g.strokeStyle = R() < 0.5 ? o.flow[0] : o.flow[1]; g.lineWidth = 3 + 9 * R(); g.globalAlpha = 0.28; for (const dx of [-W, 0, W]) { g.beginPath(); g.moveTo(x + dx, y); g.quadraticCurveTo(x + dx + l / 2, y + b, x + dx + l, y); g.stroke(); } } }
    g.globalAlpha = 1;
  }, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  t.repeat.set(0.55, 0.55); return (texCache[key] = t);
}
const MAT = {
  cont: () => rockTex('cont', '#a5805c', [['#c9ab86', 900, 2, 7], ['#76563c', 800, 1.5, 6], ['#e2cdb0', 250, 1, 3], ['#4d3a2c', 200, 1, 3]]),
  cont2: () => rockTex('cont2x', '#94704f', [['#bd9a74', 900, 2, 7], ['#654731', 800, 1.5, 6], ['#d9bf9e', 250, 1, 3], ['#43321f', 200, 1, 3]]),
  ocean: () => rockTex('ocean', '#544a47', [['#2f2a2a', 1100, 2, 8], ['#77695f', 500, 1.5, 5], ['#8b807a', 120, 1, 3]]),
  litho: () => rockTex('litho', '#94593a', [['#6e3f28', 900, 2, 8], ['#b47a52', 600, 2, 6], ['#7e8a4a', 260, 1.5, 4, 0.55]]),
  asth: () => rockTex('asth', '#d9632a', [['#b9461f', 700, 4, 14, 0.5], ['#ee8d3c', 600, 3, 10, 0.55], ['#ffb050', 220, 1.5, 5, 0.6]], { flow: ['#ffbc62', '#a53a1a'] }),
};
const faceMat = k => new THREE.MeshStandardMaterial({ map: MAT[k](), roughness: 0.86, emissive: 0xffffff, emissiveMap: MAT[k](), emissiveIntensity: k === 'asth' ? 0.16 : 0.04 });

// 점(x, y) 다각형을 두께 d로 뽑는다
export function slabXY(p, pts, mat, d = D, z = 0) {
  const s = new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, z - d / 2);
  return mesh(p, g, mat);
}
const span = (a, b, n, f) => N(n + 1, i => f(a + (b - a) * i / n));
export function band(p, x0, x1, top, bot, mat, d = D, z = 0, n = 120) {
  const up = span(x0, x1, n, x => [x, max(top(x), bot(x) + 0.002)]), dn = span(x0, x1, n, x => [x, bot(x)]).reverse();
  return slabXY(p, [...up, ...dn], mat, d, z);
}
export const curve = pts => x => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, ya] = pts[i - 1], [b, yb] = pts[i], t = (x - a) / (b - a), y0 = i > 1 ? pts[i - 2] : pts[i - 1], y3 = pts[i + 1] || pts[i]; const m1 = (yb - y0[1]) / (b - y0[0] || 1) * (b - a), m2 = (y3[1] - ya) / (y3[0] - a || 1) * (b - a), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * ya + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * yb + (t3 - t2) * m2; }
  return pts[pts.length - 1][1];
};
// 윗면(지표·해저). col(x,z,y) 색
export function skin(p, x0, x1, f, col, { d = D, z = 0, nx = 260, nz = 46, bump = 0.07 } = {}) {
  const pos = [], cs = [], ix = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = x0 + (x1 - x0) * i / nx, w = j / nz, zz = z - d / 2 + d * w, y = f(x) + 0.006 + bump * (fbm(x * 3.1, zz * 3.1 + 2) + 0.4 * fbm(x * 9, zz * 9)) * sin(PI * w), c = col(x, zz, y);
    pos.push(x, y, zz); cs.push(c.r, c.g, c.b);
    if (i < nx && j < nz) { const o = j * (nx + 1) + i; ix.push(o, o + nx + 1, o + 1, o + 1, o + nx + 1, o + nx + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.setIndex(ix); g.computeVertexNormals();
  return mesh(p, g, matte(0xffffff, { vertexColors: true, roughness: 0.92, side: THREE.DoubleSide }));
}
export function sea(p, x0, x1, floor, { d = D, level = 0 } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0x3f9fd6, roughness: 0.08, transparent: true, opacity: 0.34, depthWrite: false, clearcoat: 1 });
  const q = band(p, x0, x1, () => level, x => min(level - 0.002, floor(x) + 0.012), m, d - 0.02); q.userData.noShadow = true; q.renderOrder = 3;
  const top = new THREE.MeshPhysicalMaterial({ color: 0x66bfe6, roughness: 0.05, transparent: true, opacity: 0.45, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide });
  const s = new THREE.PlaneGeometry(x1 - x0, d - 0.02, 160, 30), a = s.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.018 * sin(a.getX(i) * 8 + a.getY(i) * 5) + 0.012 * sin(a.getX(i) * 15 - a.getY(i) * 9)); s.computeVertexNormals();
  const t = quiet(mesh(p, s, top, (x0 + x1) / 2, level + 0.004, 0)); t.rotation.x = -H; t.renderOrder = 4;
  tube(p, span(x0, x1, 90, x => [x, level + 0.008, d / 2 - 0.012]), 0.016, matte(0xe8f8ff, { emissive: 0x7fa9bd, emissiveIntensity: 0.4 }), { n: 200 });
}
// 마그마: 앞면에 붙는 빛나는 덩어리
export function magma(p, pts, { z = D / 2 + 0.032 } = {}) {
  const s = new THREE.Shape(); const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal'), q = c.getPoints(160);
  q.forEach((v, i) => s[i ? 'lineTo' : 'moveTo'](v.x, v.y));
  const g = new THREE.ShapeGeometry(s); g.computeBoundingBox(); const bb = g.boundingBox, a = g.attributes.position, cs = [];
  for (let i = 0; i < a.count; i++) { const t = (a.getY(i) - bb.min.y) / (bb.max.y - bb.min.y || 1), k = C(0xff8b1c).lerp(C(0xffc23a), cl(t * 1.3)); cs.push(k.r, k.g, k.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  quiet(mesh(p, g, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), 0, 0, z));
  tube(p, [...q, q[0]].map(v => [v.x, v.y, z]), 0.028, basic(0xe2480f), { n: 400 });
  const core = new THREE.Shape(); const mid = [(bb.min.x + bb.max.x) / 2, (bb.min.y + bb.max.y) / 2]; q.forEach((v, i) => core[i ? 'lineTo' : 'moveTo'](mid[0] + (v.x - mid[0]) * 0.5, mid[1] + (v.y - mid[1]) * 0.72));
  quiet(mesh(p, new THREE.ShapeGeometry(core), basic(0xffd864, { transparent: true, opacity: 0.85 }), 0, 0, z + 0.002));
}
export const magmaLine = (p, pts, r = 0.05, z = D / 2 + 0.036) => { tube(p, pts.map(([x, y]) => [x, y, z]), r, basic(0xff7a16), { n: 120 }); tube(p, pts.map(([x, y]) => [x, y, z + r * 0.8]), r * 0.42, basic(0xffcc50), { n: 120 }); };
export const seam = (p, pts, r = 0.014, col = 0x2c1a12, z = D / 2 + 0.008) => quiet(tube(p, pts.map(([x, y]) => [x, y, z]), r, matte(col), { n: 160 }));

// 앞면에서 반으로 자른 화산(뒤쪽 반원뿔 + 잘린 면)
export function halfVolcano(p, x, y, { r = 0.62, h = 0.7, z = D / 2, pipeTo = null, smoke = true } = {}) {
  const prof = [[r, 0], [r * 0.72, h * 0.22], [r * 0.45, h * 0.55], [r * 0.24, h * 0.9], [r * 0.19, h], [r * 0.12, h * 0.95], [0, h * 0.86]];
  const g = new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(...q)), 72, H, PI), a = g.attributes.position, cs = [];
  for (let i = 0; i < a.count; i++) { const yy = a.getY(i), ang = Math.atan2(a.getX(i), a.getZ(i)), t = yy / h; const k = C(0x6f8f4a).lerp(C(0x6a554a), ss(0.12, 0.5, t + 0.25 * fbm(ang * 3, yy * 6))).lerp(C(0x3f3533), ss(0.6, 0.95, t)); k.multiplyScalar(0.9 + 0.3 * noise(ang * 14, yy * 9)); cs.push(k.r, k.g, k.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  mesh(p, g, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 }), x, y, z);
  const face = new THREE.Shape(); [...prof.map(([a2, b]) => [a2, b]), ...prof.slice().reverse().map(([a2, b]) => [-a2, b])].forEach(([a2, b], i) => face[i ? 'lineTo' : 'moveTo'](x + a2, y + b));
  const fg = new THREE.ExtrudeGeometry(face, { depth: 0.012, bevelEnabled: false }); fg.translate(0, 0, z - 0.008); mesh(p, fg, matte(0x7a5c48));
  for (const k of [0.33, 0.66]) seam(p, [[x - r * (1 - k) * 0.85, y + h * k * 0.62], [x, y + h * k * 0.86], [x + r * (1 - k) * 0.85, y + h * k * 0.62]], 0.012, 0x5a3f30, z + 0.01);
  magmaLine(p, [...(pipeTo || [[x, y - 0.3]]), [x, y + h * 0.3], [x, y + h * 0.9]], 0.045, z + 0.036);
  quiet(mesh(p, new THREE.CircleGeometry(r * 0.13, 24, 0, PI), basic(0xffa024), x, y + h * 0.9, z - 0.002)).rotation.x = -H;
  if (smoke) for (let i = 0; i < 14; i++) cloud(p, x + 0.02 * i * i * 0.3 + 0.08 * sin(i * 2), y + h + 0.06 + i * 0.06, z - 0.25, 0.2 + i * 0.03, 0.6 - i * 0.025, 0x8b8582);
  return [x, y + h, z];
}

const seafloorCol = (rx = null) => (x, z, y) => { let c = C(0x9a8a70).lerp(C(0x86785f), cl(0.5 + 1.6 * fbm(x * 2, z * 2))); if (rx !== null) { const d = abs(x - rx); c = c.lerp(C(0x55494a), 0.9 * exp(-((d / 0.7) ** 2))); c.multiplyScalar(1 + 0.13 * (Math.floor(d * 3.2) % 2 ? 1 : -1) * exp(-d * 0.45)); } return c; };
export const landCol = (x, z, y) => { let c = C(0x6e9a45).lerp(C(0x9abd5f), cl(0.5 + 2.2 * fbm(x * 1.7, z * 1.7))).lerp(C(0x4f7a38), cl(fbm(x * 3.3 + 5, z * 3.3) * 2.6)); if (y < 0.14) c = c.lerp(C(0xe2c892), ss(0.14, 0.04, y)); if (y < -0.02) c = c.lerp(C(0x9a8a70), ss(-0.02, -0.3, y)); return c.lerp(C(0x8d8078), ss(0.55, 0.85, y)).lerp(C(0xf6f8fa), ss(0.92, 1.12, y + 0.18 * fbm(x * 5, z * 5))); };
const woods = (p, f, list, s = 0.3) => list.forEach(([x, z], i) => tree(p, x, f(x) - 0.02, z, s * (0.8 + 0.4 * seed(i + x)), i % 3 === 0 ? 1 : 0));

// ── 해령(발산형)
export function ridgeBlock(p) {
  const x0 = -3, x1 = 3;
  const floor = x => -0.98 + 0.56 * exp(-((x / 0.95) ** 2)) - 0.16 * exp(-((x / 0.13) ** 2)) + 0.022 * sin(abs(x) * 11) * exp(-abs(x) * 0.5);
  const moho = x => floor(x) - 0.24 + 0.05 * exp(-((x / 0.3) ** 2));
  const litho = x => -1.95 + 1.3 * exp(-((x / 0.95) ** 2));
  band(p, x0, x1, x => min(litho(x), moho(x)) + 0.004, () => B, faceMat('asth'), D - 0.006);
  for (const s of [-1, 1]) {
    const a = s < 0 ? x0 : 0.012, b = s < 0 ? -0.012 : x1;
    band(p, a, b, moho, x => min(litho(x), moho(x) - 0.02), faceMat('litho'), D);
    band(p, a, b, floor, moho, faceMat('ocean'), D + 0.004);
    seam(p, span(a, b, 60, x => [x, moho(x)]), 0.012);
    seam(p, span(a, b, 60, x => [x, min(litho(x), moho(x) - 0.02)]), 0.016, 0x5a2a14);
  }
  magma(p, [[0, -2.8], [0.26, -2.45], [0.18, -1.9], [0.17, -1.45], [0.34, -1.12], [0.52, -0.92], [0.3, -0.76], [0.05, -0.7], [-0.05, -0.7], [-0.3, -0.76], [-0.52, -0.92], [-0.34, -1.12], [-0.17, -1.45], [-0.18, -1.9], [-0.26, -2.45]]);
  magmaLine(p, [[0, -0.8], [0.015, -0.66], [0, floor(0) + 0.01]], 0.032);
  skin(p, x0, x1, floor, seafloorCol(0), { bump: 0.09, d: D + 0.004 });
  for (let i = 0; i < 90; i++) { const x = (seed(i + 3) - 0.5) * 1.1, z = (seed(i + 9) - 0.5) * (D - 0.1), r = 0.035 + 0.05 * seed(i); ball(p, x, floor(x) + 0.02, z, r, r * 0.6, r * 0.8, matte(i % 3 ? 0x3a3434 : 0x4d4644)); }
  for (let i = 0; i < 14; i++) { const z = -0.8 + i * 0.12; quiet(ball(p, 0.01 * sin(i * 3), floor(0) + 0.035, z, 0.028, 0.018, 0.05, basic(0xff8a22))); }
  sea(p, x0, x1, floor, { d: D + 0.004 });
  return { ridge: [0, floor(0.2), D / 2], rift: [0, floor(0), 0], magma: [0, -1.6, D / 2], crust: [-2.1, floor(-2.1) - 0.12, D / 2], lithosphere: [2.1, -1.55, D / 2], asthenosphere: [-2.0, -2.55, D / 2], sea: [-2.0, -0.35, D / 2], plateL: [-1.6, floor(-1.6) + 0.02, 0], plateR: [1.6, floor(1.6) + 0.02, 0], surface: [2.2, 0, 0] };
}

// ── 섭입대(수렴형). rx가 있으면 왼쪽에 해령도 만든다
export function subductBlock(p, { x0 = -3, x1 = 3, xt = -0.15, rx = null } = {}) {
  const bump = x => (rx === null ? 0 : 0.55 * exp(-(((x - rx) / 0.75) ** 2)) - 0.14 * exp(-(((x - rx) / 0.12) ** 2)));
  const path = [[x0, -0.88], [xt - 1.5, -0.88], [xt - 0.9, -0.89], [xt - 0.45, -0.98], [xt, -1.22], [xt + 0.45, -1.5], [xt + 1.0, -1.88], [xt + 1.65, -2.36], [xt + 2.35, -2.9], [xt + 3.0, -3.4]];
  const c = new THREE.CatmullRomCurve3(path.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
  const top = c.getPoints(220).map(v => [v.x, v.y + bump(v.x)]);
  const off = k => top.map(([x, y], i) => { const a = top[max(0, i - 1)], b = top[min(top.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], L = hypot(tx, ty) || 1; return [x + ty / L * k, y - tx / L * k]; });
  const clip = pts => pts.map(([x, y]) => [max(x0, min(x1, x)), max(B, y)]);
  const slabTop = x => { for (let i = 1; i < top.length; i++) if (top[i][0] >= x) { const [a, ya] = top[i - 1], [b, yb] = top[i]; return ya + (yb - ya) * cl((x - a) / (b - a || 1)); } return top[top.length - 1][1]; };
  const thin = x => (rx === null ? 0 : exp(-(((x - rx) / 0.8) ** 2)));
  const lithoOff = top.map(([x]) => 0.86 - 0.55 * thin(x));
  const o1 = off(0.22), o2 = top.map(([x, y], i) => { const a = top[max(0, i - 1)], b = top[min(top.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], L = hypot(tx, ty) || 1; return [x + ty / L * lithoOff[i], y - tx / L * lithoOff[i]]; });
  band(p, x0, x1, () => -1.34, () => B, faceMat('asth'), D - 0.01);
  if (rx !== null) band(p, x0, xt, x => slabTop(x) - 0.2, () => -1.2, faceMat('asth'), D - 0.008);
  const xc = x1;
  const surf = curve([[xt, -1.22], [xt + 0.3, -0.98], [xt + 0.75, -0.48], [xt + 1.1, 0.02], [xt + 1.4, 0.17], [xt + 1.9, 0.24], [xt + 2.5, 0.3], [xc, 0.28]]);
  const moho = x => max(slabTop(x), min(surf(x) - 0.05, -0.74 - 0.16 * exp(-(((x - xt - 2.0) / 0.7) ** 2)) + 0.04 * sin(x * 3)));
  const clit = x => max(slabTop(x), min(moho(x) - 0.02, -1.62 - 0.05 * sin(x * 2)));
  band(p, xt, xc, x => max(surf(x), slabTop(x)), moho, faceMat('cont'), D);
  band(p, xt, xc, moho, clit, faceMat('litho'), D - 0.002);
  slabXY(p, clip([...top, ...o1.slice().reverse()]), faceMat('ocean'), D + 0.006);
  slabXY(p, clip([...o1, ...o2.slice().reverse()]), faceMat('litho'), D + 0.003);
  seam(p, clip(top), 0.016); seam(p, clip(o1), 0.01); seam(p, clip(o2), 0.016, 0x4a2010);
  seam(p, span(xt + 0.2, xc, 80, x => [x, moho(x)]), 0.012); seam(p, span(xt + 0.6, xc, 80, x => [x, clit(x)]), 0.016, 0x5a2a14);
  const xv = xt + 2.05;
  const sx = xt + 1.55, sy = slabTop(sx) + 0.06;
  magma(p, [[sx, sy - 0.02], [sx + 0.2, sy + 0.18], [sx + 0.24, sy + 0.5], [sx + 0.06, sy + 0.42], [sx - 0.05, sy + 0.2]]);
  magma(p, [[xv - 0.32, -0.62], [xv, -0.46], [xv + 0.34, -0.6], [xv + 0.22, -0.82], [xv - 0.18, -0.84]]);
  magmaLine(p, [[sx + 0.16, sy + 0.45], [sx + 0.36, sy + 0.82], [xv - 0.14, -1.05], [xv, -0.78]], 0.035);
  for (let i = 0; i < 6; i++) { const q = [sx + 0.05 + 0.09 * i, sy + 0.62 + 0.1 * i + 0.06 * sin(i * 3)]; quiet(ball(p, q[0] + 0.16, q[1], D / 2 + 0.012, 0.035, 0.05, 0.02, basic(0xff9428))); }
  const summit = halfVolcano(p, xv, surf(xv) - 0.03, { r: 0.64, h: 0.72, pipeTo: [[xv, -0.52], [xv - 0.02, -0.2]] });
  skin(p, x0, xt, x => slabTop(x), seafloorCol(rx), { d: D + 0.006, bump: 0.06 });
  skin(p, xt, xc, surf, landCol, { bump: 0.1 });
  const f = x => (x < xt ? slabTop(x) : surf(x));
  let coast = xt + 0.6; while (coast < xc && surf(coast) < 0) coast += 0.01;
  sea(p, x0, coast, f, { d: D + 0.006 });
  woods(p, surf, [[xv - 0.55, -0.6], [xv - 0.35, -0.75], [xv + 0.75, -0.45], [xv + 0.62, 0.35], [x1 - 0.25, -0.2], [x1 - 0.5, -0.65], [xv - 0.7, 0.1], [x1 - 0.2, 0.45]], 0.26);
  if (rx !== null) { magma(p, [[rx, -2.6], [rx + 0.22, -2.2], [rx + 0.14, -1.6], [rx + 0.2, -1.2], [rx + 0.46, -0.9], [rx + 0.26, -0.72], [rx + 0.05, -0.66], [rx - 0.05, -0.66], [rx - 0.26, -0.72], [rx - 0.46, -0.9], [rx - 0.2, -1.2], [rx - 0.14, -1.6], [rx - 0.22, -2.2]]); magmaLine(p, [[rx, -0.7], [rx, slabTop(rx) + 0.01]], 0.028); for (let i = 0; i < 12; i++) quiet(ball(p, rx, slabTop(rx) + 0.04, -0.75 + i * 0.13, 0.028, 0.018, 0.05, basic(0xff8a22))); }
  const at = x => [x, slabTop(x), D / 2 + 0.02];
  return { trench: [xt, -1.18, D / 2], volcano: summit, quake1: at(xt + 0.2), quake2: at(xt + 1.0), quake3: at(xt + 1.85), ocean: [xt - 1.7, slabTop(xt - 1.7) - 0.11, D / 2], continent: [x1 - 0.45, -0.2, D / 2], slab: [xt + 0.75, slabTop(xt + 0.75) - 0.5, D / 2], magma: [xv, -0.65, D / 2], asthenosphere: [x0 + 0.8, -2.45, D / 2], plateL: [xt - 1.3, slabTop(xt - 1.3) + 0.02, 0], plateR: [x1 - 0.7, surf(x1 - 0.7), 0], sea: [x0 + 0.6, -0.35, D / 2], coast: [coast, 0, D / 2], ...(rx !== null ? { ridge: [rx, slabTop(rx), D / 2] } : {}) };
}

// ── 대륙 충돌
export function collideBlock(p) {
  const x0 = -3, x1 = 3;
  const env = x => exp(-((x / 1.15) ** 2));
  const surf = x => 0.12 + 1.15 * env(x) + (0.2 * abs(sin(x * 4.6 + 0.4)) + 0.09 * sin(x * 11.5) - 0.1) * exp(-((x / 1.3) ** 4));
  const moho = x => -0.78 - 1.05 * exp(-((x / 1.05) ** 2));
  const litho = x => -1.75 - 0.8 * exp(-((x / 1.2) ** 2));
  const split = x => 0.62 - (x + 0.05) * 0.0;
  band(p, x0, x1, litho, () => B, faceMat('asth'), D - 0.006);
  band(p, x0, x1, moho, litho, faceMat('litho'), D - 0.002);
  const fx = y => -0.1 + (1.2 - y) * 0.42;
  const yAt = x => 1.2 - (x + 0.1) / 0.42;
  const L = [], R = [];
  for (let i = 0; i <= 80; i++) { const y = -1.9 + 3.3 * i / 80; const x = fx(y); if (y < surf(x) && y > moho(x)) { L.push([x, y]); } }
  const xa = L[0][0], xb = L[L.length - 1][0];
  const upL = span(x0, xb, 110, x => [x, surf(x)]), dnL = span(x0, xa, 90, x => [x, moho(x)]).reverse();
  slabXY(p, [...upL, ...L.slice().reverse(), ...dnL], faceMat('cont'), D);
  const upR = span(xb, x1, 90, x => [x, surf(x)]), dnR = span(xa, x1, 90, x => [x, moho(x)]).reverse();
  slabXY(p, [...upR, ...dnR, ...L], faceMat('cont2'), D - 0.001);
  [[0.22, 0xdcbf95, 0.04], [0.45, 0x6d4a34, 0.036], [0.68, 0xc9a478, 0.038], [0.86, 0x7d5a40, 0.022]].forEach(([f, col, r], k) => {
    const y = x => mix(moho(x), surf(x), f) + 0.16 * sin(x * 4.6 + k * 0.5) * env(x * 0.9) - (x > fx(mix(moho(x), surf(x), f)) ? 0.11 : 0);
    let seg = [];
    for (let i = 0; i <= 200; i++) { const x = x0 + 0.02 + (x1 - x0 - 0.04) * i / 200, yy = min(surf(x) - 0.05, y(x)); if (abs(x - fx(yy)) < 0.06) { if (seg.length > 2) seam(p, seg, r, col, D / 2 - r * 0.55); seg = []; continue; } seg.push([x, yy]); }
    if (seg.length > 2) seam(p, seg, r, col, D / 2 - r * 0.55);
  });
  seam(p, L, 0.03, 0x2a1a10); seam(p, L.map(([x, y]) => [x - 0.55 - 0.08 * y, y * 0.82]).filter(([x, y]) => y < surf(x) - 0.08 && y > moho(x) + 0.05), 0.016, 0x3a2417); seam(p, L.map(([x, y]) => [x + 0.55 + 0.05 * y, y * 0.8]).filter(([x, y]) => y < surf(x) - 0.08 && y > moho(x) + 0.05), 0.016, 0x3a2417);
  seam(p, span(x0, x1, 110, x => [x, moho(x)]), 0.018); seam(p, span(x0, x1, 110, x => [x, litho(x)]), 0.016, 0x5a2a14);
  skin(p, x0, x1, surf, (x, z, y) => { const rock = C(0x8b7e74).lerp(C(0x64584f), cl(0.5 + 2.4 * fbm(x * 4, z * 4))); return landCol(x, z, min(y, 0.5)).lerp(rock, ss(0.45, 0.75, y)).lerp(C(0xf8fafc), ss(0.98, 1.16, y + 0.3 * fbm(x * 5 + 2, z * 5))); }, { bump: 0.32, nz: 80 });
  for (const [x, z, h, r] of [[-0.35, -0.35, 0.55, 0.42], [0.35, 0.25, 0.42, 0.36], [0.05, -0.55, 0.35, 0.3], [-0.75, 0.3, 0.3, 0.3], [0.8, -0.35, 0.28, 0.28]]) peak(p, x, surf(x) - 0.14, z, r, h);
  woods(p, surf, [[-2.6, -0.5], [-2.2, 0.35], [-2.75, 0.5], [-1.9, -0.45], [2.3, 0.4], [2.7, -0.2], [2.1, -0.55], [1.85, 0.3], [-1.7, 0.45], [1.7, -0.3]], 0.3);
  return { peak: [-0.35, surf(-0.35) + 0.4, -0.35], fault: [L[L.length >> 1][0], L[L.length >> 1][1], D / 2 + 0.03], fold: [-0.8, mix(moho(-0.8), surf(-0.8), 0.45), D / 2], root: [0, moho(0) + 0.15, D / 2], crustL: [-2.1, -0.35, D / 2], crustR: [2.1, -0.35, D / 2], lithosphere: [2.2, -1.35, D / 2], asthenosphere: [-2.2, -2.6, D / 2], plateL: [-1.9, surf(-1.9), 0], plateR: [1.9, surf(1.9), 0] };
}
function peak(p, x, y, z, r, h) {
  const g = new THREE.ConeGeometry(r, h, 48, 14, true), a = g.attributes.position, cs = [];
  for (let i = 0; i < a.count; i++) { const px = a.getX(i), py = a.getY(i), pz = a.getZ(i), t = py / h + 0.5, ang = Math.atan2(px, pz), k = 1 + (0.34 * fbm(ang * 2.6 + x, t * 4) + 0.2 * abs(sin(ang * 4 + x * 7))) * (1 - t * 0.7); a.setXYZ(i, px * k, py + 0.08 * fbm(ang * 5, t * 7), pz * k); const c = C(0x6c655e).lerp(C(0x908479), cl(0.5 + 2 * fbm(ang * 6, t * 5))).lerp(C(0xf9fbfd), ss(0.5, 0.66, t + 0.35 * fbm(ang * 3 + z, t * 3))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); const q = g.toNonIndexed(); q.computeVertexNormals(); mesh(p, q, matte(0xffffff, { vertexColors: true, flatShading: true, roughness: 0.88, side: THREE.DoubleSide }), x, y + h / 2, z);
}

// ── 변환 단층(보존형): 두 덩어리가 서로 어긋난다
export function transformBlock(p) {
  const x0 = -3, x1 = 3, shift = 0.55, d = 1.8;
  const surf = x => 0.14 + 0.05 * sin(x * 2.1) + 0.14 * exp(-(((abs(x) - 2.3) / 0.7) ** 2));
  const moho = x => -0.78 + 0.04 * sin(x * 3), litho = x => -1.72 - 0.05 * sin(x * 2.2);
  const river = x => 0.08 * sin(x * 2.6) - 0.05;
  const roadZ = x => -0.55 + 0.03 * sin(x * 2);
  const anchors = {};
  for (const s of [-1, 1]) {
    const a = s < 0 ? x0 : 0.035, b = s < 0 ? -0.035 : x1, z = s * shift, g = grp(p, 0, 0, z);
    band(g, a, b, litho, () => B, faceMat('asth'), d - 0.006);
    band(g, a, b, moho, litho, faceMat('litho'), d - 0.002);
    band(g, a, b, surf, moho, faceMat(s < 0 ? 'cont' : 'cont2'), d);
    for (const [f, col] of [[0.3, 0xd6b890], [0.62, 0x6f4c35]]) seam(g, span(a + 0.01, b - 0.01, 60, x => [x, mix(moho(x), surf(x), f) + 0.03 * sin(x * 3.3)]), 0.022, col, d / 2 - 0.012);
    seam(g, span(a, b, 60, x => [x, moho(x)]), 0.016, 0x2c1a12, d / 2 + 0.008); seam(g, span(a, b, 60, x => [x, litho(x)]), 0.016, 0x5a2a14, d / 2 + 0.008);
    skin(g, a, b, surf, (x, zz, y) => { let c = landCol(x, zz + z, min(y, 0.4)); c = c.lerp(C(0x9a8066), exp(-((x / 0.14) ** 2)) * 0.85); return c; }, { d, bump: 0.05 });
    drape(g, span(a, b, 30, x => [x, river(x)]), x => surf(x), () => 0.14, (t, u, x, zz) => C(0x57b4e0).lerp(C(0x2f8fc4), cl(0.5 + 3 * fbm(x * 5, zz * 9))).lerp(C(0xe8d9ae), ss(0.72, 0.9, abs(u))), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.15, side: THREE.DoubleSide }), { lift: 0.04, dome: 0.008, n: 120 });
    drape(g, span(a, b, 30, x => [x, roadZ(x)]), x => surf(x), () => 0.1, (t, u, x) => (abs(u) < 0.12 && Math.floor(x * 7) % 2 ? C(0xf4f1e4) : C(0x5d6066)).lerp(C(0xb9b2a0), ss(0.78, 0.95, abs(u))), matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide }), { lift: 0.045, dome: 0.008, n: 140 });
    for (let i = 0; i < 9; i++) { const x = s * (0.18 + i * 0.3), zz = 0.34; if (abs(x) > 2.9) continue; line(g, [x, surf(x), zz], [x, surf(x) + 0.17, zz], matte(0x7a5535), 0.022); if (i) line(g, [s * (0.18 + (i - 1) * 0.3), surf(s * (0.18 + (i - 1) * 0.3)) + 0.12, zz], [x, surf(x) + 0.12, zz], matte(0x9a7650), 0.012); }
    woods(g, surf, [[s * 1.0, 0.62], [s * 1.55, -0.25], [s * 2.35, 0.55], [s * 2.6, -0.3], [s * 0.6, -0.22], [s * 1.95, 0.68], [s * 2.8, 0.2]], 0.3);
    house(g, s * 1.7, surf(s * 1.7), 0.56, 0.3, { turn: s * 0.3, roof: s < 0 ? 0xb4512e : 0x2f6b4a });
    anchors[s < 0 ? 'plateL' : 'plateR'] = [s * 1.5, surf(s * 1.5) + 0.05, z + 0.2];
    anchors[s < 0 ? 'riverL' : 'riverR'] = [s * 0.45, surf(s * 0.45) + 0.05, z + river(s * 0.45)];
  }
  const dark = matte(0x3b2618);
  box(p, 0.07, surf(0) - B, d - 2 * shift, dark, 0, (surf(0) + B) / 2, 0, 0.005);
  for (let i = 0; i < 80; i++) { const y = B + 0.1 + seed(i) * (surf(0) - B - 0.15), z = d / 2 - shift + 0.01 + 0.02 * seed(i + 4), r = 0.015 + 0.035 * seed(i + 2); ball(p, (seed(i + 7) - 0.5) * 0.08, y, z, r, r * 1.4, r * 0.5, matte(i % 2 ? 0x8a6a50 : 0x50382a)); }
  return { ...anchors, fault: [0, surf(0) + 0.02, 0], faultFront: [0, -1.2, d / 2 + shift], asthenosphere: [-2.1, -2.5, d / 2 - shift], crust: [2.2, -0.35, d / 2 + shift] };
}

// ── 열곡대(대륙이 갈라지는 곳)
export function riftBlock(p) {
  const x0 = -3, x1 = 3;
  const surf = curve([[-3, 0.28], [-2, 0.36], [-1.45, 0.66], [-1.12, 0.6], [-1.02, 0.16], [-0.76, 0.13], [-0.68, -0.27], [-0.3, -0.32], [0.3, -0.3], [0.68, -0.25], [0.76, 0.13], [1.02, 0.17], [1.12, 0.6], [1.45, 0.66], [2, 0.36], [3, 0.28]]);
  const moho = x => -0.95 + 0.34 * exp(-((x / 0.85) ** 2));
  const litho = x => -1.95 + 1.05 * exp(-((x / 0.95) ** 2));
  band(p, x0, x1, x => min(litho(x), moho(x) - 0.02), () => B, faceMat('asth'), D - 0.006);
  band(p, x0, x1, moho, x => min(litho(x), moho(x) - 0.02), faceMat('litho'), D - 0.002);
  band(p, x0, x1, surf, moho, faceMat('cont'), D, 0, 300);
  for (const [f, col] of [[0.34, 0xd9bc94], [0.66, 0x6d4a34]]) for (const [a, b, dy] of [[x0, -1.2, 0], [-0.98, -0.86, -0.17], [-0.58, 0.58, -0.3], [0.86, 0.98, -0.17], [1.2, x1, 0]]) seam(p, span(a + 0.01, b - 0.01, 20, x => [x, mix(moho(x), 0.3, f) + dy]), 0.026, col, D / 2 - 0.013);
  for (const s of [-1, 1]) for (const [xa, k] of [[1.07, 0.55], [0.72, 0.42]]) seam(p, [[s * xa, surf(s * xa)], [s * (xa - k * 0.5), -0.55], [s * (xa - k), moho(s * (xa - k)) + 0.03]], 0.024, 0x23140c);
  seam(p, span(x0, x1, 110, x => [x, moho(x)]), 0.018); seam(p, span(x0, x1, 110, x => [x, litho(x)]), 0.016, 0x5a2a14);
  magma(p, [[0, -2.6], [0.62, -2.1], [0.5, -1.4], [0.55, -0.98], [0.2, -0.8], [-0.2, -0.8], [-0.55, -0.98], [-0.5, -1.4], [-0.62, -2.1]]);
  const summit = halfVolcano(p, 0.16, surf(0.16) - 0.02, { r: 0.42, h: 0.5, pipeTo: [[0.04, -0.86], [0.14, -0.55]], smoke: false });
  skin(p, x0, x1, surf, (x, z, y) => { const flank = abs(x) < 1.14 && abs(x) > 0.66; let c = C(0x9aa858).lerp(C(0xc4b26a), cl(0.5 + 2.4 * fbm(x * 1.6, z * 1.6))).lerp(C(0x6f8c3f), cl(fbm(x * 3 + 9, z * 3) * 3)); if (abs(x) < 0.68) c = c.lerp(C(0x7d6a58), 0.55 + fbm(x * 4, z * 4)); if (flank) c = c.lerp(C(0x9a6f4c), 0.7 * ss(0.01, 0.12, abs(abs(x) - 0.9) < 0.16 ? 0 : 0.2)); return c; }, { bump: 0.045, nx: 340 });
  const lake = new THREE.Shape(N(40, i => { const a = i / 40 * 2 * PI; return new THREE.Vector2(-0.36 + 0.25 * cos(a) * (1 + 0.18 * sin(3 * a)), 0.3 * sin(a) - 0.32); }));
  const lm = quiet(mesh(p, new THREE.ShapeGeometry(lake), new THREE.MeshStandardMaterial({ color: 0x3f9fd0, roughness: 0.1, side: THREE.DoubleSide }), 0, surf(-0.36) + 0.04, 0)); lm.rotation.x = H;
  for (let i = 0; i < 60; i++) { const s = i % 2 ? 1 : -1, x = s * (0.72 + 0.34 * seed(i + 5)), z = (seed(i + 2) - 0.5) * (D - 0.1), r = 0.025 + 0.04 * seed(i); ball(p, x, surf(x) + 0.01, z, r, r * 0.6, r, matte(i % 3 ? 0x8a6f58 : 0xa68a6c)); }
  woods(p, surf, [[-2.6, -0.4], [-2.1, 0.45], [-1.7, -0.55], [2.4, -0.5], [1.9, 0.4], [2.75, 0.35], [-1.4, 0.2], [1.55, -0.35]], 0.28);
  return { valley: [-0.4, surf(-0.4), 0.3], volcano: summit, faultL: [-0.94, -0.2, D / 2], faultR: [0.94, -0.2, D / 2], magma: [0, -1.5, D / 2], plateL: [-2.1, surf(-2.1), 0.2], plateR: [2.1, surf(2.1), 0.2], lake: [-0.36, surf(-0.36) + 0.06, -0.32], asthenosphere: [-2.0, -2.5, D / 2] };
}
