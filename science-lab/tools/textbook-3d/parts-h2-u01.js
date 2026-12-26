// 고1 통합과학2 1단원: 지질 시대 풍경과 여는 그림.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import * as A from './parts-land.js';
import { seed, ball, cloud } from './parts-water.js';
import * as F from './parts-s51-u01.js';
import * as G from './parts-h1-u03-geo.js';
import * as B from './parts-h2-u01-life.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, exp, hypot, floor } = Math;
const { N, cl, ss, mix, fbm, noise } = A;
const C = c => new THREE.Color(c), V = a => new THREE.Vector3(...a);

export function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

export function seaSky(p, { ly, e, h, zb, wl, sky = ['#8cc2ea', '#dbeef7'], sea = ['#7cc6de', '#3f95bb', '#1d5f88'] }) {
  const at = 0.5 - ((wl - ly) * cos(e) - zb * sin(e)) / h;
  p.parent.background = tex(8, 1024, g => { const q = g.createLinearGradient(0, 0, 0, 1024); const s = max(0.001, min(0.99, at)); q.addColorStop(0, sky[0]); q.addColorStop(s, sky[1]); q.addColorStop(s + 0.001, sea[0]); q.addColorStop(s + (1 - s) * 0.45, sea[1]); q.addColorStop(1, sea[2]); g.fillStyle = q; g.fillRect(0, 0, 8, 1024); });
}

const flat = (c, o) => { const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }); m.userData.plain = true; return m; };

export function curtain(p, x0, x1, y0, y1, z, color, top, bottom, order = 4) {
  const t = tex(4, 256, g => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, `rgba(255,255,255,${top})`); q.addColorStop(1, `rgba(255,255,255,${bottom})`); g.fillStyle = q; g.fillRect(0, 0, 4, 256); });
  const m = flat(color, 1); m.map = t;
  const q = mesh(p, new THREE.PlaneGeometry(x1 - x0, y1 - y0), m, (x0 + x1) / 2, (y0 + y1) / 2, z); q.userData.noShadow = true; q.renderOrder = order; return q;
}

export function surface(p, x0, x1, z0, z1, y, { o = 0.42, color = 0xa9e0ef, seedN = 1, amp = 0.035, edge = true } = {}) {
  const t = tex(1024, 512, g => { g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 420; i++) { g.strokeStyle = `rgba(255,255,255,${0.5 + 0.5 * seed(i + seedN)})`; g.lineWidth = 2 + 4 * seed(i * 3); const x = seed(i * 7) * 1024, y2 = seed(i * 11) * 512, L = 20 + 60 * seed(i * 13); g.beginPath(); g.moveTo(x, y2); g.quadraticCurveTo(x + L / 2, y2 - 6, x + L, y2); g.stroke(); } });
  const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0, 160, 60); geo.rotateX(-H);
  const a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Z = a.getZ(i); a.setY(i, amp * (sin(X * 3.1 + Z * 2.3) + 0.6 * sin(X * 6.7 - Z * 4.1))); }
  const m = flat(color, o); m.map = t; const q = mesh(p, geo, m, (x0 + x1) / 2, y, (z0 + z1) / 2); q.userData.noShadow = true; q.renderOrder = 8;
  const foam = flat(0xf4fdff, 0.85);
  const pts = N(120, i => { const X = mix(x0, x1, i / 119); return [X, y + amp * (sin(X * 3.1 + z1 * 2.3) + 0.6 * sin(X * 6.7 - z1 * 4.1)), z1]; });
  if (edge) { const l = tube(p, pts, 0.02, foam, { n: 300 }); l.userData.noShadow = true; l.renderOrder = 9; }
  return q;
}

export function seabed(p, { w = 18, d = 11, z = 0, top = () => 0, c1 = 0xd9c189, c2 = 0xb99a66, c3 = 0x8f7a55, n = 260 } = {}) {
  const g = grp(p, 0, 0, z);
  const h = (x, zz) => top(x, zz + z) + 0.14 * fbm(x * 0.7, zz * 0.7) + 0.025 * sin((x * 3.2 + zz * 2.1) + 2 * fbm(x, zz));
  A.land(g, { w, d, n, h, base: -1.6, color: (x, zz) => { const k = fbm(x * 0.9 + 3, zz * 0.9); return C(c1).lerp(C(c2), cl(0.5 + 2.2 * k)).lerp(C(c3), 0.6 * ss(0.62, 0.74, noise(x * 3.1, zz * 3.1))).getHex(); } });
  return (x, zz) => h(x, zz - z);
}

export function pebbles(p, f, x0, x1, z0, z1, n, sd = 1, cols = [0xb9a98e, 0x9d8b6e, 0xd8cbb0, 0x7f7366]) {
  N(n, i => { const x = mix(x0, x1, seed(i * 1.7 + sd)), z = mix(z0, z1, seed(i * 3.3 + sd)), s = 0.03 + 0.07 * seed(i * 5 + sd) ** 2; A.pebble(p, x, f(x, z) + s * 0.3, z, s, cols[i % cols.length]); });
}

