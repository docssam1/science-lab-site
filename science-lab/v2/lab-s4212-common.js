// 4-2 QR 실험(밤하늘 관찰 · 생물과 환경)이 같이 쓰는 도구.
// 틀·손가락 안내·끌기는 lab-mag-common.js를 그대로 쓰고, 여기에는 그림 불러오기, 사진 카드, 움직임, 밤하늘, 천체 재질만 둔다.

const CSS = new URL('./lab-s4212.css?v=1', import.meta.url).href;
export const TEX = new URL('../assets/go/s4212/', import.meta.url).href;
export const PHOTO = 'https://docssam1.github.io/science-lab-assets/textbook/s42-u02/';

export function addCss() {
  if (document.querySelector('link[data-lab-s4212]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; l.dataset.labS4212 = '1'; document.head.append(l);
}

export function loadImg(url) {
  return new Promise((done) => {
    const i = new Image(); i.crossOrigin = 'anonymous';
    const end = (v) => { clearTimeout(timer); done(v); };
    const timer = setTimeout(() => done(null), 8000);
    i.onload = () => end(i); i.onerror = () => end(null); i.src = url;
  });
}

export async function loadTex(THREE, url) {
  const img = await loadImg(url);
  const t = img ? new THREE.Texture(img) : new THREE.DataTexture(new Uint8Array([150, 150, 150, 255]), 1, 1);
  t.anisotropy = 8; t.needsUpdate = true; return t;
}

export function canvasTex(THREE, w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export const FONT = (px, w = 800) => `${w} ${px}px Pretendard, system-ui, sans-serif`;

export async function fontReady(text) {
  try { await Promise.race([document.fonts.load(FONT(64), text), new Promise((r) => setTimeout(r, 1500))]); } catch { /* 글꼴이 없으면 기기 글꼴 */ }
}

export function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

// 사진 카드: 두께가 있는 흰 카드 앞면에 사진과 이름. 가운데가 원점, 앞면은 +z.
export function photoCard(lab, parent, img, name, { w = 1.3, h = 1.5 } = {}) {
  const { THREE, KIT } = lab, g = new THREE.Group(); parent.add(g);
  const body = new THREE.Mesh(KIT.roundedBoxGeometry(w, h, 0.09, 0.04, 3), new THREE.MeshStandardMaterial({ color: 0xfffdf8, roughness: 0.6 }));
  body.castShadow = true; body.receiveShadow = true; g.add(body);
  const W = 384, H = Math.round((W * h) / w);
  const tex = canvasTex(THREE, W, H, (c) => {
    c.fillStyle = '#fffdf8'; c.fillRect(0, 0, W, H);
    const pad = 16, bar = 90, pw = W - pad * 2, ph = H - bar - pad;
    c.save(); roundRect(c, pad, pad, pw, ph, 14); c.clip();
    if (img) { const k = Math.max(pw / img.width, ph / img.height), sw = pw / k, sh = ph / k; c.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, pad, pad, pw, ph); }
    else { c.fillStyle = '#dfe8d4'; c.fillRect(pad, pad, pw, ph); }
    c.restore();
    c.fillStyle = '#1b2340'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = FONT(name.length > 4 ? 60 : 70); c.fillText(name, W / 2, H - bar / 2 + 3, W - 20);
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.04, h - 0.04), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true }));
  face.position.z = 0.047; face.userData.noShadow = true; g.add(face);
  const rim = new THREE.Mesh(KIT.roundedBoxGeometry(w + 0.14, h + 0.14, 0.05, 0.02, 2), new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false }));
  rim.position.z = -0.03; rim.visible = false; rim.userData.noShadow = true; rim.userData.noFrame = true; g.add(rim);
  g.userData.glow = (color) => { rim.visible = color != null; if (color != null) rim.material.color.setHex(color); };
  return g;
}

// 짧은 움직임: add(초, (0~1) => {}, 끝난 뒤). 움직임 줄이기면 바로 끝 모습.
export function mover(isReduced) {
  let list = [], gen = 0;
  return {
    add(dur, fn, done) { if (isReduced() || dur <= 0) { fn(1); done?.(); return; } list.push({ t: 0, dur, fn, done }); },
    tick(dt) {
      if (!list.length) return;
      const run = list, at = gen; list = [];
      for (const a of run) { if (at !== gen) return; a.t += dt; const u = Math.min(1, a.t / a.dur); a.fn(u); if (u < 1) list.push(a); else a.done?.(); }
    },
    clear() { list = []; gen++; },
    busy: () => list.length > 0,
  };
}
export const smooth = (u) => u * u * (3 - 2 * u);

