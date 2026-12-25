// 교재 그림용 3D 촬영대. 투명 바탕, 원근 없는 카메라, 실험실(engine.js)과 같은 조명.
// 이름표는 그림에 굽지 않는다. 이름표가 가리킬 자리(at)만 함께 계산해 교재에서 글자로 얹는다.
import * as THREE from '../../../world-explorer/vendor/three.module.js';
export { THREE };

export function createRig() {
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setClearColor(0, 0); renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.04;
  const env = studio(renderer);

  return function shoot({ build, elev = 0.42, turn = 0, px = 220, view = [9, 7], look = [0, 1, 0], ground = 0.26, bleed = false }) {
    const scene = new THREE.Scene(); scene.environment = env; scene.environmentIntensity = 0.62;
    scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc6b6, 0.62));
    const key = new THREE.DirectionalLight(0xfff6ea, 1.75); key.position.set(-3.2, 10, 5.2); key.castShadow = true;
    Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 });
    key.shadow.mapSize.set(4096, 4096); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 6; scene.add(key);
    const fill = new THREE.DirectionalLight(0xe4edff, 0.6); fill.position.set(6, 3, 5); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.8); rim.position.set(-3, 5, -7); scene.add(rim);
    if (ground) {
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ color: 0x26303f, opacity: ground, depthWrite: false }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = -0.002; floor.receiveShadow = true; scene.add(floor);
    }
    const root = new THREE.Group(); scene.add(root);
    const at = { c: [0, 0, 0], ...(build(root) || {}) };
    root.traverse(o => { if (o.isMesh && !o.userData.noShadow) { o.castShadow = !o.material.transparent; o.receiveShadow = true; } });

    const [w, h] = view, W = Math.round(w * px), H = Math.round(h * px);
    const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 80), t = new THREE.Vector3(...look);
    cam.position.set(Math.sin(turn) * Math.cos(elev), Math.sin(elev), Math.cos(turn) * Math.cos(elev)).multiplyScalar(30).add(t); cam.lookAt(t);
    renderer.setSize(W, H, false); renderer.render(scene, cam);

    // 빈 가장자리를 잘라 낸다.
    const c2 = document.createElement('canvas'); c2.width = W; c2.height = H;
    const g2 = c2.getContext('2d', { willReadFrequently: true }); g2.drawImage(canvas, 0, 0);
    const d = g2.getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 5) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const cut = !bleed && (x0 <= 0 || y0 <= 0 || x1 >= W - 1 || y1 >= H - 1);
    const cw = x1 - x0 + 1, ch = y1 - y0 + 1, out = document.createElement('canvas'); out.width = cw; out.height = ch;
    out.getContext('2d').drawImage(c2, x0, y0, cw, ch, 0, 0, cw, ch);
    const pts = {};
    for (const [k, p] of Object.entries(at)) {
      const v = (p.isObject3D ? p.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(...p)).project(cam);
      pts[k] = [+((((v.x + 1) / 2) * W - x0) / cw).toFixed(4), +((((1 - v.y) / 2) * H - y0) / ch).toFixed(4)];
    }
    scene.traverse(o => { o.geometry?.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); });
    return { url: out.toDataURL('image/webp', 0.93), w: +(cw / px).toFixed(3), h: +(ch / px).toFixed(3), px: [cw, ch], at: pts, cut };
  };
}

// 반사용 작은 사진 스튜디오(engine.js와 같은 배치)
export function studio(renderer) {
  const room = new THREE.Scene(), geo = new THREE.SphereGeometry(20, 32, 16), col = [], pos = geo.attributes.position;
  const top = new THREE.Color(0xffffff), mid = new THREE.Color(0xe8eaec), low = new THREE.Color(0x8a8d92);
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 20, c = mid.clone().lerp(y > 0 ? top : low, Math.min(1, Math.abs(y) * 1.4)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  room.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (const [x, y, z, w, h, k] of [[9, 7, 7, 7, 9, 2.4], [-10, 5, 4, 4, 9, 1.5], [0, 15, 0, 9, 7, 1.0], [-3, 6, -12, 12, 5, 1.2], [6, -2, -8, 6, 2, 0.5]]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }));
    p.position.set(x, y, z); p.lookAt(0, 0, 0); room.add(p);
  }
  const pm = new THREE.PMREMGenerator(renderer), tex = pm.fromScene(room, 0.03).texture; pm.dispose(); return tex;
}
