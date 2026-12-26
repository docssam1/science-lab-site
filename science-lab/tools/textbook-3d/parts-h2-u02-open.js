// 고1 통합과학2 2단원 여는 그림: 바닷가 마을. 원근 카메라로 따로 그려 한 장으로 붙인다.
import { THREE } from './rig.js';
import { NOISE, toLin, seaMat, pine } from './parts-m31-u03-open.js';
import { blob, cap, ell, join, chain } from './parts-s51-u04.js';

const { sin, cos, PI, abs, min, max, floor, sqrt, hypot, pow, exp, atan2 } = Math;
const V = a => new THREE.Vector3(...a), C = c => new THREE.Color(c);
const cl = v => v < 0 ? 0 : v > 1 ? 1 : v, mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const rnd = n => { const x = sin(n * 127.1 + 311.7) * 43758.5453; return x - floor(x); };
const h2 = (x, z) => { let n = (x * 374761393 + z * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
const vn = (x, z) => { const a = floor(x), b = floor(z); let u = x - a, v = z - b; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return mix(mix(h2(a, b), h2(a + 1, b), u), mix(h2(a, b + 1), h2(a + 1, b + 1), u), v); };
const fb = (x, z, o = 4) => { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { s += a * vn(x, z); t += a; a *= 0.52; x = x * 2.03 + 5.3; z = z * 2.03 + 9.1; } return s / t; };
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o });
const put = (p, geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; p.add(m); return m; };

const hillR = (x, z) => {
  const a = exp(-(((x - 17) / 10) ** 2 + ((z + 33) / 13) ** 2)) * 5.4;
  const b = exp(-(((x - 12) / 6.5) ** 2 + ((z + 17) / 9) ** 2)) * 1.9;
  const c = exp(-(((x - 24) / 12) ** 2 + ((z + 60) / 14) ** 2)) * 5.0;
  return a + b + c;
};
const terrace = (x, z) => { const d = hypot((x + 3.5) / 9.6, (z + 27.5) / 6.2) + 0.12 * (fb(x * 0.4, z * 0.4, 3) - 0.5); return ss(1.08, 0.86, d); };
const channel = (x, z) => { const u = x + 2.2 * sin(z * 0.23) + 1.3 * sin(z * 0.61 + 1.3), a = abs(u + 1.2), w = 0.55 + 0.8 * ss(-24, -14, -z); const v = x - 7 + 1.6 * sin(z * 0.37 + 2) + 0.35 * z; return max(ss(w, w * 0.25, a), 0.8 * ss(0.5, 0.1, abs(v))); };
export function height(x, z) {
  const hill = hillR(x, z), t = terrace(x, z);
  const rough = (fb(x * 0.55, z * 0.55, 4) - 0.5) * 0.9;
  let flat = 0.07 + (fb(x * 0.3 + 3, z * 0.42, 3) - 0.5) * 0.55 + (fb(x * 1.4, z * 2.2, 2) - 0.5) * 0.07;
  flat -= channel(x, z) * 0.42;
  const sea = ss(-30, -37, z + 2.4 * (fb(x * 0.18, 2, 3) - 0.5)) * ss(9, 3, x);
  const far = ss(-48, -58, z) * ss(12, 16, x);
  let h = flat * (1 - sea) - 1.2 * sea;
  h = mix(h, 1.0 + 0.12 * rough, t);
  h = mix(h, max(h, hill * (1 + 0.24 * rough) - 0.1 + 0.18 * rough), ss(0.08, 0.75, hill));
  if (z < -48 && x < 16) h = mix(h, -1.2, ss(-48, -55, z) * (1 - far));
  return h;
}

