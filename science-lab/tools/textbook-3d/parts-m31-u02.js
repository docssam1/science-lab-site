// m31-u02 「날씨와 기후변화」 부품. 구름은 덩이를 3차원으로 쌓고 빛을 따라가며(광선 행진) 그린 그림을 판에 붙인다.
import { THREE } from './rig.js';
import * as P from './parts.js';
import { seed } from './parts-water.js';
const { grp, mesh } = P, PI = Math.PI, { sin, cos, min, max, abs, floor, sqrt, hypot, round } = Math;
const cl = v => max(0, min(1, v)), ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// ── 구름 잡음(한 번만 만든다)
let NOISE = null;
function noiseData(S = 64) {
  if (NOISE) return NOISE;
  const data = new Uint8Array(S * S * S * 4);
  const h = (x, y, z, k) => seed(x * 1.13 + y * 17.77 + z * 113.31 + k * 7.91);
  const worley = (x, y, z, c, k) => { const px = x / S * c, py = y / S * c, pz = z / S * c, ix = floor(px), iy = floor(py), iz = floor(pz); let m = 9;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let d = -1; d < 2; d++) { const cx = ix + a, cy = iy + b, cz = iz + d, wx = (cx + c) % c, wy = (cy + c) % c, wz = (cz + c) % c, ex = cx + h(wx, wy, wz, k) - px, ey = cy + h(wx, wy, wz, k + 1) - py, ez = cz + h(wx, wy, wz, k + 2) - pz, v = ex * ex + ey * ey + ez * ez; if (v < m) m = v; }
    return cl(1 - sqrt(m)); };
  const value = (x, y, z, c, k) => { const px = x / S * c, py = y / S * c, pz = z / S * c, ix = floor(px), iy = floor(py), iz = floor(pz), f = t => t * t * (3 - 2 * t), u = f(px - ix), v = f(py - iy), w = f(pz - iz), g = (a, b, d) => h((ix + a) % c, (iy + b) % c, (iz + d) % c, k), L = (a, b, t) => a + (b - a) * t;
    return L(L(L(g(0, 0, 0), g(1, 0, 0), u), L(g(0, 1, 0), g(1, 1, 0), u), v), L(L(g(0, 0, 1), g(1, 0, 1), u), L(g(0, 1, 1), g(1, 1, 1), u), v), w); };
  for (let z = 0, i = 0; z < S; z++) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++, i += 4) {
    data[i] = 255 * worley(x, y, z, 4, 1); data[i + 1] = 255 * worley(x, y, z, 9, 5); data[i + 2] = 255 * worley(x, y, z, 19, 9);
    data[i + 3] = 255 * (value(x, y, z, 6, 21) * 0.6 + value(x, y, z, 14, 31) * 0.4);
  }
  return NOISE = { data, S };
}

// 타원 덩이들 [x, y, z, rx, ry, rz]의 거리장을 굽는다.
function bake(blobs, lo, hi, n, k) {
  const [nx, ny, nz] = n, out = new Float32Array(nx * ny * nz).fill(9);
  const d = [(hi[0] - lo[0]) / (nx - 1), (hi[1] - lo[1]) / (ny - 1), (hi[2] - lo[2]) / (nz - 1)];
  for (const [bx, by, bz, rx, ry, rz] of blobs) {
    const m = min(rx, ry, rz);
    for (let z = 0; z < nz; z++) { const c = (lo[2] + z * d[2] - bz) / rz; for (let y = 0; y < ny; y++) { const b = (lo[1] + y * d[1] - by) / ry; let i = z * nx * ny + y * nx; for (let x = 0; x < nx; x++, i++) { const a = (lo[0] + x * d[0] - bx) / rx, v = (sqrt(a * a + b * b + c * c) - 1) * m, o = out[i], h = max(k - abs(o - v), 0) / k; out[i] = min(o, v) - h * h * k * 0.25; } } }
  }
  return out;
}

let GL = null;
function glx() {
  if (GL) return GL;
  const cv = document.createElement('canvas'), r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1); r.setClearColor(0, 0); r.outputColorSpace = THREE.LinearSRGBColorSpace;
  const nd = noiseData(), noise = new THREE.Data3DTexture(nd.data, nd.S, nd.S, nd.S);
  noise.format = THREE.RGBAFormat; noise.minFilter = noise.magFilter = THREE.LinearFilter; noise.wrapS = noise.wrapT = noise.wrapR = THREE.RepeatWrapping; noise.needsUpdate = true;
  return GL = { r, cv, noise };
}

const FRAG = `precision highp float; precision highp sampler3D;
uniform sampler3D sdfT, noiseT; uniform vec3 lo, hi, sunDir, litC, shadeC, baseC; uniform vec4 rect;
uniform float amp, freq, soft, base, baseSoft, darkH, dens, fine, seedO; uniform vec3 stretch; varying vec2 u;
float density(vec3 p, bool cheap) {
  vec3 t = (p - lo) / (hi - lo);
  if (any(lessThan(t, vec3(0.))) || any(greaterThan(t, vec3(1.)))) return 0.;
  float d = texture(sdfT, t).r;
  if (d > amp * 1.2) return 0.;
  vec3 q = p * freq * stretch + seedO;
  vec4 n1 = texture(noiseT, q * .23);
  vec4 n0 = texture(noiseT, q * .105 + .19);
  float b = n0.r * .46 + n1.r * .42 + n1.g * .10 + n1.b * .02;
  if (!cheap) { vec4 n2 = texture(noiseT, q * .71 + .37); b += (n2.g * .65 + n2.b * .35 - .45) * fine; }
  float flat_ = smoothstep(base - baseSoft * .3, base + baseSoft, p.y);
  d -= amp * (b - .42) * (.35 + .65 * flat_) * 2.;
  float v = clamp(-d / soft, 0., 1.);
  float e = min(min(t.x, 1. - t.x), min(t.y, 1. - t.y));
  return v * flat_ * smoothstep(0., .05, e);
}
void main() {
  vec2 xy = mix(rect.xy, rect.zw, u);
  float z = hi.z, len = hi.z - lo.z; const int N = 150;
  float dz = len / float(N);
  z -= dz * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * .6;
  float T = 1.; vec3 col = vec3(0.);
  for (int i = 0; i < N; i++) {
    vec3 p = vec3(xy, z); z -= dz;
    float d = density(p, false);
    if (d <= .001) continue;
    float od = 0., s = soft * .55; vec3 q = p;
    for (int j = 0; j < 7; j++) { q += sunDir * s; od += density(q, j > 2) * s; s *= 1.45; }
    od *= dens * .75;
    float sun = max(exp(-od), exp(-od * .2) * .3);
    float h = smoothstep(base, base + darkH, p.y);
    vec3 amb = mix(baseC, shadeC, h);
    float up = density(p + vec3(0., soft * 1.6, 0.), true);
    amb *= 1. - .14 * up;
    float near_ = texture(sdfT, (p - lo) / (hi - lo)).r; amb *= .9 + .12 * smoothstep(-amp * 1.4, amp * .5, near_);
    vec3 c = amb + (litC - shadeC) * sun * (.22 + .78 * h);
    float a = 1. - exp(-d * dens * dz);
    col += T * a * c; T *= 1. - a;
    if (T < .006) break;
  }
  float A = 1. - T;
  gl_FragColor = vec4(min(col, vec3(1.) * A), A);
}`;

// 구름 한 장을 그려 2D 캔버스로 돌려준다. rect = [x0, y0, x1, y1](구름 좌표), px = 한 단위의 화소.
export function cloudCanvas({ blobs, rect, px = 200, base = -99, baseSoft = 0.12, darkH = 1.2, amp = 0.22, freq = 1, soft = 0.16, dens = 9, fine = 0.28, k = 0.25, stretch = [1, 1, 1], lit = [1.0, 0.99, 0.965], shade = [0.66, 0.73, 0.83], dark = [0.40, 0.45, 0.55], sun = [-0.55, 0.72, 0.42], seedO = 0 }) {
  const [x0, y0, x1, y1] = rect, W = round((x1 - x0) * px), Hh = round((y1 - y0) * px);
  let zr = 0; for (const b of blobs) zr = max(zr, abs(b[2]) + b[5]);
  zr += amp * 1.4;
  const lo = [x0, y0, -zr], hi = [x1, y1, zr], ext = [x1 - x0, y1 - y0, 2 * zr];
  const cell = max(ext[0], ext[1]) / 150, n = ext.map(e => min(192, max(24, round(e / cell))));
  const sdf = bake(blobs, lo, hi, n, k);
  const { r, cv, noise } = glx();
  const half = new Uint16Array(sdf.length); for (let i = 0; i < sdf.length; i++) half[i] = THREE.DataUtils.toHalfFloat(sdf[i]);
  const tex = new THREE.Data3DTexture(half, ...n); tex.format = THREE.RedFormat; tex.type = THREE.HalfFloatType; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.unpackAlignment = 1; tex.needsUpdate = true;
  const V = a => new THREE.Vector3(...a);
  const mat = new THREE.ShaderMaterial({ uniforms: { sdfT: { value: tex }, noiseT: { value: noise }, lo: { value: V(lo) }, hi: { value: V(hi) }, rect: { value: new THREE.Vector4(...rect) }, sunDir: { value: V(sun).normalize() }, litC: { value: V(lit) }, shadeC: { value: V(shade) }, baseC: { value: V(dark) }, stretch: { value: V(stretch) }, amp: { value: amp }, freq: { value: freq }, soft: { value: soft }, base: { value: base < -50 ? y0 - 9 : base }, baseSoft: { value: baseSoft }, darkH: { value: darkH }, dens: { value: dens }, fine: { value: fine }, seedO: { value: seedO } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: FRAG, blending: THREE.NoBlending, depthTest: false });
  const sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); sc.add(quad);
  r.setSize(W, Hh, false); r.clear(); r.render(sc, cam);
  const out = document.createElement('canvas'); out.width = W; out.height = Hh; out.getContext('2d').drawImage(cv, 0, 0);
  tex.dispose(); mat.dispose(); quad.geometry.dispose();
  return out;
}

// ── 그림판: 캔버스를 카메라를 바라보는 판에 붙인다. 고품질 촬영(톤 맞춤이 뒤에 걸림)에서도 색이 그대로 나오게 거꾸로 맞춘다.
export const exact = (m) => {
  const u = { hiq: { value: 0 } };
  m.onBeforeRender = renderer => { u.hiq.value = renderer.toneMapping === THREE.NoToneMapping ? 1 : 0; };
  m.onBeforeCompile = s => {
    s.uniforms.hiq = u.hiq;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform float hiq;
      vec3 unNeutral(vec3 c){ float s = .76, d = .24; float np = max(c.r, max(c.g, c.b)); if (np >= s) { np = min(np, .93); float p = d * d / (1. - np) - d + s; float g = 1. - 1. / (.15 * (p - np) + 1.); vec3 c1 = max((c - np * g) / (1. - g), 0.); c = c1 * p / np; }
        float mn = max(min(c.r, min(c.g, c.b)), 0.); float x = mn < .04 ? sqrt(mn / 6.25) : mn + .04; float o = x < .08 ? x - 6.25 * x * x : .04; return (c + o) / 1.04; }`)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\nif (hiq > .5) gl_FragColor.rgb = unNeutral(gl_FragColor.rgb);');
  };
  m.customProgramCacheKey = () => 'exact';
  return m;
};
export function card(p, cv, w, h, x = 0, y = 0, z = 0, { opacity = 1, order = 4, face = null, depth = false } = {}) {
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = mesh(p, new THREE.PlaneGeometry(w, h), exact(new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity, depthWrite: depth, toneMapped: false })), x, y, z);
  m.userData.noShadow = true; m.renderOrder = order; if (face) { m.rotation.order = 'YXZ'; m.rotation.set(-face[1], face[0], 0); }
  return m;
}
export const canvas2d = (W, Hh) => { const c = document.createElement('canvas'); c.width = W; c.height = Hh; return [c, c.getContext('2d')]; };

// ── 구름 모양
const blobsAround = (list, n, sd, rr = 0.42) => { const out = [...list]; list.forEach(([x, y, z, rx, ry, rz], i) => { for (let j = 0; j < n; j++) { const a = seed(sd + i * 31 + j) * PI, b = seed(sd + i * 17 + j * 3 + 1) * 2 - 0.6, r = rr * min(rx, ry) * (0.65 + 0.7 * seed(sd + i + j * 7)); out.push([x + cos(a) * rx * 0.92, y + sin(a) * ry * 0.85 * (b > 0 ? 1 : 0.5), z + (seed(sd + j * 13 + i) - 0.35) * rz * 1.3, r, r, r]); } }); return out; };
export const SHAPE = {
  cu: (sd = 1) => blobsAround([[0, 0.45, 0, 0.75, 0.62, 0.6], [-0.75, 0.2, 0.1, 0.6, 0.42, 0.5], [0.72, 0.24, 0, 0.66, 0.46, 0.5], [-1.25, 0.05, 0, 0.42, 0.26, 0.36], [1.3, 0.06, 0, 0.4, 0.25, 0.35], [0.22, 0.85, 0, 0.46, 0.4, 0.4], [0, 0.05, 0, 1.3, 0.28, 0.6]], 5, sd),
  cb: (sd = 3) => [...blobsAround([[0, 0.55, 0, 1.55, 0.62, 0.9], [-1.25, 0.42, 0.1, 0.85, 0.48, 0.6], [1.3, 0.45, 0, 0.9, 0.5, 0.6], [-0.25, 1.45, 0, 1.1, 0.8, 0.8], [0.75, 1.3, 0.2, 0.75, 0.6, 0.6], [0.15, 2.45, 0, 1.05, 0.82, 0.75], [-0.65, 2.15, 0.1, 0.72, 0.6, 0.55], [0.5, 3.25, 0, 0.82, 0.72, 0.65], [0.05, 3.7, 0.1, 0.72, 0.6, 0.6]], 6, sd), [0.45, 4.25, 0, 1.45, 0.42, 0.8], [1.45, 4.42, 0, 1.45, 0.3, 0.6], [-0.65, 4.38, 0, 1.0, 0.3, 0.55], [2.5, 4.52, 0, 0.9, 0.17, 0.4]],
  ns: (sd = 5, W = 5, th = 0.55) => { const out = []; for (let i = 0; i < 16; i++) { const f = i / 15, x = -W / 2 + W * f + (seed(sd + i) - 0.5) * 0.3, e = 0.45 + 0.55 * sin(PI * (0.06 + 0.88 * f)); out.push([x, 0.25 * th + 0.35 * th * seed(sd + i * 3), (seed(sd + i * 5) - 0.5) * 0.4, W * 0.11, th * e * (0.75 + 0.4 * seed(sd + i * 7)), 0.55]); if (i % 2) out.push([x + 0.1, th * e * 0.95, 0, W * 0.065, th * 0.5 * e, 0.4]); } return out; },
};
SHAPE.as = (sd = 9) => { const out = []; for (let i = 0; i < 13; i++) { const f = i / 12, x = -2.2 + 4.4 * f + (seed(sd + i) - 0.5) * 0.25; out.push([x, 0.2 + 0.08 * seed(sd + i * 3), (seed(sd + i * 5) - 0.5) * 0.3, 0.42, 0.14 + 0.2 * (0.5 + 0.5 * seed(sd + i * 7)) * sin(PI * (0.08 + 0.84 * f)), 0.35]); } return out; };
SHAPE.ci = (sd = 11) => { const out = []; for (let j = 0; j < 5; j++) { const y = 0.15 + j * 0.13 + 0.05 * seed(sd + j), x = -0.9 + 1.4 * seed(sd + j * 3); for (let i = 0; i < 9; i++) { const f = i / 8; out.push([x + f * 1.5 - 0.5, y + 0.22 * f * f, (seed(j + i) - 0.5) * 0.2, 0.2, 0.035 * (1 - f * 0.5), 0.14]); } } return out; };
SHAPE.deck = (sd = 5) => SHAPE.ns(sd, 5, 0.85);
const cache = new Map();
const PRESET = {
  deck: { rect: [-3.2, -0.4, 3.2, 1.9], base: 0.08, baseSoft: 0.18, amp: 0.24, freq: 1.35, soft: 0.14, dens: 10, darkH: 1.2, shade: [0.70, 0.75, 0.83], dark: [0.40, 0.44, 0.53] },
  as: { rect: [-2.9, -0.2, 2.9, 0.95], base: 0.07, baseSoft: 0.08, amp: 0.09, freq: 2.2, soft: 0.1, dens: 9, darkH: 0.5, shade: [0.76, 0.80, 0.87], dark: [0.56, 0.61, 0.70] },
  ci: { rect: [-2.6, -0.2, 3.0, 1.45], amp: 0.14, freq: 2.6, soft: 0.2, dens: 3.2, fine: 0.7, stretch: [0.25, 3.2, 1], lit: [1, 1, 1], shade: [0.97, 0.98, 1.0], dark: [0.93, 0.95, 0.99] },
  cu: { rect: [-2.1, -0.35, 2.1, 1.75], base: 0.02, amp: 0.25, freq: 1.35, soft: 0.095, dens: 14, darkH: 0.9, shade: [0.74, 0.80, 0.89], dark: [0.56, 0.62, 0.74] },
  cb: { rect: [-2.8, -0.3, 4.3, 5.2], base: 0.08, baseSoft: 0.14, amp: 0.34, freq: 1.05, soft: 0.1, dens: 13, darkH: 2.6, shade: [0.66, 0.73, 0.84], dark: [0.27, 0.31, 0.41] },
  ns: { rect: [-3.2, -0.35, 3.2, 1.45], base: 0.04, baseSoft: 0.16, amp: 0.2, freq: 1.4, soft: 0.15, dens: 10, darkH: 1.0, shade: [0.70, 0.75, 0.83], dark: [0.38, 0.42, 0.51] },
};
// kind: cu | cb | ns. 너비 w로 놓고, (x, y)는 구름 밑면 가운데
export function cloudAt(p, kind, x, y, z, w, { sd, px, o = {}, flip = false, ...c } = {}) {
  const pr = { ...PRESET[kind], ...o }, [x0, y0, x1, y1] = pr.rect, ppu = px || 1100 / (x1 - x0), key = kind + JSON.stringify([sd, ppu, o]);
  if (!cache.has(key)) cache.set(key, cloudCanvas({ blobs: SHAPE[kind](sd), ...pr, px: ppu, seedO: (sd || 0) * 0.137 }));
  const s = w / (x1 - x0), m = card(p, cache.get(key), w, (y1 - y0) * s, x + (flip ? -1 : 1) * (x0 + x1) / 2 * s, y + (y0 + y1) / 2 * s, z, c);
  if (flip) m.scale.x = -1;
  return m;
}

// 새털구름: 가늘게 빗은 결을 그림판에 긋는다.
export function cirrus(p, x, y, z, w, h, { sd = 3, order = 6, col = '255,255,255', edge = '150,165,190' } = {}) {
  const W = 900, Hh = round(W * h / w), [cv, g] = canvas2d(W, Hh); g.lineCap = 'round';
  for (let k = 0; k < 9; k++) { const x0 = W * (0.06 + 0.5 * seed(sd + k)), y0 = Hh * (0.2 + 0.68 * seed(sd + k * 3)), len = W * (0.28 + 0.22 * seed(sd + k * 7)), lift = Hh * (0.1 + 0.22 * seed(sd + k * 5));
    for (let i = 0; i < 44; i++) { const a = seed(k * 50 + i), b = seed(k * 50 + i * 3 + 1), sx = x0 + len * 0.35 * a, sy = y0 + Hh * 0.13 * (b - 0.5), ex = sx + len * (0.4 + 0.6 * seed(i + k)), ey = sy - lift * (0.5 + 0.7 * a);
      const gr = g.createLinearGradient(sx, sy, ex, ey), c = i % 4 === 0 ? edge : col, al = i % 4 === 0 ? 0.16 : 0.3; gr.addColorStop(0, `rgba(${c},0)`); gr.addColorStop(0.3, `rgba(${c},${al})`); gr.addColorStop(1, `rgba(${c},0)`); g.strokeStyle = gr; g.lineWidth = 2 + 6 * seed(i * 7 + k);
      g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + ex) / 2, sy + lift * 0.1, ex, ey); g.stroke(); } }
  return card(p, cv, w, h, x, y, z, { order });
}

// ── 빗줄기: 위는 짙고 아래로 흩어지는 비의 장막(그림판)
export function rainSheet(p, x, y, z, w, h, { n = 260, lean = 0.16, col = '80,108,150', a = 0.55, sd = 2, veil = 0.22, W = 700, face = null, order = 5 } = {}) {
  const Hh = round(W * h / w), [cv, g] = canvas2d(W, Hh), m = W * lean * 1.1;
  if (veil) for (let i = 0; i < 26; i++) { const cx = m + (W - 2 * m) * seed(sd + i * 3), tw = W * (0.035 + 0.07 * seed(sd + i)), gr = g.createLinearGradient(0, 0, 0, Hh); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(0.12, `rgba(${col},${veil})`); gr.addColorStop(0.7, `rgba(${col},${veil * 0.55})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; const len = Hh * (0.75 + 0.25 * seed(sd + i * 7)); g.filter = 'blur(9px)'; g.beginPath(); g.moveTo(cx - tw / 2, 0); g.lineTo(cx + tw / 2, 0); g.lineTo(cx + tw / 2 - lean * len * 0.8, len); g.lineTo(cx - tw / 2 - lean * len * 0.8, len); g.fill(); g.filter = 'none'; }
  g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const cx = W * 0.04 + m + (W * 0.92 - m) * seed(sd + i * 1.7), cy = Hh * 0.04 + Hh * 0.86 * seed(sd + i * 2.3 + 5), len = Hh * (0.045 + 0.07 * seed(sd + i * 5)), edge = ss(0, 0.12, cy / Hh) * (1 - ss(0.75, 1, cy / Hh)), gr = g.createLinearGradient(cx, cy, cx - lean * len, cy + len); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(1, `rgba(${col},${a * (0.35 + 0.65 * edge)})`); g.strokeStyle = gr; g.lineWidth = W * 0.0042 * (0.7 + 0.8 * seed(i)); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx - lean * len, cy + len); g.stroke(); }
  return card(p, cv, w, h, x, y, z, { order, face });
}

