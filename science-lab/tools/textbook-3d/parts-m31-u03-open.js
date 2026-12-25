// m31-u03 여는 그림: 반쯤 잠긴 눈으로 본 동해 바닷가. 물 위와 물속을 원근 카메라로 따로 그려 한 장에 붙인다.
import { THREE } from './rig.js';

const { sin, cos, PI, abs, min, max, floor, sqrt, hypot, pow } = Math;
const cl = v => v < 0 ? 0 : v > 1 ? 1 : v, mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const rnd = n => { const x = sin(n * 127.1 + 311.7) * 43758.5453; return x - floor(x); };
const h3 = (x, y, z) => { let n = (x * 374761393 + y * 668265263 + z * 1442695041) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
function vn(x, y, z) { const a = floor(x), b = floor(y), c = floor(z); let u = x - a, v = y - b, w = z - c; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w); return mix(mix(mix(h3(a, b, c), h3(a + 1, b, c), u), mix(h3(a, b + 1, c), h3(a + 1, b + 1, c), u), v), mix(mix(h3(a, b, c + 1), h3(a + 1, b, c + 1), u), mix(h3(a, b + 1, c + 1), h3(a + 1, b + 1, c + 1), u), v), w); }
const fb = (x, y, z, o = 4) => { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { s += a * vn(x, y, z); t += a; a *= 0.52; x = x * 2.03 + 5.3; y = y * 2.03 + 1.7; z = z * 2.03 + 9.1; } return s / t; };

export const NOISE = `
float hh(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float nz(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(mix(hh(i), hh(i+vec3(1,0,0)), f.x), mix(hh(i+vec3(0,1,0)), hh(i+vec3(1,1,0)), f.x), f.y), mix(mix(hh(i+vec3(0,0,1)), hh(i+vec3(1,0,1)), f.x), mix(hh(i+vec3(0,1,1)), hh(i+vec3(1,1,1)), f.x), f.y), f.z); }
float fbm3(vec3 p){ float s = 0., a = .5; for(int i = 0; i < 5; i++){ s += a * nz(p); p = p * 2.03 + vec3(5.3, 1.7, 9.1); a *= .5; } return s; }
const vec3 SUN = vec3(-0.45, 0.66, 0.60);
vec3 sky(vec3 d){
  float y = max(d.y, 0.0);
  vec3 c = mix(vec3(.80, .90, .97), vec3(.38, .66, .92), smoothstep(0.0, .22, y));
  c = mix(c, vec3(.16, .44, .80), smoothstep(.18, .75, y));
  vec2 q = d.xz / (y + .11);
  float w = fbm3(vec3(q * .55, 2.0));
  float m = fbm3(vec3(q * vec2(1.0, 1.25) + w * 1.6, 7.0)) + .22 * fbm3(vec3(q * 4.1, 3.0));
  float m2 = fbm3(vec3((q + vec2(-.12, .10)) * vec2(1.0, 1.25) + w * 1.6, 7.0)) + .22 * fbm3(vec3((q + vec2(-.12, .1)) * 4.1, 3.0));
  float k = smoothstep(.60, .80, m) * smoothstep(.015, .09, y);
  vec3 cc = mix(vec3(1.0, .99, .97), vec3(.72, .80, .90), smoothstep(-.02, .09, m2 - m));
  c = mix(c, cc, k * .95);
  return c;
}`;

export const toLin = c => { const k = new THREE.Color(c); return [k.r, k.g, k.b]; };

