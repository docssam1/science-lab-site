// 교재 3D 부품: 중3-1 1단원 「화학 반응의 규칙성」(전자저울, 윗접시저울, 볼트와 너트, 강철솜, 마그네슘 리본, 도가니, 기체 실린더, 손난로 따위).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal } from './parts.js';
import { seed, ball, drop, cloud } from './parts-water.js';
import { N, tr, flat, od, hush, hoop, vessel } from './parts-gas.js';
export { N, tr, flat, od, hush, hoop, vessel };
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, min, max, hypot } = Math;
export const V = a => new THREE.Vector3(...a);
export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export const rnd = k => { const s = sin(k * 127.13 + 3.7) * 43758.5453; return s - Math.floor(s); };
const dir = (m, a, b) => { m.position.copy(V(a)).add(V(b)).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V(b).sub(V(a)).normalize()); return m; };
export const rod = (p, a, b, r, mat, n = 24) => dir(mesh(p, new THREE.CylinderGeometry(r, r, V(a).distanceTo(V(b)), n), mat), a, b);

// ───── 전자저울. 접시 윗면 높이 0.98. 화면은 비우고 자리만 돌려준다.
export const PAN = 0.98;
export function digital(p, x = 0, z = 0, { w = 3.5, d = 2.9 } = {}) {
  const g = grp(p, x, 0, z), body = paint(0xeeece6, { roughness: 0.36 }), dk = paint(0x3c434b);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { cyl(g, 0.17, 0.2, 0.12, dk, a * (w / 2 - 0.3), 0.06, b * (d / 2 - 0.3)); }
  box(g, w, 0.5, d, body, 0, 0.36, 0, 0.14);
  box(g, w + 0.012, 0.05, d + 0.012, paint(0xb9bfc4), 0, 0.3, 0, 0.02);
  const face = grp(g, 0, 0.36, d / 2 + 0.14);
  face.rotation.x = -0.34;
  box(face, w - 0.1, 0.56, 0.3, body, 0, 0, -0.14, 0.09);
  box(face, 1.82, 0.4, 0.04, paint(0x39424a), -0.35, 0.02, 0.02, 0.05);
  const lcd = new THREE.MeshBasicMaterial({ color: 0xcfe0c4, toneMapped: false });
  hush(box(face, 1.68, 0.3, 0.02, lcd, -0.35, 0.02, 0.045, 0.02));
  for (const [k, c] of [[0.92, 0x2f6b4a], [1.3, 0x8f979d]]) { const b = cyl(face, 0.12, 0.13, 0.08, paint(c), k, 0.02, 0.04, 36); b.rotation.x = H; const r = torus(face, 0.135, 0.018, metal(0xc9d0d6), k, 0.02, 0.03); hush(r); }
  cyl(g, 0.34, 0.4, 0.16, metal(0x8f98a1), 0, 0.68, -0.08, 40);
  box(g, w - 0.14, 0.13, d - 0.34, metal(0xd3d9df, { roughness: 0.3 }), 0, 0.82, -0.12, 0.055);
  box(g, w - 0.34, 0.05, d - 0.54, metal(0xc3cad1, { roughness: 0.42 }), 0, 0.9, -0.12, 0.02);
  box(g, w - 0.4, 0.04, d - 0.6, metal(0xd9dee3, { roughness: 0.34 }), 0, PAN - 0.02, -0.12, 0.012);
  const lv = cyl(g, 0.12, 0.12, 0.05, tr(0xd9f0b8, 0.9), w / 2 - 0.3, 0.63, d / 2 - 0.16); torus(g, 0.12, 0.022, metal(), w / 2 - 0.3, 0.655, d / 2 - 0.16).rotation.x = H;
  face.updateWorldMatrix(true, false);
  const at = (u, v) => face.localToWorld(new THREE.Vector3(u, v, 0.06)).toArray();
  return { top: PAN, lcd: at(-0.35, 0.02), lcdL: at(-1.19, 0.02), lcdR: at(0.49, 0.02), lcdT: at(-0.35, 0.17), lcdB: at(-0.35, -0.13) };
}

