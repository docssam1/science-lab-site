// 고등 물리학 3단원 「빛과 물질」 부품: 프리즘·비눗방울·CD·간섭 물결·이중 슬릿·광학대·영상 센서·전자 현미경·방전관·웨이퍼·회로·우주선.
import { THREE } from './rig.js';
import * as P from './parts.js';
import * as M from './parts-m21-u03.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, glass, mesh } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, exp, hypot, max, min, sqrt, atan2 } = Math;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const basic = (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
const quiet = m => { m.userData.noShadow = true; return m; };
const WOOD = 0xd9a766;

export const table = (p, w, d, x = 0, z = 0, c = WOOD) => box(p, w, 0.2, d, matte(c, { roughness: 0.6 }), x, -0.1, z, 0.08);

// 유리 프리즘과 흰빛이 색으로 갈라지는 모습
export function prism(p, x, z, { s = 1, beams = true } = {}) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  const sh = new THREE.Shape(); sh.moveTo(-0.8, 0); sh.lineTo(0.8, 0); sh.lineTo(0, 1.39); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.8, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }); geo.translate(0, 0, -0.4);
  const m = mesh(g, geo, new THREE.MeshPhysicalMaterial({ color: 0xcfeaf8, roughness: 0.02, metalness: 0.1, transparent: true, opacity: 0.42, clearcoat: 1, depthWrite: false })); m.renderOrder = 3; quiet(m);
  for (const v of [[-0.8, 0], [0.8, 0], [0, 1.39]]) line(g, [v[0], v[1], -0.42], [v[0], v[1], 0.42], basic(0x8ec2dd), 0.014);
  for (const zz of [-0.42, 0.42]) { line(g, [-0.8, 0, zz], [0.8, 0, zz], basic(0x8ec2dd), 0.012); line(g, [-0.8, 0, zz], [0, 1.39, zz], basic(0x8ec2dd), 0.012); line(g, [0.8, 0, zz], [0, 1.39, zz], basic(0x8ec2dd), 0.012); }
  if (beams) {
    quiet(line(g, [-2.3, 0.35, 0.1], [-0.42, 0.66, 0.1], basic(0xfff4cf), 0.045));
    [0xe8453a, 0xf5932b, 0xf5d33a, 0x44b45a, 0x3a9be0, 0x4a5fd0, 0x8a4fc4].forEach((c, i) => quiet(line(g, [0.42, 0.66, 0.1], [2.5, 0.72 - i * 0.11, 0.1 + i * 0.015], basic(c), 0.028)));
  }
  return g;
}

// 비눗방울: 얇은 막의 무지갯빛
export function bubble(p, x, y, z, r, { phase = 0 } = {}) {
  const W = 256, c = document.createElement('canvas'); c.width = W; c.height = W; const g = c.getContext('2d');
  const bands = ['#f7a8c4', '#f6d47a', '#9fe0a8', '#8fd0f4', '#b9a6f0', '#f7a8c4', '#f6d47a', '#9fe0a8', '#8fd0f4'];
  const q = g.createLinearGradient(0, 0, W * 0.3, W); bands.forEach((b, i) => q.addColorStop(min(1, max(0, i / (bands.length - 1) + 0.03 * sin(i + phase))), b)); g.fillStyle = q; g.fillRect(0, 0, W, W);
  for (let i = 0; i < 26; i++) { g.strokeStyle = bands[(i * 3) % 5]; g.globalAlpha = 0.5; g.lineWidth = 5 + (i % 4) * 2; g.beginPath(); for (let u = 0; u <= W; u += 8) { const v = i * 11 + 12 * sin(u / 40 + i + phase) + 6 * sin(u / 17 + i * 2); u ? g.lineTo(u, v) : g.moveTo(u, v); } g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping;
  const a = mesh(p, new THREE.SphereGeometry(r, 96, 64), new THREE.MeshPhysicalMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.18, transparent: true, opacity: 0.46, roughness: 0.02, metalness: 0.15, clearcoat: 1, depthWrite: false, iridescence: 1, iridescenceIOR: 1.33, iridescenceThicknessRange: [250, 750] }), x, y, z); a.renderOrder = 4; quiet(a);
  const rim = mesh(p, new THREE.TorusGeometry(r * 0.995, r * 0.008, 8, 120), basic(0x9fc4e8, { transparent: true, opacity: 0.9 }), x, y, z); quiet(rim);
  for (const [dx, dy, s] of [[-0.4, 0.45, 0.16], [0.45, -0.4, 0.07]]) { const h = mesh(p, new THREE.SphereGeometry(r * s, 24, 16), basic(0xffffff, { transparent: true, opacity: 0.85 }), x + dx * r, y + dy * r, z + 0.8 * r); h.scale.set(1.25, 0.7, 0.2); h.rotation.z = 0.7; quiet(h); }
  return [x, y, z];
}
export function wand(p, x, z, y) {
  const m = paint(0x2f6fb0);
  torus(p, 0.34, 0.045, m, x, y, z);
  tube(p, [[x, y - 0.34, z], [x - 0.1, y - 0.8, z], [x - 0.22, y - 1.3, z]], 0.055, m);
}

