// 중등 2-1 3단원 「빛과 파동」 3D 부품. 거울·렌즈에 비친 상은 거울·렌즈 공식의 배율로 물체를 다시 놓아 그리고,
// 굴절(빨대·동전)은 스넬 법칙으로 겉보기 자리를 계산한다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { blob, chain, ell, cap, join, pipe, vflesh } from './parts-s51-u04.js';
const { grp, box, cyl, torus, tube, line, paint, matte, metal, glass, mesh, lathe } = P;
const PI = Math.PI, H = PI / 2, { sin, cos, sqrt, abs, max, min, hypot } = Math;
const V = a => new THREE.Vector3(...a);
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const rnd = n => { const x = sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const ball = (p, x, y, z, a, b, c, mat) => { const m = mesh(p, new THREE.SphereGeometry(1, 40, 24), mat, x, y, z); m.scale.set(a, b, c); return m; };
export const basic = (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
export const quiet = m => { m.userData.noShadow = true; return m; };
export const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export const poly = (p, pts, depth, mat, x = 0, y = 0, z = 0, bevel = 0.02, holes = []) => {
  const path = (s, q) => { q.forEach((v, i) => i ? s.lineTo(...v) : s.moveTo(...v)); s.closePath(); return s; };
  const s = path(new THREE.Shape(), pts); for (const h of holes) s.holes.push(path(new THREE.Path(), h));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 40 }); g.translate(0, 0, -depth / 2);
  return mesh(p, g, mat, x, y, z);
};
export const smooth = (pts, n = 120, closed = true) => new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(q[0], q[1], 0)), closed, 'centripetal').getPoints(n).map(v => [v.x, v.y]);

// ── 인형(곰). 앞(+z)을 보고 오른손(화면 왼쪽)에 빨간 깃발을 든다. 발바닥 y=0, 키 약 1.55
export function doll(p) {
  const g = grp(p);
  const f = join(0.07,
    ell([0, 0.52, 0], [0.3, 0.34, 0.25]), ell([0, 1.03, 0.02], [0.33, 0.3, 0.29]),
    ell([-0.25, 1.3, 0], [0.13, 0.13, 0.07]), ell([0.25, 1.3, 0], [0.13, 0.13, 0.07]),
    chain([[-0.22, 0.66, 0.03, 0.11], [-0.46, 0.82, 0.08, 0.095], [-0.55, 1.05, 0.12, 0.1]], 0.05),
    chain([[0.22, 0.66, 0.03, 0.11], [0.4, 0.5, 0.1, 0.095], [0.46, 0.34, 0.14, 0.1]], 0.05),
    chain([[-0.15, 0.34, 0.02, 0.15], [-0.22, 0.12, 0.07, 0.13]], 0.05), ell([-0.23, 0.1, 0.14], [0.14, 0.1, 0.19]),
    chain([[0.15, 0.34, 0.02, 0.15], [0.22, 0.12, 0.07, 0.13]], 0.05), ell([0.23, 0.1, 0.14], [0.14, 0.1, 0.19]));
  const fur = 0xb9793f, light = 0xeccf9f;
  blob(g, f, [-0.72, -0.02, -0.34], [0.62, 1.46, 0.36], 0.022, matte(0xffffff, { vertexColors: true, roughness: 0.92 }), (x, y, z) => {
    const belly = z > 0.12 && hypot(x / 0.19, (y - 0.5) / 0.23) < 1, ear = z > 0.035 && (hypot(x + 0.25, y - 1.3) < 0.075 || hypot(x - 0.25, y - 1.3) < 0.075), sole = y < 0.19 && z > 0.29;
    const c = new THREE.Color(belly || ear || sole ? light : fur); c.multiplyScalar(0.93 + 0.14 * rnd(Math.floor(x * 70) * 7 + Math.floor(y * 70) * 131 + Math.floor(z * 70))); return c; });
  blob(g, ell([0, 0.945, 0.285], [0.15, 0.115, 0.1]), [-0.18, 0.81, 0.15], [0.18, 1.08, 0.4], 0.012, matte(light, { roughness: 0.9 }));
  ball(g, 0, 0.99, 0.383, 0.05, 0.036, 0.03, paint(0x2a1c16));
  tube(g, [[0, 0.96, 0.386], [0, 0.915, 0.38]], 0.008, matte(0x3a261c));
  tube(g, [[-0.055, 0.9, 0.367], [-0.025, 0.884, 0.378], [0, 0.912, 0.382], [0.025, 0.884, 0.378], [0.055, 0.9, 0.367]], 0.008, matte(0x3a261c));
  for (const s of [-1, 1]) { ball(g, s * 0.12, 1.09, 0.292, 0.036, 0.042, 0.024, paint(0x1c1512, { roughness: 0.1, clearcoat: 1 })); ball(g, s * 0.12 + 0.012, 1.107, 0.316, 0.01, 0.01, 0.005, basic(0xffffff)); }
  const sc = torus(g, 0.21, 0.05, matte(0x2f7a56), 0, 0.79, 0.01); sc.rotation.x = H; sc.scale.set(1.05, 0.95, 1);
  poly(g, [[0.03, 0.8], [0.14, 0.79], [0.19, 0.55], [0.1, 0.52]], 0.03, matte(0x2f7a56), 0, 0, 0.255, 0.01);
  for (const y of [0.55, 0.42]) ball(g, -0.02, y, 0.25, 0.028, 0.028, 0.018, paint(0x6b4a2a));
  line(g, [-0.55, 0.96, 0.21], [-0.6, 1.55, 0.21], matte(0xc89460), 0.018); ball(g, -0.6, 1.57, 0.21, 0.03, 0.03, 0.03, paint(0xf0c02f));
  poly(g, [[0, 0], [-0.34, -0.03], [-0.29, -0.13], [-0.34, -0.23], [0, -0.21]], 0.014, paint(0xd93a2f), -0.605, 1.53, 0.21, 0.004);
  return g;
}

// ── 거울·렌즈 속 상. content(vs)로 만든 가상 장면을 같은 카메라로 따로 찍어 렌즈(거울) 면에만 보여 준다.
const VS = 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
export function optic(p, geo, content, { tint = [1, 1, 1], lift = 0 } = {}) {
  const vs = new THREE.Scene();
  vs.add(new THREE.HemisphereLight(0xffffff, 0xcfc6b6, 0.85));
  const k = new THREE.DirectionalLight(0xfff6ea, 1.55); k.position.set(-3, 8, 6); vs.add(k);
  const fl = new THREE.DirectionalLight(0xe4edff, 0.45); fl.position.set(6, 3, 5); vs.add(fl);
  content(vs);
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  const mat = new THREE.ShaderMaterial({ uniforms: { t: { value: rt.texture }, res: { value: new THREE.Vector2(4, 4) }, tint: { value: new THREE.Vector3(...tint) }, lift: { value: lift } }, vertexShader: VS, fragmentShader: 'uniform sampler2D t; uniform vec2 res; uniform vec3 tint; uniform float lift; void main(){ vec3 c = texture2D(t, gl_FragCoord.xy / res).rgb * tint + lift; gl_FragColor = vec4(c, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}', side: THREE.DoubleSide });
  const m = mesh(p, geo, mat); m.userData.noShadow = true;
  const size = new THREE.Vector2();
  m.onBeforeRender = (r, scene, cam) => {
    const prev = r.getRenderTarget(); if (prev) size.set(prev.width, prev.height); else r.getDrawingBufferSize(size);
    if (rt.width !== size.x || rt.height !== size.y) rt.setSize(size.x, size.y);
    mat.uniforms.res.value.copy(size); vs.environment = scene.environment; vs.environmentIntensity = 0.45;
    const sh = r.shadowMap.autoUpdate, ac = r.autoClear; r.shadowMap.autoUpdate = false; r.autoClear = true;
    r.setRenderTarget(rt); r.clear(); r.render(vs, cam); r.setRenderTarget(prev); r.shadowMap.autoUpdate = sh; r.autoClear = ac;
  };
  return m;
}
// 가상 장면의 뒤 배경(위는 밝고 아래는 어둡게)
export function backdrop(vs, top, bottom, z = -7) {
  const t = canvasTex(8, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, top); q.addColorStop(1, bottom); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  mesh(vs, new THREE.PlaneGeometry(30, 14), basic(0xffffff, { map: t }), 0, 1.8, z);
}
// 볼록(+1)·오목(-1)·평면(0) 면
export function face(R, bulge = 0, n = 128) {
  const g = new THREE.RingGeometry(0.0001, R, n, 24), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const r = hypot(a.getX(i), a.getY(i)) / R; a.setZ(i, bulge * (1 - r * r)); }
  g.computeVertexNormals(); return g;
}
// 거울·렌즈 겉에 비치는 엷은 빛줄기
export function glare(p, R, x, y, z, o = 0.34) {
  const t = canvasTex(256, 256, (g, w) => { g.save(); g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 1, 0, 2 * PI); g.clip(); g.translate(w / 2, w / 2); g.rotate(-0.72); g.fillStyle = 'rgba(255,255,255,1)'; for (const [u, b, a] of [[-78, 18, 0.9], [-50, 7, 0.7], [86, 5, 0.45]]) { const q = g.createLinearGradient(0, -w / 2, 0, w / 2); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.3, `rgba(255,255,255,${a})`); q.addColorStop(0.62, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(u - b / 2, -w / 2, b, w); } g.restore(); });
  const m = mesh(p, new THREE.PlaneGeometry(R * 2, R * 2), basic(0xffffff, { map: t, transparent: true, opacity: o, depthWrite: false }), x, y, z); m.userData.noShadow = true; m.renderOrder = 5; return m;
}
// 받침 달린 둥근 테두리(거울·렌즈 스탠드). y=가운데 높이
export function ringStand(p, x, y, z, R, { mirror = false, color = 0x3a4550 } = {}) {
  const g = grp(p, x, 0, z), m = paint(color);
  lathe(g, [[0, 0], [0.82, 0], [0.86, 0.05], [0.82, 0.11], [0.3, 0.14], [0.16, 0.22], [0, 0.22]], m);
  cyl(g, 0.085, 0.1, y - R - 0.1, metal(), 0, (y - R - 0.1) / 2 + 0.12, 0);
  cyl(g, 0.15, 0.13, 0.16, m, 0, y - R - 0.04, 0);
  torus(g, R + 0.07, 0.085, mirror ? metal(0xc9a24a, { roughness: 0.3 }) : m, 0, y, 0);
  torus(g, R + 0.01, 0.028, metal(0xd5dbe0), 0, y, 0.045);
  if (mirror) { const b = cyl(g, R + 0.05, R + 0.05, 0.08, m, 0, y, -0.34); torus(g, R + 0.04, 0.09, m, 0, y, -0.2); b.rotation.x = H; }
  for (const s of [-1, 1]) { const k = cyl(g, 0.07, 0.07, 0.12, metal(), s * (R + 0.2), y, 0, 24); k.rotation.z = H; }
  return g;
}
// 받침대 위 인형(가운데가 axis 높이에 오게)
export const DS = 0.92, DC = 0.77;
export function dollOn(p, x, axis, z, turn = 0) {
  const top = axis - DC * DS, g = grp(p, x, 0, z);
  lathe(g, [[0, 0], [0.62, 0], [0.64, 0.06], [0.5, 0.1], [0.5, top - 0.1], [0.66, top - 0.07], [0.66, top - 0.01], [0.62, top], [0, top]], matte(0xd9a766, { roughness: 0.6 }));
  const d = doll(g); d.position.y = top; d.scale.setScalar(DS); d.rotation.y = turn; return d;
}
// 상: 축(0, axis) 둘레로 |m|배. m<0이면 화면에서 반 바퀴 돌아간다(거꾸로, 좌우 바뀜). mirror면 먼저 앞뒤를 뒤집는다.
export function image(vs, x, axis, m, { turn = 0, mirror = false } = {}) {
  const g = grp(vs, x, axis, 0); g.scale.setScalar(abs(m)); if (m < 0) g.rotation.z = PI;
  const flip = grp(g); if (mirror) flip.scale.z = -1;
  const d = doll(flip); d.scale.setScalar(DS); d.position.y = -DC * DS; d.rotation.y = turn; return g;
}
// 거울·렌즈 공식의 배율. 볼록 렌즈·오목 거울은 m = f/(f-u), 오목 렌즈·볼록 거울은 m = f/(f+u)
export const mag = (kind, u, f) => kind === 'gather' ? f / (f - u) : f / (f + u);

// ── 곧은 눈금 받침(광학대). z0에서 z1까지
export function bench(p, x, z0, z1) {
  const L = z1 - z0, zc = (z0 + z1) / 2; box(p, 0.5, 0.08, L, metal(0xc3ccd4, { roughness: 0.42 }), x, 0.04, zc, 0.02);
  box(p, 0.12, 0.03, L, paint(0x2f3a45), x, 0.095, zc, 0.01);
  for (let i = 0; i * 0.25 <= L - 0.2; i++) box(p, i % 4 ? 0.09 : 0.17, 0.012, 0.022, matte(0x26303b), x + 0.165, 0.086, z0 + 0.1 + i * 0.25, 0.002);
}

// ── 평면거울(세워 놓은 네모 거울). 면은 z=0, 앞이 +z
export function planeMirrorFrame(p, w, h, y0, { x = 0 } = {}) {
  const wood = matte(0xa8723f, { roughness: 0.55 }), t = 0.16;
  for (const s of [-1, 1]) box(p, t, h + 2 * t, 0.2, wood, x + s * (w / 2 + t / 2), y0 + h / 2, -0.02, 0.05);
  for (const s of [0, 1]) box(p, w + 0.04, t, 0.2, wood, x, y0 + (s ? h + t / 2 : -t / 2), -0.02, 0.05);
  box(p, w + 0.1, h + 0.1, 0.06, matte(0x6f4a2a), x, y0 + h / 2, -0.11, 0.01);
  for (const s of [-1, 1]) { box(p, 0.24, 0.14, 1.0, wood, x + s * (w / 2 - 0.15), 0.07, -0.04, 0.05); box(p, 0.14, y0 - 0.12, 0.14, wood, x + s * (w / 2 - 0.15), (y0 - 0.12) / 2 + 0.07, -0.04, 0.03); for (const k of [0, 1]) ball(p, x + s * (w / 2 + t / 2), y0 + (k ? h : 0), 0.09, 0.035, 0.035, 0.02, metal(0xd9b25a)); }
}
// 책상 위판(눈금 종이를 깐 것). z는 0에서 depth까지
export function tabletop(p, w, depth, z0 = 0) {
  box(p, w, 0.16, depth, matte(0xdca96a, { roughness: 0.6 }), 0, -0.08, z0 + depth / 2, 0.03);
  const t = canvasTex(1024, 1024, (g, W) => { g.fillStyle = '#fbfaf3'; g.fillRect(0, 0, W, W); g.strokeStyle = '#c9d6cf'; g.lineWidth = 3; for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo(i * W / 16, 0); g.lineTo(i * W / 16, W); g.moveTo(0, i * W / 16); g.lineTo(W, i * W / 16); g.stroke(); } });
  const m = mesh(p, new THREE.PlaneGeometry(min(w, depth) - 0.3, min(w, depth) - 0.3), matte(0xffffff, { map: t }), 0, 0.004, z0 + depth / 2); m.rotation.x = -H;
}
// 반투명한 인형(거울 뒤의 상을 그림으로 나타낼 때)
export function ghost(d, o = 0.34) { d.traverse(q => { if (q.isMesh) { const m = q.material.clone(); m.transparent = true; m.opacity = o; m.depthWrite = false; m.userData.plain = true; q.material = m; q.userData.noShadow = true; } }); return d; }

