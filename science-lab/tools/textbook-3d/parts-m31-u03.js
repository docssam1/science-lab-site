// 중3-1 3단원 「수권과 해수의 순환」 부품: 지도 바탕, 땅 단면, 수온 실험 수조, 소금, 물 통, 물의 이용, 고무 오리.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed, ball, drop, beaker } from './parts-water.js';
import { N, cl, ss, mix, noise, fbm, land, tree, grass, house, pebble, boulder } from './parts-land.js';
import { tr, flat, od, hush, hoop } from './parts-gas.js';
import { glassThermo, saltPile } from './parts-m21-u01.js';
import { evapDish, tripodStand, clayTriangle } from './parts-m31-u01.js';
import { art } from './parts-m22-u04.js';
import { nets } from './parts-m31-u03-open.js';
const { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal, glass } = P;
const { sin, cos, PI, sqrt, abs, min, max, pow, floor, hypot, atan2, exp } = Math, H = PI / 2;
const rnd = i => seed(i * 1.7 + 0.31);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const C = { sea: 0x1f7f8c, ice: 0xdcecf5, ground: 0xa9d8f5, river: 0x6cc7a8 };
export const cv = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };

// ── 지도 바탕
const MAPNAMES = ['mapPacific', 'mapPacificTall', 'mapKorea', 'mapKoreaWide', 'mapEastSea'];
export const MAPIMG = Object.fromEntries(await Promise.all(MAPNAMES.map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok([n, i]); i.onerror = () => no(new Error('지도 ' + n)); i.src = new URL(`./m31-u03-map/${n}.jpg`, import.meta.url).href; }))));
export function mapShot(p, name) { const img = MAPIMG[name]; art(p, cv(img.width, img.height, g => g.drawImage(img, 0, 0)), img.width / 100, img.height / 100); }