function terrain(scene) {
  const g = new THREE.PlaneGeometry(1, 1, 1300, 900); const a = g.attributes.position, col = new Float32Array(a.count * 3), c = new THREE.Color();
  for (let i = 0; i < a.count; i++) { const x = 6 + 90 * a.getX(i), t = 0.5 + a.getY(i), z = -7 - 75 * pow(t, 1.55); a.setXYZ(i, x, height(x, z), z); }
  g.computeVertexNormals();
  const nr = g.attributes.normal;
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i), y = a.getY(i), z = a.getZ(i), steep = 1 - nr.getY(i), hill = hillR(x, z), t = terrace(x, z);
    const n1 = fb(x * 0.7, z * 0.7, 4), n2 = fb(x * 3.1, z * 3.1, 3);
    c.set(0x8d7458).lerp(C(0x6c5844), ss(0.25, -0.05, y)).lerp(C(0xa89070), ss(0.14, 0.34, y));
    c.multiplyScalar(0.86 + 0.3 * n2 + 0.11 * sin(z * 9 + 5 * fb(x * 0.6, z * 0.5, 2)) * ss(0.45, 0.62, fb(x * 0.35 + 4, z * 0.35, 2)));
    c.lerp(C(0x574636), ss(0.075, 0.0, y) * 0.55);
    const green = max(ss(0.45, 0.95, hill), ss(0.35, 0.6, t));
    if (green > 0) { const gc = C(0x6f9a3c).lerp(C(0x4f7c2c), ss(0.35, 0.65, n1)).lerp(C(0x9cb54c), ss(0.55, 0.78, fb(x * 0.33 + 7, z * 0.33, 3))); gc.multiplyScalar(0.82 + 0.36 * n2); c.lerp(gc, green); }
    c.lerp(C(0x8c8176).multiplyScalar(0.8 + 0.4 * n2), ss(0.22, 0.45, steep) * ss(0.5, 1.2, y));
    c.lerp(C(0xd8c59a), ss(0.1, 0.28, y) * ss(0.62, 0.4, y) * max(t, ss(0.2, 0.5, hill)) * 0.8);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  put(scene, g, std(0xffffff, { vertexColors: true, roughness: 0.78 }), 0, 0, 0);
}

function calmMat() {
  return new THREE.ShaderMaterial({ transparent: true,
    fragmentShader: `precision highp float; varying vec3 p; ${NOISE}
      void main(){ vec3 V = normalize(cameraPosition - p);
        vec3 n = normalize(vec3((nz(vec3(p.x * 2.2, p.z * 4.5, 1.)) - .5) * .07, 1., (nz(vec3(p.x * 2.0, p.z * 5.5, 7.)) - .5) * .09));
        vec3 R = reflect(-V, n); R.y = abs(R.y);
        float F = .03 + .97 * pow(1. - max(dot(n, V), 0.), 4.);
        vec3 col = mix(vec3(.09, .12, .11), sky(R), clamp(F * 1.5 + .22, 0., .92));
        gl_FragColor = vec4(col, .96);
        #include <colorspace_fragment>
      }`,
    vertexShader: 'varying vec3 p; void main(){ vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }' });
}

function bladeGeo(L) {
  const n = 28, pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, chord = L * (0.028 + 0.075 * ss(0, 0.2, t) * (1 - 0.86 * pow(ss(0.2, 1, t), 0.9))), th = chord * 0.18, tw = 0.45 * (1 - t);
    const ring = [[-0.3, 0], [0, 0.5], [0.45, 0.25], [0.7, 0], [0.45, -0.12], [0, -0.3]];
    for (const [u, w] of ring) { const x = u * chord, z = w * th; pos.push(x * cos(tw) - z * sin(tw), t * L, x * sin(tw) + z * cos(tw)); }
  }
  for (let i = 0; i < n; i++) for (let k = 0; k < 6; k++) { const a = i * 6 + k, b = i * 6 + (k + 1) % 6; idx.push(a, a + 6, b, b, a + 6, b + 6); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export function turbine(scene, x, z, h, L, spin, yaw = -0.25) {
  const y = height(x, z), g = new THREE.Group(); g.position.set(x, y - 0.1, z); scene.add(g);
  const white = std(0xf4f5f3, { roughness: 0.38 }), grey = std(0xc4c9cc, { roughness: 0.4 });
  put(g, new THREE.CylinderGeometry(L * 0.085, L * 0.1, 0.22, 32), std(0xb9b4aa), 0, 0.1, 0);
  put(g, new THREE.LatheGeometry([[L * 0.062, 0], [L * 0.056, h * 0.18], [L * 0.046, h * 0.45], [L * 0.036, h * 0.72], [L * 0.028, h], [0, h]].map(q => new THREE.Vector2(...q)), 40), white, 0, 0.15, 0);
  for (const k of [0.34, 0.67]) put(g, new THREE.TorusGeometry(L * (0.058 - 0.032 * k), 0.015, 8, 40), grey, 0, h * k, 0).rotation.x = PI / 2;
  const top = new THREE.Group(); top.position.set(0, h + 0.18, 0); top.rotation.y = yaw; g.add(top);
  const nac = new THREE.CapsuleGeometry(L * 0.05, L * 0.14, 8, 24); nac.rotateX(PI / 2); put(top, nac, white, 0, 0, -L * 0.02).scale.set(1, 0.92, 1);
  const hub = new THREE.SphereGeometry(L * 0.043, 28, 18, 0, PI * 2, 0, PI / 2); hub.rotateX(PI / 2); put(top, hub, white, 0, 0, L * 0.13).scale.set(1, 1, 1.7);
  const bg = bladeGeo(L);
  for (let i = 0; i < 3; i++) { const b = put(top, bg, white, 0, 0, L * 0.14); b.rotation.z = spin + i * PI * 2 / 3; }
  put(g, new THREE.BoxGeometry(L * 0.04, L * 0.09, 0.02), std(0x6d747a), 0, L * 0.06, L * 0.064);
  return [x, y + h, z];
}

function panelTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#e8eaec'; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
    const x = 6 + i * 126, y = 6 + j * 123, w = 122, h = 120;
    const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, '#21468c'); gr.addColorStop(0.5, '#173064'); gr.addColorStop(1, '#2a549e'); g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.strokeStyle = 'rgba(190,210,240,.55)'; g.lineWidth = 1.5; for (let k = 1; k < 6; k++) { g.beginPath(); g.moveTo(x + k * w / 6, y); g.lineTo(x + k * w / 6, y + h); g.stroke(); } for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x, y + k * h / 4); g.lineTo(x + w, y + k * h / 4); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function tileTex(base) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, 512, 256);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 28; i++) { const x = i * 19 + (j % 2) * 9, y = j * 22; g.fillStyle = `rgba(${rnd(i + j * 31) > 0.5 ? '255,255,255' : '0,0,0'},${0.05 + 0.12 * rnd(i * 7 + j)})`; g.fillRect(x, y, 17, 19); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x, y + 19, 19, 3); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