// ── 거울·렌즈의 생김새
export function curvedMirror(p, x, y, z, R, convex, yaw) {
  const g = grp(p, x, y, z); g.rotation.y = yaw; const q = grp(g); q.rotation.x = H; const sag = 0.34, k = r => sag * (r / R) ** 2;
  const rs = N(13, i => R * i / 12), front = convex ? rs.map(r => [r, sag - k(r) + 0.02]) : rs.map(r => [r, k(r) - 0.06]);
  const silver = metal(0xdfe7ee, { roughness: 0.07, side: THREE.DoubleSide });
  mesh(q, new THREE.LatheGeometry(front.map(v => new THREE.Vector2(...v)), 96), silver);
  const back = convex ? rs.map(r => [r, sag - k(r) - 0.14]) : rs.map(r => [r, k(r) - 0.22]);
  mesh(q, new THREE.LatheGeometry(back.map(v => new THREE.Vector2(...v)), 96), paint(0x2f3f4f, { side: THREE.DoubleSide }));
  const e = convex ? [-0.14, 0.02] : [sag - 0.22, sag - 0.06]; mesh(q, new THREE.CylinderGeometry(R, R, e[1] - e[0], 96, 1, true), metal(0xc9a24a, { roughness: 0.3, side: THREE.DoubleSide }), 0, (e[0] + e[1]) / 2, 0);
  for (const h of e) torus(q, R, 0.035, metal(0xc9a24a, { roughness: 0.3 }), 0, h, 0).rotation.x = H;
  return g;
}
export function standPost(p, x, z, top, color = 0x3a4550) { const m = paint(color); lathe(p, [[0, 0], [0.7, 0], [0.74, 0.05], [0.68, 0.1], [0.24, 0.13], [0.14, 0.2], [0, 0.2]], m, x, 0, z); cyl(p, 0.075, 0.09, top, metal(), x, top / 2 + 0.1, z); cyl(p, 0.13, 0.12, 0.16, m, x, top + 0.1, z); }
// 렌즈(옆에서 본 두께). convex면 가운데가 두껍다
export function lens(p, x, y, z, R, convex, yaw) {
  const g = grp(p, x, y, z); g.rotation.y = yaw; const q = grp(g); q.rotation.x = H;
  const half = r => convex ? 0.05 + 0.3 * (1 - (r / R) ** 2) : 0.07 + 0.27 * (r / R) ** 2;
  const rs = N(15, i => R * i / 14), pts = [...rs.map(r => [r, -half(r)]), ...rs.slice().reverse().map(r => [r, half(r)])];
  const m = mesh(q, new THREE.LatheGeometry(pts.map(v => new THREE.Vector2(...v)), 112), glass(0x8fd0ea, 0.42)); m.renderOrder = 2;
  for (const s of [-1, 1]) torus(q, R, 0.014, glass(0x2f7f9f, 0.9), 0, s * half(R), 0).rotation.x = H;
  torus(g, R + 0.05, 0.05, paint(0x3a4550), 0, 0, 0);
  const hl = tube(g, N(9, i => { const a = 1.9 + i * 0.11; return [cos(a) * R * 0.72, sin(a) * R * 0.72, half(R * 0.72) + 0.03]; }), 0.028, basic(0xffffff, { transparent: true, opacity: 0.8 })); quiet(hl);
  return g;
}