// ── 전선 단면. 찬 공기 = 옅은 파랑, 따뜻한 공기 = 옅은 주황(단원 전체 같게)
import * as A from './parts-land.js';
export const AIR = { cold: 0xb9d6f3, coldTop: 0x8fb9e6, warm: 0xfbd6ad, warmTop: 0xf3bd86 };
const prism = (p, pts, z0, z1, mats) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); const g = new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false }); const m = mesh(p, g, mats[0], 0, 0, z0); m.material = mats; m.userData.noShadow = true; return m; };
// 면의 색을 위·아래로 옅어지게 칠한 앞면(그림판)
export function face(p, pts, z, top, bottom, { alpha = 1, order = 3, speck = 0 } = {}) {
  const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys), ppu = 180, [cv, g] = canvas2d(round((x1 - x0) * ppu), round((y1 - y0) * ppu));
  const gr = g.createLinearGradient(0, 0, 0, cv.height); gr.addColorStop(0, top); gr.addColorStop(1, bottom); g.fillStyle = gr; g.globalAlpha = alpha; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo']((x - x0) * ppu, (y1 - y) * ppu)); g.closePath(); g.fill();
  if (speck) { g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < speck; i++) { g.fillStyle = `rgba(255,255,255,${0.25 + 0.3 * seed(i)})`; g.beginPath(); g.arc(seed(i + 3) * cv.width, seed(i + 9) * cv.height, 1.5 + 2.5 * seed(i + 5), 0, 7); g.fill(); } }
  return card(p, cv, x1 - x0, y1 - y0, (x0 + x1) / 2, (y0 + y1) / 2, z, { order });
}
const smooth = (ctrl, n = 60) => new THREE.SplineCurve(ctrl.map(q => new THREE.Vector2(...q))).getPoints(n).map(v => [v.x, v.y]);

function frontGround(p, W, frontX) {
  const H = PI / 2, soil = [0xb98553, 0x9b6a40, 0xc79a66, 0x86603f];
  A.land(p, { w: W, d: 3.0, n: 150, h: (x, z) => 0.015 * A.fbm(x * 3, z * 3), base: -0.62, layers: soil, color: (x, z) => new THREE.Color(0x8cba5e).lerp(new THREE.Color(0x659a45), cl(0.5 + 2.2 * A.fbm(x * 2.3, z * 2.3))) });
  A.grass(p, [-W / 2 + 0.1, W / 2 - 0.1, 0.45, 1.45], { n: 1500, size: 0.07 });
  [-4.3, -3.6, -2.5, -1.45, 1.6, 2.35, 3.55, 4.25].forEach((x, i) => { if (i % 3 === 1) A.house(p, x, 0, 0.95 + 0.2 * seed(i), 0.34, { turn: (seed(i) - 0.5) * 0.7, roof: [0xb4512e, 0x3f6f8f, 0x4f7a46][i % 3] }); else A.tree(p, x, 0, 0.8 + 0.45 * seed(i + 2), 0.36 + 0.1 * seed(i), i % 2); });
}

export function front(p, kind) {
  const W = 9.6, H = W / 2, zb = -1.45, zf = 0.3, top = 3.5;
  frontGround(p, W);
  const cold = kind === 'cold';
  const line = cold ? smooth([[0.55, 0.0], [0.52, 0.42], [0.22, 0.95], [-0.55, 1.45], [-1.8, 1.85], [-3.2, 2.08], [-H, 2.18]]) : smooth([[-2.6, 0.0], [-1.55, 0.36], [-0.2, 0.83], [1.4, 1.36], [3.0, 1.82], [H, 2.22]]);
  const coldPts = cold ? [[-H, 0], ...line] : [...line, [H, 0]];
  const warmPts = cold ? [...line, [-H, top], [H, top], [H, 0]] : [[-H, 0], ...line, [H, top], [-H, top]];
  const o = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 });
  prism(p, coldPts, zb, zf, [o(AIR.cold), o(AIR.coldTop)]);
  face(p, coldPts, zf + 0.004, '#c3ddf6', '#a9cbee', { order: 3 });
  face(p, warmPts, zb - 0.01, '#fdeede', '#fbd3a6', { order: 2 });
  face(p, warmPts, zf + 0.01, 'rgba(253,226,196,.34)', 'rgba(250,196,142,.46)', { order: 4 });
  const ridge = line.map(([x, y]) => new THREE.Vector3(x, y, zf + 0.02)); P.tube(p, ridge, 0.028, new THREE.MeshStandardMaterial({ color: 0x4f86c6, roughness: 0.6 }), { n: 120 }).userData.noShadow = true;
  if (cold) {
    cloudAt(p, 'cb', 0.05, 1.28, 0.55, 3.6, { sd: 3, order: 6 });
    rainSheet(p, 0.22, 0.68, 0.6, 1.55, 1.3, { n: 190, veil: 0.3, a: 0.85, sd: 4, lean: 0.1, col: '56,92,148', order: 5 });
    return { cold: [-2.7, 0.85, zf], warm: [2.6, 1.6, zf], front: [0.55, 0.03, zf + 0.3], surface: [-0.55, 1.45, zf], cloud: [0.3, 2.5, 0.6], rain: [0.25, 0.55, 0.6], under: [0.9, 0.5, zf], lift: [1.3, 0.9, zf], move: [-1.0, 0.45, zf], ground: [-3.5, -0.4, 1.5] };
  }
  const tilted = (m, a) => { m.rotation.z = a; return m; };
  tilted(cloudAt(p, 'as', 2.3, 2.12, 0.55, 3.5, { sd: 17, order: 6 }), 0.2);
  tilted(cloudAt(p, 'as', 0.9, 1.6, 0.56, 3.8, { sd: 9, order: 7 }), 0.21);
  tilted(cloudAt(p, 'deck', -0.95, 0.88, 0.57, 3.8, { sd: 5, order: 8 }), 0.17);
  cirrus(p, 3.3, 2.95, 0.54, 2.9, 0.85);
  rainSheet(p, -0.85, 0.62, 0.6, 2.7, 1.05, { n: 190, veil: 0.14, a: 0.62, sd: 8, lean: 0.06, col: '62,100,156', order: 5 });
  return { cold: [2.3, 0.55, zf], warm: [-3.3, 1.5, zf], front: [-2.6, 0.03, zf + 0.3], surface: [0.6, 1.1, zf], cloud: [-0.8, 1.6, 0.6], cloudMid: [1.45, 2.2, 0.55], cloudHigh: [3.55, 3.0, 0.54], rain: [-0.9, 0.55, 0.6], lift: [-1.6, 0.95, zf], move: [-3.3, 0.5, zf], ground: [-3.5, -0.4, 1.5] };
}

// ── 해안. 낮과 밤은 같은 구도, 색만 다르다.
function skyPanel(p, x0, x1, y0, y1, z, night) {
  const ppu = 190, [cv, g] = canvas2d(round((x1 - x0) * ppu), round((y1 - y0) * ppu)), W = cv.width, Hh = cv.height, r = 46;
  g.beginPath(); g.moveTo(0, Hh); g.lineTo(0, r); g.quadraticCurveTo(0, 0, r, 0); g.lineTo(W - r, 0); g.quadraticCurveTo(W, 0, W, r); g.lineTo(W, Hh); g.closePath(); g.clip();
  const gr = g.createLinearGradient(0, 0, 0, Hh), cs = night ? ['#0e1638', '#1b2756', '#33457a'] : ['#6fb2e6', '#a9d4f2', '#e2f2fb']; cs.forEach((c, i) => gr.addColorStop(i / 2, c)); g.fillStyle = gr; g.fillRect(0, 0, W, Hh);
  if (night) for (let i = 0; i < 240; i++) { g.fillStyle = `rgba(255,250,225,${0.25 + 0.7 * seed(i + 1)})`; g.beginPath(); g.arc(seed(i * 3 + 2) * W, seed(i * 7 + 4) * Hh * 0.85, 0.8 + 2.4 * seed(i * 5) ** 4, 0, 7); g.fill(); }
  const cx = W * 0.9, cy = Hh * 0.19, R = 0.3 * ppu;
  const halo = g.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 3); halo.addColorStop(0, night ? 'rgba(220,230,255,.35)' : 'rgba(255,238,160,.85)'); halo.addColorStop(1, 'rgba(255,238,160,0)'); g.fillStyle = halo; g.fillRect(cx - R * 3, cy - R * 3, R * 6, R * 6);
  g.fillStyle = night ? '#f4f0da' : '#ffd23e'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  if (night) { g.save(); g.clip(); for (const [a, b, c] of [[-0.3, -0.2, 0.22], [0.25, 0.15, 0.28], [-0.1, 0.45, 0.15], [0.35, -0.4, 0.12], [-0.5, 0.2, 0.1]]) { g.fillStyle = 'rgba(160,160,170,.4)'; g.beginPath(); g.arc(cx + a * R, cy + b * R, c * R, 0, 7); g.fill(); } g.restore(); }
  else { const s = g.createRadialGradient(cx - R * 0.25, cy - R * 0.25, 0, cx, cy, R); s.addColorStop(0, '#fff3a8'); s.addColorStop(1, '#ffbf2a'); g.fillStyle = s; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); }
  return card(p, cv, x1 - x0, y1 - y0, (x0 + x1) / 2, (y0 + y1) / 2, z, { order: 1 });
}

export function coast(p, night) {
  const W = 9.6, H = W / 2, WL = 0.1;
  const h = (x, z) => { const shore = x + 0.22 * sin(z * 2.1) + 0.1 * sin(z * 5 + 1); return shore < -1.3 ? -0.42 + 0.03 * A.fbm(x * 3, z * 3) : shore < 0.5 ? -0.42 + 0.64 * ss(-1.3, 0.5, shore) : 0.22 + 0.1 * ss(0.5, 1.6, shore) + 0.04 * A.fbm(x * 2, z * 2) + 0.55 * ss(2.4, 4.6, x) * ss(0.2, -1.4, z); };
  A.land(p, { w: W, d: 3.0, n: 190, h, base: -1.0, layers: [0xc9a46c, 0xa97c4c, 0xd3b17c, 0x8f6a44], color: (x, z) => { const y = h(x, z), c = new THREE.Color(); return y < 0.05 ? c.set(0xb89a66).lerp(new THREE.Color(0xd9bd86), ss(-0.4, 0.05, y)) : y < 0.245 + 0.02 * A.fbm(x * 6, z * 6) && x < 1.3 ? c.set(0xecd9a8).lerp(new THREE.Color(0xdcc28c), cl(0.5 + 3 * A.fbm(x * 7, z * 7))) : c.set(0x8cba5e).lerp(new THREE.Color(0x63993f), cl(0.5 + 2.4 * A.fbm(x * 2.5, z * 2.5))); } });
  // 바다: 물결 이는 겉면과 앞 단면
  const nx = 260, nz = 90, xr = 0.3, geo = new THREE.PlaneGeometry(1, 1, nx, nz), a = geo.attributes.position, col = [];
  const wave = (x, z) => WL + 0.07 * A.fbm(x * 1.9 + z * 0.7, z * 5.5) + 0.028 * A.fbm(x * 5 - z, z * 9 + 2) + 0.012 * sin(x * 2.3 + z * 9 + 3 * A.fbm(x, z));
  for (let i = 0; i < a.count; i++) { const u = a.getX(i) + 0.5, v = a.getY(i) + 0.5, z = -1.5 + 3 * v; let x1 = -1.3; while (x1 < xr && h(x1, z) < WL) x1 += 0.02; const x = -H + u * (x1 + H), y = u > 0.995 ? h(x1, z) + 0.006 : wave(x, z); a.setXYZ(i, x, y, z);
    const foam = ss(0.16, 0.02, x1 - x) * (0.6 + 0.4 * sin(z * 14 + x * 9)), c = new THREE.Color(0x13608f).lerp(new THREE.Color(0x3fb0c6), ss(-2.4, -0.1, x - x1 * 0.6)).lerp(new THREE.Color(0xffffff), cl(foam + max(0, (y - WL - 0.02) * 14))); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const n = geo.attributes.normal; if (n.getY(nx + 2) < 0) { const ix = geo.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } geo.computeVertexNormals(); }
  mesh(p, geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.0, clearcoat: 0.35, clearcoatRoughness: 0.2, side: THREE.DoubleSide })).userData.noShadow = true;
  for (let i = 0; i < 110; i++) { const z = -1.4 + 2.85 * seed(i * 3 + 7), x = -H + 0.2 + 3.6 * seed(i * 7 + 1); if (h(x, z) > WL - 0.06) continue; const g = P.box(p, 0.05 + 0.12 * seed(i), 0.006, 0.012, new THREE.MeshBasicMaterial({ color: night ? 0x9fb4e8 : 0xeefaff, transparent: true, opacity: night ? 0.55 : 0.8 }), x, wave(x, z) + 0.012, z, 0.002); g.userData.noShadow = true; }
  let fx = -1.3; while (h(fx, 1.5) < WL) fx += 0.02;
  const front_ = []; for (let i = 0; i <= 120; i++) { const x = -H + (fx + H) * i / 120; front_.push([x, h(x, 1.5)]); }
  for (let i = 120; i >= 0; i--) { const x = -H + (fx + H) * i / 120; front_.push([x, i === 120 ? h(x, 1.5) : wave(x, 1.5)]); }
  face(p, front_, 1.512, night ? 'rgba(46,110,160,.9)' : 'rgba(86,178,220,.82)', night ? 'rgba(16,40,86,.95)' : 'rgba(30,104,160,.9)', { order: 3 });
  // 육지: 집과 나무, 배
  const at = (x, z) => h(x, z);
  [[1.75, 0.35, 0.62, 0xb4512e, -0.35], [2.85, 0.6, 0.55, 0x3f6f8f, 0.2], [2.5, -0.6, 0.6, 0x4f7a46, -0.15], [3.85, -0.15, 0.55, 0xb4512e, 0.3]].forEach(([x, z, s, roof, turn]) => A.house(p, x, at(x, z), z, s, { roof, turn }));
  [[1.25, -0.8, 0.8, 0], [1.9, -1.15, 0.65, 1], [3.3, -0.95, 0.85, 1], [4.3, 0.55, 0.8, 0], [3.5, 0.95, 0.5, 0], [4.35, -0.9, 0.9, 1], [1.15, 1.05, 0.4, 0], [3.9, -1.2, 0.7, 0]].forEach(([x, z, s, k]) => A.tree(p, x, at(x, z), z, s, k));
  A.grass(p, [0.8, H - 0.1, -1.4, 1.45], { n: 2600, h: at, size: 0.075, skip: (x, z) => at(x, z) < 0.26 });
  for (let i = 0; i < 60; i++) { const x = 0.0 + 1.0 * seed(i + 3), z = -1.3 + 2.7 * seed(i + 11); if (h(x, z) > WL + 0.02) A.pebble(p, x, h(x, z) + 0.008, z, 0.014 + 0.022 * seed(i), 0xc9bda6); }
  const boat = grp(p, -2.9, WL + 0.04, 0.35); const hull = new THREE.Shape(); hull.moveTo(-0.5, 0.14); hull.lineTo(0.55, 0.14); hull.quadraticCurveTo(0.4, -0.08, 0.25, -0.08); hull.lineTo(-0.34, -0.08); hull.quadraticCurveTo(-0.46, -0.04, -0.5, 0.14);
  mesh(boat, new THREE.ExtrudeGeometry(hull, { depth: 0.3, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), P.paint(0xd94f3d), 0, 0, -0.15); P.box(boat, 0.36, 0.2, 0.22, P.paint(0xfaf7ef), -0.12, 0.25, 0, 0.03); P.cyl(boat, 0.014, 0.014, 0.6, P.metal(0x8a939d), 0.2, 0.44, 0, 12); P.box(boat, 0.2, 0.09, 0.02, P.paint(0xf3bd3a), 0.31, 0.68, 0, 0.005);
  if (night) {
    const seen = new Set(); p.traverse(o => { if (!o.isMesh || !o.material || o.material.isMeshBasicMaterial) return; for (const m of [].concat(o.material)) { if (seen.has(m)) continue; seen.add(m); m.color.multiply(new THREE.Color(0.2, 0.27, 0.46)); if (m.clearcoat) m.clearcoat *= 0.3; } });
    for (const [x, z, s, turn] of [[1.75, 0.35, 0.62, -0.35], [2.85, 0.6, 0.55, 0.2], [2.5, -0.6, 0.6, -0.15], [3.85, -0.15, 0.55, 0.3]]) { const g = grp(p, x, at(x, z), z); g.scale.setScalar(s); g.rotation.y = turn; const w = P.box(g, 0.25, 0.23, 0.02, new THREE.MeshBasicMaterial({ color: 0xffd36b, toneMapped: false }), 0.24, 0.36, 0.428, 0.005); w.userData.noShadow = true; P.box(g, 0.016, 0.23, 0.01, new THREE.MeshBasicMaterial({ color: 0x8a6a2e }), 0.24, 0.36, 0.442, 0.001).userData.noShadow = true; }
  }
  skyPanel(p, -H, H, -0.3, 3.9, -1.52, night);
  if (!night) { cloudAt(p, 'cu', -2.6, 2.7, -1.45, 1.5, { sd: 1, order: 2 }); cloudAt(p, 'cu', 1.2, 3.05, -1.45, 1.1, { sd: 4, order: 2 }); }
  return { sea: [-2.9, WL, 1.0], land: [2.7, at(2.7, 1.1), 1.1], shore: [0.0, 0.15, 1.5], seaAir: [-2.5, 0.75, 0], landAir: [2.6, 0.95, 0], seaHigh: [-2.5, 2.4, -1.5], landHigh: [2.6, 2.4, -1.5], [night ? 'moon' : 'sun']: [-H + W * 0.9, 3.9 - 4.2 * 0.19, -1.52], boat: [-2.9, 0.6, 0.35] };
}