export function motes(p, x0, x1, y0, y1, z, n, sd = 4) {
  const list = N(n, i => [mix(x0, x1, seed(i + sd)), mix(y0, y1, seed(i * 3 + sd)), z + (seed(i * 5) - 0.5), 0.008 + 0.012 * seed(i * 7)]);
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), flat(0xeafaff, 0.55), n), o = new THREE.Object3D();
  list.forEach(([x, y, zz, s], i) => { o.position.set(x, y, zz); o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
  im.userData.noShadow = true; im.renderOrder = 6; p.add(im);
}

export function bubbleRow(p, x, y0, y1, z, n, sd = 1) {
  N(n, i => { const yy = mix(y0, y1, i / n + seed(i + sd) * 0.6 / n), r = 0.022 + 0.035 * seed(i * 3 + sd); const m = ball(p, x + 0.1 * sin(i * 2.1 + sd), yy, z, r, r, r, flat(0xe8f9ff, 0.45)); m.userData.noShadow = true; m.renderOrder = 7; ball(p, x + 0.1 * sin(i * 2.1 + sd) - r * 0.3, yy + r * 0.35, z + r, r * 0.3, r * 0.3, r * 0.2, flat(0xffffff, 0.95)).renderOrder = 7; });
}

export function mountain(p, x, z, hh, r, { c = 0x8f8a7a, top = null, snow = 9, sd = 1, y = 0, crater = 0, peaks = 2 } = {}) {
  const one = (px, pz, H0, R1, s0, cr) => {
    const geo = new THREE.CylinderGeometry(R1 * 0.03, R1, H0, 180, 80, false), a = geo.attributes.position, col = [], base = C(c);
    const prof = t => (1 - t) ** 1.18 * (1 + 0.28 * t * (1 - t));
    for (let i = 0; i < a.count; i++) { let X = a.getX(i), Y = a.getY(i), Z = a.getZ(i); const t = Math.min(1, Math.max(0, (Y + H0 / 2) / H0)), ang = Math.atan2(Z, X);
      const ridge = 1 - abs(2 * noise(ang * 3.3 + s0 * 7, t * 1.3) - 1);
      const k = 1 + 0.34 * fbm(ang * 2.4 + s0, t * 4) + 0.14 * fbm(ang * 9 + s0, t * 11) + 0.16 * (ridge - 0.5) * (1 - t) + 0.08 * fbm(ang * 21, t * 30 + s0);
      const top0 = 1 - cr, over = cr && t > top0 ? (t - top0) / cr : 0;
      const cut = over ? top0 - over * cr * 0.6 : t;
      const rr = max(R1 * (cr ? 0.015 : 0.002), over ? R1 * prof(top0) * k * (1 - 0.92 * over) : R1 * prof(t) * k);
      const R0 = hypot(X, Z) || 1e-6; X = X / R0 * rr; Z = Z / R0 * rr; Y = cut * H0 - H0 / 2 + 0.11 * H0 * fbm(ang * 3 + s0, t * 5) * (1 - t * 0.6) * min(1, t * 5) * min(1, (1 - t) * 10);
      a.setXYZ(i, X, Y, Z);
      const cc = base.clone(); if (top !== null) cc.lerp(C(top), ss(0.2, 0.7, t + 0.3 * fbm(ang * 5, t * 7 + s0))); cc.lerp(C(0xf4f7fb), ss(snow - 0.03, snow + 0.03, t + 0.05 * sin(ang * 9 + s0) + 0.14 * fbm(ang * 4, t * 5))); if (over) cc.multiplyScalar(0.6); cc.multiplyScalar(0.82 + 0.2 * noise(ang * 12, t * 16 + s0) + 0.18 * ridge); col.push(cc.r, cc.g, cc.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
    return mesh(p, geo, matte(0xffffff, { vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }), px, y + H0 / 2, pz);
  };
  if (peaks) { one(x - r * 0.52, z + 0.3, hh * 0.62, r * 0.66, sd + 1.7, 0); one(x + r * 0.6, z + 0.5, hh * 0.5, r * 0.62, sd + 3.1, 0); }
  return one(x, z, hh, r, sd, crater);
}

export function medusa(p, x, y, z, s, c = 0xe2b7a0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.x = 0.25; g.rotation.z = -0.12;
  const m = new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: 0.68, roughness: 0.3, side: THREE.DoubleSide, depthWrite: false, clearcoat: 0.6 });
  const bell = lathe(g, [[0.52, -0.05], [0.5, 0.06], [0.42, 0.2], [0.28, 0.3], [0.12, 0.35], [0, 0.36]], m, 0, 0, 0, 64); bell.userData.noShadow = true; bell.renderOrder = 5;
  N(4, i => { const a = i / 4 * T2 + 0.4; torus(g, 0.085, 0.022, matte(0xc07a70), 0.14 * cos(a), 0.22, 0.14 * sin(a)).rotation.x = H; });
  N(20, i => { const a = i / 20 * T2, L = 0.28 + 0.2 * seed(i); tube(g, [[0.5 * cos(a), -0.04, 0.5 * sin(a)], [0.54 * cos(a), -0.04 - L * 0.5, 0.54 * sin(a)], [0.47 * cos(a + 0.25), -0.04 - L, 0.47 * sin(a + 0.25)]], 0.009, m, { n: 16 }); });
  N(4, i => { const a = i / 4 * T2; B.taperTube(g, [[0.05 * cos(a), 0.05, 0.05 * sin(a)], [0.14 * cos(a), -0.25, 0.14 * sin(a)], [0.08 * cos(a + 0.6), -0.52, 0.08 * sin(a + 0.6)]], [0.05, 0.035, 0.008], 0xe8c2b0, { n: 18, m: 8, ripple: 0.3, rf: 14 }); });
  return g;
}

export function stromatolite(p, x, y, z, rx, hh, { sd = 1, top = 0x6f7a48 } = {}) {
  const g = grp(p, x, y, z);
  B.sheet(g, 150, 180, (t, u) => {
    const a = u * T2, cap = t > 0.55 ? sqrt(max(0, 1 - ((t - 0.55) / 0.45) ** 2)) : 1, r = rx * (0.74 + 0.3 * sin(PI * min(1, t * 0.95 + 0.08))) * cap;
    const k = 1 + 0.26 * fbm(cos(a) * 1.7 + sd, sin(a) * 1.7 + t * 2.4) + 0.12 * fbm(cos(a) * 6 + t * 5, sin(a) * 6 + sd) + 0.028 * sin(t * 62 + 3 * fbm(a * 2, sd));
    const yy = hh * (t < 0.55 ? t * 1.25 : 0.6875 + 0.3125 * sin((t - 0.55) / 0.45 * H)) + 0.05 * fbm(a * 7, t * 9) * (t > 0.6 ? 1 : 0);
    const band = 0.5 + 0.5 * sin(t * 62 + 3 * fbm(a * 2, sd));
    const col = C(0x8d7a5c).lerp(C(0xb6a077), band * 0.7).lerp(C(0x5e5440), 0.45 * ss(0.55, 0.75, noise(a * 7 + sd, t * 9))).lerp(C(top), ss(0.62, 0.86, t + 0.2 * fbm(a * 4, t * 6))).multiplyScalar(0.88 + 0.24 * noise(a * 26, t * 70));
    return [r * k * cos(a), yy, r * k * sin(a), col];
  }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 }));
  return g;
}

export function dickinsonia(p, x, y, z, s, { turn = 0, c = 0xd9936c } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const base = C(c);
  B.sheet(g, 200, 100, (t, u) => {
    const xx = (t - 0.5) * 2, v = (u - 0.5) * 2, w = sqrt(max(0, 1 - xx * xx)) * (0.66 + 0.05 * xx);
    const zz = v * w, q = xx - 0.34 * abs(v) ** 1.4 * (xx < 0 ? 0.4 : 1) - (v > 0 ? 0.035 : 0), rib = abs(sin(q * 26));
    const hh = 0.17 * sqrt(max(0, 1 - v * v)) * sqrt(max(0, 1 - xx * xx)) * (0.7 + 0.3 * rib) - 0.03 * exp(-((v / 0.04) ** 2));
    const col = base.clone().multiplyScalar(0.7 + 0.42 * rib ** 0.5 - 0.25 * exp(-((v / 0.04) ** 2)) + 0.12 * abs(v) ** 6);
    return [xx, max(0, hh) + 0.02, zz, col];
  }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.55 }));
  return g;
}

export function charnia(p, x, y, z, s, { lean = 0.15, turn = 0, c = 0xaa6e5e } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.rotation.z = lean; g.scale.setScalar(s);
  ball(g, 0, 0.03, 0, 0.22, 0.07, 0.22, matte(0x8f6252));
  B.taperTube(g, [[0, 0, 0], [0.02, 0.9, 0], [-0.04, 1.8, 0], [-0.12, 2.35, 0]], [0.07, 0.045, 0.03, 0.008], c, { n: 40 });
  N(15, i => { const t = 0.16 + i * 0.053; for (const k of [-1, 1]) {
    const tt = t + (k > 0 ? 0.026 : 0), yy = tt * 2.35, len = 0.62 * sin(PI * (0.16 + 0.8 * tt)) ** 0.8, x0 = -0.12 * tt * tt * tt;
    B.sheet(g, 20, 14, (a, b) => { const v = (b - 0.5) * 2, w = 0.095 * sin(PI * min(0.98, a * 0.9 + 0.05)) ** 0.6, ridge = abs(sin(a * PI * 6)); return [x0 + k * (a * len * 0.82), yy + a * len * 0.55 + v * w, 0.03 * (1 - v * v) * (0.5 + 0.5 * ridge) + 0.005 * i, C(c).multiplyScalar(0.72 + 0.35 * ridge + 0.15 * a)]; }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 })); } });
  return g;
}

export function spriggina(p, x, y, z, s, { turn = 0, c = 0xb0653f } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  N(22, i => { const t = i / 21, xx = -0.62 + t * 1.35, w = 0.3 * (1 - 0.72 * t) + 0.03, zz = 0.05 * sin(t * 3.4); for (const k of [-1, 1]) { const m = ball(g, xx + 0.03 * abs(k), 0.055, zz + k * w * 0.48, 0.045, 0.05 * (1 - 0.4 * t), w * 0.56, matte(i % 2 ? c : 0xc4794f)); m.rotation.y = k * 0.38; } });
  const sh = new THREE.Shape(); sh.moveTo(-0.62, -0.38); sh.quadraticCurveTo(-1.08, 0, -0.62, 0.38); sh.quadraticCurveTo(-0.74, 0.02, -0.62, -0.38);
  const m = mesh(g, new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }), matte(0x8f4c30), 0, 0.09, 0); m.rotation.x = H;
  return g;
}

export function kimberella(p, x, y, z, s, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  B.sheet(g, 60, 160, (t, u) => { const a = u * T2, r = t * (1 + 0.1 * sin(a * 24) * ss(0.72, 1, t)); const hh = t < 0.66 ? 0.26 * sqrt(1 - (t / 0.66) ** 2) + 0.07 : 0.07 * (1 - ss(0.66, 1, t)) + 0.02; const col = C(t < 0.66 ? 0x9c6a82 : 0xd4a7a0).multiplyScalar(0.85 + 0.25 * noise(a * 6, t * 9) - (abs(t - 0.66) < 0.025 ? 0.25 : 0)); return [0.62 * r * cos(a), hh, 0.4 * r * sin(a), col]; });
  N(18, i => { const a = seed(i) * T2, r = 0.45 * sqrt(seed(i + 4)); ball(g, 0.62 * r * cos(a), 0.26 * sqrt(max(0, 1 - (r / 0.66) ** 2)) + 0.07, 0.4 * r * sin(a), 0.03, 0.02, 0.03, matte(0xc798a8)); });
  return g;
}

