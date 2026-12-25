// 인쇄용 고품질 촬영. 넓은 조명과 하늘빛을 여러 번 나누어 찍어 평균을 낸다 → 부드러운 그림자, 물건이 맞닿은 곳의 그늘, 매끈한 가장자리.
// 유리와 물은 비스듬히 보이는 가장자리일수록 진해지고 반사가 또렷해진다. 장면 파일은 rig.js와 똑같이 쓴다(HI=1 node render.mjs …).
import * as THREE from '../../../world-explorer/vendor/three.module.js';
import { studio } from './rig.js';

const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

// 나뭇결: 물건의 가장 긴 쪽을 따라 흐르는 결을 셰이더로 그린다(그림 파일을 쓰지 않는다).
const WOOD = new Set([0xdba765, 0xb97f45, 0xa8703c, 0xc48a4e, 0xd9a566, 0xb5793f, 0xc98f52, 0xe0b27a, 0x9a6233, 0x8a5a30, 0xd9a766, 0xa8723f, 0xc9975a, 0xd8a565, 0xdca96a, 0xa97440, 0xb9854f, 0xb9824b, 0xc89460, 0xa9713f, 0xbf8f54, 0xb4783f, 0xc99a62, 0xc79a62, 0xd3a368]);
function grain(m, o) {
  o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox, d = b.max.clone().sub(b.min), ax = d.x >= d.y && d.x >= d.z ? 'xyz' : d.y >= d.z ? 'yxz' : 'zxy';
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWood;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWood = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vWood;
      float wh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      float wn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(wh(i), wh(i + vec3(1,0,0)), f.x), mix(wh(i + vec3(0,1,0)), wh(i + vec3(1,1,0)), f.x), f.y), mix(mix(wh(i + vec3(0,0,1)), wh(i + vec3(1,0,1)), f.x), mix(wh(i + vec3(0,1,1)), wh(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 q = vWood.${ax}; q.x *= .32; float w = wn(q * 1.7) * 2.2 + wn(q * vec3(1.2, 5., 5.)) * .8; float ring = .5 + .5 * sin((q.y * 9. + q.z * 7. + w * 5.)); float fine = wn(q * vec3(3., 70., 70.)); diffuseColor.rgb *= mix(vec3(.80, .74, .66), vec3(1.07, 1.06, 1.04), .55 * smoothstep(.05, .8, ring) + .45 * fine); }`);
  };
  m.customProgramCacheKey = () => 'wood-' + ax; m.needsUpdate = true;
}

export function createRigHi({ samples = 32 } = {}) {
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, preserveDrawingBuffer: true });
  renderer.setClearColor(0, 0); renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
  const env = studio(renderer);
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), quadScene = new THREE.Scene(); quadScene.add(quad); quad.frustumCulled = false;
  const vs = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
  const addMat = new THREE.ShaderMaterial({ uniforms: { t: { value: null }, k: { value: 1 } }, vertexShader: vs, fragmentShader: 'uniform sampler2D t; uniform float k; varying vec2 u; void main(){ vec4 c = texture2D(t, u); gl_FragColor = vec4(min(c.rgb, vec3(6.)), c.a) * k; }', blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, depthTest: false, depthWrite: false, transparent: true });
  // Khronos Neutral 색 맞추기(rig.js와 같은 식)
  const outMat = new THREE.ShaderMaterial({ uniforms: { t: { value: null }, e: { value: 1.04 } }, vertexShader: vs, fragmentShader: `uniform sampler2D t; uniform float e; varying vec2 u;
    vec3 neutral(vec3 c){ float s = .8 - .04, d = .15; float x = min(c.r, min(c.g, c.b)); float o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); if (p < s) return c; float dd = 1. - s; float np = 1. - dd * dd / (p + dd - s); c *= np / p; float g = 1. - 1. / (d * (p - np) + 1.); return mix(c, vec3(np), g); }
    vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
    void main(){ vec4 c = texture2D(t, u); float a = clamp(c.a, 0., 1.); vec3 k = a > 1e-4 ? c.rgb / a : vec3(0.); gl_FragColor = vec4(srgb(clamp(neutral(k * e), 0., 1.)) * a, a); }`, blending: THREE.NoBlending, depthTest: false, depthWrite: false });

  const patched = new WeakSet();
  const prepare = root => root.traverse(o => {
    if (!o.isMesh) return;
    if (!o.userData.noShadow) { o.castShadow = ![].concat(o.material)[0].transparent; o.receiveShadow = true; }
    for (const m of [].concat(o.material)) {
      if (!m || patched.has(m) || !m.isMeshStandardMaterial) continue; patched.add(m);
      if (m.metalness > 0.5 || m.transparent) { m.envMap = env; m.envMapIntensity = m.metalness > 0.5 ? 0.68 : 0.62; }
      if (!m.transparent && !m.map && !m.vertexColors && (WOOD.has(m.color.getHex()) || o.userData.wood)) grain(m, o);
      if (m.transparent && m.opacity < 0.55 && !m.map && !m.userData.plain) {
        m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ float edge = pow(1. - abs(dot(normal, geometryViewDir)), 3.); float shine = dot(totalSpecular, vec3(.3, .6, .1)); diffuseColor.a = clamp(diffuseColor.a * (.8 + .5 * edge) + .42 * edge + .7 * shine, 0., 1.); }\n#include <opaque_fragment>`); };
        m.customProgramCacheKey = () => 'edge-glass'; m.needsUpdate = true;
      }
    }
  });

  return function shoot({ build, elev = 0.42, turn = 0, px = 220, view = [9, 7], look = [0, 1, 0], ground = 0.26, bleed = false }) {
    const scene = new THREE.Scene(); scene.environment = env; scene.environmentIntensity = 0.34;
    const [w, h] = view, W = Math.round(w * px), H = Math.round(h * px), R = Math.max(9, Math.hypot(w, h) * 0.75);
    const lamp = (color, k, map) => { const l = new THREE.DirectionalLight(color, k); l.castShadow = true; Object.assign(l.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 0.5, far: 60 }); l.shadow.mapSize.set(map, map); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.03; l.shadow.radius = 2; scene.add(l, l.target); l.target.position.set(...look); return l; };
    const key = lamp(0xfff4e6, 1.75, 2048), sky = lamp(0xf3f7ff, 1.55, 1024);
    const fill = new THREE.DirectionalLight(0xe4edff, 0.42); fill.position.set(6, 3, 5); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.55); rim.position.set(-3, 5, -7); scene.add(rim);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cdbb, 0.3));
    let floor = null;
    if (ground) {
      floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: 0x26303f, opacity: Math.min(0.5, ground * 1.7), depthWrite: false }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = -0.002; floor.receiveShadow = true; scene.add(floor);
    }
    const root = new THREE.Group(); scene.add(root);
    const at = { c: [0, 0, 0], ...(build(root) || {}) };
    prepare(root);

    const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 80), t = new THREE.Vector3(...look);
    cam.position.set(Math.sin(turn) * Math.cos(elev), Math.sin(elev), Math.cos(turn) * Math.cos(elev)).multiplyScalar(30).add(t); cam.lookAt(t);
    renderer.setSize(W, H, false);
    const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthBuffer: true }), acc = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: false });
    // 먼저 한 번씩 찍어 자를 자리(빠른 촬영과 같은 자리)와 물건이 있는 자리를 얻는다.
    const alphaOf = () => { const px4 = new Uint8Array(W * H * 4), r8 = new THREE.WebGLRenderTarget(W, H, { samples: 4 }); renderer.autoClear = true; renderer.setRenderTarget(r8); renderer.clear(); renderer.render(scene, cam); renderer.readRenderTargetPixels(r8, 0, 0, W, H, px4); r8.dispose(); return px4; };
    key.position.copy(new THREE.Vector3(-3.2, 10, 5.2).normalize().multiplyScalar(26)).add(t); sky.castShadow = false; if (floor) floor.material.opacity = ground;
    const box = alphaOf(); if (floor) floor.visible = false; const body = alphaOf(); if (floor) { floor.visible = true; floor.material.opacity = Math.min(0.5, ground * 1.7); } sky.castShadow = true;
    renderer.setClearColor(0, 0); renderer.setRenderTarget(acc); renderer.clear();
    const kd = new THREE.Vector3(-3.2, 10, 5.2).normalize(), kx = new THREE.Vector3(1, 0, 0).cross(kd).normalize(), ky = kd.clone().cross(kx).normalize();
    for (let i = 0; i < samples; i++) {
      const a = halton(i + 1, 2), b = halton(i + 1, 3), r = Math.sqrt(a) * 0.16, p = b * Math.PI * 2;
      key.position.copy(kd).addScaledVector(kx, r * Math.cos(p)).addScaledVector(ky, r * Math.sin(p)).normalize().multiplyScalar(26).add(t);
      const c = halton(i + 1, 5), d = halton(i + 1, 7) * Math.PI * 2, s = Math.sqrt(c) * 0.88;
      sky.position.set(s * Math.cos(d), Math.sqrt(1 - s * s), s * Math.sin(d)).multiplyScalar(26).add(t);
      cam.setViewOffset(W, H, halton(i + 1, 2) - 0.5, halton(i + 1, 3) - 0.5, W, H);
      renderer.autoClear = true; renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam);
      renderer.autoClear = false; addMat.uniforms.t.value = rt.texture; addMat.uniforms.k.value = 1 / samples; quad.material = addMat; renderer.setRenderTarget(acc); renderer.render(quadScene, quadCam);
    }
    cam.clearViewOffset(); cam.updateProjectionMatrix();
    renderer.autoClear = true; renderer.setRenderTarget(null); outMat.uniforms.t.value = acc.texture; quad.material = outMat; renderer.render(quadScene, quadCam);

    const c2 = document.createElement('canvas'); c2.width = W; c2.height = H;
    const g2 = c2.getContext('2d', { willReadFrequently: true }); g2.drawImage(canvas, 0, 0);
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (box[((H - 1 - y) * W + x) * 4 + 3] > 5) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const cut = !bleed && (x0 <= 0 || y0 <= 0 || x1 >= W - 1 || y1 >= H - 1);
    if (floor) { // 물건이 없는 자리(그림자만 있는 곳)는 자르는 선에 닿기 전에 사라지게 한다.
      const im = g2.getImageData(0, 0, W, H), q = im.data, m = Math.max(10, Math.min(x1 - x0, y1 - y0) * 0.09);
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (body[((H - 1 - y) * W + x) * 4 + 3] > 2) continue; const i = (y * W + x) * 4 + 3; if (!q[i]) continue; const e = Math.min(1, Math.min(x - x0, x1 - x, y - y0, y1 - y) / m), k = e * e * (3 - 2 * e); q[i] = Math.max(0, q[i] - 5) * k; }
      g2.putImageData(im, 0, 0);
    }
    const cw = x1 - x0 + 1, ch = y1 - y0 + 1, out = document.createElement('canvas'); out.width = cw; out.height = ch;
    out.getContext('2d').drawImage(c2, x0, y0, cw, ch, 0, 0, cw, ch);
    const pts = {};
    for (const [k, p] of Object.entries(at)) {
      const v = (p.isObject3D ? p.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(...p)).project(cam);
      pts[k] = [+((((v.x + 1) / 2) * W - x0) / cw).toFixed(4), +((((1 - v.y) / 2) * H - y0) / ch).toFixed(4)];
    }
    rt.dispose(); acc.dispose(); key.shadow.dispose(); sky.shadow.dispose();
    scene.traverse(o => { o.geometry?.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); });
    return { url: out.toDataURL('image/webp', 0.93), w: +(cw / px).toFixed(3), h: +(ch / px).toFixed(3), px: [cw, ch], at: pts, cut };
  };
}