// ── 수은 기둥. 수은면에서 잰 수직 높이 4.0(= 76 cm)을 세 관이 똑같이 쓴다.
const { box, cyl, torus, tube, line, lathe, paint, matte, metal, glass } = P;
// 은빛 액체 금속: 밝고 어두운 띠가 비치는 거울 겉면
const HG = () => new THREE.ShaderMaterial({ vertexShader: 'varying vec3 n; varying vec3 wn; void main(){ n = normalize(normalMatrix * normal); wn = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `varying vec3 n; varying vec3 wn; float band(float x, float c, float w){ return exp(-pow((x - c) / w, 2.)); }
  void main(){ vec3 v = normalize(n); float x = v.x, up = normalize(wn).y;
    float k = .34 + .62 * band(x, -.42, .17) + .34 * band(x, .12, .1) + .42 * band(x, .74, .1) - .2 * band(x, -.86, .12) - .17 * band(x, .45, .14) - .2 * band(x, .97, .08);
    float t = .55 + .16 * band(up, 1., .5);
    k = mix(k, t, smoothstep(.6, .95, up));
    gl_FragColor = vec4(vec3(k) * vec3(.93, .97, 1.03), 1.); }` });
const noSh = m => { m.userData.noShadow = true; return m; };
export function mercury(p, { r = 0.16, deg = 0, len = 5.1, H = 4.0 } = {}) {
  const th = deg * PI / 180, Y = 0.46, x0 = deg ? -1.45 : 0;
  // 수조: 두꺼운 유리 그릇과 수은
  const dish = grp(p, x0, 0, 0);
  noSh(lathe(dish, [[0, 0.03], [1.0, 0.03], [1.1, 0.07], [1.16, 0.18], [1.19, 0.78], [1.24, 0.82], [1.18, 0.86], [1.12, 0.8], [1.09, 0.2], [1.02, 0.12], [0, 0.11]], glass(0xcfe8f2, 0.24), 0, 0, 0));
  torus(dish, 1.19, 0.032, glass(0xbfe0ee, 0.55), 0, 0.82, 0).rotation.x = PI / 2;
  lathe(dish, [[0, 0.11], [1.0, 0.11], [1.08, 0.18], [1.085, Y - 0.02], [1.06, Y], [0, Y]], HG(), 0, 0, 0);
  // 관: 아래 끝이 수은에 잠기고 위 끝이 막혔다
  const g = grp(dish, 0, 0.2, 0); g.rotation.z = -th; const L = (Y + H - 0.2) / cos(th) * 1, top = len;
  const lc = (Y - 0.2 + H) / cos(th) - (deg ? 0 : 0);
  noSh(lathe(g, [[r, 0], [r, top - r], [r * 0.9, top - r * 0.45], [r * 0.6, top - r * 0.12], [0, top]], glass(0xd4edf6, 0.27), 0, 0, 0)).renderOrder = 3;
  for (const s of [-1, 1]) noSh(line(g, [s * r * 0.93, 0.05, r * 0.3], [s * r * 0.93, top - r, r * 0.3], new THREE.MeshBasicMaterial({ color: s < 0 ? 0xffffff : 0x7fa9bd, transparent: true, opacity: 0.8 }), 0.012));
  torus(g, r, 0.018, glass(0xbfe0ee, 0.7), 0, 0.02, 0).rotation.x = PI / 2;
  const ir = r * 0.82;
  lathe(g, [[0, 0.04], [ir, 0.04], [ir, lc - 0.05], [ir * 0.8, lc - 0.012], [0, lc + 0.008]], HG(), 0, 0, 0);
  // 스탠드와 집게
  const at = t => [x0 + sin(th) * t, 0.2 + cos(th) * t, 0];
  const sx = deg ? 2.55 : 1.75, iron = metal(0x8d98a5, { roughness: 0.32 }), dk = paint(0x35404c);
  box(p, 1.5, 0.16, 1.2, dk, sx, 0.08, -0.55, 0.05); noSh(cyl(p, 0.065, 0.065, len + 0.2, iron, sx, (len + 0.2) / 2 + 0.1, -0.75, 24));
  const cp = at(len * (deg ? 0.62 : 0.7));
  box(p, 0.26, 0.34, 0.26, dk, sx, cp[1], -0.75, 0.05); cyl(p, 0.05, 0.05, 0.3, iron, sx + 0.2, cp[1], -0.75, 16).rotation.z = PI / 2; cyl(p, 0.09, 0.09, 0.1, paint(0x2a3646), sx + 0.36, cp[1], -0.75, 20).rotation.z = PI / 2;
  noSh(line(p, [sx, cp[1], -0.75], [cp[0], cp[1], -0.75], iron, 0.04)); noSh(line(p, [cp[0], cp[1], -0.75], [cp[0], cp[1], -r - 0.04], iron, 0.04));
  const c = grp(p, cp[0], cp[1], 0); c.rotation.z = -th; const band = torus(c, r + 0.035, 0.045, paint(0x35404c), 0, 0, 0); band.rotation.x = PI / 2;
  const topPt = at(lc), tt = at(top);
  return { surface: [x0 + 0.75, Y, 0.6], surfaceL: [x0 - 0.8, Y, 0.3], tubeFoot: [x0, Y, r], top: [topPt[0], Y + H, r], tubeTop: [tt[0], tt[1], 0], vacuum: [at((lc + top) / 2)[0], at((lc + top) / 2)[1], r], column: [at(lc * 0.55)[0], at(lc * 0.55)[1], r] };
}

// ── 지구. 실제 해안선(Natural Earth 단순화 자료)을 칠한다.
import { LAND } from './parts-m21-u02-geo.js';
function earthCanvas(W = 3200) {
  const Hh = W / 2, [cv, g] = canvas2d(W, Hh), X = lon => (lon + 180) / 360 * W, Y = lat => (90 - lat) / 180 * Hh;
  const sea = g.createLinearGradient(0, 0, 0, Hh); ['#dcecf5', '#2f6fa8', '#1f68a6', '#2476b3', '#1f68a6', '#2f6fa8', '#cfe2ee'].forEach((c, i) => sea.addColorStop([0, 0.1, 0.28, 0.5, 0.72, 0.9, 1][i], c)); g.fillStyle = sea; g.fillRect(0, 0, W, Hh);
  const path = () => { g.beginPath(); for (const k in LAND) for (const poly of LAND[k]) for (const ring of poly) { ring.forEach(([lon, lat], i) => g[i ? 'lineTo' : 'moveTo'](X(lon), Y(lat))); g.closePath(); } };
  path(); g.strokeStyle = 'rgba(120,200,220,.45)'; g.lineWidth = W * 0.007; g.filter = 'blur(6px)'; g.stroke(); g.filter = 'none';
  path(); g.fillStyle = '#6a9a48'; g.fill('evenodd');
  g.save(); path(); g.clip('evenodd');
  const patch = (lon, lat, rx, ry, c, a = 1, n = 60, sd = 1) => { for (let i = 0; i < n; i++) { const t = seed(sd + i) * 2 * PI, r = sqrt(seed(sd + i * 3 + 1)), x = X(lon + cos(t) * r * rx), y = Y(lat + sin(t) * r * ry), R = W / 360 * (0.22 + 0.35 * seed(sd + i * 7)) * min(rx, ry), gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(${c},${0.55 * a})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); } };
  const D = '214,184,124', D2 = '196,156,100', F = '52,108,50', T = '150,150,110', S = '244,247,250', St = '166,164,96';
  patch(12, 23, 28, 9, D, 1.4, 180, 1); patch(47, 23, 13, 10, D, 1.4, 90, 2); patch(60, 32, 12, 8, D2, 1.2, 70, 3); patch(63, 42, 16, 7, D, 1.1, 80, 4); patch(84, 40, 10, 4, D, 1.2, 50, 5); patch(103, 43, 14, 5, D2, 1.1, 70, 6); patch(88, 33, 14, 5, '172,148,118', 1.2, 70, 7);
  patch(133, -25, 17, 9, D2, 1.4, 90, 8); patch(-110, 32, 9, 8, D, 1.1, 60, 9); patch(-70, -24, 4, 8, D, 1, 30, 10); patch(20, -24, 10, 7, D, 1, 40, 11); patch(75, 27, 8, 5, D, 0.9, 30, 12);
  patch(-62, -5, 17, 10, F, 1.4, 110, 13); patch(22, 0, 13, 7, F, 1.4, 70, 14); patch(108, 8, 22, 12, F, 1.2, 90, 15); patch(95, 58, 55, 7, '62,104,66', 1.2, 230, 16); patch(-105, 55, 40, 7, '62,104,66', 1.2, 150, 17); patch(127, 40, 14, 10, F, 0.8, 50, 18); patch(70, 50, 32, 5, St, 0.9, 80, 19); patch(-100, 43, 9, 9, St, 1, 50, 20);
  patch(100, 72, 75, 6, T, 1.3, 260, 21); patch(-100, 71, 55, 6, T, 1.3, 180, 22); patch(-42, 73, 22, 12, S, 2.2, 160, 23); patch(0, -82, 180, 8, S, 2.4, 420, 24);
  for (let i = 0; i < 9000; i++) { const x = seed(i + 5) * W, y = seed(i * 3 + 9) * Hh, R = 2 + 9 * seed(i * 7); g.fillStyle = i % 2 ? 'rgba(30,60,20,.06)' : 'rgba(255,240,190,.05)'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); }
  g.restore();
  g.fillStyle = '#eef4f8'; g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= W; x += W / 180) g.lineTo(x, Y(80 + 2.6 * sin(x / W * 23) + 1.5 * sin(x / W * 71))); g.lineTo(W, 0); g.fill();
  g.fillRect(0, Y(-78), W, Hh);
  return cv;
}
let EARTHCV = null;
// lon0을 가운데로, tilt도만큼 북극이 앞으로 숙게 본다. 자전축은 화면에서 곧게 선다.
export function globe(p, x, y, z, r, { lon = 127, tilt = 25, halo = true, spin = null } = {}) {
  const D = PI / 180, a = grp(p, x, y, z), b = grp(a, 0, 0, 0); b.rotation.x = tilt * D; const c = grp(b, 0, 0, 0); c.rotation.y = -(lon + 90) * D;
  const t = new THREE.CanvasTexture(EARTHCV || (EARTHCV = earthCanvas())); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  noSh(mesh(c, new THREE.SphereGeometry(r, 180, 120), new THREE.MeshStandardMaterial({ map: t, roughness: 0.62 })));
  if (halo) noSh(mesh(a, new THREE.SphereGeometry(r * 1.03, 120, 80), new THREE.MeshBasicMaterial({ color: 0xa9d8f4, side: THREE.BackSide, transparent: true, opacity: 0.5 })));
  return c;
}
// 가운데 자오선 위 위도 lat인 점
export const onGlobe = (r, lat, tilt, lift = 1) => { const q = (lat + tilt) * PI / 180; return [0, r * lift * sin(lat * PI / 180) * cos(tilt * PI / 180) - r * lift * cos(lat * PI / 180) * sin(tilt * PI / 180), r * lift * cos(q)]; };

// 지구를 감싼 구름 띠: 적도의 덩이 구름, 중위도의 소용돌이
function cloudMap(W = 1600) {
  const Hh = W / 2, [cv, g] = canvas2d(W, Hh), im = g.createImageData(W, Hh), D = PI / 180;
  const vn = (x, y, z) => { const xi = floor(x), yi = floor(y), zi = floor(z), f = t => t * t * (3 - 2 * t), u = f(x - xi), v = f(y - yi), w = f(z - zi), h = (a, b, c) => seed((xi + a) * 1.13 + (yi + b) * 57.7 + (zi + c) * 131.9), L = (a, b, t) => a + (b - a) * t; return L(L(L(h(0, 0, 0), h(1, 0, 0), u), L(h(0, 1, 0), h(1, 1, 0), u), v), L(L(h(0, 0, 1), h(1, 0, 1), u), L(h(0, 1, 1), h(1, 1, 1), u), v), w); };
  const fb = (x, y, z) => (vn(x, y, z) * 8 + vn(x * 2.1, y * 2.1, z * 2.1) * 4 + vn(x * 4.3, y * 4.3, z * 4.3) * 2 + vn(x * 8.7, y * 8.7, z * 8.7)) / 15;
  const vec = (lat, lon) => [cos(lat * D) * sin(lon * D), sin(lat * D), cos(lat * D) * cos(lon * D)];
  const eyes = [[48, 100, 1], [40, 170, 1], [56, 200, 1], [-46, 120, -1], [-52, 180, -1], [-44, 60, -1], [45, 20, 1], [36, 128, 1]].map(([a, b, s]) => [vec(a, b), s]);
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
    const lat = 90 - j / Hh * 180, lon = i / W * 360 - 180; let p = vec(lat, lon), swirl = 0;
    for (const [c, s] of eyes) { const dx = p[0] - c[0], dy = p[1] - c[1], dz = p[2] - c[2], d = sqrt(dx * dx + dy * dy + dz * dz); if (d > 0.42) continue; const k = (1 - d / 0.42) ** 2, an = s * k * 3.7, cs = cos(an), sn = sin(an), dot = p[0] * c[0] + p[1] * c[1] + p[2] * c[2], cr = [c[1] * p[2] - c[2] * p[1], c[2] * p[0] - c[0] * p[2], c[0] * p[1] - c[1] * p[0]]; p = p.map((q, t) => q * cs + cr[t] * sn + c[t] * dot * (1 - cs)); swirl = max(swirl, (1 - d / 0.42)); }
    const wx = fb(p[0] * 3 + 5, p[1] * 3, p[2] * 3) - 0.5, q = [p[0] * 3.4 + wx * 2.2, p[1] * 8 + wx * 2.6, p[2] * 3.4 + wx * 2.2];
    const n = fb(q[0], q[1], q[2]), band = 0.13 * Math.exp(-(((lat - 7) / 9) ** 2)) + 0.14 * Math.exp(-(((abs(lat) - 50) / 15) ** 2)) - 0.09 * Math.exp(-(((abs(lat) - 23) / 9) ** 2));
    const a = cl(ss(0.5, 0.74, n + band + swirl * 0.09) * 0.97 + ss(0.56, 0.8, fb(p[0] * 17, p[1] * 17, p[2] * 17) + band) * 0.3);
    const k = (j * W + i) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255 * a;
  }
  g.putImageData(im, 0, 0); return cv;
}
export function cloudyEarth(p, x, y, z, r, o = {}) {
  const c = globe(p, x, y, z, r, o), t = new THREE.CanvasTexture(cloudMap()); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = noSh(mesh(c, new THREE.SphereGeometry(r * 1.012, 180, 120), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, transparent: true, depthWrite: false }))); m.renderOrder = 2; m.material.userData.plain = true; return c;
}
export function sun(p, x, y, z, r) {
  const [cv, g] = canvas2d(900, 900), C0 = 450, R = 450 / 1.9;
  const halo = g.createRadialGradient(C0, C0, R * 0.9, C0, C0, 450); halo.addColorStop(0, 'rgba(255,196,60,.75)'); halo.addColorStop(0.35, 'rgba(255,190,60,.25)'); halo.addColorStop(1, 'rgba(255,190,60,0)'); g.fillStyle = halo; g.fillRect(0, 0, 900, 900);
  g.save(); g.beginPath(); g.arc(C0, C0, R, 0, 7); g.clip();
  const body = g.createRadialGradient(C0 - R * 0.15, C0 - R * 0.15, 0, C0, C0, R); body.addColorStop(0, '#fff1a0'); body.addColorStop(0.6, '#ffc93a'); body.addColorStop(1, '#f28a18'); g.fillStyle = body; g.fillRect(0, 0, 900, 900);
  for (let i = 0; i < 1500; i++) { const t = seed(i) * 7, k = sqrt(seed(i + 3)) * R; g.fillStyle = i % 2 ? 'rgba(255,245,180,.11)' : 'rgba(230,110,10,.06)'; g.beginPath(); g.arc(C0 + cos(t) * k, C0 + sin(t) * k, 3 + 8 * seed(i + 9), 0, 7); g.fill(); }
  g.restore();
  return card(p, cv, r * 3.8, r * 3.8, x, y, z, { order: 1 });
}

// ── 실험 장치
import { seed as _s, ball, drop } from './parts-water.js';
const H = PI / 2;
export function glow(p, x, y, z, r, col = '255,214,110', a = 0.8, order = 6) {
  const [cv, g] = canvas2d(256, 256), gr = g.createRadialGradient(128, 128, 0, 128, 128, 126); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.35, `rgba(${col},${a * 0.5})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  return card(p, cv, 2 * r, 2 * r, x, y, z, { order });
}
export function bench(p, w, d, x = 0) {
  box(p, w, 0.24, d, matte(0xd9a766, { roughness: 0.6 }), x, -0.12, 0, 0.06);
  for (let i = 0; i < 9; i++) noSh(tube(p, Array.from({ length: 9 }, (_, k) => [x - w / 2 + 0.1 + (w - 0.2) * k / 8, 0.002, -d / 2 + 0.15 + (d - 0.3) * i / 8 + 0.035 * sin(k * 1.3 + i * 2.2)]), 0.006, matte(0xb98548)));
}
// 옆을 향한 백열전구 스탠드. (x, y)는 전구 가운데
export function bulbLamp(p, x, z, y = 1.55, { lit = true } = {}) {
  const dk = paint(0x34404c), st = metal(0xaab3bd, { roughness: 0.25 });
  lathe(p, [[0, 0], [0.62, 0], [0.66, 0.05], [0.62, 0.13], [0.3, 0.19], [0.1, 0.22], [0, 0.22]], dk, x - 0.95, 0, z);
  cyl(p, 0.065, 0.065, y - 0.1, st, x - 0.95, (y - 0.1) / 2 + 0.1, z, 24); ball(p, x - 0.95, y, z, 0.13, 0.13, 0.13, dk); line(p, [x - 0.95, y, z], [x - 0.6, y, z], st, 0.055);
  const s = grp(p, x - 0.45, y, z); s.rotation.z = -H;
  lathe(s, [[0, -0.2], [0.17, -0.2], [0.19, -0.16], [0.19, 0.14], [0.21, 0.18], [0.17, 0.18], [0.14, 0.14], [0, 0.14]], paint(0xeeeae0), 0, 0, 0);
  for (let i = 0; i < 4; i++) torus(s, 0.142, 0.018, metal(0xc6a45a, { roughness: 0.3 }), 0, 0.2 + i * 0.045, 0).rotation.x = H;
  cyl(s, 0.138, 0.138, 0.2, metal(0xc6a45a, { roughness: 0.3 }), 0, 0.28, 0, 40);
  const bulb = [[0.13, 0.37], [0.15, 0.48], [0.27, 0.66], [0.38, 0.86], [0.4, 1.02], [0.34, 1.21], [0.2, 1.33], [0, 1.37]];
  noSh(lathe(s, bulb, new THREE.MeshPhysicalMaterial({ color: lit ? 0xffeeb0 : 0xeef4f6, roughness: 0.06, transparent: true, opacity: lit ? 0.6 : 0.28, emissive: lit ? 0xffc94a : 0x000000, emissiveIntensity: lit ? 0.55 : 0, depthWrite: false }), 0, 0, 0)).renderOrder = 3;
  const wire = metal(0x6b6f76); line(s, [-0.05, 0.36, 0], [-0.1, 0.9, 0], wire, 0.012); line(s, [0.05, 0.36, 0], [0.1, 0.9, 0], wire, 0.012);
  noSh(tube(s, Array.from({ length: 60 }, (_, i) => [-0.1 + 0.2 * i / 59, 0.9 + 0.035 * sin(i * 0.9), 0.035 * cos(i * 0.9)]), 0.011, new THREE.MeshBasicMaterial({ color: lit ? 0xfff3c0 : 0x6b6f76, toneMapped: false })));
  tube(p, [[x - 1.0, 0.1, z - 0.55], [x - 1.5, 0.04, z - 0.7], [x - 2.1, 0.04, z - 0.5]], 0.035, matte(0x20262e));
  if (lit) glow(p, x + 0.42, y, z + 0.45, 1.05, '255,208,90', 0.62);
  return { bulb: [x + 0.42, y, z], bulbFront: [x + 0.92, y, z], lamp: [x - 0.95, y * 0.5, z] };
}
// 검은 알루미늄 컵 + 뚜껑 + 디지털 온도계(화면에 값 없음)
export function blackCup(p, x, z, { r = 0.6, h = 1.7, probe = true, liquid = false } = {}) {
  const al = new THREE.MeshStandardMaterial({ color: 0x2c3138, roughness: 0.34, metalness: 0.6 });
  lathe(p, [[0, 0.06], [r * 0.82, 0.04], [r * 0.9, 0], [r * 0.95, 0.05], [r, 0.16], [r, h - 0.08], [r * 1.05, h - 0.05], [r * 1.04, h]], al, x, 0, z);
  for (const y of [0.3, h - 0.3]) torus(p, r, 0.012, al, x, y, z).rotation.x = H;
  lathe(p, [[r * 1.06, h - 0.02], [r * 1.08, h + 0.06], [r, h + 0.12], [r * 0.3, h + 0.16], [0.11, h + 0.17], [0.11, h + 0.23], [0.06, h + 0.25], [0, h + 0.25]], new THREE.MeshStandardMaterial({ color: 0x32363c, roughness: 0.35, metalness: 0.55 }), x, 0, z);
  if (!probe) return { cup: [x, h * 0.5, z + r] };
  cyl(p, 0.07, 0.085, 0.14, matte(0x55606c), x, h + 0.3, z, 24); cyl(p, 0.035, 0.035, 0.75, metal(0xd6dde4, { roughness: 0.18 }), x, h + 0.7, z, 20);
  const y = h + 1.32; box(p, 0.95, 0.6, 0.24, paint(0xeef1f4), x, y, z, 0.1); box(p, 0.66, 0.3, 0.03, paint(0x9fbca6, { roughness: 0.2 }), x, y + 0.07, z + 0.12, 0.02); box(p, 0.5, 0.012, 0.005, matte(0xb6d0bb), x, y + 0.14, z + 0.138, 0.002);
  for (const k of [-0.2, 0.2]) cyl(p, 0.055, 0.055, 0.05, paint(k < 0 ? 0x2f6b4a : 0x8a95a1), x + k, y - 0.17, z + 0.12, 20).rotation.x = H;
  return { cup: [x, h * 0.55, z + r], cupLeft: [x - r, h * 0.55, z], lid: [x + r * 0.7, h + 0.12, z + 0.3], thermometer: [x, y, z + 0.14], probe: [x, h + 0.7, z] };
}
export function eqBox(p) {
  bench(p, 7.6, 2.3, -0.15);
  const l = bulbLamp(p, -1.55, 0), c = blackCup(p, 1.95, 0);
  return { ...l, ...c, gapL: [l.bulbFront[0], 0.02, 0.85], gapR: [1.35, 0.02, 0.85] };
}
// 투명 페트병: 바닥에 물, 병 안 액정 온도 띠, 뚜껑 자리에 간이 가압기
export function petBottle(p, x, z) {
  const g = grp(p, x, 0, z), R = 0.95;
  const prof = [[0, 0.12], [0.3, 0.1], [0.6, 0.0], [0.78, 0.0], [0.9, 0.1], [R, 0.32], [R, 1.0], [0.9, 1.12], [R, 1.24], [R, 2.0], [0.89, 2.25], [0.89, 2.55], [R, 2.8], [R, 3.55], [0.9, 3.95], [0.68, 4.35], [0.42, 4.68], [0.33, 4.88], [0.33, 5.12]];
  const pet = () => new THREE.MeshPhysicalMaterial({ color: 0xd8eef6, roughness: 0.04, transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
  noSh(lathe(g, prof, pet(), 0, 0, 0)).renderOrder = 4;
  for (const [y, r] of [[0.32, R], [1.24, R], [2.0, R], [2.8, R], [3.55, R], [0.96, R], [4.35, 0.68]]) noSh(torus(g, r, 0.012, glass(0x9fc9da, 0.55), 0, y, 0)).rotation.x = H;
  for (const s of [-1, 1]) noSh(tube(g, [[s * 0.82, 0.4, 0.5], [s * 0.82, 2, 0.5], [s * 0.78, 2.4, 0.44], [s * 0.82, 2.9, 0.5], [s * 0.82, 3.5, 0.5], [s * 0.6, 4.2, 0.34]], s < 0 ? 0.022 : 0.012, new THREE.MeshBasicMaterial({ color: s < 0 ? 0xffffff : 0x9fc4d6, transparent: true, opacity: 0.85 })));
  noSh(lathe(g, [[0, 0.15], [0.3, 0.13], [0.6, 0.04], [0.77, 0.04], [0.87, 0.13], [0.92, 0.3], [0.925, 0.55], [0, 0.55]], new THREE.MeshPhysicalMaterial({ color: 0x6fc0e8, roughness: 0.06, transparent: true, opacity: 0.55, depthWrite: false }), 0, 0, 0)).renderOrder = 2;
  noSh(cyl(g, 0.915, 0.915, 0.012, new THREE.MeshPhysicalMaterial({ color: 0xbfe6fa, roughness: 0.04, transparent: true, opacity: 0.85 }), 0, 0.55, 0));
  // 액정 온도 띠
  const s = grp(g, 0.25, 2.15, -0.15); s.rotation.z = -0.05; box(s, 0.34, 2.2, 0.035, matte(0x14181d), 0, 0, 0, 0.015);
  [0x4a2a20, 0x6a3a22, 0x2f6b3a, 0x2aa66a, 0x2b8fc4, 0x26508f, 0x1f2a55, 0x1c2030].forEach((c, i) => box(s, 0.25, 0.21, 0.01, matte(c, { roughness: 0.3 }), 0, 0.88 - i * 0.25, 0.024, 0.003));
  // 목 고리, 나사산, 간이 가압기
  const cap = paint(0x2f78c4), red = paint(0xd9483b);
  torus(g, 0.4, 0.05, pet(), 0, 4.9, 0).rotation.x = H; torus(g, 0.41, 0.045, cap, 0, 5.02, 0).rotation.x = H;
  lathe(g, [[0.4, 5.02], [0.45, 5.06], [0.45, 5.42], [0.41, 5.47], [0, 5.47]], cap, 0, 0, 0);
  for (let i = 0; i < 26; i++) { const a = i / 26 * 2 * PI; cyl(g, 0.022, 0.022, 0.34, cap, 0.45 * sin(a), 5.24, 0.45 * cos(a), 10); }
  lathe(g, [[0.25, 5.47], [0.27, 5.9], [0.31, 5.93], [0.31, 6.0], [0.2, 6.02], [0, 6.02]], paint(0xe9edf1), 0, 0, 0);
  cyl(g, 0.11, 0.11, 0.3, metal(0xc7ced6), 0, 6.16, 0, 28); lathe(g, [[0, 6.29], [0.34, 6.3], [0.37, 6.36], [0.34, 6.47], [0.18, 6.53], [0, 6.54]], red, 0, 0, 0);
  return { pump: [x + 0.36, 6.4, z], cap: [x + 0.45, 5.25, z], strip: [x + 0.25, 2.5, z - 0.1], water: [x + 0.4, 0.42, z + 0.8], body: [x - R, 3.1, z], air: [x - 0.3, 3.4, z], neck: [x, 4.9, z + 0.34] };
}
// 향 한 자루와 받침, 연기
export function incenseStick(p, x, z) {
  lathe(p, [[0, 0], [0.55, 0], [0.62, 0.08], [0.56, 0.2], [0.3, 0.22], [0.1, 0.27], [0, 0.27]], paint(0x8a5a3a), x, 0, z);
  const g = grp(p, x, 0.22, z); g.rotation.z = -0.16; cyl(g, 0.022, 0.022, 0.9, matte(0xc9a46c), 0, 0.45, 0, 12); cyl(g, 0.055, 0.055, 2.3, matte(0x6a4a34, { roughness: 0.95 }), 0, 1.95, 0, 20); cyl(g, 0.05, 0.057, 0.16, matte(0x9b938c), 0, 3.18, 0, 16);
  noSh(cyl(g, 0.058, 0.058, 0.09, new THREE.MeshBasicMaterial({ color: 0xff6a22, toneMapped: false }), 0, 3.07, 0, 16));
  const tip = [x + sin(0.16) * 3.25, 0.22 + cos(0.16) * 3.25, z]; glow(p, tip[0] - 0.02, tip[1] - 0.15, z + 0.1, 0.28, '255,120,40', 0.8);
  const W = 300, Hh = 900, [cv, c] = canvas2d(W, Hh); c.lineCap = 'round';
  for (let k = 0; k < 7; k++) { const off = (k - 3) * 5; for (const [lw, al, bl] of [[26, 0.06, 9], [7, 0.3, 2]]) { c.filter = `blur(${bl}px)`; c.beginPath(); for (let i = 0; i <= 60; i++) { const f = i / 60, px = W * 0.5 + off * f * 5 + 60 * f * sin(f * 9 + k * 0.45) + 14 * sin(f * 23 + k), py = Hh - 6 - f * (Hh - 80); c[i ? 'lineTo' : 'moveTo'](px, py); } const gr = c.createLinearGradient(0, Hh, 0, 0); gr.addColorStop(0, `rgba(120,132,146,${al * 1.6})`); gr.addColorStop(1, 'rgba(140,152,166,0)'); c.strokeStyle = gr; c.lineWidth = lw * (k === 3 ? 1.2 : 0.7); c.stroke(); } } c.filter = 'none';
  card(p, cv, 1.3, 3.9, tip[0], tip[1] + 1.93, z, { order: 5 });
  return { tip, smoke: [tip[0] + 0.2, tip[1] + 2.0, z], stick: [x + sin(0.16) * 1.6, 0.22 + cos(0.16) * 1.6, z] };
}

// ── 대기권 소품
const extr = (p, pts, th, mat, bevel = 0.02) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); const g = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3 }); g.translate(0, 0, -th / 2); return mesh(p, g, mat); };
export function airliner(p) {
  const white = paint(0xf4f6f9, { roughness: 0.28 }), blue = paint(0x2a68ad), gray = paint(0xb9c2cc), dk = paint(0x1f2b3a, { roughness: 0.15 });
  const f = grp(p, 0, 0, 0); f.rotation.x = 0.24; const prof = [[0, -3.3], [0.08, -3.24], [0.17, -2.9], [0.3, -2.3], [0.4, -1.6], [0.43, -0.9], [0.43, 1.9], [0.41, 2.4], [0.33, 2.85], [0.2, 3.12], [0.08, 3.24], [0, 3.26]];
  const body = lathe(f, prof, white, 0, 0, 0); body.rotation.z = -H; const g0 = body.geometry, a = g0.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i); if (y < -1.4) a.setX(i, a.getX(i) - 0.22 * ((-1.4 - y) / 1.9) ** 1.5); } g0.computeVertexNormals();
  for (const s of [-1, 1]) { line(f, [-1.5, -0.03, s * 0.425], [2.45, -0.03, s * 0.405], blue, 0.03); for (let i = 0; i < 24; i++) ball(f, -1.55 + i * 0.165, 0.11, s * 0.418, 0.036, 0.055, 0.015, dk);
    const w = extr(f, [[0, 0], [1.25, 0], [-0.55, 3.0], [-0.98, 3.0]], 0.07, gray, 0.025); w.position.set(-0.3, -0.18, s * 0.3); w.rotation.x = s * (H - 0.09); const tip = extr(f, [[-0.98, 3.0], [-0.55, 3.0], [-0.92, 3.18], [-1.1, 3.18]], 0.05, blue, 0.012); tip.position.copy(w.position); tip.rotation.copy(w.rotation);
    const t = extr(f, [[0, 0], [0.6, 0], [-0.3, 1.25], [-0.55, 1.25]], 0.045, gray, 0.015); t.position.set(-2.8, 0.14, s * 0.12); t.rotation.x = s * (H - 0.08);
    const e = grp(f, 0.22, -0.48, s * 1.18); lathe(e, [[0.12, -0.42], [0.17, -0.3], [0.23, 0.05], [0.245, 0.36], [0.23, 0.43], [0.19, 0.44], [0.17, 0.3], [0, 0.3]], white, 0, 0, 0).rotation.z = -H; torus(e, 0.215, 0.032, metal(0xc7ced8), 0.43, 0, 0).rotation.y = H; ball(e, 0.33, 0, 0, 0.1, 0.07, 0.07, metal(0x77808c)); box(f, 0.3, 0.2, 0.07, gray, 0.18, -0.31, s * 1.18, 0.02); }
  const fin = extr(f, [[0, 0], [1.3, 0], [-0.08, 1.35], [-0.62, 1.35]], 0.075, blue, 0.022); fin.position.set(-3.0, 0.25, 0);
  for (const s of [-1, 1]) { const q = box(f, 0.22, 0.13, 0.02, dk, 2.73, 0.18, s * 0.33, 0.008); q.rotation.y = s * 0.3; }
  ball(f, 2.86, 0.18, 0, 0.08, 0.07, 0.29, dk);
  return { nose: [3.26, 0, 0], tail: [-3.0, 1.55, 0] };
}
export function weatherBalloon(p) {
  const skin = new THREE.MeshPhysicalMaterial({ color: 0xf3eee4, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.1, sheen: 0.5 });
  lathe(p, [[0, 4.3], [0.1, 4.34], [0.11, 4.45], [0.3, 4.62], [0.72, 4.95], [1.12, 5.45], [1.3, 6.05], [1.26, 6.6], [1.02, 7.1], [0.6, 7.43], [0, 7.55]], skin, 0, 0, 0);
  torus(p, 0.1, 0.032, paint(0x2f6b4a), 0, 4.36, 0).rotation.x = H;
  const cord = matte(0x59636f); line(p, [0, 4.32, 0], [0, 3.6, 0], cord, 0.012);
  const chute = paint(0xe8632f, { side: THREE.DoubleSide }); lathe(p, [[0.55, 2.98], [0.52, 3.14], [0.4, 3.36], [0.22, 3.52], [0, 3.6]], chute, 0, 0, 0);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + 0.3; line(p, [0.54 * sin(a), 2.98, 0.54 * cos(a)], [0, 2.35, 0], cord, 0.008); }
  line(p, [0, 2.35, 0], [0, 1.25, 0], cord, 0.012);
  for (const s of [-1, 1]) line(p, [0, 1.25, 0], [s * 0.28, 0.82, 0.1], cord, 0.01);
  const b = grp(p, 0, 0.42, 0); b.rotation.y = -0.45; box(b, 0.72, 0.8, 0.5, paint(0xf7f8fa), 0, 0, 0, 0.07); box(b, 0.74, 0.16, 0.52, paint(0xd9483b), 0, 0.16, 0, 0.03); box(b, 0.3, 0.2, 0.02, paint(0x34404c), -0.1, -0.16, 0.26, 0.01); cyl(b, 0.05, 0.05, 0.03, metal(0xc7ced8), 0.2, -0.16, 0.26, 20).rotation.x = H;
  line(b, [0.26, 0.4, 0], [0.4, 0.95, 0], metal(0x8d98a5), 0.018); ball(b, 0.4, 0.97, 0, 0.04, 0.04, 0.04, metal(0x8d98a5)); line(b, [-0.2, -0.4, 0], [-0.2, -0.75, 0], metal(0x8d98a5), 0.015);
  return { balloon: [1.3, 6.05, 0], box: [0.45, 0.42, 0.3], chute: [0.55, 3.0, 0] };
}
export function meteor(p) {
  const W = 1200, Hh = 800, [cv, g] = canvas2d(W, Hh), hx = 190, hy = 620, tx = 1150, ty = 60, L = hypot(tx - hx, ty - hy), ux = (tx - hx) / L, uy = (ty - hy) / L;
  const trail = (wid, stops, len, blur) => { const ex = hx + ux * L * len, ey = hy + uy * L * len, gr = g.createLinearGradient(hx, hy, ex, ey); stops.forEach(([o, c]) => gr.addColorStop(o, c)); g.fillStyle = gr; g.filter = `blur(${blur}px)`; g.beginPath(); g.moveTo(hx - uy * wid, hy + ux * wid); g.lineTo(ex, ey); g.lineTo(hx + uy * wid, hy - ux * wid); g.arc(hx, hy, wid, Math.atan2(-ux, uy), Math.atan2(ux, -uy)); g.fill(); g.filter = 'none'; };
  trail(48, [[0, 'rgba(255,150,40,.8)'], [0.5, 'rgba(255,130,40,.3)'], [1, 'rgba(255,130,40,0)']], 1, 9);
  trail(25, [[0, 'rgba(255,205,60,1)'], [0.6, 'rgba(255,170,40,.55)'], [1, 'rgba(255,170,40,0)']], 0.82, 3);
  trail(11, [[0, 'rgba(255,255,235,1)'], [0.6, 'rgba(255,240,170,.8)'], [1, 'rgba(255,230,140,0)']], 0.5, 1);
  for (let i = 0; i < 60; i++) { const f = 0.05 + 0.6 * seed(i + 2), off = (seed(i * 3) - 0.5) * 110 * (0.3 + f); g.fillStyle = `rgba(255,${150 + floor(90 * seed(i))},50,${0.9 * (1 - f)})`; g.beginPath(); g.arc(hx + ux * L * f - uy * off, hy + uy * L * f + ux * off, 2 + 5 * seed(i + 7) * (1 - f), 0, 7); g.fill(); }
  const h = g.createRadialGradient(hx, hy, 0, hx, hy, 80); h.addColorStop(0, 'rgba(255,255,255,1)'); h.addColorStop(0.28, 'rgba(255,240,160,.95)'); h.addColorStop(1, 'rgba(255,170,40,0)'); g.fillStyle = h; g.fillRect(hx - 80, hy - 80, 160, 160);
  card(p, cv, 6, 4, 0, 0, 0);
  return { head: [-3 + 6 * hx / W, 2 - 4 * hy / Hh, 0], tail: [-3 + 6 * 0.8, 2 - 4 * 0.25, 0] };
}
export function aurora(p) {
  const W = 1400, Hh = 800, [cv, g] = canvas2d(W, Hh);
  const curtain = (base, amp, tall, x0, x1, sd, a) => { for (let x = x0; x < x1; x += 3) { const f = (x - x0) / (x1 - x0), fold = sin(f * 9 + sd) * 0.6 + sin(f * 23 + sd * 2) * 0.4, y = base + amp * fold, edge = ss(0, 0.14, f) * (1 - ss(0.84, 1, f)), ray = 0.45 + 0.55 * abs(sin(f * 61 + sd) * sin(f * 37 + 2)) + 0.2 * seed(x + sd), h = tall * (0.62 + 0.5 * seed(floor(x / 14) + sd)) * (0.8 + 0.2 * sin(f * 17));
      const gr = g.createLinearGradient(0, y + 22, 0, y - h); gr.addColorStop(0, 'rgba(70,255,170,0)'); gr.addColorStop(0.05, `rgba(60,235,150,${a * edge})`); gr.addColorStop(0.18, `rgba(40,200,120,${a * 0.85 * edge * ray})`); gr.addColorStop(0.55, `rgba(40,170,140,${a * 0.38 * edge * ray})`); gr.addColorStop(1, 'rgba(120,90,200,0)'); g.fillStyle = gr; g.fillRect(x, y - h, 4.2, h + 22); } };
  g.filter = 'blur(5px)'; curtain(470, 70, 430, 30, 1100, 1.3, 0.55); g.filter = 'blur(2px)'; curtain(640, 75, 470, 180, 1380, 4.1, 0.85); g.filter = 'none';
  card(p, cv, 7, 4, 0, 0, 0);
  return { curtain: [0.4, -0.9, 0] };
}
export function sat(p) {
  const gold = new THREE.MeshStandardMaterial({ color: 0xd6a53c, roughness: 0.34, metalness: 0.75 }), si = metal(0xc9d1da), dk = paint(0x2a3646), cell = new THREE.MeshStandardMaterial({ color: 0x1d3f86, roughness: 0.22, metalness: 0.4 });
  const g = grp(p, 0, 0, 0); g.rotation.set(0.18, -0.35, 0.16);
  box(g, 1.3, 1.5, 1.2, gold, 0, 0, 0, 0.08); for (let i = 0; i < 16; i++) { const x = -0.55 + 1.1 * seed(i), y = -0.65 + 1.3 * seed(i + 5); line(g, [x, y, 0.605], [x + 0.3 * (seed(i + 2) - 0.5), y + 0.3 * (seed(i + 3) - 0.5), 0.605], gold, 0.012); } box(g, 1.36, 0.12, 1.26, si, 0, 0.78, 0, 0.03); box(g, 1.36, 0.12, 1.26, si, 0, -0.78, 0, 0.03);
  for (const s of [-1, 1]) { line(g, [s * 0.65, 0, 0], [s * 1.15, 0, 0], si, 0.05); const w = grp(g, s * 2.35, 0, 0); w.rotation.x = -0.28; box(w, 2.35, 1.05, 0.05, si, 0, 0, 0, 0.012); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) box(w, 0.35, 0.3, 0.02, cell, -0.95 + i * 0.38, -0.33 + j * 0.33, 0.032, 0.006); }
  cyl(g, 0.28, 0.32, 0.4, dk, 0.1, -0.1, 0.78, 36).rotation.x = H; torus(g, 0.28, 0.035, si, 0.1, -0.1, 0.98); cyl(g, 0.22, 0.22, 0.02, new THREE.MeshStandardMaterial({ color: 0x2b5f9e, roughness: 0.05, metalness: 0.8 }), 0.1, -0.1, 0.98, 36).rotation.x = H;
  const d = grp(g, -0.15, 1.25, 0.1); d.rotation.x = -0.5; lathe(d, [[0, 0], [0.2, 0.03], [0.45, 0.13], [0.62, 0.28], [0.65, 0.3], [0.6, 0.31], [0.42, 0.19], [0.18, 0.09], [0, 0.07]], paint(0xf1f4f7, { side: THREE.DoubleSide }), 0, 0, 0); line(d, [0, 0.07, 0], [0, 0.55, 0], si, 0.02); ball(d, 0, 0.57, 0, 0.05, 0.05, 0.05, dk); line(g, [-0.15, 0.8, 0], [-0.15, 1.25, 0.1], si, 0.05);
  line(g, [0.45, 0.8, -0.3], [0.7, 1.7, -0.4], si, 0.018); ball(g, 0.7, 1.72, -0.4, 0.045, 0.045, 0.045, si);
  return { body: [0, 0, 0.7] };
}

