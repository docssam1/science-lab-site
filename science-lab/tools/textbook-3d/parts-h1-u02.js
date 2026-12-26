// 고1 통합과학1 2단원 「물질과 규칙성」 부품: 규산염 사면체, DNA·RNA, 분자, 결정, 별 단면, 행성, 성운, 전도성 장치.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball } from './parts-water.js';
import { miniBulb, lead, electrode, lump } from './parts-m21-u04.js';
import * as U from './parts-m22-u04.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, hypot, exp, max, min, pow, abs, atan2, log, floor } = Math;
const { art, canvas, field, bgStars, turb, ridged, rgb } = U;
export const V = a => new THREE.Vector3(...a);
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const stick = (p, a, b, r, m) => { const A = V(a), B = V(b), d = B.clone().sub(A), o = cyl(p, r, r, d.length(), m, 0, 0, 0, 24); o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o; };
export const sph = (p, pos, r, m, seg = 48) => mesh(p, new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), m, ...pos);
const gloss = c => paint(c, { roughness: 0.22, clearcoat: 0.9 });

// ── 규산염 사면체 (모서리 길이 1. 밑면 y=0, 꼭대기 y=TH) ──
export const TH = sqrt(2 / 3), RT = sqrt(3) / 2;
export const OXY = 0xd93a2f, SIL = 0xc9a86a;
export function silicate(p, tets, { ro = 0.15, rs = 0.11, opacity = 0.5, bonds = false, edge = 0.014 } = {}) {
  const face = new THREE.MeshPhysicalMaterial({ color: 0x63b7c9, roughness: 0.2, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1, flatShading: true });
  const em = paint(0x2b6f80), om = gloss(OXY), sm = metal(SIL, { roughness: 0.35, metalness: 0.55 }), seen = new Map(), edges = new Set();
  const key = v => v.map(x => Math.round(x * 100)).join(',');
  for (const t of tets) {
    const c = [0, 1, 2].map(k => (t[0][k] + t[1][k] + t[2][k] + t[3][k]) / 4);
    for (const q of t) { const k = key(q); if (!seen.has(k)) { seen.set(k, { p: q, n: 0 }); sph(p, q, ro, om, 32); } seen.get(k).n++; if (bonds) stick(p, c, q, ro * 0.3, paint(0xd8d2c4)); }
    for (const [i, j] of [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]) { const k = [key(t[i]), key(t[j])].sort().join('|'); if (!edges.has(k)) { edges.add(k); stick(p, t[i], t[j], edge, em); } }
    sph(p, c, rs, sm, 24);
    const pos = []; for (const [i, j, k] of [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]]) pos.push(...t[i], ...t[j], ...t[k]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); const m = mesh(p, g, face); m.userData.noShadow = true; m.renderOrder = 4;
  }
  return { shared: [...seen.values()].filter(v => v.n > 1).map(v => v.p), all: [...seen.values()] };
}
// 카고메 그물의 한 줄. row를 여러 개 겹치면 이중 사슬·판 구조가 된다.
export const chainRow = (m, n0, n1, x0 = 0, z0 = 0) => N(n1 - n0, i => { const n = n0 + i, z = z0 + m * 2 * RT, s = ((n + m) % 2 + 2) % 2 ? -1 : 1, x = x0 + n; return [[x, 0, z], [x + 1, 0, z], [x + 0.5, 0, z + s * RT], [x + 0.5, TH, z + s * RT / 3]]; });
export function tetraAt(x, y, z, turn = 0, up = 1) {
  const r = 1 / sqrt(3), v = N(3, i => { const a = turn + i * 2 * PI / 3; return [x + r * sin(a), y - up * TH / 4, z + r * cos(a)]; });
  return [...v, [x, y + up * TH * 3 / 4, z]];
}
// 망상: 규소를 다이아몬드 자리에 두고 결합 가운데에 산소. 네 꼭짓점을 모두 나눈다.
export function framework() {
  const d = 2 * sqrt(3 / 8), a = d * 4 / sqrt(3), A = [], out = [];
  for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) for (let k = 0; k <= 2; k++) if ((i + j + k) % 2 === 0) A.push([i / 2, j / 2, k / 2, 1]);
  for (const q of [[1, 1, 1], [3, 3, 1], [3, 1, 3], [1, 3, 3]]) A.push([q[0] / 4, q[1] / 4, q[2] / 4, -1]);
  for (const [x, y, z, s] of A) { const c = [(x - 0.5) * a, (y - 0.5) * a, (z - 0.5) * a]; out.push([[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(u => c.map((v, k) => v + s * u[k] * a / 8))); }
  return { tets: out, a };
}

// ── DNA·RNA ── 오른쪽으로 감김: 위로 갈수록 (x, z) = (sin θ, cos θ)의 θ가 커진다. 한 바퀴 10쌍.
export const BASE = { A: 0xd9443a, T: 0xf2c12e, G: 0x3d9b52, C: 0x2f6fd0, U: 0x8a4fc0 };
export const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
const helixPt = (th, y, r) => [r * sin(th), y, r * cos(th)];
export const GROOVE = PI * 0.7;
export function backbone(p, th0, y0, n, rise, r, color, k = 8) {
  const pts = N(n * k + 1, i => { const t = i / k; return helixPt(th0 + t * PI / 5, y0 + t * rise, r); });
  tube(p, pts, r * 0.085, paint(color, { roughness: 0.35 }), { n: n * k * 3 });
  for (const e of [pts[0], pts[pts.length - 1]]) sph(p, e, r * 0.085, paint(color), 20);
}
function half(p, a, b, base) { const long = base === 'A' || base === 'G'; stick(p, a, b, long ? 0.105 : 0.105, gloss(BASE[base])); sph(p, b, 0.105, gloss(BASE[base]), 20); }
export function dna(p, seq, { r = 1.25, rise = 0.42, y0 = 0.3 } = {}) {
  const c1 = 0xd9d3c3, c2 = 0x9aa6b6, at = [];
  backbone(p, 0, y0, seq.length - 1, rise, r, c1); backbone(p, GROOVE, y0, seq.length - 1, rise, r, c2);
  [...seq].forEach((b, i) => {
    const th = i * PI / 5, y = y0 + i * rise, A = helixPt(th, y, r), B = helixPt(th + GROOVE, y, r), f = b === 'A' || b === 'G' ? 0.56 : 0.44, M = A.map((v, k) => v + (B[k] - v) * f);
    half(p, A, M, b); half(p, B, M, PAIR[b]);
    for (const [q, col] of [[A, c1], [B, c2]]) { sph(p, q, r * 0.13, paint(col, { roughness: 0.3 }), 24); }
    at.push({ b, a: A, m: M, z: B, f });
  });
  return at;
}
export function rna(p, seq, { r = 0.95, rise = 0.42, y0 = 0.3 } = {}) {
  const at = []; backbone(p, 0, y0, seq.length - 1, rise, r, 0xd9d3c3);
  [...seq].forEach((b, i) => { const th = i * PI / 5, y = y0 + i * rise, A = helixPt(th, y, r), M = helixPt(th + 0.16, y, r * 0.12); half(p, A, M, b); sph(p, A, r * 0.16, paint(0xd9d3c3), 24); at.push({ b, a: A, m: M }); });
  return at;
}
export function slab(p, pts2, t, m, x, y, z) {
  const s = new THREE.Shape(); pts2.forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4 }); g.translate(0, 0, -t / 2); return mesh(p, g, m, x, y, z);
}
export const ngon = (n, r, a0 = H) => N(n, i => [r * cos(a0 + i * 2 * PI / n), r * sin(a0 + i * 2 * PI / n)]);

