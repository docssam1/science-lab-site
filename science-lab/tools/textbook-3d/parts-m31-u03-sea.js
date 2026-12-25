// 중3-1 3단원: 원근 카메라로 그리는 바다 풍경(고무 오리, 컨테이너선, 오징어잡이 배).
import { THREE } from './rig.js';
import { NOISE, seaMat } from './parts-m31-u03-open.js';
import * as P from './parts.js';
import { duck } from './parts-m31-u03.js';
import { boatHull } from './parts-m31-u03-misc.js';
import { cargo } from './parts-m12-u01.js';
const { grp, box, cyl, lathe, tube, line, mesh, paint, matte, metal, torus } = P;
const { sin, cos, PI, max, min, pow, sqrt, abs, hypot } = Math;
const rnd = n => { const x = sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// 물결 높이(반복이 보이지 않게 서로 나누어떨어지지 않는 파장 여럿)
const WAVES = [[0.82, 0.57, 0.52, 0.0], [-0.35, 0.94, 0.83, 1.7], [0.97, -0.24, 1.31, 4.1], [0.2, 0.98, 2.03, 2.6], [-0.77, 0.64, 2.87, 5.2]];
export const swell = (x, z, A) => WAVES.reduce((s, [dx, dz, k, ph], i) => s + A * [1, 0.7, 0.42, 0.24, 0.15][i] * sin((x * dx + z * dz) * k + ph + 1.3 * sin((x * dz - z * dx) * k * 0.37 + i)), 0);
const SWELL_GLSL = `float swellA; float swell(vec2 q){ float s = 0.; ${WAVES.map(([dx, dz, k, ph], i) => `s += ${[1, 0.7, 0.42, 0.24, 0.15][i].toFixed(2)} * sin(dot(q, vec2(${dx.toFixed(3)}, ${dz.toFixed(3)})) * ${k.toFixed(3)} + ${ph.toFixed(2)} + 1.3 * sin(dot(q, vec2(${dz.toFixed(3)}, ${(-dx).toFixed(3)})) * ${(k * 0.37).toFixed(4)} + ${i}.));`).join(' ')} return s; }`;

function seaGrid() {
  const nx = 420, nz = 520, pos = [], ix = [];
  for (let j = 0; j <= nz; j++) { const v = j / nz, z = 4 - 1600 * pow(v, 3.2) - 30 * v; for (let i = 0; i <= nx; i++) { const u = i / nx * 2 - 1; pos.push((u * 0.35 + 0.65 * u * u * u) * 1200 * (0.04 + v), 0, z); } }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); return g;
}
const SKY = `precision highp float; varying vec3 d; uniform float grey; ${NOISE} void main(){ vec3 c = sky(normalize(d)); c = mix(c, vec3(dot(c, vec3(.3, .5, .2))) * vec3(.78, .84, .92), grey); gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`;

