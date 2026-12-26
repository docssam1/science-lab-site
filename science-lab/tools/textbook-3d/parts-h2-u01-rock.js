// 고1 통합과학2 1단원: 화석 돌판과 지층 단면.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass } from './parts.js';
import * as A from './parts-land.js';
import { seed, ball } from './parts-water.js';
import * as F from './parts-s51-u01.js';
import * as B from './parts-h2-u01-life.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, exp, hypot, floor, atan2 } = Math;
const { N, cl, ss, mix, fbm, noise } = A;
const C = c => new THREE.Color(c), V = a => new THREE.Vector3(...a);

export const graptInk = () => F.ink(1300, 1000, g => {
  const stipe = (pts, w0, w1, side, tooth) => {
    const cv = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(q[0], q[1], 0)));
    const n = 90;
    for (let i = 0; i < n; i++) { const t = i / n, a = cv.getPointAt(t), b = cv.getPointAt((i + 1) / n); g.lineWidth = mix(w0, w1, t); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
    const L = cv.getLength(), m = floor(L / 27);
    for (let i = 1; i < m; i++) {
      const t = i / m, a = cv.getPointAt(t), d = cv.getTangentAt(t), nx = -d.y * side, ny = d.x * side, w = mix(w0, w1, t), T = tooth * (0.55 + 0.45 * t);
      g.beginPath(); g.moveTo(a.x + nx * w * 0.3 - d.x * 13, a.y + ny * w * 0.3 - d.y * 13); g.lineTo(a.x + nx * (w * 0.5 + T) + d.x * 11, a.y + ny * (w * 0.5 + T) + d.y * 11); g.lineTo(a.x + nx * w * 0.3 + d.x * 14, a.y + ny * w * 0.3 + d.y * 14); g.closePath(); g.fill();
    }
  };
  stipe([[505, 170], [430, 330], [372, 520], [345, 745]], 12, 17, 1, 25);
  stipe([[505, 170], [580, 330], [636, 520], [660, 760]], 12, 17, -1, 25);
  g.beginPath(); g.moveTo(505, 128); g.lineTo(488, 188); g.lineTo(524, 188); g.closePath(); g.fill();
  stipe([[760, 840], [830, 640], [960, 470], [1150, 395]], 9, 18, 1, 30);
  stipe([[870, 160], [985, 215], [1060, 300]], 6, 10, -1, 18);
  stipe([[140, 790], [200, 610], [215, 430], [185, 270]], 5, 12, 1, 22);
  g.globalAlpha = 0.6; stipe([[740, 170], [710, 300], [720, 430]], 5, 8, 1, 14); g.globalAlpha = 1;
});

export const theroInk = list => F.ink(1500, 1000, g => {
  g.filter = 'blur(4px)';
  for (const [x, y, s, a] of list) {
    g.save(); g.translate(x, y); g.rotate(a);
    g.beginPath(); g.ellipse(0, 0.16 * s, 0.17 * s, 0.24 * s, 0, 0, T2); g.fill();
    for (const [t, L, w] of [[-0.56, 0.86, 0.12], [0.02, 1.15, 0.135], [0.6, 0.82, 0.115]]) {
      g.save(); g.rotate(t);
      g.beginPath(); g.moveTo(-w * s * 0.8, 0.05 * s); g.quadraticCurveTo(-w * s * 1.15, -L * s * 0.45, -w * s * 0.55, -L * s * 0.82); g.lineTo(0.02 * s * (t < 0 ? -1 : 1), -L * s * 1.12); g.lineTo(w * s * 0.55, -L * s * 0.82); g.quadraticCurveTo(w * s * 1.15, -L * s * 0.45, w * s * 0.8, 0.05 * s); g.closePath(); g.fill();
      for (let i = 1; i <= 2; i++) { g.beginPath(); g.ellipse(0, -L * s * 0.28 * i - 0.04 * s, w * s * 1.12, w * s * 1.3, 0, 0, T2); g.fill(); }
      g.restore();
    }
    g.restore();
  }
  g.filter = 'none';
});