// ── 별 내부 단면: 앞 오른쪽 90°를 도려낸 공. layers = [[바깥 반지름, 색], …] 바깥부터 ──
export const LAYER = { H: '#f7e488', He: '#f3a548', C: '#dd5540', Ne: '#b5458c', Si: '#7654b4', Fe: '#8d949e' };
export function starCut(p, layers, { y = 0, glow = 0.32 } = {}) {
  const g = grp(p, 0, y, 0), R = layers[0][0], S = 1400, k = S / (2 * R);
  const q = canvas(S, S, c => {
    c.translate(S / 2, S / 2);
    layers.forEach(([r, col], i) => { c.fillStyle = col; c.beginPath(); c.arc(0, 0, r * k, 0, 2 * PI); c.fill(); });
    for (let i = 0; i < 9000; i++) { const a = seed(i) * 6.283, d = sqrt(seed(i + 9000)) * R * k, w = 2 + 7 * seed(i + 7); c.fillStyle = seed(i + 3) > 0.5 ? 'rgba(255,255,255,.07)' : 'rgba(90,30,20,.055)'; c.beginPath(); c.arc(d * cos(a), d * sin(a), w, 0, 2 * PI); c.fill(); }
    layers.forEach(([r], i) => { if (!i) return; c.strokeStyle = 'rgba(70,30,30,.55)'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, r * k, 0, 2 * PI); c.stroke(); });
    const core = c.createRadialGradient(0, 0, 0, 0, 0, layers[layers.length - 1][0] * k * 1.5); core.addColorStop(0, `rgba(255,255,230,${glow})`); core.addColorStop(1, 'rgba(255,255,230,0)'); c.fillStyle = core; c.beginPath(); c.arc(0, 0, layers[layers.length - 1][0] * k * 1.5, 0, 2 * PI); c.fill();
  });
  const tex = new THREE.CanvasTexture(q); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const fm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.28, side: THREE.DoubleSide });
  const base = new THREE.Color(layers[0][1]), surf = canvas(1024, 512, c => { const im = c.createImageData(1024, 512); for (let j = 0; j < 512; j++) for (let i = 0; i < 1024; i++) { const u = i / 1024 * 2 * PI, v = (j / 512 - 0.5) * PI, x = cos(v) * cos(u), yy = sin(v), z = cos(v) * sin(u), n = turb(x * 9 + z * 3 + 7, yy * 9 - z * 6, 5) - 0.5, m = turb(x * 3 - z + 2, yy * 3 + z * 2 + 9, 4) - 0.5, o = (j * 1024 + i) * 4, f = 0.9 + 0.5 * n + 0.22 * m; const col = [parseInt(layers[0][1].slice(1, 3), 16), parseInt(layers[0][1].slice(3, 5), 16), parseInt(layers[0][1].slice(5, 7), 16)]; im.data[o] = min(255, col[0] * f); im.data[o + 1] = min(255, col[1] * f * (0.97 + 0.1 * n)); im.data[o + 2] = min(255, col[2] * f * (0.9 + 0.3 * n)); im.data[o + 3] = 255; } c.putImageData(im, 0, 0); });
  const st = new THREE.CanvasTexture(surf); st.colorSpace = THREE.SRGBColorSpace; st.wrapS = THREE.RepeatWrapping;
  const sm = new THREE.MeshStandardMaterial({ map: st, roughness: 0.65, emissive: 0xffffff, emissiveMap: st, emissiveIntensity: 0.22 });
  mesh(g, new THREE.SphereGeometry(R, 160, 100, H + H, PI * 2 - H), sm);
  const fa = mesh(g, new THREE.CircleGeometry(R, 128, -H, PI), fm); fa.rotation.y = -H;
  const fb = mesh(g, new THREE.CircleGeometry(R, 128, -H, PI), fm); fb.rotation.y = 0;
  g.traverse(o => { o.userData.noShadow = true; });
  return g;
}