// ───── 유리 기구
export function liquid(p, prof, y, color, o = 0.62, top = 0xeaf6fb, n = 96) {
  od(lathe(p, prof, tr(color, o, { side: THREE.DoubleSide }), 0, 0, 0, n), 2);
  od(cyl(p, y[0], y[0], 0.012, tr(top, 0.86), 0, y[1], 0), 3);
}
export function pbottle(p, x, y, z, { r = 1.0, h = 3.3, cap = true, capOff = false } = {}) {
  const g = grp(p, x, y, z), m = tr(0xc4e2ee, 0.16, { side: THREE.DoubleSide });
  const sh = h - 1.05;
  vessel(g, [[0.001, 0.14], [r * 0.45, 0.09], [r * 0.72, 0.02], [r * 0.93, 0.05], [r, 0.2], [r, 0.55], [r - 0.045, 0.64], [r - 0.045, 0.82], [r, 0.91], [r, sh], [r * 0.93, sh + 0.24], [r * 0.7, sh + 0.55], [r * 0.45, sh + 0.76], [0.42, sh + 0.88], [0.42, h]], { o: 0.15, lip: 0.025, side: 0.7 });
  for (const q of [0.55, 0.91, sh]) od(hoop(g, 0, q, 0, r, 0.012, tr(0x8fbfd4, 0.6)), 8);
  od(tube(g, [[-r * 0.72, 0.4, r * 0.71], [-r * 0.72, sh - 0.1, r * 0.71]], 0.035, tr(0xffffff, 0.8)), 10);
  hoop(g, 0, h - 0.22, 0, 0.47, 0.045, paint(0xd9e6ee));
  for (const q of [h - 0.14, h - 0.07]) od(hoop(g, 0, q, 0, 0.43, 0.016, tr(0x8fbfd4, 0.9)), 9);
  if (cap && !capOff) screwCap(g, 0, h - 0.11, 0);
  return { g, top: y + h + 0.2, mouth: [x, y + h + 0.05, z] };
}
export function screwCap(p, x, y, z) {
  const g = grp(p, x, y, z), m = paint(0x2f6b4a, { roughness: 0.4 });
  lathe(g, [[0, 0.3], [0.4, 0.31], [0.48, 0.28], [0.5, 0.2], [0.5, 0.0], [0.52, -0.04], [0.45, -0.05], [0.45, 0.2]], m);
  N(30, i => { const a = i * 2 * PI / 30; line(g, [0.5 * cos(a), 0.01, 0.5 * sin(a)], [0.5 * cos(a), 0.22, 0.5 * sin(a)], m, 0.02); });
  return g;
}
// 작은 시험관. liq: 액체 높이 비율
export function vial(p, x, y, z, { r = 0.27, h = 1.9, liq = 0.6, color = 0x9fd4ee, o = 0.62, tilt = 0, az = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.order = 'YXZ'; g.rotation.y = az; g.rotation.z = tilt;
  if (liq) { const t = r + (h - r) * liq; od(lathe(g, [[0, 0.03], [r * 0.62, 0.08], [r - 0.035, r], [r - 0.035, t], [0, t]], tr(color, o, { side: THREE.DoubleSide })), 3); od(cyl(g, r - 0.035, r - 0.035, 0.012, tr(0xf2fafd, 0.9), 0, t, 0), 4); }
  vessel(g, [[0.001, 0], [r * 0.7, 0.06], [r, r * 0.95], [r, h], [r * 1.12, h + 0.05]], { o: 0.24, lip: 0.03, n: 6 });
  return g;
}
// 가라앉는 흰 앙금: 바닥에 쌓인 더미 + 위로 퍼진 뿌연 구름
export function precipitate(p, x, y, z, r, { h = 0.34, haze = 1.1, n = 1 } = {}) {
  const m = matte(0xffffff, { roughness: 0.9, emissive: 0xc4c8ce, emissiveIntensity: 0.45 });
  const g = grp(p, x, y, z);
  const geo = new THREE.SphereGeometry(1, 72, 24, 0, PI * 2, 0, H), a = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.28 * sin(v.x * 9 + 1) * sin(v.z * 8) * v.y + 0.1 * sin(v.x * 21) * sin(v.z * 19); a.setXYZ(i, v.x * r, v.y * h * k, v.z * r); }
  geo.computeVertexNormals(); od(mesh(g, geo, m), 1);
  for (let i = 0; i < 520 * n; i++) { const q = r * 0.93 * sqrt(rnd(i)), t = rnd(i + 3) * 2 * PI, f = rnd(i + 7) ** 1.7; const s = 0.012 + 0.02 * rnd(i + 9) * (1 - f * 0.6); hush(ball(g, q * cos(t), h * 0.7 * (1 - q / r) + 0.06 + f * haze, q * sin(t), s, s, s, m)); }
  for (let i = 0; i < 90 * n; i++) { const q = r * 0.7 * sqrt(rnd(i + 70)), t = rnd(i + 71) * 2 * PI, f = rnd(i + 72); cloud(g, q * cos(t), 0.12 + f * haze * 0.85, q * sin(t), 0.55 + 0.4 * rnd(i + 73), 0.5 * (1 - f * 0.7), 0xffffff); }
}
export function sludge(p, x, y, z, r, { h = 0.5, haze = 1.0, n = 1 } = {}) {
  const g = grp(p, x, y, z);
  const body = matte(0xffffff, { roughness: 1, emissive: 0x8d8a80, emissiveIntensity: 0.5 }), lump = matte(0xffffff, { roughness: 1, emissive: 0xc8c6bf, emissiveIntensity: 0.5 }), edge = matte(0xb9b7ae, { roughness: 1 });
  od(cyl(g, r, r, h * 0.72, body, 0, h * 0.36, 0), 1);
  od(mesh(g, new THREE.TorusGeometry(r, 0.022, 8, 72), edge, 0, 0.02, 0), 2).rotation.x = H;
  for (let i = 0; i < 260; i++) { const q = (r - 0.09) * sqrt((i + 0.5) / 260), t = i * 2.39996, s = 0.07 + 0.075 * rnd(i + 5); od(ball(g, q * cos(t), h * 0.66 + 0.16 * h * rnd(i + 11) + (1 - q / r) * h * 0.18, q * sin(t), s, s * 0.8, s, i % 3 ? body : lump), 2); }
  for (let i = 0; i < 17 * n; i++) { const q = r * 0.74 * sqrt(rnd(i + 70)), t = i * 2.39996, f = (i + 0.5) / (17 * n); const cx = q * cos(t), cz = q * sin(t), cy = h + 0.12 + f * haze; for (let j = 0; j < 14; j++) { const s = (0.045 + 0.05 * rnd(i * 17 + j)) * (1 - f * 0.25); hush(ball(g, cx + 0.2 * (rnd(i * 31 + j) - 0.5), cy + 0.13 * (rnd(i * 37 + j) - 0.5), cz + 0.18 * (rnd(i * 41 + j) - 0.5), s, s, s, j % 3 ? lump : body)); } }
  for (let i = 0; i < 260 * n; i++) { const q = r * 0.9 * sqrt(rnd(i + 200)), t = rnd(i + 203) * 2 * PI, f = rnd(i + 207); const s = 0.014 + 0.018 * rnd(i + 209); hush(ball(g, q * cos(t), h + 0.05 + f * f * haze * 1.1, q * sin(t), s, s, s, body)); }
}
export function bubbles(p, x, y0, y1, z, r, n, s = 0.05) {
  N(n, i => { const a = i * 2.39996, k = r * sqrt(rnd(i + 1)), q = s * (0.45 + rnd(i + 9)), yy = y0 + (y1 - y0) * rnd(i + 17); od(ball(p, x + k * cos(a), yy, z + k * sin(a), q, q, q, tr(0xdff3fc, 0.42)), 4); if (q > 0.035) od(hush(torus(p, q * 0.93, q * 0.1, tr(0x6ea9c4, 0.75), x + k * cos(a), yy, z + k * sin(a) + q * 0.2)), 5); od(ball(p, x + k * cos(a) - q * 0.3, yy + q * 0.4, z + k * sin(a) + q * 0.85, q * 0.26, q * 0.26, q * 0.12, flat(0xffffff)), 5); });
}
// 달걀 껍데기 조각(오목한 얇은 조각)
export function shell(p, x, y, z, s, k = 0) {
  const geo = new THREE.SphereGeometry(1, 28, 16, 0, PI * 1.5, 0, 1.0), a = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const ed = 1 + 0.16 * sin(Math.atan2(v.z, v.x) * 7 + k) * (1 - v.y) * 2; a.setXYZ(i, v.x * ed, v.y - 0.75, v.z * ed); }
  geo.computeVertexNormals();
  const g = grp(p, x, y, z); g.rotation.set((rnd(k) - 0.5) * 1.1, rnd(k + 2) * 6, (rnd(k + 4) - 0.5) * 1.1); g.scale.setScalar(s);
  mesh(g, geo, matte(0xe0b488, { side: THREE.FrontSide, roughness: 0.7 }));
  const inner = mesh(g, geo, matte(0xfbf5ea, { side: THREE.BackSide, roughness: 0.6 })); inner.scale.setScalar(0.96);
  return g;
}
// 삼각 플라스크. level은 액체 높이
export const FL = [[0.001, 0.02], [1.2, 0.02], [1.34, 0.08], [1.38, 0.2], [1.32, 0.38], [0.5, 2.2], [0.45, 2.42], [0.45, 2.98], [0.52, 3.08]];
export const flR = y => y < 0.3 ? 1.3 : max(0.45, 1.32 - (y - 0.38) * 0.45);
export function erlen(p, x, y, z, { level = 0, color = 0xbfe2f0, o = 0.5, marks = true } = {}) {
  const g = grp(p, x, y, z);
  if (level) liquid(g, [[0, 0.06], [1.2, 0.06], [1.3, 0.18], [flR(0.38) - 0.06, 0.38], [flR(level) - 0.06, level], [0, level]], [flR(level) - 0.06, level], color, o);
  vessel(g, FL, { o: 0.15, lip: 0.035 });
  od(tube(g, [[-flR(0.55) * 0.72, 0.55, flR(0.55) * 0.69], [-flR(1.9) * 0.72, 1.9, flR(1.9) * 0.69]], 0.03, tr(0xffffff, 0.75)), 10);
  if (marks) for (let i = 0; i < 4; i++) { const yy = 0.65 + i * 0.36, rr = flR(yy) + 0.012, w = i % 2 ? 0.18 : 0.3; od(tube(g, N(8, k => { const u = 0.35 + w * k / 7; return [sin(u) * rr, yy, cos(u) * rr]; }), 0.014, matte(0x4d6a7c)), 9); }
  return g;
}
export function rubberCork(p, x, y, z, r = 0.45) {
  const g = grp(p, x, y, z);
  lathe(g, [[0, -0.3], [r * 0.82, -0.3], [r * 0.9, -0.24], [r * 1.1, 0.3], [r * 1.05, 0.36], [0, 0.36]], matte(0x5b534c, { roughness: 0.62 }));
  return g;
}

