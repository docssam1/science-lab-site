// 중등 2-1 3단원 「빛과 파동」 3D 부품. 거울·렌즈에 비친 상은 거울·렌즈 공식의 배율로 물체를 다시 놓아 그리고,
// 굴절(빨대·동전)은 스넬 법칙으로 겉보기 자리를 계산한다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { blob, chain, ell, cap, join, pipe } from './parts-s51-u04.js';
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
export function convexMirror(p, x, y, z, R, { yaw = 0, pitch = 0, bend = 1.15 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(pitch, yaw, 0, 'YXZ');
  const rt = new THREE.WebGLCubeRenderTarget(768, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cc = new THREE.CubeCamera(0.2, 80, rt);
  const theta = Math.asin(min(0.98, bend)), RR = R / sin(theta);
  const geo = new THREE.SphereGeometry(RR, 96, 48, 0, 2 * PI, 0, theta); geo.rotateX(H); geo.translate(0, 0, -RR * cos(theta) + 0.05);
  const mat = new THREE.ShaderMaterial({ uniforms: { e: { value: rt.texture } }, vertexShader: 'varying vec3 wn; varying vec3 wp; void main(){ wn = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position,1.0); wp = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: 'uniform samplerCube e; varying vec3 wn; varying vec3 wp; void main(){ vec3 v = -normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])); vec3 r = reflect(v, normalize(wn)); vec4 c = textureCube(e, vec3(-r.x, r.y, r.z)); vec3 sky = vec3(0.55,0.72,0.82); gl_FragColor = vec4(mix(sky, c.rgb, c.a) * 0.93 + 0.01, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const m = mesh(g, geo, mat); m.userData.noShadow = true; let done = false;
  m.onBeforeRender = (r, scene) => {
    if (done) return; done = true; m.visible = false; const prev = r.getRenderTarget(), ac = r.autoClear; r.autoClear = true;
    cc.position.setFromMatrixPosition(m.matrixWorld); cc.position.addScaledVector(new THREE.Vector3(0, 0, 1).transformDirection(g.matrixWorld), 0.12);
    cc.update(r, scene); r.setRenderTarget(prev); r.autoClear = ac; m.visible = true;
  };
  torus(g, R + 0.05, 0.09, paint(0xef8434), 0, 0, 0.02); const b = cyl(g, R + 0.05, R * 0.8, 0.2, paint(0x8a929b), 0, 0, -0.13); b.rotation.x = H;
  glare(g, R * 0.95, 0, 0, RR * (1 - cos(theta)) + 0.1, 0.22);
  return g;
}

// ── 광학 실험용 블록(위에서 본 단면이 보이는 렌즈)과 굽은 거울 띠
export function lensBlock(p, x, z, convex, h = 1.9) {
  const pts = [], edge = convex ? 0.09 : 0.56, mid = convex ? 0.52 : 0.13, n = 30;
  const w = t => edge + (mid - edge) * (1 - t * t);
  for (let i = 0; i <= n; i++) { const t = -1 + 2 * i / n; pts.push([w(t), t * h]); }
  for (let i = n; i >= 0; i--) { const t = -1 + 2 * i / n; pts.push([-w(t), t * h]); }
  const g = grp(p, x, 0, z), q = grp(g, 0, 0.22, 0); q.rotation.x = -H;
  const m = poly(q, pts, 0.36, glass(0x8fd0ea, 0.44), 0, 0, 0, 0.025); m.renderOrder = 2;
  for (const s of [0.205, -0.205]) tube(q, [...pts, pts[0]].map(v => [v[0], v[1], s]), 0.018, glass(0x2f7f9f, 0.92), { curve: 'catmullrom', n: 400 });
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
export function coinBowl(p, x, z, { water = false, elev = 0.55, hw = 1.45 } = {}) {
  const g = grp(p, x, 0, z), th = H - elev, k = Math.tan(Math.asin(sin(th) / NW)) / Math.tan(th), seen = y => water && y < hw ? hw - k * (hw - y) : y;
  const R = 1.6, h = 1.6, cer = paint(0x2f6f8f, { side: THREE.DoubleSide }), inner = paint(0xf6f3ea, { side: THREE.DoubleSide });
  const outer = [[0, 0], [R - 0.14, 0], [R, 0.1], [R + 0.08, h - 0.04], [R + 0.05, h + 0.03], [R, h + 0.035]];
  mesh(g, new THREE.LatheGeometry(outer.map(v => new THREE.Vector2(...v)), 128), cer);
  const inn = [[R, h + 0.035], [R - 0.07, h - 0.02], ...N(12, i => [R - 0.08 - 0.05 * i / 11, h - 0.1 - (h - 0.34) * i / 11]), [R - 0.24, 0.14], [R - 0.36, 0.13], [0, 0.13]];
  mesh(g, new THREE.LatheGeometry(inn.map(v => new THREE.Vector2(v[0], seen(v[1]))), 128), inner);
  torus(g, R + 0.02, 0.04, paint(0xf6f3ea), 0, h + 0.02, 0).rotation.x = H;
  const t = 0.11, y0 = 0.13, coin = grp(g); const gold = metal(0xd2a23c, { roughness: 0.34 });
  const sy = (seen(y0 + t) - seen(y0)) / t; coin.position.y = seen(y0); coin.scale.y = sy;
  cyl(coin, 0.52, 0.52, t, gold, 0, t / 2, 0, 96); torus(coin, 0.47, 0.03, gold, 0, t, 0).rotation.x = H; torus(coin, 0.3, 0.018, gold, 0, t, 0).rotation.x = H;
  for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * PI; box(coin, 0.022, t * 0.9, 0.022, metal(0xa87f28), cos(a) * 0.522, t / 2, sin(a) * 0.522, 0.004); }
  poly(coin, [[-0.06, -0.16], [0.06, -0.16], [0.06, 0.02], [0.17, 0.02], [0, 0.19], [-0.17, 0.02], [-0.06, 0.02]], 0.016, gold, 0, t + 0.006, 0, 0.006).rotation.x = -H;
  if (water) { const w = mesh(g, new THREE.CircleGeometry(R - 0.09, 128), thin(0x7cc4e8, 0.2), 0, hw, 0); w.rotation.x = -H; w.renderOrder = 3; torus(g, R - 0.1, 0.018, thin(0x3f93c4, 0.85), 0, hw, 0).rotation.x = H; }
  return { coin: [x, seen(y0 + t), z], coinReal: [x, y0 + t, z], surface: [x, hw, z] };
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
  const mir = (y) => { const q = grp(g, 0, y, -0.03); q.rotation.z = PI / 4; box(q, 1.34, 0.09, 0.66, matte(0x54381f), 0, 0, 0, 0.015); box(q, 1.3, 0.025, 0.66, paint(0xdcecf6, { metalness: 0.3, roughness: 0.06, emissive: 0x93abbd, emissiveIntensity: 0.6 }), 0, -0.055, 0, 0.004); return q; };
  const a = mir(top - 0.62), b = mir(low + 0.62); b.rotation.z = PI / 4 + PI;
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