// ── 땅 단면. 앞면(z=0)은 그림으로 정확히 그리고, 윗면과 그 위 물건은 입체로 만든다.
const U = 110;
export function section(p, { x0 = -6, x1 = 6, base = -3.4, d = 2.6, top, wt, rockTop, salt, sea, river, well, seed: sd = 1, grassSkip, sand } = {}) {
  const hmax = max(...N(241, i => top(x0 + (x1 - x0) * i / 240))), y1 = max(hmax, sea ?? -9) + 0.05, W = x1 - x0, Hh = y1 - base;
  const face = cv(Math.round(W * U), Math.round(Hh * U), (g, cw, ch) => {
    const X = x => (x - x0) * U, Y = y => (y1 - y) * U, xs = N(cw / 3 + 2 | 0, i => min(x1, x0 + i * 3 / U));
    const region = (lo, hi) => { g.beginPath(); xs.forEach((x, i) => i ? g.lineTo(X(x), Y(hi(x))) : g.moveTo(X(x), Y(hi(x)))); for (let i = xs.length - 1; i >= 0; i--) g.lineTo(X(xs[i]), Y(min(hi(xs[i]), lo(xs[i])))); g.closePath(); };
    const rk = x => min(rockTop(x), top(x) - 0.06), water = x => min(wt(x), top(x));
    region(rk, top); g.fillStyle = '#e8d3ab'; g.fill();
    region(rk, water); g.fillStyle = '#a7dbf6'; g.fill();
    if (salt) { region(rk, x => min(water(x), salt(x))); g.fillStyle = '#3f98ad'; g.fill(); }
    // 흙과 모래 알갱이: 알갱이 사이 틈이 물 또는 공기
    g.save(); region(rk, top); g.clip();
    const cols = ['#b98a5a', '#a97a4c', '#c99d6b', '#9c7248', '#d2ad7c', '#8f6b47'];
    const step = 17; let k = sd * 100;
    for (let j = 0; j * step * 0.9 < ch; j++) for (let i = 0; i * step < cw + step; i++) {
      k++; const cx = i * step + (j % 2) * step / 2 + (rnd(k) - 0.5) * 6, cy = j * step * 0.9 + (rnd(k + 9000) - 0.5) * 5, r = 6.2 + 2.6 * rnd(k + 500);
      g.fillStyle = cols[rnd(k + 77) * cols.length | 0]; g.beginPath(); g.ellipse(cx, cy, r * 1.05, r * 0.86, rnd(k + 3) * 3, 0, 2 * PI); g.fill();
      g.fillStyle = 'rgba(255,240,215,0.32)'; g.beginPath(); g.ellipse(cx - r * 0.25, cy - r * 0.3, r * 0.45, r * 0.28, 0, 0, 2 * PI); g.fill();
    }
    g.restore();
    // 겉흙
    region(x => top(x) - 0.3 - 0.07 * noise(x * 3, sd), top); g.fillStyle = sand?.(0) ? '#d9bd85' : '#6f4d30'; g.fill();
    if (sand) { for (const x of xs) if (sand(x)) { g.fillStyle = '#e2c98f'; g.fillRect(X(x), Y(top(x)), 4, 0.3 * U); } }
    for (let i = 0; i < 1500; i++) { const x = x0 + W * rnd(i + 40), y = top(x) - 0.28 * rnd(i + 41); g.fillStyle = rnd(i) < 0.5 ? 'rgba(40,26,14,.5)' : 'rgba(230,205,160,.45)'; g.fillRect(X(x), Y(y), 3, 3); }
    // 지하수면
    g.strokeStyle = '#2b86c5'; g.lineWidth = 4; g.beginPath(); let on = false;
    for (const x of xs) { const y = wt(x); if (y < top(x) - 0.02 && y > rk(x)) { on ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)); on = true; } else on = false; } g.stroke();
    // 물이 새지 않는 암석층
    const rg = g.createLinearGradient(0, Y(max(...xs.map(rk))), 0, ch); rg.addColorStop(0, '#8b8781'); rg.addColorStop(1, '#5c5a58');
    region(() => base, rk); g.fillStyle = rg; g.fill(); g.save(); g.clip();
    for (let i = 0; i < 4200; i++) { const x = rnd(i + 11) * cw, y = rnd(i + 12) * ch; g.fillStyle = ['rgba(255,255,255,.16)', 'rgba(20,18,16,.22)', 'rgba(180,160,135,.3)'][i % 3]; g.beginPath(); g.ellipse(x, y, 2 + 7 * rnd(i) ** 3, 2 + 3 * rnd(i + 1) ** 2, rnd(i + 2) * 3, 0, 2 * PI); g.fill(); }
    for (let q = 1; q < 6; q++) { g.strokeStyle = 'rgba(45,40,36,.5)'; g.lineWidth = 3; g.beginPath(); for (const x of xs) g.lineTo(X(x), Y(rk(x) - q * 0.38 - 0.1 * noise(x * 1.3, q))); g.stroke(); }
    for (let i = 0; i < 70; i++) { const x = x0 + W * rnd(i + 300), y = rk(x) - 0.2 - 2 * rnd(i + 301); g.strokeStyle = 'rgba(35,30,26,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(x), Y(y)); g.lineTo(X(x + 0.06), Y(y - 0.13)); g.lineTo(X(x + 0.03), Y(y - 0.3)); g.stroke(); }
    g.restore();
    g.strokeStyle = 'rgba(45,35,25,.7)'; g.lineWidth = 3; g.beginPath(); xs.forEach(x => g.lineTo(X(x), Y(rk(x)))); g.stroke();
    // 하천과 바다(옆에서 본 물)
    const pool = (lvl, from, to, c0, c1) => { let run = []; const runs = []; for (const x of xs) { if (x >= from && x <= to && top(x) < lvl) run.push(x); else if (run.length) { runs.push(run); run = []; } } if (run.length) runs.push(run); for (const q of runs) { g.beginPath(); q.forEach(x => g.lineTo(X(x), Y(lvl))); for (let i = q.length - 1; i >= 0; i--) g.lineTo(X(q[i]), Y(top(q[i]))); g.closePath(); const gr = g.createLinearGradient(0, Y(lvl), 0, Y(lvl - 1.6)); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 4; g.beginPath(); g.moveTo(X(q[0]), Y(lvl)); g.lineTo(X(q.at(-1)), Y(lvl)); g.stroke(); } };
    if (river) pool(river.y, river.x0, river.x1, '#86d4b8', '#4fa58c');
    if (sea !== undefined) pool(sea, x0, x1, '#4fb2c4', '#1f6f86');
    // 우물 속
    if (well) {
      const { x, r = 0.32, deep } = well, t = top(x), lv = wt(x);
      g.fillStyle = '#3a312a'; g.fillRect(X(x - r), Y(t), 2 * r * U, (t - deep) * U);
      const wg = g.createLinearGradient(0, Y(lv), 0, Y(deep)); wg.addColorStop(0, '#8fd0f2'); wg.addColorStop(1, '#4b9fd0'); g.fillStyle = wg; g.fillRect(X(x - r), Y(lv), 2 * r * U, (lv - deep) * U);
      g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(X(x - r), Y(lv)); g.lineTo(X(x + r), Y(lv)); g.stroke();
      const stone = (sx, sy, sw, sh, n) => { g.fillStyle = ['#b9b3aa', '#a59f96', '#cbc5bb'][n % 3]; g.beginPath(); g.roundRect(X(sx), Y(sy), sw * U, sh * U, 7); g.fill(); g.strokeStyle = 'rgba(50,45,40,.6)'; g.lineWidth = 2; g.stroke(); };
      let n = 0; for (let y = t; y > deep; y -= 0.2) for (const k of [-1, 1]) stone(k < 0 ? x - r - 0.13 : x + r, y, 0.13, 0.19, n++);
      for (let q = -r - 0.13; q < r + 0.1; q += 0.22) stone(x + q, deep, 0.21, 0.13, n++);
    }
  });
  art(p, face, W, Hh, (x0 + x1) / 2, (y1 + base) / 2, 0);
  // 윗면
  const nx = 300, nz = 40, pos = [], col = [], ix = [], c = new THREE.Color();
  const hz = (x, z) => top(x) + (z < -0.3 ? 0.07 * fbm(x * 1.6, z * 1.6) * min(1, (-z - 0.3) * 2) : 0);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = x0 + W * i / nx, z = -d * j / nz, y = hz(x, z), wet = (river && x > river.x0 && x < river.x1 && y < river.y + 0.06) || (sea !== undefined && y < sea + 0.02);
    pos.push(x, y, z); c.set(wet ? 0xb6a276 : sand?.(x) ? 0xe2c98f : 0x7aa84a); c.offsetHSL(0.02 * fbm(x * 2, z * 2), 0, 0.09 * fbm(x * 4 + 5, z * 4) + 0.04 * (rnd(j * 977 + i) - 0.5)); col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; ix.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(ix); geo.computeVertexNormals();
  mesh(p, geo, matte(0xffffff, { vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }));
  const water = (lvl, from, to, color) => {
    const g2 = new THREE.PlaneGeometry(to - from, d, 120, 30); g2.rotateX(-H); const a = g2.attributes.position;
    for (let i = 0; i < a.count; i++) { const x = a.getX(i) + (from + to) / 2, z = a.getZ(i) - d / 2; a.setXYZ(i, x, lvl + 0.022 * fbm(x * 4, z * 6), z); }
    g2.computeVertexNormals(); od(hush(mesh(p, g2, tr(color, 0.82, { roughness: 0.06 }))), 3);
  };
  if (river) { const q = N(601, i => river.x0 + (river.x1 - river.x0) * i / 600).filter(x => top(x) < river.y); water(river.y, q[0], q.at(-1), C.river); }
  if (sea !== undefined) { let a = null; for (let i = 0; i <= 600; i++) { const x = x0 + W * i / 600, under = top(x) < sea; if (under && a === null) a = x; if ((!under || i === 600) && a !== null) { water(sea, a, x, 0x2f97ab); a = null; } } }
  grass(p, [x0 + 0.05, x1 - 0.05, -d, -0.12], { n: 2400, size: 0.13, h: hz, skip: (x, z) => (river && x > river.x0 - 0.05 && x < river.x1 + 0.05) || (sea !== undefined && top(x) < sea + 0.3) || sand?.(x) || (well && abs(x - well.x) < 0.75 && z > -1.1) || grassSkip?.(x, z) });
  return { hz, y1, base };
}
// 우물 머리: 돌 테두리, 기둥, 지붕, 도르래, 두레박
export function wellHead(p, x, y, z = -0.42) {
  const g = grp(p, x, y, z);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 14; i++) { const a = (i + r * 0.5) / 14 * 2 * PI; const s = box(g, 0.2, 0.15, 0.13, matte([0xb9b3aa, 0xa59f96, 0xcbc5bb][(i + r) % 3]), cos(a) * 0.42, 0.08 + r * 0.155, sin(a) * 0.38, 0.045); s.rotation.y = -a + H; }
  const hole = cyl(g, 0.33, 0.33, 0.02, matte(0x2a2521), 0, 0.4, 0); hole.scale.z = 0.9;
  for (const k of [-1, 1]) cyl(g, 0.05, 0.06, 1.35, matte(0xa8723f), k * 0.5, 0.67, 0, 16);
  const bar = cyl(g, 0.04, 0.04, 1.06, matte(0x8a5a30), 0, 1.22, 0, 16); bar.rotation.z = H;
  const wh = torus(g, 0.1, 0.03, metal(0x6f7680), 0, 1.11, 0); wh.rotation.y = 0;
  line(g, [0.1, 1.1, 0], [0.1, 0.72, 0], matte(0xcdb27d), 0.014);
  lathe(g, [[0, 0], [0.1, 0], [0.115, 0.04], [0.14, 0.24], [0.15, 0.25], [0.13, 0.26], [0.12, 0.23], [0.1, 0.05], [0, 0.05]], matte(0xa8723f), 0.1, 0.46, 0, 32);
  for (const yy of [0.52, 0.66]) hoop(g, 0.1, yy, 0, 0.11 + (yy - 0.46) * 0.17, 0.012, metal(0x5d636b));
  for (const k of [-1, 1]) { const r = box(g, 0.78, 0.07, 0.95, matte(0xb4512e), k * 0.34, 1.55, 0, 0.02); r.rotation.z = -k * 0.5; for (let i = 0; i < 5; i++) { const t = cyl(g, 0.022, 0.022, 0.74, matte(0x8e3d22), k * 0.34, 1.6, -0.38 + i * 0.19, 8); t.rotation.z = -k * 0.5 + H; } }
  cyl(g, 0.045, 0.045, 1.0, matte(0x6f2f1b), 0, 1.76, 0, 12).rotation.x = H;
}
// 손 펌프
export function pump(p, x, y, z = -0.4) {
  const g = grp(p, x, y, z), m = paint(0x2f6f62);
  box(g, 0.75, 0.14, 0.6, matte(0xb9b3aa), 0, 0.07, 0, 0.04);
  lathe(g, [[0.17, 0.14], [0.19, 0.2], [0.12, 0.25], [0.12, 0.85], [0.16, 0.88], [0.16, 0.98], [0.11, 1.0], [0.03, 1.08], [0, 1.08]], m, 0, 0, 0, 32);
  tube(g, [[0.08, 0.72, 0], [0.36, 0.76, 0], [0.48, 0.66, 0]], 0.055, m);
  tube(g, [[0, 1.05, 0], [-0.22, 1.2, 0], [-0.55, 1.1, 0], [-0.72, 0.88, 0]], 0.04, paint(0x23564c));
  ball(g, -0.73, 0.86, 0, 0.07, 0.07, 0.07, matte(0x23211e));
  drop(g, 0.49, 0.45, 0, 0.05); drop(g, 0.49, 0.27, 0, 0.04);
}
export function rain(p, x0, x1, y0, y1, n, z0 = -2, z1 = -0.05) {
  for (let i = 0; i < n; i++) { const x = mix(x0, x1, rnd(i + 5)), y = mix(y0, y1, rnd(i + 6)), z = mix(z0, z1, rnd(i + 7)); const l = line(p, [x, y, z], [x - 0.035, y - 0.24, z], tr(0x4f9fd8, 0.8), 0.016); hush(l); }
}
export function puffCloud(p, x, y, z, s = 1, sd = 1, color = 0xf4f6fa) {
  const balls = [[0, 0, 0, 0.55], [-0.55, -0.1, 0.05, 0.38], [0.55, -0.08, 0, 0.42], [-0.2, 0.28, -0.05, 0.38], [0.28, 0.24, 0.08, 0.36], [-0.95, -0.2, 0, 0.24], [0.98, -0.2, 0, 0.25], [0.05, -0.1, 0.3, 0.36], [-0.5, 0.05, -0.2, 0.33]];
  const f = (a, b, c) => { let d = 9; for (const [bx, by, bz, r] of balls) { const e = hypot(a - bx, b - by, c - bz) - r * (0.9 + 0.2 * rnd(bx * 7 + sd)); const k = 0.16, t = cl(0.5 + 0.5 * (d - e) / k); d = mix(d, e, t) - k * t * (1 - t); } return max(d + 0.07 * fbm(a * 5 + sd, b * 5 + c * 3), -(b + 0.3)); };
  const m = mesh(p, nets(f, [-1.4, -0.5, -0.8], [1.4, 0.85, 0.8], 0.05), matte(color, { roughness: 1, emissive: 0x6b7686, emissiveIntensity: 0.35 }), x, y, z); m.scale.setScalar(s); m.userData.noShadow = true; return m;
}
export function clouds(p, list) { list.forEach(([x, y, z, s], i) => puffCloud(p, x, y, z, s, i * 3 + 1)); }