let PANEL = null;
export function home(scene, x, z, s, { turn = 0, wall = 0xf4efe2, roof = '#b4553a', panels = true, wide = 2.6 } = {}) {
  const g = new THREE.Group(); g.position.set(x, height(x, z) - 0.05, z); g.scale.setScalar(s); g.rotation.y = turn; scene.add(g);
  const W = wide, D = 1.9, H = 1.25, R = 0.95, wm = std(wall, { roughness: 0.9 }), white = std(0xfbfaf6, { roughness: 0.6 }), glassm = std(0x2e4658, { roughness: 0.15, metalness: 0.35 }), stone = std(0x9d958a, { roughness: 0.95 });
  put(g, new THREE.BoxGeometry(W + 0.12, 0.2, D + 0.12), stone, 0, 0.1, 0);
  put(g, new THREE.BoxGeometry(W, H, D), wm, 0, 0.2 + H / 2, 0);
  const tri = new THREE.Shape(); tri.moveTo(-D / 2, 0); tri.lineTo(D / 2, 0); tri.lineTo(0, R); tri.closePath();
  const gable = new THREE.ExtrudeGeometry(tri, { depth: W - 0.02, bevelEnabled: false }); gable.rotateY(PI / 2); put(g, gable, wm, -W / 2 + 0.01, 0.2 + H, 0);
  const slope = hypot(D / 2 + 0.22, R + 0.05), ang = atan2(R, D / 2), rm = std(0xffffff, { map: tileTex(roof), roughness: 0.7 });
  for (const k of [-1, 1]) {
    const r = new THREE.Group(); r.position.set(0, 0.2 + H + R / 2 + 0.02, k * (D / 4 + 0.03)); r.rotation.x = k * ang; g.add(r);
    put(r, new THREE.BoxGeometry(W + 0.34, 0.09, slope), rm, 0, 0.03, k * 0.02);
    if (k > 0 && panels) { const pm = std(0xffffff, { map: PANEL || (PANEL = panelTex()), roughness: 0.18, metalness: 0.35 }); put(r, new THREE.BoxGeometry(W * 0.86, 0.05, slope * 0.66), pm, 0, 0.11, -0.02); put(r, new THREE.BoxGeometry(W * 0.87, 0.03, slope * 0.67), std(0xb8bec4, { metalness: 0.6, roughness: 0.4 }), 0, 0.085, -0.02); }
  }
  put(g, new THREE.CylinderGeometry(0.07, 0.07, W + 0.4, 12), std(0x5b4a44), 0, 0.2 + H + R + 0.09, 0).rotation.z = PI / 2;
  put(g, new THREE.BoxGeometry(0.24, 0.6, 0.24), std(0xc9b8a4), W * 0.3, 0.2 + H + R - 0.02, -D * 0.2);
  put(g, new THREE.BoxGeometry(0.3, 0.07, 0.3), stone, W * 0.3, 0.2 + H + R + 0.3, -D * 0.2);
  const win = (wx, wy, w, h) => { put(g, new THREE.BoxGeometry(w + 0.1, h + 0.1, 0.06), white, wx, wy, D / 2); put(g, new THREE.BoxGeometry(w, h, 0.04), glassm, wx, wy, D / 2 + 0.03, false); put(g, new THREE.BoxGeometry(0.035, h, 0.02), white, wx, wy, D / 2 + 0.06, false); put(g, new THREE.BoxGeometry(w + 0.16, 0.05, 0.1), white, wx, wy - h / 2 - 0.07, D / 2 + 0.04); };
  win(-W * 0.3, 0.98, 0.55, 0.45); win(W * 0.3, 0.98, 0.55, 0.45);
  put(g, new THREE.BoxGeometry(0.46, 0.86, 0.06), std(0x7a4a2c), 0, 0.63, D / 2); put(g, new THREE.SphereGeometry(0.035, 10, 8), std(0xd9b25a, { metalness: 0.8, roughness: 0.3 }), 0.14, 0.62, D / 2 + 0.06);
  for (const k of [-1, 1]) { put(g, new THREE.BoxGeometry(0.06, 0.55, 0.5), white, k * W / 2, 1.0, 0); put(g, new THREE.BoxGeometry(0.03, 0.45, 0.4), glassm, k * (W / 2 + 0.025), 1.0, 0, false); }
  return [x, height(x, z) + (0.2 + H + R * 0.6) * s, z + D * 0.4 * s];
}