// ── 실제 거울처럼 둘레를 비추는 볼록 거울. 면에서 육면 사진을 찍어 반사 방향으로 읽는다
export function convexMirror(p, x, y, z, R, { yaw = 0, pitch = 0, bend = 1.15, sky = 0x8cb8d1 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(pitch, yaw, 0, 'YXZ');
  const rt = new THREE.WebGLCubeRenderTarget(768, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cc = new THREE.CubeCamera(0.2, 80, rt);
  const theta = Math.asin(min(0.98, bend)), RR = R / sin(theta);
  const geo = new THREE.SphereGeometry(RR, 96, 48, 0, 2 * PI, 0, theta); geo.rotateX(H); geo.translate(0, 0, -RR * cos(theta) + 0.05);
  const mat = new THREE.ShaderMaterial({ uniforms: { e: { value: rt.texture }, bg: { value: new THREE.Color(sky) } }, vertexShader: 'varying vec3 wn; varying vec3 wp; void main(){ wn = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position,1.0); wp = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: 'uniform samplerCube e; uniform vec3 bg; varying vec3 wn; varying vec3 wp; void main(){ vec3 v = -normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])); vec3 r = reflect(v, normalize(wn)); vec4 c = textureCube(e, r); gl_FragColor = vec4(mix(bg, c.rgb, c.a) * 0.93 + 0.01, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const m = mesh(g, geo, mat); m.userData.noShadow = true; let done = false;
  m.onBeforeRender = (r, scene) => {
    if (done) return; done = true; g.visible = false; const prev = r.getRenderTarget(), ac = r.autoClear; r.autoClear = true;
    cc.position.setFromMatrixPosition(m.matrixWorld); cc.position.addScaledVector(new THREE.Vector3(0, 0, 1).transformDirection(g.matrixWorld), RR * (1 - cos(theta)) + 0.25);
    cc.update(r, scene); r.setRenderTarget(prev); r.autoClear = ac; g.visible = true;
  };
  torus(g, R + 0.05, 0.09, paint(0xef8434), 0, 0, 0.02); const b = cyl(g, R + 0.05, R * 0.8, 0.2, paint(0x8a929b), 0, 0, -0.13); b.rotation.x = H;
  glare(g, R * 0.95, 0, 0, RR * (1 - cos(theta)) + 0.1, 0.22);
  return g;
}

// ── 광학 실험용 블록(위에서 본 단면이 보이는 렌즈)과 굽은 거울 띠
export function lensBlock(p, x, z, convex, h = 1.8) {
  const n = 48, edge = convex ? 0.03 : 0.6, mid = convex ? 0.56 : 0.12, w = t => edge + (mid - edge) * (1 - t * t);
  const side = N(n + 1, i => { const t = -1 + 2 * i / n; return [w(t), t * h]; });
  const pts = [...side, ...side.slice().reverse().map(v => [-v[0], v[1]])];
  const g = grp(p, x, 0, z), q = grp(g, 0, 0.22, 0); q.rotation.x = -H;
  const m = poly(q, pts, 0.16, glass(0x8fd0ea, 0.5), 0, 0, 0, 0); m.renderOrder = 2;
  const edgeM = glass(0x2f7f9f, 0.95), top = 0.09, r = 0.026;
  for (const k of [1, -1]) tube(q, side.map(v => [k * v[0], v[1], top]), r, edgeM, { n: 200 });
  for (const t of [-1, 1]) { line(q, [-edge, t * h, top], [edge, t * h, top], edgeM, r); for (const k of [-1, 1]) ball(q, k * edge, t * h, top, r, r, r, edgeM); }
  const shine = N(21, i => { const t = -0.72 + 1.44 * i / 20; return [-w(t) * 0.55, t * h, top + 0.01]; }); tube(q, shine, 0.022, basic(0xffffff, { transparent: true, opacity: 0.7 }), { n: 80 });
  return g;
}
export function mirrorStrip(p, x, z, convex) {
  const g = grp(p, x, 0, z), R = 2.6, a = Math.asin(1.8 / R), n = 36, pts = [], back = [];
  const xx = t => (convex ? 1 : -1) * R * (cos(t) - (1 + cos(a)) / 2);
  for (let i = 0; i <= n; i++) { const t = -a + 2 * a * i / n; pts.push([xx(t), R * sin(t)]); back.push([xx(t) - 0.14, R * sin(t)]); }
  const q = grp(g, 0, 0.55, 0); q.rotation.x = -H;
  poly(q, [...pts, ...back.slice().reverse()], 0.8, paint(0x34475a), 0, 0, 0, 0.012);
  const sh = [...pts.map(v => [v[0] + 0.035, v[1]]), ...pts.slice().reverse().map(v => [v[0] - 0.005, v[1]])];
  poly(q, sh, 0.8, paint(0xdcecf6, { metalness: 0.3, roughness: 0.1, emissive: 0x8ea6b8, emissiveIntensity: 0.55 }), 0, 0, 0, 0.004);
  for (let i = 1; i < 14; i++) { const t = -a + 2 * a * i / 14, X = xx(t) - 0.15, Z = R * sin(t); line(q, [X, Z, 0.41], [X - 0.17, Z - 0.17, 0.41], matte(0x34475a), 0.018); }
  for (const s of [-1, 1]) { const t = s * a * 0.62; box(g, 0.56, 0.16, 0.34, matte(0xa8723f), xx(t) - 0.14, 0.08, -R * sin(t), 0.04); }
  return g;
}

// ── 물컵 속 빨대. 원통 물을 지나는 광선을 스넬 법칙으로 따라가 화면에 보이는 가로 자리를 구한다
const NW = 1.333;
export function seenX(x, z, R) {
  const at = h => { const zs = sqrt(R * R - h * h), nx = h / R, nz = zs / R, ci = nz, eta = 1 / NW, ct = sqrt(1 - eta * eta * (1 - ci * ci)); const dx = -(eta * ci - ct) * -nx, dz = -eta + (eta * ci - ct) * nz; const tx = (eta * ci - ct) * nx, tz = -eta + (eta * ci - ct) * nz; return h + tx / tz * (z - zs); };
  let a = -R * 0.985, b = R * 0.985; if (at(a) > x) return a; if (at(b) < x) return b;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (at(m) < x) a = m; else b = m; }
  return (a + b) / 2;
}
// 곧은 빨대의 축 a→b. water면 물 높이 hw 아래 부분을 보이는 모양으로 옮긴다
export function straw(p, a, b, r, { water = false, hw = 0, R = 1, color = 0xd9372f, stripe = 0xfbf6ea } = {}) {
  const A = V(a), B = V(b), n = 220, m = 48, pos = [], col = [], ix = [], c1 = new THREE.Color(color), c2 = new THREE.Color(stripe), dir = B.clone().sub(A), len = dir.length(); dir.normalize();
  const e1 = new THREE.Vector3(0, 0, 1).cross(dir).normalize(), e2 = dir.clone().cross(e1).normalize();
  const ring = (t, under) => { const o = A.clone().addScaledVector(dir, t * len); return N(m + 1, j => { const u = j / m * 2 * PI, q = o.clone().addScaledVector(e1, cos(u) * r).addScaledVector(e2, sin(u) * r); if (under) { const L = seenX(o.x - r / abs(e1.x || 1) * 0.999, o.z, R), Rr = seenX(o.x + r / abs(e1.x || 1) * 0.999, o.z, R); q.x = (L + Rr) / 2 + (q.x - o.x) / (r / abs(e1.x || 1)) * (Rr - L) / 2; } return q; }); };
  const tw = max(0, min(1, (hw - A.y) / (B.y - A.y))), parts = water ? [[0, tw, true], [tw, 1, false]] : [[0, 1, false]];
  for (const [t0, t1, under] of parts) {
    const base = pos.length / 3, k = max(2, Math.round(n * (t1 - t0)));
    for (let i = 0; i <= k; i++) { const t = t0 + (t1 - t0) * i / k; ring(t, under).forEach((q, j) => { pos.push(q.x, q.y, q.z); const c = ((t * len * 2.2 + j / m * 2) % 1) < 0.3 ? c2 : c1; col.push(c.r, c.g, c.b); }); }
    for (let i = 0; i < k; i++) for (let j = 0; j < m; j++) { const o = base + i * (m + 1) + j; ix.push(o, o + 1, o + m + 1, o + 1, o + m + 2, o + m + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals();
  mesh(p, g, paint(0xffffff, { vertexColors: true, side: THREE.DoubleSide }));
  const tip = torus(p, r, r * 0.16, paint(color), b[0], b[1], b[2]); tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
}
const thin = (color, o) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.06, transparent: true, opacity: o, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide });
// 곧은 원통 유리컵. water면 높이 hw까지 물
export function tumbler(p, x, z, R, h, { hw = 0 } = {}) {
  const g = grp(p, x, 0, z), rim = thin(0x5f9bb8, 0.85);
  lathe(g, [[0, 0], [R - 0.02, 0], [R + 0.05, 0.05], [R + 0.05, h - 0.02], [R + 0.03, h + 0.02], [R + 0.005, h - 0.02], [R, 0.22], [R - 0.08, 0.14], [0, 0.14]], thin(0xcfe6f0, 0.2)).renderOrder = 4;
  for (const [r, y, t] of [[R + 0.03, h, 0.028], [R + 0.02, 0.05, 0.035], [R - 0.04, 0.16, 0.012]]) torus(g, r, t, rim, 0, y, 0).rotation.x = H;
  if (hw) { const w = cyl(g, R - 0.004, R - 0.004, hw - 0.15, thin(0x7cc4e8, 0.24), 0, (hw + 0.15) / 2, 0, 96); w.renderOrder = 3; torus(g, R - 0.012, 0.014, thin(0x3f93c4, 0.9), 0, hw, 0).rotation.x = H; }
  for (const [a, w, o] of [[-0.95, 0.09, 0.5], [-0.75, 0.025, 0.6], [1.15, 0.04, 0.35]]) { const s = mesh(g, new THREE.CylinderGeometry(R + 0.055, R + 0.055, h - 0.45, 8, 1, true, a, w), basic(0xffffff, { transparent: true, opacity: o, depthWrite: false }), 0, h / 2 + 0.05, 0); s.userData.noShadow = true; s.renderOrder = 6; }
  return g;
}
// ── 동전과 사발. water면 물속(수면 아래)의 세로 길이가 k배로 떠 보인다(얕아 보임)
export function coinBowl(p, x, z, { water = false, elev = 0.7, hw = 1.85, h = 2.0, R = 1.6, cr = 0.34, cz = -0.15 } = {}) {
  const g = grp(p, x, 0, z), th = H - elev, k = Math.tan(Math.asin(sin(th) / NW)) / Math.tan(th), seen = y => water && y < hw ? hw - k * (hw - y) : y;
  const cer = paint(0x2f6f8f, { side: THREE.DoubleSide }), inner = paint(0xf6f3ea, { side: THREE.DoubleSide });
  const outer = [[0, 0], [R - 0.14, 0], [R, 0.1], [R + 0.08, h - 0.04], [R + 0.05, h + 0.03], [R, h + 0.035]];
  mesh(g, new THREE.LatheGeometry(outer.map(v => new THREE.Vector2(...v)), 128), cer);
  const inn = [[R, h + 0.035], [R - 0.07, h - 0.02], ...N(12, i => [R - 0.08 - 0.05 * i / 11, h - 0.1 - (h - 0.34) * i / 11]), [R - 0.24, 0.14], [R - 0.36, 0.13], [0, 0.13]];
  mesh(g, new THREE.LatheGeometry(inn.map(v => new THREE.Vector2(v[0], seen(v[1]))), 128), inner);
  torus(g, R + 0.02, 0.04, paint(0xf6f3ea), 0, h + 0.02, 0).rotation.x = H;
  const t = 0.1, y0 = 0.14, coin = grp(g, 0, 0, cz); const gold = metal(0xd2a23c, { roughness: 0.34 });
  const sy = (seen(y0 + t) - seen(y0)) / t; coin.position.y = seen(y0); coin.scale.set(1, sy, 1);
  cyl(coin, cr, cr, t, gold, 0, t / 2, 0, 96); torus(coin, cr * 0.9, 0.024, gold, 0, t, 0).rotation.x = H; torus(coin, cr * 0.6, 0.014, gold, 0, t, 0).rotation.x = H;
  for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * PI; box(coin, 0.018, t * 0.9, 0.018, metal(0xa87f28), cos(a) * cr, t / 2, sin(a) * cr, 0.003); }
  const m = cr / 0.52; poly(coin, [[-0.06, -0.16], [0.06, -0.16], [0.06, 0.02], [0.17, 0.02], [0, 0.19], [-0.17, 0.02], [-0.06, 0.02]].map(v => [v[0] * m * 1.1, v[1] * m * 1.1]), 0.014, metal(0xa87f28), 0, t + 0.006, 0, 0.004).rotation.x = -H;
  if (water) { const w = mesh(g, new THREE.CircleGeometry(R - 0.085, 128), thin(0x7cc4e8, 0.2), 0, hw, 0); w.rotation.x = -H; w.renderOrder = 3; torus(g, R - 0.09, 0.02, thin(0x3f93c4, 0.9), 0, hw, 0).rotation.x = H; }
  return { coin: [x, seen(y0 + t), z + cz], coinReal: [x, y0 + t, z + cz], surface: [x, hw, z] };
}
// ── 넓은 사발에 비스듬히 걸친 빨대. water면 수면 아래 점은 겉보기 깊이(각 elev에서 내려다봄)로 떠 보인다
export function bowlStraw(p, { water = false, elev = 0.62, hw = 2.0, h = 2.2, R = 1.8 } = {}) {
  const th = H - elev, k = Math.tan(Math.asin(sin(th) / NW)) / Math.tan(th), seen = y => water && y < hw ? hw - k * (hw - y) : y;
  const cer = paint(0x2f6f8f, { side: THREE.DoubleSide }), inner = paint(0xf6f3ea, { side: THREE.DoubleSide });
  mesh(p, new THREE.LatheGeometry([[0, 0], [R - 0.16, 0], [R, 0.12], [R + 0.08, h - 0.04], [R + 0.05, h + 0.03], [R, h + 0.035]].map(v => new THREE.Vector2(...v)), 128), cer);
  const inn = [[R, h + 0.035], [R - 0.07, h - 0.02], ...N(12, i => [R - 0.08 - 0.05 * i / 11, h - 0.1 - (h - 0.34) * i / 11]), [R - 0.24, 0.14], [R - 0.36, 0.13], [0, 0.13]];
  mesh(p, new THREE.LatheGeometry(inn.map(v => new THREE.Vector2(v[0], seen(v[1]))), 128), inner);
  torus(p, R + 0.02, 0.045, paint(0xf6f3ea), 0, h + 0.02, 0).rotation.x = H;
  const z = -0.35, a = [-0.75, 0.22], rim = [sqrt(R * R - z * z) - 0.02, h + 0.14], dx = rim[0] - a[0], dy = rim[1] - a[1], L = 4.6 / hypot(dx, dy), b = [a[0] + dx * L, a[1] + dy * L], r = 0.12;
  const tw = (hw - a[1]) / (b[1] - a[1]), at = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const red = new THREE.Color(0xd9372f), white = new THREE.Color(0xfbf6ea), m = 40, len = hypot(b[0] - a[0], b[1] - a[1]);
  for (const [t0, t1] of [[0, tw], [tw, 1]]) {
    const n = 160, pos = [], col = [], ix = [], under = t1 <= tw + 1e-6;
    const q0 = at(t0), q1 = at(t1), y0 = under ? seen(q0[1]) : q0[1], y1 = under ? seen(q1[1]) : q1[1];
    const d = new THREE.Vector3(q1[0] - q0[0], y1 - y0, 0).normalize(), e1 = new THREE.Vector3(0, 0, 1), e2 = d.clone().cross(e1).normalize();
    for (let i = 0; i <= n; i++) {
      const u = i / n, t = t0 + (t1 - t0) * u, cx = q0[0] + (q1[0] - q0[0]) * u, cy = y0 + (y1 - y0) * u;
      for (let j = 0; j <= m; j++) { const w = j / m * 2 * PI, v = new THREE.Vector3(cx, cy, z).addScaledVector(e1, cos(w) * r).addScaledVector(e2, sin(w) * r); pos.push(v.x, v.y, v.z); const c = ((t * len * 2.2 + j / m * 2) % 1) < 0.3 ? white : red; col.push(c.r, c.g, c.b); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const o = i * (m + 1) + j; ix.push(o, o + 1, o + m + 1, o + 1, o + m + 2, o + m + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(ix); geo.computeVertexNormals();
    mesh(p, geo, paint(0xffffff, { vertexColors: true, side: THREE.DoubleSide }));
  }
  const tip = torus(p, r, r * 0.16, paint(0xd9372f), b[0], b[1], z); tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(b[0] - a[0], b[1] - a[1], 0).normalize());
  const x = at(tw)[0];
  if (water) {
    const w = mesh(p, new THREE.CircleGeometry(R - 0.085, 128), thin(0x6dbbe6, 0.28), 0, hw, 0); w.rotation.x = -H; w.renderOrder = 3; torus(p, R - 0.09, 0.022, thin(0x3f93c4, 0.9), 0, hw, 0).rotation.x = H;
    torus(p, 0.19, 0.012, thin(0xffffff, 0.9), x, hw + 0.006, z).rotation.x = H;
  }
  return { surface: [-R + 0.3, hw, 0.3], surfaceCross: [x, hw, z], strawTop: [b[0], b[1], z], inWater: [a[0], seen(a[1]), z], realInWater: [a[0], a[1], z], cup: [R, 1.0, 0] };
}
// ── 소리굽쇠를 댄 물: 잔물결이 진 수면과 얇게 튀는 물방울
export function rippleWater(p, R, lv, cx, cz) {
  const nr = 150, na = 160, pos = [], ix = [];
  for (let i = 0; i <= nr; i++) for (let j = 0; j <= na; j++) {
    const u = i / nr, a = j / na * 2 * PI, x = R * u * cos(a), z = R * u * sin(a), d = hypot(x - cx, z - cz);
    pos.push(x, lv + 0.055 * Math.exp(-d / 0.85) * cos(d * 2 * PI / 0.36) * min(1, (1 - u) * 6), z);
  }
  for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const o = i * (na + 1) + j; ix.push(o, o + 1, o + na + 1, o + 1, o + na + 2, o + na + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals();
  const m = mesh(p, g, new THREE.MeshPhysicalMaterial({ color: 0x69b8e2, roughness: 0.04, metalness: 0.15, transparent: true, opacity: 0.5, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide })); m.renderOrder = 3; quiet(m);
  for (const [r, t, o] of [[0.18, 0.02, 0.95], [0.36, 0.016, 0.85], [0.72, 0.012, 0.6], [1.08, 0.01, 0.4]]) { const q = mesh(p, new THREE.TorusGeometry(r, t, 8, 120), thin(0xffffff, o), cx, lv + 0.055 * Math.exp(-r / 0.85) + 0.008, cz); q.rotation.x = H; quiet(q); }
}
export function splash(p, x, lv, z) {
  const water = new THREE.MeshPhysicalMaterial({ color: 0x8fd2f2, roughness: 0.03, metalness: 0.25, transparent: true, opacity: 0.85, clearcoat: 1 });
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * 2 * PI + rnd(i) * 0.3, r0 = 0.15, len = 0.25 + 0.3 * rnd(i + 2), up = 0.22 + 0.35 * rnd(i + 5);
    const pts = N(9, j => { const t = j / 8; return [x + cos(a) * (r0 + len * t), lv + up * (2 * t - t * t), z + sin(a) * (r0 + len * t) * 0.8]; });
    pipe(p, pts, t => 0.024 * (1 - t) + 0.004, water, { n: 30, m: 10, ends: false });
    const e = pts[8]; ball(p, e[0], e[1], e[2], 0.024, 0.032, 0.024, water);
  }
  for (let i = 0; i < 34; i++) { const a = rnd(i + 21) * 2 * PI, d = 0.35 + 0.8 * rnd(i + 31), y = lv + 0.12 + 0.75 * rnd(i + 41) * (1 - d * 0.55), r = 0.012 + 0.02 * rnd(i + 51); const q = ball(p, x + cos(a) * d, y, z + sin(a) * d * 0.7, r, r * 1.5, r, water); q.rotation.z = -cos(a) * 0.5; }
}
// 붓는 물 컵
export function pitcher(p, x, y, z, { tilt = 0, level = 0.6 } = {}) {
  const g = grp(p, x, y, z); g.rotation.z = tilt;
  lathe(g, [[0, 0.04], [0.52, 0.04], [0.58, 0.12], [0.62, 1.4], [0.66, 1.44], [0.6, 1.45], [0.56, 1.38], [0.52, 0.14], [0, 0.1]], thin(0xcfe6f0, 0.32));
  cyl(g, 0.53, 0.53, level, thin(0x7cc4e8, 0.42), 0, 0.12 + level / 2, 0, 64);
  torus(g, 0.62, 0.025, thin(0x5f9bb8, 0.85), 0, 1.43, 0).rotation.x = H; tube(g, [[0.6, 1.2, 0], [0.95, 1.05, 0], [0.95, 0.55, 0], [0.6, 0.4, 0]], 0.06, thin(0x9fd0e6, 0.7));
  return g;
}

// ── 레이저 지시기. tip에서 to 쪽을 향한다
export function laser(p, tip, to, { len = 1.5, color = 0x2f3a46 } = {}) {
  const T = V(tip), d = V(to).sub(T).normalize(), g = grp(p, ...tip); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().negate());
  const body = paint(color, { metalness: 0.45, roughness: 0.3 });
  lathe(g, [[0, 0.02], [0.09, 0.02], [0.12, 0.05], [0.12, 0.16], [0.15, 0.2], [0.15, len - 0.1], [0.12, len - 0.02], [0, len]], body);
  cyl(g, 0.06, 0.06, 0.04, basic(0xff4a3d), 0, 0.01, 0, 24);
  for (let i = 0; i < 4; i++) torus(g, 0.152, 0.008, metal(), 0, 0.3 + i * 0.06, 0).rotation.x = H;
  torus(g, 0.15, 0.022, metal(0xc9a24a), 0, len * 0.55, 0).rotation.x = H;
  ball(g, 0, len * 0.7, 0.14, 0.06, 0.09, 0.04, paint(0xd93a2f));
  return g;
}
// 지시기를 잡는 스탠드(뒤에서 집게로)
export function clampStand(p, x, z, hold) {
  const m = paint(0x3a4550); box(p, 1.1, 0.14, 0.9, m, x, 0.07, z, 0.05); cyl(p, 0.06, 0.06, hold[1] + 0.5, metal(), x, (hold[1] + 0.5) / 2, z);
  box(p, 0.22, 0.24, 0.24, m, x, hold[1], z, 0.05); line(p, [x, hold[1], z], [hold[0], hold[1], hold[2] - 0.2], metal(), 0.04);
  box(p, 0.36, 0.14, 0.14, m, hold[0], hold[1], hold[2] - 0.2, 0.04); torus(p, 0.17, 0.035, m, hold[0], hold[1], hold[2]).rotation.x = H;
}
// 직육면체 수조(투명 아크릴). y0 높이에 바닥
export function waterBox(p, w, h, d, { level = 0, y0 = 0, color = 0x7cc4e8, o = 0.3 } = {}) {
  const g = grp(p, 0, y0, 0), edge = thin(0x6fa8c2, 0.9);
  box(g, w + 0.16, 0.12, d + 0.16, matte(0xc3d0d6), 0, 0.06, 0, 0.04);
  for (const s of [-1, 1]) for (const u of [-1, 1]) line(g, [s * w / 2, 0.1, u * d / 2], [s * w / 2, h, u * d / 2], edge, 0.028).renderOrder = 7;
  for (const u of [-1, 1]) { line(g, [-w / 2, h, u * d / 2], [w / 2, h, u * d / 2], edge, 0.032).renderOrder = 7; line(g, [u * w / 2, h, -d / 2], [u * w / 2, h, d / 2], edge, 0.032).renderOrder = 7; }
  const q = (W, D, x, y, z, ry, rx, o2, order) => { const m = mesh(g, new THREE.PlaneGeometry(W, D), thin(0xd4ecf5, o2), x, y, z); m.rotation.set(rx, ry, 0); m.userData.noShadow = true; m.renderOrder = order; };
  q(w, h, 0, h / 2, -d / 2, 0, 0, 0.14, 1); q(d, h, -w / 2, h / 2, 0, H, 0, 0.14, 2); q(d, h, w / 2, h / 2, 0, H, 0, 0.14, 2); q(w, h, 0, h / 2, d / 2, 0, 0, 0.07, 6);
  if (level) { const m = box(g, w - 0.04, level - 0.1, d - 0.04, thin(color, o), 0, (level + 0.1) / 2, 0, 0.004); m.renderOrder = 3; m.userData.noShadow = true; line(g, [-w / 2, level, d / 2], [w / 2, level, d / 2], thin(0x2f86bd, 0.95), 0.018).renderOrder = 7; const t = mesh(g, new THREE.PlaneGeometry(w - 0.05, d - 0.05), thin(0x9fd6ee, 0.35), 0, level, 0); t.rotation.x = -H; t.renderOrder = 4; t.userData.noShadow = true; }
  return g;
}
// 금붕어. 왼쪽(-x)을 본다
export function goldfish(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  blob(g, join(0.1, ell([0, 0, 0], [0.46, 0.25, 0.16]), cap([0.25, 0, 0], [0.5, 0, 0], 0.11, 0.05), ell([-0.28, -0.02, 0], [0.22, 0.19, 0.14])), [-0.55, -0.3, -0.2], [0.6, 0.3, 0.2], 0.014, paint(0xffffff, { vertexColors: true, roughness: 0.28 }), (x2, y2) => { const sc = 0.92 + 0.12 * (((Math.floor(x2 * 24) + Math.floor(y2 * 24 + (Math.floor(x2 * 24) % 2) * 0.5)) % 2 + 2) % 2); return new THREE.Color(y2 < -0.06 ? 0xf9c56a : 0xee6a1f).multiplyScalar(sc); });
  const fin = paint(0xf58a34, { transparent: true, opacity: 0.88, side: THREE.DoubleSide });
  poly(g, smooth([[0.46, 0], [0.72, 0.26], [0.88, 0.3], [0.76, 0.04], [0.9, -0.26], [0.7, -0.24]], 40), 0.02, fin, 0, 0, 0, 0.006);
  poly(g, [[-0.14, 0.22], [0.06, 0.42], [0.24, 0.4], [0.24, 0.2]], 0.018, fin, 0, 0, 0, 0.005); poly(g, [[0.02, -0.22], [0.2, -0.38], [0.24, -0.2]], 0.018, fin, 0, 0, 0, 0.005);
  for (const k of [-1, 1]) { ball(g, -0.3, 0.06, 0.128 * k, 0.062, 0.062, 0.028, paint(0xffffff)); ball(g, -0.31, 0.06, 0.155 * k, 0.034, 0.034, 0.012, paint(0x151515, { roughness: 0.1 })); poly(g, [[0, 0], [0.16, -0.1], [0.04, -0.14]], 0.012, fin, -0.08, -0.06, 0.17 * k, 0.004); }
  tube(g, [[-0.485, -0.03, 0.02], [-0.46, -0.06, 0.07], [-0.41, -0.075, 0.1]], 0.012, matte(0x9a3a14));
  return g;
}
export function gravel(p, w, d, y, n = 260) { const cs = [0xcbbda0, 0xa8977b, 0x8f8a80, 0xded3bc, 0x7e6d55]; N(n, i => ball(p, (rnd(i) - 0.5) * w, y + rnd(i + 9) * 0.05, (rnd(i + 31) - 0.5) * d, 0.05 + 0.05 * rnd(i + 3), 0.035 + 0.02 * rnd(i + 4), 0.05 + 0.04 * rnd(i + 5), matte(cs[i % 5]))); }
export function weed(p, x, y, z, h = 1.4) { for (let k = 0; k < 4; k++) { const dx = (rnd(x * 9 + k) - 0.5) * 0.4, pts = N(6, i => [x + dx * i / 5 + 0.07 * sin(i * 1.7 + k), y + h * (0.6 + 0.4 * rnd(k + 3)) * i / 5, z + 0.1 * rnd(k)]); tube(p, pts, 0.022, matte(0x4b7f35)); pts.slice(1).forEach((q, i) => { for (const s of [-1, 1]) { const l = ball(p, q[0] + s * 0.11, q[1], q[2], 0.13, 0.035, 0.05, matte(0x66a046)); l.rotation.z = s * 0.6; } }); } }
// 각도기 판(윗면 눈금). 반지름 R, 가운데가 원점
export function protractor(p, x, y, z, R, { flat = true } = {}) {
  const t = canvasTex(1024, 1024, (g, W) => { const c = W / 2; g.fillStyle = '#fdfcf6'; g.beginPath(); g.arc(c, c, c - 4, 0, 2 * PI); g.fill(); g.strokeStyle = '#33404a'; g.fillStyle = '#26323b'; g.font = '700 34px Pretendard, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let a = 0; a < 360; a += 2) { const r = a * PI / 180, L = a % 10 === 0 ? 40 : 18; g.lineWidth = a % 10 === 0 ? 4 : 2; g.beginPath(); g.moveTo(c + sin(r) * (c - 8), c - cos(r) * (c - 8)); g.lineTo(c + sin(r) * (c - 8 - L), c - cos(r) * (c - 8 - L)); g.stroke(); if (a % 10 === 0 && a % 90 !== 0 || a === 0 || a === 180) { const v = a % 180 <= 90 ? a % 180 : 180 - a % 180; g.fillText(String(v), c + sin(r) * (c - 76), c - cos(r) * (c - 76)); } else if (a % 90 === 0) g.fillText('90', c + sin(r) * (c - 76), c - cos(r) * (c - 76)); }
    g.lineWidth = 3; g.setLineDash([18, 12]); g.beginPath(); g.moveTo(c, 8); g.lineTo(c, W - 8); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(8, c); g.lineTo(W - 8, c); g.stroke(); g.lineWidth = 5; g.beginPath(); g.arc(c, c, c - 6, 0, 2 * PI); g.stroke(); });
  const m = mesh(p, new THREE.CircleGeometry(R, 128), matte(0xffffff, { map: t }), x, y, z); if (flat) m.rotation.x = -H; return m;
}

// ── 실감 나는 나무: 가지와 잎 뭉치
export function leafTree(p, x, y, z, s = 1, sd = 1, cols = [0x4f8a3a, 0x66a046, 0x3f7434]) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const bark = matte(0x6f4c33, { roughness: 0.95 });
  pipe(g, [[0, 0, 0], [0.04, 0.5, 0], [-0.03, 1.0, 0.02], [0.02, 1.45, 0]], t => 0.17 - 0.09 * t, bark, { ends: false });
  const tips = [[-0.55, 1.6, 0.1], [0.56, 1.68, -0.05], [0.05, 2.15, 0.05], [-0.2, 1.75, -0.45], [0.25, 1.62, 0.45]];
  tips.forEach((t, i) => pipe(g, [[0, 0.75 + i * 0.12, 0], [t[0] * 0.55, (t[1] + 1) / 2, t[2] * 0.55], t], u => 0.07 - 0.045 * u, bark, { ends: false }));
  const geo = new THREE.SphereGeometry(1, 7, 5); geo.scale(0.12, 0.035, 0.075);
  cols.forEach((c, k) => {
    const n = 300, m = new THREE.InstancedMesh(geo, matte(c, { roughness: 0.7 }), n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const a = sd * 31 + i * 3 + k * 1000, t = tips[i % 5], u = rnd(a) * 2 - 1, v = rnd(a + 1) * 2 * PI, r = 0.52 * Math.cbrt(rnd(a + 2)) + 0.05, q = sqrt(1 - u * u); o.position.set(t[0] + r * q * cos(v), t[1] + 0.08 + r * u * 0.82, t[2] + r * q * sin(v)); o.rotation.set(rnd(a + 3) * 1.6 - 0.8, rnd(a + 4) * 6, rnd(a + 5) * 1.6 - 0.8); o.scale.setScalar(0.75 + 0.6 * rnd(a + 6)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
    m.castShadow = true; g.add(m);
  });
  return g;
}
export function pine(p, x, y, z, s = 1, c = 0x2f6440) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); cyl(g, 0.07, 0.1, 0.5, matte(0x6f4c33), 0, 0.25, 0, 12);
  for (let i = 0; i < 5; i++) { const geo = new THREE.ConeGeometry(0.62 - i * 0.1, 0.62, 30, 4, true), a = geo.attributes.position; for (let j = 0; j < a.count; j++) { const t = Math.atan2(a.getZ(j), a.getX(j)), k = a.getY(j) < -0.2 ? 1 + 0.16 * sin(t * 11 + i) : 1; a.setXYZ(j, a.getX(j) * k, a.getY(j) + (k - 1) * 0.3, a.getZ(j) * k); } geo.computeVertexNormals(); mesh(g, geo, matte(new THREE.Color(c).multiplyScalar(1 + i * 0.07).getHex(), { side: THREE.DoubleSide }), 0, 0.68 + i * 0.3, 0); }
  return g;
}
export function bush(p, x, z, s = 1, sd = 3, c = 0x5a8f3f) {
  const geo = new THREE.SphereGeometry(1, 6, 4); geo.scale(0.11, 0.04, 0.07);
  const m = new THREE.InstancedMesh(geo, matte(c), 220), o = new THREE.Object3D();
  for (let i = 0; i < 220; i++) { const a = sd * 17 + i * 3, u = rnd(a), v = rnd(a + 1) * 2 * PI, r = Math.cbrt(rnd(a + 2)), q = sqrt(1 - u * u); o.position.set(x + s * 0.6 * r * q * cos(v), s * (0.08 + 0.45 * r * u), z + s * 0.4 * r * q * sin(v)); o.rotation.set(rnd(a + 3) - 0.5, rnd(a + 4) * 6, rnd(a + 5) - 0.5); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
  m.castShadow = true; p.add(m); return m;
}
// 승용차. 앞이 +x
export function car(p, x, y, z, { color = 0xd9493a, s = 1, yaw = 0 } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = yaw; g.scale.setScalar(s); const body = paint(color, { roughness: 0.2, metalness: 0.3, clearcoat: 1 }), win = paint(0x2b4257, { roughness: 0.06, metalness: 0.4 });
  poly(g, smooth([[-1.55, 0.42], [-1.5, 0.82], [-1.05, 0.95], [-0.7, 0.98], [0.55, 0.96], [1.15, 0.86], [1.55, 0.7], [1.58, 0.42], [1.3, 0.3], [0, 0.29], [-1.3, 0.3]], 90), 1.18, body, 0, 0, 0, 0.09);
  poly(g, [[-1.05, 0.95], [-0.68, 1.45], [-0.45, 1.55], [0.22, 1.55], [0.45, 1.46], [0.9, 0.96]], 1.04, body, 0, 0, 0, 0.07);
  for (const s2 of [-1, 1]) { poly(g, [[-0.88, 1.02], [-0.6, 1.4], [-0.17, 1.45], [-0.15, 1.02]], 0.03, win, 0, 0, s2 * 0.595, 0.006); poly(g, [[-0.06, 1.02], [-0.07, 1.45], [0.25, 1.44], [0.68, 1.02]], 0.03, win, 0, 0, s2 * 0.595, 0.006); box(g, 0.16, 0.05, 0.03, metal(), -0.18, 0.8, s2 * 0.69, 0.012); box(g, 0.2, 0.13, 0.14, body, 0.72, 1.03, s2 * 0.7, 0.04); }
  for (const [a, b, c, d] of [[0.86, 1.02, 0.5, 1.42], [-1.0, 1.02, -0.72, 1.4]]) { const m = box(g, 0.02, hypot(c - a, d - b), 0.92, win, (a + c) / 2 + (a > 0 ? 0.075 : -0.075), (b + d) / 2 + 0.04, 0, 0.004); m.rotation.z = Math.atan2(a - c, d - b); }
  for (const s2 of [-1, 1]) { box(g, 0.06, 0.14, 0.26, basic(0xfff2bd), 1.64, 0.66, s2 * 0.38, 0.03); box(g, 0.06, 0.13, 0.24, paint(0xc22d25), -1.6, 0.74, s2 * 0.4, 0.025); }
  box(g, 0.08, 0.16, 0.6, matte(0x2a2f36), 1.63, 0.46, 0, 0.03);
  for (const a of [-0.98, 0.98]) for (const s2 of [-1, 1]) { const w = cyl(g, 0.33, 0.33, 0.24, matte(0x22262b, { roughness: 0.85 }), a, 0.33, s2 * 0.6, 48); w.rotation.x = H; torus(g, 0.3, 0.045, matte(0x191c20), a, 0.33, s2 * 0.71); const h = cyl(g, 0.19, 0.19, 0.06, metal(0xd3dae0), a, 0.33, s2 * 0.72, 32); h.rotation.x = H; for (let i = 0; i < 5; i++) { const t = i * 2 * PI / 5; line(g, [a, 0.33, s2 * 0.755], [a + 0.15 * cos(t), 0.33 + 0.15 * sin(t), s2 * 0.755], metal(0x8b949d), 0.022); } }
  return g;
}

// ── 책상 위 물건
export function deskLamp(p, x, z, { to = [1, 0], c = 0x2f7a56, on = true, bulb = 0xfff3c4 } = {}) {
  const g = grp(p, x, 0, z), m = paint(c, { roughness: 0.25 });
  lathe(g, [[0, 0], [0.62, 0], [0.66, 0.06], [0.6, 0.13], [0.2, 0.18], [0, 0.19]], m); cyl(g, 0.06, 0.06, 0.12, metal(), 0.2, 0.2, 0.2);
  const a = [0, 0.18, 0], b = [-0.35, 1.7, 0], d = [0.45, 2.75, 0];
  line(g, a, b, metal(), 0.055); line(g, b, d, metal(), 0.055); for (const q of [a, b, d]) ball(g, ...q, 0.11, 0.11, 0.11, m);
  const h = grp(g, 0.72, 2.66, 0); h.rotation.z = 0.62;
  lathe(h, [[0, 0.34], [0.14, 0.33], [0.2, 0.24], [0.26, 0.12], [0.5, -0.26], [0.53, -0.28], [0.49, -0.28], [0.24, 0.08], [0.18, 0.2], [0, 0.27]], paint(c, { side: THREE.DoubleSide }));
  if (on) { ball(h, 0, -0.14, 0, 0.19, 0.2, 0.19, basic(bulb)); }
  h.updateMatrixWorld(true); const bp = h.localToWorld(new THREE.Vector3(0, -0.22, 0));
  return [bp.x, bp.y, bp.z];
}
export function openBook(p, x, y, z, { w = 0.95, d = 1.3, turn = 0, cover = 0xa8503a } = {}) {
  const g = grp(p, x, y, z); g.rotation.y = turn; box(g, w * 2 + 0.1, 0.05, d + 0.1, matte(cover), 0, 0.025, 0, 0.02);
  const page = k => { const t = canvasTex(512, 700, (c, W, H2) => { c.fillStyle = '#fbf7ec'; c.fillRect(0, 0, W, H2); c.fillStyle = '#6e675a'; for (let i = 0; i < 17; i++) c.fillRect(46, 70 + i * 34, (i % 6 === 5 ? 0.55 : 0.82) * W, 9); if (k < 0) { c.fillStyle = '#8fb8a0'; c.fillRect(70, 330, 360, 230); c.fillStyle = '#e7b23c'; c.beginPath(); c.arc(180, 400, 45, 0, 7); c.fill(); c.fillStyle = '#4f7f5c'; c.beginPath(); c.moveTo(70, 560); c.lineTo(230, 430); c.lineTo(430, 560); c.fill(); } });
    const geo = new THREE.PlaneGeometry(w, d, 24, 1), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const u = (a.getX(i) * k + w / 2) / w; a.setZ(i, 0.11 * sin(min(1, u * 2.2) * H) * (1 - 0.55 * u)); } geo.computeVertexNormals(); const m = mesh(g, geo, matte(0xffffff, { map: t, side: THREE.DoubleSide }), k * w / 2, 0.075, 0); m.rotation.x = -H; };
  page(-1); page(1); for (const s of [-1, 1]) box(g, w, 0.04, d, matte(0xf0e8d4), s * w / 2, 0.05, 0, 0.012); line(g, [0, 0.08, -d / 2], [0, 0.08, d / 2], matte(0x8a7f6a), 0.012);
  return g;
}
export function candle(p, x, z, s = 1) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s);
  lathe(g, [[0, 0], [0.5, 0], [0.56, 0.05], [0.56, 0.1], [0.4, 0.13], [0, 0.13]], metal(0xc9a24a, { roughness: 0.3 }));
  lathe(g, [[0, 0.13], [0.27, 0.13], [0.27, 0.9], [0.24, 0.96], [0.2, 0.93], [0.1, 0.9], [0, 0.9]], paint(0xf7efd8, { roughness: 0.5 }));
  cyl(g, 0.012, 0.012, 0.12, matte(0x3a2a20), 0, 0.96, 0, 8);
  lathe(g, [[0, 0], [0.1, 0.07], [0.12, 0.17], [0.07, 0.31], [0, 0.47]], basic(0xffa62b), 0, 0.99, 0, 32);
  lathe(g, [[0, 0], [0.055, 0.05], [0.06, 0.11], [0, 0.26]], basic(0xfff3a8), 0, 1.02, 0.09, 24);
  return [x, 1.2 * s, z];
}
export function chair(p, x, z, turn = 0, c = 0xa8723f) { const g = grp(p, x, 0, z); g.rotation.y = turn; const m = matte(c); box(g, 0.9, 0.12, 0.85, m, 0, 0.82, 0, 0.04); for (const a of [-1, 1]) for (const b of [-1, 1]) cyl(g, 0.05, 0.045, 0.8, m, a * 0.36, 0.4, b * 0.34, 16); for (const a of [-1, 1]) box(g, 0.08, 0.95, 0.08, m, a * 0.38, 1.33, -0.38, 0.02); box(g, 0.86, 0.3, 0.07, m, 0, 1.62, -0.38, 0.03); return g; }
export function desk(p, x, z, w, d, h = 1.4, c = 0xd9a766) { const g = grp(p, x, 0, z); box(g, w, 0.14, d, matte(c, { roughness: 0.55 }), 0, h - 0.07, 0, 0.04); box(g, w - 0.3, 0.2, d - 0.3, matte(0xa8723f), 0, h - 0.22, 0, 0.02); for (const a of [-1, 1]) for (const b of [-1, 1]) box(g, 0.15, h - 0.14, 0.15, matte(0xa8723f), a * (w / 2 - 0.2), (h - 0.14) / 2, b * (d / 2 - 0.2), 0.03); return g; }