// ── 수온 실험 수조
export function tank(p, { lamp = true, fan = true } = {}) {
  const w = 7.6, h = 4.6, d = 2.6, wy = 4.0, y0 = 0.22;
  box(p, 13.6, 0.3, 4.4, matte(0xc79a64), 0, -0.16, 0, 0.06);
  for (let i = 0; i < 26; i++) line(p, [-6.6 + rnd(i) * 1.5, 0.0, -2 + i * 0.16], [6.4 - rnd(i + 1) * 1.5, 0.0, -2 + i * 0.16 + 0.04], matte(0xb0824f), 0.008);
  box(p, w + 0.16, 0.14, d + 0.16, matte(0x39434f), 0, 0.15, 0, 0.05);
  od(hush(box(p, w - 0.1, wy - y0, d - 0.1, tr(0x6bbbe0, 0.3), 0, (wy + y0) / 2, 0, 0.02)), 2);
  od(hush(box(p, w - 0.1, 0.015, d - 0.1, tr(0xc9edf8, 0.7), 0, wy, 0, 0.005)), 3);
  line(p, [-w / 2 + 0.05, wy, d / 2 - 0.03], [w / 2 - 0.05, wy, d / 2 - 0.03], tr(0x4a9cc0, 0.95), 0.022);
  for (const [a, b] of [[w, 0], [0, d]]) for (const k of [-1, 1]) od(hush(box(p, a || 0.04, h, b || 0.04, tr(0xcfe9f5, 0.1), a ? 0 : k * w / 2, y0 + h / 2, a ? k * d / 2 : 0, 0.01)), 6);
  const edge = tr(0x6fa8c0, 0.9);
  for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) line(p, [x, y0, z], [x, y0 + h, z], edge, 0.028);
  for (const z of [-d / 2, d / 2]) line(p, [-w / 2, y0 + h, z], [w / 2, y0 + h, z], edge, 0.04);
  for (const x of [-w / 2, w / 2]) line(p, [x, y0 + h, -d / 2], [x, y0 + h, d / 2], edge, 0.04);
  // 온도계 걸이와 온도계 5개(같은 온도계를 깊이만 다르게)
  const by = y0 + h + 0.12, at = {}, len = 5.0, xs = [-2.4, -1.2, 0, 1.2, 2.4];
  box(p, w + 0.5, 0.14, 0.34, matte(0xa8723f), 0, by, -0.02, 0.04);
  [1, 3, 5, 7, 9].forEach((dep, i) => {
    const yb = wy - dep * 0.4 + 0.02, x = xs[i];
    const th = grp(p); glassThermo(th, x, yb - 0.1, 0.24, { len, val: 0.45, r: 0.085 });
    th.traverse(o => { if (o.material && !o.material.transparent) { o.material.transparent = true; o.renderOrder = 13; } });
    box(p, 0.3, 0.2, 0.36, matte(0x4a4f57), x, by + 0.02, 0.14, 0.05); hoop(p, x, by + 0.02, 0.24, 0.12, 0.028, matte(0x2d3138));
    at['t' + (i + 1)] = [x, yb, 0.24];
  });
  // 적외선 전등
  {
    const g = grp(p, -5.6, 0, -0.2), m = metal(0x8c949e);
    lathe(g, [[0, 0], [0.75, 0], [0.8, 0.08], [0.7, 0.2], [0.15, 0.26], [0, 0.26]], paint(0x39434f), 0, 0, 0, 40);
    cyl(g, 0.08, 0.08, 7.0, m, 0, 3.6, 0, 20);
    box(g, 0.3, 0.32, 0.3, paint(0x39434f), 0, 6.7, 0, 0.06); ball(g, 0.2, 6.7, 0.02, 0.07, 0.07, 0.12, matte(0x22262c));
    tube(g, [[0, 6.7, 0], [0.8, 7.05, 0.1], [1.45, 6.85, 0.2]], 0.06, m);
    const hd = grp(g, 1.6, 6.6, 0.22); hd.rotation.z = 0.72;
    lathe(hd, [[0.13, 0.72], [0.22, 0.68], [0.26, 0.45], [0.55, 0.15], [0.72, -0.28], [0.76, -0.34], [0.7, -0.33], [0.53, 0.08], [0.22, 0.4], [0.12, 0.62]], paint(0xc0453a, { side: THREE.DoubleSide }), 0, 0, 0, 48);
    lathe(hd, [[0, -0.38], [0.24, -0.34], [0.36, -0.2], [0.34, -0.02], [0.2, 0.14], [0.13, 0.3], [0, 0.3]], lamp ? new THREE.MeshBasicMaterial({ color: 0xff7a3d, toneMapped: false }) : glass(0x9c4a3c, 0.75), 0, -0.02, 0, 40);
    cyl(hd, 0.15, 0.15, 0.26, metal(0xb9c0c8), 0, 0.42, 0, 24);
    if (lamp) for (let i = 0; i < 4; i++) { const c = hush(mesh(hd, new THREE.CylinderGeometry(0.5 + i * 0.12, 0.8 + i * 0.28, 1.4 + i * 0.55, 40, 1, true), new THREE.MeshBasicMaterial({ color: 0xff8a3a, transparent: true, opacity: 0.055, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), 0, -0.95 - i * 0.27, 0)); c.renderOrder = 9; }
    tube(g, [[-0.05, 6.55, -0.1], [-0.3, 4.0, -0.2], [-0.2, 1.0, -0.3], [-0.9, 0.1, -0.2], [-1.6, 0.06, 0.3]], 0.035, matte(0x2d3138));
    at.lamp = [-4.0, 6.6, 0];
  }
  // 휴대용 선풍기(거치대에 꽂음)
  {
    const g = grp(p, 5.35, 0, 0), white = paint(0xf3efe6), green = paint(0x3f9f86);
    lathe(g, [[0, 0], [0.8, 0], [0.84, 0.1], [0.7, 0.24], [0.2, 0.3], [0, 0.3]], paint(0x39434f), 0, 0, 0, 40);
    cyl(g, 0.07, 0.07, 4.3, metal(0x8c949e), 0, 2.4, 0, 20);
    const f = grp(g, -0.05, 5.6, 0); f.rotation.z = -0.32;
    lathe(f, [[0, -1.35], [0.17, -1.33], [0.22, -1.2], [0.19, -0.5], [0.14, -0.2], [0, -0.18]], white, 0.22, 0, 0, 32);
    box(f, 0.08, 0.2, 0.14, green, 0.02, -0.75, 0, 0.03);
    const head = grp(f, -0.02, 0.55, 0); head.rotation.y = -0.45; // 앞이 왼쪽(수조 쪽)
    const cage = (xx, R) => { const t = torus(head, R, 0.028, green, xx, 0, 0); t.rotation.y = H; };
    cage(-0.24, 0.86); cage(0.14, 0.86); cage(-0.32, 0.5); cage(-0.36, 0.2);
    for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI, cy = cos(a), cz = sin(a); tube(head, [[-0.37, 0.1 * cy, 0.1 * cz], [-0.34, 0.5 * cy, 0.5 * cz], [-0.24, 0.86 * cy, 0.86 * cz]], 0.011, green); line(head, [-0.24, 0.86 * cy, 0.86 * cz], [0.14, 0.86 * cy, 0.86 * cz], green, 0.011); if (i % 2 === 0) line(head, [0.14, 0.86 * cy, 0.86 * cz], [0.26, 0.3 * cy, 0.3 * cz], green, 0.012); }
    const hub = cyl(head, 0.19, 0.19, 0.24, white, -0.16, 0, 0, 32); hub.rotation.z = H;
    const back = cyl(head, 0.3, 0.24, 0.32, white, 0.34, 0, 0, 32); back.rotation.z = -H;
    for (let i = 0; i < 5; i++) { const s = new THREE.Shape(); s.moveTo(0, 0.14); s.bezierCurveTo(0.38, 0.25, 0.46, 0.72, 0.1, 0.78); s.bezierCurveTo(-0.22, 0.76, -0.18, 0.3, 0, 0.14); const b = mesh(grp(head, -0.12, 0, 0), new THREE.ShapeGeometry(s, 24), new THREE.MeshPhysicalMaterial({ color: 0x9fd8cc, roughness: 0.25, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })); b.rotation.y = H; b.parent.rotation.x = i * 2 * PI / 5; b.rotation.z = 0; }
    if (fan) for (let i = 0; i < 6; i++) { const yy = 5.6 - 0.55 + i * 0.22, zz = 0.5 - (i % 3) * 0.45; hush(tube(p, [[4.3, yy, zz], [3.6, yy - 0.18, zz], [3.0, yy - 0.55, zz], [2.4 + (i % 2) * 0.3, yy - 0.75, zz]], 0.012, tr(0x8fc4dc, 0.45))); }
    at.fan = [5.35, 6.2, 0];
  }
  at.waterTop = [-3.5, wy, d / 2]; at.bottom = [-3.5, y0, d / 2]; at.water = [3.0, 2.0, d / 2];
  return at;
}