function broadleaf(scene, x, z, s, sd) {
  const g = new THREE.Group(); g.position.set(x, height(x, z) - 0.1, z); g.scale.setScalar(s); scene.add(g);
  put(g, new THREE.CylinderGeometry(0.09, 0.14, 1.0, 10), std(0x6a4a32), 0, 0.5, 0);
  const geo = new THREE.CircleGeometry(0.11, 7); geo.scale(1, 0.62, 1);
  const clumps = [[0, 1.75, 0, 0.62], [-0.5, 1.35, 0.1, 0.45], [0.52, 1.4, 0.05, 0.47], [0.12, 1.3, 0.45, 0.42], [-0.15, 1.45, -0.45, 0.45]];
  const n = 520, im = new THREE.InstancedMesh(geo, std(0xffffff, { side: THREE.DoubleSide, roughness: 0.75 }), clumps.length * n), o = new THREE.Object3D(), c = new THREE.Color(); let k = 0;
  clumps.forEach(([a, b, cc, r], q) => { for (let i = 0; i < n; i++) { const m = sd * 97 + q * 1009 + i, u = rnd(m) * 2 - 1, th = rnd(m + 1) * 2 * PI, rr = pow(rnd(m + 2), 0.3) * r, sq = sqrt(1 - u * u); o.position.set(a + rr * sq * cos(th), b + rr * u * 0.8, cc + rr * sq * sin(th)); o.rotation.set(rnd(m + 3) * 2.4 - 1.2, rnd(m + 4) * 6.3, rnd(m + 5) * 2.4 - 1.2); o.scale.setScalar(0.7 + 0.6 * rnd(m + 6)); o.updateMatrix(); im.setMatrixAt(k, o.matrix); c.set([0x4f7f30, 0x66983a, 0x3f6c28, 0x7ea946][floor(rnd(m + 7) * 4)]).multiplyScalar(0.8 + 0.4 * ss(-0.6, 1, u)); im.setColorAt(k++, c); } });
  im.castShadow = true; im.receiveShadow = true; g.add(im);
}