const SKY = [[0, '#8fc3ea'], [0.45, '#c3e0f2'], [1, '#eef0e2']];

export function preSea(p, o) {
  const { ly, e, h } = o, wl = 3.35;
  seaSky(p, { ly, e, h, zb: -2.9, wl, sky: ['#b7c6d6', '#f1ddc0'], sea: ['#83c6c8', '#47949f', '#2a6b78'] });
  const f = seabed(p, { w: 18, d: 10, z: 0, c1: 0xd6bd8a, c2: 0xa98e66, c3: 0x77684e, top: () => 0 });
  const rg = grp(p, 0, 0, -4.6);
  A.land(rg, { w: 20, d: 3.4, n: 240, base: wl - 0.8, h: (x, z) => wl - 0.1 + 0.55 * ss(1.6, -1.2, z) + 0.55 * max(0, fbm(x * 0.55 + 4, z * 0.9)) + 0.22 * fbm(x * 2.1, z * 2.3), color: (x, z, y) => C(0x8c735c).lerp(C(0x6c5a4c), cl(0.5 + 2.4 * fbm(x * 1.6, z * 1.6))).lerp(C(0xa98c6a), 0.7 * ss(0.55, 0.72, noise(x * 0.9, z * 1.7))).getHex(), layers: [0x7a6450, 0x8a7058, 0x6a5646] });
  N(70, i => { const x = -5.5 + 11 * seed(i), z = -3.4 - 1.6 * seed(i + 2); A.boulder(p, x, wl - 0.08 + 0.28 * ss(-3.6, -5, z), z, 0.07 + 0.2 * seed(i + 7) ** 2, [0x7a675a, 0x8f7a66, 0x655950][i % 3], false); });
  mountain(rg, -3.1, -0.9, 1.6, 2.1, { y: wl - 0.5, c: 0x5f4b40, top: 0x7d5c48, sd: 3, crater: 0.16, peaks: 1 });
  mountain(rg, 2.4, -1.1, 0.9, 2.1, { y: wl - 0.15, c: 0x7a6a5c, sd: 8, peaks: 1 });
  for (let i = 0; i < 14; i++) cloud(p, -3.1 + 0.075 * i + 0.1 * sin(i * 2), 4.45 + 0.085 * i, -5.3 + 0.02 * i, 0.17 + 0.026 * i, 0.6 - 0.025 * i, 0x8d8a8a);
  curtain(p, -9, 9, -1, wl - 0.02, -3.0, 0x4f9aa6, 0.6, 0.4);
  stromatolite(p, -3.05, f(-3.05, -0.6) - 0.05, -0.6, 0.86, 1.55, { sd: 2 });
  stromatolite(p, -1.95, f(-1.95, 0.5) - 0.05, 0.5, 0.56, 0.95, { sd: 5 });
  stromatolite(p, -3.35, f(-3.35, 1.0) - 0.05, 1.0, 0.45, 0.62, { sd: 9 });
  stromatolite(p, 3.1, f(3.1, -1.8) - 0.05, -1.8, 0.74, 1.35, { sd: 11 });
  stromatolite(p, 3.95, f(3.95, -0.5) - 0.05, -0.5, 0.45, 0.7, { sd: 14 });
  stromatolite(p, -0.9, f(-0.9, -2.9) - 0.05, -2.9, 0.5, 0.85, { sd: 17 });
  stromatolite(p, 0.5, f(0.5, -3.4) - 0.05, -3.4, 0.6, 1.1, { sd: 23 });
  charnia(p, -0.65, f(-0.65, -0.9), -0.9, 1.0, { lean: 0.1, turn: 0.2 });
  charnia(p, 0.1, f(0.1, -1.6), -1.6, 0.72, { lean: -0.16, turn: -0.3, c: 0xa8805e });
  charnia(p, 2.25, f(2.25, -0.3), -0.3, 0.82, { lean: -0.08, turn: -0.2, c: 0xb08a62 });
  dickinsonia(p, 0.45, f(0.45, 1.1), 1.1, 0.92, { turn: 0.35 });
  dickinsonia(p, 2.9, f(2.9, 1.45), 1.45, 0.5, { turn: -0.7, c: 0xc98262 });
  spriggina(p, -0.95, f(-0.95, 1.75) + 0.02, 1.75, 0.75, { turn: -0.25 });
  kimberella(p, 1.9, f(1.9, 1.05), 1.05, 0.8, { turn: 0.5 });
  medusa(p, 1.15, 2.45, -0.6, 0.72);
  medusa(p, -1.6, 2.6, -1.8, 0.5, 0xd8c0d0);
  [[-4.1, -1.2], [-2.5, -2.2], [1.6, -2.6], [4.1, 0.9], [-0.1, 0.3]].forEach(([x, z], i) => N(5, k => B.weed(p, x + 0.13 * (k - 2), f(x, z), z + 0.06 * sin(k), 0.3 + 0.35 * seed(i * 7 + k), { c: [0x7f8f3c, 0x8a9a46, 0x6f7f34][k % 3], w: 0.045, turn: k, sway: 0.12 })));
  pebbles(p, f, -4.4, 4.4, -1.5, 2.6, 130, 3);
  motes(p, -4.4, 4.4, 0.4, wl - 0.3, 0.4, 130);
  bubbleRow(p, -2.5, 1.4, wl - 0.2, 0.2, 8, 3);
  surface(p, -9, 9, -2.95, 1.6, wl, { seedN: 5, color: 0x86c6cc, o: 0.66 });
  return { stromatolite: [-3.05, f(-3.05, -0.6) + 1.3, 0.3], dickinsonia: [0.45, f(0.45, 1.1) + 0.2, 1.1], charnia: [-0.65, 1.7, -0.9], spriggina: [-0.95, f(-0.95, 1.75) + 0.1, 1.75], kimberella: [1.9, f(1.9, 1.05) + 0.3, 1.05], jellyfish: [1.15, 2.6, -0.6] };
}