// ── 잠망경 단면(앞판을 뗀 것). 두 거울은 45°
export function periscope(p, x, z) {
  const g = grp(p, x, 0, z), c = paint(0x2f6f8f), inner = matte(0x24313c), t = 0.14, W = 1.2, top = 5.4, low = 1.0;
  box(g, t, top - low + t, 0.8, c, -W / 2, (top + low) / 2, 0, 0.03);
  box(g, t, top - low + t, 0.8, c, W / 2, (top + low) / 2, 0, 0.03);
  box(g, W, t, 0.8, c, 0, top, 0, 0.03); box(g, W, t, 0.8, c, 0, low, 0, 0.03);
  box(g, W + t, top - low, 0.08, inner, 0, (top + low) / 2, -0.44, 0.01);
  for (const [wx, y] of [[-W / 2, top - 0.62], [W / 2, low + 0.62]]) { box(g, t + 0.04, 0.95, 0.72, matte(0x0d141a), wx, y, 0, 0.02); for (const s of [-1, 1]) box(g, t + 0.1, 0.07, 0.78, metal(0xc9a24a), wx, y + s * 0.5, 0, 0.01); }
  const mir = (y) => { const q = grp(g, 0, y, -0.03); q.rotation.z = -PI / 4; box(q, 1.34, 0.09, 0.66, matte(0x54381f), 0, 0, 0, 0.015); box(q, 1.3, 0.025, 0.66, paint(0xdcecf6, { metalness: 0.3, roughness: 0.06, emissive: 0x93abbd, emissiveIntensity: 0.6 }), 0, -0.055, 0, 0.004); return q; };
  const a = mir(top - 0.62), b = mir(low + 0.62); b.rotation.z = -PI / 4 + PI;
  return { top: [x, top - 0.62, z], bottom: [x, low + 0.62, z], inWindow: [x - W / 2, top - 0.62, z], outWindow: [x + W / 2, low + 0.62, z] };
}
export function brickWall(p, x, z, { h = 4, w = 0.7, d = 2.2 } = {}) {
  const rows = Math.round(h / 0.27); box(p, w - 0.04, rows * 0.27, d - 0.04, matte(0xd8cfc0), x, rows * 0.27 / 2, z, 0.01);
  for (let r = 0; r < rows; r++) for (let i = -1; i < 4; i++) { const u = d / 3.5, a = max(-d / 2, -d / 2 + i * u + (r % 2) * u / 2), b = min(d / 2, -d / 2 + (i + 1) * u + (r % 2) * u / 2); if (b - a > 0.12) box(p, w, 0.24, b - a - 0.035, matte([0xb5623f, 0xa8552f, 0xbf7049, 0xa35a3a][(r * 7 + i * 3 + 40) % 4], { roughness: 0.95 }), x, r * 0.27 + 0.13, z + (a + b) / 2, 0.02); }
  box(p, w + 0.16, 0.14, d + 0.12, matte(0x8d877f), x, rows * 0.27 + 0.07, z, 0.03);
}
// 거울에 비친 시계(눈금만). hour·minute는 12시에서 시계 방향으로 잰 각(도)
export function clockTex(hour, minute) {
  return canvasTex(768, 768, (g, W) => { const c = W / 2; g.fillStyle = '#fbf8ee'; g.beginPath(); g.arc(c, c, c - 6, 0, 7); g.fill(); g.strokeStyle = '#2c3640'; g.lineCap = 'round';
    for (let i = 0; i < 60; i++) { const a = i * PI / 30, big = i % 5 === 0; g.lineWidth = big ? (i % 15 === 0 ? 24 : 16) : 5; g.beginPath(); g.moveTo(c + sin(a) * c * 0.9, c - cos(a) * c * 0.9); g.lineTo(c + sin(a) * c * (big ? 0.74 : 0.85), c - cos(a) * c * (big ? 0.74 : 0.85)); g.stroke(); }
    for (const [ang, L, w, col] of [[hour, 0.48, 34, '#1d252d'], [minute, 0.78, 20, '#1d252d']]) { const a = ang * PI / 180; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(c - sin(a) * 40, c + cos(a) * 40); g.lineTo(c + sin(a) * c * L, c - cos(a) * c * L); g.stroke(); }
    g.fillStyle = '#c9302a'; g.beginPath(); g.arc(c, c, 22, 0, 7); g.fill(); });
}
// 숟가락. 볼 부분은 y 위, 손잡이 아래
export function spoon(p, x, y, z, concave) {
  const g = grp(p, x, y, z), st = metal(0xd9e0e6, { roughness: 0.14, side: THREE.DoubleSide });
  const geo = new THREE.RingGeometry(0.0001, 1, 96, 24), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const u = a.getX(i), v = a.getY(i), r2 = u * u + v * v; a.setXYZ(i, u * 0.82 * (v < 0 ? 1 - 0.16 * v * v : 1), v * 1.15, (concave ? -1 : 1) * 0.36 * (1 - r2)); }
  geo.computeVertexNormals(); const bowl = mesh(g, geo, st);
  const rim = N(73, i => { const t = i / 72 * 2 * PI, u = cos(t), v = sin(t); return [u * 0.82 * (v < 0 ? 1 - 0.16 * v * v : 1), v * 1.15, 0]; }); tube(g, rim, 0.045, st, { n: 200 });
  pipe(g, [[0, -1.12, 0], [0, -1.55, -0.04], [0, -2.3, -0.02], [0, -2.95, 0.03], [0, -3.25, 0.03]], t => 0.1 + 0.02 * sin(t * PI) + 0.1 * max(0, t - 0.65) - 0.05 * sin(PI * min(1, t * 2)), st);
  return { g, geo };
}

