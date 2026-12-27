// 교재의 3D 그림을 손가락으로 돌려 보는 화면. 교재 그림과 같은 장면(tools/textbook-3d/<단원>.scenes.js)·같은 조명.
import { THREE, studio } from '../tools/textbook-3d/rig.js';

export async function mountModel(host, { unit, scene: name, alt }) {
  const { SCENES } = await import(`../tools/textbook-3d/${unit}.scenes.js`);
  await document.fonts.load('800 40px Pretendard', '북N').catch(() => {});
  const S = SCENES[name], canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0, 0); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.04;
  const scene = new THREE.Scene(); scene.environment = studio(renderer); scene.environmentIntensity = 0.62;
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc6b6, 0.62));
  const key = new THREE.DirectionalLight(0xfff6ea, 1.75); key.position.set(-3.2, 10, 5.2); key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 }); key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; scene.add(key);
  const fill = new THREE.DirectionalLight(0xe4edff, 0.6); fill.position.set(6, 3, 5); scene.add(fill);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ color: 0x26303f, opacity: S.ground ?? 0.26, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.002; floor.receiveShadow = true; scene.add(floor);
  const root = new THREE.Group(); scene.add(root); S.build(root);
  root.traverse((o) => { if (o.isMesh && !o.userData.noShadow) { o.castShadow = !o.material.transparent; o.receiveShadow = true; } });

  // 물체 전체가 어느 쪽에서 보아도 들어오게 공 크기로 맞춘다.
  const ball = new THREE.Box3().setFromObject(root).getBoundingSphere(new THREE.Sphere());
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const home = { turn: S.turn ?? 0, elev: S.elev ?? 0.42, zoom: 1 };
  let { turn, elev, zoom } = home;
  host.classList.add('go-3d'); canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', alt || '3D 모형');
  const reset = document.createElement('button'); reset.type = 'button'; reset.textContent = '처음 모습';
  host.replaceChildren(canvas, reset);
  const draw = () => {
    const w = host.clientWidth, h = Math.round(w * 0.72);
    renderer.setSize(w, h, false); canvas.style.height = `${h}px`;
    const r = ball.radius * 1.02 / zoom, a = w / h;
    Object.assign(cam, { left: -r * a, right: r * a, top: r, bottom: -r }); cam.updateProjectionMatrix();
    cam.position.set(Math.sin(turn) * Math.cos(elev), Math.sin(elev), Math.cos(turn) * Math.cos(elev)).multiplyScalar(30).add(ball.center); cam.lookAt(ball.center);
    renderer.render(scene, cam);
  };
  const pts = new Map(); let gap = 0;
  canvas.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, e); canvas.setPointerCapture(e.pointerId); gap = 0; });
  canvas.addEventListener('pointermove', (e) => {
    const was = pts.get(e.pointerId); if (!was) return; pts.set(e.pointerId, e);
    if (pts.size === 2) { const [p, q] = [...pts.values()], d = Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY); if (gap) zoom = Math.min(3, Math.max(0.6, zoom * d / gap)); gap = d; }
    else { turn -= (e.clientX - was.clientX) * 0.01; elev = Math.min(1.4, Math.max(0.05, elev + (e.clientY - was.clientY) * 0.008)); }
    draw();
  });
  for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, (e) => { pts.delete(e.pointerId); gap = 0; });
  reset.addEventListener('click', () => { ({ turn, elev, zoom } = home); draw(); });
  new ResizeObserver(draw).observe(host);
  draw();
}