export function paleoSea(p, o) {
  const { ly, e, h } = o, wl = 3.15;
  seaSky(p, { ly, e, h, zb: -3.4, wl, sky: ['#8ec4e8', '#dcecef'], sea: ['#86c9dc', '#4799bd', '#27668a'] });
  const shore = (x, z) => ss(-2.9, -4.1, z) * (wl + 0.12 + 0.55 * ss(0.2, 4, x) + 0.25 * fbm(x * 0.8, z * 0.8));
  const f = seabed(p, { w: 20, d: 12, z: -1.5, c1: 0xd9c590, c2: 0xae9a6c, c3: 0x7d7356, top: (x, z) => z < -2.9 ? shore(x, z) : 0 });
  const lg = grp(p, 0, 0, -5.4);
  A.land(lg, { w: 20, d: 3.4, n: 240, base: wl - 0.6, h: (x, z) => wl + 0.2 + 0.62 * ss(0.2, 4, x) + 0.3 * fbm(x * 0.7, z * 0.9) + 0.25 * ss(1.4, -1.4, z), color: (x, z) => C(0x5e7c3a).lerp(C(0x86964a), cl(0.5 + 2 * fbm(x * 1.3, z * 1.3))).lerp(C(0x8a6e48), 0.7 * ss(0.3, 1.5, z)).getHex() });
  mountain(p, -3.2, -12, 6.0, 6.0, { c: 0x8aa0a0, top: 0x9fb0ae, sd: 2 });
  mountain(p, 4.4, -12, 5.4, 5.5, { c: 0x93a8a8, sd: 6 });
  const gy = (x, z) => wl + 0.25 + 0.62 * ss(0.2, 4, x) + 0.3 * fbm(x * 0.7, (z + 5.4) * 0.9);
  B.lepido(p, 3.2, gy(3.2, -5.1) - 0.2, -5.1, 0.66, { seedN: 2 });
  B.lepido(p, 1.35, gy(1.35, -6.0) - 0.2, -6.0, 0.6, { seedN: 5 });
  B.lepido(p, -3.3, gy(-3.3, -5.6) - 0.2, -5.6, 0.58, { seedN: 9 });
  F.treeFern(p, 2.3, gy(2.3, -4.7) - 0.1, -4.7, 0.62, 12);
  F.treeFern(p, -1.9, gy(-1.9, -4.9) - 0.1, -4.9, 0.52, 11);
  F.treeFern(p, -4.2, gy(-4.2, -4.6) - 0.1, -4.6, 0.6, 11);
  F.treeFern(p, 4.3, gy(4.3, -4.5) - 0.1, -4.5, 0.66, 12);
  [[0.3, -4.9], [0.7, -4.6], [3.75, -4.4], [-2.7, -4.5], [-0.8, -5.6], [-0.4, -5.2]].forEach(([x, z], i) => B.calamite(p, x, gy(x, z) - 0.12, z, 0.5 + 0.14 * seed(i), { seedN: i + 1 }));
  A.grass(p, [-7, 7, -5.6, -4.0], { n: 2400, size: 0.22, h: (x, z) => gy(x, z) - 0.12, cols: [0x6f9440, 0x80a64a, 0x5a7d34] });
  curtain(p, -9, 9, -1, wl - 0.02, -3.0, 0x4f9fc0, 0.55, 0.35);
  const bed = (x, z) => f(x, z);
  B.orthocone(p, 0.75, 2.2, -0.9, 0.82, { turn: 0.16, tilt: -0.08 });
  B.nautilus(p, -2.45, 2.2, -0.35, 0.56, { tilt: -0.08 });
  B.armorFish(p, 2.35, 1.35, 0.55, 0.92, { turn: 0.18, tilt: 0.06 });
  B.armorFish(p, -0.35, 1.45, -1.7, 0.6, { turn: PI - 0.25, c: 0x7f8a62 });
  B.crinoid(p, -3.75, bed(-3.75, 0), 0, 0.92, { h: 1.55, lean: 0.25 });
  B.crinoid(p, -3.25, bed(-3.25, -1.0), -1.0, 0.82, { h: 1.3, lean: -0.2, c: 0xb8763a, arm: 0xdc9c4c });
  B.crinoid(p, 3.9, bed(3.9, -1.2), -1.2, 0.9, { h: 1.6, lean: -0.3 });
  B.tabulate(p, 3.45, bed(3.45, -0.3) - 0.04, -0.3, 0.6, { sd: 3 });
  B.hornCoral(p, -2.6, bed(-2.6, 0.9) - 0.05, 0.9, 0.62, { turn: PI - 0.3 });
  B.hornCoral(p, -2.25, bed(-2.25, 0.75) - 0.05, 0.75, 0.5, { turn: 0.3, c: 0xb77c50, crown: 0xd98a7a });
  B.hornCoral(p, -2.95, bed(-2.95, 1.15) - 0.05, 1.15, 0.42, { turn: PI + 0.5 });
  B.hornCoral(p, 3.05, bed(3.05, 0.9) - 0.05, 0.9, 0.48, { turn: 0.3 });
  B.tabulate(p, 0.3, bed(0.3, -2.0) - 0.04, -2.0, 0.55, { sd: 8, c: 0xc98a78 });
  const tri = (x, z, s, turn, c, hi) => { const g = grp(p, x, bed(x, z) + 0.03 + 0.26 * s, z); g.rotation.set(0.58, turn, 0); g.scale.y = 1.2; F.trilo(g, s, { c, hi, rough: 0.4 }); };
  tri(-0.8, 1.15, 0.72, -1.95, 0x6a4a34, 0xb98a5e);
  tri(0.85, 1.75, 0.52, -0.9, 0x55463a, 0xa88c6a);
  tri(1.55, 0.2, 0.4, 2.2, 0x6a4a34, 0xb08a64);
  [[-1.6, 1.7], [-1.35, 1.9], [0.0, 0.3], [0.2, 0.15], [2.7, 1.55], [-3.6, 1.5]].forEach(([x, z], i) => B.brachiopod(p, x, bed(x, z), z, 0.34 + 0.08 * seed(i), { turn: seed(i + 3) * 2 - 1, c: [0xc9b496, 0xa68f74, 0xd8c8ac][i % 3] }));
  [[-4.2, 1.2], [4.2, 0.5], [1.9, -2.2], [-1.8, -2.4], [-4.3, -2.0]].forEach(([x, z], i) => N(4, k => B.weed(p, x + 0.18 * (k - 1.5), bed(x, z), z + 0.08 * sin(k * 2), 0.6 + 0.6 * seed(i * 5 + k), { c: [0x6f8f3a, 0x8a9440, 0x55783a][k % 3], w: 0.09, turn: k + i, sway: 0.22 })));
  pebbles(p, bed, -4.5, 4.5, -2.2, 2.7, 150, 7);
  motes(p, -4.5, 4.5, 0.4, wl - 0.25, 0.5, 120);
  bubbleRow(p, 0.0, 0.7, wl - 0.2, -0.4, 9, 5);
  surface(p, -9, 9, -3.4, 1.7, wl, { seedN: 2 });
  return { trilobite: [-0.8, bed(-0.8, 1.15) + 0.25, 1.15], fish: [2.35, 1.6, 0.55], nautiloid: [-2.45, 2.2, -0.1], orthocone: [0.75, 2.45, -0.9], coral: [-2.6, bed(-2.6, 0.9) + 0.65, 0.9], crinoid: [-3.6, bed(-3.75, 0) + 1.65, 0], fern: [2.3, gy(2.3, -4.7) + 1.3, -4.7], forest: [3.0, gy(3.15, -5.1) + 1.55, -5.1] };
}