// ── 알코올램프, 증발 접시, 소금
export function flameDrop(p, x, y, z, h) {
  const m = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false });
  const prof = k => [[0, 0], [0.13 * k, 0.05 * k], [0.19 * k, 0.2 * k], [0.16 * k, 0.4 * k], [0.08 * k, 0.66 * k], [0.02 * k, 0.9 * k], [0, k]].map(([r, q]) => [r * h * 1.1, q * h]);
  [[0xff8a2a, 0.55, 1], [0xffb12e, 0.75, 0.76], [0xfff0a0, 0.95, 0.5]].forEach(([c, o, k], i) => od(hush(lathe(p, prof(k), m(c, o), x, y + 0.02 * i, z, 40)), 6 + i));
  od(hush(lathe(p, [[0, 0], [0.11 * h, 0.04 * h], [0.13 * h, 0.14 * h], [0.04 * h, 0.2 * h], [0, 0.2 * h]], m(0x4f8cff, 0.75), x, y, z, 32)), 10);
}
export function spiritLamp(p, x, y, z, { lit = true } = {}) {
  const g = grp(p, x, y, z);
  lathe(g, [[0, 0], [0.62, 0], [0.74, 0.12], [0.74, 0.34], [0.55, 0.66], [0.3, 0.78], [0.26, 0.92], [0.3, 0.94]], glass(0xcfe6f2, 0.3), 0, 0, 0, 48);
  lathe(g, [[0, 0.06], [0.6, 0.06], [0.69, 0.15], [0.69, 0.34], [0.64, 0.41], [0, 0.41]], tr(0x8cc6ea, 0.66), 0, 0, 0, 48);
  cyl(g, 0.2, 0.22, 0.14, metal(0xb9c0c8), 0, 0.98, 0, 32);
  tube(g, [[0.04, 0.12, 0], [-0.03, 0.55, 0.02], [0, 1.0, 0], [0, 1.16, 0]], 0.065, matte(0xf1ead6));
  if (lit) flameDrop(g, 0, 1.08, 0, 0.82);
  else lathe(g, [[0.24, 0.96], [0.25, 1.3], [0.2, 1.4], [0, 1.42]], glass(0xcfe6f2, 0.45), 0, 0, 0, 32);
}
export function saltCrust(p, x, y, z, r, n = 500) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0xfdfdfb, roughness: 0.25, clearcoat: 0.8 });
  for (let i = 0; i < n; i++) { const a = rnd(i) * 2 * PI, q = sqrt(rnd(i + 1)) * r, rim = q / r, s = 0.035 + 0.05 * rnd(i + 2) * (0.5 + rim); const b = mesh(p, new THREE.BoxGeometry(s * 1.3, s * 0.7, s), m, x + cos(a) * q, y + 0.11 * pow(rim, 3) * r + 0.02 * rnd(i + 3), z + sin(a) * q); b.rotation.set(rnd(i + 4) * 0.5, rnd(i + 5) * 3, rnd(i + 6) * 0.5); }
}
export function heatSet(p, x, { wet = true } = {}) {
  spiritLamp(p, x, 0, 0, { lit: wet });
  tripodStand(p, x, 0, { h: 1.95, r: 1.05 });
  clayTriangle(p, x, 1.98, 0, { r: 0.72 });
  const r = 1.3; evapDish(p, x, 2.02, 0, r);
  if (wet) {
    od(hush(cyl(p, r * 0.86, r * 0.68, 0.16, tr(C.sea, 0.8), x, 2.24, 0)), 2);
    od(hush(cyl(p, r * 0.86, r * 0.86, 0.01, tr(0x5fb9bd, 0.75), x, 2.325, 0)), 3);
    for (let i = 0; i < 9; i++) hush(hoop(p, x + (rnd(i) - 0.5) * 1.3, 2.34, (rnd(i + 2) - 0.5) * 1.2, 0.05 + 0.04 * rnd(i + 4), 0.012, tr(0xe8fbff, 0.9)));
    for (let k = 0; k < 4; k++) hush(tube(p, N(9, i => [x - 0.6 + k * 0.4 + 0.16 * sin(i * 0.9 + k), 2.55 + i * 0.22, 0]), 0.035 - k * 0.002, tr(0xc4d3dd, 0.42)));
  } else {
    saltCrust(p, x, 2.14, 0, r * 0.8, 800);
    hoop(p, x, 2.37, 0, r * 0.88, 0.022, matte(0xf4f4f0));
  }
  return [x, 2.3, 0];
}
export function crystal(p, x, y, z, s, turn = 0, tilt = 0) {
  const g = grp(p, x, y, z); g.rotation.set(tilt, turn, tilt * 0.6);
  const m = new THREE.MeshPhysicalMaterial({ color: 0xf2f8fb, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.86, emissive: 0x2a3338 });
  box(g, s, s, s, m, 0, s / 2, 0, s * 0.05);
  // 면마다 계단처럼 들어간 무늬
  for (let k = 1; k <= 3; k++) { const q = s * (1 - k * 0.23) / 2, e = tr(0x9fb9c6, 0.75); for (const [a, b] of [[[-q, -q], [q, -q]], [[q, -q], [q, q]], [[q, q], [-q, q]], [[-q, q], [-q, -q]]]) { line(g, [a[0], s + 0.004, a[1]], [b[0], s + 0.004, b[1]], e, s * 0.008); line(g, [a[0], s / 2 + a[1], s / 2 + 0.004], [b[0], s / 2 + b[1], s / 2 + 0.004], e, s * 0.008); } }
}
export function watchGlass(p, x, y, z, r) {
  lathe(p, [[0, 0.02], [r * 0.6, 0.05], [r * 0.9, 0.12], [r, 0.2], [r * 1.03, 0.22], [r * 0.98, 0.17], [r * 0.6, 0.01], [0, 0]], glass(0xbfe0ee, 0.42), x, y, z, 56);
  od(hoop(p, x, y + 0.21, z, r * 1.005, 0.02, tr(0x6fa8c0, 0.85)), 8);
}

