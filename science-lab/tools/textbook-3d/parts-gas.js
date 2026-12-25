// 교재 3D 부품: 기체 단원(가지 달린 삼각 플라스크, 깔때기, 핀치 집게, 수조, 집기병, 주사기, 풍선, 과자 봉지, 저울에 올릴 용기, 생활 속 기체).
// 유리는 옅은 면 + 또렷한 옆선·테두리로 그리고, 물 → 유리 → 눈금 차례로 겹친다(parts-water.js와 같은 방법).
import { THREE } from './rig.js';
import { grp, mesh, box, cyl, torus, lathe, tube, line, paint, matte, metal } from './parts.js';
import { seed, W, ball, cloud } from './parts-water.js';
const PI = Math.PI, H = PI / 2, { sin, cos } = Math;
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const tr = (color, opacity, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.12, transparent: true, opacity, depthWrite: false, clearcoat: 1, clearcoatRoughness: 0.1, ...o });
export const flat = (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
export const od = (m, n) => { m.renderOrder = n; return m; };
export const hush = m => { m.userData.noShadow = true; return m; };
export const hoop = (p, x, y, z, r, t, mat) => { const m = torus(p, r, t, mat, x, y, z); m.rotation.x = H; return m; };
const V = a => new THREE.Vector3(...a);
export const G = { glass: 0xb9dcea, rim: 0x7fb0c5, rubber: 0xcf9152, stopper: 0x6d6257, mark: 0x3c5a6e };
const RIM = (o = 0.75) => tr(G.rim, o);
// 유리 돌림 모양: 면 + 양옆 선 + 입구 테두리
export function vessel(p, prof, { o = 0.2, rim = true, n = 5, side = 0.7, t = 0.018, lip = 0.03 } = {}) {
  od(lathe(p, prof, tr(G.glass, o, { side: THREE.DoubleSide })), n);
  for (const k of [-1, 1]) od(tube(p, prof.filter(q => q[0] > 0.02).map(q => [k * q[0], q[1], 0]), t, RIM(side), { curve: 'catmullrom', n: prof.length * 12 }), n + 1);
  const [r, y] = prof[prof.length - 1]; if (rim) od(hoop(p, 0, y, 0, r, lip, RIM(0.95)), n + 2);
  const b = prof.find(q => q[0] > 0.02); od(hoop(p, 0, b[1] + 0.02, 0, b[0] - 0.02, 0.022, RIM(0.7)), 1);
}
// 유리관(속이 빈 가는 관)
export function glassTube(p, pts, r = 0.085) { const c = new THREE.CatmullRomCurve3(pts.map(V), false, 'catmullrom', 0.12); od(mesh(p, new THREE.TubeGeometry(c, 160, r, 16), tr(0xa9d3e4, 0.5, { side: THREE.DoubleSide })), 6); od(mesh(p, new THREE.TubeGeometry(c, 160, r * 0.35, 8), tr(0xffffff, 0.75)), 7); for (const q of [pts[0], pts.at(-1)]) od(ball(p, ...q, r * 0.95, r * 0.95, r * 0.95, tr(G.rim, 0.55)), 6); }
export const rubber = (p, pts, r = 0.13, n = 90) => { const m = tube(p, pts, r, matte(G.rubber, { roughness: 0.55 }), { n }); return m; };

// 삼각 플라스크. arm이면 옆에 가지가 달려 있다. level 액체 높이, powder 바닥 가루 색
export function flask(p, x, y, z, { arm = false, level = 0, color = W.water, top = W.top, powder = null, fizz = 0, foam = 0 } = {}) {
  const g = grp(p, x, y, z), R = q => q < 0.25 ? 1.27 : Math.max(0.42, 1.27 - (q - 0.25) * 0.43);
  if (powder != null) { od(ball(g, 0, 0.1, 0, 0.95, 0.16, 0.95, matte(powder)), 0); N(40, i => { const a = i * 2.4, k = 0.95 * Math.sqrt(seed(i + 3)); ball(g, k * cos(a), 0.14, k * sin(a), 0.07, 0.05, 0.07, matte(powder)); }); }
  if (level) { od(lathe(g, [[0, 0.06], [1.15, 0.06], [1.22, 0.14], [R(0.25) - 0.05, 0.25], [R(level) - 0.05, level], [0, level]], tr(color, 0.66)), 2); od(cyl(g, R(level) - 0.05, R(level) - 0.05, 0.015, tr(top, 0.9), 0, level, 0), 3); }
  if (fizz) N(fizz, i => { const a = i * 2.4, k = (R(level * seed(i + 7)) - 0.25) * Math.sqrt(seed(i + 1)), s = 0.035 + 0.05 * seed(i + 9); od(ball(g, k * cos(a), 0.18 + (level - 0.2) * seed(i + 7), k * sin(a) + 0.1, s, s, s, tr(0xffffff, 0.88)), 4); });
  if (foam) N(foam, i => { const a = i * 2.4, k = (R(level) - 0.14) * Math.sqrt(seed(i + 1)), s = 0.07 + 0.07 * seed(i + 9); od(ball(g, k * cos(a), level + s * 0.5, k * sin(a), s, s, s, tr(0xffffff, 0.85)), 4); });
  vessel(g, [[0, 0.02], [1.14, 0.02], [1.24, 0.07], [1.28, 0.18], [1.24, 0.34], [0.47, 2.12], [0.42, 2.36], [0.42, 2.95], [0.47, 3.02]]);
  if (arm) { const a = [[0.36, 2.62, 0], [0.8, 2.64, 0], [1.25, 2.72, 0]]; od(tube(g, a, 0.12, tr(0xa9d3e4, 0.5, { side: THREE.DoubleSide })), 6); od(tube(g, a.map(q => [q[0], q[1] + 0.12, 0]), 0.014, RIM(0.9)), 7); od(tube(g, a.map(q => [q[0], q[1] - 0.12, 0]), 0.014, RIM(0.9)), 7); }
  return g;
}
export const stopper = (p, x, y, z) => cyl(p, 0.47, 0.37, 0.5, matte(G.stopper), x, y, z);
// 깔때기. level이면 액체가 들어 있다.
export function funnel(p, x, y, z, { level = 0, color = W.water, top = W.top } = {}) {
  const g = grp(p, x, y, z);
  if (level) { const r = 0.12 + (level - 0.1) * 0.83; od(lathe(g, [[0, 0.1], [0.1, 0.1], [r - 0.04, level], [0, level]], tr(color, 0.7)), 2); od(cyl(g, r - 0.04, r - 0.04, 0.012, tr(top, 0.92), 0, level, 0), 3); }
  vessel(g, [[0.1, -0.75], [0.1, 0.05], [0.14, 0.12], [0.88, 1.0], [0.92, 1.16]], { o: 0.24, lip: 0.035 }); return g;
}
// 핀치 집게(고무관을 눌러 막는 쇠 집게)
export function pinch(p, x, y, z, s = 1, open = false) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = metal(0x8f9aa5), a = open ? 0.2 : 0.13;
  for (const k of [-1, 1]) { tube(g, [[-0.42, 0, 0.04 * k], [-0.2, 0, a * k], [0.2, 0, a * k], [0.42, 0, 0.1 * k], [0.72, 0, 0.32 * k]], 0.038, m, { n: 40 }); const b = cyl(g, 0.15, 0.15, 0.05, m, 0.76, 0, 0.35 * k); b.rotation.x = H; }
  const l = torus(g, 0.2, 0.036, m, -0.6, 0, 0); l.rotation.x = H; return g;
}
// 스탠드와 고리
export function stand(p, x, z, { h = 6.6, ringY = 5.5, rx = 2, rr = 0.6 } = {}) {
  const g = grp(p, x, 0, z), m = metal(0x9aa5af); box(g, 2.3, 0.2, 2.1, paint(0x46534c), 0, 0.1, 0, 0.06); cyl(g, 0.075, 0.075, h, m, 0, h / 2 + 0.1, 0); ball(g, 0, h + 0.1, 0, 0.09, 0.09, 0.09, m);
  box(g, 0.34, 0.36, 0.34, paint(0x46534c), 0, ringY, 0, 0.06); const k = cyl(g, 0.055, 0.055, 0.4, m, 0, ringY, 0.32); k.rotation.x = H; line(g, [0.1, ringY, 0], [rx - rr, ringY, 0], m, 0.05); hoop(g, rx, ringY, 0, rr, 0.05, m); return g;
}
// 수조(네모난 유리 그릇)와 물
export function trough(p, x, z, { w = 5, d = 3, h = 2.1, level = 1.7 } = {}) {
  const g = grp(p, x, 0, z), a = w / 2, b = d / 2;
  od(box(g, w - 0.1, level - 0.06, d - 0.1, tr(W.water, 0.42), 0, (level + 0.06) / 2, 0, 0.04), 1); const t = od(mesh(g, new THREE.PlaneGeometry(w - 0.1, d - 0.1), tr(W.top, 0.55), 0, level, 0), 2); t.rotation.x = -H;
  for (const [s, y, zz] of [[0, h / 2, b], [0, h / 2, -b]]) od(mesh(g, new THREE.PlaneGeometry(w, h), tr(G.glass, 0.1, { side: THREE.DoubleSide }), s, y, zz), 8);
  const m = RIM(0.85), e = (u, v, r = 0.03) => od(line(g, u, v, m, r), 9);
  for (const zz of [-b, b]) { e([-a, h, zz], [a, h, zz], 0.04); e([-a, 0.03, zz], [a, 0.03, zz]); for (const s of [-1, 1]) e([s * a, 0.03, zz], [s * a, h, zz]); } for (const s of [-1, 1]) { e([s * a, h, -b], [s * a, h, b], 0.04); e([s * a, 0.03, -b], [s * a, 0.03, b]); } return g;
}
// 집기병. inv면 거꾸로 세운다(입구가 아래). water: 병 안 물 높이 비율(0~1), plate: 유리판
export function jar(p, x, y, z, { r = 0.85, h = 2.5, inv = false, water = 0, plate = false, color = W.water, top = W.top, opacity = 0.62 } = {}) {
  const g = grp(p, x, y, z), prof = [[0, 0.03], [r - 0.12, 0.03], [r - 0.02, 0.08], [r, 0.2], [r, h - 0.42], [r - 0.06, h - 0.28], [r - 0.2, h - 0.18], [r - 0.2, h - 0.06], [r - 0.12, h]];
  const b = grp(g, 0, 0, 0); if (inv) { b.rotation.x = PI; b.position.y = h; } vessel(b, prof, { o: 0.2, lip: 0.045 }); od(hoop(b, 0, h, 0, r - 0.17, 0.03, RIM(0.9)), 7);
  if (water) { const y0 = inv ? 0 : 0.08, y1 = inv ? h * water : 0.08 + (h - 0.3) * water; if (inv) od(lathe(g, [[0, y0], [r - 0.22, y0], [r - 0.22, 0.18], [r - 0.08, 0.3], [r - 0.05, 0.42], [r - 0.05, y1], [0, y1]], tr(color, opacity)), 2); else od(cyl(g, r - 0.05, r - 0.05, y1 - y0, tr(color, opacity), 0, (y0 + y1) / 2, 0), 2); od(cyl(g, r - 0.05, r - 0.05, 0.015, tr(top, 0.92), 0, y1, 0), 3); }
  if (plate) { const q = od(box(g, 2.0, 0.08, 1.9, tr(0x9cc7d6, 0.55), 0.06, h + 0.07, 0, 0.02), 8); q.rotation.y = 0.12; od(hush(line(g, [-0.94, h + 0.12, 0.84], [1.0, h + 0.12, 1.06], RIM(0.95), 0.025)), 9); }
  return g;
}
export const bridge = (p, x, y, z) => { const g = grp(p, x, y, z), m = matte(0xf4f1ea); for (const s of [-1, 1]) box(g, 0.2, 0.5, 1.5, m, s * 0.86, 0.25, 0, 0.04); const f = od(hoop(g, 0, 0.55, 0, 0.72, 0.09, m), 0); f.scale.set(1.12, 1, 0.8); return g; };

