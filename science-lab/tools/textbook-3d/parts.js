// 교재 그림용 3D 부품. 막대자석, 클립, 스탠드, 나침반, 캔의 모양과 비율은
// 안쌤 줄기과학 앱(docssam1/anssaem-julgi-science-advisor, js/lab.js)에서 가져와 다듬었다. 원장 허락 2026-12-25.
import { THREE } from './rig.js';
import { roundedBoxGeometry } from '../../scenes/_kit.js';
const PI = Math.PI, H = PI / 2, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const COL = { n: 0xdf3a33, s: 0x2166cc, steel: 0xa9b4c0, dark: 0x2a3646, wood: 0xdba765, woodD: 0xb97f45, plain: 0x9aa5b3, yellow: 0xf3bd3a, white: 0xf7f9fb, green: 0x2f9e6e, orange: 0xef8434 };

export const paint = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.34, metalness: 0.02, clearcoat: 0.5, clearcoatRoughness: 0.25, ...o });
export const matte = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0, ...o });
export const metal = (color = COL.steel, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.26, metalness: 0.88, ...o });
export const glass = (color = 0xbfe4f2, opacity = 0.34, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.08, metalness: 0, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1, ...o });

export const grp = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
export function mesh(p, geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat.isMaterial ? mat : paint(mat)); m.position.set(x, y, z); p.add(m); return m; }
export const box = (p, w, h, d, mat, x, y, z, r = 0.04) => mesh(p, roundedBoxGeometry(w, h, d, r, 4), mat, x, y, z);
export const cyl = (p, r1, r2, h, mat, x, y, z, n = 72) => mesh(p, new THREE.CylinderGeometry(r1, r2, h, n), mat, x, y, z);
export const torus = (p, R, r, mat, x, y, z) => mesh(p, new THREE.TorusGeometry(R, r, 18, 80), mat, x, y, z);
// 돌려 만든 옆선: 완만하게 꺾인 곳은 매끈한 곡선으로 잇고, 뚜렷한 모서리와 곧은 벽은 그대로 둔다.
function round2(pts) {
  const v = pts.map(q => new THREE.Vector2(...q)), n = v.length; if (n < 4) return v;
  const soft = v.map((p, i) => { if (!i || i === n - 1) return false; const a = p.clone().sub(v[i - 1]), b = v[i + 1].clone().sub(p), la = a.length(), lb = b.length(); if (la < 1e-6 || lb < 1e-6 || la > lb * 3.2 || lb > la * 3.2) return false; const t = Math.abs(a.angleTo(b)); return t > 0.05 && t < 0.8; });
  const out = [v[0]];
  for (let i = 0; i < n - 1; i++) {
    if (!soft[i] && !soft[i + 1]) { out.push(v[i + 1]); continue; }
    const a = v[i], b = v[i + 1], L = a.distanceTo(b), dir = b.clone().sub(a).normalize(), tan = j => v[j + 1].clone().sub(v[j - 1]).normalize();
    const ta = (soft[i] ? tan(i) : dir).clone().multiplyScalar(L), tb = (soft[i + 1] ? tan(i + 1) : dir).clone().multiplyScalar(L);
    for (let k = 1; k <= 8; k++) { const t = k / 8, t2 = t * t, t3 = t2 * t; out.push(new THREE.Vector2(Math.max(0, a.x * (2 * t3 - 3 * t2 + 1) + ta.x * (t3 - 2 * t2 + t) + b.x * (3 * t2 - 2 * t3) + tb.x * (t3 - t2)), a.y * (2 * t3 - 3 * t2 + 1) + ta.y * (t3 - 2 * t2 + t) + b.y * (3 * t2 - 2 * t3) + tb.y * (t3 - t2))); }
  }
  return out;
}
export const lathe = (p, pts, mat, x, y, z, n = 96) => mesh(p, new THREE.LatheGeometry(round2(pts), n), mat, x, y, z);
export function tube(p, pts, r, mat, { curve = 'centripetal', n = 0 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(q => q.isVector3 ? q : V3(...q)), false, curve);
  return mesh(p, new THREE.TubeGeometry(c, n || Math.max(24, pts.length * 5), r, 12, false), mat);
}
export function line(p, a, b, mat = matte(COL.dark), r = 0.014) {
  const u = V3(...a), v = V3(...b), m = cyl(p, r, r, u.distanceTo(v), mat, 0, 0, 0, 10);
  m.position.lerpVectors(u, v, 0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), v.clone().sub(u).normalize()); return m;
}
// 글자. flat이면 윗면에 눕힌다.
export function letter(p, s, x, y, z, size = 0.5, { color = '#fff', flat = false, spin = 0 } = {}) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d');
  g.font = '800 190px Pretendard, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(s, 128, 138);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = mesh(p, new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }), x, y, z);
  m.userData.noShadow = true; m.renderOrder = 2; if (flat) { m.rotation.x = -H; m.rotation.z = spin; } return m;
}
// 도형 하나를 가운데에서 둘로 나눈다(자석의 두 극). 넘어간 꼭짓점을 가운데 면으로 당긴다.
function half(geo, axis, side) {
  const g = geo.clone(), a = g.attributes.position, get = 'get' + axis, set = 'set' + axis;
  for (let i = 0; i < a.count; i++) if (a[get](i) * side < 0) a[set](i, 0);
  return g;
}
const two = (p, geo, axis, cPlus, cMinus) => { mesh(p, half(geo, axis, 1), paint(cPlus)); mesh(p, half(geo, axis, -1), paint(cMinus)); };