// ───── 윗접시저울(로베르발). tilt: 1이면 왼쪽이 내려간다.
export function upperPan(p, x, z, { tilt = 0, left, right } = {}) {
  const g = grp(p, x, 0, z), green = paint(0x2f6b4a, { roughness: 0.4 }), m = metal(0xc3cbd3, { roughness: 0.3 }), dk = paint(0x3a4147);
  lathe(g, [[0, 0], [0.86, 0], [0.9, 0.08], [0.8, 0.18], [0, 0.18]], dk, 0, 0, 0).scale.set(3.2, 1, 1.2);
  box(g, 4.7, 0.62, 1.35, green, 0, 0.48, 0, 0.26);
  box(g, 1.3, 0.3, 1.0, green, 0, 0.86, 0, 0.12);
  const plate = canvasTex(512, 192, (c, W, h) => { c.fillStyle = '#f6f2e6'; c.fillRect(0, 0, W, h); c.strokeStyle = '#2c2c2c'; c.lineWidth = 5; for (let i = -10; i <= 10; i++) { const u = i * 0.052, L = i % 5 ? 28 : 50; c.beginPath(); c.moveTo(256 + sin(u) * 330, 360 - cos(u) * 330); c.lineTo(256 + sin(u) * (330 - L), 360 - cos(u) * (330 - L)); c.stroke(); } });
  box(g, 1.55, 0.66, 0.1, m, 0, 0.66, 0.7, 0.04);
  hush(mesh(g, new THREE.PlaneGeometry(1.42, 0.54), new THREE.MeshBasicMaterial({ map: plate, toneMapped: false }), 0, 0.66, 0.756));
  const ang = -tilt * 0.3;
  rod(g, [0, 0.42, 0.79], [-sin(ang) * 0.5, 0.42 + cos(ang) * 0.5, 0.79], 0.022, paint(0xd23b2f));
  ball(g, 0, 0.42, 0.79, 0.07, 0.07, 0.05, metal(0xd2b060));
  const beam = 2.45, top = 1.35, lift = 0.26 * tilt;
  cyl(g, 0.14, 0.2, 0.36, m, 0, 1.1, 0);
  const b = grp(g, 0, 1.22, 0); b.rotation.z = Math.atan2(lift, beam);
  box(b, beam * 2, 0.14, 0.2, m, 0, 0, 0, 0.06);
  cyl(b, 0.15, 0.15, 0.34, metal(0xd2b060), 0, 0, 0).rotation.x = H;
  for (const k of [-1, 1]) { const w = grp(b, k * (beam + 0.02), 0, 0); const q = cyl(w, 0.1, 0.1, 0.34, metal(0xd2b060), 0, 0, 0); q.rotation.z = H; }
  const out = {};
  for (const [s, fill, key] of [[-1, left, 'left'], [1, right, 'right']]) {
    const py = top + 0.34 - s * -1 * 0 + (s < 0 ? -lift : lift), pan = grp(g, s * beam, py, 0);
    cyl(pan, 0.1, 0.13, py - (1.22 + (s < 0 ? -lift : lift)), m, 0, -(py - (1.22 + (s < 0 ? -lift : lift))) / 2, 0);
    cyl(pan, 0.46, 0.2, 0.16, m, 0, -0.04, 0);
    lathe(pan, [[0, 0.02], [1.22, 0.02], [1.34, 0.1], [1.37, 0.19], [1.31, 0.19], [1.22, 0.1], [0, 0.1]], metal(0xd9dfe4, { roughness: 0.3 }));
    if (fill) fill(pan, 0.11);
    out[key] = [x + s * beam, py + 0.5, z + 0.6];
    out[key + 'Pan'] = [x + s * beam, py + 0.05, z + 1.35];
  }
  out.pointer = [x, 0.9, z + 0.8];
  return out;
}