// ── 숟가락에 비친 상: 볼 면에 인형의 상을 넣는다
export function spoonImage(p, x, y, z, concave) {
  const s = spoon(p, x, y, z, concave); s.g.children[0].visible = false;
  const o = optic(p, s.geo, vs => { backdrop(vs, '#dfe9ee', '#97a5ad'); image(vs, x, y, concave ? -0.62 : 0.58); }, { tint: [0.92, 0.94, 0.96] }); o.position.set(x, y, z);
  glare(p, 0.75, x, y, z + 0.45, 0.22);
}
// ── 손전등 단면(오목 반사판 + 전구)
export function flashlightCut(p, x, y, z) {
  const g = grp(p, x, y, z), body = paint(0x2f6b8a, { side: THREE.DoubleSide, roughness: 0.3 });
  const half = (pts, mat, parent = g) => { const m = mesh(parent, new THREE.LatheGeometry(pts.map(v => new THREE.Vector2(...v)), 64, H, PI), mat); m.rotation.z = -H; return m; };
  half([[0, -2.3], [0.42, -2.3], [0.5, -2.2], [0.5, 0.55], [0.62, 0.8], [1.02, 1.55], [1.08, 1.75]], body);
  half([[0.44, -2.22], [0.44, 0.5], [0.56, 0.76], [0.98, 1.58], [1.02, 1.74]], matte(0x26323c, { side: THREE.DoubleSide }));
  const mirr = paint(0xdfeaf2, { metalness: 0.35, roughness: 0.07, emissive: 0x8fa7ba, emissiveIntensity: 0.55, side: THREE.DoubleSide });
  half(N(17, i => { const r = 0.14 + 0.82 * i / 16; return [r, 0.72 + 0.98 * (r * r) / (0.96 * 0.96)]; }), mirr);
  for (const [r, y0] of [[1.08, 1.75], [0.5, -2.2]]) for (const s of [-1, 1]) box(g, 0.14, 0.1, 0.06, metal(0xb9c2c9), y0, s * (r - 0.02), 0, 0.02);
  for (const c of [-1.55, -0.55]) { const b = cyl(g, 0.33, 0.33, 0.92, paint(0xd9a02e), c, 0, -0.04, 40); b.rotation.z = H; const n = cyl(g, 0.11, 0.11, 0.1, metal(), c + 0.5, 0, -0.04, 24); n.rotation.z = H; for (const k of [-0.3, 0.3]) { const r = cyl(g, 0.335, 0.335, 0.07, paint(0x2b2f36), c + k, 0, -0.04, 40); r.rotation.z = H; } }
  const holder = cyl(g, 0.16, 0.16, 0.5, paint(0x3a4550), 0.55, 0, 0, 24); holder.rotation.z = H;
  const th = cyl(g, 0.11, 0.11, 0.2, metal(0xc9a24a), 0.9, 0, 0, 24); th.rotation.z = H;
  ball(g, 1.13, 0, 0, 0.17, 0.15, 0.15, basic(0xfff0a8)); const halo = ball(g, 1.13, 0, 0, 0.27, 0.25, 0.25, basic(0xffe27a, { transparent: true, opacity: 0.3, depthWrite: false })); quiet(halo);
  const gl = cyl(g, 1.04, 1.04, 0.05, glass(0xbfe0ef, 0.22), 1.72, 0, 0, 64); gl.rotation.z = H; gl.userData.noShadow = true;
  torus(g, 1.07, 0.06, metal(0xb9c2c9), 1.74, 0, 0).rotation.y = H;
  box(g, 0.55, 0.14, 0.34, paint(0xd93a2f), -0.7, 0.55, 0, 0.05);
  return { bulb: [x + 1.13, y, z], reflectorTop: [x + 1.6, y + 0.9, z], reflectorBottom: [x + 1.6, y - 0.9, z], glass: [x + 1.75, y, z], battery: [x - 1.05, y, z] };
}
// ── 안경·돋보기 아래의 그림 카드(집과 나무, 모눈)
export function card(p) {
  const t = canvasTex(1024, 768, (g, w, h) => { g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c4d4cb'; g.lineWidth = 4; for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (const cx of [262, 762]) { g.fillStyle = '#d9694a'; g.beginPath(); g.moveTo(cx - 120, 360); g.lineTo(cx, 250); g.lineTo(cx + 120, 360); g.fill(); g.fillStyle = '#efc36b'; g.fillRect(cx - 90, 360, 180, 150); g.fillStyle = '#6b4a2f'; g.fillRect(cx - 24, 430, 48, 80); g.fillStyle = '#5b9bc4'; g.fillRect(cx - 70, 385, 40, 40); g.fillRect(cx + 30, 385, 40, 40); } g.fillStyle = '#4f8a3a'; g.beginPath(); g.arc(512, 180, 70, 0, 7); g.fill(); g.fillStyle = '#7a5236'; g.fillRect(498, 240, 28, 80); });
  const m = mesh(p, new THREE.PlaneGeometry(6.4, 4.8), matte(0xffffff, { map: t }), 0, 0.02, 0); m.rotation.x = -H; return m;
}
export function eyeglasses(p, concave) {
  const th = H - 1.15, y = 1.0, frame = paint(0x2b4a5a, { roughness: 0.25 }), R = 0.95, cxs = [-1.22, 1.22], k = concave ? 0.74 : 1.34;
  card(p);
  for (const cx of cxs) {
    const q = grp(p, cx, y, 0); torus(q, R, 0.075, frame).rotation.x = H;
    const zc = -y * Math.tan(th), geo = new THREE.CircleGeometry(R - 0.03, 96); geo.rotateX(-H);
    const o = optic(p, geo, vs => { const bg = mesh(vs, new THREE.PlaneGeometry(20, 16), matte(0xece7da), 0, -0.05, 0); bg.rotation.x = -H; const c = grp(vs, cx, 0, zc); c.scale.set(k, 1, k); const inner = grp(c, -cx, 0, -zc); card(inner); }, { tint: [0.94, 0.98, 1.0] });
    o.position.set(cx, y, 0);
    const h = tube(p, N(9, i => { const a = 3.5 + i * 0.1; return [cx + cos(a) * R * 0.75, y + 0.02, sin(a) * R * 0.75]; }), 0.03, basic(0xffffff, { transparent: true, opacity: 0.75 })); quiet(h);
    const s = Math.sign(cx); pipe(p, [[cx + s * (R + 0.02), y, -0.1], [cx + s * (R + 0.42), y - 0.02, -0.35], [cx + s * (R + 0.46), 0.5, -1.7], [cx + s * (R + 0.3), 0.12, -2.25]], () => 0.07, frame);
  }
  tube(p, [[-0.3, y, -0.2], [0, y + 0.22, -0.3], [0.3, y, -0.2]], 0.065, frame);
  return { left: [-1.22, y, 0], right: [1.22, y, 0], lensTop: [-1.22, y, -R], paper: [0, 0, 1.9] };
}
export function magnifier(p) {
  const th = H - 1.05, y = 1.3, R = 1.45, k = 1.7, zc = -y * Math.tan(th);
  card(p);
  const geo = new THREE.CircleGeometry(R - 0.04, 96); geo.rotateX(-H);
  const o = optic(p, geo, vs => { const c = grp(vs, -1.45, 0, zc + 0.1); c.scale.set(k, 1, k); card(grp(c, 1.45, 0, -zc - 0.1)); }, { tint: [0.95, 0.99, 1.0] });
  o.position.set(-1.45, y, 0.1);
  torus(p, R, 0.12, paint(0x2f3f4f, { roughness: 0.25 }), -1.45, y, 0.1).rotation.x = H; torus(p, R - 0.1, 0.028, metal(0xc9a24a), -1.45, y + 0.06, 0.1).rotation.x = H;
  const h = tube(p, N(11, i => { const a = 3.4 + i * 0.1; return [-1.45 + cos(a) * R * 0.76, y + 0.03, 0.1 + sin(a) * R * 0.76]; }), 0.045, basic(0xffffff, { transparent: true, opacity: 0.75 })); quiet(h);
  const d = V([0.78, -0.16, 0.6]).normalize(), a = V([-1.45, y, 0.1]).addScaledVector(d, R + 0.08), b = a.clone().addScaledVector(d, 0.35), c = b.clone().addScaledVector(d, 1.8);
  pipe(p, [a.toArray(), b.toArray()], () => 0.11, metal(0xc9a24a)); pipe(p, [b.toArray(), b.clone().lerp(c, 0.5).toArray(), c.toArray()], t => 0.17 + 0.05 * sin(t * PI), matte(0x8a5a33, { roughness: 0.5 }));
  return { lens: [-1.45, y, 0.1], paper: [1.55, 0, -0.3] };
}
// ── 색 빛: 세 원이 더해지는 흰 종이
export function mixBoard(p, z) {
  const t = canvasTex(1024, 1024, (g, w) => { g.fillStyle = '#14171c'; g.fillRect(0, 0, w, w); g.globalCompositeOperation = 'lighter'; for (const [x, y, c] of [[512, 372, '#e60000'], [391, 592, '#00d800'], [633, 592, '#0000f0']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, 240, 0, 7); g.fill(); } });
  const m = mesh(p, new THREE.PlaneGeometry(5.2, 5.2), basic(0xffffff, { map: t }), 0, 0.01, z); m.rotation.x = -H; m.userData.noShadow = true;
  const u = (x, y) => [(x / 1024 - 0.5) * 5.2, 0.02, z + (y / 1024 - 0.5) * 5.2];
  return { red: u(512, 260), green: u(290, 660), blue: u(734, 660), yellow: u(410, 440), magenta: u(614, 440), cyan: u(512, 660), white: u(512, 520) };
}
export function torch(p, tip, to, color) {
  const T = V(tip), d = V(to).sub(T).normalize(), g = grp(p, ...tip); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d);
  lathe(g, [[0, 0.02], [0.4, 0.02], [0.44, 0.1], [0.42, 0.3], [0.24, 0.55], [0.22, 1.5], [0.25, 1.56], [0.2, 1.66], [0, 1.66]], paint(0x39434e, { roughness: 0.3, metalness: 0.35 }));
  cyl(g, 0.36, 0.36, 0.04, basic(color), 0, 0.0, 0, 48); torus(g, 0.42, 0.05, paint(color), 0, 0.08, 0).rotation.x = H;
  for (let i = 0; i < 5; i++) torus(g, 0.232, 0.014, metal(), 0, 0.8 + i * 0.12, 0).rotation.x = H;
  ball(g, 0, 0.66, 0.22, 0.07, 0.1, 0.05, paint(color));
}
// 조명 색을 바꾼다(물체의 색 실험). 장면의 모든 빛을 한 색으로
export function tintLights(root, hex) {
  const s = root.parent; s.environment = null;
  s.traverse(o => { if (o.isLight) { o.color.set(hex); if (o.groundColor) o.groundColor.set(hex); o.intensity *= hex === 0xffffff ? 1 : 1.25; } });
}
export function banana(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  for (const [dz, yaw] of [[0, 0], [0.34, -0.16]]) { const q = grp(g, 0, 0, dz); q.rotation.y = yaw; const pts = N(9, i => { const t = i / 8 * 2 - 1; return [t * 0.85, 0.2 + 0.34 * t * t, 0]; }); pipe(q, pts, t => 0.05 + 0.15 * Math.pow(sin(PI * (0.04 + t * 0.92)), 0.6), paint(0xf2d000, { roughness: 0.45 }), { n: 120, m: 7 }); ball(q, -0.86, 0.56, 0, 0.055, 0.07, 0.055, matte(0x5a4a14)); ball(q, 0.86, 0.55, 0, 0.04, 0.05, 0.04, matte(0x2c2408)); }
}
export function apple2(p, x, y, z, s = 1, c = 0xd01800) { const g = grp(p, x, y, z); g.scale.setScalar(s); lathe(g, new THREE.SplineCurve([[0.001, 0.08], [0.2, 0.01], [0.38, 0.14], [0.46, 0.4], [0.38, 0.66], [0.18, 0.74], [0.001, 0.63]].map(q => new THREE.Vector2(...q))).getPoints(48).map(v => [max(0.001, v.x), v.y]), paint(c), 0, 0, 0); tube(g, [[0, 0.62, 0], [0.04, 0.84, 0], [0.11, 0.92, 0]], 0.028, matte(0x3a2a14)); }
export function leaf(p, x, y, z, s = 1, c = 0x10a828) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const pts = smooth([[-0.8, 0], [-0.45, 0.34], [0.1, 0.45], [0.55, 0.25], [0.9, 0], [0.55, -0.27], [0.1, -0.43], [-0.45, -0.32]], 60);
  poly(g, pts, 0.04, matte(c, { roughness: 0.6 }), 0, 0, 0, 0.012); const v = matte(0x58d060);
  line(g, [-1.05, 0, 0.04], [0.85, 0, 0.04], v, 0.022); for (const k of [-0.4, -0.05, 0.3]) for (const sg of [-1, 1]) line(g, [k, 0, 0.04], [k + 0.28, sg * 0.3, 0.04], v, 0.012);
  return g;
}
export function cup(p, x, z) { lathe(p, [[0, 0.03], [0.3, 0.03], [0.33, 0], [0.45, 0.95], [0.5, 0.97], [0.46, 1.01], [0.42, 0.95], [0.3, 0.09], [0, 0.09]], matte(0xf6f6f6, { side: THREE.DoubleSide }), x, 0, z); }
// ── 화면과 화소
export function monitor(p) {
  const fr = paint(0x2b3138); box(p, 5.4, 3.3, 0.22, fr, 0, 2.45, 0, 0.09); box(p, 0.5, 0.7, 0.18, metal(), 0, 0.55, -0.1, 0.05); lathe(p, [[0, 0], [1.05, 0], [1.1, 0.05], [1.0, 0.12], [0.3, 0.2], [0, 0.2]], metal(0xaab3bb));
  const t = canvasTex(1024, 608, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#7ec3ee'); q.addColorStop(1, '#eef7ff'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(820, 130, 70, 0, 7); g.fill(); g.fillStyle = '#4f9a48'; g.beginPath(); g.moveTo(0, 430); g.quadraticCurveTo(260, 250, 560, 430); g.quadraticCurveTo(780, 320, 1024, 420); g.lineTo(1024, 608); g.lineTo(0, 608); g.fill(); g.fillStyle = '#c9402f'; g.beginPath(); g.moveTo(260, 420); g.lineTo(350, 330); g.lineTo(440, 420); g.fill(); g.fillStyle = '#f2e2bc'; g.fillRect(285, 420, 130, 95); g.fillStyle = '#6b4a2f'; g.fillRect(330, 455, 38, 60); });
  mesh(p, new THREE.PlaneGeometry(5.1, 3.0), basic(0xffffff, { map: t }), 0, 2.45, 0.115).userData.noShadow = true;
  torus(p, 0.16, 0.022, basic(0xffffff), 1.6, 2.9, 0.14);
  return { spot: [1.6, 2.9, 0.14], screen: [0, 2.45, 0.12] };
}
export function pixelBoard(p) {
  box(p, 4.9, 3.6, 0.2, paint(0x20252b), 0, 1.85, -0.12, 0.08);
  const C = [0xf02010, 0x10d020, 0x1838f0], on = [[1, 1, 1], [1, 1, 1]];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = -1.95 + i * 0.78, y = 3.02 - j * 0.78; for (let k = 0; k < 3; k++) box(p, 0.17, 0.62, 0.05, basic(C[k]), x + (k - 1) * 0.21, y, 0.02, 0.022); }
  return { pixel: [-1.95, 3.02, 0.05], red: [-2.16, 0.68, 0.05], green: [-1.95, 0.68, 0.05], blue: [-1.74, 0.68, 0.05] };
}