// ── 눈금 없는 유리 원통(바닥 받침, 테두리)
export function cylinder(p, x, y, z, { r = 0.55, h = 3, level = 0, color = C.sea, op = 0.85, foot = true, spout = true } = {}) {
  const g = grp(p, x, y, z);
  if (foot) { lathe(g, [[0, 0], [r * 1.5, 0], [r * 1.55, 0.08], [r * 1.3, 0.18], [r * 0.9, 0.22], [0, 0.22]], glass(0xbfe0ee, 0.45), 0, 0, 0, 6); }
  const y0 = foot ? 0.22 : 0.03;
  if (level > 0) { od(cyl(g, r - 0.035, r - 0.035, level, tr(color, op, { emissive: color, emissiveIntensity: 0.08 }), 0, y0 + level / 2, 0), 2); od(hush(cyl(g, r - 0.035, r - 0.035, 0.012, tr(new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.35), 0.9), 0, y0 + level, 0)), 3); }
  od(lathe(g, [[0, y0 - 0.02], [r, y0], [r, y0 + h], [r * 1.08, y0 + h + 0.06]], tr(0xbfe0ee, 0.16, { side: THREE.DoubleSide }), 0, 0, 0, 56), 5);
  for (const k of [-1, 1]) od(line(g, [k * r, y0, 0], [k * r, y0 + h, 0], tr(0x6fa8c0, 0.75), 0.018), 8);
  od(hoop(g, 0, y0 + h + 0.05, 0, r * 1.07, 0.028, tr(0x6fa8c0, 0.9)), 8);
  return y0;
}
export function table(p, w, d, y = 0) {
  box(p, w, 0.34, d, matte(0xd9a766), 0, y - 0.17, 0, 0.07);
  for (let i = 0; i < 60; i++) { const z = -d / 2 + 0.1 + (d - 0.2) * rnd(i + 20), x = -w / 2 + 0.3 + (w - 2.6) * rnd(i + 21); line(p, [x, y + 0.001, z], [x + 0.6 + 1.6 * rnd(i + 22), y + 0.001, z + 0.03 * (rnd(i + 23) - 0.5)], matte(0xc28f50), 0.008); }
  box(p, w - 0.3, 0.3, d - 0.3, matte(0xa8723f), 0, y - 0.46, 0, 0.05);
}