// ───── 가는 철실이 엉킨 강철솜. burnt 0~1
export function steelWool(p, x, y, z, { a = 0.9, b = 0.45, c = 0.75, burnt = 0, n = 420, k = 1, glow = 0 } = {}) {
  const g = grp(p, x, y + b * 0.96, z);
  const fresh = [0xaab2bb, 0xc7ced6, 0x8d959f], old = [0x222b3b, 0x343a4a, 0x40332f, 0x2b3140];
  const mats = (burnt ? old : fresh).map(col => burnt ? new THREE.MeshStandardMaterial({ color: col, roughness: 0.55, metalness: 0.55 }) : new THREE.MeshStandardMaterial({ color: col, roughness: 0.3, metalness: 0.75, emissive: col, emissiveIntensity: 0.12 }));
  const hot = new THREE.MeshBasicMaterial({ color: 0xff8a1f, toneMapped: false }), hot2 = new THREE.MeshBasicMaterial({ color: 0xffc64d, toneMapped: false });
  hush(ball(g, 0, -b * 0.08, 0, a * 0.55, b * 0.55, c * 0.55, matte(burnt ? 0x1d2028 : 0x757d87)));
  for (let i = 0; i < n; i++) {
    const u = rnd(i * 3 + k) * 2 - 1, t = rnd(i * 3 + 1 + k) * 2 * PI, q = sqrt(1 - u * u), rr = 0.45 + 0.5 * rnd(i + 5 + k);
    const c0 = [a * rr * q * cos(t), b * rr * u, c * rr * q * sin(t)];
    const tx = V([-sin(t), (rnd(i + 8) - 0.5) * 1.4, cos(t)]).normalize(), nx = V([rnd(i + 11) - 0.5, rnd(i + 12) - 0.5, rnd(i + 13) - 0.5]).cross(tx).normalize(), bx = tx.clone().cross(nx);
    const L = 0.3 + 0.35 * rnd(i + 20), coil = 0.05 + 0.08 * rnd(i + 21), w = 1 + 2 * rnd(i + 22), ph = rnd(i) * 6;
    const pts = N(12, j => { const s = j / 11 - 0.5, th = s * w * 2 * PI + ph; const v = V(c0).addScaledVector(tx, s * L * 2 * min(a, c)).addScaledVector(nx, cos(th) * coil).addScaledVector(bx, sin(th) * coil); v.y = max(v.y, -b * 0.93); return v; });
    const hotOne = glow && rnd(i + 31) < glow && u > -0.2;
    tube(g, pts, hotOne ? 0.014 : 0.0105, hotOne ? (i % 3 ? hot : hot2) : mats[i % mats.length], { n: 26 });
  }
  return g;
}

// ───── 볼트와 너트. 볼트는 x축을 따라 누워 있고 머리가 왼쪽이다.
export const BOLT = { R: 0.2, head: 0.3, len: 1.56, hw: 0.4, nw: 0.36, nr: 0.38 };
const STEEL = () => metal(0xaab3bd, { roughness: 0.3 });
function thread(p, x0, x1, R, mat) {
  const seg = 48, rows = 220, pitch = 0.085, pos = [], ix = [];
  for (let j = 0; j <= rows; j++) { const x = x0 + (x1 - x0) * j / rows; for (let i = 0; i <= seg; i++) { const th = i / seg * 2 * PI, f = (x / pitch + th / (2 * PI)); const tri = abs((f - Math.floor(f)) * 2 - 1); const endk = min(1, (x1 - x) / 0.08 + 0.7); const r = (R - 0.04 + 0.055 * min(1, max(0, tri * 1.35 - 0.18))) * endk; pos.push(x, r * cos(th), r * sin(th)); } }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(ix); geo.computeVertexNormals(); mesh(p, geo, mat);
  const c = mesh(p, new THREE.CircleGeometry(R - 0.05, 40), mat, x1 + 0.001, 0, 0); c.rotation.y = H;
}
function hexGeo(rad, w, hole = 0) {
  const s = new THREE.Shape(N(6, i => new THREE.Vector2(rad * cos(i * PI / 3), rad * sin(i * PI / 3))));
  if (hole) { const h = new THREE.Path(); h.absarc(0, 0, hole, 0, 2 * PI, true); s.holes.push(h); }
  const bv = 0.035, g = new THREE.ExtrudeGeometry(s, { depth: w - bv * 2, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelOffset: -bv, bevelSegments: 2, curveSegments: 40 });
  g.translate(0, 0, -(w - bv * 2) / 2); g.rotateY(H); return g.toNonIndexed();
}
const flatGeo = g => { g.computeVertexNormals(); return g; };
export function nutShape(p, x = 0, y = 0, z = 0, mat = STEEL()) {
  const g = grp(p, x, y, z);
  mesh(g, flatGeo(hexGeo(BOLT.nr, BOLT.nw, BOLT.R + 0.014)), mat);
  for (const k of [-1, 1]) { const f = mesh(g, new THREE.RingGeometry(BOLT.R + 0.02, BOLT.nr * 0.8, 48), metal(0xc9d1d9, { roughness: 0.24 }), k * (BOLT.nw / 2 + 0.002), 0, 0); f.rotation.y = k * H; }
  for (let i = 0; i < 4; i++) { const t = torus(g, BOLT.R + 0.012, 0.012, metal(0x626b75, { roughness: 0.45 }), -BOLT.nw / 2 + 0.06 + i * 0.08, 0, 0); t.rotation.y = H; }
  return g;
}
// 볼트 하나. nuts개의 너트를 끼운다.
export function bolt(p, x, z, { turn = 0, nuts = 0, y = 0 } = {}) {
  const lift = BOLT.hw, g = grp(p, x, y + lift * 0.87, z); g.rotation.y = turn;
  const h = grp(g), m = STEEL(), L = BOLT.len, x0 = -(L + BOLT.head) / 2 + BOLT.head;
  const head = mesh(g, flatGeo(hexGeo(BOLT.hw, BOLT.head)), m, x0 - BOLT.head / 2, 0, 0);
  const fc = mesh(g, new THREE.CircleGeometry(BOLT.hw * 0.72, 48), metal(0xc4ccd4, { roughness: 0.22 }), x0 - BOLT.head - 0.002, 0, 0); fc.rotation.y = -H;
  const w = cyl(g, BOLT.R * 1.45, BOLT.R * 1.45, 0.05, m, x0 + 0.02, 0, 0); w.rotation.z = H;
  const sh = cyl(g, BOLT.R, BOLT.R, 0.3, m, x0 + 0.17, 0, 0); sh.rotation.z = H;
  thread(g, x0 + 0.31, x0 + L, BOLT.R, metal(0x9ea7b1, { roughness: 0.34, side: THREE.DoubleSide }));
  for (let i = 0; i < nuts; i++) { const n = nutShape(g, x0 + L - 0.14 - BOLT.nw / 2 - (nuts - 1 - i) * (BOLT.nw + 0.06), 0, 0); n.rotation.x = 0; }
  return g;
}
// 눕혀 놓은 너트(구멍이 위를 보게)
export function nutFlat(p, x, z, turn = 0, y = 0) {
  const g = grp(p, x, y + BOLT.nw / 2, z); g.rotation.y = turn;
  const q = grp(g); q.rotation.z = H; nutShape(q);
  return g;
}