export function seascape(W, Hh, { camY = 2.6, hz = 0.36, fov = 40, A = 0.13, grey = 0, refl = 0.7, k = 1.5, build }) {
  const BW = W * k | 0, BH = Hh * k | 0;
  const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true }); R.outputColorSpace = THREE.SRGBColorSpace; R.setSize(BW, BH, false);
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(fov, W / Hh, 0.3, 5000);
  cam.position.set(0, camY, 0); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[9] = -(1 - 2 * hz); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true);
  const sun = new THREE.DirectionalLight(0xfff0da, 2.5 * (1 - grey * 0.45)); sun.position.set(-4.5, 7, 6); scene.add(sun);
  scene.add(new THREE.HemisphereLight(0xd6e9ff, 0x3f7180, 1.35));
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthWrite: false, depthTest: false, uniforms: { ip: { value: cam.projectionMatrixInverse }, grey: { value: grey } }, vertexShader: 'varying vec3 d; uniform mat4 ip; void main(){ vec4 q = ip * vec4(position.xy, 1., 1.); d = q.xyz / q.w; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: SKY }));
  sky.frustumCulled = false; sky.renderOrder = -10;
  const land = new THREE.Group(); scene.add(land);
  const world = build(land, scene, A) || {};
  const rt = new THREE.WebGLRenderTarget(BW >> 1, BH >> 1, { type: THREE.HalfFloatType });
  land.scale.y = -1; land.updateMatrixWorld(true); R.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, -1, 0), 0)]; R.setClearColor(0, 0); R.setRenderTarget(rt); R.clear(); R.render(scene, cam); R.setRenderTarget(null); R.clippingPlanes = []; land.scale.y = 1; land.updateMatrixWorld(true);
  const m = seaMat(rt.texture, BW, BH);
  m.vertexShader = `${SWELL_GLSL}\nuniform float amp;\n` + m.vertexShader.replace('p = w.xyz;', 'w.y += amp * swell(w.xz); p = w.xyz;').replace('gl_Position = projectionMatrix * viewMatrix * w;', 'gl_Position = projectionMatrix * viewMatrix * w;');
  m.fragmentShader = m.fragmentShader.replace('void main(){', `${SWELL_GLSL}\nuniform float amp; uniform float grey;\nvoid main(){`)
    .replace('vec3 R = reflect(-V, N);', 'float s0 = swell(p.xz); N = normalize(N + vec3(-(swell(p.xz + vec2(.05, 0.)) - s0) / .05 * amp, 0., -(swell(p.xz + vec2(0., .05)) - s0) / .05 * amp)); vec3 R = reflect(-V, N);')
    .replace('mix(sky(R), m.rgb, m.a)', 'mix(sky(R), m.rgb, m.a * ' + refl.toFixed(2) + ')')
    .replace('gl_FragColor = vec4(col, 1.);', 'col = mix(col, vec3(dot(col, vec3(.3, .5, .2))) * vec3(.62, .80, .92), grey); gl_FragColor = vec4(col, 1.);');
  m.uniforms.amp = { value: A }; m.uniforms.grey = { value: grey }; m.side = THREE.DoubleSide;
  const sea = new THREE.Mesh(seaGrid(), m); sea.frustumCulled = false; scene.add(sea); scene.add(sky);
  R.clear(); R.render(scene, cam);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh; const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(R.domElement, 0, 0, W, Hh);
  const at = Object.fromEntries(Object.entries(world).map(([key, v]) => { const q = new THREE.Vector3(...v).project(cam); return [key, [(q.x + 1) / 2, (1 - q.y) / 2]]; }));
  at.horizon = [0.5, hz];
  R.dispose(); R.forceContextLoss();
  return { cv, at };
}