const BIRD = {};
function birdModel(kind, bend) {
  const key = kind + bend; if (BIRD[key]) return BIRD[key];
  const g = new THREE.Group(), E = kind === 'egret', ly = E ? 0.66 : 0.42;
  const head = bend ? (E ? [0.62, ly + 0.02] : [0.46, ly - 0.07]) : (E ? [0.36, ly + 0.8] : [0.33, ly + 0.43]);
  const neck = bend ? (E ? [[0.2, ly + 0.18, 0, 0.09], [0.38, ly + 0.28, 0, 0.042], [0.54, ly + 0.2, 0, 0.038], [head[0], head[1], 0, 0.045]] : [[0.19, ly + 0.14, 0, 0.1], [0.33, ly + 0.08, 0, 0.058], [head[0], head[1], 0, 0.052]])
    : (E ? [[0.19, ly + 0.2, 0, 0.09], [0.33, ly + 0.36, 0, 0.042], [0.22, ly + 0.52, 0, 0.037], [0.27, ly + 0.7, 0, 0.039], [head[0], head[1], 0, 0.045]] : [[0.18, ly + 0.17, 0, 0.11], [0.27, ly + 0.3, 0, 0.062], [head[0], head[1], 0, 0.056]]);
  const body = join(0.09, ell([0, ly + 0.13, 0], [0.27, E ? 0.13 : 0.155, E ? 0.11 : 0.145]), ell([0.1, ly + 0.12, 0], [0.15, E ? 0.12 : 0.14, E ? 0.1 : 0.125]), cap([-0.18, ly + 0.14, 0], [E ? -0.42 : -0.46, ly + (E ? 0.07 : 0.17), 0], 0.08, 0.014));
  const f = join(0.05, body, chain(neck, 0.04), ell([head[0], head[1], 0], E ? [0.075, 0.055, 0.05] : [0.092, 0.075, 0.068]));
  const col = (x, y, z) => { const n = fb(x * 30 + z * 17, y * 30, 3); if (E) return C(0xfdfcf7).multiplyScalar(0.94 + 0.1 * n); const top = ss(ly + 0.07, ly + 0.17, y + 0.05 * (n - 0.5)); return C(0xeee6d6).lerp(C(0x8a6e54).multiplyScalar(0.65 + 0.8 * fb(x * 16, z * 16 + y * 9, 2)), top); };
  blob(g, f, [-0.6, ly - 0.2, -0.22], [0.8, ly + 0.95, 0.22], 0.014, std(0xffffff, { vertexColors: true, roughness: 0.75 }), col);
  const dark = std(0x2c2823, { roughness: 0.5 }), legm = std(E ? 0x302e2a : 0x8a5a34), bm = E ? std(0xe0a62c) : dark;
  const tipv = bend ? (E ? [head[0] + 0.13, head[1] - 0.25] : [head[0] + 0.12, head[1] - 0.24]) : [head[0] + (E ? 0.27 : 0.27), head[1] - 0.05];
  const bk = new THREE.ConeGeometry(0.022, 1, 10); bk.translate(0, 0.5, 0); const dx = tipv[0] - head[0], dy = tipv[1] - head[1], L = hypot(dx, dy);
  const beak = put(g, bk, bm, head[0] + dx / L * 0.05, head[1] + dy / L * 0.05, 0); beak.scale.y = L - 0.05; beak.rotation.z = atan2(dy, dx) - PI / 2;
  for (const k of [-1, 1]) {
    put(g, new THREE.SphereGeometry(0.014, 8, 6), dark, head[0] + 0.03, head[1] + 0.018, k * (E ? 0.045 : 0.062), false);
    const fx = k * 0.06 - 0.02;
    const leg = new THREE.CatmullRomCurve3([[0.0, ly + 0.05, 0.07 * k], [-0.05 + fx * 0.5, ly * 0.52, 0.075 * k], [fx, 0.012, 0.085 * k]].map(V), false, 'catmullrom', 0.1);
    put(g, new THREE.TubeGeometry(leg, 10, 0.014, 6), legm);
    for (const d of [-0.55, 0, 0.55]) { const toe = new THREE.TubeGeometry(new THREE.LineCurve3(V([fx, 0.014, 0.085 * k]), V([fx + 0.1 * cos(d), 0.008, 0.085 * k + 0.1 * sin(d)])), 2, 0.009, 5); put(g, toe, legm); }
  }
  return (BIRD[key] = g);
}
function shorebird(scene, x, z, s, sd, kind) {
  const g = birdModel(kind, rnd(sd + 2) > 0.45 ? 1 : 0).clone(); g.position.set(x, max(0, height(x, z)) - 0.01, z); g.scale.setScalar(s);
  g.rotation.y = (rnd(sd) - 0.5) * 1.6 + (rnd(sd + 1) > 0.5 ? PI : 0); scene.add(g);
}