// CD: 원판에 방향마다 다른 색
export function disc(p, x, y, z, R, { tilt = -0.25, stand = false } = {}) {
  const S = 1024, c = document.createElement('canvas'); c.width = S; c.height = S; const g = c.getContext('2d');
  const q = g.createConicGradient(0.6, S / 2, S / 2);
  const cols = ['#c9ced6', '#d9dde3', '#e0535a', '#f0a03a', '#f1dd55', '#59bf6b', '#45a9e0', '#7a6ad0', '#d9dde3', '#c2c8d1', '#d3d8df', '#e0535a', '#f0a03a', '#f1dd55', '#59bf6b', '#45a9e0', '#7a6ad0', '#d0d5dc', '#c9ced6'];
  cols.forEach((col, i) => q.addColorStop(i / (cols.length - 1), col)); g.fillStyle = q; g.fillRect(0, 0, S, S);
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.2; for (let r = S * 0.19; r < S * 0.49; r += 5) { g.beginPath(); g.arc(S / 2, S / 2, r, 0, 2 * PI); g.stroke(); }
  g.fillStyle = '#b9c0ca'; g.beginPath(); g.arc(S / 2, S / 2, S * 0.17, 0, 2 * PI); g.fill();
  g.fillStyle = '#e7ebf0'; g.beginPath(); g.arc(S / 2, S / 2, S * 0.12, 0, 2 * PI); g.fill();
  g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(S / 2, S / 2, S * 0.062, 0, 2 * PI); g.fill();
  g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.arc(S / 2, S / 2, S * 0.497, 0, 2 * PI); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const root = grp(p, x, y, z); root.rotation.x = tilt;
  const m = mesh(root, new THREE.CircleGeometry(R, 128), new THREE.MeshStandardMaterial({ map: t, roughness: 0.22, metalness: 0.45, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.22, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide }), 0, 0, 0.02);
  torus(root, R, 0.022, metal(0xd6dde6), 0, 0, 0); torus(root, R * 0.124, 0.014, metal(0xc4cbd5), 0, 0, 0.02);
  if (stand) box(p, R * 1.4, 0.14, 0.6, paint(0x3a4550), x, 0.07, z, 0.04);
  return m;
}

// 두 점 파원의 간섭: 수면 높이를 두 물결의 합으로 만든다
export function ripple(p, { W = 8, D = 5.4, sep = 1.4, lam = 0.72, amp = 0.085 } = {}) {
  const nx = 320, nz = 216, pos = [], col = [], ix = [];
  const lo = new THREE.Color(0x1d5f9e), mid = new THREE.Color(0x57a9da), hi = new THREE.Color(0xf2fbff), z0 = -D / 2;
  const s1 = [-sep / 2, z0 + 0.25], s2 = [sep / 2, z0 + 0.25];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = -W / 2 + W * i / nx, z = z0 + D * j / nz, r1 = hypot(x - s1[0], z - s1[1]), r2 = hypot(x - s2[0], z - s2[1]);
    const a1 = cos(r1 * 2 * PI / lam) / sqrt(0.6 + r1 * 0.5), a2 = cos(r2 * 2 * PI / lam) / sqrt(0.6 + r2 * 0.5), h = a1 + a2;
    pos.push(x, 0.22 + amp * h, z);
    const c = h > 0 ? mid.clone().lerp(hi, min(1, h / 1.6)) : mid.clone().lerp(lo, min(1, -h / 1.6)); col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const o = j * (nx + 1) + i; ix.push(o, o + nx + 1, o + 1, o + 1, o + nx + 1, o + nx + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals();
  quiet(mesh(p, g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.1 })));
  const tray = paint(0x39475a);
  for (const s of [-1, 1]) { box(p, 0.16, 0.5, D + 0.32, tray, s * (W / 2 + 0.08), 0.2, 0, 0.04); box(p, W + 0.32, 0.5, 0.16, tray, 0, 0.2, s * (D / 2 + 0.08), 0.04); }
  for (const s of [s1, s2]) { cyl(p, 0.1, 0.1, 0.5, paint(0xf2b632), s[0], 0.62, s[1], 32); P.mesh(p, new THREE.SphereGeometry(0.14, 32, 16), paint(0xf2b632), s[0], 0.38, s[1]); }
  box(p, sep + 0.5, 0.16, 0.22, paint(0x3a4550), 0, 0.92, s1[1], 0.05);
  return { s1: [s1[0], 0.9, s1[1]], s2: [s2[0], 0.9, s2[1]], near: [0, 0.3, D / 2 - 0.3] };
}