// 막대자석. flip이면 왼쪽이 S극. face: 글자를 새길 면(front, top, both, none)
export function bar(p, x, y, z, { len = 3.2, flip = false, plain = false, face = 'front', hgt = 0.56, dep = 0.72 } = {}) {
  const g = grp(p, x, y, z), geo = roundedBoxGeometry(len, hgt, dep, 0.055, 4), [l, r] = plain ? [COL.plain, COL.plain] : flip ? [COL.s, COL.n] : [COL.n, COL.s];
  if (plain) mesh(g, geo, paint(COL.plain)); else two(g, geo, 'X', r, l);
  if (!plain) for (const k of [-1, 1]) {
    const s = (k < 0) !== flip ? 'N' : 'S', e = k * (len / 2 - Math.min(0.42, len * 0.2));
    if (face === 'front' || face === 'both') letter(g, s, e, 0, dep / 2 + 0.004, hgt * 0.92);
    if (face === 'top' || face === 'both') letter(g, s, e, hgt / 2 + 0.004, 0, dep * 0.8, { flat: true });
  }
  return g;
}
// 둥근기둥 모양 자석
export function rod(p, x, y, z, { len = 2.8, r = 0.36 } = {}) {
  const g = grp(p, x, y, z), b = 0.05, L = len / 2;
  const geo = new THREE.LatheGeometry([[0, -L], [r - b, -L], [r - b * 0.3, -L + b * 0.3], [r, -L + b], [r, 0], [r, L - b], [r - b * 0.3, L - b * 0.3], [r - b, L], [0, L]].map(q => new THREE.Vector2(...q)), 96);
  geo.rotateZ(-H); two(g, geo, 'X', COL.s, COL.n);
  letter(g, 'N', -L + 0.42, 0.02, r + 0.004, 0.46); letter(g, 'S', L - 0.42, 0.02, r + 0.004, 0.46); return g;
}
// 납작한 원 모양 자석(가운데 구멍 hole). 윗면 극을 up으로 정한다. plain이면 극을 알 수 없게 회색.
export function disc(p, x, y, z, { r = 0.9, h = 0.36, hole = 0, up = 'N', plain = false, print = false } = {}) {
  const g = grp(p, x, y, z), b = 0.035, t = h / 2;
  const outer = [[r - b, -t], [r - b * 0.3, -t + b * 0.3], [r, -t + b], [r, 0], [r, t - b], [r - b * 0.3, t - b * 0.3], [r - b, t]];
  const pts = hole ? [[hole, -t], ...outer, [hole, t], [hole, 0], [hole, -t]] : [[0, -t], ...outer, [0, t]];
  const geo = new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(...q)), 112), [a, c] = up === 'N' ? [COL.n, COL.s] : [COL.s, COL.n];
  if (plain) mesh(g, geo, paint(0x4a5059, { metalness: 0.25, roughness: 0.42 })); else two(g, geo, 'Y', a, c);
  if (print) letter(g, up, 0, t + 0.004, hole ? (r + hole) / 2 : 0, hole ? (r - hole) * 0.8 : r * 0.95, { flat: true });
  return g;
}
// 말굽자석. down이면 두 끝이 아래를 본다.
export function horseshoe(p, x, y, z, { down = false } = {}) {
  const g = grp(p, x, y, z), R = 0.92, r = 0.44, leg = 1.15, s = new THREE.Shape();
  s.moveTo(-R, leg); s.lineTo(-R, 0); s.absarc(0, 0, R, PI, 2 * PI, false); s.lineTo(R, leg); s.lineTo(r, leg); s.lineTo(r, 0); s.absarc(0, 0, r, 2 * PI, PI, true); s.lineTo(-r, leg); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.44, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.045, bevelSegments: 4, curveSegments: 48 }); geo.translate(0, 0, -0.22);
  // 굽은 곳 가운데에서 색이 갈리도록 두 번 잘라 그린다.
  const cutAt = side => { const q = geo.toNonIndexed(), a = q.attributes.position, n = q.attributes.normal, P = [], M = [];
    for (let i = 0; i < a.count; i += 3) { const v = [0, 1, 2].map(k => ({ p: V3().fromBufferAttribute(a, i + k), n: V3().fromBufferAttribute(n, i + k) })); let poly = v, res = [];
      for (let k = 0; k < poly.length; k++) { const A = poly[k], B = poly[(k + 1) % poly.length], ia = A.p.x * side >= 0, ib = B.p.x * side >= 0; if (ia) res.push(A); if (ia !== ib) { const t = A.p.x / (A.p.x - B.p.x); res.push({ p: A.p.clone().lerp(B.p, t), n: A.n.clone().lerp(B.n, t).normalize() }); } }
      for (let k = 1; k + 1 < res.length; k++) for (const w of [res[0], res[k], res[k + 1]]) { P.push(w.p.x, w.p.y, w.p.z); M.push(w.n.x, w.n.y, w.n.z); } }
    const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(M, 3)); return o; };
  mesh(g, cutAt(-1), paint(COL.n)); mesh(g, cutAt(1), paint(COL.s));
  for (const k of [-1, 1]) { const m = letter(g, k < 0 ? 'N' : 'S', k * 0.68, leg - 0.32, 0.275, 0.46); if (down) m.rotation.z = PI; }
  if (down) g.rotation.z = PI; return g;
}
// 철 클립(가운데가 원점, 세로로 선 모양, 길이 약 1.15)
export function clip(p, x, y, z, { s = 1, color = 0xb4bec9, rot = [0, 0, 0] } = {}) {
  const g = grp(p, x, y, z), pts = [], arc = (cx, cy, r, a, b) => { for (let i = 1; i < 12; i++) { const t = a + (b - a) * i / 12; pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t), 0]); } };
  const seg = (x0, y0, x1, y1) => { for (let i = 0; i <= 4; i++) pts.push([x0 + (x1 - x0) * i / 4, y0 + (y1 - y0) * i / 4, 0]); };
  seg(-0.09, 0.18, -0.09, -0.27); arc(0.01, -0.27, 0.1, PI, 2 * PI); seg(0.11, -0.27, 0.11, 0.38); arc(-0.035, 0.38, 0.145, 0, PI); seg(-0.18, 0.38, -0.18, -0.38); arc(-0.005, -0.38, 0.175, PI, 2 * PI); seg(0.17, -0.38, 0.17, 0.2);
  tube(g, pts, 0.028, metal(color, { roughness: 0.2 }), { n: 260 }); g.rotation.set(...rot); g.scale.setScalar(s); return g;
}
export const lying = (p, x, z, a = 0, o = {}) => { const g = grp(p, x, 0.03 * (o.s || 1), z); g.rotation.y = a; clip(g, 0, 0, 0, { ...o, rot: [-H, 0, 0] }); return g; };