// ── 행성 겉면 ──
const hx = c => [c >> 16 & 255, c >> 8 & 255, c & 255];
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * max(0, min(1, t)));
export function globe(p, x, y, z, r, kind, { emissive = 0.06, tilt = 0.1, turn = 0 } = {}) {
  const W = 1024, Hh = 512, q = canvas(W, Hh, c => {
    const im = c.createImageData(W, Hh);
    for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
      const u = i / W * 2 * PI, v = (0.5 - j / Hh) * PI, X = cos(v) * cos(u), Y = sin(v), Z = cos(v) * sin(u);
      const n = (k, o = 0) => turb(X * k + Z * k * 0.37 + o, Y * k - Z * k * 0.81 + o * 2.3, 6), lat = v / H; let col;
      if (kind === 'mercury') { const a = n(4), b = ridged(X * 9 + Z * 4, Y * 9 - Z * 7, 5); col = mixc(hx(0x6f6a66), hx(0xbdb4aa), (a - 0.35) * 2.4); col = col.map(k => k * (0.78 + 0.34 * b)); }
      else if (kind === 'venus') { const a = turb(X * 2 + Z + 4 * n(2), Y * 7 + 2 * n(3, 5), 6); col = mixc(hx(0xd9a85c), hx(0xf6e3b0), (a - 0.35) * 2.6); }
      else if (kind === 'earth') { const a = n(2.1, 3), cl2 = turb(X * 3 + Z * 2 + 3 * n(2.4, 8), Y * 6 - Z * 2, 6); col = a > 0.53 ? mixc(hx(0x3f7a3c), hx(0xb59a62), (n(5) - 0.42) * 4) : mixc(hx(0x123f7a), hx(0x2a74b4), (a - 0.4) * 6); if (abs(lat) > 0.8 + 0.1 * (n(6) - 0.5)) col = hx(0xf2f5f7); col = mixc(col, hx(0xffffff), (cl2 - 0.52) * 4.2); }
      else if (kind === 'mars') { const a = n(2.6, 1), b = n(8, 4); col = mixc(hx(0xc8663a), hx(0x8a4329), (a - 0.46) * 4); col = col.map(k => k * (0.82 + 0.36 * b)); if (lat > 0.84) col = hx(0xf4efe8); }
      else if (kind === 'jupiter' || kind === 'saturn') { const w = (n(3) - 0.5) * 0.13 + (turb(X * 9 + Z * 5, Y * 30, 5) - 0.5) * 0.035, l = lat + w; const bands = kind === 'jupiter' ? [[-1, 0x8d7b6c], [-0.66, 0xb9a48d], [-0.5, 0xe8ddc8], [-0.36, 0xb0714a], [-0.2, 0xf1e8d4], [-0.07, 0xdcc3a0], [0.07, 0xf1e8d4], [0.2, 0xa9643f], [0.36, 0xeadcc2], [0.5, 0xbd9a7a], [0.66, 0x9a887a]] : [[-1, 0x8f8a74], [-0.7, 0xbfae84], [-0.45, 0xe2cf9b], [-0.25, 0xc9ac74], [-0.1, 0xeeddab], [0.12, 0xd8bd84], [0.3, 0xecd9a4], [0.55, 0xc7b186], [0.75, 0xa29877]]; let k = 0; while (k < bands.length - 1 && l > bands[k + 1][0]) k++; col = hx(bands[k][1]); if (k < bands.length - 1) col = mixc(col, hx(bands[k + 1][1]), (l - bands[k + 1][0]) / 0.05 + 1); col = col.map(t => t * (0.9 + 0.2 * turb(X * 6 + Z * 3 + 4 * w, l * 26, 4))); if (kind === 'jupiter') { const du = atan2(sin(u - 1.9), cos(u - 1.9)), e = hypot(du / 0.3, (lat + 0.25) / 0.105); if (e < 1.25) col = mixc(col, mixc(hx(0xb4482c), hx(0xd98a63), e), (1.25 - e) * 4); } }
      else if (kind === 'uranus') col = mixc(hx(0x9fdadb), hx(0xc4ecea), lat * 0.5 + 0.5 + (n(2) - 0.5) * 0.4);
      else { const a = turb(X * 1.5 + Z, Y * 9 + n(3), 5); col = mixc(hx(0x2b55b4), hx(0x5b8fdc), (a - 0.4) * 2.2); const du = atan2(sin(u - 2.1), cos(u - 2.1)), e = hypot(du / 0.28, (lat + 0.24) / 0.09); if (e < 1) col = mixc(col, hx(0x1c336e), (1 - e) * 2.5); col = mixc(col, hx(0xe8f2ff), (turb(X * 3 + Z, Y * 24, 4) - 0.64) * 5); }
      const o = (j * W + i) * 4; im.data[o] = col[0]; im.data[o + 1] = col[1]; im.data[o + 2] = col[2]; im.data[o + 3] = 255;
    }
    c.putImageData(im, 0, 0);
  });
  const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const g = grp(p, x, y, z); g.rotation.set(0.12, 0, tilt);
  const m = mesh(g, new THREE.SphereGeometry(r, 96, 64), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: emissive })); m.rotation.y = turn; m.userData.noShadow = true;
  return g;
}
export function ringsOf(g, r, kind) {
  const S = 1024, q = canvas(S, S, c => { c.translate(S / 2, S / 2); const outer = kind === 'saturn' ? 2.32 : 2.0, k = S / 2 / outer; const bands = kind === 'saturn' ? [[1.24, 1.52, 'rgba(150,135,110,.45)'], [1.53, 1.95, 'rgba(232,214,170,.96)'], [1.95, 2.02, 'rgba(40,30,20,.12)'], [2.02, 2.2, 'rgba(214,196,156,.85)'], [2.21, 2.23, 'rgba(0,0,0,0)'], [2.23, 2.29, 'rgba(206,190,154,.7)']] : [[1.55, 1.6, 'rgba(190,210,215,.7)'], [1.72, 1.76, 'rgba(190,210,215,.65)'], [1.88, 1.99, 'rgba(215,232,236,.95)']]; for (const [a, b, col] of bands) for (let d = a * k; d < b * k; d += 1.5) { c.strokeStyle = col; c.globalAlpha = 0.72 + 0.28 * seed(d * 7.3); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, d, 0, 2 * PI); c.stroke(); } });
  const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const outer = kind === 'saturn' ? 2.32 : 2.0;
  const m = mesh(g, new THREE.PlaneGeometry(r * outer * 2, r * outer * 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, color: 0xe6e6e6 })); m.userData.noShadow = true; m.rotation.x = -H; return m;
}