// 이중 슬릿 장치: 레이저 → 슬릿 판 → 스크린(간섭무늬)
export function slitRig(p) {
  table(p, 9.4, 3.6);
  const y = 1.5;
  M.laser(p, [-2.9, y, 0], [0, y, 0], { len: 1.35 });
  M.clampStand(p, -4.1, -0.9, [-3.55, y, 0]);
  // 슬릿 판(yz 평면)
  const plate = paint(0x222b36);
  box(p, 0.12, 0.9, 1.3, plate, -1.0, y + 0.55, 0, 0.02); box(p, 0.12, 0.9, 1.3, plate, -1.0, y - 0.55, 0, 0.02);
  box(p, 0.12, 0.2, 0.55, plate, -1.0, y, -0.37, 0.01); box(p, 0.12, 0.2, 0.55, plate, -1.0, y, 0.37, 0.01); box(p, 0.12, 0.2, 0.1, plate, -1.0, y, 0, 0.005);
  cyl(p, 0.07, 0.07, y - 0.95, metal(), -1.0, (y - 0.95) / 2, 0); box(p, 0.8, 0.14, 0.8, paint(0x3a4550), -1.0, 0.07, 0, 0.04);
  quiet(line(p, [-2.9, y, 0], [-1.06, y, 0], basic(0xff3b30), 0.028));
  // 스크린: 빛을 받는 면이 레이저 쪽(−x)
  const w = 2.9, h = 1.5, c = document.createElement('canvas'); c.width = 580; c.height = 300; const g = c.getContext('2d');
  g.fillStyle = '#f7f7f2'; g.fillRect(0, 0, 580, 300);
  for (let u = 0; u < 580; u++) { const d = (u - 290) / 46, I = cos(PI * d) ** 2 * exp(-((u - 290) ** 2) / (2 * 140 ** 2)); if (I < 0.02) continue; const q = g.createLinearGradient(0, 90, 0, 210); q.addColorStop(0, 'rgba(235,30,25,0)'); q.addColorStop(0.5, `rgba(235,30,25,${min(1, I * 1.2)})`); q.addColorStop(1, 'rgba(235,30,25,0)'); g.fillStyle = q; g.fillRect(u, 90, 1.2, 120); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const scr = grp(p, 2.9, y, 0); scr.rotation.y = -H + 0.62;
  box(scr, w + 0.16, h + 0.16, 0.08, paint(0x3a4550), 0, 0, -0.06, 0.03); mesh(scr, new THREE.PlaneGeometry(w, h), basic(0xffffff, { map: t }), 0, 0, 0);
  cyl(p, 0.07, 0.07, y - 0.8, metal(), 3.0, (y - 0.8) / 2, -0.05); box(p, 0.9, 0.14, 0.9, paint(0x3a4550), 3.0, 0.07, 0, 0.04);
  return { laser: [-2.3, y + 0.16, 0], slit: [-1.0, y + 1.0, 0], screen: [2.9, y + 0.8, 0], beam: [-1.7, y, 0], dist0: [-1.0, 0.0, 1.5], dist1: [2.9, 0.0, 1.5] };
}

// 광학대: 양초(물체) – 볼록 렌즈 – 스크린(거꾸로 선 같은 크기의 상). 2F에 둔 모습
export function bench(p) {
  box(p, 9.0, 0.22, 1.0, metal(0x9aa4b0, { roughness: 0.45 }), 0, 0.11, 0, 0.05);
  for (let x = -4.3; x <= 4.31; x += 0.43) box(p, 0.022, 0.01, 0.22, matte(0x2b3340), x, 0.228, 0.36, 0.002);
  const axis = 1.75, U = 3.2;
  const post = (x, top) => { box(p, 0.55, 0.16, 0.9, paint(0x3a4550), x, 0.3, 0, 0.05); cyl(p, 0.06, 0.06, top - 0.3, metal(), x, (top + 0.3) / 2, 0); };
  post(-U, 0.55); const cd = grp(p, -U, 0.5, 0); M.candle(cd, 0, 0, 0.82);
  post(0, axis - 1.05); M.lens(p, 0, axis, 0, 0.95, true, H);
  const c = document.createElement('canvas'); c.width = 400; c.height = 560; const g = c.getContext('2d');
  g.fillStyle = '#fbfaf5'; g.fillRect(0, 0, 400, 560);
  // 상: 위아래가 뒤집힌 양초 (광축은 가운데 y=280)
  g.save(); g.translate(200, 280); g.scale(1, -1);
  g.fillStyle = '#e9dfc0'; g.fillRect(-34, 8, 68, 120);
  g.fillStyle = 'rgba(160,130,60,.9)'; g.beginPath(); g.ellipse(0, 150, 66, 16, 0, 0, 2 * PI); g.fill(); g.fillRect(-52, 130, 104, 16);
  const flame = (w, h, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, -h); g.bezierCurveTo(w, -h * 0.45, w, 6, 0, 8); g.bezierCurveTo(-w, 6, -w, -h * 0.45, 0, -h); g.fill(); };
  flame(36, 104, '#ffab2e'); flame(17, 58, '#fff3a8'); g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  post(U, axis - 1.3); const scr = grp(p, U, axis, 0); scr.rotation.y = -H + 0.55;
  box(scr, 1.95, 2.66, 0.08, paint(0x3a4550), 0, 0, -0.06, 0.03); mesh(scr, new THREE.PlaneGeometry(1.82, 2.55), basic(0xffffff, { map: t }), 0, 0, 0);
  return { object: [-U, axis + 0.3, 0], lens: [0, axis + 1.05, 0], screen: [U, axis + 1.4, 0], o: [-U, 0.0, 0.7], l: [0, 0.0, 0.7], s: [U, 0.0, 0.7] };
}