export const coralSlabFossil = (p, x, y, z, R = 1.35, hh = 0.55, { c = 0xb49c78, cells = 4.6, sd = 1 } = {}) => {
  const g = grp(p, x, y, z);
  const hex = (u, v) => { const q = 2 / sqrt(3) * u, r = v - u / sqrt(3); let rq = Math.round(q), rr = Math.round(r), rs = Math.round(-q - r); const dq = abs(rq - q), dr = abs(rr - r), ds = abs(rs + q + r); if (dq > dr && dq > ds) rq = -rr - rs; else if (dr > ds) rr = -rq - rs; const cx = sqrt(3) / 2 * rq, cy = rq / 2 + rr, dx = u - cx, dy = v - cy, a = atan2(dy, dx), m = ((a % (PI / 3)) + PI / 3) % (PI / 3) - PI / 6; return [hypot(dx, dy) * cos(m) / 0.5, a, rq * 7 + rr * 13]; };
  const base = C(c);
  B.sheet(g, 260, 520, (t, u) => {
    const a = u * T2, k = 1 + 0.16 * fbm(cos(a) * 2 + sd, sin(a) * 2) , rr = t * R * k, X = rr * cos(a), Z = rr * sin(a) * 0.82;
    const [e, ang, id] = hex(X * cells / R * 1.0 + 0.3, Z * cells / R * 1.0 + 0.1);
    const wall = ss(0.78, 0.96, e), pit = 1 - ss(0.12, 0.3, e), sept = (1 - wall) * (1 - pit) * ss(0.5, 0.92, abs(cos(ang * 6)));
    const dome = hh * sqrt(max(0, 1 - t ** 2.6));
    const yy = dome + 0.055 * wall + 0.03 * sept - 0.06 * pit - 0.03 * (1 - wall);
    const col = base.clone().multiplyScalar(0.62 + 0.55 * wall + 0.3 * sept - 0.18 * pit + 0.14 * noise(id, 3) + 0.1 * noise(X * 30, Z * 30)).lerp(C(0x8a7a62), 0.5 * ss(0.9, 1, t));
    return [X, max(0.0, yy), Z, col];
  }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.82 }));
  return g;
};

const spiralTex = (() => { let t; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#d9c393'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#6e5230'; g.lineCap = 'round';
  const R = th => 12 * Math.exp(th * 0.085);
  g.lineWidth = 7; g.beginPath(); for (let i = 0; i <= 900; i++) { const th = i / 900 * 34; const r = R(th); if (r > 250) break; const x = 256 + r * cos(th), y = 256 + r * sin(th); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
  g.lineWidth = 3.4; for (let th = 2; th < 34; th += 0.22 + 1.1 / (th + 2)) { const r0 = R(th), r1 = R(th + T2); if (r0 > 236) break; const rb = min(r1, 250); g.beginPath(); g.moveTo(256 + r0 * cos(th), 256 + r0 * sin(th)); g.quadraticCurveTo(256 + (r0 + rb) / 2 * cos(th + 0.16), 256 + (r0 + rb) / 2 * sin(th + 0.16), 256 + rb * cos(th + 0.05), 256 + rb * sin(th + 0.05)); g.stroke(); }
  g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 250, 0, T2); g.stroke();
  t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }; })();

export function nummulite(p, x, y, z, r, { cut = false, tilt = 0, turn = 0, sink = 0.45, c = 0xc7ab76 } = {}) {
  const hh = r * (cut ? 0.3 : 0.56), g = grp(p, x, y - hh * sink, z); g.rotation.set(tilt, turn, tilt * 0.5);
  const prof = cut ? [[0, -hh * 0.5], [r * 0.45, -hh * 0.42], [r * 0.85, -hh * 0.2], [r, hh * 0.1], [r * 0.97, hh * 0.28]] : [[0, -hh * 0.5], [r * 0.45, -hh * 0.42], [r * 0.85, -hh * 0.2], [r, 0.02], [r * 0.86, hh * 0.42], [r * 0.55, hh * 0.72], [r * 0.2, hh * 0.86], [0, hh * 0.9]];
  const m = lathe(g, prof, matte(c, { roughness: 0.6, side: THREE.DoubleSide }), 0, hh * 0.5, 0, 56);
  const a = m.geometry.attributes.position, col = [], base = C(c);
  for (let i = 0; i < a.count; i++) { const X = a.getX(i), Z = a.getZ(i), rr = hypot(X, Z) / r; const k = 0.86 + 0.16 * sin(rr * 22 + 2 * noise(X * 9, Z * 9)) * 0.5 + 0.22 * noise(X * 26, Z * 26); const q = base.clone().multiplyScalar(k); col.push(q.r, q.g, q.b); }
  m.geometry.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); m.material = matte(0xffffff, { vertexColors: true, roughness: 0.6, side: THREE.DoubleSide });
  if (cut) { const d = mesh(g, new THREE.CircleGeometry(r * 0.97, 56), new THREE.MeshStandardMaterial({ map: spiralTex(), roughness: 0.55 }), 0, hh * 0.79, 0); d.rotation.x = -H; }
  return g;
}

