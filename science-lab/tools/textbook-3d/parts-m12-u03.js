// 중등 1-2 3단원 「태양계」 부품: 계산한 천체 무늬, 태양 표면, 망원경, 천문대, 탐사선.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball } from './parts-water.js';
import { N, cl, ss, mix, noise, fbm } from './parts-land.js';
import { globe, glow, earth } from './parts-s42-u01.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P, PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, hypot, exp, atan2 } = Math;

export const bare = o => (o.traverse(m => { m.userData.noShadow = true; }), o);
export const flatMat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
export function picture(p, w, h, draw, x = 0, y = 0, z = 0, pxW = 1600, o = {}) {
  const q = document.createElement('canvas'); q.width = pxW; q.height = Math.round(pxW * h / w); draw(q.getContext('2d'), q.width, q.height);
  const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = mesh(p, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, ...o }), x, y, z); m.userData.noShadow = true; return m;
}
export const black = (p, w, h, c = 0x04060d, z = -6, y = 0) => bare(mesh(p, new THREE.PlaneGeometry(w, h), flatMat(c), 0, y, z));
export function stars(g, W, H2, n, s0 = 1, big = 3.2) {
  for (let i = 0; i < n; i++) { const x = seed(i + s0) * W, y = seed(i * 1.3 + s0 + 77) * H2, r = 0.7 + big * seed(i + s0 + 31) ** 6; g.fillStyle = `rgba(${['255,255,255', '255,236,208', '208,224,255'][i % 3]},${0.45 + 0.55 * seed(i + s0 + 5)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
}
const radial = (g, x, y, r0, r1, stops) => { const v = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([a, c]) => v.addColorStop(a, c)); g.fillStyle = v; g.beginPath(); g.arc(x, y, r1, 0, 7); g.fill(); };

// ── 태양 원반. spots: [위도, 경도(도), 크기(반지름 비)] 경도 +는 오른쪽(서쪽)
export function sunDisk(g, cx, cy, R, spots = [], { hue = 'white', rot = 0 } = {}) {
  const S = Math.ceil(R * 2) + 4, q = document.createElement('canvas'); q.width = q.height = S; const c = q.getContext('2d'), im = c.createImageData(S, S), d = im.data, D = PI / 180;
  const set = spots.map(([la, lo, r]) => ({ v: [cos(la * D) * sin((lo + rot) * D), sin(la * D), cos(la * D) * cos((lo + rot) * D)], r }));
  const PAL = { white: [[255, 214, 92], [236, 128, 24]], red: [[232, 74, 46], [150, 26, 22]] }[hue];
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const x = (i - S / 2) / R, y = (S / 2 - j) / R, rr = x * x + y * y; if (rr > 1.012) continue; const z = sqrt(Math.max(0, 1 - rr)), mu = z;
    const gr = noise(x * 85 + z * 31, y * 85 - z * 17) - 0.5, big = fbm(x * 7 + z * 3, y * 7 + 4) , limb = 0.28 + 0.72 * mu ** 0.55;
    const col = [0, 1, 2].map(k => mix(PAL[1][k], PAL[0][k], limb) * (1 + 0.13 * gr + 0.12 * big));
    for (const s of set) { const e = hypot(x - s.v[0], y - s.v[1], z - s.v[2]) / s.r * (1 + 0.35 * fbm(x * 40, y * 40)); if (e < 1) { const t = e < 0.5 ? [70, 28, 8] : [170 + 40 * gr, 84 + 20 * gr, 20]; const k = e < 0.42 ? 1 : e < 0.55 ? 0.85 : 0.8 * (1 - ss(0.85, 1, e)); for (let n = 0; n < 3; n++) col[n] = mix(col[n], t[n], k); } }
    const k = (j * S + i) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255 * cl((1.006 - sqrt(rr)) * R / 2);
  }
  c.putImageData(im, 0, 0); g.drawImage(q, cx - S / 2, cy - S / 2);
}

// ── 광구 가까이: 쌀알 무늬와 흑점
export function granules(g, W, H2, spots) {
  const im = g.createImageData(W, H2), d = im.data, C = W / 44, G = C * 1.6, bins = new Map();
  const key = (a, b) => a * 4096 + b, near = (x, y, f) => { const a = Math.floor(x / G), b = Math.floor(y / G); for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const q of bins.get(key(a + u, b + v)) || []) f(q); };
  // 크기가 제각각인 쌀알: 크게 흩어 놓고 서로 너무 가까우면 버린다
  for (let i = 0, n = Math.round(W * H2 / (C * C) * 9); i < n; i++) {
    const x = seed(i * 0.731 + 11) * (W + 2 * C) - C, y = seed(i * 1.377 + 529) * (H2 + 2 * C) - C, size = C * (0.34 + 0.62 * seed(i * 2.11 + 77) ** 1.6 + 0.25 * noise(x / C / 4, y / C / 4));
    let ok = true; near(x, y, q => { if (hypot(x - q[0], y - q[1]) < (size + q[2]) * 0.62) ok = false; }); if (!ok) continue;
    const k = key(Math.floor(x / G), Math.floor(y / G)); if (!bins.has(k)) bins.set(k, []); bins.get(k).push([x, y, size, seed(i + 40)]);
  }
  for (let j = 0; j < H2; j++) for (let i = 0; i < W; i++) {
    const wx = i + C * 0.75 * fbm(i / C / 1.3, j / C / 1.3) + C * 0.3 * fbm(i / C * 2.3 + 5, j / C * 2.3), wy = j + C * 0.75 * fbm(i / C / 1.3 + 9, j / C / 1.3) + C * 0.3 * fbm(i / C * 2.3, j / C * 2.3 + 8);
    let d1 = 1e9, d2 = 1e9, id = 0, sz = C; near(wx, wy, q => { const e = hypot(wx - q[0], wy - q[1]) - q[2] * 0.55; if (e < d1) { d2 = d1; d1 = e; id = q[3]; sz = q[2]; } else if (e < d2) d2 = e; });
    const lane = 0.2 + 0.34 * noise(i / C / 1.7 + 3, j / C / 1.7), edge = ss(0, lane, (d2 - d1) / C), heart = 1 - 0.22 * cl((d1 + sz * 0.55) / sz), grain = noise(i / 4.5, j / 4.5) - 0.5, big = fbm(i / C / 6, j / C / 6 + 2);
    const t = cl(edge * (heart * (0.82 + 0.34 * id) + 0.05) + 0.16 * grain + 0.22 * big);
    let col = t < 0.5 ? [mix(184, 238, t * 2), mix(82, 140, t * 2), mix(8, 20, t * 2)] : [mix(238, 255, t * 2 - 1), mix(140, 214, t * 2 - 1), mix(20, 92, t * 2 - 1)];
    for (const [sx, sy, r] of spots) {
      const dx = i - sx * W, dy = j - sy * H2, an = atan2(dy, dx), R = r * W; if (abs(dx) > R * 1.6 || abs(dy) > R * 1.6) continue;
      const ca = cos(an), sa = sin(an), e = hypot(dx, dy) / R * (1 + 0.42 * fbm(ca * 2.2 + sx * 9, sa * 2.2 + sy * 7) + 0.14 * fbm(ca * 9 + 3, sa * 9));
      if (e > 1.16) continue;
      const sw = an + 0.12 * fbm(dx / R * 3, dy / R * 3), fil = (noise(sw * 26 + sx * 100, e * 4) - 0.5) + 0.75 * (noise(sw * 62 + 7, e * 7) - 0.5) + 0.35 * (noise(dx / 3.5, dy / 3.5) - 0.5);
      const outer = ss(0.5, 1.05, e); let pen = [132 + 130 * fil + 40 * outer, 62 + 92 * fil + 26 * outer, 10 + 24 * fil];
      const ue = e + 0.09 * fil + 0.12 * fbm(dx / R * 5 + 3, dy / R * 5), um = 1 - ss(0.43, 0.55, ue), tex = noise(i / 7, j / 7) - 0.5 + 0.6 * (noise(i / 22, j / 22) - 0.5), dot = ss(0.72, 0.85, noise(i / 6 + 40, j / 6)) * ss(0.12, 0.4, ue);
      pen = pen.map((v, k) => mix(v, [50 + 34 * tex + 60 * dot, 19 + 16 * tex + 26 * dot, 7 + 4 * tex][k], um));
      const w = 1 - ss(0.93, 1.14, e + 0.16 * fil); col = col.map((v, k) => mix(v, pen[k], w));
    }
    const k = (j * W + i) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
}

// ── 개기 일식 때의 대기
export function corona(g, cx, cy, R, { reach = 2.9, prom = true, red = true } = {}) {
  const S = Math.ceil(R * reach * 2), q = document.createElement('canvas'); q.width = q.height = S; const c = q.getContext('2d'), im = c.createImageData(S, S), d = im.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const x = (i - S / 2) / R, y = (j - S / 2) / R, r = hypot(x, y); if (r < 0.98 || r > reach) continue; const a = atan2(y, x), ca = cos(a), sa = sin(a);
    const st = 0.55 + 1.5 * cl(noise(ca * 3.2 + 8, sa * 3.2 + 3) - 0.32) , fine = 0.75 + 0.5 * noise(ca * 26 + 4 + r * 1.4, sa * 26), eq = 0.75 + 0.55 * ca * ca;
    const v = cl((1.05 * exp(-(r - 1) * 5.5) + 0.62 * st * eq * exp(-(r - 1) * 1.7 / (st * eq))) * fine) * (1 - ss(reach * 0.72, reach, r));
    const k = (j * S + i) * 4; d[k] = 236; d[k + 1] = 242; d[k + 2] = 255; d[k + 3] = 255 * v;
  }
  c.putImageData(im, 0, 0); g.drawImage(q, cx - S / 2, cy - S / 2);
  if (red) { g.strokeStyle = 'rgba(255,74,96,.95)'; g.lineWidth = R * 0.022; g.beginPath(); g.arc(cx, cy, R * 1.006, 0, 7); g.stroke(); }
  if (prom) for (const [a, h, w] of [[-0.55, 0.2, 0.13], [2.45, 0.13, 0.09], [3.75, 0.09, 0.07], [1.15, 0.07, 0.1]]) flame(g, cx, cy, R, a, h, w);
  g.fillStyle = '#05060a'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
}
// 홍염: 가장자리에서 솟은 붉은 고리
export function flame(g, cx, cy, R, a, h, w, n = 46) {
  g.save(); g.translate(cx, cy); g.rotate(a); g.lineCap = 'round'; g.shadowColor = 'rgba(255,60,50,.9)'; g.shadowBlur = R * 0.03;
  for (let i = 0; i < n; i++) { const s = seed(i + a * 10), t = seed(i * 2.3 + a), W = w * (0.55 + 0.55 * s) * R, Hh = h * (0.6 + 0.55 * t) * R; g.strokeStyle = `rgba(${235 + 20 * s},${50 + 110 * t * t},${50 + 40 * s},${0.3 + 0.5 * seed(i + 7)})`; g.lineWidth = R * (0.004 + 0.012 * seed(i + 3)); g.beginPath(); g.moveTo(R * 0.985, -W); g.bezierCurveTo(R + Hh * 1.45, -W * (1.3 - s), R + Hh * 1.25, W * (1.2 - t * 0.6), R * 0.985, W * (0.6 + 0.4 * s)); g.stroke(); }
  g.restore();
}

// ── 작은 천체와 그 밖의 공 무늬
function skin(f, w = 1024, h = 512) {
  const d = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++) { const la = ((j + 0.5) / h - 0.5) * PI; for (let i = 0; i < w; i++) { const lo = ((i + 0.5) / w - 0.5) * 2 * PI, x = cos(la) * sin(lo), y = sin(la), z = cos(la) * cos(lo), c = f(x, y, z, la, lo), k = (j * w + i) * 4; for (let q = 0; q < 3; q++) d[k + q] = Math.max(0, Math.min(255, c[q])); d[k + 3] = 255 * cl(c[3] ?? 0.5); } }
  const t = new THREE.DataTexture(d, w, h); t.wrapS = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
const n3 = (x, y, z, k = 1) => (noise(x * k + 13, y * k) + noise(y * k + 5, z * k + 7) + noise(z * k + 2, x * k + 19)) / 3;
const f3 = (x, y, z, k = 1) => (n3(x, y, z, k) * 4 + n3(x, y, z, k * 2.2) * 2 + n3(x, y, z, k * 4.6)) / 7;
const craterList = (n, s0, a, b) => N(n, i => { const y = 2 * seed(i + s0) - 1, an = 2 * PI * seed(i * 1.7 + s0 + 9), r = sqrt(1 - y * y); return [r * cos(an), y, r * sin(an), a + (b - a) * seed(i + s0 + 40) ** 4]; });
const dent = (list, x, y, z) => { let hg = 0, v = 0; for (const [a, b, c, r] of list) { const d = hypot(x - a, y - b, z - c) / r; if (d < 1.4) { hg += d < 1 ? -0.14 * (1 - d * d) + 0.05 * ss(0.75, 1, d) : 0.05 * (1 - ss(1, 1.4, d)); v += d < 1 ? -6 * (1 - d) : 8 * (1.4 - d); } } return [hg, v]; };
const hex = c => [(c >> 16) & 255, (c >> 8) & 255, c & 255], lerp3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export function mars(p, x, y, z, r, o = {}) {
  const PT = craterList(110, 91, 0.02, 0.11), D = PI / 180;
  const map = skin((u, v, w, la, lo) => {
    const a = f3(u, v, w, 2.4) - 0.5, b = f3(u, v, w, 9) - 0.5, [hg, dv] = dent(PT, u, v, w); let c = lerp3(hex(0xbd5f33), hex(0xe08f58), cl(0.5 + 2.2 * b));
    c = lerp3(c, hex(0x7a4430), 0.75 * ss(0.03, 0.17, a + 0.35 * b - 0.04 * v));
    const L = lo / D, B = la / D, t = (L + 38) / 76;
    if (t > 0 && t < 1) { const line = -7 - 6 * t + 3 * sin(t * 9) + 16 * b + 7 * a, wide = 0.5 + 2.4 * sin(t * PI), e = abs(B - line) / wide, br = abs(B - line - 4.5 * sin(t * PI) - 8 * a) / (wide * 0.45); c = lerp3(c, hex(0x6a2e18), 0.82 * (1 - ss(0.5, 1.25, e))); if (t < 0.6) c = lerp3(c, hex(0x6a2f1c), 0.7 * (1 - ss(0.4, 1.2, br))); c = lerp3(c, hex(0xf0b07c), 0.45 * (1 - ss(0.1, 0.55, abs(e - 1.45)))); }
    c = lerp3(c, hex(0xfaf6f0), cl(ss(1.2, 1.26, la + 0.14 * b) + ss(1.3, 1.36, -la + 0.14 * b)));
    return [...c.map(q => q + 0.6 * dv), 0.5 + 0.5 * hg + 0.2 * b];
  }, 2048, 1024);
  return globe(p, x, y, z, r, map, { kind: 0, bump: 1.3, gain: 1.08, ...o });
}
export function venus(p, x, y, z, r, o = {}) {
  const map = skin((u, v, w) => { const k = f3(u, v * 2.2 + 0.5 * abs(u), w, 2) - 0.5; return [...lerp3(hex(0xe6c98c), hex(0xf6e8bd), cl(0.55 + 1.3 * k)), 0.5]; });
  return globe(p, x, y, z, r, map, { kind: 1, ...o });
}
const HEART = [[-3, 20], [-8, 30], [-15, 34], [-23, 35], [-29, 29], [-32, 21], [-30, 13], [-31, 6], [-26, -3], [-22, -11], [-15, -16], [-10, -24], [-3, -28], [3, -21], [6, -13], [13, -12], [19, -6], [27, -4], [30, 3], [36, 10], [33, 17], [36, 22], [28, 27], [21, 25], [15, 28], [8, 21], [3, 19]];
const inPoly = (x, y, P0) => { let inside = false, near = 1e9; for (let i = 0, j = P0.length - 1; i < P0.length; j = i++) { const [ax, ay] = P0[i], [bx, by] = P0[j]; if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside; const vx = bx - ax, vy = by - ay, t = cl(((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy)); near = Math.min(near, hypot(x - ax - vx * t, y - ay - vy * t)); } return inside ? near : -near; };
export function pluto(p, x, y, z, r, o = {}) {
  const PT = craterList(170, 71, 0.018, 0.12), D = PI / 180;
  const cells = N(150, i => [-34 + 38 * seed(i + 611), -28 + 62 * seed(i * 1.9 + 87)]);
  const map = skin((u, v, w, la, lo) => {
    const a = f3(u, v, w, 3) - 0.5, b = f3(u, v, w, 11) - 0.5, fine = n3(u, v, w, 60) - 0.5; let c = lerp3(hex(0x8d6a50), hex(0xbc9d7c), cl(0.5 + 2.2 * a + 0.6 * b));
    const L = lo / D + 34 * a * 0.6, B = la / D + 26 * b;
    c = lerp3(c, hex(0x5f3827), (1 - ss(0.7, 1.2, hypot((L + 62) / 46, (B + 9) / 15) + 0.9 * a + 0.7 * b)) * 0.94);
    c = lerp3(c, hex(0x9a735a), ss(48, 70, B) * 0.6); c = lerp3(c, hex(0xd8c4a6), 0.5 * ss(0.03, 0.2, b - a) * ss(20, 55, B));
    const WL = lo / D + 14 * (n3(u, v, w, 7) - 0.5) + 7 * (n3(u, v, w, 17) - 0.5) + 3 * fine, WB = la / D + 14 * (n3(u + 3, v, w, 7) - 0.5) + 7 * (n3(u, v + 3, w, 17) - 0.5) + 3 * (n3(u, v, w + 2, 60) - 0.5);
    const dist = abs(WL) < 46 && abs(WB - 3) < 42 ? inPoly(WL, WB, HEART) : -20, west = 1 - ss(0, 9, WL + 8 * b), heart = ss(-2.8 - 6 * (1 - west), 1.6 + 4 * (1 - west), dist + 7 * (f3(u + 5, v, w, 13) - 0.5));
    const hills = (1 - ss(1, 6.5, abs(dist + 2.5))) * west * ss(0.42, 0.66, n3(u, v, w, 22));
    const [hg, dv] = dent(PT, u, v, w);
    c = c.map(q => q + dv * (1 - heart * 0.93) + 26 * b + 12 * fine);
    let ice = lerp3(hex(0xd9cbb2), hex(0xf4ecde), cl(0.55 + 2.4 * a + 1.2 * b)), trough = 0;
    if (heart > 0.02 && west > 0.02) { let d1 = 1e9, d2 = 1e9, id = 0; const qx = lo / D + 5 * (n3(u, v, w, 14) - 0.5), qy = la / D + 5 * (n3(u + 1, v, w, 14) - 0.5); for (let i = 0; i < cells.length; i++) { const e = hypot(qx - cells[i][0], qy - cells[i][1]); if (e < d1) { d2 = d1; d1 = e; id = i; } else if (e < d2) d2 = e; } trough = (1 - ss(0, 1.5, d2 - d1)) * west * cl(0.25 + 1.6 * (n3(u, v, w, 9) - 0.3)); ice = ice.map(q => q + 4 * (seed(id + 5) - 0.5) * west); }
    else ice = lerp3(ice, hex(0xc9b193), (1 - west) * ss(-0.02, 0.14, b - a) * 0.8);
    ice = lerp3(ice, hex(0xcdb99f), trough * 0.3 * ss(0.4, 0.62, n3(u + 2, v, w, 5))).map(q => q + 9 * fine);
    c = lerp3(c, ice, heart * (0.95 - 0.16 * (1 - west)));
    c = lerp3(c, lerp3(hex(0x6e4f3d), hex(0xd2bfa4), cl(0.5 + 2.6 * (f3(u, v, w, 20) - 0.5))), hills * 0.8);
    return [...c, 0.5 + (hg * (1 - heart) + 0.22 * b * (1 - heart) - 0.018 * trough * heart + 0.02 * fine + 0.16 * hills * (f3(u, v, w, 20) - 0.35))];
  }, 2048, 1024);
  return globe(p, x, y, z, r, map, { kind: 0, bump: 1.6, gain: 0.98, ...o });
}
export function ceres(p, x, y, z, r) {
  const PT = craterList(420, 33, 0.025, 0.2);
  const map = skin((u, v, w) => { const [hg, dv] = dent(PT, u, v, w), m = 112 + 60 * (f3(u, v, w, 4) - 0.5) + 40 * (f3(u, v, w, 13) - 0.5) + dv; let c = [m * 1.02, m, m * 0.97]; const e = hypot(u + 0.2, v - 0.3, w - 0.93) / 0.075; if (e < 1) c = lerp3(c, [252, 250, 244], 1 - ss(0.2, 1, e + 0.5 * (n3(u, v, w, 30) - 0.5))); return [...c, 0.5 + hg]; });
  return globe(p, x, y, z, r, map, { kind: 0, bump: 4, gain: 1.15 });
}
export function whiteBall(p, x, y, z, r, sun) {
  const map = skin((u, v, w) => { const m = 236 + 26 * (n3(u, v, w, 40) - 0.5); return [m, m - 2, m - 8, n3(u, v, w, 30)]; }, 512, 256);
  return globe(p, x, y, z, r, map, { kind: 0, bump: 0.4, sun, dark: 0.3, night: [0.04, 0.04, 0.05], gain: 1.04 });
}
export function thinRings(p, x, y, z, r, rz, open = 0.42) {
  const g = grp(p, x, y, z); g.rotation.order = 'YXZ'; g.rotation.set(0, open, rz);
  const band = (k0, k1, c, o) => { const m = mesh(g, new THREE.RingGeometry(r * k0, r * k1, 220, 1), flatMat(c, { transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = H; m.userData.noShadow = true; };
  band(1.42, 2.02, 0x8fa4b4, 0.05);
  for (const [k, w, o, c] of [[1.43, 0.012, 0.75, 0x6d8294], [1.52, 0.008, 0.6, 0x7b8f9f], [1.59, 0.02, 0.8, 0x5f7486], [1.69, 0.008, 0.65, 0x7b8f9f], [1.77, 0.01, 0.7, 0x6d8294], [1.99, 0.046, 0.95, 0x536779]]) band(k - w / 2, k + w / 2, c, o);
  g.updateMatrixWorld(true);
  return { g, point: (a, k = 1.99) => g.localToWorld(new THREE.Vector3(r * k * cos(a), 0, r * k * sin(a))).toArray() };
}
export function stoneGeo(sd, { seg = 360, c = 0x8d7f6f, craters = 110 } = {}) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.62)), a = g.attributes.position, col = [], base = new THREE.Color(c), q = new THREE.Color();
  const cuts = N(13, i => { const y = 2 * seed(i + sd * 31) - 1, an = 2 * PI * seed(i * 1.7 + sd * 13), rr = sqrt(1 - y * y); return [rr * cos(an), y, rr * sin(an), 0.74 + 0.2 * seed(i + sd * 7)]; });
  const big = craterList(9, sd * 17 + 3, 0.2, 0.55), small = craterList(craters, sd * 29 + 11, 0.035, 0.2);
  for (let i = 0; i < a.count; i++) {
    let u = a.getX(i), v = a.getY(i), w = a.getZ(i); const m = hypot(u, v, w); u /= m; v /= m; w /= m;
    let k = 0.72 + 0.62 * f3(u + sd, v, w, 1.4);
    for (const [e, f, h, lim] of cuts) { const t = (u * e + v * f + w * h); if (t > 0) { const over = k * t - lim; if (over > -0.05) k -= (over > 0.05 ? over : (over + 0.05) ** 2 / 0.2) / t * 0.82; } }
    const rough = f3(u, v, w, 5) - 0.5, ridge = 0.5 - abs(n3(u, v, w, 9) - 0.5) * 2;
    k += 0.14 * rough + 0.035 * ridge + 0.035 * (f3(u + 2, v, w, 14) - 0.5) + 0.012 * (n3(u, v, w, 46) - 0.5);
    let tone = 0;
    for (const list of [big, small]) for (const [e, f, h, r] of list) { const d0 = hypot(u - e, v - f, w - h) / r; if (d0 > 1.7) continue; const d = d0 * (1 + 0.5 * (n3(u, v, w, 2.4 / r) - 0.5)), depth = 0.3 * r * (list === big ? 0.85 : 1); if (d < 1) { k -= depth * (1 - d * d) ** 0.8; tone -= 0.2 * (1 - d * d); } const rim = exp(-(((d - 1.03) / 0.17) ** 2)); k += 0.34 * depth * rim; tone += 0.2 * rim * (d > 0.94 ? 1 : 0.4); }
    a.setXYZ(i, u * k, v * k, w * k);
    q.copy(base).multiplyScalar(cl(0.98 + tone + 1.2 * (f3(u + 4, v, w, 4) - 0.5) + 0.55 * (n3(u, v, w, 24) - 0.5) + 0.35 * (n3(u, v, w, 70) - 0.5), 0.35, 1.5)); q.r *= 1 + 0.1 * (n3(u + 8, v, w, 2) - 0.5); col.push(q.r, q.g, q.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
export function asteroidStone(p, x, y, z, s, sd = 1, st = [1.35, 0.85, 1], c = 0x8d7f6f, geo = null) {
  const m = mesh(p, geo || stoneGeo(sd, { c }), matte(0xffffff, { vertexColors: true, roughness: 0.96 }), x, y, z); m.scale.set(s * st[0], s * st[1], s * st[2]); m.rotation.set(0.3, sd * 1.7, 0.35); return m;
}

// ── 굴절 망원경. 통은 +x가 대물렌즈 쪽. 돌려주는 자리는 장면 좌표
const DK = 0x2f353d;
export function scope(p, x, y, z, { turn = -0.3, up = 0.55, proj = false, filter = false, finder = true, weight = true, s = 1, disk = null } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(s);
  const D = metal(DK, { roughness: 0.42 }), al = metal(0xc3cad2, { roughness: 0.28 }), wh = paint(0xf6f3ea, { roughness: 0.28 }), gr = paint(0x2f6b4a), br = metal(0xd2a545, { roughness: 0.3 });
  const feet = [];
  N(3, i => { const a = i * 2 * PI / 3 + 0.55, f = [1.25 * cos(a), 0.04, 1.25 * sin(a)], top = [0.16 * cos(a), 2.3, 0.16 * sin(a)], mid = f.map((v, k) => mix(v, top[k], 0.45));
    line(g, top, mid, al, 0.075); line(g, mid, f, al, 0.05); ball(g, ...mid, 0.1, 0.11, 0.1, D); ball(g, f[0], 0.045, f[2], 0.1, 0.06, 0.1, D); feet.push(f);
    line(g, [0, 1.12, 0], f.map((v, k) => mix(v, top[k], 0.44)), D, 0.025); });
  cyl(g, 0.34, 0.34, 0.05, D, 0, 1.13, 0); torus(g, 0.34, 0.025, D, 0, 1.17, 0).rotation.x = H;
  cyl(g, 0.24, 0.26, 0.22, D, 0, 2.36, 0); cyl(g, 0.14, 0.17, 0.3, gr, 0, 2.58, 0);
  const pivot = [0, 2.86, 0]; ball(g, ...pivot, 0.2, 0.2, 0.2, D); const knobA = cyl(g, 0.11, 0.11, 0.1, br, 0, 2.86, 0.22); knobA.rotation.x = H;
  if (weight) { const end = [0.62, 2.12, 0.7]; line(g, pivot, end, al, 0.045); const w = grp(g, 0.48, 2.29, 0.54); w.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-0.62, 0.74, -0.7).normalize()); cyl(w, 0.24, 0.24, 0.26, D, 0, 0, 0); torus(w, 0.242, 0.015, al, 0, 0, 0).rotation.x = H; ball(g, ...end, 0.07, 0.07, 0.07, br); }
  const h = grp(g, 0, 3.12, 0); h.rotation.z = up;
  const t = (r1, r2, l, m, q, yy = 0, zz = 0) => { const k = cyl(h, r1, r2, l, m, q, yy, zz); k.rotation.z = -H; return k; };
  box(h, 0.9, 0.09, 0.22, D, 0, -0.27, 0, 0.03); for (const q of [-0.35, 0.35]) torus(h, 0.245, 0.04, D, q, 0, 0).rotation.y = H;
  t(0.23, 0.23, 2.5, wh, 0.1); t(0.285, 0.285, 0.55, wh, 1.6); t(0.295, 0.295, 0.07, gr, 1.36); t(0.295, 0.295, 0.05, gr, 1.86); t(0.245, 0.245, 0.012, paint(0x15202c), 1.87); 
  const lens = mesh(h, new THREE.SphereGeometry(0.235, 40, 20, 0, 2 * PI, 0, H * 0.6), paint(0x6fb7cf, { roughness: 0.05, metalness: 0.3 }), 1.72, 0, 0); lens.rotation.z = -H; lens.scale.y = 0.45; torus(h, 0.25, 0.025, D, 1.885, 0, 0).rotation.y = H;
  t(0.2, 0.23, 0.14, D, -1.22); t(0.14, 0.14, 0.36, D, -1.45); t(0.09, 0.09, 0.22, al, -1.68);
  const fk = cyl(h, 0.09, 0.09, 0.1, br, -1.42, -0.12, 0.2); fk.rotation.x = H; line(h, [-1.42, -0.12, -0.24], [-1.42, -0.12, 0.2], al, 0.025);
  let eyeX = -2.02, eyeY = 0;
  if (proj) { t(0.11, 0.11, 0.3, D, -1.92); t(0.135, 0.135, 0.1, D, -2.08); eyeX = -2.0; }
  else { const dg = box(h, 0.24, 0.24, 0.24, D, -1.86, 0, 0, 0.05); cyl(h, 0.085, 0.085, 0.26, al, -1.86, 0.22, 0); cyl(h, 0.13, 0.11, 0.18, D, -1.86, 0.42, 0); torus(h, 0.11, 0.035, paint(0x15202c), -1.86, 0.52, 0).rotation.x = H; eyeX = -1.86; eyeY = 0.45; }
  if (finder) { for (const q of [-0.75, -0.3]) box(h, 0.06, 0.24, 0.06, D, q, 0.31, 0, 0.01); t(0.085, 0.085, 0.85, D, -0.52, 0.47); t(0.11, 0.09, 0.18, D, -0.04, 0.47); t(0.06, 0.06, 0.14, al, -1.0, 0.47); t(0.09, 0.09, 0.01, paint(0x6fb7cf, { roughness: 0.05 }), 0.06, 0.47); if (proj) t(0.125, 0.125, 0.09, paint(0xc2452e), 0.09, 0.47); }
  if (filter) { t(0.33, 0.33, 0.16, D, 1.93); t(0.29, 0.29, 0.02, metal(0xe9d9a0, { roughness: 0.04, metalness: 1 }), 2.015); torus(h, 0.31, 0.022, br, 2.01, 0, 0).rotation.y = H; }
  let plate = null;
  if (proj) {
    for (const zz of [-0.2, 0.2]) line(h, [-1.3, -0.14, zz], [-3.25, -0.56, zz], al, 0.028);
    plate = grp(h, -3.27, 0, 0); box(plate, 0.07, 1.3, 1.3, matte(0x6d5a44), -0.04, 0, 0, 0.02);
    const face = picture(plate, 1.18, 1.18, (c, W) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, W, W); (disk || (() => {}))(c, W); }, 0.005, 0, 0, 600); face.rotation.y = H;
    const shade = grp(h, -1.05, 0, 0); box(shade, 0.05, 1.2, 1.2, matte(0x4a5560), 0, 0, 0, 0.02); torus(shade, 0.25, 0.035, D, 0.04, 0, 0).rotation.y = H;
  }
  g.updateMatrixWorld(true);
  const W = (o, v) => o.localToWorld(new THREE.Vector3(...v)).toArray();
  const out = { obj: W(h, [filter ? 2.02 : 1.87, 0, 0]), dew: W(h, [1.6, 0.27, 0]), tube: W(h, [0.55, 0, 0.23]), eye: W(h, [eyeX, eyeY, 0]), focus: W(h, [-1.42, -0.12, 0.26]), mount: W(g, pivot), tripod: W(g, [mix(feet[0][0], 0, 0.25), 0.62, mix(feet[0][2], 0, 0.25)]) };
  if (finder) out.finder = W(h, [-0.5, 0.52, 0]); if (weight) out.weight = W(g, [0.48, 2.29, 0.62]); if (plate) { out.plate = W(plate, [0, 0, 0]); out.plateTop = W(plate, [0, 0.6, 0]); out.shade = W(h, [-1.05, 0.55, 0.4]); }
  return out;
}

export function dome(p, x, y, z, { r = 1.6, face = 0.35 } = {}) {
  const g = grp(p, x, y, z), wall = matte(0xd8d4c8), roof = metal(0xdfe4ea, { roughness: 0.34, metalness: 0.55, side: THREE.DoubleSide }), D = matte(0x3a4250);
  cyl(g, r, r * 1.03, r * 1.05, wall, 0, r * 0.52, 0, 64); torus(g, r * 1.02, r * 0.055, D, 0, r * 1.06, 0).rotation.x = H; torus(g, r * 1.05, r * 0.05, matte(0x8a857a), 0, 0.06, 0).rotation.x = H;
  const gap = 0.62, dm = mesh(g, new THREE.SphereGeometry(r, 80, 40, H + gap / 2, 2 * PI - gap, 0, H), roof, 0, r * 1.08, 0); dm.rotation.y = face;
  const inner = mesh(g, new THREE.SphereGeometry(r * 0.96, 40, 24, 0, 2 * PI, 0, H), flatMat(0x1b1410, { side: THREE.BackSide }), 0, r * 1.08, 0); bare(inner);
  const s = grp(g, 0, r * 1.08, 0); s.rotation.y = face;
  for (const k of [-1, 1]) { const pts = N(30, i => { const a = i / 29 * H * 1.02, q = r * 1.012; return [sin(k * gap / 2) * q * cos(a), q * sin(a), cos(k * gap / 2) * q * cos(a)]; }); tube(s, pts, r * 0.03, D); }
  N(9, i => { const a = -2.6 + i * 0.66; if (abs(a) < 0.5) return; const pts = N(24, k => { const b = k / 23 * H, q = r * 1.006; return [sin(a) * q * cos(b), q * sin(b), cos(a) * q * cos(b)]; }); tube(s, pts, r * 0.008, matte(0x9aa4ae)); });
  const t = grp(s, 0, r * 0.12, 0); t.rotation.x = -0.72; const c = (a, b, l, m, q) => { const k = cyl(t, a, b, l, m, 0, 0, q, 40); k.rotation.x = H; };
  c(r * 0.17, r * 0.17, r * 1.5, paint(0xf6f3ea), r * 0.62); c(r * 0.21, r * 0.21, r * 0.3, paint(0x2f6b4a), r * 1.38); c(r * 0.185, r * 0.185, r * 0.02, paint(0x101826), r * 1.54);
  const d = grp(g, 0, 0, 0); d.rotation.y = face; box(d, r * 0.36, r * 0.62, 0.08, matte(0x5a4332), 0, r * 0.31, r * 1.02, 0.02); ball(d, r * 0.11, r * 0.3, r * 1.07, 0.035, 0.035, 0.035, metal(0xd2a545));
  for (const a of [-0.75, 0.75]) { const w = grp(g, 0, 0, 0); w.rotation.y = face + a; bare(box(w, r * 0.27, r * 0.27, 0.06, flatMat(0xffd577), 0, r * 0.6, r * 1.02, 0.01)); box(w, 0.03, r * 0.27, 0.08, D, 0, r * 0.6, r * 1.025); box(w, r * 0.27, 0.03, 0.08, D, 0, r * 0.6, r * 1.025); bare(glow(w, 0, r * 0.6, r * 1.1, r * 0.9, 'rgba(255,200,110,', 0.35)); }
  return g;
}
export function binoculars(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const bk = matte(0x2b3138, { roughness: 0.55 }), rb = matte(0x3f5a4a, { roughness: 0.8 }), al = metal(0xc3cad2, { roughness: 0.3 }), ob = {};
  for (const k of [-1, 1]) {
    const q = grp(g, k * 0.82, 0, 0); const c = (a, b, l, m, zz, yy = 0, xx = 0) => { const t = cyl(q, a, b, l, m, xx, yy, zz, 56); t.rotation.x = H; return t; };
    c(0.62, 0.62, 0.9, bk, 0.95); c(0.66, 0.66, 0.14, al, 1.44); c(0.53, 0.53, 0.02, paint(0x4d86b8, { roughness: 0.04, metalness: 0.45 }), 1.52); torus(q, 0.6, 0.055, bk, 0, 0, 1.52);
    c(0.62, 0.48, 0.35, bk, 0.32); box(q, 0.92, 0.86, 1.0, rb, -k * 0.1, 0.02, -0.3, 0.3); c(0.3, 0.3, 0.55, bk, -1.05, 0.04, -k * 0.2); c(0.37, 0.32, 0.36, rb, -1.42, 0.04, -k * 0.2); torus(q, 0.3, 0.07, bk, -k * 0.2, 0.04, -1.62);
    ob['obj' + (k < 0 ? 'L' : 'R')] = [x + k * 0.82 * s, y, z + 1.55 * s]; ob['eye' + (k < 0 ? 'L' : 'R')] = [x + k * 0.62 * s, y + 0.04 * s, z - 1.6 * s];
  }
  box(g, 0.75, 0.2, 0.55, bk, 0, 0.12, -0.3, 0.08); box(g, 0.45, 0.16, 0.4, bk, 0, 0.1, 0.55, 0.07); const w = cyl(g, 0.24, 0.24, 0.42, al, 0, 0.36, -0.3, 40); w.rotation.z = H; N(14, i => torus(g, 0.242, 0.012, bk, -0.19 + i * 0.029, 0.36, -0.3).rotation.y = H);
  return { ...ob, knob: [x, y + 0.6 * s, z - 0.3 * s] };
}

// 구겨진 단열 덮개(금빛 막)의 요철
function foilTex() {
  const q = document.createElement('canvas'); q.width = q.height = 512; const g = q.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { const x = seed(i + 1) * 512, y = seed(i * 1.9 + 3) * 512, r = 8 + 44 * seed(i + 5) ** 2, v = g.createLinearGradient(x - r, y - r, x + r, y + r), k = 60 + 140 * seed(i + 7); v.addColorStop(0, `rgb(${k},${k},${k})`); v.addColorStop(1, `rgb(${255 - k},${255 - k},${255 - k})`); g.globalAlpha = 0.45; g.fillStyle = v; g.beginPath(); for (let n = 0; n < 4; n++) { const a = n * 1.57 + seed(i + n * 31) * 1.2, rr = r * (0.5 + seed(i * 3 + n)); g.lineTo(x + rr * cos(a), y + rr * sin(a)); } g.fill(); }
  const t = new THREE.CanvasTexture(q); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.8, 0.8); return t;
}
export function probe(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const foil = foilTex();
  const gold = metal(0xc99b45, { roughness: 0.36, metalness: 0.9, bumpMap: foil, bumpScale: 3 }), black = matte(0x1d2026, { roughness: 0.55, bumpMap: foil, bumpScale: 1.6 }), wh = paint(0xeeebe2, { roughness: 0.5, side: THREE.DoubleSide }), D = metal(0x363c44, { roughness: 0.45 }), al = metal(0xc8ced6, { roughness: 0.3 }), lens = paint(0x2d4a78, { roughness: 0.04, metalness: 0.5 });
  const pts = [[-1.3, 0.85], [1.3, 0.85], [1.45, 0.6], [0.2, -1.3], [-0.2, -1.3], [-1.45, 0.6]];
  const sh = new THREE.Shape(); pts.forEach(([a, b], i) => i ? sh.lineTo(a, -b) : sh.moveTo(a, -b));
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.56, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }); geo.rotateX(-H); geo.translate(0, -0.28, 0); geo.computeVertexNormals(); mesh(g, geo, gold);
  for (let i = 0; i < pts.length; i++) { const [a, c] = pts[i], [d, e] = pts[(i + 1) % pts.length]; for (const yy of [-0.29, 0.29]) line(g, [a, yy, c], [d, yy, e], al, 0.022); line(g, [a, -0.29, c], [a, 0.29, c], al, 0.02);
    const L = hypot(d - a, e - c); for (let k = 1; k < L / 0.16; k++) { const t = k * 0.16 / L; for (const yy of [-0.29, 0.29]) ball(g, mix(a, d, t), yy, mix(c, e, t), 0.028, 0.028, 0.028, al); } }
  // 앞면의 관측 장비: 망원 카메라, 색 카메라 상자, 분광기, 별 추적기, 추력기
  const zc = (r1, r2, l, m, xx, yy, zz, n = 40) => { const k = cyl(g, r1, r2, l, m, xx, yy, zz, n); k.rotation.x = H; return k; };
  zc(0.2, 0.2, 0.3, D, -0.8, 0.02, 1.02); zc(0.23, 0.23, 0.07, al, -0.8, 0.02, 1.17); zc(0.17, 0.17, 0.02, lens, -0.8, 0.02, 1.21); torus(g, 0.175, 0.025, black, -0.8, 0.02, 1.215);
  box(g, 0.56, 0.4, 0.26, black, 0.1, -0.02, 1.02, 0.04); zc(0.13, 0.13, 0.1, D, -0.02, -0.02, 1.19); zc(0.095, 0.095, 0.02, lens, -0.02, -0.02, 1.25); box(g, 0.16, 0.2, 0.06, al, 0.26, -0.02, 1.18, 0.01);
  box(g, 0.3, 0.2, 0.2, al, 0.72, -0.1, 1.0, 0.03); box(g, 0.14, 0.06, 0.02, black, 0.72, -0.1, 1.11, 0.005);
  for (const q of [0.95, 1.18]) { const c = grp(g, q, 0.14, 0.96); c.rotation.set(-0.3, 0.2, 0); cyl(c, 0.075, 0.075, 0.2, D, 0, 0, 0.06, 24).rotation.x = H; cyl(c, 0.055, 0.055, 0.02, lens, 0, 0, 0.17, 24).rotation.x = H; }
  for (const [a, c] of [[1.3, 0.8], [-1.3, 0.8], [1.3, 0.55], [-1.3, 0.55], [0, -1.15]]) { box(g, 0.14, 0.12, 0.14, D, a, -0.36, c, 0.02); cyl(g, 0.02, 0.07, 0.12, al, a, -0.47, c, 20); }
  // 접시 안테나
  cyl(g, 0.46, 0.6, 0.3, black, 0, 0.45, 0, 48); torus(g, 0.53, 0.02, al, 0, 0.46, 0).rotation.x = H;
  const R = 1.55, yd = r => 0.66 + r * r * 0.19;
  lathe(g, N(28, i => { const r = 0.02 + i / 27 * (R - 0.02); return [r, yd(r)]; }), wh); lathe(g, N(28, i => { const r = 0.02 + i / 27 * (R - 0.02); return [r, yd(r) - 0.05]; }), matte(0xb9b4a8, { side: THREE.DoubleSide }));
  torus(g, R, 0.04, al, 0, yd(R) - 0.025, 0).rotation.x = H;
  for (const r of [0.55, 1.05]) torus(g, r, 0.009, matte(0xbdb9ae), 0, yd(r) + 0.006, 0).rotation.x = H;
  for (let i = 0; i < 12; i++) { const a = i * PI / 6; tube(g, [0.1, 0.55, 1.05, 1.52].map(r => [r * cos(a), yd(r) + 0.006, r * sin(a)]), 0.008, matte(0xbdb9ae)); }
  for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + 0.5, q = 1.18; line(g, [q * cos(a), yd(q), q * sin(a)], [0.17 * cos(a), 1.76, 0.17 * sin(a)], al, 0.025); }
  lathe(g, [[0, 1.68], [0.22, 1.76], [0.24, 1.8], [0, 1.8]], al); cyl(g, 0.05, 0.05, 0.24, al, 0, 1.92, 0); lathe(g, [[0, 2.02], [0.08, 2.04], [0.15, 2.14], [0.14, 2.15], [0.06, 2.07], [0, 2.06]], wh);
  // 원자력 전지: 방열 날개가 달린 검은 통
  const rt = grp(g, -1.42, 0, 0.55); rt.rotation.y = 0.2; for (const [yy, zz] of [[0.14, 0], [-0.14, 0.12], [-0.14, -0.12]]) line(rt, [0.12, 0, 0], [-0.55, yy, zz], al, 0.035);
  const tube1 = (r, l, m, xx) => { const c = cyl(rt, r, r, l, m, xx, 0, 0, 40); c.rotation.z = H; return c; };
  tube1(0.23, 1.45, black, -1.25); for (const q of [-0.52, -1.98]) tube1(0.26, 0.09, al, q); tube1(0.14, 0.08, D, -2.06);
  for (let i = 0; i < 8; i++) { const a = i * PI / 4 + 0.2, f = box(rt, 1.3, 0.025, 0.2, matte(0x444b55, { roughness: 0.4, metalness: 0.5 }), -1.25, 0.31 * sin(a), 0.31 * cos(a), 0.006); f.rotation.x = -a; }
  g.updateMatrixWorld(true); const W = v => g.localToWorld(new THREE.Vector3(...v)).toArray();
  return { dish: W([0.7, 0.8, 0.5]), body: W([0.6, 0, 0.9]), power: W([-2.7, 0, 0.3]), camera: W([-0.8, 0.02, 1.22]) };
}

export function rover(p, x, y, z, s = 1, turn = -0.55) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const al = metal(0xaab2bb, { roughness: 0.35 }), D = matte(0x33383f, { roughness: 0.7 }), wh = paint(0xeeebe2, { roughness: 0.5 }), gold = metal(0xcfa03e, { roughness: 0.4 });
  const wheel = (a, c) => { const w = grp(g, a, 0.42, c); const t = cyl(w, 0.42, 0.42, 0.36, matte(0x565d66, { roughness: 0.6 }), 0, 0, 0, 48); t.rotation.x = H; N(16, i => { const q = i * PI / 8, b = box(w, 0.05, 0.05, 0.37, al, 0.42 * cos(q), 0.42 * sin(q), 0, 0.01); b.rotation.z = q; }); const hub = cyl(w, 0.14, 0.14, 0.4, al, 0, 0, 0); hub.rotation.x = H; N(6, i => { const q = i * PI / 3; line(w, [0, 0, c > 0 ? 0.19 : -0.19], [0.36 * cos(q), 0.36 * sin(q), c > 0 ? 0.19 : -0.19], al, 0.022); }); };
  for (const c of [-1.05, 1.05]) { for (const a of [-1.35, 0.05, 1.4]) wheel(a, c); const k = c * 0.86; line(g, [-0.2, 1.22, k], [1.4, 0.62, k], al, 0.07); line(g, [-0.2, 1.22, k], [-0.75, 0.82, k], al, 0.07); line(g, [-0.75, 0.82, k], [-1.35, 0.45, k], al, 0.06); line(g, [-0.75, 0.82, k], [0.05, 0.45, k], al, 0.06); for (const a of [-1.35, 0.05, 1.4]) line(g, [a, 0.42, k], [a, 0.42, c * 0.95], al, 0.06); ball(g, -0.2, 1.22, k, 0.11, 0.11, 0.11, D); }
  box(g, 2.5, 0.55, 1.45, wh, 0, 1.4, 0, 0.1); box(g, 2.56, 0.08, 1.52, al, 0, 1.7, 0, 0.02); box(g, 2.1, 0.14, 1.47, gold, 0, 1.2, 0, 0.03);
  line(g, [0.85, 1.7, -0.3], [0.85, 2.95, -0.3], wh, 0.08); box(g, 0.34, 0.3, 0.66, wh, 0.88, 3.08, -0.3, 0.07); for (const q of [-0.5, -0.1]) { const e = cyl(g, 0.085, 0.085, 0.08, D, 1.07, 3.1, q); e.rotation.z = H; const l = cyl(g, 0.055, 0.055, 0.02, paint(0x6fb7cf, { roughness: 0.04 }), 1.115, 3.1, q); l.rotation.z = H; }
  const dish = cyl(g, 0.36, 0.36, 0.05, wh, -0.2, 2.1, 0.35, 6); dish.rotation.set(0.6, 0, 0.4); line(g, [-0.2, 1.7, 0.35], [-0.2, 2.07, 0.35], al, 0.04);
  line(g, [-0.75, 1.72, -0.45], [-0.75, 2.45, -0.45], al, 0.02);
  const rt = cyl(g, 0.24, 0.24, 0.85, matte(0x23272e), -1.55, 1.72, 0, 32); rt.rotation.z = -0.8; N(6, i => { const f = box(g, 0.8, 0.02, 0.66, D, -1.55, 1.72, 0, 0.005); f.rotation.set(i * PI / 6, 0, 0.77); });
  const arm = [[1.25, 1.42, 0.45], [2.05, 1.75, 0.55], [2.5, 0.85, 0.65]]; line(g, arm[0], arm[1], al, 0.08); line(g, arm[1], arm[2], al, 0.07); for (const a of arm) ball(g, ...a, 0.12, 0.12, 0.12, D); cyl(g, 0.22, 0.22, 0.2, D, 2.55, 0.68, 0.67); cyl(g, 0.05, 0.02, 0.22, al, 2.55, 0.48, 0.67);
  g.updateMatrixWorld(true); const W = v => g.localToWorld(new THREE.Vector3(...v)).toArray();
  return { camera: W([1.1, 3.1, -0.3]), antenna: W([-0.2, 2.15, 0.35]), wheel: W([1.4, 0.45, 1.25]), arm: W([2.5, 0.9, 0.65]), power: W([-1.7, 1.95, 0]), body: W([0, 1.4, 0.75]) };
}
export { glow };

// 쌀알 무늬를 공 겉면에 입힌 태양 조각
export function sunSurface(g, cx, cy, R) {
  const W = 1500, H2 = 1500, src = document.createElement('canvas'); src.width = W; src.height = H2; const sc = src.getContext('2d'); granules(sc, W, H2, [[0.42, 0.45, 0.085], [0.64, 0.6, 0.042], [0.69, 0.57, 0.018]]);
  const a = sc.getImageData(0, 0, W, H2).data, S = Math.ceil(2 * R) + 4, q = document.createElement('canvas'); q.width = q.height = S; const c = q.getContext('2d'), im = c.createImageData(S, S), d = im.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const x = (i - S / 2) / R, y = (j - S / 2) / R, r = hypot(x, y); if (r > 1.01) continue; const th = Math.asin(Math.min(1, r)), f = r > 0 ? th / r / PI : 0, u = Math.min(W - 1, Math.max(0, Math.round((0.5 + x * f * 0.98) * W))), v = Math.min(H2 - 1, Math.max(0, Math.round((0.5 + y * f * 0.98) * H2))), s = (v * W + u) * 4, mu = sqrt(Math.max(0, 1 - r * r)), limb = 0.55 + 0.45 * mu ** 0.5, k = (j * S + i) * 4; d[k] = a[s] * (0.82 + 0.18 * limb); d[k + 1] = a[s + 1] * limb; d[k + 2] = a[s + 2] * limb; d[k + 3] = 255 * cl((1.005 - r) * R / 2); }
  c.putImageData(im, 0, 0); g.drawImage(q, cx - S / 2, cy - S / 2);
}

// ── 바다·땅·구름이 있는 지구 겉면 (땅 모양: 계절 단원의 지도, Natural Earth)
const MAPIMG = await createImageBitmap(await (await fetch('https://docssam1.github.io/science-lab-assets/textbook/s62-u01/earth-map.jpg')).blob());
let EARTHTEX = null;
function earthTex() {
  if (EARTHTEX) return EARTHTEX;
  const W = 2048, Hh = 1024, q = document.createElement('canvas'); q.width = W; q.height = Hh; const g = q.getContext('2d', { willReadFrequently: true }); g.drawImage(MAPIMG, 0, 0, W, Hh);
  const src = g.getImageData(0, 0, W, Hh).data, kind = new Uint8Array(W * Hh);
  for (let i = 0; i < W * Hh; i++) { const r = src[i * 4], gr = src[i * 4 + 1], b = src[i * 4 + 2]; kind[i] = r > 190 && gr > 190 && b > 190 ? 3 : b > gr + 20 ? 0 : r > gr + 4 ? 2 : 1; }
  const blur = (test, rad) => { const a = new Float32Array(W * Hh), b = new Float32Array(W * Hh), n = 2 * rad + 1; for (let j = 0; j < Hh; j++) { let s = 0; for (let i = -rad; i <= rad; i++) s += test(kind[j * W + (i + W) % W]); for (let i = 0; i < W; i++) { a[j * W + i] = s / n; s += test(kind[j * W + (i + rad + 1) % W]) - test(kind[j * W + (i - rad + W) % W]); } } for (let i = 0; i < W; i++) { let s = 0; for (let j = -rad; j <= rad; j++) s += a[Math.max(0, j) * W + i]; for (let j = 0; j < Hh; j++) { b[j * W + i] = s / n; s += a[Math.min(Hh - 1, j + rad + 1) * W + i] - a[Math.max(0, j - rad) * W + i]; } } return b; };
  const shore = blur(k => k ? 1 : 0, 7), dry = blur(k => k === 2 ? 1 : 0, 16), wet = blur(k => k === 1 || k === 2 ? 1 : 0, 2);
  const im = g.createImageData(W, Hh), d = im.data;
  for (let j = 0; j < Hh; j++) {
    const lat = 90 - (j + 0.5) / Hh * 180, la = lat * PI / 180;
    for (let i = 0; i < W; i++) {
      const lo = (i / W) * 2 * PI, x = cos(la) * cos(lo), y = sin(la), z = cos(la) * sin(lo), k = j * W + i;
      const wi = (i + Math.round(5 * (n3(x, y, z, 40) - 0.5)) + W) % W, wj = Math.max(0, Math.min(Hh - 1, j + Math.round(5 * (n3(x + 4, y, z, 40) - 0.5)))), m = wj * W + wi;
      const a = f3(x, y, z, 5) - 0.5, b = f3(x, y, z, 17) - 0.5, f = n3(x, y, z, 70) - 0.5, land = kind[m] === 3 ? 1 : ss(0.3, 0.7, wet[m]);
      let sea = lerp3(hex(0x0f356b), hex(0x1d5590), cl(0.5 + 1.6 * a + 0.8 * b)); sea = lerp3(sea, hex(0x2f86b0), ss(0.08, 0.55, shore[m]) * 0.8);
      const north = f3(x, y, z, 9) - 0.5;
      let c = lerp3(hex(0x2f5a2b), hex(0x6f8c43), cl(0.45 + 2.6 * a + 1.4 * b)); c = lerp3(c, hex(0x8d8a52), ss(0.02, 0.2, b - a) * 0.6);
      c = lerp3(c, hex(0x29482e), ss(48, 56, lat) * (1 - ss(62, 68, lat)) * 0.6); c = lerp3(c, hex(0x8a7a5c), ss(62, 72, lat + 14 * north));
      c = lerp3(c, lerp3(hex(0xb98a55), hex(0xdcba82), cl(0.5 + 2.4 * b + a)), cl(dry[m] * 1.5 + 0.5 * a * dry[m]));
      const relief = (n3(x + 0.004, y + 0.004, z, 34) - n3(x - 0.004, y - 0.004, z, 34)) * 260 * cl(0.4 + 2 * north);
      c = c.map(v => v + relief + 30 * f);
      if (kind[m] === 3) c = lerp3(hex(0xd6e0e8), hex(0xfbfcfd), cl(0.6 + 2 * b));
      let col = lerp3(sea.map(v => v + 6 * f), c, land);
      const ice = ss(77, 83, abs(lat) + 16 * a + 8 * b) * (lat > 0 ? 1 : 0.4); col = lerp3(col, hex(0xe8f0f5), ice);
      // 구름: 휘감기는 띠
      const wx = x + 0.55 * (f3(x, y, z, 2.6) - 0.5), wy = y + 0.55 * (f3(x + 9, y, z, 2.6) - 0.5), wz = z + 0.55 * (f3(x, y + 9, z, 2.6) - 0.5);
      const cloud = cl((f3(wx, wy * 2.1, wz, 3.6) - 0.5) * 3.6 + (n3(wx, wy * 1.6, wz, 14) - 0.5) * 1.5 + (n3(wx, wy, wz, 40) - 0.5) * 0.7 + 0.18 * cos(lat * PI / 180 * 6) - 0.18) * 0.88;
      col = lerp3(col, [244, 247, 250], cloud);
      const o = k * 4; d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255 * cl((1 - land) * (1 - cloud * 1.4) * (1 - ice) * 0.96 + 0.02);
    }
  }
  const t = new THREE.DataTexture(d, W, Hh); t.flipY = false; t.wrapS = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return EARTHTEX = t;
}
// 계절 단원의 지구본(자전축·적도·우리나라 표시)에 사실적인 겉면을 입힌다
export function earthify(r, R, halo = false) {
  let ballMesh = null; r.g.traverse(o => { if (o.isMesh && o.geometry.type === 'SphereGeometry' && abs(o.geometry.parameters.radius - R) < 1e-6) ballMesh = o; });
  const sun = ballMesh.material.uniforms.sun.value;
  ballMesh.material = new THREE.ShaderMaterial({ uniforms: { map: { value: earthTex() }, sun: { value: sun } },
    vertexShader: 'varying vec2 u; varying vec3 n; varying vec3 vn; void main(){ u = uv; n = normalize(mat3(modelMatrix) * normal); vn = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D map; uniform vec3 sun; varying vec2 u; varying vec3 n; varying vec3 vn;
      vec3 lin(vec3 c){ return c * (c * (c * .305306 + .682171) + .012523); }
      void main(){ vec4 t = texture2D(map, vec2(u.x, 1. - u.y)); vec3 c = t.rgb; vec3 N = normalize(n); float d = dot(N, sun), k = smoothstep(-.035, .07, d);
        vec3 day = c * (.66 + .56 * sqrt(max(d, 0.))), night = c * vec3(.19, .25, .46) + vec3(.022, .03, .07);
        vec3 o = mix(night, day, k);
        vec3 sv = normalize((viewMatrix * vec4(sun, 0.)).xyz); float spec = pow(max(reflect(-sv, normalize(vn)).z, 0.), 14.); o += t.a * spec * k * vec3(.34, .33, .28);
        float rim = pow(1. - clamp(normalize(vn).z, 0., 1.), 2.6); o = mix(o, vec3(.46, .70, 1.), rim * (.12 + .62 * k));
        gl_FragColor = vec4(lin(o), 1.);
        #include <colorspace_fragment>
      }` });
  if (halo) { const c = ballMesh.getWorldPosition(new THREE.Vector3()); const glowPic = picture(r.g.parent, R * 2.5, R * 2.5, (g, W) => { const R0 = W / 2.5, x = W / 2; const v = g.createRadialGradient(x, x, R0 * 0.98, x, x, R0 * 1.12); v.addColorStop(0, 'rgba(120,185,255,.75)'); v.addColorStop(1, 'rgba(90,150,255,0)'); g.save(); g.beginPath(); g.rect(0, 0, W, W); g.clip(); g.fillStyle = v; g.fillRect(0, 0, W, W); g.globalCompositeOperation = 'destination-in'; const m = g.createLinearGradient(0, 0, W, 0); m.addColorStop(0.15, 'rgba(0,0,0,.25)'); m.addColorStop(0.75, 'rgba(0,0,0,1)'); g.fillStyle = m; g.fillRect(0, 0, W, W); g.restore(); }, c.x, c.y, c.z - R - 0.1, 900); glowPic.renderOrder = 1; }
  return r;
}