// 영상 센서: 초록 기판 위의 화소판, 그 위에 떠 있는 렌즈
export function sensor(p) {
  table(p, 6.4, 5.0, 0, 0, 0x4a5563);
  box(p, 4.0, 0.14, 3.4, paint(0x1f7a52), 0, 0.07, 0, 0.04);
  for (let i = 0; i < 26; i++) { const a = i * 2.39996, r = 1.55 + 0.2 * sin(i * 5); const x = r * cos(a) * 1.1, z = r * sin(a) * 0.92; if (Math.abs(x) < 1.2 && Math.abs(z) < 1.2) continue; box(p, i % 3 ? 0.18 : 0.3, 0.09, i % 2 ? 0.12 : 0.22, paint(i % 4 ? 0x222a33 : 0xc9a24a), x, 0.18, z, 0.015); }
  box(p, 2.1, 0.16, 2.1, paint(0x2b3038), 0, 0.22, 0, 0.03);
  for (let i = -6; i <= 6; i++) for (const s of [-1, 1]) { box(p, 0.06, 0.03, 0.2, metal(0xd8b45c), i * 0.14, 0.16, s * 1.13, 0.005); box(p, 0.2, 0.03, 0.06, metal(0xd8b45c), s * 1.13, 0.16, i * 0.14, 0.005); }
  const c = document.createElement('canvas'); c.width = 640; c.height = 640; const g = c.getContext('2d');
  g.fillStyle = '#10141c'; g.fillRect(0, 0, 640, 640);
  const cols = [['#d8453f', '#3fae5c'], ['#3fae5c', '#3a6fd6']];
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { g.fillStyle = cols[j % 2][i % 2]; g.globalAlpha = 0.86; g.fillRect(i * 40 + 3, j * 40 + 3, 34, 34); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const chip = mesh(p, new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.18, metalness: 0.2, clearcoat: 1, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.18 }), 0, 0.305, 0); chip.rotation.x = -H;
  const barrel = grp(p, 0, 2.05, 0);
  const shell = paint(0x2a313b, { metalness: 0.3 });
  lathe(barrel, [[0.95, -0.3], [1.14, -0.3], [1.16, 0.2], [1.06, 0.26], [1.04, 0.36], [0.86, 0.36], [0.86, 0.22], [0.95, -0.3]], shell, 0, 0, 0);
  const dome = mesh(barrel, new THREE.SphereGeometry(1.2, 64, 24, 0, 2 * PI, 0, 0.8), glass(0x6fb4dc, 0.5), 0, -0.63, 0); quiet(dome);
  torus(barrel, 0.88, 0.03, metal(), 0, 0.37, 0).rotation.x = H;
  return { lens: [1.15, 2.3, 0], sensor: [0.85, 0.34, 0.85], board: [-1.9, 0.14, 1.4], pixel: [-0.5, 0.33, 0.5] };
}