export function mammothTooth(p, x, y, z, s = 1, { turn = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const L = 1.35, Wd = 0.6, Ht = 0.85;
  const outline = a => { const c = cos(a), sn = sin(a); return [L * Math.sign(c) * abs(c) ** 0.62, Wd * Math.sign(sn) * abs(sn) ** 0.62 * (1 - 0.12 * c)]; };
  const topY = (X, Z) => Ht - 0.1 * (X / L) ** 2 - 0.05 * (Z / Wd) ** 2 + 0.04 * sin(X * 2);
  const phase = (X, Z) => (X + 0.05 * sin(Z * 7 + X * 3) - 0.07 * (Z / Wd) ** 2) / 0.235;
  const side = C(0x9a7a50), root = C(0x7c5c3c);
  B.sheet(g, 60, 520, (t, u) => {
    const a = u * T2, [X, Z] = outline(a), k = 0.86 + 0.14 * sin(PI * min(1, t * 0.6 + 0.4));
    const yy = 0.1 + (topY(X, Z) - 0.1) * t, ph = phase(X * k, Z * k), groove = exp(-(((((ph % 1) + 1) % 1 - 0.5) / 0.09) ** 2));
    const gm = 1 - 0.05 * groove * ss(0.15, 0.5, t);
    const col = root.clone().lerp(side, ss(0.15, 0.6, t)).multiplyScalar((0.9 + 0.2 * noise(a * 30, t * 14)) * (1 - 0.3 * groove)).lerp(C(0xd8c69c), 0.55 * ss(0.93, 1, t));
    return [X * k * gm, yy, Z * k * gm, col];
  });
  B.sheet(g, 90, 520, (t, u) => {
    const a = u * T2, [X0, Z0] = outline(a), X = X0 * t, Z = Z0 * t;
    const ph = phase(X, Z), f = ((ph % 1) + 1) % 1, dz = abs(Z) / Wd;
    const loop = max(exp(-(((f - 0.27) / 0.065) ** 2)), exp(-(((f - 0.73) / 0.065) ** 2))) * (1 - ss(0.74, 0.86, dz)) + exp(-(((dz - 0.8) / 0.06) ** 2)) * (f > 0.27 && f < 0.73 ? 1 : 0);
    const e = min(1, loop), inner = f > 0.3 && f < 0.7 && dz < 0.76;
    const col = C(inner ? 0x8a6a42 : 0xb79a68).lerp(C(0xf2e6c4), e).multiplyScalar(0.9 + 0.16 * noise(X * 40, Z * 40)).lerp(C(0x8a7048), 0.4 * ss(0.92, 1, t));
    const yy = topY(X, Z) + 0.045 * e - (inner ? 0.035 : 0) - 0.04 * ss(0.9, 1, t);
    return [X, t > 0.999 ? topY(X0, Z0) : yy, Z, col];
  });
  for (const [rx, rz, dx] of [[-0.95, 0.2, -0.45], [-0.55, -0.22, -0.3], [-0.05, 0.15, -0.3], [0.45, -0.2, -0.15], [0.9, 0.1, 0]]) B.taperTube(g, [[rx, 0.22, rz], [rx + dx * 0.3, -0.18, rz * 1.1], [rx + dx, -0.55, rz * 1.2]], [0.22, 0.13, 0.04], 0x8a6a46, { n: 26, m: 16, ripple: 0.05, rf: 14 });
  return g;
}

export function imprint(p, st, k, x, f, sampler, w, hh, { c = '#3a2c1e', rot = 0, patch = 0xcdb894, pw = 0.62, ph = 0.6, sd = 1 } = {}) {
  const [px, py, pz] = st.at(k, x, f);
  if (patch !== null) {
    const sh = new THREE.Shape();
    for (let i = 0; i <= 60; i++) { const a = i / 60 * T2, q = 1 + 0.12 * fbm(cos(a) * 2 + sd, sin(a) * 2) + 0.05 * noise(a * 9, sd); const X = w * pw * q * Math.sign(cos(a)) * abs(cos(a)) ** 0.8, Y = hh * ph * q * Math.sign(sin(a)) * abs(sin(a)) ** 0.8; if (i) sh.lineTo(X, Y); else sh.moveTo(X, Y); }
    mesh(p, new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.02, bevelSegments: 2 }), matte(patch, { roughness: 0.9 }), px, py, pz + 0.02).rotation.z = rot;
  }
  const W = 1000, HH = Math.round(1000 * hh / w), cv = document.createElement('canvas'); cv.width = W; cv.height = HH;
  const g = cv.getContext('2d'), im = g.createImageData(W, HH), col = C(c).convertLinearToSRGB();
  for (let j = 0; j < HH; j++) for (let i = 0; i < W; i++) { const v = sampler((i + 0.5) / W, (j + 0.5) / HH), o = (j * W + i) * 4; im.data[o] = col.r * 255; im.data[o + 1] = col.g * 255; im.data[o + 2] = col.b * 255; im.data[o + 3] = min(255, v * 275); }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = mesh(p, new THREE.PlaneGeometry(w, hh), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), px, py, pz + 0.085);
  m.rotation.z = rot; m.userData.noShadow = true; m.renderOrder = 4;
  return m;
}