// ── 원근이 있는 풍경을 따로 그려 그림판에 붙인다. 돌려주는 자리는 그림판(w×h) 좌표
let SUB = null;
export function view3d(p, w, h, W, Hh, setup) {
  if (!SUB) { SUB = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); SUB.outputColorSpace = THREE.SRGBColorSpace; }
  SUB.setSize(W, Hh, false); const { scene, cam, at } = setup(); cam.updateMatrixWorld(true); SUB.render(scene, cam);
  picture(p, w, h, (g, cw, ch) => { g.imageSmoothingQuality = 'high'; g.drawImage(SUB.domElement, 0, 0, cw, ch); }, 0, 0, 0, Math.round(W / 1.6));
  return Object.fromEntries(Object.entries(at).map(([k, v]) => { const q = new THREE.Vector3(...v).project(cam); return [k, [q.x * w / 2, q.y * h / 2, 0]]; }));
}

// ── 달 표면: 구덩이(솟은 테두리, 안쪽 그늘, 가운데 봉우리), 잔돌, 낮은 햇빛의 긴 그림자, 먼 언덕
export function moonLand(p, w, h) {
  return view3d(p, w, h, 2520, 1512, () => {
    const G = 2048, XR = 46, Z0 = 9, Z1 = -62, K = 2.6, sh0 = Math.sinh(K);
    const X = u => XR * Math.sinh(K * (2 * u - 1)) / sh0, U = x => (Math.asinh(x / XR * sh0) / K + 1) / 2;
    const Z = v => Z0 + (Z1 - Z0) * (Math.expm1(2.2 * v) / Math.expm1(2.2)), V = z => Math.log1p((z - Z0) / (Z1 - Z0) * Math.expm1(2.2)) / 2.2;
    const H0 = new Float32Array(G * G), AL = new Float32Array(G * G), XS = new Float32Array(G), ZS = new Float32Array(G);
    for (let i = 0; i < G; i++) { XS[i] = X(i / (G - 1)); ZS[i] = Z(i / (G - 1)); }
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      const x = XS[i], z = ZS[j], far = ss(-17, -34, z), k = j * G + i;
      const ridge = far * (3.4 * cl(noise(x * 0.085 + 3, z * 0.07) * 1.5 - 0.3) + 0.9 * fbm(x * 0.3, z * 0.3)) * (1 - ss(-52, -60, z));
      H0[k] = 0.24 * fbm(x * 0.42, z * 0.42) + 0.06 * fbm(x * 1.9 + 3, z * 1.9) + 0.012 * fbm(x * 9, z * 9) + ridge;
      AL[k] = 0.5 + 0.34 * fbm(x * 0.3 + 8, z * 0.3) + 0.2 * fbm(x * 1.4, z * 1.4 + 4) + 0.16 * (noise(x * 22, z * 22) - 0.5) + 0.12 * (noise(x * 61, z * 61) - 0.5) + 0.05 * far;
    }
    const lo = (a, v) => { let l = 0, r = G - 1; while (l < r) { const m = (l + r) >> 1; if (a(m) < v) l = m + 1; else r = m; } return l; };
    const crater = (cx, cz, r, o = {}) => {
      const dep = o.depth ?? Math.min(0.3 * r, 0.16 + 0.12 * r), i0 = lo(i => XS[i], cx - r * 2.3), i1 = lo(i => XS[i], cx + r * 2.3), j0 = lo(j => -ZS[j], -(cz + r * 2.3)), j1 = lo(j => -ZS[j], -(cz - r * 2.3));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const dx = XS[i] - cx, dz = ZS[j] - cz, an = atan2(dz, dx), d = hypot(dx, dz) / r * (1 + 0.2 * fbm(cos(an) * 2.4 + cx * 3, sin(an) * 2.4 + cz) + 0.07 * fbm(cos(an) * 9 + cz, sin(an) * 9)); if (d > 2.2) continue; const k = j * G + i;
        const inner = d < 1 ? -dep * (1 - ss(0.45, 1, d)) : 0, rim = dep * 0.46 * exp(-(((d - 1.02) / (d < 1.02 ? 0.13 : 0.34)) ** 2)) * (0.8 + 0.5 * noise(XS[i] * 5, ZS[j] * 5));
        const peak = o.peak ? dep * 0.66 * exp(-((hypot(dx - 0.05 * r, dz) / (r * 0.17)) ** 2)) * (0.7 + 0.9 * noise(XS[i] * 9, ZS[j] * 9)) : 0;
        H0[k] += inner + rim + peak + (d < 0.98 && d > 0.6 ? dep * 0.07 * (noise(d * 17, an * 5) - 0.5) : 0) + (d > 1.05 ? dep * 0.1 * (noise(XS[i] * 14 / r, ZS[j] * 14 / r) - 0.5) * (1 - ss(1.2, 2.1, d)) : 0);
        AL[k] += (o.ray ?? 0.05) * exp(-(((d - 1.1) / 0.45) ** 2)) * (0.5 + noise(an * 11, d * 3)) - (d < 0.8 ? 0.05 : 0);
      }
    };
    const BIG = [[-3.1, -0.9, 2.0, { peak: true, ray: 0.14 }], [2.9, 0.9, 1.15, { peak: true }], [1.5, -6.0, 2.7, { peak: true }], [-7.5, -9, 2.4, {}], [7.6, -4.5, 1.9, {}], [-0.3, 2.6, 0.55, { ray: 0.22 }], [1.0, 0.0, 0.34, {}], [-4.6, 2.3, 0.5, {}], [4.6, 3.2, 0.62, {}], [-12, -18, 3.4, {}], [11, -15, 3.0, { peak: true }]];
    for (const c of BIG) crater(...c);
    for (let i = 0; i < 1400; i++) { const x = (seed(i + 4) - 0.5) * (i < 900 ? 22 : 60), z = i < 900 ? 8 - 20 * seed(i + 104) : -8 - 30 * seed(i + 104), r = 0.035 + 0.42 * seed(i + 204) ** 7; crater(x, z, r, { depth: r * (0.16 + 0.14 * seed(i + 9)), ray: seed(i + 31) > 0.93 ? 0.2 : 0.015 }); }
    const at2 = (x, z, A = H0) => { const u = Math.max(0, Math.min(0.9999, U(x))) * (G - 1), v = Math.max(0, Math.min(0.9999, V(Math.min(Z0, Math.max(Z1, z))))) * (G - 1), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * G + i; return (A[k] * (1 - a) + A[k + 1] * a) * (1 - b) + (A[k + G] * (1 - a) + A[k + G + 1] * a) * b; };
    // 잔돌: 그림자를 드리우도록 높이에도 넣어 둔다
    const rocks = N(520, i => { const big = i < 16, x = (seed(i + 7) - 0.5) * (big ? 11 : 17), z = 6.5 - (big ? 8.5 : 14) * seed(i + 37), r = big ? 0.07 + 0.2 * seed(i + 67) ** 2 : 0.012 + 0.05 * seed(i + 67) ** 3; return { x, z, r, y: at2(x, z) }; });
    const SH = H0.slice();
    for (const q of rocks) { const i0 = lo(i => XS[i], q.x - q.r), i1 = lo(i => XS[i], q.x + q.r), j0 = lo(j => -ZS[j], -(q.z + q.r)), j1 = lo(j => -ZS[j], -(q.z - q.r)); for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const d = hypot(XS[i] - q.x, ZS[j] - q.z) / q.r; if (d < 1) SH[j * G + i] = Math.max(SH[j * G + i], q.y + q.r * 0.95 * sqrt(1 - d * d)); } }
    const S = new THREE.Vector3(-1, 0.3, 0.16).normalize(), sh = Math.hypot(S.x, S.z), tanEl = S.y / sh, sx = S.x / sh, sz = S.z / sh;
    const lit = (x, z, y) => { let t = 0.02, vis = 1; while (t < 14 && vis > 0) { const d = at2(x + sx * t, z + sz * t, SH) - (y + tanEl * t); if (d > -0.012) vis = Math.min(vis, 1 - cl((d + 0.012) / (0.018 + t * 0.03))); t += 0.012 + t * 0.07; } return vis; };
    const tex = document.createElement('canvas'); tex.width = tex.height = G; const tg = tex.getContext('2d'), im = tg.createImageData(G, G), D = im.data;
    const n = new THREE.Vector3(), shade = (nx, ny, nz, al, vis, up) => { const dif = Math.max(0, nx * S.x + ny * S.y + nz * S.z) * vis; return cl(al * (0.2 + 0.17 * up + 1.55 * dif ** 0.82)); };
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      const k = j * G + i, i0 = Math.max(0, i - 1), i1 = Math.min(G - 1, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(G - 1, j + 1);
      n.set(-(H0[j * G + i1] - H0[j * G + i0]) / (XS[i1] - XS[i0]), 1, -(H0[j1 * G + i] - H0[j0 * G + i]) / (ZS[j1] - ZS[j0])).normalize();
      const v = shade(n.x, n.y, n.z, AL[k], lit(XS[i], ZS[j], H0[k] + 0.006), n.y), o = k * 4; D[o] = 236 * v + 4; D[o + 1] = 231 * v + 4; D[o + 2] = 222 * v + 6; D[o + 3] = 255;
    }
    tg.putImageData(im, 0, 0);
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0x020308);
    const M2 = 700, geo = new THREE.PlaneGeometry(1, 1, M2, M2), a = geo.attributes.position, uv = geo.attributes.uv;
    for (let j = 0; j <= M2; j++) for (let i = 0; i <= M2; i++) { const k = j * (M2 + 1) + i, u = i / M2, v = 1 - j / M2, x = X(u), z = Z(v); a.setXYZ(k, x, at2(x, z), z); uv.setXY(k, u, v); }
    const t = new THREE.CanvasTexture(tex); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
    scene.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide })));
    const protos = N(5, q => { const g = new THREE.SphereGeometry(1, 48, 32), b = g.attributes.position, col = [], v = new THREE.Vector3(); for (let i = 0; i < b.count; i++) { v.fromBufferAttribute(b, i).normalize(); const r = 1 + 0.55 * (f3(v.x + q * 3, v.y, v.z, 1.6) - 0.5) * 1.6 + 0.3 * (f3(v.x, v.y + q, v.z, 4) - 0.5) + 0.07 * (n3(v.x, v.y, v.z, 12) - 0.5); b.setXYZ(i, v.x * r * (1 + 0.25 * (q % 3 - 1)), v.y * r * 0.66, v.z * r); } g.computeVertexNormals(); const nn = g.attributes.normal; for (let i = 0; i < b.count; i++) { const x = b.getX(i), y = b.getY(i), z = b.getZ(i), c = shade(nn.getX(i), nn.getY(i), nn.getZ(i), 0.44 + 0.5 * (f3(x + q, y, z, 5) - 0.5) + 0.3 * (n3(x, y, z, 17) - 0.5), 1, Math.max(0, nn.getY(i))) * (0.55 + 0.45 * ss(-0.5, 0.2, y)); col.push(c * 0.93, c * 0.91, c * 0.87); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g; });
    const rm = new THREE.MeshBasicMaterial({ vertexColors: true }); rocks.forEach((q, i) => { const m = new THREE.Mesh(protos[i % 5], rm); m.position.set(q.x, q.y + q.r * 0.12, q.z); m.scale.setScalar(q.r); m.rotation.y = seed(i + 3) * 6; scene.add(m); });
    const cam = new THREE.PerspectiveCamera(36, 2520 / 1512, 0.1, 400); cam.position.set(0, 3.5, 10.6); cam.lookAt(0, 0.75, -1.6); cam.updateMatrixWorld(true);
    const sky = [], scol = []; for (let i = 0; i < 700; i++) { const q = new THREE.Vector3((seed(i + 1) - 0.5) * 420, -10 + 90 * seed(i + 901), -200); sky.push(q.x, q.y, q.z); const b = 0.25 + 0.75 * seed(i + 61) ** 3; scol.push(b, b, b); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sky, 3)); sg.setAttribute('color', new THREE.Float32BufferAttribute(scol, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 3.2, sizeAttenuation: false, vertexColors: true })));
    const eq = new THREE.Vector3(0.56, 0.74, 0.5).unproject(cam).sub(cam.position).normalize(), ep = cam.position.clone().addScaledVector(eq, 120); earth(scene, ep.x, ep.y, ep.z, 3.7);
    return { scene, cam, at: { crater: [-3.1, at2(-3.1, -0.9) , -0.9], rim: [2.9, at2(2.9, 2.05), 2.05], plain: [0.5, at2(0.5, -11), -11] } };
  });
}