export function mesoLand(p, o) {
  G.sky(p, [[0, '#86bce4'], [0.4, '#c6dfee'], [0.62, '#f2e2c4'], [1, '#e9d2ac']]);
  const wl = 1.2, edge = -1.0;
  const bank = (x, z) => ss(edge - 0.75, edge + 0.55, x + 0.16 * z);
  const landY = (x, z) => wl + 0.5 - 0.42 * ss(-1.2, 2.6, z) + 0.12 * fbm(x * 0.6, z * 0.6) + 0.3 * ss(-2, -6, z);
  const top = (x, z) => mix(-0.2 + 0.1 * fbm(x, z), landY(x, z), bank(x, z));
  const colr = (x, z, y) => y < wl - 0.05 ? C(0xcfb684).lerp(C(0x8f7a55), cl(0.4 + 2 * fbm(x * 1.4, z * 1.4))).getHex() : y < wl + 0.1 ? 0xd9c08c : C(0x7d9a48).lerp(C(0x9a9a52), cl(0.5 + 2.4 * fbm(x * 0.8, z * 0.8))).lerp(C(0xa98a5a), 0.75 * ss(0.58, 0.7, noise(x * 0.9 + 4, z * 0.9))).getHex();
  const part = (x0, x1, z0, z1) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, g = grp(p, cx, 0, cz); A.land(g, { w: x1 - x0, d: z1 - z0, n: Math.round((x1 - x0) * 24), base: -1.8, h: (x, z) => top(x + cx, z + cz), color: (x, z, y) => colr(x + cx, z + cz, y) }); };
  part(-10, -1.4, -9, 1.7);
  part(-1.4, 10, -9, 6.4);
  mountain(p, 3.2, -13, 3.6, 4.2, { c: 0x7a6a60, top: 0x8f7a6a, sd: 5, crater: 0.14 });
  mountain(p, -4.2, -13, 1.7, 2.8, { c: 0x8f9a86, sd: 9 });
  mountain(p, 7.4, -13, 2.6, 3.4, { c: 0x93967e, sd: 13 });
  for (let i = 0; i < 14; i++) cloud(p, 3.2 + 0.09 * i + 0.18 * sin(i * 2.4), 4.0 + 0.12 * i, -13 + 0.05 * i, 0.5 + 0.06 * i, 0.6 - 0.025 * i, 0x9a8f88);
  cloud(p, -2.9, 3.75, -12, 1.1, 0.95, 0xffffff);
  cloud(p, 0.1, 3.2, -12, 0.7, 0.95, 0xffffff);
  const gy = (x, z) => top(x, z) - 0.03;
  sauro(p, 2.05, gy(2.05, -3.4), -3.4, 0.72, PI - 0.22, 0x8a8a62);
  stegoAt(p, 2.75, gy(2.75, 0.2), 0.2, 0.7, PI + 0.28);
  F.raptor(p, 0.2, gy(0.2, 1.5), 1.5, 0.46, PI - 0.15, 0xa0743e);
  [[0.9, -6.4, 2.2], [1.7, -6.8, 1.7], [4.3, -5.4, 2.4], [5.1, -6.4, 2.0], [3.3, -7.0, 1.7], [0.1, -7.4, 1.4], [6.0, -5.0, 2.1]].forEach(([x, z, s]) => A.tree(p, x, gy(x, z), z, s, 1));
  B.ginkgo(p, 4.4, gy(4.4, -2.2), -2.2, 1.0, { seedN: 3 });
  B.cycad(p, 4.0, gy(4.0, 1.1), 1.1, 0.6, { h: 0.9, seedN: 2 });
  B.cycad(p, 0.0, gy(0.0, -2.2), -2.2, 0.62, { h: 1.2, seedN: 8 });
  [[1.4, 1.6], [2.3, 1.9], [3.2, 1.85], [0.2, -0.6], [4.6, -0.4], [1.2, -2.0], [0.9, 2.3], [3.9, 2.4]].forEach(([x, z], i) => N(6, k => { const q = grp(p, x + 0.05 * k, gy(x, z) + 0.02, z); q.rotation.y = k * T2 / 6 + i; F.frond(q, 0.42 + 0.12 * seed(i * 7 + k), { pairs: 10, pin: 4, lift: X => 0.9 * X - 1.0 * X * X, c: [0x4f8a35, 0x5e9640, 0x437a30][k % 3] }); }));
  A.grass(p, [-1.0, 6, -5.5, 4.4], { n: 4200, size: 0.13, h: gy, skip: (x, z) => bank(x, z) < 0.97 });
  N(30, i => { const x = -0.6 + 5.4 * seed(i), z = -4 + 8 * seed(i + 9); if (bank(x, z) > 0.9) A.boulder(p, x, gy(x, z) + 0.03, z, 0.04 + 0.1 * seed(i + 3), 0x9a8f7c); });
  N(10, i => A.boulder(p, edge - 0.05 + 0.3 * seed(i + 1) - 0.16 * (-4 + 0.6 * i), wl + 0.02, -4 + 0.6 * i, 0.08 + 0.1 * seed(i), 0x8f8070));
  F.ammoLive(p, -2.45, 0.62, 0.9, 0.56, 0.1);
  F.ammoLive(p, -3.9, 0.95, 0.2, 0.38, -0.12);
  F.ammoLive(p, -1.75, 0.3, 1.25, 0.26, 0.14);
  F.fish(p, -3.45, 0.3, 0.4, 0.22, { c: 0x4f7f9c });
  F.fish(p, -3.0, 0.42, 0.2, 0.18, { c: 0x4f7f9c });
  [[-4.3, 0.8], [-3.3, -0.8], [-2.3, -0.2], [-1.55, 0.2], [-4.6, -0.9]].forEach(([x, z], i) => N(3, k => B.weed(p, x + 0.12 * k, top(x, z) - 0.02, z, 0.35 + 0.4 * seed(i * 3 + k), { c: [0x6f8f3a, 0x8a9440][k % 2], w: 0.06, turn: k + i, sway: 0.15 })));
  pebbles(p, top, -4.8, -1.5, -1.5, 1.6, 90, 11);
  pterosaur(p, -1.6, 4.05, -3.5, 0.6, -0.25);
  pterosaur(p, -3.3, 4.6, -6.5, 0.42, 0.3);
  curtain(p, -10, -0.3, -1.2, wl - 0.01, -2.5, 0x3f8fb4, 0.95, 0.95, 3);
  { const wv = F.water(p, x => top(x, 1.7), wl, -10, -0.2, 4.2, { o: 0.18, color: 0x3fa0c8 }); wv.position.z = -0.4; wv.material.userData.plain = true; }
  surface(p, -10, 0.45, -2.5, 1.7, wl + 0.01, { seedN: 9, o: 0.17 });
  return { sauropod: [0.85, gy(2.05, -3.4) + 2.25, -3.3], stegosaurus: [2.75, gy(2.75, 0.2) + 1.7, 0.2], theropod: [-0.2, gy(0.2, 1.5) + 1.0, 1.5], pterosaur: [-1.6, 4.05, -3.5], ammonite: [-2.45, 0.62, 1.2], conifer: [0.9, gy(0.9, -6.4) + 2.4, -6.4], cycad: [4.0, gy(4.0, 1.1) + 1.1, 1.1], ginkgo: [4.05, gy(4.4, -2.2) + 2.0, -2.2] };
}

function stegoAt(p, x, y, z, s, turn) { return B.stego(p, x, y, z, s, turn); }

function sauro(p, x, y, z, s, turn, c) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const base = C(c), belly = C(0xb7b387), dark = C(0x66684a);
  const skin = (t, u, v) => base.clone().lerp(dark, 0.4 * ss(0.55, 0.75, noise(v.x * 4 + 3, v.y * 4 + v.z * 3))).lerp(belly, 0.55 * ss(1.55, 1.05, v.y) * ss(0.62, 0.3, Math.abs(v.z))).multiplyScalar(0.93 + 0.12 * noise(v.x * 19, v.y * 19 + v.z * 11));
  B.taperTube(g, [[-3.6, 1.0, 0], [-2.4, 1.15, 0.1], [-1.2, 1.6, 0], [0, 1.75, 0], [0.9, 1.85, 0], [1.6, 2.7, 0], [2.2, 3.7, 0.05], [2.75, 4.05, 0.1]], [0.03, 0.16, 0.46, 0.74, 0.62, 0.28, 0.2, 0.19], c, { n: 140, m: 40, colorAt: skin });
  B.taperTube(g, [[2.66, 4.02, 0.1], [2.9, 4.07, 0.12], [3.12, 4.02, 0.12], [3.36, 3.96, 0.12]], [0.18, 0.21, 0.15, 0.05], c, { n: 30, m: 24, colorAt: skin });
  B.taperTube(g, [[2.9, 3.93, 0.12], [3.12, 3.9, 0.12], [3.3, 3.9, 0.12]], [0.09, 0.075, 0.025], 0xb7b387, { n: 16, m: 16 });
  for (const q of [-1, 1]) ball(g, 2.99, 4.13, 0.12 + q * 0.185, 0.042, 0.046, 0.028, matte(0x1d1a18, { roughness: 0.2 }));
  for (const [a, q, f] of [[-0.65, 0.4, 0.12], [-0.45, -0.4, -0.1], [0.72, 0.38, -0.12], [0.92, -0.38, 0.14]]) {
    B.taperTube(g, [[a - f * 0.3, 1.78, q * 0.45], [a, 1.3, q * 0.95], [a + f * 0.4, 0.78, q * 1.08], [a + f, 0.06, q * 1.08]], [0.22, 0.32, 0.205, 0.24], c, { n: 36, m: 24, colorAt: skin });
    N(3, i => ball(g, a + f + 0.2, 0.06, q * 1.08 + (i - 1) * 0.12, 0.06, 0.055, 0.05, matte(0xe6dcc2)));
  }
  return g;
}