// 전자 현미경: 긴 기둥(전자총·자기 렌즈·시료실)과 모니터
export function microscope(p) {
  table(p, 8.6, 3.4, 0, 0, 0x8d98a6);
  const x = -1.6, body = paint(0xe8ebef, { roughness: 0.3 }), ring = paint(0x39475a), trim = metal(0xaab4c0);
  box(p, 2.4, 0.9, 1.8, body, x, 0.45, 0, 0.12);
  cyl(p, 0.82, 0.86, 0.36, ring, x, 1.08, 0);
  let y = 1.26;
  for (const [r, h] of [[0.55, 0.62], [0.62, 0.56], [0.55, 0.62], [0.6, 0.56]]) { cyl(p, r, r, h, body, x, y + h / 2, 0); cyl(p, r + 0.08, r + 0.08, 0.1, ring, x, y + h, 0); y += h + 0.05; }
  cyl(p, 0.34, 0.4, 0.62, trim, x, y + 0.31, 0); P.mesh(p, new THREE.SphereGeometry(0.34, 48, 24, 0, 2 * PI, 0, H), ring, x, y + 0.62, 0);
  tube(p, [[x + 0.1, y + 0.9, 0], [x + 0.5, y + 1.25, -0.2], [x + 1.2, y + 0.6, -0.5], [x + 1.3, 0.5, -0.6]], 0.055, matte(0x222a33));
  for (const s of [-1, 1]) { const k = cyl(p, 0.12, 0.12, 0.34, trim, x + s * 0.72, 2.0, 0.12, 32); k.rotation.z = H; }
  const c = document.createElement('canvas'); c.width = 480; c.height = 340; const g = c.getContext('2d');
  g.fillStyle = '#20262e'; g.fillRect(0, 0, 480, 340);
  for (let i = 0; i < 900; i++) { const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12345.678; const u = (a - Math.floor(a)) * 480, v = (b - Math.floor(b)) * 340; g.fillStyle = `rgba(200,205,210,${0.04 + (i % 5) * 0.012})`; g.beginPath(); g.arc(u, v, 2 + i % 4, 0, 2 * PI); g.fill(); }
  for (const [u, v, r] of [[150, 130, 62], [305, 205, 74], [350, 80, 46], [110, 265, 40]]) {
    for (let k = 0; k < 24; k++) { const a = k / 24 * 2 * PI; g.strokeStyle = '#c9ced4'; g.lineWidth = 5; g.beginPath(); g.moveTo(u + cos(a) * r * 0.9, v + sin(a) * r * 0.9); g.lineTo(u + cos(a) * r * 1.2, v + sin(a) * r * 1.2); g.stroke(); g.fillStyle = '#e6e9ec'; g.beginPath(); g.arc(u + cos(a) * r * 1.22, v + sin(a) * r * 1.22, 6, 0, 2 * PI); g.fill(); }
    const q = g.createRadialGradient(u - r * 0.3, v - r * 0.3, 4, u, v, r); q.addColorStop(0, '#eceff2'); q.addColorStop(1, '#5d6570'); g.fillStyle = q; g.beginPath(); g.arc(u, v, r, 0, 2 * PI); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const mon = grp(p, 2.1, 0, 0.1); mon.rotation.y = -0.22;
  box(mon, 3.0, 2.2, 0.16, paint(0x2a313b), 0, 2.0, 0, 0.08); mesh(mon, new THREE.PlaneGeometry(2.76, 1.96), basic(0xffffff, { map: t }), 0, 2.0, 0.09);
  box(mon, 0.3, 0.8, 0.14, metal(), 0, 0.6, -0.06, 0.03); box(mon, 1.3, 0.1, 0.8, metal(), 0, 0.05, 0, 0.04);
  return { gun: [x + 0.3, y + 0.5, 0.2], lens: [x + 0.66, 2.9, 0.2], chamber: [x + 0.84, 1.08, 0.3], screen: [2.1, 3.0, 0.2] };
}

// 방전관과 전원 장치, 손에 드는 분광기
export function dischargeRig(p, { color = 0xff6fa8, spectro = true } = {}) {
  table(p, 7.6, 3.4);
  const x = -1.2;
  box(p, 1.9, 0.9, 1.2, paint(0x39475a), x, 0.45, 0, 0.1);
  cyl(p, 0.14, 0.14, 0.06, paint(0xf2b632), x - 0.5, 0.45, 0.62, 32).rotation.x = H;
  box(p, 0.3, 0.16, 0.05, paint(0xd2432f), x + 0.45, 0.45, 0.61, 0.02);
  for (const s of [0.95, 3.25]) { box(p, 0.5, 0.3, 0.4, paint(0x222a33), x, s, 0, 0.06); cyl(p, 0.09, 0.09, 0.2, metal(0xc9a24a), x, s + (s < 2 ? 0.22 : -0.22), 0); }
  line(p, [x - 0.62, 0.9, -0.2], [x - 0.62, 3.35, -0.2], metal(), 0.06); line(p, [x - 0.62, 3.3, -0.2], [x, 3.3, -0.1], metal(), 0.05);
  quiet(cyl(p, 0.055, 0.055, 1.9, basic(color), x, 2.1, 0, 32));
  for (const [r, o] of [[0.1, 0.42], [0.18, 0.2], [0.3, 0.08]]) quiet(cyl(p, r, r, 1.8, basic(color, { transparent: true, opacity: o, depthWrite: false }), x, 2.1, 0, 40));
  quiet(cyl(p, 0.13, 0.13, 2.0, glass(0xd8eef8, 0.26), x, 2.1, 0, 48));
  if (spectro) {
    const s = grp(p, 1.9, 2.1, 0.35); s.rotation.y = 0.14;
    cyl(s, 0.3, 0.3, 1.9, paint(0x2f6fb0), 0, 0, 0, 48).rotation.z = H;
    for (const u of [-0.95, 0.95]) torus(s, 0.3, 0.04, metal(), u, 0, 0).rotation.y = H;
    cyl(s, 0.16, 0.16, 0.24, paint(0x222a33), 1.05, 0, 0, 32).rotation.z = H;
    box(p, 1.0, 0.14, 0.8, paint(0x3a4550), 1.9, 0.07, 0.35, 0.04); cyl(p, 0.06, 0.06, 1.75, metal(), 1.9, 0.95, 0.35);
  }
  return { tube: [x + 0.14, 2.6, 0], power: [x + 0.95, 0.45, 0.6], spectro: [1.9, 2.42, 0.35], slit: [0.98, 2.1, 0.45], eye: [2.95, 2.1, 0.2] };
}

// 웨이퍼: 칩이 바둑판처럼 새겨진 둥근 실리콘 판
export function wafer(p, x, y, z, R, { tilt = -H, dies = 11 } = {}) {
  const S = 1024, c = document.createElement('canvas'); c.width = S; c.height = S; const g = c.getContext('2d');
  const q = g.createLinearGradient(0, 0, S, S); [['#6f7f9a', 0], ['#8a9ac0', 0.25], ['#b79fc4', 0.42], ['#8fb9c2', 0.6], ['#9aa6bd', 0.78], ['#707e98', 1]].forEach(([col, k]) => q.addColorStop(k, col)); g.fillStyle = q; g.fillRect(0, 0, S, S);
  const d = S / dies;
  for (let j = 0; j < dies; j++) for (let i = 0; i < dies; i++) {
    const cx = (i + 0.5) * d - S / 2, cy = (j + 0.5) * d - S / 2; if (hypot(cx, cy) > S * 0.43) continue;
    g.strokeStyle = 'rgba(250,250,255,.85)'; g.lineWidth = 3; g.strokeRect(i * d + 4, j * d + 4, d - 8, d - 8);
    g.fillStyle = 'rgba(40,52,82,.55)'; g.fillRect(i * d + 12, j * d + 12, d * 0.46, d * 0.34); g.fillRect(i * d + 12, j * d + d * 0.56, d - 24, d * 0.12);
    g.fillStyle = 'rgba(230,196,110,.8)'; g.fillRect(i * d + d * 0.66, j * d + 12, d * 0.2, d * 0.34);
    for (let k = 0; k < 5; k++) g.fillRect(i * d + 14 + k * d * 0.16, j * d + d * 0.77, d * 0.07, d * 0.08);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const w = grp(p, x, y, z); w.rotation.x = tilt;
  const m = mesh(w, new THREE.CircleGeometry(R, 160), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.2, metalness: 0.55, clearcoat: 1, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.1, iridescence: 0.7, iridescenceIOR: 1.4 }), 0, 0, 0.041);
  cyl(w, R, R, 0.08, metal(0x8b95a8), 0, 0, 0, 160).rotation.x = H;
  return m;
}