// ── 여는 장면: 들판에 다가오는 적란운
const EL = 0.3;
function openSky() {
  const W = 1960, Hh = 1240, [cv, g] = canvas2d(W, Hh);
  const v = (stops) => { const gr = g.createLinearGradient(0, 0, 0, Hh); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
  g.fillStyle = v([[0, '#2f7fd4'], [0.55, '#78b7ec'], [0.85, '#c4e4f8'], [1, '#e9f5fc']]); g.fillRect(0, 0, W, Hh);
  const [c2, q] = canvas2d(W, Hh), gr = q.createLinearGradient(0, 0, 0, Hh); [[0, '#3f4a63'], [0.45, '#66748c'], [0.8, '#8b98a8'], [1, '#aab4bd']].forEach(([o, c]) => gr.addColorStop(o, c)); q.fillStyle = gr; q.fillRect(0, 0, W, Hh);
  q.globalCompositeOperation = 'destination-in'; const m = q.createLinearGradient(W * 0.36, 0, W * 0.82, Hh * 0.2); m.addColorStop(0, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = m; q.fillRect(0, 0, W, Hh); g.drawImage(c2, 0, 0);
  const hill = (base, amp, sd, left, right, dots) => { const y = x => base - amp * (0.55 * sin(x * 0.0042 + sd) + 0.3 * sin(x * 0.0113 + sd * 3) + 0.15 * sin(x * 0.031 + sd * 7)); const gr2 = g.createLinearGradient(W * 0.25, 0, W * 0.8, 0); gr2.addColorStop(0, left); gr2.addColorStop(1, right); g.fillStyle = gr2; g.beginPath(); g.moveTo(0, Hh); for (let x = 0; x <= W; x += 6) g.lineTo(x, y(x)); g.lineTo(W, Hh); g.fill();
    for (let i = 0; i < dots; i++) { const x = seed(sd * 100 + i) * W, k = seed(sd * 50 + i * 3), yy = y(x) + 6 + k * k * (Hh - y(x)); g.fillStyle = i % 2 ? 'rgba(20,50,40,.14)' : 'rgba(215,240,190,.10)'; g.beginPath(); g.ellipse(x, yy, 9 + 9 * seed(i), 6 + 5 * seed(i + 2), 0, 0, 7); g.fill(); } };
  hill(Hh - 150, 70, 1.3, '#66778a', '#9cc0cf', 0); hill(Hh - 75, 48, 3.9, '#47604f', '#7ea876', 900);
  return cv;
}
function openGround(z0, z1, W) {
  const ppu = 170, [cv, g] = canvas2d(round(W * ppu), round((z1 - z0) * ppu)), X = x => (x + W / 2) * ppu, Z = z => (z - z0) * ppu;
  g.fillStyle = '#8bb256'; g.fillRect(0, 0, cv.width, cv.height);
  const poly = pts => { g.beginPath(); pts.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Z(z))); g.closePath(); };
  const field = (pts, col, row, ang, gap, lw) => { poly(pts); g.fillStyle = col; g.fill(); g.save(); g.clip(); g.strokeStyle = row; g.lineWidth = lw * ppu; const xs = pts.map(a => a[0]), zs = pts.map(a => a[1]), cx = (min(...xs) + max(...xs)) / 2, cz = (min(...zs) + max(...zs)) / 2;
    for (let x = -9; x <= 9; x += gap) { g.beginPath(); g.moveTo(X(cx + x + ang * 6), Z(cz - 6)); g.lineTo(X(cx + x - ang * 6), Z(cz + 6)); g.stroke(); } g.restore(); poly(pts); g.strokeStyle = '#a98d5c'; g.lineWidth = 0.09 * ppu; g.stroke(); g.strokeStyle = 'rgba(88,128,52,.8)'; g.lineWidth = 0.035 * ppu; g.stroke(); };
  field([[-5.2, 6], [-1.2, 6], [-1.5, 4.5], [-5.2, 4.5]], '#6f9c3f', 'rgba(46,92,30,.75)', 0.12, 0.24, 0.085);
  field([[-1.0, 6], [5.2, 6], [5.2, 4.5], [-1.3, 4.5]], '#e0bc52', 'rgba(150,112,30,.5)', -0.16, 0.2, 0.07);
  field([[-5.2, 2.75], [-0.7, 2.75], [-0.2, 0.3], [-5.2, 0.3]], '#7fae44', 'rgba(52,100,32,.7)', 0.18, 0.23, 0.08);
  field([[-0.45, 2.75], [2.55, 2.75], [2.2, 0.3], [0.05, 0.3]], '#96bd48', 'rgba(70,112,32,.65)', -0.05, 0.21, 0.07);
  field([[2.8, 2.75], [5.2, 2.75], [5.2, 0.3], [2.45, 0.3]], '#d9b24a', 'rgba(140,104,28,.55)', -0.2, 0.19, 0.065);
  field([[-5.2, 0.05], [-0.15, 0.05], [0.1, -1.9], [-5.2, -1.9]], '#b08a58', 'rgba(92,66,38,.6)', 0.3, 0.2, 0.08);
  field([[0.15, 0.05], [5.2, 0.05], [5.2, -1.2], [0.4, -1.2]], '#85b24a', 'rgba(52,96,32,.6)', -0.3, 0.19, 0.06);
  field([[-5.2, -2.15], [-0.2, -2.15], [0.2, -4.2], [-5.2, -4.2]], '#93b552', 'rgba(62,100,36,.55)', 0.1, 0.17, 0.055);
  field([[-5.2, -4.4], [5.2, -4.4], [5.2, -6], [-5.2, -6]], '#a4bd60', 'rgba(90,110,40,.45)', 0.4, 0.14, 0.045);
  // 길: 앞을 가로지르는 길과 마을로 가는 흙길
  const road = (pts, w0, w1, col) => { for (let k = 0; k < 2; k++) for (let i = 0; i < 80; i++) { const at = t => { const s = t * (pts.length - 1), j = min(floor(s), pts.length - 2), f = s - j, a = pts[j], b = pts[j + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }; const a = at(i / 80), b = at((i + 1) / 80), w = w0 + (w1 - w0) * i / 80; g.strokeStyle = k ? col : '#8f7a52'; g.lineWidth = (k ? w : w + 0.1) * ppu; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(a[0]), Z(a[1])); g.lineTo(X(b[0]), Z(b[1])); g.stroke(); } };
  road([[-5.4, 3.75], [-1.5, 3.55], [1.5, 3.65], [5.4, 3.45]], 1.05, 1.05, '#cfb98e');
  road([[-0.3, 3.3], [-0.55, 2.2], [0.0, 0.2], [0.55, -1.3], [2.0, -2.6], [1.6, -4.2], [0.9, -6]], 0.42, 0.14, '#d6c299');
  for (let i = 0; i < 9000; i++) { const x = seed(i + 1) * cv.width, y = seed(i * 3 + 2) * cv.height; g.fillStyle = i % 2 ? 'rgba(40,66,24,.13)' : 'rgba(255,246,200,.10)'; g.beginPath(); g.arc(x, y, 1.5 + 4 * seed(i * 7), 0, 7); g.fill(); }
  // 구름 그늘
  const sh = g.createLinearGradient(X(-1.6), 0, X(2.6), Z(2)); sh.addColorStop(0, 'rgba(30,45,75,.5)'); sh.addColorStop(1, 'rgba(30,45,75,0)'); g.fillStyle = sh; g.fillRect(0, 0, cv.width, cv.height);
  const far = g.createLinearGradient(0, 0, 0, 2.6 * ppu); far.addColorStop(0, 'rgba(176,206,214,.6)'); far.addColorStop(1, 'rgba(176,206,214,0)'); g.fillStyle = far; g.fillRect(0, 0, cv.width, 2.6 * ppu);
  return cv;
}
function bikeChild(p, x, y, z, s, turn) {
  const g = grp(p, x, y, z); g.scale.setScalar(s); g.rotation.y = turn;
  const tire = matte(0x262b31), rim = metal(0xc9d1da), frame = paint(0x2a68ad), dk = matte(0x30363d);
  for (const wx of [-0.82, 0.88]) { torus(g, 0.46, 0.065, tire, wx, 0.52, 0); torus(g, 0.4, 0.022, rim, wx, 0.52, 0); for (let i = 0; i < 12; i++) { const a = i / 12 * PI; line(g, [wx - 0.4 * cos(a), 0.52 - 0.4 * sin(a), 0], [wx + 0.4 * cos(a), 0.52 + 0.4 * sin(a), 0], rim, 0.007); } cyl(g, 0.06, 0.06, 0.16, dk, wx, 0.52, 0, 16).rotation.x = H; }
  const bb = [-0.08, 0.5, 0], seat = [-0.36, 1.12, 0], head = [0.58, 1.14, 0];
  for (const [a, b] of [[[-0.82, 0.52, 0], bb], [bb, seat], [[-0.82, 0.52, 0], seat], [seat, head], [bb, head], [head, [0.88, 0.52, 0]], [head, [0.52, 1.42, 0]]]) line(g, a, b, frame, 0.04);
  line(g, [0.52, 1.42, -0.3], [0.52, 1.42, 0.3], dk, 0.035); box(g, 0.3, 0.09, 0.18, dk, -0.38, 1.17, 0, 0.04); torus(g, 0.14, 0.025, rim, ...bb);
  for (const [px, py, pz] of [[0.08, 0.32, 0.2], [-0.24, 0.68, -0.2]]) { line(g, bb, [px, py, pz], dk, 0.025); box(g, 0.18, 0.04, 0.12, dk, px, py, pz, 0.01); }
  box(g, 0.34, 0.26, 0.36, matte(0xb58a55), 0.95, 1.12, 0, 0.05);
  const inner = grp(g, 0, 0, 0); inner.rotation.y = H;
  A.child(inner, 0, 0, { shirt: 0xe4572e, hip: [0, 1.3, -0.34], chest: [0, 1.88, -0.08], head: [0, 2.46, 0.04], hands: [[-0.3, 1.45, 0.52], [0.3, 1.45, 0.52]], feet: [[-0.2, 0.42, 0.08], [0.2, 0.76, -0.24]], knees: [[-0.22, 0.94, 0.14], [0.22, 1.22, 0.16]], bag: false });
  return g;
}
export function openScene(p) {
  const Wd = 10.6, z0 = -6, z1 = 6.4, c = cos(EL), s = sin(EL);
  const hgt = (x, z) => 0.012 * sin(x * 3 + z * 2);
  const t = new THREE.CanvasTexture(openGround(z0, z1, Wd)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const gm = mesh(p, new THREE.PlaneGeometry(Wd, z1 - z0), matte(0xffffff, { map: t, roughness: 0.95 }), 0, 0, (z0 + z1) / 2); gm.rotation.x = -H;
  // 화면 높이 v에 세우는 판
  const Y = (v, z) => (v + z * s) / c;
  const flatCard = (cv, x, v0, v1, w, z, o) => card(p, cv, w, v1 - v0, x, Y((v0 + v1) / 2, z), z, { face: [0, EL], ...o });
  const sky = flatCard(openSky(), 0, 1.45, 8.0, Wd, -6.05, { order: 0, depth: true }); sky.material.transparent = false;
  cloudAt(p, 'ns', -3.0, Y(6.0, -5.9), -5.9, 6.6, { sd: 9, px: 150, order: 1, face: [0, EL] });
  cloudAt(p, 'cb', -2.0, Y(2.9, -5.6), -5.6, 6.5, { sd: 3, px: 170, order: 2, face: [0, EL], o: { rect: [-2.8, -0.3, 5.1, 5.2] } });
  cloudAt(p, 'cu', 3.5, Y(3.2, -5.9), -5.9, 1.7, { sd: 4, px: 110, order: 1, face: [0, EL] });
  cloudAt(p, 'cu', 2.2, Y(6.0, -5.9), -5.9, 1.0, { sd: 7, px: 80, order: 1, face: [0, EL] });
  rainSheet(p, -2.45, Y(2.24, -4.3), -4.3, 4.2, 2.15, { n: 900, lean: 0.22, a: 0.75, veil: 0.4, sd: 3, face: [0, EL], order: 3 });
  // 마을과 나무
  const hs = (x, z, sc, roof, turn) => A.house(p, x, 0, z, sc, { roof, turn });
  hs(2.55, -2.7, 0.62, 0xb4512e, -0.4); hs(3.55, -2.4, 0.56, 0x3f6f8f, 0.25); hs(3.05, -3.5, 0.5, 0x4f7a46, 0.1); hs(4.25, -3.1, 0.5, 0xc4702f, -0.2); hs(1.1, -3.3, 0.45, 0x3f6f8f, 0.5);
  [[2.0, -2.9, 0.62, 0], [4.55, -2.2, 0.8, 0], [4.0, -4.0, 0.7, 1], [2.4, -4.2, 0.55, 1], [0.6, -4.4, 0.42, 0], [-0.6, -4.3, 0.4, 1], [-3.9, -4.3, 0.45, 0], [-4.5, -4.1, 0.5, 1], [4.8, -5.0, 0.55, 0], [-1.9, -5.3, 0.35, 1], [3.3, -5.2, 0.4, 0]].forEach(([x, z, sc, k]) => A.tree(p, x, 0, z, sc, k));
  A.tree(p, 4.0, 0, 0.55, 1.5, 0); A.tree(p, -4.3, 0, 0.2, 1.1, 0); A.tree(p, -3.75, 0, -0.1, 0.8, 1);
  // 전봇대와 전선
  const poles = [[-4.0, 2.95, 1], [-1.6, 2.95, 1], [1.4, 2.95, 1], [4.4, 2.95, 1]], wm = matte(0x3a4048);
  for (const [x, z] of poles) { cyl(p, 0.035, 0.05, 1.75, matte(0x8a7a66), x, 0.875, z, 14); box(p, 0.06, 0.05, 0.4, matte(0x6e604f), x, 1.68, z, 0.01); }
  for (let i = 0; i < 3; i++) for (const k of [-0.16, 0.16]) noSh(tube(p, Array.from({ length: 13 }, (_, j) => { const f = j / 12; return [poles[i][0] + (poles[i + 1][0] - poles[i][0]) * f, 1.72 - 0.16 * 4 * f * (1 - f), poles[i][1] + k]; }), 0.006, wm));
  bikeChild(p, 1.25, 0, 3.65, 0.72, 0);
  A.grass(p, [-4.9, 4.9, 4.15, 4.42], { n: 900, size: 0.11 }); A.grass(p, [-4.9, 4.9, 2.95, 3.1], { n: 700, size: 0.09 }); A.grass(p, [-4.9, 4.9, 6.0, 6.3], { n: 700, size: 0.14 });
  for (let i = 0; i < 46; i++) { const x = -4.6 + 9.2 * seed(i + 5), z = 4.3 + 0.14 * seed(i + 9); cyl(p, 0.006, 0.006, 0.16, matte(0x4c7f3a), x, 0.08, z, 8); ball(p, x, 0.17, z, 0.035, 0.025, 0.035, matte(i % 3 ? 0xfdfaf0 : 0xf3c93b)); }
  return { cloud: [-2.0, Y(5.5, -5.6), -5.6], rain: [-2.6, Y(2.2, -4.3), -4.3], clear: [3.0, Y(5.0, -6), -6], child: [1.25, 1.2, 3.65] };
}

// ── 눈 결정, 얼음 알갱이, 물방울
const ICE = () => new THREE.MeshPhysicalMaterial({ color: 0xe4f6ff, roughness: 0.06, metalness: 0.05, clearcoat: 1, transparent: true, opacity: 0.84, emissive: 0x3f8fc4, emissiveIntensity: 0.28 });
const hexPts = R => Array.from({ length: 6 }, (_, i) => [R * cos(i * PI / 3 + PI / 6), R * sin(i * PI / 3 + PI / 6)]);
export function iceHex(p) {
  const g = grp(p, 0, 0, 0); g.rotation.set(0.45, -0.3, 0.1);
  extr(g, hexPts(1.3), 0.45, ICE(), 0.09);
  const hi = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), mid = new THREE.MeshBasicMaterial({ color: 0x6fb4e0, toneMapped: false });
  for (const [R, m, t] of [[0.82, mid, 0.022], [0.42, hi, 0.018]]) { const q = hexPts(R); q.forEach((a, i) => noSh(line(g, [a[0], a[1], 0.33], [q[(i + 1) % 6][0], q[(i + 1) % 6][1], 0.33], m, t))); }
  hexPts(1.28).forEach(([x, y]) => noSh(line(g, [0, 0, 0.33], [x, y, 0.33], mid, 0.012)));
  return { center: [0, 0, 0.4] };
}
export function snowflake(p) {
  const g = grp(p, 0, 0, 0), m = new THREE.MeshPhysicalMaterial({ color: 0xcdeeff, roughness: 0.06, metalness: 0.1, clearcoat: 1, emissive: 0x2f7fc0, emissiveIntensity: 0.34 });
  extr(g, hexPts(0.38), 0.16, m, 0.05);
  for (let i = 0; i < 6; i++) { const a = grp(g, 0, 0, 0); a.rotation.z = i * PI / 3; line(a, [0, 0.2, 0], [0, 1.6, 0], m, 0.07); mesh(a, new THREE.ConeGeometry(0.11, 0.3, 6), m, 0, 1.72, 0); for (const [y, L] of [[0.62, 0.45], [1.02, 0.55], [1.36, 0.28]]) for (const s of [-1, 1]) { line(a, [0, y, 0], [s * L * 0.82, y + L * 0.55, 0], m, 0.048); mesh(a, new THREE.ConeGeometry(0.048, 0.13, 6), m, s * L * 0.85, y + L * 0.57, 0).rotation.z = -s * 0.98; } }
  return { center: [0, 0, 0.1] };
}
export function droplet(p) {
  const prof = Array.from({ length: 25 }, (_, i) => { const a = -H + PI * i / 24; return [cos(a), sin(a)]; });
  lathe(p, prof, new THREE.MeshPhysicalMaterial({ color: 0x69b4ee, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.82 }), 0, 0, 0, 80);
  glow(p, -0.38, 0.42, 1.1, 0.36, '255,255,255', 1);
  glow(p, -0.62, 0.06, 1.1, 0.12, '255,255,255', 1);
  glow(p, 0.3, -0.45, 1.02, 0.55, '215,245,255', 0.8);
  return { center: [0, 0, 1] };
}