export function pterosaur(p, x, y, z, s, turn) {
  const g = grp(p, x, y, z); g.rotation.set(0.5, turn, 0.06); g.scale.setScalar(s);
  const skin = 0x8a6248, wing = matte(0xb4866a, { side: THREE.DoubleSide, roughness: 0.7 });
  B.taperTube(g, [[-0.62, -0.02, 0], [-0.2, 0, 0], [0.25, 0.04, 0], [0.55, 0.16, 0], [0.75, 0.2, 0]], [0.02, 0.17, 0.14, 0.08, 0.1], skin, { n: 40 });
  B.taperTube(g, [[0.72, 0.2, 0], [1.1, 0.13, 0], [1.45, 0.09, 0]], [0.09, 0.045, 0.008], 0xd8b273, { n: 20, flat: 0.6 });
  B.taperTube(g, [[0.74, 0.27, 0], [0.5, 0.42, 0], [0.24, 0.5, 0]], [0.07, 0.035, 0.006], 0xb85a3a, { n: 16, flat: 0.35 });
  ball(g, 0.82, 0.25, 0.085, 0.03, 0.03, 0.02, paint(0x17100c));
  const lead = t => t < 0.4 ? mix(0.18, 0.46, sin(t / 0.4 * H)) : mix(0.46, -0.42, ((t - 0.4) / 0.6) ** 1.25);
  const trail = t => t < 0.4 ? mix(-0.45, -0.04, sin(t / 0.4 * H)) : mix(-0.04, -0.46, (t - 0.4) / 0.6);
  const hi = t => 0.06 + 0.62 * sin(PI * min(1, t * 0.8)) - 0.12 * t;
  for (const k of [-1, 1]) {
    B.sheet(g, 60, 10, (t, u) => [mix(lead(t), trail(t), u), hi(t) - 0.04 * sin(u * PI), k * (0.1 + t * 2.6), C(0xb4866a).lerp(C(0x8a5a44), u * 0.5).multiplyScalar(0.9 + 0.18 * noise(t * 30, u * 3))], matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 }));
    tube(g, N(28, i => { const t = i / 27; return [lead(t), hi(t), k * (0.1 + t * 2.6)]; }), 0.032, matte(skin), { n: 70 });
    B.taperTube(g, [[-0.2, -0.08, k * 0.1], [-0.45, -0.24, k * 0.16], [-0.75, -0.22, k * 0.17]], [0.045, 0.028, 0.012], skin, { n: 12 });
  }
  return g;
}

export function cenoLand(p, o) {
  G.sky(p, [[0, '#7fb8e8'], [0.42, '#bfdcf3'], [0.66, '#eef3f4'], [1, '#e4ead8']]);
  const pond = (x, z) => ss(1.25, 0.75, hypot((x + 3.0) / 1.6, (z - 0.4) / 1.2));
  const top = (x, z) => 0.1 * fbm(x * 0.6, z * 0.6) + 0.35 * ss(-3, -7, z) + 0.3 * ss(-3, -6, z) * fbm(x * 0.4, z * 0.4) - 0.34 * pond(x, z);
  const g = grp(p, 0, 0, -3.5);
  A.land(g, { w: 22, d: 13, n: 300, base: -1.6, h: (x, z) => top(x, z - 3.5), color: (x, z) => { const zz = z - 3.5; const c = C(0x86a54a).lerp(C(0xb9a650), cl(0.5 + 2.6 * fbm(x * 0.7, zz * 0.7))).lerp(C(0x5f8a3c), ss(0.55, 0.72, noise(x * 1.6, zz * 1.6))); return c.lerp(C(0xa98a5a), ss(0.05, 0.5, pond(x, zz))).getHex(); } });
  mountain(p, -4.2, -14, 2.7, 3.8, { c: 0x6f7d92, top: 0x8b98ab, snow: 0.6, sd: 4 });
  mountain(p, 0.6, -15, 3.2, 4.2, { c: 0x66748c, top: 0x8492a8, snow: 0.55, sd: 7 });
  mountain(p, 5.4, -14, 2.5, 3.6, { c: 0x73819a, snow: 0.66, sd: 11 });
  cloud(p, -3.0, 3.85, -12, 1.35, 0.95, 0xffffff);
  cloud(p, 2.6, 3.7, -12, 1.0, 0.95, 0xffffff);
  cloud(p, -0.8, 3.2, -12, 0.7, 0.95, 0xffffff);
  const gy = (x, z) => top(x, z) - 0.02;
  [[-5.0, -7.4, 1.8, 1], [-4.2, -7.0, 2.1, 1], [-3.4, -8.0, 1.7, 1], [3.6, -7.6, 1.9, 1], [4.4, -7.2, 2.3, 1], [5.2, -8.0, 1.8, 1], [-1.6, -8.2, 1.2, 1], [1.2, -8.4, 1.3, 1]].forEach(([x, z, s, k]) => A.tree(p, x, gy(x, z), z, s, k));
  A.tree(p, -3.9, gy(-3.9, -3.6), -3.6, 2.3, 0);
  A.tree(p, -2.6, gy(-2.6, -5.2), -5.2, 1.7, 0);
  A.tree(p, 4.1, gy(4.1, -3.4), -3.4, 2.4, 0);
  B.mammoth(p, 0.55, gy(0.55, -0.9), -0.9, 0.96, -2.62);
  B.mammoth(p, -1.65, gy(-1.65, -4.4), -4.4, 0.55, -0.5);
  deer(p, 2.75, gy(2.75, -3.3), -3.3, 0.62, PI + 0.5);
  A.grass(p, [-6.5, 6.5, -7, 2.4], { n: 9000, size: 0.17, h: gy, skip: (x, z) => pond(x, z) > 0.12, cols: [0x86a84a, 0xa9b352, 0x6e9440, 0xc0b45a] });
  const fl = (cx, cz, n, petal, eye, sd) => N(n, i => { const x = cx + (seed(i + sd) - 0.5) * 1.3, z = cz + (seed(i * 3 + sd) - 0.5) * 0.7; B.flower(p, x, gy(x, z), z, 0.62 + 0.3 * seed(i * 5 + sd), { petal, eye, h: 0.34 + 0.22 * seed(i * 7 + sd), turn: (seed(i * 9) - 0.5) * 1.2, n: 6 }); });
  fl(2.5, 1.25, 16, 0xf6f2ea, 0xf0b62c, 1);
  fl(3.3, 0.4, 12, 0xf2c63a, 0xc9741c, 21);
  fl(-0.6, 1.75, 13, 0xd9678a, 0xf6d860, 41);
  fl(-2.0, 1.5, 9, 0x9a7ad0, 0xf6e27a, 61);
  fl(1.0, 2.0, 7, 0xf6f2ea, 0xf0b62c, 81);
  magnolia(p, 3.65, gy(3.65, -0.9), -0.9, 0.9);
  N(5, i => B.weed(p, -4.15 + 0.11 * i, gy(-4.15, 0.6), 0.6 + 0.05 * sin(i), 0.75 + 0.35 * seed(i), { c: 0x7a9a3c, w: 0.035, turn: i, sway: 0.1 }));
  N(5, i => B.weed(p, -1.75 + 0.1 * i, gy(-1.75, 0.1), 0.1, 0.55 + 0.3 * seed(i + 7), { c: 0x8aa044, w: 0.035, turn: i, sway: 0.1 }));
  const wm = new THREE.MeshPhysicalMaterial({ color: 0x5fa8cf, roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.88 });
  const wt = mesh(p, new THREE.CircleGeometry(1, 64), wm, -3.0, -0.08, 0.4); wt.rotation.x = -H; wt.scale.set(1.7, 1.3, 1); wt.userData.noShadow = true;
  bird(p, -1.4, 3.95, -4, 0.34); bird(p, -0.6, 4.35, -4.5, 0.26); bird(p, 1.7, 3.9, -5, 0.22);
  return { mammoth: [0.55, gy(0.55, -0.9) + 2.9, -0.9], flower: [2.5, gy(2.5, 1.25) + 0.45, 1.25], grassland: [-0.6, gy(-0.6, 0.4) + 0.1, 0.4], broadleaf: [4.1, gy(4.1, -3.4) + 2.0, -3.4], deer: [2.75, gy(2.75, -3.3) + 1.6, -3.3] };
}

export function bird(p, x, y, z, s) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(0.6, -0.25, 0.12); const m = matte(0x4a4038, { side: THREE.DoubleSide });
  ball(g, 0, 0, 0, 0.34, 0.13, 0.13, m); ball(g, 0.36, 0.06, 0, 0.11, 0.1, 0.1, m);
  for (const k of [-1, 1]) B.sheet(g, 16, 4, (t, u) => [0.18 - 0.35 * t - u * 0.34 * (1 - t * 0.8), 0.05 + 0.5 * t - 0.25 * t * t, k * t * 1.25, C(0x55483c).multiplyScalar(1 - 0.3 * t)], matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide }));
  return g;
}