// 기체 발생 장치. gas: 집기병에 모인 기체 비율(0~1), drip: 액체가 플라스크로 들어간 상태, sol: 플라스크 속 물질 색
export function generator(p, { gas = 0, run = false, funnelLevel = 0.75, powder = 0x35312e, liquid = 0xcfe7f0, liquidTop = 0xeef8fb, collect = true, labels = true } = {}) {
  const fx = -2.5, y0 = 0; stand(p, fx - 2.0, 0, { ringY: 5.72, rx: 2.0, rr: 0.72, h: 6.7 });
  flask(p, fx, y0, 0, { arm: true, powder, level: run ? 0.95 : 0.36, color: run ? liquid : W.water, top: run ? liquidTop : W.top, fizz: run ? 46 : 0, foam: run ? 30 : 0 });
  glassTube(p, [[fx, 3.75, 0], [fx, 3.2, 0], [fx, 2.3, 0]], 0.09); stopper(p, fx, 3.06, 0);
  funnel(p, fx, 5.12, 0, { level: funnelLevel, color: liquid, top: liquidTop }); rubber(p, [[fx, 4.62, 0], [fx, 4.1, 0], [fx, 3.6, 0]]); pinch(p, fx, 4.12, 0, 1.05, run);
  if (!collect) return {};
  rubber(p, [[fx + 1.0, 2.67, 0], [fx + 1.5, 2.95, 0], [fx + 2.2, 3.5, 0], [fx + 3.2, 3.62, 0], [fx + 3.85, 3.25, 0], [fx + 4.0, 2.7, 0]]);
  trough(p, 3.45, 0, { w: 5.2, d: 3, h: 2.15, level: 1.75 }); const jx = 4.55; glassTube(p, [[fx + 4.0, 2.95, 0], [fx + 4.0, 1.6, 0], [fx + 4.0, 0.36, 0], [fx + 4.18, 0.24, 0], [3.0, 0.24, 0], [jx - 0.15, 0.24, 0]], 0.09);
  bridge(p, jx, 0.05, 0); jar(p, jx, 0.62, 0, { inv: true, water: Math.max(0.05, 1 - gas), r: 0.9, h: 2.75, opacity: 0.72 });
  if (run) N(13, i => { const f = i / 12, s = 0.06 + 0.06 * seed(i + 2), yy = 0.34 + f * (0.62 + 2.75 * (1 - gas) - 0.5); od(ball(p, jx + 0.02 + 0.16 * sin(i * 2.1) * (0.4 + f), yy, 0.2 + 0.1 * cos(i * 1.7), s, s, s, tr(0xffffff, 0.92)), 4); });
  return { stand: [fx - 2.0, 6.3, 0], funnel: [fx - 0.72, 6.0, 0], funnelR: [fx + 0.86, 6.1, 0], clip: [fx + 0.85, 4.15, 0], flask: [fx - 0.95, 1.0, 0.3], flaskR: [fx + 0.75, 1.55, 0], arm: [fx + 0.95, 2.62, 0], stopper: [fx + 0.42, 3.1, 0], hose: [fx + 2.6, 3.64, 0], hoseB: [fx + 2.6, 3.5, 0], tubeL: [fx + 4.0, 1.95, 0], bend: [2.4, 0.24, 0], jar: [jx + 0.88, 2.6, 0], jarT: [jx, 3.36, 0], gas: [jx - 0.3, 3.0, 0.5], trough: [5.95, 1.2, 1.5], water: [2.6, 1.3, 1.5], powder: [fx - 0.6, 0.14, 0.8], liquid: [fx + 0.2, 5.6, 0.3] };
}