// 물 위에 뜬 오리: 물결 높이와 기울기를 따른다. 흰 물거품 고리도 두른다.
export function floatDuck(p, x, z, s, ry, A, i = 0) {
  const y = A * swell(x, z, 1), dx = A * (swell(x + 0.2, z, 1) - swell(x - 0.2, z, 1)) / 0.4, dz = A * (swell(x, z + 0.2, 1) - swell(x, z - 0.2, 1)) / 0.4;
  const g = grp(p, x, y - 0.13 * s, z); g.rotation.set(Math.atan(dz) * 0.7, 0, -Math.atan(dx) * 0.7);
  duck(g, 0, 0, 0, s, { ry });
  const foam = new THREE.MeshBasicMaterial({ color: 0xf4fbff, transparent: true, opacity: 0.8 });
  for (let k = 0; k < 90; k++) { const a = rnd(i * 97 + k) * 2 * PI, r = 0.92 + 0.38 * pow(rnd(i * 31 + k + 5), 1.6), xx = x + cos(a) * r * s * 0.9, zz = z + sin(a) * r * s * 0.68; const b = new THREE.Mesh(new THREE.SphereGeometry(1, 6, 4), foam); b.position.set(xx, A * swell(xx, zz, 1) + 0.012, zz); b.scale.set(s * (0.014 + 0.03 * rnd(k + 9)), s * 0.008, s * (0.012 + 0.02 * rnd(k + 2))); p.add(b); }
}
// 컨테이너 한 개(골이 진 옆면, 모서리 쇠, 문짝 봉)
export function container(p, x, y, z, color, { rot = [0, 0, 0], s = 1 } = {}) {
  const g = grp(p, x, y, z); g.rotation.set(...rot); g.scale.setScalar(s);
  const m = paint(color, { roughness: 0.55, clearcoat: 0.2 });
  box(g, 1.2, 0.5, 0.5, m, 0, 0, 0, 0.015);
  for (let i = 0; i < 15; i++) for (const k of [-1, 1]) box(g, 0.035, 0.42, 0.025, m, -0.52 + i * 0.075, 0, k * 0.255, 0.006);
  for (const a of [-0.59, 0.59]) for (const b of [-0.24, 0.24]) for (const c of [-0.24, 0.24]) box(g, 0.05, 0.05, 0.05, matte(0x2b3038), a, b, c, 0.008);
  for (const c of [-0.13, -0.04, 0.04, 0.13]) line(g, [0.615, -0.22, c], [0.615, 0.22, c], metal(0xd6dbe0), 0.008);
  return g;
}
// 오징어잡이 배
export function squidBoat(p, x, y, z, s = 1, ry = 0) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = ry;
  boatHull(g, { bands: [[-0.3, 0.2, 0xa83b30], [0.2, 0.3, 0xf1ede2], [0.3, 0.72, 0x2b5d8c], [0.72, 0.8, 0xf1ede2]] });
  box(g, 4.3, 0.06, 1.4, matte(0xb99a70), -0.35, 0.66, 0, 0.02);
  const h = grp(g, -1.55, 0.68, 0); box(h, 1.15, 0.75, 1.05, paint(0xf4f0e6), 0, 0.38, 0, 0.09); box(h, 1.28, 0.1, 1.18, paint(0x2b5d8c), 0.02, 0.8, 0, 0.03);
  for (let i = 0; i < 4; i++) box(h, 0.22, 0.26, 0.02, paint(0x35566e, { roughness: 0.1 }), -0.4 + i * 0.27, 0.48, 0.53, 0.008);
  box(h, 0.02, 0.26, 0.8, paint(0x35566e, { roughness: 0.1 }), 0.58, 0.48, 0, 0.008);
  const m = metal(0xaab2bc);
  for (const xx of [-0.7, 2.2]) cyl(g, 0.035, 0.05, xx < 0 ? 2.1 : 1.9, m, xx, xx < 0 ? 1.7 : 1.62, 0, 12);
  for (const k of [-1, 1]) {
    line(g, [-0.7, 2.35, 0.32 * k], [2.2, 2.35, 0.32 * k], m, 0.018); line(g, [-0.7, 2.35, 0.32 * k], [-0.7, 2.35, 0], m, 0.018); line(g, [2.2, 2.35, 0.32 * k], [2.2, 2.35, 0], m, 0.018);
    for (let i = 0; i < 10; i++) { const xx = -0.55 + i * 0.29; line(g, [xx, 2.35, 0.32 * k], [xx, 2.24, 0.32 * k], m, 0.008); cyl(g, 0.045, 0.045, 0.05, matte(0x3a3f47), xx, 2.22, 0.32 * k, 12); mesh(g, new THREE.SphereGeometry(0.11, 24, 16), new THREE.MeshStandardMaterial({ color: 0xfffbe8, emissive: 0xfff0b0, emissiveIntensity: 0.75, roughness: 0.1 }), xx, 2.1, 0.32 * k); }
    for (let i = 0; i < 15; i++) line(g, [-2.3 + i * 0.3, 0.8, 0.8 * k * (i > 12 ? 0.6 : 1)], [-2.3 + i * 0.3, 1.02, 0.8 * k * (i > 12 ? 0.6 : 1)], m, 0.012);
    line(g, [-2.3, 1.02, 0.8 * k], [1.3, 1.02, 0.8 * k], m, 0.016); line(g, [1.3, 1.02, 0.8 * k], [1.9, 1.02, 0.48 * k], m, 0.016);
    // 낚싯줄 감는 틀
    for (const xx of [0.0, 0.75, 1.5]) { const d = grp(g, xx, 1.02, 0.78 * k); torus(d, 0.14, 0.018, matte(0x2f8a68), 0, 0.1, 0); line(d, [-0.14, 0.1, 0], [0.14, 0.1, 0], m, 0.01); line(d, [0, -0.04, 0], [0, 0.24, 0], m, 0.01); box(d, 0.1, 0.12, 0.1, matte(0x3a3f47), 0, -0.08, -0.04 * k, 0.02); }
  }
  line(g, [2.2, 2.55, 0], [2.95, 0.95, 0], matte(0x3a3f47), 0.008); line(g, [-0.7, 2.75, 0], [2.2, 2.55, 0], matte(0x3a3f47), 0.008);
  const flag = mesh(g, new THREE.PlaneGeometry(0.45, 0.26, 8, 1), paint(0xd2463a, { side: THREE.DoubleSide }), -0.48, 2.65, 0); const a = flag.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, 0.05 * sin(a.getX(i) * 16));
  for (const k of [-1, 1]) for (const xx of [-1.9, -0.3, 1.1]) torus(g, 0.13, 0.05, matte(0x23262b), xx, 0.45, 0.89 * k);
  return g;
}