// ───── 마그네슘 리본: 납작한 띠가 점을 따라간다.
export function ribbon(p, pts, { w = 0.26, t = 0.03, mat = metal(0xd5d9dd, { roughness: 0.34, metalness: 0.82 }), side = [0, 0, 1], n = 160, twist = 0 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'catmullrom', 0.5), pos = [], ix = [], s0 = V(side).normalize();
  for (let i = 0; i <= n; i++) {
    const u = i / n, o = c.getPointAt(u), tg = c.getTangentAt(u);
    const s = s0.clone().addScaledVector(tg, -s0.dot(tg)).normalize().applyAxisAngle(tg, twist * u), nm = tg.clone().cross(s).normalize();
    for (const [a, b] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { const q = o.clone().addScaledVector(s, a * w / 2).addScaledVector(nm, b * t / 2); pos.push(q.x, q.y, q.z); }
  }
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const a = i * 4 + k, b = i * 4 + (k + 1) % 4; ix.push(a, b, a + 4, b, b + 4, a + 4); }
  ix.push(0, 2, 1, 0, 3, 2, n * 4, n * 4 + 1, n * 4 + 2, n * 4, n * 4 + 2, n * 4 + 3);
  let geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(ix); geo = geo.toNonIndexed(); geo.computeVertexNormals();
  const smooth = mesh(p, geo, mat); return smooth;
}
// 흰 재 덩어리(리본 모양이 부서진 것)
export function ash(p, x, y, z, { n = 40, rx = 0.6, rz = 0.35, k = 3, s = 0.1 } = {}) {
  const m = matte(0xf6f4ee, { roughness: 1, emissive: 0x77746c, emissiveIntensity: 0.18, flatShading: true });
  const m2 = matte(0xdedad2, { roughness: 1, flatShading: true });
  for (let i = 0; i < n; i++) {
    const t = i * 2.39996, q = sqrt((i + 0.5) / n), geo = new THREE.IcosahedronGeometry(1, 2), a = geo.attributes.position, v = new THREE.Vector3();
    for (let j = 0; j < a.count; j++) { v.fromBufferAttribute(a, j); const f = 1 + 0.45 * sin(v.x * 4 + i) * sin(v.y * 5 + i * 2) * sin(v.z * 4 + i * 3) + 0.15 * sin(v.x * 11 + v.z * 9); a.setXYZ(j, v.x * f, v.y * f, v.z * f); }
    geo.computeVertexNormals();
    const o = mesh(p, geo, i % 4 ? m : m2, x + rx * q * cos(t), y + s * 0.5 + (1 - q) * s * 1.4 * rnd(i + k), z + rz * q * sin(t));
    o.scale.set(s * (0.8 + rnd(i + k)), s * (0.35 + 0.4 * rnd(i + k + 1)), s * (0.6 + 0.6 * rnd(i + k + 2))); o.rotation.set(rnd(i) - 0.5, rnd(i + 1) * 6, rnd(i + 2) - 0.5);
  }
}
let glowMap;
export function glow(p, x, y, z, s, color, o = 1, order = 12) {
  glowMap = glowMap || canvasTex(256, 256, c => { const r = c.createRadialGradient(128, 128, 2, 128, 128, 127); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,.85)'); r.addColorStop(0.45, 'rgba(255,255,255,.28)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 256, 256); });
  return hush(od(mesh(p, new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: glowMap, color, transparent: true, opacity: o, depthWrite: false, toneMapped: false }), x, y, z), order));
}
// 마그네슘이 타는 눈부신 흰 불꽃
export function mgFlame(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  glow(g, 0, 0, 0.05, 4.4, 0x9cc4ff, 0.55, 11);
  glow(g, 0, 0.05, 0.1, 2.5, 0xfff3cf, 0.95, 12);
  glow(g, 0, 0.0, 0.15, 1.35, 0xffffff, 1, 13);
  N(3, i => glow(g, (rnd(i) - 0.5) * 0.35, (rnd(i + 4) - 0.3) * 0.4, 0.2 + i * 0.01, 0.75, 0xffffff, 1, 14));
  const ray = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false });
  N(16, i => { const a = i * 2 * PI / 16 + rnd(i) * 0.3, L = 0.55 + 0.75 * rnd(i + 2); const m = hush(od(mesh(g, new THREE.ConeGeometry(0.02, L, 6), ray, cos(a) * (0.35 + L / 2), sin(a) * (0.35 + L / 2), 0.22), 15)); m.rotation.z = a - H; });
  const spark = new THREE.MeshBasicMaterial({ color: 0xfff1b8, toneMapped: false });
  N(46, i => { const a = rnd(i + 6) * 2 * PI, q = 0.55 + 1.3 * rnd(i + 9), r = 0.012 + 0.02 * rnd(i + 3); hush(od(ball(g, cos(a) * q, sin(a) * q * 0.85 - 0.15, 0.3 * rnd(i), r, r, r, spark), 16)); });
  N(9, i => cloud(g, (rnd(i + 2) - 0.45) * 0.5, 0.55 + i * 0.2, -0.3, 0.55 + i * 0.06, 0.28 - i * 0.02, 0xf4f4f2));
}
// 어두운 배경판(불꽃이 잘 보이게)
export function backdrop(p, x, y, z, w, h) {
  const t = canvasTex(512, 512, (c, W, Hh) => { const r = c.createRadialGradient(W / 2, Hh * 0.45, 20, W / 2, Hh / 2, W * 0.72); r.addColorStop(0, '#3a4652'); r.addColorStop(1, '#171d24'); c.fillStyle = r; c.fillRect(0, 0, W, Hh); });
  const s = new THREE.Shape(), a = w / 2, b = h / 2, q = 0.3; s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.quadraticCurveTo(a, -b, a, -b + q); s.lineTo(a, b - q); s.quadraticCurveTo(a, b, a - q, b); s.lineTo(-a + q, b); s.quadraticCurveTo(-a, b, -a, b - q); s.lineTo(-a, -b + q); s.quadraticCurveTo(-a, -b, -a + q, -b);
  const geo = new THREE.ShapeGeometry(s, 24), uv = geo.attributes.uv, pos = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  hush(mesh(p, geo, new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), x, y, z));
}
// 도가니 집게: 끝이 (x,y,z)를 물고 손잡이는 dirv 쪽으로 뻗는다.
export function tongs(p, tip, dirv = [-1, 0.45, 0], { len = 3.2 } = {}) {
  const g = grp(p, ...tip), m = metal(0x7f8992, { roughness: 0.34 }), u = V(dirv).normalize(), s = new THREE.Vector3(0, 1, 0).cross(u).normalize(), up = u.clone().cross(s).normalize();
  if (up.y < 0) up.negate();
  const at = (t, k, o = 0) => u.clone().multiplyScalar(t).addScaledVector(up, k).addScaledVector(s, o).toArray();
  for (const k of [-1, 1]) {
    tube(g, [at(0, 0.035 * k), at(0.4, 0.06 * k), at(0.7, 0.16 * k), at(1.0, 0.06 * k), at(1.2, -0.02 * k), at(1.7, -0.2 * k), at(len * 0.72, -0.34 * k), at(len * 0.82, -0.36 * k)], 0.065, m, { n: 90 });
    const r = mesh(g, new THREE.TorusGeometry(0.34, 0.065, 14, 48), m); r.position.copy(V(at(len * 0.82 + 0.33, -0.4 * k))); r.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, up, u.clone().cross(up)));
    r.scale.set(1.15, 0.85, 1);
  }
  const pv = cyl(g, 0.1, 0.1, 0.22, metal(0xc7ced5), 0, 0, 0); pv.position.copy(V(at(1.1, 0))); pv.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), u.clone().cross(up).normalize());
  return g;
}