// ── 물결: 한 점에서 퍼지는 동심원 물결이 있는 수조
export function rippleTank(p, { W = 6.4, D = 4.2, src = [-1.9, 0], cork = [1.0, 0.25] } = {}) {
  const wood = matte(0xa8723f); box(p, W + 0.3, 0.12, D + 0.3, matte(0x35505c), 0, 0.06, 0, 0.03);
  for (const s of [-1, 1]) { box(p, W + 0.44, 0.62, 0.18, wood, 0, 0.31, s * (D / 2 + 0.13), 0.05); box(p, 0.18, 0.62, D + 0.1, wood, s * (W / 2 + 0.13), 0.31, 0, 0.05); }
  const lv = 0.42, hz = (x, z) => { const r = hypot(x - src[0], z - src[1]); return lv + 0.085 * cos(r * 2 * PI / 0.9) / (1 + 0.14 * r); };
  const geo = new THREE.PlaneGeometry(W, D, 320, 220); geo.rotateX(-H); const a = geo.attributes.position, col = [];
  const lo = new THREE.Color(0x2f7fae), hi = new THREE.Color(0xc4ecf7);
  for (let i = 0; i < a.count; i++) { const y = hz(a.getX(i), a.getZ(i)); a.setY(i, y); const r = hypot(a.getX(i) - src[0], a.getZ(i) - src[1]); const c = lo.clone().lerp(hi, 0.5 + 0.5 * cos(r * 2 * PI / 0.9)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  mesh(p, geo, paint(0xffffff, { vertexColors: true, roughness: 0.12, metalness: 0.1 }));
  const cy = hz(cork[0], cork[1]); cyl(p, 0.24, 0.22, 0.34, matte(0xc79a5f, { roughness: 0.95 }), cork[0], cy + 0.08, cork[1], 40); for (let i = 0; i < 26; i++) ball(p, cork[0] + 0.19 * cos(i * 2.4) * rnd(i), cy + 0.25, cork[1] + 0.19 * sin(i * 2.4) * rnd(i), 0.025, 0.008, 0.02, matte(0x8d6434)); torus(p, 0.27, 0.014, matte(0xeaf7fb), cork[0], cy + 0.01, cork[1]).rotation.x = H;
  cyl(p, 0.09, 0.09, 0.5, metal(), src[0], 0.75, src[1]); ball(p, src[0], 0.5, src[1], 0.13, 0.13, 0.13, paint(0xd93a2f)); line(p, [src[0], 1.0, src[1]], [-W / 2 - 0.15, 1.2, -1.2], metal(), 0.045); cyl(p, 0.07, 0.07, 0.62, metal(), -W / 2 - 0.15, 0.9, -1.2);
  return { source: [src[0], 0.6, src[1]], cork: [cork[0], cy + 0.26, cork[1]], rightEdge: [W / 2 - 0.3, lv + 0.1, cork[1]] };
}
// ── 용수철 파동(위에서 본 책상). 축이 물결 모양으로 흔들린다
export function slinky(p, { L = 7, amp = 0.75, lam = 3.5, y = 0.4, r = 0.36 } = {}) {
  const x0 = -L / 2, axis = x => amp * sin((x - x0) * 2 * PI / lam), turns = 62, n = turns * 36, pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + L * t, a = t * turns * 2 * PI, dz = amp * 2 * PI / lam * cos((x - x0) * 2 * PI / lam), k = hypot(1, dz); pts.push([x - r * cos(a) * dz / k, y + r * sin(a), axis(x) + r * cos(a) / k]); }
  tube(p, pts, 0.028, metal(0x9fb0bd, { roughness: 0.25 }), { n: n, curve: 'catmullrom' });
  const rx = x0 + lam * 1.25; torus(p, r + 0.05, 0.075, paint(0xd93a2f), rx, y, axis(rx)).rotation.y = H;
  for (const s of [-1, 1]) { const x = s * L / 2 + s * 0.12, z = axis(s * L / 2); box(p, 0.24, 0.86, 1.0, matte(0xa8723f), x, 0.43, z, 0.06); }
  return { left: [x0, y, axis(x0)], right: [L / 2, y, axis(L / 2)], ribbon: [rx, y + r, axis(rx)], crest: [x0 + lam / 4, y + r, amp], trough: [x0 + lam * 0.75, y + r, -amp] };
}
// ── 소리굽쇠. 밑동이 (x,y,z)
export function fork(p, x, y, z, { s = 1 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); const m = metal(0xc6cfd6, { roughness: 0.2 });
  cyl(g, 0.11, 0.11, 0.8, m, 0, 0.4, 0); ball(g, 0, 0, 0, 0.15, 0.13, 0.15, m);
  const u = []; for (let i = 0; i <= 12; i++) { const a = PI + PI * i / 12; u.push([0.34 * cos(a), 1.14 + 0.34 * sin(a), 0]); }
  tube(g, [[-0.34, 3.0, 0], [-0.34, 2.0, 0], ...u, [0.34, 2.0, 0], [0.34, 3.0, 0]], 0.11, m, { n: 200, curve: 'catmullrom' });
  for (const k of [-1, 1]) ball(g, k * 0.34, 3.0, 0, 0.11, 0.07, 0.11, m);
  return g;
}
export function mallet(p, x, y, z, rot = 1.1) { const g = grp(p, x, y, z); g.rotation.z = rot; cyl(g, 0.07, 0.08, 2.0, matte(0xd9a766), 0, -1.0, 0); const h = cyl(g, 0.24, 0.24, 0.62, matte(0x33383d, { roughness: 0.9 }), 0, 0.05, 0, 40); h.rotation.z = H; for (const s of [-1, 1]) { const e = cyl(g, 0.2, 0.2, 0.06, matte(0x555c63), s * 0.33, 0.05, 0, 40); e.rotation.z = H; } }
// ── 북
export function drum(p, x, y, z, { R = 1.5, h = 1.3, color = 0xb23a2c, rice = 0, hop = 0 } = {}) {
  const g = grp(p, x, y, z);
  lathe(g, [[0, 0], [R * 0.93, 0], [R, h * 0.2], [R * 1.05, h * 0.5], [R, h * 0.8], [R * 0.93, h], [0, h]], paint(color, { roughness: 0.3 }));
  cyl(g, R * 0.91, R * 0.91, 0.03, matte(0xf3e7cd, { roughness: 0.85 }), 0, h + 0.012, 0, 96);
  for (const yy of [h - 0.02, 0.05]) torus(g, R * 0.93, 0.075, metal(0xc9a24a), 0, yy, 0).rotation.x = H;
  for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, b = a + PI / 16; for (const [u, v] of [[a, b], [b, a + PI / 8]]) line(g, [cos(u) * R * 0.99, h - 0.08, sin(u) * R * 0.99], [cos(v) * R * 1.01, 0.12, sin(v) * R * 1.01], matte(0xf0e2bf), 0.018); ball(g, cos(a) * R, h - 0.07, sin(a) * R, 0.055, 0.055, 0.055, metal(0xc9a24a)); }
  for (let i = 0; i < rice; i++) { const a = rnd(i) * 7, r = sqrt(rnd(i + 5)) * R * 0.72; const q = ball(g, cos(a) * r, h + 0.06 + hop * rnd(i + 9) * rnd(i + 2), sin(a) * r, 0.065, 0.032, 0.032, matte(0xfffdf4)); q.rotation.set(rnd(i + 1) * 2, rnd(i + 3) * 6, rnd(i + 4) * 2); }
  return g;
}
export function drumstick(p, a, b) { line(p, a, b, matte(0xd9a766), 0.065); ball(p, ...b, 0.13, 0.1, 0.1, matte(0xc7955a)); }
// ── 스피커 단면(앞이 +x). 자석·코일·진동판
export function speakerCut(p, x, y, z) {
  const g = grp(p, x, y, z);
  const half = (pts, mat) => { const m = mesh(g, new THREE.LatheGeometry(pts.map(v => new THREE.Vector2(...v)), 72, H, PI), mat); m.rotation.z = -H; return m; };
  const face = (pts, mat) => { for (const s of [1, -1]) poly(g, pts.map(v => [v[1], s * v[0]]), 0.03, mat, 0, 0, 0.012, 0.004); };
  const ring = (pts, mat) => { half([...pts, pts[0]], mat); face(pts, mat); };
  ring([[0, -1.55], [1.05, -1.55], [1.05, -1.3], [0.34, -1.3], [0.34, -0.55], [0, -0.55]], metal(0x8d98a2, { side: THREE.DoubleSide }));
  ring([[0.55, -1.3], [1.05, -1.3], [1.05, -0.78], [0.55, -0.78]], matte(0x39414a, { side: THREE.DoubleSide }));
  ring([[0.46, -0.78], [1.05, -0.78], [1.05, -0.55], [0.46, -0.55]], metal(0x8d98a2, { side: THREE.DoubleSide }));
  ring([[0.37, -0.9], [0.43, -0.9], [0.43, 0.1], [0.37, 0.1]], paint(0xd98a32, { side: THREE.DoubleSide, metalness: 0.5 }));
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) ball(g, -0.84 + i * 0.065, s * 0.45, 0.03, 0.033, 0.033, 0.033, metal(0xc97c2a));
  ring([[0.43, 0.02], [2.05, 1.05], [2.05, 1.12], [0.43, 0.1]], paint(0x3a4754, { side: THREE.DoubleSide, roughness: 0.6 }));
  ring(N(9, i => { const t = i / 8; return [2.05 + 0.34 * t, 1.08 + 0.17 * sin(PI * t)]; }).concat(N(9, i => { const t = 1 - i / 8; return [2.05 + 0.34 * t, 1.02 + 0.17 * sin(PI * t)]; })), matte(0x23292f, { side: THREE.DoubleSide }));
  half(N(9, i => { const a = i / 8 * H; return [0.43 * cos(a), 0.1 + 0.3 * sin(a)]; }), paint(0x2c353e, { side: THREE.DoubleSide }));
  ring([[1.05, -0.62], [1.2, -0.62], [2.42, 0.98], [2.42, 1.14], [2.34, 1.14], [2.3, 0.98], [1.1, -0.52], [1.05, -0.52]], paint(0x2f6b8a, { side: THREE.DoubleSide }));
  for (const s of [-1, 1]) tube(g, N(13, i => [-0.42 + 0.03 * sin(i * PI / 2), s * (0.43 + 0.62 * i / 12), 0.05]), 0.028, matte(0xe0b04a));
  for (const s of [-1, 1]) tube(g, [[-0.4, s * 0.43, 0.05], [-0.9, s * 1.3, 0.05], [-1.6, s * 1.5, 0.05]], 0.03, paint(s > 0 ? 0xc9302a : 0x22262b));
  return { magnet: [x - 1.05, y + 0.8, z], coil: [x - 0.6, y + 0.45, z], cone: [x + 0.55, y + 1.25, z], surround: [x + 1.15, y + 2.22, z], cap: [x + 0.4, y, z], wire: [x - 1.6, y + 1.5, z] };
}
// ── 기타(앞면이 +z, 몸통 아래 끝이 y=0)
export function guitar(p, x, y, z, { s = 1, roll = 0 } = {}) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.z = roll;
  const half = [[0, 0], [0.6, 0.04], [1.02, 0.34], [1.12, 0.8], [0.98, 1.2], [0.72, 1.45], [0.68, 1.62], [0.84, 1.95], [0.8, 2.32], [0.52, 2.56], [0.18, 2.62]];
  const out = smooth([...half, ...half.slice(1).reverse().map(v => [-v[0], v[1]])], 160);
  poly(g, out, 0.5, matte(0x8a4f26, { roughness: 0.35 }), 0, 0, 0, 0.05); poly(g, out.map(v => [v[0] * 0.94, 1.3 + (v[1] - 1.3) * 0.955]), 0.03, paint(0xe2a447, { roughness: 0.25 }), 0, 0, 0.27, 0.006);
  const hole = cyl(g, 0.36, 0.36, 0.03, matte(0x24150c), 0, 1.72, 0.295, 64); hole.rotation.x = H; torus(g, 0.42, 0.035, matte(0x3b2414), 0, 1.72, 0.305); torus(g, 0.49, 0.012, matte(0x3b2414), 0, 1.72, 0.3);
  box(g, 0.82, 0.16, 0.1, matte(0x3b2414), 0, 0.72, 0.32, 0.03); box(g, 0.56, 0.05, 0.06, matte(0xf4eedc), 0, 0.73, 0.39, 0.01);
  box(g, 0.36, 2.35, 0.2, matte(0x6b3f1e), 0, 3.55, 0.1, 0.05); box(g, 0.31, 2.6, 0.06, matte(0x2c1b10), 0, 3.42, 0.23, 0.012);
  for (let i = 0; i < 17; i++) { const yy = 4.7 - 3.0 * (1 - Math.pow(2, -i / 12)); box(g, 0.33, 0.022, 0.025, metal(), 0, yy, 0.27, 0.004); }
  poly(g, [[-0.19, 4.7], [0.19, 4.7], [0.3, 5.5], [0.18, 5.62], [-0.18, 5.62], [-0.3, 5.5]], 0.16, matte(0x6b3f1e), 0, 0, 0.1, 0.03);
  for (let i = 0; i < 3; i++) for (const k of [-1, 1]) { const yy = 4.92 + i * 0.24; ball(g, k * 0.2, yy, 0.21, 0.05, 0.05, 0.05, metal()); line(g, [k * 0.27, yy, 0.1], [k * 0.42, yy, 0.1], metal(), 0.025); ball(g, k * 0.45, yy, 0.1, 0.07, 0.09, 0.05, matte(0xf4eedc)); }
  for (let i = 0; i < 6; i++) { const xx = -0.125 + i * 0.05; line(g, [xx * 1.6, 0.73, 0.43], [xx, 4.7, 0.3], metal(0xe8edf0), 0.006 + 0.0012 * (5 - i)); line(g, [xx, 4.7, 0.3], [(i < 3 ? -0.2 : 0.2), 4.92 + (i < 3 ? i : 5 - i) * 0.24, 0.24], metal(0xe8edf0), 0.006); }
  return g;
}
// ── 리코더(피리). 가로로 눕힌다
export function recorder(p, x, y, z) {
  const g = grp(p, x, y, z); g.rotation.z = -H; const w = paint(0xf0e3c4, { roughness: 0.35 }), d = paint(0x5a3a24);
  lathe(g, [[0, -3], [0.16, -3], [0.27, -2.96], [0.31, -2.6], [0.27, -2.2], [0.27, -1.3]], d);
  lathe(g, [[0.27, -1.3], [0.33, -1.22], [0.33, -1.02], [0.27, -0.96], [0.25, 1.6], [0.31, 1.72], [0.3, 1.9]], w);
  lathe(g, [[0.3, 1.9], [0.26, 2.0], [0.34, 2.6], [0.38, 2.75], [0.24, 2.75], [0.2, 2.55]], d);
  for (let i = 0; i < 7; i++) { const yy = -0.5 + i * 0.36; const h = cyl(g, 0.09, 0.09, 0.02, matte(0x241a14), 0, yy, 0.262 - (yy + 1) * 0.006, 32); h.rotation.x = H; torus(g, 0.095, 0.016, w, 0, yy, 0.272 - (yy + 1) * 0.006); }
  box(g, 0.2, 0.18, 0.04, matte(0x241a14), 0, -1.6, 0.262, 0.01);
  return { mouth: [x - 3, y, z], window: [x - 1.6, y, z + 0.27], holes: [x + 0.6, y + 0.0, z + 0.27], end: [x + 2.75, y, z] };
}
// ── 귀의 단면(앞이 +z, 오른쪽이 머리 안쪽)
export function ear(p) {
  const bone = matte(0xf6e6c0), nerve = matte(0xf0c43c), tubeM = matte(0xc9776a);
  const flat = (pts, z, depth, mat, bev = 0.05) => poly(p, smooth(pts, 90), depth, mat, 0, 0, z, bev);
  flat([[-1.25, 2.45], [0.2, 2.8], [1.8, 2.62], [3.0, 2.85], [3.95, 2.0], [3.85, 0.7], [4.1, -0.8], [3.55, -2.35], [2.1, -2.6], [0.5, -2.4], [-0.6, -2.5], [-1.35, -1.6], [-1.15, -0.4], [-1.3, 0.9]], -0.75, 0.3, matte(0xeab092), 0.09);
  const skull = [[0.35, 2.05], [1.7, 2.3], [2.9, 2.45], [3.6, 1.7], [3.55, 0.4], [3.8, -0.8], [3.2, -1.9], [2.0, -2.15], [1.0, -1.65], [0.65, -0.7], [0.45, 0.4]];
  flat(skull, -0.5, 0.14, matte(0xf1dcb4), 0.05);
  for (let i = 0; i < 260; i++) { const x = 0.6 + 2.9 * rnd(i), y = -2.0 + 4.2 * rnd(i + 300); if (hypot((x - 2.1) / 1.55, (y - 0.15) / 2.15) > 1) continue; const q = ball(p, x, y, -0.385, 0.03 + 0.045 * rnd(i + 600), 0.025 + 0.03 * rnd(i + 900), 0.02, matte(0xd8bb8c)); q.rotation.z = rnd(i + 40) * 3; }
  const skinC = (x, y, z) => { const c = new THREE.Color(0xf2bd98), red = new THREE.Color(0xdf8f78); const deep = max(0, 1 - hypot((x + 2.1) / 0.75, (y - 0.25) / 1.0)); c.lerp(red, min(1, deep * 1.1)); return c; };
  const rimPts = [[-1.95, 0.75], [-1.62, 1.5], [-1.8, 2.2], [-2.35, 2.48], [-2.95, 2.2], [-3.22, 1.45], [-3.18, 0.5], [-2.95, -0.35], [-2.6, -1.05], [-2.22, -1.55]];
  const anti = [[-2.35, 1.78], [-2.5, 1.2], [-2.62, 0.55], [-2.55, -0.05], [-2.25, -0.5], [-1.95, -0.62]];
  const f = join(0.24,
    ell([-2.3, 0.45, -0.18], [0.92, 1.85, 0.16]),
    chain(smooth(rimPts, 70, false).map((v, i) => [v[0], v[1], 0.08, i < 8 ? 0.11 + i * 0.01 : i > 60 ? 0.16 : 0.18]), 0.02),
    chain(smooth(anti, 40, false).map(v => [v[0], v[1], 0.06, 0.13]), 0.02),
    chain([[-2.5, 1.2, 0.06, 0.1], [-2.2, 1.55, 0.04, 0.09], [-1.95, 1.6, 0.02, 0.07]], 0.1),
    ell([-2.12, -1.45, -0.04], [0.42, 0.55, 0.17]),
    ell([-1.65, -0.12, 0.14], [0.22, 0.36, 0.22]),
    ell([-1.72, 0.72, 0.0], [0.3, 0.22, 0.14]));
  const hollow = ell([-2.0, 0.22, 0.2], [0.4, 0.52, 0.34]);
  blob(p, (x, y, z) => max(f(x, y, z), -hollow(x, y, z)), [-3.5, -2.15, -0.5], [-1.3, 2.75, 0.45], 0.035, vflesh({ roughness: 0.55, clearcoat: 0.2 }), skinC);
  ball(p, -1.93, 0.18, -0.02, 0.19, 0.27, 0.05, matte(0x7a3f30));
  const canal = [[-1.95, 0.14], [-1.3, 0.34], [-0.45, 0.08], [0.55, 0.2]];
  pipe(p, canal.map(v => [v[0], v[1], -0.32]), () => 0.36, matte(0x9e5a47));
  for (const s of [-1, 1]) pipe(p, canal.map(v => [v[0] + (v[0] < -1.5 ? 0.12 : 0), v[1] + s * 0.4, -0.18]), () => 0.11, matte(0xeeb391));
  const dm = ball(p, 0.66, 0.2, -0.08, 0.06, 0.46, 0.36, paint(0xf0b9c6, { roughness: 0.25 })); dm.rotation.z = -0.3;
  const rm = torus(p, 0.43, 0.035, matte(0xc9566c), 0.66, 0.2, -0.08); rm.rotation.set(0, H, 0.3, 'ZYX');
  pipe(p, [[0.68, 0.12, 0.1], [0.82, 0.42, 0.14], [0.94, 0.68, 0.14]], t => 0.05 + 0.04 * t, bone); ball(p, 0.99, 0.82, 0.14, 0.19, 0.2, 0.15, bone);
  ball(p, 1.34, 0.82, 0.12, 0.2, 0.16, 0.14, bone); pipe(p, [[1.36, 0.76, 0.14], [1.46, 0.48, 0.16], [1.45, 0.3, 0.16], [1.53, 0.23, 0.16]], t => 0.085 - 0.04 * t, bone);
  for (const s of [-1, 1]) pipe(p, [[1.53, 0.23, 0.16], [1.68, 0.23 + s * 0.14, 0.15], [1.85, 0.23 + s * 0.13, 0.12]], () => 0.035, bone);
  ball(p, 1.88, 0.23, 0.1, 0.055, 0.19, 0.11, bone);
  const purple = matte(0x9a78b8), C = [2.18, 0.42, -0.02];
  ball(p, C[0], C[1], C[2], 0.32, 0.36, 0.24, purple);
  const v3 = a => new THREE.Vector3(...a), up = v3([0.1, 0.96, 0.26]).normalize(), u = v3([0.82, -0.16, 0.55]).normalize(), w = u.clone().cross(up).normalize(), u2 = up.clone().cross(w).normalize();
  const loop = (center, e1, e2, r, a0) => { const pts = N(33, i => { const a = a0 + (i / 32) * 1.62 * PI; return v3(center).addScaledVector(e1, cos(a) * r).addScaledVector(e2, sin(a) * r).toArray(); }); pipe(p, pts, () => 0.085, purple, { n: 140 }); for (const e of [pts[0], pts[32]]) { pipe(p, [e, [(e[0] + C[0]) / 2, (e[1] + C[1]) / 2, (e[2] + C[2]) / 2], C], () => 0.085, purple); } ball(p, ...pts[0], 0.14, 0.14, 0.14, purple); };
  loop([1.98, 1.55, -0.05], u2, up, 0.6, -0.31 * PI);
  loop([3.0, 1.05, -0.1], w, up, 0.55, -0.75 * PI);
  loop([2.98, 0.34, 0.2], u2.clone().setY(0.05).normalize(), v3([0.0, 0.62, -0.78]).normalize(), 0.52, 0.22 * PI);
  const sp = N(161, i => { const t = i / 160, a = 2.2 - t * 2.5 * 2 * PI, r = 0.7 * (1 - 0.8 * t); return [2.5 + r * cos(a), -0.72 + r * sin(a) * 0.9, 0.0 + 0.5 * t]; });
  pipe(p, [[C[0], C[1] - 0.2, 0], [1.95, -0.1, 0], sp[0]], () => 0.18, matte(0x6f9fc4));
  pipe(p, sp, t => 0.19 - 0.12 * t, matte(0x6f9fc4), { n: 320 });
  pipe(p, [[2.7, -0.8, -0.1], [3.35, -0.62, -0.15], [4.35, -0.52, -0.15]], () => 0.15, nerve); pipe(p, [[2.45, 0.25, -0.2], [3.1, -0.3, -0.25], [3.5, -0.55, -0.15]], () => 0.07, nerve);
  pipe(p, [[1.12, -0.12, -0.2], [1.35, -1.2, -0.22], [1.95, -2.35, -0.2]], t => 0.13 + 0.09 * t, tubeM);
  return { pinna: [-2.95, 1.9, 0.25], canal: [-0.75, 0.2, 0.0], eardrum: [0.66, 0.02, 0.2], ossicles: [1.16, 0.84, 0.25], cochlea: [2.5, -0.95, 0.3], canals: [1.98, 2.1, 0], nerve: [4.0, -0.52, 0], tube: [1.62, -1.85, 0], entry: [-2.35, 0.2, 0.2] };
}
// ── 종이컵 전화기의 컵(입구가 +x)
export function paperCup(p, a, b) { const d = V(b).sub(V(a)).normalize(), g = grp(p, ...a); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); lathe(g, [[0, 0], [0.24, 0], [0.36, 0.6], [0.4, 0.62], [0.36, 0.65], [0.33, 0.6], [0.22, 0.04], [0, 0.04]], matte(0xf7f3ea, { side: THREE.DoubleSide })); cyl(g, 0.3, 0.27, 0.2, matte(0xd9694a, { side: THREE.DoubleSide }), 0, 0.28, 0, 48); }
// ── 자명종이 든 종 모양 유리와 배기판
export function alarmClock(p, x, y, z) {
  const g = grp(p, x, y, z), red = paint(0xc93a30), st = metal();
  for (const s of [-1, 1]) line(g, [s * 0.34, 0, 0], [s * 0.45, 0.25, 0], st, 0.06);
  const b = cyl(g, 0.7, 0.7, 0.42, red, 0, 0.88, 0, 64); b.rotation.x = H; torus(g, 0.68, 0.06, st, 0, 0.88, 0.22);
  mesh(g, new THREE.CircleGeometry(0.62, 64), matte(0xffffff, { map: clockTex(305, 60) }), 0, 0.88, 0.225);
  for (const s of [-1, 1]) { const q = grp(g, s * 0.46, 1.62, 0); q.rotation.z = -s * 0.5; mesh(q, new THREE.SphereGeometry(0.29, 40, 18, 0, 2 * PI, 0, H), metal(0xd6dde3, { side: THREE.DoubleSide })); cyl(q, 0.03, 0.03, 0.3, st, 0, -0.1, 0); ball(q, 0, 0.3, 0, 0.05, 0.05, 0.05, st); }
  line(g, [0, 1.55, 0], [0, 1.86, 0], st, 0.03); ball(g, 0, 1.9, 0, 0.09, 0.07, 0.07, st);
}
export function bellJar(p, { pump = false } = {}) {
  const base = paint(0x3a4550), rim = thin(0x5f9bb8, 0.85);
  lathe(p, [[0, 0], [2.1, 0], [2.18, 0.08], [2.1, 0.34], [2.0, 0.42], [0, 0.42]], base); cyl(p, 1.82, 1.86, 0.09, metal(0xaab3bb), 0, 0.46, 0, 96); torus(p, 1.55, 0.06, matte(0x2b2f36), 0, 0.52, 0).rotation.x = H;
  cyl(p, 1.05, 1.12, 0.2, matte(0xe7c983), 0, 0.6, 0, 64);
  alarmClock(p, 0, 0.7, 0);
  const j = lathe(p, [[1.56, 0.52], [1.55, 2.7], [1.42, 3.25], [1.05, 3.68], [0.55, 3.9], [0.16, 3.96], [0.14, 4.1]], thin(0xcfe6f0, 0.16)); j.userData.noShadow = true; j.renderOrder = 4;
  torus(p, 1.57, 0.05, rim, 0, 0.55, 0).rotation.x = H; ball(p, 0, 4.24, 0, 0.24, 0.2, 0.24, thin(0x9fd0e6, 0.6));
  for (const [a, w, o] of [[-0.9, 0.08, 0.45], [-0.72, 0.022, 0.55], [1.1, 0.035, 0.3]]) { const s = mesh(p, new THREE.CylinderGeometry(1.57, 1.57, 2.0, 8, 1, true, a, w), basic(0xffffff, { transparent: true, opacity: o, depthWrite: false }), 0, 1.65, 0); s.userData.noShadow = true; s.renderOrder = 6; }
  if (pump) { pipe(p, [[1.9, 0.22, 0.6], [2.6, 0.18, 0.9], [2.9, 0.4, 0.8], [3.3, 0.5, 0.5]], () => 0.11, matte(0x2b2f36)); box(p, 1.5, 0.95, 1.1, paint(0x2f6b8a), 3.9, 0.55, 0.3, 0.12); const m = cyl(p, 0.36, 0.36, 0.7, metal(0x8d98a2), 3.9, 1.3, 0.3, 40); m.rotation.z = H; for (let i = 0; i < 5; i++) torus(p, 0.37, 0.02, metal(), 3.65 + i * 0.12, 1.3, 0.3).rotation.y = H; for (const s of [-1, 1]) box(p, 0.3, 0.12, 1.0, matte(0x2b2f36), 3.9 + s * 0.5, 0.06, 0.3, 0.04); ball(p, 3.5, 0.7, 0.87, 0.14, 0.14, 0.06, paint(0x2f9a56)); }
  else line(p, [1.9, 0.22, 0.6], [2.3, 0.22, 0.75], metal(), 0.1);
}

