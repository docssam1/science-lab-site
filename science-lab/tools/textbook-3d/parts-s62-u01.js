// 6-2 1단원 「계절의 변화」 부품: 기울어진 지구본, 계산한 그림자, 태양 고도 측정기, 각도기, 손전등.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { ball } from './parts-water.js';
const { grp, box, cyl, lathe, torus, tube, line, paint, matte, metal, mesh } = P;
export const PI = Math.PI, D = PI / 180, TILT = 23.5;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const bmp = await createImageBitmap(await (await fetch('https://docssam1.github.io/science-lab-assets/textbook/s62-u01/earth-map.jpg')).blob(), { imageOrientation: 'flipY' });
const MAP = new THREE.Texture(bmp); MAP.flipY = false; MAP.colorSpace = THREE.NoColorSpace; MAP.anisotropy = 8; MAP.generateMipmaps = true; MAP.minFilter = THREE.LinearMipmapLinearFilter; MAP.needsUpdate = true;
export const noShadow = o => (o.traverse(m => { m.userData.noShadow = true; }), o);
export const flatMat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...o });
// 위도·경도 → 공 위의 점(SphereGeometry의 무늬 자리와 같다)
export const onGlobe = (lat, lon, r = 1) => { const a = (lon + 180) * D, c = Math.cos(lat * D); return V(-Math.cos(a) * c * r, Math.sin(lat * D) * r, Math.sin(a) * c * r); };
// 자전축은 늘 +x 쪽으로 23.5도 기운다. sun은 태양의 자리. 우리나라가 태양을 향하도록 자전시킨다.
export function globe(p, pos, r, sun, { stand = false, korea = true, face = null, lift = 0 } = {}) {
  const [x, y, z] = pos, g = grp(p, x, y, z), tilt = grp(g); tilt.rotation.z = -TILT * D;
  const spin = grp(tilt), S = V(...sun).sub(V(x, y, z)).normalize(), aim = face ? V(...face).normalize() : S;
  const s = aim.clone().applyAxisAngle(V(0, 0, 1), TILT * D), k = onGlobe(37.5, 127.5);
  spin.rotation.y = Math.atan2(s.x, s.z) - Math.atan2(k.x, k.z);
  const mat = new THREE.ShaderMaterial({ uniforms: { map: { value: MAP }, sun: { value: S } }, vertexShader: 'varying vec2 u; varying vec3 n; void main(){ u = uv; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'uniform sampler2D map; uniform vec3 sun; varying vec2 u; varying vec3 n; void main(){ vec3 c = texture2D(map, u).rgb; float d = dot(normalize(n), sun); float k = smoothstep(-0.12, 0.32, d); vec3 lit = mix(c * vec3(0.44, 0.49, 0.62), c * 1.14 + 0.03, k); gl_FragColor = vec4(lit, 1.0); }' });
  noShadow(mesh(spin, new THREE.SphereGeometry(r, 96, 64), mat));
  const lines = flatMat(0xfff6dc, { transparent: true, opacity: 0.85 }), eq = torus(spin, r * 1.004, r * 0.007, lines, 0, 0, 0); eq.rotation.x = PI / 2; noShadow(eq);
  noShadow(line(tilt, [0, -r * 1.34, 0], [0, r * 1.46, 0], flatMat(0x3b3226), r * 0.028));
  noShadow(ball(tilt, 0, r * 1.46, 0, r * 0.085, r * 0.085, r * 0.085, flatMat(0xd2492f)));
  if (korea) { const at = onGlobe(37.5, 127.5, r), up = at.clone().normalize(); noShadow(line(spin, at.toArray(), at.clone().addScaledVector(up, r * 0.24).toArray(), flatMat(0x2a1d10), r * 0.022)); noShadow(ball(spin, at.x, at.y, at.z, r * 0.075, r * 0.075, r * 0.075, flatMat(0xffd23f))); }
  if (stand) { const low = V(0, -r * 1.34, 0).applyAxisAngle(V(0, 0, 1), -TILT * D), w = matte(0x8a5a35), floor = -y + lift; noShadow(line(g, low.toArray(), [0, floor + 0.14, 0], w, r * 0.09)); noShadow(cyl(g, r * 0.52, r * 0.66, 0.16, w, 0, floor + 0.08, 0)); }
  g.updateMatrixWorld(true);
  return { g, top: spin.localToWorld(onGlobe(37.5, 127.5, r * 1.2)).toArray(), north: tilt.localToWorld(V(0, r * 1.46, 0)).toArray() };
}
// 태양 방향: alt 고도, x·z는 땅에서 태양이 있는 쪽
export const sunDir = (alt, x, z) => { const h = Math.hypot(x, z), c = Math.cos(alt * D); return V(x / h * c, Math.sin(alt * D), z / h * c); };
// 물체를 태양 반대쪽 땅(높이 y0)에 그대로 눕혀 그림자를 만든다
export function cast(p, obj, s, { y0 = 0.006, color = 0x5c5140 } = {}) {
  obj.updateMatrixWorld(true); const mat = flatMat(color, { side: THREE.DoubleSide }), kx = s.x / s.y, kz = s.z / s.y;
  const sh = new THREE.Matrix4().set(1, -kx, 0, kx * y0, 0, 0.0001, 0, y0, 0, -kz, 1, kz * y0, 0, 0, 0, 1), list = [];
  obj.traverse(o => { if (o.isMesh) list.push(o); });
  for (const o of list) { const m = new THREE.Mesh(o.geometry.clone(), mat); m.matrixAutoUpdate = false; m.matrix.multiplyMatrices(sh, o.matrixWorld); m.userData.noShadow = true; m.frustumCulled = false; p.add(m); }
}
export const tipOf = (top, s, y0 = 0) => [top[0] - s.x / s.y * (top[1] - y0), y0, top[2] - s.z / s.y * (top[1] - y0)];
// 땅에 놓은 막대 그림자
export function stripe(p, a, b, w, color = 0x4a4034, y = 0.008) { const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz), m = mesh(p, new THREE.BoxGeometry(L, 0.004, w), flatMat(color), (a[0] + b[0]) / 2, y, (a[2] + b[2]) / 2); m.rotation.y = -Math.atan2(dz, dx); return noShadow(m); }
export function sunBall(p, pos, r = 0.34) { const g = grp(p, ...pos); noShadow(ball(g, 0, 0, 0, r, r, r, flatMat(0xffc12e))); noShadow(ball(g, 0, 0, 0, r * 1.45, r * 1.45, r * 1.45, flatMat(0xffd964, { transparent: true, opacity: 0.3, depthWrite: false }))); return g; }
export const ray = (p, a, b, r = 0.022, color = 0xf0a400) => noShadow(line(p, a, b, flatMat(color), r));
export function arrow(p, a, b, r = 0.05, color = 0xf0a400) { const A = V(...a), B = V(...b), d = B.clone().sub(A).normalize(), m = B.clone().addScaledVector(d, -r * 5); noShadow(line(p, a, m.toArray(), flatMat(color), r)); const h = mesh(p, new THREE.ConeGeometry(r * 2.6, r * 5.4, 24), flatMat(color), ...B.clone().addScaledVector(d, -r * 2.7).toArray()); h.quaternion.setFromUnitVectors(V(0, 1, 0), d); return noShadow(h); }
export function canvasMat(w, h, draw, o = {}) { const q = document.createElement('canvas'); q.width = w; q.height = h; draw(q.getContext('2d'), w, h); const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return new THREE.MeshBasicMaterial({ map: t, toneMapped: false, transparent: true, side: THREE.DoubleSide, ...o }); }
export function flatPlane(p, w, d, mat, x, y, z) { const m = mesh(p, new THREE.PlaneGeometry(w, d), mat, x, y, z); m.rotation.x = -PI / 2; return noShadow(m); }
// 각도기: 가운데가 o, 바닥선이 u 방향, 위가 +y
export function protractor(p, o, u, R = 0.8) {
  const m = canvasMat(512, 256, g => { g.fillStyle = 'rgba(232,244,226,.72)'; g.beginPath(); g.arc(256, 252, 250, PI, 0); g.closePath(); g.fill(); g.strokeStyle = '#1e4631'; g.lineWidth = 6; g.stroke(); for (let a = 0; a <= 180; a += 5) { const c = Math.cos(a * D), s = Math.sin(a * D), k = a % 30 === 0 ? 205 : a % 10 === 0 ? 220 : 232; g.lineWidth = a % 10 === 0 ? 5 : 3; g.beginPath(); g.moveTo(256 + 248 * c, 252 - 248 * s); g.lineTo(256 + k * c, 252 - k * s); g.stroke(); } g.beginPath(); g.arc(256, 252, 14, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(10, 250); g.lineTo(502, 250); g.stroke(); }, { depthWrite: false });
  const q = mesh(p, new THREE.PlaneGeometry(R * 2, R), m); const x = V(...u).normalize(), y = V(0, 1, 0), z = x.clone().cross(y); q.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); q.position.set(o[0], o[1] + R / 2, o[2]); return noShadow(q);
}
// 눈금 종이를 붙인 판과 10 cm 막대(1 cm = k)
export function board(p, { len = 3.4, wid = 1.5, k = 0.22, x0 = 0 } = {}) {
  box(p, len + 0.3, 0.16, wid + 0.2, matte(0xc99a5e), x0 + len / 2 - 0.3, 0.08, 0);
  const W = 1024, H = Math.round(W * wid / len);
  flatPlane(p, len, wid, canvasMat(W, H, g => { g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, W, H); g.strokeStyle = '#3a3226'; const X = c => (0.3 + c * k) / len * W; for (let i = 0; i * k + 0.3 <= len - 0.06; i++) { g.lineWidth = i % 5 === 0 ? 7 : 3; const t = i % 5 === 0 ? 0.22 : 0.11; g.beginPath(); g.moveTo(X(i), H * (0.5 - t)); g.lineTo(X(i), H * (0.5 + t)); g.stroke(); } g.lineWidth = 4; g.beginPath(); g.moveTo(X(0), H / 2); g.lineTo(W - 16, H / 2); g.stroke(); }), x0 + len / 2 - 0.3, 0.165, 0);
  return { y: 0.17 };
}
export function stick(p, base, h, { lean = 0, r = 0.06 } = {}) { const top = [base[0] + Math.sin(lean * D) * h, base[1] + Math.cos(lean * D) * h, base[2]]; noShadow(line(p, base, top, paint(0xc8452f), r)); noShadow(ball(p, ...top, r * 1.5, r * 1.5, r * 1.5, metal(0x8a8f96))); return top; }
export function thermometer(p, x, y, z, s = 1) { const g = grp(p, x, y, z); g.scale.setScalar(s); box(g, 0.34, 1.3, 0.07, matte(0xfbf8ef), 0, 0, 0, 0.1); line(g, [0, -0.42, 0.07], [0, 0.52, 0.07], flatMat(0xbdd8e4), 0.04); line(g, [0, -0.42, 0.085], [0, 0.18, 0.085], flatMat(0xd2332b), 0.026); ball(g, 0, -0.46, 0.07, 0.085, 0.085, 0.085, paint(0xd2332b)); for (let i = 0; i < 11; i++) line(g, [0.06, -0.3 + i * 0.075, 0.05], [i % 5 ? 0.11 : 0.15, -0.3 + i * 0.075, 0.05], flatMat(0x3a3226), 0.007); return g; }
export function flashlight(p, tip, dir, s = 1, body = 0x2f6b4a) { const g = grp(p, ...tip), d = V(...dir).normalize(); g.quaternion.setFromUnitVectors(V(0, -1, 0), d); const h = grp(g); h.scale.setScalar(s); lathe(h, [[0, 0.02], [0.27, 0.02], [0.3, 0.06], [0.3, 0.22], [0.17, 0.42], [0.17, 1.35], [0.19, 1.37], [0.19, 1.5], [0, 1.52]], paint(body), 0, 0, 0); cyl(h, 0.25, 0.25, 0.03, flatMat(0xfff3b0), 0, 0.01, 0); torus(h, 0.285, 0.035, metal(0xc9ced6), 0, 0.05, 0).rotation.x = PI / 2; box(h, 0.07, 0.22, 0.1, matte(0xd8cfc0), 0.18, 0.75, 0, 0.02); return noShadow(g); }
// 두 원(또는 다각형) 단면 사이를 잇는 빛기둥
export function beam(p, a, b, color = 0xffd84d, opacity = 0.3) { const n = a.length, v = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n; v.push(...a[i], ...b[i], ...b[j], ...a[i], ...b[j], ...a[j]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return noShadow(mesh(p, g, flatMat(color, { transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false }))); }
export function poly(p, pts, color, o = {}) { const v = []; for (let i = 1; i < pts.length - 1; i++) v.push(...pts[0], ...pts[i], ...pts[i + 1]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return noShadow(mesh(p, g, flatMat(color, { side: THREE.DoubleSide, ...o }))); }