// ───── 도가니, 삼각 도가니 받침, 삼발이
export function crucible(p, x, y, z, { r = 0.8, h = 0.9, fill = null, lid = false } = {}) {
  const g = grp(p, x, y, z), m = new THREE.MeshPhysicalMaterial({ color: 0xf6f3ea, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.12, side: THREE.DoubleSide });
  lathe(g, [[0, 0], [r * 0.52, 0], [r * 0.6, 0.04], [r * 0.78, h * 0.35], [r * 0.95, h * 0.8], [r, h], [r * 1.05, h + 0.04], [r * 1.0, h + 0.08], [r * 0.9, h + 0.03], [r * 0.83, h * 0.76], [r * 0.65, h * 0.3], [r * 0.46, 0.13], [0, 0.12]], m);
  torus(g, r * 0.78, 0.012, matte(0x2c5d8a), 0, h * 0.36, 0).rotation.x = H;
  if (fill) fill(g, r);
  if (lid) { const l = grp(g, r * 2.0, -y + 0.02, 0.2); lathe(l, [[0, 0.3], [r * 0.5, 0.26], [r * 0.92, 0.1], [r * 1.02, 0.02], [r * 0.85, 0], [0, 0.02]], m); torus(l, 0.14, 0.055, m, 0, 0.38, 0); }
  return g;
}
export function heap(p, color, { r = 0.55, y = 0.28, h = 0.4, k = 1, n = 1500, s = 0.028, shine = false } = {}) {
  const mat = shine ? new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.55, emissive: color, emissiveIntensity: 0.08 }) : matte(color, { roughness: 0.92 });
  const hh = q => y + h * max(0, 1 - q * q);
  lathe(p, [[0, 0.14], [r * 0.82, y - 0.04], [r, y], [r * 0.75, hh(0.75)], [r * 0.45, hh(0.45)], [r * 0.18, hh(0.18)], [0, hh(0)]].slice(), mat);
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), mat, n), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const q = sqrt(rnd(i + k)), t = rnd(i * 2 + k) * 2 * PI; o.position.set(r * q * cos(t), hh(q) + 0.008 * rnd(i), r * q * sin(t)); o.scale.setScalar(s * (0.6 + 0.9 * rnd(i + 7))); o.rotation.set(rnd(i) * 3, rnd(i + 1) * 3, rnd(i + 2) * 3); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
  p.add(im);
}
export function clayTriangle(p, x, y, z, { r = 0.6 } = {}) {
  const g = grp(p, x, y, z), wire = metal(0x70787f, { roughness: 0.45 }), clay = matte(0xe9dcc4, { roughness: 0.9 });
  const pts = N(3, i => { const a = -H + i * 2 * PI / 3; return [cos(a) * r * 2.0, 0, sin(a) * r * 2.0]; });
  for (let i = 0; i < 3; i++) { const a = V(pts[i]), b = V(pts[(i + 1) % 3]), d = b.clone().sub(a).normalize(), a0 = a.clone().addScaledVector(d, -0.3), b0 = b.clone().addScaledVector(d, 0.3); rod(g, a0.toArray(), b0.toArray(), 0.035, wire); const c0 = a.clone().lerp(b, 0.17), c1 = a.clone().lerp(b, 0.83); rod(g, c0.toArray(), c1.toArray(), 0.1, clay); for (const q of [c0, c1]) ball(g, q.x, q.y, q.z, 0.1, 0.1, 0.1, clay); }
  return g;
}
export function tripodStand(p, x, z, { h = 2.6, r = 1.25 } = {}) {
  const g = grp(p, x, 0, z), m = metal(0x565e66, { roughness: 0.46 });
  hoop(g, 0, h, 0, r, 0.085, m);
  for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + H + PI / 3; rod(g, [r * cos(a), h, r * sin(a)], [r * 1.25 * cos(a), 0.08, r * 1.25 * sin(a)], 0.08, m); ball(g, r * 1.25 * cos(a), 0.08, r * 1.25 * sin(a), 0.14, 0.08, 0.14, m); }
  return h;
}
// 둥근 유리 증발 접시
export function evapDish(p, x, y, z, r = 1.3) {
  const g = grp(p, x, y, z), m = new THREE.MeshPhysicalMaterial({ color: 0xf7f4ec, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide });
  lathe(g, [[0, 0], [r * 0.55, 0], [r * 0.82, 0.1], [r, 0.4], [r * 1.06, 0.44], [r * 0.99, 0.47], [r * 0.93, 0.42], [r * 0.78, 0.18], [r * 0.5, 0.1], [0, 0.1]], m);
  return g;
}