function flyer(scene, x, y, z, s, yaw, flap, mat, tip) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.set(0.85, yaw, 0.12); scene.add(g);
  const body = put(g, new THREE.SphereGeometry(1, 12, 8), mat, 0, 0, 0, false); body.scale.set(0.34, 0.11, 0.12);
  put(g, new THREE.SphereGeometry(0.09, 8, 6), mat, 0.34, 0.03, 0, false);
  for (const k of [-1, 1]) {
    const sh = new THREE.Shape(); sh.moveTo(0.14, 0); sh.quadraticCurveTo(0.2, 0.42, -0.12, 0.98); sh.quadraticCurveTo(-0.08, 0.45, -0.14, 0); sh.closePath();
    const w = put(g, new THREE.ShapeGeometry(sh, 10), mat, 0, 0, 0, false); w.rotation.x = k * (PI / 2 - flap);
    const t = put(g, new THREE.CircleGeometry(0.075, 3), tip, -0.09, 0, 0, false); t.position.set(-0.09, 0.87 * sin(flap), k * 0.87 * cos(flap)); t.rotation.x = -PI / 2; t.scale.set(1.3, 0.7, 1);
  }
}

function grassTufts(scene, list) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.018, 0, 0, 0.018, 0, 0, 0.004, 0.62, 0.02, -0.004, 0.62, 0.02, 0, 1, 0.13], 3)); g.setIndex([0, 1, 2, 0, 2, 3, 3, 2, 4]); g.computeVertexNormals();
  const im = new THREE.InstancedMesh(g, std(0xffffff, { side: THREE.DoubleSide, roughness: 0.85 }), list.length), o = new THREE.Object3D();
  list.forEach((it, i) => { o.position.set(it[0], it[1], it[2]); o.rotation.set((rnd(i + 3) - 0.5) * 0.7, rnd(i + 5) * 6.3, (rnd(i + 7) - 0.5) * 0.7); o.scale.set(1, it[3], 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, C(it[4])); });
  im.receiveShadow = true; scene.add(im);
}