// 밤하늘 배경
export function nightSky(lab, { stars = 220 } = {}) {
  const { THREE, stage } = lab;
  const tex = canvasTex(THREE, 1024, 1024, (g, W, H) => {
    const v = g.createLinearGradient(0, 0, 0, H); v.addColorStop(0, '#070d24'); v.addColorStop(0.6, '#0f1c44'); v.addColorStop(1, '#203362');
    g.fillStyle = v; g.fillRect(0, 0, W, H);
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < stars; i++) { const r = 0.7 + 1.7 * rnd() ** 3; g.fillStyle = `rgba(255,255,255,${0.35 + 0.6 * rnd()})`; g.beginPath(); g.arc(rnd() * W, rnd() * H, r, 0, 7); g.fill(); }
  });
  stage.scene.background = tex;
  stage._cleanups.push(() => tex.dispose());
}

// 공 모양 천체: 햇빛이 오는 방향(sun)만으로 밝고 어두움을 정한다. 교재 그림(tools/textbook-3d/parts-s42-u01.js)과 같은 계산.
// 무늬는 같은 파일의 계산을 미리 구워 assets/go/s4212/ 에 둔 그림.
const VS = 'varying vec2 vU; varying vec3 vN; varying vec3 vE; varying vec3 vW; void main(){ vU = uv; vN = normalize(mat3(modelMatrix) * normal); float a = uv.x*6.2831853; vE = normalize(mat3(modelMatrix) * vec3(sin(a), 0.0, cos(a))); vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
const FS = `uniform sampler2D map, hm; uniform float useH, bump, kind, dark, gain; uniform vec3 L, night; varying vec2 vU; varying vec3 vN, vE, vW;
void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition - vW); vec3 c = clamp(texture2D(map, vU).rgb * gain, 0.0, 1.0);
 if (kind > 1.5) { float m = clamp(dot(n, v), 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.86,0.33,0.05), c, 0.35 + 0.65 * pow(m, 0.55)), 1.0); return; }
 vec3 e = normalize(vE), no = normalize(cross(n, e)); float hx = 0.0, hy = 0.0; vec2 px = vec2(1.0/1024.0, 1.0/512.0);
 if (useH > 0.5) { hx = texture2D(hm, vU + vec2(px.x, 0.)).r - texture2D(hm, vU - vec2(px.x, 0.)).r; hy = texture2D(hm, vU + vec2(0., px.y)).r - texture2D(hm, vU - vec2(0., px.y)).r; }
 float cl = max(0.25, sin(vU.y * 3.14159)); vec3 b = normalize(n - bump * (hx / cl * e + hy * no)); vec3 l = normalize(L);
 float g = dot(n, l), m0 = max(0.0, dot(b, l)); float term = kind > 0.5 ? smoothstep(-0.12, 0.3, g) : smoothstep(-0.02, 0.06, g);
 float s = kind < 0.5 ? min(1.12, 1.16 * pow(m0, 0.42)) : pow(m0, 0.6) * 1.06;
 gl_FragColor = vec4(mix(night + c * dark, c * (0.05 + s), term * (kind > 0.5 ? 1.0 : clamp(s * 6.0, 0.0, 1.0))), 1.0); }`;

export function globe(THREE, r, map, { hm = null, bump = 0, kind = 0, sun = [-0.42, 0.28, 0.9], dark = 0.05, night = [0.085, 0.125, 0.235], gain = 1 } = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 96, 64), new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { map: { value: map }, hm: { value: hm || map }, useH: { value: hm ? 1 : 0 }, bump: { value: bump }, kind: { value: kind }, dark: { value: dark }, gain: { value: gain }, L: { value: new THREE.Vector3(...sun) }, night: { value: new THREE.Vector3(...night) } } }));
  m.rotation.y = -Math.PI / 2; m.userData.noShadow = true; return m;
}

// 화면 위 좌표(검사·손가락 안내에 씀)
export function screenXY(lab, obj) {
  const { THREE, stage, canvas } = lab, v = new THREE.Vector3();
  if (obj.isObject3D) obj.getWorldPosition(v); else v.copy(obj);
  stage.camera.updateMatrixWorld(); v.project(stage.camera);
  const r = canvas.getBoundingClientRect();
  return [r.left + ((v.x + 1) / 2) * r.width, r.top + ((1 - v.y) / 2) * r.height];
}