// 여는 그림: 빛을 다루는 것들을 놓은 실험대
export function opener(p) {
  box(p, 15, 0.5, 5.2, matte(0xc99256, { roughness: 0.55 }), 0, -0.25, 0, 0.06);
  for (let i = -3; i <= 3; i++) box(p, 0.02, 0.012, 5.0, matte(0xb27c45), i * 1.9 + 0.4, 0.006, 0, 0.003);
  // 뒤: 방전관, CD, 웨이퍼
  const x = -3.6;
  box(p, 1.3, 0.6, 0.9, paint(0x39475a), x, 0.3, -1.1, 0.08);
  for (const s of [0.66, 3.3]) box(p, 0.44, 0.26, 0.36, paint(0x222a33), x, s, -1.1, 0.05);
  line(p, [x - 0.5, 0.6, -1.3], [x - 0.5, 3.36, -1.3], metal(), 0.05); line(p, [x - 0.5, 3.34, -1.3], [x, 3.34, -1.15], metal(), 0.045);
  quiet(cyl(p, 0.06, 0.06, 2.4, basic(0xff6fa8), x, 1.98, -1.1, 32));
  for (const [r, o] of [[0.11, 0.4], [0.2, 0.17], [0.34, 0.07]]) quiet(cyl(p, r, r, 2.3, basic(0xff6fa8, { transparent: true, opacity: o, depthWrite: false }), x, 1.98, -1.1, 40));
  quiet(cyl(p, 0.14, 0.14, 2.5, glass(0xd8eef8, 0.26), x, 1.98, -1.1, 48));
  disc(p, 3.0, 1.6, -1.5, 1.5, { tilt: -0.16, stand: true });
  wafer(p, 0.45, 1.3, -1.95, 1.2, { tilt: -0.22 }); box(p, 1.8, 0.16, 0.6, paint(0x3a4550), 0.45, 0.08, -1.95, 0.04);
  // 가운데: 비눗방울과 통
  wand(p, -1.55, -0.2, 2.45);
  lathe(p, [[0, 0], [0.42, 0], [0.46, 0.06], [0.46, 0.95], [0.36, 1.1], [0.2, 1.16], [0.2, 1.3], [0.16, 1.3], [0, 1.28]], paint(0x5fb0d8, { roughness: 0.25 }), -1.78, 0, -0.2);
  cyl(p, 0.47, 0.47, 0.5, paint(0xf4efe2), -1.78, 0.55, -0.2, 48);
  bubble(p, -0.55, 4.35, -0.3, 1.08); bubble(p, 1.45, 5.75, -0.6, 0.72, { phase: 2 }); bubble(p, -2.35, 5.85, -0.8, 0.5, { phase: 4 }); bubble(p, 0.4, 6.95, -0.9, 0.3, { phase: 6 });
  // 앞: 프리즘과 렌즈
  prism(p, 0.1, 1.35, { s: 1.2 });
  M.ringStand(p, 3.85, 1.35, 1.25, 0.68); M.lens(p, 3.85, 1.35, 1.25, 0.66, true, -0.3);
  return { bubble: [-0.75, 4.05, 0], c: [0, 0, 0] };
}

