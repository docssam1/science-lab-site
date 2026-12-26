// 고1 통합과학2 1단원: 핀치 부리와 먹이, 세균 배지, 도마뱀, 색종이 사냥 놀이.
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, lathe, torus, tube, line, paint, matte, metal } from './parts.js';
import { fbm, noise, ss, mix, cl, N, boulder, grass, land } from './parts-land.js';
import { seed, ball } from './parts-water.js';
import { sheet, taperTube, blade } from './parts-h2-u01-life.js';
const PI = Math.PI, H = PI / 2, T2 = PI * 2, { sin, cos, sqrt, abs, max, min, exp, hypot, floor } = Math;
const C = c => new THREE.Color(c), V = a => new THREE.Vector3(...a);

const feather = (top, belly, streak, k = 1) => (t, u, v) => {
  const w = u * 46 + 2.2 * fbm(t * 9, u * 14) + 1.4 * fbm(t * 26, u * 40), s = noise(w, t * 13 + 1.7 * fbm(u * 30, t * 5));
  const col = C(top).lerp(C(belly), ss(0.15, -0.55, v.x * 0.4 + (v.y - 1.5) * 0.9) * (1 - ss(1.5, 2.2, v.y)));
  if (streak !== null) col.lerp(C(streak), ss(0.46, 0.8, s) * 0.75 * k);
  return col.multiplyScalar(0.86 + 0.24 * noise(t * 60, u * 90) + 0.08 * sin(t * 90 + 6 * noise(u * 30, t * 4)));
};

export function finch(p, { L = 0.6, D = 0.3, E = 0.24, W = 0.26, droop = 0.08, top = 0x3a3028, belly = 0x6a5a48, streak = null, beak = 0x9a7c62, tipc = 0x3a2c22 } = {}) {
  const g = grp(p, 0, 0, 0), col = feather(top, belly, streak);
  const mat = matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.85 });
  const prof = new THREE.CatmullRomCurve3([[0.02, -0.14, 0.54], [0.5, -0.03, 0.51], [0.86, 0.26, 0.42], [1.0, 0.7, 0.28], [0.92, 1.1, 0.1], [0.78, 1.45, -0.07], [0.76, 1.72, -0.13], [0.77, 1.98, -0.14], [0.66, 2.24, -0.13], [0.42, 2.42, -0.12], [0.02, 2.5, -0.12]].map(V), false, 'centripetal');
  sheet(g, 220, 160, (t, u) => {
    const q = prof.getPoint(t), a = u * T2, r = max(0.001, q.x), cx = q.z;
    let x = r * cos(a); const z = 0.9 * r * sin(a);
    x *= 1 - 0.07 * ss(0.3, 0.9, -x / r) * exp(-(((q.y - 1.66) / 0.4) ** 2));
    const v = new THREE.Vector3(cx + x, q.y - 0.2 * r * cos(a) * (1 - ss(0.1, 0.6, t)), z);
    return [v.x, v.y, v.z, col(t, u, v)];
  }, mat);
  const bx = -0.76, by = 1.64;
  const mand = (up) => sheet(g, 60, 36, (t, u) => {
    const a = u * PI, s = max(0, 1 - t ** (up ? 1.7 : 1.5)), k = s ** 0.82;
    const com = by - droop * t * t - 0.02 * t;
    const y = com + (up ? D : -E) * k * sin(a) ** 0.8 * (up ? 1 : 0.92);
    const z = W * (up ? 1 : 0.82) * k * cos(a);
    const q = C(beak).lerp(C(tipc), ss(0.55, 1, t)).lerp(C(tipc), up ? 0.45 * ss(0.75, 1, sin(a)) : 0.12).multiplyScalar(0.92 + 0.14 * noise(t * 40, u * 12));
    return [bx - L * t + 0.1 * (1 - t), y, z, q];
  }, new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.32, clearcoat: 0.5 }));
  mand(true); mand(false);
  tube(g, N(20, i => { const t = i / 19, k = max(0, 1 - t ** 1.6) ** 0.82; return [bx - L * t + 0.1 * (1 - t), by - droop * t * t - 0.02 * t, W * 0.94 * k * 1.0 + 0.004]; }), 0.012, paint(0x241a14), { n: 40 });
  ball(g, bx - 0.04, by + D * 0.52, W * 0.66, 0.028, 0.016, 0.014, paint(0x17100c));
  for (const q of [-1, 1]) {
    const ex = -0.42, ey = 1.95, ez = q * 0.635;
    torus(g, 0.125, 0.026, matte(0x8d7a62), ex, ey, ez).rotation.y = -0.22 * q;
    ball(g, ex, ey, ez - q * 0.015, 0.115, 0.115, 0.075, new THREE.MeshPhysicalMaterial({ color: 0x140e0a, roughness: 0.08, clearcoat: 1 }));
    ball(g, ex - 0.035, ey + 0.045, ez + q * 0.06, 0.026, 0.026, 0.012, paint(0xffffff));
  }
  return g;
}