// ── 바위: 부호 거리 함수를 그물로 만든다(surface nets)
export function nets(f, lo, hi, step) {
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / step) + 1), [nx, ny, nz] = n, val = new Float32Array(nx * ny * nz), I = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) val[I(i, j, k)] = f(lo[0] + i * step, lo[1] + j * step, lo[2] + k * step);
  const vid = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const c = new Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let q = 0; q < 8; q++) { c[q] = val[I(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2 & 1))]; if (c[q] < 0) m |= 1 << q; }
    if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, t = 0;
    for (const [a, b] of E) if ((c[a] < 0) !== (c[b] < 0)) { const s = c[a] / (c[a] - c[b]); x += (a & 1) + ((b & 1) - (a & 1)) * s; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * s; z += (a >> 2 & 1) + ((b >> 2 & 1) - (a >> 2 & 1)) * s; t++; }
    vid[I(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + x / t) * step, lo[1] + (j + y / t) * step, lo[2] + (k + z / t) * step);
  }
  const quad = (a, b, c2, d, flip) => { if (a < 0 || b < 0 || c2 < 0 || d < 0) return; flip ? idx.push(a, c2, b, b, c2, d) : idx.push(a, b, c2, b, d, c2); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = val[I(i, j, k)] < 0;
    if ((val[I(i + 1, j, k)] < 0) !== s) quad(vid[I(i, j - 1, k - 1)], vid[I(i, j, k - 1)], vid[I(i, j - 1, k)], vid[I(i, j, k)], !s);
    if ((val[I(i, j + 1, k)] < 0) !== s) quad(vid[I(i - 1, j, k - 1)], vid[I(i - 1, j, k)], vid[I(i, j, k - 1)], vid[I(i, j, k)], !s);
    if ((val[I(i, j, k + 1)] < 0) !== s) quad(vid[I(i - 1, j - 1, k)], vid[I(i, j - 1, k)], vid[I(i - 1, j, k)], vid[I(i, j, k)], !s);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

// 바위 덩어리: lumps = [x, y, z, 반지름x, 반지름y, 반지름z]
export function crag(lumps, { step = 0.22, amp = 1, sd = 0, lo, hi, ledges = 1, rough = 1 } = {}) {
  const L = lo || [0, 1, 2].map(a => min(...lumps.map(l => l[a] - l[a + 3])) - 1), Hh = hi || [0, 1, 2].map(a => max(...lumps.map(l => l[a] + l[a + 3])) + 1);
  const f = (x, y, z) => {
    let d = 1e9;
    for (const [cx, cy, cz, rx, ry, rz] of lumps) {
      const qx = abs(x - cx) / rx, qy = abs(y - cy) / ry, qz = abs(z - cz) / rz;
      const e = (pow(pow(qx, 3.4) + pow(qy, 3.4) + pow(qz, 3.4), 1 / 3.4) - 1) * min(rx, ry, rz);
      const k = 0.7, t = cl(0.5 + 0.5 * (d - e) / k); d = mix(d, e, t) - k * t * (1 - t);
    }
    if (d > 3 * amp || d < -3 * amp) return d;
    const col = fb(x * 0.75 + sd, y * 0.16, z * 0.75, 3), big = fb(x * 0.3 + sd, y * 0.3, z * 0.3, 3);
    const wx = x + 0.8 * fb(x * 0.4, y * 0.4, z * 0.4 + sd, 2), layer = y * 0.95 + 0.9 * vn(x * 0.25, z * 0.25, sd) + 0.3 * wx;
    const ledge = abs((layer % 1 + 1) % 1 - 0.5);
    return d + amp * ((0.5 - abs(col - 0.5) * 2.4) * 0.75 + (big - 0.5) * 2.1 + (fb(x * 1.7, y * 1.7, z * 1.7 + sd, 3) - 0.5) * 0.65 + (ss(0.36, 0.5, ledge) - 0.3) * 0.2 * ledges + (fb(x * 5, y * 5, z * 5, 2) - 0.5) * 0.14 * rough);
  };
  return nets(f, L, Hh, step);
}

// 바위 겉면. top = 윗면에 풀이 덮이는 정도
export function rockMat({ a = 0x9a8a78, b = 0x6f645a, c = 0xc0ad93, top = 0, fog = [0.6, 0.75, 0.85], fogK = 0.0016, caustic = 0, wet = 0 } = {}) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ca: { value: toLin(a) }, cb: { value: toLin(b) }, cc: { value: toLin(c) }, top: { value: top }, fc: { value: fog }, fk: { value: fogK }, cau: { value: caustic }, wet: { value: wet }, mir: { value: 0 } },
    vertexShader: 'varying vec3 p; varying vec3 n; void main(){ vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec3 p; varying vec3 n; uniform vec3 ca, cb, cc, fc; uniform float top, fk, cau, wet, mir; ${NOISE}
      float bumpf(vec3 q){ return fbm3(q * 2.2) * .5 + .5 * abs(nz(q * vec3(5., 1.6, 5.)) - .5) + .16 * nz(q * 14.); }
      float caus(vec2 q){ q += vec2(nz(vec3(q * .8, 1.)), nz(vec3(q * .8, 5.))) * 1.3; float a = abs(nz(vec3(q * 1.5, 2.)) - .5), b = abs(nz(vec3(q * 2.3, 9.)) - .5); return pow(1. - min(a, b) * 2., 9.); }
      void main(){
        if (mir > .5 && p.y > 0.) discard;
        vec3 N = normalize(n); vec3 V = normalize(cameraPosition - p); if (dot(N, V) < -.2) N = -N;
        float e = .04; float b0 = bumpf(p);
        vec3 g = vec3(bumpf(p + vec3(e,0,0)) - b0, bumpf(p + vec3(0,e,0)) - b0, bumpf(p + vec3(0,0,e)) - b0) / e;
        N = normalize(N - .34 * (g - N * dot(g, N)));
        float s = nz(vec3(p.x * .5, p.y * 2.4 + nz(p * .6) * 2.2, p.z * .5));
        vec3 col = mix(ca, cb, smoothstep(.42, .72, fbm3(p * .45)));
        col = mix(col, cc, smoothstep(.55, .8, s) * .75);
        col *= .72 + .56 * fbm3(p * 3.1);
        float crack = smoothstep(.035, .0, abs(nz(vec3(p.x * 2.1, p.y * .5, p.z * 2.1) + nz(p * 1.4)) - .5));
        col *= 1. - .34 * crack;
        float green = top * smoothstep(.52, .82, normalize(n).y + .35 * (nz(p * 2.3) - .5)) * smoothstep(1.2, 2.6, p.y);
        vec3 grass = mix(vec3(.050, .115, .022), vec3(.17, .25, .045), fbm3(p * 4.5));
        col = mix(col, grass, green);
        float w = wet * smoothstep(.95, .2, p.y - .35 * nz(p * 1.7));
        col *= 1. - .62 * w;
        float weed = wet * smoothstep(.5, .15, p.y) * smoothstep(.45, .7, fbm3(p * 2.6));
        col = mix(col, vec3(.035, .06, .015), weed);
        float dif = max(dot(N, SUN), 0.);
        float amb = .5 + .5 * N.y;
        vec3 lit = col * (dif * vec3(1.55, 1.40, 1.18) + amb * vec3(.34, .46, .62) + vec3(.10, .09, .08));
        lit += w * pow(max(dot(reflect(-V, N), SUN), 0.), 18.) * .35;
        if (cau > 0.) lit += col * caus(p.xz * 1.15) * cau * max(N.y, 0.) * vec3(.9, 1.25, 1.15);
        float fog = 1. - exp(-fk * length(cameraPosition - p) * (fk > .02 ? 1. : length(cameraPosition - p) * .02 + 1.));
        lit = mix(lit, fc, clamp(fog, 0., 1.));
        gl_FragColor = vec4(lit, 1.);
        #include <colorspace_fragment>
      }`
  });
}

// 바닷물 겉면(위에서)
export function seaMat(refl, W, Hh) {
  return new THREE.ShaderMaterial({
    uniforms: { refl: { value: refl }, res: { value: new THREE.Vector2(W, Hh) } },
    vertexShader: 'varying vec3 p; void main(){ vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec3 p; uniform sampler2D refl; uniform vec2 res; ${NOISE}
      float wave(vec2 q, float d){
        vec2 w = vec2(nz(vec3(q * .13, 3.)), nz(vec3(q * .13, 8.))) * 3.2;
        mat2 r = mat2(.80, .60, -.60, .80);
        float h = 0., a = .24, f = .34; vec2 u = q + w;
        for (int i = 0; i < 7; i++) {
          float k = 1. / (1. + pow(d * f * .022, 2.));
          float v = nz(vec3(u * f * vec2(.75, 1.35), float(i) * 3.7));
          h += a * k * (1. - abs(v * 2. - 1.)); u = r * u + 11.3; f *= 1.78; a *= .56;
        }
        return h;
      }
      void main(){
        vec3 V = normalize(cameraPosition - p); float d = length(cameraPosition - p);
        float e = max(.03, d * .0022);
        float h0 = wave(p.xz, d), hx = wave(p.xz + vec2(e, 0.), d), hz = wave(p.xz + vec2(0., e), d);
        vec3 N = normalize(vec3(-(hx - h0) / e * 1.05, 1., -(hz - h0) / e * 1.05));
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        float F = .03 + .97 * pow(1. - max(dot(N, V), 0.), 5.);
        vec2 uv = gl_FragCoord.xy / res + N.xz * vec2(.022, .034);
        vec4 m = texture2D(refl, uv);
        vec3 rc = mix(sky(R), m.rgb, m.a);
        vec3 deep = mix(vec3(.004, .055, .115), vec3(.0, .19, .21), smoothstep(45., 12., d));
        float patch_ = smoothstep(.45, .68, fbm3(vec3(p.xz * .17, 4.)));
        deep = mix(deep, deep * .45 + vec3(.0, .03, .02), patch_ * smoothstep(40., 14., d));
        deep += vec3(.0, .10, .09) * clamp(h0 - .2, 0., 1.);
        vec3 col = mix(deep, rc * .92, clamp(F * 1.25 + .06, 0., 1.));
        col += vec3(1., .93, .78) * pow(max(dot(R, SUN), 0.), 120.) * 1.6;
        float haze = smoothstep(120., 900., d);
        col = mix(col, vec3(.33, .52, .72), haze * .85);
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`
  });
}