// ───── 부피 눈금 실린더와 피스톤. unit: 한 칸 높이, cells: 칸 수, v: 기체 부피(칸), minor: 작은 눈금 나눔
export function pistonCyl(p, x, z, { v = 1, cells = 4, unit = 0.9, r = 0.95, gas = 0x9fd8ef, o = 0.3, minor = 0, hide = false } = {}) {
  const g = grp(p, x, 0, z), m = metal(0xaeb6bf, { roughness: 0.3 }), base = 0.34, H2 = cells * unit, top = base + H2 + 0.72;
  lathe(g, [[0, 0], [r + 0.3, 0], [r + 0.34, 0.08], [r + 0.2, 0.2], [r + 0.06, 0.26], [r + 0.02, base], [0, base]], paint(0x3d464e, { roughness: 0.4 }));
  const py = base + v * unit;
  if (!hide) { od(cyl(g, r - 0.05, r - 0.05, py - base - 0.02, tr(gas, o), 0, (base + py) / 2, 0), 2); }
  const d = 0.26;
  cyl(g, r - 0.035, r - 0.035, d, matte(0x2f3338, { roughness: 0.55 }), 0, py + d / 2, 0);
  for (const q of [0.06, d - 0.06]) torus(g, r - 0.035, 0.022, matte(0x1f2226), 0, py + q, 0).rotation.x = H;
  cyl(g, r * 0.62, r * 0.66, 0.08, m, 0, py + d + 0.04, 0);
  const th = max(py + d + 0.9, top + 0.55);
  cyl(g, 0.09, 0.09, th - py - d, m, 0, (th + py + d) / 2, 0);
  box(g, 1.05, 0.17, 0.34, paint(0x2f6b4a), 0, th + 0.05, 0, 0.08);
  vessel(g, [[r, base - 0.02], [r, top], [r + 0.08, top + 0.07]], { o: 0.11, lip: 0.04, side: 0.85, t: 0.022, rim: true });
  od(hoop(g, 0, base, 0, r + 0.02, 0.04, tr(0x6c9fb8, 0.9)), 9);
  const ink = matte(0x2e4a5c), out = { piston: [x, py + d / 2, z + r], handle: [x, th + 0.1, z], gas: [x, (base + py) / 2, z + r], bottom: [x, base, z + r] };
  const arc = (y, a0, a1, t) => od(tube(g, N(16, i => { const a = a0 + (a1 - a0) * i / 15; return [sin(a) * (r + 0.015), y, cos(a) * (r + 0.015)]; }), t, ink), 10);
  for (let i = 0; i <= cells; i++) { const yy = base + i * unit; if (i) arc(yy, 0.45, 1.35, 0.022); out['t' + i] = [x + sin(1.35) * r, yy, z + cos(1.35) * r]; out['l' + i] = [x - r, yy, z]; out['r' + i] = [x + r, yy, z]; }
  if (minor) for (let i = 1; i < cells * minor; i++) if (i % minor) arc(base + i * unit / minor, 0.85, 1.35, 0.012);
  for (let i = 0; i < cells; i++) out['c' + (i + 1)] = [x, base + (i + 0.5) * unit, z + r * 0.4];
  od(tube(g, [[-r * 0.76, base + 0.15, r * 0.65], [-r * 0.76, top - 0.2, r * 0.65]], 0.03, tr(0xffffff, 0.7)), 11);
  return out;
}