export function deer(p, x, y, z, s, turn) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const c = 0x9a6a3c, m = matte(c, { roughness: 0.9 });
  B.taperTube(g, [[-0.85, 1.35, 0], [-0.5, 1.42, 0], [0.1, 1.36, 0], [0.55, 1.45, 0]], [0.12, 0.34, 0.3, 0.26], c, { n: 40 });
  B.taperTube(g, [[0.5, 1.45, 0], [0.82, 1.82, 0], [0.98, 2.14, 0]], [0.22, 0.13, 0.11], c, { n: 24 });
  B.taperTube(g, [[0.94, 2.2, 0], [1.18, 2.12, 0], [1.4, 2.0, 0]], [0.14, 0.1, 0.055], c, { n: 16 });
  ball(g, 1.4, 2.0, 0, 0.06, 0.055, 0.055, matte(0x2a1d14));
  for (const q of [-1, 1]) {
    ball(g, 1.13, 2.2, q * 0.11, 0.028, 0.03, 0.02, paint(0x17100c));
    const ear = ball(g, 0.9, 2.34, q * 0.16, 0.05, 0.14, 0.04, m); ear.rotation.z = 0.5; ear.rotation.x = q * 0.4;
    B.taperTube(g, [[0.98, 2.3, q * 0.07], [0.82, 2.65, q * 0.22], [0.86, 2.98, q * 0.34], [1.02, 3.16, q * 0.36]], [0.04, 0.03, 0.022, 0.006], 0xd9c49a, { n: 20 });
    B.taperTube(g, [[0.83, 2.63, q * 0.21], [1.06, 2.76, q * 0.3]], [0.024, 0.006], 0xd9c49a, { n: 8 });
    B.taperTube(g, [[0.84, 2.88, q * 0.3], [0.66, 3.07, q * 0.38]], [0.02, 0.005], 0xd9c49a, { n: 8 });
    B.taperTube(g, [[0.42, 1.34, q * 0.18], [0.46, 0.8, q * 0.19], [0.4, 0.42, q * 0.18], [0.44, 0.02, q * 0.18]], [0.13, 0.06, 0.045, 0.04], c, { n: 24 });
    B.taperTube(g, [[-0.6, 1.36, q * 0.18], [-0.76, 0.86, q * 0.2], [-0.62, 0.46, q * 0.19], [-0.66, 0.02, q * 0.19]], [0.19, 0.075, 0.045, 0.04], c, { n: 24 });
    ball(g, 0.45, 0.04, q * 0.18, 0.06, 0.045, 0.05, matte(0x2a1d14)); ball(g, -0.65, 0.04, q * 0.19, 0.06, 0.045, 0.05, matte(0x2a1d14));
  }
  ball(g, -0.88, 1.42, 0, 0.09, 0.11, 0.1, matte(0xe8ddc4));
  return g;
}

export function magnolia(p, x, y, z, s) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const bark = 0x7a5a40;
  B.taperTube(g, [[0, 0, 0], [0.03, 0.7, 0], [-0.02, 1.2, 0]], [0.09, 0.055, 0.035], bark, { n: 20 });
  const tips = [[-0.55, 1.65, 0.1], [0.45, 1.8, -0.1], [0.05, 2.05, 0.15], [-0.3, 1.95, -0.25], [0.6, 1.35, 0.25], [-0.62, 1.2, 0.15], [0.2, 1.55, 0.4]];
  tips.forEach(([a, b, c], i) => { B.taperTube(g, [[0, 0.85 + 0.05 * (i % 3), 0], [a * 0.55, b * 0.85, c * 0.5], [a, b, c]], [0.035, 0.022, 0.012], bark, { n: 14 });
    const head = grp(g, a, b, c); head.rotation.set(0.35, i, (seed(i) - 0.5) * 0.5);
    head.rotation.set(0.75, i, (seed(i) - 0.5) * 0.4);
    N(7, k => { const piv = grp(head, 0, 0, 0); piv.rotation.order = 'YZX'; piv.rotation.y = -(k / 7 * T2 + i); piv.rotation.z = 0.42; const m = mesh(piv, new THREE.SphereGeometry(1, 18, 12), matte(k % 2 ? 0xfbf1f3 : 0xf2c9d4, { roughness: 0.5 }), 0.105, 0, 0); m.scale.set(0.11, 0.022, 0.062); });
    ball(head, 0, 0.035, 0, 0.038, 0.045, 0.038, matte(0xe0b23a, { roughness: 0.6 }));
    N(3, k => { const lf = mesh(g, new THREE.SphereGeometry(1, 16, 10), matte(k % 2 ? 0x4f8a34 : 0x639a3e, { roughness: 0.55 }), a * (0.72 + 0.1 * k) + 0.09 * cos(i * 2 + k * 2.3), b * (0.86 + 0.05 * k) - 0.02, c * 0.8 + 0.09 * sin(i + k * 2.1)); lf.scale.set(0.13, 0.016, 0.062); lf.rotation.set(0.35 * sin(k + i), k * 2.2 + i, 0.3 * cos(i * 3 + k)); });
    ball(head, 0, 0.07, 0, 0.04, 0.07, 0.04, matte(0xd9a640)); });
  const lv = []; for (let i = 0; i < 150; i++) { const t = tips[i % tips.length]; const d = new THREE.Vector3(seed(i) - 0.5, seed(i + 1) - 0.62, seed(i + 2) - 0.5).normalize(); lv.push([new THREE.Vector3(...t).addScaledVector(d, 0.1 + 0.18 * seed(i + 3)), d, 0.2 + 0.08 * seed(i + 4), i % 3]); }
  B.blade(g, lv, 0.09, [0x4f7d34, 0x5f8f3a, 0x6f9c44]);
  return g;
}