// ── 해송
export function pine(scene, x, y, z, s, sd, fog) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = sd; scene.add(g);
  const bark = rockMat({ a: 0x5a3f2e, b: 0x33241a, c: 0x7a5a42, fog });
  const lean = (rnd(sd) - 0.5) * 0.9, crown = [];
  const curve = new THREE.CatmullRomCurve3([[0, -0.5, 0], [lean * 0.25, 0.7, 0.05], [lean * 0.55, 1.35, -0.05], [lean, 2.05, 0]].map(q => new THREE.Vector3(...q)));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.09, 8), bark));
  for (let i = 0; i < 6; i++) {
    const t = 0.45 + i * 0.11, o = curve.getPoint(min(t, 1)), an = i * 2.4 + sd, L = (0.85 - i * 0.08);
    const e = new THREE.Vector3(o.x + cos(an) * L, o.y + 0.15 + 0.1 * rnd(sd + i), o.z + sin(an) * L);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([o, o.clone().lerp(e, 0.5).add(new THREE.Vector3(0, -0.08, 0)), e]), 10, 0.035, 5), bark));
    crown.push([e.x, e.y + 0.05, e.z, 0.55 - i * 0.03]);
  }
  const top = curve.getPoint(1); crown.push([top.x, top.y + 0.15, top.z, 0.55], [top.x - 0.25, top.y - 0.02, top.z + 0.2, 0.42]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.012, 0.13, 0, -0.012, 0.13, 0], 3)); geo.computeVertexNormals();
  const per = 520, im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), crown.length * per), o = new THREE.Object3D(), c = new THREE.Color(); let k = 0;
  crown.forEach(([a, b, cc, r], q) => { for (let i = 0; i < per; i++) {
    const n = sd * 31 + q * 977 + i, u = rnd(n) * 2 - 1, th = rnd(n + 1) * 2 * PI, rr = pow(rnd(n + 2), 0.4) * r, sq = sqrt(1 - u * u);
    o.position.set(a + rr * sq * cos(th), b + rr * u * 0.42, cc + rr * sq * sin(th)); o.rotation.set((rnd(n + 3) - 0.5) * 2.2, rnd(n + 4) * 6.3, (rnd(n + 5) - 0.5) * 2.2); o.scale.setScalar(0.8 + 0.7 * rnd(n + 6)); o.updateMatrix(); im.setMatrixAt(k, o.matrix);
    const lit = cl(0.45 + u * 0.55 - (cos(th) * sq) * 0.22 + (rnd(n + 7) - 0.5) * 0.5); c.setRGB(mix(0.008, 0.11, lit * lit), mix(0.035, 0.24, lit), mix(0.018, 0.055, lit)); im.setColorAt(k++, c);
  } });
  g.add(im);
}