// 건전지·스위치·저항·LED 회로
export function circuit(p, { on = true } = {}) {
  table(p, 8.0, 4.4, 0, 0, 0xe6dccb);
  const wire = (pts, c) => tube(p, pts, 0.045, matte(c), { n: 80 });
  box(p, 2.1, 0.34, 1.3, paint(0x2b3038), -2.3, 0.17, 0.6, 0.08);
  for (const [dz, s] of [[-0.3, 1], [0.3, -1]]) { const b = cyl(p, 0.27, 0.27, 1.6, paint(0x2f8a5b), -2.3, 0.5, 0.6 + dz, 40); b.rotation.z = H; cyl(p, 0.1, 0.1, 0.12, metal(0xd8b45c), -2.3 + s * 0.86, 0.5, 0.6 + dz, 24).rotation.z = H; cyl(p, 0.275, 0.275, 0.3, paint(0xe8e4da), -2.3 + s * 0.5, 0.5, 0.6 + dz, 40).rotation.z = H; }
  box(p, 0.9, 0.16, 0.5, paint(0xd9d3c4), -0.6, 0.08, -1.3, 0.05); const lever = box(p, 0.75, 0.1, 0.18, metal(), -0.55, 0.3, -1.3, 0.03); lever.rotation.z = on ? 0.02 : 0.45;
  for (const s of [-0.32, 0.32]) cyl(p, 0.07, 0.07, 0.2, metal(0xc9a24a), -0.6 + s, 0.22, -1.3, 20);
  const res = cyl(p, 0.14, 0.14, 0.75, paint(0xe3c48f), 1.6, 0.3, -1.3, 32); res.rotation.z = H;
  [0x6b3f22, 0x23272e, 0x6b3f22, 0xc9a24a].forEach((c, i) => cyl(p, 0.145, 0.145, 0.06, paint(c), 1.4 + i * 0.13, 0.3, -1.3, 32).rotation.z = H);
  const lx = 2.6, lz = 0.6;
  box(p, 1.1, 0.14, 0.7, paint(0x3a4550), lx, 0.07, lz, 0.04);
  for (const [s, h] of [[-0.16, 0.6], [0.16, 0.5]]) line(p, [lx + s, 0.1, lz], [lx + s, 0.1 + h, lz], metal(), 0.025);
  const led = on ? basic(0xff4a3d) : paint(0x9c2a22);
  quiet(cyl(p, 0.3, 0.3, 0.45, on ? basic(0xff5a4a, { transparent: true, opacity: 0.92 }) : led, lx, 0.92, lz, 40));
  quiet(P.mesh(p, new THREE.SphereGeometry(0.3, 40, 20, 0, 2 * PI, 0, H), on ? basic(0xff7263, { transparent: true, opacity: 0.95 }) : led, lx, 1.14, lz));
  cyl(p, 0.36, 0.36, 0.08, on ? basic(0xd93a2f) : led, lx, 0.7, lz, 40);
  if (on) for (const [r, o] of [[0.46, 0.22], [0.66, 0.11]]) quiet(P.mesh(p, new THREE.SphereGeometry(r, 40, 20), basic(0xff6a50, { transparent: true, opacity: o, depthWrite: false }), lx, 1.05, lz));
  wire([[-1.44, 0.5, 0.3], [-1.3, 0.12, -0.6], [-1.1, 0.12, -1.3], [-0.92, 0.3, -1.3]], 0xc8453a);
  wire([[-0.28, 0.3, -1.3], [0.4, 0.1, -1.42], [1.22, 0.3, -1.3]], 0xc8453a);
  wire([[1.98, 0.3, -1.3], [2.6, 0.14, -0.9], [2.44, 0.12, -0.2], [2.44, 0.22, 0.6]], 0xc8453a);
  wire([[2.76, 0.22, 0.6], [2.9, 0.12, 1.3], [0.4, 0.1, 1.55], [-1.3, 0.12, 1.3], [-1.44, 0.5, 0.9]], 0x23272e);
  return { battery: [-2.3, 0.85, 0.3], sw: [-0.6, 0.45, -1.3], resistor: [1.6, 0.5, -1.3], led: [2.6, 1.5, 0.6] };
}