export function coastOpen(W = 1872, Hh = 1604, k = 1.8) {
  const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true }); R.outputColorSpace = THREE.SRGBColorSpace; R.setSize(W * k | 0, Hh * k | 0, false);
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, W / Hh, 0.5, 4000), hz = 0.405;
  cam.position.set(0, 6.4, 0); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[9] = -(1 - 2 * hz); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true);
  scene.fog = new THREE.FogExp2(0xbcd3ea, 0.0062);
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.5); sun.position.set(-18, 30, 4); sun.target.position.set(2, 0, -30); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; const sc = sun.shadow.camera; sc.left = -36; sc.right = 36; sc.top = 36; sc.bottom = -36; sc.near = 1; sc.far = 110; sc.updateProjectionMatrix();
  scene.add(new THREE.HemisphereLight(0xcfe4ff, 0x8a7656, 1.35));
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthWrite: false, depthTest: false, uniforms: { ip: { value: cam.projectionMatrixInverse } },
    vertexShader: 'varying vec3 d; uniform mat4 ip; void main(){ vec4 q = ip * vec4(position.xy, 1., 1.); d = q.xyz / q.w; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `precision highp float; varying vec3 d; ${NOISE} void main(){ gl_FragColor = vec4(sky(normalize(d)), 1.);
      #include <colorspace_fragment>
      }` })); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
  const empty = new THREE.DataTexture(new Uint8Array(4), 1, 1); empty.needsUpdate = true;
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000), seaMat(empty, W * k, Hh * k)); sea.rotation.x = -PI / 2; sea.position.set(0, -0.09, -1531); scene.add(sea);
  const calm = new THREE.Mesh(new THREE.PlaneGeometry(90, 34), calmMat()); calm.rotation.x = -PI / 2; calm.position.set(6, 0, -18); scene.add(calm);
  terrain(scene);

  const t1 = turbine(scene, 13.0, -31, 7.4, 3.9, 0.3, -0.35), t2 = turbine(scene, 9.6, -44, 7.2, 3.6, 1.15, -0.3), t3 = turbine(scene, 19.5, -50, 7.2, 3.5, 0.75, -0.45);
  turbine(scene, 27, -70, 7.2, 3.6, 1.7, -0.4);
  const at = {};
  const h1 = home(scene, -8.2, -26.5, 1.15, { turn: 0.28, roof: '#b4553a' });
  home(scene, -3.9, -25.2, 1.08, { turn: -0.1, roof: '#46688e', wall: 0xfaf6ea });
  const h3 = home(scene, 0.4, -26.8, 1.12, { turn: -0.32, roof: '#5f7a52', wall: 0xf1e4c8 });
  home(scene, -9.8, -30.5, 0.95, { turn: 0.2, roof: '#6b6f78' });
  home(scene, -5.4, -30.2, 0.98, { turn: 0.05, roof: '#a8432f', wall: 0xede6d6 });
  home(scene, -0.8, -30.6, 0.92, { turn: -0.2, roof: '#46688e' });
  home(scene, 3.6, -29.4, 0.86, { turn: -0.45, roof: '#b4553a' });
  [[-11.4, -27.5, 1.0, 3], [-6.2, -27.8, 0.8, 5], [-1.9, -28.6, 0.85, 7], [2.6, -25.6, 0.75, 9], [-12.4, -31.5, 1.1, 11], [1.8, -32, 1.05, 13], [-3, -33, 1.0, 15], [-7.6, -33.2, 1.1, 17], [5.4, -27, 0.7, 19]].forEach(q => broadleaf(scene, ...q));
  const fog = [0.62, 0.74, 0.88];
  [[14.5, -36, 1.35], [17.5, -34, 1.6], [19, -30, 1.3], [16, -27, 0.95], [21, -37, 1.5], [12.5, -38, 1.0], [23, -29, 1.4], [11.2, -22.5, 0.7], [15.5, -22, 0.85], [18, -40, 1.5], [24, -44, 1.6], [20, -58, 1.8], [27, -60, 1.9], [17, -55, 1.6], [13, -15.5, 0.62]].forEach(([x, z, s], i) => pine(scene, x, height(x, z) - 0.05, z, s, i * 2.3 + 1, fog));

  // 마을 앞 돌 축대
  const rocks = N(5, q => { const g = new THREE.IcosahedronGeometry(1, 20), a = g.attributes.position, col = [], v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.55 * (fb(v.x * 1.4 + q * 7, v.y * 1.4 + v.z * 1.1, 3) - 0.5) + 0.16 * (fb(v.x * 5 + v.z * 3, v.y * 5 + q, 2) - 0.5); v.multiplyScalar(k); a.setXYZ(i, v.x, max(v.y, -0.5) * 0.8, v.z); const t = C(0x9a9184).lerp(C(0x6f675c), ss(0.35, 0.65, fb(v.x * 2 + q, v.z * 2 + v.y, 3))).multiplyScalar(0.8 + 0.45 * fb(v.x * 9, v.y * 9 + v.z * 7, 2)); col.push(t.r, t.g, t.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g; });
  const rm = std(0xffffff, { vertexColors: true, roughness: 0.92 });
  for (let i = 0; i < 170; i++) { const a = 0.12 + 2.9 * i / 170, x = -3.5 + 9.0 * cos(a) + (rnd(i) - 0.5) * 0.5, z = -27.5 + 5.75 * sin(a) + (rnd(i + 2) - 0.5) * 0.5; const s = 0.2 + 0.24 * rnd(i + 4); const m = put(scene, rocks[i % 5], rm, x, 0.1 + 0.36 * rnd(i + 6), z); m.scale.set(s * 1.3, s, s); m.rotation.set((rnd(i + 7) - 0.5) * 0.7, rnd(i + 8) * 6, (rnd(i + 9) - 0.5) * 0.7); }
  for (let i = 0; i < 110; i++) { const x = -8 + 20 * rnd(i + 31), z = -13 - 15 * rnd(i + 57); if (terrace(x, z) > 0.1 || channel(x, z) > 0.5 || height(x, z) > 0.3) continue; const s = 0.04 + 0.13 * pow(rnd(i + 3), 3); const m = put(scene, rocks[i % 5], rm, x, max(0, height(x, z)) + s * 0.2, z); m.scale.set(s * 1.4, s * 0.8, s); m.rotation.y = rnd(i) * 6; }
  // 갯벌의 붉은 염생식물
  const weed = [];
  for (let c0 = 0; c0 < 46; c0++) { const cx = -12 + 22 * rnd(c0 + 701), cz = -13 - 11 * rnd(c0 + 702); if (channel(cx, cz) > 0.3 || terrace(cx, cz) > 0.15 || height(cx, cz) > 0.35) continue; if (abs(cx + 1) < 4 && rnd(c0) < 0.6) continue; for (let i = 0; i < 90; i++) { const r = 0.55 * sqrt(rnd(c0 * 91 + i)), a = rnd(c0 * 13 + i) * 6.3, x = cx + r * cos(a) * 1.3, z = cz + r * sin(a) * 0.8; const h = height(x, z); if (h < 0.01) continue; weed.push([x, h - 0.02, z, 0.1 + 0.16 * rnd(i + c0), [0x9a3f3c, 0xb4554a, 0x7e3440, 0x8c5a38][i % 4]]); } }
  grassTufts(scene, weed);

  // 풀
  const tufts = [];
  const green = [0x6f9a38, 0x89ae42, 0x5b862c, 0xa9bb55];
  for (let i = 0; i < 60000; i++) { const x = -14 + 44 * rnd(i * 3 + 1), z = -10 - 42 * pow(rnd(i * 3 + 2), 1.25); const h = height(x, z); if ((hillR(x, z) < 0.6 && terrace(x, z) < 0.75) || h < 0.3) continue; if (terrace(x, z) >= 0.75 && z > -28 && z < -23) continue; tufts.push([x, h - 0.03, z, 0.14 + 0.26 * rnd(i + 11), green[floor(rnd(i + 13) * 4)]]); }
  for (let i = 0; i < 2600; i++) { const cx = [6.6, 8.4, -10.6, 9.8, 7.4][i % 5], cz = [-15, -18.5, -20.5, -14.2, -22.5][i % 5]; const x = cx + (rnd(i + 901) - 0.5) * 1.7, z = cz + (rnd(i + 902) - 0.5) * 1.4; tufts.push([x, max(0, height(x, z)) - 0.02, z, 0.25 + 0.45 * rnd(i + 903), [0xb8a85a, 0x8f9a44, 0xcbb96c][i % 3]]); }
  grassTufts(scene, tufts);
  const petal = [std(0xffffff), std(0xf6cf3c), std(0xe98aa8)];
  for (let i = 0; i < 420; i++) { const x = 7 + 12 * rnd(i + 5), z = -12 - 16 * rnd(i + 9); const h = height(x, z); if (hillR(x, z) < 0.75 || fb(x * 0.6, z * 0.6, 2) < 0.52) continue; put(scene, new THREE.SphereGeometry(0.055, 8, 6), petal[i % 3], x, h + 0.24, z, false); }

  // 갯벌의 새
  [[-6.6, -17.5], [-5.2, -16.4], [-4.3, -18.8], [-7.9, -20.6], [-3.0, -20.4], [-2.2, -17.0], [-5.7, -19.3], [-3.7, -17.4], [1.9, -20.1], [-6.9, -16.1], [0.3, -17.2], [0.9, -19.0], [2.2, -17.6], [3.0, -20.8], [1.4, -15.4], [-5.9, -21.8], [3.9, -16.6], [-8.6, -17.2], [0.2, -21.6], [4.6, -20.2]].forEach(([x, z], i) => shorebird(scene, x, z, 0.74, i * 3.1 + 2, 'sand'));
  [[-3.6, -15.2], [2.9, -14.4], [-6.9, -23.2]].forEach(([x, z], i) => shorebird(scene, x, z, 0.86, i * 5.3 + 7, 'egret'));
  const bm = std(0xe9e7e0, { side: THREE.DoubleSide }), dm = std(0x3d3a36, { side: THREE.DoubleSide }), bm2 = std(0x6d6156, { side: THREE.DoubleSide });
  for (let i = 0; i < 90; i++) { const t = i / 90, x = -12.5 + 15 * t + (rnd(i + 41) - 0.5) * 3.2, y = 4.4 + 2.6 * sin(t * 2.6) + (rnd(i + 43) - 0.5) * 1.5 - 0.6 * t, z = -36 - 6 * sin(t * 3.4) + (rnd(i + 47) - 0.5) * 4; flyer(scene, x, y, z, 0.34 + 0.14 * rnd(i), -0.25 + 0.5 * rnd(i + 9), (rnd(i + 11) - 0.35) * 1.1, rnd(i + 12) > 0.4 ? bm2 : bm, dm); }
  for (const [x, y, z, a] of [[-4.2, 8.6, -22, 0.2], [-1.6, 9.6, -27, -0.15], [3.2, 7.4, -30, 0.3]]) flyer(scene, x, y, z, 0.62, a, 0.45, bm, dm);

  R.setRenderTarget(null); R.clear(); R.render(scene, cam);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh; const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(R.domElement, 0, 0, W, Hh);
  const pr = p => { const v = V(p).project(cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; };
  Object.assign(at, { sky: [0.3, 0.1], cloud: [0.22, 0.3], sea: [0.2, 0.455], turbine: pr(t1), turbine2: pr(t2), turbine3: pr(t3), hill: pr([7.5, height(7.5, -18), -18]), village: pr([-3.9, 2.4, -25]), solar: pr(h1), solar2: pr(h3), birds: pr([-6, 6.2, -38]), flat: pr([-1.5, 0.1, -16.5]), shorebird: pr([-5.2, 0.6, -16.4]) });
  R.dispose(); R.forceContextLoss();
  return { cv, at };
}