// ── 물 위
function above(R, W, Hh, horizon) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(44, W / Hh, 0.3, 4000);
  cam.position.set(0, 2.4, 0); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[9] = -(1 - 2 * horizon); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true);
  const skyMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthWrite: false, depthTest: false, uniforms: { ip: { value: cam.projectionMatrixInverse } },
    vertexShader: 'varying vec3 d; uniform mat4 ip; void main(){ vec4 q = ip * vec4(position.xy, 1., 1.); d = q.xyz / q.w; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `precision highp float; varying vec3 d; ${NOISE} void main(){ gl_FragColor = vec4(sky(normalize(d)), 1.);
      #include <colorspace_fragment>
      }` })); skyMesh.frustumCulled = false; skyMesh.renderOrder = -10;
  const land = new THREE.Group(); scene.add(land);
  const fogNear = [0.40, 0.60, 0.80];
  // 오른쪽 큰 절벽
  const main = crag([[15.5, 3.2, -37, 5.2, 7.2, 5], [11.6, 2.0, -35.5, 2.6, 5.0, 3], [20, 5, -36, 6, 9.5, 6], [13.5, 7.6, -39, 3.4, 3.4, 4], [8.6, 0.2, -34, 2.0, 2.4, 2.4], [18, 0, -30, 4, 2.6, 3], [24, 6, -46, 7, 9, 8]], { step: 0.17, amp: 1.0, sd: 2 });
  land.add(new THREE.Mesh(main, rockMat({ a: 0x93755a, b: 0x5d4c42, c: 0xbfa17e, top: 1, wet: 1, fog: fogNear, fogK: 0.0011 })));
  const stack = crag([[3.2, 0.4, -41, 1.1, 2.6, 1.1], [3.0, 2.8, -41, 0.62, 1.7, 0.65], [4.3, -0.2, -40, 1.0, 1.0, 1.0]], { step: 0.11, amp: 0.55, sd: 9 });
  land.add(new THREE.Mesh(stack, rockMat({ a: 0x8b7260, b: 0x54463f, c: 0xb19a80, top: 0.5, wet: 1, fog: fogNear, fogK: 0.0011 })));
  const skerry = crag([[-9.5, -0.3, -31, 1.6, 1.0, 1.3], [-8.2, -0.3, -30, 1.0, 0.7, 0.9], [7.2, -0.45, -22, 1.3, 1.0, 1.1], [11, -0.4, -23, 2.0, 1.2, 1.6]], { step: 0.11, amp: 0.45, sd: 4, lo: [-12, -2, -34], hi: [15, 2, -19] });
  land.add(new THREE.Mesh(skerry, rockMat({ a: 0x7d6a5a, b: 0x463c36, c: 0xa59078, wet: 1, fog: fogNear, fogK: 0.0011 })));
  // 먼 곶과 등대
  const cape = crag([[-105, -2, -270, 36, 14, 16], [-78, -3, -268, 24, 9, 12], [-132, 3, -280, 26, 19, 18], [-58, -3, -266, 9, 6, 7]], { step: 1.3, amp: 3.2, sd: 6 });
  land.add(new THREE.Mesh(cape, rockMat({ a: 0x6f7a5a, b: 0x3f5138, c: 0x8b8468, top: 0.9, fog: [0.36, 0.56, 0.78], fogK: 0.00035 })));
  const white = new THREE.MeshBasicMaterial({ color: 0xf6f4ee }), shade = new THREE.MeshBasicMaterial({ color: 0xb9c4d0 }), red = new THREE.MeshBasicMaterial({ color: 0xc4483a });
  const lh = new THREE.Group(); lh.position.set(-67, 3.6, -262); land.add(lh);
  const add = (geo, m, y) => { const q = new THREE.Mesh(geo, m); q.position.y = y; lh.add(q); return q; };
  add(new THREE.CylinderGeometry(1.15, 1.6, 9, 24), white, 4.5); add(new THREE.CylinderGeometry(1.7, 1.7, 0.45, 24), shade, 9.2); add(new THREE.CylinderGeometry(0.95, 0.95, 1.7, 12), shade, 10.3); add(new THREE.ConeGeometry(1.35, 1.3, 24), red, 11.8);
  // 절벽 위 소나무
  const ray = new THREE.Raycaster(), cliffMesh = land.children[0];
  const plant = (x, z, s, sd) => { ray.set(new THREE.Vector3(x, 40, z), new THREE.Vector3(0, -1, 0)); const h = ray.intersectObject(cliffMesh)[0]; if (h && h.point.y > 4) pine(land, x, h.point.y - 0.05, z, s, sd, fogNear); };
  [[11.4, -35, 1.25, 1], [13.2, -36.5, 1.7, 2.4], [15.2, -36, 1.45, 3.1], [16.8, -37.5, 1.9, 4.6], [18.6, -35, 1.5, 5.2], [14, -39, 1.6, 6.9], [20.5, -35.5, 1.8, 7.7], [17.6, -33.2, 1.0, 8.3], [12.4, -33.6, 0.8, 9.1], [21, -41, 2.0, 2.2], [9.4, -34, 0.6, 3.7]].forEach(q => plant(...q));
  // 갈매기
  const gm = new THREE.MeshBasicMaterial({ color: 0xd2d9e3, side: THREE.DoubleSide }), tip = new THREE.MeshBasicMaterial({ color: 0x3b424c, side: THREE.DoubleSide });
  for (const [x, y, z, s, a] of [[-5.2, 7.0, -30, 0.95, 0.15], [-2.4, 8.4, -36, 0.75, -0.2], [2.8, 8.0, -34, 0.6, 0.35]]) {
    const b = new THREE.Group(); b.position.set(x, y, z); b.scale.setScalar(s); b.rotation.set(0.62, a, a * 0.5); scene.add(b);
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), gm); body.scale.set(0.16, 0.12, 0.42); b.add(body);
    for (const k of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(0, 0.12); sh.quadraticCurveTo(0.55, 0.34, 1.35, -0.02); sh.quadraticCurveTo(0.6, 0.06, 0, -0.16); const w = new THREE.Mesh(new THREE.ShapeGeometry(sh, 12), gm); w.rotation.x = -PI / 2; w.scale.x = k; w.rotation.y = k * -0.16; b.add(w); const t = new THREE.Mesh(new THREE.CircleGeometry(0.11, 3), tip); t.rotation.x = -PI / 2; t.position.set(k * 1.22, 0.205, 0.01); t.scale.set(1.5, 0.5, 1); b.add(t); }
  }
  // 거울에 비친 모습(하늘 빼고 땅만)
  const rt = new THREE.WebGLRenderTarget(W >> 1, Hh >> 1, { type: THREE.HalfFloatType });
  const mirror = v => land.traverse(q => { if (q.material?.uniforms?.mir) q.material.uniforms.mir.value = v; }); mirror(1); land.scale.y = -1; land.updateMatrixWorld(true); R.setClearColor(0, 0); R.setRenderTarget(rt); R.clear(); R.render(scene, cam); R.setRenderTarget(null); mirror(0); land.scale.y = 1; land.updateMatrixWorld(true);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000), seaMat(rt.texture, W, Hh)); sea.rotation.x = -PI / 2; sea.position.z = -1490; scene.add(sea);
  // 바위 밑 흰 물거품
  const foam = document.createElement('canvas'); foam.width = foam.height = 256; { const g = foam.getContext('2d'); for (let i = 0; i < 1700; i++) { const a = rnd(i) * 2 * PI, r = 128 * (0.35 + 0.6 * pow(rnd(i + 9), 0.7)); g.fillStyle = `rgba(255,255,255,${0.10 + 0.55 * rnd(i + 3) * (1 - abs(r / 128 - 0.62) * 1.8)})`; g.beginPath(); g.ellipse(128 + cos(a) * r, 128 + sin(a) * r, 1 + 5 * rnd(i + 5) ** 2, 1 + 3 * rnd(i + 6) ** 2, a, 0, 2 * PI); g.fill(); } }
  const ft = new THREE.CanvasTexture(foam); ft.colorSpace = THREE.SRGBColorSpace;
  for (const [x, z, a, b] of [[11.5, -32.8, 4.2, 2.2], [16, -30, 5.5, 2.8], [8.6, -32.6, 2.6, 1.7], [3.4, -39.8, 2.2, 1.5], [-9, -30, 2.6, 1.4], [7.2, -21.3, 1.8, 1.2], [11, -22.2, 2.8, 1.6]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(a * 2, b * 2), new THREE.MeshBasicMaterial({ map: ft, transparent: true, depthWrite: false, opacity: 0.85 })); m.rotation.x = -PI / 2; m.rotation.z = x; m.position.set(x, 0.03, z); scene.add(m); }
  scene.add(skyMesh);
  R.setRenderTarget(null); R.clear(); R.render(scene, cam);
  return { cam, rt };
}

// ── 물속
const WATER = [0.012, 0.165, 0.235];
const WFN = `vec3 water(vec3 v){
  vec3 col = mix(vec3(.004, .070, .130), vec3(.012, .165, .235), smoothstep(-.45, -.02, v.y));
  col = mix(col, vec3(.035, .36, .42), smoothstep(-.02, .28, v.y));
  if (v.y > .004) {
    vec2 s = v.xz * 1.6 / v.y; float d = length(s);
    vec2 q = s + vec2(nz(vec3(s * .22, 1.)), nz(vec3(s * .22, 6.))) * 3.6;
    float w1 = abs(nz(vec3(q * vec2(.30, .62), 2.)) - .5), w2 = abs(nz(vec3(q * vec2(.75, 1.5), 9.)) - .5);
    vec3 wc = mix(vec3(.015, .20, .27), vec3(.22, .66, .68), smoothstep(.0, .22, w1));
    wc += vec3(.55, .85, .80) * pow(1. - min(w1, w2) * 2., 9.) * .55;
    col = mix(col, wc, (1. - smoothstep(8., 85., d)) * .9);
  }
  float a = atan(v.x, 1.5 - v.y * 2.2);
  float ray = nz(vec3(a * 17., .3, 1.)) * .6 + nz(vec3(a * 46., .7, 4.)) * .4;
  return col + vec3(.06, .22, .19) * smoothstep(.52, .95, ray) * smoothstep(-.34, .12, v.y);
}`;
function fishGeo(deep) {
  const N = 40, M = 28, pos = [], col = [], ix = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, x = -0.5 + u, hh = deep * pow(max(0, sin(PI * (0.1 + 0.82 * pow(u, 0.92)))), 0.62) * (0.24 + 0.76 * ss(0, 0.42, u)), th = hh * 0.45, cap = u > 0.9 ? sqrt(max(0.04, 1 - pow((u - 0.9) / 0.1, 2))) : 1;
    for (let j = 0; j <= M; j++) { const a = j / M * 2 * PI; pos.push(x, sin(a) * hh * cap, cos(a) * th * cap); col.push(u, sin(a), cos(a)); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const fishMat = (back, belly, stripe, bands = 0) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexColors: true,
  uniforms: { a: { value: toLin(back) }, b: { value: toLin(belly) }, c: { value: toLin(stripe) }, bd: { value: bands }, fc: { value: WATER } },
  vertexShader: 'varying vec3 q; varying vec3 n; varying vec3 p; void main(){ q = color; vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `precision highp float; varying vec3 q; varying vec3 n; varying vec3 p; uniform vec3 a, b, c, fc; uniform float bd; ${NOISE}
    void main(){ vec3 col = mix(b, a, smoothstep(-.35, .75, q.y));
      col = mix(col, c, bd * smoothstep(.55, .9, sin(q.x * 26.)) * smoothstep(-.8, -.2, q.y));
      col *= .86 + .28 * nz(vec3(q.x * 55., q.y * 16., 1.));
      float eye = length(vec2((q.x - .86) * 3.2, q.y - .22)); col = mix(col, vec3(.85, .8, .55), smoothstep(.27, .23, eye)); col = mix(col, vec3(.005), smoothstep(.17, .13, eye));
      col *= 1. - .5 * smoothstep(.02, .0, abs(q.x - .72 - .05 * q.y * q.y));
      vec3 N = normalize(n); if (!gl_FrontFacing) N = -N;
      vec3 V = normalize(cameraPosition - p);
      vec3 lit = col * (.42 + .95 * max(dot(N, normalize(vec3(-.3, .9, .35))), 0.)) + pow(max(dot(reflect(-V, N), normalize(vec3(-.3, .9, .35))), 0.), 24.) * .35;
      lit = mix(lit, fc, 1. - exp(-.035 * length(cameraPosition - p)));
      gl_FragColor = vec4(lit, 1.);
      #include <colorspace_fragment>
    }` });
function finShape(pts) { const s = new THREE.Shape(); s.moveTo(...pts[0]); for (let i = 1; i < pts.length; i += 2) s.quadraticCurveTo(...pts[i], ...pts[i + 1]); return new THREE.ShapeGeometry(s, 10); }
function fish(scene, x, y, z, L, { back, belly, stripe = 0x222222, fin, deep = 0.2, bands = 0, turn = 0, roll = 0 }) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(L); g.rotation.set(0, turn, roll); scene.add(g);
  g.add(new THREE.Mesh(fishGeo(deep), fishMat(back, belly, stripe, bands)));
  const fm = fishMat(fin ?? back, fin ?? back, stripe);
  const add = (geo) => { const n = geo.attributes.position.count, c = []; for (let i = 0; i < n; i++) c.push(0.1, 0.3, 0.3); geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.add(new THREE.Mesh(geo, fm)); };
  add(finShape([[-0.43, 0.02], [-0.55, 0.1], [-0.72, 0.2], [-0.62, 0.0], [-0.72, -0.2], [-0.55, -0.1], [-0.43, -0.02]]));
  add(finShape([[0.18, deep * 0.9], [0.02, deep * 1.75], [-0.14, deep * 1.55], [-0.24, deep * 1.3], [-0.3, deep * 0.62]]));
  add(finShape([[-0.05, -deep * 0.85], [-0.12, -deep * 1.55], [-0.27, -deep * 1.35], [-0.27, -deep], [-0.3, -deep * 0.55]]));
  const p = finShape([[0.17, -0.02], [0.02, -0.02], [-0.03, -0.14], [0.08, -0.1], [0.17, -0.02]]); p.translate(0, 0, deep * 0.5); add(p);
}
// 넓적한 해조 잎
function blade(scene, x, y, z, h, w, sd, cols, lean = 0) {
  const g = new THREE.PlaneGeometry(1, 1, 10, 60), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) {
    const u = a.getX(i) * 2, t = a.getY(i) + 0.5, wd = w * pow(sin(PI * min(0.97, t * 0.93 + 0.05)), 0.6) * (1 + 0.28 * sin(t * 31 + sd + (u > 0 ? 1.7 : 0)) * abs(u));
    a.setXYZ(i, u * wd * 0.5 + 0.28 * h * sin(t * 3.1 + sd) * t * 0.4 + lean * t * t * h, t * h, 0.13 * sin(t * 13 + sd + u * 2.2) * abs(u) + 0.2 * sin(t * 4 + sd) * t);
  }
  g.computeVertexNormals();
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { a: { value: toLin(cols[0]) }, b: { value: toLin(cols[1]) }, fc: { value: WATER } },
    vertexShader: 'varying vec2 q; varying vec3 n; varying vec3 p; void main(){ q = uv; vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec2 q; varying vec3 n; varying vec3 p; uniform vec3 a, b, fc; ${NOISE}
      void main(){ vec3 col = mix(a, b, q.y * .8 + .4 * (fbm3(vec3(q * vec2(5., 18.), 1.)) - .5));
        float mid = smoothstep(.06, .0, abs(q.x - .5)); col = mix(col, b * 1.35, mid * .6);
        vec3 N = normalize(n); if (!gl_FrontFacing) N = -N;
        float dif = abs(dot(N, normalize(vec3(-.3, .75, .55))));
        vec3 lit = col * (.38 + 1.0 * dif) + b * .25 * pow(1. - abs(N.z), 2.);
        lit = mix(lit, fc, 1. - exp(-.045 * length(cameraPosition - p)));
        gl_FragColor = vec4(lit, 1.);
        #include <colorspace_fragment>
      }` });
  const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.rotation.y = sin(sd * 3.3) * 0.9; scene.add(q);
}