export function stamp(p, st, k, x, f, kind, s, { rot = 0, c, hi } = {}) {
  const [px, py, pz] = st.at(k, x, f);
  const g = grp(p, px, py, pz - 0.01); g.rotation.x = H;
  const q = grp(g); q.rotation.y = rot; q.scale.y = 0.34;
  if (kind === 'trilo') F.trilo(q, s, { c: c ?? 0x5d4a36, hi: hi ?? 0xcbb08a });
  else if (kind === 'ammo') F.ammo(q, s, { c: c ?? 0x6a4c34, hi: hi ?? 0xd9b985 });
  else if (kind === 'shell') { q.scale.y = 0.5; const w = grp(q, 0, 0.03, -0.29 * s); F.shell(w, s * 0.34, { c: [c ?? 0x8a6a4a, 0xf2e4c4], n: 130 }); }
  else if (kind === 'coral') { q.scale.y = 0.55; coralSlabFossil(q, 0, 0, 0, s, s * 0.35, { c: c ?? 0xd9c8a6, cells: 3.2 }); }
  else if (kind === 'numm') { q.scale.y = 1; [[0, 0, 1, true], [s * 1.9, -s * 0.5, 0.7, false], [-s * 1.7, s * 0.6, 0.78, false], [s * 0.4, s * 1.5, 0.6, true], [-s * 0.6, -s * 1.4, 0.55, false]].forEach(([a, b, r, cut]) => nummulite(q, a, 0.02, b, s * r, { cut, sink: 0.3, c: c ?? 0xdcc28c })); }
  else if (kind === 'bone') { g.rotation.x = 0; q.scale.y = 1; q.rotation.y = 0; const b = grp(g, 0, 0, 0); F.bones(b, 0, 0, 0.0, s, { c: c ?? 0xf0e4c8, rot }); }
  else if (kind === 'fern') { q.scale.y = 1; F.frond(q, s, { c: c ?? 0x3c3428, hi: hi ?? 0x5a4a36, pairs: 11, pin: 7 }); q.scale.y = 0.15; }
  return g;
}

export const LAYERS6 = [
  { t: 0.72, k: 'sand', c: 0x8d8a86 }, { t: 0.6, k: 'mud', c: 0x5f6468 }, { t: 0.78, k: 'sand', c: 0xb9764c },
  { t: 0.66, k: 'sand', c: 0xd9b77e }, { t: 0.56, k: 'mud', c: 0x8d6a58 }, { t: 0.68, k: 'sand', c: 0xe4d2ac },
];

export function block(p, { w = 5, d = 1.8, layers = LAYERS6, cover = 'grass', warp, rough = 1.3, x = 0, z = 0, wave = 0.06, res = 110, top, back = false, joints = 1 } = {}) {
  const g = grp(p, x, 0, z), h = layers.reduce((v, l) => v + l.t, 0);
  const st = F.strata(g, { w, d, h, layers, cover, rough, res, wave, warp: warp || ((X) => 0.07 * sin(X * 1.2 + 0.6)), top: top || ((X, Z) => h + 0.08 * fbm(X * 1.3, Z * 1.3)), back, joints });
  return { g, st, h, anchor: (k, X, f = 0.5) => { const q = st.at(k, X, f); return [q[0] + x, q[1], q[2] + z]; } };
}

export function pinewood(p, h, w) { A.grass(p, [-w / 2, w / 2, -0.8, 0.8], { n: 420, size: 0.14, h: () => h + 0.03 }); }

export function snow(p, { w, d, top, level, n = 260 }) {
  const m = Math.round(n * d / w);
  const geo = new THREE.PlaneGeometry(1, 1, n, m), a = geo.attributes.position, keep = [];
  for (let i = 0; i < a.count; i++) { const u = a.getX(i) + 0.5, v = 0.5 - a.getY(i), X = (u - 0.5) * (w + 0.06), Z = (v - 0.5) * (d + 0.06), y = top(max(-w / 2, min(w / 2, X)), max(-d / 2, min(d / 2, Z))), lv = level(X, Z); const on = y - lv; keep.push(on > -0.02); a.setXYZ(i, X, y + 0.05 + 0.13 * ss(0, 0.5, on) + 0.04 * fbm(X * 3, Z * 3) - (on < 0.05 ? 0.06 : 0), Z); }
  const idx = geo.index.array, out = [];
  for (let i = 0; i < idx.length; i += 3) if (keep[idx[i]] && keep[idx[i + 1]] && keep[idx[i + 2]]) out.push(idx[i], idx[i + 2], idx[i + 1]);
  geo.setIndex(out); geo.computeVertexNormals();
  return mesh(p, geo, matte(0xf8fbff, { roughness: 0.7, side: THREE.DoubleSide }));
}