export const FINCH = {
  big: { L: 0.72, D: 0.52, E: 0.45, W: 0.4, droop: 0.12, top: 0x262120, belly: 0x3c3330, beak: 0x8c7a6c, tipc: 0x40342c },
  warbler: { L: 0.78, D: 0.13, E: 0.09, W: 0.13, droop: 0.02, top: 0x7d7850, belly: 0xd8cca6, streak: 0x6a6444, beak: 0x8a6c50, tipc: 0x2e241c },
  medium: { L: 0.56, D: 0.29, E: 0.23, W: 0.25, droop: 0.07, top: 0x8a7258, belly: 0xd9c8a8, streak: 0x453426, beak: 0xc09468, tipc: 0x6a4c34 },
  long: { L: 1.18, D: 0.22, E: 0.16, W: 0.19, droop: 0.2, top: 0x3d332b, belly: 0x97846a, streak: 0x1f1a16, beak: 0x96806a, tipc: 0x2c221a },
};

export function bigSeed(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  sheet(g, 90, 120, (t, u) => {
    const a = u * T2, b = t * PI - H;
    const ridge = 0.06 * abs(sin(a * 7 + 1.5 * noise(a * 2, t * 4))) + 0.03 * noise(a * 12, t * 14);
    const r = (cos(b)) * (0.34 + ridge * cos(b));
    const tip = 0.09 * ss(0.8, 1, t);
    return [0.48 * sin(b) * (1 + 0.1 * ss(0.5, 1, t)) + tip, 0.3 + r * sin(a) * 0.92, r * cos(a), C(0x7a4e2a).lerp(C(0xc8955a), ss(0.02, 0.07, ridge)).multiplyScalar(0.85 + 0.3 * noise(a * 20, t * 26))];
  }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.55 }));
  return g;
}

export function smallSeeds(p, n = 90, R = 1.3) {
  const cols = [0xc7a15e, 0x9a6f3c, 0xdcc084, 0x6e4c2c];
  N(n, i => {
    const a = seed(i) * T2, r = R * sqrt(seed(i + 7)) * (i < n * 0.75 ? 1 : 0.6), y = 0.06 + (i >= n * 0.75 ? 0.1 : 0);
    const g = grp(p, r * cos(a), y, r * sin(a) * 0.75); g.rotation.set(0.3 * (seed(i + 1) - 0.5), seed(i + 2) * T2, 0.3 * (seed(i + 3) - 0.5));
    const m = lathe(g, [[0, -0.13], [0.05, -0.1], [0.085, -0.03], [0.08, 0.04], [0.045, 0.1], [0, 0.135]], matte(cols[i % 4], { roughness: 0.5 }), 0, 0, 0, 16); m.rotation.z = H; m.scale.z = 0.72;
  });
}