// 바늘 없는 주사기. v: 속에 든 것의 높이 비율, fill: 'air' | 물 색, bal: 속 작은 풍선 반지름. 끝(노즐)은 아래, block이면 고무판 위에 막아 세운다.
export function syringe(p, x, y, z, { v = 0.7, fill = null, bal = 0, block = true, s = 1, r = 0.62, L = 3.4, cap = 0x3a3732, marks = true } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); if (block) { box(g, 2.0, 0.3, 1.7, matte(0xc9593f), 0, 0.15, 0, 0.07); }
  const b = grp(g, 0, block ? 0.62 : 0, 0), top = v * L;
  if (fill) { od(cyl(b, r - 0.05, r - 0.05, top - 0.04, tr(fill, 0.72), 0, top / 2 + 0.02, 0), 2); od(cyl(b, 0.1, 0.1, 0.34, tr(fill, 0.8), 0, -0.14, 0), 2); }
  if (bal) { od(ball(b, 0, bal * 1.05 + 0.12, 0, bal, bal * 1.12, bal, tr(0xe4572e, 0.92)), 3); od(ball(b, -bal * 0.35, bal * 1.5 + 0.1, bal * 0.75, bal * 0.16, bal * 0.22, bal * 0.08, flat(0xffd8c8)), 4); od(mesh(b, new THREE.ConeGeometry(bal * 0.18, bal * 0.2, 16), paint(0xc4431f), 0, 0.09, 0), 3); }
  od(cyl(b, r - 0.03, r - 0.03, 0.3, matte(cap), 0, top + 0.15, 0), 3); od(hoop(b, 0, top + 0.05, 0, r - 0.03, 0.03, matte(0x5a5650)), 3); od(hoop(b, 0, top + 0.25, 0, r - 0.03, 0.03, matte(0x5a5650)), 3);
  const rod = L + 0.45, white = paint(0xf6f4ee); box(b, 0.34, rod, 0.1, white, 0, top + 0.3 + rod / 2, 0, 0.02); box(b, 0.1, rod, 0.34, white, 0, top + 0.3 + rod / 2, 0, 0.02); cyl(b, 0.62, 0.62, 0.13, white, 0, top + 0.3 + rod, 0);
  vessel(b, [[0.11, -0.4], [0.13, -0.06], [0.2, 0], [r - 0.04, 0.02], [r, 0.08], [r, L]], { o: 0.2, lip: 0.05, t: 0.022 }); const fl = od(box(b, 2.05, 0.1, 0.95, tr(0xa9d3e4, 0.75), 0, L + 0.02, 0, 0.05), 8); fl.userData.k = 1;
  if (marks) N(11, i => { const yy = 0.08 + (L - 0.4) * i / 10, a = i % 5 ? 0.24 : 0.46; od(tube(b, N(7, k => { const u = 0.42 + a * k / 6; return [sin(u) * (r + 0.012), yy, cos(u) * (r + 0.012)]; }), 0.017, matte(G.mark)), 9); });
  return { g, top: (block ? 0.62 : 0) + top, handle: (block ? 0.62 : 0) + top + 0.42 + rod };
}
// 풍선. f: 부푼 정도 0(축 처짐)~1(큼). 입구가 아래로 가게 세운다.
export function balloon(p, x, y, z, { f = 1, color = 0xe4572e, neck = 0.44, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = paint(color, { transparent: true, opacity: 0.93, side: THREE.DoubleSide, roughness: 0.25 });
  if (f <= 0.02) { od(cyl(g, neck, neck + 0.02, 0.34, m, 0, 0.1, 0), 9); od(tube(g, [[0, 0.16, 0], [0.04, 0.52, 0], [0.36, 0.72, 0.06], [0.74, 0.44, 0.12], [0.9, 0, 0.16]], 0.3, m, { n: 60 }), 9).scale.z = 0.62; od(ball(g, 0.93, -0.12, 0.13, 0.35, 0.44, 0.2, m), 9); return g; }
  const R = 0.5 + 0.95 * f, HH = R * 2.15, P = [[neck, -0.1], [neck + 0.02, 0.2]]; for (let i = 0; i <= 26; i++) { const t = i / 26, a = -H * 0.86 + (H * 1.86) * t; P.push([Math.max(0.001, R * cos(a) * (1 - 0.1 * sin(a) * -1 * (a < 0 ? 1.4 : 0))), 0.26 + HH / 2 + HH / 2 * sin(a)]); } P.sort((a, b) => a[1] - b[1]); P[P.length - 1][0] = 0.001;
  P.forEach(q => { if (q[1] < 0.6 && q[0] < neck) q[0] = neck; }); od(lathe(g, P, m), 9); od(hoop(g, 0, -0.1, 0, neck + 0.01, 0.045, m), 9); const h = od(ball(g, -R * 0.42, 0.3 + HH * 0.68, R * 0.78, R * 0.1, R * 0.2, R * 0.05, flat(0xffffff, { transparent: true, opacity: 0.75 })), 10); h.rotation.z = -0.4; return g;
}
// 매달리거나 뜬 풍선(꼭지가 묶임)
export function party(p, x, y, z, s, color, str = 2.4) { const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, [[0.001, -1.12], [0.16, -1.02], [0.52, -0.72], [0.86, -0.2], [0.96, 0.24], [0.84, 0.7], [0.5, 1.04], [0.001, 1.16]].map(q => q), paint(color, { roughness: 0.2 })); const c = mesh(g, new THREE.ConeGeometry(0.13, 0.18, 16), paint(color), 0, -1.18, 0); c.userData.k = 1; const h = ball(g, -0.36, 0.5, 0.78, 0.1, 0.2, 0.05, flat(0xffffff, { transparent: true, opacity: 0.8 })); h.rotation.z = -0.4; if (str) tube(g, [[0, -1.25, 0], [0.1, -1.25 - str * 0.35, 0], [-0.08, -1.25 - str * 0.7, 0], [0.02, -1.25 - str, 0]], 0.018, matte(0x6b5a38)); return g; }
// 과자 봉지. puff: 부푼 정도
export function snack(p, x, y, z, { puff = 0.5, s = 1, color = '#e8a531', rot = 0, tilt = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.set(tilt, rot, 0); const w = 2.5, h = 3.3, c = document.createElement('canvas'); c.width = 750; c.height = 990; const k = c.getContext('2d'); k.fillStyle = color; k.fillRect(0, 0, 750, 990); k.fillStyle = '#fff6e0'; k.beginPath(); k.ellipse(375, 330, 285, 135, -0.08, 0, 7); k.fill(); k.fillStyle = '#7b3446'; k.font = '900 104px Pretendard, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('감자칩', 375, 336);
  for (const [a, b, q] of [[230, 640, -0.4], [430, 700, 0.3], [560, 590, 0.9], [330, 800, 0.2]]) { k.save(); k.translate(a, b); k.rotate(q); k.fillStyle = '#f7d873'; k.beginPath(); k.ellipse(0, 0, 112, 76, 0, 0, 7); k.fill(); k.strokeStyle = '#d99a2b'; k.lineWidth = 7; k.stroke(); k.fillStyle = '#e2b04a'; for (let i = 0; i < 6; i++) { k.beginPath(); k.arc(70 * cos(i * 2.4) * 0.8, 44 * sin(i * 2.4) * 0.8, 6, 0, 7); k.fill(); } k.restore(); } k.fillStyle = '#c4431f'; k.fillRect(0, 0, 750, 46); k.fillRect(0, 944, 750, 46);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  for (const sd of [1, -1]) { const geo = new THREE.PlaneGeometry(w, h, 90, 110), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i) / (w / 2), Y = a.getY(i) / (h / 2), e = Math.max(0, 1 - Math.abs(X) ** 2.6), f = Math.max(0, 1 - (Math.abs(Y) / 0.93) ** 3.2), d = puff * Math.sqrt(e * f), wr = (1 - Math.min(1, puff * 1.05)) * 0.1 * sin(X * 9 + 5 * sin(Y * 3)) * Math.sqrt(e * f) + 0.035 * sin(X * 24) * Math.max(0, Math.abs(Y) - 0.55) * (Math.abs(Y) < 0.94 ? 1 : 0); a.setXYZ(i, a.getX(i) * (1 - 0.09 * puff * f), a.getY(i) * (1 - 0.04 * puff), sd * (d + wr + 0.012)); } geo.computeVertexNormals(); if (sd < 0) { const ix = geo.index.array; for (let i = 0; i < ix.length; i += 3) { const q = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = q; } geo.computeVertexNormals(); }
    mesh(g, geo, new THREE.MeshPhysicalMaterial({ map: sd > 0 ? t : null, color: sd > 0 ? 0xffffff : 0xe8a531, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.25, side: THREE.DoubleSide }), 0, h / 2, 0); }
  return g;
}
// 공기를 넣는 마개가 달린 페트병. up: 마개 손잡이가 올라온 높이
export function pumpBottle(p, x, y, z, { up = 0.12, s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); vessel(g, [[0, 0.16], [0.4, 0.04], [0.66, 0.02], [0.82, 0.18], [0.86, 0.5], [0.86, 1.2], [0.8, 1.3], [0.86, 1.42], [0.86, 2.1], [0.72, 2.55], [0.42, 2.95], [0.34, 3.1], [0.34, 3.35]], { o: 0.24, t: 0.024 });
  for (const q of [1.24, 1.36]) od(hoop(g, 0, q, 0, 0.83, 0.018, RIM(0.5)), 6); N(5, i => { const a = i * PI * 0.4 + 0.3; od(line(g, [cos(a) * 0.35, 0.08, sin(a) * 0.35], [cos(a) * 0.82, 0.42, sin(a) * 0.82], RIM(0.4), 0.02), 6); });
  cyl(g, 0.44, 0.44, 0.42, paint(0x2f6b4a), 0, 3.42, 0); N(18, i => box(g, 0.03, 0.36, 0.03, paint(0x25563b), 0.44 * cos(i * PI / 9), 3.42, 0.44 * sin(i * PI / 9), 0.01)); cyl(g, 0.3, 0.34, 0.5, paint(0xf1ede4), 0, 3.86, 0); cyl(g, 0.11, 0.11, 0.2 + up, metal(0xb7c0c8), 0, 4.1 + up / 2, 0); cyl(g, 0.42, 0.4, 0.2, paint(0xd9732e), 0, 4.28 + up, 0);
  const v = cyl(g, 0.08, 0.08, 0.2, metal(0xb7c0c8), 0.36, 3.88, 0.12); v.rotation.z = H; return { top: 4.4 + up };
}
// 공기를 빼는 단단한 용기. pump면 손 펌프가 꽂혀 있다.
export function vacBox(p, x, y, z, { pump = false } = {}) {
  const g = grp(p, x, y, z); vessel(g, [[0, 0.04], [1.02, 0.04], [1.12, 0.1], [1.15, 0.2], [1.15, 2.0]], { o: 0.24, lip: 0.05, t: 0.03 }); cyl(g, 1.24, 1.24, 0.3, paint(0x2f6b4a), 0, 2.12, 0); cyl(g, 1.02, 1.02, 0.06, paint(0x25563b), 0, 2.28, 0); cyl(g, 0.24, 0.28, 0.16, paint(0xf1ede4), 0, 2.36, 0); if (pump) { cyl(g, 0.34, 0.34, 1.5, paint(0xf1ede4), 0, 3.15, 0); cyl(g, 0.09, 0.09, 0.8, metal(0xb7c0c8), 0, 4.25, 0); box(g, 1.3, 0.24, 0.32, paint(0xd9732e), 0, 4.72, 0, 0.1); } return g;
}
// 불꽃과 향
export function flame(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); hush(cloud(g, 0, 0.35, -0.05, 2.1, 0.5, 0xffc56b)); const f = (r, h, c, d, n) => { const m = od(hush(lathe(g, [[0.001, 0], [r * 0.7, h * 0.1], [r, h * 0.3], [r * 0.72, h * 0.6], [r * 0.25, h * 0.88], [0.001, h]], flat(c, { transparent: true, opacity: 0.95 }))), n); m.position.z = d; }; f(0.21, 0.95, 0xf08a24, 0, 10); f(0.13, 0.62, 0xffd45a, 0.12, 11); f(0.06, 0.3, 0xffffff, 0.2, 12); return g; }
export function incense(p, x, y, z, { hot = 0.3, len = 3.4 } = {}) { const g = grp(p, x, y, z); g.rotation.z = -0.16; cyl(g, 0.05, 0.05, len, matte(0x8b6a3e), 0, len / 2, 0); cyl(g, 0.034, 0.034, 1.0, matte(0xb0392f), 0, len + 0.45, 0); od(hush(ball(g, 0, 0, 0, 0.075, 0.13, 0.075, flat(0xe8501e))), 10); if (hot < 0.5) { od(hush(cloud(g, 0, 0, 0.1, 0.75, 0.55, 0xff9a4a)), 11); N(9, i => { const f = i / 8; cloud(g, 0.2 + 0.12 * sin(i * 1.1) + f * 0.18, 0.2 + f * 1.1, 0.15, 0.34 + 0.2 * f, 0.34 * (1 - f * 0.6), 0x9aa39c); }); } return g; }
export function candle(p, x, y, z, { lit = true, h = 0.95 } = {}) { const g = grp(p, x, y, z); cyl(g, 0.24, 0.26, h, paint(0xf3e6c8), 0, h / 2, 0); ball(g, 0, h, 0, 0.23, 0.05, 0.23, paint(0xfaf1da)); line(g, [0, h, 0], [0.02, h + 0.2, 0], matte(0x2a2320), 0.02); if (lit) flame(g, 0.02, h + 0.12, 0, 0.92); else N(10, i => { const f = i / 9; cloud(g, 0.02 + 0.12 * sin(i * 0.9) * f, h + 0.28 + f * 0.85, 0.05, 0.2 + 0.26 * f, 0.4 * (1 - f * 0.6), 0x8f9891); }); return g; }
// 시약병(이름표는 교재에서 글자로)
export function reagent(p, x, z, { color = 0xcfe7f0, level = 1.25, brown = false, s = 1, solid = false } = {}) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const c = brown ? 0x9a5a24 : G.glass; if (solid) od(cyl(g, 0.62, 0.62, level, matte(color), 0, level / 2 + 0.06, 0), 1); else { od(cyl(g, 0.64, 0.64, level, tr(color, 0.75), 0, level / 2 + 0.06, 0), 2); } od(lathe(g, [[0, 0.02], [0.62, 0.02], [0.7, 0.1], [0.7, 1.55], [0.5, 1.85], [0.3, 1.95], [0.3, 2.2]], tr(c, brown ? 0.62 : 0.28, { side: THREE.DoubleSide })), 5); for (const k of [-1, 1]) od(line(g, [k * 0.7, 0.1, 0], [k * 0.7, 1.55, 0], brown ? tr(0x6b3a14, 0.7) : RIM(0.7), 0.018), 6); cyl(g, 0.36, 0.36, 0.4, paint(brown ? 0x3a3732 : 0x2f6b4a), 0, 2.3, 0); od(mesh(g, new THREE.CylinderGeometry(0.715, 0.715, 0.8, 40, 1, true, -0.75, 1.5), matte(0xfffdf6), 0, 0.85, 0), 7); return g; }
// 소화기
export function extinguisher(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const r = paint(0xc9302a), k = matte(0x26241f); lathe(g, [[0, 0], [0.82, 0], [0.86, 0.08], [0.86, 2.7], [0.76, 3.02], [0.42, 3.24], [0.26, 3.3], [0.26, 3.5], [0, 3.5]], r); cyl(g, 0.88, 0.88, 0.14, k, 0, 0.09, 0); box(g, 0.44, 0.4, 0.44, metal(0xb7c0c8), 0, 3.62, 0, 0.06); const a = box(g, 1.2, 0.12, 0.26, k, 0.4, 3.96, 0, 0.05); a.rotation.z = 0.16; const b = box(g, 1.15, 0.12, 0.26, k, 0.4, 3.66, 0, 0.05); b.rotation.z = -0.1; torus(g, 0.13, 0.026, metal(0xe6b53c), -0.25, 3.8, 0.28); tube(g, [[-0.2, 3.6, 0], [-0.9, 3.5, 0.1], [-1.22, 2.7, 0.2], [-1.2, 1.7, 0.3]], 0.085, k, { n: 60 }); const h = lathe(g, [[0.09, 0], [0.14, -0.2], [0.36, -1.1], [0.32, -1.1], [0.1, -0.18]], paint(0x26241f, { side: THREE.DoubleSide }), -1.2, 1.75, 0.3); h.userData.k = 1; const l = mesh(g, new THREE.CylinderGeometry(0.868, 0.868, 1.2, 48, 1, true, -0.8, 1.6), matte(0xfaf6ea), 0, 1.6, 0); l.userData.k = 1; cyl(g, 0.24, 0.24, 0.1, matte(0xf6f4ee), 0, 3.62, 0.24).rotation.x = H; return g; }
// 산소통과 마스크
export function oxygenSet(p) { const g = grp(p, -0.9, 0, 0), k = paint(0x3f8f68); lathe(g, [[0, 0], [0.66, 0], [0.72, 0.1], [0.72, 3.2], [0.6, 3.6], [0.28, 3.85], [0.2, 3.9], [0.2, 4.05], [0, 4.05]], k); mesh(g, new THREE.CylinderGeometry(0.728, 0.728, 0.8, 48, 1, true, -0.9, 1.8), matte(0xffffff), 0, 2.2, 0); const m = metal(0xb7c0c8); box(g, 0.36, 0.36, 0.36, m, 0, 4.2, 0, 0.05); const w = cyl(g, 0.26, 0.26, 0.12, paint(0x26241f), 0, 4.46, 0); w.userData.k = 1; const d = cyl(g, 0.3, 0.3, 0.14, m, 0.42, 4.2, 0.12); d.rotation.x = H; cyl(g, 0.24, 0.24, 0.03, matte(0xffffff), 0.42, 4.2, 0.21).rotation.x = H;
  tube(p, [[-0.35, 4.1, 0.1], [0.5, 3.9, 0.3], [0.8, 2.6, 0.5], [0.9, 1.4, 0.6], [1.7, 1.0, 0.7], [2.05, 1.5, 0.6]], 0.06, tr(0x8fc4b0, 0.9), { n: 90 }); const q = grp(p, 2.15, 1.7, 0.5); q.rotation.set(-0.35, -0.35, 0); od(ball(q, 0, 0.35, 0, 0.72, 0.92, 0.55, tr(0xa9d8d6, 0.55, { side: THREE.DoubleSide })), 5); const e = od(torus(q, 0.78, 0.06, tr(0x6fae9f, 0.95), 0, 0.35, -0.1), 6); e.scale.y = 1.22; cyl(q, 0.16, 0.16, 0.3, paint(0xf1ede4), 0, 0.0, 0.52).rotation.x = H; for (const s of [-1, 1]) tube(q, [[0.72 * s, 0.5, -0.1], [1.0 * s, 0.75, -0.4], [0.6 * s, 1.0, -0.9]], 0.035, matte(0xf1ede4)); }