// ── 둥근 네모 그림판(작은 장면 칸)
function panel(p, w, h, draw, z = -1) {
  const ppu = 220, [cv, g] = canvas2d(round(w * ppu), round(h * ppu)), r = 34;
  g.beginPath(); g.roundRect(0, 0, cv.width, cv.height, r); g.clip(); draw(g, cv.width, cv.height);
  return card(p, cv, w, h, 0, 0, z, { order: 0 });
}
const vgrad = (g, H_, stops) => { const gr = g.createLinearGradient(0, 0, 0, H_); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
const ridge = (g, W, Hh, base, amp, sd, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, Hh); for (let x = 0; x <= W; x += 4) g.lineTo(x, base - amp * (0.55 * sin(x * 0.011 + sd) + 0.3 * sin(x * 0.027 + sd * 3) + 0.15 * sin(x * 0.071 + sd * 7))); g.lineTo(W, Hh); g.fill(); };
const stars = (g, W, Hh, n) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(255,250,225,${0.25 + 0.7 * seed(i + 1)})`; g.beginPath(); g.arc(seed(i * 3 + 2) * W, seed(i * 7 + 4) * Hh, 0.8 + 2.4 * seed(i * 5) ** 4, 0, 7); g.fill(); } };
const PW = 4, PH = 4.8;
export function sceneMeteor(p) {
  panel(p, PW, PH, (g, W, Hh) => { g.fillStyle = vgrad(g, Hh, [[0, '#0c1433'], [0.6, '#1c2a5c'], [1, '#40568a']]); g.fillRect(0, 0, W, Hh); stars(g, W, Hh * 0.8, 170); ridge(g, W, Hh, Hh * 0.88, 34, 1, '#1a2740'); ridge(g, W, Hh, Hh * 0.95, 22, 4, '#0e1626'); });
  const g1 = grp(p, 0.25, 0.55, 0); g1.scale.setScalar(0.62); meteor(g1);
  return { meteor: [-0.9, -0.4, 0] };
}
export function sceneAurora(p) {
  panel(p, PW, PH, (g, W, Hh) => { g.fillStyle = vgrad(g, Hh, [[0, '#0a1230'], [0.65, '#142650'], [1, '#2b4a6c']]); g.fillRect(0, 0, W, Hh); stars(g, W, Hh * 0.75, 140); ridge(g, W, Hh, Hh * 0.86, 40, 2.2, '#8ea6c4'); ridge(g, W, Hh, Hh * 0.94, 26, 5.1, '#c4d6ea');
    for (let i = 0; i < 16; i++) { const x = seed(i + 3) * W, y = Hh * (0.9 + 0.08 * seed(i)), s = 24 + 26 * seed(i + 8); g.fillStyle = '#13283a'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x, y - s * (1.6 - k * 0.35)); g.lineTo(x - s * (0.28 + 0.1 * k), y - s * (0.8 - k * 0.38)); g.lineTo(x + s * (0.28 + 0.1 * k), y - s * (0.8 - k * 0.38)); g.fill(); } } });
  const a = grp(p, 0, 0.35, -0.5); a.scale.set(0.54, 0.8, 1); aurora(a);
  return { aurora: [0, 0.3, 0] };
}
export function sceneRain(p) {
  panel(p, PW, PH, (g, W, Hh) => { g.fillStyle = vgrad(g, Hh, [[0, '#7f93ad'], [0.6, '#b6c6d8'], [1, '#d9e4ee']]); g.fillRect(0, 0, W, Hh);
    const hill = (pts, col) => { g.fillStyle = col; g.beginPath(); smooth(pts, 80).forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * W, y * Hh + 4 * sin(x * 90) + 3 * sin(x * 41))); g.lineTo(W, Hh); g.lineTo(0, Hh); g.fill(); };
    hill([[0, 0.8], [0.22, 0.66], [0.34, 0.7], [0.62, 0.55], [0.7, 0.57], [0.86, 0.68], [1, 0.64]], '#6f8b8c'); hill([[0, 0.76], [0.14, 0.7], [0.38, 0.82], [0.55, 0.78], [0.8, 0.85], [1, 0.8]], '#547a5a'); ridge(g, W, Hh, Hh * 0.9, 24, 3, '#7a9e4c');
    for (let i = 0; i < 40; i++) { const x = seed(i + 3) * W, y = Hh * (0.9 + 0.09 * seed(i)); g.fillStyle = i % 2 ? '#3f6a3c' : '#4d7b40'; g.beginPath(); g.ellipse(x, y, 13 + 9 * seed(i + 5), 17 + 10 * seed(i + 7), 0, 0, 7); g.fill(); } });
  cloudAt(p, 'cb', -0.35, 0.1, 0, 3.0, { sd: 6, px: 130, order: 3 });
  rainSheet(p, -0.25, -0.82, 0.2, 2.7, 1.85, { n: 260, a: 0.85, veil: 0.4 });
  return { cloud: [0, 1.3, 0], rain: [-0.2, -0.6, 0.2] };
}
export function sceneOzone(p) {
  panel(p, PW, PH, (g, W, Hh) => { g.fillStyle = vgrad(g, Hh, [[0, '#060b20'], [1, '#101b3c']]); g.fillRect(0, 0, W, Hh); stars(g, W, Hh * 0.55, 90);
    const cx = W / 2, cy = Hh * 1.62, R = Hh * 1.0;
    const atm = g.createRadialGradient(cx, cy, R, cx, cy, R * 1.24); atm.addColorStop(0, 'rgba(150,215,255,.95)'); atm.addColorStop(0.3, 'rgba(70,150,235,.5)'); atm.addColorStop(1, 'rgba(40,90,200,0)'); g.fillStyle = atm; g.beginPath(); g.arc(cx, cy, R * 1.24, 0, 7); g.fill();
    g.strokeStyle = 'rgba(190,140,255,.45)'; g.lineWidth = Hh * 0.055; g.filter = 'blur(6px)'; g.beginPath(); g.arc(cx, cy, R * 1.12, PI, 2 * PI); g.stroke(); g.filter = 'none';
    g.strokeStyle = 'rgba(222,196,255,.95)'; g.lineWidth = Hh * 0.014; g.beginPath(); g.arc(cx, cy, R * 1.12, PI, 2 * PI); g.stroke();
    const E = earthCanvas(1600), ed = E.getContext('2d').getImageData(0, 0, 1600, 800).data, cm = cloudMap(800), cd = cm.getContext('2d').getImageData(0, 0, 800, 400).data;
    const y0 = max(0, floor(cy - R)), im = g.getImageData(0, y0, W, Hh - y0), T = -6 * PI / 180;
    for (let j = 0; j < Hh - y0; j++) for (let i = 0; i < W; i++) { const u = (i - cx) / R, v = (cy - (y0 + j)) / R, q = u * u + v * v; if (q > 1) continue; const w = sqrt(1 - q), Y3 = v * cos(T) + w * sin(T), Z3 = w * cos(T) - v * sin(T), lat = Math.asin(Y3), lon = Math.atan2(u, Z3) + 120 * PI / 180, fx = ((lon / (2 * PI) + 0.5) % 1 + 1) % 1, fy = 0.5 - lat / PI, a = (min(799, floor(fy * 800)) * 1600 + floor(fx * 1600)) * 4, b = (min(399, floor(fy * 400)) * 800 + floor(fx * 800)) * 4, al = cd[b + 3] / 255 * 0.5, sh = 0.62 + 0.38 * sqrt(w), k = (j * W + i) * 4, edge = (1 - w) ** 3; for (let c = 0; c < 3; c++) { const col = (ed[a + c] * (1 - al) + 255 * al) * sh; im.data[k + c] = col * (1 - edge) + [150, 215, 255][c] * edge; } im.data[k + 3] = 255; }
    g.putImageData(im, 0, y0); });
  return { ozone: [0, PH / 2 - PH * (1.62 - 1.12), 0], earth: [0, -1.6, 0] };
}

// ── 비행기와 뭉게구름
export function d1Plane(p) {
  const W = 9.6, Hh = 4.8;
  panel(p, W, Hh, (g, cw, ch) => { g.fillStyle = vgrad(g, ch, [[0, '#3f8fdd'], [0.7, '#9fd0f2'], [1, '#dff1fb']]); g.fillRect(0, 0, cw, ch); ridge(g, cw, ch, ch * 0.86, 30, 1.7, '#8fb4bf'); ridge(g, cw, ch, ch * 0.92, 22, 4.4, '#7ba866'); ridge(g, cw, ch, ch * 0.975, 14, 2.4, '#629552');
    for (let i = 0; i < 70; i++) { g.fillStyle = i % 2 ? '#47773f' : '#d8b65a'; g.beginPath(); g.ellipse(seed(i + 3) * cw, ch * (0.93 + 0.07 * seed(i)), 8 + 16 * seed(i + 5), 5 + 8 * seed(i + 7), 0, 0, 7); g.fill(); } });
  cloudAt(p, 'cu', -2.3, -0.9, 0, 3.6, { sd: 1, order: 3 }); cloudAt(p, 'cu', 0.9, -0.65, -0.2, 2.8, { sd: 4, order: 2 }); cloudAt(p, 'cu', 3.45, -1.0, 0, 2.5, { sd: 8, order: 3 });
  const a = grp(p, 0.3, 1.25, 1); a.scale.setScalar(0.52); a.rotation.y = 0.12; airliner(a);
  return { plane: [0.3, 1.25, 1], cloud: [-2.3, -0.4, 0] };
}

// ── 생활 장면
import { thermometer } from './parts-m31-u01.js';
import { factory } from './parts-s42-u02.js';
import { solar, bike } from './parts-s42-u04.js';
import { heater } from './parts-s52-u02.js';
import { blob, ell, cap, chain, join, hand } from './parts-s51-u04.js';
const lawn = (p, w, d, h = () => 0, o = {}) => { A.land(p, { w, d, n: 150, h, base: -0.5, color: (x, z) => new THREE.Color(0x8fbc5c).lerp(new THREE.Color(0x679a43), cl(0.5 + 2.4 * A.fbm(x * 2.2, z * 2.2))), ...o }); A.grass(p, [-w / 2 + 0.1, w / 2 - 0.1, -d / 2 + 0.1, d / 2 - 0.1], { n: round(w * d * 90), h, size: 0.08 }); };
function sunAt(p, x, y, z, r) { return sun(p, x, y, z, r); }
export function d1Day(p) {
  lawn(p, 9, 3.2);
  sunAt(p, 0, 3.9, -1.4, 0.55);
  A.tree(p, -3.2, 0, -0.5, 1.9, 0); A.tree(p, -4.0, 0, 0.5, 0.9, 1); A.house(p, 2.9, 0, -0.7, 0.9, { turn: -0.3 }); A.tree(p, 4.0, 0, 0.1, 1.3, 1);
  cyl(p, 0.09, 0.11, 0.7, matte(0x8a5a33), 0.3, 0.35, 0.3, 16);
  const th = thermometer(p, 0.3, 0.45, 0.6, { len: 2.3, range: [0, 40], t: 29, r: 0.085, plate: true });
  for (let i = 0; i < 60; i++) { const x = -4 + 8 * seed(i + 3), z = 0.4 + 1.0 * seed(i + 9); cyl(p, 0.007, 0.007, 0.16, matte(0x4c7f3a), x, 0.08, z, 8); ball(p, x, 0.17, z, 0.045, 0.03, 0.045, matte(i % 3 ? 0xfdfaf0 : 0xf3c93b)); }
  return { sun: [0, 3.9, -1.4], thermometer: [0.3, 1.8, 0.6], ground: [-1.5, 0, 0.8] };
}
export function n1Cut(p) {
  const base = (x, w = 2.3) => { box(p, w, 0.14, 1.7, matte(0xdfe5ea), x, -0.07, 0, 0.06); };
  const xs = [-5.2, -2.6, 0, 2.6, 5.2]; xs.forEach(x => base(x));
  bike(p, xs[0], 0.1, 0.78, { color: 0x2a68ad });
  solar(p, xs[1], 0, 0, 1.05, { tilt: 0.75 });
  A.tree(p, xs[2], 0, 0, 1.55, 0); A.grass(p, [xs[2] - 0.8, xs[2] + 0.8, -0.6, 0.7], { n: 260, size: 0.09 });
  // 해안 제방
  const g = grp(p, xs[3], 0, 0); const sh = new THREE.Shape(); [[-0.55, 0], [-0.3, 0.95], [0.3, 0.95], [1.0, 0]].forEach(([a, b], i) => i ? sh.lineTo(a, b) : sh.moveTo(a, b)); const e = new THREE.ExtrudeGeometry(sh, { depth: 1.3, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }); mesh(g, e, matte(0xb9b6ae), -0.1, 0, -0.65);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5 - (j % 2); i++) box(g, 0.012, 0.21, 0.01, matte(0x8d8a83), -0.72 + 0.075 * j + i * 0.001, 0.14 + j * 0.23, -0.5 + i * 0.25 + (j % 2) * 0.12, 0.002);
  box(g, 0.66, 0.1, 1.36, matte(0xd3d0c8), -0.1, 1.0, 0, 0.03);
  box(g, 0.55, 0.42, 1.3, new THREE.MeshPhysicalMaterial({ color: 0x3b97c9, roughness: 0.08, transparent: true, opacity: 0.82 }), -0.85, 0.21, 0, 0.04);
  for (let i = 0; i < 9; i++) ball(g, -0.62, 0.43, -0.55 + i * 0.14, 0.07, 0.035, 0.08, matte(0xf4fbff));
  // 꺼진 전등
  const l = grp(p, xs[4], 0, 0), dk = paint(0x34404c);
  lathe(l, [[0, 0], [0.5, 0], [0.52, 0.08], [0.2, 0.16], [0, 0.16]], dk, 0, 0, 0); tube(l, [[0, 0.1, 0], [-0.3, 0.9, 0], [-0.25, 1.45, 0], [0.1, 1.75, 0], [0.32, 1.62, 0]], 0.05, metal(0x9aa5b1));
  const s = grp(l, 0.4, 1.5, 0); s.rotation.z = 0.5; lathe(s, [[0.56, -0.38], [0.53, -0.3], [0.3, 0.06], [0.14, 0.2], [0, 0.23]], paint(0x2f6b4a, { side: THREE.DoubleSide }), 0, 0, 0); ball(s, 0, -0.24, 0, 0.19, 0.2, 0.19, new THREE.MeshPhysicalMaterial({ color: 0xdfe4e8, roughness: 0.1, transparent: true, opacity: 0.75 }));
  return { bike: [xs[0], 1.0, 0.4], solar: [xs[1], 1.0, 0.4], tree: [xs[2], 1.5, 0.4], wall: [xs[3], 0.8, 0.7], lamp: [xs[4], 1.5, 0.4] };
}
export function n1Roof(p) {
  lawn(p, 9.4, 3.4);
  const g = grp(p, 0, 0, 0), wall = matte(0xf4e3c6); box(g, 4.2, 1.6, 1.9, wall, 0, 0.8, 0, 0.03);
  const sh = new THREE.Shape(); sh.moveTo(-1.25, 0); sh.lineTo(0, 1.3); sh.lineTo(1.25, 0); sh.lineTo(-1.25, 0); mesh(g, new THREE.ExtrudeGeometry(sh, { depth: 4.2, bevelEnabled: false }), wall, -2.1, 1.6, 0).rotation.y = H;
  const th = Math.atan2(1.3, 1.25), L = hypot(1.25, 1.3) + 0.2;
  for (const s of [-1, 1]) { const r = grp(g, 0, 2.9, 0); r.rotation.x = s * th; const q = grp(r, 0, 0.06, s * L / 2); box(q, 4.7, 0.08, L, matte(0x8d3a24), 0, 0, 0, 0.02); for (let j = 0; j < 8; j++) for (let i = 0; i < 16; i++) { const t = cyl(q, 0.13, 0.13, L / 8 + 0.05, matte((i + j) % 3 ? 0xb4512e : 0xc05c36), -2.2 + i * 0.293, 0.02, -L / 2 + L / 16 + j * L / 8, 16); t.rotation.x = H + s * 0.03; t.scale.z = 0.55; } }
  cyl(g, 0.09, 0.09, 4.75, matte(0x8d3a24), 0, 2.99, 0, 20).rotation.z = H;
  box(g, 0.6, 1.05, 0.04, matte(0x7b5535), -1.1, 0.53, 0.96, 0.02); ball(g, -0.92, 0.52, 1.0, 0.035, 0.035, 0.035, metal(0xd9b44a));
  for (const x of [0.15, 1.3]) { box(g, 0.78, 0.66, 0.05, paint(0xfbf8f0), x, 0.9, 0.96, 0.02); box(g, 0.66, 0.54, 0.05, paint(0x8fc3dc), x, 0.9, 0.98, 0.01); box(g, 0.05, 0.54, 0.02, paint(0xfbf8f0), x, 0.9, 1.01, 0.004); box(g, 0.66, 0.05, 0.02, paint(0xfbf8f0), x, 0.9, 1.01, 0.004); }
  A.tree(p, -3.6, 0, 0.1, 1.7, 0); A.tree(p, 3.5, 0, -0.3, 1.6, 1); A.tree(p, 4.1, 0, 0.6, 0.8, 0);
  return { roof: [0, 2.3, 0.62], roofL: [-1.3, 2.3, 0.62], roofR: [1.3, 2.3, 0.62], ridge: [0, 3.0, 0], house: [0, 0.8, 1.0] };
}
function wallClock(p, x, y, z, hour, minute) {
  const g = grp(p, x, y, z); cyl(g, 0.55, 0.55, 0.14, paint(0x34404c), 0, 0, 0, 60).rotation.x = H; cyl(g, 0.48, 0.48, 0.02, matte(0xfdfcf8), 0, 0, 0.075, 60).rotation.x = H;
  for (let i = 0; i < 12; i++) { const a = i * PI / 6, r = i % 3 ? 0.4 : 0.37; line(g, [r * sin(a), r * cos(a), 0.09], [0.44 * sin(a), 0.44 * cos(a), 0.09], matte(0x222831), i % 3 ? 0.01 : 0.02); }
  const hand_ = (a, L, t) => line(g, [0, 0, 0.11], [L * sin(a), L * cos(a), 0.11], matte(0x1d232b), t);
  hand_((hour + minute / 60) * PI / 6, 0.24, 0.032); hand_(minute * PI / 30, 0.36, 0.022); ball(g, 0, 0, 0.12, 0.04, 0.04, 0.02, paint(0xd9483b));
}
export function n1Balance(p) {
  const at = {};
  [-4.1, 4.1].forEach((x, k) => {
    bench(p, 6.6, 2.0, x);
    const l = bulbLamp(p, x - 1.2, 0, 1.3); const c = blackCup(p, x + 0.95, 0, { r: 0.52, h: 1.35, probe: false });
    cyl(p, 0.035, 0.035, 0.5, metal(0x8d98a5), x + 2.3, 0.25, -0.1, 16); cyl(p, 0.3, 0.34, 0.08, paint(0x34404c), x + 2.3, 0.04, -0.1, 30);
    thermometer(p, x + 2.3, 0.4, 0, { len: 2.4, range: [0, 50], t: 32, r: 0.09, plate: true });
    const probe = tube(p, [[x + 0.95, 1.55, 0], [x + 1.25, 1.95, 0.1], [x + 1.9, 1.2, 0.2], [x + 2.3, 0.45, 0.14]], 0.022, matte(0x6b747e));
    wallClock(p, x + 0.2, 3.35, -0.6, k ? 3 : 2, k ? 30 : 0);
    at['lamp' + k] = l.bulbFront; at['cup' + k] = [x + 0.95, 0.8, 0.55]; at['thermometer' + k] = [x + 2.3, 1.9, 0]; at['clock' + k] = [x + 0.2, 3.35, -0.55];
  });
  return at;
}
function cow(p, x, z, s, turn = 0) {
  const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = turn;
  const hide = (sd) => new THREE.MeshStandardMaterial({ roughness: 0.75, vertexColors: true });
  const paintCow = m => { m.traverse(o => { if (!o.isMesh) return; const a = o.geometry.attributes.position, col = []; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), n = A.fbm(X * 1.7 + Z * 1.1 + 3, Y * 1.9 + Z * 2.3), k = n > 0.06 && X < 0.85 ? 0.018 : 0.86; col.push(k, k, k * (k > 0.5 ? 0.95 : 1)); } o.geometry.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); o.material = hide(); }); };
  const body = grp(g, 0, 0, 0);
  const parts = [ell([0, 1.15, 0], [0.9, 0.55, 0.48]), ell([-0.55, 1.22, 0], [0.42, 0.52, 0.45]), cap([0.65, 1.25, 0], [1.12, 1.55, 0], 0.34, 0.2), ell([1.3, 1.6, 0], [0.3, 0.24, 0.23])];
  for (const [lx, lz] of [[-0.66, 0.28], [-0.45, -0.28], [0.55, 0.28], [0.72, -0.28]]) parts.push(chain([[lx, 1.0, lz * 0.9, 0.17], [lx + 0.02, 0.55, lz, 0.1], [lx, 0.12, lz, 0.085]], 0.04));
  blob(body, join(0.1, ...parts), [-1.2, -0.05, -0.65], [1.75, 2.0, 0.65], 0.04, hide()); paintCow(body);
  const pink = matte(0xeaa9a0), blk = matte(0x23262b);
  blob(g, ell([1.54, 1.49, 0], [0.19, 0.15, 0.18]), [1.3, 1.3, -0.22], [1.76, 1.68, 0.22], 0.025, pink);
  for (const k of [-1, 1]) { ball(g, 1.69, 1.52, k * 0.08, 0.025, 0.03, 0.035, matte(0x8d5a55)); ball(g, 1.42, 1.69, k * 0.17, 0.04, 0.045, 0.03, blk); const e = ball(g, 1.16, 1.75, k * 0.3, 0.07, 0.07, 0.15, blk); e.rotation.x = k * 0.4; tube(g, [[1.2, 1.8, k * 0.12], [1.24, 1.93, k * 0.17], [1.33, 1.98, k * 0.17]], 0.028, matte(0xe6dcc2)); }
  blob(g, ell([-0.3, 0.68, 0], [0.25, 0.16, 0.22]), [-0.6, 0.48, -0.26], [0, 0.88, 0.26], 0.025, pink);
  for (const [lx, lz] of [[-0.66, 0.28], [-0.45, -0.28], [0.55, 0.28], [0.72, -0.28]]) cyl(g, 0.09, 0.105, 0.13, blk, lx, 0.065, lz, 20);
  tube(g, [[-0.9, 1.4, 0], [-1.06, 1.05, 0.02], [-1.05, 0.62, 0.05]], 0.03, matte(0xeeeae0)); ball(g, -1.04, 0.52, 0.05, 0.07, 0.15, 0.07, blk);
}
export function n1Gas(p) {
  const W = 11, Hh = 4.6;
  const [cv, g] = canvas2d(1980, 828); g.beginPath(); g.roundRect(0, 0, 1980, 828, 44); g.clip(); g.fillStyle = vgrad(g, 828, [[0, '#8fa6bd'], [0.7, '#c3d2df'], [1, '#e1e9ef']]); g.fillRect(0, 0, 1980, 828); ridge(g, 1980, 828, 700, 60, 2.8, '#8ca6a4'); ridge(g, 1980, 828, 760, 40, 0.6, '#789b76'); card(p, cv, W, Hh, 0, 1.9, -1.9, { order: 0, face: [0, 0.22], depth: true });
  cloudAt(p, 'ns', -1.8, 2.75, -1.8, 5.2, { sd: 2, order: 1 }); cloudAt(p, 'ns', 2.9, 3.15, -1.8, 4.4, { sd: 7, order: 1 }); cloudAt(p, 'cu', 0.6, 2.6, -1.75, 2.0, { sd: 3, order: 2 });
  A.land(p, { w: W, d: 3.4, n: 200, h: () => 0, base: -0.45, color: (x, z) => x > -1.2 && x < 1.9 && z > -0.9 && z < 1.4 ? new THREE.Color(0x8a9c62).lerp(new THREE.Color(0x6f8f8a), cl(0.5 + 3 * A.fbm(x * 3, z * 3))) : new THREE.Color(0x8fbc5c).lerp(new THREE.Color(0x679a43), cl(0.5 + 2.4 * A.fbm(x * 2.2, z * 2.2))) });
  { const w = box(p, 3.05, 0.012, 2.28, new THREE.MeshPhysicalMaterial({ color: 0x6f9aa6, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.85 }), 0.35, 0.012, 0.23, 0.004); w.userData.noShadow = true; }
  factory(p, -3.7, 0, -0.4, 1.15, { smoke: false }); steam(p, -3.2 + 0.4, 2.55, -0.7, 1.7, 1.9, 11, '150,146,142', '120,118,116', 1.5); steam(p, -2.66 + 0.4, 2.1, -0.7, 1.4, 1.6, 29, '150,146,142', '120,118,116', 1.4);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 17; i++) { const x = -1.05 + i * 0.172 + 0.02 * seed(i * 9 + j), z = -0.75 + j * 0.28; for (let k = 0; k < 5; k++) line(p, [x, 0, z], [x + 0.07 * (k - 2) * 0.6, 0.2 + 0.06 * seed(i + j + k), z + 0.04 * (seed(k + i) - 0.5)], matte(k % 2 ? 0x76a83c : 0x8cbb48), 0.008); }
  for (const [a, b, c, d] of [[0.35, -0.98, 3.2, 0.14], [0.35, 1.45, 3.2, 0.14], [-1.25, 0.23, 0.14, 2.55], [1.93, 0.23, 0.14, 2.55]]) box(p, c, 0.09, d, matte(0xa88a5c), a, 0.03, b, 0.03);
  cow(p, 3.1, 0.55, 0.72, -0.25); cow(p, 4.25, -0.35, 0.66, PI + 0.3);
  A.grass(p, [2.1, 5.3, -1.4, 1.5], { n: 1500, size: 0.08 }); A.grass(p, [-5.3, -1.5, 0.5, 1.5], { n: 800, size: 0.08 });
  A.tree(p, -1.8, 0, -1.0, 0.8, 0); A.tree(p, 2.3, 0, -1.2, 0.95, 1); A.tree(p, 4.9, 0, -1.0, 0.8, 0);
  return { factory: [-3.6, 1.4, 0.3], paddy: [0.35, 0.3, 0.8], cow: [3.2, 1.1, 0.8], sky: [0, 3.4, -1.8] };
}

import { room } from './parts-s52-u02.js';
function rack(p, x, z) {
  const g = grp(p, x, 0, z), m = metal(0xbcc5ce, { roughness: 0.3 });
  for (const a of [-1.15, 1.15]) { line(g, [a, 0, -0.45], [a, 1.65, 0.45], m, 0.035); line(g, [a, 0, 0.45], [a, 1.65, -0.45], m, 0.035); }
  for (const [y, zz] of [[1.65, 0.45], [1.65, -0.45], [0.83, 0]]) line(g, [-1.2, y, zz], [1.2, y, zz], m, 0.028);
  const cloth = (cx, w, h, col, zz) => { const geo = new THREE.PlaneGeometry(w, h, 24, 30), a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i), v = a.getY(i); a.setZ(i, 0.035 * sin(u * 13) * (0.5 - v / h)); } geo.computeVertexNormals(); mesh(g, geo, matte(col, { side: THREE.DoubleSide, roughness: 0.95 }), cx, 1.66 - h / 2, zz); cyl(g, 0.045, 0.045, w, matte(col), cx, 1.66, zz, 16).rotation.z = H; };
  cloth(-0.68, 0.7, 1.05, 0xf4f1ea, 0.47); cloth(0.12, 0.66, 0.8, 0x5b93c9, 0.47); cloth(0.82, 0.5, 1.15, 0xe9a23b, 0.47);
}
export function d3Heater(p) {
  room(p, { w: 8.4, h: 4.2, d: 3.2 });
  heater(p, -2.8, 0, 0, 1.15, { on: true, turn: 0.25 }); glow(p, -2.6, 1.4, 0.9, 1.3, '255,150,70', 0.4);
  rack(p, 0.3, 0.1);
  box(p, 1.3, 0.09, 0.8, matte(0xb98355), 2.95, 1.0, 0, 0.03); for (const a of [-0.55, 0.55]) for (const b of [-0.3, 0.3]) box(p, 0.09, 1.0, 0.09, matte(0x8a5a33), 2.95 + a, 0.5, b, 0.01);
  thermometer(p, 2.95, 1.05, 0, { len: 1.9, range: [0, 40], t: 27, r: 0.08, plate: true });
  return { heater: [-2.8, 1.5, 0.5], laundry: [0.3, 1.2, 0.6], thermometer: [2.95, 2.2, 0.1] };
}
function steam(p, x, y, z, w, h, sd = 3, c1 = '255,255,255', c2 = '214,228,240', k = 1) {
  const [cv, g] = canvas2d(400, 600);
  for (let i = 0; i < 150; i++) { const f = seed(sd + i), cx = 200 + (seed(sd + i * 3) - 0.5) * (40 + 190 * f) + 30 * sin(f * 6), cy = 570 - f * 500, r = 18 + 60 * f * (0.5 + seed(i + 7)), gr = g.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, `rgba(${c1},${0.42 * k * (1 - f * 0.8)})`); gr.addColorStop(0.6, `rgba(${c2},${0.2 * k * (1 - f * 0.8)})`); gr.addColorStop(1, `rgba(${c2},0)`); g.fillStyle = gr; g.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
  return card(p, cv, w, h, x, y + h / 2, z, { order: 5 });
}
export function x2Room(p) {
  room(p, { w: 7.6, h: 4.2, d: 3.2 });
  const tbl = (x, w) => { box(p, w, 0.1, 0.95, matte(0xb98355), x, 0.95, 0, 0.03); for (const a of [-w / 2 + 0.1, w / 2 - 0.1]) for (const b of [-0.36, 0.36]) box(p, 0.09, 0.95, 0.09, matte(0x8a5a33), x + a, 0.47, b, 0.01); };
  tbl(-1.7, 1.7); tbl(2.5, 1.3);
  const h = grp(p, -1.7, 1.0, 0); lathe(h, [[0, 0], [0.42, 0], [0.5, 0.08], [0.52, 0.4], [0.46, 0.7], [0.3, 0.86], [0.14, 0.9], [0.13, 0.98], [0.09, 1.0], [0, 0.99]], paint(0xf2f5f8), 0, 0, 0);
  lathe(h, [[0.525, 0.13], [0.54, 0.16], [0.54, 0.3], [0.525, 0.33]], paint(0x4f9fd4), 0, 0, 0); ball(h, 0, 0.53, 0.5, 0.055, 0.055, 0.03, paint(0x3ac07a));
  steam(p, -1.7, 1.98, 0.1, 1.5, 2.1);
  thermometer(p, 2.5, 1.0, 0, { len: 1.9, range: [0, 40], t: 20, r: 0.08, plate: true });
  return { humidifier: [-1.7, 1.45, 0.5], steam: [-1.7, 2.8, 0.1], window: [1.0, 2.8, -1.55], thermometer: [2.5, 2.2, 0.1] };
}
export function d3Dew(p) {
  panel(p, 8.4, 4.2, (g, W, Hh) => { g.fillStyle = vgrad(g, Hh, [[0, '#dfe9d8'], [0.45, '#f6e6bd'], [1, '#86a95a']]); g.fillRect(0, 0, W, Hh); g.filter = 'blur(16px)'; for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${70 + 60 * seed(i)},${120 + 50 * seed(i + 1)},50,.5)`; g.lineWidth = 10 + 24 * seed(i + 2); g.beginPath(); const x = seed(i + 3) * W; g.moveTo(x, Hh + 20); g.quadraticCurveTo(x, Hh * 0.7, x + (seed(i + 4) - 0.5) * 260, Hh * (0.4 + 0.4 * seed(i + 5))); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,252,220,${0.25 + 0.4 * seed(i)})`; g.beginPath(); g.arc(seed(i + 9) * W, seed(i + 19) * Hh * 0.75, 10 + 34 * seed(i + 29), 0, 7); g.fill(); } g.filter = 'none'; }, -1.2);
  const water = new THREE.MeshPhysicalMaterial({ color: 0xcdeaf7, roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.62, emissive: 0x6f9a8a, emissiveIntensity: 0.25 });
  const hi = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const drop_ = (x, y, z, r) => { noSh(ball(p, x, y, z + r * 0.8, r, r * 0.97, r * 0.9, water)); noSh(ball(p, x - r * 0.35, y + r * 0.38, z + r * 1.65, r * 0.2, r * 0.15, r * 0.06, hi)); noSh(ball(p, x + r * 0.3, y - r * 0.45, z + r * 1.6, r * 0.36, r * 0.16, r * 0.05, new THREE.MeshBasicMaterial({ color: 0xf4ffe6, transparent: true, opacity: 0.7 }))); };
  const blade_ = (pts, w, col, sd, drops) => {
    const c = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q))), n = 80, pos = [], cl_ = [], ix = [], base = new THREE.Color(col);
    for (let i = 0; i <= n; i++) { const t = i / n, q = c.getPoint(t), d = c.getTangent(t), side = new THREE.Vector3(-d.y, d.x, 0).normalize(), wd = w * (1 - t ** 2.4) * (0.75 + 0.25 * min(1, t * 4)); for (let k = -3; k <= 3; k++) { const u = k / 3, v = q.clone().addScaledVector(side, u * wd); v.z += 0.16 * wd / w * (u * u); pos.push(v.x, v.y, v.z); const s = base.clone().multiplyScalar(1 + 0.22 * (k % 2 ? 1 : -0.3) * 0.5 + (k === 0 ? 0.3 : 0) + 0.25 * t - 0.1); cl_.push(s.r, s.g, s.b); if (i < n && k < 3) { const o = i * 7 + k + 3; ix.push(o, o + 7, o + 1, o + 1, o + 7, o + 8); } } }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(cl_, 3)); geo.setIndex(ix); geo.computeVertexNormals(); mesh(p, geo, matte(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.55 }));
    for (const [t, off, r] of drops) { const q = c.getPoint(t), d = c.getTangent(t), side = new THREE.Vector3(-d.y, d.x, 0).normalize(), v = q.clone().addScaledVector(side, off * w * (1 - t ** 2.4)); drop_(v.x, v.y, v.z + 0.04, r); }
  };
  blade_([[-3.3, -2.0, -0.3], [-2.9, -0.4, 0], [-1.9, 0.75, 0.2], [-0.2, 1.3, 0.3]], 0.42, 0x5c9a34, 1, [[0.3, 0.2, 0.17], [0.52, -0.35, 0.25], [0.72, 0.1, 0.14], [0.86, 0.4, 0.09], [0.99, 0, 0.11]]);
  blade_([[1.1, -2.0, 0.1], [0.9, -0.6, 0.4], [1.5, 0.45, 0.6], [3.2, 0.55, 0.5]], 0.46, 0x6fab3c, 2, [[0.33, -0.3, 0.2], [0.55, 0.15, 0.36], [0.76, -0.2, 0.16], [0.99, 0, 0.13]]);
  blade_([[2.6, -2.0, -0.6], [3.0, -0.2, -0.5], [2.6, 1.1, -0.4], [1.5, 1.75, -0.4]], 0.3, 0x4d8a30, 3, [[0.45, 0.1, 0.11], [0.68, -0.2, 0.08]]);
  blade_([[-1.3, -2.0, 0.3], [-1.3, -1.0, 0.6], [-0.6, -0.2, 0.8], [0.6, -0.05, 0.8]], 0.26, 0x7cb644, 4, [[0.5, 0.2, 0.12], [0.75, -0.1, 0.08]]);
  return { drop: [1.5, 0.3, 1.2] };
}
export function n4Cup(p) {
  const g = grp(p, 0, 0, 0), R0 = 0.82, R1 = 0.98, y0 = 0, y1 = 2.5;
  const gl = () => new THREE.MeshPhysicalMaterial({ color: 0xd8eef6, roughness: 0.03, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
  noSh(lathe(g, [[R1, y0], [R1 - 0.01, y0 + 0.3], [R0 + 0.03, y1 - 0.2], [R0 - 0.02, y1 - 0.04], [R0 - 0.2, y1], [0, y1]], gl(), 0, 0, 0)).renderOrder = 4;
  noSh(lathe(g, [[0, y0 + 0.02], [R1 - 0.05, y0 + 0.02], [R0 - 0.03, y1 - 0.22], [R0 - 0.12, y1 - 0.14], [0, y1 - 0.14]], new THREE.MeshPhysicalMaterial({ color: 0x74c2ea, roughness: 0.05, transparent: true, opacity: 0.55, depthWrite: false }), 0, 0, 0)).renderOrder = 2;
  noSh(torus(g, R1, 0.035, glass(0xbfe0ee, 0.7), 0, y0 + 0.03, 0)).rotation.x = H; noSh(torus(g, R0, 0.025, glass(0xbfe0ee, 0.6), 0, y1 - 0.06, 0)).rotation.x = H;
  for (const [a, t] of [[-0.7, 0.04], [0.95, 0.022]]) noSh(line(g, [sin(a) * R1 * 0.98, 0.25, cos(a) * R1 * 0.98], [sin(a) * R0, y1 - 0.3, cos(a) * R0], new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }), t));
  box(g, 2.6, 0.05, 2.3, matte(0xfdf6e3, { roughness: 0.9 }), 0, -0.035, 0, 0.01).rotation.y = 0.18;
  const R = y => R1 + (R0 - R1) * y / y1 + 0.11, on = (deg, y, out = 0) => [(R(y) + out) * sin(deg * PI / 180), y, (R(y) + out) * cos(deg * PI / 180)];
  const fingers = [[1.82, 0.12, -28], [1.53, 0.128, -40], [1.24, 0.122, -30], [0.97, 0.105, -12]].map(([y, r, end]) => chain([[...on(96, y - 0.02, 0.06), r * 1.2], [...on(62, y, 0.03), r * 1.08], [...on((62 + end) / 2, y + 0.01), r], [...on(end, y + 0.02, -0.02), r * 0.82]], 0.03));
  const thumb = chain([[...on(112, 1.3, 0.1), 0.2], [...on(148, 1.72, 0.05), 0.15], [...on(185, 1.92), 0.11]], 0.05);
  const palm = chain([[...on(98, 1.05, 0.14), 0.19], [...on(102, 1.48, 0.18), 0.27], [...on(98, 1.78, 0.08), 0.15]], 0.2);
  const arm = cap([R(1.4) + 0.2, 1.4, -0.12], [3.3, 1.75, -0.45], 0.27, 0.37);
  blob(p, join(0.06, ...fingers, thumb, palm, arm), [-1.45, 0.6, -1.45], [3.8, 2.3, 1.45], 0.028, matte(0xf2c9a2, { roughness: 0.62 }));
  const sl = cyl(p, 0.44, 0.44, 0.8, matte(0x2f6b4a), 3.55, 1.8, -0.49, 40); sl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(2.0, 0.35, -0.33).normalize());
  return { paper: [1.1, -0.03, 0.9], water: [0, 1.0, R1], cup: [-R1, 1.4, 0], hand: [1.3, 1.4, 0.3] };
}

// ── 공기가 올라가는 땅 조각(구름·화살표 없음)
const grassCol = (x, z) => new THREE.Color(0x8fbc5c).lerp(new THREE.Color(0x679a43), cl(0.5 + 2.4 * A.fbm(x * 2.2, z * 2.2)));
export function liftHeat(p) {
  A.land(p, { w: 4.2, d: 2.6, n: 140, h: () => 0, base: -0.55, color: (x, z) => { const r = hypot(x * 0.85, z * 1.2); return grassCol(x, z).lerp(new THREE.Color(0xd9a25c).lerp(new THREE.Color(0xc4854a), cl(0.5 + 3 * A.fbm(x * 4, z * 4))), ss(1.25, 0.6, r)); } });
  A.tree(p, -1.6, 0, -0.6, 0.7, 0); A.tree(p, 1.7, 0, -0.7, 0.65, 1); A.house(p, 1.5, 0, 0.45, 0.5, { turn: -0.3 }); A.grass(p, [-2, 2, -1.2, 1.2], { n: 500, size: 0.08, skip: (x, z) => hypot(x * 0.85, z * 1.2) < 1.2 });
  glow(p, 0, 0.12, 1.0, 0.8, '255,160,60', 0.55);
  skyBlock(p, 4.2);
  sunAt(p, -1.3, 2.75, -1.25, 0.28);
  return { hot: [0, 0.05, 0.3], air: [0, 1.2, 0], sun: [-1.3, 2.75, -1.25] };
}
function skyBlock(p, w, h = 3.4) { panel(p, w, h, (g, W, Hh) => { g.fillStyle = vgrad(g, Hh, [[0, '#9fd0f2'], [1, '#eef8fd']]); g.fillRect(0, 0, W, Hh); }, -1.32).position.y = h / 2 - 0.05; }
const mountain = (cx, H0, R) => (x, z) => { const d = (x - cx) / R, m = d >= 0 ? 1 : max(0, 1 + d), e = d >= 0 ? max(0.9, 1 - 0.1 * d) : 1; const k = d >= 0 ? max(0, 1 - d * 0.55) : m; return H0 * (k * k * (3 - 2 * k)) * e * (1 - 0.14 * ss(0.3, 1.4, -z)) * (1 - 0.82 * ss(-0.1, 1.15, z)) + 0.07 * A.fbm(x * 3, z * 3) * ss(0.05, 0.4, k); };
const mountCol = (H0, h) => (x, z) => { const y = h(x, z) / H0; return grassCol(x, z).lerp(new THREE.Color(0x4f7d3c), ss(0.2, 0.55, y)).lerp(new THREE.Color(0x9a8a70).lerp(new THREE.Color(0x7d6f5c), cl(0.5 + 3 * A.fbm(x * 5, z * 5))), ss(0.68, 0.92, y)); };
function forest(p, h, list) { for (const [x, z, s, k] of list) A.tree(p, x, h(x, z) - 0.03, z, s, k); }
export function liftSlope(p) {
  const h = mountain(0.95, 2.1, 2.5);
  skyBlock(p, 4.2);
  A.land(p, { w: 4.2, d: 2.4, n: 150, h, base: -0.55, color: mountCol(2.1, h) });
  forest(p, h, [[-0.2, 0.9, 0.42, 1], [0.35, 0.6, 0.4, 1], [1.7, 0.85, 0.42, 1], [-1.6, -0.5, 0.55, 0], [-1.2, 0.8, 0.4, 0]]);
  A.grass(p, [-2, -0.6, -1.1, 1.1], { n: 250, size: 0.08, h });
  return { foot: [-1.3, 0.1, 0.8], slope: [-0.3, h(-0.3, 1.2), 1.2], peak: [0.95, h(0.95, 0), 0] };
}
export function liftFront(p) {
  A.land(p, { w: 4.2, d: 2.4, n: 120, h: () => 0, base: -0.55, color: grassCol });
  const cold = smooth([[-2.1, 1.75], [-1.2, 1.5], [-0.4, 0.95], [0.05, 0.02]], 50), warm = [...smooth([[0.05, 0.02], [0.9, 0.35], [1.6, 0.6], [2.1, 0.72]], 40), [2.1, 0.02]];
  face(p, [[-2.1, 0.02], ...cold], 1.19, 'rgba(120,170,228,.92)', 'rgba(190,218,246,.92)', { order: 3 });
  face(p, [...cold.slice().reverse(), [-2.1, 3.74], [-1.98, 3.84], [1.98, 3.84], [2.1, 3.74], [2.1, 0.02]], 1.185, 'rgba(248,200,140,.55)', 'rgba(251,214,172,.9)', { order: 2 });
  noSh(tube(p, cold.map(([x, y]) => [x, y, 1.2]), 0.028, matte(0x3f78c0))); A.tree(p, -1.55, 0, 1.21, 0.38, 0); A.tree(p, 1.6, 0, 1.21, 0.42, 1); A.house(p, 1.0, 0, 1.21, 0.3, { roof: 0x3f6f8f });
  return { cold: [-1.3, 0.55, 1.2], warm: [1.0, 0.8, 1.2], front: [0.05, 0.02, 1.2], boundary: [-0.4, 0.95, 1.2] };
}
export function liftDown(p) {
  skyBlock(p, 4.2);
  A.land(p, { w: 4.2, d: 2.6, n: 120, h: () => 0, base: -0.55, color: grassCol });
  A.house(p, -1.2, 0, -0.2, 0.55, { turn: 0.25 }); A.house(p, -0.4, 0, -0.7, 0.45, { turn: -0.2, roof: 0x3f6f8f }); A.tree(p, 1.5, 0, -0.4, 0.75, 0); A.tree(p, 1.0, 0, -0.8, 0.55, 1); A.tree(p, -1.8, 0, 0.4, 0.55, 0);
  A.grass(p, [-2, 2, -1.2, 1.2], { n: 600, size: 0.08 });
  return { ground: [0, 0.02, 0.6], air: [0, 2.0, 0], sky: [0, 2.9, -1.3] };
}
export function liftBig(p) {
  const h = mountain(2.0, 3.0, 5.0);
  A.land(p, { w: 9, d: 2.8, n: 240, h, base: -0.6, color: mountCol(3.0, h) });
  forest(p, h, [[-0.9, 1.0, 0.55, 1], [0.1, 0.7, 0.55, 1], [0.8, 0.9, 0.5, 1], [2.8, 1.05, 0.55, 1], [3.4, 0.6, 0.6, 1], [-2.6, -0.6, 0.8, 0], [-3.9, 0.3, 0.7, 0], [3.9, 0.9, 0.55, 0], [-1.7, -0.9, 0.55, 1]]);
  A.house(p, -3.2, 0, -0.45, 0.6, { turn: 0.25 }); A.grass(p, [-4.3, -1.2, -1.2, 1.3], { n: 800, size: 0.08, h });
  return { start: [-3.0, 0.4, 0.5], mid: [-1.0, h(-1.0, 1.4) + 0.5, 1.4], upper: [0.4, h(0.4, 1.4) + 0.7, 1.4], peak: [2.0, h(2.0, 0), 0], cloudBase: [1.2, 4.2, 0] };
}
export function x5Cloud(p) {
  A.land(p, { w: 6.6, d: 2.4, n: 160, h: () => 0, base: -0.55, color: grassCol });
  A.tree(p, -2.6, 0, 0.1, 0.8, 1); A.tree(p, 2.7, 0, -0.2, 0.9, 0); A.house(p, -1.6, 0, -0.3, 0.55, { turn: 0.2 }); A.house(p, 1.7, 0, 0.2, 0.5, { turn: -0.3, roof: 0x3f6f8f }); A.grass(p, [-3.2, 3.2, -1.1, 1.1], { n: 900, size: 0.08 });
  cloudAt(p, 'cb', -0.55, 1.75, 0, 6.0, { sd: 8, px: 190 });
  return { bottom: [0, 1.8, 0], middle: [0, 3.5, 0], top: [0.3, 5.3, 0], ground: [-3.0, 0, 1.2] };
}