// ── 성운·원반 그림 ──
export function nebula(F, cx, cy, R, { k = 1, sq = 1, core = 0, sd = 0 } = {}) {
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / R * sq, wx = x + (turb(x * 2 + 3 + sd, y * 2, 5) - 0.5) * 0.9, wy = y + (turb(x * 2, y * 2 + 9 + sd, 5) - 0.5) * 0.9;
    const d = hypot(wx, wy * 1.1); if (d > 1.3) return null;
    const c = turb(wx * 3 + 7 + sd, wy * 3 + 2, 7), fil = pow(ridged(wx * 4.2 + 1 + sd, wy * 4.2 + 4, 6), 4), body = max(0, 1 - pow(d / 1.15, 2)) * (0.15 + 1.5 * pow(c, 2.1));
    const dust = max(0, min(1, (turb(wx * 3.4 + 31 + sd, wy * 3.4 + 13, 6) - 0.5) * 7)), dk = 1 - 0.78 * dust, I = (body * 0.8 + fil * body * 0.8) * k, hot = core * exp(-((d / 0.3) ** 2));
    return [r0 + (I * 0.92 + hot) * dk, g0 + (I * 0.27 + fil * body * 0.12 * k + hot * 0.55) * dk, b0 + (I * 0.3 + hot * 0.3) * dk];
  });
}
export function diskPaint(F, cx, cy, R, { squash = 0.36, k = 1, gaps = [], star = 1, sd = 0 } = {}) {
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / (R * squash), r = hypot(x, y); if (r > 1.25) return null;
    const th = atan2(y, x), sw = th - 2.6 * log(r + 0.08), a = turb(cos(sw) * 2.2 + r * 7 + sd, sin(sw) * 2.2 + r * 3, 6), fine = turb(r * 26 + sd, sw * 1.6, 5);
    let I = max(0, 1 - pow(r / 1.1, 3)) * (0.25 + 1.5 * pow(a, 1.8)) * (0.6 + 0.8 * fine) * (0.35 + 0.9 * exp(-r * 1.6)) * k;
    for (const [gr, gw] of gaps) I *= 1 - 0.82 * exp(-(((r - gr) / gw) ** 2));
    const hot = exp(-r / 0.22);
    return [r0 + I * (0.95 + hot * 0.5), g0 + I * (0.45 + hot * 0.6), b0 + I * (0.24 + hot * 0.35)];
  });
  if (star) { const u = R / 420; F.star(cx, cy, [1, 0.82, 0.5], 1.9 * star, 17 * u, { halo: 0.3, white: 0.7, spike: Math.round(60 * u) }); }
}
export function shellPaint(F, cx, cy, R) {
  F.each((i, j, r0, g0, b0) => {
    const x = (i - cx) / R, y = (j - cy) / R, th = atan2(y, x), r = hypot(x, y) * (1 + (turb(cos(th) * 2 + 5, sin(th) * 2 + 1, 5) - 0.5) * 0.42); if (r > 1.5) return null;
    const ray = pow(turb(cos(th) * 13 + 3, sin(th) * 13 + r * 1.4, 6), 3) * 3.2, fil = pow(ridged(x * 6 + turb(x * 3, y * 3, 4) * 2, y * 6 + 4, 6), 5);
    const sh = exp(-(((r - 0.8) / 0.13) ** 2)), sh2 = exp(-(((r - 0.55) / 0.17) ** 2)), inner = exp(-((r / 0.3) ** 2));
    const out = sh * (0.3 + ray + 2.2 * fil), mid = sh2 * (0.15 + 1.6 * fil + 0.5 * ray);
    return [r0 + out * 0.95 + mid * 0.5 + inner * 0.55, g0 + out * 0.36 + mid * 0.66 + inner * 0.5 + fil * sh * 0.5, b0 + out * 0.22 + mid * 0.82 + inner * 0.75];
  });
  const u = R / 420; F.star(cx, cy, [0.75, 0.85, 1], 2.2, 13 * u, { halo: 0.4, white: 0.85, spike: Math.round(150 * u) });
  for (let i = 0; i < 240; i++) { const a = seed(i + 4) * 6.283, d = R * (0.75 + 0.42 * seed(i + 44)); F.star(cx + d * cos(a), cy + d * sin(a), [1, 0.7, 0.45], 0.25 + 0.5 * seed(i), (1 + 2 * seed(i + 9) ** 3) * u, { halo: 0.06 }); }
}