export function beetle(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const shell = new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.22, clearcoat: 1 });
  sheet(g, 80, 90, (t, u) => {
    const a = u * PI, xx = mix(-0.35, 0.95, t), k = sqrt(max(0, 1 - ((xx - 0.22) / 0.74) ** 2)) * (1 - 0.12 * ss(0.4, 1, t));
    const zz = 0.5 * k * cos(a), yy = 0.34 + 0.46 * k * sin(a) ** 0.85 - 0.03 * exp(-((zz / 0.025) ** 2));
    const rib = 0.5 + 0.5 * cos(a * 26);
    return [xx, yy, zz, C(0x2f5a34).lerp(C(0x6fa04a), 0.35 * rib * sin(a)).multiplyScalar(abs(zz) < 0.014 ? 0.3 : 0.9 + 0.2 * noise(xx * 20, a * 8))];
  }, shell);
  ball(g, -0.5, 0.44, 0, 0.24, 0.22, 0.33, new THREE.MeshPhysicalMaterial({ color: 0x2a4a2c, roughness: 0.25, clearcoat: 1 }));
  ball(g, -0.79, 0.38, 0, 0.17, 0.15, 0.2, matte(0x1d2a1c, { roughness: 0.3 }));
  ball(g, 0.2, 0.28, 0, 0.6, 0.16, 0.36, matte(0x20180f));
  for (const q of [-1, 1]) {
    ball(g, -0.86, 0.43, q * 0.16, 0.07, 0.07, 0.06, paint(0x0d0a08));
    taperTube(g, [[-0.86, 0.43, q * 0.08], [-1.12, 0.66, q * 0.24], [-1.32, 0.64, q * 0.42], [-1.45, 0.52, q * 0.56]], [0.028, 0.022, 0.018, 0.026], 0x231a10, { n: 30, m: 10 });
    ball(g, -1.45, 0.52, q * 0.56, 0.027, 0.027, 0.027, matte(0x231a10));
    [[-0.45, -0.72, -0.98], [0.02, 0.05, 0.1], [0.4, 0.75, 1.05]].forEach(([a, b, c]) => {
      taperTube(g, [[a, 0.3, q * 0.1], [mix(a, b, 0.25), 0.33, q * 0.34], [mix(a, b, 0.7), 0.44, q * 0.64], [b, 0.17, q * 0.82], [c, 0.025, q * 0.92], [c + (c < 0 ? -0.14 : 0.14), 0.015, q * 0.98]], [0.085, 0.078, 0.052, 0.033, 0.022, 0.01], 0x2a2012, { n: 48, m: 12 });
    });
  }
  return g;
}

export function cactus(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  const pad = (cx, cy, cz, rx, ry, rot, turn) => {
    const q = grp(g, cx, cy, cz); q.rotation.set(0, turn, rot);
    sheet(q, 56, 64, (t, u) => {
      const a = u * T2, b = t * PI - H, w = 0.8 + 0.2 * ss(-0.6, 0.6, sin(b));
      return [rx * w * cos(b) * cos(a), ry + ry * sin(b), 0.17 * cos(b) * sin(a) * (1 + 0.05 * noise(a * 6, t * 9)), C(0x4f8a46).lerp(C(0x7fae58), 0.5 + 1.2 * fbm(a * 2 + cx, t * 3)).multiplyScalar(0.9 + 0.18 * noise(a * 30, t * 40))];
    }, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }));
    for (let j = 1; j < 6; j++) for (let i = 0; i < 5; i++) {
      const sy = j / 6, b = Math.asin(2 * sy - 1), u = -0.82 + 1.64 * ((i + (j % 2) * 0.5) / 4.5), w = 0.8 + 0.2 * ss(-0.6, 0.6, sin(b));
      const a = Math.acos(cl(u * 0.98, -1, 1));
      for (const side of [1, -1]) {
        const px = rx * w * cos(b) * cos(a), py = ry + ry * sin(b), pz = side * 0.17 * cos(b) * sin(a);
        ball(q, px, py, pz, 0.028, 0.028, 0.018, matte(0xd9c58a));
        N(4, k => line(q, [px, py, pz], [px + 0.11 * cos(k * 1.7 + i + j), py + 0.11 * sin(k * 1.7 + i + j), pz + side * 0.09], matte(0xf0e6c2), 0.006));
      }
    }
  };
  pad(0, 0, 0, 0.52, 0.72, 0.03, 0.1);
  pad(-0.3, 1.26, 0.02, 0.38, 0.54, 0.52, -0.25);
  pad(0.32, 1.28, -0.02, 0.4, 0.6, -0.42, 0.35);
  pad(0.78, 2.25, 0.0, 0.28, 0.4, -0.2, -0.2);
  const flw = (cx, cy, cz) => { const f = grp(g, cx, cy, cz); taperTube(f, [[0, -0.12, 0], [0, 0.05, 0]], [0.08, 0.13], 0x8aa84a, { n: 8, m: 14 }); blade(f, N(9, i => { const a = i / 9 * T2; return [V([0.06 * cos(a), 0.05, 0.06 * sin(a)]), V([0.6 * cos(a), 1, 0.6 * sin(a)]), 0.3, i]; }), 0.17, [0xf2c62f, 0xf6d84e]); ball(f, 0, 0.14, 0, 0.06, 0.05, 0.06, matte(0xd9862a)); };
  flw(0.92, 3.04, 0.02); flw(-0.66, 2.24, 0.03);
  return g;
}