export function duckSea(W = 1680, Hh = 1240) {
  return seascape(W, Hh, { camY: 3.3, hz: 0.27, fov: 36, A: 0.17, build: (land, scene, A) => {
    const list = [[-0.9, -8.6, 1.15, -0.55], [2.5, -11.2, 0.95, PI + 0.5], [-3.9, -13.4, 0.92, 0.25], [1.0, -16.5, 0.9, -1.0], [-1.9, -21, 0.9, PI - 0.3], [5.6, -19, 0.9, -0.2], [-7.4, -25, 0.9, -0.8], [3.4, -29, 0.9, 0.7], [-2.8, -37, 0.9, -0.3], [9.5, -34, 0.9, PI], [2.1, -6.6, 0.55, -1.25]];
    list.forEach(([x, z, s, ry], i) => floatDuck(land, x, z, s, ry, A, i));
    const ship = grp(land, 33, -0.2, -190); ship.scale.setScalar(5.2); ship.rotation.y = 0.18; cargo(ship, 0, 0, 0, { load: 3 });
    return { duck: [-0.9, 0.9, -8.6], duck2: [2.5, 0.8, -11.2], duckFar: [-2.8, 0.6, -37], ship: [33, 9, -190], water: [-5.5, 0, -9] };
  } });
}
export function spillSea(W = 1680, Hh = 1200) {
  return seascape(W, Hh, { camY: 4.6, hz: 0.25, fov: 40, A: 0.42, grey: 0.6, refl: 0.3, build: (land, scene, A) => {
    const ship = grp(land, -5.5, -1.15, -25); ship.scale.setScalar(2.35); ship.rotation.set(0.2, -0.32, -0.07); cargo(ship, 0, 0, 0, { load: 2 });
    const cols = [0x2f7a56, 0xd9a441, 0x3f6f9f, 0xc8603a, 0x8c4a63];
    [[3.0, 3.3, -23.5, [0.4, 0.5, -0.8], 0], [4.6, 1.5, -22, [0.9, -0.3, -1.25], 3], [5.4, 0.15, -18.5, [0.15, 0.7, 0.25], 1], [2.2, 0.05, -19.5, [-0.2, -0.4, -0.1], 2], [8.3, -0.05, -24, [0.3, 1.4, 0.15], 4]].forEach(([x, y, z, rot, c]) => container(land, x, y, z, cols[c], { rot, s: 1.9 }));
    // 터진 컨테이너에서 쏟아진 오리
    for (let i = 0; i < 70; i++) { const t = pow(rnd(i + 3), 0.8), x = 5.6 - 7.5 * t + (rnd(i + 4) - 0.5) * (2 + 5 * t), z = -18 + 11.5 * t + (rnd(i + 5) - 0.5) * 2.6; floatDuck(land, x, z, 0.34, rnd(i + 6) * 6.3, A, i); }
    return { ship: [-5.5, 4, -25], fallen: [4.6, 1.5, -22], ducks: [1.0, 0.4, -12], water: [-6, 0, -10] };
  } });
}
export function squidSea(W = 1680, Hh = 1160) {
  return seascape(W, Hh, { camY: 3.4, hz: 0.33, fov: 36, A: 0.12, build: land => {
    squidBoat(land, 0.3, 0.05, -15, 1.25, -0.28);
    squidBoat(land, -12.5, 0, -44, 1.2, 0.2);
    squidBoat(land, 19, 0, -75, 1.2, PI - 0.15);
    return { boat: [0.3, 1.5, -15], lamps: [0.8, 2.7, -15], farBoat: [-12.5, 2, -44], water: [-4, 0, -9] };
  } });
}