// ───── 비닐과 주머니
export const speck = (base, dots, { n = 2600, r = 2.2, size = 512, rep = 1 } = {}) => { const t = canvasTex(size, size, c => { c.fillStyle = base; c.fillRect(0, 0, size, size); for (let i = 0; i < n; i++) { c.fillStyle = dots[i % dots.length]; c.beginPath(); c.arc(size * rnd(i), size * rnd(i + 0.5), r * (0.4 + rnd(i + 9)), 0, 7); c.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
// 눕힌 납작 주머니(가장자리를 눌러 붙인 것). open: 앞쪽 윗면을 비워 속을 보인다.
export function pouch(p, x, y, z, { w = 3, d = 2.2, puff = 0.34, color = 0xf2ede0, map = null, seam = 0.14, open = 0, emboss = true } = {}) {
  const g = grp(p, x, y, z), m = new THREE.MeshPhysicalMaterial({ color, map, roughness: 0.82, side: THREE.DoubleSide });
  const height = (u, v) => { const e = max(0, 1 - abs(u / (1 - seam)) ** 4), f = max(0, 1 - abs(v / (1 - seam * 1.3)) ** 4); return puff * sqrt(e * f) * (1 + 0.06 * sin(u * 7 + v * 3) * sin(v * 9)); };
  const pt = (u, v, s) => [u * w / 2 * (1 - 0.04 * (1 - v * v)), 0.07 + s * height(u, v), v * d / 2 * (1 - 0.04 * (1 - u * u))];
  const sheet = (s, cut) => { const nu = 72, nv = 56, pos = [], uv = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu * 2 - 1, v = j / nv * 2 - 1; pos.push(...pt(u, v, s)); uv.push(i / nu, 1 - j / nv); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const u = (i + 0.5) / nu * 2 - 1, v = (j + 0.5) / nv * 2 - 1; if (cut && cut(u, v)) continue; const a = j * (nu + 1) + i, b = a + nu + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(ix); geo.computeVertexNormals(); mesh(g, geo, m); };
  sheet(open ? 0.14 : -0.1); sheet(1, open ? (u, v) => abs(u) < 0.7 && v > -0.55 && v < 0.62 : null);
  if (emboss) for (const u of [-1 + seam * 0.35, -1 + seam * 0.7, 1 - seam * 0.7, 1 - seam * 0.35]) line(g, pt(u, -0.97, 1).map((q, i) => i === 1 ? q + 0.012 : q), pt(u, 0.97, 1).map((q, i) => i === 1 ? q + 0.012 : q), matte(0xcfc8b6), 0.012);
  for (const v of [-1, 1]) tube(g, N(20, i => pt(-1 + i / 9.5, v, 1)), 0.026, matte(0xd8d1c0), { curve: 'catmullrom' });
  for (const u of [-1, 1]) tube(g, N(20, i => pt(u, -1 + i / 9.5, 1)), 0.026, matte(0xd8d1c0), { curve: 'catmullrom' });
  return { g, pt, height };
}
// 세워 놓은 투명 지퍼 백. 아래가 (x, y, z). 앞뒤 두께 puff
export function standBag(p, x, y, z, { w = 3.2, h = 3.8, puff = 0.62, zip = 0x2f8a5b, o = 0.24 } = {}) {
  const g = grp(p, x, y, z), m = tr(0xcfe6f0, o, { roughness: 0.05, side: THREE.DoubleSide });
  const depth = (u, v) => puff * sqrt(max(0, 1 - abs(u) ** 2.6)) * (v < 0.22 ? 0.62 + 0.38 * sin(v / 0.22 * H) : max(0.04, cos((v - 0.22) / 0.78 * H) ** 0.6));
  const pt = (u, v, s) => [u * w / 2 * (1 - 0.06 * sin(v * PI)), v * h, s * depth(u, v) + 0.015 * sin(u * 9 + v * 13)];
  for (const s of [1, -1]) { const geo = new THREE.PlaneGeometry(2, 2, 60, 60), a = geo.attributes.position; for (let i = 0; i < a.count; i++) a.setXYZ(i, ...pt(a.getX(i), (a.getY(i) + 1) / 2, s)); geo.computeVertexNormals(); od(hush(mesh(g, geo, m)), s > 0 ? 9 : 5); }
  const edge = tr(0x6fa9c2, 0.9);
  for (const u of [-1, 1]) od(tube(g, N(24, i => pt(u, i / 23, 0)), 0.028, edge, { curve: 'catmullrom' }), 10);
  od(tube(g, N(24, i => pt(-1 + i / 11.5, 0, 0)), 0.03, edge, { curve: 'catmullrom' }), 10);
  for (const v of [0.9, 0.93]) for (const s of [1, -1]) od(tube(g, N(24, i => { const q = pt(-1 + i / 11.5, v, s); return [q[0], q[1], q[2] + s * 0.02]; }), 0.024, matte(zip), { curve: 'catmullrom' }), 11);
  od(tube(g, N(20, i => pt(-1 + i / 9.5, 1, 0)), 0.024, edge, { curve: 'catmullrom' }), 10);
  box(g, 0.3, 0.3, 0.2, paint(0x2f8a5b), -w / 2 + 0.2, h * 0.915, 0, 0.07);
  od(tube(g, N(12, i => { const q = pt(-0.72, 0.1 + 0.68 * i / 11, 1); return [q[0], q[1], q[2] + 0.02]; }), 0.03, tr(0xffffff, 0.8)), 12);
  return { pt, depth };
}
// 온도계(눈금이 있는 유리 온도계). range: [아래, 위], t: 온도
export function thermometer(p, x, y, z, { len = 4, range = [0, 40], t = 20, r = 0.1, plate = false, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const y0 = 0.42, y1 = len - 0.3, Y = v => y0 + (y1 - y0) * (v - range[0]) / (range[1] - range[0]);
  if (plate) box(g, 0.82, len + 0.3, 0.1, matte(0xfbfaf6), 0, len / 2 + 0.03, -r - 0.08, 0.16);
  od(cyl(g, r, r, len - 0.1, tr(0xeaf6fa, 0.42), 0, len / 2 + 0.05, 0, 32), 12);
  for (const k of [-1, 1]) od(line(g, [k * r, 0.14, 0], [k * r, len, 0], tr(0x6f9fb4, 0.95), 0.016), 13);
  const red = new THREE.MeshBasicMaterial({ color: 0xd6332a, toneMapped: false, transparent: true });
  od(ball(g, 0, 0.1, 0, r * 1.5, r * 2.0, r * 1.5, paint(0xd23b2f)), 12);
  od(cyl(g, r * 0.36, r * 0.36, Y(t) - 0.1, red, 0, (Y(t) + 0.1) / 2, 0, 16), 13);
  const ink = flat(0x2a2a2a), span = range[1] - range[0];
  for (let v = range[0]; v <= range[1]; v++) { const big = v % 10 === 0, mid = v % 5 === 0; if (span > 60 && v % 2) continue; od(hush(box(g, big ? r * 1.5 : mid ? r * 1.15 : r * 0.7, big ? 0.024 : 0.012, 0.006, ink, r * (plate ? 1.9 : 0.62) + (plate ? (big ? r * 0.75 : mid ? r * 0.575 : r * 0.35) - r * 0.6 : 0), Y(v), plate ? -r : r + 0.006, 0.001)), 14); }
  od(ball(g, 0, len, 0, r, r, r, tr(0xbfdbe6, 0.85)), 12);
  const at = v => [x + r * 1.6 * s, y + Y(v) * s, z];
  return { Y, at, level: at(t), bulb: [x, y + 0.1 * s, z], top: [x, y + len * s, z] };
}