export function openSea(p, o) {
  const { ly, e, h } = o, wl = 4.1;
  seaSky(p, { ly, e, h, zb: -5.5, wl, sky: ['#7fbce8', '#e2eef0'], sea: ['#7cc4da', '#3f8fb6', '#163f66'] });
  const f = seabed(p, { w: 22, d: 14, z: -2.5, c1: 0xd6c08a, c2: 0xab9466, c3: 0x776a4e, top: (x, z) => 0.55 * ss(1.0, 3.2, x) * ss(1.2, -1.5, z) });
  const cliff = grp(p, 4.15, -0.3, -2.55); cliff.rotation.y = -0.34;
  const layers = [{ t: 0.95, k: 'sand', c: 0x8d8a86 }, { t: 0.85, k: 'mud', c: 0x6f6a66 }, { t: 0.9, k: 'sand', c: 0xb9764c }, { t: 0.95, k: 'sand', c: 0xd3ab72 }, { t: 0.7, k: 'mud', c: 0x8d6a58 }, { t: 0.95, k: 'sand', c: 0xe4cda0 }, { t: 0.5, k: 'mud', c: 0x7d8177 }, { t: 1.2, k: 'sand', c: 0xc08f63 }];
  const st = F.strata(cliff, { w: 4.6, d: 3.4, h: 7.0, layers, cover: 'none', warp: (x, z) => 0.16 * sin(x * 0.7 + 1) - 0.05 * x, rough: 1.6, res: 80, wave: 0.11, top: (x, z) => 7.0 - 0.5 * ss(0.3, -1.9, x) - 0.9 * ss(-1.5, -2.3, x) + 0.22 * fbm(x * 1.4, z * 1.4), back: true });
  N(8, i => { const x = -2.2 + i * 0.6, z = 1.75 + 0.25 * seed(i); A.boulder(cliff, x, 0.55 + 0.2 * seed(i + 4), z - 0.2, 0.22 + 0.28 * seed(i + 7), [0x8d7f6c, 0xa0876a, 0x77695a][i % 3]); });
  const stamp = (k, x, fr, s, kind, rot = 0) => { const [px, py, pz] = st.at(k, x, fr); const g = grp(cliff, px, py, pz - 0.01); g.rotation.set(H, 0, 0); const q = grp(g); q.rotation.y = rot; q.scale.y = 0.34; if (kind === 'trilo') F.trilo(q, s, { c: 0x5d4a36, hi: 0xcbb08a }); else if (kind === 'ammo') F.ammo(q, s, { c: 0x6a4c34, hi: 0xd9b985 }); else B.brachiopod(q, 0, 0.03, 0, s, { c: 0xf0e2c2, tilt: 0 }); };
  stamp(5, -0.9, 0.5, 0.33, 'trilo', 0.7); stamp(3, 0.55, 0.52, 0.34, 'trilo', -0.6); stamp(5, 0.85, 0.45, 0.34, 'shell', 0.3); stamp(3, -1.25, 0.42, 0.36, 'shell', -0.4); stamp(3, -0.45, 0.3, 0.24, 'shell', 0.9); stamp(5, -0.1, 0.62, 0.22, 'shell', -0.9); stamp(7, -0.3, 0.45, 0.34, 'ammo'); stamp(1, 0.3, 0.55, 0.26, 'trilo', 1.2);
  N(40, i => { const x = -2.0 + 4.1 * seed(i), k = seed(i + 8) * 2.1; const q = st.at(floor(k) + 4, x, k % 1); A.pebble(cliff, q[0], q[1], q[2] - 0.02, 0.02 + 0.035 * seed(i + 3), 0x8a7458); });
  curtain(p, -10, 10, -1.5, wl - 0.02, -5.6, 0x4a90b4, 0.35, 0.5);
  const haze = curtain(p, -10, 1.55, -1.5, wl - 0.02, -3.1, 0x4f9ac0, 0.34, 0.24);
  haze.renderOrder = 4;
  curtain(p, 1.55, 7.4, -1.5, wl - 0.02, 0.35, 0x5aa8cc, 0.2, 0.12, 6);
  N(12, i => { const x = -7 + i * 0.75 + seed(i), z = -5 - seed(i + 2); A.boulder(p, x, f(x, z) + 0.2, z, 0.45 + 0.6 * seed(i + 5), 0x5f6f74); });
  [[-4.6, -4.2], [-3.7, -4.8], [-1.0, -4.4], [0.3, -4.6]].forEach(([x, z], i) => N(5, k => B.weed(p, x + 0.2 * (k - 2), f(x, z), z, 1.0 + 1.1 * seed(i * 7 + k), { c: 0x4f7560, w: 0.1, turn: k + i, sway: 0.3 })));
  B.orthocone(p, -1.7, 3.0, -1.6, 0.98, { turn: 0.22, tilt: -0.14 });
  B.nautilus(p, 0.85, 2.35, 0.1, 0.82, { tilt: -0.06, turn: -0.1 });
  B.nautilus(p, -2.95, 2.3, -1.4, 0.5, { turn: PI + 0.35, tilt: -0.05 });
  B.orthocone(p, 0.1, 1.0, -2.8, 0.5, { turn: PI - 0.3, tilt: 0.1, c: 0xb98f64 });
  B.armorFish(p, -1.3, 1.45, 0.65, 0.82, { turn: PI - 0.2, tilt: -0.04 });
  B.armorFish(p, 1.9, 3.3, -2.2, 0.45, { turn: 0.15, c: 0x7f8a62 });
  B.crinoid(p, -4.35, f(-4.35, -0.4), -0.4, 1.05, { h: 1.75, lean: 0.3 });
  B.crinoid(p, -3.95, f(-3.95, 0.7), 0.7, 0.72, { h: 1.2, lean: -0.15, c: 0xb8763a, arm: 0xdc9c4c });
  B.crinoid(p, 1.75, f(1.75, -1.4), -1.4, 0.9, { h: 1.55, lean: -0.25 });
  B.tabulate(p, 2.85, f(2.85, 0.1) - 0.05, 0.1, 0.78, { sd: 3 });
  B.tabulate(p, -1.95, f(-1.95, -1.8) - 0.05, -1.8, 0.6, { sd: 9, c: 0xc98a78 });
  B.hornCoral(p, -2.9, f(-2.9, 1.0) - 0.05, 1.0, 0.82, { turn: PI - 0.3 });
  B.hornCoral(p, -2.45, f(-2.45, 0.7) - 0.05, 0.7, 0.66, { turn: 0.2, c: 0xb77c50, crown: 0xd98a7a });
  B.hornCoral(p, -3.35, f(-3.35, 1.5) - 0.05, 1.5, 0.52, { turn: PI + 0.5 });
  B.hornCoral(p, 2.3, f(2.3, 1.2) - 0.05, 1.2, 0.6, { turn: PI - 0.2 });
  B.hornCoral(p, 3.3, f(3.3, 1.3) - 0.05, 1.3, 0.48, { turn: 0.4, crown: 0xd98a7a });
  const tri = (x, z, s, turn, c, hi) => { const g = grp(p, x, f(x, z) + 0.04 + 0.26 * s, z); g.rotation.set(0.58, turn, 0); g.scale.y = 1.2; F.trilo(g, s, { c, hi, rough: 0.4 }); };
  tri(0.0, 1.25, 1.02, -2.05, 0x6a4a34, 0xb98a5e);
  tri(1.45, 2.0, 0.66, -0.85, 0x55463a, 0xa88c6a);
  tri(-1.75, 2.15, 0.5, 2.3, 0x6a4a34, 0xb08a64);
  tri(1.3, -0.3, 0.45, 0.9, 0x5a4636, 0xa88a66);
  [[-0.95, 2.35], [-0.7, 2.55], [0.85, 0.35], [1.05, 0.15], [2.75, 2.1], [-4.1, 1.8], [-2.2, 1.9], [3.9, 1.6]].forEach(([x, z], i) => B.brachiopod(p, x, f(x, z), z, 0.38 + 0.1 * seed(i), { turn: seed(i + 3) * 2 - 1, c: [0xc9b496, 0xa68f74, 0xd8c8ac][i % 3] }));
  [[-4.75, 1.5], [4.3, 0.9], [-0.9, -1.2], [2.3, -0.7]].forEach(([x, z], i) => N(4, k => B.weed(p, x + 0.18 * (k - 1.5), f(x, z), z + 0.08 * sin(k * 2), 0.7 + 0.8 * seed(i * 5 + k), { c: [0x6f8f3a, 0x8a9440, 0x55783a][k % 3], w: 0.1, turn: k + i, sway: 0.25 })));
  pebbles(p, f, -5, 4.6, -2.8, 3.2, 220, 9);
  motes(p, -5.2, 2, 0.4, wl - 0.3, 0.6, 170);
  bubbleRow(p, -0.45, 0.8, wl - 0.2, -0.6, 11, 5);
  bubbleRow(p, -4.2, 1.9, wl - 0.2, -0.2, 6, 9);
  surface(p, -10, 10, -5.5, 1.2, wl, { seedN: 3, o: 0.38 });
  mountain(p, -5.6, -15, 5.2, 6.4, { c: 0x7f97a8, top: 0x93a8b4, sd: 2 });
  mountain(p, -1.2, -16, 4.6, 6.0, { c: 0x8aa2b2, sd: 8 });
  cloud(p, -3.3, 7.4, -9, 1.5, 0.95, 0xffffff);
  cloud(p, -0.1, 6.35, -9, 0.85, 0.95, 0xffffff);
  cloud(p, -1.9, 8.55, -9, 0.7, 0.95, 0xffffff);
  bird(p, -1.2, 7.55, -5, 0.28); bird(p, -0.45, 7.95, -5.5, 0.22);
  const w = v => cliff.localToWorld(new THREE.Vector3(...v)).toArray();
  cliff.updateMatrixWorld(true);
  return { trilobite: [0.0, f(0, 1.25) + 0.35, 1.25], nautiloid: [0.85, 2.45, 0.4], orthocone: [-1.7, 3.35, -1.6], coral: [-2.9, f(-2.9, 1.0) + 0.9, 1.0], crinoid: [-4.1, f(-4.35, -0.4) + 1.95, -0.4], strata: w(st.at(5, 0.1, 0.5)), cliff: w(st.at(7, 0.3, 0.3)) };
}