// ── 소금 접시(흰 사기 접시 위 소금 더미)
export function saltDish(p, x, y, z, r, mass, color = 0xfbfbf8) {
  lathe(p, [[0, 0], [r * 0.7, 0], [r * 0.98, 0.16], [r * 1.06, 0.2], [r * 0.98, 0.22], [r * 0.72, 0.09], [0, 0.08]], new THREE.MeshPhysicalMaterial({ color: 0x46545f, roughness: 0.3, clearcoat: 0.8, side: THREE.DoubleSide }), x, y, z, 56);
  const q = Math.cbrt(mass / 27.2); saltPile(p, x, y + 0.09, z, r * 0.74 * q, 0.72 * q, Math.round(60 + 700 * q * q), 0.028 + 0.022 * q, color);
}

// ── 고무 오리: 이어진 한 겉면
const DUCK = {};
function smin(a, b, k) { const t = cl(0.5 + 0.5 * (a - b) / k); return mix(a, b, t) - k * t * (1 - t); }
const ell = (x, y, z, rx, ry, rz) => (hypot(x / rx, y / ry, z / rz) - 1) * min(rx, ry, rz);
export function duckGeo() {
  if (DUCK.body) return DUCK;
  const body = (x, y, z) => {
    const wing = ell(x + 0.08, y - 0.52, abs(z) - 0.46, 0.4, 0.21, 0.11);
    let d = ell(x, y - 0.45, z, 0.74, 0.47, 0.54);
    const tx = x + 0.6, ty = y - 0.74, cs = cos(-0.75), sn = sin(-0.75);
    d = smin(d, ell(tx * cs - ty * sn, tx * sn + ty * cs, z, 0.3, 0.14, 0.2), 0.2);
    d = smin(d, ell(x - 0.34, y - 1.14, z, 0.4, 0.39, 0.38), 0.17);
    d = smin(d, wing, 0.035);
    return max(d, -(y - 0.06));
  };
  const beak = (x, y, z) => { const up = ell(x - 0.77, y - 1.09, z, 0.23, 0.07, 0.19), lo = ell(x - 0.73, y - 1.0, z, 0.18, 0.045, 0.13); return min(up, lo); };
  DUCK.body = nets(body, [-1.15, -0.02, -0.75], [1.0, 1.65, 0.75], 0.032);
  DUCK.beak = nets(beak, [0.45, 0.85, -0.3], [1.1, 1.25, 0.3], 0.016);
  return DUCK;
}
export function duck(p, x, y, z, s = 1, { ry = 0, rz = 0, rx = 0, color = 0xffcb1f, make } = {}) {
  const G = duckGeo(), g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(rx, ry, rz);
  const vinyl = c => make ? make(c) : new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.2 });
  mesh(g, G.body, vinyl(color)); mesh(g, G.beak, vinyl(0xf0711f));
  for (const k of [-1, 1]) { ball(g, 0.6, 1.24, 0.29 * k, 0.062, 0.078, 0.045, vinyl(0x1d1a18)); ball(g, 0.635, 1.275, 0.325 * k, 0.018, 0.018, 0.018, make ? make(0xffffff) : new THREE.MeshBasicMaterial({ color: 0xffffff })); }
  return g;
}