function below(R, W, Hh, horizon) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(44, W / Hh, 0.3, 500);
  cam.position.set(0, -1.6, 0); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[9] = -(1 - 2 * horizon); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true);
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthWrite: false, depthTest: false, uniforms: { ip: { value: cam.projectionMatrixInverse } },
    vertexShader: 'varying vec3 d; uniform mat4 ip; void main(){ vec4 q = ip * vec4(position.xy, 1., 1.); d = q.xyz / q.w; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `precision highp float; varying vec3 d; ${NOISE} ${WFN} void main(){ gl_FragColor = vec4(water(normalize(d)), 1.);
      #include <colorspace_fragment>
      }` })); bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);
  const rock = (o) => rockMat({ a: 0xa08d74, b: 0x5c5248, c: 0xc5b093, fog: WATER, fogK: 0.043, caustic: 1.15, ...o });
  // 바닥
  const fg = new THREE.PlaneGeometry(70, 60, 420, 360); fg.rotateX(-PI / 2); const a = fg.attributes.position;
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i) - 34; a.setXYZ(i, x, -5.0 + 1.5 * (fb(x * 0.22, 3, z * 0.22) - 0.5) + 0.5 * pow(fb(x * 0.9, 7, z * 0.9), 2) + 0.06 * sin(x * 4 + 2 * vn(x, z, 1) * 4) * ss(0.45, 0.65, vn(x * 0.3, z * 0.3, 5)), z); }
  fg.computeVertexNormals(); scene.add(new THREE.Mesh(fg, rock({ a: 0xcdb78f, b: 0x8d7d62, c: 0xe0cda8 })));
  // 바위 무더기
  const heap = (lumps, sd, o) => scene.add(new THREE.Mesh(crag(lumps, { step: 0.09, amp: 0.45, sd }), rock(o)));
  heap([[-4.6, -4.6, -11, 1.9, 2.0, 1.6], [-3.0, -5.0, -10.4, 1.3, 1.1, 1.2], [-5.6, -3.6, -12, 1.4, 2.0, 1.4]], 3);
  heap([[5.6, -3.9, -12, 2.0, 2.9, 1.9], [4.0, -5.0, -11, 1.5, 1.2, 1.3], [6.4, -1.6, -13.6, 1.6, 2.6, 1.6], [7.4, 1.0, -14.2, 1.7, 2.8, 1.8]], 8, { a: 0x93755a, b: 0x5d4c42, c: 0xbfa17e });
  heap([[0.6, -5.3, -13.6, 1.2, 0.9, 0.9], [2.0, -5.4, -12.8, 0.8, 0.6, 0.7]], 12);
  heap([[-8, -4.4, -22, 3, 2.4, 3], [9, -3.4, -26, 3.4, 4, 4], [-1.5, -5.2, -24, 2.4, 1.3, 2]], 5);
  // 해조
  const kelp = [0x5a4a10, 0xa59a2c], green = [0x1f5524, 0x6fae3c], red = [0x6e1f22, 0xc2533a];
  const clump = (x, y, z, n, h, w, cols, sd) => { for (let i = 0; i < n; i++) blade(scene, x + (rnd(sd + i) - 0.5) * 0.9, y, z + (rnd(sd + i + 40) - 0.5) * 0.7, h * (0.55 + 0.6 * rnd(sd + i + 7)), w, sd + i * 2.3, cols, (rnd(sd + i + 11) - 0.5) * 0.45); };
  clump(-4.7, -3.0, -11, 7, 2.5, 0.42, kelp, 1); clump(-2.6, -4.5, -10.6, 6, 1.5, 0.34, green, 11); clump(5.0, -2.2, -12, 6, 2.2, 0.4, kelp, 21); clump(3.4, -4.5, -10.8, 5, 1.3, 0.3, green, 31);
  clump(-1.0, -4.9, -12.5, 5, 0.9, 0.2, red, 41); clump(1.6, -5.0, -14.5, 7, 2.0, 0.32, kelp, 51); clump(-7.2, -4.0, -18, 8, 3.2, 0.5, kelp, 61); clump(7.8, -3.0, -19, 8, 3.0, 0.5, green, 71); clump(-3.2, -5.0, -20, 7, 2.4, 0.4, green, 81);
  for (let i = 0; i < 700; i++) { const x = (rnd(i + 3) - 0.5) * 17, z = -9.5 - rnd(i + 5) * 9; if (vn(x * 0.6, z * 0.6, 3) < 0.52) continue; blade(scene, x, -5.1, z, 0.35 + 0.55 * rnd(i), 0.07, i, green, (rnd(i + 8) - 0.5) * 0.6); }
  // 불가사리와 성게
  const star = (x, y, z, r, c) => { const s = new THREE.Shape(); for (let i = 0; i <= 10; i++) { const an = i / 10 * 2 * PI, rr = i % 2 ? r * 0.42 : r; i ? s.quadraticCurveTo(cos(an - 0.31) * rr * (i % 2 ? 1.25 : 0.62), sin(an - 0.31) * rr * (i % 2 ? 1.25 : 0.62), cos(an) * rr, sin(an) * rr) : s.moveTo(rr, 0); } const geo = new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: 4 }); const m = new THREE.Mesh(geo, rockMat({ a: c, b: c, c: 0xf2c27a, fog: WATER, fogK: 0.04, caustic: 0.7 })); m.position.set(x, y, z); m.rotation.set(-0.95, 0.15, x * 2); scene.add(m); };
  star(-1.9, -3.85, -10.6, 0.38, 0xd4622e); star(4.3, -3.6, -10.3, 0.3, 0x3a5aa8);
  for (const [x, y, z, r] of [[2.3, -4.55, -11.6, 0.22], [2.75, -4.7, -11.2, 0.16], [-3.4, -4.0, -9.7, 0.2]]) {
    const m = new THREE.MeshBasicMaterial({ color: 0x1b0f22 }), core = new THREE.Mesh(new THREE.SphereGeometry(r * 0.62, 20, 14), m); core.position.set(x, y, z); scene.add(core);
    const sp = new THREE.ConeGeometry(r * 0.035, r * 0.9, 5); sp.translate(0, r * 0.85, 0); const im = new THREE.InstancedMesh(sp, new THREE.MeshBasicMaterial({ color: 0x3a2148 }), 220), o = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < 220; i++) { const u = 1 - (i + 0.5) / 110, t = i * 2.39996, q = sqrt(1 - u * u); o.position.set(x, y, z); o.quaternion.setFromUnitVectors(up, new THREE.Vector3(q * cos(t), u, q * sin(t))); o.scale.setScalar(0.7 + 0.45 * rnd(i)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } scene.add(im);
  }
  // 물고기 떼(자리돔 꼴)와 큰 물고기
  for (let i = 0; i < 46; i++) { const x = -2.6 + (rnd(i + 60) - 0.5) * 4.6 + (i % 3) * 0.2, y = -2.15 + (rnd(i + 71) - 0.5) * 1.25 - 0.08 * x, z = -12.5 - rnd(i + 83) * 3.5; fish(scene, x, y, z, 0.3 + 0.1 * rnd(i), { back: 0x2b3f52, belly: 0xbfd0d8, fin: 0x34506a, deep: 0.23, turn: -0.15 + 0.3 * rnd(i + 9), roll: (rnd(i + 5) - 0.5) * 0.25 }); }
  fish(scene, 1.35, -2.95, -9.6, 1.15, { back: 0x6b4a2a, belly: 0xd9c39a, stripe: 0x3b2718, fin: 0x8a6233, deep: 0.19, bands: 0.85, turn: PI + 0.28, roll: -0.05 });
  fish(scene, 3.0, -2.1, -11.5, 0.75, { back: 0x1d2a33, belly: 0xc9d2d4, stripe: 0x111a22, fin: 0xd8b52e, deep: 0.27, bands: 1, turn: PI + 0.5 });
  fish(scene, -3.0, -3.15, -9.4, 0.7, { back: 0xb4532a, belly: 0xf1d5ae, stripe: 0x7a2c14, fin: 0xd98a3a, deep: 0.18, bands: 0.5, turn: 0.35, roll: 0.06 });
  // 떠다니는 알갱이
  const n = 900, dust = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 4), new THREE.MeshBasicMaterial({ color: 0xbfeee6, transparent: true, opacity: 0.3 }), n), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { o.position.set((rnd(i + 1) - 0.5) * 12, -0.3 - rnd(i + 2) * 4.5, -5 - rnd(i + 3) * 10); o.scale.setScalar(0.004 + 0.014 * pow(rnd(i + 4), 3)); o.updateMatrix(); dust.setMatrixAt(i, o.matrix); } scene.add(dust);
  R.setRenderTarget(null); R.clear(); R.render(scene, cam);
  return { cam };
}

// W×Hh 화소 그림을 만든다. 돌려주는 at은 0~1 자리
export function seaOpen(W = 1872, Hh = 1836, k = 2) {
  const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true }); R.outputColorSpace = THREE.SRGBColorSpace; R.setSize(W * k | 0, Hh * k | 0, false);
  const hz = 0.385, uz = 0.70, line = 0.605, BW = W * k | 0, BH = Hh * k | 0;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh; const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
  const wl = x => { const u = x / W; return Hh * line + Hh * (0.010 * sin(u * 8.3 + 0.6) + 0.0055 * sin(u * 19.7 + 2.1) + 0.0028 * sin(u * 47 + 1.2) + 0.012 * (vn(u * 5, 0.5, 2) - 0.5)); };
  const clipPath = top => { g.beginPath(); g.moveTo(0, top ? 0 : Hh); for (let x = 0; x <= W; x += 4) g.lineTo(x, wl(x)); g.lineTo(W, top ? 0 : Hh); g.closePath(); };
  const A = above(R, BW, BH, hz);
  g.save(); clipPath(true); g.clip(); g.drawImage(R.domElement, 0, 0, W, Hh); g.restore();
  const B = below(R, BW, BH, uz);
  g.save(); clipPath(false); g.clip(); g.drawImage(R.domElement, 0, 0, W, Hh); g.restore();
  // 물과 공기의 경계: 볼록하게 말린 물 띠
  const path = dy => { g.beginPath(); for (let x = -4; x <= W + 4; x += 3) g.lineTo(x, wl(x) + dy); };
  g.lineJoin = 'round';
  for (let i = 0; i < 26; i++) { path(i * 1.6); g.strokeStyle = `rgba(3,45,62,${0.20 * pow(1 - i / 26, 1.6)})`; g.lineWidth = 2; g.stroke(); }
  path(-2); g.strokeStyle = 'rgba(190,238,240,0.42)'; g.lineWidth = 10; g.stroke();
  path(-6); g.strokeStyle = 'rgba(255,255,255,0.62)'; g.lineWidth = 2.5; g.stroke();
  path(3.5); g.strokeStyle = 'rgba(6,60,76,0.55)'; g.lineWidth = 5; g.stroke();
  for (let i = 0; i < 260; i++) { const x = rnd(i + 7) * W, y = wl(x) - 7 + 8 * rnd(i + 11); g.fillStyle = `rgba(255,255,255,${0.2 + 0.6 * rnd(i)})`; g.beginPath(); g.ellipse(x, y, 2 + 9 * rnd(i + 3) ** 3, 1.2 + 1.6 * rnd(i + 4), 0, 0, 2 * PI); g.fill(); }
  const pr = (cam, p) => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; };
  const at = { sky: [0.3, 0.16], horizon: [0.22, hz], cliff: pr(A.cam, [13, 4, -32]), pine: pr(A.cam, [15, 9.5, -36]), lighthouse: pr(A.cam, [-67, 12, -262]), sea: [0.34, 0.50], waterline: [0.5, line], underwater: [0.5, 0.68], fish: pr(B.cam, [-2.6, -2.1, -13.5]), kelp: pr(B.cam, [-4.7, -1.6, -11]), bigfish: pr(B.cam, [1.35, -2.95, -9.6]), floor: pr(B.cam, [0, -4.8, -13]) };
  R.dispose(); R.forceContextLoss();
  return { cv, at };
}