// ── 전도성 실험 장치: 전지 끼우개 → 꼬마전구 → 전극 두 개 → 시료. 켜짐/꺼짐 ──
export function battery(p, x, z) {
  const g = grp(p, x, 0, z); box(g, 1.8, 0.14, 1.36, matte(0x2a3038), 0, 0.07, 0, 0.04);
  for (const k of [-1, 1]) box(g, 0.1, 0.5, 1.36, matte(0x2a3038), k * 0.85, 0.36, 0, 0.03);
  for (const [dz, s] of [[-0.32, 1], [0.32, -1]]) { const c = grp(g, 0, 0.42, dz); c.rotation.z = -H * s; cyl(c, 0.27, 0.27, 1.2, paint(0x2f7f5a), 0, -0.1, 0, 48); cyl(c, 0.272, 0.272, 0.36, metal(0xd9b25a, { roughness: 0.3 }), 0, 0.5, 0, 48); cyl(c, 0.1, 0.1, 0.1, metal(0xc9d0d6), 0, 0.72, 0, 24); box(g, 0.05, 0.3, 0.3, metal(0xaab3bd), -0.78 * s, 0.42, dz, 0.01); }
  return { out: [x - 0.92, 0.4, z], into: [x + 0.92, 0.4, z] };
}
export function probes(p, x, z, y) {
  box(p, 1.5, 0.22, 0.42, matte(0x3c4550), x, y + 1.02, z, 0.06);
  for (const k of [-1, 1]) { cyl(p, 0.07, 0.07, 0.9, metal(0xc4ccd4, { roughness: 0.25 }), x + k * 0.45, y + 0.46, z, 24); cyl(p, 0.11, 0.11, 0.18, metal(0xd9b25a), x + k * 0.45, y + 1.2, z, 24); }
  return { a: [x - 0.45, y + 1.3, z], b: [x + 0.45, y + 1.3, z] };
}
export function condRig(p, on, sample) {
  box(p, 8.4, 0.2, 4.6, matte(0xd9a766, { roughness: 0.6 }), 0, -0.1, 0, 0.08);
  const bat = battery(p, -2.7, 0.5);
  miniBulb(p, -0.4, 0, -0.9, on);
  const top = sample(grp(p, 2.1, 0, 0.45));
  const pr = probes(p, 2.1, 0.45, top);
  lead(p, [bat.into, [-1.5, 0.1, 0.4], [-1.0, 0.09, -0.5], [-0.72, 0.14, -0.9]], 0xc9372f);
  lead(p, [[-0.08, 0.14, -0.9], [0.7, 0.09, -1.2], [1.3, 0.9, -0.5], pr.a], 0xc9372f);
  lead(p, [pr.b, [3.4, 1.0, -0.2], [3.3, 0.09, -1.6], [0, 0.09, -1.9], [-3.9, 0.09, -1.3], [-4.0, 0.09, 0.3], bat.out], 0x23282e);
  return { bulb: [-0.4, 1.3, -0.9], battery: [-2.7, 0.75, 0.5], electrode: [2.55, top + 1.0, 0.45], sample: [2.1, 0.22, 1.25] };
}