// ── 겹겹의 산: 위는 옅고 아래는 안개에 잠기며 골짜기 결이 있다
export function ridge(p, z, base, amp, top, low, sd, w = 20) {
  const nx = 260, ny = 40, g = new THREE.PlaneGeometry(1, 1, nx, ny), a = g.attributes.position, col = [], T = new THREE.Color(top), B = new THREE.Color(low), c = new THREE.Color();
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const k = j * (nx + 1) + i, x = (i / nx - 0.5) * w, t = 1 - j / ny, yt = base + amp * (noise(x * 0.42 + sd, 3) + 0.34 * noise(x * 1.3 + sd, 7) + 0.1 * noise(x * 5, sd) - 0.62), y = -3 + (yt + 3) * t;
    a.setXYZ(k, x, y, 0); const depth = yt - y, gully = fbm(x * 1.6 + depth * 1.3 + sd, depth * 0.8 - x * 0.2) + 0.5 * fbm(x * 5 - depth * 3, depth * 2 + sd);
    c.copy(T).lerp(B, cl(depth / (amp * 0.9 + 0.5))).multiplyScalar(1 + 0.45 * gully * exp(-depth * 0.8) + 0.3 * exp(-depth * 22)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return bare(mesh(p, g, flatMat(0xffffff, { vertexColors: true }), 0, 0, z));
}
// 눈을 얹는다: 나무 잎과 가지 일부를 희게
export function snowify(g) {
  const W = new THREE.Color(0xe6eef6), c = new THREE.Color();
  g.traverse(o => { if (o.isInstancedMesh) { for (let i = 0; i < o.count; i++) { o.getColorAt(i, c); c.multiplyScalar(0.75); if (seed(i * 1.9) > 0.6) c.lerp(W, 0.85); o.setColorAt(i, c); } o.instanceColor.needsUpdate = true; } else if (o.isMesh) { const m = o.material; if (m.color && m.color.g > m.color.r) { o.material = m.clone(); o.material.color.multiplyScalar(0.8).lerp(W, 0.12); } } });
  return g;
}
// 통나무집: 통나무 벽, 눈 덮인 지붕, 굴뚝, 불 켜진 창
export function cabin(p, x, y, z, s = 1, turn = 0.35) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const log = [matte(0x8a5a35), matte(0x7b4f2e), matte(0x95633b)], end = matte(0xc79a66), snow = matte(0xeef4fa, { roughness: 0.7 }), D = matte(0x3c2a1c), lamp = flatMat(0xffd27a);
  box(g, 1.34, 0.72, 0.84, D, 0, 0.36, 0, 0.02);
  for (let i = 0; i < 8; i++) { const yy = 0.05 + i * 0.092; for (const q of [-0.45, 0.45]) { const l = cyl(g, 0.052, 0.052, 1.56, log[i % 3], 0, yy, q, 16); l.rotation.z = H; for (const e of [-0.781, 0.781]) cyl(g, 0.04, 0.04, 0.004, end, e, yy, q, 16).rotation.z = H; }
    for (const q of [-0.68, 0.68]) { const l = cyl(g, 0.05, 0.05, 1.04, log[(i + 1) % 3], q, yy + 0.046, 0, 16); l.rotation.x = H; cyl(g, 0.038, 0.038, 0.004, end, q, yy + 0.046, 0.522, 16).rotation.x = H; } }
  const sh = new THREE.Shape(); sh.moveTo(-0.5, 0); sh.lineTo(0, 0.48); sh.lineTo(0.5, 0); sh.lineTo(-0.5, 0); const tri = new THREE.ExtrudeGeometry(sh, { depth: 1.4, bevelEnabled: false }); const t = mesh(g, tri, log[1], -0.7, 0.76, 0); t.rotation.y = H;
  for (const k of [-1, 1]) { const r = grp(g, 0, 1.02, k * 0.31); r.rotation.x = k * 0.766; box(r, 1.72, 0.06, 0.82, matte(0x6b3a28), 0, 0, 0, 0.02); box(r, 1.76, 0.085, 0.8, snow, 0, 0.065, -k * 0.015, 0.04); for (let i = 0; i < 15; i++) ball(r, -0.83 + i * 0.118, 0.05, k * 0.4, 0.075, 0.05 + 0.025 * seed(i + k), 0.06, snow); }
  const top = cyl(g, 0.075, 0.075, 1.76, snow, 0, 1.33, 0, 20); top.rotation.z = H;
  box(g, 0.18, 0.46, 0.18, matte(0x8d877f), 0.42, 1.34, -0.2, 0.02); box(g, 0.23, 0.06, 0.23, snow, 0.42, 1.59, -0.2, 0.02);
  for (let i = 0; i < 9; i++) bare(glow(g, 0.42 + 0.05 * i + 0.012 * i * i, 1.72 + 0.14 * i, -0.2, 0.16 + 0.05 * i, 'rgba(190,200,220,', 0.3 - 0.028 * i));
  for (const wx of [-0.38, 0.38]) { box(g, 0.32, 0.3, 0.04, D, wx, 0.42, 0.505, 0.01); bare(box(g, 0.25, 0.23, 0.02, lamp, wx, 0.42, 0.53, 0.004)); box(g, 0.025, 0.23, 0.02, D, wx, 0.42, 0.545, 0.002); box(g, 0.25, 0.025, 0.02, D, wx, 0.42, 0.545, 0.002); box(g, 0.36, 0.045, 0.1, snow, wx, 0.25, 0.54, 0.02); bare(glow(g, wx, 0.42, 0.6, 0.55, 'rgba(255,190,90,', 0.45)); }
  box(g, 0.24, 0.46, 0.04, D, 0, 0.23, 0.505, 0.01); box(g, 0.18, 0.4, 0.03, matte(0xa8723f), 0, 0.21, 0.52, 0.01); ball(g, 0.055, 0.22, 0.545, 0.018, 0.018, 0.018, metal(0xd2a545));
  return g;
}
// 결이 있는 바닥 그림판 무늬
export function floorMat(kind) {
  const q = document.createElement('canvas'); q.width = q.height = 1024; const g = q.getContext('2d');
  if (kind === 'wood') { for (let i = 0; i < 8; i++) { g.fillStyle = ['#cf9f62', '#c79658', '#d6a86b', '#c29052'][(i * 3) % 4]; g.fillRect(0, i * 128, 1024, 128); for (let k = 0; k < 70; k++) { g.strokeStyle = `rgba(${seed(k + i * 9) > 0.5 ? '110,66,30' : '235,200,150'},${0.1 + 0.16 * seed(k + i)})`; g.lineWidth = 1 + 3 * seed(k + 2); const y = i * 128 + 128 * seed(k * 3 + i * 71), x = 1024 * seed(k + i * 13), L = 80 + 300 * seed(k + 5); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + L * 0.3, y + 5 * seed(k) - 2, x + L * 0.6, y - 4, x + L, y + 2); g.stroke(); } g.fillStyle = 'rgba(70,40,18,.55)'; g.fillRect(0, i * 128, 1024, 3); g.fillRect(1024 * seed(i + 33), i * 128, 3, 128); } }
  else { g.fillStyle = '#2b3040'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 60000; i++) { g.fillStyle = `rgba(${seed(i + 3) > 0.5 ? '180,190,215' : '5,8,16'},${0.04 + 0.12 * seed(i + 9)})`; g.fillRect(1024 * seed(i), 1024 * seed(i * 1.7 + 5), 2.5, 2.5); } g.strokeStyle = 'rgba(10,12,20,.3)'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 1024); g.moveTo(0, i * 128); g.lineTo(1024, i * 128); g.stroke(); } }
  const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (kind !== 'wood') { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); } return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 });
}
// 탐구 활동용 탁상 전등과 공 받침
export function lamp(p, x, z, y = 1.1) {
  const g = grp(p, x, 0, z), D = matte(0x343b46, { roughness: 0.6 }), al = metal(0xc3cad2, { roughness: 0.3 });
  lathe(g, [[0, 0], [0.44, 0], [0.45, 0.05], [0.4, 0.1], [0.2, 0.14], [0.1, 0.19], [0.085, 0.26], [0, 0.26]], D); torus(g, 0.43, 0.014, al, 0, 0.055, 0).rotation.x = H; ball(g, 0.25, 0.135, 0.14, 0.05, 0.035, 0.05, matte(0xc2452e));
  tube(g, [[-0.38, 0.05, -0.1], [-0.6, 0.02, -0.35], [-0.5, 0.02, -0.75], [-0.85, 0.02, -1.0]], 0.022, matte(0x1f242c));
  cyl(g, 0.05, 0.05, y - 0.62, al, 0, 0.26 + (y - 0.62) / 2, 0, 24); cyl(g, 0.085, 0.085, 0.09, D, 0, y * 0.55, 0); ball(g, 0.1, y * 0.55, 0, 0.035, 0.035, 0.035, al);
  lathe(g, [[0, y - 0.54], [0.09, y - 0.54], [0.17, y - 0.42], [0.18, y - 0.27], [0.13, y - 0.24], [0, y - 0.24]], D); for (const k of [0, 1, 2]) torus(g, 0.125, 0.014, al, 0, y - 0.245 + k * 0.035, 0).rotation.x = H;
  lathe(g, [[0, y - 0.2], [0.115, y - 0.17], [0.14, y - 0.09], [0.27, y + 0.04], [0.31, y + 0.16], [0.27, y + 0.3], [0.16, y + 0.39], [0, y + 0.42]], flatMat(0xfff0a6));
  bare(ball(g, 0, y + 0.07, 0, 0.15, 0.17, 0.15, flatMat(0xfffdf0, { transparent: true, opacity: 0.8 })));
  bare(glow(g, 0, y + 0.09, 0.05, 1.7, 'rgba(255,214,90,', 0.55)); return g;
}
export function stand(p, x, z, top = 1.2) {
  const g = grp(p, x, 0, z), w = matte(0xa8723f), al = metal(0xc3cad2, { roughness: 0.3 });
  lathe(g, [[0, 0], [0.3, 0], [0.31, 0.03], [0.29, 0.09], [0.24, 0.12], [0.11, 0.14], [0.08, 0.2], [0, 0.2]], w); torus(g, 0.302, 0.012, matte(0x2f353d), 0, 0.02, 0).rotation.x = H;
  cyl(g, 0.045, 0.055, top - 0.2, w, 0, 0.18 + (top - 0.2) / 2, 0, 24); torus(g, 0.058, 0.016, al, 0, 0.24, 0).rotation.x = H;
  lathe(g, [[0, top - 0.05], [0.055, top - 0.05], [0.075, top - 0.01], [0.14, top + 0.05], [0.12, top + 0.06], [0, top + 0.01]], al); return g;
}

// 직접 쓴 셰이더(천체 공)는 sRGB 값을 내므로 선형으로 바꿔 내보낸다. 고품질 촬영에서 감마가 두 번 걸려 뿌옇게 되는 것을 막는다.
export function srgbFix(root) {
  root.traverse(o => { const m = o.material; if (!m?.isShaderMaterial || m.fragmentShader.includes('colorspace_fragment')) return; m.fragmentShader = m.fragmentShader.replace(/}\s*$/, '  gl_FragColor.rgb = mix(gl_FragColor.rgb / 12.92, pow((max(gl_FragColor.rgb, vec3(0.)) + .055) / 1.055, vec3(2.4)), step(vec3(.04045), gl_FragColor.rgb));\n#include <colorspace_fragment>\n}'); m.needsUpdate = true; });
}