// 우주선(오른쪽이 앞)
export function ship(p, x = 0, y = 1.4, { sx = 1, flame = true } = {}) {
  const g = grp(p, x, y, 0); g.scale.x = sx;
  const body = paint(0xe9edf2, { metalness: 0.25, roughness: 0.28 }), trim = paint(0xd2432f), dk = paint(0x39475a);
  const hull = lathe(g, [[0, -2.2], [0.5, -2.18], [0.72, -1.6], [0.8, -0.4], [0.74, 0.7], [0.55, 1.55], [0.28, 2.15], [0, 2.4]], body, 0, 0, 0); hull.rotation.z = -H;
  torus(g, 0.79, 0.06, trim, -0.6, 0, 0).rotation.y = H; torus(g, 0.6, 0.05, trim, 1.4, 0, 0).rotation.y = H;
  for (const u of [-0.1, 0.55, 1.15]) { torus(g, 0.19, 0.045, dk, u, 0.08, 0.76 - (u > 1 ? 0.1 : 0)); quiet(P.mesh(g, new THREE.CircleGeometry(0.18, 40), basic(0x9fd4f2), u, 0.08, 0.77 - (u > 1 ? 0.1 : 0))); }
  for (const s of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(-2.3, 0); sh.lineTo(-1.0, 0); sh.lineTo(-1.9, 1.0 * s); sh.lineTo(-2.45, 1.05 * s); sh.closePath(); const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }); geo.translate(0, 0, -0.06); mesh(g, geo, trim, 0, s * 0.55, 0); }
  cyl(g, 0.34, 0.46, 0.35, dk, -2.36, 0, 0, 48).rotation.z = H;
  if (flame) { for (const [r, l, c, o] of [[0.34, 1.3, 0xffa62b, 0.8], [0.2, 0.9, 0xfff0a0, 0.95]]) { const f = quiet(P.mesh(g, new THREE.ConeGeometry(r, l, 40), basic(c, { transparent: true, opacity: o }), -2.55 - l / 2, 0, 0)); f.rotation.z = H; } }
  return { nose: [x + 2.4 * sx, y, 0], tail: [x - 2.45 * sx, y, 0], top: [x, y + 0.82, 0], window: [x + 0.55 * sx, y + 0.08, 0.8] };
}