// ── 비늘 있는 금속 토막 ──
export const metalLump = (p, x, y, z, a, b, c, color, k = 3, o = {}) => lump(p, x, y, z, a, b, c, metal(color, { roughness: 0.45, metalness: 0.75, ...o }), { k, rough: 0.14 });
export const flask = (p, x, z, { gas = null, gasOp = 0.3, s = 1 } = {}) => {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  if (gas !== null) { const m = lathe(g, [[0, 0.1], [0.86, 0.12], [0.98, 0.3], [0.94, 0.9], [0.7, 1.45], [0.36, 1.85], [0.27, 2.1], [0.27, 2.55], [0, 2.56]], new THREE.MeshPhysicalMaterial({ color: gas, roughness: 0.5, transparent: true, opacity: gasOp, depthWrite: false }), 0, 0, 0); m.userData.noShadow = true; m.renderOrder = 2; }
  const v = lathe(g, [[0.001, 0.03], [0.82, 0.03], [1.02, 0.14], [1.08, 0.34], [1.02, 0.95], [0.76, 1.55], [0.4, 1.95], [0.33, 2.15], [0.33, 2.66], [0.4, 2.72]], glass(0xcfe6f0, 0.2), 0, 0, 0); v.userData.noShadow = true; v.renderOrder = 6;
  torus(g, 0.39, 0.045, glass(0x9fc4d6, 0.8), 0, 2.72, 0).rotation.x = H;
  lathe(g, [[0.001, 2.45], [0.27, 2.45], [0.33, 2.72], [0.42, 2.74], [0.45, 2.98], [0.3, 3.08], [0.001, 3.1]], matte(0x3a3f47, { roughness: 0.55 }), 0, 0, 0);
  return g;
};