export function petri(p, { R = 2, agar = 0xe9d9a0, colonies = [], lid = false } = {}) {
  const gl = () => new THREE.MeshPhysicalMaterial({ color: 0xdcecf2, roughness: 0.05, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
  cyl(p, R - 0.07, R - 0.07, 0.14, new THREE.MeshPhysicalMaterial({ color: agar, roughness: 0.18, clearcoat: 0.8 }), 0, 0.11, 0, 96);
  const wall = lathe(p, [[0, 0.02], [R - 0.05, 0.02], [R, 0.07], [R, 0.42], [R - 0.045, 0.43], [R - 0.05, 0.1]], gl(), 0, 0, 0, 96); wall.renderOrder = 5; wall.userData.noShadow = true;
  torus(p, R - 0.022, 0.022, new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.05, transparent: true, opacity: 0.8 }), 0, 0.43, 0).rotation.x = H;
  torus(p, R - 0.02, 0.018, matte(0xb9c9d2, { roughness: 0.2 }), 0, 0.04, 0).rotation.x = H;
  for (const [x, z, r, kind] of colonies) {
    const q = grp(p, x, 0.18, z);
    const c = kind === 'o' ? 0xe8791c : 0x8b929a, rim = kind === 'o' ? 0xf4a24a : 0xb4bac0;
    sheet(q, 12, 40, (t, u) => { const a = u * T2, k = 1 + 0.07 * noise(a * 3 + x * 9, z * 9) - 0.035, rr = r * t * k; return [rr * cos(a), r * 0.42 * sqrt(max(0, 1 - t * t * 0.96)), rr * sin(a), C(c).lerp(C(rim), ss(0.6, 1, t)).multiplyScalar(0.94 + 0.12 * noise(rr * 40, a * 4))]; }, new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.3, clearcoat: 0.6 }));
  }
}

export function scatter(n, R, sdx, rmin = 0.085, rmax = 0.14) {
  const out = []; let i = 0;
  while (out.length < n && i < 4000) {
    const a = seed(sdx + i * 1.37) * T2, r = R * sqrt(seed(sdx + i * 2.11 + 3)), x = r * cos(a), z = r * sin(a), rr = mix(rmin, rmax, seed(sdx + i + 0.5));
    if (out.every(([X, Z, Q]) => hypot(X - x, Z - z) > Q + rr + 0.06)) out.push([x, z, rr]);
    i++;
  }
  return out;
}