// 자석을 매단 스탠드와 공중에 뜬 클립. far면 자석이 높아 클립이 떨어져 있다. sheet: 사이에 넣은 판
export function floatRig(p, { far = false, sheet = '' } = {}) {
  const g = grp(p), top = far ? 5.55 : 4.35, m = 0.95;
  box(g, 2.0, 0.2, 1.7, paint(COL.dark), -1.35, 0.1, 0, 0.08); cyl(g, 0.075, 0.075, 5.9, metal(), -1.7, 3.1, 0);
  box(g, 0.34, 0.34, 0.4, paint(COL.dark), -1.7, top + 0.62, 0, 0.07); line(g, [-1.7, top + 0.62, 0], [m + 0.25, top + 0.62, 0], metal(), 0.055);
  box(g, 0.42, 0.24, 0.42, paint(COL.dark), m, top + 0.6, 0, 0.05);
  const mag = grp(g, m, top - 0.32, 0); mag.rotation.z = H; bar(mag, 0, 0, 0, { len: 1.62, face: 'none', hgt: 0.6, dep: 0.6 });
  letter(g, 'S', m, top + 0.15, 0.306, 0.5); letter(g, 'N', m, top - 0.8, 0.306, 0.5);
  const low = top - 1.13; box(g, 0.62, 0.05, 0.5, matte(COL.yellow), m, 0.025, 0, 0.015);
  let c;
  if (far) { const t = grp(g, m + 0.95, 0.03, 0.42); t.rotation.y = 0.9; c = clip(t, 0, 0, 0, { rot: [-H, 0, 0], s: 1.05 }); tube(g, [[m, 0.05, 0], [m + 0.2, 0.05, 0.3], [m + 0.45, 0.03, 0.15], [m + 0.62, 0.05, 0.08]], 0.014, matte(COL.dark)); }
  else { c = clip(g, m, 1.9, 0, { s: 1.05 }); line(g, [m, 0.05, 0], [m, 1.34, 0]); }
  const sy = (low + 2.5) / 2 - 0.03;
  if (sheet) {
    const mat = { paper: matte(0xffe7ad), plastic: glass(0x8fdcb6, 0.5), glass: glass(0xb5def2, 0.42) }[sheet], th = sheet === 'paper' ? 0.03 : 0.08;
    box(g, 2.3, th, 1.6, mat, m + 0.35, sy, 0.1, 0.012);
    if (sheet !== 'paper') { const e = sheet === 'glass' ? 0x6fb6d6 : 0x3fae7f; for (const [a, b] of [[[-1, 1], [1, 1]], [[1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]]]) line(g, [m + 0.35 + a[0] * 1.15, sy, 0.1 + a[1] * 0.8], [m + 0.35 + b[0] * 1.15, sy, 0.1 + b[1] * 0.8], paint(e), 0.02); }
  }
  return { mag: [m + 0.32, top - 0.2, 0], clip: [m + 0.18, 1.85, 0], thread: [m, 0.8, 0], gapT: [m, low, 0], gapB: [m, 2.46, 0], sheet: [m + 1.5, sy, 0.3] };
}
// 고리 자석 탑. ups: 아래부터 각 자석의 윗면 극. plain이면 극이 보이지 않는다.
export function tower(p, ups, { plain = false, x = 0 } = {}) {
  const g = grp(p, x, 0, 0), at = {}; const h = 0.36;
  lathe(g, [[0, 0], [1.42, 0], [1.46, 0.05], [1.46, 0.2], [1.4, 0.26], [0, 0.26]], matte(COL.wood, { roughness: 0.6 }));
  let y = 0.26 + h / 2; const n = ups.length;
  ups.forEach((u, i) => {
    if (i) { const float = ups[i - 1] !== u; y += h + (float ? 0.62 - 0.12 * (n - 1 - i) : 0.005); if (float) at['gap' + i] = [1.0, y - h / 2 - 0.2, 0]; }
    disc(g, 0, y, 0, { r: 0.98, h, hole: 0.29, up: u, plain }); at['r' + i] = [0.98, y, 0];
  });
  cyl(g, 0.17, 0.17, y + 0.95 - 0.26, matte(COL.woodD, { roughness: 0.55 }), 0, 0.26 + (y + 0.95 - 0.26) / 2, 0); mesh(g, new THREE.SphereGeometry(0.17, 32, 16), matte(COL.woodD, { roughness: 0.55 }), 0, y + 0.95, 0);
  return at;
}
// 나침반. deg: 북쪽에서 시계 방향으로 잰 바늘 N극의 방향
export function compass(p, x, z, { r = 1, deg = 0, letters = true } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(r);
  lathe(g, [[0, 0], [0.98, 0], [1.03, 0.05], [1.03, 0.24], [0.99, 0.29], [0.93, 0.29], [0.92, 0.2], [0, 0.2]], paint(0x36465a)); cyl(g, 0.925, 0.925, 0.02, matte(0xffffff), 0, 0.205, 0);
  torus(g, 0.965, 0.03, metal(0xd9b25a, { roughness: 0.25 }), 0, 0.29, 0).rotation.x = H;
  for (let i = 0; i < 36; i++) { const t = grp(g); t.rotation.y = -i * PI / 18; const big = i % 9 === 0; if (letters || big) box(t, big ? 0.03 : 0.013, 0.006, big ? 0.13 : 0.07, matte(big && !i ? COL.n : 0x4a586b), 0, 0.219, -0.83, 0); }
  if (letters) ['북', '동', '남', '서'].forEach((s, i) => { const a = i * H; letter(g, s, Math.sin(a) * 0.62, 0.22, -Math.cos(a) * 0.62, 0.27, { flat: true, color: i ? '#3a4a60' : '#c9302a' }); });
  const n = grp(g, 0, 0.3, 0); n.rotation.y = -deg * PI / 180; const L = letters ? 0.5 : 0.72, w = letters ? 0.13 : 0.17;
  for (const k of [-1, 1]) { const c = mesh(n, new THREE.ConeGeometry(w, L, 4), paint(k < 0 ? COL.n : COL.s), 0, 0, k * L / 2); c.rotation.x = k * H; c.scale.z = 0.42; c.rotation.order = 'YXZ'; }
  cyl(n, 0.055, 0.065, 0.1, metal(0xd9b25a), 0, 0.03, 0); return g;
}
// 물체들
export const can = {
  steel(p, x, y, z) { const g = grp(p, x, y, z), pts = [[0, 0.03], [0.5, 0.03], [0.53, 0], [0.56, 0.03], [0.54, 0.08]]; for (let i = 0; i < 9; i++) pts.push([0.52, 0.2 + i * 0.1], [0.545, 0.25 + i * 0.1]); pts.push([0.52, 1.14], [0.54, 1.22], [0.56, 1.27], [0.53, 1.3], [0.5, 1.26], [0, 1.26]);
    lathe(g, pts, metal(0xb9c2cc, { roughness: 0.34, side: THREE.DoubleSide })); torus(g, 0.36, 0.012, metal(0x8f9aa6), 0, 1.265, 0).rotation.x = H; return g; },
  alu(p, x, y, z, color = 0x35a277) { const g = grp(p, x, y, z); lathe(g, [[0, 0.06], [0.33, 0.06], [0.37, 0], [0.42, 0.04], [0.47, 0.13]], metal(0xdfe4ea)); lathe(g, [[0.47, 0.13], [0.475, 0.2], [0.475, 1.14], [0.47, 1.2]], paint(color, { metalness: 0.35, roughness: 0.28 })); lathe(g, [[0.47, 1.2], [0.37, 1.37], [0.38, 1.4], [0.36, 1.42], [0.34, 1.37], [0, 1.37]], metal(0xe3e8ed, { side: THREE.DoubleSide }));
    lathe(g, [[0.478, 0.52], [0.478, 0.82]], matte(0xffffff)); const t = torus(g, 0.09, 0.028, metal(0xb8c1ca), 0, 1.39, 0.1); t.rotation.x = H; t.scale.y = 1.35; return g; },
};
export function cup(p, x, y, z, { r = 0.62, h = 1.45, mat = glass(0xcfe9f5, 0.3) } = {}) {
  const g = grp(p, x, y, z); lathe(g, [[0, 0.09], [r * 0.7, 0.09], [r * 0.97, h], [r, h + 0.02], [r * 1.03, h], [r * 0.76, 0], [0, 0]], mat);
  torus(g, r, 0.022, glass(0x9fcfe4, 0.75), 0, h, 0).rotation.x = H; torus(g, r * 0.73, 0.03, glass(0x9fcfe4, 0.6), 0, 0.04, 0).rotation.x = H; return g;
}
export function nail(p) { const g = grp(p, 0, 0.17, 0); g.rotation.set(0, 0.5, H + 0.09); cyl(g, 0.07, 0.07, 1.75, metal(0x9aa5b1), 0, 0, 0); cyl(g, 0.07, 0.004, 0.24, metal(0x9aa5b1), 0, -0.99, 0); cyl(g, 0.17, 0.17, 0.06, metal(0x8a95a2), 0, 0.88, 0); return g; }
export function binder(p, s = 1) {
  const g = grp(p); g.scale.setScalar(s); const sh = new THREE.Shape(); sh.moveTo(-0.48, 0); sh.lineTo(0.48, 0); sh.lineTo(0.1, 0.82); sh.lineTo(-0.1, 0.82); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 1.3, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 }); geo.translate(0, 0.03, -0.65); const b = mesh(g, geo, paint(0x2b313a, { roughness: 0.3 })); b.rotation.y = H; b.position.y = 0;
  for (const k of [-1, 1]) tube(g, [[-0.24, 0.8, k * 0.08], [-0.27, 1.15, k * 0.2], [-0.24, 1.42, k * 0.3], [0, 1.52, k * 0.34], [0.24, 1.42, k * 0.3], [0.27, 1.15, k * 0.2], [0.24, 0.8, k * 0.08]], 0.035, metal(0xc3ccd6), { n: 90 });
  return g;
}
export function eraser(p) { const g = grp(p, 0, 0.27, 0); g.rotation.y = 0.35; box(g, 1.7, 0.5, 0.82, matte(0xfafafa), 0, 0, 0, 0.09); box(g, 1.12, 0.52, 0.84, matte(0x3f78d2, { roughness: 0.6 }), 0.24, 0, 0, 0.03); box(g, 0.2, 0.525, 0.845, matte(0xffffff), -0.08, 0, 0, 0.02); return g; }
export function chopsticks(p) { const g = grp(p, 0, 0.09, 0); for (const [z, a] of [[-0.12, 0.42], [0.22, 0.3]]) { const c = cyl(g, 0.05, 0.095, 2.5, matte(0xe2b878, { roughness: 0.65 }), 0, 0, z, 24); c.rotation.set(0, a, -H, 'YXZ'); } return g; }
export function scissors(p, open = 0.2) {
  const g = grp(p, 0, 0.12, 0), at = {};
  for (const k of [-1, 1]) {
    const b = grp(g, 0, k * 0.03, 0); b.rotation.y = k * open; const s = new THREE.Shape();
    s.moveTo(-0.5, k * 0.02); s.lineTo(-0.1, k * 0.2); s.lineTo(1.4, k * 0.17); s.quadraticCurveTo(2.0, k * 0.12, 2.15, -k * 0.02); s.lineTo(0, -k * 0.13); s.lineTo(-0.5, -k * 0.16); s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.012, bevelSegments: 2 }); geo.rotateX(-H); mesh(b, geo, metal(0xc4ccd5, { roughness: 0.2 }));
    const arm = grp(b); tube(arm, [[-0.35, 0.03, k * 0.07], [-0.75, 0.03, k * 0.02], [-1.05, 0.03, -k * 0.1 + k * 0.26]], 0.115, paint(COL.orange));
    const t = torus(arm, 0.4, 0.115, paint(COL.orange), -1.42, 0.03, k * 0.3); t.rotation.x = H; t.scale.set(1.25, 0.95, 1);
  }
  cyl(g, 0.09, 0.09, 0.2, metal(0x77828f), 0, 0.03, 0); return at;
}
export function pencil(p, x, y, z, len = 2.4, r = 0.17, color = COL.yellow) { const g = grp(p, x, y, z); g.rotation.x = -H; cyl(g, r, r, len, paint(color), 0, 0, 0, 48); cyl(g, r, 0.05, 0.36, matte(0xecc894), 0, -len / 2 - 0.18, 0, 48).rotation.x = 0; cyl(g, 0.05, 0.005, 0.1, matte(0x2b2f36), 0, -len / 2 - 0.41, 0, 24); return g; }
// 자석 클립 통
export function clipJar(p, x = 0, z = 0) {
  const g = grp(p, x, 0, z), cs = [0xb4bec9, 0xd35a50, 0x3f78d2, 0xe2b23c, 0x3aa277];
  for (let i = 0; i < 44; i++) { const a = i * 2.4, r = 0.12 + 0.56 * ((i * 7 % 10) / 10); clip(g, Math.cos(a) * r, 0.24 + 0.015 * i, Math.sin(a) * r, { s: 0.62, color: cs[i % 5], rot: [-H + 0.22 * Math.sin(i), 0.18 * Math.cos(i * 2), a] }); }
  lathe(g, [[0, 0.02], [0.98, 0.02], [1.04, 0.08], [1.1, 1.7], [1.06, 1.7]], glass(0xbfe3d4, 0.3)); lathe(g, [[0, 0], [1.0, 0], [1.05, 0.06], [1.05, 0.16], [0, 0.16]], paint(COL.green));
  lathe(g, [[0.5, 1.7], [1.1, 1.7], [1.16, 1.75], [1.16, 1.95], [1.08, 2.04], [0.6, 1.96], [0.5, 1.9], [0.5, 1.7]], paint(COL.dark));
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.2, t = grp(g, Math.cos(a) * 0.62, 2.32, Math.sin(a) * 0.62); t.rotation.y = -a; clip(t, 0, 0, 0, { s: 0.74, color: cs[i % 5], rot: [0, 0.4, -0.35 + 0.22 * Math.sin(i * 3)] }); }
  return { rim: [0.95, 2.0, 0.4] };
}