export function heatDish(p, wet) {
  evapDish(p, 0, 0, 0, 2.0);
  if (wet) { od(hush(cyl(p, 1.72, 1.36, 0.3, tr(C.sea, 0.8), 0, 0.36, 0)), 2); od(hush(cyl(p, 1.72, 1.72, 0.012, tr(0x5fb9bd, 0.75), 0, 0.515, 0)), 3); hoop(p, 0, 0.52, 0, 1.7, 0.016, tr(0xeafcff, 0.9)); }
  else { saltCrust(p, 0, 0.19, 0, 1.55, 1700); hoop(p, 0, 0.6, 0, 1.75, 0.03, matte(0xf4f4f0)); }
}
export function watchGlassDark(p, x, y, z, r) { lathe(p, [[0, 0], [r * 0.7, 0], [r * 0.96, 0.14], [r, 0.2], [r * 0.95, 0.2], [r * 0.7, 0.12], [0, 0.11]], new THREE.MeshPhysicalMaterial({ color: 0x2b3742, roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide }), x, y, z, 72); }
export function dropAt(p, x, y, z, r, color) { const m = tr(color, 0.9, { emissive: color, emissiveIntensity: 0.15 }); ball(p, x, y + r * 0.45, z, r, r * 0.55, r, m); ball(p, x - r * 0.3, y + r * 0.82, z + r * 0.3, r * 0.16, r * 0.08, r * 0.12, new THREE.MeshBasicMaterial({ color: 0xffffff })); }