export function lizard(p, x, y, z, s = 1, turn = 0, { c = 0x6a7a3a, c2 = 0x3f4a24, belly = 0xd8cfa0, crest = false, fat = 1, leg = 1, tail = 1 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const col = (t, u, v) => C(c).lerp(C(c2), ss(0.52, 0.66, noise(v.x * 6, v.z * 9 + v.y * 4))).lerp(C(belly), ss(0.44, 0.26, v.y)).multiplyScalar(0.85 + 0.3 * noise(v.x * 34, v.z * 34 + v.y * 34));
  const mat = matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.55 });
  const body = [[-1.62, 0.66, 0], [-1.45, 0.68, 0], [-1.12, 0.6, 0], [-0.55, 0.52, 0], [0.15, 0.5, 0], [0.7, 0.4, 0], [1.3 * tail, 0.2, 0.16], [1.9 * tail, 0.09, 0.46], [2.25 * tail, 0.05, 0.9], [2.1 * tail, 0.035, 1.28]];
  taperTube(g, body, [0.04, 0.17, 0.19, 0.34 * fat, 0.3 * fat, 0.17, 0.1, 0.065, 0.035, 0.01], c, { n: 140, m: 36, mat, colorAt: col, flat: 1 });
  ball(g, -1.4, 0.66, 0, 0.27, 0.16, 0.2, matte(c));
  tube(g, [[-1.6, 0.63, 0.06], [-1.42, 0.61, 0.19], [-1.18, 0.62, 0.17]], 0.012, paint(0x2a2416));
  for (const q of [-1, 1]) {
    ball(g, -1.34, 0.76, q * 0.15, 0.075, 0.07, 0.055, matte(0xd8a22c, { roughness: 0.2 }));
    ball(g, -1.345, 0.762, q * 0.195, 0.032, 0.036, 0.016, paint(0x120e08));
    ball(g, -1.59, 0.69, q * 0.055, 0.018, 0.014, 0.014, paint(0x17110a));
    [[-0.66, -1.0, -1.12], [0.42, 0.8, 0.55]].forEach(([a, k, f], i) => {
      const hip = [a, 0.45, q * 0.24], knee = [k, 0.5 * leg, q * 0.68], foot = [f, 0.07, q * 0.8];
      taperTube(g, [[a, 0.48, q * 0.08], hip, [mix(a, k, 0.62), 0.53 * leg, q * 0.52], knee, [mix(k, f, 0.42), 0.31 * leg, q * 0.745], foot], [0.13, 0.15, 0.112, 0.092, 0.068, 0.055], c, { n: 44, m: 18, mat, colorAt: col });
      [-0.75, -0.25, 0.25, 0.75, 1.15].forEach((d, j) => { const ang = (i ? -0.2 : 0) + d * 0.75, L = 0.25 + (j === 3 ? 0.08 : 0); taperTube(g, [foot, [f - cos(ang) * L * 0.6 + (i ? 0.02 : 0), 0.05, q * (0.8 + sin(ang + 0.55) * L * 0.6)], [f - cos(ang) * L, 0.02, q * (0.8 + sin(ang + 0.55) * L)]], [0.042, 0.028, 0.008], c2, { n: 10, m: 8 }); });
    });
  }
  if (crest) N(30, i => { const t = i / 29, X = mix(-1.3, 0.95, t), Y = X < -1.12 ? 0.8 : X < -0.55 ? mix(0.79, 0.85, (X + 1.12) / 0.57) : X < 0.15 ? 0.84 : mix(0.82, 0.48, (X - 0.15) / 0.8); taperTube(g, [[X, Y * 1.0 - 0.04, 0], [X + 0.07, Y + 0.13 * sin(PI * cl(t * 0.85 + 0.1)), 0]], [0.035, 0.004], c2, { n: 6, m: 8 }); });
  return g;
}

export function stopwatch(p, x, y, z, s = 1, turn = 0) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const body = metal(0xc8cdd3, { roughness: 0.22 });
  lathe(g, [[0, 0], [0.5, 0], [0.62, 0.05], [0.64, 0.16], [0.58, 0.26], [0.5, 0.27]], body, 0, 0, 0, 72);
  const face = document.createElement('canvas'); face.width = face.height = 512; const c = face.getContext('2d');
  c.fillStyle = '#fbfaf4'; c.beginPath(); c.arc(256, 256, 256, 0, T2); c.fill(); c.strokeStyle = '#222'; c.lineCap = 'round';
  for (let i = 0; i < 60; i++) { const a = i / 60 * T2, r0 = i % 5 ? 222 : 196; c.lineWidth = i % 5 ? 4 : 10; c.beginPath(); c.moveTo(256 + r0 * sin(a), 256 - r0 * cos(a)); c.lineTo(256 + 240 * sin(a), 256 - 240 * cos(a)); c.stroke(); }
  c.strokeStyle = '#c4342a'; c.lineWidth = 9; c.beginPath(); c.moveTo(256 - 40 * sin(1.047), 256 + 40 * cos(1.047)); c.lineTo(256 + 205 * sin(1.047), 256 - 205 * cos(1.047)); c.stroke(); c.fillStyle = '#222'; c.beginPath(); c.arc(256, 256, 18, 0, T2); c.fill();
  const t = new THREE.CanvasTexture(face); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const d = mesh(g, new THREE.CircleGeometry(0.5, 72), new THREE.MeshStandardMaterial({ map: t, roughness: 0.4 }), 0, 0.272, 0); d.rotation.x = -H;
  torus(g, 0.54, 0.05, body, 0, 0.27, 0).rotation.x = H;
  cyl(g, 0.09, 0.09, 0.2, body, 0, 0.14, -0.72).rotation.x = H;
  cyl(g, 0.13, 0.13, 0.12, matte(0x2a6fb0), 0, 0.14, -0.86).rotation.x = H;
  torus(g, 0.17, 0.035, body, 0, 0.14, -1.04).rotation.x = H;
  for (const q of [-1, 1]) { const b = cyl(g, 0.065, 0.065, 0.2, matte(0x33383f), q * 0.44, 0.14, -0.52); b.rotation.set(H, 0, -q * 0.7); }
  return g;
}