// ── 여는 그림: 해 질 녘 호숫가 음악회
export function sunsetSky() {
  return canvasTex(1024, 640, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, 0, h); for (const [t, c] of [[0, '#2b3a74'], [0.18, '#55539a'], [0.32, '#b96f97'], [0.43, '#ee9a73'], [0.52, '#ffd08a'], [0.66, '#d8808a'], [0.82, '#5d4f8c'], [1, '#222c5e']]) q.addColorStop(t, c); g.fillStyle = q; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 80; i++) { const y = 0.1 * h + rnd(i) * 0.34 * h, x = rnd(i + 40) * w, rx = 40 + 110 * rnd(i + 80); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, 'rgba(255,196,170,0.30)'); r.addColorStop(1, 'rgba(255,196,170,0)'); g.save(); g.translate(x, y); g.scale(rx, 7 + 9 * rnd(i + 7)); g.fillStyle = r; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.25 + 0.5 * rnd(i + 3)})`; g.beginPath(); g.arc(rnd(i + 11) * w, rnd(i + 19) * 0.2 * h, 0.8 + rnd(i + 23), 0, 7); g.fill(); }
  });
}
export function ridge(p, z, h, color, seed, base = 0) {
  const pts = [[-16, base]]; for (let i = 0; i <= 64; i++) { const x = -15 + i * 30 / 64; pts.push([x, base + h * (0.55 + 0.3 * sin(i * 0.23 + seed) + 0.15 * sin(i * 0.61 + seed * 3)) + 0.07 * rnd(i + seed * 50)]); } pts.push([16, base]);
  poly(p, pts, 0.2, basic(color), 0, 0, z, 0);
}
function beam(p, from, to, r, color, o = 0.22) {
  const a = V(from), d = V(to).sub(a), len = d.length(); d.normalize();
  const t = canvasTex(8, 128, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#fff'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  const geo = new THREE.CylinderGeometry(0.1, r, len, 48, 1, true); geo.translate(0, -len / 2, 0);
  const m = mesh(p, geo, basic(color, { transparent: true, opacity: o, alphaMap: t, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), ...from); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d); m.userData.noShadow = true; m.renderOrder = 8;
}
export function stage(p, { beams = true } = {}) {
  const floor = matte(0x8a5a36, { roughness: 0.7 });
  box(p, 9.6, 0.55, 3.4, matte(0x3a2c2a), 0, 0.28, 0, 0.05); for (let i = 0; i < 16; i++) box(p, 0.58, 0.07, 3.4, matte(i % 2 ? 0x9a683f : 0x8a5a36), -4.5 + i * 0.6, 0.58, 0, 0.012);
  for (let i = 0; i < 12; i++) ball(p, -4.4 + i * 0.8, 0.3, 1.73, 0.08, 0.08, 0.05, basic([0xffd36a, 0xff8a5a, 0x7fd0ff][i % 3]));
  const st = metal(0xb9c2c9);
  for (const s of [-1, 1]) { for (const dz of [-0.16, 0.16]) line(p, [s * 4.55, 0.6, -1.4 + dz], [s * 4.55, 4.75, -1.4 + dz], st, 0.05); for (let i = 0; i < 9; i++) line(p, [s * 4.55, 0.6 + i * 0.46, -1.56], [s * 4.55, 1.06 + i * 0.46, -1.24], st, 0.025); }
  for (const y of [4.75, 4.45]) line(p, [-4.6, y, -1.4], [4.6, y, -1.4], st, 0.055); for (let i = 0; i < 24; i++) line(p, [-4.55 + i * 0.38, i % 2 ? 4.75 : 4.45, -1.4], [-4.17 + i * 0.38, i % 2 ? 4.45 : 4.75, -1.4], st, 0.022);
  const cols = [0xff3b30, 0x2fd05a, 0x3a6cff, 0xffc93c, 0xd850ff], xs = [-3.5, -1.8, 0, 1.8, 3.5], to = [[-1.9, 0.65, 0.7], [-2.9, 0.65, 0.3], [0, 0.65, 0.9], [2.9, 0.65, 0.3], [1.9, 0.65, 0.7]];
  xs.forEach((x, i) => { const g = grp(p, x, 4.28, -1.3); const d = V(to[i]).sub(V([x, 4.28, -1.3])).normalize(); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d); lathe(g, [[0, 0.18], [0.14, 0.17], [0.18, 0], [0.24, -0.22], [0.2, -0.23], [0, -0.14]], paint(0x23282f)); cyl(g, 0.19, 0.19, 0.03, basic(cols[i]), 0, -0.23, 0, 32); if (beams) beam(p, [x + d.x * 0.24, 4.28 + d.y * 0.24, -1.3 + d.z * 0.24], to[i], 0.62, cols[i], 0.3); });
  // 큰 화면(소리의 파형)
  box(p, 4.4, 2.35, 0.16, paint(0x20252b), 0, 2.85, -1.55, 0.06);
  const scr = canvasTex(1024, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#142457'); q.addColorStop(1, '#4a1f5e'); g.fillStyle = q; g.fillRect(0, 0, w, h); for (const [amp, f, c, lw] of [[150, 3, '#ffd36a', 12], [90, 5, '#5fe0ff', 8], [55, 9, '#ff7ab8', 6]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let x = 0; x <= w; x += 4) { const y = h / 2 + amp * sin(x / w * 2 * PI * f) * sin(PI * x / w); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } });
  mesh(p, new THREE.PlaneGeometry(4.2, 2.15), basic(0xffffff, { map: scr }), 0, 2.85, -1.46).userData.noShadow = true;
  for (const s of [-1, 1]) line(p, [s * 1.9, 4.45, -1.5], [s * 1.9, 4.0, -1.52], st, 0.04);
  // 스피커
  for (const s of [-1, 1]) { const g = grp(p, s * 3.85, 0.61, 0.25); g.rotation.y = -s * 0.22; box(g, 0.95, 1.9, 0.8, paint(0x262b32), 0, 0.95, 0, 0.08); for (const [y, r] of [[0.55, 0.34], [1.3, 0.24], [1.72, 0.1]]) { torus(g, r, 0.05, metal(0x8d979f), 0, y, 0.41); const c = mesh(g, new THREE.ConeGeometry(r - 0.03, r * 0.5, 40, 1, true), matte(0x14171b, { side: THREE.DoubleSide }), 0, y, 0.4 - r * 0.2); c.rotation.x = -H; ball(g, 0, y, 0.37, r * 0.28, r * 0.28, r * 0.16, paint(0x59626c)); } }
}