// 칼로 자른 금속 토막: 겉은 흐린 산화막, 자른 면은 평평한 은빛.
export function cutMetal(p, x, y, z, s, turn, side = 1) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s); if (side < 0) g.scale.x = -s;
  const geo = new THREE.IcosahedronGeometry(1, 5), q = geo.attributes.position, v = new THREE.Vector3(), cut = 0.42, pts = [];
  for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i).normalize(); const n = sin(v.x * 7 + 2) * sin(v.y * 8 + 1) * sin(v.z * 6 + 3), r = 1 + 0.13 * n + 0.04 * sin(v.x * 17 + v.z * 13) * sin(v.y * 15); v.multiplyScalar(r); if (v.x > cut) v.x = cut; q.setXYZ(i, v.x * 1.05, v.y * 0.66, v.z * 0.8); }
  const a = [], b = [], src = geo.index ? geo.toNonIndexed().attributes.position : q;
  for (let i = 0; i < src.count; i += 3) { const tri = [0, 1, 2].map(k => [src.getX(i + k), src.getY(i + k), src.getZ(i + k)]), flat = tri.every(t => t[0] > cut * 1.05 - 0.005); (flat ? b : a).push(...tri.flat()); }
  const make = (arr, m) => { const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); G.computeVertexNormals(); const o = mesh(g, G, m, 0, 0.6, 0); return o; };
  make(a, metal(0x8c8f8a, { roughness: 0.72, metalness: 0.45, flatShading: true, side: THREE.DoubleSide }));
  make(b, metal(0xffffff, { roughness: 0.08, metalness: 0.85, side: THREE.DoubleSide, emissive: 0x8a9098 }));
  return g;
}
